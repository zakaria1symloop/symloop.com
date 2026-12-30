import { coverArt, fiche, proche, marge, heures, imprevu, ficheControls, procheControls, margeControls, heuresControls, imprevuControls, STRINGS as SS } from './custom/standard.mjs';
import { NOW, CARS, DAY, TOTAL, clock, listProche, listMarge, listFiche, listHeures, listImprevu } from './custom/standard-strings.mjs';
export const slug = 'logiciel-ambulance-algerie-2027-application-transport-sanitaire-regulation-equipages-trajets';
// every number of a caption comes from the functions that draw the figure
const N = '\u00a0'; const nb = (s) => s.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`).replace(/(\d) h (?=\d)/g, `$1${N}h${N}`);
const T = {
  fr: {
    fiche: nb(`Figure 1 · Six questions de la fiche, six surprises sur place. Questions posées dans l’ordre de la fiche, puis surprises évitées · ${listFiche('fr')}. Exemple construit.`),
    proche: nb(`Figure 2 · ${CARS.length} véhicules à ${clock('fr', NOW)}. Demande, puis véhicule le plus proche / premier qui convient / minutes de plus / nombre de véhicules qui conviennent · ${listProche('fr')}. Exemple construit.`),
    marge: nb(`Figure 3 · Un véhicule, de ${clock('fr', DAY[0])} à ${clock('fr', DAY[1])}, douze trajets demandés. Marge en minutes, puis trajets placés / en retard / minutes attendues · ${listMarge('fr')}. Exemple construit.`),
    heures: nb(`Figure 4 · Une mission de ${TOTAL} minutes, sept heures à noter · ${listHeures('fr')}. Exemple construit.`),
    imprevu: nb(`Figure 5 · Six imprévus, et le signe de chacun · ${listImprevu('fr')}. Exemple construit.`),
  },
  en: {
    fiche: `Figure 1 · Six questions of the sheet, six surprises on site. Questions asked in the order of the sheet, then surprises avoided · ${listFiche('en')}. Constructed example.`,
    proche: `Figure 2 · ${CARS.length} vehicles at ${clock('en', NOW)}. Request, then nearest vehicle / first one that suits / minutes more / number of vehicles that suit · ${listProche('en')}. Constructed example.`,
    marge: `Figure 3 · One vehicle, from ${clock('en', DAY[0])} to ${clock('en', DAY[1])}, twelve journeys asked for. Margin in minutes, then journeys placed / late / minutes waited · ${listMarge('en')}. Constructed example.`,
    heures: `Figure 4 · A mission of ${TOTAL} minutes, seven times to note · ${listHeures('en')}. Constructed example.`,
    imprevu: `Figure 5 · Six unexpected events, and the sign of each · ${listImprevu('en')}. Constructed example.`,
  },
  ar: {
    fiche: `الشكل 1 · ستة أسئلة في الاستمارة وست مفاجآت في الميدان. الأسئلة المطروحة بترتيب الاستمارة، ثم المفاجآت التي نتجنّبها · ${listFiche('ar')}. مثال مركّب.`,
    proche: `الشكل 2 · ست سيارات على الساعة ${clock('ar', NOW)}. الطلب، ثم السيارة الأقرب / أول سيارة مناسبة / الدقائق الإضافية / عدد السيارات المناسبة · ${listProche('ar')}. مثال مركّب.`,
    marge: `الشكل 3 · سيارة واحدة، من ${clock('ar', DAY[0])} إلى ${clock('ar', DAY[1])}، واثنتا عشرة رحلة مطلوبة. الهامش بالدقائق، ثم الرحلات الموضوعة / المتأخرة / دقائق الانتظار · ${listMarge('ar')}. مثال مركّب.`,
    heures: `الشكل 4 · مهمة من ${TOTAL} دقيقة، وسبعة أوقات تُسجَّل · ${listHeures('ar')}. مثال مركّب.`,
    imprevu: `الشكل 5 · ستة أمور غير متوقَّعة، وعلامة كل منها · ${listImprevu('ar')}. مثال مركّب.`,
  },
};
const DRAW = { fiche: [fiche, ficheControls], proche: [proche, procheControls], marge: [marge, margeControls], heures: [heures, heuresControls], imprevu: [imprevu, imprevuControls] };
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: Object.fromEntries(Object.entries(DRAW).map(([k, [svg, controls]]) => [k, { svg: svg(e[k], rtl), caption: t[k], alt: e[k].alt, controls: controls(locale) }])),
  };
}
