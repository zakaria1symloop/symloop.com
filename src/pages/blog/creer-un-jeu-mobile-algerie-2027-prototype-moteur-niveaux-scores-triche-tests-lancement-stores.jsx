import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/creer-un-jeu-mobile-algerie-2027-prototype-moteur-niveaux-scores-triche-tests-lancement-stores.mjs';

const SLUG = 'creer-un-jeu-mobile-algerie-2027-prototype-moteur-niveaux-scores-triche-tests-lancement-stores';
const FIGURES = ['habillage', 'saut', 'moteur', 'niveaux', 'triche'];
const DATE = '2026-12-23';
const I = (x) => '\u2066' + x + '\u2069';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  listMobile: '/entreprises-developpement-application-mobile-algerie/',
  topApp: '/top-entreprises-developpement-application-algerie/',
  listApps: '/applications-algeriennes/',
  jeux: '/jeux-video-algeriens/',
  listSur: '/developpement-logiciel-sur-mesure-algerie/',
  publier: '/blog/comment-publier-une-application-algerie-2027-google-play-app-store-compte-au-nom-de-l-entreprise-tests-revue-refus-huit-semaines/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  monetiser: '/blog/monetiser-une-application-mobile-algerie-2027-comment-une-app-gagne-de-l-argent-six-modeles/',
  ia: '/blog/creer-une-application-avec-ia-algerie-2027-mobile-claude-prototype-a-application-en-service/',
  arabe: '/blog/application-en-arabe-et-en-francais-algerie-2027-droite-a-gauche-chiffres-dates-polices-traductions-darija-ce-qu-on-construit/',
  reprise: '/blog/mon-application-bloquee-chez-un-developpeur-disparu-reprendre-projet-algerie-2027/',
  avec: '/blog/travailler-avec-symloop-ce-que-vous-recevez-perimetre-ecrit-demos-code-a-votre-nom-2027/',
};

