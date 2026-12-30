import { coverArt, montre, certificat, comptes, portfolio, preuves, montreControls, portfolioControls, preuvesControls, STRINGS as VS } from './custom/verifications.mjs';
export const slug = 'meilleure-societe-de-developpement-en-algerie-2027-10-verifications-certificat-iso-portfolio-avis';
const T = {
  fr: {
    montre: 'Figure 1 · Choisissez ce que montre le site d’une société de développement : certificat, portfolio, logos, avis, badge ou équipe. La tuile choisie s’allume, et quatre cartes disent ce que le site montre, le signal à éviter, où vérifier en deux minutes, et à quoi ressemble une bonne réponse. Exemple construit : textes inventés, aucune société visée.',
    certificat: 'Figure 2 · Vérifier un certificat affiché sur un site, en quatre étapes : le logo « certifié ISO 9001 » sur le site, le certificat demandé en PDF avec son numéro, son organisme, son périmètre et ses dates, la recherche dans IAF CertSearch (trouvé ou non trouvé, sans conclure qu’un certificat non trouvé est faux), puis la confirmation demandée à l’organisme de certification. Exemple construit : le numéro EX-0000-000 et l’organisme X sont inventés.',
    comptes: 'Figure 3 · Deux façons de publier les applications de quatre clients : à gauche, toutes sous un seul compte développeur, celui du prestataire Studio X ; à droite, chacune sous le compte de son client, avec Studio X invité comme membre. Le nom du développeur, public sur les stores, est souligné sous chaque application. En bas : qui détient le compte détient la fiche, les utilisateurs et les mises à jour. Exemple construit : Studio X et les clients A à D sont inventés.',
    portfolio: 'Figure 4 · Faites varier, de 0 à 8, le nombre d’applications d’un portfolio publiées sous le seul compte du prestataire ; les autres sont sous le compte de leur client. Les fiches changent de nom de développeur, la barre et les deux compteurs suivent, et le panneau du bas dit ce que cela apprend à l’acheteur. Exemple construit : applications, clients et Studio X inventés.',
    preuves: 'Figure 5 · Allumez les preuves que vous avez vraiment obtenues hors du site, parmi les dix vérifications de cette page. Chaque case de la barre se remplit, chaque carte passe de « inconnu » à ce que vous savez, et le texte sous le dessin liste ce que vous ne savez pas encore. Au départ, deux preuves sont allumées : projets ouverts et devis. Exemple construit.',
  },
  en: {
    montre: 'Figure 1 · Choose what a development company’s site shows: certificate, portfolio, logos, reviews, badge or team. The chosen tile lights up, and four cards say what the site shows, the signal to avoid, where to check in two minutes, and what a good answer looks like. Constructed example: texts invented, no company targeted.',
    certificat: 'Figure 2 · Checking a certificate shown on a site, in four steps: the “ISO 9001 certified” logo on the site, the certificate requested as a PDF with its number, body, scope and dates, the search in IAF CertSearch (found or not found, without concluding that a certificate not found is false), then the confirmation asked of the certification body. Constructed example: number EX-0000-000 and body X are invented.',
    comptes: 'Figure 3 · Two ways of publishing four clients’ apps: on the left, all under one developer account, the provider Studio X’s; on the right, each under its client’s own account, with Studio X invited as a member. The developer name, public on the stores, is underlined under each app. At the bottom: whoever holds the account holds the listing, the users and the updates. Constructed example: Studio X and clients A to D are invented.',
    portfolio: 'Figure 4 · Change, from 0 to 8, how many apps in a portfolio are published under the provider’s single account; the others are under their client’s account. The listings change developer name, the bar and the two counters follow, and the bottom panel says what it tells the buyer. Constructed example: apps, clients and Studio X invented.',
    preuves: 'Figure 5 · Switch on the proofs you really obtained outside the site, among the ten checks on this page. Each box of the bar fills, each card turns from “unknown” to what you know, and the text under the drawing lists what you do not know yet. At the start, two proofs are on: projects opened and quote. Constructed example.',
  },
  ar: {
    montre: 'الشكل 1 · اختاروا ما يعرضه موقع شركة تطوير: الشهادة، أو معرض الأعمال، أو الشعارات، أو التقييمات، أو الشارة، أو الفريق. تضيء البطاقة المختارة، وتقول أربع بطاقات ما يعرضه الموقع، والإشارة التي يجب تجنّبها، وأين تتحقّقون في دقيقتين، وكيف يبدو الجواب الجيّد. مثال مركّب: نصوص مخترَعة، ولا شركة مقصودة.',
    certificat: 'الشكل 2 · التحقّق من شهادة معروضة على موقع، في أربع مراحل: شعار «حاصلة على ISO 9001» على الموقع، ثم الشهادة المطلوبة بصيغة PDF برقمها وهيئتها ونطاقها وتواريخها، ثم البحث في IAF CertSearch (موجودة أو غير موجودة، دون استنتاج أن الشهادة غير الموجودة كاذبة)، ثم التأكيد المطلوب من هيئة الإشهاد. مثال مركّب: الرقم EX-0000-000 والهيئة X مخترَعان.',
    comptes: 'الشكل 3 · طريقتان لنشر تطبيقات أربعة زبائن: على اليمين، كلها تحت حساب مطوّر واحد، هو حساب المزوّد Studio X؛ وعلى اليسار، كل تطبيق تحت حساب زبونه، و Studio X مدعوّ كعضو. اسم المطوّر، العلنيّ في المتاجر، مُسطَّر تحت كل تطبيق. وفي الأسفل: من يملك الحساب يملك صفحة التطبيق ومستخدميه وتحديثاته. مثال مركّب: Studio X والزبائن أ إلى د مخترَعون.',
    portfolio: 'الشكل 4 · غيّروا، من 0 إلى 8، عدد تطبيقات معرض الأعمال المنشورة تحت حساب المزوّد الوحيد؛ والبقية تحت حساب زبونها. تتغيّر أسماء المطوّرين على الصفحات، ويتبعها الشريط والعدّادان، وتقول اللوحة السفلى ما يتعلّمه المشتري من ذلك. مثال مركّب: التطبيقات والزبائن و Studio X مخترَعة.',
    preuves: 'الشكل 5 · فعّلوا الأدلّة التي حصّلتموها حقاً خارج الموقع، من بين التحقّقات العشرة في هذه الصفحة. تمتلئ كل خانة في الشريط، وتنتقل كل بطاقة من «مجهول» إلى ما تعرفونه، ويعدّد النص تحت الرسم ما لا تعرفونه بعد. في البداية، دليلان مفعَّلان: المشاريع المفتوحة وعرض السعر. مثال مركّب.',
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = VS[locale] || VS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      montre: { svg: montre(e.montre, rtl), caption: t.montre, alt: e.montre.alt, controls: montreControls(locale) },
      certificat: { svg: certificat(e.certificat, rtl), caption: t.certificat, alt: e.certificat.alt },
      comptes: { svg: comptes(e.comptes, rtl), caption: t.comptes, alt: e.comptes.alt },
      portfolio: { svg: portfolio(e.portfolio, rtl), caption: t.portfolio, alt: e.portfolio.alt, controls: portfolioControls(locale) },
      preuves: { svg: preuves(e.preuves, rtl), caption: t.preuves, alt: e.preuves.alt, controls: preuvesControls(locale) },
    },
  };
}
