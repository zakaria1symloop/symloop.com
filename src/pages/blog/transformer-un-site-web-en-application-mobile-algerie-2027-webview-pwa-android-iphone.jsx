import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/transformer-un-site-web-en-application-mobile-algerie-2027-webview-pwa-android-iphone.mjs';

const SLUG = 'transformer-un-site-web-en-application-mobile-algerie-2027-webview-pwa-android-iphone';
const FIGURES = ['voies', 'besoins', 'verger', 'source', 'semis'];
const DATE = '2026-12-24';

const L = {
  mobile: '/services/mobile/',
  soft: '/services/software-engineering/',
  ai: '/services/ai/',
  contact: '/contact/',
  tech: '/tech-algerie/',
  topApp: '/top-entreprises-developpement-application-algerie/',
  listApp: '/entreprises-developpement-application-mobile-algerie/',
  topWeb: '/top-agences-creation-site-web-algerie/',
  freelance: '/freelance-algerie/',
  pwa: '/blog/pwa-ou-application-native-algerie-2027-quand-application-web-installable-suffit-quand-il-faut-les-stores/',
  android: '/blog/creer-une-application-android-algerie-2027-telephones-modestes-batterie-permissions-apk-google-play/',
  iphone: '/blog/creer-une-application-iphone-algerie-2027-ecran-verrouille-widget-face-id-testflight-app-store/',
  web: '/blog/creer-une-application-web-algerie-2027-site-ou-application-comptes-roles-donnees-mise-en-ligne/',
  publier: '/blog/comment-publier-une-application-algerie-2027-google-play-app-store-compte-au-nom-de-l-entreprise-tests-revue-refus-huit-semaines/',
  flutter: '/blog/flutter-ou-react-native-algerie-2027-natif-ou-multiplateforme-choisir-sans-etre-developpeur/',
  offline: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  lente: '/blog/application-lente-reseau-faible-algerie-2027-ce-qu-on-construit-pour-qu-elle-soit-rapide-poids-des-ecrans-cache-pagination-index-mesure/',
  notif: '/blog/notifications-application-algerie-2027-push-sms-whatsapp-boite-in-app-quel-canal-pour-quel-message-pourquoi-elles-n-arrivent-pas-cout-par-envoi/',
  refonte: '/blog/refonte-site-web-algerie-2027-refaire-son-site-sans-perdre-google-redirections-contenu/',
  decisions: '/blog/creer-une-application-mobile-en-algerie-2027-sept-decisions-avant-janvier/',
  monetiser: '/blog/monetiser-une-application-mobile-algerie-2027-comment-une-app-gagne-de-l-argent-six-modeles/',
  api: '/blog/integrer-logiciel-existant-api-algerie-2027-comptabilite-erp-caisse-webhooks-exports-sans-api/',
  maj: '/blog/mettre-a-jour-une-application-mobile-sans-la-casser-algerie-2027-compatibilite-api-deploiement-progressif-mise-a-jour-forcee-correctif/',
  ia: '/blog/creer-une-application-avec-ia-algerie-2027-mobile-claude-prototype-a-application-en-service/',
  securite: '/blog/comment-securiser-une-application-mobile-ou-web-en-algerie-2027-donnees-clients-acces-verifies-sur-le-serveur-mots-de-passe-haches-mises-a-jour/',
  societe: '/blog/societe-developpement-application-mobile-algerie-2027-comment-choisir-comptes-stores-tests-90-jours/',
  // official pages, read on 24 December 2026
  aRules: 'https://developer.apple.com/app-store/review/guidelines/',
  aOpen: 'https://support.apple.com/guide/iphone/open-as-web-app-iphea86e5236/ios',
  wPush: 'https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/',
  gSpam: 'https://support.google.com/googleplay/android-developer/answer/9899034?hl=en',
  gMin: 'https://support.google.com/googleplay/android-developer/answer/9898783?hl=en',
  gTwa: 'https://developer.chrome.com/docs/android/trusted-web-activity/integration-guide',
  gOauth: 'https://developers.google.com/identity/protocols/oauth2/policies',
  mEdge: 'https://support.microsoft.com/en-us/topic/install-manage-or-uninstall-apps-in-microsoft-edge-0c156575-a94a-45e4-a54f-3a84846f6113',
};

