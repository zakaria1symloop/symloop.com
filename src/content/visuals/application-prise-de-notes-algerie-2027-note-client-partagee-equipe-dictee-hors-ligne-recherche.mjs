import { coverArt, champs, versions, chemin, validite, lecteurs, champsControls, versionsControls, cheminControls, validiteControls, lecteursControls, STRINGS as SS } from './custom/poste-pneumatique.mjs';
import { listChamps, listVersions, listChemin, listValidite, listLecteurs } from './custom/poste-pneumatique-strings.mjs';
export const slug = 'application-prise-de-notes-algerie-2027-note-client-partagee-equipe-dictee-hors-ligne-recherche';
// every number of a caption comes from the functions that draw the figure
const N = '\u00a0'; const nb = (s) => s.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`);
const T = {
  fr: {
    champs: nb(`Figure 1 · 40 visites. Champs obligatoires : notes écrites/utiles à un collègue/visites sans note · ${listChamps('fr')}. Exemple construit.`),
    versions: nb(`Figure 2 · Six corrections sur une note de 10 lignes. Gardées/lignes à relire/perdues ou jamais écrites · ${listVersions('fr')}. Exemple construit.`),
    chemin: nb(`Figure 3 · 30 notes dont un collègue a besoin. Lues à temps/trop tard/jamais · ${listChemin('fr')}. Exemple construit.`),
    validite: nb(`Figure 4 · 60 notes. Mois entre deux questions : notes périmées montrées comme vraies/questions dans l’année · ${listValidite('fr')}. Exemple construit.`),
    lecteurs: nb(`Figure 5 · 24 notes. Pour chaque groupe, notes dont il a besoin/notes qu’il ne devrait pas voir · ${listLecteurs('fr')}. Exemple construit.`),
  },
  en: {
    champs: `Figure 1 · 40 visits. Compulsory fields: notes written/useful to a colleague/visits without a note · ${listChamps('en')}. Constructed example.`,
    versions: `Figure 2 · Six corrections to a note of 10 lines. Kept/lines to read again/lost or never written · ${listVersions('en')}. Constructed example.`,
    chemin: `Figure 3 · 30 notes a colleague needs. Read in time/too late/never · ${listChemin('en')}. Constructed example.`,
    validite: `Figure 4 · 60 notes. Months between two questions: out-of-date notes shown as true/questions over the year · ${listValidite('en')}. Constructed example.`,
    lecteurs: `Figure 5 · 24 notes. For each group, notes it needs/notes it should not see · ${listLecteurs('en')}. Constructed example.`,
  },
  ar: {
    champs: `الشكل 1 · 40 زيارة. عدد الحقول الإلزامية: ملاحظات مكتوبة/مفيدة لزميل/زيارات بلا ملاحظة · ${listChamps('ar')}. مثال مركّب.`,
    versions: `الشكل 2 · ستة تصحيحات على ملاحظة من عشرة أسطر. محفوظة/أسطر للمراجعة/ضائعة أو لم تُكتب · ${listVersions('ar')}. مثال مركّب.`,
    chemin: `الشكل 3 · 30 ملاحظة يحتاجها زميل. قُرئت في وقتها/متأخرة/لم تُقرأ · ${listChemin('ar')}. مثال مركّب.`,
    validite: `الشكل 4 · 60 ملاحظة. عدد الأشهر بين سؤالين: ملاحظات فات أوانها وتُعرض كأنها صحيحة/أسئلة خلال السنة · ${listValidite('ar')}. مثال مركّب.`,
    lecteurs: `الشكل 5 · 24 ملاحظة. لكل مجموعة، ملاحظات تحتاجها/ملاحظات لا ينبغي أن تراها · ${listLecteurs('ar')}. مثال مركّب.`,
  },
};
const DRAW = { champs: [champs, champsControls], versions: [versions, versionsControls], chemin: [chemin, cheminControls], validite: [validite, validiteControls], lecteurs: [lecteurs, lecteursControls] };
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: Object.fromEntries(Object.entries(DRAW).map(([k, [svg, controls]]) => [k, { svg: svg(e[k], rtl), caption: t[k], alt: e[k].alt, controls: controls(locale) }])),
  };
}
