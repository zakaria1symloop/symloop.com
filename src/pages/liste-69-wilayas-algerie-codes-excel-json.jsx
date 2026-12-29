// /liste-69-wilayas-algerie-codes-excel-json/ — source page: Algeria's 69 wilayas (codes, French and Arabic names, communes),
// read in the Journal officiel, with CSV, Excel and JSON files to download. FR / EN / AR.
// Data: src/data/sources/algeria-wilayas.js (same rows as public/data/wilayas-algerie-69.*).
import { useMemo, useState } from 'react';
import Link from 'next/link';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SEO from '../components/SEO';
import { WILAYAS, MOVED, VERIFIED_ON } from '../data/sources/algeria-wilayas';

const SLUG = 'liste-69-wilayas-algerie-codes-excel-json';
const ADDRESS = '/blog/livrer-sans-adresse-algerie-2027-point-gps-repere-zones-de-livraison-geocodage-confirmation-whatsapp-ce-qu-on-construit/';
const SHOP = '/blog/comment-creer-un-site-e-commerce-en-algerie-2027-paiement-a-la-livraison-livraison-par-wilaya-confirmation-retours-plateforme-ou-sur-mesure/';
const JO = 'https://www.joradp.dz/FTP/jo-francais/';
const FILES = [['Excel', '/data/wilayas-algerie-69.xlsx', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'], ['CSV', '/data/wilayas-algerie-69.csv', 'text/csv'], ['JSON', '/data/wilayas-algerie-69.json', 'application/json']];
const MOVED_FILE = '/data/communes-changement-wilaya-algerie.csv';

const BY = Object.fromEntries(WILAYAS.map((w) => [w.code, w]));
const TOTAL = WILAYAS.length;
const COMMUNES = WILAYAS.reduce((n, w) => n + w.communes, 0);
const NEW26 = WILAYAS.filter((w) => w.since === 2026);
const NEW19 = WILAYAS.filter((w) => w.since === 2019);
const MOVED26 = NEW26.reduce((n, w) => n + MOVED[w.code].length, 0);
const MOVED19 = NEW19.reduce((n, w) => n + MOVED[w.code].length, 0);
const MOST = WILAYAS.reduce((a, b) => (b.communes > a.communes ? b : a));
const MIN = Math.min(...WILAYAS.map((w) => w.communes));
const LEAST = WILAYAS.filter((w) => w.communes === MIN);
const MOTHERS = [...new Set(NEW26.map((w) => w.from))].sort().map((code) => {
  const born = NEW26.filter((w) => w.from === code);
  return { w: BY[code], born, before: BY[code].communes + born.reduce((n, b) => n + b.communes, 0) };
});
const nm = (w, L) => (L === 'ar' ? w.ar : L === 'en' && w.code === '16' ? 'Algiers' : w.fr);
const and = (list, L) => (L === 'ar' ? `${list.slice(0, -1).join('، ')} و${list[list.length - 1]}` : `${list.slice(0, -1).join(', ')} ${L === 'en' ? 'and' : 'et'} ${list[list.length - 1]}`);
const coded = (list, L) => and(list.map((w) => `${w.code} ${nm(w, L)}`), L);
const n4 = (n, L) => (n < 1000 ? String(n) : `${Math.floor(n / 1000)}${L === 'fr' ? ' ' : ','}${String(n % 1000).padStart(3, '0')}`);
const fold = (s) => s.normalize('NFD').replace(/[\u0300-\u036f\u064B-\u065F]/g, '').replace(/[’'`-]/g, ' ').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').toLowerCase().replace(/\s+/g, ' ').trim();
const cw = (n, t, L) => `${n} ${L === 'ar' && n > 2 && n < 11 ? 'بلديات' : t.communes}`;
const DATE = (L) => new Date(`${VERIFIED_ON}T12:00:00Z`).toLocaleDateString(L === 'ar' ? 'ar-DZ-u-nu-latn' : L === 'en' ? 'en-GB' : 'fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });

const TEXTS = [
  ['1984/F1984006.pdf', { fr: 'Loi n° 84-09 du 4 février 1984, JO n° 6 : 48 wilayas et la liste de leurs communes', en: 'Law no. 84-09 of 4 February 1984, JO no. 6: 48 wilayas and the list of their communes', ar: 'القانون رقم 84-09 المؤرخ في 4 فبراير 1984، الجريدة الرسمية رقم 6: 48 ولاية وقائمة بلدياتها' }],
  ['1984/F1984014.pdf', { fr: 'Décret n° 84-79 du 3 avril 1984, JO n° 14 : numéros, noms et chefs-lieux 01 à 48', en: 'Decree no. 84-79 of 3 April 1984, JO no. 14: numbers, names and seats, 01 to 48', ar: 'المرسوم رقم 84-79 المؤرخ في 3 أبريل 1984، الجريدة الرسمية رقم 14: الأرقام والأسماء والمقرات من 01 إلى 48' }],
  ['1984/F1984019.pdf', { fr: 'Rectificatif de la loi n° 84-09, JO n° 19 du 8 mai 1984 : 1 541 communes au lieu de 1 540', en: 'Correction to law no. 84-09, JO no. 19 of 8 May 1984: 1,541 communes instead of 1,540', ar: 'استدراك القانون رقم 84-09، الجريدة الرسمية رقم 19 المؤرخة في 8 مايو 1984: 1,541 بلدية بدل 1,540' }],
  ['1997/F1997038.pdf', { fr: 'Ordonnance n° 97-14 du 31 mai 1997, JO n° 38 : 24 communes de Boumerdès, Tipaza et Blida rattachées à Alger', en: 'Ordinance no. 97-14 of 31 May 1997, JO no. 38: 24 communes of Boumerdès, Tipaza and Blida attached to Algiers', ar: 'الأمر رقم 97-14 المؤرخ في 31 مايو 1997، الجريدة الرسمية رقم 38: إلحاق 24 بلدية من بومرداس وتيبازة والبليدة بالجزائر' }],
  ['2019/F2019078.pdf', { fr: 'Loi n° 19-12 du 11 décembre 2019, JO n° 78 : 58 wilayas', en: 'Law no. 19-12 of 11 December 2019, JO no. 78: 58 wilayas', ar: 'القانون رقم 19-12 المؤرخ في 11 ديسمبر 2019، الجريدة الرسمية رقم 78: 58 ولاية' }],
  ['2021/F2021022.pdf', { fr: 'Décret présidentiel n° 21-117 du 22 mars 2021 (numéros 49 à 58) et ordonnance n° 21-03 du 25 mars 2021 (El Borma revient à Ouargla), JO n° 22', en: 'Presidential decree no. 21-117 of 22 March 2021 (numbers 49 to 58) and ordinance no. 21-03 of 25 March 2021 (El Borma goes back to Ouargla), JO no. 22', ar: 'المرسوم الرئاسي رقم 21-117 المؤرخ في 22 مارس 2021 (الأرقام من 49 إلى 58) والأمر رقم 21-03 المؤرخ في 25 مارس 2021 (عودة البرمة إلى ورقلة)، الجريدة الرسمية رقم 22' }],
  ['2026/F2026025.pdf', { fr: 'Loi n° 26-06 du 4 avril 2026, JO n° 25 : 69 wilayas et 1 541 communes', en: 'Law no. 26-06 of 4 April 2026, JO no. 25: 69 wilayas and 1,541 communes', ar: 'القانون رقم 26-06 المؤرخ في 4 أبريل 2026، الجريدة الرسمية رقم 25: 69 ولاية و1,541 بلدية' }],
  ['2026/F2026040.pdf', { fr: 'Décret présidentiel n° 26-206 du 25 mai 2026, JO n° 40 : numéros 59 à 69 et chefs-lieux', en: 'Presidential decree no. 26-206 of 25 May 2026, JO no. 40: numbers 59 to 69 and seats', ar: 'المرسوم الرئاسي رقم 26-206 المؤرخ في 25 مايو 2026، الجريدة الرسمية رقم 40: الأرقام من 59 إلى 69 والمقرات' }],
];

const T = {
  fr: {
    seoTitle: 'Liste des 69 wilayas d’Algérie (2026) : codes, Excel et JSON',
    seoDescription: `Liste des 69 wilayas d’Algérie avec leur code, leur nom en français et en arabe et leur nombre de communes, lue dans le Journal officiel. Fichiers Excel, CSV et JSON à télécharger, et les ${MOVED26} communes qui ont changé de wilaya en 2026.`,
    keywords: 'liste des wilayas d’algérie, 69 wilayas algérie, code wilaya algérie, numéro wilaya, nouvelles wilayas 2026, liste wilayas excel, wilayas algérie json, wilaya 59',
    title: 'Liste des 69 wilayas d’Algérie : codes, noms en français et en arabe, Excel et JSON',
    lead: `L’Algérie compte ${TOTAL} wilayas et ${n4(COMMUNES, 'fr')} communes depuis la loi n° 26-06 du 4 avril 2026. Les codes 01 à 58 gardent leur numéro, et onze nouvelles wilayas portent les codes 59 à 69 : ${coded(NEW26, 'fr')}.`,
    verified: 'Vérifié le', by: 'Liste publiée par Symloop', count: 'wilayas', communes: 'communes', download: 'Télécharger la liste', free: 'Vous pouvez reprendre ces fichiers dans votre site ou votre logiciel.',
    search: 'Chercher un code, une wilaya ou une commune déplacée', ph: '68, Aflou, Birine, بوسعادة…', all: 'Les 69', old: '01 à 48', y19: '49 à 58', y26: '59 à 69', shown: (n) => (n > 1 ? `${n} wilayas affichées` : n ? '1 wilaya affichée' : 'Aucune wilaya ne correspond. Seules les communes qui ont changé de wilaya en 2019 et en 2026 sont dans cette recherche.'),
    cols: ['Code', 'Wilaya', 'En arabe', 'Communes'], from: (w) => `${w.since === 2026 ? 'Nouvelle en 2026' : 'Créée en 2019'}, issue de ${w.from} ${BY[w.from].fr}`, hit: (c, w) => `${c} : avant ${w.from} ${BY[w.from].fr}, maintenant ${w.code}`,
    seat: 'Dans les trois décrets, le chef-lieu porte le même nom que la wilaya : Aflou pour la wilaya d’Aflou, Alger pour la wilaya d’Alger. Il est écrit dans une colonne à part dans les fichiers.',
    h26: `Les ${NEW26.length} nouvelles wilayas de 2026 et leurs communes`, p26: `${MOVED26} communes ont changé de wilaya avec la loi de 2026. Une adresse à Bou Saâda, par exemple, passe du code 28 au code 68.`,
    hM: 'Les dix wilayas qui ont cédé des communes en 2026', pM: 'Elles gardent leur code et leur nom, avec moins de communes.', mCols: ['Wilaya', 'Avant', 'Aujourd’hui', 'Communes parties vers'],
    h19: `Les ${NEW19.length} wilayas créées en 2019 et leurs communes`, p19: `La loi de 2019 a créé dix wilayas dans le Sud ; le décret de mars 2021 leur a donné les numéros 49 à 58. Elles regroupent ${MOVED19} communes.`,
    movedFile: 'Télécharger les 167 communes avec leur ancien et leur nouveau code (CSV)',
    hDev: 'Votre site ou votre logiciel connaît encore 48 ou 58 wilayas ?', pDev: 'Un client d’Aflou qui ne trouve pas sa wilaya choisit Laghouat, ou s’en va. Voici ce que nous vérifions quand nous mettons à jour une application.',
    dev: [
      ['Le code est un texte', 'Écrivez « 01 », et non 1. Un code rangé comme un nombre perd son zéro, puis se trie mal et ne correspond plus au fichier du partenaire.'],
      ['La liste vit dans la base', 'Une liste écrite dans le code de trois écrans devient trois listes différentes. Une seule table, lue par le site, l’application et l’administration.'],
      ['On convertit par commune', 'Remplacer « 28 » par « 68 » partout serait faux : 24 communes restent à M’Sila. C’est la commune de l’adresse qui dit si le code change.'],
      ['Les anciennes commandes restent justes', 'Une facture de 2025 garde la wilaya de 2025. Ajoutez une date de début à chaque wilaya, et vos rapports par année restent lisibles.'],
      ['Le transporteur a sa propre liste', 'Demandez-lui s’il accepte déjà les codes 59 à 69. Sinon, gardez une table de correspondance entre votre code et le sien.'],
      ['La recherche accepte tout le monde', '« Medea », « Médéa », « المدية » et « 26 » doivent mener au même endroit, avec ou sans accent.'],
      ['Le choix commence par la commune', 'Beaucoup de clients connaissent mieux leur commune que son nouveau code. Laissez-les la taper, et remplissez la wilaya pour eux.'],
      ['Un essai avant la mise en ligne', 'Passez une commande à Aflou, à Bou Saâda et à Djelfa, du panier jusqu’au bordereau, et relisez le code imprimé.'],
    ],
    sym: 'Symloop construit des logiciels, des sites et des applications iOS et Android pour des entreprises qui travaillent dans tout le pays, depuis Alger et Sétif. Vous validez un périmètre écrit avant le départ, vous voyez une démonstration toutes les deux semaines, et le code comme les comptes sont à votre nom.', cta: 'Parler de votre site ou de votre logiciel',
    method: 'Méthode', methodP: ['Nous avons lu les textes dans le Journal officiel, en français et en arabe, sur joradp.dz. Les numéros, les noms et les chefs-lieux viennent des trois décrets de 1984, 2021 et 2026. Les communes viennent des lois et des ordonnances.', `Le nombre de communes a été compté article par article. La somme des ${TOTAL} wilayas donne ${n4(COMMUNES, 'fr')}, le total écrit à l’article 3 de la loi. Elle donne aussi ${n4(COMMUNES, 'fr')} pour les découpages de 1984, de 1997 et de 2019.`, 'La wilaya d’origine est déduite des listes : les communes d’une nouvelle wilaya sont celles qui ne figurent plus dans l’ancienne.'],
    limits: 'Limites', limitsP: ['Les textes n’écrivent pas toujours un nom de la même façon : El Megaier en 2019 et El M’Ghaier en 2021, Aïn Oussera en 1984 et Aïn Ouessara en 2026. Nous suivons le décret le plus récent, avec les accents d’usage.', 'La loi de 2026 fixe au 31 décembre 2026, au plus tard, le transfert progressif des pouvoirs vers les nouvelles wilayas. Une administration, une banque ou un transporteur peut donc travailler encore avec 58 codes : demandez-lui sa liste.', 'Cette page ne donne ni les codes postaux, ni les daïras ; la liste des 1 541 communes a sa propre page, en lien plus bas. Elle n’est pas un avis juridique : seul le Journal officiel fait foi.'],
    texts: 'Les textes officiels', fix: 'Corriger une ligne', fixP: 'Une erreur ou un texte plus récent ? Écrivez-nous avec la référence du Journal officiel.', faqT: 'Questions fréquentes',
    faq: [
      ['Combien y a-t-il de wilayas en Algérie ?', `${TOTAL}, depuis la loi n° 26-06 du 4 avril 2026, publiée au Journal officiel n° 25. Il y en avait 48 à partir de 1984, puis 58 avec la loi de 2019. Le nombre de communes n’a pas bougé : ${n4(COMMUNES, 'fr')}.`],
      ['Quelles sont les 11 nouvelles wilayas ?', `${coded(NEW26, 'fr')}.`],
      ['Quelle est la wilaya 59 ?', 'Aflou. Ses douze communes faisaient partie de Laghouat (03).'],
      ['Quelles sont les wilayas 49 à 58 ?', `${coded(NEW19, 'fr')}.`],
      ['Les anciens codes ont-ils changé ?', 'Non. Les décrets de 2021 et de 2026 complètent la liste de 1984 : ils ajoutent des numéros à la suite, sans en modifier un seul.'],
      ['Bou Saâda dépend-elle encore de M’Sila ?', `Non. Bou Saâda est la wilaya 68, avec ${BY['68'].communes} communes. M’Sila (28) en garde ${BY['28'].communes}.`],
      ['Quelle wilaya a le plus de communes ?', `${MOST.fr} (${MOST.code}), avec ${MOST.communes} communes. Les plus petites en ont ${MIN} : ${coded(LEAST, 'fr')}.`],
      ['Où télécharger la liste des wilayas en Excel ?', 'En haut de cette page, en Excel, en CSV et en JSON. Le fichier Excel contient une deuxième feuille avec les 167 communes qui ont changé de wilaya en 2019 et en 2026.'],
      ['Pourquoi Excel affiche-t-il 1 au lieu de 01 ?', 'En ouvrant un CSV, Excel lit le code comme un nombre et enlève le zéro. Prenez le fichier Excel de cette page, où le code est enregistré comme du texte, ou importez le CSV en choisissant « Texte » pour la première colonne.'],
      ['Comment mettre à jour un site qui n’a que 58 wilayas ?', 'Ajoutez les onze codes, convertissez les adresses d’après leur commune, gardez les anciennes commandes telles quelles, puis vérifiez la liste de votre transporteur. Le fichier des communes déplacées donne l’ancien et le nouveau code.'],
    ],
    related: [['Les 1 541 communes par wilaya', '/liste-communes-algerie-par-wilaya-excel-json/'], ['API de livraison et de paiement en Algérie', '/api-livraison-paiement-algerie/'], ['Livrer sans adresse précise (guide)', ADDRESS], ['Créer un site e-commerce avec livraison par wilaya (guide)', SHOP], ['Sociétés de livraison de colis', '/societes-livraison-colis-algerie/'], ['Logiciels et applications : ce que Symloop construit', '/services/software-engineering/'], ['Toutes nos listes vérifiées', '/tech-algerie/']], home: 'Accueil', colon: ' : ',
  },
  en: {
    seoTitle: 'List of the 69 wilayas of Algeria (2026): codes, Excel, JSON',
    seoDescription: `The 69 wilayas (provinces) of Algeria with their code, French and Arabic names and number of communes, read in the official gazette. Excel, CSV and JSON files to download, and the ${MOVED26} communes that changed wilaya in 2026.`,
    keywords: 'algeria wilayas list, 69 wilayas algeria, algeria provinces list, wilaya codes algeria, new wilayas 2026, algeria wilayas json, algeria wilayas excel',
    title: 'List of the 69 wilayas of Algeria: codes, French and Arabic names, Excel and JSON',
    lead: `Algeria has ${TOTAL} wilayas (provinces) and ${n4(COMMUNES, 'en')} communes since law no. 26-06 of 4 April 2026. Codes 01 to 58 keep their number, and eleven new wilayas carry codes 59 to 69: ${coded(NEW26, 'en')}.`,
    verified: 'Verified on', by: 'List published by Symloop', count: 'wilayas', communes: 'communes', download: 'Download the list', free: 'You can use these files in your website or software.',
    search: 'Search a code, a wilaya or a commune that moved', ph: '68, Aflou, Birine, بوسعادة…', all: 'All 69', old: '01 to 48', y19: '49 to 58', y26: '59 to 69', shown: (n) => (n > 1 ? `${n} wilayas shown` : n ? '1 wilaya shown' : 'No wilaya matches. This search only knows the communes that changed wilaya in 2019 and 2026.'),
    cols: ['Code', 'Wilaya', 'In Arabic', 'Communes'], from: (w) => `${w.since === 2026 ? 'New in 2026' : 'Created in 2019'}, taken from ${w.from} ${nm(BY[w.from], 'en')}`, hit: (c, w) => `${c}: was ${w.from} ${nm(BY[w.from], 'en')}, now ${w.code}`,
    seat: 'In all three decrees the seat has the same name as the wilaya: Aflou for the wilaya of Aflou, Algiers for the wilaya of Algiers. The files give it in its own column.',
    h26: `The ${NEW26.length} new wilayas of 2026 and their communes`, p26: `${MOVED26} communes changed wilaya with the 2026 law. An address in Bou Saâda, for example, moves from code 28 to code 68.`,
    hM: 'The ten wilayas that gave up communes in 2026', pM: 'They keep their code and their name, with fewer communes.', mCols: ['Wilaya', 'Before', 'Today', 'Communes went to'],
    h19: `The ${NEW19.length} wilayas created in 2019 and their communes`, p19: `The 2019 law created ten wilayas in the south; the decree of March 2021 gave them numbers 49 to 58. They bring together ${MOVED19} communes.`,
    movedFile: 'Download the 167 communes with their old and new codes (CSV)',
    hDev: 'Does your website or software still know 48 or 58 wilayas?', pDev: 'A customer in Aflou who cannot find their wilaya picks Laghouat, or leaves. This is what we check when we update an application.',
    dev: [
      ['The code is text', 'Store “01”, not 1. A code kept as a number loses its zero, then sorts badly and no longer matches the partner’s file.'],
      ['The list lives in the database', 'A list written into the code of three screens becomes three different lists. Keep one table, read by the website, the app and the back office.'],
      ['Convert by commune', 'Replacing “28” with “68” everywhere would be wrong: 24 communes stay in M’Sila. The commune in the address tells you whether the code changes.'],
      ['Old orders stay correct', 'An invoice from 2025 keeps the wilaya of 2025. Give each wilaya a start date and your yearly reports stay readable.'],
      ['The carrier has its own list', 'Ask whether it already accepts codes 59 to 69. If not, keep a table that matches your code to theirs.'],
      ['Search works for everyone', '“Medea”, “Médéa”, “المدية” and “26” must all lead to the same place, with or without accents.'],
      ['Start from the commune', 'Many customers know their commune better than its new code. Let them type it, and fill in the wilaya for them.'],
      ['One test before going live', 'Place an order in Aflou, in Bou Saâda and in Djelfa, from basket to shipping label, and read the printed code.'],
    ],
    sym: 'Symloop builds software, websites and iOS and Android apps for companies that work across the whole country, from Algiers and Sétif. You approve a written scope before we start, you see a demo every two weeks, and the code and the accounts are in your name.', cta: 'Talk about your website or software',
    method: 'Method', methodP: ['We read the texts in the official gazette (Journal officiel), in French and in Arabic, on joradp.dz. Numbers, names and seats come from the three decrees of 1984, 2021 and 2026. Communes come from the laws and ordinances.', `Communes were counted article by article. The ${TOTAL} wilayas add up to ${n4(COMMUNES, 'en')}, the total written in article 3 of the law. The maps of 1984, 1997 and 2019 also add up to ${n4(COMMUNES, 'en')}.`, 'The wilaya of origin is worked out from the lists: the communes of a new wilaya are the ones that no longer appear in the old one.'],
    limits: 'Limits', limitsP: ['The texts do not always spell a name the same way: El Megaier in 2019 and El M’Ghaier in 2021, Aïn Oussera in 1984 and Aïn Ouessara in 2026. We follow the most recent decree, with the usual accents.', 'The 2026 law sets 31 December 2026 as the last date for the gradual transfer of powers to the new wilayas. An administration, a bank or a carrier may therefore still work with 58 codes: ask for its list.', 'This page does not give postal codes or daïras; the list of the 1,541 communes has its own page, linked below. It is not legal advice: only the official gazette is authoritative.'],
    texts: 'The official texts (in French)', fix: 'Correct a row', fixP: 'A mistake, or a more recent text? Write to us with the reference in the official gazette.', faqT: 'Frequently asked questions',
    faq: [
      ['How many wilayas are there in Algeria?', `${TOTAL}, since law no. 26-06 of 4 April 2026, published in official gazette no. 25. There were 48 from 1984, then 58 with the 2019 law. The number of communes has not changed: ${n4(COMMUNES, 'en')}.`],
      ['What are the 11 new wilayas?', `${coded(NEW26, 'en')}.`],
      ['Which wilaya is number 59?', 'Aflou. Its twelve communes used to belong to Laghouat (03).'],
      ['Which wilayas are numbers 49 to 58?', `${coded(NEW19, 'en')}.`],
      ['Did the old codes change?', 'No. The decrees of 2021 and 2026 complete the 1984 list: they add numbers at the end and change none.'],
      ['Is Bou Saâda still part of M’Sila?', `No. Bou Saâda is wilaya 68, with ${BY['68'].communes} communes. M’Sila (28) keeps ${BY['28'].communes}.`],
      ['Which wilaya has the most communes?', `${MOST.fr} (${MOST.code}), with ${MOST.communes} communes. The smallest have ${MIN}: ${coded(LEAST, 'en')}.`],
      ['Where can I download the list of wilayas in Excel?', 'At the top of this page, in Excel, CSV and JSON. The Excel file has a second sheet with the 167 communes that changed wilaya in 2019 and 2026.'],
      ['Why does Excel show 1 instead of 01?', 'When it opens a CSV, Excel reads the code as a number and drops the zero. Take the Excel file on this page, where the code is stored as text, or import the CSV and choose “Text” for the first column.'],
      ['How do I update a website that only has 58 wilayas?', 'Add the eleven codes, convert addresses according to their commune, leave old orders as they are, then check your carrier’s list. The file of communes that moved gives the old and the new code.'],
    ],
    related: [['The 1,541 communes by wilaya', '/liste-communes-algerie-par-wilaya-excel-json/'], ['Delivery and payment APIs in Algeria', '/api-livraison-paiement-algerie/'], ['Delivering without a precise address (guide)', ADDRESS], ['Building an online shop with delivery by wilaya (guide)', SHOP], ['Parcel delivery companies', '/societes-livraison-colis-algerie/'], ['Software and apps: what Symloop builds', '/services/software-engineering/'], ['All our verified lists', '/tech-algerie/']], home: 'Home', colon: ': ',
  },
  ar: {
    seoTitle: 'قائمة ولايات الجزائر 69 بالترقيم (2026): Excel و JSON',
    seoDescription: `قائمة ولايات الجزائر الـ69 مع رقم كل ولاية واسمها بالعربية والفرنسية وعدد بلدياتها، مقروءة في الجريدة الرسمية. ملفات Excel و CSV و JSON للتحميل، و${MOVED26} بلديات غيّرت ولايتها في 2026.`,
    keywords: 'قائمة ولايات الجزائر, ولايات الجزائر 69, ترقيم ولايات الجزائر, الولايات الجديدة في الجزائر, رقم الولاية 59, ولايات الجزائر Excel, ولايات الجزائر JSON',
    title: 'قائمة ولايات الجزائر الـ69: الترقيم والأسماء بالعربية والفرنسية وملفات Excel و JSON',
    lead: `تضم الجزائر ${TOTAL} ولاية و${n4(COMMUNES, 'ar')} بلدية منذ القانون رقم 26-06 المؤرخ في 4 أبريل 2026. تحتفظ الولايات من 01 إلى 58 بأرقامها، وتحمل إحدى عشرة ولاية جديدة الأرقام من 59 إلى 69: ${coded(NEW26, 'ar')}.`,
    verified: 'تم التحقق في', by: 'قائمة منشورة من طرف Symloop', count: 'ولاية', communes: 'بلدية', download: 'تحميل القائمة', free: 'يمكنكم استعمال هذه الملفات في موقعكم أو برنامجكم.',
    search: 'ابحثوا عن رقم أو ولاية أو بلدية غيّرت ولايتها', ph: '68، أفلو، البيرين، Bou Saâda…', all: 'كل الولايات', old: '01 إلى 48', y19: '49 إلى 58', y26: '59 إلى 69', shown: (n) => (n ? `عدد الولايات المعروضة: ${n}` : 'لا توجد ولاية مطابقة. لا يعرف هذا البحث إلا البلديات التي غيّرت ولايتها في 2019 و2026.'),
    cols: ['الرقم', 'الولاية', 'بالفرنسية', 'البلديات'], from: (w) => `${w.since === 2026 ? 'جديدة في 2026' : 'أُنشئت في 2019'}، كانت تابعة لولاية ${BY[w.from].ar} (${w.from})`, hit: (c, w) => `${c}: كانت في ${BY[w.from].ar} (${w.from})، والآن ${w.code}`,
    seat: 'في المراسيم الثلاثة يحمل مقر الولاية اسم الولاية نفسه: مدينة أفلو لولاية أفلو، ومدينة الجزائر لولاية الجزائر. وهو مكتوب في عمود مستقل داخل الملفات.',
    h26: 'الولايات الإحدى عشرة الجديدة لسنة 2026 وبلدياتها', p26: `غيّرت ${MOVED26} بلديات ولايتها بموجب قانون 2026. فالعنوان الموجود في بوسعادة، مثلاً، ينتقل من الرقم 28 إلى الرقم 68.`,
    hM: 'الولايات العشر التي تنازلت عن بلديات في 2026', pM: 'تحتفظ برقمها واسمها، بعدد أقل من البلديات.', mCols: ['الولاية', 'قبل', 'اليوم', 'انتقلت البلديات إلى'],
    h19: 'الولايات العشر التي أُنشئت في 2019 وبلدياتها', p19: `أنشأ قانون 2019 عشر ولايات في الجنوب، ومنحها مرسوم مارس 2021 الأرقام من 49 إلى 58. وتضم ${MOVED19} بلدية.`,
    movedFile: 'تحميل البلديات الـ167 برقمها القديم ورقمها الجديد (CSV)',
    hDev: 'هل ما زال موقعكم أو برنامجكم يعرف 48 أو 58 ولاية فقط؟', pDev: 'زبون من أفلو لا يجد ولايته يختار الأغواط، أو يغادر. هذا ما نتحقق منه عندما نحدّث تطبيقاً.',
    dev: [
      ['الرقم نصّ وليس عدداً', 'اكتبوا «01» وليس 1. فالرقم المخزَّن كعدد يفقد الصفر، ثم يختل ترتيبه ولا يطابق ملف الشريك.'],
      ['القائمة في قاعدة البيانات', 'القائمة المكتوبة داخل شيفرة ثلاث شاشات تصبح ثلاث قوائم مختلفة. احتفظوا بجدول واحد يقرؤه الموقع والتطبيق ولوحة الإدارة.'],
      ['التحويل حسب البلدية', 'استبدال «28» بـ «68» في كل مكان خطأ: 24 بلدية تبقى في المسيلة. البلدية المكتوبة في العنوان هي التي تبيّن هل يتغير الرقم.'],
      ['الطلبات القديمة تبقى صحيحة', 'فاتورة من سنة 2025 تحتفظ بولاية سنة 2025. أضيفوا تاريخ بداية لكل ولاية، فتبقى تقاريركم السنوية مقروءة.'],
      ['لشركة التوصيل قائمتها', 'اسألوها هل تقبل الأرقام من 59 إلى 69. وإن لم تكن تقبلها بعد، فاحتفظوا بجدول يقابل رقمكم برقمها.'],
      ['البحث يفهم الجميع', 'يجب أن تؤدي «Medea» و«Médéa» و«المدية» و«26» إلى النتيجة نفسها، بحركات أو من دونها.'],
      ['ابدؤوا بالبلدية', 'يعرف كثير من الزبائن بلديتهم أكثر من رقمها الجديد. دعوهم يكتبونها، واملؤوا الولاية بدلاً منهم.'],
      ['تجربة قبل النشر', 'أنجزوا طلباً في أفلو وآخر في بوسعادة وثالثاً في الجلفة، من السلة إلى وصل التوصيل، واقرؤوا الرقم المطبوع.'],
    ],
    sym: 'تبني Symloop، من الجزائر العاصمة وسطيف، برامج ومواقع وتطبيقات iOS و Android لشركات تعمل في كل أنحاء البلاد. توافقون على نطاق عمل مكتوب قبل البدء، وتشاهدون عرضاً كل أسبوعين، وتكون الشيفرة والحسابات باسمكم.', cta: 'لنتحدث عن موقعكم أو برنامجكم',
    method: 'المنهج', methodP: ['قرأنا النصوص في الجريدة الرسمية، بالعربية والفرنسية، على موقع joradp.dz. الأرقام والأسماء والمقرات مأخوذة من مراسيم 1984 و2021 و2026، والبلديات من القوانين والأوامر.', `عددنا البلديات مادة بمادة. ومجموع بلديات الولايات الـ${TOTAL} هو ${n4(COMMUNES, 'ar')}، وهو العدد المكتوب في المادة 3 من القانون. ويعطي تقسيم 1984 و1997 و2019 المجموع نفسه.`, 'أما الولاية الأصلية فاستنتجناها من القوائم: بلديات الولاية الجديدة هي التي لم تعد واردة في الولاية القديمة.'],
    limits: 'الحدود', limitsP: ['لا تكتب النصوص الاسم دائماً بالطريقة نفسها: «آفلو» في قانون 2026 و«أفلو» في المرسوم، و«El Megaier» في 2019 و«El M’Ghaier» في 2021. نتبع أحدث مرسوم.', 'يحدد قانون 2026 تاريخ 31 ديسمبر 2026 كآخر أجل للتحويل التدريجي للصلاحيات إلى الولايات الجديدة. لذلك قد تعمل إدارة أو بنك أو شركة توصيل بـ58 رقماً حتى الآن: اطلبوا قائمتها.', 'لا تعطي هذه الصفحة الرموز البريدية ولا الدوائر، وللبلديات الـ1,541 صفحة خاصة بها، رابطها في الأسفل. وهي ليست استشارة قانونية: الجريدة الرسمية وحدها هي المرجع.'],
    texts: 'النصوص الرسمية (النسخة الفرنسية)', fix: 'تصحيح سطر', fixP: 'هل وجدتم خطأً أو نصاً أحدث؟ اكتبوا إلينا مع مرجع الجريدة الرسمية.', faqT: 'أسئلة متكررة',
    faq: [
      ['كم عدد ولايات الجزائر؟', `${TOTAL} ولاية، منذ القانون رقم 26-06 المؤرخ في 4 أبريل 2026، المنشور في الجريدة الرسمية رقم 25. كانت 48 منذ 1984، ثم 58 بموجب قانون 2019. ولم يتغير عدد البلديات: ${n4(COMMUNES, 'ar')}.`],
      ['ما هي الولايات الـ11 الجديدة؟', `${coded(NEW26, 'ar')}.`],
      ['ما هي الولاية رقم 59؟', 'أفلو. كانت بلدياتها الاثنتا عشرة تابعة لولاية الأغواط (03).'],
      ['ما هي الولايات من 49 إلى 58؟', `${coded(NEW19, 'ar')}.`],
      ['هل تغيّرت الأرقام القديمة؟', 'لا. مرسوما 2021 و2026 يتممان قائمة 1984: يضيفان أرقاماً في النهاية ولا يغيّران أي رقم.'],
      ['هل ما زالت بوسعادة تابعة للمسيلة؟', `لا. بوسعادة هي الولاية رقم 68، وتضم ${BY['68'].communes} بلدية. وتحتفظ المسيلة (28) بـ${BY['28'].communes} بلدية.`],
      ['ما هي الولاية التي تضم أكبر عدد من البلديات؟', `${MOST.ar} (${MOST.code})، وتضم ${MOST.communes} بلدية. أما الولايات التي تضم أقل عدد، أي بلديتين، فهي: ${coded(LEAST, 'ar')}.`],
      ['أين أجد قائمة ولايات الجزائر بصيغة Excel؟', 'في أعلى هذه الصفحة، بصيغ Excel و CSV و JSON. ويحتوي ملف Excel على ورقة ثانية فيها البلديات الـ167 التي غيّرت ولايتها في 2019 و2026.'],
      ['لماذا يعرض Excel الرقم 1 بدل 01؟', 'عند فتح ملف CSV يقرأ Excel الرقم كعدد ويحذف الصفر. استعملوا ملف Excel الموجود في هذه الصفحة، حيث الرقم مخزَّن كنص، أو استوردوا ملف CSV واختاروا «نص» للعمود الأول.'],
      ['كيف أحدّث موقعاً لا يعرف إلا 58 ولاية؟', 'أضيفوا الأرقام الإحدى عشر، وحوّلوا العناوين حسب بلديتها، واتركوا الطلبات القديمة كما هي، ثم راجعوا قائمة شركة التوصيل. ويعطي ملف البلديات المنقولة الرقم القديم والرقم الجديد.'],
    ],
    related: [['بلديات الجزائر الـ1,541 حسب الولاية', '/liste-communes-algerie-par-wilaya-excel-json/'], ['واجهات التوصيل والدفع في الجزائر', '/api-livraison-paiement-algerie/'], ['التوصيل من دون عنوان دقيق (دليل)', ADDRESS], ['إنشاء متجر إلكتروني مع التوصيل حسب الولاية (دليل)', SHOP], ['شركات توصيل الطرود', '/societes-livraison-colis-algerie/'], ['البرامج والتطبيقات: ما تبنيه Symloop', '/services/software-engineering/'], ['كل قوائمنا الموثقة', '/tech-algerie/']], home: 'الرئيسية', colon: ': ',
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
const FR = ({ children }) => <bdi dir="ltr" lang="fr">{children}</bdi>;
const AR = ({ children }) => <bdi dir="rtl" lang="ar" style={{ direction: 'rtl' }}>{children}</bdi>;

export default function Page({ locale }) {
  const L = ['fr', 'en', 'ar'].includes(locale) ? locale : 'fr';
  const t = T[L]; const rtl = L === 'ar';
  const [q, setQ] = useState(''); const [era, setEra] = useState('all');
  const base = `https://symloop.com${L === 'en' ? '' : `/${L}`}/${SLUG}/`;
  const rows = useMemo(() => {
    const f = fold(q); const code = /^\d{1,2}$/.test(f) ? f.padStart(2, '0') : null;
    return WILAYAS.filter((w) => era === 'all' || String(w.since) === era).map((w) => {
      if (!f) return { w, hits: [] };
      if (code) return w.code === code ? { w, hits: [] } : null;
      const own = [w.fr, w.ar, nm(w, 'en')].some((x) => fold(x).includes(f));
      const hits = f.length > 1 ? (MOVED[w.code] || []).filter((c) => c[0] !== w.fr && c.some((x) => fold(x).includes(f))).map((c) => (rtl ? c[1] : c[0])).slice(0, 3) : [];
      return own || hits.length ? { w, hits: own ? [] : hits } : null;
    }).filter(Boolean);
  }, [q, era, rtl]);
  const abs = (f) => `https://symloop.com${f}`;
  const structuredData = [
    { '@context': 'https://schema.org', '@type': 'Dataset', name: t.title, description: t.seoDescription, url: base, inLanguage: ['fr', 'ar'], dateModified: VERIFIED_ON, isAccessibleForFree: true, spatialCoverage: { '@type': 'Country', name: 'Algeria' }, creator: { '@type': 'Organization', name: 'Symloop', url: 'https://symloop.com/' }, isBasedOn: TEXTS.map(([f]) => JO + f), variableMeasured: t.cols, distribution: [...FILES, ['CSV', MOVED_FILE, 'text/csv']].map(([name, f, type]) => ({ '@type': 'DataDownload', name, encodingFormat: type, contentUrl: abs(f) })) },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: t.faq.map(([a, b]) => ({ '@type': 'Question', name: a, acceptedAnswer: { '@type': 'Answer', text: b } })) },
  ];
  const Born = ({ list }) => (<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,300px),1fr))', gap: '26px 40px', margin: '24px 0 0' }}>
    {list.map((w) => (<div key={w.code} id={`communes-${w.code}`} style={{ borderTop: '1px solid rgba(255,255,255,.18)', paddingTop: 14 }}>
      <h3 style={{ fontSize: 19, fontWeight: 500, margin: 0 }}><span style={S.num}>{w.code}</span> {nm(w, L)}</h3>
      <div style={S.small}>{t.from(w)}{rtl ? '، ' : ', '}{cw(MOVED[w.code].length, t, L)}</div>
      <p style={{ fontSize: 15.5, lineHeight: 1.65, color: 'rgba(255,255,255,.8)', margin: '8px 0 0' }}>{MOVED[w.code].map((c) => (rtl ? c[1] : c[0])).join(rtl ? '، ' : ', ')}.</p>
    </div>))}
  </div>);
  return (
    <>
      <SEO title={t.seoTitle} description={t.seoDescription} keywords={t.keywords} type="article" structuredData={structuredData} localBusiness={false} breadcrumbs={[{ name: t.home, url: 'https://symloop.com/' }, { name: t.title, url: base }]} />
      <main dir={rtl ? 'rtl' : 'ltr'} style={S.main}>
        <article style={S.wrap}>
          <h1 style={S.h1}>{t.title}</h1>
          <p style={S.lead}>{t.lead}</p>
          <div style={S.meta}><span>{t.verified} <time dateTime={VERIFIED_ON}>{DATE(L)}</time></span><span>{TOTAL} {t.count}</span><span>{n4(COMMUNES, L)} {t.communes}</span><span>{t.by}</span></div>

          <div style={{ margin: '28px 0 0' }}>
            <strong style={{ fontWeight: 500, fontSize: 17 }}>{t.download}</strong>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, margin: '12px 0 10px' }}>{FILES.map(([name, f]) => (<a key={f} href={f} download style={S.btn}>{name}</a>))}</div>
            <p style={{ ...S.small, fontSize: 14.5 }}>{t.free}</p>
          </div>

          <div style={{ margin: '40px 0 0' }}>
            <label htmlFor="wq" style={{ display: 'block', fontSize: 16, margin: '0 0 8px' }}>{t.search}</label>
            <input id="wq" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.ph} autoComplete="off" style={{ width: '100%', maxWidth: 520, minHeight: 50, padding: '0 16px', fontSize: 17, color: '#fff', background: '#0f0f0f', border: '1px solid rgba(255,255,255,.4)', borderRadius: 6 }} />
            <div role="group" aria-label={t.cols[1]} style={{ display: 'flex', flexWrap: 'wrap', gap: 8, margin: '14px 0 0' }}>
              {[['all', t.all], ['1984', t.old], ['2019', t.y19], ['2026', t.y26]].map(([k, label]) => (<button key={k} type="button" aria-pressed={era === k} onClick={() => setEra(k)} style={{ minHeight: 44, padding: '0 16px', borderRadius: 6, cursor: 'pointer', fontSize: 15, border: `1px solid ${era === k ? GOLD : 'rgba(255,255,255,.3)'}`, background: era === k ? GOLD : 'transparent', color: era === k ? '#000' : '#fff' }}>{label}</button>))}
            </div>
            <p role="status" style={{ ...S.small, fontSize: 14.5, margin: '12px 0 0' }}>{t.shown(rows.length)}</p>
          </div>

          <table id="wilayas" style={{ width: '100%', borderCollapse: 'collapse', margin: '10px 0 16px' }}>
            <thead><tr>{t.cols.map((c, i) => (<th key={c} scope="col" style={{ ...S.th, ...(i === 3 ? { textAlign: 'end' } : {}) }}>{c}</th>))}</tr></thead>
            <tbody>{rows.map(({ w, hits }) => (<tr key={w.code} id={`wilaya-${w.code}`}>
              <td style={{ ...S.td, ...S.num }}>{w.code}</td>
              <td style={S.td}><strong style={{ fontWeight: 500, color: '#fff' }}>{nm(w, L)}</strong>{w.from ? <div style={S.small}>{t.from(w)}</div> : null}{hits.map((c) => (<div key={c} style={{ ...S.small, color: GOLD }}>{t.hit(c, w)}</div>))}</td>
              <td style={S.td}>{rtl ? <FR>{w.fr}</FR> : <AR>{w.ar}</AR>}</td>
              <td style={{ ...S.td, textAlign: 'end', fontVariantNumeric: 'tabular-nums' }}>{w.communes}</td>
            </tr>))}</tbody>
          </table>
          <p style={S.p}>{t.seat}</p>

          <section id="nouvelles-wilayas-2026"><h2 style={S.h2}>{t.h26}</h2><p style={S.p}>{t.p26}</p><Born list={NEW26} />
            <p style={{ ...S.p, marginTop: 26 }}><a href={MOVED_FILE} download style={{ color: GOLD }}>{t.movedFile}</a></p></section>

          <section><h2 style={S.h2}>{t.hM}</h2><p style={S.p}>{t.pM}</p>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}><thead><tr>{t.mCols.map((c) => (<th key={c} scope="col" style={S.th}>{c}</th>))}</tr></thead>
              <tbody>{MOTHERS.map(({ w, born, before }) => (<tr key={w.code}><td style={S.td}><span style={S.num}>{w.code}</span> {nm(w, L)}</td><td style={S.td}>{before}</td><td style={S.td}>{w.communes}</td><td style={S.td}>{born.map((b) => `${b.code} ${nm(b, L)} (${b.communes})`).join(rtl ? '، ' : ', ')}</td></tr>))}</tbody></table></section>

          <section><h2 style={S.h2}>{t.h19}</h2><p style={S.p}>{t.p19}</p><Born list={NEW19} /></section>

          <section id="site-ou-logiciel"><h2 style={S.h2}>{t.hDev}</h2><p style={S.p}>{t.pDev}</p>
            <dl style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,360px),1fr))', gap: '22px 40px', margin: '22px 0 28px' }}>{t.dev.map(([a, b]) => (<div key={a}><dt style={{ fontSize: 17, fontWeight: 500, margin: '0 0 5px' }}>{a}</dt><dd style={{ margin: 0, fontSize: 15.5, lineHeight: 1.65, color: 'rgba(255,255,255,.78)' }}>{b}</dd></div>))}</dl>
            <p style={S.p}>{t.sym}</p><p style={{ margin: '20px 0 0' }}><Link href="/contact/" style={{ ...S.btn, background: GOLD, color: '#000' }}>{t.cta}</Link></p></section>

          <section><h2 style={S.h2}>{t.faqT}</h2>{t.faq.map(([a, b]) => (<div key={a} style={{ borderTop: '1px solid rgba(255,255,255,.12)', padding: '18px 0' }}><h3 style={{ fontSize: 18, fontWeight: 500, margin: '0 0 8px' }}>{a}</h3><p style={{ ...S.p, margin: 0 }}>{b}</p></div>))}</section>

          <section><h2 style={S.h2}>{t.method}</h2>{t.methodP.map((x) => (<p key={x} style={S.p}>{x}</p>))}</section>
          <section><h2 style={S.h2}>{t.limits}</h2>{t.limitsP.map((x) => (<p key={x} style={S.p}>{x}</p>))}</section>
          <section><h2 style={S.h2}>{t.texts}</h2><ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>{TEXTS.map(([f, label]) => (<li key={f} style={{ ...S.p, margin: '0 0 10px' }}><a href={JO + f} rel="noopener" target="_blank" style={{ color: '#fff', textDecorationColor: 'rgba(255,255,255,.4)', textUnderlineOffset: 3 }}>{label[L]}</a></li>))}</ul></section>
          <section><h2 style={S.h2}>{t.fix}</h2><p style={S.p}>{t.fixP} <a href="mailto:contact@symloop.com" style={{ color: '#fff' }}><bdi dir="ltr">contact@symloop.com</bdi></a></p></section>

          <p style={{ ...S.p, marginTop: 44, maxWidth: 'none' }}>{t.related.map(([label, href], i) => (<span key={href}>{i ? ' · ' : ''}<Link href={href} style={{ color: '#fff' }}>{label}</Link></span>))}</p>
        </article>
      </main>
    </>
  );
}

export async function getStaticProps({ locale }) {
  return { props: { locale: locale || 'fr', ...(await serverSideTranslations(locale || 'fr', ['common'])) } };
}
