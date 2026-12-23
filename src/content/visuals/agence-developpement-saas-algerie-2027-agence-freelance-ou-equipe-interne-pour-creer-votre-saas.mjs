import { matrix } from '../../lib/visuals/index.mjs';
import { coverArt, qui, blocs, passe, quiControls, blocsControls, STRINGS as SS } from './custom/agencesaas.mjs';
export const slug = 'agence-developpement-saas-algerie-2027-agence-freelance-ou-equipe-interne-pour-creer-votre-saas';
const T = {
  fr: {
    qui: { caption: "Figure 1 · Qui écrit le code de votre SaaS, mois par mois, selon votre situation de départ : en orange l'agence, en blanc votre équipe. Choisissez votre situation pour voir la configuration recommandée. Exemple construit, mois fictifs." },
    grille: { title: 'Agence, freelance ou équipe interne : côte à côte', columns: ['Agence de développement SaaS', 'Développeur freelance', 'Équipe interne'], rows: [
      { label: 'Quand ça convient', cells: ['une première version, sans équipe technique', 'un prototype, ou un lot relu par un technicien', 'un produit qui a ses clients et un responsable technique'] },
      { label: 'Démarrage', cells: ['dès que le périmètre écrit est signé', 'rapide, selon sa disponibilité', 'après le recrutement, compter des mois'] },
      { label: 'Les sept blocs au-delà des écrans', cells: ['couverts par plusieurs profils', 'selon la personne', 'à construire poste par poste'] },
      { label: 'Si une personne part', cells: ["l'agence la remplace, le projet continue", "le projet s'arrête", "la connaissance part, si rien n'est écrit"] },
      { label: 'Qui garde la connaissance', cells: ['dépôt et documentation, si le contrat le dit', 'le freelance, sauf documentation', 'votre équipe'] },
      { label: 'Ce que vous pilotez', cells: ['le périmètre, les démos, les priorités', 'les tâches et la relecture du code', 'le recrutement, la méthode, le produit'] },
    ], caption: "Figure 2 · Les trois options sur six points. Le critère qui départage n'est pas le tarif mais l'endroit où restera la connaissance du produit dans un an. Schéma de principe.", alt: "Grille comparant l'agence de développement SaaS, le développeur freelance et l'équipe interne sur six points : quand l'option convient, le démarrage, la couverture des sept blocs au-delà des écrans, ce qui se passe si une personne part, qui garde la connaissance, et ce que le fondateur pilote." },
    blocs: { caption: "Figure 3 · Au-dessus de la ligne, ce que montre une maquette ; en dessous, les sept blocs qu'un SaaS doit aussi faire tourner. Cochez ce que votre plan contient déjà : le reste passe en orange. Schéma de principe." },
    passe: { caption: "Figure 4 · La passation d'une agence à une équipe interne dans l'exemple de l'associé à temps partiel : documentation dès le premier mois, un dépôt à votre nom, deux mois en binôme, puis une première version publiée par votre équipe. Mois et parts fictifs." },
  },
  en: {
    qui: { caption: 'Figure 1 · Who writes the code of your SaaS, month by month, depending on your starting situation: orange for the agency, white for your team. Pick your situation to see the recommended setup. Constructed example, fictitious months.' },
    grille: { title: 'Agency, freelancer or in-house team: side by side', columns: ['SaaS development agency', 'Freelance developer', 'In-house team'], rows: [
      { label: 'When it fits', cells: ['a first version, with no technical team', 'a prototype, or a package reviewed by a technician', 'a product that has customers and a technical lead'] },
      { label: 'Start', cells: ['as soon as the written scope is signed', 'fast, depending on availability', 'after hiring, count in months'] },
      { label: 'The seven blocks beyond the screens', cells: ['covered by several profiles', 'depends on the person', 'to be built role by role'] },
      { label: 'If one person leaves', cells: ['the agency replaces them, the project goes on', 'the project stops', 'the knowledge leaves, if nothing is written'] },
      { label: 'Who keeps the knowledge', cells: ['repository and docs, if the contract says so', 'the freelancer, unless documented', 'your team'] },
      { label: 'What you steer', cells: ['the scope, the demos, the priorities', 'the tasks and the code review', 'hiring, method, product'] },
    ], caption: 'Figure 2 · The three options on six points. What settles it is not the rate but where the knowledge of the product will sit in a year. Principle diagram.', alt: 'Grid comparing a SaaS development agency, a freelance developer and an in-house team on six points: when the option fits, the start, coverage of the seven blocks beyond the screens, what happens if one person leaves, who keeps the knowledge, and what the founder steers.' },
    blocs: { caption: 'Figure 3 · Above the line, what a mock-up shows; below it, the seven blocks a SaaS must also keep running. Tick what your plan already contains: the rest turns orange. Principle diagram.' },
    passe: { caption: 'Figure 4 · The handover from an agency to an in-house team in the part-time partner example: documentation from month one, a repository in your name, two months in pairs, then a first release published by your team. Fictitious months and shares.' },
  },
  ar: {
    qui: { caption: 'الشكل 1 · من يكتب كود منصتكم SaaS، شهراً بشهر، حسب وضعكم عند الانطلاق: بالبرتقالي الوكالة، وبالأبيض فريقكم. اختاروا وضعكم لتروا الصيغة المقترحة. مثال مركَّب، أشهر خيالية.' },
    grille: { title: 'وكالة أم مستقل أم فريق داخلي: جنباً إلى جنب', columns: ['وكالة تطوير SaaS', 'مطوّر مستقل', 'فريق داخلي'], rows: [
      { label: 'متى يناسب', cells: ['نسخة أولى دون فريق تقني', 'نموذج أولي، أو حزمة يراجعها تقني', 'منتج له زبائن ومسؤول تقني'] },
      { label: 'الانطلاق', cells: ['بمجرد توقيع النطاق المكتوب', 'سريع، حسب توفّره', 'بعد التوظيف، أي بالأشهر'] },
      { label: 'الكتل السبع وراء الشاشات', cells: ['يغطيها عدة اختصاصيين', 'حسب الشخص', 'تُبنى وظيفةً بوظيفة'] },
      { label: 'إذا غادر شخص', cells: ['تعوّضه الوكالة ويستمر المشروع', 'يتوقف المشروع', 'تذهب المعرفة معه إن لم يُكتب شيء'] },
      { label: 'من يحتفظ بالمعرفة', cells: ['المستودع والتوثيق، إن نصّ العقد', 'المستقل، ما لم يوثّق', 'فريقكم'] },
      { label: 'ما تديرونه أنتم', cells: ['النطاق والعروض والأولويات', 'المهام ومراجعة الكود', 'التوظيف والمنهجية والمنتج'] },
    ], caption: 'الشكل 2 · الخيارات الثلاثة على ست نقاط. ما يحسم ليس السعر، بل المكان الذي ستبقى فيه معرفة المنتج بعد سنة. مخطط مبدئي.', alt: 'جدول يقارن وكالة تطوير SaaS والمطوّر المستقل والفريق الداخلي على ست نقاط: متى يناسب كل خيار، والانطلاق، وتغطية الكتل السبع وراء الشاشات، وما يحدث إذا غادر شخص، ومن يحتفظ بالمعرفة، وما يديره المؤسِّس.' },
    blocs: { caption: 'الشكل 3 · فوق الخط، ما يُظهره النموذج؛ وتحته، الكتل السبع التي يجب أن تشغّلها منصة SaaS أيضاً. أشّروا على ما يتضمنه مخططكم مسبقاً: والباقي يصبح برتقالياً. مخطط مبدئي.' },
    passe: { caption: 'الشكل 4 · التسليم من وكالة إلى فريق داخلي في مثال الشريك بدوام جزئي: توثيق منذ الشهر الأول، ومستودع باسمكم، وشهران من العمل الثنائي، ثم أول نسخة ينشرها فريقكم. أشهر وحصص خيالية.' },
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      qui: { svg: qui(e.qui, rtl), caption: t.qui.caption, alt: e.qui.alt, controls: quiControls(locale) },
      opts: { svg: matrix({ title: t.grille.title, columns: t.grille.columns, rows: t.grille.rows, rtl }), caption: t.grille.caption, alt: t.grille.alt },
      blocs: { svg: blocs(e.blocs, rtl), caption: t.blocs.caption, alt: e.blocs.alt, controls: blocsControls(locale) },
      passe: { svg: passe(e.passe, rtl), caption: t.passe.caption, alt: e.passe.alt },
    },
  };
}
