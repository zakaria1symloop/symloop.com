import { matrix } from '../../lib/visuals/index.mjs';
import { coverArt, essai, donnees, cout, mapControls, cprControls, STRINGS as SA } from './custom/agenceia.mjs';
export const slug = 'agence-ia-algerie-2027-choisir-une-entreprise-d-intelligence-artificielle-essai-sur-vos-donnees-cout';
const T = {
  fr: {
    essai: { caption: 'Figure 1 · Les cinquante mêmes questions posées aux trois propositions. A : 15 réponses fausses ; B : 9 ; C : 2. Sur les six questions sans réponse écrite, A et B en inventent quatre chacune, C répond « je ne sais pas » aux six. Entreprise et résultats fictifs.' },
    donnees: { caption: 'Figure 2 · Le chemin d’une question en six étapes, et trois façons de les héberger. En orange, ce qui tourne hors de l’entreprise. Schéma de principe d’un exemple construit.' },
    cout: { caption: 'Figure 3 · Le coût de chaque requête quand le volume monte, en unités relatives. Les API coûtent la même chose à chaque requête ; vos serveurs coûtent de moins en moins par requête. Volumes et coûts fictifs.' },
    grille: { title: 'Sept points, proposition par proposition, avant l’essai', columns: ['Proposition A', 'Proposition B', 'Proposition C'], rows: [
      { label: 'Essai sur vos données', cells: ['démonstration sur leurs exemples', 'essai gratuit, vingt documents', 'essai payant, vos questions'] },
      { label: 'Taux de réponses fausses', cells: ['non mesuré', 'mesuré sur leurs questions', 'mesuré sur les vôtres, seuil écrit'] },
      { label: 'Où tournent les données et le modèle', cells: ['API publique, lieu non précisé', 'plateforme, hors du pays', 'vos serveurs ou Europe, au choix'] },
      { label: 'Coût à l’usage', cells: ['forfait, volume non écrit', 'par utilisateur et par mois', 'par requête, à votre volume'] },
      { label: 'Quand il ne sait pas', cells: ['non décrit', 'message générique', '« je ne sais pas », question transmise'] },
      { label: 'Actions validées par un humain', cells: ['non prévu', 'non concerné', 'retours et commandes validés'] },
      { label: 'Instructions, jeu d’évaluation, code', cells: ['chez l’agence', 'dans la plateforme', 'dans votre dépôt'] },
    ], caption: 'Figure 4 · Sept points, tels que les trois propositions de l’exemple les écrivaient avant l’essai. Les deux premiers ne se vérifient que sur vos questions ; les cinq autres, sur un document. Propositions fictives.', alt: 'Matrice de sept points pour trois propositions : essai sur vos données, taux de réponses fausses, lieu des données et du modèle, coût à l’usage, réponse quand le système ne sait pas, actions validées par un humain, propriété des instructions, du jeu d’évaluation et du code.' },
  },
  en: {
    essai: { caption: 'Figure 1 · The same fifty questions asked to the three proposals. A: 15 wrong answers; B: 9; C: 2. On the six questions with no written answer, A and B invent four each, C answers “I don’t know” to all six. Fictitious company and results.' },
    donnees: { caption: 'Figure 2 · The path of one question in six steps, and three ways to host them. In orange, what runs outside the company. Principle diagram of a constructed example.' },
    cout: { caption: 'Figure 3 · The cost of each request as volume rises, in relative units. APIs cost the same for each request; your servers cost less and less per request. Fictitious volumes and costs.' },
    grille: { title: 'Seven points, proposal by proposal, before the trial', columns: ['Proposal A', 'Proposal B', 'Proposal C'], rows: [
      { label: 'Trial on your data', cells: ['demo on their own examples', 'free trial, twenty documents', 'paid trial, your questions'] },
      { label: 'Wrong-answer rate', cells: ['not measured', 'measured on their questions', 'measured on yours, written threshold'] },
      { label: 'Where data and model run', cells: ['public API, place not stated', 'platform, outside the country', 'your servers or Europe, your choice'] },
      { label: 'Usage cost', cells: ['flat fee, no volume written', 'per user and per month', 'per request, at your volume'] },
      { label: 'When it does not know', cells: ['not described', 'generic message', '“I don’t know”, question handed over'] },
      { label: 'Actions approved by a person', cells: ['not planned', 'not applicable', 'returns and orders approved'] },
      { label: 'Instructions, evaluation set, code', cells: ['at the agency', 'inside the platform', 'in your repository'] },
    ], caption: 'Figure 4 · Seven points, as the three proposals of the example wrote them before the trial. The first two can only be checked on your questions; the other five, on a document. Fictitious proposals.', alt: 'Matrix of seven points for three proposals: trial on your data, wrong-answer rate, where data and model run, usage cost, the answer when the system does not know, actions approved by a person, ownership of instructions, evaluation set and code.' },
  },
  ar: {
    essai: { caption: 'الشكل 1 · الأسئلة الخمسون نفسها مطروحة على العروض الثلاثة. العرض أ: 15 جواباً خاطئاً؛ ب: 9؛ ج: 2. وعلى الأسئلة الستة التي لا جواب مكتوباً لها، يختلق أ وب أربعة أجوبة لكل منهما، ويجيب ج «لا أعرف» عن الستة. مؤسسة ونتائج خيالية.' },
    donnees: { caption: 'الشكل 2 · مسار سؤال واحد في ست مراحل، وثلاث طرق لاستضافتها. بالبرتقالي، ما يعمل خارج المؤسسة. مخطط مبدئي لمثال مركَّب.' },
    cout: { caption: 'الشكل 3 · تكلفة كل طلب حين يرتفع الحجم، بوحدات نسبية. الواجهات البرمجية تكلّف الشيء نفسه في كل طلب؛ وخوادمكم تكلّف أقل فأقل للطلب الواحد. أحجام وتكاليف خيالية.' },
    grille: { title: 'سبع نقاط، عرضاً بعرض، قبل التجربة', columns: ['العرض أ', 'العرض ب', 'العرض ج'], rows: [
      { label: 'تجربة على بياناتكم', cells: ['عرض توضيحي على أمثلتهم', 'تجربة مجانية، عشرون وثيقة', 'تجربة مدفوعة، بأسئلتكم'] },
      { label: 'نسبة الأجوبة الخاطئة', cells: ['غير مقيسة', 'مقيسة على أسئلتهم', 'مقيسة على أسئلتكم، بعتبة مكتوبة'] },
      { label: 'أين تعمل البيانات والنموذج', cells: ['واجهة عامة، المكان غير محدد', 'منصة خارج البلد', 'خوادمكم أو أوروبا، باختياركم'] },
      { label: 'تكلفة الاستعمال', cells: ['مبلغ جزافي، دون حجم مكتوب', 'لكل مستخدم في الشهر', 'لكل طلب، عند حجمكم'] },
      { label: 'حين لا يعرف', cells: ['غير موصوف', 'رسالة عامة', '«لا أعرف»، والسؤال يُحال'] },
      { label: 'أفعال يوافق عليها شخص', cells: ['غير مبرمجة', 'غير معني', 'الإرجاع والطلبيات بموافقة'] },
      { label: 'التعليمات، مجموعة التقييم، الكود', cells: ['لدى الوكالة', 'داخل المنصة', 'في مستودعكم'] },
    ], caption: 'الشكل 4 · سبع نقاط، كما كتبتها العروض الثلاثة في المثال قبل التجربة. النقطتان الأوليان لا يُتحقَّق منهما إلا على أسئلتكم؛ والخمس الأخرى على وثيقة. عروض خيالية.', alt: 'مصفوفة من سبع نقاط لثلاثة عروض: التجربة على بياناتكم، نسبة الأجوبة الخاطئة، مكان البيانات والنموذج، تكلفة الاستعمال، الجواب حين لا يعرف النظام، الأفعال التي يوافق عليها شخص، وملكية التعليمات ومجموعة التقييم والكود.' },
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SA[locale] || SA.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      q50: { svg: essai(e.essai, rtl), caption: t.essai.caption, alt: e.essai.alt },
      map: { svg: donnees(e.donnees, rtl), caption: t.donnees.caption, alt: e.donnees.alt, controls: mapControls(locale) },
      cpr: { svg: cout(e.cout, rtl), caption: t.cout.caption, alt: e.cout.alt, controls: cprControls(locale) },
      pts: { svg: matrix({ title: t.grille.title, columns: t.grille.columns, rows: t.grille.rows, rtl }), caption: t.grille.caption, alt: t.grille.alt },
    },
  };
}
