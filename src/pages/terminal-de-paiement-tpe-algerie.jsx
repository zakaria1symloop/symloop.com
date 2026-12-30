// /terminal-de-paiement-tpe-algerie/ — source page: who supplies a card payment terminal (TPE) in Algeria (FR / EN / AR).
// Data: src/data/sources/algeria-payment-terminals.js. No prices, no commissions, no delays, no legal advice, no ranking.
// Every count covers the checked organisations only; Symloop is listed in addition and supplies no terminal.
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SourceList from '../components/source/SourceList';
import { CERTIFICATES, PAYMENT_TERMINALS, TARIFF_ONLY, VERIFIED_ON } from '../data/sources/algeria-payment-terminals';

const CAISSE = '/blog/caisse-commerce-algerie-2027-paiement-qr-code-carte-tpe-rapprochement/';
const ONLINE = '/blog/integrer-paiement-en-ligne-cib-edahabia-application-algerie-2027-page-de-paiement-confirmation-webhook-etats-de-commande-rapprochement-remboursement/';
const BORNE = '/blog/borne-de-commande-restaurant-algerie-2027-menu-qr-code-commande-a-emporter-file-d-attente-paiement-especes-ecran-cuisine-numero-d-appel/';

const CHECKED = PAYMENT_TERMINALS.filter((x) => !x.self);
const TOTAL = CHECKED.length;
const nameOf = (x, L) => (typeof x.name === 'string' ? x.name : x.name[L]);
const BANKS = CHECKED.filter((x) => x.focus === 'bank');
const INTERBANK = CHECKED.filter((x) => x.focus === 'interbank');
const SUPPLIERS = CHECKED.filter((x) => x.focus === 'supplier');
const having = (k, rows = CHECKED) => rows.filter((x) => x.services.includes(k));
const join = (n, L) => { if (n.length < 2) return n[0]; return L === 'ar' ? `${n.slice(0, -1).join('، ')} و${n[n.length - 1]}` : `${n.slice(0, -1).join(', ')} ${L === 'fr' ? 'et' : 'and'} ${n[n.length - 1]}`; };
const list = (rows, L) => join(rows.map((x) => nameOf(x, L)).sort((a, b) => a.localeCompare(b, L)), L);

const THEMES = {
  fr: { builder: 'Construit des logiciels (ne fournit pas de TPE)', bank: 'Banques', post: 'Poste', interbank: 'Organismes interbancaires', supplier: 'Fournisseurs et opérateurs' },
  en: { builder: 'Builds software (supplies no terminal)', bank: 'Banks', post: 'Post office', interbank: 'Interbank bodies', supplier: 'Suppliers and operators' },
  ar: { builder: 'تبني برمجيات (ولا توفّر أجهزة)', bank: 'بنوك', post: 'البريد', interbank: 'هيئات ما بين البنوك', supplier: 'مورّدون ومتعاملون' },
};
const LABELS = {
  fr: { build: 'construit des logiciels', branch: 'demande en agence', form: 'formulaire en ligne', office: 'signature au bureau de poste', docs: 'pièces listées', cib: 'CIB', edahabia: 'Edahabia', visa: 'Visa et Mastercard', mobile: 'terminal mobile ou GPRS', android: 'terminal Android', phone: 'téléphone comme terminal', link: 'QR code ou lien', install: 'installation', training: 'formation', maintenance: 'entretien', till: 'liaison avec la caisse', own: 'pour son réseau de distribution' },
  en: { build: 'builds software', branch: 'request at a branch', form: 'online form', office: 'signature at a post office', docs: 'documents listed', cib: 'CIB', edahabia: 'Edahabia', visa: 'Visa and Mastercard', mobile: 'mobile or GPRS terminal', android: 'Android terminal', phone: 'phone as terminal', link: 'QR code or link', install: 'installation', training: 'training', maintenance: 'maintenance', till: 'link with the till', own: 'for its own distribution network' },
  ar: { build: 'تبني برمجيات', branch: 'الطلب في الوكالة', form: 'استمارة عبر الإنترنت', office: 'التوقيع في مكتب البريد', docs: 'قائمة الوثائق مذكورة', cib: 'CIB', edahabia: 'الذهبية', visa: 'Visa وMastercard', mobile: 'جهاز محمول أو GPRS', android: 'جهاز أندرويد', phone: 'الهاتف كجهاز دفع', link: 'رمز QR أو رابط', install: 'التركيب', training: 'التكوين', maintenance: 'الصيانة', till: 'الربط بالصندوق', own: 'لشبكة توزيعه' },
};

