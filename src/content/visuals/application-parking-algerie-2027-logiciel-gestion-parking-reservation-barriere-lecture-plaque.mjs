import { coverArt, compteur, lecture, abonnes, sortie, incident, compteurControls, lectureControls, abonnesControls, sortieControls, incidentControls, STRINGS as SS } from './custom/cailloux.mjs';
import { SPACES, NOW, COME, RUSH, AR, clock, listCompteur, listLecture, listAbonnes, listSortie, listIncident } from './custom/cailloux-strings.mjs';
export const slug = 'application-parking-algerie-2027-logiciel-gestion-parking-reservation-barriere-lecture-plaque';
// every number of a caption comes from the functions that draw the figure
const N = '\u00a0'; const nb = (s) => s.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`).replace(/(\d) h(?![\wé’])/g, `$1${N}h`).replace(/h (\d\d)(?!\d)/g, `h${N}$1`);
const T = {
  fr: {
    compteur: nb(`Figure 1 · ${SPACES} places à ${clock('fr', NOW)}. Événements pris en charge dans l’ordre, puis véhicules affichés / écart · ${listCompteur('fr')}. Exemple construit.`),
    lecture: nb(`Figure 2 · Dix arrivées difficiles, cinq méthodes. Arrivées qui passent sans aide sur ${AR.length} · ${listLecture('fr')}. Exemple construit.`),
    abonnes: nb(`Figure 3 · Abonnements pour ${SPACES} places, puis heure la plus chargée / véhicules / places restantes / véhicules refusés · ${listAbonnes('fr')}. Exemple construit.`),
    sortie: nb(`Figure 4 · ${COME.length} véhicules en ${RUSH.length} minutes, une voie. Secondes par véhicule, puis file la plus longue / dernier dehors / attente du trentième, en minutes et secondes · ${listSortie('fr')}. Exemple construit.`),
    incident: nb(`Figure 5 · Six incidents à la sortie, et le signe de chacun · ${listIncident('fr')}. Exemple construit.`),
  },
  en: {
    compteur: `Figure 1 · ${SPACES} spaces at ${clock('en', NOW)}. Events handled in order, then vehicles shown / gap · ${listCompteur('en')}. Constructed example.`,
    lecture: `Figure 2 · Ten difficult arrivals, five methods. Arrivals that pass without help out of ${AR.length} · ${listLecture('en')}. Constructed example.`,
    abonnes: `Figure 3 · Subscriptions for ${SPACES} spaces, then busiest hour / vehicles / spaces left / vehicles turned away · ${listAbonnes('en')}. Constructed example.`,
    sortie: `Figure 4 · ${COME.length} vehicles in ${RUSH.length} minutes, one lane. Seconds per vehicle, then longest queue / last one out / wait of the thirtieth, in minutes and seconds · ${listSortie('en')}. Constructed example.`,
    incident: `Figure 5 · Six incidents at the exit, and the sign of each · ${listIncident('en')}. Constructed example.`,
  },
  ar: {
    compteur: `الشكل 1 · مئة مكان على الساعة ${clock('ar', NOW)}. الأحداث المعالَجة بالترتيب، ثم المركبات الظاهرة / الفارق · ${listCompteur('ar')}. مثال مركّب.`,
    lecture: `الشكل 2 · عشر حالات وصول صعبة وخمس طرق. الحالات التي تمرّ بلا مساعدة من عشر · ${listLecture('ar')}. مثال مركّب.`,
    abonnes: `الشكل 3 · الاشتراكات لمئة مكان، ثم الساعة الأكثر ازدحاماً / المركبات / الأماكن الباقية / المركبات التي تعود أدراجها · ${listAbonnes('ar')}. مثال مركّب.`,
    sortie: `الشكل 4 · ${COME.length} مركبة خلال ${RUSH.length} دقيقة في مسلك واحد. الثواني لكل مركبة، ثم أطول طابور / خروج آخر مركبة / انتظار المركبة الثلاثين، بالدقائق والثواني · ${listSortie('ar')}. مثال مركّب.`,
    incident: `الشكل 5 · ستة حوادث عند المخرج، وعلامة كل منها · ${listIncident('ar')}. مثال مركّب.`,
  },
};
const DRAW = { compteur: [compteur, compteurControls], lecture: [lecture, lectureControls], abonnes: [abonnes, abonnesControls], sortie: [sortie, sortieControls], incident: [incident, incidentControls] };
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: Object.fromEntries(Object.entries(DRAW).map(([k, [svg, controls]]) => [k, { svg: svg(e[k], rtl), caption: t[k], alt: e[k].alt, controls: controls(locale) }])),
  };
}
