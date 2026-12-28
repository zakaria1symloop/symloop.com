import { coverArt, preuves, plans, copies, tri, temps, preuvesControls, plansControls, copiesControls, triControls, tempsControls, STRINGS as SS } from './custom/mouvement.mjs';
import { PR, QU, PARTS, PLANS, LI, REM, TR, BIB, MO, listPreuves, listPlans, listCopies, listTri, listTemps } from './custom/mouvement-strings.mjs';
export const slug = 'audit-de-code-source-application-algerie-2027-garder-reparer-ou-reecrire-preuves-a-demander';
// every number of a caption comes from the functions that draw the figure
const N = '\u00a0'; const nb = (s) => s.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`);
const T = {
  fr: {
    preuves: nb(`Figure 1 · ${PR.length} preuves, ${QU.length} questions. Nombre de preuves vues, puis questions répondues / encore ouvertes · ${listPreuves('fr')}. Exemple construit.`),
    plans: nb(`Figure 2 · ${PARTS.length} parties d’une application, ${PLANS.length} plans. Plan, puis parties traitées / incidents situés là / règles à écrire avant / parties gelées ensemble · ${listPlans('fr')}. Exemple construit.`),
    copies: nb(`Figure 3 · Une règle écrite dans ${LI.min} à ${LI.max} endroits, changée six fois en un an. Endroits, puis retouches / vérifications / écrans différents · ${listCopies('fr')}. Exemple construit.`),
    tri: nb(`Figure 4 · ${REM.length} remarques, ${TR.length} questions pour les ordonner. Questions cochées, puis maintenant / en passant / laissées · ${listTri('fr')}. Exemple construit.`),
    temps: nb(`Figure 5 · ${BIB.length} bibliothèques, ${MO.max} mois sans mise à jour. Mois, puis à jour / en retard / avis connu / plus entretenues · ${listTemps('fr')}. Exemple construit.`),
  },
  en: {
    preuves: `Figure 1 · ${PR.length} proofs, ${QU.length} questions. Number of proofs seen, then questions answered / still open · ${listPreuves('en')}. Constructed example.`,
    plans: `Figure 2 · ${PARTS.length} parts of an application, ${PLANS.length} plans. Plan, then parts treated / incidents located there / rules to write first / parts frozen together · ${listPlans('en')}. Constructed example.`,
    copies: `Figure 3 · One rule written in ${LI.min} to ${LI.max} places, changed six times in a year. Places, then edits / checks / screens that differ · ${listCopies('en')}. Constructed example.`,
    tri: `Figure 4 · ${REM.length} remarks, ${TR.length} questions to put them in order. Questions ticked, then now / when working there / left alone · ${listTri('en')}. Constructed example.`,
    temps: `Figure 5 · ${BIB.length} libraries, ${MO.max} months without an update. Month, then up to date / behind / known notice / no longer maintained · ${listTemps('en')}. Constructed example.`,
  },
  ar: {
    preuves: `الشكل 1 · ثمانية أدلة، و${QU.length} سؤالاً. عدد الأدلة التي رأيتها، ثم أسئلة أُجيب عنها / ما زالت مفتوحة · ${listPreuves('ar')}. مثال مركّب.`,
    plans: `الشكل 2 · عشرة أجزاء من تطبيق، وأربع خطط. الخطة، ثم الأجزاء المعنيّة / الحوادث الواقعة فيها / القواعد التي تُكتب قبل البدء / الأجزاء المجمّدة معاً · ${listPlans('ar')}. مثال مركّب.`,
    copies: `الشكل 3 · قاعدة مكتوبة في موضع واحد إلى تسعة مواضع، تغيّرت ست مرات في سنة. المواضع، ثم التعديلات / المراجعات / الشاشات المختلفة · ${listCopies('ar')}. مثال مركّب.`,
    tri: `الشكل 4 · ${REM.length} ملاحظة، وخمسة أسئلة لترتيبها. الأسئلة المحدَّدة، ثم الآن / عند العمل في الجزء / تُترك · ${listTri('ar')}. مثال مركّب.`,
    temps: `الشكل 5 · ${BIB.length} مكتبة برمجية، و${MO.max} شهراً دون تحديث. الشهر، ثم محدَّثة / متأخرة / تنبيه أمني معروف / لم تعد مُصانة · ${listTemps('ar')}. مثال مركّب.`,
  },
};
const DRAW = { preuves: [preuves, preuvesControls], plans: [plans, plansControls], copies: [copies, copiesControls], tri: [tri, triControls], temps: [temps, tempsControls] };
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: Object.fromEntries(Object.entries(DRAW).map(([k, [svg, controls]]) => [k, { svg: svg(e[k], rtl), caption: t[k], alt: e[k].alt, controls: controls(locale) }])),
  };
}