const SELECTION = {
  fr: `Nous retenons ${TOTAL} organismes. Le 28 décembre 2026, chacun remplissait trois conditions : une page de son propre site s’ouvre ; elle nomme le TPE, ou un téléphone qui en tient lieu ; elle dit ce que l’organisme fait pour un commerçant ou une entreprise en Algérie : fournir, installer, entretenir, certifier ou recevoir la demande.`,
  en: `We keep ${TOTAL} organisations. On 28 December 2026, each one met three conditions: a page of its own site opens; it names the payment terminal, or a phone used as one; it says what the organisation does for a shop or a company in Algeria: supply, install, maintain, certify or receive the request.`,
  ar: `عدد الهيئات في هذه الصفحة: ${TOTAL}. يوم 28 ديسمبر 2026 استوفت كل واحدة ثلاثة شروط: صفحة من موقعها تُفتح؛ وتذكر جهاز الدفع الإلكتروني TPE أو هاتفاً يقوم مقامه؛ وتقول ما تفعله الهيئة لتاجر أو مؤسسة في الجزائر: التوفير أو التركيب أو الصيانة أو المصادقة أو استقبال الطلب.`,
};
const ORDER = {
  fr: 'Symloop, qui publie cette page, y figure en plus, sur la première ligne : elle construit des logiciels, ne fournit pas de TPE et n’est pas comptée. Aucun organisme n’a commandé ni relu cette page. Les autres suivent par ordre alphabétique, sans note ni classement.',
  en: 'Symloop, which publishes this page, is listed in addition, on the first line: it builds software, supplies no terminal and is not counted. No organisation ordered or reviewed this page. The others follow in alphabetical order, with no score and no ranking.',
  ar: 'تُذكر Symloop التي تنشر هذه الصفحة إضافةً في السطر الأول: فهي تبني البرمجيات، ولا توفّر أجهزة دفع، وغير محسوبة. ولم تطلب أي هيئة هذه الصفحة ولم تراجعها. والبقية مرتبة أبجدياً، دون تنقيط ولا تصنيف.',
};

