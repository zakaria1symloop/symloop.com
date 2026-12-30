import { coverArt, caisse, tiroirs, douane, bocal, echelle, cadran, caisseControls, tiroirsControls, douaneControls, bocalControls, echelleControls, cadranControls, STRINGS as SS } from './custom/monetiser.mjs';
export const slug = 'monetiser-une-application-mobile-algerie-2027-comment-une-app-gagne-de-l-argent-six-modeles';
const T = {
  fr: {
    caisse: 'Figure 1 · Choisissez un modèle : la caisse se déplace sur le moment, avec qui paie et quoi construire. Exemple construit.',
    tiroirs: 'Figure 2 · Cochez vos modèles : les tiroirs s’ouvrent, le total se recalcule. Décompte construit.',
    douane: 'Figure 3 · Cochez ce que vous vendez : chaque caisse prend la route de sa porte. Règle générale relue le 3 décembre 2026.',
    bocal: 'Figure 4 · Faites glisser les commandes en espèces : les jetons sortent du bocal. Exemple construit.',
    echelle: 'Figure 5 · Déplacez le mur payant : les nombres changent sur chaque barreau. Nombres construits.',
    cadran: 'Figure 6 · Choisissez un événement : le cadenas, l’écran et le serveur répondent. Scènes construites.',
  },
  en: {
    caisse: 'Figure 1 · Choose a model: the till moves to the moment, with who pays and what to build. Constructed example.',
    tiroirs: 'Figure 2 · Tick your models: the drawers open, the total is recomputed. Constructed count.',
    douane: 'Figure 3 · Tick what you sell: each crate takes the road to its gate. General rule read on 3 December 2026.',
    bocal: 'Figure 4 · Drag the orders settled in cash: tokens leave the jar. Constructed example.',
    echelle: 'Figure 5 · Move the paywall: the numbers change on every rung. Constructed numbers.',
    cadran: 'Figure 6 · Choose an event: the padlock, the screen and the server answer. Constructed scenes.',
  },
  ar: {
    caisse: 'الشكل 1 · اختر نموذجاً: ينتقل الصندوق إلى اللحظة، مع من يدفع وما يُبنى. مثال افتراضي.',
    tiroirs: 'الشكل 2 · اختر نماذجك: تُفتح الأدراج ويُعاد حساب المجموع. عدّ افتراضي.',
    douane: 'الشكل 3 · اختر ما تبيعه: كل صندوق يأخذ طريق بابه. القاعدة العامة، أُعيدت قراءتها يوم 3 ديسمبر 2026.',
    bocal: 'الشكل 4 · حرّك الطلبيات المدفوعة نقداً: تخرج القطع من البرطمان. مثال افتراضي.',
    echelle: 'الشكل 5 · حرّك جدار الدفع: تتغير الأرقام على كل درجة. أرقام افتراضية.',
    cadran: 'الشكل 6 · اختر حدثاً: يجيب القفل والشاشة والخادم. مشاهد افتراضية.',
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      caisse: { svg: caisse(e.caisse, rtl), caption: t.caisse, alt: e.caisse.alt, controls: caisseControls(locale) },
      tiroirs: { svg: tiroirs(e.tiroirs, rtl), caption: t.tiroirs, alt: e.tiroirs.alt, controls: tiroirsControls(locale) },
      douane: { svg: douane(e.douane, rtl), caption: t.douane, alt: e.douane.alt, controls: douaneControls(locale) },
      bocal: { svg: bocal(e.bocal, rtl), caption: t.bocal, alt: e.bocal.alt, controls: bocalControls(locale) },
      echelle: { svg: echelle(e.echelle, rtl), caption: t.echelle, alt: e.echelle.alt, controls: echelleControls(locale) },
      cadran: { svg: cadran(e.cadran, rtl), caption: t.cadran, alt: e.cadran.alt, controls: cadranControls(locale) },
    },
  };
}
