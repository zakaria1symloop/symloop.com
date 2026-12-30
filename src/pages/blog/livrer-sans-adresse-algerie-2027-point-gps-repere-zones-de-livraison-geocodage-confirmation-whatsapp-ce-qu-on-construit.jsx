import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/livrer-sans-adresse-algerie-2027-point-gps-repere-zones-de-livraison-geocodage-confirmation-whatsapp-ce-qu-on-construit.mjs';

const SLUG = 'livrer-sans-adresse-algerie-2027-point-gps-repere-zones-de-livraison-geocodage-confirmation-whatsapp-ce-qu-on-construit';
const FIGURES = ['couches', 'adresse', 'situations', 'zones', 'etapes', 'calendrier'];
const DATE = '2026-11-10';

const L = {
  livraison: '/blog/plateforme-livraison-transport-algerie-2027-livreurs-cod-retours/',
  whatsapp: '/blog/agent-ia-whatsapp-entreprise-algerie-2027-architecture-fenetre-24-heures-templates-passage-humain-cout-message/',
  notif: '/blog/notifications-application-algerie-2027-push-sms-whatsapp-boite-in-app-quel-canal-pour-quel-message-pourquoi-elles-n-arrivent-pas-cout-par-envoi/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  pwa: '/blog/pwa-ou-application-native-algerie-2027-quand-application-web-installable-suffit-quand-il-faut-les-stores/',
  prevente: '/blog/prevente-commerciaux-terrain-distributeur-algerie-2027-application-tournee-commande-recouvrement/',
  client: '/blog/un-seul-client-pas-trois-fichier-client-unique-application-algerie-2027-comptoir-whatsapp-boutique-telephone-comme-cle-fusion/',
  stock: '/blog/stock-faux-dans-l-application-algerie-2027-journal-de-mouvements-reservations-inventaire-tournant-multi-depots-hors-ligne-ce-qu-on-construit/',
  commerce: '/blog/gerer-son-commerce-en-algerie-depuis-la-france-2027-caisse-stock-ventes-a-distance/',
  portail: '/blog/portail-de-commande-b2b-grossiste-algerie-2027-detaillants-commandent-eux-memes-prix-credit-heure-limite/',
  dashboard: '/blog/tableau-de-bord-temps-reel-gerant-algerie-2027-evenements-agregats-fraicheur-une-definition-par-chiffre-alertes-whatsapp/',
  annulees: '/blog/commandes-annulees-a-la-livraison-ecommerce-algerie-2026/',
  flotte: '/blog/gestion-flotte-livraison-suivi-gps-algerie-2026/',
  froid: '/blog/chaine-du-froid-algerie-2027-grossiste-pharma-agroalimentaire-sondes-alertes-preuve-de-livraison/',
  cdc: '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/',
  livrer: '/blog/livrer-une-application-sans-la-casser-algerie-2027-demonstration-deux-semaines-recette-a-distance-tests-mise-en-production-retour-arriere/',
  service: '/services/software-engineering/',
};