// our own advice to a merchant, before signing
const CHOICE = {
  fr: {
    title: 'Avant de signer : sept points à regarder',
    intro: 'Ces conseils viennent de nous, pas des organismes de la liste.',
    points: [
      ['Commencez par votre banque', 'Les conditions lues demandent presque toujours un compte dans la banque qui fournit le terminal. Avant d’en ouvrir un ailleurs, posez la question là où se trouve déjà votre compte professionnel.'],
      ['Où encaissez-vous ?', 'Au comptoir, un terminal fixe suffit. En salle, chez le client ou en livraison, il en faut un mobile. Essayez-le à l’endroit exact où le client paie, un jour de monde.'],
      ['Faites écrire les cartes acceptées', 'CIB, Edahabia, cartes étrangères : demandez que chaque carte soit nommée dans votre contrat ou dans un message de la banque.'],
      ['Demandez le certificat du modèle', `Le GIE Monétique publie la liste des terminaux certifiés. Le 28 décembre 2026, elle montrait ${CERTIFICATES.total} certificats, dont ${CERTIFICATES.expired} marqués « Expiré ». Notez le modèle proposé, cherchez-le, et posez la question si la date est passée.`],
      ['Le réseau coupe à 18 h', 'Qui appelez-vous, à quel numéro, et que fait la caisse en attendant ? Écrivez la réponse sur une carte, à côté du terminal.'],
      ['Chaque soir, trois totaux', 'Le total du terminal, celui de la caisse et, plus tard, celui du relevé bancaire. S’ils ne se retrouvent pas, cherchez le jour même.'],
      ['Ne tapez pas deux fois le montant', 'Un montant retapé à la main finit par être faux. Demandez au fournisseur si le terminal peut recevoir le montant de votre logiciel, et s’il donne la documentation pour le faire.'],
    ],
    link: ['Caisse, carte et QR code : retrouver chaque paiement le soir', CAISSE],
    faq: ['Qui peut relier un TPE à mon logiciel de caisse ?', 'Il faut deux accords : celui du fournisseur du terminal, qui ouvre une liaison et sa documentation, et celui de la société qui tient votre logiciel. Symloop, société de logiciel à Alger et à Sétif avec plus de 100 projets livrés, construit des logiciels sur mesure et peut écrire le côté caisse si cette liaison existe. Elle ne fournit pas le terminal. Le périmètre est écrit avant de commencer, et le code est au nom du client.'],
  },
  en: {
    title: 'Before you sign: seven points to look at',
    intro: 'The advice is ours, not that of the organisations on the list.',
    points: [
      ['Start with your own bank', 'The conditions we read almost always ask for an account at the bank that supplies the terminal. Before opening one elsewhere, ask where your professional account already is.'],
      ['Where do you take payment?', 'At the counter, a fixed terminal is enough. At the table, at the customer’s home or on delivery, you need a mobile one. Try it at the exact spot where customers pay, on a busy day.'],
      ['Have the accepted cards written down', 'CIB, Edahabia, foreign cards: ask for each card to be named in your contract or in a message from the bank.'],
      ['Ask for the model’s certificate', `GIE Monétique publishes the list of certified terminals. On 28 December 2026 it showed ${CERTIFICATES.total} certificates, ${CERTIFICATES.expired} of them marked “Expiré” (expired). Write down the model you are offered, look it up, and ask if the date has passed.`],
      ['The network drops at 6 pm', 'Whom do you call, on which number, and what does the till do meanwhile? Write the answer on a card next to the terminal.'],
      ['Three totals, every evening', 'The terminal’s total, the till’s total and, later, the bank statement’s. If they do not match, look into it the same day.'],
      ['Do not type the amount twice', 'An amount retyped by hand ends up wrong. Ask the supplier whether the terminal can receive the amount from your software, and whether they provide the documentation to do so.'],
    ],
    link: ['Till, card and QR code: finding every payment in the evening', CAISSE],
    faq: ['Who can connect a payment terminal to my till software?', 'Two agreements are needed: from the supplier of the terminal, who opens a link and its documentation, and from the company that looks after your software. Symloop, a software company in Algiers and Sétif with more than 100 projects delivered, builds custom software and can write the till side if that link exists. It does not supply the terminal. The scope is written before starting, and the code is in the client’s name.'],
  },
  ar: {
    title: 'قبل التوقيع: سبع نقاط تستحق النظر',
    intro: 'هذه نصائح منا، وليست من الهيئات المذكورة في القائمة.',
    points: [
      ['ابدؤوا ببنككم', 'الشروط التي قرأناها تطلب في معظمها حساباً في البنك الذي يوفّر الجهاز. قبل فتح حساب في مكان آخر، اسألوا حيث يوجد حسابكم المهني الآن.'],
      ['أين تحصّلون المال؟', 'عند الصندوق يكفي جهاز ثابت. أما في القاعة أو عند الزبون أو أثناء التوصيل فيلزم جهاز محمول. جرّبوه في المكان الذي يدفع فيه الزبون بالضبط، وفي يوم مزدحم.'],
      ['اطلبوا كتابة البطاقات المقبولة', 'CIB والذهبية والبطاقات الأجنبية: اطلبوا أن تُسمّى كل بطاقة في العقد أو في رسالة من البنك.'],
      ['اطلبوا شهادة الطراز', `ينشر GIE Monétique قائمة الأجهزة المصادق عليها. يوم 28 ديسمبر 2026 كان عدد الشهادات فيها ${CERTIFICATES.total}، منها ${CERTIFICATES.expired} تحمل عبارة «Expiré» (منتهية). سجّلوا الطراز المقترح وابحثوا عنه، واسألوا إن كان تاريخه قد مضى.`],
      ['انقطعت الشبكة على السادسة مساءً', 'بمن تتصلون، وعلى أي رقم، وماذا يفعل الصندوق في الانتظار؟ اكتبوا الجواب على بطاقة بجانب الجهاز.'],
      ['ثلاثة مجاميع كل مساء', 'مجموع الجهاز، ومجموع الصندوق، ثم لاحقاً مجموع كشف الحساب البنكي. وإن لم تتطابق فابحثوا عن السبب في اليوم نفسه.'],
      ['لا تكتبوا المبلغ مرتين', 'المبلغ الذي يُعاد إدخاله باليد ينتهي بخطأ. اسألوا المورّد هل يستطيع الجهاز استقبال المبلغ من برنامجكم، وهل يقدّم الوثائق اللازمة لذلك.'],
    ],
    link: ['الصندوق والبطاقة ورمز QR: كيف تجدون كل دفعة في المساء', CAISSE],
    faq: ['من يستطيع ربط جهاز الدفع ببرنامج الصندوق؟', 'يلزم اتفاقان: مع مورّد الجهاز الذي يفتح الربط ويقدّم وثائقه، ومع الشركة التي تتولى برنامجكم. Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع، وتبني برمجيات حسب الطلب، وتستطيع كتابة جانب الصندوق إذا وُجد هذا الربط. وهي لا توفّر الجهاز. ويُكتب النطاق قبل البدء، والكود باسم الزبون.'],
  },
};

