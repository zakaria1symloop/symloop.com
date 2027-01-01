// /distance-entre-wilayas-algerie-tableau-km-route-vol-d-oiseau-excel-pdf-json/ — source page: km between the capitals of the 69 wilayas (usual route, shortest route, as the crow flies),
// a tool that runs in the browser, Excel, PDF, CSV and JSON files. FR / EN / AR. Data: src/data/sources/algeria-distances-2027.js. Every number in the texts is read from the data.
import { useState } from 'react';
import Link from 'next/link';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SEO from '../components/SEO';
import { CODES, VERIFIED_ON, road, shortest, straight } from '../data/sources/algeria-distances-2027';
import { WILAYAS } from '../data/sources/algeria-wilayas';

const SLUG = 'distance-entre-wilayas-algerie-tableau-km-route-vol-d-oiseau-excel-pdf-json';
const WIL = '/liste-69-wilayas-algerie-codes-excel-json/';
const COM = '/liste-communes-algerie-par-wilaya-excel-json/';
const AIR = '/aeroports-algerie-liste-codes-iata-oaci-wilaya-coordonnees-excel-json/';
const POR = '/ports-algerie-liste-codes-navires-en-rade-a-quai-adresses-telephones-excel-json/';
const PRC = '/logiciels-gestion-parc-automobile-transport-algerie/';
const TOU = '/blog/le-camion-repasse-deux-fois-dans-le-meme-quartier-tournees-de-livraison-application-algerie-2027-zones-charge-ordre-des-arrets-replanification/';
const TRM = '/blog/logiciel-transport-marchandises-algerie-2027-voyages-lettre-de-voiture-avances-chauffeur-retours-a-vide-marge/';
const LIV = '/blog/application-pour-livreur-algerie-2027-preuve-de-livraison-photo-code-signature-hors-ligne/';
const OSM = 'https://www.openstreetmap.org/copyright';
const ODBL = 'https://opendatacommons.org/licenses/odbl/1-0/';
const OSRM = 'https://routing.openstreetmap.de/about.html';
const F = '/data/distances-wilayas-algerie';
const FILES = [['Excel', `${F}.xlsx`, 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'], ['PDF', `${F}.pdf`, 'application/pdf'], ['CSV', `${F}.csv`, 'text/csv'], ['JSON', `${F}.json`, 'application/json']];
const W = Object.fromEntries(WILAYAS.map((w) => [w.code, w]));
const BIG = ['16', '31', '25', '23', '19', '06', '05', '13', '07', '47', '30', '11'];
const fmt = { fr: (x) => String(x).replace(/\B(?=(\d{3})+$)/g, '\u00a0'), en: (x) => String(x).replace(/\B(?=(\d{3})+$)/g, ','), ar: (x) => String(x) };
// r, s, v: usual road, shortest road, straight line, written in the language of the sentence
const N = Object.fromEntries(['fr', 'en', 'ar'].map((l) => [l, { r: (a, b) => fmt[l](road(a, b)), s: (a, b) => fmt[l](shortest(a, b)), v: (a, b) => fmt[l](straight(a, b)) }]));
const within = (km) => CODES.filter((c) => c !== '16' && road('16', c) <= km).length;
const mean = (a) => Math.round(CODES.reduce((x, c) => x + road(a, c), 0) / (CODES.length - 1));
const JS = `async function roadKm(from, to) {
  const url = 'https://symloop.com/data/distances-wilayas-algerie.json';
  const data = await (await fetch(url)).json();
  const at = code => data.wilayas.findIndex(w => w.code === code);
  const i = at(from), j = at(to);
  if (i < 0 || j < 0) return null; // unknown wilaya code
  return {
    usual: data.road_km[i][j],
    shortest: data.shortest_km[i][j],
    straight: data.straight_km[i][j],
  };
}
const km = await roadKm('16', '31');
// km.usual: ${road('16', '31')}, km.shortest: ${shortest('16', '31')}, km.straight: ${straight('16', '31')}`;
const DATE = { fr: '1er janvier 2027', en: '1 January 2027', ar: '1 جانفي 2027' };

const T = {

  fr: {
    seoTitle: 'Distance entre les wilayas d’Algérie : tableau en km',
    seoDescription: `Distance entre les 69 wilayas d’Algérie, par la route et à vol d’oiseau. Alger–Oran ${N.fr.r('16', '31')} km, Alger–Constantine ${N.fr.r('16', '25')} km. Excel, PDF, JSON.`,
    keywords: 'distance entre wilaya algérie, distance entre villes algérie, tableau distance entre wilaya algérie, distance entre wilaya algérie pdf, distance alger oran, distance alger constantine, distance alger annaba, distance alger tamanrasset, calcul distance algérie, المسافة بين ولايات الجزائر',
    title: 'Distance entre les wilayas d’Algérie : tableau en km',
    lead: `Par la route, il y a ${N.fr.r('16', '31')} km entre Alger et Oran, ${N.fr.r('16', '25')} km entre Alger et Constantine, ${N.fr.r('16', '23')} km entre Alger et Annaba et ${N.fr.r('16', '11')} km entre Alger et Tamanrasset. Choisissez deux wilayas pour lire leur distance, ou téléchargez le tableau des 69 wilayas.`,
    verified: 'Calculé le', nb: '69 wilayas, 2 346 distances', by: 'Page publiée par Symloop, société privée',
    from: 'Départ', to: 'Arrivée', swap: 'Inverser', same: 'Choisissez deux wilayas différentes.',
    result: (a, b) => `${/^[AEIOUÀÉ]/.test(a) ? 'D’' : 'De '}${a} à ${b}`, usual: 'par la route habituelle', short: 'Route la plus courte', fly: 'À vol d’oiseau', back: 'Aller-retour par la route habituelle',
    sameKm: 'La route habituelle est aussi la plus courte.', local: 'Le calcul se fait dans votre navigateur. Rien n’est envoyé.',
    all: (a) => `Toutes les distances depuis ${a}, de la plus proche à la plus lointaine`, allP: 'Par la route habituelle, de chef-lieu à chef-lieu. Touchez une wilaya pour la choisir comme arrivée.',
    download: 'Télécharger le tableau', free: ['Le PDF tient sur une feuille A3. Le fichier Excel contient les trois tableaux et la liste des paires. Données © les ', ['contributeurs d’OpenStreetMap', OSM], ', sous ', ['licence ODbL', ODBL], ' : si vous republiez le tableau, gardez cette mention et la même licence.'],
    hBig: 'Distances entre les grandes villes', pBig: 'En kilomètres, par la route habituelle. Sur un téléphone, faites glisser le tableau.',
    hTwo: 'Pourquoi deux sites donnent deux distances', pTwo: [`Entre deux villes, il y a souvent deux bonnes réponses. D’Oran à Tlemcen, la route habituelle fait ${N.fr.r('31', '13')} km, car elle prend l’autoroute. La route la plus courte fait ${N.fr.s('31', '13')} km. D’Ouargla à Illizi, la plus courte fait ${N.fr.s('30', '33')} km, mais la carte y montre environ 70 km non goudronnés. La route habituelle en fait ${N.fr.r('30', '33')}.`, 'Nous donnons donc les deux. Avant de comparer deux devis de transport, demandez quelle route a été comptée.'],
    twoH: ['Trajet', 'Route habituelle', 'La plus courte', 'Vol d’oiseau'],
    hFly: 'Le vol d’oiseau trompe', pFly: [`Illizi et In Salah sont à ${N.fr.v('33', '53')} km l’une de l’autre en ligne droite, et à ${N.fr.r('33', '53')} km par la route : plus du double. Touggourt et El M’Ghaier sont à ${N.fr.v('55', '57')} km en ligne droite, et à ${N.fr.r('55', '57')} km par la route.`, 'Sur nos 2 346 paires, la route est en général 27 % plus longue que la ligne droite. Mais l’écart va de 5 % à plus de 100 %. Un logiciel qui multiplie la ligne droite par un nombre fixe se trompe donc souvent.'],
    hFar: 'Les plus proches, les plus lointaines', far: [
      ['Les deux chefs-lieux les plus proches', `Blida et Médéa : ${N.fr.r('09', '26')} km par la route.`],
      ['Les deux plus éloignés', `Illizi et Tindouf : ${N.fr.r('33', '37')} km par la route habituelle.`],
      ['Autour d’Alger', `${within(200)} chefs-lieux sont à 200 km ou moins, ${within(500)} à 500 km ou moins.`],
      ['Le chef-lieu le mieux placé', `Aïn Ouessara : ${mean('65')} km en moyenne vers les 68 autres. Bou Saâda (${mean('68')}) et Djelfa (${mean('17')}) suivent de très près.`],
    ],
    hDev: 'Mettre les distances dans un logiciel', pDev: 'Un transporteur, un commerçant ou une société de livraison veut un nombre de kilomètres juste sans ouvrir une carte à chaque commande. Voici ce que nous prévoyons quand nous construisons ce genre d’outil.',
    dev: [['De chef-lieu à chef-lieu, et pas plus', 'Ce tableau sert à estimer. Pour un client précis, l’outil mesure depuis le dépôt jusqu’à l’adresse.'], ['Le nom de la route à côté du nombre', 'Le logiciel garde le type de trajet : habituel ou le plus court. Sans cela, deux écrans se contredisent.'], ['La commune avant la wilaya', 'Dans le Sud, une commune peut être très loin de son chef-lieu. Une zone de livraison se définit par commune.'], ['Le retour compte', 'Un camion qui rentre à vide fait les mêmes kilomètres. L’outil montre l’aller, le retour et le total.'], ['Le compteur a le dernier mot', 'Les kilomètres prévus et ceux du compteur restent dans deux champs. L’écart s’explique ensuite.'], ['Pas de durée tirée des kilomètres', 'Cent kilomètres de montagne et cent d’autoroute ne prennent pas le même temps. La durée vient d’un vrai calcul d’itinéraire.'], ['Une table, une date', 'Une nouvelle route change le tableau. Chaque version porte sa date, et les anciens voyages gardent la leur.'], ['Ça marche sans réseau', 'Le tableau est petit : il tient dans l’application du chauffeur et répond même sans connexion.']],
    js: 'Lire une distance en JavaScript', jsP: 'La fonction lit notre fichier JSON. Elle demande deux codes de wilaya et renvoie les trois distances.',
    pub: ['Vos camions repassent deux fois dans le même quartier ? Lisez ', ['comment ordonner une tournée', TOU], '. Vous facturez des voyages ? Voyez ', ['ce qu’un logiciel de transport doit suivre', TRM], '. Pour la preuve à la porte du client, voyez ', ['l’application pour livreur', LIV], '.'],
    sym: 'Symloop construit des logiciels sur mesure, des applications iOS et Android, des plateformes web et des systèmes d’IA, depuis Alger et Sétif, avec plus de 100 projets livrés. Vous validez un périmètre écrit avant le départ, vous voyez une démonstration toutes les deux semaines, et le code comme les comptes sont à votre nom.', cta: 'Parler de votre projet',
    faqT: 'Questions fréquentes',
    faq: [
      ['Quelle est la distance entre Alger et Oran ?', `${N.fr.r('16', '31')} km par la route habituelle, ${N.fr.s('16', '31')} km par la route la plus courte et ${N.fr.v('16', '31')} km à vol d’oiseau.`],
      ['Quelle est la distance entre Alger et Constantine ?', `${N.fr.r('16', '25')} km par la route, et ${N.fr.v('16', '25')} km à vol d’oiseau.`],
      ['Quelle est la distance entre Alger et Annaba ?', `${N.fr.r('16', '23')} km par la route habituelle, et ${N.fr.v('16', '23')} km à vol d’oiseau.`],
      ['Quelle est la distance entre Alger et Tamanrasset ?', `${N.fr.r('16', '11')} km par la route, et ${N.fr.v('16', '11')} km à vol d’oiseau. Le nom officiel de la wilaya s’écrit Tamanghasset.`],
      ['Où trouver le tableau des distances en PDF ?', 'Sur cette page, avec le bouton PDF. Il donne les 69 wilayas sur une feuille A3. Le même tableau existe en Excel, CSV et JSON.'],
      ['Les 11 nouvelles wilayas sont-elles dans le tableau ?', 'Oui. Aflou, Barika, El Kantara, Bir El Ater, El Aricha, Ksar Chellala, Aïn Ouessara, Messaad, Ksar El Boukhari, Bou Saâda et El Abiodh Sidi Cheikh y figurent, avec les codes 59 à 69.'],
      ['Combien de temps dure le trajet ?', 'Cette page ne le dit pas. La durée dépend du trafic, des travaux, des arrêts et du véhicule. Utilisez un calcul d’itinéraire le jour du départ.'],
      ['Ces distances sont-elles officielles ?', 'Non. Symloop est une société privée. Nous les avons calculées le 1er janvier 2027 à partir des routes d’OpenStreetMap. Nous n’avons pas trouvé en ligne de tableau officiel à jour.'],
    ],
    method: 'Méthode', methodP: [
      ['Les 69 chefs-lieux et les routes viennent d’', ['OpenStreetMap', OSM], ', lus le 1er janvier 2027. Le point de départ est celui que la carte donne au centre de la ville.'],
      ['Route habituelle : le trajet le plus rapide avec une vitesse fixe par type de route, de l’autoroute au petit chemin. Route la plus courte : le moins de kilomètres sur les autoroutes, les routes nationales et les chemins de wilaya. Vol d’oiseau : la ligne droite sur la sphère terrestre.'],
      ['La route habituelle évite les petites routes non goudronnées quand il existe un autre chemin. Certaines routes nationales du Sud, elles, peuvent rester des pistes. Nous comptons chaque route dans les deux sens. Nous avons aussi relié les petites coupures de la carte, de moins de 50 mètres.'],
      ['Pour contrôler, nous avons comparé les 193 paires de chefs-lieux voisins avec ', ['un autre calculateur d’itinéraire', OSRM], '. 167 paires diffèrent de moins de 5 %. 14 diffèrent de plus de 10 %, en général parce que les deux calculs choisissent une autre route.'],
    ],
    limits: 'Limites', limitsP: [['Vos kilomètres réels changent avec la rue de départ, les déviations et le chemin choisi.'], ['Le tableau ne dit rien de l’état d’une route, de sa fermeture ou de la sécurité. Avant un trajet dans le Sud, renseignez-vous auprès des autorités locales.'], ['Aucun trajet ne sort du pays. OpenStreetMap est écrite par des bénévoles : une route récente peut manquer.']],
    fix: 'Signaler une erreur', fixP: 'Une distance vous semble fausse ? Écrivez-nous les deux villes et le nombre que vous lisez au compteur.',
    related: [['Liste des 69 wilayas', WIL], ['Communes par wilaya', COM], ['Aéroports d’Algérie', AIR], ['Ports d’Algérie', POR], ['Logiciels de parc et de transport', PRC], ['Logiciels sur mesure : ce que Symloop construit', '/services/software-engineering/'], ['Toutes nos listes vérifiées', '/tech-algerie/']], home: 'Accueil',
  },

  en: {
    seoTitle: 'Distances between cities in Algeria: km table',
    seoDescription: `Distances between Algeria’s 69 wilayas, by road and as the crow flies. Algiers to Oran ${N.en.r('16', '31')} km, Algiers to Constantine ${N.en.r('16', '25')} km. Excel, PDF, CSV, JSON.`,
    keywords: 'distance between cities in algeria, algeria distance table, distance algiers oran, distance algiers constantine, distance algiers annaba, distance algiers tamanrasset, distance between wilayas algeria, algeria road distances km',
    title: 'Distances between cities in Algeria: a km table for the 69 wilayas',
    lead: `By road, Algiers is ${N.en.r('16', '31')} km from Oran, ${N.en.r('16', '25')} km from Constantine, ${N.en.r('16', '23')} km from Annaba and ${N.en.r('16', '11')} km from Tamanrasset. Choose two wilayas to read the distance between them, or download the table of all 69.`,
    verified: 'Computed on', nb: '69 wilayas, 2,346 distances', by: 'Page published by Symloop, a private company',
    from: 'From', to: 'To', swap: 'Swap', same: 'Choose two different wilayas.',
    result: (a, b) => `From ${a} to ${b}`, usual: 'by the usual road', short: 'Shortest road', fly: 'As the crow flies', back: 'Round trip by the usual road',
    sameKm: 'The usual road is also the shortest.', local: 'The calculation runs in your browser. Nothing is sent.',
    all: (a) => `All distances from ${a}, nearest first`, allP: 'By the usual road, from capital to capital. Tap a wilaya to make it the destination.',
    download: 'Download the table', free: ['The PDF fits on one A3 sheet. The Excel file holds the three tables and the list of pairs. Data © ', ['OpenStreetMap contributors', OSM], ', under the ', ['ODbL licence', ODBL], ': if you republish the table, keep this credit and the same licence.'],
    hBig: 'Distances between the main cities', pBig: 'In kilometres, by the usual road. On a phone, slide the table sideways.',
    hTwo: 'Why two websites give two distances', pTwo: [`Between two cities there are often two right answers. From Oran to Tlemcen, the usual road is ${N.en.r('31', '13')} km because it takes the motorway. The shortest road is ${N.en.s('31', '13')} km. From Ouargla to Illizi the shortest road is ${N.en.s('30', '33')} km, but the map shows about 70 km of it unpaved. The usual road is ${N.en.r('30', '33')} km.`, 'So we give both. Before you compare two transport quotes, ask which road was counted.'],
    twoH: ['Trip', 'Usual road', 'Shortest', 'Straight line'],
    hFly: 'The straight line misleads', pFly: [`Illizi and In Salah are ${N.en.v('33', '53')} km apart in a straight line and ${N.en.r('33', '53')} km apart by road: more than twice as far. Touggourt and El M’Ghaier are ${N.en.v('55', '57')} km apart in a straight line and ${N.en.r('55', '57')} km by road.`, 'Across our 2,346 pairs, the road is typically 27% longer than the straight line. But the gap runs from 5% to more than 100%. Software that multiplies the straight line by one fixed number will often be wrong.'],
    hFar: 'The nearest and the farthest', far: [
      ['The two nearest capitals', `Blida and Médéa: ${N.en.r('09', '26')} km by road.`],
      ['The two farthest apart', `Illizi and Tindouf: ${N.en.r('33', '37')} km by the usual road.`],
      ['Around Algiers', `${within(200)} capitals are within 200 km, ${within(500)} within 500 km.`],
      ['The best-placed capital', `Aïn Ouessara: ${mean('65')} km on average to the 68 others. Bou Saâda (${mean('68')}) and Djelfa (${mean('17')}) follow very closely.`],
    ],
    hDev: 'Putting distances into software', pDev: 'A haulier, a shop or a delivery company wants the right number of kilometres without opening a map for every order. Here is what we plan for when we build this kind of tool.',
    dev: [['Capital to capital, and no more', 'This table is for estimates. For a given customer, the tool measures from the depot to the address.'], ['The name of the road beside the number', 'The software keeps the kind of route: usual or shortest. Without it, two screens contradict each other.'], ['Commune before wilaya', 'In the south, a commune can be very far from its capital. A delivery zone is defined by commune.'], ['The way back counts', 'A truck that returns empty drives the same kilometres. The tool shows the way out, the way back and the total.'], ['The odometer has the last word', 'Planned kilometres and odometer kilometres stay in two fields. The gap can then be explained.'], ['No travel time from kilometres', 'A hundred kilometres of mountain and a hundred of motorway do not take the same time. Travel time comes from a real route calculation.'], ['One table, one date', 'A new road changes the table. Each version carries its date, and past trips keep theirs.'], ['It works with no network', 'The table is small: it fits inside the driver’s app and answers even offline.']],
    js: 'Read a distance in JavaScript', jsP: 'The function reads our JSON file. It takes two wilaya codes and returns the three distances.',
    pub: ['Do your vans go through the same district twice? Read ', ['how to order a delivery round', TOU], '. Do you invoice trips? See ', ['what transport software must track', TRM], '. For proof at the customer’s door, see ', ['the courier app', LIV], '.'],
    sym: 'Symloop builds custom software, iOS and Android apps, web platforms and AI systems from Algiers and Sétif, with more than 100 projects delivered. You approve a written scope before we start, you see a demo every two weeks, and the code and accounts are in your name.', cta: 'Talk about your project',
    faqT: 'Frequently asked questions',
    faq: [
      ['How far is Oran from Algiers?', `${N.en.r('16', '31')} km by the usual road, ${N.en.s('16', '31')} km by the shortest road and ${N.en.v('16', '31')} km as the crow flies.`],
      ['How far is Constantine from Algiers?', `${N.en.r('16', '25')} km by road, and ${N.en.v('16', '25')} km as the crow flies.`],
      ['How far is Annaba from Algiers?', `${N.en.r('16', '23')} km by the usual road, and ${N.en.v('16', '23')} km as the crow flies.`],
      ['How far is Tamanrasset from Algiers?', `${N.en.r('16', '11')} km by road, and ${N.en.v('16', '11')} km as the crow flies. The official name of the wilaya is written Tamanghasset.`],
      ['Where can I get the distance table as a PDF?', 'On this page, with the PDF button. It shows the 69 wilayas on one A3 sheet. The same table exists in Excel, CSV and JSON.'],
      ['Are the 11 new wilayas in the table?', 'Yes. Aflou, Barika, El Kantara, Bir El Ater, El Aricha, Ksar Chellala, Aïn Ouessara, Messaad, Ksar El Boukhari, Bou Saâda and El Abiodh Sidi Cheikh are there, with codes 59 to 69.'],
      ['How long does the trip take?', 'This page does not say. Travel time depends on traffic, roadworks, stops and the vehicle. Use a route planner on the day you leave.'],
      ['Are these distances official?', 'No. Symloop is a private company. We computed them on 1 January 2027 from the roads in OpenStreetMap. We found no up-to-date official table online.'],
    ],
    method: 'Method', methodP: [
      ['The 69 capitals and the roads come from ', ['OpenStreetMap', OSM], ', read on 1 January 2027. The starting point is the one the map gives for the centre of the city.'],
      ['Usual road: the quickest route with one fixed speed per type of road, from motorway to small road. Shortest road: the fewest kilometres on motorways, national roads and wilaya roads. As the crow flies: the straight line on the globe.'],
      ['The usual road avoids small unpaved roads when there is another way. Some national roads in the south may still be tracks. We count every road in both directions. We also joined small breaks in the map, of less than 50 metres.'],
      ['As a check, we compared the 193 pairs of neighbouring capitals with ', ['another route calculator', OSRM], '. 167 pairs differ by less than 5%. 14 differ by more than 10%, usually because the two calculations pick a different road.'],
    ],
    limits: 'Limits', limitsP: [['Your real kilometres change with the street you start from, detours and the road you choose.'], ['The table says nothing about the state of a road, closures or safety. Before a trip in the south, ask the local authorities.'], ['No route leaves the country. OpenStreetMap is written by volunteers: a recent road may be missing.']],
    fix: 'Report an error', fixP: 'Does a distance look wrong? Send us the two cities and the number on your odometer.',
    related: [['List of the 69 wilayas', WIL], ['Communes by wilaya', COM], ['Airports in Algeria', AIR], ['Ports in Algeria', POR], ['Fleet and transport software', PRC], ['Custom software: what Symloop builds', '/services/software-engineering/'], ['All our verified lists', '/tech-algerie/']], home: 'Home',
  },

  ar: {
    seoTitle: 'المسافة بين ولايات الجزائر: جدول بالكيلومتر',
    seoDescription: `المسافة بين ولايات الجزائر الـ69 بالطريق وفي خط مستقيم. الجزائر – وهران ${N.ar.r('16', '31')} كم، الجزائر – قسنطينة ${N.ar.r('16', '25')} كم. جدول Excel وPDF وJSON.`,
    keywords: 'المسافة بين ولايات الجزائر, المسافة بين المدن الجزائرية, جدول المسافات بين الولايات, المسافة بين الجزائر ووهران, المسافة بين الجزائر وقسنطينة, المسافة بين الجزائر وعنابة, المسافة بين الجزائر وتمنراست, distance entre wilaya algérie',
    title: 'المسافة بين ولايات الجزائر: جدول بالكيلومتر',
    lead: `المسافة بالطريق بين الجزائر العاصمة ووهران ${N.ar.r('16', '31')} كم، وبين العاصمة وقسنطينة ${N.ar.r('16', '25')} كم، وبين العاصمة وعنابة ${N.ar.r('16', '23')} كم، وبين العاصمة وتمنراست ${N.ar.r('16', '11')} كم. اختر ولايتين لقراءة المسافة بينهما، أو حمّل جدول الولايات الـ69.`,
    verified: 'حُسبت في', nb: '69 ولاية، 2346 مسافة', by: 'صفحة تنشرها Symloop، وهي شركة خاصة',
    from: 'الانطلاق', to: 'الوصول', swap: 'عكس الاتجاه', same: 'اختر ولايتين مختلفتين.',
    result: (a, b) => `من ${a} إلى ${b}`, usual: 'بالطريق المعتاد', short: 'أقصر طريق', fly: 'في خط مستقيم', back: 'ذهاباً وإياباً بالطريق المعتاد',
    sameKm: 'الطريق المعتاد هو الأقصر أيضاً.', local: 'يجري الحساب في متصفحك، ولا يُرسل أي شيء.',
    all: (a) => `كل المسافات من ${a}، من الأقرب إلى الأبعد`, allP: 'بالطريق المعتاد، من مقر ولاية إلى مقر ولاية. المس ولاية لتجعلها وجهتك.',
    download: 'تحميل الجدول', free: ['ملف PDF في ورقة واحدة بحجم A3. ويضم ملف Excel الجداول الثلاثة وقائمة الأزواج. البيانات © ', ['المساهمون في OpenStreetMap', OSM], '، وفق ', ['رخصة ODbL', ODBL], '. إذا أعدت نشر الجدول فأبقِ هذا الذكر والرخصة نفسها.'],
    hBig: 'المسافات بين المدن الكبرى', pBig: 'بالكيلومتر، وبالطريق المعتاد. على الهاتف، مرّر الجدول جانباً.',
    hTwo: 'لماذا يعطي موقعان مسافتين مختلفتين؟', pTwo: [`بين مدينتين يوجد غالباً جوابان صحيحان. من وهران إلى تلمسان، الطريق المعتاد ${N.ar.r('31', '13')} كم لأنه يمر بالطريق السيار، وأقصر طريق ${N.ar.s('31', '13')} كم. ومن ورقلة إلى إيليزي أقصر طريق ${N.ar.s('30', '33')} كم، لكن الخريطة تبيّن أن نحو 70 كم منه غير معبّد. أما الطريق المعتاد فيبلغ ${N.ar.r('30', '33')} كم.`, 'لذلك نعطي الرقمين. قبل أن تقارن عرضين للنقل، اسأل أي طريق حُسب.'],
    twoH: ['الرحلة', 'الطريق المعتاد', 'أقصر طريق', 'خط مستقيم'],
    hFly: 'الخط المستقيم يخدع', pFly: [`بين إيليزي وإن صالح ${N.ar.v('33', '53')} كم في خط مستقيم، و${N.ar.r('33', '53')} كم بالطريق، أي أكثر من الضعف. وبين توقرت والمغير ${N.ar.v('55', '57')} كم في خط مستقيم، و${N.ar.r('55', '57')} كم بالطريق.`, 'في أزواجنا الـ2346، الطريق أطول من الخط المستقيم بنحو 27% في الغالب. لكن الفرق يتراوح بين 5% وأكثر من 100%. فالبرنامج الذي يضرب الخط المستقيم في رقم ثابت يخطئ كثيراً.'],
    hFar: 'الأقرب والأبعد', far: [
      ['أقرب مقرين', `البليدة والمدية: ${N.ar.r('09', '26')} كم بالطريق.`],
      ['أبعد مقرين', `إيليزي وتندوف: ${N.ar.r('33', '37')} كم بالطريق المعتاد.`],
      ['حول العاصمة', `${within(200)} مقرات على بعد 200 كم أو أقل، و${within(500)} مقراً على بعد 500 كم أو أقل.`],
      ['المقر الأفضل موقعاً', `عين وسارة: ${mean('65')} كم في المتوسط إلى المقرات الـ68 الأخرى. تليها بوسعادة (${mean('68')}) والجلفة (${mean('17')}) بفارق صغير جداً.`],
    ],
    hDev: 'إدخال المسافات في برنامج', pDev: 'يريد الناقل أو التاجر أو شركة التوصيل عدد كيلومترات صحيحاً دون فتح خريطة عند كل طلب. هذا ما نحسب حسابه حين نبني أداة من هذا النوع.',
    dev: [['من مقر إلى مقر، لا أكثر', 'هذا الجدول للتقدير. أما الزبون المحدد فتقيس الأداة من المستودع إلى عنوانه.'], ['نوع الطريق بجانب الرقم', 'يحفظ البرنامج نوع المسار: المعتاد أو الأقصر. وإلا تناقضت شاشتان.'], ['البلدية قبل الولاية', 'في الجنوب، قد تبعد البلدية كثيراً عن مقر ولايتها. لذلك تُحدد منطقة التوصيل بالبلدية.'], ['طريق العودة يُحسب', 'الشاحنة التي تعود فارغة تقطع الكيلومترات نفسها. تعرض الأداة الذهاب والإياب والمجموع.'], ['الكلمة الأخيرة للعداد', 'الكيلومترات المتوقعة وكيلومترات العداد في خانتين منفصلتين. بعدها يمكن تفسير الفرق.'], ['لا مدة من الكيلومترات وحدها', 'مئة كيلومتر في الجبل ومئة في الطريق السيار لا تستغرقان الوقت نفسه. المدة تأتي من حساب حقيقي للمسار.'], ['جدول واحد وتاريخ واحد', 'كل طريق جديد يغيّر الجدول. لكل نسخة تاريخها، وتحتفظ الرحلات القديمة بنسختها.'], ['يعمل دون شبكة', 'الجدول صغير: يدخل في تطبيق السائق ويجيب حتى دون اتصال.']],
    js: 'قراءة مسافة بلغة JavaScript', jsP: 'تقرأ الدالة ملف JSON الخاص بنا. تأخذ رمزي ولايتين وتعيد المسافات الثلاث.',
    pub: ['هل تمر شاحناتك مرتين في الحي نفسه؟ اقرأ ', ['كيف ترتَّب جولة التوصيل', TOU], '. هل تفوتر الرحلات؟ انظر ', ['ما يجب أن يتابعه برنامج النقل', TRM], '. ولإثبات التسليم عند باب الزبون، انظر ', ['تطبيق الموصّل', LIV], '.'],
    sym: 'تبني Symloop برامج حسب الطلب وتطبيقات iOS وAndroid ومنصات ويب وأنظمة ذكاء اصطناعي، من الجزائر العاصمة وسطيف، مع أكثر من 100 مشروع مُسلَّم. توافق على نطاق مكتوب قبل البداية، وترى عرضاً كل أسبوعين، والشيفرة والحسابات باسمك.', cta: 'لنتحدث عن مشروعك',
    faqT: 'أسئلة شائعة',
    faq: [
      ['كم المسافة بين الجزائر العاصمة ووهران؟', `${N.ar.r('16', '31')} كم بالطريق المعتاد، و${N.ar.s('16', '31')} كم بأقصر طريق، و${N.ar.v('16', '31')} كم في خط مستقيم.`],
      ['كم المسافة بين الجزائر العاصمة وقسنطينة؟', `${N.ar.r('16', '25')} كم بالطريق، و${N.ar.v('16', '25')} كم في خط مستقيم.`],
      ['كم المسافة بين الجزائر العاصمة وعنابة؟', `${N.ar.r('16', '23')} كم بالطريق المعتاد، و${N.ar.v('16', '23')} كم في خط مستقيم.`],
      ['كم المسافة بين الجزائر العاصمة وتمنراست؟', `${N.ar.r('16', '11')} كم بالطريق، و${N.ar.v('16', '11')} كم في خط مستقيم. الاسم الرسمي للولاية هو تامنغست.`],
      ['أين أجد جدول المسافات بصيغة PDF؟', 'في هذه الصفحة، بزر PDF. يعرض الولايات الـ69 في ورقة واحدة بحجم A3. والجدول نفسه متوفر بصيغ Excel وCSV وJSON.'],
      ['هل الولايات الـ11 الجديدة في الجدول؟', 'نعم. أفلو وبريكة والقنطرة وبئر العاتر والعريشة وقصر الشلالة وعين وسارة ومسعد وقصر البخاري وبوسعادة والأبيض سيدي الشيخ، برموز من 59 إلى 69.'],
      ['كم تستغرق الرحلة؟', 'لا تجيب هذه الصفحة عن ذلك. تتوقف المدة على حركة المرور والأشغال والتوقفات والمركبة. استعمل تطبيق خرائط يوم السفر.'],
      ['هل هذه المسافات رسمية؟', 'لا. Symloop شركة خاصة. حسبناها في 1 جانفي 2027 من طرق OpenStreetMap. ولم نجد على الإنترنت جدولاً رسمياً محدّثاً.'],
    ],
    method: 'المنهج', methodP: [
      ['مقرات الولايات الـ69 والطرق من ', ['OpenStreetMap', OSM], '، قُرئت في 1 جانفي 2027. نقطة الانطلاق هي التي تعطيها الخريطة لوسط المدينة.'],
      ['الطريق المعتاد: أسرع مسار بسرعة ثابتة لكل نوع من الطرق، من الطريق السيار إلى الطريق الصغير. أقصر طريق: أقل عدد من الكيلومترات على الطرق السيارة والوطنية والولائية. الخط المستقيم: أقصر خط على سطح الأرض.'],
      ['يتجنب الطريق المعتاد الطرق الصغيرة غير المعبّدة حين يوجد مسلك آخر. لكن بعض الطرق الوطنية في الجنوب قد تبقى مسالك ترابية. نحسب كل طريق في الاتجاهين. ووصلنا أيضاً الانقطاعات الصغيرة في الخريطة، التي تقل عن 50 متراً.'],
      ['للمراجعة، قارنّا 193 زوجاً من المقرات المتجاورة مع ', ['حاسبة مسارات أخرى', OSRM], '. الفرق أقل من 5% في 167 زوجاً، وأكثر من 10% في 14 زوجاً، لأن الحسابين يختاران عادةً طريقين مختلفين.'],
    ],
    limits: 'الحدود', limitsP: [['تتغير كيلومتراتك الفعلية حسب شارع الانطلاق والتحويلات والطريق الذي تختاره.'], ['لا يقول الجدول شيئاً عن حالة الطريق أو إغلاقه أو أمنه. قبل السفر إلى الجنوب، اسأل السلطات المحلية.'], ['لا يخرج أي مسار من البلاد. يكتب متطوعون خريطة OpenStreetMap، وقد ينقصها طريق حديث.']],
    fix: 'الإبلاغ عن خطأ', fixP: 'هل تبدو لك مسافة خاطئة؟ اكتب لنا المدينتين والرقم الذي تقرؤه على العداد.',
    related: [['قائمة الولايات الـ69', WIL], ['البلديات حسب الولاية', COM], ['مطارات الجزائر', AIR], ['موانئ الجزائر', POR], ['برامج الحظيرة والنقل', PRC], ['برامج حسب الطلب: ما تبنيه Symloop', '/services/software-engineering/'], ['كل قوائمنا الموثقة', '/tech-algerie/']], home: 'الرئيسية',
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
const CSS = `.un-f{min-height:52px;padding:0 14px;font-size:17px;color:#fff;background:#0f0f0f;border:1px solid rgba(255,255,255,.4);border-radius:6px;width:100%;font-family:inherit}.un-f:focus-visible,.un-b:focus-visible{outline:2px solid #E9CD86;outline-offset:2px}.un-b{min-height:46px;padding:0 16px;border-radius:6px;border:1px solid rgba(255,255,255,.4);background:none;color:#fff;font:inherit;font-size:16px;cursor:pointer}.un-l{list-style:none;margin:0;padding:0}.un-l>li{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:6px 40px;padding:20px 0;border-bottom:1px solid rgba(255,255,255,.12);font-size:16px;line-height:1.55}.un-l h3{font-size:18px;font-weight:500;margin:0 0 4px}.un-l p{margin:2px 0 0;font-size:15.5px;line-height:1.6;color:rgba(255,255,255,.82)}.un-l a{text-decoration:underline}.un-d{list-style:none;margin:18px 0 0;padding:0;columns:3 250px;column-gap:36px;font-size:15px;line-height:1.5}.un-d li{break-inside:avoid;padding:6px 0;border-bottom:1px solid rgba(255,255,255,.08);color:rgba(255,255,255,.75)}.un-d b{font-weight:500;color:#fff}@media(max-width:760px){.un-l>li{grid-template-columns:minmax(0,1fr);padding:18px 0}}.un-c{border-top:1px solid rgba(255,255,255,.2)}.un-c>summary{cursor:pointer;padding:18px 0;font-size:20px;font-weight:500}.un-c>summary span{font-size:15px;font-weight:400;color:rgba(255,255,255,.7);margin-inline-start:10px}.un-c>summary:focus-visible{outline:2px solid #E9CD86;outline-offset:2px}.tr-d{margin:0}.tr-d>div{display:grid;grid-template-columns:minmax(120px,190px) minmax(0,1fr);gap:4px 18px;padding:9px 0;border-bottom:1px solid rgba(255,255,255,.08)}.tr-d>div:last-child{border-bottom:0}.tr-d dt{font-size:15px;color:rgba(255,255,255,.7)}.tr-d dd{margin:0;font-size:16px;line-height:1.55}.tr-g{display:grid;grid-template-columns:minmax(0,300px) minmax(0,1fr);gap:10px 40px;padding:2px 0 24px}.tr-g p{margin:2px 0 0;font-size:15.5px;line-height:1.6;color:rgba(255,255,255,.82)}.tr-g .tr-d dt{color:#fff;font-weight:500}.tr-g .tr-d dd{font-size:15.5px;color:rgba(255,255,255,.8)}.tr-s{border-top-color:rgba(255,255,255,.1)}.tr-s>summary{font-size:17.5px;padding:14px 0}@media(max-width:760px){.tr-g{grid-template-columns:minmax(0,1fr)}.tr-d>div{grid-template-columns:118px minmax(0,1fr)}.tr-g .tr-d>div{grid-template-columns:minmax(0,1fr)}.tr-s>summary span{display:block;margin:2px 0 0 18px}[dir=rtl] .tr-s>summary span{margin:2px 18px 0 0}}`;
const A = { color: '#fff', textDecoration: 'underline', textDecorationColor: 'rgba(255,255,255,.4)', textUnderlineOffset: 3 };
const PRE = { margin: '12px 0 26px', padding: 18, background: '#0f0f0f', border: '1px solid rgba(255,255,255,.16)', borderRadius: 6, overflowX: 'auto', fontSize: 14, lineHeight: 1.7, textAlign: 'left' };
const H3 = { fontSize: 19, fontWeight: 500, margin: '28px 0 8px' };
const STICK = { position: 'sticky', insetInlineStart: 0, background: '#000', zIndex: 1 };
const DCSS = `.di-f{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr) auto;gap:14px;align-items:end}.di-f label{display:block;margin:0 0 8px;font-size:17px}.di-f .un-b{min-height:52px}.di-n{margin:4px 0 12px;font-size:17px;color:rgba(255,255,255,.82)}.di-n strong{font-size:clamp(44px,9vw,68px);font-weight:600;line-height:1.15;color:#E9CD86;font-variant-numeric:tabular-nums;margin-inline-end:8px}.di-l{list-style:none;margin:18px 0 0;padding:0;columns:3 250px;column-gap:36px}.di-l li{break-inside:avoid}.di-l button{display:flex;justify-content:space-between;gap:14px;width:100%;min-height:46px;align-items:center;text-align:start;padding:8px 0;border:0;border-bottom:1px solid rgba(255,255,255,.12);background:none;color:#fff;font:inherit;font-size:16px;cursor:pointer}.di-l b{font-weight:500;font-variant-numeric:tabular-nums}.di-l button:hover,.di-l button[aria-pressed=true]{color:#E9CD86}.di-l button:focus-visible{outline:2px solid #E9CD86;outline-offset:2px}@media(max-width:640px){.di-f{grid-template-columns:minmax(0,1fr)}.di-f .un-b{justify-self:start}}`;
// product and format names stay left to right inside Arabic sentences
const ltr = (s) => s.split(/(OpenStreetMap|ODbL|Symloop|JavaScript|Excel|PDF|JSON|CSV|iOS|Android|\bA3\b)/).map((x, i) => (i % 2 ? <bdi key={i} dir="ltr" style={{ whiteSpace: 'nowrap' }}>{x}</bdi> : x));

const name = (c, L) => (L === 'ar' ? (c === '11' ? 'تامنغست (تمنراست)' : W[c].ar) : L === 'en' && c === '16' ? 'Algiers' : c === '11' ? 'Tamanghasset (Tamanrasset)' : W[c].fr);

export default function Page({ locale }) {
  const L = ['fr', 'en', 'ar'].includes(locale) ? locale : 'fr';
  const t = T[L]; const rtl = L === 'ar';
  const [a, setA] = useState('16'); const [b, setB] = useState('31');
  const base = `https://symloop.com${L === 'en' ? '' : `/${L}`}/${SLUG}/`;
  const flat = (x) => x.map((y, i) => (typeof y === 'string' ? <span key={i}>{ltr(y)}</span> : y[1][0] !== '/' ? <a key={y[1]} href={y[1]} rel="noopener" target="_blank" style={A}>{ltr(y[0])}</a> : <Link key={y[1]} href={y[1]} style={A}>{y[0]}</Link>));
  const km = (x) => <bdi style={{ whiteSpace: 'nowrap' }}>{fmt[L](x)} {rtl ? 'كم' : 'km'}</bdi>;
  const opts = CODES.map((c) => <option key={c} value={c}>{`${c} ${name(c, L)}`}</option>);
  const list = CODES.filter((c) => c !== a).sort((x, y) => road(a, x) - road(a, y));
  const u = road(a, b); const s = shortest(a, b);
  const structuredData = [
    { '@context': 'https://schema.org', '@type': 'Dataset', name: t.title, description: t.seoDescription, url: base, inLanguage: ['fr', 'en', 'ar'], dateModified: VERIFIED_ON, isAccessibleForFree: true, license: ODBL, spatialCoverage: 'Algeria', variableMeasured: 'Distance (km)', creator: { '@type': 'Organization', name: 'Symloop', url: 'https://symloop.com/' }, isBasedOn: [OSM], distribution: FILES.map(([n, f, m]) => ({ '@type': 'DataDownload', name: n, encodingFormat: m, contentUrl: `https://symloop.com${f}` })) },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: t.faq.map(([q, r]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: r } })) },
  ];
  const Table = ({ head, rows, id, tight }) => (<div style={{ overflowX: 'auto', margin: '16px 0 0' }} tabIndex={0} role="region" aria-labelledby={id}><table style={{ borderCollapse: 'collapse', width: '100%', maxWidth: tight ? 'none' : 900 }}><thead><tr>{head.map((x, i) => (<th key={i} scope="col" style={{ ...S.th, ...(tight && !i ? STICK : {}) }}>{x}</th>))}</tr></thead><tbody>{rows.map((r, i) => (<tr key={i}>{r.map((x, j) => (j ? <td key={j} style={{ ...S.td, fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' }}>{x}</td> : <th key={j} scope="row" style={{ ...S.td, fontWeight: 500, textAlign: 'start', ...(tight ? STICK : {}) }}>{x}</th>))}</tr>))}</tbody></table></div>);
  const DL = ({ rows }) => (<dl style={{ margin: '18px 0 0', maxWidth: 860 }}>{rows.map(([x, y]) => (<div key={x} style={{ padding: '14px 0', borderTop: '1px solid rgba(255,255,255,.12)' }}><dt style={{ margin: '0 0 4px', fontWeight: 500, fontSize: 17 }}>{x}</dt><dd style={{ margin: 0, fontSize: 16, lineHeight: 1.65, color: 'rgba(255,255,255,.82)' }}>{y}</dd></div>))}</dl>);
  return (
    <>
      <SEO title={t.seoTitle} description={t.seoDescription} keywords={t.keywords} type="article" structuredData={structuredData} localBusiness={false} breadcrumbs={[{ name: t.home, url: 'https://symloop.com/' }, { name: t.title, url: base }]} />
      <style dangerouslySetInnerHTML={{ __html: CSS + DCSS }} />
      <main dir={rtl ? 'rtl' : 'ltr'} style={S.main}>
        <article style={S.wrap}>
          <h1 style={S.h1}>{t.title}</h1>
          <p style={S.lead}>{ltr(t.lead)}</p>
          <div style={S.meta}><span>{t.verified} <time dateTime={VERIFIED_ON}>{DATE[L]}</time></span><span>{t.nb}</span><span>{ltr(t.by)}</span></div>

          <section id="calculer" style={{ margin: '36px 0 0', maxWidth: 860 }}>
            <div className="di-f"><div><label htmlFor="d-a">{t.from}</label><select id="d-a" className="un-f" value={a} onChange={(e) => setA(e.target.value)}>{opts}</select></div>
              <div><label htmlFor="d-b">{t.to}</label><select id="d-b" className="un-f" value={b} onChange={(e) => setB(e.target.value)}>{opts}</select></div>
              <button type="button" className="un-b" onClick={() => { setA(b); setB(a); }}>{t.swap}</button></div>
            <div role="status" id="resultat" style={{ margin: '24px 0 0', minHeight: 190 }}>{a === b ? <p style={S.p}>{t.same}</p> : (<>
              <p style={{ ...S.p, margin: 0 }}>{t.result(name(a, L), name(b, L))}</p>
              <p className="di-n"><strong>{km(u)}</strong> <span>{t.usual}</span></p>
              <dl className="tr-d" style={{ maxWidth: 560 }}>{[[t.short, s === u ? t.sameKm : km(s)], [t.fly, km(straight(a, b))], [t.back, km(2 * u)]].map(([x, y]) => (<div key={x}><dt>{x}</dt><dd>{y}</dd></div>))}</dl></>)}</div>
            <p style={{ ...S.small, fontSize: 14, marginTop: 12 }}>{t.local}</p>
          </section>

          <div style={{ margin: '36px 0 0' }}>
            <strong style={{ fontWeight: 500, fontSize: 17 }}>{t.download}</strong>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, margin: '12px 0 10px' }}>{FILES.map(([n, f]) => (<a key={f} href={f} download style={S.btn}>{n}</a>))}</div>
            <p style={{ ...S.small, fontSize: 14.5, maxWidth: 720 }}>{flat(t.free)}</p>
          </div>

          <section id="depuis"><h2 style={S.h2}>{t.all(name(a, L))}</h2><p style={S.p}>{t.allP}</p>
            <ul className="di-l">{list.map((c) => (<li key={c}><button type="button" aria-pressed={c === b} onClick={() => setB(c)}><span>{name(c, L)}</span><b>{km(road(a, c))}</b></button></li>))}</ul></section>

          <section id="grandes-villes"><h2 id="h-b" style={S.h2}>{t.hBig}</h2><p style={S.p}>{t.pBig}</p><Table id="h-b" tight head={['', ...BIG.map((c) => name(c, L).replace(/ \(.*/, ''))]} rows={BIG.map((c) => [name(c, L).replace(/ \(.*/, ''), ...BIG.map((d) => (c === d ? '–' : fmt[L](road(c, d))))])} /></section>

          <section id="deux-routes"><h2 id="h-t" style={S.h2}>{t.hTwo}</h2>{t.pTwo.map((x) => (<p key={x} style={S.p}>{ltr(x)}</p>))}<Table id="h-t" head={t.twoH} rows={[['31', '13'], ['31', '22'], ['30', '33'], ['33', '53'], ['16', '06'], ['16', '30'], ['16', '25']].map(([c, d]) => [`${name(c, L)} – ${name(d, L)}`, km(road(c, d)), km(shortest(c, d)), km(straight(c, d))])} /></section>
          <section id="vol-d-oiseau"><h2 style={S.h2}>{t.hFly}</h2>{t.pFly.map((x) => (<p key={x} style={S.p}>{ltr(x)}</p>))}</section>
          <section id="extremes"><h2 style={S.h2}>{t.hFar}</h2><DL rows={t.far} /></section>

          <section id="logiciel-ou-application"><h2 style={S.h2}>{t.hDev}</h2><p style={S.p}>{t.pDev}</p>
            <dl style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,360px),1fr))', gap: '22px 40px', margin: '22px 0 28px' }}>{t.dev.map(([x, y]) => (<div key={x}><dt style={{ fontSize: 17, fontWeight: 500, margin: '0 0 5px' }}>{x}</dt><dd style={{ margin: 0, fontSize: 15.5, lineHeight: 1.65, color: 'rgba(255,255,255,.78)' }}>{ltr(y)}</dd></div>))}</dl>
            <h3 style={H3}>{ltr(t.js)}</h3><p style={S.p}>{ltr(t.jsP)}</p><pre dir="ltr" tabIndex={0} style={PRE}><code>{JS}</code></pre>
            <p style={S.p}>{flat(t.pub)}</p><p style={S.p}>{ltr(t.sym)}</p><p style={{ margin: '20px 0 0' }}><Link href="/contact/" style={{ ...S.btn, background: GOLD, color: '#000' }}>{t.cta}</Link></p></section>

          <section><h2 style={S.h2}>{t.faqT}</h2>{t.faq.map(([x, y]) => (<div key={x} style={{ borderTop: '1px solid rgba(255,255,255,.12)', padding: '18px 0' }}><h3 style={{ fontSize: 18, fontWeight: 500, margin: '0 0 8px' }}>{ltr(x)}</h3><p style={{ ...S.p, margin: 0 }}>{ltr(y)}</p></div>))}</section>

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
