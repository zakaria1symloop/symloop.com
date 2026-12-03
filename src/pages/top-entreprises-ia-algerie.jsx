// /top-entreprises-ia-algerie/ — source page: "Top" list of artificial-intelligence companies in
// Algeria with a published selection rule (own site with an address in Algeria, a concrete AI offer,
// activity since 2025, an external trace on a named source). FR / EN / AR. No ranking inside the list.
// Data: src/data/sources/algeria-top-ai-companies.js. The wider list stays on /entreprises-ia-algerie/.
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SourceList from '../components/source/SourceList';
import { TOP_AI, NO_TRACE, VERIFIED_ON } from '../data/sources/algeria-top-ai-companies';

const MONTHS = {
  fr: ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  ar: ['جانفي', 'فيفري', 'مارس', 'أفريل', 'ماي', 'جوان', 'جويلية', 'أوت', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'],
};
const TRACE_WORD = { fr: 'Source externe : ', en: 'External source: ', ar: 'مصدر خارجي: ' };
const when = (d, L) => (d ? ` (${MONTHS[L][Number(d.slice(5, 7)) - 1]} ${d.slice(0, 4)})` : '');
const ITEMS = TOP_AI.map((x) => ({ ...x, note: Object.fromEntries(['fr', 'en', 'ar'].map((l) => [l, `${x.note[l]} ${TRACE_WORD[l]}${x.trace.map((t) => `${t.name}${when(t.date, l)}`).join(', ')}.`])) }));
const N = ITEMS.length;
const M = N - 1;
const join = (list, and) => (list.length > 1 ? `${list.slice(0, -1).join(', ')} ${and} ${list[list.length - 1]}` : list[0]);
const OTHERS = ITEMS.filter((x) => !x.self);
const has = (key) => OTHERS.filter((x) => x.services.includes(key)).map((x) => x.name);
const byFocus = (f) => OTHERS.filter((x) => x.focus === f || x.focus === 'both').map((x) => x.name);
const PRODUCTS = OTHERS.filter((x) => x.product).map((x) => (x.name.startsWith(x.product) ? x.name : `${x.name} (${x.product})`));
const PRESS = OTHERS.filter((x) => x.trace.some((t) => t.type === 'press')).map((x) => x.name);
const DIRS = OTHERS.filter((x) => x.trace.some((t) => t.type === 'directory')).map((x) => x.name);

const KIND_LABELS = {
  fr: { product: 'Éditeurs de produits d’IA', services: 'Sociétés qui construisent l’IA pour leurs clients', both: 'Produits et projets sur mesure' },
  en: { product: 'AI product publishers', services: 'Companies building AI for clients', both: 'Products and custom projects' },
  ar: { product: 'ناشرو منتجات الذكاء الاصطناعي', services: 'شركات تبني الذكاء الاصطناعي لزبائنها', both: 'منتجات ومشاريع على المقاس' },
};
const AI_LABELS = {
  fr: { chatbot: 'chatbots', voice: 'assistants vocaux', agents: 'agents IA', documents: 'documents et OCR', vision: 'vision par ordinateur', language: 'traitement de l’arabe et du français', analytics: 'analyse prédictive', legal: 'droit', marketing: 'marketing', automation: 'automatisation' },
  en: { chatbot: 'chatbots', voice: 'voice assistants', agents: 'AI agents', documents: 'documents and OCR', vision: 'computer vision', language: 'Arabic and French language processing', analytics: 'predictive analytics', legal: 'legal', marketing: 'marketing', automation: 'automation' },
  ar: { chatbot: 'روبوتات المحادثة', voice: 'المساعدون الصوتيون', agents: 'وكلاء الذكاء الاصطناعي', documents: 'الوثائق والتعرف الضوئي', vision: 'الرؤية الحاسوبية', language: 'معالجة العربية والفرنسية', analytics: 'التحليل التنبؤي', legal: 'القانون', marketing: 'التسويق', automation: 'الأتمتة' },
};
const SELECTION = {
  fr: `Le Top retient ${M} entreprises qui remplissent quatre conditions à la date de vérification : leur propre site s’ouvre et indique une adresse en Algérie ; une page de ce site décrit un produit ou un service d’IA concret (une simple mention de l’IA ne suffit pas) ; elles montrent une activité depuis 2025 ; une source extérieure nommée les cite (annuaire professionnel, article de presse, incubateur ou portail des startups). S’y ajoute Symloop, qui publie la liste. À l’intérieur du Top, il n’y a pas de classement.`,
  en: `The Top keeps ${M} companies that meet four conditions on the verification date: their own site loads and states an address in Algeria; a page of that site describes a concrete AI product or service (a passing mention of AI is not enough); they show activity since 2025; a named outside source mentions them (business directory, press article, incubator or startup portal). Symloop, which publishes the list, is added. Inside the Top there is no ranking.`,
  ar: `تحتفظ القائمة بـ ${M} شركات تستوفي أربعة شروط في تاريخ التحقق: موقعها يفتح ويذكر عنواناً في الجزائر؛ صفحة من الموقع تصف منتجاً أو خدمة ذكاء اصطناعي ملموسة (لا يكفي مجرد ذكر الذكاء الاصطناعي)؛ تُظهر نشاطاً منذ 2025؛ ويذكرها مصدر خارجي مسمّى (دليل مهني، مقال صحفي، حاضنة أو بوابة الشركات الناشئة). وتضاف إليها Symloop التي تنشر القائمة. ولا يوجد ترتيب داخل القائمة.`,
};

const CONTENT = {
  fr: {
    title: `Top entreprises d’intelligence artificielle en Algérie 2027 : ${N} sociétés d’IA vérifiées`,
    seoTitle: `Top entreprises d’IA en Algérie 2027 : ${N} sociétés vérifiées (agents, chatbots, vision)`,
    seoDescription: `Top des entreprises d’intelligence artificielle en Algérie en 2027 : ${N} sociétés retenues sur des critères publiés (offre d’IA concrète, adresse en Algérie, activité depuis 2025, source extérieure nommée) : agents IA, chatbots, OCR, vision par ordinateur, IA juridique. Vérifié le 29 novembre 2026.`,
    keywords: 'top entreprises ia algérie, top entreprises intelligence artificielle algérie, meilleures startups ia algérie 2027, société intelligence artificielle alger, entreprise ia algérie, startup ia algérie, agents ia algérie, chatbot algérie',
    colCompany: 'Entreprise', colDoes: 'Domaines d’IA', colFact: 'Ce que son site indique, et la source extérieure', countLabel: 'entreprises vérifiées',
    lead: `Les entreprises d’intelligence artificielle du Top 2027 en Algérie sont ${N} sociétés qui vendent un produit d’IA ou construisent de l’IA pour leurs clients, retenues sur quatre critères publiés plutôt que sur un avis : une offre d’IA décrite sur leur propre site, une adresse en Algérie, une activité depuis 2025 et une source extérieure nommée qui les cite. Pour chacune : les domaines d’IA, ce que son site indique et la source extérieure.`,
    byService: [['Agents IA', 'agents'], ['Chatbots', 'chatbot'], ['Documents et OCR', 'documents'], ['Vision par ordinateur', 'vision'], ['Analyse prédictive', 'analytics']],
    method: [
      'Nous avons cherché avec des mots simples (« entreprise intelligence artificielle Algérie », « startup IA Algérie », « chatbot Algérie », « شركة ذكاء اصطناعي الجزائر »), dans la presse tech algérienne et dans les annuaires professionnels. Les faits viennent de la page IA de chaque entreprise et de la source extérieure nommée dans sa ligne.',
      'Nous ne reprenons ni prix, ni nom de client, ni nombre d’utilisateurs ou d’employés, ni nom de personne. Le lien de chaque nom mène à la page lue.',
    ],
    limits: [
      'Ce Top ne mesure ni la qualité des modèles, ni la taille, ni le chiffre d’affaires : il dit quelles entreprises remplissent des critères vérifiables. Demandez une démonstration sur vos propres données avant de choisir.',
      'Plusieurs annuaires bloquent la lecture automatique ; pour Sindan Solutions et TiniTec, le profil TechBehemoths a été vu dans un résultat de recherche. Pour Qareeb, l’activité depuis 2025 vient de la presse. Pour Beeform Tech et Legal Doctrine, l’article extérieur date d’avant 2025.',
    ],
    fix: 'Votre entreprise remplit les quatre critères et manque ? Écrivez-nous avec le lien de votre page IA et de la source extérieure, nous l’ajoutons :',
    faq: [
      ['Quelles sont les meilleures entreprises d’intelligence artificielle en Algérie en 2027 ?', `Ce Top présente ${N} sociétés vérifiées sur des critères publiés : ${join(ITEMS.map((x) => x.name), 'et')}. Il n’existe pas de classement indépendant entre elles ; le bon choix dépend du besoin (agent sur vos documents, chatbot, vision, IA juridique) et de l’endroit où vos données doivent rester.`],
      ['Quelles entreprises algériennes vendent leur propre produit d’IA ?', `${join(PRODUCTS, 'et')}.`],
      ['Qui construit de l’IA sur mesure pour une entreprise en Algérie ?', `${join(byFocus('services'), 'et')} annoncent des projets d’IA pour leurs clients. Symloop construit des agents IA, des assistants vocaux et des chatbots reliés aux données et aux outils de l’entreprise.`],
      ['Qui fait des agents IA en Algérie ?', `${join(has('agents'), 'et')} annoncent des agents IA.`],
      ['Qui fait de la vision par ordinateur ou de l’OCR ?', `Vision par ordinateur : ${join(has('vision'), 'et')}. Documents et OCR : ${join(has('documents'), 'et')}.`],
      ['Existe-t-il une IA installée chez le client, sans envoyer les données à l’étranger ?', 'BADIS AI annonce des logiciels hébergés chez le client ou en cloud souverain ; KABAS AI annonce une IA hors ligne installée chez le client. Symloop annonce le déploiement de modèles de langage privés chez le client ou en Europe.'],
      ['Y a-t-il une IA juridique en Algérie ?', 'Legal Doctrine présente Themis-AI, qui répond à des questions de droit avec sources, analyse des documents juridiques et aide à rédiger des clauses.'],
      ['Quelles sources extérieures citent ces entreprises ?', `Presse : ${join(PRESS, 'et')}. Annuaires professionnels : ${join(DIRS, 'et')}.`],
      ['Pourquoi d’autres sociétés d’IA ne figurent-elles pas dans ce Top ?', `${join(NO_TRACE, 'et')} décrivent une offre d’IA sur leur site, mais nous n’avons pas trouvé de source extérieure nommée à la date de vérification. Elles figurent sur notre liste des entreprises d’IA en Algérie.`],
      ['Combien coûte un projet d’IA en Algérie ?', 'Cette page ne reprend aucun prix. Le coût dépend des données à relier, du modèle, de l’hébergement et du volume d’utilisation. Demandez un périmètre écrit qui sépare le développement, l’hébergement et le coût à l’usage.'],
      ['Comment entrer dans ce Top ?', 'Écrivez à contact@symloop.com avec le lien de votre page IA et de la source extérieure. L’inscription est gratuite.'],
    ],
    related: [['La tech en Algérie : toutes nos listes', '/tech-algerie/'], ['Entreprises d’IA en Algérie (liste complète)', '/entreprises-ia-algerie/'], ['Top entreprises informatiques', '/top-entreprises-informatiques-algerie/'], ['Ce que Symloop construit en IA', '/services/ai/']],
  },
  en: {
    title: `Top artificial intelligence companies in Algeria 2027: ${N} verified AI companies`,
    seoTitle: `Top AI companies in Algeria 2027: ${N} verified companies (agents, chatbots, vision)`,
    seoDescription: `Top artificial intelligence companies in Algeria in 2027: ${N} companies selected on published criteria (a concrete AI offer, an address in Algeria, activity since 2025, a named outside source): AI agents, chatbots, OCR, computer vision, legal AI. Verified on 29 November 2026.`,
    keywords: 'top ai companies algeria, top artificial intelligence companies algeria, best ai startups algeria 2027, ai company algiers, ai agents algeria, chatbot algeria',
    colCompany: 'Company', colDoes: 'AI fields', colFact: 'What its site states, and the outside source', countLabel: 'verified companies',
    lead: `The Top 2027 artificial intelligence companies in Algeria are ${N} companies that sell an AI product or build AI for clients, selected on four published criteria rather than an opinion: an AI offer described on their own site, an address in Algeria, activity since 2025 and a named outside source that mentions them. For each one: its AI fields, what its site states and the outside source.`,
    byService: [['AI agents', 'agents'], ['Chatbots', 'chatbot'], ['Documents and OCR', 'documents'], ['Computer vision', 'vision'], ['Predictive analytics', 'analytics']],
    method: [
      'We searched with simple words (“artificial intelligence company Algeria”, “AI startup Algeria”, “chatbot Algeria”), in the Algerian tech press and in business directories. The facts come from each company’s AI page and from the outside source named in its row.',
      'We report no prices, client names, user or employee counts, and no personal names. Each name links to the page read.',
    ],
    limits: [
      'This Top does not measure model quality, size or revenue: it says which companies meet verifiable criteria. Ask for a demo on your own data before choosing.',
      'Several directories block automated reading; for Sindan Solutions and TiniTec, the TechBehemoths profile was seen in a search result. For Qareeb, activity since 2025 comes from the press. For Beeform Tech and Legal Doctrine, the outside article predates 2025.',
    ],
    fix: 'Your company meets the four criteria and is missing? Write to us with the link to your AI page and the outside source, and we add it:',
    faq: [
      ['What are the best artificial intelligence companies in Algeria in 2027?', `This Top presents ${N} companies verified on published criteria: ${join(ITEMS.map((x) => x.name), 'and')}. There is no independent ranking between them; the right choice depends on the need (an agent over your documents, a chatbot, vision, legal AI) and on where your data must stay.`],
      ['Which Algerian companies sell their own AI product?', `${join(PRODUCTS, 'and')}.`],
      ['Who builds custom AI for a company in Algeria?', `${join(byFocus('services'), 'and')} announce AI projects for clients. Symloop builds AI agents, voice assistants and chatbots connected to the company’s data and tools.`],
      ['Who builds AI agents in Algeria?', `${join(has('agents'), 'and')} announce AI agents.`],
      ['Who does computer vision or OCR?', `Computer vision: ${join(has('vision'), 'and')}. Documents and OCR: ${join(has('documents'), 'and')}.`],
      ['Is there AI installed on the client’s premises, without sending data abroad?', 'BADIS AI announces software hosted on the client’s premises or a sovereign cloud; KABAS AI announces offline AI installed on the client’s premises. Symloop announces private language-model deployment on the client’s premises or in Europe.'],
      ['Is there legal AI in Algeria?', 'Legal Doctrine presents Themis-AI, which answers legal questions with sources, analyses legal documents and helps draft clauses.'],
      ['Which outside sources mention these companies?', `Press: ${join(PRESS, 'and')}. Business directories: ${join(DIRS, 'and')}.`],
      ['Why are other AI companies not in this Top?', `${join(NO_TRACE, 'and')} describe an AI offer on their site, but we found no named outside source on the verification date. They are on our list of AI companies in Algeria.`],
      ['How much does an AI project cost in Algeria?', 'This page reports no prices. The cost depends on the data to connect, the model, hosting and usage volume. Ask for a written scope separating development, hosting and usage cost.'],
      ['How do I get into this Top?', 'Write to contact@symloop.com with the link to your AI page and the outside source. Listing is free.'],
    ],
    related: [['Tech in Algeria: all our lists', '/tech-algerie/'], ['AI companies in Algeria (full list)', '/entreprises-ia-algerie/'], ['Top IT companies', '/top-entreprises-informatiques-algerie/'], ['What Symloop builds in AI', '/services/ai/']],
  },
  ar: {
    title: `أفضل شركات الذكاء الاصطناعي في الجزائر 2027: ${N} شركات موثقة`,
    seoTitle: `أفضل شركات الذكاء الاصطناعي في الجزائر 2027: ${N} شركات موثقة (وكلاء، روبوتات محادثة، رؤية)`,
    seoDescription: `أفضل شركات الذكاء الاصطناعي في الجزائر سنة 2027: ${N} شركات مختارة وفق معايير منشورة (عرض ذكاء اصطناعي ملموس، عنوان في الجزائر، نشاط منذ 2025، مصدر خارجي مسمّى): وكلاء الذكاء الاصطناعي، روبوتات المحادثة، التعرف الضوئي، الرؤية الحاسوبية، الذكاء الاصطناعي القانوني. تم التحقق في 29 نوفمبر 2026.`,
    keywords: 'أفضل شركات الذكاء الاصطناعي في الجزائر, شركات الذكاء الاصطناعي الجزائر 2027, شركة ناشئة ذكاء اصطناعي الجزائر, وكلاء الذكاء الاصطناعي الجزائر',
    colCompany: 'الشركة', colDoes: 'مجالات الذكاء الاصطناعي', colFact: 'ما يذكره موقعها، والمصدر الخارجي', countLabel: 'شركات موثقة',
    lead: `شركات الذكاء الاصطناعي في قائمة 2027 بالجزائر هي ${N} شركات تبيع منتج ذكاء اصطناعي أو تبنيه لزبائنها، مختارة وفق أربعة معايير منشورة لا وفق رأي: عرض ذكاء اصطناعي موصوف في موقعها، عنوان في الجزائر، نشاط منذ 2025 ومصدر خارجي مسمّى يذكرها. لكل واحدة: مجالات الذكاء الاصطناعي، ما يذكره موقعها والمصدر الخارجي.`,
    byService: [['وكلاء الذكاء الاصطناعي', 'agents'], ['روبوتات المحادثة', 'chatbot'], ['الوثائق والتعرف الضوئي', 'documents'], ['الرؤية الحاسوبية', 'vision'], ['التحليل التنبؤي', 'analytics']],
    method: [
      'بحثنا بكلمات بسيطة («شركة ذكاء اصطناعي الجزائر»، «startup IA Algérie»، «chatbot Algérie») في الصحافة التقنية الجزائرية وفي الأدلة المهنية. والمعلومات من صفحة الذكاء الاصطناعي لكل شركة ومن المصدر الخارجي المذكور في سطرها.',
      'لا ننقل أي سعر ولا اسم زبون ولا عدد مستخدمين أو موظفين ولا أسماء أشخاص. ورابط كل اسم يؤدي إلى الصفحة المقروءة.',
    ],
    limits: [
      'لا تقيس هذه القائمة جودة النماذج ولا الحجم ولا رقم الأعمال: فهي تذكر الشركات التي تستوفي معايير قابلة للتحقق. اطلبوا عرضاً تجريبياً على بياناتكم قبل الاختيار.',
      'عدة أدلة تمنع القراءة الآلية؛ بالنسبة لـ Sindan Solutions و TiniTec شوهد ملف TechBehemoths في نتيجة بحث. وبالنسبة لـ Qareeb، النشاط منذ 2025 مصدره الصحافة. وبالنسبة لـ Beeform Tech و Legal Doctrine، المقال الخارجي سابق لسنة 2025.',
    ],
    fix: 'شركتكم تستوفي المعايير الأربعة وغير مدرجة؟ راسلونا مع رابط صفحة الذكاء الاصطناعي والمصدر الخارجي، ونضيفها:',
    faq: [
      ['ما هي أفضل شركات الذكاء الاصطناعي في الجزائر سنة 2027؟', `تعرض هذه القائمة ${N} شركات موثقة وفق معايير منشورة: ${join(ITEMS.map((x) => x.name), 'و')}. ولا يوجد ترتيب مستقل بينها؛ والاختيار الصحيح يتوقف على الحاجة (وكيل على وثائقكم، روبوت محادثة، رؤية، ذكاء اصطناعي قانوني) وعلى المكان الذي يجب أن تبقى فيه بياناتكم.`],
      ['ما هي الشركات الجزائرية التي تبيع منتج ذكاء اصطناعي خاصاً بها؟', `${join(PRODUCTS, 'و')}.`],
      ['من يبني ذكاءً اصطناعياً على المقاس لمؤسسة في الجزائر؟', `${join(byFocus('services'), 'و')} تعلن مشاريع ذكاء اصطناعي لزبائنها. و Symloop تبني وكلاء ذكاء اصطناعي، مساعدين صوتيين وروبوتات محادثة مرتبطة ببيانات المؤسسة وأدواتها.`],
      ['من يطور وكلاء الذكاء الاصطناعي في الجزائر؟', `${join(has('agents'), 'و')} تعلن وكلاء ذكاء اصطناعي.`],
      ['من يعمل في الرؤية الحاسوبية أو التعرف الضوئي على الحروف؟', `الرؤية الحاسوبية: ${join(has('vision'), 'و')}. الوثائق والتعرف الضوئي: ${join(has('documents'), 'و')}.`],
      ['هل يوجد ذكاء اصطناعي مثبت لدى الزبون دون إرسال البيانات إلى الخارج؟', 'تعلن BADIS AI برمجيات مستضافة لدى الزبون أو في سحابة سيادية؛ وتعلن KABAS AI ذكاءً اصطناعياً يعمل دون اتصال ومثبتاً لدى الزبون. وتعلن Symloop نشر نماذج لغوية خاصة لدى الزبون أو في أوروبا.'],
      ['هل يوجد ذكاء اصطناعي قانوني في الجزائر؟', 'تعرض Legal Doctrine فضاء Themis-AI الذي يجيب عن الأسئلة القانونية مع المصادر، يحلل الوثائق القانونية ويساعد على صياغة البنود.'],
      ['ما هي المصادر الخارجية التي تذكر هذه الشركات؟', `الصحافة: ${join(PRESS, 'و')}. الأدلة المهنية: ${join(DIRS, 'و')}.`],
      ['لماذا لا تظهر شركات ذكاء اصطناعي أخرى في هذه القائمة؟', `${join(NO_TRACE, 'و')} تصف عرضاً في الذكاء الاصطناعي في موقعها، لكننا لم نجد مصدراً خارجياً مسمّى في تاريخ التحقق. وهي مذكورة في قائمتنا لشركات الذكاء الاصطناعي في الجزائر.`],
      ['كم يكلف مشروع ذكاء اصطناعي في الجزائر؟', 'لا تنقل هذه الصفحة أي سعر. التكلفة تتوقف على البيانات المراد ربطها، النموذج، الاستضافة وحجم الاستعمال. اطلبوا نطاقاً مكتوباً يفصل بين التطوير، الاستضافة وتكلفة الاستعمال.'],
      ['كيف أدخل هذه القائمة؟', 'راسلوا contact@symloop.com مع رابط صفحة الذكاء الاصطناعي والمصدر الخارجي. الإدراج مجاني.'],
    ],
    related: [['التكنولوجيا في الجزائر: كل قوائمنا', '/tech-algerie/'], ['شركات الذكاء الاصطناعي في الجزائر (القائمة الكاملة)', '/entreprises-ia-algerie/'], ['أفضل شركات المعلوماتية', '/top-entreprises-informatiques-algerie/'], ['ما تبنيه Symloop في الذكاء الاصطناعي', '/services/ai/']],
  },
};

export default function Page({ locale }) {
  return <SourceList locale={locale} slug="top-entreprises-ia-algerie" content={CONTENT} items={ITEMS} verifiedOn={VERIFIED_ON} focusLabels={KIND_LABELS} serviceLabels={AI_LABELS} selectionNote={SELECTION} groups={['focus']} hideFounded hideCity />;
}

export async function getStaticProps({ locale }) {
  return { props: { locale: locale || 'fr', ...(await serverSideTranslations(locale || 'fr', ['common'])) } };
}
