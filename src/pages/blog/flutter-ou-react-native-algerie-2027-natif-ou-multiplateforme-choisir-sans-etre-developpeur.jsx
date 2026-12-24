import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/flutter-ou-react-native-algerie-2027-natif-ou-multiplateforme-choisir-sans-etre-developpeur.mjs';

const SLUG = 'flutter-ou-react-native-algerie-2027-natif-ou-multiplateforme-choisir-sans-etre-developpeur';
const FIGURES = ['couches', 'besoins', 'troisans'];
const DATE = '2026-12-03';
const I = (x) => '⁦' + x + '⁩';

const L = {
  android: '/blog/creer-une-application-android-algerie-2027-telephones-modestes-batterie-permissions-apk-google-play/',
  mobile: '/services/mobile/',
  contact: '/contact/',
  top: '/top-entreprises-developpement-application-algerie/',
  annuaire: '/entreprises-developpement-application-mobile-algerie/',
  apps: '/applications-algeriennes/',
  surmesure: '/developpement-logiciel-sur-mesure-algerie/',
  nocode: '/blog/application-no-code-algerie-2027-creer-sans-coder-ce-qui-tient-ou-est-le-mur-sortir-vers-le-code/',
  maquette: '/blog/maquette-application-mobile-algerie-2027-ecrans-etats-oublies-arabe-sans-reseau-avant-le-code/',
  pwa: '/blog/pwa-ou-application-native-algerie-2027-quand-application-web-installable-suffit-quand-il-faut-les-stores/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  maj: '/blog/mettre-a-jour-une-application-mobile-sans-la-casser-algerie-2027-compatibilite-api-deploiement-progressif-mise-a-jour-forcee-correctif/',
  bloquee: '/blog/mon-application-bloquee-chez-un-developpeur-disparu-reprendre-projet-algerie-2027/',
  lente: '/blog/application-lente-reseau-faible-algerie-2027-ce-qu-on-construit-pour-qu-elle-soit-rapide-poids-des-ecrans-cache-pagination-index-mesure/',
  publier: '/blog/comment-publier-une-application-algerie-2027-google-play-app-store-compte-au-nom-de-l-entreprise-tests-revue-refus-huit-semaines/',
  arabe: '/blog/application-en-arabe-et-en-francais-algerie-2027-droite-a-gauche-chiffres-dates-polices-traductions-darija-ce-qu-on-construit/',
  societe: '/blog/societe-developpement-application-mobile-algerie-2027-comment-choisir-comptes-stores-tests-90-jours/',
  cahier: '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/',
  delais: '/blog/combien-de-temps-pour-developper-application-plateforme-algerie-2027-delais-reels/',
  flutter: '/blog/developpement-flutter-algerie-2024/',
  rn: '/blog/developpement-react-native-algerie/',
};
// official documentation read on 3 December 2026
const X = {
  farch: 'https://docs.flutter.dev/resources/architectural-overview',
  fimp: 'https://docs.flutter.dev/perf/impeller',
  fplat: 'https://docs.flutter.dev/reference/supported-platforms',
  fchan: 'https://docs.flutter.dev/platform-integration/platform-channels',
  frtl: 'https://docs.flutter.dev/ui/internationalization',
  rncore: 'https://reactnative.dev/docs/intro-react-native-components',
  rnnat: 'https://reactnative.dev/docs/native-platform',
  rnenv: 'https://reactnative.dev/docs/environment-setup',
  rn82: 'https://reactnative.dev/blog/2025/10/08/react-native-0.82',
  rnver: 'https://reactnative.dev/releases/overview',
  rnrtl: 'https://reactnative.dev/docs/i18nmanager',
  rnint: 'https://reactnative.dev/docs/integration-with-existing-apps',
  kmp: 'https://kotlinlang.org/docs/multiplatform/kmp-overview.html',
  kmps: 'https://kotlinlang.org/docs/multiplatform/supported-platforms.html',
  gtarget: 'https://developer.android.com/google/play/requirements/target-sdk',
  g16: 'https://developer.android.com/guide/practices/page-sizes',
  gsign: 'https://developer.android.com/studio/publish/app-signing',
  apple: 'https://developer.apple.com/support/upcoming-requirements/',
  a252: 'https://developer.apple.com/app-store/review/guidelines/#2.5.2',
  alic: 'https://developer.apple.com/support/terms/apple-developer-program-license-agreement/',
  pubdis: 'https://dart.dev/tools/pub/publishing',
  pubver: 'https://dart.dev/tools/pub/verified-publishers',
};

