import { coverArt, demandes, ouverture, planning, presences, attestation, ouvertureControls, planningControls, presencesControls, STRINGS as SS } from './custom/centre-formation.mjs';
export const slug = 'logiciel-centre-de-formation-algerie-2027-inscriptions-sessions-presences-paiements-attestations';
const T = {
  fr: {
    demandes: 'Figure 1 · Les demandes pour la session Anglais B1 de février arrivent du formulaire du site, du téléphone et des messages, et entrent dans une seule liste : chaque demande a son étape (à rappeler, appel fait, pré-inscription, inscription), les barres disent où en sont les quarante demandes, et une alerte nomme celles qui attendent un appel depuis plus de 48 heures. Exemple construit : prénoms, nombres et dates inventés.',
    ouverture: 'Figure 2 · Faites varier le nombre d’inscrits, de 0 à 18 : les places de la salle se remplissent, la jauge passe le minimum de 8 pour ouvrir puis les 14 places, la liste d’attente prend la suite, et l’état de la session (pas encore ouverte, confirmée, complète, liste d’attente) change avec ce que fait le logiciel. Exemple construit : session, nombres et dates inventés ; le minimum et les places sont des réglages du centre.',
    planning: 'Figure 3 · Choisissez une situation du planning du samedi : sans conflit, même salle à la même heure, formateur à deux endroits, séance déplacée. Le logiciel refuse le doublon, propose une salle ou un formateur libre, et prévient le formateur et le groupe quand une séance bouge. Exemple construit : salles, horaires, formations et prénoms inventés.',
    presences: 'Figure 4 · Cochez les séances suivies par une apprenante sur huit : le compte, les heures et la barre se mettent à jour, et l’attestation n’est proposée qu’à partir de six séances, la règle que ce centre a fixée. Exemple construit : apprenante, dates et règle inventées ; la règle est un réglage du centre.',
    attestation: 'Figure 5 · Chaque ligne de la fiche (nom vérifié à l’inscription, formation, session, présences, heures) passe dans l’attestation, sans ressaisie ; l’attestation reçoit un numéro, un QR code et un code de vérification, et un téléphone qui lit le QR code affiche « valide ». Exemple construit : nom, numéros, codes et dates inventés.',
  },
  en: {
    demandes: 'Figure 1 · Enquiries for the February English B1 session come from the website form, the phone and messages, and go into one list: each enquiry has its stage (to call back, called, pre-registration, registration), the bars show where the forty enquiries stand, and an alert names those waiting for a call for more than 48 hours. Constructed example: first names, numbers and dates invented.',
    ouverture: 'Figure 2 · Change the number registered, from 0 to 18: the room’s seats fill, the gauge passes the minimum of 8 to open and then the 14 seats, the waiting list takes over, and the session’s state (not open yet, confirmed, full, waiting list) changes along with what the software does. Constructed example: session, numbers and dates invented; the minimum and the seats are the centre’s settings.',
    planning: 'Figure 3 · Choose a situation on Saturday’s timetable: no conflict, same room at the same time, a trainer in two places, a class moved. The software refuses the double booking, suggests a free room or trainer, and tells the trainer and the group when a class moves. Constructed example: rooms, times, courses and first names invented.',
    presences: 'Figure 4 · Tick the classes a learner attended out of eight: the count, the hours and the bar update, and the attestation is only offered from six classes, the rule this centre has set. Constructed example: learner, dates and rule invented; the rule is the centre’s setting.',
    attestation: 'Figure 5 · Each line of the record (name checked at registration, course, session, attendance, hours) passes into the attestation, with no retyping; the attestation gets a number, a QR code and a verification code, and a phone reading the QR code shows “valid”. Constructed example: name, numbers, codes and dates invented.',
  },
  ar: {
    demandes: 'الشكل 1 · تصل طلبات دورة الإنجليزية B1 لشهر فيفري من استمارة الموقع والهاتف والرسائل، وتدخل قائمة واحدة: لكل طلب مرحلته (للاتصال، وتمّ الاتصال، وتسجيل مسبق، وتسجيل)، وتقول الأشرطة أين وصلت الطلبات الأربعون، ويسمّي تنبيه تلك التي تنتظر اتصالاً منذ أكثر من 48 ساعة. مثال مركّب: الأسماء والأعداد والتواريخ مخترَعة.',
    ouverture: 'الشكل 2 · غيّروا عدد المسجَّلين، من 0 إلى 18: تمتلئ مقاعد القاعة، ويتجاوز المقياس الحدّ الأدنى للافتتاح (8) ثم المقاعد الأربعة عشر، وتتولّى قائمة الانتظار ما بعدها، وتتغيّر حالة الدورة (لم تُفتح بعد، مؤكَّدة، مكتملة، قائمة انتظار) مع ما يفعله البرنامج. مثال مركّب: الدورة والأعداد والتواريخ مخترَعة؛ والحدّ الأدنى والمقاعد إعدادات يضبطها المركز.',
    planning: 'الشكل 3 · اختاروا حالة من جدول حصص يوم السبت: دون تعارض، والقاعة نفسها في الساعة نفسها، ومكوِّن في مكانين، وحصة منقولة. يرفض البرنامج الحجز المزدوج، ويقترح قاعة أو مكوِّناً شاغراً، ويُعلم المكوِّن والفوج حين تُنقل حصة. مثال مركّب: القاعات والساعات والتكوينات والأسماء مخترَعة.',
    presences: 'الشكل 4 · أشّروا الحصص التي حضرتها متكوّنة من ثماني: يتحدّث العدد والساعات والشريط، ولا تُقترح الشهادة إلا ابتداءً من ست حصص، وهي القاعدة التي حدّدها هذا المركز. مثال مركّب: المتكوّنة والتواريخ والقاعدة مخترَعة؛ والقاعدة إعداد يضبطه المركز.',
    attestation: 'الشكل 5 · كل سطر من البطاقة (الاسم المتحقَّق منه عند التسجيل، والتكوين، والدورة، والحضور، والساعات) ينتقل إلى الشهادة دون إعادة كتابة؛ وتحمل الشهادة رقماً، ورمز QR، ورمز تحقّق، والهاتف الذي يقرأ رمز QR يُظهر «صالحة». مثال مركّب: الاسم والأرقام والرموز والتواريخ مخترَعة.',
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      demandes: { svg: demandes(e.demandes, rtl), caption: t.demandes, alt: e.demandes.alt },
      ouverture: { svg: ouverture(e.ouverture, rtl), caption: t.ouverture, alt: e.ouverture.alt, controls: ouvertureControls(locale) },
      planning: { svg: planning(e.planning, rtl), caption: t.planning, alt: e.planning.alt, controls: planningControls(locale) },
      presences: { svg: presences(e.presences, rtl), caption: t.presences, alt: e.presences.alt, controls: presencesControls(locale) },
      attestation: { svg: attestation(e.attestation, rtl), caption: t.attestation, alt: e.attestation.alt },
    },
  };
}
