import { coverArt, depart, vagues, chemins, plafond, tri, departControls, vaguesControls, cheminsControls, plafondControls, triControls, STRINGS as SS } from './custom/dominos-cafe.mjs';
import { listDepart, listVagues, listChemins, listPlafond, listTri } from './custom/dominos-cafe-strings.mjs';
export const slug = 'application-de-parrainage-algerie-2027-programme-parrainage-client-code-lien-recompense';
// every number of a caption comes from the functions that draw the figure
const N = '\u00a0'; const nb = (s) => s.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`);
const T = {
  fr: {
    depart: nb(`Figure 1 · 412 inscriptions, quatre moments. Récompenses données/dont sans commande livrée/jours d’attente · ${listDepart('fr')}. Exemple construit.`),
    vagues: nb(`Figure 2 · Invitations envoyées par client : clients après cinq vagues/personnes amenées par la cinquième · ${listVagues('fr')}. Calcul réel, règles construites.`),
    chemins: nb(`Figure 3 · Cinq moyens de garder le nom du parrain. Noms gardés sur 100 personnes invitées · ${listChemins('fr')}. Exemple construit.`),
    plafond: nb(`Figure 4 · Plafond par parrain et par mois : récompenses données/parrains arrêtés sur 61 · ${listPlafond('fr')}. Exemple construit.`),
    tri: nb(`Figure 5 · Quatre règles. Faux comptes arrêtés sur 41/vrais clients refusés sur 97/cas à lire · ${listTri('fr')}. Exemple construit.`),
  },
  en: {
    depart: `Figure 1 · 412 registrations, four moments. Rewards given/of which without a delivered order/days of waiting · ${listDepart('en')}. Constructed example.`,
    vagues: `Figure 2 · Invitations sent per customer: customers after five waves/people brought by the fifth · ${listVagues('en')}. Real arithmetic, constructed rules.`,
    chemins: `Figure 3 · Five ways of keeping the referrer’s name. Names kept out of 100 people invited · ${listChemins('en')}. Constructed example.`,
    plafond: `Figure 4 · Cap per referrer and per month: rewards given/referrers stopped out of 61 · ${listPlafond('en')}. Constructed example.`,
    tri: `Figure 5 · Four rules. False accounts stopped out of 41/real customers refused out of 97/cases to read · ${listTri('en')}. Constructed example.`,
  },
  ar: {
    depart: `الشكل 1 · 412 تسجيلاً، وأربع لحظات. المكافآت الممنوحة/منها دون طلب مُسلَّم/أيام الانتظار · ${listDepart('ar')}. مثال مركّب.`,
    vagues: `الشكل 2 · الدعوات المرسلة من كل زبون: الزبائن بعد خمس موجات/من جلبتهم الموجة الخامسة · ${listVagues('ar')}. الحساب حقيقي، والقواعد في مثال مركّب.`,
    chemins: `الشكل 3 · خمس طرق لحفظ اسم الداعي. الأسماء المحفوظة من 100 شخص مدعو · ${listChemins('ar')}. مثال مركّب.`,
    plafond: `الشكل 4 · السقف لكل داعٍ في الشهر: المكافآت الممنوحة/من أوقفهم السقف من 61 داعياً · ${listPlafond('ar')}. مثال مركّب.`,
    tri: `الشكل 5 · أربع قواعد. الحسابات الوهمية الموقوفة من 41/الزبائن الحقيقيون المرفوضون من 97/الحالات المطلوب قراءتها · ${listTri('ar')}. مثال مركّب.`,
  },
};
const DRAW = { depart: [depart, departControls], vagues: [vagues, vaguesControls], chemins: [chemins, cheminsControls], plafond: [plafond, plafondControls], tri: [tri, triControls] };
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: Object.fromEntries(Object.entries(DRAW).map(([k, [svg, controls]]) => [k, { svg: svg(e[k], rtl), caption: t[k], alt: e[k].alt, controls: controls(locale) }])),
  };
}
