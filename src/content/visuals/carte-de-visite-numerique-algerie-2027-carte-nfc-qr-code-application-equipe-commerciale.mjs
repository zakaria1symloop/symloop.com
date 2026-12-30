import { coverArt, album, tri, loupe, retour, bande, albumControls, triControls, loupeControls, retourControls, bandeControls, STRINGS as SS } from './custom/album-timbres.mjs';
import { TEAM, MT, WY, WIDE, CHIP, ROOM, WRAP, DAY, MEMO, listAlbum, listTri, listLoupe, listRetour, listBande } from './custom/album-timbres-strings.mjs';
export const slug = 'carte-de-visite-numerique-algerie-2027-carte-nfc-qr-code-application-equipe-commerciale';
// every number of a caption comes from the functions that draw the figure
const N = '\u00a0'; const nb = (s) => s.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`).replace(/(\d) (mm)(?![\wé’])/g, `$1${N}$2`);
const T = {
  fr: {
    album: nb(`Figure 1 · ${TEAM} cartes imprimées. Mois, puis cartes fausses / justes / corrections faites en ligne · ${listAlbum('fr')}. Liste des changements dans le texte, exemple construit.`),
    tri: nb(`Figure 2 · ${MT.length} rencontres et ${WY.length} façons de donner la carte. Avec un contact / sans contact · ${listTri('fr')}. Règle dans le texte, exemple construit.`),
    loupe: nb(`Figure 3 · Caractères, puis version du code / carrés par côté / taille d’un carré en mm, pour un code imprimé sur ${WIDE} mm · ${listLoupe('fr')}. Puce de ${CHIP} octets : ${ROOM} caractères au plus, une fois ${WRAP} octets d’emballage comptés. Calcul réel, correction M, mode octet. Le dessin ne se scanne pas.`),
    retour: nb(`Figure 4 · Ce que trouve le client, carte A / carte B · ${listRetour('fr')}. Exemple construit.`),
    bande: nb(`Figure 5 · ${DAY} rencontres en un jour. Rencontres entre deux notes, puis suites écrites / noms seuls / pauses · ${listBande('fr')}. Hypothèse : ${MEMO} conversations bien en mémoire. Exemple construit.`),
  },
  en: {
    album: `Figure 1 · ${TEAM} printed cards. Months, then cards wrong / right / corrections made online · ${listAlbum('en')}. List of changes in the text, constructed example.`,
    tri: `Figure 2 · ${MT.length} meetings and ${WY.length} ways to give the card. With a contact / without a contact · ${listTri('en')}. Rule in the text, constructed example.`,
    loupe: `Figure 3 · Characters, then version of the code / squares per side / size of a square in mm, for a code printed ${WIDE} mm wide · ${listLoupe('en')}. Chip of ${CHIP} bytes: ${ROOM} characters at most, once ${WRAP} bytes of wrapping are counted. Real computation, correction level M, byte mode. The drawing is not to be scanned.`,
    retour: `Figure 4 · What the client finds, card A / card B · ${listRetour('en')}. Constructed example.`,
    bande: `Figure 5 · ${DAY} meetings in one day. Meetings between two notes, then next steps written / bare names / pauses · ${listBande('en')}. Assumption: ${MEMO} conversations clearly in mind. Constructed example.`,
  },
  ar: {
    album: `الشكل 1 · عدد البطاقات المطبوعة ${TEAM}. الأشهر، ثم البطاقات الخاطئة / الصحيحة / التصحيحات على الصفحة · ${listAlbum('ar')}. قائمة التغييرات في النص، والمثال مركّب.`,
    tri: `الشكل 2 · عدد اللقاءات ${MT.length}، وعدد طرق إعطاء البطاقة ${WY.length}. مع جهة اتصال / بلا جهة اتصال · ${listTri('ar')}. القاعدة في النص، والمثال مركّب.`,
    loupe: `الشكل 3 · عدد الأحرف، ثم إصدار الرمز / المربعات في كل ضلع / ضلع المربع بالمليمتر، لرمز مطبوع بعرض ${WIDE} مم · ${listLoupe('ar')}. شريحة سعتها ${CHIP} بايت: لا تتسع لأكثر من ${ROOM} حرفاً بعد حساب ${WRAP} بايت للتغليف. حساب حقيقي، بمستوى التصحيح M ونمط البايت. الرسم لا يُمسح.`,
    retour: `الشكل 4 · ما يجده الزبون، البطاقة أ / البطاقة ب · ${listRetour('ar')}. مثال مركّب.`,
    bande: `الشكل 5 · عدد اللقاءات في اليوم ${DAY}. اللقاءات بين ملاحظتين، ثم الخطوات المكتوبة / الأسماء المجرّدة / الوقفات · ${listBande('ar')}. فرضية: آخر ثلاث محادثات واضحة في الذاكرة. مثال مركّب.`,
  },
};
const DRAW = { album: [album, albumControls], tri: [tri, triControls], loupe: [loupe, loupeControls], retour: [retour, retourControls], bande: [bande, bandeControls] };
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: Object.fromEntries(Object.entries(DRAW).map(([k, [svg, controls]]) => [k, { svg: svg(e[k], rtl), caption: t[k], alt: e[k].alt, controls: controls(locale) }])),
  };
}
