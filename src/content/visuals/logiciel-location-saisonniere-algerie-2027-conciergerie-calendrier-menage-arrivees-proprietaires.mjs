import { coverArt, parcours, calendrier, rotation, arrivee, releve, calendrierControls, rotationControls, releveControls, STRINGS as SS } from './custom/saisonnier.mjs';
export const slug = 'logiciel-location-saisonniere-algerie-2027-conciergerie-calendrier-menage-arrivees-proprietaires';
const T = {
  fr: {
    parcours: 'Figure 1 · Une réservation de location saisonnière en sept étapes qui s’allument à tour de rôle : la demande, la réservation, la préparation du logement, l’arrivée, le séjour, le départ et le relevé du propriétaire, puis le cycle reprend. En dessous, ce que la fiche de la réservation contient à chaque étape. Exemple construit : logement, nuits, heures et codes inventés ; aucun montant.',
    calendrier: 'Figure 2 · Choisissez une situation dans le calendrier de quatorze nuits d’un logement : deux demandes pour les mêmes nuits par deux canaux (la seconde refusée par le verrou), une réservation prise sur une plateforme et importée en retard par un lien iCal (le chevauchement est signalé), ou un départ et une arrivée le même jour (la fenêtre de ménage est encadrée). En bas, ce que fait le logiciel. Exemple construit : logement, nuits, heures et codes inventés.',
    rotation: 'Figure 3 · Faites varier le nombre de départs du même jour, de 1 à 8, face à trois équipes de ménage qui prennent deux heures par logement, avec des départs à 11:00 et des arrivées à 15:00. La grille, les tuiles et les compteurs disent combien de logements sont prêts à temps et combien sont en retard, dès la veille. Exemple construit : équipes, durées et horaires inventés ; ni des normes ni des temps de référence.',
    arrivee: 'Figure 4 · Le lien du voyageur, sans application à installer, en quatre écrans qui se suivent : les instructions d’arrivée, le livret d’accueil numérique, l’état des lieux d’entrée avec photos et signature sur l’écran, et un message à minuit qui trouve sa réponse dans le livret. À côté, les étapes du voyageur et le journal du gérant. Exemple construit : logement, heures et textes inventés.',
    releve: 'Figure 5 · Cochez les rubriques du relevé mensuel du propriétaire (nuits réservées, réservations par canal, commission, dépenses avec justificatifs, incidents, mois prochain) : l’aperçu du PDF se remplit. Aucun montant n’est affiché, seulement des barres et des tirets ; le taux de commission convenu avec le propriétaire est un réglage. Exemple construit : logement, nuits et justificatifs inventés.',
  },
  en: {
    parcours: 'Figure 1 · A holiday rental booking in seven steps that light up in turn: the enquiry, the booking, preparing the property, the arrival, the stay, the departure and the owner’s statement, then the cycle starts again. Below, what the booking record holds at each step. Constructed example: property, nights, times and codes invented; no amounts.',
    calendrier: 'Figure 2 · Choose a situation in one property’s fourteen-night calendar: two requests for the same nights through two channels (the second refused by the lock), a booking made on a platform and imported late through an iCal link (the overlap is flagged), or a departure and an arrival on the same day (the cleaning window is framed). At the bottom, what the software does. Constructed example: property, nights, times and codes invented.',
    rotation: 'Figure 3 · Change the number of departures on the same day, from 1 to 8, against three cleaning teams that take two hours per property, with departures at 11:00 and arrivals at 15:00. The grid, the tiles and the counters say how many properties are ready on time and how many are late, the day before. Constructed example: teams, durations and hours invented; neither norms nor reference times.',
    arrivee: 'Figure 4 · The guest’s link, with no app to install, in four screens one after the other: the arrival instructions, the digital welcome booklet, the check-in inventory with photos and an on-screen signature, and a message at midnight answered from the booklet. Beside it, the guest’s steps and the manager’s log. Constructed example: property, times and texts invented.',
    releve: 'Figure 5 · Tick the sections of the owner’s monthly statement (nights booked, bookings by channel, commission, expenses with receipts, incidents, next month): the PDF preview fills in. No amount is shown, only bars and dashes; the commission rate agreed with the owner is a setting. Constructed example: property, nights and receipts invented.',
  },
  ar: {
    parcours: 'الشكل 1 · حجز إيجار موسمي في سبع مراحل تضيء بالتناوب: الطلب، والحجز، وتحضير المسكن، والوصول، والإقامة، والمغادرة، وكشف المالك، ثم تعود الدورة. وتحتها ما تحويه بطاقة الحجز في كل مرحلة. مثال مركّب: المسكن والليالي والساعات والرموز مخترَعة؛ ولا مبالغ.',
    calendrier: 'الشكل 2 · اختاروا حالة في تقويم أربع عشرة ليلة لمسكن واحد: طلبان لليالي نفسها عبر قناتين (الثاني يرفضه القفل)، أو حجز تمّ على منصّة واستُورد متأخّراً عبر رابط iCal (يُنبَّه إلى التداخل)، أو مغادرة ووصول في اليوم نفسه (نافذة التنظيف مؤطَّرة). وفي الأسفل، ما يفعله البرنامج. مثال مركّب: المسكن والليالي والساعات والرموز مخترَعة.',
    rotation: 'الشكل 3 · غيّروا عدد المغادرات في اليوم نفسه، من 1 إلى 8، أمام ثلاث فرق تنظيف تستغرق ساعتين لكل مسكن، مع المغادرة في 11:00 والوصول في 15:00. الشبكة والبطاقات والعدّادات تقول كم مسكناً يجهز في الوقت وكم يتأخر، منذ العشية. مثال مركّب: الفرق والمدد والمواقيت مخترَعة؛ وليست معايير ولا أزمنة مرجعية.',
    arrivee: 'الشكل 4 · رابط الضيف، دون تطبيق يُثبَّت، في أربع شاشات متتابعة: تعليمات الوصول، ودليل الترحيب الرقمي، ومعاينة الحالة عند الدخول بالصور والتوقيع على الشاشة، ورسالة في منتصف الليل يجد جوابها في الدليل. وبجانبها خطوات الضيف وسجلّ المسيّر. مثال مركّب: المسكن والساعات والنصوص مخترَعة.',
    releve: 'الشكل 5 · أشّروا أبواب الكشف الشهري للمالك (الليالي المحجوزة، والحجوزات حسب القناة، والعمولة، والمصاريف مع وصولاتها، والأعطال، والشهر القادم): فتمتلئ معاينة الـPDF. لا يُعرض أي مبلغ، بل أشرطة وشرطات فقط؛ ونسبة العمولة المتّفق عليها مع المالك إعداد. مثال مركّب: المسكن والليالي والوصولات مخترَعة.',
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      parcours: { svg: parcours(e.parcours, rtl), caption: t.parcours, alt: e.parcours.alt },
      calendrier: { svg: calendrier(e.calendrier, rtl), caption: t.calendrier, alt: e.calendrier.alt, controls: calendrierControls(locale) },
      rotation: { svg: rotation(e.rotation, rtl), caption: t.rotation, alt: e.rotation.alt, controls: rotationControls(locale) },
      arrivee: { svg: arrivee(e.arrivee, rtl), caption: t.arrivee, alt: e.arrivee.alt },
      releve: { svg: releve(e.releve, rtl), caption: t.releve, alt: e.releve.alt, controls: releveControls(locale) },
    },
  };
}
