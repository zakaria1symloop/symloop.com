import { coverArt, heure, poids, reserve, etiquettes, antenne, heureControls, poidsControls, reserveControls, etiquettesControls, antenneControls, STRINGS as SS } from './custom/poterie.mjs';
import { HOUR, PIECES, HOLES, CROWD, PER, DAYS, WHO, LB, listHeure, listPoids, listReserve, listEtiquettes, listAntenne } from './custom/poterie-strings.mjs';
export const slug = 'creer-une-application-radio-algerie-2027-web-radio-podcast-direct-reecoute-grille';
// every number of a caption comes from the functions that draw the figure
const N = '\u00a0'; const nb = (s) => s.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`).replace(/(\d) (\d{3})(?!\d)/g, `$1${N}$2`);
const T = {
  fr: {
    heure: nb(`Figure 1 · Une heure de ${HOUR} minutes en ${PIECES.length} parties. Heure d’arrivée, puis parties manquées en entier / minutes en direct / parties dans la jarre · ${listHeure('fr')}. Exemple construit.`),
    poids: nb(`Figure 2 · Débit en kbit/s, puis Mo par heure / heures dans 1 000 Mo / Mo pour ${PER} minutes sur ${DAYS} jours / Mbit/s pour ${CROWD} personnes · ${listPoids('fr')}. Calcul réel, son seul ; l’écoute est un exemple construit.`),
    reserve: nb(`Figure 3 · Un trajet, ${HOLES.length} trous de ${HOLES.join(', ')} secondes. Secondes en réserve, puis trous entendus / secondes de silence · ${listReserve('fr')}. Exemple construit.`),
    etiquettes: nb(`Figure 4 · ${LB.length} étiquettes, ${WHO.length} recherches. Étiquettes ajoutées dans l’ordre, puis recherches qui aboutissent · ${listEtiquettes('fr')}. Exemple construit.`),
    antenne: nb(`Figure 5 · Six incidents d’antenne et le signe de chacun · ${listAntenne('fr')}. Exemple construit.`),
  },
  en: {
    heure: `Figure 1 · An hour of ${HOUR} minutes in ${PIECES.length} pieces. Time of arrival, then pieces missed entirely / minutes live / pieces in the jar · ${listHeure('en')}. Constructed example.`,
    poids: `Figure 2 · Rate in kbit/s, then MB per hour / hours in 1,000 MB / MB for ${PER} minutes on ${DAYS} days / Mbit/s for ${CROWD} people · ${listPoids('en')}. Real arithmetic, sound alone; the listening is a constructed example.`,
    reserve: `Figure 3 · One journey, ${HOLES.length} holes of ${HOLES.join(', ')} seconds. Seconds in reserve, then holes heard / seconds of silence · ${listReserve('en')}. Constructed example.`,
    etiquettes: `Figure 4 · ${LB.length} labels, ${WHO.length} searches. Labels added in order, then searches that succeed · ${listEtiquettes('en')}. Constructed example.`,
    antenne: `Figure 5 · Six incidents on the air and the sign of each · ${listAntenne('en')}. Constructed example.`,
  },
  ar: {
    heure: `الشكل 1 · ساعة من ${HOUR} دقيقة في ست فقرات. ساعة الوصول، ثم الفقرات الفائتة كلها / دقائق البث المباشر / الفقرات في الجرّة · ${listHeure('ar')}. مثال مركّب.`,
    poids: `الشكل 2 · المعدل بالكيلوبت في الثانية، ثم ميغابايت في الساعة / ساعات في 1000 ميغابايت / ميغابايت لاستماع ${PER} دقيقة في ${DAYS} يوماً / ميغابت في الثانية عند ${CROWD} شخص · ${listPoids('ar')}. حساب حقيقي للصوت وحده، والاستماع مثال مركّب.`,
    reserve: `الشكل 3 · رحلة واحدة وثمانية انقطاعات، بالثواني: ${HOLES.join('، ')}. ثواني الاحتياطي، ثم الانقطاعات المسموعة / ثواني الصمت · ${listReserve('ar')}. مثال مركّب.`,
    etiquettes: `الشكل 4 · ست بطاقات وست عمليات بحث. البطاقات المضافة بالترتيب، ثم عمليات البحث الناجحة · ${listEtiquettes('ar')}. مثال مركّب.`,
    antenne: `الشكل 5 · ستة حوادث في البث، وعلامة كل منها · ${listAntenne('ar')}. مثال مركّب.`,
  },
};
const DRAW = { heure: [heure, heureControls], poids: [poids, poidsControls], reserve: [reserve, reserveControls], etiquettes: [etiquettes, etiquettesControls], antenne: [antenne, antenneControls] };
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: Object.fromEntries(Object.entries(DRAW).map(([k, [svg, controls]]) => [k, { svg: svg(e[k], rtl), caption: t[k], alt: e[k].alt, controls: controls(locale) }])),
  };
}
