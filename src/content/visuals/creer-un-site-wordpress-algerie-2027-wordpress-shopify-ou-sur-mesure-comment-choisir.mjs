import { coverArt, maison, besoins, pile, maisonControls, besoinsControls, pileControls, STRINGS as OS } from './custom/sitewp.mjs';
export const slug = 'creer-un-site-wordpress-algerie-2027-wordpress-shopify-ou-sur-mesure-comment-choisir';
const T = {
  fr: {
    maison: 'Figure 1 · Choisissez une des trois voies : un logiciel installé avec un thème et des extensions, une boutique louée, un site sur mesure. Le site est dessiné comme une maison à six choses numérotées (nom de domaine, hébergement, logiciel ou code, design, contenu, clients et commandes) : en trait plein ce qui est à vous, en pointillés qui défilent ce qui est loué, en bleu ce qui est à vous si c’est écrit ou à vérifier. Le chariot montre ce que vous emportez le jour où vous partez. Exemple construit : trois familles d’outils, pas les conditions d’un outil précis.',
    besoins: 'Figure 2 · Activez vos besoins : boutique, paiement à la livraison avec livraison par wilaya, trois langues, compte client relié à votre logiciel de gestion, réservation, place de marché. Dans chacune des trois tours, un étage apparaît : prêt dans l’outil, ajout à vérifier (une extension ou une application à ajouter, ou une fonction à vérifier sur les pages de l’outil), ou à construire. Le rez-de-chaussée, des pages et un blog, est toujours là. Exemple construit : ce qu’un outil précis sait faire se vérifie sur ses propres pages.',
    pile: 'Figure 3 · Faites varier le nombre d’extensions installées sur un même site : la pile de briques monte et penche, chaque brique porte une mise à jour à essayer, des éclairs marquent les pièces qui peuvent se gêner, et l’écran du téléphone se remplit. Sous le dessin, le travail du mois à cette taille. Exemple construit : une mise à jour par extension chaque mois est une hypothèse, le nombre de paires est un calcul et non un nombre de conflits, et le poids de la page est dessiné sans unité.',
  },
  en: {
    maison: 'Figure 1 · Choose one of the three ways: installed software with a theme and extensions, a rented shop, a custom site. The site is drawn as a house with six numbered things (domain name, hosting, software or code, design, content, customers and orders): a solid line for what is yours, running dashes for what is rented, blue for what is yours if it is written or is to be checked. The cart shows what you take with you the day you leave. Constructed example: three families of tools, not the conditions of a given tool.',
    besoins: 'Figure 2 · Switch your needs on: shop, cash on delivery with delivery by wilaya, three languages, customer account linked to your management software, booking, marketplace. In each of the three towers, a floor appears: ready in the tool, add-on to check (an extension or an app to add, or a function to check on the tool’s pages), or to build. The ground floor, pages and a blog, is always there. Constructed example: what a given tool can do is checked on its own pages.',
    pile: 'Figure 3 · Change the number of extensions installed on one site: the pile of bricks rises and leans, each brick carries an update to try, bolts mark the parts that can get in each other’s way, and the phone’s screen fills up. Under the drawing, the month’s work at that size. Constructed example: one update per extension each month is an assumption, the number of pairs is a calculation and not a number of conflicts, and the weight of the page is drawn with no unit.',
  },
  ar: {
    maison: 'الشكل 1 · اختاروا طريقاً من الطرق الثلاث: برنامج مثبَّت مع قالب وإضافات، أو متجر مستأجَر، أو موقع على المقاس. الموقع مرسوم على شكل بيت فيه ستة أشياء مرقَّمة (اسم النطاق، والاستضافة، والبرنامج أو الكود، والتصميم، والمحتوى، والزبائن والطلبيات): بخط متصل ما هو ملككم، وبخط متقطع متحرك ما هو مستأجَر، وبالأزرق ما هو ملككم إذا كُتب ذلك أو ما يُتحقَّق منه. والعربة تُظهر ما تأخذونه يوم ترحلون. مثال مركّب: ثلاث عائلات من الأدوات، لا شروط أداة بعينها.',
    besoins: 'الشكل 2 · فعّلوا حاجاتكم: متجر، والدفع عند الاستلام مع التوصيل حسب الولاية، وثلاث لغات، وحساب زبون مربوط ببرنامج التسيير عندكم، والحجز، وسوق متعددة البائعين. في كل برج من الأبراج الثلاثة يظهر طابق: جاهز في الأداة، أو إضافة يُتحقَّق منها (إضافة أو تطبيق يُضاف، أو وظيفة يُتحقَّق منها في صفحات الأداة)، أو يُبنى. والطابق الأرضي، صفحات ومدوّنة، موجود دائماً. مثال مركّب: ما تستطيعه أداة بعينها يُتحقَّق منه في صفحاتها هي.',
    pile: 'الشكل 3 · غيّروا عدد الإضافات المثبَّتة على الموقع نفسه: ترتفع كومة القطع وتميل، وعلى كل قطعة تحديث يُجرَّب، وعلامات تدل على القطع التي قد يعطّل بعضها بعضاً، وشاشة الهاتف تمتلئ. وتحت الرسم، عمل الشهر عند هذا الحجم. مثال مركّب: تحديث واحد لكل إضافة كل شهر فرضية، وعدد الأزواج حساب لا عدد تعارضات، ووزن الصفحة مرسوم دون وحدة.',
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = OS[locale] || OS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      maison: { svg: maison(e.maison, rtl), caption: t.maison, alt: e.maison.alt, controls: maisonControls(locale) },
      besoins: { svg: besoins(e.besoins, rtl), caption: t.besoins, alt: e.besoins.alt, controls: besoinsControls(locale) },
      pile: { svg: pile(e.pile, rtl), caption: t.pile, alt: e.pile.alt, controls: pileControls(locale) },
    },
  };
}
