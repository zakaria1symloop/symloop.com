// /ambassades-algerie-dans-le-monde-adresses-telephones-consulats-decalage-horaire-excel-json/ — source page: Algerian embassies, consulates outside France and permanent missions, with address, phones, email,
// official website and local time, a search by country or city that runs in the browser, Excel, CSV and JSON files. FR / EN / AR. Data: src/data/sources/algeria-embassies-world-2027.js.
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SEO from '../components/SEO';
import { POSTS, VERIFIED_ON } from '../data/sources/algeria-embassies-world-2027';

const SLUG = 'ambassades-algerie-dans-le-monde-adresses-telephones-consulats-decalage-horaire-excel-json';
const CONS = '/consulats-algerie-france-liste-adresses-departements-horaires-excel-json/';
const AG = '/blog/agenda-partage-entreprise-algerie-2027-creneau-commun-salle-voiture-google-outlook-deux-fuseaux/';
const TRIP = '/blog/logiciel-agence-de-voyage-algerie-2027-un-dossier-par-voyage-places-bloquees-acomptes-echeances-fournisseurs-passeports-marge-par-dossier/';
const LANG = '/blog/site-multilingue-algerie-2027-site-web-en-arabe-francais-anglais-une-adresse-par-langue/';
const F = '/data/ambassades-algerie-monde';
const FILES = [['Excel', `${F}.xlsx`, 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'], ['CSV', `${F}.csv`, 'text/csv'], ['JSON', `${F}.json`, 'application/json']];
const U = { mfa: 'https://www.mfa.gov.dz/fr/embassys-locations-list', ma: 'https://www.aljazeera.com/news/2021/8/24/algeria-cuts-diplomatic-ties-with-morocco', ae: 'https://algerie-eco.com/2026/09/10/lalgerie-rompt-ses-relations-diplomatiques-avec-les-emirats-arabes-unis/', bog: 'https://bogota.gov.co/mi-ciudad/habitat/indicativo-bogota-llama-desde-y-hacia-la-ciudad-y-las-regiones' };
const CONTS = ['af', 'eu', 'as', 'am', 'oc'];
const COUNT = Object.fromEntries([['E', POSTS.filter((r) => r.type === 'E').length], ...CONTS.map((c) => [c, POSTS.filter((r) => r.type === 'E' && r.cont === c).length])]);
const norm = (s) => s.normalize('NFD').replace(/[\u0300-\u036f\u064B-\u065F]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/œ/g, 'oe').replace(/ı/g, 'i').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const plainAr = (s) => (s === 'بالقاهرة' ? 'القاهرة' : s.slice(1));
// two groups of names: the city (and its other spellings), the country (and its other names)
const KEYS = POSTS.map((r) => [r.city.fr, r.city.en, plainAr(r.city.ar), r.city.ar, r.country.fr, r.country.en, r.country.ar, `ب${r.country.ar}`, r.cc, ...r.alias.split(' ')].filter(Boolean).map(norm));
const FULL = POSTS.map((r) => norm(`${r.city.fr} ${r.city.en} ${plainAr(r.city.ar)} ${r.country.fr} ${r.country.en} ${r.country.ar} ${r.alias}`));
// words people type before the place: "ambassade d'Algérie au Canada", "السفارة الجزائرية في كندا"
const SKIP = new Set("ambassade ambassades consulat consulats general mission algerie algerien algerienne d de du des l la le les a au aux en the of in to embassy embassies consulate consulates algeria algerian adresse telephone numero address phone سفاره السفاره سفارات قنصليه القنصليه العامه الجزائر الجزائريه للجزائر عنوان رقم هاتف في ب".split(' ').map(norm));
const search = (raw) => {
  const q = norm(raw); if (!q) return null; if (q.length < 2) return [];
  const words = q.split(' '); const kept = words.filter((w) => !SKIP.has(w));
  for (const x of [q, kept.join(' ')]) {
    if (!x) continue;
    const exact = POSTS.filter((_, i) => KEYS[i].includes(x)); if (exact.length) return exact;
  }
  const w = kept.length ? kept : words; if (w.join('').length < 2) return [];
  return POSTS.filter((_, i) => { const f = ` ${FULL[i]}`; return w.every((y) => f.includes(` ${y}`)); });
};
const JS = `// DATA = ambassades-algerie-monde.json
function officesIn(countryCode, now = new Date()) {
  return DATA.posts
    .filter(p => p.country === countryCode.toUpperCase())
    .map(p => ({
      type: p.type, city: p.city.en, phone: p.phones[0] ?? null,
      localTime: new Intl.DateTimeFormat('en-GB', {
        timeZone: p.time_zone, weekday: 'short', hour: '2-digit', minute: '2-digit',
      }).format(now),
    }));
}`;
const DATE = { fr: '1er janvier 2027', en: '1 January 2027', ar: '1 جانفي 2027' };

const T = {
  fr: {
    seoTitle: 'Ambassade d’Algérie : adresses et téléphones, 98 pays',
    seoDescription: 'Ambassade d’Algérie dans 98 pays : adresse, téléphone, courriel, site officiel et heure sur place. 25 consulats hors de France. Recherche, Excel, CSV et JSON.',
    keywords: 'ambassade d’algérie, ambassade algérie, liste des ambassades d’algérie, ambassade d’algérie adresse, consulat d’algérie, ambassade algérienne à l’étranger, embassy of algeria, سفارة الجزائر',
    title: 'Ambassade d’Algérie : adresses, téléphones et sites officiels dans 98 pays',
    lead: 'Les sites officiels affichent 98 ambassades d’Algérie, 25 consulats hors de France et 2 missions permanentes, lus le 1er janvier 2027. Tapez un pays ou une ville : vous obtenez l’adresse, le téléphone, le site et l’heure sur place.',
    verified: 'Vérifié le', by: 'Page publiée par Symloop, société privée', nb: '125 postes, 98 pays',
    search: 'Pays ou ville', try: ['Canada', 'Istanbul', 'Allemagne', 'Tunis'],
    local: 'La recherche se fait dans votre navigateur. Rien n’est envoyé.',
    all: 'Les 125 postes, par continent. Ouvrez une partie, ou cherchez ci-dessus.', hits: (n) => (n === 1 ? '1 poste trouvé.' : `${n} postes trouvés.`), none: (x) => `Aucun poste trouvé pour « ${x} ». Essayez le nom du pays.`,
    cont: { af: 'Afrique', eu: 'Europe', as: 'Asie et Moyen-Orient', am: 'Amériques', oc: 'Océanie' }, posts: (n) => (n === 1 ? '1 poste' : `${n} postes`),
    name: (r) => { const c = r.city.fr; const a = /^Le /.test(c) ? `au ${c.slice(3)}` : c === 'Koweït' ? 'au Koweït' : `à ${c}`; return `${{ E: 'Ambassade d’Algérie', G: 'Consulat général d’Algérie', C: 'Consulat d’Algérie', B: 'Bureau consulaire d’Algérie', M: 'Mission permanente d’Algérie' }[r.type]} ${a}`; },
    none2: 'Aucun contact trouvé sur les sites officiels.', site: 'Site officiel', time: 'Sur place', same: 'même heure qu’à Alger', gap: 'Alger ', inJan: 'en janvier', inJul: 'en juillet',
    note: {
      rabat: 'Pays sans relations diplomatiques avec l’Algérie depuis le 24 août 2021. Nous n’affichons donc pas de contact. Voir les consulats ci-dessous.', abudhabi: 'Pays sans relations diplomatiques avec l’Algérie depuis le 10 septembre 2026. Nous n’affichons donc pas de contact.', dubai: 'Relations diplomatiques rompues le 10 septembre 2026. Nous n’avons pas trouvé d’annonce officielle sur l’accueil du consulat : appelez avant tout déplacement.',
      bratislava: 'Absente de la liste du ministère. Lue sur son propre site.', ljubljana: 'Absente de la liste du ministère. Lue sur son propre site.', sanfrancisco: 'Absent de la liste du ministère. Lu sur son propre site, qui ne donne pas de téléphone.',
      djibouti: 'Le site affiche l’adresse de l’ambassade à Zagreb. Nous ne la reprenons pas.', casablanca: 'Contact de la liste du ministère. Le site du poste affiche ceux du consulat de Strasbourg.', dakar: 'Courriel non repris : son nom de domaine mène aujourd’hui à un site sans rapport.', ottawa: 'Section consulaire : 435 Avenue Daly, +1 613 789 5823.', rome: 'Section consulaire : Via Barnaba Oriani 26, +39 06 808 4141.', canberra: 'La liste du ministère donne une autre adresse : 29 Cobbadah Street.', havana: 'Courriel non repris : son domaine n’annonce aucun serveur de messagerie.', nouakchott: 'Courriel non repris : son domaine n’annonce aucun serveur de messagerie.', alicante: 'Courriel non repris : le nom de domaine publié n’existe pas.', nouadhibou: 'Courriel non repris : l’adresse publiée semble contenir une faute de frappe.',
      paris: 'Pour les démarches, voyez les 18 consulats en France.',
    },
    download: 'Télécharger la liste', free: 'Une ligne par poste : pays et ville en trois langues, adresse, téléphones, courriel, site, fuseau horaire. Libre de réutilisation, avec un lien vers cette page.',
    hAvant: 'Avant d’appeler ou de vous déplacer', pAvant: [
      ['Vous habitez en France ? Les démarches passent par un consulat, et le vôtre dépend de votre département. Notre autre page donne ', ['les 18 consulats d’Algérie en France', CONS], '.'],
      ['Deux ambassades de la liste se trouvent dans des pays avec lesquels l’Algérie n’a plus de relations diplomatiques. La rupture avec le Maroc date du 24 août 2021 ; le ministre avait alors précisé que ', ['les consulats restaient ouverts', U.ma], '. Celle avec les Émirats arabes unis ', ['date du 10 septembre 2026', U.ae], '.'],
      ['Regardez l’heure sur place avant de téléphoner. L’Algérie garde la même heure toute l’année, alors que beaucoup de pays changent : l’écart avec Berlin est nul en janvier et d’une heure en juillet.'],
      ['Une ligne de cette liste ne prouve pas que le poste reçoit du public ce jour-là. Des fermetures existent, et certains pays sont en guerre. Appelez d’abord.'],
    ],
    hSite: 'Reconnaître le site officiel d’une ambassade d’Algérie', pSite: [
      ['Les sites des ambassades suivent aujourd’hui la même règle : « emb », le nom de la ville en anglais, puis mfa.gov.dz, le domaine du ministère. Exemples : embottawa.mfa.gov.dz et embberlin.mfa.gov.dz. Pour un consulat général, le nom commence par « cg », comme cgistanbul.mfa.gov.dz.'],
      ['Nous avons ouvert 94 sites d’ambassade et 20 sites de consulat sous cette forme. Le lien est sous chaque poste.'],
      ['Méfiez-vous des anciennes adresses. Sur les 81 sites imprimés dans la liste du ministère, 16 utilisent un nom de domaine qui n’existe plus. Trois autres, pour Dakar, Yaoundé et Dubaï, mènent à une page sans rapport avec l’ambassade ou le consulat.'],
    ],
    hDiff: 'Quand la liste et le site du poste se contredisent', pDiff: 'Nous avons comparé la liste du ministère avec le site de chaque poste. En cas d’écart, nous avons suivi le site du poste, sauf quand il affichait les coordonnées d’une autre ville.',
    diff: [
      ['Casablanca', 'Le site du consulat général affiche l’adresse et le téléphone de Strasbourg. La liste du ministère donne une adresse à Casablanca : c’est celle que nous montrons.'],
      ['Djibouti', 'Le site de l’ambassade affiche la rue de l’ambassade à Zagreb.'],
      ['Canberra, Dhaka, New Delhi, Addis-Abeba, Abidjan, Bakou, Luanda', 'Deux adresses différentes selon la source. Nous montrons celle du site de l’ambassade.'],
      ['Francfort', 'Numéro 32 de la rue sur le site du consulat, numéro 23 dans la liste du ministère.'],
      ['Bratislava, Ljubljana, San Francisco', 'Ces postes ont leur site officiel, mais ils manquent dans la liste du ministère.'],
      ['Bujumbura, Gaborone, Gao, Sebha, Tripoli (consulat)', 'Aucune des deux sources ne donne de contact.'],
    ],
    hDev: 'Mettre cette liste dans une application', pDev: 'Une agence de voyage, une assurance ou un service pour la diaspora a vite besoin de contacts à l’étranger. Voici ce que nous prévoyons quand nous construisons ce genre d’outil.',
    dev: [
      ['Un seul format de téléphone', 'Les sites écrivent 00, +, (0) ou rien. Gardez le numéro en format international, avec l’indicatif du pays, et affichez-le avec des espaces.'],
      ['Le zéro qui reste, le zéro qui part', 'On enlève le zéro après +31 aux Pays-Bas. On le garde après +39 pour un fixe en Italie. Une règle unique casse un des deux numéros.'],
      ['Des numéros qui changent', ['À Bogota, un fixe se compose désormais avec ', ['601 devant le numéro', U.bog], '. Les sites officiels affichent encore l’ancienne forme. Prévoyez une date de relecture.']],
      ['Un fuseau, pas un nombre d’heures', 'Stockez « Europe/Berlin » et non « +1 ». L’écart avec Alger change deux fois par an dans beaucoup de pays, et le Maroc change d’heure pendant le ramadan.'],
      ['Tester les liens chaque mois', 'Un nom de domaine expiré peut être repris par quelqu’un d’autre. Vérifiez aussi le contenu de la page : elle peut répondre et ne plus être la bonne.'],
      ['Tester aussi les courriels', 'Un domaine sans serveur de messagerie fait échouer l’envoi. Le contrôle est automatique et se fait avant d’envoyer.'],
      ['Un statut à part de l’adresse', 'Ouvert, fermé, à confirmer : un poste peut garder son adresse et ne plus recevoir. Gardez la date et la source du statut.'],
      ['Le code du pays, pas son nom', 'Pays-Bas, Hollande, Netherlands et هولندا désignent le même pays. Le code NL les relie, et la recherche accepte les quatre.'],
    ],
    js: 'Trouver un poste et l’heure sur place en JavaScript', jsP: 'La fonction utilise le fichier JSON de cette page et l’horloge du navigateur. Le changement d’heure est donc pris en compte.',
    pub: ['Votre équipe travaille entre l’Algérie et un autre pays ? Lisez ', ['comment garder un agenda commun sur deux fuseaux', AG], ' et ', ['comment organiser un dossier de voyage du devis au passeport', TRIP], '.'],
    sym: 'Symloop construit des applications iOS et Android, des plateformes web, des logiciels sur mesure et des systèmes d’IA, depuis Alger et Sétif, avec plus de 100 projets livrés. Vous validez un périmètre écrit avant le départ, vous voyez une démonstration toutes les deux semaines, et le code comme les comptes sont à votre nom.', cta: 'Parler de votre projet',
    faqT: 'Questions fréquentes',
    faq: (n) => [
      ['Combien l’Algérie a-t-elle d’ambassades dans le monde ?', `Les sites officiels en affichaient ${n.E} le 1er janvier 2027 : ${n.af} en Afrique, ${n.eu} en Europe, ${n.as} en Asie et au Moyen-Orient, ${n.am} dans les Amériques et ${n.oc} en Océanie. Ce total compte Rabat et Abou Dhabi, malgré la rupture des relations diplomatiques.`],
      ['Où se trouve l’ambassade d’Algérie en France ?', 'Au 50 Rue de Lisbonne, 75008 Paris. Son téléphone est le +33 1 53 93 20 20. Pour un passeport ou un visa, il faut s’adresser au consulat de son département.'],
      ['Où se trouve l’ambassade d’Algérie au Canada ?', 'Au 500 Wilbrod Street, à Ottawa. Son téléphone est le +1 613 789 8505. Il y a aussi un consulat général à Montréal, au 3415 Rue Saint-Urbain.'],
      ['Où se trouve l’ambassade d’Algérie en Allemagne ?', 'À Berlin, Görschstr. 45. Son téléphone est le +49 30 43737 171. Un consulat général se trouve à Francfort.'],
      ['Où se trouve l’ambassade d’Algérie en Turquie ?', 'À Ankara, dans le quartier de Çankaya. Son téléphone est le +90 312 468 77 19. Un consulat général se trouve à Istanbul, au +90 212 356 95 16.'],
      ['Comment savoir si le site d’une ambassade d’Algérie est officiel ?', 'Regardez la fin de l’adresse. Les sites tenus par le ministère finissent par mfa.gov.dz. Quelques ambassades gardent en plus un ancien site sous un autre nom.'],
      ['Existe-t-il un fichier Excel des ambassades d’Algérie ?', 'Oui, sur cette page, avec une ligne par poste. Les mêmes données existent en CSV et en JSON.'],
    ],
    method: 'Méthode', methodP: [
      ['La base est ', ['la liste des représentations algériennes à l’étranger', U.mfa], ' du ministère des Affaires étrangères, lue le 1er janvier 2027 : 96 ambassades, 24 consulats et 2 missions permanentes.'],
      ['Nous avons ensuite cherché le site de chaque poste sous mfa.gov.dz et ouvert 114 pages d’accueil le même jour. Ce travail a ajouté deux ambassades et un consulat général. Les sites de Caracas et d’Oujda ont refusé notre lecture, et nous n’en avons pas trouvé pour Sanaa : leur contact vient de la liste.'],
      ['Les téléphones sont réécrits par nous au format international. Pour chaque courriel, nous avons vérifié que le domaine annonce un serveur de messagerie. Les écarts d’heure sont calculés pour le 15 janvier et le 15 juillet 2027.'],
    ],
    limits: 'Limites', limitsP: [['Cette page n’est pas un document officiel. Symloop n’est liée à aucune ambassade et ne peut pas intervenir sur un dossier.'], ['Nous n’avons appelé aucun numéro et écrit à aucune adresse. Le site de certains postes n’a pas été mis à jour depuis 2023.'], ['Nous ne donnons ni horaires, ni tarifs, ni liste de pièces, ni conseil sur un visa, ni nom de personne. Les ambassades étrangères installées en Algérie ne sont pas dans cette liste.']],
    fix: 'Signaler une erreur', fixP: 'Une adresse ou un numéro a changé ? Écrivez-nous avec le lien de la page officielle.',
    related: [['Consulats d’Algérie en France', CONS], ['Ambassades étrangères en Algérie', '/ambassades-en-algerie-liste-adresses-telephones-consulats-alger-oran-annaba-excel-json/'], ['Les ministères algériens et leurs sites', '/liste-ministeres-algerie-sites-officiels-noms-arabe-francais-anglais-excel-json/'], ['Jours fériés en Algérie en 2027', '/jours-feries-algerie-2027-calendrier-excel-ics-json/'], ['Indicatifs téléphoniques d’Algérie', '/indicatif-telephonique-algerie-wilaya-format-numero-excel-json/'], ['Site en arabe, français et anglais (guide)', LANG], ['Applications mobiles : ce que Symloop construit', '/services/mobile/'], ['Toutes nos listes vérifiées', '/tech-algerie/']], home: 'Accueil',
  },
  en: {
    seoTitle: 'Embassy of Algeria: addresses and phones in 98 countries',
    seoDescription: 'Embassy of Algeria in 98 countries: address, phone, email, official website and local time, plus 25 consulates outside France. Search, Excel, CSV and JSON.',
    keywords: 'embassy of algeria, algerian embassy, algerian embassy list, algerian embassies in the world, algerian consulate, algerian embassy address, algerian embassy phone number',
    title: 'Embassy of Algeria: addresses, phone numbers and official websites in 98 countries',
    lead: 'The official websites show 98 Algerian embassies, 25 consulates outside France and 2 permanent missions, read on 1 January 2027. Type a country or a city to get the address, the phone number, the website and the local time.',
    verified: 'Verified on', by: 'Page published by Symloop, a private company', nb: '125 offices, 98 countries',
    search: 'Country or city', try: ['United Kingdom', 'Istanbul', 'Canada', 'Washington'],
    local: 'The search runs in your browser. Nothing is sent.',
    all: 'The 125 offices, by continent. Open a part, or search above.', hits: (n) => (n === 1 ? '1 office found.' : `${n} offices found.`), none: (x) => `No office found for “${x}”. Try the name of the country.`,
    cont: { af: 'Africa', eu: 'Europe', as: 'Asia and the Middle East', am: 'The Americas', oc: 'Oceania' }, posts: (n) => (n === 1 ? '1 office' : `${n} offices`),
    name: (r) => `${{ E: 'Embassy of Algeria', G: 'Consulate General of Algeria', C: 'Consulate of Algeria', B: 'Consular office of Algeria', M: 'Permanent Mission of Algeria' }[r.type]} in ${r.city.en}`,
    none2: 'No contact details found on the official websites.', site: 'Official website', time: 'Local time', same: 'same time as Algiers', gap: 'Algiers ', inJan: 'in January', inJul: 'in July',
    note: {
      rabat: 'This country has had no diplomatic relations with Algeria since 24 August 2021, so we show no contact details. See the consulates below.', abudhabi: 'This country has had no diplomatic relations with Algeria since 10 September 2026, so we show no contact details.', dubai: 'Diplomatic relations were cut on 10 September 2026. We found no official notice about the consulate’s services: call before you travel.',
      bratislava: 'Missing from the ministry’s list. Read on its own website.', ljubljana: 'Missing from the ministry’s list. Read on its own website.', sanfrancisco: 'Missing from the ministry’s list. Read on its own website, which gives no phone number.',
      djibouti: 'The website shows the address of the embassy in Zagreb, so we leave it out.', casablanca: 'Contact details from the ministry’s list. The consulate’s own website shows those of the Strasbourg consulate.', dakar: 'Email left out: its domain name now leads to an unrelated website.', ottawa: 'Consular section: 435 Daly Avenue, +1 613 789 5823.', rome: 'Consular section: Via Barnaba Oriani 26, +39 06 808 4141.', canberra: 'The ministry’s list gives another address: 29 Cobbadah Street.', havana: 'Email left out: its domain announces no mail server.', nouakchott: 'Email left out: its domain announces no mail server.', alicante: 'Email left out: the published domain name does not exist.', nouadhibou: 'Email left out: the published address seems to contain a typing error.',
      paris: 'For passports and other paperwork, see the 18 consulates in France.',
    },
    download: 'Download the list', free: 'One line per office: country and city in three languages, address, phones, email, website, time zone. Free to reuse, with a link to this page.',
    hAvant: 'Before you call or travel', pAvant: [
      ['Do you live in France? Paperwork goes through a consulate, and yours depends on your department. Our other page gives ', ['the 18 Algerian consulates in France', CONS], '.'],
      ['Two embassies in the list are in countries with which Algeria no longer has diplomatic relations. The break with Morocco dates from 24 August 2021; the minister said at the time that ', ['consulates would remain open', U.ma], '. The break with the United Arab Emirates ', ['dates from 10 September 2026', U.ae], '.'],
      ['Check the local time before you phone. Algeria keeps the same time all year, while many countries change: Berlin is level with Algiers in January and one hour ahead in July.'],
      ['A line in this list does not prove that the office receives the public that day. Offices close, and some countries are at war. Call first.'],
    ],
    hSite: 'How to recognise the official website of an Algerian embassy', pSite: [
      ['Embassy websites now follow one rule: “emb”, the name of the city in English, then mfa.gov.dz, the ministry’s domain. Examples: embottawa.mfa.gov.dz and embberlin.mfa.gov.dz. For a consulate general the name starts with “cg”, as in cgistanbul.mfa.gov.dz.'],
      ['We opened 94 embassy websites and 20 consulate websites of this form. The link is under each office.'],
      ['Be careful with old addresses. Of the 81 websites printed in the ministry’s list, 16 use a domain name that no longer exists. Three others, for Dakar, Yaoundé and Dubai, lead to a page that has nothing to do with the embassy or consulate.'],
    ],
    hDiff: 'When the list and the office’s own website disagree', pDiff: 'We compared the ministry’s list with the website of each office. When they differed, we followed the office’s website, except when it showed the contact details of another city.',
    diff: [
      ['Casablanca', 'The website of the consulate general shows the address and phone number of Strasbourg. The ministry’s list gives an address in Casablanca, and that is the one we show.'],
      ['Djibouti', 'The embassy’s website shows the street of the embassy in Zagreb.'],
      ['Canberra, Dhaka, New Delhi, Addis Ababa, Abidjan, Baku, Luanda', 'Two different addresses depending on the source. We show the one on the embassy’s website.'],
      ['Frankfurt', 'Number 32 of the street on the consulate’s website, number 23 in the ministry’s list.'],
      ['Bratislava, Ljubljana, San Francisco', 'These offices have an official website, but they are missing from the ministry’s list.'],
      ['Bujumbura, Gaborone, Gao, Sabha, Tripoli (consulate)', 'Neither source gives contact details.'],
    ],
    hDev: 'Putting this list into an app', pDev: 'A travel agency, an insurer or a service for the diaspora soon needs contacts abroad. This is what we plan for when we build this kind of tool.',
    dev: [
      ['One phone format', 'The websites write 00, +, (0) or nothing. Store the number in international format with its country code, and display it with spaces.'],
      ['The zero that stays, the zero that goes', 'You drop the zero after +31 in the Netherlands. You keep it after +39 for a landline in Italy. A single rule breaks one of the two numbers.'],
      ['Numbers that change', ['In Bogotá, a landline is now dialled with ', ['601 before the number', U.bog], '. The official websites still show the old form. Plan a date to read them again.']],
      ['A time zone, not a number of hours', 'Store “Europe/Berlin”, not “+1”. The gap with Algiers changes twice a year in many countries, and Morocco changes its clocks during Ramadan.'],
      ['Test the links every month', 'Someone else can take over an expired domain name. Check the content of the page too: it can answer and no longer be the right one.'],
      ['Test the emails as well', 'A domain without a mail server makes the message fail. The check is automatic and runs before sending.'],
      ['A status kept apart from the address', 'Open, closed, to be confirmed: an office can keep its address and stop receiving people. Keep the date and the source of the status.'],
      ['The country code, not its name', 'Pays-Bas, Holland, Netherlands and هولندا are the same country. The code NL links them, and the search accepts all four.'],
    ],
    js: 'Finding an office and its local time in JavaScript', jsP: 'The function uses the JSON file on this page and the browser’s clock, so daylight saving time is taken into account.',
    pub: ['Does your team work between Algeria and another country? Read ', ['how to keep one calendar across two time zones', AG], ' and ', ['how to organise a travel file from quote to passport', TRIP], '.'],
    sym: 'Symloop builds iOS and Android apps, web platforms, custom software and AI systems from Algiers and Sétif, with more than 100 projects delivered. You approve a written scope before we start, you see a demonstration every two weeks, and the code and the accounts are in your name.', cta: 'Talk about your project',
    faqT: 'Frequently asked questions',
    faq: (n) => [
      ['How many embassies does Algeria have in the world?', `The official websites showed ${n.E} on 1 January 2027: ${n.af} in Africa, ${n.eu} in Europe, ${n.as} in Asia and the Middle East, ${n.am} in the Americas and ${n.oc} in Oceania. This total includes Rabat and Abu Dhabi, although diplomatic relations are cut.`],
      ['Where is the Algerian embassy in London?', 'At 1-3 Riding House Street, London W1W 7DR. Its phone number is +44 20 7299 7077. The consulate general is at another address: 5 Portal Way, London W3 6RT, phone +44 20 8752 1177.'],
      ['Where is the Algerian embassy in the United States?', 'At 2118 Kalorama Road NW, Washington, DC 20008. Its phone number is +1 202 265 2800. There are also consulates general in New York and San Francisco.'],
      ['Where is the Algerian embassy in Canada?', 'At 500 Wilbrod Street, Ottawa. Its phone number is +1 613 789 8505. There is also a consulate general in Montreal, at 3415 Rue Saint-Urbain.'],
      ['Where is the Algerian embassy in Turkey?', 'In Ankara, in the Çankaya district. Its phone number is +90 312 468 77 19. There is a consulate general in Istanbul, on +90 212 356 95 16.'],
      ['How do I know that the website of an Algerian embassy is official?', 'Look at the end of the address. The websites run by the ministry end in mfa.gov.dz. A few embassies also keep an older website under another name.'],
      ['Is there an Excel file of Algerian embassies?', 'Yes, on this page, with one line per office. The same data is available in CSV and JSON.'],
    ],
    method: 'Method', methodP: [
      ['The base is ', ['the list of Algerian representations abroad', U.mfa], ' of the Ministry of Foreign Affairs, read on 1 January 2027: 96 embassies, 24 consulates and 2 permanent missions.'],
      ['We then looked for the website of each office under mfa.gov.dz and opened 114 home pages on the same day. That added two embassies and one consulate general. The websites of Caracas and Oujda refused our reading, and we found none for Sanaa: their contact details come from the list.'],
      ['We rewrote the phone numbers in international format. For each email, we checked that the domain announces a mail server. The time differences are computed for 15 January and 15 July 2027.'],
    ],
    limits: 'Limits', limitsP: [['This page is not an official document. Symloop is not connected to any embassy and cannot act on a file.'], ['We called no number and wrote to no address. The websites of some offices have not been updated since 2023.'], ['We give no opening hours, no fees, no list of documents, no visa advice and no names of people. Foreign embassies in Algeria are not in this list.']],
    fix: 'Report a mistake', fixP: 'Has an address or a number changed? Write to us with the link to the official page.',
    related: [['Algerian consulates in France', CONS], ['Foreign embassies in Algeria', '/ambassades-en-algerie-liste-adresses-telephones-consulats-alger-oran-annaba-excel-json/'], ['The Algerian ministries and their websites', '/liste-ministeres-algerie-sites-officiels-noms-arabe-francais-anglais-excel-json/'], ['Public holidays in Algeria in 2027', '/jours-feries-algerie-2027-calendrier-excel-ics-json/'], ['Algerian phone codes', '/indicatif-telephonique-algerie-wilaya-format-numero-excel-json/'], ['A website in Arabic, French and English (guide)', LANG], ['Mobile apps: what Symloop builds', '/services/mobile/'], ['All our verified lists', '/tech-algerie/']], home: 'Home',
  },
  ar: {
    seoTitle: 'سفارة الجزائر: العناوين وأرقام الهاتف في 98 بلداً',
    seoDescription: 'سفارة الجزائر في 98 بلداً: العنوان والهاتف والبريد والموقع الرسمي والتوقيت المحلي، مع 25 قنصلية خارج فرنسا. بحث وملفات Excel وCSV وJSON.',
    keywords: 'سفارة الجزائر, السفارة الجزائرية, قائمة السفارات الجزائرية, سفارات الجزائر في العالم, القنصلية الجزائرية, عنوان السفارة الجزائرية, رقم هاتف السفارة الجزائرية, ambassade d’algérie',
    title: 'سفارة الجزائر: العناوين وأرقام الهاتف والمواقع الرسمية في 98 بلداً',
    lead: 'تعرض المواقع الرسمية 98 سفارة للجزائر و25 قنصلية خارج فرنسا وبعثتين دائمتين، حسب قراءتنا يوم 1 جانفي 2027. اكتب اسم بلد أو مدينة لتجد العنوان والهاتف والموقع والتوقيت المحلي.',
    verified: 'تاريخ التحقق', by: 'صفحة تنشرها Symloop، وهي شركة خاصة', nb: '125 مقراً في 98 بلداً',
    search: 'البلد أو المدينة', try: ['كندا', 'إسطنبول', 'ألمانيا', 'تونس'],
    local: 'يجري البحث داخل متصفحك، ولا يُرسل أي شيء.',
    all: 'المقرات الـ125 حسب القارات. افتح قسماً، أو ابحث في الخانة أعلاه.', hits: (n) => `عدد المقرات المطابقة: ${n}.`, none: (x) => `لم نجد أي مقر يطابق «${x}». جرّب اسم البلد.`,
    cont: { af: 'إفريقيا', eu: 'أوروبا', as: 'آسيا والشرق الأوسط', am: 'الأمريكتان', oc: 'أوقيانوسيا' }, posts: (n) => `عدد المقرات: ${n}`,
    name: (r) => `${{ E: 'سفارة الجزائر', G: 'القنصلية العامة للجزائر', C: 'قنصلية الجزائر', B: 'المكتب القنصلي للجزائر', M: 'البعثة الدائمة للجزائر' }[r.type]} ${r.city.ar}`,
    none2: 'لم نجد أي وسيلة اتصال في المواقع الرسمية.', site: 'الموقع الرسمي', time: 'التوقيت المحلي', same: 'نفس توقيت الجزائر', gap: 'توقيت الجزائر ', inJan: 'في جانفي', inJul: 'في جويلية',
    note: {
      rabat: 'لا توجد علاقات دبلوماسية بين الجزائر وهذا البلد منذ 24 أوت 2021، لذلك لا نعرض وسائل الاتصال. انظر القنصليات في الأسفل.', abudhabi: 'لا توجد علاقات دبلوماسية بين الجزائر وهذا البلد منذ 10 سبتمبر 2026، لذلك لا نعرض وسائل الاتصال.', dubai: 'قُطعت العلاقات الدبلوماسية يوم 10 سبتمبر 2026. لم نجد إعلاناً رسمياً عن خدمات القنصلية: اتصل قبل أن تتنقل.',
      bratislava: 'غير موجودة في قائمة الوزارة. قرأناها في موقعها الخاص.', ljubljana: 'غير موجودة في قائمة الوزارة. قرأناها في موقعها الخاص.', sanfrancisco: 'غير موجودة في قائمة الوزارة. قرأناها في موقعها الخاص، وهو لا يذكر رقم هاتف.',
      djibouti: 'يعرض الموقع عنوان السفارة في زغرب، فلم ننقله.', casablanca: 'المعلومات من قائمة الوزارة. أما موقع القنصلية فيعرض معلومات قنصلية ستراسبورغ.', dakar: 'لم ننقل البريد الإلكتروني: اسم النطاق فيه يقود اليوم إلى موقع لا علاقة له بالسفارة.', ottawa: 'القسم القنصلي: 435 Daly Avenue، الهاتف +1 613 789 5823.', rome: 'القسم القنصلي: Via Barnaba Oriani 26، الهاتف +39 06 808 4141.', canberra: 'تعطي قائمة الوزارة عنواناً آخر: 29 Cobbadah Street.', havana: 'لم ننقل البريد الإلكتروني: نطاقه لا يعلن عن أي خادم بريد.', nouakchott: 'لم ننقل البريد الإلكتروني: نطاقه لا يعلن عن أي خادم بريد.', alicante: 'لم ننقل البريد الإلكتروني: اسم النطاق المنشور غير موجود.', nouadhibou: 'لم ننقل البريد الإلكتروني: يبدو أن في العنوان المنشور خطأ في الكتابة.',
      paris: 'لاستخراج الوثائق، انظر القنصليات الـ18 في فرنسا.',
    },
    download: 'تحميل القائمة', free: 'سطر لكل مقر: البلد والمدينة بثلاث لغات، والعنوان والهواتف والبريد والموقع والمنطقة الزمنية. يمكن إعادة الاستعمال بحرية مع رابط إلى هذه الصفحة.',
    hAvant: 'قبل أن تتصل أو تتنقل', pAvant: [
      ['هل تسكن في فرنسا؟ تمر الوثائق عبر القنصلية، وتحدَّد قنصليتك حسب المقاطعة. تجد في صفحتنا الأخرى ', ['قنصليات الجزائر الـ18 في فرنسا', CONS], '.'],
      ['تقع سفارتان من القائمة في بلدين لم تعد للجزائر معهما علاقات دبلوماسية. قُطعت العلاقات مع المغرب يوم 24 أوت 2021، وقال الوزير حينها إن ', ['القنصليات تبقى مفتوحة', U.ma], '. أما قطع العلاقات مع الإمارات العربية المتحدة ', ['فكان يوم 10 سبتمبر 2026', U.ae], '.'],
      ['انظر إلى التوقيت المحلي قبل الاتصال. تحتفظ الجزائر بالتوقيت نفسه طول السنة، بينما تغيّره بلدان كثيرة: لا فرق مع برلين في جانفي، والفرق ساعة واحدة في جويلية.'],
      ['وجود سطر في هذه القائمة لا يعني أن المقر يستقبل الجمهور في ذلك اليوم. قد تُغلق بعض المقرات، وتعيش بعض البلدان حالة حرب. اتصل أولاً.'],
    ],
    hSite: 'كيف تتعرف على الموقع الرسمي لسفارة الجزائر', pSite: [
      ['تتبع مواقع السفارات اليوم قاعدة واحدة: emb ثم اسم المدينة بالإنجليزية ثم mfa.gov.dz، وهو نطاق الوزارة. مثال: embottawa.mfa.gov.dz وembberlin.mfa.gov.dz. ويبدأ اسم موقع القنصلية العامة بـcg، مثل cgistanbul.mfa.gov.dz.'],
      ['فتحنا 94 موقع سفارة و20 موقع قنصلية بهذا الشكل. تجد الرابط تحت كل مقر.'],
      ['احذر من العناوين القديمة. من بين 81 موقعاً مذكوراً في قائمة الوزارة، يستعمل 16 موقعاً اسم نطاق لم يعد موجوداً. وتقود ثلاثة مواقع أخرى، وهي لداكار وياوندي ودبي، إلى صفحات لا علاقة لها بالسفارة أو القنصلية.'],
    ],
    hDiff: 'حين تختلف القائمة مع موقع المقر', pDiff: 'قارنّا قائمة الوزارة بموقع كل مقر. وعند الاختلاف اتبعنا موقع المقر، إلا إذا كان يعرض معلومات مدينة أخرى.',
    diff: [
      ['الدار البيضاء', 'يعرض موقع القنصلية العامة عنوان ستراسبورغ ورقم هاتفها. وتعطي قائمة الوزارة عنواناً في الدار البيضاء، وهو الذي نعرضه.'],
      ['جيبوتي', 'يعرض موقع السفارة شارع السفارة في زغرب.'],
      ['كانبيرا، دكا، نيودلهي، أديس أبابا، أبيدجان، باكو، لواندا', 'يختلف العنوان بين المصدرين. نعرض العنوان الموجود في موقع السفارة.'],
      ['فرانكفورت', 'رقم 32 في الشارع حسب موقع القنصلية، ورقم 23 حسب قائمة الوزارة.'],
      ['براتيسلافا، ليوبليانا، سان فرانسيسكو', 'لهذه المقرات موقع رسمي، لكنها غير موجودة في قائمة الوزارة.'],
      ['بوجمبورا، غابورون، غاو، سبها، طرابلس (القنصلية)', 'لا يعطي أي من المصدرين وسيلة اتصال.'],
    ],
    hDev: 'إدخال هذه القائمة في تطبيق', pDev: 'تحتاج وكالة السفر أو شركة التأمين أو خدمة موجهة إلى الجالية سريعاً إلى جهات اتصال في الخارج. هذا ما نحسب حسابه حين نبني أداة من هذا النوع.',
    dev: [
      ['صيغة واحدة للهاتف', 'تكتب المواقع 00 أو + أو (0) أو لا شيء. احفظ الرقم بالصيغة الدولية مع رمز البلد، واعرضه بمسافات.'],
      ['صفر يبقى وصفر يُحذف', 'يُحذف الصفر بعد +31 في هولندا، ويبقى بعد +39 في الهاتف الثابت بإيطاليا. قاعدة واحدة تفسد أحد الرقمين.'],
      ['أرقام تتغير', ['في بوغوتا صار الاتصال بهاتف ثابت يبدأ بـ', ['الرمز 601 قبل الرقم', U.bog], '. وما زالت المواقع الرسمية تعرض الشكل القديم. حدّد تاريخاً لإعادة القراءة.']],
      ['منطقة زمنية لا عدد ساعات', 'احفظ Europe/Berlin بدل +1. يتغير الفرق مع الجزائر مرتين في السنة في بلدان كثيرة، ويغيّر المغرب ساعته في شهر رمضان.'],
      ['افحص الروابط كل شهر', 'قد يأخذ شخص آخر اسم نطاق انتهت مدته. افحص محتوى الصفحة أيضاً: قد تجيب ولا تكون هي الصفحة المقصودة.'],
      ['افحص البريد الإلكتروني أيضاً', 'لا تصل الرسالة إلى نطاق ليس له خادم بريد. هذا الفحص آلي ويجري قبل الإرسال.'],
      ['حالة المقر منفصلة عن عنوانه', 'مفتوح، مغلق، يحتاج إلى تأكيد: قد يحتفظ المقر بعنوانه ويتوقف عن الاستقبال. احفظ تاريخ الحالة ومصدرها.'],
      ['رمز البلد لا اسمه', 'Pays-Bas وHolland وNetherlands وهولندا أسماء لبلد واحد. يجمعها الرمز NL، ويقبلها البحث كلها.'],
    ],
    js: 'إيجاد مقر وتوقيته المحلي بلغة JavaScript', jsP: 'تستعمل الدالة ملف JSON الموجود في هذه الصفحة وساعة المتصفح، فتأخذ التوقيت الصيفي في الحسبان.',
    pub: ['هل يعمل فريقك بين الجزائر وبلد آخر؟ اقرأ ', ['كيف تحافظ على جدول مواعيد واحد بين منطقتين زمنيتين', AG], ' و', ['كيف تنظم ملف السفر من عرض السعر إلى جواز السفر', TRIP], '.'],
    sym: 'تبني Symloop تطبيقات iOS وAndroid ومنصات ويب وبرامج حسب الطلب وأنظمة ذكاء اصطناعي، من الجزائر العاصمة وسطيف، وقد سلّمت أكثر من 100 مشروع. توافق على نطاق عمل مكتوب قبل البدء، وترى عرضاً للتقدم كل أسبوعين، وتكون الشيفرة والحسابات باسمك.', cta: 'تحدث معنا عن مشروعك',
    faqT: 'أسئلة شائعة',
    faq: (n) => [
      ['كم عدد سفارات الجزائر في العالم؟', `عرضت المواقع الرسمية ${n.E} سفارة يوم 1 جانفي 2027: ${n.af} في إفريقيا، و${n.eu} في أوروبا، و${n.as} في آسيا والشرق الأوسط، و${n.am} في الأمريكتين، وسفارة واحدة في أوقيانوسيا. يشمل هذا العدد الرباط وأبو ظبي رغم قطع العلاقات الدبلوماسية.`],
      ['أين تقع السفارة الجزائرية في فرنسا؟', 'في 50 Rue de Lisbonne, 75008 Paris. رقم الهاتف +33 1 53 93 20 20. لجواز السفر أو التأشيرة توجّه إلى قنصلية مقاطعتك.'],
      ['أين تقع السفارة الجزائرية في كندا؟', 'في 500 Wilbrod Street بأوتاوا. رقم الهاتف +1 613 789 8505. وتوجد أيضاً قنصلية عامة في مونتريال.'],
      ['أين تقع السفارة الجزائرية في ألمانيا؟', 'في برلين، Görschstr. 45. رقم الهاتف +49 30 43737 171. وتوجد قنصلية عامة في فرانكفورت.'],
      ['أين تقع السفارة الجزائرية في تركيا؟', 'في أنقرة، بحي تشانكايا. رقم الهاتف +90 312 468 77 19. وتوجد قنصلية عامة في إسطنبول، هاتفها +90 212 356 95 16.'],
      ['كيف أعرف أن موقع سفارة الجزائر رسمي؟', 'انظر إلى نهاية العنوان. تنتهي المواقع التي تديرها الوزارة بـmfa.gov.dz. وتحتفظ بعض السفارات أيضاً بموقع أقدم باسم آخر.'],
      ['هل يوجد ملف Excel لسفارات الجزائر؟', 'نعم، في هذه الصفحة، وفيه سطر لكل مقر. والبيانات نفسها متوفرة بصيغتي CSV وJSON.'],
    ],
    method: 'المنهجية', methodP: [
      ['الأساس هو ', ['قائمة الممثليات الجزائرية في الخارج', U.mfa], ' التي تنشرها وزارة الشؤون الخارجية، قرأناها يوم 1 جانفي 2027: 96 سفارة و24 قنصلية وبعثتان دائمتان.'],
      ['ثم بحثنا عن موقع كل مقر تحت mfa.gov.dz وفتحنا 114 صفحة رئيسية في اليوم نفسه. أضاف هذا العمل سفارتين وقنصلية عامة. ولم نتمكن من قراءة موقعي كاراكاس ووجدة، ولم نجد موقعاً لصنعاء: معلوماتها من القائمة.'],
      ['أعدنا كتابة أرقام الهاتف بالصيغة الدولية. وتحققنا من أن نطاق كل بريد إلكتروني يعلن عن خادم بريد. وحُسبت فروق التوقيت ليومي 15 جانفي و15 جويلية 2027.'],
    ],
    limits: 'الحدود', limitsP: [['هذه الصفحة ليست وثيقة رسمية. وليست لشركة Symloop صلة بأي سفارة، ولا يمكنها التدخل في أي ملف.'], ['لم نتصل بأي رقم ولم نكتب إلى أي عنوان. ولم تُحدَّث مواقع بعض المقرات منذ 2023.'], ['لا نذكر أوقات الاستقبال ولا الرسوم ولا قائمة الوثائق ولا نصيحة بشأن التأشيرة ولا أسماء أشخاص. ولا تشمل هذه القائمة السفارات الأجنبية في الجزائر.']],
    fix: 'الإبلاغ عن خطأ', fixP: 'تغيّر عنوان أو رقم؟ اكتب إلينا مع رابط الصفحة الرسمية.',
    related: [['قنصليات الجزائر في فرنسا', CONS], ['السفارات الأجنبية في الجزائر', '/ambassades-en-algerie-liste-adresses-telephones-consulats-alger-oran-annaba-excel-json/'], ['الوزارات الجزائرية ومواقعها', '/liste-ministeres-algerie-sites-officiels-noms-arabe-francais-anglais-excel-json/'], ['الأعياد والعطل الرسمية في الجزائر 2027', '/jours-feries-algerie-2027-calendrier-excel-ics-json/'], ['رموز الهاتف في الجزائر', '/indicatif-telephonique-algerie-wilaya-format-numero-excel-json/'], ['موقع بالعربية والفرنسية والإنجليزية (دليل)', LANG], ['تطبيقات الهاتف: ما تبنيه Symloop', '/services/mobile/'], ['كل قوائمنا الموثقة', '/tech-algerie/']], home: 'الرئيسية',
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
const ltr = (s) => s.split(/((?:[a-z0-9-]+\.)+(?:dz|com|fr)\b|\+\d[\d ]{4,}\d|\+\d{1,2}\b|50 Rue de Lisbonne, 75008 Paris|\d{2,3} (?:Wilbrod|Cobbadah) Street|435 Daly Avenue|Via Barnaba Oriani 26|Görschstr\. 45|Europe\/Berlin|\(0\)|Symloop|Excel|JSON|CSV|iOS|Android)/).map((x, i) => (i % 2 ? <bdi key={i} dir="ltr" style={{ whiteSpace: x.length < 24 ? 'nowrap' : 'normal' }}>{x}</bdi> : x));

export default function Page({ locale }) {
  const L = ['fr', 'en', 'ar'].includes(locale) ? locale : 'fr';
  const t = T[L]; const rtl = L === 'ar'; const faq = t.faq(COUNT);
  const [q, setQ] = useState(''); const [now, setNow] = useState(null);
  // the clock starts in the browser only, so the first render is the same on the server
  useEffect(() => { setNow(new Date()); const id = setInterval(() => setNow(new Date()), 30000); return () => clearInterval(id); }, []);
  const hit = useMemo(() => search(q), [q]);
  const base = `https://symloop.com${L === 'en' ? '' : `/${L}`}/${SLUG}/`;
  const colon = L === 'fr' ? '\u00a0: ' : ': ';
  const flat = (x) => x.map((y) => (typeof y === 'string' ? ltr(y) : y[1][0] !== '/' ? <a key={y[1]} href={y[1]} rel="noopener" target="_blank" style={A}>{ltr(y[0])}</a> : <Link key={y[1]} href={y[1]} style={A}>{y[0]}</Link>));
  const say = !hit ? t.all : hit.length ? t.hits(hit.length) : t.none(q.trim());
  const h = (x) => <bdi dir="ltr" style={{ whiteSpace: 'nowrap' }}>{`${x < 0 ? '−' : x ? '+' : ''}${String(Math.floor(Math.abs(x)))} ${L === 'ar' ? 'سا' : 'h'}${x % 1 ? ` ${Math.round((Math.abs(x) % 1) * 60)}` : ''}`}</bdi>;
  const gap = (r) => (r.jan === r.jul ? (r.jan === 0 ? t.same : <>{t.gap}{h(r.jan)}</>) : <>{t.gap}{h(r.jan)} {t.inJan}{L === 'ar' ? '، ' : ', '}{h(r.jul)} {t.inJul}</>);
  const clock = (r) => (now ? new Intl.DateTimeFormat('en-GB', { timeZone: r.tz, hour: '2-digit', minute: '2-digit' }).format(now) : null);
  const row = (r) => (<li key={r.id} id={`p-${r.id}`}>
    <div><h3>{t.name(r)}</h3><p style={{ color: 'rgba(255,255,255,.7)' }}>{r.country[L]}</p>{r.address ? <p><bdi dir="ltr">{r.address}</bdi></p> : null}{r.src === '0' && !t.note[r.id] ? <p>{t.none2}</p> : null}{t.note[r.id] ? <p style={{ fontSize: 14.5, color: 'rgba(255,255,255,.7)' }}>{ltr(t.note[r.id])}{r.id === 'paris' ? <> <Link href={CONS} style={A}>{t.related[0][0]}</Link></> : null}</p> : null}</div>
    <div>{r.phones.length ? <p>{r.phones.map((x, i) => (<span key={x}>{i ? <br /> : null}<a href={`tel:${x.replace(/ /g, '')}`} style={A}><bdi dir="ltr" style={{ whiteSpace: 'nowrap' }}>{x}</bdi></a></span>))}</p> : null}
      {r.email ? <p><a href={`mailto:${r.email}`} style={{ ...A, overflowWrap: 'anywhere' }}><bdi dir="ltr">{r.email}</bdi></a></p> : null}
      {r.site ? <p><a href={r.site} rel="noopener" target="_blank" style={A}>{t.site}</a></p> : null}
      <p style={{ fontSize: 14.5, color: 'rgba(255,255,255,.7)' }}>{t.time}{colon}{now ? <><bdi dir="ltr">{clock(r)}</bdi>{' ('}{gap(r)}{')'}</> : gap(r)}</p></div>
  </li>);
  const structuredData = [
    { '@context': 'https://schema.org', '@type': 'Dataset', name: t.title, description: t.seoDescription, url: base, inLanguage: ['fr', 'en', 'ar'], dateModified: VERIFIED_ON, isAccessibleForFree: true, license: `https://symloop.com/fr/${SLUG}/`, creator: { '@type': 'Organization', name: 'Symloop', url: 'https://symloop.com/' }, isBasedOn: [U.mfa], distribution: FILES.map(([n, f, k]) => ({ '@type': 'DataDownload', name: n, encodingFormat: k, contentUrl: `https://symloop.com${f}` })) },
    { '@context': 'https://schema.org', '@type': 'ItemList', name: t.title, numberOfItems: POSTS.length, itemListOrder: 'https://schema.org/ItemListUnordered', itemListElement: POSTS.map((r, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': r.type === 'E' ? 'Embassy' : 'GovernmentOffice', name: t.name(r), ...(r.site ? { url: r.site } : {}), ...(r.phones.length ? { telephone: r.phones[0] } : {}), address: { '@type': 'PostalAddress', ...(r.address ? { streetAddress: r.address } : {}), addressCountry: r.cc.toUpperCase() } } })) },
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

          <section id="avant"><h2 style={S.h2}>{t.hAvant}</h2>{t.pAvant.map((x, i) => (<p key={i} style={S.p}>{flat(x)}</p>))}</section>
          <section id="site-officiel"><h2 style={S.h2}>{t.hSite}</h2>{t.pSite.map((x, i) => (<p key={i} style={S.p}>{flat(x)}</p>))}</section>

          <section id="differences"><h2 style={S.h2}>{t.hDiff}</h2><p style={S.p}>{t.pDiff}</p>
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
