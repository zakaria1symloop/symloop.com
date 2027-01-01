// /tribunaux-algerie-liste-cours-communes-competence-territoriale-adresses-excel-json/ — source page: for each of the 1,541 communes, its tribunal, court, administrative court and commercial court,
// a search by commune or court that runs in the browser, contacts of 48 courts, Excel, CSV and JSON files. FR / EN / AR. Data: src/data/sources/algeria-courts-2027.js.
import { useMemo, useState } from 'react';
import Link from 'next/link';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SEO from '../components/SEO';
import { ADMIN_NOT_LISTED, APPEAL, COMMERCIAL, COMMUNES, COURTS, ORAN, TRIBUNALS, VERIFIED_ON, WILAYAS } from '../data/sources/algeria-courts-2027';

const SLUG = 'tribunaux-algerie-liste-cours-communes-competence-territoriale-adresses-excel-json';
const AVO = '/logiciels-avocats-notaires-algerie/';
const COM = '/liste-communes-algerie-par-wilaya-excel-json/';
const WIL = '/liste-69-wilayas-algerie-codes-excel-json/';
const PUB = '/services-publics-en-ligne-algerie/';
const CCI = '/chambres-de-commerce-algerie-liste-caci-wilayas-adresses-telephones-excel-json/';
const LAV = '/blog/logiciel-avocat-algerie-2027-dossiers-audiences-echeances-documents-honoraires-ia-privee/';
const LCO = '/blog/logiciel-gestion-des-contrats-algerie-2027-contratheque-echeances-preavis-reconduction-tacite-avenants-versions-alertes-obligations-responsable/';
const F = '/data/tribunaux-algerie';
const FILES = [['Excel', `${F}.xlsx`, 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'], ['CSV', `${F}.csv`, 'text/csv'], ['JSON', `${F}.json`, 'application/json']];
const JO = 'https://www.joradp.dz/FTP/JO-FRANCAIS/';
const U = { trib: `${JO}2024/F2024011.pdf`, adm: `${JO}2022/F2022084.pdf`, nov: `${JO}2026/F2026082.pdf`, com: `${JO}2026/F2026027.pdf`, min: 'https://www.mjustice.gov.dz/fr/juridictions/', inst: 'https://www.mjustice.gov.dz/ar/%D8%AA%D9%86%D8%B5%D9%8A%D8%A8-%D8%A7%D9%84%D9%85%D8%AD%D8%A7%D9%83%D9%85-%D8%A7%D9%84%D8%AA%D8%AC%D8%A7%D8%B1%D9%8A%D8%A9-%D8%A7%D9%84%D9%85%D8%AA%D8%AE%D8%B5%D8%B5%D8%A9-2/', alger: 'https://courdalger.mjustice.dz/', oran: 'https://algerie-eco.com/2026/09/22/justice-13-nouvelles-juridictions-commerciales-et-extension-des-poles-penaux-specialises/' };
const COURT = Object.fromEntries(COURTS.map((c) => [c.code, c]));
const COMM = Object.fromEntries(COMMERCIAL.flatMap((x) => x.courts.map((c) => [c, x.code])));
const APP = Object.fromEntries(APPEAL.flatMap((x) => x.courts.map((c) => [c, x.code])));
const TS = TRIBUNALS.map(([court, fr, ar, state, under], i) => ({ i, court, fr, ar, state, under }));
const ORANS = Object.keys(ORAN).map(Number);
const ORAN_AR = [['الأمير', 'سيدي البشير', 'النصر', 'سيدي الهواري', 'محي الدين', 'الخالدية'], ['العثمانية', 'بوعمامة', 'المقري', 'البدر', 'ابن سينا', 'الحمري', 'المقراني'], ['فلاوسن', 'الصديقية', 'المنزه', 'العقيد لطفي', 'حمو بوتليليس']];
const CS = COMMUNES.map(([w, fr, ar, trib, admin, spelling], i) => { const oran = w === '31' && fr === 'Oran'; const court = TS[trib].court; return { i, w, fr, ar, tribs: oran ? ORANS : [trib], court, admin: admin || court, spelling: spelling || '', oran }; });
const OF = TS.map((t) => CS.filter((c) => c.tribs.includes(t.i)));
const BY = Object.fromEntries(COURTS.map((c) => [c.code, TS.filter((t) => t.court === c.code)]));
const NB = Object.fromEntries(COURTS.map((c) => [c.code, CS.filter((x) => x.court === c.code).length]));
const GROUPS = [[1, 16], [17, 32], [33, 48], [49, 58]].map(([a, b]) => COURTS.filter((c) => +c.code >= a && +c.code <= b));
// communes whose administrative court sits elsewhere than their court
const ODD = CS.filter((c) => c.admin !== c.court);
const ODD_GROUPS = [...new Set(ODD.map((c) => `${c.court}>${c.admin}`))].map((k) => { const [a, b] = k.split('>'); return [a, b, ODD.filter((c) => c.court === a && c.admin === b)]; });
// communes of the wilayas of Tiaret and Ksar Chellala that the decree gives to the court of Tissemsilt
const TIS = CS.filter((c) => c.court === '38' && c.w !== '38');
const NEW = CS.filter((c) => +c.w > 58);
const NONAME = TS.filter((t) => !t.state);
const ANNEX = TS.filter((t) => t.state === 'S');
const MOVED = TS.filter((t) => t.under);
const norm = (s) => s.normalize('NFD').replace(/[\u0300-\u036f\u064B-\u065F]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/œ/g, 'oe').replace(/ı/g, 'i').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const EN = { '16': 'algiers', '43': 'mila', '11': 'tamanrasset' };
const bare = (s) => s.replace(/\(.*?\)/g, ' ');
const inside = (s) => [...s.matchAll(/\((.*?)\)/g)].map((m) => m[1]);
const KC = CS.map((c) => [...new Set([c.fr, c.ar, ...c.spelling.split(' / ').flatMap((x) => [x, bare(x), ...inside(x)])].filter(Boolean).map(norm))]);
const KT = TS.map((t) => [norm(t.fr), norm(t.ar)]);
const KJ = COURTS.map((c) => [c.code, `${+c.code}`, norm(c.fr), norm(c.ar), norm(WILAYAS[c.code].fr), EN[c.code] || ''].concat(c.code === '16' ? ['ruisseau', norm('رويسو'), norm('الجزائر العاصمة')] : []).filter(Boolean));
// words people type around the place: "tribunal compétent pour la commune de Rouiba", "مجلس قضاء سطيف"
const SKIP = new Set("tribunal tribunaux cour cours justice juridiction competent competente competence commune wilaya ville administratif administrative appel commerce commercial commerciale specialise specialisee adresse telephone numero algerie algeria d de du des l la le les a au aux pour quel quelle mon en the of in for court courts commercial specialised municipality my phone address which محكمه المحكمه محاكم المحاكم مجلس المجلس قضاء القضاء القضايي بلديه بلديه ولايه الولايه الاداريه اداريه التجاريه تجاريه المتخصصه متخصصه للاستيناف الاستيناف عنوان رقم هاتف في الاختصاص الاقليمي المختصه ما هي".split(' ').map(norm));
// small words and spaces do not count, on either side: « sidi mhamed » is « Sidi M’Hamed »
const tight = (s) => { const w = s.split(' '); const k = w.filter((x) => !SKIP.has(x)); return (k.length ? k : w).join(''); };
const [XC, XT, XJ] = [KC, KT, KJ].map((list) => list.map((keys) => new Set(keys.map(tight))));
const wantsCourt = (w) => w.some((x) => ['cour', 'court', norm('مجلس'), norm('المجلس')].includes(x));
const search = (raw) => {
  const q = norm(raw); if (!q) return null; const words = q.split(' ');
  const exact = (keys, list, x) => list.filter((_, i) => keys[i].has(x));
  const kept = words.filter((w) => !SKIP.has(w)); if (!kept.length) return null;
  // بالرويبة, لولاية سطيف: try the word without its prefix
  const bared = kept.map((w, i) => (i === 0 && /^[بل]/.test(w) && w.length > 3 ? w.slice(1) : w));
  let found = { communes: [], tribunals: [], courts: [] };
  for (const x of [kept.join(''), bared.join('')]) { found = { communes: exact(XC, CS, x), tribunals: exact(XT, TS, x), courts: exact(XJ, COURTS, x) }; if (found.communes.length + found.tribunals.length + found.courts.length) break; }
  if (!(found.communes.length + found.tribunals.length + found.courts.length)) {
    const k = kept.join(' '); if (k.length < 2) return found;
    const near = (x) => CS.filter((_, i) => KC[i].some((y) => ` ${y}`.includes(` ${x}`)));
    let c = near(k); if (!c.length) c = near(bared.join(' '));
    found.communes = c;
  }
  return { ...found, courtFirst: wantsCourt(words) || /^\d+$/.test(q) };
};
const JS = `async function courtsOf(name, wilaya) {
  const url = 'https://symloop.com/data/tribunaux-algerie.json';
  const data = await (await fetch(url)).json();
  // 1,541 communes, and the same name can exist in several wilayas
  const commune = data.communes.find(c => c.name_fr === name && c.wilaya === wilaya);
  if (!commune) return null;
  const court = data.courts.find(c => c.code === commune.court);
  return {
    court: court.name_fr,
    tribunals: commune.tribunal_ids.map(id => data.tribunals[id]),
    administrative: data.courts.find(c => c.code === commune.administrative_court).name_fr,
    commercial: data.courts.find(c => c.code === court.commercial_court).name_fr,
  };
}
const result = await courtsOf('Rouiba', '16');
// result.court: 'Alger', result.administrative: 'Boumerdès'`;
const DATE = { fr: '1er janvier 2027', en: '1 January 2027', ar: '1 جانفي 2027' };

// « Cour d’Alger », « Cour de Sétif »
const de = (x) => (/^[AEIOUÉÈÎ]/.test(x) ? `d’${x}` : `de ${x}`);

const T = {

  fr: {
    seoTitle: 'Tribunaux en Algérie : tribunal et cour de chaque commune',
    seoDescription: 'Tribunaux en Algérie : tapez votre commune et voyez son tribunal, sa cour, son tribunal administratif et son tribunal de commerce. Adresses des cours, Excel, JSON.',
    keywords: 'tribunal algérie, tribunaux algérie, cour d’alger, tribunal commercial spécialisé, tribunal administratif algérie, compétence territoriale des tribunaux, tribunal oran, tribunal bir mourad rais, المحاكم في الجزائر, مجلس قضاء الجزائر, الاختصاص الإقليمي للمحاكم',
    title: 'Tribunaux en Algérie : le tribunal et la cour de chaque commune',
    lead: 'En Algérie, chaque commune dépend d’un tribunal, d’une cour, d’un tribunal administratif et d’un tribunal de commerce spécialisé. Tapez votre commune : vous obtenez les quatre, tels que les décrets les fixent, avec l’adresse de la cour.',
    verified: 'Vérifié le', by: 'Page publiée par Symloop, société privée', nb: '1 541 communes, 276 tribunaux, 58 cours',
    search: 'Commune, tribunal ou cour', try: ['Rouiba', 'Sétif', 'Cour d’Alger', 'Oran'],
    local: 'La recherche se fait dans votre navigateur. Rien n’est envoyé.',
    all: 'Toutes les cours, par code de wilaya. Ouvrez-en une, ou cherchez votre commune ci-dessus.', none: (x) => `Rien trouvé pour « ${x} ». Essayez le nom de la commune, en français ou en arabe.`,
    hits: (c, t, j) => [c && (c === 1 ? '1 commune' : `${c} communes`), t && (t === 1 ? '1 tribunal' : `${t} tribunaux`), j && (j === 1 ? '1 cour' : `${j} cours`)].filter(Boolean).join(', ') + ' dans la liste.', more: (n) => `Les ${n} premières communes sont affichées. Ajoutez une lettre pour préciser.`,
    trib: 'Tribunal', court: 'Cour', admin: 'Tribunal administratif', app: 'Appel administratif', com: 'Tribunal de commerce', commune: 'Communes', kindT: (x) => `Tribunal ${de(x)}`, kindC: (x) => `Cour ${de(x)}`, wil: 'wilaya',
    spelling: 'Le décret écrit', state: { T: 'Nommé sur la page du ministère.', S: 'Section ou annexe sur la page du ministère.', '': 'Pas nommé sur la page du ministère : demandez à la cour s’il est ouvert.' }, under: (x) => `La page du ministère le range encore sous la cour ${de(x)}.`, adminNo: 'pas nommé sur la page du ministère',
    oran: 'La commune d’Oran est partagée entre trois tribunaux, selon la délégation urbaine.', deleg: 'Délégations',
    notes: {
      zer: 'Le décret laisse cette commune au tribunal de Chéraga jusqu’à l’ouverture des tribunaux de Zéralda et de Draria.',
      che: 'Le décret laisse le tribunal de Chéraga sous la cour de Tipaza jusqu’à son rattachement à celle d’Alger. Le site de la cour d’Alger le compte déjà parmi les siens.',
      ora: 'Dans le ressort de la cour d’Oran, le décret garde l’ancien découpage jusqu’à ce que les conditions du nouveau soient réunies.',
      bir: 'Le ministre de la Justice a inauguré le nouveau siège de ce tribunal en septembre 2026, selon Algérie Eco.',
      ali: 'Ce tribunal couvre aussi la nouvelle ville Ali Mendjeli.',
    },
    group: ['Cours 01 à 16, d’Adrar à Alger', 'Cours 17 à 32, de Djelfa à El Bayadh', 'Cours 33 à 48, d’Illizi à Relizane', 'Cours 49 à 58, de Timimoun à El Meniaâ'], count: (t, c) => `${t} ${t === 1 ? 'tribunal' : 'tribunaux'}, ${c} communes`,
    address: 'Adresse', fax: 'Fax', site: 'Site de la cour', noAddress: 'La page de contact de la cour ne donne pas de rue.', noPhone: 'La page de contact de la cour n’affiche pas de téléphone.', ghPhone: 'Nous laissons de côté le téléphone affiché : son indicatif n’est pas celui de Ghardaïa.', noSite: 'Nous n’avons pas trouvé de site pour cette cour. La page du ministère range encore ses tribunaux sous une autre cour.',
    download: 'Télécharger la liste', free: 'Une ligne par commune, avec son tribunal, sa cour, son tribunal administratif et son tribunal de commerce, en français et en arabe. Une deuxième feuille donne les tribunaux, une troisième les cours et leurs contacts. Libre de réutilisation, avec un lien vers cette page.',
    hKinds: 'Quels tribunaux existent, et qui dessine leur carte ?', kindsH: ['Juridiction', 'Nombre', 'Son territoire', 'Texte'], kinds: [
      ['Tribunal', '276', 'une liste de communes', ['décret 24-77 du 8 février 2024', U.trib]], ['Cour', '58', 'les tribunaux qui en relèvent', ['décret 24-77 du 8 février 2024', U.trib]], ['Tribunal administratif', '58', 'une liste de communes', ['décret 22-435 du 11 décembre 2022', U.adm]], ['Tribunal administratif d’appel', '6', 'des tribunaux administratifs', ['décret 26-371 du 16 novembre 2026', U.nov]], ['Tribunal de commerce spécialisé', '25', 'le ressort d’une ou de plusieurs cours', ['décret 26-133 du 30 mars 2026', U.com]], ['Pôle judiciaire pénal spécialisé', '10', 'le ressort de plusieurs cours', ['décret 26-370 du 16 novembre 2026', U.nov]]],
    kindsP: 'Ce sont les nombres fixés par les textes. Ils ne disent pas combien de ces tribunaux sont ouverts aujourd’hui.',
    hOdd: 'Quand le tribunal administratif est dans une autre wilaya', pOdd: (n) => `Pour ${n} communes, le tribunal administratif fixé par le décret n’est pas dans la même wilaya que la cour. Un habitant de Rouiba dépend de la cour d’Alger, et du tribunal administratif de Boumerdès.`, oddTo: (a, b) => `Cour ${de(a)}, tribunal administratif ${de(b)}`,
    pTis: (n) => `Autre surprise : ${n} communes des wilayas de Tiaret et de Ksar Chellala dépendent de la cour de Tissemsilt :`,
    hOpen: 'Un tribunal peut être dans le décret sans être ouvert', open: (no, an, mv) => [
      [`Le décret 24-77 dit que les nouveaux tribunaux ouvrent peu à peu, quand tout est prêt. Le 1er janvier 2027, `, ['la page Juridictions du ministère de la Justice', U.min], ` ne nommait pas ${no} des 276 tribunaux du décret. Elle en présentait ${an} autres comme une section ou une annexe.`],
      [`Elle ne montre aussi que 48 cours sur 58. ${mv} tribunaux y sont rangés sous une autre cour que celle du décret : Touggourt sous Ouargla, Timimoun sous Adrar, Chéraga sous Tipaza.`],
      ['Cette page n’est pas datée, et elle peut être en retard. Elle ne nomme pas Bir El Djir, dont ', ['le nouveau siège a été inauguré en septembre 2026', U.oran], '. Avant de vous déplacer, demandez à la cour.'],
    ],
    hCom: 'Les 25 tribunaux de commerce spécialisés', pCom: ['Ils étaient douze. ', ['Le ministère de la Justice', U.inst], ' annonce l’installation des treize autres le 24 septembre 2026, dans les sièges des cours. Une affaire commencée avant le nouveau décret reste là où elle était.'], comH: ['Tribunal de commerce', 'Cours couvertes', 'Depuis'],
    hApp: 'Les 6 tribunaux administratifs d’appel', pApp: ['La carte a changé en novembre 2026 : ', ['le décret 26-371', U.nov], ' retire Bordj Badji Mokhtar à Béchar et le donne à Tamanrasset.'], appH: ['Siège', 'Tribunaux administratifs couverts'], appNo: (l) => `La page du ministère ne nomme pas ${l.length} des 58 tribunaux administratifs : ${l.join(', ')}. Le décret de 2022 dit que les anciens gardent ces territoires jusqu’à l’ouverture des nouveaux. Pour Bordj Badji Mokhtar, c’est Tamanrasset, et non plus Adrar.`,
    hNew: 'Et les 11 wilayas créées en 2026 ?', pNew: (n) => `Les décrets que nous avons lus ne leur donnent ni cour, ni tribunal administratif. Leurs ${n} communes restent rattachées aux cours déjà en place. Aflou dépend de Laghouat, Bou Saâda de M’Sila, Barika de Batna.`,
    hDev: 'Mettre cette carte judiciaire dans un logiciel', pDev: 'Un logiciel d’avocat, de recouvrement ou de contrats doit proposer la bonne juridiction sans la deviner. Voici ce que nous prévoyons quand nous construisons ce genre d’outil.',
    dev: [
      ['Partir de la commune, pas de la wilaya', 'La wilaya d’Alger a douze tribunaux. Seule la commune permet de choisir, et à Oran il faut même la délégation urbaine.'],
      ['Quatre champs, pas un seul', 'Tribunal, cour, tribunal administratif et commerce suivent quatre cartes. Un seul champ « tribunal » donnera une erreur à Chéraga.'],
      ['Une date de début et de fin', 'La carte a changé en 2022, 2024 et 2026. Un dossier ouvert avant garde parfois son ancien tribunal. Il faut pouvoir relire la règle du jour où il est né.'],
      ['« Prévu » et « ouvert » séparés', 'Le décret et la réalité n’avancent pas au même rythme. Deux champs évitent d’envoyer un client devant une porte fermée.'],
      ['Code et nom de commune ensemble', 'Le même nom existe dans plusieurs wilayas : il y a un Sidi M’Hamed à Alger et un autre à Bou Saâda. Sans le code, le logiciel choisit au hasard.'],
      ['Accepter plusieurs écritures', 'Le décret écrit Tamenghasset, la page du ministère Tamanrasset. Une recherche utile accepte les deux, et l’arabe.'],
      ['Le logiciel propose, un humain valide', 'La commune ne suffit pas : la matière, le contrat ou la loi peuvent désigner un autre tribunal. Le professionnel garde le dernier mot.'],
      ['Le dossier suit la juridiction', ['Audiences, échéances et pièces se rangent par juridiction. Nous montrons ', ['comment est construit un logiciel d’avocat', LAV], '.']],
    ],
    js: 'Trouver les tribunaux d’une commune en JavaScript', jsP: 'La fonction lit notre fichier JSON. Elle demande le nom et le code de wilaya, et renvoie les quatre juridictions.',
    pub: ['Vous comparez des outils pour un cabinet ? Voyez ', ['les logiciels pour avocats et notaires en Algérie', AVO], '. Vous suivez des contrats ? Lisez ', ['ce qu’un logiciel de gestion des contrats doit faire', LCO], '.'],
    sym: 'Symloop construit des logiciels sur mesure, des applications iOS et Android, des plateformes web et des systèmes d’IA, depuis Alger et Sétif, avec plus de 100 projets livrés. Un assistant IA peut fonctionner sur vos serveurs ou en Europe. Vous validez un périmètre écrit avant le départ, vous voyez une démonstration toutes les deux semaines, et le code comme les comptes sont à votre nom.', cta: 'Parler de votre projet',
    faqT: 'Questions fréquentes',
    faq: (n) => [
      ['Combien y a-t-il de tribunaux en Algérie ?', `Le décret 24-77 de 2024 fixe 276 tribunaux, répartis entre 58 cours. Ils ne sont pas tous ouverts. La page du ministère de la Justice ne nommait pas ${n.no} d’entre eux le 1er janvier 2027.`],
      ['Comment savoir de quel tribunal dépend ma commune ?', 'Tapez le nom de la commune en haut de cette page. La réponse vient de l’annexe du décret 24-77, qui range les 1 541 communes par tribunal. Pour une affaire précise, demandez au tribunal ou à un avocat.'],
      ['Où se trouve la cour d’Alger ?', 'Son site donne l’adresse rue Fernand Hanafi, à Alger, et le téléphone +213 23 71 62 38. Le décret place 12 tribunaux sous cette cour, dont Sidi M’Hamed, Bab El Oued, Hussein Dey, El Harrach et Bir Mourad Raïs.'],
      ['Quels sont les tribunaux d’Oran ?', 'Pour la ville, le décret en prévoit trois : Oran, El Othmania et Fellaoucen, selon la délégation urbaine. La cour en a neuf au total, avec Arzew, Es Senia, Aïn Turk, Oued Tlélat, Gdyel et Bir El Djir.'],
      ['Combien de tribunaux de commerce spécialisés y a-t-il en Algérie ?', 'Vingt-cinq, depuis le décret 26-133 du 30 mars 2026. Le ministère annonce l’installation des treize nouveaux le 24 septembre 2026. Chacun couvre une ou plusieurs cours.'],
      ['Quel est le tribunal administratif de Chéraga ou de Rouiba ?', 'Selon le décret 22-435, Chéraga dépend du tribunal administratif de Tipaza, et Rouiba de celui de Boumerdès. Pour les autres affaires, le décret 24-77 place les deux communes sous la cour d’Alger.'],
      ['Les 11 nouvelles wilayas ont-elles une cour ?', 'Pas dans les décrets publiés que nous avons lus. Leurs communes restent rattachées aux cours existantes.'],
      ['Existe-t-il un fichier Excel des tribunaux par commune ?', 'Oui, sur cette page, avec une ligne par commune. Les mêmes données existent en CSV et en JSON.'],
    ],
    method: 'Méthode', methodP: [
      ['Nous avons lu les annexes des décrets dans le Journal officiel, en français et en arabe, puis comparé les deux versions commune par commune. Le total tombe juste : 1 541 communes, chacune placée une seule fois.'],
      ['Nous avons aussi parcouru les sommaires de 255 numéros du Journal officiel, de février 2024 à fin décembre 2026. Le numéro 90 de 2026 n’était pas en ligne. Aucun sommaire n’annonce de modification du décret 24-77.'],
      ['Les noms des communes sont ceux de ', ['notre liste des 1 541 communes', COM], '. Quand le décret écrit autrement, nous le disons. Pour quelques noms anciens, comme Damiat ou Mezerana, le lien avec la commune vient d’une comparaison des deux listes, pas d’un texte.'],
      ['Les contacts viennent du site de chaque cour. Les adresses y sont en arabe ; la traduction française est de nous.'],
    ],
    limits: 'Limites', limitsP: [['Cette page n’est pas un document officiel et ne donne aucun conseil juridique. Le tribunal compétent dépend aussi de la matière et des règles de procédure.'], ['Nous n’avons appelé aucun tribunal. Nous ne donnons ni nom de magistrat, ni horaires, ni frais.'], ['La Cour suprême, le Conseil d’État, le Tribunal des conflits et les tribunaux militaires ne sont pas dans cette liste.']],
    fix: 'Signaler une erreur', fixP: 'Un tribunal a ouvert, une adresse a changé ? Écrivez-nous avec le lien de la page officielle.',
    related: [['Logiciels pour avocats et notaires', AVO], ['Liste des 1 541 communes', COM], ['Codes des 69 wilayas', WIL], ['Services publics en ligne', PUB], ['Chambres de commerce', CCI], ['Logiciels sur mesure : ce que Symloop construit', '/services/software-engineering/'], ['Toutes nos listes vérifiées', '/tech-algerie/']], home: 'Accueil',
  },

  en: {
    seoTitle: 'Courts in Algeria: the court for each of the 1,541 communes',
    seoDescription: 'Courts in Algeria: type your commune to see its tribunal, court of appeal, administrative court and commercial court. Court addresses, Excel, CSV and JSON.',
    keywords: 'courts in algeria, algeria court list, court of algiers, algeria commercial courts, algeria administrative courts, territorial jurisdiction algeria, tribunal algérie, المحاكم في الجزائر',
    title: 'Courts in Algeria: the tribunal and court for every commune',
    lead: 'In Algeria, every commune belongs to a tribunal, a court of appeal, an administrative court and a specialised commercial court. Type your commune to see all four, as the decrees set them, with the address of the court.',
    verified: 'Verified on', by: 'Page published by Symloop, a private company', nb: '1,541 communes, 276 tribunals, 58 courts',
    search: 'Commune, tribunal or court', try: ['Rouiba', 'Sétif', 'Court of Algiers', 'Oran'],
    local: 'The search runs in your browser. Nothing is sent.',
    all: 'All courts, by wilaya code. Open one, or search for your commune above.', none: (x) => `Nothing found for “${x}”. Try the name of the commune, in French or Arabic.`,
    hits: (c, t, j) => [c && (c === 1 ? '1 commune' : `${c} communes`), t && (t === 1 ? '1 tribunal' : `${t} tribunals`), j && (j === 1 ? '1 court' : `${j} courts`)].filter(Boolean).join(', ') + ' in the list.', more: (n) => `The first ${n} communes are shown. Add a letter to narrow it down.`,
    trib: 'Tribunal', court: 'Court of appeal', admin: 'Administrative court', app: 'Administrative appeal', com: 'Commercial court', commune: 'Communes', kindT: (x) => `Tribunal of ${x}`, kindC: (x) => `Court of ${x}`, wil: 'wilaya',
    spelling: 'The decree writes', state: { T: 'Named on the ministry’s page.', S: 'A section or annex on the ministry’s page.', '': 'Not named on the ministry’s page: ask the court whether it is open.' }, under: (x) => `The ministry’s page still shows it under the court of ${x}.`, adminNo: 'not named on the ministry’s page',
    oran: 'The commune of Oran is shared between three tribunals, by urban district.', deleg: 'Urban districts',
    notes: {
      zer: 'The decree leaves this commune with the tribunal of Chéraga until the tribunals of Zéralda and Draria open.',
      che: 'The decree leaves the tribunal of Chéraga under the court of Tipaza until it is attached to Algiers. The website of the court of Algiers already counts it among its own.',
      ora: 'In the area of the court of Oran, the decree keeps the former map until the conditions for the new one are met.',
      bir: 'The Minister of Justice opened the new building of this tribunal in September 2026, according to Algérie Eco.',
      ali: 'This tribunal also covers the new town of Ali Mendjeli.',
    },
    group: ['Courts 01 to 16, Adrar to Algiers', 'Courts 17 to 32, Djelfa to El Bayadh', 'Courts 33 to 48, Illizi to Relizane', 'Courts 49 to 58, Timimoun to El Meniaâ'], count: (t, c) => `${t} ${t === 1 ? 'tribunal' : 'tribunals'}, ${c} communes`,
    address: 'Address', fax: 'Fax', site: 'Court website', noAddress: 'The court’s contact page gives no street.', noPhone: 'The court’s contact page shows no phone number.', ghPhone: 'We leave out the phone number shown: its area code is not the one for Ghardaïa.', noSite: 'We found no website for this court. The ministry’s page still shows its tribunals under another court.',
    download: 'Download the list', free: 'One row per commune, with its tribunal, court, administrative court and commercial court, in French and Arabic. A second sheet lists the tribunals, a third the courts and their contact details. Free to reuse, with a link to this page.',
    hKinds: 'Which courts exist, and who draws their map?', kindsH: ['Court', 'Number', 'Its area', 'Text'], kinds: [
      ['Tribunal', '276', 'a list of communes', ['decree 24-77 of 8 February 2024', U.trib]], ['Court of appeal', '58', 'the tribunals attached to it', ['decree 24-77 of 8 February 2024', U.trib]], ['Administrative court', '58', 'a list of communes', ['decree 22-435 of 11 December 2022', U.adm]], ['Administrative court of appeal', '6', 'several administrative courts', ['decree 26-371 of 16 November 2026', U.nov]], ['Specialised commercial court', '25', 'the area of one or more courts of appeal', ['decree 26-133 of 30 March 2026', U.com]], ['Specialised criminal hub', '10', 'the area of several courts of appeal', ['decree 26-370 of 16 November 2026', U.nov]]],
    kindsP: 'These are the numbers set by the texts. They do not say how many of these courts are open today.',
    hOdd: 'When the administrative court is in another wilaya', pOdd: (n) => `For ${n} communes, the administrative court set by the decree is not in the same wilaya as the court of appeal. Someone living in Rouiba belongs to the court of Algiers, and to the administrative court of Boumerdès.`, oddTo: (a, b) => `Court of ${a}, administrative court of ${b}`,
    pTis: (n) => `Another surprise: ${n} communes in the wilayas of Tiaret and Ksar Chellala belong to the court of Tissemsilt:`,
    hOpen: 'A tribunal can be in the decree without being open', open: (no, an, mv) => [
      ['Decree 24-77 says the new tribunals open gradually, once everything is ready. On 1 January 2027, ', ['the Ministry of Justice’s list of courts', U.min], ` did not name ${no} of the 276 tribunals in the decree. It showed ${an} others as a section or an annex.`],
      [`It also shows only 48 courts of appeal out of 58. ${mv} tribunals appear there under a different court from the one in the decree: Touggourt under Ouargla, Timimoun under Adrar, Chéraga under Tipaza.`],
      ['That page has no date, and it can lag behind. It does not name Bir El Djir, whose ', ['new building was opened in September 2026', U.oran], '. Ask the court before you travel.'],
    ],
    hCom: 'The 25 specialised commercial courts', pCom: ['There used to be twelve. ', ['The Ministry of Justice', U.inst], ' announced that the other thirteen were set up on 24 September 2026, inside the courts of appeal. A case that started before the new decree stays where it was.'], comH: ['Commercial court', 'Courts of appeal covered', 'Since'],
    hApp: 'The 6 administrative courts of appeal', pApp: ['The map changed in November 2026: ', ['decree 26-371', U.nov], ' takes Bordj Badji Mokhtar away from Béchar and gives it to Tamanrasset.'], appH: ['Seat', 'Administrative courts covered'], appNo: (l) => `The ministry’s page does not name ${l.length} of the 58 administrative courts: ${l.join(', ')}. The 2022 decree says the earlier courts keep these areas until the new ones open. For Bordj Badji Mokhtar, that is now Tamanrasset and no longer Adrar.`,
    hNew: 'What about the 11 wilayas created in 2026?', pNew: (n) => `The decrees we read give them neither a court of appeal nor an administrative court. Their ${n} communes stay with the courts already in place. Aflou belongs to Laghouat, Bou Saâda to M’Sila, Barika to Batna.`,
    hDev: 'Putting this court map into software', pDev: 'Software for lawyers, debt collection or contracts has to suggest the right court without guessing. Here is what we plan for when we build this kind of tool.',
    dev: [
      ['Start from the commune, not the wilaya', 'The wilaya of Algiers has twelve tribunals. Only the commune lets you choose, and in Oran you even need the urban district.'],
      ['Four fields, not one', 'Tribunal, court of appeal, administrative court and commercial court follow four maps. A single “court” field will be wrong in Chéraga.'],
      ['A start date and an end date', 'The map changed in 2022, 2024 and 2026. A case opened earlier sometimes keeps its former court. You must be able to read the rule of the day it began.'],
      ['Keep “planned” and “open” apart', 'The decree and reality do not move at the same pace. Two fields avoid sending a client to a closed door.'],
      ['Commune name and code together', 'The same name exists in several wilayas: there is one Sidi M’Hamed in Algiers and another in Bou Saâda. Without the code, the software picks at random.'],
      ['Accept several spellings', 'The decree writes Tamenghasset, the ministry’s page Tamanrasset. A useful search accepts both, and Arabic.'],
      ['The software suggests, a person decides', 'The commune is not enough: the subject, the contract or the law can point to another court. The professional keeps the last word.'],
      ['The file follows the court', ['Hearings, deadlines and documents are organised by court. We show ', ['how software for lawyers is built', LAV], '.']],
    ],
    js: 'Finding the courts of a commune in JavaScript', jsP: 'The function reads our JSON file. It takes the name and the wilaya code, and returns the four courts.',
    pub: ['Comparing tools for a law firm? See ', ['software for lawyers and notaries in Algeria', AVO], '. Tracking contracts? Read ', ['what contract management software should do', LCO], '.'],
    sym: 'Symloop builds custom software, iOS and Android apps, web platforms and AI systems, from Algiers and Sétif, with more than 100 projects delivered. An AI assistant can run on your own servers or in Europe. You approve a written scope before we start, you see a demo every two weeks, and the code and accounts are in your name.', cta: 'Talk about your project',
    faqT: 'Frequently asked questions',
    faq: (n) => [
      ['How many courts are there in Algeria?', `Decree 24-77 of 2024 sets 276 tribunals under 58 courts of appeal. They are not all open. The Ministry of Justice’s page did not name ${n.no} of them on 1 January 2027.`],
      ['How do I find the tribunal for my commune?', 'Type the name of the commune at the top of this page. The answer comes from the annex of decree 24-77, which sorts the 1,541 communes by tribunal. For a specific case, ask the tribunal or a lawyer.'],
      ['Where is the court of Algiers?', 'Its website gives the address as rue Fernand Hanafi, Algiers, and the phone number +213 23 71 62 38. The decree places 12 tribunals under this court, including Sidi M’Hamed, Bab El Oued, Hussein Dey, El Harrach and Bir Mourad Raïs.'],
      ['Which tribunals serve Oran?', 'For the city, the decree sets three: Oran, El Othmania and Fellaoucen, by urban district. The court has nine in total, with Arzew, Es Senia, Aïn Turk, Oued Tlélat, Gdyel and Bir El Djir.'],
      ['How many specialised commercial courts are there in Algeria?', 'Twenty-five, since decree 26-133 of 30 March 2026. The ministry announced that the thirteen new ones were set up on 24 September 2026. Each covers one or more courts of appeal.'],
      ['Which administrative court covers Chéraga or Rouiba?', 'Under decree 22-435, Chéraga belongs to the administrative court of Tipaza, and Rouiba to that of Boumerdès. For other cases, decree 24-77 places both communes under the court of Algiers.'],
      ['Do the 11 new wilayas have a court of appeal?', 'Not in the published decrees we read. Their communes stay with the existing courts.'],
      ['Is there an Excel file of courts by commune?', 'Yes, on this page, with one row per commune. The same data is available in CSV and JSON.'],
    ],
    method: 'Method', methodP: [
      ['We read the annexes of the decrees in the official journal, in French and in Arabic, then compared the two versions commune by commune. The total adds up: 1,541 communes, each placed once.'],
      ['We also went through the tables of contents of 255 issues of the official journal, from February 2024 to the end of December 2026. Issue 90 of 2026 was not online. None of them announces a change to decree 24-77.'],
      ['Commune names are those of ', ['our list of the 1,541 communes', COM], '. Where the decree writes them differently, we say so. For a few old names, such as Damiat or Mezerana, the link with the commune comes from comparing the two lists, not from a text.'],
      ['Contact details come from each court’s own website. The addresses there are in Arabic; the translation is ours.'],
    ],
    limits: 'Limits', limitsP: [['This page is not an official document and gives no legal advice. The competent court also depends on the subject and on the rules of procedure.'], ['We did not call any court. We give no names of judges, opening hours or fees.'], ['The Supreme Court, the Council of State, the Court of Conflicts and the military courts are not in this list.']],
    fix: 'Report an error', fixP: 'Has a tribunal opened, or an address changed? Write to us with the link to the official page.',
    related: [['Software for lawyers and notaries', AVO], ['List of the 1,541 communes', COM], ['Codes of the 69 wilayas', WIL], ['Public services online', PUB], ['Chambers of commerce', CCI], ['Custom software: what Symloop builds', '/services/software-engineering/'], ['All our verified lists', '/tech-algerie/']], home: 'Home',
  },

  ar: {
    seoTitle: 'المحاكم في الجزائر: المحكمة والمجلس القضائي لكل بلدية',
    seoDescription: 'المحاكم في الجزائر: اكتب اسم بلديتك لتعرف محكمتها ومجلسها القضائي ومحكمتها الإدارية ومحكمتها التجارية. عناوين المجالس القضائية وملفات Excel وJSON.',
    keywords: 'المحاكم في الجزائر, الاختصاص الإقليمي للمحاكم, مجلس قضاء الجزائر, مجلس قضاء سطيف, مجلس قضاء وهران, المحكمة الإدارية, المحكمة التجارية المتخصصة, محكمة سيدي امحمد, tribunal algérie, cour d’alger',
    title: 'المحاكم في الجزائر: المحكمة والمجلس القضائي لكل بلدية',
    lead: 'في الجزائر، تتبع كل بلدية محكمة ومجلساً قضائياً ومحكمة إدارية ومحكمة تجارية متخصصة. اكتب اسم بلديتك لتظهر لك الجهات الأربع كما حددتها المراسيم، مع عنوان المجلس القضائي.',
    verified: 'تم التحقق في', by: 'صفحة تنشرها Symloop، وهي شركة خاصة', nb: '1541 بلدية و276 محكمة و58 مجلساً قضائياً',
    search: 'البلدية أو المحكمة أو المجلس القضائي', try: ['الرويبة', 'سطيف', 'مجلس قضاء الجزائر', 'وهران'],
    local: 'يجري البحث داخل متصفحك، ولا يُرسل أي شيء.',
    all: 'كل المجالس القضائية حسب رمز الولاية. افتح أحدها، أو ابحث عن بلديتك أعلاه.', none: (x) => `لا توجد نتيجة لـ «${x}». جرّب اسم البلدية بالعربية أو بالفرنسية.`,
    hits: (c, t, j) => `في القائمة: ${[c && `البلديات ${c}`, t && `المحاكم ${t}`, j && `المجالس القضائية ${j}`].filter(Boolean).join('، ')}.`, more: (n) => `تظهر أول ${n} بلدية. أضف حرفاً لتضييق البحث.`,
    trib: 'المحكمة', court: 'المجلس القضائي', admin: 'المحكمة الإدارية', app: 'الاستئناف الإداري', com: 'المحكمة التجارية', commune: 'البلديات', kindT: (x) => `محكمة ${x}`, kindC: (x) => `مجلس قضاء ${x}`, wil: 'ولاية',
    spelling: 'يكتبها المرسوم بالفرنسية', state: { T: 'مذكورة في صفحة الوزارة.', S: 'فرع أو ملحقة في صفحة الوزارة.', '': 'غير مذكورة في صفحة الوزارة: اسأل المجلس القضائي هل فُتحت.' }, under: (x) => `ما زالت صفحة الوزارة تضعها تحت مجلس قضاء ${x}.`, adminNo: 'غير مذكورة في صفحة الوزارة',
    oran: 'تتقاسم بلديةَ وهران ثلاثُ محاكم، حسب المندوبية البلدية.', deleg: 'المندوبيات',
    notes: {
      zer: 'يُبقي المرسوم هذه البلدية تابعة لمحكمة الشراقة إلى حين فتح محكمتي زرالدة والدرارية.',
      che: 'يُبقي المرسوم محكمة الشراقة تابعة لمجلس قضاء تيبازة إلى حين إلحاقها بمجلس قضاء الجزائر. أما موقع مجلس قضاء الجزائر فيعدّها منذ الآن من محاكمه.',
      ora: 'في دائرة مجلس قضاء وهران، يُبقي المرسوم على التقسيم السابق إلى أن تتوفر شروط التقسيم الجديد.',
      bir: 'دشّن وزير العدل المقر الجديد لهذه المحكمة في سبتمبر 2026، حسب موقع Algérie Eco.',
      ali: 'تشمل هذه المحكمة أيضاً المدينة الجديدة علي منجلي.',
    },
    group: ['المجالس من 01 إلى 16، من أدرار إلى الجزائر', 'المجالس من 17 إلى 32، من الجلفة إلى البيض', 'المجالس من 33 إلى 48، من إيليزي إلى غليزان', 'المجالس من 49 إلى 58، من تيميمون إلى المنيعة'], count: (t, c) => `المحاكم: ${t}، البلديات: ${c}`,
    address: 'العنوان', fax: 'الفاكس', site: 'موقع المجلس القضائي', noAddress: 'لا تذكر صفحة الاتصال في موقع المجلس اسم الشارع.', noPhone: 'لا تعرض صفحة الاتصال في موقع المجلس رقم هاتف.', ghPhone: 'لم ننقل رقم الهاتف المعروض لأن رمزه ليس رمز غرداية.', noSite: 'لم نجد موقعاً لهذا المجلس القضائي. وما زالت صفحة الوزارة تضع محاكمه تحت مجلس آخر.',
    download: 'تحميل القائمة', free: 'سطر لكل بلدية، فيه محكمتها ومجلسها القضائي ومحكمتها الإدارية ومحكمتها التجارية، بالعربية والفرنسية. ورقة ثانية للمحاكم، وثالثة للمجالس القضائية وعناوينها. يمكن إعادة استعمالها بحرية مع وضع رابط لهذه الصفحة.',
    hKinds: 'ما هي المحاكم الموجودة، ومن يرسم خريطتها؟', kindsH: ['الجهة القضائية', 'العدد', 'دائرة اختصاصها', 'النص'], kinds: [
      ['المحكمة', '276', 'قائمة بلديات', ['المرسوم 24-77 المؤرخ في 8 فبراير 2024', U.trib]], ['المجلس القضائي', '58', 'المحاكم التابعة له', ['المرسوم 24-77 المؤرخ في 8 فبراير 2024', U.trib]], ['المحكمة الإدارية', '58', 'قائمة بلديات', ['المرسوم 22-435 المؤرخ في 11 ديسمبر 2022', U.adm]], ['المحكمة الإدارية للاستئناف', '6', 'عدة محاكم إدارية', ['المرسوم 26-371 المؤرخ في 16 نوفمبر 2026', U.nov]], ['المحكمة التجارية المتخصصة', '25', 'دائرة مجلس قضائي أو أكثر', ['المرسوم 26-133 المؤرخ في 30 مارس 2026', U.com]], ['القطب القضائي الجزائي المتخصص', '10', 'دوائر عدة مجالس قضائية', ['المرسوم 26-370 المؤرخ في 16 نوفمبر 2026', U.nov]]],
    kindsP: 'هذه هي الأعداد التي حددتها النصوص. وهي لا تقول كم محكمة منها مفتوحة اليوم.',
    hOdd: 'عندما تكون المحكمة الإدارية في ولاية أخرى', pOdd: (n) => `عدد البلديات التي لا تقع محكمتها الإدارية، حسب المرسوم، في ولاية مجلسها القضائي نفسها: ${n}. فساكن الرويبة يتبع مجلس قضاء الجزائر، ويتبع المحكمة الإدارية لبومرداس.`, oddTo: (a, b) => `مجلس قضاء ${a}، والمحكمة الإدارية: ${b}`,
    pTis: (n) => `وهناك حالة أخرى لافتة: ${n} بلديات من ولايتي تيارت وقصر الشلالة تتبع مجلس قضاء تيسمسيلت:`,
    hOpen: 'قد تكون المحكمة في المرسوم ولم تُفتح بعد', open: (no, an, mv) => [
      ['ينص المرسوم 24-77 على أن المحاكم الجديدة تُفتح تدريجياً، عندما تتوفر كل الشروط. وفي 1 جانفي 2027، كان عدد محاكم المرسوم التي لا تذكرها ', ['صفحة الجهات القضائية في موقع وزارة العدل', U.min], `: ${no} من أصل 276. وتعرض الصفحة ${an} محكمة أخرى بصفة فرع أو ملحقة.`],
      [`ولا تعرض الصفحة إلا 48 مجلساً قضائياً من أصل 58. وعدد المحاكم التي تضعها تحت مجلس غير الذي حدده المرسوم هو ${mv}، منها توقرت تحت ورقلة، وتيميمون تحت أدرار، والشراقة تحت تيبازة.`],
      ['هذه الصفحة غير مؤرخة، وقد تتأخر عن الواقع. فهي لا تذكر محكمة بئر الجير، مع أن ', ['مقرها الجديد دُشّن في سبتمبر 2026', U.oran], '. اسأل المجلس القضائي قبل أن تتنقل.'],
    ],
    hCom: 'المحاكم التجارية المتخصصة وعددها 25', pCom: ['كان عددها اثنتي عشرة. ثم أعلنت ', ['وزارة العدل', U.inst], ' تنصيب المحاكم الثلاث عشرة الأخرى يوم 24 سبتمبر 2026، في مقرات المجالس القضائية. والقضية التي بدأت قبل المرسوم الجديد تبقى حيث كانت.'], comH: ['المحكمة التجارية', 'المجالس القضائية التابعة لها', 'منذ'],
    hApp: 'المحاكم الإدارية للاستئناف وعددها 6', pApp: ['تغيرت الخريطة في نوفمبر 2026: ينقل ', ['المرسوم 26-371', U.nov], ' برج باجي مختار من بشار إلى تامنغست.'], appH: ['المقر', 'المحاكم الإدارية التابعة لها'], appNo: (l) => `عدد المحاكم الإدارية التي لا تذكرها صفحة الوزارة هو ${l.length} من أصل 58: ${l.join('، ')}. وينص مرسوم 2022 على أن المحاكم السابقة تحتفظ بهذه الدوائر إلى حين فتح الجديدة. أما برج باجي مختار فصار يتبع تامنغست بدل أدرار.`,
    hNew: 'وماذا عن الولايات الإحدى عشرة التي أُنشئت في 2026؟', pNew: (n) => `المراسيم التي قرأناها لا تمنحها مجلساً قضائياً ولا محكمة إدارية. وبلدياتها، وعددها ${n}، تبقى تابعة للمجالس القائمة: أفلو تتبع الأغواط، وبوسعادة تتبع المسيلة، وبريكة تتبع باتنة.`,
    hDev: 'إدخال هذه الخريطة القضائية في برنامج', pDev: 'برنامج المحامي أو التحصيل أو العقود يجب أن يقترح الجهة القضائية الصحيحة دون تخمين. وهذا ما نحسب حسابه عندما نبني أداة من هذا النوع.',
    dev: [
      ['الانطلاق من البلدية لا من الولاية', 'في ولاية الجزائر اثنتا عشرة محكمة. البلدية وحدها تسمح بالاختيار، وفي وهران نحتاج حتى إلى المندوبية البلدية.'],
      ['أربع خانات لا خانة واحدة', 'المحكمة والمجلس القضائي والمحكمة الإدارية والمحكمة التجارية تتبع أربع خرائط. وخانة واحدة باسم «المحكمة» ستخطئ في الشراقة.'],
      ['تاريخ بداية وتاريخ نهاية', 'تغيرت الخريطة في 2022 و2024 و2026. والملف الذي فُتح قبل ذلك قد يبقى أمام محكمته السابقة. لذلك يجب أن نستطيع قراءة القاعدة السارية يوم فتح الملف.'],
      ['الفصل بين «مقررة» و«مفتوحة»', 'لا يسير المرسوم والواقع بالسرعة نفسها. خانتان منفصلتان تمنعان إرسال زبون إلى باب مغلق.'],
      ['اسم البلدية مع رمز الولاية', 'يتكرر الاسم الواحد في عدة ولايات: هناك سيدي امحمد في الجزائر وأخرى في بوسعادة. وبدون الرمز يختار البرنامج عشوائياً.'],
      ['قبول أكثر من كتابة', 'يكتب المرسوم بالفرنسية Tamenghasset، وتكتب صفحة الوزارة Tamanrasset. البحث المفيد يقبل الاثنتين، ويقبل العربية.'],
      ['البرنامج يقترح والإنسان يقرر', 'البلدية وحدها لا تكفي: قد يحدد موضوع القضية أو العقد أو القانون محكمة أخرى. والكلمة الأخيرة لصاحب المهنة.'],
      ['الملف مرتبط بالجهة القضائية', ['تُرتَّب الجلسات والمواعيد والوثائق حسب الجهة القضائية. ونشرح ', ['كيف يُبنى برنامج للمحامين', LAV], '.']],
    ],
    js: 'إيجاد محاكم بلدية بلغة JavaScript', jsP: 'تقرأ الدالة ملف JSON الخاص بنا. تأخذ اسم البلدية ورمز الولاية، وتعيد الجهات القضائية الأربع.',
    pub: ['هل تقارن بين أدوات لمكتب محاماة؟ اطلع على ', ['برامج المحامين والموثقين في الجزائر', AVO], '. هل تتابع عقوداً؟ اقرأ ', ['ما يجب أن يفعله برنامج تسيير العقود', LCO], '.'],
    sym: 'تبني Symloop برامج حسب الطلب وتطبيقات iOS وAndroid ومنصات ويب وأنظمة ذكاء اصطناعي، من الجزائر العاصمة وسطيف، مع أكثر من 100 مشروع مُسلَّم. ويمكن أن يعمل المساعد الذكي على خوادمك أو في أوروبا. توافق على نطاق عمل مكتوب قبل الانطلاق، وترى عرضاً كل أسبوعين، ويكون الكود والحسابات باسمك.', cta: 'لنتحدث عن مشروعك',
    faqT: 'أسئلة شائعة',
    faq: (n) => [
      ['كم عدد المحاكم في الجزائر؟', `يحدد المرسوم 24-77 لسنة 2024 عددها بـ 276 محكمة، موزعة على 58 مجلساً قضائياً. وليست كلها مفتوحة. ففي 1 جانفي 2027 كان عدد المحاكم التي لا تذكرها صفحة وزارة العدل ${n.no}.`],
      ['كيف أعرف المحكمة التي تتبعها بلديتي؟', 'اكتب اسم البلدية في أعلى هذه الصفحة. يأتي الجواب من ملحق المرسوم 24-77 الذي يوزع 1541 بلدية على المحاكم. وفي قضية محددة، اسأل المحكمة أو محامياً.'],
      ['أين يقع مجلس قضاء الجزائر؟', 'يذكر موقعه العنوان: نهج فرنان حنفي، الجزائر، والهاتف +213 23 71 62 38. ويضع المرسوم تحت هذا المجلس 12 محكمة، منها سيدي امحمد وباب الوادي وحسين داي والحراش وبئر مراد رايس.'],
      ['ما هي محاكم وهران؟', 'للمدينة، يحدد المرسوم ثلاث محاكم: وهران والعثمانية وفلاوسن، حسب المندوبية البلدية. وللمجلس القضائي تسع محاكم في المجموع، مع أرزيو والسانية وعين الترك ووادي تليلات وقديل وبئر الجير.'],
      ['كم عدد المحاكم التجارية المتخصصة في الجزائر؟', 'خمس وعشرون، منذ المرسوم 26-133 المؤرخ في 30 مارس 2026. وأعلنت الوزارة تنصيب المحاكم الثلاث عشرة الجديدة يوم 24 سبتمبر 2026. وتشمل كل واحدة مجلساً قضائياً أو أكثر.'],
      ['ما هي المحكمة الإدارية للشراقة أو الرويبة؟', 'حسب المرسوم 22-435، تتبع الشراقة المحكمة الإدارية لتيبازة، وتتبع الرويبة المحكمة الإدارية لبومرداس. أما في القضايا الأخرى فيضع المرسوم 24-77 البلديتين تحت مجلس قضاء الجزائر.'],
      ['هل للولايات الإحدى عشرة الجديدة مجلس قضائي؟', 'ليس في المراسيم المنشورة التي قرأناها. وتبقى بلدياتها تابعة للمجالس القائمة.'],
      ['هل يوجد ملف Excel للمحاكم حسب البلدية؟', 'نعم، في هذه الصفحة، بسطر لكل بلدية. والبيانات نفسها متوفرة بصيغتي CSV وJSON.'],
    ],
    method: 'المنهجية', methodP: [
      ['قرأنا ملاحق المراسيم في الجريدة الرسمية بالعربية والفرنسية، ثم قارنا النسختين بلدية بلدية. والمجموع صحيح: 1541 بلدية، وكل واحدة منها واردة مرة واحدة.'],
      ['واطلعنا أيضاً على فهارس 255 عدداً من الجريدة الرسمية، من فبراير 2024 إلى نهاية ديسمبر 2026. ولم يكن العدد 90 لسنة 2026 متاحاً على الإنترنت. ولا يعلن أي فهرس منها تعديلاً للمرسوم 24-77.'],
      ['أسماء البلديات هي الواردة في ', ['قائمتنا للبلديات وعددها 1541', COM], '. وعندما يكتبها المرسوم بشكل آخر نذكر ذلك. وفي بعض الأسماء القديمة، مثل دميات ومزرنة، استنتجنا البلدية من مقارنة القائمتين، لا من نص.'],
      ['عناوين الاتصال مأخوذة من موقع كل مجلس قضائي.'],
    ],
    limits: 'الحدود', limitsP: [['هذه الصفحة ليست وثيقة رسمية ولا تقدم أي استشارة قانونية. فالمحكمة المختصة تتوقف أيضاً على موضوع القضية وقواعد الإجراءات.'], ['لم نتصل بأي محكمة. ولا نذكر أسماء القضاة ولا المواقيت ولا المصاريف.'], ['لا تشمل هذه القائمة المحكمة العليا ومجلس الدولة ومحكمة التنازع والمحاكم العسكرية.']],
    fix: 'الإبلاغ عن خطأ', fixP: 'هل فُتحت محكمة أو تغير عنوان؟ راسلنا مع رابط الصفحة الرسمية.',
    related: [['برامج المحامين والموثقين', AVO], ['قائمة البلديات وعددها 1541', COM], ['رموز الولايات الـ69', WIL], ['الخدمات العمومية على الإنترنت', PUB], ['غرف التجارة والصناعة', CCI], ['البرمجيات حسب الطلب: ما تبنيه Symloop', '/services/software-engineering/'], ['كل قوائمنا الموثقة', '/tech-algerie/']], home: 'الرئيسية',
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
// decree numbers, phone numbers and names stay left to right inside Arabic sentences
const ltr = (s) => s.split(/(\+\d[\d ]{4,}\d|\b\d\d-\d{2,3}\b|Tamenghasset|Tamanrasset|Algérie Eco|Symloop|JavaScript|Excel|JSON|CSV|iOS|Android)/).map((x, i) => (i % 2 ? <bdi key={i} dir="ltr" style={{ whiteSpace: 'nowrap' }}>{x}</bdi> : x));

export default function Page({ locale }) {
  const L = ['fr', 'en', 'ar'].includes(locale) ? locale : 'fr';
  const t = T[L]; const rtl = L === 'ar'; const k = rtl ? 'ar' : 'fr';
  const faq = t.faq({ no: NONAME.length });
  const [q, setQ] = useState('');
  const hit = useMemo(() => search(q), [q]);
  const base = `https://symloop.com${L === 'en' ? '' : `/${L}`}/${SLUG}/`;
  const colon = L === 'fr' ? '\u00a0: ' : ': '; const sep = rtl ? '، ' : ', ';
  const flat = (x) => x.map((y, i) => (typeof y === 'string' ? <span key={i}>{ltr(y)}</span> : y[1][0] !== '/' ? <a key={y[1]} href={y[1]} rel="noopener" target="_blank" style={A}>{ltr(y[0])}</a> : <Link key={y[1]} href={y[1]} style={A}>{y[0]}</Link>));
  const grey = { fontSize: 14.5, color: 'rgba(255,255,255,.7)' };
  const cn = (c) => (L === 'en' && c === '16' ? 'Algiers' : COURT[c][k]);
  const cs = (c) => c.map(cn).join(sep);
  const total = hit ? hit.communes.length + hit.tribunals.length + hit.courts.length : 0;
  const MAX = 30;
  const say = !hit ? t.all : total ? `${t.hits(hit.communes.length, hit.tribunals.length, hit.courts.length)}${hit.communes.length > MAX ? ` ${t.more(MAX)}` : ''}` : t.none(q.trim());
  const DL = ({ rows }) => (<dl className="tr-d">{rows.filter(Boolean).map(([a, b, c]) => (<div key={a}><dt>{a}</dt><dd>{b}{c ? <div style={grey}>{c}</div> : null}</dd></div>))}</dl>);
  const noteOf = (c) => {
    const n = []; const x = TS[c.tribs[0]];
    if (c.oran) n.push(t.oran);
    if (c.w === '16' && ['Zéralda', 'Staouéli', 'Draria', 'Baba Hacène', 'El Achour'].includes(c.fr)) n.push(t.notes.zer);
    if (c.court === '16' && x.fr === 'Chéraga') n.push(t.notes.che);
    if (c.court === '31') n.push(t.notes.ora);
    if (x.court === '31' && x.fr === 'Bir El Djir') n.push(t.notes.bir);
    if (x.court === '25' && x.fr === 'Aïn Smara') n.push(t.notes.ali);
    return n;
  };
  const stateOf = (x) => `${t.state[x.state]}${x.under ? ` ${t.under(cn(x.under))}` : ''}`;
  const communeRow = (c) => (<li key={`c${c.i}`} data-k="commune"><div><h3>{c[k]}</h3><p style={grey}>{t.wil} {WILAYAS[c.w][k]} ({c.w}){rtl ? <> <bdi dir="ltr">{c.fr}</bdi></> : null}</p>{c.spelling ? <p style={grey}>{t.spelling}{colon}<bdi dir="ltr">{c.spelling}</bdi>.</p> : null}{noteOf(c).map((x) => (<p key={x} style={grey}>{ltr(x)}</p>))}</div>
    <DL rows={[...(c.oran ? c.tribs.map((i, j) => [t.kindT(TS[i][k]), `${t.deleg}${colon}${(rtl ? ORAN_AR[j] : ORAN[i]).join(sep)}`, t.state[TS[i].state]]) : [[t.trib, TS[c.tribs[0]][k], stateOf(TS[c.tribs[0]])]]), [t.court, cn(c.court), contact(COURT[c.court])], [t.admin, cn(c.admin), ADMIN_NOT_LISTED.includes(c.admin) ? t.adminNo : null], [t.app, cn(APP[c.admin])], [t.com, cn(COMM[c.court])]]} /></li>);
  const names = (x) => (x.court === '31' && ORAN[x.i] ? [`${rtl ? 'وهران' : 'Oran'} (${(rtl ? ORAN_AR[ORANS.indexOf(x.i)] : ORAN[x.i]).join(sep)})`, ...OF[x.i].filter((c) => !c.oran).map((c) => c[k])] : OF[x.i].map((c) => c[k]));
  const tribRow = (x) => (<li key={`t${x.i}`} data-k="tribunal"><div><h3>{t.kindT(x[k])}</h3><p style={grey}>{t.kindC(cn(x.court))}</p><p style={grey}>{stateOf(x)}</p></div><DL rows={[[t.commune, `${names(x).join(sep)}.`, x.court === '25' && x.fr === 'Aïn Smara' ? t.notes.ali : x.court === '31' && x.fr === 'Bir El Djir' ? t.notes.bir : null]]} /></li>);
  const contact = (c) => {
    const x = c.contact; if (!x) return <p style={grey}>{t.noSite}</p>;
    return (<>{x.fr ? <p>{rtl ? x.ar : <bdi>{x.fr}</bdi>}</p> : <p style={grey}>{t.noAddress}</p>}
      {x.phones.length ? <p>{x.phones.map((y, i) => (<span key={y}>{i ? <br /> : null}<a href={`tel:${y.replace(/ /g, '')}`} style={A}><bdi dir="ltr" style={{ whiteSpace: 'nowrap' }}>{y}</bdi></a></span>))}</p> : <p style={grey}>{c.code === '47' ? t.ghPhone : t.noPhone}</p>}
      {x.fax ? <p style={grey}>{t.fax}{colon}<bdi dir="ltr" style={{ whiteSpace: 'nowrap' }}>{x.fax}</bdi></p> : null}
      {x.email ? <p><a href={`mailto:${x.email}`} style={{ ...A, overflowWrap: 'anywhere' }}><bdi dir="ltr">{x.email}</bdi></a></p> : null}
      <p><a href={`https://${x.host}/`} rel="noopener" target="_blank" style={A}>{t.site}</a></p></>);
  };
  const courtRow = (c) => (<li key={`j${c.code}`} data-k="court"><div><h3>{t.kindC(cn(c.code))}</h3>{contact(c)}</div><DL rows={[[t.trib, `${BY[c.code].map((x) => x[k]).join(sep)}.`], [t.admin, cn(c.code), ADMIN_NOT_LISTED.includes(c.code) ? t.adminNo : null], [t.app, cn(APP[c.code])], [t.com, cn(COMM[c.code])]]} /></li>);
  const courtBlock = (c) => (<details key={c.code} className="un-c tr-s" id={`c-${c.code}`}><summary>{c.code} {cn(c.code)}<span>{t.count(BY[c.code].length, NB[c.code])}</span></summary><div className="tr-g"><div>{contact(c)}<p style={{ ...grey, marginTop: 10 }}>{t.com}{colon}{cn(COMM[c.code])}. {t.app}{colon}{cn(APP[c.code])}.</p></div><dl className="tr-d">{BY[c.code].map((x) => (<div key={x.i}><dt>{x[k]}</dt><dd>{names(x).join(sep)}.{x.state !== 'T' || x.under ? <span style={{ ...grey, display: 'block' }}>{stateOf(x)}</span> : null}</dd></div>))}</dl></div></details>);
  const results = hit ? [['j', hit.courts.map(courtRow)], ['t', hit.tribunals.map(tribRow)], ['c', hit.communes.slice(0, MAX).map(communeRow)]].sort((a, b) => (hit.courtFirst ? 0 : 'ctj'.indexOf(a[0]) - 'ctj'.indexOf(b[0]))).flatMap((x) => x[1]) : null;
  const structuredData = [
    { '@context': 'https://schema.org', '@type': 'Dataset', name: t.title, description: t.seoDescription, url: base, inLanguage: ['fr', 'en', 'ar'], dateModified: VERIFIED_ON, isAccessibleForFree: true, license: `https://symloop.com/fr/${SLUG}/`, spatialCoverage: 'Algeria', creator: { '@type': 'Organization', name: 'Symloop', url: 'https://symloop.com/' }, isBasedOn: [U.trib, U.adm, U.nov, U.com, U.min], distribution: FILES.map(([n, f, m]) => ({ '@type': 'DataDownload', name: n, encodingFormat: m, contentUrl: `https://symloop.com${f}` })) },
    { '@context': 'https://schema.org', '@type': 'ItemList', name: t.title, numberOfItems: COURTS.length, itemListOrder: 'https://schema.org/ItemListUnordered', itemListElement: COURTS.map((c, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'GovernmentOrganization', name: t.kindC(cn(c.code)), ...(c.contact ? { url: `https://${c.contact.host}/`, ...(c.contact.phones.length ? { telephone: c.contact.phones[0] } : {}), ...(c.contact.email ? { email: c.contact.email } : {}), ...(c.contact.fr ? { address: { '@type': 'PostalAddress', streetAddress: rtl ? c.contact.ar : c.contact.fr, addressCountry: 'DZ' } } : {}) } : {}) } })) },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([a, b]) => ({ '@type': 'Question', name: a, acceptedAnswer: { '@type': 'Answer', text: b } })) },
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

          <div id="liste" style={{ marginTop: 14 }}>{hit ? <ul className="un-l">{results}</ul> : GROUPS.map((rs, g) => (<details key={t.group[g]} className="un-c" id={`g-${g}`}><summary>{t.group[g]}</summary><div style={{ paddingInlineStart: 14 }}>{rs.map(courtBlock)}</div></details>))}</div>

          <div style={{ margin: '40px 0 0' }}>
            <strong style={{ fontWeight: 500, fontSize: 17 }}>{t.download}</strong>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, margin: '12px 0 10px' }}>{FILES.map(([n, f]) => (<a key={f} href={f} download style={S.btn}>{n}</a>))}</div>
            <p style={{ ...S.small, fontSize: 14.5, maxWidth: 720 }}>{t.free}</p>
          </div>

          <section id="sortes"><h2 id="h-k" style={S.h2}>{t.hKinds}</h2><Table id="h-k" head={t.kindsH} rows={t.kinds.map(([a, b, c, d]) => [a, <span key="n" style={S.num}>{b}</span>, c, flat([d])])} /><p style={{ ...S.p, marginTop: 16 }}>{t.kindsP}</p></section>

          <section id="autre-wilaya"><h2 style={S.h2}>{t.hOdd}</h2><p style={S.p}>{t.pOdd(ODD.length)}</p>
            <dl style={{ margin: '14px 0 20px', maxWidth: 860 }}>{ODD_GROUPS.map(([a, b, l]) => (<div key={a + b} style={{ padding: '14px 0', borderTop: '1px solid rgba(255,255,255,.12)' }}><dt style={{ fontSize: 16.5, fontWeight: 500, margin: '0 0 4px' }}>{t.oddTo(cn(a), cn(b))}</dt><dd style={{ margin: 0, fontSize: 15.5, lineHeight: 1.65, color: 'rgba(255,255,255,.8)' }}>{l.map((c) => c[k]).join(sep)}.</dd></div>))}</dl>
            <p style={S.p}>{t.pTis(TIS.length)} {TIS.map((c) => c[k]).join(sep)}.</p></section>

          <section id="ouvert-ou-prevu"><h2 style={S.h2}>{t.hOpen}</h2>{t.open(NONAME.length, ANNEX.length, MOVED.length).map((x, i) => (<p key={i} style={S.p}>{flat(x)}</p>))}</section>

          <section id="tribunaux-de-commerce"><h2 id="h-c" style={S.h2}>{t.hCom}</h2><p style={S.p}>{flat(t.pCom)}</p><Table id="h-c" head={t.comH} rows={COMMERCIAL.map((x) => [cn(x.code), cs(x.courts), <span key="s" style={{ fontVariantNumeric: 'tabular-nums' }}>{x.since}</span>])} /></section>

          <section id="appel-administratif"><h2 id="h-a" style={S.h2}>{t.hApp}</h2><p style={S.p}>{flat(t.pApp)}</p><Table id="h-a" head={t.appH} rows={APPEAL.map((x) => [cn(x.code), cs(x.courts)])} /><p style={{ ...S.p, marginTop: 16 }}>{t.appNo(ADMIN_NOT_LISTED.map(cn))}</p></section>

          <section id="nouvelles-wilayas"><h2 style={S.h2}>{t.hNew}</h2><p style={S.p}>{t.pNew(NEW.length)}</p></section>

          <section id="logiciel-ou-application"><h2 style={S.h2}>{t.hDev}</h2><p style={S.p}>{t.pDev}</p>
            <dl style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,360px),1fr))', gap: '22px 40px', margin: '22px 0 28px' }}>{t.dev.map(([a, b]) => (<div key={a}><dt style={{ fontSize: 17, fontWeight: 500, margin: '0 0 5px' }}>{a}</dt><dd style={{ margin: 0, fontSize: 15.5, lineHeight: 1.65, color: 'rgba(255,255,255,.78)' }}>{Array.isArray(b) ? flat(b) : ltr(b)}</dd></div>))}</dl>
            <h3 style={H3}>{ltr(t.js)}</h3><p style={S.p}>{ltr(t.jsP)}</p><pre dir="ltr" tabIndex={0} style={PRE}><code>{JS}</code></pre>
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
