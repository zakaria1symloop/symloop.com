import { coverArt, empreinte, fil, marques, annees, table, empreinteControls, filControls, marquesControls, anneesControls, tableControls, STRINGS as SS } from './custom/encre-buvard.mjs';
export const slug = 'logiciel-signature-electronique-algerie-2027-creer-parapheur-electronique-circuit-de-validation';
const T = {
  fr: {
    fil: 'Figure 1 · Attentes de 1 + 3 + 2 + 2 + 4 = 12 jours ouvrés, plus 1 + 3 + 2 = 6 jours perdus pour une annexe manquante : 12 + 6 = 18. Avec les trois décisions : 1 + 3 + 1 = 5. Les cinq signatures : 5 × 10 = 50 secondes. Exemple construit.',
    empreinte: 'Figure 2 · Une même ligne de contrat et ses empreintes SHA-256, réelles. Chaque papier marbré est dessiné par les octets de l’empreinte. Un espace ajouté à la fin : 61 caractères sur 64 diffèrent. Rien ne change : 0. Ligne construite pour l’exemple.',
    marques: 'Figure 3 · Quatre marques, cinq questions techniques. Image collée : 5 non. Case cochée et code reçu : 4 en partie, 1 non. Clé personnelle et certificat : 4 oui, 1 en partie. Rien ici ne parle de valeur juridique. Exemple construit.',
    table: 'Figure 4 · Cinq places, deux signatures données. Refus avec correction ou chiffre changé : 2 signatures à refaire, 5 à recueillir. Absence, lien transféré ou départ : 2 tiennent, 5 − 2 = 3 à recueillir. Exemple construit.',
    annees: 'Figure 5 · Certificat valable 3 ans, horodatage 10 ans, preuve renouvelée en année 9 : 9 + 10 = 19. Jusqu’à 3 ans, 3 fichiers vérifiables ; jusqu’à 10 ans, 2 ; ensuite, 1. Durées choisies pour l’exemple.',
  },
  en: {
    fil: 'Figure 1 · Waits of 1 + 3 + 2 + 2 + 4 = 12 working days, plus 1 + 3 + 2 = 6 days lost over a missing annex: 12 + 6 = 18. With all three decisions: 1 + 3 + 1 = 5. The five signatures: 5 × 10 = 50 seconds. Constructed example.',
    empreinte: 'Figure 2 · One contract line and its real SHA-256 fingerprints. Each marbled paper is drawn by the bytes of the fingerprint. One space added at the end: 63 characters out of 64 differ. Nothing changed: 0. The line is constructed for the example.',
    marques: 'Figure 3 · Four marks, five technical questions. Pasted image: 5 no. Ticked box and code received: 4 partly, 1 no. Personal key and certificate: 4 yes, 1 partly. Nothing here speaks of legal value. Constructed example.',
    table: 'Figure 4 · Five places, two signatures given. A refusal with a correction or a changed figure: 2 signatures to redo, 5 to collect. An absence, a forwarded link or a departure: 2 stand, 5 − 2 = 3 to collect. Constructed example.',
    annees: 'Figure 5 · Certificate valid 3 years, time-stamp 10 years, proof renewed in year 9: 9 + 10 = 19. Up to 3 years, 3 files can be checked; up to 10 years, 2; after that, 1. Durations chosen for the example.',
  },
  ar: {
    fil: 'الشكل 1 · الانتظار 1 + 3 + 2 + 2 + 4 = 12 يوم عمل، ومعه 1 + 3 + 2 = 6 أيام ضائعة بسبب ملحق ناقص: 12 + 6 = 18. ومع القرارات الثلاثة: 1 + 3 + 1 = 5. والتوقيعات الخمسة: 5 × 10 = 50 ثانية. مثال مركّب.',
    empreinte: 'الشكل 2 · سطر واحد من عقد وبصماته الحقيقية SHA-256. كل ورق مرمَّر ترسمه بايتات البصمة. مسافة واحدة مضافة في الآخر: 59 رمزاً مختلفاً من 64. ومن دون أي تغيير: 0. السطر مركّب للمثال.',
    marques: 'الشكل 3 · أربع علامات وخمسة أسئلة تقنية. الصورة الملصقة: لا 5. الخانة المؤشَّرة والرمز المستلَم: جزئياً 4 ولا 1. المفتاح الشخصي مع الشهادة: نعم 4 وجزئياً 1. لا شيء هنا يتحدث عن القيمة القانونية. مثال مركّب.',
    table: 'الشكل 4 · خمسة أماكن، والتوقيعات المعطاة 2. رفض مع تصحيح أو رقم تغيّر: 2 للإعادة و5 للجمع. غياب أو رابط أُعيد إرساله أو مغادرة: 2 قائمة، والباقي 5 − 2 = 3 للجمع. مثال مركّب.',
    annees: 'الشكل 5 · شهادة صالحة 3 سنوات، وختم زمني 10 سنوات، وإثبات مجدَّد في السنة 9: 9 + 10 = 19. حتى 3 سنوات يمكن التحقق من 3 ملفات، وحتى 10 سنوات من 2، وبعد ذلك من 1. المدد مختارة للمثال.',
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      fil: { svg: fil(e.fil, rtl), caption: t.fil, alt: e.fil.alt, controls: filControls(locale) },
      empreinte: { svg: empreinte(e.empreinte, rtl), caption: t.empreinte, alt: e.empreinte.alt, controls: empreinteControls(locale) },
      marques: { svg: marques(e.marques, rtl), caption: t.marques, alt: e.marques.alt, controls: marquesControls(locale) },
      table: { svg: table(e.table, rtl), caption: t.table, alt: e.table.alt, controls: tableControls(locale) },
      annees: { svg: annees(e.annees, rtl), caption: t.annees, alt: e.annees.alt, controls: anneesControls(locale) },
    },
  };
}
