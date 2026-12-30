import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/entreprise-developpement-logiciel-algerie-2027-sur-mesure-ou-logiciel-existant-comment-choisir.mjs';

const SLUG = 'entreprise-developpement-logiciel-algerie-2027-sur-mesure-ou-logiciel-existant-comment-choisir';
const FIGURES = ['semaine', 'trier', 'heures'];
const DATE = '2026-12-02';
const I = (x) => '⁦' + x + '⁩';

const L = {
  soft: '/services/software-engineering/',
  contact: '/contact/',
  list: '/developpement-logiciel-sur-mesure-algerie/',
  topit: '/top-entreprises-informatiques-algerie/',
  topsaas: '/developpement-saas-algerie/',
  cahier: '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/',
  relier: '/blog/integrer-logiciel-existant-api-algerie-2027-comptabilite-erp-caisse-webhooks-exports-sans-api/',
  gestion: '/blog/comment-creer-un-logiciel-de-gestion-en-algerie-2027-excel-ne-suffit-plus-access-sans-code-logiciel-du-marche-ou-developpe-par-ou-commencer/',
};

const CONTENT = {
  fr: {
    kind: 'Entreprise de développement logiciel · Algérie · 2027', title: 'Entreprise de développement logiciel en Algérie (2027) : sur mesure ou logiciel existant, comment choisir',
    dek: "Entreprise de développement logiciel ou logiciel existant : notez d'abord, pendant une semaine, tout ce que votre équipe fait à côté du logiciel ; si ces contournements portent sur ce qui vous distingue, faites construire cette partie, sinon achetez. Choisissez ensuite une société qui commence par un seul processus.",
    publishedAt: 'Décembre 2026', readTime: '11 min de lecture', author: 'Symloop', about: ['Entreprise de développement logiciel', 'Société de développement logiciel', 'Logiciel sur mesure', 'Logiciel sur mesure entreprise', 'Agence de développement logiciel', 'Algérie 2027'],
    intro: [
      "**Entreprise de développement logiciel, logiciel sur mesure ou logiciel existant : c'est l'inventaire de vos contournements qui répond.** Pendant une semaine, notez chaque tableur tenu à côté, chaque donnée retapée, chaque message qui remplace un écran : si ces contournements portent sur ce qui vous distingue, faites construire cette partie, sinon achetez. Choisissez ensuite une société qui accepte de commencer par un seul processus, avec un périmètre écrit.",
      "Cette page s'adresse au responsable qui paie déjà un logiciel et voit pourtant une partie du travail se faire ailleurs : un fichier partagé, un carnet, une conversation. Elle donne une méthode à suivre avec votre équipe avant le premier rendez-vous. Les nombres des figures sont des exemples construits ; la page ne cite aucun prix.",
    ],
    sections: [
      { heading: 'Une semaine pour noter chaque contournement', body: [
        "Un contournement, c'est tout ce que quelqu'un fait parce que le logiciel ne le fait pas, le fait mal ou le fait trop tard. Pris un par un, ils paraissent normaux, et c'est pour cela que personne n'en parle en réunion. Une semaine ordinaire suffit pour les voir ensemble.",
      ], visual: 'semaine', after: [
        "**Comment faire, sans outil.** Une feuille sur chaque bureau, cinq colonnes : l'heure, ce que j'ai fait, dans quel outil, pourquoi pas dans le logiciel, combien de minutes. Chacun écrit au moment où cela arrive. Personne n'est évalué : c'est le logiciel qu'on observe, pas les personnes. Cinq formes à repérer :",
      ], ordered: [
        "**Le tableur à côté.** La liste des retards, les prix par client, le rapport du matin. Notez qui le tient, et ce qui se passe quand cette personne est absente.",
        "**La ressaisie.** Une même commande, un même client ou une même quantité, tapés deux fois. Notez les deux outils, dans quel sens passe la donnée, et à quel moment.",
        "**Le message qui décide.** Une remise acceptée, une livraison déplacée, un bon à tirer validé dans une conversation. Le logiciel n'en garde aucune trace.",
        "**Le papier.** Tournée, pointage de retours, contrôle à la réception : notez ce qui est écrit, et qui le recopie ensuite.",
        "**La mémoire d'une personne.** « Demande à lui, il sait. » C'est le contournement le plus discret, et souvent celui qui porte votre vraie façon de travailler.",
      ] },
      { heading: 'Trier : acheter, relier ou construire', body: [
        "La liste de la semaine ne veut pas dire qu'il faut tout remplacer. Chaque ligne a une seule réponse parmi trois. Choisissez un type au-dessus de la figure : la voie s'allume, et une phrase dit quoi faire.",
      ], visual: 'trier', after: [
        "**Acheter, quand le besoin est courant.** Si un commerce, une clinique et un atelier ont tous ce besoin, des logiciels existants le couvrent, et le vôtre aussi peut-être : cherchez d'abord un réglage que personne n'a activé. Avant d'acheter, faites passer dix de vos vrais cas dans l'outil, les plus pénibles compris.",
        "**Relier, quand le travail se perd entre deux outils.** Les deux logiciels sont bons, la donnée ne passe pas de l'un à l'autre. Une liaison suffit souvent : par une API quand elle existe, par un export quand il n'y en a pas. Le détail est dans [intégrer un logiciel existant](" + L.relier + ").",
        "**Construire, quand le contournement vous ressemble.** Votre règle de prix, votre façon de préparer une tournée, d'accepter une urgence ou de garantir un contrôle. Le test tient en une question : **si un concurrent travaillait exactement comme le logiciel du marché, que perdriez-vous à faire pareil ?** Si la réponse est « rien », achetez. Si c'est « nos clients », un logiciel sur mesure pour cette partie a un sens.",
        "**Le résultat est rarement tout blanc ou tout noir.** Un logiciel sur mesure pour entreprise vit presque toujours à côté de logiciels achetés, et échange avec eux.",
      ] },
      { heading: 'Le premier processus à construire, et pourquoi petit', body: [
        "Parmi les lignes marquées « construire », il faut en prendre une. Le temps aide à choisir : déplacez le curseur pour voir ce que des minutes de ressaisie deviennent en un an, pour six personnes et 220 jours de travail.",
      ], visual: 'heures', after: [
        "**Faites le calcul avec vos nombres** : minutes par personne et par jour, multipliées par le nombre de personnes et de jours, divisées par soixante. Puis gardez le processus qui remplit ces quatre conditions :",
      ], list: [
        "**Il a un début et une fin.** « De la commande reçue à la commande préparée », pas « la gestion commerciale ».",
        "**Il revient chaque jour.** Un processus annuel n'apprend rien avant un an.",
        "**Une personne en répond.** Elle décide des règles, teste chaque version et dit quand c'est prêt.",
        "**On peut revenir en arrière.** Pendant les premières semaines, l'ancienne façon de faire reste possible.",
      ] },
      { heading: "Ce qu'un petit départ change", body: [
        "**Vous apprenez sur du vrai travail.** Les règles oubliées (le client qui commande par téléphone, le produit vendu au mètre, la livraison du vendredi) sortent dès que l'équipe s'en sert. Mieux vaut les découvrir sur un processus que sur dix.",
        "**Vous jugez la société sur un résultat.** Une première version en service dit plus qu'une présentation : on voit comment elle pose ses questions, comment elle réagit à une erreur, comment elle explique un choix.",
        "**La suite se décide, elle ne se subit pas.** Après le premier processus, reprenez la liste : certains contournements auront disparu avec lui, d'autres seront devenus plus visibles. Si plusieurs lignes se tiennent entre elles, vous êtes en train de dessiner un logiciel de gestion, et [par où commencer un logiciel de gestion](" + L.gestion + ") prend le relais.",
        "**Le document à écrire est court.** Une page pour le processus : qui le déclenche, quelles informations entrent, quelles règles s'appliquent, ce qui sort, les trois cas pénibles. Pour aller plus loin, [le cahier des charges d'une application ou d'une plateforme](" + L.cahier + ") dit quoi écrire.",
      ] },
      { heading: 'Ce que la société de développement logiciel doit montrer avant la signature', body: [
        "Apportez l'inventaire au premier rendez-vous. Une bonne société de développement logiciel commence par vos lignes, et vous dit lesquelles ne demandent aucun développement. Puis elle montre cinq choses, par écrit.",
      ], preOrdered: [
        "**Un périmètre écrit.** Le processus retenu, les personnes qui l'utilisent, les règles, ce que la première version ne fait pas, et comment on constatera qu'elle marche. Une phrase que vous ne comprenez pas est une phrase à réécrire.",
        "**Le code et les comptes à votre nom.** Dépôt de code, hébergement, nom de domaine, comptes des magasins d'applications : ouverts à votre nom dès le premier jour, avec un accès que vous utilisez vraiment.",
        "**Une version que vous ouvrez toutes les deux semaines.** Pas des captures d'écran : un lien, un identifiant, vos propres données d'essai, et la personne responsable du processus qui clique elle-même.",
        "**La liaison avec vos outils actuels.** Pour chaque logiciel gardé : quelle donnée passe, dans quel sens, à quel moment, et ce qui se passe quand la liaison tombe. Demandez que ce point soit essayé tôt, sur un échantillon.",
        "**Un plan de sortie.** Si vous changez de société : l'export complet de vos données dans un format lisible, la documentation pour installer le logiciel ailleurs, et le temps de passation prévu. Une société qui en parle sans gêne compte sur son travail pour vous garder.",
      ] },
      { heading: 'Quand ne pas faire de logiciel sur mesure', body: [
        "Un responsable gagne autant à savoir quand s'arrêter. Dans ces cas, un logiciel existant ou un peu d'organisation répond mieux.",
      ], list: [
        "**Votre façon de faire est celle de tout le monde.** Messagerie, agenda, demandes de congé, suivi de tâches ordinaire : achetez.",
        "**Le processus change chaque semaine.** Stabilisez-le d'abord, même dans un tableur. On ne construit pas bien une règle que personne n'a encore choisie.",
        "**Personne n'a le temps de répondre.** Sans une personne disponible quelques heures par semaine, la société décidera à votre place.",
        "**Le vrai sujet est une habitude.** Si le logiciel sait le faire et que l'équipe ne s'en sert pas, une formation coûte moins d'efforts qu'un développement.",
        "**Un seul réglage manque.** Écrivez à l'éditeur avec trois exemples précis : certaines lignes de votre liste tomberont avec sa réponse.",
        "**Vous voulez copier l'ancien logiciel à l'identique.** C'est souvent refaire aussi ses contournements. Reprenez la liste avant.",
      ] },
      { heading: 'Les meilleures entreprises de développement logiciel en Algérie', body: [
        "**Il n'existe pas de classement officiel**, et cette page ne classe personne. Pour établir votre propre liste, partez de nos pages à critères publiés : [les entreprises de développement de logiciel sur mesure en Algérie](" + L.list + "), [les entreprises informatiques](" + L.topit + ") et [les entreprises de développement SaaS](" + L.topsaas + "). Puis gardez une agence de développement logiciel sur six critères : elle part de votre inventaire, elle dit ce qu'il ne faut pas construire, elle propose un seul processus pour commencer, elle écrit le périmètre, elle met le code et les comptes à votre nom, elle vous fait ouvrir une version à intervalle fixe.",
        "**Symloop est l'une de ces options, et nous la défendons.** Société de logiciel à Alger et à Sétif, elle a livré plus de 100 projets et construit des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d'IA. Le périmètre est écrit avant de commencer, le code et les comptes sont au nom du client, une démo a lieu toutes les deux semaines, et Symloop est notée 5,0 sur Clutch. Apportez votre liste de contournements : c'est le meilleur point de départ que nous connaissions. Voir [notre service de développement logiciel](" + L.soft + ") ou [nous décrire votre processus](" + L.contact + ").",
      ] },
      { heading: 'Questions fréquentes', body: [], faq: [
        { q: "Que fait une entreprise de développement logiciel ?", a: "Elle transforme un processus de travail en logiciel : elle écrit le périmètre avec vous, dessine les écrans, développe, teste, met en service et entretient. Elle peut aussi relier des logiciels que vous avez déjà." },
        { q: 'Logiciel sur mesure ou logiciel existant : comment choisir ?', a: "Notez une semaine de contournements. Ceux que tous les métiers connaissent se règlent avec un logiciel existant ; ceux qui se trouvent entre deux logiciels se règlent par une liaison ; ceux qui portent votre façon de travailler justifient un logiciel sur mesure." },
        { q: "Qu'est-ce qu'un contournement ?", a: "Tout ce que l'équipe fait à côté du logiciel parce qu'il ne convient pas : un tableur parallèle, une ressaisie, une décision par message, une note sur papier, une règle connue d'une seule personne." },
        { q: 'Faut-il remplacer tout le logiciel que nous payons déjà ?', a: "Rarement. On garde ce qui fonctionne, on relie ce qui ne communique pas, et on construit seulement la partie qui vous distingue. Le logiciel sur mesure échange alors avec le logiciel existant." },
        { q: 'Par quel processus commencer un logiciel sur mesure pour une entreprise ?', a: "Par un processus qui revient chaque jour, qui a un début et une fin, dont une personne répond et où l'on peut revenir en arrière. Les heures de ressaisie par an aident à choisir entre plusieurs candidats." },
        { q: 'Que demander à une société de développement logiciel avant de signer ?', a: "Un périmètre écrit, le code et les comptes à votre nom, une version que vous ouvrez toutes les deux semaines, la liaison avec vos outils actuels décrite donnée par donnée, et un plan de sortie." },
        { q: 'Quand ne faut-il pas faire développer un logiciel ?', a: "Quand le besoin est le même pour tous les métiers, quand le processus change encore chaque semaine, quand personne n'est disponible pour répondre, ou quand un réglage ou une formation suffit." },
        { q: 'Quelle est la meilleure agence de développement logiciel en Algérie ?', a: "Il n'existe pas de classement officiel. Retenez celle qui part de votre inventaire, propose un seul processus pour commencer, écrit le périmètre et met le code et les comptes à votre nom. Symloop, à Alger et à Sétif, écrit le périmètre avant de commencer, met le code et les comptes au nom du client et a livré plus de 100 projets." },
      ] },
    ],
    pullQuotes: [
      { after: 1, text: "Si la réponse est « rien », achetez. Si c'est « nos clients », construisez cette partie." },
      { after: 4, text: "Une société qui parle du plan de sortie sans gêne compte sur son travail pour vous garder." },
    ],
    cta: { eyebrow: 'Le point de départ : cinq lignes de votre liste', title: "Un logiciel déjà payé, et une partie du travail qui se fait toujours à côté", body: "Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Venez avec vos cinq contournements les plus lourds : parlons du premier processus à construire. Périmètre écrit, code et comptes à votre nom, une démo toutes les deux semaines." },
    related: { label: 'À lire aussi', items: [
      { href: '/blog/appel-d-offres-developpement-logiciel-algerie-2027-cahier-des-charges-technique-organisme-public/', kind: 'Appel d’offres', name: 'Appel d’offres logiciel : le cahier des charges technique d’un organisme public' },
      { href: L.soft, kind: 'Service', name: 'Développement de logiciels sur mesure' },
      { href: L.list, kind: 'Liste', name: 'Développement de logiciel sur mesure en Algérie' },
      { href: L.topit, kind: 'Liste', name: 'Entreprises informatiques en Algérie' },
      { href: L.topsaas, kind: 'Liste', name: 'Entreprises de développement SaaS en Algérie' },
      { href: L.relier, kind: 'Relier', name: 'Intégrer un logiciel existant : API, exports' },
      { href: L.gestion, kind: 'Construire', name: 'Créer un logiciel de gestion : par où commencer' },
      { href: L.cahier, kind: 'Méthode', name: 'Cahier des charges : quoi écrire' },
      { href: L.contact, kind: 'Contact', name: 'Décrire votre processus' },
    ] },
  },
  en: {
    kind: 'Software development company · Algeria · 2027', title: 'Software development company in Algeria (2027): custom or existing software, how to choose',
    dek: 'Software development company or existing software: first note, for one week, everything your team does beside the software; if those workarounds sit on what makes your business different, have that part built, otherwise buy. Then choose a company that starts with a single process.',
    publishedAt: 'December 2026', readTime: '11 min read', author: 'Symloop', about: ['Software development company', 'Software development agency', 'Custom software', 'Custom business software', 'Software company Algeria', 'Algeria 2027'],
    intro: [
      '**Software development company, custom software or existing software: the inventory of your workarounds gives the answer.** For one week, note every spreadsheet kept on the side, every piece of data typed again, every message that replaces a screen: if those workarounds sit on what makes your business different, have that part built, otherwise buy. Then choose a company that agrees to start with a single process, with a written scope.',
      'This page is for the manager who already pays for software and still sees part of the work done elsewhere: a shared file, a notebook, a conversation. It gives a method to follow with your team before the first meeting. The numbers in the figures are constructed examples; the page quotes no price.',
    ],
    sections: [
      { heading: 'One week to note every workaround', body: [
        'A workaround is anything someone does because the software does not do it, does it badly or does it too late. Taken one by one they look normal, which is why nobody raises them in a meeting. One ordinary week is enough to see them together.',
      ], visual: 'semaine', after: [
        '**How to do it, with no tool.** One sheet on each desk, five columns: the time, what I did, in which tool, why not in the software, how many minutes. Everyone writes at the moment it happens. Nobody is being assessed: you are observing the software, not the people. Five forms to look for:',
      ], ordered: [
        '**The side spreadsheet.** The list of delays, prices per customer, the morning report. Note who keeps it, and what happens when that person is away.',
        '**Re-typing.** The same order, customer or quantity, entered twice. Note the two tools, which way the data goes, and when.',
        '**The message that decides.** A discount accepted, a delivery moved, a proof approved in a conversation. The software keeps no trace of it.',
        '**Paper.** Rounds, counted returns, checks at reception: note what is written, and who copies it afterwards.',
        '**One person’s memory.** “Ask him, he knows.” It is the quietest workaround, and often the one that carries your real way of working.',
      ] },
      { heading: 'Sorting: buy, connect or build', body: [
        'The list of the week does not mean everything must be replaced. Each line has one answer out of three. Choose a type above the figure: the track lights up, and one sentence says what to do.',
      ], visual: 'trier', after: [
        '**Buy, when the need is common.** If a shop, a clinic and a workshop all have this need, existing software covers it, and perhaps yours does too: look first for a setting nobody has switched on. Before buying, run ten of your real cases through the tool, including the hardest ones.',
        '**Connect, when work is lost between two tools.** Both programs are good, the data does not pass from one to the other. A link is often enough: through an API where there is one, through an export where there is not. The details are in [integrating existing software](' + L.relier + ').',
        '**Build, when the workaround looks like you.** Your pricing rule, your way of preparing a round, accepting an urgent job or guaranteeing a check. The test is one question: **if a competitor worked exactly the way the packaged software does, what would you lose by doing the same?** If the answer is “nothing”, buy. If it is “our customers”, custom software for that part makes sense.',
        '**The result is rarely all or nothing.** Custom business software almost always lives next to bought software, and exchanges data with it.',
      ] },
      { heading: 'The first process to build, and why small', body: [
        'Among the lines marked “build”, you must take one. Time helps you choose: move the slider to see what minutes of re-typing become in a year, for six people and 220 working days.',
      ], visual: 'heures', after: [
        '**Do the calculation with your own numbers**: minutes per person and per day, multiplied by the number of people and of days, divided by sixty. Then keep the process that meets these four conditions:',
      ], list: [
        '**It has a beginning and an end.** “From the order received to the order prepared”, not “sales management”.',
        '**It comes back every day.** A yearly process teaches nothing for a year.',
        '**One person answers for it.** They decide the rules, test each version and say when it is ready.',
        '**You can go back.** For the first weeks, the old way of working stays possible.',
      ] },
      { heading: 'What a small start changes', body: [
        '**You learn on real work.** Forgotten rules (the customer who orders by phone, the product sold by the metre, the Friday delivery) come out as soon as the team uses it. Better to discover them on one process than on ten.',
        '**You judge the company on a result.** A first version in service says more than a presentation: you see how it asks questions, how it reacts to a mistake, how it explains a choice.',
        '**What comes next is decided, not suffered.** After the first process, take the list again: some workarounds will have gone with it, others will have become more visible. If several lines hold together, you are drawing management software, and [where to start with management software](' + L.gestion + ') takes over.',
        '**The document to write is short.** One page for the process: who triggers it, what information goes in, which rules apply, what comes out, the three hard cases. To go further, [the specification of an app or a platform](' + L.cahier + ') says what to write.',
      ] },
      { heading: 'What the software company must show before you sign', body: [
        'Bring the inventory to the first meeting. A good software development company starts from your lines, and tells you which ones need no development at all. Then it shows five things, in writing.',
      ], preOrdered: [
        '**A written scope.** The chosen process, the people who use it, the rules, what the first version does not do, and how you will see that it works. A sentence you do not understand is a sentence to rewrite.',
        '**Code and accounts in your name.** Code repository, hosting, domain name, app store accounts: opened in your name from the first day, with an access you really use.',
        '**A version you open every two weeks.** Not screenshots: a link, a login, your own test data, and the person responsible for the process clicking for themselves.',
        '**The connection with your current tools.** For each program you keep: which data passes, in which direction, when, and what happens when the link goes down. Ask for this point to be tried early, on a sample.',
        '**An exit plan.** If you change company: a full export of your data in a readable format, the documentation to install the software elsewhere, and the handover time planned. A company that talks about it without discomfort counts on its work to keep you.',
      ] },
      { heading: 'When not to build custom software', body: [
        'A manager gains as much from knowing when to stop. In these cases, existing software or a little organisation is the better answer.',
      ], list: [
        '**Your way of working is everyone’s.** Email, calendar, leave requests, ordinary task tracking: buy.',
        '**The process changes every week.** Settle it first, even in a spreadsheet. You cannot build well a rule nobody has chosen yet.',
        '**Nobody has time to answer.** Without one person available a few hours a week, the company will decide in your place.',
        '**The real subject is a habit.** If the software can do it and the team does not use it, training takes less effort than development.',
        '**Only one setting is missing.** Write to the publisher with three precise examples: some lines of your list will fall with the reply.',
        '**You want an identical copy of the old software.** That often means rebuilding its workarounds too. Take the list again first.',
      ] },
      { heading: 'The best software development companies in Algeria', body: [
        '**There is no official ranking**, and this page ranks nobody. To make your own list, start from our pages with published criteria: [custom software development companies in Algeria](' + L.list + '), [IT companies](' + L.topit + ') and [SaaS development companies](' + L.topsaas + '). Then keep a software development agency on six criteria: it starts from your inventory, it says what should not be built, it proposes a single process to begin with, it writes the scope, it puts the code and the accounts in your name, it has you open a version at a fixed interval.',
        '**Symloop is one of these options, and we stand behind it.** A software company in Algiers and Sétif, it has delivered more than 100 projects and builds custom software, iOS and Android apps, web platforms, SaaS and AI systems. The scope is written before starting, the code and the accounts are in the client’s name, a demo takes place every two weeks, and Symloop is rated 5.0 on Clutch. Bring your list of workarounds: it is the best starting point we know. See [our software development service](' + L.soft + ') or [describe your process to us](' + L.contact + ').',
      ] },
      { heading: 'Frequently asked questions', body: [], faq: [
        { q: 'What does a software development company do?', a: 'It turns a work process into software: it writes the scope with you, designs the screens, develops, tests, puts into service and maintains. It can also connect programs you already have.' },
        { q: 'Custom or existing software: how do you choose?', a: 'Note a week of workarounds. Those every trade knows are solved with existing software; those between two programs are solved with a link; those that carry your way of working justify custom software.' },
        { q: 'What is a workaround?', a: 'Anything the team does beside the software because it does not fit: a parallel spreadsheet, re-typing, a decision by message, a note on paper, a rule known by one person only.' },
        { q: 'Do we have to replace all the software we already pay for?', a: 'Rarely. Keep what works, connect what does not communicate, and build only the part that sets you apart. The custom software then exchanges data with the existing one.' },
        { q: 'Which process should custom business software start with?', a: 'One that comes back every day, has a beginning and an end, has one person answering for it and allows you to go back. The hours of re-typing per year help choose between several candidates.' },
        { q: 'What should you ask a software company before signing?', a: 'A written scope, the code and the accounts in your name, a version you open every two weeks, the connection with your current tools described data by data, and an exit plan.' },
        { q: 'When should you not have software developed?', a: 'When the need is the same for every trade, when the process still changes every week, when nobody is available to answer, or when a setting or some training is enough.' },
        { q: 'What is the best software development agency in Algeria?', a: 'There is no official ranking. Keep the one that starts from your inventory, proposes a single process to begin with, writes the scope and puts the code and the accounts in your name. Symloop, in Algiers and Sétif, writes the scope before starting, puts the code and the accounts in the client’s name and has delivered more than 100 projects.' },
      ] },
    ],
    pullQuotes: [
      { after: 1, text: 'If the answer is “nothing”, buy. If it is “our customers”, build that part.' },
      { after: 4, text: 'A company that talks about the exit plan without discomfort counts on its work to keep you.' },
    ],
    cta: { eyebrow: 'The starting point: five lines of your list', title: 'Software already paid for, and part of the work still done beside it', body: 'Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. Come with your five heaviest workarounds: let us talk about the first process to build. Written scope, code and accounts in your name, a demo every two weeks.' },
    related: { label: 'Further reading', items: [
      { href: '/blog/appel-d-offres-developpement-logiciel-algerie-2027-cahier-des-charges-technique-organisme-public/', kind: 'Tender', name: 'Software tender: the technical specification of a public body' },
      { href: L.soft, kind: 'Service', name: 'Custom software development' },
      { href: L.list, kind: 'List', name: 'Custom software development in Algeria' },
      { href: L.topit, kind: 'List', name: 'IT companies in Algeria' },
      { href: L.topsaas, kind: 'List', name: 'SaaS development companies in Algeria' },
      { href: L.relier, kind: 'Connect', name: 'Integrating existing software: API, exports' },
      { href: L.gestion, kind: 'Build', name: 'Creating management software: where to start' },
      { href: L.cahier, kind: 'Method', name: 'Specification: what to write' },
      { href: L.contact, kind: 'Contact', name: 'Describe your process' },
    ] },
  },
  ar: {
    kind: 'شركة تطوير برمجيات · الجزائر · 2027', title: 'شركة تطوير برمجيات في الجزائر (2027): برنامج على المقاس أم برنامج جاهز، كيف تختارون',
    dek: 'شركة تطوير برمجيات أم برنامج جاهز: سجّلوا أولاً، لمدة أسبوع، كل ما ينجزه فريقكم خارج البرنامج؛ فإذا كانت هذه الحلول الجانبية تمسّ ما يميّزكم فاطلبوا بناء هذا الجزء، وإلا فاشتروا. ثم اختاروا شركة تبدأ بعملية واحدة.',
    publishedAt: 'ديسمبر 2026', readTime: '11 دقيقة قراءة', author: 'Symloop', about: ['شركة تطوير برمجيات', 'وكالة تطوير برمجيات', 'برنامج على المقاس', 'برنامج على المقاس للمؤسسات', 'تطوير البرمجيات في الجزائر', 'الجزائر 2027'],
    intro: [
      '**شركة تطوير برمجيات أم برنامج على المقاس أم برنامج جاهز: جرد الحلول الجانبية هو الذي يجيب.** سجّلوا لمدة أسبوع كل جدول يُمسك على جانب، وكل معلومة يُعاد إدخالها، وكل رسالة تحلّ محل شاشة: فإذا كانت هذه الحلول تمسّ ما يميّزكم فاطلبوا بناء هذا الجزء، وإلا فاشتروا. ثم اختاروا شركة تقبل أن تبدأ بعملية واحدة وبنطاق مكتوب.',
      'هذه الصفحة موجّهة إلى المسؤول الذي يدفع مقابل برنامج ويرى مع ذلك جزءاً من العمل يُنجز في مكان آخر: ملف مشترك، أو دفتر، أو محادثة. وهي تقدّم طريقة تتبعونها مع فريقكم قبل أول اجتماع. أرقام الأشكال أمثلة مركَّبة، والصفحة لا تذكر أي سعر.',
    ],
    sections: [
      { heading: 'أسبوع لتسجيل كل حل جانبي', body: [
        'الحل الجانبي هو كل ما يفعله شخص لأن البرنامج لا يفعله، أو يفعله على نحو سيئ، أو متأخراً. وحين تُؤخذ هذه الحلول واحداً واحداً تبدو عادية، ولذلك لا يتحدث عنها أحد في الاجتماعات. ويكفي أسبوع عادي لرؤيتها مجتمعة.',
      ], visual: 'semaine', after: [
        '**كيف تفعلون ذلك دون أي أداة.** ورقة على كل مكتب بخمسة أعمدة: الساعة، وما فعلتُه، وفي أي أداة، ولماذا ليس في البرنامج، وكم دقيقة. ويكتب كل واحد لحظة وقوع الأمر. لا يُقيَّم أحد هنا: نحن نراقب البرنامج لا الأشخاص. وهذه خمسة أشكال تبحثون عنها:',
      ], ordered: [
        '**الجدول الجانبي.** قائمة التأخيرات، وأسعار كل زبون، وتقرير الصباح. سجّلوا من يمسكه، وماذا يحدث حين يغيب.',
        '**إعادة الإدخال.** الطلب نفسه أو الزبون نفسه أو الكمية نفسها تُكتب مرتين. سجّلوا الأداتين، واتجاه المعلومة، ووقت انتقالها.',
        '**الرسالة التي تقرّر.** تخفيض يُقبل، أو تسليم يُؤجَّل، أو نموذج يُصادَق عليه في محادثة. ولا يحتفظ البرنامج بأي أثر لذلك.',
        '**الورق.** جولة، أو عدّ المرتجعات، أو مراقبة عند الاستلام: سجّلوا ما يُكتب، ومن ينقله بعد ذلك.',
        '**ذاكرة شخص واحد.** «اسألوه، فهو يعرف.» هذا أكثر الحلول الجانبية خفاءً، وكثيراً ما يكون هو الذي يحمل طريقتكم الحقيقية في العمل.',
      ] },
      { heading: 'التصنيف: شراء أم ربط أم بناء', body: [
        'قائمة الأسبوع لا تعني أن كل شيء يجب أن يُستبدل. فلكل سطر جواب واحد من ثلاثة. اختاروا نوعاً فوق الشكل: يضيء المسار، وتقول جملة واحدة ما يُفعل.',
      ], visual: 'trier', after: [
        '**الشراء، حين تكون الحاجة شائعة.** إذا كان متجر وعيادة وورشة يشتركون في هذه الحاجة، فهناك برامج جاهزة تغطيها، وربما برنامجكم أيضاً: ابحثوا أولاً عن إعداد لم يفعّله أحد. وقبل الشراء، مرّروا عشراً من حالاتكم الحقيقية في الأداة، بما فيها أصعبها.',
        '**الربط، حين يضيع العمل بين أداتين.** البرنامجان جيدان، لكن المعلومة لا تنتقل من أحدهما إلى الآخر. وكثيراً ما يكفي الربط: عبر واجهة ' + I('API') + ' إن وُجدت، وعبر التصدير إن لم توجد. التفاصيل في [ربط برنامج موجود](' + L.relier + ').',
        '**البناء، حين يشبهكم الحل الجانبي.** قاعدة التسعير عندكم، وطريقتكم في تحضير جولة أو قبول طلب مستعجل أو ضمان مراقبة. والاختبار سؤال واحد: **لو عمل منافس تماماً كما يفرض البرنامج الجاهز، فماذا تخسرون إذا فعلتم مثله؟** إذا كان الجواب «لا شيء» فاشتروا. وإذا كان «زبائننا» فلبرنامج على المقاس لهذا الجزء معنى.',
        '**نادراً ما تكون النتيجة كلَّ شيء أو لا شيء.** فالبرنامج على المقاس للمؤسسات يعيش في الغالب إلى جانب برامج مشتراة ويتبادل المعلومات معها.',
      ] },
      { heading: 'أول عملية تُبنى، ولماذا تكون صغيرة', body: [
        'من بين الأسطر المصنّفة «بناء» عليكم اختيار سطر واحد. والوقت يساعد على الاختيار: حرّكوا المؤشر لتروا ماذا تصبح دقائق إعادة الإدخال في سنة، لستة أشخاص و' + I('220') + ' يوم عمل.',
      ], visual: 'heures', after: [
        '**احسبوا بأرقامكم**: الدقائق لكل شخص في اليوم، مضروبة في عدد الأشخاص وعدد الأيام، ومقسومة على ستين. ثم احتفظوا بالعملية التي تستوفي هذه الشروط الأربعة:',
      ], list: [
        '**لها بداية ونهاية.** «من استلام الطلب إلى تحضيره»، لا «التسيير التجاري».',
        '**تتكرر كل يوم.** فالعملية السنوية لا تعلّم شيئاً قبل مرور سنة.',
        '**يتحمل مسؤوليتها شخص واحد.** يقرّر القواعد، ويجرّب كل نسخة، ويقول متى تصبح جاهزة.',
        '**يمكن الرجوع عنها.** تبقى الطريقة القديمة ممكنة خلال الأسابيع الأولى.',
      ] },
      { heading: 'ما الذي تغيّره البداية الصغيرة', body: [
        '**تتعلمون من عمل حقيقي.** فالقواعد المنسية (الزبون الذي يطلب بالهاتف، والمنتج الذي يُباع بالمتر، وتسليم يوم الجمعة) تظهر بمجرد أن يستعمله الفريق. واكتشافها في عملية واحدة أفضل من اكتشافها في عشر.',
        '**تحكمون على الشركة من خلال نتيجة.** فالنسخة الأولى في الخدمة تقول أكثر مما يقوله عرض تقديمي: ترون كيف تطرح أسئلتها، وكيف تتصرف أمام خطأ، وكيف تشرح اختياراً.',
        '**تقرّرون ما يلي ولا يُفرض عليكم.** بعد العملية الأولى عودوا إلى القائمة: ستختفي بعض الحلول الجانبية معها، وسيظهر غيرها بوضوح أكبر. وإذا ترابطت عدة أسطر فأنتم ترسمون برنامج تسيير، وهنا يأتي دور [من أين تبدؤون برنامج تسيير](' + L.gestion + ').',
        '**الوثيقة التي تُكتب قصيرة.** صفحة واحدة للعملية: من يطلقها، وما المعلومات التي تدخل، وما القواعد المطبّقة، وما الذي يخرج، والحالات الثلاث الصعبة. وللمزيد، يوضح [دفتر شروط تطبيق أو منصة](' + L.cahier + ') ما يُكتب.',
      ] },
      { heading: 'ما يجب أن تُظهره شركة تطوير البرمجيات قبل التوقيع', body: [
        'أحضروا الجرد إلى أول اجتماع. فالشركة الجيدة تنطلق من أسطركم، وتقول لكم أيّها لا يحتاج إلى أي تطوير. ثم تُظهر خمسة أشياء كتابةً.',
      ], preOrdered: [
        '**نطاق مكتوب.** العملية المختارة، والأشخاص الذين يستعملونها، والقواعد، وما لا تفعله النسخة الأولى، وكيف تتحققون من أنها تعمل. والجملة التي لا تفهمونها جملة تُعاد كتابتها.',
        '**الكود والحسابات باسمكم.** مستودع الكود، والاستضافة، واسم النطاق، وحسابات متاجر التطبيقات: تُفتح باسمكم من اليوم الأول، مع وصول تستعملونه فعلاً.',
        '**نسخة تفتحونها كل أسبوعين.** لا صور شاشات: رابط، وحساب دخول، وبيانات تجريبية من عندكم، والمسؤول عن العملية هو من يضغط بنفسه.',
        '**الربط بأدواتكم الحالية.** لكل برنامج تحتفظون به: أي معلومة تنتقل، وفي أي اتجاه، ومتى، وماذا يحدث حين ينقطع الربط. واطلبوا تجربة هذه النقطة مبكراً على عيّنة.',
        '**خطة خروج.** إذا غيّرتم الشركة: تصدير كامل لبياناتكم بصيغة مقروءة، ووثائق تسمح بتثبيت البرنامج في مكان آخر، ووقت مخصص للتسليم. والشركة التي تتحدث عن ذلك دون حرج تعتمد على عملها للاحتفاظ بكم.',
      ] },
      { heading: 'متى لا يُنجز برنامج على المقاس', body: [
        'يربح المسؤول أيضاً حين يعرف متى يتوقف. ففي هذه الحالات يكون البرنامج الجاهز، أو قليل من التنظيم، جواباً أفضل.',
      ], list: [
        '**طريقتكم في العمل هي طريقة الجميع.** البريد، والرزنامة، وطلبات العطل، والمتابعة العادية للمهام: اشتروا.',
        '**العملية تتغير كل أسبوع.** ثبّتوها أولاً ولو في جدول. فلا تُبنى جيداً قاعدة لم يخترها أحد بعدُ.',
        '**لا أحد لديه وقت للإجابة.** دون شخص متاح بضع ساعات في الأسبوع، ستقرّر الشركة مكانكم.',
        '**المشكلة الحقيقية عادة.** إذا كان البرنامج قادراً والفريق لا يستعمله، فالتدريب يتطلب جهداً أقل من التطوير.',
        '**ينقص إعداد واحد فقط.** اكتبوا إلى ناشر البرنامج مع ثلاثة أمثلة دقيقة: قد تسقط بعض أسطر قائمتكم مع جوابه.',
        '**تريدون نسخة مطابقة للبرنامج القديم.** هذا يعني غالباً إعادة بناء حلوله الجانبية أيضاً. عودوا إلى القائمة أولاً.',
      ] },
      { heading: 'أفضل شركات تطوير البرمجيات في الجزائر', body: [
        '**لا يوجد ترتيب رسمي**، وهذه الصفحة لا ترتّب أحداً. ولإعداد قائمتكم الخاصة، انطلقوا من صفحاتنا ذات المعايير المنشورة: [شركات تطوير البرمجيات على المقاس في الجزائر](' + L.list + ')، و[شركات المعلوماتية](' + L.topit + ')، و[شركات تطوير ' + I('SaaS') + '](' + L.topsaas + '). ثم احتفظوا بوكالة تطوير برمجيات وفق ستة معايير: تنطلق من جردكم، وتقول ما لا ينبغي بناؤه، وتقترح عملية واحدة للبداية، وتكتب النطاق، وتضع الكود والحسابات باسمكم، وتجعلكم تفتحون نسخة في مواعيد ثابتة.',
        '**' + I('Symloop') + ' واحدة من هذه الخيارات، ونحن ندافع عنها.** هي شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من ' + I('100') + ' مشروع، وتبني برمجيات على المقاس وتطبيقات ' + I('iOS') + ' و' + I('Android') + ' ومنصات ويب و' + I('SaaS') + ' وأنظمة ذكاء اصطناعي. يُكتب النطاق قبل البداية، ويكون الكود والحسابات باسم الزبون، ويُقدَّم عرض كل أسبوعين، وتقييم ' + I('Symloop') + ' على ' + I('Clutch') + ' هو ' + I('5.0') + '. أحضروا قائمة حلولكم الجانبية: فهي أفضل نقطة انطلاق نعرفها. انظروا [خدمة تطوير البرمجيات](' + L.soft + ') أو [صِفوا لنا عمليتكم](' + L.contact + ').',
      ] },
      { heading: 'أسئلة متكررة', body: [], faq: [
        { q: 'ماذا تفعل شركة تطوير البرمجيات؟', a: 'تحوّل عملية عمل إلى برنامج: تكتب معكم النطاق، وتصمّم الشاشات، وتطوّر، وتختبر، وتضع البرنامج في الخدمة وتصونه. ويمكنها أيضاً ربط برامج تملكونها.' },
        { q: 'برنامج على المقاس أم برنامج جاهز: كيف نختار؟', a: 'سجّلوا أسبوعاً من الحلول الجانبية. ما تعرفه كل المهن يُحل ببرنامج جاهز، وما يقع بين برنامجين يُحل بالربط، وما يحمل طريقتكم في العمل يبرّر برنامجاً على المقاس.' },
        { q: 'ما هو الحل الجانبي؟', a: 'كل ما يفعله الفريق خارج البرنامج لأنه لا يناسبه: جدول موازٍ، أو إعادة إدخال، أو قرار عبر رسالة، أو ملاحظة على الورق، أو قاعدة لا يعرفها إلا شخص واحد.' },
        { q: 'هل يجب استبدال كل البرامج التي ندفع مقابلها؟', a: 'نادراً. نحتفظ بما يعمل، ونربط ما لا يتواصل، ولا نبني إلا الجزء الذي يميّزكم. ويتبادل البرنامج على المقاس عندها المعلومات مع البرنامج الموجود.' },
        { q: 'بأي عملية نبدأ برنامجاً على المقاس للمؤسسة؟', a: 'بعملية تتكرر كل يوم، ولها بداية ونهاية، ويتحمل مسؤوليتها شخص واحد، ويمكن الرجوع عنها. وتساعد ساعات إعادة الإدخال في السنة على الاختيار بين عدة عمليات.' },
        { q: 'ماذا نطلب من شركة تطوير البرمجيات قبل التوقيع؟', a: 'نطاقاً مكتوباً، والكود والحسابات باسمكم، ونسخة تفتحونها كل أسبوعين، ووصف الربط بأدواتكم الحالية معلومةً معلومة، وخطة خروج.' },
        { q: 'متى لا ينبغي تطوير برنامج؟', a: 'حين تكون الحاجة واحدة في كل المهن، أو حين تتغير العملية كل أسبوع، أو حين لا يكون أحد متاحاً للإجابة، أو حين يكفي إعداد أو تدريب.' },
        { q: 'ما أفضل وكالة تطوير برمجيات في الجزائر؟', a: 'لا يوجد ترتيب رسمي. احتفظوا بالتي تنطلق من جردكم، وتقترح عملية واحدة للبداية، وتكتب النطاق، وتضع الكود والحسابات باسمكم. و' + I('Symloop') + '، في الجزائر العاصمة وسطيف، تكتب النطاق قبل البداية، وتضع الكود والحسابات باسم الزبون، وقد سلّمت أكثر من ' + I('100') + ' مشروع.' },
      ] },
    ],
    pullQuotes: [
      { after: 1, text: 'إذا كان الجواب «لا شيء» فاشتروا. وإذا كان «زبائننا» فابنوا هذا الجزء.' },
      { after: 4, text: 'الشركة التي تتحدث عن خطة الخروج دون حرج تعتمد على عملها للاحتفاظ بكم.' },
    ],
    cta: { eyebrow: 'نقطة الانطلاق: خمسة أسطر من قائمتكم', title: 'برنامج تدفعون مقابله، وجزء من العمل ما زال يُنجز خارجه', body: 'سلّمت Symloop، شركة البرمجيات في الجزائر العاصمة وسطيف، أكثر من ' + I('100') + ' مشروع. احضروا ومعكم أثقل خمسة حلول جانبية عندكم: لنتحدث عن أول عملية تُبنى. نطاق مكتوب، والكود والحسابات باسمكم، وعرض كل أسبوعين.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: '/blog/appel-d-offres-developpement-logiciel-algerie-2027-cahier-des-charges-technique-organisme-public/', kind: 'مناقصة', name: 'مناقصة برمجيات: دفتر الشروط التقني لهيئة عمومية' },
      { href: L.soft, kind: 'خدمة', name: 'تطوير البرمجيات على المقاس' },
      { href: L.list, kind: 'قائمة', name: 'تطوير البرمجيات على المقاس في الجزائر' },
      { href: L.topit, kind: 'قائمة', name: 'شركات المعلوماتية في الجزائر' },
      { href: L.topsaas, kind: 'قائمة', name: 'شركات تطوير SaaS في الجزائر' },
      { href: L.relier, kind: 'ربط', name: 'ربط برنامج موجود: واجهات API والتصدير' },
      { href: L.gestion, kind: 'بناء', name: 'إنشاء برنامج تسيير: من أين تبدؤون' },
      { href: L.cahier, kind: 'منهجية', name: 'دفتر الشروط: ماذا يُكتب' },
      { href: L.contact, kind: 'تواصل', name: 'صِفوا عمليتكم' },
    ] },
  },
};

const KEYWORDS = 'entreprise de développement logiciel, entreprise de développement logiciel algérie, société de développement logiciel, société de développement logiciel algérie, logiciel sur mesure, logiciel sur mesure entreprise, agence de développement logiciel, développement logiciel sur mesure algérie, logiciel sur mesure ou logiciel existant, logiciel métier sur mesure, software development company algeria, custom software algeria, custom or off-the-shelf software, software development agency algeria, شركة تطوير برمجيات, شركة تطوير برمجيات في الجزائر, برنامج على المقاس, برمجيات على المقاس للمؤسسات, وكالة تطوير برمجيات';

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}
export async function getStaticProps({ locale }) { return { props: { ...(await serverSideTranslations(locale, ['common'])) } }; }
