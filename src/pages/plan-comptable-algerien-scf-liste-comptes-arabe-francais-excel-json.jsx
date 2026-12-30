// /plan-comptable-algerien-scf-liste-comptes-arabe-francais-excel-json/ — source page: the Algerian chart of accounts (SCF), 343 lines of the official gazette in French and Arabic with an English
// translation, a search by number or word in the browser, Excel, CSV and JSON files. FR / EN / AR. Data: src/data/sources/algeria-chart-of-accounts-scf.js.
import { useMemo, useState } from 'react';
import Link from 'next/link';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SEO from '../components/SEO';
import { ACCOUNTS, VERIFIED_ON } from '../data/sources/algeria-chart-of-accounts-scf';

const SLUG = 'plan-comptable-algerien-scf-liste-comptes-arabe-francais-excel-json';
const ERP = '/blog/logiciel-erp-algerie-2027-une-seule-base-achats-stock-production-ventes-quand-il-en-faut-un-par-quels-modules-commencer-deploiement-par-vagues/';
const INTEG = '/blog/integrer-logiciel-existant-api-algerie-2027-comptabilite-erp-caisse-webhooks-exports-sans-api/';
const MIGR = '/blog/migrer-vieux-logiciel-de-gestion-algerie-2027-windev-access-excel-vers-plateforme-web-mobile-sans-arreter/';
const F = '/data/plan-comptable-algerie-scf';
const FILES = [['Excel', `${F}.xlsx`, 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'], ['CSV', `${F}.csv`, 'text/csv'], ['JSON', `${F}.json`, 'application/json']];
const JO = 'https://www.joradp.dz/FTP';
const U = {
  jf: `${JO}/JO-FRANCAIS/2009/F2009019.pdf`, ja: `${JO}/JO-ARABE/2009/A2009019.pdf`, d110: `${JO}/JO-FRANCAIS/2009/F2009021.pdf`, d110a: `${JO}/JO-ARABE/2009/A2009021.pdf`,
  etat: 'https://www.algerie360.com/lancement-du-nouveau-plan-comptable-de-letat-algerien-en-2025/',
  kpmg: 'https://assets.kpmg.com/content/dam/kpmgsites/dz/pdf/newsletter/nouveau-plan-comptes-bancaire.pdf.coredownload.inline.pdf',
  onca: 'https://onca.dz/plan-comptable',
  pcg: 'https://www.anc.gouv.fr/files/anc/files/1_Normes_fran%C3%A7aises/Plans%20comptables/2026/PCG--1er-janvier-2026.pdf',
};
const AT = { fr: 1, ar: 2, en: 3 };
const BY = new Map(ACCOUNTS.map((a) => [a[0], a]));
const AVAIL = ACCOUNTS.filter((a) => a[1] === '(disponible)').map((a) => a[0]);
const len = (n) => ACCOUNTS.filter((a) => a[0].length === n).length;
const [N2, N3, N4, NA] = [len(2), len(3), len(4), AVAIL.length];
const CLASSES = ['1', '2', '3', '4', '5', '6', '7'];
// same number, other meaning in the French general chart of accounts (1 January 2026)
const PCG = {
  13: { fr: 'Subventions d’investissement', en: 'Investment grants', ar: 'إعانات الاستثمار' },
  207: { fr: 'Fonds commercial', en: 'Business goodwill (fonds commercial)', ar: 'المحل التجاري' },
  37: { fr: 'Stocks de marchandises', en: 'Inventories of goods for resale', ar: 'مخزونات البضائع' },
  481: { fr: 'Frais d’émission des emprunts', en: 'Loan issue costs', ar: 'مصاريف إصدار الاقتراضات' },
  607: { fr: 'Achats de marchandises', en: 'Purchases of goods for resale', ar: 'مشتريات البضائع' },
  63: { fr: 'Impôts, taxes et versements assimilés', en: 'Taxes, duties and similar payments', ar: 'الضرائب والرسوم والمدفوعات المماثلة' },
  64: { fr: 'Charges de personnel', en: 'Personnel expenses', ar: 'أعباء المستخدمين' },
  707: { fr: 'Ventes de marchandises', en: 'Sales of goods for resale', ar: 'مبيعات البضائع' },
  71: { fr: 'Production stockée (ou déstockage)', en: 'Change in inventories of own production', ar: 'الإنتاج المخزن أو المنتقص من المخزون' },
  72: { fr: 'Production immobilisée', en: 'Capitalised production', ar: 'الإنتاج المثبت' },
};
const TRAPS = ['13', '207', '37', '481', '607', '63', '64', '707', '71', '72'];
// everyday words added by us, for the search only
const WORDS = { 445: 'TVA VAT', 421: 'salaire salaires paie salary payroll wages راتب رواتب', 631: 'salaire salaires paie salary payroll wages راتب رواتب', 613: 'loyer loyers rent كراء إيجار', 626: 'téléphone internet telephone phone هاتف', 207: 'goodwill', 519: 'découvert overdraft', 401: 'supplier vendor vendors مورد', 411: 'client customer زبون', 167: 'leasing crédit-bail', 512: 'bank بنك', 213: 'bâtiment bâtiments', 2813: 'bâtiment bâtiments', 2913: 'bâtiment bâtiments' };
const SKIP = new Set(['de', 'du', 'des', 'd', 'la', 'le', 'les', 'l', 'et', 'ou', 'en', 'sur', 'a', 'of', 'the', 'and', 'or', 'on', 'to', 'for', 'compte', 'comptes', 'account', 'accounts', 'حساب', 'حسابات']);
const words = (s) => s.normalize('NFD').replace(/[\u0300-\u036f\u064B-\u065F]/g, '').replace(/œ/g, 'oe').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').toLowerCase().split(/[^\p{L}\p{N}]+/u).filter((x) => x && !SKIP.has(x)).map((x) => x.replace(/^(وال|بال|ال|لل)(?=.{3})/, '').replace(/^([a-z]{3,})s$/, '$1').replace(/^([\u0600-\u06ff]{3,}?)(ون|ين|ات|و|ه)$/, '$1'));
const HAY = ACCOUNTS.map((a) => words(`${a[1]} ${a[2]} ${a[3]} ${WORDS[a[0]] || ''}`));
const up = (c) => { const r = []; for (let n = c.slice(0, -1); n; n = n.slice(0, -1)) if (BY.has(n)) r.unshift(n); return r; };
const search = (raw) => {
  const s = raw.trim().replace(/[٠-٩]/g, (x) => '٠١٢٣٤٥٦٧٨٩'.indexOf(x));
  if (!s) return { kind: 'all', list: [] };
  const c = /^[\d\s.]+$/.test(s) ? s.replace(/[\s.]/g, '') : null;
  if (c) {
    if (!BY.has(c[0])) return { kind: 'free', c, list: [] };
    const above = up(c); const under = ACCOUNTS.filter((a) => a[0] !== c && a[0].startsWith(c)).map((a) => a[0]);
    if (BY.has(c)) return { kind: 'yes', c, k: under.length, list: [...above, c, ...under] };
    return { kind: c.length === 2 ? 'gap' : 'own', c, p: above[above.length - 1], list: above };
  }
  const q = words(raw); if (!q.length) return { kind: 'words', list: [] };
  const by = (f) => ACCOUNTS.filter((_, i) => q.every((x) => HAY[i].some((y) => f(x, y)))).map((a) => a[0]);
  const whole = by((x, y) => y === x);
  return { kind: 'words', list: whole.length && !/[\u0600-\u06ff]/.test(raw) ? whole : by((x, y) => y.startsWith(x)) };
};
const JS = `// LIST = the "accounts" array of plan-comptable-algerie-scf.json
const byCode = new Map(LIST.map(a => [a.code, a]));

function officialAccount(number) {
  for (let n = String(number).trim(); n; n = n.slice(0, -1))
    if (byCode.has(n)) return byCode.get(n);
  return null; // classes 0, 8 and 9 are left free by the text
}`;
const DATE = { fr: '30 décembre 2026', en: '30 December 2026', ar: '30 ديسمبر 2026' };

const T = {
  fr: {
    seoTitle: 'Plan comptable algérien (SCF) : liste des comptes, Excel et arabe',
    seoDescription: 'Plan comptable algérien du SCF : les 343 lignes du Journal officiel en français et en arabe, recherche par numéro ou par mot, fichiers Excel, CSV et JSON.',
    keywords: 'plan comptable algérien, plan comptable scf, plan comptable scf excel, plan comptable algérien en arabe, nomenclature comptable scf algérie, liste des comptes scf, مدونة الحسابات scf',
    title: 'Plan comptable algérien (SCF) : la liste des comptes en français et en arabe',
    lead: `Le plan comptable algérien du système comptable financier (SCF) compte 7 classes, ${N2 - NA} comptes à deux chiffres, ${N3} à trois chiffres et ${N4} à quatre chiffres. En voici la liste, prise dans les éditions française et arabe du Journal officiel du 25 mars 2009.`,
    verified: 'Vérifié le', by: 'Page publiée par Symloop, société de logiciels', nb: 'Texte : arrêté du 26 juillet 2008',
    search: 'Numéro de compte, ou mot en français, en arabe ou en anglais', try: ['512', 'fournisseurs', '707'],
    local: 'La recherche se fait dans votre navigateur. Rien n’est envoyé.',
    all: `${ACCOUNTS.length} lignes, rangées par classe.`,
    count: (n) => (n === 0 ? 'Aucun compte ne contient ces mots.' : n === 1 ? '1 compte trouvé.' : `${n} comptes trouvés.`),
    yes: (c, k) => `${c} est dans la liste${k ? `, avec ${k} ${k > 1 ? 'subdivisions' : 'subdivision'}` : ''}. Sa classe et ses comptes parents sont rappelés.`,
    own: (c, p) => `${c} n’est pas dans la liste. Le compte officiel le plus proche est ${p}. Une entité peut ouvrir ses propres subdivisions.`,
    gap: (c) => `${c} n’apparaît pas dans le texte. À deux chiffres, seuls les numéros du cadre comptable existent.`,
    free: (c) => `La classe ${c} n’est pas utilisée par ce plan. Le texte la laisse libre, par exemple pour la comptabilité de gestion.`,
    avail: 'Le texte laisse ce numéro disponible.', pcg: (x) => `Dans le plan français, ce numéro désigne : ${x}.`, ar262: 'Imprimé 261 dans l’édition arabe.',
    cls: 'Classe', lines: (n) => `${n} lignes`, open: 'Ouvrir les sept classes', close: 'Fermer les sept classes',
    download: 'Télécharger le plan comptable', free2: 'Numéro, libellé en français, en arabe et en anglais, classe, compte parent, statut. Dans Excel, les numéros sont enregistrés comme du texte. Libre de réutilisation, avec un lien vers cette page.',
    hRule: 'Ce qui est obligatoire et ce qui est proposé', pRule: [
      ['Le ', ['Journal officiel n° 19 du 25 mars 2009', U.jf], ' distingue deux niveaux. Les comptes à deux chiffres forment le cadre comptable. Il s’applique à toutes les entités, quelles que soient leur activité et leur taille, sauf dispositions spécifiques (point 312-1).'],
      ['Les comptes à trois chiffres ou plus sont une nomenclature « également proposée ». Chaque entité établit au moins un plan adapté à son activité, et peut ouvrir toutes les subdivisions dont elle a besoin.'],
      [`Les classes 1 à 5 servent au bilan, les classes 6 et 7 à la gestion. ${NA} numéros à deux chiffres sont laissés disponibles : ${AVAIL.join(', ')}. Le 71 n’apparaît pas du tout. Les classes 0, 8 et 9 restent libres pour la comptabilité de gestion, les engagements hors bilan ou des opérations particulières.`],
    ],
    hNew: 'Y a-t-il un nouveau plan comptable en Algérie ?', pNew: [
      ['Pour les entreprises, nous n’avons trouvé aucun texte qui remplace cette nomenclature au 30 décembre 2026. Notre recherche peut être incomplète : posez la question à votre comptable avant un changement de logiciel.'],
      ['Deux autres plans ont changé, et on les confond souvent avec celui-ci. L’État applique un nouveau plan depuis le 2 janvier 2025, selon ', ['Algérie360', U.etat], '. Les banques et établissements financiers ont le leur, fixé par le règlement n° 25-07 du 24 juillet 2025, que présente ', ['une note de KPMG', U.kpmg], '.'],
      ['Pour les définitions et des sous-comptes plus détaillés, l’Organisation nationale des comptables agréés publie ', ['son propre plan de comptes SCF', U.onca], ', à consulter en ligne.'],
    ],
    hPcg: 'Plan français et plan algérien : les mêmes numéros, un autre sens', pPcg: ['Un logiciel conçu pour la France peut accepter les numéros algériens et les ranger au mauvais endroit. Voici dix numéros à vérifier. La colonne française vient du ', ['plan comptable général au 1er janvier 2026', U.pcg], '.'], cPcg: ['Numéro', 'Algérie (SCF)', 'France (PCG)'], none: 'Absent de la liste',
    pPcg2: 'Les classes 63 et 64 sont inversées : les salaires français arrivent dans les impôts algériens. Les ventes de marchandises sont au 700 en Algérie et au 707 en France.',
    hDev: 'Mettre ce plan comptable dans un logiciel', pDev: 'Un ERP, une caisse ou un logiciel de paie finit toujours par écrire dans ces comptes. Voici ce que nous prévoyons.',
    dev: [
      ['Le numéro est un texte', 'On n’additionne pas des numéros de compte. En texte, l’ordre est le bon : 10, 101, 103, 11. En nombre, 101 passe après 79.'],
      ['Le parent se lit dans le numéro', '2813 est sous 281, puis 28, puis 2. Il suffit d’enlever le dernier chiffre jusqu’à trouver un compte.'],
      ['Deux sortes de comptes', 'Marquez ce qui vient du texte et ce que l’entreprise a ajouté. Une mise à jour de la liste ne doit jamais effacer un compte ajouté.'],
      ['Un compte utilisé ne se supprime pas', 'Il se ferme à une date. Les écritures passées gardent leur compte et son libellé.'],
      ['Refuser les numéros disponibles', 'Un compte 14 ou 55 n’a pas de nom dans le texte. S’il arrive par un import, une personne doit décider.'],
      ['Deux langues, une seule clé', 'L’édition arabe imprime deux fois 261. Le second correspond au 262 du français. Une base qui prend l’arabe seul perd un compte.'],
      ['Ne pas chercher par libellé', '« Autres approvisionnements » est au 32 et au 602. « Quote-part de résultat sur opérations faites en commun » est au 655 et au 755.'],
      ['Une table de correspondance', 'Entre l’article vendu et le compte, le comptable doit pouvoir changer une règle sans appeler le développeur.'],
    ],
    hDec: 'Ce que le décret 09-110 demande à un logiciel de comptabilité', pDec: ['Le ', ['décret exécutif n° 09-110 du 7 avril 2009', U.d110], ' fixe les conditions d’une comptabilité tenue sur ordinateur. En voici l’essentiel avec nos mots, et le numéro de l’article à relire.'],
    dec: [
      ['5', 'Chaque écriture porte son origine, son contenu, son compte et la référence de la pièce.'],
      ['6 et 13', 'Une écriture validée ne se modifie plus et ne se supprime plus. Après la clôture, on consulte et on imprime.'],
      ['8 et 9', 'Le logiciel fait ce que dit sa documentation, sans fonction cachée. L’éditeur s’engage sur la conformité.'],
      ['12', 'Débit et crédit sont contrôlés avant et après la saisie. Un journal centralisateur sort au moins chaque mois.'],
      ['14', 'Les comptes de bilan se rouvrent automatiquement, conformes au bilan de clôture.'],
      ['15', 'Les écritures s’exportent dans un format facile à exploiter sans le logiciel.'],
      ['17 et 18', 'Chaque personne s’identifie et n’a que ses droits. Un journal garde l’auteur, le poste, la date, l’heure et l’opération.'],
      ['19 à 21', 'Archivage sans modification possible, relecture après un changement de version, sauvegarde quotidienne automatique et contrôlée.'],
      ['22', 'Le logiciel garde la trace de ses mises à jour et liste les paramètres qui s’écartent du réglage d’origine.'],
      ['24', 'On remonte de la pièce au compte, et du compte à la pièce.'],
    ], art: 'Article',
    pDec2: 'Le décret contient d’autres exigences. Faites confirmer par un comptable ou un juriste ce qui s’applique à votre cas.',
    js: 'Trouver le compte officiel d’un numéro en JavaScript', jsP: 'La fonction utilise le fichier JSON de cette page. Elle rattache un compte ouvert par l’entreprise au compte officiel le plus proche : 60712 donne 607.',
    sym: 'Symloop construit des logiciels sur mesure, des plateformes web, des applications iOS et Android et des systèmes d’IA, depuis Alger et Sétif. Vous validez un périmètre écrit avant le départ, vous voyez une démonstration toutes les deux semaines, et le code comme les comptes sont à votre nom.', cta: 'Parler de votre projet',
    pub: ['Vous cherchez un logiciel déjà prêt ? Voyez ', ['les logiciels de comptabilité disponibles en Algérie', '/logiciels-comptabilite-algerie/'], '. Vous en avez un, et une application à relier ? Lisez ', ['le guide sur l’intégration', INTEG], '.'],
    faqT: 'Questions fréquentes',
    faq: [
      ['Combien de comptes dans le plan comptable algérien ?', `La liste du Journal officiel a ${ACCOUNTS.length} lignes : 7 classes, ${N2} numéros à deux chiffres dont ${NA} laissés disponibles, ${N3} comptes à trois chiffres et ${N4} à quatre chiffres.`],
      ['Où télécharger le plan comptable SCF en Excel ?', 'Sur cette page, sans inscription. Le fichier contient les libellés en français et en arabe, notre traduction anglaise, la classe et le compte parent. Il existe aussi en CSV et en JSON.'],
      ['Le plan comptable algérien existe-t-il en arabe ?', 'Oui. L’édition arabe du Journal officiel n° 19 de 2009 donne la même liste. Un seul numéro diffère : 262 y est imprimé 261.'],
      ['Quels sont les comptes les plus cherchés ?', `Les fournisseurs sont au 401, les clients au 411, la banque au 512, la caisse au 53, les ventes de marchandises au 700 et les rémunérations du personnel au 631.`],
      ['Peut-on ajouter ses propres comptes ?', 'Oui. Le texte permet d’ouvrir toutes les subdivisions nécessaires à l’intérieur des comptes à deux chiffres.'],
      ['Le plan comptable français convient-il en Algérie ?', 'Non, pas tel quel. Des numéros identiques ont un autre sens : 63 désigne les charges de personnel en Algérie, et les impôts et taxes en France.'],
      ['Le plan comptable des banques est-il le même ?', 'Non. Les banques et établissements financiers suivent un plan fixé par la Banque d’Algérie. L’État a aussi le sien.'],
    ],
    method: 'Méthode', methodP: [
      ['Nous avons lu la nomenclature dans l’', ['édition française', U.jf], ' (pages 39 à 45) et dans l’', ['édition arabe', U.ja], ' (pages 44 à 52) du Journal officiel n° 19 de 2009. Les libellés français ont été extraits du fichier puis relus. Les libellés arabes ont été recopiés à partir de l’image des pages.'],
      ['Les deux listes ont été comparées ligne à ligne : les numéros sont les mêmes et dans le même ordre, sauf le 262. Nous avons aussi comparé les numéros avec le plan algérien livré dans Odoo, un ERP au code ouvert.'],
      ['Nous avons corrigé les accents, les majuscules et quelques coquilles, comme « encours » pour « en cours ». Les libellés anglais sont notre traduction.'],
    ],
    limits: 'Limites', limitsP: [['Cette page n’est pas un document officiel, ni un conseil comptable, fiscal ou juridique. Le Journal officiel fait foi.'], ['Le texte ne dit pas, dans sa liste, si un compte est débiteur ou créditeur. Nous ne l’avons donc pas ajouté. Le fonctionnement des comptes est expliqué plus loin dans le même arrêté.'], ['Une activité réglementée peut avoir des comptes particuliers. Ils ne sont pas ici.']],
    fix: 'Signaler une erreur', fixP: 'Un libellé est faux, ou un texte plus récent existe ? Écrivez-nous avec la référence du Journal officiel.',
    related: [['Logiciels de comptabilité en Algérie', '/logiciels-comptabilite-algerie/'], ['Logiciels ERP en Algérie', '/logiciels-erp-algerie/'], ['Logiciels de facturation en Algérie', '/logiciels-facturation-algerie/'], ['Logiciel ERP : par quels modules commencer (guide)', ERP], ['Relier une application à la comptabilité (guide)', INTEG], ['Reprendre un vieux logiciel de gestion (guide)', MIGR], ['Logiciels et applications : ce que Symloop construit', '/services/software-engineering/'], ['Toutes nos listes vérifiées', '/tech-algerie/']], home: 'Accueil',
  },
  en: {
    seoTitle: 'Algerian chart of accounts (SCF): full list, Excel, English',
    seoDescription: 'The Algerian chart of accounts (SCF): all 343 lines of the official gazette in French and Arabic, with an English translation. Search, Excel, CSV and JSON files.',
    keywords: 'algerian chart of accounts, algeria chart of accounts, scf algeria chart of accounts, algerian accounting system, algeria chart of accounts english, algeria chart of accounts excel',
    title: 'Algerian chart of accounts (SCF): the full list with an English translation',
    lead: `The Algerian chart of accounts, part of the financial accounting system (SCF), has 7 classes, ${N2 - NA} two-digit accounts, ${N3} three-digit accounts and ${N4} four-digit accounts. Here is the list, taken from the French and Arabic editions of the official gazette of 25 March 2009.`,
    verified: 'Verified on', by: 'Page published by Symloop, a software company', nb: 'Text: order of 26 July 2008',
    search: 'Account number, or a word in English, French or Arabic', try: ['512', 'suppliers', '707'],
    local: 'The search runs in your browser. Nothing is sent.',
    all: `${ACCOUNTS.length} lines, sorted by class.`,
    count: (n) => (n === 0 ? 'No account contains these words.' : n === 1 ? '1 account found.' : `${n} accounts found.`),
    yes: (c, k) => `${c} is in the list${k ? `, with ${k} ${k > 1 ? 'subdivisions' : 'subdivision'}` : ''}. Its class and parent accounts are shown too.`,
    own: (c, p) => `${c} is not in the list. The nearest official account is ${p}. An entity can open its own subdivisions.`,
    gap: (c) => `${c} does not appear in the text. With two digits, only the numbers of the accounting framework exist.`,
    free: (c) => `Class ${c} is not used by this chart. The text leaves it free, for cost accounting for example.`,
    avail: 'The text leaves this number available.', pcg: (x) => `In the French chart, this number means: ${x}.`, ar262: 'Printed 261 in the Arabic edition.',
    cls: 'Class', lines: (n) => `${n} lines`, open: 'Open all seven classes', close: 'Close all seven classes',
    download: 'Download the chart of accounts', free2: 'Number, name in French, Arabic and English, class, parent account, status. In Excel, the numbers are stored as text. Free to reuse, with a link to this page.',
    hRule: 'What is compulsory and what is proposed', pRule: [
      ['The ', ['official gazette no. 19 of 25 March 2009', U.jf], ' sets two levels. The two-digit accounts form the accounting framework. It applies to all entities, whatever their activity and size, unless specific provisions say otherwise (point 312-1).'],
      ['The accounts of three digits or more are a list that is “also proposed”. Each entity draws up at least one chart suited to its activity, and can open every subdivision it needs.'],
      [`Classes 1 to 5 serve the balance sheet, classes 6 and 7 the income statement. ${NA} two-digit numbers are left available: ${AVAIL.join(', ')}. Number 71 does not appear at all. Classes 0, 8 and 9 stay free for cost accounting, off-balance-sheet commitments or special operations.`],
    ],
    hNew: 'Is there a new chart of accounts in Algeria?', pNew: [
      ['For companies, we found no text replacing this list as of 30 December 2026. Our search may be incomplete: ask your accountant before changing software.'],
      ['Two other charts have changed, and they are often confused with this one. The State has applied a new chart since 2 January 2025, according to ', ['Algérie360', U.etat], '. Banks and financial institutions have their own, set by regulation no. 25-07 of 24 July 2025 and presented in ', ['a KPMG note', U.kpmg], '.'],
      ['For definitions and more detailed sub-accounts, the national organisation of licensed accountants (ONCA) publishes ', ['its own SCF chart', U.onca], ' to consult online, in French and Arabic.'],
    ],
    hPcg: 'French chart and Algerian chart: same numbers, another meaning', pPcg: ['Software designed for France may accept Algerian numbers and file them in the wrong place. Here are ten numbers to check. The French column comes from the ', ['French general chart of accounts as of 1 January 2026', U.pcg], ', in our translation.'], cPcg: ['Number', 'Algeria (SCF)', 'France (PCG)'], none: 'Not in the list',
    pPcg2: 'Accounts 63 and 64 are swapped: French salaries land in Algerian taxes. Sales of goods are under 700 in Algeria and 707 in France.',
    hDev: 'Putting this chart of accounts into software', pDev: 'An ERP, a till or payroll software always ends up writing to these accounts. Here is what we plan for.',
    dev: [
      ['The number is text', 'Nobody adds up account numbers. As text, the order is right: 10, 101, 103, 11. As a number, 101 comes after 79.'],
      ['The parent is in the number', '2813 is under 281, then 28, then 2. Remove the last digit until you find an account.'],
      ['Two kinds of account', 'Mark what comes from the text and what the company added. An update of the list must never erase an added account.'],
      ['A used account is never deleted', 'It is closed on a date. Past entries keep their account and its name.'],
      ['Refuse the available numbers', 'An account 14 or 55 has no name in the text. If one arrives through an import, a person must decide.'],
      ['Two languages, one key', 'The Arabic edition prints 261 twice. The second is 262 in French. A database built from the Arabic alone loses an account.'],
      ['Do not search by name', 'In French, “Autres approvisionnements” (other supplies) is both 32 and 602. The share of result on joint operations is both 655 and 755.'],
      ['A mapping table', 'Between the item sold and the account, the accountant must be able to change a rule without calling the developer.'],
    ],
    hDec: 'What decree 09-110 asks of accounting software', pDec: ['', ['Executive decree no. 09-110 of 7 April 2009', U.d110], ' sets the conditions for accounts kept on a computer. Here are the main points in our words, with the number of the article to read.'],
    dec: [
      ['5', 'Each entry carries its origin, its content, its account and the reference of the supporting document.'],
      ['6 and 13', 'A validated entry can no longer be changed or deleted. After closing, you can only consult and print.'],
      ['8 and 9', 'The software does what its documentation says, with no hidden function. The publisher commits to its compliance.'],
      ['12', 'Debit and credit are checked before and after entry. A centralising journal is produced at least every month.'],
      ['14', 'Balance sheet accounts reopen automatically and match the closing balance sheet.'],
      ['15', 'Entries can be exported in a format that is easy to use without the software.'],
      ['17 and 18', 'Each person signs in and has only their own rights. A log keeps the author, the workstation, the date, the time and the operation.'],
      ['19 to 21', 'Archives that cannot be changed, that stay readable after a new version, and a daily backup that is automatic and checked.'],
      ['22', 'The software keeps a record of its updates and lists the settings that differ from the default.'],
      ['24', 'You can go from the document to the account, and from the account to the document.'],
    ], art: 'Article',
    pDec2: 'The decree contains other requirements. Have an accountant or a lawyer confirm what applies to your case.',
    js: 'Finding the official account of a number in JavaScript', jsP: 'The function uses the JSON file of this page. It ties an account opened by the company to the nearest official account: 60712 gives 607.',
    sym: 'Symloop builds custom software, web platforms, iOS and Android apps and AI systems from Algiers and Sétif. You approve a written scope before work starts, you see a demo every two weeks, and the code and accounts are in your name.', cta: 'Talk about your project',
    pub: ['Looking for ready-made software? See ', ['the accounting software available in Algeria', '/logiciels-comptabilite-algerie/'], '. Already have it, and an app to connect? Read ', ['the integration guide', INTEG], '.'],
    faqT: 'Frequently asked questions',
    faq: [
      ['How many accounts are in the Algerian chart of accounts?', `The list in the official gazette has ${ACCOUNTS.length} lines: 7 classes, ${N2} two-digit numbers of which ${NA} are left available, ${N3} three-digit accounts and ${N4} four-digit accounts.`],
      ['Is there an official English version?', 'We found none. The gazette publishes the text in Arabic and in a French translation. The English names on this page are our own translation.'],
      ['Where can I download the Algerian chart of accounts in Excel?', 'On this page, without signing up. The file has the French and Arabic names, our English translation, the class and the parent account. CSV and JSON files are there too.'],
      ['Which accounts are looked up most often?', 'Suppliers are 401, customers 411, the bank 512, cash on hand 53, sales of goods for resale 700 and personnel remuneration 631.'],
      ['Can a company add its own accounts?', 'Yes. The text allows every subdivision needed inside the two-digit accounts.'],
      ['Can we use the French chart of accounts in Algeria?', 'Not as it is. The same numbers have other meanings: 63 is personnel expenses in Algeria, and taxes and duties in France.'],
      ['Do banks use the same chart?', 'No. Banks and financial institutions follow a chart set by the Bank of Algeria. The State has its own as well.'],
    ],
    method: 'Method', methodP: [
      ['We read the list in the ', ['French edition', U.jf], ' (pages 39 to 45) and in the ', ['Arabic edition', U.ja], ' (pages 44 to 52) of official gazette no. 19 of 2009. The French names were extracted from the file and reread. The Arabic names were copied from the image of the pages.'],
      ['The two lists were compared line by line: the numbers are the same and in the same order, except 262. We also compared the numbers with the Algerian chart supplied with Odoo, an open-source ERP.'],
      ['We corrected accents, capitals and a few misprints in the French. The English names are our translation.'],
    ],
    limits: 'Limits', limitsP: [['This page is not an official document, nor accounting, tax or legal advice. The official gazette prevails.'], ['In its list, the text does not say whether an account is debit or credit, so we did not add it. How the accounts work is explained further on in the same order.'], ['A regulated activity may have special accounts. They are not here.']],
    fix: 'Report an error', fixP: 'Is a name wrong, or does a newer text exist? Write to us with the reference of the official gazette.',
    related: [['Accounting software in Algeria', '/logiciels-comptabilite-algerie/'], ['ERP software in Algeria', '/logiciels-erp-algerie/'], ['Invoicing software in Algeria', '/logiciels-facturation-algerie/'], ['ERP software: which modules to start with (guide)', ERP], ['Connecting an app to accounting (guide)', INTEG], ['Taking over old business software (guide)', MIGR], ['Software and apps: what Symloop builds', '/services/software-engineering/'], ['All our verified lists', '/tech-algerie/']], home: 'Home',
  },
  ar: {
    seoTitle: 'مدونة الحسابات SCF في الجزائر: القائمة بالعربية وExcel',
    seoDescription: 'مدونة الحسابات حسب النظام المحاسبي المالي SCF: كل أسطر الجريدة الرسمية وعددها 343 بالعربية والفرنسية، مع بحث بالرقم أو بالكلمة، وملفات Excel وCSV وJSON.',
    keywords: 'مدونة الحسابات scf, المخطط المحاسبي المالي, المخطط المحاسبي الجزائري, النظام المحاسبي المالي الجزائري, قائمة الحسابات scf, plan comptable algérien en arabe, plan comptable scf',
    title: 'مدونة الحسابات SCF في الجزائر: قائمة الحسابات بالعربية والفرنسية',
    lead: `تضم مدونة الحسابات في النظام المحاسبي المالي (SCF) سبعة أصناف، و${N2 - NA} حساباً من رقمين، و${N3} حساباً من ثلاثة أرقام، و${N4} حساباً من أربعة أرقام. هذه قائمتها كما وردت في النسختين العربية والفرنسية من الجريدة الرسمية الصادرة في 25 مارس 2009.`,
    verified: 'تاريخ التحقق', by: 'صفحة تنشرها Symloop، وهي شركة برمجيات', nb: 'النص: القرار المؤرخ في 26 جويلية 2008',
    search: 'رقم حساب، أو كلمة بالعربية أو الفرنسية أو الإنجليزية', try: ['512', 'الموردون', '707'],
    local: 'يجري البحث داخل متصفحك، ولا يُرسل أي شيء.',
    all: `${ACCOUNTS.length} سطراً، مرتبة حسب الصنف.`,
    count: (n) => (n === 0 ? 'لا يوجد حساب فيه هذه الكلمات.' : n === 1 ? 'حساب واحد.' : n === 2 ? 'حسابان.' : n <= 10 ? `${n} حسابات.` : `${n} حساباً.`),
    yes: (c, k) => `الحساب ${c} موجود في القائمة${k ? (k === 1 ? '، وله فرع واحد' : k === 2 ? '، وله فرعان' : k <= 10 ? `، وله ${k} فروع` : `، وله ${k} فرعاً`) : ''}. ويظهر معه صنفه والحسابات التي تعلوه.`,
    own: (c, p) => `الرقم ${c} غير موجود في القائمة. أقرب حساب رسمي هو ${p}. ويمكن للكيان أن يفتح تفريعاته الخاصة.`,
    gap: (c) => `الرقم ${c} غير وارد في النص. فالأرقام المكوّنة من رقمين هي أرقام الإطار المحاسبي وحدها.`,
    free: (c) => `الصنف ${c} غير مستعمل في هذه المدونة. يتركه النص حراً، لمحاسبة التسيير مثلاً.`,
    avail: 'يترك النص هذا الرقم متاحاً.', pcg: (x) => `أما في المخطط الفرنسي فيدل هذا الرقم على: ${x}.`, ar262: 'طُبع 261 في النسخة العربية.',
    cls: 'الصنف', lines: (n) => `${n} سطراً`, open: 'فتح الأصناف السبعة', close: 'إغلاق الأصناف السبعة',
    download: 'تحميل مدونة الحسابات', free2: 'الرقم، والتسمية بالعربية والفرنسية والإنجليزية، والصنف، والحساب الأعلى، والوضعية. الأرقام في ملف Excel محفوظة كنص. يمكن إعادة الاستعمال بحرية مع رابط إلى هذه الصفحة.',
    hRule: 'ما هو إجباري وما هو مقترح', pRule: [
      ['تميّز ', ['الجريدة الرسمية رقم 19 الصادرة في 25 مارس 2009', U.ja], ' بين مستويين. فالحسابات المكوّنة من رقمين تشكّل الإطار المحاسبي الإجباري، وهو يطبَّق على كل الكيانات مهما كان نشاطها وحجمها، إلا إذا وُجدت أحكام خاصة بها (النقطة 312-1).'],
      ['أما الحسابات المكوّنة من ثلاثة أرقام أو أكثر فهي مدونة مقترحة. ويضع كل كيان مخططاً واحداً على الأقل يناسب نشاطه، وله أن يفتح كل التفريعات التي يحتاج إليها.'],
      [`الأصناف من 1 إلى 5 للميزانية، والصنفان 6 و7 للتسيير. ويترك النص ${NA} أرقام من رقمين متاحة: ${AVAIL.join('، ')}. أما الرقم 71 فلا يظهر أبداً. وتبقى الأصناف 0 و8 و9 حرة لمحاسبة التسيير أو للالتزامات خارج الميزانية أو لعمليات خاصة.`],
    ],
    hNew: 'هل يوجد مخطط محاسبي جديد في الجزائر؟', pNew: [
      ['بالنسبة إلى المؤسسات، لم نجد أي نص يعوّض هذه المدونة إلى غاية 30 ديسمبر 2026. وقد يكون بحثنا ناقصاً، فاسأل محاسبك قبل تغيير البرنامج.'],
      ['تغيّر مخططان آخران، وكثيراً ما يختلطان بهذه المدونة. فالدولة تطبّق مخططاً جديداً منذ 2 جانفي 2025 حسب ', ['Algérie360', U.etat], '. وللبنوك والمؤسسات المالية مخططها الخاص، وقد حدده النظام رقم 25-07 المؤرخ في 24 جويلية 2025، وتعرضه ', ['مذكرة من KPMG', U.kpmg], '.'],
      ['وللاطلاع على التعريفات وعلى حسابات فرعية أكثر تفصيلاً، تنشر المنظمة الوطنية للمحاسبين المعتمدين ', ['مدونة حسابات خاصة بها', U.onca], ' على الإنترنت.'],
    ],
    hPcg: 'المخطط الفرنسي والمدونة الجزائرية: الأرقام نفسها بمعنى آخر', pPcg: ['قد يقبل برنامج صُمم لفرنسا الأرقام الجزائرية ثم يضعها في غير مكانها. هذه عشرة أرقام ينبغي التحقق منها. العمود الفرنسي مأخوذ من ', ['المخطط المحاسبي العام الفرنسي في 1 جانفي 2026', U.pcg], '، والترجمة لنا.'], cPcg: ['الرقم', 'الجزائر (SCF)', 'فرنسا (PCG)'], none: 'غير موجود في القائمة',
    pPcg2: 'الحسابان 63 و64 معكوسان: فالأجور الفرنسية تقع في الضرائب الجزائرية. ومبيعات البضائع في الحساب 700 في الجزائر، وفي 707 في فرنسا.',
    hDev: 'إدخال مدونة الحسابات في برنامج', pDev: 'كل برنامج ERP أو صندوق أو أجور ينتهي بالكتابة في هذه الحسابات. وهذا ما نحسب له حساباً.',
    dev: [
      ['الرقم نص', 'لا أحد يجمع أرقام الحسابات. وحين تكون نصاً يكون الترتيب صحيحاً: 10 ثم 101 ثم 103 ثم 11. وحين تكون عدداً يأتي 101 بعد 79.'],
      ['الحساب الأعلى داخل الرقم', 'يقع 2813 تحت 281 ثم 28 ثم 2. يكفي حذف الرقم الأخير إلى أن نجد حساباً.'],
      ['نوعان من الحسابات', 'ميّز بين ما جاء من النص وما أضافته المؤسسة. فتحديث القائمة لا يجوز أن يمحو حساباً مضافاً.'],
      ['الحساب المستعمل لا يُحذف', 'بل يُغلق في تاريخ معيّن. وتحتفظ القيود السابقة بحسابها وبتسميته.'],
      ['رفض الأرقام المتاحة', 'لا اسم في النص للحساب 14 أو 55. فإذا وصل عبر ملف مستورد، وجب أن يقرر شخص ما.'],
      ['لغتان ومفتاح واحد', 'تطبع النسخة العربية الرقم 261 مرتين، والثاني هو 262 في الفرنسية. وقاعدة البيانات المبنية على العربية وحدها تفقد حساباً.'],
      ['لا تبحث بالتسمية', 'في الفرنسية، تسمية Autres approvisionnements موجودة في 32 وفي 602. فالتسمية وحدها لا تكفي لتحديد الحساب.'],
      ['جدول ربط', 'بين المنتج المباع والحساب، يجب أن يستطيع المحاسب تغيير قاعدة دون الاتصال بالمطوّر.'],
    ],
    hDec: 'ما يطلبه المرسوم 09-110 من برنامج المحاسبة', pDec: ['يحدد ', ['المرسوم التنفيذي رقم 09-110 المؤرخ في 7 أفريل 2009', U.d110a], ' شروط مسك المحاسبة بواسطة الإعلام الآلي. هذا أهم ما فيه بكلماتنا، مع رقم المادة التي ينبغي الرجوع إليها.'],
    dec: [
      ['5', 'يحمل كل قيد مصدره ومضمونه وحسابه ومرجع الوثيقة التي تثبته.'],
      ['6 و13', 'القيد المصادق عليه لا يُعدّل ولا يُحذف. وبعد الإقفال لا يبقى سوى الاطلاع والطباعة.'],
      ['8 و9', 'يعمل البرنامج كما تصفه وثائقه، دون وظيفة مخفية. ويلتزم ناشر البرنامج بمطابقته.'],
      ['12', 'يُراقَب توازن المدين والدائن قبل التسجيل وبعده. ويصدر دفتر يومية مركزي مرة في الشهر على الأقل.'],
      ['14', 'يُعاد فتح حسابات الميزانية آلياً، مطابقةً لميزانية الإقفال.'],
      ['15', 'يمكن تصدير القيود في صيغة سهلة الاستعمال دون البرنامج.'],
      ['17 و18', 'يعرّف كل شخص بنفسه ولا يملك سوى صلاحياته. ويحفظ سجل صاحب العملية والجهاز والتاريخ والساعة ونوع العملية.'],
      ['19 إلى 21', 'أرشفة لا تقبل التعديل، وتبقى مقروءة بعد تغيير النسخة، وحفظ احتياطي يومي آلي ومراقَب.'],
      ['22', 'يحتفظ البرنامج بأثر تحديثاته، ويعرض الإعدادات التي تختلف عن القيم الأصلية.'],
      ['24', 'يمكن الانتقال من الوثيقة إلى الحساب، ومن الحساب إلى الوثيقة.'],
    ], art: 'المادة',
    pDec2: 'في المرسوم متطلبات أخرى. اطلب من محاسب أو من مختص في القانون تأكيد ما ينطبق على حالتك.',
    js: 'إيجاد الحساب الرسمي لرقم ما بلغة JavaScript', jsP: 'تستعمل الدالة ملف JSON الخاص بهذه الصفحة. وهي تربط الحساب الذي فتحته المؤسسة بأقرب حساب رسمي: الرقم 60712 يعطي 607.',
    sym: 'تبني Symloop برامج حسب الطلب ومنصات ويب وتطبيقات iOS وأندرويد وأنظمة ذكاء اصطناعي، من الجزائر العاصمة وسطيف. توافق على نطاق مكتوب قبل الانطلاق، وترى عرضاً كل أسبوعين، ويكون الكود والحسابات باسمك.', cta: 'لنتحدث عن مشروعك',
    pub: ['تبحث عن برنامج جاهز؟ اطّلع على ', ['برامج المحاسبة المتوفرة في الجزائر', '/logiciels-comptabilite-algerie/'], '. لديك برنامج وتريد ربط تطبيق به؟ اقرأ ', ['دليل الربط', INTEG], '.'],
    faqT: 'أسئلة شائعة',
    faq: [
      ['كم عدد الحسابات في مدونة الحسابات الجزائرية؟', `في قائمة الجريدة الرسمية ${ACCOUNTS.length} سطراً: سبعة أصناف، و${N2} رقماً من رقمين منها ${NA} متاحة، و${N3} حساباً من ثلاثة أرقام، و${N4} حساباً من أربعة أرقام.`],
      ['أين أحمّل مدونة الحسابات SCF بصيغة Excel؟', 'من هذه الصفحة دون تسجيل. في الملف التسميات بالعربية والفرنسية، وترجمتنا الإنجليزية، والصنف، والحساب الأعلى. وهي متوفرة أيضاً بصيغتي CSV وJSON.'],
      ['ما الحسابات التي يكثر البحث عنها؟', 'الموردون في 401، والزبائن في 411، والبنك في 512، والصندوق في 53، ومبيعات البضائع في 700، وأجور المستخدمين في 631.'],
      ['هل تختلف النسخة العربية عن الفرنسية؟', 'القائمة واحدة. رقم واحد فقط يختلف: الحساب 262 مطبوع 261 في النسخة العربية.'],
      ['هل يمكن إضافة حسابات خاصة بالمؤسسة؟', 'نعم. يسمح النص بفتح كل التفريعات اللازمة داخل الحسابات المكوّنة من رقمين.'],
      ['هل يصلح المخطط المحاسبي الفرنسي في الجزائر؟', 'لا يصلح كما هو. فأرقام متطابقة لها معنى آخر: يدل 63 على أعباء المستخدمين في الجزائر، وعلى الضرائب والرسوم في فرنسا.'],
      ['هل تستعمل البنوك المدونة نفسها؟', 'لا. تتبع البنوك والمؤسسات المالية مخططاً يحدده بنك الجزائر. وللدولة مخططها أيضاً.'],
    ],
    method: 'المنهجية', methodP: [
      ['قرأنا المدونة في ', ['النسخة العربية', U.ja], ' (الصفحات 44 إلى 52) وفي ', ['النسخة الفرنسية', U.jf], ' (الصفحات 39 إلى 45) من الجريدة الرسمية رقم 19 لسنة 2009. نقلنا التسميات العربية من صور الصفحات، واستخرجنا التسميات الفرنسية من الملف ثم راجعناها.'],
      ['قارنّا القائمتين سطراً بسطر: الأرقام نفسها وبالترتيب نفسه، ما عدا 262. وقارنّا الأرقام أيضاً بالمدونة الجزائرية الموجودة في Odoo، وهو برنامج ERP مفتوح المصدر.'],
      ['حذفنا المسافات الزائدة ووحّدنا علامات الترقيم. والتسميات الإنجليزية من ترجمتنا.'],
    ],
    limits: 'الحدود', limitsP: [['هذه الصفحة ليست وثيقة رسمية، ولا استشارة محاسبية أو جبائية أو قانونية. والمرجع هو الجريدة الرسمية.'], ['لا يذكر النص في قائمته إن كان الحساب مديناً أو دائناً، ولذلك لم نضف هذه المعلومة. وسير الحسابات مشروح لاحقاً في القرار نفسه.'], ['قد تكون لنشاط منظَّم حسابات خاصة به، وهي غير موجودة هنا.']],
    fix: 'الإبلاغ عن خطأ', fixP: 'هل توجد تسمية خاطئة أو نص أحدث؟ راسلنا مع مرجع الجريدة الرسمية.',
    related: [['برامج المحاسبة في الجزائر', '/logiciels-comptabilite-algerie/'], ['برامج ERP في الجزائر', '/logiciels-erp-algerie/'], ['برامج الفوترة في الجزائر', '/logiciels-facturation-algerie/'], ['برنامج ERP: بأي وحدات نبدأ (دليل)', ERP], ['ربط تطبيق بالمحاسبة (دليل)', INTEG], ['استرجاع برنامج تسيير قديم (دليل)', MIGR], ['البرامج والتطبيقات: ما تبنيه Symloop', '/services/software-engineering/'], ['كل قوائمنا الموثقة', '/tech-algerie/']], home: 'الرئيسية',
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
const CSS = `.un-f{min-height:52px;padding:0 14px;font-size:17px;color:#fff;background:#0f0f0f;border:1px solid rgba(255,255,255,.4);border-radius:6px;width:100%;font-family:inherit}.un-f:focus-visible,.un-b:focus-visible,.pc-d summary:focus-visible{outline:2px solid #E9CD86;outline-offset:2px}.un-b{min-height:46px;padding:0 16px;border-radius:6px;border:1px solid rgba(255,255,255,.4);background:none;color:#fff;font:inherit;font-size:16px;cursor:pointer}.pc-l{list-style:none;margin:0;padding:0}.pc-l li{display:grid;grid-template-columns:64px minmax(0,1fr);gap:0 14px;align-items:baseline;padding:10px 0;border-bottom:1px solid rgba(255,255,255,.1);font-size:16px;line-height:1.5}.pc-l li.k2{padding-top:18px;font-weight:600}.pc-l li.k1{font-weight:600;font-size:17px}.pc-l .hit{color:#E9CD86}.pc-n{font-variant-numeric:tabular-nums;unicode-bidi:isolate;direction:ltr;text-align:left}[dir=rtl] .pc-n{text-align:right}.pc-l p{margin:2px 0 0;font-size:14.5px;line-height:1.55;font-weight:400;color:rgba(255,255,255,.7)}.pc-d{border-top:1px solid rgba(255,255,255,.2)}.pc-d:last-of-type{border-bottom:1px solid rgba(255,255,255,.2)}.pc-d summary{display:flex;gap:14px;align-items:baseline;min-height:58px;padding:16px 0;cursor:pointer;font-size:18px;list-style:none}.pc-d summary::-webkit-details-marker{display:none}.pc-d summary::after{content:'+';margin-inline-start:auto;font-size:22px;line-height:1;color:#E9CD86}.pc-d[open] summary::after{content:'−'}.pc-d summary small{font-size:14.5px;color:rgba(255,255,255,.7)}@media(max-width:760px){.pc-l li{grid-template-columns:48px minmax(0,1fr);gap:0 10px}.pc-d summary{flex-wrap:wrap;position:relative;padding-inline-end:34px;gap:2px 10px}.pc-d summary::after{position:absolute;inset-inline-end:0;top:18px}.pc-d summary small{flex-basis:100%}}`;
const A = { color: '#fff', textDecoration: 'underline', textDecorationColor: 'rgba(255,255,255,.4)', textUnderlineOffset: 3 };
const PRE = { margin: '12px 0 26px', padding: 18, background: '#0f0f0f', border: '1px solid rgba(255,255,255,.16)', borderRadius: 6, overflowX: 'auto', fontSize: 14, lineHeight: 1.7, textAlign: 'left' };
const H3 = { fontSize: 19, fontWeight: 500, margin: '28px 0 8px' };
const TB = { width: '100%', borderCollapse: 'collapse', maxWidth: 860 };
// numbers with a hyphen and Latin names inside Arabic sentences stay left to right
const ltr = (s) => s.split(/(\d+-\d+|Autres approvisionnements|Symloop|Excel|JSON|CSV|JavaScript|Algérie360|KPMG|Odoo|ERP|SCF|PCG|iOS)/).map((x, i) => (i % 2 ? <bdi key={i} dir="ltr" style={{ whiteSpace: 'nowrap' }}>{x}</bdi> : x));
const Row = ({ c, L, others, hit, t }) => {
  const a = BY.get(c); const rtl = L === 'ar';
  return (
    <li className={`k${c.length}${hit ? ' hit' : ''}`}><span className="pc-n">{c}</span><div>{a[AT[L]]}{others.map((x) => (<p key={x} lang={x} dir={x === 'ar' ? 'rtl' : 'ltr'} style={{ textAlign: rtl ? 'right' : 'left' }}>{a[AT[x]]}</p>))}{c === '262' ? <p>{t.ar262}</p> : null}</div></li>
  );
};

export default function Page({ locale }) {
  const L = ['fr', 'en', 'ar'].includes(locale) ? locale : 'fr';
  const t = T[L]; const rtl = L === 'ar';
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(false);
  const r = useMemo(() => search(q), [q]);
  const base = `https://symloop.com${L === 'en' ? '' : `/${L}`}/${SLUG}/`;
  const flat = (x) => x.map((y, i) => (typeof y === 'string' ? <span key={i}>{ltr(y)}</span> : y[1][0] !== '/' ? <a key={y[1]} href={y[1]} rel="noopener" target="_blank" style={A}>{ltr(y[0])}</a> : <Link key={y[1]} href={y[1]} style={A}>{y[0]}</Link>));
  const both = { fr: ['ar', 'en'], en: ['fr', 'ar'], ar: ['fr', 'en'] }[L];
  const one = { fr: ['ar'], en: ['fr'], ar: ['fr'] }[L];
  const say = { all: () => t.all, words: () => t.count(r.list.length), free: () => t.free(r.c[0]), yes: () => (r.c.length === 1 ? `${t.cls} ${r.c}${L === 'fr' ? '\u00a0' : ''}: ${t.lines(r.k)}.` : t.yes(r.c, r.k)), gap: () => t.gap(r.c), own: () => t.own(r.c, r.p) }[r.kind]();
  const extra = [r.c && AVAIL.includes(r.c) ? t.avail : null, r.c && PCG[r.c] ? t.pcg(PCG[r.c][L]) : null].filter(Boolean).join(' ');
  const structuredData = [
    { '@context': 'https://schema.org', '@type': 'Dataset', name: t.title, description: t.seoDescription, url: base, inLanguage: ['fr', 'ar', 'en'], dateModified: VERIFIED_ON, isAccessibleForFree: true, license: `https://symloop.com/fr/${SLUG}/`, spatialCoverage: { '@type': 'Country', name: 'Algeria' }, creator: { '@type': 'Organization', name: 'Symloop', url: 'https://symloop.com/' }, isBasedOn: [U.jf, U.ja], distribution: FILES.map(([n, f, k]) => ({ '@type': 'DataDownload', name: n, encodingFormat: k, contentUrl: `https://symloop.com${f}` })) },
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
            <input id="uq" className="un-f" type="search" dir="auto" value={q} onChange={(e) => setQ(e.target.value)} autoComplete="off" autoCapitalize="none" spellCheck={false} />
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, margin: '10px 0 0' }}>{t.try.map((x) => (<button key={x} type="button" className="un-b" onClick={() => setQ(x)}><bdi>{x}</bdi></button>))}</div>
            <p role="status" style={{ ...S.p, margin: '18px 0 4px' }}>{say}{extra ? ` ${extra}` : ''}</p>
            <p style={{ ...S.small, fontSize: 14 }}>{t.local}</p>
            {r.list.length ? <ul id="resultats" className="pc-l" style={{ marginTop: 14 }}>{r.list.map((c) => (<Row key={c} c={c} L={L} others={both} hit={c === r.c} t={t} />))}</ul> : null}
          </section>

          <div id="liste" style={{ marginTop: 34, maxWidth: 860 }}>
            <button type="button" className="un-b" aria-expanded={open} onClick={() => setOpen(!open)} style={{ margin: '0 0 18px' }}>{open ? t.close : t.open}</button>
            {CLASSES.map((k) => { const list = ACCOUNTS.filter((a) => a[0][0] === k && a[0].length > 1); return (
              <details key={`${k}${open}`} id={`classe-${k}`} className="pc-d" open={open}><summary><span>{t.cls} {k}{L === 'fr' ? '\u00a0' : ''}: {BY.get(k)[AT[L]]}</span><small>{t.lines(list.length)}</small></summary><ul className="pc-l" style={{ paddingBottom: 22 }}>{list.map((a) => (<Row key={a[0]} c={a[0]} L={L} others={one} t={t} />))}</ul></details>
            ); })}
          </div>

          <div style={{ margin: '40px 0 0' }}>
            <strong style={{ fontWeight: 500, fontSize: 17 }}>{t.download}</strong>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, margin: '12px 0 10px' }}>{FILES.map(([n, f]) => (<a key={f} href={f} download style={S.btn}>{n}</a>))}</div>
            <p style={{ ...S.small, fontSize: 14.5, maxWidth: 720 }}>{ltr(t.free2)}</p>
          </div>

          <section id="obligatoire"><h2 style={S.h2}>{t.hRule}</h2>{t.pRule.map((x, i) => (<p key={i} style={S.p}>{flat(x)}</p>))}</section>
          <section id="nouveau"><h2 style={S.h2}>{t.hNew}</h2>{t.pNew.map((x, i) => (<p key={i} style={S.p}>{flat(x)}</p>))}</section>

          <section id="plan-francais"><h2 style={S.h2}>{t.hPcg}</h2><p style={S.p}>{flat(t.pPcg)}</p>
            <table style={TB}><thead><tr>{t.cPcg.map((x) => (<th key={x} scope="col" style={S.th}>{x}</th>))}</tr></thead><tbody>{TRAPS.map((c) => (<tr key={c}><td style={{ ...S.td, color: '#fff' }}>{c}</td><td style={S.td}>{BY.has(c) ? BY.get(c)[AT[L]] : t.none}</td><td style={S.td}>{PCG[c][L]}</td></tr>))}</tbody></table>
            <p style={{ ...S.p, marginTop: 20 }}>{t.pPcg2}</p></section>

          <section id="logiciel-ou-application"><h2 style={S.h2}>{t.hDev}</h2><p style={S.p}>{ltr(t.pDev)}</p>
            <dl style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,360px),1fr))', gap: '22px 40px', margin: '22px 0 28px' }}>{t.dev.map(([a, b]) => (<div key={a}><dt style={{ fontSize: 17, fontWeight: 500, margin: '0 0 5px' }}>{a}</dt><dd style={{ margin: 0, fontSize: 15.5, lineHeight: 1.65, color: 'rgba(255,255,255,.78)' }}>{ltr(b)}</dd></div>))}</dl>
            <h3 style={H3}>{t.js}</h3><p style={S.p}>{ltr(t.jsP)}</p><pre dir="ltr" tabIndex={0} style={PRE}><code>{JS}</code></pre></section>

          <section id="decret-09-110"><h2 style={S.h2}>{ltr(t.hDec)}</h2><p style={S.p}>{flat(t.pDec)}</p>
            <dl style={{ margin: '22px 0 20px', maxWidth: 760 }}>{t.dec.map(([a, b]) => (<div key={a} style={{ padding: '12px 0', borderBottom: '1px solid rgba(255,255,255,.1)' }}><dt style={{ fontSize: 14.5, color: 'rgba(255,255,255,.7)' }}>{t.art} {a}</dt><dd style={{ margin: '3px 0 0', fontSize: 16, lineHeight: 1.6 }}>{b}</dd></div>))}</dl>
            <p style={S.p}>{t.pDec2}</p>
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
