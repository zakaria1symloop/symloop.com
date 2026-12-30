import { coverArt, tapis, boite, portail, route, tuiles, tapisControls, boiteControls, portailControls, routeControls, tuilesControls, STRINGS as SS } from './custom/tapis-jouets.mjs';
export const slug = 'application-covoiturage-algerie-2027-creer-application-covoiturage-entreprise-entre-villes';
const T = {
  fr: {
    tapis: 'Figure 1 · Un site de 96 personnes, 62 voitures, 50 places : 62 − 50 = 12 voitures dehors. Si 6 voitures prennent chacune 2 collègues, 2 × 6 = 12 restent à la maison et 62 − 12 = 50. Exemple construit.',
    boite: 'Figure 2 · Des personnes réparties également sur 4 quartiers × 3 heures = 12 cases, puis sur 2 cases. Deux voitures de 4 par case demandent 8 × 12 = 96 personnes, ou 8 × 2 = 16. Exemple construit.',
    portail: 'Figure 3 · Mardi soir, cinq façons de rentrer. Départ imprévu : la passagère 7 le sait à 15 h 11 et part à 16 h 45, au lieu de l’apprendre au portail à 16 h 35, soit 84 minutes plus tard. Exemple construit.',
    route: 'Figure 4 · Alger, Bouira, Bordj Bou Arréridj, Sétif : 3 sièges, 3 tronçons, 6 demandes. Par tronçon, 5 acceptées et 1 en attente. Le compteur « 3 places » en refuse 2 à tort. Exemple construit.',
    tuiles: 'Figure 5 · Huit tuiles, cinq regards : 2 découvertes pour qui cherche, 6 pour la personne qui conduit, 0 pour l’employeur, 3 pour un proche, 4 après le trajet. L’adresse exacte n’est montrée à personne. Exemple construit.',
  },
  en: {
    tapis: 'Figure 1 · A site of 96 people, 62 cars, 50 places: 62 − 50 = 12 cars outside. If 6 cars each take 2 colleagues, 2 × 6 = 12 stay at home and 62 − 12 = 50. Constructed example.',
    boite: 'Figure 2 · People spread evenly over 4 areas × 3 hours = 12 boxes, then over 2 boxes. Two cars of 4 per box need 8 × 12 = 96 people, or 8 × 2 = 16. Constructed example.',
    portail: 'Figure 3 · Tuesday evening, five ways home. Driver called away: passenger 7 knows at 15:11 and leaves at 16:45, instead of finding out at the gate at 16:35, that is 84 minutes later. Constructed example.',
    route: 'Figure 4 · Algiers, Bouira, Bordj Bou Arréridj, Sétif: 3 seats, 3 segments, 6 requests. Per segment, 5 accepted and 1 waiting. The “3 seats” counter wrongly refuses 2. Constructed example.',
    tuiles: 'Figure 5 · Eight tiles, five viewers: 2 uncovered for someone searching, 6 for the driver, 0 for the employer, 3 for a relative, 4 after the trip. The exact address is shown to nobody. Constructed example.',
  },
  ar: {
    tapis: 'الشكل 1 · موقع فيه 96 شخصاً و62 سيارة و50 مكاناً: السيارات المتروكة خارجاً 62 − 50 = 12. إذا أخذت كل سيارة من 6 سيارات زميلين، تبقى في البيت 2 × 6 = 12، ويصل 62 − 12 = 50. مثال مركّب.',
    boite: 'الشكل 2 · أشخاص موزّعون بالتساوي على 4 أحياء × 3 ساعات = 12 خانة، ثم على خانتين. سيارتان من 4 في كل خانة تتطلّبان 8 × 12 = 96 شخصاً، أو 8 × 2 = 16. مثال مركّب.',
    portail: 'الشكل 3 · مساء الثلاثاء، خمس طرق للعودة. مغادرة مفاجئة: تعرف الراكبة رقم 7 ذلك عند 15:11 وتغادر عند 16:45، بدلاً من أن تكتشفه أمام البوابة عند 16:35، أي بعد 84 دقيقة. مثال مركّب.',
    route: 'الشكل 4 · الجزائر، البويرة، برج بوعريريج، سطيف: 3 مقاعد و3 مقاطع و6 طلبات. بالحساب لكل مقطع: المقبول 5 والمنتظر 1. أما عدّاد «3 مقاعد» فيرفض 2 خطأً. مثال مركّب.',
    tuiles: 'الشكل 5 · ثماني بطاقات وخمس نظرات: المكشوف 2 لمن يبحث، و6 لمن يقود، و0 لصاحب العمل، و3 لقريب، و4 بعد الرحلة. العنوان الدقيق لا يظهر لأحد. مثال مركّب.',
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      tapis: { svg: tapis(e.tapis, rtl), caption: t.tapis, alt: e.tapis.alt, controls: tapisControls(locale) },
      boite: { svg: boite(e.boite, rtl), caption: t.boite, alt: e.boite.alt, controls: boiteControls(locale) },
      portail: { svg: portail(e.portail, rtl), caption: t.portail, alt: e.portail.alt, controls: portailControls(locale) },
      route: { svg: route(e.route, rtl), caption: t.route, alt: e.route.alt, controls: routeControls(locale) },
      tuiles: { svg: tuiles(e.tuiles, rtl), caption: t.tuiles, alt: e.tuiles.alt, controls: tuilesControls(locale) },
    },
  };
}
