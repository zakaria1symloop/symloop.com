import { matrix } from '../../lib/visuals/index.mjs';
import { coverArt, heure, besoin, partir, besoinControls, partirControls, STRINGS as SS } from './custom/siteia.mjs';
export const slug = 'creer-un-site-internet-avec-ia-algerie-2027-outil-gratuit-ou-agence-ce-que-vous-obtenez';
const I = (x) => '⁦' + x + '⁩';
const T = {
  fr: {
    heure: { caption: "Figure 1 · Une heure type avec un générateur de site IA : la structure, les textes, les photos et trois pages en ligne, puis les cinq choses qui manquent encore à une entreprise en Algérie. Illustratif, aucun outil nommé." },
    grille: { title: 'Générateur IA, constructeur gratuit ou site sur mesure', columns: ['Générateur de site IA', 'Constructeur, formule gratuite', 'Site sur mesure'], rows: [
      { label: 'En une heure', cells: ['quelques pages, textes et photos', 'un modèle à remplir', 'un périmètre écrit, pas encore un site'] },
      { label: 'Nom de domaine à votre nom', cells: ["selon l'outil, à vérifier", "souvent une sous-adresse de l'outil", 'enregistré à votre nom'] },
      { label: 'Arabe et français, droite à gauche', cells: ["selon l'outil, à tester", "selon l'outil, à tester", 'prévu dès les maquettes'] },
      { label: 'Vitesse sur téléphone, réseau faible', cells: ['dépend du modèle et des photos', 'dépend du modèle et des photos', 'un budget de poids par page'] },
      { label: 'Paiement CIB / Edahabia', cells: ['rarement prévu', 'rarement prévu', 'intégré avec votre banque'] },
      { label: 'Réservation, espace client, stock', cells: ["modules standard, selon l'outil", "modules standard, selon l'outil", 'reliés à vos dossiers et au stock'] },
      { label: 'Partir avec vos contenus', cells: ["export selon l'outil", "export selon l'outil", 'code, contenus et comptes à votre nom'] },
    ], caption: "Figure 2 · Ce que donnent un générateur IA, la formule gratuite d'un constructeur en ligne et un site sur mesure, sur sept points. Les possibilités changent d'un outil et d'une formule à l'autre : vérifiez-les sur le vôtre. Schéma de principe.", alt: "Grille comparant un générateur de site IA, la formule gratuite d'un constructeur en ligne et un site sur mesure sur sept points : ce qu'on obtient en une heure, le nom de domaine à votre nom, l'arabe et le français de droite à gauche, la vitesse sur téléphone en réseau faible, le paiement CIB / Edahabia, la réservation, l'espace client et le stock, et la possibilité de partir avec vos contenus." },
    besoin: { caption: "Figure 3 · Cochez ce que votre site doit faire : l'aiguille se place sur la solution qui suffit, outil IA ou gratuit, constructeur payant ou site sur mesure. C'est le besoin le plus exigeant qui décide. Exemple construit, classement indicatif." },
    partir: { caption: "Figure 4 · Ce qui se récupère, ce qui se reprend ou se demande, et ce qui se reconstruit quand on passe au sur mesure, selon le site actuel ; en bas, ce que devient chaque élément dans le nouveau site. Exemple construit." },
  },
  en: {
    heure: { caption: 'Figure 1 · A typical hour with an AI website generator: the structure, the texts, the photos and three pages live, then the five things a business in Algeria still lacks. Illustrative, no tool named.' },
    grille: { title: 'AI generator, free builder or custom site', columns: ['AI website generator', 'Builder, free plan', 'Custom site'], rows: [
      { label: 'In one hour', cells: ['a few pages, texts and photos', 'a template to fill in', 'a written scope, not yet a site'] },
      { label: 'Domain name in your name', cells: ['depends on the tool, to check', 'often a sub-address of the tool', 'registered in your name'] },
      { label: 'Arabic and French, right to left', cells: ['depends on the tool, to test', 'depends on the tool, to test', 'planned from the mock-ups'] },
      { label: 'Speed on a phone, weak network', cells: ['depends on template and photos', 'depends on template and photos', 'a weight budget per page'] },
      { label: 'CIB / Edahabia payment', cells: ['rarely provided', 'rarely provided', 'integrated with your bank'] },
      { label: 'Booking, customer area, stock', cells: ['standard modules, per tool', 'standard modules, per tool', 'connected to your records and stock'] },
      { label: 'Leaving with your content', cells: ['export depends on the tool', 'export depends on the tool', 'code, content and accounts in your name'] },
    ], caption: 'Figure 2 · What an AI generator, the free plan of an online builder and a custom site give you, on seven points. Capabilities change from one tool and plan to the next: check them on yours. Principle diagram.', alt: 'Grid comparing an AI website generator, the free plan of an online builder and a custom site on seven points: what you get in one hour, the domain name in your name, Arabic and French right to left, speed on a phone over a weak network, CIB / Edahabia payment, booking, customer area and stock, and the ability to leave with your content.' },
    besoin: { caption: 'Figure 3 · Tick what your site must do: the needle moves to the solution that is enough, AI or free tool, paid builder or custom site. The most demanding need decides. Constructed example, indicative classification.' },
    partir: { caption: 'Figure 4 · What can be recovered, what is redone or requested, and what is rebuilt when moving to a custom site, depending on the current site; at the bottom, what each element becomes in the new site. Constructed example.' },
  },
  ar: {
    heure: { caption: 'الشكل 1 · ساعة نموذجية مع مولّد مواقع بالذكاء الاصطناعي: البنية والنصوص والصور وثلاث صفحات متاحة، ثم الأشياء الخمسة التي ما زالت تنقص مؤسسة في الجزائر. توضيحي، دون ذكر أي أداة.' },
    grille: { title: 'مولّد بالذكاء الاصطناعي أم منشئ مجاني أم موقع على المقاس', columns: ['مولّد مواقع بالذكاء الاصطناعي', 'منشئ مواقع، باقة مجانية', 'موقع على المقاس'], rows: [
      { label: 'في ساعة واحدة', cells: ['بضع صفحات ونصوص وصور', 'قالب يُملأ', 'نطاق مكتوب، لا موقع بعدُ'] },
      { label: 'اسم نطاق باسمكم', cells: ['حسب الأداة، يُتحقق منه', 'غالباً عنوان فرعي للأداة', 'مسجّل باسمكم'] },
      { label: 'العربية والفرنسية، من اليمين إلى اليسار', cells: ['حسب الأداة، يُختبر', 'حسب الأداة، يُختبر', 'مُعدّ منذ النماذج الأولى'] },
      { label: 'السرعة على الهاتف، شبكة ضعيفة', cells: ['حسب القالب والصور', 'حسب القالب والصور', 'ميزانية وزن لكل صفحة'] },
      { label: 'الدفع بـ ' + I('CIB / Edahabia'), cells: ['نادراً ما يكون متوفراً', 'نادراً ما يكون متوفراً', 'مدمج مع بنككم'] },
      { label: 'الحجز، فضاء الزبون، المخزون', cells: ['وحدات جاهزة، حسب الأداة', 'وحدات جاهزة، حسب الأداة', 'مرتبطة بملفاتكم وبالمخزون'] },
      { label: 'المغادرة بمحتواكم', cells: ['التصدير حسب الأداة', 'التصدير حسب الأداة', 'الكود والمحتوى والحسابات باسمكم'] },
    ], caption: 'الشكل 2 · ما يقدّمه مولّد بالذكاء الاصطناعي، والباقة المجانية لمنشئ مواقع، وموقع على المقاس، على سبع نقاط. الإمكانيات تختلف من أداة إلى أخرى ومن باقة إلى أخرى: تحققوا منها في أداتكم. مخطط مبدئي.', alt: 'جدول يقارن مولّد مواقع بالذكاء الاصطناعي والباقة المجانية لمنشئ مواقع وموقعاً على المقاس على سبع نقاط: ما تحصلون عليه في ساعة، واسم النطاق باسمكم، والعربية والفرنسية من اليمين إلى اليسار، والسرعة على الهاتف في شبكة ضعيفة، والدفع بـ CIB / Edahabia، والحجز وفضاء الزبون والمخزون، وإمكانية المغادرة بمحتواكم.' },
    besoin: { caption: 'الشكل 3 · أشّروا على ما يجب أن يفعله موقعكم: تتجه الإبرة إلى الحل الذي يكفي، أداة ذكاء اصطناعي أو مجانية، أو باقة مدفوعة، أو موقع على المقاس. الحاجة الأكثر تطلّباً هي التي تحسم. مثال مركَّب، تصنيف تقريبي.' },
    partir: { caption: 'الشكل 4 · ما يُسترجع، وما يُعاد العمل عليه أو يُطلب، وما يُعاد بناؤه عند الانتقال إلى موقع على المقاس، حسب الموقع الحالي؛ وفي الأسفل، ما يصير إليه كل عنصر في الموقع الجديد. مثال مركَّب.' },
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      heure: { svg: heure(e.heure, rtl), caption: t.heure.caption, alt: e.heure.alt },
      grille: { svg: matrix({ title: t.grille.title, columns: t.grille.columns, rows: t.grille.rows, rtl }), caption: t.grille.caption, alt: t.grille.alt },
      besoin: { svg: besoin(e.besoin, rtl), caption: t.besoin.caption, alt: e.besoin.alt, controls: besoinControls(locale) },
      partir: { svg: partir(e.partir, rtl), caption: t.partir.caption, alt: e.partir.alt, controls: partirControls(locale) },
    },
  };
}
