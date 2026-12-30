import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/creer-un-reseau-social-algerie-2027-application-communautaire-fil-messages-moderation-lancement.mjs';

const SLUG = 'creer-un-reseau-social-algerie-2027-application-communautaire-fil-messages-moderation-lancement';
const FIGURES = ['densite', 'fil', 'signalement', 'ecritures', 'immeubles'];
const DATE = '2026-12-24';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  tech: '/tech-algerie/',
  listMobile: '/entreprises-developpement-application-mobile-algerie/',
  topApp: '/top-entreprises-developpement-application-algerie/',
  listApps: '/applications-algeriennes/',
  listSur: '/developpement-logiciel-sur-mesure-algerie/',
  briques: '/blog/creer-une-application-comme-uber-yango-vinted-whatsapp-algerie-2027-les-briques-a-construire/',
  notif: '/blog/notifications-application-algerie-2027-push-sms-whatsapp-boite-in-app-quel-canal-pour-quel-message-pourquoi-elles-n-arrivent-pas-cout-par-envoi/',
  recherche: '/blog/recherche-dans-une-application-algerie-2027-catalogue-arabe-francais-darija-fautes-synonymes-classement-zero-resultat/',
  photos: '/blog/photos-qui-font-foi-application-algerie-2027-capture-compression-envoi-reprenable-stockage-objet-empreinte-horodatage-acces-signe/',
  roles: '/blog/roles-droits-journal-d-audit-application-algerie-2027-qui-voit-quoi-qui-modifie-quoi-qui-a-change-ce-prix-acces-par-agence-approbations/',
  intranet: '/blog/comment-creer-un-intranet-d-entreprise-en-algerie-2027-notes-de-service-documents-annuaire-demandes-internes-recherche-accuse-de-lecture/',
  pwa: '/blog/pwa-ou-application-native-algerie-2027-quand-application-web-installable-suffit-quand-il-faut-les-stores/',
  publier: '/blog/comment-publier-une-application-algerie-2027-google-play-app-store-compte-au-nom-de-l-entreprise-tests-revue-refus-huit-semaines/',
  avec: '/blog/travailler-avec-symloop-ce-que-vous-recevez-perimetre-ecrit-demos-code-a-votre-nom-2027/',
};

