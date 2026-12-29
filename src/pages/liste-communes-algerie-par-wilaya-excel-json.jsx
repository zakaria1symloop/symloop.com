// /liste-communes-algerie-par-wilaya-excel-json/ — source page: Algeria's 1,541 communes by wilaya, French and Arabic names,
// read in the Journal officiel, with CSV, Excel and JSON files to download. FR / EN / AR.
// Data: src/data/sources/algeria-communes.js (same rows as public/data/communes-algerie-1541.*).
import { useMemo, useState } from 'react';
import Link from 'next/link';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SEO from '../components/SEO';
import { WILAYAS, MOVED } from '../data/sources/algeria-wilayas';
import { COMMUNES, FROM_1997, VERIFIED_ON } from '../data/sources/algeria-communes';

const SLUG = 'liste-communes-algerie-par-wilaya-excel-json';
const ADDRESS = '/blog/livrer-sans-adresse-algerie-2027-point-gps-repere-zones-de-livraison-geocodage-confirmation-whatsapp-ce-qu-on-construit/';
const COURIER = '/blog/application-pour-livreur-algerie-2027-preuve-de-livraison-photo-code-signature-hors-ligne/';
const SHOP = '/blog/comment-creer-un-site-e-commerce-en-algerie-2027-paiement-a-la-livraison-livraison-par-wilaya-confirmation-retours-plateforme-ou-sur-mesure/';
const JO = 'https://www.joradp.dz/FTP/jo-francais/';
const FILES = [['Excel', '/data/communes-algerie-1541.xlsx', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'], ['CSV', '/data/communes-algerie-1541.csv', 'text/csv'], ['JSON', '/data/communes-algerie-1541.json', 'application/json']];

const fold = (s) => s.normalize('NFD').replace(/[\u0300-\u036f\u064B-\u065F]/g, '').replace(/[’'`-]/g, ' ').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').toLowerCase().replace(/\s+/g, ' ').trim();
// Consonants only, so that « Medaourouch », « Aine Soltan » or « Bousaada » still find their commune.
const bones = (s) => fold(s).replace(/\b(el|es|al)\b/g, '').replace(/ph/g, 'f').replace(/dj/g, 'j').replace(/[gk]h/g, 'k').replace(/gu/g, 'k').replace(/[gq]/g, 'k').replace(/[aeiouywh\s]/g, '').replace(/(.)\1+/g, '$1');
const BY = Object.fromEntries(WILAYAS.map((w) => [w.code, w]));
const ALL = WILAYAS.flatMap((w) => COMMUNES[w.code].split('|').map((x) => {
  const [fr, ar] = x.split('=');
  const was = w.from || (w.code === '16' ? Object.keys(FROM_1997).find((o) => FROM_1997[o].includes(fr)) : null) || null;
  return { fr, ar, w: w.code, was, kf: fold(fr), ka: fold(ar), b: bones(fr) };
}));
const IN = Object.fromEntries(WILAYAS.map((w) => [w.code, ALL.filter((c) => c.w === w.code)]));
const IN_AR = Object.fromEntries(WILAYAS.map((w) => [w.code, [...IN[w.code]].sort((a, b) => (a.ka < b.ka ? -1 : a.ka > b.ka ? 1 : 0))]));
const TOTAL = ALL.length;
const MOVED26 = WILAYAS.filter((w) => w.since === 2026).reduce((n, w) => n + MOVED[w.code].length, 0);
const MOVED97 = Object.values(FROM_1997).flat().length;
const MARKS = ALL.filter((c) => c.kf !== c.fr.toLowerCase()).length;
const group = (key) => { const m = {}; ALL.forEach((c) => { (m[key(c)] = m[key(c)] || []).push(c); }); return Object.values(m).filter((l) => l.length > 1).sort((a, b) => b.length - a.length || (key(a[0]) < key(b[0]) ? -1 : 1)); };
const TWINS_FR = group((c) => c.kf);
const TWINS_AR = group((c) => c.ar);
const size = (g) => g.reduce((n, l) => n + l.length, 0);
const SORTED = [...WILAYAS].sort((a, b) => b.communes - a.communes || (a.code < b.code ? -1 : 1));
const MAX = SORTED[0]; const MIN = SORTED[SORTED.length - 1].communes;
const LEAST = WILAYAS.filter((w) => w.communes === MIN);
const nm = (w, L) => (L === 'ar' ? w.ar : L === 'en' && w.code === '16' ? 'Algiers' : w.fr);
const and = (list, L) => (L === 'ar' ? `${list.slice(0, -1).join('، ')} و${list[list.length - 1]}` : `${list.slice(0, -1).join(', ')} ${L === 'en' ? 'and' : 'et'} ${list[list.length - 1]}`);
const coded = (list, L) => and(list.map((w) => `${w.code} ${nm(w, L)}`), L);
const n4 = (n, L) => (n < 1000 ? String(n) : `${Math.floor(n / 1000)}${L === 'fr' ? ' ' : ','}${String(n % 1000).padStart(3, '0')}`);
const cc = (n, L) => (L === 'ar' ? (n === 1 ? 'بلدية واحدة' : n === 2 ? 'بلديتان' : `${n} ${n < 11 ? 'بلديات' : 'بلدية'}`) : `${n} commune${n > 1 ? 's' : ''}`);
const names = (code, L) => and((L === 'ar' ? IN_AR : IN)[code].map((c) => (L === 'ar' ? c.ar : c.fr)), L);
const DATE = (L) => new Date(`${VERIFIED_ON}T12:00:00Z`).toLocaleDateString(L === 'ar' ? 'ar-DZ-u-nu-latn' : L === 'en' ? 'en-GB' : 'fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
const SNIPPET = `// communes.json = ${FILES[2][1].split('/').pop()}
const { wilayas } = await fetch('/communes.json').then((r) => r.json());
const oran = wilayas.find((w) => w.code === '31').communes;
// [{ fr: 'Aïn Biya', ar: 'عين البيه' }, …]`;

const TEXTS = [
  ['1984/F1984006.pdf', { fr: 'Loi n° 84-09 du 4 février 1984, JO n° 6 : les communes de chaque wilaya, une par une', en: 'Law no. 84-09 of 4 February 1984, JO no. 6: the communes of each wilaya, one by one', ar: 'القانون رقم 84-09 المؤرخ في 4 فبراير 1984، الجريدة الرسمية رقم 6: بلديات كل ولاية، واحدة واحدة' }],
  ['1984/F1984019.pdf', { fr: 'Rectificatif de la loi n° 84-09, JO n° 19 du 8 mai 1984 : Guettena et El Mamounia sont deux communes, le total passe à 1 541', en: 'Correction to law no. 84-09, JO no. 19 of 8 May 1984: Guettena and El Mamounia are two communes, the total becomes 1,541', ar: 'استدراك القانون رقم 84-09، الجريدة الرسمية رقم 19 المؤرخة في 8 مايو 1984: قطنة والمأمونية بلديتان، فيصبح المجموع 1,541' }],
  ['1997/F1997038.pdf', { fr: 'Ordonnance n° 97-14 du 31 mai 1997, JO n° 38 : 24 communes rattachées à Alger', en: 'Ordinance no. 97-14 of 31 May 1997, JO no. 38: 24 communes attached to Algiers', ar: 'الأمر رقم 97-14 المؤرخ في 31 مايو 1997، الجريدة الرسمية رقم 38: إلحاق 24 بلدية بالجزائر' }],
  ['1997/F1997051.pdf', { fr: 'Décret présidentiel n° 97-292 du 2 août 1997, JO n° 51 : les 57 communes d’Alger', en: 'Presidential decree no. 97-292 of 2 August 1997, JO no. 51: the 57 communes of Algiers', ar: 'المرسوم الرئاسي رقم 97-292 المؤرخ في 2 غشت 1997، الجريدة الرسمية رقم 51: بلديات الجزائر الـ57' }],
  ['2019/F2019078.pdf', { fr: 'Loi n° 19-12 du 11 décembre 2019, JO n° 78 : dix wilayas du Sud et leurs communes', en: 'Law no. 19-12 of 11 December 2019, JO no. 78: ten southern wilayas and their communes', ar: 'القانون رقم 19-12 المؤرخ في 11 ديسمبر 2019، الجريدة الرسمية رقم 78: عشر ولايات في الجنوب وبلدياتها' }],
  ['2021/F2021022.pdf', { fr: 'Ordonnance n° 21-03 du 25 mars 2021, JO n° 22 : El Borma revient à Ouargla', en: 'Ordinance no. 21-03 of 25 March 2021, JO no. 22: El Borma goes back to Ouargla', ar: 'الأمر رقم 21-03 المؤرخ في 25 مارس 2021، الجريدة الرسمية رقم 22: عودة البرمة إلى ورقلة' }],
  ['2026/F2026025.pdf', { fr: 'Loi n° 26-06 du 4 avril 2026, JO n° 25 : 69 wilayas et 1 541 communes', en: 'Law no. 26-06 of 4 April 2026, JO no. 25: 69 wilayas and 1,541 communes', ar: 'القانون رقم 26-06 المؤرخ في 4 أبريل 2026، الجريدة الرسمية رقم 25: 69 ولاية و1,541 بلدية' }],
];

const T = {
  fr: {
    seoTitle: 'Liste des communes d’Algérie par wilaya (2026) : Excel, JSON',
    seoDescription: `Liste des ${n4(TOTAL, 'fr')} communes d’Algérie par wilaya, en français et en arabe, avec les 69 wilayas de 2026. Fichiers Excel, CSV et JSON à télécharger, lus dans le Journal officiel.`,
    keywords: 'liste des communes d’algérie, communes algérie par wilaya, liste des communes par wilaya, communes algérie excel, communes algérie json, 1541 communes',
    title: 'Liste des communes d’Algérie par wilaya : Excel, CSV et JSON',
    lead: `L’Algérie compte ${n4(TOTAL, 'fr')} communes réparties dans ${WILAYAS.length} wilayas. ${MAX.fr} en a le plus (${MAX.communes}), et quatre wilayas du Sud n’en ont que deux : ${coded(LEAST, 'fr')}.`,
    verified: 'Vérifié le', by: 'Liste publiée par Symloop', communes: 'communes', download: 'Télécharger la liste complète', free: 'Une ligne par commune : nom en français, nom en arabe, code et nom de la wilaya, ancienne wilaya, texte officiel. Vous pouvez reprendre ces fichiers dans votre site ou votre logiciel.',
    search: 'Chercher une commune', ph: 'El Marsa, Bou Saâda, العلمة…', pick: 'Ou choisir une wilaya', every: 'Toutes les wilayas', was: (c) => `avant : ${c.was} ${BY[c.was].fr}`,
    shown: (n) => (n > 1 ? `${n4(n, 'fr')} communes trouvées` : n ? '1 commune trouvée' : 'Aucune commune trouvée. Essayez les premières lettres, l’autre langue, ou choisissez la wilaya.'), near: (n) => `Pas de nom identique. ${n > 1 ? `${n} noms s’en approchent` : 'Un nom s’en approche'} :`, first: 'Voici les 80 premières. Ajoutez une lettre pour réduire la liste.',
    hList: 'Les communes de chaque wilaya', pList: 'Ouvrez une wilaya pour lire ses communes, dans l’ordre alphabétique.',
    hTwin: 'Un même nom, plusieurs wilayas : les communes homonymes', pTwin: [`${TWINS_FR.length} noms sont portés par plusieurs communes, ${size(TWINS_FR)} en tout. En arabe, c’est plus fréquent encore : ${TWINS_AR.length} noms pour ${size(TWINS_AR)} communes.`, '« العلمة » désigne ainsi El Eulma, dans la wilaya de Sétif, et Eulma, dans celle d’Annaba. Écrit seul sur un colis, ce nom ne dit pas où aller.'], twinMore: 'Voir tous les noms qui se répètent', twinCols: ['Nom', 'Wilayas'],
    hDev: 'Mettre les communes dans un formulaire ou une application', pDev: 'Une liste de communes paraît simple, jusqu’à la première commande partie dans la mauvaise ville. Voici ce que nous réglons avant de la brancher.',
    dev: [
      ['Le nom ne suffit pas', 'Trois communes s’appellent El Marsa, dans les wilayas de Chlef, d’Alger et de Skikda. Enregistrez toujours la wilaya avec la commune. Dans ce fichier, la paire « code de wilaya + nom » est unique.'],
      ['Votre propre numéro', 'Nous n’avons lu aucun code de commune dans ces textes. Donnez à chaque ligne un numéro à vous, et ne le réutilisez jamais pour une autre commune.'],
      ['Jamais une liste de 1 541 lignes', `Sur un téléphone, personne ne la fait défiler. Une fois la wilaya choisie, il reste au plus ${MAX.communes} noms.`],
      ['Ou commencer par la commune', 'Le client tape trois lettres, et chaque proposition montre sa wilaya à côté du nom. Il choisit une fois, et deux champs sont remplis.'],
      ['Accepter l’écriture de chacun', `${MARKS} noms portent un accent ou une apostrophe. « Benaïria », « Benairia » et « بنايرية » doivent mener à la même ligne.`],
      ['Garder l’ancienne wilaya', `${MOVED26} communes ont changé de wilaya en 2026. La colonne « ancienne wilaya » retrouve un client enregistré à Laghouat qui vit aujourd’hui dans la wilaya d’Aflou.`],
      ['Rapprocher la liste du transporteur', 'Il écrit parfois un nom autrement, ou regroupe plusieurs communes. Faites la correspondance une fois, à la main, et gardez-la dans une table.'],
      ['Deux langues, une seule ligne', 'Le français et l’arabe sont deux noms de la même commune, jamais deux communes. Changer la langue de l’écran ne doit pas changer l’adresse.'],
    ],
    code: 'Lire le fichier JSON', codeP: 'Copiez le fichier sur votre serveur plutôt que de le lire chez nous : votre formulaire restera ainsi indépendant de notre site.',
    sym: 'Symloop construit des logiciels, des boutiques en ligne et des applications iOS et Android pour des entreprises qui livrent ou interviennent dans tout le pays, depuis Alger et Sétif. Vous validez un périmètre écrit avant le départ, vous voyez une démonstration toutes les deux semaines, et le code comme les comptes sont à votre nom.', cta: 'Parler de votre projet',
    method: 'Méthode', methodP: ['Nous avons lu les listes dans le Journal officiel, sur joradp.dz, dans l’édition française et dans l’édition arabe. Les pages de 1984 sont des images : les noms y ont été relevés à l’œil, puis chaque nom français a été comparé à son équivalent arabe.', 'Chaque wilaya suit le texte le plus récent qui donne sa liste : la loi de 2026, l’ordonnance de 2021, la loi de 2019, le décret de 1997 pour Alger, et la loi de 1984 pour les autres.', `Le compte de chaque wilaya a été vérifié avec le nombre écrit dans son article, et la somme donne ${n4(TOTAL, 'fr')}, le total fixé par la loi.`],
    limits: 'Limites', limitsP: ['Les noms sont ceux des textes. Certains s’écrivent autrement aujourd’hui, et une commune a pu changer de nom depuis sans que cette page le montre. Le chef-lieu suit l’écriture du décret qui nomme sa wilaya.', 'L’édition arabe de 1984 écrit souvent « ى » à la place de « ي » et omet des hamzas en début de mot. Nous avons rétabli l’écriture courante, sans changer les noms.', 'Ce fichier ne contient ni code de commune, ni code postal, ni daïra, ni population. Il n’est pas un avis juridique : seul le Journal officiel fait foi.'],
    texts: 'Les textes officiels', fix: 'Corriger un nom', fixP: 'Une erreur, ou un texte plus récent ? Écrivez-nous avec la référence du Journal officiel.', faqT: 'Questions fréquentes',
    faq: [
      ['Combien y a-t-il de communes en Algérie ?', `${n4(TOTAL, 'fr')}. Ce total est écrit dans la loi n° 26-06 du 4 avril 2026. Il est le même depuis le rectificatif de mai 1984 ; ce sont les wilayas qui ont changé, de 48 à ${WILAYAS.length}.`],
      ['Où télécharger la liste des communes d’Algérie en Excel ?', 'En haut de cette page, en Excel, en CSV et en JSON. Le fichier Excel a une deuxième feuille avec le nombre de communes de chaque wilaya.'],
      ['Quelle wilaya a le plus de communes ?', `${SORTED.slice(0, 5).map((w) => `${w.fr} (${w.communes})`).join(', ')}. À l’autre bout, ${and(LEAST.map((w) => w.fr), 'fr')} en ont ${MIN} chacune.`],
      ['Combien de communes compte Alger ?', `${BY['16'].communes}. La loi de 1984 en donnait 33 ; l’ordonnance de 1997 en a ajouté ${MOVED97}, prises à Tipaza (${FROM_1997['42'].length}), Boumerdès (${FROM_1997['35'].length}) et Blida (${FROM_1997['09'].length}).`],
      ['Quelles sont les communes d’Oran ?', `Les ${BY['31'].communes} communes de la wilaya d’Oran sont ${names('31', 'fr')}.`],
      ['Quelles sont les communes de Constantine ?', `Elles sont ${BY['25'].communes} : ${names('25', 'fr')}.`],
      ['Quelles communes ont changé de wilaya en 2026 ?', `${MOVED26} communes, parties vers onze nouvelles wilayas. Elles portent la mention de leur ancienne wilaya dans la recherche et dans les fichiers.`],
      ['Existe-t-il un code officiel pour chaque commune ?', 'Les textes que nous avons lus donnent des numéros aux wilayas, pas aux communes. Si un partenaire vous envoie des codes, demandez-lui la liste qui va avec.'],
      ['Le fichier donne-t-il les codes postaux ?', 'Non. Un code postal désigne un bureau de poste, et une commune peut en avoir plusieurs. Il vient d’Algérie Poste, pas des lois sur les communes.'],
      ['Pourquoi ma commune n’est-elle pas trouvée ?', 'Son nom d’usage est peut-être différent de celui du texte. La recherche accepte les accents manquants et les orthographes proches ; sinon, ouvrez la liste de votre wilaya.'],
    ],
    related: [['Les 69 wilayas et leurs codes', '/liste-69-wilayas-algerie-codes-excel-json/'], ['Livrer sans adresse précise (guide)', ADDRESS], ['Application pour livreur (guide)', COURIER], ['Créer un site e-commerce avec livraison par wilaya (guide)', SHOP], ['API de livraison et de paiement en Algérie', '/api-livraison-paiement-algerie/'], ['Logiciels et applications : ce que Symloop construit', '/services/software-engineering/'], ['Toutes nos listes vérifiées', '/tech-algerie/']], home: 'Accueil',
  },
  en: {
    seoTitle: 'List of communes in Algeria by wilaya (2026): Excel, JSON',
    seoDescription: `All ${n4(TOTAL, 'en')} communes (municipalities) of Algeria by wilaya, in French and Arabic, with the 69 wilayas of 2026. Excel, CSV and JSON files to download, read in the official gazette.`,
    keywords: 'algeria communes list, algeria municipalities list, communes by wilaya algeria, algeria cities json, algeria communes excel, 1541 communes algeria',
    title: 'List of communes in Algeria by wilaya: Excel, CSV and JSON',
    lead: `Algeria has ${n4(TOTAL, 'en')} communes (municipalities) in ${WILAYAS.length} wilayas (provinces). ${MAX.fr} has the most (${MAX.communes}), and four southern wilayas have only two: ${coded(LEAST, 'en')}.`,
    verified: 'Verified on', by: 'List published by Symloop', communes: 'communes', download: 'Download the full list', free: 'One row per commune: French name, Arabic name, wilaya code and name, former wilaya, official text. You can use these files in your website or software.',
    search: 'Search a commune', ph: 'El Marsa, Bou Saâda, العلمة…', pick: 'Or choose a wilaya', every: 'All wilayas', was: (c) => `was in ${c.was} ${nm(BY[c.was], 'en')}`,
    shown: (n) => (n > 1 ? `${n4(n, 'en')} communes found` : n ? '1 commune found' : 'No commune found. Try the first letters, the other language, or choose the wilaya.'), near: (n) => `No exact name. ${n > 1 ? `${n} names come close` : 'One name comes close'}:`, first: 'These are the first 80. Add a letter to shorten the list.',
    hList: 'The communes of each wilaya', pList: 'Open a wilaya to read its communes in alphabetical order.',
    hTwin: 'Same name, different wilaya: the names that repeat', pTwin: [`${TWINS_FR.length} names belong to more than one commune, ${size(TWINS_FR)} communes in all. In Arabic it happens more often: ${TWINS_AR.length} names for ${size(TWINS_AR)} communes.`, '“العلمة” is both El Eulma, in the wilaya of Sétif, and Eulma, in the wilaya of Annaba. Written alone on a parcel, the name does not say where to go.'], twinMore: 'See every name that repeats', twinCols: ['Name', 'Wilayas'],
    hDev: 'Putting the communes in a form or an app', pDev: 'A list of communes looks simple until the first order leaves for the wrong town. This is what we settle before we plug it in.',
    dev: [
      ['The name is not enough', 'Three communes are called El Marsa, in the wilayas of Chlef, Algiers and Skikda. Always store the wilaya with the commune. In this file, the pair “wilaya code + name” is unique.'],
      ['Your own number', 'We read no commune code in these texts. Give each row a number of your own, and never reuse it for another commune.'],
      ['Never a list of 1,541 lines', `Nobody scrolls through it on a phone. Once the wilaya is chosen, at most ${MAX.communes} names are left.`],
      ['Or start with the commune', 'The customer types three letters, and each suggestion shows its wilaya beside the name. One choice fills two fields.'],
      ['Accept every spelling', `${MARKS} names carry an accent or an apostrophe. “Benaïria”, “Benairia” and “بنايرية” must lead to the same row.`],
      ['Keep the former wilaya', `${MOVED26} communes changed wilaya in 2026. The “former wilaya” column finds a customer saved under Laghouat who now lives in the wilaya of Aflou.`],
      ['Match the carrier’s list', 'It sometimes spells a name differently, or groups several communes. Do the matching once, by hand, and keep it in a table.'],
      ['Two languages, one row', 'French and Arabic are two names for one commune, never two communes. Switching the screen language must not change the address.'],
    ],
    code: 'Reading the JSON file', codeP: 'Copy the file to your own server rather than reading it from ours, so your form does not depend on our site.',
    sym: 'Symloop builds software, online shops and iOS and Android apps for companies that deliver or work across the whole country, from Algiers and Sétif. You approve a written scope before we start, you see a demo every two weeks, and the code and the accounts are in your name.', cta: 'Talk about your project',
    method: 'Method', methodP: ['We read the lists in the official gazette (Journal officiel), on joradp.dz, in both the French and the Arabic editions. The 1984 pages are images: the names were read by eye, then each French name was compared with its Arabic equivalent.', 'Each wilaya follows the most recent text that lists its communes: the 2026 law, the 2021 ordinance, the 2019 law, the 1997 decree for Algiers, and the 1984 law for the others.', `The count for each wilaya was checked against the number written in its article, and the sum is ${n4(TOTAL, 'en')}, the total set by the law.`],
    limits: 'Limits', limitsP: ['Names are the ones in the texts. Some are written differently today, and a commune may have been renamed since without this page showing it. The seat of a wilaya follows the spelling of the decree that names the wilaya.', 'The 1984 Arabic edition often prints “ى” for “ي” and leaves out the hamza at the start of a word. We restored the usual spelling and did not change the names.', 'This file has no commune code, postal code, daïra or population. It is not legal advice: only the official gazette is authoritative.'],
    texts: 'The official texts (in French)', fix: 'Correct a name', fixP: 'A mistake, or a more recent text? Write to us with the reference in the official gazette.', faqT: 'Frequently asked questions',
    faq: [
      ['How many communes are there in Algeria?', `${n4(TOTAL, 'en')}. The total is written in law no. 26-06 of 4 April 2026. It has been the same since the correction of May 1984; it is the wilayas that changed, from 48 to ${WILAYAS.length}.`],
      ['Where can I download the communes of Algeria in Excel?', 'At the top of this page, in Excel, CSV and JSON. The Excel file has a second sheet with the number of communes in each wilaya.'],
      ['Which wilaya has the most communes?', `${SORTED.slice(0, 5).map((w) => `${nm(w, 'en')} (${w.communes})`).join(', ')}. At the other end, ${and(LEAST.map((w) => w.fr), 'en')} have ${MIN} each.`],
      ['How many communes does Algiers have?', `${BY['16'].communes}. The 1984 law listed 33; the 1997 ordinance added ${MOVED97}, taken from Tipaza (${FROM_1997['42'].length}), Boumerdès (${FROM_1997['35'].length}) and Blida (${FROM_1997['09'].length}).`],
      ['What are the communes of Oran?', `The ${BY['31'].communes} communes of the wilaya of Oran are ${names('31', 'en')}.`],
      ['What are the communes of Constantine?', `There are ${BY['25'].communes}: ${names('25', 'en')}.`],
      ['Which communes changed wilaya in 2026?', `${MOVED26} communes, which went to eleven new wilayas. The search and the files show their former wilaya.`],
      ['Is there an official code for each commune?', 'The texts we read give numbers to wilayas, not to communes. If a partner sends you codes, ask for the list that goes with them.'],
      ['Does the file include postal codes?', 'No. A postal code belongs to a post office, and one commune can have several. It comes from Algérie Poste, not from the laws on communes.'],
      ['Why can’t I find my commune?', 'Its everyday name may differ from the one in the text. The search accepts missing accents and close spellings; otherwise, open the list of your wilaya.'],
    ],
    related: [['The 69 wilayas and their codes', '/liste-69-wilayas-algerie-codes-excel-json/'], ['Delivering without a precise address (guide)', ADDRESS], ['Courier app (guide)', COURIER], ['Building an online shop with delivery by wilaya (guide)', SHOP], ['Delivery and payment APIs in Algeria', '/api-livraison-paiement-algerie/'], ['Software and apps: what Symloop builds', '/services/software-engineering/'], ['All our verified lists', '/tech-algerie/']], home: 'Home',
  },
  ar: {
    seoTitle: 'قائمة بلديات الجزائر حسب الولاية (2026): Excel و JSON',
    seoDescription: `قائمة بلديات الجزائر الـ${n4(TOTAL, 'ar')} حسب الولاية، بالعربية والفرنسية، مع الولايات الـ69 لسنة 2026. ملفات Excel و CSV و JSON للتحميل، مقروءة في الجريدة الرسمية.`,
    keywords: 'بلديات الجزائر, قائمة بلديات الجزائر, بلديات الجزائر حسب الولايات, عدد بلديات الجزائر, بلديات الجزائر Excel, بلديات الجزائر JSON',
    title: 'قائمة بلديات الجزائر حسب الولاية: Excel و CSV و JSON',
    lead: `تضم الجزائر ${n4(TOTAL, 'ar')} بلدية موزعة على ${WILAYAS.length} ولاية. وتضم ${MAX.ar} أكبر عدد منها (${MAX.communes})، بينما لا تضم أربع ولايات في الجنوب إلا بلديتين: ${coded(LEAST, 'ar')}.`,
    verified: 'تم التحقق في', by: 'قائمة منشورة من طرف Symloop', communes: 'بلدية', download: 'تحميل القائمة الكاملة', free: 'سطر لكل بلدية: الاسم بالفرنسية، والاسم بالعربية، ورقم الولاية واسمها، والولاية السابقة، والنص الرسمي. يمكنكم استعمال هذه الملفات في موقعكم أو برنامجكم.',
    search: 'ابحثوا عن بلدية', ph: 'المرسى، بوسعادة، El Eulma…', pick: 'أو اختاروا ولاية', every: 'كل الولايات', was: (c) => `كانت في ${BY[c.was].ar} (${c.was})`,
    shown: (n) => (n ? `عدد البلديات المطابقة: ${n4(n, 'ar')}` : 'لا توجد بلدية مطابقة. جرّبوا الحروف الأولى أو اللغة الأخرى، أو اختاروا الولاية.'), near: (n) => `لا يوجد اسم مطابق تماماً. عدد الأسماء القريبة منه: ${n}`, first: 'هذه أول 80 بلدية. أضيفوا حرفاً لتقصير القائمة.',
    hList: 'بلديات كل ولاية', pList: 'افتحوا ولاية لقراءة بلدياتها مرتبة أبجدياً.',
    hTwin: 'اسم واحد وولايات مختلفة: الأسماء المتكررة', pTwin: [`في الكتابة العربية تحمل ${size(TWINS_AR)} بلديات ${TWINS_AR.length} اسماً متكرراً. وفي الكتابة الفرنسية تتقاسم ${size(TWINS_FR)} بلدية ${TWINS_FR.length} اسماً.`, 'فاسم «العلمة» يدل على بلدية في ولاية سطيف (El Eulma) وعلى أخرى في ولاية عنابة (Eulma). وإذا كُتب وحده على طرد، فلا أحد يعرف الوجهة.'], twinMore: 'عرض كل الأسماء المتكررة', twinCols: ['الاسم', 'الولايات'],
    hDev: 'إدراج البلديات في استمارة أو تطبيق', pDev: 'تبدو قائمة البلديات بسيطة، إلى أن يذهب أول طلب إلى المدينة الخطأ. هذا ما نحسمه قبل ربطها.',
    dev: [
      ['الاسم وحده لا يكفي', 'ثلاث بلديات اسمها المرسى، في ولايات الشلف والجزائر وسكيكدة. سجّلوا الولاية دائماً مع البلدية. في هذا الملف، «رقم الولاية + الاسم» لا يتكرر أبداً.'],
      ['رقم خاص بكم', 'لم نجد في هذه النصوص أي رمز للبلديات. أعطوا كل سطر رقماً خاصاً بكم، ولا تعيدوا استعماله لبلدية أخرى.'],
      ['لا لقائمة من 1,541 سطراً', `لا أحد يمررها على الهاتف. وبعد اختيار الولاية لا يبقى إلا ${MAX.communes} اسماً على الأكثر.`],
      ['أو البدء بالبلدية', 'يكتب الزبون ثلاثة أحرف، ويظهر بجانب كل اقتراح اسم ولايته. اختيار واحد يملأ خانتين.'],
      ['قبول كل طرق الكتابة', `في الكتابة الفرنسية ${MARKS} اسماً فيه حركة أو فاصلة عليا. ويجب أن تؤدي «Benaïria» و«Benairia» و«بنايرية» إلى السطر نفسه.`],
      ['الاحتفاظ بالولاية السابقة', `غيّرت ${MOVED26} بلديات ولايتها في 2026. وعمود «الولاية السابقة» يساعدكم على إيجاد زبون مسجَّل في الأغواط وهو يسكن اليوم في ولاية أفلو.`],
      ['المطابقة مع قائمة شركة التوصيل', 'قد تكتب الشركة الاسم بطريقة أخرى، أو تجمع عدة بلديات. أنجزوا المطابقة مرة واحدة يدوياً، واحفظوها في جدول.'],
      ['لغتان وسطر واحد', 'العربية والفرنسية اسمان لبلدية واحدة، وليستا بلديتين. وتغيير لغة الشاشة يجب ألا يغيّر العنوان.'],
    ],
    code: 'قراءة ملف JSON', codeP: 'انسخوا الملف إلى خادمكم بدل قراءته من موقعنا، حتى لا تعتمد استمارتكم على موقعنا.',
    sym: 'تبني Symloop، من الجزائر العاصمة وسطيف، برامج ومتاجر إلكترونية وتطبيقات iOS و Android لشركات توصل أو تتدخل في كل أنحاء البلاد. توافقون على نطاق عمل مكتوب قبل البدء، وتشاهدون عرضاً كل أسبوعين، وتكون الشيفرة والحسابات باسمكم.', cta: 'لنتحدث عن مشروعكم',
    method: 'المنهج', methodP: ['قرأنا القوائم في الجريدة الرسمية، على موقع joradp.dz، في الطبعتين العربية والفرنسية. صفحات 1984 صور ممسوحة: نقلنا الأسماء منها بالعين، ثم قارنّا كل اسم فرنسي بمقابله العربي.', 'تتبع كل ولاية أحدث نص يذكر قائمة بلدياتها: قانون 2026، ثم أمر 2021، ثم قانون 2019، ثم مرسوم 1997 بالنسبة إلى الجزائر، وقانون 1984 بالنسبة إلى البقية.', `راجعنا عدد بلديات كل ولاية مع العدد المكتوب في مادتها، والمجموع هو ${n4(TOTAL, 'ar')}، وهو العدد الذي حدده القانون.`],
    limits: 'الحدود', limitsP: ['الأسماء هي أسماء النصوص. بعضها يُكتب اليوم بطريقة أخرى، وقد تكون بلدية غيّرت اسمها منذ ذلك الحين دون أن يظهر ذلك هنا. أما مقر الولاية فيتبع كتابة المرسوم الذي يسمّي الولاية.', 'تكتب الطبعة العربية لسنة 1984 غالباً «ى» بدل «ي» وتحذف الهمزة في بداية الكلمة. أعدنا الكتابة المعتادة ولم نغيّر الأسماء. وكتبت تلك الطبعة «قطنة المأمونية» في سطر واحد، وهما بلديتان حسب الاستدراك.', 'لا يحتوي هذا الملف على رمز للبلدية ولا على الرمز البريدي ولا الدائرة ولا عدد السكان. وهو ليس استشارة قانونية: الجريدة الرسمية وحدها هي المرجع.'],
    texts: 'النصوص الرسمية (النسخة الفرنسية)', fix: 'تصحيح اسم', fixP: 'هل وجدتم خطأً أو نصاً أحدث؟ اكتبوا إلينا مع مرجع الجريدة الرسمية.', faqT: 'أسئلة متكررة',
    faq: [
      ['كم عدد بلديات الجزائر؟', `${n4(TOTAL, 'ar')} بلدية. هذا العدد مكتوب في القانون رقم 26-06 المؤرخ في 4 أبريل 2026، وهو نفسه منذ استدراك مايو 1984. الذي تغيّر هو عدد الولايات، من 48 إلى ${WILAYAS.length}.`],
      ['أين أجد قائمة بلديات الجزائر بصيغة Excel؟', 'في أعلى هذه الصفحة، بصيغ Excel و CSV و JSON. ويحتوي ملف Excel على ورقة ثانية فيها عدد بلديات كل ولاية.'],
      ['ما هي الولاية التي تضم أكبر عدد من البلديات؟', `${SORTED.slice(0, 5).map((w) => `${w.ar} (${w.communes})`).join('، ')}. وفي المقابل تضم كل من ${and(LEAST.map((w) => w.ar), 'ar')} بلديتين فقط.`],
      ['كم عدد بلديات ولاية الجزائر؟', `${BY['16'].communes} بلدية. ذكر قانون 1984 منها 33، وأضاف أمر 1997 إليها ${MOVED97} بلدية من تيبازة (${FROM_1997['42'].length}) وبومرداس (${FROM_1997['35'].length}) والبليدة (${FROM_1997['09'].length}).`],
      ['ما هي بلديات وهران؟', `بلديات ولاية وهران الـ${BY['31'].communes} هي: ${names('31', 'ar')}.`],
      ['ما هي بلديات قسنطينة؟', `عددها ${BY['25'].communes}: ${names('25', 'ar')}.`],
      ['ما هي البلديات التي غيّرت ولايتها في 2026؟', `${MOVED26} بلديات انتقلت إلى إحدى عشرة ولاية جديدة. ويُظهر البحث والملفات ولايتها السابقة.`],
      ['هل يوجد رمز رسمي لكل بلدية؟', 'النصوص التي قرأناها تعطي أرقاماً للولايات لا للبلديات. وإذا أرسل إليكم شريك رموزاً، فاطلبوا منه القائمة الخاصة بها.'],
      ['هل يحتوي الملف على الرموز البريدية؟', 'لا. الرمز البريدي يخص مكتب بريد، وقد يكون في البلدية الواحدة أكثر من مكتب. مصدره بريد الجزائر، لا قوانين البلديات.'],
      ['لماذا لا أجد بلديتي؟', 'قد يختلف اسمها المتداول عن الاسم الوارد في النص. يقبل البحث الأسماء من دون حركات والكتابات القريبة، وإلا فافتحوا قائمة ولايتكم.'],
    ],
    related: [['الولايات الـ69 وأرقامها', '/liste-69-wilayas-algerie-codes-excel-json/'], ['التوصيل من دون عنوان دقيق (دليل)', ADDRESS], ['تطبيق الموصّل (دليل)', COURIER], ['إنشاء متجر إلكتروني مع التوصيل حسب الولاية (دليل)', SHOP], ['واجهات التوصيل والدفع في الجزائر', '/api-livraison-paiement-algerie/'], ['البرامج والتطبيقات: ما تبنيه Symloop', '/services/software-engineering/'], ['كل قوائمنا الموثقة', '/tech-algerie/']], home: 'الرئيسية',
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
const FR = ({ children }) => <bdi dir="ltr" lang="fr">{children}</bdi>;
const AR = ({ children }) => <bdi dir="rtl" lang="ar" style={{ direction: 'rtl' }}>{children}</bdi>;

const CSS = `.cm-l{margin:0;padding:6px 0 18px;list-style:none;columns:260px;column-gap:36px}.cm-l li{break-inside:avoid;padding:5px 0;font-size:15.5px;line-height:1.5;color:rgba(255,255,255,.88)}.cm-l bdi{color:rgba(255,255,255,.55);margin-inline-start:8px}.cm-d{border-top:1px solid rgba(255,255,255,.14)}.cm-d summary{cursor:pointer;min-height:52px;display:flex;align-items:center;gap:12px;font-size:17px}.cm-d summary::-webkit-details-marker{display:none}.cm-d summary i{margin-inline-start:auto;font-style:normal;font-size:14px;color:rgba(255,255,255,.6)}.cm-d summary i:after{content:'+';display:inline-block;width:22px;text-align:end;color:#E9CD86;font-size:18px}.cm-d[open] summary i:after{content:'–'}.cm-f{min-height:50px;padding:0 16px;font-size:17px;color:#fff;background:#0f0f0f;border:1px solid rgba(255,255,255,.4);border-radius:6px;width:100%}`;
const LIMIT = 80;

export default function Page({ locale }) {
  const L = ['fr', 'en', 'ar'].includes(locale) ? locale : 'fr';
  const t = T[L]; const rtl = L === 'ar';
  const [q, setQ] = useState(''); const [wil, setWil] = useState('');
  const base = `https://symloop.com${L === 'en' ? '' : `/${L}`}/${SLUG}/`;
  const active = Boolean(q.trim() || wil);
  const found = useMemo(() => {
    if (!active) return { list: [], near: false };
    const pool = wil ? (rtl ? IN_AR : IN)[wil] : ALL;
    const f = fold(q);
    if (!f) return { list: pool, near: false };
    if (/^\d{1,2}$/.test(f)) return { list: pool.filter((c) => c.w === f.padStart(2, '0')), near: false };
    const hits = pool.filter((c) => c.kf.includes(f) || c.ka.includes(f));
    if (hits.length) return { list: [...hits].sort((a, b) => Number(b.kf.startsWith(f) || b.ka.startsWith(f)) - Number(a.kf.startsWith(f) || a.ka.startsWith(f))), near: false };
    const f2 = f.replace(/ /g, ''); const joined = f2.length > 2 ? pool.filter((c) => c.kf.replace(/ /g, '').includes(f2) || c.ka.replace(/ /g, '').includes(f2)) : [];
    if (joined.length) return { list: joined, near: false };
    const b = bones(q);
    return { list: b.length > 2 ? pool.filter((c) => c.b === b || (b.length > 3 && c.b.startsWith(b))) : [], near: true };
  }, [q, wil, rtl, active]);
  const abs = (f) => `https://symloop.com${f}`;
  const structuredData = [
    { '@context': 'https://schema.org', '@type': 'Dataset', name: t.title, description: t.seoDescription, url: base, inLanguage: ['fr', 'ar'], dateModified: VERIFIED_ON, isAccessibleForFree: true, spatialCoverage: { '@type': 'Country', name: 'Algeria' }, creator: { '@type': 'Organization', name: 'Symloop', url: 'https://symloop.com/' }, isBasedOn: TEXTS.map(([f]) => JO + f), distribution: FILES.map(([name, f, type]) => ({ '@type': 'DataDownload', name, encodingFormat: type, contentUrl: abs(f) })) },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: t.faq.map(([a, b]) => ({ '@type': 'Question', name: a, acceptedAnswer: { '@type': 'Answer', text: b } })) },
  ];
  const Name = ({ c }) => (rtl ? <>{c.ar} <bdi lang="fr">{c.fr}</bdi></> : <>{c.fr} <bdi lang="ar">{c.ar}</bdi></>);
  const Twins = ({ list }) => (<table style={{ width: '100%', borderCollapse: 'collapse', margin: '14px 0 0' }}><thead><tr>{t.twinCols.map((c) => (<th key={c} scope="col" style={S.th}>{c}</th>))}</tr></thead>
    <tbody>{list.map((l) => (<tr key={l[0].w + l[0].fr}><td style={S.td}>{rtl ? l[0].ar : l[0].fr}</td><td style={S.td}>{l.map((c, i) => (<span key={c.w}>{i ? (rtl ? '، ' : ', ') : ''}{c.w} {nm(BY[c.w], L)}{rtl ? <> <bdi dir="ltr" lang="fr" style={{ whiteSpace: 'nowrap', color: 'rgba(255,255,255,.6)' }}>({c.fr})</bdi></> : null}</span>))}</td></tr>))}</tbody></table>);
  const twins = rtl ? TWINS_AR : TWINS_FR; const three = twins.filter((l) => l.length > 2);
  return (
    <>
      <SEO title={t.seoTitle} description={t.seoDescription} keywords={t.keywords} type="article" structuredData={structuredData} localBusiness={false} breadcrumbs={[{ name: t.home, url: 'https://symloop.com/' }, { name: t.title, url: base }]} />
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <main dir={rtl ? 'rtl' : 'ltr'} style={S.main}>
        <article style={S.wrap}>
          <h1 style={S.h1}>{t.title}</h1>
          <p style={S.lead}>{t.lead}</p>
          <div style={S.meta}><span>{t.verified} <time dateTime={VERIFIED_ON}>{DATE(L)}</time></span><span>{n4(TOTAL, L)} {t.communes}</span><span>{t.by}</span></div>

          <div style={{ margin: '28px 0 0' }}>
            <strong style={{ fontWeight: 500, fontSize: 17 }}>{t.download}</strong>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, margin: '12px 0 10px' }}>{FILES.map(([name, f]) => (<a key={f} href={f} download style={S.btn}>{name}</a>))}</div>
            <p style={{ ...S.small, fontSize: 14.5, maxWidth: 720 }}>{t.free}</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,300px),1fr))', gap: 18, margin: '40px 0 0', maxWidth: 860 }}>
            <label htmlFor="cq" style={{ fontSize: 16 }}><span style={{ display: 'block', margin: '0 0 8px' }}>{t.search}</span>
              <input id="cq" className="cm-f" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.ph} autoComplete="off" /></label>
            <label htmlFor="cw" style={{ fontSize: 16 }}><span style={{ display: 'block', margin: '0 0 8px' }}>{t.pick}</span>
              <select id="cw" className="cm-f" value={wil} onChange={(e) => setWil(e.target.value)}><option value="">{t.every}</option>{WILAYAS.map((w) => (<option key={w.code} value={w.code}>{`${w.code} ${nm(w, L)}`}</option>))}</select></label>
          </div>
          <p role="status" style={{ ...S.small, fontSize: 14.5, margin: '12px 0 0', minHeight: 22 }}>{active ? (found.near && found.list.length ? t.near(found.list.length) : t.shown(found.list.length)) : ''}</p>

          {active && found.list.length ? (<div id="resultats">
            <table style={{ width: '100%', borderCollapse: 'collapse' }}><tbody>{found.list.slice(0, LIMIT).map((c) => (<tr key={c.w + c.fr}>
              <td style={S.td}><strong style={{ fontWeight: 500, color: '#fff' }}>{rtl ? c.ar : c.fr}</strong><div style={S.small}>{rtl ? <FR>{c.fr}</FR> : <AR>{c.ar}</AR>}</div></td>
              <td style={S.td}><span style={S.num}>{c.w}</span> {nm(BY[c.w], L)}{c.was ? <div style={S.small}>{t.was(c)}</div> : null}</td>
            </tr>))}</tbody></table>
            {found.list.length > LIMIT ? <p style={{ ...S.small, fontSize: 14.5, marginTop: 12 }}>{t.first}</p> : null}
          </div>) : null}

          <section id="communes-par-wilaya"><h2 style={S.h2}>{t.hList}</h2><p style={{ ...S.p, marginBottom: 20 }}>{t.pList}</p>
            {WILAYAS.map((w) => (<details key={w.code} id={`communes-${w.code}`} className="cm-d"><summary><span style={S.num}>{w.code}</span><strong style={{ fontWeight: 500 }}>{nm(w, L)}</strong><i>{cc(w.communes, L)}</i></summary>
              <ul className="cm-l">{(rtl ? IN_AR : IN)[w.code].map((c) => (<li key={c.fr}><Name c={c} /></li>))}</ul></details>))}
          </section>

          <section id="noms-identiques"><h2 style={S.h2}>{t.hTwin}</h2>{t.pTwin.map((x) => (<p key={x} style={S.p}>{x}</p>))}
            <Twins list={three} />
            <details className="cm-d" style={{ marginTop: 18 }}><summary style={{ color: GOLD }}><span>{t.twinMore}</span><i>{twins.length}</i></summary><Twins list={twins} /></details></section>

          <section id="formulaire-ou-application"><h2 style={S.h2}>{t.hDev}</h2><p style={S.p}>{t.pDev}</p>
            <dl style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,360px),1fr))', gap: '22px 40px', margin: '22px 0 28px' }}>{t.dev.map(([a, b]) => (<div key={a}><dt style={{ fontSize: 17, fontWeight: 500, margin: '0 0 5px' }}>{a}</dt><dd style={{ margin: 0, fontSize: 15.5, lineHeight: 1.65, color: 'rgba(255,255,255,.78)' }}>{b}</dd></div>))}</dl>
            <h3 style={{ fontSize: 19, fontWeight: 500, margin: '0 0 8px' }}>{t.code}</h3><p style={S.p}>{t.codeP}</p>
            <pre dir="ltr" tabIndex={0} style={{ margin: '14px 0 30px', padding: 18, background: '#0f0f0f', border: '1px solid rgba(255,255,255,.16)', borderRadius: 6, overflowX: 'auto', fontSize: 14, lineHeight: 1.7, textAlign: 'left' }}><code>{SNIPPET}</code></pre>
            <p style={S.p}>{t.sym}</p><p style={{ margin: '20px 0 0' }}><Link href="/contact/" style={{ ...S.btn, background: GOLD, color: '#000' }}>{t.cta}</Link></p></section>

          <section><h2 style={S.h2}>{t.faqT}</h2>{t.faq.map(([a, b]) => (<div key={a} style={{ borderTop: '1px solid rgba(255,255,255,.12)', padding: '18px 0' }}><h3 style={{ fontSize: 18, fontWeight: 500, margin: '0 0 8px' }}>{a}</h3><p style={{ ...S.p, margin: 0 }}>{b}</p></div>))}</section>

          <section><h2 style={S.h2}>{t.method}</h2>{t.methodP.map((x) => (<p key={x} style={S.p}>{x}</p>))}</section>
          <section><h2 style={S.h2}>{t.limits}</h2>{t.limitsP.map((x) => (<p key={x} style={S.p}>{x}</p>))}</section>
          <section><h2 style={S.h2}>{t.texts}</h2><ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>{TEXTS.map(([f, label]) => (<li key={f} style={{ ...S.p, margin: '0 0 10px' }}><a href={JO + f} rel="noopener" target="_blank" style={{ color: '#fff', textDecorationColor: 'rgba(255,255,255,.4)', textUnderlineOffset: 3 }}>{label[L]}</a></li>))}</ul></section>
          <section><h2 style={S.h2}>{t.fix}</h2><p style={S.p}>{t.fixP} <a href="mailto:contact@symloop.com" style={{ color: '#fff' }}><bdi dir="ltr">contact@symloop.com</bdi></a></p></section>

          <p style={{ ...S.p, marginTop: 44, maxWidth: 'none' }}>{t.related.map(([label, href], i) => (<span key={href}>{i ? ' · ' : ''}<Link href={href} style={{ color: '#fff' }}>{label}</Link></span>))}</p>
        </article>
      </main>
    </>
  );
}

export async function getStaticProps({ locale }) {
  return { props: { locale: locale || 'fr', ...(await serverSideTranslations(locale || 'fr', ['common'])) } };
}
