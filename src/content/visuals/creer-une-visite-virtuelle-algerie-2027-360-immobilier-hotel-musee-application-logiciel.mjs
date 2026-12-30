import { coverArt, plan, sorte, verre, finesse, essais, planControls, sorteControls, verreControls, finesseControls, essaisControls, STRINGS as SS } from './custom/vitrail.mjs';
import { nf, NV, NQ, TRUEH, NICHE, ARM, FOV, SCREEN, NET, BPP, FIRST, PEOPLE, VISMIN, DAYH, words, dur, listPlan, listSorte, listVerre, listFinesse, listEssais } from './custom/vitrail-strings.mjs';
export const slug = 'creer-une-visite-virtuelle-algerie-2027-360-immobilier-hotel-musee-application-logiciel';
// every number of a caption comes from the functions that draw the figure
const N = '\u00a0'; const nb = (s) => s.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`);
const T = {
  fr: {
    plan: nb(`Figure 1 · Un morceau de verre = une vue, un point d’étain = un lien, « ? » = une vue prise que rien ne relie. ${NV} points au total. Prises / atteintes / hors d’atteinte, ${listPlan('fr')}. Exemple construit.`),
    sorte: nb(`Figure 2 · Carreau clair et coche = oui, carreau sombre et croix = non, ou « cela dépend ». Oui sur ${NQ}, ${listSorte('fr')}. Tableau construit, expliqué dans le texte.`),
    verre: nb(`Figure 3 · Même angle, deux hauteurs. Vraie hauteur ${TRUEH} cm, niche ${NICHE} cm, armoire ${ARM} cm. Hauteur écrite, puis largeur lue en cm, ${listVerre('fr')}. Exemple construit.`),
    finesse: nb(`Figure 4 · Fenêtre de ${FOV} degrés, écran de ${nf('fr', SCREEN)} pixels, ${BPP} bits par pixel, ${NET} Mbit/s. Largeur, puis pixels dans la fenêtre / pour 1 pixel d’écran / Mo / secondes, ${listFinesse('fr')}. Petite vue d’abord : ${nf('fr', FIRST.mb)} Mo, ${nf('fr', FIRST.s)} s. Exemple construit.`),
    essais: nb(`Figure 5 · ${PEOPLE} personnes, ${dur('fr', VISMIN)} par visite, journées de ${DAYH} h. Celles qui renoncent, puis visites / heures / journées, ${listEssais('fr')}. Hypothèse du lecteur, exemple construit.`),
  },
  en: {
    plan: `Figure 1 · A piece of glass = a view, a dot of solder = a link, “?” = a view taken that nothing links. ${NV} points in all. Taken / reached / out of reach, ${listPlan('en')}. Constructed example.`,
    sorte: `Figure 2 · Clear pane and tick = yes, dark pane and cross = no, or “it depends”. Yes out of ${NQ}, ${listSorte('en')}. Constructed table, explained in the text.`,
    verre: `Figure 3 · Same angle, two heights. True height ${TRUEH} cm, niche ${NICHE} cm, wardrobe ${ARM} cm. Height typed, then width read in cm, ${listVerre('en')}. Constructed example.`,
    finesse: `Figure 4 · Window of ${FOV} degrees, screen of ${nf('en', SCREEN)} pixels, ${BPP} bits per pixel, ${NET} Mbit/s. Width, then pixels in the window / for 1 screen pixel / MB / seconds, ${listFinesse('en')}. Small view first: ${nf('en', FIRST.mb)} MB, ${nf('en', FIRST.s)} s. Constructed example.`,
    essais: `Figure 5 · ${PEOPLE} people, ${dur('en', VISMIN)} per visit, days of ${DAYH} h. Those who give up, then visits / hours / days, ${listEssais('en')}. The reader’s assumption, constructed example.`,
  },
  ar: {
    plan: `الشكل 1 · قطعة الزجاج مشهد، ونقطة اللحام وصلة، وعلامة الاستفهام مشهد مصوّر لا يصله شيء. مجموع النقاط ${NV}. المصوّرة / ما نصل إليه / ما لا طريق إليه، ${listPlan('ar')}. مثال مركّب.`,
    sorte: `الشكل 2 · اللوح المضيء بعلامة صح يعني نعم، واللوح المعتم بعلامة خطأ يعني لا، أو «حسب الحالة». عدد نعم من ${NQ}، ${listSorte('ar')}. جدول مركّب ومشروح في النص.`,
    verre: `الشكل 3 · زاوية واحدة وارتفاعان. الارتفاع الحقيقي ${TRUEH} سم، والتجويف ${NICHE} سم، والخزانة ${ARM} سم. الارتفاع المكتوب، ثم العرض المقروء بالسنتيمتر، ${listVerre('ar')}. مثال مركّب.`,
    finesse: `الشكل 4 · نافذة من ${FOV} درجة، وشاشة من ${nf('ar', SCREEN)} بكسل، وبتّان لكل بكسل، و${NET} ميغابت في الثانية. العرض، ثم البكسلات في النافذة / لكل بكسل من الشاشة / الميغابايت / الثواني، ${listFinesse('ar')}. مشهد صغير أولاً: ${nf('ar', FIRST.mb)} ميغابايت، ${words.seAr(FIRST.s)}. مثال مركّب.`,
    essais: `الشكل 5 · ${PEOPLE} شخصاً، و${dur('ar', VISMIN)} لكل زيارة، وأيام من ${words.hAr(DAYH)}. من يتخلّون عن الزيارة، ثم الزيارات / الساعات / الأيام، ${listEssais('ar')}. افتراض القارئ، مثال مركّب.`,
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      plan: { svg: plan(e.plan, rtl), caption: t.plan, alt: e.plan.alt, controls: planControls(locale) },
      sorte: { svg: sorte(e.sorte, rtl), caption: t.sorte, alt: e.sorte.alt, controls: sorteControls(locale) },
      verre: { svg: verre(e.verre, rtl), caption: t.verre, alt: e.verre.alt, controls: verreControls(locale) },
      finesse: { svg: finesse(e.finesse, rtl), caption: t.finesse, alt: e.finesse.alt, controls: finesseControls(locale) },
      essais: { svg: essais(e.essais, rtl), caption: t.essais, alt: e.essais.alt, controls: essaisControls(locale) },
    },
  };
}
