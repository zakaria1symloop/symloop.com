import { coverArt, protections, etats, seuil, portes, ecarts, protectionsControls, etatsControls, seuilControls, portesControls, ecartsControls, STRINGS as SS } from './custom/ecluse.mjs';
import { PAY, PR, TAP, COD, DAY, MOIS, GENS, DO, ECARTS, da, START, PRICE, listProtections, listEtats, listSeuil, listPortes, listEcarts } from './custom/ecluse-strings.mjs';
export const slug = 'creer-une-application-de-paiement-algerie-2027-portefeuille-electronique-transfert-d-argent';
// every number of a caption comes from the functions that draw the figure
const N = '\u00a0'; const nb = (s) => s.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`);
const T = {
  fr: {
    protections: nb(`Figure 1 · ${PAY.length} paiements d’une soirée de mauvais réseau, ${PR.length} protections possibles. Protections, puis justes / doublés / incomplets / sans réponse · ${listProtections('fr')}. Exemple construit.`),
    etats: nb(`Figure 2 · Un paiement de ${da('fr', PRICE)} sur un solde de ${da('fr', START)}. État, puis solde / montant disponible, en DA · ${listEtats('fr')}. Exemple construit.`),
    seuil: nb(`Figure 3 · ${MOIS.length} paiements d’un mois, ${TAP} secondes par geste, ${COD} par code, ${DAY} paiements sans code par jour. Montant en DA, puis gestes / codes / secondes / DA exposés en un jour · ${listSeuil('fr')}. Exemple construit.`),
    portes: nb(`Figure 4 · ${GENS.length} personnes, ${DO.length} portes. Portes ouvertes, puis tour complet / sans sortie / sans usage / dehors · ${listPortes('fr')}. Exemple construit.`),
    ecarts: nb(`Figure 5 · ${ECARTS.length} écarts. Heures d’attente, puis remis pour rien / vrais écarts / DA en doute / plus longue attente · ${listEcarts('fr')}. Exemple construit.`),
  },
  en: {
    protections: `Figure 1 · ${PAY.length} payments in one evening of bad network, ${PR.length} possible protections. Protections, then right / doubled / incomplete / unanswered · ${listProtections('en')}. Constructed example.`,
    etats: `Figure 2 · A payment of ${da('en', PRICE)} on a balance of ${da('en', START)}. State, then balance / available amount, in DA · ${listEtats('en')}. Constructed example.`,
    seuil: `Figure 3 · ${MOIS.length} payments in one month, ${TAP} seconds per gesture, ${COD} per code, ${DAY} payments without a code per day. Amount in DA, then gestures / codes / seconds / DA exposed in a day · ${listSeuil('en')}. Constructed example.`,
    portes: `Figure 4 · ${GENS.length} people, ${DO.length} doors. Doors open, then all the way round / no way out / no use / outside · ${listPortes('en')}. Constructed example.`,
    ecarts: `Figure 5 · ${ECARTS.length} differences. Hours of waiting, then handed for nothing / real gaps / DA in doubt / longest wait · ${listEcarts('en')}. Constructed example.`,
  },
  ar: {
    protections: `الشكل 1 · ${PAY.length} دفعة في أمسية شبكتها ضعيفة، وست حمايات ممكنة. الحمايات، ثم صحيحة / مكرّرة / ناقصة / بلا جواب · ${listProtections('ar')}. مثال مركّب.`,
    etats: `الشكل 2 · دفعة من ${da('ar', PRICE)} على رصيد من ${da('ar', START)}. الحالة، ثم الرصيد / المتاح، بالدينار · ${listEtats('ar')}. مثال مركّب.`,
    seuil: `الشكل 3 · ${MOIS.length} دفعة في شهر، ثلاث ثوانٍ لكل لمسة، و${COD} ثانية لكل رمز، وخمس دفعات دون رمز في اليوم. المبلغ بالدينار، ثم اللمسات / الرموز / الثواني / الدنانير المعرَّضة في يوم · ${listSeuil('ar')}. مثال مركّب.`,
    portes: `الشكل 4 · ${GENS.length} شخصاً، وثمانية أبواب. الأبواب المفتوحة، ثم دورة كاملة / بلا مخرج / بلا استعمال / في الخارج · ${listPortes('ar')}. مثال مركّب.`,
    ecarts: `الشكل 5 · ${ECARTS.length} فرقاً. ساعات الانتظار، ثم سُلّم بلا فائدة / فروق حقيقية / دنانير موضع شك / أطول انتظار بالساعات · ${listEcarts('ar')}. مثال مركّب.`,
  },
};
const DRAW = { protections: [protections, protectionsControls], etats: [etats, etatsControls], seuil: [seuil, seuilControls], portes: [portes, portesControls], ecarts: [ecarts, ecartsControls] };
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: Object.fromEntries(Object.entries(DRAW).map(([k, [svg, controls]]) => [k, { svg: svg(e[k], rtl), caption: t[k], alt: e[k].alt, controls: controls(locale) }])),
  };
}