const CONTENT = {
  fr: {
    kind: 'Application mobile · Trois devis · Algérie · 2027', title: 'Flutter ou React Native en Algérie (2027) : natif ou multiplateforme, choisir sans être développeur',
    dek: "Flutter ou React Native : pour la plupart des applications d'entreprise, les deux font le travail. Voici comment lire trois devis qui se contredisent, ce que le téléphone doit faire, une preuve de deux jours, trois ans d'entretien, douze questions de passation et ce qui reste si vous changez un jour.",
    publishedAt: 'Décembre 2026', readTime: '16 min de lecture', author: 'Symloop', about: ['Flutter ou React Native', 'Flutter vs natif', 'Application native', 'Kotlin Multiplatform', 'Framework application mobile', 'Algérie 2027'],
    intro: [
      "**Flutter ou React Native : pour la plupart des applications d'entreprise, les deux font le travail.** On choisit sur trois choses : l'équipe qui maintiendra, ce que le téléphone doit faire, ce qui existe déjà. Le natif, en Swift et en Kotlin, prend l'avantage quand l'application vit au plus près d'un appareil, quand un seul système suffit, ou quand une équipe native est déjà là.",
      "Vous avez trois devis sur la table. L'un dit Flutter, l'autre React Native, le troisième natif, et chacun explique que les deux autres se trompent. Cette page donne une méthode pour **décider sans être développeur, et pour ne pas rester bloqué**. La société de distribution prise en exemple est construite : les personnes, les devis et les nombres sont inventés.",
    ],
    sections: [
      { heading: 'Trois devis, trois « erreurs », et cinq questions qui décident', body: [
        "Le nom du cadre, le framework, prend toute la place dans les réunions. Il est rarement ce qui casse un projet. Un projet casse parce que l'imprimante choisie ne répond pas, parce que le téléphone du livreur a six ans, parce que la seule personne qui connaissait le code est partie. Cinq questions décident.",
      ], preOrdered: [
        "**Que doit faire le téléphone ?** Scanner, imprimer, suivre une tournée écran éteint, travailler sans réseau, jouer de la vidéo. Ou seulement afficher et remplir des fiches.",
        "**Quels téléphones les gens ont-ils en main ?** Les modèles réels, avec leur version, ceux de l'équipe et ceux des clients.",
        "**Qui s'en occupera dans trois ans ?** Le prestataire, votre équipe, quelqu'un d'autre. Cette personne existe-t-elle déjà ?",
        "**Qu'avez-vous déjà ?** Un site en React, une application Kotlin, une API, des maquettes.",
        "**Comment en sort-on ?** Ce qui reste dans votre main le jour où vous changez de cadre ou de prestataire.",
      ], after: [
        "**Le premier geste, aujourd'hui.** Répondez aux cinq sur une feuille, sans écrire un seul nom de technologie. Envoyez la même feuille aux trois prestataires. Leurs réponses deviennent comparables, et c'est souvent la première fois.",
      ] },
      { heading: 'Natif, multiplateforme, Kotlin Multiplatform, PWA : qui dessine, qui partage', body: [
        "Deux questions suffisent pour comprendre ces mots : qui dessine le bouton que l'on touche, et combien de fois écrit-on la règle qui est derrière.",
      ], list: [
        "**Application native.** Une application Android en Kotlin, une application iPhone en Swift. Le système dessine, et chaque règle s'écrit deux fois. Exemple : un outil de stock sur des terminaux Android durcis, avec leur gâchette.",
        "**Flutter.** Un seul code, en langage Dart. La documentation dit que Flutter a [« its own implementations of each UI control »](" + X.farch + "), ses propres boutons, et qu'il peint lui-même l'écran. Pour un appareil particulier, on ajoute [du code Kotlin et du code Swift](" + X.fchan + ").",
        "**React Native.** Un seul code, en JavaScript, écrit avec React. Ici, à l'exécution, [React Native crée les vues Android et iOS correspondantes](" + X.rncore + ") : ce sont les boutons du téléphone. Pour un appareil particulier, on ajoute [des modules natifs](" + X.rnnat + ").",
        "**Kotlin Multiplatform.** Un outil de JetBrains pour [partager du code Kotlin entre Android et iOS](" + X.kmp + "). On partage les règles et l'on garde des écrans natifs, ou l'on partage aussi les écrans avec Compose Multiplatform.",
        "**PWA.** Une page web qui s'installe sur l'écran d'accueil. Pas de store, une seule base, et moins d'accès au matériel : voir [PWA ou application native](" + L.pwa + ").",
      ], visual: 'couches', after: [
        "**Ce que la coupe montre.** Aucune des quatre voies n'est entièrement partagée. Dès qu'un appareil s'en mêle, une petite pièce s'écrit pour chaque système. Le devis doit dire laquelle, et par qui.",
        "**Kotlin Multiplatform vs Flutter,** la différence tient en une phrase : Flutter partage d'abord les écrans, Kotlin Multiplatform partage d'abord les règles et vous laisse choisir pour les écrans. La page officielle classe aujourd'hui [Android et iOS en « Stable », pour le cœur comme pour Compose Multiplatform](" + X.kmps + ").",
      ] },
      { heading: 'Flutter vs natif : quand le natif est la bonne réponse, et quand une page suffit', body: [
        "Trois voies raisonnables, trois moments différents. Cherchez le vôtre avant de lire les devis.",
      ], list: [
        "**Natif, un seul système.** Vos quarante agents ont le même terminal Android et n'auront jamais d'iPhone. Partager entre deux systèmes ne vous apporte rien.",
        "**Natif, au plus près d'un appareil.** Un lecteur, une balance, un capteur, une carte sans contact dont le fabricant ne fournit qu'une bibliothèque Kotlin ou Swift, utilisée toute la journée.",
        "**Natif, les nouveautés du système.** Widgets, montre, écran de verrouillage, voiture : si l'application vit là, le natif y arrive sans détour.",
        "**Natif, l'équipe est déjà là.** Deux personnes connaissent votre application Kotlin. Kotlin Multiplatform peut alors ajouter l'iPhone sans jeter leurs règles.",
        "**React Native, l'équipe web est en React.** Elle lira le code le premier jour. C'est un argument solide, et il ne dit rien contre Flutter.",
        "**Flutter, les écrans sont très dessinés.** Un même dessin partout, des graphiques, des animations, aucune équipe web à rapprocher.",
        "**PWA, on consulte et on remplit avec du réseau.** Un catalogue, un formulaire, un suivi de commande. Le passage par les stores peut attendre.",
        "**Un outil sans code, on essaie encore l'idée.** Voir [ce qui tient en no code](" + L.nocode + ").",
      ], after: [
        "Si aucune ligne ne vous ressemble, vous êtes dans le cas le plus courant : des fiches, des listes, des photos, un peu de hors réseau, deux systèmes. Flutter et React Native y sont tous deux à l'aise, et l'équipe décide.",
      ] },
      { heading: 'Huit besoins, et ce que chacun demande', body: [
        "Prenez la liste de ce que l'application doit faire avec le téléphone. Chaque besoin tombe dans l'une de trois prises. **C'est un jugement construit, pour préparer vos questions : essayez-le sur le vrai téléphone.**",
      ], visual: 'besoins', after: [
        "**Scanner à la caméra.** Des paquets existent des deux côtés. La difficulté est dans l'entrepôt : une étiquette pliée, un film plastique, peu de lumière. Essayez dix étiquettes réelles.",
        "**Imprimante Bluetooth.** Le modèle exact décide. Demandez la référence écrite dans le devis, et une impression en arabe, car l'imprimante doit aussi savoir former les lettres ou recevoir une image.",
        "**Base sans réseau.** La base existe toute prête. La règle qui tranche entre deux modifications est à vous, voir [l'application hors ligne](" + L.horsligne + ").",
        "**Position, écran éteint.** Le système peut endormir l'application, et les constructeurs ajoutent leurs économies de batterie. À essayer une demi-journée, téléphone dans la poche.",
        "**Carte et itinéraire.** Un paquet, un compte et une clé. Le compte est à votre nom.",
        "**Gâchette d'un terminal.** Souvent propre à la marque : une petite pièce en Kotlin, quel que soit le cadre.",
        "**Notifications.** Un paquet. À vérifier application fermée, sur plusieurs marques.",
        "**Vidéo longue ou en direct.** Le réseau, la chaleur et la batterie décident avant le cadre.",
      ] },
      { heading: 'Les téléphones que vos équipes ont vraiment en main', body: [
        "Un cadre de développement a un âge minimum. La page de Flutter lue le 3 décembre 2026 indique, pour Flutter 3.50, [Android de l'API 24 à 37 et iOS de 15 à 27](" + X.fplat + "), l'API 24 étant Android 7. React Native, Kotlin et vos paquets ont chacun leur propre limite : demandez la page officielle correspondante, et sa date.",
      ], preOrdered: [
        "**Faites le relevé en une matinée.** Chacun ouvre « À propos du téléphone » et envoie trois lignes : marque, modèle, version. Pour les clients, regardez les statistiques de votre site.",
        "**Entourez le plus ancien que vous ne pouvez pas remplacer.** C'est lui qui servira à l'essai.",
        "**Ajoutez la place libre et la batterie.** Un téléphone plein refuse une mise à jour, une batterie fatiguée ferme l'application au milieu d'une tournée.",
        "**Notez le réseau.** Où perd-on la couverture ? Voir [une application rapide sur réseau faible](" + L.lente + ").",
        "**Écrivez la phrase au contrat.** « L'application fonctionne sur ces modèles, à ces versions, jusqu'à cette date. »",
      ], after: [
        "Un point propre à Flutter, pour un téléphone ancien : sa documentation indique que le moteur Impeller est [utilisé par défaut sur iOS et sur Android à partir de l'API 29](" + X.fimp + "). Sur un appareil plus ancien, l'affichage passe par un autre chemin. Cela se regarde en main, avec vos écrans.",
      ] },
      { heading: 'Trois devis décodés : la société de distribution', body: [
        "**Exemple construit.** Trente livreurs sur Android, quatre commerciaux sur iPhone. Le livreur scanne les cartons, travaille sans réseau, fait signer, imprime un bon en arabe sur une imprimante Bluetooth portable, et sa tournée est suivie écran éteint. A propose Flutter, B propose React Native, C propose du natif. Sept questions les rendent comparables.",
      ], preOrdered: [
        "**Quelle imprimante, quelle référence ?** A : « imprimante Bluetooth ». B : un paquet nommé, qui ne cite pas ce modèle. C : la bibliothèque du fabricant, sur Android seulement.",
        "**L'iPhone est-il dedans ?** A : oui. B : oui. C : en deuxième phase, sans date.",
        "**Qui écrit les pièces Kotlin et Swift ?** A : « le plugin s'en charge ». B : une personne nommée pour Kotlin, personne pour Swift. C : les deux, par deux personnes.",
        "**Que se passe-t-il si deux livreurs modifient le même bon sans réseau ?** A : une règle écrite, avec un exemple. B : « synchronisation automatique ». C : une règle écrite pour Android.",
        "**Le bon en arabe, qui l'a déjà imprimé ?** A : jamais essayé. B : une photo du ticket. C : jamais essayé.",
        "**Quelle est la version la plus ancienne couverte ?** A : une version, avec la page. B : « toutes ». C : une version, avec la page.",
        "**Que recevons-nous pour reconstruire l'application sans vous ?** A : le dépôt et un guide. B : le dépôt. C : le dépôt, un guide et les versions des outils.",
      ], after: [
        "**Ce que l'on voit.** A est fort sur les conflits et les versions, vague sur l'imprimante. B a imprimé en arabe, et reste flou sur le hors réseau. C est complet sur Android et laisse les commerciaux attendre. Aucune de ces différences ne vient du nom du cadre.",
        "**La suite.** On renvoie à chacun les questions restées vides, puis on demande la même preuve aux deux meilleures réponses. Pour bâtir le document de départ, voir [le cahier des charges et les trois devis](" + L.cahier + ").",
      ] },
      { heading: 'La preuve de deux jours qui tranche', body: [
        "On ne demande pas une démonstration. On demande l'écran le plus dur, avec votre matériel, dans vos conditions. Deux jours de travail suffisent pour apprendre ce que dix réunions ne diront pas.",
      ], preOrdered: [
        "**Choisir l'écran le plus dur.** Ici : scanner un carton, enregistrer sans réseau, imprimer le bon en arabe.",
        "**Prêter le matériel.** L'imprimante exacte, dix étiquettes abîmées, et le téléphone le plus ancien de votre équipe.",
        "**Couper le réseau.** Mode avion, trois bons, fermer l'application, redémarrer le téléphone. En retrouve-t-on trois ?",
        "**Imprimer cinquante fois.** Puis éloigner l'imprimante, l'éteindre, la rallumer. L'application s'en remet-elle seule ?",
        "**Passer en arabe.** La flèche, la liste, un champ mêlé comme « ⁧بون ⁦BL-204 · 14:30⁩⁩ », et le ticket.",
        "**Mettre l'écran en veille une heure,** téléphone dans la poche, puis regarder ce que la position a gardé.",
        "**Reconstruire devant vous.** Un ordinateur qui n'a jamais vu le projet, le dépôt, le guide : l'application démarre, ou l'on note où cela bloque.",
        "**Écrire ce qui n'a pas marché.** Une page, signée par celui qui a fait l'essai.",
      ], after: [
        "**Lire le résultat.** Les deux cadres passent : choisissez l'équipe. Un seul passe : vous avez une raison qui porte un nom, l'imprimante ou la position. Aucun ne passe : c'est le matériel ou le besoin qu'il faut revoir, et vous l'apprenez avant de commencer.",
        "Avant la preuve, dessinez les états oubliés, sans réseau, refus, batterie faible : [la maquette](" + L.maquette + ") sert à cela.",
      ] },
      { heading: 'Ce que chaque année apporte, quel que soit le cadre', body: [
        "Une application mobile s'entretient. Les stores, les systèmes, les paquets et les téléphones bougent, en natif comme ailleurs. Avancez le train : chaque trimestre ajoute ce qu'il faut traiter.",
      ], visual: 'troisans', after: [
        "**Google Play, le niveau cible.** Depuis le 31 août 2026, une nouvelle application ou une mise à jour doit [viser Android 16, soit l'API 36](" + X.gtarget + "), avec des exceptions pour la montre, la voiture et la télévision. Une application existante doit viser au moins l'API 35 pour rester proposée aux nouveaux utilisateurs dont l'Android est plus récent que sa cible. La page excepte aussi les applications privées réservées à une organisation.",
        "**Google Play, les pages mémoire de 16 Ko.** Les applications qui visent Android 15 ou plus doivent les prendre en charge sur les appareils 64 bits, et à partir du 1er février 2027, [une mise à jour qui ne le fait pas ne pourra pas être publiée](" + X.g16 + "). Un seul paquet ancien, avec du code natif dedans, suffit à vous arrêter.",
        "**App Store.** Depuis le 28 avril 2026, les envois doivent être [construits avec Xcode 26 ou plus, et un SDK iOS 26](" + X.apple + "). Depuis le 9 septembre 2026, la même page demande de viser iOS 13 ou plus. Il faut donc un Mac récent, ou un service de construction, et quelqu'un qui sait où il est.",
        "**Ce que cela change dans un devis.** Une ligne « entretien », avec les quatre cases du dessin, le nom de la personne qui lit ces pages, et l'essai fait sur vos téléphones. La manière de livrer sans casser est dans [mettre à jour une application mobile](" + L.maj + ").",
      ] },
      { heading: 'Flutter vs React Native 2026 : ce que disent les documentations, au 3 décembre', body: [
        "Voici ce que les pages officielles écrivent aujourd'hui. Ce sont des faits à faire relire, sans gagnant.",
      ], list: [
        "**Flutter.** L'application est emballée [comme n'importe quelle application native](" + X.farch + "), avec un moteur embarqué. Sur iOS, [Impeller est le seul moteur de rendu](" + X.fimp + ").",
        "**React Native.** La version 0.82 est annoncée comme [la première à tourner entièrement sur la nouvelle architecture](" + X.rn82 + "). Un paquet jamais adapté devient donc une question à poser.",
        "**React Native et Expo.** Pour une nouvelle application, la documentation [recommande de passer par un framework comme Expo](" + X.rnenv + "), et précise que l'on peut s'en passer. Demandez lequel des deux choix est dans le devis.",
        "**React Native, le suivi.** L'équipe s'engage à maintenir [les trois dernières versions mineures](" + X.rnver + "). Si l'on ne monte pas de version, on sort du suivi.",
        "**Kotlin Multiplatform.** Le partage peut être [progressif, module par module](" + X.kmp + ") : réseau, stockage, puis règles.",
        "**Corriger sans repasser par le store.** La règle 2.5.2 d'Apple écarte le code téléchargé [« which introduces or changes features or functionality of the app »](" + X.a252 + "). Le contrat développeur, article 3.3.1(B), admet du code interprété sous conditions, dont celle de [ne pas changer l'objet principal de l'application](" + X.alic + ").",
      ], after: [
        "**Comment lire ce dernier point.** Certains outils promettent des corrections envoyées directement aux téléphones. Faites préciser ce qu'ils envoient, et gardez le store comme chemin normal. Pour une règle de store, c'est la page d'Apple ou de Google qui fait foi le jour du dépôt, voir [publier une application](" + L.publier + ").",
      ] },
      { heading: 'Les paquets : le risque que le devis ne montre pas', body: [
        "Une application moderne s'appuie sur des dizaines de paquets écrits par d'autres. C'est une bonne chose. Le risque est celui que plus personne ne suit, et qui porte votre imprimante. Vous pouvez lire une liste de paquets sans coder. Demandez un tableau de cinq colonnes.",
      ], list: [
        "**Le nom et à quoi il sert,** en une phrase que vous comprenez. Une ligne sans phrase est une question.",
        "**La date de la dernière version.** Un vieux paquet peut être simplement terminé. Un vieux paquet qui touche au Bluetooth, à la position ou aux notifications mérite une réponse.",
        "**Le propriétaire.** Une entreprise, une équipe, une seule personne. Sur pub.dev, le badge d'éditeur vérifié dit que [l'identité de l'éditeur a été vérifiée](" + X.pubver + "), ce qui ne dit rien de la qualité.",
        "**Les demandes ouvertes.** Lisez les titres des dix plus récentes. Votre modèle de téléphone y est-il ? Quelqu'un répond-il ?",
        "**Le remplaçant.** Un autre nom, ou « nous l'écrivons », ou « nous ne savons pas ». La troisième réponse est honnête et vous dit où regarder.",
      ], after: [
        "**Un signe clair.** Sur pub.dev, un auteur peut marquer son paquet comme abandonné : il reste en ligne avec [un badge « DISCONTINUED » bien visible](" + X.pubdis + "). Tapez les noms importants, cela prend dix minutes. Pour React Native, demandez si le paquet est compatible avec la nouvelle architecture.",
        "**Trois paquets méritent une décision à part :** celui de l'appareil, celui de la base sans réseau, celui des notifications. Le reste se remplace plus facilement.",
      ] },
      { heading: 'Qui maintiendra dans trois ans : douze questions de passation', body: [
        "Posez-les avant de signer, faites-les rejouer une fois par an. Une personne qui n'a pas écrit le code doit pouvoir répondre à toutes.",
      ], preOrdered: [
        "**Dépôt.** Où est le code, et l'organisation qui le contient est-elle la vôtre ?",
        "**Clés de signature.** Qui les a ? Pour Android, une application qui n'utilise pas la signature gérée par Google Play et dont la clé est perdue [perd la possibilité d'être mise à jour](" + X.gsign + ").",
        "**Comptes de stores.** À quel nom, et qui est administrateur ?",
        "**Versions écrites.** Le cadre, le langage, les outils, chaque paquet : un fichier le dit-il exactement ?",
        "**Paquets suivis.** La liste de cinq colonnes existe-t-elle, et de quand date-t-elle ?",
        "**Construction automatique.** Une machine construit-elle l'application à chaque changement, et à qui est-elle ?",
        "**Rapports de plantage.** Où arrivent-ils, et qui les lit ?",
        "**Essais.** Quels parcours sont rejoués avant chaque version, par une machine ou par une personne ?",
        "**Ordinateur neuf.** Combien d'étapes pour construire depuis zéro ? Qui l'a fait en dernier, et quand ?",
        "**Pièces natives.** Où sont les morceaux Kotlin et Swift, et qui sait les modifier ?",
        "**Services autour.** Carte, notifications, paiement, stockage : la liste des comptes et de leurs propriétaires.",
        "**Décisions.** Une page dit-elle pourquoi ce cadre, pourquoi ce paquet, ce qui a été essayé sans succès ?",
      ], after: [
        "Si vous ne deviez en garder que trois : le dépôt, les clés, l'ordinateur neuf. Une application que l'on sait reconstruire n'est jamais bloquée. Si la vôtre l'est déjà, commencez par [reprendre un projet dont le développeur a disparu](" + L.bloquee + ").",
      ] },
      { heading: "L'arabe, de droite à gauche, quel que soit le cadre", body: [
        "Les deux cadres savent retourner un écran. Flutter décrit [un réglage qui donne le sens du texte](" + X.frtl + ") à ses composants ; React Native fournit [un module pour lire et régler le sens de l'écran](" + X.rnrtl + "), et prévient qu'un élément placé en position absolue peut ne pas suivre. Reste tout ce que le cadre ne fait pas pour vous.",
      ], list: [
        "**Le sens des icônes.** La flèche retour se retourne, le logo et l'icône de lecture non.",
        "**Les mélanges.** Une référence, une heure, un numéro de téléphone au milieu d'une phrase arabe.",
        "**La police.** Lisible en petit, avec une hauteur de ligne qui laisse passer les points et les voyelles.",
        "**Le changement de langue.** Sans perdre la saisie en cours, et sans obliger à tout fermer, ou alors en le disant.",
        "**Ce qui sort de l'application.** PDF, e-mail, notification, ticket imprimé. Ce sont eux que l'on oublie.",
        "**Les listes qui glissent et les graphiques,** souvent dessinés par un paquet qui n'a jamais vu l'arabe.",
      ], after: [
        "Demandez une application de chaque prestataire, en arabe, sur un vrai téléphone. Le détail est dans [une application en arabe et en français](" + L.arabe + ").",
      ] },
      { heading: 'Changer de cadre plus tard : ce qui reste, ce qui se réécrit', body: [
        "La peur d'être bloqué est raisonnable. Elle diminue quand on voit les deux listes.",
      ], list: [
        "**Reste :** l'API et le serveur, la base de données, les maquettes, les textes dans chaque langue, la fiche de store et ses avis, les comptes, les règles écrites, les essais écrits en phrases.",
        "**Se réécrit :** les écrans, la base sur le téléphone, les pièces d'appareil, les automatismes de construction.",
        "**Dépend :** les règles. Placées sur le serveur, elles restent. Enfermées dans les écrans, elles se réécrivent.",
      ], after: [
        "**Cela donne un conseil pour aujourd'hui.** Faites écrire les règles importantes sur le serveur, et dans une page en français. Le jour où l'on change, on change la façade.",
        "**Ne réécrivez pas pour la mode.** Cinq signes justifient la question : un besoin du téléphone impossible à satisfaire après un essai sérieux ; un paquet central abandonné sans remplaçant ; une version si ancienne que monter revient à refaire ; plus personne pour maintenir, après une vraie recherche ; deux applications natives qui ne disent plus la même chose. Un seul de ces signes se traite souvent par une pièce. Trois méritent un plan.",
        "**Et l'on change écran par écran quand c'est possible.** Les documentations de [Flutter](" + X.farch + ") et de [React Native](" + X.rnint + ") décrivent l'ajout à une application existante ; demandez comment, et ce que les utilisateurs verront.",
      ] },
      { heading: 'Neuf signes d’une réponse faible dans un devis', body: [
        "Aucun ne condamne une équipe. Chacun appelle une question de plus.",
      ], preOrdered: [
        "Le cadre est choisi avant que l'on vous ait demandé ce que le téléphone doit faire.",
        "Les autres voies sont décrites comme des erreurs, sans un cas où elles conviendraient.",
        "« Compatible avec tous les téléphones », sans version et sans page.",
        "L'imprimante, le lecteur ou la balance n'ont pas de référence.",
        "« Hors ligne » tient en un mot, sans règle de conflit.",
        "L'iPhone apparaît dans le titre et disparaît dans le détail.",
        "L'arabe est « à traduire » : personne n'a parlé du sens de l'écran ni du ticket.",
        "L'entretien est absent, ou tient dans « corrections de bugs ».",
        "Le dépôt, les clés et les comptes sont remis « à la fin », sans nom et sans liste.",
      ], after: [
        "Le plus parlant est le deuxième. Une équipe qui connaît son outil sait dire dans quel cas elle ne le prendrait pas.",
      ] },
      { heading: 'Meilleur framework pour application mobile : la décision en sept lignes', body: [
        "Il n'y a pas de meilleur cadre en général, il y en a un pour votre feuille. Répondez dans l'ordre et arrêtez-vous à la première ligne qui décide.",
      ], preOrdered: [
        "**On consulte, on remplit, avec du réseau.** Une PWA d'abord.",
        "**Un seul système, ou un appareil toute la journée.** Le natif entre en tête de liste.",
        "**Une application Kotlin vivante, et l'iPhone à ajouter.** Regardez Kotlin Multiplatform.",
        "**Une équipe React qui restera.** React Native a un avantage clair chez vous.",
        "**Une équipe Flutter qui restera, ou des écrans très dessinés.** Flutter a un avantage clair chez vous.",
        "**Un besoin dans la troisième prise.** Faites la preuve de deux jours avant tout le reste.",
        "**Toujours égalité.** Prenez l'équipe dont la passation est la plus propre.",
      ], after: [
        "**Notez la décision sur une page :** la date, les cinq réponses, ce que l'on a essayé, ce qui ferait changer d'avis. Dans trois ans, elle vaudra plus que le nom du cadre. Pour caler le calendrier, voir [les délais réels de développement](" + L.delais + "). Pour aller plus loin sur chaque outil : [le développement Flutter](" + L.flutter + ") et [le développement React Native](" + L.rn + ").",
      ] },
      { heading: "Les meilleures entreprises d'application mobile Flutter ou React Native", body: [
        "**Cette page ne classe personne, et il n'existe pas de classement officiel.** Pour composer votre liste, partez de [la sélection sourcée d'entreprises de développement d'application](" + L.top + "), de [l'annuaire des entreprises d'application mobile](" + L.annuaire + ") et de [la liste des applications algériennes](" + L.apps + "). Les bonnes équipes se reconnaissent à six signes :",
      ], list: [
        "**Elles vous font installer une application à elles,** depuis un store, sur votre téléphone.",
        "**Elles la construisent devant vous,** depuis le dépôt, sur une machine.",
        "**Elles disent ce qu'elles ne prendraient pas,** et dans quel cas.",
        "**Elles demandent la référence de l'imprimante** avant de parler de cadre.",
        "**Elles montrent leur liste de paquets** sans qu'on insiste.",
        "**Elles nomment la personne** qui lira les pages des stores l'année prochaine.",
      ], after: [
        "La suite des questions est dans [comment choisir une société de développement mobile](" + L.societe + ").",
        "**Symloop construit des applications iOS et Android qui se transmettent.** Société de logiciel à Alger et à Sétif, elle développe aussi des plateformes web, des SaaS, des systèmes d'IA et des [logiciels sur mesure](" + L.surmesure + "). Sa [page de service mobile](" + L.mobile + ") présente le natif iOS, le natif Android, Flutter et React Native : le choix peut donc partir de votre besoin. Plus de 100 projets livrés, un périmètre écrit avant de commencer, une démo toutes les deux semaines, le code et les comptes à votre nom, 5,0 sur Clutch. Vous avez trois devis et un doute : [parlons-en](" + L.contact + ").",
      ] },
      { heading: 'Questions fréquentes', body: [], faq: [
        { q: 'Flutter ou React Native : lequel choisir ?', a: "Pour la plupart des applications d'entreprise, les deux font le travail. Prenez React Native si une équipe React restera près de l'application, Flutter si l'équipe Flutter est la plus solide ou si les écrans sont très dessinés. Si un appareil est au centre, faites une preuve de deux jours avant de choisir." },
        { q: "C'est quoi une application native, et un exemple ?", a: "C'est une application écrite avec les outils du système : Kotlin pour Android, Swift pour iPhone. Chaque système a son code. Exemple : un outil de stock sur des terminaux Android durcis, qui utilise leur gâchette toute la journée." },
        { q: 'Flutter vs natif : quand faut-il choisir le natif ?', a: "Quand un seul système suffit, quand un appareil particulier est utilisé toute la journée, quand l'application vit dans les nouveautés du système comme la montre ou les widgets, ou quand une équipe native est déjà là. Dans les autres cas, un code partagé évite d'écrire deux fois les écrans et les règles." },
        { q: 'Kotlin Multiplatform vs Flutter : quelle différence ?', a: "Flutter partage d'abord les écrans, dessinés par son propre moteur. Kotlin Multiplatform partage d'abord les règles et laisse des écrans natifs, ou partagés avec Compose Multiplatform. La page officielle lue le 3 décembre 2026 classe Android et iOS en « Stable » pour les deux. Il est naturel quand une application Kotlin existe déjà." },
        { q: 'Quel est le meilleur framework pour une application mobile, et peut-on en changer ?', a: "Il dépend de ce que le téléphone doit faire, de l'équipe et de ce qui existe. On peut en changer : l'API, la base, les maquettes, les textes, la fiche de store et les comptes restent, les écrans et les pièces d'appareil se réécrivent. Mettez les règles importantes sur le serveur pour garder ce choix ouvert." },
        { q: 'Quelle entreprise choisir en Algérie pour une application Flutter ou React Native ?', a: "Il n'existe pas de classement officiel. Choisissez celle qui vous fait installer une de ses applications, la construit devant vous et dit ce qu'elle ne prendrait pas. Symloop, à Alger et à Sétif, a livré plus de 100 projets, construit des applications iOS et Android, et laisse le code et les comptes au nom du client." },
      ] },
    ],
    pullQuotes: [
      { after: 5, text: 'Aucune de ces différences ne vient du nom du cadre.' },
      { after: 10, text: "Une application que l'on sait reconstruire n'est jamais bloquée." },
    ],
    cta: { eyebrow: 'Trois devis, un téléphone, une imprimante', title: "Parlons de l'écran le plus dur de votre application", body: "Le modèle de l'imprimante, le téléphone le plus ancien de l'équipe, ou simplement les trois devis : c'est assez pour commencer à parler, y compris pour conclure qu'une page installable suffit. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, code et comptes à votre nom, une démo toutes les deux semaines." },
    related: { label: 'À lire aussi', items: [
      { href: L.android, kind: 'Android', name: 'Créer une application Android pour les téléphones que les gens ont vraiment' },
      { href: L.mobile, kind: 'Services', name: 'Applications iOS et Android' },
      { href: L.pwa, kind: 'Choix', name: 'PWA ou application native' },
      { href: L.horsligne, kind: 'Terrain', name: 'Application hors ligne' },
      { href: L.maj, kind: 'Entretien', name: 'Mettre à jour sans casser' },
      { href: L.bloquee, kind: 'Reprise', name: 'Application bloquée' },
      { href: L.nocode, kind: 'Choix', name: 'Application no code' },
      { href: L.top, kind: 'Liste', name: "Entreprises de développement d'application" },
      { href: L.contact, kind: 'Contact', name: 'Parler de vos trois devis' },
    ] },
  },
  en: {
    kind: 'Mobile app · Three quotes · Algeria · 2027', title: 'Flutter or React Native in Algeria (2027): native or cross-platform, choosing without being a developer',
    dek: 'Flutter or React Native: for most business apps, both do the job. Here is how to read three quotes that contradict one another, what the phone must do, a two-day proof, three years of upkeep, twelve handover questions and what remains if you change one day.',
    publishedAt: 'December 2026', readTime: '16 min read', author: 'Symloop', about: ['Flutter or React Native', 'Flutter vs React Native', 'Flutter vs native', 'Native app', 'Kotlin Multiplatform', 'Mobile app framework', 'Algeria 2027'],
    intro: [
      '**Flutter or React Native: for most business apps, both do the job.** The choice rests on three things: the team that will maintain it, what the phone must do, and what already exists. Native, in Swift and Kotlin, takes the lead when the app lives very close to a device, when one system is enough, or when a native team is already there.',
      'You have three quotes on the table. One says Flutter, one says React Native, one says native, and each explains that the other two are mistaken. This page gives a method to **decide without being a developer, and without getting stuck**. The distribution company used as an example is constructed: the people, quotes and numbers are invented.',
    ],
    sections: [
      { heading: 'Three quotes, three “mistakes”, and five questions that decide', body: [
        'The name of the framework fills the meetings. It is seldom what breaks a project. A project breaks because the chosen printer does not answer, because the driver’s phone is six years old, because the only person who knew the code has left. Five questions decide.',
      ], preOrdered: [
        '**What must the phone do?** Scan, print, follow a round with the screen off, work offline, play video. Or only show and fill records.',
        '**Which phones do people hold?** The real models, with their version, in your team and among your customers.',
        '**Who will look after it in three years?** The provider, your own team, someone else. Does that person already exist?',
        '**What do you already have?** A React website, a Kotlin app, an API, designs.',
        '**How do you leave?** What stays in your hand on the day you change framework or provider.',
      ], after: [
        '**The first thing to do today.** Answer the five on one sheet, without writing a single technology name. Send the same sheet to the three providers. Their answers become comparable, often for the first time.',
      ] },
      { heading: 'Native, cross-platform, Kotlin Multiplatform, PWA: who draws, what is shared', body: [
        'Two questions are enough to understand these words: who draws the button you touch, and how many times the rule behind it is written.',
      ], list: [
        '**Native app.** An Android app in Kotlin, an iPhone app in Swift. The system draws, and each rule is written twice. Example: a stock tool on rugged Android terminals, with their trigger.',
        '**Flutter.** One codebase, in the Dart language. The documentation says Flutter has [“its own implementations of each UI control”](' + X.farch + ') and paints the screen itself. For a particular device, you add [Kotlin code and Swift code](' + X.fchan + ').',
        '**React Native.** One codebase, in JavaScript, written with React. Here, at runtime, [React Native creates the corresponding Android and iOS views](' + X.rncore + '): the buttons are the phone’s own. For a particular device, you add [native modules](' + X.rnnat + ').',
        '**Kotlin Multiplatform.** A JetBrains technology to [share Kotlin code between Android and iOS](' + X.kmp + '). You share the rules and keep native screens, or share the screens too with Compose Multiplatform.',
        '**PWA.** A web page that installs on the home screen. No store, a single base, and less access to the hardware: see [PWA or native app](' + L.pwa + ').',
      ], visual: 'couches', after: [
        '**What the section shows.** None of the four routes is entirely shared. As soon as a device is involved, a small piece is written for each system. The quote must say which one, and by whom.',
        '**Kotlin Multiplatform vs Flutter** fits in one sentence: Flutter shares the screens first, Kotlin Multiplatform shares the rules first and leaves you the choice for screens. The official page today rates [Android and iOS as “Stable”, for the core and for Compose Multiplatform](' + X.kmps + ').',
      ] },
      { heading: 'Flutter vs native: when native is the right answer, and when a page is enough', body: [
        'Three reasonable routes, three different moments. Find yours before reading the quotes.',
      ], list: [
        '**Native, one system.** Your forty agents hold the same Android terminal and will never have an iPhone. Sharing between two systems brings you nothing.',
        '**Native, very close to a device.** A reader, a scale, a sensor, a contactless card whose maker supplies only a Kotlin or Swift library, used all day long.',
        '**Native, the newest system features.** Widgets, watch, lock screen, car: if the app lives there, native reaches it directly.',
        '**Native, the team is already there.** Two people know your Kotlin app. Kotlin Multiplatform can then add the iPhone without throwing away their rules.',
        '**React Native, the web team works in React.** They will read the code on day one. It is a solid argument, and it says nothing against Flutter.',
        '**Flutter, the screens are heavily designed.** One drawing everywhere, charts, animations, no web team to bring closer.',
        '**PWA, people read and fill in with a network.** A catalogue, a form, an order tracker. The stores can wait.',
        '**A tool without code, the idea is still being tried.** See [what holds in no code](' + L.nocode + ').',
      ], after: [
        'If no line looks like you, you are in the most common case: records, lists, photos, some offline work, two systems. Flutter and React Native are both at ease there, and the team decides.',
      ] },
      { heading: 'Eight needs, and what each one asks for', body: [
        'Take the list of what the app must do with the phone. Each need lands on one of three panels. **This is a constructed judgement, to prepare your questions: test it on the real phone.**',
      ], visual: 'besoins', after: [
        '**Scan with the camera.** Packages exist on both sides. The difficulty is in the warehouse: a creased label, plastic film, poor light. Try ten real labels.',
        '**Bluetooth printer.** The exact model decides. Ask for the reference written in the quote, and a printout in Arabic, because the printer must also shape the letters or receive an image.',
        '**Offline database.** The database exists ready-made. The rule that settles two conflicting changes is yours, see [the offline app](' + L.horsligne + ').',
        '**Location, screen off.** The system may put the app to sleep, and manufacturers add their own battery savers. Test it for half a day, phone in the pocket.',
        '**Map and route.** A package, an account and a key. The account is in your name.',
        '**Terminal trigger.** Often specific to the maker: a small Kotlin piece, whatever the framework.',
        '**Notifications.** A package. Check with the app closed, on several brands.',
        '**Long or live video.** Network, heat and battery decide before the framework does.',
      ] },
      { heading: 'The phones your teams really hold', body: [
        'A framework has a minimum age. The Flutter page read on 3 December 2026 lists, for Flutter 3.50, [Android from API 24 to 37 and iOS from 15 to 27](' + X.fplat + '), API 24 being Android 7. React Native, Kotlin and your packages each have their own limit: ask for the matching official page, and its date.',
      ], preOrdered: [
        '**Take stock in one morning.** Everyone opens “About phone” and sends three lines: brand, model, version. For customers, look at your website statistics.',
        '**Circle the oldest one you cannot replace.** That is the one for the test.',
        '**Add free space and battery.** A full phone refuses an update, a tired battery closes the app in the middle of a round.',
        '**Note the network.** Where is coverage lost? See [a fast app on a weak network](' + L.lente + ').',
        '**Put the sentence in the contract.** “The app works on these models, at these versions, until this date.”',
      ], after: [
        'One point specific to Flutter, for an old phone: its documentation says the Impeller engine is [the default on iOS and on Android from API 29](' + X.fimp + '). On an older device, display takes another path. Look at it in hand, with your own screens.',
      ] },
      { heading: 'Three quotes decoded: the distribution company', body: [
        '**Constructed example.** Thirty drivers on Android, four sales reps on iPhone. The driver scans boxes, works offline, collects a signature, prints a note in Arabic on a portable Bluetooth printer, and the round is tracked with the screen off. A offers Flutter, B offers React Native, C offers native. Seven questions make them comparable.',
      ], preOrdered: [
        '**Which printer, which reference?** A: “Bluetooth printer”. B: a named package, which does not list this model. C: the maker’s library, on Android only.',
        '**Is the iPhone included?** A: yes. B: yes. C: in a second phase, with no date.',
        '**Who writes the Kotlin and Swift pieces?** A: “the plugin handles it”. B: a named person for Kotlin, nobody for Swift. C: both, by two people.',
        '**What happens if two drivers change the same note offline?** A: a written rule, with an example. B: “automatic synchronisation”. C: a written rule for Android.',
        '**Who has already printed the note in Arabic?** A: never tried. B: a photo of the ticket. C: never tried.',
        '**What is the oldest version covered?** A: a version, with the page. B: “all of them”. C: a version, with the page.',
        '**What do we receive to rebuild the app without you?** A: the repository and a guide. B: the repository. C: the repository, a guide and the tool versions.',
      ], after: [
        '**What appears.** A is strong on conflicts and versions, vague on the printer. B has printed in Arabic and stays blurred on offline work. C is complete on Android and leaves the sales reps waiting. None of these differences comes from the name of the framework.',
        '**What next.** Send each one the questions left empty, then ask the two best answers for the same proof. To build the starting document, see [the specification and the three quotes](' + L.cahier + ').',
      ] },
      { heading: 'The two-day proof that settles it', body: [
        'You do not ask for a demonstration. You ask for the hardest screen, with your hardware, in your conditions. Two days of work teach what ten meetings will not say.',
      ], preOrdered: [
        '**Choose the hardest screen.** Here: scan a box, save offline, print the note in Arabic.',
        '**Lend the hardware.** The exact printer, ten damaged labels, and the oldest phone in your team.',
        '**Cut the network.** Flight mode, three notes, close the app, restart the phone. Are there three?',
        '**Print fifty times.** Then move the printer away, switch it off, switch it on. Does the app recover by itself?',
        '**Switch to Arabic.** The arrow, the list, a mixed field such as “⁧بون ⁦BL-204 · 14:30⁩⁩”, and the ticket.',
        '**Let the screen sleep for an hour,** phone in the pocket, then look at what the location kept.',
        '**Rebuild in front of you.** A computer that has never seen the project, the repository, the guide: the app starts, or you note where it blocks.',
        '**Write down what did not work.** One page, signed by the person who ran the test.',
      ], after: [
        '**Reading the result.** Both frameworks pass: choose the team. Only one passes: you have a reason with a name, the printer or the location. Neither passes: the hardware or the need must be reviewed, and you learn it before starting.',
        'Before the proof, draw the forgotten states, no network, refusal, low battery: that is what [the mockup](' + L.maquette + ') is for.',
      ] },
      { heading: 'What each year brings, whatever the framework', body: [
        'A mobile app needs upkeep. Stores, systems, packages and phones move, in native as elsewhere. Move the train: each quarter adds what must be dealt with.',
      ], visual: 'troisans', after: [
        '**Google Play, target level.** Since 31 August 2026, a new app or an update must [target Android 16, that is API 36](' + X.gtarget + '), with exceptions for watch, car and television. An existing app must target at least API 35 to stay available to new users whose Android is newer than its target. The page also excepts private apps restricted to one organisation.',
        '**Google Play, 16 KB memory pages.** Apps targeting Android 15 or higher must support them on 64-bit devices, and from 1 February 2027 [an update that does not can no longer be released](' + X.g16 + '). One old package, with native code inside, is enough to stop you.',
        '**App Store.** Since 28 April 2026, uploads must be [built with Xcode 26 or later and an iOS 26 SDK](' + X.apple + '). Since 9 September 2026, the same page asks to target iOS 13 or later. So you need a recent Mac, or a build service, and someone who knows where it is.',
        '**What it changes in a quote.** An “upkeep” line, with the four boxes of the drawing, the name of the person who reads these pages, and the test done on your phones. How to ship without breaking is in [updating a mobile app](' + L.maj + ').',
      ] },
      { heading: 'Flutter vs React Native 2026: what the documentation says, on 3 December', body: [
        'Here is what the official pages write today. These are facts to check again, with no winner.',
      ], list: [
        '**Flutter.** The app is packaged [in the same way as any other native application](' + X.farch + '), with an engine inside. On iOS, [Impeller is the only rendering engine](' + X.fimp + ').',
        '**React Native.** Version 0.82 is announced as [the first to run entirely on the New Architecture](' + X.rn82 + '). A package that was never adapted therefore becomes a question to ask.',
        '**React Native and Expo.** For a new app, the documentation [recommends using a framework like Expo](' + X.rnenv + '), and says you can do without. Ask which of the two is in the quote.',
        '**React Native, support.** The team commits to maintaining [the latest three minor series](' + X.rnver + '). Without upgrades, you leave support.',
        '**Kotlin Multiplatform.** Sharing can be [gradual, module by module](' + X.kmp + '): network, storage, then rules.',
        '**Fixing without going through the store.** Apple’s rule 2.5.2 rules out downloaded code [“which introduces or changes features or functionality of the app”](' + X.a252 + '). The developer agreement, section 3.3.1(B), allows interpreted code under conditions, one being that it [does not change the primary purpose of the app](' + X.alic + ').',
      ], after: [
        '**How to read that last point.** Some tools promise fixes sent straight to the phones. Have them say what is sent, and keep the store as the normal route. For a store rule, the Apple or Google page on the day of submission prevails, see [publishing an app](' + L.publier + ').',
      ] },
      { heading: 'Packages: the risk the quote does not show', body: [
        'A modern app rests on dozens of packages written by others. That is a good thing. The risk is the one nobody follows any more, and which carries your printer. You can read a package list without coding. Ask for a table with five columns.',
      ], list: [
        '**The name and what it is for,** in a sentence you understand. A line without a sentence is a question.',
        '**The date of the latest release.** An old package may simply be finished. An old package that touches Bluetooth, location or notifications deserves an answer.',
        '**The owner.** A company, a team, a single person. On pub.dev, the verified publisher badge says [the publisher’s identity was verified](' + X.pubver + '), which says nothing about quality.',
        '**The open issues.** Read the titles of the ten most recent. Is your phone model there? Does anyone answer?',
        '**The replacement.** Another name, or “we write it”, or “we do not know”. The third answer is honest and tells you where to look.',
      ], after: [
        '**One clear sign.** On pub.dev, an author can mark a package as discontinued: it stays online with [a clear “DISCONTINUED” badge](' + X.pubdis + '). Type in the important names, it takes ten minutes. For React Native, ask whether the package supports the New Architecture.',
        '**Three packages deserve a decision of their own:** the device one, the offline database one, the notifications one. The others are easier to replace.',
      ] },
      { heading: 'Who will maintain it in three years: twelve handover questions', body: [
        'Ask them before signing, have them replayed once a year. Someone who did not write the code must be able to answer them all.',
      ], preOrdered: [
        '**Repository.** Where is the code, and is the organisation that holds it yours?',
        '**Signing keys.** Who has them? On Android, an app that does not use Play App Signing and whose key is lost [can no longer be updated](' + X.gsign + ').',
        '**Store accounts.** In whose name, and who is the administrator?',
        '**Pinned versions.** Framework, language, tools, each package: does a file say exactly which?',
        '**Followed packages.** Does the five-column list exist, and how old is it?',
        '**Automatic build.** Does a machine build the app at each change, and whose is it?',
        '**Crash reports.** Where do they arrive, and who reads them?',
        '**Tests.** Which journeys are replayed before each release, by a machine or by a person?',
        '**New computer.** How many steps to build from zero? Who did it last, and when?',
        '**Native pieces.** Where are the Kotlin and Swift parts, and who can change them?',
        '**Services around.** Map, notifications, payment, storage: the list of accounts and their owners.',
        '**Decisions.** Does a page say why this framework, why this package, what was tried and failed?',
      ], after: [
        'If you keep only three: the repository, the keys, the new computer. An app you know how to rebuild is never stuck. If yours already is, start with [taking over a project whose developer has disappeared](' + L.bloquee + ').',
      ] },
      { heading: 'Arabic, right to left, whatever the framework', body: [
        'Both frameworks know how to turn a screen around. Flutter describes [a setting that gives its components the text direction](' + X.frtl + '); React Native supplies [a module to read and set the screen direction](' + X.rnrtl + '), and warns that an absolutely positioned element may not follow. What remains is everything the framework does not do for you.',
      ], list: [
        '**The direction of icons.** The back arrow turns, the logo and the play icon do not.',
        '**Mixtures.** A reference, a time, a phone number inside an Arabic sentence.',
        '**The typeface.** Readable when small, with a line height that leaves room for dots and vowels.',
        '**Changing language.** Without losing what is being typed, and without forcing a full restart, or else by saying so.',
        '**What leaves the app.** PDF, e-mail, notification, printed ticket. These are the ones forgotten.',
        '**Sliding lists and charts,** often drawn by a package that has never seen Arabic.',
      ], after: [
        'Ask each provider for one app, in Arabic, on a real phone. The detail is in [an app in Arabic and French](' + L.arabe + ').',
      ] },
      { heading: 'Changing framework later: what stays, what is rewritten', body: [
        'The fear of being stuck is reasonable. It shrinks when you see the two lists.',
      ], list: [
        '**Stays:** the API and the server, the database, the designs, the texts in each language, the store listing and its reviews, the accounts, the written rules, the tests written as sentences.',
        '**Is rewritten:** the screens, the database on the phone, the device pieces, the build automations.',
        '**Depends:** the rules. Placed on the server, they stay. Locked inside the screens, they are rewritten.',
      ], after: [
        '**Hence one piece of advice for today.** Have the important rules written on the server, and on a page in plain language. On the day you change, you change the front.',
        '**Do not rewrite for fashion.** Five signs justify the question: a phone need impossible to meet after a serious test; a central package abandoned with no replacement; a version so old that upgrading amounts to redoing; nobody left to maintain it, after a real search; two native apps that no longer say the same thing. One of these is often handled with a piece. Three deserve a plan.',
        '**And change screen by screen when possible.** The documentation of [Flutter](' + X.farch + ') and of [React Native](' + X.rnint + ') describes adding them to an existing app; ask how, and what users will see.',
      ] },
      { heading: 'Nine signs of a weak answer in a quote', body: [
        'None condemns a team. Each calls for one more question.',
      ], preOrdered: [
        'The framework is chosen before anyone asked what the phone must do.',
        'The other routes are described as mistakes, without one case where they would fit.',
        '“Compatible with all phones”, with no version and no page.',
        'The printer, the reader or the scale has no reference.',
        '“Offline” is one word, with no conflict rule.',
        'The iPhone appears in the title and disappears in the detail.',
        'Arabic is “to be translated”: nobody mentioned the screen direction or the ticket.',
        'Upkeep is missing, or fits in “bug fixes”.',
        'The repository, keys and accounts are handed over “at the end”, with no name and no list.',
      ], after: [
        'The second is the most telling. A team that knows its tool can say in which case it would not use it.',
      ] },
      { heading: 'Best framework for a mobile app: the decision in seven lines', body: [
        'There is no best framework in general, there is one for your sheet. Answer in order and stop at the first line that decides.',
      ], preOrdered: [
        '**People read and fill in, with a network.** A PWA first.',
        '**One system, or a device all day long.** Native goes to the top of the list.',
        '**A living Kotlin app, and an iPhone to add.** Look at Kotlin Multiplatform.',
        '**A React team that will stay.** React Native has a clear advantage for you.',
        '**A Flutter team that will stay, or heavily designed screens.** Flutter has a clear advantage for you.',
        '**A need on the third panel.** Run the two-day proof before anything else.',
        '**Still level.** Take the team with the cleanest handover.',
      ], after: [
        '**Write the decision on one page:** the date, the five answers, what was tried, what would change your mind. In three years it will be worth more than the name of the framework. To set the calendar, see [real development times](' + L.delais + '). To go further on each tool: [Flutter development](' + L.flutter + ') and [React Native development](' + L.rn + ').',
      ] },
      { heading: 'The best Flutter or React Native mobile app companies', body: [
        '**This page ranks nobody, and there is no official ranking.** To build your list, start from [the sourced selection of app development companies](' + L.top + '), [the directory of mobile app companies](' + L.annuaire + ') and [the list of Algerian apps](' + L.apps + '). Good teams are recognised by six signs:',
      ], list: [
        '**They have you install an app of theirs,** from a store, on your phone.',
        '**They build it in front of you,** from the repository, on a machine.',
        '**They say what they would not choose,** and in which case.',
        '**They ask for the printer reference** before talking about a framework.',
        '**They show their package list** without being pressed.',
        '**They name the person** who will read the store pages next year.',
      ], after: [
        'The rest of the questions are in [how to choose a mobile development company](' + L.societe + ').',
        '**Symloop builds iOS and Android apps that can be handed over.** A software company in Algiers and Sétif, it also develops web platforms, SaaS, AI systems and [custom software](' + L.surmesure + '). Its [mobile service page](' + L.mobile + ') presents native iOS, native Android, Flutter and React Native, so the choice can start from your need. More than 100 projects delivered, a written scope before starting, a demo every two weeks, code and accounts in your name, 5.0 on Clutch. You have three quotes and a doubt: [let us talk](' + L.contact + ').',
      ] },
      { heading: 'Frequently asked questions', body: [], faq: [
        { q: 'Flutter or React Native: which one should I choose?', a: 'For most business apps, both do the job. Take React Native if a React team will stay close to the app, Flutter if the Flutter team is the strongest or the screens are heavily designed. If a device is at the centre, run a two-day proof before choosing.' },
        { q: 'What is a native app, with an example?', a: 'It is an app written with the system’s own tools: Kotlin for Android, Swift for iPhone. Each system has its code. Example: a stock tool on rugged Android terminals that uses their trigger all day long.' },
        { q: 'Flutter vs native: when should native be chosen?', a: 'When one system is enough, when a particular device is used all day, when the app lives in new system features such as the watch or widgets, or when a native team is already there. Otherwise, shared code avoids writing screens and rules twice.' },
        { q: 'Kotlin Multiplatform vs Flutter: what is the difference?', a: 'Flutter shares the screens first, drawn by its own engine. Kotlin Multiplatform shares the rules first and leaves native screens, or screens shared with Compose Multiplatform. The official page read on 3 December 2026 rates Android and iOS as “Stable” for both. It is natural when a Kotlin app already exists.' },
        { q: 'What is the best framework for a mobile app, and can it be changed?', a: 'It depends on what the phone must do, the team and what exists. It can be changed: the API, database, designs, texts, store listing and accounts stay, the screens and device pieces are rewritten. Keep the important rules on the server to leave that choice open.' },
        { q: 'Which company should I choose in Algeria for a Flutter or React Native app?', a: 'There is no official ranking. Choose the one that has you install one of its apps, builds it in front of you and says what it would not choose. Symloop, in Algiers and Sétif, has delivered more than 100 projects, builds iOS and Android apps, and leaves code and accounts in the client’s name.' },
      ] },
    ],
    pullQuotes: [
      { after: 5, text: 'None of these differences comes from the name of the framework.' },
      { after: 10, text: 'An app you know how to rebuild is never stuck.' },
    ],
    cta: { eyebrow: 'Three quotes, one phone, one printer', title: 'Let us talk about the hardest screen of your app', body: 'The printer model, the oldest phone in the team, or simply the three quotes: it is enough to start talking, including to conclude that an installable page will do. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. Written scope before starting, code and accounts in your name, a demo every two weeks.' },
    related: { label: 'Read next', items: [
      { href: L.android, kind: 'Android', name: 'Create an Android app for the phones people really hold' },
      { href: L.mobile, kind: 'Services', name: 'iOS and Android apps' },
      { href: L.pwa, kind: 'Choice', name: 'PWA or native app' },
      { href: L.horsligne, kind: 'Field', name: 'Offline app' },
      { href: L.maj, kind: 'Upkeep', name: 'Updating without breaking' },
      { href: L.bloquee, kind: 'Takeover', name: 'A stuck app' },
      { href: L.nocode, kind: 'Choice', name: 'No code app' },
      { href: L.top, kind: 'List', name: 'App development companies' },
      { href: L.contact, kind: 'Contact', name: 'Talk about your three quotes' },
    ] },
  },
  ar: {
    kind: 'تطبيق هاتف · ثلاثة عروض · الجزائر · ' + I('2027'), title: I('Flutter') + ' أم ' + I('React Native') + ' في الجزائر (' + I('2027') + '): أصلي أم متعدد المنصات، كيف تختار دون أن تكون مبرمجاً',
    dek: I('Flutter') + ' أم ' + I('React Native') + ': في معظم تطبيقات المؤسسات يؤدي كلاهما العمل. إليك كيف تقرأ ثلاثة عروض يناقض بعضها بعضاً، وما على الهاتف أن يفعله، وتجربة من يومين، وثلاث سنوات من الصيانة، واثني عشر سؤالاً للتسليم، وما يبقى لك إذا غيّرت يوماً.',
    publishedAt: 'ديسمبر 2026', readTime: '16 دقيقة قراءة', author: 'Symloop', about: ['Flutter أم React Native', 'الفرق بين Flutter وReact Native', 'تطبيق أصلي', 'Kotlin Multiplatform', 'إطار عمل تطبيقات الهاتف', 'الجزائر 2027'],
    intro: [
      '**' + I('Flutter') + ' أم ' + I('React Native') + ': في معظم تطبيقات المؤسسات يؤدي كلاهما العمل.** يُختار على ثلاثة أمور: الفريق الذي سيتولى الصيانة، وما على الهاتف أن يفعله، وما هو موجود أصلاً. أما التطبيق الأصلي، بلغتي ' + I('Swift') + ' و' + I('Kotlin') + '، فيتقدم حين يعيش التطبيق قريباً جداً من جهاز ما، أو حين يكفي نظام واحد، أو حين يكون الفريق الأصلي موجوداً.',
      'أمامك ثلاثة عروض. واحد يقول ' + I('Flutter') + '، والثاني ' + I('React Native') + '، والثالث أصلي، وكل منها يشرح أن الآخرين مخطئان. تعطيك هذه الصفحة طريقة **لتقرر دون أن تكون مبرمجاً، ودون أن تبقى عالقاً**. وشركة التوزيع المتخذة مثالاً افتراضية: الأشخاص والعروض والأعداد غير حقيقية.',
    ],
    sections: [
      { heading: 'ثلاثة عروض وثلاثة «أخطاء»، وخمسة أسئلة تحسم', body: [
        'اسم الإطار يملأ الاجتماعات، ونادراً ما يكون هو سبب تعثر المشروع. يتعثر المشروع لأن الطابعة المختارة لا تجيب، أو لأن هاتف الموصّل عمره ست سنوات، أو لأن الشخص الوحيد الذي يعرف الكود رحل. خمسة أسئلة تحسم.',
      ], preOrdered: [
        '**ماذا على الهاتف أن يفعل؟** المسح، والطباعة، وتتبع جولة والشاشة مطفأة، والعمل دون شبكة، وعرض فيديو. أو عرض البطاقات وملؤها فقط.',
        '**ما الهواتف التي في أيدي الناس؟** الطرازات الحقيقية مع نسخها، عند الفريق وعند الزبائن.',
        '**من سيعتني به بعد ثلاث سنوات؟** مقدم الخدمة، أو فريقك، أو شخص آخر. هل هذا الشخص موجود الآن؟',
        '**ماذا عندك من قبل؟** موقع بـ' + I('React') + '، أو تطبيق ' + I('Kotlin') + '، أو واجهة ' + I('API') + '، أو تصاميم.',
        '**كيف تخرج؟** ما يبقى في يدك يوم تغيّر الإطار أو مقدم الخدمة.',
      ], after: [
        '**أول ما تفعله اليوم.** أجب عن الخمسة في ورقة واحدة دون أن تكتب اسم أي تقنية. وأرسل الورقة نفسها إلى الثلاثة. تصير أجوبتهم قابلة للمقارنة، وكثيراً ما تكون هذه أول مرة.',
      ] },
      { heading: 'أصلي، متعدد المنصات، Kotlin Multiplatform، PWA: من يرسم، وما الذي يُشارَك', body: [
        'سؤالان يكفيان لفهم هذه الكلمات: من يرسم الزر الذي تلمسه، وكم مرة تُكتب القاعدة التي خلفه.',
      ], list: [
        '**تطبيق أصلي.** تطبيق أندرويد بلغة ' + I('Kotlin') + '، وتطبيق آيفون بلغة ' + I('Swift') + '. النظام يرسم، وكل قاعدة تُكتب مرتين. مثال: أداة مخزون على أجهزة أندرويد متينة تستعمل زر القارئ فيها.',
        '**' + I('Flutter') + '.** كود واحد بلغة ' + I('Dart') + '. تقول الوثائق إن لـ' + I('Flutter') + ' [تنفيذه الخاص لكل عنصر من عناصر الواجهة](' + X.farch + ')، وإنه يرسم الشاشة بنفسه. وللجهاز الخاص يضاف [كود ' + I('Kotlin') + ' وكود ' + I('Swift') + '](' + X.fchan + ').',
        '**' + I('React Native') + '.** كود واحد بلغة ' + I('JavaScript') + ' مكتوب بـ' + I('React') + '. وهنا، عند التشغيل، [ينشئ ' + I('React Native') + ' عناصر أندرويد و' + I('iOS') + ' المقابلة](' + X.rncore + '): الأزرار أزرار الهاتف. وللجهاز الخاص تضاف [وحدات أصلية](' + X.rnnat + ').',
        '**' + I('Kotlin Multiplatform') + '.** تقنية من ' + I('JetBrains') + ' [لمشاركة كود ' + I('Kotlin') + ' بين أندرويد و' + I('iOS') + '](' + X.kmp + '). تُشارَك القواعد وتبقى الشاشات أصلية، أو تُشارَك الشاشات أيضاً بواسطة ' + I('Compose Multiplatform') + '.',
        '**' + I('PWA') + '.** صفحة ويب تُثبَّت على الشاشة الرئيسية. بلا متجر، وبقاعدة واحدة، وبوصول أقل إلى العتاد: انظر [تطبيق ويب قابل للتثبيت أم تطبيق أصلي](' + L.pwa + ').',
      ], visual: 'couches', after: [
        '**ما يُظهره المقطع.** لا طريق من الأربعة مشترك بالكامل. ما إن يدخل جهاز في الأمر حتى تُكتب قطعة صغيرة لكل نظام. وعلى العرض أن يقول أي قطعة، ومن يكتبها.',
        '**' + I('Kotlin Multiplatform') + ' مقابل ' + I('Flutter') + '** في جملة واحدة: يشارك ' + I('Flutter') + ' الشاشات أولاً، ويشارك ' + I('Kotlin Multiplatform') + ' القواعد أولاً ويترك لك الاختيار في الشاشات. وتصنّف الصفحة الرسمية اليوم [أندرويد و' + I('iOS') + ' في مستوى «' + I('Stable') + '» للنواة ولـ' + I('Compose Multiplatform') + '](' + X.kmps + ').',
      ] },
      { heading: 'Flutter مقابل الأصلي: متى يكون الأصلي هو الجواب، ومتى تكفي صفحة', body: [
        'ثلاثة طرق معقولة، لثلاثة أوقات مختلفة. ابحث عن وقتك قبل أن تقرأ العروض.',
      ], list: [
        '**أصلي، نظام واحد.** أعوانك الأربعون يحملون جهاز أندرويد نفسه ولن يكون عندهم آيفون. المشاركة بين نظامين لا تفيدك بشيء.',
        '**أصلي، قريب جداً من جهاز.** قارئ أو ميزان أو مستشعر أو بطاقة دون تلامس لا يوفر صانعها إلا مكتبة ' + I('Kotlin') + ' أو ' + I('Swift') + '، وتُستعمل طوال اليوم.',
        '**أصلي، جديد النظام.** الأدوات المصغّرة والساعة وشاشة القفل والسيارة: إذا كان التطبيق يعيش هناك فالأصلي يصل مباشرة.',
        '**أصلي، الفريق موجود.** شخصان يعرفان تطبيقك بلغة ' + I('Kotlin') + '. يستطيع ' + I('Kotlin Multiplatform') + ' حينها أن يضيف آيفون دون رمي قواعدهما.',
        '**' + I('React Native') + '، فريق الويب يعمل بـ' + I('React') + '.** سيقرأ الكود من اليوم الأول. حجة متينة، ولا تقول شيئاً ضد ' + I('Flutter') + '.',
        '**' + I('Flutter') + '، شاشات كثيرة التصميم.** رسم واحد في كل مكان، ومخططات، وحركة، ولا فريق ويب تقرّبه منه.',
        '**' + I('PWA') + '، اطلاع وملء مع الشبكة.** فهرس أو استمارة أو تتبع طلبية. والمتاجر تستطيع أن تنتظر.',
        '**أداة بدون برمجة، ما زلت تجرّب الفكرة.** انظر [ما الذي يصمد بدون برمجة](' + L.nocode + ').',
      ], after: [
        'إذا لم يشبهك أي سطر فأنت في الحالة الأكثر شيوعاً: بطاقات وقوائم وصور وقليل من العمل دون شبكة ونظامان. ' + I('Flutter') + ' و' + I('React Native') + ' مرتاحان فيها، والفريق هو الذي يحسم.',
      ] },
      { heading: 'ثماني حاجات، وما تطلبه كل حاجة', body: [
        'خذ قائمة ما على التطبيق أن يفعله بالهاتف. كل حاجة تقع في إحدى ثلاث لوحات. **هذا تقدير افتراضي لتحضير أسئلتك: جرّبه على الهاتف الحقيقي.**',
      ], visual: 'besoins', after: [
        '**المسح بالكاميرا.** الحزم موجودة من الجهتين. والصعوبة في المستودع: ملصق مجعّد وغلاف بلاستيكي وضوء قليل. جرّب عشرة ملصقات حقيقية.',
        '**طابعة بلوتوث.** الطراز بالضبط هو الحاسم. اطلب المرجع مكتوباً في العرض، وطباعة بالعربية، فعلى الطابعة أيضاً أن تصل الحروف أو تستقبل صورة.',
        '**قاعدة دون شبكة.** القاعدة موجودة جاهزة. أما القاعدة التي تفصل بين تعديلين فهي لك، انظر [التطبيق دون شبكة](' + L.horsligne + ').',
        '**الموقع والشاشة مطفأة.** قد ينيم النظام التطبيق، ويضيف الصانعون وسائلهم لتوفير البطارية. تُجرَّب نصف يوم والهاتف في الجيب.',
        '**خريطة ومسار.** حزمة وحساب ومفتاح. والحساب باسمك.',
        '**زر القارئ المدمج.** كثيراً ما يخص الصانع: قطعة صغيرة بلغة ' + I('Kotlin') + ' مهما كان الإطار.',
        '**الإشعارات.** حزمة. تُفحص والتطبيق مغلق، على عدة علامات.',
        '**فيديو طويل أو مباشر.** الشبكة والحرارة والبطارية تحسم قبل الإطار.',
      ] },
      { heading: 'الهواتف التي في أيدي فرقك فعلاً', body: [
        'لكل إطار عمر أدنى. تذكر صفحة ' + I('Flutter') + ' المقروءة يوم ' + I('3') + ' ديسمبر ' + I('2026') + '، للنسخة ' + I('3.50') + '، [أندرويد من ' + I('API 24') + ' إلى ' + I('37') + ' و' + I('iOS') + ' من ' + I('15') + ' إلى ' + I('27') + '](' + X.fplat + ')، و' + I('API 24') + ' هو أندرويد ' + I('7') + '. ولكل من ' + I('React Native') + ' و' + I('Kotlin') + ' وحزمك حدّه: اطلب الصفحة الرسمية المقابلة وتاريخها.',
      ], preOrdered: [
        '**اجمع القائمة في صباح واحد.** يفتح كل واحد «حول الهاتف» ويرسل ثلاثة أسطر: العلامة والطراز والنسخة. وللزبائن انظر إحصاءات موقعك.',
        '**ضع دائرة حول أقدم هاتف لا تستطيع تغييره.** هو الذي يصلح للتجربة.',
        '**أضف المساحة الفارغة والبطارية.** الهاتف الممتلئ يرفض التحديث، والبطارية المتعبة تغلق التطبيق وسط الجولة.',
        '**سجّل الشبكة.** أين تنقطع التغطية؟ انظر [تطبيق سريع على شبكة ضعيفة](' + L.lente + ').',
        '**اكتب الجملة في العقد.** «يعمل التطبيق على هذه الطرازات، بهذه النسخ، حتى هذا التاريخ.»',
      ], after: [
        'نقطة تخص ' + I('Flutter') + ' على هاتف قديم: تقول وثائقه إن محرك ' + I('Impeller') + ' هو [المعتمد افتراضياً على ' + I('iOS') + ' وعلى أندرويد ابتداءً من ' + I('API 29') + '](' + X.fimp + '). وعلى جهاز أقدم يمر العرض من طريق آخر. انظر ذلك باليد، بشاشاتك أنت.',
      ] },
      { heading: 'ثلاثة عروض مفككة: شركة التوزيع', body: [
        '**مثال افتراضي.** ثلاثون موصّلاً على أندرويد، وأربعة تجاريين على آيفون. يمسح الموصّل الكراتين، ويعمل دون شبكة، ويأخذ التوقيع، ويطبع وصلاً بالعربية على طابعة بلوتوث محمولة، وتُتبَّع جولته والشاشة مطفأة. يقترح (أ) ' + I('Flutter') + '، ويقترح (ب) ' + I('React Native') + '، ويقترح (ج) الأصلي. سبعة أسئلة تجعلها قابلة للمقارنة.',
      ], preOrdered: [
        '**أي طابعة، وأي مرجع؟** (أ): «طابعة بلوتوث». (ب): حزمة مسماة لا تذكر هذا الطراز. (ج): مكتبة الصانع، على أندرويد فقط.',
        '**هل آيفون داخل العرض؟** (أ): نعم. (ب): نعم. (ج): في مرحلة ثانية دون تاريخ.',
        '**من يكتب قطع ' + I('Kotlin') + ' و' + I('Swift') + '؟** (أ): «الإضافة تتكفل». (ب): شخص مسمى لـ' + I('Kotlin') + '، ولا أحد لـ' + I('Swift') + '. (ج): الاثنتان، وشخصان لهما.',
        '**ماذا يحدث إذا عدّل موصّلان الوصل نفسه دون شبكة؟** (أ): قاعدة مكتوبة مع مثال. (ب): «مزامنة آلية». (ج): قاعدة مكتوبة لأندرويد.',
        '**من طبع الوصل بالعربية من قبل؟** (أ): لم يُجرَّب. (ب): صورة للتذكرة. (ج): لم يُجرَّب.',
        '**ما أقدم نسخة مغطاة؟** (أ): نسخة محددة مع الصفحة. (ب): «كلها». (ج): نسخة محددة مع الصفحة.',
        '**ماذا نستلم لنعيد بناء التطبيق من دونكم؟** (أ): المستودع ودليل. (ب): المستودع. (ج): المستودع ودليل ونسخ الأدوات.',
      ], after: [
        '**ما يظهر.** (أ) قوي في التعارض والنسخ، وغامض في الطابعة. (ب) طبع بالعربية، وبقي غير واضح في العمل دون شبكة. (ج) كامل على أندرويد ويترك التجاريين ينتظرون. ولا فرق من هذه الفروق يأتي من اسم الإطار.',
        '**ما بعد ذلك.** تعيد إلى كل واحد أسئلته الفارغة، ثم تطلب التجربة نفسها من أفضل جوابين. ولبناء وثيقة البداية انظر [دفتر الشروط والعروض الثلاثة](' + L.cahier + ').',
      ] },
      { heading: 'تجربة من يومين تحسم', body: [
        'لا تطلب عرضاً للتفرج. اطلب أصعب شاشة، بعتادك وفي ظروفك. يومان من العمل يعلّمان ما لا تقوله عشرة اجتماعات.',
      ], preOrdered: [
        '**اختر أصعب شاشة.** هنا: مسح كرتون، وحفظ دون شبكة، وطباعة الوصل بالعربية.',
        '**أعِر العتاد.** الطابعة نفسها، وعشرة ملصقات تالفة، وأقدم هاتف في فريقك.',
        '**اقطع الشبكة.** وضع الطيران، وثلاثة وصولات، وأغلق التطبيق، وأعد تشغيل الهاتف. هل تجدها ثلاثة؟',
        '**اطبع خمسين مرة.** ثم أبعد الطابعة وأطفئها وأشغلها. هل يعود التطبيق وحده؟',
        '**انتقل إلى العربية.** السهم والقائمة وحقل مختلط مثل «بون ' + I('BL-204 · 14:30') + '»، والتذكرة.',
        '**دع الشاشة تنام ساعة** والهاتف في الجيب، ثم انظر ما حفظه الموقع.',
        '**أعيدوا البناء أمامك.** حاسوب لم ير المشروع من قبل، والمستودع، والدليل: يشتغل التطبيق، أو تسجل أين توقف.',
        '**اكتب ما لم ينجح.** صفحة واحدة يوقعها من أجرى التجربة.',
      ], after: [
        '**قراءة النتيجة.** نجح الإطاران: اختر الفريق. نجح واحد: عندك سبب له اسم، الطابعة أو الموقع. لم ينجح أي منهما: العتاد أو الحاجة هو ما يُراجَع، وقد عرفت ذلك قبل البداية.',
        'وقبل التجربة ارسم الحالات المنسية، دون شبكة، ورفض، وبطارية ضعيفة: لهذا وُجد [تصميم الواجهة](' + L.maquette + ').',
      ] },
      { heading: 'ما تأتي به كل سنة، مهما كان الإطار', body: [
        'تطبيق الهاتف يحتاج إلى صيانة. المتاجر والأنظمة والحزم والهواتف تتحرك، في الأصلي كما في غيره. حرّك القطار: كل ثلاثي يضيف ما يجب معالجته.',
      ], visual: 'troisans', after: [
        '**' + I('Google Play') + '، مستوى الاستهداف.** منذ ' + I('31') + ' أوت ' + I('2026') + ' على التطبيق الجديد أو التحديث أن [يستهدف أندرويد ' + I('16') + '، أي ' + I('API 36') + '](' + X.gtarget + ')، مع استثناءات للساعة والسيارة والتلفاز. وعلى التطبيق الموجود أن يستهدف ' + I('API 35') + ' على الأقل ليبقى متاحاً للمستعملين الجدد الذين تفوق نسخة أندرويد عندهم مستوى استهدافه. وتستثني الصفحة أيضاً التطبيقات الخاصة المحصورة في مؤسسة واحدة.',
        '**' + I('Google Play') + '، صفحات الذاكرة ' + I('16 KB') + '.** على التطبيقات التي تستهدف أندرويد ' + I('15') + ' فما فوق أن تدعمها على أجهزة ' + I('64') + ' بت، وابتداءً من ' + I('1') + ' فيفري ' + I('2027') + ' [لا يمكن نشر تحديث لا يدعمها](' + X.g16 + '). وحزمة قديمة واحدة فيها كود أصلي تكفي لتوقفك.',
        '**' + I('App Store') + '.** منذ ' + I('28') + ' أفريل ' + I('2026') + ' يجب أن تكون الإرسالات [مبنية بـ' + I('Xcode 26') + ' أو أحدث وبحزمة ' + I('iOS 26') + '](' + X.apple + '). ومنذ ' + I('9') + ' سبتمبر ' + I('2026') + ' تطلب الصفحة نفسها استهداف ' + I('iOS 13') + ' أو أحدث. فيلزم حاسوب ' + I('Mac') + ' حديث أو خدمة بناء، وشخص يعرف أين هي.',
        '**ما يغيّره ذلك في العرض.** سطر «صيانة» فيه خانات الرسم الأربع، واسم الشخص الذي يقرأ هذه الصفحات، والتجربة على هواتفكم. وطريقة التسليم دون كسر في [تحديث تطبيق الهاتف](' + L.maj + ').',
      ] },
      { heading: 'Flutter vs React Native 2026: ما تقوله الوثائق يوم 3 ديسمبر', body: [
        'هذا ما تكتبه الصفحات الرسمية اليوم. وقائع تُعاد قراءتها، بلا فائز.',
      ], list: [
        '**' + I('Flutter') + '.** يُغلَّف التطبيق [كما يُغلَّف أي تطبيق أصلي آخر](' + X.farch + ')، وفيه محرك. وعلى ' + I('iOS') + ' [محرك الرسم الوحيد هو ' + I('Impeller') + '](' + X.fimp + ').',
        '**' + I('React Native') + '.** أُعلنت النسخة ' + I('0.82') + ' على أنها [الأولى التي تعمل كلياً على البنية الجديدة](' + X.rn82 + '). فالحزمة التي لم تُكيَّف تصير سؤالاً يُطرح.',
        '**' + I('React Native') + ' و' + I('Expo') + '.** للتطبيق الجديد [توصي الوثائق بالعمل مع إطار مثل ' + I('Expo') + '](' + X.rnenv + ')، وتذكر أنه يمكن الاستغناء عنه. اسأل أي الاختيارين في العرض.',
        '**' + I('React Native') + '، المتابعة.** يلتزم الفريق بصيانة [آخر ثلاث نسخ فرعية](' + X.rnver + '). ومن لا يرقّي يخرج من المتابعة.',
        '**' + I('Kotlin Multiplatform') + '.** يمكن أن تكون المشاركة [تدريجية، وحدة بعد وحدة](' + X.kmp + '): الشبكة ثم التخزين ثم القواعد.',
        '**التصحيح دون المرور بالمتجر.** تستبعد قاعدة ' + I('Apple') + ' رقم ' + I('2.5.2') + ' الكود المنزَّل [الذي يضيف وظائف إلى التطبيق أو يغيّرها](' + X.a252 + '). ويسمح عقد المطوّر، المادة ' + I('3.3.1(B)') + '، بكود مفسَّر بشروط، منها [ألا يغيّر الغرض الأساسي للتطبيق](' + X.alic + ').',
      ], after: [
        '**كيف تقرأ النقطة الأخيرة.** بعض الأدوات تعد بتصحيحات تُرسل مباشرة إلى الهواتف. اطلب تحديد ما تُرسله، واجعل المتجر الطريق العادي. وفي قواعد المتاجر، صفحة ' + I('Apple') + ' أو ' + I('Google') + ' يوم الإيداع هي المرجع، انظر [نشر تطبيق](' + L.publier + ').',
      ] },
      { heading: 'الحزم: الخطر الذي لا يُظهره العرض', body: [
        'يعتمد التطبيق الحديث على عشرات الحزم التي كتبها آخرون. وهذا أمر جيد. الخطر هو الحزمة التي لم يعد أحد يتابعها، والتي تحمل طابعتك. يمكنك أن تقرأ قائمة حزم دون برمجة. اطلب جدولاً من خمسة أعمدة.',
      ], list: [
        '**الاسم ولأي شيء يصلح،** في جملة تفهمها. السطر بلا جملة سؤال.',
        '**تاريخ آخر إصدار.** قد تكون الحزمة القديمة مكتملة فحسب. أما القديمة التي تمس البلوتوث أو الموقع أو الإشعارات فتستحق جواباً.',
        '**صاحبها.** شركة أو فريق أو شخص واحد. في ' + I('pub.dev') + ' تقول شارة الناشر الموثَّق إن [هوية الناشر قد تم التحقق منها](' + X.pubver + ')، ولا تقول شيئاً عن الجودة.',
        '**الطلبات المفتوحة.** اقرأ عناوين أحدث عشرة. هل طراز هاتفك بينها؟ وهل يجيب أحد؟',
        '**البديل.** اسم آخر، أو «نكتبه نحن»، أو «لا نعرف». والجواب الثالث صادق ويدلك أين تنظر.',
      ], after: [
        '**علامة واضحة.** في ' + I('pub.dev') + ' يستطيع صاحب الحزمة أن يعلن توقفها: تبقى على الخط مع [شارة «' + I('DISCONTINUED') + '» ظاهرة](' + X.pubdis + '). اكتب الأسماء المهمة في البحث، عشر دقائق تكفي. ومع ' + I('React Native') + ' اسأل هل تتوافق الحزمة مع البنية الجديدة.',
        '**ثلاث حزم تستحق قراراً خاصاً:** حزمة الجهاز، وحزمة القاعدة دون شبكة، وحزمة الإشعارات. والباقي أسهل في الاستبدال.',
      ] },
      { heading: 'من سيتولى الصيانة بعد ثلاث سنوات: اثنا عشر سؤالاً للتسليم', body: [
        'اطرحها قبل التوقيع، وأعد تجربتها مرة في السنة. على شخص لم يكتب الكود أن يستطيع الإجابة عنها كلها.',
      ], preOrdered: [
        '**المستودع.** أين الكود، وهل المنظمة التي تحويه لك؟',
        '**مفاتيح التوقيع.** عند من؟ في أندرويد، التطبيق الذي لا يستعمل توقيع ' + I('Google Play') + ' وضاع مفتاحه [يفقد إمكانية التحديث](' + X.gsign + ').',
        '**حسابات المتاجر.** باسم من، ومن هو المسيّر؟',
        '**النسخ المثبتة.** الإطار واللغة والأدوات وكل حزمة: هل يذكرها ملف بالضبط؟',
        '**الحزم المتابَعة.** هل توجد القائمة ذات الأعمدة الخمسة، ومن أي تاريخ؟',
        '**البناء الآلي.** هل تبني آلة التطبيق عند كل تغيير، ولمن هي؟',
        '**تقارير الأعطال.** إلى أين تصل، ومن يقرؤها؟',
        '**الاختبارات.** أي مسارات تُعاد قبل كل نسخة، بآلة أو بشخص؟',
        '**حاسوب جديد.** كم خطوة للبناء من الصفر؟ ومن فعل ذلك آخر مرة، ومتى؟',
        '**القطع الأصلية.** أين أجزاء ' + I('Kotlin') + ' و' + I('Swift') + '، ومن يعرف تعديلها؟',
        '**الخدمات المحيطة.** الخريطة والإشعارات والدفع والتخزين: قائمة الحسابات وأصحابها.',
        '**القرارات.** هل توجد صفحة تقول لماذا هذا الإطار، ولماذا هذه الحزمة، وما جُرّب ولم ينجح؟',
      ], after: [
        'إذا أردت ثلاثة فقط: المستودع، والمفاتيح، والحاسوب الجديد. التطبيق الذي تعرف كيف تعيد بناءه لا يبقى عالقاً أبداً. وإذا كان تطبيقك عالقاً الآن فابدأ بـ[استلام مشروع اختفى مطوّره](' + L.bloquee + ').',
      ] },
      { heading: 'العربية، من اليمين إلى اليسار، مهما كان الإطار', body: [
        'الإطاران يعرفان قلب الشاشة. يشرح ' + I('Flutter') + ' [إعداداً يعطي مكوّناته اتجاه النص](' + X.frtl + ')؛ ويوفر ' + I('React Native') + ' [وحدة لقراءة اتجاه الشاشة وضبطه](' + X.rnrtl + ')، وينبّه إلى أن العنصر الموضوع في مكان مطلق قد لا يتبع. ويبقى كل ما لا يفعله الإطار عنك.',
      ], list: [
        '**اتجاه الأيقونات.** سهم الرجوع ينقلب، أما الشعار وأيقونة التشغيل فلا.',
        '**الخلط.** مرجع أو ساعة أو رقم هاتف وسط جملة عربية.',
        '**الخط.** مقروء وهو صغير، مع ارتفاع سطر يترك مكاناً للنقاط والحركات.',
        '**تغيير اللغة.** دون فقدان ما يُكتب، ودون إغلاق كل شيء، أو مع التنبيه إلى ذلك.',
        '**ما يخرج من التطبيق.** ملف ' + I('PDF') + ' والبريد والإشعار والتذكرة المطبوعة. هذه هي التي تُنسى.',
        '**القوائم المنزلقة والمخططات،** وكثيراً ما ترسمها حزمة لم ترَ العربية قط.',
      ], after: [
        'اطلب من كل واحد تطبيقاً بالعربية على هاتف حقيقي. والتفصيل في [تطبيق بالعربية والفرنسية](' + L.arabe + ').',
      ] },
      { heading: 'تغيير الإطار لاحقاً: ما يبقى وما يُعاد كتابته', body: [
        'الخوف من البقاء عالقاً معقول. ويصغر حين ترى القائمتين.',
      ], list: [
        '**يبقى:** واجهة ' + I('API') + ' والخادم، وقاعدة البيانات، والتصاميم، والنصوص بكل لغة، وصفحة المتجر وتقييماتها، والحسابات، والقواعد المكتوبة، والاختبارات المكتوبة جملاً.',
        '**يُعاد كتابته:** الشاشات، والقاعدة على الهاتف، وقطع الأجهزة، وآليات البناء.',
        '**حسب الحالة:** القواعد. إذا وُضعت على الخادم بقيت. وإذا حُبست في الشاشات أُعيدت كتابتها.',
      ], after: [
        '**ومن هنا نصيحة لليوم.** اطلب كتابة القواعد المهمة على الخادم، وفي صفحة بلغة واضحة. يوم تغيّر، تغيّر الواجهة.',
        '**لا تعد الكتابة من أجل الموضة.** خمس علامات تبرر السؤال: حاجة من الهاتف استحالت بعد تجربة جدية؛ حزمة مركزية متروكة بلا بديل؛ نسخة قديمة إلى حد أن ترقيتها تساوي إعادة العمل؛ لم يبق من يتولى الصيانة بعد بحث حقيقي؛ تطبيقان أصليان لم يعودا يقولان الشيء نفسه. علامة واحدة تُعالَج غالباً بقطعة. وثلاث تستحق خطة.',
        '**وغيّر شاشة بعد شاشة متى أمكن.** تشرح وثائق [' + I('Flutter') + '](' + X.farch + ') و[' + I('React Native') + '](' + X.rnint + ') الإضافة إلى تطبيق موجود؛ اسأل كيف، وماذا سيرى المستعملون.',
      ] },
      { heading: 'تسع علامات لجواب ضعيف في عرض', body: [
        'لا علامة منها تدين فريقاً. وكل واحدة تستدعي سؤالاً إضافياً.',
      ], preOrdered: [
        'اختير الإطار قبل أن يسألك أحد ماذا على الهاتف أن يفعل.',
        'تُوصف الطرق الأخرى بأنها أخطاء، دون حالة واحدة تناسبها.',
        '«متوافق مع كل الهواتف»، بلا نسخة وبلا صفحة.',
        'الطابعة أو القارئ أو الميزان بلا مرجع.',
        '«دون شبكة» في كلمتين، بلا قاعدة للتعارض.',
        'يظهر آيفون في العنوان ويختفي في التفصيل.',
        'العربية «للترجمة»: لم يذكر أحد اتجاه الشاشة ولا التذكرة.',
        'الصيانة غائبة، أو مختصرة في «تصحيح الأخطاء».',
        'المستودع والمفاتيح والحسابات تُسلَّم «في النهاية»، بلا اسم وبلا قائمة.',
      ], after: [
        'الثانية هي الأبلغ. الفريق الذي يعرف أداته يعرف أن يقول متى لا يستعملها.',
      ] },
      { heading: 'أفضل إطار عمل لتطبيق الهاتف: القرار في سبعة أسطر', body: [
        'لا يوجد أفضل إطار على العموم، يوجد واحد لورقتك. أجب بالترتيب وتوقف عند أول سطر يحسم.',
      ], preOrdered: [
        '**اطلاع وملء مع الشبكة.** صفحة ' + I('PWA') + ' أولاً.',
        '**نظام واحد، أو جهاز طوال اليوم.** يصعد الأصلي إلى رأس القائمة.',
        '**تطبيق ' + I('Kotlin') + ' حي، وآيفون يضاف.** انظر ' + I('Kotlin Multiplatform') + '.',
        '**فريق ' + I('React') + ' باقٍ.** لـ' + I('React Native') + ' أفضلية واضحة عندك.',
        '**فريق ' + I('Flutter') + ' باقٍ، أو شاشات كثيرة التصميم.** لـ' + I('Flutter') + ' أفضلية واضحة عندك.',
        '**حاجة في اللوحة الثالثة.** أجرِ تجربة اليومين قبل كل شيء.',
        '**ما زال التعادل.** خذ الفريق صاحب أنظف تسليم.',
      ], after: [
        '**اكتب القرار في صفحة:** التاريخ، والأجوبة الخمسة، وما جُرّب، وما الذي يغيّر رأيك. بعد ثلاث سنوات ستكون أثمن من اسم الإطار. ولضبط الرزنامة انظر [آجال التطوير الحقيقية](' + L.delais + '). وللتوسع في كل أداة: [تطوير ' + I('Flutter') + '](' + L.flutter + ') و[تطوير ' + I('React Native') + '](' + L.rn + ').',
      ] },
      { heading: 'أفضل شركات تطبيقات الهاتف بـFlutter أو React Native', body: [
        '**هذه الصفحة لا ترتب أحداً، ولا يوجد ترتيب رسمي.** لتكوين قائمتك ابدأ من [الاختيار الموثق لشركات تطوير التطبيقات](' + L.top + ') و[دليل شركات تطبيقات الهاتف](' + L.annuaire + ') و[قائمة التطبيقات الجزائرية](' + L.apps + '). وتُعرف الفرق الجيدة بست علامات:',
      ], list: [
        '**تجعلك تثبّت تطبيقاً لها** من متجر، على هاتفك.',
        '**تبنيه أمامك** من المستودع، على آلة.',
        '**تقول ما لا تختاره،** وفي أي حالة.',
        '**تسأل عن مرجع الطابعة** قبل الحديث عن الإطار.',
        '**تُريك قائمة حزمها** دون إلحاح.',
        '**تسمّي الشخص** الذي سيقرأ صفحات المتاجر في السنة المقبلة.',
      ], after: [
        'وبقية الأسئلة في [كيف تختار شركة تطوير تطبيقات الهاتف](' + L.societe + ').',
        '**' + I('Symloop') + ' تبني تطبيقات ' + I('iOS') + ' و' + I('Android') + ' قابلة للتسليم.** شركة برمجيات في الجزائر العاصمة وسطيف، تطوّر أيضاً منصات الويب و' + I('SaaS') + ' وأنظمة الذكاء الاصطناعي و[البرمجيات على المقاس](' + L.surmesure + '). وتعرض [صفحة خدمة الهاتف](' + L.mobile + ') عندها ' + I('iOS') + ' الأصلي و' + I('Android') + ' الأصلي و' + I('Flutter') + ' و' + I('React Native') + '، فينطلق الاختيار من حاجتك. أكثر من ' + I('100') + ' مشروع سُلّم، ونطاق مكتوب قبل البداية، وعرض كل أسبوعين، والكود والحسابات باسمك، و' + I('5.0') + ' على ' + I('Clutch') + '. عندك ثلاثة عروض وشك واحد: [لنتحدث](' + L.contact + ').',
      ] },
      { heading: 'أسئلة متكررة', body: [], faq: [
        { q: 'Flutter أم React Native: أيهما أختار؟', a: 'في معظم تطبيقات المؤسسات يؤدي كلاهما العمل. خذ ' + I('React Native') + ' إذا كان فريق ' + I('React') + ' سيبقى قريباً من التطبيق، و' + I('Flutter') + ' إذا كان فريقه هو الأمتن أو كانت الشاشات كثيرة التصميم. وإذا كان جهاز ما في القلب فأجرِ تجربة من يومين قبل الاختيار.' },
        { q: 'ما هو التطبيق الأصلي، وما مثاله؟', a: 'هو تطبيق يُكتب بأدوات النظام: ' + I('Kotlin') + ' لأندرويد و' + I('Swift') + ' لآيفون. لكل نظام كوده. مثال: أداة مخزون على أجهزة أندرويد متينة تستعمل زر القارئ طوال اليوم.' },
        { q: 'Flutter مقابل الأصلي: متى نختار الأصلي؟', a: 'حين يكفي نظام واحد، أو حين يُستعمل جهاز خاص طوال اليوم، أو حين يعيش التطبيق في جديد النظام كالساعة والأدوات المصغّرة، أو حين يكون الفريق الأصلي موجوداً. وفي غير ذلك يجنّبك الكود المشترك كتابة الشاشات والقواعد مرتين.' },
        { q: 'ما الفرق بين Kotlin Multiplatform وFlutter؟', a: 'يشارك ' + I('Flutter') + ' الشاشات أولاً ويرسمها محركه. ويشارك ' + I('Kotlin Multiplatform') + ' القواعد أولاً ويترك الشاشات أصلية، أو مشتركة بواسطة ' + I('Compose Multiplatform') + '. وتصنّف الصفحة الرسمية المقروءة يوم ' + I('3') + ' ديسمبر ' + I('2026') + ' أندرويد و' + I('iOS') + ' في مستوى «' + I('Stable') + '» للاثنين. وهو طبيعي حين يوجد تطبيق ' + I('Kotlin') + ' من قبل.' },
        { q: 'ما أفضل إطار عمل لتطبيق هاتف، وهل يمكن تغييره؟', a: 'الأمر يتبع ما على الهاتف أن يفعله، والفريق، والموجود. ويمكن تغييره: تبقى واجهة ' + I('API') + ' وقاعدة البيانات والتصاميم والنصوص وصفحة المتجر والحسابات، وتُعاد كتابة الشاشات وقطع الأجهزة. ضع القواعد المهمة على الخادم ليبقى هذا الاختيار مفتوحاً.' },
        { q: 'أي شركة أختار في الجزائر لتطبيق Flutter أو React Native؟', a: 'لا يوجد ترتيب رسمي. اختر التي تجعلك تثبّت أحد تطبيقاتها، وتبنيه أمامك، وتقول ما لا تختاره. و' + I('Symloop') + '، في الجزائر العاصمة وسطيف، سلّمت أكثر من ' + I('100') + ' مشروع، وتبني تطبيقات ' + I('iOS') + ' و' + I('Android') + '، وتترك الكود والحسابات باسم الزبون.' },
      ] },
    ],
    pullQuotes: [
      { after: 5, text: 'لا فرق من هذه الفروق يأتي من اسم الإطار.' },
      { after: 10, text: 'التطبيق الذي تعرف كيف تعيد بناءه لا يبقى عالقاً أبداً.' },
    ],
    cta: { eyebrow: 'ثلاثة عروض وهاتف وطابعة', title: 'لنتحدث عن أصعب شاشة في تطبيقك', body: 'طراز الطابعة، أو أقدم هاتف في الفريق، أو العروض الثلاثة وحدها: هذا يكفي لبداية الحديث، ولو انتهى إلى أن صفحة قابلة للتثبيت تكفيك. سلّمت ' + I('Symloop') + '، شركة البرمجيات في الجزائر العاصمة وسطيف، أكثر من ' + I('100') + ' مشروع. نطاق مكتوب قبل البداية، والكود والحسابات باسمك، وعرض كل أسبوعين.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.android, kind: 'أندرويد', name: 'إنشاء تطبيق أندرويد للهواتف التي يحملها الناس فعلاً' },
      { href: L.mobile, kind: 'خدمات', name: 'تطبيقات ' + I('iOS') + ' و' + I('Android') },
      { href: L.pwa, kind: 'اختيار', name: 'تطبيق ويب أم تطبيق أصلي' },
      { href: L.horsligne, kind: 'ميدان', name: 'تطبيق يعمل دون شبكة' },
      { href: L.maj, kind: 'صيانة', name: 'التحديث دون كسر' },
      { href: L.bloquee, kind: 'استلام', name: 'تطبيق عالق' },
      { href: L.nocode, kind: 'اختيار', name: 'تطبيق بدون برمجة' },
      { href: L.top, kind: 'قائمة', name: 'شركات تطوير التطبيقات' },
      { href: L.contact, kind: 'تواصل', name: 'تحدث معنا عن عروضك الثلاثة' },
    ] },
  },
};

const KEYWORDS = "flutter ou react native, flutter vs react native, flutter vs react native 2026, flutter vs natif, application native, application native exemple, application native c'est quoi, kotlin multiplatform vs flutter, framework application mobile, meilleur framework pour application mobile, natif ou multiplateforme, développement flutter algérie, développement react native algérie, application mobile algérie, flutter or react native, flutter vs native, native app, best mobile app framework, cross platform app algeria, Flutter أم React Native, الفرق بين Flutter و React Native, فلاتر أم رياكت نيتف, تطبيق أصلي, أفضل إطار عمل لتطبيقات الهاتف, تطوير تطبيقات الجزائر";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}
export async function getStaticProps({ locale }) { return { props: { ...(await serverSideTranslations(locale, ['common'])) } }; }