const CONTENT = {
  fr: {
    kind: 'Du site à l’application · Raccourci, WebView, application mixte ou vraie application · Android, iPhone, Windows · Algérie · 2027',
    title: 'Transformer un site web en application mobile en Algérie (2027) : raccourci, webview ou vraie application, Android et iPhone',
    dek: 'Transformer un site web en application, ce n’est pas mettre le même site dans une boîte. On ne transplante pas une plante en repeignant le pot. La bonne nouvelle : la partie la plus longue à construire, le serveur, les données et les comptes, existe déjà, et on la garde. Cette page montre quatre façons de faire, ce que chacune apporte, et comment choisir la plus légère qui suffit.',
    publishedAt: 'Décembre 2026', readTime: '22 min de lecture', author: 'Symloop', about: ['Transformer un site web en application', 'Application web installable (PWA)', 'WebView et Trusted Web Activity', 'Application mixte', 'Application Android et iPhone', 'Convertisseurs de site en APK', 'API d’un site existant', 'Règles de Google Play et de l’App Store', 'Choisir une société d’application mobile'],
    intro: [
      `**Transformer un site web en application, c’est garder ce qui marche sous la surface et refaire ce que la main touche.** Le site a mis du temps à grandir. Il connaît vos produits, vos clients, vos règles. Rien de cela n’est à jeter.`,
      `Vous avez peut-être une boutique, un site de réservation ou un espace client, et vos clients demandent « la même chose en application ». Ou bien vous avez déjà essayé un convertisseur gratuit : l’APK s’ouvre, mais il déçoit, ou un magasin l’a refusé. Ou vous avez une plateforme web, et vous voulez entrer dans les téléphones. Cette page est écrite pour vous trois.`,
      `**Ce que cette page ne fait pas.** Elle ne donne ni prix, ni délai, ni conseil juridique. La pépinière, ses arbres et ses visiteurs sont des exemples construits. Les règles d’Apple, de Google et de Microsoft viennent de leurs propres pages, lues en décembre 2026. Elles changent : relisez-les avant de décider.`,
    ],
    sections: [
      { heading: 'La même pépinière, dans une boîte', body: [
        `Voici une scène construite pour l’exemple. Une pépinière, près d’une petite ville d’Algérie. Son site marche bien. On y trouve le catalogue des arbres, la réservation des jeunes plants avant la saison, et un calendrier d’entretien que les clients ouvrent chaque semaine : arroser, tailler, protéger du gel.`,
        `Un soir, le propriétaire tape « transformer site web en application ». Il colle l’adresse de son site, attend un peu, et reçoit un fichier APK. Il l’installe. Le logo s’affiche, puis la page d’accueil. Exactement la même.`,
        `Le lendemain, un client l’essaie au milieu de ses oliviers. Le menu apparaît deux fois. Il n’y a pas de réseau, l’écran reste blanc. Il touche le bouton retour, tout se ferme. Il rouvre, veut voir sa réservation, et doit se connecter encore.`,
        `**Le site n’était pas mauvais. On l’a déplacé avec son pot.** Il était fait pour une page, une souris et une bonne connexion. Personne ne lui a appris à vivre dans une poche.`,
      ] },
      { heading: '« La même chose en application » : ce que vos clients demandent vraiment', body: [
        `Personne ne rêve d’une application en soi. Derrière cette phrase, il y a presque toujours l’une de ces six demandes. Écoutez laquelle revient.`,
      ], list: [
        `**« Je veux la retrouver. »** Une icône, au lieu d’une adresse à taper.`,
        `**« Prévenez-moi. »** Mes plants sont prêts, il va geler, c’est le moment de tailler.`,
        `**« Je suis au verger, il n’y a pas de réseau. »** Lire quand même.`,
        `**« C’est lent. »** Attendre une page à chaque geste fatigue. Une partie se règle déjà sur le site : voyez [application lente et réseau faible](${L.lente}).`,
        `**« Je l’ai cherchée dans le magasin d’applications. »** Pour beaucoup de gens, une application vient de là.`,
        `**« Ça fait plus sérieux. »** C’est une question de confiance. Une fiche de magasin y aide, mais une application qui se ferme toute seule la détruit.`,
      ], after: [
        `**Demandez à dix clients.** Pas « voulez-vous une application ? », tout le monde dit oui. Demandez : « La dernière fois, qu’est-ce qui vous a manqué ? » Leur réponse décide de la suite, plus que la technologie.`,
      ] },
      { heading: 'Sous la terre : ce que votre site possède déjà', body: [
        `Un site a une partie que l’on voit et une partie que l’on ne voit pas. C’est la seconde qui a demandé le plus de travail. Regardez-la couche par couche.`,
      ], list: [
        `**Le serveur se garde.** C’est l’ordinateur qui répond quand quelqu’un ouvre une page. Il peut répondre aussi à une application.`,
        `**Les données se gardent.** Les arbres, les stocks, les réservations, l’historique. C’est votre trésor, et il ne doit exister qu’une fois.`,
        `**Les comptes se gardent.** Un client qui a un compte sur le site doit entrer dans l’application avec le même.`,
        `**Les règles se gardent.** « Pas plus de plants réservés que de plants disponibles », « la réservation ferme à la fin de la saison ». Si elles sont écrites sur le serveur, l’application les reçoit d’office.`,
        `**Les textes et les photos se gardent,** à condition de les alléger pour un petit écran.`,
      ], after: [
        `**Et ce qui ne se garde pas :** le grand menu du haut, les longues pages, les informations qui apparaissent quand on passe la souris, les formulaires de quinze champs, le pied de page. Tout cela répond à un bureau. Dans une main, au soleil, cela gêne.`,
        `Voilà pourquoi un projet qui part d’un bon site ne repart pas de zéro. **Il faut de nouvelles feuilles, pas de nouvelles racines.**`,
      ] },
      { heading: 'Votre site a-t-il une API ? La question en mots simples', body: [
        `Une API est un guichet. Une page web est faite pour être lue par une personne. Une API donne la même information à un programme, sans la décoration : « liste des oliviers disponibles », et la réponse tient en quelques lignes. Une vraie application a besoin de ce guichet. Une boîte, non : elle affiche les pages.`,
        `**Comment savoir ?** Posez cette question à la personne qui a construit le site : « Un autre programme peut-il lire le catalogue, connecter un client et créer une réservation, sans passer par les pages ? » Si elle répond « oui, voici la documentation », c’est gagné. Sinon, voici ce que l’on trouve le plus souvent.`,
      ], list: [
        `**WordPress.** Une API est livrée avec, pour les articles, les pages et les contenus de base. Les réservations et les espaces clients viennent d’extensions : vérifiez que chacune ouvre aussi la sienne.`,
        `**Shopify.** Une API existe pour construire une autre vitrine, y compris une application mobile, sur le même catalogue.`,
        `**PrestaShop.** Un service web existe. Il est fermé au départ, et il s’active dans les réglages.`,
        `**Un site sur mesure, ancien.** Le guichet n’existe peut-être pas. On ne jette rien pour autant : on ajoute une petite couche à côté, qui lit la même base et ouvre seulement les trois ou quatre portes dont l’application a besoin.`,
        `**Un site dont personne n’a plus les accès.** Commencez par récupérer le nom de domaine, l’hébergement et le code. L’application attendra.`,
      ], after: [
        `**N’ouvrez pas tout.** Chaque porte vérifie qui demande, et ce que cette personne a le droit de voir. La méthode, quand un logiciel n’a pas de guichet, est dans [relier un logiciel existant, avec ou sans API](${L.api}).`,
      ] },
      { heading: 'Quatre façons de convertir un site web en application', body: [
        `Entre « ne rien faire » et « tout refaire », il y a quatre marches. La différence n’est pas une question de goût. C’est le nombre d’écrans que l’on refait pour le téléphone.`,
        `**Choisissez une façon, et regardez ce qui change au-dessus de la terre.** En dessous, rien ne bouge.`,
      ], visual: 'voies', after: [
        `Dans l’exemple construit, le site a six écrans utiles : accueil, catalogue, conseils, réservation, calendrier, compte. Le raccourci et la boîte gardent les 6 et n’en refont aucun. L’application mixte en refait 2, le calendrier et le compte, donc 6 − 2 = 4 restent ceux du site. La vraie application refait les 6.`,
      ], ordered: [
        `**Le raccourci, ou application web installable (PWA).** Le client ajoute le site à son écran d’accueil. Il s’ouvre en plein écran, sans la barre du navigateur. Vous gardez tout, vous ne passez par aucun magasin, et une correction du site est visible tout de suite. Vous perdez la fiche dans les magasins, et il faut expliquer le geste.`,
        `**Le site en boîte (WebView).** Une petite application contient un navigateur, qui affiche votre site. Vous gagnez un fichier à installer. Vous perdez l’excuse : le client attend maintenant une application. Sur Android, il existe une variante plus propre, la « Trusted Web Activity » : c’est le navigateur du téléphone qui affiche votre site en plein écran, si vous prouvez que le site est à vous.`,
        `**L’application mixte.** Les écrans qui servent dehors, chaque semaine, sont construits pour le téléphone. Les autres restent des pages du site, affichées dans l’application. C’est souvent le meilleur départ quand le site est bon.`,
        `**La vraie application, sur le même serveur.** Tous les écrans sont dessinés pour le téléphone. Elle peut être faite une fois pour Android et iPhone : voyez [Flutter ou React Native](${L.flutter}). Vous gagnez la main sur tout, et vous acceptez d’entretenir deux faces, le site et l’application.`,
      ] },
      { heading: 'Décider : la façon la plus légère qui suffit', body: [
        `On choisit trop souvent par envie. Choisissez par besoin. La règle de cette page est simple, et vous pouvez la refaire sur une feuille : **chaque besoin porte le numéro de la première façon qui le couvre. Le plus grand numéro coché donne la réponse.**`,
        `**Cochez ce dont vos clients ont vraiment besoin.**`,
      ], visual: 'besoins', after: [
        `Dans l’exemple construit, un rappel et le calendrier lu sans réseau portent le numéro 1. Être sur Google Play porte le 2. Une photo de feuille malade, prise sans réseau et envoyée toute seule plus tard, porte le 3. Être sur l’App Store aussi. Un outil que l’équipe tient toute la journée porte le 4. **Une condition :** pour que la façon 2 garde le rappel et le calendrier, faites-la avec le navigateur du téléphone, la Trusted Web Activity. Dans une simple WebView, il faut refaire le rappel.`,
        `**Pourquoi ces numéros ?** Une application web installable sait déjà garder des pages et recevoir une notification, si le site a été préparé pour cela. Sur iPhone, la notification demande que la personne ait [ajouté le site à son écran d’accueil](${L.wPush}), avec iOS 16.4 ou plus récent. En revanche, l’envoi automatique d’une photo quand l’application est fermée n’existe pas dans Safari : il faut un morceau d’application. L’App Store, lui, veut plus qu’un site emballé.`,
        `**Commencez en bas, montez si la marche ne suffit pas.** Ce travail n’est pas perdu : un site préparé pour la marche 1 sert à toutes les autres. Le détail du premier choix est dans [PWA ou application native](${L.pwa}).`,
      ] },
      { heading: 'Ce que les magasins disent d’un site mis en boîte', body: [
        `Beaucoup d’applications refusées le sont pour une raison écrite noir sur blanc. Lisez-la avant de construire, pas après.`,
      ], list: [
        `**Apple, règle 4.2.** Une application doit apporter [plus qu’un site web « reconditionné »](${L.aRules}). Si elle n’est pas utile, singulière, ou proche d’une vraie application, Apple dit qu’elle n’a pas sa place sur l’App Store. La règle 4.2.2 ajoute qu’hors catalogues, une application ne doit pas être surtout de la publicité, des extraits de sites ou une collection de liens.`,
        `**Apple, règle 4.2.6.** Une application sortie d’un modèle vendu ou d’un service de génération est refusée, sauf si c’est le propriétaire du contenu qui l’envoie lui-même. Autrement dit : votre pépinière, votre compte Apple.`,
        `**Google Play, règle sur les webviews.** Google interdit les applications dont le but principal est [d’afficher un site sans l’autorisation de son propriétaire](${L.gSpam}). Votre propre site n’est donc pas interdit par cette phrase.`,
        `**Google Play, règle de fonctionnement minimal.** Mais Google refuse aussi ce qui [plante, ou n’a que très peu de fonctions et de contenu](${L.gMin}). Un site en boîte qui montre un écran blanc sans réseau prend ce risque.`,
      ], after: [
        `**En clair :** sur Google Play, votre propre site bien emballé peut passer s’il est vraiment utile. Sur l’App Store, ne comptez pas dessus. Une boîte décorée d’une seule notification reste une boîte. Un calendrier qui s’ouvre au milieu du champ, non.`,
        `Une application déjà refusée n’est pas condamnée. Lisez le numéro de la règle dans la réponse, corrigez la cause, renvoyez. Le parcours est dans [comment publier une application](${L.publier}).`,
      ] },
      { heading: 'Les convertisseurs gratuits : à lire avant de coller votre adresse', body: [
        `Taper l’adresse d’un site et recevoir un APK : le service existe, et il fait ce qu’il annonce. Il fabrique une boîte. Pour voir votre logo sur un téléphone, montrer l’idée à un associé ou préparer un essai interne, c’est honnête et rapide.`,
        `Les ennuis commencent quand on distribue ce fichier à de vrais clients. Avant cela, obtenez une réponse écrite à ces six questions.`,
      ], preOrdered: [
        `**Qui signe ?** Toute application Android est signée avec une clé. Sans la même signature, la mise à jour ne s’installe pas par-dessus l’ancienne. Si le service garde la clé, il garde votre application.`,
        `**Sur quel compte est-elle publiée ?** Le vôtre, au nom de votre entreprise. Google conseille lui-même que chaque client d’un fabricant d’applications ait son propre compte développeur.`,
        `**Quel code est ajouté ?** Une publicité, un outil de mesure, un lien vers le service ? Demandez la liste.`,
        `**Quelles permissions demande le fichier ?** Une boîte qui montre un catalogue n’a pas besoin des contacts, du micro ou de la position.`,
        `**Par où passent les mots de passe ?** Vos clients vont se connecter dans cette fenêtre. Elle doit parler seulement avec votre serveur.`,
        `**Et après ?** Qui met à jour l’application quand Android ou les règles du magasin changent ? Que devient-elle si le service s’arrête ? Un APK envoyé par lien mérite une attention de plus : Google annonce, à partir de janvier 2027, une [vérification des développeurs](${L.android}) qui s’étendra peu à peu à toutes les sources d’installation.`,
      ], after: [
        `**Ne donnez jamais** le mot de passe d’administration de votre site à un convertisseur. Afficher des pages publiques n’en demande aucun.`,
        `**Et l’IA ?** Elle peut écrire une boîte en peu de temps, et même de vrais écrans. Les six questions restent les mêmes. La suite est dans [créer une application avec l’IA](${L.ia}).`,
      ] },
      { heading: 'Cinq minutes au verger : la boîte et l’application côte à côte', body: [
        `Ne jugez pas une application au bureau, avec une bonne connexion. Emmenez-la là où votre client s’en sert. Cinq gestes suffisent.`,
        `**Choisissez un moment, et comparez.**`,
      ], visual: 'verger', after: [
        `Dans l’exemple construit, le serveur est le même des deux côtés. Ce qui change, c’est ce que l’on a prévu : quoi montrer d’abord, quoi garder dans le téléphone, où mène le retour, comment on reste connecté, où arrive un lien.`,
        `**Soyons justes avec la boîte.** Une équipe soigneuse peut régler le bouton retour, enlever le deuxième menu, préparer une page pour l’absence de réseau. Mais à force de corriger la boîte, on construit une application. Autant le décider dès le début.`,
      ] },
      { heading: 'Une habitude par semaine vaut mieux que tout le catalogue', body: [
        `On installe une application pour ce que l’on refait souvent. On achète un olivier de temps en temps. On se demande « que faire cette semaine ? » toute l’année.`,
        `Le calendrier est donc le cœur de l’application, pas le catalogue. Il répond à une question, il change avec la saison, il parle des arbres du client et pas de tous les arbres du monde.`,
      ], list: [
        `**Pour une boutique :** racheter la même chose, suivre un colis.`,
        `**Pour un site de réservation :** voir le prochain rendez-vous, le déplacer.`,
        `**Pour un média ou une école :** reprendre là où l’on s’était arrêté.`,
        `**Pour un espace client :** savoir où en est le dossier, déposer une pièce.`,
      ], after: [
        `**Terminez cette phrase :** « Chaque semaine, mon client ouvre l’application pour… » Si vous n’y arrivez pas, gardez le site et ajoutez le raccourci. Si vous y arrivez, vous tenez votre premier écran. Les autres choix sont dans [les sept décisions avant de créer une application](${L.decisions}).`,
      ] },
      { heading: 'Un seul menu, et un retour qui ramène en arrière', body: [
        `Le premier signe d’un site en boîte, c’est le double menu : celui de l’application, puis celui du site, juste en dessous. Le second, c’est le bouton retour.`,
      ], list: [
        `**Le retour ne marche pas tout seul.** Dans une WebView Android, c’est à l’application de demander s’il existe une page précédente, et d’y revenir. Si personne ne l’a programmé, le geste ferme l’écran. C’est la panne de notre scène, et elle se corrige.`,
        `**Trois ou quatre onglets, en bas.** Cette semaine, mes arbres, réserver, compte. Le reste n’a pas besoin d’une place permanente.`,
        `**Le haut et le bas du site disparaissent** quand la page s’affiche dans l’application. Le serveur sait qui demande et n’envoie que le contenu.`,
        `**Un lien vers un autre site s’ouvre dans le navigateur,** pas dans votre application. C’est plus clair, et plus sûr.`,
        `**Le doigt n’est pas une souris.** Rien ne doit apparaître « au survol ». Les boutons sont larges, et on les atteint avec le pouce.`,
      ] },
      { heading: 'Se connecter une fois, et bien garder la porte', body: [
        `Un client qui retape son mot de passe à chaque ouverture finit par ne plus ouvrir. Mais « rester connecté » ne veut pas dire « laisser la porte ouverte ».`,
      ], preOrdered: [
        `**Le même compte que sur le site.** Pas de deuxième inscription. Un compte, une réservation, deux façons d’y accéder.`,
        `**Pas de mot de passe enregistré dans l’application.** Le serveur donne un jeton, une sorte de bracelet d’entrée. L’application le range dans le coffre du téléphone. Le bracelet a une fin, et on peut le retirer.`,
        `**Attention au bouton « Se connecter avec Google ».** Google interdit de faire passer cette connexion par [une fenêtre web intégrée et contrôlée par l’application](${L.gOauth}). C’est pour cela que ce bouton marche sur votre site et échoue dans la boîte. Il faut passer par le navigateur du téléphone ou par l’outil officiel.`,
        `**Sur iPhone, prévenez au premier jour.** Un site ajouté à l’écran d’accueil a son propre rangement, séparé de Safari. La personne devra se connecter une première fois dans cette nouvelle icône.`,
        `**Un téléphone perdu.** Votre client doit pouvoir couper l’accès depuis le site. Et si l’on crée un compte dans l’application, Apple demande que l’on puisse aussi l’y supprimer.`,
      ], after: [
        `Le serveur vérifie toujours, même si l’application a déjà vérifié. Le détail est dans [sécuriser une application mobile ou web](${L.securite}).`,
      ] },
      { heading: 'Le calendrier, même sans réseau', body: [
        `Entre les rangées d’oliviers, il n’y a parfois pas une barre de réseau. C’est justement là que l’on a besoin du calendrier.`,
      ], preOrdered: [
        `**Choisir ce que l’on emporte.** Le calendrier des prochaines semaines et les arbres du client. Pas tout le catalogue avec ses photos.`,
        `**Le garder dans le téléphone** quand il y a du réseau, sans rien demander à personne.`,
        `**Montrer la date.** « Mis à jour hier. » Une information ancienne et datée est utile. Une information ancienne et muette trompe.`,
        `**Dire non proprement.** La réservation, elle, a besoin du serveur : deux clients ne peuvent pas prendre le dernier plant. Sans réseau, le bouton le dit, et garde le brouillon.`,
      ], after: [
        `**Une application web installable sait faire les trois premiers points,** avec un travail de préparation sur le site. Mais ce que garde un navigateur n’est pas garanti pour toujours : le système peut faire de la place. Ce que l’on n’accepterait jamais de perdre, comme une photo pas encore envoyée, mérite une vraie base dans une application. La suite est dans [application hors ligne et synchronisation](${L.offline}).`,
      ] },
      { heading: 'Prévenir, mais seulement pour ce que la personne a demandé', body: [
        `« Vos plants sont prêts » est un service. « Découvrez nos nouveautés » est une publicité. Le client accepte le premier et coupe tout au second.`,
      ], list: [
        `**Demandez au bon moment.** Pas à l’ouverture. Quand il réserve : « Voulez-vous être prévenu quand vos plants sont prêts ? »`,
        `**Une boîte ne reçoit pas les notifications du site.** Celles du web ne passent pas dans une WebView Android. L’application doit recevoir les siennes, et le serveur doit savoir les envoyer.`,
        `**Sur iPhone, un site ouvert dans Safari n’en envoie pas.** Il faut qu’il ait été ajouté à l’écran d’accueil.`,
        `**Prévoyez un autre chemin.** Celui qui a dit non doit retrouver le message dans l’application, ou par SMS. Le bon canal pour chaque message est dans [notifications, SMS ou WhatsApp](${L.notif}).`,
      ], after: [
        `**Trois messages suffisent à la pépinière :** plants prêts, gel annoncé pour ceux qui l’ont demandé, réservation bientôt fermée. Le reste attend que le client ouvre l’application.`,
      ] },
      { heading: 'Un lien du site doit ouvrir la bonne page', body: [
        `Un client envoie à son frère le lien d’un olivier. Que se passe-t-il ? S’il a l’application, elle s’ouvre sur cet olivier. S’il ne l’a pas, la page du site s’ouvre, comme avant.`,
        `Cela marche avec les adresses de votre site, telles qu’elles sont. Vous déposez sur votre serveur un petit fichier pour chaque système, qui dit « cette application est à moi ». Android et l’iPhone lisent le leur, et font le lien entre les deux.`,
      ], list: [
        `**Même adresse, même contenu.** Ce que montre le site et ce que montre l’application doivent être la même chose.`,
        `**Ne changez pas vos adresses à cette occasion.** Google les connaît, vos clients les ont partagées. Si vous devez les changer, faites-le à part et avec méthode : [refaire son site sans perdre Google](${L.refonte}).`,
        `**Un lien n’est pas une autorisation.** Le lien d’une réservation ne montre rien à quelqu’un qui n’est pas connecté.`,
      ], after: [
        `**Pour la Trusted Web Activity,** le fichier d’Android est obligatoire, et la vérification va [dans les deux sens](${L.gTwa}). S’il manque ou contient une erreur, la barre d’adresse reste visible en haut de l’écran. Si vous la voyez dans votre application, cherchez de ce côté.`,
      ] },
      { heading: 'Payer un arbre, ou payer un contenu', body: [
        `Un jeune arbre est un objet, livré ou retiré sur place. Pour les biens physiques et les services rendus dans la vie réelle, Apple demande un autre moyen que son achat intégré, et Google exclut ces ventes de son système de facturation. La page de paiement de votre site peut donc resservir. **C’est différent si vous vendez du numérique dans l’application :** un cours en vidéo, un abonnement à des contenus, une fonction à débloquer. Là, la règle générale des deux magasins est de passer par leur propre système, avec des exceptions selon les pays. Lisez leurs pages avant de dessiner l’écran, et voyez [comment une application gagne de l’argent](${L.monetiser}).`,
      ] },
      { heading: 'Le site reste, et il travaille pour l’application', body: [
        `« Maintenant que nous avons l’application, on peut fermer le site ? » Non. Ce serait arracher la moitié du jardin.`,
      ], list: [
        `**C’est là que l’on vous trouve.** Quelqu’un cherche un olivier, arrive sur votre page, et découvre votre nom. Une application n’a pas de telles pages.`,
        `**C’est là que l’on vient une seule fois.** On n’installe rien pour vérifier une adresse ou une heure d’ouverture.`,
        `**C’est là que vont ceux dont le téléphone est plein,** trop ancien, ou qui préfèrent l’ordinateur.`,
        `**C’est la meilleure porte de l’application.** Au bon endroit, une phrase discrète : « Emportez votre calendrier au verger ». Pas une fenêtre qui bloque la page.`,
      ], after: [
        `**Ne cachez pas une page derrière « Téléchargez l’application ».** Vous perdriez le visiteur et la recherche en même temps.`,
      ] },
      { heading: 'Changer une fois, voir changer partout', body: [
        `Voici le vrai danger d’une application construite à côté : deux catalogues. Au début, on copie le site dans l’application. Un peu plus tard, un conseil a changé d’un côté et pas de l’autre. Le client lit deux réponses et ne croit plus aucune des deux.`,
        `**Changez un prix ou un conseil, avec un serveur ou avec trois copies.**`,
      ], visual: 'source', after: [
        `Dans l’exemple construit, l’information vit à trois endroits : le site, l’application et l’étiquette imprimée. Un prix et un conseil changent. Avec des copies, il faut écrire 2 × 3 = 6 fois. Avec un seul serveur, 2 × 1 = 2 fois, et les trois endroits lisent la même source.`,
        `**Écrivez cette phrase dans votre demande :** « Quand nous changeons une information, nous la changeons à un seul endroit. » Puis testez-la le jour de la démonstration, avec un vrai prix.`,
        `**Une différence à connaître :** une correction du site est visible tout de suite. Une correction dans les écrans de l’application attend une nouvelle version, et certains clients gardent l’ancienne. Raison de plus pour laisser les règles et les textes sur le serveur. Voyez [mettre à jour une application sans la casser](${L.maj}).`,
      ] },
      { heading: 'Compter avant de décider', body: [
        `Votre site sait déjà si une application a un sens. Avant de demander un devis, regardez trois choses dans vos statistiques, ou demandez-les à la personne qui s’en occupe.`,
      ], preOrdered: [
        `**Combien de visiteurs reviennent chaque semaine ?** Eux seuls ont une raison d’installer.`,
        `**Que font-ils en revenant ?** La page qu’ils ouvrent est votre premier écran.`,
        `**Sur quel téléphone ?** S’ils ont presque tous Android, commencez par là : [créer une application Android](${L.android}). S’ils vivent à l’étranger avec un iPhone, voyez [créer une application iPhone](${L.iphone}).`,
      ], visual: 'semis', after: [
        `**Un calcul construit, avec une règle inventée :** un visiteur hebdomadaire sur deux installe. Sur 100 visiteurs, si 30 reviennent chaque semaine, 30 ÷ 2 = 15 installent. Les autres, 100 − 30 = 70, passent de temps en temps, et le site leur suffit.`,
        `Ce ne sont pas des chiffres du marché. Remplacez-les par les vôtres. Quinze personnes qui ouvrent le calendrier chaque semaine peuvent justifier une application. Quinze personnes qui sont venues une fois, non.`,
        `**Et si vous n’avez aucune mesure ?** Installez-en une, simple, et préparez le raccourci en attendant. La réponse viendra de vos clients, pas d’une réunion.`,
      ] },
      { heading: 'Sur un ordinateur Windows : souvent, le navigateur suffit', body: [
        `« Transformer un site web en application Windows » est une demande fréquente, surtout pour un outil que l’équipe garde ouvert toute la journée. Bonne nouvelle : il n’y a souvent rien à construire.`,
      ], list: [
        `**Avec Edge.** Ouvrez le site, puis le menu, « Autres outils », « Applications », et installez le site comme une application. Microsoft précise que [cela marche avec n’importe quel site](${L.mEdge}).`,
        `**Avec Chrome.** Le menu, « Caster, enregistrer et partager », puis l’installation de la page comme application. Sur certains sites, une icône d’installation apparaît aussi au bout de la barre d’adresse.`,
        `**Ce que l’on obtient.** Une fenêtre à part, une icône dans le menu Démarrer ou sur le bureau, et toujours la version actuelle du site.`,
      ], after: [
        `**Quand cela ne suffit pas :** quand il faut parler à une balance ou à une imprimante d’étiquettes, travailler longtemps sans réseau, ou lire des fichiers de l’ordinateur. On construit alors un vrai logiciel. Et si votre « site » est en réalité un outil de travail avec des comptes et des rôles, voyez [créer une application web](${L.web}).`,
      ] },
      { heading: 'La première version, avec une preuve à chaque pas', body: [
        `Ne refaites pas les six écrans. Repiquez un plant, regardez s’il prend, puis le suivant. Une étape est finie quand un vrai client peut la montrer.`,
      ], preOrdered: [
        `**Le site est bon sur un téléphone.** Preuve : une cliente réserve d’une seule main, sans agrandir la page.`,
        `**Le raccourci est prêt.** Nom, icône, plein écran. Preuve : cinq clients l’ajoutent à leur écran d’accueil avec trois lignes d’explication.`,
        `**Le calendrier s’ouvre sans réseau.** Preuve : téléphone en mode avion, au verger, la bonne semaine s’affiche avec sa date.`,
        `**Le guichet est ouvert.** Le serveur donne le catalogue, le compte et la réservation à un programme. Preuve : un conseil changé sur le site est visible dans l’application sans autre geste.`,
        `**Deux vrais écrans, le calendrier et le compte.** Preuve : on ferme, on rouvre le lendemain, et l’on est toujours chez soi.`,
        `**Une seule notification : « vos plants sont prêts ».** Preuve : elle arrive à celui qui l’a demandée, et à personne d’autre.`,
        `**Le magasin.** Preuve : une personne qui ne vous connaît pas l’installe, et réserve sans vous appeler.`,
      ], after: [
        `**On peut s’arrêter après chaque étape** avec quelque chose d’utile. Certaines pépinières s’arrêteraient à la troisième, et ce serait un bon choix.`,
      ] },
      { heading: 'Quand il vaut mieux ne rien transformer', body: [
        `Dire non à une application, c’est parfois le meilleur service que l’on puisse vous rendre.`,
      ], list: [
        `**Le site est mauvais sur un téléphone.** Réparez-le d’abord. Une boîte autour d’un site lent donne une application lente.`,
        `**Vos clients viennent une fois.** Un site clair et rapide fait mieux.`,
        `**Vous voulez surtout être trouvé.** C’est le travail du site, pas celui d’une application.`,
        `**Personne ne tiendra le contenu.** Un calendrier que personne ne met à jour se fait désinstaller.`,
        `**Vous n’avez pas les accès de votre site.** Récupérez-les avant tout.`,
        `**Une icône suffit.** Sur iPhone, [Safari sait déjà ouvrir un site comme une application](${L.aOpen}) depuis l’écran d’accueil. Chrome le fait sur Android.`,
      ], after: [
        `Aucun de ces « non » n’est définitif. Ce sont des « pas encore ».`,
      ] },
      { heading: 'La page à préparer avant de demander un devis', body: [
        `Une page remplie vaut mieux que « combien pour une application comme mon site ? ». Elle permet de comparer des réponses qui parlent de la même chose.`,
      ], preOrdered: [
        `**L’adresse du site,** et ce qui le fait tourner : WordPress, Shopify, PrestaShop, sur mesure, « je ne sais pas ».`,
        `**Qui a les accès :** nom de domaine, hébergement, administration, code.`,
        `**L’habitude de chaque semaine,** en une phrase.`,
        `**Les besoins cochés,** et le numéro que donne la règle de cette page.`,
        `**Les pages du site que l’on garde,** et les deux ou trois écrans à refaire.`,
        `**Ce qui doit marcher sans réseau.**`,
        `**Les messages que vous enverrez,** et ceux que vous n’enverrez jamais.`,
        `**Ce que vous vendez :** des objets, des services, ou du contenu numérique.`,
        `**Vos mesures :** visiteurs qui reviennent, page ouverte, téléphones.`,
        `**Si vous avez déjà un APK,** le fichier, et le texte exact du refus si un magasin l’a refusé.`,
      ] },
      { heading: 'Les meilleures entreprises pour transformer un site web en application en Algérie', body: [
        `Cette page ne classe personne. Elle vous donne des listes qui citent leurs sources, puis les mêmes questions pour tous.`,
      ], list: [
        `**Où chercher :** les [entreprises de développement d’application en Algérie](${L.topApp}), l’[annuaire des développeurs d’applications mobiles](${L.listApp}), les [agences de création de site web](${L.topWeb}), les [plateformes pour trouver un freelance](${L.freelance}) et [toutes nos listes de la tech algérienne](${L.tech}).`,
        `**Agence web ou société d’application ?** Pour les marches 1 et 2, une bonne équipe web suffit souvent. Pour les marches 3 et 4, il faut quelqu’un qui sache faire le serveur et le téléphone. Pour décider : [comment choisir une société d’application mobile](${L.societe}).`,
      ], after: [
        `Voici sept questions à poser à chaque société, la nôtre comprise.`,
      ], ordered: [
        `**« Que gardez-vous de mon site, et que refaites-vous ? »** La réponse doit être une liste, pas « tout ».`,
        `**« Quels écrans sont de vrais écrans, et lesquels sont des pages web ? »** Les deux sont acceptables. Ne pas le dire ne l’est pas.`,
        `**« Que se passe-t-il sans réseau ? »** Demandez à le voir, téléphone en mode avion.`,
        `**« Quelle est la règle d’Apple et de Google pour mon cas, et comment y répondez-vous ? »**`,
        `**« Si je change un prix, combien de fois dois-je l’écrire ? »** Une fois.`,
        `**« À quel nom sont le code, la clé de signature et les comptes ? »** Au vôtre, et c’est écrit.`,
        `**« Dans quel cas me diriez-vous de ne pas faire d’application ? »** Une société qui n’a pas de réponse n’a pas regardé votre site.`,
      ] },
      { heading: 'Symloop : garder les racines, refaire ce que la main touche', body: [
        `Symloop est une société de logiciel à Alger et à Sétif. Plus de 100 projets livrés. Elle construit des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA. Le serveur, le site et l’application peuvent donc être regardés par la même équipe.`,
        `Voici ce que vous recevez avec nous.`,
      ], list: [
        `**Un périmètre écrit avant de commencer :** ce que l’on garde du site, les écrans que l’on refait, ce qui marche sans réseau, la façon choisie et pourquoi.`,
        `**Une démonstration toutes les deux semaines,** sur un vrai téléphone.`,
        `**Le code et les comptes à votre nom :** Google, Apple, serveur, clé de signature.`,
        `**Une note de 5,0 sur Clutch,** que vous pouvez lire par vous-même.`,
        `**Une IA privée si vous en avez besoin,** sur vos serveurs ou en Europe. Par exemple, pour chercher une réponse dans vos propres fiches de conseils.`,
      ], after: [
        `Voyez notre travail sur les [applications mobiles](${L.mobile}), le [développement de logiciels](${L.soft}) et les [systèmes d’IA](${L.ai}). Ou [envoyez-nous l’adresse de votre site](${L.contact}) et votre page, même à moitié remplie. Si le raccourci suffit, nous vous le dirons.`,
      ] },
      { heading: 'Questions fréquentes', faq: [
        { q: 'Comment transformer un site web en application mobile ?', a: `De quatre façons : un raccourci installable, un site en boîte (WebView), une application mixte avec quelques vrais écrans, ou une vraie application sur le même serveur. Notez d’abord ce que vos clients refont chaque semaine. Puis prenez la façon la plus légère qui couvre ce besoin.` },
        { q: 'Peut-on transformer un site web en application gratuitement ?', a: `Pour essayer, oui. Ajouter un site à l’écran d’accueil ne demande rien, et des convertisseurs fabriquent un APK simple. Pour le donner à des clients, vérifiez qui signe, qui possède le compte, quel code est ajouté et qui fera les mises à jour. Préparer un bon calendrier sans réseau reste un vrai travail.` },
        { q: 'Comment transformer un site web en APK Android ?', a: `Une petite application affiche votre site dans une WebView, ou dans le navigateur du téléphone avec une Trusted Web Activity, puis on la signe. Gardez la clé de signature. Réglez au moins le retour, l’absence de réseau, la connexion et les liens avant de distribuer le fichier.` },
        { q: 'Peut-on transformer un site web en application iPhone ?', a: `Oui, mais pas en l’emballant seulement. Apple demande plus qu’un site reconditionné. Sans l’App Store, vos clients peuvent ajouter le site à l’écran d’accueil depuis Safari et l’ouvrir comme une application web. Pour l’App Store, prévoyez de vrais écrans utiles.` },
        { q: 'Pourquoi mon application a-t-elle été refusée ?', a: `Lisez le numéro de la règle dans la réponse. Chez Apple, 4.2 veut souvent dire que l’application ressemble trop à un site emballé, et 4.2.6 concerne celles qui sortent d’un générateur. Chez Google, regardez les plantages, le manque de fonctions, et l’autorisation d’afficher le site. Corrigez la cause, puis renvoyez.` },
        { q: 'Quelle différence entre PWA, WebView et Trusted Web Activity ?', a: `Une PWA est votre site, installé depuis le navigateur. Une WebView est un petit navigateur enfermé dans une application. Une Trusted Web Activity est une application Android qui demande au navigateur du téléphone d’afficher votre site en plein écran, après avoir prouvé que le site est à vous.` },
        { q: 'Mon site est sous WordPress, Shopify ou PrestaShop : est-ce possible ?', a: `Oui. WordPress et Shopify proposent une API, et le service web de PrestaShop s’active dans les réglages. Vérifiez une par une les extensions importantes, comme la réservation ou l’espace client. Une extension sans API demande une petite couche en plus.` },
        { q: 'Comment transformer un site web en application Windows ?', a: `Dans Edge ou Chrome, installez le site depuis le menu du navigateur. Il s’ouvre dans sa propre fenêtre, avec une icône. Il faut un vrai logiciel seulement si vous devez utiliser des machines branchées à l’ordinateur, ses fichiers, ou travailler longtemps sans réseau.` },
        { q: 'Faut-il garder le site quand on a une application ?', a: `Oui. C’est là que Google et les nouveaux clients vous trouvent, et que passent ceux qui n’installeront jamais rien. Le site et l’application doivent lire le même serveur, pour dire la même chose.` },
        { q: 'Un site transformé en application peut-il envoyer des notifications ?', a: `Oui, selon la façon. Une application web installable le peut, sur iPhone à partir d’iOS 16.4 et seulement si elle est ajoutée à l’écran d’accueil. Dans une WebView, les notifications du web ne passent pas sur Android : l’application doit recevoir les siennes.` },
        { q: 'Faut-il refaire le site avant de créer une application à partir de lui ?', a: `Pas toujours. S’il est lisible et rapide sur un téléphone, gardez-le. S’il manque un guichet pour l’application, on ajoute une petite couche à côté. S’il est lent ou impossible à utiliser d’une main, réparez-le d’abord : vos clients y gagnent tout de suite.` },
        { q: 'Quelle est la meilleure entreprise pour transformer un site web en application en Algérie ?', a: `Celle qui vous dit ce qu’elle garde de votre site, vous montre l’application en mode avion et met le code et les comptes à votre nom. Comparez trois sociétés avec les sept questions de cette page. Symloop, à Alger et à Sétif, répond aux mêmes questions.` },
      ] },
    ],
    pullQuotes: [
      { after: 2, text: 'Il faut de nouvelles feuilles, pas de nouvelles racines.' },
      { after: 9, text: 'On installe une application pour ce que l’on refait souvent.' },
    ],
    cta: { eyebrow: 'De votre site à votre application', title: 'Que font vos clients chaque semaine sur votre site ?', body: 'Répondez en une phrase et envoyez l’adresse du site, nous partirons de là. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: L.pwa, kind: 'Choisir', name: 'PWA ou application native : quand les magasins sont nécessaires' },
      { href: L.android, kind: 'Android', name: 'Créer une application Android : téléphones modestes, batterie, APK' },
      { href: L.iphone, kind: 'iPhone', name: 'Créer une application iPhone : écran verrouillé, widget, TestFlight' },
      { href: L.web, kind: 'Web', name: 'Créer une application web : comptes, rôles, données' },
      { href: L.offline, kind: 'Sans réseau', name: 'Application hors ligne et synchronisation' },
      { href: L.publier, kind: 'Magasins', name: 'Publier une application sur Google Play et l’App Store' },
    ] },
  },
  en: {
    kind: 'From website to app · Shortcut, WebView, mixed app or real app · Android, iPhone, Windows · Algeria · 2027',
    title: 'Convert a website into an app in Algeria (2027): shortcut, webview or real app, Android and iPhone',
    dek: 'To convert a website into an app is not to put the same website in a box. You do not transplant a plant by painting the pot. The good news: the part that took longest to build, the server, the data and the accounts, already exists, and you keep it. This page shows four ways to do it, what each one brings, and how to choose the lightest one that is enough.',
    publishedAt: 'December 2026', readTime: '22 min read', author: 'Symloop', about: ['Convert a website into an app', 'Installable web app (PWA)', 'WebView and Trusted Web Activity', 'Mixed app', 'Android and iPhone app', 'Website to APK converters', 'API of an existing website', 'Google Play and App Store rules', 'Choosing a mobile app company'],
    intro: [
      `**To convert a website into an app is to keep what works below the surface and rebuild what the hand touches.** The website took time to grow. It knows your products, your customers, your rules. None of that should be thrown away.`,
      `Perhaps you have a shop, a booking website or a client area, and your customers ask for “the same thing as an app”. Or you have already tried a free converter: the APK opens, but it disappoints, or a store refused it. Or you have a web platform and you want to be on people’s phones. This page is written for all three of you.`,
      `**What this page does not do.** It gives no price, no lead time and no legal advice. The nursery, its trees and its visitors are constructed examples. The rules of Apple, Google and Microsoft come from their own pages, read in December 2026. They change: read them again before you decide.`,
    ],
    sections: [
      { heading: 'The same nursery, in a box', body: [
        `Here is a scene constructed for the example. A plant nursery, near a small town in Algeria. Its website works well. It has the catalogue of trees, the reservation of young trees before the season, and a care calendar that customers open every week: water, prune, protect from frost.`,
        `One evening, the owner types “turn a website into an app”. He pastes the address of his website, waits a little, and receives an APK file. He installs it. The logo appears, then the home page. Exactly the same one.`,
        `The next day, a customer tries it among his olive trees. The menu appears twice. There is no network, the screen stays blank. He touches the back button, everything closes. He opens it again, wants to see his reservation, and has to sign in once more.`,
        `**The website was not bad. It was moved with its pot.** It was made for a page, a mouse and a good connection. Nobody taught it to live in a pocket.`,
      ] },
      { heading: '“The same thing as an app”: what your customers are really asking for', body: [
        `Nobody dreams of an app for its own sake. Behind that sentence there is almost always one of these six requests. Listen for the one that comes back.`,
      ], list: [
        `**“I want to find it again.”** An icon, instead of an address to type.`,
        `**“Tell me.”** My young trees are ready, frost is coming, it is time to prune.`,
        `**“I am in the orchard, there is no network.”** Reading it anyway.`,
        `**“It is slow.”** Waiting for a page at every tap is tiring. Part of this can be fixed on the website itself: see [a slow app and a weak network](${L.lente}).`,
        `**“I looked for it in the app store.”** For many people, that is where an app comes from.`,
        `**“It looks more serious.”** This is about trust. A store listing helps, but an app that closes by itself destroys it.`,
      ], after: [
        `**Ask ten customers.** Not “do you want an app?”, everybody says yes. Ask: “Last time, what did you miss?” Their answer decides what comes next, more than technology does.`,
      ] },
      { heading: 'Under the soil: what your website already has', body: [
        `A website has a part you see and a part you do not see. The second one took the most work. Look at it layer by layer.`,
      ], list: [
        `**The server stays.** It is the computer that answers when somebody opens a page. It can answer an app too.`,
        `**The data stays.** The trees, the stock, the reservations, the history. This is your treasure, and it must exist only once.`,
        `**The accounts stay.** A customer who has an account on the website must enter the app with the same one.`,
        `**The rules stay.** “No more trees reserved than trees available”, “reservations close at the end of the season”. If they are written on the server, the app receives them automatically.`,
        `**The texts and photos stay,** provided you make them lighter for a small screen.`,
      ], after: [
        `**And what does not stay:** the large menu at the top, the long pages, the information that appears when the mouse passes over it, the forms with fifteen fields, the footer. All of that suits a desk. In one hand, in the sun, it gets in the way.`,
        `That is why a project that starts from a good website does not start from zero. **It needs new leaves, not new roots.**`,
      ] },
      { heading: 'Does your website have an API? The question in plain words', body: [
        `An API is a service counter. A web page is made to be read by a person. An API gives the same information to a program, without the decoration: “list of olive trees available”, and the answer fits in a few lines. A real app needs this counter. A box does not: it displays the pages.`,
        `**How do you know?** Ask the person who built the website: “Can another program read the catalogue, sign a customer in and create a reservation, without going through the pages?” If the answer is “yes, here is the documentation”, you are set. If not, this is what you will usually find.`,
      ], list: [
        `**WordPress.** An API comes with it, for posts, pages and basic content. Reservations and client areas come from plugins: check that each one opens its own too.`,
        `**Shopify.** An API exists for building another storefront, including a mobile app, on the same catalogue.`,
        `**PrestaShop.** A web service exists. It is closed at first, and you turn it on in the settings.`,
        `**An old custom website.** The counter may not exist. That is no reason to throw anything away: you add a small layer beside it, which reads the same database and opens only the three or four doors the app needs.`,
        `**A website nobody has the access to any more.** Start by recovering the domain name, the hosting and the code. The app can wait.`,
      ], after: [
        `**Do not open everything.** Each door checks who is asking, and what that person has the right to see. The method, when a piece of software has no counter, is in [connecting existing software, with or without an API](${L.api}).`,
      ] },
      { heading: 'Four ways to convert a website into an app', body: [
        `Between “do nothing” and “rebuild everything”, there are four steps. The difference is not a matter of taste. It is the number of screens you rebuild for the phone.`,
        `**Choose a way, and see what changes above the soil.** Below it, nothing moves.`,
      ], visual: 'voies', after: [
        `In the constructed example, the website has six useful screens: home, catalogue, advice, reservation, calendar, account. The shortcut and the box keep all 6 and rebuild none. The mixed app rebuilds 2, the calendar and the account, so 6 − 2 = 4 remain the website’s. The real app rebuilds all 6.`,
      ], ordered: [
        `**The shortcut, or installable web app (PWA).** The customer adds the website to the home screen. It opens in full screen, without the browser bar. You keep everything, you go through no store, and a correction on the website is visible at once. You lose the store listing, and you have to explain the gesture.`,
        `**The website in a box (WebView).** A small app contains a browser, which displays your website. You gain a file to install. You lose the excuse: the customer now expects an app. On Android, there is a cleaner variant, the “Trusted Web Activity”: the phone’s own browser displays your website in full screen, if you prove that the website is yours.`,
        `**The mixed app.** The screens used outdoors, every week, are built for the phone. The others remain pages of the website, displayed inside the app. It is often the best start when the website is good.`,
        `**The real app, on the same server.** All the screens are drawn for the phone. It can be made once for Android and iPhone: see [Flutter or React Native](${L.flutter}). You control everything, and you accept looking after two faces, the website and the app.`,
      ] },
      { heading: 'Deciding: the lightest way that is enough', body: [
        `People too often choose by desire. Choose by need. The rule of this page is simple, and you can redo it on a sheet of paper: **each need carries the number of the first way that covers it. The largest number ticked gives the answer.**`,
        `**Tick what your customers really need.**`,
      ], visual: 'besoins', after: [
        `In the constructed example, a reminder and the calendar read with no network carry number 1. Being on Google Play carries 2. A photo of a sick leaf, taken with no network and sent by itself later, carries 3. So does being on the App Store. A tool that the team holds all day carries 4. **One condition:** for way 2 to keep the reminder and the calendar, build it with the phone’s browser, the Trusted Web Activity. In a plain WebView, the reminder has to be rebuilt.`,
        `**Why these numbers?** An installable web app can already keep pages and receive a notification, if the website has been prepared for it. On iPhone, the notification requires the person to have [added the website to the home screen](${L.wPush}), with iOS 16.4 or later. However, sending a photo automatically once the app is closed does not exist in Safari: it takes a piece of app. The App Store, for its part, wants more than a wrapped website.`,
        `**Start at the bottom, climb if the step is not enough.** This work is not lost: a website prepared for step 1 serves all the others. The detail of the first choice is in [PWA or native app](${L.pwa}).`,
      ] },
      { heading: 'What the stores say about a website in a box', body: [
        `Many refused apps are refused for a reason written in black and white. Read it before you build, not after.`,
      ], list: [
        `**Apple, guideline 4.2.** An app must offer [more than a “repackaged website”](${L.aRules}). If it is not useful, unique or app-like, Apple says it does not belong on the App Store. Guideline 4.2.2 adds that, other than catalogues, an app should not be mainly advertising, web clippings or a collection of links.`,
        `**Apple, guideline 4.2.6.** An app that comes out of a commercial template or an app generation service is refused, unless the owner of the content submits it directly. In other words: your nursery, your Apple account.`,
        `**Google Play, the webview rule.** Google forbids apps whose main purpose is [to show a website without permission from its owner](${L.gSpam}). Your own website is therefore not forbidden by that sentence.`,
        `**Google Play, the minimum functionality rule.** But Google also refuses what [crashes, or has only limited functions and content](${L.gMin}). A website in a box that shows a blank screen with no network takes that risk.`,
      ], after: [
        `**Put simply:** on Google Play, your own well-wrapped website can get through if it is really useful. On the App Store, do not count on it. A box decorated with a single notification is still a box. A calendar that opens in the middle of a field is not.`,
        `An app that has already been refused is not condemned. Read the number of the rule in the reply, correct the cause, send it again. The route is in [how to publish an app](${L.publier}).`,
      ] },
      { heading: 'Free converters: read this before pasting your address', body: [
        `Type the address of a website and receive an APK: the service exists, and it does what it announces. It makes a box. To see your logo on a phone, show the idea to a partner or prepare an internal trial, it is honest and quick.`,
        `The trouble begins when you hand that file to real customers. Before that, get a written answer to these six questions.`,
      ], preOrdered: [
        `**Who signs?** Every Android app is signed with a key. Without the same signature, the update does not install over the old version. If the service keeps the key, it keeps your app.`,
        `**On whose account is it published?** Yours, in your company’s name. Google itself advises that each client of an app maker should have its own developer account.`,
        `**What code is added?** An advertisement, a measuring tool, a link to the service? Ask for the list.`,
        `**Which permissions does the file ask for?** A box that shows a catalogue does not need the contacts, the microphone or the location.`,
        `**Where do the passwords go?** Your customers will sign in inside that window. It must speak only to your server.`,
        `**And afterwards?** Who updates the app when Android or the store’s rules change? What becomes of it if the service stops? An APK sent by link deserves extra care: Google announces, from January 2027, a [verification of developers](${L.android}) that will gradually extend to all installation sources.`,
      ], after: [
        `**Never give** the administration password of your website to a converter. Displaying public pages requires none.`,
        `**And AI?** It can write a box in little time, and even real screens. The six questions stay the same. The rest is in [creating an app with AI](${L.ia}).`,
      ] },
      { heading: 'Five minutes in the orchard: the box and the app side by side', body: [
        `Do not judge an app at the office, with a good connection. Take it where your customer uses it. Five gestures are enough.`,
        `**Choose a moment, and compare.**`,
      ], visual: 'verger', after: [
        `In the constructed example, the server is the same on both sides. What changes is what somebody planned: what to show first, what to keep in the phone, where back leads, how you stay signed in, where a link arrives.`,
        `**Let us be fair to the box.** A careful team can set up the back button, remove the second menu, prepare a page for when there is no network. But by correcting the box again and again, you end up building an app. Better to decide it from the start.`,
      ] },
      { heading: 'One weekly habit is worth more than the whole catalogue', body: [
        `People install an app for what they do again and again. They buy an olive tree now and then. They ask themselves “what should I do this week?” all year round.`,
        `So the calendar is the heart of the app, not the catalogue. It answers a question, it changes with the season, it speaks about the customer’s trees and not about every tree in the world.`,
      ], list: [
        `**For a shop:** buying the same thing again, following a parcel.`,
        `**For a booking website:** seeing the next appointment, moving it.`,
        `**For a media site or a school:** picking up where you stopped.`,
        `**For a client area:** knowing where the file stands, adding a document.`,
      ], after: [
        `**Finish this sentence:** “Every week, my customer opens the app to…” If you cannot, keep the website and add the shortcut. If you can, you have your first screen. The other choices are in [the seven decisions before creating an app](${L.decisions}).`,
      ] },
      { heading: 'One menu, and a back button that goes back', body: [
        `The first sign of a website in a box is the double menu: the app’s own, then the website’s, just below. The second is the back button.`,
      ], list: [
        `**Back does not work by itself.** In an Android WebView, it is up to the app to ask whether there is a previous page, and to return to it. If nobody programmed it, the gesture closes the screen. This is the fault in our scene, and it can be corrected.`,
        `**Three or four tabs, at the bottom.** This week, my trees, reserve, account. The rest does not need a permanent place.`,
        `**The website’s header and footer disappear** when the page is displayed in the app. The server knows who is asking and sends only the content.`,
        `**A link to another website opens in the browser,** not in your app. It is clearer, and safer.`,
        `**A finger is not a mouse.** Nothing should appear “on hover”. Buttons are wide, and the thumb can reach them.`,
      ] },
      { heading: 'Signing in once, and guarding the door well', body: [
        `A customer who types the password again at every opening ends up not opening. But “staying signed in” does not mean “leaving the door open”.`,
      ], preOrdered: [
        `**The same account as on the website.** No second registration. One account, one reservation, two ways to reach it.`,
        `**No password stored in the app.** The server gives a token, a kind of entry wristband. The app puts it in the phone’s safe. The wristband has an end, and you can take it back.`,
        `**Beware of the “Sign in with Google” button.** Google forbids sending this sign-in through [an embedded web window controlled by the app](${L.gOauth}). That is why the button works on your website and fails in the box. You have to go through the phone’s browser or the official tool.`,
        `**On iPhone, warn people on the first day.** A website added to the home screen has its own storage, separate from Safari. The person will have to sign in once in that new icon.`,
        `**A lost phone.** Your customer must be able to cut the access from the website. And if an account can be created in the app, Apple asks that it can also be deleted there.`,
      ], after: [
        `The server always checks, even if the app has already checked. The detail is in [securing a mobile or web app](${L.securite}).`,
      ] },
      { heading: 'The calendar, even with no network', body: [
        `Between the rows of olive trees, there is sometimes not one bar of network. That is exactly where the calendar is needed.`,
      ], preOrdered: [
        `**Choose what you take along.** The calendar of the coming weeks and the customer’s trees. Not the whole catalogue with its photos.`,
        `**Keep it in the phone** when there is a network, without asking anybody for anything.`,
        `**Show the date.** “Updated yesterday.” Old information with a date is useful. Old information that says nothing misleads.`,
        `**Say no properly.** The reservation does need the server: two customers cannot take the last tree. With no network, the button says so, and keeps the draft.`,
      ], after: [
        `**An installable web app can do the first three points,** with some preparation on the website. But what a browser keeps is not guaranteed for ever: the system may make room. What you would never accept to lose, such as a photo not yet sent, deserves a real database in an app. The rest is in [offline apps and synchronisation](${L.offline}).`,
      ] },
      { heading: 'Notifying, but only about what the person asked for', body: [
        `“Your trees are ready” is a service. “Discover our new arrivals” is an advertisement. The customer accepts the first and turns everything off at the second.`,
      ], list: [
        `**Ask at the right moment.** Not at the opening. When they reserve: “Would you like to be told when your trees are ready?”`,
        `**A box does not receive the website’s notifications.** Web notifications do not work in an Android WebView. The app must receive its own, and the server must know how to send them.`,
        `**On iPhone, a website open in Safari sends none.** It must have been added to the home screen.`,
        `**Plan another path.** Someone who said no must find the message in the app, or by SMS. The right channel for each message is in [notifications, SMS or WhatsApp](${L.notif}).`,
      ], after: [
        `**Three messages are enough for the nursery:** trees ready, frost expected for those who asked, reservations closing soon. The rest waits until the customer opens the app.`,
      ] },
      { heading: 'A link from the website must open the right page', body: [
        `A customer sends his brother the link to an olive tree. What happens? If the brother has the app, it opens on that olive tree. If he does not, the page of the website opens, as before.`,
        `This works with the addresses of your website, just as they are. You place on your server a small file for each system, which says “this app is mine”. Android and the iPhone each read theirs, and connect the two.`,
      ], list: [
        `**Same address, same content.** What the website shows and what the app shows must be the same thing.`,
        `**Do not change your addresses on this occasion.** Google knows them, your customers have shared them. If you must change them, do it separately and with method: [redoing a website without losing Google](${L.refonte}).`,
        `**A link is not a permission.** The link to a reservation shows nothing to someone who is not signed in.`,
      ], after: [
        `**For a Trusted Web Activity,** the Android file is compulsory, and the check goes [both ways](${L.gTwa}). If it is missing or contains an error, the address bar stays visible at the top of the screen. If you see it in your app, look there first.`,
      ] },
      { heading: 'Paying for a tree, or paying for content', body: [
        `A young tree is an object, delivered or collected on site. For physical goods and services given in real life, Apple asks for another method than its in-app purchase, and Google leaves these sales out of its billing system. So the payment page of your website can serve again. **It is different if you sell something digital inside the app:** a video course, a subscription to content, a function to unlock. There, the general rule of both stores is to go through their own system, with exceptions depending on the country. Read their pages before you draw the screen, and see [how an app earns money](${L.monetiser}).`,
      ] },
      { heading: 'The website stays, and it works for the app', body: [
        `“Now that we have the app, can we close the website?” No. That would be pulling up half the garden.`,
      ], list: [
        `**It is where people find you.** Someone searches for an olive tree, lands on your page, and discovers your name. An app has no such pages.`,
        `**It is where people come only once.** Nobody installs anything to check an address or opening hours.`,
        `**It is where people go whose phone is full,** too old, or who prefer the computer.`,
        `**It is the best door to the app.** In the right place, one discreet sentence: “Take your calendar to the orchard”. Not a window that blocks the page.`,
      ], after: [
        `**Do not hide a page behind “Download the app”.** You would lose the visitor and the search at the same time.`,
      ] },
      { heading: 'Change once, see it change everywhere', body: [
        `Here is the real danger of an app built on the side: two catalogues. At first, somebody copies the website into the app. A little later, a piece of advice has changed on one side and not on the other. The customer reads two answers and no longer believes either.`,
        `**Change a price or a piece of advice, with one server or with three copies.**`,
      ], visual: 'source', after: [
        `In the constructed example, the information lives in three places: the website, the app and the printed label. A price and a piece of advice change. With copies, you have to write 2 × 3 = 6 times. With one server, 2 × 1 = 2 times, and the three places read the same source.`,
        `**Write this sentence in your request:** “When we change a piece of information, we change it in one place.” Then test it on the day of the demo, with a real price.`,
        `**One difference to know:** a correction on the website is visible at once. A correction in the screens of the app waits for a new version, and some customers keep the old one. One more reason to leave the rules and the texts on the server. See [updating an app without breaking it](${L.maj}).`,
      ] },
      { heading: 'Counting before deciding', body: [
        `Your website already knows whether an app makes sense. Before asking for a quote, look at three things in your statistics, or ask the person who looks after them.`,
      ], preOrdered: [
        `**How many visitors come back every week?** Only they have a reason to install.`,
        `**What do they do when they come back?** The page they open is your first screen.`,
        `**On which phone?** If almost all of them have Android, start there: [creating an Android app](${L.android}). If they live abroad with an iPhone, see [creating an iPhone app](${L.iphone}).`,
      ], visual: 'semis', after: [
        `**A constructed calculation, with an invented rule:** one weekly visitor out of two installs. Out of 100 visitors, if 30 come back every week, 30 ÷ 2 = 15 install. The others, 100 − 30 = 70, drop by now and then, and the website is enough for them.`,
        `These are not market figures. Replace them with yours. Fifteen people who open the calendar every week can justify an app. Fifteen people who came once cannot.`,
        `**And if you have no measurements at all?** Set up a simple one, and prepare the shortcut in the meantime. The answer will come from your customers, not from a meeting.`,
      ] },
      { heading: 'On a Windows computer: often, the browser is enough', body: [
        `“Convert a website into a Windows app” is a frequent request, especially for a tool the team keeps open all day. Good news: often there is nothing to build.`,
      ], list: [
        `**With Edge.** Open the website, then the menu, “More tools”, “Apps”, and install the site as an app. Microsoft states that [this works with any website](${L.mEdge}).`,
        `**With Chrome.** The menu, “Cast, save, and share”, then install the page as an app. On some websites, an install icon also appears at the end of the address bar.`,
        `**What you get.** A separate window, an icon in the Start menu or on the desktop, and always the current version of the website.`,
      ], after: [
        `**When it is not enough:** when you need to talk to a scale or a label printer, work for a long time with no network, or read files on the computer. Then you build real software. And if your “website” is in fact a working tool with accounts and roles, see [creating a web application](${L.web}).`,
      ] },
      { heading: 'The first version, with a proof at every step', body: [
        `Do not rebuild all six screens. Replant one, see whether it takes, then the next. A step is finished when a real customer can show it.`,
      ], preOrdered: [
        `**The website is good on a phone.** Proof: a customer reserves with one hand, without enlarging the page.`,
        `**The shortcut is ready.** Name, icon, full screen. Proof: five customers add it to their home screen with three lines of explanation.`,
        `**The calendar opens with no network.** Proof: phone in flight mode, in the orchard, the right week appears with its date.`,
        `**The counter is open.** The server gives the catalogue, the account and the reservation to a program. Proof: a piece of advice changed on the website is visible in the app with no other action.`,
        `**Two real screens, the calendar and the account.** Proof: you close it, open it again the next day, and you are still at home.`,
        `**One single notification: “your trees are ready”.** Proof: it reaches the person who asked for it, and nobody else.`,
        `**The store.** Proof: somebody who does not know you installs it, and reserves without calling you.`,
      ], after: [
        `**You can stop after each step** with something useful in hand. Some nurseries would stop at the third, and that would be a good choice.`,
      ] },
      { heading: 'When it is better to convert nothing', body: [
        `Saying no to an app is sometimes the best service anyone can do you.`,
      ], list: [
        `**The website is bad on a phone.** Repair it first. A box around a slow website gives a slow app.`,
        `**Your customers come once.** A clear, fast website does better.`,
        `**You mainly want to be found.** That is the website’s job, not an app’s.`,
        `**Nobody will look after the content.** A calendar that nobody updates gets uninstalled.`,
        `**You do not have the access to your website.** Recover it before anything else.`,
        `**An icon is enough.** On iPhone, [Safari can already open a website like an app](${L.aOpen}) from the home screen. Chrome does it on Android.`,
      ], after: [
        `None of these “no” answers is final. They mean “not yet”.`,
      ] },
      { heading: 'The page to prepare before asking for a quote', body: [
        `One completed page is worth more than “how much for an app like my website?”. It lets you compare answers that talk about the same thing.`,
      ], preOrdered: [
        `**The address of the website,** and what runs it: WordPress, Shopify, PrestaShop, custom, “I do not know”.`,
        `**Who has the access:** domain name, hosting, administration, code.`,
        `**The weekly habit,** in one sentence.`,
        `**The needs you ticked,** and the number given by this page’s rule.`,
        `**The pages of the website you keep,** and the two or three screens to rebuild.`,
        `**What must work with no network.**`,
        `**The messages you will send,** and the ones you will never send.`,
        `**What you sell:** objects, services, or digital content.`,
        `**Your measurements:** visitors who come back, page opened, phones.`,
        `**If you already have an APK,** the file, and the exact text of the refusal if a store refused it.`,
      ] },
      { heading: 'The best companies to convert a website into an app in Algeria', body: [
        `This page ranks nobody. It gives you lists that cite their sources, then the same questions for everyone.`,
      ], list: [
        `**Where to look:** the [app development companies in Algeria](${L.topApp}), the [directory of mobile app developers](${L.listApp}), the [website creation agencies](${L.topWeb}), the [platforms for finding a freelancer](${L.freelance}) and [all our lists on Algerian tech](${L.tech}).`,
        `**Web agency or app company?** For steps 1 and 2, a good web team is often enough. For steps 3 and 4, you need someone who can build both the server and the phone side. To decide: [how to choose a mobile app company](${L.societe}).`,
      ], after: [
        `Here are seven questions to ask every company, ours included.`,
      ], ordered: [
        `**“What do you keep from my website, and what do you rebuild?”** The answer must be a list, not “everything”.`,
        `**“Which screens are real screens, and which are web pages?”** Both are acceptable. Not saying so is not.`,
        `**“What happens with no network?”** Ask to see it, with the phone in flight mode.`,
        `**“What is Apple’s and Google’s rule for my case, and how do you meet it?”**`,
        `**“If I change a price, how many times do I have to write it?”** Once.`,
        `**“In whose name are the code, the signing key and the accounts?”** Yours, and it is in writing.`,
        `**“In which case would you tell me not to make an app?”** A company that has no answer has not looked at your website.`,
      ] },
      { heading: 'Symloop: keep the roots, rebuild what the hand touches', body: [
        `Symloop is a software company in Algiers and Sétif. More than 100 projects delivered. It builds custom software, iOS and Android apps, web platforms, SaaS and AI systems. So the server, the website and the app can be looked at by the same team.`,
        `Here is what you receive with us.`,
      ], list: [
        `**A written scope before starting:** what is kept from the website, the screens to rebuild, what works with no network, the way chosen and why.`,
        `**A demo every two weeks,** on a real phone.`,
        `**The code and the accounts in your name:** Google, Apple, server, signing key.`,
        `**A 5.0 rating on Clutch,** which you can read for yourself.`,
        `**A private AI if you need one,** on your servers or in Europe. For example, to look for an answer in your own advice sheets.`,
      ], after: [
        `See our work on [mobile apps](${L.mobile}), [software development](${L.soft}) and [AI systems](${L.ai}). Or [send us the address of your website](${L.contact}) and your page, even half completed. If the shortcut is enough, we will tell you.`,
      ] },
      { heading: 'Frequently asked questions', faq: [
        { q: 'How do I convert a website into a mobile app?', a: `In four ways: an installable shortcut, a website in a box (WebView), a mixed app with a few real screens, or a real app on the same server. First write down what your customers do again every week. Then take the lightest way that covers that need.` },
        { q: 'Can I turn a website into an app for free?', a: `To try, yes. Adding a website to the home screen requires nothing, and converters make a simple APK. To give it to customers, check who signs, who owns the account, what code is added and who will do the updates. Preparing a good calendar with no network remains real work.` },
        { q: 'How do I convert a website into an Android APK?', a: `A small app displays your website in a WebView, or in the phone’s browser with a Trusted Web Activity, and then it is signed. Keep the signing key. Set up at least the back button, the lack of network, signing in and links before you distribute the file.` },
        { q: 'Can a website be converted into an iPhone app?', a: `Yes, but not by wrapping it alone. Apple asks for more than a repackaged website. Without the App Store, your customers can add the website to the home screen from Safari and open it as a web app. For the App Store, plan real, useful screens.` },
        { q: 'Why was my app refused?', a: `Read the number of the rule in the reply. At Apple, 4.2 often means that the app looks too much like a wrapped website, and 4.2.6 concerns those that come out of a generator. At Google, look at crashes, the lack of functions, and permission to display the website. Correct the cause, then send it again.` },
        { q: 'What is the difference between a PWA, a WebView and a Trusted Web Activity?', a: `A PWA is your website, installed from the browser. A WebView is a small browser enclosed in an app. A Trusted Web Activity is an Android app that asks the phone’s browser to display your website in full screen, after proving that the website is yours.` },
        { q: 'My website runs on WordPress, Shopify or PrestaShop: is it possible?', a: `Yes. WordPress and Shopify offer an API, and PrestaShop’s web service is turned on in the settings. Check the important plugins one by one, such as reservations or the client area. A plugin with no API requires a small extra layer.` },
        { q: 'How do I turn a website into a Windows app?', a: `In Edge or Chrome, install the website from the browser’s menu. It opens in its own window, with an icon. You need real software only if you must use machines connected to the computer, its files, or work for a long time with no network.` },
        { q: 'Should I keep the website once I have an app?', a: `Yes. It is where Google and new customers find you, and where those who will never install anything go. The website and the app must read the same server, to say the same thing.` },
        { q: 'Can a website converted into an app send notifications?', a: `Yes, depending on the way. An installable web app can, on iPhone from iOS 16.4 and only if it has been added to the home screen. In a WebView, web notifications do not work on Android: the app must receive its own.` },
        { q: 'Do I have to redo the website before creating an app from it?', a: `Not always. If it is readable and fast on a phone, keep it. If there is no counter for the app, a small layer is added beside it. If it is slow or impossible to use with one hand, repair it first: your customers gain from that straight away.` },
        { q: 'What is the best company to convert a website into an app in Algeria?', a: `The one that tells you what it keeps from your website, shows you the app in flight mode and puts the code and the accounts in your name. Compare three companies with the seven questions on this page. Symloop, in Algiers and Sétif, answers the same questions.` },
      ] },
    ],
    pullQuotes: [
      { after: 2, text: 'It needs new leaves, not new roots.' },
      { after: 9, text: 'People install an app for what they do again and again.' },
    ],
    cta: { eyebrow: 'From your website to your app', title: 'What do your customers do on your website every week?', body: 'Answer in one sentence and send the address of the website, we will start from there. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. Written scope before starting, a demo every two weeks, code and accounts in your name.' },
    related: { label: 'Read next', items: [
      { href: L.pwa, kind: 'Choosing', name: 'PWA or native app: when the stores are needed' },
      { href: L.android, kind: 'Android', name: 'Create an Android app: modest phones, battery, APK' },
      { href: L.iphone, kind: 'iPhone', name: 'Create an iPhone app: lock screen, widget, TestFlight' },
      { href: L.web, kind: 'Web', name: 'Create a web application: accounts, roles, data' },
      { href: L.offline, kind: 'No network', name: 'Offline apps and synchronisation' },
      { href: L.publier, kind: 'Stores', name: 'Publishing an app on Google Play and the App Store' },
    ] },
  },
  ar: {
    kind: 'من الموقع إلى التطبيق · اختصار أو WebView أو تطبيق مختلط أو تطبيق حقيقي · أندرويد وآيفون وويندوز · الجزائر · 2027',
    title: 'تحويل موقع إلى تطبيق في الجزائر (2027): اختصار أو WebView أو تطبيق حقيقي، على أندرويد وآيفون',
    dek: 'تحويل موقع إلى تطبيق ليس وضع الموقع نفسه في علبة. فالنبتة لا تُنقل بطلاء أصيصها. والخبر الجيّد أن الجزء الذي أخذ أطول وقت في البناء، أي الخادم والبيانات والحسابات، موجود من قبل ويبقى. تعرض هذه الصفحة أربع طرق، وما تقدّمه كل واحدة، وكيف تختارون أخفّ طريقة تكفي.',
    publishedAt: 'ديسمبر 2026', readTime: '22 دقيقة قراءة', author: 'Symloop', about: ['تحويل موقع إلى تطبيق', 'تطبيق ويب قابل للتثبيت (PWA)', 'تقنيتا WebView وTrusted Web Activity', 'التطبيق المختلط', 'تطبيق أندرويد وآيفون', 'محوّلات المواقع إلى APK', 'واجهة API لموقع موجود', 'قواعد Google Play وApp Store', 'اختيار شركة تطبيقات جوّال'],
    intro: [
      `**تحويل موقع إلى تطبيق هو أن نحتفظ بما يعمل تحت السطح ونعيد بناء ما تلمسه اليد.** أخذ الموقع وقتاً لينمو. وهو يعرف منتجاتكم وزبائنكم وقواعدكم. ولا شيء من ذلك يستحق أن يُرمى.`,
      `ربما لديكم متجر أو موقع حجز أو فضاء للزبائن، وزبائنكم يطلبون «الشيء نفسه في تطبيق». أو جرّبتم محوّلاً مجانياً: ملف APK يُفتح لكنه مخيّب، أو رفضه متجر. أو لديكم منصّة ويب وتريدون الدخول إلى الهواتف. هذه الصفحة كُتبت لكم أنتم الثلاثة.`,
      `**ما لا تفعله هذه الصفحة.** لا تعطي أسعاراً ولا آجالاً ولا نصائح قانونية. المشتلة وأشجارها وزوّارها أمثلة مركّبة. أما قواعد Apple وGoogle وMicrosoft فمأخوذة من صفحاتها هي، وقد قُرئت في ديسمبر 2026. وهي تتغيّر، فأعيدوا قراءتها قبل أن تقرّروا.`,
    ],
    sections: [
      { heading: 'المشتلة نفسها، لكن في علبة', body: [
        `هذا مشهد مركّب للمثال. مشتلة قرب مدينة صغيرة في الجزائر. موقعها يعمل جيّداً. فيه كتالوج الأشجار، وحجز الشتلات قبل الموسم، ورزنامة عناية يفتحها الزبائن كل أسبوع: السقي والتقليم والحماية من الصقيع.`,
        `ذات مساء كتب صاحبها «تحويل موقع ويب إلى تطبيق». ألصق عنوان موقعه، وانتظر قليلاً، فاستلم ملف APK. ثبّته. ظهر الشعار ثم الصفحة الرئيسية. هي نفسها تماماً.`,
        `في الغد جرّبه زبون وسط أشجار زيتونه. القائمة تظهر مرّتين. لا شبكة، فالشاشة تبقى بيضاء. لمس زر الرجوع فأُغلق كل شيء. فتحه من جديد ليرى حجزه، فطلب منه تسجيل الدخول مرّة أخرى.`,
        `**لم يكن الموقع سيّئاً. لقد نُقل مع أصيصه.** كان مصنوعاً لصفحة وفأرة واتصال جيّد. ولم يعلّمه أحد كيف يعيش في جيب.`,
      ] },
      { heading: '«الشيء نفسه في تطبيق»: ما الذي يطلبه زبائنكم فعلاً؟', body: [
        `لا أحد يحلم بتطبيق لذاته. وراء هذه الجملة يوجد دائماً تقريباً واحد من هذه الطلبات الستة. أصغوا إلى الطلب الذي يتكرّر.`,
      ], list: [
        `**«أريد أن أجده من جديد.»** أيقونة بدل عنوان يُكتب.`,
        `**«أخبروني.»** شتلاتي جاهزة، الصقيع قادم، حان وقت التقليم.`,
        `**«أنا في البستان ولا توجد شبكة.»** والقراءة ممكنة رغم ذلك.`,
        `**«هذا بطيء.»** انتظار صفحة عند كل لمسة متعب. وجزء من ذلك يُصلَح على الموقع نفسه: انظروا [تطبيق بطيء وشبكة ضعيفة](${L.lente}).`,
        `**«بحثت عنه في متجر التطبيقات.»** عند كثير من الناس، من هناك يأتي التطبيق.`,
        `**«هذا يبدو أكثر جدّية.»** المسألة مسألة ثقة. صفحة في المتجر تساعد، لكن تطبيقاً يُغلق وحده يهدمها.`,
      ], after: [
        `**اسألوا عشرة زبائن.** ليس «هل تريدون تطبيقاً؟»، فالجميع يقول نعم. اسألوا: «في المرة الأخيرة، ما الذي نقصكم؟» جوابهم يقرّر الباقي أكثر من التقنية.`,
      ] },
      { heading: 'تحت التراب: ما يملكه موقعكم من قبل', body: [
        `للموقع جزء نراه وجزء لا نراه. والثاني هو الذي تطلّب أكثر العمل. انظروا إليه طبقة بعد طبقة.`,
      ], list: [
        `**الخادم يبقى.** هو الحاسوب الذي يجيب حين يفتح أحد صفحة. ويستطيع أن يجيب تطبيقاً أيضاً.`,
        `**البيانات تبقى.** الأشجار والمخزون والحجوزات والسجلّ. هذا كنزكم، ويجب ألا يوجد إلا مرّة واحدة.`,
        `**الحسابات تبقى.** من لديه حساب على الموقع يجب أن يدخل إلى التطبيق بالحساب نفسه.`,
        `**القواعد تبقى.** «لا تُحجز شتلات أكثر من المتوفّر»، «يُغلق الحجز في نهاية الموسم». إذا كانت مكتوبة على الخادم استلمها التطبيق تلقائياً.`,
        `**النصوص والصور تبقى،** بشرط تخفيفها لشاشة صغيرة.`,
      ], after: [
        `**وما لا يبقى:** القائمة الكبيرة في الأعلى، والصفحات الطويلة، والمعلومات التي تظهر عند مرور الفأرة، والاستمارات ذات الخمس عشرة خانة، وأسفل الصفحة. كل هذا يناسب مكتباً. أما في يد واحدة وتحت الشمس فهو يعيق.`,
        `لذلك لا يبدأ من الصفر مشروعٌ ينطلق من موقع جيّد. **يحتاج إلى أوراق جديدة، لا إلى جذور جديدة.**`,
      ] },
      { heading: 'هل لموقعكم واجهة API؟ السؤال بكلمات بسيطة', body: [
        `واجهة API هي شبّاك خدمة. صفحة الويب مصنوعة ليقرأها إنسان. أما الواجهة فتعطي المعلومة نفسها لبرنامج، دون زينة: «قائمة أشجار الزيتون المتوفّرة»، والجواب يسعه بضعة أسطر. التطبيق الحقيقي يحتاج إلى هذا الشبّاك. أما العلبة فلا تحتاج إليه، لأنها تعرض الصفحات.`,
        `**كيف تعرفون؟** اطرحوا هذا السؤال على من بنى الموقع: «هل يستطيع برنامج آخر أن يقرأ الكتالوج، ويسجّل دخول زبون، وينشئ حجزاً، دون المرور بالصفحات؟» إذا قال «نعم، وهذا هو التوثيق» فالأمر محلول. وإلا فهذا ما نجده في الغالب.`,
      ], list: [
        `**موقع WordPress.** تأتي معه واجهة للمقالات والصفحات والمحتوى الأساسي. أما الحجوزات وفضاءات الزبائن فتأتي من إضافات: تحقّقوا من أن كل إضافة تفتح واجهتها هي أيضاً.`,
        `**متجر Shopify.** توجد واجهة لبناء واجهة عرض أخرى، ومنها تطبيق جوّال، على الكتالوج نفسه.`,
        `**متجر PrestaShop.** توجد خدمة ويب. تكون مغلقة في البداية، وتُفعَّل من الإعدادات.`,
        `**موقع قديم بُني حسب الطلب.** ربما لا يوجد الشبّاك. ومع ذلك لا نرمي شيئاً: نضيف طبقة صغيرة بجانبه تقرأ القاعدة نفسها، ولا تفتح إلا الأبواب الثلاثة أو الأربعة التي يحتاج إليها التطبيق.`,
        `**موقع لم يعد أحد يملك مفاتيحه.** ابدؤوا باسترجاع اسم النطاق والاستضافة والشيفرة. والتطبيق ينتظر.`,
      ], after: [
        `**لا تفتحوا كل شيء.** كل باب يتحقّق ممّن يطلب، وممّا يحقّ له أن يراه. والطريقة حين لا يكون للبرنامج شبّاك موجودة في [ربط برنامج موجود، بواجهة API أو دونها](${L.api}).`,
      ] },
      { heading: 'أربع طرق لتحويل موقع إلى تطبيق', body: [
        `بين «لا نفعل شيئاً» و«نعيد كل شيء» توجد أربع درجات. والفرق ليس مسألة ذوق. إنه عدد الشاشات التي نعيد بناءها للهاتف.`,
        `**اختاروا طريقة، وانظروا إلى ما يتغيّر فوق التراب.** أما تحته فلا شيء يتحرّك.`,
      ], visual: 'voies', after: [
        `في المثال المركّب للموقع ست شاشات مفيدة: الرئيسية والكتالوج والنصائح والحجز والرزنامة والحساب. الاختصار والعلبة يحتفظان بالشاشات الـ6 ولا يعيدان بناء أي منها. والتطبيق المختلط يعيد بناء 2، هما الرزنامة والحساب، فيبقى للموقع 6 − 2 = 4. والتطبيق الحقيقي يعيد بناء الـ6 كلها.`,
      ], ordered: [
        `**الاختصار، أو تطبيق الويب القابل للتثبيت (PWA).** يضيف الزبون الموقع إلى شاشته الرئيسية. فيُفتح بشاشة كاملة دون شريط المتصفّح. تحتفظون بكل شيء، ولا تمرّون بأي متجر، وكل تصحيح على الموقع يُرى فوراً. وتخسرون الصفحة في المتاجر، وعليكم أن تشرحوا الحركة.`,
        `**الموقع في علبة (WebView).** تطبيق صغير فيه متصفّح يعرض موقعكم. تكسبون ملفاً للتثبيت. وتخسرون العذر: فالزبون ينتظر الآن تطبيقاً. وعلى أندرويد توجد صيغة أنظف اسمها Trusted Web Activity: متصفّح الهاتف نفسه هو الذي يعرض موقعكم بشاشة كاملة، إذا أثبتّم أن الموقع لكم.`,
        `**التطبيق المختلط.** الشاشات التي تُستعمل في الخارج كل أسبوع تُبنى للهاتف. وتبقى الأخرى صفحات من الموقع تُعرض داخل التطبيق. وهو في الغالب أفضل بداية حين يكون الموقع جيّداً.`,
        `**التطبيق الحقيقي على الخادم نفسه.** كل الشاشات مرسومة للهاتف. ويمكن أن يُصنع مرّة واحدة لأندرويد وآيفون: انظروا [Flutter أو React Native](${L.flutter}). تتحكّمون في كل شيء، وتقبلون العناية بوجهين: الموقع والتطبيق.`,
      ] },
      { heading: 'القرار: أخفّ طريقة تكفي', body: [
        `كثيراً ما يختار الناس حسب الرغبة. اختاروا حسب الحاجة. قاعدة هذه الصفحة بسيطة، ويمكنكم إعادتها على ورقة: **كل حاجة تحمل رقم أول طريقة تغطّيها. وأكبر رقم مختار يعطي الجواب.**`,
        `**اختاروا ما يحتاج إليه زبائنكم حقّاً.**`,
      ], visual: 'besoins', after: [
        `في المثال المركّب يحمل التذكير والرزنامة المقروءة دون شبكة الرقم 1. والوجود على Google Play يحمل الرقم 2. وصورة ورقة مريضة تُلتقط دون شبكة وتُرسل وحدها لاحقاً تحمل الرقم 3. وكذلك الوجود على App Store. والأداة التي يحملها الفريق طوال اليوم تحمل الرقم 4. **شرط واحد:** لكي تحتفظ الطريقة 2 بالتذكير والرزنامة، اصنعوها بمتصفّح الهاتف، أي Trusted Web Activity. أما في WebView عادية فيجب إعادة بناء التذكير.`,
        `**لماذا هذه الأرقام؟** تطبيق الويب القابل للتثبيت يعرف كيف يحفظ صفحات ويستلم إشعاراً، إذا هُيّئ الموقع لذلك. وعلى الآيفون يتطلّب الإشعار أن يكون الشخص قد [أضاف الموقع إلى شاشته الرئيسية](${L.wPush})، مع iOS 16.4 أو أحدث. أما إرسال صورة تلقائياً والتطبيق مغلق فغير موجود في Safari: لا بدّ من جزء من تطبيق. وأما App Store فيريد أكثر من موقع مغلّف.`,
        `**ابدؤوا من الأسفل، واصعدوا إذا لم تكفِ الدرجة.** لن يضيع هذا العمل: الموقع المهيّأ للدرجة 1 يخدم كل الدرجات الأخرى. وتفصيل الاختيار الأول في [تطبيق ويب PWA أو تطبيق أصلي](${L.pwa}).`,
      ] },
      { heading: 'ماذا تقول المتاجر عن موقع في علبة؟', body: [
        `كثير من التطبيقات المرفوضة رُفض لسبب مكتوب بوضوح. اقرؤوه قبل البناء لا بعده.`,
      ], list: [
        `**قاعدة Apple رقم 4.2.** يجب أن يقدّم التطبيق [أكثر من موقع أُعيد تغليفه](${L.aRules}). وإذا لم يكن مفيداً أو متميّزاً أو شبيهاً بتطبيق حقيقي، تقول Apple إن مكانه ليس App Store. وتضيف القاعدة 4.2.2 أن التطبيق، باستثناء الكتالوجات، يجب ألا يكون في معظمه إعلانات أو مقتطفات من مواقع أو مجموعة روابط.`,
        `**قاعدة Apple رقم 4.2.6.** يُرفض التطبيق الخارج من قالب تجاري أو من خدمة توليد تطبيقات، إلا إذا أرسله صاحب المحتوى بنفسه. أي بعبارة أخرى: مشتلتكم وحساب Apple الخاص بكم.`,
        `**قاعدة Google Play عن WebView.** تمنع Google التطبيقات التي هدفها الأساسي [عرض موقع دون إذن صاحبه](${L.gSpam}). فموقعكم أنتم ليس ممنوعاً بهذه الجملة.`,
        `**قاعدة Google Play عن الحدّ الأدنى من الوظائف.** لكن Google ترفض أيضاً ما [يتعطّل أو لا يملك إلا وظائف ومحتوى محدودين](${L.gMin}). والموقع في علبة الذي يعرض شاشة بيضاء دون شبكة يخاطر بذلك.`,
      ], after: [
        `**باختصار:** على Google Play قد يمرّ موقعكم المغلّف بعناية إذا كان مفيداً حقّاً. أما على App Store فلا تعوّلوا على ذلك. العلبة المزيّنة بإشعار واحد تبقى علبة. والرزنامة التي تُفتح وسط الحقل ليست كذلك.`,
        `والتطبيق الذي رُفض من قبل ليس محكوماً عليه. اقرؤوا رقم القاعدة في الردّ، وأصلحوا السبب، وأعيدوا الإرسال. والمسار موجود في [كيف يُنشر تطبيق](${L.publier}).`,
      ] },
      { heading: 'المحوّلات المجانية: اقرؤوا هذا قبل لصق عنوانكم', body: [
        `تكتبون عنوان موقع وتستلمون ملف APK: الخدمة موجودة، وتفعل ما تعلن عنه. إنها تصنع علبة. ولرؤية شعاركم على هاتف، أو عرض الفكرة على شريك، أو تحضير تجربة داخلية، هذا أمر نزيه وسريع.`,
        `تبدأ المتاعب حين يوزَّع هذا الملف على زبائن حقيقيين. قبل ذلك احصلوا على جواب مكتوب عن هذه الأسئلة الستة.`,
      ], preOrdered: [
        `**من يوقّع؟** كل تطبيق أندرويد يُوقَّع بمفتاح. ودون التوقيع نفسه لا يُثبَّت التحديث فوق النسخة القديمة. إذا احتفظت الخدمة بالمفتاح فقد احتفظت بتطبيقكم.`,
        `**على أي حساب يُنشر؟** حسابكم أنتم، باسم شركتكم. وGoogle نفسها تنصح بأن يكون لكل زبون من زبائن صانع التطبيقات حساب مطوّر خاص به.`,
        `**أي شيفرة تُضاف؟** إعلان، أداة قياس، رابط إلى الخدمة؟ اطلبوا القائمة.`,
        `**أي أذونات يطلبها الملف؟** علبة تعرض كتالوجاً لا تحتاج إلى جهات الاتصال ولا إلى الميكروفون ولا إلى الموقع الجغرافي.`,
        `**من أين تمرّ كلمات السر؟** سيسجّل زبائنكم دخولهم في هذه النافذة. ويجب ألا تتحدّث إلا مع خادمكم.`,
        `**وماذا بعد؟** من يحدّث التطبيق حين يتغيّر أندرويد أو قواعد المتجر؟ وما مصيره إذا توقّفت الخدمة؟ وملف APK المرسَل برابط يستحقّ انتباهاً إضافياً: تعلن Google ابتداءً من جانفي 2027 [التحقّق من هوية المطوّرين](${L.android})، وسيتوسّع تدريجياً إلى كل مصادر التثبيت.`,
      ], after: [
        `**لا تعطوا أبداً** كلمة سر إدارة موقعكم لمحوّل. فعرض صفحات عمومية لا يحتاج إلى أي كلمة سر.`,
        `**والذكاء الاصطناعي؟** يستطيع أن يكتب علبة في وقت قليل، بل شاشات حقيقية أيضاً. لكن الأسئلة الستة تبقى نفسها. والتتمّة في [إنشاء تطبيق بالذكاء الاصطناعي](${L.ia}).`,
      ] },
      { heading: 'خمس دقائق في البستان: العلبة والتطبيق جنباً إلى جنب', body: [
        `لا تحكموا على تطبيق في المكتب مع اتصال جيّد. خذوه إلى حيث يستعمله زبونكم. خمس حركات تكفي.`,
        `**اختاروا لحظة وقارنوا.**`,
      ], visual: 'verger', after: [
        `في المثال المركّب الخادم هو نفسه في الجهتين. وما يتغيّر هو ما خُطّط له: ماذا نعرض أولاً، وماذا نحفظ في الهاتف، وإلى أين يعود زر الرجوع، وكيف يبقى الشخص مسجّلاً، وأين يصل الرابط.`,
        `**لنكن منصفين مع العلبة.** يستطيع فريق دقيق أن يضبط زر الرجوع، ويحذف القائمة الثانية، ويهيّئ صفحة لغياب الشبكة. لكن من يصلح العلبة مرّة بعد مرّة يبني في النهاية تطبيقاً. فالأفضل أن يُقرَّر ذلك من البداية.`,
      ] },
      { heading: 'عادة أسبوعية واحدة خير من الكتالوج كله', body: [
        `يثبّت الناس تطبيقاً من أجل ما يكرّرونه كثيراً. يشترون شجرة زيتون من حين إلى آخر. لكنهم يسألون «ماذا أفعل هذا الأسبوع؟» طوال السنة.`,
        `الرزنامة إذن هي قلب التطبيق، لا الكتالوج. فهي تجيب عن سؤال، وتتغيّر مع الموسم، وتتحدّث عن أشجار الزبون لا عن كل أشجار العالم.`,
      ], list: [
        `**للمتجر:** إعادة شراء الشيء نفسه، ومتابعة طرد.`,
        `**لموقع الحجز:** رؤية الموعد القادم، وتغييره.`,
        `**لوسيلة إعلام أو مدرسة:** المواصلة من حيث توقّف الشخص.`,
        `**لفضاء الزبائن:** معرفة أين وصل الملف، وإضافة وثيقة.`,
      ], after: [
        `**أكملوا هذه الجملة:** «كل أسبوع يفتح زبوني التطبيق لكي…» إذا لم تستطيعوا فاحتفظوا بالموقع وأضيفوا الاختصار. وإذا استطعتم فلديكم شاشتكم الأولى. وبقية الاختيارات في [القرارات السبعة قبل إنشاء تطبيق](${L.decisions}).`,
      ] },
      { heading: 'قائمة واحدة، وزر رجوع يعيد إلى الوراء', body: [
        `أول علامة على الموقع في علبة هي القائمة المزدوجة: قائمة التطبيق، ثم قائمة الموقع تحتها مباشرة. والعلامة الثانية زر الرجوع.`,
      ], list: [
        `**الرجوع لا يعمل وحده.** في WebView على أندرويد، على التطبيق أن يسأل هل توجد صفحة سابقة، ثم يعود إليها. وإذا لم يبرمجه أحد أغلقت الحركة الشاشة. هذا هو عطل مشهدنا، وهو قابل للإصلاح.`,
        `**ثلاثة أو أربعة تبويبات في الأسفل.** هذا الأسبوع، أشجاري، الحجز، الحساب. ولا يحتاج الباقي إلى مكان دائم.`,
        `**أعلى الموقع وأسفله يختفيان** حين تُعرض الصفحة داخل التطبيق. فالخادم يعرف من يطلب ولا يرسل إلا المحتوى.`,
        `**الرابط إلى موقع آخر يُفتح في المتصفّح،** لا في تطبيقكم. هذا أوضح وأكثر أماناً.`,
        `**الإصبع ليس فأرة.** يجب ألا يظهر شيء «عند المرور». والأزرار واسعة ويصل إليها الإبهام.`,
      ] },
      { heading: 'تسجيل الدخول مرّة واحدة، مع حراسة جيّدة للباب', body: [
        `الزبون الذي يعيد كتابة كلمة السر عند كل فتح ينتهي به الأمر إلى عدم الفتح. لكن «البقاء مسجّلاً» لا يعني «ترك الباب مفتوحاً».`,
      ], preOrdered: [
        `**الحساب نفسه الموجود على الموقع.** لا تسجيل ثانياً. حساب واحد وحجز واحد وطريقتان للوصول إليه.`,
        `**لا كلمة سر محفوظة في التطبيق.** يعطي الخادم رمزاً يشبه سوار الدخول. ويضعه التطبيق في خزنة الهاتف. وللسوار نهاية، ويمكن سحبه.`,
        `**انتبهوا إلى زر «الدخول بحساب Google».** تمنع Google تمرير هذا الدخول عبر [نافذة ويب مدمجة يتحكّم فيها التطبيق](${L.gOauth}). لهذا يعمل الزر على موقعكم ويفشل في العلبة. لا بدّ من المرور بمتصفّح الهاتف أو بالأداة الرسمية.`,
        `**على الآيفون، نبّهوا الناس في اليوم الأول.** الموقع المضاف إلى الشاشة الرئيسية له تخزين خاص به، منفصل عن Safari. وعلى الشخص أن يسجّل دخوله مرّة أولى في هذه الأيقونة الجديدة.`,
        `**هاتف ضائع.** يجب أن يستطيع زبونكم قطع الدخول من الموقع. وإذا كان إنشاء حساب ممكناً داخل التطبيق فإن Apple تطلب أن يكون حذفه ممكناً هناك أيضاً.`,
      ], after: [
        `الخادم يتحقّق دائماً، حتى لو تحقّق التطبيق من قبل. والتفصيل في [تأمين تطبيق جوّال أو ويب](${L.securite}).`,
      ] },
      { heading: 'الرزنامة حتى دون شبكة', body: [
        `بين صفوف الزيتون لا تظهر أحياناً أي إشارة للشبكة. وهناك بالضبط نحتاج إلى الرزنامة.`,
      ], preOrdered: [
        `**اختيار ما نأخذه معنا.** رزنامة الأسابيع القادمة وأشجار الزبون. لا الكتالوج كله بصوره.`,
        `**حفظه في الهاتف** حين تتوفّر الشبكة، دون أن نطلب من أحد شيئاً.`,
        `**إظهار التاريخ.** «حُدّثت أمس.» معلومة قديمة مؤرّخة مفيدة. ومعلومة قديمة صامتة تخدع.`,
        `**قول «لا» بوضوح.** أما الحجز فيحتاج إلى الخادم: لا يمكن لزبونين أن يأخذا الشتلة الأخيرة. دون شبكة يقول الزر ذلك، ويحتفظ بالمسودّة.`,
      ], after: [
        `**تطبيق الويب القابل للتثبيت يستطيع النقاط الثلاث الأولى،** مع عمل تحضير على الموقع. لكن ما يحفظه المتصفّح ليس مضموناً إلى الأبد، فقد يُفرغ النظام مكاناً. وما لا تقبلون ضياعه أبداً، مثل صورة لم تُرسل بعد، يستحق قاعدة بيانات حقيقية داخل تطبيق. والتتمّة في [التطبيق دون اتصال والمزامنة](${L.offline}).`,
      ] },
      { heading: 'التنبيه، لكن فقط لما طلبه الشخص', body: [
        `«شتلاتكم جاهزة» خدمة. «اكتشفوا جديدنا» إعلان. يقبل الزبون الأول ويوقف كل شيء عند الثاني.`,
      ], list: [
        `**اطلبوا الإذن في اللحظة المناسبة.** لا عند الفتح. بل حين يحجز: «هل تريدون أن نخبركم حين تجهز شتلاتكم؟»`,
        `**العلبة لا تستلم إشعارات الموقع.** إشعارات الويب لا تعمل داخل WebView على أندرويد. على التطبيق أن يستلم إشعاراته هو، وعلى الخادم أن يعرف كيف يرسلها.`,
        `**على الآيفون، الموقع المفتوح في Safari لا يرسل إشعارات.** يجب أن يكون قد أُضيف إلى الشاشة الرئيسية.`,
        `**جهّزوا طريقاً آخر.** من قال «لا» يجب أن يجد الرسالة في التطبيق أو عبر SMS. والقناة المناسبة لكل رسالة في [الإشعارات أو SMS أو WhatsApp](${L.notif}).`,
      ], after: [
        `**ثلاث رسائل تكفي المشتلة:** الشتلات جاهزة، والصقيع متوقّع لمن طلب التنبيه، والحجز يُغلق قريباً. والباقي ينتظر حتى يفتح الزبون التطبيق.`,
      ] },
      { heading: 'رابط من الموقع يجب أن يفتح الصفحة المطلوبة', body: [
        `يرسل زبون إلى أخيه رابط شجرة زيتون. ماذا يحدث؟ إذا كان لديه التطبيق فُتح على هذه الشجرة. وإن لم يكن لديه فُتحت صفحة الموقع كما كان من قبل.`,
        `هذا يعمل بعناوين موقعكم كما هي. تضعون على خادمكم ملفاً صغيراً لكل نظام يقول «هذا التطبيق لي». يقرأ أندرويد ملفه ويقرأ الآيفون ملفه، فيربطان بين الاثنين.`,
      ], list: [
        `**العنوان نفسه والمحتوى نفسه.** ما يعرضه الموقع وما يعرضه التطبيق يجب أن يكونا شيئاً واحداً.`,
        `**لا تغيّروا عناوينكم بهذه المناسبة.** يعرفها Google، وشاركها زبائنكم. وإذا كان لا بدّ من تغييرها فافعلوا ذلك على حدة وبمنهج: [إعادة بناء موقع دون خسارة Google](${L.refonte}).`,
        `**الرابط ليس إذناً بالدخول.** رابط حجز لا يعرض شيئاً لمن لم يسجّل دخوله.`,
      ], after: [
        `**مع Trusted Web Activity** يكون ملف أندرويد إلزامياً، والتحقّق يتمّ [في الاتجاهين](${L.gTwa}). وإذا نقص أو كان فيه خطأ بقي شريط العنوان ظاهراً في أعلى الشاشة. فإذا رأيتموه في تطبيقكم فابحثوا هناك أولاً.`,
      ] },
      { heading: 'الدفع مقابل شجرة أو مقابل محتوى', body: [
        `الشتلة شيء مادّي يُسلَّم أو يُستلم في المكان. وللسلع المادّية والخدمات المقدّمة في الواقع تطلب Apple وسيلة غير الشراء داخل التطبيق الخاص بها، وتستثني Google هذه المبيعات من نظام الفوترة الخاص بها. فصفحة الدفع في موقعكم يمكن أن تُستعمل من جديد. **ويختلف الأمر إذا كنتم تبيعون شيئاً رقمياً داخل التطبيق:** درساً مصوّراً، أو اشتراكاً في محتوى، أو وظيفة تُفتح بعد الدفع. هنا القاعدة العامة في المتجرين هي المرور بنظامهما، مع استثناءات حسب البلدان. اقرؤوا صفحاتهما قبل رسم الشاشة، وانظروا [كيف يكسب التطبيق المال](${L.monetiser}).`,
      ] },
      { heading: 'الموقع يبقى، ويعمل لصالح التطبيق', body: [
        `«الآن وقد صار لدينا تطبيق، هل نغلق الموقع؟» لا. سيكون ذلك اقتلاعاً لنصف الحديقة.`,
      ], list: [
        `**هناك يجدكم الناس.** يبحث أحدهم عن شجرة زيتون، فيصل إلى صفحتكم ويكتشف اسمكم. وليس للتطبيق صفحات كهذه.`,
        `**هناك يأتي من يأتي مرّة واحدة.** لا أحد يثبّت شيئاً ليتأكّد من عنوان أو من ساعة فتح.`,
        `**هناك يذهب من امتلأ هاتفه** أو صار قديماً جدّاً، ومن يفضّل الحاسوب.`,
        `**وهو أفضل باب للتطبيق.** في المكان المناسب جملة هادئة: «خذوا رزنامتكم إلى البستان». لا نافذة تحجب الصفحة.`,
      ], after: [
        `**لا تخفوا صفحة خلف «حمّلوا التطبيق».** ستخسرون الزائر والبحث معاً.`,
      ] },
      { heading: 'نغيّر مرّة واحدة فيتغيّر كل مكان', body: [
        `هذا هو الخطر الحقيقي في تطبيق يُبنى على الجانب: كتالوجان. في البداية يُنسخ الموقع داخل التطبيق. وبعد وقت قصير تتغيّر نصيحة في جهة ولا تتغيّر في الأخرى. فيقرأ الزبون جوابين ولا يصدّق أيّاً منهما.`,
        `**غيّروا سعراً أو نصيحة، مع خادم واحد أو مع ثلاث نسخ.**`,
      ], visual: 'source', after: [
        `في المثال المركّب تعيش المعلومة في ثلاثة أماكن: الموقع والتطبيق والبطاقة المطبوعة. يتغيّر سعر ونصيحة. مع النسخ يكون عدد الكتابات 2 × 3 = 6. ومع خادم واحد 2 × 1 = 2، والأماكن الثلاثة تقرأ المصدر نفسه.`,
        `**اكتبوا هذه الجملة في طلبكم:** «حين نغيّر معلومة، نغيّرها في مكان واحد.» ثم اختبروها يوم العرض، بسعر حقيقي.`,
        `**فرق يجب أن تعرفوه:** التصحيح على الموقع يُرى فوراً. أما التصحيح في شاشات التطبيق فينتظر نسخة جديدة، ويحتفظ بعض الزبائن بالقديمة. وهذا سبب إضافي لترك القواعد والنصوص على الخادم. انظروا [تحديث تطبيق دون تعطيله](${L.maj}).`,
      ] },
      { heading: 'العدّ قبل القرار', body: [
        `موقعكم يعرف من الآن هل للتطبيق معنى. قبل طلب عرض السعر انظروا إلى ثلاثة أشياء في إحصاءاتكم، أو اطلبوها ممّن يهتمّ بها.`,
      ], preOrdered: [
        `**كم زائراً يعود كل أسبوع؟** هؤلاء وحدهم لديهم سبب للتثبيت.`,
        `**ماذا يفعلون حين يعودون؟** الصفحة التي يفتحونها هي شاشتكم الأولى.`,
        `**على أي هاتف؟** إذا كانوا كلهم تقريباً على أندرويد فابدؤوا به: [إنشاء تطبيق أندرويد](${L.android}). وإذا كانوا يعيشون في الخارج مع آيفون فانظروا [إنشاء تطبيق آيفون](${L.iphone}).`,
      ], visual: 'semis', after: [
        `**حساب مركّب بقاعدة من الخيال:** واحد من كل اثنين من زوّار الأسبوع يثبّت. من بين 100 زائر، إذا عاد 30 كل أسبوع فإن 30 ÷ 2 = 15 يثبّتون. أما الباقون، 100 − 30 = 70، فيمرّون من حين إلى آخر ويكفيهم الموقع.`,
        `هذه ليست أرقام السوق. ضعوا أرقامكم مكانها. خمسة عشر شخصاً يفتحون الرزنامة كل أسبوع قد يبرّرون تطبيقاً. وخمسة عشر شخصاً جاؤوا مرّة واحدة لا يبرّرونه.`,
        `**وإذا لم يكن لديكم أي قياس؟** ضعوا قياساً بسيطاً، وحضّروا الاختصار في الانتظار. سيأتي الجواب من زبائنكم لا من اجتماع.`,
      ] },
      { heading: 'على حاسوب ويندوز: المتصفّح يكفي في الغالب', body: [
        `«تحويل موقع إلى تطبيق ويندوز» طلب متكرّر، خاصة لأداة يتركها الفريق مفتوحة طوال اليوم. والخبر الجيّد أنه لا يوجد في الغالب ما يُبنى.`,
      ], list: [
        `**مع Edge.** افتحوا الموقع، ثم القائمة، ثم «المزيد من الأدوات»، ثم «التطبيقات»، وثبّتوا الموقع كتطبيق. وتوضّح Microsoft أن [هذا يعمل مع أي موقع](${L.mEdge}).`,
        `**مع Chrome.** القائمة، ثم «بثّ وحفظ ومشاركة»، ثم تثبيت الصفحة كتطبيق. وعلى بعض المواقع تظهر أيقونة تثبيت أيضاً في طرف شريط العنوان.`,
        `**ما تحصلون عليه.** نافذة مستقلّة، وأيقونة في قائمة «ابدأ» أو على سطح المكتب، والنسخة الحالية من الموقع دائماً.`,
      ], after: [
        `**متى لا يكفي ذلك:** حين يجب التحدّث مع ميزان أو طابعة بطاقات، أو العمل طويلاً دون شبكة، أو قراءة ملفات الحاسوب. عندها يُبنى برنامج حقيقي. وإذا كان «موقعكم» في الواقع أداة عمل بحسابات وأدوار فانظروا [إنشاء تطبيق ويب](${L.web}).`,
      ] },
      { heading: 'النسخة الأولى، ومع كل خطوة دليل', body: [
        `لا تعيدوا بناء الشاشات الست كلها. انقلوا شتلة واحدة، وانظروا هل تثبت، ثم التالية. تنتهي الخطوة حين يستطيع زبون حقيقي أن يُظهرها.`,
      ], preOrdered: [
        `**الموقع جيّد على الهاتف.** الدليل: تحجز زبونة بيد واحدة دون تكبير الصفحة.`,
        `**الاختصار جاهز.** الاسم والأيقونة والشاشة الكاملة. الدليل: خمسة زبائن يضيفونه إلى شاشتهم الرئيسية بثلاثة أسطر من الشرح.`,
        `**الرزنامة تُفتح دون شبكة.** الدليل: الهاتف في وضع الطيران، في البستان، فيظهر الأسبوع الصحيح مع تاريخه.`,
        `**الشبّاك مفتوح.** يعطي الخادم الكتالوج والحساب والحجز لبرنامج. الدليل: نصيحة تغيّرت على الموقع تظهر في التطبيق دون أي عمل آخر.`,
        `**شاشتان حقيقيتان، الرزنامة والحساب.** الدليل: نغلق ونفتح في الغد، فنجد أنفسنا في حسابنا.`,
        `**إشعار واحد فقط: «شتلاتكم جاهزة».** الدليل: يصل إلى من طلبه، ولا يصل إلى غيره.`,
        `**المتجر.** الدليل: يثبّته شخص لا يعرفكم، ويحجز دون أن يتّصل بكم.`,
      ], after: [
        `**يمكن التوقّف بعد كل خطوة** ومعكم شيء مفيد. وقد تتوقّف بعض المشاتل عند الخطوة الثالثة، ويكون ذلك اختياراً جيّداً.`,
      ] },
      { heading: 'متى يكون الأفضل ألا نحوّل شيئاً', body: [
        `قول «لا» لتطبيق هو أحياناً أفضل خدمة تُقدَّم لكم.`,
      ], list: [
        `**الموقع سيّئ على الهاتف.** أصلحوه أولاً. فالعلبة حول موقع بطيء تعطي تطبيقاً بطيئاً.`,
        `**زبائنكم يأتون مرّة واحدة.** موقع واضح وسريع أفضل.`,
        `**تريدون أساساً أن يجدكم الناس.** هذا عمل الموقع لا عمل التطبيق.`,
        `**لن يعتني أحد بالمحتوى.** الرزنامة التي لا يحدّثها أحد تُحذف من الهاتف.`,
        `**لا تملكون مفاتيح موقعكم.** استرجعوها قبل كل شيء.`,
        `**أيقونة تكفي.** على الآيفون [يعرف Safari كيف يفتح موقعاً كأنه تطبيق](${L.aOpen}) من الشاشة الرئيسية. ويفعل Chrome ذلك على أندرويد.`,
      ], after: [
        `لا واحدة من هذه الـ«لا» نهائية. معناها «ليس الآن».`,
      ] },
      { heading: 'الصفحة التي تُحضَّر قبل طلب عرض السعر', body: [
        `صفحة مملوءة خير من «كم ثمن تطبيق مثل موقعي؟». فهي تسمح بمقارنة أجوبة تتحدّث عن الشيء نفسه.`,
      ], preOrdered: [
        `**عنوان الموقع،** وما الذي يشغّله: WordPress أو Shopify أو PrestaShop أو حسب الطلب أو «لا أعرف».`,
        `**من يملك المفاتيح:** اسم النطاق والاستضافة والإدارة والشيفرة.`,
        `**عادة كل أسبوع،** في جملة واحدة.`,
        `**الحاجات المختارة،** والرقم الذي تعطيه قاعدة هذه الصفحة.`,
        `**صفحات الموقع التي تبقى،** والشاشتان أو الثلاث التي يُعاد بناؤها.`,
        `**ما يجب أن يعمل دون شبكة.**`,
        `**الرسائل التي سترسلونها،** وتلك التي لن ترسلوها أبداً.`,
        `**ما تبيعونه:** أشياء مادّية أو خدمات أو محتوى رقمي.`,
        `**قياساتكم:** الزوّار الذين يعودون، والصفحة المفتوحة، والهواتف.`,
        `**إذا كان لديكم ملف APK من قبل،** فالملف نفسه، ونصّ الرفض بالضبط إن رفضه متجر.`,
      ] },
      { heading: 'أفضل الشركات لتحويل موقع إلى تطبيق في الجزائر', body: [
        `هذه الصفحة لا ترتّب أحداً. تعطيكم قوائم تذكر مصادرها، ثم الأسئلة نفسها للجميع.`,
      ], list: [
        `**أين تبحثون:** [شركات تطوير التطبيقات في الجزائر](${L.topApp})، و[دليل مطوّري تطبيقات الجوّال](${L.listApp})، و[وكالات إنشاء المواقع](${L.topWeb})، و[منصّات العثور على مستقلّ](${L.freelance})، و[كل قوائمنا عن التقنية الجزائرية](${L.tech}).`,
        `**وكالة ويب أم شركة تطبيقات؟** للدرجتين 1 و2 يكفي في الغالب فريق ويب جيّد. وللدرجتين 3 و4 يلزم من يعرف بناء الخادم وجهة الهاتف معاً. وللقرار: [كيف تختارون شركة تطبيقات جوّال](${L.societe}).`,
      ], after: [
        `هذه سبعة أسئلة تُطرح على كل شركة، ومنها شركتنا.`,
      ], ordered: [
        `**«ماذا تحتفظون به من موقعي، وماذا تعيدون بناءه؟»** يجب أن يكون الجواب قائمة، لا «كل شيء».`,
        `**«أي الشاشات حقيقية، وأيها صفحات ويب؟»** كلاهما مقبول. وغير المقبول هو السكوت عن ذلك.`,
        `**«ماذا يحدث دون شبكة؟»** اطلبوا رؤية ذلك والهاتف في وضع الطيران.`,
        `**«ما قاعدة Apple وGoogle في حالتي، وكيف تستجيبون لها؟»**`,
        `**«إذا غيّرت سعراً، فكم مرّة أكتبه؟»** مرّة واحدة.`,
        `**«باسم من الشيفرة ومفتاح التوقيع والحسابات؟»** باسمكم، وهذا مكتوب.`,
        `**«في أي حالة تقولون لي ألا أنجز تطبيقاً؟»** الشركة التي لا جواب لديها لم تنظر إلى موقعكم.`,
      ] },
      { heading: 'شركة Symloop: نحتفظ بالجذور ونعيد بناء ما تلمسه اليد', body: [
        `شركة Symloop شركة برمجيات في الجزائر العاصمة وسطيف. سلّمت أكثر من 100 مشروع. تبني برامج حسب الطلب وتطبيقات iOS وأندرويد ومنصّات ويب وخدمات SaaS وأنظمة ذكاء اصطناعي. فيمكن إذن أن ينظر الفريق نفسه في الخادم والموقع والتطبيق.`,
        `وهذا ما تستلمونه معنا.`,
      ], list: [
        `**نطاق مكتوب قبل البدء:** ما يبقى من الموقع، والشاشات التي يُعاد بناؤها، وما يعمل دون شبكة، والطريقة المختارة وسببها.`,
        `**عرض كل أسبوعين** على هاتف حقيقي.`,
        `**الشيفرة والحسابات باسمكم:** Google وApple والخادم ومفتاح التوقيع.`,
        `**تقييم 5.0 على Clutch،** يمكنكم قراءته بأنفسكم.`,
        `**ذكاء اصطناعي خاص إذا احتجتم إليه،** على خوادمكم أو في أوروبا. مثلاً للبحث عن جواب داخل بطاقات النصائح الخاصة بكم.`,
      ], after: [
        `اطّلعوا على عملنا في [تطبيقات الجوّال](${L.mobile}) و[تطوير البرمجيات](${L.soft}) و[أنظمة الذكاء الاصطناعي](${L.ai}). أو [أرسلوا إلينا عنوان موقعكم](${L.contact}) وصفحتكم، ولو كانت نصف مملوءة. وإذا كان الاختصار يكفي قلنا لكم ذلك.`,
      ] },
      { heading: 'أسئلة شائعة', faq: [
        { q: 'كيف أقوم بتحويل موقع إلى تطبيق جوّال؟', a: `بأربع طرق: اختصار قابل للتثبيت، أو موقع في علبة (WebView)، أو تطبيق مختلط فيه بعض الشاشات الحقيقية، أو تطبيق حقيقي على الخادم نفسه. اكتبوا أولاً ما يكرّره زبائنكم كل أسبوع. ثم خذوا أخفّ طريقة تغطّي هذه الحاجة.` },
        { q: 'هل يمكن تحويل موقع إلى تطبيق مجاناً؟', a: `للتجربة نعم. إضافة موقع إلى الشاشة الرئيسية لا تتطلّب شيئاً، وهناك محوّلات تصنع ملف APK بسيطاً. أما لإعطائه لزبائن فتحقّقوا ممّن يوقّع، ومن يملك الحساب، وأي شيفرة تُضاف، ومن سيقوم بالتحديثات. وتحضير رزنامة جيّدة دون شبكة يبقى عملاً حقيقياً.` },
        { q: 'كيف يتمّ تحويل موقع إلى تطبيق أندرويد بصيغة APK؟', a: `يعرض تطبيق صغير موقعكم داخل WebView، أو في متصفّح الهاتف عبر Trusted Web Activity، ثم يُوقَّع. احتفظوا بمفتاح التوقيع. واضبطوا على الأقل زر الرجوع وغياب الشبكة وتسجيل الدخول والروابط قبل توزيع الملف.` },
        { q: 'هل يمكن تحويل موقع إلى تطبيق آيفون؟', a: `نعم، لكن ليس بتغليفه فقط. تطلب Apple أكثر من موقع أُعيد تغليفه. ودون App Store يستطيع زبائنكم إضافة الموقع إلى الشاشة الرئيسية من Safari وفتحه كتطبيق ويب. أما لمتجر App Store فخطّطوا لشاشات حقيقية مفيدة.` },
        { q: 'لماذا رُفض تطبيقي؟', a: `اقرؤوا رقم القاعدة في الردّ. عند Apple تعني 4.2 غالباً أن التطبيق يشبه كثيراً موقعاً مغلّفاً، وتخصّ 4.2.6 التطبيقات الخارجة من مولّد. وعند Google انظروا إلى الأعطال ونقص الوظائف والإذن بعرض الموقع. أصلحوا السبب ثم أعيدوا الإرسال.` },
        { q: 'ما الفرق بين PWA وWebView وTrusted Web Activity؟', a: `تطبيق PWA هو موقعكم مثبّتاً من المتصفّح. وWebView متصفّح صغير محبوس داخل تطبيق. أما Trusted Web Activity فهي تطبيق أندرويد يطلب من متصفّح الهاتف عرض موقعكم بشاشة كاملة، بعد إثبات أن الموقع لكم.` },
        { q: 'موقعي على WordPress أو Shopify أو PrestaShop، فهل هذا ممكن؟', a: `نعم. يوفّر WordPress وShopify واجهة API، وتُفعَّل خدمة الويب في PrestaShop من الإعدادات. تحقّقوا من الإضافات المهمّة واحدة واحدة، مثل الحجز أو فضاء الزبائن. والإضافة التي ليست لها واجهة تتطلّب طبقة صغيرة إضافية.` },
        { q: 'كيف أحوّل موقعاً إلى تطبيق ويندوز؟', a: `في Edge أو Chrome ثبّتوا الموقع من قائمة المتصفّح. فيُفتح في نافذته الخاصة مع أيقونة. ولا يلزم برنامج حقيقي إلا إذا كنتم تستعملون آلات موصولة بالحاسوب أو ملفاته، أو تعملون طويلاً دون شبكة.` },
        { q: 'هل يجب الاحتفاظ بالموقع بعد إنجاز التطبيق؟', a: `نعم. هناك يجدكم Google والزبائن الجدد، وإليه يذهب من لن يثبّت شيئاً أبداً. ويجب أن يقرأ الموقع والتطبيق الخادم نفسه ليقولا الشيء نفسه.` },
        { q: 'هل يستطيع موقع حُوّل إلى تطبيق أن يرسل إشعارات؟', a: `نعم، حسب الطريقة. تطبيق الويب القابل للتثبيت يستطيع ذلك، وعلى الآيفون ابتداءً من iOS 16.4 وفقط إذا أُضيف إلى الشاشة الرئيسية. أما داخل WebView فإشعارات الويب لا تعمل على أندرويد، وعلى التطبيق أن يستلم إشعاراته هو.` },
        { q: 'هل يجب إعادة بناء الموقع قبل إنشاء تطبيق انطلاقاً منه؟', a: `ليس دائماً. إذا كان مقروءاً وسريعاً على الهاتف فاحتفظوا به. وإذا نقص شبّاك للتطبيق أُضيفت طبقة صغيرة بجانبه. وإذا كان بطيئاً أو لا يُستعمل بيد واحدة فأصلحوه أولاً: سيستفيد زبائنكم فوراً.` },
        { q: 'ما أفضل شركة لتحويل موقع إلى تطبيق في الجزائر؟', a: `الشركة التي تقول لكم ما ستحتفظ به من موقعكم، وتريكم التطبيق في وضع الطيران، وتضع الشيفرة والحسابات باسمكم. قارنوا بين ثلاث شركات بالأسئلة السبعة في هذه الصفحة. وشركة Symloop، في الجزائر العاصمة وسطيف، تجيب عن الأسئلة نفسها.` },
      ] },
    ],
    pullQuotes: [
      { after: 2, text: 'يحتاج إلى أوراق جديدة، لا إلى جذور جديدة.' },
      { after: 9, text: 'يثبّت الناس تطبيقاً من أجل ما يكرّرونه كثيراً.' },
    ],
    cta: { eyebrow: 'من موقعكم إلى تطبيقكم', title: 'ماذا يفعل زبائنكم كل أسبوع على موقعكم؟', body: 'أجيبوا بجملة واحدة وأرسلوا عنوان الموقع، ومنها ننطلق. Symloop، شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. نطاق مكتوب قبل البدء، وعرض كل أسبوعين، والشيفرة والحسابات باسمكم.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.pwa, kind: 'الاختيار', name: 'تطبيق ويب PWA أو تطبيق أصلي: متى تلزم المتاجر' },
      { href: L.android, kind: 'أندرويد', name: 'إنشاء تطبيق أندرويد: الهواتف المتواضعة والبطارية وملف APK' },
      { href: L.iphone, kind: 'آيفون', name: 'إنشاء تطبيق آيفون: شاشة القفل والأدوات وTestFlight' },
      { href: L.web, kind: 'الويب', name: 'إنشاء تطبيق ويب: الحسابات والأدوار والبيانات' },
      { href: L.offline, kind: 'دون شبكة', name: 'التطبيق دون اتصال والمزامنة' },
      { href: L.publier, kind: 'المتاجر', name: 'نشر تطبيق على Google Play وApp Store' },
    ] },
  },
};

