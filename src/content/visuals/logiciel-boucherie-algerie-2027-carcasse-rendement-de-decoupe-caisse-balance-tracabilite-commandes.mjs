import { coverArt, balance, rendement, etiquette, trace, commandes, balanceControls, traceControls, commandesControls, STRINGS as SS } from './custom/boucherie.mjs';
export const slug = 'logiciel-boucherie-algerie-2027-carcasse-rendement-de-decoupe-caisse-balance-tracabilite-commandes';
const iso = (x) => '⁦' + x + '⁩';
const T = {
  fr: {
    balance: 'Figure 1 · Faites varier le poids des os et du gras : la demi-carcasse L-0405, 120 kg reçus, a donné 68 kg de morceaux, 16 kg de haché et de parures, 2 kg perdus au froid. À 28 kg d’os et de gras, il manque 6 kg et la séance reste ouverte ; de 33 à 35 kg, l’écart est dans le seuil de 1 kg choisi par la boutique ; à partir de 36 kg, il y a trop de poids. Exemple construit : lot, poids, dates et seuil inventés.',
    rendement: 'Figure 2 · Huit séances de mars et d’avril 2027, en kilos vendables pour 100 kg reçus : Fournisseur 1, 330 kg vendables sur 440 kg reçus, soit 75 ; Fournisseur 2, 329 kg sur 470 kg, soit 70. En bas, deux demi-carcasses de 120 kg de la même semaine : 90 kg et 84 kg, 6 kg de différence. Exemple construit : ces poids ne sont pas un repère du métier.',
    etiquette: 'Figure 3 · Un morceau de 1,250 kg passe de la balance à l’étiquette, puis à la caisse. Les treize chiffres se lisent en quatre parties : préfixe du magasin, article, poids en grammes, clé de contrôle ; le lot a son propre code. Trois façons de relier une balance, selon son modèle. Exemple construit : boutique, article, lot, poids et code inventés.',
    trace: 'Figure 4 · Choisissez d’où part la question. D’une étiquette de haché H-0408 : 24 kg faits avec 16 kg de L-0405 et 8 kg de L-0404, deux carcasses et deux fournisseurs. D’un bon de Restaurant A : une carcasse, un fournisseur. De la carcasse L-0405 : 71 étiquettes, 3 bons de livraison, 2 clients en compte, 9 kg en stock. Exemple construit : lots, poids, clients et comptes inventés.',
    commandes: 'Figure 5 · Faites varier le nombre d’agneaux attendus : 40 épaules, 26 gigots, 14 carrés de côtes et 9 colliers sont demandés. Avec 6 agneaux, 12 épaules sont promises et 28 passent en liste d’attente ; il faut 20 agneaux pour les 40 épaules, et il reste alors 51 autres pièces à vendre. Exemple construit : commandes et fiche de découpe inventées.',
  },
  en: {
    balance: 'Figure 1 · Change the weight of the bones and fat: half-carcass L-0405, 120 kg received, gave 68 kg of cuts, 16 kg of mince and trimmings, 2 kg lost in the cold room. At 28 kg of bones and fat, 6 kg are missing and the session stays open; from 33 to 35 kg, the gap is within the 1 kg threshold chosen by the shop; from 36 kg, there is too much weight. Constructed example: lot, weights, dates and threshold invented.',
    rendement: 'Figure 2 · Eight sessions in March and April 2027, in saleable kilos per 100 kg received: Supplier 1, 330 kg saleable out of 440 kg received, that is 75; Supplier 2, 329 kg out of 470 kg, that is 70. Below, two half-carcasses of 120 kg in the same week: 90 kg and 84 kg, a 6 kg difference. Constructed example: these weights are not a trade benchmark.',
    etiquette: 'Figure 3 · A 1.250 kg piece goes from the scale to the label, then to the till. The thirteen digits read in four parts: shop prefix, article, weight in grams, check digit; the lot has its own code. Three ways to connect a scale, depending on its model. Constructed example: shop, article, lot, weight and code invented.',
    trace: 'Figure 4 · Choose where the question starts. From a label of mince H-0408: 24 kg made with 16 kg of L-0405 and 8 kg of L-0404, two carcasses and two suppliers. From a delivery note of Restaurant A: one carcass, one supplier. From carcass L-0405: 71 labels, 3 delivery notes, 2 account customers, 9 kg in stock. Constructed example: lots, weights, customers and counts invented.',
    commandes: 'Figure 5 · Change the number of lambs expected: 40 shoulders, 26 legs, 14 racks and 9 necks are asked for. With 6 lambs, 12 shoulders are promised and 28 go to the waiting list; it takes 20 lambs for the 40 shoulders, and then 51 other pieces are left to sell. Constructed example: orders and cutting sheet invented.',
  },
  ar: {
    balance: `الشكل 1 · غيّروا وزن العظم والدهن: نصف الذبيحة ${iso('L-0405')}، ${iso(120)} كغ مستلَمة، أعطى ${iso(68)} كغ من القطع، و${iso(16)} كغ من المفروم والقصاصات، ونقص ${iso(2)} كغ في غرفة التبريد. عند ${iso(28)} كغ من العظم والدهن، ينقص ${iso(6)} كغ وتبقى الحصة مفتوحة؛ ومن ${iso(33)} إلى ${iso(35)} كغ، يكون الفارق ضمن الحدّ الذي اختاره المحل (${iso(1)} كغ)؛ وابتداءً من ${iso(36)} كغ، يصير الوزن زائداً. مثال مركّب: الدفعة والأوزان والتواريخ والحدّ مخترَعة.`,
    rendement: `الشكل 2 · ثماني حصص تقطيع في مارس وأفريل ${iso(2027)}، بالكيلوغرامات القابلة للبيع من كل ${iso(100)} كغ مستلَمة: المورّد ${iso(1)}، ${iso(330)} كغ قابلة للبيع من ${iso(440)} كغ مستلَمة، أي ${iso(75)}؛ والمورّد ${iso(2)}، ${iso(329)} كغ من ${iso(470)} كغ، أي ${iso(70)}. وفي الأسفل، نصفا ذبيحة بوزن ${iso(120)} كغ في الأسبوع نفسه: ${iso(90)} كغ و${iso(84)} كغ، والفارق ${iso(6)} كغ. مثال مركّب: هذه الأوزان ليست مرجعاً للمهنة.`,
    etiquette: `الشكل 3 · قطعة وزنها ${iso('1.250')} كغ تنتقل من الميزان إلى الملصق، ثم إلى الصندوق. تُقرأ الأرقام الثلاثة عشر في أربعة أجزاء: بادئة المحل، والصنف، والوزن بالغرام، ورقم التحقّق؛ وللدفعة رمزها الخاص. ثلاث طرق لربط الميزان، حسب طرازه. مثال مركّب: المحل والصنف والدفعة والوزن والرمز مخترَعة.`,
    trace: `الشكل 4 · اختاروا من أين ينطلق السؤال. من ملصق المفروم ${iso('H-0408')}: ${iso(24)} كغ صُنعت من ${iso(16)} كغ من ${iso('L-0405')} و${iso(8)} كغ من ${iso('L-0404')}، أي ذبيحتان ومورّدان. من وصل للمطعم أ: ذبيحة واحدة ومورّد واحد. من الذبيحة ${iso('L-0405')}: ${iso(71)} ملصقاً، و${iso(3)} وصولات تسليم، وزبونان بالحساب، و${iso(9)} كغ في المخزون. مثال مركّب: الدفعات والأوزان والزبائن والأعداد مخترَعة.`,
    commandes: `الشكل 5 · غيّروا عدد الخرفان المنتظرة: المطلوب ${iso(40)} كتفاً، و${iso(26)} فخذاً، و${iso(14)} صفّ ضلوع، و${iso(9)} رقاب. مع ${iso(6)} خرفان، يوعد بـ${iso(12)} كتفاً وتنتقل ${iso(28)} إلى قائمة الانتظار؛ ويلزم ${iso(20)} خروفاً لتلبية ${iso(40)} كتفاً، فتبقى حينها ${iso(51)} قطعة أخرى للبيع. مثال مركّب: الطلبات وجدول التقطيع مخترَعة.`,
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      balance: { svg: balance(e.balance, rtl), caption: t.balance, alt: e.balance.alt, controls: balanceControls(locale) },
      rendement: { svg: rendement(e.rendement, rtl), caption: t.rendement, alt: e.rendement.alt },
      etiquette: { svg: etiquette(e.etiquette, rtl), caption: t.etiquette, alt: e.etiquette.alt },
      trace: { svg: trace(e.trace, rtl), caption: t.trace, alt: e.trace.alt, controls: traceControls(locale) },
      commandes: { svg: commandes(e.commandes, rtl), caption: t.commandes, alt: e.commandes.alt, controls: commandesControls(locale) },
    },
  };
}
