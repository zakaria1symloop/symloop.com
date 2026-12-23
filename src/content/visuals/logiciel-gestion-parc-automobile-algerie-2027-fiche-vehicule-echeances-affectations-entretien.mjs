import { coverArt, echeances, reservation, remise, atelier, usage, echeancesControls, reservationControls, remiseControls, STRINGS as SS } from './custom/parc-automobile.mjs';
export const slug = 'logiciel-gestion-parc-automobile-algerie-2027-fiche-vehicule-echeances-affectations-entretien';
const iso = (x) => '⁦' + x + '⁩';
const T = {
  fr: {
    echeances: 'Figure 1 · Faites avancer le jour regardé, d’aujourd’hui à J+120 : douze éléments datés de six véhicules (assurance, contrôle technique, extincteur, badge du site, carte carburant), chacun sur sa ligne avec sa date ; la ligne dorée et la bande des 30 jours suivants avancent, et chaque élément passe de valide à « sous 30 jours » puis à « date passée » si personne ne le renouvelle. Aujourd’hui : 8 valides, 3 sous 30 jours, 1 date passée. Exemple construit : véhicules, éléments et dates inventés ; la liste et les dates sont saisies par l’entreprise.',
    reservation: 'Figure 2 · Choisissez une demande pour la voiture de pool VH-020, le mardi 14/04 : un matin libre, le même créneau qu’Agent C., ou un créneau pendant le passage à l’atelier. Le verrou réserve, ou refuse au moment de la saisie et propose VH-023 ou un autre créneau. Exemple construit : personnes, véhicules et heures inventés.',
    remise: 'Figure 3 · Cochez ce qui est fait lors de la remise de VH-014 à Conducteur A : kilométrage, jauge, photos des quatre côtés, dommages notés sur le dessin, signature. Le compte sur 5 et la réponse « peut partir » se mettent à jour ; sans réseau, la remise reste sur le téléphone. Exemple construit : véhicule, conducteur et relevés inventés.',
    atelier: 'Figure 4 · Le plan d’entretien de VH-031 (tous les 10 000 km ou 12 mois, au premier atteint, réglage de l’entreprise) crée la demande à 1 400 km de l’échéance ; le passage à l’atelier suit quatre états datés, demandé, à l’atelier, revenu, contrôlé, et l’immobilisation se compte en jours : 3 pour ce passage, 11 sur le mois pour quatre véhicules. Exemple construit : véhicules, plan, dates et durées inventés.',
    usage: 'Figure 5 · Dix véhicules sur les 22 jours de travail d’avril, une case par jour : utilisé, à l’atelier ou non utilisé ; à droite, les jours utilisés sur les jours disponibles. Trois véhicules passent sous le seuil de 4 jours choisi par l’entreprise : VH-027 (2 sur 22), VH-033 (0 sur 22), VH-040 (1 sur 22). Exemple construit : véhicules et jours inventés.',
  },
  en: {
    echeances: 'Figure 1 · Move the viewed day on, from today to D+120: twelve dated items of six vehicles (insurance, technical inspection, fire extinguisher, site badge, fuel card), each on its own line with its date; the gold line and the band of the next 30 days move on, and each item goes from valid to “within 30 days” then to “date passed” if nobody renews it. Today: 8 valid, 3 within 30 days, 1 date passed. Constructed example: vehicles, items and dates invented; the list and the dates are entered by the company.',
    reservation: 'Figure 2 · Choose a request for pool car VH-020 on Tuesday 14/04: a free morning, the same slot as Agent C., or a slot during the workshop visit. The lock books, or refuses at the moment of entry and offers VH-023 or another slot. Constructed example: people, vehicles and hours invented.',
    remise: 'Figure 3 · Tick what is done at the handover of VH-014 to Driver A: mileage, gauge, photos of the four sides, damage noted on the drawing, signature. The count out of 5 and the “can leave” answer update; with no network, the handover stays on the phone. Constructed example: vehicle, driver and readings invented.',
    atelier: 'Figure 4 · The maintenance plan of VH-031 (every 10 000 km or 12 months, whichever comes first, a company setting) creates the request 1 400 km before it falls due; the workshop visit goes through four dated states, requested, at the workshop, back, checked, and the downtime is counted in days: 3 for this visit, 11 over the month for four vehicles. Constructed example: vehicles, plan, dates and durations invented.',
    usage: 'Figure 5 · Ten vehicles over the 22 working days of April, one square per day: used, at the workshop or not used; on the right, the days used out of the days available. Three vehicles fall under the 4-day threshold chosen by the company: VH-027 (2 of 22), VH-033 (0 of 22), VH-040 (1 of 22). Constructed example: vehicles and days invented.',
  },
  ar: {
    echeances: `الشكل 1 · قدّموا اليوم المعروض، من اليوم إلى ${iso(120)} يوماً: اثنا عشر عنصراً مؤرَّخاً لست مركبات (التأمين، والمراقبة التقنية، وطفاية الحريق، وشارة الموقع، وبطاقة الوقود)، كل عنصر على سطره بتاريخه؛ ويتقدّم الخط الذهبي وشريط الأيام الثلاثين التالية، وينتقل كل عنصر من «صالح» إلى «خلال ${iso(30)} يوماً» ثم إلى «فات التاريخ» إن لم يجدّده أحد. اليوم: الصالحة ${iso(8)}، وخلال ${iso(30)} يوماً ${iso(3)}، والتي فات تاريخها ${iso(1)}. مثال مركّب: المركبات والعناصر والتواريخ مخترَعة؛ والقائمة والتواريخ تُدخلها المؤسسة.`,
    reservation: `الشكل 2 · اختاروا طلباً للسيارة المشتركة ${iso('VH-020')} يوم الثلاثاء ${iso('14/04')}: صباح شاغر، أو الفترة نفسها التي حجزها العون ج.، أو فترة أثناء دخول الورشة. القفل يحجز، أو يرفض لحظة الإدخال ويقترح ${iso('VH-023')} أو فترة أخرى. مثال مركّب: الأشخاص والمركبات والساعات مخترَعة.`,
    remise: `الشكل 3 · أشّروا ما أُنجز في محضر تسليم ${iso('VH-014')} إلى السائق أ.: عدد الكيلومترات، ومؤشر الوقود، وصور الجوانب الأربعة، والأضرار المسجَّلة على الرسم، والتوقيع. ويتحدّث العدد من ${iso(5)} وجواب «الانطلاق»؛ ودون شبكة، يبقى المحضر على الهاتف. مثال مركّب: المركبة والسائق والقراءات مخترَعة.`,
    atelier: `الشكل 4 · خطة صيانة ${iso('VH-031')} (كل ${iso('10 000')} كلم أو كل ${iso(12)} شهراً، أيّهما يحلّ أولاً، وهي إعداد تضبطه المؤسسة) تُنشئ الطلب قبل الموعد بـ${iso('1 400')} كلم؛ ويمرّ دخول الورشة بأربع حالات مؤرَّخة: مطلوب، وفي الورشة، وعائدة، ومراقَبة؛ ويُعدّ التوقّف بالأيام: ثلاثة أيام لهذا الدخول، و${iso(11)} يوماً في الشهر لأربع مركبات. مثال مركّب: المركبات والخطة والتواريخ والمدد مخترَعة.`,
    usage: `الشكل 5 · عشر مركبات على أيام العمل الاثنين والعشرين من شهر أفريل، خانة لكل يوم: مستعمَل، أو في الورشة، أو غير مستعمَل؛ وعلى اليسار، الأيام المستعمَلة من الأيام المتاحة. ثلاث مركبات تحت عتبة الأيام الأربعة التي اختارتها المؤسسة: ${iso('VH-027')} (${iso('2 / 22')})، و${iso('VH-033')} (${iso('0 / 22')})، و${iso('VH-040')} (${iso('1 / 22')}). مثال مركّب: المركبات والأيام مخترَعة.`,
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      echeances: { svg: echeances(e.echeances, rtl), caption: t.echeances, alt: e.echeances.alt, controls: echeancesControls(locale) },
      reservation: { svg: reservation(e.reservation, rtl), caption: t.reservation, alt: e.reservation.alt, controls: reservationControls(locale) },
      remise: { svg: remise(e.remise, rtl), caption: t.remise, alt: e.remise.alt, controls: remiseControls(locale) },
      atelier: { svg: atelier(e.atelier, rtl), caption: t.atelier, alt: e.atelier.alt },
      usage: { svg: usage(e.usage, rtl), caption: t.usage, alt: e.usage.alt },
    },
  };
}
