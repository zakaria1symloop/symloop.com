// /code-postal-algerie-wilayas-communes-liste-excel-json/ — source page: Algerian postal codes of the 69 wilaya capitals and 1,541 communes, two open lists compared,
// search by commune or by code (old codes included), Excel, CSV and JSON files. FR / EN / AR. Data: src/data/sources/algeria-postal-codes-2026.js + algeria-communes.js.
import { useMemo, useState } from 'react';
import Link from 'next/link';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SEO from '../components/SEO';
import { WILAYAS } from '../data/sources/algeria-wilayas';
import { COMMUNES } from '../data/sources/algeria-communes';
import { POSTCODES, OLD_PREFIX, CAPITAL, OTHER_NAMES, PRINTED, VERIFIED_ON } from '../data/sources/algeria-postal-codes-2026';

const SLUG = 'code-postal-algerie-wilayas-communes-liste-excel-json';
const ADDRESS = '/blog/livrer-sans-adresse-algerie-2027-point-gps-repere-zones-de-livraison-geocodage-confirmation-whatsapp-ce-qu-on-construit/';
const COURIER = '/blog/application-pour-livreur-algerie-2027-preuve-de-livraison-photo-code-signature-hors-ligne/';
const F = '/data/codes-postaux-algerie';
const FILES = [['Excel', `${F}.xlsx`, 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'], ['CSV', `${F}.csv`, 'text/csv'], ['JSON', `${F}.json`, 'application/json']];
const U = {
  geo: 'https://github.com/yasserstudio/geoalgeria', gn: 'https://www.geonames.org/', upu: 'https://www.upu.int/UPU/media/upu/PostalEntitiesFiles/addressingUnit/dzaEn.pdf', map: 'https://baridimap.poste.dz/', boa: 'https://www.bank-of-algeria.dz/reseau/', lic: `${F}-licences.txt`,
};
const fold = (s) => s.normalize('NFD').replace(/[\u0300-\u036f\u064B-\u065F]/g, '').replace(/[’'`-]/g, ' ').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').toLowerCase().replace(/\s+/g, ' ').trim();
// Consonants only, so that « Bousaada » or « Touggourte » still find their commune.
const bones = (s) => fold(s).replace(/\b(el|es|al)\b/g, '').replace(/ph/g, 'f').replace(/dj/g, 'j').replace(/[gk]h/g, 'k').replace(/gu/g, 'k').replace(/[gq]/g, 'k').replace(/[aeiouywh\s]/g, '').replace(/(.)\1+/g, '$1');
const ALIAS = { '11|Tamanghasset': 'tamanrasset', '16|Alger-Centre': 'algiers' };
const BY = Object.fromEntries(WILAYAS.map((w) => [w.code, w]));
const ALL = WILAYAS.flatMap((w) => {
  const marks = POSTCODES[w.code].split(' ');
  return COMMUNES[w.code].split('|').map((x, i) => {
    const [fr, ar] = x.split('='); const m = marks[i]; const id = `${w.code}|${fr}`;
    const code = m === '-' ? null : m.slice(0, 5); const st = !code ? 'none' : m.includes('!') ? 'diff' : m.endsWith('?') ? 'one' : OLD_PREFIX[w.code] ? 'new' : 'two';
    const [ofr, oar] = (OTHER_NAMES[id] || '=').split('=');
    return { id, fr, ar, w: w.code, code, st, alt: st === 'diff' ? m.slice(6).split('/') : [], old: st === 'new' ? OLD_PREFIX[w.code] + code.slice(2) : null, ofr, oar, key: [fr, ar, ofr, oar, ALIAS[id] || ''].map(fold).join('|'), b: [bones(fr), ofr ? bones(ofr) : ''] };
  });
});
const IN = Object.fromEntries(WILAYAS.map((w) => [w.code, ALL.filter((c) => c.w === w.code)]));
const CAPS = WILAYAS.map((w) => IN[w.code].find((c) => c.fr === (CAPITAL[w.code] || w.fr)));
const count = (st) => ALL.filter((c) => c.st === st).length;
const [TOTAL, BOTH, DIFF, ONE] = [ALL.length, count('two'), count('diff'), count('one')];
const SAME = PRINTED.filter(([w, fr, c]) => IN[w].find((x) => x.fr === fr).code === c);
const NEW19 = CAPS.filter((c) => OLD_PREFIX[c.w]);
const NEW26 = CAPS.filter((c) => c.w > '58');
const N26 = NEW26.reduce((n, c) => n + IN[c.w].length, 0);
const CHANGED = ALL.filter((c) => c.old);
const N19 = NEW19.reduce((n, c) => n + IN[c.w].length, 0);
const ZERO = ALL.filter((c) => c.code && c.code[0] === '0').length;
const RENAMED = ALL.filter((c) => c.ofr);
const pc = (w, fr) => { const c = IN[w].find((x) => x.fr === fr); if (!c || (c.st !== 'two' && c.st !== 'new')) throw new Error(`postal code of ${fr}`); return c.code; };
const nf = (n, L) => (L === 'ar' ? String(n) : String(n).replace(/(\d)(\d{3})$/, L === 'fr' ? '$1\u00a0$2' : '$1,$2'));
const wn = (c, L) => { const w = BY[c.w]; return L === 'ar' ? w.ar : L === 'en' && c.w === '16' ? 'Algiers' : w.fr; };
const cn = (c, L) => (L === 'ar' ? c.ar : c.fr);
const digits = (s) => s.replace(/[٠-٩]/g, (c) => c.charCodeAt(0) - 0x660).replace(/[۰-۹]/g, (c) => c.charCodeAt(0) - 0x6f0);
const find = (raw) => {
  const q = digits(raw).trim();
  if (!q) return { k: 'empty', list: [] };
  if (/^[\d\s]+$/.test(q)) {
    const d = q.replace(/\s/g, '');
    if (d.length > 5 || d.length < 2) return { k: 'five', list: [] };
    if (d.length < 5) return { k: 'list', list: ALL.filter((c) => c.code && c.code.startsWith(d)) };
    const now = ALL.filter((c) => c.code === d); const was = ALL.filter((c) => c.old === d); const other = ALL.filter((c) => c.alt.includes(d));
    const list = [...now, ...was, ...other];
    return list.length ? { k: was.length && !now.length ? 'old' : 'list', list } : { k: 'nocode', list, w: BY[d.slice(0, 2)] && d.slice(0, 2) < '59' ? d.slice(0, 2) : null };
  }
  const f = fold(q); const f2 = f.replace(/ /g, '');
  const hits = ALL.filter((c) => c.key.includes(f)); const first = (c) => Number(c.key.split('|').some((x) => x.startsWith(f)));
  // the name of a wilaya also brings its other communes
  const wil = WILAYAS.find((w) => fold(w.fr) === f || fold(w.ar) === f || (w.code === '16' && f === 'algiers') || (w.code === '11' && f === 'tamanrasset'));
  if (hits.length) { hits.sort((a, b) => first(b) - first(a)); return { k: 'list', list: wil ? [...hits, ...IN[wil.code].filter((c) => !hits.includes(c))] : hits }; }
  const joined = f2.length > 2 ? ALL.filter((c) => c.key.replace(/ /g, '').includes(f2)) : [];
  if (joined.length) return { k: 'list', list: joined };
  const b = bones(q); const near = b.length > 2 ? ALL.filter((c) => c.b.some((x) => x === b || (b.length > 3 && x.startsWith(b)))) : [];
  near.sort((x, y) => Number(y.b.includes(b)) - Number(x.b.includes(b))); return { k: near.length ? 'near' : 'none', list: near };
};
const LIMIT = 40;
const JS = `// "31000", "31 000" or Arabic digits; null if it cannot be a code
function cleanPostcode(raw) {
  const d = raw.replace(/[\\u0660-\\u0669]/g, c => c.charCodeAt(0) - 0x660)
               .replace(/\\s/g, '');
  return /^(0[1-9]|[1-4]\\d|5[0-8])\\d{3}$/.test(d) ? d : null;
}`;
const DATE = { fr: '29 décembre 2026', en: '29 December 2026', ar: '29 ديسمبر 2026' };

const E = { alger: pc('16', 'Alger-Centre'), oran: pc('31', 'Oran'), cons: pc('25', 'Constantine'), setif: pc('19', 'Sétif'), bez: pc('16', 'Bab Ezzouar'), bmr: pc('16', 'Bir Mourad Raïs'), hydra: pc('16', 'Hydra'), kouba: pc('16', 'Kouba'), tou: pc('55', 'Touggourt'), touOld: IN['55'].find((c) => c.fr === 'Touggourt').old, aflou: pc('59', 'Aflou'), bous: pc('68', 'Bou Saâda') };
const T = {
  fr: {
    seoTitle: 'Code postal Algérie : 69 wilayas et 1 541 communes',
    seoDescription: `Code postal d’Alger ${E.alger}, Oran ${E.oran}, Constantine ${E.cons}, Sétif ${E.setif} : les codes des 69 wilayas et des 1 541 communes, avec recherche par nom ou par code. Fichiers Excel, CSV et JSON.`,
    keywords: 'code postal algérie, code postal wilaya, code postal alger, code postal oran, code postal commune algérie, liste codes postaux algérie, algeria postal code, zip code algérie',
    title: 'Code postal en Algérie : les 69 wilayas et leurs communes',
    lead: `Un code postal algérien a 5 chiffres et se place avant le nom de la commune : ${E.alger} Alger, ${E.oran} Oran, ${E.cons} Constantine, ${E.setif} Sétif. Les deux premiers chiffres renvoient à une wilaya, les trois derniers au bureau de poste.`,
    verified: 'Vérifié le', by: 'Liste publiée par Symloop', nb: 'communes',
    search: 'Commune ou code postal', try: ['Hydra', 'Bou Saâda', E.touOld], wil: 'Wilaya', oldIs: 'Ancien code :', isNew: (o) => `Ancien code : ${o}. Demandez au bureau de poste lequel utiliser.`,
    diff: (a) => `Autre code lu dans la deuxième liste : ${a.join(', ')}. À vérifier.`, one: 'Lu dans une seule liste. À vérifier.', none: 'Aucun code trouvé pour cette commune.',
    found: (n) => (n === 1 ? '1 commune trouvée.' : `${n} communes trouvées.`), near: 'Aucun nom identique. Voici les plus proches.', wasOld: 'C’est un ancien code. Voici celui de la liste actuelle.', five: 'Un code postal algérien a 5 chiffres.', nothing: 'Aucune commune ne porte ce nom dans la liste.',
    nocode: (w) => (w ? `Ce code n’est pas dans la liste. Ses deux premiers chiffres sont ceux de cette wilaya : ${w}. C’est peut-être le code d’un bureau de quartier.` : 'Ce code n’est pas dans la liste, et aucune wilaya n’utilise ces deux premiers chiffres.'), more: `Les ${LIMIT} premières communes sont affichées. Précisez le nom.`,
    hCap: 'Le code postal de chaque wilaya', pCap: ['C’est le code de la commune chef-lieu ; les autres communes ont le leur, plus bas. Pour les wilayas 01 à 48, la ', ['Banque d’Algérie', U.boa], ' écrit le même code dans l’adresse de son agence.'], cCap: ['N°', 'Wilaya', 'Code postal'],
    download: 'Télécharger la liste', free: ['Le fichier Excel contient les communes, les 69 chefs-lieux et les anciens codes. Vous pouvez le réutiliser en gardant la mention des ', ['deux sources', U.lic], '.'],
    hAll: 'Les codes postaux par commune', pAll: 'Ouvrez une wilaya. Un astérisque signale un code à vérifier : les deux listes que nous avons comparées ne s’accordent pas, ou une seule le contient.', nCom: (n) => (n === 1 ? '1 commune' : `${n} communes`),
    hNew: 'Wilayas 49 à 58 : deux codes selon la liste', pNew: `Ces dix wilayas datent de 2019. La liste la plus récente leur donne un code qui commence par leur propre numéro : ${E.tou} pour Touggourt. L’autre liste garde l’ancien, ${E.touOld}. Pour ${CHANGED.length} de leurs ${N19} communes, seuls les deux premiers chiffres diffèrent. Nous n’avons lu ces nouveaux codes sur aucun site public. Avant un envoi, demandez au bureau de poste lequel utiliser.`, cNew: ['Chef-lieu', 'Ancien code', 'Code récent'], allNew: 'Toutes les communes concernées',
    h26: 'Et les wilayas créées en 2026 ?', p26: `Dans la liste que nous avons lue, les ${N26} communes des wilayas 59 à 69 gardent leur code : Aflou est dans la wilaya 59 et son code reste ${E.aflou}, Bou Saâda est dans la wilaya 68 et le sien reste ${E.bous}. Nous n’avons trouvé aucune annonce de nouveaux codes.`,
    hPri: 'Des organismes publics écrivent parfois un autre code', pPri: [`Nous avons cherché des adresses situées dans les chefs-lieux des wilayas 49 à 69. Sur les ${PRINTED.length} que nous avons gardées, ${SAME.length === 1 ? 'une seule porte' : `${SAME.length} portent`} le code de la liste. Les autres indiquent un code différent, parfois celui du chef-lieu de l’ancienne wilaya.`, 'Si vous recevez une adresse avec un de ces codes, le nom de la commune reste l’indication la plus sûre.'], cPri: ['Commune et organisme', 'Code écrit', 'Code de la liste'], body: { bna: 'BNA, liste des agences', cpa: 'CPA, page de l’agence', cul: 'Ministère de la Culture, parc du Tassili', cub: 'Centre universitaire de Barika', mines: 'Ministère chargé des mines, liste d’entreprises' },
    hAdr: 'Écrire le code dans une adresse', pAdr: [['Le code se met à gauche du nom de la commune, sur la même ligne. C’est ce qu’indique la ', ['fiche de l’Union postale universelle', U.upu], ' sur l’Algérie, datée de juillet 2002. Pour un envoi depuis l’étranger, ajoutez le pays sur la dernière ligne.']], adr: `Nom du destinataire\nNuméro et rue, ou cité et bâtiment\n${E.setif} SÉTIF\nALGÉRIE`,
    hDev: 'Utiliser les codes postaux dans un logiciel', pDev: 'Livraison, facturation, fiche client : voici ce que nous prévoyons quand une application demande une adresse en Algérie.',
    dev: [
      ['Enregistrer du texte', `${ZERO} codes de la liste commencent par 0. Dans une colonne de nombres, 01000 devient 1000.`],
      ['Demander la commune d’abord', 'La personne choisit sa wilaya, puis sa commune. Le logiciel remplit le code, et elle peut le corriger.'],
      ['Ne pas bloquer sans code', 'Beaucoup de clients ne connaissent pas le leur. Un champ obligatoire fait perdre des commandes.'],
      ['Ne pas en déduire la wilaya', `Pour ${N26} communes, les deux premiers chiffres sont ceux de l’ancienne wilaya. Enregistrez la wilaya à part.`],
      ['Accepter plusieurs codes', 'Une grande commune a plusieurs bureaux de poste, donc plusieurs codes. Un code absent de la liste peut être juste.'],
      ['Reconnaître les anciens codes', `Un client de Touggourt peut encore écrire ${E.touOld}. Le logiciel doit retrouver la même commune avec ${E.tou}.`],
      ['Garder un identifiant à part', 'Un code postal peut changer. Il ne doit pas servir de clé pour désigner une commune dans la base.'],
      ['Demander un repère', 'Le code mène au bureau de poste, pas à la porte. Pour livrer, il faut un point sur la carte et un numéro de téléphone.'],
    ],
    js: 'Nettoyer un code en JavaScript', jsP: 'La fonction vérifie la forme du code. Elle ne dit pas s’il existe : pour cela, comparez-le au fichier JSON.',
    sym: 'Symloop construit des logiciels sur mesure, des plateformes web et des applications iOS et Android, depuis Alger et Sétif. Vous validez un périmètre écrit avant le départ, vous voyez une démonstration toutes les deux semaines, et le code comme les comptes sont à votre nom.', cta: 'Parler de votre projet',
    faqT: 'Questions fréquentes',
    faq: [
      ['Quel est le code postal de l’Algérie ?', `Il n’y a pas de code pour tout le pays. Chaque commune a le sien, à 5 chiffres. Dans un formulaire étranger, écrivez celui de votre commune, par exemple ${E.alger} pour Alger-Centre.`],
      ['Quel est le code postal d’Alger ?', `${E.alger} pour Alger-Centre. Les autres communes ont le leur : ${E.hydra} à Hydra, ${E.kouba} à Kouba, ${E.bez} à Bab Ezzouar, ${E.bmr} à Bir Mourad Raïs.`],
      ['Quel est le code postal d’Oran ?', `${E.oran} pour la commune d’Oran. Les autres communes de la wilaya ont un code qui commence aussi par 31.`],
      ['Le « zip code » et le code postal, est-ce la même chose ?', 'Oui. « Zip code » est le nom américain du code postal. Dans un formulaire en anglais, écrivez vos 5 chiffres dans cette case.'],
      ['Le code postal est-il le code de la wilaya ?', 'Non. Le code de la wilaya a 2 chiffres, de 01 à 69. Le code postal en a 5, et les nombres 59 à 69 ne se trouvent pas encore au début des codes que nous avons lus.'],
      ['Quel est le code postal de Touggourt ?', `${E.tou} dans la liste la plus récente, ${E.touOld} dans l’ancienne, quand Touggourt faisait partie de la wilaya de Ouargla. Deux banques publiques écrivent encore 30200 ou 30000. Demandez à votre bureau de poste avant un envoi important.`],
      ['Où vérifier un code postal ?', 'Sur la carte des bureaux d’Algérie Poste, baridimap.poste.dz, ou auprès de votre bureau de poste.'],
    ],
    method: 'Méthode', methodP: [
      ['Les noms des communes viennent du Journal officiel. Les codes viennent de ', ['geoalgeria', U.geo], ', une liste ouverte publiée par Yasser’s studio (licence MIT), qui dit donner le code du bureau principal d’Algérie Poste dans chaque commune. Nous les avons comparés un par un avec ceux de ', ['GeoNames', U.gn], ' (licence CC BY 4.0), qui donne aussi les codes de nombreux bureaux de quartier.'],
      ['Nous avons aussi lu des adresses sur les sites de la ', ['Banque d’Algérie', U.boa], ', de la BNA, du CPA et de ministères. Résultat de la comparaison des deux listes :'],
    ], two: 'Même code dans les deux listes', newRow: 'Wilayas 49 à 58 : code récent dans une liste, ancien code dans l’autre', diffRow: 'La deuxième liste donne un autre code', oneRow: 'Commune ou code absent de la deuxième liste', noneRow: 'Aucun code trouvé (Larbaa, wilaya de Batna)',
    hRen: 'Communes connues sous un autre nom', pRen: `Pour ${RENAMED.length} communes, la liste des codes utilise un autre nom que le Journal officiel. Nous les avons rapprochées à l’intérieur de chaque wilaya. La recherche accepte les deux noms.`, ren: 'Voir les deux noms', cRen: ['Journal officiel', 'Liste des codes', 'Code'],
    limits: 'Limites', limitsP: [['Ce n’est pas une liste officielle. Nous n’avons pas trouvé de liste complète à télécharger chez Algérie Poste, seulement ', ['sa carte des bureaux', U.map], '.'], ['Les deux listes peuvent venir en partie de la même source. Leur accord écarte une faute de copie, il ne remplace pas une vérification.'], ['Pour un envoi important, vérifiez le code auprès du bureau de poste.']],
    fix: 'Signaler un code', fixP: 'Un code est faux ou a changé ? Écrivez-nous avec le nom de la commune et la page ou le courrier où vous l’avez vu.',
    related: [['Livrer sans adresse en Algérie (guide)', ADDRESS], ['Application pour livreur (guide)', COURIER], ['Communes par wilaya : Excel, CSV et JSON', '/liste-communes-algerie-par-wilaya-excel-json/'], ['Les 69 wilayas : codes et fichiers', '/liste-69-wilayas-algerie-codes-excel-json/'], ['Indicatifs téléphoniques et format +213', '/indicatif-telephonique-algerie-wilaya-format-numero-excel-json/'], ['Logiciels et applications : ce que Symloop construit', '/services/software-engineering/'], ['Toutes nos listes vérifiées', '/tech-algerie/']], home: 'Accueil',
  },
  en: {
    seoTitle: 'Algeria postal code: 69 wilayas and 1,541 communes',
    seoDescription: `Postal code of Algiers ${E.alger}, Oran ${E.oran}, Constantine ${E.cons}, Sétif ${E.setif}: the codes of the 69 wilayas and 1,541 communes, searchable by name or by code. Excel, CSV and JSON files.`,
    keywords: 'algeria postal code, zip code algeria, algiers postal code, algeria zip code list, postal code oran, algeria postcode, code postal algérie',
    title: 'Algeria postal codes: the 69 wilayas and their communes',
    lead: `An Algerian postal code (zip code) has 5 digits and goes before the name of the commune: ${E.alger} Algiers, ${E.oran} Oran, ${E.cons} Constantine, ${E.setif} Sétif. The first two digits point to a wilaya (province), the last three to the post office.`,
    verified: 'Verified on', by: 'List published by Symloop', nb: 'communes',
    search: 'Commune or postal code', try: ['Hydra', 'Bou Saâda', E.touOld], wil: 'Wilaya', oldIs: 'Old code:', isNew: (o) => `Old code: ${o}. Ask the post office which one to use.`,
    diff: (a) => `The second list gives another code: ${a.join(', ')}. To be checked.`, one: 'Read in one list only. To be checked.', none: 'No code found for this commune.',
    found: (n) => (n === 1 ? '1 commune found.' : `${n} communes found.`), near: 'No identical name. Here are the closest ones.', wasOld: 'This is an old code. Here is the one in the current list.', five: 'An Algerian postal code has 5 digits.', nothing: 'No commune in the list has this name.',
    nocode: (w) => (w ? `This code is not in the list. Its first two digits are those of this wilaya: ${w}. It may belong to a neighbourhood post office.` : 'This code is not in the list, and no wilaya uses these first two digits.'), more: `The first ${LIMIT} communes are shown. Type more of the name.`,
    hCap: 'The postal code of each wilaya', pCap: ['This is the code of the main commune; the other communes have their own, further down. For wilayas 01 to 48, the ', ['Bank of Algeria', U.boa], ' writes the same code in the address of its branch.'], cCap: ['No.', 'Wilaya', 'Postal code'],
    download: 'Download the list', free: ['The Excel file contains the communes, the 69 main towns and the old codes. You can reuse it if you keep the credit to the ', ['two sources', U.lic], '.'],
    hAll: 'Postal codes by commune', pAll: 'Open a wilaya. An asterisk marks a code to be checked: the two lists we compared disagree, or only one of them has it.', nCom: (n) => (n === 1 ? '1 commune' : `${n} communes`),
    hNew: 'Wilayas 49 to 58: two codes, depending on the list', pNew: `These ten wilayas date from 2019. The more recent list gives them a code that starts with their own number: ${E.tou} for Touggourt. The other list keeps the old one, ${E.touOld}. For ${CHANGED.length} of their ${N19} communes, only the first two digits differ. We did not read these new codes on any public body’s website. Before sending mail, ask the post office which one to use.`, cNew: ['Main town', 'Old code', 'Recent code'], allNew: 'All the communes concerned',
    h26: 'What about the wilayas created in 2026?', p26: `In the list we read, the ${N26} communes of wilayas 59 to 69 keep their code: Aflou is in wilaya 59 and its code is still ${E.aflou}, Bou Saâda is in wilaya 68 and its code is still ${E.bous}. We found no announcement of new codes.`,
    hPri: 'Public bodies sometimes write another code', pPri: [`We looked for addresses in the main towns of wilayas 49 to 69. Of the ${PRINTED.length} we kept, ${SAME.length === 1 ? 'only one has' : `${SAME.length} have`} the code in the list. The others show a different code, sometimes that of the main town of the former wilaya.`, 'If you receive an address with one of these codes, the name of the commune is still the safest clue.'], cPri: ['Commune and body', 'Code written', 'Code in the list'], body: { bna: 'BNA bank, list of branches', cpa: 'CPA bank, branch page', cul: 'Ministry of Culture, Tassili park', cub: 'University Centre of Barika', mines: 'Ministry in charge of mines, list of companies' },
    hAdr: 'Writing the code in an address', pAdr: [['The code goes to the left of the commune’s name, on the same line. This is what the ', ['Universal Postal Union sheet', U.upu], ' on Algeria says, dated July 2002. For mail from abroad, add the country on the last line.']], adr: `Name of the recipient\nNumber and street, or estate and building\n${E.setif} SÉTIF\nALGERIA`,
    hDev: 'Using postal codes in software', pDev: 'Delivery, invoicing, customer records: this is what we plan for when an application asks for an address in Algeria.',
    dev: [
      ['Store text', `${ZERO} codes in the list start with 0. In a numeric column, 01000 becomes 1000.`],
      ['Ask for the commune first', 'People choose their wilaya, then their commune. The software fills in the code, and they can correct it.'],
      ['Do not block an order without a code', 'Many customers do not know theirs. A required field loses orders.'],
      ['Do not work out the wilaya from it', `For ${N26} communes, the first two digits are those of the former wilaya. Store the wilaya separately.`],
      ['Accept several codes', 'A large commune has several post offices, so several codes. A code missing from the list may be correct.'],
      ['Recognise the old codes', `A customer in Touggourt may still write ${E.touOld}. The software should find the same commune as with ${E.tou}.`],
      ['Keep a separate identifier', 'A postal code can change. It should not be the key that identifies a commune in the database.'],
      ['Ask for a landmark', 'The code leads to the post office, not to the door. To deliver, you need a point on the map and a phone number.'],
    ],
    js: 'Cleaning a code in JavaScript', jsP: 'The function checks the shape of the code. It does not say whether the code exists: for that, compare it with the JSON file.',
    sym: 'Symloop builds custom software, web platforms and iOS and Android apps from Algiers and Sétif. You approve a written scope before we start, you see a demo every two weeks, and the code and accounts are in your name.', cta: 'Talk about your project',
    faqT: 'Frequently asked questions',
    faq: [
      ['What is the postal code of Algeria?', `There is no single code for the whole country. Each commune has its own 5-digit code. In a foreign form, write the code of your commune, for example ${E.alger} for central Algiers.`],
      ['What is the postal code of Algiers?', `${E.alger} for Alger-Centre. The other communes have their own: ${E.hydra} in Hydra, ${E.kouba} in Kouba, ${E.bez} in Bab Ezzouar, ${E.bmr} in Bir Mourad Raïs.`],
      ['What is the postal code of Oran?', `${E.oran} for the commune of Oran. The other communes of the wilaya have codes that also start with 31.`],
      ['Is a zip code the same as a postal code?', 'Yes. “Zip code” is the American name for a postal code. If a form asks for a zip code, write your 5 digits there.'],
      ['Is the postal code the same as the wilaya code?', 'No. The wilaya code has 2 digits, from 01 to 69. The postal code has 5, and the numbers 59 to 69 do not yet appear at the start of any code we read.'],
      ['What is the postal code of Touggourt?', `${E.tou} in the more recent list, ${E.touOld} in the older one, from when Touggourt was part of the wilaya of Ouargla. Two public banks still write 30200 or 30000. Ask your post office before sending anything important.`],
      ['Where can I check a postal code?', 'On Algérie Poste’s map of post offices, baridimap.poste.dz, or at your post office.'],
    ],
    method: 'Method', methodP: [
      ['The names of the communes come from the Journal officiel. The codes come from ', ['geoalgeria', U.geo], ', an open list published by Yasser’s studio (MIT licence), which says it gives the code of the main Algérie Poste office in each commune. We compared them one by one with those of ', ['GeoNames', U.gn], ' (CC BY 4.0 licence), which also gives the codes of many neighbourhood post offices.'],
      ['We also read addresses on the websites of the ', ['Bank of Algeria', U.boa], ', the banks BNA and CPA, and ministries. Result of comparing the two lists:'],
    ], two: 'Same code in both lists', newRow: 'Wilayas 49 to 58: recent code in one list, old code in the other', diffRow: 'The second list gives another code', oneRow: 'Commune or code missing from the second list', noneRow: 'No code found (Larbaa, wilaya of Batna)',
    hRen: 'Communes known by another name', pRen: `For ${RENAMED.length} communes, the list of codes uses a different name from the Journal officiel. We matched them within each wilaya. The search accepts both names.`, ren: 'See both names', cRen: ['Journal officiel', 'List of codes', 'Code'],
    limits: 'Limits', limitsP: [['This is not an official list. We found no complete list to download from Algérie Poste, only ', ['its map of post offices', U.map], '.'], ['The two lists may partly come from the same source. Their agreement rules out a copying error; it does not replace a check.'], ['For an important item of mail, check the code with the post office.']],
    fix: 'Report a code', fixP: 'Is a code wrong, or has it changed? Write to us with the name of the commune and the page or letter where you saw it.',
    related: [['Delivering without an address in Algeria (guide)', ADDRESS], ['An app for couriers (guide)', COURIER], ['Communes by wilaya: Excel, CSV and JSON', '/liste-communes-algerie-par-wilaya-excel-json/'], ['The 69 wilayas: codes and files', '/liste-69-wilayas-algerie-codes-excel-json/'], ['Phone codes and the +213 format', '/indicatif-telephonique-algerie-wilaya-format-numero-excel-json/'], ['Software and apps: what Symloop builds', '/services/software-engineering/'], ['All our verified lists', '/tech-algerie/']], home: 'Home',
  },
  ar: {
    seoTitle: 'الرمز البريدي في الجزائر: 69 ولاية و1541 بلدية',
    seoDescription: `الرمز البريدي للجزائر العاصمة ${E.alger} ووهران ${E.oran} وقسنطينة ${E.cons} وسطيف ${E.setif}: رموز الولايات الـ 69 والبلديات الـ 1541 مع البحث بالاسم أو بالرمز. ملفات Excel و CSV و JSON.`,
    keywords: 'الرمز البريدي الجزائر, الرمز البريدي لولاية, الرمز البريدي للجزائر العاصمة, الرمز البريدي وهران, الرموز البريدية لبلديات الجزائر, code postal algérie, zip code algeria',
    title: 'الرمز البريدي في الجزائر: الولايات الـ 69 وبلدياتها',
    lead: `يتكون الرمز البريدي الجزائري من 5 أرقام ويُكتب قبل اسم البلدية: ${E.alger} الجزائر العاصمة، ${E.oran} وهران، ${E.cons} قسنطينة، ${E.setif} سطيف. يشير الرقمان الأولان إلى ولاية، وتشير الأرقام الثلاثة الأخيرة إلى مكتب البريد.`,
    verified: 'تم التحقق في', by: 'قائمة تنشرها Symloop', nb: 'بلدية',
    search: 'البلدية أو الرمز البريدي', try: ['حيدرة', 'بوسعادة', E.touOld], wil: 'ولاية', oldIs: 'الرمز القديم:', isNew: (o) => `الرمز القديم: ${o}. اسأل مكتب البريد أيهما تستعمل.`,
    diff: (a) => `تعطي القائمة الثانية رمزاً آخر: ${a.join('، ')}. يحتاج إلى تحقق.`, one: 'قرأناه في قائمة واحدة فقط. يحتاج إلى تحقق.', none: 'لم نجد رمزاً لهذه البلدية.',
    found: (n) => `عدد البلديات: ${n}.`, near: 'لا يوجد اسم مطابق. هذه أقرب الأسماء.', wasOld: 'هذا رمز قديم. إليك الرمز الوارد في القائمة الحالية.', five: 'يتكون الرمز البريدي الجزائري من 5 أرقام.', nothing: 'لا توجد بلدية بهذا الاسم في القائمة.',
    nocode: (w) => (w ? `هذا الرمز غير موجود في القائمة. رقماه الأولان هما رقما ولاية ${w}: قد يكون رمز مكتب بريد في أحد الأحياء.` : 'هذا الرمز غير موجود في القائمة، ولا تستعمل أي ولاية هذين الرقمين الأولين.'), more: `تظهر أول ${LIMIT} بلدية. اكتب جزءاً أطول من الاسم.`,
    hCap: 'الرمز البريدي لكل ولاية', pCap: ['هو رمز البلدية مقر الولاية، ولبقية البلديات رموزها في الأسفل. بالنسبة إلى الولايات من 01 إلى 48، يكتب ', ['بنك الجزائر', U.boa], ' الرمز نفسه في عنوان وكالته.'], cCap: ['الرقم', 'الولاية', 'الرمز البريدي'],
    download: 'تحميل القائمة', free: ['يحتوي ملف Excel على البلديات ومقرات الولايات الـ 69 والرموز القديمة. يمكنك إعادة استعماله مع الإبقاء على ذكر ', ['المصدرين', U.lic], '.'],
    hAll: 'الرموز البريدية حسب البلدية', pAll: 'افتح ولاية. تدل النجمة على رمز يحتاج إلى تحقق: القائمتان اللتان قارنّاهما لا تتفقان، أو يوجد الرمز في واحدة منهما فقط.', nCom: (n) => `البلديات: ${n}`,
    hNew: 'الولايات من 49 إلى 58: رمزان حسب القائمة', pNew: `استُحدثت هذه الولايات العشر سنة 2019. تعطيها القائمة الأحدث رمزاً يبدأ برقم الولاية نفسها: ${E.tou} لتوقرت. أما القائمة الأخرى فتحتفظ بالرمز القديم ${E.touOld}. وفي ${CHANGED.length} بلدية من بلدياتها الـ ${N19} لا يختلف إلا الرقمان الأولان. لم نقرأ هذه الرموز الجديدة في أي موقع لهيئة عمومية. قبل إرسال بريد، اسأل مكتب البريد أيهما تستعمل.`, cNew: ['مقر الولاية', 'الرمز القديم', 'الرمز الأحدث'], allNew: 'كل البلديات المعنية',
    h26: 'وماذا عن الولايات المستحدثة سنة 2026؟', p26: `في القائمة التي قرأناها، تحتفظ بلديات الولايات من 59 إلى 69، وعددها ${N26}، برموزها: أفلو في الولاية 59 ورمزها ما زال ${E.aflou}، وبوسعادة في الولاية 68 ورمزها ما زال ${E.bous}. ولم نجد أي إعلان عن رموز جديدة.`,
    hPri: 'هيئات عمومية تكتب أحياناً رمزاً آخر', pPri: [`بحثنا عن عناوين تقع في مقرات الولايات من 49 إلى 69. من بين العناوين التي احتفظنا بها، وعددها ${PRINTED.length}، يحمل عنوان واحد فقط الرمز الوارد في القائمة. أما البقية فتذكر رمزاً مختلفاً، وهو أحياناً رمز مقر الولاية السابقة.`, 'إذا وصلك عنوان بأحد هذه الرموز، يبقى اسم البلدية أوثق دليل.'], cPri: ['البلدية والهيئة', 'الرمز المكتوب', 'رمز القائمة'], body: { bna: 'البنك الوطني الجزائري، قائمة الوكالات', cpa: 'القرض الشعبي الجزائري، صفحة الوكالة', cul: 'وزارة الثقافة، حظيرة الطاسيلي', cub: 'المركز الجامعي ببريكة', mines: 'الوزارة المكلفة بالمناجم، قائمة مؤسسات' },
    hAdr: 'كتابة الرمز في العنوان', pAdr: [['يُكتب الرمز مع اسم البلدية في السطر نفسه، وقبل الاسم. هذا ما تبينه ', ['بطاقة الاتحاد البريدي العالمي', U.upu], ' الخاصة بالجزائر، المؤرخة في جويلية 2002. وإذا كانت الرسالة من الخارج، أضف اسم البلد في السطر الأخير.']], adr: `اسم المرسل إليه\nالرقم والشارع، أو الحي والعمارة\n${E.setif} سطيف\nالجزائر`,
    hDev: 'استعمال الرموز البريدية في برنامج', pDev: 'توصيل، أو فوترة، أو بطاقة زبون: هذا ما نأخذه في الحسبان عندما يطلب التطبيق عنواناً في الجزائر.',
    dev: [
      ['حفظ الرمز كنص', `في القائمة ${ZERO} رمزاً يبدأ بصفر. وفي عمود من الأعداد يصبح 01000 هو 1000.`],
      ['السؤال عن البلدية أولاً', 'يختار الشخص ولايته ثم بلديته. يملأ البرنامج الرمز، ويمكن للشخص تصحيحه.'],
      ['عدم إيقاف الطلبية بسبب الرمز', 'كثير من الزبائن لا يعرفون رمزهم. الحقل الإجباري يضيع طلبيات.'],
      ['عدم استنتاج الولاية منه', `في ${N26} بلديات، الرقمان الأولان هما رقما الولاية السابقة. احفظ الولاية في حقل مستقل.`],
      ['قبول أكثر من رمز', 'في البلدية الكبيرة عدة مكاتب بريد، ومن ثم عدة رموز. قد يكون الرمز الغائب عن القائمة صحيحاً.'],
      ['التعرف على الرموز القديمة', `قد يكتب زبون من توقرت ${E.touOld}. على البرنامج أن يجد البلدية نفسها كما يجدها بالرمز ${E.tou}.`],
      ['معرّف مستقل لكل بلدية', 'قد يتغير الرمز البريدي. لا ينبغي أن يكون هو المفتاح الذي يميز البلدية في قاعدة البيانات.'],
      ['طلب معلم قريب', 'يوصل الرمز إلى مكتب البريد لا إلى الباب. للتوصيل تحتاج إلى نقطة على الخريطة ورقم هاتف.'],
    ],
    js: 'تنظيف الرمز بلغة JavaScript', jsP: 'تتحقق الدالة من شكل الرمز، ولا تقول هل هو موجود. لمعرفة ذلك قارنه بملف JSON.',
    sym: 'تبني Symloop برامج حسب الطلب ومنصات ويب وتطبيقات iOS و Android من الجزائر العاصمة وسطيف. تعتمد نطاقاً مكتوباً قبل البداية، وترى عرضاً كل أسبوعين، والشيفرة والحسابات باسمك.', cta: 'لنتحدث عن مشروعك',
    faqT: 'أسئلة شائعة',
    faq: [
      ['ما هو الرمز البريدي للجزائر؟', `لا يوجد رمز واحد لكل البلاد. لكل بلدية رمزها المكون من 5 أرقام. في استمارة أجنبية اكتب رمز بلديتك، مثل ${E.alger} للجزائر الوسطى.`],
      ['ما هو الرمز البريدي للجزائر العاصمة؟', `${E.alger} للجزائر الوسطى. وللبلديات الأخرى رموزها: ${E.hydra} في حيدرة، و${E.kouba} في القبة، و${E.bez} في باب الزوار، و${E.bmr} في بئر مراد رايس.`],
      ['ما هو الرمز البريدي لوهران؟', `${E.oran} لبلدية وهران. وتبدأ رموز بقية بلديات الولاية بالرقم 31 أيضاً.`],
      ['هل Zip code هو الرمز البريدي؟', 'نعم. هو الاسم الأمريكي للرمز البريدي. إذا طلبته استمارة بالإنجليزية فاكتب أرقامك الخمسة.'],
      ['هل الرمز البريدي هو رمز الولاية؟', 'لا. رمز الولاية من رقمين، من 01 إلى 69. أما الرمز البريدي فمن 5 أرقام، ولا تظهر الأرقام من 59 إلى 69 حتى الآن في بداية أي رمز قرأناه.'],
      ['ما هو الرمز البريدي لتوقرت؟', `${E.tou} في القائمة الأحدث، و${E.touOld} في القائمة الأقدم حين كانت توقرت تابعة لولاية ورقلة. وما زال بنكان عموميان يكتبان 30200 أو 30000. اسأل مكتب بريدك قبل إرسال بريد مهم.`],
      ['أين أتحقق من رمز بريدي؟', 'في خريطة مكاتب بريد الجزائر baridimap.poste.dz، أو لدى مكتب بريدك.'],
    ],
    method: 'المنهجية', methodP: [
      ['أسماء البلديات من الجريدة الرسمية. أما الرموز فمن ', ['geoalgeria', U.geo], '، وهي قائمة مفتوحة تنشرها Yasser’s studio برخصة MIT، وتقول إنها تعطي رمز المكتب الرئيسي لبريد الجزائر في كل بلدية. قارنّاها رمزاً رمزاً مع رموز ', ['GeoNames', U.gn], ' (رخصة CC BY 4.0) التي تعطي أيضاً رموز كثير من مكاتب الأحياء.'],
      ['وقرأنا أيضاً عناوين في مواقع ', ['بنك الجزائر', U.boa], ' والبنك الوطني الجزائري والقرض الشعبي الجزائري ووزارات. نتيجة مقارنة القائمتين:'],
    ], two: 'الرمز نفسه في القائمتين', newRow: 'الولايات من 49 إلى 58: الرمز الأحدث في قائمة والقديم في الأخرى', diffRow: 'تعطي القائمة الثانية رمزاً آخر', oneRow: 'البلدية أو الرمز غير موجود في القائمة الثانية', noneRow: 'لم نجد رمزاً (لارباع، ولاية باتنة)',
    hRen: 'بلديات معروفة باسم آخر', pRen: `في ${RENAMED.length} بلدية، تستعمل قائمة الرموز اسماً غير الاسم الوارد في الجريدة الرسمية. قابلنا بين الاسمين داخل كل ولاية، ويقبل البحث كليهما.`, ren: 'عرض الاسمين', cRen: ['الجريدة الرسمية', 'قائمة الرموز', 'الرمز'],
    limits: 'الحدود', limitsP: [['هذه ليست قائمة رسمية. لم نجد لدى بريد الجزائر قائمة كاملة للتحميل، بل ', ['خريطة مكاتبه', U.map], ' فقط.'], ['قد يكون للقائمتين مصدر مشترك في جزء منهما. اتفاقهما يستبعد خطأ النسخ، لكنه لا يغني عن التحقق.'], ['قبل إرسال بريد مهم، تحقق من الرمز لدى مكتب البريد.']],
    fix: 'الإبلاغ عن رمز', fixP: 'هل هناك رمز خاطئ أو رمز تغير؟ راسلنا مع اسم البلدية والصفحة أو الرسالة التي رأيته فيها.',
    related: [['التوصيل دون عنوان في الجزائر (دليل)', ADDRESS], ['تطبيق للموزعين (دليل)', COURIER], ['البلديات حسب الولاية: Excel و CSV و JSON', '/liste-communes-algerie-par-wilaya-excel-json/'], ['الولايات الـ 69: الرموز والملفات', '/liste-69-wilayas-algerie-codes-excel-json/'], ['رموز الهاتف وصيغة \u2066+213\u2069', '/indicatif-telephonique-algerie-wilaya-format-numero-excel-json/'], ['البرامج والتطبيقات: ما تبنيه Symloop', '/services/software-engineering/'], ['كل قوائمنا المتحقق منها', '/tech-algerie/']], home: 'الرئيسية',
  },
};

const GOLD = '#E9CD86';
const S = {
  main: { background: '#000', color: '#fff', minHeight: '100vh', padding: '132px 20px 96px' },
  wrap: { maxWidth: 1080, margin: '0 auto' },
  h1: { fontSize: 'clamp(30px,4.4vw,46px)', fontWeight: 300, lineHeight: 1.15, margin: '0 0 20px', maxWidth: 900 },
  lead: { fontSize: 19, lineHeight: 1.65, color: 'rgba(255,255,255,.88)', maxWidth: 860, margin: 0 },
  meta: { display: 'flex', flexWrap: 'wrap', gap: '8px 26px', margin: '26px 0 0', padding: '14px 0', borderTop: '1px solid rgba(255,255,255,.16)', borderBottom: '1px solid rgba(255,255,255,.16)', fontSize: 14, color: 'rgba(255,255,255,.7)' },
  h2: { fontSize: 26, fontWeight: 400, lineHeight: 1.3, margin: '64px 0 14px' },
  p: { fontSize: 16.5, lineHeight: 1.7, color: 'rgba(255,255,255,.78)', maxWidth: 860, margin: '0 0 12px' },
  th: { textAlign: 'start', fontSize: 13, fontWeight: 500, color: 'rgba(255,255,255,.6)', padding: '12px 10px', borderBottom: '1px solid rgba(255,255,255,.22)' },
  td: { fontSize: 16, lineHeight: 1.5, color: 'rgba(255,255,255,.86)', padding: '11px 10px', borderBottom: '1px solid rgba(255,255,255,.1)', verticalAlign: 'top' },
  num: { fontVariantNumeric: 'tabular-nums', fontWeight: 600, color: GOLD, whiteSpace: 'nowrap' },
  small: { fontSize: 13, lineHeight: 1.5, color: 'rgba(255,255,255,.58)', marginTop: 3 },
  btn: { display: 'inline-flex', alignItems: 'center', minHeight: 46, padding: '0 22px', borderRadius: 6, border: `1px solid ${GOLD}`, color: GOLD, textDecoration: 'none', fontSize: 16 },
};
const CSS = `.pc-f{min-height:54px;padding:0 16px;font-size:20px;color:#fff;background:#0f0f0f;border:1px solid rgba(255,255,255,.4);border-radius:6px;width:100%}.pc-f:focus-visible,.pc-b:focus-visible{outline:2px solid #E9CD86;outline-offset:2px}.pc-b{min-height:46px;padding:0 16px;border-radius:6px;border:1px solid rgba(255,255,255,.4);background:none;color:#fff;font:inherit;font-size:16px;cursor:pointer}.pc-l{margin:0;padding:6px 0 18px;list-style:none;columns:300px;column-gap:36px}.pc-l li{break-inside:avoid;padding:5px 0;font-size:15.5px;line-height:1.5;color:rgba(255,255,255,.88)}.pc-l b{display:inline-block;min-width:62px;font-weight:600;color:#E9CD86;font-variant-numeric:tabular-nums}.pc-l i{font-style:normal;color:rgba(255,255,255,.55);margin-inline-start:8px}.pc-d{border-top:1px solid rgba(255,255,255,.14)}.pc-d summary{cursor:pointer;min-height:52px;display:flex;align-items:center;gap:12px;font-size:17px}.pc-d summary::-webkit-details-marker{display:none}.pc-d summary i{margin-inline-start:auto;font-style:normal;font-size:14px;color:rgba(255,255,255,.6)}.pc-d summary i:after{content:'+';display:inline-block;width:22px;text-align:end;color:#E9CD86;font-size:18px}.pc-d[open] summary i:after{content:'–'}`;
const A = { color: '#fff', textDecorationColor: 'rgba(255,255,255,.4)', textUnderlineOffset: 3 };
const PRE = { margin: '12px 0 26px', padding: 18, background: '#0f0f0f', border: '1px solid rgba(255,255,255,.16)', borderRadius: 6, overflowX: 'auto', fontSize: 14, lineHeight: 1.7, textAlign: 'left' };
const H3 = { fontSize: 19, fontWeight: 500, margin: '28px 0 8px' };
const TB = { width: '100%', borderCollapse: 'collapse' };

export default function Page({ locale }) {
  const L = ['fr', 'en', 'ar'].includes(locale) ? locale : 'fr';
  const t = T[L]; const rtl = L === 'ar';
  const [q, setQ] = useState('');
  const r = useMemo(() => find(q), [q]);
  const base = `https://symloop.com${L === 'en' ? '' : `/${L}`}/${SLUG}/`;
  const flat = (x) => x.map((y) => (typeof y === 'string' ? y : <a key={y[1]} href={y[1]} rel="noopener" target="_blank" style={A}>{y[0]}</a>));
  const code = { ...S.td, ...S.num, fontSize: 18, width: 84 };
  const note = (c) => (c.st === 'two' ? null : c.st === 'new' ? t.isNew(c.old) : c.st === 'diff' ? t.diff(c.alt) : c.st === 'one' ? t.one : t.none);
  const said = r.k === 'empty' ? '' : r.k === 'five' ? t.five : r.k === 'none' ? t.nothing : r.k === 'nocode' ? t.nocode(r.w ? wn({ w: r.w }, L) : null) : r.k === 'old' ? t.wasOld : r.k === 'near' ? t.near : t.found(r.list.length);
  const structuredData = [
    { '@context': 'https://schema.org', '@type': 'Dataset', name: t.title, description: t.seoDescription, url: base, inLanguage: ['fr', 'en', 'ar'], dateModified: VERIFIED_ON, isAccessibleForFree: true, license: `https://symloop.com${U.lic}`, spatialCoverage: { '@type': 'Country', name: 'Algeria' }, creator: { '@type': 'Organization', name: 'Symloop', url: 'https://symloop.com/' }, isBasedOn: [U.geo, U.gn, U.upu], distribution: FILES.map(([name, f, type]) => ({ '@type': 'DataDownload', name, encodingFormat: type, contentUrl: `https://symloop.com${f}` })) },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: t.faq.map(([a, b]) => ({ '@type': 'Question', name: a, acceptedAnswer: { '@type': 'Answer', text: b } })) },
  ];
  return (
    <>
      <SEO title={t.seoTitle} description={t.seoDescription} keywords={t.keywords} type="article" structuredData={structuredData} localBusiness={false} breadcrumbs={[{ name: t.home, url: 'https://symloop.com/' }, { name: t.title, url: base }]} />
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <main dir={rtl ? 'rtl' : 'ltr'} style={S.main}>
        <article style={S.wrap}>
          <h1 style={S.h1}>{t.title}</h1>
          <p style={S.lead}>{t.lead}</p>
          <div style={S.meta}><span>{t.verified} <time dateTime={VERIFIED_ON}>{DATE[L]}</time></span><span>{nf(TOTAL, L)} {t.nb}</span><span>{t.by}</span></div>

          <section id="chercher" style={{ margin: '36px 0 0', maxWidth: 640 }}>
            <label htmlFor="pq" style={{ display: 'block', margin: '0 0 8px', fontSize: 17 }}>{t.search}</label>
            <input id="pq" className="pc-f" type="search" value={q} onChange={(e) => setQ(e.target.value)} autoComplete="off" />
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, margin: '10px 0 0' }}>{t.try.map((x) => (<button key={x} type="button" className="pc-b" onClick={() => setQ(x)}>{x}</button>))}</div>
            <p role="status" style={{ ...S.p, fontSize: 15.5, margin: '14px 0 0', minHeight: 26 }}>{said}</p>
            {r.list.length ? (<><table id="resultats" style={TB}><tbody>{r.list.slice(0, LIMIT).map((c) => (<tr key={c.id}>
              <td style={{ ...code, fontSize: 21 }}>{c.code || '—'}</td>
              <td style={S.td}><span style={{ color: '#fff' }}>{cn(c, L)}</span>{c.ofr ? ` (${rtl ? c.oar : c.ofr})` : ''}<div style={S.small}>{t.wil} {c.w} {wn(c, L)}</div>{note(c) ? <div style={S.small}>{note(c)}</div> : null}</td></tr>))}</tbody></table>
              {r.list.length > LIMIT ? <p style={{ ...S.small, fontSize: 14.5, marginTop: 12 }}>{t.more}</p> : null}</>) : null}
          </section>

          <section id="chefs-lieux"><h2 style={{ ...S.h2, marginTop: 48 }}>{t.hCap}</h2><p style={S.p}>{flat(t.pCap)}</p>
            <table style={{ ...TB, maxWidth: 640 }}><thead><tr>{t.cCap.map((x) => (<th key={x} scope="col" style={S.th}>{x}</th>))}</tr></thead>
              <tbody>{CAPS.map((c) => (<tr key={c.w} id={`wilaya-${c.w}`}><td style={{ ...S.td, color: 'rgba(255,255,255,.6)', width: 44 }}>{c.w}</td><td style={{ ...S.td, color: '#fff' }}>{wn(c, L)}{c.old ? <div style={S.small}>{t.oldIs} {c.old}</div> : null}</td><td style={code}>{c.code}</td></tr>))}</tbody></table></section>

          <div style={{ margin: '40px 0 0' }}>
            <strong style={{ fontWeight: 500, fontSize: 17 }}>{t.download}</strong>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, margin: '12px 0 10px' }}>{FILES.map(([name, f]) => (<a key={f} href={f} download style={S.btn}>{name}</a>))}</div>
            <p style={{ ...S.small, fontSize: 14.5, maxWidth: 720 }}>{flat(t.free)}</p>
          </div>

          <section id="communes"><h2 style={S.h2}>{t.hAll}</h2><p style={{ ...S.p, marginBottom: 20 }}>{t.pAll}</p>
            {WILAYAS.map((w) => (<details key={w.code} id={`codes-${w.code}`} className="pc-d"><summary><span style={S.num}>{w.code}</span><strong style={{ fontWeight: 500 }}>{wn({ w: w.code }, L)}</strong><i>{t.nCom(IN[w.code].length)}</i></summary>
              <ul className="pc-l">{IN[w.code].map((c) => (<li key={c.id}><b>{c.code || '—'}{c.st === 'diff' || c.st === 'one' ? '*' : ''}</b>{cn(c, L)}<i lang={rtl ? 'fr' : 'ar'}>{rtl ? c.fr : c.ar}</i></li>))}</ul></details>))}</section>

          <section id="codes-changes"><h2 style={S.h2}>{t.hNew}</h2><p style={S.p}>{t.pNew}</p>
            <table style={{ ...TB, maxWidth: 640 }}><thead><tr>{t.cNew.map((x) => (<th key={x} scope="col" style={S.th}>{x}</th>))}</tr></thead>
              <tbody>{NEW19.map((c) => (<tr key={c.w}><td style={{ ...S.td, color: '#fff' }}>{c.w} {cn(c, L)}</td><td style={{ ...S.td, fontVariantNumeric: 'tabular-nums' }}>{c.old}</td><td style={code}>{c.code}</td></tr>))}</tbody></table>
            <details className="pc-d" style={{ marginTop: 18, maxWidth: 640 }}><summary style={{ color: GOLD }}><span>{t.allNew}</span><i>{CHANGED.length}</i></summary>
              <table style={TB}><tbody>{CHANGED.map((c) => (<tr key={c.id}><td style={S.td}>{cn(c, L)}<div style={S.small}>{c.w} {wn(c, L)}</div></td><td style={{ ...S.td, fontVariantNumeric: 'tabular-nums' }}>{c.old}</td><td style={code}>{c.code}</td></tr>))}</tbody></table></details>
            <h3 style={H3}>{t.h26}</h3><p style={S.p}>{t.p26}</p></section>

          <section id="autres-codes-ecrits"><h2 style={S.h2}>{t.hPri}</h2>{t.pPri.map((x) => (<p key={x} style={S.p}>{x}</p>))}
            <table style={{ ...TB, maxWidth: 760 }}><thead><tr>{t.cPri.map((x) => (<th key={x} scope="col" style={S.th}>{x}</th>))}</tr></thead>
              <tbody>{PRINTED.map(([w, fr, c, body, href]) => { const x = IN[w].find((y) => y.fr === fr); return (<tr key={fr + c + body}><td style={{ ...S.td, color: '#fff' }}>{cn(x, L)}<div style={S.small}><a href={href} rel="noopener" target="_blank" style={{ color: 'inherit' }}>{t.body[body]}</a></div></td><td style={{ ...S.td, fontVariantNumeric: 'tabular-nums' }}>{c}</td><td style={code}>{x.code}</td></tr>); })}</tbody></table></section>

          <section id="ecrire-une-adresse"><h2 style={S.h2}>{t.hAdr}</h2>{t.pAdr.map((x, i) => (<p key={i} style={S.p}>{flat(x)}</p>))}
            <pre dir={rtl ? 'rtl' : 'ltr'} style={{ ...PRE, fontFamily: 'inherit', fontSize: 17, maxWidth: 420, textAlign: 'start', whiteSpace: 'pre-wrap' }}>{t.adr}</pre></section>

          <section id="logiciel-ou-application"><h2 style={S.h2}>{t.hDev}</h2><p style={S.p}>{t.pDev}</p>
            <dl style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,360px),1fr))', gap: '22px 40px', margin: '22px 0 28px' }}>{t.dev.map(([a, b]) => (<div key={a}><dt style={{ fontSize: 17, fontWeight: 500, margin: '0 0 5px' }}>{a}</dt><dd style={{ margin: 0, fontSize: 15.5, lineHeight: 1.65, color: 'rgba(255,255,255,.78)' }}>{b}</dd></div>))}</dl>
            <h3 style={H3}>{t.js}</h3><p style={S.p}>{t.jsP}</p><pre dir="ltr" tabIndex={0} style={PRE}><code>{JS}</code></pre>
            <p style={S.p}>{t.sym}</p><p style={{ margin: '20px 0 0' }}><Link href="/contact/" style={{ ...S.btn, background: GOLD, color: '#000' }}>{t.cta}</Link></p></section>

          <section><h2 style={S.h2}>{t.faqT}</h2>{t.faq.map(([a, b]) => (<div key={a} style={{ borderTop: '1px solid rgba(255,255,255,.12)', padding: '18px 0' }}><h3 style={{ fontSize: 18, fontWeight: 500, margin: '0 0 8px' }}>{a}</h3><p style={{ ...S.p, margin: 0 }}>{b}</p></div>))}</section>

          <section id="methode"><h2 style={S.h2}>{t.method}</h2>{t.methodP.map((x, i) => (<p key={i} style={S.p}>{flat(x)}</p>))}
            <table style={{ ...TB, maxWidth: 640, margin: '18px 0' }}><tbody>{[[BOTH, t.two], [CHANGED.length, t.newRow], [DIFF, t.diffRow], [ONE, t.oneRow], [count('none'), t.noneRow]].map(([n, x]) => (<tr key={x}><td style={{ ...code, textAlign: 'start' }}>{nf(n, L)}</td><td style={S.td}>{x}</td></tr>))}</tbody></table></section>
          <section id="autres-noms"><h2 style={S.h2}>{t.hRen}</h2><p style={S.p}>{t.pRen}</p>
            <details className="pc-d" style={{ maxWidth: 760 }}><summary style={{ color: GOLD }}><span>{t.ren}</span><i>{RENAMED.length}</i></summary><table style={TB}><thead><tr>{t.cRen.map((x) => (<th key={x} scope="col" style={S.th}>{x}</th>))}</tr></thead><tbody>{RENAMED.map((c) => (<tr key={c.id}><td style={S.td}>{cn(c, L)}<div style={S.small}>{c.w} {wn(c, L)}</div></td><td style={S.td}>{rtl ? c.oar : c.ofr}</td><td style={code}>{c.code}</td></tr>))}</tbody></table></details></section>
          <section><h2 style={S.h2}>{t.limits}</h2>{t.limitsP.map((x, i) => (<p key={i} style={S.p}>{flat(x)}</p>))}</section>
          <section><h2 style={S.h2}>{t.fix}</h2><p style={S.p}>{t.fixP} <a href="mailto:contact@symloop.com" style={{ color: '#fff' }}><bdi dir="ltr">contact@symloop.com</bdi></a></p></section>

          <p style={{ ...S.p, marginTop: 44, maxWidth: 'none' }}>{t.related.map(([x, href], i) => (<span key={href}>{i ? ' · ' : ''}<Link href={href} style={{ color: '#fff' }}>{x}</Link></span>))}</p>
        </article>
      </main>
    </>
  );
}

export async function getStaticProps({ locale }) {
  return { props: { locale: locale || 'fr', ...(await serverSideTranslations(locale || 'fr', ['common'])) } };
}
