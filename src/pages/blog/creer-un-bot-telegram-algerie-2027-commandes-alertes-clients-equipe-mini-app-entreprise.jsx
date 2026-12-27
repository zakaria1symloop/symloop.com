import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/creer-un-bot-telegram-algerie-2027-commandes-alertes-clients-equipe-mini-app-entreprise.mjs';

const SLUG = 'creer-un-bot-telegram-algerie-2027-commandes-alertes-clients-equipe-mini-app-entreprise';
const FIGURES = ['drisses', 'cloche', 'passerelle', 'phare', 'maree'];
const DATE = '2026-12-28';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  sm: '/developpement-logiciel-sur-mesure-algerie/',
  apps: '/top-entreprises-developpement-application-algerie/',
  topia: '/top-entreprises-ia-algerie/',
  darija: '/ia-darija-algerienne/',
  free: '/freelance-algerie/',
  sms: '/api-sms-algerie/',
  whatsapp: '/blog/agent-ia-whatsapp-entreprise-algerie-2027-architecture-fenetre-24-heures-templates-passage-humain-cout-message/',
  chatbot: '/blog/chatbot-entreprise-algerie-2027-assistant-ia-qui-repond-avec-vos-documents-cite-la-page-droits-d-acces-je-ne-sais-pas-jeu-de-questions/',
  notif: '/blog/notifications-application-algerie-2027-push-sms-whatsapp-boite-in-app-quel-canal-pour-quel-message-pourquoi-elles-n-arrivent-pas-cout-par-envoi/',
  agent: '/blog/creer-un-agent-ia-algerie-2027-fiche-de-poste-outils-droits-tests-claude-chatgpt-copilot-n8n/',
  paiement: '/blog/integrer-paiement-en-ligne-cib-edahabia-application-algerie-2027-page-de-paiement-confirmation-webhook-etats-de-commande-rapprochement-remboursement/',
  pwa: '/blog/pwa-ou-application-native-algerie-2027-quand-application-web-installable-suffit-quand-il-faut-les-stores/',
  chat: '/blog/creer-une-application-de-chat-algerie-2027-messagerie-groupes-appels-hors-ligne-chiffrement/',
  roles: '/blog/roles-droits-journal-d-audit-application-algerie-2027-qui-voit-quoi-qui-modifie-quoi-qui-a-change-ce-prix-acces-par-agence-approbations/',
  panne: '/blog/savoir-que-votre-application-est-en-panne-avant-vos-clients-algerie-2027-surveillance-alertes-astreinte-rapport-du-lundi/',
  bilingue: '/blog/application-en-arabe-et-en-francais-algerie-2027-droite-a-gauche-chiffres-dates-polices-traductions-darija-ce-qu-on-construit/',
  recherche: '/blog/recherche-dans-une-application-algerie-2027-catalogue-arabe-francais-darija-fautes-synonymes-classement-zero-resultat/',
  api2: '/blog/integrer-logiciel-existant-api-algerie-2027-comptabilite-erp-caisse-webhooks-exports-sans-api/',
  backoffice: '/blog/agent-ia-back-office-erp-algerie-2027-outils-lecture-ecriture-plafonds-approbation-idempotence-journal-ce-que-l-agent-a-le-droit-de-faire/',
  heberger: '/blog/heberger-application-algerie-ou-europe-2027-ou-mettre-serveurs-et-donnees-latence-paiement-sauvegardes-reprise-montage-mixte/',
  catalogue: '/blog/comment-creer-un-catalogue-en-ligne-en-algerie-2027-catalogue-pdf-jamais-a-jour-fiches-produits-prix-par-client-demande-de-devis-sans-boutique/',
  cahier: '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/',
  choisir: '/blog/entreprise-developpement-logiciel-algerie-2027-sur-mesure-ou-logiciel-existant-comment-choisir/',
  portail: '/blog/portail-de-commande-b2b-grossiste-algerie-2027-detaillants-commandent-eux-memes-prix-credit-heure-limite/',
  bots: 'https://core.telegram.org/bots',
  faq: 'https://core.telegram.org/bots/faq',
  api: 'https://core.telegram.org/bots/api',
  features: 'https://core.telegram.org/bots/features',
  webapps: 'https://core.telegram.org/bots/webapps',
  payments: 'https://core.telegram.org/bots/payments',
  stars: 'https://core.telegram.org/bots/payments-stars',
  tutorial: 'https://core.telegram.org/bots/tutorial',
};

