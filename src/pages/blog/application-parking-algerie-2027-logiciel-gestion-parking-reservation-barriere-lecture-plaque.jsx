import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/application-parking-algerie-2027-logiciel-gestion-parking-reservation-barriere-lecture-plaque.mjs';

const SLUG = 'application-parking-algerie-2027-logiciel-gestion-parking-reservation-barriere-lecture-plaque';
const FIGURES = ['compteur', 'lecture', 'abonnes', 'sortie', 'incident'];
const DATE = '2026-12-28';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  sm: '/developpement-logiciel-sur-mesure-algerie/',
  apps: '/top-entreprises-developpement-application-algerie/',
  domotique: '/entreprises-domotique-iot-algerie/',
  automatisme: '/automatisme-industriel-algerie/',
  paiement: '/solutions-paiement-en-ligne-algerie/',
  tpe: '/terminal-de-paiement-tpe-algerie/',
  parcs: '/logiciels-gestion-parc-automobile-transport-algerie/',
  pointeuse: '/pointeuse-controle-acces-algerie/',
  vtc: '/applications-taxi-vtc-algerie/',
  parc: '/blog/logiciel-gestion-parc-automobile-algerie-2027-fiche-vehicule-echeances-affectations-entretien/',
  flotte: '/blog/le-carburant-coute-plus-que-prevu-et-personne-ne-sait-pourquoi-gestion-de-flotte-application-algerie-2027-releves-consommation-entretien-au-km/',
  location: '/blog/creer-plateforme-location-voiture-algerie-2027-reservation-caution-etat-des-lieux/',
  covoit: '/blog/application-covoiturage-algerie-2027-creer-application-covoiturage-entreprise-entre-villes/',
  syndic: '/blog/logiciel-syndic-copropriete-algerie-2027-application-residents-appels-de-charges-reclamations/',
  video: '/blog/videosurveillance-ip-entreprise-algerie-2027-cameras-enregistreur-jours-de-conservation-acces-a-distance-image-exploitable/',
  iot: '/blog/entreprise-iot-algerie-2027-choisir-un-integrateur-iot-ligne-pilote-coupure-reseau-arrets-par-cause/',
  creneau: '/blog/meme-creneau-reserve-deux-fois-reservation-en-ligne-application-algerie-2027-creneaux-verrou-tenue-acompte-liste-d-attente-rappels/',
  hotel: '/blog/logiciel-de-gestion-hoteliere-algerie-2027-planning-des-chambres-reservations-sans-double-vente-arrivees-departs-menage-cloture-de-nuit/',
  billet: '/blog/creer-plateforme-billetterie-en-ligne-algerie-2027-billet-qr-porte-paiement/',
  relation: '/blog/comment-creer-une-plateforme-de-mise-en-relation-algerie-2027-application-artisans-services-a-domicile-densite-verification-paiement-especes/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  carte: '/blog/creer-une-carte-interactive-algerie-2027-logiciel-sig-cartographie-site-web-application/',
  bord: '/blog/tableau-de-bord-temps-reel-gerant-algerie-2027-evenements-agregats-fraicheur-une-definition-par-chiffre-alertes-whatsapp/',
  roles: '/blog/roles-droits-journal-d-audit-application-algerie-2027-qui-voit-quoi-qui-modifie-quoi-qui-a-change-ce-prix-acces-par-agence-approbations/',
  api: '/blog/integrer-logiciel-existant-api-algerie-2027-comptabilite-erp-caisse-webhooks-exports-sans-api/',
  cahier: '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/',
  choisir: '/blog/entreprise-developpement-logiciel-algerie-2027-sur-mesure-ou-logiciel-existant-comment-choisir/',
  llm: '/blog/deployer-un-modele-ia-sur-ses-serveurs-algerie-2027-llm-prive-quel-modele-quelle-machine-cout-par-requete-quand-rester-sur-une-api/',
  bilingue: '/blog/application-en-arabe-et-en-francais-algerie-2027-droite-a-gauche-chiffres-dates-polices-traductions-darija-ce-qu-on-construit/',
  osmtag: 'https://wiki.openstreetmap.org/wiki/Tag:amenity%3Dparking',
  osm: 'https://www.openstreetmap.org/copyright',
  pg: 'https://www.postgresql.org/docs/current/rangetypes.html',
  mqtt: 'https://mqtt.org/',
  onvif: 'https://www.onvif.org/profiles/profile-m/',
  apds: 'https://www.allianceforparkingdatastandards.org/',
  wcag: 'https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html',
  activite: 'https://developer.apple.com/documentation/activitykit/displaying-live-data-with-live-activities',
};

