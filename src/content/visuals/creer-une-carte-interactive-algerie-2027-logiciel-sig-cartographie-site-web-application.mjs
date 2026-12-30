import { coverArt, decimales, piquets, quartiers, locaux, plate10, decimalesControls, piquetsControls, quartiersControls, locauxControls, plateControls, STRINGS as SS } from './custom/plan-relief.mjs';
import { span, dec, DE, KM, rounding, dist, ZO, NEAR, zoomed, CO_OPT, TOWNS, REPORTS, leader, SHOPS, holding, FL_OPT, flat, CITY, TRUE_HA } from './custom/plan-relief-strings.mjs';
export const slug = 'creer-une-carte-interactive-algerie-2027-logiciel-sig-cartographie-site-web-application';
// every number of a caption comes from the functions that draw the figure
const D = span(DE.min, DE.max); const Z = span(ZO.min, ZO.max).map(zoomed); const near = NEAR * 100;
const far = (l) => D.map((d) => dist(l, rounding(d).ns)).join(l === 'ar' ? '، ' : l === 'fr' ? ' ; ' : '; ');
const row = (f) => Z.map(f).join(' · ');
const lead = (k) => `${leader(k).d} (${leader(k).v})`;
const left = (s) => holding(s).length; const all = holding({ clients: 1, loin: 1, camion: 1, libre: 1 }); const total = Object.keys(SHOPS).length;
const ha = (l) => FL_OPT.map((k) => `${CITY[l][k]} ${dec(l, flat(k).ha)}`).join(l === 'ar' ? '، ' : l === 'fr' ? ' ; ' : '; ');
const T = {
  fr: {
    decimales: `Figure 1 · Un point du centre d’Alger. Plus grande erreur d’arrondi du nord au sud, de ${DE.min} à ${DE.max} décimales : ${far('fr')}. Une demi-unité de la dernière décimale, un degré de latitude valant environ ${KM} km ; d’est en ouest, on multiplie par le cosinus de la latitude. Deux chiffres gardés. Calcul.`,
    piquets: `Figure 2 · ${Z[0].n} points inventés. Règle : on prend les points dans l’ordre de la liste ; à moins de ${near} % de la largeur du cadre d’une marque déjà posée, un point la rejoint ; sinon, il pose la sienne. Points dans le cadre, du niveau 1 au niveau 5 : ${row((q) => q.n)}. Marques : ${row((q) => q.marks.length)}. Piquets cachés sans regroupement, avec la même distance : ${row((q) => q.hid)}. Exemple construit.`,
    quartiers: `Figure 3 · ${Object.keys(TOWNS).length} quartiers inventés, ${REPORTS} signalements en un mois. En tête : ${lead(CO_OPT[0])} pour le nombre, ${lead(CO_OPT[1])} pour 1 000 habitants, ${lead(CO_OPT[2])} par km². Quatre classes de même largeur, la hauteur du bois les répète. Exemple construit.`,
    locaux: `Figure 4 · ${total} locaux inventés. Clients : ${left({ clients: 1 })}. Clients et distance : ${left({ clients: 1, loin: 1 })}. Avec l’arrêt du camion : ${left({ clients: 1, loin: 1, camion: 1 })}. Avec les quatre conditions : ${all.length}, ${all.join(' et ')}. Exemple construit.`,
    plate: `Figure 5 · Un terrain carré de ${TRUE_HA} ha. Surface lue à la règle sur la carte plate du web, en hectares : ${ha('fr')}. Formule sphérique simple : surface vraie ÷ cos²(latitude). Calcul.`,
  },
  en: {
    decimales: `Figure 1 · One point in central Algiers. Largest rounding error north to south, with ${DE.min} to ${DE.max} decimals: ${far('en')}. Half a unit of the last decimal, one degree of latitude being about ${KM} km; east to west, multiply by the cosine of the latitude. Two figures kept. Computation.`,
    piquets: `Figure 2 · ${Z[0].n} invented points. Rule: points are taken in the order of the list; closer than ${near}% of the width of the frame to a mark already set, a point joins it; otherwise it sets its own. Points in the frame, from level 1 to level 5: ${row((q) => q.n)}. Marks: ${row((q) => q.marks.length)}. Pins hidden without grouping, with the same distance: ${row((q) => q.hid)}. Constructed example.`,
    quartiers: `Figure 3 · ${Object.keys(TOWNS).length} invented districts, ${REPORTS} reports in one month. In the lead: ${lead(CO_OPT[0])} for the number, ${lead(CO_OPT[1])} per 1,000 residents, ${lead(CO_OPT[2])} per km². Four classes of equal width, repeated by the height of the wood. Constructed example.`,
    locaux: `Figure 4 · ${total} invented premises. Customers: ${left({ clients: 1 })}. Customers and distance: ${left({ clients: 1, loin: 1 })}. With room for the lorry: ${left({ clients: 1, loin: 1, camion: 1 })}. With all four conditions: ${all.length}, ${all.join(' and ')}. Constructed example.`,
    plate: `Figure 5 · A square field of ${TRUE_HA} ha. Area read with a ruler on the flat web map, in hectares: ${ha('en')}. Simple spherical formula: true area ÷ cos²(latitude). Computation.`,
  },
  ar: {
    decimales: `الشكل 1 · نقطة في وسط الجزائر العاصمة. أكبر خطأ تقريب بين الشمال والجنوب، من ${DE.min} إلى ${DE.max} منازل عشرية: ${far('ar')}. نصف وحدة من آخر منزلة عشرية، ودرجة العرض الواحدة نحو ${KM} كم، وبين الشرق والغرب نضرب في جيب تمام خط العرض. احتفظنا برقمين. حساب.`,
    piquets: `الشكل 2 · ${Z[0].n} نقطة متخيَّلة. القاعدة: نأخذ النقاط بترتيب القائمة، فإن وقعت نقطة على أقل من ${near}% من عرض الإطار من علامة موضوعة انضمت إليها، وإلا وضعت علامتها. النقاط في الإطار من المستوى 1 إلى المستوى 5: ${row((q) => q.n)}. العلامات: ${row((q) => q.marks.length)}. الأوتاد المخفية بلا تجميع، بالمسافة نفسها: ${row((q) => q.hid)}. مثال مركّب.`,
    quartiers: `الشكل 3 · ${Object.keys(TOWNS).length} أحياء متخيَّلة، و${REPORTS} بلاغاً في شهر. في المقدمة: ${lead(CO_OPT[0])} حسب العدد، و${lead(CO_OPT[1])} لكل 1000 ساكن، و${lead(CO_OPT[2])} لكل كم². أربع فئات متساوية، ويكررها ارتفاع الخشب. مثال مركّب.`,
    locaux: `الشكل 4 · ${total} محلاً متخيَّلاً. شرط الزبائن: ${left({ clients: 1 })}. الزبائن والمسافة: ${left({ clients: 1, loin: 1 })}. ومعهما وقوف الشاحنة: ${left({ clients: 1, loin: 1, camion: 1 })}. ومع الشروط الأربعة: ${all.length}، وهما ${all.join(' و')}. مثال مركّب.`,
    plate: `الشكل 5 · أرض مربعة مساحتها ${TRUE_HA} هكتارات. المساحة المقروءة بالمسطرة على خريطة الويب المسطحة، بالهكتار: ${ha('ar')}. الصيغة الكروية البسيطة: المساحة الحقيقية مقسومة على مربع جيب تمام خط العرض. حساب.`,
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      decimales: { svg: decimales(e.decimales, rtl), caption: t.decimales, alt: e.decimales.alt, controls: decimalesControls(locale) },
      piquets: { svg: piquets(e.piquets, rtl), caption: t.piquets, alt: e.piquets.alt, controls: piquetsControls(locale) },
      quartiers: { svg: quartiers(e.quartiers, rtl), caption: t.quartiers, alt: e.quartiers.alt, controls: quartiersControls(locale) },
      locaux: { svg: locaux(e.locaux, rtl), caption: t.locaux, alt: e.locaux.alt, controls: locauxControls(locale) },
      plate: { svg: plate10(e.plate, rtl), caption: t.plate, alt: e.plate.alt, controls: plateControls(locale) },
    },
  };
}