const CONTENT = {
  fr: {
    kind: 'Boutiques, grossistes, académies, équipes, médias · Algérie · 2027',
    title: 'Créer un bot Telegram en Algérie (2027) : commandes, alertes, équipe et Mini App pour entreprise',
    dek: 'Un mât de signaux répond à chaque navire, mais il n’appelle jamais un inconnu. Voici comment construire un bot que vos clients comprennent, qui n’enregistre pas deux fois la même commande, et qui passe la main à une personne.',
    publishedAt: 'Décembre 2026', readTime: '30 min de lecture', author: 'Symloop', about: ['Créer un bot Telegram', 'Bot Telegram', 'Bot Telegram entreprise', 'Bot Telegram pour boutique', 'Chatbot Telegram', 'Telegram Mini App', 'Bot Telegram IA', 'Bot Telegram Python', 'Alertes Telegram', 'Bot Telegram en Algérie'],
    intro: [
      `**Créer un bot Telegram, c’est dresser un mât de signaux à l’entrée du port.** Peu de drapeaux, un seul sens pour chacun, une réponse à chaque navire, et tout est écrit dans un registre.`,
      `Vos clients vous écrivent déjà sur Telegram. Ou votre équipe de terrain rend compte dans un groupe où tout le monde parle. Ou votre logiciel doit prévenir la bonne personne d’une panne ou d’un stock vide. Ou vous tenez une académie, un média, un canal. Ou vous hésitez entre un bot, une Mini App et une vraie application. Cette page est pour vous.`,
      `**Vous voulez seulement un bot ce soir, pour essayer ?** C’est possible sans nous, et la deuxième partie donne le chemin officiel. Faites-le d’abord.`,
      `**Une précision, une seule fois.** Les données personnelles, les messages commerciaux et le paiement ont leurs règles. Demandez-les à l’autorité compétente ou à une personne du métier : cette page n’en résume aucune. Le grossiste, le groupe, les commandes, les clients, le personnel, les secondes et les heures qui suivent sont des exemples construits. Les pages officielles citées ont été lues en décembre 2026.`,
    ],
    sections: [
      { heading: 'La commande du jeudi, retrouvée samedi sous une photo', body: [
        `La scène est inventée. Un grossiste a un groupe Telegram avec 180 boutiques. Jeudi soir, quelqu’un écrit : « comme la dernière fois, mais pas de bleu ». Onze messages plus loin, une autre personne redemande le prix. Samedi, on retrouve la commande, sous une photo.`,
        `On annonce un bot. Sa première version répond « je n’ai pas compris » à neuf messages sur dix. Le groupe rit, puis recommence à écrire à la personne du dépôt.`,
      ], after: [
        `Regardez comment fait un port. Au mât, quelques drapeaux. Chacun a un seul sens, connu des deux côtés. Un signal inconnu ne reçoit pas le silence, il reçoit : « répétez, ou choisissez ». Et chaque passage est écrit dans le registre.`,
        `D’où les quatre idées de cette page. Un bot n’est pas une personne : il propose peu de choix et dit ce qu’il sait faire. Chaque message reçu est noté dans votre base **avant** la réponse. Un bouton pressé deux fois donne une seule commande. **Et quand les drapeaux ne suffisent plus, quelqu’un qui a un nom prend la suite.**`,
      ] },
      { heading: 'Un bot ce soir avec @BotFather, et ce que cette page n’est pas', body: [
        `Telegram a son propre outil pour créer un bot. Il s’appelle @BotFather, et on lui parle comme à n’importe quel contact.`,
      ], preOrdered: [
        `**Ouvrez @BotFather et envoyez /newbot.** Il demande un nom, puis un identifiant, et vous donne un jeton. [La page officielle décrit chaque commande](${L.features}).`,
        `**Suivez le tutoriel de Telegram.** Il va [de @BotFather à un premier bot qui répond](${L.tutorial}). Il est écrit en Java, et renvoie à des exemples équivalents, dont un en Python.`,
        `**Gardez le jeton pour vous.** Ne le collez ni dans un message, ni dans un fichier public, ni dans une capture d’écran.`,
        `**Montrez votre bot à trois personnes.** Regardez ce qu’elles écrivent. C’est déjà un vrai essai.`,
      ], after: [
        `Faut-il coder ? Pour ce premier pas, Telegram répond lui-même qu’il faut [au moins quelques notions de programmation](${L.bots}). Coder un bot Telegram qui dit bonjour est un bon exercice. La suite de cette page commence le jour où de vraies commandes en dépendent.`,
        `**Vous cherchez un bot qui recharge du crédit, télécharge des vidéos ou trouve le nom d’un numéro ? Ce n’est pas ici.** Et ne donnez à aucun bot de ce genre votre numéro, un code reçu par SMS ou un mot de passe.`,
      ] },
      { heading: 'Bot, groupe, canal, Mini App : quatre choses différentes', body: [
        `On dit « un Telegram » pour tout. Pourtant, choisir la mauvaise forme gâche un bon projet.`,
      ], list: [
        `**Le canal parle à tous.** Un texte, une photo, les mêmes pour chacun. Parfait pour une annonce. On n’y prend pas une commande.`,
        `**Le groupe mélange tout le monde.** Chacun lit chacun. Vivant à dix, illisible à 180.`,
        `**Le bot parle avec chaque personne, seule.** Il pose une question, attend, répond, et retient où l’on en est.`,
        `**La Mini App est une page web ouverte dans Telegram.** Un catalogue, un calendrier, un panier, sans quitter la conversation.`,
      ], after: [
        `Ils vont bien ensemble. Le canal annonce l’arrivage, un bouton mène au bot, et le bot ouvre une Mini App quand il y a un panier. **Le canal attire, le bot écoute, la Mini App remplit.**`,
        `Vous voulez une messagerie à vous, pour vos équipes ou dans votre produit ? C’est un autre projet : [créer une application de chat](${L.chat}).`,
      ] },
      { heading: 'Six maisons, et pas deux fois le même bot', body: [
        `« Il nous faut un bot. » Pour quel geste ? Trouvez votre ligne : le geste qui compte, ce que l’on craint, ce qui tue le projet.`,
      ], preOrdered: [
        `**Le grossiste, la boutique.** Le geste : commander sans attendre une réponse. La crainte : la mauvaise taille dans le carton. Ce qui tue le projet : un catalogue faux. Un bot Telegram pour boutique commence donc par [un catalogue à jour](${L.catalogue}).`,
        `**L’académie, le centre de formation.** Le geste : s’inscrire, recevoir sa salle et son rappel. La crainte : arriver le mauvais jour. Ce qui tue le projet : un planning que personne ne corrige.`,
        `**La clinique, le salon, le service.** Le geste : prendre ou déplacer un rendez-vous. La crainte : que l’on sache pourquoi. Ce qui tue le projet : demander un motif médical dans la conversation. On demande un jour et un service, rien de plus.`,
        `**L’équipe de terrain.** Le geste : envoyer une photo et une position, avec le nom du chantier. La crainte : parler dans le vide. Ce qui tue le projet : retaper le soir ce que l’on a envoyé le matin.`,
        `**La machine, le serveur, le stock.** Le geste : prévenir la personne de service, et elle seule. La crainte : le message que personne n’a lu. Ce qui tue le projet : quarante alertes par jour pour rien.`,
        `**Le média, l’association, avec un canal.** Le geste : s’inscrire à un sujet, demander un document. La crainte : être noyé. Ce qui tue le projet : traiter le bot comme un second canal.`,
      ], after: [
        `Trois lignes vous ressemblent ? Prenez-en une. **Un mât qui porte tous les drapeaux ne dit plus rien.**`,
      ] },
      { heading: 'Vos clients sont-ils déjà sur Telegram ?', body: [
        `C’est la première question, et elle se pose sans écrire une ligne de code. Demandez à vingt clients, un par un : « Vous ouvrez Telegram dans la semaine ? » Comptez les oui. Pas les « je pourrais l’installer ».`,
      ], list: [
        `**Beaucoup de oui :** un bot Telegram pour entreprise a sa place. Ils n’installent rien, ils touchent un lien.`,
        `**Ils sont sur WhatsApp :** restez où ils sont. Les règles et le chemin sont dans [l’agent WhatsApp pour entreprise](${L.whatsapp}).`,
        `**Ils viennent une fois par an :** une page web avec un formulaire suffit. Personne n’ouvre une messagerie pour un seul devis.`,
        `**Ils viennent chaque jour et restent longtemps :** une application a du sens. Commencez par [application web installable ou native](${L.pwa}).`,
        `**C’est votre équipe, pas vos clients :** vous pouvez choisir l’outil avec elle. C’est le cas le plus simple.`,
      ], after: [
        `Le choix entre plusieurs canaux pour prévenir quelqu’un, notification, SMS ou messagerie, a sa propre page : [les notifications d’une application](${L.notif}).`,
        `**Si cinq clients sur vingt disent oui, ne fermez pas le téléphone.** Le bot devient une porte de plus, pas la seule.`,
      ] },
      { heading: 'Le mât n’appelle pas un inconnu', body: [
        `Voici la règle qui surprend. La présentation officielle l’écrit ainsi : [un bot ne peut pas commencer une conversation avec une personne](${L.bots}). Elle doit d’abord lui envoyer un message, ou l’ajouter à un groupe. La version de novembre 2026 ajoute une porte : [le propriétaire du bot peut inviter jusqu’à 10 personnes à la fois](${L.api}), et le bot peut ensuite leur écrire. C’est commode pour une petite équipe.`,
        `Pour vos clients, un fichier de 180 numéros ne suffit donc pas. Il faut leur donner une raison de venir, et un chemin court.`,
      ], list: [
        `**Un lien qui dit d’où l’on vient.** L’adresse du bot sur t.me peut porter [un paramètre de démarrage, jusqu’à 64 caractères](${L.features}). « facture », « vitrine-setif », « canal » : vous saurez quelle porte marche.`,
        `**Un QR code au comptoir,** avec une phrase : « Suivez votre commande ici. »`,
        `**Une ligne sur la facture** et sur le bon de livraison.`,
        `**Un bouton sur le site,** à côté du téléphone.`,
        `**Le message épinglé du groupe actuel,** pendant quelques semaines.`,
      ], after: [
        `Et le premier message ? Il tient en quatre lignes. Qui répond : « Bot du dépôt, pas une personne. » Ce qu’il sait faire : commander, suivre, parler à quelqu’un. Quand une personne répond : les jours et les heures. Comment arrêter : un mot, un bouton. **Le navire doit savoir à quel port il parle avant de lever son pavillon.**`,
      ] },
      { heading: 'Un premier écran, une phrase, trois boutons', body: [
        `Un écran vide avec « Comment puis-je vous aider ? » fait peur. Que peut-on dire ? On essaie, on se trompe, on s’en va.`,
      ], list: [
        `**Une phrase.** « Que voulez-vous faire ? »`,
        `**Trois ou quatre boutons,** avec les mots de vos clients. « Commander », « Où est ma commande », « Parler à quelqu’un ».`,
        `**« Parler à quelqu’un » toujours là,** à la même place.`,
        `**Un chemin de retour.** « Recommencer », sans perdre ce qui est déjà choisi.`,
        `**Un résumé avant de valider.** Articles, quantités, ville. On corrige une ligne, pas tout.`,
        `**Pour un message inconnu, jamais un mur.** « Je n’ai pas compris. Voulez-vous commander, suivre, ou parler à Samia ? »`,
      ], after: [
        `Créer un chatbot Telegram, ce n’est pas imiter une personne. C’est rendre trois gestes très faciles. **Si vous hésitez sur un bouton, retirez-le une semaine et regardez qui le réclame.**`,
      ] },
      { heading: 'Vingt commandes, quatre façons de les prendre', body: [
        `Prenons les mêmes 20 commandes d’exemple, 49 articles en tout. Douze n’ont qu’un article, une en a 14. Pour chacune il faut cinq choses : l’article, la taille, la quantité, la ville, le téléphone. Un échange, ici, c’est un message ou un appui, d’un côté ou de l’autre.`,
        `Nos règles. **Texte libre :** un message, une confirmation, puis une question et une réponse pour chaque chose oubliée. **Commandes tapées :** une ligne et une réponse par article, deux échanges de plus par faute, 13 fautes dans notre liste, et une personne intervient après la deuxième. **Boutons :** trois questions par article, puis la ville, le téléphone, la confirmation ; au cinquième article, le client se lasse et écrit à quelqu’un. **Formulaire :** trois échanges, mais la page ne s’ouvre pas sur 3 téléphones. Chaque question qu’une personne doit poser ajoute deux échanges. **Hissez un signal après l’autre.**`,
      ], visual: 'drisses', after: [
        `Le texte libre paraît rapide, avec 82 échanges. Mais 6 commandes seulement sont complètes, et une personne doit poser 21 questions. Sept fois, c’est la taille qui manque.`,
        `Les commandes tapées donnent 10 commandes complètes, avec 130 échanges. Les boutons en donnent 18, avec 328 échanges. Une commande d’un seul article en demande 12, c’est très bien. Celle de 14 articles en demanderait 90. Le formulaire prend tout en 66 échanges, et 17 commandes arrivent complètes.`,
        `**Aucune façon ne gagne partout.** Des boutons quand il y a peu de réponses. Un formulaire dès qu’il y a un panier ou une date. Et le texte libre toujours accepté à la fin, pour « livrez après 16 h, la rue est fermée ». Quand le même détaillant commande chaque semaine, regardez aussi [le portail de commande](${L.portail}).`,
      ] },
      { heading: '« Confirmer », pressé trois fois', body: [
        `Le client appuie sur « Confirmer ». Rien ne bouge. Il appuie encore. Vous, au dépôt, vous préparez deux cartons.`,
        `Voici 12 clients, chacun avec sa patience, de 1 à 12 s, dans une liste que nous avons inventée. Trois d’entre eux appuient une troisième fois quand l’attente dure le double. **Faites attendre la cloche.**`,
      ], visual: 'cloche', after: [
        `Si le bot réagit après 3 s, 4 clients appuient de nouveau, et 17 commandes sont créées au lieu de 12. Après 10 s, il y en a 26. Avec un numéro par panier, il y en a 12, quelle que soit l’attente.`,
      ], ordered: [
        `**Répondre tout de suite.** Telegram affiche une attente sur le bouton [jusqu’à ce que le bot réponde à l’appui](${L.api}). Le bouton devient « reçu », puis le travail se fait derrière.`,
        `**Donner un numéro à chaque panier,** dès le premier article. Le deuxième appui retrouve le premier, et répond : « déjà enregistrée, n° 214 ».`,
        `**Garder le panier dans votre base,** pas dans le bouton. Un bouton ne porte que [1 à 64 octets](${L.api}) : juste assez pour un numéro court.`,
        `**Faire pareil avec les messages reçus.** Si le même arrive deux fois, le registre le reconnaît.`,
      ] },
      { heading: 'Arabe, français, darija, « 3 » et « ع »', body: [
        `Vos clients changent de langue au milieu d’une phrase. Le bot doit le supporter sans se vexer.`,
      ], list: [
        `**La langue se choisit par un bouton,** au premier message. « العربية », « Français ». On peut changer plus tard.`,
        `**La darija s’écrit dans deux alphabets.** « Chhal », « شحال », « ch7al » : la même question. Notez les vraies formes de vos clients.`,
        `**De droite à gauche.** Un numéro de commande ou une taille au milieu d’une phrase arabe peut changer de place à l’écran. Mettez-le sur sa propre ligne.`,
        `**Les chiffres.** « 2 », « ٢ », « deux », « زوج ». Le bot doit comprendre les quatre, et réafficher un seul format.`,
        `**Les noms d’articles.** Un client dit le surnom, pas la référence. Une liste de surnoms vaut mieux qu’un long discours. Voyez [la recherche en arabe, français et darija](${L.recherche}).`,
        `**Des boutons courts.** Un mot français de quatorze lettres se coupe sur un petit téléphone.`,
      ], after: [
        `Les polices, les dates et la lecture de droite à gauche sont expliquées dans [une application en arabe et en français](${L.bilingue}). **Faites relire chaque phrase par une personne qui parle à vos clients, pas par celle qui a écrit le code.**`,
      ] },
      { heading: 'Photos, documents, voix, position : où vont-ils ?', body: [
        `Un bot peut recevoir presque tout. La vraie question vient après : dans quel dossier cela finit-il ?`,
      ], list: [
        `**La taille.** Avec le service standard, un bot [récupère un fichier jusqu’à 20 Mo, et en envoie un jusqu’à 50 Mo](${L.faq}). Au-delà, donnez un lien vers votre espace.`,
        `**La photo compressée.** Une photo peut arriver allégée. Pour lire une étiquette, demandez l’envoi en fichier, et essayez avec un vrai téléphone.`,
        `**Le nom.** « IMG_4471 » ne dit rien. Le bot renomme : chantier, date, personne.`,
        `**Le bon dossier.** Il demande : « Pour quel chantier ? », avec les trois derniers en boutons.`,
        `**La note vocale.** Elle est gardée, transcrite si vous le voulez, puis relue par une personne si elle contient une commande.`,
        `**La position.** Un bouton la demande, avec une phrase qui dit pourquoi. Jamais en silence.`,
        `**Le double.** Copiez le fichier chez vous. Une conversation n’est pas une archive.`,
      ], after: [
        `**Un document bien reçu et mal rangé est perdu deux fois :** par vous, puis par la personne qui croit l’avoir envoyé.`,
      ] },
      { heading: 'Qui monte à bord du bot de l’équipe ?', body: [
        `Un bot interne montre des adresses, des stocks, peut-être des prix. Le lien circule vite. Voici 7 tentatives d’exemple, et cinq verrous possibles.`,
        `Nos règles. Le lien secret arrête celui qui a seulement deviné le nom. Le numéro, partagé par [le bouton prévu par Telegram, en conversation privée](${L.api}), est comparé à la liste du personnel. Un responsable, à qui l’on demande la première fois, laisse entrer la nouvelle recrue et refuse un inconnu. Les droits par rôle arrêtent une demande de trop. Et l’accès se retire le jour du départ. **Fermez les barrières une à une.**`,
      ], visual: 'passerelle', after: [
        `Avec le lien seul, 6 personnes sur 7 montent, dont 4 en trop. **Un lien secret n’est pas un verrou : il se transfère d’un doigt.** Avec le lien et la liste, il en reste 3 en trop, et la nouvelle recrue reste à quai, à tort.`,
        `Les cinq verrous ensemble laissent monter 3 personnes, dont 1 de trop : celle qui tient un téléphone prêté. Aucun verrou de cette liste ne la voit. Pour un geste grave, demandez donc une confirmation de plus. Et sans le cinquième verrou, le chauffeur parti en octobre lit toujours vos adresses.`,
        `**La vraie serrure, c’est la liste du personnel, et elle doit être vivante.** Qui l’a changée, quand, pour qui : c’est le sujet des [rôles et du journal](${L.roles}).`,
      ] },
      { heading: 'Un bot dans un groupe : qu’il se taise d’abord', body: [
        `On imagine un bot qui lit tout le groupe et range les commandes. Ce n’est pas le réglage de départ.`,
      ], list: [
        `**Il ne voit pas tout.** Par défaut, un bot ajouté à un groupe est en [mode confidentialité, et ne reçoit que ce qui le concerne](${L.features}) : les commandes qui lui sont adressées, les réponses à ses messages. Un bot administrateur, lui, lit tout ce que les membres écrivent.`,
        `**Dites-le au groupe.** S’il lit tout, chacun doit le savoir.`,
        `**Une réponse courte, puis la suite en privé.** « Je vous réponds dans notre conversation. » Personne ne veut lire quarante étapes d’une autre commande.`,
        `**Une vitesse à ne pas dépasser :** [20 messages par minute dans un groupe](${L.faq}). Si vous touchez cette limite, le problème n’est pas la limite.`,
        `**Une seule utilité.** Résumer la journée à 18 h, par exemple. Pas commenter chaque photo.`,
      ], after: [
        `**Le meilleur bot de groupe est celui dont personne ne se plaint.** Le travail se fait dans la conversation privée, ou dans votre logiciel.`,
      ] },
      { heading: 'Prévenir 6 000 personnes, quand 150 sont concernées', body: [
        `L’eau est coupée dans un quartier. Votre bot a 6 000 abonnés d’exemple, et 150 habitent là. Vous écrivez à tout le monde. Quand le savent-elles ?`,
        `Telegram indique [environ 30 messages par seconde pour un envoi en nombre](${L.faq}), sauf option payante, et conseille d’éviter plus d’un message par seconde dans une même conversation. **Agrandissez le port.**`,
      ], visual: 'phare', after: [
        `Pour 6 000 abonnés, il faut 3 min 20 s. Si les 150 sont mêlées aux autres, au hasard, environ 45 le savent après une minute, et la dernière vers 3 min 19 s. Pour 20 000 abonnés, elle attend environ 11 min 3 s. Envoyez-leur d’abord : 5 s, toujours.`,
      ], ordered: [
        `**D’abord ceux que cela concerne.** Il faut donc savoir qui habite où, et l’avoir demandé.`,
        `**Et peut-être seulement eux.** Un bon message part vers peu de personnes.`,
        `**Le même texte pour tous ? C’est le travail du canal.**`,
        `**Un bouton « Arrêter ces messages » dans chaque alerte.** Un appui, c’est fini, sans question. Et le choix est écrit dans votre base.`,
        `**L’alerte du serveur ou du stock** va à la personne de service, avec un bouton « Je m’en occupe ». Sans appui après quelques minutes, elle va à la suivante.`,
      ] },
      { heading: 'Le registre est chez vous, pas dans la messagerie', body: [
        `Au port, on n’appelle pas un navire pour savoir ce qu’il a dit hier. On ouvre le registre.`,
      ], list: [
        `**D’abord écrire, ensuite répondre.** Le message entre dans votre base, puis le bot parle. Si tout s’arrête entre les deux, rien n’est perdu.`,
        `**Une personne, une fiche.** Son numéro de conversation, sa langue, sa boutique. Pas trois fiches pour trois téléphones.`,
        `**Les commandes avec leur état.** Reçue, préparée, partie, livrée. Le bot lit cet état, il ne l’invente pas.`,
        `**Les accords.** Ce que la personne a accepté de recevoir, quand, et quand elle a dit stop.`,
        `**Une vue pour l’équipe.** Une page avec les conversations en attente, pas un téléphone qui passe de main en main.`,
        `**Un export.** Un fichier que vous ouvrez sans nous et sans Telegram.`,
      ], after: [
        `**Posez cette question à toute société : « Si Telegram s’arrête ce soir, que me reste-t-il demain matin ? »** La bonne réponse est : tout, sauf un canal.`,
      ] },
      { heading: 'Relier le bot à ce qui existe déjà', body: [
        `« Vous en avez encore, en 42 ? » Un bot qui ne connaît pas le stock ne peut que dire : « on vous rappelle. »`,
      ], list: [
        `**Le stock.** Oui, non, ou « peu ». Une quantité exacte vieille de trois heures fâche plus qu’elle n’aide.`,
        `**La commande.** Elle entre dans votre logiciel, au même endroit que celles du comptoir.`,
        `**La facture.** Le bot envoie le document produit par votre logiciel. Il n’en fabrique pas un autre.`,
        `**L’agenda.** Il montre les places libres, et en garde une pendant que la personne confirme.`,
        `**La clé la plus étroite.** Le bot lit le stock et crée une commande. Il n’a pas besoin du reste.`,
      ], after: [
        `Votre logiciel n’a pas d’interface ? Les chemins possibles sont dans [relier un logiciel existant](${L.api2}). **Et si le stock n’est juste nulle part, le bot n’est pas votre premier projet.**`,
      ] },
      { heading: 'Le serveur s’endort jeudi soir', body: [
        `Un bot est un programme qui tourne sur une machine. Si elle s’arrête, Telegram garde les messages en attente, mais [pas plus de 24 heures](${L.api}). Et rien ne vous le dit.`,
        `Voici 48 heures d’exemple, du jeudi 18 h au samedi 18 h, avec 90 messages rangés par tranches de 4 h. Nous supposons que chaque message est gardé 24 h entières, puis disparaît. **Laissez dormir le serveur.**`,
      ], visual: 'maree', after: [
        `Après 12 h d’arrêt, 20 messages arrivent en retard et aucun n’est perdu. Après 24 h, 43 attendent. À 28 h, les 14 messages du jeudi soir sont partis pour toujours. À 48 h, 43 sont perdus et 47 en retard. Le client, lui, a vu son message envoyé.`,
      ], ordered: [
        `**Une veille qui écrit à une personne en quelques minutes,** par un autre chemin que ce bot. Un client qui appelle lundi n’est pas une surveillance. Voyez [savoir que votre application est en panne](${L.panne}).`,
        `**Au réveil, une phrase honnête.** « Votre message d’hier vient d’arriver. Est-ce toujours utile ? » On ne lance pas vingt vieilles commandes d’un coup.`,
        `**Comprendre deux mots.** Soit Telegram pousse chaque message vers votre adresse, c’est le « webhook » ; soit votre programme va les chercher en boucle, c’est le « long polling ». La première façon demande une adresse web sécurisée, la seconde est commode pour essayer. L’une ou l’autre, pas les deux à la fois.`,
        `**Un endroit pour dormir tranquille.** Où placer la machine et les copies : [héberger en Algérie ou en Europe](${L.heberger}).`,
      ] },
      { heading: 'Le jeton est la clé de la maison', body: [
        `Un bot n’a pas de mot de passe. Il a un jeton. Telegram le dit sans détour : [toute personne qui l’a contrôle votre bot](${L.bots}). Elle peut parler à vos clients, en votre nom.`,
      ], list: [
        `**Il vit sur le serveur,** dans un endroit prévu pour les secrets. Pas dans le code partagé, pas dans un tableau, pas dans un message.`,
        `**S’il fuit, on le change le jour même.** @BotFather a [une commande pour en créer un nouveau](${L.features}). Écrivez avant qui la lance.`,
        `**Le compte qui possède le bot est à la société,** pas au stagiaire qui l’a créé un dimanche.`,
        `**Vérifier qui frappe à la porte.** Avec un webhook, Telegram peut joindre [un en-tête secret à chaque appel](${L.api}). Votre serveur refuse le reste.`,
        `**Une Mini App peut mentir.** Les données qui disent « je suis tel client » doivent être [vérifiées sur le serveur avant de servir](${L.webapps}).`,
        `**Les droits se vérifient à chaque commande,** côté serveur. Cacher un bouton ne protège rien.`,
      ], after: [
        `Et ce qui ne s’écrit jamais dans une conversation : un numéro de carte, un mot de passe, un code reçu par SMS, un résultat médical. **Si une personne l’envoie quand même, le bot le dit, ne le recopie nulle part, et propose un autre chemin.**`,
      ] },
      { heading: 'Payer : hors de la conversation', body: [
        `Une idée simple d’abord : **le bot ne demande jamais un numéro de carte dans un message.**`,
      ], list: [
        `**Ce que dit Telegram.** Il sépare [les biens et services physiques](${L.payments}) des [biens et services numériques](${L.stars}), avec un chemin pour chacun. Lisez les deux pages avant de promettre quoi que ce soit, puis demandez quels moyens marchent pour vous.`,
        `**Une carte locale.** Le bot envoie un bouton qui ouvre la page de paiement de votre banque ou de votre prestataire, hors de la conversation.`,
        `**Le retour.** C’est votre serveur qui apprend du prestataire que c’est payé. Pas une capture d’écran, pas la parole du client.`,
        `**Payer à la livraison.** Le bot confirme la commande et le montant. Il n’a rien à encaisser.`,
        `**Le doute.** « Nous vérifions, ne payez pas une seconde fois. » Et une personne regarde.`,
      ], after: [
        `Les états d’un paiement, la confirmation et le remboursement sont dans [intégrer le paiement en ligne](${L.paiement}). Pour les règles, voyez votre banque et l’autorité compétente.`,
      ] },
      { heading: 'L’IA dans le bot : elle lit, elle propose, elle ne signe pas', body: [
        `« Kima lmerra li fatet, bessah bla zreg. » Comme la dernière fois, mais sans bleu. Un bot Telegram avec IA peut comprendre cette phrase, retrouver la dernière commande, enlever le bleu, et montrer le résultat. C’est une vraie aide.`,
      ], list: [
        `**Elle propose le bon bouton.** « Vous voulez refaire la commande du 3, sans le bleu ? Oui. Modifier. »`,
        `**Elle lit vos documents,** ceux que vous lui avez donnés, et cite d’où vient la réponse. Le détail est dans [le chatbot d’entreprise](${L.chatbot}).`,
        `**Elle sait dire « je ne sais pas »,** puis appelle une personne.`,
        `**Elle n’invente ni prix, ni date, ni stock.** Ils viennent de votre base, ou ne sont pas dits.`,
        `**Elle ne valide pas seule une commande.** Une personne appuie : le client, ou quelqu’un de chez vous.`,
        `**Les boutons restent.** Le jour où l’IA se trompe ou ne répond pas, on commande quand même.`,
        `**Un modèle privé est possible,** sur vos serveurs ou en Europe, si vos échanges ne doivent pas partir ailleurs.`,
      ], after: [
        `Ce que peut décider un agent, et avec quels plafonds, est dans [l’agent IA de back-office](${L.backoffice}) et dans [créer un agent IA](${L.agent}). Ce que Symloop construit avec l’IA est sur [cette page](${L.ai}).`,
        `**Écrivez cinquante vraies phrases de clients, avec la bonne réponse en face.** C’est l’examen. On le repasse à chaque changement.`,
      ] },
      { heading: 'Quand Samia prend la suite', body: [
        `Le bot a posé trois questions, et le client répond : « Appelez-moi, c’est compliqué. » C’est le moment le plus important de tout le projet.`,
      ], list: [
        `**Quand passer la main.** Le client le demande. Deux réponses de suite ne sont pas comprises. Un mot fâché. Une réclamation. Une somme inhabituelle pour vous.`,
        `**Ce que la personne voit.** Toute la conversation, la commande en cours, et une ligne de résumé. Le client ne répète rien.`,
        `**Ce que le client voit.** « Samia prend la suite. » Un prénom, pas « un agent ».`,
        `**Le bot se tait** tant que Samia est là. Deux voix en même temps, c’est pire qu’aucune.`,
        `**La nuit.** « Il est 23 h. Samia lit les messages à 8 h. Votre demande est notée, n° 88. » Pas de promesse floue.`,
        `**Une file avec des noms.** Une demande sans personne en face remonte à un responsable.`,
      ], after: [
        `**Si personne ne peut répondre, ne mettez pas le bouton.** Écrivez plutôt un numéro et des heures.`,
      ] },
      { heading: 'Une échelle : bot, Mini App, votre application', body: [
        `Telegram appartient à une autre société. Elle peut changer ses règles, ou être indisponible. C’est le prix d’un outil que vos clients ont déjà en main.`,
      ], preOrdered: [
        `**Le bot.** Trois gestes, peu de réponses, aucun téléchargement. Il vous apprend ce que les gens demandent vraiment.`,
        `**La Mini App.** Un catalogue, un panier, un calendrier. C’est une page web : elle peut aussi vivre sur votre site.`,
        `**Votre application.** Quand les gens viennent chaque jour, travaillent sans réseau, ou ont besoin de fonctions du téléphone. Voyez [les applications iOS et Android](${L.mobile}).`,
      ], after: [
        `Les trois parlent à la même base, avec les mêmes règles. **Rien n’est jeté quand on monte d’une marche.** Et si une marche casse, il y en a une autre.`,
        `Gardez donc un second chemin vers les gens : un numéro ou une adresse, demandés avec une bonne raison. **Un seul mât ne suffit pas à un port.**`,
      ] },
      { heading: 'Sept nombres, une fois par semaine', body: [
        `Le nombre d’abonnés flatte. Il ne vous dit pas si le bot sert. Regardez plutôt ces sept lignes, le dimanche matin.`,
      ], list: [
        `**Commencées.** Une personne a touché « Commander ».`,
        `**Terminées.** La commande est entrée dans votre logiciel.`,
        `**Abandonnées, et à quelle question.** Le nombre le plus utile. Si tout le monde s’arrête à « votre commune ? », la question est mauvaise.`,
        `**Passées à une personne,** avec la raison.`,
        `**Non comprises.** Lisez les phrases, une par une. Ce sont vos prochains boutons.`,
        `**Arrêtées.** Qui a dit stop, et après quel message.`,
        `**D’où viennent les gens.** Facture, vitrine, canal : le paramètre du lien le dit.`,
      ], after: [
        `**Si un nombre ne change aucune décision, ne le comptez pas.** Et n’affichez pas le nom des clients dans un tableau que tout le bureau regarde.`,
      ] },
      { heading: 'Une soirée d’essai, dix vrais clients', body: [
        `Votre équipe sait déjà quoi taper. Invitez dix clients, avec leur propre téléphone, et laissez-les faire.`,
      ], preOrdered: [
        `**Une phrase, puis le silence.** « Commandez comme d’habitude. » Personne n’aide.`,
        `**Un réseau lent.** Dans le dépôt, au fond, là où cela passe mal.`,
        `**Deux appuis rapides sur « Confirmer ».** Combien de commandes dans le registre ?`,
        `**Une note vocale** à la place d’une réponse. Que dit le bot ?`,
        `**Un mot en darija,** dans les deux alphabets.`,
        `**Une photo floue,** puis une photo de la bonne étiquette.`,
        `**Un client fâché.** Au bout de combien de messages arrive une personne ?`,
        `**Le serveur arrêté pendant une heure.** Qui a été prévenu ? Que reçoit-on au réveil ?`,
        `**« Arrêter ».** Plus aucun message, vraiment aucun.`,
        `**Un départ.** On retire une personne de la liste, et elle essaie d’ouvrir le bot de l’équipe.`,
      ], after: [
        `**Une personne qui se trompe n’a rien fait de mal. C’est la question.** Changez le mot, puis recommencez avec deux autres personnes.`,
      ] },
      { heading: 'Quand il ne faut pas de bot', body: [
        `Nous préférons le dire maintenant. Dans ces cas, gardez votre énergie.`,
      ], list: [
        `**Vos clients ne sont pas sur Telegram.** Les y amener est un projet plus dur que le bot.`,
        `**Dix demandes par semaine.** Une personne aimable et un téléphone font mieux.`,
        `**Chaque demande est un cas à part.** Rien à mettre sur un bouton.`,
        `**Personne ne prendra la suite.** Un bot sans personne derrière est un mur poli.`,
        `**Le stock et les prix sont faux.** Le bot répandra l’erreur plus vite.`,
        `**Une annonce suffit.** Un canal se crée tout seul, ce soir, sans code.`,
        `**Des données très sensibles.** Une messagerie n’est pas leur place.`,
      ], after: [
        `**Un message épinglé bien écrit, avec un formulaire simple, est un projet sérieux.** Faites-le, comptez pendant deux semaines, puis reparlez du bot.`,
      ] },
      { heading: 'Les mots du devis, en clair', body: [
        `Pour la personne qui s’occupe de l’informatique, et pour vous, le jour de la réunion. Développer un bot Telegram tient en treize entrées.`,
      ], list: [
        `**BotFather.** Le bot officiel pour créer le vôtre. Conseil : avec le compte de la société.`,
        `**Jeton (token).** La clé du bot. Conseil : demandez où elle est rangée.`,
        `**Update.** Tout ce qui arrive : un message, un appui, une photo. Conseil : chacun a un numéro, gardez-le.`,
        `**Webhook et long polling.** Les deux façons de recevoir. Conseil : laquelle, et qui la surveille ?`,
        `**Clavier intégré (inline keyboard).** Les boutons sous un message. Conseil : peu, et courts.`,
        `**Callback data.** Ce que porte un bouton. Conseil : un numéro, jamais un prix.`,
        `**Lien profond (deep link).** Le lien t.me avec son paramètre. Conseil : un par affiche.`,
        `**Mini App et initData.** La page dans Telegram, et la carte d’identité qu’elle présente. Conseil : vérifiée sur le serveur.`,
        `**Mode confidentialité (privacy mode).** Ce que le bot voit dans un groupe. Conseil : le garder si l’on peut.`,
        `**Limite d’envoi (rate limit).** La vitesse à ne pas dépasser. Conseil : une file, avec les gens concernés devant.`,
        `**Clé d’idempotence.** Le numéro qui évite le double. Conseil : demandez la démonstration, en appuyant deux fois.`,
        `**File d’attente (queue).** Les tâches faites l’une après l’autre, derrière la réponse. Conseil : que devient une tâche qui échoue ?`,
        `**Python.** Un langage possible pour un bot Telegram, parmi d’autres. Conseil : choisissez celui que votre équipe saura relire.`,
      ] },
      { heading: 'Huit étapes, et la première se joue à deux', body: [
        `Aucune date ici. Une preuve à chaque pas, que vous voyez de vos yeux.`,
      ], preOrdered: [
        `**La conversation sur papier,** jouée par deux personnes avec vingt vrais messages. L’une fait le client, l’autre n’a le droit de dire que les phrases du bot. Preuve : quinze messages sur vingt arrivent au bout sans tricher.`,
        `**Un seul geste, en vrai.** Preuve : trois clients commandent un article, et vous le lisez dans une page.`,
        `**Le registre.** Preuve : on arrête le bot au milieu d’une commande, on le relance, elle est là.`,
        `**Le double appui.** Preuve : cinq appuis, une commande.`,
        `**La main passée.** Preuve : Samia reçoit la conversation entière, et le bot se tait.`,
        `**Le lien avec votre logiciel.** Preuve : un article épuisé au dépôt disparaît des boutons.`,
        `**La panne entendue.** Preuve : on coupe le serveur sans prévenir, et le message arrive chez la bonne personne.`,
        `**L’ouverture,** à vingt clients d’abord. Preuve : les sept nombres de la première semaine.`,
      ], after: [
        `La première étape demande une table et deux chaises. **Si deux personnes n’arrivent pas à jouer la conversation, un programme n’y arrivera pas non plus.**`,
      ] },
      { heading: 'Une page à envoyer, la même à tout le monde', body: [
        `Une feuille, les mêmes mots pour chaque société. Vous pourrez comparer les réponses.`,
      ], preOrdered: [
        `**Qui écrira au bot,** et combien sur vingt ont dit oui.`,
        `**Le geste principal,** en une phrase dite par un client.`,
        `**Vingt vrais messages,** sans les noms.`,
        `**Les trois ou quatre boutons du premier écran.**`,
        `**Ce que le bot ne fera pas,** et vers qui il envoie.`,
        `**Les langues,** et qui relit les phrases.`,
        `**Les fichiers reçus,** et leur dossier.`,
        `**Le logiciel à relier,** avec le nom de la personne qui le connaît.`,
        `**Qui prend la suite,** à quelles heures, et la phrase de la nuit.`,
        `**Pour un bot d’équipe :** où est la liste du personnel, et qui la corrige le jour d’un départ.`,
        `**Les alertes :** à qui, pour quoi, et comment on arrête.`,
        `**La panne :** qui la reçoit, qui la reçoit ensuite.`,
        `**À quel nom** sont le bot, le code, la base et les comptes.`,
      ], after: [
        `Pour écrire la suite : [le cahier des charges d’une application](${L.cahier}). Pour décider entre un service existant et un outil à vous : [logiciel existant ou sur mesure](${L.choisir}).`,
      ] },
      { heading: 'Les meilleures entreprises pour créer un bot Telegram en Algérie', body: [
        `Cette page ne classe personne. Disons-le clairement : **nous n’avons pas vérifié lesquelles de ces sociétés ont déjà construit un bot Telegram.** Demandez-le-leur. Voici des listes avec leurs sources, selon ce que vous cherchez pour un bot Telegram en Algérie.`,
      ], list: [
        `**Un bot relié à votre stock et à vos commandes :** le [développement de logiciel sur mesure](${L.sm}).`,
        `**Un bot qui comprend des phrases libres :** les [entreprises d’intelligence artificielle](${L.topia}).`,
        `**Une Mini App, puis une application :** les [entreprises de développement d’application](${L.apps}).`,
        `**La darija, à l’écrit et à la voix :** les [outils d’IA pour la darija algérienne](${L.darija}).`,
        `**Un petit bot, une seule personne :** les [plateformes de freelance](${L.free}).`,
        `**Un second chemin, par SMS :** les [API SMS](${L.sms}).`,
      ], after: [
        `Posez ensuite ces sept questions à toutes, la nôtre comprise. **Une société sérieuse répondra avec une démonstration, pas avec un adjectif.**`,
      ], ordered: [
        `**« Appuyez cinq fois sur Confirmer devant nous. Combien de commandes ? »**`,
        `**« Le serveur s’arrête vendredi soir. Qui le sait, et quand ? »**`,
        `**« Où est le jeton, et qui peut le changer aujourd’hui ? »**`,
        `**« Un employé part. Montrez-nous la minute où son accès tombe. »**`,
        `**« Que dit le bot à une phrase qu’il ne comprend pas ? »**`,
        `**« Exportez-nous les clients et les commandes, maintenant. »**`,
        `**« Nous changeons de société, ou de messagerie. Que gardons-nous ? »**`,
      ] },
      { heading: 'Symloop : le bot, et surtout ce qui est derrière', body: [
        `Symloop est une société de logiciel à Alger et à Sétif, avec plus de 100 projets livrés. Elle construit des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA, dont des IA privées, sur les serveurs du client ou en Europe. **Pour un bot, le visible tient en trois boutons ; le travail est dans la base, les liens et les pannes.** Si un canal et un formulaire vous suffisent, gardez-les.`,
        `Quatre choses décrivent sa façon de travailler.`,
      ], list: [
        `**Un périmètre écrit avant de commencer :** quels gestes, quelles langues, quel logiciel relié, qui prend la suite, qui reçoit le message de panne. Si un point vous tient à cœur, l’export du registre par exemple, faites-le écrire là.`,
        `**Une démonstration toutes les deux semaines.** Venez avec la personne qui répond aux clients aujourd’hui.`,
        `**Le code et les comptes au nom du client.** Pour une autre règle, demandez qu’elle soit écrite dans le périmètre.`,
        `**Une note de 5,0 sur Clutch,** à lire à la source.`,
      ], after: [
        `Regardez [le développement de logiciels](${L.soft}), puis [écrivez-nous](${L.contact}) avec trois choses : vingt vrais messages sans les noms, le geste principal en une phrase, et le nom de la personne qui prendra la suite.`,
      ] },
      { heading: 'Douze questions sur le bot Telegram', faq: [
        { q: 'Comment créer un bot Telegram ?', a: `Ouvrez @BotFather, envoyez /newbot, choisissez un nom, et gardez le jeton en lieu sûr. Le tutoriel officiel montre ensuite un premier bot qui répond. Pour une entreprise, le reste compte davantage : une base à vous, un numéro par commande, un lien avec votre logiciel, et une personne qui prend la suite.` },
        { q: 'Faut-il savoir coder ?', a: `Pour créer un bot avec l’outil officiel, Telegram dit qu’il faut quelques notions de programmation. Python est un langage possible, parmi d’autres. Pour un canal, aucun code. Pour un bot dont dépendent vos commandes, demandez-vous plutôt qui le surveillera et le corrigera dans un an.` },
        { q: 'Un bot Telegram peut-il écrire le premier ?', a: `Pas à un inconnu. La présentation officielle le dit : la personne doit d’abord lui envoyer un message, ou l’ajouter à un groupe. Depuis novembre 2026, le propriétaire du bot peut aussi inviter jusqu’à 10 personnes à la fois. Pour des clients, prévoyez un lien, un QR code au comptoir, une ligne sur la facture. Ensuite, le bot peut la prévenir, si elle l’a accepté, et elle doit pouvoir arrêter d’un appui.` },
        { q: 'À combien de personnes peut-il écrire ?', a: `Telegram indique environ 30 messages par seconde pour un envoi en nombre, sauf option payante. Pour 6 000 abonnés, notre calcul donne 3 min 20 s. La bonne question est une autre : à qui ce message sert-il ? Envoyez-le à ces personnes d’abord, ou à elles seules.` },
        { q: 'Bot ou Mini App ?', a: `Un bot suffit pour peu de questions : dans notre exemple, une commande d’un article prend 12 échanges avec des boutons. Pour un panier de 14 articles, il en faudrait 90, et une Mini App est plus agréable. Elles vont ensemble : le bot accueille, la Mini App remplit, et la même base garde tout.` },
        { q: 'Bot Telegram ou WhatsApp ?', a: `Allez là où sont vos clients. Demandez à vingt d’entre eux quelle application ils ouvrent chaque semaine. Les règles ne sont pas les mêmes, et nous avons une page pour l’agent WhatsApp. Si vous construisez bien, la base et la logique servent aux deux, et seule la porte change.` },
        { q: 'Un bot Telegram peut-il prendre des commandes ?', a: `Oui, si votre catalogue et votre stock sont justes. Des boutons pour un ou deux articles, un formulaire pour un panier, le texte libre pour le reste. Chaque panier a un numéro : dans notre exemple, 12 clients donnent 12 commandes au lieu de 17 quand le bot réagit après 3 s.` },
        { q: 'Peut-il encaisser un paiement ?', a: `Telegram a une page pour les biens et services physiques, une autre pour les biens et services numériques : lisez-les. Pour une carte locale, le bot ouvre la page de paiement de votre banque ou de votre prestataire, hors de la conversation. Il ne demande jamais un numéro de carte dans un message.` },
        { q: 'Un bot Telegram avec IA comprend-il la darija ?', a: `Il peut en comprendre une partie, dans les deux alphabets. Combien ? Il faut le mesurer avec vos propres phrases. Faites-lui proposer un bouton, pas valider seul. Prix, dates et stock viennent de votre base. Quand il ne sait pas, il le dit et appelle une personne.` },
        { q: 'Peut-on mettre un bot dans un groupe ?', a: `Oui. Par défaut, il est en mode confidentialité et ne reçoit que ce qui le concerne. Il est limité à 20 messages par minute dans un groupe. Qu’il parle peu, et qu’il continue en privé. S’il doit tout lire, dites-le aux membres.` },
        { q: 'Est-ce sûr, et que faire si le jeton fuit ?', a: `Le jeton donne le contrôle du bot. S’il fuit, créez-en un nouveau avec @BotFather le jour même, puis regardez ce qui a été envoyé. Pour le reste : vérifiez les droits à chaque commande, vérifiez les données d’une Mini App sur le serveur, et n’acceptez ni carte, ni mot de passe, ni résultat médical dans une conversation.` },
        { q: 'De quoi dépend le budget ?', a: `Du nombre de gestes, des langues, du logiciel à relier, d’une Mini App ou non, de l’IA, des droits de l’équipe, de la surveillance et de la reprise par une personne. Un nombre donné sans périmètre écrit ne veut rien dire. Demandez ce périmètre, avec la conversation jouée sur papier comme première étape.` },
      ] },
    ],
    pullQuotes: [
      { after: 5, text: 'Un fichier de numéros ne suffit pas pour démarrer. Donnez une raison de venir.' },
      { after: 8, text: 'Douze clients, douze paniers, douze numéros : la cloche peut sonner deux fois.' },
      { after: 16, text: 'Le client a vu son message envoyé. Vous ne l’avez jamais reçu.' },
    ],
    cta: { eyebrow: 'Vingt messages, un geste, une personne', title: 'Que vous écrit-on toute la journée ?', body: 'Copiez vingt vrais messages sans les noms, entourez celui qui revient, et dites-nous qui prendra la suite. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: L.whatsapp, kind: 'WhatsApp', name: 'Agent IA WhatsApp pour entreprise' },
      { href: L.chatbot, kind: 'Documents', name: 'Chatbot d’entreprise qui cite ses sources' },
      { href: L.notif, kind: 'Alertes', name: 'Notifications : quel canal pour quel message' },
      { href: L.portail, kind: 'Grossiste', name: 'Portail de commande B2B' },
      { href: L.chat, kind: 'Messagerie', name: 'Créer une application de chat' },
      { href: L.roles, kind: 'Accès', name: 'Rôles, droits et journal d’audit' },
    ] },
  },
  en: {
    kind: 'Shops, wholesalers, academies, teams, media · Algeria · 2027',
    title: 'Create a Telegram bot in Algeria (2027): orders, alerts, team and Mini App for business',
    dek: 'A signal mast answers every ship, but it never hails a stranger. Here is how to build a bot that your customers understand, that does not record the same order twice, and that hands over to a person.',
    publishedAt: 'December 2026', readTime: '30 min read', author: 'Symloop', about: ['Create a Telegram bot', 'Telegram bot', 'Telegram bot for business', 'Telegram bot development', 'Telegram bot for a shop', 'Telegram Mini App', 'AI Telegram bot', 'Telegram bot in Python', 'Telegram alerts', 'Telegram bot in Algeria'],
    intro: [
      `**To create a Telegram bot is to raise a signal mast at the harbour entrance.** Few flags, one meaning for each, an answer to every ship, and everything written in a log book.`,
      `Your customers already write to you on Telegram. Or your field team reports in a group where everybody talks. Or your software has to warn the right person about a breakdown or an empty shelf. Or you run an academy, a media outlet, a channel. Or you hesitate between a bot, a Mini App and a real application. This page is for you.`,
      `**You only want a bot tonight, to try?** You can do it without us, and the second part gives the official way. Do that first.`,
      `**One clarification, once.** Personal data, commercial messages and payment have their rules. Ask the competent authority or a professional: this page sums up none of them. The wholesaler, the group, the orders, the customers, the staff, the seconds and the hours below are constructed examples. The official pages quoted were read in December 2026.`,
    ],
    sections: [
      { heading: 'Thursday’s order, found on Saturday under a photo', body: [
        `The scene is invented. A wholesaler has a Telegram group with 180 shops. On Thursday evening somebody writes: "same as last time, but no blue ones". Eleven messages later, someone else asks for the price again. On Saturday the order is found, under a photo.`,
        `A bot is announced. Its first version answers "I did not understand" to nine messages out of ten. The group laughs, then goes back to writing to the person at the depot.`,
      ], after: [
        `Look at how a harbour does it. On the mast, a few flags. Each has one meaning, known on both sides. An unknown signal does not get silence, it gets: "repeat, or choose". And every passage is written in the log book.`,
        `Hence the four ideas of this page. A bot is not a person: it offers few choices and says what it can do. Every message received is noted in your database **before** the answer. A button pressed twice gives one single order. **And when the flags are not enough, somebody with a name takes over.**`,
      ] },
      { heading: 'A bot tonight with @BotFather, and what this page is not', body: [
        `Telegram has its own tool to create a bot. It is called @BotFather, and you talk to it as you would to any contact.`,
      ], preOrdered: [
        `**Open @BotFather and send /newbot.** It asks for a name, then a username, and gives you a token. [The official page describes each command](${L.features}).`,
        `**Follow Telegram’s tutorial.** It goes [from @BotFather to a first bot that answers](${L.tutorial}). It is written in Java, and points to equivalent examples, one of them in Python.`,
        `**Keep the token to yourself.** Do not paste it in a message, in a public file or in a screenshot.`,
        `**Show your bot to three people.** Watch what they write. That is already a real test.`,
      ], after: [
        `Does it need code? For this first step, Telegram itself answers that you need [at least some programming skills](${L.bots}). Coding a Telegram bot that says hello is a good exercise. The rest of this page begins on the day real orders depend on it.`,
        `**Looking for a bot that tops up credit, downloads videos or finds the name behind a number? It is not here.** And never give a bot of that kind your number, a code received by SMS or a password.`,
      ] },
      { heading: 'Bot, group, channel, Mini App: four different things', body: [
        `People say "a Telegram" for everything. Yet choosing the wrong form spoils a good project.`,
      ], list: [
        `**The channel speaks to all.** One text, one photo, the same for everybody. Perfect for an announcement. It does not take an order.`,
        `**The group mixes everybody.** Each person reads the others. Lively with ten, unreadable with 180.`,
        `**The bot speaks with each person alone.** It asks a question, waits, answers, and remembers where you both are.`,
        `**The Mini App is a web page opened inside Telegram.** A catalogue, a calendar, a basket, without leaving the conversation.`,
      ], after: [
        `They go well together. The channel announces the new stock, a button leads to the bot, and the bot opens a Mini App when there is a basket. **The channel attracts, the bot listens, the Mini App fills in.**`,
        `You want a messaging tool of your own, for your teams or inside your product? That is another project: [building a chat application](${L.chat}).`,
      ] },
      { heading: 'Six organisations, and never the same bot twice', body: [
        `"We need a bot." For which gesture? Find your line: the gesture that matters, what is feared, what kills the project.`,
      ], preOrdered: [
        `**The wholesaler, the shop.** The gesture: ordering without waiting for a reply. The fear: the wrong size in the box. What kills the project: a catalogue that is wrong. A Telegram bot for a shop therefore starts with [an up-to-date catalogue](${L.catalogue}).`,
        `**The academy, the training centre.** The gesture: enrolling, getting one’s room and a reminder. The fear: turning up on the wrong day. What kills the project: a timetable nobody corrects.`,
        `**The clinic, the salon, the service.** The gesture: making or moving an appointment. The fear: people knowing why. What kills the project: asking for a medical reason in the chat. Ask for a day and a service, nothing more.`,
        `**The field team.** The gesture: sending a photo and a position, with the name of the site. The fear: talking into the void. What kills the project: typing again in the evening what was sent in the morning.`,
        `**The machine, the server, the stock.** The gesture: warning the person on duty, and that person only. The fear: the message nobody read. What kills the project: forty alerts a day for nothing.`,
        `**The media outlet, the association, with a channel.** The gesture: signing up for a topic, asking for a document. The fear: being flooded. What kills the project: treating the bot as a second channel.`,
      ], after: [
        `Three lines look like you? Take one. **A mast flying every flag says nothing any more.**`,
      ] },
      { heading: 'Are your customers already on Telegram?', body: [
        `This is the first question, and it takes no code at all. Ask twenty customers, one by one: "Do you open Telegram during the week?" Count the yeses. Not the "I could install it".`,
      ], list: [
        `**Many yeses:** a Telegram bot for business has its place. They install nothing, they tap a link.`,
        `**They are on WhatsApp:** stay where they are. The rules and the way are in [the WhatsApp agent for business](${L.whatsapp}).`,
        `**They come once a year:** a web page with a form is enough. Nobody opens a messaging app for a single quote.`,
        `**They come every day and stay a while:** an application makes sense. Start with [installable web app or native app](${L.pwa}).`,
        `**It is your team, not your customers:** you can choose the tool with them. This is the simplest case.`,
      ], after: [
        `Choosing between several channels to warn somebody, notification, SMS or messaging, has its own page: [the notifications of an application](${L.notif}).`,
        `**If five customers out of twenty say yes, do not close the phone line.** The bot becomes one more door, not the only one.`,
      ] },
      { heading: 'The mast does not hail a stranger', body: [
        `Here is the rule that surprises people. The official introduction puts it this way: [a bot cannot start a conversation with a user](${L.bots}). The person must first send it a message, or add it to a group. The version of November 2026 adds one door: [the bot’s owner can invite up to 10 people at once](${L.api}), and the bot can then write to them. That is handy for a small team.`,
        `For your customers, a file of 180 numbers is therefore not enough. Give them a reason to come, and a short path.`,
      ], list: [
        `**A link that says where people come from.** The bot’s address on t.me can carry [a start parameter of up to 64 characters](${L.features}). "invoice", "window-setif", "channel": you will know which door works.`,
        `**A QR code on the counter,** with one sentence: "Follow your order here."`,
        `**A line on the invoice** and on the delivery note.`,
        `**A button on the website,** next to the phone number.`,
        `**The pinned message of the current group,** for a few weeks.`,
      ], after: [
        `And the first message? It fits in four lines. Who answers: "Depot bot, not a person." What it can do: order, follow, talk to somebody. When a person replies: the days and the hours. How to stop: one word, one button. **A ship must know which harbour it is talking to before it raises its colours.**`,
      ] },
      { heading: 'A first screen, one sentence, three buttons', body: [
        `An empty screen with "How can I help you?" is frightening. What can one say? People try, get it wrong, leave.`,
      ], list: [
        `**One sentence.** "What would you like to do?"`,
        `**Three or four buttons,** in your customers’ words. "Order", "Where is my order", "Talk to somebody".`,
        `**"Talk to somebody" always there,** in the same place.`,
        `**A way back.** "Start again", without losing what is already chosen.`,
        `**A summary before confirming.** Articles, quantities, town. One line gets corrected, not everything.`,
        `**For an unknown message, never a wall.** "I did not understand. Would you like to order, follow, or talk to Samia?"`,
      ], after: [
        `Creating a Telegram chatbot is not imitating a person. It is making three gestures very easy. **If you hesitate about a button, remove it for a week and see who asks for it.**`,
      ] },
      { heading: 'Twenty orders, four ways to take them', body: [
        `Take the same 20 example orders, 49 articles in all. Twelve have only one article, one has 14. Each needs five things: the article, the size, the quantity, the town, the phone number. An exchange, here, is one message or one press, from either side.`,
        `Our rules. **Free text:** one message, one confirmation, then a question and an answer for each thing forgotten. **Typed commands:** one line and one reply per article, two more exchanges per mistake, 13 mistakes in our list, and a person steps in after the second. **Buttons:** three questions per article, then the town, the phone, the confirmation; at the fifth article, the customer tires and writes to somebody. **Form:** three exchanges, but the page does not open on 3 phones. Each question a person has to ask adds two exchanges. **Hoist one signal after the other.**`,
      ], visual: 'drisses', after: [
        `Free text looks quick, with 82 exchanges. But only 6 orders are complete, and a person has to ask 21 questions. Seven times, the size is what is missing.`,
        `Typed commands give 10 complete orders, with 130 exchanges. Buttons give 18, with 328 exchanges. An order of one single article takes 12, which is fine. The one with 14 articles would take 90. The form takes everything in 66 exchanges, and 17 orders arrive complete.`,
        `**No way wins everywhere.** Buttons when there are few answers. A form as soon as there is a basket or a date. And free text always accepted at the end, for "deliver after 16:00, the street is closed". When the same retailer orders every week, look at [the ordering portal](${L.portail}) too.`,
      ] },
      { heading: '"Confirm", pressed three times', body: [
        `The customer presses "Confirm". Nothing moves. They press again. You, at the depot, prepare two boxes.`,
        `Here are 12 customers, each with their own patience, from 1 to 12 s, in a list we made up. Three of them press a third time when the wait lasts twice as long. **Make the bell wait.**`,
      ], visual: 'cloche', after: [
        `If the bot reacts after 3 s, 4 customers press again, and 17 orders are created instead of 12. After 10 s, there are 26. With one number per basket, there are 12, however long the wait.`,
      ], ordered: [
        `**Answer at once.** Telegram shows a waiting sign on the button [until the bot answers the press](${L.api}). The button becomes "received", then the work happens behind.`,
        `**Give each basket a number,** from the first article. The second press finds the first, and answers: "already recorded, no. 214".`,
        `**Keep the basket in your database,** not in the button. A button carries only [1 to 64 bytes](${L.api}): just enough for a short number.`,
        `**Do the same with the messages received.** If the same one arrives twice, the log book recognises it.`,
      ] },
      { heading: 'Arabic, French, darija, "3" and "ع"', body: [
        `Your customers change language in the middle of a sentence. The bot has to bear it without taking offence.`,
      ], list: [
        `**The language is chosen with a button,** at the first message. "العربية", "Français". It can be changed later.`,
        `**Darija is written in two alphabets.** "Chhal", "شحال", "ch7al": the same question. Note the real forms your customers use.`,
        `**Right to left.** An order number or a size in the middle of an Arabic sentence can move on the screen. Put it on its own line.`,
        `**Digits.** "2", "٢", "deux", "زوج". The bot has to understand all four, and show one single format back.`,
        `**Article names.** A customer says the nickname, not the reference. A list of nicknames is worth more than a long speech. See [search in Arabic, French and darija](${L.recherche}).`,
        `**Short buttons.** A French word of fourteen letters gets cut on a small phone.`,
      ], after: [
        `Fonts, dates and right-to-left reading are explained in [an application in Arabic and French](${L.bilingue}). **Have every sentence reread by someone who talks to your customers, not by the person who wrote the code.**`,
      ] },
      { heading: 'Photos, documents, voice, position: where do they go?', body: [
        `A bot can receive almost anything. The real question comes next: in which folder does it end up?`,
      ], list: [
        `**The size.** With the standard service, a bot [downloads a file of up to 20 MB, and sends one of up to 50 MB](${L.faq}). Beyond that, give a link to your own space.`,
        `**The compressed photo.** A photo can arrive lighter than it was. To read a label, ask for it to be sent as a file, and try with a real phone.`,
        `**The name.** "IMG_4471" says nothing. The bot renames: site, date, person.`,
        `**The right folder.** It asks: "For which site?", with the last three as buttons.`,
        `**The voice note.** It is kept, transcribed if you want, then checked by a person if it contains an order.`,
        `**The position.** A button asks for it, with a sentence that says why. Never silently.`,
        `**The copy.** Copy the file to your own storage. A conversation is not an archive.`,
      ], after: [
        `**A document well received and badly filed is lost twice:** by you, then by the person who believes they sent it.`,
      ] },
      { heading: 'Who comes aboard the team’s bot?', body: [
        `An internal bot shows addresses, stock, perhaps prices. The link travels fast. Here are 7 example attempts, and five possible locks.`,
        `Our rules. The secret link stops whoever has only guessed the name. The number, shared with [the button Telegram provides, in a private chat](${L.api}), is compared with the staff list. A manager, asked the first time, lets the new recruit in and refuses a stranger. Rights by role stop a request too many. And access is removed on the day of departure. **Close the gates one by one.**`,
      ], visual: 'passerelle', after: [
        `With the link alone, 6 people out of 7 come aboard, 4 of them not allowed. **A secret link is not a lock: one finger is enough to forward it.** With the link and the list, 3 who are not allowed remain, and the new recruit is left on the quay, wrongly.`,
        `The five locks together let 3 people aboard, 1 of them not allowed: the one holding a borrowed phone. No lock in this list can see it. For a serious action, ask for one more confirmation. And without the fifth lock, the driver who left in October still reads your addresses.`,
        `**The real lock is the staff list, and it has to be alive.** Who changed it, when, for whom: that is the subject of [roles and the audit log](${L.roles}).`,
      ] },
      { heading: 'A bot in a group: first of all, let it keep quiet', body: [
        `People imagine a bot that reads the whole group and files the orders. That is not the starting setting.`,
      ], list: [
        `**It does not see everything.** By default, a bot added to a group is in [privacy mode, and only gets what concerns it](${L.features}): the commands meant for it, the replies to its messages. A bot that is an administrator reads everything the members write.`,
        `**Tell the group.** If it reads everything, everybody has to know.`,
        `**A short answer, then the rest in private.** "I am answering you in our own chat." Nobody wants to read forty steps of another person’s order.`,
        `**A speed not to exceed:** [20 messages per minute in a group](${L.faq}). If you hit that limit, the limit is not the problem.`,
        `**One single use.** Summing up the day at 18:00, for example. Not commenting on every photo.`,
      ], after: [
        `**The best group bot is the one nobody complains about.** The work happens in the private chat, or in your software.`,
      ] },
      { heading: 'Telling 6,000 people, when 150 are concerned', body: [
        `The water is cut off in one district. Your bot has 6,000 example subscribers, and 150 live there. You write to everybody. When do they know?`,
        `Telegram gives [about 30 messages per second for a bulk send](${L.faq}), unless a paid option is on, and advises against more than one message per second in the same chat. **Enlarge the harbour.**`,
      ], visual: 'phare', after: [
        `For 6,000 subscribers, it takes 3 min 20 s. If the 150 are mixed with the others, at random, about 45 know after one minute, and the last one at around 3 min 19 s. With 20,000 subscribers, that person waits about 11 min 3 s. Send to them first: 5 s, always.`,
      ], ordered: [
        `**First, those it concerns.** So you must know who lives where, and have asked.`,
        `**And perhaps only them.** A good message goes to few people.`,
        `**The same text for all? That is the channel’s job.**`,
        `**A "Stop these messages" button in every alert.** One press, and it is over, with no question asked. And the choice is written in your database.`,
        `**The alert from the server or the stock** goes to the person on duty, with an "I am on it" button. Without a press after a few minutes, it goes to the next person.`,
      ] },
      { heading: 'The log book is yours, it is not in the messaging app', body: [
        `In a harbour, nobody calls a ship to find out what it said yesterday. They open the log book.`,
      ], list: [
        `**Write first, answer next.** The message enters your database, then the bot speaks. If everything stops in between, nothing is lost.`,
        `**One person, one record.** Their chat number, their language, their shop. Not three records for three phones.`,
        `**Orders with their status.** Received, prepared, gone, delivered. The bot reads that status, it does not invent it.`,
        `**Consents.** What the person agreed to receive, when, and when they said stop.`,
        `**A view for the team.** A page with the chats that are waiting, not a phone passed from hand to hand.`,
        `**An export.** A file you can open without us and without Telegram.`,
      ], after: [
        `**Ask any company this question: "If Telegram stops tonight, what do I have left tomorrow morning?"** The right answer is: everything, except one channel.`,
      ] },
      { heading: 'Connecting the bot to what already exists', body: [
        `"Do you still have it in 42?" A bot that does not know the stock can only say: "we will call you back."`,
      ], list: [
        `**Stock.** Yes, no, or "few left". An exact quantity that is three hours old annoys more than it helps.`,
        `**The order.** It enters your software, in the same place as those from the counter.`,
        `**The invoice.** The bot sends the document produced by your software. It does not make another one.`,
        `**The calendar.** It shows the free slots, and holds one while the person confirms.`,
        `**The narrowest key.** The bot reads the stock and creates an order. It does not need the rest.`,
      ], after: [
        `Your software has no interface? The possible ways are in [connecting existing software](${L.api2}). **And if the stock is not right anywhere, the bot is not your first project.**`,
      ] },
      { heading: 'The server falls asleep on Thursday evening', body: [
        `A bot is a program running on a machine. If that machine stops, Telegram keeps the waiting messages, but [no longer than 24 hours](${L.api}). And nothing tells you.`,
        `Here are 48 example hours, from Thursday 18:00 to Saturday 18:00, with 90 messages sorted into 4 h slots. We assume that each message is kept for a full 24 h, then disappears. **Let the server sleep.**`,
      ], visual: 'maree', after: [
        `After a 12 h stop, 20 messages arrive late and none is lost. After 24 h, 43 are waiting. At 28 h, the 14 messages of Thursday evening are gone for good. At 48 h, 43 are lost and 47 are late. The customer saw the message leave.`,
      ], ordered: [
        `**A watch that writes to a person within minutes,** by another path than this bot. A customer who calls on Monday is not monitoring. See [knowing that your application is down](${L.panne}).`,
        `**On waking up, an honest sentence.** "Your message from yesterday has just arrived. Is it still useful?" Do not launch twenty old orders at once.`,
        `**Two words to understand.** Either Telegram pushes each message to your address, that is the "webhook"; or your program goes and fetches them in a loop, that is "long polling". The first needs a secure web address, the second is handy for trying things out. One or the other, not both at once.`,
        `**A place to sleep soundly.** Where to put the machine and the copies: [hosting in Algeria or in Europe](${L.heberger}).`,
      ] },
      { heading: 'The token is the key of the house', body: [
        `A bot has no password. It has a token. Telegram says it plainly: [everyone who has it controls your bot](${L.bots}). They can talk to your customers, in your name.`,
      ], list: [
        `**It lives on the server,** in a place made for secrets. Not in shared code, not in a spreadsheet, not in a message.`,
        `**If it leaks, it is changed the same day.** @BotFather has [a command to generate a new one](${L.features}). Write down beforehand who runs it.`,
        `**The account that owns the bot belongs to the company,** not to the trainee who created it one Sunday.`,
        `**Checking who knocks at the door.** With a webhook, Telegram can add [a secret header to each call](${L.api}). Your server refuses the rest.`,
        `**A Mini App can lie.** The data that says "I am such and such a customer" must be [validated on the server before it is used](${L.webapps}).`,
        `**Rights are checked at every command,** on the server side. Hiding a button protects nothing.`,
      ], after: [
        `And what is never written in a chat: a card number, a password, a code received by SMS, a medical result. **If somebody sends one anyway, the bot says so, copies it nowhere, and offers another way.**`,
      ] },
      { heading: 'Paying: outside the conversation', body: [
        `One simple idea first: **the bot never asks for a card number in a message.**`,
      ], list: [
        `**What Telegram says.** It separates [physical goods and services](${L.payments}) from [digital goods and services](${L.stars}), with a way for each. Read both pages before promising anything, then ask which means of payment work for you.`,
        `**A local card.** The bot sends a button that opens the payment page of your bank or your provider, outside the conversation.`,
        `**The return.** Your server learns from the provider that it is paid. Not from a screenshot, not from the customer’s word.`,
        `**Paying on delivery.** The bot confirms the order and the amount. It has nothing to collect.`,
        `**In doubt.** "We are checking, please do not pay a second time." And a person looks into it.`,
      ], after: [
        `The states of a payment, the confirmation and the refund are in [integrating online payment](${L.paiement}). For the rules, see your bank and the competent authority.`,
      ] },
      { heading: 'AI in the bot: it reads, it suggests, it does not sign', body: [
        `"Kima lmerra li fatet, bessah bla zreg." Same as last time, but no blue. A Telegram bot with AI can understand this sentence, find the last order, take out the blue, and show the result. That is real help.`,
      ], list: [
        `**It suggests the right button.** "Repeat the order of the 3rd, without the blue? Yes. Change."`,
        `**It reads your documents,** those you gave it, and says where the answer comes from. The detail is in [the company chatbot](${L.chatbot}).`,
        `**It can say "I do not know",** then call a person.`,
        `**It invents no price, no date and no stock.** They come from your database, or they are not said.`,
        `**It does not confirm an order alone.** A person presses: the customer, or somebody on your side.`,
        `**The buttons stay.** On the day the AI is wrong or does not answer, people can still order.`,
        `**A private model is possible,** on your servers or in Europe, if your exchanges must not go elsewhere.`,
      ], after: [
        `What an agent may decide, and under which ceilings, is in [the back-office AI agent](${L.backoffice}) and in [creating an AI agent](${L.agent}). What Symloop builds with AI is on [this page](${L.ai}).`,
        `**Write down fifty real customer sentences, with the right answer opposite.** That is the exam. It is sat again at every change.`,
      ] },
      { heading: 'When Samia takes over', body: [
        `The bot has asked three questions, and the customer answers: "Call me, it is complicated." This is the most important moment of the whole project.`,
      ], list: [
        `**When to hand over.** The customer asks for it. Two answers in a row are not understood. An angry word. A complaint. A sum that is unusual for you.`,
        `**What the person sees.** The whole conversation, the current order, and one line of summary. The customer repeats nothing.`,
        `**What the customer sees.** "Samia is taking over." A first name, not "an agent".`,
        `**The bot keeps quiet** as long as Samia is there. Two voices at once are worse than none.`,
        `**At night.** "It is 23:00. Samia reads the messages at 8:00. Your request is noted, no. 88." No vague promise.`,
        `**A queue with names.** A request with nobody opposite goes up to a manager.`,
      ], after: [
        `**If nobody can answer, do not put the button there.** Write a phone number and opening hours instead.`,
      ] },
      { heading: 'A ladder: bot, Mini App, your own application', body: [
        `Telegram belongs to another company. It can change its rules, or be unavailable. That is the price of a tool your customers already hold in their hand.`,
      ], preOrdered: [
        `**The bot.** Three gestures, few answers, nothing to download. It teaches you what people really ask for.`,
        `**The Mini App.** A catalogue, a basket, a calendar. It is a web page: it can also live on your website.`,
        `**Your own application.** When people come every day, work without a network, or need functions of the phone. See [iOS and Android applications](${L.mobile}).`,
      ], after: [
        `All three talk to the same database, with the same rules. **Nothing is thrown away when you climb a step.** And if one step breaks, there is another.`,
        `So keep a second way to reach people: a number or an address, asked for with a good reason. **One single mast is not enough for a harbour.**`,
      ] },
      { heading: 'Seven numbers, once a week', body: [
        `The number of subscribers is flattering. It does not say whether the bot is useful. Look at these seven lines instead, on Sunday morning.`,
      ], list: [
        `**Started.** A person tapped "Order".`,
        `**Finished.** The order has entered your software.`,
        `**Abandoned, and at which question.** The most useful number. If everybody stops at "your district?", the question is a bad one.`,
        `**Handed to a person,** with the reason.`,
        `**Not understood.** Read the sentences, one by one. They are your next buttons.`,
        `**Stopped.** Who said stop, and after which message.`,
        `**Where people come from.** Invoice, window, channel: the parameter of the link says it.`,
      ], after: [
        `**If a number changes no decision, do not count it.** And do not show customers’ names on a board the whole office looks at.`,
      ] },
      { heading: 'One test evening, ten real customers', body: [
        `Your team already knows what to type. Invite ten customers, with their own phone, and let them get on with it.`,
      ], preOrdered: [
        `**One sentence, then silence.** "Order as you always do." Nobody helps.`,
        `**A slow network.** In the depot, at the back, where the signal is poor.`,
        `**Two quick presses on "Confirm".** How many orders in the log book?`,
        `**A voice note** instead of an answer. What does the bot say?`,
        `**A word in darija,** in both alphabets.`,
        `**A blurred photo,** then a photo of the right label.`,
        `**An angry customer.** After how many messages does a person arrive?`,
        `**The server stopped for an hour.** Who was warned? What arrives when it wakes up?`,
        `**"Stop".** No more messages, really none.`,
        `**A departure.** Take a person off the list, and have them try to open the team’s bot.`,
      ], after: [
        `**A person who gets it wrong has done nothing wrong. The question has.** Change the word, then start again with two other people.`,
      ] },
      { heading: 'When not to build a bot', body: [
        `Better said now. In these cases, save your energy.`,
      ], list: [
        `**Your customers are not on Telegram.** Bringing them there is a harder project than the bot.`,
        `**Ten requests a week.** A kind person and a phone do better.`,
        `**Every request is a special case.** Nothing to put on a button.`,
        `**Nobody will take over.** A bot with nobody behind it is a polite wall.`,
        `**Stock and prices are wrong.** The bot will spread the error faster.`,
        `**An announcement is enough.** You can open a channel yourself, tonight, without code.`,
        `**Very sensitive data.** A messaging app is not the place for it.`,
      ], after: [
        `**A well-written pinned message, with a simple form, is a serious project.** Do it, count for two weeks, then talk about the bot again.`,
      ] },
      { heading: 'The words of the quote, in plain language', body: [
        `For the person who looks after IT, and for you, on the day of the meeting. Telegram bot development fits in thirteen entries.`,
      ], list: [
        `**BotFather.** The official bot for creating yours. Advice: with the company’s account.`,
        `**Token.** The key of the bot. Advice: ask where it is kept.`,
        `**Update.** Everything that arrives: a message, a press, a photo. Advice: each has a number, keep it.`,
        `**Webhook and long polling.** The two ways to receive. Advice: which one, and who watches it?`,
        `**Inline keyboard.** The buttons under a message. Advice: few, and short.`,
        `**Callback data.** What a button carries. Advice: a number, never a price.`,
        `**Deep link.** The t.me link with its parameter. Advice: one per poster.`,
        `**Mini App and initData.** The page inside Telegram, and the identity card it presents. Advice: checked on the server.`,
        `**Privacy mode.** What the bot sees in a group. Advice: keep it if you can.`,
        `**Rate limit.** The speed not to exceed. Advice: a queue, with the people concerned at the front.`,
        `**Idempotency key.** The number that prevents the duplicate. Advice: ask for the demonstration, by pressing twice.`,
        `**Queue.** Tasks done one after the other, behind the answer. Advice: what happens to a task that fails?`,
        `**Python.** One possible language for a Telegram bot, among others. Advice: choose the one your team will be able to read.`,
      ] },
      { heading: 'Eight steps, and the first is played by two people', body: [
        `No date here. A proof at each step, one you see with your own eyes.`,
      ], preOrdered: [
        `**The conversation on paper,** played by two people with twenty real messages. One is the customer, the other may only say the bot’s sentences. Proof: fifteen messages out of twenty reach the end without cheating.`,
        `**One single gesture, for real.** Proof: three customers order one article, and you read it on a page.`,
        `**The log book.** Proof: the bot is stopped in the middle of an order, started again, and the order is there.`,
        `**The double press.** Proof: five presses, one order.`,
        `**The handover.** Proof: Samia gets the whole conversation, and the bot keeps quiet.`,
        `**The link with your software.** Proof: an article sold out at the depot disappears from the buttons.`,
        `**The breakdown that is heard.** Proof: the server is cut without warning, and the message reaches the right person.`,
        `**The opening,** to twenty customers first. Proof: the seven numbers of the first week.`,
      ], after: [
        `The first step needs a table and two chairs. **If two people cannot manage to play the conversation, a program will not manage it either.**`,
      ] },
      { heading: 'One page to send, the same to everybody', body: [
        `One sheet, the same words for every company. You will be able to compare the answers.`,
      ], preOrdered: [
        `**Who will write to the bot,** and how many out of twenty said yes.`,
        `**The main gesture,** in one sentence spoken by a customer.`,
        `**Twenty real messages,** without the names.`,
        `**The three or four buttons of the first screen.**`,
        `**What the bot will not do,** and who it points people to.`,
        `**The languages,** and who rereads the sentences.`,
        `**The files received,** and their folder.`,
        `**The software to connect,** with the name of the person who knows it.`,
        `**Who takes over,** at what hours, and the sentence for the night.`,
        `**For a team bot:** where the staff list is, and who corrects it on the day of a departure.`,
        `**The alerts:** to whom, for what, and how to stop them.`,
        `**The breakdown:** who gets the message, and who gets it next.`,
        `**In whose name** the bot, the code, the database and the accounts are.`,
      ], after: [
        `To write the rest: [the specification of an application](${L.cahier}). To decide between an existing service and a tool of your own: [existing or custom software](${L.choisir}).`,
      ] },
      { heading: 'The best companies to create a Telegram bot in Algeria', body: [
        `This page ranks nobody. Let us be clear: **we have not checked which of these companies have already built a Telegram bot.** Ask them. If you are looking for a Telegram bot development company, here are lists with their sources, according to what you need.`,
      ], list: [
        `**A bot connected to your stock and your orders:** [custom software development](${L.sm}).`,
        `**A bot that understands free sentences:** [artificial intelligence companies](${L.topia}).`,
        `**A Mini App, then an application:** [application development companies](${L.apps}).`,
        `**Darija, written and spoken:** [AI tools for Algerian darija](${L.darija}).`,
        `**A small bot, one single person:** [freelance platforms](${L.free}).`,
        `**A second path, by SMS:** [SMS APIs](${L.sms}).`,
      ], after: [
        `Then put these seven questions to all of them, ours included. **A serious company will answer with a demonstration, not with an adjective.**`,
      ], ordered: [
        `**"Press Confirm five times in front of us. How many orders?"**`,
        `**"The server stops on Friday evening. Who knows, and when?"**`,
        `**"Where is the token, and who can change it today?"**`,
        `**"An employee leaves. Show us the minute their access drops."**`,
        `**"What does the bot say to a sentence it does not understand?"**`,
        `**"Export the customers and the orders for us, now."**`,
        `**"We change company, or messaging app. What do we keep?"**`,
      ] },
      { heading: 'Symloop: the bot, and above all what stands behind it', body: [
        `Symloop is a software company in Algiers and Sétif, with more than 100 projects delivered. It builds custom software, iOS and Android applications, web platforms, SaaS and AI systems, including private AI, on the client’s servers or in Europe. **For a bot, the visible part is three buttons; the work is in the database, the connections and the breakdowns.** If a channel and a form are enough for you, keep them.`,
        `Four things describe the way it works.`,
      ], list: [
        `**A scope written before starting:** which gestures, which languages, which software connected, who takes over, who gets the breakdown message. If a point matters to you, the export of the log book for example, have it written there.`,
        `**A demonstration every two weeks.** Come with the person who answers customers today.`,
        `**Code and accounts in the client’s name.** For another rule, ask for it to be written in the scope.`,
        `**A rating of 5.0 on Clutch,** to be read at the source.`,
      ], after: [
        `Look at [software development](${L.soft}), then [write to us](${L.contact}) with three things: twenty real messages without the names, the main gesture in one sentence, and the name of the person who will take over.`,
      ] },
      { heading: 'Twelve questions about the Telegram bot', faq: [
        { q: 'How do I create a Telegram bot?', a: `Open @BotFather, send /newbot, choose a name, and keep the token somewhere safe. The official tutorial then shows a first bot that answers. For a business, the rest matters more: a database of your own, one number per order, a connection to your software, and a person who takes over.` },
        { q: 'Does it need code?', a: `To create a bot with the official tool, Telegram says that some programming skills are needed. Python is one possible language, among others. For a channel, no code. For a bot your orders depend on, ask yourself instead who will watch it and correct it a year from now.` },
        { q: 'Can a Telegram bot write first?', a: `Not to a stranger. The official introduction says so: the person must first send it a message, or add it to a group. Since November 2026, the bot’s owner can also invite up to 10 people at once. For customers, plan a link, a QR code on the counter, a line on the invoice. After that, the bot can warn them, if they agreed to it, and they must be able to stop with one press.` },
        { q: 'How many people can it write to?', a: `Telegram gives about 30 messages per second for a bulk send, unless a paid option is on. For 6,000 subscribers, our computation gives 3 min 20 s. The good question is another one: who is this message useful to? Send it to those people first, or to them alone.` },
        { q: 'Bot or Mini App?', a: `A bot is enough for a few questions: in our example, an order of one article takes 12 exchanges with buttons. For a basket of 14 articles, it would take 90, and a Mini App is more pleasant. They go together: the bot welcomes, the Mini App fills in, and the same database keeps everything.` },
        { q: 'Telegram bot or WhatsApp?', a: `Go where your customers are. Ask twenty of them which application they open every week. The rules are not the same, and we have a page for the WhatsApp agent. If you build it well, the database and the logic serve both, and only the door changes.` },
        { q: 'Can a Telegram bot take orders?', a: `Yes, if your catalogue and your stock are right. Buttons for one or two articles, a form for a basket, free text for the rest. Each basket has a number: in our example, 12 customers give 12 orders instead of 17 when the bot reacts after 3 s.` },
        { q: 'Can it take a payment?', a: `Telegram has one page for physical goods and services, another for digital goods and services: read them. For a local card, the bot opens the payment page of your bank or your provider, outside the conversation. It never asks for a card number in a message.` },
        { q: 'Does a Telegram bot with AI understand darija?', a: `It can understand part of it, in both alphabets. How much? That has to be measured with your own sentences. Let it suggest a button, not confirm alone. Prices, dates and stock come from your database. When it does not know, it says so and calls a person.` },
        { q: 'Can a bot be added to a group?', a: `Yes. By default it is in privacy mode and only gets what concerns it. It is limited to 20 messages per minute in a group. Let it speak little, and carry on in private. If it has to read everything, tell the members.` },
        { q: 'Is it safe, and what if the token leaks?', a: `The token gives control of the bot. If it leaks, generate a new one with @BotFather the same day, then look at what was sent. For the rest: check rights at every command, validate the data of a Mini App on the server, and accept no card, no password and no medical result in a chat.` },
        { q: 'What does the budget depend on?', a: `On the number of gestures, the languages, the software to connect, a Mini App or not, AI, the team’s rights, monitoring, and a person taking over. A number given without a written scope means nothing. Ask for that scope, with the conversation played on paper as the first step.` },
      ] },
    ],
    pullQuotes: [
      { after: 5, text: 'A file of numbers is not enough to start. Give people a reason to come.' },
      { after: 8, text: 'Twelve customers, twelve baskets, twelve numbers: the bell may ring twice.' },
      { after: 16, text: 'The customer saw the message leave. You never received it.' },
    ],
    cta: { eyebrow: 'Twenty messages, one gesture, one person', title: 'What do people write to you all day long?', body: 'Copy twenty real messages without the names, circle the one that keeps coming back, and tell us who will take over. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. Scope written before starting, a demonstration every two weeks, code and accounts in your name.' },
    related: { label: 'Read also', items: [
      { href: L.whatsapp, kind: 'WhatsApp', name: 'WhatsApp AI agent for business' },
      { href: L.chatbot, kind: 'Documents', name: 'Company chatbot that cites its sources' },
      { href: L.notif, kind: 'Alerts', name: 'Notifications: which channel for which message' },
      { href: L.portail, kind: 'Wholesale', name: 'B2B ordering portal' },
      { href: L.chat, kind: 'Messaging', name: 'Building a chat application' },
      { href: L.roles, kind: 'Access', name: 'Roles, rights and audit log' },
    ] },
  },
  ar: {
    kind: 'متاجر، تجار جملة، أكاديميات، فرق، وسائل إعلام · الجزائر · 2027',
    title: 'إنشاء بوت تيليجرام في الجزائر (2027): الطلبيات والتنبيهات والفريق والتطبيق المصغر للشركات',
    dek: 'صاري الإشارات يجيب كل سفينة، لكنه لا ينادي غريباً أبداً. هذه طريقة بناء بوت يفهمه زبائنك، ولا يسجّل الطلبية نفسها مرتين، ويسلّم الحديث إلى شخص حين يلزم.',
    publishedAt: 'ديسمبر 2026', readTime: '30 دقيقة قراءة', author: 'Symloop', about: ['إنشاء بوت تيليجرام', 'بوت تلجرام', 'بوت تيليجرام للشركات', 'تطوير بوت تيليجرام', 'بوت تيليجرام للمتاجر', 'تطبيق مصغر في تيليجرام', 'بوت تلجرام بالذكاء الاصطناعي', 'بوت تيليجرام بلغة بايثون', 'تنبيهات تيليجرام', 'بوت تيليجرام في الجزائر'],
    intro: [
      `**إنشاء بوت تيليجرام يشبه نصب صارٍ للإشارات عند مدخل الميناء.** أعلام قليلة، معنى واحد لكل علم، جواب لكل سفينة، وكل شيء مكتوب في سجل.`,
      `زبائنك يكتبون إليك على تيليجرام منذ الآن. أو فريقك في الميدان يرسل تقاريره في مجموعة يتكلم فيها الجميع. أو برنامجك يجب أن ينبّه الشخص المناسب إلى عطل أو رف فارغ. أو تدير أكاديمية أو وسيلة إعلام أو قناة. أو تتردد بين بوت وتطبيق مصغر وتطبيق حقيقي. هذه الصفحة لك.`,
      `**تريد فقط بوتاً هذا المساء، للتجربة؟** هذا ممكن من دوننا، والجزء الثاني يعطي الطريق الرسمي. ابدأ به.`,
      `**توضيح واحد، مرة واحدة.** للبيانات الشخصية والرسائل التجارية والدفع قواعدها. اسأل عنها الجهة المختصة أو صاحب المهنة: هذه الصفحة لا تلخّص أي قاعدة منها. تاجر الجملة والمجموعة والطلبيات والزبائن والموظفون والثواني والساعات الواردة هنا أمثلة مركّبة. والصفحات الرسمية المذكورة قُرئت في ديسمبر 2026.`,
    ],
    sections: [
      { heading: 'طلبية الخميس، وُجدت يوم السبت تحت صورة', body: [
        `المشهد مخترع. لتاجر جملة مجموعة على تيليجرام فيها 180 متجراً. مساء الخميس يكتب أحدهم: « مثل المرة الماضية، لكن بلا أزرق ». بعد إحدى عشرة رسالة يسأل شخص آخر عن السعر من جديد. ويوم السبت تُكتشف الطلبية، تحت صورة.`,
        `ثم يُعلن عن بوت. نسخته الأولى تجيب « لم أفهم » عن تسع رسائل من عشر. تضحك المجموعة، ثم تعود إلى مراسلة الشخص الذي في المستودع.`,
      ], after: [
        `انظر كيف يعمل الميناء. على الصاري بضعة أعلام. لكل علم معنى واحد يعرفه الطرفان. والإشارة المجهولة لا تُقابَل بالصمت، بل بجواب: « أعد، أو اختر ». وكل مرور يُكتب في السجل.`,
        `ومن هنا أفكار هذه الصفحة الأربع. البوت ليس شخصاً: يعرض اختيارات قليلة ويقول ما يحسنه. وكل رسالة واردة تُسجَّل في قاعدة بياناتك **قبل** الجواب. والزر الذي يُضغط مرتين يعطي طلبية واحدة. **وحين لا تكفي الأعلام، يتولى الأمر شخص له اسم.**`,
      ] },
      { heading: 'بوت هذا المساء مع @BotFather، وما ليست هذه الصفحة', body: [
        `لتيليجرام أداته الخاصة لإنشاء البوتات. اسمها @BotFather، وتكلّمها كما تكلّم أي جهة اتصال.`,
      ], preOrdered: [
        `**افتح @BotFather وأرسل /newbot.** يطلب اسماً ثم معرّفاً، ويعطيك رمزاً سرياً (token). [الصفحة الرسمية تصف كل أمر](${L.features}).`,
        `**اتبع الدرس الذي نشره تيليجرام.** ينقلك [من @BotFather إلى أول بوت يجيب](${L.tutorial}). الدرس مكتوب بلغة Java، ويحيل إلى أمثلة مماثلة، منها مثال بلغة Python.`,
        `**احتفظ بالرمز لنفسك.** لا تلصقه في رسالة، ولا في ملف عام، ولا في لقطة شاشة.`,
        `**أرِ البوت لثلاثة أشخاص.** لاحظ ما يكتبون. هذه تجربة حقيقية منذ الآن.`,
      ], after: [
        `هل تلزم البرمجة؟ في هذه الخطوة الأولى يجيب تيليجرام نفسه بأنه يلزم [قدر أدنى من مهارات البرمجة](${L.bots}). برمجة بوت يلقي التحية تمرين جيد. أما بقية هذه الصفحة فتبدأ يوم تتوقف عليه طلبيات حقيقية، أي حين تريد إنشاء بوت تلجرام احترافي.`,
        `**تبحث عن بوت يعبّئ الرصيد أو ينزّل الفيديو أو يكشف اسم صاحب رقم؟ ليس هنا.** ولا تعطِ أي بوت من هذا النوع رقمك ولا رمزاً وصلك برسالة SMS ولا كلمة مرور.`,
      ] },
      { heading: 'البوت والمجموعة والقناة والتطبيق المصغر: أربعة أشياء مختلفة', body: [
        `يقول الناس « تيليجرام » لكل شيء. ومع ذلك، الشكل الخاطئ يفسد مشروعاً جيداً.`,
      ], list: [
        `**القناة تخاطب الجميع.** نص واحد، صورة واحدة، للكل. ممتازة للإعلان. ولا تُؤخذ فيها طلبية.`,
        `**المجموعة تخلط الجميع.** كل واحد يقرأ كل واحد. حيّة مع عشرة، وغير مقروءة مع 180.`,
        `**البوت يكلّم كل شخص وحده.** يطرح سؤالاً، ينتظر، يجيب، ويتذكر أين وصل الحديث.`,
        `**التطبيق المصغر (Mini App) صفحة ويب تُفتح داخل تيليجرام.** كتالوج، رزنامة، سلة، من دون مغادرة المحادثة.`,
      ], after: [
        `وهي تتكامل جيداً. القناة تعلن وصول السلعة، وزر يقود إلى البوت، والبوت يفتح تطبيقاً مصغراً حين توجد سلة. **القناة تجذب، والبوت يصغي، والتطبيق المصغر يملأ.**`,
        `تريد أداة مراسلة خاصة بك، لفرقك أو داخل منتجك؟ هذا مشروع آخر: [إنشاء تطبيق محادثة](${L.chat}).`,
      ] },
      { heading: 'ست مؤسسات، ولا يتكرر البوت نفسه', body: [
        `« نحتاج إلى بوت ». لأي حركة؟ ابحث عن سطرك: الحركة المهمة، وما يُخشى، وما يقتل المشروع.`,
      ], preOrdered: [
        `**تاجر الجملة، المتجر.** الحركة: الطلب من دون انتظار جواب. الخوف: مقاس خاطئ في الكرتون. ما يقتل المشروع: كتالوج غير صحيح. لذلك يبدأ بوت تيليجرام للمتاجر من [كتالوج محدّث](${L.catalogue}).`,
        `**الأكاديمية، مركز التكوين.** الحركة: التسجيل، ومعرفة القاعة، والتذكير. الخوف: الحضور في اليوم الخطأ. ما يقتل المشروع: جدول لا يصحّحه أحد.`,
        `**العيادة، الصالون، الخدمة.** الحركة: أخذ موعد أو تغييره. الخوف: أن يُعرف السبب. ما يقتل المشروع: السؤال عن سبب طبي في المحادثة. يُطلب يوم وخدمة، لا أكثر.`,
        `**فريق الميدان.** الحركة: إرسال صورة وموقع، مع اسم الورشة. الخوف: الكلام في الفراغ. ما يقتل المشروع: إعادة كتابة ما أُرسل صباحاً في المساء.`,
        `**الآلة، الخادم، المخزون.** الحركة: تنبيه المناوب وحده. الخوف: الرسالة التي لم يقرأها أحد. ما يقتل المشروع: أربعون تنبيهاً في اليوم بلا فائدة.`,
        `**وسيلة الإعلام، الجمعية، ولها قناة.** الحركة: الاشتراك في موضوع، وطلب وثيقة. الخوف: الغرق في الرسائل. ما يقتل المشروع: معاملة البوت كقناة ثانية.`,
      ], after: [
        `ثلاثة أسطر تشبهك؟ اختر واحداً. **الصاري الذي يرفع كل الأعلام لا يقول شيئاً.**`,
      ] },
      { heading: 'هل زبائنك على تيليجرام أصلاً؟', body: [
        `هذا هو السؤال الأول، ويُطرح من دون كتابة أي سطر من البرمجة. اسأل عشرين زبوناً، واحداً واحداً: « هل تفتح تيليجرام خلال الأسبوع؟ » عُدّ من قال نعم. لا من قال « يمكنني تثبيته ».`,
      ], list: [
        `**كثيرون قالوا نعم:** لبوت تيليجرام للشركات مكانه إذن. لا يثبّتون شيئاً، يلمسون رابطاً.`,
        `**هم على واتساب:** ابقَ حيث هم. القواعد والطريق في [وكيل واتساب للشركات](${L.whatsapp}).`,
        `**يأتون مرة في السنة:** صفحة ويب فيها استمارة تكفي. لا أحد يفتح تطبيق مراسلة من أجل عرض سعر واحد.`,
        `**يأتون كل يوم ويطيلون:** للتطبيق معنى. ابدأ من [تطبيق ويب قابل للتثبيت أو تطبيق أصلي](${L.pwa}).`,
        `**إنه فريقك، لا زبائنك:** يمكنك اختيار الأداة معهم. هذه أبسط حالة.`,
      ], after: [
        `الاختيار بين عدة قنوات للتنبيه، إشعار أو رسالة SMS أو مراسلة، له صفحته: [إشعارات التطبيق](${L.notif}).`,
        `**إن قال خمسة زبائن من عشرين نعم، فلا تغلق الهاتف.** يصبح البوت باباً إضافياً، لا الباب الوحيد.`,
      ] },
      { heading: 'الصاري لا ينادي غريباً', body: [
        `هذه هي القاعدة التي تفاجئ. تكتبها الصفحة التعريفية الرسمية هكذا: [لا يستطيع البوت أن يبدأ محادثة مع مستخدم](${L.bots}). على الشخص أن يرسل إليه رسالة أولاً، أو أن يضيفه إلى مجموعة. وتضيف نسخة نوفمبر 2026 باباً: [يستطيع مالك البوت دعوة عدد من الأشخاص يصل إلى 10 في المرة الواحدة](${L.api})، ثم يستطيع البوت أن يكتب إليهم. هذا مناسب لفريق صغير.`,
        `أما زبائنك فلا يكفيهم ملف فيه 180 رقماً. أعطهم سبباً للمجيء، وطريقاً قصيراً.`,
      ], list: [
        `**رابط يقول من أين جاء الشخص.** يمكن لعنوان البوت على t.me أن يحمل [معامل بدء يصل إلى 64 حرفاً](${L.features}). « فاتورة » أو « واجهة سطيف » أو « قناة »، بحروف لاتينية: فتعرف أي باب يعمل.`,
        `**رمز QR على المنضدة،** مع جملة واحدة: « تابع طلبيتك من هنا ».`,
        `**سطر على الفاتورة** وعلى وصل التسليم.`,
        `**زر على الموقع،** بجانب رقم الهاتف.`,
        `**الرسالة المثبّتة في المجموعة الحالية،** لبضعة أسابيع.`,
      ], after: [
        `والرسالة الأولى؟ أربعة أسطر تكفيها. من يجيب: « بوت المستودع، وليس شخصاً ». ماذا يحسن: الطلب، والمتابعة، والحديث مع شخص. متى يجيب شخص: الأيام والساعات. كيف تتوقف: كلمة واحدة، زر واحد. **يجب أن تعرف السفينة أي ميناء تكلّم قبل أن ترفع رايتها.**`,
      ] },
      { heading: 'شاشة أولى: جملة واحدة وثلاثة أزرار', body: [
        `شاشة فارغة فيها « كيف أساعدك؟ » تخيف. ماذا يمكن أن يقال؟ يجرّب الناس، يخطئون، ويغادرون.`,
      ], list: [
        `**جملة واحدة.** « ماذا تريد أن تفعل؟ »`,
        `**ثلاثة أزرار أو أربعة،** بكلمات زبائنك. « أطلب »، « أين طلبيتي »، « أكلّم شخصاً ».`,
        `**« أكلّم شخصاً » موجود دائماً،** في المكان نفسه.`,
        `**طريق للرجوع.** « من جديد »، من دون فقدان ما اختير.`,
        `**ملخص قبل التأكيد.** الأصناف والكميات والمدينة. يُصحَّح سطر، لا كل شيء.`,
        `**أمام رسالة مجهولة، لا جدار أبداً.** « لم أفهم. هل تريد أن تطلب، أو تتابع، أو تكلّم سامية؟ »`,
      ], after: [
        `إنشاء روبوت محادثة على تيليجرام ليس تقليداً لإنسان. إنه جعل ثلاث حركات سهلة جداً. **إن ترددت في زر، فاحذفه أسبوعاً وانظر من يطالب به.**`,
      ] },
      { heading: 'عشرون طلبية، وأربع طرق لأخذها', body: [
        `لنأخذ الطلبيات نفسها في المثال، وعددها 20، وفيها 49 صنفاً. اثنتا عشرة منها فيها صنف واحد، وواحدة فيها 14 صنفاً. ولكل طلبية يلزم خمسة أشياء: الصنف والمقاس والكمية والمدينة والهاتف. والتبادل هنا رسالة أو ضغطة، من هذا الطرف أو ذاك.`,
        `قواعدنا. **النص الحر:** رسالة وتأكيد، ثم سؤال وجواب عن كل شيء نُسي. **الأوامر المكتوبة:** سطر وجواب لكل صنف، وتبادلان إضافيان لكل خطأ، وفي قائمتنا 13 خطأ، ويتدخل شخص بعد الخطأ الثاني. **الأزرار:** ثلاثة أسئلة لكل صنف، ثم المدينة والهاتف والتأكيد؛ وعند الصنف الخامس يملّ الزبون ويكتب إلى شخص. **الاستمارة:** ثلاثة تبادلات، لكن الصفحة لا تُفتح على 3 هواتف. وكل سؤال يضطر شخص إلى طرحه يضيف تبادلين. **ارفع إشارة بعد أخرى.**`,
      ], visual: 'drisses', after: [
        `يبدو النص الحر سريعاً، فيه 82 تبادلاً. لكن 6 طلبيات فقط كاملة، وعلى شخص أن يطرح 21 سؤالاً. وفي سبع مرات يكون المقاس هو الناقص.`,
        `تعطي الأوامر المكتوبة 10 طلبيات كاملة، مع 130 تبادلاً. وتعطي الأزرار 18 طلبية كاملة، مع 328 تبادلاً. الطلبية ذات الصنف الواحد تحتاج إلى 12 تبادلاً، وهذا جيد. أما ذات 14 صنفاً فتحتاج إلى 90 تبادلاً. والاستمارة تأخذ الكل في 66 تبادلاً، وتصل 17 طلبية كاملة.`,
        `**لا طريقة تفوز في كل مكان.** الأزرار حين تكون الأجوبة قليلة. والاستمارة حالما توجد سلة أو تاريخ. والنص الحر مقبول دائماً في النهاية، من أجل « سلّم بعد 16:00، الشارع مغلق ». وإن كان التاجر نفسه يطلب كل أسبوع، فانظر أيضاً إلى [بوابة الطلب](${L.portail}).`,
      ] },
      { heading: '« تأكيد »، ثلاث ضغطات', body: [
        `يضغط الزبون على « تأكيد ». لا شيء يتحرك. يضغط ثانية. وأنت، في المستودع، تحضّر كرتونين.`,
        `هؤلاء 12 زبوناً، لكل منهم صبره، من ثانية واحدة إلى 12 ثانية، في قائمة اخترعناها. وثلاثة منهم يضغطون مرة ثالثة حين يتضاعف الانتظار. **اجعل الجرس ينتظر.**`,
      ], visual: 'cloche', after: [
        `إن تفاعل البوت بعد 3 ثوانٍ، يضغط 4 زبائن ثانية، وتُنشأ 17 طلبية بدل 12. وبعد 10 ثوانٍ تصبح 26 طلبية. ومع رقم لكل سلة تبقى 12، مهما طال الانتظار.`,
      ], ordered: [
        `**الجواب فوراً.** يُظهر تيليجرام علامة انتظار على الزر [حتى يجيب البوت عن الضغطة](${L.api}). يصبح الزر « وصلت »، ثم يجري العمل في الخلف.`,
        `**رقم لكل سلة،** منذ الصنف الأول. الضغطة الثانية تجد الأولى، ويكون الجواب: « مسجّلة من قبل، رقم 214 ».`,
        `**السلة في قاعدة بياناتك،** لا في الزر. الزر لا يحمل إلا [من 1 إلى 64 بايت](${L.api}): ما يكفي لرقم قصير.`,
        `**والأمر نفسه مع الرسائل الواردة.** إن وصلت الرسالة نفسها مرتين، عرفها السجل.`,
      ] },
      { heading: 'العربية والفرنسية والدارجة، و« 3 » و« ع »', body: [
        `يغيّر زبائنك اللغة في منتصف الجملة. وعلى البوت أن يتحمّل ذلك من دون أن يغضب.`,
      ], list: [
        `**اللغة تُختار بزر،** عند الرسالة الأولى. « العربية »، « Français ». ويمكن تغييرها لاحقاً.`,
        `**الدارجة تُكتب بأبجديتين.** « شحال »، « Chhal »، « ch7al »: السؤال نفسه. سجّل الأشكال الحقيقية عند زبائنك.`,
        `**من اليمين إلى اليسار.** رقم طلبية أو مقاس وسط جملة عربية قد يتغير مكانه على الشاشة. ضعه في سطر وحده.`,
        `**الأرقام.** « 2 »، « ٢ »، « deux »، « زوج ». على البوت أن يفهم الأربعة، وأن يعرض شكلاً واحداً.`,
        `**أسماء الأصناف.** يقول الزبون الاسم الدارج، لا المرجع. وقائمة بهذه الأسماء أنفع من كلام طويل. انظر [البحث بالعربية والفرنسية والدارجة](${L.recherche}).`,
        `**أزرار قصيرة.** كلمة فرنسية من أربعة عشر حرفاً تُقطع على هاتف صغير.`,
      ], after: [
        `الخطوط والتواريخ والقراءة من اليمين إلى اليسار مشروحة في [تطبيق بالعربية والفرنسية](${L.bilingue}). **اطلب مراجعة كل جملة ممن يكلّم زبائنك، لا ممن كتب البرنامج.**`,
      ] },
      { heading: 'الصور والوثائق والصوت والموقع: إلى أين تذهب؟', body: [
        `يستطيع البوت أن يستقبل كل شيء تقريباً. والسؤال الحقيقي يأتي بعد ذلك: في أي ملف ينتهي هذا؟`,
      ], list: [
        `**الحجم.** مع الخدمة العادية، البوت [يجلب ملفاً حتى 20 ميغابايت، ويرسل ملفاً حتى 50 ميغابايت](${L.faq}). وما زاد على ذلك، أعطِ رابطاً إلى فضائك.`,
        `**الصورة المضغوطة.** قد تصل الصورة أخفّ مما كانت. لقراءة ملصق، اطلب إرسالها كملف، وجرّب بهاتف حقيقي.`,
        `**الاسم.** « IMG_4471 » لا يقول شيئاً. البوت يعيد التسمية: الورشة، التاريخ، الشخص.`,
        `**الملف الصحيح.** يسأل: « لأي ورشة؟ »، ويعرض الورشات الثلاث الأخيرة أزراراً.`,
        `**الرسالة الصوتية.** تُحفظ، وتُحوَّل إلى نص إن أردت، ثم يراجعها شخص إن كانت فيها طلبية.`,
        `**الموقع.** يطلبه زر، مع جملة تقول لماذا. لا يؤخذ في صمت أبداً.`,
        `**النسخة.** انسخ الملف عندك. المحادثة ليست أرشيفاً.`,
      ], after: [
        `**وثيقة وصلت جيداً وحُفظت في غير مكانها تضيع مرتين:** منك، ثم ممن يظن أنه أرسلها.`,
      ] },
      { heading: 'من يصعد إلى متن بوت الفريق؟', body: [
        `البوت الداخلي يعرض عناوين ومخزوناً، وربما أسعاراً. والرابط ينتشر بسرعة. هذه 7 محاولات في المثال، وخمسة أقفال ممكنة.`,
        `قواعدنا. الرابط السري يوقف من خمّن الاسم فقط. والرقم، الذي يُشارَك عبر [الزر الذي يوفّره تيليجرام في المحادثة الخاصة](${L.api})، يُقارَن بقائمة الموظفين. والمدير، الذي يُسأل أول مرة، يُدخل الموظف الجديد ويرفض الغريب. والحقوق حسب الدور توقف الطلب الزائد. والدخول يُلغى يوم المغادرة. **أغلق الحواجز واحداً بعد آخر.**`,
      ], visual: 'passerelle', after: [
        `مع الرابط وحده يصعد 6 أشخاص من 7، منهم 4 بلا حق. **الرابط السري ليس قفلاً: إصبع واحدة تكفي لإعادة توجيهه.** ومع الرابط والقائمة يبقى 3 بلا حق، ويبقى الموظف الجديد على الرصيف ظلماً.`,
        `الأقفال الخمسة معاً تُصعد 3 أشخاص، منهم 1 بلا حق: من يحمل هاتفاً مُعاراً. لا قفل في هذه القائمة يراه. فاطلب تأكيداً إضافياً قبل كل فعل خطير. ومن دون القفل الخامس، يظل السائق الذي غادر في أكتوبر يقرأ عناوينك.`,
        `**القفل الحقيقي هو قائمة الموظفين، ويجب أن تكون حيّة.** من غيّرها، ومتى، ولمن: هذا موضوع [الأدوار والسجل](${L.roles}).`,
      ] },
      { heading: 'بوت في مجموعة: ليصمت أولاً', body: [
        `يتخيل الناس بوتاً يقرأ المجموعة كلها ويرتّب الطلبيات. ليس هذا هو الإعداد الأول.`,
      ], list: [
        `**لا يرى كل شيء.** في الأصل، البوت المضاف إلى مجموعة يكون في [وضع الخصوصية، ولا يستقبل إلا ما يخصّه](${L.features}): الأوامر الموجّهة إليه، والردود على رسائله. أما البوت المشرف فيقرأ كل ما يكتبه الأعضاء.`,
        `**قل ذلك للمجموعة.** إن كان يقرأ كل شيء، فيجب أن يعرف الجميع.`,
        `**جواب قصير، والبقية على الخاص.** « أجيبك في محادثتنا ». لا أحد يريد قراءة أربعين خطوة من طلبية غيره.`,
        `**سرعة لا يجوز تجاوزها:** [20 رسالة في الدقيقة داخل المجموعة](${L.faq}). إن بلغت هذا الحد، فالمشكلة ليست في الحد.`,
        `**فائدة واحدة.** تلخيص اليوم على 18:00 مثلاً. لا التعليق على كل صورة.`,
      ], after: [
        `**أحسن بوت في مجموعة هو الذي لا يشكو منه أحد.** العمل يجري في المحادثة الخاصة، أو في برنامجك.`,
      ] },
      { heading: 'تنبيه 6000 شخص، والمعنيون 150', body: [
        `انقطع الماء في حي. لبوتك 6000 مشترك في المثال، ويسكن 150 منهم هناك. تكتب إلى الجميع. متى يعرف المعنيون؟`,
        `يذكر تيليجرام [نحو 30 رسالة في الثانية للإرسال الجماعي](${L.faq})، إلا مع خيار مدفوع، وينصح بتجنب أكثر من رسالة في الثانية داخل المحادثة نفسها. **وسّع الميناء.**`,
      ], visual: 'phare', after: [
        `يلزم 3 دقائق و20 ثانية لبلوغ 6000 مشترك. وإن اختلط المعنيون، وعددهم 150، بغيرهم عشوائياً، يعرف نحو 45 منهم بعد دقيقة، والأخير بعد نحو 3 دقائق و19 ثانية. ومع 20000 مشترك ينتظر الأخير نحو 11 دقيقة و3 ثوانٍ. أرسل إليهم أولاً: 5 ثوانٍ، دائماً.`,
      ], ordered: [
        `**أولاً من يعنيهم الأمر.** يجب إذن أن تعرف من يسكن أين، وأن تكون قد سألت.`,
        `**وربما هم وحدهم.** الرسالة الجيدة تذهب إلى قليل من الناس.`,
        `**النص نفسه للجميع؟ هذا عمل القناة.**`,
        `**زر « أوقف هذه الرسائل » في كل تنبيه.** ضغطة واحدة وينتهي الأمر، بلا سؤال. ويُكتب الاختيار في قاعدة بياناتك.`,
        `**تنبيه الخادم أو المخزون** يذهب إلى المناوب، مع زر « أتكفّل به ». ومن دون ضغطة بعد بضع دقائق، ينتقل إلى الشخص التالي.`,
      ] },
      { heading: 'السجل عندك، لا في تطبيق المراسلة', body: [
        `في الميناء لا يُنادى على سفينة لمعرفة ما قالته أمس. يُفتح السجل.`,
      ], list: [
        `**الكتابة أولاً، ثم الجواب.** تدخل الرسالة قاعدة بياناتك، ثم يتكلم البوت. وإن توقف كل شيء بينهما، لا يضيع شيء.`,
        `**شخص واحد، بطاقة واحدة.** رقم محادثته، ولغته، ومتجره. لا ثلاث بطاقات لثلاثة هواتف.`,
        `**الطلبيات مع حالتها.** وصلت، حُضّرت، خرجت، سُلّمت. البوت يقرأ هذه الحالة، ولا يخترعها.`,
        `**الموافقات.** ما قبِل الشخص أن يستقبله، ومتى، ومتى قال توقف.`,
        `**واجهة للفريق.** صفحة فيها المحادثات المنتظرة، لا هاتف ينتقل من يد إلى يد.`,
        `**تصدير.** ملف تفتحه من دوننا ومن دون تيليجرام.`,
      ], after: [
        `**اطرح هذا السؤال على أي شركة: « إن توقف تيليجرام هذا المساء، ماذا يبقى لي غداً صباحاً؟ »** الجواب الصحيح: كل شيء، إلا قناة واحدة.`,
      ] },
      { heading: 'ربط البوت بما هو موجود', body: [
        `« هل بقي منه مقاس 42؟ » البوت الذي لا يعرف المخزون لا يستطيع إلا أن يقول: « سنتصل بك ».`,
      ], list: [
        `**المخزون.** نعم، لا، أو « بقي القليل ». كمية دقيقة عمرها ثلاث ساعات تُغضب أكثر مما تنفع.`,
        `**الطلبية.** تدخل برنامجك، في المكان نفسه مع طلبيات المنضدة.`,
        `**الفاتورة.** يرسل البوت الوثيقة التي أنتجها برنامجك. ولا يصنع أخرى.`,
        `**الرزنامة.** يعرض الأوقات الشاغرة، ويحجز واحداً ريثما يؤكد الشخص.`,
        `**أضيق مفتاح.** يقرأ البوت المخزون وينشئ طلبية. ولا يحتاج إلى الباقي.`,
      ], after: [
        `ليس لبرنامجك واجهة ربط؟ الطرق الممكنة في [ربط برنامج موجود](${L.api2}). **وإن لم يكن المخزون صحيحاً في أي مكان، فليس البوت مشروعك الأول.**`,
      ] },
      { heading: 'الخادم ينام مساء الخميس', body: [
        `البوت برنامج يعمل على جهاز. إن توقف الجهاز، يحتفظ تيليجرام بالرسائل المنتظرة، لكن [مدة لا تتجاوز 24 ساعة](${L.api}). ولا شيء يخبرك.`,
        `هذه 48 ساعة في المثال، من الخميس 18:00 إلى السبت 18:00، فيها 90 رسالة مقسّمة على فترات من 4 ساعات. ونفترض أن كل رسالة تُحفظ 24 ساعة كاملة ثم تختفي. **اترك الخادم ينام.**`,
      ], visual: 'maree', after: [
        `بعد توقف 12 ساعة، تصل 20 رسالة متأخرة ولا تضيع أي رسالة. وبعد 24 ساعة، تنتظر 43 رسالة. وعند 28 ساعة، تكون رسائل مساء الخميس، وعددها 14، قد ذهبت إلى الأبد. وعند 48 ساعة، تكون 43 رسالة ضائعة و47 متأخرة. أما الزبون فقد رأى رسالته تُرسَل.`,
      ], ordered: [
        `**مراقبة تكتب إلى شخص خلال دقائق،** بطريق غير هذا البوت. الزبون الذي يتصل يوم الاثنين ليس مراقبة. انظر [معرفة أن تطبيقك متوقف](${L.panne}).`,
        `**عند الاستيقاظ، جملة صادقة.** « رسالتك من أمس وصلت الآن. هل ما زالت مفيدة؟ » لا تُطلَق عشرون طلبية قديمة دفعة واحدة.`,
        `**كلمتان للفهم.** إما أن يدفع تيليجرام كل رسالة إلى عنوانك، وهذا هو « webhook »؛ وإما أن يذهب برنامجك لجلبها في حلقة، وهذا هو « long polling ». الأولى تحتاج إلى عنوان ويب آمن، والثانية مريحة للتجربة. هذه أو تلك، لا الاثنتان معاً.`,
        `**مكان للنوم بهدوء.** أين تضع الجهاز والنسخ: [الاستضافة في الجزائر أو في أوروبا](${L.heberger}).`,
      ] },
      { heading: 'الرمز السري هو مفتاح البيت', body: [
        `ليس للبوت كلمة مرور. له رمز سري. يقولها تيليجرام صراحة: [كل من يملكه يتحكم في بوتك](${L.bots}). ويستطيع أن يكلّم زبائنك باسمك.`,
      ], list: [
        `**مكانه الخادم،** في موضع مخصص للأسرار. لا في البرنامج المشترك، ولا في جدول، ولا في رسالة.`,
        `**إن تسرّب، يُغيَّر في اليوم نفسه.** لدى @BotFather [أمر لإنشاء رمز جديد](${L.features}). اكتب مسبقاً من ينفّذه.`,
        `**الحساب الذي يملك البوت باسم الشركة،** لا باسم المتربّص الذي أنشأه ذات يوم أحد.`,
        `**التحقق ممن يطرق الباب.** مع webhook، يستطيع تيليجرام أن يرفق [ترويسة سرية بكل نداء](${L.api}). وخادمك يرفض ما سواها.`,
        `**التطبيق المصغر قد يكذب.** البيانات التي تقول « أنا الزبون الفلاني » يجب أن [يُتحقَّق منها على الخادم قبل استعمالها](${L.webapps}).`,
        `**الحقوق تُراجَع عند كل أمر،** من جهة الخادم. إخفاء زر لا يحمي شيئاً.`,
      ], after: [
        `وما لا يُكتب أبداً في محادثة: رقم بطاقة، كلمة مرور، رمز وصل برسالة SMS، نتيجة طبية. **إن أرسله شخص رغم ذلك، يقول البوت ذلك، ولا ينسخه في أي مكان، ويقترح طريقاً آخر.**`,
      ] },
      { heading: 'الدفع: خارج المحادثة', body: [
        `فكرة بسيطة أولاً: **لا يطلب البوت أبداً رقم بطاقة في رسالة.**`,
      ], list: [
        `**ما يقوله تيليجرام.** يفصل بين [السلع والخدمات المادية](${L.payments}) و[السلع والخدمات الرقمية](${L.stars})، ولكل منهما طريق. اقرأ الصفحتين قبل أن تَعِد بأي شيء، ثم اسأل أي وسائل الدفع تعمل عندك.`,
        `**بطاقة محلية.** يرسل البوت زراً يفتح صفحة الدفع لدى بنكك أو مزوّدك، خارج المحادثة.`,
        `**الرجوع.** خادمك هو الذي يعرف من المزوّد أن المبلغ دُفع. لا لقطة شاشة، ولا كلام الزبون.`,
        `**الدفع عند التسليم.** يؤكد البوت الطلبية والمبلغ. وليس له ما يقبضه.`,
        `**عند الشك.** « نحن نتحقق، لا تدفع مرة ثانية ». وينظر شخص في الأمر.`,
      ], after: [
        `حالات الدفع والتأكيد والاسترجاع في [دمج الدفع الإلكتروني](${L.paiement}). أما القواعد فاسأل عنها بنكك والجهة المختصة.`,
      ] },
      { heading: 'الذكاء الاصطناعي في البوت: يقرأ ويقترح ولا يوقّع', body: [
        `« كيما المرة لي فاتت، بصح بلا زرق ». مثل المرة الماضية، لكن بلا أزرق. يستطيع بوت تلجرام بالذكاء الاصطناعي أن يفهم هذه الجملة، ويجد آخر طلبية، ويحذف الأزرق، ويعرض النتيجة. هذه مساعدة حقيقية.`,
      ], list: [
        `**يقترح الزر المناسب.** « هل تعيد طلبية يوم 3 من دون الأزرق؟ نعم. أعدّل ».`,
        `**يقرأ وثائقك،** تلك التي أعطيته إياها، ويذكر من أين جاء الجواب. التفصيل في [روبوت محادثة الشركة](${L.chatbot}).`,
        `**يعرف أن يقول « لا أعرف »،** ثم ينادي شخصاً.`,
        `**لا يخترع سعراً ولا تاريخاً ولا مخزوناً.** تأتي من قاعدة بياناتك، أو لا تُقال.`,
        `**لا يؤكد طلبية وحده.** يضغط شخص: الزبون، أو أحد من جهتك.`,
        `**الأزرار باقية.** يوم يخطئ الذكاء الاصطناعي أو لا يجيب، يظل الطلب ممكناً.`,
        `**النموذج الخاص ممكن،** على خوادمك أو في أوروبا، إن كان يجب ألا تخرج محادثاتك.`,
      ], after: [
        `ما يحق للوكيل أن يقرره، وبأي سقف، في [وكيل الذكاء الاصطناعي للإدارة الداخلية](${L.backoffice}) وفي [إنشاء وكيل ذكاء اصطناعي](${L.agent}). وما تبنيه Symloop بالذكاء الاصطناعي في [هذه الصفحة](${L.ai}).`,
        `**اكتب خمسين جملة حقيقية لزبائن، وأمام كل جملة الجواب الصحيح.** هذا هو الامتحان. ويُعاد عند كل تغيير.`,
      ] },
      { heading: 'حين تتولى سامية الأمر', body: [
        `طرح البوت ثلاثة أسئلة، فأجاب الزبون: « اتصلوا بي، الأمر معقّد ». هذه أهم لحظة في المشروع كله.`,
      ], list: [
        `**متى يُسلَّم الحديث.** يطلب الزبون ذلك. جوابان متتاليان لم يُفهما. كلمة غاضبة. شكوى. مبلغ غير معتاد عندك.`,
        `**ما يراه الشخص.** المحادثة كلها، والطلبية الجارية، وسطر ملخص. ولا يعيد الزبون شيئاً.`,
        `**ما يراه الزبون.** « سامية تتابع معك ». اسم، لا « موظف ».`,
        `**البوت يصمت** ما دامت سامية هنا. صوتان معاً أسوأ من لا صوت.`,
        `**في الليل.** « الساعة 23:00. سامية تقرأ الرسائل على 8:00. طلبك مسجّل، رقم 88 ». لا وعد غامضاً.`,
        `**قائمة انتظار بأسماء.** الطلب الذي لا يقابله شخص يصعد إلى مسؤول.`,
      ], after: [
        `**إن كان لا أحد يستطيع أن يجيب، فلا تضع الزر.** اكتب بدله رقماً وأوقات عمل.`,
      ] },
      { heading: 'سلّم: بوت، ثم تطبيق مصغر، ثم تطبيقك', body: [
        `تيليجرام ملك لشركة أخرى. يمكنها أن تغيّر قواعدها، أو أن تتوقف خدمتها. هذا ثمن أداة يحملها زبائنك في أيديهم.`,
      ], preOrdered: [
        `**البوت.** ثلاث حركات، أجوبة قليلة، بلا تنزيل. يعلّمك ما يطلبه الناس فعلاً.`,
        `**التطبيق المصغر.** كتالوج، سلة، رزنامة. إنه صفحة ويب: يمكن أن يعيش أيضاً على موقعك.`,
        `**تطبيقك أنت.** حين يأتي الناس كل يوم، أو يعملون بلا شبكة، أو يحتاجون إلى وظائف الهاتف. انظر [تطبيقات iOS وأندرويد](${L.mobile}).`,
      ], after: [
        `الثلاثة تكلّم قاعدة البيانات نفسها، بالقواعد نفسها. **لا يُرمى شيء حين تصعد درجة.** وإن انكسرت درجة، بقيت أخرى.`,
        `فاحتفظ بطريق ثانٍ إلى الناس: رقم أو عنوان، تطلبه لسبب وجيه. **صارٍ واحد لا يكفي ميناءً.**`,
      ] },
      { heading: 'سبعة أرقام، مرة في الأسبوع', body: [
        `عدد المشتركين يُرضي الغرور. ولا يقول لك إن كان البوت نافعاً. انظر بدله إلى هذه الأسطر السبعة، صباح الأحد.`,
      ], list: [
        `**بدأت.** لمس شخص زر « أطلب ».`,
        `**اكتملت.** دخلت الطلبية برنامجك.`,
        `**تُركت، وعند أي سؤال.** أنفع رقم. إن توقف الجميع عند « بلديتك؟ »، فالسؤال سيئ.`,
        `**سُلّمت إلى شخص،** مع السبب.`,
        `**لم تُفهم.** اقرأ الجمل واحدة واحدة. إنها أزرارك القادمة.`,
        `**أوقفت.** من قال توقف، وبعد أي رسالة.`,
        `**من أين جاء الناس.** فاتورة، واجهة، قناة: معامل الرابط يقوله.`,
      ], after: [
        `**إن كان رقم لا يغيّر أي قرار، فلا تعدّه.** ولا تعرض أسماء الزبائن على لوحة ينظر إليها المكتب كله.`,
      ] },
      { heading: 'أمسية تجربة مع عشرة زبائن حقيقيين', body: [
        `فريقك يعرف مسبقاً ماذا يكتب. ادعُ عشرة زبائن، بهواتفهم، واتركهم يتصرفون.`,
      ], preOrdered: [
        `**جملة، ثم صمت.** « اطلبوا كما تفعلون دائماً ». لا أحد يساعد.`,
        `**شبكة بطيئة.** في آخر المستودع، حيث تضعف الإشارة.`,
        `**ضغطتان سريعتان على « تأكيد ».** كم طلبية في السجل؟`,
        `**رسالة صوتية** بدل الجواب. ماذا يقول البوت؟`,
        `**كلمة بالدارجة،** بالأبجديتين.`,
        `**صورة غير واضحة،** ثم صورة الملصق الصحيح.`,
        `**زبون غاضب.** بعد كم رسالة يصل شخص؟`,
        `**الخادم متوقف ساعة.** من أُنذر؟ وماذا يصل عند الاستيقاظ؟`,
        `**« توقف ».** لا رسالة بعدها، لا رسالة حقاً.`,
        `**مغادرة.** يُحذف شخص من القائمة، ثم يحاول فتح بوت الفريق.`,
      ], after: [
        `**من يخطئ لم يرتكب ذنباً. الذنب ذنب السؤال.** غيّر الكلمة، ثم أعد مع شخصين آخرين.`,
      ] },
      { heading: 'متى لا يلزم بوت', body: [
        `نفضّل أن نقولها الآن. في هذه الحالات، وفّر جهدك.`,
      ], list: [
        `**زبائنك ليسوا على تيليجرام.** جلبهم إليه مشروع أصعب من البوت.`,
        `**عشرة طلبات في الأسبوع.** شخص لطيف وهاتف أحسن.`,
        `**كل طلب حالة خاصة.** لا شيء يوضع على زر.`,
        `**لا أحد سيتولى المتابعة.** بوت لا أحد خلفه جدار مهذّب.`,
        `**المخزون والأسعار غير صحيحة.** سينشر البوت الخطأ أسرع.`,
        `**إعلان يكفي.** يمكنك فتح قناة بنفسك، هذا المساء، بلا برمجة.`,
        `**بيانات حساسة جداً.** تطبيق المراسلة ليس مكانها.`,
      ], after: [
        `**رسالة مثبّتة مكتوبة جيداً، مع استمارة بسيطة، مشروع جاد.** افعلها، وعُدّ خلال أسبوعين، ثم عد إلى فكرة البوت.`,
      ] },
      { heading: 'كلمات عرض السعر، بلغة واضحة', body: [
        `لمن يهتم بالإعلام الآلي، ولك أنت يوم الاجتماع. تطوير بوت تيليجرام يُختصر في ثلاثة عشر مدخلاً.`,
      ], list: [
        `**BotFather.** البوت الرسمي لإنشاء بوتك. نصيحة: بحساب الشركة.`,
        `**الرمز السري (token).** مفتاح البوت. نصيحة: اسأل أين يُحفظ.`,
        `**Update.** كل ما يصل: رسالة، ضغطة، صورة. نصيحة: لكل واحد رقم، احتفظ به.`,
        `**Webhook و long polling.** طريقتا الاستقبال. نصيحة: أيهما، ومن يراقبها؟`,
        `**لوحة الأزرار المدمجة (inline keyboard).** الأزرار تحت الرسالة. نصيحة: قليلة وقصيرة.`,
        `**Callback data.** ما يحمله الزر. نصيحة: رقم، لا سعر أبداً.`,
        `**الرابط العميق (deep link).** رابط t.me مع معامله. نصيحة: واحد لكل ملصق.`,
        `**التطبيق المصغر و initData.** الصفحة داخل تيليجرام، وبطاقة الهوية التي تقدّمها. نصيحة: يُتحقق منها على الخادم.`,
        `**وضع الخصوصية (privacy mode).** ما يراه البوت في مجموعة. نصيحة: أبقِه إن أمكن.`,
        `**حد الإرسال (rate limit).** السرعة التي لا يجوز تجاوزها. نصيحة: طابور، والمعنيون في أوله.`,
        `**مفتاح عدم التكرار (idempotency key).** الرقم الذي يمنع النسخة الثانية. نصيحة: اطلب العرض العملي، بضغطتين.`,
        `**الطابور (queue).** مهام تُنجز واحدة بعد أخرى، خلف الجواب. نصيحة: ما مصير المهمة التي تفشل؟`,
        `**Python.** لغة ممكنة لبوت تيليجرام، من بين لغات أخرى. نصيحة: اختر ما يستطيع فريقك قراءته.`,
      ] },
      { heading: 'ثماني خطوات، والأولى يلعبها اثنان', body: [
        `لا تاريخ هنا. دليل عند كل خطوة، تراه بعينيك.`,
      ], preOrdered: [
        `**المحادثة على الورق،** يلعبها شخصان بعشرين رسالة حقيقية. أحدهما الزبون، والآخر لا يحق له إلا قول جمل البوت. الدليل: خمس عشرة رسالة من عشرين تصل إلى النهاية بلا غش.`,
        `**حركة واحدة، في الواقع.** الدليل: ثلاثة زبائن يطلبون صنفاً، وتقرأ ذلك في صفحة.`,
        `**السجل.** الدليل: يُوقف البوت وسط طلبية، ثم يُشغَّل، فإذا هي هناك.`,
        `**الضغط المتكرر.** الدليل: خمس ضغطات، طلبية واحدة.`,
        `**تسليم الحديث.** الدليل: تصل سامية المحادثة كاملة، ويصمت البوت.`,
        `**الربط ببرنامجك.** الدليل: صنف نفد من المستودع يختفي من الأزرار.`,
        `**العطل المسموع.** الدليل: يُقطع الخادم من دون إنذار، وتصل الرسالة إلى الشخص المناسب.`,
        `**الافتتاح،** لعشرين زبوناً أولاً. الدليل: الأرقام السبعة للأسبوع الأول.`,
      ], after: [
        `الخطوة الأولى تحتاج إلى طاولة وكرسيين. **إن عجز شخصان عن لعب المحادثة، فسيعجز عنها البرنامج أيضاً.**`,
      ] },
      { heading: 'صفحة ترسلها، نفسها للجميع', body: [
        `ورقة واحدة، والكلمات نفسها لكل شركة. هكذا يمكنك مقارنة الأجوبة.`,
      ], preOrdered: [
        `**من سيكتب إلى البوت،** وكم قالوا نعم من عشرين.`,
        `**الحركة الرئيسية،** في جملة واحدة على لسان زبون.`,
        `**عشرون رسالة حقيقية،** بلا أسماء.`,
        `**أزرار الشاشة الأولى، ثلاثة أو أربعة.**`,
        `**ما لن يفعله البوت،** وإلى من يحيل.`,
        `**اللغات،** ومن يراجع الجمل.`,
        `**الملفات الواردة،** ومكان حفظها.`,
        `**البرنامج المطلوب ربطه،** مع اسم الشخص الذي يعرفه.`,
        `**من يتولى المتابعة،** وفي أي ساعات، وجملة الليل.`,
        `**لبوت الفريق:** أين قائمة الموظفين، ومن يصحّحها يوم المغادرة.`,
        `**التنبيهات:** لمن، ولأي أمر، وكيف تُوقَف.`,
        `**العطل:** من تصله الرسالة، ومن تصله بعده.`,
        `**باسم من** يكون البوت والبرنامج وقاعدة البيانات والحسابات.`,
      ], after: [
        `لكتابة البقية: [دفتر شروط التطبيق](${L.cahier}). وللاختيار بين خدمة موجودة وأداة خاصة بك: [برنامج موجود أو حسب الطلب](${L.choisir}).`,
      ] },
      { heading: 'أفضل الشركات لإنشاء بوت تيليجرام في الجزائر', body: [
        `هذه الصفحة لا ترتّب أحداً. ولنقلها بوضوح: **لم نتحقّق أيّ هذه الشركات سبق أن بنت بوت تيليجرام.** اسألها أنت. وهذه قوائم مع مصادرها، حسب ما تبحث عنه.`,
      ], list: [
        `**بوت مربوط بمخزونك وطلبياتك:** [تطوير البرمجيات حسب الطلب](${L.sm}).`,
        `**بوت يفهم الجمل الحرة:** [شركات الذكاء الاصطناعي](${L.topia}).`,
        `**تطبيق مصغر، ثم تطبيق كامل:** [شركات تطوير التطبيقات](${L.apps}).`,
        `**الدارجة، كتابة وصوتاً:** [أدوات الذكاء الاصطناعي للدارجة الجزائرية](${L.darija}).`,
        `**بوت صغير، وشخص واحد:** [منصات العمل الحر](${L.free}).`,
        `**طريق ثانٍ، برسائل SMS:** [واجهات إرسال SMS](${L.sms}).`,
      ], after: [
        `ثم اطرح هذه الأسئلة السبعة على الجميع، ونحن منهم. **الشركة الجادة تجيب بعرض عملي، لا بصفة جميلة.**`,
      ], ordered: [
        `**« اضغطوا خمس مرات على تأكيد أمامنا. كم طلبية؟ »**`,
        `**« يتوقف الخادم مساء الجمعة. من يعرف، ومتى؟ »**`,
        `**« أين الرمز السري، ومن يستطيع تغييره اليوم؟ »**`,
        `**« يغادر موظف. أرونا الدقيقة التي يسقط فيها دخوله. »**`,
        `**« ماذا يقول البوت أمام جملة لا يفهمها؟ »**`,
        `**« صدّروا لنا الزبائن والطلبيات، الآن. »**`,
        `**« نغيّر الشركة، أو تطبيق المراسلة. ماذا يبقى لنا؟ »**`,
      ] },
      { heading: 'Symloop: البوت، وخصوصاً ما وراءه', body: [
        `Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. تبني برمجيات حسب الطلب، وتطبيقات iOS وأندرويد، ومنصات ويب، وبرمجيات SaaS، وأنظمة ذكاء اصطناعي، منها نماذج خاصة على خوادم العميل أو في أوروبا. **في البوت، ما يُرى ثلاثة أزرار؛ أما العمل ففي قاعدة البيانات والربط والأعطال.** وإن كانت قناة واستمارة تكفيانك، فاحتفظ بهما.`,
        `أربعة أمور تصف طريقة عملها.`,
      ], list: [
        `**نطاق مكتوب قبل البدء:** أي حركات، وأي لغات، وأي برنامج يُربط، ومن يتولى المتابعة، ومن تصله رسالة العطل. وإن كانت نقطة تهمّك، كتصدير السجل مثلاً، فاطلب كتابتها هناك.`,
        `**عرض عملي كل أسبوعين.** احضر مع الشخص الذي يجيب الزبائن اليوم.`,
        `**الشيفرة والحسابات باسم العميل.** وإن أردت قاعدة أخرى، فاطلب أن تُكتب في النطاق.`,
        `**تقييم 5.0 على Clutch،** يُقرأ في مصدره.`,
      ], after: [
        `اطّلع على [تطوير البرمجيات](${L.soft})، ثم [راسلنا](${L.contact}) بثلاثة أشياء: عشرين رسالة حقيقية بلا أسماء، والحركة الرئيسية في جملة، واسم الشخص الذي سيتولى المتابعة.`,
      ] },
      { heading: 'اثنا عشر سؤالاً عن بوت تيليجرام', faq: [
        { q: 'كيف أنشئ بوت تيليجرام؟', a: `افتح @BotFather، وأرسل /newbot، واختر اسماً، واحفظ الرمز السري في مكان آمن. ثم يريك الدرس الرسمي أول بوت يجيب. أما للشركة فالبقية أهم: قاعدة بيانات خاصة بك، ورقم لكل طلبية، وربط ببرنامجك، وشخص يتولى المتابعة.` },
        { q: 'هل تلزم البرمجة؟', a: `لإنشاء بوت بالأداة الرسمية، يقول تيليجرام إنه يلزم قدر من مهارات البرمجة. ولغة Python لغة ممكنة، من بين لغات أخرى. أما القناة فبلا برمجة. وإن كانت طلبياتك تتوقف على البوت، فاسأل نفسك من سيراقبه ويصحّحه بعد سنة.` },
        { q: 'هل يستطيع بوت تيليجرام أن يكتب أولاً؟', a: `ليس إلى غريب. تقول الصفحة التعريفية الرسمية إن على الشخص أن يرسل إليه رسالة أولاً، أو أن يضيفه إلى مجموعة. ومنذ نوفمبر 2026 يستطيع مالك البوت أيضاً دعوة عدد من الأشخاص يصل إلى 10 في المرة الواحدة. أما الزبائن، فحضّر لهم رابطاً ورمز QR على المنضدة وسطراً على الفاتورة. بعد ذلك يستطيع البوت أن ينبّه من وافق، ويجب أن يستطيع التوقف بضغطة.` },
        { q: 'إلى كم شخص يستطيع أن يكتب؟', a: `يذكر تيليجرام نحو 30 رسالة في الثانية للإرسال الجماعي، إلا مع خيار مدفوع. ومع 6000 مشترك يعطي حسابنا 3 دقائق و20 ثانية. والسؤال الجيد سؤال آخر: من تنفعه هذه الرسالة؟ أرسلها إلى هؤلاء أولاً، أو إليهم وحدهم.` },
        { q: 'بوت أم تطبيق مصغر؟', a: `يكفي البوت لأسئلة قليلة: في مثالنا، تأخذ طلبية من صنف واحد 12 تبادلاً بالأزرار. ومع سلة من 14 صنفاً يلزم 90 تبادلاً، والتطبيق المصغر أريح. وهما يتكاملان: البوت يستقبل، والتطبيق المصغر يملأ، وقاعدة البيانات نفسها تحفظ كل شيء.` },
        { q: 'بوت تيليجرام أم واتساب؟', a: `اذهب إلى حيث زبائنك. اسأل عشرين منهم أي تطبيق يفتحون كل أسبوع. القواعد ليست نفسها، ولدينا صفحة عن وكيل واتساب. وإن بنيت جيداً، خدمت قاعدة البيانات والمنطق الاثنين، ولم يتغير إلا الباب.` },
        { q: 'هل يستطيع بوت تيليجرام أخذ الطلبيات؟', a: `نعم، إن كان الكتالوج والمخزون صحيحين. أزرار لصنف أو صنفين، واستمارة لسلة، ونص حر للباقي. ولكل سلة رقم: في مثالنا يعطي 12 زبوناً 12 طلبية بدل 17 حين يتفاعل البوت بعد 3 ثوانٍ.` },
        { q: 'هل يستطيع أن يقبض مبلغاً؟', a: `لتيليجرام صفحة للسلع والخدمات المادية، وأخرى للسلع والخدمات الرقمية: اقرأهما. وللبطاقة المحلية، يفتح البوت صفحة الدفع لدى بنكك أو مزوّدك، خارج المحادثة. ولا يطلب أبداً رقم بطاقة في رسالة.` },
        { q: 'هل يفهم بوت تلجرام بالذكاء الاصطناعي الدارجة؟', a: `يستطيع أن يفهم جزءاً منها، بالأبجديتين. كم؟ يجب قياس ذلك بجملك أنت. اجعله يقترح زراً، لا يؤكد وحده. الأسعار والتواريخ والمخزون من قاعدة بياناتك. وحين لا يعرف، يقول ذلك وينادي شخصاً.` },
        { q: 'هل يمكن وضع بوت في مجموعة؟', a: `نعم. في الأصل يكون في وضع الخصوصية، ولا يستقبل إلا ما يخصّه. وهو محدود بـ 20 رسالة في الدقيقة داخل المجموعة. ليتكلم قليلاً، وليكمل على الخاص. وإن كان يجب أن يقرأ كل شيء، فأخبر الأعضاء.` },
        { q: 'هل هو آمن، وماذا أفعل إن تسرّب الرمز السري؟', a: `الرمز السري يعطي التحكم في البوت. إن تسرّب، فأنشئ رمزاً جديداً مع @BotFather في اليوم نفسه، ثم انظر ماذا أُرسل. وفي الباقي: راجع الحقوق عند كل أمر، وتحقق من بيانات التطبيق المصغر على الخادم، ولا تقبل في المحادثة بطاقة ولا كلمة مرور ولا نتيجة طبية.` },
        { q: 'على ماذا تتوقف الميزانية؟', a: `على عدد الحركات، واللغات، والبرنامج المطلوب ربطه، ووجود تطبيق مصغر أو لا، والذكاء الاصطناعي، وحقوق الفريق، والمراقبة، وتولي شخص للمتابعة. والرقم الذي يُعطى بلا نطاق مكتوب لا يعني شيئاً. فاطلب هذا النطاق، وتكون المحادثة الملعوبة على الورق خطوته الأولى.` },
      ] },
    ],
    pullQuotes: [
      { after: 5, text: 'ملف أرقام لا يكفي للبدء. أعطِ الناس سبباً للمجيء.' },
      { after: 8, text: 'اثنا عشر زبوناً، واثنتا عشرة سلة، واثنا عشر رقماً: ليرنّ الجرس مرتين.' },
      { after: 16, text: 'رأى الزبون رسالته تُرسَل. وأنت لم تستقبلها قط.' },
    ],
    cta: { eyebrow: 'عشرون رسالة، حركة واحدة، شخص واحد', title: 'ماذا يكتب إليك الناس طوال اليوم؟', body: 'انسخ عشرين رسالة حقيقية بلا أسماء، وضع دائرة حول ما يتكرر، وقل لنا من سيتولى المتابعة. Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. نطاق مكتوب قبل البدء، وعرض عملي كل أسبوعين، والشيفرة والحسابات باسمك.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.whatsapp, kind: 'واتساب', name: 'وكيل ذكاء اصطناعي على واتساب للشركات' },
      { href: L.chatbot, kind: 'وثائق', name: 'روبوت محادثة للشركة يذكر مصادره' },
      { href: L.notif, kind: 'تنبيهات', name: 'الإشعارات: أي قناة لأي رسالة' },
      { href: L.portail, kind: 'الجملة', name: 'بوابة الطلب بين الشركات' },
      { href: L.chat, kind: 'مراسلة', name: 'إنشاء تطبيق محادثة' },
      { href: L.roles, kind: 'الدخول', name: 'الأدوار والحقوق وسجل التدقيق' },
    ] },
  },
};

const KEYWORDS = "créer un bot Telegram, bot Telegram, bot Telegram entreprise, créer un chatbot Telegram, développer un bot Telegram, coder un bot Telegram, bot Telegram Python, Telegram Mini App, bot Telegram IA, bot Telegram pour boutique, bot Telegram Algérie, create a Telegram bot, Telegram bot development, Telegram bot development company, Telegram bot for business, Telegram bot Algeria, إنشاء بوت تيليجرام, بوت تلجرام, انشاء بوت تلجرام احترافي, بوت تلجرام بالذكاء الاصطناعي, بوت تيليجرام للشركات, تطبيق مصغر في تيليجرام";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}

export async function getStaticProps({ locale }) {
  return { props: { ...(await serverSideTranslations(locale, ['common'])) } };
}
