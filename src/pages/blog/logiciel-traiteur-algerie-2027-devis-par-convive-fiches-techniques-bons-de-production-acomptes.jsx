import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/logiciel-traiteur-algerie-2027-devis-par-convive-fiches-techniques-bons-de-production-acomptes.mjs';

const SLUG = 'logiciel-traiteur-algerie-2027-devis-par-convive-fiches-techniques-bons-de-production-acomptes';
const FIGURES = ['versions', 'convives', 'samedi', 'retro', 'retour'];
const DATE = '2026-12-23';
const I = (x) => '⁦' + x + '⁩';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  listResto: '/logiciels-restaurant-algerie/',
  listStock: '/logiciels-gestion-de-stock-algerie/',
  listGescom: '/logiciels-gestion-commerciale-algerie/',
  listSur: '/developpement-logiciel-sur-mesure-algerie/',
  listInfo: '/entreprises-informatiques-algerie/',
  guide: '/blog/meilleure-societe-de-developpement-en-algerie-2027-10-verifications-certificat-iso-portfolio-avis/',
  resto: '/blog/logiciel-gestion-restaurant-algerie-2027-fiches-techniques-cout-matiere-par-plat-stock-decompte-a-la-vente-ecart-theorique-reel-salle-cuisine/',
  haccp: '/blog/logiciel-haccp-algerie-2027-application-mobile-releves-de-temperature-tracabilite-nettoyage/',
  cantine: '/blog/logiciel-cantine-entreprise-algerie-2027-reservation-des-repas-badge-au-comptoir-sans-reseau-commande-au-traiteur-repas-payes-non-servis-facture/',
  salle: '/blog/creer-equivalent-mariages-net-algerie-2027-salle-des-fetes-reservation-depuis-la-france-acompte-dates/',
  materiel: '/blog/logiciel-location-de-materiel-engins-algerie-2027-planning-de-disponibilite-etat-des-lieux-photo-compteur-d-heures-facturation-taux-utilisation/',
  droits: '/blog/roles-droits-journal-d-audit-application-algerie-2027-qui-voit-quoi-qui-modifie-quoi-qui-a-change-ce-prix-acces-par-agence-approbations/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  reprise: '/blog/reprendre-ses-donnees-excel-ancien-logiciel-nouvelle-application-algerie-2027-migration-nettoyage-doublons-repetition-bascule-sans-perte/',
  notif: '/blog/notifications-application-algerie-2027-push-sms-whatsapp-boite-in-app-quel-canal-pour-quel-message-pourquoi-elles-n-arrivent-pas-cout-par-envoi/',
  tableau: '/blog/tableau-de-bord-temps-reel-gerant-algerie-2027-evenements-agregats-fraicheur-une-definition-par-chiffre-alertes-whatsapp/',
  ia: '/blog/mettre-de-l-ia-dans-une-application-algerie-2027-cinq-fonctions-recherche-documents-extraction-factures-classification-cout-par-requete/',
  avec: '/blog/travailler-avec-symloop-ce-que-vous-recevez-perimetre-ecrit-demos-code-a-votre-nom-2027/',
};

