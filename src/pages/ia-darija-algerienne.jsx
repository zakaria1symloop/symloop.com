// /ia-darija-algerienne/ — source page: AI that names Algerian darija on its own page (FR / EN / AR).
// Data: src/data/sources/algerian-darija-ai.js. Nothing was installed or run, so the page never says how good a tool is: no
// score, no download figures, no price. Every count covers the checked entries only; Symloop is listed in addition.
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SourceList from '../components/source/SourceList';
import { DARIJA_AI, VERIFIED_ON, GOOGLE_NAMES } from '../data/sources/algerian-darija-ai';

const VOICE = '/blog/agent-vocal-ia-standard-telephonique-ia-algerie-2027-appels-manques-prise-de-rendez-vous-francais-arabe-darija-temps-de-reponse-transfert/';
const TRANSCRIBE = '/blog/logiciel-transcription-audio-en-texte-algerie-2027-compte-rendu-de-reunion-ia-arabe-darija/';
const SEARCH = '/blog/recherche-dans-une-application-algerie-2027-catalogue-arabe-francais-darija-fautes-synonymes-classement-zero-resultat/';
const WHATSAPP = '/blog/agent-ia-whatsapp-entreprise-algerie-2027-architecture-fenetre-24-heures-templates-passage-humain-cout-message/';

const CHECKED = DARIJA_AI.filter((x) => !x.self);
const TOTAL = CHECKED.length;
const group = (k) => CHECKED.filter((x) => x.focus === k);
const having = (...k) => CHECKED.filter((x) => k.every((y) => x.services.includes(y)));
const usable = (k, g) => having(k).filter((x) => g.includes(x.focus));
const list = (rows, L) => { const n = rows.map((x) => x.name).sort((a, b) => a.localeCompare(b, L)); if (n.length < 2) return n[0]; return L === 'ar' ? `${n.slice(0, -1).join('، ')} و${n[n.length - 1]}` : `${n.slice(0, -1).join(', ')} ${L === 'fr' ? 'et' : 'and'} ${n[n.length - 1]}`; };
const APPS = group('app').length; const MODELS = group('model').length; const DATA = group('corpus').length; const TESTS = group('benchmark').length;
const NC = having('nc').length;

const THEMES = {
  fr: { builder: 'Construit des systèmes d’IA (ne publie pas de modèle de darija)', app: 'Applications et sites à utiliser directement', cloud: 'Services cloud qui listent ar-DZ', model: 'Modèles à télécharger', research: 'Systèmes décrits dans un article', corpus: 'Corpus de textes ou de parole', benchmark: 'Tests pour comparer des modèles' },
  en: { builder: 'Builds AI systems (publishes no darija model)', app: 'Apps and sites to use directly', cloud: 'Cloud services that list ar-DZ', model: 'Models to download', research: 'Systems described in a paper', corpus: 'Text or speech corpora', benchmark: 'Tests to compare models' },
  ar: { builder: 'تبني أنظمة ذكاء اصطناعي (ولا تنشر نموذجاً للدارجة)', app: 'تطبيقات ومواقع تُستعمل مباشرة', cloud: 'خدمات سحابية تذكر ar-DZ', model: 'نماذج للتحميل', research: 'أنظمة موصوفة في مقال', corpus: 'مدونات نصية أو صوتية', benchmark: 'اختبارات لمقارنة النماذج' },
};
const FUNCTIONS = {
  fr: { build: 'construit des systèmes d’IA', translate: 'traduit', chat: 'converse', learn: 'aide à apprendre', understand: 'lit et classe un texte', transcribe: 'transcrit la parole', speak: 'lit un texte à voix haute', train: 'données d’entraînement', evaluate: 'questions ou données de test', arabic: 'lettres arabes', latin: 'lettres latines (arabizi)', app: 'application', online: 'en ligne', download: 'à télécharger', api: 'API', request: 'sur demande', paper: 'article seul', locale: '« Arabic (Algeria) » ou ar-DZ, dialecte non nommé', nc: 'usage limité (recherche, évaluation ou non commercial)' },
  en: { build: 'builds AI systems', translate: 'translates', chat: 'converses', learn: 'helps to learn', understand: 'reads and classifies text', transcribe: 'transcribes speech', speak: 'reads text aloud', train: 'training data', evaluate: 'test questions or data', arabic: 'Arabic letters', latin: 'Latin letters (Arabizi)', app: 'app', online: 'online', download: 'to download', api: 'API', request: 'on request', paper: 'paper only', locale: '“Arabic (Algeria)” or ar-DZ, dialect not named', nc: 'restricted use (research, evaluation or non-commercial)' },
  ar: { build: 'تبني أنظمة ذكاء اصطناعي', translate: 'ترجمة', chat: 'محادثة', learn: 'تعلّم', understand: 'قراءة النص وتصنيفه', transcribe: 'تحويل الكلام إلى نص', speak: 'تحويل النص إلى صوت', train: 'بيانات تدريب', evaluate: 'أسئلة أو بيانات اختبار', arabic: 'حروف عربية', latin: 'حروف لاتينية (عربيزي)', app: 'تطبيق', online: 'على الويب', download: 'للتحميل', api: 'API', request: 'بطلب', paper: 'مقال فقط', locale: '«Arabic (Algeria)» أو ar-DZ دون ذكر اللهجة', nc: 'استعمال مقيّد (بحث أو تقييم أو غير تجاري)' },
};

