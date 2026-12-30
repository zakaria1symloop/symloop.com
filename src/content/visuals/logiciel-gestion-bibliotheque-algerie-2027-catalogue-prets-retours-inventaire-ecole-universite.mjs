import { coverArt, exemplaires, pret, recherche, inventaire, attente, pretControls, rechercheControls, inventaireControls, attenteControls, STRINGS as SS } from './custom/bibliotheque.mjs';
export const slug = 'logiciel-gestion-bibliotheque-algerie-2027-catalogue-prets-retours-inventaire-ecole-universite';
const iso = (x) => '\u2066' + x + '\u2069';
const T = {
  fr: {
    exemplaires: 'Figure 1 · Une fiche pour le titre, quatre fiches pour les exemplaires. L’un est en rayon, un autre prêté, un autre en réparation, le dernier introuvable : un seul livre est à prêter maintenant. Exemple construit : livre, auteur et numéros inventés.',
    pret: 'Figure 2 · Le comptoir de prêt. Un élève peut garder 2 livres pendant 14 jours, un enseignant 5 livres pendant 28 jours. Activez le maximum atteint, le livre réservé ou le jour fermé : l’écran dit pourquoi, et la date ne tombe jamais un jour de fermeture. Exemple construit : règles et dates inventées.',
    recherche: 'Figure 3 · Cinq façons d’écrire la même recherche. Sans accents, sans hamza ou avec une faute, la comparaison lettre à lettre ne trouve rien ; la recherche préparée trouve le livre et dit où il est. Exemple construit : titres, auteurs et rayons inventés.',
    attente: 'Figure 4 · Allongez la file. Chaque lecteur garde le livre 2 semaines. Avec 5 lecteurs, le dernier attend 10 semaines avec 1 exemplaire, 6 avec 2, 4 avec 3. La limite de 6 semaines est choisie pour l’exemple. Exemple construit.',
    inventaire: 'Figure 5 · Quatorze livres sur l’étagère, dont 2 prêtés, donc 12 attendus. Deux manquent, un vient d’ailleurs, un « prêté » est là : 12 − 2 + 1 + 1 = 12. Le total est juste, et 4 livres sont à vérifier. Exemple construit : étagère inventée.',
  },
  en: {
    exemplaires: 'Figure 1 · One record for the title, four records for the copies. One is on the shelf, one on loan, one in repair, the last not found: a single book can be lent now. Constructed example: invented book, author and numbers.',
    pret: 'Figure 2 · The loan desk. A pupil may keep 2 books for 14 days, a teacher 5 books for 28 days. Switch on the maximum reached, the reserved book or the closed day: the screen says why, and the date never falls on a closed day. Constructed example: invented rules and dates.',
    recherche: 'Figure 3 · Five ways of typing a search. Without accents, without hamza or with a mistake, a letter-by-letter comparison finds nothing; the prepared search finds the book and says where it is. Constructed example: invented titles, authors and shelves.',
    attente: 'Figure 4 · Make the queue longer. Each reader keeps the book for 2 weeks. With 5 readers, the last one waits 10 weeks with 1 copy, 6 with 2, 4 with 3. The limit of 6 weeks is chosen for the example. Constructed example.',
    inventaire: 'Figure 5 · Fourteen books on the shelf, 2 of them on loan, so 12 expected. Two are missing, one is from elsewhere, one “on loan” is here: 12 − 2 + 1 + 1 = 12. The total is right, and 4 books need checking. Constructed example: invented shelf.',
  },
  ar: {
    exemplaires: `الشكل ${iso(1)} · بطاقة للعنوان وأربع بطاقات للنسخ. واحدة على الرفّ، وأخرى مُعارة، وأخرى في الإصلاح، والأخيرة غير موجودة: كتاب واحد فقط يمكن إعارته الآن. مثال مركّب: الكتاب والمؤلّف والأرقام من الخيال.`,
    pret: `الشكل ${iso(2)} · مكتب الإعارة. للتلميذ كتابان لمدة ${iso(14)} يوماً، وللأستاذ ${iso(5)} كتب لمدة ${iso(28)} يوماً. فعّلوا بلوغ الحدّ الأقصى أو الكتاب المحجوز أو يوم الإغلاق: الشاشة تذكر السبب، والتاريخ لا يقع أبداً في يوم مغلق. مثال مركّب: القواعد والتواريخ من الخيال.`,
    recherche: `الشكل ${iso(3)} · خمس طرق لكتابة البحث. دون علامات، أو دون همزة، أو بخطأ، لا تجد المقارنة حرفاً بحرف شيئاً؛ أما البحث المُعدّ فيجد الكتاب ويقول أين هو. مثال مركّب: العناوين والمؤلّفون والرفوف من الخيال.`,
    attente: `الشكل ${iso(4)} · أطيلوا الطابور. كل قارئ يحتفظ بالكتاب أسبوعين. مع ${iso(5)} قرّاء ينتظر آخرهم ${iso(10)} أسابيع بنسخة واحدة، و${iso(6)} بنسختين، و${iso(4)} بثلاث نسخ. وحدّ ${iso(6)} أسابيع مختار للمثال. مثال مركّب.`,
    inventaire: `الشكل ${iso(5)} · أربعة عشر كتاباً للرفّ منها كتابان مُعاران، فالمنتظَر ${iso(12)}. ينقص كتابان، ويأتي كتاب من رفّ آخر، ويوجد كتاب مسجّل «مُعاراً»: ${iso('12 − 2 + 1 + 1 = 12')}. المجموع صحيح، و${iso(4)} كتب تحتاج إلى تحقّق. مثال مركّب: رفّ من الخيال.`,
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      exemplaires: { svg: exemplaires(e.exemplaires, rtl), caption: t.exemplaires, alt: e.exemplaires.alt },
      pret: { svg: pret(e.pret, rtl), caption: t.pret, alt: e.pret.alt, controls: pretControls(locale) },
      recherche: { svg: recherche(e.recherche, rtl), caption: t.recherche, alt: e.recherche.alt, controls: rechercheControls(locale) },
      attente: { svg: attente(e.attente, rtl), caption: t.attente, alt: e.attente.alt, controls: attenteControls(locale) },
      inventaire: { svg: inventaire(e.inventaire, rtl), caption: t.inventaire, alt: e.inventaire.alt, controls: inventaireControls(locale) },
    },
  };
}
