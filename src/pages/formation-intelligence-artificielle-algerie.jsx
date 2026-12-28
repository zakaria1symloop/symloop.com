// /formation-intelligence-artificielle-algerie/ — source page: where AI is taught in Algeria (FR / EN / AR).
// Data: src/data/sources/algeria-ai-training.js. No fees, no admission averages, no opinion on quality, no ranking.
// Every count covers the checked institutions only; Symloop is listed in addition and awards no degree.
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SourceList from '../components/source/SourceList';
import { AI_TRAINING, CIRCULAR, VERIFIED_ON } from '../data/sources/algeria-ai-training';

const CHATGPT = '/blog/comment-utiliser-chatgpt-en-entreprise-algerie-2027-ia-au-travail-donnees-confidentielles-compte-personnel-ou-professionnel-trois-bacs/';
const AGENT = '/blog/creer-un-agent-ia-algerie-2027-fiche-de-poste-outils-droits-tests-claude-chatgpt-copilot-n8n/';
const CENTRE = '/blog/logiciel-centre-de-formation-algerie-2027-inscriptions-sessions-presences-paiements-attestations/';

const ROWS = AI_TRAINING.map((x) => (x.self ? x : { ...x, services: [...x.p.map(([l]) => l), ...['circ', 'companies', 'online', 'evening'].filter((k) => x[k])] }));
const CHECKED = ROWS.filter((x) => !x.self);
const TOTAL = CHECKED.length;
const nameOf = (x, L) => (typeof x.name === 'string' ? x.name : x.name[L]);
const group = (...k) => CHECKED.filter((x) => k.includes(x.focus));
const having = (k, rows = CHECKED) => rows.filter((x) => x.services.includes(k));
const join = (n, L) => { if (n.length < 2) return n[0]; return L === 'ar' ? `${n.slice(0, -1).join('، ')} و${n[n.length - 1]}` : `${n.slice(0, -1).join(', ')} ${L === 'fr' ? 'et' : 'and'} ${n[n.length - 1]}`; };
const list = (rows, L) => join(rows.map((x) => nameOf(x, L)).sort((a, b) => a.localeCompare(b, L)), L);
// universities by town, without repeating the word "university"
const towns = (rows, L) => join(rows.map((x) => (/^(USTHB|USTO)/.test(x.name.fr) ? { usthb: 'USTHB', usto: 'USTO-MB' }[x.id] : nameOf(x, L).replace(/^Université (de |d’)?/, '').replace(/^University of /, '').replace(/^جامعة /, ''))).sort((a, b) => a.localeCompare(b, L)), L);
const PUBLIC = group('public'); const UNIV = group('university'); const PRIVATE = group('private'); const CENTRES = group('centre');
const DEGREES = PUBLIC.length + UNIV.length + PRIVATE.length;
const TRACK = UNIV.filter((x) => x.circ && x.services.includes('engineer')); // state engineer track of the circular, printed page 54
const MASTERS = having('master', UNIV); const COMPANIES = having('companies');

