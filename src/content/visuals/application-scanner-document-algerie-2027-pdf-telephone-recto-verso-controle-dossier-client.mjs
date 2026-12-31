import { coverArt, cadre, controle, couleurs, classement, envoi, cadreControls, controleControls, couleursControls, classementControls, envoiControls, STRINGS as SS } from './custom/chambre-noire.mjs';
import { ND, listCadre, listControle, listCouleurs, listClassement, listEnvoi } from './custom/chambre-noire-strings.mjs';
export const slug = 'application-scanner-document-algerie-2027-pdf-telephone-recto-verso-controle-dossier-client';
// every number of a caption comes from the functions that draw the figure
const N = '\u00a0'; const nb = (s) => s.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`);
const T = {
  fr: {
    cadre: nb(`Figure 1 · Page A4, photo de 3024 sur 4032 pixels. Part de la hauteur en % : points par pouce/pixels pour une lettre en corps 8 · ${listCadre('fr')}. Calcul réel.`),
    controle: nb(`Figure 2 · Les 40 mêmes pages. Bonnes dès la première photo/reprises sur place/refusées au bureau · ${listControle('fr')}. Exemple construit.`),
    couleurs: nb(`Figure 3 · Un envoi de 12 pages. Mo/marques visibles sur 9 · ${listCouleurs('fr')}. Exemple construit.`),
    classement: nb(`Figure 4 · Douze questions du bureau sur 600 scans. Tout de suite/plusieurs fichiers ouverts/sans réponse · ${listClassement('fr')}. Exemple construit.`),
    envoi: nb(`Figure 5 · ${ND} envois avec un défaut, rangés par le contrôle qui le voit · ${listEnvoi('fr')}. Exemple construit.`),
  },
  en: {
    cadre: `Figure 1 · A4 page, photo of 3024 by 4032 pixels. Share of the height in %: dots per inch/pixels for an 8-point letter · ${listCadre('en')}. Real arithmetic.`,
    controle: `Figure 2 · The same 40 pages. Good from the first photo/retaken at the table/refused at the office · ${listControle('en')}. Constructed example.`,
    couleurs: `Figure 3 · A file of 12 pages. MB/marks visible out of 9 · ${listCouleurs('en')}. Constructed example.`,
    classement: `Figure 4 · Twelve questions from the office about 600 scans. At once/several files opened/not answered · ${listClassement('en')}. Constructed example.`,
    envoi: `Figure 5 · ${ND} files with a defect, arranged by the check that sees it · ${listEnvoi('en')}. Constructed example.`,
  },
  ar: {
    cadre: `الشكل 1 · صفحة A4 في صورة عرضها 3024 وارتفاعها 4032 بكسل. النسبة من الارتفاع بالمئة: عدد النقاط في البوصة/عدد البكسلات لحرف بحجم ثماني نقاط · ${listCadre('ar')}. حساب حقيقي.`,
    controle: `الشكل 2 · الصفحات الأربعون نفسها. جيدة من الصورة الأولى/أُعيد تصويرها عند الزبون/مرفوضة في المكتب · ${listControle('ar')}. مثال مركّب.`,
    couleurs: `الشكل 3 · ملف PDF من 12 صفحة. الحجم بالميغابايت/العلامات الظاهرة من أصل تسع · ${listCouleurs('ar')}. مثال مركّب.`,
    classement: `الشكل 4 · اثنا عشر سؤالاً من المكتب عن 600 وثيقة مصوّرة. جواب فوري/بعد فتح عدة ملفات PDF/بلا جواب · ${listClassement('ar')}. مثال مركّب.`,
    envoi: `الشكل 5 · ${ND} عيباً مرتّبة حسب الفحص الذي يراها · ${listEnvoi('ar')}. مثال مركّب.`,
  },
};
const DRAW = { cadre: [cadre, cadreControls], controle: [controle, controleControls], couleurs: [couleurs, couleursControls], classement: [classement, classementControls], envoi: [envoi, envoiControls] };
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: Object.fromEntries(Object.entries(DRAW).map(([k, [svg, controls]]) => [k, { svg: svg(e[k], rtl), caption: t[k], alt: e[k].alt, controls: controls(locale) }])),
  };
}
