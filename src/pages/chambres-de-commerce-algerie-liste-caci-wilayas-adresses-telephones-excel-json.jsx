// /chambres-de-commerce-algerie-liste-caci-wilayas-adresses-telephones-excel-json/ — source page: the national chamber, the 58 wilaya chambers, chambers with other countries and the 42 business councils,
// a search by wilaya, code or country that runs in the browser, Excel, CSV and JSON files. FR / EN / AR. Data: src/data/sources/algeria-chambers-of-commerce-2027.js.
import { useMemo, useState } from 'react';
import Link from 'next/link';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SEO from '../components/SEO';
import { CHAMBERS, COUNCILS, NEW_WILAYAS, VERIFIED_ON, WILAYAS } from '../data/sources/algeria-chambers-of-commerce-2027';

const SLUG = 'chambres-de-commerce-algerie-liste-caci-wilayas-adresses-telephones-excel-json';
const TAR = '/tarif-douanier-algerie-code-douanier-sections-chapitres-positions-excel-json/';
const EMB = '/ambassades-en-algerie-liste-adresses-telephones-consulats-alger-oran-annaba-excel-json/';
const WIL = '/liste-69-wilayas-algerie-codes-excel-json/';
const TEL = '/indicatif-telephonique-algerie-wilaya-format-numero-excel-json/';
const ASSO = '/blog/site-web-pour-association-algerie-2027-adherents-cotisations-evenements-logiciel-de-gestion/';
const ANNU = '/blog/comment-creer-un-annuaire-en-ligne-en-algerie-2027-annuaire-d-entreprises-fiches-verifiees-revendication-recherche-par-wilaya-revue-annuelle/';
const CRM = '/blog/logiciel-crm-algerie-2027-portefeuille-clients-pipeline-relances-devis-prevision-commerciaux/';
const F = '/data/chambres-de-commerce-algerie';
const FILES = [['Excel', `${F}.xlsx`, 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'], ['CSV', `${F}.csv`, 'text/csv'], ['JSON', `${F}.json`, 'application/json']];
const U = { dec: 'https://www.joradp.dz/FTP/JO-FRANCAIS/2022/F2022015.pdf', arr: 'https://www.joradp.dz/FTP/JO-FRANCAIS/2022/F2022052.pdf', arrAr: 'https://www.joradp.dz/FTP/JO-ARABE/2022/A2022052.pdf', caci: 'https://www.caci.dz/chambre_de_commerces', min: 'https://www.commerce.gov.dz/fr/annuaires-des-chambres-de-commerce-et-d-industrie', cert: 'https://commerce.gov.dz/fr/certificat-d-origine', ec: 'https://ec.caci.dz/', bc: 'https://bc.caci.dz/', form: 'https://formations.caci.dz/', bourse: 'https://bourse.caci.dz/', ae: 'https://www.aljazeera.com/news/2026/9/10/algeria-cuts-diplomatic-ties-with-uae-what-we-know', it: 'https://news.radioalgerie.dz/fr/node/82234' };
const W58 = CHAMBERS.filter((r) => r.type === 'W');
const GROUPS = [[1, 16], [17, 32], [33, 48], [49, 58]].map(([a, b]) => W58.filter((r) => +r.code >= a && +r.code <= b)).concat([CHAMBERS.filter((r) => r.type === 'B'), CHAMBERS.filter((r) => r.type === 'A')]);
// chambers with a landline on CACI's website that the ministry's directory also lists, and those whose two lists share no number
const COMPARED = W58.filter((r) => r.phones.length && +r.code < 49);
const APART = COMPARED.filter((r) => r.listPhones.length && !r.listPhones.some((x) => r.phones.includes(x)));
const ROWS = [...W58, ...CHAMBERS.filter((r) => r.type !== 'W'), ...COUNCILS.map((c, i) => ({ id: `c${i}`, type: 'C', code: '', country: c, address: '', phones: [], email: '', site: '', page: c.url, listAddress: '', listPhones: [], alias: `${c.adj} ${c.adj}e ${c.adj}ne` }))];
const label = (r, L, t) => {
  if (r.type === 'N') return t.caci; if (r.type === 'C') return t.council(r.country[L]); if (r.title) return r.title;
  const w = WILAYAS[r.code][L];
  return L === 'fr' ? `${w} (${r.code})\u00a0: chambre de wilaya ${r.name.fr}` : L === 'en' ? `${w} (${r.code}): ${r.name.en} Wilaya Chamber` : `${w} (${r.code}): الغرفة الولائية ${r.name.ar}`;
};
const norm = (s) => s.normalize('NFD').replace(/[\u0300-\u036f\u064B-\u065F]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/œ/g, 'oe').replace(/ı/g, 'i').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
// names that answer on their own: wilaya, code, name of the chamber, country
const KEYS = ROWS.map((r) => (r.type === 'W' ? [r.code, `${+r.code}`, WILAYAS[r.code].fr, WILAYAS[r.code].en, WILAYAS[r.code].ar, r.name.en, r.name.fr, r.name.ar.replace(/^(لل|ل)/, '')] : r.type === 'N' ? ['caci', 'alger', 'algiers', 'الجزائر'] : [r.country.fr, r.country.en, r.country.ar]).concat(r.alias.split(' ')).filter(Boolean).map(norm));
const FULL = ROWS.map((r, i) => ` ${KEYS[i].join(' ')} ${norm(`${r.title || ''} ${r.type === 'W' ? r.address : ''}`)} `);
// words people type around the place: "chambre de commerce et d'industrie d'Oran", "غرفة التجارة والصناعة لولاية وهران"
const SKIP = new Set("chambre chambres commerce industrie cci cw wilaya conseil affaires adresse telephone numero contact algerie algeria algero algerian d de du des l la le les a au aux et en the of in and chamber chambers council business address phone industry غرفه الغرفه غرف الغرف التجاره تجاره للتجاره والصناعه الصناعه صناعه والتجاره الولائيه ولايه لولايه بولايه مجلس الاعمال بين و في ب ل عنوان رقم هاتف".split(' ').map(norm));
const pick = (ids) => ids.map((i) => ROWS[i]);
const search = (raw) => {
  const q = norm(raw); if (!q) return null; const words = q.split(' ');
  let kept = words.filter((w) => !SKIP.has(w)); if (!kept.length) return null;
  const exact = (x) => pick(KEYS.map((_, i) => i).filter((i) => KEYS[i].includes(x)));
  const fresh = (x) => { const n = NEW_WILAYAS.find((y) => [y.code, norm(y.fr), norm(y.ar)].includes(x)); return n ? Object.assign(W58.filter((r) => r.code === n.from), { moved: n }) : null; };
  // "chambre algéro-italienne", "الغرفة الجزائرية الإيطالية": the other country decides
  if (kept.length > 1) kept = kept.filter((w) => w !== norm('الجزائرية'));
  // بوهران, لوهران: try the word without its prefix; الإيطالية: try the beginning of the country name
  const known = (w) => FULL.some((f) => f.includes(` ${w}`));
  const bare = kept.map((w) => (known(w) ? w : /^[بلو]/.test(w) && FULL.some((f) => f.includes(` ${w.slice(1)} `)) ? w.slice(1) : /^ال.{3,}يه$/.test(w) && known(w.slice(2, -2)) ? w.slice(2, -2) : w));
  for (const x of [q, kept.join(' '), bare.join(' ')]) { const n = fresh(x); if (n) return n; const hit = exact(x); if (hit.length) return hit; }
  if (kept.join('').length < 2) return []; kept = bare;
  return pick(FULL.map((_, i) => i).filter((i) => kept.every((y) => FULL[i].includes(` ${y}`))));
};
const JS = `async function chamberOf(code) {
  const url = 'https://symloop.com/data/chambres-de-commerce-algerie.json';
  const data = await (await fetch(url)).json();
  const byCode = c => data.chambers.find(x => x.type === 'wilaya' && x.wilaya_code === c);
  const wilaya = String(code).padStart(2, '0');
  // wilayas created in 2026 have no chamber of their own
  const recent = data.wilayas_without_chamber.find(x => x.code === wilaya);
  return { chamber: byCode(recent ? recent.former_wilaya : wilaya), ofFormerWilaya: Boolean(recent) };
}
const { chamber, ofFormerWilaya } = await chamberOf(59);
// chamber.wilaya: 'Laghouat', ofFormerWilaya: true`;
const DATE = { fr: '1er janvier 2027', en: '1 January 2027', ar: '1 جانفي 2027' };

const T = {
  fr: {
    seoTitle: 'Chambre de commerce en Algérie : liste, adresses, téléphones',
    seoDescription: 'Chambre de commerce en Algérie : la CACI et les 58 chambres de wilaya, adresse, téléphone, courriel. Chambres algéro-française et allemande. Excel, CSV, JSON.',
    keywords: 'chambre de commerce algérie, chambre de commerce alger, chambre de commerce oran, chambre algérienne de commerce et d’industrie, caci algérie, cci mezghena, chambre de commerce sétif, chambre de commerce constantine, الغرفة الجزائرية للتجارة والصناعة',
    title: 'Chambres de commerce en Algérie : la CACI et les 58 chambres de wilaya, adresses et téléphones',
    lead: 'La Chambre Algérienne de Commerce et d’Industrie (CACI) a son siège à Alger, et un arrêté de 2022 lui donne 58 chambres de wilaya. Tapez votre wilaya : vous obtenez l’adresse, le téléphone et le courriel, lus le 1er janvier 2027.',
    verified: 'Vérifié le', by: 'Page publiée par Symloop, société privée', nb: '58 chambres de wilaya, la CACI, 10 chambres avec l’étranger',
    search: 'Wilaya, code ou pays', try: ['Alger', 'Oran', 'Sétif', 'France'],
    local: 'La recherche se fait dans votre navigateur. Rien n’est envoyé.',
    all: 'Toutes les chambres, par code de wilaya. Ouvrez une partie, ou cherchez ci-dessus.', hits: (n) => (n === 1 ? '1 chambre trouvée.' : `${n} chambres trouvées.`), none: (x) => `Aucune chambre trouvée pour « ${x} ». Essayez le nom ou le code de la wilaya.`,
    moved: (a, b) => `L’arrêté de 2022 ne nomme pas de chambre pour ${a}, wilaya créée en 2026. Son territoire appartenait à ${b}, dont voici la chambre. Demandez-lui si elle traite votre dossier.`,
    group: ['Wilayas 01 à 16, d’Adrar à Alger', 'Wilayas 17 à 32, de Djelfa à El Bayadh', 'Wilayas 33 à 48, d’Illizi à Relizane', 'Wilayas 49 à 58, de Timimoun à El Meniaâ', 'Entre l’Algérie et un autre pays', 'Chambres communes aux pays arabes'], count: (n) => `${n} chambres`,
    caci: 'Chambre Algérienne de Commerce et d’Industrie (CACI)', council: (c) => `Conseil d’affaires Algérie et ${c}`, councilNote: 'Inscrit sur le site des conseils d’affaires de la CACI. Cela ne dit pas s’il est actif.',
    page: 'Fiche sur le site de la CACI', official: 'Page officielle', site: 'Site de la chambre', down: 'Site annoncé, sans réponse le 1er janvier 2027', error: 'Site annoncé, en erreur le 1er janvier 2027', fax: 'Fax', list: 'L’annuaire du ministère du Commerce donne', empty: 'La CACI n’affiche aucune coordonnée pour cette chambre.',
    note: {
      16: 'Le site de la chambre donne une autre adresse : cité Les Annassers 04, bâtiment 91, porte 2, à Kouba. Écrivez avant de vous déplacer.', 18: 'Le site de la chambre donne la cité administrative, 1er étage. Le téléphone est le même.', 57: 'La fiche de la CACI ne donne qu’un numéro de mobile.', 31: 'La fiche de la CACI ne donne pas de téléphone.', 35: 'Courriel lu dans l’annuaire du ministère.', 39: 'Courriel lu dans l’annuaire du ministère.',
      fr: 'Siège social : Lot 94, quartier des affaires, Bab Ezzouar.', us: 'Bureau d’Alger. Siège à Washington : 1025 Connecticut Avenue NW, +1 202 808 8962.', gb: 'Bureau d’Alger. À Londres : County Hall, SE1 7GN. Dernière activité datée que nous avons vue : juin 2025.', de: 'Site en allemand.', 'ar-gb': 'Adresse annoncée comme temporaire depuis avril 2026.',
    },
    download: 'Télécharger la liste', free: 'Une ligne par chambre : wilaya en français et en arabe, nom officiel, adresse, téléphones, fax, courriel, site et page lue. Les 42 conseils d’affaires sont dans une seconde feuille. Libre de réutilisation, avec un lien vers cette page.',
    hRole: 'Que fait la CACI, et que fait la chambre de wilaya ?', role: [
      ['Depuis ', ['le décret 22-83 du 26 février 2022', U.dec], ', il n’y a plus qu’un seul établissement : la CACI. Les anciennes chambres de commerce et d’industrie, les « CCI », sont devenues ses annexes, sous le nom de chambres de wilaya. Beaucoup gardent encore « CCI » dans leur courriel.'],
      ['Pour adhérer, il faut être inscrit au registre du commerce. Le dossier se dépose à la chambre de votre wilaya, et la carte d’adhésion est délivrée au commerçant (article 39 du décret).'],
      ['Pour l’arbitrage d’un litige commercial, c’est la CACI elle-même : le décret lui donne une institution de conciliation et d’arbitrage (article 12).'],
      ['La CACI a aussi ', ['un centre de formation', U.form], ' et ', ['une bourse d’affaires en ligne', U.bourse], ', où paraissent des appels d’offres et des offres de partenariat.'],
    ],
    hCert: 'Où demander un certificat d’origine ?', cert: [
      ['La CACI délivre le certificat d’origine non préférentiel, celui qui dit seulement d’où vient la marchandise. ', ['Le ministère du Commerce', U.cert], ' précise que les formulaires se trouvent à la librairie de la CACI et dans les chambres de wilaya.'],
      ['Pour l’EUR1, vers l’Union européenne, seules les douanes algériennes peuvent viser le document. La page de la CACI dit la même chose du certificat de la zone de libre-échange africaine.'],
      ['La CACI propose aussi ', ['une plateforme pour demander le certificat en ligne', U.ec], '. Contact affiché : certification@caci.dz.'],
    ],
    hCou: 'Les 42 conseils d’affaires de la CACI', cou: ['Un conseil d’affaires réunit des entreprises de deux pays. ', ['Le site de la CACI', U.bc], ' en inscrit 42. Touchez un pays pour ouvrir sa page. Contact commun : bc-info@caci.dz, +213 23 16 16 31.'],
    cou2: ['La France, l’Allemagne, l’Espagne, la Turquie, la Chine, la Tunisie, les États-Unis et le Canada n’y figurent pas. Les Émirats arabes unis y sont encore, alors que l’Algérie a rompu ses relations avec eux ', ['le 10 septembre 2026', U.ae], '. La dernière date que nous avons lue sur ce site est avril 2024.'],
    cou3: ['Avec l’Italie, une chambre de commerce est en projet : ', ['la radio publique algérienne', U.it], ' en parlait au futur en mars 2026. Nous n’avons pas trouvé d’annonce d’ouverture.'],
    hDiff: 'Pourquoi deux listes officielles donnent deux numéros', pDiff: (a, b) => `L’annuaire du ministère du Commerce n’est pas daté, et il ne connaît que 48 chambres. Nous avons comparé les ${b} chambres qui ont un téléphone fixe sur le site de la CACI : pour ${a} d’entre elles, les deux listes n’ont aucun numéro en commun. Nous affichons d’abord la CACI, et l’autre version à côté.`,
    diff: [
      ['Alger a trois adresses', '32 rue Capitaine Menani pour la CACI, Kouba pour le site de la chambre, et 7 place du Port Saïd dans la version arabe de l’annuaire du ministère.'],
      ['Constantine', 'La version arabe de l’annuaire du ministère lui donne l’adresse de la chambre de Guelma.'],
      ['Sites des chambres', 'La CACI annonce 17 sites. Le 1er janvier 2027, deux se sont ouverts : Alger et Jijel. Celui d’Annaba affichait une erreur, et les 14 autres ne répondaient pas.'],
      ['Chambres sans contact', 'Neuf fiches de la CACI n’ont ni adresse, ni téléphone, ni courriel : Tiaret, Illizi, Tissemsilt, Khenchela, Timimoun, Bordj Badji Mokhtar, Ouled Djellal, Béni Abbès et Djanet.'],
    ],
    hDev: 'Mettre ces chambres dans une application', pDev: 'Un logiciel d’export, un annuaire d’entreprises ou une gestion d’adhérents a besoin de savoir quelle chambre suit quel client. Voici ce que nous prévoyons quand nous construisons ce genre d’outil.',
    dev: [
      ['Le code de wilaya comme clé', 'La même chambre s’écrit Mermoura, Marmoura ou Mermora selon la page. Le code 24, lui, ne change pas.'],
      ['69 wilayas, 58 chambres', 'Un client installé à Aflou ou à Bou Saâda n’a pas de chambre à son nom. Le logiciel doit proposer celle de l’ancienne wilaya, et le dire.'],
      ['« Non publié » n’est pas « n’existe pas »', 'Un champ vide peut vouloir dire que personne n’a trouvé le numéro. Notez-le, sinon un collègue refera la recherche.'],
      ['Une source et une date par numéro', 'Deux pages officielles se contredisent ici presque à chaque ligne. Gardez les deux, avec la date de lecture.'],
      ['Ne pas juger un courriel à son domaine', 'Sur les 49 adresses que nous affichons, 18 ne finissent pas par caci.dz. Un filtre trop strict rejetterait de vraies chambres.'],
      ['Tester les sites chaque mois', 'Un lien mort dans un annuaire fait perdre confiance. Un contrôle automatique le retire avant qu’un client clique.'],
      ['L’organisation et la personne, à part', 'Le numéro d’un agent change avec l’agent. Gardez un contact de service, et rangez les personnes dans une autre table.'],
      ['L’adhésion a une échéance', ['Une chambre, une fédération ou un club suit des cartes, des relances et des listes d’électeurs. Nous expliquons ', ['comment gérer des adhérents en ligne', ASSO], '.']],
    ],
    js: 'Trouver la chambre d’une wilaya en JavaScript', jsP: 'La fonction lit notre fichier JSON. Pour une wilaya créée en 2026, elle renvoie la chambre de l’ancienne wilaya et le signale.',
    pub: ['Vous montez un annuaire professionnel ? Lisez ', ['comment créer un annuaire d’entreprises avec des fiches vérifiées', ANNU], '. Vous suivez des prospects par wilaya ? Voyez ', ['ce qu’un logiciel CRM doit faire', CRM], '.'],
    sym: 'Symloop construit des applications iOS et Android, des plateformes web, des logiciels sur mesure et des systèmes d’IA, depuis Alger et Sétif, avec plus de 100 projets livrés. Vous validez un périmètre écrit avant le départ, vous voyez une démonstration toutes les deux semaines, et le code comme les comptes sont à votre nom.', cta: 'Parler de votre projet',
    faqT: 'Questions fréquentes',
    faq: () => [
      ['Combien y a-t-il de chambres de commerce en Algérie ?', 'Une chambre nationale, la CACI, et 58 chambres de wilaya nommées par l’arrêté du 9 avril 2022. Les 11 wilayas créées en 2026 n’ont pas encore de chambre à leur nom dans cette liste.'],
      ['Où se trouve la Chambre Algérienne de Commerce et d’Industrie ?', 'Au Palais consulaire, 6 boulevard Amilcar Cabral, place des Martyrs, à Alger. Son téléphone est le +213 28 12 95 96 et son courriel infos-caci@caci.dz.'],
      ['Quelle est la chambre de commerce d’Alger ?', 'C’est la chambre de Mezghena. La CACI donne le 32 rue Capitaine Menani. Le site de la chambre donne une autre adresse, à Kouba. Son courriel est contact@cci-mezghena.dz.'],
      ['Où se trouve la chambre de commerce d’Oran ?', 'La chambre de l’Oranie est au 8 boulevard de la Soummam. Son courriel est cci-oranie@caci.dz. Le site de la CACI affiche un fax, le +213 41 36 10 63, et pas de téléphone.'],
      ['Où se trouvent les chambres de Sétif et de Constantine ?', 'À Sétif, la chambre d’El Hidhab est à la cité 1er Novembre 1954, au +213 36 45 22 89. À Constantine, la chambre du Rhummel est au 6 rue du 26 Novembre 1974, au +213 39 38 76 70.'],
      ['Quelle est la différence entre une CCI et une chambre de wilaya ?', 'C’est la même chambre, avec un nouveau statut. Le décret 22-83 de 2022 a transformé les CCI en annexes de la CACI, appelées chambres de wilaya.'],
      ['Existe-t-il une chambre de commerce algéro-française ?', 'Oui. La CCIAF a ses bureaux à la Villa Malglaive, 1 rue du Professeur Vincent, à Alger. Son téléphone est le +213 23 98 50 00. Pour l’Allemagne, la chambre est l’AHK Algerien, à Ben Aknoun.'],
      ['Existe-t-il un fichier Excel des chambres de commerce en Algérie ?', 'Oui, sur cette page, avec une ligne par chambre. Les mêmes données existent en CSV et en JSON.'],
    ],
    method: 'Méthode', methodP: [
      ['Les noms et les sièges viennent de ', ['l’arrêté du 9 avril 2022', U.arr], ', publié au Journal officiel n° 52 de 2022. Les contacts viennent de ', ['la liste des chambres de la CACI', U.caci], '. Nous avons ensuite lu ', ['l’annuaire du ministère du Commerce', U.min], ' et noté chaque différence.'],
      ['Nous avons ouvert chaque site annoncé, deux fois. Pour les chambres avec l’étranger, nous n’affichons que celles dont le propre site s’est ouvert le 1er janvier 2027.'],
      ['Les numéros sont réécrits par nous au format international. Nous laissons de côté les mobiles des chambres de wilaya et les courriels qui portent le nom d’une personne.'],
    ],
    limits: 'Limites', limitsP: [['Cette page n’est pas un document officiel. Symloop n’est liée à aucune chambre de commerce. Nous n’avons appelé aucun numéro et écrit à aucune adresse.'], ['Il manque sans doute des chambres avec l’étranger. Pour l’Espagne, la Suisse, le Canada et la Turquie, nous n’avons pas pu lire un site en service. Elles ne sont donc pas dans la liste.'], ['Nous ne donnons ni tarif, ni montant d’adhésion, ni nom de dirigeant.']],
    fix: 'Signaler une erreur', fixP: 'Une adresse ou un numéro a changé ? Écrivez-nous avec le lien de la page officielle.',
    related: [['Tarif douanier algérien : codes et libellés', TAR], ['Ambassades étrangères en Algérie', EMB], ['Codes des 69 wilayas', WIL], ['Indicatifs téléphoniques d’Algérie', TEL], ['Logiciels sur mesure : ce que Symloop construit', '/services/software-engineering/'], ['Toutes nos listes vérifiées', '/tech-algerie/']], home: 'Accueil',
  },
  en: {
    seoTitle: 'Algerian chambers of commerce: list, addresses, phones',
    seoDescription: 'Algerian chamber of commerce list: CACI and the 58 wilaya chambers with address, phone and email. US, British, French and German chambers. Excel, CSV, JSON.',
    keywords: 'algerian chamber of commerce, chamber of commerce algeria, algerian chamber of commerce and industry, caci algeria, chamber of commerce algiers, chamber of commerce oran, us algeria business council, algerian british business council',
    title: 'Chambers of commerce in Algeria: CACI and the 58 wilaya chambers, addresses and phones',
    lead: 'The Algerian Chamber of Commerce and Industry (CACI) is based in Algiers, and an order of 2022 gives it 58 wilaya (province) chambers. Type a wilaya to get the address, phone and email, read on 1 January 2027.',
    verified: 'Verified on', by: 'Page published by Symloop, a private company', nb: '58 wilaya chambers, CACI, 10 chambers with other countries',
    search: 'Wilaya, code or country', try: ['Algiers', 'Oran', 'United States', 'United Kingdom'],
    local: 'The search runs in your browser. Nothing is sent.',
    all: 'All the chambers, by wilaya code. Open a part, or search above.', hits: (n) => (n === 1 ? '1 chamber found.' : `${n} chambers found.`), none: (x) => `No chamber found for “${x}”. Try the name or the code of the wilaya.`,
    moved: (a, b) => `The order of 2022 names no chamber for ${a}, a wilaya created in 2026. Its territory belonged to ${b}, whose chamber is shown here. Ask whether it handles your file.`,
    group: ['Wilayas 01 to 16, Adrar to Algiers', 'Wilayas 17 to 32, Djelfa to El Bayadh', 'Wilayas 33 to 48, Illizi to Relizane', 'Wilayas 49 to 58, Timimoun to El Meniaâ', 'Between Algeria and another country', 'Chambers shared by the Arab countries'], count: (n) => `${n} chambers`,
    caci: 'Algerian Chamber of Commerce and Industry (CACI)', council: (c) => `Business council, Algeria and ${c}`, councilNote: 'Listed on CACI’s website of business councils. This does not say whether it is active.',
    page: 'Entry on CACI’s website', official: 'Official page', site: 'Website of the chamber', down: 'Website given, no answer on 1 January 2027', error: 'Website given, error on 1 January 2027', fax: 'Fax', list: 'The directory of the Ministry of Commerce gives', empty: 'CACI shows no contact details for this chamber.',
    note: {
      16: 'The chamber’s own website gives another address: cité Les Annassers 04, building 91, door 2, in Kouba. Write before you travel.', 18: 'The chamber’s own website gives the cité administrative, 1st floor. The phone number is the same.', 57: 'CACI’s entry gives only a mobile number.', 31: 'CACI’s entry gives no phone number.', 35: 'Email read in the ministry’s directory.', 39: 'Email read in the ministry’s directory.',
      fr: 'Registered office: Lot 94, business district, Bab Ezzouar.', us: 'Algiers office. Head office in Washington: 1025 Connecticut Avenue NW, +1 202 808 8962.', gb: 'Algiers office. In London: County Hall, SE1 7GN. Latest dated activity we saw: June 2025.', de: 'Website in German.', 'ar-gb': 'Address announced as temporary since April 2026.',
    },
    download: 'Download the list', free: 'One line per chamber: wilaya in French and Arabic, official name, address, phones, fax, email, website and the page we read. The 42 business councils are on a second sheet. Free to reuse, with a link to this page.',
    hRole: 'What does CACI do, and what does the wilaya chamber do?', role: [
      ['Since ', ['decree 22-83 of 26 February 2022', U.dec], ' there is a single institution: CACI. The former chambers of commerce and industry, known as “CCI”, became its branches under the name of wilaya chambers. Many still have “CCI” in their email address.'],
      ['To join, you must be in the trade register. You hand in the file at the chamber of your wilaya, and the trader receives a membership card (article 39 of the decree).'],
      ['For arbitration in a business dispute, the contact is CACI itself: the decree gives it a conciliation and arbitration body (article 12).'],
      ['CACI also has ', ['a training centre', U.form], ' and ', ['an online business exchange', U.bourse], ', which publishes tenders and partnership offers.'],
    ],
    hCert: 'Where do you ask for a certificate of origin?', cert: [
      ['CACI issues the non-preferential certificate of origin, the one that only states where the goods come from. ', ['The Ministry of Commerce', U.cert], ' adds that the forms are available at CACI’s bookshop and at the wilaya chambers.'],
      ['For the EUR1, used towards the European Union, only Algerian customs may stamp the document. CACI’s page says the same of the certificate for the African free-trade area.'],
      ['CACI also offers ', ['a platform to request the certificate online', U.ec], '. Contact shown: certification@caci.dz.'],
    ],
    hCou: 'CACI’s 42 business councils', cou: ['A business council brings together companies from two countries. ', ['CACI’s website', U.bc], ' lists 42. Tap a country to open its page. Shared contact: bc-info@caci.dz, +213 23 16 16 31.'],
    cou2: ['France, Germany, Spain, Turkey, China, Tunisia, the United States and Canada are not on it. The United Arab Emirates still are, although Algeria cut relations with them ', ['on 10 September 2026', U.ae], '. The latest date we read on this website is April 2024.'],
    cou3: ['A chamber of commerce with Italy is planned: ', ['Algerian public radio', U.it], ' spoke of it as a future project in March 2026. We found no announcement of its opening.'],
    hDiff: 'Why two official lists give two numbers', pDiff: (a, b) => `The directory of the Ministry of Commerce is undated, and it knows only 48 chambers. We compared the ${b} chambers that have a landline on CACI’s website: for ${a} of them, the two lists share no number at all. We show CACI first, and the other version next to it.`,
    diff: [
      ['Algiers has three addresses', '32 rue Capitaine Menani according to CACI, Kouba according to the chamber’s website, and 7 place du Port Saïd in the Arabic version of the ministry’s directory.'],
      ['Constantine', 'The Arabic version of the ministry’s directory gives it the address of the Guelma chamber.'],
      ['Websites of the chambers', 'CACI gives 17 websites. On 1 January 2027 two of them opened: Algiers and Jijel. The one in Annaba showed an error, and the other 14 did not answer.'],
      ['Chambers without contact details', 'Nine of CACI’s entries have no address, phone or email: Tiaret, Illizi, Tissemsilt, Khenchela, Timimoun, Bordj Badji Mokhtar, Ouled Djellal, Béni Abbès and Djanet.'],
    ],
    hDev: 'Putting these chambers into an app', pDev: 'Export software, a business directory or a membership system needs to know which chamber looks after which client. This is what we plan for when we build this kind of tool.',
    dev: [
      ['The wilaya code as the key', 'The same chamber is spelled Mermoura, Marmoura or Mermora depending on the page. Code 24 never changes.'],
      ['69 wilayas, 58 chambers', 'A client based in Aflou or Bou Saâda has no chamber of that name. The software should suggest the one of the former wilaya, and say so.'],
      ['“Not published” is not “does not exist”', 'An empty field can mean that nobody found the number. Record it, or a colleague will search again.'],
      ['A source and a date for each number', 'Two official pages disagree here on almost every line. Keep both, with the date they were read.'],
      ['Do not judge an email by its domain', 'Of the 49 addresses we show, 18 do not end in caci.dz. A filter that is too strict would reject real chambers.'],
      ['Test the websites every month', 'A dead link in a directory costs trust. An automatic check removes it before a client clicks.'],
      ['The organisation and the person, kept apart', 'A clerk’s number changes with the clerk. Keep a contact for the office, and store people in another table.'],
      ['Membership has an end date', ['A chamber, a federation or a club follows cards, reminders and voter lists. We explain ', ['how to manage members online', ASSO], '.']],
    ],
    js: 'Find the chamber of a wilaya in JavaScript', jsP: 'The function reads our JSON file. For a wilaya created in 2026, it returns the chamber of the former wilaya and says so.',
    pub: ['Building a business directory? Read ', ['how to create a company directory with verified entries', ANNU], '. Following prospects by wilaya? See ', ['what CRM software has to do', CRM], '.'],
    sym: 'Symloop builds iOS and Android apps, web platforms, custom software and AI systems from Algiers and Sétif, with more than 100 projects delivered. You approve a written scope before we start, you see a demo every two weeks, and the code and accounts are in your name.', cta: 'Talk about your project',
    faqT: 'Frequently asked questions',
    faq: () => [
      ['How many chambers of commerce are there in Algeria?', 'One national chamber, CACI, and 58 wilaya chambers named in the order of 9 April 2022. The 11 wilayas created in 2026 have no chamber of their own in this list yet.'],
      ['Where is the Algerian Chamber of Commerce and Industry?', 'At the Palais consulaire, 6 boulevard Amilcar Cabral, place des Martyrs, in Algiers. Its phone number is +213 28 12 95 96 and its email is infos-caci@caci.dz.'],
      ['What is the chamber of commerce of Algiers called?', 'It is the Mezghena chamber. CACI gives 32 rue Capitaine Menani. The chamber’s own website gives another address, in Kouba. Its email is contact@cci-mezghena.dz.'],
      ['Where is the chamber of commerce of Oran?', 'The Oranie chamber is at 8 boulevard de la Soummam. Its email is cci-oranie@caci.dz. CACI’s website shows a fax number, +213 41 36 10 63, and no phone number.'],
      ['Is there a US-Algeria chamber of commerce?', 'The US-Algeria Business Council, USABC, has an office at 3 Chemin Mohamed Drareni, in Hydra, Algiers. Its phone number there is +213 21 59 20 10. Its head office is in Washington.'],
      ['Is there an Algerian British chamber of commerce?', 'The Algeria British Business Council, ABBC, has offices in Hydra, Algiers, and in London. It calls itself a business council. Its email is office@abbc.org.uk.'],
      ['What is the difference between a CCI and a wilaya chamber?', 'It is the same chamber with a new status. Decree 22-83 of 2022 turned the CCIs into branches of CACI, called wilaya chambers.'],
      ['Is there an Excel file of the chambers of commerce in Algeria?', 'Yes, on this page, with one line per chamber. The same data is available as CSV and JSON.'],
    ],
    method: 'Method', methodP: [
      ['Names and seats come from ', ['the order of 9 April 2022', U.arr], ', published in Journal officiel no. 52 of 2022. Contact details come from ', ['CACI’s list of chambers', U.caci], '. We then read ', ['the directory of the Ministry of Commerce', U.min], ' and noted every difference.'],
      ['We opened every website given, twice. For chambers with other countries, we show only those whose own website opened on 1 January 2027.'],
      ['We rewrote the numbers in international format. We leave out the mobile numbers of wilaya chambers and the emails that carry a person’s name.'],
    ],
    limits: 'Limits', limitsP: [['This page is not an official document. Symloop has no link with any chamber of commerce. We called no number and wrote to no address.'], ['Some chambers with other countries are probably missing. For Spain, Switzerland, Canada and Turkey we could not read a working website, so they are not in the list.'], ['We give no price, no membership fee and no name of any officer.']],
    fix: 'Report an error', fixP: 'Has an address or a number changed? Write to us with the link to the official page.',
    related: [['Algerian customs tariff: codes and labels', TAR], ['Foreign embassies in Algeria', EMB], ['Codes of the 69 wilayas', WIL], ['Algerian phone codes', TEL], ['Custom software: what Symloop builds', '/services/software-engineering/'], ['All our verified lists', '/tech-algerie/']], home: 'Home',
  },
  ar: {
    seoTitle: 'الغرفة الجزائرية للتجارة والصناعة والغرف الولائية: العناوين',
    seoDescription: 'غرفة التجارة والصناعة في الجزائر: الغرفة الوطنية CACI و58 غرفة ولائية، العنوان والهاتف والبريد الإلكتروني، مع الغرف المشتركة مع الخارج. Excel وCSV وJSON.',
    keywords: 'الغرفة الجزائرية للتجارة والصناعة, غرفة التجارة والصناعة, غرفة التجارة الجزائر, غرفة التجارة وهران, غرفة التجارة سطيف, غرفة التجارة قسنطينة, الغرفة الولائية للتجارة, شهادة المنشأ الجزائر, caci algérie',
    title: 'غرف التجارة والصناعة في الجزائر: الغرفة الوطنية و58 غرفة ولائية، العناوين وأرقام الهاتف',
    lead: 'مقر الغرفة الجزائرية للتجارة والصناعة (CACI) في الجزائر العاصمة، وقد حدد قرار صدر سنة 2022 غرفها الولائية وعددها 58. اكتب اسم ولايتك لتحصل على العنوان والهاتف والبريد الإلكتروني، كما قرأناها يوم 1 جانفي 2027.',
    verified: 'تاريخ التحقق:', by: 'صفحة تنشرها Symloop، وهي شركة خاصة', nb: '58 غرفة ولائية، والغرفة الوطنية، و10 غرف مع الخارج',
    search: 'الولاية أو رمزها أو البلد', try: ['الجزائر', 'وهران', 'سطيف', 'فرنسا'],
    local: 'يجري البحث داخل متصفحك، ولا يُرسل أي شيء.',
    all: 'كل الغرف مرتبة حسب رمز الولاية. افتح قسماً، أو ابحث أعلاه.', hits: (n) => (n === 1 ? 'نتيجة واحدة.' : n === 2 ? 'نتيجتان.' : n < 11 ? `${n} نتائج.` : `${n} نتيجة.`), none: (x) => `لا توجد غرفة مطابقة لـ «${x}». جرّب اسم الولاية أو رمزها.`,
    moved: (a, b) => `لا يذكر قرار 2022 غرفة لولاية ${a} التي أُنشئت سنة 2026. كانت أراضيها تابعة لولاية ${b}، وهذه غرفتها. اسألها إن كانت تعالج ملفك.`,
    group: ['الولايات من 01 إلى 16، من أدرار إلى الجزائر', 'الولايات من 17 إلى 32، من الجلفة إلى البيض', 'الولايات من 33 إلى 48، من إيليزي إلى غليزان', 'الولايات من 49 إلى 58، من تيميمون إلى المنيعة', 'بين الجزائر وبلد آخر', 'غرف مشتركة بين الدول العربية'], count: (n) => (n < 11 ? `${n} غرف` : `${n} غرفة`),
    caci: 'الغرفة الجزائرية للتجارة والصناعة (CACI)', council: (c) => `مجلس الأعمال بين الجزائر و${c}`, councilNote: 'مسجل في موقع مجالس الأعمال التابع للغرفة الوطنية. وهذا لا يعني أنه نشط.',
    page: 'صفحتها في موقع الغرفة الوطنية', official: 'الصفحة الرسمية', site: 'موقع الغرفة', down: 'موقع معلن لم يستجب يوم 1 جانفي 2027', error: 'موقع معلن ظهر فيه خطأ يوم 1 جانفي 2027', fax: 'فاكس', list: 'دليل وزارة التجارة يذكر', empty: 'لا يعرض موقع الغرفة الوطنية أي معلومات اتصال لهذه الغرفة.',
    note: {
      16: 'يذكر موقع الغرفة عنواناً آخر: حي العناصر 04، عمارة 91، باب 2، القبة. راسلها قبل التنقل.', 18: 'يذكر موقع الغرفة الحي الإداري، الطابق الأول. رقم الهاتف هو نفسه.', 57: 'لا تذكر صفحتها في موقع الغرفة الوطنية سوى رقم هاتف محمول.', 31: 'لا تذكر صفحتها في موقع الغرفة الوطنية رقم هاتف.', 35: 'البريد الإلكتروني مأخوذ من دليل الوزارة.', 39: 'البريد الإلكتروني مأخوذ من دليل الوزارة.',
      fr: 'المقر الاجتماعي: القطعة 94، حي الأعمال، باب الزوار.', us: 'مكتب الجزائر العاصمة. المقر الرئيسي في واشنطن: 1025 Connecticut Avenue NW، الهاتف +1 202 808 8962.', gb: 'مكتب الجزائر العاصمة. في لندن: County Hall, SE1 7GN. آخر نشاط مؤرخ رأيناه: جوان 2025.', de: 'الموقع باللغة الألمانية.', 'ar-gb': 'أُعلن أن هذا العنوان مؤقت منذ أفريل 2026.',
    },
    download: 'تحميل القائمة', free: 'سطر لكل غرفة: الولاية بالعربية والفرنسية، والاسم الرسمي، والعنوان، والهاتف، والفاكس، والبريد الإلكتروني، والموقع، والصفحة التي قرأناها. مجالس الأعمال وعددها 42 في ورقة ثانية. يمكن إعادة استعمالها بحرية مع رابط إلى هذه الصفحة.',
    hRole: 'ما دور الغرفة الوطنية وما دور الغرفة الولائية؟', role: [
      ['منذ ', ['المرسوم التنفيذي 22-83 المؤرخ في 26 فيفري 2022', U.dec], ' توجد مؤسسة واحدة هي الغرفة الجزائرية للتجارة والصناعة. أما غرف التجارة والصناعة السابقة، المعروفة باسم CCI، فأصبحت ملحقات لها تسمى الغرف الولائية. وما زال كثير منها يحمل اسم CCI في بريده الإلكتروني.'],
      ['للانخراط يجب أن تكون مسجلاً في السجل التجاري. يودع الملف لدى غرفة ولايتك، وتُسلَّم للتاجر بطاقة انخراط (المادة 39 من المرسوم).'],
      ['للتحكيم في نزاع تجاري، الجهة هي الغرفة الوطنية نفسها، فقد منحها المرسوم هيئة للمصالحة والتحكيم (المادة 12).'],
      ['للغرفة الوطنية أيضاً ', ['مركز للتكوين', U.form], ' و', ['بورصة أعمال على الإنترنت', U.bourse], ' تُنشر فيها مناقصات وعروض شراكة.'],
    ],
    hCert: 'أين تُطلب شهادة المنشأ؟', cert: [
      ['تسلّم الغرفة الجزائرية للتجارة والصناعة شهادة المنشأ غير التفضيلية، وهي التي تبيّن مصدر السلعة فقط. وتوضح ', ['وزارة التجارة', U.cert], ' أن الاستمارات متوفرة في مكتبة الغرفة الوطنية وفي الغرف الولائية.'],
      ['أما شهادة EUR1 الموجهة إلى الاتحاد الأوروبي، فالجمارك الجزائرية وحدها مخولة بالتأشير عليها. وتقول صفحة الغرفة الوطنية الشيء نفسه عن شهادة منطقة التجارة الحرة الإفريقية.'],
      ['توفر الغرفة الوطنية أيضاً ', ['منصة لطلب الشهادة عبر الإنترنت', U.ec], '. البريد المعروض فيها: certification@caci.dz.'],
    ],
    hCou: 'مجالس الأعمال الـ42 لدى الغرفة الوطنية', cou: ['يجمع مجلس الأعمال شركات من بلدين. ويسجل ', ['موقع الغرفة الوطنية', U.bc], ' 42 مجلساً. المس بلداً لفتح صفحته. الاتصال المشترك: bc-info@caci.dz، الهاتف +213 23 16 16 31.'],
    cou2: ['لا تظهر فيه فرنسا وألمانيا وإسبانيا وتركيا والصين وتونس والولايات المتحدة وكندا. وما زالت الإمارات مدرجة فيه، مع أن الجزائر قطعت علاقاتها معها ', ['يوم 10 سبتمبر 2026', U.ae], '. وآخر تاريخ قرأناه في هذا الموقع هو أفريل 2024.'],
    cou3: ['مع إيطاليا، غرفة التجارة ما زالت مشروعاً: تحدثت عنها ', ['الإذاعة الجزائرية', U.it], ' بصيغة المستقبل في مارس 2026، ولم نجد إعلاناً عن افتتاحها.'],
    hDiff: 'لماذا تعطي قائمتان رسميتان رقمين مختلفين؟', pDiff: (a, b) => `دليل وزارة التجارة غير مؤرخ، ولا يعرف سوى 48 غرفة. قارنّا الغرف التي لها هاتف ثابت في موقع الغرفة الوطنية وعددها ${b}: في ${a} منها لا يوجد أي رقم مشترك بين القائمتين. نعرض أولاً ما تنشره الغرفة الوطنية، ونترك الرواية الأخرى بجانبه.`,
    diff: [
      ['للجزائر العاصمة ثلاثة عناوين', '32 شارع النقيب مناني حسب الغرفة الوطنية، والقبة حسب موقع الغرفة، و7 ساحة ميناء السعيد في النسخة العربية من دليل الوزارة.'],
      ['قسنطينة', 'تعطيها النسخة العربية من دليل الوزارة عنوان غرفة قالمة.'],
      ['مواقع الغرف', 'تعلن الغرفة الوطنية 17 موقعاً. يوم 1 جانفي 2027 فُتح اثنان منها: الجزائر وجيجل. وظهر خطأ في موقع عنابة، ولم تستجب المواقع الأخرى وعددها 14.'],
      ['غرف بلا معلومات اتصال', 'تسع صفحات في موقع الغرفة الوطنية بلا عنوان ولا هاتف ولا بريد إلكتروني: تيارت وإيليزي وتيسمسيلت وخنشلة وتيميمون وبرج باجي مختار وأولاد جلال وبني عباس وجانت.'],
    ],
    hDev: 'إدراج هذه الغرف في تطبيق', pDev: 'يحتاج برنامج التصدير أو دليل الشركات أو نظام تسيير المنخرطين إلى معرفة الغرفة التي يتبعها كل زبون. هذا ما نحسب حسابه عندما نبني هذا النوع من الأدوات.',
    dev: [
      ['رمز الولاية هو المفتاح', 'تُكتب الغرفة نفسها Mermoura أو Marmoura أو Mermora حسب الصفحة. أما الرمز 24 فلا يتغير.'],
      ['69 ولاية و58 غرفة', 'الزبون المقيم في أفلو أو بوسعادة ليست له غرفة بهذا الاسم. على البرنامج أن يقترح غرفة الولاية السابقة وأن يوضح ذلك.'],
      ['«غير منشور» لا يعني «غير موجود»', 'قد يعني الحقل الفارغ أن أحداً لم يجد الرقم. سجّل ذلك، وإلا أعاد زميلك البحث من جديد.'],
      ['مصدر وتاريخ لكل رقم', 'تختلف صفحتان رسميتان هنا في كل سطر تقريباً. احتفظ بالروايتين مع تاريخ القراءة.'],
      ['لا تحكم على البريد من نطاقه', 'من بين 49 عنواناً نعرضها، 18 لا تنتهي بـ caci.dz. التصفية الصارمة قد ترفض غرفاً حقيقية.'],
      ['اختبر المواقع كل شهر', 'الرابط الميت في الدليل يضيّع الثقة. الفحص الآلي يزيله قبل أن يضغط عليه الزبون.'],
      ['المؤسسة في جدول والشخص في جدول', 'يتغير رقم الموظف بتغير الموظف. احتفظ برقم المصلحة، وضع الأشخاص في جدول آخر.'],
      ['للانخراط تاريخ انتهاء', ['تتابع الغرفة أو الاتحاد أو النادي بطاقات وتذكيرات وقوائم ناخبين. نشرح ', ['كيف تُسيّر المنخرطين عبر الإنترنت', ASSO], '.']],
    ],
    js: 'إيجاد غرفة ولاية بلغة JavaScript', jsP: 'تقرأ الدالة ملف JSON الذي ننشره. وإذا كانت الولاية من ولايات 2026، تعيد غرفة الولاية السابقة وتنبّه إلى ذلك.',
    pub: ['هل تبني دليلاً مهنياً؟ اقرأ ', ['كيف تنشئ دليل شركات بصفحات متحقق منها', ANNU], '. هل تتابع الزبائن المحتملين حسب الولاية؟ اطّلع على ', ['ما يجب أن يفعله برنامج CRM', CRM], '.'],
    sym: 'تبني Symloop تطبيقات iOS وAndroid ومنصات ويب وبرامج حسب الطلب وأنظمة ذكاء اصطناعي من الجزائر العاصمة وسطيف، مع أكثر من 100 مشروع مُسلَّم. تصادق على نطاق عمل مكتوب قبل البداية، وترى عرضاً كل أسبوعين، ويكون الكود والحسابات باسمك.', cta: 'حدّثنا عن مشروعك',
    faqT: 'أسئلة شائعة',
    faq: () => [
      ['كم عدد غرف التجارة في الجزائر؟', 'غرفة وطنية واحدة هي CACI، و58 غرفة ولائية يسميها القرار المؤرخ في 9 أفريل 2022. أما الولايات الـ11 التي أُنشئت سنة 2026 فليست لها بعد غرفة باسمها في هذه القائمة.'],
      ['أين تقع الغرفة الجزائرية للتجارة والصناعة؟', 'في القصر القنصلي، 6 شارع أميلكار كابرال، ساحة الشهداء، الجزائر العاصمة. هاتفها +213 28 12 95 96 وبريدها infos-caci@caci.dz.'],
      ['ما هي غرفة التجارة لولاية الجزائر؟', 'هي غرفة مزغنى. تذكر الغرفة الوطنية العنوان 32 شارع النقيب مناني، ويذكر موقع الغرفة عنواناً آخر في القبة. بريدها contact@cci-mezghena.dz.'],
      ['أين تقع غرفة التجارة بوهران؟', 'في 8 شارع الصومام. بريدها cci-oranie@caci.dz. يعرض موقع الغرفة الوطنية رقم فاكس هو +213 41 36 10 63 ولا يعرض رقم هاتف.'],
      ['أين تقع غرفتا سطيف وقسنطينة؟', 'في سطيف، تقع غرفة الهضاب في حي 1 نوفمبر 1954، الهاتف +213 36 45 22 89. وفي قسنطينة، تقع غرفة الرمال في 6 شارع 26 نوفمبر 1974، الهاتف +213 39 38 76 70.'],
      ['ما الفرق بين CCI والغرفة الولائية؟', 'هي الغرفة نفسها بوضع قانوني جديد. حوّل المرسوم 22-83 لسنة 2022 غرف CCI إلى ملحقات للغرفة الوطنية تسمى الغرف الولائية.'],
      ['هل توجد غرفة تجارة جزائرية فرنسية؟', 'نعم، هي CCIAF، ومكاتبها في Villa Malglaive، 1 rue du Professeur Vincent بالجزائر العاصمة، الهاتف +213 23 98 50 00. ولألمانيا غرفة AHK Algerien في بن عكنون.'],
      ['هل يوجد ملف Excel لغرف التجارة في الجزائر؟', 'نعم، في هذه الصفحة، بسطر لكل غرفة. والبيانات نفسها متوفرة بصيغتي CSV وJSON.'],
    ],
    method: 'المنهجية', methodP: [
      ['الأسماء والمقرات مأخوذة من ', ['القرار المؤرخ في 9 أفريل 2022', U.arrAr], ' المنشور في الجريدة الرسمية رقم 52 لسنة 2022. ومعلومات الاتصال من ', ['قائمة الغرف في موقع الغرفة الوطنية', U.caci], '. ثم قرأنا ', ['دليل وزارة التجارة', U.min], ' وسجلنا كل اختلاف.'],
      ['فتحنا كل موقع معلن مرتين. أما الغرف مع الخارج، فلا نعرض منها إلا التي فُتح موقعها الخاص يوم 1 جانفي 2027.'],
      ['أعدنا كتابة الأرقام بالصيغة الدولية. ولا نعرض أرقام الهاتف المحمول للغرف الولائية ولا عناوين البريد التي تحمل اسم شخص.'],
    ],
    limits: 'الحدود', limitsP: [['هذه الصفحة ليست وثيقة رسمية. ولا تربط Symloop أي علاقة بأي غرفة تجارة. لم نتصل بأي رقم ولم نراسل أي عنوان.'], ['قد تنقص القائمة غرف مع الخارج. بالنسبة إلى إسبانيا وسويسرا وكندا وتركيا، لم نتمكن من قراءة موقع يعمل، لذلك لم ندرجها.'], ['لا نذكر أسعاراً ولا مبلغ الانخراط ولا أسماء المسؤولين.']],
    fix: 'الإبلاغ عن خطأ', fixP: 'هل تغيّر عنوان أو رقم؟ راسلنا مع رابط الصفحة الرسمية:',
    related: [['التعريفة الجمركية الجزائرية: الرموز والتسميات', TAR], ['السفارات الأجنبية في الجزائر', EMB], ['رموز الولايات الـ69', WIL], ['رموز الهاتف في الجزائر', TEL], ['البرامج حسب الطلب التي تبنيها Symloop', '/services/software-engineering/'], ['كل قوائمنا المتحقق منها', '/tech-algerie/']], home: 'الرئيسية',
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
const CSS = `.un-f{min-height:52px;padding:0 14px;font-size:17px;color:#fff;background:#0f0f0f;border:1px solid rgba(255,255,255,.4);border-radius:6px;width:100%;font-family:inherit}.un-f:focus-visible,.un-b:focus-visible{outline:2px solid #E9CD86;outline-offset:2px}.un-b{min-height:46px;padding:0 16px;border-radius:6px;border:1px solid rgba(255,255,255,.4);background:none;color:#fff;font:inherit;font-size:16px;cursor:pointer}.un-l{list-style:none;margin:0;padding:0}.un-l>li{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:6px 40px;padding:20px 0;border-bottom:1px solid rgba(255,255,255,.12);font-size:16px;line-height:1.55}.un-l h3{font-size:18px;font-weight:500;margin:0 0 4px}.un-l p{margin:2px 0 0;font-size:15.5px;line-height:1.6;color:rgba(255,255,255,.82)}.un-l a{text-decoration:underline}.un-d{list-style:none;margin:18px 0 0;padding:0;columns:3 250px;column-gap:36px;font-size:15px;line-height:1.5}.un-d li{break-inside:avoid;padding:6px 0;border-bottom:1px solid rgba(255,255,255,.08);color:rgba(255,255,255,.75)}.un-d b{font-weight:500;color:#fff}@media(max-width:760px){.un-l>li{grid-template-columns:minmax(0,1fr);padding:18px 0}}.un-c{border-top:1px solid rgba(255,255,255,.2)}.un-c>summary{cursor:pointer;padding:18px 0;font-size:20px;font-weight:500}.un-c>summary span{font-size:15px;font-weight:400;color:rgba(255,255,255,.7);margin-inline-start:10px}.un-c>summary:focus-visible{outline:2px solid #E9CD86;outline-offset:2px}`;
const A = { color: '#fff', textDecoration: 'underline', textDecorationColor: 'rgba(255,255,255,.4)', textUnderlineOffset: 3 };
const PRE = { margin: '12px 0 26px', padding: 18, background: '#0f0f0f', border: '1px solid rgba(255,255,255,.16)', borderRadius: 6, overflowX: 'auto', fontSize: 14, lineHeight: 1.7, textAlign: 'left' };
const H3 = { fontSize: 19, fontWeight: 500, margin: '28px 0 8px' };
// addresses, phone numbers and names stay left to right inside Arabic sentences
const ltr = (s) => s.split(/([a-z-]+@[a-z.-]+\.dz|[a-z-]+@[a-z.-]+\.uk|caci\.dz|\+\d[\d ]{4,}\d|1 rue du Professeur Vincent|1025 Connecticut Avenue NW|County Hall, SE1 7GN|Villa Malglaive|AHK Algerien|Mermoura|Marmoura|Mermora|\bEUR1\b|\bCCIAF\b|\bCACI\b|\bCCI\b|\bCRM\b|\b22-83\b|Symloop|JavaScript|Excel|JSON|CSV|iOS|Android)/).map((x, i) => (i % 2 ? <bdi key={i} dir="ltr" style={{ whiteSpace: x.length < 30 ? 'nowrap' : 'normal' }}>{x}</bdi> : x));

export default function Page({ locale }) {
  const L = ['fr', 'en', 'ar'].includes(locale) ? locale : 'fr';
  const t = T[L]; const rtl = L === 'ar'; const faq = t.faq();
  const [q, setQ] = useState('');
  const hit = useMemo(() => search(q), [q]);
  const base = `https://symloop.com${L === 'en' ? '' : `/${L}`}/${SLUG}/`;
  const colon = L === 'fr' ? '\u00a0: ' : ': ';
  const flat = (x) => x.map((y) => (typeof y === 'string' ? ltr(y) : y[1][0] !== '/' ? <a key={y[1]} href={y[1]} rel="noopener" target="_blank" style={A}>{ltr(y[0])}</a> : <Link key={y[1]} href={y[1]} style={A}>{y[0]}</Link>));
  const say = !hit ? t.all : hit.moved ? t.moved(hit.moved[L === 'ar' ? 'ar' : 'fr'], WILAYAS[hit.moved.from][L]) : hit.length ? t.hits(hit.length) : t.none(q.trim());
  const grey = { fontSize: 14.5, color: 'rgba(255,255,255,.7)' };
  const note = (r) => (r.type === 'C' ? t.councilNote : t.note[r.type === 'W' ? +r.code : r.id]);
  const row = (r) => (<li key={r.id} id={`p-${r.id}`}>
    <div><h3>{r.title ? <bdi dir="ltr">{r.title}</bdi> : label(r, L, t)}</h3>{r.address ? <p><bdi dir="ltr">{r.address}</bdi></p> : null}{r.type === 'W' && !r.address && !r.email ? <p style={grey}>{t.empty}</p> : null}{note(r) ? <p style={grey}>{ltr(note(r))}</p> : null}
      {r.listAddress || r.listPhones.length ? <p style={grey}>{t.list}{colon}{r.listAddress ? <bdi dir="ltr">{r.listAddress}</bdi> : null}{r.listPhones.map((x, i) => (<span key={x}>{i || r.listAddress ? (rtl ? '، ' : ', ') : ''}<bdi dir="ltr" style={{ whiteSpace: 'nowrap' }}>{x}</bdi></span>))}.</p> : null}</div>
    <div>{r.phones.length ? <p>{r.phones.map((x, i) => (<span key={x}>{i ? <br /> : null}<a href={`tel:${x.replace(/ /g, '')}`} style={A}><bdi dir="ltr" style={{ whiteSpace: 'nowrap' }}>{x}</bdi></a></span>))}</p> : null}
      {r.fax && !r.phones.includes(r.fax) ? <p style={grey}>{t.fax}{colon}<bdi dir="ltr" style={{ whiteSpace: 'nowrap' }}>{r.fax}</bdi></p> : null}
      {r.email ? <p><a href={`mailto:${r.email}`} style={{ ...A, overflowWrap: 'anywhere' }}><bdi dir="ltr">{r.email}</bdi></a></p> : null}
      {r.state === 'open' && r.type === 'W' ? <p><a href={`http://${r.site}`} rel="noopener" target="_blank" style={A}>{t.site}</a></p> : null}
      <p><a href={r.page} rel="noopener" target="_blank" style={A}>{r.type === 'W' ? t.page : t.official}</a></p>
      {r.state === 'down' || r.state === 'error' ? <p style={grey}>{t[r.state]}{colon}<bdi dir="ltr">{r.site}</bdi></p> : null}</div>
  </li>);
  const structuredData = [
    { '@context': 'https://schema.org', '@type': 'Dataset', name: t.title, description: t.seoDescription, url: base, inLanguage: ['fr', 'en', 'ar'], dateModified: VERIFIED_ON, isAccessibleForFree: true, license: `https://symloop.com/fr/${SLUG}/`, creator: { '@type': 'Organization', name: 'Symloop', url: 'https://symloop.com/' }, isBasedOn: [U.arr, U.caci, U.min], distribution: FILES.map(([n, f, k]) => ({ '@type': 'DataDownload', name: n, encodingFormat: k, contentUrl: `https://symloop.com${f}` })) },
    { '@context': 'https://schema.org', '@type': 'ItemList', name: t.title, numberOfItems: CHAMBERS.length, itemListOrder: 'https://schema.org/ItemListUnordered', itemListElement: CHAMBERS.map((r, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'Organization', name: label(r, L, t), url: r.page, ...(r.phones.length ? { telephone: r.phones[0] } : {}), ...(r.email ? { email: r.email } : {}), ...(r.address ? { address: { '@type': 'PostalAddress', streetAddress: r.address, ...(r.type === 'A' ? {} : { addressCountry: 'DZ' }) } } : {}) } })) },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([a, b]) => ({ '@type': 'Question', name: a, acceptedAnswer: { '@type': 'Answer', text: b } })) },
  ];
  return (
    <>
      <SEO title={t.seoTitle} description={t.seoDescription} keywords={t.keywords} type="article" structuredData={structuredData} localBusiness={false} breadcrumbs={[{ name: t.home, url: 'https://symloop.com/' }, { name: t.title, url: base }]} />
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <main dir={rtl ? 'rtl' : 'ltr'} style={S.main}>
        <article style={S.wrap}>
          <h1 style={S.h1}>{t.title}</h1>
          <p style={S.lead}>{ltr(t.lead)}</p>
          <div style={S.meta}><span>{t.verified} <time dateTime={VERIFIED_ON}>{DATE[L]}</time></span><span>{t.nb}</span><span>{t.by}</span></div>

          <section id="chercher" style={{ margin: '36px 0 0', maxWidth: 760 }}>
            <label htmlFor="uq" style={{ display: 'block', margin: '0 0 8px', fontSize: 17 }}>{t.search}</label>
            <input id="uq" className="un-f" type="search" dir="auto" value={q} onChange={(e) => setQ(e.target.value)} autoComplete="off" spellCheck={false} />
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, margin: '10px 0 0' }}>{t.try.map((x) => (<button key={x} type="button" className="un-b" onClick={() => setQ(x)}><bdi>{x}</bdi></button>))}</div>
            <div role="status" style={{ margin: '18px 0 4px' }}><p style={{ ...S.p, margin: '0 0 4px' }}>{say}</p></div>
            <p style={{ ...S.small, fontSize: 14 }}>{t.local}</p>
          </section>

          <div id="liste" style={{ marginTop: 14 }}>{hit ? <ul className="un-l">{hit.map(row)}</ul> : (<><ul className="un-l">{CHAMBERS.slice(0, 1).map(row)}</ul>{GROUPS.map((rs, g) => (<details key={t.group[g]} className="un-c" id={`c-${g}`}><summary>{t.group[g]}<span style={{ whiteSpace: 'nowrap' }}>{t.count(rs.length)}</span></summary><ul className="un-l">{rs.map(row)}</ul></details>))}</>)}</div>

          <div style={{ margin: '40px 0 0' }}>
            <strong style={{ fontWeight: 500, fontSize: 17 }}>{t.download}</strong>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, margin: '12px 0 10px' }}>{FILES.map(([n, f]) => (<a key={f} href={f} download style={S.btn}>{n}</a>))}</div>
            <p style={{ ...S.small, fontSize: 14.5, maxWidth: 720 }}>{t.free}</p>
          </div>

          <section id="roles"><h2 style={S.h2}>{t.hRole}</h2>{t.role.map((x, i) => (<p key={i} style={S.p}>{flat(x)}</p>))}</section>

          <section id="certificat-d-origine"><h2 style={S.h2}>{t.hCert}</h2>{t.cert.map((x, i) => (<p key={i} style={S.p}>{flat(x)}</p>))}</section>

          <section id="conseils-d-affaires"><h2 style={S.h2}>{t.hCou}</h2><p style={S.p}>{flat(t.cou)}</p>
            <ul className="un-d">{[...COUNCILS].sort((x, y) => x[L].localeCompare(y[L], L)).map((c) => (<li key={c.url}><a href={c.url} rel="noopener" target="_blank" style={A}>{c[L]}</a></li>))}</ul>
            <p style={{ ...S.p, marginTop: 22 }}>{flat(t.cou2)}</p><p style={S.p}>{flat(t.cou3)}</p></section>

          <section id="differences"><h2 style={S.h2}>{t.hDiff}</h2><p style={S.p}>{t.pDiff(APART.length, COMPARED.length)}</p>
            <dl style={{ margin: '14px 0 0', maxWidth: 760 }}>{t.diff.map(([a, b]) => (<div key={a} style={{ padding: '14px 0', borderTop: '1px solid rgba(255,255,255,.12)' }}><dt style={{ fontSize: 16.5, fontWeight: 500, margin: '0 0 4px' }}>{a}</dt><dd style={{ margin: 0, fontSize: 15.5, lineHeight: 1.65, color: 'rgba(255,255,255,.8)' }}>{ltr(b)}</dd></div>))}</dl></section>

          <section id="logiciel-ou-application"><h2 style={S.h2}>{t.hDev}</h2><p style={S.p}>{t.pDev}</p>
            <dl style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,360px),1fr))', gap: '22px 40px', margin: '22px 0 28px' }}>{t.dev.map(([a, b]) => (<div key={a}><dt style={{ fontSize: 17, fontWeight: 500, margin: '0 0 5px' }}>{a}</dt><dd style={{ margin: 0, fontSize: 15.5, lineHeight: 1.65, color: 'rgba(255,255,255,.78)' }}>{Array.isArray(b) ? flat(b) : ltr(b)}</dd></div>))}</dl>
            <h3 style={H3}>{t.js}</h3><p style={S.p}>{ltr(t.jsP)}</p><pre dir="ltr" tabIndex={0} style={PRE}><code>{JS}</code></pre>
            <p style={S.p}>{flat(t.pub)}</p><p style={S.p}>{ltr(t.sym)}</p><p style={{ margin: '20px 0 0' }}><Link href="/contact/" style={{ ...S.btn, background: GOLD, color: '#000' }}>{t.cta}</Link></p></section>

          <section><h2 style={S.h2}>{t.faqT}</h2>{faq.map(([a, b]) => (<div key={a} style={{ borderTop: '1px solid rgba(255,255,255,.12)', padding: '18px 0' }}><h3 style={{ fontSize: 18, fontWeight: 500, margin: '0 0 8px' }}>{ltr(a)}</h3><p style={{ ...S.p, margin: 0 }}>{ltr(b)}</p></div>))}</section>

          <section id="methode"><h2 style={S.h2}>{t.method}</h2>{t.methodP.map((x, i) => (<p key={i} style={S.p}>{flat(x)}</p>))}</section>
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
