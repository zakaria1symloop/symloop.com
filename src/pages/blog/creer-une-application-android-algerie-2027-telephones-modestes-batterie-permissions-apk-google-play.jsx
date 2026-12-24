import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/creer-une-application-android-algerie-2027-telephones-modestes-batterie-permissions-apk-google-play.mjs';

const SLUG = 'creer-une-application-android-algerie-2027-telephones-modestes-batterie-permissions-apk-google-play';
const FIGURES = ['cinq', 'inventaire', 'tournee', 'permissions', 'chemins'];
const DATE = '2026-12-24';

const L = {
  mobile: '/services/mobile/',
  soft: '/services/software-engineering/',
  ai: '/services/ai/',
  contact: '/contact/',
  tech: '/tech-algerie/',
  topApp: '/top-entreprises-developpement-application-algerie/',
  listApp: '/entreprises-developpement-application-mobile-algerie/',
  freelance: '/freelance-algerie/',
  decisions: '/blog/creer-une-application-mobile-en-algerie-2027-sept-decisions-avant-janvier/',
  flutter: '/blog/flutter-ou-react-native-algerie-2027-natif-ou-multiplateforme-choisir-sans-etre-developpeur/',
  publier: '/blog/comment-publier-une-application-algerie-2027-google-play-app-store-compte-au-nom-de-l-entreprise-tests-revue-refus-huit-semaines/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  lente: '/blog/application-lente-reseau-faible-algerie-2027-ce-qu-on-construit-pour-qu-elle-soit-rapide-poids-des-ecrans-cache-pagination-index-mesure/',
  maj: '/blog/mettre-a-jour-une-application-mobile-sans-la-casser-algerie-2027-compatibilite-api-deploiement-progressif-mise-a-jour-forcee-correctif/',
  plante: '/blog/application-qui-plante-algerie-2027-pourquoi-elle-se-ferme-chez-vos-clients-rapports-de-plantage-taux-sans-plantage-telephones-modestes/',
  notif: '/blog/notifications-application-algerie-2027-push-sms-whatsapp-boite-in-app-quel-canal-pour-quel-message-pourquoi-elles-n-arrivent-pas-cout-par-envoi/',
  pwa: '/blog/pwa-ou-application-native-algerie-2027-quand-application-web-installable-suffit-quand-il-faut-les-stores/',
  arabe: '/blog/application-en-arabe-et-en-francais-algerie-2027-droite-a-gauche-chiffres-dates-polices-traductions-darija-ce-qu-on-construit/',
  imprimer: '/blog/imprimer-factures-tickets-etiquettes-depuis-votre-application-algerie-2027-pdf-bilingue-imprimante-thermique-numerotation/',
  nocode: '/blog/application-no-code-algerie-2027-creer-sans-coder-ce-qui-tient-ou-est-le-mur-sortir-vers-le-code/',
  ia: '/blog/creer-une-application-avec-ia-algerie-2027-mobile-claude-prototype-a-application-en-service/',
  iphone: '/blog/creer-une-application-iphone-algerie-2027-ecran-verrouille-widget-face-id-testflight-app-store/',
  securite: '/blog/comment-securiser-une-application-mobile-ou-web-en-algerie-2027-donnees-clients-acces-verifies-sur-le-serveur-mots-de-passe-haches-mises-a-jour/',
  societe: '/blog/societe-developpement-application-mobile-algerie-2027-comment-choisir-comptes-stores-tests-90-jours/',
  // official pages, read on 24 December 2026
  gVerif: 'https://developer.android.com/blog/posts/android-developer-verification-2027',
  gFaq: 'https://developer.android.com/developer-verification/guides/faq',
  gLoc: 'https://developer.android.com/develop/sensors-and-location/location/background',
  gPerm: 'https://developer.android.com/training/permissions/requesting',
  gTest: 'https://support.google.com/googleplay/android-developer/answer/14151465',
  gTarget: 'https://support.google.com/googleplay/android-developer/answer/11926878',
  gSign: 'https://developer.android.com/studio/publish/app-signing',
};

