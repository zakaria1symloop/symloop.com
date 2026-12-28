import { coverArt, plateau, coupelles, maillons, broche, sautoir, plateauControls, coupellesControls, maillonsControls, brocheControls, sautoirControls, STRINGS as SS } from './custom/etabli-argent.mjs';
import { MEM, FITPC, FLOOR, NP, CAP, NB, NI, NR, NH, nf, listPlateau, listAtt, listCoupelles, listMaillons, listBroche, listSautoir } from './custom/etabli-argent-strings.mjs';
export const slug = 'creer-un-site-de-rencontre-algerie-2027-application-de-mariage-serieuse-profils-verifies-securite';
// every number of a caption comes from the functions that draw the figure
const N = '\u00a0'; const nb = (s) => s.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`).replace(/(\d) (h|min|s)(?![\wé’])/g, `$1${N}$2`);
const T = {
  fr: {
    plateau: nb(`Figure 1 · ${nf('fr', MEM)} membres, ${FITPC} % actifs et compatibles. Zones, puis personnes que trouve le membre du milieu / zones à moins de ${FLOOR} / compatibles dans la plus petite · ${listPlateau('fr')}. Règle dans le texte, exemple construit.`),
    broche: nb(`Figure 2 · ${NI} informations d’un profil. Visibles / cachées · ${listBroche('fr')}. Choix de départ proposé, exemple construit.`),
    coupelles: nb(`Figure 3 · Attention reçue par les ${NP} personnes, en parts de 100 : ${listAtt('fr')}. Demandes permises par semaine, puis lues / jamais lues / personnes sans demande · ${listCoupelles('fr')}. Chacun en lit ${CAP} au plus. Exemple construit.`),
    maillons: nb(`Figure 4 · ${NB} tentatives, et un membre honnête signalé à tort. Passent / arrêtées / honnête en pause · ${listMaillons('fr')}. Règles dans le texte, exemple construit.`),
    sautoir: nb(`Figure 5 · Heures avant lecture, puis personnes contactées sans pause automatique / avec une pause après ${NR} signalements / heures de pause à tort pour 1 compte honnête sur ${NH} · ${listSautoir('fr')}. Exemple construit.`),
  },
  en: {
    plateau: `Figure 1 · ${nf('en', MEM)} members, ${FITPC}% active and compatible. Zones, then people the member in the middle finds / zones with fewer than ${FLOOR} / compatible in the smallest · ${listPlateau('en')}. Rule in the text, constructed example.`,
    broche: `Figure 2 · ${NI} items of a profile. Visible / hidden · ${listBroche('en')}. A suggested starting choice, constructed example.`,
    coupelles: `Figure 3 · Attention received by the ${NP} people, in shares of 100: ${listAtt('en')}. Requests allowed per week, then read / never read / people without a request · ${listCoupelles('en')}. Each person reads ${CAP} at most. Constructed example.`,
    maillons: `Figure 4 · ${NB} attempts, and one honest member wrongly reported. Getting through / stopped / honest member paused · ${listMaillons('en')}. Rules in the text, constructed example.`,
    sautoir: `Figure 5 · Hours before reading, then people contacted without automatic pause / with a pause after ${NR} reports / hours of wrongful pause for 1 honest account out of ${NH} · ${listSautoir('en')}. Constructed example.`,
  },
  ar: {
    plateau: `الشكل 1 · عدد الأعضاء ${MEM}، والنشطون المناسبون منهم ${FITPC}%. عدد المناطق، ثم من يجدهم العضو الأوسط / المناطق التي فيها أقل من ${FLOOR} / المناسبون في أصغرها · ${listPlateau('ar')}. القاعدة في النص، والمثال مركّب.`,
    broche: `الشكل 2 · معلومات البطاقة وعددها ${NI}. الظاهر / المخفي · ${listBroche('ar')}. اختيار أولي مقترح، والمثال مركّب.`,
    coupelles: `الشكل 3 · الاهتمام الذي يناله الأشخاص، وعددهم ${NP}، حصصاً من 100: ${listAtt('ar')}. الطلبات المسموح بها في الأسبوع، ثم المقروءة / غير المقروءة / من لا يصلهم طلب · ${listCoupelles('ar')}. يقرأ كل شخص ${CAP} على الأكثر. مثال مركّب.`,
    maillons: `الشكل 4 · عدد المحاولات ${NB}، وعضو صادق أُبلغ عنه ظلماً. ما يمر / ما يُوقف / الصادق المعلّق · ${listMaillons('ar')}. القواعد في النص، والمثال مركّب.`,
    sautoir: `الشكل 5 · الساعات قبل القراءة، ثم من وصلتهم رسالة من دون تعليق آلي / مع تعليق بعد ${NR} بلاغات / ساعات تعليق حساب صادق واحد من ${NH} ظلماً · ${listSautoir('ar')}. مثال مركّب.`,
  },
};
const DRAW = { plateau: [plateau, plateauControls], broche: [broche, brocheControls], coupelles: [coupelles, coupellesControls], maillons: [maillons, maillonsControls], sautoir: [sautoir, sautoirControls] };
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: Object.fromEntries(Object.entries(DRAW).map(([k, [svg, controls]]) => [k, { svg: svg(e[k], rtl), caption: t[k], alt: e[k].alt, controls: controls(locale) }])),
  };
}
