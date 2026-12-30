import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/creer-une-application-de-chat-algerie-2027-messagerie-groupes-appels-hors-ligne-chiffrement.mjs';

const SLUG = 'creer-une-application-de-chat-algerie-2027-messagerie-groupes-appels-hors-ligne-chiffrement';
const FIGURES = ['trajet', 'rattrapage', 'groupe', 'cles', 'essais'];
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
  reseau: '/blog/creer-un-reseau-social-algerie-2027-application-communautaire-fil-messages-moderation-lancement/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  otp: '/blog/connexion-otp-sms-whatsapp-application-algerie-2027-numero-de-telephone-code-cout-par-envoi-fraude-passkeys/',
  sav: '/blog/le-client-a-appele-trois-fois-reclamations-sav-application-algerie-2027-ticket-unique-priorite-delais-escalade-retours-avoirs-espace-client/',
};

const CONTENT = {
  fr: {
    kind: 'Application de messagerie · Trajet d’un message, hors ligne, groupes, notes vocales, appels, chiffrement, messagerie d’entreprise, essais · Algérie et diaspora · 2027',
    title: 'Créer une application de chat en Algérie (2027) : messagerie, groupes, hors ligne, appels et chiffrement, et comment elle est construite',
    dek: 'Créer une application de chat paraît simple : une liste, un champ, un bouton. Le plus dur ne se voit pas. C’est le message qui doit arriver une seule fois, dans l’ordre, sur un téléphone qui était éteint. Cette page aide d’abord à reconnaître son projet : une messagerie publique, celle d’une entreprise, ou un chat dans un produit existant. Puis elle suit le message de bout en bout, et dit quand un outil tout fait suffit.',
    publishedAt: 'Décembre 2026', readTime: '22 min de lecture', author: 'Symloop', about: ['Créer une application de chat', 'Créer une application de messagerie', 'Messagerie instantanée d’entreprise', 'Application de communication', 'Accusés de réception et de lecture', 'Messagerie hors ligne', 'Discussions de groupe', 'Chiffrement de bout en bout', 'Chat intégré à une application', 'Notifications push'],
    intro: [
      `**Créer une application de chat, c’est garantir qu’un message écrit par une personne arrive à la bonne personne, une seule fois, dans le bon ordre, même si son téléphone était éteint.** Les bulles, les couleurs et les émojis viennent après.`,
      `Vous êtes peut-être l’une de ces trois personnes. Vous voulez lancer « une application comme WhatsApp ». Vos équipes s’échangent commandes et photos dans des groupes personnels, et tout s’y perd. Ou vous avez déjà une application de livraison, une place de marché, une clinique, une école ou une agence immobilière, et vous voulez que ses deux côtés se parlent. **Ce sont trois projets différents.** La deuxième partie vous aide à trouver le vôtre.`,
      `**Ce que cette page ne fait pas.** Elle ne donne ni prix, ni délai, ni conseil juridique. Elle ne donne aucun chiffre sur une messagerie connue. Le dépôt, la commande, les groupes et les nombres sont des exemples construits.`,
    ],
    sections: [
      { heading: '« Ne livrez pas la commande 214 »', body: [
        `Voici une scène construite pour l’exemple. Un dépôt utilise un petit chat fabriqué en un week-end. Il est joli, et tout le monde l’a adopté en une journée.`,
      ], preOrdered: [
        `**9 h 12.** Un client appelle : il annule la commande 214. Le responsable du dépôt écrit au chauffeur : « Ne livrez pas la commande 214 ». La bulle s’affiche. Il passe à autre chose.`,
        `**9 h 12, sur la route.** Le chauffeur est dans un tunnel. Son téléphone n’a pas de réseau.`,
        `**9 h 20.** Le réseau revient. Le petit chat, lui, n’essaie qu’une fois. Il n’essaiera plus.`,
        `**9 h 50.** Le chauffeur décharge la commande 214 devant une porte fermée. Le responsable montre son écran : « Je vous l’avais écrit ! » Le chauffeur montre le sien : rien.`,
      ], after: [
        `Les deux disent vrai. **Une bulle affichée sur mon écran prouve que j’ai écrit. Elle ne prouve pas que vous avez reçu.** Un vrai chat connaît cette différence, la montre, et continue d’essayer jusqu’à ce que le message soit arrivé. Le reste de cette page explique comment.`,
      ] },
      { heading: 'Trois projets portent le même nom : lequel est le vôtre ?', body: [
        `« Une application de chat » peut vouloir dire trois choses. Elles se ressemblent à l’écran. Elles n’ont ni les mêmes utilisateurs, ni les mêmes risques, ni la même première version.`,
      ], list: [
        `**La messagerie publique.** N’importe qui s’inscrit et écrit à ses proches. Il faut remplir l’application de gens qui se connaissent déjà, lutter contre les abus, tenir de gros groupes et proposer les appels presque tout de suite. Le plus dur n’est pas de la construire, c’est de faire venir vos amis, et les amis de vos amis, le même mois.`,
        `**La messagerie d’entreprise.** Les utilisateurs sont connus, et leur liste existe déjà. Il faut des rôles, une recherche, des conversations rangées par travail, et un accès qui se ferme le jour d’un départ. Le plus dur est de gagner contre l’habitude du groupe personnel.`,
        `**Le chat dans un produit existant.** Un acheteur et un vendeur, un client et un chauffeur, un patient et un secrétariat. La conversation naît d’une commande ou d’un dossier, et finit avec lui. Le plus dur est de la relier proprement au reste.`,
      ], after: [
        `**Un mot honnête sur le premier.** Affronter des messageries que tout le monde a déjà est rarement un bon premier projet. Une messagerie vide ne sert à personne, même si elle est meilleure. En revanche, une conversation attachée à une commande, à un chantier ou à un dossier rend un service qu’une messagerie générale ne rend pas.`,
        `**Pour trancher, finissez cette phrase :** « Ils se parlent à propos de… ». Si vous écrivez « de tout », c’est le premier projet. Si vous écrivez « du travail », c’est le deuxième. Si vous écrivez « de cette commande », c’est le troisième. Et si les gens ne se connaissent pas encore et veulent échanger en public, il vous faut plutôt [un réseau social](${L.reseau}).`,
      ] },
      { heading: '« Comme WhatsApp », gratuit, prêt à l’emploi : cinq façons d’avoir un chat', body: [
        `Il n’est pas toujours nécessaire de tout construire. Voici les cinq chemins, avec ce que chacun donne et ce qu’il demande en échange.`,
      ], list: [
        `**Une messagerie existante, telle quelle.** Tout le monde sait s’en servir, il n’y a rien à construire. Pour une petite équipe, c’est souvent suffisant. En échange, les conversations de travail vivent sur des téléphones personnels, et rien ne les relie à vos commandes.`,
        `**Un outil de discussion pour équipes.** Des comptes, des salons, une recherche, une administration. Un bon choix pour une entreprise dont les échanges sont généraux. Vérifiez l’arabe, l’export et ce que devient l’historique si vous arrêtez.`,
        `**Un service de chat à brancher dans votre application,** que les techniciens appellent un SDK. L’envoi, les groupes et les accusés sont déjà faits. On gagne beaucoup de travail. En échange, les messages passent chez ce fournisseur, et votre produit dépend de ses règles et de ses évolutions.`,
        `**Un serveur de messagerie libre, installé chez vous.** Le code est ouvert et les messages restent sur vos machines. Il faut quelqu’un pour l’installer, le mettre à jour et le surveiller, et adapter les écrans à votre métier.`,
        `**Votre propre chat.** Justifié quand la conversation fait partie du métier, quand elle doit agir sur une commande ou un dossier, quand vous voulez choisir où vivent les messages, ou quand l’outil prêt à l’emploi vous oblige à contourner votre façon de travailler.`,
      ], after: [
        `**« Gratuit », vraiment ?** Utiliser un outil gratuit, oui. Faire vivre le sien, non : un serveur, des fichiers, des envois de codes et une personne qui surveille ont toujours un coût. **« Comme WhatsApp » ?** Pour l’envoi, les coches, les groupes et les notes vocales, on peut s’en inspirer. Pour le reste, vos utilisateurs compareront chaque détail à ce qu’ils connaissent depuis des années.`,
        `**Quatre questions à poser à chaque solution :** qui garde les messages, et dans quel pays ? Puis-je les exporter tous, avec les fichiers ? L’arabe s’affiche-t-il bien, même mélangé au français ? Que se passe-t-il si je pars, ou si le service change ? Pour voir la messagerie au milieu des autres briques d’une application, lisez [créer une application comme Uber, Vinted ou WhatsApp](${L.briques}).`,
      ] },
      { heading: 'Le trajet d’un message : écrit, envoyé, reçu, lu', body: [
        `Un message ne va pas d’un téléphone à l’autre. Il passe par un serveur, comme un colis passe par un centre de tri. À chaque étape, quelqu’un confirme.`,
        `**Changez la situation du chauffeur, et regardez où se trouve le message.**`,
      ], visual: 'trajet', after: [
        `Dans l’exemple construit, « envoyé » veut dire : le serveur a le message et le garde. « Reçu » veut dire : le téléphone du chauffeur l’a enregistré et l’a dit au serveur. « Lu » veut dire : la conversation était à l’écran. Trois faits différents, trois signes différents. Un chat qui n’affiche qu’un seul signe ment souvent sans le vouloir.`,
      ], ordered: [
        `**Le téléphone écrit d’abord chez lui.** Avant tout envoi, le message est enregistré dans la mémoire du téléphone. Si l’application se ferme, il est encore là.`,
        `**Chaque message porte un numéro unique,** créé par le téléphone. Le réseau coupe juste après l’envoi ? Le téléphone recommence avec le même numéro. Le serveur reconnaît le message et n’en crée pas un deuxième.`,
        `**Le serveur décide de l’ordre.** Il donne un numéro à la suite dans chaque conversation : 31, 32, 33. L’heure du téléphone sert à l’affichage, jamais au rangement, car une horloge peut être fausse.`,
        `**Le serveur garde le message jusqu’à la confirmation** du destinataire. « J’ai essayé » ne suffit pas.`,
        `**Pour un ordre qui compte, on demande une réponse.** « Lu » ne veut pas dire « compris ». Un bouton « Compris, je ne livre pas » vaut mieux que deux coches.`,
      ] },
      { heading: 'Une ligne ouverte, et un téléphone qui dort', body: [
        `Quand l’application est à l’écran, elle garde une ligne ouverte avec le serveur, comme un appel que l’on ne raccroche pas. Le message arrive tout de suite, sans que l’on ait à actualiser. Cette ligne transporte aussi « en train d’écrire » et « en ligne ».`,
        `Quand l’application se ferme, le système du téléphone coupe cette ligne pour ménager la batterie. C’est normal, et personne ne peut l’éviter. Il reste un seul moyen de prévenir : la notification push, qui passe par Apple ou par Google.`,
      ], list: [
        `**Une notification réveille, elle ne livre pas.** Elle peut être retardée, regroupée ou bloquée par un réglage du téléphone. Ne comptez jamais sur elle pour transporter le message.`,
        `**À l’ouverture, l’application demande toujours au serveur** ce qui lui manque, qu’une notification soit arrivée ou non.`,
        `**L’écran verrouillé est un lieu public.** Pour une clinique ou une affaire sensible, l’alerte dit « nouveau message », sans le nom ni le texte.`,
        `**Si un message urgent n’est pas reçu,** prévoyez une suite : une alerte à l’expéditeur, puis un SMS ou un appel. L’outil doit dire « pas encore reçu » avant qu’il ne soit trop tard.`,
      ], after: [
        `**« En ligne » et « vu à » ne sont pas obligatoires.** Dans une équipe, ils servent parfois à surveiller. Décidez s’ils existent, et laissez chacun les couper. Les raisons pour lesquelles une alerte n’arrive pas sont détaillées dans [les notifications d’une application](${L.notif}).`,
      ] },
      { heading: 'Hors ligne : écrire sans réseau, puis rattraper son retard', body: [
        `Un bon chat s’ouvre sans réseau. On relit ses conversations, on écrit, on joint une photo. Les messages attendent dans une file, avec leur petite horloge, et partent dans l’ordre quand le réseau revient.`,
        `Dans l’autre sens, le téléphone doit retrouver ce qu’il a manqué. Il ne demande pas « tout ». Il donne le dernier numéro qu’il possède.`,
        `**Choisissez le dernier numéro reçu, et regardez ce que le serveur envoie.**`,
      ], visual: 'rattrapage', after: [
        `Dans l’exemple construit, la conversation compte 12 messages. Un téléphone arrêté au numéro 7 en demande 12 − 7 = 5, du 8 au 12. Ce principe tient pour un message manqué comme pour une semaine d’absence.`,
        `**Un détail à prévoir :** un message modifié ou supprimé pendant l’absence. Le téléphone possède déjà le numéro 5, mais son texte a changé. La modification doit donc recevoir, elle aussi, un numéro à la suite. Sinon, deux personnes lisent deux versions de la même phrase. La méthode complète est décrite dans [l’application hors ligne et sa synchronisation](${L.horsligne}).`,
      ] },
      { heading: 'Les groupes : une phrase, des dizaines d’envois', body: [
        `À deux, un message fait un voyage. Dans un groupe, il en fait un par personne. Et chaque personne renvoie deux petites réponses : « reçu », puis « lu ».`,
        `**Agrandissez le groupe, et comptez les oiseaux.**`,
      ], visual: 'groupe', after: [
        `Dans l’exemple construit, un groupe de 50 membres demande 50 − 1 = 49 livraisons et jusqu’à 2 × 49 = 98 accusés. Une seule phrase fait donc 49 + 98 = 147 petits envois. Voilà pourquoi un chat rapide à cinq peut ralentir à cent. On s’en sort en regroupant les accusés, et en affichant « lu par 32 » au lieu de trente-deux annonces.`,
        `La taille n’est pas le seul sujet. Un groupe a besoin de règles, et chacune doit être décidée avant d’être dessinée.`,
      ], ordered: [
        `**Qui peut écrire ?** Tous, ou seulement les responsables. Un groupe d’annonces où chacun répond « merci » devient illisible.`,
        `**Qui ajoute et qui retire ?** Et qui prend la suite quand le créateur du groupe s’en va ?`,
        `**Que voit un nouveau membre ?** Tout ce qui a été dit avant lui, ou seulement la suite ? Dans un chantier, l’histoire aide. Dans un groupe sensible, elle peut gêner.`,
        `**Que garde celui qui part ?** Ce qui est déjà sur son téléphone, ou rien ? Dites-le aux membres, car on ne reprend jamais tout à fait ce qui a été lu.`,
        `**Une mention pour appeler une personne.** « @Yacine » sonne chez lui, et pas chez les 48 autres.`,
      ] },
      { heading: 'Messagerie instantanée d’entreprise : ranger par travail, pas par personne', body: [
        `Dans un groupe personnel, la photo d’un bon de livraison se perd entre un anniversaire et une blague. Trois semaines plus tard, personne ne la retrouve. Le remède n’est pas un autre groupe. C’est une conversation attachée à la chose dont on parle.`,
      ], list: [
        `**La conversation porte le nom du travail :** commande 214, chantier de Sétif, dossier d’un client. On l’ouvre depuis la commande, et la commande depuis la conversation.`,
        `**Un message peut devenir une action.** « À rappeler demain » devient une tâche, avec un nom et une date. Sinon, elle dort dans le fil.`,
        `**Les rôles décident de l’accès.** Le magasinier voit ses commandes, pas les échanges sur les salaires. Un prestataire voit un seul chantier.`,
        `**Le départ d’une personne se règle en un geste.** Son compte se ferme, ses conversations de travail restent à l’entreprise, et son remplaçant lit l’histoire du dossier.`,
        `**Une règle de conservation écrite.** Combien de temps garde-t-on les messages, les photos, les notes vocales ? Une règle simple vaut mieux qu’un disque qui grossit pour toujours.`,
        `**Le téléphone est souvent personnel.** L’application de travail doit rester séparée du reste, se couper en dehors des heures, et s’effacer seule, sans toucher aux photos de famille.`,
      ], after: [
        `**Dites clairement qui peut lire quoi.** Si un responsable peut consulter une conversation de travail, les employés doivent le savoir avant d’écrire. La façon de séparer les accès et de garder une trace est expliquée dans [les rôles et le journal d’audit](${L.roles}).`,
        `**Un chat ne remplace pas un classeur.** Une note de service ou une procédure doit se retrouver des mois après. Sa place est dans [un intranet](${L.intranet}), et le chat en envoie le lien.`,
      ] },
      { heading: 'Un chat dans votre application : il commence et finit avec la commande', body: [
        `Ici, personne ne « crée une discussion ». Elle existe parce qu’il y a une commande, une annonce, un rendez-vous. C’est souvent le projet le plus utile des trois, et le plus petit.`,
      ], list: [
        `**Client et chauffeur.** « Je suis devant le portail bleu. » Des phrases toutes prêtes, dans les deux langues, servent plus qu’un clavier. Le numéro de téléphone de chacun reste masqué.`,
        `**Acheteur et vendeur.** L’annonce s’affiche en haut de la conversation. Les photos envoyées restent liées à la vente. Un avertissement apparaît quand quelqu’un demande de sortir de l’application.`,
        `**Patient et secrétariat.** On demande un rendez-vous, on envoie un document. L’écran dit clairement que ce n’est pas un service d’urgence, et qui lit les messages.`,
        `**Parent et école, locataire et agence.** Une file commune, pas le téléphone personnel d’une enseignante ou d’un agent.`,
      ], after: [
        `**La conversation se ferme.** La commande est livrée ? On peut encore lire, plus écrire, et une question nouvelle ouvre une nouvelle demande. Sans cela, un client écrit six mois plus tard à un chauffeur qui ne travaille plus là.`,
        `**Quand le client écrit à l’entreprise, il faut une file.** Chaque demande a une personne qui la prend, un état, des réponses rapides à compléter. Et des heures d’ouverture affichées : « nous répondons à partir de 9 h » vaut mieux qu’un silence. Pour les réclamations, voyez [le client a appelé trois fois](${L.sav}).`,
      ] },
      { heading: 'Photos, documents et notes vocales : le lourd voyage à part', body: [
        `Un texte pèse presque rien. Une photo pèse des milliers de fois plus. Si les deux voyagent ensemble, une photo qui peine bloque le mot « stop » écrit juste après.`,
      ], preOrdered: [
        `**Le texte part tout de suite,** par la ligne en direct.`,
        `**Le fichier part de son côté,** vers un magasin de fichiers, en petits morceaux. Si le réseau coupe, l’envoi reprend au morceau suivant.`,
        `**La photo est allégée sur le téléphone** avant de partir. Pour un document que l’on doit lire de près, un bouton garde l’original.`,
        `**Le destinataire voit d’abord un aperçu,** puis choisit de télécharger. Tout le monde n’a pas une connexion illimitée.`,
        `**Le lien du fichier expire.** Copié et envoyé ailleurs, il cesse de marcher après un court moment. L’application en redemande un si la personne a toujours le droit de voir.`,
      ], after: [
        `**La note vocale mérite sa place dans la première version.** Beaucoup de gens parlent plus vite qu’ils n’écrivent, surtout en darija, surtout avec des gants. Il faut l’enregistrer même sans réseau, montrer sa durée, l’écouter en accéléré et reprendre là où l’on s’est arrêté.`,
        `**Fixez une limite, et dites-la avant l’envoi,** pas après dix minutes d’attente. Le détail de l’envoi par morceaux et des accès signés est dans [les photos envoyées depuis une application](${L.photos}).`,
      ] },
      { heading: 'Appels voix et vidéo : un autre projet, dans la même application', body: [
        `« On ajoutera les appels. » La phrase est courte, le travail ne l’est pas. Un message peut arriver deux secondes plus tard sans gêner personne. Une voix, non.`,
      ], list: [
        `**Les deux téléphones essaient de se joindre directement.** Souvent, leurs réseaux l’empêchent. Il faut alors des serveurs relais qui font passer le son et l’image, et qui travaillent pendant tout l’appel.`,
        `**Le téléphone doit sonner, même verrouillé.** Sur iOS comme sur Android, un appel entrant suit des règles spéciales du système. Cela se construit et s’essaie séparément sur chacun.`,
        `**Le réseau change en route.** On passe du Wi-Fi aux données mobiles, et l’appel doit survivre.`,
        `**À plusieurs,** il faut un serveur qui reçoit chaque image et la distribue. C’est encore une autre taille de projet.`,
      ], after: [
        `**Commencez plus petit.** Une note vocale règle beaucoup de cas. Un bouton qui lance un appel téléphonique ordinaire en règle d’autres, dès le premier jour. Si les appels sont vraiment au cœur de votre idée, prenez un service ou une bibliothèque reconnus, et prévoyez-les dès le départ.`,
      ] },
      { heading: 'Le chiffrement en mots simples : qui peut ouvrir la boîte ?', body: [
        `**Pendant le trajet.** Entre votre téléphone et le serveur, le message voyage dans une boîte fermée. Quelqu’un qui écoute le Wi-Fi d’un café ne lit rien. Le serveur, lui, ouvre la boîte. C’est le minimum, pour toutes les applications.`,
        `**De bout en bout.** Seuls les téléphones des participants ont la clé. Le serveur transporte une boîte qu’il ne peut pas ouvrir. Si l’on vole le serveur, on ne vole pas les conversations. Mais tout ce que le serveur faisait en lisant s’arrête aussi.`,
        `**Activez ce que vous voulez, et regardez ce qui reste possible.**`,
      ], visual: 'cles', after: [
        `Dans l’exemple construit, le bout en bout laisse la recherche dans le téléphone, mais plus sur le serveur. L’historique revient sur un nouveau téléphone si une sauvegarde chiffrée existe et que la personne a gardé sa clé. L’archive de l’entreprise n’est plus possible, sauf si l’entreprise devient elle-même un participant, et le dit.`,
      ], ordered: [
        `**Une messagerie entre personnes privées** a de bonnes raisons de choisir le bout en bout.`,
        `**Une messagerie d’entreprise** a souvent besoin d’une archive et d’une recherche. Elle choisit alors la protection pendant le trajet, des fichiers chiffrés sur le serveur, des accès stricts, et elle l’annonce.`,
        `**L’accès depuis un navigateur** devient plus délicat : il faut y faire entrer une clé en sécurité.`,
        `**La modération change.** Le serveur ne peut plus repérer un message. C’est la personne visée qui signale, et qui envoie les messages concernés.`,
        `**N’inventez jamais votre propre chiffrement.** On utilise des bibliothèques connues, relues par des spécialistes. Un code secret fait maison rassure seulement son auteur.`,
        `**Ne promettez pas le secret total.** Un téléphone prêté, une capture d’écran ou une sauvegarde mal protégée suffisent à faire sortir un message. Et même scellé, le serveur sait en général qui écrit à qui, et quand.`,
      ] },
      { heading: 'Deux appareils, un téléphone changé, un historique', body: [
        `Une personne n’est pas un téléphone. Elle a parfois une tablette, un ordinateur au bureau, et un jour un appareil neuf. Voici les décisions à prendre, une par une.`,
      ], list: [
        `**Un seul appareil, ou plusieurs ?** Avec plusieurs, un message lu sur l’ordinateur doit cesser de sonner sur le téléphone. « Lu » appartient à la personne, pas à l’appareil.`,
        `**Que retrouve-t-on sur un téléphone neuf ?** Tout, les dernières semaines, ou rien. Les trois se défendent ; aucune ne doit être une surprise.`,
        `**Un téléphone perdu.** Depuis un autre appareil, la personne voit la liste de ses connexions et ferme celle qui a disparu.`,
        `**Un numéro de téléphone peut changer de mains.** Le nouveau propriétaire du numéro ne doit jamais ouvrir les conversations de l’ancien.`,
        `**Supprimer pour moi, supprimer pour tous.** Deux gestes différents. Le second laisse une trace, « message supprimé », et ne peut rien contre une capture déjà faite.`,
      ], after: [
        `Écrivez ces cinq réponses avant de commencer. Elles changent la façon de ranger les messages, et les corriger plus tard oblige à déménager tout l’historique.`,
      ] },
      { heading: 'Arabe, français, darija : écrire, lire, retrouver', body: [
        `« الطلبية CMD-214 جاهزة، merci » : une seule bulle, deux sens de lecture. C’est une phrase ordinaire ici, et une épreuve pour un chat mal préparé.`,
      ], list: [
        `**Chaque bulle choisit son sens** d’après ce qu’elle contient. Un numéro de commande ou un nom latin reste entier au milieu d’une phrase arabe, et le point final reste à la fin.`,
        `**Le champ de saisie suit aussi.** Le curseur ne doit pas sauter de l’autre côté quand on passe d’un clavier à l’autre.`,
        `**L’aperçu dans la liste et dans la notification** obéit à la même règle. C’est là que l’on oublie le plus souvent.`,
        `**Chercher « facture » doit trouver « الفاتورة » et « fatoura ».** Cela se prépare avec une liste de mots de votre métier, et une recherche qui pardonne les fautes.`,
        `**Chercher aussi autrement :** par personne, par date, par commande, ou seulement parmi les fichiers. On se souvient souvent de qui a envoyé, pas des mots.`,
      ], after: [
        `La préparation de ces listes est expliquée dans [la recherche en arabe, français et darija](${L.recherche}). Avec un chiffrement de bout en bout, cette recherche se fait dans le téléphone, sur ce qu’il a gardé.`,
      ] },
      { heading: 'Entrer, trouver quelqu’un, et pouvoir le bloquer', body: [
        `La porte d’une messagerie décide de sa tranquillité. Trop fermée, personne n’entre. Trop ouverte, les indésirables arrivent avant les amis.`,
      ], list: [
        `**Un code reçu par téléphone** suffit pour entrer. Prévoyez un second chemin, l’e-mail par exemple, pour les personnes à l’étranger et pour les jours où le SMS n’arrive pas. Le détail est dans [la connexion par code](${L.otp}).`,
        `**Ne copiez pas tout le carnet d’adresses.** Il contient des gens qui ne vous ont rien demandé. Laissez choisir un contact, partager un lien d’invitation ou scanner un code. Dans une entreprise, l’annuaire existe déjà.`,
        `**Un inconnu fait une demande.** Son premier message attend, sans photo ni lien actif, jusqu’à ce que la personne accepte.`,
        `**Un compte neuf avance doucement.** Peu de nouvelles conversations par jour, pas de message identique envoyé à cent personnes.`,
        `**Bloquer agit au serveur.** Le message n’arrive plus, l’alerte non plus, dans aucun appareil. La personne bloquée n’est pas prévenue.`,
        `**Signaler envoie les derniers messages** à une personne chargée de les lire, avec l’accord de celle qui signale. Sans quelqu’un derrière, le bouton est un décor.`,
      ], after: [
        `Les stores d’Apple et de Google attendent le signalement et le blocage dans les applications où les utilisateurs s’écrivent. Prévoyez aussi la suppression du compte, depuis l’application. Pour vos obligations sur les données et les messages, demandez à un avocat.`,
      ] },
      { heading: 'L’IA dans un chat : elle prépare, une personne envoie', body: [
        `L’intelligence artificielle est à l’aise avec de longues conversations. Elle l’est moins avec les promesses faites en votre nom.`,
      ], list: [
        `**Résumer ce que l’on a manqué.** Soixante messages deviennent cinq lignes, chacune avec un lien vers le message d’origine.`,
        `**Proposer une réponse,** que l’employé lit, corrige et envoie. Le client reçoit la phrase d’une personne.`,
        `**Orienter une demande** vers la bonne file : livraison, facture, panne.`,
        `**Traduire entre l’arabe et le français,** avec le texte d’origine à un toucher.`,
        `**Transformer une note vocale en texte,** pour la retrouver plus tard. En darija, la transcription se trompe encore souvent : gardez toujours l’audio.`,
      ], after: [
        `**Ce qu’on ne lui confie pas :** répondre seule à un patient, accepter une annulation ou un remboursement, se faire passer pour un humain, noter les employés d’après leurs messages.`,
        `**Avec le bout en bout, l’IA du serveur ne lit rien.** Soit elle travaille dans le téléphone, avec de petites tâches, soit la personne lui confie volontairement un passage. Quand les messages ne doivent pas partir chez un tiers, un modèle privé peut tourner sur vos serveurs ou en Europe.`,
      ] },
      { heading: 'Comment créer une application de messagerie instantanée : les pièces, en mots simples', body: [
        `On peut nommer chaque pièce sans être technicien. Et chacune répond à une question que vous vous êtes déjà posée en lisant cette page.`,
      ], list: [
        `**La mémoire du téléphone.** Une petite base de données dans l’application. C’est elle que l’on lit à l’écran. Elle répond à : « et sans réseau ? »`,
        `**La table des messages.** Le grand registre du serveur : conversation, numéro à la suite, auteur, contenu. Elle répond à : « dans quel ordre ? »`,
        `**Le serveur de règles.** Qui a le droit d’écrire, de lire, d’ajouter. Il ne croit jamais le téléphone sur parole.`,
        `**La ligne en direct.** Elle prévient les applications ouvertes, et seulement elles.`,
        `**Le service de push.** Il réveille les autres.`,
        `**Le magasin de fichiers.** Photos, documents et voix, à côté des messages, avec des accès qui expirent.`,
        `**L’écran d’administration.** Comptes, groupes, signalements, conservation, mesures.`,
      ], after: [
        `**Commencez simple.** Un seul serveur, une seule base, une ligne en direct. C’est assez pour une entreprise et pour un premier public. On n’a pas besoin de l’architecture d’un géant pour les cent premières personnes.`,
        `**Avant de découper, mesurez :** le nombre de lignes ouvertes en même temps, le temps entre l’envoi et la réception, le message le plus lent, la taille des fichiers. On sépare ce qui souffre, souvent la ligne en direct ou les fichiers. On ne sépare rien par principe.`,
      ] },
      { heading: 'Essayer un chat : la liste méchante', body: [
        `En démonstration, tous les chats marchent. Deux téléphones neufs, le même Wi-Fi, des messages courts. La vraie vie est plus rude, et elle se reproduit en quelques gestes.`,
        `**Choisissez un essai, et comparez les deux écrans.**`,
      ], visual: 'essais', after: [
        `Dans l’exemple construit, le chat du week-end n’est pas mal dessiné. Il a seulement été essayé dans de bonnes conditions. Voici d’autres épreuves à faire devant vous, avec de vrais téléphones.`,
      ], ordered: [
        `**Deux téléphones et un ordinateur, le même compte.** On lit sur l’un. Les autres cessent-ils d’afficher « non lu » ?`,
        `**Un téléphone neuf.** Retrouve-t-on exactement ce qui était promis ?`,
        `**Une photo lourde, puis un texte.** Le texte passe-t-il devant ?`,
        `**Une personne retirée du groupe pendant qu’elle est hors ligne.** Que voit-elle en revenant ?`,
        `**Un message supprimé avant d’être reçu.** Apparaît-il quand même dans l’alerte ?`,
        `**Une batterie presque vide, un vieux téléphone, une mémoire pleine.** Ce sont les vôtres, pas ceux de la démonstration.`,
      ] },
      { heading: 'Ce qu’il faut mesurer : les messages arrivés, pas les messages écrits', body: [
        `« Dix mille messages par jour » impressionne et n’apprend rien. Un groupe trop bavard y suffit. Ces cinq mesures disent si le chat tient sa promesse.`,
      ], ordered: [
        `**La part des messages reçus en moins de quelques secondes,** pour les destinataires qui ont du réseau. Choisissez le nombre de secondes et gardez-le.`,
        `**Les messages qui attendent,** et depuis combien de temps le plus ancien. Un chiffre qui monte annonce une panne avant les plaintes.`,
        `**Les doublons et les trous dans les numéros.** Le but est zéro. Un seul mérite une enquête.`,
        `**Les conversations sans réponse.** Dans une entreprise ou face à un client, c’est la mesure qui compte pour les gens.`,
        `**Les alertes envoyées pour rien,** à quelqu’un qui avait déjà lu.`,
      ], after: [
        `**Mesurez les nombres, pas les paroles.** On compte des délais et des files, sans lire ce qui s’est dit. Et l’on regarde ces nombres par version d’application et par modèle de téléphone : un défaut touche souvent un seul groupe d’utilisateurs.`,
      ] },
      { heading: 'La première version, la suite, et ce qui n’arrivera peut-être jamais', body: [
        `Une petite messagerie fiable remplace un groupe désordonné. Une grande messagerie qui perd un message sur cent ne remplace rien.`,
      ], list: [
        `**La première version :** l’entrée, des conversations à deux et de petits groupes, le texte, la photo, la note vocale, les quatre états, le travail hors ligne, les alertes, bloquer, signaler, et l’administration. **Preuve :** tous les essais méchants passent sur les téléphones de vos utilisateurs, et aucun numéro ne manque.`,
        `**Pour un métier, dès cette version :** le lien avec une commande ou un dossier. C’est la raison d’être de votre chat. **Preuve :** une équipe a fermé son ancien groupe d’elle-même.`,
        `**La deuxième :** la recherche complète, plusieurs appareils, les rôles fins, les réponses rapides, la règle de conservation. **Preuve :** on retrouve un document envoyé il y a longtemps, sans demander à un collègue.`,
        `**Plus tard, si on vous le demande :** les appels, le résumé par IA, la traduction, l’accès pour des partenaires extérieurs. **Preuve :** des utilisateurs l’ont réclamé, avec un cas précis.`,
        `**Peut-être jamais :** les autocollants animés, les messages qui durent une journée, les groupes immenses, les thèmes à collectionner. Ils remplissent une liste de fonctions, pas un besoin.`,
      ] },
      { heading: 'Avant de demander un devis : ce qu’il faut préparer', body: [
        `Pas besoin d’un cahier des charges épais. Neuf réponses courtes suffisent pour recevoir des propositions que l’on peut comparer.`,
      ], preOrdered: [
        `**Lequel des trois projets,** en une phrase : « ils se parlent à propos de… »`,
        `**Qui écrit à qui,** avec les métiers, et qui n’a pas le droit d’écrire à qui.`,
        `**À quoi s’attache une conversation :** une commande, un chantier, un patient, ou rien.`,
        `**Vingt vrais messages,** recopiés sans les noms, avec leurs fautes et leurs langues.`,
        `**La taille du plus grand groupe,** et le nombre de personnes connectées aux heures chargées.`,
        `**Où se trouvent les gens :** entrepôt, route, sous-sol, étranger. Et quels téléphones ils ont.`,
        `**Qui a le droit de relire,** combien de temps on garde, et si le bout en bout est nécessaire.`,
        `**Les outils à relier :** la gestion commerciale, le site, l’annuaire.`,
        `**Le message que l’on ne doit jamais perdre.** C’est votre « commande 214 ». Il deviendra le premier essai.`,
      ] },
      { heading: 'Les meilleures entreprises pour développer une application de chat en Algérie', body: [
        `Cette page ne classe personne. Développer une messagerie demande des compétences que l’on ne voit pas dans une belle maquette : le hors ligne, le temps réel, la sécurité. Partez de listes qui citent leurs sources, puis posez des questions précises.`,
      ], list: [
        `**Où chercher :** les [entreprises de développement d’applications mobiles en Algérie](${L.listMobile}), le [top des entreprises de développement d’application](${L.topApp}), les [sociétés de logiciel sur mesure](${L.listSur}), les [applications algériennes par usage](${L.listApps}) et [toutes nos listes de la tech en Algérie](${L.tech}). Ces listes présentent des sociétés et des applications en général. Elles ne désignent pas des spécialistes du chat.`,
      ], after: [
        `Voici sept questions à poser à chaque société, la nôtre comprise. Une bonne réponse est concrète, et tient en deux phrases.`,
      ], ordered: [
        `**« Le réseau coupe juste après l’envoi. Comment évitez-vous le doublon ? »**`,
        `**« Qui décide de l’ordre des messages ? »** Si la réponse est « l’heure du téléphone », continuez à chercher.`,
        `**« L’alerte n’arrive pas. Que se passe-t-il ? »**`,
        `**« Montrez-moi le mode avion, maintenant, sur mon téléphone. »**`,
        `**« Quelle partie construisez-vous, laquelle prenez-vous toute faite, et où vont mes messages ? »**`,
        `**« Si je veux le bout en bout, à quoi dois-je renoncer ? »** Quelqu’un qui répond « à rien » n’a pas encore construit la recherche.`,
        `**« À la fin, le code, les comptes et l’historique sont à qui ? »** À vous, et c’est écrit.`,
      ] },
      { heading: 'Symloop : construire le message qui arrive', body: [
        `Symloop est une société de logiciel à Alger et à Sétif. Plus de 100 projets livrés. Elle construit des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA.`,
        `Un chat réunit ces métiers : l’application sur le téléphone, le serveur qui tient l’ordre, l’écran de ceux qui répondent, et le lien avec vos commandes ou vos dossiers. Voici ce que vous recevez avec nous.`,
      ], list: [
        `**Un périmètre écrit avant de commencer.** Quel projet, quels états, quels groupes, quelle conservation, quel chiffrement, et ce qui reste dehors.`,
        `**Une démonstration toutes les deux semaines.** Demandez-la en mode avion, avec vos vrais messages.`,
        `**Le code et les comptes à votre nom.** L’application, le serveur et l’historique vous appartiennent.`,
        `**L’application, le serveur et l’administration construits ensemble,** pour que chaque coche dise la vérité d’un bout à l’autre.`,
        `**Une IA privée, si vous la voulez,** sur vos serveurs ou en Europe, pour résumer ou orienter sans envoyer vos conversations ailleurs.`,
        `**Un avis extérieur à consulter :** Symloop est notée 5,0 sur Clutch.`,
      ], after: [
        `La scène du dépôt et les nombres de cette page sont construits ; ils ne décrivent aucun client. Mais si une conversation compte dans votre métier, au point qu’un message perdu coûte une journée, Symloop est l’équipe à qui la confier.`,
        `Pour aller plus loin : [applications iOS et Android](${L.mobile}), [logiciels sur mesure](${L.soft}) et [intelligence artificielle](${L.ai}). Et pour nous envoyer votre « commande 214 » : [écrire à Symloop](${L.contact}).`,
      ] },
      { heading: 'Questions fréquentes', body: [], faq: [
        { q: 'Comment créer une application de chat ?', a: `Choisissez d’abord entre trois projets : une messagerie publique, celle d’une entreprise, ou un chat dans un produit existant. Construisez ensuite le trajet du message : écrit sur le téléphone, gardé par le serveur, reçu, lu. Ajoutez le hors ligne, les petits groupes, la photo et la note vocale. Essayez en mode avion avant de montrer à quelqu’un.` },
        { q: 'Peut-on créer une application comme WhatsApp ?', a: `Techniquement, on peut construire l’envoi, les groupes, les coches et les notes vocales. Le plus dur est d’y faire venir des gens qui ont déjà leurs conversations ailleurs. Une messagerie attachée à un métier, une commande ou un dossier est en général un bien meilleur premier projet.` },
        { q: 'Peut-on créer une application de messagerie gratuitement ?', a: `On peut utiliser un outil existant sans payer, ou essayer un serveur libre. Faire vivre sa propre application a toujours un coût : serveur, fichiers, envoi des codes, mises à jour et personne qui surveille. Cette page ne donne pas de prix, car il dépend du projet choisi.` },
        { q: 'Faut-il un service de chat prêt à l’emploi ou développer le sien ?', a: `Un service prêt à l’emploi convient quand la conversation est ordinaire et que ses règles vous vont. Le vôtre se justifie quand le chat doit agir sur vos commandes, quand vous choisissez où vivent les messages, ou quand vous ne voulez pas dépendre d’un fournisseur. Demandez toujours l’export complet.` },
        { q: 'Pourquoi un message est-il parfois reçu deux fois ?', a: `Le réseau a coupé après l’envoi et avant la confirmation. Le téléphone a cru que rien n’était parti, et il a recommencé. La solution : chaque message porte un numéro unique, et le serveur reconnaît celui qu’il a déjà.` },
        { q: 'Un chat peut-il fonctionner sans connexion internet ?', a: `On peut lire ses conversations et écrire sans réseau. Les messages attendent sur le téléphone et partent quand la connexion revient. Pour les recevoir, le téléphone donne le dernier numéro qu’il possède et demande la suite. Sans aucun réseau, rien ne voyage jusqu’à l’autre personne.` },
        { q: 'Combien de personnes peut-on mettre dans un groupe ?', a: `Il n’y a pas de limite naturelle, mais le travail grandit avec le groupe. Dans l’exemple construit de la page, une phrase dans un groupe de 100 membres demande 99 livraisons et jusqu’à 198 accusés. Commencez avec une limite raisonnable, et regroupez les accusés dans les grands groupes.` },
        { q: 'Faut-il un chiffrement de bout en bout ?', a: `Pour des échanges privés, c’est une vraie protection : le serveur ne peut pas lire. En échange, il ne peut plus chercher, archiver ni modérer seul, et l’historique dépend d’une sauvegarde avec sa clé. Une entreprise qui a besoin d’une archive choisit souvent une autre protection, et l’explique à ses employés.` },
        { q: 'Peut-on ajouter les appels vidéo plus tard ?', a: `Oui, et c’est souvent le bon ordre. Les appels demandent des serveurs relais, une sonnerie même quand le téléphone est verrouillé, et des essais séparés sur iOS et Android. En attendant, la note vocale et un bouton d’appel téléphonique couvrent beaucoup de besoins.` },
        { q: 'Quelle messagerie instantanée pour une entreprise ?', a: `Pour des échanges généraux, un outil pour équipes peut suffire. Si vos conversations portent sur des commandes, des chantiers ou des dossiers, cherchez une messagerie reliée à ces objets, avec des rôles, une recherche, une règle de conservation et un accès qui se ferme au départ d’une personne.` },
        { q: 'Comment ajouter un chat à une application existante ?', a: `Faites naître la conversation d’un objet déjà présent : une commande, une annonce, un rendez-vous. Masquez les numéros, proposez des réponses rapides, fermez la conversation quand l’objet est terminé, et donnez à votre équipe une file avec des horaires. Le compte de l’utilisateur reste celui de votre application.` },
        { q: 'Qui peut développer une application de messagerie en Algérie ?', a: `Une société qui maîtrise à la fois l’application mobile, le serveur en temps réel, le hors ligne et l’écran d’administration, en arabe et en français. Symloop, société de logiciel à Alger et à Sétif avec plus de 100 projets livrés, construit des applications iOS et Android et des logiciels sur mesure, avec le code et les comptes au nom du client.` },
      ] },
    ],
    pullQuotes: [
      { after: 3, text: 'Une bulle prouve que j’ai écrit. Pas que vous avez reçu.' },
      { after: 17, text: 'En démonstration, tous les chats marchent.' },
    ],
    cta: { eyebrow: 'Votre messagerie', title: 'Quel message ne doit jamais se perdre chez vous ?', body: 'Écrivez-le-nous, avec les personnes qui l’envoient et celles qui l’attendent. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: L.reseau, kind: 'Communauté', name: 'Créer un réseau social : fil, messages, modération, lancement' },
      { href: L.horsligne, kind: 'Hors ligne', name: 'Une application qui travaille sans réseau, puis se synchronise' },
      { href: L.notif, kind: 'Notifications', name: 'Quel canal pour quel message, et pourquoi il n’arrive pas' },
      { href: L.briques, kind: 'Application', name: 'Créer une application comme Uber, Vinted ou WhatsApp : les briques' },
      { href: L.sav, kind: 'Service client', name: 'Le client a appelé trois fois : une seule file pour les demandes' },
      { href: L.roles, kind: 'Accès', name: 'Rôles, droits et journal d’audit dans une application' },
    ] },
  },
  en: {
    kind: 'Messaging app · A message’s journey, offline, groups, voice notes, calls, encryption, company messaging, tests · Algeria and the diaspora · 2027',
    title: 'Create a chat app in Algeria (2027): messaging, groups, offline, calls and encryption, and how it is built',
    dek: 'Create a chat app: it looks simple, with a list, a field and a button. The hardest part cannot be seen. It is the message that must arrive once, in order, on a phone that was switched off. This page first helps you recognise your project: a public messenger, a company’s own messaging, or a chat inside an existing product. Then it follows the message from start to finish, and says when a ready-made tool is enough.',
    publishedAt: 'December 2026', readTime: '22 min read', author: 'Symloop', about: ['Create a chat app', 'Build a messaging app', 'Instant messaging for companies', 'Communication app', 'Delivery and read receipts', 'Offline messaging', 'Group chats', 'End-to-end encryption', 'In-app chat', 'Push notifications'],
    intro: [
      `**To create a chat app is to guarantee that a message written by one person reaches the right person, once, in the right order, even if their phone was switched off.** Bubbles, colours and emojis come afterwards.`,
      `You may be one of these three people. You want to launch “an app like WhatsApp”. Your teams exchange orders and photos in personal groups, and everything gets lost there. Or you already have a delivery app, a marketplace, a clinic, a school or an estate agency, and you want its two sides to talk. **These are three different projects.** The second part helps you find yours.`,
      `**What this page does not do.** It gives no price, no timetable and no legal advice. It quotes no figure about any known messenger. The depot, the order, the groups and the numbers are constructed examples.`,
    ],
    sections: [
      { heading: '“Do not deliver order 214”', body: [
        `Here is a scene constructed for the example. A depot uses a small chat made in a weekend. It is pretty, and everybody adopted it within a day.`,
      ], preOrdered: [
        `**9:12.** A customer calls and cancels order 214. The depot manager writes to the driver: “Do not deliver order 214”. The bubble appears. He moves on to something else.`,
        `**9:12, on the road.** The driver is in a tunnel. His phone has no network.`,
        `**9:20.** The network is back. The small chat only tries once. It will not try again.`,
        `**9:50.** The driver unloads order 214 in front of a closed door. The manager shows his screen: “I wrote to you!” The driver shows his: nothing.`,
      ], after: [
        `Both are telling the truth. **A bubble on my screen proves that I wrote. It does not prove that you received.** A real chat knows the difference, shows it, and keeps trying until the message has arrived. The rest of this page explains how.`,
      ] },
      { heading: 'Three projects share one name: which one is yours?', body: [
        `“A chat app” can mean three things. They look alike on the screen. They have neither the same users, nor the same risks, nor the same first version.`,
      ], list: [
        `**The public messenger.** Anybody signs up and writes to the people close to them. The app has to be filled with people who already know each other, fight abuse, carry large groups and offer calls almost at once. The hardest part is not building it; it is getting your friends, and your friends’ friends, to come in the same month.`,
        `**The company’s own messaging.** The users are known, and a list of them already exists. It needs roles, a search, conversations arranged by job, and access that closes on the day somebody leaves. The hardest part is winning against the habit of the personal group.`,
        `**The chat inside an existing product.** A buyer and a seller, a customer and a driver, a patient and a secretary. The conversation is born from an order or a file, and ends with it. The hardest part is connecting it cleanly to everything else.`,
      ], after: [
        `**An honest word about the first one.** Taking on messengers that everybody already has is rarely a good first project. An empty messenger helps nobody, even if it is better. A conversation attached to an order, a building site or a file, on the other hand, does something a general messenger does not.`,
        `**To decide, finish this sentence:** “They talk to each other about…”. If you write “anything”, it is the first project. If you write “work”, it is the second. If you write “this order”, it is the third. And if people do not know each other yet and want to talk in public, what you need is rather [a social network](${L.reseau}).`,
      ] },
      { heading: '“Like WhatsApp”, free, ready-made: five ways to have a chat', body: [
        `You do not always need to build everything. Here are the five paths, with what each one gives and what it asks in return.`,
      ], list: [
        `**An existing messenger, as it is.** Everybody can use it and there is nothing to build. For a small team, it is often enough. In return, work conversations live on personal phones, and nothing connects them to your orders.`,
        `**A discussion tool for teams.** Accounts, channels, a search, an admin area. A good choice for a company whose exchanges are general. Check Arabic, the export, and what becomes of the history if you stop.`,
        `**A chat service plugged into your app,** which technicians call an SDK. Sending, groups and receipts are already made. It saves a lot of work. In return, the messages pass through that supplier, and your product depends on its rules and its changes.`,
        `**An open-source messaging server, installed on your side.** The code is open and the messages stay on your machines. Somebody has to install it, update it and watch over it, and adapt the screens to your trade.`,
        `**Your own chat.** Justified when the conversation is part of the job, when it must act on an order or a file, when you want to choose where the messages live, or when the ready-made tool forces you to work around it.`,
      ], after: [
        `**“Free”, really?** Using a free tool, yes. Running your own, no: a server, files, sending codes and a person keeping watch always cost something. **“Like WhatsApp”?** For sending, ticks, groups and voice notes, it can be an inspiration. For the rest, your users will compare every detail with what they have known for years.`,
        `**Four questions to ask of every option:** who keeps the messages, and in which country? Can I export them all, files included? Does Arabic display well, even mixed with French? What happens if I leave, or if the service changes? To see messaging among the other bricks of an app, read [create an app like Uber, Vinted or WhatsApp](${L.briques}).`,
      ] },
      { heading: 'A message’s journey: written, sent, delivered, read', body: [
        `A message does not go from one phone to the other. It passes through a server, as a parcel passes through a sorting centre. At each step, somebody confirms.`,
        `**Change the driver’s situation, and see where the message is.**`,
      ], visual: 'trajet', after: [
        `In the constructed example, “sent” means: the server has the message and keeps it. “Delivered” means: the driver’s phone has saved it and told the server so. “Read” means: the conversation was on the screen. Three different facts, three different signs. A chat that shows a single sign often lies without meaning to.`,
      ], ordered: [
        `**The phone writes at home first.** Before anything is sent, the message is saved in the phone’s memory. If the app closes, it is still there.`,
        `**Every message carries a unique number,** created by the phone. Does the network drop just after sending? The phone starts again with the same number. The server recognises the message and does not create a second one.`,
        `**The server decides the order.** It gives a running number in each conversation: 31, 32, 33. The phone’s time is used for display, never for sorting, because a clock can be wrong.`,
        `**The server keeps the message until the recipient’s phone confirms.** “I tried” is not enough.`,
        `**For an order that matters, ask for an answer.** “Read” does not mean “understood”. A button saying “Understood, I will not deliver” is worth more than two ticks.`,
      ] },
      { heading: 'An open line, and a phone that sleeps', body: [
        `When the app is on the screen, it keeps a line open with the server, like a call nobody hangs up. The message arrives at once, with no need to refresh. This line also carries “typing” and “online”.`,
        `When the app closes, the phone’s system cuts that line to spare the battery. This is normal, and nobody can avoid it. One way to alert the person remains: the push notification, which goes through Apple or Google.`,
      ], list: [
        `**A notification wakes up; it does not deliver.** It can be delayed, grouped or blocked by a setting on the phone. Never rely on it to carry the message.`,
        `**When it opens, the app always asks the server** what it is missing, whether a notification arrived or not.`,
        `**The lock screen is a public place.** For a clinic or a sensitive matter, the alert says “new message”, without the name or the text.`,
        `**If an urgent message is not delivered,** plan what follows: an alert to the sender, then an SMS or a call. The tool must say “not delivered yet” before it is too late.`,
      ], after: [
        `**“Online” and “last seen” are not compulsory.** In a team, they sometimes serve to keep watch on people. Decide whether they exist, and let everyone switch them off. The reasons why an alert does not arrive are detailed in [an app’s notifications](${L.notif}).`,
      ] },
      { heading: 'Offline: writing without a network, then catching up', body: [
        `A good chat opens without a network. You reread your conversations, you write, you attach a photo. The messages wait in a queue, with their small clock, and leave in order when the network returns.`,
        `In the other direction, the phone must recover what it missed. It does not ask for “everything”. It gives the last number it holds.`,
        `**Choose the last number received, and see what the server sends.**`,
      ], visual: 'rattrapage', after: [
        `In the constructed example, the conversation has 12 messages. A phone that stopped at number 7 asks for 12 − 7 = 5 of them, from 8 to 12. The principle holds for one missed message as for a week away.`,
        `**One detail to plan for:** a message edited or deleted during the absence. The phone already holds number 5, but its text has changed. The edit must therefore receive a running number too. Otherwise, two people read two versions of the same sentence. The full method is described in [the offline app and its synchronisation](${L.horsligne}).`,
      ] },
      { heading: 'Groups: one sentence, dozens of sends', body: [
        `Between two people, a message makes one trip. In a group, it makes one per person. And each person sends back two small answers: “delivered”, then “read”.`,
        `**Make the group bigger, and count the birds.**`,
      ], visual: 'groupe', after: [
        `In the constructed example, a group of 50 members needs 50 − 1 = 49 deliveries and up to 2 × 49 = 98 receipts. A single sentence therefore makes 49 + 98 = 147 small sends. That is why a chat that is fast with five people can slow down with a hundred. The way out is to group the receipts, and to show “read by 32” instead of thirty-two announcements.`,
        `Size is not the only subject. A group needs rules, and each one must be decided before it is drawn.`,
      ], ordered: [
        `**Who can write?** Everybody, or only the people in charge. An announcements group where everyone replies “thanks” becomes unreadable.`,
        `**Who adds and who removes?** And who takes over when the person who created the group leaves?`,
        `**What does a new member see?** Everything said before them, or only what follows? On a building site, history helps. In a sensitive group, it can embarrass.`,
        `**What does somebody who leaves keep?** What is already on their phone, or nothing? Tell the members, because what has been read can never be fully taken back.`,
        `**A mention to call one person.** “@Yacine” rings on his phone, and not on the other 48.`,
      ] },
      { heading: 'Instant messaging for a company: arrange by job, not by person', body: [
        `In a personal group, the photo of a delivery note is lost between a birthday and a joke. Three weeks later, nobody can find it. The cure is not another group. It is a conversation attached to the thing being discussed.`,
      ], list: [
        `**The conversation bears the name of the job:** order 214, the Sétif building site, a customer’s file. You open it from the order, and the order from the conversation.`,
        `**A message can become an action.** “Call back tomorrow” becomes a task, with a name and a date. Otherwise, it sleeps in the thread.`,
        `**Roles decide access.** The storekeeper sees his orders, not the exchanges about salaries. A contractor sees a single site.`,
        `**A departure is settled in one gesture.** The person’s account closes, their work conversations stay with the company, and their replacement reads the history of the file.`,
        `**A written retention rule.** How long do you keep messages, photos and voice notes? A simple rule is better than a disk that grows for ever.`,
        `**The phone is often personal.** The work app must stay separate from the rest, go quiet outside working hours, and be erased on its own, without touching the family photos.`,
      ], after: [
        `**Say clearly who can read what.** If a manager can consult a work conversation, employees must know it before they write. How to separate access and keep a trace is explained in [roles and the audit log](${L.roles}).`,
        `**A chat does not replace a filing cabinet.** A memo or a procedure must be found again months later. Its place is in [an intranet](${L.intranet}), and the chat sends the link to it.`,
      ] },
      { heading: 'A chat inside your app: it starts and ends with the order', body: [
        `Here, nobody “creates a discussion”. It exists because there is an order, a listing, an appointment. It is often the most useful of the three projects, and the smallest.`,
      ], list: [
        `**Customer and driver.** “I am in front of the blue gate.” Ready-made sentences, in both languages, are more useful than a keyboard. Each person’s phone number stays masked.`,
        `**Buyer and seller.** The listing appears at the top of the conversation. The photos sent stay tied to the sale. A warning appears when somebody asks to continue outside the app.`,
        `**Patient and secretary.** People ask for an appointment, or send a document. The screen says clearly that it is not an emergency service, and who reads the messages.`,
        `**Parent and school, tenant and agency.** A shared queue, not the personal phone of a teacher or an agent.`,
      ], after: [
        `**The conversation closes.** Has the order been delivered? People can still read, but no longer write, and a new question opens a new request. Without this, a customer writes six months later to a driver who no longer works there.`,
        `**When the customer writes to the company, you need a queue.** Each request has a person who takes it, a state, and quick replies to complete. And opening hours on display: “we answer from 9 am” is better than silence. For complaints, see [the customer called three times](${L.sav}).`,
      ] },
      { heading: 'Photos, documents and voice notes: heavy things travel separately', body: [
        `A text weighs almost nothing. A photo weighs thousands of times more. If the two travel together, a struggling photo blocks the word “stop” written just after it.`,
      ], preOrdered: [
        `**The text leaves at once,** through the live line.`,
        `**The file goes its own way,** to a file store, in small pieces. If the network drops, sending resumes at the next piece.`,
        `**The photo is made lighter on the phone** before it leaves. For a document that must be read closely, a button keeps the original.`,
        `**The recipient sees a preview first,** then chooses to download. Not everybody has an unlimited connection.`,
        `**The file’s link expires.** Copied and sent elsewhere, it stops working after a short while. The app asks for a new one if the person still has the right to see it.`,
      ], after: [
        `**The voice note deserves its place in the first version.** Many people speak faster than they write, especially in darija, especially with gloves on. It must be recorded even without a network, show its length, play faster and resume where the listener stopped.`,
        `**Set a limit, and state it before sending,** not after ten minutes of waiting. The details of sending in pieces and of signed access are in [photos sent from an app](${L.photos}).`,
      ] },
      { heading: 'Voice and video calls: another project, in the same app', body: [
        `“We will add calls.” The sentence is short; the work is not. A message can arrive two seconds later without troubling anybody. A voice cannot.`,
      ], list: [
        `**The two phones try to reach each other directly.** Often, their networks prevent it. Relay servers are then needed to pass the sound and the picture along, and they work for the whole call.`,
        `**The phone must ring, even locked.** On iOS as on Android, an incoming call follows special system rules. It is built and tested separately on each.`,
        `**The network changes on the way.** People move from Wi-Fi to mobile data, and the call must survive.`,
        `**With several people,** you need a server that receives each picture and hands it out. That is yet another size of project.`,
      ], after: [
        `**Start smaller.** A voice note settles many cases. A button that starts an ordinary phone call settles others, from day one. If calls really are the heart of your idea, take a recognised service or library, and plan for them from the start.`,
      ] },
      { heading: 'Encryption in plain words: who can open the box?', body: [
        `**On the way.** Between your phone and the server, the message travels in a closed box. Somebody listening in on a café’s Wi-Fi reads nothing. The server, however, opens the box. This is the minimum, for every app.`,
        `**End-to-end.** Only the participants’ phones hold the key. The server carries a box it cannot open. If somebody steals the server, they do not steal the conversations. But everything the server used to do by reading stops as well.`,
        `**Switch on what you want, and see what remains possible.**`,
      ], visual: 'cles', after: [
        `In the constructed example, end-to-end leaves searching on the phone, but no longer on the server. The history comes back on a new phone if an encrypted backup exists and the person has kept its key. The company archive is no longer possible, unless the company itself becomes a participant, and says so.`,
      ], ordered: [
        `**A messenger between private individuals** has good reasons to choose end-to-end.`,
        `**A company’s messaging** often needs an archive and a search. It then chooses protection on the way, encrypted files on the server and strict access, and it announces this.`,
        `**Access from a browser** becomes more delicate: a key has to be brought into it safely.`,
        `**Moderation changes.** The server can no longer spot a message. The person targeted reports it, and sends the messages concerned.`,
        `**Never invent your own encryption.** Use well-known libraries, reviewed by specialists. A home-made secret code reassures only its author.`,
        `**Do not promise total secrecy.** A borrowed phone, a screenshot or a badly protected backup is enough to let a message out. And even with a sealed box, the server generally knows who writes to whom, and when.`,
      ] },
      { heading: 'Two devices, a changed phone, one history', body: [
        `A person is not a phone. They may have a tablet, a computer at the office and, one day, a new device. Here are the decisions to take, one by one.`,
      ], list: [
        `**One device, or several?** With several, a message read on the computer must stop ringing on the phone. “Read” belongs to the person, not to the device.`,
        `**What comes back on a new phone?** Everything, the last few weeks, or nothing. All three can be defended; none should be a surprise.`,
        `**A lost phone.** From another device, the person sees the list of their sessions and closes the one that disappeared.`,
        `**A phone number can change hands.** The number’s new owner must never open the previous owner’s conversations.`,
        `**Delete for me, delete for everybody.** Two different gestures. The second leaves a trace, “message deleted”, and can do nothing about a screenshot already taken.`,
      ], after: [
        `Write down these five answers before you start. They change the way messages are stored, and correcting them later means moving the whole history.`,
      ] },
      { heading: 'Arabic, French, darija: writing, reading, finding again', body: [
        `“الطلبية CMD-214 جاهزة، merci”: a single bubble, two reading directions. It is an ordinary sentence here, and an ordeal for a badly prepared chat.`,
      ], list: [
        `**Each bubble chooses its direction** from what it contains. An order number or a Latin name stays whole in the middle of an Arabic sentence, and the full stop stays at the end.`,
        `**The input field follows too.** The cursor must not jump to the other side when you switch keyboards.`,
        `**The preview in the list and in the notification** obeys the same rule. That is where it is forgotten most often.`,
        `**Searching for “facture” must find “الفاتورة” and “fatoura”.** This is prepared with a list of words from your trade, and a search that forgives mistakes.`,
        `**Search in other ways too:** by person, by date, by order, or among files only. People often remember who sent something, not the words.`,
      ], after: [
        `How to prepare these lists is explained in [searching in Arabic, French and darija](${L.recherche}). With end-to-end encryption, this search happens on the phone, over what it has kept.`,
      ] },
      { heading: 'Getting in, finding somebody, and being able to block them', body: [
        `A messenger’s front door decides how peaceful it is. Too closed, nobody enters. Too open, unwelcome people arrive before friends do.`,
      ], list: [
        `**A code received by phone** is enough to get in. Plan a second way, e-mail for example, for people abroad and for the days when the SMS does not arrive. The details are in [signing in with a code](${L.otp}).`,
        `**Do not copy the whole address book.** It contains people who asked you for nothing. Let users pick a contact, share an invitation link or scan a code. In a company, the directory already exists.`,
        `**A stranger makes a request.** Their first message waits, with no photo and no active link, until the person accepts.`,
        `**A new account moves slowly.** Few new conversations a day, and no identical message sent to a hundred people.`,
        `**Blocking acts on the server.** The message no longer arrives, nor does the alert, on any device. The blocked person is not told.`,
        `**Reporting sends the latest messages** to a person whose job is to read them, with the agreement of whoever reports. Without somebody behind it, the button is scenery.`,
      ], after: [
        `The Apple and Google stores expect reporting and blocking in apps where users write to each other. Plan account deletion too, from inside the app. For your obligations about data and messages, ask a lawyer.`,
      ] },
      { heading: 'AI in a chat: it prepares, a person sends', body: [
        `Artificial intelligence is comfortable with long conversations. It is less so with promises made in your name.`,
      ], list: [
        `**Summarise what somebody missed.** Sixty messages become five lines, each with a link to the original message.`,
        `**Suggest a reply,** which the employee reads, corrects and sends. The customer receives a person’s sentence.`,
        `**Route a request** to the right queue: delivery, invoice, breakdown.`,
        `**Translate between Arabic and French,** with the original text one tap away.`,
        `**Turn a voice note into text,** to find it again later. In darija, transcription still makes frequent mistakes: always keep the audio.`,
      ], after: [
        `**What it is not trusted with:** answering a patient alone, accepting a cancellation or a refund, passing itself off as a human, grading employees from their messages.`,
        `**With end-to-end, AI on the server reads nothing.** Either it works on the phone, on small tasks, or the person deliberately hands it a passage. When messages must not go to a third party, a private model can run on your servers or in Europe.`,
      ] },
      { heading: 'How to build a messaging app: the parts, in plain words', body: [
        `You can name each part without being a technician. And each one answers a question you have already asked yourself while reading this page.`,
      ], list: [
        `**The phone’s memory.** A small database inside the app. It is what you read on the screen. It answers: “and without a network?”`,
        `**The message table.** The server’s great register: conversation, running number, author, content. It answers: “in what order?”`,
        `**The rules server.** Who has the right to write, read or add. It never takes the phone’s word for it.`,
        `**The live line.** It alerts the apps that are open, and only those.`,
        `**The push service.** It wakes the others.`,
        `**The file store.** Photos, documents and voice, beside the messages, with access that expires.`,
        `**The admin screen.** Accounts, groups, reports, retention, measurements.`,
      ], after: [
        `**Start simple.** One server, one database, one live line. That is enough for a company and for a first public. You do not need a giant’s architecture for the first hundred people.`,
        `**Before splitting things up, measure:** the number of lines open at the same time, the time between sending and delivery, the slowest message, the size of the files. Separate what is struggling, often the live line or the files. Separate nothing on principle.`,
      ] },
      { heading: 'Testing a chat: the nasty list', body: [
        `In a demo, every chat works. Two new phones, the same Wi-Fi, short messages. Real life is rougher, and it can be reproduced in a few gestures.`,
        `**Choose a test, and compare the two screens.**`,
      ], visual: 'essais', after: [
        `In the constructed example, the weekend chat is not badly designed. It has simply been tested in good conditions. Here are other ordeals to run in front of you, with real phones.`,
      ], ordered: [
        `**Two phones and a computer, the same account.** You read on one. Do the others stop showing “unread”?`,
        `**A new phone.** Do you find exactly what was promised?`,
        `**A heavy photo, then a text.** Does the text go first?`,
        `**A person removed from the group while offline.** What do they see when they return?`,
        `**A message deleted before it was delivered.** Does it still appear in the alert?`,
        `**An almost empty battery, an old phone, a full memory.** Those are your phones, not the demo’s.`,
      ] },
      { heading: 'What to measure: messages that arrived, not messages written', body: [
        `“Ten thousand messages a day” impresses and teaches nothing. One talkative group is enough to reach it. These five measurements say whether the chat keeps its promise.`,
      ], ordered: [
        `**The share of messages delivered within a few seconds,** for recipients who have a network. Choose the number of seconds and keep it.`,
        `**The messages that are waiting,** and how long the oldest has waited. A rising figure announces a breakdown before the complaints do.`,
        `**Duplicates, and gaps in the numbers.** The goal is zero. A single one deserves an investigation.`,
        `**Unanswered conversations.** In a company or facing a customer, this is the measurement that matters to people.`,
        `**Alerts sent for nothing,** to somebody who had already read.`,
      ], after: [
        `**Measure the numbers, not the words.** You count delays and queues, without reading what was said. And you look at these numbers by app version and by phone model: a fault often affects a single group of users.`,
      ] },
      { heading: 'The first version, what follows, and what may never come', body: [
        `A small, reliable messenger replaces a disorderly group. A large one that loses one message in a hundred replaces nothing.`,
      ], list: [
        `**The first version:** getting in, conversations between two people and small groups, text, photo, voice note, the four states, offline work, alerts, blocking, reporting, and the admin area. **Proof:** every nasty test passes on your users’ phones, and no number is missing.`,
        `**For a trade, from this version on:** the link with an order or a file. It is the reason your chat exists. **Proof:** a team has closed its old group of its own accord.`,
        `**The second:** full search, several devices, finer roles, quick replies, the retention rule. **Proof:** people find a document sent long ago without asking a colleague.`,
        `**Later, if people ask you for it:** calls, AI summaries, translation, access for outside partners. **Proof:** users have asked for it, with a precise case.`,
        `**Perhaps never:** animated stickers, messages that last a day, immense groups, themes to collect. They fill a list of features, not a need.`,
      ] },
      { heading: 'Before asking for a quote: what to prepare', body: [
        `No need for a thick specification. Nine short answers are enough to receive proposals you can compare.`,
      ], preOrdered: [
        `**Which of the three projects,** in one sentence: “they talk to each other about…”`,
        `**Who writes to whom,** with their jobs, and who may not write to whom.`,
        `**What a conversation is attached to:** an order, a site, a patient, or nothing.`,
        `**Twenty real messages,** copied without the names, with their mistakes and their languages.`,
        `**The size of the largest group,** and the number of people connected at busy times.`,
        `**Where people are:** warehouse, road, basement, abroad. And which phones they have.`,
        `**Who has the right to reread,** how long you keep things, and whether end-to-end is necessary.`,
        `**The tools to connect:** the sales software, the website, the directory.`,
        `**The message that must never be lost.** It is your “order 214”. It will become the first test.`,
      ] },
      { heading: 'The best companies to develop a chat app in Algeria', body: [
        `This page ranks nobody. Developing a messenger calls for skills you cannot see in a beautiful mock-up: offline work, real time, security. Start from lists that cite their sources, then ask precise questions.`,
      ], list: [
        `**Where to look:** [mobile app development companies in Algeria](${L.listMobile}), the [top app development companies](${L.topApp}), [custom software companies](${L.listSur}), [Algerian apps by use](${L.listApps}) and [all our lists about tech in Algeria](${L.tech}). These lists present companies and apps in general. They do not point to chat specialists.`,
      ], after: [
        `Here are seven questions to ask every company, ours included. A good answer is concrete, and fits in two sentences.`,
      ], ordered: [
        `**“The network drops just after sending. How do you avoid the duplicate?”**`,
        `**“Who decides the order of the messages?”** If the answer is “the phone’s time”, keep looking.`,
        `**“The alert does not arrive. What happens?”**`,
        `**“Show me airplane mode, now, on my phone.”**`,
        `**“Which part do you build, which do you take ready-made, and where do my messages go?”**`,
        `**“If I want end-to-end, what must I give up?”** Somebody who answers “nothing” has not built the search yet.`,
        `**“In the end, who owns the code, the accounts and the history?”** You do, and it is in writing.`,
      ] },
      { heading: 'Symloop: building the message that arrives', body: [
        `Symloop is a software company in Algiers and Sétif. More than 100 projects delivered. It builds custom software, iOS and Android apps, web platforms, SaaS and AI systems.`,
        `A chat brings these trades together: the app on the phone, the server that keeps the order, the screen of the people who answer, and the link with your orders or your files. Here is what you receive with us.`,
      ], list: [
        `**A written scope before starting.** Which project, which states, which groups, which retention, which encryption, and what stays out.`,
        `**A demo every two weeks.** Ask for it in airplane mode, with your real messages.`,
        `**The code and the accounts in your name.** The app, the server and the history belong to you.`,
        `**The app, the server and the admin area built together,** so that every tick tells the truth from one end to the other.`,
        `**A private AI, if you want it,** on your servers or in Europe, to summarise or route without sending your conversations elsewhere.`,
        `**An outside opinion you can consult:** Symloop is rated 5.0 on Clutch.`,
      ], after: [
        `The depot scene and the numbers on this page are constructed; they describe no client. But if a conversation matters in your business, to the point where a lost message costs a day, Symloop is the team to entrust it to.`,
        `To go further: [iOS and Android apps](${L.mobile}), [custom software](${L.soft}) and [artificial intelligence](${L.ai}). And to send us your “order 214”: [write to Symloop](${L.contact}).`,
      ] },
      { heading: 'Frequently asked questions', body: [], faq: [
        { q: 'How do you create a chat app?', a: `First choose between three projects: a public messenger, a company’s own messaging, or a chat inside an existing product. Then build the message’s journey: written on the phone, kept by the server, delivered, read. Add offline work, small groups, photos and voice notes. Test in airplane mode before showing it to anybody.` },
        { q: 'Can you create an app like WhatsApp?', a: `Technically, sending, groups, ticks and voice notes can be built. The hardest part is bringing in people who already have their conversations elsewhere. A messenger attached to a trade, an order or a file is generally a much better first project.` },
        { q: 'Can you create a messaging app for free?', a: `You can use an existing tool without paying, or try an open-source server. Running your own app always costs something: server, files, sending codes, updates and a person keeping watch. This page gives no price, because it depends on the project you choose.` },
        { q: 'Should you use a ready-made chat service or develop your own?', a: `A ready-made service suits you when the conversation is ordinary and its rules are fine for you. Your own is justified when the chat must act on your orders, when you choose where messages live, or when you do not want to depend on a supplier. Always ask for the full export.` },
        { q: 'Why is a message sometimes received twice?', a: `The network dropped after sending and before the confirmation. The phone believed nothing had left, and started again. The solution: every message carries a unique number, and the server recognises the one it already has.` },
        { q: 'Can a chat work without an internet connection?', a: `You can read your conversations and write without a network. The messages wait on the phone and leave when the connection returns. To receive, the phone gives the last number it holds and asks for the rest. With no network at all, nothing travels to the other person.` },
        { q: 'How many people can a group hold?', a: `There is no natural limit, but the work grows with the group. In the page’s constructed example, one sentence in a group of 100 members needs 99 deliveries and up to 198 receipts. Start with a reasonable limit, and group the receipts in large groups.` },
        { q: 'Do you need end-to-end encryption?', a: `For private exchanges, it is real protection: the server cannot read. In return, it can no longer search, archive or moderate by itself, and the history depends on a backup and its key. A company that needs an archive often chooses another protection, and explains it to its employees.` },
        { q: 'Can video calls be added later?', a: `Yes, and it is often the right order. Calls need relay servers, ringing even when the phone is locked, and separate tests on iOS and Android. In the meantime, voice notes and a phone call button cover many needs.` },
        { q: 'Which instant messaging should a company choose?', a: `For general exchanges, a tool for teams may be enough. If your conversations are about orders, sites or files, look for messaging connected to those things, with roles, a search, a retention rule and access that closes when somebody leaves.` },
        { q: 'How do you add a chat to an existing app?', a: `Let the conversation be born from something already there: an order, a listing, an appointment. Mask the numbers, offer quick replies, close the conversation when the matter is finished, and give your team a queue with opening hours. The user’s account stays the one from your app.` },
        { q: 'Who can develop a messaging app in Algeria?', a: `A company that masters the mobile app, the real-time server, offline work and the admin screen all at once, in Arabic and in French. Symloop, a software company in Algiers and Sétif with more than 100 projects delivered, builds iOS and Android apps and custom software, with the code and the accounts in the client’s name.` },
      ] },
    ],
    pullQuotes: [
      { after: 3, text: 'A bubble proves that I wrote. Not that you received.' },
      { after: 17, text: 'In a demo, every chat works.' },
    ],
    cta: { eyebrow: 'Your messaging', title: 'Which message must never get lost in your business?', body: 'Write it to us, with the people who send it and the people who wait for it. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. Written scope before starting, a demo every two weeks, code and accounts in your name.' },
    related: { label: 'Read also', items: [
      { href: L.reseau, kind: 'Community', name: 'Create a social network app: feed, messages, moderation, launch' },
      { href: L.horsligne, kind: 'Offline', name: 'An app that works without a network, then synchronises' },
      { href: L.notif, kind: 'Notifications', name: 'Which channel for which message, and why it does not arrive' },
      { href: L.briques, kind: 'App', name: 'Create an app like Uber, Vinted or WhatsApp: the bricks' },
      { href: L.sav, kind: 'Customer service', name: 'The customer called three times: one queue for every request' },
      { href: L.roles, kind: 'Access', name: 'Roles, rights and the audit log in an app' },
    ] },
  },
  ar: {
    kind: `تطبيق مراسلة · رحلة الرسالة والعمل دون شبكة والمجموعات والرسائل الصوتية والمكالمات والتشفير ومراسلة المؤسسة والاختبارات · الجزائر والجالية · 2027`,
    title: `إنشاء تطبيق دردشة في الجزائر (2027): المراسلة والمجموعات والعمل دون شبكة والمكالمات والتشفير، وكيف يُبنى`,
    dek: `إنشاء تطبيق دردشة يبدو بسيطاً: قائمة وحقل كتابة وزرّ. لكن أصعب ما فيه لا يُرى. إنها الرسالة التي يجب أن تصل مرة واحدة، وبالترتيب، إلى هاتف كان مطفأً. تساعدكم هذه الصفحة أولاً على معرفة مشروعكم: مراسلة عامة، أو مراسلة خاصة بمؤسسة، أو دردشة داخل منتَج موجود. ثم تتبع الرسالة من أولها إلى آخرها، وتقول متى تكفي أداة جاهزة.`,
    publishedAt: `ديسمبر 2026`, readTime: `22 دقيقة قراءة`, author: 'Symloop', about: ['إنشاء تطبيق دردشة', 'إنشاء تطبيق مراسلة', 'المراسلة الفورية للمؤسسات', 'تطبيق تواصل', 'إشعارات الوصول والقراءة', 'المراسلة دون شبكة', 'المحادثات الجماعية', 'التشفير من طرف إلى طرف', 'دردشة داخل تطبيق', 'الإشعارات'],
    intro: [
      `**إنشاء تطبيق دردشة هو أن نضمن وصول رسالة كتبها شخص إلى الشخص المناسب، مرة واحدة، وبالترتيب الصحيح، حتى لو كان هاتفه مطفأً.** أما الفقاعات والألوان والرموز التعبيرية فتأتي بعد ذلك.`,
      `ربما أنتم واحد من هؤلاء الثلاثة. تريدون إطلاق «تطبيق مثل واتساب». أو تتبادل فرقكم الطلبيات والصور في مجموعات شخصية، فيضيع فيها كل شيء. أو عندكم تطبيق توصيل أو سوق إلكترونية أو عيادة أو مدرسة أو وكالة عقارية، وتريدون أن يتحدّث طرفاها. **هذه ثلاثة مشاريع مختلفة.** والجزء الثاني يساعدكم على معرفة مشروعكم.`,
      `**ما لا تفعله هذه الصفحة.** لا تعطي سعراً ولا أجلاً ولا نصيحة قانونية، ولا تذكر أي رقم عن تطبيق مراسلة معروف. والمستودع والطلبية والمجموعات والأعداد أمثلة مركّبة.`,
    ],
    sections: [
      { heading: `«لا تسلّموا الطلبية 214»`, body: [
        `هذا مشهد مركّب للمثال. يستعمل مستودع دردشة صغيرة صُنعت في نهاية أسبوع. شكلها جميل، واعتمدها الجميع في يوم واحد.`,
      ], preOrdered: [
        `**الساعة 9:12.** يتّصل زبون ويلغي الطلبية 214. يكتب مسؤول المستودع إلى السائق: «لا تسلّموا الطلبية 214». تظهر الفقاعة، فينتقل إلى عمل آخر.`,
        `**الساعة 9:12، على الطريق.** السائق داخل نفق، وهاتفه بلا شبكة.`,
        `**الساعة 9:20.** تعود الشبكة. لكن الدردشة الصغيرة لا تحاول إلا مرة واحدة، ولن تحاول بعدها.`,
        `**الساعة 9:50.** يُنزل السائق الطلبية 214 أمام باب مغلق. يُظهر المسؤول شاشته: «لقد كتبت لك!» ويُظهر السائق شاشته: لا شيء.`,
      ], after: [
        `كلاهما صادق. **الفقاعة على شاشتي تثبت أنني كتبت، ولا تثبت أنك استلمت.** الدردشة الحقيقية تعرف هذا الفرق وتُظهره، وتواصل المحاولة حتى تصل الرسالة. وبقية الصفحة تشرح كيف.`,
      ] },
      { heading: `ثلاثة مشاريع باسم واحد: أيها مشروعكم؟`, body: [
        `قد تعني عبارة «تطبيق دردشة» ثلاثة أشياء. تتشابه على الشاشة، لكنها تختلف في المستعملين وفي المخاطر وفي النسخة الأولى.`,
      ], list: [
        `**المراسلة العامة.** يسجّل فيها أي شخص ويكتب إلى أقاربه وأصدقائه. يجب ملء التطبيق بأناس يعرف بعضهم بعضاً، ومقاومة الإساءة، وتحمّل مجموعات كبيرة، وتوفير المكالمات منذ البداية تقريباً. وليس البناء أصعب ما فيها، بل أن يأتي أصدقاؤكم وأصدقاء أصدقائكم في الشهر نفسه.`,
        `**مراسلة المؤسسة.** المستعملون معروفون وقائمتهم موجودة. تحتاج إلى أدوار وبحث ومحادثات مرتّبة حسب العمل، ودخول يُغلق يوم المغادرة. والأصعب هو التغلّب على عادة المجموعة الشخصية.`,
        `**الدردشة داخل منتَج موجود.** مشترٍ وبائع، أو زبون وسائق، أو مريض وأمانة عيادة. تولد المحادثة من طلبية أو ملف وتنتهي معه. والأصعب هو ربطها بالباقي ربطاً سليماً.`,
      ], after: [
        `**كلمة صادقة عن المشروع الأول.** منافسة تطبيقات مراسلة يملكها الجميع نادراً ما تكون مشروعاً أول جيّداً. فالمراسلة الفارغة لا تنفع أحداً ولو كانت أفضل. أما المحادثة المرتبطة بطلبية أو ورشة أو ملف فتقدّم خدمة لا تقدّمها المراسلة العامة.`,
        `**وللحسم أكملوا هذه الجملة:** «يتحدّثون عن…». إذا كتبتم «كل شيء» فهو المشروع الأول، وإذا كتبتم «العمل» فهو الثاني، وإذا كتبتم «هذه الطلبية» فهو الثالث. وإذا كان الناس لا يعرف بعضهم بعضاً بعد ويريدون الحديث علناً، فأنتم تحتاجون إلى [شبكة تواصل اجتماعي](${L.reseau}).`,
      ] },
      { heading: `«مثل واتساب»، أو مجاناً، أو جاهزة: خمس طرق للحصول على دردشة`, body: [
        `ليس من الضروري دائماً بناء كل شيء. هذه خمس طرق، مع ما تعطيه كل واحدة وما تطلبه في المقابل.`,
      ], list: [
        `**تطبيق مراسلة موجود كما هو.** يعرف الجميع استعماله ولا شيء يُبنى. وهو يكفي غالباً لفريق صغير. وفي المقابل تعيش محادثات العمل على هواتف شخصية، ولا شيء يربطها بطلبياتكم.`,
        `**أداة نقاش للفرق.** حسابات وقنوات وبحث وإدارة. اختيار جيّد لمؤسسة تبادلاتها عامة. تحقّقوا من العربية، ومن التصدير، وممّا يحدث للمحادثات القديمة إذا توقّفتم.`,
        `**خدمة دردشة تُوصَل بتطبيقكم،** ويسمّيها التقنيون SDK. الإرسال والمجموعات والإشعارات جاهزة فيها، وهي توفّر عملاً كثيراً. وفي المقابل تمرّ الرسائل عبر ذلك المزوّد، ويرتبط منتَجكم بقواعده وتغييراته.`,
        `**خادم مراسلة مفتوح المصدر مثبّت عندكم.** الكود مفتوح والرسائل تبقى على أجهزتكم. لكنه يحتاج إلى من يثبّته ويحدّثه ويراقبه، ويكيّف الشاشات مع مهنتكم.`,
        `**دردشتكم الخاصة.** لها ما يبرّرها حين تكون المحادثة جزءاً من العمل، أو حين يجب أن تؤثّر في طلبية أو ملف، أو حين تريدون اختيار مكان حفظ الرسائل، أو حين تجبركم الأداة الجاهزة على الالتفاف حول طريقة عملكم.`,
      ], after: [
        `**«مجاناً» حقاً؟** استعمال أداة مجانية ممكن. أما تشغيل تطبيقكم الخاص فلا: الخادم والملفات وإرسال الرموز وشخص يراقب، كل ذلك له كلفة دائماً. **و«مثل واتساب»؟** يمكن الاستلهام منه في الإرسال والعلامات والمجموعات والرسائل الصوتية. وفي الباقي سيقارن المستعملون كل تفصيل بما يعرفونه منذ سنوات.`,
        `**أربعة أسئلة تُطرح على كل حلّ:** من يحفظ الرسائل وفي أي بلد؟ هل أستطيع تصديرها كلها مع ملفاتها؟ هل تظهر العربية جيّداً حتى مع الفرنسية في الجملة نفسها؟ وماذا يحدث إذا غادرت أو تغيّرت الخدمة؟ ولرؤية المراسلة بين بقية لبنات التطبيق، اقرؤوا [إنشاء تطبيق مثل أوبر أو فينتد أو واتساب](${L.briques}).`,
      ] },
      { heading: `رحلة الرسالة: كُتبت، أُرسلت، وصلت، قُرئت`, body: [
        `لا تنتقل الرسالة من هاتف إلى هاتف مباشرة. إنها تمرّ عبر خادم، كما يمرّ الطرد عبر مركز فرز. وفي كل مرحلة يؤكّد أحدهم الاستلام.`,
        `**غيّروا حالة السائق، وانظروا أين توجد الرسالة.**`,
      ], visual: 'trajet', after: [
        `في المثال المركّب، «أُرسلت» تعني أن الرسالة عند الخادم وهو يحفظها. و«وصلت» تعني أن هاتف السائق حفظها وأخبر الخادم بذلك. و«قُرئت» تعني أن المحادثة كانت على الشاشة. ثلاث وقائع مختلفة وثلاث علامات مختلفة. والدردشة التي لا تُظهر إلا علامة واحدة تكذب كثيراً دون قصد.`,
      ], ordered: [
        `**يكتب الهاتف عنده أولاً.** قبل أي إرسال تُحفظ الرسالة في ذاكرة الهاتف. فإذا أُغلق التطبيق بقيت موجودة.`,
        `**لكل رسالة رقم فريد** يصنعه الهاتف. هل انقطعت الشبكة بعد الإرسال مباشرة؟ يعيد الهاتف المحاولة بالرقم نفسه، فيتعرّف الخادم على الرسالة ولا ينشئ رسالة ثانية.`,
        `**الخادم هو الذي يقرّر الترتيب.** يعطي رقماً متتابعاً في كل محادثة: 31 ثم 32 ثم 33. أما ساعة الهاتف فتصلح للعرض لا للترتيب، لأن الساعة قد تكون خاطئة.`,
        `**يحتفظ الخادم بالرسالة حتى يؤكّد هاتف المستلم.** لا تكفي عبارة «لقد حاولت».`,
        `**وللأمر المهمّ نطلب ردّاً.** «قُرئت» لا تعني «فُهمت». وزرّ «فهمت، لن أسلّمها» خير من علامتين.`,
      ] },
      { heading: `خطّ مفتوح وهاتف نائم`, body: [
        `حين يكون التطبيق على الشاشة يُبقي خطّاً مفتوحاً مع الخادم، مثل مكالمة لا يقطعها أحد. تصل الرسالة فوراً دون تحديث الصفحة. وينقل هذا الخطّ أيضاً «يكتب الآن» و«متّصل».`,
        `وحين يُغلق التطبيق يقطع نظام الهاتف هذا الخطّ حفاظاً على البطارية. هذا أمر عادي ولا يستطيع أحد تجنّبه. وتبقى وسيلة واحدة للتنبيه: الإشعار الذي يمرّ عبر آبل أو غوغل.`,
      ], list: [
        `**الإشعار يوقظ ولا يوصل.** قد يتأخّر، أو يُجمع مع غيره، أو يمنعه إعداد في الهاتف. لا تعتمدوا عليه أبداً لنقل الرسالة.`,
        `**عند الفتح يسأل التطبيق الخادم دائماً** عمّا ينقصه، سواء وصل إشعار أم لم يصل.`,
        `**الشاشة المقفلة مكان عام.** في عيادة أو في أمر حسّاس يقول التنبيه «رسالة جديدة» دون اسم ولا نصّ.`,
        `**إذا لم تصل رسالة مستعجلة** فحضّروا ما يليها: تنبيه للمرسل، ثم رسالة قصيرة SMS أو مكالمة. يجب أن تقول الأداة «لم تصل بعد» قبل فوات الأوان.`,
      ], after: [
        `**«متّصل» و«آخر ظهور» ليسا إجباريين.** قد يُستعملان داخل الفريق لمراقبة الناس. قرّروا هل يوجدان، واسمحوا لكل شخص بإيقافهما. أما أسباب عدم وصول التنبيه فمشروحة في [إشعارات التطبيق](${L.notif}).`,
      ] },
      { heading: `دون شبكة: نكتب، ثم نستدرك ما فات`, body: [
        `الدردشة الجيّدة تُفتح دون شبكة. نعيد قراءة محادثاتنا، ونكتب، ونرفق صورة. تنتظر الرسائل في طابور ومعها ساعتها الصغيرة، ثم تنطلق بالترتيب حين تعود الشبكة.`,
        `وفي الاتجاه الآخر يجب أن يستعيد الهاتف ما فاته. لا يطلب «كل شيء»، بل يذكر آخر رقم عنده.`,
        `**اختاروا آخر رقم وصل، وانظروا ماذا يرسل الخادم.**`,
      ], visual: 'rattrapage', after: [
        `في المثال المركّب، في المحادثة 12 رسالة. والهاتف الذي توقّف عند الرقم 7 يطلب 5 رسائل، من 8 إلى 12. وينطبق المبدأ على رسالة واحدة فاتت كما ينطبق على غياب أسبوع.`,
        `**تفصيل يجب التفكير فيه:** رسالة عُدّلت أو حُذفت أثناء الغياب. الرسالة رقم 5 موجودة في الهاتف، لكن نصّها تغيّر. لذلك يجب أن يأخذ التعديل أيضاً رقماً متتابعاً، وإلا قرأ شخصان نسختين مختلفتين من الجملة نفسها. والطريقة كاملة موصوفة في [التطبيق الذي يعمل دون شبكة ومزامنته](${L.horsligne}).`,
      ] },
      { heading: `المجموعات: جملة واحدة وعشرات الإرسالات`, body: [
        `بين شخصين تقوم الرسالة برحلة واحدة. وفي المجموعة تقوم برحلة إلى كل شخص. ويعيد كل شخص جوابين صغيرين: «وصلت» ثم «قُرئت».`,
        `**كبّروا المجموعة، وعدّوا الطيور.**`,
      ], visual: 'groupe', after: [
        `في المثال المركّب، تحتاج مجموعة فيها 50 عضواً إلى 49 تسليماً، وإلى 98 إشعاراً بالوصول والقراءة على الأكثر. فالجملة الواحدة تساوي 147 إرسالاً صغيراً. لهذا قد تصير الدردشة السريعة مع خمسة أشخاص بطيئة مع مئة. والحلّ هو جمع الإشعارات، وعرض عبارة واحدة مثل «عدد من قرؤوا: 32» بدل اثنين وثلاثين إعلاناً.`,
        `وليس الحجم هو الموضوع الوحيد. تحتاج المجموعة إلى قواعد، وكل قاعدة تُقرَّر قبل أن تُرسم.`,
      ], ordered: [
        `**من يستطيع الكتابة؟** الجميع أم المسؤولون فقط؟ مجموعة الإعلانات التي يردّ فيها كل واحد «شكراً» تصير غير مقروءة.`,
        `**من يضيف ومن يزيل؟** ومن يتولّى الأمر حين يغادر منشئ المجموعة؟`,
        `**ماذا يرى العضو الجديد؟** كل ما قيل قبله أم ما يأتي بعده فقط؟ في الورشة ينفع التاريخ، وفي مجموعة حسّاسة قد يُحرج.`,
        `**بماذا يحتفظ من يغادر؟** بما هو موجود على هاتفه أم بلا شيء؟ أخبروا الأعضاء، لأن ما قُرئ لا يُسترجع تماماً أبداً.`,
        `**إشارة لمناداة شخص واحد.** عبارة «@ياسين» ترنّ عنده، ولا ترنّ عند الأعضاء الآخرين، وعددهم 48.`,
      ] },
      { heading: `المراسلة الفورية للمؤسسة: الترتيب حسب العمل لا حسب الشخص`, body: [
        `في المجموعة الشخصية تضيع صورة وصل التسليم بين تهنئة عيد ميلاد ونكتة. وبعد ثلاثة أسابيع لا يجدها أحد. وليس العلاج مجموعة أخرى، بل محادثة مرتبطة بالشيء الذي نتحدّث عنه.`,
      ], list: [
        `**تحمل المحادثة اسم العمل:** الطلبية 214، أو ورشة سطيف، أو ملف زبون. نفتحها من الطلبية، ونفتح الطلبية منها.`,
        `**يمكن أن تصير الرسالة عملاً.** عبارة «يُعاد الاتصال به غداً» تصير مهمة لها اسم وتاريخ. وإلا نامت بين الرسائل.`,
        `**الأدوار تقرّر الدخول.** يرى أمين المخزن طلبياته، لا الحديث عن الأجور. ويرى المتعاقد الخارجي ورشة واحدة.`,
        `**مغادرة شخص تُسوّى بحركة واحدة.** يُغلق حسابه، وتبقى محادثات عمله عند المؤسسة، ويقرأ من يخلفه تاريخ الملف.`,
        `**قاعدة حفظ مكتوبة.** كم نحتفظ بالرسائل والصور والتسجيلات الصوتية؟ قاعدة بسيطة خير من قرص يكبر إلى الأبد.`,
        `**الهاتف شخصي في الغالب.** يجب أن يبقى تطبيق العمل منفصلاً عن الباقي، وأن يسكت خارج أوقات العمل، وأن يُمحى وحده دون المساس بصور العائلة.`,
      ], after: [
        `**قولوا بوضوح من يستطيع قراءة ماذا.** إذا كان في وسع المسؤول الاطّلاع على محادثة عمل، فيجب أن يعرف الموظّفون ذلك قبل أن يكتبوا. وطريقة فصل الصلاحيات وحفظ الأثر مشروحة في [الأدوار وسجلّ التدقيق](${L.roles}).`,
        `**الدردشة لا تعوّض خزانة الوثائق.** يجب العثور على مذكّرة أو إجراء بعد أشهر، ومكانهما [الإنترانت](${L.intranet})، والدردشة ترسل الرابط إليهما.`,
      ] },
      { heading: `دردشة داخل تطبيقكم: تبدأ مع الطلبية وتنتهي معها`, body: [
        `هنا لا أحد «ينشئ نقاشاً». المحادثة موجودة لأن هناك طلبية أو إعلاناً أو موعداً. وهي في الغالب أنفع المشاريع الثلاثة وأصغرها.`,
      ], list: [
        `**الزبون والسائق.** «أنا أمام الباب الأزرق.» الجمل الجاهزة باللغتين أنفع من لوحة المفاتيح. ويبقى رقم هاتف كل منهما مخفيّاً.`,
        `**المشتري والبائع.** يظهر الإعلان في أعلى المحادثة، وتبقى الصور المرسلة مرتبطة بالبيع. ويظهر تحذير حين يطلب أحدهم مواصلة الحديث خارج التطبيق.`,
        `**المريض وأمانة العيادة.** نطلب موعداً أو نرسل وثيقة. وتقول الشاشة بوضوح إنها ليست خدمة استعجالات، ومن يقرأ الرسائل.`,
        `**الوليّ والمدرسة، والمستأجر والوكالة.** طابور مشترك، لا الهاتف الشخصي لمعلّمة أو موظّف.`,
      ], after: [
        `**المحادثة تُغلق.** هل سُلّمت الطلبية؟ تبقى القراءة ممكنة وتتوقّف الكتابة، والسؤال الجديد يفتح طلباً جديداً. ومن دون ذلك يكتب زبون بعد ستة أشهر إلى سائق لم يعد يعمل هناك.`,
        `**وحين يكتب الزبون إلى المؤسسة نحتاج إلى طابور.** لكل طلب شخص يتكفّل به، وحالة، وردود سريعة تُكمَّل. ومعه أوقات عمل معلنة: عبارة «نجيب ابتداءً من التاسعة» خير من الصمت. وللشكاوى انظروا [الزبون اتّصل ثلاث مرات](${L.sav}).`,
      ] },
      { heading: `الصور والوثائق والرسائل الصوتية: الثقيل يسافر وحده`, body: [
        `النصّ لا يزن شيئاً يُذكر، والصورة تزن آلاف المرات أكثر. وإذا سافرا معاً، فالصورة المتعثّرة تعطّل كلمة «توقّف» المكتوبة بعدها مباشرة.`,
      ], preOrdered: [
        `**ينطلق النصّ فوراً** عبر الخطّ المباشر.`,
        `**ويذهب الملف وحده** إلى مخزن للملفات، في قطع صغيرة. فإذا انقطعت الشبكة استُؤنف الإرسال من القطعة التالية.`,
        `**تُخفَّف الصورة على الهاتف** قبل إرسالها. وللوثيقة التي تُقرأ عن قرب زرّ يحتفظ بالأصل.`,
        `**يرى المستلم معاينة أولاً،** ثم يختار التنزيل. فليس عند الجميع اتصال غير محدود.`,
        `**رابط الملف تنتهي صلاحيته.** إذا نُسخ وأُرسل إلى مكان آخر توقّف بعد وقت قصير. ويطلب التطبيق رابطاً جديداً إذا كان للشخص حقّ الاطّلاع.`,
      ], after: [
        `**تستحقّ الرسالة الصوتية مكانها في النسخة الأولى.** كثيرون يتكلّمون أسرع ممّا يكتبون، خاصة بالدارجة، وخاصة بالقفّازات. يجب تسجيلها حتى دون شبكة، وإظهار مدّتها، وتسريع الاستماع إليها، ومواصلته من حيث توقّف.`,
        `**حدّدوا حدّاً للحجم وأعلنوه قبل الإرسال،** لا بعد عشر دقائق من الانتظار. وتفصيل الإرسال بالقطع والوصول الموقّع في [الصور المرسلة من تطبيق](${L.photos}).`,
      ] },
      { heading: `المكالمات الصوتية والمرئية: مشروع آخر داخل التطبيق نفسه`, body: [
        `«سنضيف المكالمات.» الجملة قصيرة والعمل ليس قصيراً. قد تتأخّر الرسالة ثانيتين دون أن تزعج أحداً، أما الصوت فلا.`,
      ], list: [
        `**يحاول الهاتفان الاتصال مباشرة.** وكثيراً ما تمنعهما شبكتاهما. عندئذ نحتاج إلى خوادم وسيطة تمرّر الصوت والصورة وتعمل طوال المكالمة.`,
        `**يجب أن يرنّ الهاتف ولو كان مقفلاً.** تخضع المكالمة الواردة لقواعد خاصة في نظامي iOS وAndroid، وتُبنى وتُختبر على كل واحد منهما على حدة.`,
        `**تتغيّر الشبكة في الطريق.** ننتقل من الواي فاي إلى بيانات الهاتف، ويجب أن تستمرّ المكالمة.`,
        `**ومع عدّة أشخاص** نحتاج إلى خادم يستقبل كل صورة ويوزّعها. وهذا حجم آخر من المشاريع.`,
      ], after: [
        `**ابدؤوا بما هو أصغر.** الرسالة الصوتية تحلّ حالات كثيرة. وزرّ يطلق مكالمة هاتفية عادية يحلّ حالات أخرى من اليوم الأول. وإذا كانت المكالمات فعلاً في قلب فكرتكم، فخذوا خدمة أو مكتبة معروفة، وخطّطوا لها منذ البداية.`,
      ] },
      { heading: `التشفير بكلمات بسيطة: من يستطيع فتح الصندوق؟`, body: [
        `**أثناء الطريق.** تسافر الرسالة بين هاتفكم والخادم في صندوق مغلق. ومن يتنصّت على واي فاي المقهى لا يقرأ شيئاً. أما الخادم فيفتح الصندوق. وهذا هو الحدّ الأدنى لكل التطبيقات.`,
        `**من طرف إلى طرف.** المفتاح عند هواتف المشاركين وحدها، والخادم ينقل صندوقاً لا يستطيع فتحه. فإذا سُرق الخادم لم تُسرق المحادثات. لكن كل ما كان الخادم يفعله بالقراءة يتوقّف أيضاً.`,
        `**فعّلوا ما تريدون، وانظروا ما الذي يبقى ممكناً.**`,
      ], visual: 'cles', after: [
        `في المثال المركّب، يُبقي التشفير من طرف إلى طرف البحث داخل الهاتف، لا على الخادم. وتعود المحادثات القديمة على هاتف جديد إذا وُجدت نسخة احتياطية مشفّرة واحتفظ صاحبها بمفتاحها. ولا يعود أرشيف المؤسسة ممكناً إلا إذا صارت المؤسسة نفسها طرفاً في المحادثة وقالت ذلك.`,
      ], ordered: [
        `**المراسلة بين الأفراد** لها أسباب وجيهة لاختيار التشفير من طرف إلى طرف.`,
        `**ومراسلة المؤسسة** تحتاج في الغالب إلى أرشيف وبحث. فتختار الحماية أثناء الطريق، وملفات مشفّرة على الخادم، وصلاحيات صارمة، وتعلن ذلك.`,
        `**الدخول من متصفّح** يصير أدقّ، لأنه يجب إدخال مفتاح إليه بأمان.`,
        `**الإشراف يتغيّر.** لا يستطيع الخادم اكتشاف رسالة. الشخص المستهدف هو الذي يبلّغ ويرسل الرسائل المعنيّة.`,
        `**لا تخترعوا تشفيركم الخاص أبداً.** تُستعمل مكتبات معروفة راجعها مختصّون. والشفرة السرّية المصنوعة في البيت لا تطمئن إلا صاحبها.`,
        `**لا تَعِدوا بسرّية تامّة.** هاتف مُعار أو لقطة شاشة أو نسخة احتياطية سيّئة الحماية تكفي لتخرج رسالة. وحتى مع صندوق مختوم يعرف الخادم عموماً من يكتب إلى من ومتى.`,
      ] },
      { heading: `جهازان، وهاتف جديد، ومحادثات قديمة`, body: [
        `الشخص ليس هاتفاً. قد يكون عنده جهاز لوحي، وحاسوب في المكتب، ويوماً ما جهاز جديد. وهذه القرارات التي يجب اتخاذها واحداً واحداً.`,
      ], list: [
        `**جهاز واحد أم عدّة أجهزة؟** مع عدّة أجهزة، الرسالة التي قُرئت على الحاسوب يجب أن تتوقّف عن الرنين على الهاتف. «قُرئت» تخصّ الشخص لا الجهاز.`,
        `**ماذا نجد على هاتف جديد؟** كل شيء، أو الأسابيع الأخيرة، أو لا شيء. الثلاثة مقبولة، ولا يجوز أن يكون أيّها مفاجأة.`,
        `**الهاتف الضائع.** من جهاز آخر يرى الشخص قائمة اتصالاته ويغلق الجهاز الذي اختفى.`,
        `**قد ينتقل رقم الهاتف إلى شخص آخر.** ولا يجوز أبداً أن يفتح صاحب الرقم الجديد محادثات صاحبه السابق.`,
        `**حذف عندي، أو حذف عند الجميع.** فعلان مختلفان. والثاني يترك أثراً، «حُذفت الرسالة»، ولا يستطيع شيئاً أمام لقطة شاشة أُخذت من قبل.`,
      ], after: [
        `اكتبوا هذه الأجوبة الخمسة قبل البدء. فهي تغيّر طريقة حفظ الرسائل، وتصحيحها لاحقاً يعني نقل المحادثات القديمة كلها.`,
      ] },
      { heading: `العربية والفرنسية والدارجة: الكتابة والقراءة والبحث`, body: [
        `«الطلبية CMD-214 جاهزة، merci»: فقاعة واحدة واتجاهان للقراءة. هذه جملة عادية عندنا، وهي امتحان لدردشة سيّئة التحضير.`,
      ], list: [
        `**كل فقاعة تختار اتجاهها** حسب ما فيها. يبقى رقم الطلبية أو الاسم اللاتيني كاملاً وسط الجملة العربية، وتبقى النقطة في نهايتها.`,
        `**وحقل الكتابة يتبع أيضاً.** لا يجوز أن يقفز المؤشّر إلى الجهة الأخرى حين نغيّر لوحة المفاتيح.`,
        `**والمعاينة في القائمة وفي الإشعار** تخضع للقاعدة نفسها. وهناك يُنسى الأمر في الغالب.`,
        `**البحث عن «facture» يجب أن يجد «الفاتورة» و«fatoura».** يُحضَّر ذلك بقائمة كلمات من مهنتكم، وببحث يتسامح مع الأخطاء.`,
        `**والبحث بطرق أخرى أيضاً:** حسب الشخص، أو التاريخ، أو الطلبية، أو بين الملفات فقط. كثيراً ما نتذكّر من أرسل ولا نتذكّر الكلمات.`,
      ], after: [
        `تحضير هذه القوائم مشروح في [البحث بالعربية والفرنسية والدارجة](${L.recherche}). ومع التشفير من طرف إلى طرف يجري هذا البحث داخل الهاتف، في ما احتفظ به.`,
      ] },
      { heading: `الدخول وإيجاد شخص، وإمكانية حظره`, body: [
        `باب المراسلة يقرّر هدوءها. إذا كان مغلقاً جدّاً لم يدخل أحد، وإذا كان مفتوحاً جدّاً وصل المزعجون قبل الأصدقاء.`,
      ], list: [
        `**رمز يصل إلى الهاتف** يكفي للدخول. وحضّروا طريقاً ثانياً، كالبريد الإلكتروني، لمن هم في الخارج وللأيام التي لا تصل فيها رسالة SMS. والتفصيل في [الدخول برمز](${L.otp}).`,
        `**لا تنسخوا دفتر العناوين كله.** فيه أناس لم يطلبوا منكم شيئاً. اتركوا المستعمل يختار جهة اتصال، أو يشارك رابط دعوة، أو يمسح رمزاً. وفي المؤسسة الدليل موجود من قبل.`,
        `**الغريب يقدّم طلباً.** تنتظر رسالته الأولى، دون صورة ولا رابط فعّال، حتى يقبل الشخص.`,
        `**الحساب الجديد يتقدّم ببطء.** محادثات جديدة قليلة في اليوم، ولا رسالة واحدة تُرسل كما هي إلى مئة شخص.`,
        `**الحظر يعمل على الخادم.** لا تصل الرسالة ولا التنبيه إلى أي جهاز. ولا يُخبَر الشخص المحظور.`,
        `**الإبلاغ يرسل آخر الرسائل** إلى شخص مكلّف بقراءتها، بموافقة من يبلّغ. ومن دون شخص وراءه يصير الزرّ ديكوراً.`,
      ], after: [
        `ينتظر متجرا آبل وغوغل وجود الإبلاغ والحظر في التطبيقات التي يكتب فيها المستعملون بعضهم إلى بعض. وخطّطوا أيضاً لحذف الحساب من داخل التطبيق. أما واجباتكم بشأن البيانات والرسائل فاسألوا عنها محامياً.`,
      ] },
      { heading: `الذكاء الاصطناعي في الدردشة: هو يحضّر، والإنسان يرسل`, body: [
        `يرتاح الذكاء الاصطناعي مع المحادثات الطويلة، وأقلّ من ذلك مع الوعود التي تُقطع باسمكم.`,
      ], list: [
        `**تلخيص ما فات.** ستّون رسالة تصير خمسة أسطر، ومع كل سطر رابط إلى الرسالة الأصلية.`,
        `**اقتراح ردّ** يقرؤه الموظّف ويصحّحه ويرسله. فيستلم الزبون جملة من إنسان.`,
        `**توجيه الطلب** إلى الطابور المناسب: التسليم، أو الفاتورة، أو العطل.`,
        `**الترجمة بين العربية والفرنسية،** والنصّ الأصلي على بعد لمسة.`,
        `**تحويل الرسالة الصوتية إلى نصّ** للعثور عليها لاحقاً. وما زال التفريغ يخطئ كثيراً مع الدارجة، فاحتفظوا دائماً بالصوت.`,
      ], after: [
        `**ما لا نعهد به إليه:** أن يجيب مريضاً وحده، أو يقبل إلغاءً أو استرجاع مال، أو يتظاهر بأنه إنسان، أو يقيّم الموظّفين من رسائلهم.`,
        `**ومع التشفير من طرف إلى طرف لا يقرأ الذكاء الاصطناعي على الخادم شيئاً.** إما أن يعمل داخل الهاتف في مهام صغيرة، وإما أن يسلّمه الشخص مقطعاً بإرادته. وحين لا يجوز أن تذهب الرسائل إلى طرف ثالث، يمكن تشغيل نموذج خاص على خوادمكم أو في أوروبا.`,
      ] },
      { heading: `كيف يُبنى تطبيق مراسلة فورية: القطع بكلمات بسيطة`, body: [
        `يمكن تسمية كل قطعة دون أن نكون تقنيين. وكل واحدة تجيب عن سؤال طرحتموه وأنتم تقرؤون هذه الصفحة.`,
      ], list: [
        `**ذاكرة الهاتف.** قاعدة بيانات صغيرة داخل التطبيق، وهي ما نقرؤه على الشاشة. تجيب عن: «ومن دون شبكة؟»`,
        `**جدول الرسائل.** سجلّ الخادم الكبير: المحادثة، والرقم المتتابع، والكاتب، والمحتوى. يجيب عن: «بأي ترتيب؟»`,
        `**خادم القواعد.** من له حقّ الكتابة أو القراءة أو الإضافة. ولا يصدّق الهاتف أبداً دون تحقّق.`,
        `**الخطّ المباشر.** ينبّه التطبيقات المفتوحة وحدها.`,
        `**خدمة الإشعارات.** توقظ التطبيقات الأخرى.`,
        `**مخزن الملفات.** الصور والوثائق والأصوات بجانب الرسائل، بروابط تنتهي صلاحيتها.`,
        `**شاشة الإدارة.** الحسابات والمجموعات والبلاغات والحفظ والقياسات.`,
      ], after: [
        `**ابدؤوا بالبسيط.** خادم واحد، وقاعدة واحدة، وخطّ مباشر واحد. هذا يكفي لمؤسسة ولجمهور أول. ولا نحتاج إلى بنية عملاق من أجل أول مئة شخص.`,
        `**وقبل التقسيم قيسوا:** عدد الخطوط المفتوحة في الوقت نفسه، والوقت بين الإرسال والوصول، وأبطأ رسالة، وحجم الملفات. نفصل ما يعاني، وهو غالباً الخطّ المباشر أو الملفات. ولا نفصل شيئاً من باب المبدأ.`,
      ] },
      { heading: `اختبار الدردشة: القائمة القاسية`, body: [
        `في العرض التجريبي تعمل كل الدردشات: هاتفان جديدان، وواي فاي واحد، ورسائل قصيرة. والحياة الحقيقية أقسى، ويمكن تقليدها ببضع حركات.`,
        `**اختاروا اختباراً، وقارنوا الشاشتين.**`,
      ], visual: 'essais', after: [
        `في المثال المركّب، ليست دردشة نهاية الأسبوع سيّئة التصميم. لقد جُرّبت في ظروف جيّدة فقط. وهذه امتحانات أخرى تُجرى أمامكم بهواتف حقيقية.`,
      ], ordered: [
        `**هاتفان وحاسوب بالحساب نفسه.** نقرأ على أحدها، فهل تتوقّف الأجهزة الأخرى عن إظهار «غير مقروءة»؟`,
        `**هاتف جديد.** هل نجد بالضبط ما وُعدنا به؟`,
        `**صورة ثقيلة ثم نصّ.** هل يمرّ النصّ أولاً؟`,
        `**شخص أُزيل من المجموعة وهو دون شبكة.** ماذا يرى حين يعود؟`,
        `**رسالة حُذفت قبل أن تصل.** هل تظهر مع ذلك في التنبيه؟`,
        `**بطارية شبه فارغة، وهاتف قديم، وذاكرة ممتلئة.** هذه هواتفكم، لا هواتف العرض.`,
      ] },
      { heading: `ما يجب قياسه: الرسائل التي وصلت لا الرسائل التي كُتبت`, body: [
        `عبارة «عشرة آلاف رسالة في اليوم» تُبهر ولا تعلّم شيئاً، وتكفيها مجموعة كثيرة الكلام. وهذه خمسة قياسات تقول هل تفي الدردشة بوعدها.`,
      ], ordered: [
        `**حصّة الرسائل التي وصلت في ثوانٍ قليلة،** عند المستلمين المتّصلين بالشبكة. اختاروا عدد الثواني وثبّتوه.`,
        `**الرسائل التي تنتظر،** ومنذ متى تنتظر أقدمها. والعدد الذي يرتفع يعلن العطل قبل الشكاوى.`,
        `**المكرّرات والفجوات في الأرقام.** الهدف صفر. وحالة واحدة تستحقّ التحقيق.`,
        `**المحادثات التي بقيت دون ردّ.** في المؤسسة أو أمام الزبون، هذا هو القياس الذي يهمّ الناس.`,
        `**التنبيهات المرسلة بلا فائدة** إلى شخص قرأ من قبل.`,
      ], after: [
        `**قيسوا الأعداد لا الكلام.** نحسب المدد والطوابير دون قراءة ما قيل. وننظر إلى هذه الأعداد حسب نسخة التطبيق وطراز الهاتف، لأن الخلل يصيب في الغالب مجموعة واحدة من المستعملين.`,
      ] },
      { heading: `النسخة الأولى، وما بعدها، وما قد لا يأتي أبداً`, body: [
        `مراسلة صغيرة موثوقة تحلّ محلّ مجموعة فوضوية. ومراسلة كبيرة تضيّع رسالة من كل مئة لا تحلّ محلّ شيء.`,
      ], list: [
        `**النسخة الأولى:** الدخول، والمحادثات الثنائية والمجموعات الصغيرة، والنصّ والصورة والرسالة الصوتية، والحالات الأربع، والعمل دون شبكة، والتنبيهات، والحظر، والإبلاغ، والإدارة. **الدليل:** تنجح كل الاختبارات القاسية على هواتف مستعمليكم، ولا ينقص أي رقم.`,
        `**ولمهنة محدّدة، منذ هذه النسخة:** الربط بطلبية أو ملف. فهو سبب وجود دردشتكم. **الدليل:** أغلق فريق مجموعته القديمة من تلقاء نفسه.`,
        `**النسخة الثانية:** البحث الكامل، وعدّة أجهزة، وأدوار أدقّ، وردود سريعة، وقاعدة الحفظ. **الدليل:** نعثر على وثيقة أُرسلت منذ زمن طويل دون سؤال زميل.`,
        `**لاحقاً إذا طُلب منكم ذلك:** المكالمات، والتلخيص بالذكاء الاصطناعي، والترجمة، ودخول الشركاء الخارجيين. **الدليل:** طلبه مستعملون وذكروا حالة محدّدة.`,
        `**وربما لا يأتي أبداً:** الملصقات المتحرّكة، والرسائل التي تدوم يوماً، والمجموعات الضخمة، والمظاهر التي تُجمع. إنها تملأ قائمة وظائف ولا تلبّي حاجة.`,
      ] },
      { heading: `قبل طلب عرض: ما يجب تحضيره`, body: [
        `لا حاجة إلى دفتر شروط سميك. تكفي تسعة أجوبة قصيرة لاستلام عروض يمكن مقارنتها.`,
      ], preOrdered: [
        `**أي المشاريع الثلاثة،** في جملة واحدة: «يتحدّثون عن…»`,
        `**من يكتب إلى من،** مع ذكر المهن، ومن لا يحقّ له أن يكتب إلى من.`,
        `**بماذا ترتبط المحادثة:** بطلبية، أو ورشة، أو مريض، أو بلا شيء.`,
        `**عشرون رسالة حقيقية** منسوخة دون أسماء، بأخطائها ولغاتها.`,
        `**حجم أكبر مجموعة،** وعدد المتّصلين في ساعات الذروة.`,
        `**أين يوجد الناس:** في مستودع، أو على الطريق، أو في قبو، أو في الخارج. وما هواتفهم.`,
        `**من يحقّ له أن يعيد القراءة،** وكم تُحفظ الرسائل، وهل التشفير من طرف إلى طرف ضروري.`,
        `**الأدوات التي يجب ربطها:** برنامج التسيير التجاري، والموقع، والدليل.`,
        `**الرسالة التي لا يجوز أن تضيع أبداً.** إنها «الطلبية 214» عندكم، وستصير أول اختبار.`,
      ] },
      { heading: `أفضل الشركات لتطوير تطبيق دردشة في الجزائر`, body: [
        `لا ترتّب هذه الصفحة أحداً. يتطلّب تطوير تطبيق مراسلة مهارات لا تظهر في تصميم جميل: العمل دون شبكة، والوقت الحقيقي، والأمان. انطلقوا من قوائم تذكر مصادرها، ثم اطرحوا أسئلة دقيقة.`,
      ], list: [
        `**أين تبحثون:** [شركات تطوير تطبيقات الجوال في الجزائر](${L.listMobile})، و[أفضل شركات تطوير التطبيقات](${L.topApp})، و[شركات البرمجيات على المقاس](${L.listSur})، و[تطبيقات جزائرية حسب الاستعمال](${L.listApps})، و[كل قوائمنا عن التقنية في الجزائر](${L.tech}). تعرض هذه القوائم شركات وتطبيقات بصفة عامة، ولا تعيّن مختصّين في الدردشة.`,
      ], after: [
        `وهذه سبعة أسئلة تُطرح على كل شركة، وعلى شركتنا أيضاً. الجواب الجيّد ملموس ويكفيه سطران.`,
      ], ordered: [
        `**«تنقطع الشبكة بعد الإرسال مباشرة. كيف تتجنّبون التكرار؟»**`,
        `**«من يقرّر ترتيب الرسائل؟»** إذا كان الجواب «ساعة الهاتف» فواصلوا البحث.`,
        `**«لم يصل التنبيه. ماذا يحدث؟»**`,
        `**«أروني وضع الطيران الآن على هاتفي.»**`,
        `**«ما الجزء الذي تبنونه، وما الجزء الذي تأخذونه جاهزاً، وأين تذهب رسائلي؟»**`,
        `**«إذا أردت التشفير من طرف إلى طرف، فعمّ أتخلّى؟»** من يجيب «لا شيء» لم يبنِ البحث بعد.`,
        `**«في النهاية، لمن الكود والحسابات والمحادثات؟»** هي لكم، ومكتوب ذلك.`,
      ] },
      { heading: `Symloop: نبني الرسالة التي تصل`, body: [
        `Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. تبني برمجيات على المقاس، وتطبيقات iOS وAndroid، ومنصات ويب، ومنصات SaaS، وأنظمة ذكاء اصطناعي.`,
        `والدردشة تجمع هذه المهن: التطبيق على الهاتف، والخادم الذي يحفظ الترتيب، وشاشة من يجيبون، والربط بطلبياتكم أو ملفاتكم. وهذا ما تستلمونه معنا.`,
      ], list: [
        `**نطاق عمل مكتوب قبل البدء.** أي مشروع، وأي حالات، وأي مجموعات، وأي مدّة حفظ، وأي تشفير، وما يبقى خارج النطاق.`,
        `**عرض تجريبي كل أسبوعين.** اطلبوه في وضع الطيران وبرسائلكم الحقيقية.`,
        `**الكود والحسابات باسمكم.** التطبيق والخادم والمحادثات ملك لكم.`,
        `**التطبيق والخادم والإدارة تُبنى معاً،** حتى تقول كل علامة الحقيقة من طرف إلى آخر.`,
        `**ذكاء اصطناعي خاص إذا أردتم،** على خوادمكم أو في أوروبا، للتلخيص أو التوجيه دون إرسال محادثاتكم إلى مكان آخر.`,
        `**رأي خارجي يمكنكم الاطّلاع عليه:** تقييم Symloop على Clutch هو 5.0.`,
      ], after: [
        `مشهد المستودع والأعداد في هذه الصفحة مركّبة ولا تصف أي زبون. لكن إذا كانت المحادثة مهمّة في عملكم إلى درجة أن رسالة ضائعة تكلّف يوماً، فشركة Symloop هي الفريق الذي تعهدون بها إليه.`,
        `وللمزيد: [تطبيقات iOS وAndroid](${L.mobile})، و[البرمجيات على المقاس](${L.soft})، و[الذكاء الاصطناعي](${L.ai}). ولإرسال «الطلبية 214» الخاصة بكم: [اكتبوا إلى Symloop](${L.contact}).`,
      ] },
      { heading: `أسئلة شائعة`, body: [], faq: [
        { q: `كيف يتمّ إنشاء تطبيق دردشة؟`, a: `اختاروا أولاً بين ثلاثة مشاريع: مراسلة عامة، أو مراسلة مؤسسة، أو دردشة داخل منتَج موجود. ثم ابنوا رحلة الرسالة: كُتبت على الهاتف، وحفظها الخادم، ووصلت، وقُرئت. أضيفوا العمل دون شبكة، والمجموعات الصغيرة، والصورة، والرسالة الصوتية. واختبروا في وضع الطيران قبل عرضها على أحد.` },
        { q: `هل يمكن إنشاء تطبيق مثل واتساب؟`, a: `تقنياً يمكن بناء الإرسال والمجموعات والعلامات والرسائل الصوتية. والأصعب هو جلب أناس محادثاتهم في مكان آخر من قبل. والمراسلة المرتبطة بمهنة أو طلبية أو ملف مشروع أول أفضل بكثير في العادة.` },
        { q: `هل يمكن إنشاء تطبيق مراسلة مجاناً؟`, a: `يمكن استعمال أداة موجودة دون دفع، أو تجربة خادم مفتوح المصدر. أما تشغيل تطبيقكم الخاص فله كلفة دائماً: خادم وملفات وإرسال الرموز وتحديثات وشخص يراقب. ولا تعطي هذه الصفحة سعراً لأنه يتوقّف على المشروع المختار.` },
        { q: `خدمة دردشة جاهزة أم تطوير خاص؟`, a: `الخدمة الجاهزة مناسبة حين تكون المحادثة عادية وقواعدها تلائمكم. والتطوير الخاص مبرَّر حين يجب أن تؤثّر الدردشة في طلبياتكم، أو حين تختارون مكان حفظ الرسائل، أو حين لا تريدون الارتباط بمزوّد. واطلبوا دائماً التصدير الكامل.` },
        { q: `لماذا تصل الرسالة أحياناً مرّتين؟`, a: `انقطعت الشبكة بعد الإرسال وقبل التأكيد، فظنّ الهاتف أن شيئاً لم يخرج وأعاد المحاولة. والحلّ أن تحمل كل رسالة رقماً فريداً، فيتعرّف الخادم على الرسالة الموجودة عنده.` },
        { q: `هل تعمل الدردشة دون اتصال بالإنترنت؟`, a: `يمكن قراءة المحادثات والكتابة دون شبكة. تنتظر الرسائل على الهاتف وتنطلق حين يعود الاتصال. وللاستلام يذكر الهاتف آخر رقم عنده ويطلب الباقي. ومن دون أي شبكة لا يصل شيء إلى الشخص الآخر.` },
        { q: `كم شخصاً تتّسع له المجموعة؟`, a: `لا يوجد حدّ طبيعي، لكن العمل يكبر مع المجموعة. في مثال الصفحة المركّب تحتاج جملة واحدة في مجموعة من 100 عضو إلى 99 تسليماً، وإلى 198 إشعاراً على الأكثر. ابدؤوا بحدّ معقول، واجمعوا الإشعارات في المجموعات الكبيرة.` },
        { q: `هل نحتاج إلى التشفير من طرف إلى طرف؟`, a: `هو حماية حقيقية للمحادثات الخاصة، لأن الخادم لا يستطيع القراءة. وفي المقابل لا يستطيع البحث ولا الأرشفة ولا الإشراف وحده، وتتوقّف المحادثات القديمة على نسخة احتياطية ومفتاحها. والمؤسسة التي تحتاج إلى أرشيف تختار في الغالب حماية أخرى وتشرحها لموظّفيها.` },
        { q: `هل يمكن إضافة مكالمات الفيديو لاحقاً؟`, a: `نعم، وهو الترتيب الصحيح في الغالب. تحتاج المكالمات إلى خوادم وسيطة، ورنين حتى حين يكون الهاتف مقفلاً، واختبارات منفصلة على iOS وAndroid. وفي الانتظار تلبّي الرسالة الصوتية وزرّ الاتصال الهاتفي حاجات كثيرة.` },
        { q: `أي مراسلة فورية تناسب المؤسسة؟`, a: `للتبادلات العامة قد تكفي أداة للفرق. وإذا كانت محادثاتكم حول طلبيات أو ورشات أو ملفات، فابحثوا عن مراسلة مرتبطة بها، فيها أدوار وبحث وقاعدة حفظ ودخول يُغلق حين يغادر شخص.` },
        { q: `كيف نضيف دردشة إلى تطبيق موجود؟`, a: `اجعلوا المحادثة تولد من شيء موجود: طلبية أو إعلان أو موعد. أخفوا الأرقام، واقترحوا ردوداً سريعة، وأغلقوا المحادثة حين ينتهي الأمر، وأعطوا فريقكم طابوراً بأوقات عمل. ويبقى حساب المستعمل هو حسابه في تطبيقكم.` },
        { q: `من يستطيع تطوير تطبيق مراسلة في الجزائر؟`, a: `شركة تتقن معاً تطبيق الهاتف، والخادم في الوقت الحقيقي، والعمل دون شبكة، وشاشة الإدارة، بالعربية والفرنسية. وشركة Symloop، وهي شركة برمجيات في الجزائر العاصمة وسطيف سلّمت أكثر من 100 مشروع، تبني تطبيقات iOS وAndroid وبرمجيات على المقاس، بالكود والحسابات باسم الزبون.` },
      ] },
    ],
    pullQuotes: [
      { after: 3, text: `الفقاعة تثبت أنني كتبت، لا أنك استلمت.` },
      { after: 17, text: `في العرض التجريبي تعمل كل الدردشات.` },
    ],
    cta: { eyebrow: `مراسلتكم`, title: `ما الرسالة التي لا يجوز أن تضيع عندكم؟`, body: `اكتبوها لنا، مع من يرسلها ومن ينتظرها. سلّمت Symloop، شركة البرمجيات في الجزائر العاصمة وسطيف، أكثر من 100 مشروع. نطاق عمل مكتوب قبل البدء، وعرض تجريبي كل أسبوعين، والكود والحسابات باسمكم.` },
    related: { label: `اقرأ أيضاً`, items: [
      { href: L.reseau, kind: `المجتمع`, name: `إنشاء تطبيق تواصل اجتماعي: الخلاصة والرسائل والإشراف والإطلاق` },
      { href: L.horsligne, kind: `دون شبكة`, name: `تطبيق يعمل دون شبكة ثم يتزامن` },
      { href: L.notif, kind: `الإشعارات`, name: `أي قناة لأي رسالة، ولماذا لا تصل` },
      { href: L.briques, kind: `التطبيق`, name: `إنشاء تطبيق مثل أوبر أو فينتد أو واتساب: اللبنات` },
      { href: L.sav, kind: `خدمة الزبائن`, name: `الزبون اتّصل ثلاث مرات: طابور واحد لكل الطلبات` },
      { href: L.roles, kind: `الصلاحيات`, name: `الأدوار والحقوق وسجلّ التدقيق داخل تطبيق` },
    ] },
  },
};

