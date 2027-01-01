// /ambassades-en-algerie-liste-adresses-telephones-consulats-alger-oran-annaba-excel-json/ — source page: foreign embassies and consulates in Algeria, with address, phones, email and official page,
// a search by country, city or district that runs in the browser, Excel, CSV and JSON files. FR / EN / AR. Data: src/data/sources/foreign-embassies-algeria-2027.js.
import { useMemo, useState } from 'react';
import Link from 'next/link';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SEO from '../components/SEO';
import { CITIES, POSTS, VERIFIED_ON } from '../data/sources/foreign-embassies-algeria-2027';

const SLUG = 'ambassades-en-algerie-liste-adresses-telephones-consulats-alger-oran-annaba-excel-json';
const WORLD = '/ambassades-algerie-dans-le-monde-adresses-telephones-consulats-decalage-horaire-excel-json/';
const CONS = '/consulats-algerie-france-liste-adresses-departements-horaires-excel-json/';
const AIR = '/aeroports-algerie-liste-codes-iata-oaci-wilaya-coordonnees-excel-json/';
const TRIP = '/blog/logiciel-agence-de-voyage-algerie-2027-un-dossier-par-voyage-places-bloquees-acomptes-echeances-fournisseurs-passeports-marge-par-dossier/';
const LANG = '/blog/site-multilingue-algerie-2027-site-web-en-arabe-francais-anglais-une-adresse-par-langue/';
const F = '/data/ambassades-etrangeres-algerie';
const FILES = [['Excel', `${F}.xlsx`, 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'], ['CSV', `${F}.csv`, 'text/csv'], ['JSON', `${F}.json`, 'application/json']];
const U = { mfa: 'https://www.mfa.gov.dz/fr/foreign-diplomatic-and-consular-representations-in-algeria', ma: 'https://telquel.ma/2021/08/27/rupture-des-relations-le-maroc-ferme-son-ambassade-a-alger-ce-vendredi_1734870', mc: 'https://africanmanager.com/algerie-le-maroc-nomme-un-nouveau-consul-a-sidi-belabbes/', ae: 'https://www.aljazeera.com/news/2026/9/10/algeria-cuts-diplomatic-ties-with-uae-what-we-know', et: 'https://nation.africa/kenya/news/africa/ethiopia-closes-embassy-in-algeria-3534822', sk: POSTS.find((r) => r.id === 'sk').url, ni: POSTS.find((r) => r.id === 'ni').url, eu: 'https://www.eeas.europa.eu/delegations/algeria_en?s=82' };
const CONTS = ['af', 'eu', 'as', 'am'];
const COMMUNES = { Hydra: 'حيدرة', 'El Biar': 'الأبيار', 'Ben Aknoun': 'بن عكنون', 'Dely Ibrahim': 'دالي إبراهيم', 'El Mouradia': 'المرادية', 'Chéraga': 'الشراقة', Bologhine: 'بولوغين', 'Bouzaréah': 'بوزريعة', Kouba: 'القبة' };
const placed = POSTS.filter((r) => r.type === 'E' && r.address);
const inCommune = (c) => placed.filter((r) => r.commune === c).length;
// the official page gives another address or phone number than the ministry's list
const DIFF = POSTS.filter((r) => r.listAddress || (r.listPhone && r.phones.length)).length;
// "de France", "du Canada", "d’Italie" and "the United States"
const DU = new Set('gh ga ke ng ne td cg bf sn ml mz sd zw cm ma bi kw vn pk ye qa lb jp kz bd gb pt dk ca mx ni ve pe br cl va'.split(' '));
const THE = new Set('us gb nl ae cg eh va'.split(' '));
const ofFr = (r) => { const n = r.country.fr; return DU.has(r.cc) ? `du ${n}` : ['us', 'ae'].includes(r.cc) ? `des ${n}` : r.cc === 'nl' ? 'des Pays-Bas' : ['cd', 'eh'].includes(r.cc) ? `de la ${n}` : /^[AEIOUÉ]/.test(n) ? `d’${n}` : `de ${n}`; };
const PLACE = { fr: (r) => `à ${CITIES[r.city].fr}`, en: (r) => `in ${CITIES[r.city].en}`, ar: (r) => `في ${CITIES[r.city].ar}` };
const label = (r, L, t) => (L === 'fr' ? `${t.kind[r.type]} ${ofFr(r)}` : L === 'en' ? `${t.kind[r.type]} of ${THE.has(r.cc) ? 'the ' : ''}${r.country.en}` : r.type === 'E' ? `سفارة ${r.country.ar}` : r.type === 'G' ? `القنصلية العامة ${r.country.ar.startsWith('ال') ? `لل${r.country.ar.slice(2)}` : `ل${r.country.ar}`}` : `قنصلية ${r.country.ar}`) + ` ${PLACE[L](r)}`;
const norm = (s) => s.normalize('NFD').replace(/[\u0300-\u036f\u064B-\u065F]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/œ/g, 'oe').replace(/ı/g, 'i').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
// names that answer on their own: the country, its other names, the city, the district
const KEYS = POSTS.map((r) => [r.country.fr, r.country.en, r.country.ar, `ال${r.country.ar}`, r.cc, CITIES[r.city].fr, CITIES[r.city].en, CITIES[r.city].ar, r.commune, COMMUNES[r.commune], ...r.alias.split(' ')].filter(Boolean).map(norm));
const FULL = POSTS.map((r) => norm(`${r.country.fr} ${r.country.en} ${r.country.ar} ${CITIES[r.city].fr} ${CITIES[r.city].en} ${CITIES[r.city].ar} ${r.commune} ${COMMUNES[r.commune] || ''} ${r.alias} ${r.type === 'E' ? '' : 'consulat consulate قنصليه'}`));
// words people type around the place: "ambassade de France à Alger", "السفارة الإيطالية في الجزائر"
const SKIP = new Set("ambassade ambassades general generale algerie d de du des l la le les a au aux en the of in to embassy embassies algeria adresse telephone numero address phone visa سفاره السفاره سفارات العامه الجزائر بالجزائر عنوان رقم هاتف تاشيره في ب".split(' ').map(norm));
const CONSU = new Set('consulat consulats consulate consulates قنصليه القنصليه'.split(' '));
const CAP = new Set(['alger', 'algiers', 'العاصمه']);
const search = (raw) => {
  const q = norm(raw); if (!q) return null; if (q.length < 2) return [];
  const words = q.split(' '); const only = words.some((w) => CONSU.has(w)); const pool = POSTS.map((r, i) => i).filter((i) => !only || POSTS[i].type !== 'E');
  let kept = words.filter((w) => !SKIP.has(w) && !CONSU.has(w)); const noCap = kept.filter((w) => !CAP.has(w)); const capital = noCap.length < kept.length; if (noCap.length) kept = noCap;
  const pick = (ids) => (capital && noCap.length && ids.some((i) => POSTS[i].city === 'alger') ? ids.filter((i) => POSTS[i].city === 'alger') : ids).map((i) => POSTS[i]);
  if (!kept.length) return only ? pool.map((i) => POSTS[i]) : words.length > 1 || SKIP.has(q) ? null : [];
  for (const x of [q, kept.join(' ')]) { const hit = pool.filter((i) => KEYS[i].includes(x)); if (hit.length) return pick(hit); }
  if (kept.join('').length < 2) return [];
  return pick(pool.filter((i) => { const f = ` ${FULL[i]}`; return kept.every((y) => f.includes(` ${y}`)); }));
};
const JS = `function toInternational(text) {
  const found = [];
  for (const part of text.replace(/\\(0\\)/g, '').split('/')) {
    let n = part.replace(/\\D/g, '').replace(/^(00)?213/, '').replace(/^0/, '');
    if (!n) continue;
    const previous = found[found.length - 1];
    // "/ 21.21" keeps the beginning of the number before it
    if (previous && n.length < 8) n = previous.slice(0, previous.length - n.length) + n;
    found.push(n);
  }
  return found.map(n => '+213' + n);
}
toInternational('023.47.22.22 / 21.21 / 20.20');
// ['+21323472222', '+21323472121', '+21323472020']`;
const DATE = { fr: '1er janvier 2027', en: '1 January 2027', ar: '1 جانفي 2027' };

const T = {
  fr: {
    seoTitle: 'Ambassades en Algérie : liste, adresses et téléphones',
    seoDescription: 'Liste des ambassades en Algérie : 98 ambassades et 14 consulats à Alger, Oran et Annaba. Adresse, téléphone, page officielle. Recherche, Excel, CSV et JSON.',
    keywords: 'ambassades en algérie, liste des ambassades en algérie, ambassade alger, ambassade de france alger, ambassade d’italie alger, ambassade du canada alger, consulat oran, السفارات الأجنبية في الجزائر, embassies in algiers',
    title: 'Ambassades en Algérie : liste, adresses et téléphones des 98 ambassades et 14 consulats',
    lead: 'La liste du ministère algérien des Affaires étrangères affiche 93 ambassades et 13 consulats étrangers en Algérie. Nous en avons trouvé six de plus. Tapez un pays : vous obtenez l’adresse, le téléphone et la page officielle, lus le 1er janvier 2027.',
    verified: 'Vérifié le', by: 'Page publiée par Symloop, société privée', nb: '98 ambassades, 14 consulats',
    search: 'Pays, ville ou commune', try: ['France', 'Italie', 'Canada', 'Oran'],
    local: 'La recherche se fait dans votre navigateur. Rien n’est envoyé.',
    all: 'Les 112 postes, par continent. Ouvrez une partie, ou cherchez ci-dessus.', hits: (n) => (n === 1 ? '1 poste trouvé.' : `${n} postes trouvés.`), none: (x) => `Aucun poste trouvé pour « ${x} ». Essayez le nom du pays.`,
    cont: { af: 'Afrique', eu: 'Europe', as: 'Asie et Moyen-Orient', am: 'Amériques' }, posts: (n) => (n === 1 ? '1 poste' : `${n} postes`),
    kind: { E: 'Ambassade', G: 'Consulat général', C: 'Consulat' },
    page: 'Page officielle', eu: 'Page de l’Union européenne', source: 'Lire la source', from: 'Contact lu dans la liste du ministère algérien.', list: 'La liste du ministère donne', isNew: 'Absent de la liste du ministère.',
    note: {
      ma: 'Fermée depuis le 27 août 2021, après la rupture des relations diplomatiques. Les trois consulats sont affichés à part.', 'ma-alger': 'Ouvert selon la presse en mai 2026. Nous n’avons pas pu lire la page officielle marocaine.', 'ma-oran': 'Ouvert selon la presse en mai 2026. Nous n’avons pas pu lire la page officielle marocaine.', 'ma-sba': 'Ouvert selon la presse en mai 2026. Nous n’avons pas pu lire la page officielle marocaine.',
      ae: 'L’Algérie a rompu ses relations diplomatiques avec ce pays le 10 septembre 2026. Nous n’affichons donc pas de contact.', ec: 'Encore dans la liste du ministère. Un journal public équatorien écrit pourtant que cette ambassade a fini son activité en 2019. Nous n’affichons pas de contact.', et: 'La presse a annoncé sa fermeture en septembre 2021. Nous n’avons pas pu vérifier sa situation actuelle : appelez d’abord.',
      sk: 'Inaugurée le 9 septembre 2026. Nous n’avons pas trouvé d’adresse publiée.', ni: 'Inaugurée le 14 novembre 2024. Nous n’avons pas trouvé d’adresse publiée.',
      gb: 'La page officielle ne publie pas de téléphone. Elle propose un formulaire, et reçoit sur rendez-vous.', 'fr-alger': 'La page officielle ne publie plus de téléphone. Elle propose un formulaire en ligne.', 'fr-annaba': 'Compétent aussi pour Constantine. La page officielle ne publie plus de téléphone.', 'fr-oran': 'Le numéro affiché par le consulat est un numéro en France.', fr: 'Pour un visa ou un passeport, voyez les trois consulats généraux.',
      ro: 'Une autre page de l’Union européenne donne 27 Rue de Chenoua, à Hydra. Vérifiez avant de vous déplacer.', hu: 'Bureau consulaire : 29 Rue Ismaïl Chaalal, +213 23 52 69 79.', eg: 'Section consulaire : +213 23 05 47 21.', br: 'Section consulaire : +213 23 05 28 13.', in: 'Section consulaire : +213 44 01 19 25.', cn: 'Ce numéro est celui du protocole. Documents consulaires : +213 23 46 90 17.',
      tn: 'Un guide officiel tunisien de 2024 donne aussi le +213 21 69 13 88.', 'tn-annaba': 'Un guide officiel tunisien de 2024 donne aussi le +213 38 86 45 68.', 'tn-tebessa': 'Un guide officiel tunisien de 2024 donne aussi le +213 37 48 48 32.', so: 'Un nouveau siège a été inauguré à Alger en août 2025. L’adresse a pu changer.',
      ci: 'Le site de l’ambassade, mis à jour en 2022, affiche un autre téléphone : +213 21 69 28 28.', mz: 'Le ministère mozambicain affiche un autre téléphone : +213 21 91 94 15.', ch: 'Courriel non repris : l’adresse imprimée dans la liste contient une faute.', cm: 'Courriel non repris : l’adresse imprimée dans la liste contient une faute.', iq: 'Courriel non repris : son domaine n’annonce aucun serveur de messagerie.',
    },
    download: 'Télécharger la liste', free: 'Une ligne par poste : pays en trois langues, ville, commune, adresse, téléphones, courriel, page officielle et source. Libre de réutilisation, avec un lien vers cette page.',
    hCom: 'Dans quelles communes d’Alger sont les ambassades ?', pCom: (a, b, n) => `Hydra en compte ${a} et El Biar ${b}, sur les ${n} ambassades dont nous affichons l’adresse. Touchez une commune pour voir la liste. Le classement suit la commune écrite dans l’adresse, sans vérification sur une carte.`,
    hAvant: 'Avant d’appeler ou de vous déplacer', pAvant: [
      ['Une ambassade et un consulat ne font pas le même travail. Pour un visa, un passeport ou un acte d’état civil, cherchez le consulat ou la section consulaire. Plusieurs pays ne reçoivent que sur rendez-vous.'],
      ['Trois lignes demandent une attention particulière. L’ambassade du Maroc ', ['a fermé le 27 août 2021', U.ma], ', mais ', ['ses trois consulats restaient ouverts', U.mc], ' en mai 2026. L’Algérie a rompu ses relations avec les Émirats arabes unis ', ['le 10 septembre 2026', U.ae], '. L’ambassade d’Éthiopie ', ['a annoncé sa fermeture en 2021', U.et], ', et nous ignorons sa situation actuelle.'],
      ['Deux ambassades récentes n’ont pas encore d’adresse publiée : ', ['la Slovaquie', U.sk], ' et ', ['le Nicaragua', U.ni], '. La presse parle aussi de la Sierra Leone et du Rwanda. Nous n’avons pas trouvé de page officielle avec une adresse, donc ils ne sont pas dans la liste.'],
      ['L’Union européenne n’est pas un pays. Elle a pourtant une représentation à Alger : ', ['sa délégation', U.eu], ' se trouve à El Biar, au +213 23 05 13 00.'],
    ],
    hDiff: 'Quand la liste du ministère et l’ambassade se contredisent', pDiff: (n) => `Nous avons ouvert la page officielle de chaque pays quand c’était possible. Dans ${n} cas, elle donne une autre adresse ou un autre téléphone que la liste. Nous suivons alors l’ambassade, et nous gardons l’ancienne version à côté.`,
    diff: [
      ['Autriche, Burkina Faso, Chili, Croatie, Égypte, Jordanie, Kenya, Malte, Ouganda, Pakistan, Portugal, Sénégal, Serbie, Turquie', 'La page officielle donne une autre adresse à Alger.'],
      ['Consulat d’Espagne à Alger', 'Il se trouve au 10 Rue Reda Hohou, à Alger-Centre, selon sa propre page. La liste du ministère donne encore le Chemin El Bakri, à Ben Aknoun.'],
      ['Consulat de Turquie à Oran', 'Il a son site officiel, mais il manque dans la liste. Même chose pour les ambassades de Slovénie, du Kazakhstan et du Burundi.'],
      ['Sites des ambassades', 'La liste imprime 37 adresses de site. Le nom de 19 d’entre elles, tel qu’il est écrit, ne mène à aucun serveur.'],
      ['Courriels', 'Sur les 103 adresses de la liste, 7 ne peuvent pas recevoir de message : leur domaine n’annonce aucun serveur de messagerie. Pour le Canada, c’est une faute de frappe : « internactional » au lieu de « international ».'],
    ],
    hDev: 'Mettre cette liste dans une application', pDev: 'Une agence de voyage, une assurance ou un service d’expatriation a vite besoin de ces contacts. Voici ce que nous prévoyons quand nous construisons ce genre d’outil.',
    dev: [
      ['Un seul format de téléphone', 'La liste écrit 021.98, 00213, (+213) ou +213 (0). Gardez le numéro en format international, et retirez le zéro après l’indicatif.'],
      ['« 21 / 20 » veut dire deux numéros', 'Les listes officielles abrègent souvent : 023.47.22.22 / 21.21. Il faut reconstruire le numéro complet avant de l’enregistrer.'],
      ['Ambassade, consulat, section consulaire', 'Ce sont trois contacts différents. Donnez-leur un type, sinon un voyageur appelle le mauvais service.'],
      ['La source et la date de chaque contact', 'Deux sources sérieuses peuvent donner deux adresses. Gardez les deux, avec la date de lecture, et montrez la plus proche de l’ambassade.'],
      ['Un statut à part', 'Ouverte, fermée, relations rompues, à confirmer : l’adresse peut rester la même alors que le statut change en un jour.'],
      ['Tester les liens chaque mois', 'Un site d’ambassade change souvent d’adresse quand le ministère du pays refait le sien. Un contrôle automatique signale la page qui ne répond plus.'],
      ['Tester aussi les courriels', 'Un domaine sans serveur de messagerie fait échouer l’envoi. Le contrôle se fait avant d’envoyer, sans écrire à personne.'],
      ['Le code du pays, pas son nom', 'Angleterre, Royaume-Uni, UK et بريطانيا désignent la même ambassade. Le code GB les relie, et la recherche accepte les quatre.'],
    ],
    js: 'Mettre un téléphone algérien au format international en JavaScript', jsP: 'La fonction lit les écritures de la liste officielle, y compris les numéros abrégés après une barre.',
    pub: ['Vous organisez des voyages ou des visas ? Lisez ', ['comment garder un dossier par voyage, du devis au passeport', TRIP], '. Vos clients écrivent en trois langues ? Voyez ', ['comment construire un site en arabe, français et anglais', LANG], '.'],
    sym: 'Symloop construit des applications iOS et Android, des plateformes web, des logiciels sur mesure et des systèmes d’IA, depuis Alger et Sétif, avec plus de 100 projets livrés. Vous validez un périmètre écrit avant le départ, vous voyez une démonstration toutes les deux semaines, et le code comme les comptes sont à votre nom.', cta: 'Parler de votre projet',
    faqT: 'Questions fréquentes',
    faq: () => [
      ['Combien y a-t-il d’ambassades en Algérie ?', 'La liste du ministère algérien des Affaires étrangères en affichait 93 le 1er janvier 2027. Nous en avons trouvé cinq de plus : Slovénie, Kazakhstan, Burundi, Slovaquie et Nicaragua. Le total de 98 compte aussi le Maroc, dont l’ambassade est fermée, et les Émirats arabes unis, dont les relations avec l’Algérie sont rompues.'],
      ['Où se trouve l’ambassade de France à Alger ?', 'Au 25 Chemin Abdelkader Gadouche, à Hydra. Son téléphone est le +213 21 98 17 17. Le consulat général de France à Alger est à la même adresse. Il y en a deux autres, à Oran et à Annaba.'],
      ['Où se trouve l’ambassade d’Italie à Alger ?', 'Au 18 Rue Ouidir Amellal, à El Biar. Son téléphone est le +213 23 05 14 34. Le réseau consulaire italien ne montre pas de consulat à Oran.'],
      ['Où se trouve l’ambassade du Canada à Alger ?', 'Au 18 Rue Mustapha Khalef, à Ben Aknoun. Son téléphone est le +213 770 08 30 00.'],
      ['Où se trouvent l’ambassade et les consulats d’Espagne en Algérie ?', 'L’ambassade est au 3 Chemin Youcef Ziryab, à Alger. Le consulat général d’Alger est au 10 Rue Reda Hohou, et celui d’Oran au 7 Rue Mohamed Benabdeslem.'],
      ['Où se trouve l’ambassade de Turquie à Alger ?', 'Au 8 Rue Balzac, à El Biar. Son téléphone est le +213 20 40 77 63. Un consulat général se trouve à Oran, au +213 40 53 21 50.'],
      ['Quels consulats y a-t-il à Oran ?', 'Nous en affichons quatre : France, Espagne, Turquie et Maroc.'],
      ['Existe-t-il un fichier Excel des ambassades en Algérie ?', 'Oui, sur cette page, avec une ligne par poste. Les mêmes données existent en CSV et en JSON.'],
    ],
    method: 'Méthode', methodP: [
      ['La base est ', ['la liste des représentations étrangères en Algérie', U.mfa], ' du ministère algérien des Affaires étrangères, lue le 1er janvier 2027 : 93 ambassades et 13 consulats.'],
      ['Nous avons ensuite cherché la page officielle de chaque pays. Quand elle donne un contact, nous le suivons. Pour la Pologne, la Roumanie, la Bulgarie et la Grèce, nous avons lu une page de l’Union européenne. Pour 47 postes, nous n’avons pas pu lire une page complète : leur contact vient de la liste du ministère, et la ligne le dit.'],
      ['Les téléphones sont réécrits par nous au format international. Pour chaque courriel affiché, nous avons vérifié que le domaine annonce un serveur de messagerie. Les noms de pays suivent la liste du ministère.'],
    ],
    limits: 'Limites', limitsP: [['Cette page n’est pas un document officiel. Symloop n’est liée à aucune ambassade et ne peut pas intervenir sur un dossier de visa.'], ['Nous n’avons appelé aucun numéro et écrit à aucune adresse. Les consulats honoraires ne sont pas recherchés.'], ['Nous ne donnons ni horaires, ni tarifs, ni liste de pièces, ni conseil sur un visa, ni nom de personne.']],
    fix: 'Signaler une erreur', fixP: 'Une adresse ou un numéro a changé ? Écrivez-nous avec le lien de la page officielle.',
    related: [['Ambassades d’Algérie dans le monde', WORLD], ['Consulats d’Algérie en France', CONS], ['Aéroports d’Algérie', AIR], ['Les ministères algériens et leurs sites', '/liste-ministeres-algerie-sites-officiels-noms-arabe-francais-anglais-excel-json/'], ['Indicatifs téléphoniques d’Algérie', '/indicatif-telephonique-algerie-wilaya-format-numero-excel-json/'], ['Applications mobiles : ce que Symloop construit', '/services/mobile/'], ['Toutes nos listes vérifiées', '/tech-algerie/']], home: 'Accueil',
  },
  en: {
    seoTitle: 'Embassies in Algiers, Algeria: list, addresses and phones',
    seoDescription: 'List of embassies in Algeria: 98 embassies and 14 consulates in Algiers, Oran and Annaba. Address, phone number, official page. Search, Excel, CSV and JSON.',
    keywords: 'embassies in algiers, embassies in algeria, foreign embassies in algeria, us embassy algiers, british embassy algiers, canadian embassy algiers, consulate oran, list of embassies in algeria',
    title: 'Embassies in Algeria: addresses and phone numbers of 98 embassies and 14 consulates',
    lead: 'The list of the Algerian Ministry of Foreign Affairs shows 93 embassies and 13 foreign consulates in Algeria. We found six more. Type a country to get the address, the phone number and the official page, read on 1 January 2027.',
    verified: 'Verified on', by: 'Page published by Symloop, a private company', nb: '98 embassies, 14 consulates',
    search: 'Country, city or district', try: ['United States', 'United Kingdom', 'Canada', 'Oran'],
    local: 'The search runs in your browser. Nothing is sent.',
    all: 'The 112 offices, by continent. Open a part, or search above.', hits: (n) => (n === 1 ? '1 office found.' : `${n} offices found.`), none: (x) => `No office found for “${x}”. Try the name of the country.`,
    cont: { af: 'Africa', eu: 'Europe', as: 'Asia and the Middle East', am: 'The Americas' }, posts: (n) => (n === 1 ? '1 office' : `${n} offices`),
    kind: { E: 'Embassy', G: 'Consulate General', C: 'Consulate' },
    page: 'Official page', eu: 'European Union page', source: 'Read the source', from: 'Contact details read in the Algerian ministry’s list.', list: 'The ministry’s list gives', isNew: 'Missing from the ministry’s list.',
    note: {
      ma: 'Closed since 27 August 2021, after diplomatic relations were cut. The three consulates are shown separately.', 'ma-alger': 'Open according to the press in May 2026. We could not read the official Moroccan page.', 'ma-oran': 'Open according to the press in May 2026. We could not read the official Moroccan page.', 'ma-sba': 'Open according to the press in May 2026. We could not read the official Moroccan page.',
      ae: 'Algeria cut diplomatic relations with this country on 10 September 2026, so we show no contact details.', ec: 'Still in the ministry’s list. An Ecuadorian state newspaper, however, writes that this embassy ended its work in 2019, so we show no contact details.', et: 'The press announced its closure in September 2021. We could not verify its present status: call first.',
      sk: 'Inaugurated on 9 September 2026. We found no published address.', ni: 'Inaugurated on 14 November 2024. We found no published address.',
      gb: 'The official page publishes no phone number. It offers a contact form, and visits are by appointment.', 'fr-alger': 'The official page no longer publishes a phone number. It offers an online form.', 'fr-annaba': 'Also covers Constantine. The official page no longer publishes a phone number.', 'fr-oran': 'The number shown by the consulate is a number in France.', fr: 'For a visa or a passport, see the three consulates general.',
      ro: 'Another European Union page gives 27 Rue de Chenoua, in Hydra. Check before you travel.', hu: 'Consular office: 29 Rue Ismaïl Chaalal, +213 23 52 69 79.', eg: 'Consular section: +213 23 05 47 21.', br: 'Consular section: +213 23 05 28 13.', in: 'Consular section: +213 44 01 19 25.', cn: 'This is the protocol line. Consular documents: +213 23 46 90 17.',
      tn: 'An official Tunisian guide from 2024 also gives +213 21 69 13 88.', 'tn-annaba': 'An official Tunisian guide from 2024 also gives +213 38 86 45 68.', 'tn-tebessa': 'An official Tunisian guide from 2024 also gives +213 37 48 48 32.', so: 'A new building was inaugurated in Algiers in August 2025, so the address may have changed.',
      ci: 'The embassy’s website, last updated in 2022, shows another phone number: +213 21 69 28 28.', mz: 'The Mozambican ministry shows another phone number: +213 21 91 94 15.', ch: 'Email left out: the address printed in the list contains a typing error.', cm: 'Email left out: the address printed in the list contains a typing error.', iq: 'Email left out: its domain announces no mail server.',
    },
    download: 'Download the list', free: 'One line per office: country in three languages, city, district, address, phones, email, official page and source. Free to reuse, with a link to this page.',
    hCom: 'Which districts of Algiers are the embassies in?', pCom: (a, b, n) => `Hydra has ${a} and El Biar ${b}, out of the ${n} embassies whose address we show. Tap a district to see the list. We follow the district written in the address and did not check it on a map.`,
    hAvant: 'Before you call or travel', pAvant: [
      ['An embassy and a consulate do different work. For a visa, a passport or a civil record, look for the consulate or the consular section. Several countries receive visitors by appointment only.'],
      ['Three lines need special care. The Moroccan embassy ', ['closed on 27 August 2021', U.ma], ', but ', ['its three consulates were still open', U.mc], ' in May 2026. Algeria cut relations with the United Arab Emirates ', ['on 10 September 2026', U.ae], '. The Ethiopian embassy ', ['announced its closure in 2021', U.et], ', and we do not know its present status.'],
      ['Two recent embassies have no published address yet: ', ['Slovakia', U.sk], ' and ', ['Nicaragua', U.ni], '. The press also mentions Sierra Leone and Rwanda. We found no official page with an address for them, so they are not in the list.'],
      ['The European Union is not a country, yet it is represented in Algiers: ', ['its delegation', U.eu], ' is in El Biar, on +213 23 05 13 00.'],
    ],
    hDiff: 'When the ministry’s list and the embassy disagree', pDiff: (n) => `We opened the official page of each country whenever we could. In ${n} cases it gives another address or phone number than the list. We then follow the embassy, and we keep the other version next to it.`,
    diff: [
      ['Austria, Burkina Faso, Chile, Croatia, Egypt, Jordan, Kenya, Malta, Pakistan, Portugal, Senegal, Serbia, Turkey, Uganda', 'The official page gives another address in Algiers.'],
      ['Spanish consulate in Algiers', 'Its own page places it at 10 Rue Reda Hohou, in Alger-Centre. The ministry’s list still gives Chemin El Bakri, in Ben Aknoun.'],
      ['Turkish consulate in Oran', 'It has an official website, but it is missing from the list. So are the embassies of Slovenia, Kazakhstan and Burundi.'],
      ['Embassy websites', 'The list prints 37 website addresses. The names of 19 of them, as written, lead to no server.'],
      ['Emails', 'Of the 103 addresses in the list, 7 cannot receive a message: their domain announces no mail server. For Canada it is a typing error: “internactional” instead of “international”.'],
    ],
    hDev: 'Putting this list into an app', pDev: 'A travel agency, an insurer or a relocation service soon needs these contacts. This is what we plan for when we build this kind of tool.',
    dev: [
      ['One phone format', 'The list writes 021.98, 00213, (+213) or +213 (0). Store the number in international format, without the zero after the country code.'],
      ['“21 / 20” means two numbers', 'Official lists often shorten them: 023.47.22.22 / 21.21. Rebuild the full number before you store it.'],
      ['Embassy, consulate, consular section', 'These are three different contacts. Give each one a type, or a traveller will call the wrong desk.'],
      ['The source and date of each contact', 'Two serious sources can give two addresses. Keep both with the date they were read, and show the one closest to the embassy.'],
      ['A separate status', 'Open, closed, relations cut, to be confirmed: the address can stay the same while the status changes in a day.'],
      ['Test the links every month', 'An embassy’s website often moves when its ministry rebuilds its own. An automatic check reports the page that stopped answering.'],
      ['Test the emails as well', 'A domain without a mail server makes the message fail. The check runs before sending and writes to nobody.'],
      ['The country code, not its name', 'England, United Kingdom, UK and بريطانيا mean the same embassy. The code GB links them, and the search accepts all four.'],
    ],
    js: 'Putting an Algerian phone number in international format in JavaScript', jsP: 'The function reads the styles found in the official list, including numbers shortened after a slash.',
    pub: ['Do you organise trips or visas? Read ', ['how to keep one file per trip, from quote to passport', TRIP], '. Do your customers write in three languages? See ', ['how to build a website in Arabic, French and English', LANG], '.'],
    sym: 'Symloop builds iOS and Android apps, web platforms, custom software and AI systems from Algiers and Sétif, with more than 100 projects delivered. You approve a written scope before we start, you see a demonstration every two weeks, and the code and the accounts are in your name.', cta: 'Talk about your project',
    faqT: 'Frequently asked questions',
    faq: () => [
      ['How many embassies are there in Algeria?', 'The list of the Algerian Ministry of Foreign Affairs showed 93 on 1 January 2027. We found five more: Slovenia, Kazakhstan, Burundi, Slovakia and Nicaragua. The total of 98 also counts Morocco, whose embassy is closed, and the United Arab Emirates, with which Algeria has cut relations.'],
      ['Where is the US embassy in Algiers?', 'At 5 Chemin Cheikh Bachir El Ibrahimi, El Biar, 16030 Algiers. Its phone number is +213 770 08 20 00.'],
      ['Where is the British embassy in Algiers?', 'At 3 Chemin Capitaine Hocine Slimane, in Hydra. Its official page publishes no phone number: you write through an online form, and visits are by appointment.'],
      ['Where is the Canadian embassy in Algiers?', 'At 18 Mustapha Khalef Street, Ben Aknoun. Its phone number is +213 770 08 30 00.'],
      ['Where is the French embassy in Algiers?', 'At 25 Chemin Abdelkader Gadouche, Hydra. Its phone number is +213 21 98 17 17. The consulate general in Algiers is at the same address, and there are two others, in Oran and Annaba.'],
      ['Where is the Indian embassy in Algiers?', 'At 26 Rue Belkacem Amani, Paradou, Hydra. Its phone number is +213 44 01 18 69, and the consular section answers on +213 44 01 19 25.'],
      ['Which consulates are there in Oran?', 'We show four: France, Spain, Turkey and Morocco.'],
      ['Is there an Excel file of the embassies in Algeria?', 'Yes, on this page, with one line per office. The same data is available in CSV and JSON.'],
    ],
    method: 'Method', methodP: [
      ['The base is ', ['the list of foreign representations in Algeria', U.mfa], ' of the Algerian Ministry of Foreign Affairs, read on 1 January 2027: 93 embassies and 13 consulates.'],
      ['We then looked for the official page of each country. When it gives contact details, we follow it. For Poland, Romania, Bulgaria and Greece, we read a European Union page. For 47 offices we could not read a complete page: their contact details come from the ministry’s list, and the line says so.'],
      ['We rewrote the phone numbers in international format. For each email shown, we checked that the domain announces a mail server. Country names follow the ministry’s list.'],
    ],
    limits: 'Limits', limitsP: [['This page is not an official document. Symloop is not connected to any embassy and cannot act on a visa file.'], ['We called no number and wrote to no address. We did not look for honorary consulates.'], ['We give no opening hours, no fees, no list of documents, no visa advice and no names of people.']],
    fix: 'Report a mistake', fixP: 'Has an address or a number changed? Write to us with the link to the official page.',
    related: [['Embassies of Algeria in the world', WORLD], ['Algerian consulates in France', CONS], ['Airports in Algeria', AIR], ['The Algerian ministries and their websites', '/liste-ministeres-algerie-sites-officiels-noms-arabe-francais-anglais-excel-json/'], ['Algerian phone codes', '/indicatif-telephonique-algerie-wilaya-format-numero-excel-json/'], ['Mobile apps: what Symloop builds', '/services/mobile/'], ['All our verified lists', '/tech-algerie/']], home: 'Home',
  },
  ar: {
    seoTitle: 'السفارات الأجنبية في الجزائر: العناوين وأرقام الهاتف',
    seoDescription: 'قائمة السفارات الأجنبية في الجزائر: 98 سفارة و14 قنصلية في الجزائر العاصمة ووهران وعنابة. العنوان والهاتف والصفحة الرسمية، مع ملفات Excel وCSV وJSON.',
    keywords: 'السفارات الأجنبية في الجزائر, قائمة السفارات في الجزائر, سفارة الجزائر العاصمة, سفارة فرنسا بالجزائر, سفارة إيطاليا بالجزائر, سفارة كندا بالجزائر, قنصلية وهران, ambassades en algérie',
    title: 'السفارات الأجنبية في الجزائر: عناوين وأرقام هاتف 98 سفارة و14 قنصلية',
    lead: 'تعرض قائمة وزارة الشؤون الخارجية الجزائرية 93 سفارة و13 قنصلية أجنبية في الجزائر، ووجدنا ستة مقرات أخرى. اكتب اسم بلد لتجد العنوان والهاتف والصفحة الرسمية، حسب قراءتنا يوم 1 جانفي 2027.',
    verified: 'تاريخ التحقق', by: 'صفحة تنشرها Symloop، وهي شركة خاصة', nb: '98 سفارة و14 قنصلية',
    search: 'البلد أو المدينة أو البلدية', try: ['فرنسا', 'إيطاليا', 'كندا', 'وهران'],
    local: 'يجري البحث داخل متصفحك، ولا يُرسل أي شيء.',
    all: 'المقرات الـ112 حسب القارات. افتح قسماً، أو ابحث في الخانة أعلاه.', hits: (n) => `عدد المقرات المطابقة: ${n}.`, none: (x) => `لم نجد أي مقر يطابق «${x}». جرّب اسم البلد.`,
    cont: { af: 'إفريقيا', eu: 'أوروبا', as: 'آسيا والشرق الأوسط', am: 'الأمريكتان' }, posts: (n) => `عدد المقرات: ${n}`,
    kind: { E: 'سفارة', G: 'قنصلية عامة', C: 'قنصلية' },
    page: 'الصفحة الرسمية', eu: 'صفحة الاتحاد الأوروبي', source: 'اقرأ المصدر', from: 'وسيلة الاتصال من قائمة الوزارة الجزائرية.', list: 'تذكر قائمة الوزارة', isNew: 'هذا المقر غير موجود في قائمة الوزارة.',
    note: {
      ma: 'مغلقة منذ 27 أوت 2021 بعد قطع العلاقات الدبلوماسية. نعرض القنصليات الثلاث على حدة.', 'ma-alger': 'مفتوحة حسب الصحافة في ماي 2026. لم نتمكن من قراءة الصفحة الرسمية المغربية.', 'ma-oran': 'مفتوحة حسب الصحافة في ماي 2026. لم نتمكن من قراءة الصفحة الرسمية المغربية.', 'ma-sba': 'مفتوحة حسب الصحافة في ماي 2026. لم نتمكن من قراءة الصفحة الرسمية المغربية.',
      ae: 'قطعت الجزائر علاقاتها الدبلوماسية مع هذا البلد يوم 10 سبتمبر 2026، لذلك لا نعرض وسائل الاتصال.', ec: 'ما زالت في قائمة الوزارة. لكن جريدة عمومية إكوادورية كتبت أن هذه السفارة أنهت نشاطها في 2019، لذلك لا نعرض وسائل الاتصال.', et: 'أعلنت الصحافة إغلاقها في سبتمبر 2021. لم نتمكن من التحقق من وضعها الحالي: اتصل أولاً.',
      sk: 'افتُتحت يوم 9 سبتمبر 2026. لم نجد عنواناً منشوراً.', ni: 'افتُتحت يوم 14 نوفمبر 2024. لم نجد عنواناً منشوراً.',
      gb: 'لا تنشر الصفحة الرسمية رقم هاتف. تقترح استمارة للاتصال، والزيارة بموعد.', 'fr-alger': 'لم تعد الصفحة الرسمية تنشر رقم هاتف. تقترح استمارة على الإنترنت.', 'fr-annaba': 'تشمل قسنطينة أيضاً. لم تعد الصفحة الرسمية تنشر رقم هاتف.', 'fr-oran': 'الرقم الذي تعرضه القنصلية رقم في فرنسا.', fr: 'للتأشيرة أو جواز السفر انظر القنصليات العامة الثلاث.',
      ro: 'تذكر صفحة أخرى للاتحاد الأوروبي عنواناً مختلفاً: 27 Rue de Chenoua في حيدرة. تحقق قبل أن تتنقل.', hu: 'المكتب القنصلي: 29 Rue Ismaïl Chaalal، هاتف +213 23 52 69 79.', eg: 'القسم القنصلي: +213 23 05 47 21.', br: 'القسم القنصلي: +213 23 05 28 13.', in: 'القسم القنصلي: +213 44 01 19 25.', cn: 'هذا رقم المراسم. الوثائق القنصلية: +213 23 46 90 17.',
      tn: 'يذكر دليل رسمي تونسي من سنة 2024 رقماً آخر: +213 21 69 13 88.', 'tn-annaba': 'يذكر دليل رسمي تونسي من سنة 2024 رقماً آخر: +213 38 86 45 68.', 'tn-tebessa': 'يذكر دليل رسمي تونسي من سنة 2024 رقماً آخر: +213 37 48 48 32.', so: 'افتُتح مقر جديد في الجزائر العاصمة في أوت 2025، وقد يكون العنوان تغيّر.',
      ci: 'يعرض موقع السفارة، وآخر تحديث له في 2022، رقماً آخر: +213 21 69 28 28.', mz: 'تعرض وزارة موزمبيق رقماً آخر: +213 21 91 94 15.', ch: 'لم ننقل البريد الإلكتروني: في العنوان المطبوع في القائمة خطأ كتابة.', cm: 'لم ننقل البريد الإلكتروني: في العنوان المطبوع في القائمة خطأ كتابة.', iq: 'لم ننقل البريد الإلكتروني: نطاقه لا يعلن عن أي خادم بريد.',
    },
    download: 'تحميل القائمة', free: 'سطر لكل مقر: البلد بثلاث لغات، والمدينة والبلدية والعنوان وأرقام الهاتف والبريد والصفحة الرسمية والمصدر. يمكن استعمال الملف بحرية مع رابط إلى هذه الصفحة.',
    hCom: 'في أي بلديات العاصمة توجد السفارات؟', pCom: (a, b, n) => `في حيدرة ${a} سفارة وفي الأبيار ${b}، من أصل ${n} سفارة نعرض عنوانها. اضغط على بلدية لترى القائمة. اعتمدنا البلدية المكتوبة في العنوان، ولم نتحقق منها على خريطة.`,
    hAvant: 'قبل أن تتصل أو تتنقل', pAvant: [
      ['عمل السفارة غير عمل القنصلية. للتأشيرة أو جواز السفر أو وثائق الحالة المدنية ابحث عن القنصلية أو القسم القنصلي. ولا تستقبل بلدان عدة الزوار إلا بموعد.'],
      ['ثلاثة أسطر تحتاج إلى انتباه خاص. سفارة المغرب ', ['أُغلقت يوم 27 أوت 2021', U.ma], '، لكن ', ['قنصلياته الثلاث كانت ما تزال مفتوحة', U.mc], ' في ماي 2026. وقطعت الجزائر علاقاتها مع الإمارات العربية المتحدة ', ['يوم 10 سبتمبر 2026', U.ae], '. أما سفارة إثيوبيا ', ['فأعلنت إغلاقها في 2021', U.et], '، ولا نعرف وضعها الحالي.'],
      ['سفارتان حديثتان ليس لهما عنوان منشور بعد: ', ['سلوفاكيا', U.sk], ' و', ['نيكاراغوا', U.ni], '. وتذكر الصحافة أيضاً سيراليون ورواندا. لم نجد لهما صفحة رسمية فيها عنوان، لذلك لا تظهران في القائمة.'],
      ['الاتحاد الأوروبي ليس بلداً، لكن له تمثيلاً في الجزائر العاصمة: تقع ', ['بعثته', U.eu], ' في الأبيار، وهاتفها +213 23 05 13 00.'],
    ],
    hDiff: 'حين تختلف قائمة الوزارة مع السفارة', pDiff: (n) => `فتحنا الصفحة الرسمية لكل بلد كلما أمكن ذلك. وفي ${n} حالة تعطي الصفحة عنواناً أو رقماً مختلفاً عن القائمة. نتبع السفارة حينها، ونُبقي النسخة الأخرى بجانبها.`,
    diff: [
      ['الأردن، أوغندا، باكستان، البرتغال، بوركينا فاسو، تركيا، السنغال، تشيلي، صربيا، كرواتيا، كينيا، مالطا، مصر، النمسا', 'تعطي الصفحة الرسمية عنواناً آخر في العاصمة.'],
      ['قنصلية إسبانيا في العاصمة', 'تقع في 10 Rue Reda Hohou بالجزائر الوسطى حسب صفحتها. وما زالت قائمة الوزارة تذكر Chemin El Bakri في بن عكنون.'],
      ['قنصلية تركيا في وهران', 'لها موقع رسمي لكنها غير موجودة في القائمة. وكذلك سفارات سلوفينيا وكازاخستان وبوروندي.'],
      ['مواقع السفارات', 'تطبع القائمة 37 عنوان موقع. وأسماء 19 منها، كما هي مكتوبة، لا تقود إلى أي خادم.'],
      ['البريد الإلكتروني', 'من بين 103 عناوين في القائمة، لا تستطيع 7 عناوين استقبال الرسائل لأن نطاقها لا يعلن عن أي خادم بريد. وفي عنوان سفارة كندا خطأ كتابة: internactional بدل international.'],
    ],
    hDev: 'إدخال هذه القائمة في تطبيق', pDev: 'تحتاج وكالة السفر أو شركة التأمين أو خدمة مرافقة المغتربين سريعاً إلى هذه المعلومات. هذا ما نحسب حسابه حين نبني أداة من هذا النوع.',
    dev: [
      ['صيغة واحدة للهاتف', 'تكتب القائمة 021.98 أو 00213 أو (+213) أو +213 (0). احفظ الرقم بالصيغة الدولية، واحذف الصفر الذي يلي رمز البلد.'],
      ['الرقم بعد الخط المائل رقم ثانٍ', 'تختصر القوائم الرسمية الأرقام كثيراً، مثل 023.47.22.22 / 21.21. أعد بناء الرقم كاملاً قبل حفظه.'],
      ['سفارة، قنصلية، قسم قنصلي', 'هذه ثلاث جهات مختلفة. أعطِ كل واحدة نوعاً، وإلا اتصل المسافر بالمصلحة الخطأ.'],
      ['مصدر كل معلومة وتاريخها', 'قد يعطي مصدران جادّان عنوانين. احفظ الاثنين مع تاريخ القراءة، واعرض الأقرب إلى السفارة.'],
      ['حالة منفصلة', 'مفتوحة، مغلقة، علاقات مقطوعة، تحتاج إلى تأكيد: قد يبقى العنوان نفسه وتتغير الحالة في يوم واحد.'],
      ['افحص الروابط كل شهر', 'كثيراً ما يتغير عنوان موقع السفارة حين تجدد وزارة بلدها موقعها. يكشف الفحص الآلي الصفحة التي توقفت عن الإجابة.'],
      ['افحص البريد الإلكتروني أيضاً', 'لا تصل الرسالة إلى نطاق ليس له خادم بريد. يجري الفحص قبل الإرسال ولا يكتب إلى أحد.'],
      ['رمز البلد لا اسمه', 'Angleterre وUnited Kingdom وUK وبريطانيا تدل على السفارة نفسها. يجمعها الرمز GB، ويقبلها البحث كلها.'],
    ],
    js: 'تحويل رقم جزائري إلى الصيغة الدولية بلغة JavaScript', jsP: 'تقرأ الدالة أشكال الكتابة الموجودة في القائمة الرسمية، ومنها الأرقام المختصرة بعد خط مائل.',
    pub: ['هل تنظم الأسفار أو ملفات التأشيرة؟ اقرأ ', ['كيف تحتفظ بملف واحد لكل رحلة من عرض السعر إلى جواز السفر', TRIP], '. وهل يكتب زبائنك بثلاث لغات؟ انظر ', ['كيف تبني موقعاً بالعربية والفرنسية والإنجليزية', LANG], '.'],
    sym: 'تبني Symloop تطبيقات iOS وAndroid ومنصات ويب وبرامج حسب الطلب وأنظمة ذكاء اصطناعي، من الجزائر العاصمة وسطيف، وقد سلّمت أكثر من 100 مشروع. توافق على نطاق عمل مكتوب قبل البدء، وترى عرضاً للتقدم كل أسبوعين، وتكون الشيفرة والحسابات باسمك.', cta: 'تحدث معنا عن مشروعك',
    faqT: 'أسئلة شائعة',
    faq: () => [
      ['كم عدد السفارات في الجزائر؟', 'عرضت قائمة وزارة الشؤون الخارجية الجزائرية 93 سفارة يوم 1 جانفي 2027. ووجدنا خمس سفارات أخرى: سلوفينيا وكازاخستان وبوروندي وسلوفاكيا ونيكاراغوا. يشمل مجموع 98 أيضاً المغرب، وسفارته مغلقة، والإمارات العربية المتحدة التي قطعت الجزائر علاقاتها معها.'],
      ['أين تقع السفارة الفرنسية في الجزائر؟', 'في 25 Chemin Abdelkader Gadouche بحيدرة. رقم الهاتف +213 21 98 17 17. وتقع القنصلية العامة في العاصمة بالعنوان نفسه، وتوجد قنصليتان أخريان في وهران وعنابة.'],
      ['أين تقع السفارة الإيطالية في الجزائر؟', 'في 18 Rue Ouidir Amellal بالأبيار. رقم الهاتف +213 23 05 14 34.'],
      ['أين تقع السفارة الكندية في الجزائر؟', 'في 18 Rue Mustapha Khalef ببن عكنون. رقم الهاتف +213 770 08 30 00.'],
      ['أين تقع السفارة الإسبانية وقنصلياتها في الجزائر؟', 'السفارة في 3 Chemin Youcef Ziryab بالعاصمة. والقنصلية العامة في العاصمة في 10 Rue Reda Hohou، وفي وهران في 7 Rue Mohamed Benabdeslem.'],
      ['أين تقع السفارة التركية في الجزائر؟', 'في 8 Rue Balzac بالأبيار. رقم الهاتف +213 20 40 77 63. وتوجد قنصلية عامة في وهران، هاتفها +213 40 53 21 50.'],
      ['ما القنصليات الموجودة في وهران؟', 'نعرض أربع قنصليات: فرنسا وإسبانيا وتركيا والمغرب.'],
      ['هل يوجد ملف Excel للسفارات الأجنبية في الجزائر؟', 'نعم، في هذه الصفحة، وفيه سطر لكل مقر. والبيانات نفسها متوفرة بصيغتي CSV وJSON.'],
    ],
    method: 'المنهجية', methodP: [
      ['الأساس هو ', ['قائمة الممثليات الأجنبية في الجزائر', U.mfa], ' التي تنشرها وزارة الشؤون الخارجية الجزائرية، قرأناها يوم 1 جانفي 2027: 93 سفارة و13 قنصلية.'],
      ['ثم بحثنا عن الصفحة الرسمية لكل بلد. حين تذكر وسيلة اتصال نتبعها. وقرأنا صفحة للاتحاد الأوروبي بالنسبة إلى بولندا ورومانيا وبلغاريا واليونان. ولم نتمكن من قراءة صفحة كاملة لـ47 مقراً: معلوماتها من قائمة الوزارة، ويذكر السطر ذلك.'],
      ['أعدنا كتابة أرقام الهاتف بالصيغة الدولية. وتحققنا من أن نطاق كل بريد معروض يعلن عن خادم بريد. وتتبع أسماء البلدان قائمة الوزارة.'],
    ],
    limits: 'الحدود', limitsP: [['هذه الصفحة ليست وثيقة رسمية. وليست لشركة Symloop صلة بأي سفارة، ولا يمكنها التدخل في أي ملف تأشيرة.'], ['لم نتصل بأي رقم ولم نكتب إلى أي عنوان. ولم نبحث عن القنصليات الشرفية.'], ['لا نذكر أوقات الاستقبال ولا الرسوم ولا قائمة الوثائق ولا نصيحة بشأن التأشيرة ولا أسماء أشخاص.']],
    fix: 'الإبلاغ عن خطأ', fixP: 'تغيّر عنوان أو رقم؟ اكتب إلينا مع رابط الصفحة الرسمية.',
    related: [['سفارات الجزائر في العالم', WORLD], ['قنصليات الجزائر في فرنسا', CONS], ['مطارات الجزائر', AIR], ['الوزارات الجزائرية ومواقعها', '/liste-ministeres-algerie-sites-officiels-noms-arabe-francais-anglais-excel-json/'], ['رموز الهاتف في الجزائر', '/indicatif-telephonique-algerie-wilaya-format-numero-excel-json/'], ['تطبيقات الهاتف: ما تبنيه Symloop', '/services/mobile/'], ['كل قوائمنا الموثقة', '/tech-algerie/']], home: 'الرئيسية',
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
const ltr = (s) => s.split(/((?:[a-z0-9-]+\.)+(?:dz|com|fr)\b|\+213 \(0\)|\(\+213\)|\+\d[\d ]{4,}\d|\+213\b|0\d\d\.[\d. /]+\d|00213|\d{1,3} (?:bis )?(?:Rue|Chemin|Avenue) [A-Z][A-Za-zïéè]*(?: [A-Z][A-Za-zïéè]+)*(?: de [A-Z][a-z]+)?|Chemin El Bakri|United Kingdom|Angleterre|\bUK\b|\bGB\b|internactional|international|\(0\)|Symloop|Excel|JSON|CSV|iOS|Android)/).map((x, i) => (i % 2 ? <bdi key={i} dir="ltr" style={{ whiteSpace: x.length < 24 ? 'nowrap' : 'normal' }}>{x}</bdi> : x));

export default function Page({ locale }) {
  const L = ['fr', 'en', 'ar'].includes(locale) ? locale : 'fr';
  const t = T[L]; const rtl = L === 'ar'; const faq = t.faq();
  const [q, setQ] = useState('');
  const hit = useMemo(() => search(q), [q]);
  const base = `https://symloop.com${L === 'en' ? '' : `/${L}`}/${SLUG}/`;
  const colon = L === 'fr' ? '\u00a0: ' : ': ';
  const flat = (x) => x.map((y) => (typeof y === 'string' ? ltr(y) : y[1][0] !== '/' ? <a key={y[1]} href={y[1]} rel="noopener" target="_blank" style={A}>{ltr(y[0])}</a> : <Link key={y[1]} href={y[1]} style={A}>{y[0]}</Link>));
  const say = !hit ? t.all : hit.length ? t.hits(hit.length) : t.none(q.trim());
  const show = (x) => { setQ(x); document.getElementById('chercher')?.scrollIntoView({ block: 'start' }); };
  const grey = { fontSize: 14.5, color: 'rgba(255,255,255,.7)' };
  const row = (r) => (<li key={r.id} id={`p-${r.id}`}>
    <div><h3>{label(r, L, t)}</h3>{r.address ? <p><bdi dir="ltr">{r.address}</bdi></p> : null}{t.note[r.id] ? <p style={grey}>{ltr(t.note[r.id])}</p> : null}{r.isNew && r.address ? <p style={grey}>{t.isNew}</p> : null}
      {r.listAddress || r.listPhone ? <p style={grey}>{t.list}{colon}{r.listAddress ? <bdi dir="ltr">{r.listAddress}</bdi> : null}{r.listAddress && r.listPhone ? (rtl ? '، ' : ', ') : null}{r.listPhone ? <bdi dir="ltr" style={{ whiteSpace: 'nowrap' }}>{r.listPhone}</bdi> : null}.</p> : null}</div>
    <div>{r.phones.length ? <p>{r.phones.map((x, i) => (<span key={x}>{i ? <br /> : null}<a href={`tel:${x.replace(/ /g, '')}`} style={A}><bdi dir="ltr" style={{ whiteSpace: 'nowrap' }}>{x}</bdi></a></span>))}</p> : null}
      {r.email ? <p><a href={`mailto:${r.email}`} style={{ ...A, overflowWrap: 'anywhere' }}><bdi dir="ltr">{r.email}</bdi></a></p> : null}
      {r.url ? <p><a href={r.url} rel="noopener" target="_blank" style={A}>{r.src === '0' ? t.source : r.src === 'U' ? t.eu : t.page}</a></p> : null}
      {r.src === 'L' ? <p style={grey}>{t.from}</p> : null}</div>
  </li>);
  const structuredData = [
    { '@context': 'https://schema.org', '@type': 'Dataset', name: t.title, description: t.seoDescription, url: base, inLanguage: ['fr', 'en', 'ar'], dateModified: VERIFIED_ON, isAccessibleForFree: true, license: `https://symloop.com/fr/${SLUG}/`, creator: { '@type': 'Organization', name: 'Symloop', url: 'https://symloop.com/' }, isBasedOn: [U.mfa], distribution: FILES.map(([n, f, k]) => ({ '@type': 'DataDownload', name: n, encodingFormat: k, contentUrl: `https://symloop.com${f}` })) },
    { '@context': 'https://schema.org', '@type': 'ItemList', name: t.title, numberOfItems: POSTS.length, itemListOrder: 'https://schema.org/ItemListUnordered', itemListElement: POSTS.map((r, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': r.type === 'E' ? 'Embassy' : 'GovernmentOffice', name: label(r, L, t), ...(r.url && r.src !== '0' ? { url: r.url } : {}), ...(r.phones.length ? { telephone: r.phones[0] } : {}), address: { '@type': 'PostalAddress', ...(r.address ? { streetAddress: r.address } : {}), addressLocality: CITIES[r.city].fr, addressCountry: 'DZ' } } })) },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([a, b]) => ({ '@type': 'Question', name: a, acceptedAnswer: { '@type': 'Answer', text: b } })) },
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
            <label htmlFor="uq" style={{ display: 'block', margin: '0 0 8px', fontSize: 17 }}>{t.search}</label>
            <input id="uq" className="un-f" type="search" dir="auto" value={q} onChange={(e) => setQ(e.target.value)} autoComplete="off" spellCheck={false} />
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, margin: '10px 0 0' }}>{t.try.map((x) => (<button key={x} type="button" className="un-b" onClick={() => setQ(x)}><bdi>{x}</bdi></button>))}</div>
            <div role="status" style={{ margin: '18px 0 4px' }}><p style={{ ...S.p, margin: '0 0 4px' }}>{say}</p></div>
            <p style={{ ...S.small, fontSize: 14 }}>{t.local}</p>
          </section>

          <div id="liste" style={{ marginTop: 14 }}>{hit ? <ul className="un-l">{hit.map(row)}</ul> : CONTS.map((c) => { const rs = POSTS.filter((r) => r.cont === c); return (<details key={c} className="un-c" id={`c-${c}`}><summary>{t.cont[c]}<span>{t.posts(rs.length)}</span></summary><ul className="un-l">{rs.map(row)}</ul></details>); })}</div>

          <div style={{ margin: '40px 0 0' }}>
            <strong style={{ fontWeight: 500, fontSize: 17 }}>{t.download}</strong>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, margin: '12px 0 10px' }}>{FILES.map(([n, f]) => (<a key={f} href={f} download style={S.btn}>{n}</a>))}</div>
            <p style={{ ...S.small, fontSize: 14.5, maxWidth: 720 }}>{t.free}</p>
          </div>

          <section id="communes"><h2 style={S.h2}>{t.hCom}</h2><p style={S.p}>{t.pCom(inCommune('Hydra'), inCommune('El Biar'), placed.length)}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, margin: '16px 0 0' }}>{Object.keys(COMMUNES).map((c) => (<button key={c} type="button" className="un-b" onClick={() => show(rtl ? COMMUNES[c] : c)}><bdi>{rtl ? COMMUNES[c] : c}</bdi>{' '}<bdi style={{ color: 'rgba(255,255,255,.7)' }}>{inCommune(c)}</bdi></button>))}</div></section>

          <section id="avant"><h2 style={S.h2}>{t.hAvant}</h2>{t.pAvant.map((x, i) => (<p key={i} style={S.p}>{flat(x)}</p>))}</section>

          <section id="differences"><h2 style={S.h2}>{t.hDiff}</h2><p style={S.p}>{t.pDiff(DIFF)}</p>
            <dl style={{ margin: '14px 0 0', maxWidth: 760 }}>{t.diff.map(([a, b]) => (<div key={a} style={{ padding: '14px 0', borderTop: '1px solid rgba(255,255,255,.12)' }}><dt style={{ fontSize: 16.5, fontWeight: 500, margin: '0 0 4px' }}>{a}</dt><dd style={{ margin: 0, fontSize: 15.5, lineHeight: 1.65, color: 'rgba(255,255,255,.8)' }}>{ltr(b)}</dd></div>))}</dl></section>

          <section id="logiciel-ou-application"><h2 style={S.h2}>{t.hDev}</h2><p style={S.p}>{t.pDev}</p>
            <dl style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,360px),1fr))', gap: '22px 40px', margin: '22px 0 28px' }}>{t.dev.map(([a, b]) => (<div key={a}><dt style={{ fontSize: 17, fontWeight: 500, margin: '0 0 5px' }}>{a}</dt><dd style={{ margin: 0, fontSize: 15.5, lineHeight: 1.65, color: 'rgba(255,255,255,.78)' }}>{Array.isArray(b) ? flat(b) : ltr(b)}</dd></div>))}</dl>
            <h3 style={H3}>{t.js}</h3><p style={S.p}>{t.jsP}</p><pre dir="ltr" tabIndex={0} style={PRE}><code>{JS}</code></pre>
            <p style={S.p}>{flat(t.pub)}</p><p style={S.p}>{t.sym}</p><p style={{ margin: '20px 0 0' }}><Link href="/contact/" style={{ ...S.btn, background: GOLD, color: '#000' }}>{t.cta}</Link></p></section>

          <section><h2 style={S.h2}>{t.faqT}</h2>{faq.map(([a, b]) => (<div key={a} style={{ borderTop: '1px solid rgba(255,255,255,.12)', padding: '18px 0' }}><h3 style={{ fontSize: 18, fontWeight: 500, margin: '0 0 8px' }}>{a}</h3><p style={{ ...S.p, margin: 0 }}>{ltr(b)}</p></div>))}</section>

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
