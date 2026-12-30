import { coverArt, besoin, donnees, balance, gestes, vagues, besoinControls, donneesControls, balanceControls, gestesControls, vaguesControls, STRINGS as SS } from './custom/serrurier.mjs';
import { NEV, PERS, TRUEW, TOL, GESTE, DAYS, PCS, kg, words, listBesoin, listDonnees, listBalance, listGestes, listVagues } from './custom/serrurier-strings.mjs';
export const slug = 'creer-une-application-windows-algerie-2027-logiciel-pc-hors-ligne-imprimante-balance-code-barres';
// every number of a caption comes from the functions that draw the figure
const N = '\u00a0'; const nb = (s) => s.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`);
const T = {
  fr: {
    besoin: nb(`Figure 1 · Une dent taillée = un besoin coché. Formes : 1 navigateur seul, 2 application web installée, 3 page et programme d’aide, 4 programme complet. Forme la plus légère, ${listBesoin('fr')}. Tableau construit, défendu dans le texte.`),
    donnees: nb(`Figure 2 · Coche = le travail continue, croix = il s’arrête, perd des ventes ou se trompe. Un événement à la fois, une copie chaque soir. Cas où l’on continue, sur ${NEV}, ${listDonnees('fr')}. Tableau construit, expliqué dans le texte.`),
    balance: nb(`Figure 3 · ${PERS} lectures par seconde, vrai poids ${kg('fr', TRUEW)} kg, accord à ${kg('fr', TOL)} kg près. Lectures de suite, puis poids accepté en kg / erreur en g / attente en s, ${listBalance('fr')}. Lectures inventées, exemple construit.`),
    gestes: nb(`Figure 4 · Hypothèse : ${GESTE} s de fenêtre par ticket. Tickets par jour, puis temps par jour / temps sur ${DAYS} jours à la minute près, ${listGestes('fr')}. Exemple construit.`),
    vagues: nb(`Figure 5 · ${PCS} postes, une vague par jour ouvré, chaque vague deux fois plus grande. Première vague, puis vagues / jour où tous sont à jour, ${listVagues('fr')}. Exemple construit.`),
  },
  en: {
    besoin: `Figure 1 · One tooth cut = one need ticked. Forms: 1 browser alone, 2 installed web app, 3 page and helper program, 4 full program. Lightest form, ${listBesoin('en')}. Constructed table, defended in the text.`,
    donnees: `Figure 2 · Tick = the work goes on, cross = it stops, loses sales or gets it wrong. One event at a time, one copy every evening. Cases in which the work goes on, out of ${NEV}, ${listDonnees('en')}. Constructed table, explained in the text.`,
    balance: `Figure 3 · ${PERS} readings a second, true weight ${kg('en', TRUEW)} kg, agreement within ${kg('en', TOL)} kg. Readings in a row, then weight accepted in kg / error in g / wait in s, ${listBalance('en')}. Invented readings, constructed example.`,
    gestes: `Figure 4 · Assumption: ${GESTE} s of window per ticket. Tickets per day, then time per day / time over ${DAYS} days to the nearest minute, ${listGestes('en')}. Constructed example.`,
    vagues: `Figure 5 · ${PCS} PCs, one wave per working day, each wave twice as large. First wave, then waves / day on which all are up to date, ${listVagues('en')}. Constructed example.`,
  },
  ar: {
    besoin: `الشكل 1 · كل سنّ منحوتة حاجة مختارة. الأشكال: 1 متصفح وحده، 2 تطبيق ويب مثبّت، 3 صفحة وبرنامج مساعد، 4 برنامج كامل. أخف شكل، ${listBesoin('ar')}. جدول مركّب نشرحه في النص.`,
    donnees: `الشكل 2 · علامة صح: يستمر العمل. علامة خطأ: يتوقف أو تضيع مبيعات أو يقع خطأ. حدث واحد في كل مرة، ونسخة كل مساء. الحالات التي يستمر فيها العمل من ${NEV}، ${listDonnees('ar')}. جدول مركّب ومشروح في النص.`,
    balance: `الشكل 3 · ${PERS} قراءات في الثانية، والوزن الحقيقي ${kg('ar', TRUEW)} كغ، والتقارب في حدود ${kg('ar', TOL)} كغ. القراءات المتتالية، ثم الوزن المقبول بالكيلوغرام / الخطأ بالغرام / الانتظار بالثواني، ${listBalance('ar')}. قراءات مخترعة، مثال مركّب.`,
    gestes: `الشكل 4 · الافتراض: ${words.sAr(GESTE)} للنافذة مع كل تذكرة. التذاكر في اليوم، ثم الوقت في اليوم / الوقت في ${DAYS} يوماً بالتقريب إلى الدقيقة، ${listGestes('ar')}. مثال مركّب.`,
    vagues: `الشكل 5 · ${PCS} حاسوباً، ودفعة في كل يوم عمل، وكل دفعة ضعف السابقة. الدفعة الأولى، ثم الدفعات / اليوم الذي يكتمل فيه التحديث، ${listVagues('ar')}. مثال مركّب.`,
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      besoin: { svg: besoin(e.besoin, rtl), caption: t.besoin, alt: e.besoin.alt, controls: besoinControls(locale) },
      donnees: { svg: donnees(e.donnees, rtl), caption: t.donnees, alt: e.donnees.alt, controls: donneesControls(locale) },
      balance: { svg: balance(e.balance, rtl), caption: t.balance, alt: e.balance.alt, controls: balanceControls(locale) },
      gestes: { svg: gestes(e.gestes, rtl), caption: t.gestes, alt: e.gestes.alt, controls: gestesControls(locale) },
      vagues: { svg: vagues(e.vagues, rtl), caption: t.vagues, alt: e.vagues.alt, controls: vaguesControls(locale) },
    },
  };
}
