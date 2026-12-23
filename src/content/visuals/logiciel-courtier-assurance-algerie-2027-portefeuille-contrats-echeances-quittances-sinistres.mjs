import { coverArt, portefeuille, echeances, quittance, bordereau, sinistre, echeancesControls, quittanceControls, sinistreControls, STRINGS as SS } from './custom/courtage.mjs';
export const slug = 'logiciel-courtier-assurance-algerie-2027-portefeuille-contrats-echeances-quittances-sinistres';
const T = {
  fr: {
    portefeuille: 'Figure 1 · Trois saisies du même client, faites dans un tableur, un carnet et un téléphone, se retrouvent par le même numéro de téléphone et deviennent une seule fiche client ; ses quatre contrats, chez quatre compagnies, se rangent ensuite sous elle avec leur numéro de police, leur échéance et leur état. Exemple construit : noms, numéros, compagnies et dates inventés.',
    echeances: 'Figure 2 · Faites avancer les jours, de J-60 à J+5 (J = jour de l’échéance) : six rappels s’allument à leur date (tâche de préparation, message au client, appel du chargé, deuxième message et alerte au responsable, état « échu », liste à relancer), l’état du contrat change et le journal garde la dernière action. Exemple construit : délais, canaux et dates inventés ; ce sont des réglages du cabinet, pas des règles.',
    quittance: 'Figure 3 · Choisissez l’état d’une quittance (émise, encaissée, reversée, en retard) : elle se place dans la colonne du client, du cabinet ou de la compagnie, les flèches du paiement et du reversement s’allument, et la chaîne des états montre où elle en est et ce que fait le logiciel. Exemple construit : numéros et dates inventés ; aucun montant.',
    bordereau: 'Figure 4 · Le bordereau de mars d’une compagnie et la liste du cabinet, rapprochés ligne par ligne par numéro de police et de quittance, quel que soit leur ordre : cinq paires concordent, puis trois écarts s’allument (une quittance inconnue au cabinet, une absente du bordereau, un état différent) et les compteurs du mois s’affichent. Exemple construit : numéros et nombres de lignes inventés ; aucun montant.',
    sinistre: 'Figure 5 · Cochez les pièces reçues d’un dossier sinistre auto (déclaration, constat, photos, permis, carte grise, devis) : l’anneau se remplit, le compte passe de 0 à 6, et la transmission à la compagnie reste bloquée tant que le dossier n’est pas complet. Exemple construit : pièces, dates et numéros inventés ; la liste des pièces est un réglage du cabinet.',
  },
  en: {
    portefeuille: 'Figure 1 · Three entries for the same client, made in a spreadsheet, a notebook and a phone, are matched on the same phone number and become one client record; their four contracts, with four insurers, are then filed under it with their policy number, renewal date and state. Constructed example: names, numbers, insurers and dates invented.',
    echeances: 'Figure 2 · Move the days, from D-60 to D+5 (D = renewal date): six reminders light up on their date (preparation task, message to the client, account manager’s call, second message and alert to the office head, state “expired”, follow-up list), the contract’s state changes and the log keeps the last action. Constructed example: delays, channels and dates invented; these are the office’s settings, not rules.',
    quittance: 'Figure 3 · Choose the state of a premium receipt (issued, collected, passed on, late): it moves to the client’s, the office’s or the insurer’s column, the payment and passing-on arrows light up, and the chain of states shows where it stands and what the software does. Constructed example: numbers and dates invented; no amounts.',
    bordereau: 'Figure 4 · An insurer’s March statement and the office’s own list, reconciled line by line by policy and receipt number, whatever their order: five pairs match, then three differences light up (a receipt unknown to the office, one missing from the statement, a different state) and the month’s counters appear. Constructed example: numbers and counts of lines invented; no amounts.',
    sinistre: 'Figure 5 · Tick the documents received in a motor claim file (claim form, joint report, photos, licence, registration, repair quote): the ring fills, the count goes from 0 to 6, and sending to the insurer stays blocked until the file is complete. Constructed example: documents, dates and numbers invented; the list of documents is the office’s setting.',
  },
  ar: {
    portefeuille: 'الشكل 1 · ثلاثة إدخالات للزبون نفسه، في جدول بيانات ودفتر وهاتف، تُكتشف بالرقم الهاتفي نفسه وتصير بطاقة زبون واحدة؛ ثم تُرتَّب تحتها عقوده الأربعة، لدى أربع شركات، برقم الوثيقة وتاريخ الاستحقاق والحالة. مثال مركّب: الأسماء والأرقام والشركات والتواريخ مخترَعة.',
    echeances: 'الشكل 2 · قدّموا الأيام، من ستين يوماً قبل تاريخ الاستحقاق إلى خمسة أيام بعده: تضيء ستة تذكيرات في موعدها (مهمة التحضير، ورسالة إلى الزبون، ومكالمة المكلَّف، ورسالة ثانية وتنبيه المسؤول، وحالة «منتهٍ»، وقائمة المتابعة)، وتتغيّر حالة العقد، ويحفظ السجلّ آخر إجراء. مثال مركّب: المهل والقنوات والتواريخ مخترَعة؛ وهي إعدادات المكتب لا قواعد.',
    quittance: 'الشكل 3 · اختاروا حالة وصل القسط (صادر، محصَّل، محوَّل، متأخر): ينتقل إلى عمود الزبون أو المكتب أو الشركة، ويضيء سهما الدفع والتحويل، وتُظهر سلسلة الحالات أين وصل وما يفعله البرنامج. مثال مركّب: الأرقام والتواريخ مخترَعة؛ ولا مبالغ.',
    bordereau: 'الشكل 4 · كشف شهر مارس لشركة تأمين وقائمة المكتب، يُطابَقان سطراً بسطر برقم الوثيقة ورقم الوصل، أيّاً كان ترتيبهما: خمسة أزواج متطابقة، ثم تضيء ثلاثة فروق (وصل مجهول في المكتب، ووصل غائب عن الكشف، وحالة مختلفة)، وتظهر عدّادات الشهر. مثال مركّب: الأرقام وعدد الأسطر مخترَعة؛ ولا مبالغ.',
    sinistre: 'الشكل 5 · أشّروا الوثائق المستلمة في ملف حادث سيارة (التصريح، والمحضر الودّي، والصور، ورخصة السياقة، والبطاقة الرمادية، وتقدير الإصلاح): تمتلئ الحلقة، وينتقل العدد من 0 إلى 6، ويبقى الإرسال إلى الشركة موقوفاً ما دام الملف ناقصاً. مثال مركّب: الوثائق والتواريخ والأرقام مخترَعة؛ وقائمة الوثائق إعداد يضبطه المكتب.',
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      portefeuille: { svg: portefeuille(e.portefeuille, rtl), caption: t.portefeuille, alt: e.portefeuille.alt },
      echeances: { svg: echeances(e.echeances, rtl), caption: t.echeances, alt: e.echeances.alt, controls: echeancesControls(locale) },
      quittance: { svg: quittance(e.quittance, rtl), caption: t.quittance, alt: e.quittance.alt, controls: quittanceControls(locale) },
      bordereau: { svg: bordereau(e.bordereau, rtl), caption: t.bordereau, alt: e.bordereau.alt },
      sinistre: { svg: sinistre(e.sinistre, rtl), caption: t.sinistre, alt: e.sinistre.alt, controls: sinistreControls(locale) },
    },
  };
}
