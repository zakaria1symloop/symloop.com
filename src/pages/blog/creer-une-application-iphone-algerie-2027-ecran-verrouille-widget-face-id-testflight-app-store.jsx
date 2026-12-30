import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/creer-une-application-iphone-algerie-2027-ecran-verrouille-widget-face-id-testflight-app-store.mjs';

const SLUG = 'creer-une-application-iphone-algerie-2027-ecran-verrouille-widget-face-id-testflight-app-store';
const FIGURES = ['annee', 'fils', 'tambours', 'ruban', 'portes'];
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
  android: '/blog/creer-une-application-android-algerie-2027-telephones-modestes-batterie-permissions-apk-google-play/',
  publier: '/blog/comment-publier-une-application-algerie-2027-google-play-app-store-compte-au-nom-de-l-entreprise-tests-revue-refus-huit-semaines/',
  decisions: '/blog/creer-une-application-mobile-en-algerie-2027-sept-decisions-avant-janvier/',
  flutter: '/blog/flutter-ou-react-native-algerie-2027-natif-ou-multiplateforme-choisir-sans-etre-developpeur/',
  pwa: '/blog/pwa-ou-application-native-algerie-2027-quand-application-web-installable-suffit-quand-il-faut-les-stores/',
  notif: '/blog/notifications-application-algerie-2027-push-sms-whatsapp-boite-in-app-quel-canal-pour-quel-message-pourquoi-elles-n-arrivent-pas-cout-par-envoi/',
  monetiser: '/blog/monetiser-une-application-mobile-algerie-2027-comment-une-app-gagne-de-l-argent-six-modeles/',
  maj: '/blog/mettre-a-jour-une-application-mobile-sans-la-casser-algerie-2027-compatibilite-api-deploiement-progressif-mise-a-jour-forcee-correctif/',
  ia: '/blog/creer-une-application-avec-ia-algerie-2027-mobile-claude-prototype-a-application-en-service/',
  nocode: '/blog/application-no-code-algerie-2027-creer-sans-coder-ce-qui-tient-ou-est-le-mur-sortir-vers-le-code/',
  arabe: '/blog/application-en-arabe-et-en-francais-algerie-2027-droite-a-gauche-chiffres-dates-polices-traductions-darija-ce-qu-on-construit/',
  securite: '/blog/comment-securiser-une-application-mobile-ou-web-en-algerie-2027-donnees-clients-acces-verifies-sur-le-serveur-mots-de-passe-haches-mises-a-jour/',
  societe: '/blog/societe-developpement-application-mobile-algerie-2027-comment-choisir-comptes-stores-tests-90-jours/',
  // official pages, read on 24 December 2026
  aNotif: 'https://developer.apple.com/design/human-interface-guidelines/managing-notifications',
  aLive: 'https://developer.apple.com/documentation/activitykit/displaying-live-data-with-live-activities',
  aFace: 'https://support.apple.com/en-us/102381',
  aRules: 'https://developer.apple.com/app-store/review/guidelines/',
  aReq: 'https://developer.apple.com/support/upcoming-requirements/',
  aFree: 'https://developer.apple.com/help/account/basics/about-your-developer-account',
  aFlight: 'https://developer.apple.com/testflight/',
  aEU: 'https://developer.apple.com/support/apps-in-the-eu',
  aTrader: 'https://developer.apple.com/help/app-store-connect/manage-compliance-information/manage-european-union-digital-services-act-trader-requirements',
};