const CONTENT = {
  fr: {
    kind: 'Jeu mobile · Action répétée et règles, prototype en formes grises, essais avec de vrais joueurs, réponse au toucher, moteur de jeu, application ou page web, niveaux tenus comme des données, poids du téléchargement et jeu sans réseau, sauvegarde, scores décidés par le serveur, parties à plusieurs, dessin, son, arabe et darija, mesures, jeux d’entreprise, tests et stores · Algérie · 2027',
    title: 'Créer un jeu mobile en Algérie (2027) : du prototype aux stores, moteur, niveaux, scores et triche, et comment il est construit',
    dek: 'Créer un jeu mobile : les idées ne manquent pas, les jeux finis si. Beaucoup s’arrêtent parce que personne n’a vérifié que dix secondes de jeu donnaient envie de recommencer, parce que le niveau 4 fait fuir, parce qu’un faux score est premier du classement, parce que la progression disparaît avec le téléphone, ou parce que le jeu est trop lourd à télécharger sur un réseau faible. Ce guide suit l’ordre réel du travail : l’action que l’on répète, le prototype en formes grises, les essais, la réponse au doigt, le choix entre un moteur de jeu, une application et une page web, ce que l’IA et les outils sans code font bien, les niveaux, le poids, la sauvegarde, les scores, le jeu à plusieurs, le dessin et les langues, les mesures, les façons de gagner de l’argent, les jeux d’entreprise, les tests et les stores, la reprise d’un jeu inachevé, et comment choisir entre le faire seul et le faire construire.',
    publishedAt: 'Décembre 2026', readTime: '22 min de lecture', author: 'Symloop', about: ['Créer un jeu mobile', 'Développer un jeu mobile', 'Créer une application de jeux', 'Développement de jeux mobiles', 'Prototype de jeu', 'Moteur de jeu', 'Créer un jeu mobile avec Unity', 'Créer un jeu mobile avec l’IA', 'Jeu concours sur application', 'Triche et classement'],
    intro: [
      `**Créer un jeu mobile, c’est d’abord fabriquer une petite action que l’on a envie de refaire, puis construire autour d’elle des règles, des niveaux, un habillage et, si le jeu en a besoin, un serveur.** L’ordre compte. Si l’action n’amuse pas avec des carrés gris, elle n’amusera pas avec de beaux dessins. Si elle amuse en gris, tout le reste devient un travail que l’on peut décrire, chiffrer et vérifier.`,
      `Cette page s’adresse à deux lecteurs. Le premier a une idée de jeu, en Algérie ou depuis l’étranger, et se demande s’il peut le faire seul, avec un outil gratuit, avec l’IA, ou avec une société. Le second dirige une entreprise ou une marque et veut un jeu utile : un quiz, un concours, un jeu de fidélité, un jeu pour former ses équipes. Vous avez peut-être cherché « créer un jeu mobile », « développer un jeu mobile », « créer une application de jeux » ou « jeu concours application ». La fabrication est la même, l’ampleur change.`,
      `**Ce que cette page ne fait pas.** Elle ne donne ni prix, ni délai, ni promesse de revenus, et elle ne traite pas des règles juridiques. Les jeux d’argent n’en font pas partie. Les joueurs, les niveaux, les scores et les essais décrits plus bas sont des exemples construits pour expliquer : aucun n’est un résultat obtenu par quelqu’un.`,
    ],
    sections: [
      { heading: 'Dix secondes de jeu : la seule chose à réussir en premier', body: [
        `Prenez votre idée et retirez l’histoire, les personnages, les niveaux et le classement. Que fait le joueur, avec son doigt, toutes les deux ou trois secondes ? Cette action est le cœur du jeu. Il va la répéter des centaines de fois. Tout le reste sert à la rendre plus intéressante.`,
      ], list: [
        `**Écrivez-la en une phrase :** « je touche pour sauter, je lâche pour retomber », « je pose une lettre pour finir un mot », « je réponds avant que la barre se vide ».`,
        `**Trouvez la décision.** Une action sans choix devient vite un geste vide. Sauter tôt ou tard, prendre la pièce ou l’éviter, garder sa carte ou la jouer : il faut que l’on puisse se tromper.`,
        `**Trouvez la réponse du jeu.** À chaque geste, quelque chose bouge, sonne ou change, tout de suite.`,
        `**Trouvez l’échec.** Quand le joueur perd, comprend-il pourquoi, et peut-il recommencer d’une seule touche ?`,
        `**Trouvez le moment de jeu.** Dans un bus, debout, d’une seule main, son coupé : c’est là que beaucoup de parties se jouent.`,
      ], after: [
        `Si la phrase demande trois lignes, l’idée contient sans doute deux jeux. Choisissez-en un. L’autre attendra dans un carnet, et ce n’est pas une perte : la plupart des jeux abandonnés l’ont été parce qu’ils en contenaient trop, pas parce qu’ils étaient trop petits.`,
      ] },
      { heading: 'De quoi un jeu mobile est fait : cinq couches, pas une', body: [
        `Vu de l’extérieur, un jeu est une image qui bouge. Vu de l’intérieur, ce sont cinq couches qui ne se construisent ni au même moment, ni par les mêmes personnes.`,
      ], list: [
        `**L’action :** le geste, la vitesse, les chocs, la réponse à l’écran. C’est la plus petite partie du code et la plus longue à régler.`,
        `**Les règles :** ce qui fait gagner, perdre, marquer, monter de niveau.`,
        `**Le contenu :** les niveaux, les questions, les cartes, les textes. On doit pouvoir en ajouter sans toucher au code.`,
        `**L’habillage :** les dessins, les animations, les sons, la musique, les langues.`,
        `**Le serveur, quand il en faut un :** les comptes, la sauvegarde, les scores, les adversaires, les mesures, et un écran pour l’équipe qui fait vivre le jeu.`,
      ], after: [
        `**Un jeu solo et sans classement peut se passer de serveur.** Un quiz avec un gagnant ne le peut pas. Cette seule différence change la taille du projet plus que la beauté des dessins.`,
        `**Qui peut créer un jeu mobile en Algérie ?** Une personne seule qui apprend un moteur ; une petite équipe avec un développeur et un dessinateur ; ou une société de développement, quand il faut une application, un serveur et quelqu’un qui répond après la sortie. Symloop, société de logiciel à Alger et à Sétif, construit des applications iOS et Android, des plateformes web et les serveurs derrière elles. Les façons de faire sont comparées plus bas.`,
      ] },
      { heading: 'Le premier prototype : des carrés gris, et rien d’autre', body: [
        `Un prototype n’est pas un petit jeu fini. C’est une question posée à des joueurs : est-ce que cette action donne envie de recommencer ? Pour y répondre, il faut un écran, une action, un échec et un bouton pour rejouer. Pas de logo, pas de menu, pas de musique.`,
        `**Le dessin montre la même scène deux fois : le prototype en haut, le jeu habillé en bas. Regardez les sauts : ils sont identiques.**`,
      ], visual: 'habillage', after: [
        `Pourquoi en gris ? Parce qu’un beau dessin trompe tout le monde, à commencer par vous. On pardonne un saut mou à un joli personnage. À un carré, on ne pardonne rien. Voici comment se construit ce prototype.`,
      ], ordered: [
        `**Une seule scène,** avec les vraies distances et la vraie vitesse.`,
        `**Des réglages visibles :** la hauteur du saut, la vitesse, la taille de l’obstacle se changent sur l’écran, sans reconstruire le jeu.`,
        `**Sur un téléphone, dès le premier jour.** Une souris et un pouce ne racontent pas la même chose.`,
        `**Des versions numérotées,** gardées toutes. On revient souvent à l’avant-dernière.`,
        `**Du code que l’on accepte de jeter.** Le prototype sert à décider. Si le jeu continue, la base se réécrit proprement, avec ce que l’on a appris.`,
      ] },
      { heading: 'Regarder jouer : la décision se prend sur ce que les gens font', body: [
        `Demander « tu aimes ? » à un ami ne sert à rien : il dira oui. Donnez-lui le téléphone, taisez-vous, et regardez ses mains.`,
      ], preOrdered: [
        `**Choisissez des personnes qui ne vous doivent rien,** et qui ressemblent à vos futurs joueurs.`,
        `**N’expliquez rien.** Si vous devez dire « touche ici », notez-le : c’est un défaut du jeu, pas du joueur.`,
        `**Notez trois moments :** la première hésitation, le premier sourire ou le premier soupir, et l’instant où la personne repose le téléphone.`,
        `**Comptez une seule chose :** combien relancent une partie sans qu’on le leur demande.`,
        `**Écrivez votre seuil avant l’essai,** pas après. Dans l’exemple du dessin, il est de 5 sur 8.`,
        `**Changez une chose à la fois,** puis recommencez avec des personnes nouvelles.`,
      ], after: [
        `Dans l’exemple construit, la version 1 est relancée par 2 personnes sur 8. Le saut est trop lent ; on le rend plus vif : 3 sur 8. On rapproche les terrasses : 6 sur 8. Le seuil est passé, les dessins peuvent commencer. Si trois versions de suite étaient restées sous le seuil, la bonne décision aurait été de changer d’action, ou d’arrêter. **Arrêter un prototype est un bon résultat :** il a coûté des carrés gris.`,
      ] },
      { heading: 'Le doigt et l’écran : quand le jeu paraît injuste', body: [
        `Un joueur dit rarement « la réponse est lente ». Il dit « j’avais appuyé ! », et il ferme le jeu. Entre le doigt et le mouvement, il se passe toujours un petit temps : l’écran lit le toucher, le jeu calcule, l’image s’affiche. Tout l’art est de le garder si court que personne ne le voie.`,
        `**Faites varier ce délai. Le joueur touche toujours au même endroit, au bon moment. Essayez 160, puis 180 millisecondes.**`,
      ], visual: 'saut', after: [
        `Dans l’exemple, le personnage court à 300 pixels par seconde. À 160 millisecondes de délai, il a couru 48 pixels de trop et passe avec 1 pixel de marge. À 180, il lui manque 9 pixels, et le joueur a pourtant bien joué. **Sur un petit téléphone, ce délai s’allonge tout seul** si le jeu demande trop. Voici ce qui se construit pour l’éviter.`,
      ], ordered: [
        `**Un temps par image, tenu.** À 60 images par seconde, une image dure un peu moins de 17 millisecondes ; à 30, un peu plus de 33. Tout ce que le jeu calcule doit tenir dedans, sur le téléphone le plus modeste que vous visez.`,
        `**Un mouvement qui ne dépend pas des images :** si le téléphone ralentit, le personnage ne doit pas ralentir ni sauter moins haut.`,
        `**Une réponse immédiate :** l’animation et le son partent au toucher, pas à la fin du calcul.`,
        `**Un peu d’indulgence, réglée exprès :** accepter un saut demandé juste avant de toucher le sol. Le joueur appelle cela « un jeu qui répond bien ».`,
        `**Des essais sur de vrais petits téléphones,** jusqu’à ce qu’ils chauffent : c’est après plusieurs parties que la vitesse baisse, pas à la première.`,
        `**Deux qualités d’image,** choisies par le jeu selon l’appareil, avec les mêmes règles et les mêmes vitesses.`,
      ] },
      { heading: 'Moteur de jeu, application ou page web : le type de jeu décide', body: [
        `« Faut-il créer un jeu mobile avec Unity ? » La question arrive souvent trop tôt. Un moteur comme Unity ou Godot apporte le mouvement, les chocs, les animations, le son, et produit une version pour chaque store. C’est précieux pour un jeu d’action. Pour un quiz, c’est une charge en plus.`,
        `**Choisissez un type de jeu : le dessin allume les pièces dont il a besoin.**`,
      ], visual: 'moteur', after: [
        `Trois familles d’outils, en termes simples :`,
      ], ordered: [
        `**Un moteur de jeu,** pour tout ce qui bouge sans arrêt : course, saut, tir, réflexe, 3D. Le même projet donne une version iOS et une version Android. À vérifier : la licence de l’outil, le poids de base du jeu, et la présence de personnes qui le connaissent autour de vous.`,
        `**Une application iOS et Android ordinaire,** pour les cartes, les jeux de plateau, les mots, les quiz : des écrans, des boutons, des textes, quelques animations. Les langues, l’accessibilité, les comptes et les notifications y sont plus simples.`,
        `**Une page web,** pour un jeu court ouvert depuis un lien, une affiche ou un code QR. Rien à installer. En échange, le jeu quitte vite l’esprit, et l’accès au téléphone est plus limité.`,
        `**Un mélange est possible :** une application de marque ordinaire, avec un petit jeu dans l’un de ses écrans.`,
      ] },
      { heading: 'L’IA et les outils sans code : ce qu’ils font bien, où ils s’arrêtent', body: [
        `Créer un jeu mobile avec l’IA est devenu une vraie piste. Décrivez un petit jeu à un assistant, et vous aurez quelque chose qui bouge. Les outils à blocs, sans code, donnent un résultat proche. C’est excellent pour la première question, celle des dix secondes. C’est insuffisant pour les suivantes.`,
      ], list: [
        `**Elle aide vraiment :** à écrire un prototype, à proposer dix variantes d’une règle, à produire des images de brouillon, à rédiger des questions qu’une personne relit, à imaginer des niveaux qu’une personne essaie, à expliquer une erreur.`,
        `**Elle ne sent pas le plaisir.** Elle ne sait pas que votre saut est mou. Un joueur le sait tout de suite.`,
        `**Elle perd le fil** quand le projet grossit : une correction ici casse un écran là-bas, si personne ne tient l’ensemble et ne teste.`,
        `**Elle dessine de belles images isolées,** plus difficilement cinquante images d’un même personnage, dans le même style, prêtes à être animées.`,
        `**Les droits se vérifient :** lisez les conditions de l’outil sur les images et les sons produits avant de les publier.`,
        `**Elle ne règle pas l’après :** la triche, la sauvegarde, les petits téléphones, les mises à jour, la réponse aux joueurs.`,
        `**L’outil sans code a un mur.** Demandez avant de commencer si l’on peut exporter le projet, publier avec son propre compte de store, et ce qui se passe si l’on arrête l’abonnement.`,
      ], after: [
        `Le bon usage : l’IA ou l’outil gratuit pour essayer plusieurs idées, puis une vraie base pour celle qui reste. Le chemin d’un prototype fait avec l’IA vers une application en service est raconté dans [créer une application avec l’IA](${L.ia}).`,
      ] },
      { heading: 'Les niveaux : des données que l’on règle, pas du code que l’on refait', body: [
        `Les premiers niveaux apprennent, les suivants surprennent. Entre les deux, une marche trop haute suffit à vider un jeu. Et personne ne la voit en jouant soi-même : celui qui a créé le niveau est son meilleur joueur.`,
        `**Choisissez une façon de régler dix niveaux, et regardez où s’arrêtent cent joueurs construits pour l’exemple.**`,
      ], visual: 'niveaux', after: [
        `Avec un mur au niveau 4, 82 joueurs y arrivent et 31 en sortent : 51 sont perdus d’un coup. Avec dix niveaux qui se ressemblent, personne ne bute, mais il n’en reste que 17 à la fin, contre 18 avec le mur : l’ennui vide un jeu aussi sûrement que la difficulté. En montant puis en soufflant, il en reste 60. Voici comment cette partie est construite.`,
      ], ordered: [
        `**Un niveau est un fichier :** la vitesse, les obstacles, le temps, le but. Le jeu le lit ; il ne le contient pas.`,
        `**Un petit éditeur** permet au concepteur de déplacer un obstacle et d’essayer tout de suite, sans appeler un développeur.`,
        `**Les niveaux peuvent venir du serveur :** on adoucit le niveau 4 sans publier une nouvelle version. Le téléphone en garde une copie pour jouer sans réseau.`,
        `**Chaque niveau a une version.** Si le niveau 4 change, les scores d’avant ne se comparent pas à ceux d’après.`,
        `**Une seule nouveauté par niveau :** d’abord dans un endroit sans danger, puis avec un risque, puis mélangée au reste.`,
        `**Pour un quiz, c’est pareil :** les questions portent un thème, une difficulté, une langue, et celle que tout le monde rate se retire. Elle est souvent mal posée.`,
      ] },
      { heading: 'Le poids du jeu et le réseau faible : être téléchargé, puis jouable partout', body: [
        `Un jeu que l’on hésite à télécharger en données mobiles a perdu avant la première partie. Et un jeu qui demande le réseau à chaque écran s’arrête dans un tunnel, un village ou un ascenseur.`,
      ], list: [
        `**Un budget de poids, écrit au début,** et vérifié à chaque version. Sans budget, un jeu grossit d’une image à la fois.`,
        `**Des images à la bonne taille,** compressées dans un format que les téléphones lisent directement ; des sons courts ; pas de vidéo d’ouverture.`,
        `**Le début d’abord :** les premiers niveaux dans le téléchargement, les autres ensuite, quand le joueur a déjà envie de continuer. Les deux stores prévoient ce découpage.`,
        `**Un téléchargement qui reprend** là où il s’est arrêté, et qui demande avant d’utiliser les données mobiles.`,
        `**Jouer sans réseau, par défaut,** pour tout ce qui se joue seul : les niveaux, la progression, les réglages restent sur le téléphone.`,
        `**Une file d’envoi :** les parties finies attendent le réseau, partent une fois, et l’écran dit clairement « envoyé » ou « en attente ».`,
      ], after: [
        `Comment garder des données sur le téléphone et les envoyer sans doublon est expliqué dans [application hors ligne et synchronisation](${L.horsligne}).`,
      ] },
      { heading: 'Changer de téléphone sans tout perdre : comptes et progression', body: [
        `Un joueur arrive au niveau 40, puis son téléphone tombe dans l’eau. Il réinstalle le jeu : niveau 1. Il ne reviendra pas. La sauvegarde n’est pas un détail à ajouter plus tard, parce qu’elle décide de la forme des données dès le début.`,
      ], preOrdered: [
        `**Laissez jouer d’abord.** Aucun compte avant la première partie : un profil invité se crée tout seul.`,
        `**Proposez le compte au bon moment,** quand il y a quelque chose à perdre : « Gardez vos 12 niveaux sur votre prochain téléphone ».`,
        `**Offrez une façon simple de se retrouver :** l’identifiant du téléphone, un numéro, une adresse, ou un code de reprise à noter.`,
        `**Décidez que faire de deux progressions.** Un ancien et un nouveau téléphone n’ont pas la même : le jeu montre les deux et demande, au lieu d’en effacer une en silence.`,
        `**Gardez les achats à part,** liés au compte du store, avec un bouton pour les restaurer.`,
        `**Prévoyez la suppression :** un joueur doit pouvoir effacer son compte et ses données depuis le jeu.`,
      ], after: [
        `Enregistrez à la fin de chaque niveau, et quand le jeu passe en arrière-plan. Un appel téléphonique ne doit pas coûter une partie.`,
      ] },
      { heading: 'Scores, classements et triche : le téléphone propose, le serveur décide', body: [
        `Dès qu’il y a un classement, quelqu’un essaiera de le tromper. Dès qu’il y a un lot, plusieurs. Le téléphone est entre les mains du joueur : tout ce qu’il envoie peut être fabriqué. Un score reçu n’est donc qu’une déclaration.`,
        `**Allumez les contrôles un par un, et regardez le podium changer.**`,
      ], visual: 'triche', after: [
        `Dans l’exemple construit, sans contrôle, un faux score de 999 999 est premier, et Joueur 1, qui a gagné 1 240 points en jouant, est dernier. Si le serveur rejoue les coups du tricheur, il trouve 310 points : le score annoncé est refusé. La même partie de 980 points envoyée trois fois ne compte plus 2 940. Avec les trois contrôles, Joueur 1 retrouve sa place. Voici ce qui se construit.`,
      ], ordered: [
        `**Le serveur ouvre la partie :** il donne un numéro à usage unique et le tirage du niveau. Une partie sans numéro, ou un numéro déjà utilisé, ne compte pas.`,
        `**Le téléphone envoie les coups,** pas seulement le total : quand, où, quoi.`,
        `**Le serveur rejoue** avec les mêmes règles et calcule lui-même le score. C’est simple pour des cartes, des mots ou un quiz. Pour un jeu d’action rapide, on vérifie plutôt des limites : durée, vitesse, nombre maximal de pièces du niveau.`,
        `**Pour un quiz, la bonne réponse ne part jamais** vers le téléphone avant celle du joueur.`,
        `**Le rythme se regarde :** un doigt humain hésite, un robot non. Le doute se met à part et une personne tranche ; on n’accuse pas un bon joueur automatiquement.`,
        `**Des classements plus justes :** entre amis, par ville, par période. Être 12e parmi ses amis donne envie de rejouer ; 48 000e, non.`,
        `**Un journal** garde ce qui a été refusé et pourquoi, pour répondre à celui qui réclame.`,
      ] },
      { heading: 'Jouer à plusieurs : chacun son tour, ou en direct', body: [
        `« Et si on pouvait jouer contre ses amis ? » La phrase est courte, mais elle cache deux projets très différents.`,
      ], list: [
        `**Chacun son tour :** cartes, mots, plateau, duel de quiz. Le joueur joue son coup, le serveur le vérifie et le garde, l’adversaire reçoit une notification. Un réseau lent ne gêne presque pas. C’est une application avec un serveur.`,
        `**En direct :** deux personnes bougent en même temps. Chaque geste voyage, et chaque téléphone doit montrer la même scène. Le serveur tient la vraie partie, le téléphone devine la suite, puis corrige.`,
        `**Ce que le direct ajoute :** trouver un adversaire du même niveau, attendre, reprendre après une coupure, décider qui perd quand quelqu’un part, des serveurs proches des joueurs, et une surveillance pendant les heures de jeu.`,
        `**Il faut du monde.** Un jeu en direct a besoin de joueurs présents à la même heure. Le premier jour, il n’y en a pas : prévoyez un adversaire joué par le téléphone, annoncé comme tel.`,
      ], after: [
        `**Une étape intermédiaire marche souvent très bien :** jouer contre la partie enregistrée d’un ami. On voit son personnage courir à côté du sien, et personne n’a besoin d’être connecté. Si le direct est le cœur de votre idée, prototypez-le en premier, sur deux téléphones et deux réseaux mobiles, pas sur le même wifi.`,
      ] },
      { heading: 'Dessin, son, arabe, français, darija : l’habillage qui fait la différence ici', body: [
        `Une fois le jeu amusant en gris, l’habillage lui donne une place dans la mémoire. C’est aussi l’occasion de faire un jeu d’ici : des lieux, des mots et un humour que vos joueurs reconnaissent.`,
      ], list: [
        `**Une page de style avant cinquante dessins :** un personnage, un décor, un bouton, les couleurs. Tout le reste la suit, quel que soit le dessinateur.`,
        `**Un personnage lisible en petit :** réduit à la taille d’un ongle, on doit encore le reconnaître.`,
        `**Le son compte, et le jeu doit marcher sans lui.** Un son par action importante, une musique que l’on peut couper seule.`,
        `**En arabe, les menus et les textes passent de droite à gauche ;** le sens du jeu, lui, se décide. Une course peut rester de gauche à droite. Une barre de progression, une pile de cartes ou une liste, non.`,
        `**Les mots se relient.** Une police de titre doit savoir écrire l’arabe correctement, et un texte arabe ne se découpe pas lettre par lettre dans une animation.`,
        `**La darija se choisit,** elle ne se traduit pas : en lettres arabes ou latines, avec quels mots, pour quel âge. Faites-la écrire par quelqu’un qui la parle, et relire dans une autre ville.`,
        `**Tous les textes vivent dans un fichier,** jamais dans une image. Ajouter une langue ne doit pas demander de redessiner un bouton.`,
        `**Les droits se gardent par écrit :** qui a fait ce dessin, cette musique, cette police, et ce que vous avez le droit d’en faire.`,
      ], after: [
        `Les pièges techniques des deux sens d’écriture sont détaillés dans [application en arabe et en français](${L.arabe}).`,
      ] },
      { heading: 'Mesurer : où les joueurs s’arrêtent, niveau par niveau', body: [
        `Quand huit personnes jouent devant vous, vous voyez tout. Quand des inconnus jouent chez eux, vous ne voyez plus rien, sauf ce que le jeu note. Quelques mesures suffisent, à condition de les prévoir avant la sortie.`,
      ], list: [
        `**L’entrée :** combien ouvrent le jeu et finissent la première partie. Si c’est là que l’on part, inutile d’ajouter des niveaux.`,
        `**Chaque niveau :** combien le commencent, combien le finissent, en combien d’essais, et combien ferment le jeu juste après.`,
        `**Le retour :** qui revient un autre jour. C’est la mesure la plus honnête d’un jeu.`,
        `**La technique :** les fermetures brutales, les images par seconde, le temps d’ouverture, par modèle de téléphone.`,
        `**La version :** tout est noté avec le numéro de version et celui du niveau. Sinon, on compare deux jeux différents.`,
      ], after: [
        `**Une mesure dit où, jamais pourquoi.** Le niveau 4 perd beaucoup de joueurs ? Regardez cinq personnes le jouer. L’obstacle est peut-être injuste ; il est peut-être simplement caché sous le pouce. Et ne mesurez que ce que vous regarderez : les données inutiles sont une charge, pas une richesse.`,
      ] },
      { heading: 'Comment un jeu gagne de l’argent, sans promesse', body: [
        `Commençons par ce que l’on dit rarement : la plupart des jeux rapportent peu. C’est la raison pour laquelle cette page met l’essai avant la dépense. On n’investit pas dans un jeu parce qu’il a une boutique ; on y ajoute une boutique parce que des gens y rejouent.`,
      ], list: [
        `**Les achats dans le jeu** passent par les stores : une tenue, des niveaux en plus, la suppression des publicités. Le serveur vérifie le reçu avant de livrer. Un joueur qui a payé doit retrouver son achat partout.`,
        `**La publicité récompensée :** le joueur choisit de regarder une annonce pour une vie ou un indice. Elle se place là où elle rend service, jamais au milieu d’un geste.`,
        `**Le jeu payé par une marque :** une entreprise finance le jeu parce qu’il parle d’elle, forme ses équipes ou ramène ses clients. Les revenus ne dépendent plus du nombre de joueurs, mais d’un contrat.`,
        `**Le jeu vendu ou inclus** dans autre chose : un abonnement, un cours, une application plus large.`,
      ], after: [
        `**À vérifier avant de choisir :** ce que les comptes de store permettent pour votre pays et pour ceux de vos joueurs, et si vos joueurs ont un moyen de payer en ligne. Ces conditions changent ; lisez-les le jour où vous décidez. Les modèles sont comparés dans [monétiser une application mobile](${L.monetiser}).`,
      ] },
      { heading: 'Un jeu pour une entreprise : quiz, concours, fidélité, formation', body: [
        `Un jeu d’entreprise a un avantage : on sait pour qui il est fait et à quoi il sert. Il a un piège : vouloir placer le catalogue entier dans le jeu. Un client joue pour jouer ; votre marque est le décor, pas le professeur.`,
      ], list: [
        `**Le quiz :** des questions courtes, une minuterie, un résultat à partager. Les questions se gèrent depuis un écran web, par votre équipe, sans développeur.`,
        `**Le concours :** une participation par personne, une date de début et une de fin gérées par le serveur, des tentatives comptées, une liste des participations que l’on peut relire.`,
        `**La fidélité :** un code sur le ticket ou dans la boîte ouvre une partie ; le gain devient un bon, utilisable une seule fois, validé en caisse.`,
        `**La formation :** des cas du métier sous forme de choix, des erreurs que l’on peut refaire, et pour le responsable, les questions que l’équipe rate, plutôt que la liste de ceux qui ratent.`,
        `**Une page web ou un écran de votre application** suffit souvent : on y joue depuis un code QR, dans le magasin, sans rien installer.`,
      ], after: [
        `**Pour un tirage avec un lot, la technique et le règlement sont deux métiers.** Le logiciel peut enregistrer chaque participation, garder la liste fermée à l’heure dite, tirer au hasard sous les yeux d’un témoin et conserver la trace. Ce que dit le règlement, qui peut participer et ce qu’il faut déclarer se décident avec votre propre conseil, avant le développement.`,
      ] },
      { heading: 'Quand les joueurs sont des enfants : collecter le moins possible', body: [
        `Un jeu coloré attire des enfants, même s’il n’a pas été pensé pour eux. Cette section parle de construction seulement ; les règles applicables se vérifient auprès d’un professionnel et dans les conditions de chaque store.`,
      ], list: [
        `**La donnée la plus sûre est celle que l’on ne demande pas :** ni nom, ni photo, ni position, ni contacts. Un surnom choisi dans une liste suffit.`,
        `**Pas de discussion libre** entre inconnus. Des messages tout prêts font l’affaire : « bien joué », « une autre ? ».`,
        `**La progression reste sur le téléphone** quand c’est possible.`,
        `**Ce qui concerne l’adulte passe par l’adulte :** un achat, un lien vers l’extérieur, la création d’un compte.`,
        `**Les outils ajoutés comptent aussi :** publicité et mesure collectent parfois plus que le jeu. On en fait la liste, et on retire ceux dont on n’a pas besoin.`,
        `**Une fin naturelle :** un jeu pour enfants peut dire « à demain » au lieu de retenir.`,
      ] },
      { heading: 'Groupes de test, sortie, mises à jour : la vie du jeu commence au lancement', body: [
        `La sortie n’est pas une journée, c’est un entonnoir : quelques proches, un groupe plus large, puis tout le monde. Les deux stores ont des outils pour cela : TestFlight chez Apple, des groupes de test chez Google Play. Google peut aussi demander un essai avec un groupe à certains comptes récents avant la publication ; la règle se lit dans la console, le jour venu.`,
      ], preOrdered: [
        `**Les comptes d’abord,** au nom du propriétaire du jeu, pas du développeur.`,
        `**Un premier groupe,** avec de vrais petits téléphones et de vrais réseaux mobiles. On cherche les fermetures brutales et les incompréhensions.`,
        `**Un second groupe, d’inconnus.** On regarde les niveaux où l’on s’arrête.`,
        `**La fiche du store :** une icône lisible en petit, des images du vrai jeu, une phrase sur l’action, en arabe et en français.`,
        `**Une ouverture progressive,** quand le store la permet, avec la possibilité de suspendre.`,
        `**Des réponses aux avis,** surtout aux mauvais : ils disent souvent quel téléphone, quel niveau, quel mot.`,
        `**Un rythme de mises à jour que vous pouvez tenir :** des niveaux par le serveur, des corrections par le store. Les téléphones et les règles des stores changent ; un jeu que personne n’entretient finit par ne plus s’ouvrir.`,
      ], after: [
        `Un serveur de jeu se surveille aussi : si une annonce amène beaucoup de monde d’un coup, la partie doit rester jouable, même quand le classement prend du retard. La publication elle-même a sa page : [comment publier une application](${L.publier}).`,
      ] },
      { heading: 'Reprendre un jeu commencé et jamais fini', body: [
        `Le cas est courant : un développeur est parti, un étudiant a terminé ses études, un associé a changé d’avis, et il reste un jeu « presque fini ». Presque fini veut dire que les parties visibles existent. Avant de dépenser, faites l’inventaire.`,
      ], list: [
        `**Le projet s’ouvre-t-il ?** Le code complet, la version du moteur, et une version qui se construit sur une autre machine que celle du premier développeur.`,
        `**Les fichiers d’origine existent-ils ?** Les dessins en calques, les sons, les polices, et le droit de les utiliser.`,
        `**Qui possède les comptes ?** Le store, le serveur, le nom, et la clé qui signe les mises à jour. Sans elle, publier une mise à jour du même jeu peut devenir compliqué.`,
        `**Est-ce amusant ?** Faites l’essai des huit personnes sur ce qui existe. Un jeu inachevé et pas amusant ne se termine pas, il se repense.`,
        `**Que garde-t-on ?** Souvent les dessins, les niveaux et les règles. Parfois le code. Il arrive que refaire la base soit plus sûr que la réparer.`,
      ], after: [
        `La méthode pour récupérer un projet est décrite dans [mon application est bloquée chez un développeur disparu](${L.reprise}).`,
      ] },
      { heading: 'Par où commencer : six portes, et le droit de s’arrêter à chacune', body: [
        `Un projet de jeu se conduit comme une suite de portes. On ne passe à la suivante que si la précédente est ouverte, et chaque arrêt coûte moins que le suivant.`,
      ], preOrdered: [
        `**La phrase :** l’action, la décision, l’échec. Si elle n’est pas claire pour un ami, elle ne le sera pas pour un développeur.`,
        `**Le prototype gris :** seul, avec un outil gratuit, avec l’IA ou avec une équipe. Un écran, un geste.`,
        `**L’essai :** huit personnes, un seuil écrit d’avance. On continue, on change, ou on arrête.`,
        `**La petite version complète :** quelques niveaux, un vrai habillage, la sauvegarde, une langue ou deux. Elle dit ce que coûtera le reste, parce qu’elle contient un exemplaire de chaque chose.`,
        `**Le groupe de test :** des inconnus, des mesures, des corrections de niveaux.`,
        `**La sortie, puis le reste :** le classement, le duel, les achats. Ces pièces s’ajoutent à un jeu que l’on rejoue ; elles n’en sauvent pas un autre.`,
      ], after: [
        `**Pour une entreprise, l’ordre est le même, en plus court :** un quiz ou un jeu de fidélité se teste d’abord dans un magasin, avec dix questions et un code QR, avant de s’étendre à tous les autres.`,
      ] },
      { heading: 'Les meilleures façons de créer un jeu mobile, et comment choisir une société', body: [
        `Quelle est la meilleure façon de créer un jeu mobile, et quelle est la meilleure entreprise pour le développer en Algérie ? Nous ne classons personne. La réponse dépend de votre jeu, de votre temps et de ce qui doit se passer après la sortie. Voici quatre chemins, avec ce qu’ils demandent.`,
      ], list: [
        `**Seul, avec un moteur :** le meilleur chemin pour apprendre et pour un jeu solo. Il demande de la patience et un petit projet. Il s’arrête quand il faut dessiner, coder, tester et répondre aux joueurs en même temps.`,
        `**Avec un outil sans code :** le meilleur chemin pour essayer une idée ou faire un petit jeu simple. Vérifiez l’export, le compte de store et le mur.`,
        `**Avec l’IA :** le meilleur chemin pour obtenir vite plusieurs prototypes. Il faut quelqu’un qui sait lire et corriger le résultat dès que le jeu reçoit des comptes, des scores ou des achats.`,
        `**Avec une société de développement :** le bon chemin quand le jeu porte le nom de votre entreprise, qu’il a un serveur, des participants, des lots ou des données, et que quelqu’un doit en répondre.`,
        `**Pour comparer des sociétés,** partez de pages qui donnent leurs critères et leurs sources : [entreprises de développement d’applications mobiles en Algérie](${L.listMobile}), [top des entreprises de développement d’application, avec des applications livrées vérifiables](${L.topApp}), [applications algériennes par usage](${L.listApps}) et [développement de logiciel sur mesure en Algérie](${L.listSur}).`,
      ], after: [
        `Aucune de ces pages n’est une liste de créateurs de jeux : elles situent les sociétés qui construisent des applications. Avant de signer avec qui que ce soit, sept demandes.`,
      ], ordered: [
        `**Une scène jouable avant le grand contrat,** sur votre téléphone, en formes grises.`,
        `**Un essai sur un petit téléphone,** pas seulement sur celui de la démonstration.`,
        `**Montrez-moi où vivent les niveaux :** puis-je en changer un sans vous ?`,
        `**J’envoie un faux score :** que fait votre serveur ?`,
        `**Je coupe le réseau, puis je change de téléphone :** que me reste-t-il ?`,
        `**Affichez le jeu en arabe,** avec une vraie phrase, pas un seul mot.`,
        `**À qui appartiennent le code, les dessins, les sons et les comptes de store,** et comment est-ce écrit ?`,
      ] },
      { heading: 'Symloop : l’application, le serveur et l’équipe derrière votre jeu', body: [
        `Symloop est une société de logiciel installée à Alger et à Sétif. Elle a livré plus de 100 projets et construit des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA.`,
        `Un jeu avec des comptes, un classement, des questions à gérer, des bons à valider ou des participations à garder est d’abord une application et un serveur qui tiennent. C’est notre métier. Voici ce que vous recevez en travaillant avec Symloop.`,
      ], list: [
        `**Un périmètre écrit avant de commencer.** L’action, les écrans, les niveaux, ce que fait le serveur, et ce qui n’est pas compris. Vous savez ce que vous achetez.`,
        `**Une démonstration toutes les deux semaines.** Vous jouez à ce qui a été construit, sur votre téléphone. Vous corrigez la direction tôt.`,
        `**Le code et les comptes à votre nom.** Le code, l’hébergement et les comptes des stores sont ouverts à votre nom. Le jeu vous appartient, et vous restez libre de changer de prestataire.`,
        `**Le mobile, le web et l’IA dans la même équipe.** L’application, la page web du concours, l’écran de gestion des questions et le serveur des scores se construisent ensemble. Si votre jeu utilise un modèle de langage, Symloop peut le déployer en privé, sur vos serveurs ou en Europe.`,
        `**Une note que vous pouvez vérifier.** Le profil de Symloop sur l’annuaire Clutch affiche la note de 5,0.`,
      ], after: [
        `Les scènes, les joueurs et les scores de cette page sont des exemples construits ; aucun n’est le jeu d’un client. Votre projet s’écrit à part : le type de jeu, l’outil, les dessins et qui les fait, le serveur, les tests et la mise en ligne.`,
        `Symloop est le bon choix pour un quiz, un concours, un jeu de fidélité ou de formation au nom de votre entreprise, pour un jeu de cartes, de mots ou de plateau avec des comptes et un classement, et pour la plateforme derrière un jeu. Pour un jeu d’action riche en dessins, demandez à toute équipe, la nôtre comprise, une scène jouable avant d’engager la suite.`,
        `Pour le détail : [applications mobiles](${L.mobile}), [logiciels sur mesure et plateformes web](${L.soft}), [intelligence artificielle](${L.ai}) et [ce que vous recevez en travaillant avec Symloop](${L.avec}).`,
        `Pour en parler, trois lignes suffisent : ce que fait le doigt du joueur, qui joue et où, et ce qui doit rester après la partie (un score, un bon, une progression). [Écrire à Symloop](${L.contact}).`,
      ] },
      { heading: 'Questions fréquentes', body: [], faq: [
        { q: 'Comment créer un jeu mobile quand on débute ?', a: `Écrivez l’action en une phrase, puis faites un prototype en formes grises : un écran, un geste, un échec, un bouton pour rejouer. Faites-le essayer à huit personnes sans rien expliquer et comptez celles qui relancent une partie d’elles-mêmes. Les dessins, les niveaux et les comptes viennent après.` },
        { q: 'Faut-il utiliser Unity pour créer un jeu mobile ?', a: `Pour un jeu d’action, un moteur comme Unity ou Godot fait gagner beaucoup de travail et produit une version iOS et une version Android. Pour un quiz, des cartes, des mots ou un jeu de plateau, une application ordinaire suffit souvent. Pour un concours ouvert depuis un code QR, une page web est préférable.` },
        { q: 'Peut-on créer un jeu mobile avec l’IA ?', a: `Oui, pour un prototype et pour essayer plusieurs idées. L’IA aide à écrire du code, des questions et des brouillons d’images. Elle ne sent pas si le jeu amuse, et elle ne règle ni la triche, ni la sauvegarde, ni les petits téléphones, ni les mises à jour. Il faut une personne pour tenir le projet quand il grandit.` },
        { q: 'Peut-on créer un jeu mobile gratuitement et sans coder ?', a: `Des outils à blocs permettent de faire un jeu simple sans écrire de code, et certains moteurs sont gratuits. Avant de commencer, vérifiez trois choses : pouvez-vous exporter le projet, publier avec votre propre compte de store, et garder le jeu si vous quittez l’outil ? Les stores ont aussi leurs propres conditions de compte.` },
        { q: 'Comment savoir si mon idée de jeu est bonne ?', a: `Une idée ne se juge pas, une partie si. Écrivez un seuil avant l’essai. Dans l’exemple de la page, il est de 5 personnes sur 8 qui relancent d’elles-mêmes : la version 1 en obtient 2, la version 2 en obtient 3, la version 3 en obtient 6. Ce sont des nombres inventés ; votre seuil se fixe avec votre jeu.` },
        { q: 'Pourquoi les joueurs abandonnent-ils au bout de quelques niveaux ?', a: `Souvent à cause d’une marche trop haute, ou parce que tout se ressemble. Dans l’exemple construit, un mur au niveau 4 arrête 51 joueurs sur 100 et il en reste 18 à la fin ; des niveaux tous pareils en laissent 17 ; une difficulté qui monte puis souffle en laisse 60. Si les niveaux sont des fichiers, la marche se corrige sans refaire le jeu.` },
        { q: 'Comment empêcher la triche dans un classement ?', a: `En ne croyant pas le téléphone. Le serveur ouvre chaque partie avec un numéro à usage unique, reçoit les coups, les rejoue et calcule le score. Il met à part les rythmes impossibles, et une personne tranche. On ne supprime pas toute la triche, on la rend difficile et visible.` },
        { q: 'Un jeu mobile peut-il fonctionner sans internet ?', a: `Oui, pour tout ce qui se joue seul : les niveaux et la progression restent sur le téléphone, et les scores partent quand le réseau revient. Un classement affiché sans réseau est celui de la dernière connexion, et l’écran doit le dire. Un duel en direct, lui, a besoin du réseau.` },
        { q: 'Un jeu à plusieurs est-il beaucoup plus difficile ?', a: `Chacun son tour, c’est une application avec un serveur : raisonnable. En direct, c’est un autre projet : deux téléphones doivent montrer la même scène, il faut trouver des adversaires, gérer les coupures et surveiller les serveurs. Jouer contre la partie enregistrée d’un ami est souvent un bon début.` },
        { q: 'Un jeu mobile rapporte-t-il de l’argent ?', a: `La plupart rapportent peu, et personne ne peut vous promettre le contraire. Les voies existent : achats dans le jeu par les stores, publicité que le joueur choisit de regarder, jeu financé par une marque. Essayez d’abord si l’on y rejoue, investissez ensuite.` },
        { q: 'Comment créer un jeu concours sur une application pour mon entreprise ?', a: `Une page web ou un écran de votre application, des questions gérées par votre équipe, une participation par personne, des dates et des scores tenus par le serveur, et une liste que l’on peut relire. Le règlement du tirage et ce qu’il faut déclarer se décident avec votre propre conseil avant le développement.` },
        { q: 'Qui peut développer un jeu mobile en Algérie, et combien cela coûte-t-il ?', a: `Une personne seule, une petite équipe de jeu, ou une société de développement quand il faut une application, un serveur et un suivi. Symloop, société de logiciel à Alger et à Sétif qui a livré plus de 100 projets, est à consulter pour un jeu d’entreprise, un quiz, un concours, un jeu de cartes, de mots ou de plateau, et pour le serveur d’un jeu. Cette page ne donne aucun prix. Le périmètre grandit avec les dessins, le nombre de niveaux, le classement, les achats et surtout le direct ; il diminue quand on commence par un prototype et une petite version complète. Le prix s’écrit avant de signer, à côté de la liste de ce qui est compris.` },
      ] },
    ],
    pullQuotes: [
      { after: 3, text: 'À un joli personnage on pardonne un saut mou. À un carré gris, on ne pardonne rien.' },
      { after: 10, text: 'Un score envoyé est une déclaration. Des coups rejoués sont une preuve.' },
    ],
    cta: { eyebrow: 'Votre jeu mobile', title: 'Parlons de ce que fait le doigt du joueur', body: 'Envoyez trois lignes : l’action du jeu, qui joue et où, et ce qui doit rester après la partie. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: '/blog/application-educative-pour-enfants-algerie-2027-apprendre-a-lire-voix-arabe-francais-parents/', kind: '2027', name: 'Application éducative pour enfants : quand le joueur ne lit pas encore' },
      { href: L.jeux, kind: 'Liste', name: 'Jeux vidéo algériens : 52 jeux vérifiés' },
      { href: L.publier, kind: 'Stores', name: 'Publier une application sur Google Play et l’App Store, compte à votre nom' },
      { href: L.ia, kind: 'IA', name: 'Créer une application avec l’IA : du prototype à l’application en service' },
      { href: L.horsligne, kind: 'Sans réseau', name: 'Application hors ligne : base locale, file d’envoi, conflits' },
      { href: L.arabe, kind: 'Langues', name: 'Application en arabe et en français : droite à gauche, polices, darija' },
      { href: L.monetiser, kind: 'Revenus', name: 'Monétiser une application mobile : six modèles' },
      { href: L.reprise, kind: 'Reprise', name: 'Reprendre un projet bloqué chez un développeur disparu' },
    ] },
  },
  en: {
    kind: 'Mobile game · Repeated action and rules, grey-shape prototype, tests with real players, touch response, game engine, app or web page, levels kept as data, download size and offline play, saved progress, scores decided by the server, multiplayer, art, sound, Arabic and Darija, measures, company games, tests and stores · Algeria · 2027',
    title: 'Create a mobile game in Algeria (2027): from prototype to the stores, engine, levels, scores and cheating, and how it is built',
    dek: 'Create a mobile game: ideas are plenty, finished games are not. Many stop because nobody checked that ten seconds of play made people want another go, because level 4 drives players away, because a fake score tops the leaderboard, because progress disappears with the phone, or because the game is too heavy to download on a weak network. This guide follows the real order of the work: the action that is repeated, the prototype in grey shapes, the tests, the response to the finger, the choice between a game engine, an app and a web page, what AI and no-code tools do well, levels, size, saving, scores, multiplayer, art and languages, measures, the ways a game can earn, company games, tests and stores, taking over an unfinished game, and how to choose between doing it alone and having it built.',
    publishedAt: 'December 2026', readTime: '22 min read', author: 'Symloop', about: ['Create a mobile game', 'Develop a mobile game', 'Make a game app', 'Mobile game development', 'Game prototype', 'Game engine', 'Create a mobile game with Unity', 'Create a mobile game with AI', 'Contest game in an app', 'Cheating and leaderboards'],
    intro: [
      `**To create a mobile game is first to make one small action that people want to do again, then to build rules, levels, a look and, if the game needs one, a server around it.** The order matters. If the action is no fun with grey squares, it will be no fun with beautiful art. If it is fun in grey, everything else becomes work that can be described, quoted and checked.`,
      `This page is for two readers. The first has a game idea, in Algeria or abroad, and wonders whether to do it alone, with a free tool, with AI, or with a company. The second runs a business or a brand and wants a useful game: a quiz, a contest, a loyalty game, a game to train staff. You may have searched in French for « créer un jeu mobile », « développer un jeu mobile », « créer une application de jeux » or « jeu concours application ». The making is the same, the scale changes.`,
      `**What this page does not do.** It gives no price, no timetable and no promise of income, and it does not cover legal rules. Games for money are not part of it. The players, levels, scores and tests described below are examples constructed to explain: none is a result obtained by anybody.`,
    ],
    sections: [
      { heading: 'Ten seconds of play: the one thing to get right first', body: [
        `Take your idea and remove the story, the characters, the levels and the leaderboard. What does the player do, with a finger, every two or three seconds? That action is the heart of the game. It will be repeated hundreds of times. Everything else is there to make it more interesting.`,
      ], list: [
        `**Write it in one sentence:** “I touch to jump and let go to drop”, “I place a letter to finish a word”, “I answer before the bar runs out”.`,
        `**Find the decision.** An action with no choice soon becomes an empty gesture. Jump early or late, take the coin or avoid it, keep the card or play it: it must be possible to be wrong.`,
        `**Find the game’s reply.** At every touch, something moves, sounds or changes, at once.`,
        `**Find the failure.** When players lose, do they understand why, and can they start again with a single touch?`,
        `**Find the moment of play.** On a bus, standing, one hand, sound off: that is where many games are played.`,
      ], after: [
        `If the sentence takes three lines, the idea probably contains two games. Pick one. The other waits in a notebook, and nothing is lost: most abandoned games were abandoned because they held too much, not because they were too small.`,
      ] },
      { heading: 'What a mobile game is made of: five layers, not one', body: [
        `From the outside, a game is a picture that moves. From the inside, it is five layers that are not built at the same time, nor by the same people.`,
      ], list: [
        `**The action:** the touch, the speed, the hits, the reply on screen. It is the smallest part of the code and the longest to tune.`,
        `**The rules:** what makes you win, lose, score, move up.`,
        `**The content:** levels, questions, cards, texts. It must be possible to add some without touching the code.`,
        `**The look:** art, animation, sounds, music, languages.`,
        `**The server, when one is needed:** accounts, saved progress, scores, opponents, measures, and a screen for the team that keeps the game alive.`,
      ], after: [
        `**A solo game with no leaderboard can do without a server.** A quiz with a winner cannot. That single difference changes the size of the project more than the beauty of the art.`,
        `**Who can create a mobile game in Algeria?** One person learning an engine; a small team with a developer and an artist; or a development company, when the game needs an app, a server and someone who answers after the release. Symloop, a software company in Algiers and Sétif, builds iOS and Android apps, web platforms and the servers behind them. The ways of doing it are compared further down.`,
      ] },
      { heading: 'The first prototype: grey squares, and nothing else', body: [
        `A prototype is not a small finished game. It is a question put to players: does this action make you want another go? To answer it you need one screen, one action, one failure and a button to play again. No logo, no menu, no music.`,
        `**The drawing shows the same scene twice: the prototype above, the dressed game below. Look at the jumps: they are identical.**`,
      ], visual: 'habillage', after: [
        `Why grey? Because good art fools everybody, starting with you. People forgive a pretty character for a limp jump. They forgive a square nothing. Here is how this prototype is built.`,
      ], ordered: [
        `**One scene,** with the real distances and the real speed.`,
        `**Settings in plain sight:** jump height, speed and obstacle size change on the screen, without rebuilding the game.`,
        `**On a phone, from the first day.** A mouse and a thumb do not tell the same story.`,
        `**Numbered versions,** all kept. You often go back to the one before last.`,
        `**Code you accept to throw away.** The prototype is there to decide. If the game goes on, the base is rewritten properly, with what you have learned.`,
      ] },
      { heading: 'Watching people play: decide on what they do', body: [
        `Asking a friend “do you like it?” is useless: the answer is yes. Hand over the phone, say nothing, and watch the hands.`,
      ], preOrdered: [
        `**Choose people who owe you nothing,** and who look like your future players.`,
        `**Explain nothing.** If you have to say “touch here”, write it down: it is a fault in the game, not in the player.`,
        `**Note three moments:** the first hesitation, the first smile or sigh, and the instant the phone is put down.`,
        `**Count one thing:** how many start another game without being asked.`,
        `**Write your threshold before the test,** not after. In the drawing’s example it is 5 out of 8.`,
        `**Change one thing at a time,** then start again with new people.`,
      ], after: [
        `In the constructed example, 2 people out of 8 play version 1 again. The jump is too slow; it is made snappier: 3 out of 8. The rooftops are brought closer: 6 out of 8. The threshold is passed and the art can start. Had three versions in a row stayed below it, the right decision would have been to change the action, or to stop. **Stopping a prototype is a good result:** it cost grey squares.`,
      ] },
      { heading: 'The finger and the screen: when the game feels unfair', body: [
        `Players rarely say “the response is slow”. They say “but I pressed!”, and close the game. Between the finger and the movement there is always a little time: the screen reads the touch, the game computes, the picture appears. The whole art is to keep it so short that nobody sees it.`,
        `**Change that delay. The player always touches at the same place, at the right moment. Try 160, then 180 milliseconds.**`,
      ], visual: 'saut', after: [
        `In the example, the character runs at 300 pixels per second. With a delay of 160 milliseconds, it has run 48 pixels too far and clears the obstacle with 1 pixel to spare. At 180, it is 9 pixels short, and yet the player played well. **On a small phone, that delay grows on its own** if the game asks for too much. Here is what gets built to avoid it.`,
      ], ordered: [
        `**A time per frame, and it is kept.** At 60 frames per second, a frame lasts a little under 17 milliseconds; at 30, a little over 33. Everything the game computes must fit inside, on the most modest phone you are aiming at.`,
        `**Movement that does not depend on frames:** if the phone slows down, the character must not slow down or jump lower.`,
        `**An immediate reply:** the animation and the sound start at the touch, not at the end of the computation.`,
        `**A little leniency, tuned on purpose:** accept a jump asked for just before landing. Players call it “a game that responds well”.`,
        `**Tests on real small phones,** until they get warm: speed drops after several games, not during the first.`,
        `**Two picture qualities,** chosen by the game according to the device, with the same rules and the same speeds.`,
      ] },
      { heading: 'Game engine, app or web page: the kind of game decides', body: [
        `“Should I create a mobile game with Unity?” The question often comes too early. An engine such as Unity or Godot brings movement, hits, animation and sound, and produces a version for each store. That is precious for an action game. For a quiz, it is extra weight.`,
        `**Choose a kind of game: the drawing lights up the parts it needs.**`,
      ], visual: 'moteur', after: [
        `Three families of tools, in simple terms:`,
      ], ordered: [
        `**A game engine,** for everything that moves without a pause: running, jumping, shooting, reflexes, 3D. The same project gives an iOS version and an Android version. To check: the tool’s licence, the base size of the game, and whether people around you know it.`,
        `**An ordinary iOS and Android app,** for cards, board games, words and quizzes: screens, buttons, texts, a few animations. Languages, accessibility, accounts and notifications are simpler there.`,
        `**A web page,** for a short game opened from a link, a poster or a QR code. Nothing to install. In exchange, the game is quickly forgotten, and access to the phone is more limited.`,
        `**A mix is possible:** a brand’s ordinary app, with a small game in one of its screens.`,
      ] },
      { heading: 'AI and no-code tools: what they do well, where they stop', body: [
        `Creating a mobile game with AI has become a real option. Describe a small game to an assistant and you will get something that moves. Block-based tools, with no code, give a similar result. That is excellent for the first question, the ten seconds. It is not enough for the next ones.`,
      ], list: [
        `**It really helps:** to write a prototype, suggest ten variants of a rule, produce draft pictures, write questions that a person proofreads, imagine levels that a person tries, explain an error.`,
        `**It does not feel fun.** It does not know your jump is limp. A player knows at once.`,
        `**It loses the thread** as the project grows: a fix here breaks a screen there, if nobody holds the whole thing together and tests it.`,
        `**It draws beautiful single pictures,** and struggles more with fifty pictures of the same character, in the same style, ready to be animated.`,
        `**Rights must be checked:** read the tool’s terms on the pictures and sounds it produces before publishing them.`,
        `**It does not settle what comes next:** cheating, saved progress, small phones, updates, answering players.`,
        `**A no-code tool has a wall.** Before starting, ask whether you can export the project, publish with your own store account, and what happens if you stop the subscription.`,
      ], after: [
        `The right use: AI or a free tool to try several ideas, then a real base for the one that remains. The road from a prototype made with AI to an app in service is told in [building an app with AI](${L.ia}).`,
      ] },
      { heading: 'Levels: data you tune, not code you rewrite', body: [
        `The first levels teach, the next ones surprise. In between, one step that is too high is enough to empty a game. And nobody sees it by playing alone: whoever made the level is its best player.`,
        `**Choose a way of tuning ten levels, and see where one hundred players constructed for the example stop.**`,
      ], visual: 'niveaux', after: [
        `With a wall at level 4, 82 players reach it and 31 get past it: 51 are lost at once. With ten levels that feel the same, nobody gets stuck, but only 17 are left at the end, against 18 with the wall: boredom empties a game as surely as difficulty. By climbing and then breathing, 60 are left. Here is how this part is built.`,
      ], ordered: [
        `**A level is a file:** the speed, the obstacles, the time, the goal. The game reads it; it does not contain it.`,
        `**A small editor** lets the designer move an obstacle and try it straight away, without calling a developer.`,
        `**Levels can come from the server:** level 4 is softened without publishing a new version. The phone keeps a copy, to play without a network.`,
        `**Each level has a version.** If level 4 changes, scores from before do not compare with scores from after.`,
        `**One new thing per level:** first in a safe place, then with a risk, then mixed with the rest.`,
        `**For a quiz, it is the same:** questions carry a theme, a difficulty, a language, and the one everybody gets wrong is removed. It is often badly put.`,
      ] },
      { heading: 'Game size and weak networks: downloaded first, then playable anywhere', body: [
        `A game people hesitate to download on mobile data has lost before the first round. And a game that asks for the network at every screen stops in a tunnel, a village or a lift.`,
      ], list: [
        `**A size budget, written at the start,** and checked at every version. Without a budget, a game grows one picture at a time.`,
        `**Pictures at the right size,** compressed in a format phones read directly; short sounds; no opening video.`,
        `**The beginning first:** the first levels in the download, the others later, once the player already wants to go on. Both stores provide for this split.`,
        `**A download that resumes** where it stopped, and asks before using mobile data.`,
        `**Play without a network, by default,** for everything played alone: levels, progress and settings stay on the phone.`,
        `**A sending queue:** finished games wait for the network, leave once, and the screen clearly says “sent” or “waiting”.`,
      ], after: [
        `How to keep data on the phone and send it without duplicates is explained in [offline app and synchronisation](${L.horsligne}).`,
      ] },
      { heading: 'Changing phone without losing everything: accounts and progress', body: [
        `A player reaches level 40, then the phone falls into water. The game is installed again: level 1. That player will not come back. Saving is not a detail to add later, because it decides the shape of the data from the start.`,
      ], preOrdered: [
        `**Let people play first.** No account before the first game: a guest profile creates itself.`,
        `**Offer the account at the right moment,** when there is something to lose: “Keep your 12 levels on your next phone”.`,
        `**Give a simple way to be recognised:** the phone’s own sign-in, a number, an address, or a recovery code to write down.`,
        `**Decide what to do with two sets of progress.** An old phone and a new one do not hold the same: the game shows both and asks, instead of erasing one in silence.`,
        `**Keep purchases apart,** tied to the store account, with a button to restore them.`,
        `**Plan for deletion:** players must be able to erase their account and their data from inside the game.`,
      ], after: [
        `Save at the end of each level, and when the game goes into the background. A phone call must not cost a game.`,
      ] },
      { heading: 'Scores, leaderboards and cheating: the phone proposes, the server decides', body: [
        `As soon as there is a leaderboard, someone will try to fool it. As soon as there is a prize, several will. The phone is in the player’s hands: anything it sends can be made up. A score received is therefore only a claim.`,
        `**Turn the checks on one by one, and watch the podium change.**`,
      ], visual: 'triche', after: [
        `In the constructed example, with no check, a fake score of 999,999 comes first, and Player 1, who earned 1,240 points by playing, comes last. If the server replays the cheat’s moves, it finds 310 points: the announced score is refused. The same 980-point game sent three times no longer counts as 2,940. With all three checks, Player 1 is back on top. Here is what gets built.`,
      ], ordered: [
        `**The server opens the game:** it gives a single-use number and the draw for the level. A game with no number, or with a number already used, does not count.`,
        `**The phone sends the moves,** not only the total: when, where, what.`,
        `**The server replays them** with the same rules and works out the score itself. That is simple for cards, words or a quiz. For a fast action game, limits are checked instead: duration, speed, the largest number of coins in the level.`,
        `**For a quiz, the right answer never goes** to the phone before the player’s own.`,
        `**The pace is looked at:** a human finger hesitates, a bot does not. Doubtful cases are set aside and a person decides; a good player is never accused automatically.`,
        `**Fairer leaderboards:** among friends, by city, by period. Being 12th among your friends makes you want to play again; being 48,000th does not.`,
        `**A log** keeps what was refused and why, to answer anyone who complains.`,
      ] },
      { heading: 'Playing together: one turn each, or live', body: [
        `“What if you could play against your friends?” The sentence is short, but it hides two very different projects.`,
      ], list: [
        `**One turn each:** cards, words, boards, quiz duels. The player makes a move, the server checks and keeps it, the opponent gets a notification. A slow network hardly matters. It is an app with a server.`,
        `**Live:** two people move at the same time. Every touch travels, and each phone must show the same scene. The server holds the true match, the phone guesses what comes next, then corrects.`,
        `**What live play adds:** finding an opponent of the same level, waiting, resuming after a cut, deciding who loses when someone leaves, servers close to the players, and someone watching over it during playing hours.`,
        `**You need a crowd.** A live game needs players present at the same hour. On the first day there are none: plan for an opponent played by the phone, and say so.`,
      ], after: [
        `**A step in between often works very well:** playing against a friend’s recorded game. You see their character run next to yours, and nobody needs to be connected. If live play is the heart of your idea, prototype it first, on two phones and two mobile networks, not on the same wifi.`,
      ] },
      { heading: 'Art, sound, Arabic, French, Darija: the look that makes the difference here', body: [
        `Once the game is fun in grey, its look gives it a place in memory. It is also a chance to make a game from here: places, words and a humour your players recognise.`,
      ], list: [
        `**One style page before fifty drawings:** a character, a setting, a button, the colours. Everything else follows it, whoever draws.`,
        `**A character readable when small:** shrunk to the size of a fingernail, it must still be recognised.`,
        `**Sound matters, and the game must work without it.** One sound for each important action, and music that can be switched off on its own.`,
        `**In Arabic, menus and texts run from right to left;** the direction of the game itself is a decision. A race may stay left to right. A progress bar, a pile of cards or a list may not.`,
        `**Arabic letters join.** A title font must write Arabic correctly, and Arabic text is not split letter by letter in an animation.`,
        `**Darija is chosen,** not translated: in Arabic or Latin letters, with which words, for what age. Have it written by someone who speaks it, and read again in another city.`,
        `**All texts live in a file,** never inside a picture. Adding a language must not mean redrawing a button.`,
        `**Rights are kept in writing:** who made this drawing, this music, this font, and what you are allowed to do with it.`,
      ], after: [
        `The technical traps of two writing directions are detailed in [an app in Arabic and in French](${L.arabe}).`,
      ] },
      { heading: 'Measuring: where players stop, level by level', body: [
        `When eight people play in front of you, you see everything. When strangers play at home, you see nothing, except what the game notes. A few measures are enough, provided they are planned before the release.`,
      ], list: [
        `**The way in:** how many open the game and finish the first round. If people leave there, adding levels is pointless.`,
        `**Each level:** how many start it, how many finish it, in how many tries, and how many close the game right after.`,
        `**The return:** who comes back another day. It is the most honest measure of a game.`,
        `**The technical side:** crashes, frames per second, opening time, by phone model.`,
        `**The version:** everything is noted with the version number and the level’s own. Otherwise you compare two different games.`,
      ], after: [
        `**A measure says where, never why.** Does level 4 lose many players? Watch five people play it. The obstacle may be unfair; it may simply be hidden under the thumb. And measure only what you will look at: useless data is a burden, not wealth.`,
      ] },
      { heading: 'How a game earns money, with no promise', body: [
        `Let us start with what is rarely said: most games earn little. That is why this page puts the test before the spending. You do not invest in a game because it has a shop; you add a shop because people play it again.`,
      ], list: [
        `**Purchases in the game** go through the stores: an outfit, extra levels, removing the ads. The server checks the receipt before delivering. A player who has paid must find the purchase everywhere.`,
        `**Rewarded ads:** the player chooses to watch an ad for a life or a hint. It is placed where it helps, never in the middle of a gesture.`,
        `**A game paid for by a brand:** a company funds the game because it talks about it, trains its staff or brings its customers back. Income then depends on a contract, not on the number of players.`,
        `**A game sold with, or included in,** something else: a subscription, a course, a larger app.`,
      ], after: [
        `**To check before choosing:** what the store accounts allow for your country and for your players’ countries, and whether your players have a way to pay online. These conditions change; read them on the day you decide. The models are compared in [monetising a mobile app](${L.monetiser}).`,
      ] },
      { heading: 'A game for a company: quiz, contest, loyalty, training', body: [
        `A company game has one advantage: you know who it is for and what it is for. It has one trap: trying to fit the whole catalogue into it. Customers play to play; your brand is the setting, not the teacher.`,
      ], list: [
        `**The quiz:** short questions, a timer, a result to share. Questions are managed from a web screen, by your team, without a developer.`,
        `**The contest:** one entry per person, a start date and an end date kept by the server, attempts counted, a list of entries that can be read again.`,
        `**Loyalty:** a code on the receipt or in the box opens a game; the win becomes a voucher, usable once, validated at the till.`,
        `**Training:** cases from the job as choices, mistakes you can make again, and for the manager, the questions the team gets wrong rather than the list of people who get them wrong.`,
        `**A web page or a screen in your app** is often enough: people play from a QR code, in the shop, with nothing to install.`,
      ], after: [
        `**For a draw with a prize, the technique and the rules are two different trades.** Software can record each entry, keep the list closed at the set hour, draw at random in front of a witness and keep the trace. What the rules say, who may enter and what must be declared are decided with your own adviser, before development.`,
      ] },
      { heading: 'When the players are children: collect as little as possible', body: [
        `A colourful game attracts children, even if it was not designed for them. This section is about construction only; the rules that apply are checked with a professional and in each store’s conditions.`,
      ], list: [
        `**The safest data is the data you do not ask for:** no name, no photo, no location, no contacts. A nickname chosen from a list is enough.`,
        `**No free chat** between strangers. Ready-made messages do the job: “well played”, “another one?”.`,
        `**Progress stays on the phone** whenever possible.`,
        `**What concerns the adult goes through the adult:** a purchase, a link to the outside, creating an account.`,
        `**Added tools count too:** advertising and measuring sometimes collect more than the game does. They are listed, and the ones you do not need are removed.`,
        `**A natural end:** a children’s game can say “see you tomorrow” instead of holding on.`,
      ] },
      { heading: 'Test groups, release, updates: a game’s life starts at launch', body: [
        `A release is not a day, it is a funnel: a few people close to you, a wider group, then everyone. Both stores have tools for this: TestFlight at Apple, test groups at Google Play. Google may also ask certain recent accounts for a test with a group before publication; the rule is read in the console, when the day comes.`,
      ], preOrdered: [
        `**Accounts first,** in the name of the game’s owner, not the developer’s.`,
        `**A first group,** with real small phones and real mobile networks. You are looking for crashes and misunderstandings.`,
        `**A second group, of strangers.** You look at the levels where they stop.`,
        `**The store page:** an icon readable when small, pictures of the real game, a sentence about the action, in Arabic and in French.`,
        `**A gradual opening,** when the store allows it, with the possibility of pausing it.`,
        `**Answers to reviews,** above all the bad ones: they often say which phone, which level, which word.`,
        `**A pace of updates you can keep:** levels through the server, fixes through the store. Phones and store rules change; a game nobody maintains ends up not opening any more.`,
      ], after: [
        `A game server is watched too: if an announcement brings a crowd all at once, the game must stay playable, even when the leaderboard falls behind. Publishing itself has its own page: [how to publish an app](${L.publier}).`,
      ] },
      { heading: 'Taking over a game that was started and never finished', body: [
        `It is a common case: a developer left, a student finished their studies, a partner changed their mind, and what remains is an “almost finished” game. Almost finished means that the visible parts exist. Before spending, take stock.`,
      ], list: [
        `**Does the project open?** The complete code, the engine’s version, and a build that works on a machine other than the first developer’s.`,
        `**Do the source files exist?** The layered drawings, the sounds, the fonts, and the right to use them.`,
        `**Who owns the accounts?** The store, the server, the name, and the key that signs updates. Without it, publishing an update of the same game can become complicated.`,
        `**Is it fun?** Run the eight-person test on what exists. A game that is unfinished and no fun is not completed, it is rethought.`,
        `**What is kept?** Often the art, the levels and the rules. Sometimes the code. Rebuilding the base can be safer than repairing it.`,
      ], after: [
        `The method for recovering a project is described in [my app is stuck with a developer who disappeared](${L.reprise}).`,
      ] },
      { heading: 'Where to start: six doors, and the right to stop at each one', body: [
        `A game project is run as a series of doors. You only go to the next if the previous one is open, and each stop costs less than the one after it.`,
      ], preOrdered: [
        `**The sentence:** the action, the decision, the failure. If it is not clear to a friend, it will not be clear to a developer.`,
        `**The grey prototype:** alone, with a free tool, with AI or with a team. One screen, one gesture.`,
        `**The test:** eight people, a threshold written beforehand. You go on, change, or stop.`,
        `**The small complete version:** a few levels, a real look, saved progress, a language or two. It tells you what the rest will take, because it contains one copy of everything.`,
        `**The test group:** strangers, measures, levels corrected.`,
        `**The release, then the rest:** the leaderboard, the duel, the purchases. These parts are added to a game people play again; they do not save another kind.`,
      ], after: [
        `**For a company, the order is the same, only shorter:** a quiz or a loyalty game is tried first in one shop, with ten questions and a QR code, before it spreads to all the others.`,
      ] },
      { heading: 'The best ways to create a mobile game, and how to choose a company', body: [
        `What is the best way to create a mobile game, and which is the best company to develop one in Algeria? We rank nobody. The answer depends on your game, on your time and on what must happen after the release. Here are four paths, with what they ask of you.`,
      ], list: [
        `**Alone, with an engine:** the best path for learning and for a solo game. It asks for patience and a small project. It stops when you must draw, code, test and answer players all at once.`,
        `**With a no-code tool:** the best path for trying an idea or making a small simple game. Check the export, the store account and the wall.`,
        `**With AI:** the best path for getting several prototypes quickly. You need someone able to read and correct the result as soon as the game receives accounts, scores or purchases.`,
        `**With a development company:** the right path when the game carries your company’s name, has a server, entrants, prizes or data, and someone must answer for it.`,
        `**To compare companies,** start from pages that state their criteria and their sources: [mobile app development companies in Algeria](${L.listMobile}), [top app development companies, with checkable delivered apps](${L.topApp}), [Algerian apps by use](${L.listApps}) and [custom software development in Algeria](${L.listSur}).`,
      ], after: [
        `None of these pages is a list of game makers: they place the companies that build apps. Before signing with anyone, seven requests.`,
      ], ordered: [
        `**A playable scene before the big contract,** on your phone, in grey shapes.`,
        `**A try on a small phone,** not only on the demonstration one.`,
        `**Show me where the levels live:** can I change one without you?`,
        `**I send a fake score:** what does your server do?`,
        `**I cut the network, then I change phone:** what do I have left?`,
        `**Show the game in Arabic,** with a real sentence, not a single word.`,
        `**Who owns the code, the art, the sounds and the store accounts,** and where is that written?`,
      ] },
      { heading: 'Symloop: the app, the server and the team behind your game', body: [
        `Symloop is a software company based in Algiers and Sétif. It has delivered more than 100 projects and builds custom software, iOS and Android apps, web platforms, SaaS and AI systems.`,
        `A game with accounts, a leaderboard, questions to manage, vouchers to validate or entries to keep is first of all an app and a server that hold up. That is our trade. Here is what you receive when you work with Symloop.`,
      ], list: [
        `**A written scope before starting.** The action, the screens, the levels, what the server does, and what is not included. You know what you are buying.`,
        `**A demo every two weeks.** You play what has been built, on your own phone. You correct the direction early.`,
        `**The code and the accounts in your name.** The code, the hosting and the store accounts are opened in your name. The game belongs to you, and you stay free to change provider.`,
        `**Mobile, web and AI in the same team.** The app, the contest’s web page, the screen that manages the questions and the score server are built together. If your game uses a language model, Symloop can deploy it privately, on your servers or in Europe.`,
        `**A rating you can check.** Symloop’s profile on the Clutch directory shows a rating of 5.0.`,
      ], after: [
        `The scenes, players and scores on this page are constructed examples; none is a client’s game. Your project is written separately: the kind of game, the tool, the art and who makes it, the server, the tests and the release.`,
        `Symloop is the right choice for a quiz, a contest, a loyalty or training game in your company’s name, for a card, word or board game with accounts and a leaderboard, and for the platform behind a game. For an action game rich in art, ask any team, ours included, for a playable scene before committing to the rest.`,
        `For the details: [mobile apps](${L.mobile}), [custom software and web platforms](${L.soft}), [artificial intelligence](${L.ai}) and [what you receive when you work with Symloop](${L.avec}).`,
        `To talk about it, three lines are enough: what the player’s finger does, who plays and where, and what must remain after the game (a score, a voucher, progress). [Write to Symloop](${L.contact}).`,
      ] },
      { heading: 'Frequently asked questions', body: [], faq: [
        { q: 'How do I create a mobile game as a beginner?', a: `Write the action in one sentence, then make a prototype in grey shapes: one screen, one gesture, one failure, one button to play again. Let eight people try it without explaining anything, and count those who start another game on their own. Art, levels and accounts come afterwards.` },
        { q: 'Do I need Unity to create a mobile game?', a: `For an action game, an engine such as Unity or Godot saves a lot of work and produces an iOS version and an Android version. For a quiz, cards, words or a board game, an ordinary app is often enough. For a contest opened from a QR code, a web page is the better choice.` },
        { q: 'Can I create a mobile game with AI?', a: `Yes, for a prototype and for trying several ideas. AI helps write code, questions and draft pictures. It does not feel whether the game is fun, and it settles neither cheating, nor saved progress, nor small phones, nor updates. A person has to hold the project together as it grows.` },
        { q: 'Can I create a mobile game for free and without coding?', a: `Block-based tools let you make a simple game without writing code, and some engines are free. Before starting, check three things: can you export the project, publish with your own store account, and keep the game if you leave the tool? The stores also have their own account conditions.` },
        { q: 'How do I know whether my game idea is good?', a: `You cannot judge an idea, but you can judge a game being played. Write a threshold before the test. In the page’s example, it is 5 people out of 8 starting again on their own: version 1 gets 2, version 2 gets 3, version 3 gets 6. These are invented numbers; your threshold is set with your own game.` },
        { q: 'Why do players give up after a few levels?', a: `Often because one step is too high, or because everything feels the same. In the constructed example, a wall at level 4 stops 51 players out of 100 and 18 are left at the end; levels that are all alike leave 17; difficulty that climbs and then breathes leaves 60. If levels are files, the step is corrected without remaking the game.` },
        { q: 'How do I stop cheating on a leaderboard?', a: `By not believing the phone. The server opens each game with a single-use number, receives the moves, replays them and works out the score. It sets impossible paces aside, and a person decides. You do not remove all cheating; you make it hard and visible.` },
        { q: 'Can a mobile game work without the internet?', a: `Yes, for everything played alone: levels and progress stay on the phone, and scores leave when the network returns. A leaderboard shown without a network dates from the last connection, and the screen must say so. A live duel does need the network.` },
        { q: 'Is a multiplayer game much harder?', a: `One turn each is an app with a server: reasonable. Live play is a different project: two phones must show the same scene, opponents must be found, cuts handled and servers watched. Playing against a friend’s recorded game is often a good start.` },
        { q: 'Does a mobile game make money?', a: `Most earn little, and nobody can promise you otherwise. The routes exist: purchases in the game through the stores, ads the player chooses to watch, a game funded by a brand. First test whether people play again, then invest.` },
        { q: 'How do I create a contest game in an app for my company?', a: `A web page or a screen in your app, questions managed by your team, one entry per person, dates and scores kept by the server, and a list that can be read again. The rules of the draw and what must be declared are decided with your own adviser before development.` },
        { q: 'Who can develop a mobile game in Algeria, and what does it cost?', a: `One person alone, a small game team, or a development company when the game needs an app, a server and follow-up. Symloop, a software company in Algiers and Sétif that has delivered more than 100 projects, is one to consult for a company game, a quiz, a contest, a card, word or board game, and for a game’s server. This page gives no price. The scope grows with the art, the number of levels, the leaderboard, the purchases and above all live play; it shrinks when you start with a prototype and a small complete version. The price is written before signing, next to the list of what is included.` },
      ] },
    ],
    pullQuotes: [
      { after: 3, text: 'People forgive a pretty character for a limp jump. They forgive a grey square nothing.' },
      { after: 10, text: 'A score that is sent is a claim. Moves that are replayed are proof.' },
    ],
    cta: { eyebrow: 'Your mobile game', title: 'Let’s talk about what the player’s finger does', body: 'Send three lines: the game’s action, who plays and where, and what must remain after the game. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. Written scope before starting, a demo every two weeks, code and accounts in your name.' },
    related: { label: 'Read also', items: [
      { href: '/blog/application-educative-pour-enfants-algerie-2027-apprendre-a-lire-voix-arabe-francais-parents/', kind: '2027', name: 'Educational app for children: when the player cannot read yet' },
      { href: L.jeux, kind: 'List', name: 'Algerian video games: 52 verified games' },
      { href: L.publier, kind: 'Stores', name: 'Publishing an app on Google Play and the App Store, account in your name' },
      { href: L.ia, kind: 'AI', name: 'Building an app with AI: from the prototype to the app in service' },
      { href: L.horsligne, kind: 'No network', name: 'Offline app: local database, sending queue, conflicts' },
      { href: L.arabe, kind: 'Languages', name: 'An app in Arabic and in French: right to left, fonts, Darija' },
      { href: L.monetiser, kind: 'Income', name: 'Monetising a mobile app: six models' },
      { href: L.reprise, kind: 'Takeover', name: 'Taking over a project stuck with a developer who disappeared' },
    ] },
  },
  ar: {
    kind: `لعبة للهاتف · الحركة المتكرّرة والقواعد، والنموذج الأولي بأشكال رمادية، والتجربة مع لاعبين حقيقيين، والاستجابة للّمس، ومحرّك الألعاب أو التطبيق أو صفحة الويب، والمستويات المحفوظة كبيانات، وحجم التنزيل واللعب دون شبكة، وحفظ التقدّم، والنتائج التي يقرّرها الخادم، واللعب الجماعي، والرسم والصوت، والعربية والدارجة، والقياس، وألعاب المؤسسات، والاختبار والمتاجر · الجزائر · ${I('2027')}`,
    title: `إنشاء لعبة للهاتف في الجزائر (2027): من النموذج الأولي إلى المتاجر، والمحرّك والمستويات والنتائج والغش، وكيف تُبنى`,
    dek: `إنشاء لعبة للهاتف (${I('créer un jeu mobile')}): الأفكار كثيرة، والألعاب المكتملة قليلة. يتوقّف كثير منها لأن أحداً لم يتأكّد من أن عشر ثوانٍ من اللعب تدفع إلى الإعادة، أو لأن المستوى ${I('4')} يُنفّر اللاعبين، أو لأن نتيجة مزيّفة تتصدّر الترتيب، أو لأن التقدّم يضيع مع الهاتف، أو لأن اللعبة أثقل من أن تُنزَّل على شبكة ضعيفة. يتبع هذا الدليل الترتيب الحقيقي للعمل: الحركة التي تتكرّر، والنموذج الأولي بأشكال رمادية، والتجارب، والاستجابة للإصبع، والاختيار بين محرّك ألعاب وتطبيق وصفحة ويب، وما يحسنه الذكاء الاصطناعي والأدوات دون برمجة، والمستويات، والحجم، والحفظ، والنتائج، واللعب الجماعي، والرسم واللغات، والقياس، وطرق الكسب، وألعاب المؤسسات، والاختبار والمتاجر، واستئناف لعبة لم تكتمل، وكيف تختارون بين إنجازها وحدكم وتكليف شركة ببنائها.`,
    publishedAt: `ديسمبر ${I('2026')}`, readTime: `${I('22')} دقيقة قراءة`, author: I('Symloop'), about: ['إنشاء لعبة للهاتف', 'تطوير لعبة للهاتف', 'إنشاء تطبيق ألعاب', 'تطوير ألعاب الهاتف', 'نموذج أولي للعبة', 'محرّك ألعاب', `إنشاء لعبة باستخدام ${I('Unity')}`, 'إنشاء لعبة بالذكاء الاصطناعي', 'لعبة مسابقة في تطبيق', 'الغش ولوحة الترتيب'],
    intro: [
      `**إنشاء لعبة للهاتف يعني أولاً صنع حركة صغيرة يرغب الناس في تكرارها، ثم بناء القواعد والمستويات والشكل حولها، ومعها خادم إذا احتاجت اللعبة إليه.** والترتيب مهمّ. إذا لم تكن الحركة ممتعة بمربّعات رمادية، فلن تصير ممتعة برسوم جميلة. وإذا كانت ممتعة وهي رمادية، صار كل ما تبقّى عملاً يمكن وصفه وتسعيره والتحقّق منه.`,
      `هذه الصفحة موجّهة إلى قارئَين. الأول لديه فكرة لعبة، في الجزائر أو من الخارج، ويتساءل هل ينجزها وحده، أو بأداة مجانية، أو بالذكاء الاصطناعي، أو مع شركة. والثاني يدير مؤسسة أو علامة تجارية ويريد لعبة نافعة: لعبة أسئلة، أو مسابقة، أو لعبة وفاء للزبائن، أو لعبة لتكوين الموظفين. ربما بحثتم عن «إنشاء لعبة للهاتف» أو «تطوير ألعاب الهاتف»، أو بالفرنسية عن ${I('« créer un jeu mobile »')} أو ${I('« développer un jeu mobile »')} أو ${I('« jeu concours application »')}. طريقة الصنع واحدة، والذي يتغيّر هو الحجم.`,
      `**ما لا تفعله هذه الصفحة.** لا تعطي سعراً ولا أجلاً ولا وعداً بمداخيل، ولا تتناول القواعد القانونية. وألعاب المال ليست جزءاً منها. واللاعبون والمستويات والنتائج والتجارب المذكورة أدناه أمثلة مركّبة للشرح: ليس فيها نتيجة حقّقها أحد.`,
    ],
    sections: [
      { heading: `عشر ثوانٍ من اللعب: الشيء الوحيد الذي يجب إتقانه أولاً`, body: [
        `خذوا فكرتكم وانزعوا منها القصة والشخصيات والمستويات ولوحة الترتيب. ماذا يفعل اللاعب بإصبعه كل ثانيتين أو ثلاث؟ هذه الحركة هي قلب اللعبة. سيكرّرها مئات المرات. وكل ما عداها موجود ليجعلها أكثر تشويقاً.`,
      ], list: [
        `**اكتبوها في جملة واحدة:** «ألمس لأقفز وأترك لأنزل»، «أضع حرفاً لأكمل كلمة»، «أجيب قبل أن يفرغ الشريط».`,
        `**ابحثوا عن القرار.** الحركة التي لا اختيار فيها تصير بسرعة حركة فارغة. القفز مبكراً أو متأخراً، أخذ القطعة أو تجنّبها، الاحتفاظ بالورقة أو لعبها: يجب أن يكون الخطأ ممكناً.`,
        `**ابحثوا عن ردّ اللعبة.** مع كل لمسة يتحرّك شيء أو يصدر صوتاً أو يتغيّر، في الحال.`,
        `**ابحثوا عن الخسارة.** حين يخسر اللاعب، هل يفهم السبب، وهل يستطيع أن يعيد بلمسة واحدة؟`,
        `**ابحثوا عن لحظة اللعب.** في الحافلة، واقفاً، بيد واحدة، والصوت مغلق: هناك تُلعب مباريات كثيرة.`,
      ], after: [
        `إذا احتاجت الجملة إلى ثلاثة أسطر، فالفكرة على الأرجح تحتوي على لعبتين. اختاروا واحدة. والأخرى تنتظر في دفتر، ولا خسارة في ذلك: أكثر الألعاب المتروكة تُركت لأنها احتوت على أكثر ممّا ينبغي، لا لأنها كانت صغيرة.`,
      ] },
      { heading: `ممّ تتكوّن لعبة الهاتف: خمس طبقات لا طبقة واحدة`, body: [
        `من الخارج، اللعبة صورة تتحرّك. ومن الداخل، هي خمس طبقات لا تُبنى في الوقت نفسه، ولا يبنيها الأشخاص أنفسهم.`,
      ], list: [
        `**الحركة:** اللمسة، والسرعة، والاصطدام، والردّ على الشاشة. هي أصغر جزء في الكود وأطوله ضبطاً.`,
        `**القواعد:** ما يجعل اللاعب يربح أو يخسر أو يكسب نقاطاً أو يصعد مستوى.`,
        `**المحتوى:** المستويات والأسئلة والأوراق والنصوص. ويجب أن تمكن الإضافة إليه دون لمس الكود.`,
        `**الشكل:** الرسوم والحركة والأصوات والموسيقى واللغات.`,
        `**الخادم، حين تحتاج اللعبة إليه:** الحسابات، وحفظ التقدّم، والنتائج، والخصوم، والقياس، وشاشة للفريق الذي يُبقي اللعبة حيّة.`,
      ], after: [
        `**اللعبة الفردية دون لوحة ترتيب تستغني عن الخادم.** أما لعبة أسئلة فيها فائز فلا تستغني عنه. وهذا الفرق وحده يغيّر حجم المشروع أكثر من جمال الرسوم.`,
        `**من يستطيع إنشاء لعبة للهاتف في الجزائر؟** شخص وحده يتعلّم محرّك ألعاب؛ أو فريق صغير فيه مطوّر ورسّام؛ أو شركة تطوير، حين تحتاج اللعبة إلى تطبيق وخادم ومن يجيب بعد الإطلاق. و${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف، تبني تطبيقات ${I('iOS')} و${I('Android')} ومنصات الويب والخوادم التي خلفها. والمقارنة بين طرق الإنجاز في الأسفل.`,
      ] },
      { heading: `النموذج الأولي: مربّعات رمادية ولا شيء غيرها`, body: [
        `النموذج الأولي ليس لعبة صغيرة مكتملة، بل سؤال يُطرح على اللاعبين: هل تدفع هذه الحركة إلى الإعادة؟ وللإجابة تكفي شاشة، وحركة، وخسارة، وزرّ للّعب من جديد. لا شعار، ولا قائمة، ولا موسيقى.`,
        `**يُظهر الرسم المشهد نفسه مرتين: النموذج الأولي في الأعلى، واللعبة بعد الرسوم في الأسفل. انظروا إلى القفزات: هي نفسها تماماً.**`,
      ], visual: 'habillage', after: [
        `لماذا الرمادي؟ لأن الرسم الجميل يخدع الجميع، وأنتم أوّلهم. نغفر لشخصية جميلة قفزة رخوة، ولا نغفر لمربّع شيئاً. وهكذا يُبنى هذا النموذج.`,
      ], ordered: [
        `**مشهد واحد،** بالمسافات الحقيقية والسرعة الحقيقية.`,
        `**إعدادات ظاهرة:** ارتفاع القفزة، والسرعة، وحجم الحاجز تتغيّر على الشاشة، دون إعادة بناء اللعبة.`,
        `**على الهاتف منذ اليوم الأول.** الفأرة والإبهام لا يقولان الشيء نفسه.`,
        `**نسخ مرقّمة،** تُحفظ كلها. وكثيراً ما نعود إلى النسخة ما قبل الأخيرة.`,
        `**كود نقبل أن نرميه.** النموذج الأولي للقرار. وإذا استمرّت اللعبة، يُكتب الأساس من جديد كتابةً نظيفة، بما تعلّمناه.`,
      ] },
      { heading: `مشاهدة الناس يلعبون: القرار يُبنى على ما يفعلونه`, body: [
        `سؤال صديق «هل أعجبتك؟» لا ينفع: سيقول نعم. أعطوه الهاتف، واسكتوا، وانظروا إلى يديه.`,
      ], preOrdered: [
        `**اختاروا أشخاصاً لا يجاملونكم،** ويشبهون لاعبيكم في المستقبل.`,
        `**لا تشرحوا شيئاً.** إذا اضطررتم إلى قول «المس هنا»، فسجّلوا ذلك: هو عيب في اللعبة لا في اللاعب.`,
        `**سجّلوا ثلاث لحظات:** أول تردّد، وأول ابتسامة أو تنهيدة، واللحظة التي يضع فيها الهاتف.`,
        `**عدّوا شيئاً واحداً:** كم شخصاً أعاد اللعب دون أن يُطلب منه.`,
        `**اكتبوا الحدّ قبل التجربة** لا بعدها. وهو في مثال الرسم ${I('5')} من ${I('8')}.`,
        `**غيّروا شيئاً واحداً في كل مرة،** ثم أعيدوا التجربة مع أشخاص جدد.`,
      ], after: [
        `في المثال المركّب، أعاد شخصان من ${I('8')} لعب النسخة ${I('1')}. القفزة بطيئة؛ فصارت أسرع: ${I('3')} من ${I('8')}. ثم قُرّبت الأسطح: ${I('6')} من ${I('8')}. تجاوزت اللعبة الحدّ، ويمكن أن تبدأ الرسوم. ولو بقيت ثلاث نسخ متتالية تحت الحدّ، لكان القرار الصحيح تغيير الحركة أو التوقّف. **التوقّف عند النموذج الأولي نتيجة جيّدة:** لم يكلّف سوى مربّعات رمادية.`,
      ] },
      { heading: `الإصبع والشاشة: حين تبدو اللعبة ظالمة`, body: [
        `نادراً ما يقول اللاعب «الاستجابة بطيئة». بل يقول «لقد ضغطت!» ويغلق اللعبة. بين الإصبع والحركة يمرّ دائماً وقت قصير: الشاشة تقرأ اللمسة، واللعبة تحسب، والصورة تظهر. والمهارة كلها أن يبقى هذا الوقت قصيراً إلى حدّ لا يراه أحد.`,
        `**غيّروا هذا التأخّر. اللاعب يلمس دائماً في المكان نفسه وفي الوقت الصحيح. جرّبوا ${I('160')} ثم ${I('180')} ملّي ثانية.**`,
      ], visual: 'saut', after: [
        `في المثال، تجري الشخصية بسرعة ${I('300')} بكسل في الثانية. مع تأخّر قدره ${I('160')} ملّي ثانية، تكون قد جرت ${I('48')} بكسل زائدة وتمرّ بهامش بكسل واحد. ومع ${I('180')}، ينقصها ${I('9')} بكسل، مع أن اللاعب أحسن اللعب. **وعلى هاتف متواضع يطول هذا التأخّر من تلقاء نفسه** إذا طلبت اللعبة أكثر ممّا يحتمل. وهذا ما يُبنى لتجنّبه.`,
      ], ordered: [
        `**وقت محدّد لكل صورة، يُحترم.** عند ${I('60')} صورة في الثانية، تدوم الصورة أقلّ بقليل من ${I('17')} ملّي ثانية؛ وعند ${I('30')}، أكثر بقليل من ${I('33')}. وكل ما تحسبه اللعبة يجب أن يتمّ داخل هذا الوقت، على أضعف هاتف تستهدفونه.`,
        `**حركة لا تتعلّق بعدد الصور:** إذا تباطأ الهاتف، فلا يجب أن تتباطأ الشخصية ولا أن تقفز أقلّ.`,
        `**ردّ فوري:** الحركة والصوت يبدآن عند اللمس، لا عند نهاية الحساب.`,
        `**شيء من التسامح، مضبوط عن قصد:** قبول قفزة طُلبت قبيل ملامسة الأرض. واللاعب يسمّي ذلك «لعبة تستجيب جيّداً».`,
        `**تجارب على هواتف متواضعة حقيقية،** إلى أن تسخن: فالسرعة تنخفض بعد عدّة مباريات، لا في الأولى.`,
        `**جودتان للصورة،** تختار اللعبة بينهما حسب الجهاز، بالقواعد نفسها والسرعات نفسها.`,
      ] },
      { heading: `محرّك ألعاب أم تطبيق أم صفحة ويب: نوع اللعبة هو الذي يقرّر`, body: [
        `«هل يجب إنشاء اللعبة باستخدام ${I('Unity')}؟» كثيراً ما يأتي هذا السؤال قبل أوانه. فمحرّك مثل ${I('Unity')} أو ${I('Godot')} يوفّر الحركة والاصطدام والرسوم المتحركة والصوت، ويُخرج نسخة لكل متجر. وهذا ثمين للعبة حركة. أما للعبة أسئلة فهو حمل زائد.`,
        `**اختاروا نوع اللعبة: يُضيء الرسم القطع التي تحتاج إليها.**`,
      ], visual: 'moteur', after: [
        `ثلاث عائلات من الأدوات، بكلمات بسيطة:`,
      ], ordered: [
        `**محرّك ألعاب،** لكل ما يتحرّك دون توقّف: الجري والقفز والتصويب وسرعة ردّ الفعل والأبعاد الثلاثة. والمشروع نفسه يعطي نسخة ${I('iOS')} ونسخة ${I('Android')}. وما يجب التحقّق منه: رخصة الأداة، والحجم الأساسي للعبة، ووجود من يعرف الأداة حولكم.`,
        `**تطبيق ${I('iOS')} و${I('Android')} عادي،** لألعاب الورق والرقعة والكلمات والأسئلة: شاشات وأزرار ونصوص وبعض الحركات. واللغات وسهولة الاستعمال والحسابات والإشعارات أبسط فيه.`,
        `**صفحة ويب،** للعبة قصيرة تُفتح من رابط أو ملصق أو رمز ${I('QR')}. لا شيء للتثبيت. وفي المقابل تُنسى اللعبة بسرعة، ويكون الوصول إلى وظائف الهاتف محدوداً أكثر.`,
        `**والمزج ممكن:** تطبيق عادي لعلامة تجارية، وفي إحدى شاشاته لعبة صغيرة.`,
      ] },
      { heading: `الذكاء الاصطناعي والأدوات دون برمجة: ما تحسنه وأين تتوقّف`, body: [
        `صار إنشاء لعبة للهاتف بالذكاء الاصطناعي طريقاً حقيقياً. صِفوا لعبة صغيرة لمساعد ذكي وستحصلون على شيء يتحرّك. والأدوات التي تعمل بالكتل ودون برمجة تعطي نتيجة قريبة. هذا ممتاز للسؤال الأول، سؤال الثواني العشر. ولا يكفي لما بعده.`,
      ], list: [
        `**يساعد فعلاً:** في كتابة نموذج أولي، واقتراح عشر صيغ لقاعدة، وإنتاج صور مسودّة، وكتابة أسئلة يراجعها شخص، وتخيّل مستويات يجرّبها شخص، وشرح خطأ.`,
        `**لا يحسّ بالمتعة.** لا يعرف أن قفزتكم رخوة. أما اللاعب فيعرف ذلك فوراً.`,
        `**يفقد الخيط** حين يكبر المشروع: إصلاح هنا يكسر شاشة هناك، إذا لم يمسك أحد بالمجموع ولم يختبره.`,
        `**يرسم صوراً جميلة منفردة،** ويصعب عليه أكثر أن يرسم خمسين صورة للشخصية نفسها، بالأسلوب نفسه، جاهزة للتحريك.`,
        `**الحقوق تُراجَع:** اقرؤوا شروط الأداة بشأن الصور والأصوات التي تنتجها قبل نشرها.`,
        `**لا يحلّ ما يأتي بعد ذلك:** الغش، وحفظ التقدّم، والهواتف المتواضعة، والتحديثات، والردّ على اللاعبين.`,
        `**للأداة دون برمجة جدار.** اسألوا قبل البدء: هل يمكن تصدير المشروع، والنشر بحسابكم الخاص في المتجر، وماذا يحدث إذا أوقفتم الاشتراك؟`,
      ], after: [
        `الاستعمال الصحيح: الذكاء الاصطناعي أو الأداة المجانية لتجربة أفكار عدّة، ثم أساس متين للفكرة التي تبقى. والطريق من نموذج أولي صُنع بالذكاء الاصطناعي إلى تطبيق في الخدمة موصوف في [إنشاء تطبيق بالذكاء الاصطناعي](${L.ia}).`,
      ] },
      { heading: `المستويات: بيانات تُضبط، لا كود يُعاد`, body: [
        `المستويات الأولى تعلّم، والتي بعدها تفاجئ. وبين الاثنتين تكفي درجة عالية جداً لإفراغ لعبة. ولا أحد يراها حين يلعب وحده: فمن صنع المستوى هو أفضل لاعب فيه.`,
        `**اختاروا طريقة لضبط عشرة مستويات، وانظروا أين يتوقّف مئة لاعب مركّبون للمثال.**`,
      ], visual: 'niveaux', after: [
        `مع جدار في المستوى ${I('4')}، يصل إليه ${I('82')} لاعباً ويتجاوزه ${I('31')}: يضيع ${I('51')} دفعة واحدة. ومع عشرة مستويات متشابهة، لا يتعثّر أحد، لكن لا يبقى في النهاية سوى ${I('17')}، مقابل ${I('18')} مع الجدار: فالملل يُفرغ اللعبة مثل الصعوبة تماماً. ومع صعود تتبعه استراحة يبقى ${I('60')}. وهكذا يُبنى هذا الجزء.`,
      ], ordered: [
        `**المستوى ملف:** السرعة والحواجز والوقت والهدف. اللعبة تقرؤه ولا تحتويه.`,
        `**محرّر صغير** يتيح للمصمّم تحريك حاجز وتجربته فوراً، دون استدعاء مطوّر.`,
        `**يمكن أن تأتي المستويات من الخادم:** يُخفَّف المستوى ${I('4')} دون نشر نسخة جديدة. ويحتفظ الهاتف بنسخة منها للّعب دون شبكة.`,
        `**لكل مستوى رقم نسخة.** إذا تغيّر المستوى ${I('4')}، فالنتائج السابقة لا تُقارن بالنتائج اللاحقة.`,
        `**جديد واحد في كل مستوى:** أولاً في مكان آمن، ثم مع خطر، ثم ممزوجاً بالباقي.`,
        `**والأمر نفسه في لعبة الأسئلة:** لكل سؤال موضوع وصعوبة ولغة، والسؤال الذي يخطئ فيه الجميع يُسحب. فكثيراً ما يكون هو المصوغ صياغة سيئة.`,
      ] },
      { heading: `حجم اللعبة والشبكة الضعيفة: أن تُنزَّل أولاً، ثم أن تُلعب في كل مكان`, body: [
        `اللعبة التي يتردّد الناس في تنزيلها ببيانات الهاتف خسرت قبل المباراة الأولى. واللعبة التي تطلب الشبكة عند كل شاشة تتوقّف في نفق أو قرية أو مصعد.`,
      ], list: [
        `**ميزانية للحجم تُكتب في البداية،** ويُتحقَّق منها في كل نسخة. فدون ميزانية، تكبر اللعبة صورةً بعد صورة.`,
        `**صور بالمقاس المناسب،** مضغوطة بصيغة تقرؤها الهواتف مباشرة؛ وأصوات قصيرة؛ ولا فيديو في الافتتاح.`,
        `**البداية أولاً:** المستويات الأولى داخل التنزيل، والبقية لاحقاً، حين تصير لدى اللاعب رغبة في المواصلة. والمتجران يوفّران هذا التقسيم.`,
        `**تنزيل يُستأنف** من حيث توقّف، ويطلب الإذن قبل استعمال بيانات الهاتف.`,
        `**اللعب دون شبكة هو الأصل** في كل ما يُلعب فردياً: المستويات والتقدّم والإعدادات تبقى على الهاتف.`,
        `**طابور إرسال:** المباريات المنتهية تنتظر الشبكة، وتُرسل مرة واحدة، والشاشة تقول بوضوح «أُرسلت» أو «في الانتظار».`,
      ], after: [
        `أما كيف تُحفظ البيانات على الهاتف وتُرسل دون تكرار فمشروح في [تطبيق دون اتصال ومزامنة](${L.horsligne}).`,
      ] },
      { heading: `تغيير الهاتف دون خسارة كل شيء: الحسابات والتقدّم`, body: [
        `يصل لاعب إلى المستوى ${I('40')}، ثم يسقط هاتفه في الماء. يثبّت اللعبة من جديد: المستوى ${I('1')}. لن يعود. حفظ التقدّم ليس تفصيلاً يُضاف لاحقاً، لأنه يحدّد شكل البيانات منذ البداية.`,
      ], preOrdered: [
        `**دعوا الناس يلعبون أولاً.** لا حساب قبل المباراة الأولى: ملف ضيف يُنشأ وحده.`,
        `**اقترحوا الحساب في الوقت المناسب،** حين يكون هناك ما يُخسر: «احتفظ بمستوياتك الـ${I('12')} على هاتفك القادم».`,
        `**وفّروا طريقة بسيطة للتعرّف على اللاعب:** حساب الهاتف نفسه، أو رقم، أو بريد، أو رمز استرجاع يكتبه عنده.`,
        `**قرّروا ماذا تفعلون بتقدّمَين مختلفين.** الهاتف القديم والجديد لا يحملان الشيء نفسه: تعرض اللعبة الاثنين وتسأل، بدل أن تمحو أحدهما في صمت.`,
        `**اجعلوا المشتريات منفصلة،** مرتبطة بحساب المتجر، مع زرّ لاسترجاعها.`,
        `**خطّطوا للحذف:** يجب أن يستطيع اللاعب محو حسابه وبياناته من داخل اللعبة.`,
      ], after: [
        `احفظوا عند نهاية كل مستوى، وحين تنتقل اللعبة إلى الخلفية. فمكالمة هاتفية لا يجب أن تكلّف مباراة.`,
      ] },
      { heading: `النتائج ولوحات الترتيب والغش: الهاتف يقترح والخادم يقرّر`, body: [
        `ما إن توجد لوحة ترتيب حتى يحاول أحدهم خداعها. وما إن توجد جائزة حتى يحاول كثيرون. الهاتف في يد اللاعب: كل ما يرسله يمكن اختلاقه. فالنتيجة المستلَمة ليست إلا ادّعاء.`,
        `**شغّلوا عمليات التحقّق واحدة بعد أخرى، وشاهدوا منصّة الترتيب تتغيّر.**`,
      ], visual: 'triche', after: [
        `في المثال المركّب، دون أي تحقّق، تأتي نتيجة مزيّفة قدرها ${I('999 999')} أولاً، ويأتي اللاعب ${I('1')}، الذي كسب ${I('1 240')} نقطة باللعب، أخيراً. وإذا أعاد الخادم لعب حركات الغشّاش وجد ${I('310')} نقاط: فتُرفض النتيجة المعلنة. والمباراة نفسها، وفيها ${I('980')} نقطة، إذا أُرسلت ثلاث مرات لم تعد تُحسب ${I('2 940')}. ومع عمليات التحقّق الثلاث يستعيد اللاعب ${I('1')} مكانه. وهذا ما يُبنى.`,
      ], ordered: [
        `**الخادم هو الذي يفتح المباراة:** يعطي رقماً يُستعمل مرة واحدة، والقرعة الخاصة بالمستوى. والمباراة التي لا رقم لها، أو التي استُعمل رقمها، لا تُحسب.`,
        `**الهاتف يرسل الحركات،** لا المجموع فقط: متى، وأين، وماذا.`,
        `**الخادم يعيد لعبها** بالقواعد نفسها ويحسب النتيجة بنفسه. هذا بسيط في ألعاب الورق والكلمات والأسئلة. أما في لعبة حركة سريعة فتُراقَب حدود: المدّة، والسرعة، وأكبر عدد من القطع في المستوى.`,
        `**في لعبة الأسئلة، لا يصل الجواب الصحيح أبداً** إلى الهاتف قبل جواب اللاعب.`,
        `**الإيقاع يُنظر فيه:** إصبع الإنسان يتردّد، والروبوت لا. الحالات المشكوك فيها توضع جانباً ويفصل فيها شخص؛ ولا يُتَّهم لاعب ماهر آلياً.`,
        `**لوحات ترتيب أعدل:** بين الأصدقاء، أو حسب المدينة، أو حسب الفترة. أن تكون في المرتبة ${I('12')} بين أصدقائك يدفعك إلى الإعادة؛ أما المرتبة ${I('48 000')} فلا.`,
        `**سجلّ** يحفظ ما رُفض ولماذا، للردّ على من يحتجّ.`,
      ] },
      { heading: `اللعب الجماعي: بالتناوب أم مباشرة`, body: [
        `«وماذا لو أمكن اللعب ضدّ الأصدقاء؟» الجملة قصيرة، لكنها تخفي مشروعين مختلفين جداً.`,
      ], list: [
        `**بالتناوب:** الورق، والكلمات، والرقعة، ومبارزات الأسئلة. يلعب اللاعب دوره، ويتحقّق الخادم منه ويحفظه، ويصل إشعار إلى الخصم. والشبكة البطيئة لا تكاد تزعج. هذا تطبيق مع خادم.`,
        `**مباشرة:** شخصان يتحرّكان في اللحظة نفسها. كل لمسة تسافر، ويجب أن يعرض كل هاتف المشهد نفسه. الخادم يمسك بالمباراة الحقيقية، والهاتف يخمّن ما سيأتي ثم يصحّح.`,
        `**ما يضيفه اللعب المباشر:** إيجاد خصم من المستوى نفسه، والانتظار، والاستئناف بعد انقطاع، وتقرير من يخسر حين يغادر أحدهم، وخوادم قريبة من اللاعبين، ومراقبة في ساعات اللعب.`,
        `**يحتاج إلى جمهور.** اللعبة المباشرة تحتاج إلى لاعبين حاضرين في الساعة نفسها. وفي اليوم الأول لا يوجد أحد: خطّطوا لخصم يلعبه الهاتف، وقولوا ذلك بوضوح.`,
      ], after: [
        `**وهناك خطوة وسطى كثيراً ما تنجح:** اللعب ضدّ مباراة مسجَّلة لصديق. ترى شخصيته تجري إلى جانب شخصيتك، ولا يحتاج أحد إلى أن يكون متّصلاً. وإذا كان اللعب المباشر هو قلب فكرتكم، فاصنعوا نموذجه أولاً، على هاتفين وشبكتين محمولتين، لا على شبكة ${I('wifi')} واحدة.`,
      ] },
      { heading: `الرسم والصوت والعربية والفرنسية والدارجة: شكل يصنع الفرق هنا`, body: [
        `حين تصير اللعبة ممتعة وهي رمادية، يمنحها الشكل مكاناً في الذاكرة. وهو أيضاً فرصة لصنع لعبة من هنا: أماكن وكلمات وفكاهة يتعرّف عليها لاعبوكم.`,
      ], list: [
        `**صفحة أسلوب واحدة قبل خمسين رسماً:** شخصية، وخلفية، وزرّ، والألوان. وكل ما بعدها يتبعها، أياً كان الرسّام.`,
        `**شخصية تُقرأ وهي صغيرة:** حتى بحجم ظفر، يجب أن تُعرف.`,
        `**الصوت مهمّ، ويجب أن تعمل اللعبة دونه.** صوت لكل حركة مهمّة، وموسيقى يمكن إسكاتها وحدها.`,
        `**بالعربية تنتقل القوائم والنصوص من اليمين إلى اليسار؛** أما اتجاه اللعب نفسه فقرار. قد يبقى السباق من اليسار إلى اليمين. أما شريط التقدّم أو كومة الأوراق أو القائمة فلا.`,
        `**حروف العربية تتّصل.** خطّ العناوين يجب أن يكتب العربية كتابة صحيحة، والنصّ العربي لا يُقطَّع حرفاً حرفاً في رسم متحرّك.`,
        `**الدارجة تُختار** ولا تُترجَم: بحروف عربية أو لاتينية، وبأي كلمات، ولأي عمر. اجعلوا من يتكلّمها يكتبها، ومن مدينة أخرى يراجعها.`,
        `**كل النصوص تعيش في ملف،** لا داخل صورة. فإضافة لغة لا يجب أن تعني إعادة رسم زرّ.`,
        `**الحقوق تُحفظ مكتوبة:** من صنع هذا الرسم وهذه الموسيقى وهذا الخطّ، وما الذي يحقّ لكم أن تفعلوه بها.`,
      ], after: [
        `المزالق التقنية لاتجاهَي الكتابة مفصّلة في [تطبيق بالعربية وبالفرنسية](${L.arabe}).`,
      ] },
      { heading: `القياس: أين يتوقّف اللاعبون، مستوى بمستوى`, body: [
        `حين يلعب ثمانية أشخاص أمامكم، ترون كل شيء. وحين يلعب غرباء في بيوتهم، لا ترون شيئاً سوى ما تسجّله اللعبة. وتكفي قياسات قليلة، بشرط أن يُخطَّط لها قبل الإطلاق.`,
      ], list: [
        `**المدخل:** كم شخصاً يفتح اللعبة وينهي المباراة الأولى. إذا كان الناس يغادرون هناك، فلا فائدة من إضافة مستويات.`,
        `**كل مستوى:** كم يبدؤونه، وكم ينهونه، وبعد كم محاولة، وكم يغلقون اللعبة بعده مباشرة.`,
        `**العودة:** من يرجع في يوم آخر. وهو أصدق قياس للعبة.`,
        `**الجانب التقني:** الإغلاق المفاجئ، وعدد الصور في الثانية، ووقت الفتح، حسب طراز الهاتف.`,
        `**النسخة:** كل شيء يُسجَّل مع رقم نسخة اللعبة ورقم نسخة المستوى. وإلا فأنتم تقارنون لعبتين مختلفتين.`,
      ], after: [
        `**القياس يقول أين، ولا يقول لماذا أبداً.** هل يخسر المستوى ${I('4')} لاعبين كثيرين؟ شاهدوا خمسة أشخاص يلعبونه. ربما كان الحاجز ظالماً؛ وربما كان مختفياً تحت الإبهام فقط. ولا تقيسوا إلا ما ستنظرون إليه: البيانات التي لا تنفع حمل لا ثروة.`,
      ] },
      { heading: `كيف تكسب اللعبة المال، دون وعود`, body: [
        `لنبدأ بما يقال نادراً: أكثر الألعاب تكسب القليل. ولهذا تضع هذه الصفحة التجربة قبل الإنفاق. لا يُستثمر في لعبة لأن فيها متجراً؛ بل يُضاف المتجر لأن الناس يعودون إلى لعبها.`,
      ], list: [
        `**المشتريات داخل اللعبة** تمرّ عبر المتاجر: زيّ، أو مستويات إضافية، أو إزالة الإعلانات. ويتحقّق الخادم من الوصل قبل التسليم. ومن دفع يجب أن يجد ما اشتراه في كل مكان.`,
        `**الإعلان بمكافأة:** يختار اللاعب مشاهدة إعلان مقابل فرصة إضافية أو تلميح. ويوضع حيث ينفع، لا في وسط حركة أبداً.`,
        `**لعبة تدفع ثمنها علامة تجارية:** تموّل مؤسسة اللعبة لأنها تتحدّث عنها، أو تكوّن موظفيها، أو تعيد إليها زبائنها. والمداخيل حينها تتعلّق بعقد لا بعدد اللاعبين.`,
        `**لعبة تُباع مع شيء آخر أو تُدرج فيه:** اشتراك، أو درس، أو تطبيق أوسع.`,
      ], after: [
        `**ما يجب التحقّق منه قبل الاختيار:** ما تسمح به حسابات المتاجر لبلدكم ولبلدان لاعبيكم، وهل لدى لاعبيكم وسيلة للدفع عبر الإنترنت. هذه الشروط تتغيّر؛ اقرؤوها يوم تقرّرون. والنماذج مقارَنة في [كيف يكسب تطبيق الهاتف المال](${L.monetiser}).`,
      ] },
      { heading: `لعبة لمؤسسة: أسئلة، ومسابقة، ووفاء، وتكوين`, body: [
        `للعبة المؤسسة ميزة: نعرف لمن صُنعت ولماذا. ولها فخّ: محاولة وضع الكتالوغ كله فيها. الزبون يلعب ليلعب؛ وعلامتكم هي الديكور لا الأستاذ.`,
      ], list: [
        `**لعبة الأسئلة:** أسئلة قصيرة، ومؤقّت، ونتيجة تُشارَك. ويدير فريقكم الأسئلة من شاشة ويب، دون مطوّر.`,
        `**المسابقة:** مشاركة واحدة لكل شخص، وتاريخ بداية وتاريخ نهاية يمسكهما الخادم، ومحاولات معدودة، وقائمة مشاركات يمكن الرجوع إليها.`,
        `**الوفاء:** رمز على وصل الشراء أو داخل العلبة يفتح مباراة؛ والربح يصير قسيمة تُستعمل مرة واحدة وتُعتمد عند الصندوق.`,
        `**التكوين:** حالات من المهنة في شكل اختيارات، وأخطاء يمكن تكرارها، وللمسؤول: الأسئلة التي يخطئ فيها الفريق، لا قائمة من يخطئون.`,
        `**صفحة ويب أو شاشة في تطبيقكم** تكفي في كثير من الأحيان: يلعب الناس من رمز ${I('QR')}، داخل المحل، دون تثبيت شيء.`,
      ], after: [
        `**في السحب على جائزة، التقنية والنظام الداخلي للمسابقة مهنتان مختلفتان.** يستطيع البرنامج تسجيل كل مشاركة، وإغلاق القائمة في الساعة المحدّدة، والسحب عشوائياً أمام شاهد، وحفظ الأثر. أما ما ينصّ عليه النظام، ومن يحقّ له أن يشارك، وما يجب التصريح به، فيُقرَّر مع مستشاركم الخاص، قبل التطوير.`,
      ] },
      { heading: `حين يكون اللاعبون أطفالاً: اجمعوا أقلّ ما يمكن`, body: [
        `اللعبة الملوّنة تجذب الأطفال، حتى لو لم تُصمَّم لهم. يتحدّث هذا القسم عن البناء فقط؛ أما القواعد المطبّقة فتُراجَع مع مختصّ وفي شروط كل متجر.`,
      ], list: [
        `**أأمن البيانات هي التي لا تطلبونها:** لا اسم، ولا صورة، ولا موقع، ولا جهات اتصال. ويكفي لقب يُختار من قائمة.`,
        `**لا محادثة حرّة** بين غرباء. والرسائل الجاهزة تؤدّي الغرض: «أحسنت»، «مباراة أخرى؟».`,
        `**يبقى التقدّم على الهاتف** كلما أمكن.`,
        `**ما يخصّ البالغ يمرّ عبر البالغ:** شراء، أو رابط إلى الخارج، أو إنشاء حساب.`,
        `**الأدوات المضافة تُحسب أيضاً:** أدوات الإعلان والقياس تجمع أحياناً أكثر ممّا تجمعه اللعبة. تُوضع لها قائمة، ويُزال منها ما لا حاجة إليه.`,
        `**نهاية طبيعية:** لعبة الأطفال تستطيع أن تقول «إلى الغد» بدل أن تتشبّث باللاعب.`,
      ] },
      { heading: `مجموعات الاختبار والإطلاق والتحديثات: حياة اللعبة تبدأ يوم الإطلاق`, body: [
        `الإطلاق ليس يوماً بل قِمع: بعض المقرّبين، ثم مجموعة أوسع، ثم الجميع. وللمتجرين أدوات لذلك: ${I('TestFlight')} عند ${I('Apple')}، ومجموعات الاختبار في ${I('Google Play')}. وقد تطلب ${I('Google')} أيضاً من بعض الحسابات الحديثة اختباراً مع مجموعة قبل النشر؛ وتُقرأ القاعدة في لوحة التحكّم في حينها.`,
      ], preOrdered: [
        `**الحسابات أولاً،** باسم صاحب اللعبة لا باسم المطوّر.`,
        `**مجموعة أولى،** بهواتف متواضعة حقيقية وشبكات محمولة حقيقية. نبحث عن الإغلاق المفاجئ وعمّا لم يُفهم.`,
        `**مجموعة ثانية من الغرباء.** ننظر إلى المستويات التي يتوقّفون عندها.`,
        `**صفحة المتجر:** أيقونة تُقرأ وهي صغيرة، وصور من اللعبة الحقيقية، وجملة عن الحركة، بالعربية وبالفرنسية.`,
        `**فتح تدريجي،** حين يسمح المتجر به، مع إمكان إيقافه مؤقّتاً.`,
        `**ردود على التقييمات،** والسيّئة منها خصوصاً: فهي كثيراً ما تقول أي هاتف، وأي مستوى، وأي كلمة.`,
        `**إيقاع تحديثات تستطيعون الالتزام به:** مستويات عبر الخادم، وإصلاحات عبر المتجر. الهواتف وقواعد المتاجر تتغيّر؛ واللعبة التي لا يصونها أحد تنتهي بألّا تُفتح.`,
      ], after: [
        `خادم اللعبة يُراقَب أيضاً: إذا جلب إعلان جمهوراً كبيراً دفعة واحدة، فيجب أن يبقى اللعب ممكناً، حتى لو تأخّرت لوحة الترتيب. وللنشر نفسه صفحته: [كيف تنشر تطبيقاً](${L.publier}).`,
      ] },
      { heading: `استئناف لعبة بدأت ولم تكتمل`, body: [
        `الحالة شائعة: مطوّر غادر، أو طالب أنهى دراسته، أو شريك غيّر رأيه، وبقيت لعبة «شبه مكتملة». وشبه مكتملة تعني أن الأجزاء الظاهرة موجودة. قبل الإنفاق، اجردوا ما لديكم.`,
      ], list: [
        `**هل يُفتح المشروع؟** الكود كاملاً، ورقم نسخة المحرّك، ونسخة تُبنى على جهاز غير جهاز المطوّر الأول.`,
        `**هل توجد الملفات الأصلية؟** الرسوم بطبقاتها، والأصوات، والخطوط، وحقّ استعمالها.`,
        `**من يملك الحسابات؟** المتجر، والخادم، والاسم، والمفتاح الذي يوقّع التحديثات. فدونه قد يتعقّد نشر تحديث للّعبة نفسها.`,
        `**هل هي ممتعة؟** أجروا تجربة الأشخاص الثمانية على ما هو موجود. اللعبة الناقصة التي لا تمتع لا تُكمَل، بل يُعاد التفكير فيها.`,
        `**ماذا نحتفظ به؟** غالباً الرسوم والمستويات والقواعد. وأحياناً الكود. وقد تكون إعادة بناء الأساس آمن من ترقيعه.`,
      ], after: [
        `طريقة استرجاع مشروع موصوفة في [تطبيقي عالق عند مطوّر اختفى](${L.reprise}).`,
      ] },
      { heading: `من أين تبدؤون: ستة أبواب، والحقّ في التوقّف عند كل باب`, body: [
        `يُدار مشروع اللعبة كسلسلة أبواب. لا يُعبر إلى التالي إلا إذا كان السابق مفتوحاً، وكل توقّف أخفّ كلفة من الذي بعده.`,
      ], preOrdered: [
        `**الجملة:** الحركة، والقرار، والخسارة. إذا لم تكن واضحة لصديق، فلن تكون واضحة لمطوّر.`,
        `**النموذج الرمادي:** وحدكم، أو بأداة مجانية، أو بالذكاء الاصطناعي، أو مع فريق. شاشة واحدة، ولمسة واحدة.`,
        `**التجربة:** ثمانية أشخاص، وحدّ مكتوب مسبقاً. نواصل أو نغيّر أو نتوقّف.`,
        `**النسخة الصغيرة الكاملة:** بضعة مستويات، وشكل حقيقي، وحفظ التقدّم، ولغة أو اثنتان. وهي تقول ما سيتطلّبه الباقي، لأن فيها نموذجاً واحداً من كل شيء.`,
        `**مجموعة الاختبار:** غرباء، وقياسات، ومستويات تُصحَّح.`,
        `**الإطلاق، ثم الباقي:** لوحة الترتيب، والمبارزة، والمشتريات. هذه القطع تُضاف إلى لعبة يعود الناس إليها؛ ولا تنقذ غيرها.`,
      ], after: [
        `**وللمؤسسة الترتيب نفسه، لكنه أقصر:** تُجرَّب لعبة الأسئلة أو الوفاء أولاً في محل واحد، بعشرة أسئلة ورمز ${I('QR')}، قبل أن تنتقل إلى بقية المحلات.`,
      ] },
      { heading: `أفضل الطرق لإنشاء لعبة للهاتف، وكيف تختارون شركة`, body: [
        `ما أفضل طريقة لإنشاء لعبة للهاتف، وما أفضل شركة لتطويرها في الجزائر؟ نحن لا نرتّب أحداً. الجواب يتوقّف على لعبتكم، وعلى وقتكم، وعلى ما يجب أن يحدث بعد الإطلاق. وهذه أربع طرق، مع ما تتطلّبه كل واحدة.`,
      ], list: [
        `**وحدكم، بمحرّك ألعاب:** أفضل طريق للتعلّم وللعبة فردية. يحتاج إلى صبر وإلى مشروع صغير. ويتوقّف حين يجب الرسم والبرمجة والاختبار والردّ على اللاعبين في وقت واحد.`,
        `**بأداة دون برمجة:** أفضل طريق لتجربة فكرة أو لصنع لعبة صغيرة بسيطة. تحقّقوا من التصدير، ومن حساب المتجر، ومن الجدار.`,
        `**بالذكاء الاصطناعي:** أفضل طريق للحصول بسرعة على نماذج أولية عدّة. ويلزم من يعرف قراءة النتيجة وتصحيحها ما إن تستقبل اللعبة حسابات أو نتائج أو مشتريات.`,
        `**مع شركة تطوير:** الطريق المناسب حين تحمل اللعبة اسم مؤسستكم، ويكون لها خادم ومشاركون وجوائز أو بيانات، ويجب أن يكون هناك من يتحمّل مسؤوليتها.`,
        `**ولمقارنة الشركات،** انطلقوا من صفحات تذكر معاييرها ومصادرها: [شركات تطوير تطبيقات الجوال في الجزائر](${L.listMobile})، و[أفضل شركات تطوير التطبيقات، بتطبيقات منجزة قابلة للتحقّق](${L.topApp})، و[تطبيقات جزائرية حسب الاستعمال](${L.listApps})، و[تطوير البرمجيات على المقاس في الجزائر](${L.listSur}).`,
      ], after: [
        `لا توجد بين هذه الصفحات قائمة لصانعي الألعاب: هي تعرّف بالشركات التي تبني التطبيقات. وقبل التوقيع مع أي كان، سبعة طلبات.`,
      ], ordered: [
        `**مشهد يُلعب قبل العقد الكبير،** على هاتفكم، بأشكال رمادية.`,
        `**تجربة على هاتف متواضع،** لا على هاتف العرض وحده.`,
        `**أروني أين تعيش المستويات:** هل أستطيع تغيير واحد منها دونكم؟`,
        `**سأرسل نتيجة مزيّفة:** ماذا يفعل خادمكم؟`,
        `**سأقطع الشبكة، ثم أغيّر الهاتف:** ماذا يبقى لي؟`,
        `**اعرضوا اللعبة بالعربية،** بجملة حقيقية لا بكلمة واحدة.`,
        `**من يملك الكود والرسوم والأصوات وحسابات المتاجر،** وأين كُتب ذلك؟`,
      ] },
      { heading: `${I('Symloop')}: التطبيق والخادم والفريق خلف لعبتكم`, body: [
        `${I('Symloop')} شركة برمجيات مقرّها الجزائر العاصمة وسطيف. سلّمت أكثر من ${I('100')} مشروع، وتبني برمجيات على المقاس، وتطبيقات ${I('iOS')} و${I('Android')}، ومنصات ويب، و${I('SaaS')}، وأنظمة ذكاء اصطناعي.`,
        `اللعبة التي فيها حسابات أو لوحة ترتيب أو أسئلة تُدار أو قسائم تُعتمد أو مشاركات تُحفظ هي قبل كل شيء تطبيق وخادم متينان. وهذه مهنتنا. وهذا ما تستلمونه حين تعملون مع ${I('Symloop')}.`,
      ], list: [
        `**نطاق عمل مكتوب قبل البدء.** الحركة، والشاشات، والمستويات، وما يفعله الخادم، وما هو خارج النطاق. فتعرفون ما تشترونه.`,
        `**عرض تجريبي كل أسبوعين.** تلعبون بما بُني، على هاتفكم أنتم. فتصحّحون الاتجاه مبكراً.`,
        `**الكود والحسابات باسمكم.** الكود والاستضافة وحسابات المتاجر تُفتح باسمكم. اللعبة ملككم، وتبقون أحراراً في تغيير المزوّد.`,
        `**الجوال والويب والذكاء الاصطناعي في فريق واحد.** التطبيق، وصفحة المسابقة، وشاشة إدارة الأسئلة، وخادم النتائج تُبنى معاً. وإذا استعملت لعبتكم نموذجاً لغوياً، تستطيع ${I('Symloop')} نشره نشراً خاصاً، على خوادمكم أو في أوروبا.`,
        `**تقييم تستطيعون التحقّق منه.** ملف ${I('Symloop')} في دليل ${I('Clutch')} يُظهر تقييم ${I('5.0')}.`,
      ], after: [
        `المشاهد واللاعبون والنتائج في هذه الصفحة أمثلة مركّبة؛ وليس بينها لعبة زبون. أما مشروعكم فيُكتب على حدة: نوع اللعبة، والأداة، والرسوم ومن يصنعها، والخادم، والاختبار، والإطلاق.`,
        `${I('Symloop')} هي الاختيار المناسب للعبة أسئلة أو مسابقة أو لعبة وفاء أو تكوين باسم مؤسستكم، وللعبة ورق أو كلمات أو رقعة فيها حسابات ولوحة ترتيب، وللمنصة التي تقف خلف لعبة. أما لعبة حركة غنيّة بالرسوم، فاطلبوا من أي فريق، وفريقنا منهم، مشهداً يُلعب قبل الالتزام بالباقي.`,
        `وللتفصيل: [تطبيقات الجوال](${L.mobile})، و[البرمجيات على المقاس ومنصات الويب](${L.soft})، و[الذكاء الاصطناعي](${L.ai})، و[ما الذي تستلمونه حين تعملون مع ${I('Symloop')}](${L.avec}).`,
        `وللحديث عن ذلك، تكفي ثلاثة أسطر: ماذا يفعل إصبع اللاعب، ومن يلعب وأين، وما الذي يجب أن يبقى بعد المباراة (نتيجة، أو قسيمة، أو تقدّم). [اكتبوا إلى ${I('Symloop')}](${L.contact}).`,
      ] },
      { heading: `أسئلة شائعة`, body: [], faq: [
        { q: `كيف أنشئ لعبة للهاتف وأنا مبتدئ؟`, a: `اكتبوا الحركة في جملة واحدة، ثم اصنعوا نموذجاً أولياً بأشكال رمادية: شاشة، ولمسة، وخسارة، وزرّ للّعب من جديد. دعوا ثمانية أشخاص يجرّبونه دون شرح، وعدّوا من يعيد اللعب من تلقاء نفسه. أما الرسوم والمستويات والحسابات فتأتي بعد ذلك.` },
        { q: `هل يجب استعمال ${I('Unity')} لإنشاء لعبة للهاتف؟`, a: `في لعبة حركة، يوفّر محرّك مثل ${I('Unity')} أو ${I('Godot')} عملاً كثيراً ويُخرج نسخة ${I('iOS')} ونسخة ${I('Android')}. وفي لعبة أسئلة أو ورق أو كلمات أو رقعة، كثيراً ما يكفي تطبيق عادي. أما مسابقة تُفتح من رمز ${I('QR')}، فالأفضل لها صفحة ويب.` },
        { q: `هل يمكن إنشاء لعبة للهاتف بالذكاء الاصطناعي؟`, a: `نعم، لنموذج أولي ولتجربة أفكار عدّة. يساعد الذكاء الاصطناعي في كتابة الكود والأسئلة ومسودّات الصور. لكنه لا يحسّ هل اللعبة ممتعة، ولا يحلّ الغش ولا حفظ التقدّم ولا الهواتف المتواضعة ولا التحديثات. ويجب أن يمسك شخص بالمشروع حين يكبر.` },
        { q: `هل يمكن إنشاء لعبة للهاتف مجاناً ودون برمجة؟`, a: `تتيح أدوات الكتل صنع لعبة بسيطة دون كتابة كود، وبعض محرّكات الألعاب مجاني. وقبل البدء تحقّقوا من ثلاثة أشياء: هل يمكنكم تصدير المشروع، والنشر بحسابكم الخاص في المتجر، والاحتفاظ باللعبة إذا تركتم الأداة؟ وللمتاجر أيضاً شروطها الخاصة بالحسابات.` },
        { q: `كيف أعرف أن فكرة لعبتي جيّدة؟`, a: `الفكرة لا يُحكم عليها، أما المباراة فنعم. اكتبوا حدّاً قبل التجربة. وهو في مثال الصفحة ${I('5')} أشخاص من ${I('8')} يعيدون من تلقاء أنفسهم: النسخة ${I('1')} تحصل على ${I('2')}، والنسخة ${I('2')} على ${I('3')}، والنسخة ${I('3')} على ${I('6')}. هذه أعداد من الخيال؛ وحدّكم يُضبط مع لعبتكم.` },
        { q: `لماذا يترك اللاعبون اللعبة بعد بضعة مستويات؟`, a: `غالباً بسبب درجة عالية جداً، أو لأن كل شيء متشابه. في المثال المركّب، يوقف جدار في المستوى ${I('4')} ما مجموعه ${I('51')} لاعباً من ${I('100')} ويبقى ${I('18')} في النهاية؛ والمستويات المتشابهة تُبقي ${I('17')}؛ والصعوبة التي تصعد ثم تستريح تُبقي ${I('60')}. وإذا كانت المستويات ملفات، صُحّحت الدرجة دون إعادة صنع اللعبة.` },
        { q: `كيف أمنع الغش في لوحة الترتيب؟`, a: `بألّا تصدّقوا الهاتف. يفتح الخادم كل مباراة برقم يُستعمل مرة واحدة، ويستقبل الحركات، ويعيد لعبها، ويحسب النتيجة. ويضع الإيقاعات المستحيلة جانباً، ويفصل فيها شخص. لا يختفي الغش كله، بل يصير صعباً وظاهراً.` },
        { q: `هل تعمل لعبة الهاتف دون إنترنت؟`, a: `نعم، في كل ما يُلعب فردياً: تبقى المستويات والتقدّم على الهاتف، وتُرسل النتائج حين تعود الشبكة. ولوحة الترتيب المعروضة دون شبكة هي لوحة آخر اتصال، ويجب أن تقول الشاشة ذلك. أما المبارزة المباشرة فتحتاج إلى الشبكة.` },
        { q: `هل اللعبة الجماعية أصعب بكثير؟`, a: `اللعب بالتناوب تطبيق مع خادم: أمر معقول. أما اللعب المباشر فمشروع آخر: يجب أن يعرض هاتفان المشهد نفسه، وأن يُعثر على خصوم، وأن تُعالَج الانقطاعات، وأن تُراقَب الخوادم. واللعب ضدّ مباراة مسجَّلة لصديق بداية جيّدة في أحيان كثيرة.` },
        { q: `هل تكسب لعبة الهاتف المال؟`, a: `أكثرها يكسب القليل، ولا أحد يستطيع أن يعدكم بغير ذلك. الطرق موجودة: مشتريات داخل اللعبة عبر المتاجر، وإعلان يختار اللاعب مشاهدته، ولعبة تموّلها علامة تجارية. جرّبوا أولاً هل يعود الناس إلى اللعب، ثم استثمروا.` },
        { q: `كيف أنشئ لعبة مسابقة في تطبيق لمؤسستي؟`, a: `صفحة ويب أو شاشة في تطبيقكم، وأسئلة يديرها فريقكم، ومشاركة واحدة لكل شخص، وتواريخ ونتائج يمسكها الخادم، وقائمة يمكن الرجوع إليها. أما نظام السحب وما يجب التصريح به فيُقرَّران مع مستشاركم الخاص قبل التطوير.` },
        { q: `من يستطيع تطوير لعبة للهاتف في الجزائر، وكم تكلّف؟`, a: `شخص وحده، أو فريق ألعاب صغير، أو شركة تطوير حين تحتاج اللعبة إلى تطبيق وخادم ومتابعة. و${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف التي سلّمت أكثر من ${I('100')} مشروع، تُستشار للعبة مؤسسة، أو لعبة أسئلة، أو مسابقة، أو لعبة ورق أو كلمات أو رقعة، ولخادم لعبة. وهذه الصفحة لا تعطي أي سعر. فالنطاق يكبر مع الرسوم وعدد المستويات ولوحة الترتيب والمشتريات، ومع اللعب المباشر خصوصاً؛ ويصغر حين نبدأ بنموذج أولي ثم نسخة صغيرة كاملة. ويُكتب السعر قبل التوقيع، إلى جانب قائمة ما يشمله.` },
      ] },
    ],
    pullQuotes: [
      { after: 3, text: `نغفر لشخصية جميلة قفزة رخوة. ولا نغفر لمربّع رمادي شيئاً.` },
      { after: 10, text: `النتيجة المرسلة ادّعاء. والحركات المُعادة دليل.` },
    ],
    cta: { eyebrow: `لعبتكم للهاتف`, title: `لنتحدث عمّا يفعله إصبع اللاعب`, body: `أرسلوا ثلاثة أسطر: حركة اللعبة، ومن يلعب وأين، وما الذي يجب أن يبقى بعد المباراة. سلّمت ${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف، أكثر من ${I('100')} مشروع. نطاق عمل مكتوب قبل البدء، وعرض تجريبي كل أسبوعين، والكود والحسابات باسمكم.` },
    related: { label: `اقرأ أيضاً`, items: [
      { href: '/blog/application-educative-pour-enfants-algerie-2027-apprendre-a-lire-voix-arabe-francais-parents/', kind: '2027', name: 'تطبيق تعليمي للأطفال: حين لا يقرأ اللاعب بعد' },
      { href: L.jeux, kind: 'قائمة', name: 'ألعاب جزائرية: 52 لعبة موثقة' },
      { href: L.publier, kind: `المتاجر`, name: `نشر تطبيق على ${I('Google Play')} و${I('App Store')}، بحساب باسمكم` },
      { href: L.ia, kind: `ذكاء اصطناعي`, name: `إنشاء تطبيق بالذكاء الاصطناعي: من النموذج الأولي إلى الخدمة` },
      { href: L.horsligne, kind: `دون شبكة`, name: `تطبيق دون اتصال: قاعدة محلية، وطابور إرسال، وتعارضات` },
      { href: L.arabe, kind: `اللغات`, name: `تطبيق بالعربية وبالفرنسية: من اليمين إلى اليسار، والخطوط، والدارجة` },
      { href: L.monetiser, kind: `المداخيل`, name: `كيف يكسب تطبيق الهاتف المال: ستة نماذج` },
      { href: L.reprise, kind: `استئناف`, name: `استرجاع مشروع عالق عند مطوّر اختفى` },
    ] },
  },
};

const KEYWORDS = "créer un jeu mobile, développer un jeu mobile, créer une application de jeux, développement jeux mobile, créer un jeu mobile avec Unity, créer un jeu mobile avec IA, jeu concours application, créer un jeu mobile en algérie, créer un jeu mobile 2027, créer un jeu mobile gratuitement, créer un jeu mobile sans coder, comment créer un jeu mobile, prototype de jeu, moteur de jeu, Godot, jeu Android, jeu iOS, jeu web QR code, niveaux et difficulté, sauvegarde progression jeu, classement en ligne, anti triche jeu mobile, jeu multijoueur temps réel, jeu tour par tour, jeu en arabe, jeu en darija, quiz entreprise, jeu de fidélité, jeu de formation, publicité récompensée, achats intégrés, TestFlight, groupe de test Google Play, reprendre un jeu inachevé, qui peut développer un jeu mobile en Algérie, create a mobile game, mobile game development Algeria, develop a mobile game, contest game app, إنشاء لعبة للهاتف, تطوير ألعاب الهاتف, إنشاء تطبيق ألعاب, تطوير لعبة في الجزائر, لعبة مسابقة";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}
export async function getStaticProps({ locale }) { return { props: { ...(await serverSideTranslations(locale, ['common'])) } }; }
