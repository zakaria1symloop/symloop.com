import { coverArt, voies, besoins, verger, source, semis, voiesControls, besoinsControls, vergerControls, sourceControls, semisControls, STRINGS as SS } from './custom/site-en-application.mjs';
export const slug = 'transformer-un-site-web-en-application-mobile-algerie-2027-webview-pwa-android-iphone';
const T = {
  fr: {
    voies: 'Figure 1 · Quatre façons de passer du site à l’application, les mêmes racines. Raccourci et site en boîte : 6 écrans du site, 0 nouveau. Application mixte : 4 et 2. Vraie application : 0 et 6. Exemple construit : pépinière et écrans inventés.',
    besoins: 'Figure 2 · Six besoins, chacun avec le numéro de la première façon qui le couvre. Le plus grand numéro coché donne la façon la plus légère qui suffit. Exemple construit : règle écrite pour cette page.',
    verger: 'Figure 3 · Cinq moments au verger, un site en boîte et une vraie application côte à côte : première ouverture, pas de réseau, bouton retour, réservation, lien reçu. Exemple construit.',
    source: 'Figure 4 · Changer un prix ou un conseil : avec un seul serveur, on écrit une fois et tout suit ; avec trois copies, on écrit trois fois. 2 × 1 = 2, 2 × 3 = 6. Exemple construit.',
    semis: 'Figure 5 · Cent visiteurs dans un plateau de semis. Si 30 reviennent chaque semaine, 30 ÷ 2 = 15 installent et 100 − 30 = 70 gardent le site. Exemple construit : nombres et règle inventés.',
  },
  en: {
    voies: 'Figure 1 · Four ways to go from the website to an app, the same roots. Shortcut and website in a box: 6 screens from the website, 0 new. Mixed app: 4 and 2. Real app: 0 and 6. Constructed example: invented nursery and screens.',
    besoins: 'Figure 2 · Six needs, each with the number of the first way that covers it. The largest number ticked gives the lightest way that is enough. Constructed example: a rule written for this page.',
    verger: 'Figure 3 · Five moments in the orchard, a website in a box and a real app side by side: first opening, no network, back button, reservation, link received. Constructed example.',
    source: 'Figure 4 · Changing a price or a piece of advice: with one server, you write once and everything follows; with three copies, you write three times. 2 × 1 = 2, 2 × 3 = 6. Constructed example.',
    semis: 'Figure 5 · A hundred visitors in a seed tray. If 30 come back every week, 30 ÷ 2 = 15 install and 100 − 30 = 70 keep the website. Constructed example: invented numbers and rule.',
  },
  ar: {
    voies: 'الشكل 1 · أربع طرق للانتقال من الموقع إلى التطبيق والجذور نفسها. الاختصار والموقع في علبة: 6 شاشات من الموقع و0 جديدة. التطبيق المختلط: 4 و2. التطبيق الحقيقي: 0 و6. مثال مركّب: المشتلة والشاشات من الخيال.',
    besoins: 'الشكل 2 · ست حاجات، ولكل منها رقم أول طريقة تغطّيها. أكبر رقم مختار يعطي أخفّ طريقة تكفي. مثال مركّب: قاعدة كُتبت لهذه الصفحة.',
    verger: 'الشكل 3 · خمس لحظات في البستان، موقع في علبة وتطبيق حقيقي جنباً إلى جنب: أول فتح، ولا شبكة، وزر الرجوع، والحجز، ورابط مستلَم. مثال مركّب.',
    source: 'الشكل 4 · تغيير سعر أو نصيحة: مع خادم واحد نكتب مرّة ويتبع كل شيء، ومع ثلاث نسخ نكتب ثلاث مرّات. 2 × 1 = 2، و2 × 3 = 6. مثال مركّب.',
    semis: 'الشكل 5 · مئة زائر في صينية بذور. إذا عاد 30 كل أسبوع فإن 30 ÷ 2 = 15 يثبّتون، و100 − 30 = 70 يبقى لهم الموقع. مثال مركّب: الأعداد والقاعدة من الخيال.',
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      voies: { svg: voies(e.voies, rtl), caption: t.voies, alt: e.voies.alt, controls: voiesControls(locale) },
      besoins: { svg: besoins(e.besoins, rtl), caption: t.besoins, alt: e.besoins.alt, controls: besoinsControls(locale) },
      verger: { svg: verger(e.verger, rtl), caption: t.verger, alt: e.verger.alt, controls: vergerControls(locale) },
      source: { svg: source(e.source, rtl), caption: t.source, alt: e.source.alt, controls: sourceControls(locale) },
      semis: { svg: semis(e.semis, rtl), caption: t.semis, alt: e.semis.alt, controls: semisControls(locale) },
    },
  };
}
