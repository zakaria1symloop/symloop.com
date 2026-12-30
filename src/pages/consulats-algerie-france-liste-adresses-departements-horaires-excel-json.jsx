// /consulats-algerie-france-liste-adresses-departements-horaires-excel-json/ — source page: the 18 consulates of Algeria in France, the department each one serves, addresses, phones, hours and
// appointment links, a search by department, postcode or town that runs in the browser, Excel, CSV and JSON files. FR / EN / AR. Data: src/data/sources/algeria-consulates-france-2026.js.
import { useMemo, useState } from 'react';
import Link from 'next/link';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SEO from '../components/SEO';
import { CONSULATES, DEPARTMENTS, VERIFIED_ON } from '../data/sources/algeria-consulates-france-2026';

const SLUG = 'consulats-algerie-france-liste-adresses-departements-horaires-excel-json';
const EURO = '/blog/client-en-france-paie-en-euros-service-en-algerie-application-2027-deux-encaissements-deux-devises-taux-fige-rapprochement-remboursement/';
const SLOT = '/blog/meme-creneau-reserve-deux-fois-reservation-en-ligne-application-algerie-2027-creneaux-verrou-tenue-acompte-liste-d-attente-rappels/';
const START = '/blog/lancer-startup-en-algerie-depuis-la-france-2027-calendrier-quatre-voyages/';
const FLAT = '/blog/gerer-appartement-loue-algerie-depuis-la-france-2027-espace-proprietaire-quittances-etat-des-lieux-travaux/';
const F = '/data/consulats-algerie-france';
const FILES = [['Excel', `${F}.xlsx`, 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'], ['CSV', `${F}.csv`, 'text/csv'], ['JSON', `${F}.json`, 'application/json']];
const U = { amb: 'https://amb-algerie.fr/', rep: 'https://amb-algerie.fr/representations-algeriennes-en-france/' };
const BY = Object.fromEntries(CONSULATES.map((r) => [r.id, r]));
const DEP = Object.fromEntries(DEPARTMENTS.map((d) => [d[0], d]));
const N_HOURS = CONSULATES.filter((r) => r.hours).length;
const norm = (s) => s.normalize('NFD').replace(/[\u0300-\u036f\u064B-\u065F]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/œ/g, 'oe').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim().replace(/^st(e?) /, 'saint$1 ');
const TOWNS = DEPARTMENTS.map((d) => d[3].split(' ').filter(Boolean).map(norm));
const NAMES = DEPARTMENTS.map((d) => norm(d[1]));
// words people type before the place: "consulat d'Algérie à Lyon", "القنصلية الجزائرية في ليون"
const SKIP = new Set('le la les l mon consulat consulats general departement dept consulate department algerie algerien algerienne algeria algerian d de du a en in of the في القنصليه العامه قنصليه الجزائريه الجزائر المقاطعه مقاطعه'.split(' ').map(norm));
const strip = (q) => { const w = q.split(' '); while (w.length && SKIP.has(w[0])) w.shift(); return w.join(' '); };
// "93", "93200", "2A", "Rhône", "Lyon", "ليون": the departments concerned; null when the box is empty
const search = (raw) => {
  const q = norm(raw).replace(/[٠-٩]/g, (c) => '٠١٢٣٤٥٦٧٨٩'.indexOf(c)); if (!q) return null;
  const r = find(q); if (r.length) return r; const x = strip(q); return x && x !== q ? find(x) : [];
};
const find = (q) => {
  const code = /^\d{2} ?\d{3}$/.test(q) ? q.slice(0, 2) : /^\d{1,3}$/.test(q) ? q.padStart(2, '0') : /^2[ab]$/.test(q) ? q.toUpperCase() : null;
  if (code || /^\d/.test(q)) return !code ? [] : code === '20' ? ['2A', '2B'] : /^9[78]/.test(code) ? ['97'] : DEP[code] ? [code] : [];
  const pick = (f) => DEPARTMENTS.filter((_, i) => f(i)).map((d) => d[0]);
  const exact = pick((i) => NAMES[i] === q || TOWNS[i].includes(q)); if (exact.length) return exact;
  const ar = CONSULATES.filter((r) => [norm(r.cityAr), `ب${norm(r.cityAr)}`].includes(q)).map((r) => r.id); if (ar.length) return pick((i) => ar.includes(DEPARTMENTS[i][2]) && TOWNS[i].includes(norm(BY[DEPARTMENTS[i][2]].city)));
  return q.length < 2 ? [] : pick((i) => NAMES[i].startsWith(q) || NAMES[i].includes(` ${q}`) || TOWNS[i].some((x) => x.startsWith(q)));
};
const phone = (p) => p.replace(/^\+33(\d)(\d\d)(\d\d)(\d\d)(\d\d)$/, '+33 $1 $2 $3 $4 $5');
const JS = `// DATA = consulats-algerie-france.json
function consulatesOf(postcode) {
  const p = String(postcode).trim();
  if (!/^\\d{5}$/.test(p)) return [];
  const two = p.slice(0, 2);
  const codes = two === '20' ? ['2A', '2B'] : two === '97' || two === '98' ? ['outre-mer'] : [two];
  return DATA.departments.filter(d => codes.includes(d.code))
    .map(d => ({ department: d.name, ...DATA.consulates.find(c => c.id === d.consulate) }));
}`;
const DATE = { fr: '30 décembre 2026', en: '30 December 2026', ar: '30 ديسمبر 2026' };

const T = {
  fr: {
    seoTitle: 'Consulats d’Algérie en France : adresses, départements',
    seoDescription: 'Consulats d’Algérie en France : les 18 adresses, téléphones, horaires et rendez-vous. Tapez votre département ou code postal pour trouver le vôtre. Excel, JSON.',
    keywords: 'consulat algérie france, liste consulats algérie en france, consulat d’algérie adresse, consulat algérien, consulat algérie nanterre, consulat algérie créteil, consulat algérie bobigny, قنصليات الجزائر في فرنسا',
    title: 'Consulats d’Algérie en France : les 18 adresses et le vôtre selon votre département',
    lead: 'L’Algérie a 18 consulats en France : 5 consulats généraux et 13 consulats. Le vôtre dépend du département où vous habitez : tapez-le ci-dessous, ou tapez votre code postal.',
    verified: 'Vérifié le', by: 'Page publiée par Symloop, société privée', nb: '18 consulats, 96 départements et l’outre-mer',
    search: 'Département, code postal ou grande ville', try: ['93200', 'Rhône', 'Marseille', '2A'],
    local: 'La recherche se fait dans votre navigateur. Rien n’est envoyé.',
    all: 'Les 18 consulats, Paris et sa région d’abord.', dep: (d, n) => `${d} : ${n}.`, many: (n, c) => `${n} départements correspondent, pour ${c} consulats. Tapez le nom complet ou le numéro.`,
    manyOne: (n) => `${n} départements correspondent, tous rattachés au même consulat.`, none: (x) => `Nous ne trouvons pas « ${x} ». Tapez le numéro du département ou les cinq chiffres du code postal.`, over: 'Outre-mer',
    pre: 'Le code postal donne le département dans la plupart des cas. Quelques communes ont le code d’un département voisin : c’est le département qui compte.',
    name: (r) => `${r.general ? 'Consulat général' : 'Consulat'} d’Algérie à ${r.city}`, short: (r) => r.city,
    hours: 'Horaires', days: ['Mardi à vendredi', 'Mardi à samedi', 'Samedi'], noHours: 'non trouvés sur les pages lues', and: ' et ', rdv: 'Rendez-vous', rdvVisa: 'Rendez-vous (visa)', rdvPass: 'Rendez-vous (passeport)', site: 'Site', deps: 'Départements',
    note: { 'saint-etienne': 'Le site de l’ambassade donne un autre numéro, qui est celui du fax sur le site du consulat.', pontoise: 'Retrait des passeports sans rendez-vous : mardi à samedi, 08:30–15:00.', strasbourg: 'Samedi : une autre page du site indique 14:30.', lille: 'L’ambassade écrit 59800 Lille.' },
    download: 'Télécharger la liste', free: 'Deux tableaux : les consulats, et les départements avec leur consulat. Libre de réutilisation, avec un lien vers cette page.',
    hDep: 'Quel consulat pour quel département ?', pDep: 'Voici le rattachement donné par l’outil de recherche du site de l’ambassade. La Corse dépend de Nice, l’outre-mer dépend de Paris.',
    hAvant: 'Avant de vous déplacer', pAvant: [
      ['Les consulats sont ouverts du mardi au samedi, selon ', ['le site de l’ambassade', U.rep], '. Le dimanche et le lundi ne sont donc pas des jours d’accueil.'],
      ['Regardez la page d’accueil du consulat la veille. Le 30 décembre 2026, Lille, Marseille, Nanterre, Nantes, Nice et Pontoise annonçaient une fermeture le vendredi 1er janvier 2027. Bobigny et Lyon publient aussi des horaires pour le mois de ramadan.'],
      ['Les visas ont souvent leurs propres heures, plus courtes. À Metz, par exemple, le dépôt se fait de 09:00 à 12:00 et le retrait de 13:00 à 14:30, du mardi au vendredi.'],
      ['Certains consulats se déplacent. Le 30 décembre 2026, leurs sites annonçaient des permanences au Mans le 3 janvier 2027 (Nantes) et à Amiens le 10 janvier (Lille).'],
    ],
    hRdv: 'Prendre rendez-vous : partez du site du consulat', pRdv: [
      ['Sept consulats renvoient, depuis leur page d’accueil, vers une plateforme commune, consulat-algerie-rdv.fr : Paris, Bobigny, Nanterre, Besançon, Lyon, Marseille et Toulouse. Les autres ont leur propre page. Nous avons mis le lien exact sous chaque consulat.'],
      ['Partez toujours du site du consulat pour arriver au rendez-vous. Les 18 sites ont la même forme d’adresse : consulat-paris-algerie.fr, consulat-lyon-algerie.fr, et ainsi de suite.'],
      ['Cette page ne prend pas de rendez-vous. Symloop n’est liée à aucun consulat et ne peut pas intervenir sur un dossier.'],
    ],
    hDiff: 'Quand deux sites officiels ne disent pas la même chose', pDiff: 'Nous avons comparé la page de l’ambassade et les 18 sites des consulats. Voici les écarts relevés dans les adresses, les téléphones, les liens et les horaires. En cas d’écart, nous avons suivi le site du consulat.',
    diff: [
      ['Saint-Étienne, téléphone', 'L’ambassade donne le 04 77 80 67 83. Sur le site du consulat, ce numéro est celui du fax, et le téléphone est le 04 77 59 31 41.'],
      ['Seine-Saint-Denis, lien', 'L’outil de l’ambassade ouvre consulat-bonigny-algerie.fr, avec une faute de frappe : l’adresse ne répond pas. La bonne est consulat-bobigny-algerie.fr.'],
      ['Lille, code postal', '59800 sur la page de l’ambassade, 59000 sur le site du consulat, pour la même rue.'],
      ['Montpellier, code postal', '34080 sur la page de l’ambassade. Le site du consulat écrit 34080 à un endroit et 34070 à un autre. Nous avons gardé 34080.'],
      ['Strasbourg, samedi', 'Fermeture à 15:00 sur la page d’accueil, à 14:30 sur la page de contact.'],
    ],
    hDev: 'Mettre cette liste dans une application', pDev: 'Un site pour la diaspora, un service de démarches ou une agence de voyage pose vite la question « quel consulat ? ». Voici ce que nous prévoyons quand nous construisons ce genre d’outil.',
    dev: [
      ['Demander le département, pas la ville la plus proche', 'Un habitant de Chartres dépend de Nanterre, et un habitant de Tours dépend de Paris. La distance ne décide pas.'],
      ['Garder le code en texte', '01 devient 1 dans un tableur, et la Corse s’écrit 2A et 2B. Un code postal corse commence pourtant par 20.'],
      ['Une table de rattachement datée', 'Un département peut changer de consulat. Une date de début et une date de fin évitent de réécrire les anciens dossiers.'],
      ['Des horaires par jour, avec des pauses', 'Besançon ferme entre 11:30 et 13:00 en semaine. Une seule heure d’ouverture et une seule de fermeture ne suffisent pas.'],
      ['Les fermetures à part', 'Jours fériés français, jours fériés algériens, ramadan : gardez une liste d’exceptions que quelqu’un peut remplir sans développeur.'],
      ['L’heure de Paris', 'Une personne qui consulte votre application depuis Alger voit des horaires de France. Écrivez-le à côté.'],
      ['Le téléphone en format international', '+33 suivi du numéro sans le premier zéro. Il s’appelle depuis la France comme depuis l’Algérie.'],
      ['La source et la date à l’écran', 'Deux sites officiels peuvent se contredire. Affichez d’où vient l’information et quand quelqu’un l’a relue.'],
    ],
    js: 'Trouver le consulat d’un code postal en JavaScript', jsP: 'La fonction utilise le fichier JSON de cette page. Elle renvoie une liste, parce qu’un code postal corse peut correspondre à deux départements.',
    pub: ['Votre projet vise des clients en France et un service en Algérie ? Lisez ', ['comment encaisser en euros et livrer en Algérie', EURO], ' et ', ['comment empêcher deux personnes de prendre le même rendez-vous', SLOT], '.'],
    sym: 'Symloop construit des applications iOS et Android, des plateformes web, des logiciels sur mesure et des systèmes d’IA, depuis Alger et Sétif, avec plus de 100 projets livrés. Vous validez un périmètre écrit avant le départ, vous voyez une démonstration toutes les deux semaines, et le code comme les comptes sont à votre nom.', cta: 'Parler de votre projet',
    faqT: 'Questions fréquentes',
    faq: (n) => [
      ['Combien y a-t-il de consulats d’Algérie en France ?', '18 : cinq consulats généraux (Paris, Lille, Lyon, Marseille, Strasbourg) et treize consulats (Bobigny, Créteil, Nanterre, Pontoise, Besançon, Bordeaux, Grenoble, Metz, Montpellier, Nantes, Nice, Saint-Étienne, Toulouse).'],
      ['De quel consulat d’Algérie est-ce que je dépends ?', 'De celui de votre département de résidence. Par exemple, la Seine-Saint-Denis dépend de Bobigny, le Val-de-Marne de Créteil, les Yvelines de Nanterre et le Val-d’Oise de Pontoise.'],
      ['Quel est le consulat d’Algérie pour le 91 et le 77 ?', 'Créteil, pour l’Essonne comme pour la Seine-et-Marne. Il reçoit aussi le Val-de-Marne, la Nièvre et l’Yonne.'],
      ['Quel jour les consulats d’Algérie sont-ils fermés ?', `Le dimanche et le lundi, puisque l’accueil va du mardi au samedi. Nous avons trouvé les heures de ${n} consulats sur 18. Des fermetures s’ajoutent certains jours fériés.`],
      ['Comment prendre rendez-vous au consulat d’Algérie ?', 'Depuis le site de votre consulat. Nous donnons le lien sous chaque adresse. Sept consulats utilisent la même plateforme, consulat-algerie-rdv.fr.'],
      ['Quel consulat d’Algérie pour la Corse et l’outre-mer ?', 'Nice pour la Corse, Paris pour l’outre-mer, d’après l’outil du site de l’ambassade.'],
      ['Existe-t-il un fichier Excel des consulats d’Algérie en France ?', 'Oui, sur cette page : adresses, téléphones, horaires, liens, et une feuille avec les départements. Les mêmes données existent en CSV et en JSON.'],
    ],
    method: 'Méthode', methodP: [
      ['La liste vient de la page ', ['« Représentations algériennes en France »', U.rep], ' du site de l’ambassade, et le rattachement des départements vient de ', ['son outil de recherche', U.amb], '. Nous avons lu les deux le 30 décembre 2026.'],
      ['Nous avons ensuite ouvert les 18 sites des consulats le même jour. Ils ont tous répondu. Les adresses, les téléphones et les horaires ont été comparés un par un. Pour Paris, le téléphone vient de la page de l’ambassade.'],
      ['Les noms de villes de la recherche sont ajoutés par nous pour vous guider. La liste officielle ne donne que des départements.'],
    ],
    limits: 'Limites', limitsP: [['Cette page n’est pas un document officiel. Un horaire peut changer du jour au lendemain : le site du consulat fait foi.'], ['Nous n’avons pas trouvé les heures d’accueil de Grenoble et de Pontoise sur les pages lues. Nous n’avons appelé aucun numéro et testé aucun rendez-vous.'], ['Nous ne donnons ni tarif, ni liste de pièces, ni conseil sur un dossier, ni nom de personne.']],
    fix: 'Signaler une erreur', fixP: 'Une adresse ou un horaire a changé ? Écrivez-nous avec le lien de la page du consulat.',
    related: [['Jours fériés en Algérie en 2027', '/jours-feries-algerie-2027-calendrier-excel-ics-json/'], ['Services publics en ligne en Algérie', '/services-publics-en-ligne-algerie/'], ['Les 34 ministères et leurs sites', '/liste-ministeres-algerie-sites-officiels-noms-arabe-francais-anglais-excel-json/'], ['Lancer sa startup en Algérie depuis la France (guide)', START], ['Gérer un appartement loué en Algérie depuis la France (guide)', FLAT], ['Applications mobiles : ce que Symloop construit', '/services/mobile/'], ['Toutes nos listes vérifiées', '/tech-algerie/']], home: 'Accueil',
  },
  en: {
    seoTitle: 'Algerian consulates in France: 18 addresses by department',
    seoDescription: 'Algerian consulates in France: 18 addresses, phone numbers, opening hours and appointment links. Type your department or postcode to find yours. Excel and JSON.',
    keywords: 'algerian consulate in france, algerian consulate france, algerian consulate paris, algerian consulates list, algerian consulate address, algerian consulate appointment france',
    title: 'Algerian consulates in France: the 18 addresses, and yours by department',
    lead: 'Algeria has 18 consulates in France: 5 consulates general and 13 consulates. Yours depends on the department you live in: type it below, or type your postcode.',
    verified: 'Verified on', by: 'Page published by Symloop, a private company', nb: '18 consulates, 96 departments and the overseas territories',
    search: 'Department, postcode or large town', try: ['93200', 'Rhône', 'Marseille', '2A'],
    local: 'The search runs in your browser. Nothing is sent.',
    all: 'The 18 consulates, Paris and its region first.', dep: (d, n) => `${d}: ${n}.`, many: (n, c) => `${n} departments match, for ${c} consulates. Type the full name or the number.`,
    manyOne: (n) => `${n} departments match, all attached to the same consulate.`, none: (x) => `We cannot find “${x}”. Type the department number or the five digits of the postcode.`, over: 'Overseas',
    pre: 'The postcode gives the department in most cases. A few municipalities have the code of a neighbouring department: the department is what counts.',
    name: (r) => `${r.general ? 'Consulate General' : 'Consulate'} of Algeria in ${r.city}`, short: (r) => r.city,
    hours: 'Hours', days: ['Tuesday to Friday', 'Tuesday to Saturday', 'Saturday'], noHours: 'not found on the pages we read', and: ' and ', rdv: 'Appointment', rdvVisa: 'Appointment (visa)', rdvPass: 'Appointment (passport)', site: 'Website', deps: 'Departments',
    note: { 'saint-etienne': 'The embassy’s website gives another number, which is the fax on the consulate’s website.', pontoise: 'Passport collection without an appointment: Tuesday to Saturday, 08:30–15:00.', strasbourg: 'Saturday: another page of the site says 14:30.', lille: 'The embassy writes 59800 Lille.' },
    download: 'Download the list', free: 'Two tables: the consulates, and the departments with their consulate. Free to reuse, with a link to this page.',
    hDep: 'Which consulate for which department?', pDep: 'This is the assignment given by the lookup tool on the embassy’s website. Corsica depends on Nice, and the overseas territories depend on Paris.',
    hAvant: 'Before you travel there', pAvant: [
      ['The consulates are open from Tuesday to Saturday, according to ', ['the embassy’s website', U.rep], '. Sunday and Monday are therefore not reception days.'],
      ['Look at the consulate’s home page the day before. On 30 December 2026, Lille, Marseille, Nanterre, Nantes, Nice and Pontoise announced that they would be closed on Friday 1 January 2027. Bobigny and Lyon also publish hours for the month of Ramadan.'],
      ['Visas often have their own, shorter hours. In Metz, for example, applications are handed in from 09:00 to 12:00 and collected from 13:00 to 14:30, Tuesday to Friday.'],
      ['Some consulates travel. On 30 December 2026, their websites announced visiting days in Le Mans on 3 January 2027 (Nantes) and in Amiens on 10 January (Lille).'],
    ],
    hRdv: 'Booking an appointment: start from the consulate’s website', pRdv: [
      ['Seven consulates link, from their home page, to a shared platform, consulat-algerie-rdv.fr: Paris, Bobigny, Nanterre, Besançon, Lyon, Marseille and Toulouse. The others have their own page. The exact link is under each consulate.'],
      ['Always start from the consulate’s website to reach the booking page. The 18 websites share the same form of address: consulat-paris-algerie.fr, consulat-lyon-algerie.fr, and so on.'],
      ['This page does not book appointments. Symloop is not connected to any consulate and cannot act on a file.'],
    ],
    hDiff: 'When two official websites disagree', pDiff: 'We compared the embassy’s page with the 18 consulate websites. These are the differences we found in the addresses, phone numbers, links and hours. When they differed, we followed the consulate’s website.',
    diff: [
      ['Saint-Étienne, phone', 'The embassy gives 04 77 80 67 83. On the consulate’s website that number is the fax, and the phone is 04 77 59 31 41.'],
      ['Seine-Saint-Denis, link', 'The embassy’s tool opens consulat-bonigny-algerie.fr, with a typing error: the address does not answer. The right one is consulat-bobigny-algerie.fr.'],
      ['Lille, postcode', '59800 on the embassy’s page, 59000 on the consulate’s website, for the same street.'],
      ['Montpellier, postcode', '34080 on the embassy’s page. The consulate’s website writes 34080 in one place and 34070 in another. We kept 34080.'],
      ['Strasbourg, Saturday', 'Closes at 15:00 on the home page, at 14:30 on the contact page.'],
    ],
    hDev: 'Putting this list into an app', pDev: 'A website for the diaspora, a paperwork service or a travel agency soon has to ask “which consulate?”. This is what we plan for when we build this kind of tool.',
    dev: [
      ['Ask for the department, not the nearest city', 'Someone living in Chartres depends on Nanterre, and someone living in Tours depends on Paris. Distance does not decide.'],
      ['Keep the code as text', '01 becomes 1 in a spreadsheet, and Corsica is written 2A and 2B. Yet a Corsican postcode starts with 20.'],
      ['A dated table of assignments', 'A department can move to another consulate. A start date and an end date avoid rewriting old files.'],
      ['Hours by day, with breaks', 'Besançon closes between 11:30 and 13:00 on weekdays. One opening time and one closing time are not enough.'],
      ['Closures kept apart', 'French public holidays, Algerian public holidays, Ramadan: keep a list of exceptions that someone can fill in without a developer.'],
      ['Paris time', 'Someone using your app from Algiers sees French opening hours. Say so next to them.'],
      ['Phone numbers in international format', '+33 followed by the number without its first zero. It can be dialled from France and from Algeria.'],
      ['Source and date on the screen', 'Two official websites can contradict each other. Show where the information comes from and when someone last read it.'],
    ],
    js: 'Finding the consulate of a postcode in JavaScript', jsP: 'The function uses the JSON file on this page. It returns a list, because a Corsican postcode can match two departments.',
    pub: ['Does your project have customers in France and a service in Algeria? Read ', ['how to take payment in euros and deliver in Algeria', EURO], ' and ', ['how to stop two people booking the same slot', SLOT], '.'],
    sym: 'Symloop builds iOS and Android apps, web platforms, custom software and AI systems from Algiers and Sétif, with more than 100 projects delivered. You approve a written scope before we start, you see a demonstration every two weeks, and the code and the accounts are in your name.', cta: 'Talk about your project',
    faqT: 'Frequently asked questions',
    faq: (n) => [
      ['How many Algerian consulates are there in France?', '18: five consulates general (Paris, Lille, Lyon, Marseille, Strasbourg) and thirteen consulates (Bobigny, Créteil, Nanterre, Pontoise, Besançon, Bordeaux, Grenoble, Metz, Montpellier, Nantes, Nice, Saint-Étienne, Toulouse).'],
      ['Which Algerian consulate do I depend on?', 'The one for the department you live in. For example, Seine-Saint-Denis depends on Bobigny, Val-de-Marne on Créteil, Yvelines on Nanterre and Val-d’Oise on Pontoise.'],
      ['Is there an Algerian consulate in Paris?', 'Yes, the consulate general at 1 Passage du Trône, 75011 Paris. It serves Paris, Cher, Indre, Indre-et-Loire, Loir-et-Cher, Loiret and the overseas territories. The suburbs depend on Bobigny, Créteil, Nanterre or Pontoise.'],
      ['On which days are the Algerian consulates closed?', `On Sundays and Mondays, since they receive the public from Tuesday to Saturday. We found the hours of ${n} consulates out of 18. Extra closures apply on some public holidays.`],
      ['How do I book an appointment at the Algerian consulate?', 'From the website of your consulate. The link is under each address. Seven consulates use the same platform, consulat-algerie-rdv.fr.'],
      ['Which consulate serves Corsica and the overseas territories?', 'Nice for Corsica and Paris for the overseas territories, according to the tool on the embassy’s website.'],
      ['Is there an Excel file of the Algerian consulates in France?', 'Yes, on this page: addresses, phones, hours, links, and a sheet with the departments. The same data is available in CSV and JSON.'],
    ],
    method: 'Method', methodP: [
      ['The list comes from the page ', ['“Représentations algériennes en France”', U.rep], ' of the embassy’s website, and the assignment of departments comes from ', ['its lookup tool', U.amb], '. We read both on 30 December 2026.'],
      ['We then opened the 18 consulate websites on the same day. They all answered. Addresses, phone numbers and hours were compared one by one. For Paris, the phone number comes from the embassy’s page.'],
      ['The town names in the search are added by us to guide you. The official list only gives departments.'],
    ],
    limits: 'Limits', limitsP: [['This page is not an official document. Opening hours can change overnight: the consulate’s website is the reference.'], ['We did not find the reception hours of Grenoble and Pontoise on the pages we read. We called no number and tested no booking.'], ['We give no fees, no list of documents, no advice on a file and no names of people.']],
    fix: 'Report a mistake', fixP: 'Has an address or an opening time changed? Write to us with the link to the consulate’s page.',
    related: [['Public holidays in Algeria in 2027', '/jours-feries-algerie-2027-calendrier-excel-ics-json/'], ['Online public services in Algeria', '/services-publics-en-ligne-algerie/'], ['The 34 ministries and their websites', '/liste-ministeres-algerie-sites-officiels-noms-arabe-francais-anglais-excel-json/'], ['Launching a startup in Algeria from France (guide)', START], ['Managing a rented flat in Algeria from France (guide)', FLAT], ['Mobile apps: what Symloop builds', '/services/mobile/'], ['All our verified lists', '/tech-algerie/']], home: 'Home',
  },
  ar: {
    seoTitle: 'قنصليات الجزائر في فرنسا: 18 عنواناً حسب المقاطعة',
    seoDescription: 'قنصليات الجزائر في فرنسا: 18 عنواناً مع الهاتف وأوقات الاستقبال ورابط الموعد. اكتب رقم مقاطعتك أو رمزك البريدي لتجد قنصليتك. ملفات Excel وCSV وJSON.',
    keywords: 'قنصليات الجزائر في فرنسا, القنصلية الجزائرية في فرنسا, القنصلية الجزائرية, قنصلية الجزائر بباريس, القنصلية الجزائرية في ليون, القنصلية الجزائرية في فرنسا بوبيني, consulat algérie france',
    title: 'قنصليات الجزائر في فرنسا: العناوين الـ18 وقنصليتك حسب مقاطعتك',
    lead: 'للجزائر 18 قنصلية في فرنسا: خمس قنصليات عامة و13 قنصلية. تتبع قنصليتك المقاطعة التي تسكن فيها: اكتب رقمها في الخانة، أو اكتب رمزك البريدي.',
    verified: 'تاريخ التحقق', by: 'صفحة تنشرها Symloop، وهي شركة خاصة', nb: '18 قنصلية، و96 مقاطعة وما وراء البحار',
    search: 'رقم المقاطعة أو الرمز البريدي أو مدينة كبيرة', try: ['93200', '69', 'مرسيليا', '2A'],
    local: 'يجري البحث داخل متصفحك، ولا يُرسل أي شيء.',
    all: 'القنصليات الـ18، تبدأ بباريس ومنطقتها.', dep: (d, n) => `${d}: ${n}.`, many: (n, c) => `عدد المقاطعات المطابقة ${n}، وعدد قنصلياتها ${c}. اكتب الاسم كاملاً أو الرقم.`,
    manyOne: (n) => `عدد المقاطعات المطابقة ${n}، وكلها تابعة للقنصلية نفسها.`, none: (x) => `لم نجد «${x}». اكتب رقم المقاطعة أو أرقام الرمز البريدي الخمسة.`, over: 'ما وراء البحار',
    pre: 'يدل الرمز البريدي على المقاطعة في أغلب الحالات. لبعض البلديات رمز مقاطعة مجاورة، والمقاطعة هي التي تُحتسب.',
    name: (r) => `${r.general ? 'القنصلية العامة للجزائر' : 'قنصلية الجزائر'} ب${r.cityAr}`, short: (r) => r.cityAr,
    hours: 'أوقات الاستقبال', days: ['من الثلاثاء إلى الجمعة', 'من الثلاثاء إلى السبت', 'السبت'], noHours: 'لم نجدها في الصفحات التي قرأناها', and: ' و', rdv: 'حجز موعد', rdvVisa: 'حجز موعد (التأشيرة)', rdvPass: 'حجز موعد (جواز السفر)', site: 'الموقع', deps: 'المقاطعات',
    note: { 'saint-etienne': 'يذكر موقع السفارة رقماً آخر، وهو رقم الفاكس في موقع القنصلية.', pontoise: 'سحب جوازات السفر بدون موعد: من الثلاثاء إلى السبت، من 08:30 إلى 15:00.', strasbourg: 'السبت: تذكر صفحة أخرى من الموقع الساعة 14:30.', lille: 'تكتب السفارة الرمز 59800 لمدينة ليل.' },
    download: 'تحميل القائمة', free: 'جدولان: القنصليات، ثم المقاطعات مع قنصلية كل منها. يمكن إعادة الاستعمال بحرية مع رابط إلى هذه الصفحة.',
    hDep: 'أي قنصلية لأي مقاطعة؟', pDep: 'هذا هو التوزيع كما تعطيه أداة البحث في موقع السفارة. تتبع كورسيكا قنصلية نيس، وتتبع مناطق ما وراء البحار قنصلية باريس.',
    hAvant: 'قبل أن تتنقل', pAvant: [
      ['تفتح القنصليات من الثلاثاء إلى السبت، حسب ', ['موقع السفارة', U.rep], '. فلا استقبال إذن يومي الأحد والاثنين.'],
      ['اطّلع على الصفحة الرئيسية لموقع القنصلية في اليوم السابق. ففي 30 ديسمبر 2026 أعلنت ليل ومرسيليا ونانتير ونانت ونيس وبونتواز الإغلاق يوم الجمعة 1 جانفي 2027. وتنشر بوبيني وليون أيضاً أوقاتاً خاصة بشهر رمضان.'],
      ['للتأشيرات في كثير من الأحيان أوقات خاصة أقصر. ففي ميتز مثلاً، يكون الإيداع من 09:00 إلى 12:00 والسحب من 13:00 إلى 14:30، من الثلاثاء إلى الجمعة.'],
      ['بعض القنصليات تتنقل. ففي 30 ديسمبر 2026 أعلنت مواقعها عن مداومة في مدينة لومان يوم 3 جانفي 2027 (نانت) وفي أميان يوم 10 جانفي (ليل).'],
    ],
    hRdv: 'حجز موعد: ابدأ من موقع القنصلية', pRdv: [
      ['سبع قنصليات تحيل من صفحتها الرئيسية إلى منصة مشتركة هي consulat-algerie-rdv.fr: باريس وبوبيني ونانتير وبيزانسون وليون ومرسيليا وتولوز. ولبقية القنصليات صفحتها الخاصة. وضعنا الرابط الدقيق تحت كل قنصلية.'],
      ['ابدأ دائماً من موقع القنصلية للوصول إلى صفحة الموعد. للمواقع الـ18 شكل العنوان نفسه: consulat-paris-algerie.fr وconsulat-lyon-algerie.fr وهكذا.'],
      ['هذه الصفحة لا تحجز المواعيد. وليست لشركة Symloop صلة بأي قنصلية، ولا يمكنها التدخل في أي ملف.'],
    ],
    hDiff: 'حين يختلف موقعان رسميان', pDiff: 'قارنّا صفحة السفارة بمواقع القنصليات الـ18. هذه هي الفروق التي وجدناها في العناوين والهواتف والروابط والأوقات. وعند الاختلاف اتبعنا موقع القنصلية.',
    diff: [
      ['سانت إتيان، الهاتف', 'تعطي السفارة الرقم 04 77 80 67 83. وهو في موقع القنصلية رقم الفاكس، أما الهاتف فهو 04 77 59 31 41.'],
      ['مقاطعة 93، الرابط', 'تفتح أداة السفارة العنوان consulat-bonigny-algerie.fr، وفيه خطأ في الكتابة، فلا يجيب. العنوان الصحيح هو consulat-bobigny-algerie.fr.'],
      ['ليل، الرمز البريدي', '59800 في صفحة السفارة، و59000 في موقع القنصلية، للشارع نفسه.'],
      ['مونبلييه، الرمز البريدي', '34080 في صفحة السفارة. ويكتب موقع القنصلية 34080 في موضع و34070 في موضع آخر. احتفظنا بالرمز 34080.'],
      ['ستراسبورغ، السبت', 'الإغلاق على الساعة 15:00 في الصفحة الرئيسية، و14:30 في صفحة الاتصال.'],
    ],
    hDev: 'إدخال هذه القائمة في تطبيق', pDev: 'موقع موجّه إلى الجالية، أو خدمة وثائق إدارية، أو وكالة سفر: كلها تصل سريعاً إلى السؤال «أي قنصلية؟». هذا ما نحسب حسابه حين نبني أداة من هذا النوع.',
    dev: [
      ['اسأل عن المقاطعة، لا عن أقرب مدينة', 'ساكن مدينة شارتر يتبع نانتير، وساكن مدينة تور يتبع باريس. المسافة ليست هي التي تحدد.'],
      ['احفظ الرمز نصاً', 'يصبح 01 في جدول حسابي 1، وتُكتب كورسيكا 2A و2B. ومع ذلك يبدأ الرمز البريدي في كورسيكا بـ20.'],
      ['جدول تبعية بتواريخ', 'قد تنتقل مقاطعة إلى قنصلية أخرى. تاريخ بداية وتاريخ نهاية يغنيان عن إعادة كتابة الملفات القديمة.'],
      ['أوقات لكل يوم، مع الاستراحة', 'تغلق قنصلية بيزانسون بين 11:30 و13:00 من الثلاثاء إلى الجمعة. لا تكفي ساعة فتح واحدة وساعة إغلاق واحدة.'],
      ['أيام الإغلاق في مكان منفصل', 'الأعياد الفرنسية والأعياد الجزائرية وشهر رمضان: احتفظ بقائمة استثناءات يستطيع شخص أن يملأها دون مطوّر.'],
      ['توقيت باريس', 'من يستعمل تطبيقك من الجزائر العاصمة يرى أوقات فرنسا. اكتب ذلك بجانبها.'],
      ['الهاتف بالصيغة الدولية', 'الرمز +33 ثم الرقم بدون الصفر الأول. يمكن الاتصال به من فرنسا ومن الجزائر.'],
      ['المصدر والتاريخ على الشاشة', 'قد يتناقض موقعان رسميان. أظهر من أين جاءت المعلومة ومتى راجعها شخص آخر مرة.'],
    ],
    js: 'إيجاد القنصلية من الرمز البريدي بلغة JavaScript', jsP: 'تستعمل الدالة ملف JSON الموجود في هذه الصفحة. وتعيد قائمة لأن الرمز البريدي في كورسيكا قد يطابق مقاطعتين.',
    pub: ['هل زبائن مشروعك في فرنسا وخدمتك في الجزائر؟ اقرأ ', ['كيف تقبض باليورو وتقدم الخدمة في الجزائر', EURO], ' و', ['كيف تمنع شخصين من حجز الموعد نفسه', SLOT], '.'],
    sym: 'تبني Symloop تطبيقات iOS وAndroid ومنصات ويب وبرامج حسب الطلب وأنظمة ذكاء اصطناعي، من الجزائر العاصمة وسطيف، وقد سلّمت أكثر من 100 مشروع. توافق على نطاق عمل مكتوب قبل البدء، وترى عرضاً للتقدم كل أسبوعين، وتكون الشيفرة والحسابات باسمك.', cta: 'تحدث معنا عن مشروعك',
    faqT: 'أسئلة شائعة',
    faq: (n) => [
      ['كم عدد قنصليات الجزائر في فرنسا؟', '18 قنصلية: خمس قنصليات عامة (باريس وليل وليون ومرسيليا وستراسبورغ) و13 قنصلية (بوبيني وكريتاي ونانتير وبونتواز وبيزانسون وبوردو وغرونوبل وميتز ومونبلييه ونانت ونيس وسانت إتيان وتولوز).'],
      ['ما هي القنصلية الجزائرية التي أتبعها؟', 'قنصلية المقاطعة التي تسكن فيها. مثلاً تتبع المقاطعة 93 بوبيني، والمقاطعة 94 كريتاي، والمقاطعة 78 نانتير، والمقاطعة 95 بونتواز.'],
      ['أين تقع القنصلية الجزائرية في باريس؟', 'في 1 Passage du Trône, 75011 Paris. وهي قنصلية عامة تخدم باريس والمقاطعات 18 و36 و37 و41 و45 ومناطق ما وراء البحار. أما ضواحي باريس فتتبع بوبيني أو كريتاي أو نانتير أو بونتواز.'],
      ['ما هي أيام إغلاق القنصليات الجزائرية؟', `الأحد والاثنين، لأن الاستقبال من الثلاثاء إلى السبت. وجدنا أوقات ${n} قنصلية من أصل 18. وتُضاف أيام إغلاق في بعض الأعياد.`],
      ['كيف أحجز موعداً في القنصلية الجزائرية؟', 'من موقع قنصليتك. وضعنا الرابط تحت كل عنوان. وتستعمل سبع قنصليات المنصة نفسها consulat-algerie-rdv.fr.'],
      ['أي قنصلية لكورسيكا ولمناطق ما وراء البحار؟', 'نيس لكورسيكا، وباريس لمناطق ما وراء البحار، حسب أداة موقع السفارة.'],
      ['هل يوجد ملف Excel لقنصليات الجزائر في فرنسا؟', 'نعم، في هذه الصفحة: العناوين والهواتف والأوقات والروابط، مع ورقة للمقاطعات. والبيانات نفسها متوفرة بصيغتي CSV وJSON.'],
    ],
    method: 'المنهجية', methodP: [
      ['القائمة مأخوذة من صفحة ', ['التمثيليات الجزائرية في فرنسا', U.rep], ' في موقع السفارة، وتبعية المقاطعات من ', ['أداة البحث فيه', U.amb], '. قرأنا الاثنتين في 30 ديسمبر 2026.'],
      ['ثم فتحنا مواقع القنصليات الـ18 في اليوم نفسه، وقد أجابت كلها. قارنّا العناوين والهواتف والأوقات واحداً واحداً. أما هاتف باريس فمأخوذ من صفحة السفارة.'],
      ['أسماء المدن في البحث أضفناها نحن لتسهيل الوصول. القائمة الرسمية تذكر المقاطعات فقط. والأسماء العربية للمدن قد تُكتب بأكثر من شكل.'],
    ],
    limits: 'الحدود', limitsP: [['هذه الصفحة ليست وثيقة رسمية. قد تتغير الأوقات بين يوم وآخر، والمرجع هو موقع القنصلية.'], ['لم نجد أوقات استقبال غرونوبل وبونتواز في الصفحات التي قرأناها. ولم نتصل بأي رقم ولم نجرّب أي حجز.'], ['لا نذكر رسوماً ولا قائمة وثائق ولا نصيحة بشأن ملف ولا أسماء أشخاص.']],
    fix: 'الإبلاغ عن خطأ', fixP: 'تغيّر عنوان أو وقت؟ اكتب إلينا مع رابط صفحة القنصلية.',
    related: [['الأعياد والعطل الرسمية في الجزائر 2027', '/jours-feries-algerie-2027-calendrier-excel-ics-json/'], ['الخدمات العمومية عبر الإنترنت في الجزائر', '/services-publics-en-ligne-algerie/'], ['الوزارات الـ34 ومواقعها', '/liste-ministeres-algerie-sites-officiels-noms-arabe-francais-anglais-excel-json/'], ['إطلاق شركة ناشئة في الجزائر من فرنسا (دليل)', START], ['تسيير شقة مؤجرة في الجزائر من فرنسا (دليل)', FLAT], ['تطبيقات الهاتف: ما تبنيه Symloop', '/services/mobile/'], ['كل قوائمنا الموثقة', '/tech-algerie/']], home: 'الرئيسية',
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
const CSS = `.un-f{min-height:52px;padding:0 14px;font-size:17px;color:#fff;background:#0f0f0f;border:1px solid rgba(255,255,255,.4);border-radius:6px;width:100%;font-family:inherit}.un-f:focus-visible,.un-b:focus-visible{outline:2px solid #E9CD86;outline-offset:2px}.un-b{min-height:46px;padding:0 16px;border-radius:6px;border:1px solid rgba(255,255,255,.4);background:none;color:#fff;font:inherit;font-size:16px;cursor:pointer}.un-l{list-style:none;margin:0;padding:0}.un-l>li{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:6px 40px;padding:20px 0;border-bottom:1px solid rgba(255,255,255,.12);font-size:16px;line-height:1.55}.un-l h3{font-size:18px;font-weight:500;margin:0 0 4px}.un-l p{margin:2px 0 0;font-size:15.5px;line-height:1.6;color:rgba(255,255,255,.82)}.un-l a{text-decoration:underline}.un-d{list-style:none;margin:18px 0 0;padding:0;columns:3 250px;column-gap:36px;font-size:15px;line-height:1.5}.un-d li{break-inside:avoid;padding:6px 0;border-bottom:1px solid rgba(255,255,255,.08);color:rgba(255,255,255,.75)}.un-d b{font-weight:500;color:#fff}@media(max-width:760px){.un-l>li{grid-template-columns:minmax(0,1fr);padding:18px 0}}`;
const A = { color: '#fff', textDecorationColor: 'rgba(255,255,255,.4)', textUnderlineOffset: 3 };
const PRE = { margin: '12px 0 26px', padding: 18, background: '#0f0f0f', border: '1px solid rgba(255,255,255,.16)', borderRadius: 6, overflowX: 'auto', fontSize: 14, lineHeight: 1.7, textAlign: 'left' };
const H3 = { fontSize: 19, fontWeight: 500, margin: '28px 0 8px' };
// addresses, phone numbers and names stay left to right inside Arabic sentences
const ltr = (s) => s.split(/((?:[a-z0-9-]+\.)+[a-z]{2,}|\d Passage du Trône, 75011 Paris|\+33|0\d(?: \d\d){4}|Symloop|Excel|JSON|CSV|iOS|Android)/).map((x, i) => (i % 2 ? <bdi key={i} dir="ltr" style={{ whiteSpace: x.length < 24 ? 'nowrap' : 'normal' }}>{x}</bdi> : x));

export default function Page({ locale }) {
  const L = ['fr', 'en', 'ar'].includes(locale) ? locale : 'fr';
  const t = T[L]; const rtl = L === 'ar'; const faq = t.faq(N_HOURS);
  const [q, setQ] = useState('');
  const hit = useMemo(() => search(q), [q]);
  const base = `https://symloop.com${L === 'en' ? '' : `/${L}`}/${SLUG}/`;
  const colon = L === 'fr' ? '\u00a0: ' : ': ';
  const flat = (x) => x.map((y) => (typeof y === 'string' ? ltr(y) : y[1][0] !== '/' ? <a key={y[1]} href={y[1]} rel="noopener" target="_blank" style={A}>{ltr(y[0])}</a> : <Link key={y[1]} href={y[1]} style={A}>{y[0]}</Link>));
  const dname = (c) => (c === '97' ? t.over : `${DEP[c][1]} (${c})`);
  const ids = hit ? [...new Set(hit.map((c) => DEP[c][2]))] : [];
  const list = hit ? CONSULATES.filter((r) => ids.includes(r.id)) : CONSULATES;
  const say = !hit ? [t.all] : !hit.length ? [t.none(q.trim())] : hit.length <= 4 ? hit.map((c) => t.dep(dname(c), t.name(BY[DEP[c][2]]))) : [ids.length === 1 ? t.manyOne(hit.length) : t.many(hit.length, ids.length)];
  const span = (x) => x.map(([a, b], i) => (<span key={a}>{i ? t.and : ''}<bdi dir="ltr" style={{ whiteSpace: 'nowrap' }}>{`${a}–${b}`}</bdi></span>));
  const same = (h) => JSON.stringify(h[0]) === JSON.stringify(h[1]);
  const day = (d) => `https://schema.org/${d}`; const WEEK = ['Tuesday', 'Wednesday', 'Thursday', 'Friday'].map(day);
  const structuredData = [
    { '@context': 'https://schema.org', '@type': 'Dataset', name: t.title, description: t.seoDescription, url: base, inLanguage: ['fr', 'en', 'ar'], dateModified: VERIFIED_ON, isAccessibleForFree: true, license: `https://symloop.com/fr/${SLUG}/`, spatialCoverage: { '@type': 'Country', name: 'France' }, creator: { '@type': 'Organization', name: 'Symloop', url: 'https://symloop.com/' }, isBasedOn: [U.rep, U.amb, ...CONSULATES.map((r) => r.site)], distribution: FILES.map(([n, f, k]) => ({ '@type': 'DataDownload', name: n, encodingFormat: k, contentUrl: `https://symloop.com${f}` })) },
    { '@context': 'https://schema.org', '@type': 'ItemList', name: t.title, numberOfItems: CONSULATES.length, itemListOrder: 'https://schema.org/ItemListUnordered', itemListElement: CONSULATES.map((r, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'GovernmentOffice', name: t.name(r), url: r.site, telephone: r.tel, address: { '@type': 'PostalAddress', streetAddress: r.street, postalCode: r.town.slice(0, 5), addressLocality: r.town.slice(6), addressCountry: 'FR' }, ...(r.hours ? { openingHoursSpecification: [...r.hours[0].map(([a, b]) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: WEEK, opens: a, closes: b })), ...r.hours[1].map(([a, b]) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: day('Saturday'), opens: a, closes: b }))] } : {}) } })) },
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
            <div role="status" style={{ margin: '18px 0 4px' }}>{say.map((x) => (<p key={x} style={{ ...S.p, margin: '0 0 4px' }}>{x}</p>))}</div>
            <p style={{ ...S.small, fontSize: 14 }}>{t.pre} {t.local}</p>
          </section>

          <div id="liste" style={{ marginTop: 14 }}><ul className="un-l">{list.map((r) => (<li key={r.id} id={`c-${r.id}`}>
            <div><h3>{t.name(r)}</h3><p><bdi dir="ltr">{r.street}, {r.town}</bdi></p><p><a href={`tel:${r.tel}`} style={A}><bdi dir="ltr" style={{ whiteSpace: 'nowrap' }}>{phone(r.tel)}</bdi></a></p>{t.note[r.id] ? <p style={{ fontSize: 14.5, color: 'rgba(255,255,255,.7)' }}>{t.note[r.id]}</p> : null}</div>
            <div>{!r.hours ? <p>{t.hours}{colon}{t.noHours}</p> : same(r.hours) ? <p>{t.days[1]}{colon}{span(r.hours[0])}</p> : <><p>{t.days[0]}{colon}{span(r.hours[0])}</p><p>{t.days[2]}{colon}{span(r.hours[1])}</p></>}
              <p><a href={r.rdv} rel="noopener" target="_blank" style={A}>{r.id === 'pontoise' ? t.rdvVisa : r.id === 'grenoble' || r.id === 'metz' ? t.rdvPass : t.rdv}</a>{' · '}<a href={r.site} rel="noopener" target="_blank" style={A}>{t.site}</a></p>
              <p style={{ fontSize: 14.5, color: 'rgba(255,255,255,.7)' }}>{t.deps}{colon}{r.deps.map((c, i) => (<span key={c}>{i ? (rtl ? '، ' : ', ') : ''}{c === '97' ? t.over : <bdi dir="ltr">{c}</bdi>}</span>))}</p></div>
          </li>))}</ul></div>

          <div style={{ margin: '40px 0 0' }}>
            <strong style={{ fontWeight: 500, fontSize: 17 }}>{t.download}</strong>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, margin: '12px 0 10px' }}>{FILES.map(([n, f]) => (<a key={f} href={f} download style={S.btn}>{n}</a>))}</div>
            <p style={{ ...S.small, fontSize: 14.5, maxWidth: 720 }}>{t.free}</p>
          </div>

          <section id="departements"><h2 style={S.h2}>{t.hDep}</h2><p style={S.p}>{t.pDep}</p>
            <ul className="un-d">{DEPARTMENTS.map(([c, n, id]) => (<li key={c}>{c === '97' ? <b>{t.over}</b> : <b><bdi dir="ltr">{c} {n}</bdi></b>}{colon}{t.short(BY[id])}</li>))}</ul></section>

          <section id="avant"><h2 style={S.h2}>{t.hAvant}</h2>{t.pAvant.map((x, i) => (<p key={i} style={S.p}>{flat(x)}</p>))}</section>
          <section id="rendez-vous"><h2 style={S.h2}>{t.hRdv}</h2>{t.pRdv.map((x, i) => (<p key={i} style={S.p}>{flat(x)}</p>))}</section>

          <section id="differences"><h2 style={S.h2}>{t.hDiff}</h2><p style={S.p}>{t.pDiff}</p>
            <dl style={{ margin: '14px 0 0', maxWidth: 760 }}>{t.diff.map(([a, b]) => (<div key={a} style={{ padding: '14px 0', borderTop: '1px solid rgba(255,255,255,.12)' }}><dt style={{ fontSize: 16.5, fontWeight: 500, margin: '0 0 4px' }}>{a}</dt><dd style={{ margin: 0, fontSize: 15.5, lineHeight: 1.65, color: 'rgba(255,255,255,.8)' }}>{ltr(b)}</dd></div>))}</dl></section>

          <section id="logiciel-ou-application"><h2 style={S.h2}>{t.hDev}</h2><p style={S.p}>{t.pDev}</p>
            <dl style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,360px),1fr))', gap: '22px 40px', margin: '22px 0 28px' }}>{t.dev.map(([a, b]) => (<div key={a}><dt style={{ fontSize: 17, fontWeight: 500, margin: '0 0 5px' }}>{a}</dt><dd style={{ margin: 0, fontSize: 15.5, lineHeight: 1.65, color: 'rgba(255,255,255,.78)' }}>{ltr(b)}</dd></div>))}</dl>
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
