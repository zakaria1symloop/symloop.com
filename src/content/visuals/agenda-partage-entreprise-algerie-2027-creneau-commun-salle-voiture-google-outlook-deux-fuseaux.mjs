import { coverArt, creneaux, horloges, besoins, niveaux, liens, creneauxControls, horlogesControls, besoinsControls, niveauxControls, liensControls, STRINGS as SS } from './custom/piscine-vue-du-ciel.mjs';
import { SLOTS1, VRAIS, MARDIS, DECALES, S3, QUEST, PRIVE, CHG, listCreneaux, listMois, listBesoins, listNiveaux, listLiens } from './custom/piscine-vue-du-ciel-strings.mjs';
export const slug = 'agenda-partage-entreprise-algerie-2027-creneau-commun-salle-voiture-google-outlook-deux-fuseaux';
// every number of a caption comes from the functions that draw the figure
const N = '\u00a0'; const nb = (s) => s.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`);
const T = {
  fr: {
    creneaux: nb(`Figure 1 · ${SLOTS1.length} créneaux, cinq personnes, ${VRAIS} créneaux où elles sont vraiment libres. Proposés/vraiment libres/proposés par erreur · ${listCreneaux('fr')}. Exemple construit.`),
    horloges: nb(`Figure 2 · Réunion du mardi, 10:00 à Lyon, en 2027. Mardis du mois/à 09:00 à Alger/total depuis janvier · ${listMois('fr')}. Calendrier réel : ${DECALES} mardis sur ${MARDIS.length}.`),
    besoins: nb(`Figure 3 · ${S3.length} créneaux dans la semaine. Créneaux qui restent quand la réunion demande · ${listBesoins('fr')}. Exemple construit.`),
    niveaux: nb(`Figure 4 · ${QUEST.length} questions, ${PRIVE.length} détails privés. Questions qui trouvent une réponse/détails exposés · ${listNiveaux('fr')}. Exemple construit.`),
    liens: nb(`Figure 5 · ${CHG.length} changements dans la matinée. Connus/inconnus/doubles réservations · ${listLiens('fr')}. Exemple construit.`),
  },
  en: {
    creneaux: `Figure 1 · ${SLOTS1.length} slots, five people, ${VRAIS} slots in which they are really free. Proposed/really free/proposed by mistake · ${listCreneaux('en')}. Constructed example.`,
    horloges: `Figure 2 · Tuesday meeting, 10:00 in Lyon, in 2027. Tuesdays in the month/at 09:00 in Algiers/total since January · ${listMois('en')}. Real calendar: ${DECALES} Tuesdays out of ${MARDIS.length}.`,
    besoins: `Figure 3 · ${S3.length} slots in the week. Slots left when the meeting needs · ${listBesoins('en')}. Constructed example.`,
    niveaux: `Figure 4 · ${QUEST.length} questions, ${PRIVE.length} private details. Questions that find an answer/details exposed · ${listNiveaux('en')}. Constructed example.`,
    liens: `Figure 5 · ${CHG.length} changes in one morning. Known/unknown/double bookings · ${listLiens('en')}. Constructed example.`,
  },
  ar: {
    creneaux: `الشكل 1 · ${SLOTS1.length} فترة وخمسة أشخاص، وهم متاحون فعلاً في خمس فترات. المقترحة/المتاحة فعلاً/المقترحة خطأً · ${listCreneaux('ar')}. مثال مركّب.`,
    horloges: `الشكل 2 · اجتماع الثلاثاء على الساعة 10:00 في ليون سنة 2027. أيام الثلاثاء في الشهر/على الساعة 09:00 في الجزائر العاصمة/المجموع منذ جانفي · ${listMois('ar')}. تقويم حقيقي: ${DECALES} يوم ثلاثاء من أصل ${MARDIS.length}.`,
    besoins: `الشكل 3 · ${S3.length} فترة في الأسبوع. الفترات الباقية حين يحتاج الاجتماع إلى · ${listBesoins('ar')}. مثال مركّب.`,
    niveaux: `الشكل 4 · ثمانية أسئلة وست معلومات خاصة. أسئلة وجدت جواباً/معلومات انكشفت · ${listNiveaux('ar')}. مثال مركّب.`,
    liens: `الشكل 5 · ${CHG.length} تغييراً في صباح واحد. معروفة/مجهولة/حجوزات مزدوجة · ${listLiens('ar')}. مثال مركّب.`,
  },
};
const DRAW = { creneaux: [creneaux, creneauxControls], horloges: [horloges, horlogesControls], besoins: [besoins, besoinsControls], niveaux: [niveaux, niveauxControls], liens: [liens, liensControls] };
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: Object.fromEntries(Object.entries(DRAW).map(([k, [svg, controls]]) => [k, { svg: svg(e[k], rtl), caption: t[k], alt: e[k].alt, controls: controls(locale) }])),
  };
}
