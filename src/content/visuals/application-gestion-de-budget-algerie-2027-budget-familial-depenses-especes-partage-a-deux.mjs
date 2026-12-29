import { coverArt, libre, cash, deux, annee, partage, libreControls, cashControls, deuxControls, anneeControls, partageControls, STRINGS as SS } from './custom/cadre-de-ruche.mjs';
import { SOLDE, U, JOURS, RETRAIT, ACHATS, LIGNES, AN, ANTOTAL, MARGE, AMIS, NOTES, FACTURES, da, listLibre, listCash, listDeux, listAn, listPartage } from './custom/cadre-de-ruche-strings.mjs';
export const slug = 'application-gestion-de-budget-algerie-2027-budget-familial-depenses-especes-partage-a-deux';
// every number of a caption comes from the functions that draw the figure
const N = '\u00a0'; const nb = (s) => s.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`);
const T = {
  fr: {
    libre: nb(`Figure 1 · Un solde de ${da('fr', SOLDE * U)} le 12, un revenu attendu dans ${JOURS} jours. Libre · ${listLibre('fr')}. Exemple construit ; les montants ne sont pas des prix du marché.`),
    cash: nb(`Figure 2 · ${da('fr', RETRAIT * U)} retirés, ${ACHATS.length} achats en espèces. Selon l’application/en réalité/expliqué, en milliers de DA · ${listCash('fr')}. Exemple construit.`),
    deux: nb(`Figure 3 · ${LIGNES.length} dépenses écrites sur deux téléphones. Total compté/vrai total, en milliers de DA/questions posées · ${listDeux('fr')}. Exemple construit.`),
    annee: nb(`Figure 4 · ${AN.length} dépenses d’une fois par an, ${da('fr', ANTOTAL * U)} en tout, ${da('fr', MARGE * U)} disponibles par mois. Mois de préparation : mois en manque/trou maximal, en milliers de DA · ${listAn('fr')}. Exemple construit.`),
    partage: nb(`Figure 5 · ${AMIS.length} personnes, ${NOTES.length} achats, ${da('fr', FACTURES)} en tout. Remboursements et argent déplacé · ${listPartage('fr')}. Exemple construit, toutes les façons de se rembourser essayées.`),
  },
  en: {
    libre: `Figure 1 · A balance of ${da('en', SOLDE * U)} on the 12th, income expected in ${JOURS} days. Free · ${listLibre('en')}. Constructed example; the amounts are not market prices.`,
    cash: `Figure 2 · ${da('en', RETRAIT * U)} withdrawn, ${ACHATS.length} cash purchases. In the app/in reality/explained, in thousands of DA · ${listCash('en')}. Constructed example.`,
    deux: `Figure 3 · ${LIGNES.length} expenses written on two phones. Total counted/true total, in thousands of DA/questions asked · ${listDeux('en')}. Constructed example.`,
    annee: `Figure 4 · ${AN.length} once-a-year expenses, ${da('en', ANTOTAL * U)} in all, ${da('en', MARGE * U)} available a month. Months of preparation: months short/largest gap, in thousands of DA · ${listAn('en')}. Constructed example.`,
    partage: `Figure 5 · ${AMIS.length} people, ${NOTES.length} purchases, ${da('en', FACTURES)} in all. Repayments and money moved · ${listPartage('en')}. Constructed example, every way of settling tried.`,
  },
  ar: {
    libre: `الشكل 1 · رصيد ${da('ar', SOLDE * U)} يوم 12، ودخل منتظَر بعد ${JOURS} يوماً. المبلغ المتبقي · ${listLibre('ar')}. مثال مركّب، والمبالغ ليست أسعار السوق.`,
    cash: `الشكل 2 · سحب ${da('ar', RETRAIT * U)} وسبع مشتريات نقداً. حسب التطبيق/في الواقع/المفسَّر، بآلاف الدنانير · ${listCash('ar')}. مثال مركّب.`,
    deux: `الشكل 3 · ${LIGNES.length} مصروفاً مدوَّناً على هاتفين. المجموع المحسوب/المجموع الحقيقي، بآلاف الدنانير/الأسئلة · ${listDeux('ar')}. مثال مركّب.`,
    annee: `الشكل 4 · خمسة مصاريف سنوية مجموعها ${da('ar', ANTOTAL * U)}، والمتاح كل شهر ${da('ar', MARGE * U)}. أشهر التحضير: أشهر النقص/أكبر نقص، بآلاف الدنانير · ${listAn('ar')}. مثال مركّب.`,
    partage: `الشكل 5 · خمسة أشخاص وسبع مشتريات، ومجموعها ${da('ar', FACTURES)}. التسديدات والمال المنقول · ${listPartage('ar')}. مثال مركّب، جُرّبت فيه كل طرق التسديد.`,
  },
};
const DRAW = { libre: [libre, libreControls], cash: [cash, cashControls], deux: [deux, deuxControls], annee: [annee, anneeControls], partage: [partage, partageControls] };
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: Object.fromEntries(Object.entries(DRAW).map(([k, [svg, controls]]) => [k, { svg: svg(e[k], rtl), caption: t[k], alt: e[k].alt, controls: controls(locale) }])),
  };
}
