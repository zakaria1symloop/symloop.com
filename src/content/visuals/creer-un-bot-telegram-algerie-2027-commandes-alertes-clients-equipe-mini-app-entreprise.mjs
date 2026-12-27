import { coverArt, drisses, cloche, passerelle, phare, maree, drissesControls, clocheControls, passerelleControls, phareControls, mareeControls, STRINGS as SS } from './custom/mat-signaux.mjs';
import { NO, NC, MAXBTN, AT, RATE, NEAR, KEEP, SLOT, TOTAL, listDrisses, listPat, listCloche, listPasserelle, listPhare, listMsg, listMaree } from './custom/mat-signaux-strings.mjs';
export const slug = 'creer-un-bot-telegram-algerie-2027-commandes-alertes-clients-equipe-mini-app-entreprise';
// every number of a caption comes from the functions that draw the figure
const N = '\u00a0'; const nb = (s) => s.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`).replace(/(\d) (h|min|s)(?![\wé’])/g, `$1${N}$2`);
const T = {
  fr: {
    drisses: nb(`Figure 1 · ${NO} commandes. Échanges / complètes du premier coup / questions d’une personne · ${listDrisses('fr')}. Avec les boutons, le client s’arrête au bout de ${MAXBTN} articles. Règles dans le texte, exemple construit.`),
    cloche: nb(`Figure 2 · Patience de ${NC} clients, en secondes : ${listPat('fr')}. Secondes avant la réaction, puis clients qui appuient encore / commandes sans numéro / avec un numéro · ${listCloche('fr')}. Liste inventée, exemple construit.`),
    passerelle: nb(`Figure 3 · ${AT.length} tentatives. À bord / à bord en trop / à quai à tort · ${listPasserelle('fr')}. Règles dans le texte, exemple construit.`),
    phare: nb(`Figure 4 · Environ ${RATE} messages par seconde. Abonnés, puis durée pour tous / dernière des ${NEAR} personnes concernées si elles sont mêlées aux autres · ${listPhare('fr')}. Exemple construit.`),
    maree: nb(`Figure 5 · ${TOTAL} messages en 48 h, par tranche de ${SLOT} h : ${listMsg('fr')}. Heures d’arrêt, puis messages en retard / perdus · ${listMaree('fr')}. Gardés ${KEEP} h au plus. Exemple construit.`),
  },
  en: {
    drisses: `Figure 1 · ${NO} orders. Exchanges / complete at the first attempt / questions by a person · ${listDrisses('en')}. With buttons, the customer stops after ${MAXBTN} articles. Rules in the text, constructed example.`,
    cloche: `Figure 2 · Patience of ${NC} customers, in seconds: ${listPat('en')}. Seconds before the reaction, then customers who press again / orders without a number / with a number · ${listCloche('en')}. Invented list, constructed example.`,
    passerelle: `Figure 3 · ${AT.length} attempts. Aboard / aboard but not allowed / wrongly left on the quay · ${listPasserelle('en')}. Rules in the text, constructed example.`,
    phare: `Figure 4 · About ${RATE} messages per second. Subscribers, then time for everybody / last of the ${NEAR} people concerned if they are mixed with the others · ${listPhare('en')}. Constructed example.`,
    maree: `Figure 5 · ${TOTAL} messages in 48 h, by slots of ${SLOT} h: ${listMsg('en')}. Hours stopped, then messages late / lost · ${listMaree('en')}. Kept for ${KEEP} h at most. Constructed example.`,
  },
  ar: {
    drisses: `الشكل 1 · عدد الطلبيات ${NO}. التبادلات / الكاملة من أول مرة / أسئلة شخص · ${listDrisses('ar')}. مع الأزرار يتوقف الزبون بعد ${MAXBTN} أصناف. القواعد في النص، والمثال مركّب.`,
    cloche: `الشكل 2 · صبر الزبائن بالثواني، وعددهم ${NC}: ${listPat('ar')}. الثواني قبل التفاعل، ثم من يضغط ثانية / الطلبيات من دون رقم / مع رقم · ${listCloche('ar')}. قائمة مخترعة، والمثال مركّب.`,
    passerelle: `الشكل 3 · عدد المحاولات ${AT.length}. على المتن / على المتن بلا حق / على الرصيف ظلماً · ${listPasserelle('ar')}. القواعد في النص، والمثال مركّب.`,
    phare: `الشكل 4 · نحو ${RATE} رسالة في الثانية. عدد المشتركين، ثم المدة للجميع / مدة آخر المعنيين، وعددهم ${NEAR}، إن اختلطوا بغيرهم · ${listPhare('ar')}. مثال مركّب.`,
    maree: `الشكل 5 · عدد الرسائل ${TOTAL} في 48 ساعة، لكل ${SLOT} ساعات: ${listMsg('ar')}. ساعات التوقف، ثم الرسائل المتأخرة / الضائعة · ${listMaree('ar')}. تُحفظ ${KEEP} ساعة على الأكثر. مثال مركّب.`,
  },
};
const DRAW = { drisses: [drisses, drissesControls], cloche: [cloche, clocheControls], passerelle: [passerelle, passerelleControls], phare: [phare, phareControls], maree: [maree, mareeControls] };
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: Object.fromEntries(Object.entries(DRAW).map(([k, [svg, controls]]) => [k, { svg: svg(e[k], rtl), caption: t[k], alt: e[k].alt, controls: controls(locale) }])),
  };
}