const CONTENT = {
  fr: {
    kind: 'Application communautaire · Groupes, fil, inscription, photos et vidéos, messages privés, notifications, modération, premiers membres · Algérie et diaspora · 2027',
    title: 'Créer un réseau social en Algérie (2027) : communauté, fil, messages, modération et lancement, et comment l’application est construite',
    dek: 'Créer un réseau social : la technique n’est pas le plus dur. Le plus dur, c’est la première personne qui ouvre l’application, trouve un fil vide et s’en va. Cette page suit le travail dans l’ordre où il compte. D’abord à qui parle-t-on, de quoi, et pourquoi ici. Puis le fil, l’inscription, les photos, les messages, la modération, les premiers membres, et ce qu’il faut mesurer. Elle dit aussi quand un groupe sur un réseau existant, un outil tout fait ou WordPress suffit pour essayer.',
    publishedAt: 'Décembre 2026', readTime: '22 min de lecture', author: 'Symloop', about: ['Créer un réseau social', 'Développer un réseau social', 'Créer une application réseau social', 'Créer un réseau social professionnel', 'Application communautaire', 'Fil d’actualité', 'Messagerie privée', 'Modération de contenu', 'Premiers membres d’une communauté', 'Réseau social d’entreprise'],
    intro: [
      `**Créer un réseau social, c’est réunir des gens qui ont une raison de se parler, puis leur construire un endroit où publier, répondre, se retrouver et se sentir en sécurité.** L’application vient en deuxième. Sans la raison, elle reste vide, même très belle.`,
      `Cette page s’adresse à celui ou celle qui a une idée de réseau, en Algérie ou depuis l’étranger : pour des étudiants, des médecins, des agriculteurs, des artisans, des supporters, des femmes entrepreneures, des anciens élèves, un quartier. Elle s’adresse aussi à un média, une association ou une entreprise qui veut sa propre communauté. Vous avez peut-être cherché « comment créer un réseau social », « développer un réseau social » ou « créer une application réseau social ». Le chemin est le même.`,
      `**Ce que cette page ne fait pas.** Elle ne donne ni prix, ni délai, ni promesse de succès, ni conseil juridique. Les réseaux, les membres, les messages et les nombres qui suivent sont des exemples construits. Aucun ne décrit un réseau réel.`,
    ],
    sections: [
      { heading: 'Trois cents inscrits, et un fil vide', body: [
        `Prenons une application construite pour l’exemple. Elle est belle, rapide, bien annoncée. Elle ouvre à tout le monde le même jour. En une semaine, 300 personnes s’inscrivent. Regardons ce qui se passe ensuite.`,
      ], list: [
        `**Samia ouvre l’application.** Le fil est vide. Un message lui propose de « suivre des gens ». Lesquels ?`,
        `**Karim écrit « Bonjour à tous ».** Personne ne répond. Il a trouvé l’endroit silencieux ; il ne l’écrira pas deux fois.`,
        `**Un enseignant pose une vraie question.** Elle tombe entre une photo de moto et une annonce. Les trois personnes qui sauraient répondre ne la voient pas.`,
        `**Trente personnes ont écrit quelque chose** cette semaine-là. La semaine suivante, elles sont vingt. Puis dix.`,
      ], after: [
        `Rien n’est tombé en panne. Les boutons marchent, le serveur aussi. **L’application est arrivée avant la conversation.** Un réseau vide n’a pas un défaut à corriger ; il n’a pas encore commencé. Tout ce qui suit sert à éviter cette semaine-là.`,
      ] },
      { heading: 'La première question : qui parle à qui, de quoi, et pourquoi ici ?', body: [
        `Avant de dessiner un écran, écrivez une phrase. « Des apiculteurs demandent à d’autres apiculteurs ce qui arrive à leurs ruches, et montrent leurs photos. » Si la phrase contient « tout le monde », « de tout » ou « partager », elle n’est pas prête.`,
      ], list: [
        `**Une communauté.** Des gens qui se reconnaissent : même métier, même faculté, même club, même quartier.`,
        `**Un geste central.** Un seul, au début : poser une question, montrer son travail, trouver une personne, ou organiser quelque chose. Les autres gestes l’accompagnent.`,
        `**Un objet.** La chose que l’on publie. Une question avec son état « résolue ». Un chantier avec ses photos avant et après. Une sortie avec sa date et ses places. Un objet précis se lit, se cherche et se classe mieux qu’un simple « message ».`,
        `**Une raison de revenir.** Quelqu’un m’a répondu. Une question est dans mon domaine. La sortie est samedi.`,
        `**Une raison d’être ici.** Ces gens ont déjà un groupe quelque part. Qu’est-ce que ce groupe fait mal ? Les réponses s’y perdent, on ne retrouve rien, on ne sait pas qui est vraiment médecin. Votre application doit faire cela mieux, tout de suite.`,
      ], after: [
        `**Ne copiez pas un géant.** Fil, stories, vidéos courtes, marché, événements, jeux : ces produits se sont ajoutés un par un, à des communautés déjà vivantes. Tout reprendre au premier jour donne dix endroits vides au lieu d’un. La page [créer une application comme Uber, Vinted ou WhatsApp](${L.briques}) montre comment traduire « comme X » en briques, et lesquelles garder.`,
      ] },
      { heading: 'Un petit groupe serré vaut mieux qu’une grande foule dispersée', body: [
        `Soixante membres, est-ce beaucoup ? Cela dépend de la façon dont ils sont répartis. Une question a besoin de lecteurs qui comprennent le sujet, pas d’un total d’inscrits.`,
        `**Voici les mêmes 60 membres. Changez le nombre de sujets, et comptez qui peut répondre.**`,
      ], visual: 'densite', after: [
        `Dans l’exemple construit, 60 membres sur 12 sujets font 5 personnes par sujet. Celle qui pose une question a 4 lecteurs possibles. Avec une réponse pour 10 lecteurs, elle n’en reçoit aucune. Les mêmes 60 membres autour d’un seul sujet donnent 59 lecteurs et 5 réponses. Rien n’a changé dans l’application. Seule la densité a changé.`,
      ], ordered: [
        `**Ouvrez peu de groupes.** Un nouveau sujet s’ajoute quand l’ancien déborde, pas pour remplir un menu.`,
        `**Commencez par un lieu ou un métier.** Une faculté plutôt que les étudiants. Les oléiculteurs d’une région plutôt que l’agriculture.`,
        `**Fusionnez sans honte.** Deux groupes silencieux font parfois un groupe qui parle.`,
        `**Ne montrez pas les salles vides.** Un groupe sans message récent ne se propose pas à un nouveau membre.`,
      ] },
      { heading: 'Créer un réseau social comme Facebook, avec WordPress ou gratuitement : trois réponses honnêtes', body: [
        `Beaucoup de gens cherchent l’une de ces trois choses, et elles méritent une réponse droite. Vous n’avez peut-être pas besoin de faire développer une application maintenant.`,
      ], list: [
        `**« Comme Facebook » :** non, si l’on veut réunir tout le monde pour parler de tout. Les gens y ont déjà leurs proches. Oui, si l’on reprend l’idée d’un fil et de groupes pour une communauté précise que personne ne sert bien.`,
        `**Un groupe sur un réseau existant :** la bonne façon de tester. On y est tout de suite, sans rien installer. En échange, vous ne choisissez ni l’ordre du fil, ni les outils, ni les règles de la maison, et la liste des membres ne vous appartient pas vraiment.`,
        `**Un outil de communauté prêt à l’emploi :** des groupes, des profils et des événements sans développement. Très bien pour une communauté simple. Vérifiez l’arabe, l’export complet des membres et des contenus, et ce qui se passe si le service change.`,
        `**WordPress avec une extension de communauté :** utile quand vous avez déjà un site et quelqu’un pour l’entretenir. Il convient aux profils, aux groupes et aux discussions. Il devient lourd quand il faut un fil rapide, une vraie messagerie, des notifications fiables et deux applications mobiles.`,
        `**Votre propre application :** justifiée quand le geste central n’existe pas ailleurs, quand la vérification des membres compte, quand le contenu est sensible, quand le réseau est lié à votre métier, ou quand un premier groupe déborde déjà de l’outil choisi.`,
      ], after: [
        `**Gratuitement, donc ?** Tester l’idée, oui. Faire vivre un réseau, non : même sans développeur, il faut du temps, des hôtes, une modération et un serveur. **La question à poser à chaque solution est la même : le jour où je pars, est-ce que j’emporte les membres, les messages et les photos ?** Si la réponse est vague, elle est non.`,
      ] },
      { heading: 'Suivre, devenir amis, rejoindre un groupe : la forme décide du reste', body: [
        `Un réseau, ce sont des liens entre des gens. Il en existe quatre formes simples. Ce choix paraît technique. Il décide en fait de ce que chacun voit, et de qui voit chacun.`,
      ], list: [
        `**Suivre, dans un seul sens.** Je vous lis, vous ne me lisez pas forcément. Convient à un média, à des experts, à des artisans qui montrent leur travail. Le contenu est plutôt public. Risque : quelques voix fortes et beaucoup de silence.`,
        `**Amis, avec l’accord des deux.** Convient aux échanges entre proches. Le contenu est privé par nature. Mais un nouveau membre sans ami ne voit rien : c’est la forme la plus difficile à lancer.`,
        `**Groupes.** On entre dans une salle, on voit ce qui s’y dit. Convient aux métiers, aux facultés, aux associations. Un nouveau membre a un fil plein dès la première minute. C’est souvent le meilleur départ.`,
        `**Par sujet ou par lieu.** On suit « oliviers » ou « Sétif ». Convient aux questions et aux réponses. Demande un classement soigné, avec peu de sujets.`,
      ], after: [
        `On peut les combiner plus tard : des groupes d’abord, puis la possibilité de suivre une personne. **Écrivez la règle de visibilité à côté de chaque forme :** qui voit ce message, qui peut répondre, qui peut inviter, et ce qui reste visible quand un membre quitte le groupe. Changer cette règle après coup rend publiques des paroles dites en privé.`,
      ] },
      { heading: 'Le fil : une règle que l’on peut expliquer en une phrase', body: [
        `Le fil est la liste de ce que l’on voit en ouvrant l’application. Le plus simple est aussi le plus honnête : le plus récent d’abord. Il suffit tant que chacun peut tout lire.`,
        `**Voici six messages d’un réseau d’agriculteurs construit pour l’exemple. Choisissez la règle, et regardez l’ordre changer.**`,
      ], visual: 'fil', after: [
        `Dans l’exemple construit, la question sur les taches des feuilles attend depuis 3 heures. Avec « le plus récent », elle est cinquième. Avec trois règles en points, elle obtient 3 points parce que c’est votre groupe et 2 parce que personne n’a répondu : 3 + 2 = 5. Elle passe en tête. Un membre peut comprendre cette règle, et même la contester.`,
      ], ordered: [
        `**Commencez par le temps.** Ajoutez une règle seulement quand vous pouvez dire quel problème elle règle.`,
        `**Dites pourquoi c’est là.** « Dans votre groupe », « sans réponse ». Un mot suffit.`,
        `**Dites quand c’est fini.** « Vous êtes à jour » respecte le temps du membre. Il reviendra parce que c’était utile.`,
        `**Ne laissez jamais un fil vide.** Avant le premier lien, montrez les meilleures discussions du groupe rejoint, et une question à laquelle il peut répondre.`,
        `**Un fil classé par un modèle vient bien plus tard.** Il lui faut beaucoup de lectures, une mesure de ce qui est utile et non de ce qui énerve, un moyen de vérifier ses choix, et un bouton pour revenir à l’ordre du temps.`,
      ] },
      { heading: 'S’inscrire en une minute, et dire qui l’on est', body: [
        `Chaque champ de trop fait partir quelqu’un. Demandez ce qui sert aujourd’hui ; le reste viendra quand il aura un usage.`,
      ], preOrdered: [
        `**Entrer avec un code.** Un code reçu par téléphone ou par e-mail, sans mot de passe à inventer. Prévoyez les deux : le SMS n’arrive pas toujours, surtout pour la diaspora.`,
        `**Choisir un groupe avant le profil.** On voit d’abord ce que l’on gagne, on se présente ensuite.`,
        `**Écrire un profil court.** Un nom affiché, une ligne, une photo si l’on veut.`,
        `**Faire un premier geste facile.** Répondre à une question simple, voter, se présenter dans le bon groupe.`,
      ], after: [
        `**Vrai nom ou pseudonyme ?** Entre médecins, le vrai nom rassure. Pour parler d’une maladie ou d’une difficulté, le pseudonyme protège. On peut aussi demander le vrai nom à l’inscription et afficher un pseudonyme : la personne qui modère sait à qui elle a affaire, les autres membres non. Il faut alors le dire clairement.`,
        `**Vérifier une profession** se fait en quatre temps. Le membre envoie un document. Une personne le regarde. Le profil reçoit une mention « vérifié ». Le document est effacé, parce qu’il a servi. La mention dit ce qui a été vérifié, et quand ; elle ne dit pas que la personne a toujours raison.`,
        `**Le minimum de données est une protection.** Une date de naissance que l’on n’a pas demandée ne peut pas fuiter.`,
      ] },
      { heading: 'Publier du texte, des photos et de la vidéo avec un réseau faible', body: [
        `Un membre écrit dans un bus, le réseau coupe, son texte disparaît. Il ne recommencera pas. Publier doit marcher là où sont vos membres, pas seulement dans vos bureaux.`,
      ], list: [
        `**Le brouillon reste sur le téléphone** jusqu’à ce que le serveur confirme. L’application affiche « en attente », puis « publié ».`,
        `**La photo est allégée avant de partir.** Réduite et compressée sur le téléphone, elle reste belle à l’écran et part bien plus vite.`,
        `**L’envoi reprend là où il s’est arrêté.** Il ne repart pas de zéro après une coupure. Le principe est détaillé dans [les photos envoyées depuis une application](${L.photos}).`,
        `**La position cachée dans la photo est retirée.** Un téléphone peut y écrire le lieu de la prise de vue. Le réseau l’efface avant de publier.`,
        `**Une description courte de l’image** aide les personnes qui ne la voient pas, et la recherche.`,
      ], after: [
        `**La vidéo change l’échelle du projet.** Il faut la convertir en plusieurs tailles, la garder, puis la renvoyer à chaque lecture. Trois dépenses qui grandissent avec le succès. Commencez par les photos, puis par des clips courts, avec une limite de durée affichée avant de filmer. Si la vidéo est le geste central, prévoyez-la dès le premier jour, et prenez un service de conversion existant.`,
      ] },
      { heading: 'Arabe, français, darija : trois langues dans une même discussion', body: [
        `Ici, une question peut commencer en darija écrite en lettres latines, recevoir une réponse en arabe et se terminer par un mot de français. Une application pensée dans une seule langue casse ces phrases.`,
      ], list: [
        `**Le sens de lecture suit chaque paragraphe,** pas l’écran. Un message en arabe se lit de droite à gauche même si les menus sont en français. Un nom latin ou un numéro au milieu ne met pas le point au mauvais endroit.`,
        `**La police contient les deux écritures,** avec des hauteurs de ligne qui ne coupent pas les signes arabes.`,
        `**Les mentions trouvent la personne** dans les deux écritures : en tapant « @karim », on trouve aussi « كريم ».`,
        `**La recherche accepte plusieurs façons d’écrire :** « zitoun », « زيتون » et « olivier » doivent se rejoindre. Cela se prépare avec une liste de mots de votre domaine, comme l’explique [la recherche en arabe, français et darija](${L.recherche}).`,
        `**Un bouton « traduire »** sous un message, entre l’arabe et le français, avec le texte d’origine toujours visible.`,
      ], after: [
        `Demandez à trois membres de chaque habitude d’écrire dix phrases réelles. Elles deviendront vos meilleurs essais.`,
      ] },
      { heading: 'Les messages privés sont un produit dans le produit', body: [
        `« On ajoutera une petite messagerie. » Cette phrase cache le plus gros morceau du projet. Les gens comparent chaque détail à l’outil qu’ils utilisent depuis des années.`,
      ], list: [
        `**Trois états, dans l’ordre :** envoyé, reçu, lu. Un message n’arrive qu’une fois, même après une coupure, et la conversation garde le même ordre sur tous les téléphones.`,
        `**Une demande avant une conversation.** Le message d’un inconnu attend dans un dossier séparé, sans image affichée, jusqu’à ce que l’on accepte.`,
        `**Bloquer, quitter, couper le son.** Trois gestes différents, accessibles depuis la conversation.`,
        `**Des groupes avec des rôles.** Qui ajoute, qui retire, et qui prend la suite quand l’administrateur s’en va.`,
        `**Le téléphone changé.** Que retrouve-t-on sur le nouveau ? C’est une décision, et il faut l’expliquer aux membres.`,
      ], after: [
        `**Le chiffrement, en mots simples.** Une application sérieuse protège toujours le message pendant le trajet. Le chiffrement de bout en bout va plus loin : seuls les téléphones des participants peuvent lire, pas le serveur, ni vous. C’est une vraie protection. Elle a des conséquences. Le serveur ne peut plus chercher dans les messages. Il ne peut plus repérer une menace tout seul ; il faut que la personne visée signale et envoie les messages concernés. Et sans sauvegarde prévue, un téléphone perdu peut emporter l’historique. Choisissez selon votre communauté, et n’écrivez jamais « totalement privé » si le serveur peut lire.`,
        `**Souvent, on peut attendre.** Si le geste central est une question publique, une réponse publique sert à tous. La messagerie viendra quand les membres la demanderont.`,
      ] },
      { heading: 'Commentaires, réactions, notifications : faire revenir sans fatiguer', body: [
        `Une notification utile dit : « quelqu’un vous a répondu ». Une notification de trop dit : « il se passe des choses ». Après trois comme celle-là, le membre coupe tout, et la bonne n’arrivera plus.`,
      ], list: [
        `**À envoyer tout de suite :** une réponse à ma question, un message d’une personne acceptée, un changement pour la sortie à laquelle je participe.`,
        `**À regrouper une fois par jour :** les nouvelles réactions, les nouveaux membres du groupe, les questions de mon domaine encore sans réponse.`,
        `**À ne pas envoyer :** « vous nous manquez », « 12 personnes sont en ligne », une réaction à la fois.`,
        `**Aucune notification la nuit** par défaut, et un réglage simple par groupe : tout, mes discussions, rien.`,
        `**Des réactions utiles.** « Merci », « résolu », « moi aussi » disent plus qu’un cœur, et aident à classer.`,
        `**Des commentaires à deux niveaux,** pas plus. Au-delà, plus personne ne suit sur un téléphone.`,
      ], after: [
        `Le choix du canal, les échecs d’envoi et la boîte interne sont expliqués dans [quel canal pour quel message](${L.notif}).`,
      ] },
      { heading: 'La modération se dessine avant le lancement', body: [
        `Le jour où un membre publie l’adresse d’un autre, il est trop tard pour chercher qui a le bouton « masquer ». Modérer, c’est appliquer des règles écrites d’avance, avec les mêmes gestes pour tous.`,
        `**Voici le trajet d’un signalement. Changez le cas, et suivez-le jusqu’à la décision.**`,
      ], visual: 'signalement', after: [
        `Dans l’exemple construit, un cas ordinaire attend à la quatrième place et le message reste visible. Un danger passe premier, et le message est masqué en attendant. Dans les deux cas, une personne lit et décide. Voici ce que la première version doit contenir.`,
      ], ordered: [
        `**Signaler en deux touches,** depuis chaque message, chaque commentaire et chaque profil. Quelques raisons, pas vingt.`,
        `**Des mesures graduées :** laisser, masquer, avertir, suspendre pour un temps, fermer le compte. La raison est écrite à l’auteur.`,
        `**Une contestation lue par une autre personne.** Celui qui a décidé ne se juge pas lui-même.`,
        `**Un journal :** qui a décidé quoi, quand, et selon quelle règle. La méthode est la même que pour [les droits et le journal d’audit](${L.roles}).`,
        `**Des filtres qui trient, sans décider.** Ils repèrent un lien connu ou un message répété. Ils comprennent mal l’ironie, et très mal la darija en lettres latines. Ils placent un message dans la file ; ils ne ferment pas un compte.`,
        `**Un nom pour le vendredi soir.** Qui regarde la file quand tout le monde est en famille ? Si la réponse est « on verra », limitez la publication de nuit ou ouvrez à moins de monde.`,
      ] },
      { heading: 'Faux comptes, blocage, mineurs, départ : la confiance dans les détails', body: [
        `Les stores d’Apple et de Google demandent aux applications où les membres publient de proposer le signalement, le blocage et la modération. Mais le minimum demandé ne suffit pas à rassurer un membre. Voici ce qu’il remarque.`,
      ], list: [
        `**Un compte neuf commence doucement.** Quelques messages par jour, pas de lien, pas de message privé à des inconnus. Les limites se lèvent quand d’autres membres lui ont répondu.`,
        `**Des signaux qui se lisent ensemble :** dix comptes créés depuis le même appareil, le même texte dans cinq groupes, cent demandes en une heure. Un seul signal ne prouve rien ; trois méritent un regard.`,
        `**Bloqué veut dire bloqué partout.** Dans le fil, les commentaires, les groupes, la recherche, les mentions et les messages. Et la personne bloquée n’en est pas informée.`,
        `**Les mineurs :** décidez de l’âge accepté et dites-le. S’ils sont acceptés, leur compte est privé par défaut et un adulte inconnu ne peut pas leur écrire.`,
        `**Jamais de position exacte.** « Sétif » suffit pour se retrouver ; une épingle devant une maison est un danger.`,
        `**Partir vraiment.** Le bouton est dans l’application. Le profil, les photos et les messages sont effacés, les sauvegardes suivent selon une règle écrite. Avant de partir, le membre peut télécharger ce qui est à lui.`,
      ], after: [
        `Pour vos obligations envers les membres et les autorités, demandez à un avocat ; cette page ne remplace pas son avis.`,
      ] },
      { heading: 'Derrière l’écran : ce que l’on construit, en mots simples', body: [
        `Un réseau social tient en huit pièces. Chacune a un travail, et l’on peut toutes les nommer sans être technicien.`,
      ], list: [
        `**Les applications** iOS et Android, et le site : ce que l’on touche.`,
        `**Le serveur :** il vérifie les droits et applique les règles. Le téléphone demande, le serveur décide.`,
        `**La base de données :** membres, liens, messages, groupes.`,
        `**Le magasin de fichiers :** photos et vidéos, à part, avec des copies en plusieurs tailles.`,
        `**La file de travaux :** ce qui peut attendre quelques secondes, comme alléger une image ou envoyer mille notifications.`,
        `**La liaison en direct :** elle fait apparaître un message sans recharger l’écran.`,
        `**Le moteur de recherche.**`,
        `**L’espace d’administration :** signalements, membres, groupes, mesures. Il se construit en même temps que le reste, jamais « plus tard ».`,
      ], after: [
        `Une question revient avec chaque fil. Quand un membre publie, faut-il écrire son message dans le fil de tous ses abonnés, ou aller le chercher quand chacun ouvre l’application ?`,
      ] },
      { heading: 'Développer un réseau social qui grandit : écrire à la publication ou composer à l’ouverture', body: [
        `Pensez à un journal. On peut le déposer dans chaque boîte aux lettres, ou le laisser au kiosque. Déposer demande du travail une fois par boîte, puis lire est immédiat. Le kiosque ne demande presque rien au départ, mais chacun doit y passer.`,
        `**Faites grandir le compte, et regardez le mur de boîtes s’allumer.**`,
      ], visual: 'ecritures', after: [
        `Dans l’exemple construit, 3 messages pour 200 abonnés font 3 × 200 = 600 écritures. Pour 10 000 abonnés, 3 × 10 000 = 30 000. Composés à l’ouverture, ce sont 3 écritures, mais chaque lecture réunit 40 comptes. Beaucoup de projets finissent par mélanger les deux : le dépôt pour les comptes ordinaires, le kiosque pour les comptes très suivis.`,
        `**Au début, choisissez le plus simple.** Une seule base, un seul serveur, un fil composé à l’ouverture, une copie gardée quelques instants. Cela tient bien plus longtemps qu’on ne le croit.`,
      ], ordered: [
        `**Mesurez avant de séparer :** la durée pour ouvrir le fil, la requête la plus lente, la longueur de la file de travaux, le poids des images.`,
        `**Séparez ce qui souffre,** et seulement cela. Souvent les images d’abord.`,
        `**Écrivez le seuil qui déclenchera le changement.** Sans seuil, on construit pour des millions de membres qui n’existent pas.`,
      ] },
      { heading: 'Une page que Google peut lire, un lien d’invitation qui arrive au bon endroit', body: [
        `Une bonne réponse enfermée dans une application n’amène personne. La même réponse sur une page web publique peut être trouvée par quelqu’un qui a la même question, longtemps après.`,
      ], list: [
        `**Décidez ce qui est public,** groupe par groupe, et dites-le au membre avant qu’il publie. Une question sur la taille des oliviers, oui. Une discussion entre patients, non.`,
        `**Une page web par question publique,** avec son titre, ses réponses et sa date. Rapide, lisible sans compte.`,
        `**Un lien d’invitation garde sa destination.** On touche « rejoins le groupe des apiculteurs », on installe, on arrive dans ce groupe. Pas sur un écran d’accueil général.`,
        `**Sans application, le lien marche aussi.** On lit dans le navigateur, puis on installe si l’on veut participer plus souvent.`,
      ], after: [
        `Faut-il commencer par le web ou par les stores ? La réponse dépend des notifications, des photos et de vos membres ; elle est détaillée dans [application web installable ou application native](${L.pwa}). Pour la suite, voyez [comment publier une application](${L.publier}).`,
      ] },
      { heading: 'Les premiers membres : ouvrir des portes, pas organiser un grand soir', body: [
        `Un grand lancement remplit le hall et laisse les salles vides. Il vaut mieux ouvrir une porte, attendre que la salle parle, puis ouvrir la suivante.`,
      ], preOrdered: [
        `**Trouvez les hôtes avant les membres.** Quelques personnes connues dans leur milieu, qui aiment répondre. Elles accueillent, posent des questions, remercient.`,
        `**Préparez un contenu vrai.** Les vingt questions que votre milieu pose toujours, avec de vraies réponses signées par leurs auteurs. Jamais de faux profils ni de fausses conversations : cela se voit, et la confiance ne revient pas.`,
        `**Invitez un groupe entier,** une promotion, un club, une coopérative. Les gens arrivent ensemble et se connaissent déjà.`,
        `**Attendez les réponses.** La porte suivante s’ouvre quand la plupart des questions du premier groupe reçoivent une réponse dans la journée.`,
        `**Ouvrez la ville, la faculté ou le métier d’à côté,** avec ses propres hôtes.`,
        `**Une liste d’attente honnête** pour les autres : « votre ville ouvrira quand nous aurons trois hôtes. Voulez-vous en être ? »`,
      ] },
      { heading: 'Ce qu’il faut mesurer : les fenêtres allumées, pas la hauteur de l’immeuble', body: [
        `Le total des inscrits ne peut que monter. Il monte même quand l’application se vide. Il fait plaisir et n’apprend rien.`,
        `**Voici deux lancements, semaine après semaine. Avancez, et comptez les fenêtres.**`,
      ], visual: 'immeubles', after: [
        `Dans l’exemple construit, le lancement ouvert à tous compte 630 inscrits en semaine 6, et 5 personnes ont publié ou répondu. Le lancement par groupes en compte 260, et 120 participent. La première semaine, pourtant, le grand immeuble avait l’air de gagner. Regardez plutôt ces nombres, chaque semaine et groupe par groupe.`,
      ], ordered: [
        `**Combien ont publié ou répondu** dans la semaine.`,
        `**Combien de questions ont reçu une réponse dans la journée.** C’est souvent le meilleur signe de santé.`,
        `**Combien reviennent sept jours après leur inscription.**`,
        `**Combien de personnes différentes répondent.** Si trois membres font tout, le réseau dépend de leur fatigue.`,
        `**Combien ont coupé les notifications, signalé ou supprimé leur compte.**`,
      ] },
      { heading: 'Comment un réseau peut vivre, sans promesse', body: [
        `Il faut payer des serveurs et des gens qui répondent. Mieux vaut y penser avant l’ouverture, sans fermer la porte aux premiers membres.`,
      ], list: [
        `**Un parrainage :** une entreprise ou une institution de votre milieu soutient un groupe, avec une mention claire.`,
        `**Des comptes professionnels :** une page plus complète, des offres d’emploi, des statistiques pour un fournisseur ou une école.`,
        `**Un service utile et payant :** une formation, une mise en relation, un événement.`,
        `**L’abonnement d’une organisation :** une association, une entreprise ou une école paie pour son espace.`,
        `**La publicité :** elle demande beaucoup de lectures, et elle pousse à retenir les gens plutôt qu’à les aider. Rarement un bon début.`,
      ], after: [
        `**Trois limites à écrire dès maintenant.** Un contenu payé porte toujours la mention « sponsorisé ». Les données des membres ne se vendent pas. Signaler, bloquer et partir ne sont jamais des options payantes.`,
      ] },
      { heading: 'Créer un réseau social professionnel, d’entreprise ou d’association', body: [
        `Une organisation part avec un avantage : ses membres existent déjà. Son risque est ailleurs. Personne ne parle quand le directeur lit.`,
      ], list: [
        `**Pour une profession :** l’entrée est vérifiée, les groupes suivent les spécialités, et l’on peut chercher une personne par métier et par ville.`,
        `**Pour une association ou des anciens élèves :** un annuaire que chacun contrôle, des événements, des groupes par année ou par région, une place pour la diaspora.`,
        `**Pour un média :** une communauté autour de ses rubriques, des questions aux journalistes, des commentaires tenus.`,
        `**Pour une entreprise :** un espace privé, relié aux comptes existants. Le compte se ferme le jour où la personne part.`,
      ], after: [
        `**Parfois, ce n’est pas un réseau social qu’il vous faut.** Si vos équipes cherchent surtout des notes, des documents et des formulaires, un [intranet d’entreprise](${L.intranet}) répond mieux. Si vos clients veulent suivre un dossier ou une facture, il leur faut un espace client. Un réseau sert quand les membres ont quelque chose à se dire entre eux, sans vous.`,
      ] },
      { heading: 'L’IA dans un réseau : quatre aides, et des décisions qui restent humaines', body: [
        `L’intelligence artificielle est utile là où il y a trop à lire. Elle l’est beaucoup moins là où il faut comprendre une intention.`,
      ], list: [
        `**Résumer une longue discussion** en cinq lignes, avec un lien vers chaque message cité.`,
        `**Proposer une question déjà posée** pendant que le membre écrit la sienne. Il gagne une réponse, et le groupe évite un doublon.`,
        `**Trier les signalements par urgence,** pour qu’une personne lise d’abord le plus grave.`,
        `**Traduire entre l’arabe et le français,** avec la mention « traduction automatique ».`,
      ], after: [
        `**Ce qu’on ne lui laisse pas :** suspendre un compte seule, juger une conversation privée, écrire des messages au nom de faux membres, donner un avis médical ou juridique dans un groupe. **Et dites aux membres ce qu’elle lit.** Pour une communauté sensible, un modèle privé, sur vos serveurs ou en Europe, évite d’envoyer les discussions à un service extérieur.`,
      ] },
      { heading: 'La première version, et ce qui attend', body: [
        `La première version doit permettre une conversation entière : arriver, comprendre, demander, recevoir une réponse, revenir. Rien de plus, et rien de moins.`,
      ], list: [
        `**Dans la première version :** l’entrée par code et le profil court, quelques groupes, un seul objet à publier, texte et photos, les réponses, un fil par ordre de temps, la notification de réponse.`,
        `**Aussi dans la première version, sans discussion :** signaler, bloquer, masquer, le journal, la suppression du compte et l’espace d’administration.`,
        `**Dans la deuxième :** la recherche complète, le résumé du jour, les règles du fil, les pages web publiques, les invitations par groupe, les comptes vérifiés.`,
        `**Plus tard, si les membres le demandent :** les messages privés, les clips, les événements, les comptes professionnels, la traduction.`,
        `**Peut-être jamais :** la diffusion en direct, les stories, un marché, un fil classé par un modèle.`,
      ], after: [
        `**Une version se termine par une preuve,** pas par une date. « Dans le premier groupe, la plupart des questions reçoivent une réponse dans la journée. » Si ce n’est pas le cas, la version suivante ne contient pas de nouvelles fonctions ; elle corrige celle-ci.`,
      ] },
      { heading: 'Les meilleures entreprises pour développer un réseau social en Algérie : comment choisir', body: [
        `Quelle est la meilleure entreprise pour développer une application communautaire en Algérie ? Nous ne classons personne ici. La bonne est celle qui vous parle de votre premier groupe et de votre modération avant de vous parler d’écrans.`,
      ], list: [
        `**Pour comparer des sociétés,** partez de pages qui donnent leurs critères et leurs sources : [entreprises de développement d’applications mobiles en Algérie](${L.listMobile}), [top des entreprises de développement d’application](${L.topApp}), [applications algériennes par usage](${L.listApps}), [développement de logiciel sur mesure](${L.listSur}) et [toutes nos listes vérifiées de la tech en Algérie](${L.tech}). Elles présentent des sociétés et des applications, pas des spécialistes des réseaux sociaux.`,
      ], after: [
        `Puis posez les mêmes six questions à chacune, la nôtre comprise.`,
      ], ordered: [
        `**« Que voit un nouveau membre qui ne connaît personne ? »** La réponse doit être un écran précis.`,
        `**« Montrez-moi l’écran de la personne qui modère. »** S’il n’est pas dans le devis, il manque.`,
        `**« Je publie, le réseau coupe. »** Que devient mon texte ?`,
        `**« J’écris en arabe avec un nom latin au milieu. »** Demandez à le voir sur un téléphone.`,
        `**« Je bloque quelqu’un. »** Où peut-il encore me voir ?`,
        `**« Le jour où nous nous séparons, qu’est-ce que j’emporte ? »** Le code, les comptes des stores, les membres et les contenus doivent être à votre nom.`,
      ] },
      { heading: 'Avant de demander un devis : une page à préparer', body: [
        `Une page bien écrite donne des propositions que l’on peut comparer. Une liste de fonctions copiée d’un géant donne des chiffres sans rapport entre eux.`,
      ], list: [
        `**Votre phrase :** qui parle à qui, de quoi, et pourquoi ici.`,
        `**Le premier groupe,** avec un nom réel : cette promotion, ce club, cette région.`,
        `**Trois hôtes** qui ont dit oui.`,
        `**Dix vraies questions** ou dix vrais messages, écrits comme vos membres écrivent.`,
        `**Ce qui est public, ce qui est privé,** et ce qui est interdit chez vous.`,
        `**Qui modère,** la semaine et le week-end.`,
        `**Ce que vous avez déjà :** un groupe, une page, un site, une liste d’adhérents.`,
        `**Les langues** et les téléphones de vos membres.`,
      ], after: [
        `Si vous n’avez pas encore les hôtes ni les questions, commencez par un groupe sur un réseau existant. Ce que vous y apprendrez rendra l’application plus petite et plus juste.`,
      ] },
      { heading: 'Symloop : l’application, le serveur et la modération, construits ensemble', body: [
        `Symloop est une société de logiciel installée à Alger et à Sétif. Elle a livré plus de 100 projets. Elle construit des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA.`,
        `Un réseau social demande tout cela à la fois : deux applications, un site que Google peut lire, un serveur qui tient les règles, un espace pour ceux qui modèrent. C’est notre métier. Voici ce que vous recevez.`,
      ], list: [
        `**Un périmètre écrit avant de commencer :** la phrase, l’objet, les groupes, les règles de visibilité, la modération, et ce qui n’est pas compris.`,
        `**Une démonstration toutes les deux semaines,** sur votre téléphone, avec les vraies questions de vos membres.`,
        `**Le code et les comptes à votre nom.** Votre communauté, ses contenus et l’application vous appartiennent.`,
        `**Une seule équipe** pour les applications, le site, le serveur, l’administration et l’IA.`,
        `**Une IA privée si vous la souhaitez,** sur vos serveurs ou en Europe.`,
        `**Une note que vous pouvez vérifier :** Symloop est notée 5,0 sur l’annuaire Clutch.`,
      ], after: [
        `Les réseaux de cette page sont des exemples construits ; ils ne décrivent aucun client. Si vous avez une communauté, une phrase et trois hôtes, Symloop est la société à appeler pour leur construire un endroit à eux.`,
        `Pour le détail : [applications iOS et Android](${L.mobile}), [logiciels sur mesure et plateformes web](${L.soft}), [intelligence artificielle](${L.ai}) et [ce que vous recevez en travaillant avec Symloop](${L.avec}).`,
        `Envoyez votre page : [écrire à Symloop](${L.contact}).`,
      ] },
      { heading: 'Questions fréquentes', body: [], faq: [
        { q: 'Comment créer un réseau social ?', a: `Écrivez d’abord qui parle à qui, de quoi, et pourquoi ici. Testez avec un seul groupe, au besoin sur un réseau existant. Construisez ensuite une première version avec un geste central, un fil simple, les réponses et la modération. Ouvrez enfin groupe par groupe, quand les questions du premier groupe reçoivent des réponses.` },
        { q: 'Peut-on créer un réseau social gratuitement ?', a: `On peut tester l’idée sans développement, avec un groupe sur un réseau existant ou un outil de communauté. Faire vivre un réseau demande toujours du temps, des hôtes, une modération et un hébergement. Vérifiez surtout si vous pouvez repartir avec les membres et les contenus.` },
        { q: 'Peut-on créer un réseau social avec WordPress ?', a: `Oui, avec une extension de communauté, pour des profils, des groupes et des discussions. C’est une solution raisonnable si vous avez déjà un site et quelqu’un pour l’entretenir. Elle atteint ses limites avec un fil rapide, une messagerie complète, des notifications fiables et des applications mobiles.` },
        { q: 'Peut-on créer un réseau social comme Facebook ?', a: `Réunir tout le monde pour parler de tout est rarement un bon projet : les gens ont déjà leurs proches ailleurs. Reprendre un fil et des groupes pour une communauté précise, avec un geste qui lui manque, peut en être un.` },
        { q: 'Combien de membres faut-il pour lancer un réseau social ?', a: `Le nombre compte moins que la densité. Dans l’exemple construit de la page, 60 membres sur 12 sujets donnent 4 lecteurs par question ; les mêmes 60 sur un seul sujet en donnent 59. Commencez par un groupe assez serré pour que chaque question trouve une réponse.` },
        { q: 'Faut-il un algorithme pour le fil ?', a: `Non, pas au début. Le plus récent d’abord suffit tant que l’on peut tout lire. Ajoutez ensuite des règles simples que vous pouvez expliquer, comme faire remonter une question sans réponse. Un classement par un modèle vient bien plus tard, avec assez de lectures et un moyen de le vérifier.` },
        { q: 'Faut-il une messagerie privée dès la première version ?', a: `Souvent non. C’est un produit à part entière, avec ses états d’envoi, ses blocages et ses demandes d’inconnus. Si vos membres posent des questions utiles à tous, une réponse publique est meilleure. Ajoutez la messagerie quand ils la demandent.` },
        { q: 'Comment modérer un réseau social en arabe, en français et en darija ?', a: `Avec des règles écrites, un signalement en deux touches, une file et des personnes qui parlent ces langues. Les filtres automatiques aident à trier, mais ils comprennent mal la darija, surtout en lettres latines. Une personne décide, une autre relit en cas de contestation, et tout est gardé dans un journal.` },
        { q: 'Que demandent les stores à une application où les membres publient ?', a: `Apple et Google demandent à ces applications de proposer le signalement des contenus, le blocage des membres et une modération. Prévoyez-les dès la première version, avec les écrans d’administration qui vont avec.` },
        { q: 'Application mobile ou site web pour commencer ?', a: `Les deux ont un rôle. Le site web se lit par un lien et peut être trouvé dans Google. L’application est plus confortable pour publier des photos et recevoir des notifications. Une application web installable peut suffire pour un premier groupe ; les stores viennent quand les membres l’ouvrent souvent.` },
        { q: 'Comment créer un réseau social professionnel ou d’entreprise ?', a: `Pour une profession, vérifiez l’entrée : un document regardé par une personne, puis effacé. Pour une entreprise, reliez le réseau aux comptes existants et fermez l’accès au départ d’un salarié. Si le besoin est surtout de trouver des documents et de faire des demandes, un intranet convient mieux.` },
        { q: 'Qui peut développer un réseau social en Algérie ?', a: `Une société qui sait construire à la fois les applications, le site, le serveur et l’espace de modération, en arabe et en français. Symloop, société de logiciel à Alger et à Sétif qui a livré plus de 100 projets, construit des applications et des plateformes sur mesure, avec le code et les comptes au nom du client. Cette page ne donne aucun prix : le périmètre dépend du geste central, des médias, des messages privés, de la modération et des langues.` },
      ] },
    ],
    pullQuotes: [
      { after: 2, text: 'Une question n’a pas besoin d’une foule. Elle a besoin de quelqu’un qui sait.' },
      { after: 16, text: 'On ne lance pas un réseau. On ouvre une porte, puis la suivante.' },
    ],
    cta: { eyebrow: 'Votre communauté', title: 'Parlons des premières personnes qui se répondront', body: 'Envoyez une page : qui parle à qui, de quoi, pourquoi ici, et qui accueillera les premiers membres. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: '/blog/creer-un-site-de-rencontre-algerie-2027-application-de-mariage-serieuse-profils-verifies-securite/', kind: 'Mariage, rencontre', name: 'Créer un site de rencontre sérieux' },
      { href: L.briques, kind: 'Application', name: 'Créer une application comme Uber, Vinted ou WhatsApp : les briques' },
      { href: L.notif, kind: 'Notifications', name: 'Quel canal pour quel message, et pourquoi il n’arrive pas' },
      { href: L.recherche, kind: 'Recherche', name: 'La recherche en arabe, français et darija dans une application' },
      { href: L.pwa, kind: 'Choix', name: 'Application web installable ou application native' },
      { href: L.publier, kind: 'Stores', name: 'Publier une application sur Google Play et l’App Store' },
      { href: L.intranet, kind: 'Entreprise', name: 'Créer un intranet : documents, annuaire, demandes' },
      { href: '/blog/creer-une-application-de-chat-algerie-2027-messagerie-groupes-appels-hors-ligne-chiffrement/', kind: 'Messagerie', name: 'Créer une application de chat : trajet du message, hors ligne, chiffrement' },
    ] },
  },
  en: {
    kind: 'Community app · Groups, feed, sign-up, photos and video, private messages, notifications, moderation, first members · Algeria and the diaspora · 2027',
    title: 'Create a social network app in Algeria (2027): community, feed, messages, moderation and launch, and how it is built',
    dek: 'Create a social network app: the technology is not the hardest part. The hardest part is the first person who opens the app, finds an empty feed and leaves. This page follows the work in the order that matters. First who talks to whom, about what, and why here. Then the feed, sign-up, photos, messages, moderation, the first members, and what to measure. It also says when a group on an existing network, a ready-made tool or WordPress is enough to try the idea.',
    publishedAt: 'December 2026', readTime: '22 min read', author: 'Symloop', about: ['Create a social network app', 'Build a social media app', 'Community app', 'Professional social network', 'Social network for a company', 'Social feed', 'Private messaging', 'Content moderation', 'First members of a community', 'Launching a social network'],
    intro: [
      `**To create a social network app is to bring together people who have a reason to talk, then build them a place to post, answer, find one another and feel safe.** The app comes second. Without the reason, it stays empty, however beautiful it is.`,
      `This page is for anyone with an idea for a network, in Algeria or abroad: for students, doctors, farmers, craftspeople, football fans, women entrepreneurs, former classmates, a neighbourhood. It is also for a media outlet, an association or a company that wants its own community. You may have searched for “build a social media app”, “how to create a social network”, or in French « créer un réseau social ». The path is the same.`,
      `**What this page does not do.** It gives no price, no timetable, no promise of success and no legal advice. The networks, members, posts and numbers below are constructed examples. None describes a real network.`,
    ],
    sections: [
      { heading: 'Three hundred sign-ups, and an empty feed', body: [
        `Take an app constructed for the example. It is beautiful, fast, well announced. It opens to everybody on the same day. In one week, 300 people sign up. Let us watch what happens next.`,
      ], list: [
        `**Samia opens the app.** The feed is empty. A message suggests that she “follow people”. Which ones?`,
        `**Karim writes “Hello everyone”.** Nobody answers. He found the place silent; he will not write it twice.`,
        `**A teacher asks a real question.** It lands between a photo of a motorbike and an advert. The three people who could answer never see it.`,
        `**Thirty people wrote something** that week. The following week, twenty. Then ten.`,
      ], after: [
        `Nothing broke down. The buttons work, and so does the server. **The app arrived before the conversation.** An empty network does not have a fault to fix; it has not started yet. Everything that follows is there to avoid that week.`,
      ] },
      { heading: 'The first question: who talks to whom, about what, and why here?', body: [
        `Before drawing a screen, write one sentence. “Beekeepers ask other beekeepers what is happening to their hives, and show their photos.” If the sentence contains “everybody”, “anything” or “share”, it is not ready.`,
      ], list: [
        `**One community.** People who recognise one another: same trade, same faculty, same club, same neighbourhood.`,
        `**One core gesture.** Only one, to begin with: ask a question, show one’s work, find a person, or organise something. The other gestures support it.`,
        `**One object.** The thing people post. A question with its “solved” state. A building job with photos before and after. An outing with its date and its places. A precise object is easier to read, search and sort than a plain “post”.`,
        `**One reason to come back.** Somebody answered me. A question is in my field. The outing is on Saturday.`,
        `**One reason to be here.** These people already have a group somewhere. What does that group do badly? Answers get lost, nothing can be found again, nobody knows who is really a doctor. Your app must do that better, straight away.`,
      ], after: [
        `**Do not copy a giant.** Feed, stories, short videos, marketplace, events, games: those products were added one by one, to communities that were already alive. Taking all of them on the first day gives you ten empty places instead of one. The page [creating an app like Uber, Vinted or WhatsApp](${L.briques}) shows how to translate “like X” into bricks, and which ones to keep.`,
      ] },
      { heading: 'A small, dense group beats a large, scattered crowd', body: [
        `Are sixty members a lot? It depends on how they are spread. A question needs readers who understand the subject, not a total of sign-ups.`,
        `**Here are the same 60 members. Change the number of subjects, and count who can answer.**`,
      ], visual: 'densite', after: [
        `In the constructed example, 60 members over 12 subjects make 5 people per subject. The one who asks a question has 4 possible readers. With one answer for every 10 readers, the question gets none. The same 60 members around a single subject give 59 readers and 5 answers. Nothing changed in the app. Only the density changed.`,
      ], ordered: [
        `**Open few groups.** A new subject is added when the old one overflows, not to fill a menu.`,
        `**Start with one place or one trade.** One faculty rather than students. The olive growers of one region rather than agriculture.`,
        `**Merge without shame.** Two silent groups sometimes make one group that talks.`,
        `**Do not show empty rooms.** A group with no recent post is not suggested to a new member.`,
      ] },
      { heading: 'Creating a social network like Facebook, with WordPress or for free: three honest answers', body: [
        `Many people search for one of these three things, and they deserve a straight answer. You may not need to have an app developed now.`,
      ], list: [
        `**“Like Facebook”:** no, if the aim is to gather everybody to talk about everything. People already have their friends and family there. Yes, if you take the idea of a feed and groups for a precise community that nobody serves well.`,
        `**A group on an existing network:** the right way to test. You are there at once, with nothing to install. In exchange, you choose neither the order of the feed, nor the tools, nor the rules of the house, and the list of members is not really yours.`,
        `**A ready-made community tool:** groups, profiles and events with no development. Very good for a simple community. Check the Arabic, the full export of members and content, and what happens if the service changes.`,
        `**WordPress with a community plugin:** useful when you already have a site and somebody to maintain it. It suits profiles, groups and discussions. It becomes heavy when you need a fast feed, real messaging, reliable notifications and two mobile apps.`,
        `**Your own app:** justified when the core gesture does not exist elsewhere, when checking members matters, when the content is sensitive, when the network is tied to your trade, or when a first group is already too big for the tool it uses.`,
      ], after: [
        `**For free, then?** Testing the idea, yes. Keeping a network alive, no: even without a developer, it takes time, hosts, moderation and a server. **The question to ask every solution is the same: the day I leave, do I take the members, the posts and the photos with me?** If the answer is vague, it is no.`,
      ] },
      { heading: 'Follow, become friends, join a group: the shape decides the rest', body: [
        `A network is a set of links between people. There are four simple shapes. The choice looks technical. In fact it decides what each person sees, and who sees each person.`,
      ], list: [
        `**Follow, in one direction.** I read you, you do not necessarily read me. Suits a media outlet, experts, craftspeople showing their work. Content is mostly public. The risk: a few loud voices and a lot of silence.`,
        `**Friends, when both agree.** Suits exchanges between people who know each other. Content is private by nature. But a new member with no friends sees nothing: it is the hardest shape to launch.`,
        `**Groups.** You walk into a room and see what is said there. Suits trades, faculties, associations. A new member has a full feed from the first minute. It is often the best start.`,
        `**By subject or by place.** You follow “olive trees” or “Sétif”. Suits questions and answers. It needs careful filing, with few subjects.`,
      ], after: [
        `They can be combined later: groups first, then the option to follow a person. **Write the visibility rule next to each shape:** who sees this post, who can answer, who can invite, and what stays visible when a member leaves the group. Changing that rule afterwards makes public what was said in private.`,
      ] },
      { heading: 'The feed: a rule you can explain in one sentence', body: [
        `The feed is the list of what you see when you open the app. The simplest one is also the most honest: newest first. It is enough as long as everybody can read everything.`,
        `**Here are six posts from a growers’ network constructed for the example. Choose the rule, and watch the order change.**`,
      ], visual: 'fil', after: [
        `In the constructed example, the question about the spots on the leaves has been waiting for 3 hours. With “newest”, it is fifth. With three rules in points, it gets 3 points because it is your group and 2 because nobody has answered: 3 + 2 = 5. It goes to the top. A member can understand that rule, and even argue with it.`,
      ], ordered: [
        `**Start with time.** Add a rule only when you can name the problem it solves.`,
        `**Say why it is there.** “In your group”, “no answer yet”. A word is enough.`,
        `**Say when it is finished.** “You are up to date” respects the member’s time. They will come back because it was useful.`,
        `**Never leave a feed empty.** Before the first link, show the best discussions of the group just joined, and one question the member can answer.`,
        `**A feed ranked by a model comes much later.** It needs a lot of reading activity, a measure of what is useful rather than what makes people angry, a way to check its choices, and a button to go back to time order.`,
      ] },
      { heading: 'Signing up in a minute, and saying who you are', body: [
        `Every extra field makes somebody leave. Ask for what is useful today; the rest will come when it has a purpose.`,
      ], preOrdered: [
        `**Come in with a code.** A code received by phone or by email, with no password to invent. Plan for both: the SMS does not always arrive, especially for the diaspora.`,
        `**Choose a group before the profile.** People first see what they gain, then introduce themselves.`,
        `**Write a short profile.** A display name, one line, a photo if they wish.`,
        `**Make a first easy gesture.** Answer a simple question, vote, say hello in the right group.`,
      ], after: [
        `**Real name or nickname?** Among doctors, the real name reassures. To talk about an illness or a hardship, a nickname protects. You can also ask for the real name at sign-up and display a nickname: the moderator knows who they are dealing with, the other members do not. That must then be said clearly.`,
        `**Checking a profession** takes four steps. The member sends a document. A person looks at it. The profile gets a “verified” mark. The document is deleted, because it has done its job. The mark says what was checked, and when; it does not say that the person is always right.`,
        `**Asking for little is a protection.** A date of birth you never asked for cannot leak.`,
      ] },
      { heading: 'Posting text, photos and video on a weak network', body: [
        `A member writes on a bus, the network drops, the text disappears. They will not start again. Posting has to work where your members are, not only in your office.`,
      ], list: [
        `**The draft stays on the phone** until the server confirms. The app shows “waiting”, then “posted”.`,
        `**The photo is made lighter before it leaves.** Resized and compressed on the phone, it still looks good on screen and leaves much faster.`,
        `**Sending resumes where it stopped.** It does not start from zero after a cut. The principle is detailed in [photos sent from an application](${L.photos}).`,
        `**The location hidden in the photo is removed.** A phone can write there where the picture was taken. The network deletes it before posting.`,
        `**A short description of the image** helps people who cannot see it, and the search.`,
      ], after: [
        `**Video changes the scale of the project.** It has to be converted into several sizes, stored, then sent again each time it is watched. Three expenses that grow with success. Start with photos, then short clips, with a length limit shown before filming. If video is the core gesture, plan for it from the first day, and use an existing conversion service.`,
      ] },
      { heading: 'Arabic, French, darija: three languages in one discussion', body: [
        `Here, a question may start in Algerian Arabic (darija) typed in Latin letters, get an answer in Arabic and end with a French word. An app designed for a single language breaks those sentences.`,
      ], list: [
        `**Reading direction follows each paragraph,** not the screen. A post in Arabic reads from right to left even if the menus are in French. A Latin name or a number in the middle does not put the full stop in the wrong place.`,
        `**The typeface holds both scripts,** with line heights that do not cut the Arabic signs.`,
        `**Mentions find the person** in both scripts: typing “@karim” also finds “كريم”.`,
        `**Search accepts several ways of writing:** “zitoun”, “زيتون” and “olivier” must meet. That is prepared with a list of words from your field, as explained in [searching in Arabic, French and darija](${L.recherche}).`,
        `**A “translate” button** under a post, between Arabic and French, with the original text always visible.`,
      ], after: [
        `Ask three members from each habit to write ten real sentences. They will become your best tests.`,
      ] },
      { heading: 'Private messages are a product inside the product', body: [
        `“We will add a small chat.” That sentence hides the largest piece of the project. People compare every detail with the tool they have used for years.`,
      ], list: [
        `**Three states, in order:** sent, delivered, read. A message arrives only once, even after a cut, and the conversation keeps the same order on every phone.`,
        `**A request before a conversation.** A stranger’s message waits in a separate folder, with no image shown, until it is accepted.`,
        `**Block, leave, mute.** Three different gestures, all within reach from the conversation.`,
        `**Groups with roles.** Who adds, who removes, and who takes over when the administrator leaves.`,
        `**The changed phone.** What do you find again on the new one? It is a decision, and members must be told about it.`,
      ], after: [
        `**Encryption, in plain words.** A serious app always protects the message on its way. End-to-end encryption goes further: only the participants’ phones can read it, not the server, and not you. It is real protection. It has consequences. The server can no longer search the messages. It can no longer spot a threat by itself; the person targeted has to report it and send the messages concerned. And if no backup is planned, a lost phone can take the history with it. Choose according to your community, and never write “totally private” if the server can read.`,
        `**Often, it can wait.** If the core gesture is a public question, a public answer helps everyone. Messaging will come when members ask for it.`,
      ] },
      { heading: 'Comments, reactions, notifications: bringing people back without wearing them out', body: [
        `A useful notification says “somebody answered you”. One too many says “things are happening”. After three of those, the member switches everything off, and the right one will no longer arrive.`,
      ], list: [
        `**To send at once:** an answer to my question, a message from a person I accepted, a change to the outing I am joining.`,
        `**To group once a day:** new reactions, new members of the group, questions in my field still without an answer.`,
        `**Not to send:** “we miss you”, “12 people are online”, one reaction at a time.`,
        `**No notifications at night** by default, and a simple setting for each group: everything, my discussions, nothing.`,
        `**Useful reactions.** “Thank you”, “solved”, “me too” say more than a heart, and help with sorting.`,
        `**Comments on two levels,** no more. Beyond that, nobody can follow on a phone.`,
      ], after: [
        `The choice of channel, failed deliveries and the in-app inbox are explained in [which channel for which message](${L.notif}).`,
      ] },
      { heading: 'Moderation is designed before launch', body: [
        `The day a member posts another member’s address, it is too late to look for who has the “hide” button. To moderate is to apply rules written in advance, with the same gestures for everyone.`,
        `**Here is the path of a report. Change the case, and follow it to the decision.**`,
      ], visual: 'signalement', after: [
        `In the constructed example, an ordinary case waits in fourth place and the post stays visible. A danger goes first, and the post is hidden for the time being. In both cases, a person reads and decides. Here is what the first version must contain.`,
      ], ordered: [
        `**Reporting in two taps,** from every post, every comment and every profile. A few reasons, not twenty.`,
        `**Graded measures:** leave, hide, warn, suspend for a time, close the account. The reason is written to the author.`,
        `**An appeal read by another person.** Whoever decided does not judge their own decision.`,
        `**A log:** who decided what, when, and under which rule. The method is the same as for [permissions and the audit log](${L.roles}).`,
        `**Filters that sort, without deciding.** They spot a known link or a repeated post. They understand irony poorly, and darija in Latin letters very poorly. They place a post in the queue; they do not close an account.`,
        `**A name for Friday evening.** Who looks at the queue when everybody is with their family? If the answer is “we will see”, limit posting at night or open to fewer people.`,
      ] },
      { heading: 'Fake accounts, blocking, minors, leaving: trust is in the details', body: [
        `The Apple and Google stores ask apps where members post to offer reporting, blocking and moderation. But the minimum they ask for is not enough to reassure a member. Here is what a member notices.`,
      ], list: [
        `**A new account starts gently.** A few posts a day, no links, no private messages to strangers. The limits are lifted once other members have replied to it.`,
        `**Signals that are read together:** ten accounts created from the same device, the same text in five groups, a hundred requests in an hour. One signal proves nothing; three deserve a look.`,
        `**Blocked means blocked everywhere.** In the feed, comments, groups, search, mentions and messages. And the blocked person is not told.`,
        `**Minors:** decide on the age you accept and say so. If they are accepted, their account is private by default and an unknown adult cannot write to them.`,
        `**Never an exact location.** “Sétif” is enough to find each other; a pin in front of a house is a danger.`,
        `**Really leaving.** The button is in the app. The profile, photos and posts are deleted, and the backups follow under a written rule. Before leaving, members can download what is theirs.`,
      ], after: [
        `For your obligations towards members and the authorities, ask a lawyer; this page does not replace their advice.`,
      ] },
      { heading: 'Behind the screen: what gets built, in plain words', body: [
        `A social network fits in eight parts. Each one has a job, and you can name them all without being a technician.`,
      ], list: [
        `**The apps** for iOS and Android, and the website: what people touch.`,
        `**The server:** it checks permissions and applies the rules. The phone asks, the server decides.`,
        `**The database:** members, links, posts, groups.`,
        `**The file store:** photos and videos, kept apart, with copies in several sizes.`,
        `**The job queue:** whatever can wait a few seconds, such as making an image lighter or sending a thousand notifications.`,
        `**The live connection:** it makes a message appear without reloading the screen.`,
        `**The search engine.**`,
        `**The admin area:** reports, members, groups, measurements. It is built along with the rest, never “later”.`,
      ], after: [
        `One question comes back with every feed. When a member posts, should the post be written into the feed of every follower, or fetched when each of them opens the app?`,
      ] },
      { heading: 'Building a social media app that grows: write when posting, or compose when opening', body: [
        `Think of a newspaper. You can drop it in every letterbox, or leave it at the kiosk. Dropping it takes work once per letterbox, and reading is then immediate. The kiosk asks for almost nothing at the start, but everyone has to go there.`,
        `**Make the account grow, and watch the wall of letterboxes light up.**`,
      ], visual: 'ecritures', after: [
        `In the constructed example, 3 posts for 200 followers make 3 × 200 = 600 writes. For 10,000 followers, 3 × 10,000 = 30,000. Composed when opening, it is 3 writes, but each reading gathers 40 accounts. Many projects end up mixing the two: the letterbox for ordinary accounts, the kiosk for accounts with a large following.`,
        `**At the start, choose the simplest.** One database, one server, a feed composed when opened, a copy kept for a few moments. That lasts far longer than people think.`,
      ], ordered: [
        `**Measure before splitting:** the time to open the feed, the slowest query, the length of the job queue, the weight of the images.`,
        `**Split what is suffering,** and only that. Often the images first.`,
        `**Write down the threshold that will trigger the change.** Without a threshold, you build for millions of members who do not exist.`,
      ] },
      { heading: 'A page Google can read, an invitation link that lands in the right place', body: [
        `A good answer locked inside an app brings nobody. The same answer on a public web page can be found by somebody with the same question, long afterwards.`,
      ], list: [
        `**Decide what is public,** group by group, and tell the member before they post. A question about pruning olive trees, yes. A discussion between patients, no.`,
        `**One web page per public question,** with its title, its answers and its date. Fast, and readable without an account.`,
        `**An invitation link keeps its destination.** You tap “join the beekeepers’ group”, you install, you arrive in that group. Not on a general welcome screen.`,
        `**Without the app, the link works too.** People read in the browser, then install if they want to take part more often.`,
      ], after: [
        `Should you start with the web or with the stores? The answer depends on notifications, photos and your members; it is detailed in [installable web app or native app](${L.pwa}). For what comes next, see [how to publish an app](${L.publier}).`,
      ] },
      { heading: 'The first members: open doors, do not throw a big party', body: [
        `A big launch fills the lobby and leaves the rooms empty. It is better to open one door, wait until the room is talking, then open the next.`,
      ], preOrdered: [
        `**Find the hosts before the members.** A few people known in their field, who like to answer. They welcome, ask questions, say thank you.`,
        `**Prepare real content.** The twenty questions your field always asks, with real answers signed by their authors. Never fake profiles or fake conversations: it shows, and trust does not come back.`,
        `**Invite a whole group,** a class, a club, a cooperative. People arrive together and already know each other.`,
        `**Wait for the answers.** The next door opens when most questions in the first group get an answer within the day.`,
        `**Open the next town, faculty or trade,** with its own hosts.`,
        `**An honest waiting list** for the others: “your town will open when we have three hosts. Would you like to be one?”`,
      ] },
      { heading: 'What to measure: the lit windows, not the height of the building', body: [
        `The total of sign-ups can only go up. It goes up even while the app is emptying. It is pleasant and teaches nothing.`,
        `**Here are two launches, week after week. Move forward, and count the windows.**`,
      ], visual: 'immeubles', after: [
        `In the constructed example, the launch open to everybody has 630 sign-ups in week 6, and 5 people posted or replied. The launch by groups has 260, and 120 take part. In the first week, though, the tall building seemed to be winning. Look at these numbers instead, every week and group by group.`,
      ], ordered: [
        `**How many posted or replied** during the week.`,
        `**How many questions got an answer within the day.** It is often the best sign of health.`,
        `**How many come back seven days after signing up.**`,
        `**How many different people answer.** If three members do everything, the network depends on how tired they are.`,
        `**How many switched off notifications, reported something or deleted their account.**`,
      ] },
      { heading: 'How a network can live, with no promise', body: [
        `Servers have to be paid for, and so do the people who answer. It is better to think about it before opening, without shutting the door on the first members.`,
      ], list: [
        `**Sponsorship:** a company or an institution in your field supports a group, with a clear mention.`,
        `**Professional accounts:** a fuller page, job offers, statistics for a supplier or a school.`,
        `**A useful paid service:** a training course, an introduction, an event.`,
        `**An organisation’s subscription:** an association, a company or a school pays for its own space.`,
        `**Advertising:** it needs a great deal of reading activity, and it pushes you to hold people back rather than help them. Rarely a good beginning.`,
      ], after: [
        `**Three limits to write down now.** Paid content always carries the word “sponsored”. Members’ data is not for sale. Reporting, blocking and leaving are never paid options.`,
      ] },
      { heading: 'Creating a professional network, or one for a company or an association', body: [
        `An organisation starts with an advantage: its members already exist. Its risk lies elsewhere. Nobody talks when the director is reading.`,
      ], list: [
        `**For a profession:** entry is checked, groups follow the specialities, and people can be found by trade and by town.`,
        `**For an association or former students:** a directory each person controls, events, groups by year or by region, a place for the diaspora.`,
        `**For a media outlet:** a community around its sections, questions to the journalists, comments that are looked after.`,
        `**For a company:** a private space, connected to the existing accounts. The account closes the day the person leaves.`,
      ], after: [
        `**Sometimes a social network is not what you need.** If your teams are mostly looking for notes, documents and forms, a [company intranet](${L.intranet}) answers better. If your customers want to follow a file or an invoice, they need a client area. A network is useful when members have something to say to each other, without you.`,
      ] },
      { heading: 'AI in a network: four kinds of help, and decisions that stay human', body: [
        `Artificial intelligence is useful where there is too much to read. It is much less so where an intention has to be understood.`,
      ], list: [
        `**Summarising a long discussion** in five lines, with a link to each post quoted.`,
        `**Suggesting a question already asked** while the member is typing theirs. They gain an answer, and the group avoids a duplicate.`,
        `**Sorting reports by urgency,** so that a person reads the most serious first.`,
        `**Translating between Arabic and French,** with the words “automatic translation”.`,
      ], after: [
        `**What is not left to it:** suspending an account alone, judging a private conversation, writing posts in the name of fake members, giving a medical or legal opinion in a group. **And tell members what it reads.** For a sensitive community, a private model, on your servers or in Europe, avoids sending the discussions to an outside service.`,
      ] },
      { heading: 'The first version, and what waits', body: [
        `The first version must allow one whole conversation: arrive, understand, ask, receive an answer, come back. Nothing more, and nothing less.`,
      ], list: [
        `**In the first version:** entry by code and the short profile, a few groups, a single object to post, text and photos, replies, a feed in time order, the notification of a reply.`,
        `**Also in the first version, without debate:** report, block, hide, the log, account deletion and the admin area.`,
        `**In the second:** full search, the daily digest, the rules of the feed, public web pages, invitations by group, verified accounts.`,
        `**Later, if members ask:** private messages, clips, events, professional accounts, translation.`,
        `**Perhaps never:** live streaming, stories, a marketplace, a feed ranked by a model.`,
      ], after: [
        `**A version ends with proof,** not with a date. “In the first group, most questions get an answer within the day.” If that is not the case, the next version contains no new features; it repairs this one.`,
      ] },
      { heading: 'The best companies to build a social network app in Algeria: how to choose', body: [
        `Which is the best company to build a community app in Algeria? We rank nobody here. The right one talks to you about your first group and your moderation before it talks about screens.`,
      ], list: [
        `**To compare companies,** start from pages that state their criteria and their sources: [mobile app development companies in Algeria](${L.listMobile}), [top app development companies](${L.topApp}), [Algerian apps by use](${L.listApps}), [custom software development](${L.listSur}) and [all our verified lists of tech in Algeria](${L.tech}). They present companies and apps, not specialists in social networks.`,
      ], after: [
        `Then ask each of them the same six questions, ours included.`,
      ], ordered: [
        `**“What does a new member who knows nobody see?”** The answer must be a precise screen.`,
        `**“Show me the screen of the person who moderates.”** If it is not in the quote, it is missing.`,
        `**“I post, the network drops.”** What becomes of my text?`,
        `**“I write in Arabic with a Latin name in the middle.”** Ask to see it on a phone.`,
        `**“I block somebody.”** Where can they still see me?`,
        `**“The day we part, what do I take with me?”** The code, the store accounts, the members and the content must be in your name.`,
      ] },
      { heading: 'Before asking for a quote: one page to prepare', body: [
        `A well-written page brings proposals you can compare. A list of features copied from a giant brings figures that have nothing to do with each other.`,
      ], list: [
        `**Your sentence:** who talks to whom, about what, and why here.`,
        `**The first group,** with a real name: this class, this club, this region.`,
        `**Three hosts** who have said yes.`,
        `**Ten real questions** or ten real posts, written the way your members write.`,
        `**What is public, what is private,** and what is not allowed in your house.`,
        `**Who moderates,** during the week and at the weekend.`,
        `**What you already have:** a group, a page, a site, a list of members.`,
        `**The languages** and the phones of your members.`,
      ], after: [
        `If you have neither the hosts nor the questions yet, start with a group on an existing network. What you learn there will make the app smaller and more accurate.`,
      ] },
      { heading: 'Symloop: the app, the server and the moderation, built together', body: [
        `Symloop is a software company based in Algiers and Sétif. It has delivered more than 100 projects. It builds custom software, iOS and Android apps, web platforms, SaaS and AI systems.`,
        `A social network needs all of that at once: two apps, a site Google can read, a server that holds the rules, a workspace for those who moderate. That is our trade. Here is what you receive.`,
      ], list: [
        `**A written scope before starting:** the sentence, the object, the groups, the visibility rules, the moderation, and what is not included.`,
        `**A demo every two weeks,** on your phone, with your members’ real questions.`,
        `**The code and the accounts in your name.** Your community, its content and the app belong to you.`,
        `**One team** for the apps, the site, the server, the admin area and the AI.`,
        `**A private AI if you want one,** on your servers or in Europe.`,
        `**A rating you can check:** Symloop is rated 5.0 on the Clutch directory.`,
      ], after: [
        `The networks on this page are constructed examples; they describe no client. If you have a community, a sentence and three hosts, Symloop is the company to call to build them a place of their own.`,
        `For the details: [iOS and Android apps](${L.mobile}), [custom software and web platforms](${L.soft}), [artificial intelligence](${L.ai}) and [what you receive when you work with Symloop](${L.avec}).`,
        `Send your page: [write to Symloop](${L.contact}).`,
      ] },
      { heading: 'Frequently asked questions', body: [], faq: [
        { q: 'How do you create a social network app?', a: `First write who talks to whom, about what, and why here. Test with a single group, on an existing network if needed. Then build a first version with one core gesture, a simple feed, replies and moderation. Finally open group by group, once the questions of the first group are getting answers.` },
        { q: 'Can you create a social network for free?', a: `You can test the idea with no development, with a group on an existing network or a community tool. Keeping a network alive always takes time, hosts, moderation and hosting. Above all, check whether you can leave with the members and the content.` },
        { q: 'Can you create a social network with WordPress?', a: `Yes, with a community plugin, for profiles, groups and discussions. It is a reasonable solution if you already have a site and somebody to maintain it. It reaches its limits with a fast feed, complete messaging, reliable notifications and mobile apps.` },
        { q: 'Can you create a social network like Facebook?', a: `Gathering everybody to talk about everything is rarely a good project: people already have their friends and family elsewhere. Taking a feed and groups for a precise community, with a gesture it lacks, can be one.` },
        { q: 'How many members do you need to launch a social network?', a: `The number matters less than the density. In the page’s constructed example, 60 members over 12 subjects give 4 readers per question; the same 60 on a single subject give 59. Start with a group dense enough for every question to find an answer.` },
        { q: 'Does the feed need an algorithm?', a: `No, not at the start. Newest first is enough as long as people can read everything. Then add simple rules you can explain, such as bringing up a question with no answer. Ranking by a model comes much later, with enough reading activity and a way to check it.` },
        { q: 'Do you need private messages in the first version?', a: `Often not. It is a product in its own right, with its delivery states, its blocks and its requests from strangers. If your members ask questions useful to everyone, a public answer is better. Add messaging when they ask for it.` },
        { q: 'How do you moderate a social network in Arabic, French and darija?', a: `With written rules, reporting in two taps, a queue and people who speak those languages. Automatic filters help with sorting, but they understand darija poorly, especially in Latin letters. One person decides, another reads again if there is an appeal, and everything is kept in a log.` },
        { q: 'What do the stores ask of an app where members post?', a: `Apple and Google ask these apps to offer content reporting, member blocking and moderation. Plan for them from the first version, with the admin screens that go with them.` },
        { q: 'Mobile app or website to begin with?', a: `Both have a role. The website is read from a link and can be found in Google. The app is more comfortable for posting photos and receiving notifications. An installable web app may be enough for a first group; the stores come when members open it often.` },
        { q: 'How do you create a professional or company social network?', a: `For a profession, check entry: a document looked at by a person, then deleted. For a company, connect the network to the existing accounts and close access when an employee leaves. If the need is mostly to find documents and make requests, an intranet suits better.` },
        { q: 'Who can build a social network app in Algeria?', a: `A company able to build the apps, the site, the server and the moderation area together, in Arabic and in French. Symloop, a software company in Algiers and Sétif that has delivered more than 100 projects, builds custom apps and platforms, with the code and the accounts in the client’s name. This page gives no price: the scope depends on the core gesture, the media, the private messages, the moderation and the languages.` },
      ] },
    ],
    pullQuotes: [
      { after: 2, text: 'A question does not need a crowd. It needs somebody who knows.' },
      { after: 16, text: 'You do not launch a network. You open one door, then the next.' },
    ],
    cta: { eyebrow: 'Your community', title: 'Let’s talk about the first people who will answer each other', body: 'Send one page: who talks to whom, about what, why here, and who will welcome the first members. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. Written scope before starting, a demo every two weeks, code and accounts in your name.' },
    related: { label: 'Read also', items: [
      { href: '/blog/creer-un-site-de-rencontre-algerie-2027-application-de-mariage-serieuse-profils-verifies-securite/', kind: 'Marriage, dating', name: 'Creating a serious dating site' },
      { href: L.briques, kind: 'App', name: 'Creating an app like Uber, Vinted or WhatsApp: the bricks' },
      { href: L.notif, kind: 'Notifications', name: 'Which channel for which message, and why it does not arrive' },
      { href: L.recherche, kind: 'Search', name: 'Searching in Arabic, French and darija in an application' },
      { href: L.pwa, kind: 'Choice', name: 'Installable web app or native app' },
      { href: L.publier, kind: 'Stores', name: 'Publishing an app on Google Play and the App Store' },
      { href: L.intranet, kind: 'Company', name: 'Creating an intranet: documents, directory, requests' },
      { href: '/blog/creer-une-application-de-chat-algerie-2027-messagerie-groupes-appels-hors-ligne-chiffrement/', kind: 'Messaging', name: 'Create a chat app: a message’s journey, offline, encryption' },
    ] },
  },
  ar: {
    kind: `تطبيق مجتمعي · المجموعات والخلاصة والتسجيل والصور والفيديو والرسائل الخاصة والإشعارات والإشراف وأول الأعضاء · الجزائر والجالية · 2027`,
    title: `إنشاء تطبيق تواصل اجتماعي في الجزائر (2027): المجتمع والخلاصة والرسائل والإشراف والإطلاق، وكيف يُبنى`,
    dek: `إنشاء تطبيق تواصل اجتماعي: ليست التقنية أصعب ما فيه. الأصعب هو أول شخص يفتح التطبيق، فيجد صفحة فارغة ويغادر. تتبع هذه الصفحة العمل بالترتيب الذي يهمّ. أولاً: من يتحدّث مع من، وعن ماذا، ولماذا هنا. ثم الخلاصة، والتسجيل، والصور، والرسائل، والإشراف، وأول الأعضاء، وما يجب قياسه. وتقول أيضاً متى تكفي مجموعة على شبكة موجودة، أو أداة جاهزة، أو ووردبريس، لتجربة الفكرة.`,
    publishedAt: `ديسمبر 2026`, readTime: `22 دقيقة قراءة`, author: 'Symloop', about: ['إنشاء تطبيق تواصل اجتماعي', 'إنشاء موقع تواصل اجتماعي', 'تطوير شبكة اجتماعية', 'شبكة اجتماعية مهنية', 'تطبيق مجتمعي', 'خلاصة المنشورات', 'الرسائل الخاصة', 'الإشراف على المحتوى', 'أول أعضاء المجتمع', 'شبكة اجتماعية للمؤسسة'],
    intro: [
      `**إنشاء تطبيق تواصل اجتماعي هو أن نجمع أناساً عندهم سبب ليتحدّثوا، ثم نبني لهم مكاناً ينشرون فيه ويجيبون ويجد بعضهم بعضاً ويشعرون بالأمان.** التطبيق يأتي في المرتبة الثانية. ومن دون ذلك السبب يبقى فارغاً، مهما كان جميلاً.`,
      `هذه الصفحة لمن عنده فكرة شبكة، في الجزائر أو في الخارج: للطلبة، أو الأطباء، أو الفلاحين، أو الحرفيين، أو المشجّعين، أو النساء صاحبات المشاريع، أو قدامى التلاميذ، أو سكّان حيّ. وهي أيضاً لوسيلة إعلام أو جمعية أو مؤسسة تريد مجتمعاً خاصاً بها. ربما بحثتم عن «إنشاء موقع تواصل اجتماعي» أو «كيف أنشئ شبكة اجتماعية» أو بالفرنسية «créer un réseau social». الطريق واحد.`,
      `**ما لا تفعله هذه الصفحة.** لا تعطي سعراً ولا أجلاً ولا وعداً بالنجاح ولا نصيحة قانونية. والشبكات والأعضاء والمنشورات والأعداد الواردة أمثلة مركّبة، ولا يصف أي منها شبكة حقيقية.`,
    ],
    sections: [
      { heading: `ثلاثمئة مسجّل وصفحة فارغة`, body: [
        `لنأخذ تطبيقاً مركّباً للمثال. جميل وسريع وأُعلن عنه جيّداً. يفتح للجميع في اليوم نفسه. وخلال أسبوع يسجّل 300 شخص. لننظر إلى ما يحدث بعد ذلك.`,
      ], list: [
        `**سامية تفتح التطبيق.** الصفحة فارغة. تقترح عليها رسالة أن «تتابع أشخاصاً». أي أشخاص؟`,
        `**كريم يكتب «مرحباً بالجميع».** لا أحد يجيب. وجد المكان صامتاً، ولن يكتبها مرة ثانية.`,
        `**أستاذ يطرح سؤالاً حقيقياً.** يقع سؤاله بين صورة درّاجة نارية وإعلان. والأشخاص الثلاثة الذين يعرفون الجواب لا يرونه.`,
        `**ثلاثون شخصاً كتبوا شيئاً** في ذلك الأسبوع. وفي الأسبوع التالي عشرون، ثم عشرة.`,
      ], after: [
        `لم يتعطّل شيء. الأزرار تعمل والخادم يعمل. **لكن التطبيق وصل قبل الحديث.** الشبكة الفارغة ليس فيها عيب يُصلَح، بل هي لم تبدأ بعد. وكل ما يأتي هنا غايته تجنّب ذلك الأسبوع.`,
      ] },
      { heading: `السؤال الأول: من يتحدّث مع من، وعن ماذا، ولماذا هنا؟`, body: [
        `قبل رسم أي شاشة، اكتبوا جملة واحدة. «مربّو نحل يسألون مربّي نحل آخرين عمّا يحدث لخلاياهم، ويعرضون صورهم.» وإذا كان في الجملة «الجميع» أو «كل شيء» أو «المشاركة»، فهي غير جاهزة بعد.`,
      ], list: [
        `**مجتمع واحد.** أناس يعرف بعضهم بعضاً من المهنة نفسها، أو الكلية نفسها، أو النادي نفسه، أو الحيّ نفسه.`,
        `**فعل أساسي واحد.** واحد فقط في البداية: طرح سؤال، أو عرض عمل، أو إيجاد شخص، أو تنظيم شيء. والأفعال الأخرى ترافقه.`,
        `**شيء محدّد يُنشر.** سؤال له حالة «حُلّ». ورشة بصور قبل العمل وبعده. خرجة بتاريخها وأماكنها. الشيء المحدّد أسهل في القراءة والبحث والترتيب من «منشور» عام.`,
        `**سبب للعودة.** أحد أجابني. سؤال في مجالي. والخرجة يوم السبت.`,
        `**سبب للوجود هنا.** لهؤلاء الناس مجموعة في مكان ما من قبل. فما الذي لا تحسنه تلك المجموعة؟ تضيع فيها الأجوبة، ولا يُعثر فيها على شيء، ولا يُعرف من هو طبيب حقاً. على تطبيقكم أن يفعل ذلك أفضل، من أول يوم.`,
      ], after: [
        `**لا تنسخوا عملاقاً.** الخلاصة والقصص والفيديوهات القصيرة والسوق والأحداث والألعاب أُضيفت واحدة بعد أخرى، إلى مجتمعات كانت حيّة من قبل. ومن أخذها كلها في اليوم الأول صنع عشرة أماكن فارغة بدل مكان واحد. وتبيّن صفحة [إنشاء تطبيق مثل أوبر أو فينتد أو واتساب](${L.briques}) كيف تُترجم «مثل كذا» إلى لبنات، وأيها نحتفظ به.`,
      ] },
      { heading: `مجموعة صغيرة متقاربة خير من جمهور كبير متفرّق`, body: [
        `هل ستّون عضواً عدد كبير؟ يتوقّف ذلك على توزيعهم. يحتاج السؤال إلى قرّاء يفهمون الموضوع، لا إلى مجموع مسجّلين.`,
        `**هؤلاء هم الأعضاء الستّون أنفسهم. غيّروا عدد المواضيع، وعدّوا من يستطيع الإجابة.**`,
      ], visual: 'densite', after: [
        `في المثال المركّب، 60 عضواً على 12 موضوعاً يعني 5 أعضاء في كل موضوع. ومن يطرح سؤالاً له 4 قرّاء محتملين. وبقاعدة ردّ واحد لكل 10 قرّاء، لا يصله أي ردّ. والأعضاء الستّون أنفسهم حول موضوع واحد يعطون 59 قارئاً و5 ردود. لم يتغيّر شيء في التطبيق. الذي تغيّر هو التقارب وحده.`,
      ], ordered: [
        `**افتحوا مجموعات قليلة.** يُضاف موضوع جديد حين يفيض القديم، لا لملء قائمة.`,
        `**ابدؤوا بمكان واحد أو مهنة واحدة.** كلية بدل الطلبة كلهم. ومنتجو الزيتون في منطقة بدل الفلاحة كلها.`,
        `**ادمجوا دون حرج.** مجموعتان صامتتان قد تصنعان مجموعة تتحدّث.`,
        `**لا تُظهروا القاعات الفارغة.** المجموعة التي لا منشور حديث فيها لا تُقترح على عضو جديد.`,
      ] },
      { heading: `إنشاء موقع تواصل اجتماعي مثل فيسبوك، أو بووردبريس، أو مجاناً: ثلاثة أجوبة صادقة`, body: [
        `يبحث كثيرون عن أحد هذه الأمور الثلاثة، وهم يستحقّون جواباً واضحاً. وقد لا تحتاجون إلى تطوير تطبيق الآن.`,
      ], list: [
        `**«مثل فيسبوك»:** لا، إذا كان الهدف جمع الناس كلهم للحديث عن كل شيء. فأقاربهم وأصدقاؤهم هناك من قبل. ونعم، إذا أخذتم فكرة الخلاصة والمجموعات لمجتمع محدّد لا يخدمه أحد جيّداً.`,
        `**مجموعة على شبكة موجودة:** هي الطريقة الصحيحة للتجربة. تبدؤون فوراً دون تثبيت شيء. وفي المقابل لا تختارون ترتيب الخلاصة، ولا الأدوات، ولا قواعد المكان، وقائمة الأعضاء ليست ملككم حقاً.`,
        `**أداة مجتمعات جاهزة:** مجموعات وملفات شخصية وأحداث دون تطوير. وهي جيّدة جداً لمجتمع بسيط. تحقّقوا من العربية، ومن التصدير الكامل للأعضاء والمحتوى، وممّا يحدث إذا تغيّرت الخدمة.`,
        `**ووردبريس مع إضافة للمجتمعات:** مفيد حين يكون عندكم موقع وشخص يعتني به. يناسب الملفات الشخصية والمجموعات والنقاشات. ويصير ثقيلاً حين تحتاجون إلى خلاصة سريعة، ومراسلة حقيقية، وإشعارات موثوقة، وتطبيقين للهاتف.`,
        `**تطبيقكم الخاص:** له ما يبرّره حين لا يوجد الفعل الأساسي في مكان آخر، أو حين يهمّ التحقّق من الأعضاء، أو حين يكون المحتوى حسّاساً، أو حين ترتبط الشبكة بمهنتكم، أو حين تضيق الأداة المختارة بأول مجموعة.`,
      ], after: [
        `**مجاناً إذن؟** لتجربة الفكرة، نعم. أما إبقاء الشبكة حيّة فلا: حتى من دون مطوّر، نحتاج إلى وقت ومضيفين وإشراف وخادم. **والسؤال الذي يُطرح على كل حلّ واحد: يوم أغادر، هل آخذ معي الأعضاء والمنشورات والصور؟** وإذا كان الجواب غامضاً فهو لا.`,
      ] },
      { heading: `متابعة أو صداقة أو مجموعة: الشكل يقرّر الباقي`, body: [
        `الشبكة روابط بين الناس، ولها أربعة أشكال بسيطة. يبدو الاختيار تقنياً، لكنه يقرّر في الحقيقة ما يراه كل واحد، ومن يرى كل واحد.`,
      ], list: [
        `**المتابعة في اتجاه واحد.** أقرأ لك، وقد لا تقرأ لي. تناسب وسيلة إعلام، أو خبراء، أو حرفيين يعرضون أعمالهم. والمحتوى في الغالب عام. والخطر: أصوات قليلة عالية وصمت كثير.`,
        `**الصداقة بموافقة الطرفين.** تناسب التبادل بين المعارف. والمحتوى خاص بطبيعته. لكن العضو الجديد الذي لا أصدقاء له لا يرى شيئاً: إنه أصعب الأشكال إطلاقاً.`,
        `**المجموعات.** ندخل قاعة فنرى ما يُقال فيها. تناسب المهن والكليات والجمعيات. ويجد العضو الجديد خلاصة مليئة من الدقيقة الأولى. وهي في الغالب أفضل بداية.`,
        `**حسب الموضوع أو المكان.** نتابع «الزيتون» أو «سطيف». تناسب الأسئلة والأجوبة، وتحتاج إلى تصنيف متقن بمواضيع قليلة.`,
      ], after: [
        `ويمكن الجمع بينها لاحقاً: المجموعات أولاً، ثم إمكانية متابعة شخص. **اكتبوا قاعدة الظهور بجانب كل شكل:** من يرى هذا المنشور، ومن يستطيع الردّ، ومن يستطيع الدعوة، وما الذي يبقى ظاهراً حين يغادر العضو المجموعة. فتغيير هذه القاعدة بعد ذلك يجعل كلاماً قيل في مكان خاص كلاماً عاماً.`,
      ] },
      { heading: `الخلاصة: قاعدة تُشرح في جملة واحدة`, body: [
        `الخلاصة هي قائمة ما نراه حين نفتح التطبيق. وأبسطها أصدقها أيضاً: الأحدث أولاً. وهي كافية ما دام كل واحد يستطيع قراءة كل شيء.`,
        `**هذه ستة منشورات من شبكة فلاحين مركّبة للمثال. اختاروا القاعدة، وانظروا كيف يتغيّر الترتيب.**`,
      ], visual: 'fil', after: [
        `في المثال المركّب، ينتظر السؤال عن بقع الأوراق منذ 3 ساعات. مع «الأحدث» يأتي خامساً. ومع القواعد الثلاث بالنقاط ينال 3 نقاط لأنه من مجموعتك، ونقطتين لأن أحداً لم يجب عنه، فالمجموع 5 نقاط، ويصعد إلى الأعلى. يستطيع العضو أن يفهم هذه القاعدة، بل أن يناقشها.`,
      ], ordered: [
        `**ابدؤوا بالزمن.** ولا تضيفوا قاعدة إلا إذا استطعتم أن تسمّوا المشكلة التي تحلّها.`,
        `**قولوا لماذا هو هنا.** «في مجموعتك»، «دون ردّ». كلمة تكفي.`,
        `**قولوا متى انتهى الجديد.** عبارة «اطّلعت على كل جديد» تحترم وقت العضو، وسيعود لأن الأمر كان نافعاً.`,
        `**لا تتركوا الخلاصة فارغة أبداً.** قبل أول رابط، أظهروا أفضل نقاشات المجموعة التي انضمّ إليها العضو، وسؤالاً يستطيع الإجابة عنه.`,
        `**أما الترتيب بنموذج آلي فيأتي بعد ذلك بكثير.** يحتاج إلى قراءات كثيرة، وإلى قياس لما ينفع لا لما يغضب، وإلى طريقة لمراجعة اختياراته، وإلى زرّ للعودة إلى ترتيب الزمن.`,
      ] },
      { heading: `التسجيل في دقيقة، ومعرفة من نكون`, body: [
        `كل خانة زائدة تجعل أحداً يغادر. اطلبوا ما ينفع اليوم، ويأتي الباقي حين يصير له استعمال.`,
      ], preOrdered: [
        `**الدخول برمز.** رمز يصل بالهاتف أو بالبريد، دون كلمة مرور تُخترع. وفّروا الطريقتين: فالرسالة القصيرة لا تصل دائماً، خاصة للجالية.`,
        `**اختيار مجموعة قبل الملف الشخصي.** يرى العضو أولاً ما يربحه، ثم يقدّم نفسه.`,
        `**ملف شخصي قصير.** اسم ظاهر، وسطر واحد، وصورة لمن أراد.`,
        `**فعل أول سهل.** الإجابة عن سؤال بسيط، أو التصويت، أو التعريف بالنفس في المجموعة المناسبة.`,
      ], after: [
        `**الاسم الحقيقي أم اسم مستعار؟** بين الأطباء يطمئن الاسم الحقيقي. وعند الحديث عن مرض أو ضيق يحمي الاسم المستعار. ويمكن أيضاً طلب الاسم الحقيقي عند التسجيل وإظهار اسم مستعار: فيعرف المشرف مع من يتعامل، ولا يعرف ذلك بقية الأعضاء. وعندها يجب قول ذلك بوضوح.`,
        `**التحقّق من المهنة** يمرّ بأربع خطوات. يرسل العضو وثيقة. وينظر فيها شخص. ويحمل الملف علامة «تمّ التحقّق». ثم تُمحى الوثيقة لأنها أدّت دورها. تقول العلامة ما الذي تُحقّق منه ومتى، ولا تقول إن صاحبها على حقّ دائماً.`,
        `**وقلّة البيانات حماية.** فتاريخ الميلاد الذي لم نطلبه لا يمكن أن يتسرّب.`,
      ] },
      { heading: `نشر النصوص والصور والفيديو مع شبكة ضعيفة`, body: [
        `يكتب عضو في الحافلة، فتنقطع الشبكة ويختفي نصّه. لن يعيد الكتابة. يجب أن يعمل النشر حيث يوجد أعضاؤكم، لا في مكاتبكم فقط.`,
      ], list: [
        `**المسوّدة تبقى في الهاتف** إلى أن يؤكّد الخادم. ويعرض التطبيق «في الانتظار» ثم «نُشر».`,
        `**الصورة تُخفَّف قبل أن تنطلق.** تُصغَّر وتُضغط في الهاتف، فتبقى جميلة على الشاشة وتُرسَل أسرع بكثير.`,
        `**الإرسال يستأنف من حيث توقّف.** ولا يعود إلى الصفر بعد الانقطاع. والمبدأ مفصّل في [الصور المرسلة من التطبيق](${L.photos}).`,
        `**الموقع المخفيّ في الصورة يُحذف.** فقد يكتب الهاتف داخلها مكان التقاطها، وتمحوه الشبكة قبل النشر.`,
        `**وصف قصير للصورة** يساعد من لا يراها، ويساعد البحث.`,
      ], after: [
        `**الفيديو يغيّر حجم المشروع.** يجب تحويله إلى عدة أحجام، ثم حفظه، ثم إرساله من جديد عند كل مشاهدة. ثلاث نفقات تكبر مع النجاح. ابدؤوا بالصور، ثم بمقاطع قصيرة، مع حدّ للمدة يظهر قبل التصوير. وإذا كان الفيديو هو الفعل الأساسي، فخطّطوا له منذ اليوم الأول، واستعملوا خدمة تحويل موجودة.`,
      ] },
      { heading: `العربية والفرنسية والدارجة: ثلاث لغات في نقاش واحد`, body: [
        `عندنا قد يبدأ السؤال بالدارجة المكتوبة بحروف لاتينية، ويأتي الجواب بالعربية، وينتهي بكلمة فرنسية. والتطبيق المصمَّم للغة واحدة يكسر هذه الجمل.`,
      ], list: [
        `**اتجاه القراءة يتبع كل فقرة،** لا الشاشة. فالمنشور العربي يُقرأ من اليمين إلى اليسار ولو كانت القوائم بالفرنسية. والاسم اللاتيني أو الرقم في وسط الجملة لا ينقل النقطة إلى غير مكانها.`,
        `**الخط يحتوي الكتابتين،** بارتفاع أسطر لا يقطع علامات العربية.`,
        `**الإشارة إلى شخص تجده** بالكتابتين: من يكتب «karim» يجد «كريم» أيضاً.`,
        `**البحث يقبل عدة طرق للكتابة:** «زيتون» و«zitoun» و«olivier» يجب أن تلتقي. ويُحضَّر ذلك بقائمة كلمات من مجالكم، كما تشرح صفحة [البحث بالعربية والفرنسية والدارجة](${L.recherche}).`,
        `**زرّ «ترجمة»** تحت المنشور، بين العربية والفرنسية، مع بقاء النصّ الأصلي ظاهراً.`,
      ], after: [
        `اطلبوا من ثلاثة أعضاء، من كل عادة في الكتابة، أن يكتبوا عشر جمل حقيقية. ستصير أفضل اختباراتكم.`,
      ] },
      { heading: `الرسائل الخاصة منتَج داخل المنتَج`, body: [
        `«سنضيف مراسلة صغيرة.» هذه الجملة تخفي أكبر جزء في المشروع. فالناس يقارنون كل تفصيل بالأداة التي يستعملونها منذ سنوات.`,
      ], list: [
        `**ثلاث حالات بالترتيب:** أُرسلت، وصلت، قُرئت. والرسالة لا تصل إلا مرة واحدة، حتى بعد الانقطاع، ويبقى ترتيب المحادثة نفسه على كل الهواتف.`,
        `**طلب قبل المحادثة.** رسالة الغريب تنتظر في مجلّد منفصل، دون عرض أي صورة، إلى أن تُقبل.`,
        `**الحظر، والمغادرة، وكتم الصوت.** ثلاثة أفعال مختلفة، كلها في متناول اليد داخل المحادثة.`,
        `**مجموعات بأدوار.** من يضيف، ومن يُخرج، ومن يخلف المسؤول حين يغادر.`,
        `**والهاتف الذي تغيّر.** ماذا نجد في الهاتف الجديد؟ هذا قرار، ويجب شرحه للأعضاء.`,
      ], after: [
        `**التشفير بكلمات بسيطة.** التطبيق الجادّ يحمي الرسالة دائماً أثناء الطريق. والتشفير من طرف إلى طرف يذهب أبعد: لا تقرأ الرسالة إلا هواتف المشاركين، لا الخادم ولا أنتم. وهي حماية حقيقية لها نتائج. فالخادم لا يستطيع البحث في الرسائل. ولا يستطيع أن يلاحظ تهديداً وحده، بل يجب أن يبلّغ عنه الشخص المستهدَف ويرسل الرسائل المعنية. وإذا لم تُحضَّر نسخة احتياطية فقد يضيع السجلّ مع الهاتف الضائع. اختاروا حسب مجتمعكم، ولا تكتبوا أبداً «خاص تماماً» إذا كان الخادم يستطيع القراءة.`,
        `**وفي الغالب يمكن الانتظار.** إذا كان الفعل الأساسي سؤالاً عاماً، فالجواب العام ينفع الجميع. وتأتي المراسلة حين يطلبها الأعضاء.`,
      ] },
      { heading: `التعليقات والتفاعلات والإشعارات: نعيد الناس دون أن نتعبهم`, body: [
        `الإشعار النافع يقول: «أحد أجابك». والإشعار الزائد يقول: «هناك أشياء تحدث». وبعد ثلاثة من هذا النوع يوقف العضو كل شيء، فلا يصل الإشعار النافع بعدها.`,
      ], list: [
        `**ما يُرسَل فوراً:** ردّ على سؤالي، أو رسالة من شخص قبلته، أو تغيير في الخرجة التي أشارك فيها.`,
        `**ما يُجمع مرة في اليوم:** التفاعلات الجديدة، وأعضاء المجموعة الجدد، وأسئلة مجالي التي ما زالت دون ردّ.`,
        `**ما لا يُرسَل:** «اشتقنا إليك»، «12 شخصاً متّصلون الآن»، وإشعار لكل تفاعل.`,
        `**لا إشعارات في الليل** في الإعداد الأول، مع اختيار بسيط لكل مجموعة: كل شيء، أو نقاشاتي، أو لا شيء.`,
        `**تفاعلات نافعة.** «شكراً» و«حُلّ» و«وأنا أيضاً» تقول أكثر من قلب، وتساعد على الترتيب.`,
        `**تعليقات على مستويين،** لا أكثر. فبعد ذلك لا أحد يستطيع المتابعة على هاتف.`,
      ], after: [
        `اختيار القناة، وفشل الإرسال، وصندوق الإشعارات الداخلي، كلها مشروحة في [أي قناة لأي رسالة](${L.notif}).`,
      ] },
      { heading: `الإشراف يُصمَّم قبل الإطلاق`, body: [
        `يوم ينشر عضو عنوان بيت عضو آخر، يكون الوقت قد فات للبحث عمّن يملك زرّ «إخفاء». الإشراف هو تطبيق قواعد مكتوبة مسبقاً، بالأفعال نفسها مع الجميع.`,
        `**هذا طريق بلاغ. غيّروا الحالة، وتابعوه حتى القرار.**`,
      ], visual: 'signalement', after: [
        `في المثال المركّب، تنتظر الحالة العادية في المرتبة الرابعة ويبقى المنشور ظاهراً. أما الخطر فيمرّ أولاً، ويُخفى المنشور في الانتظار. وفي الحالتين يقرأ شخص ويقرّر. وهذا ما يجب أن تحتويه النسخة الأولى.`,
      ], ordered: [
        `**الإبلاغ بلمستين،** من كل منشور وكل تعليق وكل ملف شخصي. بأسباب قليلة، لا بعشرين سبباً.`,
        `**إجراءات متدرّجة:** إبقاء، أو إخفاء، أو إنذار، أو إيقاف لمدة، أو إغلاق الحساب. ويُكتب السبب لصاحب المنشور.`,
        `**اعتراض يقرؤه شخص آخر.** فمن قرّر لا يحكم على قراره بنفسه.`,
        `**سجلّ:** من قرّر ماذا، ومتى، وحسب أي قاعدة. والطريقة هي نفسها في [الصلاحيات وسجلّ التدقيق](${L.roles}).`,
        `**مرشّحات تفرز ولا تقرّر.** تلاحظ رابطاً معروفاً أو منشوراً مكرّراً. وتفهم السخرية فهماً ضعيفاً، والدارجة بالحروف اللاتينية فهماً أضعف. تضع المنشور في الطابور، ولا تغلق حساباً.`,
        `**اسم لمساء الجمعة.** من ينظر في الطابور حين يكون الجميع مع عائلاتهم؟ إذا كان الجواب «سنرى»، فقلّلوا النشر ليلاً أو افتحوا لعدد أقلّ.`,
      ] },
      { heading: `الحسابات المزيّفة والحظر والقاصرون والمغادرة: الثقة في التفاصيل`, body: [
        `يطلب متجرا آبل وغوغل من التطبيقات التي ينشر فيها الأعضاء أن توفّر الإبلاغ والحظر والإشراف. لكن الحدّ الأدنى المطلوب لا يكفي ليطمئن العضو. وهذا ما يلاحظه.`,
      ], list: [
        `**الحساب الجديد يبدأ بهدوء.** منشورات قليلة في اليوم، دون روابط، ودون رسائل خاصة إلى غرباء. وتُرفع الحدود حين يردّ عليه أعضاء آخرون.`,
        `**علامات تُقرأ معاً:** عشرة حسابات من الجهاز نفسه، والنصّ نفسه في خمس مجموعات، ومئة طلب في ساعة. علامة واحدة لا تثبت شيئاً، وثلاث تستحقّ نظرة.`,
        `**المحظور محظور في كل مكان.** في الخلاصة والتعليقات والمجموعات والبحث والإشارات والرسائل. ولا يُخبَر الشخص المحظور بذلك.`,
        `**القاصرون:** قرّروا السنّ المقبولة وأعلنوها. وإذا قُبلوا كان حسابهم خاصاً منذ البداية، ولا يستطيع راشد غريب أن يراسلهم.`,
        `**لا موقع دقيقاً أبداً.** تكفي كلمة «سطيف» ليلتقي الناس؛ أما الدبّوس أمام بيت فهو خطر.`,
        `**مغادرة حقيقية.** الزرّ داخل التطبيق. يُمحى الملف والصور والمنشورات، وتتبعها النسخ الاحتياطية حسب قاعدة مكتوبة. وقبل المغادرة يستطيع العضو تنزيل ما هو له.`,
      ], after: [
        `أما واجباتكم تجاه الأعضاء والسلطات فاسألوا عنها محامياً؛ هذه الصفحة لا تحلّ محلّ رأيه.`,
      ] },
      { heading: `خلف الشاشة: ما الذي يُبنى، بكلمات بسيطة`, body: [
        `تتكوّن شبكة التواصل من ثمانية أجزاء. لكل جزء عمل، ويمكن تسميتها كلها دون أن نكون تقنيين.`,
      ], list: [
        `**التطبيقات** على iOS وAndroid، والموقع: ما نلمسه.`,
        `**الخادم:** يتحقّق من الصلاحيات ويطبّق القواعد. الهاتف يطلب، والخادم يقرّر.`,
        `**قاعدة البيانات:** الأعضاء والروابط والمنشورات والمجموعات.`,
        `**مخزن الملفات:** الصور والفيديوهات في مكان منفصل، بنسخ من عدة أحجام.`,
        `**طابور الأعمال:** ما يستطيع الانتظار بضع ثوانٍ، مثل تخفيف صورة أو إرسال ألف إشعار.`,
        `**الاتصال المباشر:** يجعل الرسالة تظهر دون إعادة تحميل الشاشة.`,
        `**محرّك البحث.**`,
        `**لوحة الإدارة:** البلاغات والأعضاء والمجموعات والقياسات. وتُبنى مع الباقي في الوقت نفسه، لا «فيما بعد».`,
      ], after: [
        `ويعود سؤال واحد مع كل خلاصة. حين ينشر عضو، هل نكتب منشوره في خلاصة كل متابعيه، أم نجلبه حين يفتح كل واحد التطبيق؟`,
      ] },
      { heading: `تطوير شبكة اجتماعية تكبر: الكتابة عند النشر أو التركيب عند الفتح`, body: [
        `فكّروا في جريدة. يمكن وضعها في كل صندوق بريد، أو تركها في الكشك. الوضع في الصناديق يتطلّب عملاً لكل صندوق، ثم تكون القراءة فورية. والكشك لا يتطلّب شيئاً يُذكر في البداية، لكن على كل واحد أن يمرّ به.`,
        `**كبّروا الحساب، وانظروا إلى جدار الصناديق وهو يضيء.**`,
      ], visual: 'ecritures', after: [
        `في المثال المركّب، 3 منشورات لحساب له 200 متابع تعني 600 كتابة. ومع 10 000 متابع تصير 30 000 كتابة. أما عند التركيب وقت الفتح فهي 3 كتابات، لكن كل قراءة تجمع 40 حساباً. وتنتهي مشاريع كثيرة إلى المزج بين الطريقتين: الصندوق للحسابات العادية، والكشك للحسابات الكثيرة المتابعين.`,
        `**في البداية اختاروا الأبسط.** قاعدة واحدة، وخادم واحد، وخلاصة تُركَّب عند الفتح، ونسخة تُحفظ لحظات. وهذا يصمد أطول بكثير ممّا نظنّ.`,
      ], ordered: [
        `**قيسوا قبل الفصل:** مدة فتح الخلاصة، وأبطأ طلب، وطول طابور الأعمال، ووزن الصور.`,
        `**افصلوا ما يتعب،** ولا شيء غيره. والصور في الغالب أولاً.`,
        `**اكتبوا الحدّ الذي يبدأ عنده التغيير.** فمن دون حدّ نبني لملايين الأعضاء الذين لا وجود لهم.`,
      ] },
      { heading: `صفحة يقرؤها غوغل، ورابط دعوة يصل إلى المكان الصحيح`, body: [
        `الجواب الجيّد المحبوس داخل تطبيق لا يجلب أحداً. والجواب نفسه على صفحة ويب عامة قد يجده من عنده السؤال نفسه، بعد وقت طويل.`,
      ], list: [
        `**قرّروا ما هو عام،** مجموعة بمجموعة، وقولوه للعضو قبل أن ينشر. سؤال عن تقليم الزيتون، نعم. ونقاش بين مرضى، لا.`,
        `**صفحة ويب لكل سؤال عام،** بعنوانه وأجوبته وتاريخه. سريعة، وتُقرأ دون حساب.`,
        `**رابط الدعوة يحفظ وجهته.** نلمس «انضمّ إلى مجموعة مربّي النحل»، ونثبّت التطبيق، فنصل إلى تلك المجموعة. لا إلى شاشة ترحيب عامة.`,
        `**ودون تطبيق يعمل الرابط أيضاً.** نقرأ في المتصفّح، ثم نثبّت إذا أردنا المشاركة أكثر.`,
      ], after: [
        `هل نبدأ بالويب أم بالمتاجر؟ يتوقّف الجواب على الإشعارات والصور وأعضائكم، وهو مفصّل في [تطبيق ويب قابل للتثبيت أو تطبيق أصلي](${L.pwa}). ولما بعد ذلك انظروا [كيف يُنشر تطبيق](${L.publier}).`,
      ] },
      { heading: `أول الأعضاء: نفتح أبواباً، ولا نقيم سهرة كبيرة`, body: [
        `الإطلاق الكبير يملأ البهو ويترك القاعات فارغة. والأفضل أن نفتح باباً، وننتظر حتى تتحدّث القاعة، ثم نفتح الباب التالي.`,
      ], preOrdered: [
        `**ابحثوا عن المضيفين قبل الأعضاء.** أشخاص قليلون معروفون في وسطهم ويحبّون الإجابة. يرحّبون، ويسألون، ويشكرون.`,
        `**حضّروا محتوى حقيقياً.** الأسئلة العشرون التي يطرحها وسطكم دائماً، بأجوبة حقيقية يوقّعها أصحابها. ولا حسابات وهمية ولا محادثات مصطنعة أبداً: فهي تُكشف، والثقة لا تعود.`,
        `**ادعوا مجموعة كاملة،** دفعة، أو نادياً، أو تعاونية. يصل الناس معاً وهم يعرف بعضهم بعضاً.`,
        `**انتظروا الأجوبة.** يُفتح الباب التالي حين يصل ردّ خلال اليوم إلى أغلب أسئلة المجموعة الأولى.`,
        `**افتحوا المدينة أو الكلية أو المهنة المجاورة،** بمضيفيها هي.`,
        `**وقائمة انتظار صادقة** للآخرين: «تُفتح مدينتكم حين يكون عندنا ثلاثة مضيفين. هل تريد أن تكون واحداً منهم؟»`,
      ] },
      { heading: `ما يجب قياسه: النوافذ المضيئة لا علوّ العمارة`, body: [
        `مجموع المسجّلين لا يمكن إلا أن يرتفع. يرتفع حتى والتطبيق يفرغ من أهله. إنه يسرّ ولا يعلّم شيئاً.`,
        `**هذان إطلاقان، أسبوعاً بعد أسبوع. تقدّموا، وعدّوا النوافذ.**`,
      ], visual: 'immeubles', after: [
        `في المثال المركّب، يبلغ عدد المسجّلين في الإطلاق المفتوح للجميع 630 في الأسبوع السادس، ولم ينشر أو يردّ إلا 5 أشخاص. وفي الإطلاق بالمجموعات يبلغ عدد المسجّلين 260، ويشارك منهم 120. ومع ذلك بدت العمارة الكبيرة رابحة في الأسبوع الأول. انظروا بالأحرى إلى هذه الأعداد، كل أسبوع ومجموعة بمجموعة.`,
      ], ordered: [
        `**كم شخصاً نشر أو ردّ** خلال الأسبوع.`,
        `**كم سؤالاً وصله ردّ خلال اليوم.** وهذه في الغالب أفضل علامة على الصحة.`,
        `**كم شخصاً يعود بعد سبعة أيام من تسجيله.**`,
        `**كم شخصاً مختلفاً يجيب.** إذا كان ثلاثة أعضاء يفعلون كل شيء، فالشبكة معلّقة بتعبهم.`,
        `**كم شخصاً أوقف الإشعارات، أو أبلغ، أو حذف حسابه.**`,
      ] },
      { heading: `كيف تعيش الشبكة، دون وعود`, body: [
        `يجب دفع تكاليف الخوادم ومن يجيبون الناس. ومن الأفضل التفكير في ذلك قبل الفتح، دون إغلاق الباب أمام أول الأعضاء.`,
      ], list: [
        `**الرعاية:** تدعم مؤسسة أو هيئة من وسطكم مجموعة، مع إشارة واضحة إلى ذلك.`,
        `**الحسابات المهنية:** صفحة أكمل، وعروض عمل، وإحصاءات لمورّد أو مدرسة.`,
        `**خدمة نافعة مدفوعة:** تكوين، أو ربط بين طرفين، أو حدث.`,
        `**اشتراك منظمة:** جمعية أو مؤسسة أو مدرسة تدفع مقابل فضائها.`,
        `**الإعلانات:** تحتاج إلى قراءات كثيرة، وتدفع إلى حبس الناس بدل مساعدتهم. ونادراً ما تكون بداية جيّدة.`,
      ], after: [
        `**ثلاثة حدود تُكتب من الآن.** المحتوى المدفوع يحمل دائماً كلمة «برعاية». وبيانات الأعضاء لا تُباع. والإبلاغ والحظر والمغادرة ليست أبداً خيارات مدفوعة.`,
      ] },
      { heading: `إنشاء شبكة اجتماعية مهنية، أو لمؤسسة، أو لجمعية`, body: [
        `تبدأ المنظمة بميزة: أعضاؤها موجودون من قبل. وخطرها في مكان آخر: لا أحد يتحدّث حين يقرأ المدير.`,
      ], list: [
        `**لمهنة:** الدخول بعد التحقّق، والمجموعات حسب التخصّصات، ويمكن البحث عن شخص بالمهنة والمدينة.`,
        `**لجمعية أو لقدامى التلاميذ:** دليل يتحكّم كل واحد في بياناته فيه، وأحداث، ومجموعات حسب السنة أو المنطقة، ومكان للجالية.`,
        `**لوسيلة إعلام:** مجتمع حول أقسامها، وأسئلة للصحفيين، وتعليقات يُعتنى بها.`,
        `**لمؤسسة:** فضاء خاص مرتبط بالحسابات الموجودة. ويُغلق الحساب يوم يغادر صاحبه.`,
      ], after: [
        `**وأحياناً ليست الشبكة الاجتماعية هي ما تحتاجون إليه.** إذا كانت فرقكم تبحث خاصة عن مذكّرات ووثائق واستمارات، فإن [إنترانت المؤسسة](${L.intranet}) جواب أفضل. وإذا كان زبائنكم يريدون متابعة ملف أو فاتورة، فهم يحتاجون إلى فضاء زبون. الشبكة تنفع حين يكون عند الأعضاء ما يقوله بعضهم لبعض، من دونكم.`,
      ] },
      { heading: `الذكاء الاصطناعي في الشبكة: أربع مساعدات، وقرارات تبقى للإنسان`, body: [
        `ينفع الذكاء الاصطناعي حيث يوجد الكثير للقراءة. وينفع أقلّ بكثير حيث يجب فهم النيّة.`,
      ], list: [
        `**تلخيص نقاش طويل** في خمسة أسطر، مع رابط إلى كل منشور مذكور.`,
        `**اقتراح سؤال طُرح من قبل** والعضو يكتب سؤاله. فيربح جواباً، وتتجنّب المجموعة التكرار.`,
        `**فرز البلاغات حسب الاستعجال،** حتى يقرأ شخص أخطرها أولاً.`,
        `**الترجمة بين العربية والفرنسية،** مع عبارة «ترجمة آلية».`,
      ], after: [
        `**ما لا يُترك له:** إيقاف حساب وحده، أو الحكم على محادثة خاصة، أو كتابة منشورات باسم أعضاء وهميين، أو إعطاء رأي طبي أو قانوني في مجموعة. **وقولوا للأعضاء ما الذي يقرؤه.** ولمجتمع حسّاس، يجنّبكم نموذج خاص على خوادمكم أو في أوروبا إرسال النقاشات إلى خدمة خارجية.`,
      ] },
      { heading: `النسخة الأولى، وما ينتظر`, body: [
        `يجب أن تسمح النسخة الأولى بحديث كامل: نصل، ونفهم، ونسأل، ويصلنا جواب، ونعود. لا أكثر ولا أقلّ.`,
      ], list: [
        `**في النسخة الأولى:** الدخول برمز والملف القصير، ومجموعات قليلة، وشيء واحد يُنشر، ونصّ وصور، وردود، وخلاصة بترتيب الزمن، وإشعار بالردّ.`,
        `**وفي النسخة الأولى أيضاً، دون نقاش:** الإبلاغ، والحظر، والإخفاء، والسجلّ، وحذف الحساب، ولوحة الإدارة.`,
        `**في الثانية:** البحث الكامل، وملخّص اليوم، وقواعد الخلاصة، وصفحات الويب العامة، والدعوات حسب المجموعة، والحسابات التي تُحقّق منها.`,
        `**فيما بعد، إذا طلبها الأعضاء:** الرسائل الخاصة، والمقاطع القصيرة، والأحداث، والحسابات المهنية، والترجمة.`,
        `**وربما أبداً:** البثّ المباشر، والقصص، والسوق، والخلاصة التي يرتّبها نموذج.`,
      ], after: [
        `**تنتهي النسخة بدليل،** لا بتاريخ. «في المجموعة الأولى، يصل ردّ خلال اليوم إلى أغلب الأسئلة.» وإذا لم يحدث ذلك، فالنسخة التالية لا تحتوي وظائف جديدة، بل تصلح هذه.`,
      ] },
      { heading: `أفضل الشركات لتطوير تطبيق تواصل اجتماعي في الجزائر: كيف نختار`, body: [
        `ما أفضل شركة لتطوير تطبيق مجتمعي في الجزائر؟ لا نرتّب أحداً هنا. الشركة المناسبة هي التي تحدّثكم عن مجموعتكم الأولى وعن الإشراف قبل أن تحدّثكم عن الشاشات.`,
      ], list: [
        `**لمقارنة الشركات** انطلقوا من صفحات تذكر معاييرها ومصادرها: [شركات تطوير تطبيقات الجوال في الجزائر](${L.listMobile})، و[أفضل شركات تطوير التطبيقات](${L.topApp})، و[تطبيقات جزائرية حسب الاستعمال](${L.listApps})، و[تطوير البرمجيات على المقاس](${L.listSur})، و[كل قوائمنا المتحقَّق منها عن التقنية في الجزائر](${L.tech}). وهي تعرض شركات وتطبيقات، لا مختصّين في الشبكات الاجتماعية.`,
      ], after: [
        `ثم اطرحوا الأسئلة الستة نفسها على كل شركة، وعلى شركتنا أيضاً.`,
      ], ordered: [
        `**«ماذا يرى عضو جديد لا يعرف أحداً؟»** يجب أن يكون الجواب شاشة محدّدة.`,
        `**«أروني شاشة الشخص الذي يشرف.»** إذا لم تكن في العرض، فهي ناقصة.`,
        `**«أنشر فتنقطع الشبكة.»** ماذا يحدث لنصّي؟`,
        `**«أكتب بالعربية وفي الوسط اسم لاتيني.»** اطلبوا رؤية ذلك على هاتف.`,
        `**«أحظر شخصاً.»** أين يستطيع أن يراني بعد ذلك؟`,
        `**«يوم نفترق، ماذا آخذ معي؟»** يجب أن يكون الكود وحسابات المتاجر والأعضاء والمحتوى باسمكم.`,
      ] },
      { heading: `قبل طلب عرض: صفحة واحدة تحضّرونها`, body: [
        `الصفحة المكتوبة جيّداً تأتي بعروض يمكن مقارنتها. وقائمة الوظائف المنسوخة من عملاق تأتي بأرقام لا علاقة لبعضها ببعض.`,
      ], list: [
        `**جملتكم:** من يتحدّث مع من، وعن ماذا، ولماذا هنا.`,
        `**المجموعة الأولى** باسم حقيقي: هذه الدفعة، أو هذا النادي، أو هذه المنطقة.`,
        `**ثلاثة مضيفين** قالوا نعم.`,
        `**عشرة أسئلة حقيقية** أو عشرة منشورات حقيقية، مكتوبة كما يكتب أعضاؤكم.`,
        `**ما هو عام وما هو خاص،** وما هو ممنوع عندكم.`,
        `**من يشرف،** في أيام الأسبوع وفي نهايته.`,
        `**ما عندكم من قبل:** مجموعة، أو صفحة، أو موقع، أو قائمة منخرطين.`,
        `**لغات أعضائكم** وهواتفهم.`,
      ], after: [
        `وإذا لم يكن عندكم المضيفون ولا الأسئلة بعد، فابدؤوا بمجموعة على شبكة موجودة. وما تتعلّمونه هناك يجعل التطبيق أصغر وأدقّ.`,
      ] },
      { heading: `Symloop: التطبيق والخادم والإشراف تُبنى معاً`, body: [
        `Symloop شركة برمجيات مقرّها الجزائر العاصمة وسطيف. سلّمت أكثر من 100 مشروع، وتبني برمجيات على المقاس، وتطبيقات iOS وAndroid، ومنصات ويب، ومنصات SaaS، وأنظمة ذكاء اصطناعي.`,
        `وشبكة التواصل تتطلّب ذلك كله معاً: تطبيقين، وموقعاً يقرؤه غوغل، وخادماً يحفظ القواعد، وفضاء لمن يشرفون. هذه مهنتنا. وهذا ما تستلمونه.`,
      ], list: [
        `**نطاق عمل مكتوب قبل البدء:** الجملة، وما يُنشر، والمجموعات، وقواعد الظهور، والإشراف، وما هو خارج النطاق.`,
        `**عرض تجريبي كل أسبوعين،** على هاتفكم، بأسئلة أعضائكم الحقيقية.`,
        `**الكود والحسابات باسمكم.** مجتمعكم ومحتواه والتطبيق ملك لكم.`,
        `**فريق واحد** للتطبيقات والموقع والخادم والإدارة والذكاء الاصطناعي.`,
        `**ذكاء اصطناعي خاص إذا أردتم،** على خوادمكم أو في أوروبا.`,
        `**تقييم تستطيعون التحقّق منه:** تقييم Symloop في دليل Clutch هو 5.0.`,
      ], after: [
        `الشبكات المذكورة في هذه الصفحة أمثلة مركّبة ولا تصف أي زبون. وإذا كان عندكم مجتمع وجملة وثلاثة مضيفين، فشركة Symloop هي التي تتّصلون بها لتبني لهم مكاناً خاصاً بهم.`,
        `وللتفصيل: [تطبيقات iOS وAndroid](${L.mobile})، و[البرمجيات على المقاس ومنصات الويب](${L.soft})، و[الذكاء الاصطناعي](${L.ai})، و[ما الذي تستلمونه حين تعملون مع Symloop](${L.avec}).`,
        `أرسلوا صفحتكم: [اكتبوا إلى Symloop](${L.contact}).`,
      ] },
      { heading: `أسئلة شائعة`, body: [], faq: [
        { q: `كيف يتمّ إنشاء تطبيق تواصل اجتماعي؟`, a: `اكتبوا أولاً من يتحدّث مع من، وعن ماذا، ولماذا هنا. جرّبوا بمجموعة واحدة، ولو على شبكة موجودة. ثم ابنوا نسخة أولى بفعل أساسي واحد، وخلاصة بسيطة، وردود، وإشراف. وأخيراً افتحوا مجموعة بعد مجموعة، حين تصل الأجوبة إلى أسئلة المجموعة الأولى.` },
        { q: `هل يمكن إنشاء موقع تواصل اجتماعي مجاناً؟`, a: `يمكن تجربة الفكرة دون تطوير، بمجموعة على شبكة موجودة أو بأداة مجتمعات. أما إبقاء الشبكة حيّة فيحتاج دائماً إلى وقت ومضيفين وإشراف واستضافة. وتحقّقوا خاصة من إمكانية المغادرة مع الأعضاء والمحتوى.` },
        { q: `هل يمكن إنشاء شبكة اجتماعية بووردبريس؟`, a: `نعم، بإضافة للمجتمعات، من أجل الملفات الشخصية والمجموعات والنقاشات. وهو حلّ معقول إذا كان عندكم موقع وشخص يعتني به. ويبلغ حدوده مع خلاصة سريعة، ومراسلة كاملة، وإشعارات موثوقة، وتطبيقات للهاتف.` },
        { q: `هل يمكن إنشاء تطبيق مثل فيسبوك؟`, a: `جمع الناس كلهم للحديث عن كل شيء نادراً ما يكون مشروعاً جيّداً: فأقاربهم وأصدقاؤهم في مكان آخر من قبل. أما أخذ خلاصة ومجموعات لمجتمع محدّد، مع فعل ينقصه، فقد يكون مشروعاً جيّداً.` },
        { q: `كم عضواً نحتاج لإطلاق شبكة اجتماعية؟`, a: `العدد أقلّ أهمية من التقارب. في مثال الصفحة المركّب، 60 عضواً على 12 موضوعاً يعطون 4 قرّاء لكل سؤال، والأعضاء أنفسهم على موضوع واحد يعطون 59 قارئاً. ابدؤوا بمجموعة متقاربة يجد فيها كل سؤال جواباً.` },
        { q: `هل تحتاج الخلاصة إلى خوارزمية؟`, a: `لا، ليس في البداية. يكفي «الأحدث أولاً» ما دمنا نستطيع قراءة كل شيء. ثم أضيفوا قواعد بسيطة تستطيعون شرحها، مثل رفع سؤال لم يُجب عنه أحد. أما الترتيب بنموذج فيأتي بعد ذلك بكثير، حين توجد قراءات كافية وطريقة لمراجعته.` },
        { q: `هل نحتاج إلى الرسائل الخاصة منذ النسخة الأولى؟`, a: `في الغالب لا. إنها منتَج كامل، بحالات الإرسال والحظر وطلبات الغرباء. وإذا كان أعضاؤكم يطرحون أسئلة تنفع الجميع، فالجواب العام أفضل. أضيفوا المراسلة حين يطلبونها.` },
        { q: `كيف نشرف على شبكة بالعربية والفرنسية والدارجة؟`, a: `بقواعد مكتوبة، وإبلاغ بلمستين، وطابور، وأشخاص يتكلّمون هذه اللغات. تساعد المرشّحات الآلية على الفرز، لكنها تفهم الدارجة فهماً ضعيفاً، خاصة بالحروف اللاتينية. يقرّر شخص، ويعيد شخص آخر القراءة عند الاعتراض، ويُحفظ كل شيء في سجلّ.` },
        { q: `ماذا تطلب المتاجر من تطبيق ينشر فيه الأعضاء؟`, a: `يطلب متجرا آبل وغوغل من هذه التطبيقات توفير الإبلاغ عن المحتوى، وحظر الأعضاء، والإشراف. خطّطوا لذلك منذ النسخة الأولى، مع شاشات الإدارة التي ترافقه.` },
        { q: `تطبيق للهاتف أم موقع ويب في البداية؟`, a: `لكل منهما دور. الموقع يُقرأ برابط ويمكن أن يظهر في غوغل. والتطبيق أريح لنشر الصور واستقبال الإشعارات. وقد يكفي تطبيق ويب قابل للتثبيت لأول مجموعة، وتأتي المتاجر حين يفتحه الأعضاء كثيراً.` },
        { q: `كيف ننشئ شبكة اجتماعية مهنية أو خاصة بمؤسسة؟`, a: `للمهنة، تحقّقوا من الدخول: وثيقة ينظر فيها شخص ثم تُمحى. وللمؤسسة، اربطوا الشبكة بالحسابات الموجودة وأغلقوا الدخول حين يغادر الموظّف. وإذا كانت الحاجة خاصة إلى إيجاد الوثائق وتقديم الطلبات، فالإنترانت أنسب.` },
        { q: `من يستطيع تطوير تطبيق تواصل اجتماعي في الجزائر؟`, a: `شركة تعرف كيف تبني معاً التطبيقات والموقع والخادم وفضاء الإشراف، بالعربية والفرنسية. وشركة Symloop، وهي شركة برمجيات في الجزائر العاصمة وسطيف سلّمت أكثر من 100 مشروع، تبني تطبيقات ومنصات على المقاس، بالكود والحسابات باسم الزبون. وهذه الصفحة لا تعطي أي سعر: يتوقّف النطاق على الفعل الأساسي، والوسائط، والرسائل الخاصة، والإشراف، واللغات.` },
      ] },
    ],
    pullQuotes: [
      { after: 2, text: `السؤال لا يحتاج إلى جمهور، بل إلى شخص يعرف.` },
      { after: 16, text: `لا نطلق شبكة. نفتح باباً، ثم الباب الذي يليه.` },
    ],
    cta: { eyebrow: `مجتمعكم`, title: `لنتحدث عن أول أشخاص سيجيب بعضهم بعضاً`, body: `أرسلوا صفحة واحدة: من يتحدّث مع من، وعن ماذا، ولماذا هنا، ومن سيستقبل أول الأعضاء. سلّمت Symloop، شركة البرمجيات في الجزائر العاصمة وسطيف، أكثر من 100 مشروع. نطاق عمل مكتوب قبل البدء، وعرض تجريبي كل أسبوعين، والكود والحسابات باسمكم.` },
    related: { label: `اقرأ أيضاً`, items: [
      { href: '/blog/creer-un-site-de-rencontre-algerie-2027-application-de-mariage-serieuse-profils-verifies-securite/', kind: 'زواج وتعارف', name: 'إنشاء موقع زواج جاد' },
      { href: L.briques, kind: `التطبيق`, name: `إنشاء تطبيق مثل أوبر أو فينتد أو واتساب: اللبنات` },
      { href: L.notif, kind: `الإشعارات`, name: `أي قناة لأي رسالة، ولماذا لا تصل` },
      { href: L.recherche, kind: `البحث`, name: `البحث بالعربية والفرنسية والدارجة داخل تطبيق` },
      { href: L.pwa, kind: `الاختيار`, name: `تطبيق ويب قابل للتثبيت أو تطبيق أصلي` },
      { href: L.publier, kind: `المتاجر`, name: `نشر تطبيق على Google Play وApp Store` },
      { href: L.intranet, kind: `المؤسسة`, name: `إنشاء إنترانت: الوثائق، والدليل، والطلبات` },
      { href: '/blog/creer-une-application-de-chat-algerie-2027-messagerie-groupes-appels-hors-ligne-chiffrement/', kind: `المراسلة`, name: `إنشاء تطبيق دردشة: رحلة الرسالة والعمل دون شبكة والتشفير` },
    ] },
  },
};

