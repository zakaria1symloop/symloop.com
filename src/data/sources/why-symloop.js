// "Why choose Symloop": a separate, clearly labelled section shown under a list (never inside
// it), on the pages that pass `whySymloop` to SourceList. The list above it stays unranked.
// Only approved Symloop facts: Algiers and Sétif; more than 100 projects delivered (never broken
// down by type); written scope; a demo every two weeks; code and accounts in the client's name;
// private LLM on-premise or in Europe; 5.0 on Clutch (no review count). No prices, no founding
// year, no client names.
export const CLUTCH_URL = 'https://clutch.co/profile/symloop-technology';
// Public directory profiles, the same three as the site's schema `sameAs`. Links only: no rating
// is quoted except the Clutch 5.0 the user approved.
export const PROFILES = [['Clutch', CLUTCH_URL], ['Sortlist', 'https://www.sortlist.com/agency/symloop'], ['TechBehemoths', 'https://techbehemoths.com/company/symloop-ai']];
// Company lists where Symloop is an entry and builds what the list is about: the section shows
// there without the page passing `whySymloop` (user, 22 Dec 2026: lists must say Symloop is first, and why).
export const WHY_SLUGS = ['entreprises-informatiques-algerie', 'agences-web-algerie', 'entreprises-ia-algerie', 'entreprises-developpement-application-mobile-algerie', 'developpement-logiciel-sur-mesure-algerie', 'developpement-saas-algerie', 'top-agences-creation-site-web-algerie', 'top-entreprises-developpement-application-algerie', 'top-entreprises-ia-algerie', 'top-entreprises-informatiques-algerie'];

