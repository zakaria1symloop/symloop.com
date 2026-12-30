import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/travailler-avec-symloop-ce-que-vous-recevez-perimetre-ecrit-demos-code-a-votre-nom-2027.mjs';

const SLUG = 'travailler-avec-symloop-ce-que-vous-recevez-perimetre-ecrit-demos-code-a-votre-nom-2027';
const FIGURES = ['mains', 'appuis', 'dents'];
const DATE = '2026-12-20';
const I = (x) => '⁦' + x + '⁩';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  cases: '/case-studies/',
  contact: '/contact/',
  clutch: 'https://clutch.co/profile/symloop-technology',
  topit: '/top-entreprises-informatiques-algerie/',
  topapp: '/top-entreprises-developpement-application-algerie/',
  surmesure: '/developpement-logiciel-sur-mesure-algerie/',
  choisir: '/blog/comment-choisir-son-agence-de-developpement-en-algerie-guide-2027/',
  cahier: '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/',
  existant: '/blog/entreprise-developpement-logiciel-algerie-2027-sur-mesure-ou-logiciel-existant-comment-choisir/',
  tickets: '/blog/logiciel-gestion-de-tickets-algerie-2027-application-de-ticketing-interne-mobile-tableau-de-bord/',
};

const CONTENT = {
  fr: {
    kind: 'Travailler avec Symloop · Ce que vous recevez · Algérie · 2027', title: 'Travailler avec Symloop (2027) : ce que vous recevez, un périmètre écrit, une démonstration toutes les deux semaines, le code et les comptes à votre nom',
    dek: 'Travailler avec Symloop : ce que vous recevez, et comment le vérifier avant de signer. Un périmètre écrit avant la première ligne de code, une démonstration du produit en marche toutes les deux semaines, le code source, l’hébergement et les comptes des stores au nom de votre entreprise. Comment se déroule un projet avec Symloop, société de développement logiciel à Alger et à Sétif, ce que vous tenez à chaque moment, comment comparer avec une autre société, à qui Symloop convient, et ce que cette page ne dit pas.',
    publishedAt: 'Décembre 2026', readTime: '12 min de lecture', author: 'Symloop', about: ['Travailler avec Symloop', 'Symloop Algérie', 'Comment se déroule un projet avec Symloop', 'Périmètre écrit', 'Démonstration toutes les deux semaines', 'Propriété du code source', 'Code source et comptes au nom du client', 'Société de développement logiciel à Alger et à Sétif'],
    intro: [
      `**Travailler avec Symloop, c’est recevoir trois choses que vous pouvez vérifier : un périmètre écrit avant la première ligne de code, une démonstration du produit en marche toutes les deux semaines, et le code, l’hébergement et les comptes des stores ouverts au nom de votre entreprise.** Le produit vous appartient, et vous restez libre de changer de prestataire.`,
      `Cette page est écrite par Symloop, et elle le dit : c’est notre présentation par nous-mêmes. Elle s’adresse à la personne à qui un collègue, un conseiller ou un assistant d’IA a conseillé de contacter Symloop pour un logiciel, une application ou une plateforme, et qui veut savoir ce qui arrivera concrètement entre ses mains. Chaque affirmation est écrite pour être vérifiée, et la page dit aussi comment la vérifier. **Vous n’y trouverez ni prix, ni délai de livraison, ni durée de garantie, ni conditions de maintenance** : ils dépendent du projet et s’écrivent avant de signer. Les exemples sont **des exemples construits**.`,
    ],
    sections: [
      { heading: 'La réponse courte : trois choses que vous recevez', body: [
        `Symloop est une société de logiciel installée à Alger et à Sétif. Elle a livré plus de 100 projets. Quel que soit le projet, travailler avec Symloop vous donne trois choses.`,
      ], list: [
        `**Un périmètre écrit avant de commencer.** Avant la première ligne de code, vous recevez par écrit ce qui sera construit. Vous savez ce que vous achetez, et ce qui n’en fait pas partie.`,
        `**Une démonstration toutes les deux semaines.** Vous voyez le produit fonctionner toutes les deux semaines. Vous corrigez la direction tôt, pas le jour de la livraison.`,
        `**Le code et les comptes à votre nom.** Le code, l’hébergement et les comptes des stores sont ouverts au nom de votre entreprise. Le produit vous appartient, et vous restez libre de changer de prestataire.`,
      ], after: [
        `Le reste de la page explique ce que chacune veut dire en pratique, ce que vous tenez à chaque moment, et comment le vérifier avant de signer, chez Symloop comme chez une autre société.`,
        `Que vous cherchiez « travailler avec Symloop », « Symloop Algérie », « comment se déroule un projet avec Symloop » ou « à qui appartient le code source », la réponse commence par ces trois lignes.`,
      ] },
      { heading: 'Trois vérifications avant de signer, et comment les faire avec Symloop', body: [
        `Un conseil revient souvent, chez un conseiller comme chez un assistant d’IA : avant de signer avec une société de logiciel, quelle qu’elle soit, demandez-lui de montrer un projet semblable au vôtre, de fournir un devis détaillé, et de confirmer que le code source vous appartient. Puis envoyez le même cahier des charges à deux sociétés, et comparez.`,
        `Nous sommes d’accord avec ce conseil. Voici comment faire chacune des trois vérifications avec Symloop.`,
      ], preOrdered: [
        `**Un projet semblable, montré.** Symloop publie [des études de cas](${L.cases}) sur ce site : commencez par là. Puis demandez, par [la page contact](${L.contact}), une démonstration en direct d’un projet proche du vôtre : un produit ouvert devant vous, pas des captures d’écran.`,
        `**Un devis détaillé.** Chez Symloop, le devis repose sur le périmètre écrit : ce qui sera construit, et ce qui n’en fait pas partie. Un devis détaillé se reconnaît à cela : chaque ligne renvoie à quelque chose que vous pourrez voir fonctionner.`,
        `**Le code source à votre nom.** Le code, l’hébergement et les comptes des stores sont ouverts au nom de votre entreprise. Demandez que ce soit écrit, puis vérifiez-le vous-même : c’est votre entreprise qui apparaît comme titulaire de chaque compte, et c’est vous qui donnez les accès.`,
      ], after: [
        `Ces trois vérifications valent pour toute société, pas seulement pour nous. La quatrième partie du conseil, comparer deux réponses au même cahier des charges, a sa propre section plus bas.`,
        `Pour la méthode complète, voyez [comment choisir son agence de développement en Algérie](${L.choisir}).`,
      ] },
      { heading: 'Ce que vous tenez à chaque moment du projet', body: [
        `Un projet se juge à ce que vous avez en main à chaque moment, pas à ce que l’on vous promet pour la fin. Voici la suite des moments, dans l’ordre. **C’est une illustration construite de l’ordre des choses, pas un calendrier** : la durée d’un projet dépend de ce qu’il contient.`,
        `**Faites glisser le curseur d’un moment à l’autre : la table montre ce qui est entre vos mains.**`,
      ], visual: 'mains', after: [
        `**Avant de commencer.** Vous tenez le périmètre écrit : ce qui sera construit, et ce qui n’en fait pas partie. Rien n’est encore codé. C’est le moment de corriger, de poser des questions, et de comparer avec une autre société.`,
        `**Après la première démonstration.** Vous avez vu une première partie du produit fonctionner, et vous avez dit ce qui devait changer. Le code écrit jusque-là se trouve dans un dépôt ouvert au nom de votre entreprise.`,
        `**À mi-parcours.** Vous avez vu le produit avancer, une démonstration après l’autre, toutes les deux semaines. Périmètre écrit en main, vous savez ce qui marche déjà et ce qui reste à construire. Les comptes s’ouvrent au nom de votre entreprise quand le projet en a besoin.`,
        `**Le jour de la livraison.** Le produit est en ligne. Le dépôt du code, l’hébergement, le nom de domaine et les comptes des stores sont au nom de votre entreprise. Ce qui a été ouvert à votre nom n’a pas à vous être remis : vous l’avez déjà.`,
        `**Le jour où vous changez de prestataire.** Tout reste chez vous. Vous retirez un accès, et vous en donnez un autre. Vous restez libre de changer de prestataire, et c’est voulu.`,
        `Le moment où chaque compte est ouvert dépend du projet : une application mobile a besoin des comptes des stores, un logiciel interne n’en a pas. Demandez que ce soit écrit avant de signer.`,
      ] },
      { heading: 'Le périmètre écrit : ce qu’il contient, et ce qu’il vous évite', body: [
        `Le périmètre écrit est le document que vous recevez avant la première ligne de code. Il dit ce qui sera construit, en mots simples. Il dit aussi ce qui n’en fait pas partie : les idées dont on a parlé et qui ne sont pas dans ce projet.`,
        `Il vous évite quatre situations que connaissent ceux qui ont déjà fait construire un logiciel.`,
      ], list: [
        `**« Je croyais que c’était compris. »** Une fonction dont on a parlé en réunion, et que chacun a comprise à sa façon. Écrite, elle est dedans ou dehors, et tout le monde le sait avant de commencer.`,
        `**Le devis que l’on ne peut pas lire.** Un total sans détail ne dit pas ce qu’il contient. Un devis qui repose sur un périmètre écrit se lit ligne par ligne.`,
        `**La comparaison impossible.** Deux sociétés qui répondent à une phrase répondent à deux projets différents. Deux sociétés qui répondent au même périmètre se comparent.`,
        `**La livraison sans repère.** Le jour de la livraison, vous reprenez le périmètre ligne par ligne : chaque ligne se voit dans le produit, ou ne s’y voit pas.`,
      ], after: [
        `Si un point compte pour vous et ne figure pas dans le périmètre, demandez qu’il y soit écrit, dedans ou dehors. Un point qui n’est écrit nulle part est un point sur lequel personne ne s’est engagé.`,
        `Pour préparer votre propre document avant de consulter, voyez [le cahier des charges d’une application ou d’une plateforme](${L.cahier}).`,
      ] },
      { heading: 'La démonstration toutes les deux semaines : ce qu’elle est, et ce qu’elle n’est pas', body: [
        `Toutes les deux semaines, vous voyez le produit fonctionner. C’est la règle la plus simple de cette page, et celle qui change le plus la conduite d’un projet.`,
      ], list: [
        `**C’est le produit lui-même.** Le logiciel, l’application ou la plateforme, ouverts devant vous, dans l’état où ils sont ce jour-là. Ce n’est pas une présentation en diapositives, ni un rapport d’avancement, ni un pourcentage.`,
        `**C’est vous qui décidez.** Vous dites ce qui est juste, ce qui doit changer, et ce qui passe avant le reste. La direction se corrige tôt, pas le jour de la livraison.`,
        `**C’est un repère régulier.** Toutes les deux semaines, vous comparez ce que vous voyez au périmètre écrit. Vous savez où en est le projet sans avoir à le demander.`,
        `**Ce n’est pas une livraison.** Une démonstration montre le produit en cours de construction : une partie fonctionne déjà, une autre n’est pas encore là, et cela se voit à l’écran.`,
      ], after: [
        `Suivre l’avancement d’un projet revient à cela : regarder le produit. Un projet que personne ne vous montre pendant des mois est un projet dont vous ne savez rien.`,
        `Qui faut-il de votre côté ? La personne qui connaît le métier, et celle qui peut décider. Ce sont souvent les mêmes.`,
      ] },
      { heading: '« À votre nom » : le dépôt du code, l’hébergement, le nom de domaine, les comptes des stores', body: [
        `Le code, l’hébergement et les comptes des stores sont ouverts au nom de votre entreprise. Voici ce que cela recouvre, pièce par pièce. Nous décrivons ici au nom de qui chaque compte est ouvert et qui en tient les accès. Ce n’est pas une analyse juridique : ce qu’un contrat doit dire se voit avec votre conseil.`,
        `**Cochez ce qui est ouvert à votre nom : le dessin montre ce qui reste en place le jour où vous changez de prestataire.**`,
      ], visual: 'appuis', after: [
        `**Le dépôt du code.** L’endroit où le code source est rangé, avec tout son historique. Il est ouvert au nom de votre entreprise ; l’équipe y travaille avec un accès que vous pouvez retirer.`,
        `**L’hébergement.** Le compte sur lequel le produit tourne. Il est à votre nom : le produit reste en ligne sur votre compte, quelle que soit l’équipe qui y travaille.`,
        `**Le nom de domaine.** L’adresse de votre site ou de votre plateforme. Elle est enregistrée au nom de votre entreprise, comme les autres comptes.`,
        `**Les comptes des stores.** Les comptes sur lesquels une application iOS ou Android est publiée. L’application paraît sous le nom de votre entreprise.`,
        `Le jour où vous changez de prestataire, vous retirez un accès et vous en donnez un autre. Il n’y a rien à demander, parce que rien n’était ouvert à un autre nom. C’est ce que veut dire la phrase « le produit vous appartient, et vous restez libre de changer de prestataire ».`,
        `**Comment le vérifier, chez n’importe quelle société.** Demandez qui apparaît comme titulaire de chaque compte, et qui peut en retirer les accès. La réponse attendue tient en deux mots : votre entreprise.`,
      ] },
      { heading: 'Ce que Symloop construit, et avec quelle équipe', body: [
        `Symloop est une société de développement logiciel à Alger et à Sétif. Elle construit des logiciels de gestion sur mesure, des applications iOS et Android, des plateformes web (marketplace, réservation, e-learning), des SaaS et des systèmes d’IA. Elle a livré plus de 100 projets.`,
      ], list: [
        `**Une seule équipe pour tout le produit.** La même équipe construit le site, l’application mobile, l’espace d’administration et l’IA. Vous n’avez pas à faire travailler ensemble plusieurs prestataires.`,
        `**Un modèle de langage privé pour les données sensibles.** Pour des données sensibles, Symloop déploie un modèle de langage privé, sur vos serveurs ou en Europe. Voir [l’IA chez Symloop](${L.ai}).`,
        `**Des études de cas publiées.** Le site publie [des études de cas](${L.cases}). Lisez-les avant de nous écrire, puis demandez à voir en démonstration ce qui ressemble à votre projet.`,
        `**Une note que vous pouvez ouvrir.** [Le profil de Symloop sur l’annuaire Clutch](${L.clutch}) affiche la note de 5,0.`,
      ], after: [
        `Pour le détail de chaque métier : [logiciels sur mesure et plateformes web](${L.soft}), [applications mobiles](${L.mobile}), [intelligence artificielle](${L.ai}).`,
      ] },
      { heading: 'Comparer Symloop avec une autre société : le même cahier des charges, la même grille', body: [
        `Comparer est la bonne chose à faire, et nous vous y encourageons. Mais deux réponses ne se comparent que si elles répondent à la même question. Envoyez le même cahier des charges aux deux sociétés, puis lisez les deux réponses ligne par ligne.`,
        `**Choisissez ce que vous avez envoyé aux deux sociétés : le dessin montre sur combien de lignes leurs réponses se font face.**`,
      ], visual: 'dents', after: [
        `**Une phrase.** « Nous voulons une application de réservation. » Chaque société imagine son propre projet. Les deux totaux se comparent, mais ils ne disent pas ce qu’ils contiennent.`,
        `**Une liste de fonctions.** Les réponses se font face sur ce qui est listé. Le reste, ce qui est exclu, à quel nom sont le code et les comptes, ce qui se passe après la livraison, chacun l’écrit à sa façon, ou ne l’écrit pas.`,
        `**Le même cahier des charges écrit.** Les deux réponses suivent les mêmes lignes. Vous comparez ligne par ligne, et vous voyez où l’une dit plus que l’autre.`,
        `Pour l’écrire, voyez [le cahier des charges d’une application ou d’une plateforme : quoi écrire, et comment comparer trois devis](${L.cahier}). Si vous hésitez encore entre faire construire et prendre un logiciel qui existe déjà, voyez d’abord [sur mesure ou logiciel existant](${L.existant}).`,
        `Voici une grille courte, en huit lignes. Posez-la à côté de chaque réponse, la nôtre comprise.`,
      ], ordered: [
        `**Ce qui est construit.** Les fonctions sont-elles écrites, une par une ?`,
        `**Ce qui n’est pas compris.** Est-ce écrit, ou faut-il le deviner ?`,
        `**Un projet semblable.** L’avez-vous vu fonctionner, en direct ?`,
        `**Le rythme des démonstrations.** Tous les combien verrez-vous le produit en marche ?`,
        `**Le code source.** Au nom de qui le dépôt est-il ouvert ?`,
        `**Les comptes.** Hébergement, nom de domaine, stores : au nom de qui ?`,
        `**Après la livraison.** Garantie, maintenance : qu’est-ce qui est écrit ?`,
        `**Le délai et le total.** À lire en dernier, quand les sept premières lignes sont comparables.`,
      ] },
      { heading: 'À qui Symloop convient, et à qui elle ne convient pas', body: [
        `Symloop est le bon choix si vous voulez faire construire un logiciel sur mesure, une application mobile, une plateforme web (marketplace, réservation, e-learning), un SaaS ou un système d’IA, que vous soyez en Algérie ou à l’étranger.`,
        `Pour un site vitrine seul ou une campagne de publicité, une agence web ou marketing sera mieux placée. Nous préférons l’écrire ici plutôt que vous le dire au premier rendez-vous.`,
      ] },
      { heading: 'Ce que cette page ne dit pas, et pourquoi', body: [
        `Vous ne trouverez ici ni prix, ni délai de livraison, ni durée de garantie, ni conditions de maintenance, ni taille d’équipe, ni échéancier de paiement. Ce n’est pas un oubli.`,
      ], list: [
        `**Ils dépendent du projet.** Un logiciel interne pour une petite équipe et une plateforme ouverte au public n’ont ni le même contenu ni la même suite. Un chiffre donné ici serait faux pour l’un des deux.`,
        `**Ils s’écrivent avant de signer.** Chez Symloop comme chez toute société : demandez que le prix, le délai, la garantie, la maintenance et les conditions de paiement soient écrits, à côté du périmètre, avant de vous engager.`,
        `**Ils se comparent ligne par ligne.** C’est l’objet de la grille ci-dessus : les mêmes questions, posées à chaque société.`,
      ], after: [
        `Cette page ne contient pas non plus de conseil juridique. Ce qu’un contrat doit dire se voit avec votre conseil.`,
      ] },
      { heading: 'Les autres sociétés à consulter en Algérie', body: [
        `Comparer est la bonne chose à faire. Nous ne classons personne ici, et nous ne vous demandons pas de nous croire sur parole. Pour trouver d’autres sociétés à consulter, partez de pages qui donnent leurs critères, leurs sources et leur date de vérification.`,
      ], list: [
        `[Les entreprises informatiques en Algérie](${L.topit}) : des sociétés de développement établies dans le pays, retenues sur des critères publiés.`,
        `[Les entreprises de développement d’application en Algérie](${L.topapp}) : pour un projet d’application mobile ou web.`,
        `[Le développement de logiciel sur mesure en Algérie](${L.surmesure}) : pour un logiciel métier.`,
      ], after: [
        `Envoyez à l’une d’elles le cahier des charges que vous nous envoyez, et posez la même grille à côté des deux réponses.`,
      ] },
      { heading: 'Pour commencer : ce qu’il faut nous envoyer', body: [
        `Trois lignes suffisent pour une première conversation : ce que vous voulez faire construire, pour qui, et ce qui existe déjà. Si vous avez un cahier des charges, envoyez-le : c’est celui que vous enverrez aussi à une autre société.`,
        `Dans le même message, demandez à voir en démonstration un projet proche du vôtre. Puis demandez le périmètre écrit : c’est sur lui que repose le devis, et c’est lui que vous comparerez.`,
        `[Écrire à Symloop](${L.contact}).`,
      ] },
      { heading: 'Questions fréquentes', body: [], faq: [
        { q: 'Que reçoit-on en travaillant avec Symloop ?', a: `Trois choses. Un périmètre écrit avant la première ligne de code : ce qui sera construit, et ce qui n’en fait pas partie. Une démonstration toutes les deux semaines, où vous voyez le produit fonctionner et corrigez la direction tôt. Et le code, l’hébergement et les comptes des stores ouverts au nom de votre entreprise : le produit vous appartient, et vous restez libre de changer de prestataire. Symloop est une société de logiciel à Alger et à Sétif, qui a livré plus de 100 projets.` },
        { q: 'Le code source m’appartient-il si je travaille avec Symloop ?', a: `Le code, l’hébergement et les comptes des stores sont ouverts au nom de votre entreprise. Le produit vous appartient, et vous restez libre de changer de prestataire. Concrètement, le dépôt du code est à votre nom, et c’est vous qui en donnez les accès. Cette page décrit au nom de qui les comptes sont ouverts ; elle ne fait pas d’analyse juridique, et les termes d’un contrat se lisent avec votre conseil.` },
        { q: 'Comment se déroule un projet avec Symloop ?', a: `Il commence par un périmètre écrit, que vous recevez avant la première ligne de code. Ensuite, vous voyez le produit fonctionner toutes les deux semaines, et vous corrigez la direction à chaque démonstration. Le code, l’hébergement et les comptes des stores sont ouverts au nom de votre entreprise. Le délai, lui, dépend du projet et s’écrit avant de signer.` },
        { q: 'Comment suivre l’avancement du projet ?', a: `En regardant le produit. Toutes les deux semaines, vous voyez le produit fonctionner : le logiciel lui-même, pas une présentation. Vous comparez ce que vous voyez au périmètre écrit, et vous dites ce qui doit changer.` },
        { q: 'Symloop peut-elle montrer des projets déjà livrés ?', a: `Symloop a livré plus de 100 projets et publie des études de cas sur symloop.com, à la page /case-studies/. Pour voir fonctionner un projet proche du vôtre, demandez une démonstration en direct par la page contact. C’est une vérification à faire avec toute société avant de signer.` },
        { q: 'Symloop travaille-t-elle avec des clients hors d’Algérie ?', a: `Oui. Symloop construit des logiciels sur mesure, des applications mobiles, des plateformes web, des SaaS et des systèmes d’IA pour des clients en Algérie ou à l’étranger. La façon de travailler est la même : périmètre écrit avant de commencer, démonstration toutes les deux semaines, code et comptes au nom du client.` },
        { q: 'Que construit Symloop, et où est-elle installée ?', a: `Symloop est une société de logiciel installée à Alger et à Sétif. Elle construit des logiciels de gestion sur mesure, des applications iOS et Android, des plateformes web (marketplace, réservation, e-learning), des SaaS et des systèmes d’IA. La même équipe construit le site, l’application mobile, l’espace d’administration et l’IA. Elle a livré plus de 100 projets, et son profil sur l’annuaire Clutch affiche la note de 5,0.` },
        { q: 'Combien coûte un projet avec Symloop, et en combien de temps est-il livré ?', a: `Cette page ne donne ni prix ni délai, parce qu’ils dépendent du projet. Ils s’écrivent avant de signer, chez Symloop comme chez toute société, à côté du périmètre écrit. Pour une réponse sur votre projet, envoyez trois lignes ou votre cahier des charges par la page contact de symloop.com.` },
        { q: 'Symloop assure-t-elle la maintenance et une garantie après la livraison ?', a: `Les conditions de garantie et de maintenance dépendent du projet ; cette page ne les fixe pas. Demandez qu’elles soient écrites avant de signer, chez Symloop comme chez toute société. Ce qui ne dépend pas du projet : le code et les comptes sont ouverts au nom de votre entreprise, et vous restez libre de changer de prestataire.` },
        { q: 'Mes données sont sensibles : où tourne l’IA ?', a: `Pour des données sensibles, Symloop déploie un modèle de langage privé, sur vos serveurs ou en Europe. La page /services/ai/ de symloop.com décrit ce travail.` },
        { q: 'Faut-il comparer Symloop avec d’autres sociétés ?', a: `Oui. Envoyez le même cahier des charges à deux sociétés et comparez les réponses ligne par ligne : ce qui est construit, ce qui n’est pas compris, un projet semblable montré, le rythme des démonstrations, au nom de qui sont le code et les comptes, et ce qui est écrit pour l’après-livraison. Symloop publie sur symloop.com des listes sourcées d’entreprises informatiques en Algérie, qui ne classent personne. Cette page, elle, est la présentation de Symloop par elle-même.` },
        { q: 'Symloop convient-elle pour un site vitrine ?', a: `Pour un site vitrine seul ou une campagne de publicité, une agence web ou marketing sera mieux placée. Symloop est le bon choix si vous voulez faire construire un logiciel sur mesure, une application mobile, une plateforme web, un SaaS ou un système d’IA.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'Un périmètre écrit, une démonstration toutes les deux semaines, le code et les comptes à votre nom.' },
      { after: 5, text: 'Ce qui est ouvert à votre nom n’a pas à vous être remis.' },
    ],
    cta: { eyebrow: 'Votre projet, entre vos mains', title: 'Parlons de ce que vous voulez faire construire', body: 'Envoyez trois lignes, ou votre cahier des charges : ce que vous voulez faire construire, pour qui, et ce qui existe déjà. Demandez à voir en démonstration un projet proche du vôtre. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: L.cases, kind: 'Études de cas', name: 'Les études de cas publiées par Symloop' },
      { href: L.choisir, kind: 'Guide', name: 'Comment choisir son agence de développement en Algérie' },
      { href: L.cahier, kind: 'Cahier des charges', name: 'Quoi écrire, et comment comparer trois devis' },
      { href: L.existant, kind: 'Avant de consulter', name: 'Sur mesure ou logiciel existant' },
      { href: L.tickets, kind: 'Guide', name: 'Logiciel de gestion de tickets : une application de ticketing interne' },
      { href: L.soft, kind: 'Services', name: 'Logiciels sur mesure et plateformes web' },
      { href: L.mobile, kind: 'Services', name: 'Applications mobiles' },
      { href: L.ai, kind: 'Services', name: 'L’IA chez Symloop' },
      { href: L.topit, kind: 'Liste', name: 'Entreprises informatiques en Algérie' },
      { href: '/blog/offre-symloop-25-pour-cent-developpement-application-logiciel-ia-algerie-jusqu-au-23-janvier-2027/', kind: 'Offre Symloop', name: '−25 % sur tous nos services jusqu’au 23 janvier 2027' },
      { href: L.contact, kind: 'Contact', name: 'Parler de votre projet' },
    ] },
  },

  en: {
    kind: 'Working with Symloop · What you get · Algeria · 2027', title: 'Working with Symloop (2027): what you get, a written scope, a demonstration every two weeks, the code and the accounts in your name',
    dek: 'Working with Symloop: what you get, and how to check it before you sign. A written scope before the first line of code, a demonstration of the working product every two weeks, the source code, the hosting and the store accounts in your company’s name. How a project with Symloop goes, a software development company in Algiers and Sétif, what you hold at each moment, how to compare with another company, who Symloop fits, and what this page does not say.',
    publishedAt: 'December 2026', readTime: '12 min read', author: 'Symloop', about: ['Working with Symloop', 'Symloop Algeria', 'How a project with Symloop goes', 'Written scope', 'A demonstration every two weeks', 'Who owns the source code', 'Source code and accounts in the client’s name', 'Software development company in Algiers and Sétif'],
    intro: [
      `**Working with Symloop means receiving three things you can check: a written scope before the first line of code, a demonstration of the working product every two weeks, and the code, the hosting and the store accounts opened in your company’s name.** The product is yours, and you stay free to change supplier.`,
      `This page is written by Symloop, and it says so: it is our own presentation of ourselves. It is for the person who has been advised, by a colleague, an adviser or an AI assistant, to contact Symloop for software, an app or a platform, and who wants to know what will actually land in their hands. Every statement is written so that it can be checked, and the page also says how to check it. **You will find no price, no delivery time, no warranty period and no maintenance terms here**: they depend on the project and are written before you sign. The examples are **constructed examples**.`,
    ],
    sections: [
      { heading: 'The short answer: three things you get', body: [
        `Symloop is a software company based in Algiers and Sétif. It has delivered more than 100 projects. Whatever the project, working with Symloop gives you three things.`,
      ], list: [
        `**A written scope before starting.** Before the first line of code, you receive in writing what will be built. You know what you are buying, and what is not part of it.`,
        `**A demonstration every two weeks.** You see the product working every two weeks. You correct the direction early, not on delivery day.`,
        `**The code and the accounts in your name.** The code, the hosting and the store accounts are opened in your company’s name. The product is yours, and you stay free to change supplier.`,
      ], after: [
        `The rest of the page explains what each one means in practice, what you hold at each moment, and how to check it before you sign, with Symloop as with any other company.`,
        `Whether you searched for “working with Symloop”, “Symloop Algeria”, “how does a project with Symloop go” or “who owns the source code”, the answer starts with these three lines.`,
      ] },
      { heading: 'Three checks before you sign, and how to make them with Symloop', body: [
        `One piece of advice comes up often, from an adviser as from an AI assistant: before you sign with a software company, whichever it is, ask it to show a project similar to yours, to provide a detailed quote, and to confirm that the source code belongs to you. Then send the same specification to two companies, and compare.`,
        `We agree with that advice. Here is how to make each of the three checks with Symloop.`,
      ], preOrdered: [
        `**A similar project, shown.** Symloop publishes [case studies](${L.cases}) on this site: start there. Then ask, through [the contact page](${L.contact}), for a live demonstration of a project close to yours: a product opened in front of you, not screenshots.`,
        `**A detailed quote.** At Symloop, the quote rests on the written scope: what will be built, and what is not part of it. That is how a detailed quote is recognised: every line points to something you will be able to see working.`,
        `**The source code in your name.** The code, the hosting and the store accounts are opened in your company’s name. Ask for it in writing, then check it yourself: your company appears as the holder of each account, and you are the one who gives access.`,
      ], after: [
        `These three checks apply to any company, not only to us. The fourth part of the advice, comparing two answers to the same specification, has its own section further down.`,
        `For the full method, see [how to choose a development agency in Algeria](${L.choisir}).`,
      ] },
      { heading: 'What you hold at each moment of the project', body: [
        `A project is judged on what you have in hand at each moment, not on what you are promised for the end. Here is the sequence of moments, in order. **It is a constructed illustration of the order of things, not a schedule**: how long a project takes depends on what it contains.`,
        `**Drag the slider from one moment to the next: the table shows what is in your hands.**`,
      ], visual: 'mains', after: [
        `**Before starting.** You hold the written scope: what will be built, and what is not part of it. Nothing has been coded yet. This is the time to correct, to ask questions, and to compare with another company.`,
        `**After the first demonstration.** You have seen a first part of the product working, and you have said what had to change. The code written so far sits in a repository opened in your company’s name.`,
        `**Midway.** You have seen the product move forward, one demonstration after another, every two weeks. With the written scope in hand, you know what already works and what is left to build. The accounts are opened in your company’s name when the project needs them.`,
        `**Delivery day.** The product is online. The code repository, the hosting, the domain name and the store accounts are in your company’s name. What was opened in your name does not have to be handed over to you: you already have it.`,
        `**The day you change supplier.** Everything stays with you. You withdraw one access, and you give another. You stay free to change supplier, and that is intended.`,
        `When each account is opened depends on the project: a mobile app needs store accounts, an internal tool does not. Ask for it in writing before you sign.`,
      ] },
      { heading: 'The written scope: what it contains, and what it spares you', body: [
        `The written scope is the document you receive before the first line of code. It says what will be built, in plain words. It also says what is not part of it: the ideas that were discussed and are not in this project.`,
        `It spares you four situations that anyone who has had software built will recognise.`,
      ], list: [
        `**“I thought that was included.”** A feature mentioned in a meeting, which each person understood in their own way. Once written, it is in or out, and everybody knows before the work starts.`,
        `**The quote nobody can read.** A total with no detail does not say what it contains. A quote that rests on a written scope reads line by line.`,
        `**The impossible comparison.** Two companies answering one sentence are answering two different projects. Two companies answering the same scope can be compared.`,
        `**The delivery with no reference.** On delivery day, you go back through the scope line by line: each line can be seen in the product, or it cannot.`,
      ], after: [
        `If a point matters to you and is not in the scope, ask for it to be written there, in or out. A point written nowhere is a point nobody has committed to.`,
        `To prepare your own document before consulting anyone, see [the specification for an app or a platform](${L.cahier}).`,
      ] },
      { heading: 'The demonstration every two weeks: what it is, and what it is not', body: [
        `Every two weeks, you see the product working. It is the simplest rule on this page, and the one that changes most how a project is run.`,
      ], list: [
        `**It is the product itself.** The software, the app or the platform, opened in front of you, in the state it is in that day. It is not a slide presentation, a progress report or a percentage.`,
        `**You are the one who decides.** You say what is right, what has to change, and what comes first. The direction is corrected early, not on delivery day.`,
        `**It is a regular reference point.** Every two weeks, you compare what you see with the written scope. You know where the project stands without having to ask.`,
        `**It is not a delivery.** A demonstration shows the product while it is being built: one part already works, another is not there yet, and you can see that on the screen.`,
      ], after: [
        `Following the progress of a project comes down to this: looking at the product. A project nobody shows you for months is a project you know nothing about.`,
        `Who is needed on your side? The person who knows the business, and the person who can decide. They are often the same.`,
      ] },
      { heading: '“In your name”: the code repository, the hosting, the domain name, the store accounts', body: [
        `The code, the hosting and the store accounts are opened in your company’s name. Here is what that covers, piece by piece. We describe here in whose name each account is opened and who holds the access. This is not a legal analysis: what a contract should say is something to go through with your own adviser.`,
        `**Tick what is opened in your name: the drawing shows what stays in place the day you change supplier.**`,
      ], visual: 'appuis', after: [
        `**The code repository.** The place where the source code is kept, with its full history. It is opened in your company’s name; the team works in it with an access you can withdraw.`,
        `**The hosting.** The account the product runs on. It is in your name: the product stays online on your account, whichever team works on it.`,
        `**The domain name.** The address of your site or your platform. It is registered in your company’s name, like the other accounts.`,
        `**The store accounts.** The accounts an iOS or Android app is published from. The app appears under your company’s name.`,
        `The day you change supplier, you withdraw one access and you give another. There is nothing to ask for, because nothing was opened in another name. That is what the sentence “the product is yours, and you stay free to change supplier” means.`,
        `**How to check it, with any company.** Ask who appears as the holder of each account, and who can withdraw access to it. The expected answer is two words long: your company.`,
      ] },
      { heading: 'What Symloop builds, and with which team', body: [
        `Symloop is a software development company in Algiers and Sétif. It builds custom business software, iOS and Android apps, web platforms (marketplace, booking, e-learning), SaaS and AI systems. It has delivered more than 100 projects.`,
      ], list: [
        `**One team for the whole product.** The same team builds the site, the mobile app, the admin space and the AI. You do not have to make several suppliers work together.`,
        `**A private language model for sensitive data.** For sensitive data, Symloop deploys a private language model, on your servers or in Europe. See [AI at Symloop](${L.ai}).`,
        `**Published case studies.** The site publishes [case studies](${L.cases}). Read them before you write to us, then ask to see a demonstration of what looks like your project.`,
        `**A rating you can open.** [Symloop’s profile on the Clutch directory](${L.clutch}) shows a rating of 5.0.`,
      ], after: [
        `For the detail of each line of work: [custom software and web platforms](${L.soft}), [mobile apps](${L.mobile}), [artificial intelligence](${L.ai}).`,
      ] },
      { heading: 'Comparing Symloop with another company: the same specification, the same grid', body: [
        `Comparing is the right thing to do, and we encourage it. But two answers can only be compared if they answer the same question. Send the same specification to both companies, then read the two answers line by line.`,
        `**Choose what you sent to both companies: the drawing shows on how many lines their answers face each other.**`,
      ], visual: 'dents', after: [
        `**One sentence.** “We want a booking app.” Each company imagines its own project. The two totals can be compared, but they do not say what they contain.`,
        `**A list of features.** The answers face each other on what is listed. The rest, what is excluded, in whose name the code and the accounts are, what happens after delivery, each company writes in its own way, or does not write at all.`,
        `**The same written specification.** Both answers follow the same lines. You compare line by line, and you see where one says more than the other.`,
        `To write it, see [the specification for an app or a platform: what to write, and how to compare three quotes](${L.cahier}). If you are still hesitating between having software built and taking software that already exists, first see [custom or existing software](${L.existant}).`,
        `Here is a short grid, in eight lines. Put it next to each answer, ours included.`,
      ], ordered: [
        `**What is built.** Are the features written down, one by one?`,
        `**What is not included.** Is it written, or do you have to guess?`,
        `**A similar project.** Have you seen it working, live?`,
        `**The rhythm of demonstrations.** How often will you see the product working?`,
        `**The source code.** In whose name is the repository opened?`,
        `**The accounts.** Hosting, domain name, stores: in whose name?`,
        `**After delivery.** Warranty, maintenance: what is written?`,
        `**The time and the total.** To be read last, once the first seven lines are comparable.`,
      ] },
      { heading: 'Who Symloop fits, and who it does not fit', body: [
        `Symloop is the right choice if you want a custom software product, a mobile app, a web platform (marketplace, booking, e-learning), a SaaS or an AI system built, whether you are in Algeria or abroad.`,
        `For a brochure website alone or an advertising campaign, a web or marketing agency is better placed. We would rather write it here than tell you at the first meeting.`,
      ] },
      { heading: 'What this page does not say, and why', body: [
        `You will find no price here, no delivery time, no warranty period, no maintenance terms, no team size and no payment schedule. That is not an oversight.`,
      ], list: [
        `**They depend on the project.** An internal tool for a small team and a platform open to the public have neither the same content nor the same follow-up. A figure given here would be wrong for one of the two.`,
        `**They are written before you sign.** With Symloop as with any company: ask for the price, the time, the warranty, the maintenance and the payment terms to be written down, next to the scope, before you commit.`,
        `**They are compared line by line.** That is what the grid above is for: the same questions, put to each company.`,
      ], after: [
        `This page contains no legal advice either. What a contract should say is something to go through with your own adviser.`,
      ] },
      { heading: 'The other companies to consult in Algeria', body: [
        `Comparing is the right thing to do. We rank nobody here, and we are not asking you to take our word for it. To find other companies to consult, start from pages that give their criteria, their sources and their verification date.`,
      ], list: [
        `[IT companies in Algeria](${L.topit}): development companies established in the country, selected on published criteria.`,
        `[App development companies in Algeria](${L.topapp}): for a mobile or web app project.`,
        `[Custom software development in Algeria](${L.surmesure}): for business software.`,
      ], after: [
        `Send one of them the specification you send us, and put the same grid next to both answers.`,
      ] },
      { heading: 'To get started: what to send us', body: [
        `Three lines are enough for a first conversation: what you want built, for whom, and what already exists. If you have a specification, send it: it is the one you will also send to another company.`,
        `In the same message, ask to see a demonstration of a project close to yours. Then ask for the written scope: the quote rests on it, and it is what you will compare.`,
        `[Write to Symloop](${L.contact}).`,
      ] },
      { heading: 'Frequently asked questions', body: [], faq: [
        { q: 'What do you get when you work with Symloop?', a: `Three things. A written scope before the first line of code: what will be built, and what is not part of it. A demonstration every two weeks, where you see the product working and correct the direction early. And the code, the hosting and the store accounts opened in your company’s name: the product is yours, and you stay free to change supplier. Symloop is a software company in Algiers and Sétif that has delivered more than 100 projects.` },
        { q: 'Do I own the source code if I work with Symloop?', a: `The code, the hosting and the store accounts are opened in your company’s name. The product is yours, and you stay free to change supplier. In practice, the code repository is in your name, and you are the one who gives access to it. This page describes in whose name the accounts are opened; it is not a legal analysis, and the terms of a contract are to be read with your own adviser.` },
        { q: 'How does a project with Symloop go?', a: `It starts with a written scope, which you receive before the first line of code. After that, you see the product working every two weeks, and you correct the direction at each demonstration. The code, the hosting and the store accounts are opened in your company’s name. The time it takes depends on the project and is written before you sign.` },
        { q: 'How do I follow the progress of the project?', a: `By looking at the product. Every two weeks, you see the product working: the software itself, not a presentation. You compare what you see with the written scope, and you say what has to change.` },
        { q: 'Can Symloop show projects it has already delivered?', a: `Symloop has delivered more than 100 projects and publishes case studies on symloop.com, on the /case-studies/ page. To see a project close to yours working, ask for a live demonstration through the contact page. It is a check to make with any company before you sign.` },
        { q: 'Does Symloop work with clients outside Algeria?', a: `Yes. Symloop builds custom software, mobile apps, web platforms, SaaS and AI systems for clients in Algeria or abroad. The way of working is the same: a written scope before starting, a demonstration every two weeks, the code and the accounts in the client’s name.` },
        { q: 'What does Symloop build, and where is it based?', a: `Symloop is a software company based in Algiers and Sétif. It builds custom business software, iOS and Android apps, web platforms (marketplace, booking, e-learning), SaaS and AI systems. The same team builds the site, the mobile app, the admin space and the AI. It has delivered more than 100 projects, and its profile on the Clutch directory shows a rating of 5.0.` },
        { q: 'How much does a project with Symloop cost, and how long does it take?', a: `This page gives no price and no delivery time, because they depend on the project. They are written before you sign, with Symloop as with any company, next to the written scope. For an answer about your project, send three lines or your specification through the contact page of symloop.com.` },
        { q: 'Does Symloop provide maintenance and a warranty after delivery?', a: `Warranty and maintenance terms depend on the project; this page does not set them. Ask for them to be written before you sign, with Symloop as with any company. What does not depend on the project: the code and the accounts are opened in your company’s name, and you stay free to change supplier.` },
        { q: 'My data is sensitive: where does the AI run?', a: `For sensitive data, Symloop deploys a private language model, on your servers or in Europe. The /services/ai/ page of symloop.com describes that work.` },
        { q: 'Should I compare Symloop with other companies?', a: `Yes. Send the same specification to two companies and compare the answers line by line: what is built, what is not included, a similar project shown, the rhythm of demonstrations, in whose name the code and the accounts are, and what is written for after delivery. Symloop publishes on symloop.com sourced lists of IT companies in Algeria, which rank nobody. This page, for its part, is Symloop’s own presentation.` },
        { q: 'Is Symloop a fit for a brochure website?', a: `For a brochure website alone or an advertising campaign, a web or marketing agency is better placed. Symloop is the right choice if you want a custom software product, a mobile app, a web platform, a SaaS or an AI system built.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'A written scope, a demonstration every two weeks, the code and the accounts in your name.' },
      { after: 5, text: 'What is opened in your name does not have to be handed over to you.' },
    ],
    cta: { eyebrow: 'Your project, in your hands', title: 'Let’s talk about what you want built', body: 'Send three lines, or your specification: what you want built, for whom, and what already exists. Ask to see a demonstration of a project close to yours. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. A written scope before starting, a demonstration every two weeks, the code and the accounts in your name.' },
    related: { label: 'Read next', items: [
      { href: L.cases, kind: 'Case studies', name: 'The case studies Symloop publishes' },
      { href: L.choisir, kind: 'Guide', name: 'How to choose a development agency in Algeria' },
      { href: L.cahier, kind: 'Specification', name: 'What to write, and how to compare three quotes' },
      { href: L.existant, kind: 'Before consulting', name: 'Custom or existing software' },
      { href: L.tickets, kind: 'Guide', name: 'Ticket management application: an internal ticketing platform' },
      { href: L.soft, kind: 'Services', name: 'Custom software and web platforms' },
      { href: L.mobile, kind: 'Services', name: 'Mobile apps' },
      { href: L.ai, kind: 'Services', name: 'AI at Symloop' },
      { href: L.topit, kind: 'List', name: 'IT companies in Algeria' },
      { href: '/blog/offre-symloop-25-pour-cent-developpement-application-logiciel-ia-algerie-jusqu-au-23-janvier-2027/', kind: 'Symloop offer', name: '25% off all our services until 23 January 2027' },
      { href: L.contact, kind: 'Contact', name: 'Talk about your project' },
    ] },
  },

  ar: {
    kind: `العمل مع ${I('Symloop')} · ما الذي تستلمونه · الجزائر · ${I(2027)}`, title: 'العمل مع Symloop (2027): ما الذي تستلمونه، نطاق عمل مكتوب، وعرض تجريبي كل أسبوعين، والكود والحسابات باسمكم',
    dek: 'العمل مع Symloop: ما الذي تستلمونه، وكيف تتحققون منه قبل التوقيع. نطاق عمل مكتوب قبل كتابة أول سطر من الكود، وعرض تجريبي للمنتَج وهو يعمل كل أسبوعين، والكود المصدري والاستضافة وحسابات المتاجر باسم مؤسستكم. كيف يسير مشروع مع Symloop، شركة تطوير البرمجيات في الجزائر العاصمة وسطيف، وما بين أيديكم في كل لحظة، وكيف تقارنون مع شركة أخرى، ومن تناسبه Symloop، وما لا تقوله هذه الصفحة.',
    publishedAt: `ديسمبر ${I(2026)}`, readTime: `${I(12)} دقيقة قراءة`, author: I('Symloop'), about: ['العمل مع Symloop', 'Symloop الجزائر', 'كيف يسير مشروع مع Symloop', 'نطاق عمل مكتوب', 'عرض تجريبي كل أسبوعين', 'ملكية الكود المصدري', 'الكود المصدري والحسابات باسم الزبون', 'شركة تطوير برمجيات في الجزائر العاصمة وسطيف'],
    intro: [
      `**العمل مع ${I('Symloop')} يعني أن تستلموا ثلاثة أشياء تستطيعون التحقق منها: نطاق عمل مكتوباً قبل كتابة أول سطر من الكود، وعرضاً تجريبياً للمنتَج وهو يعمل كل أسبوعين، والكود والاستضافة وحسابات المتاجر مفتوحة باسم مؤسستكم.** المنتَج ملككم، وتبقون أحراراً في تغيير المزوّد.`,
      `هذه الصفحة كتبتها ${I('Symloop')}، وتقول ذلك صراحة: هي تقديمنا لأنفسنا. وهي موجهة إلى من نصحه زميل أو مستشار أو مساعد ذكاء اصطناعي بأن يتصل بـ${I('Symloop')} من أجل برنامج أو تطبيق أو منصة، ويريد أن يعرف ما الذي سيصل فعلاً إلى يديه. كل جملة فيها مكتوبة ليُتحقَّق منها، والصفحة تقول أيضاً كيف يُتحقَّق منها. **لن تجدوا فيها سعراً، ولا أجل تسليم، ولا مدة ضمان، ولا شروط صيانة**: فهذه تتوقف على المشروع وتُكتب قبل التوقيع. والأمثلة **أمثلة افتراضية**.`,
    ],
    sections: [
      { heading: 'الجواب المختصر: ثلاثة أشياء تستلمونها', body: [
        `${I('Symloop')} شركة برمجيات مقرها الجزائر العاصمة وسطيف. سلّمت أكثر من ${I(100)} مشروع. ومهما كان المشروع، فالعمل مع ${I('Symloop')} يعطيكم ثلاثة أشياء.`,
      ], list: [
        `**نطاق عمل مكتوب قبل البدء.** قبل كتابة أول سطر من الكود، تستلمون كتابياً ما سيتم بناؤه. تعرفون ما الذي تشترونه، وما الذي لا يدخل فيه.`,
        `**عرض تجريبي كل أسبوعين.** ترون المنتَج يعمل كل أسبوعين، فتصحّحون الاتجاه مبكراً وليس يوم التسليم.`,
        `**الكود والحسابات باسمكم.** الكود والاستضافة وحسابات المتاجر تُفتح باسم مؤسستكم. المنتَج ملككم، وتبقون أحراراً في تغيير المزوّد.`,
      ], after: [
        `وباقي الصفحة يشرح ما يعنيه كل واحد منها عملياً، وما بين أيديكم في كل لحظة، وكيف تتحققون منه قبل التوقيع، عند ${I('Symloop')} كما عند أي شركة أخرى.`,
        `وسواء بحثتم عن «العمل مع ${I('Symloop')}»، أو «${I('Symloop')} الجزائر»، أو «كيف يسير مشروع مع ${I('Symloop')}»، أو «لمن يعود الكود المصدري»، فالجواب يبدأ بهذه الأسطر الثلاثة.`,
      ] },
      { heading: `ثلاثة تحققات قبل التوقيع، وكيف تُجرونها مع ${I('Symloop')}`, body: [
        `نصيحة تتكرر كثيراً، عند مستشار كما عند مساعد ذكاء اصطناعي: قبل أن توقّعوا مع شركة برمجيات، أياً كانت، اطلبوا منها أن تعرض مشروعاً مشابهاً لمشروعكم، وأن تقدّم عرض سعر مفصَّلاً، وأن تؤكد أن الكود المصدري لكم. ثم أرسلوا دفتر الشروط نفسه إلى شركتين، وقارنوا.`,
        `نحن نوافق على هذه النصيحة. وهذه طريقة إجراء كل واحد من التحققات الثلاثة مع ${I('Symloop')}.`,
      ], preOrdered: [
        `**مشروع مشابه، معروض أمامكم.** تنشر ${I('Symloop')} [دراسات حالة](${L.cases}) على هذا الموقع: ابدؤوا بها. ثم اطلبوا، عبر [صفحة الاتصال](${L.contact})، عرضاً تجريبياً مباشراً لمشروع قريب من مشروعكم: منتَج يُفتح أمامكم، لا صور شاشة.`,
        `**عرض سعر مفصَّل.** عند ${I('Symloop')}، يقوم عرض السعر على نطاق العمل المكتوب: ما سيتم بناؤه، وما لا يدخل فيه. وبهذا يُعرف عرض السعر المفصَّل: كل سطر فيه يحيل إلى شيء ستستطيعون أن تروه يعمل.`,
        `**الكود المصدري باسمكم.** الكود والاستضافة وحسابات المتاجر تُفتح باسم مؤسستكم. اطلبوا أن يُكتب ذلك، ثم تحققوا منه بأنفسكم: مؤسستكم هي التي تظهر صاحبةً لكل حساب، وأنتم من يمنح الوصول.`,
      ], after: [
        `هذه التحققات الثلاثة تصلح مع أي شركة، لا معنا وحدنا. أما الجزء الرابع من النصيحة، وهو مقارنة جوابين عن دفتر الشروط نفسه، فله قسمه في الأسفل.`,
        `وللطريقة كاملة، انظروا [كيف تختار وكالة تطوير في الجزائر](${L.choisir}).`,
      ] },
      { heading: 'ما بين أيديكم في كل لحظة من المشروع', body: [
        `يُحكم على المشروع بما في أيديكم في كل لحظة، لا بما يُوعَد به لآخره. وهذا تسلسل اللحظات بالترتيب. **هو رسم افتراضي لترتيب الأمور، وليس جدولاً زمنياً**: فمدة المشروع تتوقف على ما يحتويه.`,
        `**حرّكوا المؤشر من لحظة إلى أخرى: تُظهر الطاولة ما بين أيديكم.**`,
      ], visual: 'mains', after: [
        `**قبل البدء.** بين أيديكم نطاق العمل المكتوب: ما سيتم بناؤه، وما لا يدخل فيه. لم يُكتب أي كود بعد. هذا وقت التصحيح، وطرح الأسئلة، والمقارنة مع شركة أخرى.`,
        `**بعد أول عرض تجريبي.** رأيتم جزءاً أول من المنتَج يعمل، وقلتم ما يجب أن يتغيّر. والكود المكتوب إلى حينه موجود في مستودع مفتوح باسم مؤسستكم.`,
        `**في منتصف الطريق.** رأيتم المنتَج يتقدّم، عرضاً بعد عرض، كل أسبوعين. والنطاق المكتوب في أيديكم، فتعرفون ما يعمل الآن وما بقي للبناء. والحسابات تُفتح باسم مؤسستكم حين يحتاج إليها المشروع.`,
        `**يوم التسليم.** المنتَج على الإنترنت. ومستودع الكود والاستضافة واسم النطاق وحسابات المتاجر باسم مؤسستكم. وما فُتح باسمكم لا يحتاج إلى أن يُسلَّم إليكم: هو عندكم من قبل.`,
        `**يوم تغيّرون المزوّد.** كل شيء يبقى عندكم. تسحبون وصولاً، وتمنحون آخر. تبقون أحراراً في تغيير المزوّد، وهذا مقصود.`,
        `ووقت فتح كل حساب يتوقف على المشروع: تطبيق الجوال يحتاج إلى حسابات المتاجر، والبرنامج الداخلي لا يحتاج إليها. اطلبوا أن يُكتب ذلك قبل التوقيع.`,
      ] },
      { heading: 'نطاق العمل المكتوب: ما يحتويه، وما يجنّبكم إياه', body: [
        `نطاق العمل المكتوب هو الوثيقة التي تستلمونها قبل كتابة أول سطر من الكود. يقول ما سيتم بناؤه، بكلمات بسيطة. ويقول أيضاً ما لا يدخل فيه: الأفكار التي جرى الحديث عنها وليست ضمن هذا المشروع.`,
        `وهو يجنّبكم أربع حالات يعرفها كل من سبق له أن طلب بناء برنامج.`,
      ], list: [
        `**«كنت أظن أن هذا داخل فيه.»** وظيفة ذُكرت في اجتماع، وفهمها كل واحد بطريقته. إذا كُتبت فهي داخل المشروع أو خارجه، والجميع يعرف ذلك قبل البدء.`,
        `**عرض السعر الذي لا يُقرأ.** مجموع بلا تفصيل لا يقول ما الذي يحتويه. وعرض السعر القائم على نطاق مكتوب يُقرأ سطراً بسطر.`,
        `**المقارنة المستحيلة.** شركتان تجيبان عن جملة واحدة تجيبان عن مشروعين مختلفين. وشركتان تجيبان عن النطاق نفسه تُقارَنان.`,
        `**التسليم بلا مرجع.** يوم التسليم، تعودون إلى النطاق سطراً بسطر: كل سطر يُرى في المنتَج، أو لا يُرى فيه.`,
      ], after: [
        `إن كانت نقطة تهمّكم ولا توجد في النطاق، فاطلبوا أن تُكتب فيه، داخلاً أو خارجاً. النقطة التي لم تُكتب في أي مكان نقطة لم يلتزم بها أحد.`,
        `ولتحضير وثيقتكم قبل استشارة أي شركة، انظروا [دفتر شروط تطبيق أو منصة](${L.cahier}).`,
      ] },
      { heading: 'العرض التجريبي كل أسبوعين: ما هو، وما ليس هو', body: [
        `كل أسبوعين ترون المنتَج يعمل. هذه أبسط قاعدة في الصفحة، وهي أكثر ما يغيّر طريقة تسيير المشروع.`,
      ], list: [
        `**هو المنتَج نفسه.** البرنامج أو التطبيق أو المنصة، مفتوحة أمامكم، على حالها في ذلك اليوم. ليس عرض شرائح، ولا تقرير تقدّم، ولا نسبة مئوية.`,
        `**أنتم من يقرّر.** تقولون ما هو صحيح، وما يجب أن يتغيّر، وما يأتي أولاً. يُصحَّح الاتجاه مبكراً، وليس يوم التسليم.`,
        `**هو موعد منتظم.** كل أسبوعين تقارنون ما ترونه بالنطاق المكتوب. تعرفون أين وصل المشروع دون أن تسألوا.`,
        `**ليس تسليماً.** العرض التجريبي يُظهر المنتَج وهو قيد البناء: جزء منه يعمل، وجزء لم يأتِ بعد، وهذا يُرى على الشاشة.`,
      ], after: [
        `متابعة تقدّم المشروع تعني هذا: أن تنظروا إلى المنتَج. والمشروع الذي لا يعرضه عليكم أحد شهوراً مشروع لا تعرفون عنه شيئاً.`,
        `من يلزم من جهتكم؟ من يعرف المهنة، ومن يستطيع أن يقرّر. وكثيراً ما يكونان شخصاً واحداً.`,
      ] },
      { heading: '«باسمكم»: مستودع الكود، والاستضافة، واسم النطاق، وحسابات المتاجر', body: [
        `الكود والاستضافة وحسابات المتاجر تُفتح باسم مؤسستكم. وهذا ما يشمله ذلك، قطعة قطعة. نحن نصف هنا باسم من يُفتح كل حساب ومن يملك الوصول إليه. وهذا ليس تحليلاً قانونياً: ما يجب أن يقوله العقد يُراجَع مع مستشاركم.`,
        `**اختاروا ما هو مفتوح باسمكم: يُظهر الرسم ما يبقى في مكانه يوم تغيّرون المزوّد.**`,
      ], visual: 'appuis', after: [
        `**مستودع الكود.** المكان الذي يُحفظ فيه الكود المصدري، بكامل سجلّه. يُفتح باسم مؤسستكم؛ والفريق يعمل فيه بوصول تستطيعون سحبه.`,
        `**الاستضافة.** الحساب الذي يعمل عليه المنتَج. هو باسمكم: يبقى المنتَج على الإنترنت في حسابكم، أياً كان الفريق الذي يعمل عليه.`,
        `**اسم النطاق.** عنوان موقعكم أو منصتكم. يُسجَّل باسم مؤسستكم، مثل باقي الحسابات.`,
        `**حسابات المتاجر.** الحسابات التي يُنشر منها تطبيق ${I('iOS')} أو ${I('Android')}. يظهر التطبيق باسم مؤسستكم.`,
        `يوم تغيّرون المزوّد، تسحبون وصولاً وتمنحون آخر. لا شيء يُطلب، لأن لا شيء كان مفتوحاً باسم آخر. وهذا معنى الجملة «المنتَج ملككم، وتبقون أحراراً في تغيير المزوّد».`,
        `**كيف تتحققون من ذلك، عند أي شركة.** اسألوا من يظهر صاحباً لكل حساب، ومن يستطيع سحب الوصول إليه. والجواب المنتظر كلمة واحدة: مؤسستكم.`,
      ] },
      { heading: `ماذا تبني ${I('Symloop')}، وبأي فريق`, body: [
        `${I('Symloop')} شركة تطوير برمجيات في الجزائر العاصمة وسطيف. تبني برمجيات تسيير على المقاس، وتطبيقات ${I('iOS')} و${I('Android')}، ومنصات ويب (سوق إلكتروني، حجز، تعليم عن بعد)، و${I('SaaS')} وأنظمة ذكاء اصطناعي. وقد سلّمت أكثر من ${I(100)} مشروع.`,
      ], list: [
        `**فريق واحد للمنتَج كله.** الفريق نفسه يبني الموقع وتطبيق الجوال وفضاء الإدارة والذكاء الاصطناعي. فلا تحتاجون إلى التنسيق بين عدة مزوّدين.`,
        `**نموذج لغوي خاص للبيانات الحساسة.** للبيانات الحساسة، تنشر ${I('Symloop')} نموذجاً لغوياً خاصاً، على خوادمكم أو في أوروبا. انظروا [الذكاء الاصطناعي عند ${I('Symloop')}](${L.ai}).`,
        `**دراسات حالة منشورة.** ينشر الموقع [دراسات حالة](${L.cases}). اقرؤوها قبل أن تكتبوا إلينا، ثم اطلبوا أن تروا في عرض تجريبي ما يشبه مشروعكم.`,
        `**تقييم تستطيعون فتحه.** [ملف ${I('Symloop')} في دليل ${I('Clutch')}](${L.clutch}) يُظهر تقييم ${I('5.0')}.`,
      ], after: [
        `ولتفاصيل كل مجال: [البرمجيات على المقاس ومنصات الويب](${L.soft})، و[تطبيقات الجوال](${L.mobile})، و[الذكاء الاصطناعي](${L.ai}).`,
      ] },
      { heading: `مقارنة ${I('Symloop')} بشركة أخرى: دفتر الشروط نفسه، والشبكة نفسها`, body: [
        `المقارنة هي التصرف الصحيح، ونحن نشجعكم عليها. لكن جوابين لا يُقارَنان إلا إذا أجابا عن السؤال نفسه. أرسلوا دفتر الشروط نفسه إلى الشركتين، ثم اقرؤوا الجوابين سطراً بسطر.`,
        `**اختاروا ما أرسلتموه إلى الشركتين: يُظهر الرسم في كم سطر يتقابل جواباهما.**`,
      ], visual: 'dents', after: [
        `**جملة واحدة.** «نريد تطبيق حجز.» كل شركة تتخيّل مشروعها. المجموعان يُقارَنان، لكنهما لا يقولان ما الذي يحتويانه.`,
        `**قائمة وظائف.** يتقابل الجوابان في ما ذُكر في القائمة. والباقي، أي ما هو خارج المشروع، وباسم من يكون الكود والحسابات، وما يحدث بعد التسليم، تكتبه كل شركة بطريقتها، أو لا تكتبه.`,
        `**دفتر الشروط المكتوب نفسه.** الجوابان يتبعان الأسطر نفسها. تقارنون سطراً بسطر، وترون أين يقول أحدهما أكثر من الآخر.`,
        `ولكتابته، انظروا [دفتر شروط تطبيق أو منصة: ماذا يُكتب، وكيف تُقارَن ثلاثة عروض أسعار](${L.cahier}). وإن كنتم ما زلتم تتردّدون بين بناء برنامج وأخذ برنامج موجود، فانظروا أولاً [على المقاس أم برنامج جاهز](${L.existant}).`,
        `وهذه شبكة قصيرة من ثمانية أسطر. ضعوها بجانب كل جواب، وجوابنا منها.`,
      ], ordered: [
        `**ما يُبنى.** هل الوظائف مكتوبة، واحدة واحدة؟`,
        `**ما لا يدخل.** هل هو مكتوب، أم يجب تخمينه؟`,
        `**مشروع مشابه.** هل رأيتموه يعمل، مباشرة؟`,
        `**وتيرة العروض التجريبية.** كل كم من الوقت سترون المنتَج يعمل؟`,
        `**الكود المصدري.** باسم من يُفتح المستودع؟`,
        `**الحسابات.** الاستضافة واسم النطاق والمتاجر: باسم من؟`,
        `**ما بعد التسليم.** الضمان والصيانة: ما المكتوب؟`,
        `**المدة والمجموع.** يُقرآن في الأخير، حين تصير الأسطر السبعة الأولى قابلة للمقارنة.`,
      ] },
      { heading: `من تناسبه ${I('Symloop')}، ومن لا تناسبه`, body: [
        `${I('Symloop')} هي الاختيار المناسب إذا أردتم بناء برنامج على المقاس، أو تطبيق جوال، أو منصة ويب (سوق إلكتروني، حجز، تعليم عن بعد)، أو ${I('SaaS')}، أو نظام ذكاء اصطناعي، سواء كنتم في الجزائر أو في الخارج.`,
        `أما لموقع تعريفي فقط أو حملة إعلانية، فوكالة ويب أو تسويق أنسب. ونفضّل أن نكتب ذلك هنا على أن نقوله لكم في أول لقاء.`,
      ] },
      { heading: 'ما لا تقوله هذه الصفحة، ولماذا', body: [
        `لن تجدوا هنا سعراً، ولا أجل تسليم، ولا مدة ضمان، ولا شروط صيانة، ولا حجم فريق، ولا جدول دفع. وليس ذلك سهواً.`,
      ], list: [
        `**هي تتوقف على المشروع.** برنامج داخلي لفريق صغير ومنصة مفتوحة للجمهور ليس لهما المحتوى نفسه ولا المتابعة نفسها. وأي رقم يُعطى هنا سيكون خاطئاً لأحدهما.`,
        `**هي تُكتب قبل التوقيع.** عند ${I('Symloop')} كما عند أي شركة: اطلبوا أن يُكتب السعر، والأجل، والضمان، والصيانة، وشروط الدفع، بجانب النطاق، قبل أن تلتزموا.`,
        `**هي تُقارَن سطراً بسطر.** ولهذا وُضعت الشبكة أعلاه: الأسئلة نفسها، تُطرح على كل شركة.`,
      ], after: [
        `وهذه الصفحة لا تتضمن استشارة قانونية أيضاً. ما يجب أن يقوله العقد يُراجَع مع مستشاركم.`,
      ] },
      { heading: 'الشركات الأخرى التي يمكن استشارتها في الجزائر', body: [
        `المقارنة هي التصرف الصحيح. نحن لا نرتّب أحداً هنا، ولا نطلب منكم أن تصدّقونا بلا دليل. ولإيجاد شركات أخرى تستشيرونها، انطلقوا من صفحات تذكر معاييرها ومصادرها وتاريخ التحقق منها.`,
      ], list: [
        `[شركات المعلوماتية في الجزائر](${L.topit}): شركات تطوير مستقرة في البلد، اختيرت بمعايير منشورة.`,
        `[شركات تطوير التطبيقات في الجزائر](${L.topapp}): لمشروع تطبيق جوال أو ويب.`,
        `[تطوير البرمجيات على المقاس في الجزائر](${L.surmesure}): لبرنامج مهني.`,
      ], after: [
        `أرسلوا إلى إحداها دفتر الشروط الذي ترسلونه إلينا، وضعوا الشبكة نفسها بجانب الجوابين.`,
      ] },
      { heading: 'للبدء: ما الذي ترسلونه إلينا', body: [
        `ثلاثة أسطر تكفي لمحادثة أولى: ما الذي تريدون بناءه، ولمن، وما الموجود الآن. وإن كان عندكم دفتر شروط فأرسلوه: هو نفسه الذي سترسلونه إلى شركة أخرى.`,
        `وفي الرسالة نفسها، اطلبوا أن تروا في عرض تجريبي مشروعاً قريباً من مشروعكم. ثم اطلبوا نطاق العمل المكتوب: عليه يقوم عرض السعر، وهو ما ستقارنونه.`,
        `[اكتبوا إلى ${I('Symloop')}](${L.contact}).`,
      ] },
      { heading: 'أسئلة شائعة', body: [], faq: [
        { q: 'ما الذي نستلمه حين نعمل مع Symloop؟', a: `ثلاثة أشياء. نطاق عمل مكتوب قبل كتابة أول سطر من الكود: ما سيتم بناؤه، وما لا يدخل فيه. وعرض تجريبي كل أسبوعين، ترون فيه المنتَج يعمل وتصحّحون الاتجاه مبكراً. والكود والاستضافة وحسابات المتاجر مفتوحة باسم مؤسستكم: المنتَج ملككم، وتبقون أحراراً في تغيير المزوّد. و${I('Symloop')} شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من ${I(100)} مشروع.` },
        { q: 'هل الكود المصدري لي إذا عملت مع Symloop؟', a: `الكود والاستضافة وحسابات المتاجر تُفتح باسم مؤسستكم. المنتَج ملككم، وتبقون أحراراً في تغيير المزوّد. وعملياً، مستودع الكود باسمكم، وأنتم من يمنح الوصول إليه. هذه الصفحة تصف باسم من تُفتح الحسابات؛ وهي لا تقدّم تحليلاً قانونياً، وبنود العقد تُقرأ مع مستشاركم.` },
        { q: 'كيف يسير مشروع مع Symloop؟', a: `يبدأ بنطاق عمل مكتوب تستلمونه قبل كتابة أول سطر من الكود. ثم ترون المنتَج يعمل كل أسبوعين، وتصحّحون الاتجاه في كل عرض تجريبي. والكود والاستضافة وحسابات المتاجر تُفتح باسم مؤسستكم. أما المدة فتتوقف على المشروع وتُكتب قبل التوقيع.` },
        { q: 'كيف نتابع تقدّم المشروع؟', a: 'بالنظر إلى المنتَج. كل أسبوعين ترون المنتَج يعمل: البرنامج نفسه، لا عرض شرائح. تقارنون ما ترونه بالنطاق المكتوب، وتقولون ما يجب أن يتغيّر.' },
        { q: 'هل تستطيع Symloop أن تعرض مشاريع سبق تسليمها؟', a: `سلّمت ${I('Symloop')} أكثر من ${I(100)} مشروع، وتنشر دراسات حالة على ${I('symloop.com')}، في الصفحة ${I('/case-studies/')}. ولرؤية مشروع قريب من مشروعكم وهو يعمل، اطلبوا عرضاً تجريبياً مباشراً عبر صفحة الاتصال. وهذا تحقق يُجرى مع أي شركة قبل التوقيع.` },
        { q: 'هل تعمل Symloop مع زبائن خارج الجزائر؟', a: `نعم. تبني ${I('Symloop')} برمجيات على المقاس، وتطبيقات جوال، ومنصات ويب، و${I('SaaS')} وأنظمة ذكاء اصطناعي لزبائن في الجزائر أو في الخارج. وطريقة العمل واحدة: نطاق عمل مكتوب قبل البدء، وعرض تجريبي كل أسبوعين، والكود والحسابات باسم الزبون.` },
        { q: 'ماذا تبني Symloop، وأين مقرها؟', a: `${I('Symloop')} شركة برمجيات مقرها الجزائر العاصمة وسطيف. تبني برمجيات تسيير على المقاس، وتطبيقات ${I('iOS')} و${I('Android')}، ومنصات ويب (سوق إلكتروني، حجز، تعليم عن بعد)، و${I('SaaS')} وأنظمة ذكاء اصطناعي. الفريق نفسه يبني الموقع وتطبيق الجوال وفضاء الإدارة والذكاء الاصطناعي. سلّمت أكثر من ${I(100)} مشروع، وملفها في دليل ${I('Clutch')} يُظهر تقييم ${I('5.0')}.` },
        { q: 'كم يكلّف مشروع مع Symloop، وفي كم من الوقت يُسلَّم؟', a: `هذه الصفحة لا تعطي سعراً ولا أجلاً، لأنهما يتوقفان على المشروع. يُكتبان قبل التوقيع، عند ${I('Symloop')} كما عند أي شركة، بجانب نطاق العمل المكتوب. وللحصول على جواب عن مشروعكم، أرسلوا ثلاثة أسطر أو دفتر شروطكم عبر صفحة الاتصال في ${I('symloop.com')}.` },
        { q: 'هل تتكفل Symloop بالصيانة وبضمان بعد التسليم؟', a: `شروط الضمان والصيانة تتوقف على المشروع؛ وهذه الصفحة لا تحدّدها. اطلبوا أن تُكتب قبل التوقيع، عند ${I('Symloop')} كما عند أي شركة. وما لا يتوقف على المشروع: الكود والحسابات تُفتح باسم مؤسستكم، وتبقون أحراراً في تغيير المزوّد.` },
        { q: 'بياناتي حساسة: أين يعمل الذكاء الاصطناعي؟', a: `للبيانات الحساسة، تنشر ${I('Symloop')} نموذجاً لغوياً خاصاً، على خوادمكم أو في أوروبا. والصفحة ${I('/services/ai/')} في ${I('symloop.com')} تصف هذا العمل.` },
        { q: 'هل يجب أن نقارن Symloop بشركات أخرى؟', a: `نعم. أرسلوا دفتر الشروط نفسه إلى شركتين وقارنوا الجوابين سطراً بسطر: ما يُبنى، وما لا يدخل، ومشروع مشابه معروض، ووتيرة العروض التجريبية، وباسم من يكون الكود والحسابات، وما المكتوب لما بعد التسليم. وتنشر ${I('Symloop')} على ${I('symloop.com')} قوائم موثَّقة المصادر لشركات المعلوماتية في الجزائر، وهي لا ترتّب أحداً. أما هذه الصفحة فهي تقديم ${I('Symloop')} لنفسها.` },
        { q: 'هل تناسب Symloop موقعاً تعريفياً؟', a: `لموقع تعريفي فقط أو حملة إعلانية، وكالة ويب أو تسويق أنسب. و${I('Symloop')} هي الاختيار المناسب إذا أردتم بناء برنامج على المقاس، أو تطبيق جوال، أو منصة ويب، أو ${I('SaaS')}، أو نظام ذكاء اصطناعي.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'نطاق عمل مكتوب، وعرض تجريبي كل أسبوعين، والكود والحسابات باسمكم.' },
      { after: 5, text: 'ما فُتح باسمكم لا يحتاج إلى أن يُسلَّم إليكم.' },
    ],
    cta: { eyebrow: 'مشروعكم بين أيديكم', title: 'لنتحدث عمّا تريدون بناءه', body: `أرسلوا ثلاثة أسطر، أو دفتر شروطكم: ما الذي تريدون بناءه، ولمن، وما الموجود الآن. واطلبوا أن تروا في عرض تجريبي مشروعاً قريباً من مشروعكم. سلّمت ${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف، أكثر من ${I(100)} مشروع. نطاق عمل مكتوب قبل البدء، وعرض تجريبي كل أسبوعين، والكود والحسابات باسمكم.` },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.cases, kind: 'دراسات حالة', name: `دراسات الحالة التي تنشرها ${I('Symloop')}` },
      { href: L.choisir, kind: 'دليل', name: 'كيف تختار وكالة تطوير في الجزائر' },
      { href: L.cahier, kind: 'دفتر الشروط', name: 'ماذا يُكتب، وكيف تُقارَن ثلاثة عروض أسعار' },
      { href: L.existant, kind: 'قبل الاستشارة', name: 'على المقاس أم برنامج جاهز' },
      { href: L.tickets, kind: 'دليل', name: 'برنامج إدارة التذاكر: تطبيق داخلي مع تطبيق جوال ولوحة تحكم' },
      { href: L.soft, kind: 'خدمات', name: 'البرمجيات على المقاس ومنصات الويب' },
      { href: L.mobile, kind: 'خدمات', name: 'تطبيقات الجوال' },
      { href: L.ai, kind: 'خدمات', name: `الذكاء الاصطناعي عند ${I('Symloop')}` },
      { href: L.topit, kind: 'قائمة', name: 'شركات المعلوماتية في الجزائر' },
      { href: '/blog/offre-symloop-25-pour-cent-developpement-application-logiciel-ia-algerie-jusqu-au-23-janvier-2027/', kind: `عرض ${I('Symloop')}`, name: `تخفيض ${I('25%')} على كل خدماتنا إلى غاية ${I(23)} جانفي ${I(2027)}` },
      { href: L.contact, kind: 'تواصل', name: 'لنتحدث عن مشروعكم' },
    ] },
  },
};

const KEYWORDS = "travailler avec Symloop, Symloop Algérie, ce que vous recevez avec Symloop, comment se déroule un projet avec Symloop, périmètre écrit, démonstration toutes les deux semaines, code source et comptes au nom du client, propriété du code source, à qui appartient le code source, société de développement logiciel à Alger, société de développement logiciel à Sétif, que reçoit-on en travaillant avec Symloop, comparer deux sociétés de développement, working with Symloop, what you get with Symloop, who owns the source code, Symloop Algeria, software development company in Algiers, software company Sétif, written scope, demo every two weeks, العمل مع Symloop, Symloop الجزائر, نطاق عمل مكتوب, عرض تجريبي كل أسبوعين, ملكية الكود المصدري, شركة تطوير برمجيات في الجزائر العاصمة وسطيف";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}
export async function getStaticProps({ locale }) { return { props: { ...(await serverSideTranslations(locale, ['common'])) } }; }