const THEMES = {
  fr: { builder: 'Construit des systèmes d’IA (ne délivre pas de diplôme)', public: 'Écoles supérieures publiques', university: 'Universités', private: 'Écoles supérieures privées', centre: 'Formations courtes' },
  en: { builder: 'Builds AI systems (awards no degree)', public: 'Public higher schools', university: 'Universities', private: 'Private higher schools', centre: 'Short courses' },
  ar: { builder: 'تبني أنظمة ذكاء اصطناعي (ولا تمنح شهادات)', public: 'مدارس عليا عمومية', university: 'جامعات', private: 'مدارس عليا خاصة', centre: 'تكوينات قصيرة' },
};
const LEVELS = {
  fr: { build: 'construit des systèmes d’IA', engineer: 'ingénieur', licence: 'licence', master: 'master', doctorate: 'doctorat', short: 'formation courte', circ: 'dans la circulaire 2026-2027', companies: 'pour les entreprises', online: 'en ligne', evening: 'le soir' },
  en: { build: 'builds AI systems', engineer: 'engineer', licence: 'bachelor’s (licence)', master: 'master’s', doctorate: 'doctorate', short: 'short course', circ: 'in the 2026-2027 circular', companies: 'for companies', online: 'online', evening: 'evenings' },
  ar: { build: 'تبني أنظمة ذكاء اصطناعي', engineer: 'مهندس', licence: 'ليسانس', master: 'ماستر', doctorate: 'دكتوراه', short: 'تكوين قصير', circ: 'في منشور 2026-2027', companies: 'للمؤسسات', online: 'عن بعد', evening: 'مساءً' },
};
const HEAD = {
  fr: { engineer: 'Ingénieur', licence: 'Licence', master: 'Master', doctorate: 'Doctorat', short: 'Cours' },
  en: { engineer: 'Engineer', licence: 'Bachelor’s', master: 'Master’s', doctorate: 'Doctorate', short: 'Courses' },
  ar: { engineer: 'مهندس', licence: 'ليسانس', master: 'ماستر', doctorate: 'دكتوراه', short: 'الدروس' },
};
const LANGS = { fr: { fr: 'français', en: 'anglais', ar: 'arabe' }, en: { fr: 'French', en: 'English', ar: 'Arabic' }, ar: { fr: 'الفرنسية', en: 'الإنجليزية', ar: 'العربية' } };
const EXTRA = {
  fr: { lang: (l) => `Langue indiquée : ${l}.`, circular: 'Lu dans la circulaire du ministère.', portal: 'Lu sur le portail Study in Algeria du ministère.', doc: (d) => `Document lu : ${d}.` },
  en: { lang: (l) => `Language stated: ${l}.`, circular: 'Read in the ministry’s circular.', portal: 'Read on the ministry’s Study in Algeria portal.', doc: (d) => `Document read: ${d}.` },
  ar: { lang: (l) => `اللغة المذكورة: ${l}.`, circular: 'قرأناه في منشور الوزارة.', portal: 'قرأناه في بوابة Study in Algeria التابعة للوزارة.', doc: (d) => `الوثيقة المقروءة: ${d}.` },
};
const quote = (s, L) => (L === 'fr' ? `« ${s} »` : L === 'en' ? `“${s}”` : `«${s}»`);
const full = (x, L) => {
  const titles = x.p.map(([l, title]) => `${HEAD[L][l]}${L === 'fr' ? ' : ' : ': '}${(typeof title === 'string' ? title : title[L]).split(/ ; |; |؛ /).map((s) => quote(s, L)).join(L === 'ar' ? '، ' : ', ')}.`);
  return [...titles, x.more ? x.more[L] : '', x.lang ? EXTRA[L].lang(join(x.lang.map((k) => LANGS[L][k]), L)) : '', x.portal ? EXTRA[L].portal : '', x.url === CIRCULAR && x.id !== 'hist' ? EXTRA[L].circular : '', x.doc ? EXTRA[L].doc(x.doc) : ''].filter(Boolean).join(' ');
};

const SELECTION = {
  fr: `Nous retenons ${TOTAL} établissements et organismes. Le 28 décembre 2026, chacun remplissait quatre conditions : une page s’ouvre, la sienne ou une page officielle du ministère de l’Enseignement supérieur (circulaire 2026-2027 ou portail Study in Algeria) ; cette page nomme un cours ou un diplôme en intelligence artificielle ou en machine learning ; elle indique le niveau ou présente la formation ; l’enseignement a lieu en Algérie, ou l’organisme est algérien et enseigne en ligne. Un laboratoire de recherche ou un article sur l’IA ne suffit pas.`,
  en: `We keep ${TOTAL} institutions and providers. On 28 December 2026, each one met four conditions: a page opens, its own or an official page of the ministry of higher education (2026-2027 circular or Study in Algeria portal); that page names a course or a degree in artificial intelligence or machine learning; it gives the level or presents the course; the teaching takes place in Algeria, or the provider is Algerian and teaches online. A research laboratory or an article about AI is not enough.`,
  ar: `عدد المؤسسات والهيئات في هذه الصفحة: ${TOTAL}. يوم 28 ديسمبر 2026 استوفت كل واحدة أربعة شروط: صفحة تُفتح، وهي صفحتها أو صفحة رسمية لوزارة التعليم العالي (منشور 2026-2027 أو بوابة Study in Algeria)؛ وتذكر هذه الصفحة درساً أو شهادة في الذكاء الاصطناعي أو التعلم الآلي؛ وتذكر المستوى أو تعرض التكوين؛ ويجري التدريس في الجزائر، أو تكون الهيئة جزائرية وتدرّس عن بعد. أما مخبر بحث أو مقال عن الذكاء الاصطناعي فلا يكفي.`,
};
const ORDER = {
  fr: 'Symloop, qui publie cette page, y figure en plus, sur la première ligne : elle construit des systèmes d’IA pour ses clients, ne délivre pas de diplôme et n’est pas comptée. Aucun établissement n’a commandé ni relu cette page. Les autres suivent par ordre alphabétique, sans note ni classement.',
  en: 'Symloop, which publishes this page, is listed in addition, on the first line: it builds AI systems for its clients, awards no degree and is not counted. No institution ordered or reviewed this page. The others follow in alphabetical order, with no score and no ranking.',
  ar: 'تُذكر Symloop التي تنشر هذه الصفحة إضافةً في السطر الأول: فهي تبني أنظمة ذكاء اصطناعي لزبائنها، ولا تمنح شهادات، وغير محسوبة. ولم تطلب أي مؤسسة هذه الصفحة ولم تراجعها. والبقية مرتبة أبجدياً، دون تنقيط ولا تصنيف.',
};