const CONTENT = {
  fr: {
    kind: 'Application Android · Téléphones modestes, batterie, permissions, stockage, APK, Google Play, essais · Algérie et diaspora · 2027',
    title: 'Créer une application Android en Algérie (2027) : téléphones modestes, batterie, permissions, APK ou Google Play',
    dek: 'Créer une application Android, ce n’est pas la faire marcher sur un téléphone. C’est la faire marcher sur ceux que les gens ont vraiment dans la main : un peu vieux, presque pleins, écran éteint, texte agrandi. Cette page suit des collecteurs de lait, du premier essai au bureau jusqu’à la route à 5 h 40. Elle dit aussi quand une simple page web suffit.',
    publishedAt: 'Décembre 2026', readTime: '22 min de lecture', author: 'Symloop', about: ['Créer une application Android', 'Développement d’application Android', 'Permissions Android', 'Batterie et arrière-plan', 'Fichier APK et Google Play', 'Version minimale d’Android', 'Essais sur de vrais téléphones', 'Signature d’une application', 'Kotlin, Flutter, no-code et IA'],
    intro: [
      `**Créer une application Android, c’est la construire pour les téléphones que les gens tiennent vraiment, et non pour « Android » en général.** Le même fichier peut être parfait sur un appareil récent et inutilisable sur un autre. Cette différence se prépare avant le code.`,
      `Vous dirigez peut-être une entreprise, et vous voulez une application pour vos équipes ou vos clients. Ou vous avez une idée à lancer. Ou bien vous avez déjà un fichier APK, fait avec un tutoriel, un outil sans code ou une IA. Il marche chez vous, et pas chez les autres. Cette page est écrite pour vous trois.`,
      `**Ce que cette page ne fait pas.** Elle ne donne ni prix, ni délai, ni conseil juridique. La laiterie, ses collecteurs, leurs téléphones et leurs mesures sont des exemples construits. Les règles d’Android et de Google Play viennent de pages officielles, lues en décembre 2026.`,
    ],
    sections: [
      { heading: '5 h 40, cinq téléphones, cinq résultats', body: [
        `Voici une scène construite pour l’exemple. Une laiterie envoie 14 collecteurs chez les éleveurs avant l’aube. Chacun vient avec son propre téléphone Android. L’application est simple : choisir la ferme, noter les litres, prendre le bidon en photo, garder la preuve du passage.`,
        `Au bureau, le directeur l’essaie sur son téléphone récent. Tout est parfait. Le lendemain à 5 h 40, sur la route, cinq collecteurs ont cinq problèmes. **Choisissez un téléphone, et regardez ce qui lui arrive.**`,
      ], visual: 'cinq', after: [
        `Personne n’a mal travaillé. L’application n’a pas changé entre le bureau et la ferme. **C’est le téléphone qui a changé, et personne ne l’avait regardé.** « Ça marche sur mon téléphone » est une phrase vraie. Elle ne parle que d’un téléphone.`,
        `Gardez ces cinq appareils en tête : le plein, l’éteint, le muet, l’ancien et l’agrandi. Chaque partie de cette page en répare un.`,
      ] },
      { heading: 'De quoi est faite une application Android', body: [
        `On parle de « l’application » comme d’une seule chose. Il y en a trois, et il faut les trois pour que les litres notés à la ferme arrivent au bureau.`,
      ], list: [
        `**La partie sur le téléphone.** Les écrans, l’appareil photo, et une petite réserve de données pour travailler sans réseau. C’est elle que l’on installe, sous la forme d’un fichier.`,
        `**Le serveur.** Un ordinateur toujours allumé. Il vérifie qui parle, applique vos règles et reçoit les envois de tous.`,
        `**La base de données.** La mémoire commune : les fermes, les tournées, les litres, les photos.`,
      ], after: [
        `Il s’ajoute presque toujours un écran pour le bureau, ouvert dans un navigateur, où quelqu’un regarde les tournées et change une route.`,
        `**Pourquoi le savoir ?** Parce que beaucoup de tutoriels et d’outils d’IA ne donnent que la première partie. L’écran est beau, la photo se prend, et rien n’arrive nulle part. Si votre APK garde tout dans un seul téléphone, il vous manque deux morceaux sur trois. Pour les autres choix de départ, lisez [les sept décisions avant de créer une application mobile](${L.decisions}).`,
      ] },
      { heading: 'Écrire les vrais téléphones avant d’écrire le code', body: [
        `C’est le document le plus utile du projet, et il tient sur une page. Faites le tour de l’équipe et remplissez une ligne par appareil. Tout se lit dans les réglages du téléphone.`,
      ], preOrdered: [
        `**Le modèle,** tel qu’il est écrit dans « À propos du téléphone ».`,
        `**La version d’Android.** Un nombre : 8, 11, 13…`,
        `**La mémoire vive.** Elle décide si l’application reste ouverte quand on passe à l’appareil photo.`,
        `**La place libre.** Pas la place totale : ce qui reste ce matin.`,
        `**À qui est le téléphone.** À l’entreprise, ou à la personne ? Vous n’avez pas les mêmes droits sur les deux.`,
        `**La langue** et le clavier utilisés.`,
        `**La taille du texte.** Normale, ou agrandie ?`,
        `**Le lieu d’usage.** Dans un camion, avec des gants, la nuit, sous la pluie.`,
      ], after: [
        `**Et si l’application est pour vos clients ?** Vous ne pouvez pas aller voir chaque téléphone. Demandez à vingt vrais clients de vous lire deux lignes de leurs réglages. Regardez aussi les statistiques de votre site : elles disent souvent quelles versions d’Android le visitent. Une petite liste vraie vaut mieux qu’une grande supposition.`,
        `Dans l’exemple construit, l’inventaire donne 14 téléphones, 9 versions différentes d’Android, trois appareils presque pleins et deux avec le texte agrandi. Le téléphone du directeur ne ressemble à aucun d’eux.`,
      ] },
      { heading: 'La plus ancienne version que vous acceptez', body: [
        `Chaque application déclare une version minimale. En dessous, elle ne s’installe pas. C’est un choix d’entreprise avant d’être un choix technique : il dit qui reste dehors.`,
        `**Déplacez la limite, et regardez qui entre dans le tiroir.** Les 14 téléphones de l’exemple sont rangés par version.`,
      ], visual: 'inventaire', after: [
        `Dans l’exemple construit, accepter Android 8 fait entrer les 14 téléphones. Il faut alors essayer 9 versions, avec 6 gestes chacune : 54 essais à chaque mise à jour. À partir d’Android 10, il reste 12 téléphones, 7 versions et 42 essais. À partir d’Android 13, la moitié de l’équipe est dehors : 7 téléphones, 4 versions, 24 essais.`,
        `**Descendre a un prix, monter aussi.** Une version ancienne demande des chemins de secours pour les fonctions qu’elle ne connaît pas. C’est ce qui a fermé l’écran du téléphone « ancien ». Une version récente simplifie le travail, mais laisse des gens au bord de la route.`,
        `**Une troisième réponse existe.** Deux téléphones trop anciens ? L’entreprise peut prêter deux appareils. C’est parfois plus simple que de porter deux vieilles versions pendant toute la vie de l’application.`,
        `**Ne confondez pas avec la version visée.** Google Play demande aussi que l’application soit préparée pour une version récente. Depuis le 31 août 2026, les nouvelles applications et les mises à jour doivent [viser Android 16](${L.gTarget}). Viser Android 16 n’empêche pas d’accepter Android 10 : ce sont deux réglages différents.`,
      ] },
      { heading: 'Mémoire et stockage : le téléphone plein', body: [
        `Un téléphone de travail contient surtout la vie de son propriétaire : photos, vidéos, messages. Votre application arrive dans une maison déjà meublée. Elle doit prendre peu de place, et prévenir avant qu’il n’y en ait plus.`,
      ], ordered: [
        `**Réduire la photo dès la prise.** Dans l’exemple construit, 24 fermes à 4 Mo par photo font 96 Mo par jour. Réduites à 0,3 Mo, les mêmes photos font 7,2 Mo, et le numéro du bidon se lit encore.`,
        `**Vérifier la place avant le départ.** « Il manque de la place pour la tournée de ce matin » est un message utile à 5 h. À 5 h 40, c’est trop tard.`,
        `**Dire quand un enregistrement échoue.** Une photo perdue en silence est pire qu’une photo refusée.`,
        `**Effacer après, jamais avant.** La photo quitte le téléphone quand le serveur a confirmé qu’il l’a reçue.`,
        `**Survivre à la mémoire courte.** Quand l’appareil photo s’ouvre, un téléphone modeste peut fermer votre application derrière lui. Au retour, la ferme et les litres déjà tapés doivent être encore là.`,
        `**Prévenir avant de désinstaller.** Désinstaller une application efface ses fichiers privés. Si trois photos attendent encore, l’écran doit le dire en clair.`,
      ], after: [
        `Le téléphone qui travaille sans réseau est un sujet à lui seul. Nous l’avons traité dans [application hors ligne et synchronisation](${L.horsligne}). Pour les écrans trop lourds, voyez [une application rapide sur un réseau faible](${L.lente}).`,
      ] },
      { heading: 'Écran éteint : ce qu’Android laisse faire', body: [
        `Le collecteur range son téléphone dans sa poche. Il pense que l’application continue. Android, lui, protège la batterie. Il a raison, et vos collecteurs seraient les premiers à se plaindre du contraire.`,
      ], list: [
        `**La position en arrière-plan est limitée.** Depuis Android 8, une application qui n’est plus à l’écran ne reçoit la position que [quelques fois par heure](${L.gLoc}). C’est le trou du téléphone « éteint ».`,
        `**Un téléphone posé s’endort.** Débranché, immobile, écran éteint, il coupe le réseau des applications et repousse leurs tâches. Il leur ouvre de temps en temps une courte fenêtre.`,
        `**Le fabricant ajoute parfois ses propres économies.** Selon la marque et le modèle, un réglage de batterie peut arrêter une application plus tôt. Il change d’un téléphone à l’autre : seul un essai sur l’appareil le montre.`,
      ], after: [
        `**Il existe deux façons honnêtes de travailler écran éteint.** La première est un service déclaré, avec une notification qui reste visible : « Tournée en cours ». On le lance pendant que l’application est à l’écran, au bouton « Commencer la tournée », et il s’arrête au bouton « Terminer ». Le collecteur sait qu’il est suivi, et quand il ne l’est plus.`,
        `La seconde est le travail remis à plus tard. L’envoi des photos n’a pas besoin de partir à la seconde. On le confie au système, qui le fera quand il y aura du réseau, même après un redémarrage.`,
        `**Méfiez-vous de la solution magique.** « Désactivez l’économie de batterie » peut aider sur un appareil de l’entreprise. Demandée à des clients, c’est une mauvaise habitude, et Google Play encadre cette demande. Suivre quelqu’un en silence n’est pas une solution du tout.`,
      ] },
      { heading: 'Faut-il tout enregistrer ? Le calcul de la batterie', body: [
        `Avant de choisir une technique, posez la question du métier : que voulez-vous prouver ? Pour la laiterie, ce n’est pas la forme de la route. C’est le passage à chaque ferme.`,
        `**Allongez la tournée, et comparez les deux façons.**`,
      ], visual: 'tournee', after: [
        `Dans l’exemple construit, chaque téléphone part à 5 h avec 80 % de batterie. Seul, il en perd 4 points par heure. Enregistrer toujours en coûte 6 de plus, enregistrer à chaque ferme en coûte 1. Après 6 heures : 80 − 10 × 6 = 20 % d’un côté, 80 − 5 × 6 = 50 % de l’autre.`,
        `Le premier a gardé 360 points, le second 24. Il y avait 24 fermes. **Les 24 points prouvent les 24 passages. Les 336 autres racontent la route entre les fermes, et personne ne les lira.** Au bout de huit heures, le premier téléphone s’éteint. Il emporte aussi les appels.`,
        `**Quand faut-il enregistrer toujours ?** Quand quelqu’un regarde la carte en direct pour décider : envoyer le camion le plus proche, prévenir un éleveur. C’est alors un vrai besoin, et il mérite un chargeur dans le camion. Ces taux sont inventés : mesurez les vôtres, une matinée entière, sur le téléphone le plus fatigué.`,
      ] },
      { heading: 'Les permissions : demander au bon moment, vivre avec un non', body: [
        `Au premier lancement, une application mal pensée ouvre quatre fenêtres d’affilée : photo, position, notifications, fichiers. La personne refuse tout, ou accepte tout sans lire. Les deux sont mauvais.`,
        `**Ouvrez et fermez les robinets.** Chaque bidon est un travail du collecteur. Aucun ne doit rester vide.`,
      ], visual: 'permissions', after: [
        `Dans l’exemple construit, un refus ouvre un détour. Sans position, le collecteur choisit la ferme dans une liste. Sans appareil photo, il tape le numéro du bidon. Le travail est un peu plus long, et il est fait. Pour joindre une ancienne photo, aucune permission n’est utile : le sélecteur du système laisse choisir une image, et l’application ne voit que celle-là.`,
      ], ordered: [
        `**Demander au moment du geste.** L’appareil photo se demande quand on touche « Photo du bidon », pas à l’ouverture.`,
        `**Expliquer avant, en une phrase.** « La position prouve votre passage à la ferme. Elle s’arrête quand vous terminez la tournée. »`,
        `**Ne pas insister.** Après [plus d’un refus](${L.gPerm}), Android n’affiche plus la fenêtre. Une demande gâchée au premier jour est difficile à rattraper.`,
        `**Prévoir « seulement cette fois ».** Pour la position et l’appareil photo, la personne peut accepter une seule fois. L’application redemandera demain, et c’est normal.`,
        `**Se souvenir des saisons.** Une application inutilisée pendant quelques mois peut perdre ses permissions. Un collecteur saisonnier devra les redonner.`,
        `**Traiter les notifications à part.** Depuis Android 13, elles sont coupées sur une application neuve tant que la personne n’a pas dit oui. Une route changée doit donc aussi se voir à l’ouverture.`,
      ] },
      { heading: 'L’écran : petit, agrandi, en arabe, avec des gants, au soleil', body: [
        `La maquette a été dessinée sur un grand écran, dans une pièce calme. Voici la vraie vie d’un écran.`,
      ], list: [
        `**Le grand texte.** Depuis Android 14, le texte peut être agrandi jusqu’à 200 %. Faites l’essai avec le maximum. Si le bouton « Valider » disparaît, l’écran doit défiler et le bouton rester en bas, toujours visible.`,
        `**Le petit écran.** Une information par ligne, un geste par écran. Ce qui ne tient pas n’est peut-être pas nécessaire.`,
        `**L’arabe.** Le sens de lecture change, les flèches aussi. Les litres, les heures et le code d’une ferme gardent leur sens. Le détail est dans [une application en arabe et en français](${L.arabe}).`,
        `**Les gants et les mains mouillées.** De gros boutons, bien séparés. Un pavé de chiffres plutôt que le clavier complet.`,
        `**Le soleil et la nuit.** Un fort contraste, et rien d’important en gris clair. À 5 h 40, un fond sombre évite d’éblouir ; à midi, c’est l’inverse.`,
        `**Une seule main.** L’autre tient le bidon. Le bouton principal se trouve sous le pouce.`,
      ], after: [
        `**L’essai le plus simple :** donnez le téléphone à la personne, dehors, et taisez-vous. Là où elle s’arrête, l’écran est à refaire.`,
      ] },
      { heading: 'Appareil photo, imprimante, balance, NFC : le téléphone et ses voisins', body: [
        `C’est la bonne raison de faire une vraie application : elle parle aux objets. Chaque objet ajoute aussi une panne possible.`,
      ], list: [
        `**L’appareil photo.** Prévoyez l’obscurité, la buée et la photo floue. Montrez-la aussitôt, avec un seul bouton : « Refaire ».`,
        `**L’imprimante Bluetooth.** Le ticket remis à l’éleveur le rassure. Depuis Android 12, l’application demande la permission « appareils à proximité ». Sur les versions plus anciennes, chercher un appareil passe par la permission de position. Voyez [imprimer depuis votre application](${L.imprimer}).`,
        `**La balance.** Chaque modèle parle sa langue. Demandez son document technique avant de promettre une liaison. Et gardez la saisie à la main : une balance tombe en panne le jour le plus chargé.`,
        `**Le NFC.** On approche le téléphone d’une étiquette collée à l’entrée de la ferme, et le passage est noté. Mais tous les téléphones n’ont pas cette puce. L’inventaire vous le dira.`,
      ], after: [
        `**La règle :** aucun accessoire n’est obligatoire pour finir la tournée. S’il manque, on tape, on note pourquoi, et l’on continue.`,
      ] },
      { heading: 'Google Play, équipe seulement ou fichier APK', body: [
        `L’application est prête. Comment arrive-t-elle sur les 14 téléphones, et surtout, comment arrive la correction de la semaine suivante ? **Choisissez une route.**`,
      ], visual: 'chemins', after: [
        `**Google Play, ouvert à tous.** C’est la route des clients. Le store sert à chaque téléphone un fichier adapté, propose les mises à jour et rassure. En échange, il y a une fiche, des règles et un contrôle. Les comptes personnels de développeur créés après le 13 novembre 2023 doivent d’abord faire un essai fermé : [au moins 12 testeurs, inscrits 14 jours sans interruption](${L.gTest}). Les étapes, les refus et les comptes sont dans [comment publier une application](${L.publier}).`,
        `**Équipe seulement.** Google Play permet aussi un groupe fermé : un essai interne, jusqu’à 100 personnes, ou une application privée réservée à une organisation, en général avec un outil qui gère les téléphones. La mise à jour voyage encore par le store. Pour 14 collecteurs, c’est souvent la route la plus calme.`,
        `**Le fichier APK remis directement.** On envoie un lien ou un fichier. C’est rapide, et parfait pour un essai. Mais chaque personne doit autoriser la source, installer, puis recommencer à chaque version. Au bout d’un moment, cinq versions différentes roulent sur les routes. Si vous choisissez cette voie, l’application doit afficher sa version, vérifier s’il en existe une plus récente, et le dire.`,
        `**Une question de confiance, aussi.** Un client à qui l’on demande d’installer un fichier reçu par message a raison d’hésiter. Pour le public, préférez un store. Pour faire vivre les versions, lisez [mettre à jour une application sans la casser](${L.maj}).`,
      ] },
      { heading: 'APK hors de Google Play : ce qui change avec la vérification des développeurs', body: [
        `Une règle nouvelle concerne les applications installées en dehors de Google Play. Voici ce que disent les pages officielles, lues le 24 décembre 2026.`,
      ], list: [
        `**Le principe.** Sur les téléphones Android certifiés, une application devra être rattachée à un développeur dont l’identité a été vérifiée. Cela vaut à partir d’Android 8.`,
        `**Ce qui est déjà en place.** Depuis le 30 septembre 2026, au Brésil, en Indonésie, à Singapour et en Thaïlande, pour les stores participants.`,
        `**La suite.** Le [billet officiel du 19 novembre 2026](${L.gVerif}) annonce un déploiement mondial à partir de janvier 2027, avec sept distributeurs dont Google Play. Il doit s’étendre peu à peu à tous les pays et à toutes les sources d’installation, en plusieurs mois.`,
        `**Sans enregistrement.** Une application non enregistrée pourra encore s’installer, par une procédure pour utilisateurs avertis qui impose [un jour d’attente la première fois](${L.gFaq}). Ce n’est pas réaliste pour une équipe ou des clients.`,
        `**Une exception utile.** Les applications distribuées par le store interne d’une organisation, sur des téléphones qu’elle gère, n’ont pas à passer cette vérification.`,
      ], after: [
        `**Et en Algérie ?** Nous n’avons trouvé, sur ces pages, aucune date propre à l’Algérie. Ne comptez ni sur une exception, ni sur un jour précis : relisez la page officielle avant de distribuer un APK. Le geste prudent est le même partout : ouvrir le compte au nom de l’entreprise, faire vérifier son identité, et enregistrer l’application avec sa clé.`,
      ] },
      { heading: 'La clé de signature et les comptes : à votre nom', body: [
        `Chaque application Android est signée avec une clé, un petit fichier secret. Le téléphone n’accepte une mise à jour que si elle porte la même signature. C’est ce qui empêche un inconnu de remplacer votre application par la sienne.`,
      ], ordered: [
        `**Clé perdue, application figée.** Sans cette clé, on ne peut plus [mettre à jour la même application](${L.gSign}). Il faut en publier une autre, et demander à chacun de réinstaller.`,
        `**Sur Google Play, la clé finale est gardée par Google.** Votre équipe garde une clé d’envoi, qui peut être remplacée si elle est perdue. Pour un APK remis directement, vous gardez tout vous-même : deux copies, deux lieux.`,
        `**Le nom technique est définitif.** Il ressemble à « dz.votreentreprise.collecte ». Sur Google Play, il ne se change pas et ne se réutilise pas. N’y mettez pas le nom du prestataire.`,
        `**Quatre accès chez vous :** le compte développeur, la clé, le code, le serveur avec sa base. Ouverts avec une adresse de l’entreprise.`,
      ], after: [
        `**L’essai à faire aujourd’hui :** connectez-vous vous-même à chacun. Si vous devez appeler quelqu’un pour le faire, vous savez quoi régler en premier. Pour la protection des données, lisez [comment sécuriser une application](${L.securite}).`,
      ] },
      { heading: 'Les essais : un tiroir de vrais téléphones et une matinée de ferme', body: [
        `Un simulateur sur ordinateur est utile au développeur. Il ne connaît ni la batterie fatiguée, ni la buée, ni le réglage oublié du fabricant. Il faut de vrais appareils : **un tiroir** avec les cas de votre inventaire. Un ancien, un presque plein, un avec le texte agrandi.`,
        `Voici les 6 gestes de l’exemple. On les refait sur chaque version acceptée.`,
      ], preOrdered: [
        `Installer, ou mettre à jour par-dessus l’ancienne version, sans rien perdre.`,
        `Prendre une photo quand il ne reste presque plus de place.`,
        `Éteindre l’écran, attendre une heure, puis regarder les points gardés.`,
        `Refuser toutes les permissions, et finir quand même une collecte.`,
        `Mettre le texte au maximum, en arabe puis en français.`,
        `Passer en mode avion, travailler, et vérifier l’envoi au retour du réseau.`,
      ], after: [
        `**Ensuite, la matinée de ferme.** Une personne de l’équipe qui construit monte dans le camion à 5 h. Elle n’explique rien, elle regarde. Aucune réunion ne remplace ce trajet.`,
        `**Après le lancement, les rapports de plantage.** L’application envoie elle-même un rapport quand elle se ferme : la version, le modèle, l’écran. Sans lui, vous saurez seulement que « ça ne marche pas ». Comment les lire et quoi corriger d’abord : [application qui plante chez vos clients](${L.plante}).`,
      ] },
      { heading: 'Kotlin, Flutter, no-code ou IA : à quoi sert chacun', body: [
        `Il n’y a pas de camp à choisir. La bonne question n’est pas « quel est le meilleur outil ? », mais « lequel tient sur mes 14 téléphones, et qui saura l’entretenir ? ».`,
      ], list: [
        `**Kotlin ou Java, le développement Android direct.** L’accès le plus court au téléphone : batterie, Bluetooth, NFC, nouveautés du système. Il ne sert qu’à Android.`,
        `**Flutter ou React Native, un code pour Android et iPhone.** Un bon choix pour la plupart des applications d’entreprise. Les écrans se partagent ; les parties proches du téléphone demandent encore un travail propre à chaque système. Notre comparaison : [Flutter ou React Native](${L.flutter}).`,
        `**Le no-code.** Rapide pour montrer un écran, une liste, un formulaire. Vérifiez tôt le travail écran éteint, l’imprimante et la taille du fichier : c’est là qu’il s’arrête le plus souvent. Voyez [ce qui tient en no-code](${L.nocode}).`,
        `**L’IA.** On peut créer une application Android avec l’IA, et obtenir un premier APK étonnant. Faites-lui passer les 6 gestes de la section précédente. Elle est aussi une bonne aide pour écrire les essais. La suite est dans [du prototype IA à l’application en service](${L.ia}).`,
      ], after: [
        `**Bloqué avec un APK qui marche chez vous ?** Ne jetez rien. Notez les téléphones où il échoue et ce que chacun faisait. Demandez ensuite trois choses à la personne qui reprend : où vont les données, qui a la clé, et quelle version minimale est déclarée. Ces trois réponses disent s’il faut réparer ou recommencer une partie.`,
      ] },
      { heading: 'Créer une application Android gratuitement : jusqu’où ?', body: [
        `Les outils officiels sont gratuits, et il en existe de très bons autour. Pour apprendre, ou pour essayer une idée sur votre propre téléphone, vous pouvez aller loin sans rien dépenser. **La limite n’est pas l’écran, c’est la vie de l’application.**`,
      ], list: [
        `**Le serveur** doit rester allumé, même à 5 h 40.`,
        `**Les comptes** pour distribuer peuvent demander des frais et des justificatifs. Lisez la page officielle du jour.`,
        `**Les vrais téléphones** pour les essais.`,
        `**Les mises à jour,** même si vous ne changez rien : Android évolue, et le store relève chaque année la version à viser.`,
        `**Quelqu’un qui répond** quand un collecteur appelle avant l’aube.`,
      ], after: [
        `Regardez aussi ce que les constructeurs d’applications « gratuits » gardent pour eux : leur logo, une limite d’utilisateurs, ou l’impossibilité de reprendre le code. Cette page ne donne pas de prix, car ils dépendent de votre projet.`,
      ] },
      { heading: 'Android d’abord, puis iPhone, ou les deux ?', body: [
        `La réponse est dans votre inventaire, pas dans une opinion.`,
      ], list: [
        `**Android d’abord** si l’équipe n’a que des téléphones Android, ou si l’application doit parler à une balance ou à une imprimante déjà choisie. On apprend sur un seul système, puis on élargit.`,
        `**Les deux dès le départ** si l’application est pour vos clients, en Algérie ou à l’étranger, et que votre liste montre les deux. Une seule famille d’utilisateurs oubliée se plaint plus fort que l’autre ne remercie.`,
        `**iPhone d’abord** est rare pour une équipe de terrain, et possible pour un public précis. Vérifiez-le auprès de vingt vraies personnes.`,
      ], after: [
        `**Le même serveur sert aux deux.** Si la partie commune est bien construite, ajouter l’iPhone plus tard ne change ni la base, ni les règles, ni l’écran du bureau. Il restera une autre signature, un autre store et une autre série d’essais.`,
      ] },
      { heading: 'La première version, avec une preuve à chaque étape', body: [
        `Une étape est finie quand on peut le montrer sur un vrai téléphone, dehors. Pas quand quelqu’un dit qu’elle l’est.`,
      ], preOrdered: [
        `**L’inventaire et la version minimale.** Preuve : une page signée par la personne qui dirige les tournées.`,
        `**Une collecte complète :** choisir la ferme, noter les litres, prendre la photo, envoyer. Preuve : le bureau voit les litres et la photo d’un vrai bidon.`,
        `**La même chose sans réseau.** Preuve : trois fermes en mode avion, puis trois lignes au bureau, sans doublon.`,
        `**Les cinq téléphones de 5 h 40.** Preuve : chacun finit une tournée, celui qui est plein et celui qui refuse tout compris.`,
        `**La route changée par le bureau.** Preuve : le bureau sait qui l’a lue.`,
        `**Une mise à jour en pleine semaine.** Preuve : les 14 téléphones sont à la nouvelle version, et aucune collecte n’a disparu.`,
      ], after: [
        `**Ce qui attend.** Les statistiques, la carte en direct, l’iPhone, l’espace des éleveurs. **Peut-être jamais :** un changement de couleurs, une messagerie de plus, un jeu de points. Commencez avec deux collecteurs volontaires, pas avec les 14.`,
      ] },
      { heading: 'Quand vous n’avez pas besoin d’une application Android', body: [
        `C’est une bonne nouvelle quand c’est le cas. Une application installée se justifie par le téléphone lui-même. Sinon, il y a plus simple.`,
      ], list: [
        `**Un formulaire partagé suffit** si trois personnes envoient quelques lignes par jour, avec du réseau.`,
        `**Une page web suffit** si l’on consulte, commande ou remplit un écran de temps en temps. Rien à installer, rien à mettre à jour, et l’iPhone est compris.`,
        `**Une application web installable suffit souvent** pour une icône et un peu de travail hors ligne. Nous comparons les deux dans [PWA ou application native](${L.pwa}).`,
        `**Un message suffit** si le vrai besoin est de prévenir. Le choix du canal est dans [notifications, SMS ou WhatsApp](${L.notif}).`,
        `**Un outil existant suffit** si votre métier ressemble à celui de tout le monde.`,
      ], after: [
        `**Le test en une phrase :** « Nous avons besoin d’une application installée parce que le téléphone doit… » Travailler toute la matinée sans réseau, garder la position écran éteint, parler à une imprimante, lire une étiquette. Si vous ne trouvez pas la fin de la phrase, commencez par une page web.`,
      ] },
      { heading: 'Une page à écrire avant de demander un devis', body: [
        `Avec cette page, plusieurs sociétés répondent à la même question, et leurs réponses se comparent.`,
      ], preOrdered: [
        `**Le travail,** en une phrase, avec le verbe : « Le collecteur prouve son passage et note les litres. »`,
        `**L’inventaire des téléphones,** même incomplet.`,
        `**La version minimale** que vous souhaitez, et qui resterait dehors.`,
        `**Le lieu et l’heure :** nuit, froid, gants, réseau absent sur quelle partie de la route.`,
        `**Ce que le téléphone doit faire :** photo, position, impression, balance, étiquette. Et ce qui se passe s’il ne peut pas.`,
        `**Ce qui doit continuer écran éteint,** et ce que cela prouve.`,
        `**La route de distribution :** public, équipe, ou fichier.`,
        `**Les langues,** et les logiciels à relier.`,
        `**La pire matinée** que vous avez vécue. Racontez-la comme elle s’est passée.`,
      ] },
      { heading: 'Les meilleures entreprises pour développer une application Android en Algérie', body: [
        `Cette page ne classe personne. Elle vous donne des listes qui citent leurs sources, puis les mêmes questions pour tout le monde.`,
      ], list: [
        `**Où chercher :** les [entreprises de développement d’application en Algérie](${L.topApp}), l’[annuaire des développeurs d’applications mobiles](${L.listApp}), les [plateformes pour trouver un freelance en Algérie](${L.freelance}) et [toutes nos listes de la tech algérienne](${L.tech}).`,
        `**Société ou développeur seul ?** Un bon développeur d’application Android seul convient à un petit outil bien défini. Quand il faut aussi le serveur, l’écran du bureau, les essais et quelqu’un au téléphone après, une équipe est plus sûre. Pour aller plus loin : [comment choisir une société d’application mobile](${L.societe}).`,
      ], after: [
        `Voici sept questions à poser à chaque société, la nôtre comprise.`,
      ], ordered: [
        `**« Sur quels téléphones allez-vous essayer, et qui les fournit ? »** Une bonne réponse commence par votre inventaire.`,
        `**« Quelle version minimale conseillez-vous, et qui reste dehors ? »**`,
        `**« Que fait l’application quand l’écran s’éteint ? »** Attendez une phrase simple, et une notification visible.`,
        `**« Montrez-moi l’application avec toutes les permissions refusées. »**`,
        `**« Comment la correction de mardi arrive-t-elle sur le dernier téléphone ? »**`,
        `**« À quel nom sont la clé, le compte développeur et le code ? »** Au vôtre, et c’est écrit.`,
        `**« Que se passe-t-il pour un APK distribué hors de Google Play en 2027 ? »** La société doit connaître la page officielle, et dire ce qu’elle ne sait pas encore.`,
      ] },
      { heading: 'Symloop : une application pour les téléphones de vos équipes', body: [
        `Symloop est une société de logiciel à Alger et à Sétif. Plus de 100 projets livrés. Elle construit des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA.`,
        `Une application réussie se reconnaît sur la route, pas en réunion. Voici ce que vous recevez avec nous.`,
      ], list: [
        `**Un périmètre écrit avant de commencer.** Les téléphones visés, la version minimale, ce qui marche écran éteint, et ce qui reste dehors.`,
        `**Une démonstration toutes les deux semaines.** Venez avec le téléphone le plus ancien de l’équipe, et essayez vous-même.`,
        `**Le code et les comptes à votre nom.** Compte développeur, code et serveur vous appartiennent.`,
        `**Le téléphone, le serveur et l’écran du bureau sous un même toit.** Les trois morceaux se parlent dès le départ.`,
        `**Une IA privée, si elle vous sert,** sur vos serveurs ou en Europe. Par exemple pour lire un numéro sur une photo.`,
        `**Un avis extérieur à consulter :** Symloop est notée 5,0 sur Clutch.`,
      ], after: [
        `La laiterie de cette page est inventée ; elle ne décrit aucun client. Mais si vous connaissez ce matin où l’application marche au bureau et pas sur la route, Symloop est l’équipe à qui en parler.`,
        `Pour aller plus loin : [applications iOS et Android](${L.mobile}), [logiciels sur mesure](${L.soft}) et [intelligence artificielle](${L.ai}). Et pour nous raconter votre 5 h 40 : [écrire à Symloop](${L.contact}).`,
      ] },
      { heading: 'Questions fréquentes', body: [], faq: [
        { q: 'Comment créer une application Android ?', a: `Écrivez d’abord le travail à faire et la liste des vrais téléphones. Choisissez la version minimale d’Android, puis construisez une seule action complète, du téléphone au serveur. Essayez-la sur un appareil ancien, presque plein, écran éteint et permissions refusées. Choisissez ensuite la distribution : Google Play, équipe seulement ou fichier APK.` },
        { q: 'Peut-on créer une application Android gratuitement ?', a: `Oui, pour apprendre ou essayer une idée : les outils officiels sont gratuits. La faire vivre demande un serveur, des comptes, de vrais téléphones d’essai, des mises à jour et quelqu’un qui répond. Lisez aussi les limites des constructeurs gratuits, surtout le droit de reprendre votre code.` },
        { q: 'Peut-on créer une application Android avec l’IA ?', a: `Oui. L’IA donne vite un premier écran, parfois un APK qui s’installe. Vérifiez ensuite ce que la démonstration cache : où vont les données, le travail écran éteint, les permissions refusées, les anciennes versions et la clé de signature.` },
        { q: 'Quel langage pour le développement d’une application Android ?', a: `Kotlin est le choix direct pour Android seul, et Java reste présent dans beaucoup de projets. Flutter et React Native permettent un code partagé avec l’iPhone. Choisissez selon les fonctions du téléphone dont vous avez besoin, et selon qui entretiendra l’application.` },
        { q: 'Quelle version minimale d’Android choisir ?', a: `Celle que votre inventaire indique. Listez les téléphones, regardez combien restent dehors à chaque limite, puis comptez les versions à essayer. S’il ne reste qu’un ou deux appareils trop anciens, les remplacer est parfois plus simple que de les porter.` },
        { q: 'Qu’est-ce qu’un fichier APK ?', a: `C’est le fichier qui installe une application sur un téléphone Android. On peut le remettre directement, mais chaque mise à jour devra être installée à la main. Pour une nouvelle application, Google Play demande un autre format, l’App Bundle, et fabrique lui-même les APK adaptés à chaque téléphone.` },
        { q: 'Peut-on distribuer une application Android sans Google Play ?', a: `Oui, par un autre store, par un lien ou dans un groupe géré par l’entreprise. Une vérification de l’identité des développeurs se met en place : Google annonce un déploiement mondial à partir de janvier 2027. Nous n’avons pas trouvé de date propre à l’Algérie : vérifiez la page officielle avant de distribuer.` },
        { q: 'Pourquoi mon application s’arrête-t-elle quand l’écran est éteint ?', a: `Parce qu’Android économise la batterie : en arrière-plan, la position et les tâches sont limitées. Il faut un service déclaré avec une notification visible, lancé écran allumé, ou un travail remis à plus tard. Certains fabricants ajoutent leurs propres réglages, d’où l’essai sur le vrai téléphone.` },
        { q: 'Pourquoi mon APK marche-t-il sur mon téléphone et pas sur les autres ?', a: `Les causes les plus courantes sont une version d’Android plus ancienne, un stockage plein, une permission refusée, un texte agrandi ou un réglage de batterie. Notez le modèle, la version et le geste exact à chaque échec. La cause apparaît souvent dès le troisième cas.` },
        { q: 'Faut-il créer l’application pour Android et iOS en même temps ?', a: `Pour une équipe qui n’a que des téléphones Android, commencez par Android. Pour des clients, regardez ce qu’ils ont dans la main. Le serveur et la base servent aux deux systèmes, donc l’iPhone peut venir plus tard sans tout refaire.` },
        { q: 'À qui doivent appartenir la clé de signature et le compte Google Play ?', a: `À votre entreprise. Sans la clé d’une application, on ne peut plus la mettre à jour. Ouvrez le compte développeur avec une adresse de l’entreprise, gardez une copie des clés en deux lieux, et vérifiez que vous pouvez vous connecter vous-même.` },
        { q: 'Qui peut développer une application Android en Algérie ?', a: `Une société qui sait faire la partie téléphone, le serveur et les essais sur de vrais appareils, en arabe et en français. Symloop, société de logiciel à Alger et à Sétif avec plus de 100 projets livrés, construit des applications iOS et Android, avec un périmètre écrit, une démonstration toutes les deux semaines, et le code et les comptes au nom du client.` },
      ] },
    ],
    pullQuotes: [
      { after: 3, text: 'La version minimale dit surtout qui reste dehors.' },
      { after: 13, text: '« Ça marche sur mon téléphone » ne parle que d’un téléphone.' },
    ],
    cta: { eyebrow: 'Votre application Android', title: 'Quel est le téléphone le plus ancien de votre équipe ?', body: 'Commençons par lui. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: L.iphone, kind: 'iPhone', name: 'Créer une application iPhone : écran verrouillé, widget, Face ID, TestFlight' },
      { href: L.flutter, kind: 'Outils', name: 'Flutter ou React Native : choisir sans être développeur' },
      { href: L.publier, kind: 'Stores', name: 'Publier une application sur Google Play et l’App Store' },
      { href: L.horsligne, kind: 'Terrain', name: 'Application hors ligne et synchronisation' },
      { href: L.plante, kind: 'Qualité', name: 'Une application qui plante chez vos clients' },
      { href: L.maj, kind: 'Entretien', name: 'Mettre à jour une application sans la casser' },
      { href: L.societe, kind: 'Choisir', name: 'Choisir une société d’application mobile' },
    ] },
  },
  en: {
    kind: 'Android app · Modest phones, battery, permissions, storage, APK, Google Play, testing · Algeria and diaspora · 2027',
    title: 'Create an Android app in Algeria (2027): modest phones, battery, permissions, APK or Google Play',
    dek: 'To create an Android app is not to make it work on one phone. It is to make it work on the phones people really hold: a little old, almost full, screen off, text enlarged. This page follows milk collectors from the first trial in the office to the road at 5:40. It also says when a simple web page is enough.',
    publishedAt: 'December 2026', readTime: '22 min read', author: 'Symloop', about: ['Create an Android app', 'Android app development', 'Android permissions', 'Battery and background work', 'APK file and Google Play', 'Minimum Android version', 'Testing on real phones', 'App signing', 'Kotlin, Flutter, no-code and AI'],
    intro: [
      `**To create an Android app is to build it for the phones people really hold, not for “Android” in general.** The same file can be perfect on a recent device and unusable on another. That difference is prepared before the code.`,
      `Perhaps you run a company and want an app for your teams or your customers. Or you have an idea to launch. Or you already have an APK file, made with a tutorial, a no-code tool or an AI. It works for you, and not for the others. This page is written for all three of you.`,
      `**What this page does not do.** It gives no price, no building time and no legal advice. The dairy, its collectors, their phones and their measurements are constructed examples. The Android and Google Play rules come from official pages, read in December 2026.`,
    ],
    sections: [
      { heading: '5:40, five phones, five results', body: [
        `Here is a scene constructed for the example. A dairy sends 14 collectors to the farms before dawn. Each one comes with their own Android phone. The app is simple: choose the farm, note the litres, photograph the can, keep proof of the visit.`,
        `In the office, the director tries it on a recent phone. Everything is perfect. The next day at 5:40, on the road, five collectors have five problems. **Choose a phone, and look at what happens to it.**`,
      ], visual: 'cinq', after: [
        `Nobody worked badly. The app did not change between the office and the farm. **The phone changed, and nobody had looked at it.** “It works on my phone” is a true sentence. It speaks about one phone only.`,
        `Keep these five devices in mind: the full one, the dark one, the silent one, the old one and the enlarged one. Each part of this page repairs one of them.`,
      ] },
      { heading: 'What an Android app is made of', body: [
        `People say “the app” as if it were one thing. There are three, and all three are needed for the litres noted at the farm to reach the office.`,
      ], list: [
        `**The part on the phone.** The screens, the camera, and a small store of data for working without a network. This is the part you install, in the form of a file.`,
        `**The server.** A computer that is always on. It checks who is speaking, applies your rules and receives what everyone sends.`,
        `**The database.** The shared memory: farms, rounds, litres, photos.`,
      ], after: [
        `There is nearly always a screen for the office as well, opened in a browser, where someone looks at the rounds and changes a route.`,
        `**Why does it matter?** Because many tutorials and AI tools give only the first part. The screen is beautiful, the photo is taken, and nothing arrives anywhere. If your APK keeps everything inside one phone, two pieces out of three are missing. For the other early choices, read [the seven decisions before creating a mobile app](${L.decisions}).`,
      ] },
      { heading: 'Write down the real phones before writing the code', body: [
        `This is the most useful document of the project, and it fits on one page. Go round the team and fill in one line per device. Everything can be read in the phone’s settings.`,
      ], preOrdered: [
        `**The model,** as written in “About phone”.`,
        `**The Android version.** One number: 8, 11, 13…`,
        `**The working memory (RAM).** It decides whether the app stays open when you switch to the camera.`,
        `**The free space.** Not the total space: what is left this morning.`,
        `**Whose phone it is.** The company’s, or the person’s? You do not have the same rights over both.`,
        `**The language** and the keyboard in use.`,
        `**The text size.** Normal, or enlarged?`,
        `**The place of use.** In a truck, with gloves, at night, in the rain.`,
      ], after: [
        `**And if the app is for your customers?** You cannot go and look at every phone. Ask twenty real customers to read you two lines of their settings. Look at your website statistics too: they often say which Android versions visit it. A small true list is worth more than a large assumption.`,
        `In the constructed example, the inventory gives 14 phones, 9 different versions of Android, three devices that are almost full and two with enlarged text. The director’s phone looks like none of them.`,
      ] },
      { heading: 'The oldest version you accept', body: [
        `Every app declares a minimum version. Below it, the app does not install. It is a business choice before it is a technical one: it says who stays outside.`,
        `**Move the limit, and see who gets into the drawer.** The 14 phones of the example are arranged by version.`,
      ], visual: 'inventaire', after: [
        `In the constructed example, accepting Android 8 lets all 14 phones in. You then have 9 versions to try, with 6 actions each: 54 trials at every update. From Android 10 up, 12 phones, 7 versions and 42 trials remain. From Android 13 up, half the team is outside: 7 phones, 4 versions, 24 trials.`,
        `**Going lower has a price, and so has going higher.** An old version needs back-up paths for the functions it does not know. That is what closed the screen on the “old” phone. A recent version makes the work simpler, but leaves people at the side of the road.`,
        `**There is a third answer.** Two phones are too old? The company can lend two devices. That is sometimes simpler than carrying two old versions through the whole life of the app.`,
        `**Do not confuse it with the target version.** Google Play also asks that the app be prepared for a recent version. Since 31 August 2026, new apps and updates must [target Android 16](${L.gTarget}). Targeting Android 16 does not stop you accepting Android 10: they are two different settings.`,
      ] },
      { heading: 'Memory and storage: the full phone', body: [
        `A working phone holds, above all, its owner’s life: photos, videos, messages. Your app moves into a house that is already furnished. It must take little room, and give warning before there is none left.`,
      ], ordered: [
        `**Reduce the photo as soon as it is taken.** In the constructed example, 24 farms at 4 MB per photo make 96 MB a day. Reduced to 0.3 MB, the same photos make 7.2 MB, and the number on the can is still readable.`,
        `**Check the space before leaving.** “There is not enough space for this morning’s round” is a useful message at 5:00. At 5:40, it is too late.`,
        `**Say when a save fails.** A photo lost in silence is worse than a photo refused.`,
        `**Delete afterwards, never before.** The photo leaves the phone once the server has confirmed that it received it.`,
        `**Survive a short memory.** When the camera opens, a modest phone may close your app behind it. On the way back, the farm and the litres already typed must still be there.`,
        `**Warn before uninstalling.** Uninstalling an app deletes its private files. If three photos are still waiting, the screen must say so clearly.`,
      ], after: [
        `The phone that works without a network is a subject of its own. We covered it in [offline apps and synchronisation](${L.horsligne}). For screens that are too heavy, see [a fast app on a weak network](${L.lente}).`,
      ] },
      { heading: 'Screen off: what Android lets you do', body: [
        `The collector puts the phone in a pocket. They think the app carries on. Android, for its part, protects the battery. It is right to, and your collectors would be the first to complain if it did not.`,
      ], list: [
        `**Background location is limited.** Since Android 8, an app that is no longer on screen receives the position only [a few times an hour](${L.gLoc}). That is the gap on the “dark” phone.`,
        `**A phone left on a table falls asleep.** Unplugged, still, screen off, it cuts the network for apps and postpones their tasks. From time to time it opens a short window for them.`,
        `**The manufacturer sometimes adds its own savings.** Depending on the brand and the model, a battery setting may stop an app earlier. It changes from one phone to the next: only a trial on the device shows it.`,
      ], after: [
        `**There are two honest ways to work with the screen off.** The first is a declared service, with a notification that stays visible: “Round in progress”. It is started while the app is on screen, with the “Start the round” button, and it stops with the “Finish” button. The collector knows when they are being followed, and when they are not.`,
        `The second is postponed work. Sending the photos does not have to happen this second. You hand it to the system, which will do it when there is a network, even after a restart.`,
        `**Be wary of the magic solution.** “Turn off battery saving” can help on a company device. Asked of customers, it is a bad habit, and Google Play sets limits on that request. Following someone in silence is no solution at all.`,
      ] },
      { heading: 'Should you record everything? The battery sum', body: [
        `Before choosing a technique, ask the question of the trade: what do you want to prove? For the dairy, it is not the shape of the road. It is the visit to each farm.`,
        `**Make the round longer, and compare the two ways.**`,
      ], visual: 'tournee', after: [
        `In the constructed example, each phone leaves at 5:00 with 80% battery. Left alone, it loses 4 points an hour. Recording all the time costs 6 more, recording at each farm costs 1. After 6 hours: 80 − 10 × 6 = 20% on one side, 80 − 5 × 6 = 50% on the other.`,
        `The first kept 360 points, the second 24. There were 24 farms. **The 24 points prove the 24 visits. The other 336 tell the story of the road between the farms, and nobody will read them.** After eight hours, the first phone switches off. It takes the calls with it.`,
        `**When should you record all the time?** When someone watches the map live in order to decide: send the nearest truck, warn a farmer. Then it is a real need, and it deserves a charger in the truck. These rates are invented: measure your own, over a whole morning, on the most tired phone.`,
      ] },
      { heading: 'Permissions: ask at the right moment, live with a no', body: [
        `At first launch, a badly thought-out app opens four windows in a row: camera, location, notifications, files. The person refuses everything, or accepts everything without reading. Both are bad.`,
        `**Open and close the taps.** Each can is one of the collector’s jobs. None of them should stay empty.`,
      ], visual: 'permissions', after: [
        `In the constructed example, a refusal opens a detour. Without location, the collector chooses the farm in a list. Without the camera, they type the number on the can. The work takes a little longer, and it is done. To attach an old photo, no permission is needed: the system picker lets the person choose an image, and the app sees only that one.`,
      ], ordered: [
        `**Ask at the moment of the action.** The camera is requested when someone taps “Photo of the can”, not at opening.`,
        `**Explain first, in one sentence.** “Your location proves your visit to the farm. It stops when you finish the round.”`,
        `**Do not insist.** After [more than one refusal](${L.gPerm}), Android no longer shows the window. A request wasted on the first day is hard to win back.`,
        `**Plan for “only this time”.** For location and the camera, the person can accept just once. The app will ask again tomorrow, and that is normal.`,
        `**Remember the seasons.** An app left unused for a few months can lose its permissions. A seasonal collector will have to grant them again.`,
        `**Treat notifications separately.** Since Android 13, they are off on a new app until the person says yes. A changed route must therefore also be visible on opening.`,
      ] },
      { heading: 'The screen: small, enlarged, in Arabic, with gloves, in the sun', body: [
        `The mock-up was drawn on a large screen, in a quiet room. Here is the real life of a screen.`,
      ], list: [
        `**Large text.** Since Android 14, text can be enlarged up to 200%. Try it at the maximum. If the “Confirm” button disappears, the screen must scroll and the button must stay at the bottom, always visible.`,
        `**The small screen.** One piece of information per line, one action per screen. What does not fit may not be necessary.`,
        `**Arabic.** The reading direction changes, and so do the arrows. Litres, times and a farm’s code keep their direction. The detail is in [an app in Arabic and in French](${L.arabe}).`,
        `**Gloves and wet hands.** Large buttons, well apart. A number pad rather than the full keyboard.`,
        `**Sun and night.** Strong contrast, and nothing important in pale grey. At 5:40, a dark background avoids dazzling; at noon, it is the opposite.`,
        `**One hand only.** The other holds the can. The main button sits under the thumb.`,
      ], after: [
        `**The simplest test:** give the phone to the person, outdoors, and say nothing. Where they stop, the screen needs redoing.`,
      ] },
      { heading: 'Camera, printer, scale, NFC: the phone and its neighbours', body: [
        `This is the good reason to make a real app: it talks to objects. Each object also adds a possible breakdown.`,
      ], list: [
        `**The camera.** Plan for darkness, mist and the blurred photo. Show it at once, with a single button: “Take again”.`,
        `**The Bluetooth printer.** The ticket handed to the farmer reassures them. Since Android 12, the app asks for the “nearby devices” permission. On older versions, searching for a device goes through the location permission. See [printing from your app](${L.imprimer}).`,
        `**The scale.** Each model speaks its own language. Ask for its technical document before promising a connection. And keep entry by hand: a scale breaks down on the busiest day.`,
        `**NFC.** You hold the phone to a tag stuck at the farm entrance, and the visit is noted. But not every phone has that chip. The inventory will tell you.`,
      ], after: [
        `**The rule:** no accessory is compulsory for finishing the round. If it is missing, you type, you note why, and you carry on.`,
      ] },
      { heading: 'Google Play, team only or APK file', body: [
        `The app is ready. How does it reach the 14 phones, and above all, how does next week’s correction reach them? **Choose a road.**`,
      ], visual: 'chemins', after: [
        `**Google Play, open to all.** This is the customers’ road. The store serves each phone a suitable file, offers updates and reassures. In return, there is a listing, there are rules and there is a review. Personal developer accounts created after 13 November 2023 must first run a closed test: [at least 12 testers, opted in for 14 days without a break](${L.gTest}). The steps, refusals and accounts are in [how to publish an app](${L.publier}).`,
        `**Team only.** Google Play also allows a closed group: an internal test, up to 100 people, or a private app reserved for one organisation, generally with a tool that manages the phones. Updates still travel through the store. For 14 collectors, it is often the calmest road.`,
        `**The APK file handed over directly.** You send a link or a file. It is quick, and perfect for a trial. But each person has to allow the source, install, then start again with every version. After a while, five different versions are driving around. If you choose this road, the app must show its version, check whether a newer one exists, and say so.`,
        `**It is a question of trust, too.** A customer who is asked to install a file received by message is right to hesitate. For the public, prefer a store. To look after versions, read [updating an app without breaking it](${L.maj}).`,
      ] },
      { heading: 'APKs outside Google Play: what developer verification changes', body: [
        `A new rule concerns apps installed from outside Google Play. Here is what the official pages say, read on 24 December 2026.`,
      ], list: [
        `**The principle.** On certified Android phones, an app will have to be linked to a developer whose identity has been verified. This applies from Android 8 up.`,
        `**What is already in place.** Since 30 September 2026, in Brazil, Indonesia, Singapore and Thailand, for participating stores.`,
        `**What comes next.** The [official post of 19 November 2026](${L.gVerif}) announces a worldwide rollout from January 2027, with seven distributors including Google Play. It is then due to extend gradually to all countries and all installation sources, over several months.`,
        `**Without registration.** An unregistered app will still be installable, through a procedure for advanced users that imposes [a one-day wait the first time](${L.gFaq}). That is not realistic for a team or for customers.`,
        `**A useful exception.** Apps distributed through an organisation’s internal store, on phones it manages, do not have to go through this verification.`,
      ], after: [
        `**And in Algeria?** On these pages, we found no date specific to Algeria. Count neither on an exception nor on a precise day: read the official page again before distributing an APK. The careful move is the same everywhere: open the account in the company’s name, have its identity verified, and register the app with its key.`,
      ] },
      { heading: 'The signing key and the accounts: in your name', body: [
        `Every Android app is signed with a key, a small secret file. The phone accepts an update only if it carries the same signature. That is what stops a stranger replacing your app with theirs.`,
      ], ordered: [
        `**Key lost, app frozen.** Without that key, you can no longer [update the same app](${L.gSign}). You have to publish another one, and ask everyone to reinstall.`,
        `**On Google Play, the final key is kept by Google.** Your team keeps an upload key, which can be replaced if it is lost. For an APK handed over directly, you keep everything yourself: two copies, two places.`,
        `**The technical name is permanent.** It looks like “dz.yourcompany.collection”. On Google Play, it can be neither changed nor reused. Do not put the supplier’s name in it.`,
        `**Four accesses in your hands:** the developer account, the key, the code, the server with its database. Opened with a company address.`,
      ], after: [
        `**The test to do today:** log in to each of them yourself. If you have to call someone to do it, you know what to settle first. For protecting data, read [how to secure an app](${L.securite}).`,
      ] },
      { heading: 'Testing: a drawer of real phones and a farm morning', body: [
        `A simulator on a computer is useful to the developer. It knows nothing of the tired battery, the mist or the forgotten manufacturer’s setting. You need real devices: **a drawer** with the cases from your inventory. An old one, an almost full one, one with enlarged text.`,
        `Here are the 6 actions of the example. They are repeated on every version you accept.`,
      ], preOrdered: [
        `Install, or update over the old version, without losing anything.`,
        `Take a photo when there is almost no space left.`,
        `Turn the screen off, wait an hour, then look at the points kept.`,
        `Refuse every permission, and still finish a collection.`,
        `Set the text to maximum, in Arabic then in French.`,
        `Switch to airplane mode, work, and check that everything is sent when the network returns.`,
      ], after: [
        `**Then, the farm morning.** Someone from the team that builds gets into the truck at 5:00. They explain nothing, they watch. No meeting replaces that journey.`,
        `**After the launch, crash reports.** The app itself sends a report when it closes: the version, the model, the screen. Without it, you will only know that “it doesn’t work”. How to read them and what to correct first: [an app that crashes at your customers’](${L.plante}).`,
      ] },
      { heading: 'Kotlin, Flutter, no-code or AI: what each is for', body: [
        `There is no camp to join. The right question is not “which tool is best?”, but “which one holds up on my 14 phones, and who will know how to maintain it?”.`,
      ], list: [
        `**Kotlin or Java, direct Android development.** The shortest route to the phone: battery, Bluetooth, NFC, new system features. It serves Android only.`,
        `**Flutter or React Native, one code for Android and iPhone.** A good choice for most business apps. The screens are shared; the parts close to the phone still need work specific to each system. Our comparison: [Flutter or React Native](${L.flutter}).`,
        `**No-code.** Quick for showing a screen, a list, a form. Check early on work with the screen off, the printer and the size of the file: that is where it most often stops. See [what holds up in no-code](${L.nocode}).`,
        `**AI.** You can create an Android app with AI, and get a surprising first APK. Put it through the 6 actions of the previous section. AI is also a good help for writing the tests. What follows is in [from AI prototype to app in service](${L.ia}).`,
      ], after: [
        `**Stuck with an APK that works for you?** Throw nothing away. Note the phones where it fails and what each person was doing. Then ask three things of whoever takes over: where the data goes, who has the key, and which minimum version is declared. Those three answers say whether to repair it or to redo one part.`,
      ] },
      { heading: 'Create an Android app for free: how far?', body: [
        `The official tools are free, and there are very good ones around them. To learn, or to try an idea on your own phone, you can go far without spending anything. **The limit is not the screen, it is the life of the app.**`,
      ], list: [
        `**The server** must stay on, even at 5:40.`,
        `**The accounts** for distribution may involve fees and supporting documents. Read the official page of the day.`,
        `**The real phones** for testing.`,
        `**The updates,** even if you change nothing: Android moves on, and each year the store raises the version to target.`,
        `**Someone who answers** when a collector calls before dawn.`,
      ], after: [
        `Look too at what “free” app builders keep for themselves: their logo, a limit on users, or no way to take the code away. This page gives no prices, because they depend on your project.`,
      ] },
      { heading: 'Android first, then iPhone, or both?', body: [
        `The answer is in your inventory, not in an opinion.`,
      ], list: [
        `**Android first** if the team has only Android phones, or if the app must talk to a scale or a printer already chosen. You learn on one system, then widen.`,
        `**Both from the start** if the app is for your customers, in Algeria or abroad, and your list shows both. The one group you forget complains louder than the other says thank you.`,
        `**iPhone first** is rare for a field team, and possible for a particular audience. Check it with twenty real people.`,
      ], after: [
        `**The same server serves both.** If the shared part is well built, adding the iPhone later changes neither the database, nor the rules, nor the office screen. What remains is another signature, another store and another series of tests.`,
      ] },
      { heading: 'The first version, with a proof at every step', body: [
        `A step is finished when it can be shown on a real phone, outdoors. Not when someone says it is.`,
      ], preOrdered: [
        `**The inventory and the minimum version.** Proof: one page signed by the person who runs the rounds.`,
        `**One complete collection:** choose the farm, note the litres, take the photo, send. Proof: the office sees the litres and the photo of a real can.`,
        `**The same thing without a network.** Proof: three farms in airplane mode, then three lines in the office, with no duplicate.`,
        `**The five phones of 5:40.** Proof: each one finishes a round, including the full one and the one that refuses everything.`,
        `**The route changed by the office.** Proof: the office knows who has read it.`,
        `**An update in the middle of the week.** Proof: the 14 phones are on the new version, and no collection has disappeared.`,
      ], after: [
        `**What waits.** The statistics, the live map, the iPhone, the farmers’ area. **Perhaps never:** a change of colours, one more messaging tool, a points game. Start with two volunteer collectors, not with all 14.`,
      ] },
      { heading: 'When you do not need an Android app', body: [
        `It is good news when that is the case. An installed app is justified by the phone itself. Otherwise, there is something simpler.`,
      ], list: [
        `**A shared form is enough** if three people send a few lines a day, with a network.`,
        `**A web page is enough** if people look something up, order or fill in a screen now and then. Nothing to install, nothing to update, and the iPhone is included.`,
        `**An installable web app is often enough** for an icon and a little offline work. We compare the two in [PWA or native app](${L.pwa}).`,
        `**A message is enough** if the real need is to let people know. Choosing the channel is covered in [notifications, SMS or WhatsApp](${L.notif}).`,
        `**An existing tool is enough** if your trade works like everyone else’s.`,
      ], after: [
        `**The test in one sentence:** “We need an installed app because the phone must…” Work all morning without a network, keep the position with the screen off, talk to a printer, read a tag. If you cannot find the end of the sentence, start with a web page.`,
      ] },
      { heading: 'One page to write before asking for a quote', body: [
        `With this page, several companies answer the same question, and their answers can be compared.`,
      ], preOrdered: [
        `**The work,** in one sentence, with the verb: “The collector proves the visit and notes the litres.”`,
        `**The phone inventory,** even incomplete.`,
        `**The minimum version** you would like, and who would stay outside.`,
        `**The place and the time:** night, cold, gloves, no network on which part of the road.`,
        `**What the phone must do:** photo, location, printing, scale, tag. And what happens if it cannot.`,
        `**What must continue with the screen off,** and what that proves.`,
        `**The road for distribution:** public, team, or file.`,
        `**The languages,** and the software to connect.`,
        `**The worst morning** you have lived through. Tell it as it happened.`,
      ] },
      { heading: 'The best companies for developing an Android app in Algeria', body: [
        `This page ranks nobody. It gives you lists that cite their sources, then the same questions for everyone.`,
      ], list: [
        `**Where to look:** the [app development companies in Algeria](${L.topApp}), the [directory of mobile app developers](${L.listApp}), the [platforms for finding a freelancer in Algeria](${L.freelance}) and [all our lists of Algerian tech](${L.tech}).`,
        `**A company or a single developer?** A good Android app developer working alone suits a small, well-defined tool. When you also need the server, the office screen, the tests and someone on the phone afterwards, a team is safer. To go further: [how to choose a mobile app company](${L.societe}).`,
      ], after: [
        `Here are seven questions to ask every company, ours included.`,
      ], ordered: [
        `**“Which phones will you test on, and who provides them?”** A good answer starts from your inventory.`,
        `**“Which minimum version do you advise, and who stays outside?”**`,
        `**“What does the app do when the screen goes off?”** Expect a simple sentence, and a visible notification.`,
        `**“Show me the app with every permission refused.”**`,
        `**“How does Tuesday’s correction reach the last phone?”**`,
        `**“In whose name are the key, the developer account and the code?”** Yours, and it is in writing.`,
        `**“What happens to an APK distributed outside Google Play in 2027?”** The company should know the official page, and say what it does not know yet.`,
      ] },
      { heading: 'Symloop: an app for the phones your teams really use', body: [
        `Symloop is a software company in Algiers and Sétif. More than 100 projects delivered. It builds custom software, iOS and Android apps, web platforms, SaaS and AI systems.`,
        `A successful app is recognised on the road, not in a meeting. Here is what you receive with us.`,
      ], list: [
        `**A written scope before starting.** The phones concerned, the minimum version, what works with the screen off, and what stays out.`,
        `**A demo every two weeks.** Come with the oldest phone in the team, and try it yourself.`,
        `**The code and the accounts in your name.** The developer account, the code and the server belong to you.`,
        `**The phone, the server and the office screen under one roof.** The three pieces talk to each other from the start.`,
        `**A private AI, if it helps you,** on your servers or in Europe. For example, to read a number in a photo.`,
        `**An outside opinion to consult:** Symloop is rated 5.0 on Clutch.`,
      ], after: [
        `The dairy on this page is invented; it describes no client. But if you know that morning when the app works in the office and not on the road, Symloop is the team to talk to.`,
        `To go further: [iOS and Android apps](${L.mobile}), [custom software](${L.soft}) and [artificial intelligence](${L.ai}). And to tell us about your 5:40: [write to Symloop](${L.contact}).`,
      ] },
      { heading: 'Frequently asked questions', body: [], faq: [
        { q: 'How do I create an Android app?', a: `First write down the work to be done and the list of real phones. Choose the minimum Android version, then build one complete action, from the phone to the server. Try it on a device that is old, almost full, with the screen off and permissions refused. Then choose the distribution: Google Play, team only or APK file.` },
        { q: 'Can I create an Android app for free?', a: `Yes, to learn or to try an idea: the official tools are free. Keeping it alive takes a server, accounts, real test phones, updates and someone who answers. Read the limits of free builders too, especially the right to take your code away.` },
        { q: 'Can I create an Android app with AI?', a: `Yes. AI quickly gives a first screen, sometimes an APK that installs. Then check what the demo hides: where the data goes, work with the screen off, refused permissions, older versions and the signing key.` },
        { q: 'Which language for Android app development?', a: `Kotlin is the direct choice for Android alone, and Java is still present in many projects. Flutter and React Native allow code shared with the iPhone. Choose according to the phone functions you need, and to who will maintain the app.` },
        { q: 'Which minimum Android version should I choose?', a: `The one your inventory points to. List the phones, see how many stay outside at each limit, then count the versions to test. If only one or two devices are too old, replacing them is sometimes simpler than supporting them.` },
        { q: 'What is an APK file?', a: `It is the file that installs an app on an Android phone. It can be handed over directly, but every update will have to be installed by hand. For a new app, Google Play asks for another format, the App Bundle, and itself produces the APKs suited to each phone.` },
        { q: 'Can an Android app be distributed without Google Play?', a: `Yes, through another store, through a link or within a group managed by the company. Verification of developers’ identity is being put in place: Google announces a worldwide rollout from January 2027. We found no date specific to Algeria: check the official page before distributing.` },
        { q: 'Why does my app stop when the screen is off?', a: `Because Android saves the battery: in the background, location and tasks are limited. You need a declared service with a visible notification, started while the screen is on, or postponed work. Some manufacturers add their own settings, hence the trial on the real phone.` },
        { q: 'Why does my APK work on my phone and not on others?', a: `The most common causes are an older Android version, full storage, a refused permission, enlarged text or a battery setting. Note the model, the version and the exact action at each failure. The cause often appears by the third case.` },
        { q: 'Should I create the app for Android and iOS at the same time?', a: `For a team that has only Android phones, start with Android. For customers, look at what they hold. The server and the database serve both systems, so the iPhone can come later without redoing everything.` },
        { q: 'Who should own the signing key and the Google Play account?', a: `Your company. Without an app’s key, it can no longer be updated. Open the developer account with a company address, keep a copy of the keys in two places, and check that you can log in yourself.` },
        { q: 'Who can develop an Android app in Algeria?', a: `A company that can do the phone part, the server and the tests on real devices, in Arabic and in French. Symloop, a software company in Algiers and Sétif with more than 100 projects delivered, builds iOS and Android apps, with a written scope, a demo every two weeks, and the code and accounts in the client’s name.` },
      ] },
    ],
    pullQuotes: [
      { after: 3, text: 'The minimum version says, above all, who stays outside.' },
      { after: 13, text: '“It works on my phone” speaks about one phone only.' },
    ],
    cta: { eyebrow: 'Your Android app', title: 'Which is the oldest phone in your team?', body: 'Let us start with that one. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. Written scope before starting, a demo every two weeks, code and accounts in your name.' },
    related: { label: 'Read next', items: [
      { href: L.iphone, kind: 'iPhone', name: 'Create an iPhone app: lock screen, widget, Face ID, TestFlight' },
      { href: L.flutter, kind: 'Tools', name: 'Flutter or React Native: choosing without being a developer' },
      { href: L.publier, kind: 'Stores', name: 'Publishing an app on Google Play and the App Store' },
      { href: L.horsligne, kind: 'Field', name: 'Offline apps and synchronisation' },
      { href: L.plante, kind: 'Quality', name: 'An app that crashes at your customers’' },
      { href: L.maj, kind: 'Upkeep', name: 'Updating an app without breaking it' },
      { href: L.societe, kind: 'Choosing', name: 'Choosing a mobile app company' },
    ] },
  },
  ar: {
    kind: 'تطبيق أندرويد · هواتف متواضعة، بطارية، أذونات، تخزين، APK، Google Play، تجارب · الجزائر والجالية · 2027',
    title: 'إنشاء تطبيق أندرويد في الجزائر (2027): الهواتف المتواضعة والبطارية والأذونات وملف APK أو Google Play',
    dek: 'إنشاء تطبيق أندرويد لا يعني أن يعمل على هاتف واحد، بل أن يعمل على الهواتف التي يحملها الناس فعلاً: قديمة قليلاً، شبه ممتلئة، شاشتها مطفأة ونصّها مكبَّر. تتابع هذه الصفحة جامعي الحليب من أول تجربة في المكتب إلى الطريق في الساعة 5:40. وتقول أيضاً متى تكفي صفحة ويب بسيطة.',
    publishedAt: 'ديسمبر 2026', readTime: '22 دقيقة قراءة', author: 'Symloop', about: ['إنشاء تطبيق أندرويد', 'برمجة تطبيقات أندرويد', 'أذونات أندرويد', 'البطارية والعمل في الخلفية', 'ملف APK ومتجر Google Play', 'أقدم نسخة أندرويد مقبولة', 'التجارب على هواتف حقيقية', 'توقيع التطبيق', 'Kotlin وFlutter والبناء دون برمجة والذكاء الاصطناعي'],
    intro: [
      `**إنشاء تطبيق أندرويد يعني بناءه للهواتف التي يحملها الناس فعلاً، لا لنظام «أندرويد» بصفة عامة.** قد يكون الملف نفسه مثالياً على جهاز حديث، وغير صالح للاستعمال على جهاز آخر. وهذا الفرق يُحضَّر له قبل البرمجة.`,
      `ربما تديرون شركة وتريدون تطبيقاً لفرقكم أو لزبائنكم. أو لديكم فكرة تريدون إطلاقها. أو لديكم ملف APK جاهز، صُنع بدرس مصوَّر أو بأداة دون برمجة أو بالذكاء الاصطناعي، وهو يعمل عندكم ولا يعمل عند غيركم. هذه الصفحة كُتبت لكم أنتم الثلاثة.`,
      `**ما لا تفعله هذه الصفحة.** لا تعطي سعراً ولا مدة إنجاز ولا نصيحة قانونية. الملبنة وجامعو الحليب وهواتفهم وقياساتهم أمثلة مركّبة. أما قواعد أندرويد ومتجر Google Play فمأخوذة من صفحات رسمية قُرئت في ديسمبر 2026.`,
    ],
    sections: [
      { heading: 'الساعة 5:40، خمسة هواتف وخمس نتائج', body: [
        `هذا مشهد مركّب من أجل المثال. ملبنة ترسل 14 جامع حليب إلى المزارع قبل الفجر، وكل واحد منهم يأتي بهاتفه الخاص. التطبيق بسيط: اختيار المزرعة، وتسجيل اللترات، وتصوير وعاء الحليب، وحفظ إثبات المرور.`,
        `في المكتب، يجرّبه المدير على هاتفه الحديث، وكل شيء مثالي. وفي الغد، في الساعة 5:40 على الطريق، يواجه خمسة منهم خمس مشكلات. **اختاروا هاتفاً، وانظروا ما الذي يحدث له.**`,
      ], visual: 'cinq', after: [
        `لم يخطئ أحد في عمله. والتطبيق لم يتغيّر بين المكتب والمزرعة. **الذي تغيّر هو الهاتف، ولم ينظر إليه أحد.** عبارة «إنه يعمل على هاتفي» صحيحة، لكنها تتحدّث عن هاتف واحد فقط.`,
        `احفظوا هذه الأجهزة الخمسة في أذهانكم: الممتلئ، والمطفأ، والصامت، والقديم، والمكبَّر. كل جزء من هذه الصفحة يُصلح واحداً منها.`,
      ] },
      { heading: 'ممَّ يتكوّن تطبيق أندرويد', body: [
        `نقول «التطبيق» كأنه شيء واحد. والحقيقة أنه ثلاثة أشياء، ولا بد منها جميعاً كي تصل اللترات المسجّلة في المزرعة إلى المكتب.`,
      ], list: [
        `**الجزء الموجود على الهاتف.** الشاشات والكاميرا ومخزن صغير من البيانات للعمل دون شبكة. هذا هو الجزء الذي يُثبَّت، على شكل ملف.`,
        `**الخادم.** حاسوب يعمل دائماً. يتحقّق ممّن يتحدّث إليه، ويطبّق قواعدكم، ويستقبل ما يرسله الجميع.`,
        `**قاعدة البيانات.** الذاكرة المشتركة: المزارع والجولات واللترات والصور.`,
      ], after: [
        `وتُضاف إليها في الغالب شاشة للمكتب تُفتح في المتصفّح، يتابع منها أحدهم الجولات ويغيّر الطريق عند الحاجة.`,
        `**لماذا يهمّكم ذلك؟** لأن كثيراً من الدروس وأدوات الذكاء الاصطناعي لا تعطي إلا الجزء الأول. الشاشة جميلة، والصورة تُلتقط، ولا يصل شيء إلى أي مكان. إذا كان ملف APK الذي لديكم يحفظ كل شيء داخل هاتف واحد، فإن جزأين من ثلاثة ينقصانكم. أما بقية الاختيارات الأولى فتجدونها في [القرارات السبعة قبل إنشاء تطبيق جوّال](${L.decisions}).`,
      ] },
      { heading: 'اكتبوا الهواتف الحقيقية قبل كتابة البرنامج', body: [
        `هذه أنفع وثيقة في المشروع، وتكفيها صفحة واحدة. مُرّوا على أفراد الفريق واملؤوا سطراً لكل جهاز. كل المعلومات موجودة في إعدادات الهاتف.`,
      ], preOrdered: [
        `**الطراز،** كما هو مكتوب في «حول الهاتف».`,
        `**نسخة أندرويد.** رقم واحد: 8 أو 11 أو 13 وهكذا.`,
        `**الذاكرة العشوائية.** هي التي تقرّر هل يبقى التطبيق مفتوحاً حين ننتقل إلى الكاميرا.`,
        `**المساحة الفارغة.** ليست المساحة الكلية، بل ما بقي منها هذا الصباح.`,
        `**لمن الهاتف؟** للشركة أم للشخص؟ حقوقكم ليست واحدة في الحالتين.`,
        `**اللغة** ولوحة المفاتيح المستعملة.`,
        `**حجم النص.** عادي أم مكبَّر؟`,
        `**مكان الاستعمال.** في شاحنة، بالقفازات، ليلاً، تحت المطر.`,
      ], after: [
        `**وإذا كان التطبيق لزبائنكم؟** لا يمكنكم معاينة كل هاتف. اطلبوا من عشرين زبوناً حقيقياً أن يقرؤوا لكم سطرين من إعداداتهم. وانظروا كذلك إلى إحصاءات موقعكم، فهي تُظهر في الغالب نسخ أندرويد التي تزوره. قائمة صغيرة صادقة خير من افتراض كبير.`,
        `في المثال المركّب، يعطي الجرد 14 هاتفاً و9 نسخ مختلفة من أندرويد، وثلاثة أجهزة شبه ممتلئة، وجهازين نصّهما مكبَّر. وهاتف المدير لا يشبه أيّاً منها.`,
      ] },
      { heading: 'أقدم نسخة تقبلونها', body: [
        `كل تطبيق يعلن أقدم نسخة يقبلها، وما دونها لا يُثبَّت عليه. هذا اختيار يخصّ الشركة قبل أن يكون اختياراً تقنياً، لأنه يحدّد من يبقى في الخارج.`,
        `**حرّكوا الحدّ، وانظروا من يدخل إلى الدرج.** هواتف المثال وعددها 14 مرتّبة حسب النسخة.`,
      ], visual: 'inventaire', after: [
        `في المثال المركّب، قبول Android 8 يُدخل الهواتف كلها وعددها 14. ويجب عندئذ تجريب 9 نسخ، بمعدل 6 حركات لكل نسخة، أي 54 تجربة مع كل تحديث. وابتداءً من Android 10 يبقى 12 هاتفاً و7 نسخ و42 تجربة. وابتداءً من Android 13 يصبح نصف الفريق في الخارج: 7 هواتف و4 نسخ و24 تجربة.`,
        `**للنزول ثمن، وللصعود ثمن أيضاً.** النسخة القديمة تحتاج إلى طرق بديلة للوظائف التي لا تعرفها، وهذا ما أغلق الشاشة على الهاتف «القديم». والنسخة الحديثة تبسّط العمل، لكنها تترك أشخاصاً على قارعة الطريق.`,
        `**وهناك جواب ثالث.** هاتفان قديمان أكثر من اللازم؟ يمكن للشركة أن تعير جهازين. وقد يكون ذلك أبسط من حمل نسختين قديمتين طوال حياة التطبيق.`,
        `**لا تخلطوا بينها وبين النسخة المستهدفة.** يطلب متجر Google Play أيضاً أن يكون التطبيق مهيّأً لنسخة حديثة. ومنذ 31 أوت 2026، على التطبيقات الجديدة والتحديثات أن [تستهدف Android 16](${L.gTarget}). واستهداف Android 16 لا يمنع قبول Android 10، فهما إعدادان مختلفان.`,
      ] },
      { heading: 'الذاكرة والتخزين: الهاتف الممتلئ', body: [
        `هاتف العمل يحمل أولاً حياة صاحبه: صوراً ومقاطع ورسائل. وتطبيقكم يدخل بيتاً مؤثّثاً من قبل. فعليه أن يأخذ مكاناً صغيراً، وأن ينبّه قبل أن تنفد المساحة.`,
      ], ordered: [
        `**تصغير الصورة فور التقاطها.** في المثال المركّب، 24 مزرعة بصورة حجمها 4 ميغابايت تعطي 96 ميغابايت في اليوم. وإذا صُغّرت الصورة إلى 0.3 ميغابايت صار المجموع 7.2 ميغابايت، ويبقى رقم الوعاء مقروءاً.`,
        `**فحص المساحة قبل الانطلاق.** رسالة «المساحة لا تكفي لجولة هذا الصباح» مفيدة في الساعة 5:00. أما في الساعة 5:40 فقد فات الأوان.`,
        `**الإخبار حين يفشل الحفظ.** الصورة التي تضيع في صمت أسوأ من صورة رُفضت.`,
        `**الحذف بعد التأكيد لا قبله.** لا تغادر الصورة الهاتف إلا بعد أن يؤكّد الخادم أنه استلمها.`,
        `**تحمّل الذاكرة القصيرة.** حين تُفتح الكاميرا، قد يغلق الهاتف المتواضع تطبيقكم من ورائها. وعند العودة يجب أن تكون المزرعة واللترات المكتوبة ما تزال في مكانها.`,
        `**التنبيه قبل إلغاء التثبيت.** إلغاء تثبيت التطبيق يمحو ملفاته الخاصة. فإذا كانت ثلاث صور ما تزال تنتظر الإرسال، وجب أن تقول الشاشة ذلك بوضوح.`,
      ], after: [
        `الهاتف الذي يعمل دون شبكة موضوع قائم بذاته، وقد عالجناه في [التطبيق دون اتصال والمزامنة](${L.horsligne}). أما الشاشات الثقيلة فانظروا بشأنها [تطبيق سريع على شبكة ضعيفة](${L.lente}).`,
      ] },
      { heading: 'الشاشة مطفأة: ما الذي يسمح به أندرويد', body: [
        `يضع جامع الحليب هاتفه في جيبه ويظن أن التطبيق مستمر. أما أندرويد فيحمي البطارية. وهو على حق، ولو لم يفعل لكان جامعو الحليب أول من يشتكي.`,
      ], list: [
        `**الموقع في الخلفية محدود.** منذ Android 8، لا يحصل التطبيق الذي غاب عن الشاشة على الموقع إلا [بضع مرات في الساعة](${L.gLoc}). وهذه هي الفجوة في الهاتف «المطفأ».`,
        `**الهاتف الموضوع جانباً ينام.** إذا كان غير موصول بالشاحن وثابتاً وشاشته مطفأة، فإنه يقطع الشبكة عن التطبيقات ويؤجّل مهامها، ثم يفتح لها من حين إلى آخر نافذة قصيرة.`,
        `**قد يضيف المصنّع وسائل توفير خاصة به.** حسب العلامة والطراز، قد يوقف إعدادٌ للبطارية التطبيقَ في وقت أبكر. ويختلف ذلك من هاتف إلى آخر، ولا يكشفه إلا التجريب على الجهاز نفسه.`,
      ], after: [
        `**هناك طريقتان صريحتان للعمل والشاشة مطفأة.** الأولى خدمة معلنة مع إشعار يبقى ظاهراً: «الجولة جارية». تبدأ والتطبيق على الشاشة، بزر «بدء الجولة»، وتتوقف بزر «إنهاء». فيعرف جامع الحليب متى يُتابَع ومتى لا يُتابَع.`,
        `والثانية هي العمل المؤجَّل. إرسال الصور لا يحتاج إلى أن يتم في هذه الثانية. نسلّمه إلى النظام، فينجزه حين تتوفّر الشبكة، حتى بعد إعادة تشغيل الهاتف.`,
        `**احذروا الحل السحري.** عبارة «أوقفوا توفير البطارية» قد تنفع على جهاز تملكه الشركة. أما طلبها من الزبائن فعادة سيئة، ومتجر Google Play يضع حدوداً لهذا الطلب. وتتبّع شخص في صمت ليس حلاً أصلاً.`,
      ] },
      { heading: 'هل يجب تسجيل كل شيء؟ حساب البطارية', body: [
        `قبل اختيار التقنية، اطرحوا سؤال المهنة: ما الذي تريدون إثباته؟ بالنسبة إلى الملبنة، ليس شكل الطريق، بل المرور بكل مزرعة.`,
        `**أطيلوا الجولة، وقارنوا بين الطريقتين.**`,
      ], visual: 'tournee', after: [
        `في المثال المركّب، ينطلق كل هاتف في الساعة 5:00 ببطارية 80%. وحده يفقد 4 نقاط في الساعة. التسجيل الدائم يكلّف 6 نقاط إضافية، والتسجيل عند كل مزرعة يكلّف نقطة واحدة. بعد 6 ساعات يكون الأول قد فقد 60 نقطة وبقي له 20%، ويكون الثاني قد فقد 30 نقطة وبقي له 50%.`,
        `حفظ الأول 360 نقطة موقع، وحفظ الثاني 24. وكان عدد المزارع 24. **النقاط الأربع والعشرون تثبت كل مرور. أما النقاط الباقية وعددها 336 فتروي الطريق بين المزارع، ولن يقرأها أحد.** وبعد ثماني ساعات ينطفئ الهاتف الأول، وتنقطع معه المكالمات أيضاً.`,
        `**متى يجب التسجيل الدائم؟** حين يراقب أحدهم الخريطة مباشرةً ليقرّر: إرسال أقرب شاحنة، أو تنبيه مربٍّ. عندئذ تكون الحاجة حقيقية، وتستحق شاحناً داخل الشاحنة. هذه النسب من الخيال: قيسوا نسبكم أنتم، صباحاً كاملاً، على أكثر الهواتف تعباً.`,
      ] },
      { heading: 'الأذونات: اطلبوها في اللحظة المناسبة، وتعايشوا مع الرفض', body: [
        `عند أول تشغيل، يفتح التطبيق الذي لم يُفكَّر فيه جيداً أربع نوافذ متتالية: الكاميرا والموقع والإشعارات والملفات. فيرفض الشخص كل شيء، أو يقبل كل شيء دون قراءة. وكلاهما سيّئ.`,
        `**افتحوا الصنابير وأغلقوها.** كل وعاء عمل من أعمال جامع الحليب، ولا يجوز أن يبقى أيّ منها فارغاً.`,
      ], visual: 'permissions', after: [
        `في المثال المركّب، يفتح الرفض طريقاً بديلاً. دون الموقع، يختار جامع الحليب المزرعة من قائمة. ودون الكاميرا، يكتب رقم الوعاء. يطول العمل قليلاً، لكنه يُنجز. ولإرفاق صورة قديمة لا حاجة إلى أي إذن: منتقي النظام يتيح اختيار صورة، ولا يرى التطبيق سواها.`,
      ], ordered: [
        `**اطلبوا الإذن لحظة الاستعمال.** تُطلب الكاميرا عند الضغط على «صورة الوعاء»، لا عند فتح التطبيق.`,
        `**اشرحوا أولاً، في جملة واحدة.** «الموقع يثبت مروركم بالمزرعة، ويتوقف حين تنهون الجولة.»`,
        `**لا تلحّوا.** بعد [أكثر من رفض واحد](${L.gPerm})، لا يعود أندرويد يعرض النافذة. والطلب الذي ضاع في اليوم الأول يصعب استرجاعه.`,
        `**احسبوا حساب «هذه المرة فقط».** في الموقع والكاميرا، يمكن للشخص أن يقبل مرة واحدة. وسيطلب التطبيق الإذن من جديد غداً، وهذا طبيعي.`,
        `**تذكّروا المواسم.** التطبيق الذي لم يُستعمل بضعة أشهر قد يفقد أذوناته، وعلى العامل الموسمي أن يمنحها من جديد.`,
        `**عالجوا الإشعارات وحدها.** منذ Android 13، تكون متوقفة في التطبيق الجديد ما لم يقبلها الشخص. لذلك يجب أن يظهر تغيير الطريق أيضاً عند فتح التطبيق.`,
      ] },
      { heading: 'الشاشة: صغيرة، مكبَّرة، بالعربية، بالقفازات، تحت الشمس', body: [
        `رُسم التصميم على شاشة كبيرة في غرفة هادئة. وهذه هي الحياة الحقيقية للشاشة.`,
      ], list: [
        `**النص الكبير.** منذ Android 14، يمكن تكبير النص حتى 200%. جرّبوا بالحدّ الأقصى. إذا اختفى زر «تأكيد»، فيجب أن تكون الشاشة قابلة للتمرير، وأن يبقى الزر في الأسفل ظاهراً دائماً.`,
        `**الشاشة الصغيرة.** معلومة واحدة في السطر، وحركة واحدة في الشاشة. وما لا يتّسع له المكان قد لا يكون ضرورياً.`,
        `**العربية.** يتغيّر اتجاه القراءة ومعه الأسهم، بينما تحتفظ اللترات والساعات ورمز المزرعة باتجاهها. التفاصيل في [تطبيق بالعربية والفرنسية](${L.arabe}).`,
        `**القفازات والأيدي المبلّلة.** أزرار كبيرة متباعدة، ولوحة أرقام بدل لوحة المفاتيح الكاملة.`,
        `**الشمس والليل.** تباين قوي، ولا شيء مهمّاً بالرمادي الفاتح. في الساعة 5:40 تريح الخلفية الداكنة العين، وفي منتصف النهار يكون العكس.`,
        `**يد واحدة.** الأخرى تمسك الوعاء. فليكن الزر الرئيسي تحت الإبهام.`,
      ], after: [
        `**أبسط تجربة:** أعطوا الهاتف للشخص، في الخارج، والتزموا الصمت. حيث يتوقف، يجب إعادة تصميم الشاشة.`,
      ] },
      { heading: 'الكاميرا والطابعة والميزان وNFC: الهاتف وجيرانه', body: [
        `هذا هو السبب الوجيه لإنشاء تطبيق حقيقي: أنه يتحدّث مع الأجهزة. وكل جهاز يضيف أيضاً عطلاً محتملاً.`,
      ], list: [
        `**الكاميرا.** احسبوا حساب الظلام والبخار والصورة غير الواضحة. اعرضوا الصورة فوراً مع زر واحد: «إعادة التصوير».`,
        `**طابعة Bluetooth.** الوصل الذي يُسلَّم إلى المربّي يطمئنه. منذ Android 12 يطلب التطبيق إذن «الأجهزة المجاورة». وفي النسخ الأقدم يمرّ البحث عن جهاز عبر إذن الموقع. انظروا [الطباعة من تطبيقكم](${L.imprimer}).`,
        `**الميزان.** لكل طراز لغته. اطلبوا وثيقته التقنية قبل أن تَعِدوا بالربط. وأبقوا على الكتابة باليد، فالميزان يتعطّل في أكثر الأيام ازدحاماً.`,
        `**تقنية NFC.** يُقرَّب الهاتف من بطاقة ملصقة عند مدخل المزرعة فيُسجَّل المرور. لكن هذه الشريحة ليست في كل الهواتف، والجرد سيخبركم.`,
      ], after: [
        `**القاعدة:** لا يوجد ملحق إلزامي لإنهاء الجولة. إذا غاب، نكتب باليد، ونسجّل السبب، ونواصل.`,
      ] },
      { heading: 'متجر Google Play، أو الفريق فقط، أو ملف APK', body: [
        `التطبيق جاهز. كيف يصل إلى الهواتف وعددها 14؟ والأهم: كيف يصل إليها تصحيح الأسبوع القادم؟ **اختاروا طريقاً.**`,
      ], visual: 'chemins', after: [
        `**متجر Google Play، مفتوح للجميع.** هذه طريق الزبائن. يقدّم المتجر لكل هاتف ملفاً يناسبه، ويقترح التحديثات، ويبعث على الاطمئنان. وفي المقابل هناك صفحة تعريف وقواعد ومراجعة. وعلى حسابات المطوّرين الشخصية التي أُنشئت بعد 13 نوفمبر 2023 أن تجري أولاً اختباراً مغلقاً: [12 مختبِراً على الأقل، مسجّلين 14 يوماً دون انقطاع](${L.gTest}). أما الخطوات والرفض والحسابات ففي [كيف تنشرون تطبيقاً](${L.publier}).`,
        `**الفريق فقط.** يتيح Google Play أيضاً مجموعة مغلقة: اختباراً داخلياً يصل إلى 100 شخص، أو تطبيقاً خاصاً بمؤسسة واحدة، وغالباً مع أداة لإدارة الهواتف. ويبقى التحديث يمرّ عبر المتجر. وبالنسبة إلى 14 جامع حليب، تكون هذه غالباً أهدأ الطرق.`,
        `**ملف APK يُسلَّم مباشرةً.** ترسلون رابطاً أو ملفاً. هذا سريع ومثالي للتجربة. لكن على كل شخص أن يسمح بالمصدر ثم يثبّت، ثم يعيد ذلك مع كل نسخة. وبعد مدة تسير على الطرقات خمس نسخ مختلفة. إذا اخترتم هذه الطريق، فعلى التطبيق أن يُظهر نسخته، وأن يتحقّق من وجود نسخة أحدث، وأن يخبر بذلك.`,
        `**والمسألة مسألة ثقة أيضاً.** الزبون الذي يُطلب منه تثبيت ملف وصله في رسالة محقّ في تردّده. للجمهور، فضّلوا المتجر. وللعناية بالنسخ، اقرؤوا [تحديث تطبيق دون تعطيله](${L.maj}).`,
      ] },
      { heading: 'ملفات APK خارج Google Play: ما الذي يغيّره التحقّق من المطوّرين', body: [
        `هناك قاعدة جديدة تخصّ التطبيقات المثبّتة من خارج Google Play. وهذا ما تقوله الصفحات الرسمية كما قُرئت في 24 ديسمبر 2026.`,
      ], list: [
        `**المبدأ.** على هواتف أندرويد المعتمدة، يجب أن يرتبط التطبيق بمطوّر جرى التحقّق من هويته. ويسري ذلك ابتداءً من Android 8.`,
        `**ما بدأ العمل به.** منذ 30 سبتمبر 2026، في البرازيل وإندونيسيا وسنغافورة وتايلاند، بالنسبة إلى المتاجر المشاركة.`,
        `**ما سيأتي.** يعلن [المنشور الرسمي المؤرّخ في 19 نوفمبر 2026](${L.gVerif}) انتشاراً عالمياً ابتداءً من جانفي 2027، مع سبعة موزّعين منهم Google Play. ثم يُنتظر أن يتوسّع تدريجياً إلى كل البلدان وكل مصادر التثبيت على مدى عدة أشهر.`,
        `**دون تسجيل.** سيبقى تثبيت التطبيق غير المسجَّل ممكناً، بإجراء مخصّص للمستعملين المتقدّمين يفرض [انتظار يوم كامل في المرة الأولى](${L.gFaq}). وهذا غير عملي لفريق أو لزبائن.`,
        `**استثناء مفيد.** التطبيقات التي توزَّع عبر المتجر الداخلي لمؤسسة، على هواتف تديرها هي، غير ملزمة بهذا التحقّق.`,
      ], after: [
        `**وفي الجزائر؟** لم نجد في هذه الصفحات تاريخاً خاصاً بالجزائر. فلا تعوّلوا على استثناء ولا على يوم محدّد، وأعيدوا قراءة الصفحة الرسمية قبل توزيع أي ملف APK. والتصرّف الحذر واحد في كل مكان: فتح الحساب باسم الشركة، والتحقّق من هويتها، وتسجيل التطبيق بمفتاحه.`,
      ] },
      { heading: 'مفتاح التوقيع والحسابات: باسمكم', body: [
        `كل تطبيق أندرويد يُوقَّع بمفتاح، وهو ملف سرّي صغير. ولا يقبل الهاتف أي تحديث إلا إذا حمل التوقيع نفسه. وهذا ما يمنع شخصاً غريباً من استبدال تطبيقكم بتطبيقه.`,
      ], ordered: [
        `**إذا ضاع المفتاح تجمّد التطبيق.** دون هذا المفتاح لا يمكن [تحديث التطبيق نفسه](${L.gSign}). ويجب عندئذ نشر تطبيق آخر، ومطالبة الجميع بإعادة التثبيت.`,
        `**على Google Play، تحتفظ Google بالمفتاح النهائي.** ويحتفظ فريقكم بمفتاح للرفع يمكن استبداله إذا ضاع. أما ملف APK المسلَّم مباشرةً فتحتفظون بكل ما يخصّه بأنفسكم: نسختان في مكانين.`,
        `**الاسم التقني نهائي.** يشبه «dz.yourcompany.collection». وعلى Google Play لا يمكن تغييره ولا إعادة استعماله. فلا تضعوا فيه اسم مقدّم الخدمة.`,
        `**أربعة مداخل بأيديكم:** حساب المطوّر، والمفتاح، والشيفرة المصدرية، والخادم مع قاعدته. وكلها مفتوحة بعنوان بريد تابع للشركة.`,
      ], after: [
        `**تجربة تقومون بها اليوم:** ادخلوا بأنفسكم إلى كل واحد منها. إذا اضطررتم إلى الاتصال بشخص ليفعل ذلك، فقد عرفتم ما يجب تسويته أولاً. ولحماية البيانات، اقرؤوا [كيف تؤمّنون تطبيقاً](${L.securite}).`,
      ] },
      { heading: 'التجارب: درج من الهواتف الحقيقية وصباح في المزرعة', body: [
        `المحاكي على الحاسوب مفيد للمطوّر، لكنه لا يعرف البطارية المتعبة ولا البخار ولا إعداد المصنّع المنسيّ. لا بد من أجهزة حقيقية: **درج** فيه حالات جردكم. جهاز قديم، وجهاز شبه ممتلئ، وجهاز نصّه مكبَّر.`,
        `هذه هي الحركات الست في المثال، وتُعاد على كل نسخة مقبولة.`,
      ], preOrdered: [
        `التثبيت، أو التحديث فوق النسخة القديمة، دون فقدان أي شيء.`,
        `التقاط صورة حين لا تبقى مساحة تقريباً.`,
        `إطفاء الشاشة والانتظار ساعة، ثم النظر في النقاط المحفوظة.`,
        `رفض كل الأذونات، وإتمام عملية جمع رغم ذلك.`,
        `ضبط النص على أكبر حجم، بالعربية ثم بالفرنسية.`,
        `تفعيل وضع الطيران، والعمل، ثم التأكّد من الإرسال عند عودة الشبكة.`,
      ], after: [
        `**ثم صباح المزرعة.** يركب شخص من الفريق الذي يبني التطبيق في الشاحنة في الساعة 5:00. لا يشرح شيئاً، بل يراقب. ولا يوجد اجتماع يعوّض هذه الرحلة.`,
        `**وبعد الإطلاق، تقارير الأعطال.** يرسل التطبيق بنفسه تقريراً حين ينغلق: النسخة والطراز والشاشة. ودونه لن تعرفوا سوى أنه «لا يعمل». أما كيف تُقرأ وما الذي يُصحَّح أولاً ففي [تطبيق يتعطّل عند زبائنكم](${L.plante}).`,
      ] },
      { heading: 'Kotlin أو Flutter أو دون برمجة أو الذكاء الاصطناعي: لكلٍّ دوره', body: [
        `لا داعي إلى الانحياز لفريق. السؤال الصحيح ليس «ما أفضل أداة؟»، بل «أيّها يصمد على هواتفي وعددها 14، ومن سيعرف كيف يعتني به؟».`,
      ], list: [
        `**لغتا Kotlin وJava، أي برمجة تطبيقات أندرويد مباشرةً.** أقصر طريق إلى الهاتف: البطارية وBluetooth وNFC وجديد النظام. وهي تخدم أندرويد وحده.`,
        `**إطارا Flutter وReact Native، شيفرة واحدة لأندرويد وiPhone.** اختيار جيّد لمعظم تطبيقات الشركات. الشاشات مشتركة، أما الأجزاء القريبة من الهاتف فتحتاج إلى عمل خاص بكل نظام. مقارنتنا: [Flutter أو React Native](${L.flutter}).`,
        `**البناء دون برمجة.** سريع لعرض شاشة أو قائمة أو استمارة. تحقّقوا مبكّراً من العمل والشاشة مطفأة، ومن الطابعة، ومن حجم الملف، فهناك يتوقف في الغالب. انظروا [ما الذي يصمد دون برمجة](${L.nocode}).`,
        `**الذكاء الاصطناعي.** يمكن إنشاء تطبيق أندرويد بالذكاء الاصطناعي والحصول على ملف APK أول مدهش. مرّروه على الحركات الست في القسم السابق. وهو أيضاً معين جيّد على كتابة الاختبارات. والبقية في [من النموذج الأولي إلى تطبيق في الخدمة](${L.ia}).`,
      ], after: [
        `**لديكم ملف APK يعمل عندكم فقط؟** لا ترموا شيئاً. سجّلوا الهواتف التي يفشل عليها وما كان يفعله كل شخص. ثم اسألوا من سيتولّى العمل عن ثلاثة أمور: أين تذهب البيانات، ومن يملك المفتاح، وما أقدم نسخة معلنة. هذه الأجوبة الثلاثة تقول هل يكفي الإصلاح أم يجب إعادة جزء منه.`,
      ] },
      { heading: 'إنشاء تطبيق أندرويد مجاناً: إلى أي حدّ؟', body: [
        `الأدوات الرسمية مجانية، وحولها أدوات جيّدة جداً. للتعلّم أو لتجربة فكرة على هاتفكم الخاص، يمكنكم الذهاب بعيداً دون إنفاق. **الحدّ ليس في الشاشة، بل في حياة التطبيق.**`,
      ], list: [
        `**الخادم** يجب أن يبقى مشتغلاً، حتى في الساعة 5:40.`,
        `**حسابات التوزيع** قد تتطلّب رسوماً ووثائق إثبات. اقرؤوا الصفحة الرسمية في يومها.`,
        `**الهواتف الحقيقية** من أجل التجارب.`,
        `**التحديثات،** حتى إن لم تغيّروا شيئاً: أندرويد يتطوّر، والمتجر يرفع كل سنة النسخة المستهدفة.`,
        `**شخص يردّ** حين يتصل جامع حليب قبل الفجر.`,
      ], after: [
        `وانظروا أيضاً إلى ما تحتفظ به أدوات البناء «المجانية» لنفسها: شعارها، أو حدّ لعدد المستعملين، أو استحالة أخذ الشيفرة. لا تعطي هذه الصفحة أسعاراً لأنها تتوقف على مشروعكم.`,
      ] },
      { heading: 'أندرويد أولاً ثم iPhone، أم الاثنان معاً؟', body: [
        `الجواب في جردكم، لا في رأي أحد.`,
      ], list: [
        `**أندرويد أولاً** إذا كان الفريق لا يملك إلا هواتف أندرويد، أو إذا كان على التطبيق أن يتحدّث مع ميزان أو طابعة اختيرا من قبل. نتعلّم على نظام واحد ثم نتوسّع.`,
        `**الاثنان منذ البداية** إذا كان التطبيق لزبائنكم، في الجزائر أو في الخارج، وكانت قائمتكم تُظهر النظامين. فالفئة المنسيّة تشتكي بصوت أعلى من شكر الفئة الأخرى.`,
        `**نظام iPhone أولاً** نادر لفريق ميداني، وممكن لجمهور محدّد. تأكّدوا من ذلك لدى عشرين شخصاً حقيقياً.`,
      ], after: [
        `**الخادم نفسه يخدم النظامين.** إذا بُني الجزء المشترك جيّداً، فإن إضافة iPhone لاحقاً لا تغيّر القاعدة ولا القواعد ولا شاشة المكتب. ويبقى توقيع آخر ومتجر آخر وسلسلة أخرى من التجارب.`,
      ] },
      { heading: 'النسخة الأولى، مع إثبات في كل مرحلة', body: [
        `تنتهي المرحلة حين يمكن عرضها على هاتف حقيقي، في الخارج. لا حين يقول أحدهم إنها انتهت.`,
      ], preOrdered: [
        `**الجرد وأقدم نسخة مقبولة.** الإثبات: صفحة واحدة يوقّعها المسؤول عن الجولات.`,
        `**عملية جمع كاملة:** اختيار المزرعة، وتسجيل اللترات، والتقاط الصورة، والإرسال. الإثبات: يرى المكتب اللترات وصورة وعاء حقيقي.`,
        `**الشيء نفسه دون شبكة.** الإثبات: ثلاث مزارع في وضع الطيران، ثم ثلاثة أسطر في المكتب دون تكرار.`,
        `**الهواتف الخمسة في الساعة 5:40.** الإثبات: كل واحد منها ينهي جولة، بما في ذلك الهاتف الممتلئ والهاتف الذي يرفض كل شيء.`,
        `**تغيير الطريق من المكتب.** الإثبات: يعرف المكتب من قرأه.`,
        `**تحديث في وسط الأسبوع.** الإثبات: الهواتف كلها وعددها 14 على النسخة الجديدة، ولم تختفِ أي عملية جمع.`,
      ], after: [
        `**ما يمكنه الانتظار.** الإحصاءات، والخريطة المباشرة، وiPhone، وفضاء المربّين. **وربما لا حاجة إليه أبداً:** تغيير الألوان، أو أداة مراسلة إضافية، أو لعبة نقاط. ابدؤوا بمتطوّعَين اثنين، لا بالفريق كله.`,
      ] },
      { heading: 'متى لا تحتاجون إلى تطبيق أندرويد', body: [
        `هذا خبر سارّ حين يكون الأمر كذلك. الذي يبرّر تثبيت تطبيق هو الهاتف نفسه. وإلا فهناك ما هو أبسط.`,
      ], list: [
        `**تكفي استمارة مشتركة** إذا كان ثلاثة أشخاص يرسلون بضعة أسطر في اليوم، والشبكة متوفّرة.`,
        `**تكفي صفحة ويب** إذا كان الناس يطّلعون أو يطلبون أو يملؤون شاشة من حين إلى آخر. لا شيء يُثبَّت ولا شيء يُحدَّث، وهواتف iPhone مشمولة.`,
        `**يكفي غالباً تطبيق ويب قابل للتثبيت** من أجل أيقونة وقليل من العمل دون اتصال. نقارن بينهما في [PWA أو تطبيق أصلي](${L.pwa}).`,
        `**تكفي رسالة** إذا كانت الحاجة الحقيقية هي التنبيه. واختيار القناة في [الإشعارات أو SMS أو WhatsApp](${L.notif}).`,
        `**تكفي أداة جاهزة** إذا كانت مهنتكم تشبه مهنة الجميع.`,
      ], after: [
        `**الاختبار في جملة واحدة:** «نحتاج إلى تطبيق مثبَّت لأن على الهاتف أن…» يعمل صباحاً كاملاً دون شبكة، أو يحفظ الموقع والشاشة مطفأة، أو يتحدّث مع طابعة، أو يقرأ بطاقة. إذا لم تجدوا نهاية الجملة، فابدؤوا بصفحة ويب.`,
      ] },
      { heading: 'صفحة واحدة تكتبونها قبل طلب عرض', body: [
        `بهذه الصفحة تجيب عدة شركات عن السؤال نفسه، ويمكن المقارنة بين أجوبتها.`,
      ], preOrdered: [
        `**العمل،** في جملة واحدة فيها الفعل: «جامع الحليب يثبت مروره ويسجّل اللترات.»`,
        `**جرد الهواتف،** ولو كان ناقصاً.`,
        `**أقدم نسخة** تريدونها، ومن سيبقى في الخارج.`,
        `**المكان والوقت:** ليل، برد، قفازات، وفي أي جزء من الطريق تغيب الشبكة.`,
        `**ما على الهاتف أن يفعله:** صورة، موقع، طباعة، ميزان، بطاقة. وما الذي يحدث إذا لم يستطع.`,
        `**ما يجب أن يستمر والشاشة مطفأة،** وما الذي يثبته ذلك.`,
        `**طريق التوزيع:** الجمهور، أو الفريق، أو ملف.`,
        `**اللغات،** والبرامج التي يجب ربطها.`,
        `**أسوأ صباح** عشتموه. احكوه كما حدث.`,
      ] },
      { heading: 'أفضل الشركات لتطوير تطبيق أندرويد في الجزائر', body: [
        `هذه الصفحة لا ترتّب أحداً. تعطيكم قوائم تذكر مصادرها، ثم الأسئلة نفسها للجميع.`,
      ], list: [
        `**أين تبحثون:** [شركات تطوير التطبيقات في الجزائر](${L.topApp})، و[دليل مطوّري تطبيقات الجوّال](${L.listApp})، و[منصات إيجاد مستقلّ في الجزائر](${L.freelance})، و[كل قوائمنا عن التقنية في الجزائر](${L.tech}).`,
        `**شركة أم مطوّر واحد؟** مطوّر تطبيقات أندرويد الجيّد الذي يعمل وحده يناسب أداة صغيرة محدّدة. وحين تحتاجون أيضاً إلى الخادم وشاشة المكتب والتجارب ومن يردّ على الهاتف بعد ذلك، يكون الفريق أكثر أماناً. للتوسّع: [كيف تختارون شركة تطبيقات جوّال](${L.societe}).`,
      ], after: [
        `وهذه سبعة أسئلة تطرحونها على كل شركة، بما فيها شركتنا.`,
      ], ordered: [
        `**«على أي هواتف ستجرّبون، ومن يوفّرها؟»** الجواب الجيّد ينطلق من جردكم.`,
        `**«ما أقدم نسخة تنصحون بها، ومن يبقى في الخارج؟»**`,
        `**«ماذا يفعل التطبيق حين تنطفئ الشاشة؟»** انتظروا جملة بسيطة وإشعاراً ظاهراً.`,
        `**«أروني التطبيق وكل الأذونات مرفوضة.»**`,
        `**«كيف يصل تصحيح يوم الثلاثاء إلى آخر هاتف؟»**`,
        `**«باسم من المفتاح وحساب المطوّر والشيفرة؟»** باسمكم، ومكتوب.`,
        `**«ما مصير ملف APK الموزَّع خارج Google Play في 2027؟»** على الشركة أن تعرف الصفحة الرسمية، وأن تقول ما لا تعرفه بعد.`,
      ] },
      { heading: 'Symloop: تطبيق للهواتف التي تستعملها فرقكم', body: [
        `Symloop شركة برمجيات في الجزائر العاصمة وسطيف. أكثر من 100 مشروع مُسلَّم. تبني برمجيات حسب الطلب، وتطبيقات iOS وأندرويد، ومنصات ويب، وبرمجيات SaaS، وأنظمة ذكاء اصطناعي.`,
        `التطبيق الناجح يُعرف على الطريق، لا في الاجتماع. وهذا ما تستلمونه معنا.`,
      ], list: [
        `**نطاق مكتوب قبل البدء.** الهواتف المعنيّة، وأقدم نسخة، وما يعمل والشاشة مطفأة، وما يبقى خارج المشروع.`,
        `**عرض كل أسبوعين.** تعالوا بأقدم هاتف في الفريق وجرّبوا بأنفسكم.`,
        `**الشيفرة والحسابات باسمكم.** حساب المطوّر والشيفرة والخادم ملك لكم.`,
        `**الهاتف والخادم وشاشة المكتب تحت سقف واحد.** الأجزاء الثلاثة تتحدّث معاً منذ البداية.`,
        `**ذكاء اصطناعي خاص إذا كان يفيدكم،** على خوادمكم أو في أوروبا. مثلاً لقراءة رقم في صورة.`,
        `**رأي خارجي يمكنكم الاطلاع عليه:** تقييم Symloop هو 5.0 على Clutch.`,
      ], after: [
        `الملبنة في هذه الصفحة من الخيال، ولا تصف أي زبون. لكن إذا كنتم تعرفون ذلك الصباح الذي يعمل فيه التطبيق في المكتب ولا يعمل على الطريق، فإن Symloop هي الفريق الذي تتحدّثون إليه.`,
        `للتوسّع: [تطبيقات iOS وأندرويد](${L.mobile})، و[برمجيات حسب الطلب](${L.soft})، و[الذكاء الاصطناعي](${L.ai}). ولتحكوا لنا قصة الساعة 5:40 عندكم: [اكتبوا إلى Symloop](${L.contact}).`,
      ] },
      { heading: 'أسئلة متكرّرة', body: [], faq: [
        { q: 'كيف يتم إنشاء تطبيق أندرويد؟', a: `اكتبوا أولاً العمل المطلوب وقائمة الهواتف الحقيقية. اختاروا أقدم نسخة أندرويد مقبولة، ثم ابنوا عملية واحدة كاملة من الهاتف إلى الخادم. جرّبوها على جهاز قديم وشبه ممتلئ، والشاشة مطفأة والأذونات مرفوضة. ثم اختاروا التوزيع: Google Play أو الفريق فقط أو ملف APK.` },
        { q: 'هل يمكن إنشاء تطبيق أندرويد مجاناً؟', a: `نعم، للتعلّم أو لتجربة فكرة، فالأدوات الرسمية مجانية. أما إبقاؤه حيّاً فيتطلّب خادماً وحسابات وهواتف حقيقية للتجربة وتحديثات وشخصاً يردّ. واقرؤوا أيضاً حدود أدوات البناء المجانية، وخاصة حقّكم في أخذ الشيفرة.` },
        { q: 'هل يمكن إنشاء تطبيق أندرويد بالذكاء الاصطناعي؟', a: `نعم. يعطي الذكاء الاصطناعي شاشة أولى بسرعة، وأحياناً ملف APK يُثبَّت. ثم تحقّقوا مما يخفيه العرض: أين تذهب البيانات، والعمل والشاشة مطفأة، والأذونات المرفوضة، والنسخ القديمة، ومفتاح التوقيع.` },
        { q: 'ما اللغة المناسبة لبرمجة تطبيقات أندرويد؟', a: `Kotlin هي الاختيار المباشر لأندرويد وحده، وما تزال Java حاضرة في مشاريع كثيرة. ويتيح Flutter وReact Native شيفرة مشتركة مع iPhone. اختاروا حسب وظائف الهاتف التي تحتاجونها، وحسب من سيعتني بالتطبيق لاحقاً.` },
        { q: 'ما أقدم نسخة أندرويد يجب قبولها؟', a: `النسخة التي يشير إليها جردكم. اكتبوا الهواتف، وانظروا كم يبقى منها في الخارج عند كل حدّ، ثم احسبوا النسخ التي يجب تجريبها. إذا كان جهاز أو جهازان فقط قديمين أكثر من اللازم، فقد يكون استبدالهما أبسط من دعمهما.` },
        { q: 'ما هو ملف APK؟', a: `هو الملف الذي يثبّت تطبيقاً على هاتف أندرويد. يمكن تسليمه مباشرةً، لكن كل تحديث يجب أن يُثبَّت باليد. وبالنسبة إلى تطبيق جديد، يطلب Google Play صيغة أخرى هي App Bundle، ثم ينتج بنفسه ملفات APK المناسبة لكل هاتف.` },
        { q: 'هل يمكن توزيع تطبيق أندرويد دون Google Play؟', a: `نعم، عبر متجر آخر أو رابط أو ضمن مجموعة تديرها الشركة. ويجري حالياً تطبيق التحقّق من هوية المطوّرين، وتعلن Google انتشاراً عالمياً ابتداءً من جانفي 2027. لم نجد تاريخاً خاصاً بالجزائر: راجعوا الصفحة الرسمية قبل التوزيع.` },
        { q: 'لماذا يتوقف تطبيقي حين تنطفئ الشاشة؟', a: `لأن أندرويد يوفّر البطارية، فالموقع والمهام محدودة في الخلفية. تحتاجون إلى خدمة معلنة بإشعار ظاهر تبدأ والشاشة مضاءة، أو إلى عمل مؤجَّل. وتضيف بعض الشركات المصنّعة إعداداتها الخاصة، ولذلك يجب التجريب على الهاتف الحقيقي.` },
        { q: 'لماذا يعمل ملف APK على هاتفي ولا يعمل على هواتف أخرى؟', a: `أكثر الأسباب شيوعاً نسخة أندرويد أقدم، أو تخزين ممتلئ، أو إذن مرفوض، أو نص مكبَّر، أو إعداد للبطارية. سجّلوا الطراز والنسخة والحركة بدقة عند كل فشل. وغالباً ما يظهر السبب مع الحالة الثالثة.` },
        { q: 'هل يجب إنشاء التطبيق لأندرويد وiOS في الوقت نفسه؟', a: `لفريق لا يملك إلا هواتف أندرويد، ابدؤوا بأندرويد. وللزبائن، انظروا إلى ما في أيديهم. الخادم وقاعدة البيانات يخدمان النظامين، فيمكن أن يأتي iPhone لاحقاً دون إعادة كل شيء.` },
        { q: 'لمن يجب أن يعود مفتاح التوقيع وحساب Google Play؟', a: `لشركتكم. دون مفتاح التطبيق لا يمكن تحديثه. افتحوا حساب المطوّر بعنوان بريد تابع للشركة، واحتفظوا بنسخة من المفاتيح في مكانين، وتأكّدوا من أنكم تستطيعون الدخول بأنفسكم.` },
        { q: 'من يمكنه تطوير تطبيق أندرويد في الجزائر؟', a: `شركة تتقن جزء الهاتف والخادم والتجارب على أجهزة حقيقية، بالعربية والفرنسية. Symloop شركة برمجيات في الجزائر العاصمة وسطيف، لديها أكثر من 100 مشروع مُسلَّم، وتبني تطبيقات iOS وأندرويد بنطاق مكتوب، وعرض كل أسبوعين، والشيفرة والحسابات باسم الزبون.` },
      ] },
    ],
    pullQuotes: [
      { after: 3, text: 'أقدم نسخة مقبولة تقول أولاً من يبقى في الخارج.' },
      { after: 13, text: '«إنه يعمل على هاتفي» عبارة تتحدّث عن هاتف واحد فقط.' },
    ],
    cta: { eyebrow: 'تطبيقكم على أندرويد', title: 'ما أقدم هاتف في فريقكم؟', body: 'لنبدأ به. Symloop، شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. نطاق مكتوب قبل البدء، وعرض كل أسبوعين، والشيفرة والحسابات باسمكم.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.iphone, kind: 'آيفون', name: 'إنشاء تطبيق آيفون: شاشة القفل والأدوات وFace ID وTestFlight' },
      { href: L.flutter, kind: 'الأدوات', name: 'Flutter أو React Native: الاختيار دون أن تكونوا مطوّرين' },
      { href: L.publier, kind: 'المتاجر', name: 'نشر تطبيق على Google Play وApp Store' },
      { href: L.horsligne, kind: 'الميدان', name: 'التطبيق دون اتصال والمزامنة' },
      { href: L.plante, kind: 'الجودة', name: 'تطبيق يتعطّل عند زبائنكم' },
      { href: L.maj, kind: 'الصيانة', name: 'تحديث تطبيق دون تعطيله' },
      { href: L.societe, kind: 'الاختيار', name: 'اختيار شركة تطبيقات جوّال' },
    ] },
  },
};

