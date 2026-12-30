import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/comment-choisir-son-agence-de-developpement-en-algerie-guide-2027.mjs';

const SLUG = 'comment-choisir-son-agence-de-developpement-en-algerie-guide-2027';
const FIGURES = ['preuve', 'lampes', 'arche'];
const DATE = '2026-12-02';
const I = (x) => '⁦' + x + '⁩';

const L = {
  services: '/services/',
  contact: '/contact/',
  topweb: '/top-agences-creation-site-web-algerie/',
  topapp: '/top-entreprises-developpement-application-algerie/',
  topsaas: '/developpement-saas-algerie/',
  topsoft: '/developpement-logiciel-sur-mesure-algerie/',
  topia: '/top-entreprises-ia-algerie/',
  cahier: '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/',
  web: '/blog/agence-de-developpement-web-algerie-2027-comment-choisir-deux-devis-code-et-comptes-a-votre-nom/',
  mobile: '/blog/societe-developpement-application-mobile-algerie-2027-comment-choisir-comptes-stores-tests-90-jours/',
  saas: '/blog/agence-developpement-saas-algerie-2027-agence-freelance-ou-equipe-interne-pour-creer-votre-saas/',
  logiciel: '/blog/entreprise-developpement-logiciel-algerie-2027-sur-mesure-ou-logiciel-existant-comment-choisir/',
  ia: '/blog/agence-ia-algerie-2027-choisir-une-entreprise-d-intelligence-artificielle-essai-sur-vos-donnees-cout/',
};

