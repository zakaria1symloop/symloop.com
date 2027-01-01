import { coverArt, bravo, ecoutes, criteres, distance, bocaux, bravoControls, ecoutesControls, criteresControls, distanceControls, bocauxControls, STRINGS as SS } from './custom/emporte-pieces.mjs';
import { listBravo, listEcoutes, listCriteres, listDistance, listBocaux } from './custom/emporte-pieces-strings.mjs';
export const slug = 'application-orthophonie-algerie-2027-exercices-maison-enregistrement-logiciel-orthophoniste';
// every number of a caption comes from the functions that draw the figure
const N = '\u00a0'; const nb = (s) => s.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`).replace(/(\d) (dB|cm)(?![a-zà-ÿ])/g, `$1${N}$2`);
const T = {
  fr: {
    bravo: nb(`Figure 1 · 40 essais, dont 24 avec « t ». Bravos donnés à tort/minutes d’écoute par semaine pour 30 enfants · ${listBravo('fr')}. Exemple construit.`),
    ecoutes: nb(`Figure 2 · Enregistrements gardés par mot : mots (sur 8) où l’erreur est entendue/minutes pour 30 enfants · ${listEcoutes('fr')}. Exemple construit.`),
    criteres: nb(`Figure 3 · Un catalogue de 240 mots. Mots restants quand on coche les cinq critères l’un après l’autre · ${listCriteres()}. Exemple construit.`),
    distance: nb(`Figure 4 · Distance du téléphone : niveau de la voix/écart avec la pièce, en dB · ${listDistance('fr')}. Niveaux construits, calcul en champ libre.`),
    bocaux: nb(`Figure 5 · Un enregistrement, quatre circuits. Endroits/personnes/suppressions à demander · ${listBocaux('fr')}. Carte construite.`),
  },
  en: {
    bravo: `Figure 1 · 40 attempts, 24 of them with “t”. “Well dones” given wrongly/minutes of listening a week for 30 children · ${listBravo('en')}. Constructed example.`,
    ecoutes: `Figure 2 · Recordings kept per word: words (out of 8) in which the error is heard/minutes for 30 children · ${listEcoutes('en')}. Constructed example.`,
    criteres: `Figure 3 · A catalogue of 240 words. Words left as the five criteria are ticked one after another · ${listCriteres()}. Constructed example.`,
    distance: `Figure 4 · Distance to the phone: level of the voice/gap with the room, in dB · ${listDistance('en')}. Constructed levels, free-field calculation.`,
    bocaux: `Figure 5 · One recording, four circuits. Places/people/deletions to ask for · ${listBocaux('en')}. Constructed map.`,
  },
  ar: {
    bravo: `الشكل 1 · 40 محاولة، منها 24 محاولة فيها «ت». التهاني في غير محلها/دقائق الاستماع في الأسبوع لـ30 طفلاً · ${listBravo('ar')}. مثال مركّب.`,
    ecoutes: `الشكل 2 · التسجيلات المحفوظة لكل كلمة: الكلمات التي سُمع فيها الخطأ (من أصل ثماني كلمات)/الدقائق لـ30 طفلاً · ${listEcoutes('ar')}. مثال مركّب.`,
    criteres: `الشكل 3 · قائمة من 240 كلمة. الكلمات الباقية كلما أُضيف معيار من المعايير الخمسة · ${listCriteres()}. مثال مركّب.`,
    distance: `الشكل 4 · بُعد الهاتف: مستوى صوت الطفل/الفارق مع الغرفة، بالديسيبل · ${listDistance('ar')}. المستويات في مثال مركّب، والحساب في مجال حر.`,
    bocaux: `الشكل 5 · تسجيل واحد وأربعة مسارات. الأماكن/الأشخاص/طلبات الحذف · ${listBocaux('ar')}. خريطة في مثال مركّب.`,
  },
};
const DRAW = { bravo: [bravo, bravoControls], ecoutes: [ecoutes, ecoutesControls], criteres: [criteres, criteresControls], distance: [distance, distanceControls], bocaux: [bocaux, bocauxControls] };
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: Object.fromEntries(Object.entries(DRAW).map(([k, [svg, controls]]) => [k, { svg: svg(e[k], rtl), caption: t[k], alt: e[k].alt, controls: controls(locale) }])),
  };
}