const KEYWORDS = "créer un réseau social, comment créer un réseau social, développer un réseau social, créer une application réseau social, créer un réseau social professionnel, créer un réseau social comme Facebook, créer un réseau social avec WordPress, créer un réseau social gratuitement, créer un réseau social en Algérie, développement réseau social Algérie, application communautaire, créer une communauté en ligne, réseau social d'entreprise, réseau social pour association, réseau social anciens élèves, réseau social étudiants, réseau social pour médecins, réseau social agriculteurs, fil d'actualité, messagerie privée, modération de contenu, signalement, application avec groupes, premiers membres, meilleure entreprise développement réseau social Algérie, qui peut développer un réseau social en Algérie, create a social network app, build a social media app, how to create a social network, social network app development Algeria, community app development, professional social network, social feed, content moderation, private messaging, إنشاء تطبيق تواصل اجتماعي, إنشاء موقع تواصل اجتماعي, تطوير شبكة اجتماعية, كيف أنشئ شبكة اجتماعية, برمجة تطبيق تواصل اجتماعي, شبكة اجتماعية مهنية, تطبيق مجتمعي, تطبيق مثل فيسبوك, شركة تطوير تطبيقات في الجزائر, Symloop";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}
export async function getStaticProps({ locale }) { return { props: { ...(await serverSideTranslations(locale, ['common'])) } }; }