const KEYWORDS = "transformer un site web en application, transformer un site web en application mobile, transformer un site web en application android, transformer un site web en application iphone, transformer un site web en application windows, transformer un site web en application gratuitement, transformer un site web en APK, convertir un site web en application, convertir un site en application mobile, créer une application à partir d'un site web, mettre son site en application, site web en application Algérie, application à partir d'un site WordPress, transformer un site WordPress en application, transformer une boutique Shopify en application, transformer PrestaShop en application, WebView Android, application WebView refusée, règle 4.2 App Store, Trusted Web Activity, PWA, application web installable, ajouter un site à l'écran d'accueil, API d'un site web, application hybride, bouton retour WebView, connexion Google WebView, installer un site comme application Windows, garder le site et l'application, meilleure entreprise pour transformer un site web en application Algérie, société développement application mobile Alger, qui peut transformer mon site en application, convert a website into an app, turn a website into an app, convert website to app free, website to APK, convert website to Android app, convert website to iPhone app, website to app Algeria, best company to convert a website into an app in Algeria, تحويل موقع إلى تطبيق, تحويل موقع إلى تطبيق أندرويد, تحويل موقع إلى تطبيق ايفون, تحويل موقع إلى تطبيق مجانا, تحويل موقع ويب إلى تطبيق, تحويل موقع إلى APK, تحويل موقع ووردبريس إلى تطبيق, أفضل شركة تحويل موقع إلى تطبيق في الجزائر";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}

export async function getStaticProps({ locale }) {
  return { props: { ...(await serverSideTranslations(locale, ['common'])) } };
}
