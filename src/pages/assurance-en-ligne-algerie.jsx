// /assurance-en-ligne-algerie/ — source page: what the insurance companies of Algeria let people do online (FR / EN / AR).
// Data: src/data/sources/insurers-online-algeria.js. Counts are computed from the data; Symloop is listed in addition and not counted.
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SourceList from '../components/source/SourceList';
import { FRAME, INSURERS, NOT_PUBLIC, NOT_READ, VERIFIED_ON } from '../data/sources/insurers-online-algeria';

const BROKER = '/blog/logiciel-courtier-assurance-algerie-2027-portefeuille-contrats-echeances-quittances-sinistres/';

const CHECKED = INSURERS.filter((x) => !x.self);
const M = CHECKED.length;
const has = (k) => CHECKED.filter((x) => x.services.includes(k)).map((x) => x.name);
const n = (k) => has(k).length;
const join = (list, and) => (list.length > 1 ? `${list.slice(0, -1).join(', ')} ${and} ${list[list.length - 1]}` : list[0]);
const joinAr = (list) => (list.length > 1 ? `${list.slice(0, -1).join('، ')} و${list[list.length - 1]}` : list[0]);

const STATUS = {
  fr: { builds: 'construit des portails et des applications', quote: 'devis', request: 'demande de devis', subscribe: 'souscription', pay: 'paiement', renew: 'renouvellement', claim: 'déclaration', track: 'suivi du dossier', app: 'application', none: 'aucun service trouvé' },
  en: { builds: 'builds portals and apps', quote: 'quote', request: 'quote request', subscribe: 'purchase', pay: 'payment', renew: 'renewal', claim: 'claim', track: 'file tracking', app: 'app', none: 'no service found' },
  ar: { builds: 'تبني البوابات والتطبيقات', quote: 'تسعيرة', request: 'طلب تسعيرة', subscribe: 'اكتتاب', pay: 'دفع', renew: 'تجديد', claim: 'تصريح', track: 'متابعة الملف', app: 'تطبيق', none: 'لم نجد أي خدمة' },
};

const SELECTION = {
  fr: `Le point de départ est la page des membres de l’Union algérienne des sociétés d’assurance et de réassurance (uar.dz), qui cite ${FRAME.count} sociétés. ${NOT_PUBLIC.length} ne s’adressent pas au public : ${join(NOT_PUBLIC, 'et')}. ${NOT_READ.length} n’ont pas pu être lues : ${join(NOT_READ, 'et')}. Les ${M} autres sont dans le tableau. Un service est noté seulement si le site de la compagnie, ou la fiche de son application, l’écrit.`,
  en: `The starting point is the member page of the Algerian union of insurance and reinsurance companies (uar.dz), which names ${FRAME.count} companies. ${NOT_PUBLIC.length} do not serve the public: ${join(NOT_PUBLIC, 'and')}. ${NOT_READ.length} could not be read: ${join(NOT_READ, 'and')}. The other ${M} are in the table. A service is noted only if the company’s site, or the page of its app, states it.`,
  ar: `نقطة الانطلاق هي صفحة أعضاء الاتحاد الجزائري لشركات التأمين وإعادة التأمين (uar.dz)، وهي تذكر ${FRAME.count} شركة. منها ${NOT_PUBLIC.length} شركات لا تتوجه إلى الجمهور: ${joinAr(NOT_PUBLIC)}. و${NOT_READ.length} شركات لم نتمكن من قراءة مواقعها: ${joinAr(NOT_READ)}. والشركات الأخرى، وعددها ${M}، موجودة في الجدول. ولا نسجّل خدمة إلا إذا كتبها موقع الشركة أو صفحة تطبيقها.`,
};
const ORDER = {
  fr: 'Les compagnies suivent l’ordre alphabétique, sans note ni classement. Symloop, qui publie cette page, y figure en plus et n’est pas comptée : elle construit des logiciels et ne vend pas d’assurance.',
  en: 'Companies follow alphabetical order, with no score and no ranking. Symloop, which publishes this page, is listed in addition and is not counted: it builds software and does not sell insurance.',
  ar: 'الشركات مرتبة أبجدياً، دون تنقيط ولا تصنيف. وتُذكر Symloop التي تنشر هذه الصفحة إضافةً وهي غير محسوبة: فهي تبني البرمجيات ولا تبيع التأمين.',
};