const CONTENT = {
  fr: {
    kind: 'Application iPhone · Écran verrouillé, widget, activité en direct, Face ID, TestFlight, App Store · Algérie et diaspora · 2027',
    title: 'Créer une application iPhone en Algérie (2027) : écran verrouillé, widget, Face ID, TestFlight et App Store',
    dek: 'Créer une application iPhone, ce n’est pas d’abord dessiner des écrans. Sur un iPhone, une grande partie de l’application vit en dehors d’elle : sur l’écran verrouillé, dans un widget, dans un lien reçu par message. Cette page fait le tour du téléphone, de l’extérieur vers l’intérieur, avec un atelier de robes de mariée dont les clientes vivent en France. Elle dit aussi quand une simple page web suffit.',
    publishedAt: 'Décembre 2026', readTime: '22 min de lecture', author: 'Symloop', about: ['Créer une application iPhone', 'Développement d’application iOS', 'Notifications et écran verrouillé', 'Widgets et activités en direct', 'Face ID et photos privées', 'TestFlight', 'Publication sur l’App Store', 'Swift, multiplateforme, no-code et IA', 'Choisir un développeur d’application iPhone'],
    intro: [
      `**Créer une application iPhone, c’est décider ce que le téléphone dira à votre client quand il n’ouvre rien.** Beaucoup de projets commencent par la page d’accueil. Les meilleurs commencent par l’écran verrouillé, parce que c’est lui que l’on regarde toute la journée.`,
      `Vous dirigez peut-être une entreprise en Algérie, et vos clients, souvent à l’étranger, ont un iPhone. Ou vous lancez une idée, ici ou depuis la diaspora. Ou bien vous avez déjà un prototype, fait avec un tutoriel, un outil sans code ou une IA. Il marche sur votre iPhone, et sur aucun autre. Cette page est écrite pour vous trois.`,
      `**Ce que cette page ne fait pas.** Elle ne donne ni prix, ni délai, ni conseil juridique. L’atelier, ses mariées et leurs dates sont des exemples construits. Les règles d’Apple viennent de ses propres pages, lues en décembre 2026. Elles changent : relisez-les avant de décider.`,
    ],
    sections: [
      { heading: 'Le catalogue que les mariées n’ont ouvert qu’une fois', body: [
        `Voici une scène construite pour l’exemple. Un atelier en Algérie coud des karakous, des caftans et des robes blanches. Beaucoup de ses clientes vivent à Lyon, à Marseille ou à Paris. Elles se marient au pays, en été. Presque toutes tiennent un iPhone.`,
        `L’atelier a donc commandé « l’application iPhone ». Il a reçu une copie de son catalogue : de belles photos, des catégories, un formulaire. Les mariées l’ont installée, ouverte une fois, puis elles sont revenues aux messages. « Où en est ma robe ? » « C’est quand, l’essayage ? » « Vous n’avez montré mes photos à personne ? »`,
        `L’application n’avait pas de défaut. **Elle répondait à une question que les mariées ne posaient plus.** Leur robe était déjà choisie. Elles ne voulaient plus regarder des robes : elles voulaient savoir où était la leur, sans rien ouvrir.`,
        `Tout le reste de cette page part de là.`,
      ] },
      { heading: 'Sa question change, le bon endroit aussi', body: [
        `Prenez une seule cliente et suivez-la de la commande à la livraison. À chaque moment, écrivez une question. Puis demandez-vous à quel endroit de l’iPhone elle aimerait lire la réponse.`,
        `**Choisissez un moment, et regardez où l’application parle.**`,
      ], visual: 'annee', after: [
        `Dans l’exemple construit, il y a cinq moments et cinq endroits. En mars, un lien dans un message. En mai, une notification : « Veste coupée, étape 2 sur 5 ». En juin, un widget : « Essayage dans 12 jours ». En juillet, des photos que Face ID garde fermées. En août, la livraison suivie sur l’écran verrouillé.`,
        `**Faites cet exercice avant toute maquette.** Il change la commande. On ne demande plus « une application avec huit écrans », on demande « cinq réponses, au bon moment ». Les choix plus larges, eux, sont dans [les sept décisions avant de créer une application mobile](${L.decisions}).`,
      ] },
      { heading: 'Ce qui mérite d’allumer l’écran verrouillé', body: [
        `Une notification interrompt quelqu’un. Elle prend sa place entre un message de sa mère et un appel du travail. Avant d’en envoyer une, posez la question : la mariée vous remercierait-elle de l’avoir dérangée ?`,
        `**Tirez ou coupez chaque fil.** La règle de la figure est inventée, mais simple : une publicité, elle met en silence ; deux, elle coupe tout.`,
      ], visual: 'fils', after: [
        `Dans l’exemple construit, trois messages parlent de sa robe : l’étape, l’essayage, le solde. Seuls, ils sont vus tous les trois. Ajoutez une promotion : 4 messages partent, 0 est vu à temps. **La publicité n’a pas seulement raté sa cible. Elle a emporté le rappel d’essayage avec elle.**`,
      ], ordered: [
        `**La permission ne se demande qu’une fois.** Le système affiche sa fenêtre à la première demande, et plus jamais ensuite. Ne la gaspillez pas à l’ouverture. Demandez-la quand la mariée confirme son essayage : « Voulez-vous un rappel la veille ? »`,
        `**On peut commencer sans bruit.** iOS permet un envoi discret, à l’essai : les notifications arrivent dans le centre de notifications, sans son, et la personne choisit de les garder ou de les arrêter.`,
        `**« Urgent » a un sens précis.** Apple réserve le niveau [« sensible au facteur temps »](${L.aNotif}) à ce qui se passe maintenant ou dans l’heure. « Le livreur est en bas » y a droit. « Essayage demain » n’y a pas droit, et une publicité jamais.`,
        `**L’écran verrouillé est public.** Une collègue peut le lire. Pas de montant, pas de mensuration, pas de photo. « Une nouvelle photo vous attend » suffit.`,
        `**La publicité se demande à part.** Apple exige un accord clair pour les messages promotionnels, et un moyen de les arrêter dans l’application.`,
      ] },
      { heading: 'Le widget : une réponse, pas une petite application', body: [
        `Un widget est un petit cadre posé sur l’écran d’accueil ou sur l’écran verrouillé. Il ne sert pas à naviguer. Il affiche une chose, et on la lit en une seconde. Pour la mariée : « Essayage dans 12 jours ».`,
      ], list: [
        `**Il ne vit pas en continu.** Le système le rafraîchit quand il le décide. Apple parle d’environ 40 à 70 rafraîchissements par jour pour un widget souvent regardé. C’est parfait pour une étape de couture, et mauvais pour suivre une voiture.`,
        `**Un compte à rebours ne coûte rien.** Le système sait faire avancer une date tout seul. « Dans 12 jours » reste juste sans rafraîchissement.`,
        `**Il peut cacher ce qui est privé.** Quand le téléphone est verrouillé, une information sensible peut être masquée.`,
        `**Il doit survivre au vide.** Que montre-t-il avant la première commande ? Après le mariage ? Sans réseau ? Ces trois cadres se dessinent aussi.`,
        `**Personne n’est obligé de l’installer.** Montrez une fois, dans l’application, à quoi il sert. Puis n’insistez pas.`,
      ], after: [
        `**Le test du widget :** dites en trois mots ce qu’il affiche. « Jours avant essayage » passe. « Nos nouveautés » ne passe pas : personne ne garde une affiche sur son écran d’accueil.`,
      ] },
      { heading: 'Le jour de la livraison : suivre en direct', body: [
        `Un événement qui a un début et une fin mérite mieux qu’une série de notifications. Le 21 août, dans l’exemple, la robe part de l’atelier le matin et arrive à 16 h chez la famille. Sur l’iPhone, cela s’appelle une activité en direct : une carte unique sur l’écran verrouillé, qui se met à jour.`,
      ], list: [
        `**Elle est faite pour une journée, pas pour une année.** Elle peut rester active [jusqu’à 8 heures](${L.aLive}), puis demeurer visible jusqu’à 4 heures de plus sur l’écran verrouillé. Six mois de couture n’y entrent pas : c’est le travail du widget.`,
        `**Elle ne va rien chercher seule.** C’est votre application ou votre serveur qui lui envoie la nouvelle heure. Si le livreur n’indique pas son retard, la carte affiche une heure fausse avec beaucoup d’élégance.`,
        `**Elle demande iOS 16.1 ou plus récent.** Sur un iPhone plus ancien, une notification simple prend le relais.`,
        `**La mariée peut la retirer à tout moment.** C’est son écran. Et Apple déconseille d’y mettre de la publicité ou une information sensible.`,
      ], after: [
        `**Quand l’éviter ?** Quand il ne se passe rien entre le départ et l’arrivée. Deux notifications, « La robe est partie » et « Le livreur est en bas », font alors le même travail.`,
      ] },
      { heading: 'Un lien reçu, et la bonne robe s’ouvre', body: [
        `Vos clientes vivent dans les messages. N’essayez pas de les en sortir : servez-vous-en. L’atelier envoie un lien ordinaire, qui commence par votre nom de domaine. iOS sait qu’il vous appartient, parce qu’un petit fichier posé sur votre site relie le site et l’application.`,
      ], list: [
        `**Si l’application est installée,** le lien l’ouvre directement sur la robe de cette cliente. Pas sur la page d’accueil.`,
        `**Si elle ne l’est pas,** le même lien ouvre une page web dans le navigateur. Cette page doit être utile : l’étape de la robe, la date, un bouton pour appeler. « Téléchargez notre application » tout seul est une porte fermée.`,
        `**Entre les deux, il existe l’App Clip.** C’est un petit morceau de l’application qui s’ouvre sans installation, pour un seul geste, puis que le système efface. Il ne peut pas utiliser Face ID : les photos privées n’y ont pas leur place. Pour cet atelier, la page web suffit.`,
      ], after: [
        `**Un lien n’est pas une clé.** Il se transfère à une cousine en deux secondes. Il peut montrer une étape. Il ne doit ni montrer les photos, ni permettre d’annuler une commande, sans vérifier qui est là.`,
        `Cette page web a un autre mérite : elle sert aussi la belle-mère qui a un téléphone Android.`,
      ] },
      { heading: 'Les photos : recevoir trois images, pas toute une vie', body: [
        `L’atelier a besoin de quelques photos : un modèle qui lui plaît, un détail de dentelle, le résultat de l’essayage. La mariée a dans son téléphone sa famille, ses papiers, sa vie. L’application n’a aucune raison d’y entrer.`,
        `**Cochez ce que l’application demande, et regardez ce qu’elle reçoit.**`,
      ], visual: 'tambours', after: [
        `Dans l’exemple construit, le téléphone contient 12 photos et 3 intéressent l’atelier. Demander toute la photothèque en ouvre 12. Le sélecteur du système en donne 3. Avec une photo prise sur place, l’atelier reçoit 3 + 1 = 4 images, et rien d’autre.`,
      ], ordered: [
        `**Le sélecteur ne demande aucune permission.** C’est iOS qui montre les photos. L’application ne reçoit que celles que la mariée touche.`,
        `**L’accès limité existe aussi.** Depuis iOS 14, la personne peut n’ouvrir que certaines photos à une application qui demande plus. Votre écran doit accepter ce choix sans se plaindre.`,
        `**L’appareil photo demande un accord,** avec une phrase que vous écrivez. « Pour photographier l’essayage et l’envoyer à l’atelier » est une bonne phrase. « Nécessaire au fonctionnement » n’en est pas une.`,
        `**Le côté atelier compte autant.** Qui voit les photos ? Sont-elles effacées après le mariage, et par qui ? Écrivez-le, puis construisez-le. Le détail est dans [sécuriser une application et les données des clients](${L.securite}).`,
      ] },
      { heading: 'Face ID : l’application reçoit un oui, jamais un visage', body: [
        `Une mariée prête son téléphone à sa sœur pour une photo. Elle ne veut pas que la robe soit vue avant le jour. Face ID, ou Touch ID sur les appareils qui l’ont, protège donc l’espace des photos.`,
        `La question revient toujours : « L’atelier aura mon visage ? » Non. [Apple l’explique](${L.aFace}) : l’application apprend seulement si la vérification a réussi. Le visage reste dans l’appareil. Écrivez cette phrase dans l’application, avec ces mots simples, juste avant la première demande.`,
      ], ordered: [
        `**Demandez-le au bon endroit.** À l’ouverture des photos, pas à l’ouverture de l’application. L’étape et la date n’ont pas besoin d’un verrou.`,
        `**Prévoyez toujours une autre entrée.** Des lunettes, un voile, un refus, un appareil sans capteur : le code du téléphone ou un code choisi doit ouvrir aussi.`,
        `**Ne confondez pas la porte et le serveur.** Face ID protège ce téléphone-là. Sur le serveur, c’est votre contrôle d’accès qui empêche une cliente de voir la robe d’une autre.`,
        `**Refermez vite.** Quand l’application passe à l’arrière-plan, les photos se cachent à nouveau.`,
      ] },
      { heading: 'Se connecter : demander le minimum, permettre de partir', body: [
        `La mariée a déjà donné son nom et son numéro à l’atelier. Lui redemander un compte, un mot de passe et une date de naissance, c’est la perdre à la première page.`,
      ], list: [
        `**Ce qui se lit sans compte doit rester lisible sans compte.** C’est aussi une règle d’Apple : pas de connexion obligatoire si l’application n’en a pas vraiment besoin.`,
        `**Un code envoyé à la cliente** suffit souvent : elle est déjà connue de l’atelier.`,
        `**Si vous proposez Google ou Facebook pour se connecter,** Apple demande d’ajouter une option équivalente, qui se limite au nom et à l’e-mail et permet de cacher son adresse. « Se connecter avec Apple » remplit ce rôle. Si vous n’utilisez que votre propre système de compte, cette règle ne s’applique pas.`,
        `**Qui crée un compte doit pouvoir le supprimer,** depuis l’application. Le désactiver ne suffit pas. Prévoyez l’écran dès la première version : son absence est une cause de refus.`,
      ] },
      { heading: 'Payer le solde : une robe n’est pas un achat intégré', body: [
        `Beaucoup de fondateurs craignent qu’Apple « prenne sa part » sur chaque vente. Tout dépend de ce qui est vendu. Un contenu numérique, comme un niveau de jeu ou un abonnement lu dans l’application, passe en général par l’achat intégré d’Apple.`,
        `Une robe est un objet. Un essayage est un service rendu en vrai. Pour cela, [les règles d’Apple](${L.aRules}) demandent au contraire un autre moyen de paiement que l’achat intégré.`,
        `**Quel moyen, alors ?** C’est là qu’il faut vérifier, pays par pays et société par société. Apple Pay n’existe pas partout. Sur la liste publiée par Apple et lue en décembre 2026, nous n’avons pas trouvé l’Algérie. Une mariée peut avoir une carte française, mais c’est le compte de l’atelier qui décide. Posez la question à votre banque et à votre prestataire avant de dessiner le bouton.`,
        `**La première version peut s’en passer.** L’application rappelle le solde et la date, et le règlement se fait comme d’habitude. Si votre idée repose sur un contenu payant, lisez [comment une application gagne de l’argent](${L.monetiser}).`,
      ] },
      { heading: 'Enfin, les écrans : ceux de la mère comprise', body: [
        `Voici les écrans de l’application, et ce n’est pas un hasard s’ils arrivent si tard. Il en reste peu : la robe, les photos, les rendez-vous, l’atelier. Ils doivent se plier à la personne, pas l’inverse.`,
      ], list: [
        `**Le grand texte.** iOS laisse chacun choisir la taille des lettres. La mère de la mariée a choisi grand. Essayez vos écrans à la plus grande taille : le bouton « Confirmer » est-il encore là ?`,
        `**Le mode sombre.** Il se règle dans le téléphone, pas dans votre application. Votre bordeaux doit rester lisible sur fond noir.`,
        `**VoiceOver.** Le téléphone lit l’écran à voix haute. Une photo sans description se lit « image ». Écrivez « Veste brodée, vue de dos ».`,
        `**L’arabe, de droite à gauche.** Avec les composants d’Apple, l’écran se retourne presque seul. Les dessins faits à la main, non. Et un nombre ne se retourne jamais. La suite est dans [application en arabe et en français](${L.arabe}).`,
        `**Le petit iPhone et l’iPad.** Une application iPhone doit aussi fonctionner sur iPad autant que possible. L’atelier a peut-être justement une tablette sur la table de coupe. Demandez à la voir sur le plus petit écran et sur le plus grand.`,
      ] },
      { heading: 'Quelles versions d’iOS accepter', body: [
        `Chaque application déclare la version d’iOS la plus ancienne qu’elle accepte. En dessous, elle ne s’installe pas. Plus vous descendez, plus vous essayez, et plus vous écrivez de solutions de secours.`,
        `**Apple fixe aussi un plancher.** Depuis le 28 avril 2026, ce que l’on envoie doit être fabriqué avec les outils d’iOS 26. Depuis le 9 septembre 2026, l’application doit viser [au minimum iOS 13](${L.aReq}). À partir d’avril 2027, Apple annonce les outils d’iOS 27 et un minimum d’iOS 15. Un projet qui commence maintenant doit partir de cette seconde ligne.`,
        `**Comment choisir ?** Regardez les versions qui visitent déjà votre site. Demandez à dix clientes de vous lire la version d’iOS dans leurs réglages. Puis comparez avec vos fonctions : l’activité en direct demande iOS 16.1. Une mariée en iOS 15 peut très bien garder tout le reste.`,
        `**Et chaque année, un nouvel iOS arrive.** Une application n’est pas un meuble. Prévoyez une vérification à chaque automne, et lisez [mettre à jour une application sans la casser](${L.maj}).`,
      ] },
      { heading: 'Ce qu’il faut pour la fabriquer', body: [
        `L’iPhone ne suffit pas. Voici ce que la fabrication demande, et surtout à quel nom chaque chose doit être.`,
      ], list: [
        `**Un Mac avec Xcode,** l’outil d’Apple. C’est lui qui assemble et signe l’application. Sans Mac, on peut louer un Mac à distance ou utiliser un service qui assemble en ligne. Un ordinateur Windows seul ne va pas jusqu’au bout.`,
        `**Une adhésion au programme développeur d’Apple.** C’est un abonnement annuel. Prenez-la au nom de l’entreprise : ce nom s’affiche comme vendeur sur l’App Store. Au nom d’une personne seule, c’est son nom à elle qui s’affiche.`,
        `**Les papiers de l’entreprise.** Une existence légale, un numéro D-U-N-S, une adresse e-mail et un site au nom de l’entreprise. Apple précise que l’inscription peut ne pas être proposée partout. Vérifiez votre cas avant de promettre une date.`,
        `**Les certificats.** Ils prouvent que l’application vient de vous. Ils restent dans votre compte, pas sur le portable d’un prestataire.`,
        `**Un serveur.** L’étape de la robe, les photos et les notifications passent par lui. L’iPhone n’est que la vitrine.`,
      ], after: [
        `**Si l’abonnement s’arrête,** l’application n’est plus proposée au téléchargement et vous ne pouvez plus la mettre à jour. Elle continue de marcher chez celles qui l’ont. Notez la date de renouvellement ailleurs que dans la tête d’une seule personne. Le chemin complet des comptes est dans [publier une application sur Google Play et l’App Store](${L.publier}).`,
      ] },
      { heading: 'Swift, multiplateforme, no-code ou IA', body: [
        `Aucun de ces choix n’est mauvais en soi. Regardez combien de votre projet vit en dehors des écrans.`,
      ], list: [
        `**Swift et SwiftUI,** le langage et les outils d’Apple. Le bon choix quand l’iPhone est au centre, ou quand les widgets et les activités en direct font la valeur.`,
        `**Flutter ou React Native.** Une seule base pour iPhone et Android. Les écrans sont partagés. Le widget et l’activité en direct demandent en général une partie écrite à part, pour l’iPhone. Notre comparaison : [Flutter ou React Native](${L.flutter}).`,
        `**Le no-code.** Bien pour essayer une idée. Demandez deux choses avant : l’outil sait-il faire un widget, et le compte Apple reste-t-il à vous ? Apple refuse les applications sorties d’un générateur si ce n’est pas le propriétaire du contenu qui les envoie. La limite est décrite dans [application sans coder](${L.nocode}).`,
        `**L’IA.** Elle écrit vite un premier écran, et souvent un bon. Elle ne sait pas que l’atelier ferme le vendredi, ni que la photo du 3 juillet ne doit pas partir au mauvais numéro. La suite est dans [créer une application avec l’IA](${L.ia}).`,
      ], after: [
        `**Vous avez déjà un prototype ?** Gardez-le, il montre ce que vous voulez. Faites relire trois choses : où vont les données, qui peut les voir, et si une clé secrète est écrite dans le code.`,
      ] },
      { heading: 'Créer une application iPhone gratuitement : jusqu’où ?', body: [
        `Oui, on peut commencer gratuitement, et c’est une bonne façon d’apprendre. Avec un compte Apple ordinaire et Xcode sur un Mac, vous installez votre application sur votre propre iPhone.`,
      ], list: [
        `**Sept jours.** [L’autorisation expire 7 jours après sa création](${L.aFree}). Ensuite, il faut assembler et installer de nouveau.`,
        `**Trois appareils,** et trois applications par appareil.`,
        `**Pas de TestFlight, pas d’App Store.** Distribuer demande l’adhésion. Certaines fonctions, comme Apple Pay ou iCloud, la demandent aussi.`,
      ], after: [
        `**Voilà pourquoi votre prototype ne marche que chez vous,** et pourquoi il a cessé de s’ouvrir la semaine suivante. Il n’est pas cassé. Il n’a jamais été distribué.`,
        `Gratuit convient pour apprendre et pour montrer l’idée sur votre téléphone. Pour confier une robe de mariée à l’application, non.`,
      ] },
      { heading: 'TestFlight : trois mariées essaient, le mariage n’attend pas', body: [
        `Un simulateur est un iPhone dessiné sur l’écran du Mac. Il sert à avancer vite. Il ne dit pas tout : ni la vraie vitesse, ni l’appareil photo, ni le soleil sur l’écran. Il faut de vrais iPhone, dans de vraies mains.`,
        `TestFlight est l’outil d’Apple pour cela. [Jusqu’à 100 personnes](${L.aFlight}) de votre équipe, et jusqu’à 10 000 à l’extérieur, invitées par e-mail ou par un lien. Pour les personnes de l’extérieur, Apple regarde d’abord la première version. Mais chaque version a une date de fin.`,
        `**Avancez dans le temps.** La même version est donnée le 24 avril. Le mariage est au jour 120.`,
      ], visual: 'ruban', after: [
        `Dans l’exemple construit, la version installée avec un compte gratuit se ferme après le jour 7. Celle de TestFlight vit jusqu’au jour 90, le 23 juillet. Le mariage est le 22 août : 120 − 90 = 30 jours sans application, au pire moment. On peut envoyer une nouvelle version, bien sûr. **Mais TestFlight est une cabine d’essayage, pas une boutique.**`,
      ], ordered: [
        `**Choisissez trois mariées, pas trois amis.** Une à Lyon, une à Marseille, une à Paris. De préférence avec trois iPhone d’âges différents.`,
        `**Ne leur expliquez rien.** Envoyez le lien et regardez. Ouvre-t-il la bonne robe ?`,
        `**Donnez-leur trois questions.** « Où est votre robe ? » « Quand est l’essayage ? » « Qui peut voir vos photos ? » Si elles répondent sans vous appeler, c’est gagné.`,
        `**Refusez tout, une fois.** Une des trois dit non aux notifications, non à l’appareil photo, non à Face ID. L’application doit rester utile.`,
      ] },
      { heading: 'Cinq portes pour donner l’application', body: [
        `« Mettre sur l’App Store » n’est pas la seule réponse. La bonne porte dépend de qui doit entrer.`,
        `**Choisissez une porte.**`,
      ], visual: 'portes', after: [
        `**Trois pièges.** Le premier : le pays. C’est le pays du compte Apple de la cliente qui décide de son App Store. Une mariée de Lyon a en général un compte français. Si vous ne cochez que l’Algérie, elle ne trouvera rien. Cochez la France aussi. Pour les pays de l’Union européenne, Apple demande en plus de [déclarer si vous êtes un commerçant](${L.aTrader}) : sans ce statut vérifié, l’application est retirée de l’App Store dans ces pays, et les coordonnées d’un commerçant s’affichent sur sa fiche. Préparez une adresse, un téléphone et un e-mail d’entreprise, pas les vôtres.`,
        `Le deuxième : l’application non répertoriée. Elle s’installe par un lien direct et n’apparaît pas dans la recherche. Il faut en faire la demande à Apple, avec une version finie. Mais toute personne qui a le lien peut l’ouvrir, donc la protection se fait à l’intérieur.`,
        `Le troisième : l’application sur mesure, réservée à des organisations par Apple Business. Elle sert à une entreprise pour ses équipes. Les fonctions changent selon le pays. En décembre 2026, la ligne « Algérie » que nous avons lue chez Apple ne citait pas l’obtention d’applications. Demandez confirmation avant de bâtir un projet dessus.`,
      ] },
      { heading: 'Pourquoi un fichier IPA ne circule pas comme un APK', body: [
        `Sur Android, on peut envoyer un fichier APK par message. Beaucoup demandent donc « le fichier » pour iPhone. Il existe et s’appelle IPA, mais il ne s’ouvre pas sur n’importe quel iPhone : il doit être signé pour une route autorisée.`,
      ], list: [
        `**L’installation « ad hoc »** marche sans l’App Store, sur des appareils déclarés un par un : au plus 100 iPhone par année d’adhésion. Utile pour l’atelier et ses tablettes. Impossible pour des clientes que vous ne connaissez pas encore.`,
        `**Dans l’Union européenne,** la loi a ouvert d’autres routes : des boutiques alternatives, et l’installation depuis un site web, pour des développeurs autorisés et des applications vérifiées par Apple. [Ces options concernent les utilisateurs situés dans l’UE](${L.aEU}).`,
        `**Et en Algérie ?** Nous n’avons trouvé, sur les pages d’Apple lues en décembre 2026, aucune ouverture de ce type pour l’Algérie. Comptez sur l’App Store.`,
      ], after: [
        `**Pour vos mariées de France,** la route européenne existe sur le papier. Pour un atelier, elle ajoute du travail et une explication à donner. L’App Store reste la porte que tout le monde connaît. Et si un prestataire vous promet « l’IPA par message pour tous vos clients », demandez-lui le nom de la route.`,
      ] },
      { heading: 'Dire ce que vous collectez, à Apple et aux mariées', body: [
        `La page de l’App Store affiche une fiche de confidentialité. Vous la remplissez vous-même, et vous en répondez. Elle comprend aussi ce que font les outils des autres, cachés dans votre application.`,
      ], preOrdered: [
        `**La liste.** Écrivez chaque donnée : nom, numéro, mesures, photos, date du mariage. En face, écrivez pourquoi. Pas de raison ? On ne la demande pas.`,
        `**La fiche publique.** Elle dit ce qui est collecté et si c’est lié à la personne.`,
        `**Le manifeste de confidentialité.** Un fichier dans l’application, qui déclare les données et la raison d’utiliser certaines fonctions du système. Les outils ajoutés doivent être en règle aussi.`,
        `**Le suivi publicitaire.** Si vous suivez les gens à travers les applications d’autres sociétés, iOS affiche une fenêtre, et certaines mariées s’inquiéteront. L’atelier n’en a aucun besoin : pas de suivi, pas de fenêtre.`,
        `**L’IA des autres.** Si une photo part vers un service d’IA extérieur, Apple demande de le dire et d’obtenir un accord avant. Votre cliente aussi.`,
      ], after: [
        `**Un traceur « gratuit » n’est pas gratuit.** Il ajoute une ligne à la fiche, un doute à la cliente et une question au contrôle.`,
      ] },
      { heading: 'Ce qu’Apple refuse souvent à une application comme celle-ci', body: [
        `Chaque application est regardée avant d’entrer dans l’App Store. Un refus n’est pas une punition : c’est une liste de choses à corriger. En voici quatre que l’on peut éviter dès le premier jour.`,
      ], list: [
        `**Le site web emballé.** Une application qui ne fait qu’afficher votre site, ou votre catalogue, est refusée. L’écran verrouillé, le widget et les photos protégées sont justement ce qu’un site ne fait pas.`,
        `**Pas de compte d’essai.** La personne qui contrôle doit tout voir. Donnez-lui une mariée inventée, une robe à l’étape 2 et des photos libres de droits.`,
        `**Pas de suppression de compte.** Voir plus haut.`,
        `**Des textes d’autorisation vagues.** Chaque demande dit à quoi elle sert, dans la langue de l’écran.`,
      ], after: [
        `Le parcours entier, avec les comptes, les fiches et les réponses à un refus, est dans [comment publier une application](${L.publier}). Nous ne le répétons pas ici.`,
      ] },
      { heading: 'iPhone seulement, ou iPhone et Android ?', body: [
        `En Algérie, beaucoup de gens ont un téléphone Android. Une application pour le grand public d’ici, faite pour l’iPhone seul, laisse du monde dehors. L’atelier, lui, a des clientes à l’étranger, presque toutes avec un iPhone. Il peut commencer par là.`,
      ], list: [
        `**iPhone d’abord,** si vos clients sont à l’étranger, si vous les connaissez déjà, ou si l’écran verrouillé fait la valeur.`,
        `**Android d’abord,** pour des équipes de terrain ou le grand public en Algérie. Les vraies questions y sont différentes : elles sont dans [créer une application Android](${L.android}).`,
        `**Les deux dès le début,** si une cliente sur trois serait oubliée. Partagez alors le serveur, et peut-être les écrans.`,
      ], after: [
        `**Comptez avant de choisir.** Prenez vos trente dernières clientes et demandez quel téléphone elles ont. Cette petite liste vaut mieux que toutes les moyennes. Et dans tous les cas, la page web du lien sert les autres dès le premier jour.`,
      ] },
      { heading: 'Une première version, avec une preuve à chaque pas', body: [
        `Une étape est finie quand une cliente peut le montrer sur son propre iPhone.`,
      ], preOrdered: [
        `**La page web de la robe, derrière un lien.** Preuve : une mariée de Lyon connaît l’étape sans écrire à l’atelier.`,
        `**L’atelier change l’étape en deux gestes.** Preuve : la couturière le fait, entre deux essayages, sans aide.`,
        `**L’application, et le lien qui l’ouvre.** Preuve : trois téléphones touchent le lien, trois bonnes robes s’ouvrent.`,
        `**Une seule notification : l’essayage demain.** Preuve : elle arrive, téléphone verrouillé, sans rien dire de privé.`,
        `**Les photos, derrière Face ID.** Preuve : la sœur prend le téléphone, et ne voit rien.`,
        `**Le widget.** Preuve : à la question « dans combien de jours ? », la mariée répond sans ouvrir l’application.`,
        `**L’App Store, en Algérie et en France.** Preuve : une inconnue l’installe depuis Marseille.`,
      ], after: [
        `**Ce qui attend.** L’activité en direct, le paiement, l’iPad de l’atelier. **Peut-être jamais :** le catalogue. Il existe déjà sur votre site, et c’est lui qui a mis tout le monde dehors la première fois.`,
      ] },
      { heading: 'Quand vous n’avez pas besoin d’une application iPhone', body: [
        `Une page web privée par cliente rend déjà un grand service. Elle s’ouvre sur tous les téléphones, sans installation et sans contrôle d’Apple.`,
      ], list: [
        `**Vous avez quelques dizaines de clientes par an.** Une page par robe et un message à chaque étape suffisent.`,
        `**La cliente ne vient qu’une fois.** On n’installe pas une application pour un seul achat.`,
        `**Vous voulez montrer un catalogue.** C’est le travail d’un site.`,
        `**Vous voulez seulement une icône.** Une application web installable peut suffire : voyez [PWA ou application native](${L.pwa}).`,
        `**Vous voulez seulement prévenir.** Choisissez d’abord le canal : [notifications, SMS ou WhatsApp](${L.notif}).`,
      ], after: [
        `**Le test en une phrase :** « Sans ouvrir l’application, ma cliente saura… » Si vous terminez la phrase, vous avez une application iPhone. Sinon, vous avez une page web, et c’est très bien.`,
      ] },
      { heading: 'La page à écrire avant de demander un devis', body: [
        `Elle remplace une réunion, et elle permet de comparer les réponses.`,
      ], preOrdered: [
        `**Qui tient l’iPhone,** et dans quel pays est son compte Apple.`,
        `**Ses cinq questions,** dans l’ordre de l’année, avec ses mots.`,
        `**L’endroit de chaque réponse :** message, écran verrouillé, widget, application.`,
        `**Les messages que vous n’enverrez jamais.**`,
        `**Ce qui est privé,** qui peut le voir, et quand on l’efface.`,
        `**Ce que fait votre équipe,** et sur quel appareil elle change l’étape.`,
        `**La porte :** public, par lien, équipe, ou page web.`,
        `**Les langues,** et la taille de texte de la personne la plus âgée.`,
        `**Le jour où l’application doit marcher à coup sûr.** Pour l’atelier, c’est un samedi d’août.`,
      ] },
      { heading: 'Les meilleures entreprises pour développer une application iPhone en Algérie', body: [
        `Cette page ne classe personne. Elle vous donne des listes qui citent leurs sources, puis les mêmes questions pour tous.`,
      ], list: [
        `**Où chercher :** les [entreprises de développement d’application en Algérie](${L.topApp}), l’[annuaire des développeurs d’applications mobiles](${L.listApp}), les [plateformes pour trouver un freelance](${L.freelance}) et [toutes nos listes de la tech algérienne](${L.tech}).`,
        `**Société ou développeur iOS seul ?** Un bon développeur d’application iPhone seul convient à une application simple, sans serveur. Quand il faut aussi le serveur, l’outil de l’atelier et des essais à l’étranger, une équipe est plus sûre. Pour décider : [comment choisir une société d’application mobile](${L.societe}).`,
      ], after: [
        `Voici sept questions à poser à chaque société, la nôtre comprise.`,
      ], ordered: [
        `**« Que verra mon client sans ouvrir l’application ? »** Une bonne réponse parle de lui, pas de technologie.`,
        `**« Quand demandez-vous la permission des notifications, et que se passe-t-il après un non ? »**`,
        `**« Que montre le lien à quelqu’un qui n’a pas l’application ? »**`,
        `**« Quelle version d’iOS au minimum, et qui reste dehors ? »**`,
        `**« À quel nom sont le compte Apple, les certificats et le code ? »** Au vôtre, et c’est écrit.`,
        `**« Quelles données sortent de l’iPhone, et vers qui ? »** Demandez la liste, outils extérieurs compris.`,
        `**« Montrez-moi une application avec tout refusé et le texte au maximum. »** Cinq minutes suffisent, et elles disent beaucoup.`,
      ] },
      { heading: 'Symloop : l’application, le serveur et l’outil de l’atelier', body: [
        `Symloop est une société de logiciel à Alger et à Sétif. Plus de 100 projets livrés. Elle construit des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA.`,
        `Une application iPhone réussie se voit sur l’écran verrouillé d’une cliente, pas dans une présentation. Voici ce que vous recevez avec nous.`,
      ], list: [
        `**Un périmètre écrit avant de commencer :** les questions de vos clients, l’endroit de chaque réponse, les versions d’iOS, la porte de distribution.`,
        `**Une démonstration toutes les deux semaines,** avec quelque chose que vous pouvez toucher.`,
        `**Le code et les comptes à votre nom :** compte Apple, certificats, serveur.`,
        `**Une note de 5,0 sur Clutch,** que vous pouvez lire par vous-même.`,
        `**Une IA privée si vous en avez besoin,** sur vos serveurs ou en Europe. Les photos de vos clientes n’ont pas à voyager.`,
      ], after: [
        `Voyez notre travail sur les [applications mobiles](${L.mobile}), le [développement de logiciels](${L.soft}) et les [systèmes d’IA](${L.ai}). Ou [envoyez-nous votre page](${L.contact}), même à moitié remplie. Si une page web suffit, nous vous le dirons.`,
      ] },
      { heading: 'Questions fréquentes', faq: [
        { q: 'Comment créer une application iPhone quand on n’est pas développeur ?', a: `Commencez par les questions de votre client et l’endroit où il veut lire la réponse. Essayez avec une page web derrière un lien. Ensuite seulement, choisissez : un outil sans code pour tester, ou une équipe pour une application avec serveur, notifications et photos privées.` },
        { q: 'Peut-on créer une application iPhone gratuitement ?', a: `Pour apprendre, oui. Avec un compte Apple gratuit et Xcode sur un Mac, vous l’installez sur votre propre iPhone, et l’autorisation expire après 7 jours. Pour la donner à d’autres par TestFlight ou l’App Store, il faut l’adhésion annuelle au programme développeur d’Apple.` },
        { q: 'Peut-on créer une application iOS sans Mac ?', a: `On peut écrire une partie du code sur un autre ordinateur. Pour assembler, signer et envoyer l’application, il faut Xcode, donc un Mac : le vôtre, un Mac loué à distance, ou un service qui assemble en ligne.` },
        { q: 'Peut-on publier sur l’App Store depuis l’Algérie ?', a: `L’Algérie figure dans la liste des pays où l’App Store distribue des applications. Pour l’inscription, Apple demande à une entreprise une existence légale, un numéro D-U-N-S et un site, et précise que le programme peut ne pas être proposé partout. Vérifiez votre cas avant de fixer une date.` },
        { q: 'Mes clients vivent en France : que faut-il cocher ?', a: `La France, en plus de l’Algérie. L’App Store d’une personne dépend du pays de son compte Apple, pas de l’endroit où elle se trouve. Pour l’Union européenne, Apple demande aussi un statut de commerçant déclaré et vérifié, sinon l’application en est retirée. Pensez enfin au français dans la fiche et dans l’application.` },
        { q: 'L’application voit-elle le visage de l’utilisateur avec Face ID ?', a: `Non. Elle apprend seulement si la vérification a réussi. Prévoyez aussi un code, pour les jours où Face ID ne marche pas.` },
        { q: 'Peut-on garder une application dans TestFlight pour toujours ?', a: `Non. Chaque version se ferme au plus tard après 90 jours, et TestFlight sert à préparer une vraie sortie. Pour des clientes connues, regardez l’application non répertoriée, qui s’installe par un lien direct.` },
        { q: 'Peut-on envoyer un fichier IPA comme un APK ?', a: `Pas à n’importe qui. Hors de l’App Store, un fichier peut être installé sur des iPhone déclarés à l’avance, 100 au plus par année d’adhésion. L’Union européenne a d’autres règles, pour les utilisateurs qui s’y trouvent. Nous n’avons rien trouvé de tel pour l’Algérie.` },
        { q: 'Apple prend-il une part sur la vente d’une robe ?', a: `Une robe est un produit physique : elle ne passe pas par l’achat intégré d’Apple. Il vous faut donc un autre moyen de paiement. Vérifiez lequel est ouvert à votre société et dans votre pays.` },
        { q: 'Faut-il choisir Swift ou Flutter ?', a: `Swift si l’iPhone est au centre et que les widgets ou les activités en direct comptent beaucoup. Flutter ou React Native si vous voulez iPhone et Android avec des écrans partagés, en acceptant une petite partie écrite à part pour l’iPhone.` },
        { q: 'Que se passe-t-il si je ne renouvelle pas le compte Apple ?', a: `L’application n’est plus proposée au téléchargement et vous ne pouvez plus la mettre à jour. Celles qui l’ont déjà peuvent continuer à s’en servir. Gardez donc le compte, la carte et la date de renouvellement dans l’entreprise.` },
        { q: 'Quelle est la meilleure entreprise pour développer une application iPhone en Algérie ?', a: `Celle qui vous montre ce que votre client verra sans ouvrir l’application, et qui met le compte Apple et le code à votre nom. Comparez trois sociétés avec les sept questions de cette page. Symloop, à Alger et à Sétif, répond aux mêmes questions.` },
      ] },
    ],
    pullQuotes: [
      { after: 2, text: 'Une seule publicité peut emporter le rappel qui comptait.' },
      { after: 15, text: 'TestFlight est une cabine d’essayage, pas une boutique.' },
    ],
    cta: { eyebrow: 'Votre application iPhone', title: 'Que saura votre client sans l’ouvrir ?', body: 'Répondez en une phrase, nous partirons de là. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: L.android, kind: 'Android', name: 'Créer une application Android : téléphones modestes, batterie, APK' },
      { href: L.publier, kind: 'Stores', name: 'Publier une application sur Google Play et l’App Store' },
      { href: L.notif, kind: 'Messages', name: 'Notifications, SMS ou WhatsApp : quel canal pour quel message' },
      { href: L.arabe, kind: 'Langues', name: 'Application en arabe et en français' },
      { href: L.ia, kind: 'IA', name: 'Créer une application avec l’IA : du prototype au service' },
      { href: L.societe, kind: 'Choisir', name: 'Choisir une société d’application mobile' },
    ] },
  },
  en: {
    kind: 'iPhone app · Lock screen, widget, live activity, Face ID, TestFlight, App Store · Algeria and diaspora · 2027',
    title: 'Create an iPhone app in Algeria (2027): lock screen, widget, Face ID, TestFlight and the App Store',
    dek: 'To create an iPhone app is not, first of all, to draw screens. On an iPhone, a large part of the app lives outside it: on the lock screen, in a widget, in a link received by message. This page goes around the phone, from the outside to the inside, with a wedding-dress workshop whose clients live in France. It also says when a simple web page is enough.',
    publishedAt: 'December 2026', readTime: '22 min read', author: 'Symloop', about: ['Create an iPhone app', 'iOS app development', 'Notifications and lock screen', 'Widgets and live activities', 'Face ID and private photos', 'TestFlight', 'Publishing on the App Store', 'Swift, cross-platform, no-code and AI', 'Choosing an iPhone app developer'],
    intro: [
      `**To create an iPhone app is to decide what the phone will tell your client when they open nothing.** Many projects start with the home page. The best ones start with the lock screen, because that is what people look at all day.`,
      `Perhaps you run a company in Algeria, and your clients, often abroad, have iPhones. Or you are launching an idea, here or from the diaspora. Or you already have a prototype, made with a tutorial, a no-code tool or an AI. It works on your iPhone, and on no other. This page is written for all three of you.`,
      `**What this page does not do.** It gives no price, no schedule and no legal advice. The workshop, its brides and their dates are constructed examples. Apple’s rules come from its own pages, read in December 2026. They change: read them again before you decide.`,
    ],
    sections: [
      { heading: 'The catalogue the brides opened only once', body: [
        `Here is a scene constructed for the example. A workshop in Algeria sews karakous, caftans and white dresses. Many of its clients live in Lyon, Marseille or Paris. They get married back home, in summer. Nearly all of them hold an iPhone.`,
        `So the workshop ordered “the iPhone app”. It received a copy of its catalogue: beautiful photos, categories, a form. The brides installed it, opened it once, then went back to messages. “Where is my dress up to?” “When is the fitting?” “You haven’t shown my photos to anyone, have you?”`,
        `The app had no defect. **It answered a question the brides were no longer asking.** Their dress was already chosen. They did not want to look at dresses any more: they wanted to know where theirs was, without opening anything.`,
        `Everything else on this page starts from there.`,
      ] },
      { heading: 'Her question changes, and so does the right place', body: [
        `Take a single client and follow her from the order to the delivery. At each moment, write one question. Then ask yourself where on the iPhone she would like to read the answer.`,
        `**Choose a moment, and see where the app speaks.**`,
      ], visual: 'annee', after: [
        `In the constructed example, there are five moments and five places. In March, a link in a message. In May, a notification: “Jacket cut, step 2 of 5”. In June, a widget: “Fitting in 12 days”. In July, photos that Face ID keeps closed. In August, the delivery followed on the lock screen.`,
        `**Do this exercise before any mock-up.** It changes the order you place. You no longer ask for “an app with eight screens”, you ask for “five answers, at the right moment”. The wider choices are in [the seven decisions before creating a mobile app](${L.decisions}).`,
      ] },
      { heading: 'What deserves to light up the lock screen', body: [
        `A notification interrupts someone. It takes its place between a message from her mother and a call from work. Before sending one, ask the question: would the bride thank you for having disturbed her?`,
        `**Pull or cut each thread.** The rule in the figure is invented, but simple: one advertisement, she silences the app; two, she turns everything off.`,
      ], visual: 'fils', after: [
        `In the constructed example, three messages are about her dress: the step, the fitting, the balance. On their own, all three are seen. Add a promotion: 4 messages leave, 0 are seen in time. **The advertisement did not only miss its target. It took the fitting reminder down with it.**`,
      ], ordered: [
        `**Permission is asked only once.** The system shows its window at the first request, and never again. Do not waste it at opening. Ask when the bride confirms her fitting: “Would you like a reminder the day before?”`,
        `**You can start without noise.** iOS allows quiet delivery, on trial: notifications arrive in the notification centre, without a sound, and the person chooses to keep them or stop them.`,
        `**“Urgent” has a precise meaning.** Apple keeps the [“time-sensitive” level](${L.aNotif}) for what is happening now or within the hour. “The driver is downstairs” qualifies. “Fitting tomorrow” does not, and an advertisement never does.`,
        `**The lock screen is public.** A colleague can read it. No amount, no measurements, no photo. “A new photo is waiting for you” is enough.`,
        `**Advertising is asked for separately.** Apple requires clear consent for promotional messages, and a way to stop them inside the app.`,
      ] },
      { heading: 'The widget: one answer, not a small app', body: [
        `A widget is a small frame placed on the home screen or on the lock screen. It is not for navigating. It shows one thing, and people read it in a second. For the bride: “Fitting in 12 days”.`,
      ], list: [
        `**It does not live continuously.** The system refreshes it when it decides to. Apple speaks of roughly 40 to 70 refreshes a day for a widget that is looked at often. That is perfect for a sewing step, and bad for following a car.`,
        `**A countdown costs nothing.** The system can move a date forward by itself. “In 12 days” stays right without a refresh.`,
        `**It can hide what is private.** When the phone is locked, sensitive information can be masked.`,
        `**It must survive emptiness.** What does it show before the first order? After the wedding? Without a network? Those three frames have to be drawn too.`,
        `**Nobody is obliged to install it.** Show once, inside the app, what it is for. Then do not insist.`,
      ], after: [
        `**The widget test:** say in three words what it shows. “Days until fitting” passes. “Our latest news” does not: nobody keeps a poster on their home screen.`,
      ] },
      { heading: 'Delivery day: following it live', body: [
        `An event with a beginning and an end deserves better than a string of notifications. On 21 August, in the example, the dress leaves the workshop in the morning and reaches the family at 16:00. On the iPhone, this is called a live activity: a single card on the lock screen, which updates itself.`,
      ], list: [
        `**It is made for a day, not for a year.** It can stay active [for up to 8 hours](${L.aLive}), then remain visible for up to 4 more hours on the lock screen. Six months of sewing do not fit in it: that is the widget’s job.`,
        `**It fetches nothing on its own.** Your app or your server sends it the new time. If the driver does not report being late, the card shows a wrong time very elegantly.`,
        `**It needs iOS 16.1 or later.** On an older iPhone, a simple notification takes over.`,
        `**The bride can remove it at any time.** It is her screen. And Apple advises against putting advertising or sensitive information in it.`,
      ], after: [
        `**When should you avoid it?** When nothing happens between departure and arrival. Two notifications, “The dress has left” and “The driver is downstairs”, then do the same job.`,
      ] },
      { heading: 'A link received, and the right dress opens', body: [
        `Your clients live in their messages. Do not try to pull them out: use it. The workshop sends an ordinary link, which begins with your domain name. iOS knows it belongs to you, because a small file placed on your website connects the site and the app.`,
      ], list: [
        `**If the app is installed,** the link opens it directly on this client’s dress. Not on the home page.`,
        `**If it is not,** the same link opens a web page in the browser. That page must be useful: the step of the dress, the date, a button to call. “Download our app” on its own is a closed door.`,
        `**Between the two, there is the App Clip.** It is a small piece of the app that opens without installation, for a single action, and that the system then removes. It cannot use Face ID, so private photos have no place in it. For this workshop, the web page is enough.`,
      ], after: [
        `**A link is not a key.** It is forwarded to a cousin in two seconds. It may show a step. It must neither show the photos nor allow an order to be cancelled without checking who is there.`,
        `That web page has another merit: it also serves the mother-in-law who has an Android phone.`,
      ] },
      { heading: 'Photos: receiving three images, not a whole life', body: [
        `The workshop needs a few photos: a style she likes, a detail of lace, the result of the fitting. In her phone the bride has her family, her papers, her life. The app has no reason to go in there.`,
        `**Tick what the app asks for, and see what it receives.**`,
      ], visual: 'tambours', after: [
        `In the constructed example, the phone holds 12 photos and 3 of them interest the workshop. Asking for the whole library opens 12. The system picker gives 3. With one photo taken on the spot, the workshop receives 3 + 1 = 4 images, and nothing else.`,
      ], ordered: [
        `**The picker asks for no permission.** It is iOS that shows the photos. The app receives only those the bride touches.`,
        `**Limited access also exists.** Since iOS 14, a person can open only certain photos to an app that asks for more. Your screen must accept that choice without complaining.`,
        `**The camera asks for consent,** with a sentence that you write. “To photograph the fitting and send it to the workshop” is a good sentence. “Required for operation” is not.`,
        `**The workshop’s side matters just as much.** Who sees the photos? Are they deleted after the wedding, and by whom? Write it down, then build it. The detail is in [securing an app and clients’ data](${L.securite}).`,
      ] },
      { heading: 'Face ID: the app receives a yes, never a face', body: [
        `A bride hands her phone to her sister for a photo. She does not want the dress to be seen before the day. So Face ID, or Touch ID on the devices that have it, protects the photo area.`,
        `The question always comes back: “Will the workshop have my face?” No. [Apple explains it](${L.aFace}): the app only learns whether the check succeeded. The face stays in the device. Write that sentence in the app, in these simple words, just before the first request.`,
      ], ordered: [
        `**Ask for it in the right place.** When opening the photos, not when opening the app. The step and the date do not need a lock.`,
        `**Always plan another way in.** Glasses, a veil, a refusal, a device without a sensor: the phone’s passcode or a chosen code must open it too.`,
        `**Do not confuse the door and the server.** Face ID protects that one phone. On the server, it is your access control that keeps one client from seeing another’s dress.`,
        `**Close it again quickly.** When the app goes to the background, the photos are hidden once more.`,
      ] },
      { heading: 'Signing in: ask for the minimum, let people leave', body: [
        `The bride has already given her name and number to the workshop. Asking her again for an account, a password and a date of birth means losing her on the first page.`,
      ], list: [
        `**What can be read without an account must stay readable without one.** This is also an Apple rule: no compulsory sign-in if the app does not really need it.`,
        `**A code sent to the client** is often enough: the workshop already knows her.`,
        `**If you offer Google or Facebook to sign in,** Apple asks you to add an equivalent option, limited to name and e-mail, which lets people hide their address. “Sign in with Apple” fills that role. If you use only your own account system, this rule does not apply.`,
        `**Whoever creates an account must be able to delete it,** from inside the app. Deactivating it is not enough. Plan the screen from the first version: its absence is a cause of refusal.`,
      ] },
      { heading: 'Paying the balance: a dress is not an in-app purchase', body: [
        `Many founders fear that Apple will “take its share” of every sale. It all depends on what is sold. Digital content, such as a game level or a subscription read inside the app, generally goes through Apple’s in-app purchase.`,
        `A dress is an object. A fitting is a service given in real life. For those, [Apple’s rules](${L.aRules}) ask on the contrary for a payment method other than in-app purchase.`,
        `**Which method, then?** This is where you must check, country by country and company by company. Apple Pay does not exist everywhere. On the list published by Apple and read in December 2026, we did not find Algeria. A bride may have a French card, but it is the workshop’s account that decides. Put the question to your bank and your provider before drawing the button.`,
        `**The first version can do without it.** The app recalls the balance and the date, and payment happens as usual. If your idea rests on paid content, read [how an app earns money](${L.monetiser}).`,
      ] },
      { heading: 'At last, the screens: the mother’s included', body: [
        `Here are the app’s screens, and it is no accident that they arrive so late. Few are left: the dress, the photos, the appointments, the workshop. They must adapt to the person, not the other way round.`,
      ], list: [
        `**Large text.** iOS lets everyone choose the size of letters. The bride’s mother chose large. Try your screens at the largest size: is the “Confirm” button still there?`,
        `**Dark mode.** It is set in the phone, not in your app. Your burgundy must stay readable on a black background.`,
        `**VoiceOver.** The phone reads the screen aloud. A photo without a description is read as “image”. Write “Embroidered jacket, seen from behind”.`,
        `**Arabic, from right to left.** With Apple’s components, the screen turns round almost by itself. Drawings made by hand do not. And a number is never reversed. The rest is in [an app in Arabic and in French](${L.arabe}).`,
        `**The small iPhone and the iPad.** An iPhone app should also work on iPad as far as possible. The workshop may well have a tablet on the cutting table. Ask to see it on the smallest screen and on the largest.`,
      ] },
      { heading: 'Which iOS versions to accept', body: [
        `Every app declares the oldest version of iOS it accepts. Below that, it does not install. The lower you go, the more you test, and the more fallbacks you write.`,
        `**Apple also sets a floor.** Since 28 April 2026, what you send must be made with the iOS 26 tools. Since 9 September 2026, the app must target [at least iOS 13](${L.aReq}). From April 2027, Apple announces the iOS 27 tools and a minimum of iOS 15. A project that starts now should begin from that second line.`,
        `**How do you choose?** Look at the versions that already visit your website. Ask ten clients to read you the iOS version in their settings. Then compare with your functions: the live activity needs iOS 16.1. A bride on iOS 15 can very well keep all the rest.`,
        `**And every year, a new iOS arrives.** An app is not a piece of furniture. Plan a check every autumn, and read [updating an app without breaking it](${L.maj}).`,
      ] },
      { heading: 'What it takes to build it', body: [
        `The iPhone is not enough. Here is what the building requires, and above all in whose name each thing must be.`,
      ], list: [
        `**A Mac with Xcode,** Apple’s tool. It is what assembles and signs the app. Without a Mac, you can rent one remotely or use a service that assembles online. A Windows computer alone does not go all the way.`,
        `**A membership of Apple’s developer programme.** It is an annual subscription. Take it in the company’s name: that name is shown as the seller on the App Store. In the name of a single person, it is that person’s own name that is shown.`,
        `**The company’s papers.** A legal existence, a D-U-N-S number, an e-mail address and a website in the company’s name. Apple states that enrolment may not be offered everywhere. Check your case before promising a date.`,
        `**The certificates.** They prove that the app comes from you. They stay in your account, not on a provider’s laptop.`,
        `**A server.** The step of the dress, the photos and the notifications go through it. The iPhone is only the shop window.`,
      ], after: [
        `**If the subscription stops,** the app is no longer offered for download and you can no longer update it. It keeps working for those who have it. Write the renewal date somewhere other than in one person’s head. The complete path of the accounts is in [publishing an app on Google Play and the App Store](${L.publier}).`,
      ] },
      { heading: 'Swift, cross-platform, no-code or AI', body: [
        `None of these choices is bad in itself. Look at how much of your project lives outside the screens.`,
      ], list: [
        `**Swift and SwiftUI,** Apple’s language and tools. The right choice when the iPhone is at the centre, or when widgets and live activities make the value.`,
        `**Flutter or React Native.** One base for iPhone and Android. The screens are shared. The widget and the live activity generally need a part written separately, for the iPhone. Our comparison: [Flutter or React Native](${L.flutter}).`,
        `**No-code.** Good for trying an idea. Ask two things first: can the tool make a widget, and does the Apple account stay yours? Apple refuses apps that come out of a generator unless the owner of the content submits them. The limit is described in [an app without coding](${L.nocode}).`,
        `**AI.** It writes a first screen quickly, and often a good one. It does not know that the workshop closes on Fridays, nor that the photo of 3 July must not go to the wrong number. The rest is in [creating an app with AI](${L.ia}).`,
      ], after: [
        `**Do you already have a prototype?** Keep it, it shows what you want. Have three things reviewed: where the data goes, who can see it, and whether a secret key is written in the code.`,
      ] },
      { heading: 'Create an iPhone app for free: how far?', body: [
        `Yes, you can start for free, and it is a good way to learn. With an ordinary Apple account and Xcode on a Mac, you install your app on your own iPhone.`,
      ], list: [
        `**Seven days.** [The authorisation expires 7 days after it is created](${L.aFree}). After that, you have to assemble and install again.`,
        `**Three devices,** and three apps per device.`,
        `**No TestFlight, no App Store.** Distribution requires membership. Certain functions, such as Apple Pay or iCloud, require it too.`,
      ], after: [
        `**That is why your prototype works only for you,** and why it stopped opening the following week. It is not broken. It was never distributed.`,
        `Free is fine for learning and for showing the idea on your phone. For entrusting a wedding dress to the app, it is not.`,
      ] },
      { heading: 'TestFlight: three brides try, the wedding does not wait', body: [
        `A simulator is an iPhone drawn on the Mac’s screen. It helps you go fast. It does not tell everything: not the real speed, not the camera, not the sun on the screen. You need real iPhones, in real hands.`,
        `TestFlight is Apple’s tool for that. [Up to 100 people](${L.aFlight}) from your team, and up to 10,000 from outside, invited by e-mail or by a link. For people from outside, Apple looks at the first version beforehand. But each version has an end date.`,
        `**Move through time.** The same version is given on 24 April. The wedding is on day 120.`,
      ], visual: 'ruban', after: [
        `In the constructed example, the version installed with a free account closes after day 7. The TestFlight one lives until day 90, 23 July. The wedding is on 22 August: 120 − 90 = 30 days without an app, at the worst moment. You can send a new version, of course. **But TestFlight is a fitting room, not a shop.**`,
      ], ordered: [
        `**Choose three brides, not three friends.** One in Lyon, one in Marseille, one in Paris. Preferably with three iPhones of different ages.`,
        `**Explain nothing to them.** Send the link and watch. Does it open the right dress?`,
        `**Give them three questions.** “Where is your dress?” “When is the fitting?” “Who can see your photos?” If they answer without calling you, you have won.`,
        `**Refuse everything, once.** One of the three says no to notifications, no to the camera, no to Face ID. The app must stay useful.`,
      ] },
      { heading: 'Five doors for giving out the app', body: [
        `“Put it on the App Store” is not the only answer. The right door depends on who must come in.`,
        `**Choose a door.**`,
      ], visual: 'portes', after: [
        `**Three traps.** The first: the country. It is the country of the client’s Apple account that decides her App Store. A bride in Lyon generally has a French account. If you tick only Algeria, she will find nothing. Tick France too. For the countries of the European Union, Apple also asks you to [declare whether you are a trader](${L.aTrader}): without that verified status, the app is removed from the App Store in those countries, and a trader’s contact details are shown on its listing. Prepare a business address, phone and email, not your own.`,
        `The second: the unlisted app. It installs from a direct link and does not appear in search. You have to request it from Apple, with a finished version. But anyone who has the link can open it, so the protection is made inside.`,
        `The third: the custom app, reserved for organisations through Apple Business. It serves a company for its teams. The functions change by country. In December 2026, the “Algeria” row we read on Apple’s site did not mention getting apps. Ask for confirmation before building a project on it.`,
      ] },
      { heading: 'Why an IPA file does not travel like an APK', body: [
        `On Android, you can send an APK file by message. So many people ask for “the file” for iPhone. It exists and is called an IPA, but it does not open on just any iPhone: it must be signed for an authorised route.`,
      ], list: [
        `**“Ad hoc” installation** works without the App Store, on devices declared one by one: at most 100 iPhones per membership year. Useful for the workshop and its tablets. Impossible for clients you do not know yet.`,
        `**In the European Union,** the law opened other routes: alternative marketplaces, and installation from a website, for authorised developers and apps checked by Apple. [These options concern users located in the EU](${L.aEU}).`,
        `**And in Algeria?** On Apple’s pages read in December 2026, we found no opening of this kind for Algeria. Count on the App Store.`,
      ], after: [
        `**For your brides in France,** the European route exists on paper. For a workshop, it adds work and an explanation to give. The App Store remains the door everyone knows. And if a provider promises you “the IPA by message for all your clients”, ask them for the name of the route.`,
      ] },
      { heading: 'Saying what you collect, to Apple and to the brides', body: [
        `The App Store page shows a privacy label. You fill it in yourself, and you answer for it. It also covers what other people’s tools do, hidden inside your app.`,
      ], preOrdered: [
        `**The list.** Write down each piece of data: name, number, measurements, photos, wedding date. Opposite, write why. No reason? Then do not ask for it.`,
        `**The public label.** It says what is collected and whether it is linked to the person.`,
        `**The privacy manifest.** A file inside the app that declares the data and the reason for using certain system functions. The tools you add must be in order too.`,
        `**Advertising tracking.** If you follow people across other companies’ apps, iOS shows a window, and some brides will worry. The workshop has no need of it: no tracking, no window.`,
        `**Other people’s AI.** If a photo goes to an outside AI service, Apple asks you to say so and to obtain consent first. So does your client.`,
      ], after: [
        `**A “free” tracker is not free.** It adds a line to the label, a doubt for the client and a question at review.`,
      ] },
      { heading: 'What Apple often refuses in an app like this one', body: [
        `Every app is looked at before entering the App Store. A refusal is not a punishment: it is a list of things to correct. Here are four that can be avoided from the first day.`,
      ], list: [
        `**The wrapped website.** An app that only displays your website, or your catalogue, is refused. The lock screen, the widget and the protected photos are precisely what a website does not do.`,
        `**No trial account.** The person reviewing must see everything. Give them an invented bride, a dress at step 2 and photos free of rights.`,
        `**No account deletion.** See above.`,
        `**Vague permission texts.** Each request says what it is for, in the language of the screen.`,
      ], after: [
        `The whole path, with the accounts, the listings and the answers to a refusal, is in [how to publish an app](${L.publier}). We do not repeat it here.`,
      ] },
      { heading: 'iPhone only, or iPhone and Android?', body: [
        `In Algeria, many people have an Android phone. An app for the general public here, made for iPhone alone, leaves people outside. The workshop has clients abroad, nearly all with an iPhone. It can start there.`,
      ], list: [
        `**iPhone first,** if your clients are abroad, if you already know them, or if the lock screen makes the value.`,
        `**Android first,** for field teams or the general public in Algeria. The real questions are different there: they are in [create an Android app](${L.android}).`,
        `**Both from the start,** if one client in three would be forgotten. Then share the server, and perhaps the screens.`,
      ], after: [
        `**Count before you choose.** Take your last thirty clients and ask which phone they have. That small list is worth more than any average. And in every case, the web page behind the link serves the others from the first day.`,
      ] },
      { heading: 'A first version, with a proof at each step', body: [
        `A step is finished when a client can show it on her own iPhone.`,
      ], preOrdered: [
        `**The web page of the dress, behind a link.** Proof: a bride in Lyon knows the step without writing to the workshop.`,
        `**The workshop changes the step in two taps.** Proof: the seamstress does it, between two fittings, without help.`,
        `**The app, and the link that opens it.** Proof: three phones touch the link, three right dresses open.`,
        `**A single notification: fitting tomorrow.** Proof: it arrives, phone locked, without saying anything private.`,
        `**The photos, behind Face ID.** Proof: the sister takes the phone, and sees nothing.`,
        `**The widget.** Proof: to the question “in how many days?”, the bride answers without opening the app.`,
        `**The App Store, in Algeria and in France.** Proof: a stranger installs it from Marseille.`,
      ], after: [
        `**What waits.** The live activity, payment, the workshop’s iPad. **Perhaps never:** the catalogue. It already exists on your website, and it is what sent everyone away the first time.`,
      ] },
      { heading: 'When you do not need an iPhone app', body: [
        `One private web page per client already does a great service. It opens on every phone, with nothing to install and no Apple review.`,
      ], list: [
        `**You have a few dozen clients a year.** One page per dress and a message at each step are enough.`,
        `**The client comes only once.** People do not install an app for a single purchase.`,
        `**You want to show a catalogue.** That is the job of a website.`,
        `**You only want an icon.** An installable web app may be enough: see [PWA or native app](${L.pwa}).`,
        `**You only want to notify.** Choose the channel first: [notifications, SMS or WhatsApp](${L.notif}).`,
      ], after: [
        `**The one-sentence test:** “Without opening the app, my client will know…” If you can finish the sentence, you have an iPhone app. If not, you have a web page, and that is very good.`,
      ] },
      { heading: 'The page to write before asking for a quote', body: [
        `It replaces a meeting, and it lets you compare the answers.`,
      ], preOrdered: [
        `**Who holds the iPhone,** and in which country their Apple account is.`,
        `**Their five questions,** in the order of the year, in their own words.`,
        `**The place of each answer:** message, lock screen, widget, app.`,
        `**The messages you will never send.**`,
        `**What is private,** who may see it, and when it is deleted.`,
        `**What your team does,** and on which device it changes the step.`,
        `**The door:** public, by link, team, or web page.`,
        `**The languages,** and the text size of the oldest person.`,
        `**The day the app must work without fail.** For the workshop, it is a Saturday in August.`,
      ] },
      { heading: 'The best companies to develop an iPhone app in Algeria', body: [
        `This page ranks nobody. It gives you lists that quote their sources, then the same questions for all.`,
      ], list: [
        `**Where to look:** the [app development companies in Algeria](${L.topApp}), the [directory of mobile app developers](${L.listApp}), the [platforms for finding a freelancer](${L.freelance}) and [all our lists of Algerian tech](${L.tech}).`,
        `**A company or a single iOS developer?** One good iPhone app developer suits a simple app, without a server. When you also need the server, the workshop’s tool and trials abroad, a team is safer. To decide: [how to choose a mobile app company](${L.societe}).`,
      ], after: [
        `Here are seven questions to ask every company, ours included.`,
      ], ordered: [
        `**“What will my client see without opening the app?”** A good answer speaks about them, not about technology.`,
        `**“When do you ask for notification permission, and what happens after a no?”**`,
        `**“What does the link show to someone who does not have the app?”**`,
        `**“Which minimum version of iOS, and who stays outside?”**`,
        `**“In whose name are the Apple account, the certificates and the code?”** In yours, and it is written down.`,
        `**“What data leaves the iPhone, and to whom?”** Ask for the list, outside tools included.`,
        `**“Show me an app with everything refused and the text at its largest.”** Five minutes are enough, and they say a lot.`,
      ] },
      { heading: 'Symloop: the app, the server and the workshop’s tool', body: [
        `Symloop is a software company in Algiers and Sétif. More than 100 projects delivered. It builds custom software, iOS and Android apps, web platforms, SaaS and AI systems.`,
        `A successful iPhone app is seen on a client’s lock screen, not in a presentation. Here is what you receive with us.`,
      ], list: [
        `**A written scope before starting:** your clients’ questions, the place of each answer, the iOS versions, the distribution door.`,
        `**A demo every two weeks,** with something you can touch.`,
        `**The code and the accounts in your name:** Apple account, certificates, server.`,
        `**A 5.0 rating on Clutch,** which you can read for yourself.`,
        `**Private AI if you need it,** on your servers or in Europe. Your clients’ photos do not have to travel.`,
      ], after: [
        `See our work on [mobile apps](${L.mobile}), [software development](${L.soft}) and [AI systems](${L.ai}). Or [send us your page](${L.contact}), even half filled in. If a web page is enough, we will tell you so.`,
      ] },
      { heading: 'Frequently asked questions', faq: [
        { q: 'How do you create an iPhone app when you are not a developer?', a: `Start with your client’s questions and the place where they want to read the answer. Try with a web page behind a link. Only then choose: a no-code tool to test, or a team for an app with a server, notifications and private photos.` },
        { q: 'Can you create an iPhone app for free?', a: `To learn, yes. With a free Apple account and Xcode on a Mac, you install it on your own iPhone, and the authorisation expires after 7 days. To give it to others through TestFlight or the App Store, you need the annual membership of Apple’s developer programme.` },
        { q: 'Can you create an iOS app without a Mac?', a: `Part of the code can be written on another computer. To assemble, sign and send the app, you need Xcode, and therefore a Mac: your own, one rented remotely, or a service that assembles online.` },
        { q: 'Can you publish on the App Store from Algeria?', a: `Algeria is in the list of countries where the App Store distributes apps. For enrolment, Apple asks a company for a legal existence, a D-U-N-S number and a website, and states that the programme may not be offered everywhere. Check your case before setting a date.` },
        { q: 'My clients live in France: what should I tick?', a: `France, as well as Algeria. A person’s App Store depends on the country of their Apple account, not on where they are. For the European Union, Apple also asks for a declared and verified trader status, otherwise the app is removed there. Lastly, think of French in the listing and in the app.` },
        { q: 'Does the app see the user’s face with Face ID?', a: `No. It only learns whether the check succeeded. Plan a code as well, for the days when Face ID does not work.` },
        { q: 'Can you keep an app in TestFlight for ever?', a: `No. Each version closes after 90 days at the latest, and TestFlight is for preparing a real release. For known clients, look at the unlisted app, which installs from a direct link.` },
        { q: 'Can you send an IPA file like an APK?', a: `Not to just anyone. Outside the App Store, a file can be installed on iPhones declared in advance, 100 at most per membership year. The European Union has other rules, for users who are there. We found nothing of the kind for Algeria.` },
        { q: 'Does Apple take a share of the sale of a dress?', a: `A dress is a physical product: it does not go through Apple’s in-app purchase. So you need another payment method. Check which one is open to your company and in your country.` },
        { q: 'Should you choose Swift or Flutter?', a: `Swift if the iPhone is at the centre and widgets or live activities matter a lot. Flutter or React Native if you want iPhone and Android with shared screens, accepting a small part written separately for the iPhone.` },
        { q: 'What happens if I do not renew the Apple account?', a: `The app is no longer offered for download and you can no longer update it. Those who already have it can go on using it. So keep the account, the card and the renewal date inside the company.` },
        { q: 'What is the best company to develop an iPhone app in Algeria?', a: `The one that shows you what your client will see without opening the app, and that puts the Apple account and the code in your name. Compare three companies with the seven questions on this page. Symloop, in Algiers and Sétif, answers the same questions.` },
      ] },
    ],
    pullQuotes: [
      { after: 2, text: 'A single advertisement can carry off the reminder that mattered.' },
      { after: 15, text: 'TestFlight is a fitting room, not a shop.' },
    ],
    cta: { eyebrow: 'Your iPhone app', title: 'What will your client know without opening it?', body: 'Answer in one sentence, and we will start from there. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. Written scope before starting, a demo every two weeks, code and accounts in your name.' },
    related: { label: 'Read next', items: [
      { href: L.android, kind: 'Android', name: 'Create an Android app: modest phones, battery, APK' },
      { href: L.publier, kind: 'Stores', name: 'Publishing an app on Google Play and the App Store' },
      { href: L.notif, kind: 'Messages', name: 'Notifications, SMS or WhatsApp: which channel for which message' },
      { href: L.arabe, kind: 'Languages', name: 'An app in Arabic and in French' },
      { href: L.ia, kind: 'AI', name: 'Creating an app with AI: from prototype to service' },
      { href: L.societe, kind: 'Choosing', name: 'Choosing a mobile app company' },
    ] },
  },
  ar: {
    kind: 'تطبيق آيفون · شاشة القفل والأدوات والنشاط المباشر وFace ID وTestFlight وApp Store · الجزائر والجالية · 2027',
    title: 'إنشاء تطبيق ايفون في الجزائر (2027): شاشة القفل والأدوات وFace ID وTestFlight وApp Store',
    dek: 'إنشاء تطبيق آيفون لا يبدأ برسم الشاشات. فعلى هاتف آيفون يعيش جزء كبير من التطبيق خارجه: على شاشة القفل، وفي أداة صغيرة، وفي رابط يصل برسالة. تدور هذه الصفحة حول الهاتف من الخارج إلى الداخل، مع ورشة فساتين أعراس تعيش زبوناتها في فرنسا. وتقول أيضاً متى تكفي صفحة ويب بسيطة.',
    publishedAt: 'ديسمبر 2026', readTime: '22 دقيقة قراءة', author: 'Symloop', about: ['إنشاء تطبيق آيفون', 'تطوير تطبيقات iOS', 'الإشعارات وشاشة القفل', 'الأدوات والأنشطة المباشرة', 'خاصية Face ID والصور الخاصة', 'خدمة TestFlight', 'النشر على App Store', 'لغة Swift والتطوير المشترك ودون برمجة والذكاء الاصطناعي', 'اختيار مطوّر تطبيقات آيفون'],
    intro: [
      `**إنشاء تطبيق ايفون هو أن تقرّروا ما سيقوله الهاتف لزبونكم حين لا يفتح شيئاً.** تبدأ مشاريع كثيرة بالصفحة الرئيسية. أما أفضلها فيبدأ بشاشة القفل، لأنها هي التي ينظر إليها الناس طوال اليوم.`,
      `ربما تديرون شركة في الجزائر، وزبائنكم، وكثير منهم في الخارج، يحملون آيفون. أو تطلقون فكرة من هنا أو من المهجر. أو لديكم نموذج أولي أنجزتموه بدرس على الإنترنت أو بأداة دون برمجة أو بالذكاء الاصطناعي، وهو يعمل على هاتفكم وحده. هذه الصفحة كُتبت لكم أنتم الثلاثة.`,
      `**ما لا تفعله هذه الصفحة.** لا تعطي أسعاراً ولا آجالاً ولا نصائح قانونية. الورشة وعرائسها وتواريخهن أمثلة مركّبة. أما قواعد Apple فمأخوذة من صفحاتها هي، وقد قُرئت في ديسمبر 2026. وهي تتغيّر، فأعيدوا قراءتها قبل أن تقرّروا.`,
    ],
    sections: [
      { heading: 'الكتالوج الذي لم تفتحه العرائس إلا مرة واحدة', body: [
        `هذا مشهد مركّب للمثال. ورشة في الجزائر تخيط الكاراكو والقفطان والفستان الأبيض. تعيش كثيرات من زبوناتها في ليون أو مرسيليا أو باريس، ويتزوّجن في البلاد صيفاً. وكلهن تقريباً يحملن آيفون.`,
        `فطلبت الورشة «تطبيق الآيفون»، واستلمت نسخة من كتالوجها: صور جميلة وأقسام واستمارة. ثبّتته العرائس وفتحنه مرة واحدة، ثم عدن إلى الرسائل. «أين وصل فستاني؟» «متى القياس؟» «لم تُروا صوري لأحد، أليس كذلك؟»`,
        `لم يكن في التطبيق عيب. **كان يجيب عن سؤال لم تعد العرائس تطرحه.** فالفستان قد اختير وانتهى الأمر. لم يعدن يردن مشاهدة الفساتين، بل أن يعرفن أين وصل فستانهن دون فتح أي شيء.`,
        `وكل ما بقي في هذه الصفحة ينطلق من هنا.`,
      ] },
      { heading: 'سؤالها يتغيّر، والمكان المناسب يتغيّر معه', body: [
        `خذوا زبونة واحدة واتبعوها من الطلب إلى التسليم. في كل لحظة اكتبوا سؤالاً واحداً، ثم اسألوا أنفسكم: في أي مكان من الهاتف تودّ أن تقرأ الجواب؟`,
        `**اختاروا لحظة، وانظروا أين يتكلّم التطبيق.**`,
      ], visual: 'annee', after: [
        `في المثال المركّب خمس لحظات وخمسة أماكن. في مارس رابط في رسالة. وفي ماي إشعار: «قُصّت السترة، المرحلة 2 من 5». وفي جوان أداة على الشاشة: «القياس بعد 12 يوماً». وفي جويلية صور يبقيها Face ID مغلقة. وفي أوت تسليم يُتابَع على شاشة القفل.`,
        `**قوموا بهذا التمرين قبل أي تصميم.** فهو يغيّر الطلب نفسه. لن تطلبوا «تطبيقاً بثماني شاشات»، بل «خمسة أجوبة في الوقت المناسب». أما الاختيارات الأوسع فهي في [القرارات السبعة قبل إنشاء تطبيق جوّال](${L.decisions}).`,
      ] },
      { heading: 'ما الذي يستحق أن يضيء شاشة القفل', body: [
        `الإشعار يقاطع شخصاً. يأخذ مكانه بين رسالة من أمها ومكالمة من العمل. قبل أن ترسلوا واحداً اطرحوا السؤال: هل ستشكركم العروس على إزعاجها؟`,
        `**مدّوا كل خيط أو اقطعوه.** قاعدة الشكل من الخيال لكنها بسيطة: إعلان واحد فتجعل التطبيق صامتاً، وإعلانان فتوقف كل شيء.`,
      ], visual: 'fils', after: [
        `في المثال المركّب ثلاث رسائل تتحدّث عن فستانها: المرحلة والقياس والباقي من المبلغ. وحدها، تُرى الثلاث كلها. أضيفوا عرضاً ترويجياً: تخرج 4 رسائل، وعدد ما يُرى في وقته 0. **لم يُخطئ الإعلان هدفه فحسب، بل أخذ معه التذكير بالقياس.**`,
      ], ordered: [
        `**الإذن لا يُطلب إلا مرة واحدة.** يعرض النظام نافذته عند أول طلب، ثم لا يعرضها أبداً بعد ذلك. لا تضيّعوها عند الفتح. اطلبوه حين تؤكّد العروس موعد القياس: «هل تريدين تذكيراً في اليوم السابق؟»`,
        `**يمكن البدء دون ضجيج.** يسمح iOS بإرسال هادئ على سبيل التجربة: تصل الإشعارات إلى مركز الإشعارات دون صوت، ويختار الشخص إبقاءها أو إيقافها.`,
        `**كلمة «عاجل» لها معنى دقيق.** تخصّص Apple [مستوى الإشعارات الحسّاسة للوقت](${L.aNotif}) لما يحدث الآن أو خلال ساعة. «السائق وصل إلى الباب» يستحقه. أما «القياس غداً» فلا، والإعلان لا يستحقه أبداً.`,
        `**شاشة القفل مكان عام.** قد تقرؤها زميلة. لا مبلغ ولا مقاسات ولا صورة. يكفي أن تكتبوا: «صورة جديدة في انتظارك».`,
        `**الإعلان له موافقة خاصة به.** تشترط Apple موافقة واضحة على الرسائل الترويجية، ووسيلة لإيقافها داخل التطبيق.`,
      ] },
      { heading: 'الأداة على الشاشة: جواب واحد لا تطبيق صغير', body: [
        `الأداة، أو Widget، إطار صغير يوضع على الشاشة الرئيسية أو على شاشة القفل. ليست للتنقّل. تعرض شيئاً واحداً يُقرأ في ثانية. وبالنسبة إلى العروس: «القياس بعد 12 يوماً».`,
      ], list: [
        `**لا تعيش باستمرار.** النظام هو الذي يقرّر متى يحدّثها. وتتحدّث Apple عن 40 إلى 70 تحديثاً في اليوم تقريباً لأداة يُنظر إليها كثيراً. هذا ممتاز لمرحلة خياطة، وسيّئ لتتبّع سيارة.`,
        `**العدّ التنازلي لا يكلّف شيئاً.** يعرف النظام كيف يتقدّم بالتاريخ وحده. تبقى عبارة «بعد 12 يوماً» صحيحة دون تحديث.`,
        `**تستطيع إخفاء ما هو خاص.** حين يكون الهاتف مقفلاً يمكن حجب المعلومة الحسّاسة.`,
        `**يجب أن تتحمّل الفراغ.** ماذا تعرض قبل أول طلب؟ وبعد العرس؟ ودون شبكة؟ هذه الإطارات الثلاثة تُرسم أيضاً.`,
        `**لا أحد مجبر على تثبيتها.** أظهروا مرة واحدة داخل التطبيق ما فائدتها، ثم لا تلحّوا.`,
      ], after: [
        `**اختبار الأداة:** قولوا في ثلاث كلمات ماذا تعرض. «أيام قبل القياس» تنجح. أما «جديدنا» فلا، إذ لا أحد يبقي ملصقاً إعلانياً على شاشته الرئيسية.`,
      ] },
      { heading: 'يوم التسليم: متابعة مباشرة', body: [
        `الحدث الذي له بداية ونهاية يستحق أفضل من سلسلة إشعارات. في المثال، يخرج الفستان من الورشة صباح يوم 21 أوت ويصل إلى العائلة في الساعة 16:00. على الآيفون يُسمّى هذا «نشاطاً مباشراً»: بطاقة واحدة على شاشة القفل تتحدّث معلوماتها.`,
      ], list: [
        `**صُنع ليوم واحد لا لسنة.** يمكن أن يبقى نشطاً [حتى 8 ساعات](${L.aLive})، ثم يظلّ ظاهراً على شاشة القفل حتى 4 ساعات أخرى. ستة أشهر من الخياطة لا تدخل فيه، فذلك عمل الأداة.`,
        `**لا يجلب شيئاً وحده.** تطبيقكم أو خادمكم هو الذي يرسل إليه الساعة الجديدة. وإذا لم يعلن السائق تأخّره عرضت البطاقة ساعة خاطئة بأناقة كبيرة.`,
        `**يتطلّب iOS 16.1 أو أحدث.** وعلى آيفون أقدم ينوب عنه إشعار بسيط.`,
        `**تستطيع العروس إزالته في أي وقت.** إنها شاشتها. وتنصح Apple بعدم وضع إعلان أو معلومة حسّاسة فيه.`,
      ], after: [
        `**متى نتجنّبه؟** حين لا يحدث شيء بين الانطلاق والوصول. عندئذ يؤدّي إشعاران العمل نفسه: «انطلق الفستان» و«السائق وصل إلى الباب».`,
      ] },
      { heading: 'رابط يصل، فيُفتح الفستان المطلوب', body: [
        `زبوناتكم يعشن في الرسائل. لا تحاولوا إخراجهن منها، بل استفيدوا منها. ترسل الورشة رابطاً عادياً يبدأ باسم نطاقكم. ويعرف iOS أنه لكم، لأن ملفاً صغيراً موضوعاً على موقعكم يربط الموقع بالتطبيق.`,
      ], list: [
        `**إذا كان التطبيق مثبّتاً** فتحه الرابط مباشرة على فستان هذه الزبونة، لا على الصفحة الرئيسية.`,
        `**وإن لم يكن مثبّتاً** فتح الرابط نفسه صفحة ويب في المتصفّح. ويجب أن تكون هذه الصفحة مفيدة: مرحلة الفستان والتاريخ وزرّ للاتصال. أما «حمّلوا تطبيقنا» وحدها فباب مغلق.`,
        `**وبين الاثنين يوجد App Clip.** هو جزء صغير من التطبيق يُفتح دون تثبيت لحركة واحدة، ثم يحذفه النظام. ولا يستطيع استعمال Face ID، فلا مكان فيه للصور الخاصة. ولهذه الورشة تكفي صفحة الويب.`,
      ], after: [
        `**الرابط ليس مفتاحاً.** يُحوَّل إلى ابنة عم في ثانيتين. يجوز أن يعرض مرحلة، لكن لا يجوز أن يعرض الصور ولا أن يسمح بإلغاء طلب دون التحقّق ممّن يحمله.`,
        `ولصفحة الويب هذه فضل آخر: تخدم أيضاً الحماة التي تحمل هاتف أندرويد.`,
      ] },
      { heading: 'الصور: استلام ثلاث صور لا حياة كاملة', body: [
        `تحتاج الورشة إلى بضع صور: موديل أعجبها، وتفصيل دانتيل، ونتيجة القياس. أما هاتف العروس ففيه عائلتها ووثائقها وحياتها. ولا سبب يدعو التطبيق إلى الدخول هناك.`,
        `**حدّدوا ما يطلبه التطبيق، وانظروا ماذا يستلم.**`,
      ], visual: 'tambours', after: [
        `في المثال المركّب يحتوي الهاتف على 12 صورة، منها 3 تهمّ الورشة. طلب المكتبة كلها يفتح 12 صورة. ومنتقي النظام يعطي 3. ومع صورة تُلتقط في المكان تستلم الورشة 3 + 1 = 4 صور، ولا شيء غيرها.`,
      ], ordered: [
        `**المنتقي لا يطلب أي إذن.** نظام iOS هو الذي يعرض الصور، ولا يستلم التطبيق إلا ما تلمسه العروس.`,
        `**والوصول المحدود موجود أيضاً.** منذ iOS 14 يستطيع الشخص أن يفتح بعض الصور فقط لتطبيق يطلب أكثر. وعلى شاشتكم أن تقبل هذا الاختيار دون تذمّر.`,
        `**الكاميرا تطلب موافقة** بجملة تكتبونها أنتم. «لتصوير القياس وإرساله إلى الورشة» جملة جيّدة. أما «ضروري لعمل التطبيق» فليست كذلك.`,
        `**جهة الورشة مهمّة بالقدر نفسه.** من يرى الصور؟ هل تُحذف بعد العرس، ومن يحذفها؟ اكتبوا ذلك ثم ابنوه. والتفصيل في [تأمين تطبيق وبيانات الزبائن](${L.securite}).`,
      ] },
      { heading: 'خاصية Face ID: يستلم التطبيق «نعم» ولا يستلم وجهاً', body: [
        `تعطي العروس هاتفها لأختها لتلتقط صورة. وهي لا تريد أن يُرى الفستان قبل يومه. لذلك يحمي Face ID، أو Touch ID في الأجهزة التي تملكه، مساحة الصور.`,
        `ويعود السؤال دائماً: «هل سيكون وجهي عند الورشة؟» لا. [تشرح Apple ذلك](${L.aFace}): لا يعرف التطبيق إلا إن كان التحقّق قد نجح أم لا. أما الوجه فيبقى في الجهاز. اكتبوا هذه الجملة داخل التطبيق، بهذه الكلمات البسيطة، قبل أول طلب مباشرة.`,
      ], ordered: [
        `**اطلبوه في المكان المناسب.** عند فتح الصور، لا عند فتح التطبيق. فالمرحلة والتاريخ لا يحتاجان إلى قفل.`,
        `**وفّروا دائماً مدخلاً آخر.** نظّارات أو طرحة أو رفض أو جهاز دون مستشعر: يجب أن يفتح رمز الهاتف أو رمز مختار أيضاً.`,
        `**لا تخلطوا بين الباب والخادم.** يحمي Face ID ذلك الهاتف وحده. أما على الخادم فالتحكّم في الوصول هو الذي يمنع زبونة من رؤية فستان زبونة أخرى.`,
        `**أغلقوا بسرعة.** حين ينتقل التطبيق إلى الخلفية تختفي الصور من جديد.`,
      ] },
      { heading: 'تسجيل الدخول: اطلبوا الأقل، واسمحوا بالمغادرة', body: [
        `سبق أن أعطت العروس اسمها ورقمها للورشة. فإذا طلبتم منها من جديد حساباً وكلمة سر وتاريخ ميلاد خسرتموها في الصفحة الأولى.`,
      ], list: [
        `**ما يُقرأ دون حساب يجب أن يبقى مقروءاً دون حساب.** وهذه أيضاً من قواعد Apple: لا تسجيل دخول إجبارياً إذا لم يكن التطبيق بحاجة حقيقية إليه.`,
        `**رمز يُرسل إلى الزبونة** يكفي في الغالب، فالورشة تعرفها من قبل.`,
        `**إذا عرضتم الدخول بحساب Google أو Facebook** تطلب Apple إضافة خيار مماثل يكتفي بالاسم والبريد الإلكتروني ويسمح بإخفاء العنوان. وخدمة «تسجيل الدخول باستخدام Apple» تؤدّي هذا الدور. أما إذا استعملتم نظام حسابات خاصاً بكم فقط فلا تنطبق هذه القاعدة.`,
        `**من ينشئ حساباً يجب أن يستطيع حذفه** من داخل التطبيق. وتعطيله لا يكفي. خطّطوا لهذه الشاشة منذ النسخة الأولى، فغيابها من أسباب الرفض.`,
      ] },
      { heading: 'دفع الباقي: الفستان ليس شراءً داخل التطبيق', body: [
        `يخشى كثير من المؤسّسين أن «تأخذ Apple نصيبها» من كل بيع. الأمر يتوقّف على ما يُباع. المحتوى الرقمي، كمستوى في لعبة أو اشتراك يُقرأ داخل التطبيق، يمرّ عموماً عبر الشراء داخل التطبيق من Apple.`,
        `أما الفستان فشيء مادّي، والقياس خدمة تُقدَّم في الواقع. ولهذين تطلب [قواعد Apple](${L.aRules}) على العكس وسيلة دفع أخرى غير الشراء داخل التطبيق.`,
        `**فأي وسيلة إذن؟** هنا يجب التحقّق بلداً ببلد وشركة بشركة. خدمة Apple Pay ليست موجودة في كل مكان. ولم نجد الجزائر في القائمة التي تنشرها Apple والتي قرأناها في ديسمبر 2026. قد تملك العروس بطاقة فرنسية، لكن حساب الورشة هو الذي يقرّر. اطرحوا السؤال على بنككم وعلى مزوّد الدفع قبل رسم الزرّ.`,
        `**تستطيع النسخة الأولى أن تستغني عنه.** يذكّر التطبيق بالباقي وبالتاريخ، ويتمّ الدفع كالعادة. وإذا كانت فكرتكم تقوم على محتوى مدفوع فاقرؤوا [كيف يربح التطبيق المال](${L.monetiser}).`,
      ] },
      { heading: 'وأخيراً الشاشات، ومنها شاشة الأم', body: [
        `هذه شاشات التطبيق، وليس صدفة أن تصل متأخّرة إلى هذا الحدّ. لم يبقَ منها إلا القليل: الفستان والصور والمواعيد والورشة. وعليها أن تتكيّف مع الشخص لا العكس.`,
      ], list: [
        `**النص الكبير.** يسمح iOS لكل شخص باختيار حجم الحروف. وقد اختارت أم العروس الحجم الكبير. جرّبوا شاشاتكم بأكبر حجم: هل ما زال زرّ «تأكيد» موجوداً؟`,
        `**الوضع الداكن.** يُضبط في الهاتف لا في تطبيقكم. ويجب أن يبقى لونكم العنابي مقروءاً على خلفية سوداء.`,
        `**خاصية VoiceOver.** يقرأ الهاتف الشاشة بصوت مسموع. والصورة دون وصف تُقرأ «صورة». اكتبوا: «سترة مطرّزة من الخلف».`,
        `**العربية من اليمين إلى اليسار.** مع مكوّنات Apple تنقلب الشاشة وحدها تقريباً. أما الرسوم المصنوعة يدوياً فلا. والعدد لا يُقلب أبداً. والبقية في [تطبيق بالعربية والفرنسية](${L.arabe}).`,
        `**الآيفون الصغير والآيباد.** على تطبيق الآيفون أن يعمل على iPad أيضاً قدر الإمكان. وربما كان للورشة لوح فوق طاولة القصّ. اطلبوا رؤيته على أصغر شاشة وعلى أكبرها.`,
      ] },
      { heading: 'أي نسخ من iOS تقبلون', body: [
        `يعلن كل تطبيق أقدم نسخة من iOS يقبلها. وما دونها لا يُثبَّت عليه. وكلما نزلتم زادت التجارب وزادت الحلول البديلة التي تُكتب.`,
        `**وتضع Apple أيضاً حدّاً أدنى.** منذ 28 أفريل 2026 يجب أن يُصنع ما يُرسل بأدوات iOS 26. ومنذ 9 سبتمبر 2026 يجب أن يستهدف التطبيق [نسخة iOS 13 على الأقل](${L.aReq}). وابتداءً من أفريل 2027 تعلن Apple أدوات iOS 27 وحدّاً أدنى هو iOS 15. والمشروع الذي يبدأ الآن عليه أن ينطلق من هذا السطر الثاني.`,
        `**كيف تختارون؟** انظروا إلى النسخ التي تزور موقعكم الآن. واطلبوا من عشر زبونات أن يقرأن لكم نسخة iOS في إعدادات هواتفهن. ثم قارنوا بالوظائف: النشاط المباشر يتطلّب iOS 16.1. وتستطيع عروس على iOS 15 أن تحتفظ بكل ما عداه.`,
        `**وفي كل سنة يصل iOS جديد.** التطبيق ليس قطعة أثاث. خطّطوا لمراجعة في كل خريف، واقرؤوا [تحديث تطبيق دون تعطيله](${L.maj}).`,
      ] },
      { heading: 'ما يلزم لصنعه', body: [
        `الآيفون وحده لا يكفي. هذا ما يتطلّبه الصنع، والأهم: باسم من يجب أن يكون كل شيء.`,
      ], list: [
        `**جهاز Mac عليه Xcode،** وهي أداة Apple التي تجمع التطبيق وتوقّعه. ومن لا يملك Mac يستطيع استئجار جهاز عن بعد أو استعمال خدمة تجمع التطبيق على الإنترنت. أما حاسوب Windows وحده فلا يصل إلى النهاية.`,
        `**عضوية في برنامج مطوّري Apple.** وهي اشتراك سنوي. خذوها باسم الشركة، لأن هذا الاسم هو الذي يظهر كبائع على App Store. وإذا كانت باسم شخص واحد ظهر اسمه هو.`,
        `**وثائق الشركة.** وجود قانوني، ورقم D-U-N-S، وبريد إلكتروني وموقع باسم الشركة. وتوضّح Apple أن التسجيل قد لا يكون متاحاً في كل مكان. تحقّقوا من حالتكم قبل أن تعدوا بتاريخ.`,
        `**الشهادات.** تثبت أن التطبيق صادر عنكم. تبقى في حسابكم لا على حاسوب مزوّد الخدمة.`,
        `**خادم.** تمرّ عبره مرحلة الفستان والصور والإشعارات. وما الآيفون إلا واجهة المحلّ.`,
      ], after: [
        `**إذا توقّف الاشتراك** لم يعد التطبيق معروضاً للتنزيل ولم يعد بإمكانكم تحديثه. لكنه يواصل العمل عند من ثبّتنه. سجّلوا تاريخ التجديد في مكان آخر غير ذاكرة شخص واحد. ومسار الحسابات كاملاً في [نشر تطبيق على Google Play وApp Store](${L.publier}).`,
      ] },
      { heading: 'لغة Swift أو التطوير المشترك أو دون برمجة أو الذكاء الاصطناعي', body: [
        `لا اختيار سيّئاً في ذاته. انظروا كم من مشروعكم يعيش خارج الشاشات.`,
      ], list: [
        `**لغة Swift وأداة SwiftUI،** وهما من Apple. الاختيار المناسب حين يكون الآيفون في المركز، أو حين تصنع الأدوات والأنشطة المباشرة قيمة التطبيق.`,
        `**إطار Flutter أو React Native.** قاعدة واحدة للآيفون وأندرويد، والشاشات مشتركة. أما الأداة والنشاط المباشر فيحتاجان عموماً إلى جزء يُكتب على حدة للآيفون. مقارنتنا: [Flutter أو React Native](${L.flutter}).`,
        `**دون برمجة.** مناسب لتجربة فكرة. اسألوا أولاً عن أمرين: هل تستطيع الأداة صنع Widget، وهل يبقى حساب Apple لكم؟ ترفض Apple التطبيقات الخارجة من مولّد إذا لم يرسلها صاحب المحتوى نفسه. والحدّ موصوف في [تطبيق دون برمجة](${L.nocode}).`,
        `**الذكاء الاصطناعي.** يكتب شاشة أولى بسرعة، وغالباً ما تكون جيّدة. لكنه لا يعرف أن الورشة تغلق يوم الجمعة، ولا أن صورة 3 جويلية يجب ألا تذهب إلى رقم خاطئ. والبقية في [إنشاء تطبيق بالذكاء الاصطناعي](${L.ia}).`,
      ], after: [
        `**لديكم نموذج أولي؟** احتفظوا به، فهو يبيّن ما تريدون. واطلبوا مراجعة ثلاثة أمور: أين تذهب البيانات، ومن يستطيع رؤيتها، وهل كُتب مفتاح سرّي داخل الشيفرة.`,
      ] },
      { heading: 'إنشاء تطبيق آيفون مجاناً: إلى أي حدّ؟', body: [
        `نعم، يمكن البدء مجاناً، وهي طريقة جيّدة للتعلّم. بحساب Apple عادي وأداة Xcode على جهاز Mac تثبّتون تطبيقكم على هاتفكم أنتم.`,
      ], list: [
        `**سبعة أيام.** [ينتهي الترخيص بعد 7 أيام من إنشائه](${L.aFree}). وبعدها يجب تجميع التطبيق وتثبيته من جديد.`,
        `**ثلاثة أجهزة،** وثلاثة تطبيقات لكل جهاز.`,
        `**لا TestFlight ولا App Store.** التوزيع يتطلّب العضوية. وتتطلّبها أيضاً بعض الوظائف مثل Apple Pay أو iCloud.`,
      ], after: [
        `**لهذا لا يعمل نموذجكم إلا عندكم،** ولهذا توقّف عن الفتح في الأسبوع التالي. ليس معطّلاً، بل لم يوزَّع قط.`,
        `المجاني مناسب للتعلّم ولعرض الفكرة على هاتفكم. أما أن يُؤتمن التطبيق على فستان عرس فلا.`,
      ] },
      { heading: 'خدمة TestFlight: ثلاث عرائس يجرّبن، والعرس لا ينتظر', body: [
        `المحاكي آيفون مرسوم على شاشة الـ Mac. يفيد في التقدّم بسرعة، لكنه لا يقول كل شيء: لا السرعة الحقيقية ولا الكاميرا ولا الشمس على الشاشة. لا بدّ من هواتف حقيقية في أيدٍ حقيقية.`,
        `وخدمة TestFlight هي أداة Apple لذلك. [حتى 100 شخص](${L.aFlight}) من فريقكم، وحتى 10000 من الخارج، يُدعون بالبريد الإلكتروني أو برابط. وبالنسبة إلى أشخاص الخارج تنظر Apple أولاً في النسخة الأولى. لكن لكل نسخة تاريخ نهاية.`,
        `**تقدّموا في الزمن.** النسخة نفسها أُعطيت يوم 24 أفريل، والعرس في اليوم 120.`,
      ], visual: 'ruban', after: [
        `في المثال المركّب تُغلق النسخة المثبّتة بحساب مجاني بعد اليوم 7. وتعيش نسخة TestFlight حتى اليوم 90، الموافق 23 جويلية. والعرس يوم 22 أوت: إذا طرحنا 90 من 120 بقي 30 يوماً دون تطبيق، في أسوأ وقت. يمكن طبعاً إرسال نسخة جديدة. **لكن TestFlight غرفة قياس لا متجر.**`,
      ], ordered: [
        `**اختاروا ثلاث عرائس لا ثلاثة أصدقاء.** واحدة في ليون وواحدة في مرسيليا وواحدة في باريس. ويُفضَّل أن تكون هواتفهن من أعمار مختلفة.`,
        `**لا تشرحوا لهن شيئاً.** أرسلوا الرابط وانظروا: هل يفتح الفستان المطلوب؟`,
        `**أعطوهن ثلاثة أسئلة.** «أين وصل فستانك؟» «متى القياس؟» «من يستطيع رؤية صورك؟» إذا أجبن دون الاتصال بكم فقد نجحتم.`,
        `**ارفضوا كل شيء مرة واحدة.** تقول إحدى الثلاث لا للإشعارات ولا للكاميرا ولا لـ Face ID. ويجب أن يبقى التطبيق مفيداً.`,
      ] },
      { heading: 'خمسة أبواب لإعطاء التطبيق', body: [
        `«ضعوه على App Store» ليس الجواب الوحيد. الباب المناسب يحدّده من يجب أن يدخل.`,
        `**اختاروا باباً.**`,
      ], visual: 'portes', after: [
        `**ثلاثة فخاخ.** الأول هو البلد. بلد حساب Apple الخاص بالزبونة هو الذي يحدّد متجرها. والعروس في ليون لها عموماً حساب فرنسي. فإذا اخترتم الجزائر وحدها لم تجد شيئاً. اختاروا فرنسا أيضاً. وبالنسبة إلى بلدان الاتحاد الأوروبي، تطلب Apple كذلك [التصريح بما إذا كنتم تاجراً](${L.aTrader}): من دون هذه الصفة المتحقَّق منها يُسحب التطبيق من App Store في تلك البلدان، وتظهر بيانات الاتصال بالتاجر في بطاقة التطبيق. فحضّروا عنواناً وهاتفاً وبريداً باسم المؤسسة، لا بياناتكم الشخصية.`,
        `الثاني هو التطبيق غير المدرج. يُثبَّت برابط مباشر ولا يظهر في البحث. ويجب تقديم طلب إلى Apple مع نسخة مكتملة. لكن كل من لديه الرابط يستطيع فتحه، فالحماية تكون في الداخل.`,
        `الثالث هو التطبيق المخصّص، المحجوز لمؤسسات عبر Apple Business. يفيد شركة من أجل فرقها. وتختلف الوظائف من بلد إلى آخر. وفي ديسمبر 2026 لم يذكر سطر «الجزائر» الذي قرأناه لدى Apple الحصول على التطبيقات. اطلبوا تأكيداً قبل أن تبنوا عليه مشروعاً.`,
      ] },
      { heading: 'لماذا لا ينتقل ملف IPA مثل ملف APK', body: [
        `على أندرويد يمكن إرسال ملف APK برسالة. لذلك يطلب كثيرون «الملف» الخاص بالآيفون. وهو موجود واسمه IPA، لكنه لا يُفتح على أي آيفون: يجب أن يكون موقّعاً لطريق مسموح به.`,
      ], list: [
        `**التثبيت المسمّى Ad Hoc** يعمل دون App Store على أجهزة مسجّلة واحداً واحداً: 100 هاتف آيفون على الأكثر في كل سنة عضوية. مفيد للورشة وأجهزتها، ومستحيل لزبونات لا تعرفونهن بعد.`,
        `**في الاتحاد الأوروبي** فتح القانون طرقاً أخرى: متاجر بديلة، والتثبيت من موقع ويب، لمطوّرين مرخّص لهم وتطبيقات تفحصها Apple. [وهذه الخيارات تخصّ المستعملين الموجودين في الاتحاد الأوروبي](${L.aEU}).`,
        `**وفي الجزائر؟** لم نجد في صفحات Apple التي قرأناها في ديسمبر 2026 أي انفتاح من هذا النوع يخصّ الجزائر. اعتمدوا على App Store.`,
      ], after: [
        `**ولعرائسكم في فرنسا** يوجد الطريق الأوروبي على الورق. لكنه يضيف إلى الورشة عملاً وشرحاً. ويبقى App Store الباب الذي يعرفه الجميع. وإذا وعدكم مزوّد خدمة بـ«ملف IPA برسالة لكل زبائنكم» فاسألوه عن اسم الطريق.`,
      ] },
      { heading: 'أن تقولوا ما تجمعونه، لشركة Apple وللعرائس', body: [
        `تعرض صفحة App Store بطاقة خصوصية. تملؤونها بأنفسكم وتتحمّلون مسؤوليتها. وتشمل أيضاً ما تفعله أدوات الآخرين المخفية داخل تطبيقكم.`,
      ], preOrdered: [
        `**القائمة.** اكتبوا كل معلومة: الاسم والرقم والمقاسات والصور وتاريخ العرس. وأمامها اكتبوا السبب. لا سبب؟ إذن لا تطلبوها.`,
        `**البطاقة العلنية.** تقول ما الذي يُجمع وهل هو مرتبط بالشخص.`,
        `**بيان الخصوصية.** ملف داخل التطبيق يصرّح بالبيانات وبسبب استعمال بعض وظائف النظام. ويجب أن تكون الأدوات المضافة سليمة أيضاً.`,
        `**التتبّع الإعلاني.** إذا تتبّعتم الناس عبر تطبيقات شركات أخرى عرض iOS نافذة، وستقلق بعض العرائس. والورشة لا تحتاج إلى ذلك إطلاقاً: لا تتبّع، إذن لا نافذة.`,
        `**ذكاء اصطناعي تابع لغيركم.** إذا ذهبت صورة إلى خدمة ذكاء اصطناعي خارجية تطلب Apple أن تقولوا ذلك وأن تحصلوا على موافقة مسبقة. وكذلك تطلب زبونتكم.`,
      ], after: [
        `**أداة التتبّع «المجانية» ليست مجانية.** تضيف سطراً إلى البطاقة، وشكّاً لدى الزبونة، وسؤالاً عند المراجعة.`,
      ] },
      { heading: 'ما ترفضه Apple كثيراً في تطبيق كهذا', body: [
        `يُنظر في كل تطبيق قبل دخوله App Store. والرفض ليس عقوبة، بل قائمة أشياء تُصحَّح. وهذه أربعة يمكن تجنّبها منذ اليوم الأول.`,
      ], list: [
        `**الموقع المغلّف.** التطبيق الذي لا يفعل إلا عرض موقعكم أو كتالوجكم يُرفض. أما شاشة القفل والأداة والصور المحمية فهي بالضبط ما لا يفعله الموقع.`,
        `**لا حساب للتجربة.** من يراجع التطبيق يجب أن يرى كل شيء. أعطوه عروساً من الخيال وفستاناً في المرحلة 2 وصوراً خالية من الحقوق.`,
        `**لا حذف للحساب.** انظروا أعلاه.`,
        `**نصوص إذن غامضة.** كل طلب يقول فيمَ يفيد، بلغة الشاشة نفسها.`,
      ], after: [
        `والمسار كاملاً، بالحسابات والبطاقات والأجوبة عن الرفض، في [كيف تنشرون تطبيقاً](${L.publier}). ولا نكرّره هنا.`,
      ] },
      { heading: 'آيفون فقط، أم آيفون وأندرويد؟', body: [
        `في الجزائر يحمل كثير من الناس هاتف أندرويد. والتطبيق الموجّه إلى الجمهور الواسع هنا، إذا صُنع للآيفون وحده، ترك أناساً في الخارج. أما الورشة فزبوناتها في الخارج، وكلهن تقريباً على آيفون. فتستطيع أن تبدأ من هناك.`,
      ], list: [
        `**الآيفون أولاً** إذا كان زبائنكم في الخارج، أو كنتم تعرفونهم من قبل، أو كانت شاشة القفل هي القيمة.`,
        `**أندرويد أولاً** لفرق الميدان أو للجمهور الواسع في الجزائر. والأسئلة الحقيقية هناك مختلفة، وهي في [إنشاء تطبيق أندرويد](${L.android}).`,
        `**الاثنان منذ البداية** إذا كانت ستُنسى زبونة من كل ثلاث. عندئذ شاركوا الخادم، وربما الشاشات.`,
      ], after: [
        `**عدّوا قبل أن تختاروا.** خذوا آخر ثلاثين زبونة واسألوهن أي هاتف يحملن. هذه القائمة الصغيرة أفضل من كل المتوسّطات. وفي كل الأحوال تخدم صفحة الويب خلف الرابط بقية الناس منذ اليوم الأول.`,
      ] },
      { heading: 'نسخة أولى مع دليل في كل خطوة', body: [
        `تنتهي الخطوة حين تستطيع زبونة أن تريها على هاتفها هي.`,
      ], preOrdered: [
        `**صفحة ويب للفستان خلف رابط.** الدليل: عروس في ليون تعرف المرحلة دون أن تراسل الورشة.`,
        `**تغيّر الورشة المرحلة بلمستين.** الدليل: تفعلها الخيّاطة بين قياسين دون مساعدة.`,
        `**التطبيق والرابط الذي يفتحه.** الدليل: ثلاثة هواتف تلمس الرابط، فتُفتح ثلاثة فساتين صحيحة.`,
        `**إشعار واحد فقط: القياس غداً.** الدليل: يصل والهاتف مقفل دون أن يقول شيئاً خاصاً.`,
        `**الصور خلف Face ID.** الدليل: تأخذ الأخت الهاتف فلا ترى شيئاً.`,
        `**الأداة على الشاشة.** الدليل: تُسأل العروس «بعد كم يوم؟» فتجيب دون فتح التطبيق.`,
        `**متجر App Store في الجزائر وفي فرنسا.** الدليل: تثبّته من مرسيليا امرأة لا تعرفونها.`,
      ], after: [
        `**ما ينتظر.** النشاط المباشر والدفع ولوح الورشة. **وربما لا يأتي أبداً:** الكتالوج. فهو موجود على موقعكم، وهو الذي أخرج الجميع في المرة الأولى.`,
      ] },
      { heading: 'متى لا تحتاجون إلى تطبيق آيفون', body: [
        `صفحة ويب خاصة بكل زبونة تقدّم وحدها خدمة كبيرة. تُفتح على كل الهواتف دون تثبيت ودون مراجعة من Apple.`,
      ], list: [
        `**لديكم بضع عشرات من الزبونات في السنة.** تكفي صفحة لكل فستان ورسالة عند كل مرحلة.`,
        `**لا تأتي الزبونة إلا مرة واحدة.** لا يثبّت الناس تطبيقاً من أجل شراء واحد.`,
        `**تريدون عرض كتالوج.** ذلك عمل الموقع.`,
        `**تريدون أيقونة فقط.** قد يكفي تطبيق ويب قابل للتثبيت: انظروا [تطبيق ويب أو تطبيق أصلي](${L.pwa}).`,
        `**تريدون التنبيه فقط.** اختاروا القناة أولاً: [الإشعارات أو SMS أو WhatsApp](${L.notif}).`,
      ], after: [
        `**الاختبار في جملة واحدة:** «دون فتح التطبيق ستعرف زبونتي…» إذا أكملتم الجملة فلديكم تطبيق آيفون. وإلا فلديكم صفحة ويب، وهذا جيّد جدّاً.`,
      ] },
      { heading: 'الصفحة التي تُكتب قبل طلب عرض السعر', body: [
        `تعوّض اجتماعاً، وتسمح بمقارنة الأجوبة.`,
      ], preOrdered: [
        `**من يحمل الآيفون،** وفي أي بلد حسابه لدى Apple.`,
        `**أسئلته الخمسة** بترتيب السنة وبكلماته هو.`,
        `**مكان كل جواب:** رسالة أو شاشة القفل أو أداة أو تطبيق.`,
        `**الرسائل التي لن ترسلوها أبداً.**`,
        `**ما هو خاص،** ومن يستطيع رؤيته، ومتى يُحذف.`,
        `**ما يفعله فريقكم،** وعلى أي جهاز يغيّر المرحلة.`,
        `**الباب:** للعموم أو برابط أو للفريق أو صفحة ويب.`,
        `**اللغات،** وحجم النص عند أكبر الأشخاص سنّاً.`,
        `**اليوم الذي يجب أن يعمل فيه التطبيق دون أي خطأ.** وهو عند الورشة يوم سبت من شهر أوت.`,
      ] },
      { heading: 'أفضل الشركات لتطوير تطبيق آيفون في الجزائر', body: [
        `هذه الصفحة لا ترتّب أحداً. تعطيكم قوائم تذكر مصادرها، ثم الأسئلة نفسها للجميع.`,
      ], list: [
        `**أين تبحثون:** [شركات تطوير التطبيقات في الجزائر](${L.topApp})، و[دليل مطوّري تطبيقات الجوّال](${L.listApp})، و[منصّات العثور على مستقلّ](${L.freelance})، و[كل قوائمنا عن التقنية الجزائرية](${L.tech}).`,
        `**شركة أم مطوّر iOS وحده؟** المطوّر الجيّد وحده يناسب تطبيقاً بسيطاً دون خادم. وحين يلزم أيضاً الخادم وأداة الورشة وتجارب في الخارج يكون الفريق أضمن. وللقرار: [كيف تختارون شركة تطبيقات جوّال](${L.societe}).`,
      ], after: [
        `هذه سبعة أسئلة تُطرح على كل شركة، ومنها شركتنا.`,
      ], ordered: [
        `**«ماذا سيرى زبوني دون فتح التطبيق؟»** الجواب الجيّد يتحدّث عنه لا عن التقنية.`,
        `**«متى تطلبون إذن الإشعارات، وماذا يحدث بعد الرفض؟»**`,
        `**«ماذا يعرض الرابط لمن ليس لديه التطبيق؟»**`,
        `**«ما أدنى نسخة من iOS، ومن يبقى في الخارج؟»**`,
        `**«باسم من حساب Apple والشهادات والشيفرة؟»** باسمكم، وهذا مكتوب.`,
        `**«أي بيانات تخرج من الآيفون، وإلى من؟»** اطلبوا القائمة ومعها الأدوات الخارجية.`,
        `**«أروني تطبيقاً رُفض فيه كل شيء والنص بأكبر حجم.»** خمس دقائق تكفي، وهي تقول الكثير.`,
      ] },
      { heading: 'شركة Symloop: التطبيق والخادم وأداة الورشة', body: [
        `شركة Symloop شركة برمجيات في الجزائر العاصمة وسطيف. سلّمت أكثر من 100 مشروع. تبني برامج حسب الطلب وتطبيقات iOS وأندرويد ومنصّات ويب وخدمات SaaS وأنظمة ذكاء اصطناعي.`,
        `نجاح تطبيق الآيفون يُرى على شاشة قفل زبونة، لا في عرض تقديمي. وهذا ما تستلمونه معنا.`,
      ], list: [
        `**نطاق مكتوب قبل البدء:** أسئلة زبائنكم، ومكان كل جواب، ونسخ iOS، وباب التوزيع.`,
        `**عرض كل أسبوعين** بشيء يمكنكم لمسه.`,
        `**الشيفرة والحسابات باسمكم:** حساب Apple والشهادات والخادم.`,
        `**تقييم 5.0 على Clutch،** يمكنكم قراءته بأنفسكم.`,
        `**ذكاء اصطناعي خاص إذا احتجتم إليه،** على خوادمكم أو في أوروبا. فلا داعي لأن تسافر صور زبوناتكم.`,
      ], after: [
        `اطّلعوا على عملنا في [تطبيقات الجوّال](${L.mobile}) و[تطوير البرمجيات](${L.soft}) و[أنظمة الذكاء الاصطناعي](${L.ai}). أو [أرسلوا إلينا صفحتكم](${L.contact})، ولو كانت نصف مملوءة. وإذا كانت صفحة ويب تكفي قلنا لكم ذلك.`,
      ] },
      { heading: 'أسئلة شائعة', faq: [
        { q: 'كيف أنشئ تطبيق آيفون وأنا لست مبرمجاً؟', a: `ابدؤوا بأسئلة زبونكم وبالمكان الذي يريد أن يقرأ فيه الجواب. جرّبوا بصفحة ويب خلف رابط. وبعدها فقط اختاروا: أداة دون برمجة للاختبار، أو فريقاً لتطبيق فيه خادم وإشعارات وصور خاصة.` },
        { q: 'هل يمكن إنشاء تطبيق آيفون مجاناً؟', a: `للتعلّم نعم. بحساب Apple مجاني وأداة Xcode على جهاز Mac تثبّتونه على هاتفكم، وينتهي الترخيص بعد 7 أيام. أما إعطاؤه لغيركم عبر TestFlight أو App Store فيتطلّب العضوية السنوية في برنامج مطوّري Apple.` },
        { q: 'هل يمكن برمجة تطبيقات الايفون دون جهاز Mac؟', a: `يمكن كتابة جزء من الشيفرة على حاسوب آخر. أما تجميع التطبيق وتوقيعه وإرساله فيحتاج إلى Xcode، أي إلى جهاز Mac: جهازكم، أو جهاز مستأجَر عن بعد، أو خدمة تجمع التطبيق على الإنترنت.` },
        { q: 'هل يمكن النشر على App Store من الجزائر؟', a: `الجزائر موجودة في قائمة البلدان التي يوزّع فيها App Store التطبيقات. وللتسجيل تطلب Apple من الشركة وجوداً قانونياً ورقم D-U-N-S وموقعاً، وتوضّح أن البرنامج قد لا يكون متاحاً في كل مكان. تحقّقوا من حالتكم قبل تحديد تاريخ.` },
        { q: 'زبائني يعيشون في فرنسا، فأي بلد أختار؟', a: `فرنسا إلى جانب الجزائر. متجر الشخص يحدّده بلد حسابه لدى Apple لا المكان الذي يوجد فيه. وللاتحاد الأوروبي تطلب Apple أيضاً صفة تاجر مصرَّحاً بها ومتحقَّقاً منها، وإلا سُحب التطبيق هناك. وفكّروا أخيراً في الفرنسية في بطاقة التطبيق وداخله.` },
        { q: 'هل يرى التطبيق وجه المستعمل مع Face ID؟', a: `لا. لا يعرف إلا إن كان التحقّق قد نجح أم لا. ووفّروا رمزاً أيضاً للأيام التي لا يعمل فيها Face ID.` },
        { q: 'هل يمكن إبقاء تطبيق في TestFlight إلى الأبد؟', a: `لا. تُغلق كل نسخة بعد 90 يوماً على الأكثر، وخدمة TestFlight مخصّصة لتحضير إصدار حقيقي. ولزبونات معروفات انظروا إلى التطبيق غير المدرج الذي يُثبَّت برابط مباشر.` },
        { q: 'هل يمكن إرسال ملف IPA مثل ملف APK؟', a: `ليس لأي شخص. خارج App Store يمكن تثبيت ملف على هواتف آيفون مسجّلة مسبقاً، 100 على الأكثر في كل سنة عضوية. وللاتحاد الأوروبي قواعد أخرى للمستعملين الموجودين فيه. ولم نجد شيئاً مماثلاً يخصّ الجزائر.` },
        { q: 'هل تأخذ Apple نصيباً من بيع فستان؟', a: `الفستان منتج مادّي، فلا يمرّ عبر الشراء داخل التطبيق من Apple. لذلك تحتاجون إلى وسيلة دفع أخرى. تحقّقوا من الوسيلة المتاحة لشركتكم وفي بلدكم.` },
        { q: 'هل أختار Swift أم Flutter؟', a: `لغة Swift إذا كان الآيفون في المركز وكانت الأدوات أو الأنشطة المباشرة مهمّة جدّاً. وإطار Flutter أو React Native إذا أردتم آيفون وأندرويد بشاشات مشتركة، مع قبول جزء صغير يُكتب على حدة للآيفون.` },
        { q: 'ماذا يحدث إذا لم أجدّد حساب Apple؟', a: `لا يعود التطبيق معروضاً للتنزيل ولا يعود بإمكانكم تحديثه. ومن ثبّتنه من قبل يستطعن مواصلة استعماله. فاحتفظوا بالحساب والبطاقة وتاريخ التجديد داخل الشركة.` },
        { q: 'ما أفضل شركة لتطوير تطبيق آيفون في الجزائر؟', a: `الشركة التي تريكم ما سيراه زبونكم دون فتح التطبيق، وتضع حساب Apple والشيفرة باسمكم. قارنوا بين ثلاث شركات بالأسئلة السبعة في هذه الصفحة. وشركة Symloop، في الجزائر العاصمة وسطيف، تجيب عن الأسئلة نفسها.` },
      ] },
    ],
    pullQuotes: [
      { after: 2, text: 'إعلان واحد قد يأخذ معه التذكير الذي كان مهمّاً.' },
      { after: 15, text: 'خدمة TestFlight غرفة قياس لا متجر.' },
    ],
    cta: { eyebrow: 'تطبيقكم على الآيفون', title: 'ماذا سيعرف زبونكم دون أن يفتحه؟', body: 'أجيبوا بجملة واحدة، ومنها ننطلق. Symloop، شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. نطاق مكتوب قبل البدء، وعرض كل أسبوعين، والشيفرة والحسابات باسمكم.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.android, kind: 'أندرويد', name: 'إنشاء تطبيق أندرويد: الهواتف المتواضعة والبطارية وملف APK' },
      { href: L.publier, kind: 'المتاجر', name: 'نشر تطبيق على Google Play وApp Store' },
      { href: L.notif, kind: 'الرسائل', name: 'الإشعارات أو SMS أو WhatsApp: أي قناة لأي رسالة' },
      { href: L.arabe, kind: 'اللغات', name: 'تطبيق بالعربية والفرنسية' },
      { href: L.ia, kind: 'الذكاء الاصطناعي', name: 'إنشاء تطبيق بالذكاء الاصطناعي: من النموذج إلى الخدمة' },
      { href: L.societe, kind: 'الاختيار', name: 'اختيار شركة تطبيقات جوّال' },
    ] },
  },
};

