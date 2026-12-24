import { coverArt, annee, fils, tambours, ruban, portes, anneeControls, filsControls, tamboursControls, rubanControls, portesControls, STRINGS as SS } from './custom/application-iphone.mjs';
export const slug = 'creer-une-application-iphone-algerie-2027-ecran-verrouille-widget-face-id-testflight-app-store';
const T = {
  fr: {
    annee: 'Figure 1 · Une année de mariée en cinq moments : un lien en mars, une notification en mai, un widget en juin, des photos privées en juillet, une activité en direct en août. L’application n’est presque jamais ouverte. Exemple construit : atelier, mariée et dates inventés.',
    fils: 'Figure 2 · Cinq messages possibles, cinq fils. Sans publicité, tout est vu à temps. Avec une publicité, la mariée met l’application en silence. Avec deux, elle coupe tout. Exemple construit : règle inventée pour l’explication.',
    tambours: 'Figure 3 · Ce que l’application demande et ce qu’elle reçoit : toute la photothèque, 12 photos ; le sélecteur du système, 3 photos ; l’appareil photo, 1 photo ; Face ID, un oui ou un non. Exemple construit.',
    ruban: 'Figure 4 · La même version donnée le 24 avril de trois façons. Compte gratuit : 7 jours. TestFlight : 90 jours, jusqu’au 23 juillet. Le mariage est au jour 120, le 22 août. Exemple construit : dates inventées, limites lues chez Apple en décembre 2026.',
    portes: 'Figure 5 · Cinq portes : App Store public, App Store par lien, application sur mesure, TestFlight, page web privée. Qui entre, qui contrôle, pour quel usage. Exemple construit, règles lues en décembre 2026.',
  },
  en: {
    annee: 'Figure 1 · A bride’s year in five moments: a link in March, a notification in May, a widget in June, private photos in July, a live activity in August. The app is hardly ever opened. Constructed example: invented workshop, bride and dates.',
    fils: 'Figure 2 · Five possible messages, five threads. With no advertising, everything is seen in time. With one advertisement, the bride silences the app. With two, she turns everything off. Constructed example: a rule invented for the explanation.',
    tambours: 'Figure 3 · What the app asks for and what it receives: the whole photo library, 12 photos; the system picker, 3 photos; the camera, 1 photo; Face ID, a yes or a no. Constructed example.',
    ruban: 'Figure 4 · The same version given on 24 April in three ways. Free account: 7 days. TestFlight: 90 days, until 23 July. The wedding is on day 120, 22 August. Constructed example: invented dates, limits read on Apple’s pages in December 2026.',
    portes: 'Figure 5 · Five doors: public App Store, App Store by link, custom app, TestFlight, private web page. Who enters, who reviews, for what use. Constructed example, rules read in December 2026.',
  },
  ar: {
    annee: 'الشكل 1 · سنة عروس في خمس لحظات: رابط في مارس، وإشعار في ماي، وأداة على الشاشة في جوان، وصور خاصة في جويلية، ونشاط مباشر في أوت. ولا يكاد التطبيق يُفتح. مثال مركّب: الورشة والعروس والتواريخ من الخيال.',
    fils: 'الشكل 2 · خمس رسائل ممكنة وخمسة خيوط. دون إعلانات يُرى كل شيء في وقته. ومع إعلان واحد تجعل العروس التطبيق صامتاً. ومع إعلانين توقف كل شيء. مثال مركّب: قاعدة من الخيال للشرح.',
    tambours: 'الشكل 3 · ما يطلبه التطبيق وما يستلمه: مكتبة الصور كلها 12 صورة، ومنتقي النظام 3 صور، والكاميرا صورة واحدة، وFace ID «نعم» أو «لا». مثال مركّب.',
    ruban: 'الشكل 4 · النسخة نفسها أُعطيت يوم 24 أفريل بثلاث طرق. حساب مجاني: 7 أيام. TestFlight: 90 يوماً، حتى 23 جويلية. والعرس في اليوم 120، الموافق 22 أوت. مثال مركّب: التواريخ من الخيال والحدود من صفحات Apple في ديسمبر 2026.',
    portes: 'الشكل 5 · خمسة أبواب: App Store للعموم، وApp Store برابط، وتطبيق مخصّص، وTestFlight، وصفحة ويب خاصة. من يدخل، ومن يراجع، ولأي استعمال. مثال مركّب، والقواعد قُرئت في ديسمبر 2026.',
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      annee: { svg: annee(e.annee, rtl), caption: t.annee, alt: e.annee.alt, controls: anneeControls(locale) },
      fils: { svg: fils(e.fils, rtl), caption: t.fils, alt: e.fils.alt, controls: filsControls(locale) },
      tambours: { svg: tambours(e.tambours, rtl), caption: t.tambours, alt: e.tambours.alt, controls: tamboursControls(locale) },
      ruban: { svg: ruban(e.ruban, rtl), caption: t.ruban, alt: e.ruban.alt, controls: rubanControls(locale) },
      portes: { svg: portes(e.portes, rtl), caption: t.portes, alt: e.portes.alt, controls: portesControls(locale) },
    },
  };
}