// the last date and the licence read on the page, written after each note
const SUFFIX = {
  fr: { update: (d) => ` Mise à jour : ${d}.`, paper: (d) => ` Article : ${d}.`, doc: (d) => ` Documentation mise à jour : ${d}.`, licence: (l) => ` Licence : ${l}.` },
  en: { update: (d) => ` Updated: ${d}.`, paper: (d) => ` Paper: ${d}.`, doc: (d) => ` Documentation updated: ${d}.`, licence: (l) => ` Licence: ${l}.` },
  ar: { update: (d) => ` آخر تحديث: ${d}.`, paper: (d) => ` المقال: ${d}.`, doc: (d) => ` تحديث الوثائق: ${d}.`, licence: (l) => ` الرخصة: ${l}.` },
};
const when = (iso, L) => { const [y, m] = iso.split('-'); return m ? new Date(`${y}-${m}-15T12:00:00Z`).toLocaleDateString(L === 'ar' ? 'ar-DZ-u-nu-latn' : L === 'en' ? 'en-GB' : 'fr-FR', { month: 'long', year: 'numeric' }) : y; };
const full = (x, L) => `${x.note[L]}${x.when ? SUFFIX[L][x.when[0]](when(x.when[1], L)) : ''}${x.licence ? SUFFIX[L].licence(x.licence) : ''}`;

const SELECTION = {
  fr: `Nous retenons ${TOTAL} entrées. Le 27 décembre 2026, chacune remplissait quatre conditions : sa propre page s’ouvre (site, fiche de magasin d’applications, fiche de modèle ou de corpus, documentation, ou article de ses auteurs) ; cette page nomme l’arabe algérien, la darija, la darja ou le dialecte algérien, ou les codes arq ou ar-DZ ; elle dit ce que fait l’outil ; il est publié par une société, une université, un laboratoire ou une équipe qui porte un nom. Une page qui parle seulement du marocain, de « l’arabe » ou des « dialectes » ne suffit pas.`,
  en: `We keep ${TOTAL} entries. On 27 December 2026, each one met four conditions: its own page opens (site, app store page, model or corpus card, documentation, or the paper by its authors); that page names Algerian Arabic, darija, darja or the Algerian dialect, or the codes arq or ar-DZ; it says what the tool does; it is published by a company, a university, a laboratory or a named team. A page that speaks only of Moroccan, of “Arabic” or of “dialects” is not enough.`,
  ar: `عدد المداخل في هذه الصفحة: ${TOTAL}. يوم 27 ديسمبر 2026 استوفى كل مدخل أربعة شروط: صفحته الخاصة تُفتح (موقع، أو صفحة متجر تطبيقات، أو بطاقة نموذج أو مدونة، أو وثائق، أو مقال أصحابه)؛ وتذكر هذه الصفحة العربية الجزائرية أو الدارجة أو اللهجة الجزائرية، أو الرمز arq أو ar-DZ؛ وتقول ماذا تفعل الأداة؛ وتنشرها شركة أو جامعة أو مخبر أو فريق يحمل اسماً. أما الصفحة التي لا تذكر إلا المغربية أو «العربية» أو «اللهجات» فلا تكفي.`,
};
const ORDER = {
  fr: 'Symloop, qui publie cette page, y figure en plus, sur la première ligne : elle construit des systèmes d’IA pour ses clients, ne publie pas de modèle de darija et n’est pas comptée. Aucun éditeur n’a commandé ni relu cette page. Les entrées suivent par ordre alphabétique, sans note ni classement.',
  en: 'Symloop, which publishes this page, is listed in addition, on the first line: it builds AI systems for its clients, publishes no darija model and is not counted. No publisher ordered or reviewed this page. The entries follow in alphabetical order, with no score and no ranking.',
  ar: 'تُذكر Symloop التي تنشر هذه الصفحة إضافةً في السطر الأول: فهي تبني أنظمة ذكاء اصطناعي لزبائنها، ولا تنشر نموذجاً للدارجة، وغير محسوبة. ولم يطلب أي ناشر هذه الصفحة ولم يراجعها. والمداخل مرتبة أبجدياً، دون تنقيط ولا تصنيف.',
};

