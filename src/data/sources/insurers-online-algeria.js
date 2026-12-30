// What the insurance companies of Algeria say can be done online, read on their own sites and app pages on 28 December 2026.
// Frame: the member page of the Union algérienne des sociétés d’assurance et de réassurance (25 companies).
// services: quote (quote or price simulation online), request (quote request form), subscribe, pay, renew, claim (declare a claim or
// ask for a refund), track (follow a file), app (application under the company’s name). `none`: nothing of the kind found on the pages read.
// No quote was run, no account opened, nothing bought. No prices here.
export const VERIFIED_ON = '2026-12-28';
export const FRAME = { url: 'https://uar.dz/?page_id=617', count: 25 };
export const NOT_READ = ['CAAT', 'El Djazaïr El Moutahida Takaful Familial', 'Le Mutualiste'];
export const NOT_PUBLIC = ['CAGEX', 'SGCI', 'CCR'];

export const INSURERS = [
  { name: 'Symloop', url: 'https://symloop.com/services/software-engineering/', self: true, focus: 'builder', services: ['builds'], note: {
    fr: 'Société de logiciel à Alger et Sétif, plus de 100 projets livrés. Elle ne vend pas d’assurance : elle construit le portail, l’application et l’espace client, avec un périmètre écrit avant de commencer et le code au nom du client.',
    en: 'Software company in Algiers and Sétif, more than 100 projects delivered. It does not sell insurance: it builds the portal, the app and the customer area, with a written scope before starting and the code in the client’s name.',
    ar: 'شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. لا تبيع التأمين: تبني البوابة والتطبيق وفضاء الزبون، بنطاق عمل مكتوب قبل البدء وكود باسم الزبون.' } },

  { name: 'Alliance Assurances', url: 'https://www.allianceassurances.com.dz/faq', focus: 'full', services: ['quote', 'subscribe', 'pay', 'renew', 'claim', 'track', 'app'], note: {
    fr: 'Auto, habitation, professionnelle et catastrophes naturelles se souscrivent sur le site ou dans l’application MyAlliance. Paiement par carte bancaire, virement ou prélèvement CCP. Le sinistre se déclare en ligne, avec les documents joints.',
    en: 'Car, home, professional and natural disaster cover can be bought on the site or in the MyAlliance app. Payment by bank card, transfer or CCP debit. Claims are declared online, with documents attached.',
    ar: 'تأمين السيارة والسكن والنشاط المهني والكوارث الطبيعية يُكتتب في الموقع أو في تطبيق MyAlliance. الدفع بالبطاقة البنكية أو التحويل أو الاقتطاع من الحساب البريدي CCP. ويُصرَّح بالحادث عبر الإنترنت مع إرفاق الوثائق.' } },
  { name: 'Amana Assurances', url: 'https://www.amana.dz/', focus: 'full', services: ['quote', 'subscribe', 'pay', 'claim', 'track', 'app'], note: {
    fr: 'Assurances de personnes. Le site annonce le devis et la souscription en ligne, le paiement par CIB ou Edahabia, ou à la livraison du contrat. Sinistre depuis l’espace client ; demandes de remboursement dans l’application My Amana.',
    en: 'Personal insurance. The site announces quotes and purchase online, payment by CIB or Edahabia, or when the contract is delivered. Claims from the customer area; refund requests in the My Amana app.',
    ar: 'تأمينات الأشخاص. يعلن الموقع عن التسعيرة والاكتتاب عبر الإنترنت، والدفع ببطاقة CIB أو الذهبية أو عند تسليم العقد. ويُصرَّح بالحادث من فضاء الزبون، وتُطلب التعويضات في تطبيق My Amana.' } },
  { name: 'AXA Algérie Assurances Dommage', url: 'https://www.axa.dz/particuliers/assurance-automobile/', focus: 'quote', services: ['quote'], note: {
    fr: 'Le site propose d’effectuer un devis en ligne pour l’auto et pour l’habitation. Souscription, paiement et déclaration en ligne non trouvés pour ces deux contrats.',
    en: 'The site offers an online quote for car and for home cover. Online purchase, payment and claims were not found for these two contracts.',
    ar: 'يقترح الموقع إعداد تسعيرة عبر الإنترنت للسيارة وللسكن. ولم نجد الاكتتاب ولا الدفع ولا التصريح عبر الإنترنت لهذين العقدين.' } },
  { name: 'AXA Algérie Assurances Vie', url: 'https://www.axa.dz/particuliers/assurance-voyage/', focus: 'full', services: ['subscribe', 'pay', 'claim', 'track', 'app'], note: {
    fr: 'L’assurance voyage se souscrit en ligne. L’application MyAXA DZ sert à déclarer et à suivre les demandes de remboursement santé ; elle est réservée aux personnes couvertes par un contrat santé AXA.',
    en: 'Travel insurance can be bought online. The MyAXA DZ app is for declaring and following health refund requests; it is reserved for people covered by an AXA health contract.',
    ar: 'يُكتتب تأمين السفر عبر الإنترنت. ويُستعمل تطبيق MyAXA DZ للتصريح بطلبات تعويض مصاريف الصحة ومتابعتها، وهو مخصص للمشمولين بعقد صحة لدى AXA.' } },
  { name: 'CAAR', url: 'https://www.caar.dz/', focus: 'full', services: ['quote', 'subscribe', 'pay', 'claim', 'track', 'app'], note: {
    fr: 'Souscription en ligne payée par carte CIB. L’application CAAR+ simule un devis pour l’habitation, les catastrophes naturelles et la multirisque professionnelle, puis sert à déclarer un sinistre et à le suivre.',
    en: 'Online purchase paid by CIB card. The CAAR+ app simulates a quote for home, natural disaster and professional cover, then serves to declare a claim and follow it.',
    ar: 'اكتتاب عبر الإنترنت يُدفع ببطاقة CIB. ويحاكي تطبيق CAAR+ تسعيرة للسكن والكوارث الطبيعية والأخطار المهنية المتعددة، ثم يُستعمل للتصريح بالحادث ومتابعته.' } },
  { name: 'Caarama Assurance', url: 'https://moussafer.caarama.dz/', focus: 'full', services: ['quote', 'subscribe', 'pay'], note: {
    fr: 'Portail de souscription ouvert surtout à l’assurance voyage, après inscription : devis, contrat, paiement par CIB ou Edahabia. La santé y est annoncée pour plus tard. Le site principal renvoie à ce portail.',
    en: 'Purchase portal open mainly to travel insurance, after registration: quote, contract, payment by CIB or Edahabia. Health cover is announced for later. The main site leads to this portal.',
    ar: 'بوابة اكتتاب مفتوحة أساساً لتأمين السفر بعد التسجيل: تسعيرة وعقد ودفع ببطاقة CIB أو الذهبية. وتأمين الصحة معلن عنه لوقت لاحق. ويحيل الموقع الرئيسي إلى هذه البوابة.' } },
  { name: 'Cardif El Djazaïr', url: 'https://cardifeldjazair.dz/assurance-voyage/', focus: 'none', services: ['none'], note: {
    fr: 'Assurances de personnes. La page voyage parle de règlement par carte bancaire et de contrat reçu par voie électronique, mais invite à se rendre dans une agence CNEP Banque.',
    en: 'Personal insurance. The travel page mentions payment by bank card and a contract received electronically, but invites the reader to go to a CNEP Banque branch.',
    ar: 'تأمينات الأشخاص. تتحدث صفحة السفر عن الدفع بالبطاقة البنكية واستلام العقد إلكترونياً، لكنها تدعو إلى التوجه إلى وكالة CNEP Banque.' } },
  { name: 'CASH Assurances', url: 'https://cash-assurances.dz/devis-automobile', focus: 'full', services: ['quote', 'subscribe', 'pay'], note: {
    fr: 'Trois devis en ligne : automobile, habitation, catastrophes naturelles. La page mène du devis au paiement par carte CIB. Pour un sinistre, la déclaration en ligne n’a pas été trouvée.',
    en: 'Three online quotes: car, home, natural disasters. The page leads from the quote to payment by CIB card. Online claim declaration was not found.',
    ar: 'ثلاث تسعيرات عبر الإنترنت: السيارة والسكن والكوارث الطبيعية. وتقود الصفحة من التسعيرة إلى الدفع ببطاقة CIB. ولم نجد التصريح بالحادث عبر الإنترنت.' } },
  { name: 'CIAR', url: 'https://www.laciar.com/', focus: 'none', services: ['none'], note: {
    fr: 'Site de présentation : produits, prévention, carte des agences. Le formulaire de contact accepte une réclamation sur un sinistre.',
    en: 'Presentation site: products, prevention, agency map. The contact form accepts a complaint about a claim.',
    ar: 'موقع تعريفي: المنتجات والوقاية وخريطة الوكالات. وتقبل استمارة الاتصال شكوى بشأن حادث.' } },
  { name: 'CNMA', url: 'https://www.cnma.dz/', focus: 'none', services: ['none'], note: {
    fr: 'Mutualité agricole : productions animales et végétales, véhicules, incendie, transports. Le site présente les produits, les actualités et le réseau.',
    en: 'Agricultural mutual: livestock and crops, vehicles, fire, transport. The site presents the products, the news and the network.',
    ar: 'تعاضدية فلاحية: الإنتاج الحيواني والنباتي والمركبات والحريق والنقل. يعرض الموقع المنتجات والأخبار والشبكة.' } },
  { name: 'El Djazaïr Takaful', url: 'https://eldjazair-takaful.dz/devis', focus: 'request', services: ['request'], note: {
    fr: 'Takaful général. Un formulaire demande un devis pour l’automobile, l’habitation ou les catastrophes naturelles. Le bouton « Espace Client » menait à une page introuvable le jour de la lecture.',
    en: 'General takaful. A form requests a quote for car, home or natural disaster cover. The “Espace Client” button led to a page not found on the day of reading.',
    ar: 'تكافل عام. تطلب استمارة تسعيرة للسيارة أو السكن أو الكوارث الطبيعية. وكان زر «فضاء الزبون» يقود إلى صفحة غير موجودة يوم القراءة.' } },
  { name: 'GAM Assurances', url: 'https://gam.dz/demandez-votre-devis-automobile/', focus: 'request', services: ['request'], note: {
    fr: 'Un formulaire demande un devis automobile : véhicule, usage, wilaya, garanties souhaitées. Pour souscrire, la page auto renvoie à l’agence.',
    en: 'A form requests a car quote: vehicle, use, wilaya, cover wanted. To buy the contract, the car page sends the reader to an agency.',
    ar: 'تطلب استمارة تسعيرة للسيارة: المركبة والاستعمال والولاية والضمانات المرغوبة. وللاكتتاب تحيل صفحة السيارة إلى الوكالة.' } },
  { name: 'GIG Algeria', url: 'https://gig.dz/', focus: 'none', services: ['none'], note: {
    fr: 'Le nouveau nom de 2a, L’Algérienne des Assurances, depuis 2021. Le site présente les produits et aide à trouver une agence.',
    en: 'The new name of 2a, L’Algérienne des Assurances, since 2021. The site presents the products and helps find an agency.',
    ar: 'الاسم الجديد لشركة 2a (الجزائرية للتأمينات) منذ 2021. يعرض الموقع المنتجات ويساعد على إيجاد وكالة.' } },
  { name: 'L’Algérienne Vie', url: 'https://lalgeriennevie.dz/', focus: 'follow', services: ['track', 'app'], note: {
    fr: 'L’application sert aux adhérents d’un contrat de groupe à suivre leurs demandes d’indemnisation. Le menu « E-paiement » du site ouvre une page de produits, sans devis ni paiement trouvés.',
    en: 'The app lets members of a group contract follow their compensation requests. The “E-paiement” menu of the site opens a page of products, with no quote or payment found.',
    ar: 'يسمح التطبيق لمنخرطي عقد جماعي بمتابعة طلبات تعويضهم. أما قائمة «E-paiement» في الموقع فتفتح صفحة منتجات، ولم نجد فيها تسعيرة ولا دفعاً.' } },
  { name: 'Macir Vie', url: 'https://www.macirvie.com/travel-simulation', focus: 'full', services: ['quote', 'subscribe', 'pay', 'app'], note: {
    fr: 'Assurance voyage : simulation en trois étapes, puis souscription. L’étape de paiement propose CIB et Edahabia. Application MyMacir.',
    en: 'Travel insurance: a simulation in three steps, then purchase. The payment step offers CIB and Edahabia. MyMacir app.',
    ar: 'تأمين السفر: محاكاة في ثلاث خطوات ثم الاكتتاب. وتقترح خطوة الدفع بطاقة CIB والذهبية. وتطبيق MyMacir.' } },
  { name: 'SAA', url: 'https://www.saa.dz/fr/', focus: 'full', services: ['quote', 'subscribe', 'pay', 'claim', 'track', 'app'], note: {
    fr: 'Devis et souscription en ligne pour l’habitation, devis pour l’auto, service de paiement en ligne. L’application N’suri assure un véhicule, déclare un sinistre et suit le dossier. Site en français, arabe et anglais.',
    en: 'Online quote and purchase for home cover, quote for cars, online payment service. The N’suri app insures a vehicle, declares a claim and follows the file. Site in French, Arabic and English.',
    ar: 'تسعيرة واكتتاب عبر الإنترنت للسكن، وتسعيرة للسيارة، وخدمة دفع إلكتروني. ويؤمّن تطبيق N’suri المركبة ويصرّح بالحادث ويتابع الملف. والموقع بالفرنسية والعربية والإنجليزية.' } },
  { name: 'Salama Assurances Algérie', url: 'https://salama-assurances.dz/devis/', focus: 'request', services: ['request'], note: {
    fr: 'Une page demande un devis, avec une réponse annoncée ensuite par l’équipe. Souscription et paiement en ligne non trouvés.',
    en: 'A page requests a quote, with a reply announced from the team afterwards. Online purchase and payment were not found.',
    ar: 'صفحة لطلب تسعيرة يليها رد معلن من الفريق. ولم نجد الاكتتاب ولا الدفع عبر الإنترنت.' } },
  { name: 'TALA Assurances', url: 'https://www.tala.dz/e-paiement/', focus: 'full', services: ['quote', 'subscribe', 'pay'], note: {
    fr: 'Assurance voyage en trois étapes : destination et formule, informations, puis une plateforme de paiement. Nous n’avons pas mené l’achat à son terme.',
    en: 'Travel insurance in three steps: destination and plan, details, then a payment platform. We did not complete a purchase.',
    ar: 'تأمين السفر في ثلاث خطوات: الوجهة والصيغة، ثم المعلومات، ثم منصة دفع. ولم نكمل عملية شراء.' } },
  { name: 'Trust Algeria Assurances', url: 'https://trustassurances.dz/simulation', focus: 'quote', services: ['quote'], note: {
    fr: 'Un simulateur automobile donne une estimation indicative, puis mène à une pré-souscription. L’espace client permet de retrouver un constat grâce à son code.',
    en: 'A car simulator gives an indicative estimate, then leads to a pre-subscription. The customer area makes it possible to find an accident statement with its code.',
    ar: 'يعطي محاكي السيارة تقديراً إرشادياً ثم يقود إلى اكتتاب أولي. ويسمح فضاء الزبون بإيجاد محضر معاينة برمزه.' } },
];
