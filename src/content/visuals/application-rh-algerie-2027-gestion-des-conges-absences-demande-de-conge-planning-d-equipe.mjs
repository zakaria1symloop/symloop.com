import { coverArt, jeudi, fete, ligne, circuit, voit, jeudiControls, feteControls, ligneControls, circuitControls, voitControls, STRINGS as SS } from './custom/table-dressee.mjs';
import { TEAM, POSTES, DEM, JR, ATT, CONGE, LIGNES, IN, QUI, listJeudi, listFete, listLigne, listCircuit, listVoit } from './custom/table-dressee-strings.mjs';
export const slug = 'application-rh-algerie-2027-gestion-des-conges-absences-demande-de-conge-planning-d-equipe';
// every number of a caption comes from the functions that draw the figure
const N = '\u00a0'; const nb = (s) => s.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`);
const POSTESJOUR = JR.length * POSTES.length;
const T = {
  fr: {
    jeudi: nb(`Figure 1 · ${TEAM.length} personnes, ${POSTES.length} postes, ${JR.length} jours de travail, ${DEM.length} demandes. Postes sous leur minimum sur ${POSTESJOUR} · ${listJeudi('fr')}. Exemple construit, toutes les répartitions essayées.`),
    circuit: nb(`Figure 2 · ${ATT.length} demandes sur quatre semaines, trois circuits. Réponses avant le départ / demandes encore ouvertes / attente la plus longue en jours ouvrés · ${listCircuit('fr')}. Exemple construit.`),
    fete: nb(`Figure 3 · Un congé du ${CONGE[0]} au ${CONGE.at(-1)} mars 2027 et l’Aïd El Fitr. Jours comptés · ${listFete('fr')}. Exemple construit, règle inventée ; dates de fête : page des jours fériés.`),
    ligne: nb(`Figure 4 · Le relevé de F en ${LIGNES.length} lignes. Ligne : solde/disponible, en jours · ${listLigne('fr')}. Exemple construit ; les jours ajoutés ne sont pas un droit.`),
    voit: nb(`Figure 5 · ${IN.length} informations sur une absence, ${QUI.length} points de vue. Informations lisibles · ${listVoit('fr')}. Exemple construit, partage à faire valider par un juriste.`),
  },
  en: {
    jeudi: `Figure 1 · ${TEAM.length} people, ${POSTES.length} posts, ${JR.length} working days, ${DEM.length} requests. Posts below their minimum out of ${POSTESJOUR} · ${listJeudi('en')}. Constructed example, every way of assigning people tried.`,
    circuit: `Figure 2 · ${ATT.length} requests over four weeks, three routes. Answers before the leave / requests still open / longest wait in working days · ${listCircuit('en')}. Constructed example.`,
    fete: `Figure 3 · Leave from ${CONGE[0]} to ${CONGE.at(-1)} March 2027 and Eid al-Fitr. Days counted · ${listFete('en')}. Constructed example, invented rule; feast dates: public holidays page.`,
    ligne: `Figure 4 · The ledger of F in ${LIGNES.length} lines. Line: balance/available, in days · ${listLigne('en')}. Constructed example; the days added are not an entitlement.`,
    voit: `Figure 5 · ${IN.length} pieces of information about one absence, ${QUI.length} points of view. Pieces that can be read · ${listVoit('en')}. Constructed example, sharing to be validated by a lawyer.`,
  },
  ar: {
    jeudi: `الشكل 1 · ثمانية أشخاص، وثلاثة مناصب، وخمسة أيام عمل، وستة طلبات. المناصب تحت حدّها الأدنى من أصل ${POSTESJOUR} · ${listJeudi('ar')}. مثال مركّب، جُرّبت فيه كل طرق التوزيع.`,
    circuit: `الشكل 2 · ${ATT.length} طلباً على أربعة أسابيع، وثلاثة مسارات. أجوبة قبل العطلة / طلبات ما زالت مفتوحة / أطول انتظار بأيام العمل · ${listCircuit('ar')}. مثال مركّب.`,
    fete: `الشكل 3 · عطلة من ${CONGE[0]} إلى ${CONGE.at(-1)} مارس 2027 وعيد الفطر. الأيام المحسوبة · ${listFete('ar')}. الشركة والقاعدة مخترعتان في هذا المثال المركّب، وتواريخ العيد من صفحة العطل الرسمية.`,
    ligne: `الشكل 4 · سجل F في ${LIGNES.length} سطراً. السطر: الرصيد/المتاح، بالأيام · ${listLigne('ar')}. مثال مركّب، والأيام المضافة ليست حقاً.`,
    voit: `الشكل 5 · عشر معلومات عن غياب واحد، وأربع زوايا نظر. المعلومات المقروءة · ${listVoit('ar')}. مثال مركّب، والتوزيع يُعرض على محامٍ.`,
  },
};
const DRAW = { jeudi: [jeudi, jeudiControls], circuit: [circuit, circuitControls], fete: [fete, feteControls], ligne: [ligne, ligneControls], voit: [voit, voitControls] };
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: Object.fromEntries(Object.entries(DRAW).map(([k, [svg, controls]]) => [k, { svg: svg(e[k], rtl), caption: t[k], alt: e[k].alt, controls: controls(locale) }])),
  };
}