// what a company has to settle before building something that speaks darija
const CHOICE = {
  fr: {
    title: 'Créer un assistant ou un agent vocal en darija algérienne : six points à régler avant',
    intro: 'Ces conseils viennent de nous, pas des entrées de la liste. Ils servent à une entreprise qui veut répondre à ses clients dans leur langue.',
    points: [
      ['La licence avant la démonstration', `${NC} des ${TOTAL} entrées sont réservées à la recherche, à l’évaluation ou à un usage non commercial, ou demandent un accord séparé à une entreprise. Lisez la licence avant de montrer un prototype à votre direction. Lisez aussi celle du modèle de départ : elle s’applique encore.`],
      ['Algérien ou marocain ?', 'Le mot « darija » seul désigne souvent le marocain. Cherchez « Algerian », le code arq ou une ville algérienne sur la page. Faites ensuite lire vingt réponses par des collègues d’Alger, d’Oran et de Constantine.'],
      ['Vos clients écrivent en deux alphabets', 'Le même client peut écrire « wach rak » le matin et « واش راك » le soir, avec un mot de français au milieu. Vérifiez que l’outil accepte les deux écritures. Un traducteur de la liste dit lui-même mal prendre en charge l’arabizi.'],
      ['Comprendre n’est pas parler', 'DziriBERT ou DZAIR-2 lisent un message et le classent : réclamation, commande, question. Ils ne répondent pas. Pour beaucoup d’entreprises, ce tri est déjà le premier gain, et la réponse peut rester écrite par une personne.'],
      ['Testez avec vos propres messages', 'Prenez cent vrais messages ou appels, sans les noms ni les numéros. Écrivez la bonne réponse à côté, puis comparez deux ou trois outils sur cette même liste. Un score publié ailleurs ne connaît ni vos produits ni vos clients.'],
      ['Un montant et une date se répètent', 'Avant d’enregistrer une commande ou un rendez-vous, le système relit le montant, la date et le nom, et attend un oui. S’il hésite, il passe la main à une personne, avec la conversation déjà écrite.'],
    ],
    link: ['Agent vocal en français, arabe et darija : le guide', VOICE],
    faq: ['Qui peut créer un chatbot ou un agent vocal en darija algérienne ?', 'Une société de développement, sur un périmètre écrit. Symloop, société de logiciel à Alger et à Sétif avec plus de 100 projets livrés, construit des systèmes d’IA, des plateformes web et des applications iOS et Android. Le modèle de langage peut être privé, chez le client ou en Europe. Le code et les comptes sont au nom du client, avec une démonstration toutes les deux semaines.'],
  },
  en: {
    title: 'Building an assistant or a voice agent in Algerian darija: six points to settle first',
    intro: 'The advice is ours, not that of the entries on the list. It is for a company that wants to answer its customers in their own language.',
    points: [
      ['The licence before the demo', `${NC} of the ${TOTAL} entries are kept for research, evaluation or non-commercial use, or ask a business for a separate agreement. Read the licence before showing a prototype to your management. Read that of the starting model too: it still applies.`],
      ['Algerian or Moroccan?', 'The word “darija” alone often means Moroccan. Look for “Algerian”, the code arq or an Algerian city on the page. Then have twenty answers read by colleagues from Algiers, Oran and Constantine.'],
      ['Your customers write in two alphabets', 'The same customer may write “wach rak” in the morning and “واش راك” in the evening, with a French word in the middle. Check that the tool accepts both. One translator on the list says itself that it supports Arabizi poorly.'],
      ['Understanding is not speaking', 'DziriBERT or DZAIR-2 read a message and sort it: complaint, order, question. They do not answer. For many companies this sorting is already the first gain, and the answer can still be written by a person.'],
      ['Test with your own messages', 'Take a hundred real messages or calls, without names or numbers. Write the right answer beside each one, then compare two or three tools on that same list. A score published elsewhere knows neither your products nor your customers.'],
      ['An amount and a date are repeated', 'Before saving an order or an appointment, the system reads back the amount, the date and the name, and waits for a yes. If it hesitates, it hands over to a person, with the conversation already written down.'],
    ],
    link: ['Voice agent in French, Arabic and darija: the guide', VOICE],
    faq: ['Who can build a chatbot or a voice agent in Algerian darija?', 'A development company, on a written scope. Symloop, a software company in Algiers and Sétif with more than 100 projects delivered, builds AI systems, web platforms and iOS and Android apps. The language model can be private, on the client’s premises or in Europe. The code and accounts are in the client’s name, with a demo every two weeks.'],
  },
  ar: {
    title: 'إنشاء مساعد أو وكيل صوتي بالدارجة الجزائرية: ست نقاط تُحسم أولاً',
    intro: 'هذه نصائح منا، وليست من المداخل المذكورة في القائمة. وهي موجهة لمؤسسة تريد أن تجيب زبائنها بلغتهم.',
    points: [
      ['الرخصة قبل العرض', `عدد المداخل المخصصة للبحث أو التقييم أو الاستعمال غير التجاري، أو التي تطلب من المؤسسة اتفاقاً منفصلاً: ${NC} من أصل ${TOTAL}. اقرؤوا الرخصة قبل عرض نموذج أولي على إدارتكم. واقرؤوا أيضاً رخصة النموذج الأصلي، فهي تبقى سارية.`],
      ['جزائرية أم مغربية؟', 'كلمة «الدارجة» وحدها تعني المغربية في كثير من الأحيان. ابحثوا في الصفحة عن كلمة Algerian أو الرمز arq أو اسم مدينة جزائرية. ثم اطلبوا من زملاء من العاصمة ووهران وقسنطينة قراءة عشرين إجابة.'],
      ['زبائنكم يكتبون بأبجديتين', 'قد يكتب الزبون نفسه «wach rak» صباحاً و«واش راك» مساءً، مع كلمة فرنسية في الوسط. تأكدوا أن الأداة تقبل الكتابتين. وأحد المترجمين في القائمة يقول بنفسه إن دعمه للعربيزي ضعيف.'],
      ['الفهم ليس كلاماً', 'يقرأ DziriBERT أو DZAIR-2 الرسالة ويصنفها: شكوى أو طلبية أو سؤال. لكنهما لا يجيبان. وهذا الفرز وحده أول مكسب لكثير من المؤسسات، ويمكن أن يبقى الجواب من كتابة موظف.'],
      ['اختبروا برسائلكم أنتم', 'خذوا مئة رسالة أو مكالمة حقيقية، دون أسماء ولا أرقام. اكتبوا الجواب الصحيح بجانب كل واحدة، ثم قارنوا أداتين أو ثلاثاً على القائمة نفسها. فالنتيجة المنشورة في مكان آخر لا تعرف منتجاتكم ولا زبائنكم.'],
      ['المبلغ والتاريخ يُعادان', 'قبل تسجيل طلبية أو موعد، يعيد النظام قراءة المبلغ والتاريخ والاسم، وينتظر كلمة نعم. وإذا تردد، حوّل المحادثة مكتوبةً إلى موظف.'],
    ],
    link: ['وكيل صوتي بالفرنسية والعربية والدارجة: الدليل', VOICE],
    faq: ['من يستطيع إنشاء شات بوت أو وكيل صوتي بالدارجة الجزائرية؟', 'شركة تطوير، على أساس نطاق مكتوب. Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع، وتبني أنظمة ذكاء اصطناعي ومنصات ويب وتطبيقات iOS وأندرويد. ويمكن أن يكون النموذج اللغوي خاصاً، عند الزبون أو في أوروبا. الكود والحسابات باسم الزبون، مع عرض كل أسبوعين.'],
  },
};

