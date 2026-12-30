// /matricule-algerie-codes-wilayas-plaque-immatriculation-excel-json/ — source page: how an Algerian vehicle number plate is read, codes of the 69 wilayas,
// a reader that explains a number in the browser, Excel, CSV and JSON files. FR / EN / AR. Data: src/data/sources/algeria-number-plates-2026.js + algeria-wilayas.js.
import { useMemo, useState } from 'react';
import Link from 'next/link';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SEO from '../components/SEO';
import { WILAYAS } from '../data/sources/algeria-wilayas';
import { CATEGORIES, SPECIAL, SINCE, VERIFIED_ON } from '../data/sources/algeria-number-plates-2026';

const SLUG = 'matricule-algerie-codes-wilayas-plaque-immatriculation-excel-json';
const PARK = '/blog/application-parking-algerie-2027-logiciel-gestion-parking-reservation-barriere-lecture-plaque/';
const FLEET = '/blog/le-carburant-coute-plus-que-prevu-et-personne-ne-sait-pourquoi-gestion-de-flotte-application-algerie-2027-releves-consommation-entretien-au-km/';
const GARAGE = '/blog/creer-equivalent-idgarages-algerie-2027-garage-devis-pieces-carnet-entretien/';
const F = '/data/matricules-algerie';
const FILES = [['Excel', `${F}.xlsx`, 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'], ['CSV', `${F}.csv`, 'text/csv'], ['JSON', `${F}.json`, 'application/json']];
const JO = 'https://www.joradp.dz/FTP/jo-';
const U = {
  j88: `${JO}francais/1988/F1988033.pdf`, j93: `${JO}francais/1993/F1993053.pdf`, j21: `${JO}francais/2021/F2021058.pdf`, j22: `${JO}francais/2023/F2023003.pdf`, j26: `${JO}francais/2026/F2026050.pdf`,
  j25: `${JO}francais/2025/F2025043.pdf`, f23: `${JO}francais/2023/F2023060.pdf`, law: `${JO}francais/2026/F2026036.pdf`, a21: `${JO}arabe/2021/A2021058.pdf`, a22: `${JO}arabe/2023/A2023003.pdf`, a26: `${JO}arabe/2026/A2026050.pdf`,
  hf: 'https://huggingface.co/datasets/tobni/algerian-license-plates',
};
const EXAMPLE = '132870-472-01';
const BY = Object.fromEntries(WILAYAS.map((w) => [w.code, w]));
const fold = (s) => s.normalize('NFD').replace(/[\u0300-\u036f\u064B-\u065F]/g, '').replace(/[’'`-]/g, ' ').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').toLowerCase().replace(/\s+/g, ' ').trim();
const ALIAS = { 11: ['tamanrasset', 'tamanghasset', 'tamenghasset'], 16: ['algiers'], 57: ['el meghaier'], 58: ['el menia'] };
const digits = (s) => s.replace(/[٠-٩]/g, (c) => c.charCodeAt(0) - 0x660).replace(/[۰-۹]/g, (c) => c.charCodeAt(0) - 0x6f0);
const pad = (s) => s.padStart(2, '0');
// k: which sentence to show; g: groups from left to right; every field is optional
const read = (raw) => {
  const q = digits(raw).trim();
  if (!q) return { k: 'empty' };
  if (/\p{L}/u.test(q)) {
    const f = fold(q); const f2 = f.replace(/ /g, '');
    const keys = (w) => [w.fr, w.ar, ...(ALIAS[Number(w.code)] || [])].map((x) => fold(x).replace(/ /g, ''));
    let list = WILAYAS.filter((w) => keys(w).some((x) => x && x === f2));
    if (!list.length) list = WILAYAS.filter((w) => keys(w).some((x) => x.startsWith(f2)));
    if (!list.length) list = WILAYAS.filter((w) => f2.length > 2 && keys(w).some((x) => x.includes(f2)));
    return list.length ? { k: 'wil', list } : { k: 'none' };
  }
  let g = q.split(/\D+/).filter(Boolean);
  if (!g.length) return { k: 'empty' };
  let rev = false;
  if (g.length === 3 && g[1].length === 3 && g[0].length <= 2 && g[2].length > 2) { g = [g[2], g[1], g[0]]; rev = true; }
  if (g.length === 3 && g[0].length === 2 && g[0][0] === '0' && g[0] !== '00' && g[1].length === 5 && g[2].length === 2) return BY[g[2]] ? { k: 'works', g, w: BY[g[2]] } : { k: 'noWil', g };
  if (g.length === 4 && g[1] === '66' && g[0].length <= 4 && g[3].length === 2) return BY[g[3]] ? { k: 'special', g, serial: g[0], sp: SPECIAL.find((s) => s.mid === '66'), emb: g[2], w: BY[g[3]] } : { k: 'noWil', g };
  if (g.length === 3 && g[1].length === 2 && g[0].length <= 5) {
    const sp = SPECIAL.find((s) => s.mid === g[1] && s.mid !== '66'); const c = pad(g[2]);
    if (sp) return BY[c] ? { k: 'special', g: [g[0], g[1], c], serial: g[0], sp, w: BY[c] } : { k: 'noWil', g };
  }
  if (g.length === 2 && g[0].length <= 6 && g[1].length === 2) return BY[g[1]] ? { k: 'two', g, serial: g[0], w: BY[g[1]] } : { k: 'noWil', g };
  if (!(g.length === 3 && g[1].length === 3 && g[0].length <= 6 && g[2].length <= 2)) {
    const d = g.join('');
    if (g.length === 1 && d.length <= 2) return BY[pad(d)] ? { k: 'wil', list: [BY[pad(d)]] } : { k: 'noWil' };
    if (g.length === 1 && d.length === 3) return d[0] === '0' ? { k: 'noCat' } : { k: 'mid', cat: CATEGORIES[d[0] - 1], yy: d.slice(1) };
    if (d.length < 6 || d.length > 11 || (g.length === 3 && g[2].length === 2 && g[1].length < 3)) return { k: 'bad' };
    g = [d.slice(0, -5), d.slice(-5, -2), d.slice(-2)];
  }
  g[2] = pad(g[2]);
  if (Number(g[0]) === 0) return { k: 'bad' };
  if (g[1][0] === '0') return { k: 'noCat', g };
  if (!BY[g[2]]) return { k: 'noWil', g };
  return { k: rev ? 'rev' : 'normal', g, serial: g[0], cat: CATEGORIES[g[1][0] - 1], yy: g[1].slice(1), w: BY[g[2]] };
};
const JS = `// Normal series only: serial - type and year - wilaya
function readPlate(raw) {
  const s = raw.replace(/[\\u0660-\\u0669]/g, c => c.charCodeAt(0) - 0x660);
  const g = s.split(/\\D+/).filter(Boolean);
  // two digits in the middle: provisional, transit or other special series
  if (g.length > 1 && !(g.length === 3 && g[1].length === 3)) return null;
  const m = /^(\\d{1,6})([1-9])(\\d\\d)(\\d\\d)$/.exec(g.join(''));
  if (!m || +m[1] === 0 || +m[4] < 1 || +m[4] > 69) return null;
  return { serial: m[1], type: m[2], year: m[3], wilaya: m[4] };
}`;
const DATE = { fr: '29 décembre 2026', en: '29 December 2026', ar: '29 ديسمبر 2026' };

const T = {
  fr: {
    seoTitle: 'Matricule Algérie : codes des 69 wilayas, lire une plaque',
    seoDescription: 'Matricule en Algérie : le code des 69 wilayas (16 Alger, 31 Oran, 43 Mila), le chiffre du type de véhicule et l’année. Lisez une plaque en ligne. Fichiers Excel, CSV et JSON.',
    keywords: 'matricule algérie, matricule algérie wilaya, immatriculation algérie, matricule voiture algérie, plaque d’immatriculation algérie, matricule algérie 69 wilaya, code wilaya matricule, algerian license plate, ترقيم السيارات في الجزائر',
    title: 'Matricule en Algérie : les codes des 69 wilayas et la lecture d’une plaque',
    lead: 'Un matricule algérien se lit en trois groupes : 132870-472-01. Les deux derniers chiffres sont le code de la wilaya. Le groupe du milieu donne le type de véhicule, puis l’année de mise en circulation. Le premier groupe est un numéro d’ordre.',
    verified: 'Vérifié le', by: 'Page publiée par Symloop', nb: '69 wilayas',
    search: 'Matricule, code ou nom de wilaya', local: 'La lecture se fait dans votre navigateur. Le numéro n’est envoyé nulle part.', try: ['43', 'Aflou', '19564-00-09'],
    rows: { serial: 'Numéro d’ordre', type: 'Type de véhicule', year: 'Mise en circulation', wil: 'Wilaya d’immatriculation', series: 'Série', emb: 'Code de l’ambassade ou de l’organisation' },
    said: { empty: 'Tapez un matricule entier, ou seulement un code de wilaya.', normal: 'Série normale.', rev: 'Numéro remis dans l’ordre : la wilaya est à droite.', special: 'Série spéciale.', works: 'Engin de travaux publics. Le premier 0 désigne cette famille, le chiffre suivant le genre d’engin.', two: 'Deux groupes seulement. En 1988, la plaque des motos ne portait pas le groupe du milieu. Vérifiez sur la carte d’immatriculation.', wil: 'Code de wilaya.', mid: 'Groupe du milieu : type de véhicule et année.', bad: 'Ce numéro ne suit aucun des formats lus dans les textes. Vérifiez chaque groupe.', noWil: 'Aucune wilaya ne porte ce code. Ils vont de 01 à 69.', noCat: 'Le premier chiffre du groupe du milieu va de 1 à 9.', none: 'Aucune wilaya ne porte ce nom.' },
    yOld: (a) => `${a}`, yBoth: (a, b) => `${a}, ou ${b} pour un véhicule très ancien`, y22: '2022, 1922 ou année inconnue : jusqu’en 2021, « 22 » servait aussi à dire que l’année était inconnue', y33: 'Année inconnue : « 33 » servait à le dire à partir de 2021 (ou 1933)',
    from27: 'Code en vigueur sur les plaques à partir du 1er janvier 2027.',
    hWil: 'Le code de chaque wilaya', pWil: 'Cherchez les deux derniers chiffres de la plaque. C’est la wilaya où le véhicule est immatriculé.', cWil: ['Code', 'Wilaya'], n22: 'Depuis le 1er janvier 2022', n27: 'À partir du 1er janvier 2027',
    download: 'Télécharger les tableaux', free: 'Wilayas, types de véhicule et séries spéciales. Libre de réutilisation, avec un lien vers cette page.',
    hRead: 'Comment lire une plaque', pRead: 'Le Journal officiel donne cet exemple : 132870-472-01, un autocar mis en circulation en 1972 dans la wilaya d’Adrar.', front: 'Avant', rear: 'Arrière',
    parts: [['132870', 'Le numéro d’ordre, de 1 à 999999. Il avait cinq chiffres au plus jusqu’en 2021. Il recommence pour chaque type, chaque année et chaque wilaya : lui seul ne désigne pas un véhicule.'], ['4', 'Le type de véhicule, de 1 à 9. Ici, autocar ou autobus.'], ['72', 'L’année de mise en circulation. Ce n’est pas l’année du modèle.'], ['01', 'La wilaya d’immatriculation. Ici, Adrar.']],
    trap: 'Le texte officiel décrit le numéro de droite à gauche. C’est pourquoi certains sites annoncent l’année avant le type : sur la plaque, de gauche à droite, le type vient en premier.',
    hCat: 'Le chiffre du type de véhicule', cCat: ['Chiffre', 'Type de véhicule'],
    hYear: 'Deux chiffres pour l’année, et deux cas particuliers', pYear: ['Le texte ne dit pas comment distinguer 1926 de 2026. En pratique, la carte d’immatriculation tranche.', 'Quand l’année était inconnue, on écrivait 22, puis 33 à partir de 2021. Un arrêté de décembre 2022 demande de remplacer ces plaques par la vraie année avant le 31 décembre 2023. Un 22 peut donc vouloir dire 2022, ou être un reste de l’ancienne règle.'],
    hNew: 'Les wilayas 59 à 69 : à partir du 1er janvier 2027', pNew: [['Un ', ['arrêté du 17 juin 2026', U.j26], ', publié au Journal officiel du 15 juillet, ajoute les codes 59 à 69 et fixe leur entrée en vigueur au 1er janvier 2027. Il ne dit rien du remplacement des plaques existantes. Une voiture d’Aflou immatriculée avant cette date peut donc porter 03, le code de Laghouat.'], ['Pour les wilayas 49 à 58, la date était le ', ['1er janvier 2022', U.j21], '.']],
    hMove: 'Déménagement ou vente : le matricule change-t-il ?', pMove: ['Après un changement de résidence, le propriétaire a un mois pour faire une déclaration. La carte d’immatriculation est remplacée si la wilaya change, et modifiée si elle reste la même.', 'Le fichier national prévoit un « nouveau matricule » et un « ancien matricule » : un même véhicule peut donc en avoir porté plusieurs. Nous n’avons pas lu de texte qui dise clairement dans quels cas la plaque change. Demandez-le au service qui délivre la carte.'],
    hSpe: 'Couleurs et séries spéciales', pSpe: 'Une plaque normale a des chiffres noirs, sur fond blanc gris à l’avant et jaune à l’arrière. Certaines séries ont une autre couleur et deux chiffres au milieu.', cSpe: ['Milieu', 'Série et couleurs', 'Exemple du texte'],
    pDip: 'Les véhicules du corps diplomatique et consulaire ont une plaque verte avec des lettres latines. Les engins de travaux publics suivent un autre ordre, comme 04-67924-16, avec une plaque à l’arrière seulement. Les véhicules de l’armée ne relèvent pas de cet arrêté.',
    hPlate: 'Une nouvelle plaque est-elle prévue ?', pPlate: [['Elle est annoncée, pas décrite. Le ', ['code de la route de mai 2026', U.law], ' parle d’une plaque réglementaire « unifiée sur tout le territoire national ». Nous n’avons trouvé aucun texte qui en donne le format au 29 décembre 2026. Les textes actuels continuent de s’appliquer en attendant.'], ['Un numéro national sans code de wilaya a aussi été annoncé plusieurs fois dans la presse, depuis 2016. Un logiciel écrit aujourd’hui doit pouvoir accepter un autre format demain.']],
    hDev: 'Enregistrer un matricule dans un logiciel', pDev: 'Parking, flotte, garage, assurance, annonces : voici ce que nous prévoyons quand une application demande un matricule algérien.',
    dev: [
      ['Garder trois champs et le texte', 'Numéro d’ordre, groupe du milieu et wilaya séparément, plus le numéro tel qu’il a été saisi.'],
      ['Comparer le numéro complet', 'Le même numéro d’ordre existe dans plusieurs wilayas et pour plusieurs années.'],
      ['Accepter six chiffres', 'Un champ limité à cinq chiffres refuse des plaques valables depuis 2021.'],
      ['Mettre les wilayas dans une table', 'Les codes sont passés de 48 à 58, puis à 69. Une liste écrite dans le code sera fausse au prochain changement.'],
      ['Prévoir un ancien matricule', 'Un véhicule se suit avec son numéro de châssis. Le matricule est une information datée, avec un début et une fin.'],
      ['Ne pas deviner l’adresse', 'La wilaya est celle de l’immatriculation. Elle ne dit pas où habite la personne ni où roule la voiture.'],
      ['Accepter les autres plaques', 'Provisoire, diplomatique, étrangère : prévoyez une saisie libre, avec une raison, plutôt qu’un refus.'],
      ['Limiter qui voit le numéro', 'Un matricule mène à une personne. Décidez qui peut le chercher, et combien de temps il est conservé.'],
    ],
    hLpr: 'Lire les plaques avec une caméra', pLpr: [['Un modèle doit reconnaître des plaques sur une ligne et sur deux lignes, claires à l’avant et jaunes à l’arrière. Le format sert de contrôle : si le type, l’année ou la wilaya est impossible, la lecture est à refaire ou à confirmer par une personne.'], ['Pour des essais, un ', ['jeu ouvert de 1 950 images', U.hf], ' est publié sous licence CC BY 4.0. Il indique où se trouve la plaque, pas ce qui est écrit dessus. Mesurez toujours le résultat sur vos propres caméras, de jour et de nuit.']],
    js: 'Lire un matricule en JavaScript', jsP: 'La fonction traite la série normale. Elle vérifie la forme du numéro, pas son existence.',
    sym: 'Symloop construit des logiciels sur mesure, des plateformes web, des applications iOS et Android et des systèmes d’IA, depuis Alger et Sétif. Vous validez un périmètre écrit avant le départ, vous voyez une démonstration toutes les deux semaines, et le code comme les comptes sont à votre nom.', cta: 'Parler de votre projet',
    faqT: 'Questions fréquentes',
    faq: [
      ['Quelle est la wilaya du matricule 16 ?', 'Alger. Le code se trouve à droite de la plaque, après le deuxième tiret. 31 est Oran, 25 Constantine, 19 Sétif, 23 Annaba et 43 Mila.'],
      ['Que veut dire le chiffre du milieu ?', 'Le groupe du milieu a trois chiffres. Le premier est le type de véhicule : 1 pour une voiture de tourisme, 2 pour un camion, 3 pour une camionnette. Les deux suivants sont l’année de mise en circulation.'],
      ['Comment connaître l’année d’une voiture avec son matricule ?', 'Lisez les deux derniers chiffres du groupe du milieu : 118 veut dire voiture de tourisme mise en circulation en 2018. L’année du modèle peut être différente.'],
      ['Combien de chiffres a un matricule algérien ?', 'Onze au plus : six pour le numéro d’ordre, trois au milieu et deux pour la wilaya. Le numéro d’ordre peut être plus court.'],
      ['Quel est le matricule des nouvelles wilayas ?', '49 à 58 pour celles de 2019, en vigueur sur les plaques depuis le 1er janvier 2022. 59 à 69 pour les onze suivantes, à partir du 1er janvier 2027 : 59 Aflou, 60 Barika, 61 El Kantara, 62 Bir El Ater, 63 El Aricha, 64 Ksar Chellala, 65 Aïn Ouessara, 66 Messaad, 67 Ksar El Boukhari, 68 Bou Saâda, 69 El Abiodh Sidi Cheikh.'],
      ['Que veut dire 00 au milieu d’une plaque ?', 'Le véhicule circule avec une immatriculation provisoire. Exemple donné par le texte : 19564-00-09, à Blida.'],
      ['Peut-on trouver le propriétaire avec un matricule ?', 'Pas ici. Cette page explique le numéro, elle ne consulte aucun fichier. Nous n’avons trouvé aucun service public ouvert à tous qui le permette.'],
    ],
    method: 'Méthode', methodP: [
      ['Nous avons lu l’', ['arrêté du 5 mai 1988', U.j88], ' et ses modifications au Journal officiel : ', ['1993', U.j93], ' (couleurs), ', ['2021', U.j21], ' (six chiffres, dimensions, wilayas 49 à 58), ', ['2022', U.j22], ' (types de véhicule, années inconnues) et ', ['2026', U.j26], ' (wilayas 59 à 69). Les règles sur la carte et le déménagement viennent du ', ['décret de juillet 2025', U.j25], ', et les champs du fichier national du ', ['décret de septembre 2023', U.f23], '.'],
      ['Les numéros montrés en exemple sont ceux des textes. Aucune plaque réelle n’est reproduite.'],
    ],
    limits: 'Limites', limitsP: [['Cette page n’est pas un document officiel. Les textes de 1988 et 1993 sont des pages numérisées, que nous avons relues à l’œil.'], ['Un arrêté de 1990, abrogé en 1993, n’a pas été lu. Nous n’avons pas trouvé la liste des codes d’ambassades, ni de texte sur les plaques de la police et de la protection civile.'], ['Pour les motos, la règle de 1988 laissait le groupe du milieu hors de la plaque. Sa rédaction a changé en 2021, et nous ne savons pas si elle s’applique encore.']],
    fix: 'Signaler une erreur', fixP: 'Un code ou une règle a changé ? Écrivez-nous avec le lien du texte. N’envoyez pas de photo de plaque.',
    related: [['Application de parking et lecture de plaque (guide)', PARK], ['Gestion de flotte (guide)', FLEET], ['Application pour garages (guide)', GARAGE], ['Logiciels de parc automobile en Algérie', '/logiciels-gestion-parc-automobile-transport-algerie/'], ['Les 69 wilayas : codes et fichiers', '/liste-69-wilayas-algerie-codes-excel-json/'], ['Codes postaux par commune', '/code-postal-algerie-wilayas-communes-liste-excel-json/'], ['Logiciels et applications : ce que Symloop construit', '/services/software-engineering/'], ['Toutes nos listes vérifiées', '/tech-algerie/']], home: 'Accueil',
  },
  en: {
    seoTitle: 'Algeria license plate: 69 wilaya codes and how to read it',
    seoDescription: 'Algerian license plate codes: the 69 wilayas (16 Algiers, 31 Oran, 43 Mila), the vehicle type digit and the year. Read a plate number online. Excel, CSV and JSON files.',
    keywords: 'algeria license plate, algerian number plate, algeria licence plate codes, algerian license plate wilaya, algeria car plates, algeria registration plate, matricule algérie',
    title: 'Algeria license plates: the 69 wilaya codes and how to read a number',
    lead: 'An Algerian license plate is read in three groups: 132870-472-01. The last two digits are the code of the wilaya (province). The middle group gives the vehicle type, then the year it was first put on the road. The first group is a serial number.',
    verified: 'Verified on', by: 'Page published by Symloop', nb: '69 wilayas',
    search: 'Plate number, code or wilaya name', local: 'The number is read in your browser. It is not sent anywhere.', try: ['43', 'Aflou', '19564-00-09'],
    rows: { serial: 'Serial number', type: 'Vehicle type', year: 'First put on the road', wil: 'Wilaya of registration', series: 'Series', emb: 'Code of the embassy or organisation' },
    said: { empty: 'Type a full plate number, or just a wilaya code.', normal: 'Normal series.', rev: 'Number put back in order: the wilaya is on the right.', special: 'Special series.', works: 'Public works machine. The first 0 marks this family, the next digit the kind of machine.', two: 'Only two groups. In 1988, motorcycle plates left out the middle group. Check the registration card.', wil: 'Wilaya code.', mid: 'Middle group: vehicle type and year.', bad: 'This number follows none of the formats we read in the official texts. Check each group.', noWil: 'No wilaya has this code. They run from 01 to 69.', noCat: 'The first digit of the middle group runs from 1 to 9.', none: 'No wilaya has this name.' },
    yOld: (a) => `${a}`, yBoth: (a, b) => `${a}, or ${b} for a very old vehicle`, y22: '2022, 1922 or year unknown: until 2021, “22” was also used when the year was unknown', y33: 'Year unknown: “33” was used for this from 2021 (or 1933)',
    from27: 'Code used on plates from 1 January 2027.',
    hWil: 'The code of each wilaya', pWil: 'Look for the last two digits of the plate. They give the wilaya where the vehicle is registered.', cWil: ['Code', 'Wilaya'], n22: 'Since 1 January 2022', n27: 'From 1 January 2027',
    download: 'Download the tables', free: 'Wilayas, vehicle types and special series. Free to reuse, with a link to this page.',
    hRead: 'How to read a plate', pRead: 'The Journal officiel (official gazette) gives this example: 132870-472-01, a coach first put on the road in 1972 in the wilaya of Adrar.', front: 'Front', rear: 'Rear',
    parts: [['132870', 'The serial number, from 1 to 999999. It had at most five digits until 2021. It starts again for each type, each year and each wilaya, so it does not identify a vehicle on its own.'], ['4', 'The vehicle type, from 1 to 9. Here, a coach or bus.'], ['72', 'The year the vehicle was first put on the road. It is not the model year.'], ['01', 'The wilaya of registration. Here, Adrar.']],
    trap: 'The official text describes the number from right to left. That is why some websites give the year before the type: on the plate, from left to right, the type comes first.',
    hCat: 'The vehicle type digit', cCat: ['Digit', 'Vehicle type'],
    hYear: 'Two digits for the year, and two special cases', pYear: ['The text does not say how to tell 1926 from 2026. In practice, the registration card settles it.', 'When the year was unknown, 22 was written, then 33 from 2021. An order of December 2022 asks for these plates to be replaced with the real year by 31 December 2023. So 22 may mean 2022, or be left over from the old rule.'],
    hNew: 'Wilayas 59 to 69: from 1 January 2027', pNew: [['An ', ['order of 17 June 2026', U.j26], ', published in the Journal officiel of 15 July, adds codes 59 to 69 and brings them into force on 1 January 2027. It says nothing about replacing existing plates. A car from Aflou registered before that date may therefore carry 03, the code of Laghouat.'], ['For wilayas 49 to 58, the date was ', ['1 January 2022', U.j21], '.']],
    hMove: 'Moving house or selling: does the number change?', pMove: ['After moving, the owner has one month to file a declaration. The registration card is replaced if the wilaya changes, and amended if it stays the same.', 'The national register has a field for the new number and one for the old number, so the same vehicle may have had several. We have not read a text that says clearly when the plate changes. Ask the office that issues the card.'],
    hSpe: 'Colours and special series', pSpe: 'A normal plate has black digits, on a white-grey background at the front and yellow at the rear. Some series have another colour and two digits in the middle.', cSpe: ['Middle', 'Series and colours', 'Example in the text'],
    pDip: 'Vehicles of the diplomatic and consular corps have a green plate with Latin letters. Public works machines follow another order, such as 04-67924-16, with a rear plate only. Army vehicles are outside this order.',
    hPlate: 'Is a new plate planned?', pPlate: [['It has been announced, not described. The ', ['traffic law of May 2026', U.law], ' requires a regulation plate that is uniform across the country. As of 29 December 2026, we found no text giving its format. The current texts still apply in the meantime.'], ['A national number without a wilaya code has also been announced several times in the press since 2016. Software written today should be able to accept another format tomorrow.']],
    hDev: 'Storing a plate number in software', pDev: 'Car parks, fleets, garages, insurance, car ads: here is what we plan for when an app asks for an Algerian plate number.',
    dev: [
      ['Keep three fields and the text', 'Serial number, middle group and wilaya separately, plus the number as it was typed.'],
      ['Compare the complete number', 'The same serial number exists in several wilayas and for several years.'],
      ['Accept six digits', 'A field limited to five digits rejects plates that have been valid since 2021.'],
      ['Keep the wilayas in a table', 'The codes went from 48 to 58, then to 69. A list written into the code will be wrong at the next change.'],
      ['Allow for a previous number', 'Track a vehicle by its chassis number. The plate number is dated information, with a start and an end.'],
      ['Do not guess the address', 'The wilaya is the one of registration. It does not say where the person lives or where the car is driven.'],
      ['Accept other plates', 'Provisional, diplomatic, foreign: allow free entry with a reason instead of refusing.'],
      ['Limit who sees the number', 'A plate number leads to a person. Decide who can search it, and how long it is kept.'],
    ],
    hLpr: 'Reading plates with a camera', pLpr: [['A model has to recognise plates on one line and on two lines, pale at the front and yellow at the rear. The format works as a check: if the type, year or wilaya is impossible, the reading must be repeated or confirmed by a person.'], ['For trials, an ', ['open set of 1,950 images', U.hf], ' is published under the CC BY 4.0 licence. It marks where the plate is, not what is written on it. Always measure the result on your own cameras, by day and by night.']],
    js: 'Reading a plate number in JavaScript', jsP: 'The function handles the normal series. It checks the form of the number, not whether it exists.',
    sym: 'Symloop builds custom software, web platforms, iOS and Android apps and AI systems, from Algiers and Sétif. You approve a written scope before work starts, you see a demo every two weeks, and the code and accounts are in your name.', cta: 'Talk about your project',
    faqT: 'Frequently asked questions',
    faq: [
      ['Which wilaya is plate code 16?', 'Algiers. The code is on the right of the plate, after the second dash. 31 is Oran, 25 Constantine, 19 Sétif, 23 Annaba and 43 Mila.'],
      ['What do the middle digits mean?', 'The middle group has three digits. The first is the vehicle type: 1 for a passenger car, 2 for a truck, 3 for a van. The next two are the year the vehicle was first put on the road.'],
      ['How can I tell the year of a car from its plate?', 'Read the last two digits of the middle group: 118 means a passenger car first put on the road in 2018. The model year may be different.'],
      ['How many digits does an Algerian plate have?', 'At most eleven: six for the serial number, three in the middle and two for the wilaya. The serial number can be shorter.'],
      ['What are the codes of the new wilayas?', '49 to 58 for those of 2019, used on plates since 1 January 2022. 59 to 69 for the next eleven, from 1 January 2027: 59 Aflou, 60 Barika, 61 El Kantara, 62 Bir El Ater, 63 El Aricha, 64 Ksar Chellala, 65 Aïn Ouessara, 66 Messaad, 67 Ksar El Boukhari, 68 Bou Saâda, 69 El Abiodh Sidi Cheikh.'],
      ['What does 00 in the middle of a plate mean?', 'The vehicle has a provisional registration. The text gives this example: 19564-00-09, in Blida.'],
      ['Can I find the owner from a plate number?', 'Not here. This page explains the number and does not search any register. We found no public service open to everyone that allows it.'],
    ],
    method: 'Method', methodP: [
      ['We read the ', ['order of 5 May 1988', U.j88], ' and its amendments in the Journal officiel: ', ['1993', U.j93], ' (colours), ', ['2021', U.j21], ' (six digits, dimensions, wilayas 49 to 58), ', ['2022', U.j22], ' (vehicle types, unknown years) and ', ['2026', U.j26], ' (wilayas 59 to 69). The rules on the card and on moving come from the ', ['decree of July 2025', U.j25], ', and the fields of the national register from the ', ['decree of September 2023', U.f23], '.'],
      ['The numbers shown as examples are those printed in the texts. No real plate is reproduced.'],
    ],
    limits: 'Limits', limitsP: [['This page is not an official document. The 1988 and 1993 texts are scanned pages, which we checked by eye.'], ['An order of 1990, repealed in 1993, was not read. We did not find the list of embassy codes, or a text on police and civil protection plates.'], ['For motorcycles, the 1988 rule left the middle group off the plate. Its wording changed in 2021, and we do not know whether it still applies.']],
    fix: 'Report an error', fixP: 'Has a code or a rule changed? Write to us with a link to the text. Please do not send photos of plates.',
    related: [['Parking app and plate reading (guide)', PARK], ['Fleet management (guide)', FLEET], ['App for garages (guide)', GARAGE], ['Fleet software in Algeria', '/logiciels-gestion-parc-automobile-transport-algerie/'], ['The 69 wilayas: codes and files', '/liste-69-wilayas-algerie-codes-excel-json/'], ['Postal codes by commune', '/code-postal-algerie-wilayas-communes-liste-excel-json/'], ['Software and apps: what Symloop builds', '/services/software-engineering/'], ['All our verified lists', '/tech-algerie/']], home: 'Home',
  },
  ar: {
    seoTitle: 'ترقيم السيارات في الجزائر حسب الولايات: 69 رمزاً',
    seoDescription: 'ترقيم السيارات في الجزائر: رموز الولايات الـ 69 (16 الجزائر، 31 وهران، 43 ميلة)، ورقم نوع المركبة، والسنة. اقرأ لوحة الترقيم مباشرة. ملفات Excel وCSV وJSON.',
    keywords: 'ترقيم السيارات في الجزائر, ترقيم السيارات في الجزائر حسب الولايات, لوحة ترقيم السيارات في الجزائر, رقم السيارة في الجزائر, أرقام سيارات ولايات الجزائر, matricule algérie, algeria license plate',
    title: 'ترقيم السيارات في الجزائر حسب الولايات: 69 رمزاً وطريقة قراءة اللوحة',
    lead: 'يُقرأ رقم تسجيل السيارة في الجزائر في ثلاث مجموعات، مثل 132870-472-01. الرقمان الأخيران على اليمين هما رمز الولاية. والمجموعة الوسطى تعطي نوع المركبة ثم سنة وضعها في السير. أما المجموعة الأولى على اليسار فهي رقم تسلسلي.',
    verified: 'تاريخ التحقق', by: 'صفحة تنشرها Symloop', nb: '69 ولاية',
    search: 'رقم التسجيل، أو رمز الولاية، أو اسمها', local: 'تتم القراءة داخل متصفحك، ولا يُرسل الرقم إلى أي جهة.', try: ['43', 'أفلو', '19564-00-09'],
    rows: { serial: 'الرقم التسلسلي', type: 'نوع المركبة', year: 'سنة الوضع في السير', wil: 'ولاية التسجيل', series: 'السلسلة', emb: 'رمز السفارة أو المنظمة' },
    said: { empty: 'اكتب رقم التسجيل كاملاً، أو رمز الولاية وحده.', normal: 'السلسلة العادية.', rev: 'أُعيد ترتيب الرقم: رمز الولاية يكون على اليمين.', special: 'سلسلة خاصة.', works: 'آلة أشغال عمومية. الصفر الأول يدل على هذه الفئة، والرقم الذي يليه على صنف الآلة.', two: 'مجموعتان فقط. في سنة 1988 لم تكن لوحة الدراجات النارية تحمل المجموعة الوسطى. تحقق من بطاقة التسجيل.', wil: 'رمز ولاية.', mid: 'المجموعة الوسطى: نوع المركبة والسنة.', bad: 'لا يتبع هذا الرقم أي صيغة قرأناها في النصوص الرسمية. تحقق من كل مجموعة.', noWil: 'لا توجد ولاية بهذا الرمز. الرموز من 01 إلى 69.', noCat: 'الرقم الأول في المجموعة الوسطى يكون من 1 إلى 9.', none: 'لا توجد ولاية بهذا الاسم.' },
    yOld: (a) => `${a}`, yBoth: (a, b) => `${a}، أو ${b} إذا كانت المركبة قديمة جداً`, y22: '2022 أو 1922 أو سنة مجهولة: كان الرقم 22 يُكتب أيضاً حتى سنة 2021 حين تكون السنة مجهولة', y33: 'سنة مجهولة: استُعمل الرقم 33 لذلك ابتداءً من سنة 2021 (أو سنة 1933)',
    from27: 'يُستعمل هذا الرمز على اللوحات ابتداءً من 1 جانفي 2027.',
    hWil: 'رمز كل ولاية', pWil: 'ابحث عن الرقمين الأخيرين على يمين اللوحة. إنهما رمز الولاية التي سُجّلت فيها المركبة.', cWil: ['الرمز', 'الولاية'], n22: 'منذ 1 جانفي 2022', n27: 'ابتداءً من 1 جانفي 2027',
    download: 'تنزيل الجداول', free: 'الولايات، وأنواع المركبات، والسلاسل الخاصة. يمكن إعادة استعمالها مع رابط إلى هذه الصفحة.',
    hRead: 'كيف تُقرأ لوحة الترقيم', pRead: 'تعطي الجريدة الرسمية هذا المثال: 132870-472-01، وهو رقم حافلة وُضعت في السير سنة 1972 في ولاية أدرار.', front: 'الأمام', rear: 'الخلف',
    parts: [['132870', 'الرقم التسلسلي، من 1 إلى 999999. كان يتكوّن من خمسة أرقام على الأكثر حتى سنة 2021. ويبدأ من جديد لكل نوع ولكل سنة ولكل ولاية، لذلك لا يكفي وحده لتحديد مركبة.'], ['4', 'نوع المركبة، من 1 إلى 9. وهو هنا حافلة.'], ['72', 'سنة وضع المركبة في السير، وليست سنة الطراز.'], ['01', 'ولاية التسجيل. وهي هنا أدرار.']],
    trap: 'يصف النص الرسمي الرقم من اليمين إلى اليسار. لذلك تذكر بعض المواقع السنة قبل النوع. أما على اللوحة، من اليسار إلى اليمين، فيأتي النوع أولاً.',
    hCat: 'رقم نوع المركبة', cCat: ['الرقم', 'نوع المركبة'],
    hYear: 'رقمان للسنة، وحالتان خاصتان', pYear: ['لا يوضح النص كيف نميّز بين 1926 و2026. وبطاقة التسجيل هي التي تحسم الأمر.', 'حين كانت السنة مجهولة، كان يُكتب الرقم 22، ثم الرقم 33 ابتداءً من 2021. وطلب قرار صدر في ديسمبر 2022 استبدال هذه اللوحات بلوحات تحمل السنة الحقيقية قبل 31 ديسمبر 2023. لذلك قد يعني الرقم 22 سنة 2022، وقد يكون من بقايا القاعدة القديمة.'],
    hNew: 'الولايات من 59 إلى 69: ابتداءً من 1 جانفي 2027', pNew: [['أضاف ', ['القرار المؤرخ في 17 جوان 2026', U.a26], '، المنشور في الجريدة الرسمية يوم 15 جويلية، الرموز من 59 إلى 69، وحدد بدء العمل بها في 1 جانفي 2027. ولم يذكر شيئاً عن استبدال اللوحات الموجودة. لذلك قد تحمل سيارة من أفلو سُجّلت قبل هذا التاريخ الرمز 03، وهو رمز الأغواط.'], ['أما الولايات من 49 إلى 58، فكان التاريخ ', ['1 جانفي 2022', U.a21], '.']],
    hMove: 'تغيير السكن أو البيع: هل يتغيّر الرقم؟', pMove: ['بعد تغيير محل الإقامة، يكون أمام المالك شهر واحد لتقديم تصريح. تُستبدل بطاقة التسجيل إذا تغيّرت الولاية، وتُعدَّل إذا لم تتغيّر.', 'يتضمن الملف الوطني خانة للرقم الجديد وأخرى للرقم القديم، فقد تكون المركبة الواحدة حملت عدة أرقام. ولم نقرأ نصاً يوضح في أي الحالات تتغيّر اللوحة. اسأل المصلحة التي تسلّم البطاقة.'],
    hSpe: 'الألوان والسلاسل الخاصة', pSpe: 'اللوحة العادية أرقامها سوداء، على خلفية بيضاء رمادية في الأمام وصفراء في الخلف. ولبعض السلاسل لون آخر ورقمان فقط في الوسط.', cSpe: ['الوسط', 'السلسلة والألوان', 'مثال من النص'],
    pDip: 'لمركبات السلك الدبلوماسي والقنصلي لوحة خضراء فيها أحرف لاتينية. ولآلات الأشغال العمومية ترتيب آخر، مثل 04-67924-16، مع لوحة في الخلف فقط. أما مركبات الجيش فلا يشملها هذا القرار.',
    hPlate: 'هل ستصدر لوحة جديدة؟', pPlate: [['أُعلن عنها ولم توصف بعد. ينص ', ['قانون المرور الصادر في ماي 2026', U.law], ' على لوحة نظامية موحّدة في كامل التراب الوطني. ولم نجد إلى غاية 29 ديسمبر 2026 أي نص يحدد شكلها. وتبقى النصوص الحالية سارية في الأثناء.'], ['وأُعلن في الصحافة عدة مرات منذ 2016 عن رقم وطني دون رمز ولاية. لذلك ينبغي أن يستطيع البرنامج المكتوب اليوم قبول صيغة أخرى غداً.']],
    hDev: 'تسجيل رقم المركبة في برنامج', pDev: 'مواقف السيارات، وأسطول المركبات، والورشات، والتأمين، والإعلانات: إليك ما نأخذه في الحسبان حين يطلب تطبيق رقم تسجيل جزائرياً.',
    dev: [
      ['ثلاث خانات مع النص', 'الرقم التسلسلي والمجموعة الوسطى والولاية كل على حدة، مع الرقم كما كُتب.'],
      ['قارن الرقم الكامل', 'الرقم التسلسلي نفسه موجود في عدة ولايات ولعدة سنوات.'],
      ['اقبل ستة أرقام', 'الخانة المحدودة بخمسة أرقام ترفض لوحات صالحة منذ 2021.'],
      ['ضع الولايات في جدول', 'انتقلت الرموز من 48 إلى 58 ثم إلى 69. والقائمة المكتوبة داخل الشيفرة ستصبح خاطئة عند التغيير القادم.'],
      ['خصّص مكاناً للرقم القديم', 'تُتابَع المركبة برقم هيكلها. أما رقم التسجيل فمعلومة لها تاريخ بداية وتاريخ نهاية.'],
      ['لا تستنتج العنوان', 'الولاية هي ولاية التسجيل. ولا تدل على مكان سكن الشخص ولا على مكان سير السيارة.'],
      ['اقبل اللوحات الأخرى', 'مؤقتة أو دبلوماسية أو أجنبية: اسمح بكتابة حرة مع ذكر السبب بدلاً من الرفض.'],
      ['حدّد من يرى الرقم', 'رقم التسجيل يقود إلى شخص. قرّر من يحق له البحث به، وكم من الوقت يُحفظ.'],
    ],
    hLpr: 'قراءة اللوحات بالكاميرا', pLpr: [['على النموذج أن يتعرّف على لوحات من سطر واحد ومن سطرين، فاتحة في الأمام وصفراء في الخلف. وتفيد الصيغة في التحقق: إذا كان النوع أو السنة أو الولاية مستحيلاً، وجب إعادة القراءة أو تأكيدها من شخص.'], ['للتجارب، توجد ', ['مجموعة مفتوحة من 1950 صورة', U.hf], ' منشورة برخصة CC BY 4.0. وهي تحدد مكان اللوحة، لا ما كُتب عليها. قِس النتيجة دائماً على كاميراتك أنت، نهاراً وليلاً.']],
    js: 'قراءة رقم التسجيل بلغة JavaScript', jsP: 'تعالج الدالة السلسلة العادية. وهي تتحقق من شكل الرقم، لا من وجوده.',
    sym: 'تبني Symloop برمجيات حسب الطلب، ومنصات ويب، وتطبيقات iOS وAndroid، وأنظمة ذكاء اصطناعي، من الجزائر العاصمة وسطيف. توافق على نطاق مكتوب قبل البدء، وترى عرضاً كل أسبوعين، وتكون الشيفرة والحسابات باسمك.', cta: 'حدّثنا عن مشروعك',
    faqT: 'أسئلة شائعة',
    faq: [
      ['ما هي الولاية رقم 16 على لوحة السيارة؟', 'الجزائر العاصمة. يوجد الرمز على يمين اللوحة بعد الشرطة الثانية. و31 وهران، و25 قسنطينة، و19 سطيف، و23 عنابة، و43 ميلة.'],
      ['ماذا تعني الأرقام الوسطى؟', 'في المجموعة الوسطى ثلاثة أرقام. الأول نوع المركبة: 1 لسيارة سياحية، و2 لشاحنة، و3 لشاحنة صغيرة. والرقمان التاليان سنة وضع المركبة في السير.'],
      ['كيف أعرف سنة السيارة من رقم تسجيلها؟', 'اقرأ الرقمين الأخيرين من المجموعة الوسطى: 118 تعني سيارة سياحية وُضعت في السير سنة 2018. وقد تختلف سنة الطراز.'],
      ['من كم رقماً يتكوّن رقم التسجيل في الجزائر؟', 'من 11 رقماً على الأكثر: ستة للرقم التسلسلي، وثلاثة في الوسط، واثنان للولاية. وقد يكون الرقم التسلسلي أقصر.'],
      ['ما هي رموز الولايات الجديدة؟', 'من 49 إلى 58 لولايات 2019، وتُستعمل على اللوحات منذ 1 جانفي 2022. ومن 59 إلى 69 للولايات الإحدى عشرة التالية، ابتداءً من 1 جانفي 2027: 59 أفلو، 60 بريكة، 61 القنطرة، 62 بئر العاتر، 63 العريشة، 64 قصر الشلالة، 65 عين وسارة، 66 مسعد، 67 قصر البخاري، 68 بوسعادة، 69 الأبيض سيدي الشيخ.'],
      ['ماذا يعني 00 في وسط اللوحة؟', 'أن المركبة تسير برقم تسجيل مؤقت. ويعطي النص هذا المثال: 19564-00-09 في البليدة.'],
      ['هل يمكن معرفة صاحب السيارة من رقمها؟', 'ليس هنا. تشرح هذه الصفحة الرقم ولا تبحث في أي سجل. ولم نجد خدمة عمومية مفتوحة للجميع تسمح بذلك.'],
    ],
    method: 'الطريقة', methodP: [
      ['قرأنا ', ['القرار المؤرخ في 5 ماي 1988', U.j88], ' وتعديلاته في الجريدة الرسمية: ', ['1993', U.j93], ' (الألوان)، و', ['2021', U.a21], ' (ستة أرقام، والأبعاد، والولايات من 49 إلى 58)، و', ['2022', U.a22], ' (أنواع المركبات والسنوات المجهولة)، و', ['2026', U.a26], ' (الولايات من 59 إلى 69). أما قواعد البطاقة وتغيير السكن فمن ', ['مرسوم جويلية 2025', U.j25], '، وخانات الملف الوطني من ', ['مرسوم سبتمبر 2023', U.f23], '.'],
      ['الأرقام المعروضة أمثلة مطبوعة في النصوص. ولم ننقل أي لوحة حقيقية.'],
    ],
    limits: 'الحدود', limitsP: [['هذه الصفحة ليست وثيقة رسمية. ونصا 1988 و1993 صفحات ممسوحة ضوئياً راجعناها بالعين.'], ['لم نقرأ قراراً صدر سنة 1990 وأُلغي سنة 1993. ولم نجد قائمة رموز السفارات، ولا نصاً عن لوحات الشرطة والحماية المدنية.'], ['في حالة الدراجات النارية، كانت قاعدة 1988 تترك المجموعة الوسطى خارج اللوحة. وقد تغيّرت صياغتها سنة 2021، ولا نعرف هل ما زالت سارية.']],
    fix: 'الإبلاغ عن خطأ', fixP: 'هل تغيّر رمز أو قاعدة؟ راسلنا مع رابط النص. ونرجو عدم إرسال صور اللوحات.',
    related: [['تطبيق موقف سيارات وقراءة اللوحات (دليل)', PARK], ['تسيير أسطول المركبات (دليل)', FLEET], ['تطبيق للورشات (دليل)', GARAGE], ['برامج تسيير حظيرة السيارات في الجزائر', '/logiciels-gestion-parc-automobile-transport-algerie/'], ['الولايات الـ 69: الرموز والملفات', '/liste-69-wilayas-algerie-codes-excel-json/'], ['الرموز البريدية للبلديات', '/code-postal-algerie-wilayas-communes-liste-excel-json/'], ['البرمجيات والتطبيقات: ما تبنيه Symloop', '/services/software-engineering/'], ['كل قوائمنا المتحقَّق منها', '/tech-algerie/']], home: 'الرئيسية',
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
const CSS = `.mt-f{min-height:58px;padding:0 16px;font-size:23px;color:#fff;background:#0f0f0f;border:1px solid rgba(255,255,255,.4);border-radius:6px;width:100%;font-variant-numeric:tabular-nums}.mt-f:focus-visible,.mt-b:focus-visible{outline:2px solid #E9CD86;outline-offset:2px}.mt-b{min-height:46px;padding:0 16px;border-radius:6px;border:1px solid rgba(255,255,255,.4);background:none;color:#fff;font:inherit;font-size:16px;cursor:pointer}.mt-p{display:inline-flex;align-items:center;justify-content:center;gap:.28em;min-height:2em;padding:0 .55em;border-radius:5px;color:#0b0b0b;font-weight:700;font-size:clamp(24px,7.4vw,42px);letter-spacing:.02em;font-variant-numeric:tabular-nums;white-space:nowrap;box-shadow:inset 0 0 0 2px rgba(0,0,0,.55)}.mt-w{columns:260px;column-gap:40px;list-style:none;margin:0;padding:0}.mt-w li{break-inside:avoid;display:flex;gap:14px;align-items:baseline;padding:8px 0;border-bottom:1px solid rgba(255,255,255,.1);font-size:16px}.mt-w b{min-width:34px;font-weight:600;color:#E9CD86;font-size:18px;font-variant-numeric:tabular-nums}`;
const A = { color: '#fff', textDecorationColor: 'rgba(255,255,255,.4)', textUnderlineOffset: 3 };
const PRE = { margin: '12px 0 26px', padding: 18, background: '#0f0f0f', border: '1px solid rgba(255,255,255,.16)', borderRadius: 6, overflowX: 'auto', fontSize: 14, lineHeight: 1.7, textAlign: 'left' };
const H3 = { fontSize: 19, fontWeight: 500, margin: '28px 0 8px' };
const TB = { width: '100%', borderCollapse: 'collapse', maxWidth: 760 };
const LOOK = { '00': ['#f2f2ee', '#0b0b0b'], 66: ['#b6dba4', '#0b0b0b'], 88: ['#f2f2ee', '#b3140f'], 99: ['#3f86b8', '#ffe45c'] };
// a plate number inside a sentence: always left to right, never cut at the end of a line
const num = (s) => s.split(/(\d+(?:-\d+){2,3})/).map((x, i) => (i % 2 ? <bdi key={i} dir="ltr" style={{ whiteSpace: 'nowrap' }}>{x}</bdi> : x));
const Plate = ({ g, bg = '#f3c623', fg = '#0b0b0b', label }) => (<span className="mt-p" dir="ltr" role="img" aria-label={label || g.join('-')} style={{ background: bg, color: fg }}>{g.map((x, i) => (<span key={i} aria-hidden="true">{i ? '- ' : ''}{x}</span>))}</span>);

export default function Page({ locale }) {
  const L = ['fr', 'en', 'ar'].includes(locale) ? locale : 'fr';
  const t = T[L]; const rtl = L === 'ar';
  const [q, setQ] = useState(EXAMPLE);
  const r = useMemo(() => read(q), [q]);
  const base = `https://symloop.com${L === 'en' ? '' : `/${L}`}/${SLUG}/`;
  const flat = (x) => x.map((y) => (typeof y === 'string' ? y : <a key={y[1]} href={y[1]} rel="noopener" target="_blank" style={A}>{y[0]}</a>));
  const name = (w) => (rtl ? w.ar : L === 'en' && w.code === '16' ? 'Algiers' : w.fr);
  const col = (s) => s[`col${L[0].toUpperCase()}${L[1]}`];
  const year = (yy) => { if (yy === '22') return t.y22; if (yy === '33') return t.y33; return 2000 + Number(yy) <= new Date().getFullYear() ? t.yBoth(`20${yy}`, `19${yy}`) : t.yOld(`19${yy}`); };
  const wil = (w) => (<><bdi style={{ color: '#fff' }}>{w.code} {name(w)}</bdi>{SINCE(w.code) === 2027 ? <div style={S.small}>{t.from27}</div> : null}</>);
  const rows = [
    r.sp && [t.rows.series, <>{r.sp[L]}<div style={S.small}>{col(r.sp)}</div></>], r.serial && [t.rows.serial, <bdi>{r.serial}</bdi>], r.cat && [t.rows.type, <><bdi>{r.cat.n}</bdi>{rtl ? '، ' : ', '}{r.cat[L]}</>], r.yy && [t.rows.year, year(r.yy)], r.emb && [t.rows.emb, <bdi>{r.emb}</bdi>],
    r.w && [t.rows.wil, wil(r.w)], ...(r.list || []).map((w) => [t.rows.wil, wil(w)]),
  ].filter(Boolean);
  const look = r.sp ? LOOK[r.sp.mid] : null;
  const code = { ...S.td, ...S.num, fontSize: 18, width: 56 };
  const structuredData = [
    { '@context': 'https://schema.org', '@type': 'Dataset', name: t.title, description: t.seoDescription, url: base, inLanguage: ['fr', 'en', 'ar'], dateModified: VERIFIED_ON, isAccessibleForFree: true, license: `https://symloop.com/fr/${SLUG}/`, spatialCoverage: { '@type': 'Country', name: 'Algeria' }, creator: { '@type': 'Organization', name: 'Symloop', url: 'https://symloop.com/' }, isBasedOn: [U.j88, U.j93, U.j21, U.j22, U.j26], distribution: FILES.map(([n, f, type]) => ({ '@type': 'DataDownload', name: n, encodingFormat: type, contentUrl: `https://symloop.com${f}` })) },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: t.faq.map(([a, b]) => ({ '@type': 'Question', name: a, acceptedAnswer: { '@type': 'Answer', text: b } })) },
  ];
  return (
    <>
      <SEO title={t.seoTitle} description={t.seoDescription} keywords={t.keywords} type="article" structuredData={structuredData} localBusiness={false} breadcrumbs={[{ name: t.home, url: 'https://symloop.com/' }, { name: t.title, url: base }]} />
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <main dir={rtl ? 'rtl' : 'ltr'} style={S.main}>
        <article style={S.wrap}>
          <h1 style={S.h1}>{t.title}</h1>
          <p style={S.lead}>{num(t.lead)}</p>
          <div style={S.meta}><span>{t.verified} <time dateTime={VERIFIED_ON}>{DATE[L]}</time></span><span>{t.nb}</span><span>{t.by}</span></div>

          <section id="lire" style={{ margin: '36px 0 0', maxWidth: 640 }}>
            <label htmlFor="mq" style={{ display: 'block', margin: '0 0 8px', fontSize: 17 }}>{t.search}</label>
            <input id="mq" className="mt-f" type="search" dir={/[\p{L}]/u.test(q) ? 'auto' : 'ltr'} value={q} onChange={(e) => setQ(e.target.value)} autoComplete="off" />
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, margin: '10px 0 0' }}>{[EXAMPLE, ...t.try].map((x) => (<button key={x} type="button" className="mt-b" onClick={() => setQ(x)}><bdi>{x}</bdi></button>))}</div>
            <div style={{ minHeight: 250, margin: '22px 0 0' }}>
              {r.g ? <Plate g={r.g} bg={look ? look[0] : undefined} fg={look ? look[1] : undefined} /> : null}
              <p role="status" style={{ ...S.p, fontSize: 15.5, margin: '14px 0 4px' }}>{t.said[r.k]}</p>
              {rows.length ? (<table id="resultat" style={TB}><tbody>{rows.map(([a, b], i) => (<tr key={i}><th scope="row" style={{ ...S.td, textAlign: 'start', fontWeight: 400, color: 'rgba(255,255,255,.62)', width: '42%' }}>{a}</th><td style={{ ...S.td, color: '#fff' }}>{b}</td></tr>))}</tbody></table>) : null}
            </div>
            <p style={{ ...S.small, fontSize: 14 }}>{t.local}</p>
          </section>

          <section id="wilayas"><h2 style={{ ...S.h2, marginTop: 48 }}>{t.hWil}</h2><p style={{ ...S.p, marginBottom: 18 }}>{t.pWil}</p>
            {[[1988, null], [2022, t.n22], [2027, t.n27]].map(([y, label]) => (<div key={y}>{label ? <h3 style={H3}>{label}</h3> : null}<ul className="mt-w">{WILAYAS.filter((w) => SINCE(w.code) === y).map((w) => (<li key={w.code} id={`matricule-${w.code}`}><b>{w.code}</b><span>{name(w)}</span></li>))}</ul></div>))}</section>

          <div style={{ margin: '40px 0 0' }}>
            <strong style={{ fontWeight: 500, fontSize: 17 }}>{t.download}</strong>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, margin: '12px 0 10px' }}>{FILES.map(([n, f]) => (<a key={f} href={f} download style={S.btn}>{n}</a>))}</div>
            <p style={{ ...S.small, fontSize: 14.5, maxWidth: 720 }}>{t.free}</p>
          </div>

          <section id="lecture"><h2 style={S.h2}>{t.hRead}</h2><p style={S.p}>{num(t.pRead)}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '18px 28px', margin: '20px 0 22px' }}>{[[t.front, '#e7e7e2'], [t.rear, '#f3c623']].map(([a, c]) => (<figure key={a} style={{ margin: 0 }}><Plate g={['132870', '472', '01']} bg={c} label={`${a}: 132870-472-01`} /><figcaption style={{ ...S.small, fontSize: 14, marginTop: 8 }}>{a}</figcaption></figure>))}</div>
            <table style={TB}><tbody>{t.parts.map(([a, b]) => (<tr key={a}><td style={{ ...code, width: 92 }}>{a}</td><td style={S.td}>{b}</td></tr>))}</tbody></table>
            <p style={{ ...S.p, marginTop: 18 }}>{t.trap}</p></section>

          <section id="types"><h2 style={S.h2}>{t.hCat}</h2>
            <table style={TB}><thead><tr>{t.cCat.map((x) => (<th key={x} scope="col" style={S.th}>{x}</th>))}</tr></thead><tbody>{CATEGORIES.map((c) => (<tr key={c.n}><td style={code}>{c.n}</td><td style={S.td}>{c[L]}</td></tr>))}</tbody></table></section>

          <section id="annee"><h2 style={S.h2}>{t.hYear}</h2>{t.pYear.map((x) => (<p key={x} style={S.p}>{x}</p>))}</section>
          <section id="nouvelles-wilayas"><h2 style={S.h2}>{t.hNew}</h2>{t.pNew.map((x, i) => (<p key={i} style={S.p}>{flat(x)}</p>))}</section>
          <section id="changement"><h2 style={S.h2}>{t.hMove}</h2>{t.pMove.map((x) => (<p key={x} style={S.p}>{x}</p>))}</section>

          <section id="series-speciales"><h2 style={S.h2}>{t.hSpe}</h2><p style={S.p}>{t.pSpe}</p>
            <table style={TB}><thead><tr>{t.cSpe.map((x) => (<th key={x} scope="col" style={S.th}>{x}</th>))}</tr></thead><tbody>{SPECIAL.map((s) => (<tr key={s.mid}><td style={code}>{s.mid}</td><td style={S.td}>{s[L]}<div style={S.small}>{col(s)}</div></td><td style={{ ...S.td, fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap', fontSize: 15 }}><bdi dir="ltr">{s.example}</bdi></td></tr>))}</tbody></table>
            <p style={{ ...S.p, marginTop: 18 }}>{num(t.pDip)}</p></section>
          <section id="nouvelle-plaque"><h2 style={S.h2}>{t.hPlate}</h2>{t.pPlate.map((x, i) => (<p key={i} style={S.p}>{flat(x)}</p>))}</section>

          <section id="logiciel-ou-application"><h2 style={S.h2}>{t.hDev}</h2><p style={S.p}>{t.pDev}</p>
            <dl style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,360px),1fr))', gap: '22px 40px', margin: '22px 0 28px' }}>{t.dev.map(([a, b]) => (<div key={a}><dt style={{ fontSize: 17, fontWeight: 500, margin: '0 0 5px' }}>{a}</dt><dd style={{ margin: 0, fontSize: 15.5, lineHeight: 1.65, color: 'rgba(255,255,255,.78)' }}>{b}</dd></div>))}</dl>
            <h3 style={H3}>{t.hLpr}</h3>{t.pLpr.map((x, i) => (<p key={i} style={S.p}>{flat(x)}</p>))}
            <h3 style={H3}>{t.js}</h3><p style={S.p}>{t.jsP}</p><pre dir="ltr" tabIndex={0} style={PRE}><code>{JS}</code></pre>
            <p style={S.p}>{t.sym}</p><p style={{ margin: '20px 0 0' }}><Link href="/contact/" style={{ ...S.btn, background: GOLD, color: '#000' }}>{t.cta}</Link></p></section>

          <section><h2 style={S.h2}>{t.faqT}</h2>{t.faq.map(([a, b]) => (<div key={a} style={{ borderTop: '1px solid rgba(255,255,255,.12)', padding: '18px 0' }}><h3 style={{ fontSize: 18, fontWeight: 500, margin: '0 0 8px' }}>{a}</h3><p style={{ ...S.p, margin: 0 }}>{num(b)}</p></div>))}</section>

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
