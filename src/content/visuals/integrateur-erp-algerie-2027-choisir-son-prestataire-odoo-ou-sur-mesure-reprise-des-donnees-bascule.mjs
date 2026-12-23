import { cover, matrix } from '../../lib/visuals/index.mjs';
import { reprise, bascule, garde, STRINGS as SC, CONTROLS } from './custom/integrateurerp.mjs';
export const slug = 'integrateur-erp-algerie-2027-choisir-son-prestataire-odoo-ou-sur-mesure-reprise-des-donnees-bascule';
const T = {
  fr: {
    cover: { eyebrow: 'Intégrateur ERP · Algérie · 2027', title: ['Choisir l’intégrateur', 'sur sa bascule,', 'pas sur sa démo'], subtitle: 'Périmètre écrit, reprise répétée jusqu’à zéro écart, week-end de bascule, base et code chez vous', left: { label: 'La démonstration', sub: 'des données préparées pour elle' }, right: { label: 'La bascule répétée', sub: '737 écarts, puis 0' } },
    choix: { title: 'ERP existant configuré, ou développement sur mesure', columns: ['Odoo configuré', 'ERP local configuré', 'Sur mesure'], rows: [
      { label: 'Processus proches de ceux de votre secteur', cells: ['bon point de départ', 'bon point de départ', 'rarement justifié'] },
      { label: 'Un processus qui fait votre différence', cells: ['module spécifique à développer', 'selon ce que l’éditeur accepte', 'construit autour'] },
      { label: 'Commerciaux ou dépôts sans réseau stable', cells: ['à vérifier sur vos cas', 'à vérifier sur vos cas', 'prévu dès le périmètre'] },
      { label: 'Écrans et documents en arabe et en français', cells: ['à vérifier sur vos documents', 'à vérifier sur vos documents', 'prévus dès le périmètre'] },
      { label: 'Démarrer vite les ventes et le stock', cells: ['court si peu d’écarts', 'court si peu d’écarts', 'plus long'] },
      { label: 'Qui peut le faire évoluer ensuite', cells: ['tout intégrateur Odoo, si vous avez le code', 'l’éditeur et ses partenaires', 'toute équipe qui a le code'] },
    ], caption: 'Figure 1 · Trois façons de faire, six situations. Le bon intégrateur explique son choix à partir de votre périmètre écrit, écart par écart ; il ne propose pas la même réponse à toutes les entreprises.', alt: 'Matrice : trois façons de faire, Odoo configuré, ERP local configuré, sur mesure ; six situations, des processus proches du secteur, un processus qui fait la différence, un terrain sans réseau stable, les écrans en arabe et en français, le délai pour démarrer les ventes et le stock, qui peut faire évoluer ensuite.' },
    reprise: { caption: 'Figure 2 · Trois répétitions de la reprise sur une copie de la base. Les écarts passent de 737 à 104 puis à zéro, et l’import de 9 h 40 à 2 h 35. Distributeur, fichiers et écarts fictifs.' },
    bascule: { caption: 'Figure 3 · Le week-end de bascule, du gel du jeudi aux premières factures du dimanche. Le go ou no-go du samedi se décide sur des critères écrits ; jusque-là, l’ancien logiciel peut rouvrir. Horaires fictifs.' },
    garde: { caption: 'Figure 4 · Cinq choses passent de l’intégrateur à l’entreprise : la base, le code des modules sur mesure, les comptes administrateur, la documentation, les scripts de reprise. Liste à adapter à votre contrat.' },
  },
  en: {
    cover: { eyebrow: 'ERP integrator · Algeria · 2027', title: ['Choose the integrator', 'on its go-live,', 'not on its demo'], subtitle: 'Written scope, migration rehearsed until zero gap, the go-live weekend, database and code on your side', left: { label: 'The demo', sub: 'data prepared for it' }, right: { label: 'The rehearsed go-live', sub: '737 gaps, then 0' } },
    choix: { title: 'An existing ERP configured, or custom development', columns: ['Odoo configured', 'Local ERP configured', 'Custom-built'], rows: [
      { label: 'Processes close to those of your sector', cells: ['good starting point', 'good starting point', 'rarely justified'] },
      { label: 'A process that sets you apart', cells: ['specific module to develop', 'depends on what the publisher accepts', 'built around it'] },
      { label: 'Sales reps or depots without stable network', cells: ['to check on your cases', 'to check on your cases', 'planned from the scope'] },
      { label: 'Screens and documents in Arabic and French', cells: ['to check on your documents', 'to check on your documents', 'planned from the scope'] },
      { label: 'Getting sales and stock live quickly', cells: ['short if few gaps', 'short if few gaps', 'longer'] },
      { label: 'Who can extend it afterwards', cells: ['any Odoo integrator, if you hold the code', 'the publisher and its partners', 'any team that holds the code'] },
    ], caption: 'Figure 1 · Three ways to do it, six situations. A good integrator explains its choice from your written scope, gap by gap; it does not offer the same answer to every company.', alt: 'Matrix: three ways to do it, Odoo configured, local ERP configured, custom-built; six situations, processes close to the sector, a process that sets you apart, field work without stable network, screens in Arabic and French, time to get sales and stock live, who can extend it afterwards.' },
    reprise: { caption: 'Figure 2 · Three rehearsals of the migration on a copy of the database. Gaps go from 737 to 104 then to zero, and the import from 9 h 40 to 2 h 35. Fictitious distributor, files and gaps.' },
    bascule: { caption: 'Figure 3 · The go-live weekend, from Thursday’s freeze to Sunday’s first invoices. Saturday’s go or no-go is decided on written criteria; until then, the old software can reopen. Fictitious times.' },
    garde: { caption: 'Figure 4 · Five things move from the integrator to the company: the database, the custom module code, the admin accounts, the documentation, the migration scripts. List to adapt to your contract.' },
  },
  ar: {
    cover: { eyebrow: 'مُدمِج ERP · الجزائر · 2027', title: ['اختاروا المُدمِج', 'بانتقاله الفعلي', 'لا بعرضه التجريبي'], subtitle: 'نطاق مكتوب، نقل بيانات يُعاد حتى صفر فارق، عطلة الانتقال، وقاعدة البيانات والكود عندكم', left: { label: 'العرض التجريبي', sub: 'بيانات مُعدَّة له' }, right: { label: 'الانتقال المُجرَّب', sub: '737 فارقاً، ثم 0' } },
    choix: { title: 'نظام ERP موجود يُضبَط، أم تطوير على المقاس', columns: ['Odoo مضبوط', 'نظام محلي مضبوط', 'على المقاس'], rows: [
      { label: 'عمليات قريبة من عمليات قطاعكم', cells: ['نقطة انطلاق جيدة', 'نقطة انطلاق جيدة', 'نادراً ما يُبرَّر'] },
      { label: 'عملية تصنع تميّزكم', cells: ['وحدة خاصة تُطوَّر', 'حسب ما يقبله الناشر', 'يُبنى حولها'] },
      { label: 'مندوبون أو مستودعات دون شبكة مستقرة', cells: ['يُتحقَّق منه على حالاتكم', 'يُتحقَّق منه على حالاتكم', 'مُدرَج منذ النطاق'] },
      { label: 'الشاشات والوثائق بالعربية والفرنسية', cells: ['يُتحقَّق منها على وثائقكم', 'يُتحقَّق منها على وثائقكم', 'مُدرَجة منذ النطاق'] },
      { label: 'تشغيل المبيعات والمخزون بسرعة', cells: ['قصير إذا قلّت الفوارق', 'قصير إذا قلّت الفوارق', 'أطول'] },
      { label: 'من يستطيع تطويره بعد ذلك', cells: ['أي مُدمِج Odoo، إذا كان الكود عندكم', 'الناشر وشركاؤه', 'أي فريق يملك الكود'] },
    ], caption: 'الشكل 1 · ثلاث طرق، وست حالات. المُدمِج الجيد يشرح اختياره انطلاقاً من نطاقكم المكتوب، فارقاً بفارق؛ ولا يقترح الجواب نفسه على كل المؤسسات.', alt: 'مصفوفة: ثلاث طرق، Odoo مضبوط، نظام محلي مضبوط، على المقاس؛ وست حالات: عمليات قريبة من القطاع، عملية تصنع التميّز، عمل ميداني دون شبكة مستقرة، الشاشات بالعربية والفرنسية، مدة تشغيل المبيعات والمخزون، ومن يستطيع التطوير بعد ذلك.' },
    reprise: { caption: 'الشكل 2 · ثلاث تجارب لنقل البيانات على نسخة من القاعدة. الفوارق تنتقل من 737 إلى 104 ثم إلى الصفر، والاستيراد من تسع ساعات وأربعين دقيقة إلى ساعتين وخمس وثلاثين دقيقة. موزِّع وملفات وفوارق خيالية.' },
    bascule: { caption: 'الشكل 3 · عطلة الانتقال، من تجميد الخميس إلى أولى فواتير الأحد. قرار الانطلاق أو التأجيل يوم السبت يُتَّخذ على معايير مكتوبة؛ وحتى ذلك الحين يمكن إعادة فتح البرنامج القديم. مواقيت خيالية.' },
    garde: { caption: 'الشكل 4 · خمسة أشياء تنتقل من المُدمِج إلى المؤسسة: قاعدة البيانات، كود الوحدات على المقاس، حسابات المدير، التوثيق، وبرامج نقل البيانات. قائمة تُكيَّف مع عقدكم.' },
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SC[locale] || SC.fr;
  const rtl = locale === 'ar';
  const k = CONTROLS[locale] || CONTROLS.fr;
  return {
    cover: cover({ ...t.cover, rtl }),
    figures: {
      choix: { svg: matrix({ title: t.choix.title, columns: t.choix.columns, rows: t.choix.rows, rtl }), caption: t.choix.caption, alt: t.choix.alt },
      reprise: { svg: reprise(e.reprise, rtl), caption: t.reprise.caption, alt: e.reprise.alt, controls: k.reprise },
      bascule: { svg: bascule(e.bascule, rtl), caption: t.bascule.caption, alt: e.bascule.alt },
      garde: { svg: garde(e.garde, rtl), caption: t.garde.caption, alt: e.garde.alt, controls: k.garde },
    },
  };
}
