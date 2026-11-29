import { cover, steps } from '../../lib/visuals/index.mjs';
import { devis, devisControls, propriete, mois, STRINGS as SA } from './custom/agenceweb.mjs';
export const slug = 'agence-de-developpement-web-algerie-2027-comment-choisir-deux-devis-code-et-comptes-a-votre-nom';
const I = (x) => '⁦' + x + '⁩';
const T = {
  fr: {
    cover: { eyebrow: 'Agence web · Algérie · 2027', title: ['Choisir une agence web', 'sur ce qu’elle écrit'], subtitle: 'Deux devis comparés ligne par ligne, code et comptes à votre nom, vitesse mesurée sur un téléphone', left: { label: 'Devis A', sub: '0 ligne écrite sur 6' }, right: { label: 'Devis B', sub: '5 lignes écrites sur 6' } },
    devis: { caption: 'Figure 1 · Deux devis pour le même site de quatorze pages. Le devis A n’écrit aucune des six lignes, en laisse trois floues et trois absentes ; le devis B en écrit cinq et laisse floue la maintenance. La colonne du milieu se règle sur ce que votre propre devis écrit. Exemple type, devis et agences fictifs, montants non montrés.' },
    test: { title: 'Le test à faire avant de signer, en six points', items: [
      { label: 'Périmètre écrit', sub: 'pages, formulaires, rôles et contenus listés dans une annexe' },
      { label: 'Maquette avant le devis', sub: 'trois ou quatre écrans clés, validés avant le chiffrage' },
      { label: 'Code dans votre dépôt', sub: 'un dépôt Git dont votre société est propriétaire, dès la semaine 1', accent: true },
      { label: 'Comptes à votre nom', sub: 'domaine, hébergement, mesure d’audience, administrateur' },
      { label: 'Vitesse mesurée', sub: 'sur un téléphone de milieu de gamme, avec un chiffre écrit' },
      { label: 'Démos et après', sub: 'une démo toutes les deux semaines, l’après-lancement écrit' },
    ], caption: 'Figure 2 · Six points à demander par écrit à chaque agence consultée. Le point accentué, le code dans un dépôt à votre nom, est celui qu’on découvre le plus souvent trop tard : le jour où l’on veut changer d’agence.', alt: 'Six points : périmètre écrit, maquette avant le devis, code dans votre dépôt (accentué), comptes à votre nom, vitesse mesurée, démos et après-lancement.' },
    propriete: { caption: 'Figure 3 · Cinq comptes passent du côté de l’agence au vôtre : domaine, hébergement, dépôt de code, mesure d’audience, administrateur. L’agence n’y garde qu’une invitation ou un compte nommé, que vous pouvez retirer. Exemple type, rôles génériques.' },
    mois: { caption: 'Figure 4 · Le premier mois après la signature : comptes et dépôt à votre nom dès le premier jour, maquette validée le cinquième, une démo au quatorzième et au vingt-huitième jour, la vitesse mesurée entre les deux. Exemple type, dates fictives.' },
  },
  en: {
    cover: { eyebrow: 'Web agency · Algeria · 2027', title: ['Choosing a web agency', 'on what it writes'], subtitle: 'Two quotes compared line by line, code and accounts in your name, speed measured on a phone', left: { label: 'Quote A', sub: '0 line written out of 6' }, right: { label: 'Quote B', sub: '5 lines written out of 6' } },
    devis: { caption: 'Figure 1 · Two quotes for the same fourteen-page website. Quote A writes none of the six lines, leaving three vague and three absent; quote B writes five and leaves maintenance vague. The middle column follows what your own quote writes. Typical example, fictitious quotes and agencies, amounts not shown.' },
    test: { title: 'The test to run before signing, in six points', items: [
      { label: 'Written scope', sub: 'pages, forms, roles and content listed in an appendix' },
      { label: 'Mock-up before the quote', sub: 'three or four key screens, approved before pricing' },
      { label: 'Code in your name', sub: 'a Git repository your company owns, from week 1', accent: true },
      { label: 'Accounts in your name', sub: 'domain, hosting, analytics, administrator' },
      { label: 'Speed measured', sub: 'on a mid-range phone, with a written figure' },
      { label: 'Demos and after', sub: 'a demo every two weeks, after launch in writing' },
    ], caption: 'Figure 2 · Six points to ask in writing from every agency you consult. The accented point, the code in a repository in your name, is the one most often discovered too late: on the day you want to change agency.', alt: 'Six points: written scope, mock-up before the quote, code in your name (accented), accounts in your name, speed measured, demos and after launch.' },
    propriete: { caption: 'Figure 3 · Five accounts move from the agency’s side to yours: domain, hosting, code repository, analytics, administrator. The agency keeps only an invitation or a named account, which you can remove. Typical example, generic roles.' },
    mois: { caption: 'Figure 4 · The first month after signing: accounts and repository in your name from day one, mock-up approved on day five, a demo on day fourteen and day twenty-eight, speed measured in between. Typical example, fictitious dates.' },
  },
  ar: {
    cover: { eyebrow: 'وكالة ويب · الجزائر · 2027', title: ['اختيار وكالة ويب', 'بما تكتبه'], subtitle: 'عرضا سعر يُقارَنان سطراً بسطر، الكود والحسابات باسمكم، والسرعة مقيسة على هاتف', left: { label: 'العرض أ', sub: '0 سطر مكتوب من 6' }, right: { label: 'العرض ب', sub: '5 أسطر مكتوبة من 6' } },
    devis: { caption: 'الشكل 1 · عرضا سعر للموقع نفسه من أربع عشرة صفحة. العرض أ لا يكتب أياً من الأسطر الستة، ويترك ثلاثة غامضة وثلاثة غائبة؛ والعرض ب يكتب خمسة ويترك الصيانة غامضة. والعمود الأوسط يتبع ما يكتبه عرضكم أنتم. مثال نموذجي، عروض ووكالات خيالية، والمبالغ غير معروضة.' },
    test: { title: 'الاختبار الذي يُجرى قبل التوقيع، في ست نقاط', items: [
      { label: 'نطاق عمل مكتوب', sub: 'الصفحات، الاستمارات، الأدوار، والمحتويات في ملحق' },
      { label: 'نموذج قبل العرض', sub: 'ثلاث أو أربع شاشات أساسية، مصادَق عليها قبل التسعير' },
      { label: 'الكود باسمكم', sub: 'مستودع ' + I('Git') + ' تملكه شركتكم، منذ الأسبوع الأول', accent: true },
      { label: 'الحسابات باسمكم', sub: 'اسم النطاق، الاستضافة، قياس الزيارات، وحساب المدير' },
      { label: 'سرعة مقيسة', sub: 'على هاتف متوسط المستوى، برقم مكتوب' },
      { label: 'العروض وما بعدها', sub: 'عرض تجريبي كل أسبوعين، وما بعد الإطلاق مكتوب' },
    ], caption: 'الشكل 2 · ست نقاط تُطلَب كتابةً من كل وكالة تستشيرونها. النقطة المبرزة، الكود في مستودع باسمكم، هي التي تُكتشَف في أغلب الأحيان متأخرة: يوم تريدون تغيير الوكالة.', alt: 'ست نقاط: نطاق عمل مكتوب، نموذج قبل العرض، الكود باسمكم (مبرزة)، الحسابات باسمكم، سرعة مقيسة، والعروض التجريبية وما بعد الإطلاق.' },
    propriete: { caption: 'الشكل 3 · خمسة حسابات تنتقل من جهة الوكالة إلى جهتكم: اسم النطاق، الاستضافة، مستودع الكود، قياس الزيارات، وحساب المدير. ولا تحتفظ الوكالة فيها إلا بدعوة أو بحساب باسم شخص، يمكنكم سحبه. مثال نموذجي، أدوار عامة.' },
    mois: { caption: 'الشكل 4 · الشهر الأول بعد التوقيع: الحسابات والمستودع باسمكم منذ اليوم الأول، النموذج مصادَق عليه في اليوم الخامس، عرض تجريبي في اليوم الرابع عشر وفي اليوم الثامن والعشرين، والسرعة مقيسة بينهما. مثال نموذجي، تواريخ خيالية.' },
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SA[locale] || SA.fr;
  const rtl = locale === 'ar';
  return {
    cover: cover({ ...t.cover, rtl }),
    figures: {
      devis: { svg: devis(e.devis, rtl), caption: t.devis.caption, alt: e.devis.alt, controls: devisControls(e.devis) },
      test: { svg: steps({ title: t.test.title, steps: t.test.items, arrows: true, rtl }), caption: t.test.caption, alt: t.test.alt },
      propriete: { svg: propriete(e.propriete, rtl), caption: t.propriete.caption, alt: e.propriete.alt },
      mois: { svg: mois(e.mois, rtl), caption: t.mois.caption, alt: e.mois.alt },
    },
  };
}