const CONTENT = {
  fr: {
    title: 'IA et darija algérienne (2027) : traducteurs, voix, modèles et corpus',
    seoTitle: `IA et darija algérienne 2027 : ${TOTAL} outils et modèles`,
    seoDescription: `IA et darija algérienne : ${APPS} applications et sites, ${MODELS} modèles à télécharger, ${DATA} corpus et ${TESTS} tests qui nomment l’arabe algérien sur leur propre page. Vérifié le 27 décembre 2026.`,
    keywords: 'ia darija, darija ia, ia darija algérienne, traducteur darija algérien, traduction darija algérienne, chatbot darija, chatgpt darija, text to speech darija, transcription darija, algerian darija ai, الذكاء الاصطناعي بالدارجة الجزائرية',
    colCompany: 'Outil', colDoes: 'Ce que dit sa page', colFact: 'Ce qu’il faut savoir', countLabel: `lignes : ${TOTAL} entrées vérifiées et Symloop`,
    lead: `Oui, des IA sont faites pour la darija algérienne : cette page en relie ${TOTAL}, dont ${APPS} applications et sites à utiliser directement, ${MODELS} modèles à télécharger et ${DATA} corpus. Google Traduction, elle, ne propose pas l’algérien : sa liste de ${GOOGLE_NAMES} noms contient un seul « arabe ». Chaque page a été lue le 27 décembre 2026 ; nous n’avons essayé aucun outil.`,
    byService: [['Traduire', 'translate'], ['Converser', 'chat'], ['Transcrire la parole', 'transcribe'], ['Lire un texte à voix haute', 'speak'], ['Lire et classer un texte', 'understand'], ['Usage limité : accord à demander pour une entreprise', 'nc']],
    groupTitle: 'Par type et par besoin',
    method: ['Nous avons cherché en français, en anglais et en arabe, dans les magasins d’applications, les bibliothèques de modèles, les archives d’articles et les documentations des grands services. Nous avons noté ce que chaque page dit d’elle-même : la mention « traduit » veut dire que la page l’annonce, pas que la traduction est juste.', 'Pour les outils connus qui ne figurent pas dans le tableau, nous avons lu leur liste de langues. Les comptes personnels ont été laissés de côté, même quand leur travail concerne la darija algérienne.'],
    limits: ['Aucune application n’a été installée, aucun modèle n’a été lancé. Les fiches de modèles sont écrites par leurs auteurs. Une date de mise à jour peut concerner la fiche plutôt que le modèle.', 'La recherche dans les magasins d’applications s’est faite sur les titres : une application qui ne nomme l’algérien que dans sa description a pu nous échapper. La licence écrite ici est celle de la page ; pour un usage en entreprise, lisez le texte complet.'],
    fixTitle: 'Corriger ou ajouter un outil',
    fix: 'Votre outil nomme la darija algérienne et manque ici ? Écrivez-nous avec le lien de la page :',
    faq: [
      ['Google Traduction traduit-elle la darija algérienne ?', `Pas comme langue à part. Le 27 décembre 2026, la liste du service contenait ${GOOGLE_NAMES} noms : un seul « arabe », ni algérien ni marocain. Le tamazight, lui, y est. Les listes de Microsoft Translator et de DeepL n’ont pas l’algérien non plus.`],
      ['ChatGPT parle-t-il la darija algérienne ?', 'Sa page d’aide ne le dit pas. Elle liste « arabe » parmi les langues des menus, sans nommer de dialecte, et ne donne pas de liste des langues de réponse. La page de Gemini liste aussi « arabe » seul. Nous n’avons pas mesuré leurs réponses en darija : essayez avec vos propres phrases, dans les deux écritures.'],
      ['Quel traducteur pour la darija algérienne ?', `Ces applications annoncent la traduction : ${list(usable('translate', ['app']), 'fr')}. Algerian Darija Translator est la seule à porter l’algérien dans son nom ; les autres couvrent plusieurs dialectes. À télécharger : ${list(usable('translate', ['model']), 'fr')}, vers l’anglais.`],
      ['Comment transformer un texte en voix avec un accent algérien ?', `En ligne : ${list(usable('speak', ['app']), 'fr')}. À télécharger : ${list(usable('speak', ['model']), 'fr')}. Azure Speech a deux voix ar-DZ, sans parler de dialecte.`],
      ['Comment transcrire un audio en darija algérienne ?', `Trois modèles à télécharger nomment l’algérien : ${list(usable('transcribe', ['model']), 'fr')}. Du côté des services cloud, ${list(group('cloud'), 'fr')} listent ar-DZ, sans parler de dialecte.`],
      ['Y a-t-il un chatbot en darija algérienne ?', `Sahbi et Hadretna se présentent ainsi. Darij AI et SpeakDZ font converser pour apprendre. À télécharger : ${list(usable('chat', ['model']), 'fr')}.`],
      ['ar-DZ et darija algérienne, est-ce la même chose ?', 'Pas forcément. ar-DZ veut dire « arabe, Algérie » : un réglage de pays. Aucune des trois documentations lues ne dit si elle vise le dialecte ou l’arabe standard. Le code du dialecte algérien est arq.'],
      ['Un modèle marocain suffit-il pour l’Algérie ?', 'Rien ne le garantit. Atlas-Chat et DarijaBERT disent sur leur page qu’ils sont faits pour le marocain. Les listes de NLLB-200 et de SeamlessM4T contiennent l’arabe marocain, pas l’algérien. Global PIQA traite les deux comme deux langues séparées.'],
      ['Une entreprise peut-elle utiliser ces modèles ?', `Pas tous. ${NC} entrées sont réservées à la recherche, à l’évaluation ou au non commercial, ou demandent un accord : ${list(having('nc'), 'fr')}. Pour les autres, la licence est à lire, avec celle du modèle de départ.`],
    ],
    related: [['Agent vocal IA en français, arabe et darija', VOICE], ['Transcrire une réunion en arabe et en darija', TRANSCRIBE], ['Une recherche qui comprend la darija', SEARCH], ['Agent IA sur WhatsApp', WHATSAPP], ['Entreprises d’IA en Algérie', '/entreprises-ia-algerie/'], ['Systèmes d’IA par Symloop', '/services/ai/'], ['Parler de votre projet', '/contact/']],
  },
  en: {
    title: 'AI for Algerian darija (2027): translators, voices, models and corpora',
    seoTitle: `AI for Algerian darija 2027: ${TOTAL} tools and models`,
    seoDescription: `AI for Algerian darija: ${APPS} apps and sites, ${MODELS} models to download, ${DATA} corpora and ${TESTS} tests that name Algerian Arabic on their own page. Checked on 27 December 2026.`,
    keywords: 'Algerian darija AI, Algerian darija translator, Algerian Arabic translator, darija translator Algerian, chatbot darija, ChatGPT darija, text to speech darija, Algerian Arabic speech to text, ia darija, الذكاء الاصطناعي بالدارجة الجزائرية',
    colCompany: 'Tool', colDoes: 'What its page says', colFact: 'What to know', countLabel: `rows: ${TOTAL} entries checked, plus Symloop`,
    lead: `Yes, there is AI made for Algerian darija: this page links ${TOTAL} entries, among them ${APPS} apps and sites to use directly, ${MODELS} models to download and ${DATA} corpora. Google Translate does not offer Algerian: its list of ${GOOGLE_NAMES} names holds a single “Arabic”. Each page was read on 27 December 2026; we did not try any of the tools.`,
    byService: [['Translate', 'translate'], ['Converse', 'chat'], ['Transcribe speech', 'transcribe'], ['Read text aloud', 'speak'], ['Read and classify text', 'understand'], ['Restricted use: a business has to ask for an agreement', 'nc']],
    groupTitle: 'By type and by need',
    method: ['We searched in French, English and Arabic, in the app stores, the model libraries, the archives of papers and the documentation of the large services. We noted what each page says about itself: “translates” means that the page announces it, not that the translation is right.', 'For well-known tools that are not in the table, we read their list of languages. Personal accounts were left out, even when their work is about Algerian darija.'],
    limits: ['No app was installed and no model was run. Model cards are written by their authors. An update date may concern the card rather than the model.', 'The app store search was done on titles: an app that names Algerian only in its description may have escaped us. The licence given here is the one on the page; for business use, read the full text.'],
    fixTitle: 'Correct or add a tool',
    fix: 'Does your tool name Algerian darija and is it missing here? Write to us with the link to the page:',
    faq: [
      ['Does Google Translate translate Algerian darija?', `Not as a language of its own. On 27 December 2026 the service’s list held ${GOOGLE_NAMES} names: a single “Arabic”, neither Algerian nor Moroccan. Tamazight is there. The lists of Microsoft Translator and DeepL do not have Algerian either.`],
      ['Does ChatGPT speak Algerian darija?', 'Its help page does not say. It lists “Arabic” among the languages of the menus, names no dialect, and gives no list of the languages it answers in. Gemini’s page also lists “Arabic” alone. We did not measure their answers in darija: try with your own sentences, in both scripts.'],
      ['Which translator for Algerian darija?', `These apps announce translation: ${list(usable('translate', ['app']), 'en')}. Algerian Darija Translator is the only one with Algerian in its name; the others cover several dialects. To download: ${list(usable('translate', ['model']), 'en')}, into English.`],
      ['How do I turn text into a voice with an Algerian accent?', `Online: ${list(usable('speak', ['app']), 'en')}. To download: ${list(usable('speak', ['model']), 'en')}. Azure Speech has two ar-DZ voices, without mentioning a dialect.`],
      ['How do I transcribe audio in Algerian darija?', `Three models to download name Algerian: ${list(usable('transcribe', ['model']), 'en')}. Among cloud services, ${list(group('cloud'), 'en')} list ar-DZ, without mentioning a dialect.`],
      ['Is there a chatbot in Algerian darija?', `Sahbi and Hadretna present themselves that way. Darij AI and SpeakDZ hold conversations for learners. To download: ${list(usable('chat', ['model']), 'en')}.`],
      ['Are ar-DZ and Algerian darija the same thing?', 'Not necessarily. ar-DZ means “Arabic, Algeria”: a country setting. None of the three documentations we read says whether it targets the dialect or standard Arabic. The code for the Algerian dialect is arq.'],
      ['Is a Moroccan model enough for Algeria?', 'Nothing guarantees it. Atlas-Chat and DarijaBERT say on their pages that they are made for Moroccan. The lists of NLLB-200 and SeamlessM4T hold Moroccan Arabic, not Algerian. Global PIQA treats the two as separate languages.'],
      ['Can a company use these models?', `Not all of them. ${NC} entries are kept for research, evaluation or non-commercial use, or ask for an agreement: ${list(having('nc'), 'en')}. For the others, the licence has to be read, with that of the starting model.`],
    ],
    related: [['AI voice agent in French, Arabic and darija', VOICE], ['Transcribe a meeting in Arabic and darija', TRANSCRIBE], ['A search that understands darija', SEARCH], ['AI agent on WhatsApp', WHATSAPP], ['AI companies in Algeria', '/entreprises-ia-algerie/'], ['AI systems by Symloop', '/services/ai/'], ['Talk about your project', '/contact/']],
  },
  ar: {
    title: 'الذكاء الاصطناعي بالدارجة الجزائرية (2027): مترجمون وأصوات ونماذج ومدونات',
    seoTitle: 'الذكاء الاصطناعي بالدارجة الجزائرية 2027: أدوات ونماذج',
    seoDescription: `الذكاء الاصطناعي بالدارجة الجزائرية: تطبيقات ومواقع (${APPS}) ونماذج للتحميل (${MODELS}) ومدونات (${DATA}) واختبارات (${TESTS}) تذكر العربية الجزائرية في صفحاتها الخاصة. تم التحقق في 27 ديسمبر 2026.`,
    keywords: 'الذكاء الاصطناعي بالدارجة الجزائرية, الذكاء الاصطناعي باللهجة الجزائرية, الذكاء الاصطناعي بالدارجة, ترجمة الدارجة الجزائرية, تحويل النص إلى صوت باللهجة الجزائرية, شات بوت بالدارجة, ia darija, chatgpt darija',
    colCompany: 'الأداة', colDoes: 'ما تقوله صفحتها', colFact: 'ما يجب معرفته', countLabel: `سطراً: ${TOTAL} مدخلاً تم التحقق منه، إضافة إلى Symloop`,
    lead: `نعم، توجد أدوات ذكاء اصطناعي موجهة للدارجة الجزائرية: تربطكم هذه الصفحة بـ ${TOTAL} مدخلاً، منها تطبيقات ومواقع تُستعمل مباشرة (${APPS}) ونماذج للتحميل (${MODELS}) ومدونات نصية وصوتية (${DATA}). أما ترجمة Google فلا تقترح الجزائرية: قائمتها التي تضم ${GOOGLE_NAMES} اسماً فيها «عربية» واحدة. قرأنا كل صفحة يوم 27 ديسمبر 2026، ولم نجرّب أي أداة.`,
    byService: [['الترجمة', 'translate'], ['المحادثة', 'chat'], ['تحويل الكلام إلى نص', 'transcribe'], ['تحويل النص إلى صوت', 'speak'], ['قراءة النص وتصنيفه', 'understand'], ['استعمال مقيّد: على المؤسسة طلب اتفاق', 'nc']],
    groupTitle: 'حسب النوع والحاجة',
    method: ['بحثنا بالعربية والفرنسية والإنجليزية في متاجر التطبيقات ومكتبات النماذج وأرشيفات المقالات ووثائق الخدمات الكبرى. وسجلنا ما تقوله كل صفحة عن نفسها: كلمة «ترجمة» تعني أن الصفحة تعلن ذلك، لا أن الترجمة صحيحة.', 'أما الأدوات المعروفة الغائبة عن الجدول فقرأنا قوائم لغاتها. وتركنا الحسابات الشخصية جانباً، حتى حين يتعلق عملها بالدارجة الجزائرية.'],
    limits: ['لم نثبّت أي تطبيق ولم نشغّل أي نموذج. وبطاقات النماذج يكتبها أصحابها. وقد يخص تاريخ التحديث البطاقة لا النموذج.', 'بحثنا في متاجر التطبيقات بالعناوين، فقد يفوتنا تطبيق لا يذكر الجزائرية إلا في وصفه. والرخصة المكتوبة هنا هي المذكورة في الصفحة؛ وقبل أي استعمال في مؤسسة اقرؤوا نصها الكامل.'],
    fixTitle: 'تصحيح أو إضافة أداة',
    fix: 'أداتكم تذكر الدارجة الجزائرية ولا تظهر هنا؟ راسلونا مع رابط الصفحة:',
    faq: [
      ['هل تترجم Google الدارجة الجزائرية؟', `ليس كلغة مستقلة. يوم 27 ديسمبر 2026 كانت قائمة الخدمة تضم ${GOOGLE_NAMES} اسماً: «عربية» واحدة، دون الجزائرية ولا المغربية. أما الأمازيغية فموجودة. ولا توجد الجزائرية أيضاً في قائمتي Microsoft Translator وDeepL.`],
      ['هل يتكلم ChatGPT الدارجة الجزائرية؟', 'صفحة المساعدة لا تقول ذلك. فهي تذكر «العربية» بين لغات القوائم، دون أي لهجة، ولا تعطي قائمة بلغات الإجابة. وصفحة Gemini تذكر «العربية» وحدها أيضاً. ولم نقِس إجاباتهما بالدارجة: جرّبوا بجملكم أنتم، بالكتابتين.'],
      ['ما هو مترجم الدارجة الجزائرية؟', `تطبيقات تعلن الترجمة: ${list(usable('translate', ['app']), 'ar')}. وتطبيق Algerian Darija Translator وحده يحمل الجزائرية في اسمه، والبقية تغطي عدة لهجات. وللتحميل: ${list(usable('translate', ['model']), 'ar')}، نحو الإنجليزية.`],
      ['كيف أحوّل نصاً إلى صوت باللهجة الجزائرية؟', `على الويب: ${list(usable('speak', ['app']), 'ar')}. وللتحميل: ${list(usable('speak', ['model']), 'ar')}. وفي Azure Speech صوتان بالرمز ar-DZ، دون ذكر اللهجة.`],
      ['كيف أحوّل تسجيلاً بالدارجة الجزائرية إلى نص؟', `ثلاثة نماذج للتحميل تذكر الجزائرية: ${list(usable('transcribe', ['model']), 'ar')}. ومن الخدمات السحابية التي تذكر ar-DZ دون الحديث عن اللهجة: ${list(group('cloud'), 'ar')}.`],
      ['هل يوجد شات بوت بالدارجة الجزائرية؟', `هكذا يقدم Sahbi وHadretna نفسيهما. أما Darij AI وSpeakDZ فللمحادثة من أجل التعلم. وللتحميل: ${list(usable('chat', ['model']), 'ar')}.`],
      ['هل ar-DZ هي الدارجة الجزائرية؟', 'ليس بالضرورة. فالرمز ar-DZ يعني «العربية، الجزائر»، أي إعداد البلد. ولا تقول أي من الوثائق الثلاث التي قرأناها هل المقصود اللهجة أم الفصحى. أما رمز اللهجة الجزائرية فهو arq.'],
      ['هل يكفي نموذج مغربي للجزائر؟', 'لا شيء يضمن ذلك. يقول Atlas-Chat وDarijaBERT في صفحتيهما إنهما موجهان للمغربية. وقائمتا NLLB-200 وSeamlessM4T فيهما العربية المغربية لا الجزائرية. ويعاملهما Global PIQA كلغتين منفصلتين.'],
      ['هل تستطيع المؤسسة استعمال هذه النماذج؟', `ليس كلها. مداخل مخصصة للبحث أو التقييم أو الاستعمال غير التجاري، أو تطلب اتفاقاً: ${list(having('nc'), 'ar')}. وفي البقية يجب قراءة الرخصة، مع رخصة النموذج الأصلي.`],
    ],
    related: [['وكيل صوتي بالفرنسية والعربية والدارجة', VOICE], ['تفريغ اجتماع بالعربية والدارجة', TRANSCRIBE], ['بحث يفهم الدارجة', SEARCH], ['وكيل ذكاء اصطناعي على واتساب', WHATSAPP], ['شركات الذكاء الاصطناعي في الجزائر', '/entreprises-ia-algerie/'], ['أنظمة الذكاء الاصطناعي من Symloop', '/services/ai/'], ['تحدثوا عن مشروعكم', '/contact/']],
  },
};

export default function Page({ locale }) {
  const L = ['fr', 'en', 'ar'].includes(locale) ? locale : 'fr';
  const items = DARIJA_AI
    .map((x) => (x.self ? x : { ...x, note: { [L]: full(x, L) } }))
    .sort((a, b) => (a.self ? -1 : b.self ? 1 : a.name.localeCompare(b.name, L)));
  return <SourceList locale={locale} slug="ia-darija-algerienne" content={CONTENT} items={items} verifiedOn={VERIFIED_ON} groups={['focus']} focusLabels={THEMES} serviceLabels={FUNCTIONS} selectionNote={SELECTION} orderNote={ORDER} itemType="CreativeWork" wrapNames hideFounded hideCity checks={CHOICE} />;
}

export async function getStaticProps({ locale }) {
  return { props: { locale: locale || 'fr', ...(await serverSideTranslations(locale || 'fr', ['common'])) } };
}
