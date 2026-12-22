import { coverArt, parcours, compteur, agenda, bilan, programme, compteurControls, agendaControls, programmeControls, STRINGS as KS } from './custom/kine.mjs';
export const slug = 'logiciel-kine-algerie-2027-application-seances-prescrites-bilan-exercices-a-domicile-agenda';
const T = {
  fr: {
    parcours: 'Figure 1 · Le parcours d’un patient dans le logiciel, en six étapes qui s’allument à tour de rôle : la prescription enregistrée comme un nombre de séances, le bilan de départ, les séances réservées et décomptées, le programme d’exercices à domicile sur le téléphone, le bilan de fin et la synthèse envoyée au médecin prescripteur. À droite, ce que le dossier contient à chaque étape. Exemple construit : patient, dates, champs et valeurs inventés.',
    compteur: 'Figure 2 · Faites avancer les rendez-vous d’une série, de 0 à 14, pour une prescription de 12 séances. L’anneau et les compteurs disent les séances faites, les absences et les séances restantes ; les quatorze cases montrent chaque rendez-vous ; en bas, ce que l’accueil voit, dont le signal de fin de série quand il reste deux séances ou moins. Exemple construit : 12 séances, absences aux rendez-vous 4 et 9 ; ni une mesure, ni un nombre de séances à suivre.',
    agenda: 'Figure 3 · Choisissez une situation dans l’agenda d’une journée, organisé par table et par salle, avec deux praticiens : une annulation remplie depuis la liste d’attente et une absence comptée ; deux praticiens qui veulent la même table à la même heure ; une prescription de 12 séances posée en série. En bas, ce que fait le logiciel dans chaque cas. Exemple construit : praticiens, patients, tables et heures inventés.',
    bilan: 'Figure 4 · Le bilan : trois champs choisis par le praticien (douleur sur une échelle de 0 à 10, amplitude en degrés, un test fonctionnel), mesurés au début, au milieu et à la fin, et tracés en trois courbes. Le praticien saisit et lit ; le logiciel garde et dessine, sans interpréter, diagnostiquer ni proposer de traitement. Exemple construit : valeurs inventées, ni résultats ni valeurs à attendre.',
    programme: 'Figure 5 · Cochez les exercices de la semaine que le patient a faits, sur six prévus. À gauche, son téléphone, avec la douleur qu’il note après chaque exercice ; à droite, ce que le praticien voit avant la prochaine séance : le nombre et le pourcentage d’exercices cochés, la semaine jour par jour et le message du patient. Exemple construit : exercices A, B et C, jours, répétitions et notes inventés ; aucun exercice réel n’est décrit.',
  },
  en: {
    parcours: 'Figure 1 · A patient’s path through the software, in six steps that light up in turn: the prescription recorded as a number of sessions, the initial assessment, sessions booked and counted, the home exercise programme on the phone, the final assessment and the summary sent to the prescribing doctor. On the right, what the file holds at each step. Constructed example: patient, dates, fields and values invented.',
    compteur: 'Figure 2 · Move a series of appointments forward, from 0 to 14, for a prescription of 12 sessions. The ring and the counters give sessions done, missed appointments and sessions left; the fourteen boxes show each appointment; at the bottom, what reception sees, including the end-of-series signal when two sessions or fewer are left. Constructed example: 12 sessions, appointments 4 and 9 missed; neither a measurement nor a number of sessions to follow.',
    agenda: 'Figure 3 · Choose a situation in one day’s diary, organised by table and room, with two practitioners: a cancellation filled from the waiting list and a no-show counted; two practitioners who want the same table at the same time; a prescription of 12 sessions booked as a series. At the bottom, what the software does in each case. Constructed example: practitioners, patients, tables and times invented.',
    bilan: 'Figure 4 · The assessment: three fields chosen by the practitioner (pain on a scale of 0 to 10, range of motion in degrees, a functional test), measured at the start, in the middle and at the end, and drawn as three curves. The practitioner enters and reads; the software keeps and draws, without interpreting, diagnosing or suggesting treatment. Constructed example: values invented, neither results nor values to expect.',
    programme: 'Figure 5 · Tick the week’s exercises the patient did, out of six planned. On the left, their phone, with the pain they note after each exercise; on the right, what the practitioner sees before the next session: the number and percentage of exercises ticked, the week day by day and the patient’s message. Constructed example: exercises A, B and C, days, repetitions and notes invented; no real exercise is described.',
  },
  ar: {
    parcours: 'الشكل 1 · مسار المريض في البرنامج، في ست مراحل تضيء بالتناوب: الوصفة المسجَّلة كعدد من الحصص، والتقييم الأولي، والحصص المحجوزة والمحسوبة، وبرنامج التمارين في المنزل على الهاتف، والتقييم النهائي، والملخّص المرسَل إلى الطبيب الواصف. وعلى اليسار، ما يحويه الملف في كل مرحلة. مثال مركّب: المريض والتواريخ والحقول والقيم مخترَعة.',
    compteur: 'الشكل 2 · قدّموا مواعيد سلسلة، من 0 إلى 14، لوصفة من 12 حصة. الحلقة والعدّادات تقول الحصص المنجزة، والغيابات، والحصص المتبقية؛ والخانات الأربع عشرة تُظهر كل موعد؛ وفي الأسفل، ما يراه الاستقبال، ومنه إشارة نهاية السلسلة حين تبقى حصتان أو أقل. مثال مركّب: 12 حصة، وغياب في الموعدين 4 و9؛ ليس قياساً ولا عدد حصص يُتَّبع.',
    agenda: 'الشكل 3 · اختاروا حالة في جدول مواعيد يوم، منظَّم حسب الطاولة والقاعة، مع معالجَين: إلغاء تملؤه قائمة الانتظار وغياب يُحسب؛ ومعالجان يريدان الطاولة نفسها في الساعة نفسها؛ ووصفة من 12 حصة تُبرمَج سلسلةً. وفي الأسفل، ما يفعله البرنامج في كل حالة. مثال مركّب: المعالجون والمرضى والطاولات والساعات مخترَعة.',
    bilan: 'الشكل 4 · التقييم: ثلاثة حقول يختارها المعالج (الألم على سلّم من 0 إلى 10، ومدى الحركة بالدرجات، واختبار وظيفي)، تُقاس في البداية والمنتصف والنهاية، وتُرسم في ثلاثة منحنيات. المعالج يُدخل ويقرأ؛ والبرنامج يحفظ ويرسم، دون أن يفسّر أو يشخّص أو يقترح علاجاً. مثال مركّب: القيم مخترَعة، ليست نتائج ولا قيماً تُنتظَر.',
    programme: 'الشكل 5 · أشّروا تمارين الأسبوع التي أنجزها المريض، من ستة مبرمَجة. على اليمين هاتفه، مع الألم الذي يسجّله بعد كل تمرين؛ وعلى اليسار ما يراه المعالج قبل الحصة القادمة: عدد التمارين المؤشَّرة ونسبتها، والأسبوع يوماً بيوم، ورسالة المريض. مثال مركّب: التمارين أ وب وج، والأيام والتكرارات والملاحظات مخترَعة؛ ولا يوصف أي تمرين حقيقي.',
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = KS[locale] || KS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      parcours: { svg: parcours(e.parcours, rtl), caption: t.parcours, alt: e.parcours.alt },
      compteur: { svg: compteur(e.compteur, rtl), caption: t.compteur, alt: e.compteur.alt, controls: compteurControls(locale) },
      agenda: { svg: agenda(e.agenda, rtl), caption: t.agenda, alt: e.agenda.alt, controls: agendaControls(locale) },
      bilan: { svg: bilan(e.bilan, rtl), caption: t.bilan, alt: e.bilan.alt },
      programme: { svg: programme(e.programme, rtl), caption: t.programme, alt: e.programme.alt, controls: programmeControls(locale) },
    },
  };
}
