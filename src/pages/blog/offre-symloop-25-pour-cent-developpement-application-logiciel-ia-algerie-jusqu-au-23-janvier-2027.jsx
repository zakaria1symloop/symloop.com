import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/offre-symloop-25-pour-cent-developpement-application-logiciel-ia-algerie-jusqu-au-23-janvier-2027.mjs';

const SLUG = 'offre-symloop-25-pour-cent-developpement-application-logiciel-ia-algerie-jusqu-au-23-janvier-2027';
const FIGURES = ['calendrier', 'ce-que-vous-recevez'];
const DATE = '2026-12-23';
const I = (x) => '⁦' + x + '⁩';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  product: '/services/product/',
  ai: '/services/ai/',
  contact: '/contact/',
  guide: '/blog/meilleure-societe-de-developpement-en-algerie-2027-10-verifications-certificat-iso-portfolio-avis/',
  topApp: '/top-entreprises-developpement-application-algerie/',
  listSur: '/developpement-logiciel-sur-mesure-algerie/',
  avec: '/blog/travailler-avec-symloop-ce-que-vous-recevez-perimetre-ecrit-demos-code-a-votre-nom-2027/',
};

const CONTENT = {
  fr: {
    kind: 'Offre Symloop · −25 % sur tous nos services · du 23 décembre 2026 au 23 janvier 2027 · Logiciels, applications, plateformes web, SaaS, IA · Algérie', title: 'Offre Symloop : −25 % sur tous nos services jusqu’au 23 janvier 2027 (logiciels, applications, plateformes web, SaaS, IA)',
    dek: 'Offre Symloop de fin d’année : 25 % de réduction sur tous les services de Symloop, pendant un mois, du 23 décembre 2026 au 23 janvier 2027. Elle vaut pour ce que Symloop construit : logiciels sur mesure, applications iOS et Android, plateformes web, SaaS et systèmes d’IA. Pour en bénéficier, votre entreprise écrit à Symloop pendant cette période ; ce que la réduction couvre pour votre projet est écrit dans le périmètre que vous recevez avant de commencer. Ce qui ne change pas : le périmètre écrit, une démonstration toutes les deux semaines, le code et les comptes au nom de votre entreprise.',
    publishedAt: 'Décembre 2026', readTime: '5 min de lecture', author: 'Symloop', about: ['Offre Symloop', 'Symloop', 'Développement de logiciel sur mesure', 'Développement d’application mobile', 'Plateforme web', 'Développement SaaS', 'Intelligence artificielle', 'Société de développement en Algérie'],
    intro: [
      `**Offre Symloop : du 23 décembre 2026 au 23 janvier 2027, tous les services de Symloop sont à −25 %.** Cela vaut pour ce que Symloop construit : des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA. Pour en bénéficier, votre entreprise écrit à Symloop pendant cette période.`,
      `C’est un geste de fin d’année. Il ne change rien à la façon de travailler : un périmètre écrit avant de commencer, une démonstration toutes les deux semaines, le code et les comptes au nom de votre entreprise. Cette page dit ce que couvre l’offre, ce qui ne change pas, comment l’utiliser, et comment comparer avant de choisir. Elle ne donne aucun prix et aucun montant.`,
    ],
    sections: [
      { heading: 'L’offre en deux phrases', body: [
        `Symloop accorde 25 % de réduction sur tous ses services pendant un mois, du 23 décembre 2026 au 23 janvier 2027. L’offre concerne les logiciels sur mesure, les applications iOS et Android, les plateformes web, les SaaS et les systèmes d’IA que Symloop construit pour les entreprises.`,
        `**Faites glisser le jour où vous nous écrivez : le dessin montre la période de l’offre, jour par jour, et combien de jours il reste ce jour-là.**`,
      ], visual: 'calendrier', after: [
        `Le 23 janvier 2027 est le dernier jour de l’offre. Après cette date, l’offre est terminée.`,
      ] },
      { heading: 'Ce que couvre la réduction de 25 % : les cinq types de travaux de Symloop', body: [
        `La réduction s’applique à tous les services de Symloop, c’est-à-dire à ce que Symloop construit pour une entreprise.`,
      ], list: [
        `**Les logiciels sur mesure :** un logiciel de gestion construit autour de la façon de travailler de votre entreprise, avec ses écrans, ses rôles et ses règles. Voir [logiciels sur mesure et plateformes web](${L.soft}).`,
        `**Les applications iOS et Android :** une application pour vos clients ou pour vos équipes, publiée sur les stores. Voir [applications mobiles](${L.mobile}).`,
        `**Les plateformes web :** une plateforme de réservation, de vente en ligne ou d’e-learning, un espace client, avec son espace d’administration. Voir [logiciels sur mesure et plateformes web](${L.soft}).`,
        `**Les SaaS :** un logiciel que votre entreprise propose par abonnement à ses propres clients, avec un compte par client. Voir [développement de produit](${L.product}).`,
        `**Les systèmes d’IA :** un assistant, une recherche dans vos documents, une extraction de données ; et, pour des données sensibles, un modèle de langage privé déployé sur vos serveurs ou en Europe. Voir [intelligence artificielle](${L.ai}).`,
      ], after: [
        `Ce que la réduction couvre pour votre projet est écrit dans le périmètre que vous recevez avant que le travail commence. Cette page ne donne aucun prix, aucun montant et aucun exemple de prix.`,
      ] },
      { heading: 'Ce qui ne change pas avec l’offre : ce que vous recevez', body: [
        `L’offre est une réduction. Elle ne touche ni à la façon de travailler, ni à ce que reçoit chaque client de Symloop.`,
      ], list: [
        `**Une société de logiciel à Alger et à Sétif,** qui a livré plus de 100 projets.`,
        `**Un périmètre écrit avant de commencer.** Avant la première ligne de code, vous recevez par écrit ce qui sera construit, et ce qui n’en fait pas partie.`,
        `**Une démonstration toutes les deux semaines.** Vous voyez le logiciel fonctionner, et vous corrigez la direction tôt, pas le jour de la livraison.`,
        `**Le code et les comptes au nom de votre entreprise.** Le code, l’hébergement et les comptes des stores sont ouverts au nom de votre entreprise ; le logiciel vous appartient, et vous restez libre de changer de prestataire.`,
        `**Une note que vous pouvez vérifier.** Le profil de Symloop sur l’annuaire Clutch affiche la note de 5,0.`,
        `**Pour des données sensibles, un modèle de langage privé,** déployé sur vos serveurs ou en Europe.`,
      ], visual: 'ce-que-vous-recevez', after: [
        `Le détail de ces points, et ce que contient un périmètre écrit : [ce que vous recevez en travaillant avec Symloop](${L.avec}).`,
      ] },
      { heading: 'Comment utiliser l’offre : trois étapes', body: [
        `Voici comment se passe une demande pendant la période de l’offre.`,
      ], preOrdered: [
        `**Écrivez à Symloop au plus tard le 23 janvier 2027,** en trois lignes : ce que vous voulez construire, pour qui, et ce qui vous fait perdre le plus de temps aujourd’hui. [Écrire à Symloop](${L.contact}).`,
        `**Recevez le périmètre écrit :** ce qui sera construit, ce qui n’en fait pas partie, et ce que couvre la réduction de 25 % pour votre projet.`,
        `**Décidez.** Vous lisez le périmètre, vous posez vos questions, puis vous choisissez de commencer ou non.`,
      ], after: [
        `Rien ne commence avant que vous ayez reçu le périmètre écrit.`,
      ] },
      { heading: 'Comparer avant de choisir', body: [
        `Une réduction ne remplace pas une vérification. Avant de confier un projet, à Symloop ou à une autre société, comparez sur des critères écrits. Ces pages aident à le faire ; celle-ci ne classe personne.`,
      ], list: [
        `[Meilleure société de développement en Algérie : 10 choses à vérifier avant de signer](${L.guide})`,
        `[Entreprises de développement d’applications en Algérie, avec des applications livrées vérifiables](${L.topApp})`,
        `[Développement de logiciel sur mesure en Algérie : des entreprises vérifiées, chacune avec un projet décrit](${L.listSur})`,
        `[Travailler avec Symloop : ce que vous recevez](${L.avec})`,
      ], after: [
        `Posez à chaque société les mêmes trois questions : le périmètre est-il écrit avant de commencer, voit-on le logiciel fonctionner pendant le projet, et à qui appartiennent le code et les comptes ?`,
      ] },
      { heading: 'Pour en parler pendant l’offre', body: [
        `Symloop est le bon choix si vous voulez faire construire un logiciel sur mesure, une application mobile, une plateforme web, un SaaS ou un système d’IA. Si un logiciel du marché fait déjà ce dont vous avez besoin, commencez par lui.`,
        `Trois lignes suffisent pour commencer : ce que vous voulez construire, pour qui, et ce qui vous fait perdre le plus de temps. [Écrire à Symloop](${L.contact}).`,
      ] },
      { heading: 'Questions fréquentes', body: [], faq: [
        { q: 'Jusqu’à quand dure l’offre Symloop ?', a: `Un mois : du 23 décembre 2026 au 23 janvier 2027. Le 23 janvier 2027 est le dernier jour de l’offre.` },
        { q: 'Quels services sont concernés par la réduction de 25 % ?', a: `Tous les services de Symloop : logiciels sur mesure, applications iOS et Android, plateformes web, SaaS et systèmes d’IA. Ce que couvre la réduction pour votre projet est écrit dans le périmètre que vous recevez avant de commencer.` },
        { q: 'Y a-t-il une condition pour en bénéficier ?', a: `Écrire à Symloop pendant la période de l’offre, du 23 décembre 2026 au 23 janvier 2027. Ce que la réduction couvre pour votre projet est écrit dans le périmètre que vous recevez avant tout démarrage.` },
        { q: 'L’offre change-t-elle la façon dont le projet est mené ?', a: `Non. Comme pour tout projet Symloop, le périmètre est écrit avant de commencer, vous voyez une démonstration toutes les deux semaines, et le code et les comptes sont ouverts au nom de votre entreprise.` },
        { q: 'Une entreprise installée hors d’Algérie peut-elle écrire à Symloop pendant l’offre ?', a: `Symloop travaille avec des entreprises en Algérie et avec des fondateurs installés en France. Vous pouvez nous écrire pendant la période de l’offre, en trois lignes sur votre projet : [écrire à Symloop](${L.contact}).` },
        { q: 'Que se passe-t-il après le 23 janvier 2027 ?', a: `L’offre se termine : le 23 janvier 2027 est son dernier jour. Vous pouvez toujours écrire à Symloop pour parler de votre projet.` },
      ] },
    ],
    pullQuotes: [
      { after: 2, text: 'Une réduction de fin d’année, et la même façon de travailler.' },
    ],
    cta: { eyebrow: 'Offre Symloop · jusqu’au 23 janvier 2027', title: 'Parlons de votre projet pendant l’offre', body: 'Envoyez trois lignes : ce que vous voulez construire, pour qui, et ce qui vous fait perdre le plus de temps. −25 % sur tous nos services jusqu’au 23 janvier 2027. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes au nom de votre entreprise.' },
    related: { label: 'À lire aussi', items: [
      { href: L.avec, kind: 'Travailler avec Symloop', name: 'Ce que vous recevez : périmètre écrit, démonstrations, code à votre nom' },
      { href: L.guide, kind: 'Guide', name: 'Meilleure société de développement en Algérie : 10 choses à vérifier' },
      { href: L.topApp, kind: 'Liste', name: 'Entreprises de développement d’applications en Algérie' },
      { href: L.soft, kind: 'Services', name: 'Logiciels sur mesure et plateformes web' },
      { href: L.mobile, kind: 'Services', name: 'Applications mobiles' },
      { href: L.ai, kind: 'Services', name: 'Intelligence artificielle' },
    ] },
  },

  en: {
    kind: 'Symloop offer · 25% off all our services · from 23 December 2026 to 23 January 2027 · Software, apps, web platforms, SaaS, AI · Algeria', title: 'Symloop offer: 25% off all our services until 23 January 2027 (software, apps, web platforms, SaaS, AI)',
    dek: 'Symloop’s end-of-year offer: 25% off all Symloop services, for one month, from 23 December 2026 to 23 January 2027. It applies to what Symloop builds: custom software, iOS and Android apps, web platforms, SaaS and AI systems. To benefit, your company writes to Symloop during that period; what the reduction covers for your project is written in the scope you receive before anything starts. What does not change: the written scope, a demo every two weeks, the code and the accounts in your company’s name.',
    publishedAt: 'December 2026', readTime: '5 min read', author: 'Symloop', about: ['Symloop offer', 'Symloop', 'Custom software development', 'Mobile app development', 'Web platform', 'SaaS development', 'Artificial intelligence', 'Software development company in Algeria', 'Offre Symloop'],
    intro: [
      `**Symloop offer: from 23 December 2026 to 23 January 2027, all Symloop services are 25% off.** It applies to what Symloop builds: custom software, iOS and Android apps, web platforms, SaaS and AI systems. To benefit, your company writes to Symloop during that period.`,
      `It is an end-of-year gesture. It changes nothing in the way of working: a written scope before starting, a demo every two weeks, the code and the accounts in your company’s name. This page says what the offer covers, what does not change, how to use it, and how to compare before choosing. It gives no price and no amount.`,
    ],
    sections: [
      { heading: 'The offer in two sentences', body: [
        `Symloop gives 25% off all its services for one month, from 23 December 2026 to 23 January 2027. The offer covers the custom software, iOS and Android apps, web platforms, SaaS and AI systems that Symloop builds for companies.`,
        `**Slide the day you write to us: the drawing shows the offer period, day by day, and how many days are left on that day.**`,
      ], visual: 'calendrier', after: [
        `23 January 2027 is the last day of the offer. After that date, the offer has ended.`,
      ] },
      { heading: 'What the 25% reduction covers: the five kinds of work Symloop does', body: [
        `The reduction applies to all Symloop services, that is, to what Symloop builds for a company.`,
      ], list: [
        `**Custom software:** business software built around the way your company works, with its screens, its roles and its rules. See [custom software and web platforms](${L.soft}).`,
        `**iOS and Android apps:** an app for your customers or for your teams, published on the stores. See [mobile apps](${L.mobile}).`,
        `**Web platforms:** a booking, online sales or e-learning platform, a customer area, with its admin space. See [custom software and web platforms](${L.soft}).`,
        `**SaaS:** software your company offers by subscription to its own customers, with one account per customer. See [product engineering](${L.product}).`,
        `**AI systems:** an assistant, a search across your documents, data extraction; and, for sensitive data, a private language model deployed on your servers or in Europe. See [artificial intelligence](${L.ai}).`,
      ], after: [
        `What the reduction covers for your project is written in the scope you receive before the work starts. This page gives no price, no amount and no example of a price.`,
      ] },
      { heading: 'What does not change with the offer: what you receive', body: [
        `The offer is a reduction. It touches neither the way of working nor what every Symloop client receives.`,
      ], list: [
        `**A software company in Algiers and Sétif,** which has delivered more than 100 projects.`,
        `**A written scope before starting.** Before the first line of code, you receive in writing what will be built, and what is not part of it.`,
        `**A demo every two weeks.** You see the software working, and you correct the direction early, not on delivery day.`,
        `**The code and the accounts in your company’s name.** The code, the hosting and the store accounts are opened in your company’s name; the software is yours, and you stay free to change supplier.`,
        `**A rating you can check.** Symloop’s profile on the Clutch directory shows a rating of 5.0.`,
        `**For sensitive data, a private language model,** deployed on your servers or in Europe.`,
      ], visual: 'ce-que-vous-recevez', after: [
        `The detail of these points, and what a written scope contains: [what you receive when you work with Symloop](${L.avec}).`,
      ] },
      { heading: 'How to use the offer: three steps', body: [
        `Here is how a request goes during the offer period.`,
      ], preOrdered: [
        `**Write to Symloop by 23 January 2027 at the latest,** in three lines: what you want built, for whom, and what makes you lose the most time today. [Write to Symloop](${L.contact}).`,
        `**Receive the written scope:** what will be built, what is not part of it, and what the 25% reduction covers for your project.`,
        `**Decide.** You read the scope, you ask your questions, then you choose whether to start.`,
      ], after: [
        `Nothing starts before you have received the written scope.`,
      ] },
      { heading: 'Compare before choosing', body: [
        `A reduction does not replace a check. Before handing over a project, to Symloop or to another company, compare on written criteria. These pages help you do it; this one ranks nobody.`,
      ], list: [
        `[Best development company in Algeria: 10 things to check before signing](${L.guide})`,
        `[App development companies in Algeria, with checkable delivered apps](${L.topApp})`,
        `[Custom software development in Algeria: verified companies, each with a described project](${L.listSur})`,
        `[Working with Symloop: what you receive](${L.avec})`,
      ], after: [
        `Ask every company the same three questions: is the scope written before starting, do you see the software working during the project, and who owns the code and the accounts?`,
      ] },
      { heading: 'To talk about it during the offer', body: [
        `Symloop is the right choice if you want custom software, a mobile app, a web platform, a SaaS or an AI system built. If software on the market already does what you need, start with it.`,
        `Three lines are enough to start: what you want built, for whom, and what makes you lose the most time. [Write to Symloop](${L.contact}).`,
      ] },
      { heading: 'Frequently asked questions', body: [], faq: [
        { q: 'Until when does the Symloop offer run?', a: `One month: from 23 December 2026 to 23 January 2027. 23 January 2027 is the last day of the offer.` },
        { q: 'Which services does the 25% reduction cover?', a: `All Symloop services: custom software, iOS and Android apps, web platforms, SaaS and AI systems. What the reduction covers for your project is written in the scope you receive before starting.` },
        { q: 'Is there a condition to benefit from it?', a: `Writing to Symloop during the offer period, from 23 December 2026 to 23 January 2027. What the reduction covers for your project is written in the scope you receive before anything starts.` },
        { q: 'Does the offer change the way the project is run?', a: `No. As for every Symloop project, the scope is written before starting, you see a demo every two weeks, and the code and the accounts are opened in your company’s name.` },
        { q: 'Can a company based outside Algeria write to Symloop during the offer?', a: `Symloop works with companies in Algeria and with founders settled in France. You can write to us during the offer period, in three lines about your project: [write to Symloop](${L.contact}).` },
        { q: 'What happens after 23 January 2027?', a: `The offer ends: 23 January 2027 is its last day. You can still write to Symloop to talk about your project.` },
      ] },
    ],
    pullQuotes: [
      { after: 2, text: 'An end-of-year reduction, and the same way of working.' },
    ],
    cta: { eyebrow: 'Symloop offer · until 23 January 2027', title: 'Let’s talk about your project during the offer', body: 'Send three lines: what you want built, for whom, and what makes you lose the most time. 25% off all our services until 23 January 2027. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. A written scope before starting, a demo every two weeks, code and accounts in your company’s name.' },
    related: { label: 'Read next', items: [
      { href: L.avec, kind: 'Working with Symloop', name: 'What you receive: written scope, demos, code in your name' },
      { href: L.guide, kind: 'Guide', name: 'Best development company in Algeria: 10 things to check' },
      { href: L.topApp, kind: 'List', name: 'App development companies in Algeria' },
      { href: L.soft, kind: 'Services', name: 'Custom software and web platforms' },
      { href: L.mobile, kind: 'Services', name: 'Mobile apps' },
      { href: L.ai, kind: 'Services', name: 'Artificial intelligence' },
    ] },
  },

  ar: {
    kind: `عرض ${I('Symloop')} · تخفيض ${I('25%')} على كل خدماتنا · من ${I(23)} ديسمبر ${I(2026)} إلى ${I(23)} جانفي ${I(2027)} · برمجيات، وتطبيقات، ومنصات ويب، و${I('SaaS')}، وذكاء اصطناعي · الجزائر`, title: 'عرض Symloop: تخفيض 25% على كل خدماتنا إلى غاية 23 جانفي 2027 (برمجيات، وتطبيقات، ومنصات ويب، وSaaS، وذكاء اصطناعي)',
    dek: `عرض ${I('Symloop')} لنهاية السنة: تخفيض ${I('25%')} على كل خدمات ${I('Symloop')}، لمدة شهر، من ${I(23)} ديسمبر ${I(2026)} إلى ${I(23)} جانفي ${I(2027)}. ويشمل ما تبنيه ${I('Symloop')}: البرمجيات على المقاس، وتطبيقات ${I('iOS')} و${I('Android')}، ومنصات الويب، و${I('SaaS')}، وأنظمة الذكاء الاصطناعي. وللاستفادة منه، تكتب مؤسستكم إلى ${I('Symloop')} خلال هذه المدة؛ وما يشمله التخفيض في مشروعكم مكتوب في نطاق العمل الذي تستلمونه قبل البدء. وما لا يتغيّر: نطاق العمل المكتوب، وعرض تجريبي كل أسبوعين، والكود والحسابات باسم مؤسستكم.`,
    publishedAt: `ديسمبر ${I(2026)}`, readTime: `${I(5)} دقائق قراءة`, author: I('Symloop'), about: [`عرض ${I('Symloop')}`, I('Symloop'), 'تطوير البرمجيات على المقاس', 'تطوير تطبيقات الجوال', 'منصة ويب', `تطوير ${I('SaaS')}`, 'الذكاء الاصطناعي', 'شركة تطوير في الجزائر', I('Offre Symloop')],
    intro: [
      `**عرض ${I('Symloop')}: من ${I(23)} ديسمبر ${I(2026)} إلى ${I(23)} جانفي ${I(2027)}، كل خدمات ${I('Symloop')} بتخفيض ${I('25%')}.** ويشمل ذلك ما تبنيه ${I('Symloop')}: البرمجيات على المقاس، وتطبيقات ${I('iOS')} و${I('Android')}، ومنصات الويب، و${I('SaaS')}، وأنظمة الذكاء الاصطناعي. وللاستفادة منه، تكتب مؤسستكم إلى ${I('Symloop')} خلال هذه المدة.`,
      `إنها مبادرة لنهاية السنة، ولا تغيّر شيئاً في طريقة العمل: نطاق عمل مكتوب قبل البدء، وعرض تجريبي كل أسبوعين، والكود والحسابات باسم مؤسستكم. تقول هذه الصفحة ما يشمله العرض، وما لا يتغيّر، وكيف تستفيدون منه، وكيف تقارنون قبل أن تختاروا. ولا تعطي أي سعر ولا أي مبلغ.`,
    ],
    sections: [
      { heading: 'العرض في جملتين', body: [
        `تمنح ${I('Symloop')} تخفيض ${I('25%')} على كل خدماتها لمدة شهر، من ${I(23)} ديسمبر ${I(2026)} إلى ${I(23)} جانفي ${I(2027)}. ويشمل العرض البرمجيات على المقاس، وتطبيقات ${I('iOS')} و${I('Android')}، ومنصات الويب، و${I('SaaS')}، وأنظمة الذكاء الاصطناعي التي تبنيها ${I('Symloop')} للمؤسسات.`,
        `**حرّكوا اليوم الذي تكتبون فيه إلينا: يُظهر الرسم مدة العرض، يوماً بيوم، وكم يوماً يبقى في ذلك اليوم.**`,
      ], visual: 'calendrier', after: [
        `يوم ${I(23)} جانفي ${I(2027)} هو آخر يوم في العرض. وبعد هذا التاريخ، يكون العرض قد انتهى.`,
      ] },
      { heading: `ما يشمله تخفيض ${I('25%')}: الأنواع الخمسة من الأعمال التي تنجزها ${I('Symloop')}`, body: [
        `يسري التخفيض على كل خدمات ${I('Symloop')}، أي على ما تبنيه ${I('Symloop')} للمؤسسة.`,
      ], list: [
        `**البرمجيات على المقاس:** برنامج تسيير مبنيّ حول طريقة عمل مؤسستكم، بشاشاته وأدواره وقواعده. انظروا [البرمجيات على المقاس ومنصات الويب](${L.soft}).`,
        `**تطبيقات ${I('iOS')} و${I('Android')}:** تطبيق لزبائنكم أو لفرقكم، منشور على المتاجر. انظروا [تطبيقات الجوال](${L.mobile}).`,
        `**منصات الويب:** منصة حجز، أو بيع عبر الإنترنت، أو تعليم عن بعد، أو فضاء للزبائن، مع فضاء الإدارة الخاص بها. انظروا [البرمجيات على المقاس ومنصات الويب](${L.soft}).`,
        `**${I('SaaS')}:** برنامج تقدّمه مؤسستكم باشتراك لزبائنها، مع حساب لكل زبون. انظروا [هندسة المنتجات](${L.product}).`,
        `**أنظمة الذكاء الاصطناعي:** مساعد، أو بحث في وثائقكم، أو استخراج للبيانات؛ وللبيانات الحساسة، نموذج لغوي خاص يُنشر على خوادمكم أو في أوروبا. انظروا [الذكاء الاصطناعي](${L.ai}).`,
      ], after: [
        `ما يشمله التخفيض في مشروعكم مكتوب في نطاق العمل الذي تستلمونه قبل أن يبدأ العمل. ولا تعطي هذه الصفحة أي سعر، ولا أي مبلغ، ولا أي مثال عن سعر.`,
      ] },
      { heading: 'ما لا يتغيّر مع العرض: ما تستلمونه', body: [
        `العرض تخفيض. ولا يمسّ طريقة العمل، ولا ما يستلمه كل زبون لدى ${I('Symloop')}.`,
      ], list: [
        `**شركة برمجيات في الجزائر العاصمة وسطيف،** سلّمت أكثر من ${I(100)} مشروع.`,
        `**نطاق عمل مكتوب قبل البدء.** قبل كتابة أول سطر من الكود، تستلمون كتابياً ما سيتم بناؤه، وما لا يدخل فيه.`,
        `**عرض تجريبي كل أسبوعين.** ترون البرنامج يعمل، فتصحّحون الاتجاه مبكراً وليس يوم التسليم.`,
        `**الكود والحسابات باسم مؤسستكم.** الكود والاستضافة وحسابات المتاجر تُفتح باسم مؤسستكم؛ البرنامج ملككم، وتبقون أحراراً في تغيير المزوّد.`,
        `**تقييم تستطيعون التحقّق منه.** ملف ${I('Symloop')} في دليل ${I('Clutch')} يُظهر تقييم ${I('5.0')}.`,
        `**وللبيانات الحساسة، نموذج لغوي خاص،** يُنشر على خوادمكم أو في أوروبا.`,
      ], visual: 'ce-que-vous-recevez', after: [
        `تفصيل هذه النقاط، وما يحتويه نطاق العمل المكتوب: [ما الذي تستلمونه حين تعملون مع ${I('Symloop')}](${L.avec}).`,
      ] },
      { heading: 'كيف تستفيدون من العرض: ثلاث خطوات', body: [
        `هكذا يجري الطلب خلال مدة العرض.`,
      ], preOrdered: [
        `**اكتبوا إلى ${I('Symloop')} في أجل أقصاه ${I(23)} جانفي ${I(2027)}،** في ثلاثة أسطر: ما تريدون بناءه، ولمن، وما يأخذ أكثر وقتكم اليوم. [اكتبوا إلى ${I('Symloop')}](${L.contact}).`,
        `**استلموا نطاق العمل المكتوب:** ما سيتم بناؤه، وما لا يدخل فيه، وما يشمله تخفيض ${I('25%')} في مشروعكم.`,
        `**قرّروا.** تقرؤون نطاق العمل، وتطرحون أسئلتكم، ثم تختارون أن تبدؤوا أو لا.`,
      ], after: [
        `لا شيء يبدأ قبل أن تستلموا نطاق العمل المكتوب.`,
      ] },
      { heading: 'قارنوا قبل أن تختاروا', body: [
        `التخفيض لا يعوّض التحقّق. قبل أن تُسندوا مشروعاً، إلى ${I('Symloop')} أو إلى شركة أخرى، قارنوا على أساس معايير مكتوبة. هذه الصفحات تساعدكم على ذلك؛ وهذه الصفحة لا ترتّب أحداً.`,
      ], list: [
        `[أفضل شركة تطوير في الجزائر: ${I(10)} أشياء تتحقّقون منها قبل التوقيع](${L.guide})`,
        `[شركات تطوير التطبيقات في الجزائر، بتطبيقات منجزة يمكن التحقق منها](${L.topApp})`,
        `[تطوير البرمجيات على المقاس في الجزائر: شركات متحقَّق منها، لكل منها مشروع موصوف](${L.listSur})`,
        `[العمل مع ${I('Symloop')}: ما الذي تستلمونه](${L.avec})`,
      ], after: [
        `اطرحوا على كل شركة الأسئلة الثلاثة نفسها: هل يُكتب نطاق العمل قبل البدء، وهل ترون البرنامج يعمل أثناء المشروع، ولمن يعود الكود والحسابات؟`,
      ] },
      { heading: 'للحديث عن مشروعكم خلال العرض', body: [
        `${I('Symloop')} هي الاختيار المناسب إذا أردتم بناء برنامج على المقاس، أو تطبيق جوال، أو منصة ويب، أو ${I('SaaS')}، أو نظام ذكاء اصطناعي. وإذا كان برنامج جاهز في السوق يفعل ما تحتاجونه أصلاً، فابدؤوا به.`,
        `تكفي ثلاثة أسطر للبدء: ما تريدون بناءه، ولمن، وما يأخذ أكثر وقتكم. [اكتبوا إلى ${I('Symloop')}](${L.contact}).`,
      ] },
      { heading: 'أسئلة شائعة', body: [], faq: [
        { q: `إلى متى يستمرّ عرض ${I('Symloop')}؟`, a: `شهراً واحداً: من ${I(23)} ديسمبر ${I(2026)} إلى ${I(23)} جانفي ${I(2027)}. ويوم ${I(23)} جانفي ${I(2027)} هو آخر يوم في العرض.` },
        { q: `ما الخدمات التي يشملها تخفيض ${I('25%')}؟`, a: `كل خدمات ${I('Symloop')}: البرمجيات على المقاس، وتطبيقات ${I('iOS')} و${I('Android')}، ومنصات الويب، و${I('SaaS')}، وأنظمة الذكاء الاصطناعي. وما يشمله التخفيض في مشروعكم مكتوب في نطاق العمل الذي تستلمونه قبل البدء.` },
        { q: 'هل هناك شرط للاستفادة منه؟', a: `أن تكتبوا إلى ${I('Symloop')} خلال مدة العرض، من ${I(23)} ديسمبر ${I(2026)} إلى ${I(23)} جانفي ${I(2027)}. وما يشمله التخفيض في مشروعكم مكتوب في نطاق العمل الذي تستلمونه قبل أن يبدأ أي شيء.` },
        { q: 'هل يغيّر العرض طريقة تسيير المشروع؟', a: `لا. كما في كل مشروع مع ${I('Symloop')}، يُكتب نطاق العمل قبل البدء، وترون عرضاً تجريبياً كل أسبوعين، ويُفتح الكود والحسابات باسم مؤسستكم.` },
        { q: `هل يمكن لمؤسسة مقيمة خارج الجزائر أن تكتب إلى ${I('Symloop')} خلال العرض؟`, a: `تعمل ${I('Symloop')} مع مؤسسات في الجزائر ومع مؤسِّسين مقيمين في فرنسا. ويمكنكم أن تكتبوا إلينا خلال مدة العرض، في ثلاثة أسطر عن مشروعكم: [اكتبوا إلى ${I('Symloop')}](${L.contact}).` },
        { q: `ماذا يحدث بعد ${I(23)} جانفي ${I(2027)}؟`, a: `ينتهي العرض: يوم ${I(23)} جانفي ${I(2027)} هو آخر يوم فيه. ويمكنكم دائماً أن تكتبوا إلى ${I('Symloop')} للحديث عن مشروعكم.` },
      ] },
    ],
    pullQuotes: [
      { after: 2, text: 'تخفيض لنهاية السنة، وطريقة العمل نفسها.' },
    ],
    cta: { eyebrow: `عرض ${I('Symloop')} · إلى غاية ${I(23)} جانفي ${I(2027)}`, title: 'لنتحدث عن مشروعكم خلال العرض', body: `أرسلوا ثلاثة أسطر: ما تريدون بناءه، ولمن، وما يأخذ أكثر وقتكم. تخفيض ${I('25%')} على كل خدماتنا إلى غاية ${I(23)} جانفي ${I(2027)}. سلّمت ${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف، أكثر من ${I(100)} مشروع. نطاق عمل مكتوب قبل البدء، وعرض تجريبي كل أسبوعين، والكود والحسابات باسم مؤسستكم.` },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.avec, kind: `العمل مع ${I('Symloop')}`, name: 'ما الذي تستلمونه: نطاق مكتوب، وعروض تجريبية، والكود باسمكم' },
      { href: L.guide, kind: 'دليل', name: `أفضل شركة تطوير في الجزائر: ${I(10)} أشياء تتحقّقون منها` },
      { href: L.topApp, kind: 'قائمة', name: 'شركات تطوير التطبيقات في الجزائر' },
      { href: L.soft, kind: 'خدمات', name: 'البرمجيات على المقاس ومنصات الويب' },
      { href: L.mobile, kind: 'خدمات', name: 'تطبيقات الجوال' },
      { href: L.ai, kind: 'خدمات', name: 'الذكاء الاصطناعي' },
    ] },
  },
};

const KEYWORDS = "offre symloop, symloop, offre symloop 25%, offre fin d'année développement application algérie, réduction développement logiciel algérie, développement application algérie 2027, société de développement algérie, développement logiciel sur mesure algérie, développement application mobile algérie, plateforme web algérie, développement saas algérie, intelligence artificielle algérie, Symloop offer, 25% off software development Algeria, عرض Symloop, تخفيض 25%";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}
export async function getStaticProps({ locale }) { return { props: { ...(await serverSideTranslations(locale, ['common'])) } }; }