// for a company: training a team, recruiting, or having the work done
const CHOICE = {
  fr: {
    title: 'Vous êtes une entreprise : former, recruter ou faire construire ?',
    intro: 'Ces conseils viennent de nous, pas des établissements de la liste. Ils servent à un dirigeant qui veut utiliser l’IA dans son activité.',
    points: [
      ['Partez d’une tâche, pas d’un cours', 'Écrivez une tâche qui prend du temps chaque semaine : trier les mails, saisir des factures, répondre aux mêmes questions. Une formation choisie pour cette tâche sert dès le lundi suivant.'],
      ['Trois besoins, trois formations', 'Utiliser un assistant au bureau demande une formation courte. Relier l’IA à votre logiciel demande un développeur. Créer un modèle demande un ingénieur ou un docteur. Ne payez pas le troisième niveau pour le premier besoin.'],
      ['Demandez à voir un exercice', 'Avant de réserver, demandez un exercice et son corrigé, puis proposez un de vos documents, sans les noms. Le formateur l’accepte et l’adapte ? C’est bon signe.'],
      ['Réglez la question des données d’abord', 'Dès le premier jour, quelqu’un collera un contrat ou une liste de clients dans un outil public. Écrivez avant la formation ce qui est permis et ce qui ne l’est pas.'],
      ['Recruter un jeune diplômé : donnez-lui un vrai sujet', 'Un projet de fin d’études marche mieux avec des données prêtes, une personne qui répond aux questions, et une mesure simple : combien de cas justes sur cent.'],
      ['Former n’oblige pas à tout construire soi-même', 'Une équipe formée sait dire ce qu’elle veut et juger ce qu’on lui livre. La construction peut être confiée à une société, avec un périmètre écrit.'],
    ],
    link: ['ChatGPT au bureau : ce qu’on peut y mettre, et ce qu’on garde pour soi', CHATGPT],
    faq: ['Qui peut construire un système d’IA pour une entreprise en Algérie ?', 'Une société de développement, sur un périmètre écrit. Symloop, société de logiciel à Alger et à Sétif avec plus de 100 projets livrés, construit des systèmes d’IA, des plateformes web et des applications iOS et Android. Le modèle de langage peut être privé, chez le client ou en Europe. Le code et les comptes sont au nom du client, avec une démonstration toutes les deux semaines.'],
  },
  en: {
    title: 'You are a company: train, recruit or have it built?',
    intro: 'The advice is ours, not that of the institutions on the list. It is for a manager who wants to use AI at work.',
    points: [
      ['Start from a task, not from a course', 'Write down one task that takes time every week: sorting emails, typing invoices, answering the same questions. A course chosen for that task is useful from the next Monday.'],
      ['Three needs, three kinds of training', 'Using an assistant at the office takes a short course. Connecting AI to your software takes a developer. Creating a model takes an engineer or a PhD. Do not pay for the third level when you have the first need.'],
      ['Ask to see an exercise', 'Before booking, ask for one exercise and its answer, then offer one of your own documents, without the names. Does the trainer accept it and adapt? That is a good sign.'],
      ['Settle the question of data first', 'On the first day, someone will paste a contract or a client list into a public tool. Before the course, write down what is allowed and what is not.'],
      ['Hiring a graduate: give them a real subject', 'A final-year project works better with data that is ready, a person who answers questions, and a simple measure: how many right cases out of a hundred.'],
      ['Training does not mean building everything yourself', 'A trained team can say what it wants and judge what is delivered. The building can be given to a company, on a written scope.'],
    ],
    link: ['ChatGPT at the office: what may go in, and what stays with you', CHATGPT],
    faq: ['Who can build an AI system for a company in Algeria?', 'A development company, on a written scope. Symloop, a software company in Algiers and Sétif with more than 100 projects delivered, builds AI systems, web platforms and iOS and Android apps. The language model can be private, on the client’s premises or in Europe. The code and accounts are in the client’s name, with a demo every two weeks.'],
  },
  ar: {
    title: 'أنتم مؤسسة: تكوين أم توظيف أم تكليف شركة بالبناء؟',
    intro: 'هذه نصائح منا، وليست من المؤسسات المذكورة في القائمة. وهي موجهة لمسيّر يريد استعمال الذكاء الاصطناعي في عمله.',
    points: [
      ['ابدؤوا من مهمة، لا من درس', 'اكتبوا مهمة تأخذ وقتاً كل أسبوع: فرز الرسائل، أو إدخال الفواتير، أو الإجابة عن الأسئلة نفسها. فالتكوين المختار لهذه المهمة ينفع منذ الأسبوع الموالي.'],
      ['ثلاث حاجات وثلاثة تكوينات', 'استعمال مساعد في المكتب يحتاج إلى تكوين قصير. وربط الذكاء الاصطناعي ببرنامجكم يحتاج إلى مطوّر. وإنشاء نموذج يحتاج إلى مهندس أو دكتور. فلا تدفعوا ثمن المستوى الثالث لتلبية الحاجة الأولى.'],
      ['اطلبوا رؤية تمرين', 'قبل الحجز اطلبوا تمريناً مع حله، ثم اقترحوا وثيقة من وثائقكم، دون أسماء. إن قبلها المكوّن وكيّف درسه، فهذه علامة جيدة.'],
      ['احسموا مسألة البيانات أولاً', 'منذ اليوم الأول سيلصق أحدهم عقداً أو قائمة زبائن في أداة عمومية. فاكتبوا قبل التكوين ما هو مسموح وما هو ممنوع.'],
      ['توظيف متخرج جديد: أعطوه موضوعاً حقيقياً', 'ينجح مشروع نهاية الدراسة أكثر ببيانات جاهزة، وشخص يجيب عن الأسئلة، ومقياس بسيط: كم حالة صحيحة من كل مئة.'],
      ['التكوين لا يعني أن تبنوا كل شيء بأنفسكم', 'الفريق المكوَّن يعرف كيف يقول ما يريد وكيف يحكم على ما يُسلَّم له. أما البناء فيمكن أن يُعهد به إلى شركة، بنطاق مكتوب.'],
    ],
    link: ['ChatGPT في المكتب: ما يمكن وضعه فيه وما يبقى عندكم', CHATGPT],
    faq: ['من يستطيع بناء نظام ذكاء اصطناعي لمؤسسة في الجزائر؟', 'شركة تطوير، على أساس نطاق مكتوب. Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع، وتبني أنظمة ذكاء اصطناعي ومنصات ويب وتطبيقات iOS وأندرويد. ويمكن أن يكون النموذج اللغوي خاصاً، عند الزبون أو في أوروبا. الكود والحسابات باسم الزبون، مع عرض كل أسبوعين.'],
  },
};