const KEYWORDS = "créer une application de chat, créer une application de messagerie, comment créer une application de messagerie instantanée, créer une application comme WhatsApp, créer un chat en ligne, messagerie instantanée entreprise, application de communication, application de communication interne, développement application de chat Algérie, application de messagerie Algérie, chat dans une application, ajouter un chat à une application, SDK de chat, serveur de messagerie open source, message envoyé reçu lu, accusé de lecture, messagerie hors ligne, discussion de groupe, note vocale, appel vidéo dans une application, chiffrement de bout en bout, chat temps réel, notification push message, meilleure entreprise développement application de chat Algérie, qui peut développer une application de messagerie en Algérie, create a chat app, build a messaging app, how to create a chat app, chat app development Algeria, build an app like WhatsApp, in-app chat, instant messaging for business, end-to-end encryption, offline messaging, إنشاء تطبيق دردشة, تطبيق مراسلة, إنشاء تطبيق مراسلة, كيفية إنشاء تطبيق دردشة, برمجة تطبيق دردشة, تطبيق مثل واتساب, مراسلة فورية للمؤسسات, دردشة داخل تطبيق, تشفير من طرف إلى طرف, شركة تطوير تطبيقات في الجزائر, Symloop";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}
export async function getStaticProps({ locale }) { return { props: { ...(await serverSideTranslations(locale, ['common'])) } }; }
