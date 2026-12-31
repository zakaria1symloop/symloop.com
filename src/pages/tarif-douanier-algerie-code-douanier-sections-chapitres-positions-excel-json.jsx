// /tarif-douanier-algerie-code-douanier-sections-chapitres-positions-excel-json/ — source page: the Algerian customs tariff down to its four-digit headings, with a search by product, word or code in the browser,
// a link from every heading to its 10-digit codes on the customs website, Excel, CSV and JSON files. No duty rate. FR / EN / AR.
// Data: src/data/sources/algeria-customs-tariff.js and algeria-customs-tariff-headings.js (loaded in the browser on first use of the search).
import { useMemo, useState } from 'react';
import Link from 'next/link';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SEO from '../components/SEO';
import { CHAPTERS, COUNT, CUT, SECTIONS, VERIFIED_ON, WORDS } from '../data/sources/algeria-customs-tariff';

const SLUG = 'tarif-douanier-algerie-code-douanier-sections-chapitres-positions-excel-json';
const XLS = '/blog/importer-un-fichier-excel-chaque-semaine-sans-casser-application-algerie-2027-correspondance-validation-essai-a-blanc-retour-arriere/';
const ECOM = '/blog/comment-creer-un-site-e-commerce-en-algerie-2027-paiement-a-la-livraison-livraison-par-wilaya-confirmation-retours-plateforme-ou-sur-mesure/';
const F = '/data/tarif-douanier-algerie';
const FILES = [['Excel', `${F}.xlsx`, 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'], ['CSV', `${F}.csv`, 'text/csv'], ['JSON', `${F}.json`, 'application/json']];
const D = 'https://www.douane.gov.dz/spip.php?';
const U = {
  tarif: `${D}page=tarif_douanier`, esp: `${D}article94`, a22: `${D}article481`, a23: `${D}article516`, a24: `${D}article530`, rtcf: `${D}article407`, rec: `${D}article790`, rtc: 'https://www.douane.gov.dz/rtc/',
  hs: 'https://www.wcoomd.org/en/topics/nomenclature/overview/what-is-the-harmonized-system.aspx',
  a28: 'https://www.wcoomd.org/en/topics/nomenclature/instrument-and-tools/hs-nomenclature-2028-edition.aspx',
  cn: 'https://op.europa.eu/fr/web/eu-vocabularies/dataset/-/resource?uri=http://publications.europa.eu/resource/dataset/combined-nomenclature-2023',
  un: 'https://comtradeapi.un.org/files/v1/app/reference/H6.json',
};
const [NS, NC, NH, NCUT] = [SECTIONS.length, CHAPTERS.length, COUNT, CUT];
const NF = `${String(NH).slice(0, -3)}\u00a0${String(NH).slice(-3)}`;
const NE = `${String(NH).slice(0, -3)},${String(NH).slice(-3)}`;
const CH = new Map(CHAPTERS.map((c) => [c[0], c]));
const AT = { fr: 2, en: 3, ar: 4 };
const ST = { fr: 1, en: 2, ar: 3 };
const page = (code) => `${D}page=range&section=${CH.get(code.slice(0, 2))[1]}&chapitre=${code.slice(0, 2)}`;
const codes = (code) => `${D}page=position&section=${CH.get(code.slice(0, 2))[1]}&chapitre=${code.slice(0, 2)}&range=${code.slice(2)}`;
const MAX = 30;
const SKIP = new Set(['de', 'du', 'des', 'd', 'la', 'le', 'les', 'l', 'et', 'ou', 'en', 'un', 'une', 'pour', 'sur', 'a', 'of', 'the', 'and', 'or', 'on', 'to', 'for', 'code', 'douanier', 'sh', 'hs', 'tarif', 'algerie', 'algeria', 'customs', 'tariff', 'رمز', 'جمركي', 'جمركيه', 'تعريفه', 'جزائر', 'جزائريه', 'بند', 'في', 'من']);
const words = (s, skip) => s.toLowerCase().replace(/(^|[^\p{L}])thés?(?!\p{L})/gu, '$1thea').split(/[^\p{L}\p{N}\p{M}]+/u).filter(Boolean).map((x) => x.replace(/^(وال|بال|ال|لل)(?=.{3})/, '').normalize('NFD').replace(/[\u0300-\u036f\u064B-\u065F]/g, '').replace(/œ/g, 'oe').replace(/ى/g, 'ي').replace(/ة/g, 'ه')).filter((x) => x && !(skip && SKIP.has(x))).map((x) => x.replace(/^([a-z]{3,}?)(es|s|x)$/, '$1').replace(/^([\u0600-\u06ff]{3,}?)(ات|ون|ين|ه)$/, '$1'));
const AR_CH = new Map(CHAPTERS.map((c) => [c[0], words(c[4])]));
const EASY = new Map(Object.entries(WORDS).map(([c, w]) => [c, words(w)]));
const search = (raw, rows) => {
  const s = raw.trim().replace(/[٠-٩]/g, (x) => '٠١٢٣٤٥٦٧٨٩'.indexOf(x));
  if (!s) return { kind: 'all', list: [] };
  if (/^[\d\s.]+$/.test(s)) {
    const c = s.replace(/[\s.]/g, '');
    if (!c) return { kind: 'all', list: [] };
    if (c.length > 10) return { kind: 'big', list: [] };
    const z = [3, 9].includes(c.length) && rows.find((r) => r[0] === `0${c.slice(0, 3)}`);
    if (z) return { kind: 'zero', c, h: z[0], list: [z, ...(c.length === 3 ? rows.filter((r) => r[0].startsWith(c)) : [])] };
    const h = c.slice(0, 4); const list = rows.filter((r) => r[0].startsWith(h));
    if (!list.length) return { kind: 'none', c, list: [] };
    return { kind: c.length > 4 ? 'long' : c.length === 4 ? 'pos' : c.length === 2 ? 'chap' : 'start', c, h, k: list.length, list };
  }
  const q = words(raw, true); if (!q.length) return { kind: words(raw).length ? 'all' : 'words', k: 0, list: [] };
  const all = (hay, f) => hay && q.every((x) => hay.some((y) => f(x, y)));
  const eq = (x, y) => x === y; const st = (x, y) => (x.length > 2 ? y.startsWith(x) : x === y);
  const out = new Map(); const add = (f) => rows.forEach((r) => { if (!out.has(r[0]) && f(r)) out.set(r[0], r); });
  add((r) => all(EASY.get(r[0]), eq)); add((r) => all(EASY.get(r[0]), st)); add((r) => all(r[2], eq)); add((r) => all(r[2], st)); add((r) => all([...r[2], ...(EASY.get(r[0]) || [])], st));
  if (!out.size) add((r) => all(AR_CH.get(r[0].slice(0, 2)), st));
  return { kind: 'words', k: out.size, list: [...out.values()] };
};
const JS = `// D = tarif-douanier-algerie.json
const headings = new Map(D.headings.map(h => [h.code, h]));

function readCode(input) {
  const code = String(input).replace(/[\\s.]/g, '');   // "8517.13.90 00"
  if (!/^\\d{4}(\\d{2}(\\d{4})?)?$/.test(code)) return null; // 4, 6 or 10 digits
  const heading = headings.get(code.slice(0, 4));
  return heading ? { code, chapter: code.slice(0, 2), heading,
    world: code.length > 4 ? code.slice(0, 6) : null,      // HS subheading
    national: code.length === 10 ? code.slice(6) : null } : null;
}

readCode(901);           // null: the leading zero was lost
readCode('0901');        // chapter "09"
readCode('8517139000');  // world "851713", national "9000"`;
const DATE = { fr: '31 décembre 2026', en: '31 December 2026', ar: '31 ديسمبر 2026' };

const T = {
  fr: {
    seoTitle: 'Tarif douanier Algérie : code SH par produit, liste Excel',
    seoDescription: `Tarif douanier Algérie : cherchez un produit ou un code, trouvez sa position parmi ${NF}, puis ouvrez les codes à 10 chiffres sur le site des douanes. Excel, CSV, JSON.`,
    keywords: 'tarif douanier algérie, code douanier algérie, position tarifaire algérie, code sh algérie, nomenclature douanière algérie, tarif douanier algérie excel, liste code douanier',
    title: 'Tarif douanier en Algérie : trouver le code SH d’un produit',
    lead: `Le tarif douanier algérien range les marchandises en ${NS} sections, ${NC} chapitres et ${NF} positions à 4 chiffres. Un code complet a 10 chiffres. Cherchez votre produit ici : la page donne la position, puis ouvre ses codes à 10 chiffres sur le site des douanes.`,
    verified: 'Lu le', by: 'Page publiée par Symloop, société de logiciels', nb: 'Source : tarif en ligne de la Direction générale des douanes',
    search: 'Un produit, un mot ou un code', try: ['climatiseur', 'chaussures', '8517', '3304'],
    local: 'La recherche se fait dans votre navigateur. Rien n’est envoyé.',
    count: (n, m) => (n === 0 ? 'Rien trouvé avec ces mots. Essayez un mot plus général, ou la matière du produit.' : `${n} ${n > 1 ? 'positions trouvées' : 'position trouvée'}${m ? `, ${m} affichées. Ajoutez un mot pour réduire la liste` : ''}. C’est une piste : la douane décide du classement.`),
    all: 'Tapez un produit : « pneu », « miel », « panneau solaire ».',
    chap: (c, n) => `Chapitre ${c} : ${n} positions.`, pos: (c) => `La position ${c} est dans le tarif.`,
    long: (c, k) => `Un code de ${k} chiffres commence par la position ${c}. Vérifiez la suite sur le site des douanes.`,
    start: (c, n) => `${n} ${n > 1 ? 'positions commencent' : 'position commence'} par ${c}.`, none: (c) => `Aucune position ne commence par ${c} dans le tarif lu le 31 décembre 2026.`,
    zero: (h) => `Un zéro semble perdu au début : ${h} est dans le tarif. Les tableurs l’enlèvent souvent.`, big: 'Un code douanier algérien a 10 chiffres au plus.',
    link: 'Codes à 10 chiffres sur douane.gov.dz', ch: 'Chapitre', sec: 'Section', posn: (n) => `${n} ${n > 1 ? 'positions' : 'position'}`, open: 'Ouvrir toutes les sections', close: 'Fermer toutes les sections', cut: 'libellé coupé sur le site des douanes',
    listT: 'Toutes les positions, section par section', listP: '',
    download: 'Télécharger la liste', free2: 'Code, libellé français, libellé anglais, chapitre, section et lien vers la page des douanes. Les codes sont enregistrés comme du texte, pour garder le zéro de 0901. Libre de réutilisation, avec un lien vers cette page.',
    hRead: 'Lire un code à 10 chiffres', pRead: 'Prenons un téléphone intelligent. Sur le site des douanes, la position 8517 contient le code 8517139000.',
    parts: [['85', 'Chapitre', 'Machines et appareils électriques.'], ['8517', 'Position, 4 chiffres', 'Téléphones et appareils de communication.'], ['851713', 'Sous-position, 6 chiffres', 'Téléphones intelligents. Jusqu’ici, le code suit la nomenclature mondiale.'], ['8517139000', 'Code algérien, 10 chiffres', '« Autres ». Son voisin 8517131000 désigne les collections destinées aux industries de montage.']],
    pRead2: ['Les six premiers chiffres viennent du Système harmonisé (SH) de l’', ['Organisation mondiale des douanes', U.hs], '. Elle indique que plus de 200 pays et économies s’en servent. Les quatre derniers sont propres à l’Algérie. Un code trouvé sur une facture chinoise ou française aide donc pour le début, pas pour la fin.'],
    hRate: 'Et les droits de douane ?', pRate: [
      ['Cette page ne donne aucun taux. Selon ', ['le site des douanes', U.esp], ', le code détermine les droits et taxes à payer et les formalités à accomplir. Ces taux changent avec les textes. Lisez-les sur la page officielle du code, le jour où vous en avez besoin.'],
      ['En cas de doute, vous pouvez demander à la douane le classement d’un produit avant de le déclarer : c’est le ', ['renseignement tarifaire contraignant (RTC)', U.rtcf], ', avec son formulaire. Les réponses déjà données se cherchent dans ', ['un moteur ouvert à tous', U.rtc], ', par code ou par mot. La douane publie aussi ', ['le recueil de ses décisions de classement de 2025', U.rec], '.'],
    ],
    hNew: 'Ce qui change, et quand', cNew: ['Date', 'Ce qui change'], news: [
      ['1er janvier 2022', ['Le tarif algérien intègre le ', ['Système harmonisé 2022', U.a22], ', avec 351 jeux d’amendements.']],
      ['1er mars 2023', ['Des sous-positions nationales sont réorganisées. La douane publie ', ['une note et une table de correspondance', U.a23], '.']],
      ['1er janvier 2024', ['Nouvelle réorganisation, avec ', ['sa note et sa table', U.a24], '.']],
      ['1er janvier 2028', ['Le ', ['Système harmonisé 2028', U.a28], ' entre en vigueur. L’Organisation mondiale des douanes annonce 428 sous-positions créées et 172 supprimées par rapport à 2022.']],
    ],
    pNew: ['Selon la douane algérienne, l’article 11 du code des douanes intègre ces amendements mondiaux au tarif, à la date fixée par la recommandation. Une base de produits doit donc être prête avant le 1er janvier 2028. D’autres modifications nationales ont pu paraître depuis 2024 sans que nous les ayons trouvées.'],
    hDev: 'Mettre les codes douaniers dans un logiciel', pDev: 'Boutique en ligne qui importe, ERP, logiciel de transitaire ou de stock : le code douanier finit dans la fiche produit. Voici ce que nous prévoyons.',
    dev: [
      ['Un texte, jamais un nombre', 'Le café est au 0901. Enregistré comme nombre, il devient 901 et tombe dans le mauvais chapitre. Excel fait cette erreur à l’ouverture d’un CSV.'],
      ['Une date de début, une date de fin', 'Un code peut disparaître. Une vieille facture doit garder le sien, et un nouveau produit ne doit plus le proposer.'],
      ['Deux longueurs, deux champs', '6 chiffres pour échanger avec un fournisseur, 10 pour la déclaration en Algérie. Gardez les deux.'],
      ['Une personne confirme', 'Le logiciel propose, une personne choisit. Gardez son nom, la date et la raison.'],
      ['La référence de la douane', 'Si la douane vous a répondu sur un produit, rangez la référence et ses dates de validité à côté du code.'],
      ['Aucun taux sans date', 'Un taux recopié vieillit sans prévenir. Enregistrez la date de lecture et l’adresse de la page, ou n’enregistrez rien.'],
      ['Chercher avec les mots du client', 'Personne ne tape « postes téléphoniques d’usagers ». Ajoutez vos mots : téléphone, smartphone, هاتف.'],
      ['Nettoyer avant d’importer', 'Le tarif en ligne perd des accents et affiche des « ? » à leur place. Corrigez les libellés avant de les montrer.'],
    ],
    js: 'Découper un code en JavaScript', jsP: 'La fonction utilise le fichier JSON de cette page. Elle garde le zéro de tête, refuse une longueur impossible et retrouve la position.',
    pub: ['Votre liste de produits arrive par Excel ? Lisez ', ['comment importer un fichier sans casser l’application', XLS], '. Vous vendez en ligne ? Voyez ', ['le guide du site e-commerce', ECOM], '.'],
    sym: 'Symloop construit des logiciels sur mesure, des plateformes web, des applications iOS et Android et des systèmes d’IA, depuis Alger et Sétif. Vous validez un périmètre écrit avant le départ, vous voyez une démonstration toutes les deux semaines, et le code comme les comptes sont à votre nom.', cta: 'Parler de votre projet',
    faqT: 'Questions fréquentes',
    faq: [
      ['Combien de chiffres a un code douanier en Algérie ?', 'Dix. Les six premiers suivent la nomenclature mondiale (SH), les quatre derniers sont algériens.'],
      ['Où consulter le tarif douanier algérien en ligne ?', 'Sur le site de la Direction générale des douanes, rubrique « Tarif douanier ». On y descend par section, chapitre et position. Chaque résultat de cette page y mène directement.'],
      ['Peut-on télécharger le tarif douanier algérien en Excel ?', `Cette page offre les ${NF} positions à 4 chiffres en Excel, CSV et JSON. Elle ne contient pas les codes à 10 chiffres ni les taux, qui se lisent sur le site des douanes.`],
      ['Quelle est la différence entre code SH et code douanier ?', 'Le code SH a six chiffres et sert dans le monde entier. Le code douanier algérien reprend ces six chiffres et en ajoute quatre.'],
      ['Quel est le code douanier d’un téléphone, d’un vêtement, d’un cosmétique ?', 'Les téléphones sont à la position 8517. Les vêtements sont aux chapitres 61 (bonneterie) et 62 (autres). Le maquillage et les crèmes sont à la position 3304, les parfums à la 3303.'],
      ['Le code de mon fournisseur est-il valable en Algérie ?', 'Ses six premiers chiffres peuvent vous guider s’il utilise la même édition du SH. Les suivants appartiennent à son pays. Vérifiez toujours le code complet dans le tarif algérien.'],
      ['Qui décide du bon code ?', 'La douane. Cette page donne une piste, pas un classement. Pour un produit difficile, interrogez la douane ou un commissionnaire en douane.'],
    ],
    method: 'Méthode', methodP: [
      [`Nous avons lu le `, ['tarif en ligne des douanes algériennes', U.tarif], ` le 31 décembre 2026 : les ${NS} sections, puis chaque chapitre. Les ${NF} positions viennent de ces pages. Sept lignes du site n’ouvrent sur aucun code (2848, 4108 à 4111, 6908, 8469) : nous les avons laissées de côté.`],
      [`Le site affiche les libellés sans une partie de leurs accents. Nous les avons rétablis, avec quelques fautes de frappe évidentes, en comparant chaque libellé avec la `, ['nomenclature combinée 2023 de l’Union européenne', U.cn], `, bâtie sur la même édition mondiale. ${NCUT} libellés sont coupés sur le site : ils finissent ici par « … ».`],
      ['Les libellés anglais viennent de ', ['la liste SH 2022 des Nations unies', U.un], ', qui les abrège. Les noms arabes des sections et des chapitres sont notre traduction. Les mots courants de la recherche, comme « frigo » ou « baskets », ont été ajoutés par nous.'],
    ],
    limits: 'Limites', limitsP: [['Cette page n’est pas un document officiel et ne remplace pas une déclaration, un transitaire ou un avis de la douane.'], ['Le tarif peut changer après le 31 décembre 2026. La page officielle fait foi.'], ['Un même produit peut relever de deux positions selon sa matière, son usage ou son emballage. Les règles de classement et les notes de chapitre décident ; elles ne sont pas reproduites ici.']],
    fix: 'Signaler une erreur', fixP: 'Un code ou un libellé est faux ? Écrivez-nous avec le lien de la page des douanes.',
    related: [['API de livraison et de paiement en Algérie', '/api-livraison-paiement-algerie/'], ['Logiciels de gestion de stock', '/logiciels-gestion-de-stock-algerie/'], ['Logiciels ERP en Algérie', '/logiciels-erp-algerie/'], ['Plan comptable algérien en Excel', '/plan-comptable-algerien-scf-liste-comptes-arabe-francais-excel-json/'], ['Logiciels et applications : ce que Symloop construit', '/services/software-engineering/'], ['Toutes nos listes vérifiées', '/tech-algerie/']], home: 'Accueil',
  },
  en: {
    seoTitle: 'Algeria customs tariff: find a product’s HS code, Excel list',
    seoDescription: `Algeria customs tariff: search a product or a code, find its heading among ${NE}, then open the 10-digit codes on the customs website. Excel, CSV and JSON files.`,
    keywords: 'algeria customs tariff, algeria hs code, hs code algeria, algeria tariff code, algerian customs tariff, algeria customs hs code excel',
    title: 'Algeria customs tariff: find the HS code of a product',
    lead: `The Algerian customs tariff sorts goods into ${NS} sections, ${NC} chapters and ${NE} four-digit headings. A full code has 10 digits. Search for your product here: the page gives the heading, then opens its 10-digit codes on the customs website.`,
    verified: 'Read on', by: 'Page published by Symloop, a software company', nb: 'Source: online tariff of the Directorate General of Customs',
    search: 'A product, a word or a code', try: ['air conditioner', 'shoes', '8517', '3304'],
    local: 'The search runs in your browser. Nothing is sent.',
    count: (n, m) => (n === 0 ? 'Nothing found with these words. Try a more general word, or what the product is made of.' : `${n} ${n > 1 ? 'headings' : 'heading'} found${m ? `, ${m} shown. Add a word to shorten the list` : ''}. This is a lead: customs decides on the classification.`),
    all: 'Type a product: “tyre”, “honey”, “solar panel”.',
    chap: (c, n) => `Chapter ${c}: ${n} headings.`, pos: (c) => `Heading ${c} is in the tariff.`,
    long: (c, k) => `A ${k}-digit code starts with heading ${c}. Check the rest on the customs website.`,
    start: (c, n) => `${n} ${n > 1 ? 'headings start' : 'heading starts'} with ${c}.`, none: (c) => `No heading starts with ${c} in the tariff read on 31 December 2026.`,
    zero: (h) => `A zero seems to be missing at the start: ${h} is in the tariff. Spreadsheets often remove it.`, big: 'An Algerian customs code has 10 digits at most.',
    link: '10-digit codes on douane.gov.dz', ch: 'Chapter', sec: 'Section', posn: (n) => `${n} ${n > 1 ? 'headings' : 'heading'}`, open: 'Open all sections', close: 'Close all sections', cut: 'wording cut off on the customs website',
    listT: 'All headings, section by section', listP: 'The English wording comes from the United Nations list. The customs website itself is in French.',
    download: 'Download the list', free2: 'Code, French wording, English wording, chapter, section and link to the customs page. Codes are stored as text, so that 0901 keeps its zero. Free to reuse, with a link to this page.',
    hRead: 'How to read a 10-digit code', pRead: 'Take a smartphone. On the customs website, heading 8517 contains the code 8517139000.',
    parts: [['85', 'Chapter', 'Electrical machinery and equipment.'], ['8517', 'Heading, 4 digits', 'Telephones and communication apparatus.'], ['851713', 'Subheading, 6 digits', 'Smartphones. Up to here, the code follows the world nomenclature.'], ['8517139000', 'Algerian code, 10 digits', '“Other”. Its neighbour 8517131000 is for kits intended for the assembly industry.']],
    pRead2: ['The first six digits come from the Harmonized System (HS) of the ', ['World Customs Organization', U.hs], ', which says more than 200 countries and economies use it. The last four belong to Algeria. So a code found on a Chinese or French invoice helps with the beginning, not with the end.'],
    hRate: 'What about customs duties?', pRate: [
      ['This page gives no rates. According to ', ['the customs website', U.esp], ', the code determines the duties and taxes to pay and the formalities to complete. Rates change with the law. Read them on the official page of the code, on the day you need them.'],
      ['If you are unsure, you can ask customs to classify a product before you declare it. This is called ', ['binding tariff information (RTC)', U.rtcf], ', and it has its own form. Answers already given can be found with ', ['a search open to everyone', U.rtc], ', by code or by word. Customs also publishes ', ['its collected classification decisions for 2025', U.rec], '.'],
    ],
    hNew: 'What changes, and when', cNew: ['Date', 'What changes'], news: [
      ['1 January 2022', ['The Algerian tariff adopts the ', ['2022 Harmonized System', U.a22], ', with 351 sets of amendments.']],
      ['1 March 2023', ['National subheadings are reorganised. Customs publishes ', ['a note and a correlation table', U.a23], '.']],
      ['1 January 2024', ['Another reorganisation, with ', ['its own note and table', U.a24], '.']],
      ['1 January 2028', ['The ', ['2028 Harmonized System', U.a28], ' comes into force. The World Customs Organization announces 428 new subheadings and 172 deleted ones compared with 2022.']],
    ],
    pNew: ['According to Algerian customs, article 11 of the customs code brings these world amendments into the tariff on the date set by the recommendation. A product database should therefore be ready before 1 January 2028. Other national changes may have been published since 2024 without our finding them.'],
    hDev: 'Putting customs codes into software', pDev: 'An online shop that imports, an ERP, customs broker or stock software: the customs code ends up in the product record. Here is what we plan for.',
    dev: [
      ['Text, never a number', 'Coffee is 0901. Stored as a number, it becomes 901 and lands in the wrong chapter. Excel makes this mistake when it opens a CSV file.'],
      ['A start date and an end date', 'A code can disappear. An old invoice must keep its own, and a new product must no longer be offered it.'],
      ['Two lengths, two fields', '6 digits to talk to a supplier, 10 for the declaration in Algeria. Keep both.'],
      ['A person confirms', 'The software suggests, a person chooses. Keep the name, the date and the reason.'],
      ['The customs reference', 'If customs has answered you about a product, store the reference and its validity dates next to the code.'],
      ['No rate without a date', 'A copied rate goes out of date without warning. Store the date it was read and the page address, or store nothing.'],
      ['Search with the customer’s words', 'Nobody types “telephone sets for users”. Add your own words: phone, smartphone, هاتف.'],
      ['Clean before importing', 'The online tariff loses accents and shows “?” in their place. Correct the wording before you display it.'],
    ],
    js: 'Splitting a code in JavaScript', jsP: 'The function uses the JSON file from this page. It keeps the leading zero, rejects an impossible length and finds the heading.',
    pub: ['Does your product list arrive in Excel? Read ', ['how to import a file without breaking the app', XLS], '. Selling online? See ', ['the e-commerce website guide', ECOM], '.'],
    sym: 'Symloop builds custom software, web platforms, iOS and Android apps and AI systems, from Algiers and Sétif. You approve a written scope before the start, you see a demo every two weeks, and the code and accounts are in your name.', cta: 'Talk about your project',
    faqT: 'Frequently asked questions',
    faq: [
      ['How many digits does an Algerian customs code have?', 'Ten. The first six follow the world nomenclature (HS), the last four are Algerian.'],
      ['Where can I read the Algerian customs tariff online?', 'On the website of the Directorate General of Customs, under “Tarif douanier”. You go down by section, chapter and heading. Every result on this page leads straight there. That website is in French.'],
      ['Can I download the Algerian customs tariff in Excel?', `This page offers the ${NE} four-digit headings in Excel, CSV and JSON. It does not contain the 10-digit codes or the rates, which are on the customs website.`],
      ['What is the difference between an HS code and an Algerian customs code?', 'The HS code has six digits and is used across the world. The Algerian customs code takes these six digits and adds four.'],
      ['What is the customs code for a phone, clothing or cosmetics?', 'Telephones are under heading 8517. Clothing is in chapters 61 (knitted) and 62 (not knitted). Make-up and creams are under heading 3304, perfumes under 3303.'],
      ['Is my supplier’s code valid in Algeria?', 'Its first six digits can guide you if the supplier uses the same HS edition. The rest belongs to the supplier’s country. Always check the full code in the Algerian tariff.'],
      ['Who decides on the right code?', 'Customs. This page gives a lead, not a classification. For a difficult product, ask customs or a customs broker.'],
    ],
    method: 'Method', methodP: [
      ['We read the ', ['online tariff of Algerian customs', U.tarif], ` on 31 December 2026: the ${NS} sections, then every chapter. The ${NE} headings come from those pages. Seven lines of the website lead to no code at all (2848, 4108 to 4111, 6908, 8469), so we left them out.`],
      ['The website shows its French wording without some of the accents. We restored them, and corrected a few obvious typing errors, by comparing each heading with the ', ['European Union’s 2023 combined nomenclature', U.cn], `, built on the same world edition. ${NCUT} French headings are cut off on the website: they end with “…” in our files.`],
      ['The English wording comes from ', ['the United Nations HS 2022 list', U.un], ', which abbreviates it. The Arabic and English names of the sections and the Arabic names of the chapters are our own. We added everyday words to the search, such as “fridge” and “sneakers”.'],
    ],
    limits: 'Limits', limitsP: [['This page is not an official document and does not replace a declaration, a customs broker or an answer from customs.'], ['The tariff may change after 31 December 2026. The official page prevails.'], ['One product can fall under two headings depending on its material, use or packaging. The classification rules and chapter notes decide; they are not reproduced here.']],
    fix: 'Report an error', fixP: 'Is a code or a wording wrong? Write to us with the link to the customs page.',
    related: [['Delivery and payment APIs in Algeria', '/api-livraison-paiement-algerie/'], ['Stock management software', '/logiciels-gestion-de-stock-algerie/'], ['ERP software in Algeria', '/logiciels-erp-algerie/'], ['Algerian chart of accounts in Excel', '/plan-comptable-algerien-scf-liste-comptes-arabe-francais-excel-json/'], ['Software and apps: what Symloop builds', '/services/software-engineering/'], ['All our verified lists', '/tech-algerie/']], home: 'Home',
  },
  ar: {
    seoTitle: 'التعريفة الجمركية الجزائرية: البحث عن رمز المنتج وملف Excel',
    seoDescription: `التعريفة الجمركية الجزائرية: ابحث بالمنتج أو بالرمز، واعثر على بنده بين ${NH} بنداً، ثم افتح الرموز المكوّنة من 10 أرقام في موقع الجمارك. ملفات Excel وCSV وJSON.`,
    keywords: 'التعريفة الجمركية الجزائرية, التعريفة الجمركية الجزائر, البند الجمركي, الرمز الجمركي الجزائر, التعريفة الجمركية الجزائرية pdf, رمز hs الجزائر',
    title: 'التعريفة الجمركية الجزائرية: اعثر على رمز منتجك',
    lead: `ترتّب التعريفة الجمركية الجزائرية البضائع في ${NS} قسماً و${NC} فصلاً و${NH} بنداً من 4 أرقام. والرمز الكامل من 10 أرقام. ابحث هنا عن منتجك: تعطيك الصفحة البند، ثم تفتح رموزه الكاملة في موقع الجمارك.`,
    verified: 'قُرئت في', by: 'صفحة نشرتها Symloop، شركة برمجيات', nb: 'المصدر: التعريفة المنشورة في موقع المديرية العامة للجمارك',
    search: 'منتج أو كلمة أو رمز', try: ['مكيف', 'أحذية', '8517', '3304'],
    local: 'يجري البحث في متصفحك. لا يُرسل أي شيء.',
    count: (n, m) => (n === 0 ? 'لا نتيجة لهذه الكلمات. جرّب كلمة أعم، أو ابحث بالفرنسية.' : `عدد البنود الموجودة: ${n}${m ? `، يظهر منها ${m}. أضف كلمة لتقصير القائمة` : ''}. هذا مؤشر فقط: الجمارك هي التي تقرر التصنيف.`),
    all: 'اكتب منتجاً: «عجلات»، «عسل»، «لوح شمسي».',
    chap: (c, n) => `الفصل ${c}. عدد بنوده: ${n}.`, pos: (c) => `البند ${c} موجود في التعريفة.`,
    long: (c, k) => `الرمز المكتوب فيه ${k} أرقام، ويبدأ بالبند ${c}. تحقق من البقية في موقع الجمارك.`,
    start: (c, n) => `عدد البنود التي تبدأ بـ ${c}: ${n}.`, none: (c) => `لا يوجد بند يبدأ بـ ${c} في التعريفة التي قُرئت في 31 ديسمبر 2026.`,
    zero: (h) => `يبدو أن صفراً ضاع من بداية الرمز: ${h} موجود في التعريفة. كثيراً ما تحذفه جداول الحساب.`, big: 'لا يزيد الرمز الجمركي الجزائري على 10 أرقام.',
    link: 'الرموز الكاملة في موقع الجمارك', ch: 'الفصل', sec: 'القسم', posn: (n) => `عدد البنود: ${n}`, open: 'افتح كل الأقسام', close: 'أغلق كل الأقسام', cut: 'النص مقطوع في موقع الجمارك',
    listT: 'كل البنود، قسماً قسماً', listP: 'أسماء الأقسام والفصول بالعربية من ترجمتنا. أما نصوص البنود فبالفرنسية، كما ينشرها موقع الجمارك.',
    download: 'تحميل القائمة', free2: 'الرمز، والنص بالفرنسية، والنص بالإنجليزية، والفصل، والقسم، ورابط صفحة الجمارك. الرموز محفوظة كنص حتى يبقى الصفر في 0901. يمكن إعادة استعمالها مع رابط إلى هذه الصفحة.',
    hRead: 'كيف تقرأ رمزاً من 10 أرقام', pRead: 'لنأخذ هاتفاً ذكياً. في موقع الجمارك، يضم البند 8517 الرمز 8517139000.',
    parts: [['85', 'الفصل', 'الآلات والأجهزة الكهربائية.'], ['8517', 'البند، 4 أرقام', 'الهواتف وأجهزة الاتصال.'], ['851713', 'البند الفرعي، 6 أرقام', 'الهواتف الذكية. إلى هنا يتبع الرمز التصنيف العالمي.'], ['8517139000', 'الرمز الجزائري، 10 أرقام', '«غيرها». أما الرمز المجاور 8517131000 فيخص المجموعات الموجهة إلى صناعات التركيب.']],
    pRead2: ['تأتي الأرقام الستة الأولى من النظام المنسق (SH) الذي تضعه ', ['المنظمة العالمية للجمارك', U.hs], '. وتقول المنظمة إن أكثر من 200 دولة واقتصاد تستعمله. أما الأرقام الأربعة الأخيرة فخاصة بالجزائر. لذلك يفيدك الرمز المكتوب في فاتورة صينية أو فرنسية في البداية، لا في النهاية.'],
    hRate: 'والحقوق الجمركية؟', pRate: [
      ['لا تعطي هذه الصفحة أي نسبة. بحسب ', ['موقع الجمارك', U.esp], '، يحدد الرمز الحقوق والرسوم الواجب دفعها والإجراءات المطلوبة. وتتغير النسب مع النصوص. اقرأها في الصفحة الرسمية للرمز، في اليوم الذي تحتاج إليها فيه.'],
      ['إذا شككت في التصنيف، يمكنك أن تطلب من الجمارك تصنيف منتجك قبل التصريح به. هذه هي ', ['المعلومة التعريفية الملزمة (RTC)', U.rtcf], '، ولها استمارة خاصة. وتجد الأجوبة السابقة في ', ['بحث مفتوح للجميع', U.rtc], '، بالرمز أو بالكلمة. كما تنشر الجمارك ', ['مجموعة قرارات التصنيف لسنة 2025', U.rec], '.'],
    ],
    hNew: 'ما الذي يتغير، ومتى', cNew: ['التاريخ', 'ما الذي يتغير'], news: [
      ['1 جانفي 2022', ['تدمج التعريفة الجزائرية ', ['النظام المنسق لسنة 2022', U.a22], '، وفيه 351 مجموعة تعديلات.']],
      ['1 مارس 2023', ['إعادة تنظيم بنود فرعية وطنية. وتنشر الجمارك ', ['مذكرة وجدول مطابقة', U.a23], '.']],
      ['1 جانفي 2024', ['إعادة تنظيم جديدة، مع ', ['مذكرتها وجدولها', U.a24], '.']],
      ['1 جانفي 2028', ['يبدأ العمل بـ', ['النظام المنسق لسنة 2028', U.a28], '. وتعلن المنظمة العالمية للجمارك إنشاء 428 بنداً فرعياً وحذف 172 مقارنة بسنة 2022.']],
    ],
    pNew: ['بحسب الجمارك الجزائرية، تُدمج المادة 11 من قانون الجمارك هذه التعديلات العالمية في التعريفة، في التاريخ الذي تحدده التوصية. لذلك يجب أن تكون قاعدة المنتجات جاهزة قبل 1 جانفي 2028. وقد تكون تعديلات وطنية أخرى صدرت منذ 2024 ولم نعثر عليها.'],
    hDev: 'وضع الرموز الجمركية في برنامج', pDev: 'متجر إلكتروني يستورد، أو برنامج ERP، أو برنامج لوكيل عبور أو للمخزون: ينتهي الرمز الجمركي دائماً في بطاقة المنتج. هذا ما نخطط له.',
    dev: [
      ['نص، لا عدد', 'رمز القهوة هو 0901. إذا حُفظ كعدد صار 901 ووقع في فصل خاطئ. ويقع Excel في هذا الخطأ عند فتح ملف CSV.'],
      ['تاريخ بداية وتاريخ نهاية', 'قد يختفي رمز. يجب أن تحتفظ الفاتورة القديمة برمزها، وألا يُقترح على منتج جديد.'],
      ['طولان في خانتين', '6 أرقام للحديث مع المورّد، و10 أرقام للتصريح في الجزائر. احتفظ بالاثنين.'],
      ['شخص يؤكد', 'البرنامج يقترح والشخص يختار. احتفظ باسمه وبالتاريخ وبالسبب.'],
      ['مرجع الجمارك', 'إذا أجابتك الجمارك عن منتج، فاحفظ المرجع وتاريخي صلاحيته بجانب الرمز.'],
      ['لا نسبة بلا تاريخ', 'النسبة المنسوخة تتقادم دون إنذار. سجّل تاريخ قراءتها وعنوان الصفحة، أو لا تسجّلها.'],
      ['البحث بكلمات الزبون', 'لا أحد يكتب العبارة الرسمية الطويلة. أضف كلماتك: هاتف، موبايل، smartphone.'],
      ['التنظيف قبل الاستيراد', 'تفقد النصوص الفرنسية في التعريفة المنشورة بعض علاماتها، وتظهر مكانها علامة استفهام. صحّح النصوص قبل عرضها.'],
    ],
    js: 'تقسيم رمز بلغة JavaScript', jsP: 'تستعمل الدالة ملف JSON الموجود في هذه الصفحة. تحتفظ بالصفر الأول، وترفض الطول المستحيل، وتجد البند.',
    pub: ['هل تصلك قائمة منتجاتك في ملف Excel؟ اقرأ ', ['كيف تستورد ملفاً دون تعطيل التطبيق', XLS], '. هل تبيع على الإنترنت؟ انظر ', ['دليل موقع التجارة الإلكترونية', ECOM], '.'],
    sym: 'تبني Symloop برمجيات حسب الطلب ومنصات ويب وتطبيقات iOS وAndroid وأنظمة ذكاء اصطناعي، من الجزائر العاصمة وسطيف. توافق على نطاق عمل مكتوب قبل البدء، وترى عرضاً تجريبياً كل أسبوعين، وتكون الشيفرة والحسابات باسمك.', cta: 'تحدث معنا عن مشروعك',
    faqT: 'أسئلة متكررة',
    faq: [
      ['كم رقماً في الرمز الجمركي في الجزائر؟', 'عشرة أرقام. الستة الأولى تتبع التصنيف العالمي (SH)، والأربعة الأخيرة جزائرية.'],
      ['أين أقرأ التعريفة الجمركية الجزائرية على الإنترنت؟', 'في موقع المديرية العامة للجمارك، ركن «Tarif douanier». تنزل فيه من القسم إلى الفصل ثم البند. وكل نتيجة في هذه الصفحة تقود إليه مباشرة. نصوص الموقع بالفرنسية.'],
      ['هل يمكن تحميل التعريفة الجمركية الجزائرية في ملف Excel؟', `تعطيك هذه الصفحة ${NH} بنداً من 4 أرقام في ملفات Excel وCSV وJSON. ولا تحتوي على الرموز الكاملة ولا على النسب، فهي تُقرأ في موقع الجمارك.`],
      ['ما الفرق بين رمز SH والرمز الجمركي الجزائري؟', 'رمز SH من ستة أرقام ويُستعمل في العالم كله. والرمز الجزائري يأخذ هذه الأرقام الستة ويضيف إليها أربعة.'],
      ['ما الرمز الجمركي لهاتف أو لباس أو مستحضر تجميل؟', 'الهواتف في البند 8517. والألبسة في الفصل 61 (المصنّرة) والفصل 62 (غير المصنّرة). ومستحضرات التجميل والكريمات في البند 3304، والعطور في البند 3303.'],
      ['هل رمز المورّد صالح في الجزائر؟', 'قد ترشدك أرقامه الستة الأولى إذا كان يستعمل الطبعة نفسها من النظام المنسق. أما البقية فتخص بلده. تحقق دائماً من الرمز الكامل في التعريفة الجزائرية.'],
      ['من يقرر الرمز الصحيح؟', 'الجمارك. تعطي هذه الصفحة مؤشراً، لا تصنيفاً. في حالة منتج صعب، اسأل الجمارك أو وكيلاً لدى الجمارك.'],
    ],
    method: 'الطريقة', methodP: [
      ['قرأنا ', ['التعريفة المنشورة في موقع الجمارك الجزائرية', U.tarif], ` في 31 ديسمبر 2026: الأقسام أولاً وعددها ${NS}، ثم كل فصل. ومن هذه الصفحات تأتي البنود، وعددها ${NH}. وفي الموقع سبعة أسطر لا تقود إلى أي رمز، فتركناها جانباً: 2848 و4108 و4109 و4110 و4111 و6908 و8469.`],
      ['يعرض الموقع النصوص الفرنسية دون بعض علاماتها. أعدنا هذه العلامات وصححنا بعض الأخطاء المطبعية الواضحة بمقارنة كل نص مع ', ['المدونة المشتركة للاتحاد الأوروبي لسنة 2023', U.cn], `، المبنية على الطبعة العالمية نفسها. وعدد النصوص المقطوعة في الموقع ${NCUT}، وتنتهي هنا بثلاث نقاط.`],
      ['تأتي النصوص الإنجليزية من ', ['قائمة الأمم المتحدة للنظام المنسق 2022', U.un], ' وهي مختصرة. وأسماء الأقسام والفصول بالعربية من ترجمتنا، ولم تصدر عن الجمارك. وأضفنا إلى البحث كلمات من الحياة اليومية، مثل «ثلاجة» و«مكيف».'],
    ],
    limits: 'الحدود', limitsP: [['هذه الصفحة ليست وثيقة رسمية، ولا تعوّض التصريح ولا وكيل العبور ولا جواب الجمارك.'], ['قد تتغير التعريفة بعد 31 ديسمبر 2026. الصفحة الرسمية هي المرجع.'], ['قد يدخل المنتج الواحد في بندين حسب مادته أو استعماله أو تغليفه. تحسم ذلك قواعد التصنيف وملاحظات الفصول، وهي غير منقولة هنا.']],
    fix: 'الإبلاغ عن خطأ', fixP: 'هل رمز أو نص خاطئ؟ راسلنا مع رابط صفحة الجمارك.',
    related: [['واجهات التوصيل والدفع في الجزائر', '/api-livraison-paiement-algerie/'], ['برامج تسيير المخزون', '/logiciels-gestion-de-stock-algerie/'], ['برامج ERP في الجزائر', '/logiciels-erp-algerie/'], ['المخطط المحاسبي الجزائري في Excel', '/plan-comptable-algerien-scf-liste-comptes-arabe-francais-excel-json/'], ['البرمجيات والتطبيقات: ما تبنيه Symloop', '/services/software-engineering/'], ['كل قوائمنا المتحقق منها', '/tech-algerie/']], home: 'الرئيسية',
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
const CSS = `.un-f{min-height:52px;padding:0 14px;font-size:17px;color:#fff;background:#0f0f0f;border:1px solid rgba(255,255,255,.4);border-radius:6px;width:100%;font-family:inherit}.un-f:focus-visible,.un-b:focus-visible,.pc-d summary:focus-visible,.td-c a:focus-visible{outline:2px solid #E9CD86;outline-offset:2px}.un-b{min-height:46px;padding:0 16px;border-radius:6px;border:1px solid rgba(255,255,255,.4);background:none;color:#fff;font:inherit;font-size:16px;cursor:pointer}.pc-l{list-style:none;margin:0;padding:0}.pc-l li{display:grid;grid-template-columns:64px minmax(0,1fr);gap:0 14px;align-items:baseline;padding:10px 0;border-bottom:1px solid rgba(255,255,255,.1);font-size:16px;line-height:1.5}.pc-n{font-variant-numeric:tabular-nums;unicode-bidi:isolate;direction:ltr;text-align:left}[dir=rtl] .pc-n{text-align:right}.pc-l p{margin:3px 0 0;font-size:14.5px;line-height:1.55;color:rgba(255,255,255,.7)}.pc-d{border-top:1px solid rgba(255,255,255,.2)}.pc-d:last-of-type{border-bottom:1px solid rgba(255,255,255,.2)}.pc-d summary{display:flex;gap:14px;align-items:baseline;min-height:58px;padding:16px 0;cursor:pointer;font-size:18px;list-style:none}.pc-d summary::-webkit-details-marker{display:none}.pc-d summary::after{content:'+';margin-inline-start:auto;font-size:22px;line-height:1;color:#E9CD86}.pc-d[open] summary::after{content:'−'}.pc-d summary small{font-size:14.5px;color:rgba(255,255,255,.7);white-space:nowrap}.td-c{margin:0;padding:22px 0 8px;font-size:17px;font-weight:600;line-height:1.45}.td-c a{display:inline-block;padding:6px 0;font-weight:400;font-size:15px}@media(max-width:760px){.pc-l li{grid-template-columns:48px minmax(0,1fr);gap:0 10px}.pc-d summary{flex-wrap:wrap;position:relative;padding-inline-end:34px;gap:2px 10px}.pc-d summary::after{position:absolute;inset-inline-end:0;top:18px}.pc-d summary small{flex-basis:100%}}`;
const A = { color: '#fff', textDecoration: 'underline', textDecorationColor: 'rgba(255,255,255,.4)', textUnderlineOffset: 3 };
const PRE = { margin: '12px 0 26px', padding: 18, background: '#0f0f0f', border: '1px solid rgba(255,255,255,.16)', borderRadius: 6, overflowX: 'auto', fontSize: 14, lineHeight: 1.7, textAlign: 'left' };
const H3 = { fontSize: 19, fontWeight: 500, margin: '28px 0 8px' };
const TB = { width: '100%', borderCollapse: 'collapse', maxWidth: 860 };
// Latin names inside Arabic sentences stay left to right
const ltr = (s) => s.split(/(Tarif douanier|Symloop|smartphone|Android|Excel|JSON|CSV|JavaScript|ERP|RTC|iOS|SH)/).map((x, i) => (i % 2 ? <bdi key={i} dir="ltr" style={{ whiteSpace: 'nowrap' }}>{x}</bdi> : x));

export default function Page({ locale, list }) {
  const L = ['fr', 'en', 'ar'].includes(locale) ? locale : 'fr';
  const t = T[L]; const rtl = L === 'ar'; const main = L === 'en' ? 'en' : 'fr';
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(false);
  const [full, setFull] = useState(null);
  // the wording in the other language is fetched the first time the search is used
  const load = () => { if (!full) import('../data/sources/algeria-customs-tariff-headings').then((m) => setFull(m.HEADINGS)).catch(() => {}); };
  const rows = useMemo(() => (full ? full.map(([c, fr, en]) => [c, main === 'en' ? en : fr, words(`${fr} ${en}`), main === 'en' ? fr : en]) : list.map(([c, x]) => [c, x, words(x), ''])), [full, list, main]);
  const r = useMemo(() => search(q, rows), [q, rows]);
  const base = `https://symloop.com${L === 'en' ? '' : `/${L}`}/${SLUG}/`;
  const flat = (x) => x.map((y, i) => (typeof y === 'string' ? <span key={i}>{ltr(y)}</span> : y[1][0] !== '/' ? <a key={y[1]} href={y[1]} rel="noopener" target="_blank" style={A}>{ltr(y[0])}</a> : <Link key={y[1]} href={y[1]} style={A}>{y[0]}</Link>));
  const shown = r.list.slice(0, MAX);
  const say = { all: () => t.all, words: () => t.count(r.k, r.k > MAX ? MAX : 0), chap: () => t.chap(r.c, r.k), pos: () => t.pos(r.c), long: () => t.long(r.h, r.c.length), start: () => t.start(r.c, r.k), none: () => t.none(r.c.slice(0, 4)), zero: () => t.zero(r.h), big: () => t.big }[r.kind]();
  const by = useMemo(() => { const m = {}; list.forEach((x) => { (m[x[0].slice(0, 2)] = m[x[0].slice(0, 2)] || []).push(x); }); return m; }, [list]);
  const dir = main === 'fr' && rtl ? { lang: 'fr', dir: 'ltr', style: { textAlign: 'right' } } : {};
  const structuredData = [
    { '@context': 'https://schema.org', '@type': 'Dataset', name: t.title, description: t.seoDescription, url: base, inLanguage: ['fr', 'en', 'ar'], dateModified: VERIFIED_ON, isAccessibleForFree: true, license: `https://symloop.com/fr/${SLUG}/`, spatialCoverage: { '@type': 'Country', name: 'Algeria' }, creator: { '@type': 'Organization', name: 'Symloop', url: 'https://symloop.com/' }, isBasedOn: [U.tarif], distribution: FILES.map(([n, f, k]) => ({ '@type': 'DataDownload', name: n, encodingFormat: k, contentUrl: `https://symloop.com${f}` })) },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: t.faq.map(([a, b]) => ({ '@type': 'Question', name: a, acceptedAnswer: { '@type': 'Answer', text: b } })) },
  ];
  return (
    <>
      <SEO title={t.seoTitle} description={t.seoDescription} keywords={t.keywords} type="article" structuredData={structuredData} localBusiness={false} breadcrumbs={[{ name: t.home, url: 'https://symloop.com/' }, { name: t.title, url: base }]} />
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <main dir={rtl ? 'rtl' : 'ltr'} style={S.main}>
        <article style={S.wrap}>
          <h1 style={S.h1}>{t.title}</h1>
          <p style={S.lead}>{ltr(t.lead)}</p>
          <div style={S.meta}><span>{t.verified} <time dateTime={VERIFIED_ON}>{DATE[L]}</time></span><span>{t.nb}</span><span>{t.by}</span></div>

          <section id="chercher" style={{ margin: '36px 0 0', maxWidth: 760 }}>
            <label htmlFor="uq" style={{ display: 'block', margin: '0 0 8px', fontSize: 17 }}>{t.search}</label>
            <input id="uq" className="un-f" type="search" dir="auto" value={q} onFocus={load} onChange={(e) => { load(); setQ(e.target.value); }} autoComplete="off" autoCapitalize="none" spellCheck={false} />
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, margin: '10px 0 0' }}>{t.try.map((x) => (<button key={x} type="button" className="un-b" onClick={() => { load(); setQ(x); }}><bdi>{x}</bdi></button>))}</div>
            <p role="status" style={{ ...S.p, margin: '18px 0 4px' }}>{say}</p>
            <p style={{ ...S.small, fontSize: 14 }}>{t.local}</p>
            {shown.length ? <ul id="resultats" className="pc-l" style={{ marginTop: 14 }}>{shown.map(([c, x, , o]) => (<li key={c}><span className="pc-n">{c}</span><div><div {...dir}>{x}</div>{o ? <p lang={main === 'en' ? 'fr' : 'en'} dir="ltr" style={{ textAlign: rtl ? 'right' : 'left' }}>{o}</p> : null}<p>{t.ch} {c.slice(0, 2)}{L === 'fr' ? '\u00a0' : ''}: {CH.get(c.slice(0, 2))[AT[L]]}</p><p><a href={codes(c)} rel="noopener" target="_blank" style={{ ...A, display: 'inline-block', padding: '5px 0' }}>{t.link}</a></p></div></li>))}</ul> : null}
          </section>

          <section id="liste" style={{ maxWidth: 860 }}><h2 style={S.h2}>{t.listT}</h2>{t.listP ? <p style={S.p}>{t.listP}</p> : null}
            <button type="button" className="un-b" aria-expanded={open} onClick={() => setOpen(!open)} style={{ margin: '0 0 18px' }}>{open ? t.close : t.open}</button>
            {SECTIONS.map((s) => { const ch = CHAPTERS.filter((c) => c[1] === s[0]); return (
              <details key={`${s[0]}${open}`} id={`section-${s[0]}`} className="pc-d" open={open}><summary><span>{Number(s[0])}. {s[ST[L]]}</span><small>{t.posn(ch.reduce((n, c) => n + by[c[0]].length, 0))}</small></summary>
                {ch.map((c) => (<div key={c[0]} id={`chapitre-${c[0]}`}><h3 className="td-c">{t.ch} {c[0]}{L === 'fr' ? '\u00a0' : ''}: {c[AT[L]]} <a href={page(c[0])} rel="noopener" target="_blank" style={A}><bdi dir="ltr">douane.gov.dz</bdi></a></h3><ul className="pc-l">{by[c[0]].map(([h, x]) => (<li key={h}><span className="pc-n">{h}</span><div {...dir}>{x}</div></li>))}</ul></div>))}
              </details>
            ); })}
          </section>

          <div style={{ margin: '40px 0 0' }}>
            <strong style={{ fontWeight: 500, fontSize: 17 }}>{t.download}</strong>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, margin: '12px 0 10px' }}>{FILES.map(([n, f]) => (<a key={f} href={f} download style={S.btn}>{n}</a>))}</div>
            <p style={{ ...S.small, fontSize: 14.5, maxWidth: 720 }}>{ltr(t.free2)}</p>
          </div>

          <section id="dix-chiffres"><h2 style={S.h2}>{t.hRead}</h2><p style={S.p}>{t.pRead}</p>
            <dl style={{ margin: '22px 0 20px', maxWidth: 760 }}>{t.parts.map(([a, b, c]) => (<div key={a} style={{ padding: '12px 0', borderBottom: '1px solid rgba(255,255,255,.1)' }}><dt style={{ fontSize: 17, display: 'flex', flexWrap: 'wrap', gap: '0 14px' }}><bdi dir="ltr" style={{ color: GOLD, fontVariantNumeric: 'tabular-nums' }}>{a}</bdi><span>{b}</span></dt><dd style={{ margin: '3px 0 0', fontSize: 16, lineHeight: 1.6, color: 'rgba(255,255,255,.78)' }}>{c}</dd></div>))}</dl>
            <p style={S.p}>{flat(t.pRead2)}</p></section>

          <section id="droits"><h2 style={S.h2}>{t.hRate}</h2>{t.pRate.map((x, i) => (<p key={i} style={S.p}>{flat(x)}</p>))}</section>

          <section id="changements"><h2 style={S.h2}>{t.hNew}</h2>
            <table style={TB}><thead><tr>{t.cNew.map((x) => (<th key={x} scope="col" style={S.th}>{x}</th>))}</tr></thead><tbody>{t.news.map(([a, b]) => (<tr key={a}><td style={{ ...S.td, color: '#fff', minWidth: 104 }}>{a}</td><td style={S.td}>{flat(b)}</td></tr>))}</tbody></table>
            <p style={{ ...S.p, marginTop: 20 }}>{flat(t.pNew)}</p></section>

          <section id="logiciel-ou-application"><h2 style={S.h2}>{t.hDev}</h2><p style={S.p}>{ltr(t.pDev)}</p>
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
  const { HEADINGS } = await import('../data/sources/algeria-customs-tariff-headings');
  return { props: { locale: locale || 'fr', list: HEADINGS.map(([c, fr, en]) => [c, locale === 'en' ? en : fr]), ...(await serverSideTranslations(locale || 'fr', ['common'])) } };
}