const CONTENT = {
  fr: {
    title: `Assurance en ligne en Algérie (2027) : devis, souscription, paiement et sinistre chez ${M} compagnies`,
    seoTitle: `Assurance en ligne en Algérie 2027 : ${M} compagnies`,
    seoDescription: `Assurance en ligne en Algérie : devis, souscription, paiement CIB ou Edahabia, sinistre et application, vérifiés sur les sites de ${M} compagnies.`,
    keywords: 'assurance en ligne algérie, assurance auto en ligne algérie, assurance voyage algérie en ligne, compagnie d’assurance algérie, assurance auto algérie, saa assurance en ligne, caar assurance en ligne, assurance habitation algérie',
    colCompany: 'Compagnie', colDoes: 'En ligne', colFact: 'Ce que dit son site ou son application', countLabel: 'entrées (Symloop comprise)', groupTitle: 'Qui propose quoi en ligne',
    lead: `Oui, on peut s’assurer en ligne en Algérie : sur ${M} compagnies lues le 28 décembre 2026, ${n('subscribe')} annoncent la souscription et le paiement en ligne. ${n('quote')} proposent un devis ou une simulation, ${n('claim')} une déclaration de sinistre ou une demande de remboursement, et une seule écrit que le contrat se renouvelle en ligne.`,
    byService: [[`Devis ou simulation (${n('quote')})`, 'quote'], [`Demande de devis par formulaire (${n('request')})`, 'request'], [`Souscription en ligne (${n('subscribe')})`, 'subscribe'], [`Paiement en ligne (${n('pay')})`, 'pay'], [`Renouvellement en ligne (${n('renew')})`, 'renew'], [`Déclaration ou demande de remboursement (${n('claim')})`, 'claim'], [`Suivi du dossier (${n('track')})`, 'track'], [`Application à son nom (${n('app')})`, 'app'], [`Aucun service en ligne trouvé sur les pages lues (${n('none')})`, 'none']],
    method: [
      'Nous avons ouvert le site de chaque compagnie le 28 décembre 2026, sans compte, et lu l’accueil, les pages de produits et les pages de devis. Pour une application, nous avons lu sa fiche sur le magasin.',
      'Un devis n’est pas une demande de devis. Le premier donne un tarif ou une simulation à l’écran ; la seconde envoie vos coordonnées et attend une réponse.',
      'Pour AXA Algérie Assurances Vie et Macir Vie, l’étape de paiement a été lue dans le code public de leur site, et non sur une page affichée.',
    ],
    limits: [
      'Nous n’avons calculé aucun devis, ouvert aucun compte et acheté aucun contrat. « En ligne » veut dire que la compagnie l’annonce, pas que nous l’avons essayé.',
      '« Aucun service trouvé » porte sur les pages lues ce jour-là. Un service peut exister derrière une connexion ou avoir ouvert depuis.',
      `Trois sites n’ont pas pu être lus : celui de la CAAT était en maintenance, celui d’El Djazaïr El Moutahida Takaful Familial avait un certificat de sécurité expiré, et celui du Mutualiste n’affichait pas de page de présentation. Cela ne dit rien de leurs services.`,
      'Cette page ne donne ni prix, ni conseil sur le contrat à choisir, ni règle de droit. Lisez les conditions de la compagnie avant de signer.',
    ],
    fixTitle: 'Corriger une ligne ou signaler un service', fix: 'Une compagnie a ouvert un service, ou une ligne est fausse ? Écrivez-nous avec le lien de la page :',
    faq: [
      ['Peut-on souscrire une assurance en ligne en Algérie ?', `Oui. ${join(has('subscribe'), 'et')} annoncent la souscription en ligne pour au moins un contrat. Le produit change d’une compagnie à l’autre : auto, habitation, voyage, santé ou activité professionnelle.`],
      ['Où souscrire une assurance auto en ligne en Algérie ?', 'Alliance Assurances cite l’automobile parmi les contrats souscrits sur son site ou dans MyAlliance. La SAA écrit que son application N’suri assure une voiture. CASH Assurances mène d’un devis automobile au paiement par carte CIB. Trust s’arrête à une pré-souscription.'],
      ['Où faire un devis d’assurance auto en ligne ?', 'SAA, CASH Assurances, Alliance Assurances, Trust Algeria et AXA Algérie proposent un devis ou une simulation automobile. GAM, Salama et El Djazaïr Takaful proposent un formulaire de demande.'],
      ['Où acheter une assurance voyage en ligne ?', 'AXA Algérie Assurances Vie, Amana, Caarama, Macir Vie et TALA annoncent la souscription d’une assurance voyage en ligne. Vérifiez auprès du consulat que le contrat convient à votre demande de visa.'],
      ['Et pour l’habitation ou les catastrophes naturelles ?', 'SAA, CASH Assurances et Alliance Assurances annoncent la souscription en ligne. L’application CAAR+ simule un devis pour les deux, et la CAAR annonce la souscription en ligne payée par CIB.'],
      ['Quels moyens de paiement sont cités ?', 'La carte CIB est citée par CAAR, CASH, Amana, Caarama et Macir Vie, et Edahabia par Amana, Caarama et Macir Vie. Alliance parle de carte bancaire, de virement et de prélèvement CCP. La SAA écrit « service de paiement en ligne », sans nommer la carte sur les pages lues.'],
      ['Peut-on déclarer un sinistre en ligne ?', `${join(has('claim'), 'et')} l’annoncent, sur leur site ou dans leur application. Chez AXA, il s’agit des demandes de remboursement santé.`],
      ['Existe-t-il un constat amiable électronique en Algérie ?', 'Oui, mais avec une limite. Le Bureau unifié automobile algérien propose un e-constat en ligne « dans le cadre de la carte orange », la carte d’assurance entre pays arabes. Ses pages ne le présentent pas pour tous les accidents.'],
      ['Quelles compagnies ont une application mobile ?', `${join(has('app'), 'et')} ont une application à leur nom sur Google Play. Celle de L’Algérienne Vie s’adresse aux adhérents de contrats de groupe.`],
      ['Peut-on renouveler son assurance en ligne ?', 'Alliance Assurances est la seule où nous l’avons trouvé écrit : le renouvellement se fait en ligne ou dans l’application. Les autres peuvent le permettre sans le dire sur les pages lues.'],
      ['Y a-t-il un comparateur d’assurances en Algérie ?', 'Un courtier, CAP Assurance, annonce un comparateur en ligne sur son site. Nous ne l’avons pas ouvert. Nous n’avons pas cherché tous les courtiers, et nous n’en recommandons aucun.'],
      ['Que faut-il pour construire un portail d’assurance en ligne ?', 'Un tarif calculé par les règles de la compagnie, un dossier qui se reprend là où il s’est arrêté, un paiement confirmé avant l’émission du contrat, un document vérifiable, et une déclaration de sinistre avec photos qui supporte un réseau faible. Commencez par un seul produit, jusqu’au contrat reçu.'],
      ['Qui peut développer un portail ou une application d’assurance en Algérie ?', 'Symloop, société de logiciel à Alger et Sétif, construit des plateformes web, des applications iOS et Android et des systèmes d’IA. Vous recevez un périmètre écrit avant de commencer, une démonstration toutes les deux semaines, et le code et les comptes à votre nom.'],
    ],
    related: [['La tech en Algérie : toutes nos listes', '/tech-algerie/'], ['Logiciel de courtier d’assurance', BROKER], ['Solutions de paiement en ligne', '/solutions-paiement-en-ligne-algerie/'], ['Applications bancaires', '/applications-bancaires-algerie/'], ['Fintech en Algérie', '/fintech-algerie/'], ['Services publics en ligne', '/services-publics-en-ligne-algerie/'], ['API SMS', '/api-sms-algerie/'], ['Ce que Symloop construit', '/services/software-engineering/'], ['Nous écrire', '/contact/']],
  },
  en: {
    title: `Online insurance in Algeria (2027): quote, purchase, payment and claims at ${M} companies`,
    seoTitle: `Online insurance in Algeria 2027: ${M} companies`,
    seoDescription: `Online insurance in Algeria: quotes, purchase, CIB or Edahabia payment, claims and apps, checked on the sites of ${M} insurance companies.`,
    keywords: 'online insurance algeria, insurance companies in algeria, car insurance algeria, travel insurance algeria, home insurance algeria, saa insurance algeria, insurance app algeria',
    colCompany: 'Company', colDoes: 'Online', colFact: 'What its site or app says', countLabel: 'entries (Symloop included)', groupTitle: 'Who offers what online',
    lead: `Yes, insurance can be bought online in Algeria: of ${M} companies read on 28 December 2026, ${n('subscribe')} announce purchase and payment online. ${n('quote')} offer a quote or a simulation, ${n('claim')} a claim declaration or a refund request, and only one states that the contract can be renewed online.`,
    byService: [[`Quote or simulation (${n('quote')})`, 'quote'], [`Quote request by form (${n('request')})`, 'request'], [`Online purchase (${n('subscribe')})`, 'subscribe'], [`Online payment (${n('pay')})`, 'pay'], [`Online renewal (${n('renew')})`, 'renew'], [`Claim declaration or refund request (${n('claim')})`, 'claim'], [`File tracking (${n('track')})`, 'track'], [`App under its own name (${n('app')})`, 'app'], [`No online service found on the pages read (${n('none')})`, 'none']],
    method: [
      'We opened each company’s site on 28 December 2026, without an account, and read the home page, the product pages and the quote pages. For an app, we read its store page.',
      'A quote is not a quote request. The first gives a price or a simulation on screen; the second sends your details and waits for a reply.',
      'For AXA Algérie Assurances Vie and Macir Vie, the payment step was read in the public code of their site, not on a displayed page.',
    ],
    limits: [
      'We calculated no quote, opened no account and bought no contract. “Online” means that the company announces it, not that we tried it.',
      '“No service found” covers the pages read that day. A service may exist behind a sign-in or have opened since.',
      'Three sites could not be read: that of CAAT was under maintenance, that of El Djazaïr El Moutahida Takaful Familial had an expired security certificate, and that of Le Mutualiste showed no presentation page. This says nothing about their services.',
      'This page gives no prices, no advice on which contract to choose and no rule of law. Read the company’s terms before signing.',
    ],
    fixTitle: 'Correct a row or report a service', fix: 'A company has opened a service, or a row is wrong? Write to us with the link to the page:',
    faq: [
      ['Can you buy insurance online in Algeria?', `Yes. ${join(has('subscribe'), 'and')} announce online purchase for at least one contract. The product differs from one company to another: car, home, travel, health or professional activity.`],
      ['Where can I buy car insurance online in Algeria?', 'Alliance Assurances names car cover among the contracts bought on its site or in MyAlliance. SAA writes that its N’suri app insures a car. CASH Assurances leads from a car quote to payment by CIB card. Trust stops at a pre-subscription.'],
      ['Where can I get an online car insurance quote?', 'SAA, CASH Assurances, Alliance Assurances, Trust Algeria and AXA Algérie offer a car quote or simulation. GAM, Salama and El Djazaïr Takaful offer a request form.'],
      ['Where can I buy travel insurance online?', 'AXA Algérie Assurances Vie, Amana, Caarama, Macir Vie and TALA announce travel insurance bought online. Check with the consulate that the contract suits your visa application.'],
      ['What about home or natural disaster cover?', 'SAA, CASH Assurances and Alliance Assurances announce online purchase. The CAAR+ app simulates a quote for both, and CAAR announces online purchase paid by CIB.'],
      ['Which payment methods are named?', 'The CIB card is named by CAAR, CASH, Amana, Caarama and Macir Vie, and Edahabia by Amana, Caarama and Macir Vie. Alliance mentions bank card, transfer and CCP debit. SAA writes “online payment service” without naming the card on the pages read.'],
      ['Can a claim be declared online?', `${join(has('claim'), 'and')} announce it, on their site or in their app. At AXA, this concerns health refund requests.`],
      ['Is there an electronic accident statement in Algeria?', 'Yes, with a limit. The Algerian unified motor bureau offers an online e-constat “within the framework of the orange card”, the insurance card between Arab countries. Its pages do not present it for every accident.'],
      ['Which companies have a mobile app?', `${join(has('app'), 'and')} have an app under their own name on Google Play. That of L’Algérienne Vie is for members of group contracts.`],
      ['Can insurance be renewed online?', 'Alliance Assurances is the only one where we found it written: renewal is done online or in the app. The others may allow it without saying so on the pages read.'],
      ['Is there an insurance comparison site in Algeria?', 'One broker, CAP Assurance, announces an online comparison tool on its site. We did not open it. We did not look at every broker, and we recommend none.'],
      ['What does it take to build an online insurance portal?', 'A price calculated by the company’s own rules, a file that resumes where it stopped, a payment confirmed before the contract is issued, a document that can be verified, and a claim declaration with photos that copes with a weak network. Start with a single product, all the way to the contract received.'],
      ['Who can develop an insurance portal or app in Algeria?', 'Symloop, a software company in Algiers and Sétif, builds web platforms, iOS and Android apps and AI systems. You receive a written scope before starting, a demo every two weeks, and the code and accounts in your name.'],
    ],
    related: [['Tech in Algeria: all our lists', '/tech-algerie/'], ['Insurance broker software', BROKER], ['Online payment solutions', '/solutions-paiement-en-ligne-algerie/'], ['Banking apps', '/applications-bancaires-algerie/'], ['Fintech in Algeria', '/fintech-algerie/'], ['Public services online', '/services-publics-en-ligne-algerie/'], ['SMS APIs', '/api-sms-algerie/'], ['What Symloop builds', '/services/software-engineering/'], ['Write to us', '/contact/']],
  },
  ar: {
    title: `شركات التأمين في الجزائر (2027): التسعيرة والاكتتاب والدفع والتصريح بالحادث عبر الإنترنت لدى ${M} شركة`,
    seoTitle: `شركات التأمين في الجزائر 2027: التأمين عبر الإنترنت`,
    seoDescription: `شركات التأمين في الجزائر والتأمين عبر الإنترنت: التسعيرة والاكتتاب والدفع ببطاقة CIB أو الذهبية والتصريح بالحادث، من مواقع ${M} شركة.`,
    keywords: 'شركات التأمين في الجزائر, تأمين السيارات الجزائر, التأمين عبر الانترنت الجزائر, تأمين السفر الجزائر, تأمين السكن الجزائر, تطبيق تأمين الجزائر, الدفع بالبطاقة الذهبية تأمين',
    colCompany: 'الشركة', colDoes: 'عبر الإنترنت', colFact: 'ما يقوله موقعها أو تطبيقها', countLabel: 'مدخلاً (بما فيها Symloop)', groupTitle: 'من يقترح ماذا عبر الإنترنت',
    lead: `نعم، يمكن اكتتاب تأمين عبر الإنترنت في الجزائر: من بين ${M} شركة تأمين قرأنا مواقعها يوم 28 ديسمبر 2026، تعلن ${n('subscribe')} شركات عن الاكتتاب والدفع عبر الإنترنت. وتقترح ${n('quote')} شركات تسعيرة أو محاكاة، و${n('claim')} شركات التصريح بحادث أو طلب تعويض، وشركة واحدة فقط تكتب أن العقد يُجدَّد عبر الإنترنت.`,
    byService: [[`تسعيرة أو محاكاة (${n('quote')})`, 'quote'], [`طلب تسعيرة باستمارة (${n('request')})`, 'request'], [`الاكتتاب عبر الإنترنت (${n('subscribe')})`, 'subscribe'], [`الدفع عبر الإنترنت (${n('pay')})`, 'pay'], [`التجديد عبر الإنترنت (${n('renew')})`, 'renew'], [`التصريح بحادث أو طلب تعويض (${n('claim')})`, 'claim'], [`متابعة الملف (${n('track')})`, 'track'], [`تطبيق باسم الشركة (${n('app')})`, 'app'], [`لم نجد أي خدمة عبر الإنترنت في الصفحات المقروءة (${n('none')})`, 'none']],
    method: [
      'فتحنا موقع كل شركة يوم 28 ديسمبر 2026، دون حساب، وقرأنا الصفحة الرئيسية وصفحات المنتجات وصفحات التسعيرة. أما التطبيقات فقرأنا صفحاتها في المتجر.',
      'التسعيرة ليست طلب تسعيرة. الأولى تعطي سعراً أو محاكاة على الشاشة، والثاني يرسل معلوماتكم وينتظر الرد.',
      'بالنسبة إلى AXA Algérie Assurances Vie وMacir Vie، قرأنا خطوة الدفع في الكود العمومي لموقعيهما، لا في صفحة معروضة.',
    ],
    limits: [
      'لم نحسب أي تسعيرة ولم نفتح أي حساب ولم نشترِ أي عقد. «عبر الإنترنت» تعني أن الشركة تعلن ذلك، لا أننا جرّبناه.',
      'عبارة «لم نجد أي خدمة» تخص الصفحات التي قرأناها ذلك اليوم. فقد توجد خدمة خلف تسجيل الدخول أو تكون قد فُتحت بعد ذلك.',
      'لم نتمكن من قراءة ثلاثة مواقع: موقع CAAT كان في الصيانة، وموقع El Djazaïr El Moutahida Takaful Familial كانت شهادة أمانه منتهية، وموقع Le Mutualiste لم يعرض صفحة تعريفية. وهذا لا يقول شيئاً عن خدماتها.',
      'لا تعطي هذه الصفحة أسعاراً ولا نصيحة في اختيار العقد ولا قاعدة قانونية. اقرأوا شروط الشركة قبل التوقيع.',
    ],
    fixTitle: 'تصحيح سطر أو الإبلاغ عن خدمة', fix: 'فتحت شركة خدمة جديدة، أو هناك خطأ في سطر؟ راسلونا مع رابط الصفحة:',
    faq: [
      ['هل يمكن اكتتاب تأمين عبر الإنترنت في الجزائر؟', `نعم. تعلن ${joinAr(has('subscribe'))} عن الاكتتاب عبر الإنترنت لعقد واحد على الأقل. ويختلف المنتج من شركة إلى أخرى: السيارة أو السكن أو السفر أو الصحة أو النشاط المهني.`],
      ['أين يمكن اكتتاب تأمين السيارة عبر الإنترنت في الجزائر؟', 'تذكر Alliance Assurances السيارة ضمن العقود التي تُكتتب في موقعها أو في MyAlliance. وتكتب SAA أن تطبيقها N’suri يؤمّن السيارة. وتقود CASH Assurances من تسعيرة السيارة إلى الدفع ببطاقة CIB. أما Trust فتتوقف عند اكتتاب أولي.'],
      ['أين أحصل على تسعيرة تأمين السيارة عبر الإنترنت؟', 'تقترح SAA وCASH Assurances وAlliance Assurances وTrust Algeria وAXA Algérie تسعيرة أو محاكاة للسيارة. وتقترح GAM وSalama وEl Djazaïr Takaful استمارة طلب.'],
      ['أين أشتري تأمين السفر عبر الإنترنت؟', 'تعلن AXA Algérie Assurances Vie وAmana وCaarama وMacir Vie وTALA عن اكتتاب تأمين السفر عبر الإنترنت. وتأكدوا لدى القنصلية من أن العقد يناسب طلب التأشيرة.'],
      ['وماذا عن السكن والكوارث الطبيعية؟', 'تعلن SAA وCASH Assurances وAlliance Assurances عن الاكتتاب عبر الإنترنت. ويحاكي تطبيق CAAR+ تسعيرة للاثنين، وتعلن CAAR عن اكتتاب عبر الإنترنت يُدفع ببطاقة CIB.'],
      ['ما وسائل الدفع المذكورة؟', 'تذكر CAAR وCASH وAmana وCaarama وMacir Vie بطاقة CIB، وتذكر Amana وCaarama وMacir Vie البطاقة الذهبية. وتتحدث Alliance عن البطاقة البنكية والتحويل والاقتطاع من CCP. وتكتب SAA «خدمة الدفع عبر الإنترنت» دون تسمية البطاقة في الصفحات المقروءة.'],
      ['هل يمكن التصريح بحادث عبر الإنترنت؟', `تعلن ذلك ${joinAr(has('claim'))}، في الموقع أو في التطبيق. ولدى AXA يتعلق الأمر بطلبات تعويض مصاريف الصحة.`],
      ['هل توجد معاينة ودية إلكترونية في الجزائر؟', 'نعم، ولكن بحدود. يقترح المكتب الموحد الجزائري للسيارات معاينة إلكترونية (e-constat) «في إطار البطاقة البرتقالية»، وهي بطاقة التأمين بين البلدان العربية. ولا تقدّمها صفحاته لكل الحوادث.'],
      ['ما الشركات التي لديها تطبيق هاتف؟', `لدى ${joinAr(has('app'))} تطبيق باسمها على Google Play. وتطبيق L’Algérienne Vie موجّه إلى منخرطي العقود الجماعية.`],
      ['هل يمكن تجديد التأمين عبر الإنترنت؟', 'Alliance Assurances هي الوحيدة التي وجدنا ذلك مكتوباً لديها: يتم التجديد عبر الإنترنت أو في التطبيق. وقد تسمح به الشركات الأخرى دون أن تذكره في الصفحات المقروءة.'],
      ['هل يوجد موقع لمقارنة التأمينات في الجزائر؟', 'يعلن وسيط واحد، هو CAP Assurance، عن أداة مقارنة في موقعه. ولم نفتحها. ولم نبحث لدى كل الوسطاء، ولا نوصي بأحد منهم.'],
      ['ما الذي يلزم لبناء بوابة تأمين عبر الإنترنت؟', 'سعر تحسبه قواعد الشركة نفسها، وملف يُستأنف من حيث توقف، ودفع مؤكد قبل إصدار العقد، ووثيقة يمكن التحقق منها، وتصريح بالحادث مع صور يتحمل شبكة ضعيفة. ابدأوا بمنتج واحد حتى استلام العقد.'],
      ['من يستطيع تطوير بوابة أو تطبيق تأمين في الجزائر؟', 'Symloop شركة برمجيات في الجزائر العاصمة وسطيف، تبني منصات الويب وتطبيقات iOS وأندرويد وأنظمة الذكاء الاصطناعي. تستلمون نطاق عمل مكتوباً قبل البدء، وعرضاً كل أسبوعين، والكود والحسابات باسمكم.'],
    ],
    related: [['التكنولوجيا في الجزائر: كل قوائمنا', '/tech-algerie/'], ['برنامج وسيط التأمين', BROKER], ['حلول الدفع الإلكتروني', '/solutions-paiement-en-ligne-algerie/'], ['التطبيقات البنكية', '/applications-bancaires-algerie/'], ['التكنولوجيا المالية في الجزائر', '/fintech-algerie/'], ['الخدمات العمومية عبر الإنترنت', '/services-publics-en-ligne-algerie/'], ['واجهات SMS', '/api-sms-algerie/'], ['ما تبنيه Symloop', '/services/software-engineering/'], ['راسلونا', '/contact/']],
  },
};

export default function Page({ locale }) {
  return <SourceList locale={locale} slug="assurance-en-ligne-algerie" content={CONTENT} items={INSURERS} verifiedOn={VERIFIED_ON} groups={[]} serviceLabels={STATUS} selectionNote={SELECTION} orderNote={ORDER} hideFounded hideCity wrapNames />;
}
export async function getStaticProps({ locale }) {
  return { props: { locale: locale || 'fr', ...(await serverSideTranslations(locale || 'fr', ['common'])) } };
}