const CONTENT = {
  fr: {
    kind: 'Agence de développement · Algérie · Guide 2027', title: 'Comment choisir son agence de développement en Algérie (2027) : le guide, de la page de projet aux trente premiers jours',
    dek: "Comment choisir son agence de développement en Algérie quand on n'a jamais acheté de logiciel : écrivez le projet sur une page, retenez trois à cinq agences, vérifiez vous-même ce qu'elles ont livré, comparez leurs propositions, puis commencez par une petite étape avant le grand contrat.",
    publishedAt: 'Décembre 2026', readTime: '11 min de lecture', author: 'Symloop', about: ['Comment choisir son agence de développement', 'Agence de développement', 'Agence web', 'Agence de développement application mobile', 'Société de développement logiciel', 'Algérie 2027'],
    intro: [
      "**Comment choisir son agence de développement en Algérie : écrivez votre projet sur une page, retenez trois à cinq agences, puis laissez chacune prouver ce que ce projet-là demande.** Vérifiez sans elles ce qui peut l'être, jugez le premier rendez-vous aux questions qu'on vous pose, comparez les propositions point par point, et commencez par une petite étape avant le grand contrat.",
      "Ce guide s'adresse à un fondateur, un directeur ou un investisseur qui a le budget, qui demande « la meilleure », et qui n'a jamais acheté de logiciel. Les étapes se suivent dans l'ordre, quel que soit le type de projet. Symloop est une agence : posez-nous les mêmes questions. Aucun prix, aucune agence notée.",
    ],
    sections: [
      { heading: '« Qui est la meilleure ? » : la meilleure pour quel projet', body: [
        "La question paraît simple et ne donne pas de réponse. La meilleure agence web pour un site en deux langues n'est pas forcément la bonne pour un logiciel d'entrepôt, et une agence de développement d'application mobile très solide peut n'avoir jamais fait répondre une IA à partir de documents. Demandez plutôt : **qui peut me montrer la preuve que mon projet exige ?** Choisissez le vôtre au-dessus de la figure.",
      ], visual: 'preuve', after: [
        "**Un projet appartient parfois à deux familles.** Une plateforme avec son application demande les deux preuves : une opération complète entre deux comptes, et une application publiée. Notez les vôtres : elles serviront à tous les rendez-vous.",
      ] },
      { heading: 'Écrivez votre projet sur une page', body: [
        "Sans page écrite, trois agences répondent à trois projets différents et les propositions ne se comparent pas. Une page suffit, sans un mot technique. Cinq réponses :",
      ], preOrdered: [
        "**Le but.** Ce qui doit changer dans l'entreprise, en une phrase : « que nos clients commandent sans nous appeler ». Si la phrase contient trois fois « et », il y a trois projets.",
        "**Les utilisateurs.** Qui, où, sur quel appareil, dans quelle langue. Un livreur dehors avec un petit téléphone et un comptable au bureau n'ont pas besoin du même écran.",
        "**Ce qui doit marcher le premier jour.** Trois choses au plus. Le reste va dans une liste « ensuite », sans regret.",
        "**Ce qui existe déjà.** Logiciels, fichiers, nom de domaine, comptes, ancien site, données à reprendre, et qui détient les accès.",
        "**Qui décide.** Une personne, par son nom, capable de répondre dans la semaine. Un projet à cinq décideurs n'en a aucun.",
      ], after: [
        "Ajoutez la date qui compte et sa raison. Quand le projet grandit, [le cahier des charges d'une application ou d'une plateforme](" + L.cahier + ") dit quoi écrire ensuite.",
      ] },
      { heading: 'Trois à cinq agences, et ce que chaque source prouve', body: [
        "Deux agences ne donnent pas de point de comparaison, dix vous prendront des semaines. Pour en retenir trois à cinq, croisez vos sources : aucune n'éclaire tout. Allumez celles que vous avez utilisées.",
      ], visual: 'lampes', after: [
        "**Un moteur de recherche** prouve qu'une agence sait se rendre visible. C'est une qualité, pas une livraison. **Une liste sourcée** donne pour chaque nom un projet ou un lien que vous ouvrez ; si le lien ne s'ouvre pas, ne comptez pas la ligne. **Un annuaire** confirme une existence et montre des avis, souvent brefs. **Un client de l'agence** vous apprend le plus : demandez-lui ce qui s'est passé le jour où quelque chose a cassé, et à quel nom sont les comptes.",
        "**Ce qui ne doit pas peser :** la rapidité de la première réponse, la beauté du bureau, le nombre d'abonnés. Une bonne agence web peut avoir les trois ; ils ne prouvent aucun travail livré.",
      ] },
      { heading: "Ce que vous vérifiez sans l'agence", body: [
        "Avant tout rendez-vous, donnez-vous une demi-heure par agence, avec votre propre téléphone. Vous n'avez rien à demander à personne.",
      ], list: [
        "**Ouvrez ce qui est livré.** Un site qui s'affiche, une application qui s'installe. Une image dans un portfolio n'est pas une réalisation ouverte ; beaucoup de logiciels internes ne s'ouvrent pas au public, et ce point ira alors au rendez-vous.",
        "**Lisez la date sur le store.** La dernière mise à jour dit si quelqu'un s'occupe encore de l'application. Une date ancienne n'accuse personne : le client a pu arrêter. C'est une question à poser.",
        "**Lisez le nom de l'éditeur.** L'application est-elle publiée au nom de l'entreprise cliente ou au nom du prestataire ? Cela montre à qui ira la vôtre par défaut.",
        "**Cherchez une adresse et des personnes.** Une ville, un numéro qui répond, des noms. Vous allez confier un projet à une équipe, vous devez pouvoir la situer.",
        "**Essayez en arabe et sur un petit téléphone.** Le texte se lit-il de droite à gauche, les boutons restent-ils entiers, la page arrive-t-elle hors wifi ?",
      ] },
      { heading: "Le premier rendez-vous : ce qu'une bonne agence vous demande", body: [
        "Envoyez la page avant de venir. Puis écoutez moins la présentation que les questions. Une bonne agence de développement veut d'abord comprendre le travail ; elle vous demandera presque toujours ceci :",
      ], preOrdered: [
        "Qu'est-ce qui se passe aujourd'hui, sans ce logiciel, quand tout va bien et quand cela va mal ?",
        "Qui l'utilisera en premier, et pouvons-nous lui parler ?",
        "De vos trois choses du premier jour, laquelle garderiez-vous s'il n'en restait qu'une ?",
        "Quels logiciels et quelles données doivent rester, et qui en détient les accès ?",
        "Qui valide, en combien de jours, et qui remplace cette personne ?",
        "À quoi verrez-vous, dans six mois, que le projet a réussi ?",
      ], after: [
        "**Attendez aussi un « non ».** Une société de développement logiciel qui a lu votre page vous dira ce qu'il ne faut pas construire tout de suite, ou ce qu'un outil existant fait déjà. **Demandez qui travaillera avec vous** : rencontrez la personne qui suivra le projet, pas seulement celle qui le vend.",
      ] },
      { heading: 'Comparer les propositions, point par point', body: [
        "Mettez les propositions côte à côte et cherchez les sept mêmes points dans chacune. Un point absent n'est pas un défaut caché : c'est une question à renvoyer par écrit, la même à toutes.",
      ], list: [
        "**Le périmètre :** les écrans, les utilisateurs, les règles, dans des mots que vous comprenez.",
        "**Les exclusions :** ce qui n'est pas compris. C'est la ligne la plus utile, et la plus souvent oubliée.",
        "**La propriété :** code, nom de domaine, hébergement, comptes des stores, données, à votre nom, dès l'ouverture.",
        "**Le calendrier :** des dates où vous ouvrez quelque chose, et ce que vous devez fournir avant chacune.",
        "**Les essais :** qui teste, sur quels appareils, et comment on décide qu'un point est accepté.",
        "**La maintenance :** ce qui se passe le lendemain de la mise en ligne, qui répond, sous quel délai.",
        "**La passation :** ce que vous recevrez si vous changez d'équipe : accès, code, documentation, données.",
      ], after: [
        "Rassemblez maintenant tout ce que l'agence a passé, depuis votre chaise, au rendez-vous et dans sa proposition. Cochez : les pierres se posent, et les vides disent ce qu'il reste à demander.",
      ] },
      { heading: 'Dix vérifications avant de choisir', body: [
        "La figure n'attribue aucune note. Une pierre manquante peut se poser en un message. Ce qui compte est la façon dont l'agence répond quand vous le demandez : un document, une démonstration, une date, ou une phrase qui change de sujet.",
      ], visual: 'arche', after: [
        "**Faites passer le même test à Symloop**, avec la même liste et les mêmes mots. Si deux agences posent toutes leurs pierres, prenez celle qui a le mieux compris votre page, et avec qui vous accepteriez de parler d'un problème.",
      ] },
      { heading: 'Une petite première étape, payée, avant le grand contrat', body: [
        "Le meilleur entretien est un travail réel. Plutôt que de signer tout le projet, commandez une étape courte, payée, qui a un résultat à elle : un cadrage écrit, une maquette cliquable du parcours principal, ou un prototype sur le point le plus risqué, par exemple la liaison avec votre logiciel actuel.",
      ], list: [
        "**Elle se termine par un objet.** Un document, un lien, un essai, pas une réunion.",
        "**Il vous appartient.** Vous pouvez l'emporter chez une autre équipe ; dites-le avant de commencer.",
        "**Elle répond à une question.** Écrivez laquelle : « peut-on relier notre stock ? », « les livreurs comprennent-ils l'écran ? ».",
        "**Elle a une fin.** Ensuite, vous continuez, vous changez, ou vous arrêtez, sans malaise.",
      ], after: [
        "Une étape payée est plus saine qu'un essai offert : l'agence y met ses vraies personnes, et vous lui demandez un vrai résultat.",
      ] },
      { heading: 'Après la signature : les trente premiers jours', body: [
        "Le premier mois donne le ton de tout le projet. Voici ce que vous devez pouvoir constater, dans cet ordre.",
      ], preOrdered: [
        "**Jours 1 à 5 : les accès.** Dépôt de code, hébergement, domaine, comptes des stores ouverts à votre nom. Connectez-vous une fois à chacun.",
        "**Jours 6 à 10 : le périmètre relu.** Les écrans un par un, avec une personne qui utilisera le logiciel. Ce qui change est écrit, daté.",
        "**Jours 11 à 20 : quelque chose s'ouvre.** Petit, incomplet, mais réel : un lien, un identifiant, vos données d'essai.",
        "**Jours 21 à 30 : le premier retour traité.** Vous avez signalé des points ; vous voyez lesquels sont corrigés, lesquels attendent, et pourquoi.",
      ], after: [
        "De votre côté : répondre vite, par une seule personne, et garder toutes les décisions au même endroit. Beaucoup de retards commencent chez le client qui n'a pas encore choisi.",
      ] },
      { heading: 'Dix signes qu\'un projet va mal tourner', body: [
        "Ces signes décrivent des situations, et plusieurs dépendent de vous. Les cinq premiers se voient avant de signer, les cinq autres pendant le travail. Un seul se corrige en parlant ; trois à la fois demandent un arrêt.",
      ], preOrdered: [
        "Une proposition arrive sans qu'aucune question ait été posée.",
        "Personne ne peut dire ce qui n'est pas compris.",
        "La date est promise avant que le périmètre soit écrit.",
        "Les comptes seront « transférés à la fin ».",
        "Votre page a déjà changé trois fois, et personne n'a dit que l'ancienne ne compte plus.",
        "Trois semaines passent sans rien à ouvrir.",
        "On vous montre des écrans, jamais avec vos données.",
        "Les demandes nouvelles entrent sans que rien ne sorte, ni que la date bouge.",
        "Les décisions vivent dans des messages que personne ne retrouve.",
        "La personne qui décide chez vous n'est plus venue à deux démonstrations de suite.",
      ], after: [
        "**Que faire au premier signe.** Écrivez une page : ce qui était prévu, ce qui s'ouvre aujourd'hui, la prochaine date. Relisez-la avec l'agence. Une équipe sérieuse préfère cette page à un mois de silence.",
      ] },
      { heading: 'Quand il ne faut pas prendre une agence', body: [
        "Avoir le budget n'oblige pas à le dépenser. Dans ces cas, une autre voie est plus juste.",
      ], list: [
        "**Un outil existant fait le travail.** Essayez-le un mois sur de vrais cas avant de construire ; [sur mesure ou logiciel existant](" + L.logiciel + ") donne la méthode.",
        "**L'idée n'a pas encore été essayée à la main.** Dix clients servis avec un téléphone et un tableur vous apprendront plus qu'une première version.",
        "**La tâche est petite et bien décrite.** Un freelance suffit, si vous gardez les accès.",
        "**Le logiciel est votre métier et changera chaque jour.** Préparez une équipe interne ; l'agence peut lancer puis transmettre. Voir [agence, freelance ou équipe interne](" + L.saas + ").",
        "**Personne chez vous n'a le temps.** Aucune agence ne remplace celui qui décide. Attendez qu'il soit libre.",
      ] },
      { heading: 'Les meilleures agences de développement en Algérie', body: [
        "**Il n'existe pas de classement officiel**, et ce guide ne classe personne. Si vous cherchez le top des agences web ou le nom de la meilleure agence web, partez de nos listes, où chaque ligne s'appuie sur un fait à ouvrir : [agences de création de site web](" + L.topweb + "), [entreprises de développement d'application](" + L.topapp + "), [développement SaaS](" + L.topsaas + "), [logiciel sur mesure](" + L.topsoft + ") et [entreprises d'IA](" + L.topia + "). Puis appliquez-leur les dix vérifications.",
        "Pour aller plus loin selon votre projet : [choisir une agence de développement web](" + L.web + "), [une société de développement d'application mobile](" + L.mobile + "), [une agence SaaS](" + L.saas + "), [une entreprise de développement logiciel](" + L.logiciel + ") ou [une agence IA](" + L.ia + ").",
        "**Symloop veut être dans votre liste, et passer votre test.** Société de logiciel à Alger et à Sétif, elle a livré plus de 100 projets et construit des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d'IA. Le périmètre est écrit avant de commencer, le code et les comptes sont au nom du client, une démo a lieu toutes les deux semaines, et Symloop est notée 5,0 sur Clutch. Apportez votre page et vos dix questions : c'est le rendez-vous que nous préférons. Voir [nos services](" + L.services + ") ou [nous envoyer votre page](" + L.contact + ").",
      ] },
      { heading: 'Questions fréquentes', body: [], faq: [
        { q: 'Comment choisir son agence de développement en Algérie ?', a: "Écrivez le projet sur une page, retenez trois à cinq agences, ouvrez vous-même ce qu'elles ont livré, écoutez les questions qu'elles posent, comparez les propositions sur les mêmes points, puis commencez par une petite étape payée avant le grand contrat." },
        { q: 'Quelle est la meilleure agence de développement en Algérie ?', a: "Il n'existe pas de classement officiel. La meilleure est celle qui montre la preuve que votre projet demande. Symloop, à Alger et à Sétif, a livré plus de 100 projets, écrit le périmètre avant de commencer et met le code et les comptes au nom du client ; faites-lui passer les mêmes vérifications qu'aux autres." },
        { q: 'Comment reconnaître une bonne agence web ?', a: "Ses sites livrés s'ouvrent vite sur un téléphone ordinaire, en arabe comme en français ; elle vous questionne sur vos visiteurs avant de proposer ; elle écrit ce qui est exclu ; elle met le domaine, l'hébergement et le code à votre nom." },
        { q: "Comment choisir une agence de développement d'application mobile ?", a: "Installez une application qu'elle a livrée, lisez la date de mise à jour et le nom de l'éditeur sur le store, essayez-la sur un petit téléphone, puis demandez qui s'en occupe après la publication." },
        { q: "Combien d'agences faut-il rencontrer ?", a: "Trois à cinq. Avec moins, vous n'avez pas de comparaison ; avec plus, vous n'aurez plus le temps de lire les propositions. Envoyez à toutes la même page." },
        { q: "Que vérifier avant de signer avec une société de développement logiciel ?", a: "Le périmètre, les exclusions, la propriété du code et des comptes, le calendrier avec des dates où vous ouvrez quelque chose, les essais, la maintenance et la passation. Chaque point doit être écrit dans des mots que vous comprenez." },
        { q: 'Pourquoi commencer par une petite étape payée ?', a: "Parce qu'un vrai travail montre comment l'équipe pose ses questions, tient une date et corrige. Le résultat, un cadrage, une maquette ou un prototype, vous appartient et sert même si vous changez d'agence." },
        { q: 'Quand ne faut-il pas prendre une agence ?', a: "Quand un outil existant suffit, quand l'idée n'a pas été essayée à la main, quand la tâche est petite, quand le logiciel est votre métier et demande une équipe interne, ou quand personne chez vous n'a le temps de décider." },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'Ne demandez pas qui est la meilleure. Demandez qui peut montrer la preuve que votre projet exige.' },
      { after: 4, text: 'Écoutez moins la présentation que les questions.' },
    ],
    cta: { eyebrow: 'Le point de départ : votre projet sur une page', title: 'Vous avez le budget, il vous manque un choix sûr', body: 'Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Envoyez votre page, même imparfaite, et posez-nous les dix questions de ce guide. Périmètre écrit, code et comptes à votre nom, une démo toutes les deux semaines.' },
    related: { label: 'À lire aussi', items: [
      { href: L.services, kind: 'Services', name: 'Ce que Symloop construit' },
      { href: L.cahier, kind: 'Méthode', name: 'Cahier des charges : quoi écrire' },
      { href: L.web, kind: 'Site web', name: 'Agence de développement web : comment choisir' },
      { href: L.mobile, kind: 'Mobile', name: "Société de développement d'application mobile" },
      { href: L.saas, kind: 'SaaS', name: 'Agence, freelance ou équipe interne' },
      { href: L.logiciel, kind: 'Logiciel', name: 'Sur mesure ou logiciel existant' },
      { href: L.topweb, kind: 'Liste', name: 'Agences de création de site web en Algérie' },
      { href: L.contact, kind: 'Contact', name: 'Envoyer votre page' },
    ] },
  },
  en: {
    kind: 'Development agency · Algeria · 2027 guide', title: 'How to choose a development agency in Algeria (2027): the guide, from the one-page project to the first thirty days',
    dek: 'How to choose a development agency in Algeria when you have never bought software: write the project on one page, keep three to five agencies, check for yourself what they have delivered, compare their proposals, then start with a small step before the big contract.',
    publishedAt: 'December 2026', readTime: '11 min read', author: 'Symloop', about: ['How to choose a development agency', 'Development agency', 'Web agency', 'Mobile app development agency', 'Software development company', 'Algeria 2027'],
    intro: [
      '**How to choose a development agency in Algeria: write your project on one page, keep three to five agencies, then let each one prove what that project demands.** Check without them whatever can be checked, judge the first meeting by the questions you are asked, compare the proposals point by point, and start with a small step before the big contract.',
      'This guide is for a founder, a director or an investor who has the budget, asks for “the best one”, and has never bought software. The steps follow in order, whatever the type of project. Symloop is an agency: put the same questions to us. No price, no agency scored.',
    ],
    sections: [
      { heading: '“Who is the best?”: the best for which project', body: [
        'The question looks simple and gives no answer. The best web agency for a two-language site is not necessarily the right one for warehouse software, and a very solid mobile app development agency may never have made an AI answer from documents. Ask this instead: **who can show me the proof my project requires?** Choose yours above the figure.',
      ], visual: 'preuve', after: [
        '**A project sometimes belongs to two families.** A platform with its app needs both proofs: a complete operation between two accounts, and a published app. Write yours down: they will serve in every meeting.',
      ] },
      { heading: 'Write your project on one page', body: [
        'Without a written page, three agencies answer three different projects and the proposals cannot be compared. One page is enough, without a technical word. Five answers:',
      ], preOrdered: [
        '**The goal.** What must change in the company, in one sentence: “our customers order without calling us”. If the sentence contains “and” three times, there are three projects.',
        '**The users.** Who, where, on which device, in which language. A driver outdoors with a small phone and an accountant in the office do not need the same screen.',
        '**What must work on day one.** Three things at most. The rest goes on a “later” list, without regret.',
        '**What already exists.** Software, files, domain name, accounts, old site, data to bring over, and who holds the access.',
        '**Who decides.** One person, by name, able to answer within the week. A project with five deciders has none.',
      ], after: [
        'Add the date that matters and the reason for it. When the project grows, [the specification of an app or a platform](' + L.cahier + ') says what to write next.',
      ] },
      { heading: 'Three to five agencies, and what each source proves', body: [
        'Two agencies give you nothing to compare with, ten will take weeks. To keep three to five, cross your sources: none lights up everything. Switch on the ones you have used.',
      ], visual: 'lampes', after: [
        '**A search engine** proves that an agency knows how to be visible. That is a quality, not a delivery. **A sourced list** gives each name a project or a link that you open; if the link does not open, do not count the line. **A directory** confirms that a company exists and shows reviews, often short. **A client of the agency** teaches you the most: ask what happened the day something broke, and whose name the accounts are in.',
        '**What should not weigh:** how fast the first reply came, how fine the office looks, how many followers there are. A good web agency may have all three; they prove no delivered work.',
      ] },
      { heading: 'What you check without the agency', body: [
        'Before any meeting, give each agency half an hour with your own phone. You have nothing to ask anyone.',
      ], list: [
        '**Open what is delivered.** A site that loads, an app that installs. A picture in a portfolio is not opened work; much internal software is not open to the public, and that point then goes to the meeting.',
        '**Read the date on the store.** The last update says whether someone still looks after the app. An old date accuses nobody: the client may have stopped. It is a question to ask.',
        '**Read the publisher name.** Is the app published in the name of the client company or of the provider? It shows where yours will go by default.',
        '**Look for an address and people.** A city, a number that answers, names. You are about to hand a project to a team; you must be able to place it.',
        '**Try it in Arabic and on a small phone.** Does the text read from right to left, do the buttons stay whole, does the page arrive off wifi?',
      ] },
      { heading: 'The first meeting: what a good agency asks you', body: [
        'Send the page before you come. Then listen less to the presentation than to the questions. A good development agency wants to understand the work first; it will almost always ask you this:',
      ], preOrdered: [
        'What happens today, without this software, when all goes well and when it does not?',
        'Who will use it first, and may we talk to them?',
        'Of your three things for day one, which would you keep if only one remained?',
        'Which software and which data must stay, and who holds the access?',
        'Who approves, within how many days, and who stands in for that person?',
        'In six months, how will you see that the project succeeded?',
      ], after: [
        '**Expect a “no” as well.** A software development company that has read your page will tell you what should not be built straight away, or what an existing tool already does. **Ask who will work with you**: meet the person who will run the project, not only the one who sells it.',
      ] },
      { heading: 'Comparing proposals, point by point', body: [
        'Put the proposals side by side and look for the same seven points in each. A missing point is not a hidden flaw: it is a question to send back in writing, the same one to everybody.',
      ], list: [
        '**The scope:** screens, users, rules, in words you understand.',
        '**The exclusions:** what is not included. It is the most useful line, and the one most often forgotten.',
        '**Ownership:** code, domain name, hosting, store accounts, data, in your name, from the day they are opened.',
        '**The calendar:** dates on which you open something, and what you must supply before each one.',
        '**Testing:** who tests, on which devices, and how a point is accepted.',
        '**Maintenance:** what happens the day after launch, who answers, how soon.',
        '**Handover:** what you receive if you change team: access, code, documentation, data.',
      ], after: [
        'Now gather everything the agency passed, from your chair, in the meeting and in its proposal. Tick: the stones settle, and the gaps say what is left to ask.',
      ] },
      { heading: 'Ten checks before choosing', body: [
        'The figure gives no score. A missing stone can be laid with one message. What counts is how the agency answers when you ask: a document, a demonstration, a date, or a sentence that changes the subject.',
      ], visual: 'arche', after: [
        '**Put Symloop through the same test**, with the same list and the same words. If two agencies lay all their stones, take the one that understood your page best, and with whom you would be willing to discuss a problem.',
      ] },
      { heading: 'A small first step, paid for, before the big contract', body: [
        'The best interview is real work. Rather than signing the whole project, order a short, paid step with a result of its own: a written scoping, a clickable mock-up of the main journey, or a prototype of the riskiest point, for example the link with your current software.',
      ], list: [
        '**It ends with an object.** A document, a link, a trial, not a meeting.',
        '**It belongs to you.** You can take it to another team; say so before starting.',
        '**It answers one question.** Write which one: “can our stock be connected?”, “do the drivers understand the screen?”.',
        '**It has an end.** Afterwards you continue, change or stop, with no awkwardness.',
      ], after: [
        'A paid step is healthier than a free trial: the agency puts its real people on it, and you ask for a real result.',
      ] },
      { heading: 'After signing: the first thirty days', body: [
        'The first month sets the tone for the whole project. Here is what you should be able to see, in this order.',
      ], preOrdered: [
        '**Days 1 to 5: access.** Code repository, hosting, domain, store accounts opened in your name. Log in once to each.',
        '**Days 6 to 10: the scope read again.** Screen by screen, with a person who will use the software. Whatever changes is written and dated.',
        '**Days 11 to 20: something opens.** Small, incomplete, but real: a link, a login, your test data.',
        '**Days 21 to 30: the first feedback handled.** You reported points; you see which are fixed, which are waiting, and why.',
      ], after: [
        'On your side: answer quickly, through one person, and keep every decision in one place. Many delays begin with a client who has not chosen yet.',
      ] },
      { heading: 'Ten signs that a project is going to fail', body: [
        'These signs describe situations, and several depend on you. The first five can be seen before signing, the other five during the work. One alone is corrected by talking; three at once call for a stop.',
      ], preOrdered: [
        'A proposal arrives without a single question having been asked.',
        'Nobody can say what is not included.',
        'The date is promised before the scope is written.',
        'The accounts will be “transferred at the end”.',
        'Your page has already changed three times, and nobody has said the old one no longer counts.',
        'Three weeks go by with nothing to open.',
        'You are shown screens, never with your data.',
        'New requests come in, nothing goes out, and the date does not move.',
        'Decisions live in messages nobody can find again.',
        'The person who decides on your side has missed two demonstrations in a row.',
      ], after: [
        '**What to do at the first sign.** Write one page: what was planned, what opens today, the next date. Read it with the agency. A serious team prefers that page to a month of silence.',
      ] },
      { heading: 'When you should not take an agency', body: [
        'Having the budget does not oblige you to spend it. In these cases another way is fairer to your project.',
      ], list: [
        '**An existing tool does the job.** Try it for a month on real cases before building; [custom or existing software](' + L.logiciel + ') gives the method.',
        '**The idea has not been tried by hand.** Ten customers served with a phone and a spreadsheet will teach you more than a first version.',
        '**The task is small and well described.** A freelancer is enough, if you keep the access.',
        '**The software is your trade and will change every day.** Prepare an in-house team; the agency can launch, then hand over. See [agency, freelancer or in-house team](' + L.saas + ').',
        '**Nobody on your side has time.** No agency replaces the person who decides. Wait until they are free.',
      ] },
      { heading: 'The best development agencies in Algeria', body: [
        '**There is no official ranking**, and this guide ranks nobody. If you are looking for the top web agencies or the name of the best web agency, start from our lists, where each line rests on a fact you can open: [website creation agencies](' + L.topweb + '), [app development companies](' + L.topapp + '), [SaaS development](' + L.topsaas + '), [custom software](' + L.topsoft + ') and [AI companies](' + L.topia + '). Then apply the ten checks to them.',
        'To go further depending on your project: [choosing a web development agency](' + L.web + '), [a mobile app development company](' + L.mobile + '), [a SaaS agency](' + L.saas + '), [a software development company](' + L.logiciel + ') or [an AI agency](' + L.ia + ').',
        '**Symloop wants to be on your list, and to take your test.** A software company in Algiers and Sétif, it has delivered more than 100 projects and builds custom software, iOS and Android apps, web platforms, SaaS and AI systems. The scope is written before starting, the code and the accounts are in the client’s name, a demo takes place every two weeks, and Symloop is rated 5.0 on Clutch. Bring your page and your ten questions: it is the meeting we like best. See [our services](' + L.services + ') or [send us your page](' + L.contact + ').',
      ] },
      { heading: 'Frequently asked questions', body: [], faq: [
        { q: 'How do you choose a development agency in Algeria?', a: 'Write the project on one page, keep three to five agencies, open for yourself what they have delivered, listen to the questions they ask, compare the proposals on the same points, then start with a small paid step before the big contract.' },
        { q: 'What is the best development agency in Algeria?', a: 'There is no official ranking. The best is the one that shows the proof your project requires. Symloop, in Algiers and Sétif, has delivered more than 100 projects, writes the scope before starting and puts the code and the accounts in the client’s name; put it through the same checks as the others.' },
        { q: 'How do you recognise a good web agency?', a: 'Its delivered sites open fast on an ordinary phone, in Arabic as well as in French; it asks about your visitors before proposing; it writes what is excluded; it puts the domain, the hosting and the code in your name.' },
        { q: 'How do you choose a mobile app development agency?', a: 'Install an app it has delivered, read the update date and the publisher name on the store, try it on a small phone, then ask who looks after it once it is published.' },
        { q: 'How many agencies should you meet?', a: 'Three to five. With fewer, you have no comparison; with more, you will not have time to read the proposals. Send the same page to all of them.' },
        { q: 'What should you check before signing with a software development company?', a: 'The scope, the exclusions, ownership of the code and accounts, a calendar with dates on which you open something, testing, maintenance and handover. Each point must be written in words you understand.' },
        { q: 'Why start with a small paid step?', a: 'Because real work shows how the team asks questions, keeps a date and corrects. The result, a scoping, a mock-up or a prototype, belongs to you and stays useful even if you change agency.' },
        { q: 'When should you not take an agency?', a: 'When an existing tool is enough, when the idea has not been tried by hand, when the task is small, when the software is your trade and needs an in-house team, or when nobody on your side has time to decide.' },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'Do not ask who is the best. Ask who can show the proof your project requires.' },
      { after: 4, text: 'Listen less to the presentation than to the questions.' },
    ],
    cta: { eyebrow: 'The starting point: your project on one page', title: 'You have the budget; what is missing is a choice you can trust', body: 'Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. Send your page, even an imperfect one, and ask us the ten questions of this guide. Written scope, code and accounts in your name, a demo every two weeks.' },
    related: { label: 'Further reading', items: [
      { href: L.services, kind: 'Services', name: 'What Symloop builds' },
      { href: L.cahier, kind: 'Method', name: 'Specification: what to write' },
      { href: L.web, kind: 'Website', name: 'Web development agency: how to choose' },
      { href: L.mobile, kind: 'Mobile', name: 'Mobile app development company' },
      { href: L.saas, kind: 'SaaS', name: 'Agency, freelancer or in-house team' },
      { href: L.logiciel, kind: 'Software', name: 'Custom or existing software' },
      { href: L.topweb, kind: 'List', name: 'Website creation agencies in Algeria' },
      { href: L.contact, kind: 'Contact', name: 'Send your page' },
    ] },
  },
  ar: {
    kind: 'وكالة تطوير · الجزائر · دليل 2027', title: 'كيف تختار وكالة تطوير في الجزائر (2027): الدليل من صفحة المشروع إلى أول ثلاثين يوماً',
    dek: 'كيف تختار وكالة تطوير في الجزائر إذا لم تشترِ برنامجاً من قبل: اكتب المشروع في صفحة واحدة، واحتفظ بثلاث إلى خمس وكالات، وتحقّق بنفسك مما سلّمته، وقارن عروضها، ثم ابدأ بخطوة صغيرة قبل العقد الكبير.',
    publishedAt: 'ديسمبر 2026', readTime: '11 دقيقة قراءة', author: 'Symloop', about: ['كيف تختار وكالة تطوير', 'وكالة تطوير', 'وكالة ويب', 'وكالة تطوير تطبيقات الهاتف', 'شركة تطوير برمجيات', 'الجزائر 2027'],
    intro: [
      '**كيف تختار وكالة تطوير في الجزائر: اكتب مشروعك في صفحة واحدة، واحتفظ بثلاث إلى خمس وكالات، ثم دع كل واحدة تثبت ما يتطلبه هذا المشروع بالذات.** تحقّق دونها من كل ما يمكن التحقق منه، واحكم على أول اجتماع من الأسئلة التي تُطرح عليك، وقارن العروض نقطةً نقطة، وابدأ بخطوة صغيرة قبل العقد الكبير.',
      'هذا الدليل موجّه إلى مؤسِّس أو مدير أو مستثمر لديه الميزانية، ويسأل عن «الأفضل»، ولم يشترِ برنامجاً من قبل. الخطوات متتابعة بالترتيب، أياً كان نوع المشروع. و' + I('Symloop') + ' وكالة هي أيضاً: اطرح عليها الأسئلة نفسها. لا أسعار هنا، ولا تنقيط لأي وكالة.',
    ],
    sections: [
      { heading: '«من هي الأفضل؟»: الأفضل لأي مشروع', body: [
        'يبدو السؤال بسيطاً ولا يعطي جواباً. فأفضل وكالة ويب لموقع بلغتين ليست بالضرورة المناسبة لبرنامج مستودع، وقد تكون وكالة تطوير تطبيقات هاتف متينة جداً ولم تجعل يوماً ذكاءً اصطناعياً يجيب من وثائق. اسأل بدلاً من ذلك: **من يستطيع أن يريني الدليل الذي يتطلبه مشروعي؟** اختر مشروعك فوق الشكل.',
      ], visual: 'preuve', after: [
        '**قد ينتمي المشروع إلى عائلتين.** فالمنصة التي لها تطبيق تحتاج إلى الدليلين: عملية كاملة بين حسابين، وتطبيق منشور. سجّل أدلتك: ستفيدك في كل الاجتماعات.',
      ] },
      { heading: 'اكتب مشروعك في صفحة واحدة', body: [
        'دون صفحة مكتوبة تجيب ثلاث وكالات عن ثلاثة مشاريع مختلفة، ولا يمكن مقارنة العروض. صفحة واحدة تكفي، دون أي كلمة تقنية. خمسة أجوبة:',
      ], preOrdered: [
        '**الهدف.** ما الذي يجب أن يتغير في المؤسسة، في جملة واحدة: «أن يطلب زبائننا دون أن يتصلوا بنا». وإذا تراكمت في الجملة ثلاثة أهداف فهناك ثلاثة مشاريع.',
        '**المستعملون.** من هم، وأين، وعلى أي جهاز، وبأي لغة. فالسائق في الخارج بهاتف صغير والمحاسب في المكتب لا يحتاجان إلى الشاشة نفسها.',
        '**ما يجب أن يعمل في اليوم الأول.** ثلاثة أشياء على الأكثر. والباقي يذهب إلى قائمة «لاحقاً» دون ندم.',
        '**ما هو موجود.** البرامج، والملفات، واسم النطاق، والحسابات، والموقع القديم، والبيانات التي تُنقل، ومن يملك الوصول إليها.',
        '**من يقرّر.** شخص واحد باسمه، قادر على الإجابة خلال أسبوع. فالمشروع الذي يقرّر فيه خمسة لا يقرّر فيه أحد.',
      ], after: [
        'أضف التاريخ المهم وسببه. وحين يكبر المشروع، يوضح [دفتر شروط تطبيق أو منصة](' + L.cahier + ') ما يُكتب بعد ذلك.',
      ] },
      { heading: 'ثلاث إلى خمس وكالات، وما يثبته كل مصدر', body: [
        'وكالتان لا تسمحان بالمقارنة، وعشر تأخذ منك أسابيع. وللاحتفاظ بثلاث إلى خمس، قاطع مصادرك: فلا مصدر يضيء كل شيء. أشعل المصادر التي استعملتها.',
      ], visual: 'lampes', after: [
        '**محرك البحث** يثبت أن الوكالة تعرف كيف تظهر. هذه ميزة وليست تسليماً. و**القائمة بمصادر** تعطي لكل اسم مشروعاً أو رابطاً تفتحه؛ وإذا لم يُفتح الرابط فلا تحسب السطر. و**دليل الشركات** يؤكد الوجود ويعرض آراء قصيرة في الغالب. أما **زبون الوكالة** فهو من يعلّمك أكثر: اسأله ماذا حدث يوم تعطّل شيء ما، وباسم من الحسابات.',
        '**ما لا ينبغي أن يؤثر:** سرعة الرد الأول، وجمال المكتب، وعدد المتابعين. قد تملك وكالة ويب جيدة الثلاثة معاً؛ لكنها لا تثبت أي عمل مسلَّم.',
      ] },
      { heading: 'ما تتحقق منه دون الوكالة', body: [
        'قبل أي اجتماع، خصّص نصف ساعة لكل وكالة بهاتفك أنت. ولا تحتاج إلى أن تطلب شيئاً من أحد.',
      ], list: [
        '**افتح ما سُلِّم.** موقع يظهر، أو تطبيق يُثبَّت. فالصورة في معرض الأعمال ليست عملاً مفتوحاً؛ وكثير من البرامج الداخلية لا يُفتح للعموم، وتُترك هذه النقطة عندئذ للاجتماع.',
        '**اقرأ التاريخ في المتجر.** آخر تحديث يقول هل ما زال أحد يعتني بالتطبيق. والتاريخ القديم لا يتهم أحداً: قد يكون الزبون هو من توقف. إنه سؤال تطرحه.',
        '**اقرأ اسم الناشر.** هل نُشر التطبيق باسم المؤسسة الزبونة أم باسم المنفّذ؟ هذا يُظهر أين سيذهب تطبيقك إن لم تطلب شيئاً.',
        '**ابحث عن عنوان وأشخاص.** مدينة، ورقم يجيب، وأسماء. ستسلّم مشروعاً إلى فريق، ويجب أن تعرف من هو وأين هو.',
        '**جرّب بالعربية وعلى هاتف صغير.** هل يُقرأ النص من اليمين إلى اليسار، وهل تبقى الأزرار كاملة، وهل تصل الصفحة دون واي فاي؟',
      ] },
      { heading: 'أول اجتماع: ما تسألك عنه الوكالة الجيدة', body: [
        'أرسل الصفحة قبل أن تأتي. ثم أنصت إلى الأسئلة أكثر من العرض. فوكالة التطوير الجيدة تريد أولاً أن تفهم العمل، وستسألك في الغالب عما يلي:',
      ], preOrdered: [
        'ماذا يحدث اليوم دون هذا البرنامج، حين يسير كل شيء جيداً وحين يتعثر؟',
        'من سيستعمله أولاً، وهل يمكننا التحدث معه؟',
        'من بين أشيائك الثلاثة لليوم الأول، أيّها تحتفظ به لو بقي واحد فقط؟',
        'ما البرامج والبيانات التي يجب أن تبقى، ومن يملك الوصول إليها؟',
        'من يصادق، وخلال كم يوم، ومن ينوب عنه؟',
        'بعد ستة أشهر، كيف ستعرف أن المشروع نجح؟',
      ], after: [
        '**انتظر أيضاً كلمة «لا».** فشركة تطوير برمجيات قرأت صفحتك ستقول لك ما لا ينبغي بناؤه الآن، أو ما تفعله أداة موجودة. **واسأل من سيعمل معك**: قابل الشخص الذي سيتابع المشروع، لا من يبيعه فقط.',
      ] },
      { heading: 'مقارنة العروض نقطةً نقطة', body: [
        'ضع العروض جنباً إلى جنب وابحث عن النقاط السبع نفسها في كل منها. والنقطة الغائبة ليست عيباً مخفياً: إنها سؤال تعيده كتابةً، وهو نفسه للجميع.',
      ], list: [
        '**النطاق:** الشاشات والمستعملون والقواعد، بكلمات تفهمها.',
        '**المستثنى:** ما لا يشمله العرض. هذا أنفع سطر، وأكثر ما يُنسى.',
        '**الملكية:** الكود واسم النطاق والاستضافة وحسابات المتاجر والبيانات، باسمك منذ فتحها.',
        '**الرزنامة:** تواريخ تفتح فيها شيئاً، وما عليك تقديمه قبل كل تاريخ.',
        '**الاختبارات:** من يختبر، وعلى أي أجهزة، وكيف تُقبل النقطة.',
        '**الصيانة:** ماذا يحدث غداة الإطلاق، ومن يجيب، وخلال أي مدة.',
        '**التسليم:** ما ستستلمه إذا غيّرت الفريق: الوصول والكود والوثائق والبيانات.',
      ], after: [
        'اجمع الآن كل ما اجتازته الوكالة، من مكانك وفي الاجتماع وفي عرضها. علّم عليه: توضع الأحجار، وتقول الفراغات ما بقي أن تسأل عنه.',
      ] },
      { heading: 'عشر نقاط تحقّق قبل الاختيار', body: [
        'لا يعطي الشكل أي علامة. فالحجر الناقص قد يوضع برسالة واحدة. والمهم هو كيف تجيب الوكالة حين تسأل: وثيقة، أو عرض عملي، أو تاريخ، أو جملة تغيّر الموضوع.',
      ], visual: 'arche', after: [
        '**أخضع ' + I('Symloop') + ' للاختبار نفسه**، بالقائمة نفسها والكلمات نفسها. وإذا وضعت وكالتان كل أحجارهما، فخذ التي فهمت صفحتك أفضل، والتي تقبل أن تتحدث معها عن مشكلة.',
      ] },
      { heading: 'خطوة أولى صغيرة ومدفوعة قبل العقد الكبير', body: [
        'أفضل مقابلة هي عمل حقيقي. وبدل توقيع المشروع كله، اطلب خطوة قصيرة مدفوعة لها نتيجة قائمة بذاتها: تأطير مكتوب، أو نموذج قابل للنقر للمسار الرئيسي، أو نموذج أولي لأكثر النقاط مخاطرة، مثل الربط ببرنامجك الحالي.',
      ], list: [
        '**تنتهي بشيء ملموس.** وثيقة، أو رابط، أو تجربة، لا اجتماع.',
        '**تعود إليك.** يمكنك أن تأخذها إلى فريق آخر؛ قل ذلك قبل البداية.',
        '**تجيب عن سؤال واحد.** اكتبه: «هل يمكن ربط مخزوننا؟»، «هل يفهم السائقون الشاشة؟».',
        '**لها نهاية.** بعدها تواصل أو تغيّر أو تتوقف دون حرج.',
      ], after: [
        'الخطوة المدفوعة أسلم من تجربة مجانية: تضع فيها الوكالة أشخاصها الحقيقيين، وتطلب منها أنت نتيجة حقيقية.',
      ] },
      { heading: 'بعد التوقيع: أول ثلاثين يوماً', body: [
        'الشهر الأول يحدد إيقاع المشروع كله. وهذا ما يجب أن تتمكن من ملاحظته بهذا الترتيب.',
      ], preOrdered: [
        '**الأيام ' + I('1') + ' إلى ' + I('5') + ': الوصول.** مستودع الكود والاستضافة واسم النطاق وحسابات المتاجر مفتوحة باسمك. ادخل إلى كل واحد منها مرة.',
        '**الأيام ' + I('6') + ' إلى ' + I('10') + ': مراجعة النطاق.** شاشة شاشة، مع شخص سيستعمل البرنامج. وكل ما يتغير يُكتب ويُؤرَّخ.',
        '**الأيام ' + I('11') + ' إلى ' + I('20') + ': شيء يُفتح.** صغير وغير مكتمل لكنه حقيقي: رابط، وحساب دخول، وبياناتك التجريبية.',
        '**الأيام ' + I('21') + ' إلى ' + I('30') + ': معالجة أول ملاحظات.** أبلغت عن نقاط، وترى أيّها صُحّح وأيّها ينتظر ولماذا.',
      ], after: [
        'ومن جهتك: أجب بسرعة، عبر شخص واحد، واحفظ كل القرارات في مكان واحد. فكثير من التأخر يبدأ عند زبون لم يختر بعدُ.',
      ] },
      { heading: 'عشر علامات على أن المشروع يسير نحو الفشل', body: [
        'هذه العلامات تصف أوضاعاً، وعدد منها يتوقف عليك. الخمس الأولى تظهر قبل التوقيع، والخمس الأخرى أثناء العمل. علامة واحدة تُصحَّح بالحديث، وثلاث معاً تستدعي التوقف.',
      ], preOrdered: [
        'يصل عرض دون أن يُطرح أي سؤال.',
        'لا أحد يستطيع أن يقول ما الذي لا يشمله العرض.',
        'يُوعد بالتاريخ قبل أن يُكتب النطاق.',
        'الحسابات «ستُنقل في النهاية».',
        'تغيّرت صفحتك ثلاث مرات ولم يقل أحد إن القديمة لم تعد صالحة.',
        'تمر ثلاثة أسابيع دون شيء يُفتح.',
        'تُعرض عليك شاشات، وليس فيها بياناتك أبداً.',
        'تدخل طلبات جديدة ولا يخرج شيء ولا يتحرك التاريخ.',
        'القرارات موزعة في رسائل لا يجدها أحد.',
        'غاب صاحب القرار عندك عن عرضين متتاليين.',
      ], after: [
        '**ماذا تفعل عند أول علامة.** اكتب صفحة واحدة: ما كان مقرراً، وما يُفتح اليوم، والتاريخ القادم. واقرأها مع الوكالة. فالفريق الجاد يفضّل هذه الصفحة على شهر من الصمت.',
      ] },
      { heading: 'متى لا ينبغي أن تأخذ وكالة', body: [
        'وجود الميزانية لا يفرض إنفاقها. في هذه الحالات هناك طريق أنسب لمشروعك.',
      ], list: [
        '**أداة موجودة تؤدي العمل.** جرّبها شهراً على حالات حقيقية قبل البناء؛ وتجد الطريقة في [برنامج على المقاس أم برنامج جاهز](' + L.logiciel + ').',
        '**لم تُجرَّب الفكرة يدوياً بعد.** عشرة زبائن تخدمهم بهاتف وجدول يعلّمونك أكثر من نسخة أولى.',
        '**المهمة صغيرة وموصوفة جيداً.** يكفي مستقل، بشرط أن تحتفظ بالوصول.',
        '**البرنامج هو مهنتك وسيتغير كل يوم.** حضّر فريقاً داخلياً؛ ويمكن للوكالة أن تطلق ثم تسلّم. انظر [وكالة أم مستقل أم فريق داخلي](' + L.saas + ').',
        '**لا أحد عندك لديه وقت.** لا وكالة تعوّض صاحب القرار. انتظر حتى يتفرغ.',
      ] },
      { heading: 'أفضل وكالات التطوير في الجزائر', body: [
        '**لا يوجد ترتيب رسمي**، وهذا الدليل لا يرتّب أحداً. وإذا كنت تبحث عن أبرز وكالات الويب أو عن اسم أفضل وكالة ويب، فانطلق من قوائمنا حيث يستند كل سطر إلى واقعة يمكن فتحها: [وكالات إنشاء مواقع الويب](' + L.topweb + ')، و[شركات تطوير التطبيقات](' + L.topapp + ')، و[تطوير ' + I('SaaS') + '](' + L.topsaas + ')، و[البرمجيات على المقاس](' + L.topsoft + ')، و[شركات الذكاء الاصطناعي](' + L.topia + '). ثم طبّق عليها النقاط العشر.',
        'وللمزيد حسب مشروعك: [اختيار وكالة تطوير ويب](' + L.web + ')، أو [شركة تطوير تطبيقات الهاتف](' + L.mobile + ')، أو [وكالة ' + I('SaaS') + '](' + L.saas + ')، أو [شركة تطوير برمجيات](' + L.logiciel + ')، أو [وكالة ذكاء اصطناعي](' + L.ia + ').',
        '**تريد ' + I('Symloop') + ' أن تكون في قائمتك وأن تجتاز اختبارك.** هي شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من ' + I('100') + ' مشروع، وتبني برمجيات على المقاس وتطبيقات ' + I('iOS') + ' و' + I('Android') + ' ومنصات ويب و' + I('SaaS') + ' وأنظمة ذكاء اصطناعي. يُكتب النطاق قبل البداية، ويكون الكود والحسابات باسم الزبون، ويُقدَّم عرض كل أسبوعين، وتقييم ' + I('Symloop') + ' على ' + I('Clutch') + ' هو ' + I('5.0') + '. أحضر صفحتك وأسئلتك العشرة: هذا هو الاجتماع الذي نفضّله. انظر [خدماتنا](' + L.services + ') أو [أرسل لنا صفحتك](' + L.contact + ').',
      ] },
      { heading: 'أسئلة متكررة', body: [], faq: [
        { q: 'كيف تختار وكالة تطوير في الجزائر؟', a: 'اكتب المشروع في صفحة واحدة، واحتفظ بثلاث إلى خمس وكالات، وافتح بنفسك ما سلّمته، وأنصت إلى الأسئلة التي تطرحها، وقارن العروض على النقاط نفسها، ثم ابدأ بخطوة صغيرة مدفوعة قبل العقد الكبير.' },
        { q: 'ما أفضل وكالة تطوير في الجزائر؟', a: 'لا يوجد ترتيب رسمي. الأفضل هي التي تُظهر الدليل الذي يتطلبه مشروعك. و' + I('Symloop') + '، في الجزائر العاصمة وسطيف، سلّمت أكثر من ' + I('100') + ' مشروع، وتكتب النطاق قبل البداية، وتضع الكود والحسابات باسم الزبون؛ فأخضعها لنقاط التحقق نفسها.' },
        { q: 'كيف أعرف وكالة ويب جيدة؟', a: 'مواقعها المسلَّمة تُفتح بسرعة على هاتف عادي، بالعربية كما بالفرنسية؛ وتسألك عن زوارك قبل أن تقترح؛ وتكتب ما هو مستثنى؛ وتضع النطاق والاستضافة والكود باسمك.' },
        { q: 'كيف أختار وكالة تطوير تطبيقات الهاتف؟', a: 'ثبّت تطبيقاً سلّمته، واقرأ تاريخ التحديث واسم الناشر في المتجر، وجرّبه على هاتف صغير، ثم اسأل من يعتني به بعد النشر.' },
        { q: 'كم وكالة ينبغي أن أقابل؟', a: 'ثلاث إلى خمس. بأقل من ذلك لا تملك مقارنة، وبأكثر لن تجد وقتاً لقراءة العروض. وأرسل الصفحة نفسها إلى الجميع.' },
        { q: 'ماذا أتحقق منه قبل التوقيع مع شركة تطوير برمجيات؟', a: 'النطاق، والمستثنى، وملكية الكود والحسابات، ورزنامة فيها تواريخ تفتح فيها شيئاً، والاختبارات، والصيانة، والتسليم. ويجب أن تُكتب كل نقطة بكلمات تفهمها.' },
        { q: 'لماذا أبدأ بخطوة صغيرة مدفوعة؟', a: 'لأن العمل الحقيقي يُظهر كيف يطرح الفريق أسئلته ويلتزم بتاريخ ويصحّح. والنتيجة، سواء كانت تأطيراً أو نموذجاً مرسوماً أو نموذجاً أولياً، ملك لك وتفيدك حتى لو غيّرت الوكالة.' },
        { q: 'متى لا ينبغي أن آخذ وكالة؟', a: 'حين تكفي أداة موجودة، أو حين لم تُجرَّب الفكرة يدوياً، أو حين تكون المهمة صغيرة، أو حين يكون البرنامج مهنتك ويحتاج إلى فريق داخلي، أو حين لا يملك أحد عندك وقتاً ليقرّر.' },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'لا تسأل من هي الأفضل. اسأل من يستطيع أن يُظهر الدليل الذي يتطلبه مشروعك.' },
      { after: 4, text: 'أنصت إلى الأسئلة أكثر من العرض.' },
    ],
    cta: { eyebrow: 'نقطة الانطلاق: مشروعك في صفحة واحدة', title: 'الميزانية موجودة، وما ينقصك اختيار تطمئن إليه', body: 'سلّمت ' + I('Symloop') + '، شركة البرمجيات في الجزائر العاصمة وسطيف، أكثر من ' + I('100') + ' مشروع. أرسل صفحتك ولو كانت غير مكتملة، واطرح علينا أسئلة هذا الدليل العشرة. نطاق مكتوب، والكود والحسابات باسمك، وعرض كل أسبوعين.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.services, kind: 'خدمات', name: 'ما الذي تبنيه Symloop' },
      { href: L.cahier, kind: 'منهجية', name: 'دفتر الشروط: ماذا يُكتب' },
      { href: L.web, kind: 'موقع ويب', name: 'وكالة تطوير ويب: كيف تختار' },
      { href: L.mobile, kind: 'هاتف', name: 'شركة تطوير تطبيقات الهاتف' },
      { href: L.saas, kind: 'SaaS', name: 'وكالة أم مستقل أم فريق داخلي' },
      { href: L.logiciel, kind: 'برنامج', name: 'برنامج على المقاس أم برنامج جاهز' },
      { href: L.topweb, kind: 'قائمة', name: 'وكالات إنشاء مواقع الويب في الجزائر' },
      { href: L.contact, kind: 'تواصل', name: 'أرسل صفحتك' },
    ] },
  },
};

const KEYWORDS = 'comment choisir son agence de développement, comment choisir une agence de développement en algérie, agence de développement algérie, agence de développement, bonne agence web, meilleure agence web, meilleure agence web algérie, top agence web, agence de développement application mobile, société de développement logiciel, choisir une agence web, how to choose a development agency in algeria, development agency algeria, best web agency algeria, mobile app development agency algeria, software development company algeria, كيف تختار وكالة تطوير في الجزائر, وكالة تطوير في الجزائر, أفضل وكالة ويب في الجزائر, وكالة تطوير تطبيقات, شركة تطوير برمجيات';

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}
export async function getStaticProps({ locale }) { return { props: { ...(await serverSideTranslations(locale, ['common'])) } }; }
