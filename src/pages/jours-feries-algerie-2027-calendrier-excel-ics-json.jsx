// /jours-feries-algerie-2027-calendrier-excel-ics-json/ — source page: Algeria's 14 public holidays in 2027, with the possible second date of
// each hijri feast, a working-day calculator and ICS, Excel, CSV and JSON files. FR / EN / AR. Data: src/data/sources/algeria-holidays-2027.js.
import { useState } from 'react';
import Link from 'next/link';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SEO from '../components/SEO';
import { HOLIDAYS, HISTORY, VERIFIED_ON } from '../data/sources/algeria-holidays-2027';

const SLUG = 'jours-feries-algerie-2027-calendrier-excel-ics-json';
const PLANNING = '/blog/personne-ne-sait-qui-travaille-demain-planning-des-equipes-application-algerie-2027-besoins-par-creneau-contraintes-echanges-pointage/';
const BOOKING = '/blog/meme-creneau-reserve-deux-fois-reservation-en-ligne-application-algerie-2027-creneaux-verrou-tenue-acompte-liste-d-attente-rappels/';
const CLOCK = '/blog/pointeuse-biometrique-logiciel-presence-algerie-2027-controle-d-acces-pointage-mobile-releve-d-heures-sans-ressaisie/';
const F = '/data/jours-feries-algerie-2027.';
const FILES = [['ICS', `${F}ics`, 'text/calendar'], ['Excel', `${F}xlsx`, 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'], ['CSV', `${F}csv`, 'text/csv'], ['JSON', `${F}json`, 'application/json']];
const JO = 'https://www.joradp.dz/FTP/jo-francais/';
const UQ = 'https://webspace.science.uu.nl/~gent0113/islam/ummalqura_principal.htm';
const NASA = 'https://eclipse.gsfc.nasa.gov/phase/phases2001.html';

const MONTHS = {
  fr: ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  ar: ['جانفي', 'فيفري', 'مارس', 'أفريل', 'ماي', 'جوان', 'جويلية', 'أوت', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'],
};
const DAYS = {
  fr: ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'],
  en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  ar: ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'],
};
const at = (s) => new Date(`${s}T12:00:00Z`);
const iso = (d) => d.toISOString().slice(0, 10);
const plus = (s, n) => { const d = at(s); d.setUTCDate(d.getUTCDate() + n); return iso(d); };
const nth = (n, L) => (L === 'fr' && n === 1 ? '1er' : String(n));
const wd = (s, L) => DAYS[L][at(s).getUTCDay()];
const dm = (s, L) => { const d = at(s); return `${nth(d.getUTCDate(), L)} ${MONTHS[L][d.getUTCMonth()]}`; };
const wdm = (s, L) => (L === 'ar' ? `${wd(s, L)} ${dm(s, L)}` : `${wd(s, L)} ${dm(s, L)}`);
const cap = (x) => x.charAt(0).toUpperCase() + x.slice(1);
const range = (s, n, L) => {
  if (n === 1) return wdm(s, L);
  const e = plus(s, n - 1); const same = s.slice(0, 7) === e.slice(0, 7);
  const a = same ? `${wd(s, L)} ${nth(at(s).getUTCDate(), L)}` : wdm(s, L);
  return L === 'fr' ? `du ${a} au ${wdm(e, L)}` : L === 'en' ? `${a} to ${wdm(e, L)}` : `من ${a} إلى ${wdm(e, L)}`;
};
const BY = Object.fromEntries(HOLIDAYS.map((h) => [h.id, h]));
const FIXED = HOLIDAYS.filter((h) => !h.hijri); const LUNAR = HOLIDAYS.filter((h) => h.hijri);
const sum = (l) => l.reduce((n, h) => n + h.days, 0);
const TOTAL = sum(HOLIDAYS);
const offDays = (late) => new Set(HOLIDAYS.flatMap((h) => Array.from({ length: h.days }, (_, i) => plus(h.date, i + (h.hijri && late(h) ? 1 : 0)))));
const count = (from, to, rest, off) => {
  let all = 0; let week = 0; let hol = 0; let both = 0;
  for (let s = from; s <= to; s = plus(s, 1)) { all += 1; const r = rest.includes(at(s).getUTCDay()); const h = off.has(s); if (r) week += 1; if (h && !r) hol += 1; if (h && r) both += 1; }
  return { all, week, hol, both, work: all - week - hol };
};
// Moharram and Achoura move together: same month, same crescent.
const GROUPS = [['aid-el-fitr'], ['aid-el-adha'], ['awal-moharram', 'achoura'], ['mawlid']];
const YEAR = Array.from({ length: 16 }, (_, m) => count('2027-01-01', '2027-12-31', [5, 6], offDays((h) => GROUPS.some((g, i) => g.includes(h.id) && (m >> i) & 1))).work);
const LOW = Math.min(...YEAR); const HIGH = Math.max(...YEAR);
const SAME = HISTORY.filter((h) => h.announced === h.computed).length;
const NEXT = HISTORY.filter((h) => h.announced === plus(h.computed, 1)).length;
const YEARS = [...new Set(HISTORY.map((h) => h.year))];
const fmt = (s, L) => `${dm(s, L)} ${s.slice(0, 4)}`;
const SNIPPET = `// Umm al-Qura, in Node.js or in the browser
const hijri = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura',
  { day: 'numeric', month: 'numeric', year: 'numeric', timeZone: 'UTC' });
hijri.format(new Date('2027-03-09T12:00:00Z')); // 10/1/1448 AH: month 10, day 1`;
const TEXTS = [
  ['1963/F1963053.pdf', { fr: 'Loi n° 63-278 du 26 juillet 1963, JO n° 53, p. 776 : la première liste', en: 'Law no. 63-278 of 26 July 1963, JO no. 53, p. 776: the first list', ar: 'القانون رقم 63-278 المؤرخ في 26 جويلية 1963، الجريدة الرسمية رقم 53، ص 776: القائمة الأولى' }],
  ['1966/F1966052.pdf', { fr: 'Ordonnance n° 66-153 du 8 juin 1966, JO n° 52, p. 602 : ajoute le 19 juin', en: 'Ordinance no. 66-153 of 8 June 1966, JO no. 52, p. 602: adds 19 June', ar: 'الأمر رقم 66-153 المؤرخ في 8 جوان 1966، الجريدة الرسمية رقم 52، ص 602: يضيف 19 جوان' }],
  ['1968/F1968056.pdf', { fr: 'Ordonnance n° 68-419 du 26 juin 1968, JO n° 56, p. 836 : l’Aïd El Adha passe à deux jours', en: 'Ordinance no. 68-419 of 26 June 1968, JO no. 56, p. 836: Eid al-Adha becomes two days', ar: 'الأمر رقم 68-419 المؤرخ في 26 جوان 1968، الجريدة الرسمية رقم 56، ص 836: عيد الأضحى يصبح يومين' }],
  ['2005/F2005030.pdf', { fr: 'Loi n° 05-06 du 26 avril 2005, JO n° 30, p. 5 : le 19 juin n’est plus dans la liste', en: 'Law no. 05-06 of 26 April 2005, JO no. 30, p. 5: 19 June leaves the list', ar: 'القانون رقم 05-06 المؤرخ في 26 أفريل 2005، الجريدة الرسمية رقم 30، ص 5: يوم 19 جوان لم يعد في القائمة' }],
  ['2018/F2018046.pdf', { fr: 'Loi n° 18-12 du 2 juillet 2018, JO n° 46, p. 38 : ajoute Yennayer, le 12 janvier', en: 'Law no. 18-12 of 2 July 2018, JO no. 46, p. 38: adds Yennayer, 12 January', ar: 'القانون رقم 18-12 المؤرخ في 2 جويلية 2018، الجريدة الرسمية رقم 46: يضيف يناير، 12 جانفي' }],
  ['2023/F2023043.pdf', { fr: 'Loi n° 23-10 du 26 juin 2023, JO n° 43, p. 26 : trois jours pour chaque Aïd', en: 'Law no. 23-10 of 26 June 2023, JO no. 43, p. 26: three days for each Eid', ar: 'القانون رقم 23-10 المؤرخ في 26 جوان 2023، الجريدة الرسمية رقم 43، ص 26: ثلاثة أيام لكل عيد' }],
  ['2009/F2009044.pdf', { fr: 'Décret exécutif n° 09-244 du 22 juillet 2009, JO n° 44 : les administrations travaillent du dimanche au jeudi', en: 'Executive decree no. 09-244 of 22 July 2009, JO no. 44: public administrations work Sunday to Thursday', ar: 'المرسوم التنفيذي رقم 09-244 المؤرخ في 22 جويلية 2009، الجريدة الرسمية رقم 44: تعمل الإدارات من الأحد إلى الخميس' }],
];
const d0 = (id, n = 0) => plus(BY[id].date, n);

const T = {
  fr: {
    seoTitle: 'Jours fériés Algérie 2027 : calendrier, Excel et ICS',
    seoDescription: `Les ${TOTAL} jours fériés de 2027 en Algérie : dates fixes, Aïd El Fitr, Aïd El Adha, Moharram, Achoura, Mawlid. Calendrier ICS, Excel et JSON à télécharger, et calcul des jours ouvrés.`,
    keywords: 'jours fériés algérie 2027, calendrier 2027 algérie, jours fériés algérie, aid el fitr 2027 algérie, aid el adha 2027, calendrier jours fériés excel, jours ouvrés algérie 2027',
    title: 'Jours fériés en Algérie en 2027 : calendrier, Excel et ICS',
    lead: `L’Algérie a ${TOTAL} jours fériés en 2027 : ${sum(FIXED)} à date fixe et ${sum(LUNAR)} qui suivent le calendrier de l’Hégire. L’Aïd El Fitr est attendu le ${wdm(d0('aid-el-fitr'), 'fr')} ou le lendemain, et l’Aïd El Adha le ${wdm(d0('aid-el-adha'), 'fr')} ou le lendemain ; ces dates restent à confirmer par l’annonce officielle.`,
    verified: 'Vérifié le', by: 'Calendrier publié par Symloop', nb: 'jours fériés', download: 'Télécharger le calendrier 2027',
    free: 'ICS pour Google Agenda, Outlook ou iPhone ; Excel avec les jours ouvrés de chaque mois ; CSV et JSON pour un logiciel. Un fichier déjà téléchargé ne se corrige pas tout seul : modifiez la date quand elle est annoncée.',
    hTable: 'Les dates de 2027', cols: ['Date', 'Fête'], fixed: 'Date fixe', three: '3 jours', or: 'ou', hij: (h) => `${nth(h.hijri[0], 'fr')} ${h.hijri[1]} ${h.hijri[4]}`,
    pTable: ['La première date vient du calendrier Umm al-Qura, calculé à l’avance pour La Mecque. La seconde est le lendemain. En Algérie, la date officielle dépend de l’annonce du ministère des Affaires religieuses et des Wakfs.'],
    hCalc: 'Combien de jours ouvrés ?', pCalc: `Avec un repos le vendredi et le samedi, 2027 compte entre ${LOW} et ${HIGH} jours ouvrés, selon les dates annoncées. Choisissez votre période.`,
    from: 'Du', to: 'Au', rest: 'Repos hebdomadaire', rests: ['Vendredi et samedi', 'Vendredi seulement', 'Samedi et dimanche'], moon: 'Fêtes de l’Hégire', moons: ['À la première date', 'Toutes le lendemain'],
    res: (r) => `${r.work} ${r.work > 1 ? 'jours ouvrés' : 'jour ouvré'}`, sub: (r) => `${r.all} jour${r.all > 1 ? 's' : ''}, moins ${r.week} de repos hebdomadaire et ${r.hol} ${r.hol > 1 ? 'fériés' : 'férié'}${r.both ? `. ${r.both} ${r.both > 1 ? 'fériés tombent' : 'férié tombe'} déjà un jour de repos` : ''}.`, bad: 'Choisissez deux dates de 2027, la première avant la seconde.',
    hHist: 'La date calculée est-elle fiable ?', pHist: [`Nous avons comparé la date calculée et la date annoncée en Algérie pour les cinq fêtes de l’Hégire, de ${YEARS[0]} à ${YEARS[YEARS.length - 1]}. Sur ${HISTORY.length} fêtes, ${SAME} sont tombées à la date calculée et ${NEXT} le lendemain. Aucune n’est tombée plus tôt.`],
    hCols: ['Fête', ...YEARS], same: 'date calculée', next: 'un jour plus tard',
    hMoon: 'Ce que dit la lune en 2027', pMoon: ['Un mois commence quand le croissant est vu, au soir du 29e jour. Pour l’Aïd El Fitr, si le ramadan commence le 8 février, ce soir sera celui du lundi 8 mars. Or la nouvelle lune a lieu ce même jour à 10 h 29, heure d’Alger : le croissant n’aura que quelques heures.', 'La situation était proche en 2025 : nouvelle lune le 29 mars à 11 h 58, heure d’Alger, croissant non observé le soir, et fête un jour après la date calculée. Pour 2027, gardez donc le mercredi 10 mars aussi ouvert que le mardi 9.'],
    hWhen: 'Quand la date est-elle connue ?', pWhen: ['Pour l’Aïd El Fitr, la commission d’observation du croissant l’a annoncée la veille au soir en 2026, et l’avant-veille au soir en 2024 et 2025.', 'Pour le 1er Moharram, l’annonce est venue un ou deux jours avant. En 2024, celle de l’Aïd El Adha a été faite dix jours avant, et celle du Mawlid treize jours avant.'],
    hDev: 'Mettre les jours fériés dans un logiciel', pDev: 'Planning, réservation, livraison, rappels : beaucoup de logiciels ont une liste de jours fériés écrite une fois pour toutes. Voici ce que nous prévoyons quand nous en construisons un.',
    dev: [
      ['Un statut à côté de la date', '« Estimée » ou « confirmée ». Tant que la fête est estimée, le planning montre les deux dates possibles.'],
      ['Corriger sans mettre à jour l’application', 'La liste est lue sur le serveur. Une personne autorisée change la date le soir de l’annonce, et tous les téléphones suivent.'],
      ['Une fête, pas trois lignes', 'Les trois jours de l’Aïd sont liés. Déplacer le premier déplace les deux autres.'],
      ['Moharram entraîne Achoura', 'Les deux fêtes sont dans le même mois : si le 1er Moharram glisse d’un jour, Achoura glisse aussi.'],
      ['Prévenir ceux que cela touche', 'Un rendez-vous ou une livraison tombe sur le nouveau jour férié ? Le client reçoit une proposition de date, les autres ne reçoivent rien.'],
      ['Une date sans heure', 'Un jour férié est une date. Enregistré avec une heure, il peut changer de jour pour un utilisateur à l’étranger.'],
      ['Un calendrier par pays', 'Une équipe à Alger et un client à Paris n’ont ni les mêmes fêtes ni le même week-end. Chacun garde sa liste.'],
      ['Une tâche annuelle, avec un nom', 'Quelqu’un doit charger 2028 avant la fin de 2027. Le logiciel le lui rappelle.'],
    ],
    code: 'Calculer une date de l’Hégire', codeP: 'JavaScript connaît déjà le calendrier Umm al-Qura. Il donne une estimation, jamais la date annoncée en Algérie.',
    sym: 'Symloop construit des logiciels de planning, des plateformes de réservation et des applications iOS et Android, depuis Alger et Sétif. Vous validez un périmètre écrit avant le départ, vous voyez une démonstration toutes les deux semaines, et le code comme les comptes sont à votre nom.', cta: 'Parler de votre projet',
    method: 'Méthode', methodP: ['La liste des fêtes vient du Journal officiel : la loi de 1963 et les cinq textes qui l’ont modifiée, lus un par un. Nous n’avons pas trouvé de modification plus récente que celle de 2023.', ['Les dates de l’Hégire viennent du ', ['tableau de l’université d’Utrecht', UQ], ', et les heures de nouvelle lune du ', ['tableau de la NASA', NASA], ', converties à l’heure d’Alger. Les dates annoncées de 2024 à 2026 ont été lues sur Radio Algérie, APS et Algérie Eco, en lien dans le tableau.']],
    limits: 'Limites', limitsP: ['Les neuf jours de l’Hégire sont des estimations. Au 29 décembre 2026, nous n’avons trouvé aucune annonce officielle de ces dates pour 2027.', ['Les vacances scolaires sont sur une autre page : ', ['vacances scolaires en Algérie 2027', '/vacances-scolaires-algerie-2027-calendrier-2026-2027-dates-officielles-excel-ics-json/'], '.'], 'Cette page n’est pas un avis juridique et ne traite pas de la paie. Certaines activités continuent les jours fériés ; seul le Journal officiel fait foi.'],
    texts: 'Les textes officiels', fix: 'Signaler une date', fixP: 'Une date vient d’être annoncée, ou un texte a changé ? Écrivez-nous avec la source.', faqT: 'Questions fréquentes',
    faq: [
      ['Combien y a-t-il de jours fériés en Algérie en 2027 ?', `${TOTAL}. Cinq ont une date fixe : ${FIXED.map((h) => dm(h.date, 'fr')).join(', ')}. Les neuf autres sont les trois jours de l’Aïd El Fitr, les trois jours de l’Aïd El Adha, le 1er Moharram, Achoura et le Mawlid.`],
      ['Quelle est la date de l’Aïd El Fitr 2027 en Algérie ?', `Le ${wdm(d0('aid-el-fitr'), 'fr')} 2027 selon le calcul, ou le ${wdm(d0('aid-el-fitr', 1), 'fr')} si le croissant n’est pas vu. Les trois jours fériés vont ${range(d0('aid-el-fitr'), 3, 'fr')}, ou ${range(d0('aid-el-fitr', 1), 3, 'fr')}.`],
      ['Quelle est la date de l’Aïd El Adha 2027 ?', `Le ${wdm(d0('aid-el-adha'), 'fr')} 2027 selon le calcul, ou le ${wdm(d0('aid-el-adha', 1), 'fr')}. De ${YEARS[0]} à ${YEARS[YEARS.length - 1]}, l’Algérie a fêté l’Aïd El Adha à la date calculée.`],
      ['Quand commence le ramadan 2027 ?', 'Le lundi 8 février 2027 selon le calcul, à confirmer par l’annonce officielle. Le ramadan n’est pas un jour férié : c’est la fête qui le termine qui l’est.'],
      ['Le 12 janvier est-il férié ?', `Oui, depuis la loi de 2018. Yennayer, le jour de l’An amazigh, tombe un ${wd(d0('yennayer'), 'fr')} en 2027.`],
      ['Le 19 juin est-il encore férié ?', 'Non. Il avait été ajouté en 1966 ; la loi de 2005 a réécrit la liste sans lui.'],
      ['Combien de jours ouvrés y a-t-il en 2027 ?', `Entre ${LOW} et ${HIGH} avec un repos le vendredi et le samedi. L’écart vient des fêtes qui peuvent glisser d’un jour, vers un week-end ou hors d’un week-end.`],
      ['Comment ajouter ces jours à Google Agenda ?', 'Téléchargez le fichier ICS, puis, sur un ordinateur, ouvrez les paramètres de Google Agenda et choisissez « Importer et exporter ». Les fêtes de l’Hégire portent la mention « date estimée ».'],
    ],
    related: [['Planning des équipes (guide)', PLANNING], ['Réservation en ligne sans double créneau (guide)', BOOKING], ['Pointage et présence (guide)', CLOCK], ['Les 69 wilayas : codes, Excel et JSON', '/liste-69-wilayas-algerie-codes-excel-json/'], ['Les 1 541 communes par wilaya', '/liste-communes-algerie-par-wilaya-excel-json/'], ['Logiciels et applications : ce que Symloop construit', '/services/software-engineering/'], ['Toutes nos listes vérifiées', '/tech-algerie/']], home: 'Accueil',
  },
  en: {
    seoTitle: 'Algeria public holidays 2027: calendar, Excel and ICS',
    seoDescription: `The ${TOTAL} public holidays of Algeria in 2027: fixed dates, Eid al-Fitr, Eid al-Adha, Muharram, Ashura, Mawlid. ICS calendar, Excel and JSON files, and a working-day calculator.`,
    keywords: 'algeria public holidays 2027, public holidays in algeria, algeria calendar 2027, eid al fitr 2027 algeria, eid al adha 2027 algeria, algeria holidays ics, algeria working days 2027',
    title: 'Public holidays in Algeria in 2027: calendar, Excel and ICS',
    lead: `Algeria has ${TOTAL} public holidays in 2027: ${sum(FIXED)} on fixed dates and ${sum(LUNAR)} that follow the Hijri calendar. Eid al-Fitr is expected on ${wdm(d0('aid-el-fitr'), 'en')} or the day after, and Eid al-Adha on ${wdm(d0('aid-el-adha'), 'en')} or the day after; both still need the official announcement.`,
    verified: 'Verified on', by: 'Calendar published by Symloop', nb: 'public holidays', download: 'Download the 2027 calendar',
    free: 'ICS for Google Calendar, Outlook or iPhone; Excel with the working days of each month; CSV and JSON for software. A downloaded file does not correct itself: change the date once it is announced. Holiday names in the ICS file are in French and Arabic.',
    hTable: 'The 2027 dates', cols: ['Date', 'Holiday'], fixed: 'Fixed date', three: '3 days', or: 'or', hij: (h) => `${h.hijri[0]} ${h.hijri[2]} ${h.hijri[4]}`,
    pTable: ['The first date comes from the Umm al-Qura calendar, which is calculated in advance for Mecca. The second is the day after. In Algeria the official date depends on the announcement of the Ministry of Religious Affairs.'],
    hCalc: 'How many working days?', pCalc: `With Friday and Saturday off, 2027 has between ${LOW} and ${HIGH} working days, depending on the dates announced. Choose your period.`,
    from: 'From', to: 'To', rest: 'Weekly rest', rests: ['Friday and Saturday', 'Friday only', 'Saturday and Sunday'], moon: 'Hijri holidays', moons: ['On the first date', 'All one day later'],
    res: (r) => `${r.work} working day${r.work === 1 ? '' : 's'}`, sub: (r) => `${r.all} day${r.all > 1 ? 's' : ''}, minus ${r.week} of weekly rest and ${r.hol} public holiday${r.hol === 1 ? '' : 's'}${r.both ? `. ${r.both} public holiday${r.both > 1 ? 's' : ''} already fall${r.both > 1 ? '' : 's'} on a rest day` : ''}.`, bad: 'Choose two dates in 2027, the first before the second.',
    hHist: 'How reliable is the calculated date?', pHist: [`We compared the calculated date with the date announced in Algeria for the five Hijri holidays, from ${YEARS[0]} to ${YEARS[YEARS.length - 1]}. Of ${HISTORY.length} holidays, ${SAME} fell on the calculated date and ${NEXT} on the day after. None came earlier.`],
    hCols: ['Holiday', ...YEARS], same: 'calculated date', next: 'one day later',
    hMoon: 'What the moon says in 2027', pMoon: ['A month begins when the crescent is seen, on the evening of the 29th day. For Eid al-Fitr, if Ramadan starts on 8 February, that evening is Monday 8 March. The new moon falls that same day at 10:29, Algiers time, so the crescent will be only a few hours old.', 'The situation was similar in 2025: new moon on 29 March at 11:58, Algiers time, no crescent seen that evening, and the feast one day after the calculated date. For 2027, keep Wednesday 10 March as open as Tuesday 9.'],
    hWhen: 'When is the date known?', pWhen: ['For Eid al-Fitr, the crescent observation commission announced it the evening before in 2026, and two evenings before in 2024 and 2025.', 'For 1 Muharram, the announcement came one or two days before. In 2024, the date of Eid al-Adha was announced ten days ahead, and that of the Mawlid thirteen days ahead.'],
    hDev: 'Putting public holidays in software', pDev: 'Scheduling, booking, delivery, reminders: many systems hold a list of holidays written once and never touched again. This is what we plan for when we build one.',
    dev: [
      ['A status beside the date', '“Estimated” or “confirmed”. While a holiday is estimated, the schedule shows both possible dates.'],
      ['Correct it without updating the app', 'The list is read from the server. An authorised person changes the date on the evening of the announcement, and every phone follows.'],
      ['One holiday, not three rows', 'The three days of Eid are linked. Moving the first moves the other two.'],
      ['Muharram moves Ashura', 'Both are in the same month: if 1 Muharram slips by a day, Ashura slips too.'],
      ['Tell only the people affected', 'Does an appointment or a delivery fall on the new holiday? That customer gets a new date to accept, and nobody else is disturbed.'],
      ['A date without a time', 'A public holiday is a date. Stored with a time, it can land on another day for a user abroad.'],
      ['One calendar per country', 'A team in Algiers and a client in Paris share neither the same holidays nor the same weekend. Each keeps its own list.'],
      ['A yearly task with a name on it', 'Someone has to load 2028 before the end of 2027. The software reminds them.'],
    ],
    code: 'Calculating a Hijri date', codeP: 'JavaScript already knows the Umm al-Qura calendar. It gives an estimate, never the date announced in Algeria.',
    sym: 'Symloop builds scheduling software, booking platforms and iOS and Android apps, from Algiers and Sétif. You approve a written scope before we start, you see a demo every two weeks, and the code and the accounts are in your name.', cta: 'Talk about your project',
    method: 'Method', methodP: ['The list of holidays comes from the official gazette (Journal officiel): the 1963 law and the five texts that amended it, read one by one. We found no amendment more recent than 2023.', ['Hijri dates come from the ', ['table of Utrecht University', UQ], ', and new moon times from the ', ['NASA table', NASA], ', converted to Algiers time. The dates announced from 2024 to 2026 were read on Radio Algérie, APS and Algérie Eco, linked in the table.']],
    limits: 'Limits', limitsP: ['The nine Hijri days are estimates. On 29 December 2026 we had found no official announcement of these dates for 2027.', ['School holidays are on another page: ', ['school holidays in Algeria 2027', '/vacances-scolaires-algerie-2027-calendrier-2026-2027-dates-officielles-excel-ics-json/'], '.'], 'This page is not legal advice and does not cover payroll. Some activities continue on public holidays; only the official gazette is authoritative.'],
    texts: 'The official texts (in French)', fix: 'Report a date', fixP: 'A date has just been announced, or a text has changed? Write to us with the source.', faqT: 'Frequently asked questions',
    faq: [
      ['How many public holidays does Algeria have in 2027?', `${TOTAL}. Five have a fixed date: ${FIXED.map((h) => dm(h.date, 'en')).join(', ')}. The other nine are three days for Eid al-Fitr, three days for Eid al-Adha, 1 Muharram, Ashura and the Mawlid.`],
      ['When is Eid al-Fitr 2027 in Algeria?', `${cap(wdm(d0('aid-el-fitr'), 'en'))} 2027 by calculation, or ${wdm(d0('aid-el-fitr', 1), 'en')} if the crescent is not seen. The three days off run from ${range(d0('aid-el-fitr'), 3, 'en')}, or from ${range(d0('aid-el-fitr', 1), 3, 'en')}.`],
      ['When is Eid al-Adha 2027 in Algeria?', `${cap(wdm(d0('aid-el-adha'), 'en'))} 2027 by calculation, or ${wdm(d0('aid-el-adha', 1), 'en')}. From ${YEARS[0]} to ${YEARS[YEARS.length - 1]}, Algeria celebrated Eid al-Adha on the calculated date.`],
      ['When does Ramadan 2027 start?', 'On Monday 8 February 2027 by calculation, to be confirmed by the official announcement. Ramadan itself is not a public holiday; the feast that ends it is.'],
      ['Is 12 January a public holiday?', `Yes, since the 2018 law. Yennayer, the Amazigh New Year, falls on a ${wd(d0('yennayer'), 'en')} in 2027.`],
      ['Is 19 June still a public holiday?', 'No. It was added in 1966, and the 2005 law rewrote the list without it.'],
      ['How many working days are there in 2027?', `Between ${LOW} and ${HIGH} with Friday and Saturday off. The gap comes from the holidays that can slip by a day, into a weekend or out of one.`],
      ['How do I add these days to Google Calendar?', 'Download the ICS file, then open the Google Calendar settings on a computer and choose “Import & export”. The Hijri holidays are marked “date estimée” (estimated date).'],
    ],
    related: [['Team scheduling (guide)', PLANNING], ['Online booking without double slots (guide)', BOOKING], ['Clock-in and attendance (guide)', CLOCK], ['The 69 wilayas: codes, Excel and JSON', '/liste-69-wilayas-algerie-codes-excel-json/'], ['The 1,541 communes by wilaya', '/liste-communes-algerie-par-wilaya-excel-json/'], ['Software and apps: what Symloop builds', '/services/software-engineering/'], ['All our verified lists', '/tech-algerie/']], home: 'Home',
  },
  ar: {
    seoTitle: 'العطل الرسمية في الجزائر 2027: تقويم و Excel و ICS',
    seoDescription: `أيام العطل الرسمية في الجزائر سنة 2027 وعددها ${TOTAL}: التواريخ الثابتة وعيد الفطر وعيد الأضحى وأول محرم وعاشوراء والمولد النبوي. ملفات ICS و Excel و JSON وحساب أيام العمل.`,
    keywords: 'العطل الرسمية في الجزائر 2027, العطل المدفوعة الاجر الجزائر, الأعياد الرسمية الجزائر 2027, عيد الفطر 2027 الجزائر, عيد الأضحى 2027 الجزائر, تقويم 2027 الجزائر',
    title: 'العطل الرسمية في الجزائر سنة 2027: تقويم و Excel و ICS',
    lead: `عدد أيام العطل الرسمية في الجزائر سنة 2027 هو ${TOTAL} يوماً: ${sum(FIXED)} أيام بتاريخ ثابت و${sum(LUNAR)} أيام تتبع التقويم الهجري. يُنتظر عيد الفطر يوم ${wdm(d0('aid-el-fitr'), 'ar')} أو في اليوم الموالي، وعيد الأضحى يوم ${wdm(d0('aid-el-adha'), 'ar')} أو في اليوم الموالي، ويبقى التاريخان في انتظار الإعلان الرسمي.`,
    verified: 'تم التحقق في', by: 'تقويم منشور من طرف Symloop', nb: 'يوم عطلة', download: 'تحميل تقويم 2027',
    free: 'ملف ICS لتقويم Google أو Outlook أو iPhone، وملف Excel فيه أيام العمل في كل شهر، وملفا CSV و JSON للبرامج. الملف الذي حمّلتموه لا يصحّح نفسه: غيّروا التاريخ عند الإعلان عنه.',
    hTable: 'تواريخ 2027', cols: ['التاريخ', 'العيد'], fixed: 'تاريخ ثابت', three: '3 أيام', or: 'أو', hij: (h) => `${h.hijri[0]} ${h.hijri[3]} ${h.hijri[4]}`,
    pTable: ['التاريخ الأول مأخوذ من تقويم أم القرى المحسوب مسبقاً لمكة المكرمة، والثاني هو اليوم الموالي. أما في الجزائر فيُعرف التاريخ الرسمي بإعلان وزارة الشؤون الدينية والأوقاف.'],
    hCalc: 'كم عدد أيام العمل؟', pCalc: `مع راحة يومي الجمعة والسبت، تضم سنة 2027 ما بين ${LOW} و${HIGH} يوم عمل، حسب التواريخ التي ستُعلن. اختاروا الفترة التي تهمكم.`,
    from: 'من', to: 'إلى', rest: 'الراحة الأسبوعية', rests: ['الجمعة والسبت', 'الجمعة فقط', 'السبت والأحد'], moon: 'الأعياد الهجرية', moons: ['في التاريخ الأول', 'كلها في اليوم الموالي'],
    res: (r) => `أيام العمل: ${r.work}`, sub: (r) => `عدد الأيام: ${r.all}، تُطرح منها أيام الراحة الأسبوعية (${r.week}) وأيام العطل الرسمية (${r.hol}).${r.both ? ` عدد العطل التي توافق يوم راحة: ${r.both}.` : ''}`, bad: 'اختاروا تاريخين من سنة 2027، الأول قبل الثاني.',
    hHist: 'هل يمكن الاعتماد على التاريخ المحسوب؟', pHist: [`قارنّا التاريخ المحسوب بالتاريخ المعلن في الجزائر للأعياد الهجرية الخمسة من ${YEARS[0]} إلى ${YEARS[YEARS.length - 1]}. من أصل ${HISTORY.length} عيداً، وافقت ${SAME} أعياد التاريخ المحسوب، وجاءت ${NEXT} في اليوم الموالي، ولم يأتِ أي عيد قبله.`],
    hCols: ['العيد', ...YEARS], same: 'التاريخ المحسوب', next: 'بعده بيوم',
    hMoon: 'ما يقوله القمر في 2027', pMoon: ['يبدأ الشهر برؤية الهلال مساء اليوم التاسع والعشرين. وإذا بدأ رمضان يوم 8 فيفري، فإن ليلة الشك لعيد الفطر ستكون مساء الاثنين 8 مارس. ويقع الاقتران، أي ولادة الهلال فلكياً، في اليوم نفسه على الساعة 10:29 بتوقيت الجزائر، فلن يتجاوز عمر الهلال مساءً بضع ساعات.', 'كانت الحالة قريبة من ذلك في 2025: وقع الاقتران يوم 29 مارس على الساعة 11:58 بتوقيت الجزائر، ولم يُرَ الهلال في المساء، وكان العيد بعد التاريخ المحسوب بيوم. لذلك احسبوا في 2027 حساب الأربعاء 10 مارس كما تحسبون حساب الثلاثاء 9.'],
    hWhen: 'متى يُعرف التاريخ؟', pWhen: ['أعلنت لجنة رصد الأهلة تاريخ عيد الفطر في الليلة التي سبقته سنة 2026، وقبله بليلتين في 2024 و2025.', 'وجاء الإعلان عن أول محرم قبله بيوم أو يومين. وفي 2024 أُعلن تاريخ عيد الأضحى قبل عشرة أيام، وتاريخ المولد النبوي قبل ثلاثة عشر يوماً.'],
    hDev: 'إدراج العطل الرسمية في برنامج', pDev: 'التخطيط والحجز والتوصيل والتذكير: كثير من البرامج فيها قائمة عطل كُتبت مرة واحدة ولم يراجعها أحد. هذا ما نحسب حسابه عندما نبني برنامجاً من هذا النوع.',
    dev: [
      ['حالة بجانب التاريخ', '«تقديري» أو «مؤكد». وما دام تاريخ العيد تقديرياً، يعرض التخطيط التاريخين الممكنين.'],
      ['التصحيح دون تحديث التطبيق', 'تُقرأ القائمة من الخادم. يغيّر شخص مخوّل التاريخ ليلة الإعلان، فيظهر التغيير على كل الهواتف.'],
      ['عيد واحد لا ثلاثة أسطر', 'أيام العيد الثلاثة مرتبطة. إذا تغيّر اليوم الأول تغيّر معه اليومان الآخران.'],
      ['محرم وعاشوراء معاً', 'العيدان في الشهر نفسه: إذا تأخر أول محرم يوماً، تأخرت عاشوراء أيضاً.'],
      ['إعلام المعنيين فقط', 'هل يوافق موعد أو توصيل يوم العطلة الجديد؟ يتلقى الزبون المعني اقتراحاً بتاريخ آخر، ولا يصل شيء إلى البقية.'],
      ['تاريخ بلا ساعة', 'يوم العطلة تاريخ. وإذا سُجّل مع ساعة فقد يظهر في يوم آخر لمستخدم خارج البلاد.'],
      ['تقويم لكل بلد', 'فريق في الجزائر العاصمة وزبون في باريس لا يشتركان في الأعياد ولا في نهاية الأسبوع. لكل منهما قائمته.'],
      ['مهمة سنوية باسم شخص محدد', 'يجب أن يُدخل أحدهم سنة 2028 قبل نهاية 2027، والبرنامج يذكّره بذلك.'],
    ],
    code: 'حساب تاريخ هجري', codeP: 'لغة JavaScript تعرف تقويم أم القرى. وهي تعطي تقديراً، لا التاريخ المعلن في الجزائر.',
    sym: 'تبني Symloop، من الجزائر العاصمة وسطيف، برامج التخطيط ومنصات الحجز وتطبيقات iOS و Android. توافقون على نطاق عمل مكتوب قبل البدء، وتشاهدون عرضاً كل أسبوعين، وتكون الشيفرة والحسابات باسمكم.', cta: 'لنتحدث عن مشروعكم',
    method: 'المنهج', methodP: ['قائمة الأعياد مأخوذة من الجريدة الرسمية: قانون 1963 والنصوص الخمسة التي عدّلته، وقد قرأناها واحداً واحداً. ولم نجد تعديلاً أحدث من تعديل 2023.', ['التواريخ الهجرية مأخوذة من ', ['جدول جامعة أوتريخت', UQ], '، وأوقات الاقتران من ', ['جدول وكالة NASA', NASA], '، محوّلة إلى توقيت الجزائر. أما التواريخ المعلنة من 2024 إلى 2026 فقرأناها في الإذاعة الجزائرية ووكالة الأنباء الجزائرية و Algérie Eco، والروابط في الجدول.']],
    limits: 'الحدود', limitsP: ['الأيام الهجرية التسعة تقديرية. وإلى غاية 29 ديسمبر 2026 لم نجد أي إعلان رسمي عن تواريخها في 2027.', ['العطل المدرسية في صفحة أخرى: ', ['العطل المدرسية 2027 في الجزائر', '/vacances-scolaires-algerie-2027-calendrier-2026-2027-dates-officielles-excel-ics-json/'], '.'], 'هذه الصفحة ليست استشارة قانونية ولا تتناول الأجور. بعض الأنشطة تستمر أيام العطل الرسمية، والجريدة الرسمية وحدها هي المرجع.'],
    texts: 'النصوص الرسمية (النسخة الفرنسية)', fix: 'الإبلاغ عن تاريخ', fixP: 'هل أُعلن تاريخ جديد أو تغيّر نص؟ اكتبوا إلينا مع المصدر.', faqT: 'أسئلة متكررة',
    faq: [
      ['كم عدد أيام العطل الرسمية في الجزائر سنة 2027؟', `${TOTAL} يوماً. خمسة منها بتاريخ ثابت: ${FIXED.map((h) => dm(h.date, 'ar')).join('، ')}. والتسعة الباقية هي ثلاثة أيام لعيد الفطر، وثلاثة أيام لعيد الأضحى، وأول محرم، وعاشوراء، والمولد النبوي.`],
      ['متى عيد الفطر 2027 في الجزائر؟', `يوم ${wdm(d0('aid-el-fitr'), 'ar')} 2027 حسب الحساب، أو يوم ${wdm(d0('aid-el-fitr', 1), 'ar')} إذا لم يُرَ الهلال. وتمتد أيام العطلة الثلاثة ${range(d0('aid-el-fitr'), 3, 'ar')}، أو ${range(d0('aid-el-fitr', 1), 3, 'ar')}.`],
      ['متى عيد الأضحى 2027 في الجزائر؟', `يوم ${wdm(d0('aid-el-adha'), 'ar')} 2027 حسب الحساب، أو يوم ${wdm(d0('aid-el-adha', 1), 'ar')}. ومن ${YEARS[0]} إلى ${YEARS[YEARS.length - 1]} احتفلت الجزائر بعيد الأضحى في التاريخ المحسوب.`],
      ['متى يبدأ رمضان 2027؟', 'يوم الاثنين 8 فيفري 2027 حسب الحساب، في انتظار الإعلان الرسمي. ورمضان نفسه ليس عطلة رسمية، بل العيد الذي يليه.'],
      ['هل 12 جانفي عطلة رسمية؟', `نعم، منذ قانون 2018. ويوافق يناير، رأس السنة الأمازيغية، يوم ${wd(d0('yennayer'), 'ar')} في 2027.`],
      ['هل ما زال 19 جوان عطلة رسمية؟', 'لا. أُضيف سنة 1966، ثم أعاد قانون 2005 كتابة القائمة من دونه.'],
      ['كم عدد أيام العمل في 2027؟', `ما بين ${LOW} و${HIGH} يوماً مع راحة يومي الجمعة والسبت. ويأتي الفرق من الأعياد التي قد تتأخر يوماً، فتدخل في نهاية الأسبوع أو تخرج منها.`],
      ['كيف أضيف هذه الأيام إلى تقويم Google؟', 'حمّلوا ملف ICS، ثم افتحوا إعدادات تقويم Google على حاسوب واختاروا «الاستيراد والتصدير». أسماء الأعياد في الملف بالفرنسية والعربية، والأعياد الهجرية تحمل عبارة «date estimée» أي «تاريخ تقديري».'],
    ],
    related: [['تخطيط الفرق (دليل)', PLANNING], ['الحجز الإلكتروني دون تكرار الموعد (دليل)', BOOKING], ['تسجيل الحضور (دليل)', CLOCK], ['الولايات الـ69: الترقيم و Excel و JSON', '/liste-69-wilayas-algerie-codes-excel-json/'], ['بلديات الجزائر حسب الولاية', '/liste-communes-algerie-par-wilaya-excel-json/'], ['البرامج والتطبيقات: ما تبنيه Symloop', '/services/software-engineering/'], ['كل قوائمنا الموثقة', '/tech-algerie/']], home: 'الرئيسية',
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
const CSS = `.jf-f{min-height:50px;padding:0 14px;font-size:17px;color:#fff;background:#0f0f0f;border:1px solid rgba(255,255,255,.4);border-radius:6px;width:100%;color-scheme:dark}.jf-f:focus-visible{outline:2px solid #E9CD86;outline-offset:2px}.jf-x{overflow-x:auto}`;
const RESTS = [[5, 6], [5], [6, 0]];
const A = { color: '#fff', textDecoration: 'underline', textDecorationColor: 'rgba(255,255,255,.4)', textUnderlineOffset: 3 };

export default function Page({ locale }) {
  const L = ['fr', 'en', 'ar'].includes(locale) ? locale : 'fr';
  const t = T[L]; const rtl = L === 'ar';
  const [from, setFrom] = useState('2027-01-01'); const [to, setTo] = useState('2027-12-31'); const [rest, setRest] = useState(0); const [late, setLate] = useState(0);
  const ok = /^2027-/.test(from) && /^2027-/.test(to) && from <= to;
  const r = ok ? count(from, to, RESTS[rest], offDays(() => late === 1)) : null;
  const base = `https://symloop.com${L === 'en' ? '' : `/${L}`}/${SLUG}/`;
  const flat = (x) => (typeof x === 'string' ? x : x.map((y) => (typeof y === 'string' ? y : y[1].startsWith('/') ? <Link key={y[1]} href={y[1]} style={A}>{y[0]}</Link> : <a key={y[1]} href={y[1]} rel="noopener" target="_blank" style={A}>{y[0]}</a>)));
  const structuredData = [
    { '@context': 'https://schema.org', '@type': 'Dataset', name: t.title, description: t.seoDescription, url: base, inLanguage: ['fr', 'en', 'ar'], dateModified: VERIFIED_ON, temporalCoverage: '2027', isAccessibleForFree: true, spatialCoverage: { '@type': 'Country', name: 'Algeria' }, creator: { '@type': 'Organization', name: 'Symloop', url: 'https://symloop.com/' }, isBasedOn: [...TEXTS.map(([f]) => JO + f), UQ], distribution: FILES.map(([name, f, type]) => ({ '@type': 'DataDownload', name, encodingFormat: type, contentUrl: `https://symloop.com${f}` })) },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: t.faq.map(([a, b]) => ({ '@type': 'Question', name: a, acceptedAnswer: { '@type': 'Answer', text: b } })) },
  ];
  const label = { display: 'block', margin: '0 0 8px' };
  return (
    <>
      <SEO title={t.seoTitle} description={t.seoDescription} keywords={t.keywords} type="article" structuredData={structuredData} localBusiness={false} breadcrumbs={[{ name: t.home, url: 'https://symloop.com/' }, { name: t.title, url: base }]} />
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <main dir={rtl ? 'rtl' : 'ltr'} style={S.main}>
        <article style={S.wrap}>
          <h1 style={S.h1}>{t.title}</h1>
          <p style={S.lead}>{t.lead}</p>
          <div style={S.meta}><span>{t.verified} <time dateTime={VERIFIED_ON}>{fmt(VERIFIED_ON, L)}</time></span><span>{TOTAL} {t.nb}</span><span>{t.by}</span></div>

          <section id="dates-2027"><h2 style={{ ...S.h2, marginTop: 40 }}>{t.hTable}</h2>
            <table id="jours-feries" style={{ width: '100%', borderCollapse: 'collapse' }}><thead><tr>{t.cols.map((c) => (<th key={c} scope="col" style={S.th}>{c}</th>))}</tr></thead>
              <tbody>{HOLIDAYS.map((h) => (<tr key={h.id}>
                <td style={{ ...S.td, width: '54%' }}><strong style={{ fontWeight: 500, color: '#fff' }}>{cap(range(h.date, h.days, L))}</strong>{h.hijri ? <div style={{ ...S.small, fontSize: 14.5, color: GOLD }}>{t.or} {range(plus(h.date, 1), h.days, L)}</div> : null}</td>
                <td style={S.td}>{h[L]}<div style={S.small}>{h.hijri ? t.hij(h) : t.fixed}{h.days > 1 ? (rtl ? '، ' : ', ') + t.three : ''}</div></td>
              </tr>))}</tbody></table>
            {t.pTable.map((x) => (<p key={x} style={{ ...S.p, marginTop: 18 }}>{x}</p>))}</section>

          <div style={{ margin: '34px 0 0' }}>
            <strong style={{ fontWeight: 500, fontSize: 17 }}>{t.download}</strong>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, margin: '12px 0 10px' }}>{FILES.map(([name, f]) => (<a key={f} href={f} download style={S.btn}>{name}</a>))}</div>
            <p style={{ ...S.small, fontSize: 14.5, maxWidth: 720 }}>{t.free}</p>
          </div>

          <section id="jours-ouvres"><h2 style={S.h2}>{t.hCalc}</h2><p style={S.p}>{t.pCalc}</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,220px),1fr))', gap: 18, margin: '22px 0 0' }}>
              <label htmlFor="jf-a" style={{ fontSize: 16 }}><span style={label}>{t.from}</span><input id="jf-a" className="jf-f" type="date" min="2027-01-01" max="2027-12-31" value={from} onChange={(e) => setFrom(e.target.value)} /></label>
              <label htmlFor="jf-b" style={{ fontSize: 16 }}><span style={label}>{t.to}</span><input id="jf-b" className="jf-f" type="date" min="2027-01-01" max="2027-12-31" value={to} onChange={(e) => setTo(e.target.value)} /></label>
              <label htmlFor="jf-r" style={{ fontSize: 16 }}><span style={label}>{t.rest}</span><select id="jf-r" className="jf-f" value={rest} onChange={(e) => setRest(Number(e.target.value))}>{t.rests.map((x, i) => (<option key={x} value={i}>{x}</option>))}</select></label>
              <label htmlFor="jf-l" style={{ fontSize: 16 }}><span style={label}>{t.moon}</span><select id="jf-l" className="jf-f" value={late} onChange={(e) => setLate(Number(e.target.value))}>{t.moons.map((x, i) => (<option key={x} value={i}>{x}</option>))}</select></label>
            </div>
            <div role="status" style={{ minHeight: 92, margin: '20px 0 0' }}>{r ? (<><div style={{ fontSize: 34, fontWeight: 300, color: GOLD, lineHeight: 1.3 }}>{t.res(r)}</div><p style={{ ...S.p, margin: '4px 0 0' }}>{t.sub(r)}</p></>) : <p style={S.p}>{t.bad}</p>}</div></section>

          <section id="date-calculee-date-annoncee"><h2 style={S.h2}>{t.hHist}</h2>{t.pHist.map((x) => (<p key={x} style={S.p}>{x}</p>))}
            <div className="jf-x"><table id="annonces" style={{ width: '100%', minWidth: 330, borderCollapse: 'collapse', margin: '14px 0 0' }}><thead><tr>{t.hCols.map((c) => (<th key={c} scope="col" style={{ ...S.th, padding: '12px 8px' }}>{c}</th>))}</tr></thead>
              <tbody>{LUNAR.map((h) => (<tr key={h.id}><th scope="row" style={{ ...S.td, padding: '11px 8px', textAlign: 'start', fontWeight: 400, fontSize: 15 }}>{h[L].split(' (')[0]}</th>{YEARS.map((y) => { const x = HISTORY.find((k) => k.id === h.id && k.year === y); const eq = x.announced === x.computed; return (<td key={y} style={{ ...S.td, padding: '11px 8px', fontSize: 15 }}><a href={x.url} rel="noopener" target="_blank" style={A}>{dm(x.announced, L)}</a><div style={{ ...S.small, color: eq ? S.small.color : GOLD }}>{eq ? t.same : t.next}</div></td>); })}</tr>))}</tbody></table></div>
            <h3 style={{ fontSize: 19, fontWeight: 500, margin: '34px 0 8px' }}>{t.hMoon}</h3>{t.pMoon.map((x) => (<p key={x} style={S.p}>{x}</p>))}
            <h3 style={{ fontSize: 19, fontWeight: 500, margin: '28px 0 8px' }}>{t.hWhen}</h3>{t.pWhen.map((x) => (<p key={x} style={S.p}>{x}</p>))}</section>

          <section id="logiciel-ou-application"><h2 style={S.h2}>{t.hDev}</h2><p style={S.p}>{t.pDev}</p>
            <dl style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,360px),1fr))', gap: '22px 40px', margin: '22px 0 28px' }}>{t.dev.map(([a, b]) => (<div key={a}><dt style={{ fontSize: 17, fontWeight: 500, margin: '0 0 5px' }}>{a}</dt><dd style={{ margin: 0, fontSize: 15.5, lineHeight: 1.65, color: 'rgba(255,255,255,.78)' }}>{b}</dd></div>))}</dl>
            <h3 style={{ fontSize: 19, fontWeight: 500, margin: '0 0 8px' }}>{t.code}</h3><p style={S.p}>{t.codeP}</p>
            <pre dir="ltr" tabIndex={0} style={{ margin: '14px 0 30px', padding: 18, background: '#0f0f0f', border: '1px solid rgba(255,255,255,.16)', borderRadius: 6, overflowX: 'auto', fontSize: 14, lineHeight: 1.7, textAlign: 'left' }}><code>{SNIPPET}</code></pre>
            <p style={S.p}>{t.sym}</p><p style={{ margin: '20px 0 0' }}><Link href="/contact/" style={{ ...S.btn, background: GOLD, color: '#000' }}>{t.cta}</Link></p></section>

          <section><h2 style={S.h2}>{t.faqT}</h2>{t.faq.map(([a, b]) => (<div key={a} style={{ borderTop: '1px solid rgba(255,255,255,.12)', padding: '18px 0' }}><h3 style={{ fontSize: 18, fontWeight: 500, margin: '0 0 8px' }}>{a}</h3><p style={{ ...S.p, margin: 0 }}>{b}</p></div>))}</section>

          <section><h2 style={S.h2}>{t.method}</h2>{t.methodP.map((x, i) => (<p key={i} style={S.p}>{flat(x)}</p>))}</section>
          <section><h2 style={S.h2}>{t.limits}</h2>{t.limitsP.map((x, i) => (<p key={i} style={S.p}>{flat(x)}</p>))}</section>
          <section><h2 style={S.h2}>{t.texts}</h2><ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>{TEXTS.map(([f, x]) => (<li key={f} style={{ ...S.p, margin: '0 0 10px' }}><a href={JO + f} rel="noopener" target="_blank" style={A}>{x[L]}</a></li>))}</ul></section>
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