const CONTENT = {
  fr: {
    title: 'TPE en Algérie (2027) : où demander un terminal de paiement électronique',
    seoTitle: `TPE Algérie 2027 : ${TOTAL} organismes, demande, pièces, cartes`,
    seoDescription: `TPE en Algérie : ${BANKS.length} banques, Algérie Poste et des fournisseurs. Où faire la demande, pièces à fournir, cartes CIB et Edahabia. Vérifié en décembre 2026.`,
    keywords: 'tpe algérie, demande tpe algérie, terminal de paiement électronique algérie, tpe algérie poste, tpe bna, tpe cpa, tpe bdl, demande tpe djezzy, tpe cib, tpe edahabia, tpe algérie prix, paiement par carte algérie, جهاز الدفع الالكتروني الجزائر',
    colCompany: 'Organisme', colDoes: 'Demande, cartes et service', colFact: 'Lu sur sa page', countLabel: `lignes : ${TOTAL} organismes vérifiés et Symloop`,
    lead: `Pour obtenir un TPE en Algérie, un commerçant s’adresse d’abord à la banque où il a son compte professionnel : il dépose une demande, puis signe un contrat. Cette page relie ${BANKS.length} banques qui présentent un TPE, le compte professionnel d’Algérie Poste, ${INTERBANK.length} organismes interbancaires et ${SUPPLIERS.length} fournisseurs ou opérateurs. Chaque page a été lue le 28 décembre 2026 ; nous n’avons déposé aucune demande.`,
    byService: [['Demande en agence', 'branch'], ['Formulaire en ligne', 'form'], ['Pièces listées sur la page', 'docs'], ['Carte CIB nommée', 'cib'], ['Carte Edahabia nommée', 'edahabia'], ['Terminal mobile ou GPRS', 'mobile'], ['Formation annoncée', 'training'], ['Entretien annoncé', 'maintenance']],
    groupTitle: 'Par type d’organisme et par service',
    method: ['Le lien de chaque nom mène à la page lue. Une carte n’est marquée que si la page la nomme : une banque sans la mention « Edahabia » peut très bien l’accepter.', `${TARIFF_ONLY.length} autres banques, ${join(TARIFF_ONLY, 'fr')}, ne citent le TPE que dans leur document de conditions : nous ne leur donnons pas de ligne, mais la question peut se poser en agence.`],
    limits: ['Cette liste n’est pas complète. Le site de la BADR ne s’ouvrait pas le jour de la lecture : son absence ne prouve rien. D’autres sociétés agréées pour installer ou entretenir des TPE figurent sur les listes du GIE Monétique, sans page lisible.', 'Nous ne donnons ni prix, ni commission, ni délai, et nous ne résumons aucune règle : demandez à votre banque et à votre comptable. Nous n’avons essayé aucun terminal.'],
    fixTitle: 'Corriger ou ajouter un organisme',
    fix: 'Vous fournissez des TPE en Algérie et vous manquez ici, ou une condition a changé ? Écrivez-nous avec le lien de la page :',
    faq: [
      ['Comment obtenir un TPE en Algérie ?', `Demandez-le à votre banque. ${list(having('branch', BANKS), 'fr')} indiquent une demande en agence. Il faut un compte professionnel ou commercial, puis un contrat signé avec la banque. SATIM le dit aussi : le contrat se fait entre le commerçant et sa banque.`],
      ['Quels documents faut-il pour un TPE ?', 'Le CPA liste une pièce d’identité, le registre de commerce, le NIF et le NIS. Al Salam Bank ajoute notamment les statuts et le contrat de location du local. Al Baraka donne la liste des pièces pour ouvrir le compte. Votre banque peut en demander d’autres : appelez avant de vous déplacer.'],
      ['Peut-on faire une demande de TPE en ligne ?', `Oui, en partie. ${list(having('form', BANKS), 'fr')} ont un formulaire de demande sur leur site. Algérie Poste inscrit en ligne au compte professionnel, puis fait signer au bureau de poste. Bitakati, le site du GIE Monétique, affiche aussi un formulaire où l’on choisit sa banque ; nous ne savons pas s’il est encore traité.`],
      ['Un TPE accepte-t-il à la fois la CIB et l’Edahabia ?', `Le site Bitakati du GIE Monétique répond oui dans les deux sens : l’Edahabia sur les terminaux des banques, la CIB sur ceux d’Algérie Poste. Cette page n’est pas datée. Parmi les banques, ${list(having('edahabia', BANKS), 'fr')} nomment les deux cartes sur leur page. Faites-le confirmer par écrit.`],
      ['Comment avoir un TPE d’Algérie Poste ?', 'Algérie Poste présente un compte professionnel, CCP Business, qui comprend le paiement par TPE, le paiement en ligne et le QR code. Il s’adresse aux personnes qui ont un NIF et une activité professionnelle déclarée. L’inscription commence en ligne et la convention se signe au bureau de poste.'],
      ['Où faire une demande de TPE Djezzy ?', 'Le communiqué de Djezzy du 24 décembre 2026 parle d’une adhésion en ligne avec la BNA pour les points de vente de son propre réseau de distribution. Si vous en faites partie, demandez à votre contact Djezzy. Sinon, adressez-vous à votre banque.'],
      ['Combien coûte un TPE en Algérie ?', 'Nous ne publions pas de prix : ils changent et chaque banque a son document de conditions. Demandez-les par écrit, un par un : mise en service, location ou abonnement, carte SIM, commission sur chaque paiement, papier, intervention en cas de panne, et ce qui se passe si vous rendez l’appareil.'],
      ['Peut-on encaisser une carte avec un téléphone ?', 'SlickPay présente une application qui fait d’un téléphone Android certifié un terminal sans contact. MyTPE encaisse par QR code ou par lien, sans appareil. Dans les deux cas, demandez le certificat de la solution et les cartes acceptées.'],
      ['Que faire si le TPE tombe en panne ?', `Regardez le contrat : il doit dire qui intervient. ${list(having('maintenance'), 'fr')} annoncent l’entretien sur leur page, et la BDL une assistance. La BNA conseille de contacter la SATIM au numéro indiqué dans le guide du terminal. Bitakati recommande de n’utiliser que le papier fourni par la banque ou son prestataire.`],
    ],
    related: [['Caisse de commerce : carte, QR code et rapprochement', CAISSE], ['Intégrer le paiement en ligne CIB et Edahabia', ONLINE], ['Borne de commande pour restaurant', BORNE], ['Solutions de paiement en ligne', '/solutions-paiement-en-ligne-algerie/'], ['Logiciels de gestion de magasin', '/logiciels-gestion-magasin-algerie/'], ['Logiciels de restaurant', '/logiciels-restaurant-algerie/'], ['Applications bancaires', '/applications-bancaires-algerie/'], ['Logiciels sur mesure par Symloop', '/services/software-engineering/'], ['Parler de votre projet', '/contact/']],
  },
  en: {
    title: 'Payment terminals in Algeria (2027): where to ask for a card terminal (TPE)',
    seoTitle: `Payment terminal in Algeria 2027: ${TOTAL} organisations, how to apply`,
    seoDescription: `Payment terminals (TPE) in Algeria: ${BANKS.length} banks, Algérie Poste and suppliers. Where to apply, documents, CIB and Edahabia cards. Checked in December 2026.`,
    keywords: 'payment terminal algeria, card terminal algeria, pos terminal algeria, tpe algeria, accept card payments algeria, cib card terminal, edahabia terminal, algerie poste payment terminal, tpe algérie, demande tpe algérie, جهاز الدفع الالكتروني الجزائر',
    colCompany: 'Organisation', colDoes: 'Request, cards and service', colFact: 'Read on its page', countLabel: `rows: ${TOTAL} organisations checked, plus Symloop`,
    lead: `To get a payment terminal in Algeria (called TPE there), a merchant first goes to the bank that holds their professional account: they make a request, then sign a contract. This page links ${BANKS.length} banks that present a terminal, the professional account of Algérie Poste, ${INTERBANK.length} interbank bodies and ${SUPPLIERS.length} suppliers or operators. Each page was read on 28 December 2026; we did not submit any request.`,
    byService: [['Request at a branch', 'branch'], ['Online form', 'form'], ['Documents listed on the page', 'docs'], ['CIB card named', 'cib'], ['Edahabia card named', 'edahabia'], ['Mobile or GPRS terminal', 'mobile'], ['Training announced', 'training'], ['Maintenance announced', 'maintenance']],
    groupTitle: 'By type of organisation and by service',
    method: ['The link on each name leads to the page we read. A card is marked only if the page names it: a bank without the mention “Edahabia” may well accept it.', `${TARIFF_ONLY.length} other banks, ${join(TARIFF_ONLY, 'en')}, name the terminal only in their conditions document: we give them no row, but the question can be asked at a branch.`],
    limits: ['This list is not complete. The site of BADR did not open on the day we read: its absence proves nothing. Other companies approved to install or maintain terminals are on GIE Monétique’s lists, without a readable page.', 'We give no prices, no commissions and no delays, and we sum up no rule: ask your bank and your accountant. We did not try any terminal.'],
    fixTitle: 'Correct or add an organisation',
    fix: 'Do you supply payment terminals in Algeria and are you missing here, or has a condition changed? Write to us with the link to the page:',
    faq: [
      ['How do I get a payment terminal in Algeria?', `Ask your bank. ${list(having('branch', BANKS), 'en')} mention a request at a branch. You need a professional or business account, then a contract signed with the bank. SATIM says so too: the contract is between the merchant and their bank.`],
      ['Which documents are needed for a terminal?', 'CPA lists an identity document, the trade register, the NIF and the NIS. Al Salam Bank adds, among others, the articles of association and the lease of the premises. Al Baraka gives the list of documents for opening the account. Your bank may ask for others: call before you go.'],
      ['Can I apply for a terminal online?', `Yes, in part. ${list(having('form', BANKS), 'en')} have a request form on their site. Algérie Poste registers you online for the professional account, then has you sign at a post office. Bitakati, GIE Monétique’s site, also shows a form where you choose your bank; we do not know whether it is still handled.`],
      ['Does one terminal accept both CIB and Edahabia?', `GIE Monétique’s Bitakati site answers yes in both directions: Edahabia on the banks’ terminals, CIB on those of Algérie Poste. That page has no date. Among the banks, ${list(having('edahabia', BANKS), 'en')} name both cards on their page. Have it confirmed in writing.`],
      ['How do I get a terminal from Algérie Poste?', 'Algérie Poste presents a professional account, CCP Business, which includes payment by terminal, online payment and QR code. It is meant for people with a NIF and a declared professional activity. Registration starts online and the agreement is signed at a post office.'],
      ['Where do I apply for a Djezzy terminal?', 'Djezzy’s press release of 24 December 2026 speaks of online enrolment with BNA for the sales points of its own distribution network. If you are one of them, ask your Djezzy contact. Otherwise, go to your bank.'],
      ['How much does a payment terminal cost in Algeria?', 'We publish no prices: they change, and each bank has its own conditions document. Ask for them in writing, one by one: start-up, rental or subscription, SIM card, commission on each payment, paper, repair visits, and what happens if you give the device back.'],
      ['Can I take card payments with a phone?', 'SlickPay presents an app that turns a certified Android phone into a contactless terminal. MyTPE takes payments by QR code or link, without a device. In both cases, ask for the certificate of the solution and the cards accepted.'],
      ['What if the terminal breaks down?', `Look at the contract: it should say who comes. ${list(having('maintenance'), 'en')} announce maintenance on their page, and BDL assistance. BNA advises contacting SATIM at the number given in the terminal’s guide. Bitakati recommends using only the paper supplied by the bank or its contractor.`],
    ],
    related: [['Shop till: card, QR code and matching', CAISSE], ['Integrating CIB and Edahabia online payment', ONLINE], ['Ordering kiosk for a restaurant', BORNE], ['Online payment solutions', '/solutions-paiement-en-ligne-algerie/'], ['Shop management software', '/logiciels-gestion-magasin-algerie/'], ['Restaurant software', '/logiciels-restaurant-algerie/'], ['Banking apps', '/applications-bancaires-algerie/'], ['Custom software by Symloop', '/services/software-engineering/'], ['Talk about your project', '/contact/']],
  },
  ar: {
    title: 'جهاز الدفع الإلكتروني TPE في الجزائر (2027): أين تطلبه وما الوثائق المطلوبة',
    seoTitle: 'جهاز الدفع الإلكتروني TPE في الجزائر 2027: أين تطلبه',
    seoDescription: `جهاز الدفع الإلكتروني TPE في الجزائر: بنوك (${BANKS.length}) وبريد الجزائر ومورّدون. أين يُقدَّم الطلب، والوثائق، وبطاقتا CIB والذهبية. تم التحقق في ديسمبر 2026.`,
    keywords: 'جهاز الدفع الالكتروني الجزائر, جهاز الدفع الالكتروني tpe, جهاز الدفع الإلكتروني tpe بريد الجزائر, كيفية الحصول على جهاز الدفع الإلكتروني, جهاز الدفع الالكتروني للتجار, طريقة طلب جهاز الدفع الالكتروني, جهاز الدفع الإلكتروني bna, الدفع بالبطاقة الذهبية, tpe algérie, demande tpe algérie',
    colCompany: 'الهيئة', colDoes: 'الطلب والبطاقات والخدمة', colFact: 'ما قرأناه في صفحتها', countLabel: `سطراً: ${TOTAL} هيئة تم التحقق منها، إضافة إلى Symloop`,
    lead: `للحصول على جهاز الدفع الإلكتروني TPE في الجزائر يتوجه التاجر أولاً إلى البنك الذي فيه حسابه المهني: يقدّم طلباً ثم يوقّع عقداً. تجمع هذه الصفحة بنوكاً تعرض الجهاز (${BANKS.length})، والحساب المهني لبريد الجزائر، وهيئات ما بين البنوك (${INTERBANK.length})، ومورّدين ومتعاملين (${SUPPLIERS.length}). قرأنا كل صفحة يوم 28 ديسمبر 2026، ولم نقدّم أي طلب.`,
    byService: [['الطلب في الوكالة', 'branch'], ['استمارة عبر الإنترنت', 'form'], ['وثائق مذكورة في الصفحة', 'docs'], ['بطاقة CIB مذكورة', 'cib'], ['البطاقة الذهبية مذكورة', 'edahabia'], ['جهاز محمول أو GPRS', 'mobile'], ['تكوين معلن', 'training'], ['صيانة معلنة', 'maintenance']],
    groupTitle: 'حسب نوع الهيئة والخدمة',
    method: ['رابط كل اسم يقود إلى الصفحة المقروءة. ولا نذكر بطاقة إلا إذا سمّتها الصفحة: فقد يقبل بنك البطاقة الذهبية دون أن تذكرها صفحته.', `بنوك أخرى (${TARIFF_ONLY.length})، وهي ${join(TARIFF_ONLY, 'ar')}، لا تذكر الجهاز إلا في وثيقة شروطها: لم نخصص لها سطراً، لكن يمكن طرح السؤال في الوكالة.`],
    limits: ['هذه القائمة غير كاملة. لم يُفتح موقع بنك الفلاحة والتنمية الريفية BADR يوم القراءة، فغيابه لا يثبت شيئاً. وفي قوائم GIE Monétique شركات أخرى معتمدة لتركيب الأجهزة أو صيانتها، دون صفحة مقروءة.', 'لا نذكر الأسعار ولا العمولات ولا الآجال، ولا نلخّص أي قاعدة: اسألوا بنككم ومحاسبكم. ولم نجرّب أي جهاز.'],
    fixTitle: 'تصحيح أو إضافة هيئة',
    fix: 'توفّرون أجهزة الدفع في الجزائر ولا تظهرون هنا، أو تغيّر شرط ما؟ راسلونا مع رابط الصفحة:',
    faq: [
      ['كيف أحصل على جهاز الدفع الإلكتروني في الجزائر؟', `اطلبوه من بنككم. هذه البنوك تذكر الطلب في الوكالة: ${list(having('branch', BANKS), 'ar')}. يلزم حساب مهني أو تجاري، ثم عقد موقّع مع البنك. وتقول SATIM ذلك أيضاً: العقد بين التاجر وبنكه.`],
      ['ما الوثائق المطلوبة للحصول على جهاز TPE؟', 'يذكر CPA وثيقة هوية والسجل التجاري وNIF وNIS. ويضيف بنك السلام، من بين وثائق أخرى، القانون الأساسي وعقد إيجار المحل. ويعرض بنك البركة قائمة وثائق فتح الحساب. وقد يطلب بنككم غيرها: اتصلوا قبل التنقل.'],
      ['هل يمكن طلب الجهاز عبر الإنترنت؟', `نعم، جزئياً. لهذه البنوك استمارة طلب في موقعها: ${list(having('form', BANKS), 'ar')}. ويسجّل بريد الجزائر الحساب المهني عبر الإنترنت، ثم يتم التوقيع في مكتب البريد. ويعرض موقع Bitakati التابع لـGIE Monétique استمارة يُختار فيها البنك، ولا نعرف هل ما زالت الطلبات تُعالج فيه.`],
      ['هل يقبل جهاز واحد بطاقة CIB والبطاقة الذهبية؟', `يجيب موقع Bitakati التابع لـGIE Monétique بنعم في الاتجاهين: الذهبية على أجهزة البنوك، وCIB على أجهزة بريد الجزائر. وهذه الصفحة غير مؤرخة. ومن بين البنوك، تسمّي هذه البطاقتين معاً في صفحتها: ${list(having('edahabia', BANKS), 'ar')}. اطلبوا تأكيداً مكتوباً.`],
      ['كيف أحصل على جهاز الدفع من بريد الجزائر؟', 'يعرض بريد الجزائر حساباً مهنياً اسمه CCP Business يشمل الدفع بجهاز TPE والدفع عبر الإنترنت ورمز QR. وهو موجّه لمن لديه NIF ونشاط مهني مصرّح به. يبدأ التسجيل عبر الإنترنت وتُوقَّع الاتفاقية في مكتب البريد.'],
      ['أين أطلب جهاز TPE من جازي؟', 'يتحدث بيان جازي بتاريخ 24 ديسمبر 2026 عن انضمام عبر الإنترنت مع BNA لنقاط البيع في شبكة توزيعها. إن كنتم منها فاسألوا جهة اتصالكم لدى جازي. وإلا فتوجهوا إلى بنككم.'],
      ['كم يكلف جهاز الدفع الإلكتروني في الجزائر؟', 'لا ننشر الأسعار: فهي تتغير، ولكل بنك وثيقة شروط. اطلبوها مكتوبة، واحدة واحدة: التشغيل، والكراء أو الاشتراك، وشريحة SIM، والعمولة على كل دفعة، والورق، والتدخل عند العطل، وما يحدث إذا أعدتم الجهاز.'],
      ['هل يمكن تحصيل الدفع بالبطاقة عبر الهاتف؟', 'تعرض SlickPay تطبيقاً يحوّل هاتف أندرويد مصادقاً عليه إلى جهاز دفع دون تلامس. ويحصّل MyTPE برمز QR أو برابط، دون جهاز. وفي الحالتين اطلبوا شهادة الحل والبطاقات المقبولة.'],
      ['ماذا أفعل إذا تعطّل الجهاز؟', `انظروا في العقد: يجب أن يذكر من يتدخل. هذه الجهات تعلن الصيانة في صفحتها: ${list(having('maintenance'), 'ar')}، ويعلن BDL المساعدة. وينصح BNA بالاتصال بـSATIM على الرقم المذكور في دليل الجهاز. ويوصي Bitakati باستعمال الورق الذي يوفّره البنك أو المتعامل معه فقط.`],
    ],
    related: [['صندوق المحل: البطاقة ورمز QR والمطابقة', CAISSE], ['دمج الدفع الإلكتروني بـCIB والذهبية', ONLINE], ['جهاز الطلب الذاتي في المطعم', BORNE], ['حلول الدفع الإلكتروني', '/solutions-paiement-en-ligne-algerie/'], ['برامج تسيير المحلات', '/logiciels-gestion-magasin-algerie/'], ['برامج المطاعم', '/logiciels-restaurant-algerie/'], ['تطبيقات البنوك', '/applications-bancaires-algerie/'], ['برمجيات حسب الطلب من Symloop', '/services/software-engineering/'], ['تحدثوا عن مشروعكم', '/contact/']],
  },
};

export default function Page({ locale }) {
  const L = ['fr', 'en', 'ar'].includes(locale) ? locale : 'fr';
  const items = PAYMENT_TERMINALS
    .map((x) => ({ ...x, name: nameOf(x, L) }))
    .sort((a, b) => (a.self ? -1 : b.self ? 1 : a.name.localeCompare(b.name, L)));
  return <SourceList locale={locale} slug="terminal-de-paiement-tpe-algerie" content={CONTENT} items={items} verifiedOn={VERIFIED_ON} groups={['focus']} focusLabels={THEMES} serviceLabels={LABELS} selectionNote={SELECTION} orderNote={ORDER} wrapNames hideFounded hideCity checks={CHOICE} />;
}

export async function getStaticProps({ locale }) {
  return { props: { locale: locale || 'fr', ...(await serverSideTranslations(locale || 'fr', ['common'])) } };
}