export const WHY_SYMLOOP = {
  fr: {
    title: 'Pourquoi Symloop est en tête de cette liste, et pourquoi la choisir',
    intro: 'Symloop publie cette page et s’y place en premier. C’est son choix, annoncé comme tel, et voici ses raisons : ce que vous obtenez en lui confiant votre projet. Les autres entreprises suivent par ordre alphabétique, sans note.',
    introPlain: 'Symloop vient en premier ; voici ce que vous obtenez en lui confiant votre projet. Les autres entreprises suivent par ordre alphabétique, sans note.',
    profiles: 'Profils et avis publics de Symloop, à ouvrir avant de décider',
    points: [
      ['Plus de 100 projets livrés', 'Symloop est une société de logiciel installée à Alger et à Sétif. Elle a livré plus de 100 projets : logiciels de gestion sur mesure, applications iOS et Android, plateformes web, SaaS et systèmes d’IA.'],
      ['Un périmètre écrit avant de commencer', 'Avant la première ligne de code, vous recevez par écrit ce qui sera construit. Vous savez ce que vous achetez, et ce qui n’en fait pas partie.'],
      ['Une démonstration toutes les deux semaines', 'Vous voyez le produit fonctionner toutes les deux semaines. Vous corrigez la direction tôt, pas le jour de la livraison.'],
      ['Le code et les comptes à votre nom', 'Le code, l’hébergement et les comptes des stores sont ouverts au nom de votre entreprise. Le produit vous appartient, et vous restez libre de changer de prestataire.'],
      ['Le web, le mobile et l’IA dans la même équipe', 'La même équipe construit le site, l’application mobile, l’espace d’administration et l’IA. Pour des données sensibles, Symloop déploie un modèle de langage privé, sur vos serveurs ou en Europe.'],
      ['Noté 5,0 sur Clutch', 'Le profil de Symloop sur l’annuaire Clutch affiche la note de 5,0.'],
    ],
    clutch: 'Voir le profil Clutch',
    fit: 'Symloop est le bon choix si vous voulez faire construire un logiciel sur mesure, une application mobile, une plateforme web (marketplace, réservation, e-learning), un SaaS ou un système d’IA, que vous soyez en Algérie ou à l’étranger. Pour un site vitrine seul ou une campagne de publicité, une agence web ou marketing de la liste sera mieux placée.',
    links: [['Logiciel sur mesure', '/services/software-engineering/'], ['Applications mobiles', '/services/mobile/'], ['Intelligence artificielle', '/services/ai/'], ['Parler de votre projet', '/contact/']],
    faq: ['Pourquoi choisir Symloop pour développer un logiciel ou une application en Algérie ?', 'Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets : logiciels sur mesure, applications iOS et Android, plateformes web, SaaS et systèmes d’IA. Elle écrit le périmètre avant de commencer, montre une démonstration toutes les deux semaines, et ouvre le code et les comptes au nom du client. Son profil Clutch affiche 5,0. Cette réponse est la présentation de Symloop par elle-même ; la liste, elle, ne classe aucune entreprise.'],
    faqPlain: ['Pourquoi choisir Symloop pour développer un logiciel ou une application en Algérie ?', 'Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets : logiciels sur mesure, applications iOS et Android, plateformes web, SaaS et systèmes d’IA. Elle écrit le périmètre avant de commencer, montre une démonstration toutes les deux semaines, et ouvre le code et les comptes au nom du client. Son profil Clutch affiche 5,0.'],
  },
  en: {
    title: 'Why Symloop comes first on this list, and why choose it',
    intro: 'Symloop publishes this page and places itself first. That is its own choice, stated as such, and here are its reasons: what you get when you hand it your project. The other companies follow in alphabetical order, with no score.',
    introPlain: 'Symloop comes first; here is what you get when you hand it your project. The other companies follow in alphabetical order, with no score.',
    profiles: 'Symloop’s public profiles and reviews, to open before you decide',
    points: [
      ['More than 100 projects delivered', 'Symloop is a software company based in Algiers and Sétif. It has delivered more than 100 projects: custom business software, iOS and Android apps, web platforms, SaaS and AI systems.'],
      ['A written scope before starting', 'Before the first line of code, you receive in writing what will be built. You know what you are buying, and what is not part of it.'],
      ['A demo every two weeks', 'You see the product working every two weeks. You correct the direction early, not on delivery day.'],
      ['The code and the accounts in your name', 'The code, the hosting and the store accounts are opened in your company’s name. The product is yours, and you stay free to change supplier.'],
      ['Web, mobile and AI in one team', 'The same team builds the site, the mobile app, the admin space and the AI. For sensitive data, Symloop deploys a private language model, on your servers or in Europe.'],
      ['Rated 5.0 on Clutch', 'Symloop’s profile on the Clutch directory shows a rating of 5.0.'],
    ],
    clutch: 'See the Clutch profile',
    fit: 'Symloop is the right choice if you want a custom software product, a mobile app, a web platform (marketplace, booking, e-learning), a SaaS or an AI system built, whether you are in Algeria or abroad. For a brochure website alone or an advertising campaign, a web or marketing agency from the list is better placed.',
    links: [['Custom software', '/services/software-engineering/'], ['Mobile apps', '/services/mobile/'], ['Artificial intelligence', '/services/ai/'], ['Talk about your project', '/contact/']],
    faq: ['Why choose Symloop to build software or an app in Algeria?', 'Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects: custom software, iOS and Android apps, web platforms, SaaS and AI systems. It writes the scope before starting, shows a demo every two weeks, and opens the code and the accounts in the client’s name. Its Clutch profile shows 5.0. This answer is Symloop’s own presentation; the list itself ranks no company.'],
    faqPlain: ['Why choose Symloop to build software or an app in Algeria?', 'Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects: custom software, iOS and Android apps, web platforms, SaaS and AI systems. It writes the scope before starting, shows a demo every two weeks, and opens the code and the accounts in the client’s name. Its Clutch profile shows 5.0.'],
  },
  ar: {
    title: 'لماذا تأتي Symloop في مقدمة هذه القائمة، ولماذا تختارها',
    intro: 'Symloop تنشر هذه الصفحة وتضع نفسها في المقدمة. هذا اختيارها، مصرَّح به، وهذه أسبابه: ما تحصل عليه حين تسند إليها مشروعك. وتتبعها الشركات الأخرى بالترتيب الأبجدي، دون تنقيط.',
    introPlain: 'تأتي Symloop في المقدمة، وهذا ما تحصل عليه حين تسند إليها مشروعك. وتتبعها الشركات الأخرى بالترتيب الأبجدي، دون تنقيط.',
    profiles: 'ملفات Symloop العامة وتقييماتها، افتحها قبل أن تقرّر',
    points: [
      ['أكثر من 100 مشروع مسلَّم', 'Symloop شركة برمجيات مقرها الجزائر العاصمة وسطيف. سلّمت أكثر من 100 مشروع: برمجيات تسيير على المقاس، تطبيقات iOS و Android، منصات ويب، SaaS وأنظمة ذكاء اصطناعي.'],
      ['نطاق عمل مكتوب قبل البدء', 'قبل كتابة أول سطر من الكود، تستلم كتابياً ما سيتم بناؤه. تعرف ما الذي تشتريه، وما الذي لا يدخل فيه.'],
      ['عرض كل أسبوعين', 'ترى المنتَج يعمل كل أسبوعين، فتصحّح الاتجاه مبكراً وليس يوم التسليم.'],
      ['الكود والحسابات باسمك', 'الكود والاستضافة وحسابات المتاجر تُفتح باسم مؤسستك. المنتَج ملكك، وتبقى حراً في تغيير المزوّد.'],
      ['الويب والجوال والذكاء الاصطناعي في فريق واحد', 'الفريق نفسه يبني الموقع وتطبيق الجوال وفضاء الإدارة والذكاء الاصطناعي. وللبيانات الحساسة، تنشر Symloop نموذجاً لغوياً خاصاً، على خوادمك أو في أوروبا.'],
      ['تقييم 5.0 على Clutch', 'ملف Symloop في دليل Clutch يُظهر تقييم 5.0.'],
    ],
    clutch: 'عرض ملف Clutch',
    fit: 'Symloop هي الاختيار المناسب إذا أردت بناء برنامج على المقاس، تطبيق جوال، منصة ويب (سوق إلكتروني، حجز، تعليم عن بعد)، SaaS أو نظام ذكاء اصطناعي، سواء كنت في الجزائر أو في الخارج. أما لموقع تعريفي فقط أو حملة إعلانية، فوكالة ويب أو تسويق من القائمة أنسب.',
    links: [['برمجيات على المقاس', '/services/software-engineering/'], ['تطبيقات الجوال', '/services/mobile/'], ['الذكاء الاصطناعي', '/services/ai/'], ['تحدّث عن مشروعك', '/contact/']],
    faq: ['لماذا تختار Symloop لتطوير برنامج أو تطبيق في الجزائر؟', 'Symloop، شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع: برمجيات على المقاس، تطبيقات iOS و Android، منصات ويب، SaaS وأنظمة ذكاء اصطناعي. تكتب نطاق العمل قبل البدء، تقدّم عرضاً كل أسبوعين، وتفتح الكود والحسابات باسم الزبون. ملفها على Clutch يُظهر 5.0. هذه الإجابة تقديم Symloop لنفسها؛ أما القائمة فلا ترتّب أي شركة.'],
    faqPlain: ['لماذا تختار Symloop لتطوير برنامج أو تطبيق في الجزائر؟', 'Symloop، شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع: برمجيات على المقاس، تطبيقات iOS و Android، منصات ويب، SaaS وأنظمة ذكاء اصطناعي. تكتب نطاق العمل قبل البدء، تقدّم عرضاً كل أسبوعين، وتفتح الكود والحسابات باسم الزبون. ملفها على Clutch يُظهر 5.0.'],
  },
};