const CONTENT = {
  fr: {
    kind: 'Adresses · Livraison · Cartes · 2027', title: "« Le livreur ne trouve pas l'adresse » : ce qu'on construit en Algérie en 2027 pour livrer sans numéro de rue, point GPS, repère, zones de livraison, géocodage, confirmation WhatsApp",
    dek: "« Le client a écrit “cité 1014 logements, bâtiment C, en face de la pharmacie”. Le livreur a appelé trois fois, tourné vingt minutes, et la commande suivante est repartie vers la même ligne de texte. » L'adresse introuvable n'est pas un problème de livreur, c'est un problème de construction : une application qui stocke l'adresse comme une ligne de texte dans la commande ne peut ni la trouver, ni la vérifier, ni la réutiliser. Ce guide décrit ce qu'on construit pour livrer là où la rue n'a pas de numéro : un point posé par le client avec sa précision, un repère, une commune depuis une liste, des zones dessinées par le gérant qui décident du tarif et du créneau, une confirmation WhatsApp avant le départ, et le point confirmé à la remise qui sert la fois suivante.",
    publishedAt: 'Novembre 2026', readTime: '13 min de lecture', author: 'Symloop', about: ['Adresses', 'Livraison', 'Géolocalisation', 'Zones de livraison', 'Algérie 2027'],
    intro: [
      "**Réponse courte.** Une adresse n'est pas une ligne de texte, c'est une **fiche** : le texte tel que dicté, une **commune depuis une liste**, un **point** posé sur la carte avec sa **précision**, un **repère** en un mot, et la **source** de chaque champ. Le point du client, posé depuis un navigateur entre des immeubles, est souvent précis à quelques dizaines de mètres ; le point enregistré par le livreur **à la remise** est précis à quelques mètres, et c'est lui qui est gardé pour la fois suivante. Les **zones de livraison** sont des **polygones** dessinés par le gérant ; le point tombe dedans ou non, et le **tarif**, le **créneau** et le **livreur** en découlent à la commande, pas en fin de tournée. Avant le départ, un **message WhatsApp** avec le plan et le repère remplace les trois appels ; on n'appelle que si la réponse est « non ». Le géocodage aide quand le texte est géocodable, il ne décide jamais ; et les services publics gratuits ont des règles d'usage qu'il faut respecter en mettant les résultats en cache. Six semaines, dont la première sans code.",
      "Ce guide s'adresse au gérant d'une boutique en ligne ou d'un grossiste dont les livreurs perdent une heure par jour à chercher, au fondateur installé en France dont les clients à Alger reçoivent trois appels avant chaque colis, et au responsable logistique qui veut un tarif par zone sans que les employés l'estiment à l'oreille. Il ne redit pas comment une plateforme de livraison gère les livreurs, le paiement à la réception et les retours, décrit dans [le guide sur la plateforme de livraison](" + L.livraison + "), ni comment on suit une flotte en continu, décrit dans [le guide sur le suivi GPS d'une flotte](" + L.flotte + ") ; il décrit ce qui se construit autour de l'adresse elle-même, et il prolonge [notre page sur l'ingénierie logicielle](" + L.service + ").",
    ],
    sections: [
      { heading: 'Livrer sans adresse, en cinq couches', body: [
        "Le texte « en face de la pharmacie » n'est pas le problème ; c'est même l'information la plus utile pour le livreur une fois sur place. Le problème est que c'est la seule information, et qu'elle vit dans la commande. Cinq couches la complètent sans la remplacer.",
      ], visual: 'couches', after: [
        "**Saisie.** Le texte tel que dicté, la commune depuis une liste, un point posé sur la carte par le client, depuis le site ou l'application, ou par l'employé qui prend la commande au téléphone en demandant « c'est où exactement ? », et un repère en un mot. Le navigateur ne donne la position que sur une page en HTTPS et après accord du client ; on lui demande au moment où ça l'aide, pas à l'ouverture du site. **Géocodage et codes.** Quand le texte contient une rue connue, un service de géocodage propose un point, que le client confirme ; dans l'autre sens, un point donne toujours sa commune. Un code court est dérivé du point, et il tient en quelques caractères quand on lui ajoute le nom de la ville. Les résultats sont mis en cache ; un service public gratuit comme celui d'OpenStreetMap interdit l'autocomplétion et limite le débit, et ce n'est pas une option.",
        "**Fiche adresse.** Une table d'adresses, pas un champ dans la commande : texte, point et précision, repère, zone calculée, source et date de chaque champ. Le point confirmé à la remise remplace le point du client ; une adresse par client, réutilisable, rattachée à la fiche client unique décrite dans [le guide sur le fichier client](" + L.client + "). **Zones et dispatch.** Des polygones dessinés par le gérant ; un point dans un polygone reçoit le tarif, le créneau et les livreurs de la zone ; hors de tout polygone, l'application propose un point relais ou un transporteur. **Confirmation.** Un message WhatsApp avec le plan et le repère avant le départ, selon les règles de fenêtre et de modèles décrites dans [le guide sur l'agent WhatsApp](" + L.whatsapp + ") ; la position du livreur est partagée pendant le créneau ; à la remise, le point précis et une photo. La confirmation remplace les appels, et nourrit la fiche.",
      ] },
      { heading: "Une adresse de livraison, telle qu'on la stocke vraiment", body: [
        "La figure montre une seule adresse, avec son plan et sa fiche. Tout ce qui y est écrit a une source, et deux points cohabitent jusqu'à la remise.",
      ], visual: 'adresse', after: [
        "Le point posé par le client est précis à 35 mètres. Ce n'est pas une anomalie : sous un ciel dégagé, un téléphone se situe typiquement à moins de cinq mètres, et la précision se dégrade entre des immeubles, sous des arbres ou depuis l'intérieur ; une position prise depuis un navigateur sur un ordinateur de bureau peut être à des centaines de mètres, parce qu'elle vient du réseau et pas d'un GPS. C'est pour cela que la précision est stockée avec le point : sous un seuil écrit, l'application demande un repère ; au-dessus, elle ne s'en contente pas et attend la remise.",
        "Le point enregistré par le livreur au moment où il remet le colis est précis à 6 mètres et se trouve 42 mètres plus loin que celui du client. C'est lui qui est gardé, avec le repère confirmé en un mot, et c'est de lui que partira le prochain livreur. Le code court est dérivé du point, pas saisi ; dix caractères décrivent une cellule d'environ quatorze mètres de côté, et la forme courte, quatre caractères de moins et le nom de la ville, se dicte au téléphone. Les coordonnées de la figure sont un exemple construit.",
      ] },
      { heading: "Six situations réelles, et ce que l'application fait", body: [
        "Les six situations qu'on retrouve dans presque toutes les applications de livraison qu'on reprend, et la construction qui les règle.",
      ], visual: 'situations', after: [
        "Les deux premières se règlent par le point et sa précision ; aucun géocodeur ne trouve une cité par son nombre de logements, et un livreur qui tourne est un point imprécis dont personne n'a stocké la précision. La troisième se règle en refusant le texte là où une liste ou un polygone suffit : la commune vient d'une liste, et le quartier est une zone dessinée, ce qui rend possibles les statistiques par quartier que le gérant demande. La quatrième se règle à la commande, pas en fin de tournée. Les deux dernières se règlent par la confirmation WhatsApp, avant le départ et à chaque nouvelle commande, selon les règles de canal décrites dans [le guide sur les notifications](" + L.notif + "). Aucune ne se règle par un livreur qui connaît mieux la ville.",
      ] },
      { heading: 'Les zones de livraison dessinées, et ce qui en découle', body: [
        "Le tarif de livraison « selon la zone » est, dans la plupart des applications qu'on reprend, estimé par l'employé à la commande, et contesté par le client à la porte. La construction qui règle cela tient en un mot : polygone.",
      ], visual: 'zones', after: [
        "Le gérant dessine les zones dans l'application, à la souris ou au doigt, et leur attache un tarif, des créneaux et des livreurs. À la commande, l'application teste dans quel polygone tombe le point ; la commande 1 tombe dans la zone A et reçoit le tarif, le créneau et les livreurs de A ; les commandes 2 et 3 dans la zone B ; la commande 4 ne tombe dans aucun polygone, et l'application propose un point relais ou un transporteur au lieu d'accepter puis d'échouer. Le test « point dans polygone » est une opération standard des bases de données géographiques, et il se fait en quelques millisecondes.",
        "Changer un tarif, c'est redessiner un polygone, pas rééduquer les employés. Les zones servent aussi à ordonner la tournée par proximité, à calculer le taux de premières livraisons réussies par zone sur le tableau de bord du gérant, selon [le guide sur le tableau de bord temps réel](" + L.dashboard + "), et à décider quels créneaux proposer à un client de la zone C, qui n'est livrée que le jeudi. Montants et délais de la figure sont un exemple construit.",
      ] },
      { heading: 'De la commande à la porte, en six étapes', body: [
        "Ce qui se passe pour une commande, dans l'ordre, et à quel moment chaque décision est prise.",
      ], visual: 'etapes', after: [
        "**Poser le point**, par le client sur la carte ou par l'employé au téléphone, avec sa précision. **Compléter** : commune depuis la liste, repère en un mot, texte tel que dicté. **Résoudre la zone** : le point tombe dans un polygone ou non, et le tarif et le créneau sont affichés au client avant qu'il valide ; hors zone, un point relais est proposé. **Confirmer** par WhatsApp avec le plan et le repère ; on n'appelle que si la réponse est « non ». **Livrer** : tournée ordonnée, position du livreur partagée pendant le créneau, repère à l'écran du livreur. **Enregistrer la remise** : point précis, photo, heure ; la fiche adresse est mise à jour.",
        "L'application du livreur fait la cinquième et la sixième étape sans réseau, selon [le guide sur le hors ligne](" + L.horsligne + "), et c'est l'un des cas où une application native se justifie, pour le GPS continu et la photo horodatée, selon [le guide PWA ou native](" + L.pwa + "). Le paiement à la réception et les retours, qui commencent à la sixième étape, sont décrits dans [le guide sur la plateforme de livraison](" + L.livraison + ").",
      ] },
      { heading: 'Vu ailleurs : la précision du GPS, les codes courts et les règles des géocodeurs, et ce qui se transpose', body: [
        "Trois faits se transposent tels quels. **La précision du GPS** : les téléphones se situent typiquement à moins de cinq mètres sous un ciel dégagé, selon le site officiel du système GPS américain, et moins bien près des bâtiments ; ce qui se transpose, c'est de stocker la précision avec le point et de ne jamais traiter un point comme exact. **Les codes courts** : le système ouvert des codes de localisation de Google décrit une cellule d'environ quatorze mètres de côté avec dix caractères, fonctionne hors ligne, et se raccourcit avec le nom d'une ville ; ce qui se transpose, c'est un code dérivé du point, lisible au téléphone, jamais saisi à la main. **Les règles des géocodeurs publics** : le service de la fondation OpenStreetMap impose au plus une requête par seconde, interdit l'autocomplétion et exige la mise en cache et l'attribution ; ce qui se transpose, c'est un proxy avec cache dans votre application, ou un service payant dimensionné pour votre volume.",
        "Ce que ces sources ne disent pas : vos polygones, vos tarifs, votre seuil de précision et qui confirme ; la première semaine du projet y répond, et c'est le gérant qui dessine et signe.",
      ] },
      { heading: "Les règles d'une adresse qui se trouve", body: [
        "Six règles, écrites la première semaine. **Le point vaut plus que le texte**, et le texte reste pour le livreur sur place. **La précision est stockée** avec chaque point, et un seuil déclenche la demande de repère. **La commune vient d'une liste**, le quartier d'un polygone, jamais d'un texte tapé. **Le tarif et le créneau découlent du polygone** à la commande. **La confirmation précède le départ**, par message, et l'appel n'est que le repli. **Le point de la remise remplace le point du client**, et la fiche adresse survit à la commande.",
        "Et une règle de méthode : les adresses existantes sont reprises comme du texte à géocoder et à confirmer à la prochaine commande, jamais comme des points qu'on fait semblant de connaître ; la reprise suit la logique décrite dans [le guide sur le fichier client](" + L.client + ").",
      ] },
      { heading: "Six entreprises, et l'adresse qui manquait", body: [
        "Six situations composées à partir de projets que nous rencontrons ; les noms sont génériques et les chiffres sont des exemples.",
      ], list: [
        "**Une boutique en ligne à Alger, soixante colis par jour.** Un colis sur quatre demandait au moins deux appels. La construction : point posé par le client à la commande, message WhatsApp avec plan et repère avant départ, appel seulement si « non ». Les appels par livraison ont baissé dès le premier mois ; les annulations à la porte, décrites dans [le guide sur les commandes annulées](" + L.annulees + "), aussi.",
        "**Un grossiste alimentaire à Sétif, trois cents points de vente.** Les détaillants commandaient depuis le portail avec des adresses en texte libre, et les tournées se faisaient de mémoire. La construction : une fiche adresse par point de vente, point confirmé à la première livraison, tournées ordonnées par proximité ; le portail est décrit dans [le guide sur le portail B2B](" + L.portail + ").",
        "**Un fondateur à Marseille, boutique de cosmétiques livrant Alger et Blida.** Le tarif de livraison était estimé par l'employé. La construction : trois polygones dessinés par le fondateur depuis la France, tarif et créneau affichés avant validation, hors zone proposé en point relais ; la gestion à distance suit [le guide sur le commerce depuis la France](" + L.commerce + ").",
        "**Un distributeur pharmaceutique à Oran, chaîne du froid.** La preuve de livraison exigeait l'heure et le lieu exacts. La construction : point précis et photo à la remise, signés par le livreur, rattachés au bon ; le cas est proche de [le guide sur la chaîne du froid](" + L.froid + ").",
        "**Une entreprise de prévente à Constantine, douze commerciaux.** Les points de vente étaient notés par leurs noms, et un nouveau commercial mettait un mois à les retrouver. La construction : fiche adresse par point de vente avec point et repère, tournée affichée sur la carte ; la prévente est décrite dans [le guide sur la prévente terrain](" + L.prevente + ").",
        "**Un service de livraison de repas à Annaba.** La zone de livraison était « le centre », et chaque livreur en avait sa définition. La construction : un polygone dessiné par le gérant, créneaux par zone, hors zone refusé à la commande avec un message clair ; le taux de premières livraisons réussies est suivi par zone.",
      ] },
      { heading: 'Le calendrier 2027', body: [
        "Six semaines pour une entreprise qui livre déjà ; la première semaine se passe sans code.",
      ], visual: 'calendrier', after: [
        "**Semaine 1, zones et règles** : polygones dessinés par le gérant, tarifs et créneaux par zone, seuil de précision, liste des communes, qui confirme et comment ; signés. **Semaine 2, fiche adresse** : table d'adresses avec point, précision, repère, source et date ; adresses existantes reprises comme texte à géocoder et à confirmer. **Semaine 3, saisie et carte** : point posé par le client sur le site et l'application, par l'employé au téléphone ; commune depuis la liste ; code court dérivé.",
        "**Semaine 4, zones et dispatch** : point dans le polygone, tarif et créneau à la commande, hors zone proposé, tournée ordonnée. **Semaine 5, confirmation et remise** : message WhatsApp avant départ, position partagée, point et photo à la remise, fiche mise à jour. **Semaine 6, mesure** : taux de premières livraisons réussies par zone, écart moyen entre le point du client et le point de la remise, appels par livraison. Chaque semaine se termine par une démonstration, selon [le guide sur la livraison sans casse](" + L.livrer + ").",
      ] },
      { heading: 'Ce qui fait échouer une adresse', body: [
        "Cinq causes, vues dans des applications qu'on reprend. **L'adresse dans la commande** : elle meurt avec elle, et la deuxième livraison repart de zéro. **Le point sans précision** : un point posé depuis un bureau est traité comme exact, et le livreur tourne. **Le quartier en texte libre** : trois orthographes, aucune statistique, aucun tarif par zone possible. **La demande de position à l'ouverture du site** : le client refuse, et on n'a plus jamais de point. **L'autocomplétion sur un service gratuit** : le service coupe l'accès, et la saisie d'adresse tombe en panne un samedi.",
        "Et une cause de méthode : laisser les zones et les tarifs « à définir plus tard ». Ils conditionnent la fiche adresse, le dispatch et la mesure ; la première semaine est faite pour les dessiner.",
      ] },
      { heading: 'Questions fréquentes', body: [
        "Les questions que posent les gérants et les fondateurs quand ils nous décrivent des livreurs qui ne trouvent pas.",
      ], faq: [
        { q: "Comment livrer quand la rue n'a pas de numéro ?", a: "En stockant une fiche adresse plutôt qu'une ligne de texte : le texte tel que dicté, la commune depuis une liste, un point posé sur la carte par le client ou l'employé avec sa précision, un repère en un mot. Le texte et le repère servent au livreur sur place ; le point sert à la zone, au tarif et à la tournée ; et le point enregistré à la remise remplace celui du client pour la fois suivante." },
        { q: "Le point GPS du client est-il fiable ?", a: "Pas toujours, et c'est pour cela que sa précision est stockée avec lui. Sous un ciel dégagé, un téléphone se situe typiquement à moins de cinq mètres ; entre des immeubles, depuis l'intérieur ou depuis un ordinateur de bureau, l'erreur peut atteindre des dizaines ou des centaines de mètres. Sous un seuil écrit, l'application demande un repère ; la remise corrige le point." },
        { q: "À quoi sert le géocodage si les adresses ne sont pas standardisées ?", a: "Il aide quand le texte contient une rue ou un lieu connus, en proposant un point que le client confirme, et il donne toujours la commune d'un point. Il ne décide jamais seul. Les services publics gratuits ont des règles d'usage strictes, une requête par seconde au plus, pas d'autocomplétion, mise en cache et attribution obligatoires ; l'application passe par un proxy avec cache, ou par un service payant dimensionné pour son volume." },
        { q: "Comment fixer le tarif de livraison par zone sans discussion ?", a: "En dessinant les zones comme des polygones dans l'application et en leur attachant un tarif, des créneaux et des livreurs. À la commande, l'application teste dans quel polygone tombe le point et affiche le tarif et le créneau avant validation ; hors de tout polygone, elle propose un point relais ou un transporteur. Changer un tarif, c'est redessiner un polygone." },
        { q: "Comment éviter les trois appels avant la porte ?", a: "Par une confirmation WhatsApp avant le départ : le plan, le repère et le créneau, et une question fermée. On n'appelle que si la réponse est « non » ou si elle ne vient pas. Pendant le créneau, la position du livreur est partagée. À chaque nouvelle commande, l'adresse connue est confirmée en un mot, et une nouvelle fiche est créée si le client a déménagé." },
        { q: "Faut-il une application native pour le livreur ?", a: "Souvent oui pour le livreur, parce qu'il lui faut un GPS continu, une photo horodatée et un fonctionnement sans réseau toute la journée ; le client, lui, pose son point depuis le site ou une application web installable. Le détail du choix est dans notre guide PWA ou native." },
        { q: "Combien de temps pour mettre cela en place ?", a: "Six semaines dans le calendrier type : une pour dessiner les zones et écrire les règles, une pour la fiche adresse, une pour la saisie et la carte, une pour les zones et le dispatch, une pour la confirmation et la remise, une pour la mesure. Le délai dépend du nombre de zones et de l'état des adresses existantes." },
      ] },
    ],
    pullQuotes: [
      { after: 1, text: "Une adresse n'est pas une ligne de texte : c'est un texte, un point, sa précision, un repère, une zone, et la trace de qui l'a confirmée." },
      { after: 3, text: "Le tarif, le créneau et le livreur ne sont pas tapés à la commande : ils découlent du point et du polygone dans lequel il tombe." },
    ],
    cta: { eyebrow: 'Envoyez-nous un export de vos commandes livrées, nous mesurons les adresses introuvables', title: "Gérant en Algérie ou fondateur en France : nous construisons la livraison sans adresse, point, repère, zones dessinées, confirmation WhatsApp et remise géolocalisée", body: "Symloop construit et reprend des applications en production pour les entreprises en Algérie et les fondateurs installés en France : fiche adresse avec point, précision, repère et source, commune depuis une liste, géocodage avec cache, code court dérivé, zones de livraison dessinées par le gérant avec tarif et créneaux, dispatch par polygone et tournée ordonnée, confirmation WhatsApp avant départ, position partagée, point et photo à la remise, application livreur hors ligne, mesure par zone. Code et polygones dans votre dépôt ; une démonstration toutes les deux semaines." },
    related: { label: 'À lire aussi', items: [
      { href: '/liste-69-wilayas-algerie-codes-excel-json/', kind: 'Données', name: 'Liste des 69 wilayas : codes, Excel et JSON' },
      { href: '/code-postal-algerie-wilayas-communes-liste-excel-json/', kind: 'Données', name: 'Codes postaux des 69 wilayas et de leurs communes' },
      { href: '/liste-communes-algerie-par-wilaya-excel-json/', kind: 'Données', name: 'Les 1 541 communes par wilaya : Excel et JSON' },
      { href: '/blog/creer-une-carte-interactive-algerie-2027-logiciel-sig-cartographie-site-web-application/', kind: '2027', name: 'Créer une carte interactive : la question avant les piquets' },
      { href: L.livraison, kind: '2027', name: 'Plateforme de livraison : livreurs, COD, retours' },
      { href: L.whatsapp, kind: '2027', name: 'Agent WhatsApp : fenêtre 24 h, templates, passage humain' },
      { href: L.client, kind: '2027', name: 'Un seul client, pas trois : fichier client unique' },
      { href: L.stock, kind: '2027', name: 'Stock faux dans l’application : journal de mouvements' },
    ] },
  },
  en: {
    kind: 'Addresses · Delivery · Maps · 2027', title: "“The courier cannot find the address”: what gets built in Algeria in 2027 to deliver without a street number, GPS point, landmark, delivery zones, geocoding, WhatsApp confirmation",
    dek: "“The customer wrote ‘cité 1014 logements, building C, opposite the pharmacy’. The courier called three times, circled for twenty minutes, and the next order went back to the same line of text.” An address that cannot be found is not a courier problem, it is a construction problem: an application that stores the address as a line of text in the order can neither find it, nor check it, nor reuse it. This guide describes what gets built to deliver where the street has no number: a point placed by the customer with its accuracy, a landmark, a commune from a list, zones drawn by the manager that decide the fee and the window, a WhatsApp confirmation before departure, and the point confirmed at hand-over that serves next time.",
    publishedAt: 'November 2026', readTime: '13 min read', author: 'Symloop', about: ['Addresses', 'Delivery', 'Geolocation', 'Delivery zones', 'Algeria 2027'],
    intro: [
      "**Short answer.** An address is not a line of text, it is a **record**: the text as dictated, a **commune from a list**, a **point** placed on the map with its **accuracy**, a one-word **landmark**, and the **source** of every field. The customer's point, placed from a browser between buildings, is often accurate to a few dozen metres; the point recorded by the courier **at hand-over** is accurate to a few metres, and that is the one kept for next time. **Delivery zones** are **polygons** drawn by the manager; the point falls inside or not, and the **fee**, the **window** and the **courier** follow at order time, not at the end of the round. Before departure, a **WhatsApp message** with the map and the landmark replaces the three calls; you only call if the answer is “no”. Geocoding helps when the text is geocodable, it never decides; and free public services have usage rules you must respect by caching results. Six weeks, the first without code.",
      "This guide is for the manager of an online shop or a wholesaler whose couriers lose an hour a day searching, the founder settled in France whose customers in Algiers get three calls before every parcel, and the logistics lead who wants a fee per zone without staff guessing it. It does not repeat how a delivery platform handles couriers, cash on delivery and returns, described in [the delivery platform guide](" + L.livraison + "), nor how a fleet is tracked continuously, described in [the fleet GPS tracking guide](" + L.flotte + "); it describes what gets built around the address itself, and it extends [our software engineering page](" + L.service + ").",
    ],
    sections: [
      { heading: 'Delivering without an address, in five layers', body: [
        "The text “opposite the pharmacy” is not the problem; it is even the most useful information for the courier once on site. The problem is that it is the only information, and that it lives in the order. Five layers complete it without replacing it.",
      ], visual: 'couches', after: [
        "**Capture.** The text as dictated, the commune from a list, a point placed on the map by the customer, from the site or the app, or by the employee taking the order on the phone and asking “where exactly?”, and a one-word landmark. The browser only gives the position on an HTTPS page and after the customer agrees; you ask at the moment it helps them, not when the site opens. **Geocoding and codes.** When the text contains a known street, a geocoding service proposes a point, which the customer confirms; the other way, a point always gives its commune. A short code is derived from the point, and it fits in a few characters once the city name is added. Results are cached; a free public service like OpenStreetMap's forbids autocomplete and limits the rate, and that is not optional.",
        "**Address record.** An address table, not a field in the order: text, point and accuracy, landmark, computed zone, source and date of every field. The point confirmed at hand-over replaces the customer's point; one address per customer, reusable, attached to the single customer record described in [the customer file guide](" + L.client + "). **Zones and dispatch.** Polygons drawn by the manager; a point inside a polygon gets the zone's fee, window and couriers; outside every polygon, the application proposes a pick-up point or a carrier. **Confirmation.** A WhatsApp message with the map and landmark before departure, following the window and template rules described in [the WhatsApp agent guide](" + L.whatsapp + "); the courier's position is shared during the window; at hand-over, the precise point and a photo. Confirmation replaces the calls, and feeds the record.",
      ] },
      { heading: 'A delivery address, as it is really stored', body: [
        "The figure shows a single address, with its map and its record. Everything written there has a source, and two points coexist until hand-over.",
      ], visual: 'adresse', after: [
        "The point placed by the customer is accurate to 35 metres. That is not an anomaly: under open sky, a phone typically locates itself within five metres, and accuracy degrades between buildings, under trees or indoors; a position taken from a browser on a desktop computer can be hundreds of metres off, because it comes from the network and not from a GPS. That is why accuracy is stored with the point: below a written threshold, the application asks for a landmark; above it, it does not settle for the point and waits for hand-over.",
        "The point recorded by the courier at the moment of handing over the parcel is accurate to 6 metres and lies 42 metres from the customer's. That one is kept, with the landmark confirmed in one word, and the next courier starts from it. The short code is derived from the point, not typed; ten characters describe a cell of roughly fourteen metres a side, and the short form, four characters fewer plus the city name, can be dictated over the phone. The coordinates in the figure are a constructed example.",
      ] },
      { heading: 'Six real situations, and what the application does', body: [
        "The six situations found in almost every delivery application we take over, and the construction that settles them.",
      ], visual: 'situations', after: [
        "The first two are settled by the point and its accuracy; no geocoder finds a housing estate by its number of flats, and a circling courier is an imprecise point whose accuracy nobody stored. The third is settled by refusing text where a list or a polygon will do: the commune comes from a list, and the district is a drawn zone, which makes the per-district statistics the manager asks for possible. The fourth is settled at order time, not at the end of the round. The last two are settled by the WhatsApp confirmation, before departure and at every new order, following the channel rules described in [the notifications guide](" + L.notif + "). None is settled by a courier who knows the city better.",
      ] },
      { heading: 'Delivery zones drawn on the map, and what follows', body: [
        "The delivery fee “by zone” is, in most applications we take over, estimated by the employee at order time and disputed by the customer at the door. The construction that settles this fits in one word: polygon.",
      ], visual: 'zones', after: [
        "The manager draws the zones in the application, with a mouse or a finger, and attaches a fee, windows and couriers to each. At order time, the application tests which polygon the point falls in; order 1 falls in zone A and gets A's fee, window and couriers; orders 2 and 3 in zone B; order 4 falls in no polygon, and the application proposes a pick-up point or a carrier instead of accepting and then failing. The point-in-polygon test is a standard operation of geographic databases, and it takes a few milliseconds.",
        "Changing a fee means redrawing a polygon, not retraining staff. Zones also serve to order the round by proximity, to compute the first-attempt delivery rate per zone on the manager's dashboard, following [the real-time dashboard guide](" + L.dashboard + "), and to decide which windows to offer a customer in zone C, which is only served on Thursdays. Amounts and delays in the figure are a constructed example.",
      ] },
      { heading: 'From order to door, in six steps', body: [
        "What happens to an order, in order, and when each decision is taken.",
      ], visual: 'etapes', after: [
        "**Place the point**, by the customer on the map or by the employee on the phone, with its accuracy. **Complete**: commune from the list, one-word landmark, text as dictated. **Resolve the zone**: the point falls in a polygon or not, and the fee and window are shown to the customer before they confirm; out of zone, a pick-up point is proposed. **Confirm** by WhatsApp with the map and landmark; you only call if the answer is “no”. **Deliver**: ordered round, courier position shared during the window, landmark on the courier's screen. **Record hand-over**: precise point, photo, time; the address record is updated.",
        "The courier's app does the fifth and sixth step without network, following [the offline guide](" + L.horsligne + "), and this is one of the cases where a native app is justified, for continuous GPS and timestamped photos, following [the PWA or native guide](" + L.pwa + "). Cash on delivery and returns, which start at the sixth step, are described in [the delivery platform guide](" + L.livraison + ").",
      ] },
      { heading: 'Seen elsewhere: GPS accuracy, short codes and geocoder rules, and what carries over', body: [
        "Three facts carry over as they are. **GPS accuracy**: phones typically locate themselves within five metres under open sky, according to the official site of the US GPS system, and less well near buildings; what carries over is storing accuracy with the point and never treating a point as exact. **Short codes**: Google's open location code system describes a cell of roughly fourteen metres a side with ten characters, works offline, and shortens with a city name; what carries over is a code derived from the point, readable over the phone, never typed by hand. **Public geocoder rules**: the OpenStreetMap Foundation's service allows at most one request per second, forbids autocomplete and requires caching and attribution; what carries over is a caching proxy in your application, or a paid service sized for your volume.",
        "What those sources do not say: your polygons, your fees, your accuracy threshold and who confirms; the project's first week answers that, and the manager draws and signs.",
      ] },
      { heading: 'The rules of an address that gets found', body: [
        "Six rules, written in the first week. **The point is worth more than the text**, and the text stays for the courier on site. **Accuracy is stored** with every point, and a threshold triggers the landmark request. **The commune comes from a list**, the district from a polygon, never from typed text. **The fee and window follow from the polygon** at order time. **Confirmation precedes departure**, by message, and the call is only the fallback. **The hand-over point replaces the customer's point**, and the address record outlives the order.",
        "And one rule of method: existing addresses are taken over as text to geocode and to confirm at the next order, never as points you pretend to know; the take-over follows the logic described in [the customer file guide](" + L.client + ").",
      ] },
      { heading: 'Six companies, and the address that was missing', body: [
        "Six situations composed from projects we meet; the names are generic and the figures are examples.",
      ], list: [
        "**An online shop in Algiers, sixty parcels a day.** One parcel in four needed at least two calls. The construction: point placed by the customer at order, WhatsApp message with map and landmark before departure, call only if “no”. Calls per delivery fell in the first month; cancellations at the door, described in [the cancelled orders guide](" + L.annulees + "), too.",
        "**A food wholesaler in Sétif, three hundred outlets.** Retailers ordered from the portal with free-text addresses, and rounds were done from memory. The construction: one address record per outlet, point confirmed at the first delivery, rounds ordered by proximity; the portal is described in [the B2B portal guide](" + L.portail + ").",
        "**A founder in Marseille, cosmetics shop delivering Algiers and Blida.** The delivery fee was estimated by the employee. The construction: three polygons drawn by the founder from France, fee and window shown before confirmation, out of zone proposed as pick-up; remote management follows [the shop from France guide](" + L.commerce + ").",
        "**A pharmaceutical distributor in Oran, cold chain.** Proof of delivery required the exact time and place. The construction: precise point and photo at hand-over, signed by the courier, attached to the note; the case is close to [the cold chain guide](" + L.froid + ").",
        "**A pre-sales company in Constantine, twelve reps.** Outlets were recorded by name, and a new rep took a month to find them. The construction: address record per outlet with point and landmark, round shown on the map; pre-sales is described in [the field pre-sales guide](" + L.prevente + ").",
        "**A meal delivery service in Annaba.** The delivery zone was “the centre”, and every courier had their own definition. The construction: one polygon drawn by the manager, windows per zone, out of zone refused at order time with a clear message; the first-attempt delivery rate is tracked per zone.",
      ] },
      { heading: 'The 2027 calendar', body: [
        "Six weeks for a company that already delivers; the first week passes without code.",
      ], visual: 'calendrier', after: [
        "**Week 1, zones and rules**: polygons drawn by the manager, fees and windows per zone, accuracy threshold, commune list, who confirms and how; signed. **Week 2, address record**: address table with point, accuracy, landmark, source and date; existing addresses taken over as text to geocode and confirm. **Week 3, capture and map**: point placed by the customer on site and app, by the employee on the phone; commune from the list; derived short code.",
        "**Week 4, zones and dispatch**: point in polygon, fee and window at order time, out of zone proposed, ordered round. **Week 5, confirmation and hand-over**: WhatsApp message before departure, shared position, point and photo at hand-over, record updated. **Week 6, measurement**: first-attempt delivery rate per zone, mean gap between customer point and hand-over point, calls per delivery. Every week ends with a demo, following [the delivery without breakage guide](" + L.livrer + ").",
      ] },
      { heading: 'What makes an address fail', body: [
        "Five causes, seen in applications we take over. **The address in the order**: it dies with it, and the second delivery starts from scratch. **The point without accuracy**: a point placed from an office is treated as exact, and the courier circles. **The district as free text**: three spellings, no statistics, no fee per zone possible. **Asking for position when the site opens**: the customer refuses, and you never get a point again. **Autocomplete on a free service**: the service cuts access, and address entry breaks on a Saturday.",
        "And one cause of method: leaving zones and fees “to define later”. They condition the address record, dispatch and measurement; the first week exists to draw them.",
      ] },
      { heading: 'Frequently asked questions', body: [
        "The questions managers and founders ask when they describe couriers who cannot find the door.",
      ], faq: [
        { q: "How do you deliver when the street has no number?", a: "By storing an address record rather than a line of text: the text as dictated, the commune from a list, a point placed on the map by the customer or the employee with its accuracy, a one-word landmark. Text and landmark serve the courier on site; the point serves the zone, the fee and the round; and the point recorded at hand-over replaces the customer's for next time." },
        { q: "Is the customer's GPS point reliable?", a: "Not always, which is why its accuracy is stored with it. Under open sky, a phone typically locates itself within five metres; between buildings, indoors or from a desktop computer, the error can reach tens or hundreds of metres. Below a written threshold, the application asks for a landmark; hand-over corrects the point." },
        { q: "What is geocoding for if addresses are not standardised?", a: "It helps when the text contains a known street or place, by proposing a point the customer confirms, and it always gives a point's commune. It never decides alone. Free public services have strict usage rules, at most one request per second, no autocomplete, mandatory caching and attribution; the application goes through a caching proxy, or a paid service sized for its volume." },
        { q: "How do you set the delivery fee per zone without argument?", a: "By drawing zones as polygons in the application and attaching a fee, windows and couriers to each. At order time, the application tests which polygon the point falls in and shows the fee and window before confirmation; outside every polygon, it proposes a pick-up point or a carrier. Changing a fee means redrawing a polygon." },
        { q: "How do you avoid the three calls before the door?", a: "With a WhatsApp confirmation before departure: the map, the landmark and the window, and a closed question. You only call if the answer is “no” or does not come. During the window, the courier's position is shared. At every new order, the known address is confirmed in one word, and a new record is created if the customer has moved." },
        { q: "Does the courier need a native app?", a: "Often yes for the courier, because they need continuous GPS, a timestamped photo and all-day operation without network; the customer places their point from the site or an installable web app. The detail of the choice is in our PWA or native guide." },
        { q: "How long does it take to set this up?", a: "Six weeks in the typical calendar: one to draw the zones and write the rules, one for the address record, one for capture and map, one for zones and dispatch, one for confirmation and hand-over, one for measurement. The duration depends on the number of zones and the state of existing addresses." },
      ] },
    ],
    pullQuotes: [
      { after: 1, text: "An address is not a line of text: it is a text, a point, its accuracy, a landmark, a zone, and the trace of who confirmed it." },
      { after: 3, text: "The fee, the window and the courier are not typed at order time: they follow from the point and the polygon it falls in." },
    ],
    cta: { eyebrow: 'Send us an export of your delivered orders, we measure the unfindable addresses', title: 'Manager in Algeria or founder in France: we build delivery without an address, point, landmark, drawn zones, WhatsApp confirmation and geolocated hand-over', body: 'Symloop builds and takes over applications in production for companies in Algeria and founders settled in France: address record with point, accuracy, landmark and source, commune from a list, geocoding with cache, derived short code, delivery zones drawn by the manager with fee and windows, dispatch by polygon and ordered round, WhatsApp confirmation before departure, shared position, point and photo at hand-over, offline courier app, measurement per zone. Code and polygons in your repository; a demo every two weeks.' },
    related: { label: 'Read next', items: [
      { href: '/liste-69-wilayas-algerie-codes-excel-json/', kind: 'Data', name: 'List of the 69 wilayas: codes, Excel and JSON' },
      { href: '/code-postal-algerie-wilayas-communes-liste-excel-json/', kind: 'Data', name: 'Postal codes of the 69 wilayas and their communes' },
      { href: '/liste-communes-algerie-par-wilaya-excel-json/', kind: 'Data', name: 'The 1,541 communes by wilaya: Excel and JSON' },
      { href: '/blog/creer-une-carte-interactive-algerie-2027-logiciel-sig-cartographie-site-web-application/', kind: '2027', name: 'Create an interactive map: the question before the pins' },
      { href: L.livraison, kind: '2027', name: 'Delivery platform: couriers, COD, returns' },
      { href: L.whatsapp, kind: '2027', name: 'WhatsApp agent: 24-hour window, templates, human hand-off' },
      { href: L.client, kind: '2027', name: 'One customer, not three: single customer file' },
      { href: L.stock, kind: '2027', name: 'Wrong stock in the application: movement ledger' },
    ] },
  },
  ar: {
    kind: 'عناوين · توصيل · خرائط · 2027', title: '«الموصّل لا يجد العنوان»: ما يُبنى في الجزائر سنة 2027 للتوصيل بلا رقم شارع، نقطة GPS، معلم، مناطق توصيل، ترميز جغرافي، تأكيد WhatsApp',
    dek: '«كتب الزبون “حي 1014 مسكن، عمارة ج، مقابل الصيدلية”. اتصل الموصّل ثلاث مرات، ودار عشرين دقيقة، والطلبية التالية عادت إلى سطر النص نفسه.» العنوان الذي لا يُوجد ليس مشكلة موصّل بل مشكلة بناء: تطبيق يخزّن العنوان كسطر نص في الطلبية لا يستطيع إيجاده ولا التحقق منه ولا إعادة استعماله. يصف هذا الدليل ما يُبنى للتوصيل حيث لا رقم للشارع: نقطة يضعها الزبون بدقتها، ومعلم، وبلدية من قائمة، ومناطق يرسمها المسيّر تقرر التعريفة والفترة، وتأكيد WhatsApp قبل الانطلاق، ونقطة مؤكَّدة عند التسليم تخدم المرة التالية.',
    publishedAt: 'نوفمبر 2026', readTime: '13 دقيقة قراءة', author: 'Symloop', about: ['عناوين', 'توصيل', 'تحديد الموقع', 'مناطق التوصيل', 'الجزائر 2027'],
    intro: [
      '**الجواب القصير.** العنوان ليس سطر نص بل **بطاقة**: النص كما أُملي، **بلدية من قائمة**، **نقطة** على الخريطة **بدقتها**، **معلم** بكلمة، و**مصدر** كل حقل. نقطة الزبون الموضوعة من متصفح بين العمارات دقيقة غالباً إلى عشرات الأمتار؛ والنقطة التي يسجّلها الموصّل **عند التسليم** دقيقة إلى أمتار قليلة، وهي التي تُحفظ للمرة التالية. **مناطق التوصيل** **مضلّعات** يرسمها المسيّر؛ تقع النقطة داخلها أو لا، وتنتج عنها **التعريفة** و**الفترة** و**الموصّل** عند الطلب لا في آخر الجولة. قبل الانطلاق، **رسالة WhatsApp** بالخريطة والمعلم تحل محل المكالمات الثلاث؛ ولا نتصل إلا إن كان الجواب «لا». الترميز الجغرافي يساعد حين يكون النص قابلاً للترميز ولا يقرر أبداً؛ وللخدمات العامة المجانية قواعد استعمال يجب احترامها بتخزين النتائج. ستة أسابيع، أولها بلا كود.',
      'يتوجه هذا الدليل إلى مسيّر متجر إلكتروني أو تاجر جملة يضيع موصّلوه ساعة في اليوم بحثاً، وإلى المؤسس المقيم في فرنسا الذي يتلقى زبائنه في الجزائر ثلاث مكالمات قبل كل طرد، وإلى مسؤول اللوجستيك الذي يريد تعريفة لكل منطقة دون أن يقدّرها الموظفون سماعاً. لا يعيد شرح كيف تدير منصة توصيل الموصّلين والدفع عند الاستلام والمرتجعات، الموصوف في [دليل منصة التوصيل](' + L.livraison + ')، ولا كيف يُتتبَّع أسطول باستمرار، الموصوف في [دليل تتبع الأسطول بـ GPS](' + L.flotte + ')؛ بل يصف ما يُبنى حول العنوان نفسه، ويمتد من [صفحتنا عن هندسة البرمجيات](' + L.service + ').',
    ],
    sections: [
      { heading: 'التوصيل بلا عنوان، في خمس طبقات', body: [
        'النص «مقابل الصيدلية» ليس المشكلة؛ بل هو أنفع معلومة للموصّل متى وصل. المشكلة أنه المعلومة الوحيدة، وأنه يعيش في الطلبية. خمس طبقات تكمله دون أن تحل محله.',
      ], visual: 'couches', after: [
        '**الإدخال.** النص كما أُملي، البلدية من قائمة، نقطة يضعها الزبون على الخريطة من الموقع أو التطبيق، أو الموظف الذي يأخذ الطلبية هاتفياً سائلاً «أين بالضبط؟»، ومعلم بكلمة. لا يعطي المتصفح الموقع إلا على صفحة HTTPS وبعد موافقة الزبون؛ ونطلبه حين يفيده لا عند فتح الموقع. **الترميز الجغرافي والرموز.** حين يحوي النص شارعاً معروفاً تقترح خدمة ترميز نقطة يؤكدها الزبون؛ وفي الاتجاه الآخر تعطي النقطة بلديتها دائماً. رمز قصير يُشتق من النقطة ويتسع في بضعة أحرف متى أُضيف اسم المدينة. والنتائج تُخزَّن؛ فخدمة عامة مجانية مثل خدمة OpenStreetMap تمنع الإكمال التلقائي وتحدّ التدفق، وهذا ليس خياراً.',
        '**بطاقة العنوان.** جدول عناوين لا حقل في الطلبية: نص، نقطة ودقتها، معلم، منطقة محسوبة، مصدر وتاريخ كل حقل. النقطة المؤكَّدة عند التسليم تحل محل نقطة الزبون؛ عنوان واحد لكل زبون يُعاد استعماله، مرتبط ببطاقة الزبون الواحدة الموصوفة في [دليل ملف الزبائن](' + L.client + '). **المناطق والتوزيع.** مضلّعات يرسمها المسيّر؛ نقطة داخل مضلّع تأخذ تعريفة المنطقة وفترتها وموصّليها؛ وخارج كل مضلّع يقترح التطبيق نقطة استلام أو ناقلاً. **التأكيد.** رسالة WhatsApp بالخريطة والمعلم قبل الانطلاق، وفق قواعد النافذة والقوالب الموصوفة في [دليل وكيل WhatsApp](' + L.whatsapp + ')؛ موقع الموصّل مشترك خلال الفترة؛ وعند التسليم النقطة الدقيقة وصورة. التأكيد يحل محل المكالمات ويغذي البطاقة.',
      ] },
      { heading: 'عنوان توصيل كما يُخزَّن فعلاً', body: [
        'يُظهر الشكل عنواناً واحداً بخريطته وبطاقته. كل ما كُتب فيه له مصدر، ونقطتان تتعايشان حتى التسليم.',
      ], visual: 'adresse', after: [
        'النقطة التي وضعها الزبون دقيقة إلى 35 متراً. وهذا ليس شذوذاً: تحت سماء صافية يحدد الهاتف موقعه عادةً في أقل من خمسة أمتار، وتتدهور الدقة بين العمارات وتحت الأشجار ومن الداخل؛ وموقع مأخوذ من متصفح على حاسوب مكتبي قد يبعد مئات الأمتار لأنه يأتي من الشبكة لا من GPS. لهذا تُخزَّن الدقة مع النقطة: تحت عتبة مكتوبة يطلب التطبيق معلماً؛ وفوقها لا يكتفي بالنقطة وينتظر التسليم.',
        'النقطة التي سجّلها الموصّل لحظة تسليم الطرد دقيقة إلى 6 أمتار وتبعد 42 متراً عن نقطة الزبون. هي التي تُحفظ مع المعلم المؤكَّد بكلمة، ومنها ينطلق الموصّل التالي. والرمز القصير مشتق من النقطة لا مكتوب؛ عشرة أحرف تصف خلية بنحو أربعة عشر متراً للضلع، والصيغة القصيرة، أربعة أحرف أقل مع اسم المدينة، تُملى هاتفياً. وإحداثيات الشكل مثال مبني.',
      ] },
      { heading: 'ست حالات حقيقية، وما يفعله التطبيق', body: [
        'الحالات الست التي نجدها في كل تطبيقات التوصيل التي نستلمها تقريباً، والبناء الذي يحلها.',
      ], visual: 'situations', after: [
        'الأوليان تُحلان بالنقطة ودقتها؛ فلا مرمّز يجد حياً بعدد مساكنه، والموصّل الذي يدور نقطة غير دقيقة لم يخزّن أحد دقتها. والثالثة تُحل برفض النص حيث تكفي قائمة أو مضلّع: البلدية من قائمة، والحي منطقة مرسومة، وهذا ما يجعل الإحصاءات حسب الحي التي يطلبها المسيّر ممكنة. والرابعة تُحل عند الطلب لا في آخر الجولة. والأخيرتان تُحلان بتأكيد WhatsApp قبل الانطلاق وعند كل طلبية جديدة، وفق قواعد القنوات الموصوفة في [دليل الإشعارات](' + L.notif + '). ولا واحدة تُحل بموصّل يعرف المدينة أفضل.',
      ] },
      { heading: 'مناطق التوصيل مرسومة، وما ينتج عنها', body: [
        'تعريفة التوصيل «حسب المنطقة» يقدّرها الموظف عند الطلب في معظم التطبيقات التي نستلمها، ويعترض عليها الزبون عند الباب. والبناء الذي يحل ذلك يتسع في كلمة: مضلّع.',
      ], visual: 'zones', after: [
        'يرسم المسيّر المناطق في التطبيق بالفأرة أو بالإصبع، ويلحق بها تعريفة وفترات وموصّلين. وعند الطلب يختبر التطبيق في أي مضلّع تقع النقطة؛ الطلبية 1 تقع في المنطقة أ وتأخذ تعريفتها وفترتها وموصّليها؛ والطلبيتان 2 و3 في ب؛ والطلبية 4 لا تقع في أي مضلّع، فيقترح التطبيق نقطة استلام أو ناقلاً بدل القبول ثم الفشل. واختبار «نقطة داخل مضلّع» عملية قياسية في قواعد البيانات الجغرافية تتم في بضع ميلي ثوانٍ.',
        'تغيير تعريفة إعادة رسم مضلّع لا إعادة تكوين للموظفين. وتخدم المناطق أيضاً ترتيب الجولة بالقرب، وحساب نسبة التوصيل الناجح من أول محاولة لكل منطقة على لوحة المسيّر وفق [دليل لوحة القيادة الآنية](' + L.dashboard + ')، وتقرير الفترات التي تُعرض على زبون في المنطقة ج التي لا تُخدم إلا يوم الخميس. والمبالغ والآجال في الشكل مثال مبني.',
      ] },
      { heading: 'من الطلبية إلى الباب، في ست خطوات', body: [
        'ما يحدث لطلبية، بالترتيب، ومتى يُتخذ كل قرار.',
      ], visual: 'etapes', after: [
        '**وضع النقطة** من الزبون على الخريطة أو من الموظف هاتفياً، بدقتها. **الإكمال**: البلدية من القائمة، معلم بكلمة، النص كما أُملي. **حل المنطقة**: تقع النقطة في مضلّع أو لا، وتُعرض التعريفة والفترة على الزبون قبل التأكيد؛ وخارج المنطقة تُقترح نقطة استلام. **التأكيد** عبر WhatsApp بالخريطة والمعلم؛ لا نتصل إلا إن كان الجواب «لا». **التوصيل**: جولة مرتَّبة، موقع الموصّل مشترك خلال الفترة، المعلم على شاشة الموصّل. **تسجيل التسليم**: نقطة دقيقة، صورة، ساعة؛ تُحدَّث بطاقة العنوان.',
        'يؤدي تطبيق الموصّل الخطوتين الخامسة والسادسة بلا شبكة وفق [دليل العمل دون اتصال](' + L.horsligne + ')، وهي إحدى الحالات التي يُبرَّر فيها تطبيق أصلي، لأجل GPS المستمر والصورة المؤرَّخة، وفق [دليل PWA أم أصلي](' + L.pwa + '). والدفع عند الاستلام والمرتجعات، اللذان يبدآن في الخطوة السادسة، موصوفان في [دليل منصة التوصيل](' + L.livraison + ').',
      ] },
      { heading: 'ما رأيناه في مكان آخر: دقة GPS، والرموز القصيرة، وقواعد المرمّزات، وما ينتقل', body: [
        'ثلاث حقائق تنتقل كما هي. **دقة GPS**: تحدد الهواتف موقعها عادةً في أقل من خمسة أمتار تحت سماء صافية بحسب الموقع الرسمي لنظام GPS الأمريكي، وأسوأ قرب المباني؛ وما ينتقل هو تخزين الدقة مع النقطة وعدم معاملة نقطة كأنها دقيقة أبداً. **الرموز القصيرة**: نظام رموز الموقع المفتوح من Google يصف خلية بنحو أربعة عشر متراً للضلع بعشرة أحرف، ويعمل دون اتصال، ويُختصر باسم مدينة؛ وما ينتقل هو رمز مشتق من النقطة يُقرأ هاتفياً ولا يُكتب يدوياً أبداً. **قواعد المرمّزات العامة**: خدمة مؤسسة OpenStreetMap تسمح بطلب واحد في الثانية على الأكثر، وتمنع الإكمال التلقائي، وتشترط التخزين والإسناد؛ وما ينتقل هو وكيل بذاكرة تخزين في تطبيقكم، أو خدمة مدفوعة بحجم استعمالكم.',
        'ما لا تقوله هذه المصادر: مضلّعاتكم وتعريفاتكم وعتبة دقتكم ومن يؤكد؛ الأسبوع الأول من المشروع يجيب، والمسيّر يرسم ويوقّع.',
      ] },
      { heading: 'قواعد عنوان يُوجد', body: [
        'ست قواعد تُكتب في الأسبوع الأول. **النقطة أثمن من النص**، والنص يبقى للموصّل في المكان. **الدقة تُخزَّن** مع كل نقطة، وعتبة تطلق طلب المعلم. **البلدية من قائمة**، والحي من مضلّع، لا من نص مكتوب أبداً. **التعريفة والفترة تنتجان عن المضلّع** عند الطلب. **التأكيد يسبق الانطلاق** برسالة، والمكالمة احتياط فقط. **نقطة التسليم تحل محل نقطة الزبون**، وبطاقة العنوان تبقى بعد الطلبية.',
        'وقاعدة منهج: العناوين الموجودة تُستلَم كنص يُرمَّز ويُؤكَّد في الطلبية التالية، لا كنقاط نتظاهر بمعرفتها؛ والاستلام يتبع المنطق الموصوف في [دليل ملف الزبائن](' + L.client + ').',
      ] },
      { heading: 'ست شركات، والعنوان الذي كان ناقصاً', body: [
        'ست حالات مركَّبة من مشاريع نصادفها؛ الأسماء عامة والأرقام أمثلة.',
      ], list: [
        '**متجر إلكتروني في الجزائر العاصمة، ستون طرداً في اليوم.** طرد من أربعة كان يتطلب مكالمتين على الأقل. البناء: نقطة يضعها الزبون عند الطلب، رسالة WhatsApp بالخريطة والمعلم قبل الانطلاق، مكالمة فقط إن «لا». انخفضت المكالمات لكل توصيل من الشهر الأول؛ وكذلك الإلغاءات عند الباب الموصوفة في [دليل الطلبيات الملغاة](' + L.annulees + ').',
        '**تاجر جملة غذائي في سطيف، ثلاثمائة نقطة بيع.** كان التجار يطلبون من البوابة بعناوين نصية حرة، والجولات تتم من الذاكرة. البناء: بطاقة عنوان لكل نقطة بيع، نقطة مؤكَّدة عند أول توصيل، جولات مرتَّبة بالقرب؛ البوابة موصوفة في [دليل بوابة B2B](' + L.portail + ').',
        '**مؤسس في مرسيليا، متجر مستحضرات تجميل يوصّل إلى الجزائر والبليدة.** كان الموظف يقدّر تعريفة التوصيل. البناء: ثلاثة مضلّعات رسمها المؤسس من فرنسا، تعريفة وفترة تُعرضان قبل التأكيد، خارج المنطقة يُقترح نقطة استلام؛ والتسيير عن بعد يتبع [دليل التجارة من فرنسا](' + L.commerce + ').',
        '**موزع صيدلاني في وهران، سلسلة تبريد.** كان إثبات التسليم يتطلب الساعة والمكان بدقة. البناء: نقطة دقيقة وصورة عند التسليم، موقَّعتان من الموصّل، مرتبطتان بالوصل؛ والحالة قريبة من [دليل سلسلة التبريد](' + L.froid + ').',
        '**شركة بيع مسبق في قسنطينة، اثنا عشر مندوباً.** كانت نقاط البيع تُسجَّل بأسمائها، والمندوب الجديد يحتاج شهراً ليجدها. البناء: بطاقة عنوان لكل نقطة بيع بنقطة ومعلم، جولة معروضة على الخريطة؛ البيع المسبق موصوف في [دليل البيع المسبق الميداني](' + L.prevente + ').',
        '**خدمة توصيل وجبات في عنابة.** كانت منطقة التوصيل «الوسط»، ولكل موصّل تعريفه. البناء: مضلّع يرسمه المسيّر، فترات لكل منطقة، خارج المنطقة يُرفض عند الطلب برسالة واضحة؛ ونسبة التوصيل الناجح من أول محاولة تُتابَع لكل منطقة.',
      ] },
      { heading: 'تقويم 2027', body: [
        'ستة أسابيع لشركة توصّل أصلاً؛ والأسبوع الأول يمر بلا كود.',
      ], visual: 'calendrier', after: [
        '**الأسبوع 1، المناطق والقواعد**: مضلّعات يرسمها المسيّر، تعريفات وفترات لكل منطقة، عتبة الدقة، قائمة البلديات، من يؤكد وكيف؛ موقَّعة. **الأسبوع 2، بطاقة العنوان**: جدول عناوين بنقطة ودقة ومعلم ومصدر وتاريخ؛ العناوين الموجودة تُستلَم كنص يُرمَّز ويُؤكَّد. **الأسبوع 3، الإدخال والخريطة**: نقطة يضعها الزبون على الموقع والتطبيق، والموظف هاتفياً؛ البلدية من القائمة؛ رمز قصير مشتق.',
        '**الأسبوع 4، المناطق والتوزيع**: نقطة في المضلّع، تعريفة وفترة عند الطلب، خارج المنطقة مقترح، جولة مرتَّبة. **الأسبوع 5، التأكيد والتسليم**: رسالة WhatsApp قبل الانطلاق، موقع مشترك، نقطة وصورة عند التسليم، بطاقة محدَّثة. **الأسبوع 6، القياس**: نسبة التوصيل الناجح من أول محاولة لكل منطقة، متوسط الفارق بين نقطة الزبون ونقطة التسليم، المكالمات لكل توصيل. وكل أسبوع ينتهي بعرض وفق [دليل التسليم دون كسر](' + L.livrer + ').',
      ] },
      { heading: 'ما يُفشل عنواناً', body: [
        'خمسة أسباب رأيناها في تطبيقات نستلمها. **العنوان في الطلبية**: يموت معها، والتوصيل الثاني يبدأ من الصفر. **نقطة بلا دقة**: نقطة موضوعة من مكتب تُعامَل كدقيقة، والموصّل يدور. **الحي نصاً حراً**: ثلاث كتابات، لا إحصاء، ولا تعريفة لكل منطقة ممكنة. **طلب الموقع عند فتح الموقع**: يرفض الزبون، ولا نحصل على نقطة بعدها أبداً. **إكمال تلقائي على خدمة مجانية**: تقطع الخدمة الوصول، ويتعطل إدخال العنوان يوم سبت.',
        'وسبب منهجي: ترك المناطق والتعريفات «لتُحدَّد لاحقاً». إنها تحكم بطاقة العنوان والتوزيع والقياس؛ والأسبوع الأول موجود لرسمها.',
      ] },
      { heading: 'أسئلة شائعة', body: [
        'الأسئلة التي يطرحها المسيّرون والمؤسسون حين يصفون لنا موصّلين لا يجدون الباب.',
      ], faq: [
        { q: 'كيف نوصّل حين لا رقم للشارع؟', a: 'بتخزين بطاقة عنوان بدل سطر نص: النص كما أُملي، البلدية من قائمة، نقطة يضعها الزبون أو الموظف على الخريطة بدقتها، معلم بكلمة. النص والمعلم يخدمان الموصّل في المكان؛ والنقطة تخدم المنطقة والتعريفة والجولة؛ والنقطة المسجَّلة عند التسليم تحل محل نقطة الزبون للمرة التالية.' },
        { q: 'هل نقطة GPS الزبون موثوقة؟', a: 'ليس دائماً، ولهذا تُخزَّن دقتها معها. تحت سماء صافية يحدد الهاتف موقعه عادةً في أقل من خمسة أمتار؛ وبين العمارات أو من الداخل أو من حاسوب مكتبي قد يبلغ الخطأ عشرات أو مئات الأمتار. تحت عتبة مكتوبة يطلب التطبيق معلماً؛ والتسليم يصحح النقطة.' },
        { q: 'ما فائدة الترميز الجغرافي إن لم تكن العناوين موحَّدة؟', a: 'يساعد حين يحوي النص شارعاً أو مكاناً معروفاً باقتراح نقطة يؤكدها الزبون، ويعطي دائماً بلدية نقطة. ولا يقرر وحده أبداً. وللخدمات العامة المجانية قواعد صارمة، طلب واحد في الثانية على الأكثر، لا إكمال تلقائي، تخزين وإسناد إلزاميان؛ والتطبيق يمر بوكيل بذاكرة تخزين أو بخدمة مدفوعة بحجم استعماله.' },
        { q: 'كيف نحدد تعريفة التوصيل لكل منطقة بلا جدال؟', a: 'برسم المناطق مضلّعاتٍ في التطبيق وإلحاق تعريفة وفترات وموصّلين بكل منها. عند الطلب يختبر التطبيق في أي مضلّع تقع النقطة ويعرض التعريفة والفترة قبل التأكيد؛ وخارج كل مضلّع يقترح نقطة استلام أو ناقلاً. وتغيير تعريفة إعادة رسم مضلّع.' },
        { q: 'كيف نتجنب المكالمات الثلاث قبل الباب؟', a: 'بتأكيد WhatsApp قبل الانطلاق: الخريطة والمعلم والفترة، وسؤال مغلق. لا نتصل إلا إن كان الجواب «لا» أو لم يأتِ. وخلال الفترة يُشارَك موقع الموصّل. وعند كل طلبية جديدة يُؤكَّد العنوان المعروف بكلمة، وتُنشأ بطاقة جديدة إن انتقل الزبون.' },
        { q: 'هل يحتاج الموصّل تطبيقاً أصلياً؟', a: 'غالباً نعم للموصّل، لأنه يحتاج GPS مستمراً وصورة مؤرَّخة وعملاً بلا شبكة طوال اليوم؛ أما الزبون فيضع نقطته من الموقع أو تطبيق ويب قابل للتثبيت. وتفصيل الاختيار في دليلنا PWA أم أصلي.' },
        { q: 'كم من الوقت لإقامة ذلك؟', a: 'ستة أسابيع في التقويم النموذجي: واحد لرسم المناطق وكتابة القواعد، وواحد لبطاقة العنوان، وواحد للإدخال والخريطة، وواحد للمناطق والتوزيع، وواحد للتأكيد والتسليم، وواحد للقياس. وتتوقف المدة على عدد المناطق وحالة العناوين الموجودة.' },
      ] },
    ],
    pullQuotes: [
      { after: 1, text: 'العنوان ليس سطر نص: إنه نص ونقطة ودقتها ومعلم ومنطقة وأثر من أكّده.' },
      { after: 3, text: 'التعريفة والفترة والموصّل لا تُكتب عند الطلب: إنها تنتج عن النقطة والمضلّع الذي تقع فيه.' },
    ],
    cta: { eyebrow: 'أرسلوا لنا تصدير طلبياتكم المسلَّمة، نقيس العناوين التي لا تُوجد', title: 'مسيّر في الجزائر أو مؤسس في فرنسا: نبني التوصيل بلا عنوان، نقطة ومعلم ومناطق مرسومة وتأكيد WhatsApp وتسليم بموقع', body: 'تبني Symloop وتستلم تطبيقات في الإنتاج للشركات في الجزائر والمؤسسين المقيمين في فرنسا: بطاقة عنوان بنقطة ودقة ومعلم ومصدر، بلدية من قائمة، ترميز جغرافي بذاكرة تخزين، رمز قصير مشتق، مناطق توصيل يرسمها المسيّر بتعريفة وفترات، توزيع بالمضلّع وجولة مرتَّبة، تأكيد WhatsApp قبل الانطلاق، موقع مشترك، نقطة وصورة عند التسليم، تطبيق موصّل دون اتصال، قياس لكل منطقة. الكود والمضلّعات في مستودعكم؛ وعرض كل أسبوعين.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: '/liste-69-wilayas-algerie-codes-excel-json/', kind: 'بيانات', name: 'قائمة ولايات الجزائر الـ69: الترقيم و Excel و JSON' },
      { href: '/code-postal-algerie-wilayas-communes-liste-excel-json/', kind: 'بيانات', name: 'الرموز البريدية للولايات الـ 69 وبلدياتها' },
      { href: '/liste-communes-algerie-par-wilaya-excel-json/', kind: 'بيانات', name: 'بلديات الجزائر الـ1,541 حسب الولاية: Excel و JSON' },
      { href: '/blog/creer-une-carte-interactive-algerie-2027-logiciel-sig-cartographie-site-web-application/', kind: '2027', name: 'إنشاء خريطة تفاعلية: السؤال قبل الأوتاد' },
      { href: L.livraison, kind: '2027', name: 'منصة التوصيل: موصّلون، دفع عند الاستلام، مرتجعات' },
      { href: L.whatsapp, kind: '2027', name: 'وكيل WhatsApp: نافذة 24 ساعة، قوالب، تحويل لإنسان' },
      { href: L.client, kind: '2027', name: 'زبون واحد لا ثلاثة: ملف زبائن واحد' },
      { href: L.stock, kind: '2027', name: 'مخزون خاطئ في التطبيق: سجل الحركات' },
    ] },
  },
};

const KEYWORDS = "livreur ne trouve pas l'adresse algérie, livraison sans adresse algérie 2027, adresse sans numéro de rue application livraison, point gps livraison client, zones de livraison polygone tarif par zone, géocodage algérie application, confirmation livraison whatsapp, précision gps téléphone livraison, repère livraison application, plus code algérie livraison, application livraison alger 2027, delivery without address algeria 2027, delivery zones polygon fee geocoding whatsapp confirmation, الموصّل لا يجد العنوان الجزائر, التوصيل بلا عنوان 2027, مناطق التوصيل";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}
export async function getStaticProps({ locale }) { return { props: { ...(await serverSideTranslations(locale, ['common'])) } }; }
