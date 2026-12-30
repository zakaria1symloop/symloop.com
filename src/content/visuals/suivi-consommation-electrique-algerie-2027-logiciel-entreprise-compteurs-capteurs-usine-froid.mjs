import { coverArt, nuit, peigne, grilles, veille, niveaux, nuitControls, peigneControls, grillesControls, veilleControls, niveauxControls, STRINGS as SS } from './custom/kesria.mjs';
import { span, nf, pc, KW, NU, OPEN_H, SHUT_H, YEAR, P_OPEN, nuit as nuitOf, DEP, DK, PE_DEF, named, GR_OPT, pas, DAY_E, VE_OPT, LET2, veille as veilleOf, NB, PCS, NI, FIX, PER, METER, TIE, niveau } from './custom/kesria-strings.mjs';
export const slug = 'suivi-consommation-electrique-algerie-2027-logiciel-entreprise-compteurs-capteurs-usine-froid';
// every number of a caption comes from the functions that draw the figure
const sep = (l) => (l === 'ar' ? '؛ ' : l === 'fr' ? ' ; ' : '; '); const col = (l) => (l === 'fr' ? ' :' : ':');
const sh = (l) => span(NU.min, NU.max).map((i) => `${nf(l, KW[i])} kW${col(l)} ${pc(l, nuitOf(i).pct)}`).join(sep(l));
const parts = (l) => DK.map((k) => DEP[k]).join(l === 'ar' ? '، ' : ', ');
const three = named({ froid: 1, air: 1, clim: 1 }); const five = named({ froid: 1, air: 1, clim: 1, fours: 1, lumiere: 1 }); const one = named(PE_DEF);
const G = (l) => GR_OPT.map((k) => `${nf(l, pas(k).n)} ${{ fr: 'par jour', en: 'a day', ar: 'في اليوم' }[l]}${col(l)} ${nf(l, pas(k).top)} kW`).join(sep(l));
const V = (l) => VE_OPT.map((k) => `${LET2[k]}${col(l)} ${nf(l, veilleOf(k).kwh)} kWh`).join(sep(l));
const E = (l) => span(NI.min, NI.max).map((i) => `${nf(l, PCS[i])}${col(l)} ${nf(l, niveau(i).exp)}`).join(sep(l));
const T = {
  fr: {
    nuit: `Figure 1 · L’eau représente l’électricité : largeur du jet = puissance, surface de l’eau = kWh, même échelle. Une année a ${nf('fr', YEAR)} heures, dont ${nf('fr', OPEN_H)} d’ouverture à ${P_OPEN} kW et ${nf('fr', SHUT_H)} de fermeture. Part consommée atelier fermé, selon ce qui reste allumé, ${sh('fr')}. Exemple construit.`,
    peigne: `Figure 2 · L’eau représente l’électricité d’un site : la largeur de chaque canal suit sa part. Six départs, en % : ${parts('fr')}. Un sous-compteur sur le plus gros nomme ${one} %, trois bien placés ${three} %, cinq ${five} %. Exemple construit.`,
    grilles: `Figure 3 · L’eau représente la puissance : la largeur du canal est en kW. Nombre de valeurs, puis plus haute moyenne vue, ${G('fr')}. Le total du jour reste ${nf('fr', DAY_E)} kWh. Deux heures dessinées sur vingt-quatre. Exemple construit.`,
    veille: `Figure 4 · L’eau représente la puissance : sa hauteur est en kW, de 20 h à 8 h, sur une base de ${NB} kW. Total de chaque nuit, ${V('fr')}. Une courbe pose une question, une personne va chercher la réponse. Exemple construit.`,
    niveaux: `Figure 5 · L’eau représente les kWh d’un mois. Attendu = ${nf('fr', FIX)} + ${nf('fr', PER)} × pièces faites. Mesuré : ${nf('fr', METER)} kWh, dans tous les cas. Attendu selon les pièces, ${E('fr')} kWh. Sous ${TIE} % d’écart, notre seuil pour cet exemple, on ne conclut pas. Exemple construit.`,
  },
  en: {
    nuit: `Figure 1 · The water stands for the electricity: width of the jet = power, surface of the water = kWh, same scale. A year has ${nf('en', YEAR)} hours, of which ${nf('en', OPEN_H)} open at ${P_OPEN} kW and ${nf('en', SHUT_H)} closed. Share used while closed, by power left on, ${sh('en')}. Constructed example.`,
    peigne: `Figure 2 · The water stands for the electricity of a site: the width of each channel follows its share. Six circuits, in %: ${parts('en')}. A sub-meter on the largest names ${one}%, three well placed ${three}%, five ${five}%. Constructed example.`,
    grilles: `Figure 3 · The water stands for power: the width of the channel is in kW. Number of values, then highest average seen, ${G('en')}. The total of the day stays ${nf('en', DAY_E)} kWh. Two hours drawn out of twenty-four. Constructed example.`,
    veille: `Figure 4 · The water stands for power: its height is in kW, from 20:00 to 8:00, on a base of ${NB} kW. Total of each night, ${V('en')}. A curve asks a question, a person goes to find the answer. Constructed example.`,
    niveaux: `Figure 5 · The water stands for the kWh of a month. Expected = ${nf('en', FIX)} + ${nf('en', PER)} × pieces made. Measured: ${nf('en', METER)} kWh in every case. Expected by pieces, ${E('en')} kWh. Under a gap of ${TIE}%, our threshold for this example, we do not conclude. Constructed example.`,
  },
  ar: {
    nuit: `الشكل 1 · الماء يمثل الكهرباء: عرض الدفق هو القدرة، ومساحة الماء هي kWh، بمقياس واحد. في السنة ${nf('ar', YEAR)} ساعة، منها ${nf('ar', OPEN_H)} ساعة عمل بقدرة ${P_OPEN} kW، و${nf('ar', SHUT_H)} ساعة إغلاق. الحصة المستهلكة وقت الإغلاق بحسب القدرة الباقية، ${sh('ar')}. مثال مركّب.`,
    peigne: `الشكل 2 · الماء يمثل كهرباء الموقع: عرض كل ساقية يتبع حصتها. ستة خطوط، بالمئة: ${parts('ar')}. عداد فرعي على أكبرها يسمّي ${one}%، وثلاثة في مكانها الصحيح ${three}%، وخمسة ${five}%. مثال مركّب.`,
    grilles: `الشكل 3 · الماء يمثل القدرة: عرض الساقية بـ kW. عدد القيم ثم أعلى متوسط نراه، ${G('ar')}. مجموع اليوم يبقى ${nf('ar', DAY_E)} kWh. الرسم ساعتان من أربع وعشرين. مثال مركّب.`,
    veille: `الشكل 4 · الماء يمثل القدرة: ارتفاعه بـ kW، من 20:00 إلى 8:00، فوق قاعدة قدرها ${NB} kW. مجموع كل ليلة، ${V('ar')}. المنحنى يطرح سؤالاً، والشخص يذهب ليجد الجواب. مثال مركّب.`,
    niveaux: `الشكل 5 · الماء يمثل kWh في شهر. المتوقع هو ${nf('ar', FIX)} زائد ${nf('ar', PER)} مضروبة في عدد القطع. والمقيس ${nf('ar', METER)} kWh في كل الحالات. المتوقع بحسب عدد القطع، ${E('ar')} kWh. إذا كان الفرق دون ${TIE}%، وهي عتبتنا في هذا المثال، فلا نستنتج شيئاً. مثال مركّب.`,
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      nuit: { svg: nuit(e.nuit, rtl), caption: t.nuit, alt: e.nuit.alt, controls: nuitControls(locale) },
      peigne: { svg: peigne(e.peigne, rtl), caption: t.peigne, alt: e.peigne.alt, controls: peigneControls(locale) },
      grilles: { svg: grilles(e.grilles, rtl), caption: t.grilles, alt: e.grilles.alt, controls: grillesControls(locale) },
      veille: { svg: veille(e.veille, rtl), caption: t.veille, alt: e.veille.alt, controls: veilleControls(locale) },
      niveaux: { svg: niveaux(e.niveaux, rtl), caption: t.niveaux, alt: e.niveaux.alt, controls: niveauxControls(locale) },
    },
  };
}
