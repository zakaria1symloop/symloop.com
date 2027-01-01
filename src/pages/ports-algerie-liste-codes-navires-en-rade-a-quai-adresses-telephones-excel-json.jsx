// /ports-algerie-liste-codes-navires-en-rade-a-quai-adresses-telephones-excel-json/ — source page: the ports of Algeria, their UN/LOCODE codes, contacts, where each port publishes its ships,
// a search that runs in the browser, Excel, CSV and JSON files. FR / EN / AR. Data: src/data/sources/algeria-ports-2027.js.
import { useMemo, useState } from 'react';
import Link from 'next/link';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SEO from '../components/SEO';
import { COMPANIES, OTHERS, PORTS, VERIFIED_ON, WILAYAS } from '../data/sources/algeria-ports-2027';

const SLUG = 'ports-algerie-liste-codes-navires-en-rade-a-quai-adresses-telephones-excel-json';
const TAR = '/tarif-douanier-algerie-code-douanier-sections-chapitres-positions-excel-json/';
const AIR = '/aeroports-algerie-liste-codes-iata-oaci-wilaya-coordonnees-excel-json/';
const CCI = '/chambres-de-commerce-algerie-liste-caci-wilayas-adresses-telephones-excel-json/';
const PRC = '/logiciels-gestion-parc-automobile-transport-algerie/';
const TRM = '/blog/logiciel-transport-marchandises-algerie-2027-voyages-lettre-de-voiture-avances-chauffeur-retours-a-vide-marge/';
const API = '/blog/integrer-logiciel-existant-api-algerie-2027-comptabilite-erp-caisse-webhooks-exports-sans-api/';
const F = '/data/ports-algerie';
const FILES = [['Excel', `${F}.xlsx`, 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'], ['CSV', `${F}.csv`, 'text/csv'], ['JSON', `${F}.json`, 'application/json']];
const JO = 'https://www.joradp.dz/FTP/JO-FRANCAIS/';
const U = { apn: `${JO}2026/F2026087.pdf`, old: `${JO}1999/F1999057.pdf`, centre: `${JO}2017/F2017019.pdf`, serport: 'https://www.g-serport.dz/qui-sommes-nous', min: 'https://www.mt.gov.dz/?page_id=954', lo: 'https://github.com/datasets/un-locode', dj: 'https://djendjen-port.dz/navires-a-quai/', bad: 'https://www.arzewports.dz/assets/img/actualites/COMMUNIQUE_BAD_APCS_15052026.pdf', manif: 'https://www.douane.gov.dz/spip.php?article65', alces: 'https://www.douane.gov.dz/spip.php?article526', apcs: 'https://app.apcs.dz/login' };
const TRADE = PORTS.filter((p) => p.kind === 'trade');
const OIL = PORTS.filter((p) => p.kind === 'oil');
const ALL = [...PORTS, ...OTHERS];
const norm = (s) => s.normalize('NFD').replace(/[\u0300-\u036f\u064B-\u065F]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const MORE = { alger: ['algiers', 'الجزائر العاصمة', 'العاصمة'], annaba: ['bone', 'epan'], bejaia: ['bougie', 'bgayet', 'vgayet'], 'djen-djen': ['djendjen', 'jijel', 'جيجل', 'جنجن', 'جن جن'], skikda: ['philippeville'], 'skikda-el-djedida': ['nouveau port skikda'], oran: ['wahran'], bethioua: ['bettioua', 'بطيوه'], ghazaouet: ['ghazaouat', 'nemours'], 'sidi-fredj': ['sidi ferruch'], 'el-djamila': ['la madrague'], tamentfoust: ['la perouse'], 'la-marsa': ['marsa'], 'ziama-mansouriah': ['ziama'], 'marsat-ben-mhidi': ['marsa ben mhidi'], tenes: ['tnes'], arzew: ['arziw', 'ارزيو'] };
const SKIP = new Set('port ports le la les l d de du des un une en au aux pour a commercial commerce peche plaisance maritime entreprise portuaire algerie algeria algerien navire navires bateau bateaux rade quai situation code locode adresse telephone numero contact wilaya gare ferry the of in at ship ships vessel vessels roads berth where my ميناء الميناء بميناء لميناء بالميناء موانئ الموانئ المؤسسه مؤسسه المينائيه سفن السفن باخره البواخر رقم هاتف عنوان رمز ولايه في'.split(' ').map(norm));
const tight = (s) => { const w = s.split(' ').filter(Boolean); const k = w.filter((x) => !SKIP.has(x)); return (k.length ? k : w).join(''); };
const K = ALL.map((p) => [...new Set([p.fr, p.ar, p.town || '', p.code || '', (p.code || '').slice(2), ...(MORE[p.id] || [])].filter(Boolean).map((x) => tight(norm(x))))]);
const KW = ALL.map((p) => [p.w, tight(norm(WILAYAS[p.w].fr)), tight(norm(WILAYAS[p.w].ar)), ...(p.co ? [p.co.toLowerCase()] : [])]);
const search = (raw) => {
  const q = norm(raw); if (!q) return null; const words = q.split(' '); const kept = words.filter((w) => !SKIP.has(w));
  // « navires en rade », « port algérie »: no place named, show everything
  if (!kept.length) return ALL;
  const bared = kept.map((w, i) => (i === 0 && /^[بل]/.test(w) && w.length > 3 ? w.slice(1) : w));
  for (const x of [kept.join(''), bared.join('')]) {
    const n = ALL.filter((_, i) => K[i].includes(x)); const w = ALL.filter((_, i) => KW[i].includes(x));
    const both = ALL.filter((p) => n.includes(p) || w.includes(p));
    if (both.length) return [...both.filter((p) => n.includes(p)), ...both.filter((p) => !n.includes(p))];
  }
  const x = kept.join(''); if (x.length < 2) return [];
  return ALL.filter((_, i) => K[i].some((y) => y.startsWith(x)) || (x.length > 3 && K[i].some((y) => y.includes(x))));
};
const JS = `async function portFromCode(code) {
  const url = 'https://symloop.com/data/ports-algerie.json';
  const data = await (await fetch(url)).json();
  const port = [...data.ports, ...data.other_ports].find(p => p.locode === code);
  if (!port) return null; // DZGJL is the airport of Jijel: not a port
  return {
    name: port.name_fr,
    company: port.company ?? null,
    shipPages: port.ship_pages ?? [],
    // "list" means we saw ships on that page on data.verified_on
    hasShipList: port.ship_pages_state === 'list',
  };
}
const port = await portFromCode('DZBJA');
// port.name: 'Béjaïa', port.hasShipList: true`;
const DATE = { fr: '1er janvier 2027', en: '1 January 2027', ar: '1 جانفي 2027' };
// « Port d’Alger », « Port de Béjaïa »
const de = (x) => (/^[AEIOUÉÈÎ]/.test(x) ? `d’${x}` : `de ${x}`);

const T = {

  fr: {
    seoTitle: 'Ports d’Algérie : codes, contacts et navires en rade',
    seoDescription: 'Ports d’Algérie : Alger, Oran, Béjaïa, Annaba, Skikda et les autres. Code du port, adresse, téléphone et lien vers les navires en rade et à quai. Excel, JSON.',
    keywords: 'port algérie, ports d’algérie, liste des ports algériens, port d’alger, port d’oran, port de béjaïa, port de skikda, port d’annaba, navires en rade, navires à quai, code port algérie, UN/LOCODE algérie, موانئ الجزائر, ميناء الجزائر',
    title: 'Ports d’Algérie : codes, contacts et navires en rade',
    lead: 'L’Algérie compte dix ports de commerce : Ghazaouet, Oran, Arzew, Mostaganem, Ténès, Alger, Béjaïa, Djen Djen, Skikda et Annaba. Pour chacun, voici le code international, l’adresse, le téléphone et, quand elle existe, la page où il publie ses navires en rade et à quai.',
    verified: 'Vérifié le', by: 'Page publiée par Symloop, société privée', nb: '10 ports de commerce, 2 ports pétroliers, 24 autres ports',
    search: 'Port, ville, wilaya ou code', try: ['Port d’Alger', 'Béjaïa', 'Jijel', 'DZSKI'],
    local: 'La recherche se fait dans votre navigateur. Rien n’est envoyé.',
    all: 'Tous les ports, d’ouest en est. Ouvrez un groupe, ou cherchez un port ci-dessus.', none: (x) => `Rien trouvé pour « ${x} ». Essayez le nom du port ou de la wilaya, en français ou en arabe.`,
    hits: (n) => (n === 1 ? '1 port dans la liste.' : `${n} ports dans la liste.`),
    group: ['Ports de commerce', 'Ports pétroliers', 'Autres ports civils'], groupN: (n) => `${n} ports`,
    name: (x) => `Port ${de(x)}`, kind: { trade: 'Port de commerce', oil: 'Port pétrolier', other: 'Autre port civil, pêche ou plaisance' }, wil: 'Wilaya',
    code: 'Code UN/LOCODE', noCode: 'Aucun code propre trouvé', ships: 'Navires', noPage: 'Aucune page trouvée', shipPage: 'Situation des navires', tab: (u) => (/rade|situation=2/.test(u) ? 'En rade' : /quai|situation=3/.test(u) ? 'À quai' : 'Attendus'),
    state: { list: 'Liste de navires affichée le 1er janvier 2027.', empty: 'Page ouverte, tableau vide le 1er janvier 2027.', count: 'Des compteurs seulement, sans nom de navire.', count0: 'Un bloc sur la page d’accueil, sans chiffre dans la page reçue.', nolist: 'Page ouverte, sans liste. Elle renvoie vers un autre site dont le certificat a expiré.', none: 'Nous n’avons pas trouvé de liste de navires sur le site du port.' },
    passengers: 'Passagers', pass: { yes: 'Passagers mentionnés sur le site du port', ferry: 'Programme des car-ferries sur le site du port', none: 'Rien trouvé sur le site du port' },
    coord: 'Coordonnées', town: 'Commune proche', src: 'Source du nom', old: 'Décrets du 18 août 1999, abrogés en décembre 2026. Ils ne disent pas si le port est de pêche ou de plaisance.',
    fax: 'Fax', site: 'Site du port', arzewBoth: 'Arzew et Bethioua', skikdaBoth: 'Skikda et Skikda El Djedida',
    note: { alger: 'Téléphone fixe lu sur la page du ministère des Transports. Le site du port n’affiche qu’un mobile.', bethioua: 'Géré par l’entreprise portuaire d’Arzew : mêmes contacts.', 'skikda-el-djedida': 'Géré par l’entreprise portuaire de Skikda : mêmes contacts.', 'djen-djen': 'C’est le port de commerce de la wilaya de Jijel.' },
    codeNote: { DZALG: 'Le même code couvre aussi l’aéroport.', DZAAE: 'Le même code couvre aussi l’aéroport.', DZBJA: 'Le même code couvre aussi l’aéroport.', DZORN: 'Le même code couvre aussi l’aéroport.', DZSKI: 'Le même code couvre aussi un aéroport.', DZDJE: 'DZDJI et DZGJL désignent Jijel, pas Djen Djen.', DZBHA: 'À ne pas confondre avec DZQBT.' },
    download: 'Télécharger la liste', free: 'Une ligne par port : nom en français et en arabe, wilaya, code, adresse, téléphone, pages des navires et état de ces pages. Libre de réutilisation, avec un lien vers cette page. Les codes UN/LOCODE appartiennent à la CEE-ONU : lisez ses conditions avant de copier toute sa liste.',
    hShips: 'Où voir les navires en rade et à quai', pShips: ['Un navire en rade attend au large. Un navire à quai est amarré. Un navire attendu n’est pas encore arrivé. Le 1er janvier 2027, cinq des dix entreprises portuaires affichaient des noms de navires : Ghazaouet, Arzew, Alger, Béjaïa et Annaba.', 'Regardez toujours la date de la ligne. À Alger, une escale affichée à quai portait encore une date d’arrivée du 15 décembre 2022.'],
    shipsH: ['Port', 'Page des navires', 'Ce que nous avons vu'],
    hCodes: 'Le code d’un port, et cinq pièges', pCodes: [['Un port se désigne par un code UN/LOCODE de cinq lettres ou chiffres : DZ pour l’Algérie, puis trois signes. Alger est DZALG. Nous avons lu ces codes dans ', ['une copie publique de la liste de la CEE-ONU', U.lo], '.'], ['Ce code n’est ni le code IATA d’un aéroport, ni le code d’un bureau de douane. Voici ce qui trompe un logiciel.']],
    codes: [['DZALG DZAAE DZBJA DZORN DZSKI', 'Un seul code pour le port et pour un aéroport. Gardez le mode de transport dans un champ à part.'], ['DZDJE DZDJI DZGJL', 'Djen Djen, puis Jijel comme port, puis Jijel comme aéroport. Le port de commerce est DZDJE.'], ['DZBHA DZQBT', 'Deux écritures de la même ville. Seul DZBHA (Bethioua) est marqué comme port.'], ['DZSKI DZSKK', 'Deux codes pour Skikda. Seul DZSKI est marqué comme port maritime.'], ['DZROU DZ2ON DZTLM DZTBS DZGHA DZBIU DZKHE', 'Rouiba, le port sec d’Oran, Tlemcen, Tébessa, Ghardaïa, Bouinane et Kherrata portent la marque « port » dans la liste. Aucun n’est au bord de la mer : ne filtrez pas sur cette seule marque.']],
    hPass: 'Prendre le bateau : quels ports ?', pPass: [['Les sites des ports d’Oran, d’Alger, de Béjaïa, de Skikda et d’Annaba parlent de passagers ou de gare maritime. Celui de Ghazaouet publie un programme de car-ferries.'], ['Pour une traversée, regardez la compagnie : ', ['Algérie Ferries', 'https://algerieferries.com/'], ' ou ', ['Corsica Linea', 'https://www.corsicalinea.com/algerie/'], ', par exemple. Nous ne donnons ni horaire ni tarif.']],
    hApn: 'La nouvelle Autorité portuaire nationale', pApn: [['Le ', ['décret présidentiel 26-394 du 2 décembre 2026', U.apn], ' crée une Autorité portuaire nationale, dont le siège est à Alger. Elle aura notamment la charge du système d’informations des ports.'], ['Les entreprises portuaires continuent leur travail jusqu’à sa mise en place effective, selon un calendrier fixé par arrêté. Nous n’avons pas trouvé cet arrêté. Gardez donc les contacts actuels, et prévoyez qu’ils changent.'], ['Le même décret abroge ', ['les décrets du 18 août 1999', U.old], ', qui nommaient 36 ports civils de commerce, de pêche et de plaisance. Nos 24 « autres ports » viennent de ces textes.']],
    hApcs: 'APCS : la plateforme des ports', pApcs: [['L’', ['Algerian Port Community System', U.apcs], ' (APCS) relie les acteurs d’un port. ', ['Le port de Djen Djen', U.dj], ' demande que les annonces de navires, les documents d’escale et le manifeste électronique passent par cette plateforme.'], ['À Arzew, ', ['le module « bon à délivrer »', U.bad], ' est obligatoire depuis le 15 mai 2026. Ne généralisez pas à tous les ports : demandez à chacun.'], ['Côté douane, le capitaine présente ', ['le manifeste de la cargaison', U.manif], ' dès l’entrée du navire. Les douanes remplacent peu à peu leur ancien système SIGAD par ', ['ALCES', U.alces], '. Nous n’avons pas trouvé d’interface publique pour relier un logiciel à APCS.']],
    hDev: 'Mettre les ports dans un logiciel', pDev: 'Un transitaire, un importateur ou un transporteur veut savoir où est sa marchandise sans ouvrir dix sites. Voici ce que nous prévoyons quand nous construisons ce genre d’outil.',
    dev: [['Le port est une fiche, pas un texte', 'Un nom, une wilaya, un code, une entreprise. « Bgayet », « Bougie » et « Béjaïa » mènent à la même fiche.'], ['Le mode de transport à part', 'DZALG est à la fois un port et un aéroport. Le logiciel demande : mer ou air ?'], ['Cinq étapes, cinq dates', 'Attendu, en rade, à quai, déchargé, sorti. Chaque date garde sa source et l’heure de lecture.'], ['Une date prévue n’est pas une date vue', 'L’arrivée annoncée et l’arrivée constatée restent dans deux champs. L’écran ne les mélange jamais.'], ['Une page vide n’est pas un port vide', 'Quand le site du port ne répond pas, l’outil écrit « pas d’information », jamais « aucun navire ».'], ['L’accord avant la lecture automatique', 'Lire la page d’un port chaque heure se demande d’abord au port. Une page change sans prévenir : un échange de fichiers est plus solide.'], ['Le conteneur au centre', 'Le numéro de conteneur et le connaissement relient le navire, la déclaration, le camion et la facture.'], ['Des contacts qui changent', 'Avec l’Autorité portuaire nationale, des adresses vont bouger. Une seule table à corriger, avec une date de vérification.']],
    js: 'Retrouver un port par son code en JavaScript', jsP: 'La fonction lit notre fichier JSON. Elle demande un code et renvoie le port, son entreprise et ses pages de navires.',
    pub: ['Vous gérez aussi des camions ? Lisez ', ['ce qu’un logiciel de transport de marchandises doit suivre', TRM], '. Votre logiciel existe déjà ? Voyez ', ['comment le relier à d’autres systèmes', API], '.'],
    sym: 'Symloop construit des logiciels sur mesure, des applications iOS et Android, des plateformes web et des systèmes d’IA, depuis Alger et Sétif, avec plus de 100 projets livrés. Vous validez un périmètre écrit avant le départ, vous voyez une démonstration toutes les deux semaines, et le code comme les comptes sont à votre nom.', cta: 'Parler de votre projet',
    faqT: 'Questions fréquentes',
    faq: [
      ['Combien de ports y a-t-il en Algérie ?', 'Dix ports de commerce, gérés par dix entreprises portuaires, et deux ports pétroliers, Bethioua et Skikda El Djedida, gérés par celles d’Arzew et de Skikda. Les décrets de 1999 nommaient 36 ports civils en tout, avec la pêche et la plaisance.'],
      ['Où voir les navires en rade au port d’Alger ?', 'Sur la page d’accueil du site du port, portalger.dz, dans le bloc « Situation des navires ». Il a des onglets pour les navires en rade, à quai et sortis.'],
      ['Où voir les navires en rade au port de Béjaïa ?', 'Sur portdebejaia.dz, à la page « Situation des navires ». Une seule page montre les navires attendus, à quai et en rade.'],
      ['Quel est le code du port d’Alger ?', 'DZALG dans la liste UN/LOCODE. Oran est DZORN, Béjaïa DZBJA, Skikda DZSKI, Annaba DZAAE, Djen Djen DZDJE, Mostaganem DZMOS, Arzew DZAZW, Ghazaouet DZGHZ et Ténès DZTEN.'],
      ['Où se trouve le port de Djen Djen ?', 'Son adresse est El Achouat, Taher, wilaya de Jijel. C’est le port de commerce de la wilaya.'],
      ['Le port centre d’El Hamdania existe-t-il déjà ?', 'Il ne figure pas dans la liste des ports de commerce en service. Un décret de 2017 a déclaré sa réalisation d’utilité publique, près de Cherchell. Nous ne l’avons donc pas compté.'],
      ['Peut-on suivre un conteneur avec cette page ?', 'Non. Cette page dit quel port appeler et où il publie ses navires. Pour un conteneur, demandez à la compagnie maritime ou à votre transitaire.'],
      ['Ces informations sont-elles officielles ?', 'Non. Symloop est une société privée. Les contacts viennent des sites des ports, lus le 1er janvier 2027. En cas de doute, le site du port a raison.'],
    ],
    method: 'Méthode', methodP: [
      ['La liste des dix entreprises portuaires vient du ', ['groupe Serport', U.serport], ', comparée à ', ['celle du ministère des Transports', U.min], '. Les deux listes nomment les mêmes dix ports.'],
      ['Adresse, téléphone et courriel viennent du site de chaque port. Pour sept ports, le ministère affiche un autre téléphone : nous gardons celui du port. Nous avons laissé de côté les numéros mobiles.'],
      ['Chaque page de navires a été ouverte le 1er janvier 2027. Nous disons ce qu’elle contenait, sans exécuter ses scripts. Un port noté « sans chiffre » peut donc en montrer dans votre navigateur.'],
      ['Les coordonnées viennent de Wikidata. Pour les 24 autres ports, nous avons ajouté la wilaya nous-mêmes, d’après le nom de la commune.'],
    ],
    limits: 'Limites', limitsP: [['Cette page n’est pas un document nautique. N’utilisez pas ses coordonnées pour naviguer.'], ['Nous n’avons appelé aucun port. Nous ne donnons ni nom de personne, ni tarif, ni horaire, ni profondeur.'], ['Certains noms de la liste de 1999 existent ailleurs : El Marsa, par exemple, désigne des communes de trois wilayas. Vérifiez la wilaya avant d’enregistrer.']],
    fix: 'Signaler une erreur', fixP: 'Un téléphone a changé, une page de navires a déménagé ? Écrivez-nous avec le lien de la page du port.',
    related: [['Tarif douanier : trouver un code SH', TAR], ['Aéroports d’Algérie', AIR], ['Chambres de commerce', CCI], ['Logiciels de parc et de transport', PRC], ['Logiciels sur mesure : ce que Symloop construit', '/services/software-engineering/'], ['Toutes nos listes vérifiées', '/tech-algerie/']], home: 'Accueil',
  },

  en: {
    seoTitle: 'Ports in Algeria: codes, contacts and ships at anchor',
    seoDescription: 'Ports in Algeria: Algiers, Oran, Béjaïa, Annaba, Skikda and the others. Port code, address, phone, and where each one lists its ships. Excel, CSV and JSON.',
    keywords: 'ports in algeria, algeria ports, list of ports in algeria, port of algiers, port of oran, port of bejaia, port of skikda, port of annaba, algeria port codes, UN/LOCODE algeria, ships at anchor algiers, djen djen port',
    title: 'Ports in Algeria: codes, contacts and ships at anchor',
    lead: 'Algeria has ten commercial ports: Ghazaouet, Oran, Arzew, Mostaganem, Ténès, Algiers, Béjaïa, Djen Djen, Skikda and Annaba. For each one, this page gives the international code, the address, the phone number and, where there is one, the page that lists its ships at anchor and at berth.',
    verified: 'Checked on', by: 'Page published by Symloop, a private company', nb: '10 commercial ports, 2 oil ports, 24 other ports',
    search: 'Port, town, wilaya or code', try: ['Port of Algiers', 'Béjaïa', 'Jijel', 'DZSKI'],
    local: 'The search runs in your browser. Nothing is sent.',
    all: 'All the ports, from west to east. Open a group, or search for a port above.', none: (x) => `Nothing found for “${x}”. Try the name of the port or the wilaya, in French or Arabic.`,
    hits: (n) => (n === 1 ? '1 port in the list.' : `${n} ports in the list.`),
    group: ['Commercial ports', 'Oil ports', 'Other civil ports'], groupN: (n) => `${n} ports`,
    name: (x) => `Port of ${x}`, kind: { trade: 'Commercial port', oil: 'Oil port', other: 'Other civil port, fishing or leisure' }, wil: 'Wilaya',
    code: 'UN/LOCODE', noCode: 'No code of its own found', ships: 'Ships', noPage: 'No page found', shipPage: 'Ship situation', tab: (u) => (/rade|situation=2/.test(u) ? 'At anchor' : /quai|situation=3/.test(u) ? 'At berth' : 'Expected'),
    state: { list: 'List of ships shown on 1 January 2027.', empty: 'Page opened, table empty on 1 January 2027.', count: 'Counters only, no ship names.', count0: 'A block on the home page, with no figures in the page we received.', nolist: 'Page opened, no list. It points to another site whose certificate has expired.', none: 'We found no list of ships on the port’s website.' },
    passengers: 'Passengers', pass: { yes: 'Passengers mentioned on the port’s website', ferry: 'Car ferry schedule on the port’s website', none: 'Nothing found on the port’s website' },
    coord: 'Coordinates', town: 'Nearby commune', src: 'Source of the name', old: 'Decrees of 18 August 1999, repealed in December 2026. They do not say whether the port is for fishing or leisure.',
    fax: 'Fax', site: 'Port website', arzewBoth: 'Arzew and Bethioua', skikdaBoth: 'Skikda and Skikda El Djedida',
    note: { alger: 'Landline read on the Ministry of Transport’s page. The port’s website shows only a mobile number.', bethioua: 'Run by the Arzew port company: same contact details.', 'skikda-el-djedida': 'Run by the Skikda port company: same contact details.', 'djen-djen': 'This is the commercial port of the wilaya of Jijel.' },
    codeNote: { DZALG: 'The same code also covers the airport.', DZAAE: 'The same code also covers the airport.', DZBJA: 'The same code also covers the airport.', DZORN: 'The same code also covers the airport.', DZSKI: 'The same code also covers an airport.', DZDJE: 'DZDJI and DZGJL mean Jijel, not Djen Djen.', DZBHA: 'Not to be confused with DZQBT.' },
    download: 'Download the list', free: 'One row per port: name in French and Arabic, wilaya, code, address, phone, ship pages and the state of those pages. Free to reuse, with a link to this page. The UN/LOCODE codes belong to UNECE: read its terms before you copy its whole list.',
    hShips: 'Where to see ships at anchor and at berth', pShips: ['A ship at anchor is waiting offshore. French pages call this “en rade”. A ship at berth, “à quai”, is moored. An expected ship has not arrived yet. On 1 January 2027, five of the ten port companies showed ship names: Ghazaouet, Arzew, Algiers, Béjaïa and Annaba.', 'Always read the date on the row. In Algiers, one call shown at berth still carried an arrival date of 15 December 2022.'],
    shipsH: ['Port', 'Ship page', 'What we saw'],
    hCodes: 'Port codes, and five traps', pCodes: [['A port is identified by a five-character UN/LOCODE: DZ for Algeria, then three characters. Algiers is DZALG. We read these codes in ', ['a public copy of the UNECE list', U.lo], '.'], ['This code is neither the IATA code of an airport nor the code of a customs office. Here is what misleads software.']],
    codes: [['DZALG DZAAE DZBJA DZORN DZSKI', 'One code for both the port and an airport. Keep the mode of transport in a separate field.'], ['DZDJE DZDJI DZGJL', 'Djen Djen, then Jijel as a port, then Jijel as an airport. The commercial port is DZDJE.'], ['DZBHA DZQBT', 'Two spellings of the same town. Only DZBHA (Bethioua) is marked as a port.'], ['DZSKI DZSKK', 'Two codes for Skikda. Only DZSKI is marked as a sea port.'], ['DZROU DZ2ON DZTLM DZTBS DZGHA DZBIU DZKHE', 'Rouiba, the Oran dry port, Tlemcen, Tébessa, Ghardaïa, Bouinane and Kherrata carry the “port” mark in the list. None of them is on the coast: do not filter on that mark alone.']],
    hPass: 'Taking the ferry: which ports?', pPass: [['The websites of the ports of Oran, Algiers, Béjaïa, Skikda and Annaba mention passengers or a ferry terminal. Ghazaouet’s website publishes a car ferry schedule.'], ['For a crossing, check the shipping company: ', ['Algérie Ferries', 'https://algerieferries.com/'], ' or ', ['Corsica Linea', 'https://www.corsicalinea.com/algerie/'], ', for example. We give no timetables or fares.']],
    hApn: 'The new National Port Authority', pApn: [[['Presidential decree 26-394 of 2 December 2026', U.apn], ' creates a National Port Authority, based in Algiers. Its tasks include the information system of the ports.'], ['The port companies keep working until the authority is really in place, on a calendar set by a ministerial order. We did not find that order. So keep the current contacts, and plan for them to change.'], ['The same decree repeals ', ['the decrees of 18 August 1999', U.old], ', which named 36 civil ports for trade, fishing and leisure. Our 24 “other ports” come from those texts.']],
    hApcs: 'APCS: the ports’ platform', pApcs: [['The ', ['Algerian Port Community System', U.apcs], ' (APCS) connects the parties that work in a port. ', ['The port of Djen Djen', U.dj], ' asks for ship announcements, call documents and the electronic manifest to go through this platform.'], ['In Arzew, ', ['the delivery order module', U.bad], ' (“bon à délivrer”) has been mandatory since 15 May 2026. Do not assume the same for every port: ask each one.'], ['On the customs side, the captain presents ', ['the cargo manifest', U.manif], ' as soon as the ship enters the port. Customs are gradually replacing their old system, SIGAD, with ', ['ALCES', U.alces], '. We found no public interface for connecting software to APCS.']],
    hDev: 'Putting the ports into software', pDev: 'A freight forwarder, an importer or a haulier wants to know where the goods are without opening ten websites. Here is what we plan for when we build this kind of tool.',
    dev: [['A port is a record, not a text', 'A name, a wilaya, a code, a company. “Bgayet”, “Bougie” and “Béjaïa” lead to the same record.'], ['Mode of transport kept apart', 'DZALG is both a port and an airport. The software asks: sea or air?'], ['Five steps, five dates', 'Expected, at anchor, at berth, unloaded, departed. Each date keeps its source and the time it was read.'], ['A planned date is not a seen date', 'The announced arrival and the actual arrival stay in two fields. The screen never mixes them.'], ['An empty page is not an empty port', 'When the port’s website does not answer, the tool says “no information”, never “no ships”.'], ['Agreement before automatic reading', 'Reading a port’s page every hour is something to ask the port about first. A page changes without notice: a file exchange is more solid.'], ['The container at the centre', 'The container number and the bill of lading link the ship, the declaration, the truck and the invoice.'], ['Contacts that change', 'With the National Port Authority, addresses will move. One single table to correct, with a checked-on date.']],
    js: 'Finding a port by its code in JavaScript', jsP: 'The function reads our JSON file. It takes a code and returns the port, its company and its ship pages.',
    pub: ['Do you run trucks too? Read ', ['what freight transport software should track', TRM], '. Your software already exists? See ', ['how to connect it to other systems', API], '.'],
    sym: 'Symloop builds custom software, iOS and Android apps, web platforms and AI systems, from Algiers and Sétif, with more than 100 projects delivered. You approve a written scope before we start, you see a demo every two weeks, and the code and accounts are in your name.', cta: 'Talk about your project',
    faqT: 'Frequently asked questions',
    faq: [
      ['How many ports are there in Algeria?', 'Ten commercial ports, run by ten port companies, and two oil ports, Bethioua and Skikda El Djedida, run by the companies of Arzew and Skikda. The 1999 decrees named 36 civil ports in all, including fishing and leisure.'],
      ['Where can I see the ships at anchor off Algiers?', 'On the home page of the port’s website, portalger.dz, in the block “Situation des navires”. It has tabs for ships at anchor, at berth and departed.'],
      ['Where can I see the ships at anchor off Béjaïa?', 'On portdebejaia.dz, on the page “Situation des navires”. One page shows the ships expected, at berth and at anchor.'],
      ['What is the port code of Algiers?', 'DZALG in the UN/LOCODE list. Oran is DZORN, Béjaïa DZBJA, Skikda DZSKI, Annaba DZAAE, Djen Djen DZDJE, Mostaganem DZMOS, Arzew DZAZW, Ghazaouet DZGHZ and Ténès DZTEN.'],
      ['Where is the port of Djen Djen?', 'Its address is El Achouat, Taher, wilaya of Jijel. It is the commercial port of the wilaya.'],
      ['Does the El Hamdania central port exist yet?', 'It is not in the list of commercial ports in service. A 2017 decree declared its construction to be of public utility, near Cherchell. So we did not count it.'],
      ['Can I track a container with this page?', 'No. This page tells you which port to call and where it lists its ships. For a container, ask the shipping line or your freight forwarder.'],
      ['Is this information official?', 'No. Symloop is a private company. The contact details come from the ports’ websites, read on 1 January 2027. If in doubt, the port’s website is right.'],
    ],
    method: 'Method', methodP: [
      ['The list of the ten port companies comes from the ', ['Serport group', U.serport], ', compared with ', ['the Ministry of Transport’s list', U.min], '. Both lists name the same ten ports.'],
      ['Address, phone and email come from each port’s website. For seven ports, the ministry shows a different phone number: we keep the port’s own. We left out mobile numbers.'],
      ['We opened every ship page on 1 January 2027. We report what it contained, without running its scripts. A port marked “no figures” may therefore show some in your browser.'],
      ['Coordinates come from Wikidata. For the 24 other ports, we added the wilaya ourselves, from the name of the commune.'],
    ],
    limits: 'Limits', limitsP: [['This page is not a nautical document. Do not use its coordinates for navigation.'], ['We did not call any port. We give no names of people, fees, opening hours or depths.'], ['Some names in the 1999 list also exist elsewhere: El Marsa, for example, is the name of communes in three wilayas. Check the wilaya before you save.']],
    fix: 'Report an error', fixP: 'Has a phone number changed, or a ship page moved? Write to us with the link to the port’s page.',
    related: [['Customs tariff: find an HS code', TAR], ['Airports in Algeria', AIR], ['Chambers of commerce', CCI], ['Fleet and transport software', PRC], ['Custom software: what Symloop builds', '/services/software-engineering/'], ['All our verified lists', '/tech-algerie/']], home: 'Home',
  },

  ar: {
    seoTitle: 'موانئ الجزائر: الرموز والعناوين والسفن الراسية',
    seoDescription: 'موانئ الجزائر: الجزائر ووهران وبجاية وعنابة وسكيكدة وغيرها. رمز كل ميناء وعنوانه وهاتفه والصفحة التي ينشر فيها السفن الراسية. ملفات Excel وJSON.',
    keywords: 'موانئ الجزائر, ميناء الجزائر, ميناء وهران, ميناء بجاية, ميناء جن جن, ميناء سكيكدة, ميناء عنابة, ميناء مستغانم, ميناء الغزوات, قائمة موانئ الجزائر, السفن الراسية, رمز ميناء الجزائر',
    title: 'موانئ الجزائر: الرموز والعناوين والسفن الراسية',
    lead: 'في الجزائر عشرة موانئ تجارية: الغزوات ووهران وأرزيو ومستغانم وتنس والجزائر وبجاية وجن جن وسكيكدة وعنابة. تجد هنا لكل ميناء رمزه الدولي وعنوانه وهاتفه، والصفحة التي ينشر فيها السفن المنتظرة في عرض البحر والسفن الراسية على الرصيف إن وُجدت.',
    verified: 'تم التحقق في', by: 'صفحة تنشرها Symloop، وهي شركة خاصة', nb: '10 موانئ تجارية، وميناءان نفطيان، و24 ميناءً آخر',
    search: 'الميناء أو المدينة أو الولاية أو الرمز', try: ['ميناء الجزائر', 'بجاية', 'جن جن', 'وهران'],
    local: 'يجري البحث داخل متصفحك. ولا يُرسل أي شيء.',
    all: 'كل الموانئ من الغرب إلى الشرق. افتح مجموعة، أو ابحث عن ميناء أعلاه.', none: (x) => `لا توجد نتيجة لـ«${x}». جرّب اسم الميناء أو الولاية بالعربية أو بالفرنسية.`,
    hits: (n) => (n === 1 ? 'ميناء واحد في القائمة.' : n === 2 ? 'ميناءان في القائمة.' : n <= 10 ? `${n} موانئ في القائمة.` : `${n} ميناءً في القائمة.`),
    group: ['الموانئ التجارية', 'الموانئ النفطية', 'موانئ مدنية أخرى'], groupN: (n) => (n === 2 ? 'ميناءان' : n <= 10 ? `${n} موانئ` : `${n} ميناءً`),
    name: (x) => `ميناء ${x}`, kind: { trade: 'ميناء تجاري', oil: 'ميناء نفطي', other: 'ميناء مدني آخر، للصيد أو للنزهة' }, wil: 'ولاية',
    code: 'الرمز الدولي', noCode: 'لم نجد رمزاً خاصاً به', ships: 'السفن', noPage: 'لم نجد صفحة', shipPage: 'وضعية السفن', tab: (u) => (/rade|situation=2/.test(u) ? 'في عرض البحر' : /quai|situation=3/.test(u) ? 'على الرصيف' : 'القادمة'),
    state: { list: 'كانت الصفحة تعرض قائمة سفن يوم 1 جانفي 2027.', empty: 'فُتحت الصفحة وكان الجدول فارغاً يوم 1 جانفي 2027.', count: 'أعداد فقط، بلا أسماء سفن.', count0: 'خانة في الصفحة الرئيسية، بلا أرقام في الصفحة التي وصلتنا.', nolist: 'فُتحت الصفحة بلا قائمة. وهي تحيل إلى موقع آخر انتهت صلاحية شهادته.', none: 'لم نجد قائمة سفن في موقع الميناء.' },
    passengers: 'المسافرون', pass: { yes: 'موقع الميناء يذكر المسافرين', ferry: 'برنامج بواخر السيارات في موقع الميناء', none: 'لم نجد شيئاً في موقع الميناء' },
    coord: 'الإحداثيات', town: 'البلدية القريبة', src: 'مصدر الاسم', old: 'مراسيم 18 أوت 1999، وقد أُلغيت في ديسمبر 2026. وهي لا تحدد هل الميناء للصيد أم للنزهة.',
    fax: 'الفاكس', site: 'موقع الميناء', arzewBoth: 'أرزيو وبطيوة', skikdaBoth: 'سكيكدة وسكيكدة الجديدة',
    note: { alger: 'رقم ثابت قرأناه في صفحة وزارة النقل. أما موقع الميناء فلا يعرض إلا رقماً محمولاً.', bethioua: 'تسيّره المؤسسة المينائية لأرزيو: العنوان والهاتف نفسهما.', 'skikda-el-djedida': 'تسيّره المؤسسة المينائية لسكيكدة: العنوان والهاتف نفسهما.', 'djen-djen': 'هو الميناء التجاري لولاية جيجل.' },
    codeNote: { DZALG: 'الرمز نفسه يشمل المطار أيضاً.', DZAAE: 'الرمز نفسه يشمل المطار أيضاً.', DZBJA: 'الرمز نفسه يشمل المطار أيضاً.', DZORN: 'الرمز نفسه يشمل المطار أيضاً.', DZSKI: 'الرمز نفسه يشمل مطاراً أيضاً.', DZDJE: 'الرمزان DZDJI وDZGJL يعنيان جيجل، لا جن جن.', DZBHA: 'لا تخلط بينه وبين DZQBT.' },
    download: 'تحميل القائمة', free: 'سطر لكل ميناء: الاسم بالعربية والفرنسية، والولاية، والرمز، والعنوان، والهاتف، وصفحات السفن وحالتها. يمكن إعادة استعمالها بحرية مع وضع رابط لهذه الصفحة. أما الرموز الدولية فهي ملك للجنة الأمم المتحدة الاقتصادية لأوروبا: اقرأ شروطها قبل نسخ قائمتها كاملة.',
    hShips: 'أين ترى السفن المنتظرة في عرض البحر والراسية على الرصيف', pShips: ['تسمي المواقع الفرنسية السفينة التي تنتظر في عرض البحر «en rade»، والسفينة المربوطة بالرصيف «à quai». أما السفينة القادمة فلم تصل بعد. في 1 جانفي 2027 كانت خمس مؤسسات مينائية من أصل عشر تعرض أسماء السفن: الغزوات وأرزيو والجزائر وبجاية وعنابة.', 'انظر دائماً إلى تاريخ السطر. ففي ميناء الجزائر ظهرت سفينة على الرصيف وتاريخ وصولها المكتوب هو 15 ديسمبر 2022.'],
    shipsH: ['الميناء', 'صفحة السفن', 'ما رأيناه'],
    hCodes: 'رمز الميناء وخمسة أخطاء شائعة', pCodes: [['يُعرف كل ميناء برمز دولي من خمس خانات: DZ للجزائر، ثم ثلاث خانات. ورمز ميناء الجزائر هو DZALG. قرأنا هذه الرموز في ', ['نسخة منشورة من قائمة الأمم المتحدة', U.lo], '.'], ['هذا الرمز ليس رمز المطار لدى IATA ولا رمز مكتب الجمارك. وهذا ما يوقع البرامج في الخطأ.']],
    codes: [['DZALG DZAAE DZBJA DZORN DZSKI', 'رمز واحد للميناء ولمطار معاً. ضع وسيلة النقل في خانة مستقلة.'], ['DZDJE DZDJI DZGJL', 'جن جن، ثم جيجل كميناء، ثم جيجل كمطار. والميناء التجاري هو DZDJE.'], ['DZBHA DZQBT', 'كتابتان لاسم المدينة نفسها. والأول وحده، أي بطيوة، مسجل كميناء.'], ['DZSKI DZSKK', 'رمزان لسكيكدة. والأول وحده مسجل كميناء بحري.'], ['DZROU DZ2ON DZTLM DZTBS DZGHA DZBIU DZKHE', 'الرويبة والميناء الجاف بوهران وتلمسان وتبسة وغرداية وبوينان وخراطة تحمل علامة «ميناء» في القائمة، ولا يقع أي منها على البحر. فلا تعتمد على هذه العلامة وحدها.']],
    hPass: 'السفر بالباخرة: من أي ميناء؟', pPass: [['تذكر مواقع موانئ وهران والجزائر وبجاية وسكيكدة وعنابة المسافرين أو المحطة البحرية. وينشر موقع ميناء الغزوات برنامج بواخر السيارات.'], ['لمعرفة الرحلات راجع شركة النقل البحري، مثل ', ['Algérie Ferries', 'https://algerieferries.com/'], ' أو ', ['Corsica Linea', 'https://www.corsicalinea.com/algerie/'], '. ونحن لا نذكر المواقيت ولا الأسعار.']],
    hApn: 'السلطة المينائية الوطنية الجديدة', pApn: [['أنشأ ', ['المرسوم الرئاسي 26-394 المؤرخ في 2 ديسمبر 2026', U.apn], ' السلطة المينائية الوطنية، ومقرها الجزائر العاصمة. ومن مهامها نظام المعلومات الخاص بالموانئ.'], ['تواصل المؤسسات المينائية عملها إلى أن تُنصَّب هذه السلطة فعلياً، وفق رزنامة يحددها قرار وزاري. لم نجد هذا القرار. فاحتفظ بالعناوين الحالية، واحسب حساب تغيرها.'], ['ويلغي المرسوم نفسه ', ['مراسيم 18 أوت 1999', U.old], ' التي كانت تسمي 36 ميناءً مدنياً للتجارة والصيد والنزهة. ومنها أخذنا أسماء الموانئ الأخرى وعددها 24.']],
    hApcs: 'المنصة الرقمية للموانئ APCS', pApcs: [['تربط منصة ', ['Algerian Port Community System', U.apcs], ' بين المتعاملين داخل الميناء. ويطلب ', ['ميناء جن جن', U.dj], ' أن تمر عبرها إعلانات السفن ووثائق الرسو والبيان الإلكتروني للحمولة.'], ['وفي أرزيو صارت ', ['وحدة «إذن التسليم»', U.bad], ' إجبارية منذ 15 ماي 2026. لا تعمم ذلك على كل الموانئ، بل اسأل كل ميناء.'], ['ومن جهة الجمارك، يقدم الربان ', ['بيان الحمولة', U.manif], ' فور دخول السفينة إلى الميناء. وتستبدل الجمارك تدريجياً نظامها القديم SIGAD بنظام ', ['ALCES', U.alces], '. ولم نجد واجهة عمومية لربط برنامج بمنصة APCS.']],
    hDev: 'إدخال الموانئ في برنامج', pDev: 'يريد وكيل العبور أو المستورد أو الناقل أن يعرف أين سلعته دون فتح عشرة مواقع. وهذا ما نحسب حسابه عندما نبني أداة من هذا النوع.',
    dev: [['الميناء بطاقة وليس نصاً', 'اسم وولاية ورمز ومؤسسة. فكل طرق كتابة «بجاية» بالعربية أو بالفرنسية تؤدي إلى البطاقة نفسها.'], ['وسيلة النقل في خانة مستقلة', 'الرمز DZALG ميناء ومطار في آن واحد. فيسأل البرنامج: بحر أم جو؟'], ['خمس مراحل وخمسة تواريخ', 'قادمة، في عرض البحر، على الرصيف، أُفرغت، غادرت. ويحفظ كل تاريخ مصدره وساعة قراءته.'], ['التاريخ المتوقع ليس التاريخ الفعلي', 'الوصول المعلن والوصول الفعلي في خانتين. ولا تخلط الشاشة بينهما أبداً.'], ['الصفحة الفارغة لا تعني ميناءً فارغاً', 'إذا لم يستجب موقع الميناء كتبت الأداة «لا توجد معلومات»، لا «لا توجد سفن».'], ['الاتفاق قبل القراءة الآلية', 'قراءة صفحة الميناء كل ساعة أمر يُستأذن فيه الميناء أولاً. والصفحة تتغير دون إشعار، فتبادل الملفات أمتن.'], ['الحاوية في المركز', 'رقم الحاوية وسند الشحن يربطان السفينة بالتصريح والشاحنة والفاتورة.'], ['عناوين تتغير', 'مع السلطة المينائية الوطنية ستتغير عناوين. جدول واحد يُصحح، ومعه تاريخ آخر تحقق.']],
    js: 'إيجاد ميناء برمزه بلغة JavaScript', jsP: 'تقرأ الدالة ملف JSON الخاص بنا. تأخذ الرمز وتعيد الميناء ومؤسسته وصفحات سفنه.',
    pub: ['هل تسيّر شاحنات أيضاً؟ اقرأ ', ['ما يجب أن يتابعه برنامج نقل البضائع', TRM], '. هل لديك برنامج بالفعل؟ اطلع على ', ['طريقة ربطه بأنظمة أخرى', API], '.'],
    sym: 'تبني Symloop برامج حسب الطلب وتطبيقات iOS وAndroid ومنصات ويب وأنظمة ذكاء اصطناعي، من الجزائر العاصمة وسطيف، مع أكثر من 100 مشروع مُسلَّم. توافق على نطاق عمل مكتوب قبل الانطلاق، وترى عرضاً كل أسبوعين، ويكون الكود والحسابات باسمك.', cta: 'لنتحدث عن مشروعك',
    faqT: 'أسئلة شائعة',
    faq: [
      ['كم عدد الموانئ في الجزائر؟', 'عشرة موانئ تجارية تسيّرها عشر مؤسسات مينائية، وميناءان نفطيان هما بطيوة وسكيكدة الجديدة، تسيّرهما مؤسستا أرزيو وسكيكدة. وكانت مراسيم 1999 تسمي 36 ميناءً مدنياً في المجموع، بما فيها موانئ الصيد والنزهة.'],
      ['أين أرى السفن المنتظرة أمام ميناء الجزائر؟', 'في الصفحة الرئيسية لموقع الميناء portalger.dz، في خانة وضعية السفن. وفيها تبويبات للسفن المنتظرة في عرض البحر والراسية على الرصيف والمغادرة.'],
      ['أين أرى السفن المنتظرة أمام ميناء بجاية؟', 'في موقع portdebejaia.dz، في صفحة وضعية السفن. صفحة واحدة تعرض السفن القادمة والراسية على الرصيف والموجودة في عرض البحر.'],
      ['ما هو رمز ميناء الجزائر؟', 'الرمز DZALG في القائمة الدولية. أما وهران فرمزها DZORN، وبجاية DZBJA، وسكيكدة DZSKI، وعنابة DZAAE، وجن جن DZDJE، ومستغانم DZMOS، وأرزيو DZAZW، والغزوات DZGHZ، وتنس DZTEN.'],
      ['أين يقع ميناء جن جن؟', 'عنوانه: الأشواط، الطاهير، ولاية جيجل. وهو الميناء التجاري للولاية.'],
      ['هل ميناء الوسط بالحمدانية موجود الآن؟', 'لا يظهر في قائمة الموانئ التجارية العاملة. صرّح مرسوم سنة 2017 بأن إنجازه قرب شرشال من المنفعة العمومية. ولذلك لم نحسبه.'],
      ['هل يمكن تتبع حاوية بهذه الصفحة؟', 'لا. تخبرك هذه الصفحة بأي ميناء تتصل وأين ينشر سفنه. أما الحاوية فاسأل عنها شركة الشحن البحري أو وكيل العبور.'],
      ['هل هذه المعلومات رسمية؟', 'لا. Symloop شركة خاصة. وقد أخذنا العناوين من مواقع الموانئ في 1 جانفي 2027. وعند الشك فموقع الميناء هو المرجع.'],
    ],
    method: 'المنهجية', methodP: [
      ['قائمة المؤسسات المينائية العشر مأخوذة من ', ['مجمع Serport', U.serport], '، وقارناها بـ', ['قائمة وزارة النقل', U.min], '. والقائمتان تذكران الموانئ العشرة نفسها.'],
      ['العنوان والهاتف والبريد من موقع كل ميناء. وتعرض الوزارة رقماً مختلفاً لسبعة موانئ، فاحتفظنا برقم الميناء. ولم ننقل الأرقام المحمولة.'],
      ['فتحنا كل صفحة سفن في 1 جانفي 2027، ونذكر ما كان فيها دون تشغيل برمجياتها. لذلك قد يظهر في متصفحك ما لم يظهر لنا.'],
      ['الإحداثيات من Wikidata. أما الموانئ الأخرى وعددها 24 فأضفنا ولاياتها بأنفسنا انطلاقاً من اسم البلدية.'],
    ],
    limits: 'الحدود', limitsP: [['هذه الصفحة ليست وثيقة ملاحية. فلا تستعمل إحداثياتها للإبحار.'], ['لم نتصل بأي ميناء. ولا نذكر أسماء الأشخاص ولا الأسعار ولا المواقيت ولا الأعماق.'], ['بعض أسماء قائمة 1999 موجودة في أماكن أخرى: فاسم «المرسى» مثلاً تحمله بلديات في ثلاث ولايات. تحقق من الولاية قبل الحفظ.']],
    fix: 'الإبلاغ عن خطأ', fixP: 'هل تغير رقم هاتف أو انتقلت صفحة سفن؟ راسلنا مع رابط صفحة الميناء.',
    related: [['التعريفة الجمركية: إيجاد رمز السلعة', TAR], ['مطارات الجزائر', AIR], ['غرف التجارة والصناعة', CCI], ['برامج الحظيرة والنقل', PRC], ['البرمجيات حسب الطلب: ما تبنيه Symloop', '/services/software-engineering/'], ['كل قوائمنا الموثقة', '/tech-algerie/']], home: 'الرئيسية',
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
// codes, decree numbers and web names stay left to right inside Arabic sentences
const ltr = (s) => s.split(/(\+\d[\d ]{4,}\d|\b\d\d-\d{2,3}\b|\bDZ[A-Z0-9]{0,3}\b|portalger\.dz|portdebejaia\.dz|Algerian Port Community System|Algérie Ferries|Corsica Linea|en rade|à quai|APCS|ALCES|SIGAD|IATA|Serport|Wikidata|Symloop|JavaScript|Excel|JSON|CSV|iOS|Android)/).map((x, i) => (i % 2 ? <bdi key={i} dir="ltr" style={{ whiteSpace: 'nowrap' }}>{x}</bdi> : x));

export default function Page({ locale }) {
  const L = ['fr', 'en', 'ar'].includes(locale) ? locale : 'fr';
  const t = T[L]; const rtl = L === 'ar'; const k = rtl ? 'ar' : 'fr';
  const [q, setQ] = useState('');
  const hit = useMemo(() => search(q), [q]);
  const base = `https://symloop.com${L === 'en' ? '' : `/${L}`}/${SLUG}/`;
  const colon = L === 'fr' ? '\u00a0: ' : ': '; const sep = rtl ? '، ' : ', ';
  const flat = (x) => x.map((y, i) => (typeof y === 'string' ? <span key={i}>{ltr(y)}</span> : y[1][0] !== '/' ? <a key={y[1]} href={y[1]} rel="noopener" target="_blank" style={A}>{ltr(y[0])}</a> : <Link key={y[1]} href={y[1]} style={A}>{y[0]}</Link>));
  const grey = { fontSize: 14.5, color: 'rgba(255,255,255,.7)' };
  const nm = (p) => (L === 'en' && p.id === 'alger' ? 'Algiers' : p[k]);
  const wn = (w) => (L === 'en' && w === '16' ? 'Algiers' : WILAYAS[w][k]);
  const code = (c) => <bdi dir="ltr" style={S.num}>{c}</bdi>;
  const shipLinks = (p) => (p.ships || []).map((u, i) => (<span key={u}>{i ? sep : ''}<a href={u} rel="noopener" target="_blank" style={A}>{p.ships.length > 1 ? t.tab(u) : t.shipPage}</a></span>));
  const DL = ({ rows }) => (<dl className="tr-d">{rows.filter(Boolean).map(([a, b, c]) => (<div key={a}><dt>{a}</dt><dd>{b}{c ? <div style={grey}>{c}</div> : null}</dd></div>))}</dl>);
  const passenger = (p) => (p.passengers ? <a href={p.passengerUrl} rel="noopener" target="_blank" style={A}>{t.pass[p.passengers]}</a> : t.pass.none);
  const row = (p) => (<li key={p.id} id={`p-${p.id}`} data-k={p.kind || 'other'}><div><h3>{t.name(nm(p))}</h3>
    <p style={grey}>{t.kind[p.kind || 'other']}. {t.wil} {wn(p.w)} ({p.w}).{rtl ? <> <bdi dir="ltr">{p.fr}</bdi></> : <> <bdi lang="ar">{p.ar}</bdi></>}</p>
    {p.co ? (<><p style={{ margin: '8px 0 0' }}>{rtl ? <bdi dir="ltr">{COMPANIES[p.co]} ({p.co})</bdi> : `${COMPANIES[p.co]} (${p.co})`}</p><p><bdi dir="ltr">{p.address}</bdi></p>
      <p>{p.phones.map((y, i) => (<span key={y}>{i ? <br /> : null}<a href={`tel:${y.replace(/ /g, '')}`} style={A}><bdi dir="ltr" style={{ whiteSpace: 'nowrap' }}>{y}</bdi></a></span>))}</p>
      {p.fax ? <p style={grey}>{t.fax}{colon}<bdi dir="ltr" style={{ whiteSpace: 'nowrap' }}>{p.fax}</bdi></p> : null}
      <p><a href={`mailto:${p.email}`} style={{ ...A, overflowWrap: 'anywhere' }}><bdi dir="ltr">{p.email}</bdi></a></p>
      <p><a href={p.site} rel="noopener" target="_blank" style={A}>{t.site}</a></p>{t.note[p.id] ? <p style={grey}>{ltr(t.note[p.id])}</p> : null}</>) : null}</div>
    {p.co ? <DL rows={[[t.code, p.code ? code(p.code) : t.noCode, p.code ? t.codeNote[p.code] : null], [t.ships, p.ships ? shipLinks(p) : t.noPage, t.state[p.shipState]], [t.passengers, passenger(p)], p.lat ? [t.coord, <bdi key="g" dir="ltr">{p.lat.toFixed(3)}, {p.lon.toFixed(3)}</bdi>] : null]} />
      : <DL rows={[[t.code, p.code ? code(p.code) : t.noCode], p.town ? [t.town, <bdi key="t" dir="ltr">{p.town}</bdi>] : null, [t.src, t.old], p.lat ? [t.coord, <bdi key="g" dir="ltr">{p.lat.toFixed(3)}, {p.lon.toFixed(3)}</bdi>] : null]} />}</li>);
  const say = !hit ? t.all : hit.length ? t.hits(hit.length) : t.none(q.trim());
  const structuredData = [
    { '@context': 'https://schema.org', '@type': 'Dataset', name: t.title, description: t.seoDescription, url: base, inLanguage: ['fr', 'en', 'ar'], dateModified: VERIFIED_ON, isAccessibleForFree: true, license: `https://symloop.com/fr/${SLUG}/`, spatialCoverage: 'Algeria', creator: { '@type': 'Organization', name: 'Symloop', url: 'https://symloop.com/' }, isBasedOn: [U.serport, U.min, U.apn, U.old, U.lo], distribution: FILES.map(([n, f, m]) => ({ '@type': 'DataDownload', name: n, encodingFormat: m, contentUrl: `https://symloop.com${f}` })) },
    { '@context': 'https://schema.org', '@type': 'ItemList', name: t.title, numberOfItems: PORTS.length, itemListOrder: 'https://schema.org/ItemListUnordered', itemListElement: PORTS.map((p, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'Place', name: t.name(nm(p)), url: p.site, telephone: p.phones[0], address: { '@type': 'PostalAddress', streetAddress: p.address, addressCountry: 'DZ' }, ...(p.lat ? { geo: { '@type': 'GeoCoordinates', latitude: p.lat, longitude: p.lon } } : {}) } })) },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: t.faq.map(([a, b]) => ({ '@type': 'Question', name: a, acceptedAnswer: { '@type': 'Answer', text: b } })) },
  ];
  const Table = ({ head, rows, id }) => (<div style={{ overflowX: 'auto', margin: '16px 0 0' }} tabIndex={0} role="region" aria-labelledby={id}><table style={{ borderCollapse: 'collapse', width: '100%', maxWidth: 900 }}><thead><tr>{head.map((x) => (<th key={x} scope="col" style={S.th}>{x}</th>))}</tr></thead><tbody>{rows.map((r, i) => (<tr key={i}>{r.map((x, j) => (<td key={j} style={S.td}>{x}</td>))}</tr>))}</tbody></table></div>);
  return (
    <>
      <SEO title={t.seoTitle} description={t.seoDescription} keywords={t.keywords} type="article" structuredData={structuredData} localBusiness={false} breadcrumbs={[{ name: t.home, url: 'https://symloop.com/' }, { name: t.title, url: base }]} />
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <main dir={rtl ? 'rtl' : 'ltr'} style={S.main}>
        <article style={S.wrap}>
          <h1 style={S.h1}>{t.title}</h1>
          <p style={S.lead}>{ltr(t.lead)}</p>
          <div style={S.meta}><span>{t.verified} <time dateTime={VERIFIED_ON}>{DATE[L]}</time></span><span>{t.nb}</span><span>{ltr(t.by)}</span></div>

          <section id="chercher" style={{ margin: '36px 0 0', maxWidth: 760 }}>
            <label htmlFor="uq" style={{ display: 'block', margin: '0 0 8px', fontSize: 17 }}>{t.search}</label>
            <input id="uq" className="un-f" type="search" dir="auto" value={q} onChange={(e) => setQ(e.target.value)} autoComplete="off" spellCheck={false} />
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, margin: '10px 0 0' }}>{t.try.map((x) => (<button key={x} type="button" className="un-b" onClick={() => setQ(x)}>{x}</button>))}</div>
            <div role="status" style={{ margin: '18px 0 4px' }}><p style={{ ...S.p, margin: '0 0 4px' }}>{say}</p></div>
            <p style={{ ...S.small, fontSize: 14 }}>{t.local}</p>
          </section>

          <div id="liste" style={{ marginTop: 14 }}>{hit ? <ul className="un-l">{hit.map(row)}</ul> : [TRADE, OIL, OTHERS].map((rs, g) => (<details key={t.group[g]} className="un-c" id={`g-${g}`} open={g === 0}><summary>{t.group[g]}<span>{t.groupN(rs.length)}</span></summary><ul className="un-l" style={{ paddingInlineStart: 14 }}>{rs.map(row)}</ul></details>))}</div>

          <div style={{ margin: '40px 0 0' }}>
            <strong style={{ fontWeight: 500, fontSize: 17 }}>{t.download}</strong>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, margin: '12px 0 10px' }}>{FILES.map(([n, f]) => (<a key={f} href={f} download style={S.btn}>{n}</a>))}</div>
            <p style={{ ...S.small, fontSize: 14.5, maxWidth: 720 }}>{t.free}</p>
          </div>

          <section id="navires-en-rade"><h2 id="h-n" style={S.h2}>{t.hShips}</h2>{t.pShips.map((x) => (<p key={x} style={S.p}>{ltr(x)}</p>))}<Table id="h-n" head={t.shipsH} rows={PORTS.filter((p) => !['bethioua', 'skikda-el-djedida'].includes(p.id)).map((p) => [p.id === 'arzew' ? t.arzewBoth : p.id === 'skikda' ? t.skikdaBoth : nm(p), p.ships ? shipLinks(p) : t.noPage, t.state[p.shipState]])} /></section>

          <section id="codes"><h2 id="h-k" style={S.h2}>{t.hCodes}</h2>{t.pCodes.map((x, i) => (<p key={i} style={S.p}>{flat(x)}</p>))}<dl style={{ margin: '18px 0 0', maxWidth: 860 }}>{t.codes.map(([a, b]) => (<div key={a} style={{ padding: '14px 0', borderTop: '1px solid rgba(255,255,255,.12)' }}><dt style={{ margin: '0 0 4px' }}><bdi dir="ltr" style={{ ...S.num, whiteSpace: 'normal', letterSpacing: '.02em' }}>{a.split(' ').join(', ')}</bdi></dt><dd style={{ margin: 0, fontSize: 16, lineHeight: 1.65, color: 'rgba(255,255,255,.82)' }}>{ltr(b)}</dd></div>))}</dl></section>

          <section id="passagers"><h2 style={S.h2}>{t.hPass}</h2>{t.pPass.map((x, i) => (<p key={i} style={S.p}>{flat(x)}</p>))}</section>
          <section id="autorite-portuaire-nationale"><h2 style={S.h2}>{t.hApn}</h2>{t.pApn.map((x, i) => (<p key={i} style={S.p}>{flat(x)}</p>))}</section>
          <section id="apcs"><h2 style={S.h2}>{t.hApcs}</h2>{t.pApcs.map((x, i) => (<p key={i} style={S.p}>{flat(x)}</p>))}</section>

          <section id="logiciel-ou-application"><h2 style={S.h2}>{t.hDev}</h2><p style={S.p}>{t.pDev}</p>
            <dl style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,360px),1fr))', gap: '22px 40px', margin: '22px 0 28px' }}>{t.dev.map(([a, b]) => (<div key={a}><dt style={{ fontSize: 17, fontWeight: 500, margin: '0 0 5px' }}>{a}</dt><dd style={{ margin: 0, fontSize: 15.5, lineHeight: 1.65, color: 'rgba(255,255,255,.78)' }}>{ltr(b)}</dd></div>))}</dl>
            <h3 style={H3}>{ltr(t.js)}</h3><p style={S.p}>{ltr(t.jsP)}</p><pre dir="ltr" tabIndex={0} style={PRE}><code>{JS}</code></pre>
            <p style={S.p}>{flat(t.pub)}</p><p style={S.p}>{ltr(t.sym)}</p><p style={{ margin: '20px 0 0' }}><Link href="/contact/" style={{ ...S.btn, background: GOLD, color: '#000' }}>{t.cta}</Link></p></section>

          <section><h2 style={S.h2}>{t.faqT}</h2>{t.faq.map(([a, b]) => (<div key={a} style={{ borderTop: '1px solid rgba(255,255,255,.12)', padding: '18px 0' }}><h3 style={{ fontSize: 18, fontWeight: 500, margin: '0 0 8px' }}>{ltr(a)}</h3><p style={{ ...S.p, margin: 0 }}>{ltr(b)}</p></div>))}</section>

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