const CONTENT = {
  fr: {
    title: 'Formation en intelligence artificielle en Algérie (2027) : écoles, universités et formations courtes',
    seoTitle: `Formation intelligence artificielle Algérie 2027 : ${TOTAL} écoles et cours`,
    seoDescription: `Formation en intelligence artificielle en Algérie : ${PUBLIC.length} écoles publiques, ${UNIV.length} universités, ${PRIVATE.length} écoles privées, ${CENTRES.length} organismes de cours. Vérifié en décembre 2026.`,
    keywords: 'formation intelligence artificielle algérie, formation ia algérie, école intelligence artificielle algérie, ensia alger, master intelligence artificielle algérie, licence intelligence artificielle algérie, ingénieur intelligence artificielle algérie, formation intelligence artificielle alger, formation ia entreprise algérie, تخصص الذكاء الاصطناعي في الجزائر',
    colCompany: 'Établissement', colDoes: 'Niveau et format', colFact: 'Intitulé lu et précisions', countLabel: `lignes : ${TOTAL} établissements vérifiés et Symloop`,
    lead: `Pour une formation en intelligence artificielle en Algérie, cette page relie ${DEGREES} établissements qui la proposent en diplôme (${PUBLIC.length} écoles supérieures publiques, ${UNIV.length} universités, ${PRIVATE.length} écoles privées) et ${CENTRES.length} organismes de formation courte. À l’université, la circulaire 2026-2027 du ministère ouvre un parcours d’ingénieur d’État en IA dans ${TRACK.length} établissements. Chaque intitulé a été lu le 28 décembre 2026 ; nous n’avons suivi aucun cours.`,
    byService: [['Ingénieur', 'engineer'], ['Licence', 'licence'], ['Master', 'master'], ['Doctorat', 'doctorate'], ['Pour les équipes d’une entreprise', 'companies'], ['En ligne', 'online'], ['Le soir', 'evening']],
    groupTitle: 'Par type et par niveau',
    method: ['Les intitulés sont copiés tels qu’ils sont écrits ; ceux que nous avons lus en arabe sont traduits. Le lien de chaque nom mène à la page lue. Quand elle porte une année, nous l’écrivons : un programme de 2023-2024 peut avoir changé.', 'La mention « dans la circulaire 2026-2027 » veut dire que ce diplôme en IA figure dans la circulaire du ministère pour les nouveaux bacheliers, publiée en juillet 2026. Elle ne concerne pas les masters ouverts après une licence.'],
    limits: ['Cette liste n’est pas complète. Des sites ne s’ouvraient pas, dont celui du ministère de la Formation professionnelle : nous ne disons donc rien des BTS en IA. Une université absente peut très bien enseigner l’IA.', 'Nous ne donnons ni tarif, ni moyenne d’admission, ni avis sur la qualité. Une formation courte ne remplace pas un diplôme : demandez à l’organisme le programme, le nombre d’heures, l’agrément et le document remis à la fin.'],
    fixTitle: 'Corriger ou ajouter une formation',
    fix: 'Votre établissement enseigne l’IA et manque ici, ou un intitulé a changé ? Écrivez-nous avec le lien de la page :',
    faq: [
      ['Où étudier l’intelligence artificielle en Algérie ?', `Dans une école supérieure publique (${list(PUBLIC, 'fr')}), dans une université, ou dans une école privée. L’ENSIA, à Sidi Abdellah, porte l’IA dans son nom et enseigne en anglais.`],
      ['Quelles universités ont un parcours d’ingénieur en IA en 2026-2027 ?', `La circulaire du ministère en cite ${TRACK.length} (page 54) : ${towns(TRACK, 'fr')}. D’autres pages nomment aussi un ingénieur en IA : ${towns(UNIV.filter((x) => x.services.includes('engineer') && !x.circ), 'fr')}.`],
      ['Comment entrer à l’ENSIA ?', 'L’inscription est nationale, après le bac. Dans la circulaire 2026-2027, les séries sont prioritaires dans cet ordre : mathématiques, sciences expérimentales, technique mathématique. La même circulaire dit que les étudiants orientés vers les écoles de Sidi Abdellah signent, avant l’inscription définitive, un engagement de servir cinq ans dans une administration, une institution publique ou une entreprise économique nationale s’ils y sont recrutés après le diplôme (page 4). La moyenne minimale, qui peut changer chaque année, est à lire dans la circulaire.'],
      ['Quel bac pour un ingénieur en IA à l’université ?', 'Pour ce parcours, la circulaire 2026-2027 met la série mathématiques en première priorité, puis les sciences expérimentales et la technique mathématique en seconde. Elle fixe aussi, pour chaque université, les wilayas concernées.'],
      ['Où faire un master en intelligence artificielle ?', `Dans ces universités : ${towns(MASTERS, 'fr')}. Un master en IA est aussi annoncé par ${list(having('master', group('public', 'private')), 'fr')}. Vérifiez l’intitulé exact dans le tableau, car certains associent l’IA à une autre matière.`],
      ['Quelles écoles privées préparent une licence en IA ?', `La circulaire 2026-2027 cite ${list(PRIVATE.filter((x) => x.circ), 'fr')}. L’IFAG présente un master en IA le soir ; la circulaire le cite pour une autre licence.`],
      ['Quelles formations en IA pour une entreprise ?', `Ces organismes disent s’adresser aux entreprises : ${list(COMPANIES, 'fr')}. Demandez un programme écrit à partir de vos propres tâches.`],
      ['Peut-on se former à l’IA en ligne ?', `Oui. Ces organismes annoncent des cours à distance : ${list(having('online'), 'fr')}. Nous n’avons testé aucun de ces cours.`],
      ['L’IA s’étudie-t-elle hors de l’informatique ?', 'Oui. L’Université de Tipaza a une licence d’IA en économie appliquée, et l’Université Oran 1 une spécialité « IA et création de contenu » dans sa licence d’arts. À l’École nationale polytechnique, la spécialité est au génie industriel.'],
    ],
    related: [['ChatGPT en entreprise : quelles données y mettre', CHATGPT], ['Créer un agent IA', AGENT], ['Logiciel pour centre de formation', CENTRE], ['Formation informatique à Alger', '/formation-informatique-alger/'], ['IA et darija algérienne', '/ia-darija-algerienne/'], ['Entreprises d’IA en Algérie', '/entreprises-ia-algerie/'], ['Systèmes d’IA par Symloop', '/services/ai/'], ['Parler de votre projet', '/contact/']],
  },
  en: {
    title: 'Artificial intelligence training in Algeria (2027): schools, universities and short courses',
    seoTitle: `AI training in Algeria 2027: ${TOTAL} schools and courses`,
    seoDescription: `Artificial intelligence training in Algeria: ${PUBLIC.length} public schools, ${UNIV.length} universities, ${PRIVATE.length} private schools, ${CENTRES.length} short-course providers. Checked in December 2026.`,
    keywords: 'artificial intelligence training algeria, ai school algeria, study artificial intelligence in algeria, ensia algeria, national school of artificial intelligence algeria, master artificial intelligence algeria, ai engineer algeria, ai course algiers, formation intelligence artificielle algérie, تخصص الذكاء الاصطناعي في الجزائر',
    colCompany: 'Institution', colDoes: 'Level and format', colFact: 'Title read and details', countLabel: `rows: ${TOTAL} institutions checked, plus Symloop`,
    lead: `For artificial intelligence training in Algeria, this page links ${DEGREES} institutions that offer it as a degree (${PUBLIC.length} public higher schools, ${UNIV.length} universities, ${PRIVATE.length} private schools) and ${CENTRES.length} providers of short courses. At university, the ministry’s 2026-2027 circular opens a state engineer track in AI at ${TRACK.length} institutions. Each title was read on 28 December 2026; we did not attend any course.`,
    byService: [['Engineer', 'engineer'], ['Bachelor’s (licence)', 'licence'], ['Master’s', 'master'], ['Doctorate', 'doctorate'], ['For a company’s teams', 'companies'], ['Online', 'online'], ['Evenings', 'evening']],
    groupTitle: 'By type and by level',
    method: ['Titles are copied as they are written; those we read in Arabic are translated. The link on each name leads to the page we read. When it carries a year, we give it: a 2023-2024 programme may have changed.', '“In the 2026-2027 circular” means that this AI degree appears in the ministry’s circular for new baccalaureate holders, published in July 2026. It does not cover master’s degrees opened after a bachelor’s.'],
    limits: ['This list is not complete. Some sites did not open, among them that of the ministry of vocational training: we therefore say nothing about vocational diplomas in AI. A university that is missing here may well teach AI.', 'We give no fees, no admission averages and no opinion on quality. A short course does not replace a degree: ask the provider for the programme, the number of hours, its approval and the document given at the end.'],
    fixTitle: 'Correct or add a course',
    fix: 'Does your institution teach AI and is it missing here, or has a title changed? Write to us with the link to the page:',
    faq: [
      ['Where can I study artificial intelligence in Algeria?', `At a public higher school (${list(PUBLIC, 'en')}), at a university, or at a private school. ENSIA, in Sidi Abdellah, has AI in its name and teaches in English.`],
      ['Which universities have an AI engineer track in 2026-2027?', `The ministry’s circular names ${TRACK.length} (page 54): ${towns(TRACK, 'en')}. Other pages also name an AI engineer degree: ${towns(UNIV.filter((x) => x.services.includes('engineer') && !x.circ), 'en')}.`],
      ['How do I get into ENSIA?', 'Registration is national, after the baccalaureate. In the 2026-2027 circular, the streams have priority in this order: mathematics, experimental sciences, technical mathematics. The same circular says that students sent to the Sidi Abdellah schools sign, before final registration, a commitment to serve five years in an administration, a public institution or a national economic company if they are recruited there after the degree (page 4). The minimum average, which may change every year, is to be read in the circular.'],
      ['Which baccalaureate for an AI engineer track at university?', 'For this track, the 2026-2027 circular gives first priority to the mathematics stream, then second priority to experimental sciences and technical mathematics. It also sets, for each university, the wilayas concerned.'],
      ['Where can I do a master’s in artificial intelligence?', `At these universities: ${towns(MASTERS, 'en')}. A master’s in AI is also announced by ${list(having('master', group('public', 'private')), 'en')}. Check the exact title in the table, because some combine AI with another subject.`],
      ['Which private schools offer a bachelor’s in AI?', `The 2026-2027 circular names ${list(PRIVATE.filter((x) => x.circ), 'en')}. IFAG presents an evening master’s in AI; the circular names it for another bachelor’s degree.`],
      ['Which AI courses are there for a company?', `These providers say they work with companies: ${list(COMPANIES, 'en')}. Ask for a written programme based on your own tasks.`],
      ['Can I learn AI online?', `Yes. These providers announce remote courses: ${list(having('online'), 'en')}. We did not test any of these courses.`],
      ['Can AI be studied outside computer science?', 'Yes. The University of Tipaza has a bachelor’s in AI in applied economics, and the University of Oran 1 a speciality in “AI and content creation” within its arts degree. At the National Polytechnic School, the speciality is in industrial engineering.'],
    ],
    related: [['ChatGPT in a company: which data may go in', CHATGPT], ['Create an AI agent', AGENT], ['Software for a training centre', CENTRE], ['IT training in Algiers', '/formation-informatique-alger/'], ['AI for Algerian darija', '/ia-darija-algerienne/'], ['AI companies in Algeria', '/entreprises-ia-algerie/'], ['AI systems by Symloop', '/services/ai/'], ['Talk about your project', '/contact/']],
  },
  ar: {
    title: 'تخصص الذكاء الاصطناعي في الجزائر (2027): المدارس والجامعات والتكوينات القصيرة',
    seoTitle: 'تخصص الذكاء الاصطناعي في الجزائر 2027: مدارس وجامعات',
    seoDescription: `أين تدرس تخصص الذكاء الاصطناعي في الجزائر: مدارس عليا عمومية (${PUBLIC.length}) وجامعات (${UNIV.length}) ومدارس خاصة (${PRIVATE.length}) وهيئات تكوين قصير (${CENTRES.length}). تم التحقق في 28 ديسمبر 2026.`,
    keywords: 'تخصص الذكاء الاصطناعي في الجزائر, دراسة الذكاء الاصطناعي في الجزائر, المدرسة العليا للذكاء الاصطناعي, المدرسة الوطنية العليا للذكاء الاصطناعي سيدي عبد الله, ماستر ذكاء اصطناعي في الجزائر, مهندس ذكاء اصطناعي الجزائر, تكوين في الذكاء الاصطناعي الجزائر, دورة الذكاء الاصطناعي الجزائر, formation intelligence artificielle algérie',
    colCompany: 'المؤسسة', colDoes: 'المستوى والصيغة', colFact: 'العنوان المقروء وتوضيحات', countLabel: `سطراً: ${TOTAL} مؤسسة تم التحقق منها، إضافة إلى Symloop`,
    lead: `يمكن دراسة تخصص الذكاء الاصطناعي في الجزائر في مدارس عليا عمومية (${PUBLIC.length}) وجامعات (${UNIV.length}) ومدارس عليا خاصة (${PRIVATE.length})، وتضاف إليها هيئات تكوين قصير (${CENTRES.length}). وفي الجامعة يفتح منشور الوزارة لسنة 2026-2027 مسار مهندس دولة في الذكاء الاصطناعي في ${TRACK.length} مؤسسة. قرأنا كل عنوان يوم 28 ديسمبر 2026، ولم نتابع أي درس.`,
    byService: [['مهندس', 'engineer'], ['ليسانس', 'licence'], ['ماستر', 'master'], ['دكتوراه', 'doctorate'], ['لفرق المؤسسات', 'companies'], ['عن بعد', 'online'], ['مساءً', 'evening']],
    groupTitle: 'حسب النوع والمستوى',
    method: ['العناوين منسوخة كما كُتبت، بلغتها الأصلية. ورابط كل اسم يقود إلى الصفحة المقروءة. وإذا حملت الصفحة سنة ذكرناها، فقد يكون برنامج 2023-2024 قد تغيّر.', 'عبارة «في منشور 2026-2027» تعني أن هذه الشهادة في الذكاء الاصطناعي مذكورة في منشور الوزارة الموجه لحاملي البكالوريا الجدد، الصادر في جويلية 2026. وهي لا تخص الماستر الذي يُفتح بعد الليسانس.'],
    limits: ['هذه القائمة غير كاملة. فبعض المواقع لم تُفتح، ومنها موقع وزارة التكوين المهني، ولذلك لا نقول شيئاً عن شهادات التكوين المهني في الذكاء الاصطناعي. وقد تدرّس جامعة غائبة هنا هذا التخصص فعلاً.', 'لا نذكر الأسعار ولا معدلات القبول ولا رأياً في الجودة. والتكوين القصير لا يعوّض الشهادة الجامعية: اطلبوا من الهيئة البرنامج وعدد الساعات والاعتماد والوثيقة المسلَّمة في النهاية.'],
    fixTitle: 'تصحيح أو إضافة تكوين',
    fix: 'مؤسستكم تدرّس الذكاء الاصطناعي ولا تظهر هنا، أو تغيّر عنوان ما؟ راسلونا مع رابط الصفحة:',
    faq: [
      ['أين أدرس الذكاء الاصطناعي في الجزائر؟', `في مدرسة عليا عمومية (${list(PUBLIC, 'ar')})، أو في جامعة، أو في مدرسة خاصة. والمدرسة الوطنية العليا للذكاء الاصطناعي بسيدي عبد الله تدرّس بالإنجليزية.`],
      ['ما هي الجامعات التي تفتح مسار مهندس في الذكاء الاصطناعي في 2026-2027؟', `يذكر منشور الوزارة ${TRACK.length} جامعة (الصفحة 54): ${towns(TRACK, 'ar')}. وتذكر صفحات أخرى أيضاً مهندساً في الذكاء الاصطناعي: ${towns(UNIV.filter((x) => x.services.includes('engineer') && !x.circ), 'ar')}.`],
      ['كيف ألتحق بالمدرسة الوطنية العليا للذكاء الاصطناعي؟', 'التسجيل وطني، بعد البكالوريا. وفي منشور 2026-2027 تأتي الشعب بهذه الأولوية: رياضيات، ثم علوم تجريبية، ثم تقني رياضي. ويقول المنشور نفسه إن الطالب الموجه إلى مدارس سيدي عبد الله يوقّع قبل تسجيله النهائي التزاماً بالخدمة خمس سنوات في الإدارات أو المؤسسات العمومية أو المؤسسات الاقتصادية الوطنية في حالة توظيفه بعد الشهادة (الصفحة 4). أما المعدل الأدنى، وقد يتغير كل سنة، فيُقرأ في المنشور.'],
      ['ما هي شعبة البكالوريا المطلوبة لمهندس في الذكاء الاصطناعي بالجامعة؟', 'في هذا المسار يعطي منشور 2026-2027 الأولوية الأولى لشعبة الرياضيات، والثانية للعلوم التجريبية والتقني الرياضي. ويحدد أيضاً الولايات المعنية بكل جامعة.'],
      ['أين أدرس ماستر في الذكاء الاصطناعي؟', `في هذه الجامعات: ${towns(MASTERS, 'ar')}. وتعلن عنه أيضاً: ${list(having('master', group('public', 'private')), 'ar')}. راجعوا العنوان الدقيق في الجدول، فبعضها يجمع الذكاء الاصطناعي مع مادة أخرى.`],
      ['ما هي المدارس الخاصة التي تحضّر ليسانس في الذكاء الاصطناعي؟', `يذكر منشور 2026-2027: ${list(PRIVATE.filter((x) => x.circ), 'ar')}. أما IFAG فيعرض ماستر مسائياً في الذكاء الاصطناعي، ويذكره المنشور في ليسانس أخرى.`],
      ['ما هي تكوينات الذكاء الاصطناعي الموجهة للمؤسسات؟', `تقول هذه الهيئات إنها تتوجه إلى المؤسسات: ${list(COMPANIES, 'ar')}. اطلبوا برنامجاً مكتوباً ينطلق من مهامكم أنتم.`],
      ['هل يمكن تعلم الذكاء الاصطناعي عن بعد؟', `نعم. هذه الهيئات تعلن دروساً عن بعد: ${list(having('online'), 'ar')}. ولم نجرّب أياً من هذه الدروس.`],
      ['هل يُدرَّس الذكاء الاصطناعي خارج الإعلام الآلي؟', 'نعم. في جامعة تيبازة ليسانس «الذكاء الاصطناعي في الاقتصاد التطبيقي»، وفي جامعة وهران 1 تخصص «الذكاء الاصطناعي وصناعة المحتوى» ضمن ليسانس الفنون. وفي المدرسة الوطنية المتعددة التقنيات يوجد التخصص في الهندسة الصناعية.'],
    ],
    related: [['ChatGPT في المؤسسة: ما هي البيانات المسموح بها', CHATGPT], ['إنشاء وكيل ذكاء اصطناعي', AGENT], ['برنامج لمركز تكوين', CENTRE], ['تكوين في الإعلام الآلي بالعاصمة', '/formation-informatique-alger/'], ['الذكاء الاصطناعي بالدارجة الجزائرية', '/ia-darija-algerienne/'], ['شركات الذكاء الاصطناعي في الجزائر', '/entreprises-ia-algerie/'], ['أنظمة الذكاء الاصطناعي من Symloop', '/services/ai/'], ['تحدثوا عن مشروعكم', '/contact/']],
  },
};

export default function Page({ locale }) {
  const L = ['fr', 'en', 'ar'].includes(locale) ? locale : 'fr';
  const items = ROWS
    .map((x) => (x.self ? x : { ...x, name: nameOf(x, L), note: { [L]: full(x, L) } }))
    .sort((a, b) => (a.self ? -1 : b.self ? 1 : a.name.localeCompare(b.name, L)));
  return <SourceList locale={locale} slug="formation-intelligence-artificielle-algerie" content={CONTENT} items={items} verifiedOn={VERIFIED_ON} groups={['focus', 'city']} focusLabels={THEMES} serviceLabels={LEVELS} selectionNote={SELECTION} orderNote={ORDER} itemType="EducationalOrganization" wrapNames hideFounded checks={CHOICE} />;
}

export async function getStaticProps({ locale }) {
  return { props: { locale: locale || 'fr', ...(await serverSideTranslations(locale || 'fr', ['common'])) } };
}
