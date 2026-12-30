// /vacances-scolaires-algerie-2027-…/ — source page: school holidays, term tests and staff dates in Algeria for 2026-2027, read in the ministry's
// notice, with a tool for any date and ICS, Excel, CSV and JSON files. FR / EN / AR. Data: src/data/sources/algeria-school-holidays-2026-2027.js.
import { useState } from 'react';
import Link from 'next/link';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SEO from '../components/SEO';
import { BREAKS, TESTS, STAFF, START, NOTICE, CALENDAR, VERIFIED_ON } from '../data/sources/algeria-school-holidays-2026-2027';
import { HOLIDAYS } from '../data/sources/algeria-holidays-2027';

const SLUG = 'vacances-scolaires-algerie-2027-calendrier-2026-2027-dates-officielles-excel-ics-json';
const FERIES = '/jours-feries-algerie-2027-calendrier-excel-ics-json/';
const SCHOOLS = '/logiciels-gestion-scolaire-algerie/';
const UNIV = '/liste-universites-algerie-grandes-ecoles-wilaya-site-officiel-excel-json/';
const TUTOR = '/blog/creer-plateforme-cours-soutien-scolaire-algerie-2027-bac-cours-arabe-diaspora/';
const CRECHE = '/blog/logiciel-creche-algerie-2027-inscriptions-pointage-mensualites-journal-parents-liste-d-attente/';
const F = '/data/vacances-scolaires-algerie-2026-2027.';
const FILES = [['ICS', `${F}ics`, 'text/calendar'], ['Excel', `${F}xlsx`, 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'], ['CSV', `${F}csv`, 'text/csv'], ['JSON', `${F}json`, 'application/json']];
const FIRST = START.find((x) => x.id === 'pupils').date; const LAST = TESTS[TESTS.length - 1].days.slice(-1)[0]; const MAX = '2027-08-31';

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
const plus = (s, n) => { const d = at(s); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const gap = (a, b) => Math.round((at(b) - at(a)) / 864e5);
const dm = (s, L) => { const d = at(s); const n = d.getUTCDate(); return `${L === 'fr' && n === 1 ? '1er' : n} ${MONTHS[L][d.getUTCMonth()]}`; };
const wdm = (s, L) => `${DAYS[L][at(s).getUTCDay()]} ${dm(s, L)}`;
const full = (s, L) => `${wdm(s, L)} ${s.slice(0, 4)}`;
const fmt = (s, L) => `${dm(s, L)} ${s.slice(0, 4)}`;
const cap = (x) => x.charAt(0).toUpperCase() + x.slice(1);
const BY = Object.fromEntries(BREAKS.map((b) => [b.id, b]));
// Public holidays: a fixed day is certain; a hijri feast covers its calculated days and the day after the last one.
const isRest = (s) => [5, 6].includes(at(s).getUTCDay());
const inBreak = (s) => BREAKS.find((b) => s >= b.first_full_day_off && s <= b.last_full_day_off);
const holiday = (s) => HOLIDAYS.find((h) => s >= h.date && s < plus(h.date, h.days + (h.hijri ? 1 : 0)));
const off = (s, late) => isRest(s) || inBreak(s) || HOLIDAYS.some((h) => { const a = plus(h.date, h.hijri && late ? 1 : 0); return s >= a && s < plus(a, h.days); });
const count = (a, b, late) => { let n = 0; for (let s = a; s <= b; s = plus(s, 1)) if (!off(s, late)) n += 1; return n; };
const both = (a, b) => { const x = [count(a, b, false), count(a, b, true)]; return [Math.min(...x), Math.max(...x)]; };
const PERIODS = [[FIRST, BY.automne.leave_evening], [BY.automne.return_morning, BY.hiver.leave_evening], [BY.hiver.return_morning, BY.printemps.leave_evening], [BY.printemps.return_morning, LAST]].map(([a, b]) => [a, b, both(a, b)]);
const TOTAL = [0, 1].map((i) => PERIODS.reduce((n, p) => n + p[2][i], 0));
const SNIPPET = `// file: vacances-scolaires-algerie-2026-2027.json
function schoolBreak(day, file) { // day = '2027-03-19'
  return file.breaks.find((b) => b.return_morning
    && day > b.leave_evening && day < b.return_morning) || null;
}`;

const T = {
  fr: {
    seoTitle: 'Vacances scolaires Algérie 2027 : dates officielles 2026-2027',
    seoDescription: 'Vacances scolaires en Algérie 2027 : reprise le 3 janvier, printemps du 18 mars au 4 avril. Compositions, dates à vérifier, fichiers ICS et Excel.',
    keywords: 'vacances scolaires algérie 2027, vacances scolaires algérie 2026-2027, calendrier scolaire algérie 2026-2027, vacances de printemps 2027 algérie, vacances d’hiver 2026 algérie, compositions 2027 algérie',
    title: 'Vacances scolaires en Algérie 2027 : le calendrier 2026-2027',
    lead: 'Vacances scolaires en Algérie 2027 : les vacances d’hiver se terminent le dimanche 3 janvier au matin, et celles de printemps vont du jeudi 18 mars au soir au dimanche 4 avril au matin. Les dates sont les mêmes dans tout le pays, pour les écoles publiques et privées ; elles viennent du communiqué du ministère de l’Éducation nationale du 5 octobre 2026.',
    verified: 'Vérifié le', by: 'Calendrier publié par Symloop', download: 'Télécharger le calendrier',
    free: 'ICS pour Google Agenda, Outlook ou iPhone ; Excel avec les vacances, les compositions et les dates du personnel ; CSV et JSON pour un logiciel. Un fichier déjà téléchargé ne se corrige pas tout seul si le ministère change une date.',
    hTable: 'Les dates des vacances', cols: ['Vacances', 'Départ, au soir', 'Reprise, au matin'], days: (n) => `${n} jours libres entiers`, summerDate: 'Pas de date unique : après les compositions du 3e trimestre, les examens de rattrapage et leur correction.',
    pTable: 'Le nombre de jours est notre calcul : du lendemain du départ à la veille de la reprise, week-ends compris.',
    hTool: 'Y a-t-il école ce jour-là ?', pTool: 'Choisissez une date, de la rentrée du 21 septembre 2026 à l’été 2027.', date: 'Date', tries: 'Essayer',
    s: { before: 'Avant la rentrée des élèves', brk: (b) => `Non : ${b.name_fr.toLowerCase()}`, rest: 'Non : week-end', hol: 'Non : jour férié', maybe: 'Non, ou à confirmer : Aïd', yes: 'Oui, jour de classe', end: 'Fin d’année : pas de date unique' },
    n: {
      back: (b) => `Reprise le ${wdm(b.return_morning, 'fr')} au matin.`, eve: (b) => `Les ${b.name_fr.toLowerCase()} commencent ce soir.`, hol: (h) => `${h.fr}.`, maybe: (h) => `${h.fr} : l’un des jours possibles. La date officielle est annoncée peu avant la fête.`,
      test: (t) => `Compositions du ${t.term === 1 ? '1er' : `${t.term}e`} trimestre : ${t.levels_fr.charAt(0).toLowerCase()}${t.levels_fr.slice(1)}.`, end: 'Les compositions du 3e trimestre sont passées. Restent les rattrapages et leur correction ; le communiqué ne donne pas le dernier jour des élèves.', before: 'Les élèves sont rentrés le lundi 21 septembre 2026.',
      next: (b, n, c, y) => `${b.name_fr} : départ le ${wdm(b.leave_evening, 'fr')} au soir, dans ${n} jour${n > 1 ? 's' : ''}. D’ici là, ${c} de classe${y ? ', ce jour compris' : ''}.`, summer: 'Prochaines vacances : l’été, sans date unique.', cd: ([a, b]) => (a === b ? `${a} jour${a > 1 ? 's' : ''}` : `${a} ou ${b} jours`),
    },
    bad: 'Choisissez une date entre le 21 septembre 2026 et le 31 août 2027.',
    hPer: 'Combien de jours de classe entre deux vacances ?', pPer: 'Nous comptons du dimanche au jeudi, sans les jours fériés. L’Aïd peut tomber un jour plus tard que la date calculée : quand cela change le compte, nous donnons les deux nombres. Ce sont des jours, pas des heures de cours.', perCols: ['Période', 'Jours de classe'], per: (a, b) => `Du ${dm(a, 'fr')} au ${dm(b, 'fr')}`, total: 'Total jusqu’au 27 mai',
    hTests: 'Les compositions', tCols: ['Trimestre', 'Dates', 'Niveaux'], term: (n) => (n === 1 ? '1er' : `${n}e`),
    pTests: 'Au 2e trimestre, les cinq jours de composition sont coupés par un vendredi et un samedi : 2, 3, 4, puis 7 et 8 mars. L’Aïd El Fitr est attendu juste après, le 9 ou le 10 mars.',
    hWhy: 'Pourquoi d’autres sites donnent-ils d’autres dates ?',
    why: [
      ['3 janvier : vacances ou école ?', ['Le communiqué dit « jusqu’au matin du dimanche 3 janvier ». Sur la ', ['page calendrier du ministère', CALENDAR], ', les vacances sont affichées jusqu’au 3 janvier compris, et de même jusqu’au 4 avril au printemps. Nous suivons le communiqué : la reprise est ce matin-là.']],
      ['Du 7 au 11 mars pour les compositions ?', ['Des sites donnent cette semaine pour le 2e trimestre. Le communiqué et la page du ministère donnent les 2, 3, 4, 7 et 8 mars.']],
      ['Zone A, B ou C ?', ['Ces zones sont celles de la France. En Algérie, le communiqué donne une seule date par période pour les élèves ; ses trois régions ne concernent que le congé du personnel administratif.']],
    ],
    hOpen: 'Ce qui n’est pas encore fixé',
    open: [
      ['Le BAC et le BEM 2027', ['Au 30 décembre 2026, nous n’avons trouvé aucune date officielle, ni dans le communiqué ni sur la page calendrier du ministère. Les sites qui en donnent se contredisent. En 2026, la page du ministère plaçait le BEM du 19 au 21 mai et le BAC du 7 au 11 juin.']],
      ['Le dernier jour des élèves', ['L’été commence après les compositions, les rattrapages et leur correction. Votre établissement vous le dira avant nous.']],
      ['Les deux Aïd', ['Leur date dépend d’une annonce faite peu avant. Les deux dates possibles sont sur notre page des ', ['jours fériés 2027', FERIES], '.']],
      ['Les universités', ['Leur calendrier relève d’un autre ministère, celui de l’Enseignement supérieur. Nous n’avons pas pu lire le document officiel : nous ne donnons donc pas de dates.']],
    ],
    hStaff: 'Rentrée et congés du personnel', stCols: ['Qui', 'Rentrée 2026'], leaveCols: ['Qui', 'Congé annuel, à partir du soir du'],
    hDev: 'Mettre ce calendrier dans un logiciel d’école', pDev: 'Emploi du temps, absences, cantine, transport, cours de soutien : beaucoup d’erreurs viennent d’un calendrier recopié à la main. Voici ce que nous prévoyons quand nous construisons un tel logiciel.',
    dev: [
      ['Un soir et un matin, pas deux dates', 'Le 18 mars est un jour de classe, le 4 avril aussi. Enregistrez « départ au soir » et « reprise au matin », puis calculez les jours libres.'],
      ['Aucune absence pendant les vacances', 'L’appel ne s’ouvre pas ces jours-là, et aucun message d’absence ne part aux parents.'],
      ['Deux calendriers liés, pas mélangés', 'Les vacances viennent d’un ministère, les jours fériés de la loi. Une date qui change d’un côté ne doit pas effacer l’autre.'],
      ['Un calendrier par niveau pour les compositions', 'Au 3e trimestre, la 4e année moyenne et la 3e année secondaire passent deux semaines avant les autres.'],
      ['Une correction sans nouvelle version', 'La direction change une date sur le serveur. Le téléphone des parents la montre sans mise à jour de l’application.'],
      ['La source à côté de la date', 'Le numéro de l’arrêté et le jour de lecture restent visibles. Quand un parent demande « qui a dit cela ? », la réponse est là.'],
      ['Des dates propres à l’établissement', 'Une sortie, une réunion ou une fermeture pour travaux s’ajoute au calendrier national sans le modifier.'],
      ['2027-2028, avec un responsable', 'Le communiqué de cette année est daté du 5 octobre, après la rentrée. Le logiciel accepte une année sans dates, et rappelle à quelqu’un de les saisir.'],
    ],
    code: 'Savoir si un jour est en vacances', codeP: 'Cette fonction lit le fichier JSON. Le soir du départ et le matin de la reprise restent des jours de classe.',
    sym: 'Symloop construit des logiciels de gestion scolaire, des plateformes de cours et des applications iOS et Android, depuis Alger et Sétif. Vous validez un périmètre écrit avant le départ, vous voyez une démonstration toutes les deux semaines, et le code comme les comptes sont à votre nom.', cta: 'Parler de votre projet',
    method: 'Méthode', methodP: [['Les vacances, les compositions et les congés du personnel viennent du ', ['communiqué du 5 octobre 2026', NOTICE], ', une image signée du ministère que nous avons lue en arabe. Il applique l’arrêté (قرار) n° 41 du 28 septembre 2026. Les jours de la semaine imprimés correspondent aux dates.'], ['Les dates de rentrée viennent de la ', ['page « الرزنامة » du ministère', CALENDAR], ', comparée au communiqué ligne par ligne. La seule différence est celle du 3 janvier et du 4 avril, expliquée plus haut.'], 'Les traductions en français et en anglais sont les nôtres.'],
    limits: 'Limites', limitsP: ['Page privée, non officielle. Le ministère peut modifier une date ; son site fait foi.', 'Nous n’avons pas lu le texte de l’arrêté n° 41 lui-même, seulement le communiqué qui l’applique.', 'Les écoles étrangères ou relevant d’un autre ministère peuvent suivre un autre calendrier.'],
    fix: 'Signaler une date', fixP: 'Une date a changé ? Écrivez-nous avec le lien du communiqué.', faqT: 'Questions fréquentes',
    faq: [
      ['Quand reprend l’école en janvier 2027 en Algérie ?', 'Le dimanche 3 janvier 2027 au matin, après les vacances d’hiver commencées le jeudi 17 décembre 2026 au soir.'],
      ['Quelles sont les dates des vacances de printemps 2027 ?', 'Du jeudi 18 mars 2027 au soir au dimanche 4 avril 2027 au matin, soit 16 jours libres entiers.'],
      ['Quand commencent les vacances d’été 2027 ?', 'Le communiqué ne donne pas de date unique pour les élèves : elles suivent les compositions du 3e trimestre, qui finissent le 27 mai, puis les rattrapages et leur correction. Le congé des enseignants commence le jeudi 8 juillet au soir.'],
      ['Les écoles privées ont-elles les mêmes vacances ?', 'Oui, le ministère appelle tous les établissements, publics et privés, à respecter ce calendrier.'],
      ['Les vacances changent-elles selon la wilaya ?', 'Non pour les élèves : le communiqué donne une seule date par période. Seul le congé annuel du personnel administratif varie selon la région.'],
      ['Quand a lieu le BAC 2027 ?', 'Au 30 décembre 2026, nous n’avons trouvé aucune date officielle. Méfiez-vous des comptes à rebours : ils ne donnent pas tous le même jour.'],
      ['L’Aïd El Fitr tombe-t-il pendant les vacances ?', 'Non. Il est attendu le 9 ou le 10 mars 2027, juste après les compositions du 2e trimestre et avant les vacances de printemps.'],
      ['Comment ajouter ces dates à mon téléphone ?', 'Téléchargez le fichier ICS et ouvrez-le avec votre agenda. Avec Google Agenda, importez-le sur un ordinateur, dans les paramètres, « Importer et exporter ».'],
    ],
    related: [['Jours fériés 2027', FERIES], ['Logiciels de gestion scolaire en Algérie', SCHOOLS], ['Universités et grandes écoles', UNIV], ['Créer une plateforme de soutien scolaire (guide)', TUTOR], ['Logiciel de crèche (guide)', CRECHE], ['Logiciels et applications : ce que Symloop construit', '/services/software-engineering/'], ['Toutes nos listes vérifiées', '/tech-algerie/']], home: 'Accueil',
  },
  en: {
    seoTitle: 'School holidays in Algeria 2027: official 2026-2027 dates',
    seoDescription: 'School holidays in Algeria 2027: back to school on 3 January, spring break from 18 March to 4 April. Term tests, open dates, ICS and Excel files.',
    keywords: 'school holidays algeria 2027, algeria school calendar 2026-2027, spring break algeria 2027, winter break algeria 2026, algeria school holidays ics, algerian term tests 2027',
    title: 'School holidays in Algeria 2027: the 2026-2027 calendar',
    lead: 'School holidays in Algeria 2027: the winter break ends on the morning of Sunday 3 January, and the spring break runs from the evening of Thursday 18 March to the morning of Sunday 4 April. The dates are the same across the country, for public and private schools; they come from the notice of the Ministry of National Education of 5 October 2026.',
    verified: 'Verified on', by: 'Calendar published by Symloop', download: 'Download the calendar',
    free: 'ICS for Google Calendar, Outlook or iPhone; Excel with breaks, term tests and staff dates; CSV and JSON for software. Event names in the ICS file are in French and Arabic. A downloaded file does not correct itself if the ministry changes a date.',
    hTable: 'The holiday dates', cols: ['Break', 'Starts, evening of', 'Back, morning of'], days: (n) => `${n} full days off`, summerDate: 'No single date: after the third-term tests, the catch-up exams and their marking.',
    pTable: 'The number of days is our calculation: from the day after the start to the day before the return, weekends included.',
    hTool: 'Is there school that day?', pTool: 'Choose a date, from the start of the year on 21 September 2026 to summer 2027.', date: 'Date', tries: 'Try',
    s: { before: 'Before pupils went back', brk: (b) => `No: ${b.name_en.toLowerCase()}`, rest: 'No: weekend', hol: 'No: public holiday', maybe: 'No, or to be confirmed: Eid', yes: 'Yes, a school day', end: 'End of year: no single date' },
    n: {
      back: (b) => `Back to school on the morning of ${wdm(b.return_morning, 'en')}.`, eve: (b) => `The ${b.name_en.toLowerCase()} starts this evening.`, hol: (h) => `${h.en}.`, maybe: (h) => `${h.en}: one of the possible days. The official date is announced shortly before the feast.`,
      test: (t) => `Term ${t.term} tests: ${t.levels_en.charAt(0).toLowerCase()}${t.levels_en.slice(1)}.`, end: 'The third-term tests are over. Catch-up exams and marking remain; the notice does not give the last day for pupils.', before: 'Pupils went back on Monday 21 September 2026.',
      next: (b, n, c, y) => `Next break: ${b.name_en.replace(' break', '').toLowerCase()}, on the evening of ${wdm(b.leave_evening, 'en')}, in ${n} day${n > 1 ? 's' : ''}. Until then, ${c}${y ? ', this day included' : ''}.`, summer: 'Next break: summer, with no single date.', cd: ([a, b]) => (a === b ? `${a} school day${a > 1 ? 's' : ''}` : `${a} or ${b} school days`),
    },
    bad: 'Choose a date between 21 September 2026 and 31 August 2027.',
    hPer: 'How many school days between two breaks?', pPer: 'We count Sunday to Thursday, without public holidays. Eid can fall one day after the calculated date: when that changes the count, we give both numbers. These are days, not teaching hours.', perCols: ['Period', 'School days'], per: (a, b) => `${dm(a, 'en')} to ${dm(b, 'en')}`, total: 'Total up to 27 May',
    hTests: 'The term tests', tCols: ['Term', 'Dates', 'Levels'], term: (n) => String(n),
    pTests: 'In the second term, a Friday and a Saturday split the five test days: 2, 3 and 4 March, then 7 and 8. Eid al-Fitr is expected right after, on 9 or 10 March.',
    hWhy: 'Why do other websites give other dates?',
    why: [
      ['3 January: holiday or school?', ['The notice says “until the morning of Sunday 3 January”. On the ', ['ministry’s calendar page', CALENDAR], ', the break is shown up to and including 3 January, and likewise 4 April in spring. We follow the notice: pupils go back that morning.']],
      ['Tests from 7 to 11 March?', ['Some websites give that week for the second term. The notice and the ministry’s page give 2, 3, 4, 7 and 8 March.']],
      ['Zone A, B or C?', ['Those zones belong to France. In Algeria, the notice gives one date per break for pupils; its three regions only concern the leave of administrative staff.']],
    ],
    hOpen: 'What is not fixed yet',
    open: [
      ['The 2027 BAC and BEM exams', ['On 30 December 2026 we had found no official date, neither in the notice nor on the ministry’s calendar page. The websites that give one contradict each other. In 2026, the ministry’s page showed the BEM on 19 to 21 May and the BAC on 7 to 11 June.']],
      ['The last day for pupils', ['Summer starts after the tests, the catch-up exams and their marking. Your school will know before we do.']],
      ['The two Eids', ['Their date depends on an announcement made shortly before. Both possible dates are on our page of ', ['public holidays 2027', FERIES], '.']],
      ['Universities', ['Their calendar belongs to another ministry, Higher Education. We could not read the official document, so we give no dates.']],
    ],
    hStaff: 'Staff: start of year and annual leave', stCols: ['Who', 'Start in 2026'], leaveCols: ['Who', 'Annual leave, from the evening of'],
    hDev: 'Putting this calendar in school software', pDev: 'Timetables, absences, canteen, transport, tutoring: many mistakes come from a calendar copied by hand. This is what we plan for when we build such a system.',
    dev: [
      ['An evening and a morning, not two dates', '18 March is a school day, and so is 4 April. Store “leaves in the evening” and “returns in the morning”, then calculate the days off.'],
      ['No absences during a break', 'The register does not open on those days, and no absence message goes to parents.'],
      ['Two linked calendars, not one mixture', 'School breaks come from a ministry, public holidays from the law. A change on one side must not erase the other.'],
      ['Test dates by level', 'In the third term, middle year 4 and secondary year 3 sit their tests two weeks before the others.'],
      ['A correction without a new version', 'The head changes a date on the server. Parents see it on their phones without updating the app.'],
      ['The source beside the date', 'The number of the order and the day it was read stay visible. When a parent asks “who said so?”, the answer is there.'],
      ['Dates that belong to the school', 'An outing, a meeting or a closure for works is added to the national calendar without changing it.'],
      ['2027-2028, with a name on it', 'This year’s notice is dated 5 October, after the start of the year. The software accepts a year without dates, and reminds someone to enter them.'],
    ],
    code: 'Is a day inside a break?', codeP: 'This function reads the JSON file. The day of departure and the day of return are still school days.',
    sym: 'Symloop builds school management software, tutoring platforms and iOS and Android apps, from Algiers and Sétif. You approve a written scope before we start, you see a demo every two weeks, and the code and the accounts are in your name.', cta: 'Talk about your project',
    method: 'Method', methodP: [['Breaks, term tests and staff leave come from the ', ['notice of 5 October 2026', NOTICE], ', a stamped image that we read in Arabic. It applies order (قرار) no. 41 of 28 September 2026. The weekdays printed on it match the dates.'], ['The start-of-year dates come from the ', ['ministry’s “الرزنامة” page', CALENDAR], ', which we compared with the notice line by line. The only difference is the one on 3 January and 4 April, explained above.'], 'The French and English translations are ours.'],
    limits: 'Limits', limitsP: ['This is a private page, not an official one. The ministry can change a date; its website is authoritative.', 'We have not read the text of order no. 41 itself, only the notice that applies it.', 'Foreign schools, or schools under another ministry, may follow another calendar.'],
    fix: 'Report a date', fixP: 'A date has changed? Write to us with the link to the notice.', faqT: 'Frequently asked questions',
    faq: [
      ['When does school restart in January 2027 in Algeria?', 'On the morning of Sunday 3 January 2027, after the winter break that began on the evening of Thursday 17 December 2026.'],
      ['When is the spring break in 2027?', 'From the evening of Thursday 18 March 2027 to the morning of Sunday 4 April 2027, which is 16 full days off.'],
      ['When do the summer holidays start in 2027?', 'The notice gives no single date for pupils: summer follows the third-term tests, which end on 27 May, then the catch-up exams and their marking. Teachers’ leave starts on the evening of Thursday 8 July.'],
      ['Do private schools have the same holidays?', 'Yes, the ministry calls on all schools, public and private, to follow this calendar.'],
      ['Do the holidays change from one wilaya to another?', 'Not for pupils: the notice gives one date per break. Only the annual leave of administrative staff varies by region.'],
      ['When is the 2027 BAC?', 'On 30 December 2026 we had found no official date. Be careful with countdown websites: they do not all give the same day.'],
      ['Does Eid al-Fitr fall during the holidays?', 'No. It is expected on 9 or 10 March 2027, right after the second-term tests and before the spring break.'],
      ['How do I add these dates to my phone?', 'Download the ICS file and open it with your calendar. For Google Calendar, import it on a computer, in the settings, under “Import & export”.'],
    ],
    related: [['Public holidays 2027', FERIES], ['School management software in Algeria', SCHOOLS], ['Universities and higher schools', UNIV], ['Building a tutoring platform (guide)', TUTOR], ['Nursery software (guide)', CRECHE], ['Software and apps: what Symloop builds', '/services/software-engineering/'], ['All our verified lists', '/tech-algerie/']], home: 'Home',
  },
  ar: {
    seoTitle: 'العطل المدرسية 2027 الجزائر: رزنامة 2026-2027 الرسمية',
    seoDescription: 'العطل المدرسية 2027 في الجزائر: العودة يوم 3 جانفي، وعطلة الربيع من 18 مارس إلى 4 أفريل. مواعيد الاختبارات وما لم يُحدد بعد وملفات ICS و Excel.',
    keywords: 'العطل المدرسية 2027 الجزائر, رزنامة العطل المدرسية 2026-2027, عطلة الربيع 2027 الجزائر, عطلة الشتاء 2026 الجزائر, اختبارات الفصل الثاني 2027, العطلة الصيفية 2027 الجزائر',
    title: 'العطل المدرسية 2027 في الجزائر: رزنامة السنة الدراسية 2026-2027',
    lead: 'العطل المدرسية 2027 في الجزائر: تنتهي عطلة الشتاء صباح الأحد 3 جانفي، وتمتد عطلة الربيع من مساء الخميس 18 مارس إلى صباح الأحد 4 أفريل. التواريخ واحدة في كل الوطن، للمؤسسات العمومية والخاصة، وهي مأخوذة من بلاغ وزارة التربية الوطنية المؤرخ في 5 أكتوبر 2026.',
    verified: 'تم التحقق في', by: 'رزنامة منشورة من طرف Symloop', download: 'تحميل الرزنامة',
    free: 'ملف ICS لتقويم Google أو Outlook أو iPhone، وملف Excel فيه العطل والاختبارات وتواريخ الموظفين، وملفا CSV و JSON للبرامج. الملف الذي حمّلتموه لا يصحّح نفسه إذا غيّرت الوزارة تاريخاً.',
    hTable: 'تواريخ العطل', cols: ['العطلة', 'تبدأ مساء', 'العودة صباح'], days: (n) => `أيام الراحة الكاملة: ${n}`, summerDate: 'لا يوجد تاريخ واحد: بعد اختبارات الفصل الثالث والامتحانات الاستدراكية وتصحيحها.',
    pTable: 'عدد الأيام من حسابنا: من اليوم الموالي لبداية العطلة إلى اليوم السابق للعودة، مع احتساب نهاية الأسبوع.',
    hTool: 'هل توجد دراسة في هذا اليوم؟', pTool: 'اختاروا تاريخاً من دخول التلاميذ يوم 21 سبتمبر 2026 إلى صيف 2027.', date: 'التاريخ', tries: 'جرّبوا',
    s: { before: 'قبل دخول التلاميذ', brk: (b) => `لا: ${b.name_ar}`, rest: 'لا: نهاية الأسبوع', hol: 'لا: عطلة رسمية', maybe: 'لا، أو في انتظار التأكيد: العيد', yes: 'نعم، يوم دراسة', end: 'نهاية السنة: لا يوجد تاريخ واحد' },
    n: {
      back: (b) => `العودة صباح ${wdm(b.return_morning, 'ar')}.`, eve: (b) => `تبدأ ${b.name_ar} هذا المساء.`, hol: (h) => `${h.ar}.`, maybe: (h) => `${h.ar}: هذا أحد الأيام الممكنة. يُعلن التاريخ الرسمي قبيل العيد.`,
      test: (t) => `اختبارات الفصل ${['', 'الأول', 'الثاني', 'الثالث'][t.term]}: ${t.levels_ar}.`, end: 'انتهت اختبارات الفصل الثالث، وبقيت الامتحانات الاستدراكية وتصحيحها. ولا يذكر البلاغ آخر يوم للتلاميذ.', before: 'التحق التلاميذ بالدراسة يوم الاثنين 21 سبتمبر 2026.',
      next: (b, n, c, y) => `العطلة القادمة: ${b.name_ar}، مساء ${wdm(b.leave_evening, 'ar')}، والأيام الباقية: ${n}. أيام الدراسة إلى ذلك الحين${y ? '، مع احتساب هذا اليوم' : ''}: ${c}.`, summer: 'العطلة القادمة: العطلة الصيفية، دون تاريخ واحد.', cd: ([a, b]) => (a === b ? `${a}` : `${a} أو ${b}`),
    },
    bad: 'اختاروا تاريخاً بين 21 سبتمبر 2026 و31 أوت 2027.',
    hPer: 'كم يوم دراسة بين عطلتين؟', pPer: 'نحسب من الأحد إلى الخميس، دون العطل الرسمية. قد يأتي العيد بعد التاريخ المحسوب بيوم، فإذا غيّر ذلك العدد ذكرنا العددين. هذه أيام وليست ساعات تدريس.', perCols: ['الفترة', 'أيام الدراسة'], per: (a, b) => `من ${dm(a, 'ar')} إلى ${dm(b, 'ar')}`, total: 'المجموع إلى غاية 27 ماي',
    hTests: 'الاختبارات الفصلية', tCols: ['الفصل', 'التواريخ', 'المستويات'], term: (n) => ['', 'الأول', 'الثاني', 'الثالث'][n],
    pTests: 'في الفصل الثاني، يفصل يوما الجمعة والسبت بين أيام الاختبارات الخمسة: 2 و3 و4 مارس، ثم 7 و8 مارس. ويُنتظر عيد الفطر بعدها مباشرة، يوم 9 أو 10 مارس.',
    hWhy: 'لماذا تنشر مواقع أخرى تواريخ مختلفة؟',
    why: [
      ['3 جانفي: عطلة أم دراسة؟', ['يقول البلاغ «إلى صباح الأحد 03 جانفي 2027». أما في ', ['صفحة الرزنامة على موقع الوزارة', CALENDAR], ' فتظهر العطلة إلى غاية 3 جانفي مع احتساب هذا اليوم، وكذلك 4 أفريل في عطلة الربيع. نحن نتبع البلاغ: العودة في ذلك الصباح.']],
      ['الاختبارات من 7 إلى 11 مارس؟', ['تذكر بعض المواقع هذا الأسبوع للفصل الثاني. أما البلاغ وصفحة الوزارة فيذكران أيام 2 و3 و4 و7 و8 مارس.']],
      ['المنطقة A أو B أو C؟', ['هذه المناطق خاصة بفرنسا. في الجزائر يحدد البلاغ تاريخاً واحداً لكل عطلة بالنسبة إلى التلاميذ، والمناطق الثلاث المذكورة فيه تخص العطلة السنوية للموظفين الإداريين فقط.']],
    ],
    hOpen: 'ما لم يُحدد بعد',
    open: [
      ['البكالوريا وشهادة التعليم المتوسط 2027', ['إلى غاية 30 ديسمبر 2026 لم نجد أي تاريخ رسمي، لا في البلاغ ولا في صفحة الرزنامة على موقع الوزارة. والمواقع التي تنشر تواريخ يناقض بعضها بعضاً. في 2026، ذكرت صفحة الوزارة شهادة التعليم المتوسط من 19 إلى 21 ماي والبكالوريا من 7 إلى 11 جوان.']],
      ['آخر يوم للتلاميذ', ['تبدأ العطلة الصيفية بعد الاختبارات والامتحانات الاستدراكية وتصحيحها. ومؤسستكم ستعرف التاريخ قبلنا.']],
      ['العيدان', ['يُعرف تاريخهما بإعلان يصدر قبيل كل عيد. التاريخان الممكنان لكل عيد في صفحة ', ['العطل الرسمية 2027', FERIES], '.']],
      ['الجامعات', ['رزنامتها من اختصاص وزارة أخرى هي وزارة التعليم العالي. لم نتمكن من قراءة الوثيقة الرسمية، لذلك لا نذكر تواريخ.']],
    ],
    hStaff: 'الموظفون: الدخول والعطلة السنوية', stCols: ['من', 'الدخول في 2026'], leaveCols: ['من', 'العطلة السنوية، ابتداءً من مساء'],
    hDev: 'إدراج هذه الرزنامة في برنامج مدرسي', pDev: 'جداول التوقيت والغيابات والإطعام والنقل ودروس الدعم: كثير من الأخطاء سببها رزنامة منقولة باليد. هذا ما نحسب حسابه عندما نبني برنامجاً من هذا النوع.',
    dev: [
      ['مساء وصباح، لا تاريخان فقط', 'يوم 18 مارس يوم دراسة، وكذلك 4 أفريل. سجّلوا «الخروج مساءً» و«العودة صباحاً»، ثم احسبوا أيام الراحة.'],
      ['لا غيابات أثناء العطلة', 'لا يُفتح سجل الحضور في هذه الأيام، ولا تصل إلى الأولياء أي رسالة غياب.'],
      ['رزنامتان مرتبطتان دون خلط', 'العطل المدرسية تحددها وزارة، والعطل الرسمية يحددها القانون. تغيير تاريخ في إحداهما لا يمحو الأخرى.'],
      ['تواريخ الاختبارات حسب المستوى', 'في الفصل الثالث، تجتاز السنة الرابعة متوسط والسنة الثالثة ثانوي الاختبارات قبل غيرهما بأسبوعين.'],
      ['تصحيح دون إصدار جديد', 'تغيّر الإدارة التاريخ على الخادم، فيراه الأولياء على هواتفهم دون تحديث التطبيق.'],
      ['المصدر بجانب التاريخ', 'يبقى رقم القرار ويوم قراءته ظاهرين. وعندما يسأل أحد الأولياء «من قال هذا؟» يجد الجواب.'],
      ['تواريخ خاصة بالمؤسسة', 'تُضاف رحلة أو اجتماع أو غلق بسبب أشغال إلى الرزنامة الوطنية دون تغييرها.'],
      ['2027-2028 باسم شخص محدد', 'بلاغ هذه السنة مؤرخ في 5 أكتوبر، أي بعد الدخول المدرسي. يقبل البرنامج سنة بلا تواريخ، ويذكّر شخصاً محدداً بإدخالها.'],
    ],
    code: 'هل يقع اليوم داخل عطلة؟', codeP: 'تقرأ هذه الدالة ملف JSON. ويبقى يوم الخروج ويوم العودة يومي دراسة.',
    sym: 'تبني Symloop، من الجزائر العاصمة وسطيف، برامج التسيير المدرسي ومنصات الدروس وتطبيقات iOS و Android. توافقون على نطاق عمل مكتوب قبل البدء، وتشاهدون عرضاً كل أسبوعين، وتكون الشيفرة والحسابات باسمكم.', cta: 'لنتحدث عن مشروعكم',
    method: 'المنهج', methodP: [['العطل والاختبارات والعطلة السنوية للموظفين مأخوذة من ', ['بلاغ 5 أكتوبر 2026', NOTICE], '، وهو صورة مختومة قرأناها بالعربية، تطبيقاً للقرار رقم 41 المؤرخ في 28 سبتمبر 2026. وأيام الأسبوع المكتوبة فيه توافق التواريخ.'], ['تواريخ الدخول مأخوذة من ', ['صفحة الرزنامة على موقع الوزارة', CALENDAR], '، وقد قارناها بالبلاغ سطراً سطراً. الفرق الوحيد هو فرق 3 جانفي و4 أفريل الموضح أعلاه.'], 'الترجمة إلى الفرنسية والإنجليزية من عملنا.'],
    limits: 'الحدود', limitsP: ['هذه صفحة خاصة وليست رسمية. قد تغيّر الوزارة تاريخاً، وموقعها هو المرجع.', 'لم نقرأ نص القرار رقم 41 نفسه، بل البلاغ الذي يطبقه.', 'قد تتبع المدارس الأجنبية أو التابعة لوزارة أخرى رزنامة مختلفة.'],
    fix: 'الإبلاغ عن تاريخ', fixP: 'هل تغيّر تاريخ؟ اكتبوا إلينا مع رابط البلاغ.', faqT: 'أسئلة متكررة',
    faq: [
      ['متى تعود الدراسة في جانفي 2027 في الجزائر؟', 'صباح الأحد 3 جانفي 2027، بعد عطلة الشتاء التي بدأت مساء الخميس 17 ديسمبر 2026.'],
      ['متى عطلة الربيع 2027؟', 'من مساء الخميس 18 مارس 2027 إلى صباح الأحد 4 أفريل 2027، أي 16 يوم راحة كاملاً.'],
      ['متى تبدأ العطلة الصيفية 2027؟', 'لا يذكر البلاغ تاريخاً واحداً للتلاميذ: تأتي العطلة بعد اختبارات الفصل الثالث التي تنتهي يوم 27 ماي، ثم الامتحانات الاستدراكية وتصحيحها. أما عطلة الأساتذة فتبدأ مساء الخميس 8 جويلية.'],
      ['هل للمدارس الخاصة العطل نفسها؟', 'نعم، تدعو الوزارة كل المؤسسات، العمومية والخاصة، إلى التقيد بهذه الرزنامة.'],
      ['هل تختلف العطل من ولاية إلى أخرى؟', 'لا بالنسبة إلى التلاميذ: يذكر البلاغ تاريخاً واحداً لكل عطلة. العطلة السنوية للموظفين الإداريين وحدها تختلف حسب المنطقة.'],
      ['متى بكالوريا 2027؟', 'إلى غاية 30 ديسمبر 2026 لم نجد أي تاريخ رسمي. انتبهوا إلى مواقع العد التنازلي، فهي لا تذكر كلها اليوم نفسه.'],
      ['هل يقع عيد الفطر أثناء العطلة؟', 'لا. يُنتظر يوم 9 أو 10 مارس 2027، بعد اختبارات الفصل الثاني مباشرة وقبل عطلة الربيع.'],
      ['كيف أضيف هذه التواريخ إلى هاتفي؟', 'حمّلوا ملف ICS وافتحوه بتطبيق التقويم. وفي تقويم Google، استوردوه من حاسوب عبر الإعدادات، «الاستيراد والتصدير».'],
    ],
    related: [['العطل الرسمية 2027', FERIES], ['برامج التسيير المدرسي في الجزائر', SCHOOLS], ['الجامعات والمدارس العليا', UNIV], ['إنشاء منصة لدروس الدعم (دليل)', TUTOR], ['برنامج تسيير الروضة (دليل)', CRECHE], ['البرامج والتطبيقات: ما تبنيه Symloop', '/services/software-engineering/'], ['كل قوائمنا الموثقة', '/tech-algerie/']], home: 'الرئيسية',
  },
};

// What a day is for pupils: [headline, notes]
const read = (day, t) => {
  if (day < FIRST) return [t.s.before, [t.n.before]];
  if (day > LAST) return [t.s.end, [t.n.end]];
  const now = inBreak(day); const h = holiday(day); const notes = []; let head;
  if (now) { head = t.s.brk(now); notes.push(t.n.back(now)); }
  else if (h) { head = h.hijri ? t.s.maybe : t.s.hol; notes.push(h.hijri ? t.n.maybe(h) : t.n.hol(h)); }
  else if (isRest(day)) head = t.s.rest;
  else { head = t.s.yes; TESTS.filter((x) => x.days.includes(day)).forEach((x) => notes.push(t.n.test(x))); }
  const next = BREAKS.find((b) => b.leave_evening >= day);
  if (next && next.leave_evening === day) notes.push(t.n.eve(next));
  else if (next) { const c = both(day, next.leave_evening); notes.push(t.n.next(next, gap(day, next.leave_evening), t.n.cd(c), !off(day, false))); }
  else notes.push(t.n.summer);
  return [head, notes];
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
const CSS = `.vs-f{min-height:50px;padding:0 14px;font-size:17px;color:#fff;background:#0f0f0f;border:1px solid rgba(255,255,255,.4);border-radius:6px;width:100%;max-width:320px;color-scheme:dark}.vs-f:focus-visible,.vs-b:focus-visible{outline:2px solid #E9CD86;outline-offset:2px}.vs-b{min-height:46px;padding:0 16px;font-size:16px;color:#fff;background:none;border:1px solid rgba(255,255,255,.4);border-radius:6px;cursor:pointer}.vs-b[aria-pressed=true]{border-color:#E9CD86;color:#E9CD86}`;
const TRY = ['2027-01-03', '2027-03-07', '2027-03-18', '2027-04-04', '2027-05-10'];
const A = { color: '#fff', textDecoration: 'underline', textDecorationColor: 'rgba(255,255,255,.4)', textUnderlineOffset: 3 };

function Table({ id, cols, rows, widths = [] }) {
  return (
    <table id={id} style={{ width: '100%', borderCollapse: 'collapse' }}><thead><tr>{cols.map((c, i) => (<th key={c} scope="col" style={{ ...S.th, width: widths[i] }}>{c}</th>))}</tr></thead>
      <tbody>{rows.map((r) => (<tr key={r.key}>{r.cells.map((c, i) => (i ? <td key={i} colSpan={r.span && i === 1 ? 2 : undefined} style={S.td}>{c}</td> : <th key={i} scope="row" style={{ ...S.td, textAlign: 'start', fontWeight: 500, color: '#fff' }}>{c}</th>))}</tr>))}</tbody></table>
  );
}

export default function Page({ locale }) {
  const L = ['fr', 'en', 'ar'].includes(locale) ? locale : 'fr';
  const t = T[L]; const rtl = L === 'ar'; const nm = (x) => x[`name_${L}`];
  const [day, setDay] = useState('2027-01-03');
  const ok = /^\d{4}-\d\d-\d\d$/.test(day) && day >= FIRST && day <= MAX;
  const [head, notes] = ok ? read(day, t) : [null, []];
  const base = `https://symloop.com${L === 'en' ? '' : `/${L}`}/${SLUG}/`;
  const flat = (x) => (typeof x === 'string' ? x : x.map((y) => (typeof y === 'string' ? y : y[1].startsWith('/') ? <Link key={y[1]} href={y[1]} style={A}>{y[0]}</Link> : <a key={y[1]} href={y[1]} rel="noopener" target="_blank" style={A}>{y[0]}</a>)));
  const days = (d) => { const run = d.length === 1 + gap(d[0], d[d.length - 1]); const m = (s) => dm(s, L); const e = d[d.length - 1];
    if (run) return L === 'fr' ? `Du ${at(d[0]).getUTCDate()} au ${m(e)}` : L === 'en' ? `${at(d[0]).getUTCDate()} to ${m(e)}` : `من ${at(d[0]).getUTCDate()} إلى ${m(e)}`;
    const n = d.map((s) => at(s).getUTCDate()); const M = MONTHS[L][at(e).getUTCMonth()];
    return L === 'ar' ? `${n.join('، ')} ${M}` : `${n.slice(0, -1).join(', ')} ${L === 'fr' ? 'et' : 'and'} ${n[n.length - 1]} ${M}`; };
  const cd = ([a, b]) => (a === b ? String(a) : `${a} ${{ fr: 'ou', en: 'or', ar: 'أو' }[L]} ${b}`);
  const structuredData = [
    { '@context': 'https://schema.org', '@type': 'Dataset', name: t.title, description: t.seoDescription, url: base, inLanguage: ['fr', 'en', 'ar'], dateModified: VERIFIED_ON, temporalCoverage: '2026-09-06/2027-07-22', isAccessibleForFree: true, spatialCoverage: { '@type': 'Country', name: 'Algeria' }, creator: { '@type': 'Organization', name: 'Symloop', url: 'https://symloop.com/' }, isBasedOn: [NOTICE, CALENDAR], distribution: FILES.map(([name, f, type]) => ({ '@type': 'DataDownload', name, encodingFormat: type, contentUrl: `https://symloop.com${f}` })) },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: t.faq.map(([a, b]) => ({ '@type': 'Question', name: a, acceptedAnswer: { '@type': 'Answer', text: b } })) },
  ];
  const dl = (list) => (<dl style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,360px),1fr))', gap: '22px 40px', margin: '22px 0 0' }}>{list.map(([a, b]) => (<div key={a}><dt style={{ fontSize: 17, fontWeight: 500, margin: '0 0 5px' }}>{a}</dt><dd style={{ margin: 0, fontSize: 15.5, lineHeight: 1.65, color: 'rgba(255,255,255,.78)' }}>{flat(b)}</dd></div>))}</dl>);
  return (
    <>
      <SEO title={t.seoTitle} description={t.seoDescription} keywords={t.keywords} type="article" structuredData={structuredData} localBusiness={false} breadcrumbs={[{ name: t.home, url: 'https://symloop.com/' }, { name: t.title, url: base }]} />
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <main dir={rtl ? 'rtl' : 'ltr'} style={S.main}>
        <article style={S.wrap}>
          <h1 style={S.h1}>{t.title}</h1>
          <p style={S.lead}>{t.lead}</p>
          <div style={S.meta}><span>{t.verified} <time dateTime={VERIFIED_ON}>{fmt(VERIFIED_ON, L)}</time></span><span>{t.by}</span></div>

          <section id="dates"><h2 style={{ ...S.h2, marginTop: 40 }}>{t.hTable}</h2>
            <Table id="vacances" cols={t.cols} widths={['32%', '34%', '34%']} rows={[...BREAKS.map((b) => ({ key: b.id, cells: [<>{nm(b)}<div style={{ ...S.small, fontWeight: 400 }}>{t.days(b.full_days_off)}</div></>, cap(full(b.leave_evening, L)), cap(full(b.return_morning, L))] })), { key: 'ete', span: true, cells: [{ fr: 'Vacances d’été', en: 'Summer break', ar: 'العطلة الصيفية' }[L], t.summerDate] }]} />
            <p style={{ ...S.p, marginTop: 18 }}>{t.pTable}</p></section>

          <div style={{ margin: '30px 0 0' }}>
            <strong style={{ fontWeight: 500, fontSize: 17 }}>{t.download}</strong>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, margin: '12px 0 10px' }}>{FILES.map(([name, f]) => (<a key={f} href={f} download style={S.btn}>{name}</a>))}</div>
            <p style={{ ...S.small, fontSize: 14.5, maxWidth: 720 }}>{t.free}</p>
          </div>

          <section id="ecole-ce-jour"><h2 style={S.h2}>{t.hTool}</h2><p style={S.p}>{t.pTool}</p>
            <label htmlFor="vs-d" style={{ display: 'block', fontSize: 16, margin: '20px 0 0' }}><span style={{ display: 'block', margin: '0 0 8px' }}>{t.date}</span><input id="vs-d" className="vs-f" type="date" min={FIRST} max={MAX} value={day} onChange={(e) => setDay(e.target.value)} /></label>
            <div role="group" aria-label={t.tries} style={{ display: 'flex', flexWrap: 'wrap', gap: 10, margin: '14px 0 0' }}>{TRY.map((x) => (<button key={x} type="button" className="vs-b" aria-pressed={x === day} onClick={() => setDay(x)}>{dm(x, L)}</button>))}</div>
            <div role="status" style={{ minHeight: 170, margin: '22px 0 0' }}>{ok ? (<><div style={{ fontSize: 16, color: 'rgba(255,255,255,.7)' }}>{cap(full(day, L))}</div><div style={{ fontSize: 'clamp(26px,4vw,34px)', fontWeight: 300, color: GOLD, lineHeight: 1.3, margin: '2px 0 8px' }}>{head}</div>{notes.map((x) => (<p key={x} style={{ ...S.p, margin: '0 0 6px' }}>{x}</p>))}</>) : <p style={S.p}>{t.bad}</p>}</div></section>

          <section id="compositions"><h2 style={S.h2}>{t.hTests}</h2><Table id="tests" cols={t.tCols} widths={['22%', '34%', '44%']} rows={TESTS.map((x) => ({ key: x.id, cells: [t.term(x.term), days(x.days), x[`levels_${L}`]] }))} /><p style={{ ...S.p, marginTop: 18 }}>{t.pTests}</p></section>

          <section id="jours-de-classe"><h2 style={S.h2}>{t.hPer}</h2><p style={S.p}>{t.pPer}</p><Table id="periodes" cols={t.perCols} widths={['60%', '40%']} rows={[...PERIODS.map(([a, b, c]) => ({ key: a, cells: [t.per(a, b), cd(c)] })), { key: 'total', cells: [t.total, cd(TOTAL)] }]} /></section>

          <section id="autres-dates"><h2 style={S.h2}>{t.hWhy}</h2>{dl(t.why)}</section>
          <section id="pas-encore-fixe"><h2 style={S.h2}>{t.hOpen}</h2>{dl(t.open)}</section>

          <section id="personnel"><h2 style={S.h2}>{t.hStaff}</h2>
            <Table id="rentree" cols={t.stCols} widths={['50%', '50%']} rows={START.map((x) => ({ key: x.id, cells: [nm(x), cap(wdm(x.date, L))] }))} /><div style={{ height: 26 }} />
            <Table id="conges" cols={t.leaveCols} widths={['50%', '50%']} rows={STAFF.map((x) => ({ key: x.id, cells: [nm(x), cap(full(x.from_evening, L))] }))} /></section>

          <section id="logiciel-ou-application"><h2 style={S.h2}>{t.hDev}</h2><p style={S.p}>{t.pDev}</p>{dl(t.dev)}
            <h3 style={{ fontSize: 19, fontWeight: 500, margin: '32px 0 8px' }}>{t.code}</h3><p style={S.p}>{t.codeP}</p>
            <pre dir="ltr" tabIndex={0} style={{ margin: '14px 0 30px', padding: 18, background: '#0f0f0f', border: '1px solid rgba(255,255,255,.16)', borderRadius: 6, overflowX: 'auto', fontSize: 14, lineHeight: 1.7, textAlign: 'left' }}><code>{SNIPPET}</code></pre>
            <p style={S.p}>{t.sym}</p><p style={{ margin: '20px 0 0' }}><Link href="/contact/" style={{ ...S.btn, background: GOLD, color: '#000' }}>{t.cta}</Link></p></section>

          <section><h2 style={S.h2}>{t.faqT}</h2>{t.faq.map(([a, b]) => (<div key={a} style={{ borderTop: '1px solid rgba(255,255,255,.12)', padding: '18px 0' }}><h3 style={{ fontSize: 18, fontWeight: 500, margin: '0 0 8px' }}>{a}</h3><p style={{ ...S.p, margin: 0 }}>{b}</p></div>))}</section>

          <section><h2 style={S.h2}>{t.method}</h2>{t.methodP.map((x, i) => (<p key={i} style={S.p}>{flat(x)}</p>))}</section>
          <section><h2 style={S.h2}>{t.limits}</h2>{t.limitsP.map((x) => (<p key={x} style={S.p}>{x}</p>))}</section>
          <section><h2 style={S.h2}>{t.fix}</h2><p style={S.p}>{t.fixP} <a href="mailto:contact@symloop.com" style={A}><bdi dir="ltr">contact@symloop.com</bdi></a></p></section>

          <p style={{ ...S.p, marginTop: 44, maxWidth: 'none' }}>{t.related.map(([x, href], i) => (<span key={href}>{i ? ' · ' : ''}<Link href={href} style={A}>{x}</Link></span>))}</p>
        </article>
      </main>
    </>
  );
}

export async function getStaticProps({ locale }) {
  return { props: { locale: locale || 'fr', ...(await serverSideTranslations(locale || 'fr', ['common'])) } };
}
