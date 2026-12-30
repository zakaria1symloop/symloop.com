// Algeria's legal public holidays in 2027. List: law 63-278 as amended (05-06, 18-12, 23-10), read in the Journal officiel.
// `date` of a hijri feast = Umm al-Qura calendar (University of Utrecht table); Algeria may celebrate one day later.
// Same rows as public/data/jours-feries-algerie-2027.* (checked by .tmp/fer150/check.mjs).
export const VERIFIED_ON = '2026-12-29';
export const HOLIDAYS = [
  { id: 'nouvel-an', date: '2027-01-01', days: 1, fr: 'Premier janvier (jour de l’An grégorien)', en: '1 January (New Year’s Day)', ar: 'أول جانفي (رأس السنة الميلادية)' },
  { id: 'yennayer', date: '2027-01-12', days: 1, fr: 'Amenzu n Yennayer (jour de l’An amazigh)', en: 'Amenzu n Yennayer (Amazigh New Year’s Day)', ar: 'أمنزو ن يناير (رأس السنة الأمازيغية)' },
  { id: 'aid-el-fitr', date: '2027-03-09', days: 3, hijri: [1, 'Chaoual', 'Shawwal', 'شوال', 1448], fr: 'Aïd El Fitr', en: 'Eid al-Fitr (Aïd El Fitr)', ar: 'عيد الفطر' },
  { id: 'travail', date: '2027-05-01', days: 1, fr: 'Premier mai (fête du Travail)', en: '1 May (Labour Day)', ar: 'أول ماي (عيد العمال)' },
  { id: 'aid-el-adha', date: '2027-05-16', days: 3, hijri: [10, 'Dhou El Hidja', 'Dhu al-Hijjah', 'ذو الحجة', 1448], fr: 'Aïd El Adha', en: 'Eid al-Adha (Aïd El Adha)', ar: 'عيد الأضحى' },
  { id: 'awal-moharram', date: '2027-06-06', days: 1, hijri: [1, 'Moharram', 'Muharram', 'محرم', 1449], fr: 'Awal Moharram (jour de l’An de l’Hégire)', en: 'Awal Muharram (Hijri New Year’s Day)', ar: 'أول محرم (رأس السنة الهجرية)' },
  { id: 'achoura', date: '2027-06-15', days: 1, hijri: [10, 'Moharram', 'Muharram', 'محرم', 1449], fr: 'Achoura', en: 'Ashura', ar: 'عاشوراء' },
  { id: 'independance', date: '2027-07-05', days: 1, fr: 'Cinq juillet (fête de l’Indépendance)', en: '5 July (Independence Day)', ar: 'الخامس جويلية (عيد الاستقلال)' },
  { id: 'mawlid', date: '2027-08-14', days: 1, hijri: [12, 'Rabie El Aouel', 'Rabi al-Awwal', 'ربيع الأول', 1449], fr: 'El Mawlid Ennabaoui Echarif', en: 'Mawlid (birthday of the Prophet)', ar: 'المولد النبوي الشريف' },
  { id: 'revolution', date: '2027-11-01', days: 1, fr: 'Premier novembre (fête de la Révolution)', en: '1 November (Revolution Day)', ar: 'أول نوفمبر (عيد الثورة)' },
];

// First day announced in Algeria, 2024 to 2026, next to the Umm al-Qura date. Every page was opened on 29 December 2026.
const RA = 'https://news.radioalgerie.dz/fr/node/';
export const HISTORY = [
  { id: 'aid-el-fitr', year: 2024, computed: '2024-04-10', announced: '2024-04-10', url: `${RA}43530` },
  { id: 'aid-el-adha', year: 2024, computed: '2024-06-16', announced: '2024-06-16', url: `${RA}46815` },
  { id: 'awal-moharram', year: 2024, computed: '2024-07-07', announced: '2024-07-07', url: `${RA}48275` },
  { id: 'achoura', year: 2024, computed: '2024-07-16', announced: '2024-07-16', url: `${RA}48275` },
  { id: 'mawlid', year: 2024, computed: '2024-09-15', announced: '2024-09-16', url: `${RA}51507` },
  { id: 'aid-el-fitr', year: 2025, computed: '2025-03-30', announced: '2025-03-31', url: `${RA}62254` },
  { id: 'aid-el-adha', year: 2025, computed: '2025-06-06', announced: '2025-06-06', url: `${RA}65690` },
  { id: 'awal-moharram', year: 2025, computed: '2025-06-26', announced: '2025-06-27', url: `${RA}66939` },
  { id: 'achoura', year: 2025, computed: '2025-07-05', announced: '2025-07-06', url: `${RA}66939` },
  { id: 'mawlid', year: 2025, computed: '2025-09-04', announced: '2025-09-05', url: `${RA}70088` },
  { id: 'aid-el-fitr', year: 2026, computed: '2026-03-20', announced: '2026-03-20', url: 'https://www.aps.dz/fr/algerie/societe/mmxv408r-vendredi-premier-jour-de-l-aid-el-fitr-en-algerie' },
  { id: 'aid-el-adha', year: 2026, computed: '2026-05-27', announced: '2026-05-27', url: 'https://www.aps.dz/fr/algerie/societe/mpjo2nai-les-journees-du-mercredi-jeudi-et-vendredi-prochains-chomees-et-payees' },
  { id: 'awal-moharram', year: 2026, computed: '2026-06-16', announced: '2026-06-16', url: 'https://algerie-eco.com/2026/06/15/algerie-le-mardi-16-juin-premier-jour-de-moharem-1448/' },
  { id: 'achoura', year: 2026, computed: '2026-06-25', announced: '2026-06-25', url: 'https://algerie-eco.com/2026/06/15/algerie-le-mardi-16-juin-premier-jour-de-moharem-1448/' },
  { id: 'mawlid', year: 2026, computed: '2026-08-25', announced: '2026-08-25', url: 'https://www.aps.dz/fr/algerie/societe/mt49hhf2-la-journee-du-mardi-chomee-et-payee' },
];
