import { coverArt, versions, premiere, droits, catalogue, etapes, versionsControls, premiereControls, droitsControls, catalogueControls, etapesControls, STRINGS as SS } from './custom/feuilletoir.mjs';
import { PEOPLE, MINUTES, EACH, NEAR, CAP, FI, STOCK, FRESH, big, dec, listVersions, listPremiere, listDroits, listCatalogue, listEtapes } from './custom/feuilletoir-strings.mjs';
export const slug = 'creer-une-plateforme-de-streaming-algerie-2027-application-video-vod-chaine-tv-en-ligne-abonnes';
// every number of a caption comes from the functions that draw the figure
const N = '\u00a0'; const nb = (s) => s.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`).replace(/(\d) (Mo|Mbit)(?![\wé’])/g, `$1${N}$2`);
const T = {
  fr: {
    versions: nb(`Figure 1 · Un épisode de ${MINUTES} minutes, ${PEOPLE.length} personnes. Versions préparées, puis regardent / ne commencent pas / image moins fine que possible / Mo sur le disque · ${listVersions('fr')}. Exemple construit.`),
    premiere: nb(`Figure 2 · ${dec('fr', EACH)} Mbit/s par personne, une origine de ${big('fr', CAP)} Mbit/s, des relais qui répondent pour ${NEAR} % des morceaux. Personnes, puis Mbit/s au total / Mbit/s à l’origine avec relais / personnes qui attendent sans relais · ${listPremiere('fr')}. Exemple construit.`),
    droits: nb(`Figure 3 · Six œuvres, une fiche de ${FI.length} champs. Champs connus · ${listDroits('fr')}. Exemple construit.`),
    catalogue: nb(`Figure 4 · ${STOCK} heures qui plaisent à l’ouverture, ${FRESH} de plus par semaine. Heures regardées par semaine, puis semaines avant la fin / heures à ajouter par semaine · ${listCatalogue('fr')}. Exemple construit.`),
    etapes: nb(`Figure 5 · Sept étapes avant la première image, en secondes / appuis · ${listEtapes('fr')}. Exemple construit.`),
  },
  en: {
    versions: `Figure 1 · A ${MINUTES}-minute episode, ${PEOPLE.length} people. Versions prepared, then watch / do not start / image less fine than possible / MB on the disk · ${listVersions('en')}. Constructed example.`,
    premiere: `Figure 2 · ${dec('en', EACH)} Mbit/s per person, an origin of ${big('en', CAP)} Mbit/s, relays that answer for ${NEAR}% of the pieces. People, then Mbit/s in all / Mbit/s at the origin with relays / people who wait without relays · ${listPremiere('en')}. Constructed example.`,
    droits: `Figure 3 · Six works, a record of ${FI.length} fields. Fields known · ${listDroits('en')}. Constructed example.`,
    catalogue: `Figure 4 · ${STOCK} hours they like at opening, ${FRESH} more every week. Hours watched per week, then weeks before the end / hours to add per week · ${listCatalogue('en')}. Constructed example.`,
    etapes: `Figure 5 · Seven steps before the first image, in seconds / taps · ${listEtapes('en')}. Constructed example.`,
  },
  ar: {
    versions: `الشكل 1 · حلقة من ${MINUTES} دقيقة، وعشرون مشاهداً. النسخ المحضَّرة، ثم من يشاهد / من لا يبدأ عنده الفيلم / من يرى صورة أقل دقة من الممكن / الميغابايت على القرص · ${listVersions('ar')}. مثال مركّب.`,
    premiere: `الشكل 2 · ${EACH} ميغابت في الثانية لكل مشاهد، وخادم أصلي يحمل ${CAP}، ونقاط توزيع تجيب عن ${NEAR}% من القطع. المشاهدون، ثم المجموع / ما يصل إلى الخادم الأصلي مع التوزيع / المشاهدون المنتظرون بلا توزيع · ${listPremiere('ar')}. مثال مركّب.`,
    droits: `الشكل 3 · ستة أعمال، وبطاقة من ثمانية حقول. الحقول المعروفة · ${listDroits('ar')}. مثال مركّب.`,
    catalogue: `الشكل 4 · ${STOCK} ساعة تعجب المشترك عند الافتتاح، وساعتان جديدتان كل أسبوع. ساعات المشاهدة في الأسبوع، ثم الأسابيع قبل النفاد / الساعات التي تُضاف كل أسبوع · ${listCatalogue('ar')}. مثال مركّب.`,
    etapes: `الشكل 5 · سبع خطوات قبل الصورة الأولى، بالثواني / بالنقرات · ${listEtapes('ar')}. مثال مركّب.`,
  },
};
const DRAW = { versions: [versions, versionsControls], premiere: [premiere, premiereControls], droits: [droits, droitsControls], catalogue: [catalogue, catalogueControls], etapes: [etapes, etapesControls] };
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: Object.fromEntries(Object.entries(DRAW).map(([k, [svg, controls]]) => [k, { svg: svg(e[k], rtl), caption: t[k], alt: e[k].alt, controls: controls(locale) }])),
  };
}
