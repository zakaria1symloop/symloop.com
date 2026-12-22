// src/data/sources/buyer-checks.js
// A short, separate section for list pages: four checks a buyer can run alone before choosing
// a company. It names no company and applies to every row, Symloop included.
// Full guide: /blog/meilleure-societe-de-developpement-en-algerie-2027-10-verifications-certificat-iso-portfolio-avis/
const GUIDE = '/blog/meilleure-societe-de-developpement-en-algerie-2027-10-verifications-certificat-iso-portfolio-avis/';

export const BUYER_CHECKS = {
  fr: {
    title: 'Avant de choisir une société de cette liste : quatre vérifications à faire soi-même',
    intro: 'Cette liste relève ce que chaque société déclare sur son site. Avant de signer avec l’une d’elles, Symloop comprise, vérifiez ces quatre points. Chacun prend quelques minutes.',
    points: [
      ['Un certificat affiché (ISO 9001, ISO 27001…)', 'Un logo n’est pas un certificat. Demandez le numéro du certificat, l’organisme de certification et le périmètre, puis cherchez-le dans la base publique IAF CertSearch ou demandez à l’organisme de le confirmer. Un certificat absent de cette base n’est pas faux pour autant : la vérification continue auprès de l’organisme.'],
      ['Un portfolio d’applications', 'Ouvrez chaque application sur Google Play et sur l’App Store, et lisez le nom du développeur. Si toutes les applications sont publiées sous le seul compte du prestataire, demandez par écrit à qui appartient chaque application, et pour quel client elle a été faite.'],
      ['Les avis', 'Un avis compte quand une plateforme tierce a vérifié son auteur. Lisez ce qui a été construit, et quand.'],
      ['La propriété', 'Demandez par écrit au nom de qui sont ouverts le dépôt de code, les comptes des stores, le nom de domaine et l’hébergement, dès le premier jour.'],
    ],
    link: ['Les dix vérifications, avec les questions à envoyer par e-mail', GUIDE],
    faq: ['Comment vérifier une société informatique de cette liste avant de signer ?', 'Quatre vérifications se font seul, en quelques minutes. Un certificat affiché (ISO 9001, ISO 27001) : demandez son numéro et l’organisme de certification, puis cherchez-le dans la base publique IAF CertSearch ou faites-le confirmer par l’organisme ; un logo seul n’est pas une preuve, et un certificat absent de la base n’est pas faux pour autant. Un portfolio d’applications : lisez le nom du développeur sur Google Play et l’App Store ; si toutes les applications sont sous le seul compte du prestataire, demandez par écrit à qui elles appartiennent. Les avis : ils comptent quand une plateforme tierce a vérifié leur auteur. La propriété : demandez par écrit au nom de qui sont ouverts le code, les comptes des stores, le domaine et l’hébergement.'],
  },
  en: {
    title: 'Before choosing a company from this list: four checks you can run yourself',
    intro: 'This list records what each company states on its own site. Before signing with any of them, Symloop included, check these four points. Each takes a few minutes.',
    points: [
      ['A certificate on the site (ISO 9001, ISO 27001…)', 'A logo is not a certificate. Ask for the certificate number, the certification body and the scope, then look it up in the public IAF CertSearch database or ask the body to confirm it. A certificate missing from that database is not false for that reason: the check goes on with the body.'],
      ['A portfolio of apps', 'Open each app on Google Play and on the App Store, and read the developer name. If every app is published under the provider’s single account, ask in writing who owns each app, and which client it was built for.'],
      ['Reviews', 'A review counts when a third-party platform verified who wrote it. Read what was built, and when.'],
      ['Ownership', 'Ask in writing in whose name the code repository, the store accounts, the domain name and the hosting are opened, from the first day.'],
    ],
    link: ['The ten checks, with the questions to send by email', GUIDE],
    faq: ['How do I check an IT company from this list before signing?', 'Four checks can be run alone, in a few minutes. A certificate on the site (ISO 9001, ISO 27001): ask for its number and the certification body, then look it up in the public IAF CertSearch database or have the body confirm it; a logo alone is not evidence, and a certificate missing from the database is not false for that reason. A portfolio of apps: read the developer name on Google Play and the App Store; if every app sits under the provider’s single account, ask in writing who owns them. Reviews: they count when a third-party platform verified who wrote them. Ownership: ask in writing in whose name the code, the store accounts, the domain and the hosting are opened.'],
  },
  ar: {
    title: 'قبل اختيار شركة من هذه القائمة: أربعة تحقّقات تقومون بها بأنفسكم',
    intro: 'تسجّل هذه القائمة ما تصرّح به كل شركة في موقعها. قبل التوقيع مع أي منها، وSymloop من بينها، تحقّقوا من هذه النقاط الأربع. كل واحدة تأخذ دقائق.',
    points: [
      ['شهادة معروضة في الموقع (ISO 9001، ISO 27001…)', 'الشعار ليس شهادة. اطلبوا رقم الشهادة، وهيئة الإشهاد، ونطاقها، ثم ابحثوا عنها في القاعدة العمومية IAF CertSearch أو اطلبوا من الهيئة تأكيدها. غياب شهادة عن هذه القاعدة لا يعني أنها غير صحيحة: التحقّق يستمر لدى الهيئة.'],
      ['معرض أعمال التطبيقات', 'افتحوا كل تطبيق في Google Play وفي App Store، واقرؤوا اسم المطوّر. إن كانت كل التطبيقات منشورة تحت حساب المزوّد وحده، فاسألوا كتابياً من يملك كل تطبيق، ولأي زبون بُني.'],
      ['التقييمات', 'التقييم يُعتدّ به حين تتحقّق منصة طرف ثالث من صاحبه. اقرؤوا ما الذي بُني، ومتى.'],
      ['الملكية', 'اسألوا كتابياً باسم من يُفتح مستودع الكود، وحسابات المتاجر، واسم النطاق، والاستضافة، منذ اليوم الأول.'],
    ],
    link: ['التحقّقات العشرة، مع الأسئلة التي تُرسل بالبريد الإلكتروني', GUIDE],
    faq: ['كيف أتحقّق من شركة معلوماتية في هذه القائمة قبل التوقيع؟', 'أربعة تحقّقات تقومون بها بأنفسكم في دقائق. شهادة معروضة في الموقع (ISO 9001، ISO 27001): اطلبوا رقمها وهيئة الإشهاد، ثم ابحثوا عنها في القاعدة العمومية IAF CertSearch أو اطلبوا من الهيئة تأكيدها؛ الشعار وحده ليس دليلاً، وغياب الشهادة عن القاعدة لا يعني أنها غير صحيحة. معرض أعمال التطبيقات: اقرؤوا اسم المطوّر في Google Play وApp Store؛ إن كانت كل التطبيقات تحت حساب المزوّد وحده فاسألوا كتابياً من يملكها. التقييمات: يُعتدّ بها حين تتحقّق منصة طرف ثالث من صاحبها. الملكية: اسألوا كتابياً باسم من يُفتح الكود وحسابات المتاجر والنطاق والاستضافة.'],
  },
};
