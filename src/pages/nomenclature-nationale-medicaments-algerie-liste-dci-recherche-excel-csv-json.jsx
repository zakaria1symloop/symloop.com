// /nomenclature-nationale-medicaments-algerie-liste-dci-recherche-excel-csv-json/ — source page: Algeria's national medicines list as of 31 October 2026 (ministry's Excel file),
// a search over its four sheets (list loaded on demand), meaning of the columns, traps for software, Excel, CSV and JSON files. FR / EN / AR. Files made by script from the official one.
import { useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SEO from '../components/SEO';

const SLUG = 'nomenclature-nationale-medicaments-algerie-liste-dci-recherche-excel-csv-json';
const VERIFIED_ON = '2026-12-29';
const LOT = '/blog/le-lot-qui-expire-en-premier-est-au-fond-tracabilite-par-lot-application-algerie-2027-reception-fefo-quarantaine-rappel-ce-qu-on-construit/';
const FROID = '/blog/chaine-du-froid-algerie-2027-grossiste-pharma-agroalimentaire-sondes-alertes-preuve-de-livraison/';
const HOSP = '/blog/logiciel-hopital-clinique-algerie-2027-dossier-patient-admissions-bloc-facturation-des-sejours/';
const CAB = '/blog/logiciel-de-gestion-cabinet-medical-algerie-2027-agenda-salle-d-attente-dossier-patient-ordonnances-imprimees-recettes-du-jour-qui-voit-quoi/';
const F = '/data/nomenclature-medicaments-algerie';
const FILES = [['Excel', `${F}.xlsx`, 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'], ['CSV', `${F}.csv`, 'text/csv'], ['JSON', `${F}.json`, 'application/json']];
const U = {
  home: 'https://www.miph.gov.dz/fr/', page: 'https://www.miph.gov.dz/fr/nomenclature-nationale-des-produits-pharmaceutiques/', guide: 'https://www.miph.gov.dz/fr/wp-content/uploads/2026/02/NOMENCLATURE.pdf',
  xlsx: 'https://www.miph.gov.dz/fr/wp-content/uploads/2026/11/clean_NOMENCLATURE-VERSION-OCTOBRE-SUS-TEMP2026f-1.xlsx', rec: 'https://www.miph.gov.dz/fr/wp-content/uploads/2026/03/receuil-fr-f.pdf', anpp: 'https://anpp.dz/fr/',
};
const KINDS = ['r', 's', 'n', 'w'];
const norm = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[µμ]g/gi, 'ug').toLowerCase();
const words = (s) => norm(s).split(/[^\p{L}\p{N},.]+/u).filter(Boolean);
// row: sheet, number, INN, brand, form, dosage, pack, list, supply (H, O), holder, country, type, origin, date
const index = (rows) => rows.map((r) => ({ r, hay: ` ${words(`${r[2]} ${r[3]} ${r[4]} ${r[5]} ${r[9]}`).join(' ')}`, num: ` ${r[1].toLowerCase()}` }));
const search = (ix, raw, kind) => {
  const s = raw.trim(); if (s.length < 2) return null;
  const code = /^\d{1,3}\s*(\/|\s[a-z](\s|$))/i.test(s) ? s.toLowerCase().replace(/\s*\/\s*/g, '/').replace(/\s+/g, ' ') : null;
  const q = words(s); if (!code && !q.length) return null;
  const ok = code ? (x) => x.num.includes(` ${code}`) || x.num.includes(`/${code}`) : (x) => q.every((w) => x.hay.includes(` ${w}`));
  return ix.filter((x) => (!kind || x.r[0] === kind) && ok(x)).map((x) => x.r);
};
const JS = `// "352/01 A 003/06/22" -> { prefix, dciCode, firstYear, lastYear }
function readRegistration(text) {
  const s = text.trim().replace(/\\s+/g, ' ');
  const m = /^(\\d{3})\\/(\\d{2} [A-Z] \\d{3})\\/(\\d{2})(?:\\/(\\d{2}))?$/.exec(s);
  if (!m) return null;
  return { prefix: m[1], dciCode: m[2], firstYear: m[3], lastYear: m[4] || m[3] };
}`;
const DATE = { fr: '29 décembre 2026', en: '29 December 2026', ar: '29 ديسمبر 2026' };

const T = {
  fr: {
    seoTitle: 'Nomenclature des médicaments Algérie 2026 : liste et Excel',
    seoDescription: 'Nomenclature des médicaments en Algérie au 31 octobre 2026 : 5 397 produits enregistrés, recherche par nom, DCI ou numéro, sens des colonnes, fichiers Excel, CSV et JSON.',
    keywords: 'nomenclature des médicaments algérie, nomenclature des médicaments algérie 2026, nomenclature nationale des médicaments algérie, liste des médicaments algérie, nomenclature médicaments algérie excel, DCI algérie, قائمة الأدوية في الجزائر, دليل الأدوية الجزائر',
    title: 'Nomenclature des médicaments en Algérie : 5 397 produits enregistrés, recherche et fichier Excel',
    lead: 'La nomenclature nationale des médicaments est la liste des produits enregistrés en Algérie, publiée par le ministère de l’Industrie pharmaceutique. Sa version la plus récente, arrêtée au 31 octobre 2026, compte 5 397 lignes. Cherchez un nom, une DCI ou un numéro, ou prenez le fichier.',
    verified: 'Vérifié le', by: 'Page publiée par Symloop', nb: 'Version du 31 octobre 2026',
    search: 'Nom de marque, DCI, laboratoire ou numéro d’enregistrement', try: ['paracétamol', 'amoxicilline 500', '01 A 003'], sheet: 'Où chercher', all: 'Les quatre feuilles du fichier',
    kinds: { r: 'Enregistré', s: 'Suspension temporaire', n: 'Non renouvelé', w: 'Retiré' }, kindsL: { r: 'Produits enregistrés', s: 'Suspensions temporaires', n: 'Non renouvelés', w: 'Retraits' },
    start: 'Écrivez au moins deux caractères. Le fichier a 9 653 lignes dans quatre feuilles.', loading: 'Chargement de la liste…', fail: 'La liste n’a pas pu être chargée. Vérifiez la connexion et recommencez.',
    count: (n) => (n === 0 ? 'Aucune ligne ne correspond. Essayez la DCI ou une partie du nom : le fichier abrège souvent.' : n === 1 ? '1 ligne.' : `${n.toLocaleString('fr-FR')} lignes.`), more: 'Voir plus de lignes',
    health: 'Cette page aide à retrouver une ligne du fichier. Elle ne sert pas à choisir, remplacer ou arrêter un traitement : demandez à un médecin ou à un pharmacien.',
    local: 'La liste (environ 300 Ko) se charge quand vous cherchez. Votre recherche reste dans le navigateur.',
    li: { I: 'Liste I', II: 'Liste II', S: 'Stupéfiant' }, ho: { H: 'hôpital', O: 'officine', HO: 'hôpital et officine' }, ty: { GE: 'générique', RE: 'référence', BIO: 'BIO' }, st: { F: 'fabrication locale', I: 'importé' }, dec: 'décision du', asis: 'écrit ainsi dans le fichier',
    download: 'Télécharger la liste nettoyée', free: 'Les quatre feuilles réunies, espaces et dates remis en ordre, dosages laissés tels quels. Citez le ministère comme source.', off: 'Fichier officiel du ministère (Excel)',
    hVer: 'Quelle est la dernière version ?', pVer: [
      ['Celle du 31 octobre 2026. Attention : le 29 décembre 2026, la ', ['page de la nomenclature', U.page], ' s’arrête encore à la version d’août. Le lien vers celle d’octobre est sur la ', ['page d’accueil du ministère', U.home], '.'],
      ['La ', ['ligne directrice du ministère', U.guide], ' prévoit une publication la première semaine de chaque mois. En 2026, la page en propose une tous les deux mois.'],
    ],
    cVer: ['État au', 'Enregistrés', 'Non renouvelés', 'Retraits'], ver: [['31 octobre 2026', 5397, 1490, 2679], ['31 août 2026', 5425, 1491, 2679], ['Juin 2026', 5381, 1495, 2679], ['Avril 2026', 5337, 1495, 2679], ['Février 2026', 5298, 1498, 2679], ['31 décembre 2025', 5265, 1503, 2680]],
    pVer2: 'Entre août et octobre, 27 numéros sont arrivés et 55 sont partis. Les 55 sont tous dans une feuille nouvelle, « Suspension temporaire », qui a 87 lignes. Le fichier n’en donne ni la raison ni la date.',
    hNum: 'Que contient la nomenclature ?', pNum: 'Une ligne n’est pas un médicament différent : le paracétamol seul a 90 lignes, une par marque, dosage ou forme. Voici les 5 397 lignes de la feuille principale.',
    num: [['Lignes', 5397], ['Noms de marque différents', 3828], ['Génériques (GE)', 4344], ['Produits de référence (RE)', 949], ['Fabrication locale (F)', 4035], ['Importation (I)', 1362], ['Liste I', 3954], ['Liste II', 616], ['Stupéfiants', 19], ['Case « liste » vide', 808], ['Délivrance à l’hôpital seulement', 970]],
    pNum2: '58 lignes portent le type BIO et 46 n’en ont pas. L’origine n’est pas le pays du laboratoire : 215 lignes de fabrication locale appartiennent à un détenteur étranger, et 59 lignes importées à un détenteur algérien.',
    hCol: 'Le sens des colonnes', pCol: [['Le fichier n’a pas de légende. La ', ['ligne directrice', U.guide], ', appliquée depuis le 5 février 2026, dit ce que la nomenclature doit contenir. Nous l’avons rapprochée des colonnes.']],
    cCol: ['Colonne', 'Ce qu’elle dit'], col: [
      ['N° ENREGISTREMENT', 'Le code de la décision d’enregistrement.'], ['CODE', 'Le code DCI : une substance, un dosage et une forme.'], ['LISTE', 'Liste I, Liste II, stupéfiant, ou vide quand le produit n’est pas listé.'],
      ['P1 et P2', 'HOP et OFF : délivrance à l’hôpital, en officine, ou les deux.'], ['TYPE', 'RE pour le produit de référence, GE pour le générique. La ligne directrice n’explique pas BIO.'], ['STATUT', 'F pour la fabrication locale, I pour l’importation.'],
      ['Dates initiale et finale', 'La première décision, puis la plus récente.'], ['DURÉE DE STABILITÉ', 'La durée de conservation, en mois. 598 cases sont vides.'],
    ],
    hNo: 'Lire un numéro d’enregistrement', pNo: ['Prenons 352/01 A 003/06/22. Au milieu, 01 A 003 est le code DCI. À la fin, 06 et 22 sont des années : la première décision et le renouvellement. Un numéro sans renouvellement n’a qu’une année.', 'Les trois premiers chiffres suivent en général le détenteur : sur 405 préfixes, 285 n’ont qu’un seul nom de laboratoire. Tous les numéros de la feuille principale ont cette forme : 3 104 avec une année, 2 293 avec deux.', 'Cette lecture vient du fichier. Un arrêté du 3 octobre 2021 fixe la codification, mais nous n’avons pas trouvé son texte.'],
    hVal: 'Une décision de plus de cinq ans est-elle expirée ?', pVal: [
      ['Le fichier ne permet pas de le dire. Une décision est valable cinq ans et peut être renouvelée (', ['décret 20-325', U.rec], ', articles 41 et 42). Or 2 333 lignes ont une date finale antérieure au 31 octobre 2021, et elles restent dans la feuille des produits enregistrés.'],
      ['N’affichez donc pas « expiré » à partir d’un calcul. La question se pose à l’', ['Agence nationale des produits pharmaceutiques', U.anpp], '.'],
    ],
    hBar: 'Et le code-barres ?', pBar: [
      ['La nomenclature n’en contient pas. Un logiciel qui scanne une boîte a donc besoin de sa propre table, qui relie chaque code à une ligne du fichier.'],
      ['Pour les médicaments importés, un arrêté du 12 octobre 2025 (', ['recueil du ministère', U.rec], ', pages 241 à 246) demande un code Data Matrix sur la boîte. Il vise les médicaments remboursables et ceux soumis à prescription, deux ans après la publication de l’arrêté. Pour la fabrication locale, nous n’avons pas trouvé de règle équivalente dans ce recueil.'],
    ],
    cBar: ['Identifiant', 'Contenu demandé'], bar: [['01', 'GTIN, le numéro international du produit', 'https://ref.gs1.org/ai/01'], ['21', 'Numéro de série', 'https://ref.gs1.org/ai/21'], ['10', 'Numéro de lot', 'https://ref.gs1.org/ai/10'], ['17', 'Date de péremption, année, mois, jour', 'https://ref.gs1.org/ai/17']],
    pBar2: 'C’est une bonne nouvelle pour un logiciel : un seul scan donne le produit, le lot et la date. Prévoyez ces trois champs dès maintenant.',
    hDev: 'Importer ce fichier dans un logiciel', pDev: 'Pharmacie, grossiste, clinique, livraison : voici ce que nous avons trouvé dans la version d’octobre, et ce que nous prévoyons.',
    dev: [
      ['Le numéro n’est pas unique', '6 numéros couvrent 14 lignes, avec des goûts, des tubes ou des marques différents. Donnez à chaque ligne votre propre identifiant.'],
      ['Des dosages devenus des nombres', '79 dosages sont des nombres dans Excel : 27 s’affichent en pourcentage, 52 en décimales comme 0,02. Un import brut lit 0,02 même là où l’écran montre 2 %. Gardez le texte affiché et faites vérifier par un pharmacien.'],
      ['Deux écritures du microgramme', 'µG et UG se côtoient. La recherche doit accepter les deux, et le programme ne doit jamais convertir une dose seul.'],
      ['Des espaces partout', '920 lignes ont au moins un espace en trop, et « Liste I » est écrit de quatre façons. Nettoyez avant de comparer.'],
      ['Des noms à regrouper', 'Les Pays-Bas ont trois écritures. Un même laboratoire en a parfois deux. Regroupez dans une table à part, sans toucher à l’original.'],
      ['Deux codes qui se contredisent', 'Sur 13 lignes, le code DCI du numéro n’est pas celui de la colonne. Signalez-le, ne choisissez pas.'],
      ['Des dates impossibles', 'On trouve « 27/09/206 » et « 00/00/2019 », et 17 lignes sans date finale. Acceptez une date vide.'],
      ['Une ligne décalée', 'Dans la feuille des suspensions, la ligne 33 est décalée d’une colonne. Vérifiez le type de chaque case avant d’importer.'],
      ['Ne rien effacer', 'Un produit retiré reste dans vos ventes et vos ordonnances passées. Changez son statut, avec la version du fichier.'],
      ['Montrer les écarts', 'À chaque version, présentez les arrivées, les départs et les changements à une personne, avant de les appliquer.'],
    ],
    js: 'Lire un numéro d’enregistrement en JavaScript', jsP: 'La fonction reconnaît les 5 397 numéros de la feuille principale. Les années ont deux chiffres : prenez la date dans la colonne, car la première année diffère sur 177 lignes.',
    sym: 'Symloop construit des logiciels sur mesure, des plateformes web, des applications iOS et Android et des systèmes d’IA, depuis Alger et Sétif. Vous validez un périmètre écrit avant le départ, vous voyez une démonstration toutes les deux semaines, et le code comme les comptes sont à votre nom.', cta: 'Parler de votre projet',
    faqT: 'Questions fréquentes',
    faq: [
      ['Où télécharger la nomenclature des médicaments en Excel ?', 'Sur le site du ministère de l’Industrie pharmaceutique, qui publie le fichier officiel. Cette page en propose une copie nettoyée, en Excel, CSV et JSON, à l’état du 31 octobre 2026.'],
      ['Combien de médicaments sont enregistrés en Algérie ?', '5 397 lignes au 31 octobre 2026. Cela fait 3 828 noms de marque, car un même médicament a une ligne par dosage, par forme ou par présentation.'],
      ['Que veulent dire GE, RE, F et I ?', 'GE est un générique et RE un produit de référence. F indique une fabrication locale et I une importation.'],
      ['Que veulent dire Liste I et Liste II ?', 'La loi relative à la santé y classe des substances qui présentent des risques. Une case vide ne veut pas dire que le produit se prend sans avis : demandez à un pharmacien.'],
      ['Le fichier donne-t-il les prix, le remboursement ou les ruptures ?', 'Non. Ses 19 colonnes décrivent l’enregistrement. Il ne contient ni prix, ni remboursement, ni stock, ni code-barres, ni notice.'],
      ['Un médicament n’est pas dans la liste, que faire ?', 'Cherchez sa DCI, puis regardez les feuilles des suspensions, des non renouvelés et des retraits. S’il n’y est pas, demandez à un pharmacien ou à l’Agence nationale des produits pharmaceutiques.'],
      ['Peut-on utiliser cette liste dans un logiciel de pharmacie ?', 'Oui, comme point de départ. Il faut y ajouter les codes-barres, prévoir la mise à jour à chaque version et faire valider les données par un pharmacien.'],
    ],
    method: 'Méthode', methodP: [
      ['Nous avons lu le ', ['fichier Excel du ministère', U.xlsx], ' le 29 décembre 2026 et compté chaque ligne de ses quatre feuilles. Nous l’avons comparé aux versions de décembre 2025, février, avril, juin et août 2026.'],
      ['Nous avons retiré les espaces en trop, unifié l’écriture de la liste et mis les dates au même format. Les noms, les formes et les dosages sont ceux du ministère. Les pourcentages sont écrits comme Excel les affiche.'],
      ['Le titre de la feuille « Non renouvelés » annonce 1 491 décisions : elle a 1 490 lignes remplies, car le numéro 423 manque. Nous donnons les lignes remplies.'],
    ],
    limits: 'Limites', limitsP: [['Cette page n’est pas un document officiel : en cas de différence, le fichier du ministère fait foi. Elle ne dit pas si un produit est disponible.'], ['Une même décision peut figurer dans deux feuilles. C’est le cas de 29 suspensions, présentes aussi parmi les non renouvelés.'], ['Nous n’avons corrigé aucun dosage, même quand il paraît surprenant. Les établissements pharmaceutiques peuvent signaler une erreur au ministère par le formulaire de ', ['sa page de la nomenclature', U.page], '.']],
    fix: 'Signaler une erreur sur cette page', fixP: 'Une nouvelle version est parue, ou une ligne est mal recopiée ? Écrivez-nous.',
    related: [['Logiciels de pharmacie en Algérie', '/logiciels-pharmacie-algerie/'], ['Traçabilité par lot et dates de péremption (guide)', LOT], ['Chaîne du froid chez un grossiste (guide)', FROID], ['Logiciel pour hôpital ou clinique (guide)', HOSP], ['Logiciel de cabinet médical (guide)', CAB], ['Applications de santé en Algérie', '/applications-medicales-algerie/'], ['Logiciels et applications : ce que Symloop construit', '/services/software-engineering/'], ['Toutes nos listes vérifiées', '/tech-algerie/']], home: 'Accueil',
  },
  en: {
    seoTitle: 'Algeria medicines list 2026: search and Excel file',
    seoDescription: 'Algeria’s national medicines list as of 31 October 2026: 5,397 registered products, search by brand, INN or registration number, what each column means, Excel, CSV and JSON.',
    keywords: 'algeria medicines list, algeria national drug list, registered medicines algeria, algeria drug nomenclature excel, algeria pharmaceutical products registration number, nomenclature des médicaments algérie',
    title: 'Medicines registered in Algeria: the national list of 5,397 products, with search and Excel file',
    lead: 'The national nomenclature is the list of medicines registered in Algeria, published by the Ministry of Pharmaceutical Industry. Its latest version, dated 31 October 2026, has 5,397 rows. Search for a brand, an international name (INN) or a number, or take the file.',
    verified: 'Verified on', by: 'Page published by Symloop', nb: 'Version of 31 October 2026',
    search: 'Brand name, INN, laboratory or registration number', try: ['paracetamol', 'amoxicilline 500', '01 A 003'], sheet: 'Where to search', all: 'All four sheets of the file',
    kinds: { r: 'Registered', s: 'Temporarily suspended', n: 'Not renewed', w: 'Withdrawn' }, kindsL: { r: 'Registered products', s: 'Temporary suspensions', n: 'Not renewed', w: 'Withdrawals' },
    start: 'Type at least two characters. The file has 9,653 rows in four sheets, written in French.', loading: 'Loading the list…', fail: 'The list could not be loaded. Check your connection and try again.',
    count: (n) => (n === 0 ? 'No row matches. Names are in French and often shortened: try part of the name.' : n === 1 ? '1 row.' : `${n.toLocaleString('en-GB')} rows.`), more: 'Show more rows',
    health: 'This page helps you find a row in the file. It is not for choosing, replacing or stopping a treatment: ask a doctor or a pharmacist.',
    local: 'The list (about 300 KB) loads when you search. Your search stays in your browser.',
    li: { I: 'List I', II: 'List II', S: 'Narcotic' }, ho: { H: 'hospital', O: 'pharmacy', HO: 'hospital and pharmacy' }, ty: { GE: 'generic', RE: 'reference product', BIO: 'BIO' }, st: { F: 'made locally', I: 'imported' }, dec: 'decision of', asis: 'written this way in the file',
    download: 'Download the cleaned list', free: 'All four sheets together, with spaces and dates tidied and dosages left as they are. Cite the ministry as the source.', off: 'The ministry’s official file (Excel)',
    hVer: 'Which version is the latest?', pVer: [
      ['The one dated 31 October 2026. Take care: on 29 December 2026 the ', ['ministry’s nomenclature page', U.page], ' still stops at the August version. The link to the October one is on the ', ['ministry’s home page', U.home], '.'],
      ['The ', ['ministry’s guideline', U.guide], ' plans a release in the first week of every month. In 2026 the page offers one every two months.'],
    ],
    cVer: ['As of', 'Registered', 'Not renewed', 'Withdrawn'], ver: [['31 October 2026', 5397, 1490, 2679], ['31 August 2026', 5425, 1491, 2679], ['June 2026', 5381, 1495, 2679], ['April 2026', 5337, 1495, 2679], ['February 2026', 5298, 1498, 2679], ['31 December 2025', 5265, 1503, 2680]],
    pVer2: 'Between August and October, 27 numbers arrived and 55 left. All 55 are now in a new sheet, “Suspension temporaire” (temporary suspension), which has 87 rows. The file gives neither the reason nor the date.',
    hNum: 'What does the list contain?', pNum: 'A row is not a different medicine: paracetamol alone has 90 rows, one for each brand, strength or form. These are the 5,397 rows of the main sheet.',
    num: [['Rows', 5397], ['Different brand names', 3828], ['Generics (GE)', 4344], ['Reference products (RE)', 949], ['Made locally (F)', 4035], ['Imported (I)', 1362], ['List I', 3954], ['List II', 616], ['Narcotics', 19], ['Empty “list” cell', 808], ['Hospital supply only', 970]],
    pNum2: '58 rows carry the type BIO and 46 have none. Origin is not the laboratory’s country: 215 locally made rows belong to a foreign holder, and 59 imported rows to an Algerian one.',
    hCol: 'What the columns mean', pCol: [['The file has no key. The ', ['ministry’s guideline', U.guide], ', in force since 5 February 2026, says what the nomenclature must contain. We matched it with the columns.']],
    cCol: ['Column', 'What it tells you'], col: [
      ['N° ENREGISTREMENT', 'The code of the registration decision.'], ['CODE', 'The INN code: one substance, one strength and one form.'], ['LISTE', 'List I, List II, narcotic (stupéfiant), or empty when the product is not listed.'],
      ['P1 and P2', 'HOP and OFF: supplied in hospitals, in pharmacies (officines), or both.'], ['TYPE', 'RE for the reference product, GE for a generic. The guideline does not explain BIO.'], ['STATUT', 'F for local manufacture, I for import.'],
      ['Initial and final dates', 'The first decision, then the most recent one.'], ['DUREE DE STABILITE', 'The shelf life, in months. 598 cells are empty.'],
    ],
    hNo: 'Reading a registration number', pNo: ['Take 352/01 A 003/06/22. In the middle, 01 A 003 is the INN code. At the end, 06 and 22 are years: the first decision and the renewal. A number that was never renewed has only one year.', 'The first three digits usually follow the holder: of 405 prefixes, 285 have a single laboratory name. Every number in the main sheet has this shape: 3,104 with one year, 2,293 with two.', 'This reading comes from the file. An order of 3 October 2021 sets the coding rules, but we did not find its text.'],
    hVal: 'Has a decision older than five years expired?', pVal: [
      ['The file cannot tell you. A decision is valid for five years and can be renewed (', ['decree 20-325', U.rec], ', articles 41 and 42, in French). Yet 2,333 rows have a final date earlier than 31 October 2021, and they are still in the sheet of registered products.'],
      ['So do not display “expired” from a calculation. The body to ask is the ', ['national agency for pharmaceutical products', U.anpp], '.'],
    ],
    hBar: 'What about the barcode?', pBar: [
      ['The nomenclature does not contain any. Software that scans a box therefore needs its own table, linking each code to a row of the file.'],
      ['For imported medicines, an order of 12 October 2025 (', ['ministry’s compendium', U.rec], ', pages 241 to 246, in French) requires a Data Matrix code on the box. It covers reimbursable medicines and those that need a prescription, two years after the order was published. For local manufacture, we found no equivalent rule in that compendium.'],
    ],
    cBar: ['Identifier', 'Required content'], bar: [['01', 'GTIN, the international product number', 'https://ref.gs1.org/ai/01'], ['21', 'Serial number', 'https://ref.gs1.org/ai/21'], ['10', 'Batch number', 'https://ref.gs1.org/ai/10'], ['17', 'Expiry date: year, month, day', 'https://ref.gs1.org/ai/17']],
    pBar2: 'This is good news for software: one scan gives the product, the batch and the date. Plan those three fields now.',
    hDev: 'Importing this file into software', pDev: 'Pharmacy, wholesaler, clinic, delivery: here is what we found in the October version, and what we plan for.',
    dev: [
      ['The number is not unique', '6 numbers cover 14 rows, with different flavours, tubes or brands. Give each row an identifier of your own.'],
      ['Strengths that became numbers', '79 strengths are stored as numbers in Excel: 27 are displayed as percentages, 52 as decimals such as 0.02. A raw import reads 0.02 even where the screen shows 2%. Keep the displayed text and have a pharmacist check it.'],
      ['Two spellings of the microgram', 'µG and UG sit side by side. Search must accept both, and the program must never convert a dose on its own.'],
      ['Spaces everywhere', '920 rows have at least one extra space, and “Liste I” is written in four ways. Clean before comparing.'],
      ['Names to group', 'The Netherlands has three spellings. One laboratory may have two. Group them in a separate table and leave the original alone.'],
      ['Two codes that disagree', 'On 13 rows, the INN code inside the number is not the one in the column. Flag it, do not choose.'],
      ['Impossible dates', 'You will find “27/09/206” and “00/00/2019”, and 17 rows with no final date. Accept an empty date.'],
      ['One shifted row', 'In the suspension sheet, row 33 is shifted by one column. Check the type of every cell before importing.'],
      ['Delete nothing', 'A withdrawn product stays in your past sales and prescriptions. Change its status, with the version of the file.'],
      ['Show the differences', 'With every version, show arrivals, departures and changes to a person before applying them.'],
    ],
    js: 'Reading a registration number in JavaScript', jsP: 'The function recognises all 5,397 numbers in the main sheet. Years have two digits: take the date from the column, because the first year differs on 177 rows.',
    sym: 'Symloop builds custom software, web platforms, iOS and Android apps and AI systems, from Algiers and Sétif. You approve a written scope before we start, you see a demo every two weeks, and the code and accounts are in your name.', cta: 'Talk about your project',
    faqT: 'Frequently asked questions',
    faq: [
      ['Where can I download Algeria’s medicines list in Excel?', 'From the website of the Ministry of Pharmaceutical Industry, which publishes the official file. This page offers a cleaned copy in Excel, CSV and JSON, as of 31 October 2026.'],
      ['How many medicines are registered in Algeria?', '5,397 rows as of 31 October 2026. That is 3,828 brand names, because one medicine has a row for each strength, form or pack.'],
      ['What do GE, RE, F and I mean?', 'GE is a generic and RE a reference product. F means made locally and I means imported.'],
      ['What are List I and List II?', 'Algeria’s health law uses them for substances that carry risks. An empty cell does not mean the product can be taken without advice: ask a pharmacist.'],
      ['Does the file give prices, reimbursement or shortages?', 'No. Its 19 columns describe the registration. It contains no price, reimbursement, stock, barcode or leaflet.'],
      ['A medicine is not in the list. What should I do?', 'Search for its INN, then look at the sheets for suspended, non-renewed and withdrawn products. If it is in none of them, ask a pharmacist or the national agency for pharmaceutical products.'],
      ['Can this list be used in pharmacy software?', 'Yes, as a starting point. You need to add barcodes, plan an update for every version and have a pharmacist validate the data.'],
    ],
    method: 'Method', methodP: [
      ['We read the ', ['ministry’s Excel file', U.xlsx], ' on 29 December 2026 and counted every row of its four sheets. We compared it with the versions of December 2025 and February, April, June and August 2026.'],
      ['We removed extra spaces, unified how the list is written and put dates in one format. Names, forms and strengths are the ministry’s. Percentages are written as Excel displays them.'],
      ['The title of the “Non Renouvelés” sheet announces 1,491 decisions: it has 1,490 filled rows, because number 423 is missing. We give the filled rows.'],
    ],
    limits: 'Limits', limitsP: [['This page is not an official document: if there is a difference, the ministry’s file prevails. It does not say whether a product is available.'], ['The same decision can appear in two sheets. That is the case for 29 suspended products, which are also among the non-renewed ones.'], ['We corrected no strength, even when it looks surprising. Pharmaceutical companies can report an error to the ministry through the form linked on ', ['its nomenclature page', U.page], '.']],
    fix: 'Report an error on this page', fixP: 'Has a new version come out, or is a row copied wrongly? Write to us.',
    related: [['Pharmacy software in Algeria', '/logiciels-pharmacie-algerie/'], ['Batch traceability and expiry dates (guide)', LOT], ['Cold chain at a wholesaler (guide)', FROID], ['Hospital and clinic software (guide)', HOSP], ['Medical practice software (guide)', CAB], ['Health apps in Algeria', '/applications-medicales-algerie/'], ['Software and apps: what Symloop builds', '/services/software-engineering/'], ['All our verified lists', '/tech-algerie/']], home: 'Home',
  },
  ar: {
    seoTitle: 'قائمة الأدوية في الجزائر 2026: بحث وملف Excel',
    seoDescription: 'قائمة الأدوية المسجّلة في الجزائر إلى غاية 31 أكتوبر 2026: 5397 سطراً، وبحث بالاسم التجاري أو التسمية الدولية أو رقم التسجيل، ومعنى الأعمدة، وملفات Excel وCSV وJSON.',
    keywords: 'قائمة الأدوية في الجزائر, دليل الأدوية في الجزائر, دليل الأدوية الجزائرية, المدونة الوطنية للمواد الصيدلانية, الأدوية المسجلة في الجزائر, nomenclature des médicaments algérie',
    title: 'قائمة الأدوية في الجزائر: 5397 منتجاً مسجّلاً، مع البحث وملف Excel',
    lead: 'المدونة الوطنية هي قائمة الأدوية المسجّلة في الجزائر، وتنشرها وزارة الصناعة الصيدلانية. أحدث نسخة منها موقوفة إلى غاية 31 أكتوبر 2026، وفيها 5397 سطراً. ابحث عن اسم تجاري أو تسمية دولية أو رقم، أو حمّل الملف.',
    verified: 'تم التحقق في', by: 'صفحة نشرتها Symloop', nb: 'نسخة 31 أكتوبر 2026',
    search: 'الاسم التجاري أو التسمية الدولية أو المخبر أو رقم التسجيل، بالحروف اللاتينية', try: ['paracetamol', 'amoxicilline 500', '01 A 003'], sheet: 'أين نبحث', all: 'أوراق الملف الأربع',
    kinds: { r: 'مسجّل', s: 'توقيف مؤقت', n: 'لم يُجدَّد', w: 'مسحوب' }, kindsL: { r: 'المنتجات المسجّلة', s: 'التوقيف المؤقت', n: 'غير المجدَّدة', w: 'المسحوبة' },
    start: 'اكتب حرفين على الأقل. في الملف 9653 سطراً موزّعة على أربع أوراق، وهو مكتوب بالفرنسية.', loading: 'جارٍ تحميل القائمة…', fail: 'تعذّر تحميل القائمة. تحقق من الاتصال وأعد المحاولة.',
    count: (n) => (n === 0 ? 'لا يوجد سطر مطابق. الأسماء بالحروف اللاتينية وكثيراً ما تكون مختصرة: جرّب جزءاً من الاسم.' : n === 1 ? 'سطر واحد.' : `عدد الأسطر: ${n}.`), more: 'عرض أسطر أخرى',
    health: 'تساعدك هذه الصفحة على إيجاد سطر في الملف، ولا تصلح لاختيار علاج أو استبداله أو إيقافه: اسأل طبيباً أو صيدلياً.',
    local: 'تُحمَّل القائمة (نحو 300 كيلوبايت) حين تبدأ البحث، ويبقى بحثك داخل المتصفح.',
    li: { I: 'القائمة الأولى', II: 'القائمة الثانية', S: 'مخدّر' }, ho: { H: 'المستشفى', O: 'الصيدلية', HO: 'المستشفى والصيدلية' }, ty: { GE: 'جنيس', RE: 'منتج مرجعي', BIO: 'BIO' }, st: { F: 'صنع محلي', I: 'مستورد' }, dec: 'مقرر بتاريخ', asis: 'هكذا كُتبت في الملف',
    download: 'تحميل القائمة المنظَّفة', free: 'الأوراق الأربع معاً، مع ترتيب المسافات والتواريخ وترك الجرعات كما هي. اذكر الوزارة مصدراً.', off: 'ملف الوزارة الرسمي (Excel)',
    hVer: 'ما أحدث نسخة؟', pVer: [
      ['نسخة 31 أكتوبر 2026. لكن انتبه: في 29 ديسمبر 2026 ما زالت ', ['صفحة المدونة', U.page], ' تتوقف عند نسخة أوت. ورابط نسخة أكتوبر موجود في ', ['الصفحة الرئيسية للوزارة', U.home], '.'],
      ['وينص ', ['الدليل التوجيهي للوزارة', U.guide], ' على النشر في الأسبوع الأول من كل شهر. وفي 2026 تعرض الصفحة نسخة كل شهرين.'],
    ],
    cVer: ['إلى غاية', 'مسجّلة', 'غير مجدَّدة', 'مسحوبة'], ver: [['31 أكتوبر 2026', 5397, 1490, 2679], ['31 أوت 2026', 5425, 1491, 2679], ['جوان 2026', 5381, 1495, 2679], ['أفريل 2026', 5337, 1495, 2679], ['فيفري 2026', 5298, 1498, 2679], ['31 ديسمبر 2025', 5265, 1503, 2680]],
    pVer2: 'بين أوت وأكتوبر دخل 27 رقماً وخرج 55. والأرقام الخارجة كلها موجودة في ورقة جديدة عنوانها «التوقيف المؤقت»، فيها 87 سطراً. ولا يذكر الملف السبب ولا التاريخ.',
    hNum: 'ماذا في المدونة؟', pNum: 'السطر ليس دواءً مختلفاً: للباراسيتامول وحده 90 سطراً، بحسب الاسم التجاري أو الجرعة أو الشكل. وهذه أسطر الورقة الرئيسية، وعددها 5397.',
    num: [['الأسطر', 5397], ['الأسماء التجارية المختلفة', 3828], ['الأدوية الجنيسة (GE)', 4344], ['المنتجات المرجعية (RE)', 949], ['الصنع المحلي (F)', 4035], ['الاستيراد (I)', 1362], ['القائمة الأولى', 3954], ['القائمة الثانية', 616], ['المخدّرات', 19], ['خانة «القائمة» فارغة', 808], ['تُصرف في المستشفى فقط', 970]],
    pNum2: 'في 58 سطراً نوع BIO، وفي 46 سطراً لا يوجد نوع. والمنشأ ليس بلد المخبر: 215 سطراً من الصنع المحلي لصاحب مقرر أجنبي، و59 سطراً مستورداً لصاحب مقرر جزائري.',
    hCol: 'معنى الأعمدة', pCol: [['لا يحتوي الملف على شرح للأعمدة. لكن ', ['الدليل التوجيهي', U.guide], '، المطبَّق منذ 5 فيفري 2026، يحدد ما يجب أن تتضمنه المدونة. وقد قارنّاه بالأعمدة.']],
    cCol: ['العمود', 'ما يقوله'], col: [
      ['N° ENREGISTREMENT', 'رمز مقرر التسجيل.'], ['CODE', 'رمز التسمية الدولية: مادة وجرعة وشكل.'], ['LISTE', 'القائمة الأولى أو الثانية أو مخدّر، أو فارغ إذا كان المنتج خارج القوائم.'],
      ['P1, P2', 'HOP تعني المستشفى وOFF تعني الصيدلية: يُصرف الدواء في أحدهما أو في كليهما.'], ['TYPE', 'RE للمنتج المرجعي وGE للجنيس. ولا يشرح الدليل معنى BIO.'], ['STATUT', 'F للصنع المحلي وI للاستيراد.'],
      ['DATE INITIAL, FINAL', 'تاريخ أول مقرر، ثم أحدث مقرر.'], ['DUREE DE STABILITE', 'مدة الحفظ بالأشهر. وفيها 598 خانة فارغة.'],
    ],
    hNo: 'كيف يُقرأ رقم التسجيل؟', pNo: ['لنأخذ الرقم 352/01 A 003/06/22. في الوسط 01 A 003 هو رمز التسمية الدولية. وفي النهاية 06 و22 سنتان: أول مقرر ثم التجديد. والرقم الذي لم يُجدَّد فيه سنة واحدة.', 'الأرقام الثلاثة الأولى تتبع عادة صاحب المقرر: من بين 405 بادئات، لـ285 منها اسم مخبر واحد. ولكل أرقام الورقة الرئيسية هذا الشكل: 3104 بسنة واحدة، و2293 بسنتين.', 'هذه القراءة مستخرجة من الملف. ويوجد قرار مؤرخ في 3 أكتوبر 2021 يحدد كيفية الترميز، لكننا لم نجد نصه.'],
    hVal: 'هل انتهت صلاحية مقرر عمره أكثر من خمس سنوات؟', pVal: [
      ['لا يسمح الملف بمعرفة ذلك. فالمقرر صالح خمس سنوات وقابل للتجديد (', ['المرسوم 20-325', U.rec], '، المادتان 41 و42، بالفرنسية). ومع ذلك يوجد 2333 سطراً تاريخها الأخير قبل 31 أكتوبر 2021، وما زالت في ورقة المنتجات المسجّلة.'],
      ['فلا تعرض إذن كلمة «منتهي» اعتماداً على عملية حسابية. والجهة التي تُسأل هي ', ['الوكالة الوطنية للمواد الصيدلانية', U.anpp], '.'],
    ],
    hBar: 'وماذا عن الرمز الشريطي؟', pBar: [
      ['لا تحتوي المدونة على أي رمز شريطي. فالبرنامج الذي يمسح علبة يحتاج إلى جدول خاص به، يربط كل رمز بسطر في الملف.'],
      ['بالنسبة إلى الأدوية المستوردة، يشترط قرار مؤرخ في 12 أكتوبر 2025 (', ['مجموعة نصوص الوزارة', U.rec], '، الصفحات من 241 إلى 246، بالفرنسية) رمز Data Matrix على العلبة. ويخص الأدوية القابلة للتعويض والأدوية التي تتطلب وصفة، بعد سنتين من نشر القرار. أما الصنع المحلي فلم نجد له قاعدة مماثلة في هذه المجموعة.'],
    ],
    cBar: ['المعرّف', 'المحتوى المطلوب'], bar: [['01', 'الرقم الدولي للمنتج (GTIN)', 'https://ref.gs1.org/ai/01'], ['21', 'الرقم التسلسلي', 'https://ref.gs1.org/ai/21'], ['10', 'رقم الحصة', 'https://ref.gs1.org/ai/10'], ['17', 'تاريخ انتهاء الصلاحية: السنة ثم الشهر ثم اليوم', 'https://ref.gs1.org/ai/17']],
    pBar2: 'وهذا خبر جيد للبرامج: مسحة واحدة تعطي المنتج والحصة والتاريخ. خصّص هذه الحقول الثلاثة من الآن.',
    hDev: 'استيراد هذا الملف في برنامج', pDev: 'صيدلية أو موزّع بالجملة أو عيادة أو توصيل: إليك ما وجدناه في نسخة أكتوبر، وما نحسب حسابه.',
    dev: [
      ['الرقم ليس فريداً', '6 أرقام تغطي 14 سطراً، بنكهات أو أنابيب أو أسماء تجارية مختلفة. أعطِ كل سطر معرّفاً خاصاً بك.'],
      ['جرعات صارت أعداداً', '79 جرعة مخزّنة كأعداد في Excel: 27 منها تظهر بنسبة مئوية، و52 بكسر عشري مثل 0,02. والاستيراد المباشر يقرأ 0,02 حتى حين تعرض الشاشة نسبة مئوية. احتفظ بالنص المعروض، وليراجعه صيدلي.'],
      ['كتابتان للميكروغرام', 'نجد µG ونجد UG. يجب أن يقبل البحث الاثنتين، وألا يحوّل البرنامج أي جرعة من تلقاء نفسه.'],
      ['مسافات زائدة في كل مكان', 'في 920 سطراً مسافة زائدة على الأقل، والقائمة الأولى مكتوبة بأربع طرق. نظّف قبل المقارنة.'],
      ['أسماء تحتاج إلى تجميع', 'لهولندا ثلاث كتابات، وللمخبر الواحد أحياناً اثنتان. اجمعها في جدول منفصل دون المساس بالأصل.'],
      ['رمزان متعارضان', 'في 13 سطراً يختلف رمز التسمية الدولية داخل الرقم عن رمز العمود. أشر إلى ذلك ولا تختر.'],
      ['تواريخ مستحيلة', 'نجد 27/09/206 و00/00/2019، و17 سطراً بلا تاريخ أخير. اقبل التاريخ الفارغ.'],
      ['سطر منزاح', 'في ورقة التوقيف المؤقت، السطر 33 منزاح بعمود واحد. تحقق من نوع كل خانة قبل الاستيراد.'],
      ['لا تحذف شيئاً', 'المنتج المسحوب يبقى في مبيعاتك ووصفاتك السابقة. غيّر حالته، مع ذكر نسخة الملف.'],
      ['اعرض الفروق', 'مع كل نسخة، اعرض ما دخل وما خرج وما تغيّر على شخص، قبل التطبيق.'],
    ],
    js: 'قراءة رقم التسجيل بلغة JavaScript', jsP: 'تتعرّف الدالة على كل أرقام الورقة الرئيسية، وعددها 5397. والسنوات من رقمين: خذ التاريخ من العمود، لأن السنة الأولى تختلف في 177 سطراً.',
    sym: 'تبني Symloop برامج حسب الطلب، ومنصات ويب، وتطبيقات iOS وAndroid، وأنظمة ذكاء اصطناعي، من الجزائر العاصمة وسطيف. توافق على نطاق عمل مكتوب قبل البدء، وترى عرضاً للتقدم كل أسبوعين، والشيفرة والحسابات باسمك.', cta: 'لنتحدث عن مشروعك',
    faqT: 'أسئلة متكررة',
    faq: [
      ['أين أحمّل قائمة الأدوية بصيغة Excel؟', 'من موقع وزارة الصناعة الصيدلانية التي تنشر الملف الرسمي. وتقدّم هذه الصفحة نسخة منظَّفة بصيغ Excel وCSV وJSON، إلى غاية 31 أكتوبر 2026.'],
      ['كم عدد الأدوية المسجّلة في الجزائر؟', '5397 سطراً إلى غاية 31 أكتوبر 2026، وفيها 3828 اسماً تجارياً، لأن للدواء الواحد سطراً لكل جرعة أو شكل أو تعبئة.'],
      ['ماذا تعني GE وRE وF وI؟', 'GE دواء جنيس وRE منتج مرجعي. وF صنع محلي وI استيراد.'],
      ['ما القائمة الأولى والقائمة الثانية؟', 'يصنّف فيهما قانون الصحة مواد تنطوي على مخاطر. والخانة الفارغة لا تعني أن المنتج يؤخذ دون استشارة: اسأل صيدلياً.'],
      ['هل يذكر الملف الأسعار أو التعويض أو الندرة؟', 'لا. أعمدته التسعة عشر تصف التسجيل فقط، وليس فيه سعر ولا تعويض ولا مخزون ولا رمز شريطي ولا نشرة.'],
      ['دواء غير موجود في القائمة، ماذا أفعل؟', 'ابحث عن تسميته الدولية، ثم انظر في أوراق التوقيف المؤقت وغير المجدَّدة والمسحوبة. وإن لم تجده فاسأل صيدلياً أو الوكالة الوطنية للمواد الصيدلانية.'],
      ['هل تصلح هذه القائمة لبرنامج صيدلية؟', 'نعم، كنقطة انطلاق. ويجب أن تضاف إليها الرموز الشريطية، وأن تُحدَّث مع كل نسخة، وأن يصادق صيدلي على البيانات.'],
    ],
    method: 'المنهجية', methodP: [
      ['قرأنا ', ['ملف الوزارة بصيغة Excel', U.xlsx], ' في 29 ديسمبر 2026، وعددنا كل سطر في أوراقه الأربع. وقارنّاه بنسخ ديسمبر 2025 وفيفري وأفريل وجوان وأوت 2026.'],
      ['حذفنا المسافات الزائدة، ووحّدنا كتابة القائمة، وجعلنا التواريخ بصيغة واحدة. أما الأسماء والأشكال والجرعات فهي كما نشرتها الوزارة. والنسب المئوية مكتوبة كما يعرضها Excel.'],
      ['يعلن عنوان ورقة المنتجات غير المجدَّدة 1491 مقرراً، وفيها 1490 سطراً مملوءاً، لأن الرقم 423 ناقص. ونحن نذكر الأسطر المملوءة.'],
    ],
    limits: 'الحدود', limitsP: [['هذه الصفحة ليست وثيقة رسمية: عند أي اختلاف، ملف الوزارة هو المرجع. وهي لا تقول هل المنتج متوفر.'], ['قد يظهر المقرر نفسه في ورقتين. وهذه حال 29 منتجاً موقوفاً مؤقتاً، نجدها أيضاً بين المنتجات غير المجدَّدة.'], ['لم نصحّح أي جرعة، حتى إن بدت غريبة. وتستطيع المؤسسات الصيدلانية الإبلاغ عن خطأ لدى الوزارة عبر الاستمارة الموجودة في ', ['صفحة المدونة', U.page], '.']],
    fix: 'الإبلاغ عن خطأ في هذه الصفحة', fixP: 'هل صدرت نسخة جديدة، أو نُقل سطر نقلاً خاطئاً؟ اكتب إلينا.',
    related: [['برامج الصيدليات في الجزائر', '/logiciels-pharmacie-algerie/'], ['التتبع بالحصص وتواريخ انتهاء الصلاحية (دليل)', LOT], ['سلسلة التبريد عند موزّع بالجملة (دليل)', FROID], ['برنامج مستشفى أو عيادة (دليل)', HOSP], ['برنامج عيادة طبيب (دليل)', CAB], ['تطبيقات الصحة في الجزائر', '/applications-medicales-algerie/'], ['البرامج والتطبيقات: ما تبنيه Symloop', '/services/software-engineering/'], ['كل قوائمنا المتحقَّق منها', '/tech-algerie/']], home: 'الرئيسية',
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
const CSS = `.md-f,.md-s{min-height:52px;padding:0 14px;font-size:17px;color:#fff;background:#0f0f0f;border:1px solid rgba(255,255,255,.4);border-radius:6px;width:100%;font-family:inherit}.md-f:focus-visible,.md-s:focus-visible,.md-b:focus-visible{outline:2px solid #E9CD86;outline-offset:2px}.md-b{min-height:46px;padding:0 16px;border-radius:6px;border:1px solid rgba(255,255,255,.4);background:none;color:#fff;font:inherit;font-size:16px;cursor:pointer}.md-l{list-style:none;margin:10px 0 0;padding:0}.md-l li{padding:14px 0;border-bottom:1px solid rgba(255,255,255,.12);line-height:1.5;font-size:15px;color:rgba(255,255,255,.72);overflow-wrap:anywhere}.md-l strong{display:block;font-size:17px;font-weight:500;color:#fff}.md-l em{font-style:normal;color:#E9CD86}.md-t{width:100%;max-width:760px;border-collapse:collapse}.md-t td.n,.md-t th.n{text-align:end;font-variant-numeric:tabular-nums;white-space:nowrap}@media(max-width:480px){.md-t.v th,.md-t.v td{padding-inline:4px!important;font-size:14px!important}}`;
const A = { color: '#fff', textDecorationColor: 'rgba(255,255,255,.4)', textUnderlineOffset: 3 };
const PRE = { margin: '12px 0 26px', padding: 18, background: '#0f0f0f', border: '1px solid rgba(255,255,255,.16)', borderRadius: 6, overflowX: 'auto', fontSize: 14, lineHeight: 1.7, textAlign: 'left' };
const H3 = { fontSize: 19, fontWeight: 500, margin: '28px 0 8px' };
// numbers and codes inside Arabic sentences stay left to right
const ltr = (s) => s.split(/(\d{3}\/\d{2} [A-Z] \d{3}(?:\/\d{2})*|\d{2} [A-Z] \d{3}|\d{2}\/\d{2}\/\d{3,4}|\d{2}-\d{3}|P1, P2|N° ENREGISTREMENT|DATE INITIAL, FINAL)/).map((x, i) => (i % 2 ? <bdi key={i} dir="ltr" style={{ whiteSpace: 'nowrap' }}>{x}</bdi> : x));

export default function Page({ locale }) {
  const L = ['fr', 'en', 'ar'].includes(locale) ? locale : 'fr';
  const t = T[L]; const rtl = L === 'ar';
  const [q, setQ] = useState(''); const [kind, setKind] = useState(''); const [ix, setIx] = useState(null); const [bad, setBad] = useState(false); const [max, setMax] = useState(12);
  const busy = useRef(false);
  const load = () => {
    if (ix || busy.current) return;
    busy.current = true; setBad(false);
    fetch(`${F}-recherche.json`).then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.json(); }).then((d) => setIx(index(d))).catch(() => { busy.current = false; setBad(true); });
  };
  const type = (v) => { setQ(v); setMax(12); load(); };
  const list = useMemo(() => (ix ? search(ix, q, kind) : null), [ix, q, kind]);
  const base = `https://symloop.com${L === 'en' ? '' : `/${L}`}/${SLUG}/`;
  const nf = (n) => (rtl ? String(n) : n.toLocaleString(L === 'en' ? 'en-GB' : 'fr-FR'));
  const flat = (x) => x.map((y, i) => (typeof y === 'string' ? <span key={i}>{ltr(y)}</span> : <a key={y[1] + i} href={y[1]} rel="noopener" target="_blank" style={A}>{ltr(y[0])}</a>));
  const say = q.trim().length < 2 ? t.start : bad ? t.fail : !list ? (ix ? t.start : t.loading) : t.count(list.length);
  const line = (r) => [t.li[r[7]], t.ho[r[8]], t.ty[r[11]], t.st[r[12]]].filter(Boolean).join(rtl ? '، ' : ', ');
  const structuredData = [
    { '@context': 'https://schema.org', '@type': 'Dataset', name: t.title, description: t.seoDescription, url: base, inLanguage: ['fr', 'en', 'ar'], dateModified: VERIFIED_ON, temporalCoverage: '2026-10-31', isAccessibleForFree: true, spatialCoverage: { '@type': 'Country', name: 'Algeria' }, creator: { '@type': 'GovernmentOrganization', name: 'Ministère de l’Industrie pharmaceutique (Algérie)', url: U.home }, publisher: { '@type': 'Organization', name: 'Symloop', url: 'https://symloop.com/' }, isBasedOn: [U.xlsx, U.guide], variableMeasured: t.col.map(([a]) => a), distribution: FILES.map(([n, f, k]) => ({ '@type': 'DataDownload', name: n, encodingFormat: k, contentUrl: `https://symloop.com${f}` })) },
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
          <div style={S.meta}><span>{t.verified} <time dateTime={VERIFIED_ON}>{DATE[L]}</time></span><span>{t.nb}</span><span>{t.by}</span></div>

          <section id="chercher" style={{ margin: '36px 0 0', maxWidth: 760 }}>
            <label htmlFor="mq" style={{ display: 'block', margin: '0 0 8px', fontSize: 17 }}>{t.search}</label>
            <input id="mq" className="md-f" type="search" dir="ltr" value={q} onFocus={load} onChange={(e) => type(e.target.value)} autoComplete="off" autoCapitalize="none" spellCheck={false} />
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, margin: '10px 0 0' }}>{t.try.map((x) => (<button key={x} type="button" className="md-b" onClick={() => { setKind(''); type(x); }}><bdi dir="ltr">{x}</bdi></button>))}</div>
            <label style={{ display: 'block', fontSize: 15, margin: '16px 0 0' }}>{t.sheet}<select id="mk" className="md-s" style={{ marginTop: 6 }} value={kind} onChange={(e) => { setKind(e.target.value); setMax(12); }}><option value="">{t.all}</option>{KINDS.map((x) => (<option key={x} value={x}>{t.kindsL[x]}</option>))}</select></label>
            <p role="status" style={{ ...S.p, margin: '18px 0 4px' }}>{say}</p>
            {list && list.length ? (<ul className="md-l">{list.slice(0, max).map((r, i) => (<li key={`${r[1]}${i}`}>
              <strong><bdi dir="ltr">{r[3]}{r[5] ? ` ${r[5]}` : ''}</bdi>{/^0,\d+$/.test(r[5]) ? <span style={{ fontWeight: 400, fontSize: 14.5, color: 'rgba(255,255,255,.7)' }}> ({t.asis})</span> : null}</strong>
              <div><bdi dir="ltr">{r[2]}</bdi></div>
              <div><bdi dir="ltr">{[r[4], r[6]].filter(Boolean).join(', ')}</bdi></div>
              <div>{r[0] !== 'r' ? <em>{t.kinds[r[0]]}. </em> : null}{line(r)}</div>
              <div><bdi dir="ltr">{r[9]} ({r[10]})</bdi></div>
              <div><bdi dir="ltr">{r[1]}</bdi>{r[13] ? <>{rtl ? '، ' : ', '}{t.dec} <bdi dir="ltr">{r[13].split('-').reverse().join('/')}</bdi></> : null}</div>
            </li>))}</ul>) : null}
            {list && list.length > max ? <p style={{ margin: '18px 0 0' }}><button type="button" id="mm" className="md-b" onClick={() => setMax(max + 40)}>{t.more}</button></p> : null}
            <p style={{ ...S.p, margin: '18px 0 0', paddingInlineStart: 14, borderInlineStart: '2px solid #E9CD86' }}>{t.health}</p>
            <p style={{ ...S.small, fontSize: 14, marginTop: 12 }}>{t.local}</p>
          </section>

          <div id="fichiers" style={{ margin: '40px 0 0' }}>
            <strong style={{ fontWeight: 500, fontSize: 17 }}>{t.download}</strong>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, margin: '12px 0 10px' }}>{FILES.map(([n, f]) => (<a key={f} href={f} download style={S.btn}>{n}</a>))}</div>
            <p style={{ ...S.small, fontSize: 14.5, maxWidth: 720 }}>{t.free} <a href={U.xlsx} rel="noopener" target="_blank" style={A}>{t.off}</a></p>
          </div>

          <section id="versions"><h2 style={S.h2}>{t.hVer}</h2>{t.pVer.map((x, i) => (<p key={i} style={S.p}>{flat(x)}</p>))}
            <table className="md-t v"><thead><tr>{t.cVer.map((x, i) => (<th key={x} scope="col" className={i ? 'n' : ''} style={{ ...S.th, textAlign: i ? 'end' : 'start' }}>{x}</th>))}</tr></thead><tbody>{t.ver.map(([a, ...n]) => (<tr key={a}><td style={S.td}>{a}</td>{n.map((x, i) => (<td key={i} className="n" style={S.td}>{nf(x)}</td>))}</tr>))}</tbody></table>
            <p style={{ ...S.p, marginTop: 20 }}>{t.pVer2}</p></section>

          <section id="combien"><h2 style={S.h2}>{t.hNum}</h2><p style={S.p}>{t.pNum}</p>
            <table className="md-t"><tbody>{t.num.map(([a, n]) => (<tr key={a}><th scope="row" style={{ ...S.td, textAlign: 'start', fontWeight: 400 }}>{a}</th><td className="n" style={{ ...S.td, ...S.num, fontSize: 18 }}>{nf(n)}</td></tr>))}</tbody></table>
            <p style={{ ...S.p, marginTop: 20 }}>{t.pNum2}</p></section>

          <section id="colonnes"><h2 style={S.h2}>{t.hCol}</h2>{t.pCol.map((x, i) => (<p key={i} style={S.p}>{flat(x)}</p>))}
            <table className="md-t"><thead><tr>{t.cCol.map((x) => (<th key={x} scope="col" style={{ ...S.th, textAlign: 'start' }}>{x}</th>))}</tr></thead><tbody>{t.col.map(([a, b]) => (<tr key={a}><th scope="row" style={{ ...S.td, textAlign: 'start', fontWeight: 500, color: '#fff', width: '38%' }}>{rtl ? <bdi dir="ltr">{a}</bdi> : a}</th><td style={S.td}>{b}</td></tr>))}</tbody></table></section>

          <section id="numero"><h2 style={S.h2}>{t.hNo}</h2>{t.pNo.map((x) => (<p key={x} style={S.p}>{ltr(x)}</p>))}</section>
          <section id="validite"><h2 style={S.h2}>{t.hVal}</h2>{t.pVal.map((x, i) => (<p key={i} style={S.p}>{flat(x)}</p>))}</section>

          <section id="code-barres"><h2 style={S.h2}>{t.hBar}</h2>{t.pBar.map((x, i) => (<p key={i} style={S.p}>{flat(x)}</p>))}
            <table className="md-t"><thead><tr>{t.cBar.map((x) => (<th key={x} scope="col" style={{ ...S.th, textAlign: 'start' }}>{x}</th>))}</tr></thead><tbody>{t.bar.map(([a, b, h]) => (<tr key={a}><td style={{ ...S.td, ...S.num, fontSize: 18 }}>{a}</td><td style={S.td}><a href={h} rel="noopener" target="_blank" style={A}>{b}</a></td></tr>))}</tbody></table>
            <p style={{ ...S.p, marginTop: 20 }}>{t.pBar2}</p></section>

          <section id="logiciel-ou-application"><h2 style={S.h2}>{t.hDev}</h2><p style={S.p}>{t.pDev}</p>
            <dl style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,360px),1fr))', gap: '22px 40px', margin: '22px 0 28px' }}>{t.dev.map(([a, b]) => (<div key={a}><dt style={{ fontSize: 17, fontWeight: 500, margin: '0 0 5px' }}>{a}</dt><dd style={{ margin: 0, fontSize: 15.5, lineHeight: 1.65, color: 'rgba(255,255,255,.78)' }}>{ltr(b)}</dd></div>))}</dl>
            <h3 style={H3}>{t.js}</h3><p style={S.p}>{t.jsP}</p><pre dir="ltr" tabIndex={0} style={PRE}><code>{JS}</code></pre>
            <p style={S.p}>{t.sym}</p><p style={{ margin: '20px 0 0' }}><Link href="/contact/" style={{ ...S.btn, background: GOLD, color: '#000' }}>{t.cta}</Link></p></section>

          <section><h2 style={S.h2}>{t.faqT}</h2>{t.faq.map(([a, b]) => (<div key={a} style={{ borderTop: '1px solid rgba(255,255,255,.12)', padding: '18px 0' }}><h3 style={{ fontSize: 18, fontWeight: 500, margin: '0 0 8px' }}>{a}</h3><p style={{ ...S.p, margin: 0 }}>{b}</p></div>))}</section>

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