const CONTENT = {
  fr: {
    kind: 'Parkings payants, centres commerciaux, résidences, cliniques · Places, barrière, sortie · Algérie · 2027',
    title: 'Application parking en Algérie (2027) : gestion des places, réservation, barrière et lecture de plaque',
    dek: 'Le panneau dit « complet », et sept places sont vides. Voici comment construire une application parking qui connaît ses places, corrige son compteur, fait sortir les gens sans dispute et ne bloque jamais une barrière.',
    publishedAt: 'Décembre 2026', readTime: '35 min de lecture', author: 'Symloop', about: ['Application parking', 'Logiciel parking', 'Logiciel gestion parking', 'Système de gestion de parking', 'Parking intelligent', 'Réservation parking', 'Barrière parking', 'Lecture de plaque d’immatriculation', 'Gestion parking entreprise'],
    intro: [
      `**Une application parking sait, à chaque minute, quelles places sont libres, qui peut entrer, et ce qu’il faut faire quand la sortie se complique.** Pour la personne au volant, c’est un trajet plus court jusqu’à une place. Pour vous, c’est un compte juste, et une réponse prête le jour où quelqu’un perd son ticket.`,
      `**Vous cherchez simplement où vous garer à Alger, maintenant ? Cette page n’est pas une liste de parkings, et nous n’en avons vérifié aucun.** Ouvrez une application de cartes : c’est l’outil qu’il vous faut.`,
      `La suite est écrite pour la personne qui gère un parking payant, près d’une gare, d’un marché ou d’un aéroport ; pour un centre commercial, une clinique, un hôtel ou une entreprise dont le parking se remplit ; pour une résidence ou un immeuble de bureaux ; pour une commune ou son exploitant ; pour un organisateur d’événements ; et pour quelqu’un qui veut créer une application de réservation de places.`,
      `**Une précision, une seule fois.** Le parking, les véhicules, les abonnés, les minutes et tous les comptes qui suivent sont des exemples construits, pas des mesures. Les pages officielles citées ont été lues le 28 décembre 2026.`,
    ],
    sections: [
      { heading: '17 h 20 : complet, avec sept places vides', body: [
        `La scène est construite pour l’exemple. Il est 17 h 20. Le panneau de l’entrée affiche « complet ». Une voiture fait demi-tour. Au deuxième niveau, sept places sont vides.`,
        `À la sortie, une personne ne retrouve plus son ticket. Quatre voitures attendent derrière elle. Au guichet, il faut choisir : la croire tout de suite, ou faire attendre tout le monde. Le soir, on relit le compteur de 17 h 20 : 112 véhicules, dans un parking de 100 places.`,
      ], after: [
        `Personne n’a commis de faute. Le compteur a fait exactement ce qu’on lui a demandé : il a compté des mouvements de barrière. Il n’a jamais compté des véhicules.`,
        `Pensez à un vieux jeu de cailloux. Une pierre plate, des rangées de creux, des cailloux. Pour connaître l’état de la partie, on regarde les creux. On ne se fie pas au souvenir des coups joués. **Un parking demande la même chose : un creux est une place, un caillou est un véhicule, et la vérité est dans les creux.**`,
        `Cinq idées tiennent toute la page. Un parking vend une place pendant un temps, pas une entrée. Un compteur dérive, alors on décide qui le corrige. Un parking se juge à la sortie. Une réservation est une promesse. Et une barrière doit toujours pouvoir s’ouvrir.`,
      ] },
      { heading: 'Une entrée, un gardien, un carnet : cela peut suffire', body: [
        `Votre parking est petit ? Il a une seule entrée, une personne qui voit toutes les places, et peu d’habitués ? Un carnet de tickets numérotés et un compte chaque soir peuvent très bien faire le travail. Commencez par là, et gardez votre argent.`,
        `Un logiciel de parking devient utile quand un de ces signes apparaît.`,
      ], list: [
        `**Deux entrées, ou une entrée et une sortie éloignées.** Personne ne voit tout en même temps.`,
        `**Des abonnés.** Il faut savoir qui a payé, jusqu’à quand, et pour quelle voiture.`,
        `**Plusieurs niveaux.** Les places vides se cachent en haut ou au fond.`,
        `**Des réservations.** Quelqu’un paie pour une place qui n’est pas encore sous ses yeux.`,
        `**Des disputes à la sortie,** sur une heure d’entrée ou un ticket perdu.`,
        `**Une personne propriétaire qui n’est pas sur place,** et qui veut comprendre sa journée sans appeler dix fois.`,
      ], after: [
        `**Aucun de ces signes ? Numérotez les tickets, écrivez l’heure, et comptez les places vides à la même heure chaque soir.** Ces trois habitudes serviront aussi le jour où vous aurez un logiciel de gestion de parking.`,
      ] },
      { heading: 'Ce qu’un parking gère vraiment : quatre choses', body: [
        `On croit gérer une barrière. En réalité, un système de gestion de parking relie quatre choses.`,
      ], preOrdered: [
        `**Une place.** Elle a un niveau, une zone, un numéro et un état : vide, occupée, réservée, hors service.`,
        `**Un temps.** Un début, une fin, ou un début sans fin connue. C’est lui que l’on vend.`,
        `**Une personne ou un véhicule.** Un ticket anonyme, une plaque, un abonnement, une réservation.`,
        `**Une règle.** Qui entre, où, à quelles heures, et ce qui se passe quand le temps est dépassé.`,
      ], after: [
        `Un désaccord naît quand ces quatre choses se mélangent. Un abonné change de voiture : la règle visait la personne, l’outil ne connaît que la plaque. Une cliente reste dix minutes de plus : l’outil a vendu une entrée, elle avait acheté un temps.`,
        `**Écrivez donc chaque règle avec ces quatre mots.** « Tel abonnement ouvre telle zone, pour telle voiture, de telle heure à telle heure. » Si la phrase est impossible à écrire, l’écran sera impossible à comprendre.`,
      ] },
      { heading: 'Six parkings, six besoins', body: [
        `« Logiciel parking », « gestion parking entreprise », « parking intelligent » : les mêmes mots pour des lieux très différents. Cherchez le vôtre : le geste qui compte, ce que l’on craint, ce qui arrête le projet.`,
      ], preOrdered: [
        `**Le parking public payant.** Le geste : faire sortir vite. La crainte : une dispute au guichet, devant une file. Ce qui arrête le projet : une sortie plus lente qu’avec le carnet.`,
        `**Le centre commercial.** Le geste : guider vers le niveau où il reste des places. La crainte : des clients qui repartent sans être entrés. Ce qui arrête le projet : une règle de gratuité que chaque boutique applique à sa façon.`,
        `**L’entreprise.** Le geste : partager entre le personnel, les visiteurs et les véhicules de service. La crainte : des places réservées et vides toute la journée. Ce qui arrête le projet : des exceptions accordées à l’oral, jamais écrites.`,
        `**La résidence.** Le geste : laisser entrer un invité sans réveiller le gardien. La crainte : une voiture inconnue sur une place privée. Ce qui arrête le projet : une application que la moitié des familles n’installe pas.`,
        `**La clinique ou l’hôpital.** Le geste : garder un passage libre et des places proches de la porte. La crainte : une personne malade qui tourne. Ce qui arrête le projet : une machine à comprendre un jour d’inquiétude.`,
        `**L’événement, ou le long séjour près d’un aéroport.** Le geste : absorber une arrivée en une heure, ou retrouver une voiture après deux semaines. La crainte : une place promise deux fois. Ce qui arrête le projet : tout miser sur un réseau mobile saturé.`,
      ], after: [
        `Vous vous reconnaissez dans deux lignes ? Écrivez laquelle passe en premier. **Une première version qui sert bien un seul type de parking vaut mieux qu’un écran prévu pour tous.**`,
        `Certains besoins ont leur propre page : [le parc automobile d’une société](${L.parc}) et [son carburant](${L.flotte}), [les applications de taxi et de VTC](${L.vtc}), [la location de voitures](${L.location}), [le covoiturage](${L.covoit}), [les charges et réclamations d’une copropriété](${L.syndic}), ou [le badge et le pointage du personnel](${L.pointeuse}). Ici, on parle des places.`,
      ] },
      { heading: 'Pourquoi le compteur se trompe, un peu plus chaque heure', body: [
        `Un compteur de barrière ajoute un à l’entrée et retire un à la sortie. C’est simple, et cela marche tant que chaque mouvement est propre. Une journée réelle ne l’est pas.`,
        `Voici notre journée d’exemple : 100 places, 93 véhicules garés à 17 h 20, et six événements ordinaires. Certains ajoutent des véhicules qui ne sont pas là. D’autres en oublient. **Cochez ce que votre système sait gérer, et regardez le panneau.**`,
      ], visual: 'compteur', after: [
        `Sans rien gérer, le compteur affiche 112 véhicules, et le panneau dit « complet ». L’écart est de 19. Mais il y a plus gênant : ces 19 cachent 30 véhicules comptés en trop, et 11 oubliés.`,
        `Cochez seulement « Deux voitures, une ouverture ». L’écart passe de 19 à 25. **Vous avez corrigé une vraie erreur, et le total est devenu plus faux.** Ce n’est pas un défaut : deux erreurs contraires se masquaient, et vous venez d’en retirer une.`,
        `Cochez maintenant « Barrière restée ouverte » et « Sorties par le portail de service », et rien d’autre. Le compteur affiche 93, comme la réalité. Quatre erreurs sont pourtant toujours là : 11 en trop, 11 oubliés. **Un total juste ne prouve pas que le comptage est juste.** Demain, les mêmes erreurs n’auront pas la même taille.`,
        `Avec les six événements pris en charge, le panneau annonce sept places libres, et elles existent. Dans la vraie vie, un septième événement arrivera. D’où la section suivante.`,
      ] },
      { heading: 'Corriger un compteur : qui, quand, et avec quelle trace', body: [
        `Un compteur que personne n’a le droit de corriger finit débranché. Un compteur que tout le monde corrige en silence ne vaut plus rien. Entre les deux, il y a une petite procédure.`,
      ], preOrdered: [
        `**Choisir le moment.** Une heure calme, tous les jours la même. Le recomptage est rapide quand le parking est presque vide.`,
        `**Compter les creux, pas les cailloux.** Quand le parking est plein, il est plus facile de compter les places vides.`,
        `**Saisir le nombre vu, sans regarder d’abord le nombre affiché.** Sinon, l’œil corrige tout seul.`,
        `**Donner une raison.** « Barrière restée ouverte vers 15 h. » Une liste courte de raisons, et une ligne libre.`,
        `**Garder les deux nombres.** L’ancien, le nouveau, l’heure, le nom. Rien n’est effacé.`,
        `**Relire une fois par semaine.** Si la même raison revient, le problème se trouve à la barrière, pas dans le logiciel.`,
      ], after: [
        `Cette trace protège d’abord la personne au poste. Si l’on demande un jour pourquoi le compte de mardi a changé, la réponse est écrite, avec l’heure et la raison. **Un écart n’accuse personne : il montre où regarder.**`,
        `Un journal que l’on ne peut pas réécrire, et des droits différents selon les personnes : la méthode a [sa page](${L.roles}).`,
      ] },
      { heading: 'Compter les entrées, ou regarder chaque place', body: [
        `Il y a deux grandes façons de savoir s’il reste de la place. On compte ce qui passe, ou on regarde ce qui est garé. Chaque outil sait une chose, et en ignore une autre.`,
      ], list: [
        `**La boucle dans le sol.** Un fil sous la chaussée sent une masse de métal. Il sait que quelque chose est passé. Il ne sait pas quoi, et une moto peut lui échapper.`,
        `**La caméra à l’entrée.** Elle peut lire une plaque et garder une heure. Elle ne sait pas où la voiture s’est garée.`,
        `**Un capteur par place.** Il sait si ce creux est vide. Il ne sait pas à qui appartient le caillou, et il a une pile ou un câble à surveiller.`,
        `**Une caméra qui regarde une rangée.** Elle peut estimer les places vides d’une zone. Un pilier, une ombre ou un camion haut la gênent.`,
        `**Le téléphone du gardien.** Un tour, une photo, un nombre par zone. Rien à percer, et une vraie information. Elle date du dernier tour.`,
      ], after: [
        `**Un compteur par niveau, plus un tour à heure fixe, répond déjà à la question « où reste-t-il de la place ? ».** Commencez là. Ajoutez des capteurs dans la zone où les gens tournent, mesurez, puis décidez pour le reste.`,
        `Deux sources qui ne sont pas d’accord, c’est une bonne nouvelle : elles disent où recompter. Le logiciel affiche l’écart. Il ne choisit pas en secret celle qui l’arrange.`,
      ] },
      { heading: 'Le panneau : dire « presque complet », et dire où', body: [
        `Un panneau à deux mots trompe de deux façons. « Complet » renvoie quelqu’un alors qu’une place se libère. « Libre » envoie dix voitures vers trois places.`,
      ], list: [
        `**Trois états au moins.** « Places libres », « presque complet », « complet ». Vous fixez les seuils.`,
        `**Le niveau, tout de suite.** « Niveau 2 : quelques places ». La personne au volant sait où tourner.`,
        `**Un nombre seulement s’il est vrai.** Si votre compte dérive de cinq véhicules par jour, n’affichez pas « 4 places ».`,
        `**Une marge avant « complet ».** Quelques creux gardés évitent de faire tourner la dernière voiture entrée.`,
        `**L’heure du dernier contact, pour vous.** Un panneau figé depuis 14 h doit se voir au bureau, pas dans la rue.`,
        `**Des mots courts, en arabe et en français,** lisibles la nuit et sous la pluie.`,
      ], after: [
        `**Si le système ne sait pas, il le dit : « demandez au poste ».** C’est moins brillant qu’un chiffre, et bien plus utile qu’un chiffre faux.`,
      ] },
      { heading: 'Reconnaître un véhicule : cinq méthodes, dix arrivées', body: [
        `Ticket, badge, plaque, téléphone, ou simplement une personne : chaque méthode marche le jour de la démonstration. Regardons-la un jour difficile.`,
        `Nous avons choisi dix arrivées d’exemple qui posent problème : de la boue, la pluie, une moto, un badge resté à la maison, une personne qui accompagne un enfant en fauteuil roulant. **Choisissez une méthode, et voyez qui reste devant l’entrée.** Ce n’est pas une mesure de fiabilité, c’est une liste de questions.`,
      ], visual: 'lecture', after: [
        `La lecture de plaque laisse passer 6 arrivées sur 10. Le ticket en laisse passer 7, le badge 8, le code sur le téléphone 5. La personne avec un téléphone arrive à 9, et doit encore appeler le bureau une fois.`,
        `**Aucune méthode n’arrive à dix.** Il faut donc en prévoir deux : une pour les jours ordinaires, et une personne joignable pour les autres. Un bouton d’appel qui sonne vraiment quelque part compte plus qu’une deuxième caméra.`,
        `Regardez aussi la dernière ligne de la figure. Chaque méthode a sa panne à elle. Le papier se perd. Une plaque se confond avec une autre. La batterie est vide au retour. C’est cette panne que votre équipe rencontrera, alors écrivez sa réponse avant l’ouverture.`,
      ] },
      { heading: 'La lecture de plaque d’immatriculation, sans promesse', body: [
        `Une caméra prend une image, un programme y cherche une suite de caractères, et le résultat ouvre une barrière ou retrouve une entrée. Elle rend de vrais services : pas de papier, pas de fenêtre à ouvrir sous la pluie, une heure d’entrée retrouvée quand le ticket a disparu.`,
        `Voici ce qui peut la mettre en échec.`,
      ], list: [
        `**La plaque elle-même.** Boue, choc, vis au milieu d’un chiffre, plaque peinte à la main ou placée de travers.`,
        `**La lumière.** Soleil bas en face, phares la nuit, reflet après la pluie.`,
        `**L’angle et la vitesse.** Une caméra trop haute, une voiture qui arrive en virage.`,
        `**Le format.** Une plaque étrangère, une moto, une remorque.`,
        `**Deux caractères voisins.** Un 3 pris pour un 8 suffit à ouvrir la mauvaise ligne.`,
      ], after: [
        `**Avant d’acheter, testez avec vos propres images.** Prenez des photographies à votre entrée, avec l’accord des personnes concernées : le matin, le soir, la nuit, un jour de pluie. Donnez-les au fournisseur, sans la réponse. Comptez les plaques lues entièrement, celles à une erreur près, et celles qu’il n’a pas vues. Si des plaques portent des caractères arabes et latins, demandez que les deux soient dans l’essai.`,
        `Ensuite, trois règles. Une lecture incertaine se montre à une personne, qui confirme ou corrige en un geste. L’image reste le temps utile, puis s’efface. Et une erreur de lecture ne retient jamais quelqu’un à la sortie.`,
        `Pour l’informatique : la page du [profil M de l’ONVIF](${L.onvif}) décrit des métadonnées et des événements pour les applications d’analyse, avec une définition pour la plaque d’immatriculation, et cite l’accès à un parking parmi ses usages. Demandez au vendeur de la caméra si son modèle est conforme à ce profil, et faites-le écrire. Le choix et la garde des images de surveillance sont traités [ailleurs](${L.video}).`,
      ] },
      { heading: 'Cent places : combien d’abonnements accepter ?', body: [
        `Vous avez cent places. Vendez-vous cent abonnements ? Tous vos abonnés ne viennent pas à la même heure. Certains travaillent le matin, d’autres sont en congé, et des visiteurs arrivent en plus.`,
        `Notre exemple garde une part fixe d’abonnés présents à chaque heure, de 8 h à 20 h, et un nombre fixe de visiteurs. **Déplacez le curseur, et regardez l’heure la plus chargée.**`,
      ], visual: 'abonnes', after: [
        `Avec 100 abonnements, l’heure la plus chargée est 11 h : 92 véhicules, et 8 places encore vides. Avec 110, il reste une seule place. Avec 120, six véhicules font demi-tour, alors que 74 places sont vides à 20 h.`,
        `**Trop peu d’abonnements laissent des places vides toute la journée. Trop d’abonnements font repartir quelqu’un qui a payé.** Aucun nombre n’est bon partout, et celui de l’exemple n’est pas le vôtre. Il faut vos propres présences, heure par heure, pendant plusieurs semaines, avec le ramadan, la rentrée et les vendredis.`,
        `Trois réglages valent mieux qu’un pari. Des abonnements par plage : jour, soir, fin de semaine. Un nombre de visiteurs limité à l’heure la plus chargée. Et une phrase claire dans le contrat de l’abonné : place attribuée, ou accès sans promesse de place ? Ce sont deux produits différents.`,
      ] },
      { heading: 'Réserver, c’est promettre', body: [
        `Une réservation de parking paraît simple : une date, une heure, un bouton. Mais une personne va rouler vers vous en comptant sur cette place. Ne promettez pas une place que vous ne tenez pas.`,
      ], preOrdered: [
        `**Tenir la place.** Dès que la personne commence, le système retient une place pendant un court délai. Si elle abandonne, la place revient.`,
        `**Demander l’heure d’arrivée,** et pas seulement le jour.`,
        `**Annoncer la tolérance.** « Votre place est gardée jusqu’à tant de minutes après l’heure. » La phrase est lue avant de payer.`,
        `**Prévoir l’absence.** Passé ce délai, la place revient au public, et la personne reçoit un message clair.`,
        `**Prévoir le véhicule qui reste trop longtemps.** La personne suivante arrive, et sa place est prise. Il faut des places de secours, et quelqu’un pour les donner.`,
        `**Garder une part sans réservation.** Un parking entièrement réservé laisse des creux vides sous les yeux des autres.`,
      ], after: [
        `**Ne jamais vendre deux fois la même place : cela se règle dans la base de données, pas dans l’écran.** Deux personnes peuvent appuyer au même instant. La [documentation de PostgreSQL](${L.pg}) montre une contrainte d’exclusion qui empêche deux plages de temps qui se chevauchent d’exister en même temps dans une table, et son exemple l’applique salle par salle. Pour un parking, la salle devient la place.`,
        `Cette logique, avec la liste d’attente et l’acompte, est expliquée dans [le même créneau réservé deux fois](${L.creneau}).`,
      ] },
      { heading: 'Des places pour certains, expliquées à tout le monde', body: [
        `Certaines places ont une règle à elles. Si la règle n’est pas écrite sur place, la personne au poste passe la journée à l’expliquer, et parfois à la défendre.`,
      ], list: [
        `**Personnes à mobilité réduite.** Proches de la porte, assez larges, sur un chemin sans marche. Elles ne servent jamais de réserve quand le parking est plein. Pour les dimensions et le nombre, demandez à un professionnel.`,
        `**Familles.** Une portière grande ouverte et une poussette demandent de la largeur.`,
        `**Recharge électrique.** Une place pour charger n’est pas une place pour dormir. Écrivez ce qui se passe quand la charge est finie.`,
        `**Livraisons.** Un temps court, visible, et une sortie qui ne traverse pas la file.`,
        `**Motos.** Une zone à elles, un accès prévu, et une ligne dans le compteur. Sinon, elles passent à côté de la barrière, et le compte dérive.`,
        `**Véhicules de service et de secours.** Un passage toujours libre, sans exception dans le logiciel.`,
      ], after: [
        `**Une règle se montre en trois endroits : au sol, à l’entrée, et dans l’application.** Avec les mêmes mots. Quand quelqu’un se trompe de place, le premier message est une aide : « Cette place est réservée. La plus proche est au niveau 1. »`,
      ] },
      { heading: 'La sortie : quelques secondes, et toute la file', body: [
        `Un match finit, un magasin ferme, une journée se termine. Tout le monde part en même temps. C’est à ce moment-là qu’un parking est jugé.`,
        `Notre exemple : 60 véhicules arrivent à la sortie en 20 minutes, surtout au début. Une seule voie. Chaque véhicule prend le même nombre de secondes devant la barrière. **Changez ce nombre.** C’est un calcul simple de file, pas une prévision de votre parking.`,
      ], visual: 'sortie', after: [
        `À 15 secondes, la file monte à 9 véhicules, et le trentième attend 1 min 45 s. À 12 secondes, elle tombe à 4, et l’attente à 48 s. À 24 secondes, elle atteint 22 véhicules, et la dernière voiture sort après 24 min 48 s. **Trois secondes gagnées en temps normal ne se voient pas. À l’heure du départ, elles changent la soirée.**`,
        `Qu’est-ce qui enlève des secondes ?`,
      ], ordered: [
        `**Payer avant de reprendre la voiture.** À une borne, au guichet, ou sur le téléphone. La barrière vérifie, et s’ouvre.`,
        `**Un temps de grâce après le paiement,** affiché en minutes. La personne n’a pas à courir.`,
        `**Une deuxième voie qui change de sens** à l’heure du départ, si le lieu le permet.`,
        `**Une personne avec un téléphone dans la file.** Elle règle les cas difficiles avant la barrière, pas devant.`,
        `**Une place d’arrêt juste avant la sortie.** Le cas compliqué s’y range, et les autres passent.`,
      ] },
      { heading: 'Payer : quatre chemins, et les espèces restent possibles', body: [
        `Un seul moyen de paiement, et votre parking dépend d’une seule machine. Prévoyez plusieurs chemins, et gardez le même numéro de séjour partout.`,
      ], list: [
        `**À une borne,** avec un grand bouton « appeler quelqu’un ».`,
        `**Au guichet,** en espèces ou par carte. La personne au poste voit le montant et l’heure d’entrée, et n’a rien à calculer.`,
        `**Sur le téléphone,** après avoir scanné le ticket ou saisi la plaque.`,
        `**Par abonnement,** avec un rappel avant la date de fin, pas une barrière fermée le lendemain.`,
      ], after: [
        `**Un reçu à chaque paiement,** avec le numéro du séjour, l’entrée et la sortie. Un paiement refusé, puis repris, ne compte qu’une fois.`,
        `Les espèces demandent une chose de plus : un compte de caisse à chaque relève, signé par la personne qui part et par celle qui arrive. Les moyens de paiement en ligne sont listés dans [les solutions de paiement en Algérie](${L.paiement}), et les machines à carte dans [les terminaux de paiement](${L.tpe}).`,
        `Cette page ne parle ni de prix, ni de taxes, ni de factures officielles. Pour cela, voyez votre comptable.`,
      ] },
      { heading: 'La règle de tarif : un tableau, et vingt exemples', body: [
        `Une règle de tarif dite à voix haute paraît claire. Écrite dans un programme, elle montre ses trous. À quelle minute commence la deuxième heure ? Que se passe-t-il à minuit ? Et pour un ticket perdu ?`,
        `Écrivez la règle comme un tableau, sans phrase : durée, jour, zone, type de client, résultat. Puis préparez vingt séjours d’exemple avec le résultat attendu, calculé à la main par vous. Les plus utiles sont aux bords.`,
      ], list: [
        `**Une entrée et une sortie dans la même minute.**`,
        `**Un séjour qui finit exactement à la limite,** puis une minute après.`,
        `**Un séjour qui traverse minuit,** et un autre qui traverse la fin d’un abonnement.`,
        `**Un séjour de quatre jours,** oublié au fond du niveau 3.`,
        `**Une validation par un magasin,** faite deux fois par erreur.`,
        `**Un changement de règle** alors que des voitures sont déjà garées. Quelle règle s’applique à elles ?`,
      ], after: [
        `**Ces vingt lignes se vérifient avant l’ouverture, et à chaque changement de règle.** Le programme les relit seul. Si une ligne change sans que vous l’ayez voulu, la mise à jour attend.`,
      ] },
      { heading: 'Six incidents à la sortie, avec la réponse écrite avant', body: [
        `Le jour où tout va bien, personne ne pense au logiciel. Voici six jours ordinaires où quelque chose casse, à la sortie, devant une file.`,
        `Pour chacun, quatre réponses : ce que voit la personne au volant, ce que fait le poste, ce que fait le système, ce qui reste écrit. **Choisissez l’incident.**`,
      ], visual: 'incident', after: [
        `**Un ticket perdu n’est pas une faute.** Avec une heure approximative et une plaque, le système propose quelques entrées encore ouvertes. La personne au poste choisit, et la phrase affichée au volant reste calme. Si rien ne correspond, une règle écrite décide, la même pour tout le monde.`,
        `**Une coupure de courant ou une évacuation ne se négocie pas : la barrière s’ouvre, ou une personne l’ouvre à la main.** Le comportement de la barrière en cas de danger, son câblage et son lien avec l’alarme du bâtiment appartiennent à un installateur qualifié, qui suit les consignes de sécurité du lieu. Le logiciel n’a qu’un rôle ici : ne jamais envoyer un ordre qui garde une barrière fermée. Le compte se refait après, quand tout le monde est dehors.`,
        `Remarquez la case du journal. Elle ne cherche pas un coupable. Elle permet à la personne qui était au poste de dire, une semaine plus tard : « Voici l’heure, voici ce que j’ai fait, voici pourquoi. »`,
      ] },
      { heading: 'L’application de la personne au volant', body: [
        `Une main sur un sac, l’autre sur un enfant, et cinq minutes de retard. L’application parking se conçoit pour ce moment-là.`,
      ], list: [
        `**Retrouver sa voiture.** À l’arrêt du moteur, l’écran propose de garder le niveau, la zone et une photo du pilier. Au retour, il les montre en premier.`,
        `**Le temps qui reste, en grand.** Sur iPhone, Apple décrit des [activités en direct](${L.activite}) qui montrent des données à jour sur l’écran verrouillé.`,
        `**Prolonger en un geste,** depuis la salle d’attente ou le magasin, si la place est libre ensuite. Sinon, l’écran le dit tout de suite.`,
        `**Aucun compte pour une première visite.** Un ticket scanné ou une plaque suffit. Le compte se propose à la troisième visite, pas avant.`,
        `**Une seule main.** Les boutons utiles sont en bas de l’écran, assez grands, assez espacés.`,
        `**Rien à lire en roulant.** Le guidage parle, l’écran se tait. Le reste attend l’arrêt.`,
        `**Français, arabe, darija, tamazight.** Des mots courts, choisis avec de vrais usagers. Un écran arabe se lit de droite à gauche, avec des plaques et des heures au milieu : [cela se construit dès le départ](${L.bilingue}).`,
      ], after: [
        `**Une page web ouverte par un code QR à l’entrée suffit pour une première version.** Installer une application pour se garer vingt minutes demande beaucoup pour peu. Gardez l’application pour les abonnés, et voyez [ce que nous faisons sur mobile](${L.mobile}) quand vous en serez là.`,
      ] },
      { heading: 'L’application du gardien', body: [
        `C’est l’écran le plus important du projet, et le plus vite oublié. Il s’utilise debout, dehors, en plein soleil, parfois la nuit, avec quelqu’un qui attend une réponse.`,
      ], list: [
        `**De gros boutons.** La règle d’accessibilité WCAG 2.2 demande [au moins 24 sur 24 pixels CSS](${L.wcag}), sauf exceptions, et décrit un niveau plus exigeant à 44 sur 44. Dehors, visez au moins le deuxième.`,
        `**Un écran lisible au soleil :** fond clair le jour, fond sombre la nuit, jamais de gris sur gris.`,
        `**Une seule main, et peu d’écriture.** Des chiffres, des choix, une photo.`,
        `**Tout marche sans réseau.** Au deuxième sous-sol, l’appui garde son heure et part plus tard. La méthode a [sa propre page](${L.horsligne}).`,
        `**La preuve en cas de désaccord.** Une photo de la rayure déjà là à l’arrivée, l’heure d’entrée, la règle affichée. La personne au poste montre l’écran, et n’a pas à élever la voix.`,
        `**La relève.** Celle qui part et celle qui arrive comptent ensemble : places vides, caisse, incidents ouverts. Deux signatures, une minute.`,
        `**Ouvrir la barrière à la main,** toujours, d’un seul geste, avec une raison à choisir ensuite. D’abord on ouvre, puis on explique.`,
      ], after: [
        `**Faites dessiner cet écran avec les personnes qui gardent le parking, sur place, avant tout le reste.** Elles connaissent l’heure où la file se forme, et l’endroit où l’on perd le réseau.`,
      ] },
      { heading: 'L’écran du propriétaire', body: [
        `Vous n’êtes pas sur place. Vous voulez comprendre en deux minutes, sans surveiller personne. Quelques nombres suffisent, si chacun a sa définition écrite.`,
      ], preOrdered: [
        `**L’occupation, heure par heure et par zone.** Définition : véhicules garés divisés par places en service, relevés à heure fixe.`,
        `**La durée moyenne d’un séjour.** Séparez les visiteurs et les abonnés, sinon le nombre ne veut rien dire.`,
        `**Les demi-tours.** Des voitures qui se présentent et repartent. C’est ce que vous perdez quand le panneau se trompe.`,
        `**Les abonnements qui ne servent plus.** Un message poli à la personne, avant de proposer la place à quelqu’un d’autre.`,
        `**Les ouvertures à la main, et leur raison.** Si « papier bloqué » revient chaque jour, il faut réparer l’imprimante.`,
        `**L’écart au recomptage,** jour après jour. C’est la santé de tout le système.`,
      ], after: [
        `**Ces nombres décrivent un lieu, pas une personne.** Une équipe du vendredi soir ouvrira la barrière à la main plus de fois que celle du mardi matin : elle a plus de monde. Ne comparez pas des gens avec un tableau. Demandez-leur ce qui coince.`,
        `Si vous suivez plusieurs parkings, [le tableau de bord en temps réel](${L.bord}) explique comment garder une seule définition par chiffre.`,
      ] },
      { heading: 'Barrière, boucle, caméra : les questions avant d’acheter', body: [
        `Le matériel décide de ce que le logiciel pourra faire. Une barrière fermée à tout autre outil vous attache à un seul vendeur pour longtemps. Demandez ces réponses par écrit, avant de signer.`,
      ], preOrdered: [
        `**Qui installe, et qui répare ?** Deux noms, deux numéros, et un lieu.`,
        `**Quelles pièces tombent en panne, et où sont-elles en stock ?** Une carte électronique à commander à l’étranger, c’est une barrière en panne jusqu’à son arrivée.`,
        `**L’interface est-elle ouverte et documentée ?** Peut-on demander une ouverture, lire un passage, recevoir une panne, depuis un autre logiciel ? Demandez le document, pas une promesse.`,
        `**Que fait la barrière sans courant, et sans réseau ?** L’installateur qualifié répond, et le montre.`,
        `**Comment ouvre-t-on à la main,** et qui a la clé à 23 h ?`,
        `**L’imprimante, le lecteur et la borne supportent-ils la poussière, la chaleur et la pluie d’ici ?** Demandez à voir un appareil installé dehors.`,
        `**À qui appartiennent les données des appareils,** et comment les récupère-t-on ?`,
      ], after: [
        `Pour trouver des sociétés à interroger, voyez les listes avec leurs sources : [domotique et objets connectés](${L.domotique}), et [automatisme industriel](${L.automatisme}). La façon de choisir un intégrateur, avec une installation pilote, est décrite [ici](${L.iot}).`,
        `**Commencez par une seule entrée équipée.** Un mois de poussière et de vrais usagers vous apprendra plus que dix fiches techniques.`,
      ] },
      { heading: 'Le boîtier local : quand Internet tombe, la sortie continue', body: [
        `Si chaque ouverture de barrière demande la permission à un serveur lointain, votre sortie dépend d’un câble dans la rue. Mettez une petite machine sur place.`,
      ], list: [
        `**Elle garde l’essentiel :** les abonnements valables, les séjours ouverts, les règles du jour.`,
        `**Elle décide seule** pour les cas ordinaires, et note chaque décision.`,
        `**Elle envoie tout plus tard,** dans l’ordre, sans doublon. Un passage reçu deux fois ne compte qu’une fois.`,
        `**Elle a une batterie de secours,** pour finir proprement et garder le dernier mouvement.`,
        `**Elle se remplace.** Une deuxième machine préparée, dans une armoire, avec une feuille qui explique le changement.`,
      ], after: [
        `Entre les capteurs et ce boîtier, un protocole léger fait l’affaire. Le site de [MQTT](${L.mqtt}) le présente comme un standard de messagerie pour les objets connectés, et met en avant les réseaux peu fiables et trois niveaux de qualité de remise des messages.`,
        `**Demandez à voir l’essai : on débranche Internet, trois voitures sortent, on rebranche.** Les trois sorties doivent apparaître, une fois chacune, à la bonne heure.`,
      ] },
      { heading: 'Le stationnement dans la rue : demander d’abord', body: [
        `Une rue n’est pas un terrain privé. Avant de dessiner une application pour des places au bord d’un trottoir, il faut savoir qui décide.`,
      ], preOrdered: [
        `**Demandez à la commune** qui gère ces places, et si une autorisation ou un contrat est nécessaire. Obtenez une réponse écrite.`,
        `**Demandez à un professionnel** ce que ce document vous permet, et ce qu’il vous interdit.`,
        `**Parlez aux personnes qui gardent déjà ces rues.** Elles connaissent les habitudes, les riverains et les heures. Un projet qui les ignore part avec un problème humain, pas technique.`,
        `**Prévoyez le riverain, la livraison, l’ambulance et la personne sans téléphone.**`,
      ], after: [
        `Si vous êtes la commune : décrivez le service attendu, pas une marque d’appareil. Demandez que les données restent les vôtres, dans un format lisible par un autre outil. L’[Alliance for Parking Data Standards](${L.apds}) présente ses spécifications comme un langage commun pour partager les informations de stationnement ; elles se demandent sur son site. **Et essayez une rue, pendant un mois, avant d’en équiper cent.**`,
      ] },
      { heading: 'Une application avec plusieurs parkings', body: [
        `L’idée revient chez les fondateurs : une carte, tous les parkings de la ville, les places libres en direct, et une réservation. L’écran est facile. La vérité derrière chaque point est difficile.`,
      ], list: [
        `**Une disponibilité en direct n’existe que si le parking l’envoie.** Un compteur relié, ou une personne qui appuie sur « il reste de la place ». Sinon, écrivez « à confirmer », avec l’heure de la dernière information.`,
        `**Une carte pleine de points gris fait perdre la confiance.** La personne essaie une fois, arrive devant une grille fermée, et ne revient pas.`,
        `**Commencez avec un parking et un quartier.** Un seul lieu où l’information est vraie vaut plus que deux cents noms copiés.`,
        `**Le parking doit y gagner quelque chose dès la première semaine :** un écran pour ses abonnés, un compte juste, des heures creuses mieux remplies.`,
        `**Réservez seulement là où une personne ou un système tient la place.** Ailleurs, montrez le chemin et les horaires, rien de plus.`,
        `**Écrivez qui répond** quand la place promise est prise. Le parking, ou vous ?`,
      ], after: [
        `Pour le fond de carte, [OpenStreetMap](${L.osm}) propose des données ouvertes : il faut citer OpenStreetMap et ses contributeurs, et un résultat construit à partir de ces données se distribue sous la même licence. Son [étiquette pour les parkings](${L.osmtag}) peut porter le nombre de places, les personnes autorisées et l’existence d’un paiement. Une fiche peut être absente, ou ancienne : allez voir sur place.`,
        `Le reste du sujet, deux côtés à faire venir en même temps, est dans [la densité d’abord](${L.relation}). Pour la carte elle-même, voyez [la carte interactive](${L.carte}).`,
      ] },
      { heading: 'Louer sa place à quelqu’un', body: [
        `Une place privée vide de 8 h à 18 h, à côté d’un immeuble de bureaux. La louer paraît évident. Voici ce qu’il faut régler avant la première réservation.`,
      ], list: [
        `**Qui est qui.** Une identité vérifiée des deux côtés, et le droit réel de louer cette place. En copropriété, la question se pose avant l’application.`,
        `**Comment on entre.** Un code, un badge prêté, un gardien prévenu ? Le gardien doit connaître la règle, et avoir un numéro à appeler.`,
        `**Qui annule, et jusqu’à quand.** Des deux côtés, avec les mêmes mots.`,
        `**Le retour en avance.** La personne propriétaire rentre à 16 h, et une voiture occupe sa place. Que fait l’application, tout de suite ?`,
        `**Une rayure, une fuite d’huile, une voiture oubliée.** Des photos à l’arrivée et au départ, et une personne qui répond.`,
      ], after: [
        `**Demandez à un professionnel du droit avant d’ouvrir :** contrat, responsabilité, assurance, copropriété. Nous n’en résumons rien ici. Puis essayez avec dix places d’un même immeuble, et des gens qui se connaissent.`,
      ] },
      { heading: 'Plaques, images, heures : ce qu’un parking sait des gens', body: [
        `Une liste d’entrées et de sorties dit à quelle heure une personne part travailler, quel soir elle n’est pas rentrée, quelle clinique elle visite. Ce n’est pas une donnée de barrière, c’est un morceau de vie.`,
      ], list: [
        `**Garder peu.** Pour un visiteur, l’heure et le numéro de séjour. La plaque seulement si elle sert.`,
        `**Effacer à date fixe,** automatiquement. Une image utile pendant un désaccord n’a plus de raison d’exister ensuite.`,
        `**Aucun visage.** Cadrez la caméra sur la plaque. Le parking n’a pas besoin de reconnaître quelqu’un.`,
        `**Chacun voit sa part.** Le poste voit les séjours ouverts. La direction voit des totaux. Une recherche par plaque demande une raison, et laisse une trace.`,
        `**Aucune réponse au téléphone.** « Sa voiture est-elle là ? » ne reçoit pas de réponse, même si la voix est gentille.`,
        `**Dire ce que l’on fait,** à l’entrée, en une phrase lisible.`,
      ], after: [
        `**Le matériel de caméra est réglementé, et les données personnelles aussi. Posez la question avant d’installer,** à l’autorité compétente et à un professionnel. Nous sommes une société de logiciel, nous ne résumons aucune règle ici.`,
      ] },
      { heading: 'L’IA dans un parking : aider, jamais accuser', body: [
        `Un parking intelligent n’a pas besoin de deviner. Il a besoin d’aider une personne à décider. Trois travaux sont raisonnables.`,
      ], preOrdered: [
        `**Lire une plaque et demander confirmation** quand la lecture est incertaine.`,
        `**Prévoir une heure chargée,** à partir de l’historique de votre propre parking, comparé à une règle simple : « comme mardi dernier ». Si elle ne fait pas mieux que cette règle, gardez la règle.`,
        `**Regrouper les réclamations.** « Douze messages parlent de la même borne. » Mesurez-la avec de vraies phrases de vos usagers, en darija, en arabe et en français, avant de vous y fier.`,
      ], after: [
        `Et ce qu’elle ne doit pas faire :`,
      ], ordered: [
        `**Accuser.** Une anomalie est une question à poser, pas une conclusion.`,
        `**Refuser une sortie.** Une personne décide, et elle peut toujours ouvrir.`,
        `**Reconnaître un visage,** ni deviner qui conduit.`,
        `**Envoyer vos images n’importe où.** Une [IA privée](${L.llm}) peut tourner sur vos serveurs ou en Europe. Voyez [nos systèmes d’IA](${L.ai}).`,
      ] },
      { heading: 'Relier le parking au reste de la maison', body: [
        `Un parking vit à côté d’un hôtel, d’un cinéma, d’un magasin ou d’une entreprise. Une connexion bien choisie évite une double saisie.`,
      ], list: [
        `**L’hôtel.** La réservation de la chambre crée le séjour au parking. À la remise de la clé, la sortie est déjà réglée. Le logiciel de l’hôtel a [sa page](${L.hotel}).`,
        `**Le cinéma, le restaurant, le magasin.** Un code validé à la caisse accorde un temps. Il ne sert qu’une fois.`,
        `**L’entreprise.** Le badge du personnel ouvre aussi le parking, et s’arrête le jour du départ.`,
        `**L’événement.** Le billet et la place se vendent ensemble. Pour le billet et le contrôle à la porte, voyez [la billetterie](${L.billet}).`,
        `**La comptabilité.** Un fichier propre, chaque jour, avec les totaux par moyen de paiement.`,
      ], after: [
        `**Pour chaque connexion, écrivez ce qui se passe quand elle tombe.** Si la réponse est « la barrière reste fermée », changez la réponse. La façon de relier un logiciel existant est expliquée [ici](${L.api}).`,
      ] },
      { heading: 'Outil prêt, outil réglé, ou sur mesure', body: [
        `Trois réponses honnêtes, de la plus légère à la plus longue.`,
      ], preOrdered: [
        `**Un outil prêt** convient à un parking simple, avec une barrière et des tickets. Il est parfois fourni avec le matériel. Vérifiez l’arabe à l’écran, l’ouverture à la main, l’export de vos données, et ce qui se passe sans Internet.`,
        `**Un outil existant, réglé pour vous,** convient si vos règles ressemblent aux siennes. Demandez vos vingt exemples de tarif, et regardez-le calculer.`,
        `**Un logiciel sur mesure se discute** quand vous avez plusieurs parkings avec des règles différentes, un hôtel ou un centre commercial à relier, des appareils de marques diverses, une application pour vos usagers, ou des données qui doivent rester chez vous.`,
      ], after: [
        `**Un mélange est possible :** le matériel et son logiciel de base d’un côté, une application à vous de l’autre, reliés par une interface ouverte. C’est pourquoi cette interface se demande avant l’achat.`,
      ] },
      { heading: 'L’essai : de la boue, minuit, et un vrai vendredi soir', body: [
        `Une démonstration se fait avec une voiture propre et un bon réseau. Votre essai commence là où elle s’arrête.`,
      ], preOrdered: [
        `**La plaque sale.** Que voit la personne au poste ? Combien de gestes pour corriger ?`,
        `**Deux voitures collées.** Une seule ouverture, deux passages. Que dit le compteur ?`,
        `**Le réseau coupé pendant un paiement.** Une seule opération doit rester, et la personne doit savoir si elle a payé.`,
        `**Le passage de minuit.** Un séjour commence à 23 h 40. Dans quelle journée apparaît-il ?`,
        `**L’horloge d’une machine avancée de dix minutes.** Le système le remarque-t-il ?`,
        `**Le parking plein.** Un abonné arrive, puis une réservation, puis une ambulance. Qui passe, et qui le décide ?`,
        `**Un vrai vendredi soir,** ou le jour le plus chargé chez vous. Chronométrez trente sorties.`,
        `**Une semaine en parallèle avec les tickets.** Chaque soir, on compare. Chaque différence a une explication.`,
      ], after: [
        `**Les tickets papier se retirent quand l’équipe du poste le demande,** pas quand le calendrier du projet le prévoit. Gardez-en un carnet dans le tiroir, pour toujours.`,
      ] },
      { heading: 'Les cas où il vaut mieux ne pas construire', body: [
        `Voici quand nous conseillons d’attendre, ou de faire plus simple.`,
      ], list: [
        `**Votre gardien voit toutes les places depuis sa chaise.** Un carnet suffit.`,
        `**Le problème est le marquage au sol.** De la peinture et un peu d’éclairage passent avant une application.`,
        `**Vous n’avez pas encore l’autorisation** pour la rue ou le terrain.`,
        `**Les règles changent selon la personne qui demande.** Écrivez-les d’abord. Un logiciel rendra visibles des exceptions que personne ne veut expliquer.`,
        `**Vous voulez surprendre vos employés.** Un outil construit contre ses utilisateurs sera contourné, et le compte sera plus faux qu’avant.`,
        `**Votre application dépend de cinquante parkings qui n’ont rien signé.** Revenez avec un seul, et ses vraies places.`,
      ], after: [
        `**Une chose à faire demain à 17 h 20, sans aucun logiciel :** comptez les places vides, vous-même, à pied. Comparez avec le panneau, ou avec le carnet. L’écart que vous trouverez est le meilleur cahier des charges de cette page.`,
      ] },
      { heading: 'Quinze mots pour la personne de l’informatique', body: [
        `À lire avant la réunion, pour poser de bonnes questions.`,
      ], list: [
        `**ANPR ou ALPR.** Les noms anglais de la lecture automatique de plaques.`,
        `**Inductive loop.** La boucle dans le sol qui sent le métal d’un véhicule.`,
        `**Relay.** Le petit interrupteur qui donne l’ordre d’ouvrir à la barrière.`,
        `**Fail-open.** Un appareil qui, en panne, reste du côté ouvert. À décider avec l’installateur.`,
        `**Edge controller.** Le boîtier local qui décide sur place.`,
        `**MQTT.** Un protocole léger de messages, pour les capteurs et les objets connectés.`,
        `**ONVIF.** Des profils communs pour que des caméras et des logiciels de marques diverses se comprennent.`,
        `**Idempotent event.** Un passage reçu deux fois ne compte qu’une fois.`,
        `**Exclusion constraint.** La règle de base de données qui refuse deux réservations qui se chevauchent.`,
        `**Hold.** Une place retenue pour un court délai, pendant que la personne termine.`,
        `**Reconciliation.** Le rapprochement entre le compteur, le recomptage et la caisse.`,
        `**Webhook.** Un message envoyé par un logiciel à un autre quand quelque chose change.`,
        `**Audit log.** Le journal que personne ne peut réécrire.`,
        `**RFC 3339.** Une façon d’écrire la date et l’heure avec leur décalage. Utile quand trois machines notent le même passage.`,
        `**amenity=parking.** L’étiquette d’OpenStreetMap pour un parking, avec capacity, access et fee.`,
      ] },
      { heading: 'Construire, une preuve à la fois', body: [
        `Aucune durée ici. À chaque étape, une chose que vous pouvez vérifier vous-même.`,
      ], preOrdered: [
        `**Le plan des places.** Chaque niveau, chaque zone, chaque numéro. Preuve : deux personnes comptent et trouvent le même total.`,
        `**Les règles, en tableau.** Accès, abonnements, tarif, ticket perdu. Preuve : vingt exemples, avec leur résultat.`,
        `**L’écran du poste.** Entrée, sortie, recomptage, ouverture à la main. Preuve : une matinée tenue sans carnet, puis comparée.`,
        `**Une entrée et une sortie reliées,** avec le boîtier local. Preuve : trois sorties sans Internet, écrites une seule fois.`,
        `**Le compteur et son écart.** Preuve : une semaine de recomptages, chaque écart expliqué.`,
        `**Les abonnés et le paiement.** Preuve : un paiement refusé puis repris, une seule opération.`,
        `**La page de la personne au volant,** puis l’application. Preuve : une personne qui ne connaît pas le lieu retrouve sa voiture.`,
        `**La réservation.** Preuve : deux téléphones demandent la dernière place au même instant, un seul l’obtient.`,
      ], after: [
        `La lecture de plaque et les capteurs par place viennent quand ces huit preuves existent, ou à la place d’une étape si votre lieu l’exige. **La troisième étape est déjà utile seule : un écran au poste, et un compte que l’on peut corriger.**`,
      ] },
      { heading: 'Votre projet, sur une seule page', body: [
        `Recopiez ces lignes, répondez en quelques mots, et envoyez la même feuille à chaque entreprise.`,
      ], preOrdered: [
        `**Votre lieu :** public, commercial, entreprise, résidence, santé, événement.`,
        `**Les places :** combien, sur combien de niveaux, et lesquelles sont réservées à certains.`,
        `**Les entrées et les sorties :** combien, et ce qui les ferme aujourd’hui.`,
        `**Le matériel déjà là :** marque, âge, document d’interface.`,
        `**Les usagers :** visiteurs, abonnés, personnel, livraisons, motos.`,
        `**L’heure la plus chargée,** et la longueur de la file, comptée une fois.`,
        `**Vos règles,** même incomplètes, en tableau.`,
        `**Les moyens de paiement** voulus, espèces comprises.`,
        `**Les trois derniers désaccords à la sortie.**`,
        `**Le réseau et le courant :** ce qui tombe, et quand.`,
        `**Les autorisations :** obtenues, demandées, ou à vérifier.`,
        `**Les outils à relier :** hôtel, caisse, badge, comptabilité.`,
        `**Les langues,** au poste et pour les usagers.`,
        `**Qui voit quoi, et quand on efface.**`,
        `**Au nom de qui** seront le code et les comptes.`,
      ], after: [
        `La version longue s’écrit avec [le cahier des charges](${L.cahier}). Pour peser un logiciel existant face au sur-mesure, voyez [comment décider](${L.choisir}).`,
      ] },
      { heading: 'Les meilleures entreprises pour développer une application de parking en Algérie', body: [
        `Cette page ne classe personne. Et disons-le franchement : **nous n’avons pas vérifié lesquelles de ces entreprises ont déjà construit un logiciel de parking.** Voici des listes avec leurs sources, selon ce que vous cherchez.`,
      ], list: [
        `**Une application pour vos usagers :** les [entreprises de développement d’application](${L.apps}).`,
        `**Un logiciel de gestion à votre façon :** le [développement de logiciel sur mesure](${L.sm}).`,
        `**Des capteurs et des objets connectés :** les [entreprises de domotique et d’IoT](${L.domotique}).`,
        `**Une barrière, une armoire électrique, un automate :** l’[automatisme industriel](${L.automatisme}).`,
        `**Des badges et des accès :** la [pointeuse et le contrôle d’accès](${L.pointeuse}).`,
        `**Un paiement en ligne :** les [solutions de paiement](${L.paiement}).`,
        `**Les véhicules de votre propre société :** les [logiciels de parc et de transport](${L.parcs}).`,
      ], after: [
        `Puis sept questions, à toutes, la nôtre comprise. **Demandez une démonstration plutôt qu’une réponse.**`,
      ], ordered: [
        `**« Débranchez Internet. Faites sortir trois voitures. Montrez-nous le journal. »**`,
        `**« Le compteur est faux de cinq. Corrigez-le devant nous. Que reste-t-il écrit ? »**`,
        `**« Deux téléphones réservent la dernière place. Que voit chacun ? »**`,
        `**« J’ai perdu mon ticket. Combien de gestes avant que je sorte ? »**`,
        `**« Coupez le courant de la barrière. Qui l’ouvre, et comment ? »**`,
        `**« Qui a cherché cette plaque hier ? »**`,
        `**« Nous partons dans un an. Exportez nos séjours et nos abonnés devant nous. »**`,
      ] },
      { heading: 'Symloop, et le compte juste', body: [
        `Symloop est une société de logiciel à Alger et à Sétif, avec plus de 100 projets livrés. Elle construit des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA, dont des IA privées, sur les serveurs du client ou en Europe. **La barrière, le câblage et la sécurité appartiennent à votre installateur. Notre métier est le logiciel : que l’écran dise la même chose que les places.**`,
        `Quatre points à connaître avant de nous écrire.`,
      ], list: [
        `**Un périmètre écrit avant de commencer.** Les règles en tableau, les six incidents et la façon de corriger le compteur y ont leur place. Si un point compte pour vous, demandez qu’il y figure.`,
        `**Une démonstration toutes les deux semaines.** Venez avec une personne du poste. Ses questions sont les bonnes.`,
        `**Le code et les comptes au nom du client.** Pour une autre règle, faites-la écrire dans le périmètre.`,
        `**Une note de 5,0 sur Clutch,** à lire à la source.`,
      ], after: [
        `Voyez [le développement de logiciels](${L.soft}), puis [écrivez-nous](${L.contact}) avec trois choses : le plan de vos places, même au crayon, votre heure la plus chargée, et le dernier désaccord à la sortie. **Pas besoin d’un cahier des charges terminé pour commencer à parler.**`,
      ] },
      { heading: 'Douze questions sur l’application parking', faq: [
        { q: 'Comment créer une application parking ?', a: `Commencez par le plan des places et les règles écrites en tableau. Construisez l’écran de la personne au poste, reliez une entrée et une sortie, puis ajoutez les abonnés, le paiement et la page de la personne au volant. Essayez une semaine en parallèle avec les tickets.` },
        { q: 'Quelles fonctions en premier ?', a: `L’entrée et la sortie avec leur heure, le recomptage avec une raison, l’ouverture à la main, et la recherche d’un séjour quand le ticket est perdu. La réservation et la lecture de plaque viennent ensuite.` },
        { q: 'Qu’est-ce qu’un logiciel de gestion de parking ?', a: `Un outil qui relie des places, des temps, des personnes ou des véhicules, et des règles. Il sait ce qui est libre, applique les abonnements et le tarif, commande la barrière et garde un journal. On dit aussi système de gestion de parking.` },
        { q: 'Un tableau Excel suffit-il ?', a: `Oui, pour un petit parking avec une entrée et quelques abonnés. Il ne suffit plus quand deux personnes le modifient, quand une barrière doit réagir, ou quand il faut prouver une heure d’entrée.` },
        { q: 'Une application peut-elle montrer les places libres en temps réel ?', a: `Oui, si le parking les compte bien et envoie l’information. Un compteur de barrière dérive : dans notre exemple, il affiche 112 véhicules quand 93 sont garés, et dit « complet » avec sept places vides. Prévoyez un recomptage, et l’heure de la dernière information.` },
        { q: 'La lecture de plaque marche-t-elle ?', a: `Elle rend service, et elle échoue aussi : boue, plaque étrangère, moto, voiture non déclarée. Dans notre exemple de dix arrivées difficiles, elle en laisse passer 6. Testez-la avec des photographies de votre entrée, et gardez une personne qui peut corriger.` },
        { q: 'Combien d’abonnements pour 100 places ?', a: `Cela dépend de vos présences heure par heure. Dans notre exemple, 100 abonnements laissent 8 places à 11 h, 110 en laissent une, et 120 font repartir six véhicules. Relevez vos propres heures pendant plusieurs semaines avant de choisir.` },
        { q: 'Est-ce que cela marche sans Internet ?', a: `Oui, si un boîtier local garde les abonnements, les séjours ouverts et les règles. Il décide sur place et envoie tout plus tard, sans doublon. Demandez à voir trois sorties, câble débranché.` },
        { q: 'Que se passe-t-il pendant une coupure de courant ?', a: `Personne ne doit rester enfermé. La barrière s’ouvre, ou une personne l’ouvre à la main, selon ce que l’installateur qualifié a prévu avec les consignes du bâtiment. Le compte se refait après, avec deux signatures.` },
        { q: 'Peut-on réserver une place à l’avance ?', a: `Oui, si le parking tient vraiment la place. Il faut une heure d’arrivée, une tolérance annoncée, une règle pour l’absence, et une base de données qui refuse deux réservations sur la même place au même moment.` },
        { q: 'Existe-t-il une application pour trouver un parking à Alger ?', a: `Nous n’avons pas vérifié les applications ni les parkings, donc nous n’en nommons aucun. Pour vous garer aujourd’hui, une application de cartes est le plus simple. Regardez la date des avis et l’heure de fermeture.` },
        { q: 'Qui peut développer une application parking en Algérie ?', a: `Une société de logiciel pour l’application et la gestion, et un installateur qualifié pour la barrière et le courant. Cette page renvoie vers des listes avec leurs sources, sans classer personne. Posez les sept questions à chacune, la nôtre comprise.` },
      ] },
    ],
    pullQuotes: [
      { after: 4, text: 'Un total juste ne prouve pas que le comptage est juste.' },
      { after: 11, text: 'Ne promettez pas une place que vous ne tenez pas.' },
      { after: 16, text: 'Un ticket perdu n’est pas une faute.' },
    ],
    cta: { eyebrow: 'Un creux, un caillou', title: 'Combien de places sont vides quand le panneau dit complet ?', body: 'Comptez-les une fois, à pied, à votre heure la plus chargée, puis racontez-nous. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: '/matricule-algerie-codes-wilayas-plaque-immatriculation-excel-json/', kind: 'Données', name: 'Matricules algériens : codes des 69 wilayas et lecture d’une plaque' },
      { href: L.creneau, kind: 'Réservation', name: 'Le même créneau réservé deux fois' },
      { href: L.covoit, kind: 'Transport', name: 'Créer une application de covoiturage' },
      { href: L.syndic, kind: 'Résidence', name: 'Le logiciel de syndic et ses résidents' },
      { href: L.horsligne, kind: 'Hors ligne', name: 'Une application qui marche sans réseau' },
      { href: L.iot, kind: 'Capteurs', name: 'Choisir un intégrateur IoT' },
      { href: L.billet, kind: 'Événement', name: 'La billetterie et le contrôle à la porte' },
    ] },
  },
  en: {
    kind: 'Paid car parks, shopping centres, residences, clinics · Spaces, barrier, exit · Algeria · 2027',
    title: 'Parking app in Algeria (2027): spaces, reservation, barrier and licence plate recognition',
    dek: 'The panel says “full”, and seven spaces are empty. Here is how to build a parking app that knows its spaces, corrects its counter, lets people out without an argument, and never blocks a barrier.',
    publishedAt: 'December 2026', readTime: '35 min read', author: 'Symloop', about: ['Parking app', 'Parking management system', 'Parking management software', 'Smart parking', 'Parking reservation app', 'Parking barrier', 'Licence plate recognition', 'Company car park management'],
    intro: [
      `**A parking app knows, minute by minute, which spaces are free, who may come in, and what to do when the exit gets complicated.** For the person at the wheel, it means a shorter way to a space. For you, it means a correct count, and an answer ready on the day somebody loses their ticket.`,
      `**Are you simply looking for somewhere to park in Algiers, now? This page is not a list of car parks, and we have checked none.** Open a map app: that is the tool you need.`,
      `The rest is written for the person who runs a paid car park near a station, a market or an airport; for a shopping centre, a clinic, a hotel or a company whose car park fills up; for a residence or an office building; for a municipality or its operator; for an event organiser; and for somebody who wants to create a parking reservation app.`,
      `**One precision, once only.** The car park, the vehicles, the subscribers, the minutes and every count that follows are constructed examples, not measurements. The official pages quoted were read on 28 December 2026.`,
    ],
    sections: [
      { heading: '17:20: full, with seven empty spaces', body: [
        `The scene is constructed for the example. It is 17:20. The panel at the entrance says “full”. A car turns round and leaves. On the second level, seven spaces are empty.`,
        `At the exit, a person cannot find their ticket. Four cars are waiting behind them. At the desk, somebody has to choose: believe them straight away, or make everybody wait. In the evening, the counter for 17:20 is read again: 112 vehicles, in a car park of 100 spaces.`,
      ], after: [
        `Nobody did anything wrong. The counter did exactly what it was asked to do: it counted barrier movements. It never counted vehicles.`,
        `Think of an old game played with pebbles. A flat stone, rows of hollows, a handful of pebbles. To know the state of the game, you look at the hollows. You do not rely on what you remember of the moves. **A car park asks for the same thing: a hollow is a space, a pebble is a vehicle, and the truth is in the hollows.**`,
        `Five ideas hold the whole page together. A car park sells a space for a time, not an entry. A counter drifts, so somebody is chosen to correct it. A car park is judged at the exit. A reservation is a promise. And a barrier must always be able to open.`,
      ] },
      { heading: 'One entrance, one guard, one ticket book: that can be enough', body: [
        `Is your car park small? Does it have a single entrance, a person who sees every space, and few regulars? A book of numbered tickets and a count every evening can do the work very well. Start there, and keep your money.`,
        `Parking management software becomes useful when one of these signs appears.`,
      ], list: [
        `**Two entrances, or an entrance and an exit far apart.** Nobody sees everything at once.`,
        `**Subscribers.** You need to know who has paid, until when, and for which car.`,
        `**Several levels.** The empty spaces hide at the top or at the back.`,
        `**Reservations.** Somebody pays for a space they cannot see yet.`,
        `**Arguments at the exit,** about an arrival time or a lost ticket.`,
        `**An owner who is not on site,** and who wants to understand the day without calling ten times.`,
      ], after: [
        `**None of these signs? Number the tickets, write down the time, and count the empty spaces at the same hour every evening.** These three habits will still help on the day you have parking software.`,
      ] },
      { heading: 'What a car park really manages: four things', body: [
        `It looks like managing a barrier. In fact, a parking management system connects four things.`,
      ], preOrdered: [
        `**A space.** It has a level, a zone, a number and a state: empty, taken, reserved, out of service.`,
        `**A time.** A start, an end, or a start with no known end. This is what you sell.`,
        `**A person or a vehicle.** An anonymous ticket, a plate, a subscription, a reservation.`,
        `**A rule.** Who comes in, where, at what hours, and what happens when the time runs over.`,
      ], after: [
        `A disagreement starts when these four things are mixed up. A subscriber changes car: the rule was about the person, the tool only knows the plate. A customer stays ten minutes longer: the tool sold an entry, they had bought a time.`,
        `**So write each rule with these four words.** “This subscription opens this zone, for this car, from this hour to that hour.” If the sentence cannot be written, the screen cannot be understood.`,
      ] },
      { heading: 'Six car parks, six needs', body: [
        `“Parking software”, “company car park management”, “smart parking”: the same words for very different places. Find yours: the gesture that counts, what people fear, what stops the project.`,
      ], preOrdered: [
        `**The paid public car park.** The gesture: letting people out quickly. The fear: an argument at the desk, in front of a queue. What stops the project: an exit slower than the ticket book.`,
        `**The shopping centre.** The gesture: guiding people to the level where spaces are left. The fear: customers who leave without coming in. What stops the project: a free-time rule that each shop applies in its own way.`,
        `**The company.** The gesture: sharing between staff, visitors and service vehicles. The fear: reserved spaces that stay empty all day. What stops the project: exceptions agreed out loud and never written down.`,
        `**The residence.** The gesture: letting a guest in without waking the guard. The fear: an unknown car on a private space. What stops the project: an app that half the families do not install.`,
        `**The clinic or the hospital.** The gesture: keeping a way clear, and spaces close to the door. The fear: an ill person driving round and round. What stops the project: a machine to work out on a worrying day.`,
        `**The event, or the long stay near an airport.** The gesture: absorbing arrivals within an hour, or finding a car again after two weeks. The fear: a space promised twice. What stops the project: relying only on a mobile network that is overloaded.`,
      ], after: [
        `Do you recognise yourself in two lines? Write down which one comes first. **A first version that serves one kind of car park well is worth more than a screen meant for all of them.**`,
        `Some needs have a page of their own: [a company’s own fleet](${L.parc}) and [its fuel](${L.flotte}), [taxi and ride-hailing apps](${L.vtc}), [car rental](${L.location}), [carpooling](${L.covoit}), [the charges and complaints of a co-owned building](${L.syndic}), or [staff badges and attendance](${L.pointeuse}). Here, we talk about spaces.`,
      ] },
      { heading: 'Why the counter goes wrong, a little more every hour', body: [
        `A barrier counter adds one at the entrance and takes one away at the exit. It is simple, and it works as long as every movement is clean. A real day is not.`,
        `Here is our example day: 100 spaces, 93 vehicles parked at 17:20, and six ordinary events. Some add vehicles that are not there. Others forget some. **Tick what your system can handle, and watch the panel.**`,
      ], visual: 'compteur', after: [
        `With nothing handled, the counter shows 112 vehicles, and the panel says “full”. The gap is 19. But there is something more awkward: those 19 hide 30 vehicles counted too many, and 11 forgotten.`,
        `Tick only “Two cars, one opening”. The gap goes from 19 to 25. **You corrected a real error, and the total became more wrong.** That is not a defect: two opposite errors were hiding each other, and you have just removed one.`,
        `Now tick “Barrier left open” and “Leaving by the service gate”, and nothing else. The counter shows 93, like reality. Four errors are still there: 11 too many, 11 forgotten. **A correct total does not prove that the counting is correct.** Tomorrow, the same errors will not have the same size.`,
        `With all six events handled, the panel announces seven free spaces, and they exist. In real life, a seventh event will come. Hence the next section.`,
      ] },
      { heading: 'Correcting a counter: who, when, and with what trace', body: [
        `A counter that nobody is allowed to correct ends up unplugged. A counter that everybody corrects in silence is worth nothing. Between the two, there is a small procedure.`,
      ], preOrdered: [
        `**Choose the moment.** A quiet hour, the same one every day. Counting is quick when the car park is almost empty.`,
        `**Count the hollows, not the pebbles.** When the car park is full, it is easier to count the empty spaces.`,
        `**Enter the number you saw, without looking first at the number shown.** Otherwise the eye corrects by itself.`,
        `**Give a reason.** “Barrier left open around 15:00.” A short list of reasons, and one free line.`,
        `**Keep both numbers.** The old one, the new one, the time, the name. Nothing is erased.`,
        `**Read it again once a week.** If the same reason comes back, the problem is at the barrier, not in the software.`,
      ], after: [
        `This trace protects the person at the desk first. If somebody asks one day why Tuesday’s count changed, the answer is written, with the time and the reason. **A gap accuses nobody: it shows where to look.**`,
        `A log that cannot be rewritten, and different rights for different people: the method has [its own page](${L.roles}).`,
      ] },
      { heading: 'Counting entries, or watching each space', body: [
        `There are two main ways to know whether there is room left. You count what goes past, or you look at what is parked. Each tool knows one thing, and does not know another.`,
      ], list: [
        `**The loop in the ground.** A wire under the surface senses a mass of metal. It knows that something went past. It does not know what, and a motorbike can escape it.`,
        `**The camera at the entrance.** It can read a plate and keep a time. It does not know where the car parked.`,
        `**One sensor per space.** It knows whether this hollow is empty. It does not know whose pebble it is, and it has a battery or a cable to look after.`,
        `**A camera watching a row.** It can estimate the empty spaces of a zone. A pillar, a shadow or a tall lorry gets in its way.`,
        `**The guard’s phone.** One round, one picture, one number per zone. Nothing to drill, and real information. It is as old as the last round.`,
      ], after: [
        `**One counter per level, plus a round at a fixed hour, already answers the question “where is there room left?”.** Start there. Add sensors in the zone where people drive round, measure, then decide about the rest.`,
        `Two sources that disagree are good news: they tell you where to count again. The software shows the gap. It does not secretly choose the one that suits it.`,
      ] },
      { heading: 'The panel: say “almost full”, and say where', body: [
        `A panel with two words misleads in two ways. “Full” sends somebody away while a space is being freed. “Free” sends ten cars towards three spaces.`,
      ], list: [
        `**At least three states.** “Spaces free”, “almost full”, “full”. You set the thresholds.`,
        `**The level, straight away.** “Level 2: a few spaces”. The person at the wheel knows where to turn.`,
        `**A number only if it is true.** If your count drifts by five vehicles a day, do not display “4 spaces”.`,
        `**A margin before “full”.** A few hollows kept back save the last car from driving round for nothing.`,
        `**The time of the last contact, for you.** A panel frozen since 14:00 must be seen in the office, not in the street.`,
        `**Short words, in Arabic and in French,** readable at night and in the rain.`,
      ], after: [
        `**If the system does not know, it says so: “ask at the desk”.** That is less impressive than a figure, and far more useful than a wrong one.`,
      ] },
      { heading: 'Recognising a vehicle: five methods, ten arrivals', body: [
        `Ticket, badge, plate, phone, or simply a person: every method works on the day of the demonstration. Let us look at it on a difficult day.`,
        `We chose ten example arrivals that cause trouble: mud, rain, a motorbike, a badge left at home, a person with a child in a wheelchair. **Choose a method, and see who stays in front of the entrance.** This is not a measurement of reliability, it is a list of questions.`,
      ], visual: 'lecture', after: [
        `Plate reading lets 6 arrivals out of 10 through. The ticket lets 7 through, the badge 8, the code on the phone 5. The person with a phone reaches 9, and still has to call the office once.`,
        `**No method reaches ten.** So plan two: one for ordinary days, and a person who can be reached for the others. A call button that really rings somewhere counts for more than a second camera.`,
        `Look at the last line of the figure too. Each method has a failure of its own. Paper gets lost. One plate is taken for another. The battery is flat on the way back. That is the failure your team will meet, so write its answer before opening.`,
      ] },
      { heading: 'Licence plate recognition, without a promise', body: [
        `A camera takes a picture, a program looks for a series of characters in it, and the result opens a barrier or finds an entry. It really helps: no paper, no window to open in the rain, an arrival time found again when the ticket has disappeared.`,
        `Here is what can make it fail.`,
      ], list: [
        `**The plate itself.** Mud, a knock, a screw in the middle of a digit, a plate painted by hand or fixed at an angle.`,
        `**The light.** Low sun ahead, headlights at night, a reflection after the rain.`,
        `**The angle and the speed.** A camera set too high, a car that arrives while turning.`,
        `**The format.** A foreign plate, a motorbike, a trailer.`,
        `**Two characters that look alike.** A 3 taken for an 8 is enough to open the wrong line.`,
      ], after: [
        `**Before you buy, test with your own pictures.** Take photographs at your entrance, with the agreement of the people concerned: in the morning, in the evening, at night, on a rainy day. Give them to the supplier, without the answer. Count the plates read in full, those with one mistake, and those it did not see. If some plates carry Arabic and Latin characters, ask for both to be in the test.`,
        `Then three rules. An uncertain reading is shown to a person, who confirms or corrects it in one gesture. The picture stays as long as it is useful, then it is erased. And a reading error never keeps anybody at the exit.`,
        `For the IT person: the page of [ONVIF Profile M](${L.onvif}) describes metadata and events for analytics applications, with a definition for the licence plate, and names access to a car park among its uses. Ask the camera seller whether their model conforms to this profile, and have it written down. Choosing surveillance cameras and keeping their pictures is covered [elsewhere](${L.video}).`,
      ] },
      { heading: 'A hundred spaces: how many subscriptions should you accept?', body: [
        `You have a hundred spaces. Do you sell a hundred subscriptions? Your subscribers do not all come at the same hour. Some work in the morning, others are on leave, and visitors arrive as well.`,
        `Our example keeps a fixed share of subscribers present at each hour, from 8:00 to 20:00, and a fixed number of visitors. **Move the slider, and watch the busiest hour.**`,
      ], visual: 'abonnes', after: [
        `With 100 subscriptions, the busiest hour is 11:00: 92 vehicles, and 8 spaces still empty. With 110, one single space is left. With 120, six vehicles turn round and leave, while 74 spaces are empty at 20:00.`,
        `**Too few subscriptions leave spaces empty all day. Too many send away somebody who has paid.** No number is right everywhere, and the one in the example is not yours. You need your own attendance, hour by hour, over several weeks, with Ramadan, the start of the school year and Fridays.`,
        `Three settings are worth more than a bet. Subscriptions by period: day, evening, weekend. A number of visitors limited at the busiest hour. And a clear sentence in the subscriber’s contract: an allocated space, or access with no space promised? These are two different products.`,
      ] },
      { heading: 'Reserving means promising', body: [
        `A parking reservation looks simple: a date, a time, a button. But a person is going to drive to you, counting on that space. Do not promise a space you do not hold.`,
      ], preOrdered: [
        `**Hold the space.** As soon as the person starts, the system holds a space for a short time. If they give up, the space comes back.`,
        `**Ask for the arrival time,** and not only the day.`,
        `**Announce the tolerance.** “Your space is kept until so many minutes after the time.” The sentence is read before paying.`,
        `**Plan for the absence.** Once that time has passed, the space goes back to the public, and the person receives a clear message.`,
        `**Plan for the vehicle that stays too long.** The next person arrives, and their space is taken. You need spare spaces, and somebody to give them.`,
        `**Keep a share without reservation.** A car park that is entirely reserved leaves empty hollows in full view of everybody else.`,
      ], after: [
        `**Never selling the same space twice: that is settled in the database, not on the screen.** Two people can press at the same instant. The [PostgreSQL documentation](${L.pg}) shows an exclusion constraint that prevents two overlapping ranges of time from existing in a table at the same time, and its example applies it room by room. For a car park, the room becomes the space.`,
        `This logic, with the waiting list and the deposit, is explained in [the same slot booked twice](${L.creneau}).`,
      ] },
      { heading: 'Spaces for some people, explained to everybody', body: [
        `Some spaces have a rule of their own. If the rule is not written on site, the person at the desk spends the day explaining it, and sometimes defending it.`,
      ], list: [
        `**People with reduced mobility.** Close to the door, wide enough, on a way without steps. These spaces never serve as a reserve when the car park is full. For the dimensions and the number, ask a professional.`,
        `**Families.** A door wide open and a pushchair need width.`,
        `**Electric charging.** A space for charging is not a space for sleeping. Write down what happens when the charge is finished.`,
        `**Deliveries.** A short time, clearly shown, and an exit that does not cross the queue.`,
        `**Motorbikes.** A zone of their own, a planned way in, and a line in the counter. Otherwise they pass beside the barrier, and the count drifts.`,
        `**Service and emergency vehicles.** A way that is always clear, with no exception in the software.`,
      ], after: [
        `**A rule is shown in three places: on the ground, at the entrance, and in the app.** With the same words. When somebody takes the wrong space, the first message is a help: “This space is reserved. The nearest one is on level 1.”`,
      ] },
      { heading: 'The exit: a few seconds, and the whole queue', body: [
        `A match ends, a shop closes, a day finishes. Everybody leaves at the same time. That is the moment when a car park is judged.`,
        `Our example: 60 vehicles reach the exit in 20 minutes, mostly at the start. One single lane. Each vehicle takes the same number of seconds in front of the barrier. **Change that number.** It is a simple queue calculation, not a forecast for your car park.`,
      ], visual: 'sortie', after: [
        `At 15 seconds, the queue rises to 9 vehicles, and the thirtieth waits 1 min 45 s. At 12 seconds, it falls to 4, and the wait to 48 s. At 24 seconds, it reaches 22 vehicles, and the last car leaves after 24 min 48 s. **Three seconds saved at an ordinary time go unnoticed. At leaving time, they change the evening.**`,
        `What takes seconds away?`,
      ], ordered: [
        `**Paying before going back to the car.** At a machine, at the desk, or on the phone. The barrier checks, and opens.`,
        `**A grace time after payment,** shown in minutes. The person does not have to run.`,
        `**A second lane that changes direction** at leaving time, if the place allows it.`,
        `**A person with a phone in the queue.** They settle the difficult cases before the barrier, not in front of it.`,
        `**A stopping space just before the exit.** The complicated case pulls in there, and the others go through.`,
      ] },
      { heading: 'Paying: four ways, and cash stays possible', body: [
        `One single means of payment, and your car park depends on one single machine. Plan several ways, and keep the same stay number everywhere.`,
      ], list: [
        `**At a machine,** with a large “call somebody” button.`,
        `**At the desk,** in cash or by card. The person at the desk sees the amount and the arrival time, and has nothing to calculate.`,
        `**On the phone,** after scanning the ticket or typing the plate.`,
        `**By subscription,** with a reminder before the end date, not a closed barrier the day after.`,
      ], after: [
        `**A receipt for every payment,** with the stay number, the entry and the exit. A payment refused, then tried again, counts only once.`,
        `Cash asks for one more thing: a till count at every handover, signed by the person leaving and by the person arriving. Online payment methods are listed in [payment solutions in Algeria](${L.paiement}), and card machines in [payment terminals](${L.tpe}).`,
        `This page does not speak of prices, taxes or official invoices. For those, see your accountant.`,
      ] },
      { heading: 'The pricing rule: a table, and twenty examples', body: [
        `A pricing rule said out loud seems clear. Written in a program, it shows its holes. At which minute does the second hour begin? What happens at midnight? And for a lost ticket?`,
        `Write the rule as a table, without sentences: duration, day, zone, type of customer, result. Then prepare twenty example stays with the expected result, worked out by hand by you. The most useful ones are at the edges.`,
      ], list: [
        `**An entry and an exit within the same minute.**`,
        `**A stay that ends exactly at the limit,** then one minute after.`,
        `**A stay that crosses midnight,** and another that crosses the end of a subscription.`,
        `**A stay of four days,** forgotten at the back of level 3.`,
        `**A validation by a shop,** done twice by mistake.`,
        `**A change of rule** while cars are already parked. Which rule applies to them?`,
      ], after: [
        `**These twenty lines are checked before opening, and at every change of rule.** The program goes through them by itself. If a line changes without you wanting it, the update waits.`,
      ] },
      { heading: 'Six incidents at the exit, with the answer written beforehand', body: [
        `On the day everything goes well, nobody thinks about the software. Here are six ordinary days when something breaks, at the exit, in front of a queue.`,
        `For each one, four answers: what the person at the wheel sees, what the desk does, what the system does, what stays written. **Choose the incident.**`,
      ], visual: 'incident', after: [
        `**A lost ticket is not a fault.** With an approximate time and a plate, the system proposes a few entries that are still open. The person at the desk chooses, and the sentence shown to the driver stays calm. If nothing matches, a written rule decides, the same for everybody.`,
        `**A power cut or an evacuation is not negotiated: the barrier opens, or a person opens it by hand.** How the barrier behaves in danger, its wiring and its link with the building’s alarm belong to a qualified installer, who follows the safety instructions of the place. The software has only one part here: never to send an order that keeps a barrier closed. The count is done again later, when everybody is outside.`,
        `Notice the log box. It does not look for somebody to blame. It lets the person who was at the desk say, a week later: “Here is the time, here is what I did, here is why.”`,
      ] },
      { heading: 'The app of the person at the wheel', body: [
        `One hand on a bag, the other on a child, and five minutes late. The parking app is designed for that moment.`,
      ], list: [
        `**Finding their car again.** When the engine stops, the screen offers to keep the level, the zone and a picture of the pillar. On the way back, it shows them first.`,
        `**The time left, in large figures.** On iPhone, Apple describes [Live Activities](${L.activite}) that show up-to-date data on the Lock Screen.`,
        `**Extending in one gesture,** from the waiting room or the shop, if the space is free afterwards. If not, the screen says so at once.`,
        `**No account for a first visit.** A scanned ticket or a plate is enough. The account is offered on the third visit, not before.`,
        `**One hand only.** The useful buttons are at the bottom of the screen, large enough, far enough apart.`,
        `**Nothing to read while driving.** The guidance speaks, the screen stays still. The rest waits until the car has stopped.`,
        `**French, Arabic, Darija, Tamazight.** Short words, chosen with real users. An Arabic screen reads from right to left, with plates and times in the middle: [that is built in from the start](${L.bilingue}).`,
      ], after: [
        `**A web page opened by a QR code at the entrance is enough for a first version.** Installing an app to park for twenty minutes asks a lot for a little. Keep the app for subscribers, and see [what we do on mobile](${L.mobile}) when you get there.`,
      ] },
      { heading: 'The guard’s app', body: [
        `This is the most important screen of the project, and the first to be forgotten. It is used standing up, outside, in full sun, sometimes at night, with somebody waiting for an answer.`,
      ], list: [
        `**Large buttons.** The WCAG 2.2 accessibility rule asks for [at least 24 by 24 CSS pixels](${L.wcag}), with exceptions, and describes a stricter level at 44 by 44. Outside, aim for the second at least.`,
        `**A screen that can be read in the sun:** light background by day, dark background at night, never grey on grey.`,
        `**One hand, and little typing.** Digits, choices, a picture.`,
        `**Everything works without a network.** On the second basement level, the press keeps its time and leaves later. The method has [its own page](${L.horsligne}).`,
        `**The proof when there is a disagreement.** A picture of the scratch already there on arrival, the arrival time, the rule as displayed. The person at the desk shows the screen, and does not have to raise their voice.`,
        `**The handover.** The person leaving and the person arriving count together: empty spaces, till, open incidents. Two signatures, one minute.`,
        `**Opening the barrier by hand,** always, in a single gesture, with a reason to choose afterwards. Open first, explain next.`,
      ], after: [
        `**Have this screen drawn with the people who look after the car park, on site, before anything else.** They know the hour when the queue forms, and the place where the network is lost.`,
      ] },
      { heading: 'The owner’s screen', body: [
        `You are not on site. You want to understand in two minutes, without watching anybody. A few numbers are enough, if each one has its written definition.`,
      ], preOrdered: [
        `**Occupancy, hour by hour and by zone.** Definition: vehicles parked divided by spaces in service, read at a fixed hour.`,
        `**The average length of a stay.** Separate visitors and subscribers, otherwise the number means nothing.`,
        `**Turned away.** Cars that arrive and leave again. This is what you lose when the panel is wrong.`,
        `**Subscriptions no longer used.** A polite message to the person, before offering the space to somebody else.`,
        `**Openings by hand, and their reason.** If “paper jam” comes back every day, the printer needs repairing.`,
        `**The gap at each recount,** day after day. It is the health of the whole system.`,
      ], after: [
        `**These numbers describe a place, not a person.** A Friday evening team will open the barrier by hand more times than the Tuesday morning team: they have more people. Do not compare people with a table. Ask them what gets stuck.`,
        `If you follow several car parks, [the real-time dashboard](${L.bord}) explains how to keep one single definition per figure.`,
      ] },
      { heading: 'Barrier, loop, camera: the questions before buying', body: [
        `The hardware decides what the software will be able to do. A barrier closed to every other tool ties you to one single seller for a long time. Ask for these answers in writing, before signing.`,
      ], preOrdered: [
        `**Who installs, and who repairs?** Two names, two numbers, and a place.`,
        `**Which parts fail, and where are they in stock?** An electronic board to order from abroad means a barrier out of order until it arrives.`,
        `**Is the interface open and documented?** Can another piece of software ask for an opening, read a passage, receive a fault? Ask for the document, not a promise.`,
        `**What does the barrier do without power, and without a network?** The qualified installer answers, and shows it.`,
        `**How is it opened by hand,** and who has the key at 23:00?`,
        `**Do the printer, the reader and the payment machine stand the dust, the heat and the rain here?** Ask to see a unit installed outside.`,
        `**Who owns the data of the devices,** and how do you get it back?`,
      ], after: [
        `To find companies to ask, see the lists with their sources: [home automation and connected objects](${L.domotique}), and [industrial automation](${L.automatisme}). How to choose an integrator, with a pilot installation, is described [here](${L.iot}).`,
        `**Start with one single equipped entrance.** A month of dust and real users will teach you more than ten data sheets.`,
      ] },
      { heading: 'The local box: when the internet goes down, the exit carries on', body: [
        `If every opening of the barrier asks permission from a distant server, your exit depends on a cable in the street. Put a small machine on site.`,
      ], list: [
        `**It keeps the essentials:** valid subscriptions, open stays, the rules of the day.`,
        `**It decides by itself** in ordinary cases, and writes down each decision.`,
        `**It sends everything later,** in order, with no duplicates. A passage received twice counts only once.`,
        `**It has a backup battery,** to finish cleanly and keep the last movement.`,
        `**It can be replaced.** A second machine made ready, in a cupboard, with a sheet that explains the change.`,
      ], after: [
        `Between the sensors and this box, a light protocol does the work. The [MQTT](${L.mqtt}) site presents it as a messaging standard for the Internet of Things, and puts forward unreliable networks and three levels of quality for delivering messages.`,
        `**Ask to see the test: the internet is unplugged, three cars leave, it is plugged back in.** The three exits must appear, once each, at the right time.`,
      ] },
      { heading: 'Parking in the street: ask first', body: [
        `A street is not private land. Before drawing an app for spaces along a pavement, find out who decides.`,
      ], preOrdered: [
        `**Ask the municipality** who manages these spaces, and whether a permit or a contract is needed. Get a written answer.`,
        `**Ask a professional** what that document allows you to do, and what it forbids.`,
        `**Talk to the people who already look after these streets.** They know the habits, the residents and the hours. A project that ignores them starts with a human problem, not a technical one.`,
        `**Plan for the resident, the delivery, the ambulance and the person without a phone.**`,
      ], after: [
        `If you are the municipality: describe the service you expect, not a brand of device. Ask that the data stay yours, in a format another tool can read. The [Alliance for Parking Data Standards](${L.apds}) presents its specifications as a common language for sharing parking information; they are requested on its site. **And try one street, for a month, before equipping a hundred.**`,
      ] },
      { heading: 'One app with several car parks', body: [
        `The idea comes back among founders: a map, every car park in the city, live free spaces, and a reservation. The screen is easy. The truth behind each point is hard.`,
      ], list: [
        `**Live availability exists only if the car park sends it.** A connected counter, or a person who presses “there is room”. Otherwise write “to be confirmed”, with the time of the last information.`,
        `**A map full of grey points loses people’s trust.** A person tries once, arrives in front of a closed gate, and does not come back.`,
        `**Start with one car park and one district.** One single place where the information is true is worth more than two hundred copied names.`,
        `**The car park must gain something in the first week:** a screen for its subscribers, a correct count, quiet hours better filled.`,
        `**Reserve only where a person or a system holds the space.** Elsewhere, show the way and the opening hours, nothing more.`,
        `**Write down who answers** when the promised space is taken. The car park, or you?`,
      ], after: [
        `For the base map, [OpenStreetMap](${L.osm}) offers open data: OpenStreetMap and its contributors must be credited, and a result built from this data is distributed under the same licence. Its [tag for car parks](${L.osmtag}) can carry the number of spaces, the people allowed in and whether there is a fee. An entry can be missing, or old: go and look on site.`,
        `The rest of the subject, two sides to bring at the same time, is in [density first](${L.relation}). For the map itself, see [the interactive map](${L.carte}).`,
      ] },
      { heading: 'Renting out your own space', body: [
        `A private space, empty from 8:00 to 18:00, next to an office building. Renting it out seems obvious. Here is what has to be settled before the first reservation.`,
      ], list: [
        `**Who is who.** A verified identity on both sides, and a real right to rent out that space. In a co-owned building, the question comes before the app.`,
        `**How people get in.** A code, a badge on loan, a guard who has been told? The guard must know the rule, and have a number to call.`,
        `**Who cancels, and until when.** On both sides, with the same words.`,
        `**The early return.** The owner comes home at 16:00, and a car is in their space. What does the app do, straight away?`,
        `**A scratch, an oil leak, a forgotten car.** Pictures on arrival and on departure, and a person who answers.`,
      ], after: [
        `**Ask a legal professional before opening:** contract, liability, insurance, co-ownership. We summarise none of it here. Then try with ten spaces in the same building, and people who know each other.`,
      ] },
      { heading: 'Plates, pictures, times: what a car park knows about people', body: [
        `A list of entries and exits tells what time a person leaves for work, which evening they did not come home, which clinic they visit. That is not barrier data, it is a piece of somebody’s life.`,
      ], list: [
        `**Keep little.** For a visitor, the time and the stay number. The plate only if it is of use.`,
        `**Erase on a fixed date,** automatically. A picture useful during a disagreement has no reason to exist afterwards.`,
        `**No faces.** Frame the camera on the plate. The car park does not need to recognise anybody.`,
        `**Everybody sees their part.** The desk sees open stays. Management sees totals. A search by plate asks for a reason, and leaves a trace.`,
        `**No answer on the phone.** “Is their car there?” receives no answer, even if the voice is kind.`,
        `**Say what you do,** at the entrance, in one sentence people can read.`,
      ], after: [
        `**Camera equipment is regulated, and so is personal data. Ask the question before installing,** to the competent authority and to a professional. We are a software company, and we summarise no rule here.`,
      ] },
      { heading: 'AI in a car park: helping, never accusing', body: [
        `Smart parking does not need to guess. It needs to help a person decide. Three jobs are reasonable.`,
      ], preOrdered: [
        `**Reading a plate and asking for confirmation** when the reading is uncertain.`,
        `**Forecasting a busy hour,** from the history of your own car park, compared with a simple rule: “like last Tuesday”. If it does no better than that rule, keep the rule.`,
        `**Grouping complaints.** “Twelve messages are about the same machine.” Measure it with real sentences from your users, in Darija, in Arabic and in French, before relying on it.`,
      ], after: [
        `And what it must not do:`,
      ], ordered: [
        `**Accuse.** An anomaly is a question to ask, not a conclusion.`,
        `**Refuse an exit.** A person decides, and they can always open.`,
        `**Recognise a face,** or guess who is driving.`,
        `**Send your pictures anywhere.** A [private AI](${L.llm}) can run on your servers or in Europe. See [our AI systems](${L.ai}).`,
      ] },
      { heading: 'Connecting the car park to the rest of the house', body: [
        `A car park lives beside a hotel, a cinema, a shop or a company. One well-chosen connection saves entering the same thing twice.`,
      ], list: [
        `**The hotel.** The room reservation creates the parking stay. When the key is handed back, the exit is already settled. Hotel software has [its page](${L.hotel}).`,
        `**The cinema, the restaurant, the shop.** A code validated at the till grants a time. It works only once.`,
        `**The company.** The staff badge also opens the car park, and stops on the day the person leaves.`,
        `**The event.** The ticket and the space are sold together. For the ticket and the check at the door, see [ticketing](${L.billet}).`,
        `**Accounting.** A clean file, every day, with the totals by means of payment.`,
      ], after: [
        `**For each connection, write down what happens when it fails.** If the answer is “the barrier stays closed”, change the answer. How to connect existing software is explained [here](${L.api}).`,
      ] },
      { heading: 'Ready-made tool, configured tool, or custom', body: [
        `Three honest answers, from the lightest to the longest.`,
      ], preOrdered: [
        `**A ready-made tool** suits a simple car park, with a barrier and tickets. It sometimes comes with the hardware. Check the Arabic on screen, the opening by hand, the export of your data, and what happens without the internet.`,
        `**An existing tool, configured for you,** suits you if your rules look like its own. Bring your twenty pricing examples, and watch it calculate.`,
        `**Custom software is worth discussing** when you have several car parks with different rules, a hotel or a shopping centre to connect, devices of various brands, an app for your users, or data that must stay with you.`,
      ], after: [
        `**A mix is possible:** the hardware and its basic software on one side, an app of your own on the other, connected by an open interface. That is why this interface is asked for before buying.`,
      ] },
      { heading: 'The test: mud, midnight, and a real Friday evening', body: [
        `A demonstration is done with a clean car and a good network. Your test begins where it stops.`,
      ], preOrdered: [
        `**The dirty plate.** What does the person at the desk see? How many gestures to correct it?`,
        `**Two cars very close together.** One single opening, two passages. What does the counter say?`,
        `**The network cut during a payment.** One single operation must remain, and the person must know whether they have paid.`,
        `**Passing midnight.** A stay begins at 23:40. In which day does it appear?`,
        `**A machine’s clock set ten minutes ahead.** Does the system notice?`,
        `**The full car park.** A subscriber arrives, then a reservation, then an ambulance. Who goes through, and who decides?`,
        `**A real Friday evening,** or the busiest day where you are. Time thirty exits.`,
        `**A week in parallel with the tickets.** Every evening, the two are compared. Every difference has an explanation.`,
      ], after: [
        `**Paper tickets are withdrawn when the team at the desk asks for it,** not when the project calendar says so. Keep one book in the drawer, for good.`,
      ] },
      { heading: 'When it is better not to build', body: [
        `Here is when we advise waiting, or doing something simpler.`,
      ], list: [
        `**Your guard sees every space from their chair.** A ticket book is enough.`,
        `**The problem is the ground markings.** Paint and some lighting come before an app.`,
        `**You do not have the permit yet** for the street or the land.`,
        `**The rules change with the person asking.** Write them down first. Software will make visible exceptions that nobody wants to explain.`,
        `**You want to surprise your employees.** A tool built against its users will be bypassed, and the count will be more wrong than before.`,
        `**Your app depends on fifty car parks that have signed nothing.** Come back with a single one, and its real spaces.`,
      ], after: [
        `**One thing to do tomorrow at 17:20, without any software:** count the empty spaces, yourself, on foot. Compare with the panel, or with the ticket book. The gap you find is the best specification on this page.`,
      ] },
      { heading: 'Fifteen words for the IT person', body: [
        `To read before the meeting, so as to ask good questions.`,
      ], list: [
        `**ANPR or ALPR.** Automatic number plate recognition, or automatic licence plate recognition.`,
        `**Inductive loop.** The loop in the ground that senses the metal of a vehicle.`,
        `**Relay.** The small switch that gives the barrier the order to open.`,
        `**Fail-open.** A device that, when it fails, stays on the open side. To be decided with the installer.`,
        `**Edge controller.** The local box that decides on site.`,
        `**MQTT.** A light messaging protocol, for sensors and connected objects.`,
        `**ONVIF.** Common profiles that let cameras and software of various brands understand each other.`,
        `**Idempotent event.** A passage received twice counts only once.`,
        `**Exclusion constraint.** The database rule that refuses two overlapping reservations.`,
        `**Hold.** A space kept back for a short time, while the person finishes.`,
        `**Reconciliation.** Bringing together the counter, the recount and the till.`,
        `**Webhook.** A message sent by one piece of software to another when something changes.`,
        `**Audit log.** The log that nobody can rewrite.`,
        `**RFC 3339.** A way to write the date and the time with their offset. Useful when three machines note the same passage.`,
        `**amenity=parking.** The OpenStreetMap tag for a car park, with capacity, access and fee.`,
      ] },
      { heading: 'Building, one proof at a time', body: [
        `No duration here. At each step, one thing you can check yourself.`,
      ], preOrdered: [
        `**The plan of the spaces.** Each level, each zone, each number. Proof: two people count and find the same total.`,
        `**The rules, in a table.** Access, subscriptions, pricing, lost ticket. Proof: twenty examples, with their result.`,
        `**The screen at the desk.** Entry, exit, recount, opening by hand. Proof: a morning run without the ticket book, then compared.`,
        `**One entrance and one exit connected,** with the local box. Proof: three exits without the internet, written once only.`,
        `**The counter and its gap.** Proof: a week of recounts, every gap explained.`,
        `**Subscribers and payment.** Proof: a payment refused then tried again, one single operation.`,
        `**The page for the person at the wheel,** then the app. Proof: a person who does not know the place finds their car again.`,
        `**Reservation.** Proof: two phones ask for the last space at the same instant, only one gets it.`,
      ], after: [
        `Plate reading and sensors per space come when these eight proofs exist, or in place of a step if your site requires it. **The third step is already useful on its own: a screen at the desk, and a count that can be corrected.**`,
      ] },
      { heading: 'Your project, on a single page', body: [
        `Copy these lines, answer in a few words, and send the same sheet to every company.`,
      ], preOrdered: [
        `**Your place:** public, commercial, company, residence, health, event.`,
        `**The spaces:** how many, on how many levels, and which are reserved for some people.`,
        `**The entrances and exits:** how many, and what closes them today.`,
        `**The hardware already there:** brand, age, interface document.`,
        `**The users:** visitors, subscribers, staff, deliveries, motorbikes.`,
        `**The busiest hour,** and the length of the queue, counted once.`,
        `**Your rules,** even incomplete, in a table.`,
        `**The means of payment** you want, cash included.`,
        `**The last three disagreements at the exit.**`,
        `**The network and the power:** what goes down, and when.`,
        `**The permits:** obtained, requested, or to be checked.`,
        `**The tools to connect:** hotel, till, badge, accounting.`,
        `**The languages,** at the desk and for the users.`,
        `**Who sees what, and when it is erased.**`,
        `**In whose name** the code and the accounts will be.`,
      ], after: [
        `The long version is written with [the specification document](${L.cahier}). To weigh existing software against custom work, see [how to decide](${L.choisir}).`,
      ] },
      { heading: 'The best companies to develop a parking app in Algeria', body: [
        `This page ranks nobody. And let us say it plainly: **we have not checked which of these companies have already built parking software.** Here are lists with their sources, according to what you are looking for.`,
      ], list: [
        `**An app for your users:** [app development companies](${L.apps}).`,
        `**Management software made your way:** [custom software development](${L.sm}).`,
        `**Sensors and connected objects:** [home automation and IoT companies](${L.domotique}).`,
        `**A barrier, an electrical cabinet, a controller:** [industrial automation](${L.automatisme}).`,
        `**Badges and access:** [attendance clocks and access control](${L.pointeuse}).`,
        `**An online payment:** [payment solutions](${L.paiement}).`,
        `**The vehicles of your own company:** [fleet and transport software](${L.parcs}).`,
      ], after: [
        `Then seven questions, for all of them, ours included. **Ask for a demonstration rather than an answer.**`,
      ], ordered: [
        `**“Unplug the internet. Let three cars out. Show us the log.”**`,
        `**“The counter is wrong by five. Correct it in front of us. What stays written?”**`,
        `**“Two phones reserve the last space. What does each one see?”**`,
        `**“I lost my ticket. How many gestures before I leave?”**`,
        `**“Cut the power to the barrier. Who opens it, and how?”**`,
        `**“Who searched for this plate yesterday?”**`,
        `**“We are leaving in a year. Export our stays and our subscribers in front of us.”**`,
      ] },
      { heading: 'Symloop, and the correct count', body: [
        `Symloop is a software company in Algiers and Sétif, with more than 100 projects delivered. It builds custom software, iOS and Android apps, web platforms, SaaS and AI systems, including private AI, on the client’s servers or in Europe. **The barrier, the wiring and safety belong to your installer. Our trade is software: making the screen say the same thing as the spaces.**`,
        `Four points to know before writing to us.`,
      ], list: [
        `**A scope written before starting.** The rules in a table, the six incidents and the way to correct the counter have their place in it. If a point matters to you, ask for it to be there.`,
        `**A demonstration every two weeks.** Come with a person from the desk. Their questions are the right ones.`,
        `**The code and the accounts in the client’s name.** For another rule, have it written in the scope.`,
        `**A rating of 5.0 on Clutch,** to be read at the source.`,
      ], after: [
        `See [software development](${L.soft}), then [write to us](${L.contact}) with three things: the plan of your spaces, even in pencil, your busiest hour, and the last disagreement at the exit. **No finished specification is needed to start talking.**`,
      ] },
      { heading: 'Twelve questions about the parking app', faq: [
        { q: 'How do you create a parking app?', a: `Start with the plan of the spaces and the rules written in a table. Build the screen for the person at the desk, connect one entrance and one exit, then add subscribers, payment and the page for the person at the wheel. Try it for a week in parallel with the tickets.` },
        { q: 'Which features come first?', a: `Entry and exit with their time, the recount with a reason, the opening by hand, and the search for a stay when the ticket is lost. Reservation and plate reading come next.` },
        { q: 'What is a parking management system?', a: `A tool that connects spaces, times, people or vehicles, and rules. It knows what is free, applies the subscriptions and the pricing, controls the barrier and keeps a log. It is also called parking management software.` },
        { q: 'Is an Excel sheet enough?', a: `Yes, for a small car park with one entrance and a few subscribers. It is no longer enough when two people change it, when a barrier has to react, or when an arrival time has to be proved.` },
        { q: 'Can an app show free spaces in real time?', a: `Yes, if the car park counts them well and sends the information. A barrier counter drifts: in our example it shows 112 vehicles when 93 are parked, and says “full” with seven empty spaces. Plan a recount, and show the time of the last information.` },
        { q: 'Does licence plate recognition work?', a: `It helps, and it also fails: mud, a foreign plate, a motorbike, an undeclared car. In our example of ten difficult arrivals, it lets 6 through. Test it with photographs of your own entrance, and keep a person who can correct it.` },
        { q: 'How many subscriptions for 100 spaces?', a: `It depends on your attendance hour by hour. In our example, 100 subscriptions leave 8 spaces at 11:00, 110 leave one, and 120 send six vehicles away. Record your own hours over several weeks before choosing.` },
        { q: 'Does it work without the internet?', a: `Yes, if a local box keeps the subscriptions, the open stays and the rules. It decides on site and sends everything later, with no duplicates. Ask to see three exits with the cable unplugged.` },
        { q: 'What happens during a power cut?', a: `Nobody must stay shut in. The barrier opens, or a person opens it by hand, according to what the qualified installer planned with the building’s instructions. The count is done again afterwards, with two signatures.` },
        { q: 'Can a space be reserved in advance?', a: `Yes, if the car park really holds the space. It takes an arrival time, an announced tolerance, a rule for absence, and a database that refuses two reservations on the same space at the same moment.` },
        { q: 'Is there an app to find parking in Algiers?', a: `We have checked neither the apps nor the car parks, so we name none. To park today, a map app is the simplest. Look at the date of the reviews and the closing time.` },
        { q: 'Who can develop a parking app in Algeria?', a: `A software company for the app and the management, and a qualified installer for the barrier and the power. This page points to lists with their sources, and ranks nobody. Put the seven questions to each one, ours included.` },
      ] },
    ],
    pullQuotes: [
      { after: 4, text: 'A correct total does not prove that the counting is correct.' },
      { after: 11, text: 'Do not promise a space you do not hold.' },
      { after: 16, text: 'A lost ticket is not a fault.' },
    ],
    cta: { eyebrow: 'One hollow, one pebble', title: 'How many spaces are empty when the panel says full?', body: 'Count them once, on foot, at your busiest hour, then tell us. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. Scope written before starting, a demonstration every two weeks, code and accounts in your name.' },
    related: { label: 'Read also', items: [
      { href: '/matricule-algerie-codes-wilayas-plaque-immatriculation-excel-json/', kind: 'Data', name: 'Algerian license plates: 69 wilaya codes and how to read a number' },
      { href: L.creneau, kind: 'Reservation', name: 'The same slot booked twice' },
      { href: L.covoit, kind: 'Transport', name: 'Creating a carpooling app' },
      { href: L.syndic, kind: 'Residence', name: 'Co-ownership software and its residents' },
      { href: L.horsligne, kind: 'Offline', name: 'An app that works without a network' },
      { href: L.iot, kind: 'Sensors', name: 'Choosing an IoT integrator' },
      { href: L.billet, kind: 'Event', name: 'Ticketing and the check at the door' },
    ] },
  },
  ar: {
    kind: 'مواقف مدفوعة ومراكز تجارية وإقامات وعيادات · الأماكن والحاجز والخروج · الجزائر · 2027',
    title: 'تطبيق مواقف السيارات في الجزائر (2027): إدارة الأماكن والحجز والحاجز وقراءة لوحة الترقيم',
    dek: 'اللافتة تقول «ممتلئ»، وسبعة أماكن فارغة. إليك كيف يُبنى تطبيق مواقف السيارات الذي يعرف أماكنه، ويصحّح عدّاده، ويُخرج الناس بلا خلاف، ولا يُبقي حاجزاً مغلقاً أمام أحد.',
    publishedAt: 'ديسمبر 2026', readTime: '35 دقيقة قراءة', author: 'Symloop', about: ['تطبيق مواقف السيارات', 'نظام إدارة مواقف السيارات', 'برنامج إدارة موقف سيارات', 'موقف ذكي', 'حجز موقف', 'حاجز موقف السيارات', 'قراءة لوحة الترقيم', 'مواقف السيارات في الجزائر'],
    intro: [
      `**تطبيق مواقف السيارات يعرف، دقيقة بدقيقة، أي الأماكن فارغ، ومن يحقّ له الدخول، وما الذي يجب فعله حين يتعقّد الخروج.** بالنسبة إلى السائق، يعني ذلك طريقاً أقصر إلى مكان. وبالنسبة إليك، يعني عدداً صحيحاً، وجواباً جاهزاً يوم يضيّع أحدهم تذكرته.`,
      `**هل تبحث فقط عن مكان تركن فيه سيارتك في الجزائر العاصمة الآن؟ هذه الصفحة ليست قائمة مواقف، ولم نتحقق من أي موقف.** افتح تطبيق خرائط: تلك هي الأداة التي تحتاج إليها.`,
      `كُتب ما يلي لمن يدير موقفاً مدفوعاً قرب محطة أو سوق أو مطار؛ ولمركز تجاري أو عيادة أو فندق أو شركة يمتلئ موقفها؛ ولإقامة سكنية أو مبنى مكاتب؛ ولبلدية أو من يستغلّ مواقفها؛ ولمنظّم تظاهرات؛ ولمن يريد إنشاء تطبيق لحجز الأماكن.`,
      `**توضيح واحد، مرة واحدة.** الموقف والمركبات والمشتركون والدقائق وكل الأعداد الواردة أدناه أمثلة مركّبة، وليست قياسات. قُرئت الصفحات الرسمية المذكورة يوم 28 ديسمبر 2026.`,
    ],
    sections: [
      { heading: 'الساعة 17:20: ممتلئ، مع سبعة أماكن فارغة', body: [
        `المشهد مركّب للمثال. الساعة 17:20. لافتة المدخل تقول «ممتلئ». تعود سيارة أدراجها. وفي المستوى الثاني، سبعة أماكن فارغة.`,
        `عند المخرج، لا يجد أحد السائقين تذكرته. أربع سيارات تنتظر خلفه. وعلى الحارس أن يختار: أن يصدّقه فوراً، أو أن يُبقي الجميع في الانتظار. وفي المساء، يُقرأ عدّاد الساعة 17:20 من جديد: 112 مركبة في موقف من مئة مكان.`,
      ], after: [
        `لم يرتكب أحد خطأ. فعل العدّاد ما طُلب منه بالضبط: عدّ حركات الحاجز. ولم يعدّ يوماً المركبات نفسها.`,
        `فكّر في لعبة قديمة بالحصى. حجر مسطّح، وصفوف من الحفر، وحفنة من الحصى. لمعرفة حال اللعبة، ننظر إلى الحفر، ولا نعتمد على ما نتذكّره من الحركات. **والموقف يطلب الشيء نفسه: الحفرة مكان، والحصاة مركبة، والحقيقة في الحفر.**`,
        `خمس أفكار تحمل الصفحة كلها. الموقف يبيع مكاناً خلال وقت، لا دخولاً. والعدّاد ينحرف، فنقرّر من يصحّحه. والموقف يُحكم عليه عند المخرج. والحجز وعد. والحاجز يجب أن يبقى قابلاً للفتح دائماً.`,
      ] },
      { heading: 'مدخل واحد وحارس واحد ودفتر واحد: قد يكفي هذا', body: [
        `هل موقفك صغير؟ له مدخل واحد، وشخص يرى كل الأماكن، وعدد قليل من الزبائن الدائمين؟ دفتر تذاكر مرقّمة وعدّ كل مساء يمكنهما أداء العمل جيداً. ابدأ من هنا، واحتفظ بمالك.`,
        `يصبح برنامج إدارة الموقف مفيداً حين تظهر واحدة من هذه العلامات.`,
      ], list: [
        `**مدخلان، أو مدخل ومخرج متباعدان.** لا أحد يرى كل شيء في الوقت نفسه.`,
        `**مشتركون.** يجب أن تعرف من دفع، وإلى متى، ولأي سيارة.`,
        `**عدة مستويات.** الأماكن الفارغة تختفي في الأعلى أو في العمق.`,
        `**حجوزات.** شخص يدفع مقابل مكان لا يراه بعد.`,
        `**خلافات عند المخرج،** حول ساعة دخول أو تذكرة ضائعة.`,
        `**صاحب موقف غير حاضر في المكان،** يريد أن يفهم يومه دون أن يتصل عشر مرات.`,
      ], after: [
        `**لا توجد أي علامة من هذه؟ رقّم التذاكر، واكتب الساعة، وعُدّ الأماكن الفارغة في الساعة نفسها كل مساء.** ستفيدك هذه العادات الثلاث أيضاً يوم يصبح لديك برنامج.`,
      ] },
      { heading: 'ما يديره الموقف فعلاً: أربعة أشياء', body: [
        `يبدو الأمر إدارة حاجز. وفي الواقع، يربط نظام إدارة مواقف السيارات أربعة أشياء.`,
      ], preOrdered: [
        `**مكان.** له مستوى ومنطقة ورقم وحالة: فارغ، مشغول، محجوز، خارج الخدمة.`,
        `**وقت.** بداية ونهاية، أو بداية بلا نهاية معروفة. هذا هو ما تبيعه.`,
        `**شخص أو مركبة.** تذكرة بلا اسم، أو لوحة ترقيم، أو اشتراك، أو حجز.`,
        `**قاعدة.** من يدخل، وأين، وفي أي ساعات، وماذا يحدث حين يتجاوز الوقت.`,
      ], after: [
        `يبدأ الخلاف حين تختلط هذه الأشياء الأربعة. يغيّر مشترك سيارته: كانت القاعدة تخصّ الشخص، والأداة لا تعرف إلا اللوحة. وتبقى زبونة عشر دقائق إضافية: باعت الأداة دخولاً، وهي اشترت وقتاً.`,
        `**اكتب إذن كل قاعدة بهذه الكلمات الأربع.** «هذا الاشتراك يفتح هذه المنطقة، لهذه السيارة، من هذه الساعة إلى تلك.» إذا تعذّرت كتابة الجملة، فسيتعذّر فهم الشاشة.`,
      ] },
      { heading: 'ستة مواقف، وست حاجات', body: [
        `«برنامج مواقف»، «إدارة موقف الشركة»، «موقف ذكي»: الكلمات نفسها لأماكن مختلفة جداً. ابحث عن موقفك: الحركة الأهم، وما يُخشى منه، وما يوقف المشروع.`,
      ], preOrdered: [
        `**الموقف العمومي المدفوع.** الحركة: إخراج الناس بسرعة. الخوف: خلاف عند الشبّاك أمام طابور. ما يوقف المشروع: خروج أبطأ من الدفتر.`,
        `**المركز التجاري.** الحركة: التوجيه إلى المستوى الذي بقيت فيه أماكن. الخوف: زبائن يعودون دون أن يدخلوا. ما يوقف المشروع: قاعدة وقت مجاني يطبّقها كل محل بطريقته.`,
        `**الشركة.** الحركة: التقاسم بين العمال والزوار ومركبات الخدمة. الخوف: أماكن محجوزة تبقى فارغة طوال اليوم. ما يوقف المشروع: استثناءات مُنحت شفهياً ولم تُكتب.`,
        `**الإقامة السكنية.** الحركة: إدخال ضيف دون إيقاظ الحارس. الخوف: سيارة مجهولة في مكان خاص. ما يوقف المشروع: تطبيق لا يثبّته نصف العائلات.`,
        `**العيادة أو المستشفى.** الحركة: إبقاء ممرّ خالٍ وأماكن قريبة من الباب. الخوف: شخص مريض يدور بسيارته. ما يوقف المشروع: آلة يجب فهمها في يوم قلق.`,
        `**التظاهرة، أو الإقامة الطويلة قرب مطار.** الحركة: استيعاب الوصول خلال ساعة، أو العثور على سيارة بعد أسبوعين. الخوف: مكان وُعد به شخصان. ما يوقف المشروع: الاعتماد الكامل على شبكة هاتف مزدحمة.`,
      ], after: [
        `هل تجد نفسك في سطرين؟ اكتب أيهما يأتي أولاً. **نسخة أولى تخدم نوعاً واحداً من المواقف جيداً أفضل من شاشة مخصّصة للجميع.**`,
        `لبعض الحاجات صفحتها الخاصة: [حظيرة سيارات الشركة](${L.parc}) و[وقودها](${L.flotte})، و[تطبيقات سيارات الأجرة والنقل بالطلب](${L.vtc})، و[كراء السيارات](${L.location})، و[النقل التشاركي](${L.covoit})، و[أعباء الملكية المشتركة وشكاواها](${L.syndic})، أو [شارة العمال وتسجيل الحضور](${L.pointeuse}). هنا نتحدث عن الأماكن.`,
      ] },
      { heading: 'لماذا يخطئ العدّاد، قليلاً أكثر كل ساعة', body: [
        `عدّاد الحاجز يضيف واحداً عند الدخول وينقص واحداً عند الخروج. هذا بسيط، ويعمل ما دامت كل حركة نظيفة. واليوم الحقيقي ليس كذلك.`,
        `إليك يومنا المركّب: مئة مكان، و93 مركبة مركونة على الساعة 17:20، وستة أحداث عادية. بعضها يضيف مركبات غير موجودة، وبعضها ينسى مركبات. **اختر ما يستطيع نظامك معالجته، وراقب اللافتة.**`,
      ], visual: 'compteur', after: [
        `بلا أي معالجة، يُظهر العدّاد 112 مركبة، وتقول اللافتة «ممتلئ». الفارق 19. لكن هناك ما هو أكثر إزعاجاً: هذا الفارق يخفي 30 مركبة زائدة في العدّ، و11 مركبة منسيّة.`,
        `اختر «سيارتان في فتحة واحدة» وحدها. ينتقل الفارق من 19 إلى 25. **صحّحت خطأ حقيقياً، فصار المجموع أبعد عن الواقع.** ليس هذا عيباً: كان خطآن متعاكسان يخفي أحدهما الآخر، وقد أزلت واحداً منهما.`,
        `اختر الآن «حاجز بقي مفتوحاً» و«خروج من باب الخدمة»، ولا شيء غيرهما. يُظهر العدّاد 93، كما في الواقع. ومع ذلك ما زالت أربعة أخطاء موجودة: 11 زائدة و11 منسيّة. **المجموع الصحيح لا يثبت أن العدّ صحيح.** فغداً لن يكون للأخطاء نفسها الحجم نفسه.`,
        `حين تُعالَج الأحداث الستة، تعلن اللافتة سبعة أماكن فارغة، وهي موجودة. وفي الحياة الحقيقية سيأتي حدث سابع. ولهذا جاء القسم التالي.`,
      ] },
      { heading: 'تصحيح العدّاد: من، ومتى، وبأي أثر', body: [
        `عدّاد لا يحقّ لأحد تصحيحه ينتهي مفصولاً عن الكهرباء. وعدّاد يصحّحه الجميع في صمت لا قيمة له. وبين الاثنين إجراء صغير.`,
      ], preOrdered: [
        `**اختيار اللحظة.** ساعة هادئة، هي نفسها كل يوم. العدّ سريع حين يكون الموقف شبه فارغ.`,
        `**عدّ الحفر، لا الحصى.** حين يكون الموقف ممتلئاً، يسهل عدّ الأماكن الفارغة.`,
        `**كتابة العدد الذي رأيته، دون النظر أولاً إلى العدد الظاهر.** وإلا صحّحت العين من تلقاء نفسها.`,
        `**ذكر سبب.** «بقي الحاجز مفتوحاً نحو الساعة 15:00.» قائمة قصيرة من الأسباب، وسطر حرّ.`,
        `**حفظ العددين.** القديم والجديد والساعة والاسم. لا شيء يُمحى.`,
        `**مراجعة مرة في الأسبوع.** إذا تكرّر السبب نفسه، فالمشكلة عند الحاجز، لا في البرنامج.`,
      ], after: [
        `هذا الأثر يحمي الحارس أولاً. إذا سُئل يوماً لماذا تغيّر عدد يوم الثلاثاء، فالجواب مكتوب، مع الساعة والسبب. **الفارق لا يتّهم أحداً: إنه يدلّ على المكان الذي يجب النظر فيه.**`,
        `سجل لا يمكن إعادة كتابته، وصلاحيات تختلف حسب الأشخاص: لهذه الطريقة [صفحتها الخاصة](${L.roles}).`,
      ] },
      { heading: 'عدّ الداخلين، أم النظر إلى كل مكان', body: [
        `هناك طريقتان كبيرتان لمعرفة هل بقي مكان. نعدّ ما يمرّ، أو ننظر إلى ما هو مركون. كل أداة تعرف شيئاً، وتجهل شيئاً آخر.`,
      ], list: [
        `**الحلقة في الأرض.** سلك تحت الطريق يحسّ بكتلة من المعدن. تعرف أن شيئاً مرّ. ولا تعرف ما هو، وقد تفوتها دراجة نارية.`,
        `**الكاميرا عند المدخل.** تستطيع قراءة لوحة وحفظ ساعة. ولا تعرف أين رُكنت السيارة.`,
        `**حسّاس لكل مكان.** يعرف هل هذه الحفرة فارغة. ولا يعرف لمن الحصاة، وله بطارية أو كابل يحتاجان إلى متابعة.`,
        `**كاميرا تنظر إلى صف كامل.** تستطيع تقدير الأماكن الفارغة في منطقة. ويعيقها عمود أو ظلّ أو شاحنة عالية.`,
        `**هاتف الحارس.** جولة وصورة وعدد لكل منطقة. لا شيء يُحفر، والمعلومة حقيقية. وعمرها هو عمر آخر جولة.`,
      ], after: [
        `**عدّاد لكل مستوى، مع جولة في ساعة ثابتة، يجيبان عن سؤال «أين بقي مكان؟».** ابدأ من هنا. أضف حسّاسات في المنطقة التي يدور فيها الناس، وقِس، ثم قرّر بشأن الباقي.`,
        `مصدران لا يتفقان خبر جيد: يدلّانك على المكان الذي يجب إعادة العدّ فيه. والبرنامج يُظهر الفارق، ولا يختار في السرّ ما يناسبه.`,
      ] },
      { heading: 'اللافتة: قل «شبه ممتلئ»، وقل أين', body: [
        `لافتة بكلمتين تضلّل بطريقتين. «ممتلئ» تُبعد شخصاً بينما يفرغ مكان. و«فارغ» ترسل عشر سيارات نحو ثلاثة أماكن.`,
      ], list: [
        `**ثلاث حالات على الأقل.** «أماكن فارغة»، «شبه ممتلئ»، «ممتلئ». وأنت تحدّد الحدود.`,
        `**المستوى، فوراً.** «المستوى الثاني: بضعة أماكن». فيعرف السائق أين يتجه.`,
        `**عدد فقط إن كان صحيحاً.** إذا كان عدّادك ينحرف بخمس مركبات في اليوم، فلا تكتب «أربعة أماكن».`,
        `**هامش قبل «ممتلئ».** بضع حفر محفوظة تجنّب آخر سيارة دخلت دوراناً بلا فائدة.`,
        `**ساعة آخر اتصال، لك أنت.** لافتة متوقفة منذ الساعة 14:00 يجب أن تظهر في المكتب، لا في الشارع.`,
        `**كلمات قصيرة، بالعربية والفرنسية،** تُقرأ ليلاً وتحت المطر.`,
      ], after: [
        `**إذا كان النظام لا يعرف، فليقل ذلك: «اسأل الحارس».** هذا أقلّ بريقاً من رقم، وأنفع بكثير من رقم خاطئ.`,
      ] },
      { heading: 'التعرّف على مركبة: خمس طرق، وعشر حالات وصول', body: [
        `تذكرة أو شارة أو لوحة أو هاتف أو شخص ببساطة: كل طريقة تعمل يوم العرض. فلننظر إليها في يوم صعب.`,
        `اخترنا عشر حالات وصول مركّبة تسبّب مشكلة: طين، ومطر، ودراجة نارية، وشارة منسيّة في البيت، وشخص يرافق طفلاً على كرسي متحرك. **اختر طريقة، وانظر من يبقى أمام المدخل.** ليس هذا قياساً للموثوقية، بل قائمة أسئلة.`,
      ], visual: 'lecture', after: [
        `قراءة لوحة الترقيم تُمرّر ستّ حالات من عشر. والتذكرة سبعاً، والشارة ثماني، والرمز على الهاتف خمساً. والحارس الذي معه هاتف يصل إلى تسع، وعليه مع ذلك أن يتصل بالمكتب مرة.`,
        `**لا توجد طريقة تصل إلى عشر.** فخطّط لطريقتين: واحدة للأيام العادية، وشخص يمكن الوصول إليه للحالات الأخرى. زرّ نداء يرنّ فعلاً في مكان ما أهمّ من كاميرا ثانية.`,
        `انظر أيضاً إلى آخر سطر في الشكل. لكل طريقة عطلها الخاص. الورقة تضيع. ولوحة تُحسب لوحة أخرى. والبطارية فارغة عند العودة. هذا هو العطل الذي سيلقاه فريقك، فاكتب جوابه قبل الافتتاح.`,
      ] },
      { heading: 'قراءة لوحة الترقيم، بلا وعود', body: [
        `تلتقط كاميرا صورة، ويبحث برنامج فيها عن سلسلة من الحروف والأرقام، والنتيجة تفتح حاجزاً أو تعثر على دخول. وهي مفيدة فعلاً: لا ورق، ولا نافذة تُفتح تحت المطر، وساعة دخول يُعثر عليها حين تختفي التذكرة.`,
        `وهذا ما قد يُفشلها.`,
      ], list: [
        `**اللوحة نفسها.** طين، أو صدمة، أو برغي في وسط رقم، أو لوحة مدهونة باليد أو مثبّتة مائلة.`,
        `**الضوء.** شمس منخفضة في المواجهة، وأضواء سيارات ليلاً، وانعكاس بعد المطر.`,
        `**الزاوية والسرعة.** كاميرا مرتفعة جداً، وسيارة تصل وهي تنعطف.`,
        `**الشكل.** لوحة أجنبية، أو دراجة نارية، أو مقطورة.`,
        `**رمزان متشابهان.** رقم ثلاثة يُقرأ ثمانية يكفي لفتح السطر الخطأ.`,
      ], after: [
        `**قبل الشراء، جرّب بصورك أنت.** التقط صوراً عند مدخلك، بموافقة الأشخاص المعنيين: صباحاً ومساءً وليلاً وفي يوم ممطر. أعطها للمورّد دون الجواب. وعُدّ اللوحات المقروءة كاملة، والتي فيها خطأ واحد، والتي لم يرها. وإذا كانت لوحات تحمل حروفاً عربية ولاتينية، فاطلب أن يكون النوعان في التجربة.`,
        `ثم ثلاث قواعد. القراءة غير المؤكَّدة تُعرض على شخص، يؤكّدها أو يصحّحها بحركة واحدة. والصورة تبقى ما دامت مفيدة، ثم تُمحى. وخطأ في القراءة لا يُبقي أحداً عند المخرج.`,
        `لمسؤول المعلوماتية: تصف صفحة [الملف M من ONVIF](${L.onvif}) بيانات وصفية وأحداثاً لتطبيقات التحليل، مع تعريف للوحة الترقيم، وتذكر الدخول إلى موقف سيارات ضمن استعمالاتها. اسأل بائع الكاميرا هل نموذجه مطابق لهذا الملف، واطلب ذلك مكتوباً. أما اختيار كاميرات المراقبة وحفظ صورها ففي [صفحة أخرى](${L.video}).`,
      ] },
      { heading: 'مئة مكان: كم اشتراكاً تقبل؟', body: [
        `لديك مئة مكان. هل تبيع مئة اشتراك؟ لا يأتي مشتركوك كلهم في الساعة نفسها. بعضهم يعمل صباحاً، وبعضهم في عطلة، ويصل زوار فوق ذلك.`,
        `يحتفظ مثالنا بنسبة ثابتة من المشتركين الحاضرين في كل ساعة، من الثامنة صباحاً إلى الثامنة مساءً، وبعدد ثابت من الزوار. **حرّك المؤشّر، وراقب الساعة الأكثر ازدحاماً.**`,
      ], visual: 'abonnes', after: [
        `مع 100 اشتراك، تكون الساعة الأكثر ازدحاماً هي 11:00: 92 مركبة، وثمانية أماكن ما زالت فارغة. ومع 110 يبقى مكان واحد. ومع 120 تعود ست مركبات أدراجها، بينما يكون 74 مكاناً فارغاً على الساعة 20:00.`,
        `**اشتراكات قليلة جداً تترك أماكن فارغة طوال اليوم. واشتراكات كثيرة جداً تُرجع شخصاً دفع.** لا يوجد عدد صالح في كل مكان، وعدد المثال ليس عددك. تحتاج إلى حضور مشتركيك أنت، ساعة بساعة، خلال عدة أسابيع، مع رمضان والدخول المدرسي وأيام الجمعة.`,
        `ثلاثة ضوابط أفضل من الرهان. اشتراكات حسب الفترة: نهار، ومساء، ونهاية أسبوع. وعدد محدود من الزوار في الساعة الأكثر ازدحاماً. وجملة واضحة في عقد المشترك: مكان مخصّص، أم دخول دون وعد بمكان؟ هذان منتجان مختلفان.`,
      ] },
      { heading: 'الحجز وعد', body: [
        `يبدو حجز موقف بسيطاً: تاريخ وساعة وزرّ. لكن شخصاً سيقود إليك وهو يعوّل على هذا المكان. لا تعد بمكان لا تحتفظ به.`,
      ], preOrdered: [
        `**الاحتفاظ بالمكان.** ما إن يبدأ الشخص حتى يحتفظ النظام بمكان لوقت قصير. فإذا تراجع، عاد المكان.`,
        `**طلب ساعة الوصول،** لا اليوم فقط.`,
        `**إعلان المهلة.** «يُحفظ مكانك إلى كذا دقيقة بعد الساعة.» تُقرأ الجملة قبل الدفع.`,
        `**التخطيط للغياب.** بعد انتهاء المهلة، يعود المكان إلى الجمهور، ويتلقى الشخص رسالة واضحة.`,
        `**التخطيط للمركبة التي تبقى أطول من اللازم.** يصل الشخص التالي فيجد مكانه مشغولاً. يلزم وجود أماكن احتياطية، وشخص يمنحها.`,
        `**إبقاء حصة بلا حجز.** موقف محجوز كله يترك حفراً فارغة أمام أعين الآخرين.`,
      ], after: [
        `**عدم بيع المكان نفسه مرتين: هذا يُحلّ في قاعدة البيانات، لا في الشاشة.** قد يضغط شخصان في اللحظة نفسها. تعرض [وثائق PostgreSQL](${L.pg}) قيد استبعاد يمنع فترتين زمنيتين متداخلتين من الوجود معاً في جدول، ومثالها يطبّقه قاعةً بقاعة. وفي الموقف، تصبح القاعة هي المكان.`,
        `هذا المنطق، مع قائمة الانتظار والعربون، مشروح في [الموعد نفسه محجوز مرتين](${L.creneau}).`,
      ] },
      { heading: 'أماكن للبعض، مشروحة للجميع', body: [
        `لبعض الأماكن قاعدة خاصة. وإذا لم تُكتب القاعدة في المكان، قضى الحارس يومه في شرحها، وأحياناً في الدفاع عنها.`,
      ], list: [
        `**الأشخاص ذوو الحركة المحدودة.** أماكن قريبة من الباب، واسعة بما يكفي، على طريق بلا درج. ولا تُستعمل احتياطاً حين يمتلئ الموقف. وللأبعاد والعدد، اسأل مختصاً.`,
        `**العائلات.** باب مفتوح على اتساعه وعربة أطفال يحتاجان إلى عرض.`,
        `**الشحن الكهربائي.** مكان الشحن ليس مكان مبيت. اكتب ما يحدث حين ينتهي الشحن.`,
        `**التسليم.** وقت قصير وظاهر، وخروج لا يقطع الطابور.`,
        `**الدراجات النارية.** منطقة لها، ومدخل مخطّط، وسطر في العدّاد. وإلا مرّت بجانب الحاجز، وانحرف العدد.`,
        `**مركبات الخدمة والإسعاف.** ممرّ خالٍ دائماً، بلا استثناء في البرنامج.`,
      ], after: [
        `**تظهر القاعدة في ثلاثة أماكن: على الأرض، وعند المدخل، وفي التطبيق.** بالكلمات نفسها. وحين يخطئ أحدهم المكان، تكون الرسالة الأولى مساعدة: «هذا المكان محجوز. أقرب مكان في المستوى الأول.»`,
      ] },
      { heading: 'الخروج: بضع ثوانٍ، والطابور كله', body: [
        `تنتهي مباراة، ويغلق محل، وينقضي يوم عمل. يغادر الجميع في الوقت نفسه. في هذه اللحظة يُحكم على الموقف.`,
        `مثالنا: 60 مركبة تصل إلى المخرج خلال 20 دقيقة، ومعظمها في البداية. مسلك واحد. وكل مركبة تأخذ العدد نفسه من الثواني أمام الحاجز. **غيّر هذا العدد.** هذا حساب بسيط لطابور، وليس توقّعاً لموقفك.`,
      ], visual: 'sortie', after: [
        `عند 15 ثانية، يصل الطابور إلى تسع مركبات، وتنتظر المركبة الثلاثون دقيقة واحدة و45 ثانية. وعند 12 ثانية ينزل إلى أربع، والانتظار إلى 48 ثانية. وعند 24 ثانية يبلغ 22 مركبة، وتخرج آخر سيارة بعد 24 دقيقة و48 ثانية. **ثلاث ثوانٍ تُربح في وقت عادي لا تُلاحظ. وفي ساعة المغادرة تغيّر المساء كله.**`,
        `ما الذي ينقص الثواني؟`,
      ], ordered: [
        `**الدفع قبل العودة إلى السيارة.** عند آلة، أو في الشبّاك، أو على الهاتف. فيتحقق الحاجز وينفتح.`,
        `**وقت سماح بعد الدفع،** يظهر بالدقائق. فلا يضطر الشخص إلى الركض.`,
        `**مسلك ثانٍ يغيّر اتجاهه** في ساعة المغادرة، إن سمح المكان بذلك.`,
        `**حارس معه هاتف داخل الطابور.** يحلّ الحالات الصعبة قبل الحاجز، لا أمامه.`,
        `**مكان توقّف قبيل المخرج.** تدخل إليه الحالة المعقّدة، ويمرّ الآخرون.`,
      ] },
      { heading: 'الدفع: أربع طرق، والنقد يبقى ممكناً', body: [
        `وسيلة دفع واحدة تعني أن موقفك يعتمد على آلة واحدة. خطّط لعدة طرق، واحتفظ برقم الإقامة نفسه في كل مكان.`,
      ], list: [
        `**عند آلة،** فيها زرّ كبير «نداء شخص».`,
        `**في الشبّاك،** نقداً أو بالبطاقة. يرى الحارس المبلغ وساعة الدخول، ولا يحتاج إلى حساب شيء.`,
        `**على الهاتف،** بعد مسح التذكرة أو كتابة اللوحة.`,
        `**بالاشتراك،** مع تذكير قبل تاريخ النهاية، لا حاجز مغلق في اليوم التالي.`,
      ], after: [
        `**وصل لكل دفع،** فيه رقم الإقامة والدخول والخروج. والدفع المرفوض الذي يُعاد لا يُحسب إلا مرة واحدة.`,
        `يحتاج النقد إلى شيء إضافي: عدّ الصندوق عند كل تسليم مناوبة، بتوقيع من يغادر ومن يصل. وسائل الدفع عبر الإنترنت مذكورة في [حلول الدفع في الجزائر](${L.paiement})، وآلات البطاقات في [أجهزة الدفع](${L.tpe}).`,
        `لا تتحدث هذه الصفحة عن الأسعار ولا الضرائب ولا الفواتير الرسمية. لذلك، اسأل محاسبك.`,
      ] },
      { heading: 'قاعدة التسعير: جدول، وعشرون مثالاً', body: [
        `قاعدة تسعير تُقال بصوت عالٍ تبدو واضحة. وحين تُكتب في برنامج، تظهر ثغراتها. في أي دقيقة تبدأ الساعة الثانية؟ ماذا يحدث عند منتصف الليل؟ وماذا عن تذكرة ضائعة؟`,
        `اكتب القاعدة جدولاً، بلا جمل: المدة، واليوم، والمنطقة، ونوع الزبون، والنتيجة. ثم حضّر عشرين إقامة نموذجية مع النتيجة المنتظرة، تحسبها أنت باليد. وأنفعها ما كان عند الحدود.`,
      ], list: [
        `**دخول وخروج في الدقيقة نفسها.**`,
        `**إقامة تنتهي عند الحدّ بالضبط،** ثم بعده بدقيقة.`,
        `**إقامة تعبر منتصف الليل،** وأخرى تعبر نهاية اشتراك.`,
        `**إقامة من أربعة أيام،** منسيّة في عمق المستوى الثالث.`,
        `**مصادقة من محل،** تمّت مرتين بالخطأ.`,
        `**تغيير قاعدة** بينما سيارات مركونة من قبل. أي قاعدة تنطبق عليها؟`,
      ], after: [
        `**تُراجَع هذه الأسطر العشرون قبل الافتتاح، وعند كل تغيير للقاعدة.** يعيد البرنامج حسابها وحده. وإذا تغيّر سطر دون أن تريد ذلك، ينتظر التحديث.`,
      ] },
      { heading: 'ستة حوادث عند المخرج، مع جواب مكتوب مسبقاً', body: [
        `يوم يسير كل شيء جيداً، لا أحد يفكّر في البرنامج. إليك ستة أيام عادية يتعطّل فيها شيء، عند المخرج، أمام طابور.`,
        `ولكل حادث أربعة أجوبة: ما يراه السائق، وما يفعله الحارس، وما يفعله البرنامج، وما يبقى مكتوباً. **اختر الحادث.**`,
      ], visual: 'incident', after: [
        `**التذكرة الضائعة ليست ذنباً.** بساعة تقريبية ولوحة، يقترح النظام بضع إقامات ما زالت مفتوحة. يختار الحارس، وتبقى الجملة المعروضة على السائق هادئة. وإذا لم يتطابق شيء، تقرّر قاعدة مكتوبة، هي نفسها للجميع.`,
        `**انقطاع الكهرباء أو الإخلاء لا يُناقَش: ينفتح الحاجز، أو يفتحه شخص باليد.** سلوك الحاجز عند الخطر، وأسلاكه، وربطه بإنذار المبنى، من اختصاص مركّب مؤهَّل يتبع تعليمات السلامة في المكان. ودور البرنامج هنا واحد: ألا يرسل أبداً أمراً يُبقي حاجزاً مغلقاً. ويُعاد العدّ لاحقاً، حين يصبح الجميع في الخارج.`,
        `لاحظ خانة السجل. إنها لا تبحث عن مذنب. بل تتيح لمن كان في الحراسة أن يقول بعد أسبوع: «هذه الساعة، وهذا ما فعلته، وهذا هو السبب.»`,
      ] },
      { heading: 'تطبيق السائق', body: [
        `يد تحمل كيساً، والأخرى تمسك طفلاً، وتأخّر بخمس دقائق. لهذه اللحظة يُصمَّم تطبيق مواقف السيارات.`,
      ], list: [
        `**العثور على السيارة.** عند إيقاف المحرّك، تقترح الشاشة حفظ المستوى والمنطقة وصورة للعمود. وعند العودة، تعرضها أولاً.`,
        `**الوقت المتبقي، بخط كبير.** على iPhone، تصف Apple [أنشطة مباشرة](${L.activite}) تعرض بيانات محدَّثة على شاشة القفل.`,
        `**التمديد بحركة واحدة،** من قاعة الانتظار أو المحل، إذا كان المكان فارغاً بعد ذلك. وإلا قالت الشاشة ذلك فوراً.`,
        `**لا حساب في الزيارة الأولى.** تذكرة ممسوحة أو لوحة تكفي. ويُقترح الحساب في الزيارة الثالثة، لا قبلها.`,
        `**يد واحدة فقط.** الأزرار المفيدة أسفل الشاشة، كبيرة بما يكفي، ومتباعدة بما يكفي.`,
        `**لا شيء يُقرأ أثناء القيادة.** التوجيه يتكلم، والشاشة ساكنة. والباقي ينتظر التوقّف.`,
        `**الفرنسية والعربية والدارجة والأمازيغية.** كلمات قصيرة، تُختار مع مستعملين حقيقيين. وتُقرأ الشاشة العربية من اليمين إلى اليسار، وفي وسطها لوحات وساعات: [هذا يُبنى منذ البداية](${L.bilingue}).`,
      ], after: [
        `**صفحة ويب تُفتح برمز QR عند المدخل تكفي للنسخة الأولى.** تثبيت تطبيق من أجل الركن عشرين دقيقة يطلب الكثير مقابل القليل. احتفظ بالتطبيق للمشتركين، وانظر [ما ننجزه على الهاتف](${L.mobile}) حين تصل إلى تلك المرحلة.`,
      ] },
      { heading: 'تطبيق الحارس', body: [
        `هذه أهمّ شاشة في المشروع، وأول ما يُنسى. تُستعمل وقوفاً، في الخارج، تحت الشمس، وأحياناً ليلاً، مع شخص ينتظر جواباً.`,
      ], list: [
        `**أزرار كبيرة.** تطلب قاعدة إتاحة الوصول WCAG 2.2 [ما لا يقل عن 24 في 24 بكسل CSS](${L.wcag})، مع استثناءات، وتصف مستوى أشدّ عند 44 في 44. وفي الخارج، اقصد الثاني على الأقل.`,
        `**شاشة تُقرأ تحت الشمس:** خلفية فاتحة نهاراً، وداكنة ليلاً، ولا رماديّ على رماديّ.`,
        `**يد واحدة، وكتابة قليلة.** أرقام واختيارات وصورة.`,
        `**كل شيء يعمل بلا شبكة.** في الطابق السفلي الثاني، تحتفظ الضغطة بساعتها وتُرسَل لاحقاً. ولهذه الطريقة [صفحتها الخاصة](${L.horsligne}).`,
        `**الدليل عند الخلاف.** صورة للخدش الموجود عند الوصول، وساعة الدخول، والقاعدة المعلَّقة. يُظهر الحارس الشاشة، ولا يحتاج إلى رفع صوته.`,
        `**تسليم المناوبة.** يعدّ من يغادر ومن يصل معاً: الأماكن الفارغة، والصندوق، والحوادث المفتوحة. توقيعان، ودقيقة واحدة.`,
        `**فتح الحاجز باليد،** دائماً، بحركة واحدة، مع سبب يُختار بعد ذلك. نفتح أولاً، ثم نشرح.`,
      ], after: [
        `**ارسم هذه الشاشة مع من يحرسون الموقف، في المكان، قبل كل شيء آخر.** هم يعرفون الساعة التي يتكوّن فيها الطابور، والمكان الذي تضيع فيه الشبكة.`,
      ] },
      { heading: 'شاشة صاحب الموقف', body: [
        `لست حاضراً في المكان. تريد أن تفهم خلال دقيقتين، دون مراقبة أحد. بضعة أعداد تكفي، إذا كان لكل منها تعريف مكتوب.`,
      ], preOrdered: [
        `**نسبة الامتلاء، ساعة بساعة وحسب المنطقة.** التعريف: المركبات المركونة مقسومة على الأماكن العاملة، في ساعة ثابتة.`,
        `**متوسط مدة الإقامة.** افصل الزوار عن المشتركين، وإلا فقد العدد معناه.`,
        `**من عادوا أدراجهم.** سيارات تصل ثم تغادر. هذا ما تخسره حين تخطئ اللافتة.`,
        `**اشتراكات لم تعد تُستعمل.** رسالة مهذّبة إلى المشترك، قبل اقتراح المكان على غيره.`,
        `**مرات الفتح باليد، وسببها.** إذا تكرّر «ورق عالق» كل يوم، فالطابعة تحتاج إلى إصلاح.`,
        `**الفارق عند إعادة العدّ،** يوماً بعد يوم. تلك هي صحة النظام كله.`,
      ], after: [
        `**هذه الأعداد تصف مكاناً، لا شخصاً.** فريق مساء الجمعة سيفتح الحاجز باليد مرات أكثر من فريق صباح الثلاثاء: عنده ناس أكثر. لا تقارن الناس بجدول. اسألهم عمّا يعيقهم.`,
        `إذا كنت تتابع عدة مواقف، فصفحة [لوحة القيادة الآنية](${L.bord}) تشرح كيف تحافظ على تعريف واحد لكل رقم.`,
      ] },
      { heading: 'الحاجز والحلقة والكاميرا: أسئلة قبل الشراء', body: [
        `العتاد يحدّد ما سيستطيع البرنامج فعله. حاجز مغلق أمام أي أداة أخرى يربطك ببائع واحد مدة طويلة. اطلب هذه الأجوبة مكتوبة، قبل التوقيع.`,
      ], preOrdered: [
        `**من يركّب، ومن يصلح؟** اسمان ورقمان وعنوان.`,
        `**ما القطع التي تتعطّل، وأين مخزونها؟** بطاقة إلكترونية تُطلب من الخارج تعني حاجزاً معطّلاً إلى أن تصل.`,
        `**هل الواجهة مفتوحة وموثَّقة؟** هل يمكن لبرنامج آخر أن يطلب فتحاً، ويقرأ مروراً، ويتلقى عطلاً؟ اطلب الوثيقة، لا وعداً.`,
        `**ماذا يفعل الحاجز بلا كهرباء، وبلا شبكة؟** يجيب المركّب المؤهَّل، ويريك ذلك.`,
        `**كيف يُفتح باليد،** ومن يملك المفتاح على الساعة 23:00؟`,
        `**هل تتحمّل الطابعة والقارئ وآلة الدفع الغبار والحرارة والمطر هنا؟** اطلب رؤية جهاز مركّب في الخارج.`,
        `**من يملك بيانات الأجهزة،** وكيف تستعيدها؟`,
      ], after: [
        `للعثور على شركات تسألها، انظر القوائم مع مصادرها: [المنازل الذكية والأشياء المتصلة](${L.domotique})، و[الأتمتة الصناعية](${L.automatisme}). وطريقة اختيار جهة تركيب، مع موقع تجريبي، مشروحة [هنا](${L.iot}).`,
        `**ابدأ بمدخل واحد مجهَّز.** شهر من الغبار والمستعملين الحقيقيين سيعلّمك أكثر من عشر بطاقات تقنية.`,
      ] },
      { heading: 'العلبة المحلية: حين ينقطع الإنترنت، يستمرّ الخروج', body: [
        `إذا كان كل فتح للحاجز يطلب الإذن من خادم بعيد، فخروجك يعتمد على كابل في الشارع. ضع آلة صغيرة في المكان.`,
      ], list: [
        `**تحفظ الأساسي:** الاشتراكات السارية، والإقامات المفتوحة، وقواعد اليوم.`,
        `**تقرّر وحدها** في الحالات العادية، وتكتب كل قرار.`,
        `**ترسل كل شيء لاحقاً،** بالترتيب وبلا تكرار. والمرور الذي يصل مرتين لا يُحسب إلا مرة واحدة.`,
        `**لها بطارية احتياطية،** لتنتهي بشكل نظيف وتحفظ آخر حركة.`,
        `**يمكن استبدالها.** آلة ثانية جاهزة في خزانة، مع ورقة تشرح التبديل.`,
      ], after: [
        `بين الحسّاسات وهذه العلبة، يكفي بروتوكول خفيف. يقدّمه موقع [MQTT](${L.mqtt}) معياراً للمراسلة في إنترنت الأشياء، ويُبرز الشبكات غير المستقرة وثلاثة مستويات لجودة تسليم الرسائل.`,
        `**اطلب رؤية التجربة: يُفصل الإنترنت، وتخرج ثلاث سيارات، ثم يُعاد الربط.** يجب أن تظهر عمليات الخروج الثلاث، مرة واحدة لكل منها، بالساعة الصحيحة.`,
      ] },
      { heading: 'الركن في الشارع: اسأل أولاً', body: [
        `الشارع ليس أرضاً خاصة. قبل رسم تطبيق لأماكن على جانب رصيف، اعرف من يقرّر.`,
      ], preOrdered: [
        `**اسأل البلدية** من يدير هذه الأماكن، وهل يلزم ترخيص أو عقد. واحصل على جواب مكتوب.`,
        `**اسأل مختصاً** عمّا تسمح به هذه الوثيقة، وما تمنعه.`,
        `**تحدّث مع من يحرسون هذه الشوارع اليوم.** هم يعرفون العادات والسكان والساعات. والمشروع الذي يتجاهلهم يبدأ بمشكلة إنسانية، لا تقنية.`,
        `**خطّط للساكن والتسليم وسيارة الإسعاف ومن لا يملك هاتفاً.**`,
      ], after: [
        `إذا كنت البلدية: صف الخدمة المنتظرة، لا علامة جهاز. واطلب أن تبقى البيانات لك، بصيغة تقرؤها أداة أخرى. يقدّم [Alliance for Parking Data Standards](${L.apds}) مواصفاته لغةً مشتركة لتبادل معلومات الركن، وتُطلب من موقعه. **وجرّب شارعاً واحداً، مدة شهر، قبل تجهيز مئة.**`,
      ] },
      { heading: 'تطبيق واحد لعدة مواقف', body: [
        `تعود الفكرة عند المؤسسين: خريطة، وكل مواقف المدينة، والأماكن الفارغة لحظة بلحظة، وحجز. الشاشة سهلة. والحقيقة خلف كل نقطة صعبة.`,
      ], list: [
        `**لا توجد معلومة آنية إلا إذا أرسلها الموقف.** عدّاد متصل، أو شخص يضغط «بقيت أماكن». وإلا فاكتب «للتأكيد»، مع ساعة آخر معلومة.`,
        `**خريطة مليئة بنقاط رمادية تُفقد الثقة.** يجرّب الشخص مرة، ويصل أمام باب مغلق، ولا يعود.`,
        `**ابدأ بموقف واحد وحيّ واحد.** مكان واحد معلومته صحيحة أفضل من مئتي اسم منسوخ.`,
        `**يجب أن يربح الموقف شيئاً منذ الأسبوع الأول:** شاشة لمشتركيه، وعدداً صحيحاً، وساعات هادئة تمتلئ أكثر.`,
        `**لا حجز إلا حيث يحتفظ شخص أو نظام بالمكان.** وفي غير ذلك، اعرض الطريق وساعات العمل، لا أكثر.`,
        `**اكتب من يجيب** حين يكون المكان الموعود مشغولاً. الموقف، أم أنت؟`,
      ], after: [
        `بالنسبة إلى خلفية الخريطة، يوفّر [OpenStreetMap](${L.osm}) بيانات مفتوحة: يجب ذكر OpenStreetMap والمساهمين فيه، والنتيجة المبنية من هذه البيانات تُوزَّع بالترخيص نفسه. و[وسم المواقف](${L.osmtag}) فيه يمكن أن يحمل عدد الأماكن، ومن يُسمح لهم، ووجود رسم. وقد تكون البطاقة غائبة أو قديمة: اذهب وانظر في المكان.`,
        `بقية الموضوع، أي طرفان يجب جلبهما في الوقت نفسه، في [الكثافة أولاً](${L.relation}). وللخريطة نفسها، انظر [الخريطة التفاعلية](${L.carte}).`,
      ] },
      { heading: 'كراء مكانك لشخص آخر', body: [
        `مكان خاص فارغ من الثامنة صباحاً إلى السادسة مساءً، بجانب مبنى مكاتب. يبدو كراؤه بديهياً. إليك ما يجب ضبطه قبل أول حجز.`,
      ], list: [
        `**من هو من.** هوية متحقَّق منها من الجانبين، وحقّ فعلي في كراء هذا المكان. وفي الملكية المشتركة، يأتي هذا السؤال قبل التطبيق.`,
        `**كيف ندخل.** رمز، أو شارة معارة، أو حارس أُبلغ؟ يجب أن يعرف الحارس القاعدة، وأن يكون لديه رقم يتصل به.`,
        `**من يُلغي، وإلى متى.** من الجانبين، وبالكلمات نفسها.`,
        `**العودة المبكرة.** يعود المالك على الساعة 16:00، وسيارة في مكانه. ماذا يفعل التطبيق فوراً؟`,
        `**خدش، أو تسرّب زيت، أو سيارة منسيّة.** صور عند الوصول وعند المغادرة، وشخص يجيب.`,
      ], after: [
        `**اسأل مختصاً في القانون قبل الافتتاح:** العقد والمسؤولية والتأمين والملكية المشتركة. لا نلخّص منها شيئاً هنا. ثم جرّب بعشرة أماكن في المبنى نفسه، ومع أشخاص يعرف بعضهم بعضاً.`,
      ] },
      { heading: 'اللوحات والصور والساعات: ما يعرفه الموقف عن الناس', body: [
        `قائمة الدخول والخروج تخبر في أي ساعة يذهب شخص إلى عمله، وفي أي مساء لم يعد، وأي عيادة يزور. ليست هذه بيانات حاجز، بل جزء من حياة شخص.`,
      ], list: [
        `**احفظ القليل.** للزائر: الساعة ورقم الإقامة. واللوحة فقط إن كانت مفيدة.`,
        `**امحُ في تاريخ ثابت،** تلقائياً. صورة تفيد أثناء خلاف لا سبب لبقائها بعده.`,
        `**لا وجوه.** وجّه الكاميرا إلى اللوحة. لا يحتاج الموقف إلى التعرّف على أحد.`,
        `**كل واحد يرى حصته.** يرى الحارس الإقامات المفتوحة، وترى الإدارة المجاميع. والبحث بلوحة يطلب سبباً ويترك أثراً.`,
        `**لا جواب في الهاتف.** سؤال «هل سيارته هناك؟» لا يتلقى جواباً، ولو كان الصوت لطيفاً.`,
        `**قل ما تفعله،** عند المدخل، في جملة واحدة مقروءة.`,
      ], after: [
        `**عتاد الكاميرات منظَّم بقواعد، والبيانات الشخصية كذلك. اسأل قبل التركيب،** الجهة المختصة ومختصاً. نحن شركة برمجيات، ولا نلخّص أي قاعدة هنا.`,
      ] },
      { heading: 'الذكاء الاصطناعي في الموقف: يساعد، ولا يتّهم أبداً', body: [
        `لا يحتاج موقف ذكي إلى التخمين. يحتاج إلى مساعدة شخص على اتخاذ قرار. ثلاثة أعمال معقولة.`,
      ], preOrdered: [
        `**قراءة لوحة وطلب التأكيد** حين تكون القراءة غير مؤكَّدة.`,
        `**توقّع ساعة مزدحمة،** من تاريخ موقفك أنت، مع مقارنتها بقاعدة بسيطة: «مثل الثلاثاء الماضي». فإذا لم يكن أفضل من هذه القاعدة، فاحتفظ بالقاعدة.`,
        `**تجميع الشكاوى.** «اثنتا عشرة رسالة تتحدث عن الآلة نفسها.» قِس ذلك بجمل حقيقية من مستعمليك، بالدارجة والعربية والفرنسية، قبل الاعتماد عليه.`,
      ], after: [
        `وما يجب ألا يفعله:`,
      ], ordered: [
        `**أن يتّهم.** الشذوذ سؤال يُطرح، لا نتيجة.`,
        `**أن يرفض خروجاً.** يقرّر شخص، ويستطيع أن يفتح دائماً.`,
        `**أن يتعرّف على وجه،** أو يخمّن من يقود.`,
        `**أن يرسل صورك إلى أي مكان.** يمكن أن يعمل [ذكاء اصطناعي خاص](${L.llm}) على خوادمك أو في أوروبا. انظر [أنظمة الذكاء الاصطناعي عندنا](${L.ai}).`,
      ] },
      { heading: 'ربط الموقف ببقية المكان', body: [
        `يعيش الموقف بجانب فندق أو سينما أو محل أو شركة. وربط مختار جيداً يجنّب الكتابة مرتين.`,
      ], list: [
        `**الفندق.** حجز الغرفة ينشئ الإقامة في الموقف. وعند تسليم المفتاح، يكون الخروج مسوّى. ولبرنامج الفندق [صفحته](${L.hotel}).`,
        `**السينما والمطعم والمحل.** رمز يُصادَق عليه عند الصندوق يمنح وقتاً. ولا يُستعمل إلا مرة واحدة.`,
        `**الشركة.** شارة العمال تفتح الموقف أيضاً، وتتوقف يوم المغادرة.`,
        `**التظاهرة.** تُباع التذكرة والمكان معاً. وللتذكرة والمراقبة عند الباب، انظر [بيع التذاكر](${L.billet}).`,
        `**المحاسبة.** ملف نظيف كل يوم، مع المجاميع حسب وسيلة الدفع.`,
      ], after: [
        `**لكل ربط، اكتب ما يحدث حين ينقطع.** وإذا كان الجواب «يبقى الحاجز مغلقاً»، فغيّر الجواب. وطريقة ربط برنامج موجود مشروحة [هنا](${L.api}).`,
      ] },
      { heading: 'أداة جاهزة، أو أداة مضبوطة، أو برنامج على المقاس', body: [
        `ثلاثة أجوبة صادقة، من الأخفّ إلى الأطول.`,
      ], preOrdered: [
        `**أداة جاهزة** تناسب موقفاً بسيطاً، بحاجز وتذاكر. وقد تأتي مع العتاد. تحقّق من العربية على الشاشة، والفتح باليد، وتصدير بياناتك، وما يحدث بلا إنترنت.`,
        `**أداة موجودة، مضبوطة لك،** تناسبك إذا كانت قواعدك تشبه قواعدها. أحضر أمثلة التسعير العشرين، وراقبها وهي تحسب.`,
        `**برنامج على المقاس يستحق النقاش** حين تكون لديك عدة مواقف بقواعد مختلفة، أو فندق أو مركز تجاري يجب ربطه، أو أجهزة من علامات متنوعة، أو تطبيق لمستعمليك، أو بيانات يجب أن تبقى عندك.`,
      ], after: [
        `**المزج ممكن:** العتاد وبرنامجه الأساسي من جهة، وتطبيق لك من جهة أخرى، تربطهما واجهة مفتوحة. ولهذا تُطلب هذه الواجهة قبل الشراء.`,
      ] },
      { heading: 'التجربة: طين، ومنتصف الليل، ومساء جمعة حقيقي', body: [
        `يُجرى العرض بسيارة نظيفة وشبكة جيدة. وتجربتك تبدأ حيث يتوقف.`,
      ], preOrdered: [
        `**اللوحة المتّسخة.** ماذا يرى الحارس؟ وكم حركة يلزم للتصحيح؟`,
        `**سيارتان متلاصقتان.** فتحة واحدة ومروران. ماذا يقول العدّاد؟`,
        `**شبكة تنقطع أثناء الدفع.** يجب أن تبقى عملية واحدة، وأن يعرف الشخص هل دفع.`,
        `**عبور منتصف الليل.** تبدأ إقامة على الساعة 23:40. في أي يوم تظهر؟`,
        `**ساعة آلة متقدّمة بعشر دقائق.** هل يلاحظ النظام ذلك؟`,
        `**الموقف الممتلئ.** يصل مشترك، ثم حجز، ثم سيارة إسعاف. من يمرّ، ومن يقرّر؟`,
        `**مساء جمعة حقيقي،** أو أكثر الأيام ازدحاماً عندك. قِس زمن ثلاثين خروجاً.`,
        `**أسبوع بالتوازي مع التذاكر.** نقارن كل مساء. ولكل فرق تفسير.`,
      ], after: [
        `**تُسحب التذاكر الورقية حين يطلب ذلك فريق الحراسة،** لا حين يقرّره جدول المشروع. واحتفظ بدفتر منها في الدرج دائماً.`,
      ] },
      { heading: 'متى يكون من الأفضل ألا تبني', body: [
        `هذه هي الحالات التي ننصح فيها بالانتظار، أو بحلّ أبسط.`,
      ], list: [
        `**حارسك يرى كل الأماكن من كرسيه.** الدفتر يكفي.`,
        `**المشكلة في الخطوط على الأرض.** الدهان وبعض الإضاءة يأتيان قبل التطبيق.`,
        `**لم تحصل بعد على الترخيص** للشارع أو للأرض.`,
        `**القواعد تتغيّر حسب من يطلب.** اكتبها أولاً. فالبرنامج سيُظهر استثناءات لا يريد أحد شرحها.`,
        `**تريد مفاجأة عمّالك.** أداة تُبنى ضدّ مستعمليها سيتجنّبونها، ويصبح العدد أبعد عن الواقع من قبل.`,
        `**تطبيقك يعتمد على خمسين موقفاً لم توقّع شيئاً.** عُد بموقف واحد، وأماكنه الحقيقية.`,
      ], after: [
        `**شيء واحد تفعله غداً على الساعة 17:20، بلا أي برنامج:** عُدّ الأماكن الفارغة بنفسك، سيراً على القدمين. وقارن باللافتة أو بالدفتر. الفارق الذي ستجده هو أفضل دفتر شروط في هذه الصفحة.`,
      ] },
      { heading: 'خمس عشرة كلمة لمسؤول المعلوماتية', body: [
        `للقراءة قبل الاجتماع، من أجل أسئلة جيدة.`,
      ], list: [
        `**ANPR أو ALPR.** الاسمان الإنجليزيان للقراءة الآلية للوحات الترقيم.`,
        `**Inductive loop.** الحلقة في الأرض التي تحسّ بمعدن المركبة.`,
        `**Relay.** القاطع الصغير الذي يعطي الحاجز أمر الفتح.`,
        `**Fail-open.** جهاز يبقى في وضع الفتح حين يتعطّل. يُقرَّر ذلك مع المركّب.`,
        `**Edge controller.** العلبة المحلية التي تقرّر في المكان.`,
        `**MQTT.** بروتوكول رسائل خفيف، للحسّاسات والأشياء المتصلة.`,
        `**ONVIF.** ملفات مشتركة تتيح لكاميرات وبرامج من علامات متنوعة أن تتفاهم.`,
        `**Idempotent event.** المرور الذي يصل مرتين لا يُحسب إلا مرة واحدة.`,
        `**Exclusion constraint.** قاعدة في قاعدة البيانات ترفض حجزين متداخلين.`,
        `**Hold.** مكان يُحتفظ به لوقت قصير، ريثما ينهي الشخص الخطوات.`,
        `**Reconciliation.** المطابقة بين العدّاد وإعادة العدّ والصندوق.`,
        `**Webhook.** رسالة يرسلها برنامج إلى آخر حين يتغيّر شيء.`,
        `**Audit log.** السجل الذي لا يستطيع أحد إعادة كتابته.`,
        `**RFC 3339.** طريقة لكتابة التاريخ والساعة مع الفارق الزمني. تفيد حين تسجّل ثلاث آلات المرور نفسه.`,
        `**amenity=parking.** وسم OpenStreetMap لموقف سيارات، مع capacity وaccess وfee.`,
      ] },
      { heading: 'البناء، دليلاً بعد دليل', body: [
        `لا مدة هنا. في كل مرحلة، شيء تستطيع التحقق منه بنفسك.`,
      ], preOrdered: [
        `**مخطط الأماكن.** كل مستوى وكل منطقة وكل رقم. الدليل: يعدّ شخصان ويجدان المجموع نفسه.`,
        `**القواعد في جدول.** الدخول والاشتراكات والتسعير والتذكرة الضائعة. الدليل: عشرون مثالاً مع نتائجها.`,
        `**شاشة الحارس.** الدخول والخروج وإعادة العدّ والفتح باليد. الدليل: صباح كامل بلا دفتر، ثم مقارنة.`,
        `**مدخل ومخرج مربوطان،** مع العلبة المحلية. الدليل: ثلاث عمليات خروج بلا إنترنت، مكتوبة مرة واحدة فقط.`,
        `**العدّاد وفارقه.** الدليل: أسبوع من إعادة العدّ، ولكل فارق تفسير.`,
        `**المشتركون والدفع.** الدليل: دفع مرفوض ثم معاد، وعملية واحدة.`,
        `**صفحة السائق،** ثم التطبيق. الدليل: شخص لا يعرف المكان يعثر على سيارته.`,
        `**الحجز.** الدليل: هاتفان يطلبان آخر مكان في اللحظة نفسها، وواحد فقط يحصل عليه.`,
      ], after: [
        `تأتي قراءة اللوحات والحسّاسات لكل مكان حين توجد هذه الأدلة الثمانية، أو بدل مرحلة إذا فرض موقعك ذلك. **المرحلة الثالثة مفيدة وحدها: شاشة عند الحارس، وعدد يمكن تصحيحه.**`,
      ] },
      { heading: 'مشروعك في صفحة واحدة', body: [
        `انسخ هذه الأسطر، وأجب ببضع كلمات، وأرسل الورقة نفسها إلى كل شركة.`,
      ], preOrdered: [
        `**مكانك:** عمومي، تجاري، شركة، إقامة، صحة، تظاهرة.`,
        `**الأماكن:** كم عددها، وعلى كم مستوى، وأيها مخصّص لبعض الناس.`,
        `**المداخل والمخارج:** كم عددها، وما الذي يغلقها اليوم.`,
        `**العتاد الموجود:** العلامة، والعمر، ووثيقة الواجهة.`,
        `**المستعملون:** زوار، ومشتركون، وعمال، وتسليم، ودراجات نارية.`,
        `**الساعة الأكثر ازدحاماً،** وطول الطابور، بعد عدّه مرة.`,
        `**قواعدك،** ولو ناقصة، في جدول.`,
        `**وسائل الدفع** المطلوبة، ومنها النقد.`,
        `**آخر ثلاثة خلافات عند المخرج.**`,
        `**الشبكة والكهرباء:** ما الذي ينقطع، ومتى.`,
        `**التراخيص:** محصَّلة، أو مطلوبة، أو يجب التحقق منها.`,
        `**الأدوات الواجب ربطها:** فندق، وصندوق، وشارة، ومحاسبة.`,
        `**اللغات،** عند الحارس وللمستعملين.`,
        `**من يرى ماذا، ومتى يُمحى.**`,
        `**باسم من** ستكون الشيفرة والحسابات.`,
      ], after: [
        `تُكتب النسخة الطويلة مع [دفتر الشروط](${L.cahier}). وللموازنة بين برنامج موجود وبرنامج على المقاس، انظر [كيف تقرّر](${L.choisir}).`,
      ] },
      { heading: 'أفضل الشركات لتطوير تطبيق مواقف السيارات في الجزائر', body: [
        `لا ترتّب هذه الصفحة أحداً. ولنقلها بوضوح: **لم نتحقق من أي هذه الشركات سبق أن بنت برنامج مواقف.** إليك قوائم مع مصادرها، حسب ما تبحث عنه.`,
      ], list: [
        `**تطبيق لمستعمليك:** [شركات تطوير التطبيقات](${L.apps}).`,
        `**برنامج إدارة على طريقتك:** [تطوير البرمجيات على المقاس](${L.sm}).`,
        `**حسّاسات وأشياء متصلة:** [شركات المنازل الذكية وإنترنت الأشياء](${L.domotique}).`,
        `**حاجز أو خزانة كهربائية أو متحكّم:** [الأتمتة الصناعية](${L.automatisme}).`,
        `**شارات ومداخل:** [أجهزة الحضور ومراقبة الدخول](${L.pointeuse}).`,
        `**دفع عبر الإنترنت:** [حلول الدفع](${L.paiement}).`,
        `**مركبات شركتك أنت:** [برامج الحظيرة والنقل](${L.parcs}).`,
      ], after: [
        `ثم سبعة أسئلة، للجميع، ونحن منهم. **اطلب عرضاً لا جواباً.**`,
      ], ordered: [
        `**«افصلوا الإنترنت. أخرجوا ثلاث سيارات. أرونا السجل.»**`,
        `**«العدّاد مخطئ بخمس مركبات. صحّحوه أمامنا. ماذا يبقى مكتوباً؟»**`,
        `**«هاتفان يحجزان آخر مكان. ماذا يرى كل منهما؟»**`,
        `**«ضاعت تذكرتي. كم حركة قبل أن أخرج؟»**`,
        `**«اقطعوا الكهرباء عن الحاجز. من يفتحه، وكيف؟»**`,
        `**«من بحث عن هذه اللوحة أمس؟»**`,
        `**«سنغادر بعد سنة. صدّروا إقاماتنا ومشتركينا أمامنا.»**`,
      ] },
      { heading: 'Symloop والعدد الصحيح', body: [
        `Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. تبني برمجيات على المقاس، وتطبيقات iOS وAndroid، ومنصات ويب، وSaaS، وأنظمة ذكاء اصطناعي، منها ذكاء اصطناعي خاص، على خوادم العميل أو في أوروبا. **الحاجز والأسلاك والسلامة من اختصاص المركّب. ومهنتنا البرمجيات: أن تقول الشاشة ما تقوله الأماكن.**`,
        `أربع نقاط تعرفها قبل أن تكتب إلينا.`,
      ], list: [
        `**نطاق عمل مكتوب قبل البدء.** القواعد في جدول، والحوادث الستة، وطريقة تصحيح العدّاد مكانها فيه. وإذا كانت نقطة تهمّك، فاطلب أن تُكتب.`,
        `**عرض كل أسبوعين.** تعال مع أحد الحراس. فأسئلته هي الأسئلة الصحيحة.`,
        `**الشيفرة والحسابات باسم العميل.** وإذا أردت قاعدة أخرى، فاطلب كتابتها في نطاق العمل.`,
        `**تقييم 5.0 على Clutch،** يُقرأ في مصدره.`,
      ], after: [
        `انظر [تطوير البرمجيات](${L.soft})، ثم [اكتب إلينا](${L.contact}) مع ثلاثة أشياء: مخطط أماكنك، ولو بقلم رصاص، والساعة الأكثر ازدحاماً، وآخر خلاف عند المخرج. **لا تحتاج إلى دفتر شروط مكتمل لنبدأ الحديث.**`,
      ] },
      { heading: 'اثنا عشر سؤالاً عن تطبيق مواقف السيارات', faq: [
        { q: 'كيف يُنشأ تطبيق مواقف السيارات؟', a: `ابدأ بمخطط الأماكن والقواعد المكتوبة في جدول. ابنِ شاشة الحارس، واربط مدخلاً ومخرجاً، ثم أضف المشتركين والدفع وصفحة السائق. وجرّب أسبوعاً بالتوازي مع التذاكر.` },
        { q: 'ما الوظائف التي تأتي أولاً؟', a: `الدخول والخروج مع الساعة، وإعادة العدّ مع سبب، والفتح باليد، والبحث عن إقامة حين تضيع التذكرة. ثم يأتي الحجز وقراءة لوحة الترقيم.` },
        { q: 'ما هو نظام إدارة مواقف السيارات؟', a: `أداة تربط أماكن وأوقاتاً وأشخاصاً أو مركبات وقواعد. تعرف ما هو فارغ، وتطبّق الاشتراكات والتسعير، وتأمر الحاجز، وتحفظ سجلاً. ويُسمى أيضاً برنامج إدارة موقف سيارات.` },
        { q: 'هل يكفي جدول Excel؟', a: `نعم، لموقف صغير له مدخل واحد وبضعة مشتركين. ولا يعود كافياً حين يعدّله شخصان، أو حين يجب أن يستجيب حاجز، أو حين يلزم إثبات ساعة دخول.` },
        { q: 'هل يستطيع تطبيق إظهار الأماكن الفارغة لحظة بلحظة؟', a: `نعم، إذا كان الموقف يعدّها جيداً ويرسل المعلومة. فعدّاد الحاجز ينحرف: في مثالنا يُظهر 112 مركبة بينما 93 مركونة، ويقول «ممتلئ» مع سبعة أماكن فارغة. خطّط لإعادة العدّ، واعرض ساعة آخر معلومة.` },
        { q: 'هل تعمل قراءة لوحة الترقيم؟', a: `هي مفيدة، وتفشل أيضاً: طين، ولوحة أجنبية، ودراجة نارية، وسيارة غير مصرَّح بها. في مثالنا من عشر حالات وصول صعبة، تُمرّر ستّاً. جرّبها بصور من مدخلك، واحتفظ بشخص يستطيع التصحيح.` },
        { q: 'كم اشتراكاً لمئة مكان؟', a: `يتوقف ذلك على الحضور ساعة بساعة. في مثالنا، تترك 100 اشتراك ثمانية أماكن على الساعة 11:00، وتترك 110 مكاناً واحداً، وتُرجع 120 ست مركبات. سجّل ساعاتك أنت خلال عدة أسابيع قبل الاختيار.` },
        { q: 'هل يعمل ذلك بلا إنترنت؟', a: `نعم، إذا كانت علبة محلية تحفظ الاشتراكات والإقامات المفتوحة والقواعد. تقرّر في المكان، وترسل كل شيء لاحقاً بلا تكرار. اطلب رؤية ثلاث عمليات خروج والكابل مفصول.` },
        { q: 'ماذا يحدث أثناء انقطاع الكهرباء؟', a: `يجب ألا يبقى أحد محبوساً. ينفتح الحاجز، أو يفتحه شخص باليد، حسب ما خطّطه المركّب المؤهَّل مع تعليمات المبنى. ثم يُعاد العدّ بتوقيعين.` },
        { q: 'هل يمكن حجز موقف مسبقاً؟', a: `نعم، إذا كان الموقف يحتفظ بالمكان فعلاً. يلزم ذكر ساعة وصول، ومهلة معلنة، وقاعدة للغياب، وقاعدة بيانات ترفض حجزين للمكان نفسه في الوقت نفسه.` },
        { q: 'هل يوجد تطبيق للعثور على موقف في الجزائر العاصمة؟', a: `لم نتحقق من التطبيقات ولا من المواقف، فلا نسمّي أحداً. ولتركن اليوم، تطبيق الخرائط هو الأبسط. انظر إلى تاريخ التعليقات وساعة الإغلاق.` },
        { q: 'من يستطيع تطوير تطبيق مواقف السيارات في الجزائر؟', a: `شركة برمجيات للتطبيق والإدارة، ومركّب مؤهَّل للحاجز والكهرباء. تحيل هذه الصفحة إلى قوائم مع مصادرها، ولا ترتّب أحداً. اطرح الأسئلة السبعة على كل شركة، ونحن منها.` },
      ] },
    ],
    pullQuotes: [
      { after: 4, text: 'المجموع الصحيح لا يثبت أن العدّ صحيح.' },
      { after: 11, text: 'لا تعد بمكان لا تحتفظ به.' },
      { after: 16, text: 'التذكرة الضائعة ليست ذنباً.' },
    ],
    cta: { eyebrow: 'حفرة وحصاة', title: 'كم مكاناً فارغاً حين تقول اللافتة «ممتلئ»؟', body: 'عُدّها مرة، سيراً على القدمين، في الساعة الأكثر ازدحاماً، ثم أخبرنا. Symloop، شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. نطاق عمل مكتوب قبل البدء، وعرض كل أسبوعين، والشيفرة والحسابات باسمك.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: '/matricule-algerie-codes-wilayas-plaque-immatriculation-excel-json/', kind: 'بيانات', name: 'ترقيم السيارات في الجزائر: رموز الولايات الـ 69 وقراءة اللوحة' },
      { href: L.creneau, kind: 'الحجز', name: 'الموعد نفسه محجوز مرتين' },
      { href: L.covoit, kind: 'النقل', name: 'إنشاء تطبيق للنقل التشاركي' },
      { href: L.syndic, kind: 'الإقامة', name: 'برنامج الملكية المشتركة وسكانها' },
      { href: L.horsligne, kind: 'بلا شبكة', name: 'تطبيق يعمل بلا إنترنت' },
      { href: L.iot, kind: 'الحسّاسات', name: 'اختيار جهة لتركيب إنترنت الأشياء' },
      { href: L.billet, kind: 'التظاهرات', name: 'بيع التذاكر والمراقبة عند الباب' },
    ] },
  },
};

const KEYWORDS = "application parking, application parking Algérie, logiciel parking, logiciel gestion parking, système de gestion de parking, parking intelligent, réservation parking, barrière parking, lecture de plaque d’immatriculation, gestion parking entreprise, parking Alger, parking app, parking management system, parking management software, parking reservation app, licence plate recognition, smart parking Algeria, تطبيق مواقف السيارات, نظام إدارة مواقف السيارات, موقف ذكي, حجز موقف, مواقف السيارات في الجزائر";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}

export async function getStaticProps({ locale }) {
  return { props: { ...(await serverSideTranslations(locale, ['common'])) } };
}
