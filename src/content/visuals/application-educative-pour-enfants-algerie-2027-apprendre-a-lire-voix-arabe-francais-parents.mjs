import { coverArt, lecteur, erreur, seance, contenu, porte, lecteurControls, erreurControls, seanceControls, contenuControls, porteControls, STRINGS as SS } from './custom/pate-a-modeler.mjs';
import { ELEM, SE, SUITE, RE, listLecteur, listErreur, listSeance, listContenu, listPorte } from './custom/pate-a-modeler-strings.mjs';
export const slug = 'application-educative-pour-enfants-algerie-2027-apprendre-a-lire-voix-arabe-francais-parents';
// every number of a caption comes from the functions that draw the figure
const N = '\u00a0'; const nb = (s) => s.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`);
const T = {
  fr: {
    lecteur: nb(`Figure 1 · ${ELEM.length} éléments d’une application, trois lecteurs. Éléments utilisables sans aide / qui demandent un adulte / à réserver aux adultes · ${listLecteur('fr')}. Exemple construit, à essayer avec de vrais enfants.`),
    erreur: nb(`Figure 2 · Une question, quatre images, ${RE.length} règles après une erreur, et un enfant qui appuie au hasard. Appuis en moyenne · questions réussies sans savoir · questions qui reviennent · ${listErreur('fr')}. Exemple construit, calculé sur les 24 ordres possibles.`),
    seance: nb(`Figure 3 · La même suite de ${SUITE.length} activités, avec ${SE.min} à ${SE.max} minutes choisies par le parent. Minutes choisies, puis activités finies / coupées / minutes utilisées, pour l’application qui coupe à l’heure | pour celle qui finit l’activité · ${listSeance('fr')}. Exemple construit, pas un conseil sur la durée.`),
    contenu: nb(`Figure 4 · Ce qu’il faut fabriquer pour une première version. Enregistrements / dessins / éléments à relire · ${listContenu('fr')}. Exemple construit, avec les règles écrites dans la page.`),
    porte: nb(`Figure 5 · Six ajouts à une application faite seulement pour des enfants · ${listPorte('fr')}. Notre lecture des pages d’Apple et de Google, lues le 29 décembre 2026. Exemple construit.`),
  },
  en: {
    lecteur: `Figure 1 · ${ELEM.length} elements of an app, three readers. Elements usable without help / that need an adult / to keep for adults · ${listLecteur('en')}. Constructed example, to be tried with real children.`,
    erreur: `Figure 2 · One question, four pictures, ${RE.length} rules after a mistake, and a child who presses at random. Average presses · questions passed without knowing · questions that come back · ${listErreur('en')}. Constructed example, computed over the 24 possible orders.`,
    seance: `Figure 3 · The same series of ${SUITE.length} activities, with ${SE.min} to ${SE.max} minutes chosen by the parent. Minutes chosen, then activities finished / cut / minutes used, for the app that cuts on time | for the one that finishes the activity · ${listSeance('en')}. Constructed example, not advice about time.`,
    contenu: `Figure 4 · What has to be made for a first version. Recordings / drawings / items to check · ${listContenu('en')}. Constructed example, with the rules written on the page.`,
    porte: `Figure 5 · Six additions to an app made only for children · ${listPorte('en')}. Our reading of the pages of Apple and Google, read on 29 December 2026. Constructed example.`,
  },
  ar: {
    lecteur: `الشكل 1 · ${ELEM.length} عنصراً من تطبيق، وثلاثة قرّاء. عناصر تُستعمل دون مساعدة / تحتاج إلى شخص بالغ / تبقى للبالغين · ${listLecteur('ar')}. مثال مركّب، يُجرَّب مع أطفال حقيقيين.`,
    erreur: `الشكل 2 · سؤال واحد، وأربع صور، وأربع قواعد بعد الخطأ، وطفل يضغط عشوائياً. متوسط الضغطات · الأسئلة الناجحة دون معرفة الجواب · الأسئلة التي تعود · ${listErreur('ar')}. مثال مركّب، محسوب على الترتيبات الممكنة وعددها 24.`,
    seance: `الشكل 3 · السلسلة نفسها من ${SUITE.length} نشاطاً، ومدة يختارها وليّ الأمر بين خمس دقائق و${SE.max} دقيقة. الدقائق المختارة، ثم الأنشطة المنجزة / المقطوعة / الدقائق المستعملة، في التطبيق الذي يقطع عند انتهاء الوقت | ثم في الذي يُكمل النشاط · ${listSeance('ar')}. مثال مركّب، لا نصيحة في المدة.`,
    contenu: `الشكل 4 · ما يجب صنعه لنسخة أولى. التسجيلات / الرسوم / العناصر التي تُراجَع · ${listContenu('ar')}. مثال مركّب، بالقواعد المكتوبة في الصفحة.`,
    porte: `الشكل 5 · ست إضافات إلى تطبيق مخصّص للأطفال وحدهم · ${listPorte('ar')}. قراءتنا لصفحتي Apple وGoogle المقروءتين في 29 ديسمبر 2026. مثال مركّب.`,
  },
};
const DRAW = { lecteur: [lecteur, lecteurControls], erreur: [erreur, erreurControls], seance: [seance, seanceControls], contenu: [contenu, contenuControls], porte: [porte, porteControls] };
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: Object.fromEntries(Object.entries(DRAW).map(([k, [svg, controls]]) => [k, { svg: svg(e[k], rtl), caption: t[k], alt: e[k].alt, controls: controls(locale) }])),
  };
}
