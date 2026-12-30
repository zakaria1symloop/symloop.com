import { coverArt, tableau, enseigne, hauteur, retour, silence, tableauControls, enseigneControls, hauteurControls, retourControls, silenceControls, STRINGS as SS } from './custom/gare-hall.mjs';
import { READ1, WPS, NP, PP, BAND, N12, HOURS, SIGN, MISS, words, listTableau, listTableauAr, listEnseigne, listReach, listHauteur, listRetour, listSilence } from './custom/gare-hall-strings.mjs';
export const slug = 'borne-interactive-algerie-2027-borne-tactile-accueil-application-kiosque-logiciel-libre-service';
// every number of a caption comes from the functions that draw the figure
const N = '\u00a0'; const nb = (s) => s.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`).replace(/(\d) (h|min|s|cm)(?![\wé’])/g, `$1${N}$2`);
const T = {
  fr: {
    tableau: nb(`Figure 1 · Personnes par jour × secondes au guichet × part qui finit seule à la borne = minutes rendues · ${listTableau('fr')}. Chaque bouton ajoute ${String(READ1).replace('.', ',')} s de lecture à toute personne qui se sert de la borne. Hypothèses d’un exemple construit.`),
    enseigne: nb(`Figure 2 · ${WPS} mots lus par seconde. Mots, puis secondes de lecture / personnes encore là sur ${NP} · ${listEnseigne('fr')}. Patiences inventées, exemple construit.`),
    hauteur: nb(`Figure 3 · Portée confortable en cm · ${listReach('fr')}. Hauteur du bouton en cm, puis personnes qui l’atteignent sur ${PP.length} · ${listHauteur('fr')}. Bande commune : ${BAND[0]} à ${BAND[1]} cm. Exemple construit, à mesurer chez vous.`),
    retour: nb(`Figure 4 · Secondes avant le retour à zéro, puis personnes coupées / écrans vus par la personne suivante, sur ${N12} · ${listRetour('fr')}. Listes inventées, exemple construit.`),
    silence: nb(`Figure 5 · Heures hors service sur ${HOURS} h d’ouverture · ${listSilence('fr')}. Signe toutes les ${SIGN} minutes, message après ${MISS} signes manquants. Règles dans le texte, exemple construit.`),
  },
  en: {
    tableau: `Figure 1 · People per day × seconds at the desk × share that finishes alone at the kiosk = minutes given back · ${listTableau('en')}. Each button adds ${READ1} s of reading for every person who uses the kiosk. Assumptions of a constructed example.`,
    enseigne: `Figure 2 · ${WPS} words read per second. Words, then seconds of reading / people still there out of ${NP} · ${listEnseigne('en')}. Invented patience, constructed example.`,
    hauteur: `Figure 3 · Comfortable reach in cm · ${listReach('en')}. Height of the button in cm, then people who reach it out of ${PP.length} · ${listHauteur('en')}. Shared band: ${BAND[0]} to ${BAND[1]} cm. Constructed example, to be measured at your place.`,
    retour: `Figure 4 · Seconds before going back to zero, then people cut off / screens seen by the next person, out of ${N12} · ${listRetour('en')}. Invented lists, constructed example.`,
    silence: `Figure 5 · Hours out of order in ${HOURS} opening hours · ${listSilence('en')}. A sign every ${SIGN} minutes, a message after ${MISS} missing signs. Rules in the text, constructed example.`,
  },
  ar: {
    tableau: `الشكل 1 · لكل طلب: الأشخاص في اليوم / الثواني في المكتب / نسبة من ينهي وحده أمام الكشك / الدقائق المستعادة · ${listTableauAr}. وكل زر يضيف ${words.sAr(READ1)} من القراءة لكل من يستعمل الكشك. افتراضات في مثال مركّب.`,
    enseigne: `الشكل 2 · سرعة القراءة ${words.wAr(WPS)} في الثانية. عدد الكلمات، ثم ثواني القراءة / من بقي من ${NP} · ${listEnseigne('ar')}. الصبر مخترع، والمثال مركّب.`,
    hauteur: `الشكل 3 · مدى اليد المريح بالسنتيمتر · ${listReach('ar')}. ارتفاع الزر بالسنتيمتر، ثم عدد من يبلغه من ${PP.length} · ${listHauteur('ar')}. النطاق المشترك: من ${BAND[0]} إلى ${BAND[1]} سم. مثال مركّب، قِسه عندك.`,
    retour: `الشكل 4 · الثواني قبل العودة إلى الصفر، ثم من قُطع عليهم / الشاشات التي رآها الشخص التالي، من ${N12} · ${listRetour('ar')}. قوائم مخترعة، مثال مركّب.`,
    silence: `الشكل 5 · مدة التوقف، ومجموع ساعات الفتح ${HOURS} · ${listSilence('ar')}. إشارة كل ${words.mAr(SIGN)}، ورسالة بعد غياب إشارتين. القواعد في النص، والمثال مركّب.`,
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      tableau: { svg: tableau(e.tableau, rtl), caption: t.tableau, alt: e.tableau.alt, controls: tableauControls(locale) },
      enseigne: { svg: enseigne(e.enseigne, rtl), caption: t.enseigne, alt: e.enseigne.alt, controls: enseigneControls(locale) },
      hauteur: { svg: hauteur(e.hauteur, rtl), caption: t.hauteur, alt: e.hauteur.alt, controls: hauteurControls(locale) },
      retour: { svg: retour(e.retour, rtl), caption: t.retour, alt: e.retour.alt, controls: retourControls(locale) },
      silence: { svg: silence(e.silence, rtl), caption: t.silence, alt: e.silence.alt, controls: silenceControls(locale) },
    },
  };
}
