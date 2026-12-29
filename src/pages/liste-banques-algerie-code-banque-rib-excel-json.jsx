// /liste-banques-algerie-code-banque-rib-excel-json/ — source page: the 21 banks approved in Algeria (Journal officiel, January 2026), their bank codes,
// the 20-digit RIB and a checker that runs in the browser and sends nothing. FR / EN / AR. Data: src/data/sources/algeria-banks-2026.js.
import { useState } from 'react';
import Link from 'next/link';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SEO from '../components/SEO';
import { BANKS, OTHERS, INSTITUTIONS, VERIFIED_ON } from '../data/sources/algeria-banks-2026';

const SLUG = 'liste-banques-algerie-code-banque-rib-excel-json';
const PAY = '/blog/integrer-paiement-en-ligne-cib-edahabia-application-algerie-2027-page-de-paiement-confirmation-webhook-etats-de-commande-rapprochement-remboursement/';
const WALLET = '/blog/creer-une-application-de-paiement-algerie-2027-portefeuille-electronique-transfert-d-argent/';
const FRAUD = '/blog/piratage-entreprise-algerie-2027-boite-mail-piratee-faux-rib-fournisseur-que-faire-premiere-heure-double-verification-regles-de-transfert/';
const F = '/data/banques-algerie-codes.';
const FILES = [['Excel', `${F}xlsx`, 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'], ['CSV', `${F}csv`, 'text/csv'], ['JSON', `${F}json`, 'application/json']];
const U = {
  joFr: 'https://www.joradp.dz/FTP/JO-FRANCAIS/2026/F2026009.pdf', joAr: 'https://www.joradp.dz/FTP/JO-ARABE/2026/A2026009.pdf',
  jo25: 'https://www.joradp.dz/FTP/JO-FRANCAIS/2025/F2025003.pdf', jo24: 'https://www.joradp.dz/FTP/JO-FRANCAIS/2024/F2024012.pdf',
  i2004: 'https://www.bank-of-algeria.dz/stoodroa/2021/03/instruction062004.pdf', i1994: 'https://www.bank-of-algeria.dz/stoodroa/2021/03/instruction6294.pdf',
  ria: 'https://help.riamoneytransfer.com/hc/en-us/articles/20051309236497-Bank-code-requirement-for-bank-transfers-to-Algerian-DZD-account',
  dlocal: 'https://docs.dlocal.com/docs/algeria-payouts-v3', cpa: 'https://www.cpa-bank.dz/index.php/fr/comex/la-remise-documentaire',
  iban: 'https://www.iban.com/structure', nantes: 'https://consulat-nantes-algerie.fr/wp-content/uploads/2020/04/RIB_COVID19.pdf', cder: 'https://www.cder.dz/evenements/Download/banque.pdf',
};
const SORTED = [...BANKS].sort((a, b) => (a.code || '999').localeCompare(b.code || '999'));
const CODED = BANKS.filter((b) => b.code); const NOCODE = BANKS.filter((b) => !b.code);
const SAMPLE = '999 00123 0000456789 10';
// Key of a RIB: branch (5) and account (10) as one number, times 100, modulo 97, taken from 97. The bank code plays no part.
const ribKey = (d) => { let r = 0; for (const c of `${d.slice(3, 18)}00`) r = (r * 10 + Number(c)) % 97; return String(97 - r).padStart(2, '0'); };
const read = (raw) => {
  const s = raw.replace(/[٠-٩]/g, (c) => c.charCodeAt(0) - 0x660).replace(/[۰-۹]/g, (c) => c.charCodeAt(0) - 0x6f0).replace(/[\s.\-_/|\u200e\u200f\u202a-\u202e\u2066-\u2069]/g, '').toUpperCase();
  if (!s) return { k: 'empty' };
  const iban = /^DZ\d{22}$/.test(s); const d = iban ? s.slice(4) : s;
  if (/\D/.test(d)) return { k: 'chars' };
  if (d.length !== 20) return { k: 'length', n: d.length };
  if (ribKey(d) !== d.slice(18)) return { k: 'key', iban };
  const code = d.slice(0, 3);
  return { k: 'ok', iban, code, branch: d.slice(3, 8), account: d.slice(8, 18), key: d.slice(18), bank: BANKS.find((b) => b.code === code), other: OTHERS.find((b) => b.code === code) };
};
const JS = `function ribKey(rib) {              // rib: 20 digits, as text
  const n = BigInt(rib.slice(3, 18)); // branch + account
  return String(97n - (n * 100n) % 97n).padStart(2, '0');
}
const keyIsRight = (rib) =>
  /^\\d{20}$/.test(rib) && ribKey(rib) === rib.slice(18);`;
const XL = {
  fr: '=TEXTE(97-MOD(MOD(MOD(STXT(A2;4;5);97)*10^10+STXT(A2;9;10);97)*100;97);"00")',
  en: '=TEXT(97-MOD(MOD(MOD(MID(A2,4,5),97)*10^10+MID(A2,9,10),97)*100,97),"00")',
};
XL.ar = XL.fr;
const DATE = { fr: '29 décembre 2026', en: '29 December 2026', ar: '29 ديسمبر 2026' };
const c = (short) => BANKS.find((b) => b.short === short).code;

const T = {
  fr: {
    seoTitle: 'Liste des banques en Algérie 2026 : codes banque et RIB',
    seoDescription: `Les ${BANKS.length} banques agréées en Algérie en 2026, leur code banque (001 BNA, 002 BEA, 004 CPA, 005 BDL, 021 SGA…), leur SWIFT et un vérificateur de RIB. Fichiers Excel, CSV et JSON.`,
    keywords: 'liste des banques en algérie, code banque algérie, rib algérie, clé rib algérie, vérification rib algérie, code swift banque algérie, iban algérie, code banque 005, code banque 021',
    title: 'Liste des banques en Algérie : code banque, SWIFT et RIB',
    lead: `L’Algérie compte ${BANKS.length} banques agréées, selon la liste officielle du 4 janvier 2026. Le code banque est le premier bloc de trois chiffres du RIB : ${c('BNA')} pour la BNA, ${c('BEA')} pour la BEA, ${c('BADR')} pour la BADR, ${c('CPA')} pour le CPA, ${c('BDL')} pour la BDL, et 007 pour un compte CCP d’Algérie Poste.`,
    verified: 'Vérifié le', by: 'Liste publiée par Symloop', nb: 'banques',
    hTable: 'Les banques et leur code', cols: ['Code', 'Banque', 'SWIFT'], none: 'non trouvé', branch: 'succursale d’une banque étrangère',
    pTable: `Le code n’a pas été trouvé pour ${NOCODE.length} banques : la BNH et la succursale de Ziraat. Demandez-le à la banque, ou lisez les trois premiers chiffres d’un RIB qu’elle a émis. Avant un virement, faites confirmer le code SWIFT.`,
    hOther: 'Les autres codes que vous pouvez voir', pOther: 'Un RIB peut aussi venir d’un organisme qui n’est pas une banque.',
    download: 'Télécharger la liste', free: 'Le fichier Excel contient aussi une feuille qui calcule la clé de vos RIB, ligne par ligne.',
    hCheck: 'Vérifier un RIB', pCheck: 'Collez les 20 chiffres. Le calcul se fait dans votre navigateur : le numéro n’est ni envoyé ni enregistré.', input: 'RIB ou RIP', sample: 'Essayer un numéro fictif', clear: 'Effacer',
    st: { empty: 'Le résultat s’affiche ici.', chars: 'Un RIB algérien ne contient que des chiffres.', length: (n) => `${n} chiffre${n > 1 ? 's' : ''} sur 20. ${n < 20 ? `Il en manque ${20 - n}` : `Il y en a ${n - 20} de trop`}.`, key: 'La clé ne correspond pas : un chiffre est faux ou mal placé. Reprenez le RIB d’origine. Ne corrigez pas la clé vous-même.', ok: 'La clé est juste.', unknown: (x) => `Aucune banque de cette page n’a le code ${x}. Vérifiez les trois premiers chiffres.`, sample: 'Le code 999 est fictif : il sert à cet exemple.', proof: 'Cela ne prouve pas que le compte existe, ni à qui il appartient.', iban: 'Vous avez collé un numéro qui commence par DZ : seuls ses 20 derniers chiffres ont été vérifiés.' },
    parts: ['Banque', 'Agence', 'Compte', 'Clé'],
    hRib: 'Comment lire un RIB algérien', pRib: [['Le RIB a 20 chiffres, dans un ordre fixé par la ', ['Banque d’Algérie en 2004', U.i2004], ' : 3 pour la banque, 5 pour l’agence, 10 pour le compte et 2 pour la clé. Pour un compte CCP, le même numéro s’appelle RIP : il commence par 007, puis 99999.']],
    hKey: 'Calculer la clé du RIB', pKey: ['Mettez l’agence et le compte bout à bout, multipliez par 100, divisez par 97 et gardez le reste. La clé est 97 moins ce reste.', 'Avec notre exemple : 123 0000 456 789 × 100, divisé par 97, laisse 87. La clé est 97 − 87 = 10.'],
    trap: 'Le code banque n’est pas dans le calcul', trapP: 'La clé repère tout chiffre faux dans l’agence ou le compte, et toute inversion de deux chiffres voisins. Mais si l’erreur est dans les trois premiers chiffres, la clé reste juste. Il faut donc comparer le code avec la liste, et afficher le nom de la banque à celui qui saisit.',
    xl: 'Dans Excel', xlP: 'RIB en A2, au format Texte. Dans un Excel en anglais, les fonctions s’appellent TEXT et MID.', js: 'En JavaScript',
    hIban: 'IBAN et SWIFT', pIban: [['Pour un compte en dinars, on donne le RIB. ', ['Iban.com', U.iban], ' classe l’Algérie parmi les pays absents du registre officiel des IBAN, même si des numéros à ce format y sont utilisés, et le service de transfert ', ['Ria', U.ria], ' refuse le format IBAN pour un compte algérien : il demande les 20 chiffres.'], 'N’inventez donc pas un IBAN à partir d’un RIB. Si un correspondant à l’étranger en exige un, demandez à votre banque le numéro à fournir. Le code SWIFT, lui, désigne la banque, pas le compte.'],
    hNew: 'Ce qui a changé depuis 2024', pNew: [['Les listes officielles de ', ['janvier 2024', U.jo24], ' et de ', ['janvier 2025', U.jo25], ' comptent 20 banques, les mêmes. ', ['Celle de janvier 2026', U.joFr], ' en ajoute une : la succursale de T.C. Ziraat Bankasi.']],
    hInst: `Les ${INSTITUTIONS.length} établissements financiers`, pInst: 'La même décision liste les établissements financiers. Ce ne sont pas des banques.',
    hDev: 'Saisir un RIB dans un logiciel', pDev: 'Fiche fournisseur, remboursement, versement aux vendeurs d’une marketplace : voici ce que nous prévoyons quand un logiciel enregistre des RIB.',
    dev: [
      ['Du texte, jamais un nombre', 'Un RIB commence par des zéros et compte 20 chiffres. Excel n’en garde que 15, et un nombre JavaScript s’arrondit au-delà de 16.'],
      ['Coller avec des espaces', 'Le champ accepte espaces, tirets et chiffres arabes, puis enregistre 20 chiffres.'],
      ['Montrer la banque', 'Le nom de la banque s’affiche dès les trois premiers chiffres. C’est la seule protection contre un code mal tapé.'],
      ['Comparer la clé', 'Recalculez la clé et comparez. Tester seulement si le total se divise par 97 laisse passer 00, 98 et 99.'],
      ['Ne pas corriger à la place de l’utilisateur', 'Une clé fausse signale un chiffre faux. Proposer la bonne clé rendrait l’erreur invisible.'],
      ['Un code inconnu alerte, sans bloquer', 'Une banque peut être nouvelle. Le logiciel demande une vérification au lieu de refuser.'],
      ['Changer un RIB demande deux personnes', 'L’une saisit, l’autre rappelle le fournisseur à un numéro déjà connu. L’ancien RIB et la date restent visibles.'],
      ['Une liste qui se met à jour', 'La Banque d’Algérie publie la liste en janvier. Les codes sont dans une table, pas dans le programme.'],
    ],
    sym: 'Symloop construit des logiciels de gestion, des plateformes de paiement et des applications iOS et Android, depuis Alger et Sétif. Vous validez un périmètre écrit avant le départ, vous voyez une démonstration toutes les deux semaines, et le code comme les comptes sont à votre nom.', cta: 'Parler de votre projet',
    faqT: 'Questions fréquentes',
    faq: [
      ['Combien y a-t-il de banques en Algérie ?', `${BANKS.length} banques agréées au 4 janvier 2026, dont ${BANKS.filter((b) => b.branch).length} succursales de banques étrangères, et ${INSTITUTIONS.length} établissements financiers.`],
      ['Quelle banque a le code 005 ?', 'La Banque de développement local (BDL).'],
      ['Quelle banque a le code 021 ?', 'Société Générale Algérie.'],
      ['Quelle banque a le code 032 ?', 'Gulf Bank Algérie (AGB).'],
      ['Quel est le code de la BEA, de la BNA et du CPA ?', `BEA : ${c('BEA')}. BNA : ${c('BNA')}. CPA : ${c('CPA')}.`],
      ['Combien de chiffres a un RIB algérien ?', '20 : 3 pour la banque, 5 pour l’agence, 10 pour le compte et 2 pour la clé.'],
      ['Quelle est la différence entre RIB et RIP ?', 'Le RIP est le RIB d’un compte CCP d’Algérie Poste. Il a le même format et commence par 007 99999.'],
      ['Peut-on savoir à qui appartient un RIB ?', 'Non. La clé montre que le numéro est bien formé, rien de plus. Seule la banque, ou le titulaire joint par un moyen déjà connu, peut confirmer.'],
      ['L’Algérie utilise-t-elle l’IBAN ?', 'Iban.com la classe parmi les pays absents du registre officiel des IBAN. Pour un virement en dinars, on utilise le RIB de 20 chiffres.'],
    ],
    method: 'Méthode', methodP: [
      ['La liste et les noms viennent du ', ['Journal officiel n° 09 de 2026', U.joFr], ', page 34, lu aussi ', ['en arabe', U.joAr], ', page 33. Les adresses des sites ont été ouvertes une par une.'],
      ['Nous n’avons pas trouvé de table officielle des codes. Ils viennent de deux services de paiement, ', ['Ria', U.ria], ' et ', ['dLocal', U.dlocal], `, dont les tables concordent pour les ${CODED.length} banques. Le `, ['CPA', U.cpa], ' publie lui-même le sien. Les codes SWIFT viennent de Ria.'],
      ['Le calcul de la clé vient de l’', ['instruction de 1994', U.i1994], ', remplacée en 2004 par un texte dont l’annexe n’est pas en ligne. Nous l’avons donc essayé sur quatre comptes publiés par des organismes publics, trois par le ', ['consulat d’Algérie à Nantes', U.nantes], ' et un par le ', ['CDER', U.cder], ' : les quatre clés sont justes.'],
    ],
    limits: 'Limites', limitsP: ['La liste s’arrête au 4 janvier 2026. Une banque agréée ou fermée depuis n’y figure pas.', 'Les codes et les SWIFT ne viennent pas d’un document de la Banque d’Algérie. Le code 008 n’a été lu que chez dLocal.', 'La page de Trust Bank n’est pas en lien. Cette page ne classe aucune banque et n’en recommande aucune.'],
    fix: 'Signaler un code', fixP: 'Un code manque ou a changé ? Écrivez-nous avec la source, sans joindre de RIB.',
    related: [['Paiement CIB et Edahabia dans une application (guide)', PAY], ['Créer une application de paiement (guide)', WALLET], ['Faux RIB fournisseur : que faire (guide)', FRAUD], ['Applications des banques algériennes', '/applications-bancaires-algerie/'], ['Solutions de paiement en ligne', '/solutions-paiement-en-ligne-algerie/'], ['Jours fériés 2027 : Excel et ICS', '/jours-feries-algerie-2027-calendrier-excel-ics-json/'], ['Logiciels et applications : ce que Symloop construit', '/services/software-engineering/'], ['Toutes nos listes vérifiées', '/tech-algerie/']], home: 'Accueil',
  },
  en: {
    seoTitle: 'List of banks in Algeria 2026: bank codes, SWIFT and RIB',
    seoDescription: `The ${BANKS.length} banks approved in Algeria in 2026 with their bank codes (001 BNA, 002 BEA, 004 CPA, 005 BDL, 021 SGA…), SWIFT codes and a RIB checker. Excel, CSV and JSON files.`,
    keywords: 'list of banks in algeria, banks in algeria, algeria bank code, algeria rib format, algeria rib checker, algeria iban, algeria swift codes',
    title: 'List of banks in Algeria: bank codes, SWIFT and RIB',
    lead: `Algeria has ${BANKS.length} approved banks, according to the official list of 4 January 2026. The bank code is the first three digits of the 20-digit account number, the RIB: ${c('BNA')} for BNA, ${c('BEA')} for BEA, ${c('BADR')} for BADR, ${c('CPA')} for CPA, ${c('BDL')} for BDL, and 007 for an Algérie Poste account (CCP).`,
    verified: 'Verified on', by: 'List published by Symloop', nb: 'banks',
    hTable: 'The banks and their codes', cols: ['Code', 'Bank', 'SWIFT'], none: 'not found', branch: 'branch of a foreign bank',
    pTable: `We found no code for ${NOCODE.length} banks: BNH and the Ziraat branch. Ask the bank, or read the first three digits of a RIB it has issued. Before a transfer, have the SWIFT code confirmed.`,
    hOther: 'Other codes you may see', pOther: 'A RIB can also come from an organisation that is not a bank.',
    download: 'Download the list', free: 'The Excel file also has a sheet that calculates the key of your RIBs, row by row.',
    hCheck: 'Check a RIB', pCheck: 'Paste the 20 digits. The calculation runs in your browser: the number is neither sent nor stored.', input: 'RIB or RIP', sample: 'Try a made-up number', clear: 'Clear',
    st: { empty: 'The result appears here.', chars: 'An Algerian RIB contains digits only.', length: (n) => `${n} digit${n > 1 ? 's' : ''} out of 20. ${n < 20 ? `${20 - n} missing` : `${n - 20} too many`}.`, key: 'The key does not match: a digit is wrong or in the wrong place. Go back to the original RIB. Do not correct the key yourself.', ok: 'The key is right.', unknown: (x) => `No bank on this page has the code ${x}. Check the first three digits.`, sample: 'Code 999 is made up for this example.', proof: 'This does not prove that the account exists, or whose it is.', iban: 'The number you pasted starts with DZ: only its last 20 digits were checked.' },
    parts: ['Bank', 'Branch', 'Account', 'Key'],
    hRib: 'How to read an Algerian RIB', pRib: [['The RIB has 20 digits in an order set by the ', ['Bank of Algeria in 2004', U.i2004], ': 3 for the bank, 5 for the branch, 10 for the account and 2 for the key. For a postal account (CCP) the same number is called a RIP: it starts with 007, then 99999.']],
    hKey: 'Calculating the RIB key', pKey: ['Put the branch and the account side by side, multiply by 100, divide by 97 and keep the remainder. The key is 97 minus that remainder.', 'With our example: 123 0000 456 789 × 100, divided by 97, leaves 87. The key is 97 − 87 = 10.'],
    trap: 'The bank code is not part of the calculation', trapP: 'The key catches any wrong digit in the branch or the account, and any swap of two neighbouring digits. But if the mistake is in the first three digits, the key is still right. So compare the code with the list, and show the name of the bank to the person typing.',
    xl: 'In Excel', xlP: 'RIB in A2, formatted as Text.', js: 'In JavaScript',
    hIban: 'IBAN and SWIFT', pIban: [['For an account in dinars, people give the RIB. ', ['Iban.com', U.iban], ' puts Algeria among the countries missing from the official IBAN register, although numbers in that format are used there, and the transfer service ', ['Ria', U.ria], ' does not accept the IBAN format for an Algerian account: it asks for the 20 digits.'], 'So do not make up an IBAN from a RIB. If someone abroad insists on one, ask your bank which number to give. The SWIFT code identifies the bank, not the account.'],
    hNew: 'What has changed since 2024', pNew: [['The official lists of ', ['January 2024', U.jo24], ' and ', ['January 2025', U.jo25], ' have the same 20 banks. ', ['The January 2026 list', U.joFr], ' adds one: the branch of T.C. Ziraat Bankasi.']],
    hInst: `The ${INSTITUTIONS.length} financial institutions`, pInst: 'The same decision lists the financial institutions. They are not banks.',
    hDev: 'Entering a RIB in software', pDev: 'Supplier records, refunds, payouts to marketplace sellers: this is what we plan for when software stores RIBs.',
    dev: [
      ['Text, never a number', 'A RIB starts with zeros and has 20 digits. Excel keeps only 15 of them, and a JavaScript number is rounded beyond 16.'],
      ['Pasting with spaces', 'The field accepts spaces, dashes and Arabic digits, then stores 20 digits.'],
      ['Show the bank', 'The name of the bank appears after the first three digits. It is the only protection against a mistyped code.'],
      ['Compare the key', 'Recalculate the key and compare. Testing only whether the total divides by 97 lets 00, 98 and 99 through.'],
      ['Do not correct it for the user', 'A wrong key means a wrong digit. Suggesting the right key would hide the mistake.'],
      ['An unknown code warns, without blocking', 'A bank may be new. The software asks for a check instead of refusing.'],
      ['Changing a RIB takes two people', 'One types it, the other calls the supplier on a number already known. The old RIB and the date stay visible.'],
      ['A list that can be updated', 'The Bank of Algeria publishes the list in January. The codes sit in a table, not in the program.'],
    ],
    sym: 'Symloop builds management software, payment platforms and iOS and Android apps from Algiers and Sétif. You approve a written scope before we start, you see a demo every two weeks, and the code and accounts are in your name.', cta: 'Talk about your project',
    faqT: 'Frequently asked questions',
    faq: [
      ['How many banks are there in Algeria?', `${BANKS.length} approved banks on 4 January 2026, of which ${BANKS.filter((b) => b.branch).length} are branches of foreign banks, plus ${INSTITUTIONS.length} financial institutions.`],
      ['Which bank has the code 005?', 'Banque de Développement Local (BDL).'],
      ['Which bank has the code 021?', 'Société Générale Algérie.'],
      ['Which bank has the code 032?', 'Gulf Bank Algérie (AGB).'],
      ['What are the codes of BEA, BNA and CPA?', `BEA: ${c('BEA')}. BNA: ${c('BNA')}. CPA: ${c('CPA')}.`],
      ['How many digits does an Algerian RIB have?', '20: 3 for the bank, 5 for the branch, 10 for the account and 2 for the key.'],
      ['What is the difference between a RIB and a RIP?', 'A RIP is the RIB of an Algérie Poste account (CCP). It has the same format and starts with 007 99999.'],
      ['Can you find out who owns a RIB?', 'No. The key shows that the number is well formed, nothing more. Only the bank, or the holder reached through a contact you already know, can confirm it.'],
      ['Does Algeria use the IBAN?', 'Iban.com puts it among the countries missing from the official IBAN register. For a transfer in dinars, the 20-digit RIB is used.'],
    ],
    method: 'Method', methodP: [
      ['The list and the names come from ', ['Journal officiel no. 09 of 2026', U.joFr], ', page 34, also read ', ['in Arabic', U.joAr], ', page 33. The websites were opened one by one.'],
      ['We found no official table of codes. They come from two payment services, ', ['Ria', U.ria], ' and ', ['dLocal', U.dlocal], `, whose tables agree for the ${CODED.length} banks. `, ['CPA', U.cpa], ' publishes its own. The SWIFT codes come from Ria.'],
      ['The key calculation comes from the ', ['1994 instruction', U.i1994], ', replaced in 2004 by a text whose annex is not online. So we tried it on four accounts published by public bodies, three by the ', ['Algerian consulate in Nantes', U.nantes], ' and one by the ', ['CDER', U.cder], ': all four keys are right.'],
    ],
    limits: 'Limits', limitsP: ['The list stops at 4 January 2026. A bank approved or closed since then is not shown.', 'The codes and SWIFT codes do not come from a Bank of Algeria document. Code 008 was read only at dLocal.', 'Trust Bank’s site is not linked. This page ranks no bank and recommends none.'],
    fix: 'Report a code', fixP: 'Is a code missing, or has one changed? Write to us with the source, and without attaching a RIB.',
    related: [['CIB and Edahabia payment in an application (guide)', PAY], ['Building a payment app (guide)', WALLET], ['Fake supplier RIB: what to do (guide)', FRAUD], ['Apps of the Algerian banks', '/applications-bancaires-algerie/'], ['Online payment solutions', '/solutions-paiement-en-ligne-algerie/'], ['Public holidays 2027: Excel and ICS', '/jours-feries-algerie-2027-calendrier-excel-ics-json/'], ['Software and apps: what Symloop builds', '/services/software-engineering/'], ['All our verified lists', '/tech-algerie/']], home: 'Home',
  },
  ar: {
    seoTitle: 'قائمة البنوك في الجزائر 2026: رمز البنك و SWIFT و RIB',
    seoDescription: `البنوك المعتمدة في الجزائر سنة 2026 وعددها ${BANKS.length}، مع رمز كل بنك (001 BNA، 002 BEA، 004 CPA، 005 BDL، 021 SGA…) ورمز SWIFT وأداة للتحقق من RIB. ملفات Excel و CSV و JSON.`,
    keywords: 'قائمة البنوك في الجزائر, رمز البنك في الجزائر, البنوك المعتمدة في الجزائر, التحقق من RIB, مفتاح RIB, كود سويفت البنوك الجزائرية, code banque algérie',
    title: 'قائمة البنوك في الجزائر: رمز البنك و SWIFT و RIB',
    lead: `في الجزائر ${BANKS.length} بنكاً معتمداً حسب القائمة الرسمية المؤرخة في 4 جانفي 2026. رمز البنك هو الأرقام الثلاثة الأولى من رقم الحساب RIB: ‏${c('BNA')} للبنك الوطني الجزائري، و${c('BEA')} لبنك الجزائر الخارجي، و${c('BADR')} لبنك الفلاحة والتنمية الريفية، و${c('CPA')} للقرض الشعبي الجزائري، و${c('BDL')} لبنك التنمية المحلية، و007 للحساب البريدي CCP.`,
    verified: 'تم التحقق في', by: 'قائمة تنشرها Symloop', nb: 'بنكاً',
    hTable: 'البنوك ورموزها', cols: ['الرمز', 'البنك', 'SWIFT'], none: 'غير موجود', branch: 'فرع بنك أجنبي',
    pTable: 'لم نجد رمز بنكين: البنك الوطني للإسكان وفرع زراعات. اطلبه من البنك، أو اقرأ الأرقام الثلاثة الأولى من RIB أصدره. وقبل أي تحويل، اطلب تأكيد رمز SWIFT.',
    hOther: 'رموز أخرى قد تصادفها', pOther: 'قد يصدر RIB أيضاً عن هيئة ليست بنكاً.',
    download: 'تحميل القائمة', free: 'يحتوي ملف Excel أيضاً على ورقة تحسب مفتاح أرقام RIB سطراً بسطر.',
    hCheck: 'التحقق من RIB', pCheck: 'ألصق الأرقام العشرين. يتم الحساب داخل متصفحك: لا يُرسل الرقم ولا يُحفظ.', input: 'RIB أو RIP', sample: 'تجربة رقم وهمي', clear: 'مسح',
    st: { empty: 'تظهر النتيجة هنا.', chars: 'لا يحتوي RIB الجزائري إلا على أرقام.', length: (n) => `عدد الأرقام: ${n} من 20. ${n < 20 ? `الناقص: ${20 - n}` : `الزائد: ${n - 20}`}.`, key: 'المفتاح لا يطابق: هناك رقم خاطئ أو في غير مكانه. ارجع إلى RIB الأصلي، ولا تصحح المفتاح بنفسك.', ok: 'المفتاح صحيح.', unknown: (x) => `لا يوجد في هذه الصفحة بنك رمزه ${x}. تحقق من الأرقام الثلاثة الأولى.`, sample: 'الرمز 999 وهمي ويخص هذا المثال.', proof: 'هذا لا يثبت أن الحساب موجود، ولا لمن هو.', iban: 'الرقم الذي ألصقته يبدأ بـ DZ: تم التحقق من أرقامه العشرين الأخيرة فقط.' },
    parts: ['البنك', 'الوكالة', 'الحساب', 'المفتاح'],
    hRib: 'كيف تقرأ RIB جزائرياً', pRib: [['يتكون RIB من 20 رقماً بترتيب حدده ', ['بنك الجزائر سنة 2004', U.i2004], ': 3 للبنك، و5 للوكالة، و10 للحساب، و2 للمفتاح. أما الحساب البريدي CCP فيُسمى رقمه RIP، ويبدأ بـ 007 ثم 99999.']],
    hKey: 'حساب مفتاح RIB', pKey: ['ضع رقم الوكالة ثم رقم الحساب جنباً إلى جنب، واضرب في 100، واقسم على 97، واحتفظ بالباقي. المفتاح هو 97 ناقص هذا الباقي.', 'في مثالنا: الباقي من قسمة ‎1230000456789 × 100‎ على 97 هو 87. إذن المفتاح هو 10.'],
    trap: 'رمز البنك لا يدخل في الحساب', trapP: 'يكشف المفتاح كل رقم خاطئ في الوكالة أو الحساب، وكل تبديل بين رقمين متجاورين. لكن إذا كان الخطأ في الأرقام الثلاثة الأولى، يبقى المفتاح صحيحاً. لذلك يجب مقارنة الرمز بالقائمة وعرض اسم البنك على من يكتب الرقم.',
    xl: 'في Excel', xlP: 'ضع RIB في الخلية A2 بتنسيق نص. هذه صيغة Excel بالفرنسية؛ وفي النسخة الإنجليزية تُسمى الدالتان TEXT و MID وتُستعمل الفاصلة.', js: 'في JavaScript',
    hIban: 'IBAN و SWIFT', pIban: [['للحساب بالدينار يُعطى رقم RIB. يضع موقع ', ['Iban.com', U.iban], ' الجزائر ضمن البلدان غير الواردة في السجل الرسمي لأرقام IBAN، مع أن أرقاماً بهذه الصيغة تُستعمل فيها، ولا تقبل خدمة التحويل ', ['Ria', U.ria], ' صيغة IBAN لحساب جزائري: فهي تطلب الأرقام العشرين.'], 'لا تنشئ إذن رقم IBAN بنفسك انطلاقاً من RIB. إذا طلبه طرف في الخارج، اسأل بنكك عن الرقم الذي يجب تقديمه. أما رمز SWIFT فيدل على البنك لا على الحساب.'],
    hNew: 'ما الذي تغير منذ 2024', pNew: [['تضم القائمتان الرسميتان لشهر ', ['جانفي 2024', U.jo24], ' و', ['جانفي 2025', U.jo25], ' البنوك العشرين نفسها. وأضافت ', ['قائمة جانفي 2026', U.joFr], ' بنكاً واحداً: فرع T.C. Ziraat Bankasi.']],
    hInst: 'المؤسسات المالية الثماني', pInst: 'يتضمن المقرر نفسه قائمة المؤسسات المالية. وهي ليست بنوكاً.',
    hDev: 'إدخال RIB في برنامج', pDev: 'بطاقة مورد، أو استرجاع مبلغ، أو دفع مستحقات البائعين في منصة: هذا ما نأخذه في الحسبان عندما يحفظ البرنامج أرقام RIB.',
    dev: [
      ['نص، وليس عدداً', 'يبدأ RIB بأصفار ويضم 20 رقماً. لا يحتفظ Excel إلا بـ 15 رقماً، ويُقرَّب العدد في JavaScript بعد 16 رقماً.'],
      ['اللصق مع المسافات', 'يقبل الحقل المسافات والشرطات والأرقام العربية، ثم يحفظ 20 رقماً.'],
      ['عرض اسم البنك', 'يظهر اسم البنك بعد الأرقام الثلاثة الأولى. إنها الحماية الوحيدة من رمز مكتوب خطأً.'],
      ['مقارنة المفتاح', 'أعد حساب المفتاح وقارن. الاكتفاء باختبار القسمة على 97 يمرر 00 و98 و99.'],
      ['عدم التصحيح بدل المستخدم', 'المفتاح الخاطئ يعني رقماً خاطئاً. اقتراح المفتاح الصحيح يخفي الخطأ.'],
      ['الرمز المجهول ينبه ولا يمنع', 'قد يكون البنك جديداً. يطلب البرنامج التحقق بدل الرفض.'],
      ['تغيير RIB يحتاج شخصين', 'أحدهما يكتب، والآخر يتصل بالمورد على رقم معروف من قبل. ويبقى RIB القديم وتاريخ التغيير ظاهرين.'],
      ['قائمة قابلة للتحديث', 'ينشر بنك الجزائر القائمة في جانفي. الرموز في جدول، وليست داخل البرنامج.'],
    ],
    sym: 'تبني Symloop برامج التسيير ومنصات الدفع وتطبيقات iOS و Android من الجزائر العاصمة وسطيف. تعتمد نطاقاً مكتوباً قبل البداية، وترى عرضاً كل أسبوعين، والشيفرة والحسابات باسمك.', cta: 'لنتحدث عن مشروعك',
    faqT: 'أسئلة شائعة',
    faq: [
      ['كم عدد البنوك في الجزائر؟', `${BANKS.length} بنكاً معتمداً في 4 جانفي 2026، منها ${BANKS.filter((b) => b.branch).length} فروع لبنوك أجنبية، إضافة إلى ${INSTITUTIONS.length} مؤسسات مالية.`],
      ['أي بنك رمزه 005؟', 'بنك التنمية المحلية (BDL).'],
      ['أي بنك رمزه 021؟', 'سوسيتي جينيرال الجزائر.'],
      ['أي بنك رمزه 032؟', 'بنك الخليج الجزائر (AGB).'],
      ['ما رمز BEA و BNA و CPA؟', `بنك الجزائر الخارجي: ${c('BEA')}. البنك الوطني الجزائري: ${c('BNA')}. القرض الشعبي الجزائري: ${c('CPA')}.`],
      ['كم رقماً في RIB الجزائري؟', '20 رقماً: 3 للبنك، و5 للوكالة، و10 للحساب، و2 للمفتاح.'],
      ['ما الفرق بين RIB و RIP؟', 'RIP هو RIB الحساب البريدي CCP. له الشكل نفسه ويبدأ بـ 007 99999.'],
      ['هل يمكن معرفة صاحب RIB؟', 'لا. يبين المفتاح أن الرقم سليم الشكل فقط. التأكيد يأتي من البنك، أو من صاحب الحساب عبر وسيلة اتصال معروفة من قبل.'],
      ['هل تستعمل الجزائر IBAN؟', 'يضعها موقع Iban.com ضمن البلدان غير الواردة في السجل الرسمي. وللتحويل بالدينار يُستعمل RIB المكون من 20 رقماً.'],
    ],
    method: 'المنهجية', methodP: [
      ['القائمة والأسماء من ', ['الجريدة الرسمية رقم 09 لسنة 2026', U.joAr], '، الصفحة 33، وقرأناها أيضاً ', ['بالفرنسية', U.joFr], '، الصفحة 34. وفُتحت المواقع واحداً واحداً.'],
      ['لم نجد جدولاً رسمياً للرموز. مصدرها خدمتا دفع هما ', ['Ria', U.ria], ' و', ['dLocal', U.dlocal], `، ويتطابق جدولاهما في ${CODED.length} بنكاً. وينشر `, ['CPA', U.cpa], ' رمزه بنفسه. أما رموز SWIFT فمن Ria.'],
      ['طريقة حساب المفتاح من ', ['تعليمة 1994', U.i1994], '، التي عوضها سنة 2004 نص ملحقه غير منشور على الإنترنت. لذلك جربناها على أربعة حسابات نشرتها هيئات عمومية: ثلاثة نشرتها ', ['قنصلية الجزائر في نانت', U.nantes], ' وواحد نشره ', ['CDER', U.cder], '. المفاتيح الأربعة صحيحة.'],
    ],
    limits: 'الحدود', limitsP: ['تتوقف القائمة عند 4 جانفي 2026. لا يظهر فيها بنك اعتُمد أو أُغلق بعد ذلك.', 'لا تأتي الرموز ورموز SWIFT من وثيقة لبنك الجزائر. والرمز 008 قرأناه لدى dLocal فقط.', 'لا نضع رابطاً لموقع Trust Bank. هذه الصفحة لا ترتب البنوك ولا توصي بأي منها.'],
    fix: 'الإبلاغ عن رمز', fixP: 'هل ينقص رمز أو تغير؟ راسلنا مع المصدر، ودون إرفاق أي RIB.',
    related: [['الدفع بـ CIB والذهبية داخل تطبيق (دليل)', PAY], ['إنشاء تطبيق دفع (دليل)', WALLET], ['RIB مزيف لمورد: ما العمل (دليل)', FRAUD], ['تطبيقات البنوك الجزائرية', '/applications-bancaires-algerie/'], ['حلول الدفع عبر الإنترنت', '/solutions-paiement-en-ligne-algerie/'], ['العطل الرسمية 2027: Excel و ICS', '/jours-feries-algerie-2027-calendrier-excel-ics-json/'], ['البرامج والتطبيقات: ما تبنيه Symloop', '/services/software-engineering/'], ['كل قوائمنا المتحقق منها', '/tech-algerie/']], home: 'الرئيسية',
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
const CSS = `.bk-f{min-height:56px;padding:0 14px;font-size:clamp(16px,4.6vw,22px);letter-spacing:.02em;font-variant-numeric:tabular-nums;color:#fff;background:#0f0f0f;border:1px solid rgba(255,255,255,.4);border-radius:6px;width:100%;color-scheme:dark}.bk-f:focus-visible{outline:2px solid #E9CD86;outline-offset:2px}.bk-b{min-height:46px;padding:0 18px;border-radius:6px;border:1px solid rgba(255,255,255,.4);background:none;color:#fff;font:inherit;font-size:16px;cursor:pointer}.bk-b:focus-visible{outline:2px solid #E9CD86;outline-offset:2px}`;
const A = { color: '#fff', textDecorationColor: 'rgba(255,255,255,.4)', textUnderlineOffset: 3 };
const PRE = { margin: '12px 0 26px', padding: 18, background: '#0f0f0f', border: '1px solid rgba(255,255,255,.16)', borderRadius: 6, overflowX: 'auto', fontSize: 14, lineHeight: 1.7, textAlign: 'left' };
const H3 = { fontSize: 19, fontWeight: 500, margin: '28px 0 8px' };

function Parts({ values, labels }) {
  return (
    <div dir="ltr" style={{ display: 'flex', flexWrap: 'wrap', gap: '14px 18px', margin: '18px 0 20px' }}>{values.map((v, i) => (
      <div key={labels[i]} style={{ borderTop: `2px solid ${i === 0 ? GOLD : 'rgba(255,255,255,.45)'}`, paddingTop: 8 }}><div style={{ fontSize: 'clamp(20px,5.6vw,28px)', fontWeight: 300, letterSpacing: '.04em', fontVariantNumeric: 'tabular-nums', color: i === 0 ? GOLD : '#fff' }}>{v}</div><bdi style={{ fontSize: 14, color: 'rgba(255,255,255,.7)' }}>{labels[i]}</bdi></div>))}</div>
  );
}

export default function Page({ locale }) {
  const L = ['fr', 'en', 'ar'].includes(locale) ? locale : 'fr';
  const t = T[L]; const rtl = L === 'ar';
  const [rib, setRib] = useState('');
  const r = read(rib);
  const base = `https://symloop.com${L === 'en' ? '' : `/${L}`}/${SLUG}/`;
  const flat = (x) => (typeof x === 'string' ? x : x.map((y) => (typeof y === 'string' ? y : <a key={y[1]} href={y[1]} rel="noopener" target="_blank" style={A}>{y[0]}</a>)));
  const structuredData = [
    { '@context': 'https://schema.org', '@type': 'Dataset', name: t.title, description: t.seoDescription, url: base, inLanguage: ['fr', 'en', 'ar'], dateModified: VERIFIED_ON, isAccessibleForFree: true, spatialCoverage: { '@type': 'Country', name: 'Algeria' }, creator: { '@type': 'Organization', name: 'Symloop', url: 'https://symloop.com/' }, isBasedOn: [U.joFr, U.i2004, U.i1994, U.ria, U.dlocal], distribution: FILES.map(([name, f, type]) => ({ '@type': 'DataDownload', name, encodingFormat: type, contentUrl: `https://symloop.com${f}` })) },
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
          <div style={S.meta}><span>{t.verified} <time dateTime={VERIFIED_ON}>{DATE[L]}</time></span><span>{BANKS.length} {t.nb}</span><span>{t.by}</span></div>

          <section id="codes-banques"><h2 style={{ ...S.h2, marginTop: 40 }}>{t.hTable}</h2>
            <table id="banques" style={{ width: '100%', borderCollapse: 'collapse' }}><thead><tr>{t.cols.map((x) => (<th key={x} scope="col" style={S.th}>{x}</th>))}</tr></thead>
              <tbody>{SORTED.map((b) => (<tr key={b.short} id={b.code ? `code-${b.code}` : undefined}>
                <td style={{ ...S.td, ...(b.code ? S.num : S.small), fontSize: b.code ? 19 : 13, width: 74 }}>{b.code || t.none}</td>
                <td style={S.td}><strong style={{ fontWeight: 500, color: '#fff' }}>{b.site ? <a href={b.site} rel="noopener" target="_blank" style={A}>{b[L]}</a> : b[L]}</strong><div style={S.small}><bdi>{b.short}</bdi>{b.branch ? `${rtl ? '، ' : ', '}${t.branch}` : ''}</div></td>
                <td style={{ ...S.td, fontSize: 14 }}>{b.swift ? <bdi dir="ltr">{b.swift}</bdi> : <span style={S.small}>{t.none}</span>}</td>
              </tr>))}</tbody></table>
            <p style={{ ...S.p, marginTop: 18 }}>{t.pTable}</p>
            <h3 style={H3}>{t.hOther}</h3><p style={S.p}>{t.pOther}</p>
            <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>{OTHERS.map((o) => (<li key={o.code} style={{ ...S.p, margin: '0 0 8px' }}><span style={{ ...S.num, marginInlineEnd: 14 }}>{o.code}</span>{o[L]}</li>))}</ul></section>

          <div style={{ margin: '34px 0 0' }}>
            <strong style={{ fontWeight: 500, fontSize: 17 }}>{t.download}</strong>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, margin: '12px 0 10px' }}>{FILES.map(([name, f]) => (<a key={f} href={f} download style={S.btn}>{name}</a>))}</div>
            <p style={{ ...S.small, fontSize: 14.5, maxWidth: 720 }}>{t.free}</p>
          </div>

          <section id="verifier-un-rib"><h2 style={S.h2}>{t.hCheck}</h2><p id="bk-n" style={S.p}>{t.pCheck}</p>
            <div style={{ maxWidth: 560 }}>
              <label htmlFor="bk-rib" style={{ display: 'block', margin: '20px 0 8px', fontSize: 16 }}>{t.input}</label>
              <input id="bk-rib" className="bk-f" dir="ltr" type="text" inputMode="numeric" autoComplete="off" spellCheck={false} data-clarity-mask="true" aria-describedby="bk-n" placeholder={SAMPLE} value={rib} onChange={(e) => setRib(e.target.value)} />
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, margin: '12px 0 0' }}><button type="button" id="bk-s" className="bk-b" onClick={() => setRib(SAMPLE)}>{t.sample}</button>{rib ? <button type="button" id="bk-c" className="bk-b" onClick={() => setRib('')}>{t.clear}</button> : null}</div>
            </div>
            <div role="status" style={{ minHeight: 120, margin: '22px 0 0' }}>
              {r.k === 'ok' ? (<>
                <div style={{ fontSize: 26, fontWeight: 300, color: GOLD, lineHeight: 1.35 }}>{t.st.ok}{r.bank || r.other ? ` ${(r.bank || r.other)[L]}` : ''}</div>
                <Parts values={[r.code, r.branch, r.account, r.key]} labels={t.parts} />
                {!r.bank && !r.other ? <p style={S.p}>{r.code === '999' ? t.st.sample : t.st.unknown(r.code)}</p> : null}
                <p style={{ ...S.p, margin: 0 }}>{t.st.proof}</p></>) : <p style={{ ...S.p, fontSize: 18, color: r.k === 'empty' ? S.p.color : '#fff' }}>{r.k === 'length' ? t.st.length(r.n) : t.st[r.k]}</p>}
              {r.iban ? <p style={S.p}>{t.st.iban}</p> : null}
            </div></section>

          <section id="lire-un-rib"><h2 style={S.h2}>{t.hRib}</h2>{t.pRib.map((x, i) => (<p key={i} style={S.p}>{flat(x)}</p>))}<Parts values={SAMPLE.split(' ')} labels={t.parts} /></section>

          <section id="cle-rib"><h2 style={S.h2}>{t.hKey}</h2>{t.pKey.map((x) => (<p key={x} style={S.p}>{x}</p>))}
            <h3 style={H3}>{t.trap}</h3><p style={S.p}>{t.trapP}</p>
            <h3 style={H3}>{t.xl}</h3><p style={S.p}>{t.xlP}</p><pre dir="ltr" tabIndex={0} style={PRE}><code>{XL[L]}</code></pre>
            <h3 style={H3}>{t.js}</h3><pre dir="ltr" tabIndex={0} style={PRE}><code>{JS}</code></pre></section>

          <section id="iban-swift"><h2 style={S.h2}>{t.hIban}</h2>{t.pIban.map((x, i) => (<p key={i} style={S.p}>{flat(x)}</p>))}</section>
          <section id="changements"><h2 style={S.h2}>{t.hNew}</h2>{t.pNew.map((x, i) => (<p key={i} style={S.p}>{flat(x)}</p>))}
            <h3 style={H3}>{t.hInst}</h3><p style={S.p}>{t.pInst}</p><ul style={{ ...S.p, margin: 0, paddingInlineStart: 20 }}>{INSTITUTIONS.map((x) => (<li key={x.fr} style={{ margin: '0 0 6px' }}>{rtl ? x.ar : x.fr}</li>))}</ul></section>

          <section id="logiciel-ou-application"><h2 style={S.h2}>{t.hDev}</h2><p style={S.p}>{t.pDev}</p>
            <dl style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,360px),1fr))', gap: '22px 40px', margin: '22px 0 28px' }}>{t.dev.map(([a, b]) => (<div key={a}><dt style={{ fontSize: 17, fontWeight: 500, margin: '0 0 5px' }}>{a}</dt><dd style={{ margin: 0, fontSize: 15.5, lineHeight: 1.65, color: 'rgba(255,255,255,.78)' }}>{b}</dd></div>))}</dl>
            <p style={S.p}>{t.sym}</p><p style={{ margin: '20px 0 0' }}><Link href="/contact/" style={{ ...S.btn, background: GOLD, color: '#000' }}>{t.cta}</Link></p></section>

          <section><h2 style={S.h2}>{t.faqT}</h2>{t.faq.map(([a, b]) => (<div key={a} style={{ borderTop: '1px solid rgba(255,255,255,.12)', padding: '18px 0' }}><h3 style={{ fontSize: 18, fontWeight: 500, margin: '0 0 8px' }}>{a}</h3><p style={{ ...S.p, margin: 0 }}>{b}</p></div>))}</section>

          <section><h2 style={S.h2}>{t.method}</h2>{t.methodP.map((x, i) => (<p key={i} style={S.p}>{flat(x)}</p>))}</section>
          <section><h2 style={S.h2}>{t.limits}</h2>{t.limitsP.map((x) => (<p key={x} style={S.p}>{x}</p>))}</section>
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
