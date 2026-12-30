import { coverArt, plateau, boites, comptoir, portes, etiquette, plateauControls, boitesControls, comptoirControls, portesControls, etiquetteControls, STRINGS as SS } from './custom/plateau-gateaux.mjs';
export const slug = 'logiciel-gestion-evenement-algerie-2027-inscriptions-badges-check-in-salon-congres-conference';
const T = {
  fr: {
    plateau: 'Figure 1 · Une salle de 300 sièges, trois inscrits sur quatre qui viennent. De 300 à 420 inscriptions acceptées : 225 à 315 personnes attendues, 75 à 0,2 sièges vides en moyenne, et le risque d’en voir arriver plus de 300. Loi binomiale : chacun décide seul, ce qui est une simplification. Un siège n’est pas une autorisation. Exemple construit.',
    boites: 'Figure 2 · 24 inscriptions inventées, une personne qui dit « Yacine Ben Ali, société C ». Quatre recherches vraiment exécutées : 0, 1, 4 et 1 ligne. La deuxième trouve une autre personne. Pour l’orthographe voisine, les lettres arabes passent en lettres latines, puis les voyelles tombent. Exemple construit.',
    comptoir: 'Figure 3 · 612 inscrits, 84 à l’atelier de 11 heures. Personnes à prévenir : 84, 84, 84 ou 612. Dérangées pour rien par un message à tous : 612 − 84 = 528, ou 612 − 612 = 0. Cas particuliers : 23 personnes avec deux ateliers qui se chevauchent, 84 − 31 = 53 sans place. Exemple construit.',
    portes: 'Figure 4 · Les portes d’un salon d’un jour. Entrées par heure : 180, 140, 70, 30, 64, 46, 18, 4. Sorties : 0, 12, 38, 96, 41, 52, 88, 225. Parmi les entrées, 62 retours de déjeuner : 552 − 62 = 490 personnes différentes. Exemple construit.',
    etiquette: 'Figure 5 · Un badge de 120 × 72 mm, 56 mm de hauteur à partager. Société 7 mm, rôle 8, code 18, ateliers 9, téléphone 6. Le nom garde le reste sur deux lignes, chacune haute de 1,6 fois ses lettres. Règle d’exemple, pas une norme. Exemple construit.',
  },
  en: {
    plateau: 'Figure 1 · A hall of 300 seats, three registered people out of four who come. From 300 to 420 registrations accepted: 225 to 315 people expected, 75 to 0.2 empty seats on average, and the risk of more than 300 arriving. Binomial law: each person decides alone, which is a simplification. A seat is not an authorisation. Constructed example.',
    boites: 'Figure 2 · 24 invented registrations, one person who says “Yacine Ben Ali, company C”. Four searches really run: 0, 1, 4 and 1 line. The second one finds another person. For close spellings, Arabic letters are turned into Latin ones, then the vowels are dropped. Constructed example.',
    comptoir: 'Figure 3 · 612 registered, 84 for the 11 o’clock workshop. People to tell: 84, 84, 84 or 612. Disturbed for nothing by a message to all: 612 − 84 = 528, or 612 − 612 = 0. Particular cases: 23 people with two overlapping workshops, 84 − 31 = 53 without a place. Constructed example.',
    portes: 'Figure 4 · The doors of a one-day exhibition. Entries per hour: 180, 140, 70, 30, 64, 46, 18, 4. Exits: 0, 12, 38, 96, 41, 52, 88, 225. Among the entries, 62 returns from lunch: 552 − 62 = 490 different people. Constructed example.',
    etiquette: 'Figure 5 · A badge of 120 × 72 mm, 56 mm of height to share. Company 7 mm, role 8, code 18, workshops 9, phone 6. The name keeps the rest on two lines, each 1.6 times as high as its letters. An example rule, not a standard. Constructed example.',
  },
  ar: {
    plateau: 'الشكل 1 · قاعة من 300 مقعد، ويحضر ثلاثة من كل أربعة مسجّلين. من 300 إلى 420 تسجيلاً مقبولاً: الحضور المتوقع من 225 إلى 315، والمقاعد الفارغة في المتوسط من 75 إلى 0.2، وخطر وصول أكثر من 300 شخص. توزيع ذو حدين: كل شخص يقرر وحده، وهذا تبسيط. والمقعد ليس ترخيصاً. مثال مركّب.',
    boites: 'الشكل 2 · 24 تسجيلاً من نسج الخيال، وشخص يقول «ياسين بن علي، من شركة ج». أربع عمليات بحث نُفّذت فعلاً، وعدد الأسطر: 0 ثم 1 ثم 4 ثم 1. والثانية تجد شخصاً آخر. في الكتابات المتقاربة تتحول الحروف العربية إلى لاتينية، ثم تُحذف حروف المد والحركات. مثال مركّب.',
    comptoir: 'الشكل 3 · 612 مسجّلاً، منهم 84 في ورشة الساعة 11. من يجب إخبارهم: 84 أو 84 أو 84 أو 612. ومن تزعجهم رسالة إلى الجميع بلا سبب: 612 − 84 = 528، أو 612 − 612 = 0. حالات خاصة: 23 شخصاً لديهم ورشتان متداخلتان، و84 − 31 = 53 بلا مكان. مثال مركّب.',
    portes: 'الشكل 4 · أبواب معرض من يوم واحد. الدخول في كل ساعة: 180، 140، 70، 30، 64، 46، 18، 4. والخروج: 0، 12، 38، 96، 41، 52، 88، 225. ومن بين مرات الدخول 62 عودة من الغداء: 552 − 62 = 490 شخصاً مختلفاً. مثال مركّب.',
    etiquette: 'الشكل 5 · بطاقة من 120 × 72 مم، وفيها ارتفاع من 56 مم نتقاسمه. الشركة 7 مم، والصفة 8، والرمز 18، والورشات 9، والهاتف 6. ويحتفظ الاسم بالباقي على سطرين، ارتفاع كل منهما 1.6 مرة ارتفاع حروفه. قاعدة للمثال وليست معياراً. مثال مركّب.',
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      plateau: { svg: plateau(e.plateau, rtl), caption: t.plateau, alt: e.plateau.alt, controls: plateauControls(locale) },
      boites: { svg: boites(e.boites, rtl), caption: t.boites, alt: e.boites.alt, controls: boitesControls(locale) },
      comptoir: { svg: comptoir(e.comptoir, rtl), caption: t.comptoir, alt: e.comptoir.alt, controls: comptoirControls(locale) },
      portes: { svg: portes(e.portes, rtl), caption: t.portes, alt: e.portes.alt, controls: portesControls(locale) },
      etiquette: { svg: etiquette(e.etiquette, rtl), caption: t.etiquette, alt: e.etiquette.alt, controls: etiquetteControls(locale) },
    },
  };
}
