import { coverArt, formes, roles, double, lourd, tranches, formesControls, rolesControls, doubleControls, lourdControls, tranchesControls, STRINGS as SS } from './custom/application-web.mjs';
export const slug = 'creer-une-application-web-algerie-2027-site-ou-application-comptes-roles-donnees-mise-en-ligne';
const iso = (x) => '\u2066' + x + '\u2069';
const T = {
  fr: {
    formes: 'Figure 1 · Quatre besoins, trois formes, une seule base. Activez un besoin : un câble le relie au site web, à l’application web ou à l’application mobile. Exemple construit, simplifié.',
    roles: 'Figure 2 · La même mini-pelle MP-04 sur cinq écrans : comptoir, atelier, chauffeur, gérant, client. Chacun voit ce qui sert à son travail, et rien de plus. Exemple construit : machine, agences et personnes inventées.',
    double: 'Figure 3 · Deux agences, une machine, cinq moments possibles pour le second clic. La base accepte une seule demande par machine et par jour, puis propose MP-07. Exemple construit : heures et machines inventées.',
    lourd: 'Figure 4 · Une caisse pour 100 ko, un carré pour une seconde. Une page de 500 lignes à 2 ko pèse 1 000 ko : 16 s à 500 kb/s, 4 s à 2 000 kb/s, 1 s à 8 000 kb/s. Exemple construit : transfert seul.',
    tranches: 'Figure 5 · Le même nombre de cases, posées par couches ou par tranches. À la démonstration 3 : 3 × 3 = 9 cases de chaque côté, 0 travail utilisable à gauche, 3 à droite. Exemple construit : aucun projet réel.',
  },
  en: {
    formes: 'Figure 1 · Four needs, three forms, a single database. Switch on a need: a cable links it to the website, the web application or the mobile app. Constructed, simplified example.',
    roles: 'Figure 2 · The same mini-excavator MP-04 on five screens: counter, workshop, driver, manager, customer. Each person sees what their job needs, and nothing more. Constructed example: invented machine, branches and people.',
    double: 'Figure 3 · Two branches, one machine, five possible moments for the second click. The database accepts one request per machine and per day, then offers MP-07. Constructed example: invented times and machines.',
    lourd: 'Figure 4 · One crate for 100 KB, one square for one second. A page of 500 rows of 2 KB weighs 1,000 KB: 16 s at 500 kb/s, 4 s at 2,000 kb/s, 1 s at 8,000 kb/s. Constructed example: transfer only.',
    tranches: 'Figure 5 · The same number of boxes, placed by layers or by slices. At demo 3: 3 × 3 = 9 boxes on each side, 0 usable jobs on the left, 3 on the right. Constructed example: no real project.',
  },
  ar: {
    formes: `الشكل ${iso(1)} · أربع حاجات وثلاثة أشكال وقاعدة بيانات واحدة. فعّلوا حاجة: يصلها سلك بموقع الويب أو تطبيق الويب أو تطبيق الهاتف. مثال مركّب ومبسّط.`,
    roles: `الشكل ${iso(2)} · الحفّارة نفسها ${iso('MP-04')} على خمس شاشات: الاستقبال والورشة والسائق والمسيّر والزبون. يرى كل واحد ما يحتاجه عمله ولا شيء غيره. مثال مركّب: الآلة والفرعان والأشخاص من الخيال.`,
    double: `الشكل ${iso(3)} · فرعان وآلة واحدة وخمس لحظات ممكنة للنقرة الثانية. تقبل قاعدة البيانات طلباً واحداً لكل آلة في كل يوم، ثم تقترح ${iso('MP-07')}. مثال مركّب: الأوقات والآلات من الخيال.`,
    lourd: `الشكل ${iso(4)} · صندوق لكل ${iso('100 KB')} ومربّع لكل ثانية. صفحة من ${iso(500)} سطر، ووزن السطر ${iso('2 KB')}، تزن ${iso('1,000 KB')}. الانتظار بالثواني: ${iso(16)} بسرعة ${iso('500 kb/s')}، و${iso(4)} بسرعة ${iso('2,000 kb/s')}، و${iso(1)} بسرعة ${iso('8,000 kb/s')}. مثال مركّب: النقل وحده.`,
    tranches: `الشكل ${iso(5)} · عدد الخانات نفسه، بالطبقات أو بالشرائح. في العرض ${iso(3)} يكون عدد الخانات في كل جهة ${iso('3 × 3 = 9')}: لا عمل صالحاً للاستعمال بالطبقات، وثلاثة أعمال بالشرائح. مثال مركّب: لا مشروع حقيقي.`,
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      formes: { svg: formes(e.formes, rtl), caption: t.formes, alt: e.formes.alt, controls: formesControls(locale) },
      roles: { svg: roles(e.roles, rtl), caption: t.roles, alt: e.roles.alt, controls: rolesControls(locale) },
      double: { svg: double(e.double, rtl), caption: t.double, alt: e.double.alt, controls: doubleControls(locale) },
      lourd: { svg: lourd(e.lourd, rtl), caption: t.lourd, alt: e.lourd.alt, controls: lourdControls(locale) },
      tranches: { svg: tranches(e.tranches, rtl), caption: t.tranches, alt: e.tranches.alt, controls: tranchesControls(locale) },
    },
  };
}