const KEYWORDS = "créer une application android, comment créer une application android, créer une application android gratuitement, créer une application android avec l'IA, développement application android, développement d'application Android Algérie, développeur application android, développer une application android, application android et ios, créer une application android et ios, fichier APK, créer un APK, APK ou Google Play, distribuer un APK sans Google Play, vérification des développeurs Android 2027, version minimale Android, permissions Android, application Android batterie arrière-plan, application Android hors ligne, service de premier plan Android, signature application Android, clé de signature, Kotlin ou Flutter, application Android pour équipe terrain, application Android sur mesure, meilleure entreprise développement application Android Algérie, société développement application Android Alger, qui peut développer une application Android en Algérie, create an Android app, how to create an Android app, Android app development, Android app development Algeria, Android app developer Algeria, create an Android app for free, create an Android app with AI, APK file, best Android app development company in Algeria, إنشاء تطبيق أندرويد, كيفية إنشاء تطبيق أندرويد, إنشاء تطبيق أندرويد مجانا, إنشاء تطبيق أندرويد بالذكاء الاصطناعي, برمجة تطبيقات أندرويد, تطوير تطبيقات أندرويد, مطور تطبيقات أندرويد, ملف APK, أفضل شركة تطوير تطبيقات أندرويد في الجزائر, شركة برمجة تطبيقات الجزائر, Symloop Android";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}

export async function getStaticProps({ locale }) {
  return { props: { ...(await serverSideTranslations(locale, ['common'])) } };
}
