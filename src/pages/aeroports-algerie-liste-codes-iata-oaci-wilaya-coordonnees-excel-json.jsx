// /aeroports-algerie-liste-codes-iata-oaci-wilaya-coordonnees-excel-json/ — source page: the 36 airports of Algeria with IATA and ICAO codes, wilaya, status and position,
// a search and a distance calculator that run in the browser, Excel, CSV and JSON files. FR / EN / AR. Data: src/data/sources/algeria-airports-2026.js.
import { useMemo, useState } from 'react';
import Link from 'next/link';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SEO from '../components/SEO';
import { WILAYAS } from '../data/sources/algeria-wilayas';
import { AIRPORTS, VERIFIED_ON } from '../data/sources/algeria-airports-2026';

const SLUG = 'aeroports-algerie-liste-codes-iata-oaci-wilaya-coordonnees-excel-json';
const AGENCY = '/blog/logiciel-agence-de-voyage-algerie-2027-un-dossier-par-voyage-places-bloquees-acomptes-echeances-fournisseurs-passeports-marge-par-dossier/';
const TRAVEL = '/blog/creer-un-site-de-voyage-algerie-2027-site-touristique-application-guide-circuits-reservation/';
const F = '/data/aeroports-algerie';
const FILES = [['Excel', `${F}.xlsx`, 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'], ['CSV', `${F}.csv`, 'text/csv'], ['JSON', `${F}.json`, 'application/json']];
const SIA = 'https://www.sia-enna.dz/';
const U = {
  enna: 'https://enna.dz/fr/a-propos/aerodrome-geres/', ennaAr: 'https://enna.dz/ar/%d8%b9%d9%86-%d8%a7%d9%84%d9%85%d9%88%d9%82%d8%b9/aerodrome-geres/', mt: 'https://www.mt.gov.dz/?page_id=2264',
  aip: `${SIA}aeronautical-information-publication.html`, idx: `${SIA}PDF/AIP/AD/AD1/AD1.3.pdf`, iata: 'https://www.iata.org/en/publications/directories/code-search/', oa: 'https://ourairports.com/countries/DZ/', wd: 'https://www.wikidata.org/wiki/Q598785', egsac: 'https://www.egsa-constantine.dz/',
};
const BY = Object.fromEntries(WILAYAS.map((w) => [w.code, w]));
const AP = Object.fromEntries(AIRPORTS.map((a) => [a.iata, a]));
const HAS = new Set(AIRPORTS.map((a) => a.w));
const WITHOUT = WILAYAS.filter((w) => !HAS.has(w.code));
const OPS = ['A', 'G', 'C', 'O'];
const DISPUTED = AIRPORTS.filter((a) => a.intl === 1);
const SKIP = new Set(['de', 'du', 'd', 'l', 'la', 'aeroport', 'airport', 'of', 'مطار']);
const words = (s) => s.normalize('NFD').replace(/[\u0300-\u036f\u064B-\u065F]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').toLowerCase().split(/[^\p{L}\p{N}]+/u).filter((x) => x && !SKIP.has(x)).map((x) => x.replace(/^ال(?=.{3})/, ''));
const HAY = AIRPORTS.map((a) => words(`${a.fr} ${a.ar} ${a.nfr} ${a.nar} ${a.alt} ${BY[a.w].fr} ${BY[a.w].ar}`));
const search = (raw, st, op) => {
  const q = words(raw); const code = raw.trim().toUpperCase();
  const pool = AIRPORTS.map((a, i) => [a, HAY[i]]).filter(([a]) => (st === '' || a.intl === Number(st)) && (!op || a.op === op));
  const exact = pool.filter(([a]) => a.iata === code || a.icao === code);
  if (exact.length) return exact.map(([a]) => a);
  return pool.filter(([a, w]) => q.every((x) => w.some((y) => y.startsWith(x)) || a.iata.toLowerCase().startsWith(x) || (x.length > 2 && a.icao.toLowerCase().startsWith(x)))).map(([a]) => a);
};
const distance = (a, b) => {
  const r = Math.PI / 180;
  const h = Math.sin(((b.lat - a.lat) * r) / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(((b.lon - a.lon) * r) / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(h));
};
const JS = `// LIST = the "airports" array of aeroports-algerie.json
function distanceKm(from, to) {
  const a = LIST.find(x => x.iata === from), b = LIST.find(x => x.iata === to);
  if (!a || !b) return null;
  const r = Math.PI / 180;
  const h = Math.sin((b.latitude - a.latitude) * r / 2) ** 2
    + Math.cos(a.latitude * r) * Math.cos(b.latitude * r)
    * Math.sin((b.longitude - a.longitude) * r / 2) ** 2;
  return Math.round(2 * 6371 * Math.asin(Math.sqrt(h)));
}
distanceKm('ALG', 'TMR'); // 1559`;
const DATE = { fr: '30 décembre 2026', en: '30 December 2026', ar: '30 ديسمبر 2026' };

const T = {
  fr: {
    seoTitle: 'Aéroports en Algérie : liste des 36, codes IATA et OACI',
    seoDescription: 'Liste des 36 aéroports en Algérie : code IATA, code OACI, wilaya, statut international ou national, coordonnées, distances. Fichiers Excel, CSV et JSON gratuits.',
    keywords: 'aéroports algérie, aéroport algérie liste, code iata algérie, code iata alger, aéroport algérie international, code oaci aéroport algérie, airports in algeria, عدد المطارات في الجزائر, المطارات في الجزائر',
    title: 'Aéroports en Algérie : liste des 36 aéroports, avec codes IATA et OACI',
    lead: 'L’Algérie a 36 aéroports exploités par l’ENNA, l’organisme public de la navigation aérienne : 12 internationaux et 24 nationaux. Le ministère des Transports nomme les mêmes 36, mais il en compte 19 internationaux. Voici chaque aéroport avec ses codes, sa wilaya et sa position.',
    verified: 'Vérifié le', by: 'Page publiée par Symloop', nb: '36 aéroports',
    search: 'Ville, code, nom ou wilaya', try: ['ALG', 'Sétif', 'DAOO'], st: 'Statut', op: 'Gestionnaire', all: 'Tous',
    local: 'La recherche se fait dans votre navigateur. Rien n’est envoyé.',
    count: (n) => (n === 0 ? 'Aucun des 36 aéroports ne correspond.' : n === 1 ? '1 aéroport.' : `${n} aéroports.`),
    intl: { 2: 'International', 1: 'International selon le ministère seulement', 0: 'National' }, sheet: 'Fiche officielle', noSheet: 'Sans fiche dans la publication aéronautique', head: { iata: 'IATA', icao: 'OACI' },
    ops: { A: 'SGSIA (Alger)', G: 'EGSA Alger', C: 'EGSA Constantine', O: 'EGSA Oran' },
    download: 'Télécharger la liste', free: 'Codes, noms en français et en arabe, wilaya, statut, gestionnaire, position, altitude, pistes et douane. Libre de réutilisation, avec un lien vers cette page.',
    hInt: 'Combien d’aéroports internationaux : 12 ou 19 ?', pInt: [
      ['Les deux nombres sont officiels. L’', ['ENNA', U.enna], ' en compte 12, et la ', ['publication d’information aéronautique', U.idx], ' donne le même groupe. Le ', ['ministère des Transports', U.mt], ' en compte 19.'],
      ['La différence tient à sept aéroports : Batna, Béjaïa, Biskra, Chlef, Djanet, Jijel et Sétif. Le ministère les range parmi les internationaux. La publication aéronautique les marque « national ».'],
      ['Leurs fiches officielles indiquent pourtant un service de douane et de police aux frontières. « National » ne veut donc pas dire « sans vol vers l’étranger ». Pour un voyage précis, regardez le programme de la compagnie.'],
    ],
    cInt: ['Aéroport', 'Douane et police, selon la fiche'], cu: { h24: '24 heures sur 24', flights: 'Aux heures des vols' },
    hKm: 'Distance entre deux aéroports', from: 'Départ', to: 'Arrivée', km: (a, b, k, n) => `${a} – ${b} : ${k} km à vol d’oiseau, soit ${n} milles marins.`, same: 'Choisissez deux aéroports différents.', pKm: 'C’est la ligne la plus courte entre les deux positions. L’avion suit une route un peu plus longue, et la route terrestre l’est beaucoup plus.',
    hCode: 'Code IATA ou code OACI ?', pCode: [
      ['Le code IATA a trois lettres. Il est sur le billet et l’étiquette du bagage : ALG pour Alger. Le code OACI en a quatre. Les pilotes et les contrôleurs l’utilisent : DAAG pour le même aéroport. En Algérie, les 36 commencent par DA.'],
      ['Nous avons cherché chaque code IATA dans ', ['l’outil de recherche de l’IATA', U.iata], ', qui se présente comme une source officielle pour les codes qu’elle attribue. Les 36 y sont. Trois autres codes algériens y sont aussi : BFW (Sidi Bel Abbès), MQV (Mostaganem) et TAF (Oran Tafaraoui). Ces lieux ne sont pas dans les 36.'],
    ],
    hTrap: 'Des codes à ne pas recopier', traps: [
      ['QLD, QZN, QMH et SKI', ['La base libre ', ['Wikidata', U.wd], ' les donne pour Blida, Relizane, Oum El Bouaghi et Skikda. L’outil de l’IATA ne renvoie rien pour ces quatre codes.']],
      ['AAV et QFX', ['Le site de l’', ['EGSA Constantine', U.egsac], ' affiche AAV pour Annaba et QFX pour Batna. L’IATA donne AAE et BLJ. Dans son outil, AAV est l’aéroport Allah Valley, à Surallah.']],
      ['ORN', ['C’est le code de l’aéroport Ahmed Ben Bella, et aussi celui de la ville d’Oran, qui regroupe ORN et TAF.']],
      ['ELG et ELU', ['ELG est El Goléa, ELU est El Oued. Une lettre change, et les deux villes sont à plus de 400 km.']],
    ],
    hWho: 'Qui gère les aéroports ?', pWho: ['Quatre établissements se partagent les bâtiments et l’accueil, selon le ', ['ministère', U.mt], '. L’ENNA s’occupe de la navigation aérienne dans tous.'],
    hWil: 'Quelles wilayas ont un aéroport ?', pWil: (a, b, n) => `${a} wilayas sur 69 ont au moins un des 36 aéroports. Illizi, Laghouat et Ouargla en ont deux. Les ${b} autres n’en ont pas : ${n}.`,
    pMoved: 'Huit aéroports ont changé de wilaya avec les nouveaux découpages : Timimoun (49), Bordj Badji Mokhtar (50), In Salah (53), In Guezzam (54), Touggourt (55), Djanet (56), El Goléa (58) et Bou Saâda (68).',
    hDev: 'Mettre cette liste dans un logiciel', pDev: 'Agence de voyage, réservation, transport de personnel, fret : voici ce que nous prévoyons quand une application demande un aéroport.',
    dev: [
      ['Deux colonnes pour les codes', 'IATA pour le voyageur, OACI pour l’exploitation. L’un ne se déduit pas de l’autre : Tébessa est TEE et DABS.'],
      ['Le code n’est pas le nom', 'Affichez toujours la ville à côté. TMR et TMX sont Tamanrasset et Timimoun.'],
      ['Plusieurs orthographes', 'Tamanrasset ou Tamenghasset, El Goléa ou El Meniaâ, In Salah ou Aïn Salah, et les noms arabes. La recherche doit toutes les trouver.'],
      ['Ville et aéroport à part', 'L’aéroport de Batna est à 35 km de la ville, selon sa fiche. Le transfert compte dans le voyage.'],
      ['Codes de wilaya', 'Dans OurAirports, cinq aéroports du Sud portent un code de région différent du code officiel de leur wilaya. Refaites ce lien vous-même.'],
      ['Position en degrés décimaux', 'La publication écrit 364140N. Une carte attend 36,69444. La minute n’est pas un centième de degré.'],
      ['Statut avec sa source', 'Gardez « international » avec le nom de la source et la date, puisque deux sources officielles diffèrent.'],
      ['Heure d’Algérie', 'L’Algérie est à UTC plus une heure. Enregistrez l’heure en UTC et le fuseau Africa/Algiers.'],
    ],
    js: 'Calculer la distance en JavaScript', jsP: 'La fonction utilise le fichier JSON de cette page.',
    sym: 'Symloop construit des logiciels sur mesure, des plateformes web, des applications iOS et Android et des systèmes d’IA, depuis Alger et Sétif. Vous validez un périmètre écrit avant le départ, vous voyez une démonstration toutes les deux semaines, et le code comme les comptes sont à votre nom.', cta: 'Parler de votre projet',
    faqT: 'Questions fréquentes', faq: [
      ['Combien y a-t-il d’aéroports en Algérie ?', '36 aéroports sont exploités par l’ENNA et nommés par le ministère des Transports, selon leurs pages lues le 30 décembre 2026. Le pays a aussi des pistes militaires et de petits terrains, qui ne sont pas dans cette liste.'],
      ['Quels sont les aéroports internationaux d’Algérie ?', 'Douze pour toutes les sources : Adrar, Alger, Annaba, Constantine, Ghardaïa, Hassi Messaoud, In Amenas, Oran, Tamanrasset, Tébessa, Tiaret et Tlemcen. Le ministère ajoute Batna, Béjaïa, Biskra, Chlef, Djanet, Jijel et Sétif, soit 19.'],
      ['Quel est le code IATA de l’aéroport d’Alger ?', 'ALG. Son code OACI est DAAG. L’aéroport s’appelle Houari Boumediene.'],
      ['Quelle est la différence entre code IATA et code OACI ?', 'Le code IATA a trois lettres et sert aux billets et aux bagages. Le code OACI a quatre lettres et sert à la navigation aérienne.'],
      ['Quel aéroport algérien a la piste la plus longue ?', 'Béchar, avec 3 622 mètres, puis Oran avec 3 600 mètres. Alger et Tamanrasset ont des pistes de 3 500 mètres. Trois aéroports n’ont pas de fiche et ne sont pas comparés.'],
      ['Y a-t-il un aéroport à Tizi Ouzou, Blida ou Mostaganem ?', 'Pas parmi les 36. Blida et Mostaganem ont un terrain d’aviation, mais ni l’ENNA ni le ministère ne les nomment dans leur liste.'],
      ['Existe-t-il un fichier Excel des aéroports ?', 'Oui, sur cette page : codes, noms, wilaya, statut, position, altitude et pistes, en Excel, CSV et JSON.'],
    ],
    method: 'Méthode', methodP: [
      ['Un aéroport est retenu s’il figure à la fois sur la page de l’', ['ENNA', U.enna], ' et sur celle du ', ['ministère des Transports', U.mt], '. Les deux listes contiennent les mêmes 36.'],
      ['Position, altitude, pistes et douane viennent de la fiche de chaque aéroport dans la ', ['publication d’information aéronautique', U.aip], ', dont l’index est daté du 26 novembre 2026. Trois aéroports n’y ont pas de fiche : Hassi R’Mel, Laghouat et Mecheria. Leur position vient d’', ['OurAirports', U.oa], ', une base du domaine public.'],
      ['Nous avons comparé les 33 autres positions avec OurAirports : l’écart ne dépasse jamais 1,5 km. La wilaya suit le ', ['découpage en 69 wilayas', '/liste-69-wilayas-algerie-codes-excel-json/'], '. Tout a été lu le 30 décembre 2026.'],
    ],
    limits: 'Limites', limitsP: [['Cette page ne sert pas à voler. Un pilote utilise la publication en vigueur et les avis aux navigateurs aériens.'], ['Elle ne dit pas quels aéroports ont des vols aujourd’hui. Certains n’ont peut-être aucune ligne régulière.'], ['Les noms diffèrent d’une source à l’autre. À Touggourt, la publication écrit Nesrat Hachani, l’IATA Sidi Mahdi. Les noms arabes suivent l’usage courant.']],
    fix: 'Signaler une erreur', fixP: 'Un code, un nom ou un statut a changé ? Écrivez-nous avec le lien de la page officielle.',
    related: [['Logiciel pour agence de voyage (guide)', AGENCY], ['Créer un site de voyage (guide)', TRAVEL], ['Logiciels d’agence de voyage en Algérie', '/logiciels-agence-de-voyage-algerie/'], ['Sites de réservation en ligne', '/sites-reservation-en-ligne-algerie/'], ['Les 69 wilayas : codes et fichiers', '/liste-69-wilayas-algerie-codes-excel-json/'], ['Jours fériés 2027', '/jours-feries-algerie-2027-calendrier-excel-ics-json/'], ['Logiciels et applications : ce que Symloop construit', '/services/software-engineering/'], ['Toutes nos listes vérifiées', '/tech-algerie/']], home: 'Accueil',
  },
  en: {
    seoTitle: 'Airports in Algeria: list of 36 with IATA and ICAO codes',
    seoDescription: 'Airports in Algeria: all 36 with IATA code, ICAO code, wilaya, international or national status, coordinates and distances. Free Excel, CSV and JSON files.',
    keywords: 'airports in algeria, algeria airports codes, algeria airport code list, how many airports in algeria, international airports in algeria, algiers airport code, algeria icao codes',
    title: 'Airports in Algeria: the 36 airports, with IATA and ICAO codes',
    lead: 'Algeria has 36 airports operated by ENNA, the public body for air navigation: 12 international and 24 national. The ministry of transport names the same 36, but counts 19 as international. Here is each airport with its codes, its wilaya (province) and its position.',
    verified: 'Verified on', by: 'Page published by Symloop', nb: '36 airports',
    search: 'City, code, name or wilaya', try: ['ALG', 'Sétif', 'DAOO'], st: 'Status', op: 'Operator', all: 'All',
    local: 'The search runs in your browser. Nothing is sent.',
    count: (n) => (n === 0 ? 'None of the 36 airports matches.' : n === 1 ? '1 airport.' : `${n} airports.`),
    intl: { 2: 'International', 1: 'International for the ministry only', 0: 'National' }, sheet: 'Official sheet', noSheet: 'No sheet in the aeronautical publication', head: { iata: 'IATA', icao: 'ICAO' },
    ops: { A: 'SGSIA (Algiers)', G: 'EGSA Alger', C: 'EGSA Constantine', O: 'EGSA Oran' },
    download: 'Download the list', free: 'Codes, names in French and Arabic, wilaya, status, operator, position, elevation, runways and customs. Free to reuse, with a link to this page.',
    hInt: 'How many international airports: 12 or 19?', pInt: [
      ['Both numbers are official. ', ['ENNA', U.enna], ' counts 12, and the ', ['aeronautical information publication', U.idx], ' gives the same group. The ', ['ministry of transport', U.mt], ' counts 19.'],
      ['Seven airports make the difference: Batna, Béjaïa, Biskra, Chlef, Djanet, Jijel and Sétif. The ministry lists them as international. The aeronautical publication marks them “national”.'],
      ['Yet their official sheets show a customs and immigration service. So “national” does not mean “no flights abroad”. For a given trip, check the airline’s timetable.'],
    ],
    cInt: ['Airport', 'Customs and immigration, from the sheet'], cu: { h24: '24 hours a day', flights: 'During flight hours' },
    hKm: 'Distance between two airports', from: 'From', to: 'To', km: (a, b, k, n) => `${a} – ${b}: ${k} km in a straight line, or ${n} nautical miles.`, same: 'Choose two different airports.', pKm: 'This is the shortest line between the two positions. A plane follows a slightly longer route, and the road is much longer.',
    hCode: 'IATA code or ICAO code?', pCode: [
      ['The IATA code has three letters. It is on the ticket and the baggage tag: ALG for Algiers. The ICAO code has four. Pilots and controllers use it: DAAG for the same airport. In Algeria, all 36 start with DA.'],
      ['We looked up every IATA code in ', ['IATA’s own search tool', U.iata], ', which describes itself as an official source for the codes it assigns. All 36 are there. So are three other Algerian codes: BFW (Sidi Bel Abbès), MQV (Mostaganem) and TAF (Oran Tafaraoui). Those places are not among the 36.'],
    ],
    hTrap: 'Codes you should not copy', traps: [
      ['QLD, QZN, QMH and SKI', ['The open database ', ['Wikidata', U.wd], ' gives them for Blida, Relizane, Oum El Bouaghi and Skikda. IATA’s tool returns nothing for these four codes.']],
      ['AAV and QFX', ['The website of ', ['EGSA Constantine', U.egsac], ' shows AAV for Annaba and QFX for Batna. IATA gives AAE and BLJ. In its tool, AAV is Allah Valley airport, in Surallah.']],
      ['ORN', ['This is the code of Ahmed Ben Bella airport, and also of the city of Oran, which groups ORN and TAF.']],
      ['ELG and ELU', ['ELG is El Goléa, ELU is El Oued. One letter changes, and the two towns are more than 400 km apart.']],
    ],
    hWho: 'Who runs the airports?', pWho: ['Four public companies share the terminals and passenger services, according to the ', ['ministry', U.mt], '. ENNA handles air navigation in all of them.'],
    hWil: 'Which wilayas have an airport?', pWil: (a, b, n) => `${a} of the 69 wilayas have at least one of the 36 airports. Illizi, Laghouat and Ouargla have two. The other ${b} have none: ${n}.`,
    pMoved: 'Eight airports changed wilaya when new ones were created: Timimoun (49), Bordj Badji Mokhtar (50), In Salah (53), In Guezzam (54), Touggourt (55), Djanet (56), El Goléa (58) and Bou Saâda (68).',
    hDev: 'Using this list in software', pDev: 'Travel agency, booking, staff transport, freight: this is what we plan for when an application asks for an airport.',
    dev: [
      ['Two columns for the codes', 'IATA for the traveller, ICAO for operations. You cannot work one out from the other: Tébessa is TEE and DABS.'],
      ['The code is not the name', 'Always show the city next to it. TMR and TMX are Tamanrasset and Timimoun.'],
      ['Several spellings', 'Tamanrasset or Tamenghasset, El Goléa or El Meniaâ, In Salah or Aïn Salah, and the Arabic names. The search must find them all.'],
      ['City and airport kept apart', 'Batna airport is 35 km from the city, according to its sheet. The transfer is part of the trip.'],
      ['Wilaya codes', 'In OurAirports, five airports in the south carry a region code that differs from the official code of their wilaya. Build this link yourself.'],
      ['Position in decimal degrees', 'The publication writes 364140N. A map expects 36.69444. A minute is not a hundredth of a degree.'],
      ['Status with its source', 'Store “international” with the name of the source and the date, since two official sources differ.'],
      ['Algerian time', 'Algeria is one hour ahead of UTC. Store the time in UTC and the time zone Africa/Algiers.'],
    ],
    js: 'Working out the distance in JavaScript', jsP: 'The function uses the JSON file from this page.',
    sym: 'Symloop builds custom software, web platforms, iOS and Android apps and AI systems, from Algiers and Sétif. You approve a written scope before we start, you see a demo every two weeks, and the code and the accounts are in your name.', cta: 'Talk about your project',
    faqT: 'Frequently asked questions', faq: [
      ['How many airports are there in Algeria?', '36 airports are operated by ENNA and named by the ministry of transport, according to their pages read on 30 December 2026. The country also has military runways and small airfields, which are not in this list.'],
      ['Which airports in Algeria are international?', 'Twelve for every source: Adrar, Algiers, Annaba, Constantine, Ghardaïa, Hassi Messaoud, In Amenas, Oran, Tamanrasset, Tébessa, Tiaret and Tlemcen. The ministry adds Batna, Béjaïa, Biskra, Chlef, Djanet, Jijel and Sétif, which makes 19.'],
      ['What is the airport code for Algiers?', 'ALG is the IATA code. The ICAO code is DAAG. The airport is named Houari Boumediene.'],
      ['What is the difference between an IATA code and an ICAO code?', 'The IATA code has three letters and is used for tickets and baggage. The ICAO code has four letters and is used for air navigation.'],
      ['Which Algerian airport has the longest runway?', 'Béchar, with 3,622 metres, then Oran with 3,600 metres. Algiers and Tamanrasset have runways of 3,500 metres. Three airports have no sheet and are not compared.'],
      ['Is there an airport in Tizi Ouzou, Blida or Mostaganem?', 'Not among the 36. Blida and Mostaganem have an airfield, but neither ENNA nor the ministry names them in its list.'],
      ['Is there an Excel file of the airports?', 'Yes, on this page: codes, names, wilaya, status, position, elevation and runways, in Excel, CSV and JSON.'],
    ],
    method: 'Method', methodP: [
      ['An airport is included if it appears both on ', ['ENNA’s page', U.enna], ' and on the page of the ', ['ministry of transport', U.mt], '. Both lists contain the same 36.'],
      ['Position, elevation, runways and customs come from each airport’s sheet in the ', ['aeronautical information publication', U.aip], ', whose index is dated 26 November 2026. Three airports have no sheet there: Hassi R’Mel, Laghouat and Mecheria. Their position comes from ', ['OurAirports', U.oa], ', a public-domain database.'],
      ['We compared the other 33 positions with OurAirports: the gap is never more than 1.5 km. The wilaya follows the ', ['69-wilaya division', '/liste-69-wilayas-algerie-codes-excel-json/'], '. Everything was read on 30 December 2026.'],
    ],
    limits: 'Limits', limitsP: [['This page is not for flying. Pilots use the publication in force and the notices to airmen.'], ['It does not say which airports have flights today. Some may have no scheduled route at all.'], ['Names differ between sources. In Touggourt, the publication writes Nesrat Hachani and IATA writes Sidi Mahdi. Arabic names follow common usage.']],
    fix: 'Report an error', fixP: 'Has a code, a name or a status changed? Write to us with the link to the official page.',
    related: [['Travel agency software (guide)', AGENCY], ['Building a travel website (guide)', TRAVEL], ['Travel agency software in Algeria', '/logiciels-agence-de-voyage-algerie/'], ['Online booking sites', '/sites-reservation-en-ligne-algerie/'], ['The 69 wilayas: codes and files', '/liste-69-wilayas-algerie-codes-excel-json/'], ['Public holidays 2027', '/jours-feries-algerie-2027-calendrier-excel-ics-json/'], ['Software and apps: what Symloop builds', '/services/software-engineering/'], ['All our verified lists', '/tech-algerie/']], home: 'Home',
  },
  ar: {
    seoTitle: 'المطارات في الجزائر: قائمة 36 مطاراً مع رموز IATA و ICAO',
    seoDescription: 'عدد المطارات في الجزائر 36 مطاراً: رمز IATA ورمز ICAO والولاية، دولي أو وطني، والإحداثيات والمسافات بينها. ملفات Excel و CSV و JSON مجانية.',
    keywords: 'المطارات في الجزائر, عدد المطارات في الجزائر, المطارات الدولية في الجزائر, قائمة المطارات الجزائرية, رمز مطار الجزائر, كود مطار الجزائر, رموز المطارات الجزائرية',
    title: 'المطارات في الجزائر: قائمة 36 مطاراً مع رموزها الدولية',
    lead: 'في الجزائر 36 مطاراً تستغلّها المؤسسة الوطنية للملاحة الجوية: 12 دولياً و24 وطنياً. وتذكر وزارة النقل المطارات نفسها، لكنها تعدّ منها 19 دولياً. هذه هي المطارات كلها مع رموزها وولاياتها ومواقعها.',
    verified: 'تم التحقق في', by: 'صفحة من نشر Symloop', nb: '36 مطاراً',
    search: 'المدينة أو الرمز أو الاسم أو الولاية', try: ['ALG', 'سطيف', 'DAOO'], st: 'الصنف', op: 'المسيّر', all: 'الكل',
    local: 'يجري البحث داخل متصفحك، ولا يُرسل أي شيء.',
    count: (n) => (n === 0 ? 'لا يوجد مطار مطابق بين المطارات الـ 36.' : n === 1 ? 'مطار واحد.' : n === 2 ? 'مطاران.' : n < 11 ? `${n} مطارات.` : `${n} مطاراً.`),
    intl: { 2: 'دولي', 1: 'دولي حسب الوزارة فقط', 0: 'وطني' }, sheet: 'البطاقة الرسمية', noSheet: 'بلا بطاقة في نشرة الطيران', head: { iata: 'IATA', icao: 'ICAO' },
    ops: { A: 'SGSIA (الجزائر)', G: 'EGSA الجزائر', C: 'EGSA قسنطينة', O: 'EGSA وهران' },
    download: 'تحميل القائمة', free: 'الرموز والأسماء بالفرنسية والعربية والولاية والصنف والمسيّر والموقع والارتفاع والمدارج والجمارك. يمكن إعادة استعمالها بحرية مع رابط إلى هذه الصفحة.',
    hInt: 'كم عدد المطارات الدولية: 12 أم 19؟', pInt: [
      ['العددان رسميان. ', ['المؤسسة الوطنية للملاحة الجوية', U.ennaAr], ' تعدّ 12 مطاراً، و', ['نشرة معلومات الطيران', U.idx], ' تعطي المجموعة نفسها. أما ', ['وزارة النقل', U.mt], ' فتعدّ 19.'],
      ['الفرق في سبعة مطارات: باتنة وبجاية وبسكرة والشلف وجانت وجيجل وسطيف. تضعها الوزارة بين المطارات الدولية، وتكتب النشرة أمامها «وطني».'],
      ['ومع ذلك تذكر بطاقاتها الرسمية وجود الجمارك وشرطة الحدود. فكلمة «وطني» لا تعني أنه بلا رحلات إلى الخارج. ولرحلة معيّنة، راجع برنامج شركة الطيران.'],
    ],
    cInt: ['المطار', 'الجمارك وشرطة الحدود حسب البطاقة'], cu: { h24: 'على مدار الساعة', flights: 'في أوقات الرحلات' },
    hKm: 'المسافة بين مطارين', from: 'من', to: 'إلى', km: (a, b, k, n) => `من ${a} إلى ${b}: ${k} كم في خط مستقيم، أي ${n} ميلاً بحرياً.`, same: 'اختر مطارين مختلفين.', pKm: 'هذا أقصر خط بين الموقعين. مسار الطائرة أطول قليلاً، والطريق البري أطول بكثير.',
    hCode: 'ما الفرق بين رمز IATA ورمز ICAO؟', pCode: [
      ['رمز IATA من ثلاثة أحرف، ويظهر على التذكرة وبطاقة الأمتعة: ALG لمطار الجزائر. ورمز ICAO من أربعة أحرف يستعمله الطيارون والمراقبون: DAAG للمطار نفسه. وتبدأ رموز المطارات الـ 36 كلها بالحرفين DA.'],
      ['بحثنا عن كل رمز في ', ['أداة البحث لدى IATA', U.iata], '، وهي تعرّف نفسها مصدراً رسمياً للرموز التي تمنحها. الرموز الـ 36 موجودة كلها. وتوجد أيضاً ثلاثة رموز جزائرية أخرى: BFW (سيدي بلعباس) و MQV (مستغانم) و TAF (طفراوي بوهران)، وهي ليست من المطارات الـ 36.'],
    ],
    hTrap: 'رموز لا تنقلها كما هي', traps: [
      ['QLD و QZN و QMH و SKI', ['تعطيها قاعدة البيانات المفتوحة ', ['Wikidata', U.wd], ' للبليدة وغليزان وأم البواقي وسكيكدة. ولا تعطي أداة IATA أي نتيجة لهذه الرموز الأربعة.']],
      ['AAV و QFX', ['يعرض موقع ', ['EGSA قسنطينة', U.egsac], ' الرمز AAV لعنابة و QFX لباتنة. أما IATA فتعطي AAE و BLJ، والرمز AAV عندها لمطار Allah Valley في Surallah.']],
      ['ORN', ['هو رمز مطار أحمد بن بلة، ورمز مدينة وهران أيضاً، وهي تجمع ORN و TAF.']],
      ['ELG و ELU', ['ELG هو القليعة (المنيعة)، و ELU هو الوادي. يتغيّر حرف واحد، وبين المدينتين أكثر من 400 كم.']],
    ],
    hWho: 'من يسيّر المطارات؟', pWho: ['تتقاسم أربع مؤسسات المباني واستقبال المسافرين حسب ', ['الوزارة', U.mt], '. وتتولّى المؤسسة الوطنية للملاحة الجوية الملاحة في جميعها.'],
    hWil: 'ما الولايات التي فيها مطار؟', pWil: (a, b, n) => `${a} ولاية من 69 فيها مطار واحد على الأقل من المطارات الـ 36. وفي إيليزي والأغواط وورقلة مطاران. أما الولايات الـ ${b} الأخرى فليس فيها أي منها: ${n}.`,
    pMoved: 'تغيّرت ولاية ثمانية مطارات مع إنشاء الولايات الجديدة: تيميمون (49) وبرج باجي مختار (50) وإن صالح (53) وإن قزام (54) وتقرت (55) وجانت (56) والقليعة (58) وبوسعادة (68).',
    hDev: 'استعمال القائمة في برنامج', pDev: 'وكالة سفر أو حجز أو نقل عمال أو شحن: هذا ما نحسب له حساباً عندما يطلب التطبيق اختيار مطار.',
    dev: [
      ['عمودان للرموز', 'رمز IATA للمسافر ورمز ICAO للتشغيل. ولا يُستنتج أحدهما من الآخر: تبسة هي TEE و DABS.'],
      ['الرمز ليس الاسم', 'اعرض المدينة بجانبه دائماً. TMR هو تمنراست و TMX هو تيميمون.'],
      ['عدة طرق للكتابة', 'إن صالح أو عين صالح، القليعة أو المنيعة، تقرت أو توقرت، والأسماء بالفرنسية. يجب أن يجدها البحث كلها.'],
      ['المدينة والمطار منفصلان', 'مطار باتنة على بعد 35 كم من المدينة حسب بطاقته. والانتقال إليه جزء من الرحلة.'],
      ['رموز الولايات', 'في قاعدة OurAirports تحمل خمسة مطارات في الجنوب رمز منطقة يختلف عن الرمز الرسمي لولايتها. أعد هذا الربط بنفسك.'],
      ['الموقع بالدرجات العشرية', 'تكتب النشرة 364140N، وتنتظر الخريطة 36.69444. فالدقيقة ليست جزءاً من مئة من الدرجة.'],
      ['الصنف مع مصدره', 'احفظ كلمة «دولي» مع اسم المصدر والتاريخ، لأن مصدرين رسميين يختلفان.'],
      ['توقيت الجزائر', 'تتقدّم الجزائر ساعة واحدة على UTC. احفظ الوقت بتوقيت UTC مع المنطقة الزمنية Africa/Algiers.'],
    ],
    js: 'حساب المسافة بلغة JavaScript', jsP: 'تستعمل الدالة ملف JSON الموجود في هذه الصفحة.',
    sym: 'تبني Symloop برامج مخصّصة ومنصات ويب وتطبيقات iOS و Android وأنظمة ذكاء اصطناعي من الجزائر العاصمة وسطيف. توافق على نطاق مكتوب قبل البدء، وترى عرضاً كل أسبوعين، ويكون الكود والحسابات باسمك.', cta: 'حدّثنا عن مشروعك',
    faqT: 'أسئلة شائعة', faq: [
      ['كم عدد المطارات في الجزائر؟', '36 مطاراً تستغلّها المؤسسة الوطنية للملاحة الجوية وتذكرها وزارة النقل، حسب صفحتيهما في 30 ديسمبر 2026. وفي البلاد أيضاً مدارج عسكرية ومطارات صغيرة ليست في هذه القائمة.'],
      ['ما هي المطارات الدولية في الجزائر؟', 'اثنا عشر مطاراً حسب كل المصادر: أدرار والجزائر وعنابة وقسنطينة وغرداية وحاسي مسعود وإن أميناس ووهران وتمنراست وتبسة وتيارت وتلمسان. وتضيف الوزارة باتنة وبجاية وبسكرة والشلف وجانت وجيجل وسطيف، فيصبح العدد 19.'],
      ['ما هو رمز مطار الجزائر؟', 'رمز IATA هو ALG، ورمز ICAO هو DAAG. واسم المطار هواري بومدين.'],
      ['ما الفرق بين رمز IATA ورمز ICAO؟', 'رمز IATA من ثلاثة أحرف ويُستعمل للتذاكر والأمتعة. ورمز ICAO من أربعة أحرف ويُستعمل للملاحة الجوية.'],
      ['ما هو المطار الجزائري صاحب أطول مدرج؟', 'مطار بشار بطول 3622 متراً، ثم وهران بطول 3600 متر. وفي الجزائر العاصمة وتمنراست مدارج بطول 3500 متر. وثلاثة مطارات بلا بطاقة لم تدخل في المقارنة.'],
      ['هل يوجد مطار في تيزي وزو أو البليدة أو مستغانم؟', 'ليس بين المطارات الـ 36. في البليدة ومستغانم مطار صغير، لكن المؤسسة والوزارة لا تذكرانه في قائمتيهما.'],
      ['هل يوجد ملف Excel للمطارات؟', 'نعم، في هذه الصفحة: الرموز والأسماء والولاية والصنف والموقع والارتفاع والمدارج، بصيغ Excel و CSV و JSON.'],
    ],
    method: 'المنهجية', methodP: [
      ['يدخل المطار في القائمة إذا ورد في صفحة ', ['المؤسسة الوطنية للملاحة الجوية', U.ennaAr], ' وفي صفحة ', ['وزارة النقل', U.mt], ' معاً. والقائمتان تضمّان المطارات الـ 36 نفسها.'],
      ['الموقع والارتفاع والمدارج والجمارك من بطاقة كل مطار في ', ['نشرة معلومات الطيران', U.aip], '، وفهرسها مؤرّخ في 26 نوفمبر 2026. وليس لثلاثة مطارات بطاقة فيها: حاسي الرمل والأغواط والمشرية. فأخذنا موقعها من ', ['OurAirports', U.oa], '، وهي قاعدة بيانات في الملك العام.'],
      ['قارنّا المواقع الـ 33 الأخرى مع OurAirports، ولم يتجاوز الفرق 1.5 كم. والولاية حسب ', ['التقسيم إلى 69 ولاية', '/liste-69-wilayas-algerie-codes-excel-json/'], '. قُرئ كل شيء في 30 ديسمبر 2026.'],
    ],
    limits: 'الحدود', limitsP: [['هذه الصفحة ليست للطيران. يستعمل الطيار النشرة السارية والإعلانات الموجّهة للطيارين.'], ['لا تقول هذه الصفحة أي مطار فيه رحلات اليوم. وقد لا يكون في بعضها أي خط منتظم.'], ['تختلف الأسماء بين المصادر. في تقرت تكتب النشرة نصرات حشاني، وتكتب IATA سيدي مهدي. والأسماء العربية هنا حسب الاستعمال الشائع.']],
    fix: 'الإبلاغ عن خطأ', fixP: 'هل تغيّر رمز أو اسم أو صنف؟ راسلنا مع رابط الصفحة الرسمية.',
    related: [['برنامج وكالة سفر (دليل)', AGENCY], ['إنشاء موقع سفر (دليل)', TRAVEL], ['برامج وكالات السفر في الجزائر', '/logiciels-agence-de-voyage-algerie/'], ['مواقع الحجز عبر الإنترنت', '/sites-reservation-en-ligne-algerie/'], ['الولايات الـ 69: الرموز والملفات', '/liste-69-wilayas-algerie-codes-excel-json/'], ['العطل الرسمية 2027', '/jours-feries-algerie-2027-calendrier-excel-ics-json/'], ['البرامج والتطبيقات: ما تبنيه Symloop', '/services/software-engineering/'], ['كل قوائمنا الموثّقة', '/tech-algerie/']], home: 'الرئيسية',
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
const CSS = `.ae-f,.ae-s{min-height:52px;padding:0 14px;font-size:17px;color:#fff;background:#0f0f0f;border:1px solid rgba(255,255,255,.4);border-radius:6px;width:100%;font-family:inherit}.ae-f:focus-visible,.ae-s:focus-visible,.ae-b:focus-visible{outline:2px solid #E9CD86;outline-offset:2px}.ae-b{min-height:46px;padding:0 16px;border-radius:6px;border:1px solid rgba(255,255,255,.4);background:none;color:#fff;font:inherit;font-size:16px;cursor:pointer}.ae-l{list-style:none;margin:0;padding:0}.ae-l li{display:grid;grid-template-columns:76px 72px minmax(0,1fr) 180px 230px;gap:4px 20px;align-items:baseline;padding:14px 0;border-bottom:1px solid rgba(255,255,255,.1);font-size:17px;line-height:1.45}.ae-l b{font-size:25px;font-weight:600;color:#E9CD86;letter-spacing:.03em;line-height:1.1}.ae-l i{font-style:normal;font-size:15.5px;color:rgba(255,255,255,.75)}.ae-l span{color:rgba(255,255,255,.7);font-size:15px}.ae-l div span{display:block}.ae-l a{font-size:15px}.ae-h{display:grid;grid-template-columns:76px 72px 1fr;gap:20px;font-size:14px;color:rgba(255,255,255,.7);padding:0 0 8px;border-bottom:1px solid rgba(255,255,255,.3)}.ae-p section,.ae-l li{scroll-margin-top:84px}@media(max-width:820px){.ae-br{display:none}.ae-l li>span a{margin-inline-start:10px}.ae-l li,.ae-h{grid-template-columns:62px minmax(0,1fr) auto;gap:3px 14px}.ae-l li{padding:12px 0}.ae-l b{font-size:22px;grid-column:1;grid-row:1}.ae-l i{grid-column:3;grid-row:1}.ae-l div{grid-column:2;grid-row:1}.ae-l li>span{grid-column:2/-1}.ae-h span:nth-child(2){order:3}.ae-h span:nth-child(3){order:2}}`;
const A = { color: '#fff', textDecorationColor: 'rgba(255,255,255,.4)', textUnderlineOffset: 3 };
const PRE = { margin: '12px 0 26px', padding: 18, background: '#0f0f0f', border: '1px solid rgba(255,255,255,.16)', borderRadius: 6, overflowX: 'auto', fontSize: 14, lineHeight: 1.7, textAlign: 'left' };
const H3 = { fontSize: 19, fontWeight: 500, margin: '28px 0 8px' };
const TB = { width: '100%', borderCollapse: 'collapse', maxWidth: 760 };
const GRID = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,240px),1fr))', gap: 12 };
// codes and figures inside Arabic sentences stay left to right
const ltr = (s) => s.split(/([A-Z][A-Za-z/]*(?: Valley)?|\d+[A-Z]|\d+[.,]\d+)/).map((x, i) => (i % 2 ? <bdi key={i} dir="ltr">{x}</bdi> : x));

export default function Page({ locale }) {
  const L = ['fr', 'en', 'ar'].includes(locale) ? locale : 'fr';
  const t = T[L]; const rtl = L === 'ar';
  const [q, setQ] = useState(''); const [st, setSt] = useState(''); const [op, setOp] = useState('');
  const [from, setFrom] = useState('ALG'); const [to, setTo] = useState('TMR');
  const list = useMemo(() => search(q, st, op), [q, st, op]);
  const base = `https://symloop.com${L === 'en' ? '' : `/${L}`}/${SLUG}/`;
  const tx = (s) => (rtl ? ltr(s) : s);
  const flat = (x) => x.map((y, i) => (typeof y === 'string' ? <span key={i}>{tx(y)}</span> : y[1][0] !== '/' ? <a key={y[1]} href={y[1]} rel="noopener" target="_blank" style={A}>{y[0]}</a> : <Link key={y[1]} href={y[1]} style={A}>{y[0]}</Link>));
  const place = (w) => (rtl ? w.ar : L === 'en' && w.code === '16' ? 'Algiers' : w.fr);
  const city = (a) => (rtl ? a.ar : L === 'en' && a.iata === 'ALG' ? 'Algiers' : a.fr);
  const name = (a) => (rtl ? a.nar : a.nfr);
  const sep = rtl ? '، ' : ', ';
  const num = (n) => (L === 'en' ? Math.round(n).toLocaleString('en-US') : L === 'fr' ? String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, '\u00a0') : String(Math.round(n)));
  const d = distance(AP[from], AP[to]);
  const pick = (id, v, set) => (<select id={id} className="ae-s" style={{ marginTop: 6 }} value={v} onChange={(e) => set(e.target.value)}>{AIRPORTS.map((a) => (<option key={a.iata} value={a.iata}>{city(a)} ({a.iata})</option>))}</select>);
  const structuredData = [
    { '@context': 'https://schema.org', '@type': 'Dataset', name: t.title, description: t.seoDescription, url: base, inLanguage: ['fr', 'en', 'ar'], dateModified: VERIFIED_ON, isAccessibleForFree: true, license: `https://symloop.com/fr/${SLUG}/`, spatialCoverage: { '@type': 'Country', name: 'Algeria' }, creator: { '@type': 'Organization', name: 'Symloop', url: 'https://symloop.com/' }, isBasedOn: [U.enna, U.mt, U.aip, U.iata], distribution: FILES.map(([n, f, k]) => ({ '@type': 'DataDownload', name: n, encodingFormat: k, contentUrl: `https://symloop.com${f}` })) },
    { '@context': 'https://schema.org', '@type': 'ItemList', name: t.title, numberOfItems: AIRPORTS.length, itemListOrder: 'https://schema.org/ItemListUnordered', itemListElement: AIRPORTS.map((a, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'Airport', name: name(a) ? `${city(a)} – ${name(a)}` : city(a), iataCode: a.iata, icaoCode: a.icao, geo: { '@type': 'GeoCoordinates', latitude: a.lat, longitude: a.lon }, address: { '@type': 'PostalAddress', addressRegion: place(BY[a.w]), addressCountry: 'DZ' } } })) },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: t.faq.map(([a, b]) => ({ '@type': 'Question', name: a, acceptedAnswer: { '@type': 'Answer', text: b } })) },
  ];
  return (
    <>
      <SEO title={t.seoTitle} description={t.seoDescription} keywords={t.keywords} type="article" structuredData={structuredData} localBusiness={false} breadcrumbs={[{ name: t.home, url: 'https://symloop.com/' }, { name: t.title, url: base }]} />
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <main dir={rtl ? 'rtl' : 'ltr'} style={S.main}>
        <article className="ae-p" style={S.wrap}>
          <h1 style={S.h1}>{t.title}</h1>
          <p style={S.lead}>{t.lead}</p>
          <div style={S.meta}><span>{t.verified} <time dateTime={VERIFIED_ON}>{DATE[L]}</time></span><span>{t.nb}</span><span>{t.by}</span></div>

          <section id="chercher" style={{ margin: '36px 0 0', maxWidth: 760 }}>
            <label htmlFor="aq" style={{ display: 'block', margin: '0 0 8px', fontSize: 17 }}>{t.search}</label>
            <input id="aq" className="ae-f" type="search" dir="auto" value={q} onChange={(e) => setQ(e.target.value)} autoComplete="off" autoCapitalize="none" spellCheck={false} />
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, margin: '10px 0 0' }}>{t.try.map((x) => (<button key={x} type="button" className="ae-b" onClick={() => { setQ(x); setSt(''); setOp(''); }}><bdi>{x}</bdi></button>))}</div>
            <div style={{ ...GRID, margin: '16px 0 0' }}>
              <label style={{ fontSize: 15 }}>{t.st}<select id="as" className="ae-s" style={{ marginTop: 6 }} value={st} onChange={(e) => setSt(e.target.value)}><option value="">{t.all}</option>{[2, 1, 0].map((x) => (<option key={x} value={x}>{t.intl[x]}</option>))}</select></label>
              <label style={{ fontSize: 15 }}>{t.op}<select id="ao" className="ae-s" style={{ marginTop: 6 }} value={op} onChange={(e) => setOp(e.target.value)}><option value="">{t.all}</option>{OPS.map((x) => (<option key={x} value={x}>{t.ops[x]}</option>))}</select></label>
            </div>
            <p role="status" style={{ ...S.p, margin: '18px 0 4px' }}>{t.count(list.length)}</p>
            <p style={{ ...S.small, fontSize: 14 }}>{t.local}</p>
          </section>

          <section id="liste" style={{ margin: '26px 0 0' }}>
            {list.length ? <div className="ae-h" aria-hidden="true"><span>{t.head.iata}</span><span>{t.head.icao}</span><span>{t.cInt[0]}</span></div> : null}
            <ul className="ae-l">{list.map((a) => (<li key={a.iata} id={a.iata}><b><bdi dir="ltr">{a.iata}</bdi></b><i><bdi dir="ltr">{a.icao}</bdi></i><div>{city(a)}{name(a) ? <span>{name(a)}</span> : null}</div><span>{a.w} {place(BY[a.w])}</span><span>{t.intl[a.intl]}<br className="ae-br" />{' '}{a.aip ? <a href={`${SIA}PDF/AIP/AD/AD2/${a.icao}/${a.icao}.pdf`} rel="noopener" target="_blank" style={A} aria-label={`${t.sheet} ${a.iata}`}>{t.sheet}</a> : t.noSheet}</span></li>))}</ul>
          </section>

          <div style={{ margin: '40px 0 0' }}>
            <strong style={{ fontWeight: 500, fontSize: 17 }}>{t.download}</strong>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, margin: '12px 0 10px' }}>{FILES.map(([n, f]) => (<a key={f} href={f} download style={S.btn}>{n}</a>))}</div>
            <p style={{ ...S.small, fontSize: 14.5, maxWidth: 720 }}>{t.free}</p>
          </div>

          <section id="internationaux"><h2 style={S.h2}>{t.hInt}</h2>{t.pInt.map((x, i) => (<p key={i} style={S.p}>{flat(x)}</p>))}
            <table style={{ ...TB, marginTop: 18 }}><thead><tr>{t.cInt.map((x) => (<th key={x} scope="col" style={S.th}>{x}</th>))}</tr></thead><tbody>{DISPUTED.map((a) => (<tr key={a.iata}><td style={{ ...S.td, color: '#fff' }}>{city(a)}</td><td style={S.td}>{t.cu[a.cu] || <bdi dir="ltr">{a.cu.replace(/(\d\d)(\d\d)/g, '$1:$2')} UTC</bdi>}</td></tr>))}</tbody></table></section>

          <section id="distance"><h2 style={S.h2}>{t.hKm}</h2>
            <div style={{ ...GRID, maxWidth: 760 }}><label style={{ fontSize: 15 }}>{t.from}{pick('af', from, setFrom)}</label><label style={{ fontSize: 15 }}>{t.to}{pick('at', to, setTo)}</label></div>
            <p role="status" style={{ ...S.p, margin: '18px 0 6px', fontSize: 20, color: '#fff' }}>{from === to ? t.same : t.km(city(AP[from]), city(AP[to]), num(d), num(d / 1.852))}</p><p style={S.p}>{t.pKm}</p></section>

          <section id="code-iata-oaci"><h2 style={S.h2}>{t.hCode}</h2>{t.pCode.map((x, i) => (<p key={i} style={S.p}>{flat(x)}</p>))}
            <h3 style={H3}>{t.hTrap}</h3><dl style={{ margin: 0, maxWidth: 760 }}>{t.traps.map(([a, b]) => (<div key={a} style={{ borderTop: '1px solid rgba(255,255,255,.12)', padding: '14px 0' }}><dt style={{ fontSize: 17, fontWeight: 600, color: GOLD, margin: '0 0 4px' }}>{tx(a)}</dt><dd style={{ ...S.p, margin: 0 }}>{flat(b)}</dd></div>))}</dl></section>

          <section id="gestionnaires"><h2 style={S.h2}>{t.hWho}</h2><p style={S.p}>{flat(t.pWho)}</p>
            <table style={TB}><tbody>{OPS.map((o) => { const x = AIRPORTS.filter((a) => a.op === o); return (<tr key={o}><td style={S.td}><span style={{ display: 'block', color: '#fff' }}>{t.ops[o]}</span>{x.map(city).join(sep)}</td><td style={{ ...S.td, ...S.num, fontSize: 18 }}>{x.length}</td></tr>); })}</tbody></table></section>

          <section id="wilayas"><h2 style={S.h2}>{t.hWil}</h2><p style={S.p}>{t.pWil(HAS.size, WITHOUT.length, WITHOUT.map(place).join(sep))}</p><p style={S.p}>{t.pMoved}</p></section>

          <section id="logiciel-ou-application"><h2 style={S.h2}>{t.hDev}</h2><p style={S.p}>{t.pDev}</p>
            <dl style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,360px),1fr))', gap: '22px 40px', margin: '22px 0 28px' }}>{t.dev.map(([a, b]) => (<div key={a}><dt style={{ fontSize: 17, fontWeight: 500, margin: '0 0 5px' }}>{a}</dt><dd style={{ margin: 0, fontSize: 15.5, lineHeight: 1.65, color: 'rgba(255,255,255,.78)' }}>{tx(b)}</dd></div>))}</dl>
            <h3 style={H3}>{tx(t.js)}</h3><p style={S.p}>{tx(t.jsP)}</p><pre dir="ltr" tabIndex={0} style={PRE}><code>{JS}</code></pre>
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