const KEYWORDS = "créer une application iPhone, comment créer une application iphone, créer une application iphone gratuitement, créer une application ios, créer une application ios sans mac, développer une application iphone, développement application ios, développement application iphone Algérie, développeur application iphone, développeur ios, développeur iOS Algérie, application ios et android, publier une application sur l'App Store, publier sur l'App Store depuis l'Algérie, compte développeur Apple entreprise, TestFlight, durée TestFlight 90 jours, fichier IPA, installer un fichier IPA, application non répertoriée App Store, application sur mesure Apple Business, widget iPhone, activité en direct iPhone, notification écran verrouillé, liens universels, Face ID application, se connecter avec Apple, sélecteur de photos iOS, fiche de confidentialité App Store, version minimale iOS, Swift ou Flutter, SwiftUI, application iPhone sur mesure, meilleure entreprise développement application iPhone Algérie, société développement application iOS Alger, qui peut développer une application iPhone en Algérie, create an iPhone app, how to create an iPhone app, create an iPhone app for free, iPhone app development, iOS app development Algeria, iOS app developer Algeria, publish an app on the App Store, best iPhone app development company in Algeria, إنشاء تطبيق ايفون, كيفية إنشاء تطبيق ايفون, إنشاء تطبيق ايفون مجانا, برمجة تطبيقات الايفون, تطوير تطبيقات iOS, نشر تطبيق على App Store, مطور تطبيقات ايفون, أفضل شركة تطوير تطبيقات ايفون في الجزائر";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}

export async function getStaticProps({ locale }) {
  return { props: { ...(await serverSideTranslations(locale, ['common'])) } };
}
