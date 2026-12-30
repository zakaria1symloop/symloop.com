// /indicatif-telephonique-algerie-wilaya-format-numero-excel-json/ — source page: Algerian telephone codes by area and by wilaya, number formats, mobile ranges,
// and a tool that rewrites numbers as +213… in the browser and sends nothing. FR / EN / AR. Data: src/data/sources/algeria-phone-codes-2026.js.
import { useState } from 'react';
import Link from 'next/link';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SEO from '../components/SEO';
import { WILAYAS, MOBILE, VERIFIED_ON } from '../data/sources/algeria-phone-codes-2026';

const SLUG = 'indicatif-telephonique-algerie-wilaya-format-numero-excel-json';
const OTP = '/blog/connexion-otp-sms-whatsapp-application-algerie-2027-numero-de-telephone-code-cout-par-envoi-fraude-passkeys/';
const FORM = '/blog/comment-faire-un-formulaire-en-ligne-en-algerie-2027-inscriptions-demandes-de-devis-reponses-dans-un-tableur-doublons-spam-accuse-de-reception/';
const F = '/data/indicatifs-telephoniques-algerie.';
const FILES = [['Excel', `${F}xlsx`, 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'], ['CSV', `${F}csv`, 'text/csv'], ['JSON', `${F}json`, 'application/json']];
const U = {
  arpce: 'https://www.arpce.dz/fr/service/num', avis: 'https://www.arpce.dz/fr/file/a1a8a0', itu: 'https://www.itu.int/itudoc/itu-t/number/a/alg/70713_ww9.doc',
  dsp: 'https://sante.gov.dz/directions-de-sante-et-de-population/', cnrc: 'https://sidjilcom.cnrc.dz/', ade: 'https://www.ade.dz/reseau-agences-clientele-de-lade', naftal: 'https://www.naftal.dz/fr/index.php/contactez-nous',
  bea: 'https://www.bea.dz/contact', cpa: 'https://www.cpa-bank.dz/', mta: 'https://timimoun.mta.gov.dz/fr/contactez-nous/', aflou: 'https://www.cu-aflou.edu.dz/rectorat/contactus', barika: 'https://www.cu-barika.dz/',
  kantara: 'https://invmap.wilayabiskra.dz/Fr/Data/Dossier_html/0717/index.html', aricha: 'https://wilaya-tlemcen.dz/inv/Fr/Data/Dossier_html/1332/index.html', lib: 'https://github.com/google/libphonenumber/blob/master/resources/geocoding/en/213.txt',
};
const CODES = [...new Set(WILAYAS.flatMap((w) => [w.main, ...w.more]))].sort().map((code) => ({ code, main: WILAYAS.filter((w) => w.main === code), more: WILAYAS.filter((w) => w.more.includes(code)) }));
const N44 = CODES.find((x) => x.code === '044').more;
const UNREAD = WILAYAS.filter((w) => !w.read);
const nameOf = (w, L) => (L === 'ar' ? w.ar : L === 'en' && w.code === '16' ? 'Algiers' : w.fr);
const names = (list, L) => list.map((w) => nameOf(w, L)).join(L === 'ar' ? '، ' : ', ');
const at = (code, L) => names(CODES.find((x) => x.code === code).main, L);
const pairs = (s) => s.replace(/(\d\d)(?=\d)/g, '$1 ');
// One written number -> what it is. Nothing leaves the browser.
const read = (raw) => {
  let d = raw.replace(/[٠-٩]/g, (c) => c.charCodeAt(0) - 0x660).replace(/[۰-۹]/g, (c) => c.charCodeAt(0) - 0x6f0);
  const plus = /^[^\d]*\+/.test(d); d = d.replace(/\D/g, '');
  if (!d) return { k: 'empty' };
  if (d.startsWith('00213')) d = d.slice(5); else if (d.startsWith('213') && (plus || d.length > 10)) d = d.slice(3); else if (plus || d.startsWith('00')) return { k: 'foreign' };
  else if (d.length < 6 && /^[136]/.test(d)) return { k: 'short' };
  const n = d.replace(/^0/, '');
  if (/^[234]\d{7}$/.test(n)) { const code = `0${n.slice(0, 2)}`; return { k: 'fix', e164: `+213${n}`, intl: `+213 ${pairs(n)}`, local: `0${n.slice(0, 2)} ${pairs(n.slice(2))}`, code, hit: CODES.find((x) => x.code === code) }; }
  if (/^[567]\d{8}$/.test(n)) { const p = Number(n.slice(0, 3)); return { k: 'mob', e164: `+213${n}`, intl: `+213 ${n.slice(0, 3)} ${pairs(n.slice(3))}`, local: `0${n.slice(0, 3)} ${pairs(n.slice(3))}`, op: MOBILE.find((m) => m.ranges.some((r) => { const [a, b] = r.split('–').map(Number); return p >= a && p <= (b || a); })) }; }
  if (/^[567]\d{7}$/.test(n)) return { k: 'old' };
  if (/^(80|96|98)/.test(n)) return { k: 'service' };
  return { k: 'length', n: n.length };
};
const ONE = '+213 (0)44 00 00 00';
const MANY = ['021 00 00 00', '00213 550 00 00 00', '0660.00.00.00', '066 00 00 00'].join('\n');
const JS = `function toE164(raw) {                 // returns null if unsure
  const plus = raw.trim().startsWith('+');
  let d = raw.replace(/\\D/g, '');
  if (d.startsWith('00213')) d = d.slice(5);
  else if (d.startsWith('213') && (plus || d.length > 10)) d = d.slice(3);
  else if (plus || d.startsWith('00')) return null; // another country
  d = d.replace(/^0/, '');
  return /^([234]\\d{7}|[567]\\d{8})$/.test(d) ? '+213' + d : null;
}`;
const DATE = { fr: '29 décembre 2026', en: '29 December 2026', ar: '29 ديسمبر 2026' };

const T = {
  fr: {
    seoTitle: 'Indicatif téléphonique Algérie : +213 et codes par wilaya',
    seoDescription: 'Indicatif de l’Algérie : +213. Les codes fixes des 69 wilayas (021 et 023 Alger, 031 Constantine, 041 Oran, 044…), les débuts de numéro mobile et le bon format. Fichiers Excel, CSV et JSON.',
    keywords: 'indicatif téléphonique algérie, indicatif algérie, indicatif wilaya algérie, +213, indicatif 044 algérie, indicatif 020 algérie, indicatif 030 algérie, format numéro de téléphone algérie',
    title: 'Indicatif téléphonique de l’Algérie : +213 et code de chaque wilaya',
    lead: 'L’indicatif de l’Algérie est le +213. Depuis l’étranger, composez le 00 213, puis le numéro sans son premier 0. En Algérie, un numéro fixe a 9 chiffres et commence par le code de la région : 021 ou 023 à Alger, 031 à Constantine, 041 à Oran. Un numéro mobile a 10 chiffres et commence par 05, 06 ou 07.',
    verified: 'Vérifié le', by: 'Liste publiée par Symloop', nb: 'wilayas',
    hCode: 'À quelle wilaya correspond un indicatif ?', cCode: ['Indicatif', 'Wilayas'], also: 'Lu aussi à :', only: 'Lu à :',
    pCode: 'Les indicatifs 022, 039, 042 et 047 n’apparaissent dans aucune des listes que nous avons lues.',
    download: 'Télécharger la liste', free: 'Le fichier Excel contient aussi une feuille qui met vos numéros au format +213, ligne par ligne.',
    hCheck: 'Mettre un numéro au bon format', pCheck: 'Collez un numéro, ou une colonne entière avec un numéro par ligne. Tout se passe dans votre navigateur : rien n’est envoyé ni enregistré.', input: 'Numéros', one: 'Exemple : un numéro', many: 'Exemple : une colonne', clear: 'Effacer', copy: 'Copier les numéros prêts', copied: 'Copié',
    st: { empty: 'Le résultat s’affiche ici.', fix: 'Numéro fixe', mob: 'Numéro mobile', inside: 'En Algérie :', where: (c, x) => `Indicatif ${c} : ${x}.`, wide: (c, x) => `Indicatif ${c}, lu dans plusieurs wilayas : ${x}. Il ne suffit pas pour connaître la wilaya.`, one: (c, x) => `Indicatif ${c}, lu dans une seule wilaya : ${x}.`, newc: (c) => `L’indicatif ${c} n’est dans aucune de nos listes. Vérifiez le numéro.`, op: (x) => `Tranche attribuée à ${x}.`, noop: 'Cette tranche n’est pas dans le tableau de l’ARPCE. Vérifiez le numéro.', proof: 'Le format est bon. Seul un appel ou un SMS prouve que la ligne existe.', old: 'Il manque un chiffre : un mobile a 10 chiffres.', service: 'Numéro de service : gardez-le tel quel.', short: 'Numéro court : il se compose en Algérie, sans +213.', foreign: 'Numéro d’un autre pays : gardez-le avec son indicatif.', length: 'Nombre de chiffres incorrect : 9 pour un fixe, 10 pour un mobile, avec le 0. Un seul numéro par ligne.', sum: (a, b) => `Prêts : ${a}. À revoir : ${b}.`, max: 'Seules les 500 premières lignes sont lues.' },
    hFmt: 'Comment écrire un numéro algérien', cFmt: ['', 'En Algérie', 'Depuis l’étranger'], rFmt: [['Fixe', '021 XX XX XX', '+213 21 XX XX XX'], ['Mobile', '0550 XX XX XX', '+213 550 XX XX XX']],
    pFmt: [['Le premier 0 disparaît toujours après +213. L’écriture +213 (0)21 est à éviter : on ne sait pas s’il faut composer le 0.'], ['Pourquoi 9 chiffres pour un fixe et 10 pour un mobile ? Le plan à 10 chiffres date de 2008. ', ['L’ARPCE', U.arpce], ', le régulateur, indique que les numéros fixes sont restés à 9 chiffres pour des raisons techniques.']],
    hMob: '05, 06, 07 : quel opérateur ?', cMob: ['Opérateur', 'Débuts de numéro'], pMob: [['D’après le ', ['tableau de l’ARPCE', U.arpce], ', une tranche est attribuée à un opérateur. Les débuts absents du tableau n’ont pas été attribués, ou l’ont été après sa mise à jour.']],
    h44: 'Pourquoi 044 ne dit pas la wilaya', p44: [[`Nous avons lu l’indicatif 044 à des adresses de ${N44.length} wilayas : ${names(N44, 'fr')}. Des fichiers en ligne le donnent pourtant pour une seule ville : `, ['celui de la bibliothèque de Google', U.lib], ', très utilisée dans les applications, indique Blida.'], ['020, 030 et 040 posent le même problème. En 2006, ', ['le régulateur', U.itu], ' les réservait au téléphone fixe sans fil, par grande région : Centre, Est et Ouest. Aujourd’hui, nous lisons 020 à Alger, à Blida et à Illizi.'], ['023, 028 et 044 ne figurent pas dans la liste de 2006. Nous n’avons pas trouvé de document officiel qui explique leur attribution.']],
    hWil: 'L’indicatif de chaque wilaya', cWil: ['N°', 'Wilaya', 'Indicatif', 'Autres lus'], pWil: `Une nouvelle wilaya garde l’indicatif de la wilaya dont elle est issue. Pour ${names(UNREAD, 'fr')}, nous n’avons lu aucun numéro local dans une liste officielle : c’est l’indicatif de l’ancienne wilaya qui est donné, marqué d’un astérisque.`,
    hDev: 'Enregistrer un numéro dans un logiciel', pDev: 'Fiche client, commande, connexion par SMS : voici ce que nous prévoyons quand une application enregistre des numéros algériens.',
    dev: [
      ['Un seul format en base', 'Tout est enregistré en +213…, sans espace. L’affichage peut rester 0550 XX XX XX.'],
      ['Du texte, jamais un nombre', 'Un nombre perd son premier 0. C’est ce qui arrive à une colonne ouverte dans Excel.'],
      ['Accepter toutes les écritures', '00213, +213 (0), points, tirets et chiffres arabes : le logiciel nettoie, la personne ne recommence pas.'],
      ['Ne pas exiger 10 chiffres', 'Un champ réglé sur 10 chiffres refuse tous les numéros fixes.'],
      ['Demander la wilaya', 'L’indicatif ne la donne pas avec certitude. Une liste de choix évite une livraison au mauvais endroit.'],
      ['Accepter les numéros étrangers', 'Un client de la diaspora commande avec un +33 ou un +34.'],
      ['Chercher les doublons après nettoyage', '0550… et +213 550… sont la même personne. Sans format unique, elle a deux fiches.'],
      ['Vérifier par un code', 'Un format juste ne prouve pas que la ligne existe. Un code envoyé par SMS, si.'],
    ],
    js: 'La règle en JavaScript', jsP: 'La fonction renvoie null quand elle a un doute, pour que le logiciel pose la question au lieu de deviner.',
    sym: 'Symloop construit des logiciels sur mesure, des plateformes web et des applications iOS et Android, depuis Alger et Sétif. Vous validez un périmètre écrit avant le départ, vous voyez une démonstration toutes les deux semaines, et le code comme les comptes sont à votre nom.', cta: 'Parler de votre projet',
    faqT: 'Questions fréquentes',
    faq: [
      ['Quel est l’indicatif téléphonique de l’Algérie ?', 'Le +213, ou 00 213 depuis la France et la plupart des pays.'],
      ['Comment appeler l’Algérie depuis la France ?', 'Composez 00 213, puis le numéro sans son premier 0. Pour 0550 XX XX XX, composez 00 213 550 XX XX XX.'],
      ['Quelle wilaya a l’indicatif 044 ?', `Aucune en particulier. Nous l’avons lu dans ${N44.length} wilayas : ${names(N44, 'fr')}.`],
      ['Quel est l’indicatif d’Alger ?', '021, et 023 pour beaucoup de numéros. Nous avons aussi lu 020, 028 et 044 à des adresses d’Alger.'],
      ['Quelle wilaya a l’indicatif 038 ?', `${at('038', 'fr')}.`],
      ['Quelle wilaya a l’indicatif 030 ?', 'Nous l’avons lu une seule fois, à Batna. En 2006, il était réservé au téléphone fixe sans fil de la région Est.'],
      ['À quoi correspond l’indicatif 039 ?', 'Des sites et la bibliothèque de Google l’attribuent à Skikda. Dans les listes officielles que nous avons lues, Skikda a le 038, et 039 n’apparaît pas.'],
      ['Combien de chiffres a un numéro algérien ?', '9 pour un fixe et 10 pour un mobile, avec le 0. Après +213, il en reste 8 et 9.'],
      ['Les wilayas créées en 2026 ont-elles un nouvel indicatif ?', 'Nous n’en avons trouvé aucun. Les numéros lus gardent l’indicatif de l’ancienne wilaya, par exemple 029 à Aflou et 033 à Barika.'],
    ],
    method: 'Méthode', methodP: [
      ['L’indicatif habituel des 48 anciennes wilayas vient de la ', ['liste transmise à l’Union internationale des télécommunications le 1er avril 2006', U.itu], '. C’est la dernière liste officielle par wilaya que nous avons trouvée. Nous avons ensuite cherché chaque indicatif dans des listes publiées aujourd’hui : les 48 y sont.'],
      ['Ces listes sont celles du ', ['ministère de la Santé', U.dsp], ', du ', ['registre du commerce', U.cnrc], ', de l’', ['Algérienne des eaux', U.ade], ', de ', ['Naftal', U.naftal], ', de la ', ['BEA', U.bea], ', du ', ['CPA', U.cpa], ' et des directions du tourisme des wilayas (', ['exemple de Timimoun', U.mta], ').'],
      ['Pour quatre wilayas de 2026, le numéro vient d’un site local : ', ['Aflou', U.aflou], ', ', ['Barika', U.barika], ', ', ['El Kantara', U.kantara], ' et ', ['El Aricha', U.aricha], '. Le format et les tranches mobiles viennent de l’', ['ARPCE', U.arpce], ' et de ', ['son avis de 2008', U.avis], '. Le fichier Excel indique où chaque indicatif a été lu.'],
    ],
    limits: 'Limites', limitsP: ['Les listes lues ne contiennent pas tous les numéros. Un indicatif peut servir dans une wilaya sans apparaître ici.', 'Quelques numéros isolés ne concordent pas avec les autres, comme un 029 pour Béchar et pour Naâma, ou un 023 près de Tizi Ouzou. Nous les tenons pour des erreurs de saisie probables et ils ne sont pas dans la liste.', 'Les fichiers et les tableaux ne contiennent aucun numéro complet.'],
    fix: 'Signaler un indicatif', fixP: 'Un indicatif manque ou a changé ? Écrivez-nous avec l’adresse de la page où vous l’avez vu.',
    related: [['Connexion par SMS ou WhatsApp dans une application (guide)', OTP], ['Faire un formulaire en ligne (guide)', FORM], ['Les 69 wilayas : codes et fichiers', '/liste-69-wilayas-algerie-codes-excel-json/'], ['Banques : codes et RIB', '/liste-banques-algerie-code-banque-rib-excel-json/'], ['Jours fériés 2027 : Excel et ICS', '/jours-feries-algerie-2027-calendrier-excel-ics-json/'], ['Logiciels et applications : ce que Symloop construit', '/services/software-engineering/'], ['Toutes nos listes vérifiées', '/tech-algerie/']], home: 'Accueil',
  },
  en: {
    seoTitle: 'Algeria phone code +213: area codes and number format',
    seoDescription: 'The country code of Algeria is +213. Landline area codes of the 69 wilayas (021 and 023 Algiers, 031 Constantine, 041 Oran, 044…), mobile prefixes and the right format. Excel, CSV and JSON files.',
    keywords: 'algeria phone code, algeria country code, +213, algeria area codes, algeria phone number format, algeria mobile prefixes, 044 area code algeria',
    title: 'Algeria phone code: +213 and the area code of every wilaya',
    lead: 'The country code of Algeria is +213. From abroad, dial 00 213 (or +213), then the number without its first 0. Inside Algeria, a landline number has 9 digits and starts with an area code: 021 or 023 in Algiers, 031 in Constantine, 041 in Oran. A mobile number has 10 digits and starts with 05, 06 or 07.',
    verified: 'Verified on', by: 'List published by Symloop', nb: 'wilayas',
    hCode: 'Which wilaya does an area code belong to?', cCode: ['Code', 'Wilayas (provinces)'], also: 'Also read in:', only: 'Read in:',
    pCode: 'Codes 022, 039, 042 and 047 do not appear in any of the lists we read.',
    download: 'Download the list', free: 'The Excel file also has a sheet that rewrites your numbers as +213, row by row.',
    hCheck: 'Put a number in the right format', pCheck: 'Paste one number, or a whole column with one number per line. Everything happens in your browser: nothing is sent or stored.', input: 'Numbers', one: 'Example: one number', many: 'Example: a column', clear: 'Clear', copy: 'Copy the numbers that are ready', copied: 'Copied',
    st: { empty: 'The result appears here.', fix: 'Landline number', mob: 'Mobile number', inside: 'Inside Algeria:', where: (c, x) => `Area code ${c}: ${x}.`, wide: (c, x) => `Area code ${c}, read in several wilayas: ${x}. It is not enough to know the wilaya.`, one: (c, x) => `Area code ${c}, read in one wilaya only: ${x}.`, newc: (c) => `Area code ${c} is not in any of our lists. Check the number.`, op: (x) => `Range assigned to ${x}.`, noop: 'This range is not in the ARPCE table. Check the number.', proof: 'The format is right. Only a call or a text message proves that the line exists.', old: 'One digit is missing: a mobile number has 10 digits.', service: 'Service number: keep it as it is.', short: 'Short number: it is dialled inside Algeria, without +213.', foreign: 'Number from another country: keep it with its country code.', length: 'Wrong number of digits: 9 for a landline, 10 for a mobile, counting the 0. One number per line.', sum: (a, b) => `Ready: ${a}. To check: ${b}.`, max: 'Only the first 500 lines are read.' },
    hFmt: 'How to write an Algerian number', cFmt: ['', 'Inside Algeria', 'From abroad'], rFmt: [['Landline', '021 XX XX XX', '+213 21 XX XX XX'], ['Mobile', '0550 XX XX XX', '+213 550 XX XX XX']],
    pFmt: [['The first 0 always disappears after +213. Avoid writing +213 (0)21: the reader cannot tell whether to dial the 0.'], ['Why 9 digits for a landline and 10 for a mobile? The 10-digit plan dates from 2008. ', ['ARPCE', U.arpce], ', the regulator, says that landline numbers stayed at 9 digits for technical reasons.']],
    hMob: '05, 06, 07: which operator?', cMob: ['Operator', 'First digits'], pMob: [['In the ', ['ARPCE table', U.arpce], ', each range is assigned to one operator. A range missing from the table has not been assigned, or was assigned after the table was last updated.']],
    h44: 'Why 044 does not tell you the wilaya', p44: [[`We read area code 044 at addresses in ${N44.length} wilayas: ${names(N44, 'en')}. Yet some files online give it to a single town: `, ['the one in Google’s phone number library', U.lib], ', widely used in apps, says Blida.'], ['020, 030 and 040 raise the same problem. In 2006, ', ['the regulator', U.itu], ' kept them for wireless landlines, by large region: Centre, East and West. Today we read 020 in Algiers, Blida and Illizi.'], ['023, 028 and 044 are not in the 2006 list. We found no official document explaining how they were assigned.']],
    hWil: 'The area code of each wilaya', cWil: ['No.', 'Wilaya', 'Code', 'Others read'], pWil: `A new wilaya keeps the area code of the wilaya it was created from. For ${names(UNREAD, 'en')}, we read no local number in an official list: the code shown is that of the former wilaya, marked with an asterisk.`,
    hDev: 'Storing a phone number in software', pDev: 'Customer records, orders, sign-in by text message: this is what we plan for when an application stores Algerian numbers.',
    dev: [
      ['One format in the database', 'Everything is stored as +213…, with no spaces. The screen can still show 0550 XX XX XX.'],
      ['Text, never a number', 'A numeric field loses the first 0. This is what happens to a column opened in Excel.'],
      ['Accept every way of writing it', '00213, +213 (0), dots, dashes and Arabic digits: the software cleans up, and nobody has to type it again.'],
      ['Do not insist on 10 digits', 'A field set to 10 digits refuses every landline number.'],
      ['Ask for the wilaya', 'The area code does not give it with certainty. A drop-down list avoids a delivery to the wrong place.'],
      ['Accept foreign numbers', 'A customer from the diaspora orders with a +33 or +34 number.'],
      ['Look for duplicates after cleaning', '0550… and +213 550… are the same person. Without a single format, that person has two records.'],
      ['Verify with a code', 'A correct format does not prove that the line exists. A code sent by text message does.'],
    ],
    js: 'The rule in JavaScript', jsP: 'The function returns null when it is unsure, so that the software asks instead of guessing.',
    sym: 'Symloop builds custom software, web platforms and iOS and Android apps from Algiers and Sétif. You approve a written scope before we start, you see a demo every two weeks, and the code and accounts are in your name.', cta: 'Talk about your project',
    faqT: 'Frequently asked questions',
    faq: [
      ['What is the country code of Algeria?', '+213, dialled as 00 213 from most countries.'],
      ['How do I call Algeria from abroad?', 'Dial 00 213, then the number without its first 0. For 0550 XX XX XX, dial 00 213 550 XX XX XX. From the United States or Canada, replace 00 with 011.'],
      ['Which wilaya has area code 044?', `None in particular. We read it in ${N44.length} wilayas: ${names(N44, 'en')}.`],
      ['What is the area code of Algiers?', '021, and 023 for many numbers. We also read 020, 028 and 044 at addresses in Algiers.'],
      ['Which wilaya has area code 038?', `${at('038', 'en')}.`],
      ['Which wilaya has area code 030?', 'We read it only once, in Batna. In 2006 it was kept for wireless landlines in the East region.'],
      ['What is area code 039?', 'Some websites and Google’s library give it to Skikda. In the official lists we read, Skikda has 038, and 039 does not appear.'],
      ['How many digits does an Algerian number have?', '9 for a landline and 10 for a mobile, counting the 0. After +213, that leaves 8 and 9.'],
      ['Do the wilayas created in 2026 have a new area code?', 'We found none. The numbers we read keep the code of the former wilaya, for example 029 in Aflou and 033 in Barika.'],
    ],
    method: 'Method', methodP: [
      ['The usual code of the 48 older wilayas comes from the ', ['list sent to the International Telecommunication Union on 1 April 2006', U.itu], '. It is the latest official list by wilaya that we found. We then looked for each code in lists published today: all 48 are there.'],
      ['Those lists come from the ', ['Ministry of Health', U.dsp], ', the ', ['trade register', U.cnrc], ', the water company ', ['Algérienne des Eaux', U.ade], ', ', ['Naftal', U.naftal], ', the banks ', ['BEA', U.bea], ' and ', ['CPA', U.cpa], ', and the tourism offices of the wilayas (', ['example: Timimoun', U.mta], ').'],
      ['For four wilayas created in 2026, the number comes from a local website: ', ['Aflou', U.aflou], ', ', ['Barika', U.barika], ', ', ['El Kantara', U.kantara], ' and ', ['El Aricha', U.aricha], '. The format and the mobile ranges come from ', ['ARPCE', U.arpce], ' and ', ['its 2008 notice', U.avis], '. The Excel file shows where each code was read.'],
    ],
    limits: 'Limits', limitsP: ['The lists we read do not contain every number. A code may be in use in a wilaya without appearing here.', 'A few isolated numbers disagree with the others, such as a 029 for Béchar and for Naâma, or a 023 near Tizi Ouzou. We take them for probable typing errors, and they are not in the list.', 'The files and tables contain no complete phone number.'],
    fix: 'Report a code', fixP: 'Is a code missing, or has one changed? Write to us with the address of the page where you saw it.',
    related: [['Sign-in by SMS or WhatsApp in an app (guide)', OTP], ['Making an online form (guide)', FORM], ['The 69 wilayas: codes and files', '/liste-69-wilayas-algerie-codes-excel-json/'], ['Banks: codes and RIB', '/liste-banques-algerie-code-banque-rib-excel-json/'], ['Public holidays 2027: Excel and ICS', '/jours-feries-algerie-2027-calendrier-excel-ics-json/'], ['Software and apps: what Symloop builds', '/services/software-engineering/'], ['All our verified lists', '/tech-algerie/']], home: 'Home',
  },
  ar: {
    seoTitle: 'رمز الهاتف في الجزائر: ~+213~ ورموز الولايات',
    seoDescription: 'رمز الاتصال بالجزائر هو ~+213~. رموز الهاتف الثابت في الولايات الـ 69 (‏021 و023 الجزائر العاصمة، 031 قسنطينة، 041 وهران، 044…) وبدايات أرقام الهاتف النقال وطريقة الكتابة الصحيحة. ملفات Excel و CSV و JSON.',
    keywords: 'رمز الهاتف الجزائر, رمز الاتصال بالجزائر, مفتاح الجزائر 213, رموز الولايات الهاتفية, رمز 044 الجزائر, رقم الهاتف الثابت الجزائر, indicatif téléphonique algérie',
    title: 'رمز الهاتف في الجزائر: ~+213~ ورمز كل ولاية',
    lead: 'رمز الاتصال بالجزائر هو ~+213~. من الخارج اطلب ~00 213~ ثم الرقم دون الصفر الأول. داخل الجزائر، يتكون رقم الهاتف الثابت من 9 أرقام ويبدأ برمز المنطقة: 021 أو 023 في الجزائر العاصمة، و031 في قسنطينة، و041 في وهران. أما رقم الهاتف النقال فيتكون من 10 أرقام ويبدأ بـ 05 أو 06 أو 07.',
    verified: 'تم التحقق في', by: 'قائمة تنشرها Symloop', nb: 'ولاية',
    hCode: 'إلى أي ولاية يعود الرمز؟', cCode: ['الرمز', 'الولايات'], also: 'قرأناه أيضاً في:', only: 'قرأناه في:',
    pCode: 'لا تظهر الرموز 022 و039 و042 و047 في أي قائمة من القوائم التي قرأناها.',
    download: 'تحميل القائمة', free: 'يحتوي ملف Excel أيضاً على ورقة تكتب أرقامك بصيغة ~+213~ سطراً بسطر.',
    hCheck: 'كتابة رقم بالصيغة الصحيحة', pCheck: 'ألصق رقماً واحداً، أو عموداً كاملاً برقم في كل سطر. يتم كل شيء داخل متصفحك: لا يُرسل شيء ولا يُحفظ.', input: 'الأرقام', one: 'مثال: رقم واحد', many: 'مثال: عمود', clear: 'مسح', copy: 'نسخ الأرقام الجاهزة', copied: 'تم النسخ',
    st: { empty: 'تظهر النتيجة هنا.', fix: 'رقم هاتف ثابت', mob: 'رقم هاتف نقال', inside: 'داخل الجزائر:', where: (c, x) => `الرمز ${c}: ${x}.`, wide: (c, x) => `الرمز ${c} قرأناه في عدة ولايات: ${x}. لا يكفي لمعرفة الولاية.`, one: (c, x) => `الرمز ${c} قرأناه في ولاية واحدة: ${x}.`, newc: (c) => `الرمز ${c} غير موجود في أي من قوائمنا. تحقق من الرقم.`, op: (x) => `هذه السلسلة مخصصة للمتعامل ${x}.`, noop: 'هذه السلسلة غير موجودة في جدول سلطة الضبط ARPCE. تحقق من الرقم.', proof: 'الصيغة صحيحة. لكن وجود الخط لا يثبته إلا اتصال أو رسالة قصيرة.', old: 'ينقص رقم: يتكون رقم الهاتف النقال من 10 أرقام.', service: 'رقم خدمة: احتفظ به كما هو.', short: 'رقم قصير: يُطلب داخل الجزائر دون ~+213~.', foreign: 'رقم من بلد آخر: احتفظ به مع رمز بلده.', length: 'عدد الأرقام غير صحيح: 9 للثابت و10 للنقال مع احتساب الصفر. رقم واحد في كل سطر.', sum: (a, b) => `جاهزة: ${a}. تحتاج إلى مراجعة: ${b}.`, max: 'تُقرأ الأسطر الـ 500 الأولى فقط.' },
    hFmt: 'كيف يُكتب رقم جزائري', cFmt: ['', 'داخل الجزائر', 'من الخارج'], rFmt: [['ثابت', '021 XX XX XX', '+213 21 XX XX XX'], ['نقال', '0550 XX XX XX', '+213 550 XX XX XX']],
    pFmt: [['يُحذف الصفر الأول دائماً بعد ~+213~. تجنب الكتابة ~+213 (0)21~: فالقارئ لا يعرف هل يطلب الصفر أم لا.'], ['لماذا 9 أرقام للثابت و10 للنقال؟ يعود المخطط ذو الأرقام العشرة إلى سنة 2008. وتوضح ', ['سلطة الضبط ARPCE', U.arpce], ' أن أرقام الهاتف الثابت بقيت على 9 أرقام لأسباب تقنية.']],
    hMob: '05 و06 و07: أي متعامل؟', cMob: ['المتعامل', 'بداية الرقم'], pMob: [['في ', ['جدول ARPCE', U.arpce], '، تُخصص كل سلسلة لمتعامل واحد. والسلسلة غير الواردة في الجدول لم تُخصص بعد، أو خُصصت بعد آخر تحديث له.']],
    h44: 'لماذا لا يدل 044 على الولاية', p44: [[`قرأنا الرمز 044 في عناوين تقع في ${N44.length} ولايات: ${names(N44, 'ar')}. ومع ذلك تنسبه ملفات منشورة على الإنترنت إلى مدينة واحدة: `, ['فملف مكتبة Google', U.lib], ' المستعملة كثيراً في التطبيقات يذكر البليدة.'], ['وتطرح الرموز 020 و030 و040 المشكلة نفسها. ففي سنة 2006 خصصتها ', ['سلطة الضبط', U.itu], ' للهاتف الثابت اللاسلكي حسب الجهات الكبرى: الوسط والشرق والغرب. واليوم نقرأ 020 في الجزائر العاصمة والبليدة وإليزي.'], ['أما 023 و028 و044 فلا ترد في قائمة 2006، ولم نجد وثيقة رسمية تشرح كيف خُصصت.']],
    hWil: 'رمز كل ولاية', cWil: ['الرقم', 'الولاية', 'الرمز', 'رموز أخرى قرأناها'], pWil: `تحتفظ الولاية الجديدة برمز الولاية التي انبثقت منها. بالنسبة إلى ${names(UNREAD, 'ar').replace('، ', ' و')}، لم نقرأ أي رقم محلي في قائمة رسمية: الرمز المعروض هو رمز الولاية السابقة، ومعه نجمة.`,
    hDev: 'حفظ رقم الهاتف في برنامج', pDev: 'بطاقة زبون، أو طلبية، أو دخول برسالة قصيرة: هذا ما نأخذه في الحسبان عندما يحفظ التطبيق أرقاماً جزائرية.',
    dev: [
      ['صيغة واحدة في قاعدة البيانات', 'يُحفظ كل شيء بصيغة ~+213…~ دون مسافات. ويمكن أن تبقى الشاشة تعرض ~0550 XX XX XX~.'],
      ['نص، وليس عدداً', 'يفقد العدد صفره الأول. وهذا ما يحدث لعمود يُفتح في Excel.'],
      ['قبول كل طرق الكتابة', '~00213~ أو ~+213 (0)~ أو النقاط أو الشرطات أو الأرقام العربية: البرنامج ينظف الرقم، ولا يعيد أحد كتابته.'],
      ['عدم اشتراط 10 أرقام', 'الحقل المضبوط على 10 أرقام يرفض كل أرقام الهاتف الثابت.'],
      ['السؤال عن الولاية', 'لا يحددها الرمز بشكل مؤكد. قائمة اختيار تجنبك التوصيل إلى المكان الخطأ.'],
      ['قبول الأرقام الأجنبية', 'يطلب زبون من الجالية برقم يبدأ بـ ~+33~ أو ~+34~.'],
      ['البحث عن التكرار بعد التنظيف', '~0550…~ و ~+213 550…~ هما الشخص نفسه. ودون صيغة واحدة تصبح له بطاقتان.'],
      ['التحقق برمز', 'الصيغة الصحيحة لا تثبت وجود الخط. أما الرمز المرسل في رسالة قصيرة فيثبته.'],
    ],
    js: 'القاعدة بلغة JavaScript', jsP: 'تعيد الدالة null عند الشك، حتى يسأل البرنامج بدل أن يخمن.',
    sym: 'تبني Symloop برامج حسب الطلب ومنصات ويب وتطبيقات iOS و Android من الجزائر العاصمة وسطيف. تعتمد نطاقاً مكتوباً قبل البداية، وترى عرضاً كل أسبوعين، والشيفرة والحسابات باسمك.', cta: 'لنتحدث عن مشروعك',
    faqT: 'أسئلة شائعة',
    faq: [
      ['ما هو رمز الاتصال بالجزائر؟', '~+213~، ويُطلب ~00 213~ من فرنسا ومن معظم البلدان.'],
      ['كيف أتصل بالجزائر من الخارج؟', 'اطلب ~00 213~ ثم الرقم دون الصفر الأول. الرقم ~0550 XX XX XX~ يصبح ~00 213 550 XX XX XX~.'],
      ['أي ولاية رمزها 044؟', `لا يخص ولاية بعينها. قرأناه في ${N44.length} ولايات: ${names(N44, 'ar')}.`],
      ['ما رمز الجزائر العاصمة؟', '021، و023 لكثير من الأرقام. وقرأنا أيضاً 020 و028 و044 في عناوين بالعاصمة.'],
      ['أي ولاية رمزها 038؟', `${at('038', 'ar')}.`],
      ['أي ولاية رمزها 030؟', 'قرأناه مرة واحدة فقط، في باتنة. وفي سنة 2006 كان مخصصاً للهاتف الثابت اللاسلكي في جهة الشرق.'],
      ['ما هو الرمز 039؟', 'تنسبه مواقع ومكتبة Google إلى سكيكدة. لكن رمز سكيكدة في القوائم الرسمية التي قرأناها هو 038، ولا يظهر فيها 039.'],
      ['كم رقماً في رقم الهاتف الجزائري؟', '9 أرقام للثابت و10 للنقال مع الصفر. وبعد ~+213~ يبقى 8 و9.'],
      ['هل للولايات المستحدثة سنة 2026 رمز جديد؟', 'لم نجد أي رمز جديد. الأرقام التي قرأناها تحتفظ برمز الولاية السابقة، مثل 029 في أفلو و033 في بريكة.'],
    ],
    method: 'المنهجية', methodP: [
      ['الرمز المعتاد للولايات الـ 48 القديمة مأخوذ من ', ['القائمة المرسلة إلى الاتحاد الدولي للاتصالات في 1 أفريل 2006', U.itu], '. وهي آخر قائمة رسمية حسب الولاية وجدناها. ثم بحثنا عن كل رمز في قوائم منشورة اليوم: وجدنا الرموز في الولايات الـ 48 كلها.'],
      ['هذه القوائم هي قوائم ', ['وزارة الصحة', U.dsp], ' و', ['السجل التجاري', U.cnrc], ' و', ['الجزائرية للمياه', U.ade], ' و', ['نفطال', U.naftal], ' و', ['بنك الجزائر الخارجي', U.bea], ' و', ['القرض الشعبي الجزائري', U.cpa], ' ومديريات السياحة في الولايات (', ['مثال تيميمون', U.mta], ').'],
      ['وفي أربع ولايات مستحدثة سنة 2026، مصدر الرقم موقع محلي: ', ['أفلو', U.aflou], ' و', ['بريكة', U.barika], ' و', ['القنطرة', U.kantara], ' و', ['العريشة', U.aricha], '. أما الصيغة وسلاسل النقال فمن ', ['ARPCE', U.arpce], ' ومن ', ['إعلانها سنة 2008', U.avis], '. ويبين ملف Excel أين قرأنا كل رمز.'],
    ],
    limits: 'الحدود', limitsP: ['لا تضم القوائم التي قرأناها كل الأرقام. قد يُستعمل رمز في ولاية دون أن يظهر هنا.', 'هناك أرقام معزولة لا تتفق مع غيرها، مثل 029 لبشار وللنعامة، أو 023 قرب تيزي وزو. نعدّها أخطاء كتابة محتملة، ولم ندرجها في القائمة.', 'لا تحتوي الملفات والجداول على أي رقم هاتف كامل.'],
    fix: 'الإبلاغ عن رمز', fixP: 'هل ينقص رمز أو تغير؟ راسلنا مع رابط الصفحة التي رأيته فيها.',
    related: [['الدخول برسالة قصيرة أو واتساب في تطبيق (دليل)', OTP], ['إنشاء استمارة على الإنترنت (دليل)', FORM], ['الولايات الـ 69: الرموز والملفات', '/liste-69-wilayas-algerie-codes-excel-json/'], ['البنوك: الرموز و RIB', '/liste-banques-algerie-code-banque-rib-excel-json/'], ['العطل الرسمية 2027: Excel و ICS', '/jours-feries-algerie-2027-calendrier-excel-ics-json/'], ['البرامج والتطبيقات: ما تبنيه Symloop', '/services/software-engineering/'], ['كل قوائمنا المتحقق منها', '/tech-algerie/']], home: 'الرئيسية',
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
const CSS = `.tl-f{min-height:112px;padding:12px 14px;font-size:20px;line-height:1.6;font-variant-numeric:tabular-nums;color:#fff;background:#0f0f0f;border:1px solid rgba(255,255,255,.4);border-radius:6px;width:100%;resize:vertical;color-scheme:dark}.tl-f:focus-visible,.tl-b:focus-visible{outline:2px solid #E9CD86;outline-offset:2px}.tl-b{min-height:46px;padding:0 18px;border-radius:6px;border:1px solid rgba(255,255,255,.4);background:none;color:#fff;font:inherit;font-size:16px;cursor:pointer}`;
const A = { color: '#fff', textDecorationColor: 'rgba(255,255,255,.4)', textUnderlineOffset: 3 };
const PRE = { margin: '12px 0 26px', padding: 18, background: '#0f0f0f', border: '1px solid rgba(255,255,255,.16)', borderRadius: 6, overflowX: 'auto', fontSize: 14, lineHeight: 1.7, textAlign: 'left' };
const H3 = { fontSize: 19, fontWeight: 500, margin: '28px 0 8px' };
const TB = { width: '100%', borderCollapse: 'collapse' };
// ~+213~ in an Arabic text = a piece written from left to right.
const plain = (s) => s.replace(/~([^~]+)~/g, '\u2066$1\u2069');

export default function Page({ locale }) {
  const L = ['fr', 'en', 'ar'].includes(locale) ? locale : 'fr';
  const t = T[L]; const rtl = L === 'ar';
  const [raw, setRaw] = useState(''); const [copied, setCopied] = useState(false);
  const all = raw.split(/\r?\n/).filter((x) => x.trim());
  const lines = all.slice(0, 500).map((x) => ({ raw: x.trim(), ...read(x) }));
  const r = lines.length ? lines[0] : { k: 'empty' }; const ready = lines.filter((x) => x.e164);
  const put = (v) => { setRaw(v); setCopied(false); };
  const base = `https://symloop.com${L === 'en' ? '' : `/${L}`}/${SLUG}/`;
  const flat = (x) => x.map((y) => (typeof y === 'string' ? plain(y) : <a key={y[1]} href={y[1]} rel="noopener" target="_blank" style={A}>{y[0]}</a>));
  const about = (x) => {
    if (x.k === 'fix') { if (!x.hit) return t.st.newc(x.code); const list = [...x.hit.main, ...x.hit.more]; return x.hit.main.length ? t.st.where(x.code, names(list, L)) : t.st[list.length > 1 ? 'wide' : 'one'](x.code, names(list, L)); }
    if (x.k === 'mob') return x.op ? t.st.op(x.op.name) : t.st.noop;
    return plain(t.st[x.k]);
  };
  const structuredData = [
    { '@context': 'https://schema.org', '@type': 'Dataset', name: plain(t.title), description: plain(t.seoDescription), url: base, inLanguage: ['fr', 'en', 'ar'], dateModified: VERIFIED_ON, isAccessibleForFree: true, spatialCoverage: { '@type': 'Country', name: 'Algeria' }, creator: { '@type': 'Organization', name: 'Symloop', url: 'https://symloop.com/' }, isBasedOn: [U.arpce, U.itu, U.dsp, U.cnrc, U.ade, U.naftal, U.bea, U.cpa], distribution: FILES.map(([name, f, type]) => ({ '@type': 'DataDownload', name, encodingFormat: type, contentUrl: `https://symloop.com${f}` })) },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: t.faq.map(([a, b]) => ({ '@type': 'Question', name: a, acceptedAnswer: { '@type': 'Answer', text: plain(b) } })) },
  ];
  const code = { ...S.td, ...S.num, fontSize: 19, width: 84 };
  return (
    <>
      <SEO title={plain(t.seoTitle)} description={plain(t.seoDescription)} keywords={t.keywords} type="article" structuredData={structuredData} localBusiness={false} breadcrumbs={[{ name: t.home, url: 'https://symloop.com/' }, { name: plain(t.title), url: base }]} />
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <main dir={rtl ? 'rtl' : 'ltr'} style={S.main}>
        <article style={S.wrap}>
          <h1 style={S.h1}>{plain(t.title)}</h1>
          <p style={S.lead}>{plain(t.lead)}</p>
          <div style={S.meta}><span>{t.verified} <time dateTime={VERIFIED_ON}>{DATE[L]}</time></span><span>{WILAYAS.length} {t.nb}</span><span>{t.by}</span></div>

          <section id="indicatifs"><h2 style={{ ...S.h2, marginTop: 40 }}>{t.hCode}</h2>
            <table id="par-indicatif" style={TB}><thead><tr>{t.cCode.map((x) => (<th key={x} scope="col" style={S.th}>{x}</th>))}</tr></thead>
              <tbody>{CODES.map((x) => (<tr key={x.code} id={`indicatif-${x.code}`}><td style={code}>{x.code}</td>
                <td style={S.td}>{x.main.length ? names(x.main, L) : null}{x.more.length ? <div style={x.main.length ? S.small : undefined}>{x.main.length ? t.also : t.only} {names(x.more, L)}</div> : null}</td></tr>))}</tbody></table>
            <p style={{ ...S.p, marginTop: 18 }}>{t.pCode}</p></section>

          <div style={{ margin: '34px 0 0' }}>
            <strong style={{ fontWeight: 500, fontSize: 17 }}>{t.download}</strong>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, margin: '12px 0 10px' }}>{FILES.map(([name, f]) => (<a key={f} href={f} download style={S.btn}>{name}</a>))}</div>
            <p style={{ ...S.small, fontSize: 14.5, maxWidth: 720 }}>{plain(t.free)}</p>
          </div>

          <section id="format-213"><h2 style={S.h2}>{t.hCheck}</h2><p id="tl-n" style={S.p}>{t.pCheck}</p>
            <div style={{ maxWidth: 560 }}>
              <label htmlFor="tl-in" style={{ display: 'block', margin: '20px 0 8px', fontSize: 16 }}>{t.input}</label>
              <textarea id="tl-in" className="tl-f" dir="ltr" rows={3} autoComplete="off" spellCheck={false} data-clarity-mask="true" aria-describedby="tl-n" value={raw} onChange={(e) => put(e.target.value)} />
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, margin: '10px 0 0' }}><button type="button" id="tl-1" className="tl-b" onClick={() => put(ONE)}>{t.one}</button><button type="button" id="tl-2" className="tl-b" onClick={() => put(MANY)}>{t.many}</button>{raw ? <button type="button" id="tl-c" className="tl-b" onClick={() => put('')}>{t.clear}</button> : null}</div>
            </div>
            <div role="status" data-clarity-mask="true" style={{ minHeight: 150, margin: '22px 0 0' }}>
              {lines.length > 1 ? (<>
                <p style={{ ...S.p, fontSize: 18, color: '#fff' }}>{t.st.sum(ready.length, lines.length - ready.length)}</p>
                {ready.length ? <button type="button" id="tl-k" className="tl-b" style={{ margin: '0 0 14px' }} onClick={() => { navigator.clipboard?.writeText(ready.map((x) => x.e164).join('\n')).then(() => setCopied(true)).catch(() => {}); }}>{copied ? t.copied : t.copy}</button> : null}
                <div style={{ maxHeight: 420, overflowY: 'auto' }} tabIndex={0}><table style={TB}><tbody>{lines.map((x, i) => (<tr key={i}><td style={{ ...S.td, paddingInlineStart: 0 }}><bdi dir="ltr" style={{ fontWeight: 500, color: x.e164 ? GOLD : 'rgba(255,255,255,.6)', overflowWrap: 'anywhere' }}>{x.e164 || x.raw}</bdi><div style={S.small}>{x.e164 ? t.st[x.k] : plain(t.st[x.k])}</div></td></tr>))}</tbody></table></div>
                {all.length > 500 ? <p style={{ ...S.p, marginTop: 12 }}>{t.st.max}</p> : null}</>)
                : r.e164 ? (<>
                  <div style={{ fontSize: 'clamp(26px,7vw,36px)', fontWeight: 300, color: GOLD, lineHeight: 1.3, fontVariantNumeric: 'tabular-nums' }}><bdi dir="ltr">{r.intl}</bdi></div>
                  <p style={{ ...S.p, color: '#fff', marginTop: 10 }}>{t.st[r.k]}. {t.st.inside} <bdi dir="ltr">{r.local}</bdi></p>
                  <p style={S.p}>{about(r)}</p>{r.hit || r.op ? <p style={{ ...S.p, margin: 0 }}>{t.st.proof}</p> : null}</>)
                  : <p style={{ ...S.p, fontSize: 18, color: r.k === 'empty' ? S.p.color : '#fff' }}>{about(r)}</p>}
            </div></section>

          <section id="ecrire-un-numero"><h2 style={S.h2}>{t.hFmt}</h2>
            <table style={{ ...TB, maxWidth: 640, marginBottom: 20 }}><thead><tr>{t.cFmt.map((x, i) => (i ? <th key={x} scope="col" style={S.th}>{x}</th> : <td key="0" style={S.th} />))}</tr></thead><tbody>{t.rFmt.map((x) => (<tr key={x[0]}><th scope="row" style={{ ...S.td, textAlign: 'start', fontWeight: 400 }}>{x[0]}</th><td style={{ ...S.td, fontSize: 15, padding: '11px 6px', whiteSpace: 'nowrap' }}><bdi dir="ltr">{x[1]}</bdi></td><td style={{ ...S.td, fontSize: 15, padding: '11px 6px', whiteSpace: 'nowrap', color: GOLD }}><bdi dir="ltr">{x[2]}</bdi></td></tr>))}</tbody></table>
            {t.pFmt.map((x, i) => (<p key={i} style={S.p}>{flat(x)}</p>))}</section>

          <section id="mobiles"><h2 style={S.h2}>{t.hMob}</h2>
            <table style={{ ...TB, maxWidth: 640, marginBottom: 20 }}><thead><tr>{t.cMob.map((x) => (<th key={x} scope="col" style={S.th}>{x}</th>))}</tr></thead><tbody>{MOBILE.map((m) => (<tr key={m.name}><th scope="row" style={{ ...S.td, textAlign: 'start', fontWeight: 400 }}>{m.name}<div style={S.small}>{m.company}</div></th><td style={S.td}>{m.ranges.map((x) => (<div key={x}><bdi dir="ltr">{x}</bdi></div>))}</td></tr>))}</tbody></table>
            {t.pMob.map((x, i) => (<p key={i} style={S.p}>{flat(x)}</p>))}</section>

          <section id="indicatif-044-explication"><h2 style={S.h2}>{t.h44}</h2>{t.p44.map((x, i) => (<p key={i} style={S.p}>{flat(x)}</p>))}</section>

          <section id="par-wilaya"><h2 style={S.h2}>{t.hWil}</h2><p style={S.p}>{t.pWil}</p>
            <table id="wilayas" style={TB}><thead><tr>{t.cWil.map((x) => (<th key={x} scope="col" style={S.th}>{x}</th>))}</tr></thead>
              <tbody>{WILAYAS.map((w) => (<tr key={w.code}><td style={{ ...S.td, color: 'rgba(255,255,255,.6)', width: 48 }}>{w.code}</td><td style={{ ...S.td, color: '#fff' }}>{nameOf(w, L)}</td><td style={{ ...code, fontSize: 17 }}><bdi dir="ltr">{w.main}{w.read ? '' : ' *'}</bdi></td><td style={{ ...S.td, fontSize: 15 }}>{w.more.join(rtl ? '، ' : ', ')}</td></tr>))}</tbody></table></section>

          <section id="logiciel-ou-application"><h2 style={S.h2}>{t.hDev}</h2><p style={S.p}>{t.pDev}</p>
            <dl style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,360px),1fr))', gap: '22px 40px', margin: '22px 0 28px' }}>{t.dev.map(([a, b]) => (<div key={a}><dt style={{ fontSize: 17, fontWeight: 500, margin: '0 0 5px' }}>{a}</dt><dd style={{ margin: 0, fontSize: 15.5, lineHeight: 1.65, color: 'rgba(255,255,255,.78)' }}>{plain(b)}</dd></div>))}</dl>
            <h3 style={H3}>{t.js}</h3><p style={S.p}>{t.jsP}</p><pre dir="ltr" tabIndex={0} style={PRE}><code>{JS}</code></pre>
            <p style={S.p}>{t.sym}</p><p style={{ margin: '20px 0 0' }}><Link href="/contact/" style={{ ...S.btn, background: GOLD, color: '#000' }}>{t.cta}</Link></p></section>

          <section><h2 style={S.h2}>{t.faqT}</h2>{t.faq.map(([a, b]) => (<div key={a} style={{ borderTop: '1px solid rgba(255,255,255,.12)', padding: '18px 0' }}><h3 style={{ fontSize: 18, fontWeight: 500, margin: '0 0 8px' }}>{a}</h3><p style={{ ...S.p, margin: 0 }}>{plain(b)}</p></div>))}</section>

          <section><h2 style={S.h2}>{t.method}</h2>{t.methodP.map((x, i) => (<p key={i} style={S.p}>{flat(x)}</p>))}</section>
          <section><h2 style={S.h2}>{t.limits}</h2>{t.limitsP.map((x) => (<p key={x} style={S.p}>{x}</p>))}</section>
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
