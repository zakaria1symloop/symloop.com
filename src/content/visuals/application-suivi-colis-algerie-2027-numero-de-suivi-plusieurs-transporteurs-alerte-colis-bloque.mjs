import { coverArt, page, silence, visites, numero, ordre, pageControls, silenceControls, visitesControls, numeroControls, ordreControls, STRINGS as SS } from './custom/traces-dans-la-neige.mjs';
import { DIX, VINGT, BLOQUES, TOTAL, SIX, listPage, listSilence, listVisites, listNumero, listOrdre } from './custom/traces-dans-la-neige-strings.mjs';
export const slug = 'application-suivi-colis-algerie-2027-numero-de-suivi-plusieurs-transporteurs-alerte-colis-bloque';
// every number of a caption comes from the functions that draw the figure
const N = '\u00a0'; const nb = (s) => s.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`);
const T = {
  fr: {
    page: nb(`Figure 1 · Quatre pages et ${DIX.length} questions d’acheteurs. Questions répondues/appels à la boutique · ${listPage('fr')}. Exemple construit.`),
    silence: nb(`Figure 2 · ${VINGT.length} colis, dont ${BLOQUES} bloqués. Limite : trouvés à temps/signalés pour rien/heures perdues en moyenne · ${listSilence('fr')}. Exemple construit.`),
    visites: nb(`Figure 3 · ${TOTAL} colis en cours. Demandes par jour · ${listVisites('fr')}. Exemple construit.`),
    numero: nb(`Figure 4 · Le chiffre de contrôle d’un numéro postal. Somme/reste/chiffre attendu · ${listNumero('fr')}. Calcul réel, règle S10 de l’UPU.`),
    ordre: nb(`Figure 5 · ${SIX.length} colis, des passages reçus en retard. États faux/messages à tort/colis vus par une personne · ${listOrdre('fr')}. Exemple construit.`),
  },
  en: {
    page: `Figure 1 · Four pages and ${DIX.length} questions from buyers. Questions answered/calls to the shop · ${listPage('en')}. Constructed example.`,
    silence: `Figure 2 · ${VINGT.length} parcels, ${BLOQUES} of them stuck. Limit: found in time/flagged for nothing/hours lost on average · ${listSilence('en')}. Constructed example.`,
    visites: `Figure 3 · ${TOTAL} parcels in progress. Requests a day · ${listVisites('en')}. Constructed example.`,
    numero: `Figure 4 · The check digit of a postal number. Sum/remainder/expected digit · ${listNumero('en')}. Real arithmetic, S10 rule of the UPU.`,
    ordre: `Figure 5 · ${SIX.length} parcels, scans received late. Wrong statuses/messages sent wrongly/parcels seen by a person · ${listOrdre('en')}. Constructed example.`,
  },
  ar: {
    page: `الشكل 1 · أربع صفحات وعشرة أسئلة من المشترين. أسئلة وجدت جواباً/مكالمات إلى المتجر · ${listPage('ar')}. مثال مركّب.`,
    silence: `الشكل 2 · عشرون طرداً، منها ستة عالقة. الحد بالساعات: وُجدت في الوقت/نُبّه إليها بلا داعٍ/متوسط الساعات الضائعة · ${listSilence('ar')}. مثال مركّب.`,
    visites: `الشكل 3 · ${TOTAL} طرد قيد المتابعة. الطلبات في اليوم · ${listVisites('ar')}. مثال مركّب.`,
    numero: `الشكل 4 · رقم التحقق في رقم بريدي. المجموع/الباقي/الرقم المنتظر · ${listNumero('ar')}. حساب حقيقي وفق قاعدة S10 للاتحاد البريدي العالمي.`,
    ordre: `الشكل 5 · ستة طرود، وعمليات مسح وصلت متأخرة. حالات خاطئة/رسائل خاطئة/طرود عُرضت على شخص · ${listOrdre('ar')}. مثال مركّب.`,
  },
};
const DRAW = { page: [page, pageControls], silence: [silence, silenceControls], visites: [visites, visitesControls], numero: [numero, numeroControls], ordre: [ordre, ordreControls] };
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: Object.fromEntries(Object.entries(DRAW).map(([k, [svg, controls]]) => [k, { svg: svg(e[k], rtl), caption: t[k], alt: e[k].alt, controls: controls(locale) }])),
  };
}
