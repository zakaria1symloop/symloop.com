import { coverArt, finesse, tiroir, plateau, maree, portes, finesseControls, tiroirControls, plateauControls, mareeControls, portesControls, STRINGS as SS } from './custom/coquillier.mjs';
import { nf, MM, NDOC, OCC, SIGNS, LET, BOOK, HEAVY, LIGHT, MBIT, WHOLE, WAIT, DOORS, listFinesse, listTiroir, listPlateau, listMaree, listPortes } from './custom/coquillier-strings.mjs';
export const slug = 'creer-une-bibliotheque-numerique-algerie-2027-numeriser-livres-pdf-recherche-lecture-en-ligne';
// every number of a caption comes from the functions that draw the figure
const N = '\u00a0'; const nb = (s) => s.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`);
const T = {
  fr: {
    finesse: nb(`Figure 1 · Un carreau = un pixel. Page A4, lettre de ${nf('fr', MM)} mm. Points par pouce, puis pixels de la page / Mo en couleur avant compression / pixels de haut pour la lettre, ${listFinesse('fr')}. Calcul, lettre construite pour l’exemple.`),
    tiroir: nb(`Figure 2 · Un coquillage debout = un document trouvé, un coquillage retourné = un document introuvable. Trouvés sur ${NDOC} avec un seul travail coché, ${listTiroir('fr')}. Les cinq ensemble : ${NDOC}. Exemple construit.`),
    plateau: nb(`Figure 3 · Page de ${nf('fr', SIGNS)} caractères, mot de ${LET} lettres écrit ${OCC} fois. Caractères lus juste, puis erreurs par page / passages trouvés, ${listPlateau('fr')}. Exemple construit, erreurs au hasard.`),
    maree: nb(`Figure 4 · Livre de ${BOOK} pages, ${MBIT} Mbit/s, ${nf('fr', HEAVY)} Mo par page dans le fichier entier, ${nf('fr', LIGHT)} Mo par page préparée. Pages ouvertes, puis Mo / secondes, ${listMaree('fr')}. Fichier entier : ${WHOLE} Mo, ${WAIT} secondes, toujours. Exemple construit.`),
    portes: nb(`Figure 5 · Un tiroir ouvert = une porte ouverte. Portes ouvertes sur ${DOORS.length}, ${listPortes('fr')}. Exemple construit, les vraies règles viennent de l’accord reçu.`),
  },
  en: {
    finesse: `Figure 1 · One square = one pixel. A4 page, letter of ${nf('en', MM)} mm. Dots per inch, then pixels of the page / MB in colour before compression / height of the letter in pixels, ${listFinesse('en')}. Computed, letter constructed for the example.`,
    tiroir: `Figure 2 · A standing shell = a document found, a shell face down = a document that cannot be found. Found out of ${NDOC} with one single job ticked, ${listTiroir('en')}. All five together: ${NDOC}. Constructed example.`,
    plateau: `Figure 3 · A page of ${nf('en', SIGNS)} characters, a word of ${LET} letters written ${OCC} times. Characters read correctly, then errors per page / passages found, ${listPlateau('en')}. Constructed example, errors at random.`,
    maree: `Figure 4 · A book of ${BOOK} pages, ${MBIT} Mbit/s, ${nf('en', HEAVY)} MB a page in the whole file, ${nf('en', LIGHT)} MB for a prepared page. Pages opened, then MB / seconds, ${listMaree('en')}. Whole file: ${WHOLE} MB, ${WAIT} seconds, always. Constructed example.`,
    portes: `Figure 5 · An open drawer = an open door. Doors open out of ${DOORS.length}, ${listPortes('en')}. Constructed example, the real rules come from the permission received.`,
  },
  ar: {
    finesse: `الشكل 1 · المربع الواحد بكسل واحد. صفحة A4 وحرف ارتفاعه ${MM} مم. نقطة في البوصة، ثم بكسلات الصفحة / ميغابايت بالألوان قبل الضغط / ارتفاع الحرف بالبكسل، ${listFinesse('ar')}. حساب، والحرف مركّب للمثال.`,
    tiroir: `الشكل 2 · الصدفة القائمة وثيقة موجودة، والصدفة المقلوبة وثيقة لا نجدها. الموجود من ${NDOC} حين يُؤشَّر عمل واحد فقط، ${listTiroir('ar')}. والخمسة معاً: ${NDOC}. مثال مركّب.`,
    plateau: `الشكل 3 · صفحة من ${nf('ar', SIGNS)} حرف، وكلمة من ${LET} أحرف مكتوبة ${OCC} مرة. الأحرف المقروءة قراءة صحيحة، ثم الأخطاء في الصفحة / المواضع الموجودة، ${listPlateau('ar')}. مثال مركّب، والأخطاء عشوائية.`,
    maree: `الشكل 4 · كتاب من ${BOOK} صفحة، واتصال ${MBIT} ميغابت في الثانية، و${HEAVY} ميغابايت للصفحة في الملف الكامل، و${LIGHT} ميغابايت للصفحة المحضَّرة. الصفحات المفتوحة، ثم ميغابايت / ثوانٍ، ${listMaree('ar')}. الملف الكامل: ${WHOLE} ميغابايت و${WAIT} ثانية، دائماً. مثال مركّب.`,
    portes: `الشكل 5 · الدرج المفتوح باب مفتوح. الأبواب المفتوحة من ${DOORS.length}، ${listPortes('ar')}. مثال مركّب، والقواعد الحقيقية تأتي من الإذن الذي وصلك.`,
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      finesse: { svg: finesse(e.finesse, rtl), caption: t.finesse, alt: e.finesse.alt, controls: finesseControls(locale) },
      tiroir: { svg: tiroir(e.tiroir, rtl), caption: t.tiroir, alt: e.tiroir.alt, controls: tiroirControls(locale) },
      plateau: { svg: plateau(e.plateau, rtl), caption: t.plateau, alt: e.plateau.alt, controls: plateauControls(locale) },
      maree: { svg: maree(e.maree, rtl), caption: t.maree, alt: e.maree.alt, controls: mareeControls(locale) },
      portes: { svg: portes(e.portes, rtl), caption: t.portes, alt: e.portes.alt, controls: portesControls(locale) },
    },
  };
}