const CONTENT = {
  fr: {
    kind: 'Logiciel traiteur · Devis par convive et ses versions, nombre de convives avec date limite, fiches techniques multipliées en bons de production, capacité du samedi, rétroplanning, matériel compté au retour, extras, acomptes par leurs états · Algérie · 2027', title: 'Logiciel traiteur en Algérie (2027) : devis par convive, fiches techniques, bons de production, matériel et acomptes, et comment il est construit',
    dek: 'Logiciel traiteur en Algérie : ce que fait un logiciel de gestion traiteur quand un devis est retapé avec un plat que le client avait retiré, quand le nombre de convives change trois fois par message et que la cuisine prépare pour le premier, quand deux événements acceptés le même samedi demandent le même four et le même camion, quand quarante assiettes ne reviennent pas d’une salle des fêtes et que personne ne sait de quel événement. La demande saisie une fois ; le devis construit depuis le menu et le nombre de convives, version par version ; la date limite du nombre de convives ; le catalogue et les menus ; les fiches techniques multipliées en bons de production et en liste d’achats ; le calendrier et ses états ; la vérification de capacité par jour ; le rétroplanning ; la fiche événement et les allergènes donnés par le client ; le matériel qui part et qui revient ; les extras ; la tournée et l’installation ; l’acompte et le solde par leurs états ; le lien client ; les rôles et le journal ; l’import du tableur ; l’IA à sa place ; et comment le logiciel est construit.',
    publishedAt: 'Décembre 2026', readTime: '21 min de lecture', author: 'Symloop', about: ['Logiciel traiteur', 'Logiciel de gestion traiteur', 'Logiciel traiteur événementiel', 'Logiciel devis traiteur', 'Application traiteur', 'Logiciel événementiel', 'Fiche technique traiteur', 'Bon de production traiteur', 'Gestion du matériel traiteur', 'Planning traiteur'],
    intro: [
      `**Logiciel traiteur : c’est un outil qui tient une activité de traiteur, de la demande d’un client jusqu’au retour du dernier plateau.** Il garde la demande une fois ; il construit le devis à partir du menu et du nombre de convives, et en garde chaque version ; il vérifie qu’un samedi ne demande pas deux fois le même four ou le même camion ; il multiplie les fiches techniques par le nombre confirmé en bons de production et en liste d’achats ; il compte les extras, le matériel qui part et celui qui revient ; et il suit l’acompte et le solde par leurs états.`,
      `Cette page s’adresse aux personnes qui dirigent, en Algérie, une activité de traiteur : mariages et fêtes de famille, déjeuners d’entreprise et séminaires, cocktails, plateaux livrés ; une cuisine de production, plusieurs événements le même jour en haute saison, des serveurs appelés en extra pour chaque événement, de la vaisselle et du matériel qui partent et doivent revenir. Vous avez peut-être cherché « logiciel traiteur », « logiciel de gestion traiteur », « logiciel traiteur événementiel », « logiciel devis traiteur », « application traiteur » ou « logiciel événementiel ». Elle dit ce que fait un tel logiciel, comment il est construit, et comment le choisir ou le faire construire.`,
      `**Cette page parle de logiciel, et seulement de logiciel.** Les règles d’hygiène, de conservation et de transport des aliments, les autorisations d’exercer, la fiscalité, la facturation, la comptabilité, la paie, les contrats et les déclarations du personnel, extras compris, sortent de son cadre ; elles se voient avec l’administration et les professionnels compétents. Un logiciel ne rend personne conforme : il enregistre et trace ce que le traiteur décide. Les allergènes et les régimes dont parle cette page sont des informations données par le client, portées jusqu’à la cuisine. Cette page ne donne aucun prix, aucun montant et aucun prix par convive ; tous les chiffres des exemples et des dessins sont des exemples construits.`,
    ],
    sections: [
      { heading: 'Huit scènes de traiteur, construites pour l’exemple', body: [
        `Voici un traiteur construit pour l’exemple : une cuisine de production avec un four principal, un camion, six permanents, des serveurs appelés en extra, et en haute saison deux ou trois événements par samedi. Tout est inventé ; ce sont des exemples construits, et les clients s’appellent Famille B. ou Société C. Une personne qui dirige un traiteur y reconnaîtra pourtant plus d’un mois de juin.`,
      ], list: [
        `**Le devis retapé.** Le devis de la Famille B. est refait à partir d’une ancienne version. Le plateau de fruits, que la famille avait retiré au téléphone, y revient ; c’est elle qui le remarque.`,
        `**Le nombre qui change trois fois.** 300 convives au premier appel, 320 par message une semaine plus tard, puis 280. La cuisine, qui avait écrit le premier chiffre sur le tableau, prépare pour 300.`,
        `**Deux événements, un four.** Deux mariages sont acceptés pour le même samedi, par deux personnes différentes. Les deux ont besoin du four de midi à 15:00, et du camion à 16:00.`,
        `**La liste d’achats de mémoire.** La liste est écrite le mercredi soir, de tête. Un ingrédient est oublié ; on s’en aperçoit le vendredi, quand le fournisseur est fermé.`,
        `**Quarante assiettes et deux chauffe-plats.** Au retour d’une salle des fêtes, il manque quarante assiettes et deux chauffe-plats. Trois événements ont eu lieu dans la semaine ; personne ne sait duquel ils ne sont pas revenus.`,
        `**Les six extras.** Six serveurs sont appelés la veille, un par un, au téléphone. Deux n’ont jamais confirmé ; le soir, il manque deux personnes en salle.`,
        `**L’acompte en espèces.** Un acompte est remis au comptoir. La personne qui l’a reçu l’a noté sur un bout de papier, sans le nom de l’événement ; une semaine plus tard, personne ne sait à quelle fête il se rapporte.`,
        `**Le dessert du jour J.** Le soir du mariage, la famille demande ce qui avait été convenu pour le dessert. Le chef de salle n’a qu’un message vocal, transféré deux fois.`,
      ], after: [
        `Aucune de ces scènes ne vient d’un manque de métier. Elles viennent de ce que l’activité existe en plusieurs morceaux (un cahier, des devis en traitement de texte, un tableur, des messages, des souvenirs), et de ce qu’aucun nombre n’y fait foi : ni le nombre de convives, ni la capacité du samedi, ni le matériel parti. Un logiciel traiteur construit autour de l’événement, du nombre confirmé et des ressources de la cuisine change ces huit scènes. La suite dit comment.`,
      ] },
      { heading: 'Ce que tient un logiciel traiteur, en une page', body: [
        `Un logiciel de gestion traiteur est un outil partagé par le gérant, la personne qui fait les devis, le chef de cuisine, le chef de salle, la logistique et, pour une petite partie, le client. Voici ce qu’il tient.`,
      ], list: [
        `**La demande, saisie une fois :** la date, le lieu, le type d’événement, le nombre de convives et le style de service.`,
        `**Le devis,** construit depuis le menu et le nombre de convives, avec ses versions et l’acceptation du client.`,
        `**Le nombre de convives,** avec une date limite au-delà de laquelle un changement devient une demande de modification.`,
        `**Le calendrier des événements,** avec leurs états et une vérification de capacité par jour : cuisine, véhicules, équipes.`,
        `**Les fiches techniques,** multipliées par le nombre confirmé en bons de production par poste et en liste d’achats par fournisseur.`,
        `**Le rétroplanning,** compté à rebours depuis l’heure du service.`,
        `**La fiche événement** pour l’équipe, les extras, la tournée et l’installation.`,
        `**Le matériel** qui part, celui qui revient, et ce qui manque, événement par événement.`,
        `**L’acompte et le solde,** par leurs états, avec un reçu pour chaque versement.`,
      ], after: [
        `**Comment il est construit :** un tableau de bord web pour le gérant et la personne qui fait les devis ; une application sur téléphone ou tablette pour la cuisine, la logistique et le chef de salle, qui marche même sans réseau dans une salle des fêtes ; un lien pour le client ; un compte par personne, des rôles et un journal de chaque changement ; vos menus, vos fiches, vos ratios et vos ressources en réglages, pas en code ; l’arabe et le français.`,
        `**Qui peut le construire en Algérie ?** Un logiciel du marché convient s’il suit votre façon de travailler sans détour. Un logiciel fait pour votre activité se demande à une société de développement. Symloop, société de logiciel à Alger et à Sétif, construit des logiciels sur mesure, des applications iOS et Android et des plateformes web ; cette page renvoie aussi à des listes sourcées, sans classement.`,
      ] },
      { heading: 'La demande et le devis : saisis une fois, construits depuis le menu, gardés version par version', body: [
        `Un devis de traiteur est souvent un fichier de traitement de texte, recopié d’un client à l’autre. Chaque échange avec la famille produit une nouvelle copie, et la cuisine travaille avec celle qu’elle a reçue en premier.`,
        `**Le dessin suit une demande construite pour l’exemple : elle est saisie une fois, le devis passe par trois versions, et le nombre de convives change jusqu’à sa date limite.**`,
      ], visual: 'versions', after: [
        `Le client, les menus, les nombres et les dates du dessin sont inventés. Voici comment cette partie est construite.`,
      ], ordered: [
        `**La demande a ses champs :** le client et son contact, la date et l’heure du service, le lieu et son adresse, le type d’événement (mariage, fiançailles, déjeuner d’entreprise, séminaire, cocktail, plateaux livrés), le nombre de convives et le style de service (à table, buffet, cocktail, livraison). Elle arrive du site, du téléphone ou d’un message, et se saisit une fois.`,
        `**Le devis se construit depuis un menu** choisi dans votre catalogue et depuis le nombre de convives : les quantités, les tables, les plateaux, le personnel de salle et le matériel s’en déduisent avec vos ratios. Le prix est votre décision ; cette page n’en donne aucun.`,
        `**Chaque modification crée une version :** V1, V2, V3, avec la date, l’auteur et ce qui a changé (un plat retiré, un nombre de convives modifié). Une version envoyée ne se modifie plus.`,
        `**L’acceptation du client est gardée :** sur le lien qu’il reçoit, ou notée par la personne qui l’a eue au téléphone, avec la date et le numéro de la version acceptée.`,
        `**Seule la version acceptée part en cuisine :** le bon de production, la liste d’achats et la fiche événement viennent d’elle, jamais d’un brouillon.`,
        `**Un devis part d’un menu type,** pas de l’événement d’un autre client : les menus types sont dans le catalogue, et chaque devis garde la trace de ce que ce client a retiré.`,
      ] },
      { heading: 'Le nombre de convives : une date limite, puis des demandes de modification', body: [
        `Le nombre de convives change : une famille ajoute des cousins, une entreprise retire un service. Le problème n’est pas qu’il change ; c’est que personne ne sait quel chiffre fait foi le jour où la cuisine commande.`,
      ], list: [
        `**Une seule valeur en cours,** avec l’historique de ses changements : la date, la source (téléphone, message, lien client) et la personne qui l’a saisie.`,
        `**Une date limite par événement,** fixée par le traiteur, par exemple sept jours avant : jusqu’à elle, le nombre se modifie et tout se recalcule.`,
        `**Après la date limite, un changement devient une demande de modification :** le gérant et le chef de cuisine la voient, l’acceptent ou la refusent ; tant qu’elle n’est pas acceptée, la cuisine travaille sur le nombre confirmé.`,
        `**Une modification acceptée recalcule** le bon de production, la liste d’achats, les tables, les plateaux et les extras, et prévient chaque poste concerné.`,
        `**Le client confirme son nombre sur un lien,** au lieu d’un message vocal ; voir plus bas.`,
      ], after: [
        `La date limite et ce qui se passe après sont vos règles ; le logiciel les applique et garde la trace de chaque exception.`,
      ] },
      { heading: 'Le catalogue des plats et les menus composés pour chaque événement', body: [
        `Un traiteur ne vend pas des plats un par un, comme un restaurant : il compose un menu pour un événement, à partir d’un catalogue qu’il connaît par cœur. Le logiciel tient ce catalogue, au lieu de le réinventer à chaque devis.`,
      ], list: [
        `**Les plats,** rangés par moment du repas (entrées, plats, desserts, boissons, pièces de cocktail), en arabe et en français, avec une photo.`,
        `**Chaque plat a sa fiche technique :** les ingrédients et leur quantité par portion, le poste qui le prépare et son délai de préparation ; voir plus bas.`,
        `**Des menus types** (mariage, déjeuner d’entreprise, cocktail, plateaux) qui servent de point de départ, et que l’on adapte pour chaque événement.`,
        `**Les variantes :** un plat remplacé, une portion ajoutée, un plat retiré ; chaque variante reste attachée à l’événement, pas au menu type.`,
        `**Les ratios du traiteur :** convives par table, convives par plateau, convives par serveur, pièces de cocktail par convive ; ce sont des réglages, modifiables par type d’événement.`,
      ], after: [
        `Le coût d’un plat vendu en salle et les écarts de stock d’un restaurant sont un autre sujet, traité dans [le logiciel de gestion de restaurant](${L.resto}).`,
      ] },
      { heading: 'Des fiches techniques au bon de production : les quantités suivent les convives confirmés', body: [
        `Dans beaucoup de cuisines de traiteur, les quantités se calculent de tête, ou sur un coin de feuille, à partir d’un nombre de convives qui n’est peut-être plus le bon. Le logiciel fait la multiplication, toujours avec le nombre confirmé.`,
        `**Faites varier le nombre de convives confirmés : le dessin montre une fiche technique construite pour l’exemple, le bon de production qui la multiplie, le plan de salle, et les comptes de tables, de plateaux et de serveurs.**`,
      ], visual: 'convives', after: [
        `Les quantités par portion et les ratios du dessin sont des exemples : ce sont vos réglages, plat par plat. Voici comment cette partie est construite.`,
      ], ordered: [
        `**La fiche technique donne la portion :** chaque ingrédient, sa quantité par portion et son unité (grammes, pièces, litres).`,
        `**Le bon de production multiplie** par le nombre confirmé, plat par plat, et regroupe les lignes par poste de cuisine (chaud, froid, pâtisserie).`,
        `**Les arrondis sont des règles :** une pièce ne se coupe pas, et un ingrédient se commande par sac ou par caisse ; le logiciel arrondit comme vous le dites, et l’écrit sur le bon.`,
        `**Plusieurs événements le même jour** s’additionnent sur un seul bon par poste, avec le détail de chaque événement.`,
        `**Le chef de poste voit son bon sur une tablette,** coche ce qui est fait, et le gérant voit l’avancement.`,
        `**Une modification acceptée après la date limite** refait le bon, et la différence est marquée, pour que personne ne prépare deux fois.`,
      ] },
      { heading: 'La liste d’achats par fournisseur, et le stock déduit', body: [
        `La liste de courses écrite de mémoire oublie toujours quelque chose. Elle peut sortir toute seule des bons de production.`,
      ], list: [
        `**Les besoins de la semaine,** additionnés sur tous les événements confirmés, ingrédient par ingrédient.`,
        `**Le stock déduit :** ce qui est déjà en réserve est retiré de la liste, et la sortie de stock se fait au nom de l’événement.`,
        `**Une liste par fournisseur,** avec le jour de commande et le jour de livraison que vous avez saisis pour chacun ; elle part par message ou par e-mail.`,
        `**La réception pointée :** ce qui arrive est coché sur une tablette, et un manque se voit tout de suite, pas le vendredi soir.`,
        `**Ce que le client fournit lui-même,** quand une famille apporte une partie (des gâteaux, la viande), est noté comme tel et n’est pas commandé.`,
      ], after: [
        `Le stock d’une cuisine de traiteur suit les principes de tout stock ; les logiciels de gestion de stock disponibles en Algérie sont recensés sur une [liste sourcée](${L.listStock}).`,
      ] },
      { heading: 'Le calendrier des événements et leurs états : option, confirmé, en production, livré, clôturé', body: [
        `Un traiteur vend des dates. Un calendrier tenu dans un cahier ou dans un téléphone ne dit pas si une date est vraiment prise, ou seulement promise.`,
      ], list: [
        `**Chaque événement a un état,** dans une liste fermée : demande, option posée, confirmé par l’acompte, en production, livré, clôturé ; ou annulé, avec un motif.`,
        `**Une option a une échéance :** si l’acompte n’est pas reçu à cette date, l’option se libère, après un rappel au client et au gérant.`,
        `**Le passage à « confirmé » se fait à la réception de l’acompte,** enregistrée avec son reçu ; voir plus bas.`,
        `**« Clôturé » veut dire tout revenu et tout soldé :** le matériel est rentré ou ses manquants sont réglés, et le solde est reçu.`,
        `**Une vue par semaine et par mois,** avec, pour chaque jour, les événements, leurs convives et leur état.`,
      ], after: [
        `Les états et leurs règles sont des réglages : un traiteur qui ne demande pas d’acompte pour un déjeuner d’entreprise le dit au logiciel.`,
      ] },
      { heading: 'Un samedi chargé : la vérification de capacité par jour', body: [
        `Deux mariages le même samedi ne posent pas de problème si la cuisine, les véhicules et les équipes suffisent. Ils en posent un quand les deux ont besoin du même four ou du même camion à la même heure.`,
        `**Choisissez une situation : le dessin montre un samedi construit pour l’exemple, de 06:00 à minuit, sur quatre ressources, et ce que dit la vérification quand un deuxième événement s’ajoute.**`,
      ], visual: 'samedi', after: [
        `Les clients, les heures et les ressources du dessin sont inventés. Voici comment cette partie est construite.`,
      ], ordered: [
        `**Vos ressources sont listées :** les fours et les zones de cuisson, les véhicules, les équipes de cuisine et de salle, avec leur nombre.`,
        `**Chaque événement réserve ses ressources** sur des créneaux calculés depuis l’heure du service et vos délais : cuisson, chargement, trajet, installation, service, retour.`,
        `**La vérification se fait avant de confirmer :** une ressource demandée deux fois à la même heure est signalée, avec les heures où elle est libre.`,
        `**Une proposition, pas une décision :** le logiciel montre le conflit et les créneaux libres ; le gérant décide (avancer une cuisson, louer un véhicule, refuser la date).`,
        `**La charge se voit à l’avance :** un samedi déjà chargé apparaît en couleur dans le calendrier, avant même que l’on réponde à une nouvelle demande.`,
        `**Un deuxième véhicule ou une deuxième équipe** s’ajoute en réglage, et la vérification en tient compte aussitôt.`,
      ] },
      { heading: 'Le rétroplanning : compté à rebours depuis l’heure du service', body: [
        `L’heure du service est la seule qui ne bouge pas. Tout le reste (les achats, les préparations, le chargement, le départ) se compte en arrière depuis elle.`,
        `**Le dessin suit un mariage construit pour l’exemple, servi le samedi à 20:00 : chaque tâche est placée en arrière, du soir de l’événement jusqu’à J-3.**`,
      ], visual: 'retro', after: [
        `Les tâches, les délais et les dates du dessin sont inventés. Les relevés d’hygiène et de température de la cuisine sont un autre sujet, traité dans [le logiciel HACCP](${L.haccp}). Voici comment le rétroplanning est construit.`,
      ], ordered: [
        `**Chaque fiche technique porte son délai :** préparé deux jours avant, la veille ou le jour même ; c’est vous qui le saisissez, plat par plat.`,
        `**Le rétroplanning se calcule** pour chaque événement, depuis l’heure du service et la durée du trajet jusqu’au lieu.`,
        `**Chaque poste reçoit sa liste du jour,** tous événements confondus, avec les quantités confirmées.`,
        `**Les tâches hors cuisine** (la commande aux fournisseurs, l’appel des extras, la préparation du matériel, le départ du camion) sont dans le même planning.`,
        `**Quand l’heure du service change,** tout se recalcule, et les personnes dont une tâche a bougé sont prévenues.`,
        `**Ce qui est fait se coche :** la veille au soir, le gérant voit ce qui reste.`,
      ] },
      { heading: 'La fiche événement pour l’équipe, et les allergènes portés jusqu’à la cuisine', body: [
        `Le jour de l’événement, le chef de salle et le chauffeur ont besoin de tout savoir sans appeler le bureau : où aller, par où entrer, qui appeler, et ce qui a été promis.`,
      ], list: [
        `**L’adresse et l’accès :** le lieu, un lien de carte, l’entrée de service, l’étage, l’heure à partir de laquelle la salle ouvre ses portes au traiteur.`,
        `**Les horaires :** arrivée, installation, début du service, fin, démontage.`,
        `**Le contact sur place :** la personne de la famille ou de l’entreprise à appeler, et le responsable de la salle.`,
        `**Ce qui a été promis :** le menu de la version acceptée, le style de service, la présentation des tables, ce que le client fournit lui-même ; le chef de salle répond à la question sur le dessert sans téléphoner.`,
        `**Les allergènes et les régimes,** tels que le client les a donnés (un convive sans gluten, une table végétarienne) : notés sur le devis, portés sur le bon du poste concerné et sur la fiche du chef de salle.`,
        `**La fiche s’ouvre sans réseau** sur le téléphone de l’équipe : une salle des fêtes en sous-sol n’a pas toujours de réseau.`,
      ], after: [
        `Les allergènes sont ici une information que le client a donnée et que le logiciel transporte jusqu’à la cuisine ; ce qu’en fait la cuisine reste la décision du traiteur. Le fonctionnement sans réseau a sa page : [application hors ligne et synchronisation](${L.horsligne}).`,
      ] },
      { heading: 'Le matériel qui part et qui revient : liste de chargement, comptage au retour, manquants par événement', body: [
        `Assiettes, verres, couverts, chauffe-plats, plateaux, nappes, bacs isothermes : le matériel d’un traiteur part à chaque événement, et il en revient rarement autant. Sans liste, un manque se découvre trois événements plus tard.`,
        `**Cochez les lignes revenues au complet : le dessin suit le matériel d’un mariage construit pour l’exemple, du chargement au comptage du retour.**`,
      ], visual: 'retour', after: [
        `Les articles et les quantités du dessin sont inventés. Le même principe, un départ et un retour comparés ligne par ligne, est au cœur d’un [logiciel de location de matériel](${L.materiel}). Voici comment cette partie est construite.`,
      ], ordered: [
        `**La liste de chargement se calcule** depuis le nombre de convives et vos ratios (assiettes par convive, chauffe-plats par plat chaud du buffet), et se corrige à la main.`,
        `**Le chargement se compte** et se signe sur une tablette, au départ du camion.`,
        `**Le retour se compte sur la même liste,** ligne par ligne ; un écart reste rattaché à l’événement, avec la date et la personne qui a compté.`,
        `**Un événement reste ouvert** tant que ses manquants ne sont pas revenus, ou réglés par une décision notée au journal.`,
        `**Le stock de matériel est à jour :** pour un samedi donné, le logiciel dit combien d’assiettes restent disponibles, en tenant compte des autres événements.`,
        `**Le matériel loué** à un loueur se suit de la même façon, avec sa date de retour.`,
      ] },
      { heading: 'Les extras : qui a été appelé, qui a confirmé, qui est venu', body: [
        `En haute saison, un traiteur appelle des serveurs en extra pour chaque événement. Appelés un par un la veille, certains ne confirment jamais, et il manque des bras en salle.`,
      ], list: [
        `**Le besoin se calcule** depuis le nombre de convives et votre ratio (un serveur pour vingt convives, par exemple), rôle par rôle : service, aide en cuisine, plonge.`,
        `**Une liste des personnes que vous appelez souvent,** avec leur téléphone et leurs rôles.`,
        `**Pour chaque événement, trois comptes :** demandé, confirmé, présent ; par rôle, avec les noms.`,
        `**La demande part par message,** et la personne répond oui ou non ; une absence de réponse se voit, et une relance part à l’heure que vous fixez.`,
        `**Le jour de l’événement, le chef de salle pointe les présences** sur son téléphone.`,
      ], after: [
        `Le logiciel compte des personnes, des rôles et des présences ; il ne calcule aucune rémunération et ne remplace aucune démarche liée à l’emploi, qui sortent du cadre de cette page.`,
      ] },
      { heading: 'La tournée de livraison, l’installation, et l’accord du client à la fin', body: [
        `Entre la cuisine et le service, il y a la route et l’installation. Pour des plateaux livrés à plusieurs entreprises le même midi, il y a une tournée.`,
      ], list: [
        `**La tournée du jour :** les livraisons dans l’ordre, avec l’heure prévue, l’adresse et le contact ; le chauffeur la suit sur son téléphone.`,
        `**Chaque livraison se confirme** sur place, avec l’heure.`,
        `**L’installation se photographie :** les tables, le buffet, la présentation ; les photos restent sur la fiche de l’événement.`,
        `**Le client valide la fin** sur le téléphone du chef de salle : ce qui a été servi, ce qui reste, et une remarque s’il en a une.`,
        `**Ce qui ne s’est pas passé comme prévu** se note sur la fiche le soir même, pour le prochain devis.`,
      ], after: [
        `Pour une entreprise qui commande chaque jour ses repas à un traiteur, le côté de l’entreprise a sa page : [logiciel de cantine d’entreprise](${L.cantine}).`,
      ] },
      { heading: 'L’acompte et le solde : des états, et un reçu pour chaque versement', body: [
        `« J’ai versé l’acompte la semaine dernière » : sans reçu et sans le nom de l’événement, personne ne peut le vérifier.`,
      ], list: [
        `**Chaque événement a son échéancier :** un acompte et un solde, ou plusieurs versements ; les montants sont fixés par vous, et cette page n’en donne aucun.`,
        `**Chaque versement a un état :** à venir, dû, reçu, en retard ; un état ne change qu’avec un auteur, une date et un moyen de paiement.`,
        `**Un reçu par versement,** numéroté par le logiciel, au nom du client et de l’événement ; un reçu annulé reste visible, barré, avec son motif.`,
        `**L’acompte reçu fait passer l’événement à « confirmé »,** et un acompte en retard se voit chaque matin, avant que l’option ne se libère.`,
        `**Le point du jour :** le nombre de versements reçus, par moyen de paiement et par personne qui les a reçus, à comparer avec la caisse.`,
      ], after: [
        `Ce que vous décidez quand un versement manque est votre règle ; le logiciel la trace, il ne la fixe pas. La comptabilité et la facturation sortent du cadre de cette page.`,
      ] },
      { heading: 'Le lien client : voir son devis, confirmer son nombre de convives', body: [
        `Beaucoup d’échanges avec un client de traiteur sont des messages vocaux. Un lien simple, sans application à installer, en remplace une bonne partie.`,
      ], list: [
        `**Le devis en cours,** son numéro de version et ce qui a changé depuis la précédente ; le client l’accepte d’un geste, et l’acceptation est gardée.`,
        `**Le nombre de convives à confirmer,** avec la date limite bien visible ; après elle, le lien enregistre une demande de modification.`,
        `**Les informations à donner :** les allergènes et les régimes, le contact sur place, l’accès à la salle.`,
        `**L’état de chaque versement,** avec son reçu.`,
        `**En arabe ou en français ;** et pour une famille installée à l’étranger qui organise une fête en Algérie, le même lien suffit.`,
      ], after: [
        `Une famille qui réserve aussi la salle depuis l’étranger trouvera le sujet voisin dans [la plateforme de réservation de salles des fêtes](${L.salle}). Les canaux de message (SMS, e-mail, WhatsApp) et leurs limites : [notifications](${L.notif}).`,
      ] },
      { heading: 'Rôles, journal, et ce que voit le gérant chaque matin', body: [
        `Chez un traiteur, la personne qui fait les devis, le chef de cuisine, le chef de salle et la logistique ne voient pas les mêmes choses. Qui voit quoi, et qui modifie quoi, se décide, s’écrit et se trace.`,
      ], list: [
        `**Des rôles :** le gérant voit tout ; la personne des devis crée et modifie les devis ; le chef de cuisine voit les bons et les achats, sans les versements ; le chef de salle voit les fiches événement et pointe les extras ; la logistique compte le matériel.`,
        `**Un journal :** qui a modifié un devis, accepté une demande de modification, changé un état, annulé un reçu ou validé un manquant, avec la valeur d’avant et l’heure.`,
        `**Un compte par personne,** jamais un mot de passe partagé, et un compte qui se ferme le jour où la personne part.`,
        `**Le tableau du gérant,** en nombres : les événements de la semaine, les devis en attente de réponse, les options qui arrivent à échéance, les demandes de modification à traiter, le matériel non revenu, les versements en retard.`,
        `**Chaque chiffre a une définition écrite,** et l’écran dit à quelle heure il a été calculé.`,
      ], after: [
        `Le détail technique : [rôles, droits et journal d’audit](${L.droits}) et [un tableau de bord en temps réel pour le gérant](${L.tableau}).`,
      ] },
      { heading: 'Reprendre le tableur et le cahier : l’import, les doublons, la date de bascule', body: [
        `Aucun traiteur ne part de zéro : les clients, les menus, les événements déjà réservés et les acomptes reçus sont dans un tableur, un cahier ou des devis en traitement de texte. Les reprendre proprement est une bonne partie du projet.`,
      ], preOrdered: [
        `**Inventorier les sources :** le cahier des réservations, les devis en cours, le tableur des clients, la liste du matériel.`,
        `**Reprendre d’abord les événements à venir :** la date, le client, le nombre de convives, le menu accepté et l’état des versements déjà reçus.`,
        `**Saisir le catalogue et les fiches techniques** des plats les plus demandés ; les autres suivent.`,
        `**Trouver les doublons :** un client saisi deux fois est proposé à la fusion, et une personne valide.`,
        `**Répéter l’import sur une copie,** et compter : le nombre d’événements à venir et de versements en attente doit être le même avant et après.`,
        `**Choisir une date de bascule,** de préférence hors haute saison : à partir de ce jour, tout nouvel événement entre dans le logiciel, et plus dans le cahier.`,
      ], after: [
        `Le détail technique : [reprendre ses données Excel dans une nouvelle application](${L.reprise}).`,
      ] },
      { heading: 'L’intelligence artificielle, à sa place : un premier jet de devis, des réponses tirées de la fiche', body: [
        `L’IA a une place modeste dans un logiciel traiteur : faire gagner du temps à la personne qui fait les devis et au chef de salle, à partir de ce que le traiteur a déjà écrit.`,
      ], list: [
        `**Un premier jet de devis** à partir d’une demande reçue par message (« mariage, 250 personnes, buffet, mi-août ») : un menu type et ses quantités, que la personne des devis corrige avant tout envoi.`,
        `**Répondre à une question du client depuis la fiche de son événement :** « à quelle heure arrivez-vous ? », « le dessert est-il prévu ? » ; la réponse vient de cette fiche, et renvoie vers une personne dès que la question en sort.`,
        `**Résumer un long message** en une ligne : date, lieu, nombre de convives, style de service.`,
        `**Toujours vérifiée par une personne :** l’IA n’envoie aucun devis, ne confirme aucun événement, n’accepte aucune modification et n’encaisse rien.`,
        `**Un modèle de langage privé** peut être déployé sur les serveurs de votre entreprise ou en Europe, pour que les données de vos clients ne partent pas vers un service d’IA public.`,
        `**Cette partie est optionnelle :** le logiciel fonctionne sans elle, et elle peut venir plus tard.`,
      ], after: [
        `Ce que fait Symloop en intelligence artificielle, dont le déploiement d’un modèle privé : [intelligence artificielle](${L.ai}). Les autres usages de l’IA dans une application, avec leurs limites : [mettre de l’IA dans une application](${L.ia}).`,
      ] },
      { heading: 'Par où commencer : une première version avant la haute saison', body: [
        `Un traiteur ne change pas d’outil en plein mois de juillet. Voici un ordre qui tient, et une première version qui se voit en quelques démonstrations.`,
      ], preOrdered: [
        `**Vos menus, vos ratios et vos ressources d’abord,** listés avec le gérant et le chef de cuisine.`,
        `**Une première version :** les demandes, le catalogue, le devis avec ses versions, le calendrier avec ses états, et l’import des événements à venir. Elle se montre sur des données d’exemple, puis sur une copie de vos données.`,
        `**Ensuite :** les fiches techniques, le bon de production et la liste d’achats, puis la vérification de capacité.`,
        `**Puis :** la fiche événement sans réseau, le matériel, les extras, et les versements avec leurs reçus.`,
        `**Plus tard :** le lien client, le tableau du gérant et l’IA.`,
      ], after: [
        `**Le cahier s’arrête à une date.** À partir de ce jour, tout événement passe par le logiciel. Sans cette règle, deux calendriers vivent côte à côte, et un samedi finit par être promis deux fois.`,
      ] },
      { heading: 'Les meilleurs logiciels traiteur, et les meilleures entreprises pour le développer : comment comparer', body: [
        `Quel est le meilleur logiciel traiteur, et quelle entreprise peut en développer un en Algérie ? Nous ne classons personne et ne nommons aucun produit : la réponse dépend de vos événements, de votre cuisine et de votre façon de travailler.`,
        `Le choix se fait d’abord entre deux voies. **Un produit prêt à l’emploi suffit** si vos devis, vos fiches et votre façon de travailler correspondent à ce qu’il prévoit, s’il gère l’arabe et le français, et si vous pouvez récupérer vos données le jour où vous changez. **Un logiciel construit pour vous a du sens** quand vous faites plusieurs événements par jour en haute saison, quand vos ratios et vos délais changent d’un type d’événement à l’autre, quand vous voulez un lien client et une application d’équipe à votre nom, ou quand vous livrez aussi des entreprises chaque jour. Partez de pages qui donnent leurs critères, leurs sources et leur date de vérification.`,
      ], list: [
        `[Logiciels de restaurant en Algérie](${L.listResto})`,
        `[Logiciels de gestion de stock en Algérie](${L.listStock})`,
        `[Logiciels de gestion commerciale en Algérie](${L.listGescom})`,
        `[Développement de logiciel sur mesure en Algérie (projets décrits)](${L.listSur})`,
        `[Entreprises informatiques en Algérie](${L.listInfo})`,
        `[Meilleure société de développement en Algérie : dix vérifications avant de signer](${L.guide})`,
      ], after: [
        `Aucune de ces pages n’est une liste de logiciels traiteur : elles servent à situer les outils voisins et les sociétés qui construisent des logiciels et des applications. Pour juger un produit ou un prestataire, dix questions valent mieux qu’un classement.`,
      ], ordered: [
        `**Le devis garde-t-il ses versions, et l’acceptation du client ?** Modifiez un devis devant vous, et regardez l’historique.`,
        `**Un nombre de convives changé après la date limite devient-il une demande de modification ?** Essayez.`,
        `**Les fiches techniques se multiplient-elles par le nombre confirmé ?** Changez le nombre, et regardez le bon de production et la liste d’achats.`,
        `**Deux événements qui demandent le même four ou le même camion à la même heure sont-ils signalés ?** Créez-les.`,
        `**Le rétroplanning se recalcule-t-il quand l’heure du service change ?** Déplacez-la devant vous.`,
        `**La fiche événement s’ouvre-t-elle sans réseau ?** Coupez le réseau, et ouvrez-la.`,
        `**Le matériel se compte-t-il au départ et au retour,** avec les manquants rattachés à l’événement ?`,
        `**Les extras ont-ils trois comptes : demandé, confirmé, présent ?**`,
        `**Chaque versement a-t-il un état et un reçu numéroté ?** Annulez un reçu, et regardez le journal.`,
        `**À qui appartiennent les données, le code et les comptes ?** Et comment récupère-t-on tout le jour où l’on change ?`,
      ] },
      { heading: 'Symloop : une société pour construire le logiciel de votre activité de traiteur', body: [
        `Symloop est une société de logiciel installée à Alger et à Sétif. Elle a livré plus de 100 projets : logiciels sur mesure, applications iOS et Android, plateformes web, SaaS et systèmes d’IA.`,
        `Pour un traiteur, Symloop part de vos menus, de vos fiches et de vos ressources : la demande saisie une fois, le devis et ses versions, le nombre de convives avec sa date limite, les bons de production et la liste d’achats, la vérification de capacité, le rétroplanning, la fiche événement sans réseau, le matériel, les extras, les versements et leurs reçus, le lien client et le tableau du gérant. Voici ce que vous recevez en travaillant avec Symloop.`,
      ], list: [
        `**Un périmètre écrit avant de commencer.** Avant la première ligne de code, vous recevez par écrit ce qui sera construit. Vous savez ce que vous achetez, et ce qui n’en fait pas partie.`,
        `**Une démonstration toutes les deux semaines.** Vous voyez le logiciel fonctionner toutes les deux semaines. Vous corrigez la direction tôt, pas le jour de la livraison.`,
        `**Le code et les comptes à votre nom.** Le code, l’hébergement et les comptes des stores sont ouverts au nom de votre entreprise. Le logiciel vous appartient, et vous restez libre de changer de prestataire.`,
        `**Le web, le mobile et l’IA dans la même équipe.** La même équipe construit le tableau de bord du bureau, l’application de la cuisine et de la salle, le lien client et l’aide de l’IA. Pour des données sensibles, Symloop déploie un modèle de langage privé, sur vos serveurs ou en Europe.`,
        `**Une note que vous pouvez vérifier.** Le profil de Symloop sur l’annuaire Clutch affiche la note de 5,0.`,
      ], after: [
        `Il n’existe pas de logiciel traiteur Symloop prêt à l’emploi : cette page décrit ce qui serait construit pour votre activité. Les écrans, les rôles, les états, les ratios, les règles de date limite, l’hébergement et la mise en service s’écrivent avant de signer, projet par projet.`,
        `Symloop est le bon choix si vous voulez faire construire un logiciel sur mesure, une application mobile pour votre cuisine et votre équipe de salle, ou une plateforme web pour votre activité de traiteur. Si un logiciel du marché suit déjà votre façon de travailler, commencez par lui.`,
        `Pour le détail : [logiciels sur mesure et plateformes web](${L.soft}), [applications mobiles](${L.mobile}), [intelligence artificielle](${L.ai}) et [ce que vous recevez en travaillant avec Symloop](${L.avec}). Les sujets voisins : [logiciel de gestion de restaurant](${L.resto}), [logiciel HACCP](${L.haccp}), [logiciel de cantine d’entreprise](${L.cantine}).`,
        `Pour en parler, trois lignes suffisent : le nombre d’événements par semaine en haute saison, vos types d’événements, et ce qui vous fait perdre le plus de temps. [Écrire à Symloop](${L.contact}).`,
      ] },
      { heading: 'Questions fréquentes', body: [], faq: [
        { q: 'Qu’est-ce qu’un logiciel traiteur ?', a: `C’est un outil qui tient une activité de traiteur, de la demande du client jusqu’au retour du matériel : la demande saisie une fois, le devis construit depuis le menu et le nombre de convives avec ses versions, le calendrier des événements et leurs états, la vérification de capacité par jour, les fiches techniques multipliées en bons de production et en liste d’achats, le rétroplanning, la fiche événement, les extras, le matériel, et l’acompte et le solde par leurs états. On le cherche aussi sous les noms de logiciel de gestion traiteur, logiciel traiteur événementiel, logiciel devis traiteur ou application traiteur.` },
        { q: 'Quelle différence avec un logiciel de restaurant ?', a: `Un restaurant vend des plats un par un, en salle, à des clients qu’il ne connaît pas à l’avance ; son logiciel suit les commandes, la caisse et le coût de chaque plat vendu. Un traiteur vend des événements : une date, un lieu, un nombre de convives et un menu composé, connus avant de cuisiner. Son logiciel suit les devis, les dates, la capacité, la production par événement, le matériel et les extras. La page voisine : [logiciel de gestion de restaurant](${L.resto}).` },
        { q: 'Comment le logiciel construit-il un devis par convive ?', a: `Il part du menu choisi et du nombre de convives : les quantités, les tables, les plateaux, le personnel de salle et le matériel se déduisent de vos fiches techniques et de vos ratios. Le prix est votre décision ; le logiciel garde chaque version du devis, ce qui a changé d’une version à l’autre, et la version que le client a acceptée. Cette page ne donne aucun prix par convive.` },
        { q: 'Que se passe-t-il quand le nombre de convives change ?', a: `Avant la date limite que vous fixez pour l’événement, le nombre se modifie et tout se recalcule : bon de production, liste d’achats, tables, plateaux, extras. Après elle, le changement devient une demande de modification, que le gérant et le chef de cuisine acceptent ou refusent ; tant qu’elle n’est pas acceptée, la cuisine travaille sur le nombre confirmé. Chaque changement garde sa date, sa source et son auteur.` },
        { q: 'Comment éviter d’accepter deux événements qui demandent le même four ou le même camion ?', a: `Chaque événement réserve ses ressources (four, véhicule, équipe) sur des créneaux calculés depuis l’heure du service et vos délais. Avant de confirmer un événement, le logiciel vérifie qu’aucune ressource n’est demandée deux fois à la même heure ; en cas de conflit, il le signale, laisse l’événement en option et montre les heures libres. Le gérant décide.` },
        { q: 'Comment les fiches techniques deviennent-elles des bons de production et une liste d’achats ?', a: `Chaque fiche technique donne la quantité de chaque ingrédient par portion, le poste qui prépare le plat et son délai. Le logiciel la multiplie par le nombre de convives confirmé, additionne les événements du même jour sur un bon par poste, puis additionne les besoins de la semaine, retire ce qui est en stock, et sort une liste d’achats par fournisseur. Les arrondis suivent vos règles.` },
        { q: 'Comment suivre le matériel qui part et qui revient ?', a: `La liste de chargement se calcule depuis le nombre de convives et vos ratios, se compte et se signe au départ du camion, puis se recompte au retour, ligne par ligne. Un écart reste rattaché à l’événement, avec la date et la personne qui a compté, et l’événement reste ouvert tant que les manquants ne sont pas revenus ou réglés par une décision notée au journal.` },
        { q: 'Comment le logiciel aide-t-il avec les extras ?', a: `Il calcule le besoin par rôle depuis le nombre de convives et votre ratio, envoie la demande par message aux personnes que vous appelez souvent, et tient trois comptes par événement : demandé, confirmé, présent. Le chef de salle pointe les présences sur son téléphone. Le logiciel compte des personnes et des rôles ; il ne calcule aucune rémunération et ne remplace aucune démarche liée à l’emploi.` },
        { q: 'Comment le logiciel suit-il l’acompte et le solde ?', a: `Chaque événement a son échéancier, et chaque versement passe par des états (à venir, dû, reçu, en retard), avec un auteur, une date et un moyen de paiement. Chaque versement reçoit un reçu numéroté au nom du client et de l’événement, et l’acompte reçu fait passer l’événement à « confirmé ». Les montants sont fixés par le traiteur ; cette page n’en donne aucun.` },
        { q: 'Le logiciel gère-t-il les allergènes ?', a: `Il transporte une information : ce que le client a indiqué (un convive sans gluten, une table végétarienne) est noté sur le devis, puis porté sur le bon du poste concerné et sur la fiche du chef de salle. Ce que la cuisine en fait reste la décision du traiteur, et le logiciel ne rend personne conforme à quoi que ce soit. Les relevés d’hygiène sont un autre sujet : [logiciel HACCP](${L.haccp}).` },
        { q: 'À quoi sert l’IA dans un logiciel traiteur ?', a: `À préparer un premier jet de devis à partir d’une demande reçue par message, que la personne des devis corrige ; à répondre à une question du client depuis la fiche de son événement ; à résumer un long message. Tout est relu par une personne, et l’IA n’envoie aucun devis, ne confirme aucun événement et n’encaisse rien. Un modèle de langage privé peut être déployé sur les serveurs de votre entreprise ou en Europe.` },
        { q: 'Qui peut développer un logiciel traiteur en Algérie, et combien cela coûte-t-il ?', a: `Un logiciel du marché se demande à son éditeur. Un logiciel fait pour votre activité se demande à une société de développement. Symloop, société de logiciel à Alger et à Sétif qui a livré plus de 100 projets, est à consulter pour un logiciel sur mesure, une application mobile ou une plateforme web. Cette page ne donne aucun prix. Le périmètre grandit avec le nombre d’événements par jour, la vérification de capacité, les fiches techniques et la liste d’achats, l’application d’équipe sans réseau, le matériel, les extras, le lien client et l’IA ; il diminue quand la première version se limite aux demandes, au catalogue, aux devis avec leurs versions, au calendrier et à l’import des événements à venir. Le prix s’écrit avant de signer, à côté de la liste de ce qui est compris.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'Un seul nombre de convives devrait faire foi, et toute la cuisine devrait le connaître.' },
      { after: 11, text: 'Ce qui part avec le camion revient sur la même liste.' },
    ],
    cta: { eyebrow: 'Votre logiciel traiteur', title: 'Parlons de vos événements, de vos menus et de votre cuisine', body: 'Envoyez trois lignes : le nombre d’événements par semaine en haute saison, vos types d’événements, et ce qui vous fait perdre le plus de temps. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes au nom de votre entreprise.' },
    related: { label: 'À lire aussi', items: [
      { href: L.resto, kind: 'Restaurant', name: 'Logiciel de gestion de restaurant : fiches techniques, coût matière, stock, écarts' },
      { href: L.haccp, kind: 'HACCP', name: 'Logiciel HACCP : relevés de température, nettoyage, traçabilité' },
      { href: L.cantine, kind: 'Cantine', name: 'Logiciel de cantine d’entreprise : réservation des repas, commande au traiteur' },
      { href: L.salle, kind: 'Salle des fêtes', name: 'Salle des fêtes : réserver depuis la France, acompte, calendrier des dates' },
      { href: L.materiel, kind: 'Matériel', name: 'Location de matériel : disponibilité, départ et retour comparés' },
      { href: L.avec, kind: 'Travailler avec Symloop', name: 'Ce que vous recevez : périmètre écrit, démonstrations, code à votre nom' },
    ] },
  },

  en: {
    kind: 'Catering software · A quote per guest with its versions, a guest count with a cut-off date, recipe sheets multiplied into production sheets, Saturday capacity, a backward schedule, equipment counted on return, extra staff, deposits by their states · Algeria · 2027', title: 'Catering software in Algeria (2027): quotes per guest, recipe sheets, production sheets, equipment and deposits, and how it is built',
    dek: 'Catering software in Algeria (“logiciel traiteur”): what catering management software does when a quote is retyped with a dish the client had removed, when the guest count changes three times by message and the kitchen cooks for the first number, when two events accepted for the same Saturday need the same oven and the same van, when forty plates do not come back from a wedding hall and nobody knows from which event. The request entered once; the quote built from the menu and the guest count, version by version; the cut-off date of the guest count; the catalogue and the menus; recipe sheets multiplied into production sheets and a purchase list; the calendar and its states; the capacity check per day; the backward schedule; the event sheet and the allergens the client gave; the equipment that goes out and comes back; extra staff; the delivery run and setup; the deposit and the balance by their states; the client link; roles and the log; importing the spreadsheet; AI in its place; and how the software is built.',
    publishedAt: 'December 2026', readTime: '21 min read', author: 'Symloop', about: ['Catering software', 'Catering management software', 'Event catering software', 'Catering quote software', 'Catering app', 'Event management software', 'Catering recipe sheet', 'Catering production sheet', 'Catering equipment tracking', 'Logiciel traiteur'],
    intro: [
      `**Catering software is a tool that runs a catering business, from a client’s request to the return of the last tray.** It keeps the request once; it builds the quote from the menu and the guest count, and keeps every version; it checks that a Saturday does not ask twice for the same oven or the same van; it multiplies recipe sheets by the confirmed number into production sheets and a purchase list; it counts extra staff, the equipment that goes out and the equipment that comes back; and it follows the deposit and the balance by their states.`,
      `This page is for people who run a catering business in Algeria: weddings and family celebrations, company lunches and seminars, cocktails, delivered trays; one production kitchen, several events on the same day in high season, servers called in as extra staff for each event, crockery and equipment that leave and must come back. You may have searched for “catering software”, “catering management software” or “event catering software”, or their French versions (“logiciel traiteur”, “logiciel de gestion traiteur”, “logiciel traiteur événementiel”, “logiciel devis traiteur”, “application traiteur”, “logiciel événementiel”). It says what such software does, how it is built, and how to choose it or have it built.`,
      `**This page is about software, and only software.** The rules on hygiene, food storage and food transport, licences to operate, taxes, invoicing, accounting, payroll, and staff contracts and declarations, extra staff included, are outside its scope; they are to be checked with the administration and the competent professionals. Software makes nobody compliant: it records and traces what the caterer decides. The allergens and diets this page mentions are information given by the client, carried to the kitchen. This page gives no price, no amount and no price per guest; every figure in the examples and drawings is a constructed example.`,
    ],
    sections: [
      { heading: 'Eight catering scenes, constructed for the example', body: [
        `Here is a caterer constructed for the example: a production kitchen with one main oven, one van, six permanent staff, servers called in as extra staff, and two or three events per Saturday in high season. Everything is invented; these are constructed examples, and the clients are called Family B. or Company C. Someone who runs a catering business will still recognise more than one June in them.`,
      ], list: [
        `**The retyped quote.** Family B.’s quote is redone from an old version. The fruit platter, which the family had removed on the phone, comes back; the family is the one who notices.`,
        `**The number that changes three times.** 300 guests on the first call, 320 by message a week later, then 280. The kitchen, which had written the first figure on the board, cooks for 300.`,
        `**Two events, one oven.** Two weddings are accepted for the same Saturday, by two different people. Both need the oven from noon to 15:00, and the van at 16:00.`,
        `**The purchase list from memory.** The list is written on Wednesday evening, from memory. One ingredient is forgotten; someone notices on Friday, when the supplier is closed.`,
        `**Forty plates and two chafing dishes.** Back from a wedding hall, forty plates and two chafing dishes are missing. Three events took place that week; nobody knows which one they did not come back from.`,
        `**The six extra staff.** Six servers are called the day before, one by one, by phone. Two never confirmed; in the evening, two people are missing in the hall.`,
        `**The deposit in cash.** A deposit is handed over at the counter. The person who received it noted it on a scrap of paper, without the name of the event; a week later, nobody knows which celebration it belongs to.`,
        `**The dessert on the day.** On the evening of the wedding, the family asks what had been agreed for the dessert. The head of service has only a voice message, forwarded twice.`,
      ], after: [
        `None of these scenes comes from a lack of skill. They come from the business existing in several pieces (a notebook, quotes in a word processor, a spreadsheet, messages, memories), and from no number being the reference: not the guest count, not Saturday’s capacity, not the equipment sent out. Catering software built around the event, the confirmed number and the kitchen’s resources changes these eight scenes. What follows says how.`,
      ] },
      { heading: 'What catering software holds, on one page', body: [
        `Catering management software is a tool shared by the manager, the person who prepares quotes, the head chef, the head of service, logistics and, for a small part, the client. Here is what it holds.`,
      ], list: [
        `**The request, entered once:** the date, the venue, the type of event, the guest count and the service style.`,
        `**The quote,** built from the menu and the guest count, with its versions and the client’s acceptance.`,
        `**The guest count,** with a cut-off date after which a change becomes a change request.`,
        `**The calendar of events,** with their states and a capacity check per day: kitchen, vehicles, teams.`,
        `**Recipe sheets,** multiplied by the confirmed number into production sheets per station and a purchase list per supplier.`,
        `**The backward schedule,** counted back from the service time.`,
        `**The event sheet** for the team, extra staff, the delivery run and the setup.`,
        `**The equipment** that goes out, what comes back, and what is missing, event by event.`,
        `**The deposit and the balance,** by their states, with a receipt for every payment.`,
      ], after: [
        `**How it is built:** a web dashboard for the manager and the person who prepares quotes; an app on a phone or tablet for the kitchen, logistics and the head of service, which works even with no network in a wedding hall; a link for the client; one account per person, roles and a log of every change; your menus, sheets, ratios and resources as settings, not code; Arabic and French.`,
        `**Who can build it in Algeria?** Off-the-shelf software is fine if it follows the way you work without detours. Software made for your business is asked of a development company. Symloop, a software company in Algiers and Sétif, builds custom software, iOS and Android apps and web platforms; this page also points to sourced lists, with no ranking.`,
      ] },
      { heading: 'The request and the quote: entered once, built from the menu, kept version by version', body: [
        `A caterer’s quote is often a word-processor file, copied from one client to the next. Each exchange with the family produces a new copy, and the kitchen works from the one it received first.`,
        `**The drawing follows a request constructed for the example: it is entered once, the quote goes through three versions, and the guest count changes until its cut-off date.**`,
      ], visual: 'versions', after: [
        `The client, menus, numbers and dates in the drawing are invented. Here is how this part is built.`,
      ], ordered: [
        `**The request has its fields:** the client and their contact, the date and time of the service, the venue and its address, the type of event (wedding, engagement party, company lunch, seminar, cocktail, delivered trays), the guest count and the service style (at table, buffet, cocktail, delivery). It comes from the website, the phone or a message, and is entered once.`,
        `**The quote is built from a menu** chosen from your catalogue and from the guest count: quantities, tables, trays, service staff and equipment follow from your ratios. The price is your decision; this page gives none.`,
        `**Every change creates a version:** V1, V2, V3, with the date, the author and what changed (a dish removed, a guest count changed). A version that has been sent is no longer edited.`,
        `**The client’s acceptance is kept:** on the link they receive, or recorded by the person who took it on the phone, with the date and the number of the accepted version.`,
        `**Only the accepted version goes to the kitchen:** the production sheet, the purchase list and the event sheet come from it, never from a draft.`,
        `**A quote starts from a standard menu,** not from another client’s event: standard menus are in the catalogue, and each quote keeps a trace of what this client removed.`,
      ] },
      { heading: 'The guest count: a cut-off date, then change requests', body: [
        `The guest count changes: a family adds cousins, a company drops a service. The problem is not that it changes; it is that nobody knows which figure counts on the day the kitchen orders.`,
      ], list: [
        `**One current value,** with the history of its changes: the date, the source (phone, message, client link) and the person who entered it.`,
        `**A cut-off date per event,** set by the caterer, for example seven days before: until then, the number can change and everything is recalculated.`,
        `**After the cut-off date, a change becomes a change request:** the manager and the head chef see it and accept or refuse it; until it is accepted, the kitchen works on the confirmed number.`,
        `**An accepted change recalculates** the production sheet, the purchase list, the tables, the trays and the extra staff, and tells every station concerned.`,
        `**The client confirms the number on a link,** instead of a voice message; see below.`,
      ], after: [
        `The cut-off date and what happens after it are your rules; the software applies them and keeps a trace of every exception.`,
      ] },
      { heading: 'The dish catalogue and the menus composed for each event', body: [
        `A caterer does not sell dishes one by one, like a restaurant: they compose a menu for an event, from a catalogue they know by heart. The software holds that catalogue, instead of reinventing it for every quote.`,
      ], list: [
        `**Dishes,** sorted by course (starters, mains, desserts, drinks, cocktail pieces), in Arabic and French, with a photo.`,
        `**Each dish has its recipe sheet:** the ingredients and their quantity per portion, the station that prepares it and its preparation lead time; see below.`,
        `**Standard menus** (wedding, company lunch, cocktail, trays) that serve as a starting point and are adapted for each event.`,
        `**Variants:** a dish replaced, a portion added, a dish removed; each variant stays attached to the event, not to the standard menu.`,
        `**The caterer’s ratios:** guests per table, guests per tray, guests per server, cocktail pieces per guest; they are settings, adjustable by type of event.`,
      ], after: [
        `The cost of a dish sold in a dining room and a restaurant’s stock gaps are another subject, covered in [restaurant management software](${L.resto}).`,
      ] },
      { heading: 'From recipe sheets to production sheets: quantities follow the confirmed guests', body: [
        `In many catering kitchens, quantities are worked out from memory, or on the corner of a sheet, from a guest count that may no longer be the right one. The software does the multiplying, always with the confirmed number.`,
        `**Change the number of confirmed guests: the drawing shows a recipe sheet constructed for the example, the production sheet that multiplies it, the hall plan, and the counts of tables, trays and servers.**`,
      ], visual: 'convives', after: [
        `The quantities per portion and the ratios in the drawing are examples: they are your settings, dish by dish. Here is how this part is built.`,
      ], ordered: [
        `**The recipe sheet gives the portion:** each ingredient, its quantity per portion and its unit (grams, pieces, litres).`,
        `**The production sheet multiplies** by the confirmed number, dish by dish, and groups the lines by kitchen station (hot, cold, pastry).`,
        `**Rounding follows rules:** a piece is not cut in two, and an ingredient is ordered by the sack or by the crate; the software rounds the way you say, and writes it on the sheet.`,
        `**Several events on the same day** are added up on one sheet per station, with the detail of each event.`,
        `**The station chef sees the sheet on a tablet,** ticks what is done, and the manager sees the progress.`,
        `**A change accepted after the cut-off date** redoes the sheet, and the difference is marked, so that nobody prepares twice.`,
      ] },
      { heading: 'The purchase list per supplier, and stock deducted', body: [
        `A shopping list written from memory always forgets something. It can come straight out of the production sheets.`,
      ], list: [
        `**The week’s needs,** added up over every confirmed event, ingredient by ingredient.`,
        `**Stock deducted:** what is already in store is taken off the list, and the stock issue is recorded against the event.`,
        `**One list per supplier,** with the order day and the delivery day you entered for each; it goes out by message or email.`,
        `**Deliveries checked:** what arrives is ticked on a tablet, and a shortfall shows straight away, not on Friday evening.`,
        `**What the client supplies,** when a family brings part of it (pastries, the meat), is recorded as such and not ordered.`,
      ], after: [
        `A catering kitchen’s stock follows the principles of any stock; the stock management software available in Algeria is listed on a [sourced list](${L.listStock}).`,
      ] },
      { heading: 'The calendar of events and their states: option, confirmed, in production, delivered, closed', body: [
        `A caterer sells dates. A calendar kept in a notebook or in a phone does not say whether a date is really taken, or only promised.`,
      ], list: [
        `**Each event has a state,** from a closed list: request, option held, confirmed by deposit, in production, delivered, closed; or cancelled, with a reason.`,
        `**An option has an expiry date:** if the deposit has not been received by then, the option is released, after a reminder to the client and the manager.`,
        `**The move to “confirmed” happens when the deposit is received,** recorded with its receipt; see below.`,
        `**“Closed” means everything back and everything paid:** the equipment has returned or its missing items are settled, and the balance has been received.`,
        `**A weekly and monthly view,** with, for each day, the events, their guests and their state.`,
      ], after: [
        `The states and their rules are settings: a caterer who asks for no deposit for a company lunch tells the software so.`,
      ] },
      { heading: 'A busy Saturday: the capacity check per day', body: [
        `Two weddings on the same Saturday are not a problem if the kitchen, the vehicles and the teams are enough. They become one when both need the same oven or the same van at the same time.`,
        `**Choose a situation: the drawing shows a Saturday constructed for the example, from 06:00 to midnight, on four resources, and what the check says when a second event is added.**`,
      ], visual: 'samedi', after: [
        `The clients, hours and resources in the drawing are invented. Here is how this part is built.`,
      ], ordered: [
        `**Your resources are listed:** ovens and cooking areas, vehicles, kitchen and service teams, with how many of each.`,
        `**Each event books its resources** on time slots worked out from the service time and your lead times: cooking, loading, travel, setup, service, return.`,
        `**The check runs before confirming:** a resource asked for twice at the same time is flagged, with the hours when it is free.`,
        `**A suggestion, not a decision:** the software shows the conflict and the free slots; the manager decides (cook earlier, hire a vehicle, turn down the date).`,
        `**The load shows in advance:** a Saturday that is already busy appears in colour on the calendar, before anyone answers a new request.`,
        `**A second vehicle or a second team** is added as a setting, and the check takes it into account at once.`,
      ] },
      { heading: 'The backward schedule: counted back from the service time', body: [
        `The service time is the only one that does not move. Everything else (purchasing, preparation, loading, departure) is counted backwards from it.`,
        `**The drawing follows a wedding constructed for the example, served on Saturday at 20:00: each task is placed backwards, from the evening of the event to D-3.**`,
      ], visual: 'retro', after: [
        `The tasks, lead times and dates in the drawing are invented. The kitchen’s hygiene and temperature records are another subject, covered in [HACCP software](${L.haccp}). Here is how the backward schedule is built.`,
      ], ordered: [
        `**Each recipe sheet carries its lead time:** prepared two days before, the day before or on the day; you enter it, dish by dish.`,
        `**The backward schedule is worked out** for each event, from the service time and the travel time to the venue.`,
        `**Each station gets its list for the day,** across all events, with the confirmed quantities.`,
        `**Tasks outside the kitchen** (ordering from suppliers, calling extra staff, preparing equipment, the van’s departure) are in the same schedule.`,
        `**When the service time changes,** everything is recalculated, and the people whose task has moved are told.`,
        `**What is done gets ticked:** on the evening before, the manager sees what is left.`,
      ] },
      { heading: 'The event sheet for the team, and allergens carried to the kitchen', body: [
        `On the day of the event, the head of service and the driver need to know everything without calling the office: where to go, which entrance to use, whom to call, and what was promised.`,
      ], list: [
        `**The address and access:** the venue, a map link, the service entrance, the floor, the time from which the hall opens its doors to the caterer.`,
        `**The times:** arrival, setup, start of service, end, clearing up.`,
        `**The contact on site:** the person from the family or the company to call, and the hall manager.`,
        `**What was promised:** the menu of the accepted version, the service style, how the tables are presented, what the client supplies; the head of service answers the question about the dessert without phoning anyone.`,
        `**Allergens and diets,** as the client gave them (a guest who avoids gluten, a vegetarian table): recorded on the quote, carried to the sheet of the station concerned and to the head of service’s sheet.`,
        `**The sheet opens with no network** on the team’s phone: a wedding hall in a basement does not always have coverage.`,
      ], after: [
        `Allergens here are information the client gave, which the software carries to the kitchen; what the kitchen does with it remains the caterer’s decision. Working with no network has its own page: [offline app and synchronisation](${L.horsligne}).`,
      ] },
      { heading: 'Equipment that goes out and comes back: loading list, count on return, missing items per event', body: [
        `Plates, glasses, cutlery, chafing dishes, trays, tablecloths, insulated boxes: a caterer’s equipment goes out with every event, and the same amount rarely comes back. With no list, a shortfall is found three events later.`,
        `**Tick the lines that came back complete: the drawing follows the equipment of a wedding constructed for the example, from loading to the count on return.**`,
      ], visual: 'retour', after: [
        `The items and quantities in the drawing are invented. The same principle, an outgoing and a return compared line by line, is at the heart of [equipment rental software](${L.materiel}). Here is how this part is built.`,
      ], ordered: [
        `**The loading list is worked out** from the guest count and your ratios (plates per guest, chafing dishes per hot buffet dish), and corrected by hand.`,
        `**Loading is counted** and signed on a tablet, when the van leaves.`,
        `**The return is counted on the same list,** line by line; a gap stays attached to the event, with the date and the person who counted.`,
        `**An event stays open** until its missing items have come back, or are settled by a decision recorded in the log.`,
        `**The equipment stock is up to date:** for a given Saturday, the software says how many plates are still available, taking the other events into account.`,
        `**Equipment hired** from a rental company is followed the same way, with its return date.`,
      ] },
      { heading: 'Extra staff: who was asked, who confirmed, who came', body: [
        `In high season, a caterer calls in servers as extra staff for each event. Called one by one the day before, some never confirm, and the hall is short-handed.`,
      ], list: [
        `**The need is worked out** from the guest count and your ratio (one server for twenty guests, for example), role by role: service, kitchen help, dishwashing.`,
        `**A list of the people you often call,** with their phone number and their roles.`,
        `**For each event, three counts:** asked, confirmed, present; by role, with the names.`,
        `**The request goes out by message,** and the person answers yes or no; no answer shows, and a reminder goes out at the time you set.`,
        `**On the day of the event, the head of service records who is present** on their phone.`,
      ], after: [
        `The software counts people, roles and attendance; it calculates no pay and replaces no employment formality, which are outside the scope of this page.`,
      ] },
      { heading: 'The delivery run, the setup, and the client’s sign-off at the end', body: [
        `Between the kitchen and the service there is the road and the setup. For trays delivered to several companies on the same day at noon, there is a delivery run.`,
      ], list: [
        `**The day’s run:** deliveries in order, with the expected time, the address and the contact; the driver follows it on their phone.`,
        `**Each delivery is confirmed** on site, with the time.`,
        `**The setup is photographed:** the tables, the buffet, the presentation; the photos stay on the event sheet.`,
        `**The client signs off at the end** on the head of service’s phone: what was served, what is left, and a remark if they have one.`,
        `**What did not go as planned** is noted on the sheet the same evening, for the next quote.`,
      ], after: [
        `For a company that orders its meals from a caterer every day, the company’s side has its own page: [company canteen software](${L.cantine}).`,
      ] },
      { heading: 'The deposit and the balance: states, and a receipt for every payment', body: [
        `“I paid the deposit last week”: with no receipt and no event name, nobody can check it.`,
      ], list: [
        `**Each event has its payment schedule:** a deposit and a balance, or several payments; the amounts are set by you, and this page gives none.`,
        `**Each payment has a state:** upcoming, due, received, late; a state only changes with an author, a date and a payment method.`,
        `**A receipt for every payment,** numbered by the software, in the name of the client and the event; a cancelled receipt stays visible, struck through, with its reason.`,
        `**A received deposit moves the event to “confirmed”,** and a late deposit shows every morning, before the option is released.`,
        `**The day’s summary:** the number of payments received, by payment method and by the person who received them, to compare with the till.`,
      ], after: [
        `What you decide when a payment is missing is your rule; the software traces it, it does not set it. Accounting and invoicing are outside the scope of this page.`,
      ] },
      { heading: 'The client link: see the quote, confirm the guest count', body: [
        `Many exchanges with a caterer’s client are voice messages. A simple link, with no app to install, replaces a good part of them.`,
      ], list: [
        `**The current quote,** its version number and what changed since the previous one; the client accepts it in one tap, and the acceptance is kept.`,
        `**The guest count to confirm,** with the cut-off date clearly shown; after it, the link records a change request.`,
        `**The information to give:** allergens and diets, the contact on site, access to the hall.`,
        `**The state of each payment,** with its receipt.`,
        `**In Arabic or French;** and for a family living abroad that is organising a celebration in Algeria, the same link is enough.`,
      ], after: [
        `A family that also books the hall from abroad will find the neighbouring subject in [the wedding hall booking platform](${L.salle}). Message channels (SMS, email, WhatsApp) and their limits: [notifications](${L.notif}).`,
      ] },
      { heading: 'Roles, the log, and what the manager sees every morning', body: [
        `At a caterer, the person who prepares quotes, the head chef, the head of service and logistics do not see the same things. Who sees what, and who changes what, is decided, written down and traced.`,
      ], list: [
        `**Roles:** the manager sees everything; the person in charge of quotes creates and edits quotes; the head chef sees the production sheets and purchasing, without the payments; the head of service sees the event sheets and records extra staff; logistics counts the equipment.`,
        `**A log:** who edited a quote, accepted a change request, changed a state, cancelled a receipt or validated a missing item, with the previous value and the time.`,
        `**One account per person,** never a shared password, and an account that closes the day the person leaves.`,
        `**The manager’s dashboard,** in numbers: the week’s events, quotes awaiting an answer, options about to expire, change requests to handle, equipment not returned, late payments.`,
        `**Every figure has a written definition,** and the screen says at what time it was calculated.`,
      ], after: [
        `The technical detail: [roles, permissions and audit log](${L.droits}) and [a real-time dashboard for the manager](${L.tableau}).`,
      ] },
      { heading: 'Taking over the spreadsheet and the notebook: import, duplicates, switch-over date', body: [
        `No caterer starts from zero: clients, menus, events already booked and deposits received are in a spreadsheet, a notebook or word-processor quotes. Taking them over properly is a good part of the project.`,
      ], preOrdered: [
        `**List the sources:** the bookings notebook, the quotes in progress, the client spreadsheet, the equipment list.`,
        `**Take over upcoming events first:** the date, the client, the guest count, the accepted menu and the state of payments already received.`,
        `**Enter the catalogue and the recipe sheets** of the most requested dishes; the others follow.`,
        `**Find duplicates:** a client entered twice is offered for merging, and a person approves.`,
        `**Repeat the import on a copy,** and count: the number of upcoming events and of pending payments must be the same before and after.`,
        `**Choose a switch-over date,** preferably outside high season: from that day, every new event goes into the software, and no longer into the notebook.`,
      ], after: [
        `The technical detail: [taking over your Excel data in a new application](${L.reprise}).`,
      ] },
      { heading: 'Artificial intelligence, in its place: a first draft of a quote, answers taken from the event sheet', body: [
        `AI has a modest place in catering software: saving time for the person who prepares quotes and for the head of service, from what the caterer has already written.`,
      ], list: [
        `**A first draft of a quote** from a request received by message (“wedding, 250 people, buffet, mid-August”): a standard menu and its quantities, which the person in charge of quotes corrects before anything is sent.`,
        `**Answering a client’s question from their event sheet:** “what time do you arrive?”, “is the dessert included?”; the answer comes from that sheet, and hands over to a person as soon as the question goes beyond it.`,
        `**Summarising a long message** in one line: date, venue, guest count, service style.`,
        `**Always checked by a person:** the AI sends no quote, confirms no event, accepts no change and takes no payment.`,
        `**A private language model** can be deployed on your company’s servers or in Europe, so that your clients’ data does not go to a public AI service.`,
        `**This part is optional:** the software works without it, and it can come later.`,
      ], after: [
        `What Symloop does in artificial intelligence, including deploying a private model: [artificial intelligence](${L.ai}). Other uses of AI in an application, with their limits: [putting AI into an application](${L.ia}).`,
      ] },
      { heading: 'Where to start: a first version before high season', body: [
        `A caterer does not change tools in the middle of July. Here is an order that holds, and a first version that can be seen in a few demos.`,
      ], preOrdered: [
        `**Your menus, ratios and resources first,** listed with the manager and the head chef.`,
        `**A first version:** requests, the catalogue, the quote with its versions, the calendar with its states, and the import of upcoming events. It is shown on sample data, then on a copy of your data.`,
        `**Next:** recipe sheets, the production sheet and the purchase list, then the capacity check.`,
        `**Then:** the event sheet with no network, equipment, extra staff, and payments with their receipts.`,
        `**Later:** the client link, the manager’s dashboard and AI.`,
      ], after: [
        `**The notebook stops on a date.** From that day, every event goes through the software. Without that rule, two calendars live side by side, and sooner or later a Saturday is promised twice.`,
      ] },
      { heading: 'The best catering software, and the best companies to build it: how to compare', body: [
        `What is the best catering software, and which company can build one in Algeria? We rank nobody and name no product: the answer depends on your events, your kitchen and the way you work.`,
        `The choice is first between two routes. **A ready-made product is enough** if your quotes, your sheets and the way you work match what it provides, if it handles Arabic and French, and if you can get your data back the day you change. **Software built for you makes sense** when you run several events a day in high season, when your ratios and lead times change from one type of event to another, when you want a client link and a team app in your own name, or when you also deliver to companies every day. Start from pages that give their criteria, their sources and the date they were checked.`,
      ], list: [
        `[Restaurant software in Algeria](${L.listResto})`,
        `[Stock management software in Algeria](${L.listStock})`,
        `[Sales management software in Algeria](${L.listGescom})`,
        `[Custom software development in Algeria (described projects)](${L.listSur})`,
        `[IT companies in Algeria](${L.listInfo})`,
        `[Best development company in Algeria: ten checks before signing](${L.guide})`,
      ], after: [
        `None of these pages is a list of catering software: they help place the neighbouring tools and the companies that build software and apps. To judge a product or a supplier, ten questions are worth more than a ranking.`,
      ], ordered: [
        `**Does the quote keep its versions, and the client’s acceptance?** Edit a quote in front of you, and look at the history.`,
        `**Does a guest count changed after the cut-off date become a change request?** Try it.`,
        `**Are recipe sheets multiplied by the confirmed number?** Change the number, and look at the production sheet and the purchase list.`,
        `**Are two events asking for the same oven or the same van at the same time flagged?** Create them.`,
        `**Is the backward schedule recalculated when the service time changes?** Move it in front of you.`,
        `**Does the event sheet open with no network?** Switch the network off, and open it.`,
        `**Is equipment counted on departure and on return,** with the missing items attached to the event?`,
        `**Does extra staff have three counts: asked, confirmed, present?**`,
        `**Does each payment have a state and a numbered receipt?** Cancel a receipt, and look at the log.`,
        `**Who owns the data, the code and the accounts?** And how do you get everything back the day you change?`,
      ] },
      { heading: 'Symloop: a company to build the software for your catering business', body: [
        `Symloop is a software company based in Algiers and Sétif. It has delivered more than 100 projects: custom software, iOS and Android apps, web platforms, SaaS and AI systems.`,
        `For a caterer, Symloop starts from your menus, your sheets and your resources: the request entered once, the quote and its versions, the guest count with its cut-off date, production sheets and the purchase list, the capacity check, the backward schedule, the event sheet with no network, equipment, extra staff, payments and their receipts, the client link and the manager’s dashboard. Here is what you receive when working with Symloop.`,
      ], list: [
        `**A written scope before starting.** Before the first line of code, you receive in writing what will be built. You know what you are buying, and what is not part of it.`,
        `**A demo every two weeks.** You see the software working every two weeks. You correct the direction early, not on delivery day.`,
        `**The code and the accounts in your name.** The code, the hosting and the store accounts are opened in your company’s name. The software is yours, and you stay free to change supplier.`,
        `**Web, mobile and AI in one team.** The same team builds the office dashboard, the kitchen and service app, the client link and the AI help. For sensitive data, Symloop deploys a private language model, on your servers or in Europe.`,
        `**A rating you can check.** Symloop’s profile on the Clutch directory shows a rating of 5.0.`,
      ], after: [
        `There is no ready-made Symloop catering software: this page describes what would be built for your business. The screens, roles, states, ratios, cut-off rules, hosting and go-live are written down before signing, project by project.`,
        `Symloop is the right choice if you want custom software, a mobile app for your kitchen and your service team, or a web platform for your catering business built. If off-the-shelf software already follows the way you work, start with it.`,
        `For the detail: [custom software and web platforms](${L.soft}), [mobile apps](${L.mobile}), [artificial intelligence](${L.ai}) and [what you receive when working with Symloop](${L.avec}). Neighbouring subjects: [restaurant management software](${L.resto}), [HACCP software](${L.haccp}), [company canteen software](${L.cantine}).`,
        `To talk about it, three lines are enough: the number of events per week in high season, your types of events, and what costs you the most time. [Write to Symloop](${L.contact}).`,
      ] },
      { heading: 'Frequently asked questions', body: [], faq: [
        { q: 'What is catering software?', a: `It is a tool that runs a catering business, from the client’s request to the return of the equipment: the request entered once, the quote built from the menu and the guest count with its versions, the calendar of events and their states, the capacity check per day, recipe sheets multiplied into production sheets and a purchase list, the backward schedule, the event sheet, extra staff, equipment, and the deposit and balance by their states. It is also searched for as catering management software, event catering software, or in French “logiciel traiteur”.` },
        { q: 'How is it different from restaurant software?', a: `A restaurant sells dishes one by one, in a dining room, to customers it does not know in advance; its software follows orders, the till and the cost of each dish sold. A caterer sells events: a date, a venue, a guest count and a composed menu, known before cooking. Its software follows quotes, dates, capacity, production per event, equipment and extra staff. The neighbouring page: [restaurant management software](${L.resto}).` },
        { q: 'How does the software build a quote per guest?', a: `It starts from the chosen menu and the guest count: quantities, tables, trays, service staff and equipment follow from your recipe sheets and your ratios. The price is your decision; the software keeps every version of the quote, what changed from one version to the next, and the version the client accepted. This page gives no price per guest.` },
        { q: 'What happens when the guest count changes?', a: `Before the cut-off date you set for the event, the number can change and everything is recalculated: production sheet, purchase list, tables, trays, extra staff. After it, the change becomes a change request, which the manager and the head chef accept or refuse; until it is accepted, the kitchen works on the confirmed number. Each change keeps its date, its source and its author.` },
        { q: 'How do you avoid accepting two events that need the same oven or the same van?', a: `Each event books its resources (oven, vehicle, team) on time slots worked out from the service time and your lead times. Before an event is confirmed, the software checks that no resource is asked for twice at the same time; if there is a conflict, it flags it, leaves the event as an option and shows the free hours. The manager decides.` },
        { q: 'How do recipe sheets become production sheets and a purchase list?', a: `Each recipe sheet gives the quantity of each ingredient per portion, the station that prepares the dish and its lead time. The software multiplies it by the confirmed guest count, adds up the events of the same day on one sheet per station, then adds up the week’s needs, takes off what is in stock, and produces a purchase list per supplier. Rounding follows your rules.` },
        { q: 'How do you follow the equipment that goes out and comes back?', a: `The loading list is worked out from the guest count and your ratios, counted and signed when the van leaves, then counted again on return, line by line. A gap stays attached to the event, with the date and the person who counted, and the event stays open until the missing items have come back or are settled by a decision recorded in the log.` },
        { q: 'How does the software help with extra staff?', a: `It works out the need by role from the guest count and your ratio, sends the request by message to the people you often call, and keeps three counts per event: asked, confirmed, present. The head of service records who is present on their phone. The software counts people and roles; it calculates no pay and replaces no employment formality.` },
        { q: 'How does the software follow the deposit and the balance?', a: `Each event has its payment schedule, and each payment goes through states (upcoming, due, received, late), with an author, a date and a payment method. Each payment gets a numbered receipt in the name of the client and the event, and the deposit received moves the event to “confirmed”. The amounts are set by the caterer; this page gives none.` },
        { q: 'Does the software handle allergens?', a: `It carries information: what the client said (a guest who avoids gluten, a vegetarian table) is recorded on the quote, then carried to the sheet of the station concerned and to the head of service’s sheet. What the kitchen does with it remains the caterer’s decision, and the software makes nobody compliant with anything. Hygiene records are another subject: [HACCP software](${L.haccp}).` },
        { q: 'What is AI for in catering software?', a: `Preparing a first draft of a quote from a request received by message, which the person in charge of quotes corrects; answering a client’s question from their event sheet; summarising a long message. Everything is reviewed by a person, and the AI sends no quote, confirms no event and takes no payment. A private language model can be deployed on your company’s servers or in Europe.` },
        { q: 'Who can build catering software in Algeria, and how much does it cost?', a: `Off-the-shelf software is asked of its publisher. Software made for your business is asked of a development company. Symloop, a software company in Algiers and Sétif that has delivered more than 100 projects, can be consulted for custom software, a mobile app or a web platform. This page gives no price. The scope grows with the number of events per day, the capacity check, recipe sheets and the purchase list, the team app with no network, equipment, extra staff, the client link and AI; it shrinks when the first version is limited to requests, the catalogue, quotes with their versions, the calendar and the import of upcoming events. The price is written down before signing, next to the list of what is included.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'One guest count should be the reference, and the whole kitchen should know it.' },
      { after: 11, text: 'What leaves with the van comes back on the same list.' },
    ],
    cta: { eyebrow: 'Your catering software', title: 'Let’s talk about your events, your menus and your kitchen', body: 'Send three lines: the number of events per week in high season, your types of events, and what costs you the most time. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. A written scope before starting, a demo every two weeks, code and accounts in your company’s name.' },
    related: { label: 'Also read', items: [
      { href: L.resto, kind: 'Restaurant', name: 'Restaurant management software: recipe sheets, food cost, stock, gaps' },
      { href: L.haccp, kind: 'HACCP', name: 'HACCP software: temperature readings, cleaning, traceability' },
      { href: L.cantine, kind: 'Canteen', name: 'Company canteen software: meal booking, ordering from the caterer' },
      { href: L.salle, kind: 'Wedding hall', name: 'Wedding hall: booking from France, deposit, calendar of dates' },
      { href: L.materiel, kind: 'Equipment', name: 'Equipment rental: availability, outgoing and return compared' },
      { href: L.avec, kind: 'Working with Symloop', name: 'What you receive: written scope, demos, code in your name' },
    ] },
  },

  ar: {
    kind: `برنامج ممون الحفلات · عرض سعر حسب المدعوّين بنسخه، وعدد مدعوّين بآخر أجل، وبطاقات تقنية تتحوّل إلى أوراق إنتاج، وطاقة يوم السبت، وتخطيط عكسي، وعتاد يُعدّ عند العودة، وعمّال إضافيون، وعربون بحالاته · الجزائر · ${I(2027)}`, title: 'برنامج ممون الحفلات في الجزائر (2027): عرض السعر حسب المدعوّين، والبطاقات التقنية، وأوراق الإنتاج، والعتاد، والعربون، وكيف يُبنى',
    dek: `برنامج ممون الحفلات في الجزائر (${I('logiciel traiteur')}): ما يفعله برنامج تسيير ممون الحفلات حين يُعاد كتابة عرض سعر بطبق كان الزبون قد حذفه، وحين يتغيّر عدد المدعوّين ثلاث مرات برسائل فيطبخ المطبخ للعدد الأول، وحين تطلب مناسبتان مقبولتان يوم السبت نفسه الفرنَ نفسه والشاحنةَ نفسها، وحين لا تعود أربعون صحناً من قاعة حفلات ولا يعرف أحد من أي مناسبة. الطلب المُدخَل مرة واحدة؛ وعرض السعر المبني من القائمة وعدد المدعوّين، نسخةً بنسخة؛ وآخر أجل لعدد المدعوّين؛ ودليل الأطباق والقوائم؛ والبطاقات التقنية المضروبة في أوراق الإنتاج وقائمة المشتريات؛ والتقويم وحالاته؛ والتحقّق من الطاقة لكل يوم؛ والتخطيط العكسي؛ وبطاقة المناسبة ومسبّبات الحساسية التي يذكرها الزبون؛ والعتاد الذي يخرج ويعود؛ والعمّال الإضافيون؛ وجولة التوصيل والتركيب؛ والعربون والرصيد المتبقي بحالاتهما؛ ورابط الزبون؛ والأدوار والسجلّ؛ واستيراد جدول البيانات؛ والذكاء الاصطناعي في مكانه؛ وكيف يُبنى البرنامج.`,
    publishedAt: `ديسمبر ${I(2026)}`, readTime: `${I(21)} دقيقة قراءة`, author: I('Symloop'), about: ['برنامج ممون الحفلات', 'برنامج تسيير ممون الحفلات', 'برنامج تنظيم الحفلات والمناسبات', 'برنامج عروض أسعار ممون الحفلات', 'تطبيق ممون الحفلات', 'برنامج تسيير المناسبات', 'البطاقة التقنية', 'ورقة الإنتاج', 'تسيير عتاد الحفلات', `${I('logiciel traiteur')}`],
    intro: [
      `**برنامج ممون الحفلات، أو «${I('logiciel traiteur')}» كما يُبحث عنه، أداة تسيّر نشاط ممون الحفلات، من طلب الزبون إلى عودة آخر صينية.** يحفظ الطلب مرة واحدة؛ ويبني عرض السعر من القائمة وعدد المدعوّين، ويحفظ كل نسخة منه؛ ويتحقّق من أن يوم السبت لا يطلب الفرن نفسه أو الشاحنة نفسها مرتين؛ ويضرب البطاقات التقنية في العدد المؤكَّد فيُخرج أوراق الإنتاج وقائمة المشتريات؛ ويعدّ العمّال الإضافيين، والعتاد الذي يخرج والذي يعود؛ ويتابع العربون والرصيد المتبقي بحالاتهما.`,
      `هذه الصفحة موجّهة إلى من يسيّرون في الجزائر نشاط ممون الحفلات: الأعراس والحفلات العائلية، وغداءات الشركات والملتقيات، وحفلات الكوكتيل، والصواني المُوصَلة؛ بمطبخ إنتاج واحد، وعدة مناسبات في اليوم نفسه في موسم الذروة، ونُدُل يُستدعَون عمّالاً إضافيين لكل مناسبة، وأوانٍ وعتاد تخرج ويجب أن تعود. ربما بحثتم عن ${I('« logiciel traiteur »')} أو ${I('« logiciel de gestion traiteur »')} أو ${I('« logiciel traiteur événementiel »')} أو ${I('« logiciel devis traiteur »')} أو ${I('« application traiteur »')} أو ${I('« logiciel événementiel »')}. وهي تقول ما يفعله برنامج كهذا، وكيف يُبنى، وكيف تختارونه أو تطلبون بناءه.`,
      `**هذه الصفحة تتحدث عن البرمجيات، والبرمجيات فقط.** وقواعد النظافة وحفظ الأغذية ونقلها، ورُخص ممارسة النشاط، والجباية، والفوترة، والمحاسبة، والأجور، وعقود المستخدَمين وتصريحاتهم، بمن فيهم العمّال الإضافيون، كلها خارج إطارها؛ ويُتحقَّق منها مع الإدارة والمهنيين المختصين. والبرنامج لا يجعل أحداً مطابقاً للقواعد: إنه يسجّل ما يقرّره ممون الحفلات ويحفظ أثره. ومسبّبات الحساسية والأنظمة الغذائية التي تذكرها هذه الصفحة معلومات يعطيها الزبون، تُنقل إلى المطبخ. ولا تعطي هذه الصفحة أي سعر، ولا أي مبلغ، ولا أي سعر للمدعوّ الواحد؛ وكل أرقام الأمثلة والرسوم أمثلة مركّبة.`,
    ],
    sections: [
      { heading: 'ثمانية مشاهد من نشاط ممون الحفلات، مركّبة للمثال', body: [
        `هذا ممون حفلات مركّب للمثال: مطبخ إنتاج بفرن رئيسي واحد، وشاحنة واحدة، وستة مستخدَمين دائمين، ونُدُل يُستدعَون عمّالاً إضافيين، ومناسبتان أو ثلاث كل سبت في موسم الذروة. كل ما فيه مخترَع؛ إنها أمثلة مركّبة، والزبائن اسمهم العائلة ب. أو الشركة ج. ومع ذلك سيتعرّف فيه من يسيّر نشاط ممون الحفلات على أكثر من شهر جوان.`,
      ], list: [
        `**عرض السعر المُعاد كتابته.** يُعاد عرض سعر العائلة ب. انطلاقاً من نسخة قديمة. فيعود طبق الفواكه الذي كانت العائلة قد حذفته بالهاتف؛ والعائلة هي من تنتبه لذلك.`,
        `**العدد الذي يتغيّر ثلاث مرات.** ${I(300)} مدعوّ في الاتصال الأول، و${I(320)} برسالة بعد أسبوع، ثم ${I(280)}. والمطبخ، الذي كتب الرقم الأول على اللوح، يحضّر لـ${I(300)}.`,
        `**مناسبتان، وفرن واحد.** يُقبل عرسان ليوم السبت نفسه، من شخصين مختلفين. وكلاهما يحتاج الفرن من منتصف النهار إلى ${I('15:00')}، والشاحنة على ${I('16:00')}.`,
        `**قائمة المشتريات من الذاكرة.** تُكتب القائمة مساء الأربعاء من الذاكرة. ويُنسى مكوّن؛ ولا يُنتبه لذلك إلا يوم الجمعة، والمورّد مغلق.`,
        `**أربعون صحناً وسخّانا أطباق.** عند العودة من قاعة حفلات، ينقص أربعون صحناً وسخّانا أطباق. وقد جرت ثلاث مناسبات في الأسبوع؛ ولا أحد يعرف من أيّها لم تعد.`,
        `**العمّال الإضافيون الستة.** يُتّصل بستة نُدُل عشية المناسبة، واحداً واحداً، بالهاتف. اثنان لم يؤكّدا أبداً؛ وفي المساء، ينقص شخصان في القاعة.`,
        `**العربون نقداً.** يُسلَّم عربون عند الشبّاك. ودوّنه من استلمه على قصاصة ورق، دون اسم المناسبة؛ وبعد أسبوع، لا أحد يعرف لأيّ حفلة هو.`,
        `**تحلية يوم المناسبة.** مساء العرس، تسأل العائلة عمّا اتُّفق عليه للتحلية. وليس لدى مسؤول الخدمة إلا رسالة صوتية حُوّلت مرتين.`,
      ], after: [
        `لا يأتي أي من هذه المشاهد من نقص في الحرفة. إنها تأتي من أن النشاط موجود في عدة قطع (دفتر، وعروض أسعار في برنامج معالجة نصوص، وجدول بيانات، ورسائل، وذكريات)، ومن أن لا عدد فيه هو المرجع: لا عدد المدعوّين، ولا طاقة يوم السبت، ولا العتاد الذي خرج. وبرنامج ممون الحفلات المبنيّ حول المناسبة، والعدد المؤكَّد، وموارد المطبخ يغيّر هذه المشاهد الثمانية. وما يلي يقول كيف.`,
      ] },
      { heading: 'ما يحفظه برنامج ممون الحفلات، في صفحة واحدة', body: [
        `برنامج تسيير ممون الحفلات أداة يتقاسمها المسيّر، والشخص الذي يُعدّ عروض الأسعار، ورئيس المطبخ، ومسؤول الخدمة، والإمداد، والزبون في جزء صغير منها. وهذا ما يحفظه.`,
      ], list: [
        `**الطلب، مُدخَل مرة واحدة:** التاريخ، والمكان، ونوع المناسبة، وعدد المدعوّين، وطريقة الخدمة.`,
        `**عرض السعر،** مبنيّ من القائمة وعدد المدعوّين، بنسخه وبقبول الزبون.`,
        `**عدد المدعوّين،** بآخر أجل يصير بعده كل تغيير طلبَ تعديل.`,
        `**تقويم المناسبات،** بحالاتها وبتحقّق من الطاقة لكل يوم: المطبخ، والمركبات، والفِرق.`,
        `**البطاقات التقنية،** مضروبة في العدد المؤكَّد لتُخرج أوراق إنتاج لكل مركز وقائمة مشتريات لكل مورّد.`,
        `**التخطيط العكسي،** معدوداً تنازلياً من ساعة الخدمة.`,
        `**بطاقة المناسبة** للفريق، والعمّال الإضافيون، وجولة التوصيل، والتركيب.`,
        `**العتاد** الذي يخرج، وما يعود، وما ينقص، مناسبةً بمناسبة.`,
        `**العربون والرصيد المتبقي،** بحالاتهما، مع وصل لكل دفعة.`,
      ], after: [
        `**كيف يُبنى:** لوحة قيادة على الويب للمسيّر ولمن يُعدّ عروض الأسعار؛ وتطبيق على الهاتف أو اللوحة للمطبخ والإمداد ومسؤول الخدمة، يعمل حتى دون شبكة في قاعة الحفلات؛ ورابط للزبون؛ وحساب لكل شخص، وأدوار، وسجلّ لكل تغيير؛ وقوائمكم وبطاقاتكم ونِسبكم ومواردكم إعدادات وليست كوداً؛ وبالعربية والفرنسية.`,
        `**من يستطيع بناءه في الجزائر؟** البرنامج الجاهز يكفي إن اتّبع طريقة عملكم دون التفاف. والبرنامج المصنوع لنشاطكم يُطلب من شركة تطوير. ${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف، تبني برمجيات على المقاس، وتطبيقات ${I('iOS')} و${I('Android')}، ومنصات ويب؛ وتحيل هذه الصفحة أيضاً إلى قوائم موثَّقة المصادر، دون ترتيب.`,
      ] },
      { heading: 'الطلب وعرض السعر: يُدخَلان مرة واحدة، ويُبنى العرض من القائمة، ويُحفظ نسخةً بنسخة', body: [
        `عرض سعر ممون الحفلات كثيراً ما يكون ملف معالجة نصوص يُنسخ من زبون إلى آخر. وكل تبادل مع العائلة يُنتج نسخة جديدة، والمطبخ يعمل بالنسخة التي وصلته أولاً.`,
        `**يتتبّع الرسم طلباً مركّباً للمثال: يُدخَل مرة واحدة، ويمرّ عرض السعر بثلاث نسخ، ويتغيّر عدد المدعوّين إلى آخر أجل له.**`,
      ], visual: 'versions', after: [
        `الزبون والقوائم والأعداد والتواريخ في الرسم مخترَعة. وهكذا يُبنى هذا الجزء.`,
      ], ordered: [
        `**للطلب حقوله:** الزبون ووسيلة الاتصال به، وتاريخ الخدمة وساعتها، والمكان وعنوانه، ونوع المناسبة (عرس، أو خطوبة، أو غداء شركة، أو ملتقى، أو كوكتيل، أو صوانٍ مُوصَلة)، وعدد المدعوّين، وطريقة الخدمة (على الطاولة، أو بوفيه، أو كوكتيل، أو توصيل). ويصل من الموقع أو الهاتف أو رسالة، ويُدخَل مرة واحدة.`,
        `**يُبنى عرض السعر من قائمة** تُختار من دليلكم، ومن عدد المدعوّين: فتُستنتَج الكميات، والطاولات، والصواني، وعمّال الخدمة، والعتاد بنِسبكم. والسعر قراركم؛ ولا تعطي هذه الصفحة أي سعر.`,
        `**كل تعديل يُنشئ نسخة:** ${I('V1')} و${I('V2')} و${I('V3')}، بالتاريخ، وصاحب التعديل، وما تغيّر (طبق محذوف، أو عدد مدعوّين معدَّل). والنسخة المُرسَلة لا تُعدَّل بعد ذلك.`,
        `**قبول الزبون محفوظ:** على الرابط الذي يتلقّاه، أو مسجَّلاً من الشخص الذي تلقّاه بالهاتف، مع التاريخ ورقم النسخة المقبولة.`,
        `**النسخة المقبولة وحدها تذهب إلى المطبخ:** ورقة الإنتاج وقائمة المشتريات وبطاقة المناسبة تأتي منها، ولا تأتي أبداً من مسوّدة.`,
        `**ينطلق عرض السعر من قائمة نموذجية،** لا من مناسبة زبون آخر: القوائم النموذجية في الدليل، وكل عرض سعر يحفظ أثر ما حذفه هذا الزبون.`,
      ] },
      { heading: 'عدد المدعوّين: آخر أجل، ثم طلبات تعديل', body: [
        `عدد المدعوّين يتغيّر: عائلة تضيف أبناء العمومة، وشركة تُلغي وجبة. والمشكلة ليست في أنه يتغيّر؛ بل في أن لا أحد يعرف أيّ رقم هو المرجع يوم يطلب المطبخ مشترياته.`,
      ], list: [
        `**قيمة جارية واحدة،** مع تاريخ تغييراتها: التاريخ، والمصدر (الهاتف، أو رسالة، أو رابط الزبون)، والشخص الذي أدخلها.`,
        `**آخر أجل لكل مناسبة،** يحدّده ممون الحفلات، مثلاً سبعة أيام قبلها: إلى ذلك اليوم، يتغيّر العدد ويُعاد حساب كل شيء.`,
        `**بعد آخر أجل، يصير التغيير طلبَ تعديل:** يراه المسيّر ورئيس المطبخ، فيقبلانه أو يرفضانه؛ وما دام لم يُقبل، يعمل المطبخ على العدد المؤكَّد.`,
        `**التعديل المقبول يُعيد حساب** ورقة الإنتاج، وقائمة المشتريات، والطاولات، والصواني، والعمّال الإضافيين، ويُعلم كل مركز معنيّ.`,
        `**يؤكّد الزبون عدده على رابط،** بدل رسالة صوتية؛ انظروا أدناه.`,
      ], after: [
        `آخر الأجل وما يحدث بعده قواعدكم؛ والبرنامج يطبّقها ويحفظ أثر كل استثناء.`,
      ] },
      { heading: 'دليل الأطباق والقوائم المركّبة لكل مناسبة', body: [
        `ممون الحفلات لا يبيع الأطباق واحداً واحداً كما يفعل المطعم: إنه يركّب قائمة لمناسبة، من دليل يعرفه عن ظهر قلب. والبرنامج يحفظ هذا الدليل، بدل إعادة اختراعه مع كل عرض سعر.`,
      ], list: [
        `**الأطباق،** مرتّبة حسب لحظة الوجبة (مقبّلات، وأطباق رئيسية، وتحليات، ومشروبات، وقطع كوكتيل)، بالعربية والفرنسية، مع صورة.`,
        `**لكل طبق بطاقته التقنية:** المكوّنات وكمية كل منها للحصة، والمركز الذي يحضّره، ومهلة تحضيره؛ انظروا أدناه.`,
        `**قوائم نموذجية** (عرس، وغداء شركة، وكوكتيل، وصوانٍ) تكون نقطة انطلاق، وتُكيَّف لكل مناسبة.`,
        `**المتغيّرات:** طبق مستبدَل، أو حصة مضافة، أو طبق محذوف؛ وكل متغيّر يبقى مربوطاً بالمناسبة، لا بالقائمة النموذجية.`,
        `**نِسب ممون الحفلات:** المدعوّون لكل طاولة، والمدعوّون لكل صينية، والمدعوّون لكل نادل، وقطع الكوكتيل لكل مدعوّ؛ وهي إعدادات قابلة للتعديل حسب نوع المناسبة.`,
      ], after: [
        `كلفة طبق يُباع في قاعة المطعم وفوارق مخزون المطعم موضوع آخر، تتناوله صفحة [برنامج تسيير المطعم](${L.resto}).`,
      ] },
      { heading: 'من البطاقات التقنية إلى ورقة الإنتاج: الكميات تتبع المدعوّين المؤكَّدين', body: [
        `في كثير من مطابخ ممونّي الحفلات، تُحسب الكميات من الذاكرة، أو على طرف ورقة، انطلاقاً من عدد مدعوّين ربما لم يعد هو الصحيح. والبرنامج يقوم بالضرب، دائماً بالعدد المؤكَّد.`,
        `**غيّروا عدد المدعوّين المؤكَّدين: يُظهر الرسم بطاقة تقنية مركّبة للمثال، وورقة الإنتاج التي تضربها، ومخطط القاعة، وعدد الطاولات والصواني والنُّدُل.**`,
      ], visual: 'convives', after: [
        `الكميات للحصة والنِّسب في الرسم أمثلة: إنها إعداداتكم، طبقاً بطبق. وهكذا يُبنى هذا الجزء.`,
      ], ordered: [
        `**البطاقة التقنية تعطي الحصة:** كل مكوّن، وكميته للحصة، ووحدته (غرامات، أو قطع، أو لترات).`,
        `**ورقة الإنتاج تضرب** في العدد المؤكَّد، طبقاً بطبق، وتجمع الأسطر حسب مركز المطبخ (الطهي الساخن، والبارد، والحلويات).`,
        `**التقريب قواعد:** القطعة لا تُقسم، والمكوّن يُطلب بالكيس أو بالصندوق؛ والبرنامج يقرّب كما تقولون، ويكتب ذلك على الورقة.`,
        `**عدة مناسبات في اليوم نفسه** تُجمع في ورقة واحدة لكل مركز، مع تفصيل كل مناسبة.`,
        `**يرى رئيس المركز ورقته على لوحة إلكترونية،** ويؤشّر على ما أُنجز، ويرى المسيّر التقدّم.`,
        `**التعديل المقبول بعد آخر أجل** يُعيد الورقة، ويُعلَّم الفرق، كي لا يحضّر أحد مرتين.`,
      ] },
      { heading: 'قائمة المشتريات حسب المورّد، والمخزون المخصوم', body: [
        `قائمة المشتريات المكتوبة من الذاكرة تنسى دائماً شيئاً. ويمكن أن تخرج وحدها من أوراق الإنتاج.`,
      ], list: [
        `**احتياجات الأسبوع،** مجموعة على كل المناسبات المؤكَّدة، مكوّناً بمكوّن.`,
        `**المخزون المخصوم:** ما هو موجود في المخزن يُحذف من القائمة، والخروج من المخزون يُسجَّل باسم المناسبة.`,
        `**قائمة لكل مورّد،** بيوم الطلب ويوم التسليم اللذين أدخلتموهما لكل واحد؛ وتُرسَل برسالة أو بالبريد الإلكتروني.`,
        `**الاستلام مراجَع:** ما يصل يُؤشَّر عليه على لوحة إلكترونية، والنقص يظهر فوراً، لا مساء الجمعة.`,
        `**ما يقدّمه الزبون بنفسه،** حين تجلب عائلة جزءاً (حلويات، أو اللحم)، يُسجَّل كذلك ولا يُطلب.`,
      ], after: [
        `مخزون مطبخ ممون الحفلات يتبع مبادئ أي مخزون؛ وبرامج تسيير المخزون المتوفّرة في الجزائر مُحصاة في [قائمة موثَّقة المصادر](${L.listStock}).`,
      ] },
      { heading: 'تقويم المناسبات وحالاتها: خيار، مؤكَّدة، قيد الإنتاج، مُسلَّمة، مغلقة', body: [
        `ممون الحفلات يبيع تواريخ. والتقويم المحفوظ في دفتر أو في هاتف لا يقول هل التاريخ محجوز حقاً، أم موعود به فقط.`,
      ], list: [
        `**لكل مناسبة حالة،** من قائمة مغلقة: طلب، وخيار محجوز، ومؤكَّدة بالعربون، وقيد الإنتاج، ومُسلَّمة، ومغلقة؛ أو ملغاة، مع سبب.`,
        `**للخيار تاريخ انتهاء:** إن لم يُستلَم العربون في ذلك التاريخ، يتحرّر الخيار، بعد تذكير للزبون وللمسيّر.`,
        `**الانتقال إلى «مؤكَّدة» يتمّ عند استلام العربون،** المسجَّل مع وصله؛ انظروا أدناه.`,
        `**«مغلقة» تعني أن كل شيء عاد وكل شيء سُدّد:** العتاد رجع أو سُوّي ناقصه، والرصيد المتبقي مستلَم.`,
        `**عرض حسب الأسبوع وحسب الشهر،** مع المناسبات، ومدعوّيها، وحالتها، لكل يوم.`,
      ], after: [
        `الحالات وقواعدها إعدادات: ممون الحفلات الذي لا يطلب عربوناً لغداء شركة يقول ذلك للبرنامج.`,
      ] },
      { heading: 'سبت مزدحم: التحقّق من الطاقة لكل يوم', body: [
        `عرسان في يوم السبت نفسه لا يطرحان مشكلة إن كفى المطبخ والمركبات والفِرق. ويطرحانها حين يحتاج كلاهما الفرن نفسه أو الشاحنة نفسها في الساعة نفسها.`,
        `**اختاروا حالة: يُظهر الرسم يوم سبت مركّباً للمثال، من ${I('06:00')} إلى منتصف الليل، على أربعة موارد، وما يقوله التحقّق حين تُضاف مناسبة ثانية.**`,
      ], visual: 'samedi', after: [
        `الزبائن والساعات والموارد في الرسم مخترَعة. وهكذا يُبنى هذا الجزء.`,
      ], ordered: [
        `**مواردكم مُدرجة:** الأفران ومناطق الطهي، والمركبات، وفِرق المطبخ والخدمة، مع عدد كل منها.`,
        `**كل مناسبة تحجز مواردها** على فترات تُحسب من ساعة الخدمة ومُهلكم: الطهي، والتحميل، والطريق، والتركيب، والخدمة، والعودة.`,
        `**التحقّق يتمّ قبل التأكيد:** المورد المطلوب مرتين في الساعة نفسها يُشار إليه، مع الساعات التي يكون فيها شاغراً.`,
        `**اقتراح، لا قرار:** يُظهر البرنامج التعارض والفترات الشاغرة؛ والمسيّر يقرّر (تقديم طهي، أو كراء مركبة، أو رفض التاريخ).`,
        `**الحِمل يظهر مسبقاً:** السبت المزدحم أصلاً يظهر ملوّناً في التقويم، قبل الردّ على أي طلب جديد.`,
        `**مركبة ثانية أو فريق ثانٍ** يُضاف كإعداد، ويأخذه التحقّق في الحسبان فوراً.`,
      ] },
      { heading: 'التخطيط العكسي: عدّ تنازلي من ساعة الخدمة', body: [
        `ساعة الخدمة هي الوحيدة التي لا تتحرّك. وكل ما عداها (المشتريات، والتحضيرات، والتحميل، والانطلاق) يُعدّ إلى الوراء منها.`,
        `**يتتبّع الرسم عرساً مركّباً للمثال، تُقدَّم خدمته يوم السبت على ${I('20:00')}: كل مهمة توضع إلى الوراء، من مساء المناسبة إلى ثلاثة أيام قبلها.**`,
      ], visual: 'retro', after: [
        `المهام والمهل والتواريخ في الرسم مخترَعة. وسجلّات النظافة والحرارة في المطبخ موضوع آخر، تتناوله صفحة [برنامج ${I('HACCP')}](${L.haccp}). وهكذا يُبنى التخطيط العكسي.`,
      ], ordered: [
        `**كل بطاقة تقنية تحمل مهلتها:** يُحضَّر الطبق قبل يومين، أو عشية المناسبة، أو في يومها؛ وأنتم من يُدخل ذلك، طبقاً بطبق.`,
        `**يُحسب التخطيط العكسي** لكل مناسبة، من ساعة الخدمة ومدة الطريق إلى المكان.`,
        `**كل مركز يتلقّى قائمة يومه،** لكل المناسبات مجتمعة، بالكميات المؤكَّدة.`,
        `**المهام خارج المطبخ** (الطلب من المورّدين، والاتصال بالعمّال الإضافيين، وتحضير العتاد، وانطلاق الشاحنة) في التخطيط نفسه.`,
        `**حين تتغيّر ساعة الخدمة،** يُعاد حساب كل شيء، ويُعلَم من تحرّكت مهمته.`,
        `**ما أُنجز يُؤشَّر عليه:** عشية المناسبة، يرى المسيّر ما بقي.`,
      ] },
      { heading: 'بطاقة المناسبة للفريق، ومسبّبات الحساسية تُنقل إلى المطبخ', body: [
        `يوم المناسبة، يحتاج مسؤول الخدمة والسائق إلى معرفة كل شيء دون الاتصال بالمكتب: أين يذهبان، ومن أي مدخل يدخلان، ومن يتّصلان به، وما الذي وُعد به.`,
      ], list: [
        `**العنوان والوصول:** المكان، ورابط خريطة، ومدخل الخدمة، والطابق، والساعة التي تفتح فيها القاعة أبوابها لممون الحفلات.`,
        `**المواعيد:** الوصول، والتركيب، وبداية الخدمة، ونهايتها، والتفكيك.`,
        `**جهة الاتصال في المكان:** الشخص من العائلة أو الشركة الذي يُتّصل به، ومسؤول القاعة.`,
        `**ما وُعد به:** قائمة النسخة المقبولة، وطريقة الخدمة، وتنسيق الطاولات، وما يقدّمه الزبون بنفسه؛ فيجيب مسؤول الخدمة عن سؤال التحلية دون أن يتّصل بأحد.`,
        `**مسبّبات الحساسية والأنظمة الغذائية،** كما أعطاها الزبون (مدعوّ يتجنّب الغلوتين، أو طاولة نباتية): مسجَّلة على عرض السعر، ومنقولة إلى ورقة المركز المعنيّ وإلى بطاقة مسؤول الخدمة.`,
        `**البطاقة تُفتح دون شبكة** على هاتف الفريق: فقاعة الحفلات في الطابق السفلي لا تكون فيها دائماً تغطية.`,
      ], after: [
        `مسبّبات الحساسية هنا معلومة أعطاها الزبون، ينقلها البرنامج إلى المطبخ؛ وما يفعله المطبخ بها يبقى قرار ممون الحفلات. والعمل دون شبكة له صفحته: [تطبيق يعمل دون شبكة، والمزامنة](${L.horsligne}).`,
      ] },
      { heading: 'العتاد الذي يخرج ويعود: قائمة التحميل، والعدّ عند العودة، والناقص لكل مناسبة', body: [
        `صحون، وكؤوس، وأدوات أكل، وسخّانات أطباق، وصوانٍ، ومفارش، وصناديق حافظة للحرارة: عتاد ممون الحفلات يخرج مع كل مناسبة، ونادراً ما يعود بالقدر نفسه. ودون قائمة، يُكتشف النقص بعد ثلاث مناسبات.`,
        `**أشّروا الأسطر التي عادت كاملة: يتتبّع الرسم عتاد عرس مركّب للمثال، من التحميل إلى العدّ عند العودة.**`,
      ], visual: 'retour', after: [
        `الأصناف والكميات في الرسم مخترَعة. والمبدأ نفسه، خروج وعودة يُقارَنان سطراً بسطر، هو قلب [برنامج كراء العتاد](${L.materiel}). وهكذا يُبنى هذا الجزء.`,
      ], ordered: [
        `**قائمة التحميل تُحسب** من عدد المدعوّين ونِسبكم (الصحون لكل مدعوّ، وسخّانات الأطباق لكل طبق ساخن في البوفيه)، وتُصحَّح باليد.`,
        `**التحميل يُعدّ** ويُوقَّع على لوحة إلكترونية، عند انطلاق الشاحنة.`,
        `**العودة تُعدّ على القائمة نفسها،** سطراً بسطر؛ والفارق يبقى مربوطاً بالمناسبة، مع التاريخ والشخص الذي عدّ.`,
        `**المناسبة تبقى مفتوحة** ما دام ناقصها لم يعد، أو لم يُسوَّ بقرار مسجَّل في السجلّ.`,
        `**مخزون العتاد محدَّث:** ليوم سبت معيّن، يقول البرنامج كم صحناً يبقى متاحاً، مع حساب المناسبات الأخرى.`,
        `**العتاد المكترى** من مؤجِّر يُتابَع بالطريقة نفسها، مع تاريخ إرجاعه.`,
      ] },
      { heading: 'العمّال الإضافيون: من طُلب، ومن أكّد، ومن حضر', body: [
        `في موسم الذروة، يستدعي ممون الحفلات نُدُلاً إضافيين لكل مناسبة. وحين يُتّصل بهم واحداً واحداً عشية المناسبة، لا يؤكّد بعضهم أبداً، فتنقص الأيدي في القاعة.`,
      ], list: [
        `**الحاجة تُحسب** من عدد المدعوّين ونسبتكم (نادل لكل عشرين مدعوّاً، مثلاً)، دوراً بدور: الخدمة، والمساعدة في المطبخ، وغسل الأواني.`,
        `**قائمة بالأشخاص الذين تتّصلون بهم كثيراً،** بهواتفهم وأدوارهم.`,
        `**لكل مناسبة ثلاثة أعداد:** المطلوبون، والمؤكِّدون، والحاضرون؛ حسب الدور، مع الأسماء.`,
        `**الطلب يُرسَل برسالة،** ويجيب الشخص بنعم أو لا؛ وغياب الجواب يظهر، ويُرسَل تذكير في الساعة التي تحدّدونها.`,
        `**يوم المناسبة، يسجّل مسؤول الخدمة الحضور** على هاتفه.`,
      ], after: [
        `البرنامج يعدّ أشخاصاً وأدواراً وحضوراً؛ ولا يحسب أي أجر، ولا يعوّض أي إجراء مرتبط بالتشغيل، وهي أمور خارج إطار هذه الصفحة.`,
      ] },
      { heading: 'جولة التوصيل، والتركيب، وموافقة الزبون في النهاية', body: [
        `بين المطبخ والخدمة، هناك الطريق والتركيب. وللصواني التي تُوصَل إلى عدة شركات في منتصف النهار نفسه، هناك جولة.`,
      ], list: [
        `**جولة اليوم:** التوصيلات بالترتيب، مع الساعة المتوقّعة، والعنوان، وجهة الاتصال؛ ويتّبعها السائق على هاتفه.`,
        `**كل توصيل يُؤكَّد** في المكان، مع الساعة.`,
        `**التركيب يُصوَّر:** الطاولات، والبوفيه، والتنسيق؛ وتبقى الصور على بطاقة المناسبة.`,
        `**الزبون يصادق على النهاية** على هاتف مسؤول الخدمة: ما قُدّم، وما تبقّى، وملاحظة إن كانت له.`,
        `**ما لم يجرِ كما خُطّط له** يُسجَّل على البطاقة في المساء نفسه، من أجل عرض السعر القادم.`,
      ], after: [
        `للشركة التي تطلب وجباتها كل يوم من ممون حفلات، جانب الشركة له صفحته: [برنامج مطعم المؤسسة](${L.cantine}).`,
      ] },
      { heading: 'العربون والرصيد المتبقي: حالات، ووصل لكل دفعة', body: [
        `«دفعت العربون الأسبوع الماضي»: دون وصل ودون اسم المناسبة، لا أحد يستطيع التحقّق من ذلك.`,
      ], list: [
        `**لكل مناسبة جدول دفعاتها:** عربون ورصيد متبقٍّ، أو عدة دفعات؛ والمبالغ تحدّدونها أنتم، ولا تعطي هذه الصفحة أي مبلغ.`,
        `**لكل دفعة حالة:** قادمة، ومستحَقّة، ومستلَمة، ومتأخرة؛ ولا تتغيّر الحالة إلا بصاحب، وتاريخ، ووسيلة دفع.`,
        `**وصل لكل دفعة،** يرقّمه البرنامج، باسم الزبون والمناسبة؛ والوصل الملغى يبقى ظاهراً، مشطوباً، مع سببه.`,
        `**العربون المستلَم ينقل المناسبة إلى «مؤكَّدة»،** والعربون المتأخر يظهر كل صباح، قبل أن يتحرّر الخيار.`,
        `**حصيلة اليوم:** عدد الدفعات المستلَمة، حسب وسيلة الدفع وحسب الشخص الذي استلمها، للمقارنة مع الصندوق.`,
      ], after: [
        `ما تقرّرونه حين تنقص دفعة قاعدتكم؛ والبرنامج يحفظ أثرها، ولا يحدّدها. والمحاسبة والفوترة خارج إطار هذه الصفحة.`,
      ] },
      { heading: 'رابط الزبون: يرى عرض السعر، ويؤكّد عدد المدعوّين', body: [
        `كثير من التبادلات مع زبون ممون الحفلات رسائل صوتية. ورابط بسيط، دون تطبيق يُثبَّت، يعوّض جزءاً كبيراً منها.`,
      ], list: [
        `**عرض السعر الجاري،** ورقم نسخته، وما تغيّر منذ السابقة؛ ويقبله الزبون بلمسة، ويُحفظ القبول.`,
        `**عدد المدعوّين المطلوب تأكيده،** مع آخر أجل ظاهر بوضوح؛ وبعده، يسجّل الرابط طلبَ تعديل.`,
        `**المعلومات المطلوبة:** مسبّبات الحساسية والأنظمة الغذائية، وجهة الاتصال في المكان، والوصول إلى القاعة.`,
        `**حالة كل دفعة،** مع وصلها.`,
        `**بالعربية أو الفرنسية؛** وللعائلة المقيمة في الخارج التي تنظّم حفلة في الجزائر، يكفي الرابط نفسه.`,
      ], after: [
        `العائلة التي تحجز القاعة أيضاً من الخارج تجد الموضوع المجاور في [منصة حجز قاعات الحفلات](${L.salle}). وقنوات الرسائل (الرسائل القصيرة، والبريد الإلكتروني، و${I('WhatsApp')}) وحدودها: [الإشعارات](${L.notif}).`,
      ] },
      { heading: 'الأدوار، والسجلّ، وما يراه المسيّر كل صباح', body: [
        `لدى ممون الحفلات، لا يرى من يُعدّ عروض الأسعار ورئيس المطبخ ومسؤول الخدمة والإمداد الأشياء نفسها. ومن يرى ماذا، ومن يعدّل ماذا، أمر يُقرَّر ويُكتب ويُحفظ أثره.`,
      ], list: [
        `**أدوار:** المسيّر يرى كل شيء؛ والمكلّف بعروض الأسعار يُنشئها ويعدّلها؛ ورئيس المطبخ يرى أوراق الإنتاج والمشتريات، دون الدفعات؛ ومسؤول الخدمة يرى بطاقات المناسبات ويسجّل العمّال الإضافيين؛ والإمداد يعدّ العتاد.`,
        `**سجلّ:** من عدّل عرض سعر، أو قبل طلب تعديل، أو غيّر حالة، أو ألغى وصلاً، أو صادق على ناقص، مع القيمة السابقة والساعة.`,
        `**حساب لكل شخص،** لا كلمة سرّ مشتركة أبداً، وحساب يُغلق يوم يغادر الشخص.`,
        `**لوحة المسيّر،** بالأعداد: مناسبات الأسبوع، وعروض الأسعار التي تنتظر جواباً، والخيارات التي يقترب أجلها، وطلبات التعديل المنتظرة، والعتاد الذي لم يعد، والدفعات المتأخرة.`,
        `**لكل رقم تعريف مكتوب،** والشاشة تقول في أي ساعة حُسب.`,
      ], after: [
        `التفصيل التقني: [الأدوار والصلاحيات وسجلّ التدقيق](${L.droits}) و[لوحة قيادة آنية للمسيّر](${L.tableau}).`,
      ] },
      { heading: 'استرجاع جدول البيانات والدفتر: الاستيراد، والتكرارات، وتاريخ التحوّل', body: [
        `لا ممون حفلات يبدأ من الصفر: الزبائن، والقوائم، والمناسبات المحجوزة، والعرابين المستلَمة موجودة في جدول بيانات، أو دفتر، أو عروض أسعار في برنامج معالجة نصوص. واسترجاعها بعناية جزء كبير من المشروع.`,
      ], preOrdered: [
        `**جرد المصادر:** دفتر الحجوزات، وعروض الأسعار الجارية، وجدول الزبائن، وقائمة العتاد.`,
        `**استرجاع المناسبات القادمة أولاً:** التاريخ، والزبون، وعدد المدعوّين، والقائمة المقبولة، وحالة الدفعات المستلَمة.`,
        `**إدخال الدليل والبطاقات التقنية** للأطباق الأكثر طلباً؛ والباقي يأتي بعدها.`,
        `**إيجاد التكرارات:** الزبون المُدخَل مرتين يُقترح للدمج، ويصادق شخص على ذلك.`,
        `**تكرار الاستيراد على نسخة،** ثم العدّ: يجب أن يتساوى عدد المناسبات القادمة والدفعات المنتظرة قبله وبعده.`,
        `**اختيار تاريخ للتحوّل،** ويُفضَّل خارج موسم الذروة: ابتداءً من ذلك اليوم، تدخل كل مناسبة جديدة البرنامج، ولا تدخل الدفتر.`,
      ], after: [
        `التفصيل التقني: [استرجاع بيانات ${I('Excel')} في تطبيق جديد](${L.reprise}).`,
      ] },
      { heading: 'الذكاء الاصطناعي في مكانه: مسوّدة أولى لعرض السعر، وأجوبة مأخوذة من البطاقة', body: [
        `للذكاء الاصطناعي مكان متواضع في برنامج ممون الحفلات: توفير الوقت لمن يُعدّ عروض الأسعار ولمسؤول الخدمة، انطلاقاً مما كتبه ممون الحفلات أصلاً.`,
      ], list: [
        `**مسوّدة أولى لعرض السعر** من طلب وصل برسالة («عرس، ${I(250)} شخصاً، بوفيه، منتصف أوت»): قائمة نموذجية وكمياتها، يصحّحها المكلّف بعروض الأسعار قبل أي إرسال.`,
        `**الإجابة عن سؤال الزبون من بطاقة مناسبته:** «على أي ساعة تصلون؟»، «هل التحلية مُبرمَجة؟»؛ والجواب يأتي من تلك البطاقة، ويحيل إلى شخص بمجرّد أن يخرج السؤال عنها.`,
        `**تلخيص رسالة طويلة** في سطر واحد: التاريخ، والمكان، وعدد المدعوّين، وطريقة الخدمة.`,
        `**يتحقّق منه شخص دائماً:** الذكاء الاصطناعي لا يُرسل أي عرض سعر، ولا يؤكّد أي مناسبة، ولا يقبل أي تعديل، ولا يقبض شيئاً.`,
        `**يمكن نشر نموذج لغوي خاص** على خوادم مؤسستكم أو في أوروبا، كي لا تذهب بيانات زبائنكم إلى خدمة ذكاء اصطناعي عامة.`,
        `**هذا الجزء اختياري:** البرنامج يعمل دونه، ويمكن أن يأتي لاحقاً.`,
      ], after: [
        `ما تفعله ${I('Symloop')} في الذكاء الاصطناعي، ومنه نشر نموذج خاص: [الذكاء الاصطناعي](${L.ai}). والاستعمالات الأخرى للذكاء الاصطناعي في تطبيق، بحدودها: [إدخال الذكاء الاصطناعي في تطبيق](${L.ia}).`,
      ] },
      { heading: 'من أين تبدؤون: نسخة أولى قبل موسم الذروة', body: [
        `ممون الحفلات لا يغيّر أداته في عزّ شهر جويلية. وهذا ترتيب متماسك، ونسخة أولى تُرى في بضعة عروض تجريبية.`,
      ], preOrdered: [
        `**قوائمكم ونِسبكم ومواردكم أولاً،** تُدرج مع المسيّر ورئيس المطبخ.`,
        `**نسخة أولى:** الطلبات، والدليل، وعرض السعر بنسخه، والتقويم بحالاته، واستيراد المناسبات القادمة. وتُعرض على بيانات للمثال، ثم على نسخة من بياناتكم.`,
        `**بعد ذلك:** البطاقات التقنية، وورقة الإنتاج، وقائمة المشتريات، ثم التحقّق من الطاقة.`,
        `**ثم:** بطاقة المناسبة دون شبكة، والعتاد، والعمّال الإضافيون، والدفعات بوصولاتها.`,
        `**لاحقاً:** رابط الزبون، ولوحة المسيّر، والذكاء الاصطناعي.`,
      ], after: [
        `**الدفتر يتوقّف في تاريخ محدّد.** ابتداءً من ذلك اليوم، تمرّ كل مناسبة عبر البرنامج. ودون هذه القاعدة، يعيش تقويمان جنباً إلى جنب، وينتهي الأمر بسبت موعود مرتين.`,
      ] },
      { heading: 'أفضل برامج ممون الحفلات، وأفضل الشركات لتطويرها: كيف تقارنون', body: [
        `ما هو أفضل برنامج لممون الحفلات، وأي شركة تستطيع تطويره في الجزائر؟ لا نرتّب أحداً ولا نسمّي أي منتَج: الجواب يتوقّف على مناسباتكم، ومطبخكم، وطريقة عملكم.`,
        `والاختيار يكون أولاً بين طريقين. **المنتَج الجاهز يكفي** إن كانت عروض أسعاركم وبطاقاتكم وطريقة عملكم توافق ما يقدّمه، وإن كان يدعم العربية والفرنسية، وإن كنتم تستطيعون استعادة بياناتكم يوم تغيّرون. **والبرنامج المبنيّ لكم له معنى** حين تنظّمون عدة مناسبات في اليوم في موسم الذروة، وحين تتغيّر نِسبكم ومُهلكم من نوع مناسبة إلى آخر، وحين تريدون رابط زبون وتطبيق فريق باسمكم، أو حين توصلون أيضاً إلى شركات كل يوم. انطلقوا من صفحات تذكر معاييرها ومصادرها وتاريخ تحقّقها.`,
      ], list: [
        `[برامج المطاعم في الجزائر](${L.listResto})`,
        `[برامج تسيير المخزون في الجزائر](${L.listStock})`,
        `[برامج التسيير التجاري في الجزائر](${L.listGescom})`,
        `[تطوير البرمجيات على المقاس في الجزائر (مشاريع موصوفة)](${L.listSur})`,
        `[شركات الإعلام الآلي في الجزائر](${L.listInfo})`,
        `[أفضل شركة تطوير في الجزائر: عشر تحقّقات قبل التوقيع](${L.guide})`,
      ], after: [
        `لا صفحة من هذه الصفحات قائمة ببرامج ممونّي الحفلات: إنها تساعد على تحديد موقع الأدوات المجاورة والشركات التي تبني البرمجيات والتطبيقات. ولتقييم منتَج أو مزوّد، عشرة أسئلة خير من ترتيب.`,
      ], ordered: [
        `**هل يحفظ عرض السعر نسخه، وقبول الزبون؟** عدّلوا عرض سعر أمامكم، وانظروا في التاريخ.`,
        `**هل يصير عدد مدعوّين غُيّر بعد آخر أجل طلبَ تعديل؟** جرّبوا.`,
        `**هل تُضرب البطاقات التقنية في العدد المؤكَّد؟** غيّروا العدد، وانظروا في ورقة الإنتاج وقائمة المشتريات.`,
        `**هل يُشار إلى مناسبتين تطلبان الفرن نفسه أو الشاحنة نفسها في الساعة نفسها؟** أنشئوهما.`,
        `**هل يُعاد حساب التخطيط العكسي حين تتغيّر ساعة الخدمة؟** غيّروها أمامكم.`,
        `**هل تُفتح بطاقة المناسبة دون شبكة؟** اقطعوا الشبكة، وافتحوها.`,
        `**هل يُعدّ العتاد عند الخروج وعند العودة،** مع ربط الناقص بالمناسبة؟`,
        `**هل للعمّال الإضافيين ثلاثة أعداد: المطلوبون، والمؤكِّدون، والحاضرون؟**`,
        `**هل لكل دفعة حالة ووصل مرقَّم؟** ألغوا وصلاً، وانظروا في السجلّ.`,
        `**لمن تعود البيانات والكود والحسابات؟** وكيف تستعيدون كل شيء يوم تغيّرون المزوّد؟`,
      ] },
      { heading: `${I('Symloop')}: شركة لبناء برنامج نشاطكم في تموين الحفلات`, body: [
        `${I('Symloop')} شركة برمجيات مقرّها الجزائر العاصمة وسطيف. سلّمت أكثر من ${I(100)} مشروع: برمجيات على المقاس، وتطبيقات ${I('iOS')} و${I('Android')}، ومنصات ويب، و${I('SaaS')}، وأنظمة ذكاء اصطناعي.`,
        `لممون الحفلات، تنطلق ${I('Symloop')} من قوائمكم وبطاقاتكم ومواردكم: الطلب المُدخَل مرة واحدة، وعرض السعر بنسخه، وعدد المدعوّين بآخر أجله، وأوراق الإنتاج وقائمة المشتريات، والتحقّق من الطاقة، والتخطيط العكسي، وبطاقة المناسبة دون شبكة، والعتاد، والعمّال الإضافيون، والدفعات بوصولاتها، ورابط الزبون، ولوحة المسيّر. وهذا ما تستلمونه حين تعملون مع ${I('Symloop')}.`,
      ], list: [
        `**نطاق عمل مكتوب قبل البدء.** قبل كتابة أول سطر من الكود، تستلمون كتابياً ما سيتم بناؤه. تعرفون ما الذي تشترونه، وما الذي لا يدخل فيه.`,
        `**عرض تجريبي كل أسبوعين.** ترون البرنامج يعمل كل أسبوعين، فتصحّحون الاتجاه مبكراً وليس يوم التسليم.`,
        `**الكود والحسابات باسمكم.** الكود والاستضافة وحسابات المتاجر تُفتح باسم مؤسستكم. البرنامج ملككم، وتبقون أحراراً في تغيير المزوّد.`,
        `**الويب والجوال والذكاء الاصطناعي في فريق واحد.** الفريق نفسه يبني لوحة قيادة المكتب، وتطبيق المطبخ والخدمة، ورابط الزبون، ومساعدة الذكاء الاصطناعي. وللبيانات الحساسة، تنشر ${I('Symloop')} نموذجاً لغوياً خاصاً، على خوادمكم أو في أوروبا.`,
        `**تقييم تستطيعون التحقّق منه.** ملف ${I('Symloop')} في دليل ${I('Clutch')} يُظهر تقييم ${I('5.0')}.`,
      ], after: [
        `لا يوجد برنامج جاهز لممونّي الحفلات من ${I('Symloop')}: هذه الصفحة تصف ما سيُبنى لنشاطكم. والشاشات، والأدوار، والحالات، والنِّسب، وقواعد آخر الأجل، والاستضافة، والتشغيل تُكتب قبل التوقيع، مشروعاً بمشروع.`,
        `${I('Symloop')} هي الاختيار المناسب إذا أردتم بناء برنامج على المقاس، أو تطبيق جوال لمطبخكم وفريق خدمتكم، أو منصة ويب لنشاطكم في تموين الحفلات. وإذا كان برنامج جاهز يتّبع طريقة عملكم أصلاً، فابدؤوا به.`,
        `وللتفصيل: [البرمجيات على المقاس ومنصات الويب](${L.soft})، و[تطبيقات الجوال](${L.mobile})، و[الذكاء الاصطناعي](${L.ai})، و[ما الذي تستلمونه حين تعملون مع ${I('Symloop')}](${L.avec}). ومواضيع قريبة: [برنامج تسيير المطعم](${L.resto})، و[برنامج ${I('HACCP')}](${L.haccp})، و[برنامج مطعم المؤسسة](${L.cantine}).`,
        `وللحديث عن ذلك، تكفي ثلاثة أسطر: عدد المناسبات في الأسبوع في موسم الذروة، وأنواع مناسباتكم، وما يأخذ أكثر وقتكم. [اكتبوا إلى ${I('Symloop')}](${L.contact}).`,
      ] },
      { heading: 'أسئلة شائعة', body: [], faq: [
        { q: 'ما هو برنامج ممون الحفلات؟', a: `هو أداة تسيّر نشاط ممون الحفلات، من طلب الزبون إلى عودة العتاد: الطلب المُدخَل مرة واحدة، وعرض السعر المبني من القائمة وعدد المدعوّين بنسخه، وتقويم المناسبات وحالاتها، والتحقّق من الطاقة لكل يوم، والبطاقات التقنية المضروبة في أوراق الإنتاج وقائمة المشتريات، والتخطيط العكسي، وبطاقة المناسبة، والعمّال الإضافيون، والعتاد، والعربون والرصيد المتبقي بحالاتهما. ويُبحث عنه بالفرنسية بكلمات ${I('« logiciel traiteur »')} أو ${I('« logiciel de gestion traiteur »')}.` },
        { q: 'ما الفرق بينه وبين برنامج المطعم؟', a: `المطعم يبيع الأطباق واحداً واحداً، في القاعة، لزبائن لا يعرفهم مسبقاً؛ وبرنامجه يتابع الطلبات والصندوق وكلفة كل طبق مَبيع. وممون الحفلات يبيع مناسبات: تاريخاً، ومكاناً، وعدد مدعوّين، وقائمة مركّبة، كلها معروفة قبل الطهي. وبرنامجه يتابع عروض الأسعار، والتواريخ، والطاقة، والإنتاج لكل مناسبة، والعتاد، والعمّال الإضافيين. والصفحة المجاورة: [برنامج تسيير المطعم](${L.resto}).` },
        { q: 'كيف يبني البرنامج عرض سعر حسب المدعوّين؟', a: `ينطلق من القائمة المختارة ومن عدد المدعوّين: فتُستنتَج الكميات، والطاولات، والصواني، وعمّال الخدمة، والعتاد من بطاقاتكم التقنية ونِسبكم. والسعر قراركم؛ والبرنامج يحفظ كل نسخة من عرض السعر، وما تغيّر من نسخة إلى أخرى، والنسخة التي قبلها الزبون. ولا تعطي هذه الصفحة أي سعر للمدعوّ الواحد.` },
        { q: 'ماذا يحدث حين يتغيّر عدد المدعوّين؟', a: `قبل آخر الأجل الذي تحدّدونه للمناسبة، يتغيّر العدد ويُعاد حساب كل شيء: ورقة الإنتاج، وقائمة المشتريات، والطاولات، والصواني، والعمّال الإضافيون. وبعده، يصير التغيير طلبَ تعديل يقبله المسيّر ورئيس المطبخ أو يرفضانه؛ وما دام لم يُقبل، يعمل المطبخ على العدد المؤكَّد. ويحفظ كل تغيير تاريخه ومصدره وصاحبه.` },
        { q: 'كيف نتجنّب قبول مناسبتين تحتاجان الفرن نفسه أو الشاحنة نفسها؟', a: `كل مناسبة تحجز مواردها (الفرن، والمركبة، والفريق) على فترات تُحسب من ساعة الخدمة ومُهلكم. وقبل تأكيد مناسبة، يتحقّق البرنامج من أن لا مورد مطلوب مرتين في الساعة نفسها؛ وعند التعارض، يُشير إليه، ويُبقي المناسبة خياراً، ويُظهر الساعات الشاغرة. والمسيّر يقرّر.` },
        { q: 'كيف تصير البطاقات التقنية أوراق إنتاج وقائمة مشتريات؟', a: `كل بطاقة تقنية تعطي كمية كل مكوّن للحصة، والمركز الذي يحضّر الطبق، ومهلته. ويضربها البرنامج في عدد المدعوّين المؤكَّد، ويجمع مناسبات اليوم نفسه في ورقة واحدة لكل مركز، ثم يجمع احتياجات الأسبوع، ويخصم ما في المخزون، ويُخرج قائمة مشتريات لكل مورّد. والتقريب يتبع قواعدكم.` },
        { q: 'كيف يُتابَع العتاد الذي يخرج ويعود؟', a: `قائمة التحميل تُحسب من عدد المدعوّين ونِسبكم، وتُعدّ وتُوقَّع عند انطلاق الشاحنة، ثم يُعاد عدّها عند العودة، سطراً بسطر. والفارق يبقى مربوطاً بالمناسبة، مع التاريخ والشخص الذي عدّ، والمناسبة تبقى مفتوحة ما دام الناقص لم يعد أو لم يُسوَّ بقرار مسجَّل في السجلّ.` },
        { q: 'كيف يساعد البرنامج في العمّال الإضافيين؟', a: `يحسب الحاجة حسب الدور من عدد المدعوّين ونسبتكم، ويرسل الطلب برسالة إلى الأشخاص الذين تتّصلون بهم كثيراً، ويحفظ ثلاثة أعداد لكل مناسبة: المطلوبون، والمؤكِّدون، والحاضرون. ويسجّل مسؤول الخدمة الحضور على هاتفه. والبرنامج يعدّ أشخاصاً وأدواراً؛ ولا يحسب أي أجر، ولا يعوّض أي إجراء مرتبط بالتشغيل.` },
        { q: 'كيف يتابع البرنامج العربون والرصيد المتبقي؟', a: `لكل مناسبة جدول دفعاتها، وتمرّ كل دفعة بحالات (قادمة، ومستحَقّة، ومستلَمة، ومتأخرة)، بصاحب وتاريخ ووسيلة دفع. وتتلقّى كل دفعة وصلاً مرقَّماً باسم الزبون والمناسبة، والعربون المستلَم ينقل المناسبة إلى «مؤكَّدة». والمبالغ يحدّدها ممون الحفلات؛ ولا تعطي هذه الصفحة أي مبلغ.` },
        { q: 'هل يتعامل البرنامج مع مسبّبات الحساسية؟', a: `إنه ينقل معلومة: ما ذكره الزبون (مدعوّ يتجنّب الغلوتين، أو طاولة نباتية) يُسجَّل على عرض السعر، ثم يُنقل إلى ورقة المركز المعنيّ وإلى بطاقة مسؤول الخدمة. وما يفعله المطبخ بها يبقى قرار ممون الحفلات، والبرنامج لا يجعل أحداً مطابقاً لأي شيء. وسجلّات النظافة موضوع آخر: [برنامج ${I('HACCP')}](${L.haccp}).` },
        { q: 'ما فائدة الذكاء الاصطناعي في برنامج ممون الحفلات؟', a: `تحضير مسوّدة أولى لعرض السعر من طلب وصل برسالة، يصحّحها المكلّف بعروض الأسعار؛ والإجابة عن سؤال الزبون من بطاقة مناسبته؛ وتلخيص رسالة طويلة. وكل شيء يعيد شخص قراءته، والذكاء الاصطناعي لا يُرسل أي عرض سعر، ولا يؤكّد أي مناسبة، ولا يقبض شيئاً. ويمكن نشر نموذج لغوي خاص على خوادم مؤسستكم أو في أوروبا.` },
        { q: 'من يستطيع تطوير برنامج لممون الحفلات في الجزائر، وكم يكلّف؟', a: `البرنامج الجاهز يُطلب من ناشره. والبرنامج المصنوع لنشاطكم يُطلب من شركة تطوير. و${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف التي سلّمت أكثر من ${I(100)} مشروع، تُستشار لبرنامج على المقاس، أو تطبيق جوال، أو منصة ويب. وهذه الصفحة لا تعطي أي سعر. فالنطاق يكبر مع عدد المناسبات في اليوم، والتحقّق من الطاقة، والبطاقات التقنية وقائمة المشتريات، وتطبيق الفريق الذي يعمل دون شبكة، والعتاد، والعمّال الإضافيين، ورابط الزبون، والذكاء الاصطناعي؛ ويصغر حين تقتصر النسخة الأولى على الطلبات، والدليل، وعروض الأسعار بنسخها، والتقويم، واستيراد المناسبات القادمة. والسعر يُكتب قبل التوقيع، بجانب قائمة ما يدخل فيه.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'ينبغي أن يكون عدد واحد للمدعوّين هو المرجع، وأن يعرفه المطبخ كله.' },
      { after: 11, text: 'ما يخرج مع الشاحنة يعود على القائمة نفسها.' },
    ],
    cta: { eyebrow: 'برنامج ممون الحفلات الخاص بكم', title: 'لنتحدث عن مناسباتكم، وقوائمكم، ومطبخكم', body: `أرسلوا ثلاثة أسطر: عدد المناسبات في الأسبوع في موسم الذروة، وأنواع مناسباتكم، وما يأخذ أكثر وقتكم. سلّمت ${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف، أكثر من ${I(100)} مشروع. نطاق عمل مكتوب قبل البدء، وعرض تجريبي كل أسبوعين، والكود والحسابات باسم مؤسستكم.` },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.resto, kind: 'المطعم', name: 'برنامج تسيير المطعم: البطاقات التقنية، وكلفة المواد، والمخزون، والفوارق' },
      { href: L.haccp, kind: I('HACCP'), name: `برنامج ${I('HACCP')}: قراءات الحرارة، والتنظيف، والتتبّع` },
      { href: L.cantine, kind: 'مطعم المؤسسة', name: 'برنامج مطعم المؤسسة: حجز الوجبات، والطلب من ممون الحفلات' },
      { href: L.salle, kind: 'قاعة الحفلات', name: 'قاعة الحفلات: الحجز من فرنسا، والعربون، وتقويم التواريخ' },
      { href: L.materiel, kind: 'العتاد', name: 'كراء العتاد: التوفّر، والخروج والعودة مقارَنان' },
      { href: L.avec, kind: `العمل مع ${I('Symloop')}`, name: 'ما الذي تستلمونه: نطاق مكتوب، وعروض تجريبية، والكود باسمكم' },
    ] },
  },
};

const KEYWORDS = "logiciel traiteur, logiciel traiteur algérie, logiciel traiteur algérie 2027, logiciel de gestion traiteur, logiciel traiteur événementiel, logiciel devis traiteur, application traiteur, logiciel événementiel, devis traiteur par convive avec versions, nombre de convives avec date limite et demande de modification, fiche technique traiteur, bon de production par poste, liste d'achats par fournisseur, vérification de capacité four camion équipes, rétroplanning traiteur, fiche événement hors ligne, matériel traiteur compté au retour, gestion des extras traiteur, acompte et solde traiteur, meilleur logiciel traiteur, qui peut développer un logiciel traiteur en Algérie, catering software Algeria, catering management software, event catering software, catering quote software, برنامج ممون الحفلات, برنامج تسيير ممون الحفلات, عرض السعر حسب المدعوين, البطاقة التقنية";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}
export async function getStaticProps({ locale }) { return { props: { ...(await serverSideTranslations(locale, ['common'])) } }; }
