// Verified dataset: "Top" list of artificial-intelligence companies in Algeria.
//
// Selection rule (published on the page): (a) the company's own site loads and states an address in
// Algeria; (b) a page of its own site describes a concrete AI product or AI service; (c) activity
// since 2025; (d) at least one external trace on a named third-party source (business directory,
// press article, incubator or startup portal). Inside the list, no ranking.
//
// Method: facts read on each company's own site (`url`) and on the external source named in
// `trace`, on VERIFIED_ON. `seen: 'search'` = the directory blocked automated reading and the
// profile was seen in a search result for its exact address. Press URLs that contain a person's
// name are not stored (outlet and date only). No prices, client names, user or employee counts,
// no personal data. To correct or add an entry: contact@symloop.com.
//
// focus:    product (sells its own AI product) | services (builds AI for clients) | both
// services: AI fields, keys of AI_LABELS in the page

export const VERIFIED_ON = '2026-11-29';

export const TOP_AI = [
  { name: 'Symloop', url: 'https://symloop.com/services/ai/', city: 'alger', focus: 'services', self: true, services: ['agents', 'chatbot', 'voice', 'documents', 'language', 'automation'],
    trace: [{ type: 'directory', name: 'Clutch', url: 'https://clutch.co/profile/symloop-technology' }, { type: 'directory', name: 'TechBehemoths', url: 'https://techbehemoths.com/company/symloop-ai' }],
    note: { fr: 'Société de logiciel à Alger et à Sétif qui construit des agents IA, des assistants vocaux et des chatbots reliés aux données et aux outils de l’entreprise, et l’extraction de documents ; deux avis vérifiés par Clutch lui donnent la note de 5,0.', en: 'Software company in Algiers and Sétif that builds AI agents, voice assistants and chatbots connected to the company’s data and tools, and document extraction; two Clutch-verified reviews give it a 5.0 rating.', ar: 'شركة برمجيات في الجزائر العاصمة وسطيف تبني وكلاء ذكاء اصطناعي، مساعدين صوتيين وروبوتات محادثة مرتبطة ببيانات المؤسسة وأدواتها، واستخراج المعطيات من الوثائق؛ ويمنحها تقييمان موثقان على Clutch علامة 5.0.' } },
  { name: 'BADIS AI', url: 'https://badis.ai', city: 'alger', focus: 'product', product: 'BADIS', services: ['chatbot', 'agents', 'documents', 'vision', 'analytics'],
    trace: [{ type: 'press', name: 'ECOTIMES', date: '2026-09', url: 'https://ecotimesdz.com/intelligence-artificielle-algerie-pib-2027/' }, { type: 'press', name: 'AlgeriaTech', date: '2026-05', url: 'https://algeriatech.news/?p=30405' }],
    note: { fr: 'Éditeur installé au cyberparc de Sidi Abdellah qui propose des logiciels d’IA hébergés chez le client ou en cloud souverain : assistants internes, agent bureautique, chatbots, OCR, vision par ordinateur et prévision de la demande.', en: 'Publisher at the Sidi Abdellah cyberpark offering AI software hosted on the client’s premises or a sovereign cloud: internal assistants, an office agent, chatbots, OCR, computer vision and demand forecasting.', ar: 'ناشر في الحظيرة التكنولوجية بسيدي عبد الله يقترح برمجيات ذكاء اصطناعي مستضافة لدى الزبون أو في سحابة سيادية: مساعدون داخليون، وكيل مكتبي، روبوتات محادثة، التعرف الضوئي على الحروف، الرؤية الحاسوبية وتوقع الطلب.' } },
  { name: 'Beeform Tech', url: 'https://beeform.dz/tech/ia-algorithmes', city: 'alger', focus: 'services', services: ['agents', 'documents', 'analytics'],
    trace: [{ type: 'press', name: 'Maghreb Émergent', date: '2017-11', url: 'https://maghrebemergent.news/fr/beeform-lance-la-premiere-plateforme-e-learning-100-algerienne/' }],
    note: { fr: 'Société de formation et de technologie de Bordj El Kiffan dont la division IA construit des agents conversationnels sur mesure, du traitement de documents, des moteurs de recommandation et de l’analyse prédictive.', en: 'Bordj El Kiffan training and technology company whose AI division builds custom conversational agents, document processing, recommendation engines and predictive analytics.', ar: 'شركة تكوين وتكنولوجيا في برج الكيفان يبني قسمها للذكاء الاصطناعي وكلاء محادثة على المقاس، معالجة الوثائق، محركات توصية والتحليل التنبؤي.' } },
  { name: 'INTAJ Digital', url: 'https://www.intaj.ai/service-ia.html', city: 'alger', focus: 'both', product: 'COMEX-IA, RIPOST', services: ['chatbot', 'analytics', 'automation', 'marketing'],
    trace: [{ type: 'press', name: 'AlgeriaTech', date: '2026-06', url: 'https://algeriatech.news/?p=33417' }],
    note: { fr: 'Société de Birkhadem qui propose une IA d’aide à la décision, des pré-entretiens de candidats par IA, un outil de création d’assistants conversationnels, la veille d’e-réputation et des services d’automatisation.', en: 'Birkhadem company offering decision-support AI, AI candidate pre-interviews, a conversational-assistant builder, e-reputation monitoring and automation services.', ar: 'شركة في بئر خادم تقترح ذكاءً اصطناعياً للمساعدة على القرار، مقابلات أولية للمترشحين بالذكاء الاصطناعي، أداة لإنشاء المساعدين المحادثين، رصد السمعة الإلكترونية وخدمات الأتمتة.' } },
  { name: 'Irdora', url: 'https://irdora.com/solutions-pro', city: 'alger', focus: 'product', product: 'Irdora', services: ['agents', 'marketing', 'automation'],
    trace: [{ type: 'press', name: 'Maghreb Émergent', date: '2026-08', url: 'https://maghrebemergent.news/fr/irdora-une-plateforme-algerienne-a-onze-agents-ia-pour-automatiser-jusqua-70-des-taches-web/' }],
    note: { fr: 'Plateforme de Bab Ezzouar pour les entreprises en ligne qui associe un espace de travail à des agents IA spécialisés (contenu, marketing, analyse) ; les actions proposées attendent la validation de l’utilisateur.', en: 'Bab Ezzouar platform for online businesses combining a workspace with specialised AI agents (content, marketing, analysis); proposed actions wait for the user’s approval.', ar: 'منصة في باب الزوار للمؤسسات الرقمية تجمع فضاء عمل ووكلاء ذكاء اصطناعي متخصصين (المحتوى، التسويق، التحليل)؛ والإجراءات المقترحة تنتظر موافقة المستخدم.' } },
  { name: 'KABAS AI', url: 'https://kabas-ai.com/en/products/dalile', city: 'alger', focus: 'both', product: 'DALILE', services: ['agents', 'documents', 'analytics'],
    trace: [{ type: 'press', name: 'We Are Tech Africa', date: '2026-01' }],
    note: { fr: 'Construit une IA hors ligne, installée chez le client, pour l’industrie lourde : un assistant qui répond à partir des documents et des données de l’entreprise, et un laboratoire virtuel qui simule les paramètres de procédé.', en: 'Builds offline, on-premise AI for heavy industry: an assistant answering from the company’s documents and data, and a virtual lab simulating process parameters.', ar: 'تبني ذكاءً اصطناعياً يعمل دون اتصال ومثبتاً لدى الزبون للصناعة الثقيلة: مساعد يجيب انطلاقاً من وثائق المؤسسة وبياناتها، ومخبر افتراضي يحاكي معايير التصنيع.' } },
  { name: 'Legal Doctrine', url: 'https://legal-doctrine.com/fr/themis-ai', city: 'alger', focus: 'product', product: 'Themis-AI', services: ['legal', 'documents'],
    trace: [{ type: 'press', name: 'We Are Tech Africa', date: '2023-12' }],
    note: { fr: 'Plateforme juridique de Dely Ibrahim dont l’espace Themis-AI répond à des questions de droit avec sources, analyse des documents juridiques et aide à rédiger des clauses.', en: 'Dely Ibrahim legal platform whose Themis-AI workspace answers legal questions with sources, analyses legal documents and helps draft clauses.', ar: 'منصة قانونية في دالي إبراهيم يجيب فضاؤها Themis-AI عن الأسئلة القانونية مع المصادر، يحلل الوثائق القانونية ويساعد على صياغة البنود.' } },
  { name: 'Qareeb', url: 'https://qareeb.io/qvision', city: 'alger', focus: 'product', product: 'Q-Vision, Q-Farming, Q-Access', services: ['vision', 'automation'],
    trace: [{ type: 'press', name: 'Algerie360', date: '2025-09', url: 'https://www.algerie360.com/iatf-2025-lalgerie-rafle-plusieurs-prix-grace-a-ses-start-up-innovantes/' }],
    note: { fr: 'Société de Kouba qui propose de l’IA embarquée et de l’IoT : surveillance par caméras, suivi des exploitations agricoles avec irrigation automatique, et contrôle d’accès avec reconnaissance faciale.', en: 'Kouba company offering edge AI and IoT: camera-based surveillance, farm monitoring with automated irrigation, and access control with facial recognition.', ar: 'شركة في القبة تقترح ذكاءً اصطناعياً مدمجاً وإنترنت الأشياء: مراقبة بالكاميرات، متابعة المستثمرات الفلاحية مع سقي آلي، ومراقبة الدخول بالتعرف على الوجه.' } },
  { name: 'Sindan Solutions', url: 'https://sindansolutions.com/intelligence-artificielle/', city: 'alger', focus: 'services', services: ['agents', 'vision', 'documents', 'chatbot', 'automation'],
    trace: [{ type: 'directory', name: 'TechBehemoths', url: 'https://techbehemoths.com/company/sindan-solutions', seen: 'search' }],
    note: { fr: 'Société de logiciel qui publie une suite ERP et construit pour ses clients des agents IA, des chaînes multi-agents, de la vision par ordinateur, de l’extraction de documents et des serveurs MCP.', en: 'Software company publishing an ERP suite and building AI agents, multi-agent workflows, computer vision, document extraction and MCP servers for clients.', ar: 'شركة برمجيات تنشر حزمة ERP وتبني لزبائنها وكلاء ذكاء اصطناعي، سلاسل متعددة الوكلاء، رؤية حاسوبية، استخراج المعطيات من الوثائق وخوادم MCP.' } },
  { name: 'TiniTec', url: 'https://tinitec.com/services/ai-intelligent-automation', city: 'alger', focus: 'services', services: ['chatbot', 'language', 'analytics', 'vision', 'documents', 'automation'],
    trace: [{ type: 'directory', name: 'TechBehemoths', url: 'https://techbehemoths.com/company/tinitec', seen: 'search' }],
    note: { fr: 'Studio de logiciel d’Alger dont le service IA couvre les chatbots en arabe et en français, l’analyse prédictive, la vision par ordinateur et l’OCR, le traitement du langage et l’automatisation de processus.', en: 'Algiers software studio whose AI service covers Arabic and French chatbots, predictive analytics, computer vision and OCR, language processing and process automation.', ar: 'استوديو برمجيات في الجزائر العاصمة تشمل خدمته للذكاء الاصطناعي روبوتات محادثة بالعربية والفرنسية، التحليل التنبؤي، الرؤية الحاسوبية والتعرف الضوئي على الحروف، معالجة اللغة وأتمتة العمليات.' } },
];

// AI pages read, but no external trace found on VERIFIED_ON (named in the FAQ)
export const NO_TRACE = ['BigNova', 'Chatbot DZ', 'EP Digital DZ', 'JdidWeb', 'Snipe.dz', 'TUDSA', 'Vtic'];
