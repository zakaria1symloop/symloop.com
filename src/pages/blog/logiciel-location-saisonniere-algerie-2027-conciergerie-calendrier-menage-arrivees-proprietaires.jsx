import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/logiciel-location-saisonniere-algerie-2027-conciergerie-calendrier-menage-arrivees-proprietaires.mjs';

const SLUG = 'logiciel-location-saisonniere-algerie-2027-conciergerie-calendrier-menage-arrivees-proprietaires';
const FIGURES = ['parcours', 'calendrier', 'rotation', 'arrivee', 'releve'];
const DATE = '2026-12-23';
const I = (x) => '⁦' + x + '⁩';

const L = {
  mobile: '/services/mobile/',
  soft: '/services/software-engineering/',
  ai: '/services/ai/',
  contact: '/contact/',
  listResa: '/sites-reservation-en-ligne-algerie/',
  listImmo: '/sites-immobiliers-algerie/',
  listSur: '/developpement-logiciel-sur-mesure-algerie/',
  listMob: '/entreprises-developpement-application-mobile-algerie/',
  listInfo: '/entreprises-informatiques-algerie/',
  listPay: '/solutions-paiement-en-ligne-algerie/',
  guide: '/blog/meilleure-societe-de-developpement-en-algerie-2027-10-verifications-certificat-iso-portfolio-avis/',
  hotel: '/blog/logiciel-de-gestion-hoteliere-algerie-2027-planning-des-chambres-reservations-sans-double-vente-arrivees-departs-menage-cloture-de-nuit/',
  resa: '/blog/meme-creneau-reserve-deux-fois-reservation-en-ligne-application-algerie-2027-creneaux-verrou-tenue-acompte-liste-d-attente-rappels/',
  plateforme: '/blog/creer-equivalent-booking-algerie-2027-reservation-hotels-depuis-la-france/',
  devises: '/blog/client-en-france-paie-en-euros-service-en-algerie-application-2027-deux-encaissements-deux-devises-taux-fige-rapprochement-remboursement/',
  photos: '/blog/photos-qui-font-foi-application-algerie-2027-capture-compression-envoi-reprenable-stockage-objet-empreinte-horodatage-acces-signe/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  droits: '/blog/roles-droits-journal-d-audit-application-algerie-2027-qui-voit-quoi-qui-modifie-quoi-qui-a-change-ce-prix-acces-par-agence-approbations/',
  avec: '/blog/travailler-avec-symloop-ce-que-vous-recevez-perimetre-ecrit-demos-code-a-votre-nom-2027/',
};

const CONTENT = {
  fr: {
    kind: 'Logiciel location saisonnière · Conciergerie, calendrier par logement, canaux et verrou, ménage et linge, clés, livret d’accueil, état des lieux, relevé du propriétaire · Algérie · 2027', title: 'Logiciel location saisonnière en Algérie (2027) : conciergerie, calendrier sans double réservation, ménage, arrivées et relevés des propriétaires, et comment il est construit',
    dek: 'Logiciel location saisonnière en Algérie : ce que fait un logiciel de gestion de location saisonnière, ou un logiciel de conciergerie, quand la même nuit est promise à deux familles, que le logement n’est pas prêt à l’heure de l’arrivée et que le propriétaire demande chaque mois ce que son bien a rapporté. Un calendrier par logement alimenté par tous les canaux, avec un verrou ; la réservation comme une fiche (voyageur, dates, montant dû, caution) ; le ménage, le linge et les clés générés par chaque départ ; le lien du voyageur avec le livret d’accueil numérique et l’état des lieux en photos ; l’espace du propriétaire et son relevé mensuel en PDF ; les paiements, côté technique ; le téléphone hors ligne ; l’IA à petite dose ; et comment le logiciel est construit.',
    publishedAt: 'Décembre 2026', readTime: '20 min de lecture', author: 'Symloop', about: ['Logiciel location saisonnière', 'Logiciel conciergerie', 'Logiciel gestion location saisonnière', 'Application location saisonnière', 'Logiciel planning location saisonnière', 'Plateforme gestion location saisonnière', 'Channel manager location saisonnière', 'Application livret d’accueil location saisonnière', 'Application état des lieux location saisonnière', 'Logiciel location courte durée'],
    intro: [
      `**Logiciel location saisonnière : c’est un outil qui tient un calendrier par logement, alimenté par tous les canaux de réservation, et qui organise tout ce qui se passe entre deux voyageurs.** Il garde chaque réservation (le voyageur, les dates, le montant convenu, ce qui a été reçu, la caution), crée le ménage et la remise des clés, envoie au voyageur ses instructions et le livret d’accueil, enregistre l’état des lieux en photos, puis produit le relevé de chaque propriétaire.`,
      `Cette page s’adresse aux personnes qui gèrent, en Algérie ou depuis l’étranger, plusieurs appartements meublés, villas ou maisons au bord de la mer loués à la nuit ou à la semaine, pour leur compte ou pour des propriétaires (une activité de conciergerie), et qui veulent faire construire leur outil. Vous avez peut-être cherché « logiciel location saisonnière », « logiciel conciergerie », « logiciel gestion location saisonnière », « application location saisonnière », « logiciel planning location saisonnière », « plateforme gestion location saisonnière », « channel manager location saisonnière », « application livret d’accueil location saisonnière », « application état des lieux location saisonnière », « logiciel location courte durée » ou « logiciel location vacances ». Elle dit ce que fait un tel logiciel, comment il est construit, et comment le choisir ou le faire construire.`,
      `**Cette page parle de logiciel, et seulement de logiciel.** Les règles applicables à la location touristique, l’éventuelle déclaration des voyageurs, la fiscalité des revenus locatifs, la forme du contrat avec le propriétaire et celle du contrat de location sortent de son cadre ; elles se voient avec le conseil de votre entreprise. Elle ne donne aucun prix, aucun tarif de nuitée et aucun taux de commission ; tous les chiffres des exemples et des dessins sont des exemples construits.`,
    ],
    sections: [
      { heading: 'Sept scènes de location saisonnière, construites pour l’exemple', body: [
        `Voici une activité construite pour l’exemple : une douzaine de logements dans deux villes, quelques propriétaires, deux personnes au bureau, trois équipes de ménage. Tout est inventé ; ce sont des exemples construits. Une personne qui gère des locations à la nuit y reconnaîtra pourtant plus d’un mois d’août.`,
      ], list: [
        `**La même nuit, deux familles.** Une famille réserve par téléphone ; une heure plus tard, une autre réserve les mêmes nuits sur une plateforme d’annonces. Les deux ont reçu une confirmation. Le conflit se découvre le jour de l’arrivée, sur le palier.`,
        `**Le ménage prévenu à midi.** La personne chargée du ménage apprend à midi que des voyageurs arrivent à 14:00. Le linge propre est dans un autre logement, à l’autre bout de la ville.`,
        `**Les clés chez un cousin.** Les clés ont été confiées à un parent, qui devait accueillir les voyageurs. Il ne répond pas ; la famille attend devant la porte avec les valises.`,
        `**Le relevé du propriétaire en photo.** Chaque mois, un propriétaire demande ce que sa villa a rapporté. Il reçoit la photo d’une page de cahier, avec des ratures.`,
        `**Le code Wi-Fi à minuit.** À minuit, un voyageur écrit pour avoir le code Wi-Fi. Le gérant dort ; la réponse part le lendemain matin.`,
        `**La caution sans photo.** Au départ, une table est abîmée. Les voyageurs disent qu’elle l’était déjà. Personne n’a de photo du logement à l’arrivée ; la discussion sur la caution dure une semaine.`,
        `**Août complet, et personne ne sait ce qui a été refusé.** Le mois est plein. Combien de familles ont demandé des dates déjà prises, pour quel logement, à quelle période ? Personne ne l’a noté.`,
      ], after: [
        `Aucune de ces scènes ne vient d’un manque de sérieux. Elles viennent de ce que le calendrier de chaque logement existe en plusieurs morceaux (un cahier, une messagerie, un compte sur une plateforme), et de ce que rien ne relie ce calendrier au ménage, aux clés et au propriétaire. Un logiciel de location saisonnière construit autour de ces deux idées change ces sept scènes. La suite dit comment.`,
      ] },
      { heading: 'La réponse courte : un calendrier par logement, partagé par tout le monde', body: [
        `Un logiciel de location saisonnière, ou logiciel de gestion de location saisonnière, est un outil partagé par le bureau, les équipes de ménage, la personne qui fait les arrivées et les propriétaires, avec un lien pour les voyageurs. Voici ce qu’il tient, de la demande au relevé.`,
      ], list: [
        `**Un calendrier par logement,** alimenté par chaque canal : le téléphone, la messagerie, le site de l’entreprise et les plateformes d’annonces.`,
        `**La réservation, comme une fiche :** le voyageur, les dates, le nombre de personnes, le canal, le montant convenu, ce qui a été reçu, ce qui reste dû et la caution, avec un statut.`,
        `**L’arrivée préparée :** la tâche de ménage et de linge, la remise des clés ou le code de la boîte à clés, et les instructions envoyées au voyageur.`,
        `**Le séjour :** le livret d’accueil numérique, les messages et les incidents.`,
        `**Le départ :** l’état des lieux de sortie avec photos, la caution rendue ou retenue, et le ménage suivant.`,
        `**Le relevé du propriétaire,** généré depuis les réservations du mois, en PDF.`,
      ], after: [
        `**Comment il est construit :** un tableau de bord web pour le bureau ; une application sur téléphone pour le ménage et les arrivées, qui marche avec un réseau faible ; un lien pour le voyageur, sans application à installer ; un espace pour chaque propriétaire ; un compte par personne, des rôles et la trace de chaque changement ; vos logements, vos horaires et vos taux de commission en réglages, pas en code ; l’arabe, le français et l’anglais.`,
        `**Qui peut le construire en Algérie ?** Un logiciel du marché convient s’il suit votre façon de travailler sans détour. Un logiciel fait pour votre activité se demande à une société de développement. Symloop, société de logiciel à Alger et à Sétif, construit des logiciels sur mesure, des applications iOS et Android et des plateformes web ; cette page renvoie aussi à des listes sourcées, sans classement.`,
      ] },
      { heading: 'Le parcours d’une réservation, de la demande au relevé du propriétaire', body: [
        `C’est le choix qui sépare un agenda partagé d’un vrai logiciel de location saisonnière. L’agenda dit qui dort où ; la fiche de la réservation dit ce qui a été promis, ce qui a été payé, ce qui a été préparé et ce qui a été constaté.`,
        `**Le dessin suit une réservation construite pour l’exemple : sept étapes qui s’allument à tour de rôle et, en dessous, ce que la fiche contient à chacune.**`,
      ], visual: 'parcours', after: [
        `Le logement, les nuits et les codes du dessin sont inventés. Voici ce que le modèle de données garde.`,
      ], ordered: [
        `**Le logement :** son code, son adresse, sa capacité, ses équipements, son propriétaire, ses horaires d’arrivée et de départ, ses instructions d’accès et son livret d’accueil.`,
        `**Le propriétaire :** ses coordonnées, ses logements, le taux de commission convenu (un réglage, propre à chaque contrat) et la façon de recevoir son relevé.`,
        `**La réservation :** le voyageur, les nuits, le nombre de personnes, le canal d’origine, le montant convenu, les paiements reçus, la caution et un statut (demande, tenue, confirmée, arrivée, partie, annulée).`,
        `**Les tâches :** ménage, linge, remise des clés, arrivée, maintenance, chacune avec un logement, une date, une personne et un état.`,
        `**Les états des lieux :** les photos pièce par pièce, l’heure, l’auteur, la signature, et la comparaison entre l’entrée et la sortie.`,
        `**Les messages et les documents :** ce qui a été envoyé au voyageur ou au propriétaire, quand et par quel canal, et les relevés générés.`,
      ] },
      { heading: 'Le calendrier et les canaux : une nuit ne se vend qu’une fois', body: [
        `Une activité de location saisonnière reçoit ses réservations par plusieurs portes : le téléphone, la messagerie, le site de l’entreprise, et souvent une ou plusieurs plateformes d’annonces, par exemple Airbnb ou Booking.com. Le danger est toujours le même : deux portes qui vendent la même nuit.`,
        `**Choisissez une situation : le dessin montre le calendrier de quatorze nuits d’un logement, et ce que fait le logiciel quand deux demandes visent les mêmes nuits, quand une réservation prise sur une plateforme arrive en retard, ou quand un départ et une arrivée tombent le même jour.**`,
      ], visual: 'calendrier', after: [
        `Le logement, les nuits et les heures du dessin sont inventés. Le détail technique d’une réservation qui ne prend jamais deux fois la même place (verrou, tenue, liste d’attente) a sa page : [même créneau réservé deux fois](${L.resa}). Voici comment le calendrier est construit.`,
      ], ordered: [
        `**Une nuit, une ligne :** chaque nuit de chaque logement n’existe qu’une fois dans la base de données. Une réservation n’est créée que si toutes ses nuits sont libres, et la vérification se fait au même instant que l’écriture, pour que deux demandes simultanées ne passent pas toutes les deux.`,
        `**Une tenue pendant la saisie :** les nuits demandées sont tenues quelques minutes, le temps que le bureau saisisse la réservation ou que le voyageur paie en ligne, puis libérées si rien n’est confirmé. La durée est un réglage.`,
        `**Les réservations directes passent toutes par ce calendrier :** le téléphone, la messagerie et le site de l’entreprise écrivent au même endroit.`,
        `**La synchronisation par lien iCal,** quand une plateforme l’offre : le logiciel relit à intervalles le lien de la plateforme pour fermer les nuits réservées chez elle, et lui donne son propre lien pour qu’elle ferme les nuits vendues ailleurs. En général, ce lien ne transporte que des dates occupées (ni le voyageur, ni le montant), et avec un délai : entre deux lectures, une nuit peut paraître libre des deux côtés.`,
        `**Ce que fait le logiciel contre ce délai :** il relit le lien juste avant de confirmer une réservation directe, il signale tout chevauchement au gérant dès l’import, et il peut laisser une marge autour des réservations récentes. Le risque diminue ; il ne disparaît pas.`,
        `**Une connexion directe avec une plateforme,** souvent appelée « channel manager », transporte davantage (les réservations, les disponibilités, parfois les prix). Elle dépend des conditions de partenariat de chaque plateforme, qui se vérifient projet par projet avant de promettre quoi que ce soit.`,
        `**Les demandes refusées sont gardées :** chaque demande pour des nuits déjà prises est notée, avec le logement et les dates, pour savoir ce que la saison a refusé.`,
      ] },
      { heading: 'La réservation comme une donnée : voyageur, dates, montant dû, caution', body: [
        `Une réservation notée dans une messagerie ne se compte pas, ne se relance pas et ne se rapproche de rien. Dans le logiciel, c’est une fiche avec des champs et des statuts.`,
      ], list: [
        `**Le voyageur :** nom, téléphone, langue préférée, nombre de personnes, et l’historique de ses séjours précédents.`,
        `**Les dates et le logement :** les nuits, l’heure d’arrivée prévue, l’heure de départ, et les demandes particulières (lit pour bébé, arrivée tardive).`,
        `**Le canal d’origine :** téléphone, messagerie, site de l’entreprise, ou la plateforme concernée. C’est ce qui permet de compter les nuits par canal.`,
        `**Le montant convenu,** saisi une fois, et **ce qui a été reçu,** paiement par paiement, avec la date et le moyen ; le reste dû se calcule, il ne se recopie pas.`,
        `**La caution :** à recevoir, reçue, rendue, ou retenue en partie avec un motif et les photos de l’état des lieux qui le justifient.`,
        `**Le statut :** demande, tenue, confirmée, arrivée, partie, annulée ; chaque changement garde son auteur et son heure.`,
        `**Une annulation se trace :** la date, le motif, et ce qui a été rendu ; les conditions d’annulation sont celles que l’entreprise écrit, en réglage.`,
      ], after: [
        `Les montants, les tarifs et les conditions de remboursement sont ceux de votre entreprise ; le logiciel les enregistre et les applique, il ne les fixe pas.`,
      ] },
      { heading: 'Le jour des rotations : ménage, linge, clés et statut « prêt »', body: [
        `Le jour où plusieurs voyageurs partent le matin et d’autres arrivent l’après-midi, tout se joue en quelques heures. Le logiciel ne nettoie rien ; il fait en sorte que personne n’apprenne à midi ce qu’on pouvait savoir la veille.`,
        `**Faites varier le nombre de départs du même jour : le dessin pose les ménages sur trois équipes et montre combien de logements sont prêts à l’heure des arrivées.**`,
      ], visual: 'rotation', after: [
        `Trois équipes, deux heures par logement, des départs à 11:00 et des arrivées à 15:00 : ces nombres sont choisis pour le dessin ; ce ne sont ni des normes ni des temps de référence. Voici comment cette partie est construite.`,
      ], ordered: [
        `**Chaque départ crée une tâche :** ménage et linge, avec le logement, la fenêtre (du départ à l’arrivée suivante) et la liste de contrôle propre au logement.`,
        `**Une personne ou une équipe assignée,** par le bureau ou selon une règle (la zone, la charge du jour) ; elle reçoit la tâche sur son téléphone.`,
        `**La charge du lendemain se voit la veille :** le nombre de départs, les fenêtres serrées, les équipes disponibles, et les logements qui ne seront pas prêts à l’heure.`,
        `**Le ménage se fait avec des photos :** la personne coche la liste, prend les photos demandées, signale ce qui manque ou ce qui est cassé, et passe le logement à « prêt ».`,
        `**Le linge se suit :** les lots sortis, rendus et à laver, par logement, pour que le linge propre soit au bon endroit.`,
        `**Les clés et l’accès :** qui détient quelle clé, la boîte à clés et son code, ou l’agent qui accueille ; le code du séjour n’est envoyé au voyageur qu’à l’heure choisie.`,
        `**Une alerte si le logement n’est pas « prêt » à l’heure fixée,** au bureau et à la personne assignée.`,
      ], after: [
        `Les photos du ménage et de l’état des lieux doivent arriver même avec un réseau faible, sans se perdre ni partir deux fois : [photos qui font foi](${L.photos}).`,
      ] },
      { heading: 'Le côté voyageur : un lien, pas d’application à installer', body: [
        `Un voyageur qui reste trois nuits n’installera pas d’application. Il ouvre un lien reçu par message, qui contient tout ce dont il a besoin, dans sa langue.`,
        `**Le dessin montre ce lien sur un téléphone : quatre écrans qui se suivent, les étapes du voyageur et, à côté, ce que le gérant voit dans son journal.**`,
      ], visual: 'arrivee', after: [
        `Le logement, les heures et les textes du dessin sont inventés. Voici ce que contient le lien, et comment il est construit.`,
      ], ordered: [
        `**Les instructions d’arrivée :** l’adresse et la carte, l’heure d’arrivée, le stationnement, et le code de la boîte à clés ou le nom de la personne qui accueille, envoyés à l’heure que vous choisissez.`,
        `**Le livret d’accueil numérique :** les règles de la maison, le Wi-Fi, le mode d’emploi des appareils, les numéros utiles et les adresses du quartier, écrits par le gérant une fois par logement, en arabe, en français ou en anglais.`,
        `**Un bouton de message,** qui écrit dans le fil de la réservation : le bureau voit la question avec le logement et les dates, sans chercher qui écrit.`,
        `**L’état des lieux d’entrée et de sortie :** des photos pièce par pièce, prises par l’agent ou par le voyageur selon votre choix, l’heure, et une signature tracée sur l’écran.`,
        `**Le signalement d’un incident :** une photo, une phrase, et la tâche de maintenance se crée.`,
        `**Un lien personnel, limité dans le temps :** il ne montre que ce séjour, et il expire après le départ.`,
      ], after: [
        `Le choix entre un lien, une application ou les deux se discute selon votre activité. Pour un voyageur de passage, le lien suffit le plus souvent ; pour des clients qui reviennent, une application peut avoir du sens. Le détail technique : [applications mobiles](${L.mobile}).`,
      ] },
      { heading: 'Les incidents et la maintenance : une photo, une personne, une date de clôture', body: [
        `Une fuite signalée par un message vocal se perd. Dans le logiciel, un incident est une tâche comme les autres, rattachée à un logement, et souvent à une réservation.`,
      ], list: [
        `**Le signalement :** par le voyageur depuis son lien, par l’équipe de ménage ou par le bureau, avec une photo et une phrase.`,
        `**L’assignation :** à un technicien de l’entreprise ou à un artisan extérieur, avec une date prévue.`,
        `**La clôture avec une photo,** et la dépense rattachée au logement concerné, avec son justificatif.`,
        `**Le logement fermé si besoin :** les nuits où il ne peut pas être loué se ferment dans le calendrier, avec le motif.`,
        `**L’historique par logement :** ce qui casse souvent, ce qui a été remplacé, et quand.`,
      ], after: [
        `Ces incidents et ces dépenses alimentent le relevé du propriétaire, si vous choisissez de les y montrer.`,
      ] },
      { heading: 'Le côté propriétaire : un espace, et un relevé mensuel en PDF', body: [
        `Pour une activité de conciergerie, le propriétaire est un client autant que le voyageur. Il veut savoir ce que son bien a fait ce mois-ci sans appeler, et recevoir un document qu’il peut garder.`,
        `**Cochez les rubriques du relevé : l’aperçu du PDF se remplit. Le dessin ne montre aucun montant, seulement des emplacements.**`,
      ], visual: 'releve', after: [
        `Le logement, les nuits et les justificatifs du dessin sont inventés. Voici comment cette partie est construite.`,
      ], ordered: [
        `**Un espace par propriétaire,** avec ses logements, son calendrier et les nuits réservées ; il voit les séjours, pas les coordonnées des voyageurs, sauf si vous le décidez.`,
        `**Le relevé se génère depuis les réservations du mois :** les revenus enregistrés par réservation, la commission calculée avec le taux convenu (un réglage par contrat), les dépenses avec leurs justificatifs, et le solde.`,
        `**Les rubriques sont des réglages,** par propriétaire : certains veulent le détail par canal, d’autres seulement le solde.`,
        `**Le PDF part à date fixe,** dans l’espace du propriétaire et par message, à l’en-tête de votre entreprise ; un relevé envoyé ne se modifie plus sans trace.`,
        `**Un propriétaire peut fermer ses propres nuits,** quand il veut occuper son bien, dans les limites que fixe votre contrat.`,
        `**Un propriétaire à l’étranger** lit son relevé dans sa langue, et voit les paiements dans la monnaie où ils ont été reçus.`,
      ], after: [
        `**La forme du contrat avec le propriétaire, la fiscalité des revenus locatifs et les règles de la location touristique sortent du cadre de cette page.** Le logiciel calcule ce que vos réglages lui disent de calculer ; ce que ces réglages doivent être se voit avec le conseil de votre entreprise.`,
      ] },
      { heading: 'Les paiements : le côté technique seulement', body: [
        `Un logiciel de location saisonnière n’encaisse rien tout seul : il enregistre ce qui a été reçu, et peut se brancher sur un moyen de paiement en ligne.`,
      ], list: [
        `**Chaque paiement enregistré :** la réservation, la date, le montant, le moyen (espèces, virement, carte, autre) et la personne qui l’a reçu.`,
        `**Le reste dû calculé,** et un rappel au voyageur avant l’arrivée, si vous le voulez.`,
        `**Le paiement par carte en ligne (CIB, Edahabia)** est une option : sa disponibilité dépend du contrat de votre entreprise avec sa banque ou son prestataire de paiement, et se vérifie avant de l’annoncer aux voyageurs.`,
        `**La caution,** reçue et rendue, suivie comme un paiement à part, jamais mélangée au montant du séjour.`,
        `**Un voyageur ou un propriétaire qui paie, ou est payé, depuis l’étranger** est un cas à concevoir dès le départ : deux encaissements, deux devises, un rapprochement. Le détail : [un client en France qui paie en euros pour un service en Algérie](${L.devises}).`,
      ], after: [
        `Les solutions de paiement en ligne disponibles en Algérie sont listées, avec leurs sources, sur [cette page](${L.listPay}).`,
      ] },
      { heading: 'Sur le terrain : un téléphone, un réseau faible, et qui voit quoi', body: [
        `Les équipes de ménage et la personne qui fait les arrivées travaillent dans des logements, des immeubles, parfois au bord de la mer, souvent avec un réseau faible. Le bureau travaille sur un tableau de bord web.`,
      ], list: [
        `**L’application de terrain marche hors ligne :** les tâches du jour, les listes de contrôle et les instructions sont gardées sur le téléphone ; les coches et les photos partent quand le réseau revient, une seule fois, avec un état visible.`,
        `**Des rôles :** le gérant voit tout ; le bureau gère les réservations et les tâches ; l’équipe de ménage voit ses tâches du jour et les instructions du logement, pas les montants ; l’agent d’arrivée voit les arrivées du jour ; le propriétaire voit ses logements ; un comptable voit les paiements et les relevés en lecture seule.`,
        `**Un journal :** qui a créé, modifié ou annulé une réservation, qui a changé un montant ou un code, avec la valeur d’avant.`,
        `**Un téléphone perdu se coupe à distance,** et les codes d’accès ne restent pas affichés après la fin de la tâche.`,
        `**Plusieurs villes, plusieurs bureaux :** chaque bureau voit ses logements, le gérant voit l’ensemble.`,
      ], after: [
        `Le détail technique : [application hors ligne et synchronisation](${L.horsligne}) et [rôles, droits et journal d’audit](${L.droits}).`,
      ] },
      { heading: 'L’intelligence artificielle, à petite dose : répondre aux questions des voyageurs', body: [
        `L’IA a une place modeste dans un logiciel de location saisonnière : faire gagner du temps sur les réponses, à partir de ce que le gérant a déjà écrit.`,
      ], list: [
        `**Un brouillon de réponse aux questions des voyageurs,** tiré du livret d’accueil et des informations du logement (« où se gare-t-on ? », « comment marche la climatisation ? »), en français, en arabe ou en anglais.`,
        `**Validé par une personne,** ou envoyé seul uniquement pour les questions que le gérant a choisies (le Wi-Fi, l’heure de départ), et jamais pour une remise, une annulation ou une caution.`,
        `**Le tri des messages :** une question simple, un incident, une demande de prolongation, rangés pour le bureau.`,
        `**Un modèle de langage privé** peut être déployé sur les serveurs de l’entreprise ou en Europe, pour que les messages des voyageurs ne partent pas vers un service d’IA public.`,
        `**Cette partie est optionnelle :** le logiciel fonctionne sans elle, et elle peut venir plus tard.`,
      ], after: [
        `Ce que fait Symloop en intelligence artificielle, dont le déploiement d’un modèle privé : [intelligence artificielle](${L.ai}).`,
      ] },
      { heading: 'Ce que voit le gérant : occupation, canaux, arrivées, logements pas prêts', body: [
        `Le gérant veut savoir chaque matin comment tourne l’activité, sans ouvrir chaque calendrier. Les chiffres utiles se comptent en nuits, en tâches et en taux, pas en montants.`,
      ], list: [
        `**L’occupation par logement,** en nuits réservées sur nuits disponibles, par mois.`,
        `**Les nuits réservées par canal,** pour savoir d’où viennent les réservations.`,
        `**Les arrivées et les départs du jour,** avec l’état de chaque logement : en préparation, prêt, en retard.`,
        `**Les logements pas prêts** à moins de deux heures d’une arrivée.`,
        `**Les demandes refusées faute de disponibilité,** par logement et par période : c’est ce qui dit où ajouter des logements.`,
        `**Les incidents ouverts,** par logement et par ancienneté.`,
        `**Les cautions à rendre** et les relevés à envoyer.`,
      ], after: [
        `Chaque chiffre a une définition écrite, et l’écran dit à quelle heure il a été calculé.`,
      ] },
      { heading: 'Par où commencer : une première version en quelques démonstrations', body: [
        `Une activité de location ne change pas d’outil en pleine saison. Voici un ordre qui tient, et une première version qui se voit en quelques démonstrations.`,
      ], preOrdered: [
        `**Vos logements, vos propriétaires et vos canaux d’abord,** listés avec le bureau et les équipes.`,
        `**Une première version :** le calendrier par logement avec le verrou, la réservation comme une fiche, les paiements reçus et la caution, et les tâches de ménage créées par chaque départ. Elle se montre en quelques démonstrations, sur des logements d’exemple.`,
        `**Un essai hors saison,** sur quelques logements, avec l’ancien système à côté pour comparer.`,
        `**Ensuite :** l’application de terrain pour le ménage et les arrivées, le lien du voyageur avec le livret d’accueil et l’état des lieux.`,
        `**Puis :** l’espace et le relevé des propriétaires, la synchronisation par lien iCal, le paiement en ligne.`,
        `**Plus tard :** une connexion directe avec une plateforme si ses conditions le permettent, l’IA pour les réponses, plusieurs villes.`,
      ], after: [
        `**L’ancien calendrier s’arrête à une date.** À partir de ce jour, chaque réservation entre dans le logiciel, quel que soit son canal. Sans cette règle, deux calendriers vivent côte à côte, et la même nuit finit par être vendue deux fois.`,
      ] },
      { heading: 'Logiciel du marché ou logiciel sur mesure : quand chacun a du sens', body: [
        `La réponse honnête dépend de votre activité, pas d’un principe.`,
      ], list: [
        `**Un logiciel du marché suffit** si vous gérez quelques logements, pour votre compte, avec des besoins standards : un calendrier, la synchronisation avec les plateformes que vous utilisez, des messages automatiques.`,
        `**Un logiciel sur mesure a du sens** quand vous gérez pour de nombreux propriétaires, chacun avec son taux de commission, ses rubriques de relevé et ses règles ; quand vous voulez votre propre site de réservation ; quand vous acceptez des moyens de paiement locaux ; quand vos équipes et vos voyageurs parlent arabe et français ; ou quand vous travaillez dans plusieurs villes.`,
        `**Il a aussi du sens** quand votre façon d’organiser le ménage, les clés et les arrivées fait partie de ce qui vous distingue, et que vous voulez décider de ce que l’outil montre.`,
        `**Dans les deux cas,** essayez sur une vraie journée : posez deux demandes sur les mêmes nuits, coupez le réseau pendant un ménage, générez un relevé de propriétaire, et regardez ce que reçoit le voyageur.`,
      ], after: [
        `Si votre projet ressemble davantage à un hôtel, avec une réception, des chambres et une clôture de nuit, la page voisine est mieux placée : [logiciel de gestion hôtelière](${L.hotel}). Si vous pensez à une plateforme de réservation ouverte à d’autres loueurs : [une plateforme de réservation pour la diaspora](${L.plateforme}).`,
      ] },
      { heading: 'Trois erreurs à éviter', body: [
        `Les outils de location abandonnés se ressemblent. Voici ce qui revient.`,
      ], list: [
        `**Garder une porte hors du calendrier.** Une seule personne qui note encore des réservations dans son téléphone, et le verrou ne sert à rien. Le remède : toutes les réservations passent par le logiciel, y compris celle prise au téléphone un dimanche soir.`,
        `**Croire que la synchronisation par lien est instantanée.** En général, elle ne l’est pas. Le remède : vérifier juste avant de confirmer, signaler les chevauchements, et apprendre au bureau à les régler.`,
        `**Un relevé de propriétaire refait à la main.** Si le relevé est recopié dans un tableur « pour ajuster », il cesse d’être fiable. Le remède : corriger la réservation ou la dépense dans le logiciel, et générer le relevé de nouveau.`,
      ], after: [
        `Aucune de ces erreurs ne tient au code. Elles se règlent par des choix faits avant la mise en service, avec le bureau, les équipes et les propriétaires.`,
      ] },
      { heading: 'Les meilleurs logiciels et sociétés pour la location saisonnière en Algérie : où regarder', body: [
        `Quel est le meilleur logiciel de location saisonnière, et quelle société peut en développer un en Algérie ? Nous ne classons personne et ne nommons aucun produit : la réponse dépend de vos logements, de vos propriétaires et de vos canaux. Partez de pages qui donnent leurs critères, leurs sources et leur date de vérification.`,
      ], list: [
        `[Sites et outils de réservation en ligne en Algérie](${L.listResa})`,
        `[Sites immobiliers en Algérie](${L.listImmo})`,
        `[Développement de logiciel sur mesure en Algérie (projets décrits)](${L.listSur})`,
        `[Entreprises de développement d’applications mobiles](${L.listMob})`,
        `[Entreprises informatiques en Algérie](${L.listInfo})`,
        `[Solutions de paiement en ligne en Algérie](${L.listPay})`,
        `[Meilleure société de développement en Algérie : dix vérifications avant de signer](${L.guide})`,
      ], after: [
        `Aucune de ces pages n’est une liste de logiciels de location saisonnière : elles servent à situer les outils de réservation, les sites d’annonces, les moyens de paiement et les sociétés qui construisent des logiciels et des applications. Pour juger un produit ou un prestataire, dix questions valent mieux qu’un classement.`,
      ], ordered: [
        `**Deux demandes sur les mêmes nuits passent-elles toutes les deux ?** Essayez devant vous, à quelques secondes d’écart.`,
        `**Comment le calendrier reçoit-il les réservations des plateformes ?** Par lien iCal, par connexion directe ? Avec quel délai, et que se passe-t-il en cas de chevauchement ?`,
        `**La réservation garde-t-elle à part le montant convenu, les paiements reçus et la caution ?** Demandez à voir le reste dû se calculer.`,
        `**Le ménage se crée-t-il tout seul à chaque départ ?** Et la personne assignée le voit-elle sur son téléphone ?`,
        `**L’application de terrain marche-t-elle sans réseau ?** Coupez le réseau, cochez une tâche, prenez une photo, puis rallumez.`,
        `**Le voyageur doit-il installer une application ?** Demandez à voir le lien et le livret d’accueil, en arabe et en français.`,
        `**L’état des lieux garde-t-il les photos, l’heure et une signature ?** Et peut-on comparer l’entrée et la sortie ?`,
        `**Le relevé du propriétaire se génère-t-il depuis les réservations ?** Demandez-en un pour un propriétaire d’exemple, avec deux taux de commission différents.`,
        `**Qui voit les montants ?** Connectez-vous avec un compte d’équipe de ménage, et regardez.`,
        `**À qui appartiennent les données, le code et les comptes ?** Et comment récupère-t-on tout le jour où l’on change ?`,
      ] },
      { heading: 'Symloop : une société pour construire le logiciel de votre activité de location saisonnière', body: [
        `Symloop est une société de logiciel installée à Alger et à Sétif. Elle a livré plus de 100 projets : logiciels sur mesure, applications iOS et Android, plateformes web, SaaS et systèmes d’IA.`,
        `Pour une activité de location saisonnière ou de conciergerie, Symloop part de vos logements, de vos canaux et de vos propriétaires : le calendrier par logement avec le verrou, la réservation comme une fiche, le ménage et les clés créés par chaque départ, l’application de terrain hors ligne, le lien du voyageur avec le livret d’accueil et l’état des lieux, l’espace et le relevé des propriétaires, et le tableau du gérant. Voici ce que vous recevez en travaillant avec Symloop.`,
      ], list: [
        `**Un périmètre écrit avant de commencer.** Avant la première ligne de code, vous recevez par écrit ce qui sera construit. Vous savez ce que vous achetez, et ce qui n’en fait pas partie.`,
        `**Une démonstration toutes les deux semaines.** Vous voyez le logiciel fonctionner toutes les deux semaines. Vous corrigez la direction tôt, pas le jour de la livraison.`,
        `**Le code et les comptes à votre nom.** Le code, l’hébergement et les comptes des stores sont ouverts au nom de votre entreprise. Le logiciel vous appartient, et vous restez libre de changer de prestataire.`,
        `**Le web, le mobile et l’IA dans la même équipe.** La même équipe construit le tableau de bord du bureau, l’application de terrain, le lien du voyageur et l’espace des propriétaires. Pour des données sensibles, Symloop déploie un modèle de langage privé, sur vos serveurs ou en Europe.`,
        `**Un accompagnement dans la durée.** Après la livraison, Symloop accompagne ses clients dans la durée.`,
        `**Une note que vous pouvez vérifier.** Le profil de Symloop sur l’annuaire Clutch affiche la note de 5,0.`,
      ], after: [
        `Il n’existe pas de logiciel de location saisonnière Symloop prêt à l’emploi : cette page décrit ce qui serait construit pour votre activité. Les écrans, les rôles, les canaux, les rubriques des relevés, l’hébergement et la mise en service s’écrivent avant de signer, projet par projet.`,
        `Symloop est le bon choix si vous voulez faire construire un logiciel sur mesure, une application mobile pour vos équipes ou une plateforme web pour votre activité de location saisonnière ou de conciergerie, en Algérie ou depuis l’étranger. Si un logiciel du marché suit déjà votre façon de travailler, commencez par lui.`,
        `Pour le détail : [logiciels sur mesure et plateformes web](${L.soft}), [applications mobiles](${L.mobile}), [intelligence artificielle](${L.ai}) et [ce que vous recevez en travaillant avec Symloop](${L.avec}). Les sujets voisins : [logiciel de gestion hôtelière](${L.hotel}), [réservation en ligne sans double réservation](${L.resa}), [une plateforme de réservation pour la diaspora](${L.plateforme}).`,
        `Pour en parler, trois lignes suffisent : le nombre de logements et de propriétaires, vos canaux de réservation, et ce qui vous fait perdre le plus de temps. [Écrire à Symloop](${L.contact}).`,
      ] },
      { heading: 'Questions fréquentes', body: [], faq: [
        { q: 'Qu’est-ce qu’un logiciel de location saisonnière ?', a: `C’est un outil qui tient un calendrier par logement, alimenté par tous les canaux de réservation, et qui organise tout ce qui se passe entre deux voyageurs : la réservation avec le montant dû et la caution, le ménage et les clés, les instructions et le livret d’accueil du voyageur, l’état des lieux en photos, puis le relevé du propriétaire. On le cherche aussi sous les noms de logiciel de gestion de location saisonnière, d’application location saisonnière ou de logiciel location courte durée.` },
        { q: 'Quelle différence entre un logiciel de location saisonnière et un logiciel de conciergerie ?', a: `Le cœur est le même : le calendrier, les réservations, le ménage et les arrivées. Une activité de conciergerie, qui gère des logements pour le compte de propriétaires, ajoute l’espace de chaque propriétaire, le taux de commission convenu avec chacun (un réglage), les dépenses refacturées avec justificatifs, et le relevé mensuel en PDF. Un logiciel de conciergerie est donc un logiciel de location saisonnière avec un côté propriétaire complet.` },
        { q: 'Comment éviter qu’une même nuit soit vendue deux fois ?', a: `En faisant passer toutes les réservations par un seul calendrier par logement, où chaque nuit n’existe qu’une fois, et en vérifiant la disponibilité au moment même où la réservation s’écrit. Les nuits sont tenues pendant la saisie ou le paiement, puis libérées si rien n’est confirmé. Pour les plateformes, le lien iCal ou une connexion directe ferme les nuits des deux côtés, avec les limites dites plus haut. Le détail technique : [même créneau réservé deux fois](${L.resa}).` },
        { q: 'Qu’est-ce qu’un channel manager, et en ai-je besoin ?', a: `C’est la partie qui relie votre calendrier aux plateformes d’annonces par une connexion directe, pour échanger les réservations et les disponibilités. Elle dépend des conditions de partenariat de chaque plateforme, qui se vérifient projet par projet. Avec peu de logements et peu de plateformes, la synchronisation par lien iCal, plus une vérification avant chaque confirmation, suffit souvent ; avec beaucoup de logements et de canaux, la connexion directe devient plus utile.` },
        { q: 'Que recouvre la recherche « logiciel conciergerie Airbnb » ?', a: `Elle désigne en général un logiciel pour une activité de conciergerie dont une partie des réservations vient d’une plateforme d’annonces. Ce que le logiciel peut échanger avec une plateforme donnée (un lien iCal, une connexion directe, ou rien) dépend des conditions de cette plateforme et se vérifie avant de construire ; cette page ne décrit les fonctions d’aucune plateforme. Le reste (le calendrier par logement, le ménage, les clés, le livret d’accueil, l’état des lieux, le relevé du propriétaire) ne dépend d’aucune plateforme.` },
        { q: 'Le logiciel peut-il planifier le ménage entre deux voyageurs ?', a: `Oui : chaque départ crée une tâche de ménage et de linge, avec sa fenêtre jusqu’à l’arrivée suivante, assignée à une personne ou à une équipe qui la reçoit sur son téléphone. La charge du lendemain se voit la veille, avec les logements qui risquent de ne pas être prêts. On le cherche aussi sous le nom de logiciel planning location saisonnière.` },
        { q: 'Qu’est-ce qu’une application de livret d’accueil, et le voyageur doit-il l’installer ?', a: `C’est le livret de la maison en version numérique : les règles, le Wi-Fi, le mode d’emploi des appareils, les numéros utiles, écrits par le gérant une fois par logement. Le plus souvent, il n’y a rien à installer : le voyageur ouvre un lien reçu par message, propre à son séjour, avec ses instructions d’arrivée, le livret et un bouton pour écrire au bureau.` },
        { q: 'Comment se fait l’état des lieux dans une application de location saisonnière ?', a: `Sur un téléphone, pièce par pièce : des photos, l’heure, l’auteur, et une signature tracée sur l’écran, à l’arrivée puis au départ. Les photos de sortie se comparent à celles d’entrée, et une retenue sur la caution garde son motif et les photos qui la justifient. Les photos doivent partir même avec un réseau faible, sans se perdre : [photos qui font foi](${L.photos}).` },
        { q: 'Que reçoit le propriétaire chaque mois ?', a: `Un relevé en PDF, généré depuis les réservations du mois : les nuits réservées, les revenus enregistrés, la commission calculée avec le taux convenu, les dépenses avec justificatifs, les incidents si vous le choisissez, et le solde ; et un espace où il voit son calendrier. La forme du contrat avec le propriétaire et la fiscalité de ses revenus sortent du cadre de cette page et se voient avec le conseil de votre entreprise.` },
        { q: 'Peut-on encaisser en ligne, ou depuis l’étranger ?', a: `Le logiciel enregistre chaque paiement reçu et son moyen. Le paiement par carte CIB ou Edahabia est une option dont la disponibilité dépend du contrat de votre entreprise avec sa banque ou son prestataire de paiement. Un voyageur ou un propriétaire à l’étranger est un cas à concevoir dès le départ, avec deux encaissements et deux devises : [un client en France qui paie en euros](${L.devises}).` },
        { q: 'Logiciel du marché ou sur mesure pour une conciergerie : comment choisir ?', a: `Un logiciel du marché convient pour quelques logements gérés pour votre compte, avec des besoins standards. Le sur-mesure se justifie quand vous gérez pour de nombreux propriétaires avec leurs propres relevés, quand vous voulez votre site de réservation, des moyens de paiement locaux, l’arabe et le français, ou plusieurs villes. Dans les deux cas, essayez sur une vraie journée de rotations.` },
        { q: 'Qui peut développer un logiciel de location saisonnière en Algérie, et combien cela coûte-t-il ?', a: `Un logiciel du marché se demande à son éditeur. Un logiciel fait pour votre activité se demande à une société de développement. Symloop, société de logiciel à Alger et à Sétif qui a livré plus de 100 projets, est à consulter pour un logiciel sur mesure, une application mobile ou une plateforme web. Cette page ne donne aucun prix. Le périmètre grandit avec le nombre de logements, de villes et de propriétaires, les rubriques des relevés, l’application de terrain hors ligne, le lien du voyageur et ses langues, les connexions avec les plateformes, le paiement en ligne, votre propre site de réservation et l’IA ; il diminue quand la première version se limite au calendrier avec le verrou, aux réservations, aux paiements reçus et aux tâches de ménage. Le prix s’écrit avant de signer, à côté de la liste de ce qui est compris.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'Une nuit n’existe qu’une fois : le calendrier le sait, quel que soit le canal.' },
      { after: 5, text: 'Ce que l’équipe de ménage apprend à midi, le logiciel le savait la veille.' },
    ],
    cta: { eyebrow: 'Votre logiciel de location saisonnière', title: 'Parlons de vos logements, de vos canaux et de vos propriétaires', body: 'Envoyez trois lignes : le nombre de logements et de propriétaires, vos canaux de réservation, et ce qui vous fait perdre le plus de temps. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: L.hotel, kind: 'Hôtellerie', name: 'Logiciel de gestion hôtelière : planning des chambres, réservations sans double vente' },
      { href: L.resa, kind: 'Réservation', name: 'Même créneau réservé deux fois : verrou, tenue, acompte, rappels' },
      { href: L.plateforme, kind: 'Plateforme', name: 'Une plateforme de réservation pour la diaspora : réserver depuis la France' },
      { href: L.devises, kind: 'Paiements', name: 'Un client en France paie en euros : deux encaissements, deux devises' },
      { href: L.photos, kind: 'Photos', name: 'Photos qui font foi : capture, envoi reprenable, horodatage' },
      { href: L.avec, kind: 'Travailler avec Symloop', name: 'Ce que vous recevez : périmètre écrit, démonstrations, code à votre nom' },
    ] },
  },

  en: {
    kind: 'Holiday rental software · Concierge business, one calendar per property, channels and lock, cleaning and linen, keys, welcome booklet, inventory, owner’s statement · Algeria · 2027', title: 'Holiday rental software in Algeria (2027): concierge business, a calendar with no double booking, cleaning, arrivals and owner statements, and how it is built',
    dek: 'Holiday rental software in Algeria (“logiciel location saisonnière”): what holiday rental management software, or concierge software, does when the same night is promised to two families, the property is not ready when the guests arrive and the owner asks every month what their property earned. One calendar per property fed by every channel, with a lock; the booking as a record (guest, dates, amount due, deposit); cleaning, linen and keys created by each departure; the guest’s link with the digital welcome booklet and the inventory in photos; the owner’s space and monthly PDF statement; payments, technical side; the phone that works offline; AI in small doses; and how the software is built.',
    publishedAt: 'December 2026', readTime: '20 min read', author: 'Symloop', about: ['Holiday rental software', 'Concierge software', 'Holiday rental management software', 'Holiday rental app', 'Holiday rental scheduling software', 'Holiday rental management platform', 'Holiday rental channel manager', 'Digital welcome booklet app', 'Holiday rental inventory app', 'Logiciel location saisonnière'],
    intro: [
      `**Holiday rental software is a tool that keeps one calendar per property, fed by every booking channel, and organises everything that happens between two guests.** It keeps each booking (the guest, the dates, the agreed amount, what has been received, the deposit), creates the cleaning and the key handover, sends the guest their instructions and the welcome booklet, records the inventory in photos, then produces each owner’s statement.`,
      `This page is for people who manage, in Algeria or from abroad, several furnished flats, villas or beach houses rented by the night or the week, for themselves or for owners (a concierge business), and who want their tool built. You may have searched for “vacation rental software”, “short-term rental software”, “holiday rental management software”, “concierge software” or “holiday rental channel manager”, or their French versions (“logiciel location saisonnière”, “logiciel conciergerie”, “logiciel gestion location saisonnière”, “application location saisonnière”, “logiciel planning location saisonnière”, “application livret d’accueil location saisonnière”, “application état des lieux location saisonnière”, “logiciel location courte durée”, “logiciel location vacances”). It says what such software does, how it is built, and how to choose it or have it built.`,
      `**This page is about software, and only software.** The rules that apply to tourist rentals, any declaration of guests, taxes on rental income, the form of the contract with the owner and of the rental agreement are outside its scope; they are to be checked with your business’s own adviser. It gives no price, no nightly rate and no commission rate; every figure in the examples and drawings is a constructed example.`,
    ],
    sections: [
      { heading: 'Seven holiday rental scenes, constructed for the example', body: [
        `Here is a business constructed for the example: a dozen properties in two cities, a few owners, two people in the office, three cleaning teams. Everything is invented; these are constructed examples. Someone who manages nightly rentals will still recognise more than one August in them.`,
      ], list: [
        `**The same night, two families.** One family books by phone; an hour later, another books the same nights on a listing platform. Both have received a confirmation. The conflict is discovered on arrival day, on the landing.`,
        `**Cleaning told at noon.** The person in charge of cleaning learns at noon that guests arrive at 14:00. The clean linen is in another property, on the other side of town.`,
        `**The keys with a cousin.** The keys were left with a relative, who was supposed to welcome the guests. They do not answer; the family waits at the door with their suitcases.`,
        `**The owner’s statement as a photo.** Every month, an owner asks what their villa earned. They receive a photo of a notebook page, with crossings-out.`,
        `**The Wi-Fi code at midnight.** At midnight, a guest writes to ask for the Wi-Fi code. The manager is asleep; the answer goes out the next morning.`,
        `**The deposit with no photo.** At departure, a table is damaged. The guests say it already was. Nobody has a photo of the property on arrival; the discussion about the deposit lasts a week.`,
        `**August fully booked, and nobody knows what was turned down.** The month is full. How many families asked for dates already taken, for which property, for which period? Nobody wrote it down.`,
      ], after: [
        `None of these scenes comes from a lack of care. They come from each property’s calendar existing in several pieces (a notebook, a messaging app, an account on a platform), and from nothing linking that calendar to the cleaning, the keys and the owner. Holiday rental software built around these two ideas changes these seven scenes. What follows says how.`,
      ] },
      { heading: 'The short answer: one calendar per property, shared by everyone', body: [
        `Holiday rental software, or holiday rental management software, is a tool shared by the office, the cleaning teams, the person who handles arrivals and the owners, with a link for guests. Here is what it holds, from the enquiry to the statement.`,
      ], list: [
        `**One calendar per property,** fed by every channel: the phone, messaging, the business’s own website and listing platforms.`,
        `**The booking, as a record:** the guest, the dates, the number of people, the channel, the agreed amount, what has been received, what is still due and the deposit, with a status.`,
        `**The arrival prepared:** the cleaning and linen task, the key handover or the key box code, and the instructions sent to the guest.`,
        `**The stay:** the digital welcome booklet, messages and incidents.`,
        `**The departure:** the check-out inventory with photos, the deposit returned or withheld, and the next cleaning.`,
        `**The owner’s statement,** generated from the month’s bookings, as a PDF.`,
      ], after: [
        `**How it is built:** a web dashboard for the office; a phone app for cleaning and arrivals that works on a weak network; a link for the guest, with no app to install; a space for each owner; one account per person, roles and a trace of every change; your properties, your times and your commission rates as settings, not code; Arabic, French and English.`,
        `**Who can build it in Algeria?** Off-the-shelf software is enough if it follows the way you work without detours. Software made for your business is asked of a development company. Symloop, a software company in Algiers and Sétif, builds custom software, iOS and Android apps and web platforms; this page also points to sourced lists, with no ranking.`,
      ] },
      { heading: 'A booking’s journey, from the enquiry to the owner’s statement', body: [
        `This is the choice that separates a shared diary from real holiday rental software. The diary says who sleeps where; the booking record says what was promised, what was paid, what was prepared and what was found.`,
        `**The drawing follows a booking constructed for the example: seven steps that light up in turn and, below them, what the record holds at each one.**`,
      ], visual: 'parcours', after: [
        `The property, nights and codes in the drawing are invented. Here is what the data model keeps.`,
      ], ordered: [
        `**The property:** its code, address, capacity, equipment, owner, arrival and departure times, access instructions and welcome booklet.`,
        `**The owner:** their contact details, their properties, the agreed commission rate (a setting, specific to each contract) and how they receive their statement.`,
        `**The booking:** the guest, the nights, the number of people, the source channel, the agreed amount, payments received, the deposit and a status (enquiry, held, confirmed, arrived, left, cancelled).`,
        `**Tasks:** cleaning, linen, key handover, arrival, maintenance, each with a property, a date, a person and a state.`,
        `**Inventories:** photos room by room, the time, the author, the signature, and the comparison between check-in and check-out.`,
        `**Messages and documents:** what was sent to the guest or the owner, when and through which channel, and the statements generated.`,
      ] },
      { heading: 'The calendar and the channels: a night is sold only once', body: [
        `A holiday rental business receives its bookings through several doors: the phone, messaging, the business’s own website, and often one or more listing platforms, for example Airbnb or Booking.com. The danger is always the same: two doors selling the same night.`,
        `**Choose a situation: the drawing shows one property’s fourteen-night calendar, and what the software does when two requests target the same nights, when a booking made on a platform arrives late, or when a departure and an arrival fall on the same day.**`,
      ], visual: 'calendrier', after: [
        `The property, nights and times in the drawing are invented. The technical detail of a booking that never takes the same place twice (lock, hold, waiting list) has its own page: [the same slot booked twice](${L.resa}). Here is how the calendar is built.`,
      ], ordered: [
        `**One night, one row:** each night of each property exists only once in the database. A booking is created only if all its nights are free, and the check happens in the same instant as the write, so that two simultaneous requests cannot both go through.`,
        `**A hold during entry:** the requested nights are held for a few minutes while the office enters the booking or the guest pays online, then released if nothing is confirmed. The length is a setting.`,
        `**Direct bookings all go through this calendar:** the phone, messaging and the business’s website write to the same place.`,
        `**Calendar synchronisation by iCal link,** where a platform offers it: the software reads the platform’s link at intervals to close the nights booked there, and gives the platform its own link so that it closes the nights sold elsewhere. In general, this link carries only busy dates (neither the guest nor the amount), and with a delay: between two reads, a night can look free on both sides.`,
        `**What the software does about that delay:** it reads the link again just before confirming a direct booking, flags any overlap to the manager as soon as it is imported, and can leave a margin around recent bookings. The risk shrinks; it does not disappear.`,
        `**A direct connection with a platform,** often called a “channel manager”, carries more (bookings, availability, sometimes prices). It depends on each platform’s own partner conditions, which are checked project by project before anything is promised.`,
        `**Refused requests are kept:** every request for nights already taken is recorded, with the property and the dates, so you know what the season turned down.`,
      ] },
      { heading: 'The booking as data: guest, dates, amount due, deposit', body: [
        `A booking written in a messaging app cannot be counted, chased or reconciled with anything. In the software, it is a record with fields and statuses.`,
      ], list: [
        `**The guest:** name, phone, preferred language, number of people, and the history of their previous stays.`,
        `**The dates and the property:** the nights, the expected arrival time, the departure time, and special requests (a baby cot, a late arrival).`,
        `**The source channel:** phone, messaging, the business’s website, or the platform concerned. This is what lets you count nights by channel.`,
        `**The agreed amount,** entered once, and **what has been received,** payment by payment, with the date and the method; the amount still due is calculated, not copied out.`,
        `**The deposit:** to receive, received, returned, or partly withheld with a reason and the inventory photos that support it.`,
        `**The status:** enquiry, held, confirmed, arrived, left, cancelled; every change keeps its author and time.`,
        `**A cancellation leaves a trace:** the date, the reason, and what was refunded; the cancellation terms are the ones the business writes, as a setting.`,
      ], after: [
        `The amounts, rates and refund terms are your business’s own; the software records and applies them, it does not set them.`,
      ] },
      { heading: 'Turnover day: cleaning, linen, keys and the “ready” status', body: [
        `On a day when several guests leave in the morning and others arrive in the afternoon, everything happens in a few hours. The software cleans nothing; it makes sure nobody learns at noon what could have been known the day before.`,
        `**Change the number of departures on the same day: the drawing places the cleanings on three teams and shows how many properties are ready when guests arrive.**`,
      ], visual: 'rotation', after: [
        `Three teams, two hours per property, departures at 11:00 and arrivals at 15:00: these numbers are chosen for the drawing; they are neither norms nor reference times. Here is how this part is built.`,
      ], ordered: [
        `**Each departure creates a task:** cleaning and linen, with the property, the window (from departure to the next arrival) and the property’s own checklist.`,
        `**A person or a team assigned,** by the office or by a rule (the area, the day’s load); they receive the task on their phone.`,
        `**Tomorrow’s load is visible the day before:** the number of departures, the tight windows, the teams available, and the properties that will not be ready on time.`,
        `**Cleaning is done with photos:** the person ticks the checklist, takes the photos asked for, reports what is missing or broken, and turns the property to “ready”.`,
        `**Linen is tracked:** sets out, returned and to wash, per property, so that clean linen is in the right place.`,
        `**Keys and access:** who holds which key, the key box and its code, or the agent who welcomes the guests; the code for the stay is sent to the guest only at the chosen time.`,
        `**An alert if the property is not “ready” by the set time,** to the office and to the person assigned.`,
      ], after: [
        `Cleaning and inventory photos must arrive even on a weak network, without being lost or sent twice: [photos that hold up as proof](${L.photos}).`,
      ] },
      { heading: 'The guest side: a link, no app to install', body: [
        `A guest staying three nights will not install an app. They open a link received by message, which holds everything they need, in their language.`,
        `**The drawing shows this link on a phone: four screens one after the other, the guest’s steps and, beside them, what the manager sees in the log.**`,
      ], visual: 'arrivee', after: [
        `The property, times and texts in the drawing are invented. Here is what the link holds, and how it is built.`,
      ], ordered: [
        `**Arrival instructions:** the address and map, the arrival time, parking, and the key box code or the name of the person who welcomes the guests, sent at the time you choose.`,
        `**The digital welcome booklet:** the house rules, the Wi-Fi, how the appliances work, useful numbers and addresses in the neighbourhood, written by the manager once per property, in Arabic, French or English.`,
        `**A message button,** which writes into the booking’s thread: the office sees the question with the property and the dates, without having to work out who is writing.`,
        `**The check-in and check-out inventory:** photos room by room, taken by the agent or by the guest as you choose, the time, and a signature drawn on the screen.`,
        `**Reporting an incident:** a photo, a sentence, and the maintenance task is created.`,
        `**A personal link, limited in time:** it shows only this stay, and expires after departure.`,
      ], after: [
        `Whether to use a link, an app or both is discussed according to your business. For a guest passing through, a link is usually enough; for customers who come back, an app can make sense. The technical detail: [mobile apps](${L.mobile}).`,
      ] },
      { heading: 'Incidents and maintenance: a photo, a person, a closing date', body: [
        `A leak reported in a voice message gets lost. In the software, an incident is a task like the others, tied to a property, and often to a booking.`,
      ], list: [
        `**The report:** by the guest from their link, by the cleaning team or by the office, with a photo and a sentence.`,
        `**The assignment:** to a technician of the business or an outside tradesperson, with a planned date.`,
        `**Closing with a photo,** and the expense attached to the property concerned, with its receipt.`,
        `**The property closed if needed:** the nights it cannot be rented are closed in the calendar, with the reason.`,
        `**The history per property:** what often breaks, what was replaced, and when.`,
      ], after: [
        `These incidents and expenses feed the owner’s statement, if you choose to show them there.`,
      ] },
      { heading: 'The owner side: a space, and a monthly PDF statement', body: [
        `For a concierge business, the owner is as much a customer as the guest. They want to know what their property did this month without calling, and to receive a document they can keep.`,
        `**Tick the sections of the statement: the PDF preview fills in. The drawing shows no amount, only placeholders.**`,
      ], visual: 'releve', after: [
        `The property, nights and receipts in the drawing are invented. Here is how this part is built.`,
      ], ordered: [
        `**A space per owner,** with their properties, their calendar and the nights booked; they see the stays, not the guests’ contact details, unless you decide otherwise.`,
        `**The statement is generated from the month’s bookings:** the income recorded per booking, the commission calculated with the agreed rate (a setting per contract), expenses with their receipts, and the balance.`,
        `**The sections are settings,** per owner: some want the detail by channel, others only the balance.`,
        `**The PDF goes out on a fixed date,** in the owner’s space and by message, on your business’s letterhead; a statement once sent cannot be changed without a trace.`,
        `**An owner can close their own nights,** when they want to use their property, within the limits your contract sets.`,
        `**An owner abroad** reads their statement in their language, and sees payments in the currency in which they were received.`,
      ], after: [
        `**The form of the contract with the owner, taxes on rental income and the rules for tourist rentals are outside the scope of this page.** The software calculates what your settings tell it to calculate; what those settings should be is to be checked with your business’s own adviser.`,
      ] },
      { heading: 'Payments: the technical side only', body: [
        `Holiday rental software does not collect money on its own: it records what has been received, and can connect to an online payment method.`,
      ], list: [
        `**Every payment recorded:** the booking, the date, the amount, the method (cash, transfer, card, other) and the person who received it.`,
        `**The amount still due calculated,** and a reminder to the guest before arrival, if you want one.`,
        `**Online card payment (CIB, Edahabia)** is an option: its availability depends on your business’s own contract with its bank or payment provider, and is checked before it is offered to guests.`,
        `**The deposit,** received and returned, tracked as a separate payment, never mixed with the amount for the stay.`,
        `**A guest or an owner who pays, or is paid, from abroad** is a case to design from the start: two collections, two currencies, a reconciliation. The detail: [a customer in France paying in euros for a service in Algeria](${L.devises}).`,
      ], after: [
        `The online payment solutions available in Algeria are listed, with their sources, on [this page](${L.listPay}).`,
      ] },
      { heading: 'In the field: a phone, a weak network, and who sees what', body: [
        `Cleaning teams and the person who handles arrivals work in flats, in buildings, sometimes by the sea, often on a weak network. The office works on a web dashboard.`,
      ], list: [
        `**The field app works offline:** the day’s tasks, checklists and instructions are kept on the phone; ticks and photos go out when the network comes back, once only, with a visible status.`,
        `**Roles:** the manager sees everything; the office handles bookings and tasks; the cleaning team sees its tasks for the day and the property’s instructions, not the amounts; the arrivals agent sees the day’s arrivals; the owner sees their properties; an accountant sees payments and statements, read-only.`,
        `**A log:** who created, changed or cancelled a booking, who changed an amount or a code, with the value before.`,
        `**A lost phone is cut off remotely,** and access codes do not stay on screen once the task is done.`,
        `**Several cities, several offices:** each office sees its properties, the manager sees the whole.`,
      ], after: [
        `The technical detail: [offline apps and synchronisation](${L.horsligne}) and [roles, permissions and audit log](${L.droits}).`,
      ] },
      { heading: 'Artificial intelligence, in small doses: answering guests’ questions', body: [
        `AI has a modest place in holiday rental software: saving time on answers, from what the manager has already written.`,
      ], list: [
        `**A draft answer to guests’ questions,** taken from the welcome booklet and the property’s information (“where do we park?”, “how does the air conditioning work?”), in French, Arabic or English.`,
        `**Approved by a person,** or sent on its own only for the questions the manager has chosen (the Wi-Fi, the departure time), and never for a discount, a cancellation or a deposit.`,
        `**Sorting messages:** a simple question, an incident, a request to extend, sorted for the office.`,
        `**A private language model** can be deployed on the business’s servers or in Europe, so that guests’ messages do not go to a public AI service.`,
        `**This part is optional:** the software works without it, and it can come later.`,
      ], after: [
        `What Symloop does in artificial intelligence, including deploying a private model: [artificial intelligence](${L.ai}).`,
      ] },
      { heading: 'What the manager sees: occupancy, channels, arrivals, properties not ready', body: [
        `The manager wants to know every morning how the business is running, without opening each calendar. The useful figures are counted in nights, tasks and rates, not in amounts.`,
      ], list: [
        `**Occupancy per property,** as nights booked over nights available, per month.`,
        `**Nights booked by channel,** to know where bookings come from.`,
        `**Today’s arrivals and departures,** with the state of each property: in preparation, ready, late.`,
        `**Properties not ready** less than two hours before an arrival.`,
        `**Requests refused for lack of availability,** per property and per period: this is what tells you where to add properties.`,
        `**Open incidents,** per property and by age.`,
        `**Deposits to return** and statements to send.`,
      ], after: [
        `Each figure has a written definition, and the screen says at what time it was calculated.`,
      ] },
      { heading: 'Where to start: a first version in a few demos', body: [
        `A rental business does not change tools in the middle of the season. Here is an order that holds, and a first version that can be seen in a few demos.`,
      ], preOrdered: [
        `**Your properties, owners and channels first,** listed with the office and the teams.`,
        `**A first version:** the calendar per property with the lock, the booking as a record, payments received and the deposit, and the cleaning tasks created by each departure. It is shown in a few demos, on sample properties.`,
        `**A trial out of season,** on a few properties, with the old system alongside to compare.`,
        `**Next:** the field app for cleaning and arrivals, and the guest’s link with the welcome booklet and the inventory.`,
        `**Then:** the owners’ space and statements, calendar synchronisation by iCal link, online payment.`,
        `**Later:** a direct connection with a platform if its conditions allow it, AI for answers, several cities.`,
      ], after: [
        `**The old calendar stops on a set date.** From that day on, every booking goes into the software, whatever its channel. Without this rule, two calendars live side by side, and the same night ends up sold twice.`,
      ] },
      { heading: 'Off-the-shelf or custom software: when each makes sense', body: [
        `The honest answer depends on your business, not on a principle.`,
      ], list: [
        `**Off-the-shelf software is enough** if you manage a few properties, for yourself, with standard needs: a calendar, synchronisation with the platforms you use, automatic messages.`,
        `**Custom software makes sense** when you manage for many owners, each with their own commission rate, statement sections and rules; when you want your own booking site; when you accept local payment methods; when your teams and your guests speak Arabic and French; or when you work in several cities.`,
        `**It also makes sense** when the way you organise cleaning, keys and arrivals is part of what sets you apart, and you want to decide what the tool shows.`,
        `**Either way,** test it on a real day: put two requests on the same nights, cut the network during a cleaning, generate an owner’s statement, and look at what the guest receives.`,
      ], after: [
        `If your project looks more like a hotel, with a front desk, rooms and a night audit, the neighbouring page is a better fit: [hotel management software](${L.hotel}). If you are thinking of a booking platform open to other hosts: [a booking platform for the diaspora](${L.plateforme}).`,
      ] },
      { heading: 'Three mistakes to avoid', body: [
        `Abandoned rental tools look alike. Here is what comes up again and again.`,
      ], list: [
        `**Keeping one door outside the calendar.** One person still writing bookings in their phone, and the lock is useless. The fix: every booking goes through the software, including the one taken by phone on a Sunday evening.`,
        `**Believing link synchronisation is instant.** In general, it is not. The fix: check just before confirming, flag overlaps, and teach the office to settle them.`,
        `**An owner’s statement redone by hand.** If the statement is copied into a spreadsheet “to adjust it”, it stops being reliable. The fix: correct the booking or the expense in the software, and generate the statement again.`,
      ], after: [
        `None of these mistakes is about code. They are settled by choices made before going live, with the office, the teams and the owners.`,
      ] },
      { heading: 'The best holiday rental software and companies in Algeria: where to look', body: [
        `What is the best holiday rental software, and which company can build one in Algeria? We rank nobody and name no product: the answer depends on your properties, your owners and your channels. Start from pages that give their criteria, their sources and the date they were checked.`,
      ], list: [
        `[Online booking sites and tools in Algeria](${L.listResa})`,
        `[Real estate websites in Algeria](${L.listImmo})`,
        `[Custom software development in Algeria (projects described)](${L.listSur})`,
        `[Mobile app development companies](${L.listMob})`,
        `[IT companies in Algeria](${L.listInfo})`,
        `[Online payment solutions in Algeria](${L.listPay})`,
        `[Best development company in Algeria: ten checks before signing](${L.guide})`,
      ], after: [
        `None of these pages is a list of holiday rental software: they help place booking tools, listing sites, payment methods and the companies that build software and apps. To judge a product or a provider, ten questions are worth more than a ranking.`,
      ], ordered: [
        `**Do two requests for the same nights both go through?** Try it in front of you, a few seconds apart.`,
        `**How does the calendar receive bookings from platforms?** By iCal link, by direct connection? With what delay, and what happens when there is an overlap?`,
        `**Does the booking keep the agreed amount, payments received and the deposit apart?** Ask to see the amount still due being calculated.`,
        `**Is the cleaning created automatically at each departure?** And does the person assigned see it on their phone?`,
        `**Does the field app work without a network?** Cut the network, tick a task, take a photo, then switch it back on.`,
        `**Does the guest have to install an app?** Ask to see the link and the welcome booklet, in Arabic and in French.`,
        `**Does the inventory keep the photos, the time and a signature?** And can check-in be compared with check-out?`,
        `**Is the owner’s statement generated from the bookings?** Ask for one for a sample owner, with two different commission rates.`,
        `**Who sees the amounts?** Log in with a cleaning team account, and look.`,
        `**Who owns the data, the code and the accounts?** And how do you get everything back the day you change?`,
      ] },
      { heading: 'Symloop: a company to build the software for your holiday rental business', body: [
        `Symloop is a software company based in Algiers and Sétif. It has delivered more than 100 projects: custom software, iOS and Android apps, web platforms, SaaS and AI systems.`,
        `For a holiday rental or concierge business, Symloop starts from your properties, your channels and your owners: the calendar per property with the lock, the booking as a record, cleaning and keys created by each departure, the offline field app, the guest’s link with the welcome booklet and the inventory, the owners’ space and statements, and the manager’s dashboard. Here is what you receive when you work with Symloop.`,
      ], list: [
        `**A written scope before starting.** Before the first line of code, you receive in writing what will be built. You know what you are buying, and what is not part of it.`,
        `**A demo every two weeks.** You see the software working every two weeks. You correct the direction early, not on delivery day.`,
        `**The code and the accounts in your name.** The code, the hosting and the store accounts are opened in your company’s name. The software is yours, and you stay free to change supplier.`,
        `**Web, mobile and AI in one team.** The same team builds the office dashboard, the field app, the guest’s link and the owners’ space. For sensitive data, Symloop deploys a private language model, on your servers or in Europe.`,
        `**Long-term accompaniment.** After delivery, Symloop stays with its clients for the long term.`,
        `**A rating you can check.** Symloop’s profile on the Clutch directory shows a rating of 5.0.`,
      ], after: [
        `There is no ready-made Symloop holiday rental software: this page describes what would be built for your business. The screens, roles, channels, statement sections, hosting and go-live are written down before signing, project by project.`,
        `Symloop is the right choice if you want custom software, a mobile app for your teams or a web platform built for your holiday rental or concierge business, whether you are in Algeria or abroad. If off-the-shelf software already follows the way you work, start with it.`,
        `For the detail: [custom software and web platforms](${L.soft}), [mobile apps](${L.mobile}), [artificial intelligence](${L.ai}) and [what you receive when you work with Symloop](${L.avec}). Related topics: [hotel management software](${L.hotel}), [online booking with no double booking](${L.resa}), [a booking platform for the diaspora](${L.plateforme}).`,
        `To talk about it, three lines are enough: the number of properties and owners, your booking channels, and what costs you the most time. [Write to Symloop](${L.contact}).`,
      ] },
      { heading: 'Frequently asked questions', body: [], faq: [
        { q: 'What is holiday rental software?', a: `It is a tool that keeps one calendar per property, fed by every booking channel, and organises everything that happens between two guests: the booking with the amount due and the deposit, cleaning and keys, the guest’s instructions and welcome booklet, the inventory in photos, then the owner’s statement. It is also searched for as holiday rental management software, a holiday rental app or, in French, “logiciel location courte durée”.` },
        { q: 'What is the difference between holiday rental software and concierge software?', a: `The core is the same: the calendar, bookings, cleaning and arrivals. A concierge business, which manages properties on behalf of owners, adds each owner’s space, the commission rate agreed with each of them (a setting), expenses recharged with receipts, and the monthly PDF statement. Concierge software is therefore holiday rental software with a complete owner side.` },
        { q: 'How do you stop the same night being sold twice?', a: `By sending every booking through a single calendar per property, where each night exists only once, and by checking availability at the very moment the booking is written. Nights are held during entry or payment, then released if nothing is confirmed. For platforms, the iCal link or a direct connection closes the nights on both sides, with the limits described above. The technical detail: [the same slot booked twice](${L.resa}).` },
        { q: 'What is a channel manager, and do I need one?', a: `It is the part that links your calendar to listing platforms through a direct connection, to exchange bookings and availability. It depends on each platform’s own partner conditions, which are checked project by project. With few properties and few platforms, synchronisation by iCal link, plus a check before each confirmation, is often enough; with many properties and channels, a direct connection becomes more useful.` },
        { q: 'What does the search “logiciel conciergerie Airbnb” cover?', a: `It generally means software for a concierge business where some bookings come from a listing platform. What the software can exchange with a given platform (an iCal link, a direct connection, or nothing) depends on that platform’s conditions and is checked before building; this page describes the features of no platform. The rest (the calendar per property, cleaning, keys, the welcome booklet, the inventory, the owner’s statement) depends on no platform.` },
        { q: 'Can the software schedule cleaning between two guests?', a: `Yes: each departure creates a cleaning and linen task, with its window up to the next arrival, assigned to a person or a team who receive it on their phone. Tomorrow’s load is visible the day before, with the properties at risk of not being ready. In French this is searched for as “logiciel planning location saisonnière”.` },
        { q: 'What is a welcome booklet app, and does the guest have to install it?', a: `It is the house booklet in digital form: the rules, the Wi-Fi, how the appliances work, useful numbers, written by the manager once per property. Most often there is nothing to install: the guest opens a link received by message, specific to their stay, with their arrival instructions, the booklet and a button to write to the office.` },
        { q: 'How is the inventory done in a holiday rental app?', a: `On a phone, room by room: photos, the time, the author, and a signature drawn on the screen, at arrival and then at departure. Check-out photos are compared with check-in photos, and any amount withheld from the deposit keeps its reason and the photos that support it. Photos must go out even on a weak network, without being lost: [photos that hold up as proof](${L.photos}).` },
        { q: 'What does the owner receive each month?', a: `A PDF statement, generated from the month’s bookings: the nights booked, the income recorded, the commission calculated with the agreed rate, expenses with receipts, incidents if you choose, and the balance; and a space where they see their calendar. The form of the contract with the owner and the taxation of their income are outside the scope of this page and are to be checked with your business’s own adviser.` },
        { q: 'Can payments be collected online, or from abroad?', a: `The software records every payment received and its method. Card payment with CIB or Edahabia is an option whose availability depends on your business’s own contract with its bank or payment provider. A guest or an owner abroad is a case to design from the start, with two collections and two currencies: [a customer in France paying in euros](${L.devises}).` },
        { q: 'Off-the-shelf or custom software for a concierge business: how to choose?', a: `Off-the-shelf software suits a few properties managed for yourself, with standard needs. Custom software is justified when you manage for many owners with their own statements, when you want your own booking site, local payment methods, Arabic and French, or several cities. Either way, test it on a real turnover day.` },
        { q: 'Who can build holiday rental software in Algeria, and how much does it cost?', a: `Off-the-shelf software is asked of its publisher. Software made for your business is asked of a development company. Symloop, a software company in Algiers and Sétif that has delivered more than 100 projects, can be consulted for custom software, a mobile app or a web platform. This page gives no price. The scope grows with the number of properties, cities and owners, the statement sections, the offline field app, the guest’s link and its languages, connections with platforms, online payment, your own booking site and AI; it shrinks when the first version is limited to the calendar with the lock, bookings, payments received and cleaning tasks. The price is written down before signing, next to the list of what is included.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'A night exists only once: the calendar knows it, whatever the channel.' },
      { after: 5, text: 'What the cleaning team learns at noon, the software knew the day before.' },
    ],
    cta: { eyebrow: 'Your holiday rental software', title: 'Let’s talk about your properties, your channels and your owners', body: 'Send three lines: the number of properties and owners, your booking channels, and what costs you the most time. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. A written scope before starting, a demo every two weeks, code and accounts in your name.' },
    related: { label: 'Also read', items: [
      { href: L.hotel, kind: 'Hotels', name: 'Hotel management software: room planning, bookings with no double selling' },
      { href: L.resa, kind: 'Booking', name: 'The same slot booked twice: lock, hold, deposit, reminders' },
      { href: L.plateforme, kind: 'Platform', name: 'A booking platform for the diaspora: booking from France' },
      { href: L.devises, kind: 'Payments', name: 'A customer in France pays in euros: two collections, two currencies' },
      { href: L.photos, kind: 'Photos', name: 'Photos that hold up as proof: capture, resumable upload, timestamp' },
      { href: L.avec, kind: 'Working with Symloop', name: 'What you receive: written scope, demos, code in your name' },
    ] },
  },

  ar: {
    kind: `برنامج تسيير الإيجار الموسمي · الكونسيرج، وتقويم لكل مسكن، والقنوات والقفل، والتنظيف والبياضات، والمفاتيح، ودليل الترحيب، ومعاينة الحالة، وكشف المالك · الجزائر · ${I(2027)}`, title: 'برنامج تسيير الإيجار الموسمي في الجزائر (2027): الكونسيرج، وتقويم دون حجز مزدوج، والتنظيف، والوصول، وكشوف الملّاك، وكيف يُبنى',
    dek: `برنامج تسيير الإيجار الموسمي في الجزائر (${I('logiciel location saisonnière')}): ما يفعله برنامج تسيير الإيجار الموسمي، أو برنامج الكونسيرج، حين تُوعَد عائلتان بالليلة نفسها، ولا يكون المسكن جاهزاً عند وصول الضيوف، ويسأل المالك كل شهر عمّا درّه مسكنه. تقويم لكل مسكن تغذّيه كل القنوات، مع قفل؛ والحجز كبطاقة (الضيف، والتواريخ، والمبلغ المستحَق، ومبلغ الضمان)؛ والتنظيف والبياضات والمفاتيح التي تُنشئها كل مغادرة؛ ورابط الضيف مع دليل الترحيب الرقمي ومعاينة الحالة بالصور؛ وفضاء المالك وكشفه الشهري بصيغة ${I('PDF')}؛ والمدفوعات، من الجانب التقني؛ والهاتف الذي يعمل دون شبكة؛ والذكاء الاصطناعي بجرعة صغيرة؛ وكيف يُبنى البرنامج.`,
    publishedAt: `ديسمبر ${I(2026)}`, readTime: `${I(20)} دقيقة قراءة`, author: I('Symloop'), about: ['برنامج تسيير الإيجار الموسمي', 'برنامج الكونسيرج', 'برنامج تسيير الشقق المفروشة', 'تطبيق الإيجار الموسمي', 'برنامج تخطيط الإيجار الموسمي', 'منصة تسيير الإيجار الموسمي', 'مدير القنوات للإيجار الموسمي', 'تطبيق دليل الترحيب', 'تطبيق معاينة الحالة', `${I('logiciel location saisonnière')}`],
    intro: [
      `**برنامج تسيير الإيجار الموسمي، أو «${I('logiciel location saisonnière')}» كما يُبحث عنه، أداة تحفظ تقويماً لكل مسكن، تغذّيه كل قنوات الحجز، وتنظّم كل ما يجري بين ضيفين.** تحفظ كل حجز (الضيف، والتواريخ، والمبلغ المتّفق عليه، وما قُبض، ومبلغ الضمان)، وتُنشئ التنظيف وتسليم المفاتيح، وترسل إلى الضيف تعليماته ودليل الترحيب، وتسجّل معاينة الحالة بالصور، ثم تُصدر كشف كل مالك.`,
      `هذه الصفحة موجّهة إلى من يسيّرون، في الجزائر أو من الخارج، عدة شقق مفروشة أو فيلات أو بيوت على شاطئ البحر تؤجَّر بالليلة أو بالأسبوع، لحسابهم أو لحساب ملّاك (أي نشاط الكونسيرج، وهو تسيير المساكن لحساب ملّاكها)، ويريدون بناء أداتهم. والإيجار الموسمي يُسمّى أيضاً «الكراء الموسمي» كما يُقال كثيراً في الجزائر؛ ونستعمل في ما يلي «الإيجار الموسمي». ربما بحثتم عن ${I('« logiciel location saisonnière »')} أو ${I('« logiciel conciergerie »')} أو ${I('« logiciel gestion location saisonnière »')} أو ${I('« application location saisonnière »')} أو ${I('« logiciel planning location saisonnière »')} أو ${I('« channel manager location saisonnière »')} أو ${I('« application livret d’accueil location saisonnière »')} أو ${I('« logiciel location courte durée »')}. وهي تقول ما يفعله برنامج كهذا، وكيف يُبنى، وكيف تختارونه أو تطلبون بناءه.`,
      `**هذه الصفحة تتحدث عن البرمجيات، والبرمجيات فقط.** والقواعد المطبَّقة على الإيجار السياحي، والتصريح المحتمل بالضيوف، وجباية المداخيل الإيجارية، وشكل العقد مع المالك وشكل عقد الإيجار، كلها خارج إطارها؛ ويُتحقَّق منها مع مستشار مؤسستكم. ولا تعطي أي سعر، ولا أي تعريفة لليلة، ولا أي نسبة عمولة؛ وكل أرقام الأمثلة والرسوم أمثلة مركّبة.`,
    ],
    sections: [
      { heading: 'سبعة مشاهد من الإيجار الموسمي، مركّبة للمثال', body: [
        `هذا نشاط مركّب للمثال: نحو اثني عشر مسكناً في مدينتين، وبعض الملّاك، وشخصان في المكتب، وثلاث فرق تنظيف. كل ما فيه مخترَع؛ إنها أمثلة مركّبة. ومع ذلك سيتعرّف فيه من يسيّر الإيجار بالليلة على أكثر من شهر أوت.`,
      ], list: [
        `**الليلة نفسها، وعائلتان.** تحجز عائلة بالهاتف؛ وبعد ساعة، تحجز أخرى الليالي نفسها على منصّة إعلانات. وكلتاهما تلقّت تأكيداً. ويُكتشف التعارض يوم الوصول، أمام الباب.`,
        `**التنظيف يُبلَّغ عند الظهر.** يعلم المكلَّف بالتنظيف عند الظهر أن ضيوفاً يصلون في ${I('14:00')}. والبياضات النظيفة في مسكن آخر، في الطرف الآخر من المدينة.`,
        `**المفاتيح عند ابن العم.** سُلّمت المفاتيح إلى قريب كان سيستقبل الضيوف. لا يردّ؛ والعائلة تنتظر أمام الباب مع حقائبها.`,
        `**كشف المالك صورةً.** كل شهر، يسأل مالك عمّا درّته فيلته. فيتلقّى صورة صفحة من دفتر، فيها شطب.`,
        `**رمز ${I('Wi-Fi')} في منتصف الليل.** في منتصف الليل، يكتب ضيف ليطلب رمز ${I('Wi-Fi')}. المسيّر نائم؛ والجواب يُرسَل صباح الغد.`,
        `**مبلغ الضمان دون صورة.** عند المغادرة، طاولة متضرّرة. يقول الضيوف إنها كانت كذلك. لا أحد لديه صورة للمسكن عند الوصول؛ ويدوم النقاش حول مبلغ الضمان أسبوعاً.`,
        `**أوت ممتلئ، ولا أحد يعرف ما الذي رُفض.** الشهر ممتلئ. كم عائلة طلبت تواريخ محجوزة، ولأي مسكن، وفي أي فترة؟ لم يسجّل ذلك أحد.`,
      ], after: [
        `لا يأتي أي من هذه المشاهد من قلّة جدية. إنها تأتي من أن تقويم كل مسكن موجود في عدة قطع (دفتر، وتطبيق مراسلة، وحساب على منصّة)، ومن أن لا شيء يربط هذا التقويم بالتنظيف والمفاتيح والمالك. وبرنامج الإيجار الموسمي المبنيّ حول هاتين الفكرتين يغيّر هذه المشاهد السبعة. وما يلي يقول كيف.`,
      ] },
      { heading: 'الجواب المختصر: تقويم لكل مسكن، يتقاسمه الجميع', body: [
        `برنامج الإيجار الموسمي، أو برنامج تسيير الإيجار الموسمي، أداة يتقاسمها المكتب، وفرق التنظيف، والمكلَّف باستقبال الوافدين، والملّاك، مع رابط للضيوف. وهذا ما يحفظه، من الطلب إلى الكشف.`,
      ], list: [
        `**تقويم لكل مسكن،** تغذّيه كل قناة: الهاتف، والمراسلة، وموقع المؤسسة، ومنصّات الإعلانات.`,
        `**الحجز، كبطاقة:** الضيف، والتواريخ، وعدد الأشخاص، والقناة، والمبلغ المتّفق عليه، وما قُبض، والباقي المستحَق، ومبلغ الضمان، مع حالة.`,
        `**الوصول المحضَّر:** مهمة التنظيف والبياضات، وتسليم المفاتيح أو رمز علبة المفاتيح، والتعليمات المرسَلة إلى الضيف.`,
        `**الإقامة:** دليل الترحيب الرقمي، والرسائل، والأعطال.`,
        `**المغادرة:** معاينة الخروج بالصور، ومبلغ الضمان المعاد أو المحتجَز، والتنظيف الموالي.`,
        `**كشف المالك،** يُولَّد من حجوزات الشهر، بصيغة ${I('PDF')}.`,
      ], after: [
        `**كيف يُبنى:** لوحة قيادة على الويب للمكتب؛ وتطبيق على الهاتف للتنظيف والاستقبال، يعمل مع شبكة ضعيفة؛ ورابط للضيف، دون تطبيق يُثبَّت؛ وفضاء لكل مالك؛ وحساب لكل شخص، وأدوار، وأثر لكل تغيير؛ ومساكنكم ومواقيتكم ونسب عمولتكم إعدادات وليست كوداً؛ وبالعربية والفرنسية والإنجليزية.`,
        `**من يستطيع بناءه في الجزائر؟** البرنامج الجاهز يكفي إن اتّبع طريقة عملكم دون التفاف. والبرنامج المصنوع لنشاطكم يُطلب من شركة تطوير. ${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف، تبني برمجيات على المقاس، وتطبيقات ${I('iOS')} و${I('Android')}، ومنصات ويب؛ وتحيل هذه الصفحة أيضاً إلى قوائم موثَّقة المصادر، دون ترتيب.`,
      ] },
      { heading: 'مسار الحجز، من الطلب إلى كشف المالك', body: [
        `هذا هو الاختيار الذي يفصل جدولاً مشتركاً عن برنامج حقيقي للإيجار الموسمي. الجدول يقول من ينام أين؛ وبطاقة الحجز تقول ما الذي وُعد به، وما الذي دُفع، وما الذي حُضّر، وما الذي عوين.`,
        `**يتتبّع الرسم حجزاً مركّباً للمثال: سبع مراحل تضيء بالتناوب، وتحتها ما تحويه البطاقة في كل منها.**`,
      ], visual: 'parcours', after: [
        `المسكن والليالي والرموز في الرسم مخترَعة. وهذا ما يحفظه نموذج البيانات.`,
      ], ordered: [
        `**المسكن:** رمزه، وعنوانه، وسعته، وتجهيزاته، ومالكه، ومواقيت الوصول والمغادرة، وتعليمات الدخول، ودليل الترحيب.`,
        `**المالك:** بيانات الاتصال به، ومساكنه، ونسبة العمولة المتّفق عليها (إعداد خاص بكل عقد)، وطريقة استلام كشفه.`,
        `**الحجز:** الضيف، والليالي، وعدد الأشخاص، وقناة المصدر، والمبلغ المتّفق عليه، والدفعات المقبوضة، ومبلغ الضمان، وحالة (طلب، محجوز مؤقتاً، مؤكَّد، وصل، غادر، ملغى).`,
        `**المهام:** التنظيف، والبياضات، وتسليم المفاتيح، والاستقبال، والصيانة، ولكل منها مسكن، وتاريخ، وشخص، وحالة.`,
        `**معاينات الحالة:** الصور غرفة بغرفة، والساعة، ومن أجراها، والتوقيع، والمقارنة بين الدخول والخروج.`,
        `**الرسائل والوثائق:** ما أُرسل إلى الضيف أو المالك، ومتى، وعبر أي قناة، والكشوف المولَّدة.`,
      ] },
      { heading: 'التقويم والقنوات: الليلة لا تُباع إلا مرة واحدة', body: [
        `يتلقّى نشاط الإيجار الموسمي حجوزاته من عدة أبواب: الهاتف، والمراسلة، وموقع المؤسسة، وفي كثير من الأحيان منصّة إعلانات أو أكثر، مثل ${I('Airbnb')} أو ${I('Booking.com')}. والخطر هو نفسه دائماً: بابان يبيعان الليلة نفسها.`,
        `**اختاروا حالة: يُظهر الرسم تقويم أربع عشرة ليلة لمسكن واحد، وما يفعله البرنامج حين يستهدف طلبان الليالي نفسها، أو حين يصل متأخّراً حجز تمّ على منصّة، أو حين تقع مغادرة ووصول في اليوم نفسه.**`,
      ], visual: 'calendrier', after: [
        `المسكن والليالي والساعات في الرسم مخترَعة. وللتفصيل التقني لحجز لا يأخذ المكان نفسه مرتين (القفل، والحجز المؤقت، وقائمة الانتظار) صفحته: [الموعد نفسه محجوز مرتين](${L.resa}). وهكذا يُبنى التقويم.`,
      ], ordered: [
        `**ليلة واحدة، سطر واحد:** كل ليلة من كل مسكن لا توجد إلا مرة واحدة في قاعدة البيانات. ولا يُنشأ الحجز إلا إذا كانت كل لياليه متاحة، ويتمّ التحقّق في اللحظة نفسها التي يُكتب فيها، كي لا يمرّ طلبان متزامنان معاً.`,
        `**حجز مؤقت أثناء الإدخال:** تُحجز الليالي المطلوبة بضع دقائق، ريثما يُدخل المكتب الحجز أو يدفع الضيف عبر الإنترنت، ثم تُحرَّر إن لم يُؤكَّد شيء. والمدة إعداد.`,
        `**الحجوزات المباشرة كلها تمرّ بهذا التقويم:** الهاتف والمراسلة وموقع المؤسسة تكتب في المكان نفسه.`,
        `**مزامنة التقويم عبر رابط ${I('iCal')}،** حين توفّره منصّة: يقرأ البرنامج رابط المنصّة على فترات ليغلق الليالي المحجوزة عندها، ويعطيها رابطه هو كي تغلق الليالي المبيعة في مكان آخر. وفي العموم، لا يحمل هذا الرابط إلا التواريخ المشغولة (لا الضيف ولا المبلغ)، ومع تأخير: بين قراءتين، قد تبدو ليلة متاحة من الجهتين.`,
        `**ما يفعله البرنامج أمام هذا التأخير:** يعيد قراءة الرابط قبل تأكيد حجز مباشر مباشرةً، وينبّه المسيّر إلى أي تداخل فور الاستيراد، ويمكنه ترك هامش حول الحجوزات الحديثة. فيصغر الخطر؛ ولا يزول.`,
        `**الربط المباشر بمنصّة،** ويُسمّى كثيراً «${I('channel manager')}» أو مدير القنوات، ينقل أكثر (الحجوزات، والإتاحة، وأحياناً الأسعار). ويتوقّف على شروط الشراكة لدى كل منصّة، ويُتحقَّق منها مشروعاً بمشروع قبل الوعد بأي شيء.`,
        `**الطلبات المرفوضة تُحفظ:** كل طلب لليالٍ محجوزة يُسجَّل، مع المسكن والتواريخ، لمعرفة ما رفضه الموسم.`,
      ] },
      { heading: 'الحجز كبيانات: الضيف، والتواريخ، والمبلغ المستحَق، ومبلغ الضمان', body: [
        `الحجز المكتوب في تطبيق مراسلة لا يُعدّ، ولا يُذكَّر به، ولا يُطابَق مع شيء. وفي البرنامج، هو بطاقة لها حقول وحالات.`,
      ], list: [
        `**الضيف:** الاسم، والهاتف، واللغة المفضّلة، وعدد الأشخاص، وسجلّ إقاماته السابقة.`,
        `**التواريخ والمسكن:** الليالي، وساعة الوصول المتوقّعة، وساعة المغادرة، والطلبات الخاصة (سرير رضيع، وصول متأخّر).`,
        `**قناة المصدر:** الهاتف، أو المراسلة، أو موقع المؤسسة، أو المنصّة المعنية. وهي ما يسمح بعدّ الليالي حسب القناة.`,
        `**المبلغ المتّفق عليه،** يُدخَل مرة واحدة، و**ما قُبض،** دفعة بدفعة، مع التاريخ والوسيلة؛ والباقي المستحَق يُحسب ولا يُنسخ.`,
        `**مبلغ الضمان:** يُنتظر، أو قُبض، أو أُعيد، أو احتُجز جزء منه مع السبب وصور المعاينة التي تبرّره.`,
        `**الحالة:** طلب، محجوز مؤقتاً، مؤكَّد، وصل، غادر، ملغى؛ وكل تغيير يحفظ صاحبه وساعته.`,
        `**الإلغاء يترك أثراً:** التاريخ، والسبب، وما أُعيد؛ وشروط الإلغاء هي التي تكتبها المؤسسة، كإعداد.`,
      ], after: [
        `المبالغ والتعريفات وشروط الاسترداد هي مبالغ مؤسستكم وتعريفاتها وشروطها؛ والبرنامج يسجّلها ويطبّقها، ولا يحدّدها.`,
      ] },
      { heading: 'يوم تبديل الضيوف: التنظيف، والبياضات، والمفاتيح، وحالة «جاهز»', body: [
        `في اليوم الذي يغادر فيه عدة ضيوف صباحاً ويصل آخرون بعد الظهر، يُحسم كل شيء في ساعات قليلة. البرنامج لا ينظّف شيئاً؛ إنه يجعل أحداً لا يعلم عند الظهر ما كان يمكن معرفته في العشية.`,
        `**غيّروا عدد المغادرات في اليوم نفسه: يضع الرسم عمليات التنظيف على ثلاث فرق، ويُظهر كم مسكناً يكون جاهزاً عند ساعة الوصول.**`,
      ], visual: 'rotation', after: [
        `ثلاث فرق، وساعتان لكل مسكن، والمغادرة في ${I('11:00')} والوصول في ${I('15:00')}: هذه الأعداد مختارة للرسم؛ وليست معايير ولا أزمنة مرجعية. وهكذا يُبنى هذا الجزء.`,
      ], ordered: [
        `**كل مغادرة تُنشئ مهمة:** التنظيف والبياضات، مع المسكن، والنافذة (من المغادرة إلى الوصول التالي)، وقائمة المراقبة الخاصة بالمسكن.`,
        `**شخص أو فريق مكلَّف،** من المكتب أو حسب قاعدة (المنطقة، وحِمل اليوم)؛ ويتلقّى المهمة على هاتفه.`,
        `**حِمل الغد يُرى في العشية:** عدد المغادرات، والنوافذ الضيّقة، والفرق المتاحة، والمساكن التي لن تكون جاهزة في الوقت.`,
        `**التنظيف يتمّ بالصور:** يؤشّر المكلَّف القائمة، ويلتقط الصور المطلوبة، ويبلّغ عمّا ينقص أو انكسر، ويجعل المسكن «جاهزاً».`,
        `**البياضات تُتابَع:** الأطقم الخارجة، والمعادة، والتي تُغسل، لكل مسكن، كي تكون البياضات النظيفة في المكان الصحيح.`,
        `**المفاتيح والدخول:** من يحمل أي مفتاح، وعلبة المفاتيح ورمزها، أو العون الذي يستقبل؛ ولا يُرسَل رمز الإقامة إلى الضيف إلا في الساعة المختارة.`,
        `**تنبيه إن لم يكن المسكن «جاهزاً» في الساعة المحدّدة،** إلى المكتب وإلى المكلَّف.`,
      ], after: [
        `صور التنظيف ومعاينة الحالة يجب أن تصل حتى مع شبكة ضعيفة، دون أن تضيع أو تُرسَل مرتين: [صور يُعتدّ بها](${L.photos}).`,
      ] },
      { heading: 'جهة الضيف: رابط، لا تطبيق يُثبَّت', body: [
        `الضيف الذي يقيم ثلاث ليالٍ لن يثبّت تطبيقاً. إنه يفتح رابطاً وصله في رسالة، فيه كل ما يحتاجه، بلغته.`,
        `**يُظهر الرسم هذا الرابط على هاتف: أربع شاشات متتابعة، وخطوات الضيف، وبجانبها ما يراه المسيّر في سجلّه.**`,
      ], visual: 'arrivee', after: [
        `المسكن والساعات والنصوص في الرسم مخترَعة. وهذا ما يحويه الرابط، وكيف يُبنى.`,
      ], ordered: [
        `**تعليمات الوصول:** العنوان والخريطة، وساعة الوصول، والركن، ورمز علبة المفاتيح أو اسم من يستقبل، تُرسَل في الساعة التي تختارونها.`,
        `**دليل الترحيب الرقمي:** قواعد البيت، و${I('Wi-Fi')}، وطريقة استعمال الأجهزة، والأرقام المفيدة، وعناوين الحيّ، يكتبها المسيّر مرة واحدة لكل مسكن، بالعربية أو الفرنسية أو الإنجليزية.`,
        `**زرّ رسالة،** يكتب في سلسلة الحجز: يرى المكتب السؤال مع المسكن والتواريخ، دون البحث عمّن يكتب.`,
        `**معاينة الحالة عند الدخول والخروج:** صور غرفة بغرفة، يلتقطها العون أو الضيف حسب اختياركم، والساعة، وتوقيع يُرسم على الشاشة.`,
        `**التبليغ عن عطل:** صورة، وجملة، فتُنشأ مهمة الصيانة.`,
        `**رابط شخصي، محدود المدة:** لا يُظهر إلا هذه الإقامة، وينتهي بعد المغادرة.`,
      ], after: [
        `الاختيار بين رابط أو تطبيق أو كليهما يُناقَش حسب نشاطكم. للضيف العابر، يكفي الرابط في الغالب؛ وللزبائن الذين يعودون، قد يكون للتطبيق معنى. والتفصيل التقني: [تطبيقات الجوال](${L.mobile}).`,
      ] },
      { heading: 'الأعطال والصيانة: صورة، وشخص، وتاريخ إغلاق', body: [
        `التسرّب المبلَّغ عنه في رسالة صوتية يضيع. وفي البرنامج، العطل مهمة كغيرها، مرتبطة بمسكن، وفي كثير من الأحيان بحجز.`,
      ], list: [
        `**التبليغ:** من الضيف عبر رابطه، أو من فريق التنظيف، أو من المكتب، مع صورة وجملة.`,
        `**الإسناد:** إلى تقني من المؤسسة أو إلى حِرفي من خارجها، مع تاريخ مبرمَج.`,
        `**الإغلاق بصورة،** والمصروف المرتبط بالمسكن المعني، مع وصله.`,
        `**إغلاق المسكن عند الحاجة:** الليالي التي لا يمكن تأجيره فيها تُغلق في التقويم، مع السبب.`,
        `**السجلّ لكل مسكن:** ما ينكسر كثيراً، وما استُبدل، ومتى.`,
      ], after: [
        `هذه الأعطال والمصاريف تغذّي كشف المالك، إن اخترتم إظهارها فيه.`,
      ] },
      { heading: `جهة المالك: فضاء، وكشف شهري بصيغة ${I('PDF')}`, body: [
        `في نشاط الكونسيرج، المالك زبون بقدر ما هو الضيف. يريد أن يعرف ما فعله مسكنه هذا الشهر دون أن يتّصل، وأن يتلقّى وثيقة يحتفظ بها.`,
        `**أشّروا أبواب الكشف: فتمتلئ معاينة الـ${I('PDF')}. لا يُظهر الرسم أي مبلغ، بل مواضع فارغة فقط.**`,
      ], visual: 'releve', after: [
        `المسكن والليالي والوصولات في الرسم مخترَعة. وهكذا يُبنى هذا الجزء.`,
      ], ordered: [
        `**فضاء لكل مالك،** فيه مساكنه، وتقويمه، والليالي المحجوزة؛ يرى الإقامات، لا بيانات اتصال الضيوف، إلا إذا قرّرتم ذلك.`,
        `**الكشف يُولَّد من حجوزات الشهر:** المداخيل المسجَّلة لكل حجز، والعمولة المحسوبة بالنسبة المتّفق عليها (إعداد لكل عقد)، والمصاريف مع وصولاتها، والرصيد.`,
        `**الأبواب إعدادات،** لكل مالك: بعضهم يريد التفصيل حسب القناة، وآخرون الرصيد فقط.`,
        `**الـ${I('PDF')} يُرسَل في تاريخ ثابت،** في فضاء المالك وبرسالة، بترويسة مؤسستكم؛ والكشف المرسَل لا يُعدَّل بعد ذلك دون أثر.`,
        `**يمكن للمالك إغلاق لياليه الخاصة،** حين يريد السكن في ملكه، في الحدود التي يضعها عقدكم.`,
        `**المالك المقيم في الخارج** يقرأ كشفه بلغته، ويرى الدفعات بالعملة التي قُبضت بها.`,
      ], after: [
        `**شكل العقد مع المالك، وجباية المداخيل الإيجارية، وقواعد الإيجار السياحي، خارج إطار هذه الصفحة.** البرنامج يحسب ما تطلب منه إعداداتكم حسابه؛ وما يجب أن تكون عليه هذه الإعدادات يُتحقَّق منه مع مستشار مؤسستكم.`,
      ] },
      { heading: 'المدفوعات: الجانب التقني فقط', body: [
        `برنامج الإيجار الموسمي لا يقبض شيئاً بنفسه: إنه يسجّل ما قُبض، ويمكن ربطه بوسيلة دفع عبر الإنترنت.`,
      ], list: [
        `**كل دفعة مسجَّلة:** الحجز، والتاريخ، والمبلغ، والوسيلة (نقداً، أو تحويلاً، أو بطاقة، أو غيرها)، ومن قبضها.`,
        `**الباقي المستحَق محسوب،** وتذكير للضيف قبل الوصول، إن أردتم.`,
        `**الدفع بالبطاقة عبر الإنترنت (${I('CIB')}، ${I('Edahabia')})** خيار: يتوقّف توفّره على عقد مؤسستكم مع بنكها أو مزوّد الدفع لديها، ويُتحقَّق منه قبل الإعلان عنه للضيوف.`,
        `**مبلغ الضمان،** المقبوض والمعاد، يُتابَع كدفعة مستقلّة، ولا يُخلط أبداً بمبلغ الإقامة.`,
        `**ضيف أو مالك يدفع، أو يُدفع له، من الخارج** حالة تُصمَّم منذ البداية: تحصيلان، وعملتان، ومطابقة. والتفصيل: [زبون في فرنسا يدفع باليورو مقابل خدمة في الجزائر](${L.devises}).`,
      ], after: [
        `حلول الدفع عبر الإنترنت المتاحة في الجزائر مدرجة، مع مصادرها، في [هذه الصفحة](${L.listPay}).`,
      ] },
      { heading: 'في الميدان: هاتف، وشبكة ضعيفة، ومن يرى ماذا', body: [
        `فرق التنظيف والمكلَّف باستقبال الوافدين يعملون في الشقق والعمارات، وأحياناً على شاطئ البحر، وفي كثير من الأحيان مع شبكة ضعيفة. والمكتب يعمل على لوحة قيادة على الويب.`,
      ], list: [
        `**تطبيق الميدان يعمل دون شبكة:** مهام اليوم، وقوائم المراقبة، والتعليمات محفوظة على الهاتف؛ والعلامات والصور تُرسَل حين تعود الشبكة، مرة واحدة، مع حالة ظاهرة.`,
        `**أدوار:** المسيّر يرى كل شيء؛ والمكتب يدير الحجوزات والمهام؛ وفريق التنظيف يرى مهام يومه وتعليمات المسكن، لا المبالغ؛ وعون الاستقبال يرى وصول اليوم؛ والمالك يرى مساكنه؛ والمحاسب يرى الدفعات والكشوف للقراءة فقط.`,
        `**سجلّ:** من أنشأ حجزاً أو عدّله أو ألغاه، ومن غيّر مبلغاً أو رمزاً، مع القيمة السابقة.`,
        `**الهاتف الضائع يُقطع عن بُعد،** ورموز الدخول لا تبقى معروضة بعد انتهاء المهمة.`,
        `**عدة مدن، وعدة مكاتب:** كل مكتب يرى مساكنه، والمسيّر يرى المجموع.`,
      ], after: [
        `والتفصيل التقني: [التطبيق الذي يعمل دون شبكة والمزامنة](${L.horsligne}) و[الأدوار والصلاحيات وسجلّ التدقيق](${L.droits}).`,
      ] },
      { heading: 'الذكاء الاصطناعي، بجرعة صغيرة: الردّ على أسئلة الضيوف', body: [
        `للذكاء الاصطناعي مكان متواضع في برنامج الإيجار الموسمي: ربح الوقت في الردود، انطلاقاً مما كتبه المسيّر أصلاً.`,
      ], list: [
        `**مسوّدة ردّ على أسئلة الضيوف،** مأخوذة من دليل الترحيب ومعلومات المسكن («أين نركن؟»، «كيف يعمل المكيّف؟»)، بالفرنسية أو العربية أو الإنجليزية.`,
        `**يصادق عليها شخص،** أو تُرسَل وحدها فقط للأسئلة التي اختارها المسيّر (${I('Wi-Fi')}، وساعة المغادرة)، وأبداً لتخفيض أو إلغاء أو مبلغ ضمان.`,
        `**فرز الرسائل:** سؤال بسيط، أو عطل، أو طلب تمديد، مرتّبة للمكتب.`,
        `**يمكن نشر نموذج لغوي خاص** على خوادم المؤسسة أو في أوروبا، كي لا تذهب رسائل الضيوف إلى خدمة ذكاء اصطناعي عامة.`,
        `**هذا الجزء اختياري:** البرنامج يعمل دونه، ويمكن أن يأتي لاحقاً.`,
      ], after: [
        `ما تفعله ${I('Symloop')} في الذكاء الاصطناعي، ومنه نشر نموذج خاص: [الذكاء الاصطناعي](${L.ai}).`,
      ] },
      { heading: 'ما يراه المسيّر: الإشغال، والقنوات، والوصول، والمساكن غير الجاهزة', body: [
        `يريد المسيّر أن يعرف كل صباح كيف يسير النشاط، دون فتح كل تقويم. والأرقام المفيدة تُعدّ بالليالي والمهام والنسب، لا بالمبالغ.`,
      ], list: [
        `**الإشغال لكل مسكن،** بالليالي المحجوزة من الليالي المتاحة، لكل شهر.`,
        `**الليالي المحجوزة حسب القناة،** لمعرفة من أين تأتي الحجوزات.`,
        `**وصول اليوم ومغادراته،** مع حالة كل مسكن: قيد التحضير، أو جاهز، أو متأخر.`,
        `**المساكن غير الجاهزة** قبل أقل من ساعتين من وصول.`,
        `**الطلبات المرفوضة لعدم الإتاحة،** لكل مسكن ولكل فترة: وهي ما يقول أين تُضاف مساكن.`,
        `**الأعطال المفتوحة،** لكل مسكن وحسب قِدمها.`,
        `**مبالغ الضمان التي تُعاد** والكشوف التي تُرسَل.`,
      ], after: [
        `لكل رقم تعريف مكتوب، والشاشة تقول في أي ساعة حُسب.`,
      ] },
      { heading: 'من أين تبدؤون: نسخة أولى في بضعة عروض', body: [
        `نشاط الإيجار لا يغيّر أداته في عزّ الموسم. وهذا ترتيب يصمد، ونسخة أولى تُرى في بضعة عروض.`,
      ], preOrdered: [
        `**مساكنكم وملّاككم وقنواتكم أولاً،** تُعدّ قائمتها مع المكتب والفرق.`,
        `**نسخة أولى:** التقويم لكل مسكن مع القفل، والحجز كبطاقة، والدفعات المقبوضة ومبلغ الضمان، ومهام التنظيف التي تُنشئها كل مغادرة. تُعرض في بضعة عروض، على مساكن مثال.`,
        `**تجربة خارج الموسم،** على بعض المساكن، مع النظام القديم بجانبها للمقارنة.`,
        `**بعد ذلك:** تطبيق الميدان للتنظيف والاستقبال، ورابط الضيف مع دليل الترحيب ومعاينة الحالة.`,
        `**ثم:** فضاء الملّاك وكشوفهم، والمزامنة عبر رابط ${I('iCal')}، والدفع عبر الإنترنت.`,
        `**لاحقاً:** ربط مباشر بمنصّة إن سمحت شروطها، والذكاء الاصطناعي للردود، وعدة مدن.`,
      ], after: [
        `**التقويم القديم يتوقّف في تاريخ محدّد.** ابتداءً من ذلك اليوم، يدخل كل حجز إلى البرنامج، أيّاً كانت قناته. ودون هذه القاعدة، يعيش تقويمان جنباً إلى جنب، وتنتهي الليلة نفسها مبيعةً مرتين.`,
      ] },
      { heading: 'برنامج جاهز أم برنامج على المقاس: متى يكون لكلّ منهما معنى', body: [
        `الجواب الصادق يتوقّف على نشاطكم، لا على مبدأ.`,
      ], list: [
        `**البرنامج الجاهز يكفي** إن كنتم تسيّرون بعض المساكن، لحسابكم، باحتياجات عادية: تقويم، ومزامنة مع المنصّات التي تستعملونها، ورسائل آلية.`,
        `**البرنامج على المقاس له معنى** حين تسيّرون لحساب ملّاك كثيرين، لكلّ منهم نسبة عمولته وأبواب كشفه وقواعده؛ وحين تريدون موقع حجز خاصاً بكم؛ وحين تقبلون وسائل دفع محلية؛ وحين تتكلّم فرقكم وضيوفكم العربية والفرنسية؛ أو حين تعملون في عدة مدن.`,
        `**وله معنى أيضاً** حين تكون طريقتكم في تنظيم التنظيف والمفاتيح والاستقبال جزءاً مما يميّزكم، وتريدون أن تقرّروا ما تُظهره الأداة.`,
        `**وفي الحالتين،** جرّبوا في يوم حقيقي: ضعوا طلبين على الليالي نفسها، واقطعوا الشبكة أثناء تنظيف، وولّدوا كشف مالك، وانظروا إلى ما يتلقّاه الضيف.`,
      ], after: [
        `إن كان مشروعكم أقرب إلى فندق، باستقبال وغرف وإقفال ليلي، فالصفحة المجاورة أنسب: [برنامج تسيير الفنادق](${L.hotel}). وإن كنتم تفكّرون في منصّة حجز مفتوحة لمؤجّرين آخرين: [منصّة حجز للجالية](${L.plateforme}).`,
      ] },
      { heading: 'ثلاثة أخطاء يجب تجنّبها', body: [
        `أدوات الإيجار المهجورة تتشابه. وهذا ما يتكرّر.`,
      ], list: [
        `**إبقاء باب خارج التقويم.** شخص واحد ما زال يسجّل حجوزات في هاتفه، فلا ينفع القفل في شيء. العلاج: كل الحجوزات تمرّ بالبرنامج، ومنها الحجز المأخوذ بالهاتف مساء يوم أحد.`,
        `**الاعتقاد بأن المزامنة عبر الرابط فورية.** في العموم، ليست كذلك. العلاج: التحقّق قبل التأكيد مباشرةً، والتنبيه إلى التداخلات، وتعليم المكتب كيف يسوّيها.`,
        `**كشف مالك يُعاد باليد.** إن نُسخ الكشف في جدول بيانات «للتعديل»، لم يعد موثوقاً. العلاج: تصحيح الحجز أو المصروف في البرنامج، وتوليد الكشف من جديد.`,
      ], after: [
        `لا يرجع أي من هذه الأخطاء إلى الكود. إنها تُحسم بخيارات تُتّخذ قبل التشغيل، مع المكتب والفرق والملّاك.`,
      ] },
      { heading: 'أفضل البرامج والشركات للإيجار الموسمي في الجزائر: أين تبحثون', body: [
        `ما هو أفضل برنامج للإيجار الموسمي، وأي شركة تستطيع تطويره في الجزائر؟ لا نرتّب أحداً ولا نسمّي أي منتَج: الجواب يتوقّف على مساكنكم، وملّاككم، وقنواتكم. انطلقوا من صفحات تعطي معاييرها ومصادرها وتاريخ تحقّقها.`,
      ], list: [
        `[مواقع وأدوات الحجز عبر الإنترنت في الجزائر](${L.listResa})`,
        `[مواقع العقارات في الجزائر](${L.listImmo})`,
        `[تطوير البرمجيات على المقاس في الجزائر (مشاريع موصوفة)](${L.listSur})`,
        `[شركات تطوير تطبيقات الجوال](${L.listMob})`,
        `[شركات المعلوماتية في الجزائر](${L.listInfo})`,
        `[حلول الدفع عبر الإنترنت في الجزائر](${L.listPay})`,
        `[أفضل شركة تطوير في الجزائر: عشرة تحقّقات قبل التوقيع](${L.guide})`,
      ], after: [
        `ليست أي من هذه الصفحات قائمة لبرامج الإيجار الموسمي: إنها تساعد على تحديد أدوات الحجز، ومواقع الإعلانات، ووسائل الدفع، والشركات التي تبني البرمجيات والتطبيقات. ولتقييم منتَج أو مزوّد، عشرة أسئلة أنفع من أي ترتيب.`,
      ], ordered: [
        `**هل يمرّ طلبان على الليالي نفسها معاً؟** جرّبوا أمامكم، بفارق ثوانٍ.`,
        `**كيف يتلقّى التقويم حجوزات المنصّات؟** عبر رابط ${I('iCal')}، أم عبر ربط مباشر؟ وبأي تأخير، وماذا يحدث عند التداخل؟`,
        `**هل يحفظ الحجز المبلغ المتّفق عليه والدفعات المقبوضة ومبلغ الضمان كلّاً على حدة؟** اطلبوا رؤية الباقي المستحَق وهو يُحسب.`,
        `**هل يُنشأ التنظيف وحده عند كل مغادرة؟** وهل يراه المكلَّف على هاتفه؟`,
        `**هل يعمل تطبيق الميدان دون شبكة؟** اقطعوا الشبكة، وأشّروا مهمة، والتقطوا صورة، ثم أعيدوا تشغيلها.`,
        `**هل يجب على الضيف تثبيت تطبيق؟** اطلبوا رؤية الرابط ودليل الترحيب، بالعربية والفرنسية.`,
        `**هل تحفظ معاينة الحالة الصور والساعة وتوقيعاً؟** وهل تمكن المقارنة بين الدخول والخروج؟`,
        `**هل يُولَّد كشف المالك من الحجوزات؟** اطلبوا كشفاً لمالك مثال، بنسبتي عمولة مختلفتين.`,
        `**من يرى المبالغ؟** ادخلوا بحساب فريق تنظيف، وانظروا.`,
        `**لمن تعود البيانات والكود والحسابات؟** وكيف تستعيدون كل شيء يوم تغيّرون المزوّد؟`,
      ] },
      { heading: `${I('Symloop')}: شركة لبناء برنامج نشاطكم في الإيجار الموسمي`, body: [
        `${I('Symloop')} شركة برمجيات مقرّها الجزائر العاصمة وسطيف. سلّمت أكثر من ${I(100)} مشروع: برمجيات على المقاس، وتطبيقات ${I('iOS')} و${I('Android')}، ومنصات ويب، و${I('SaaS')}، وأنظمة ذكاء اصطناعي.`,
        `لنشاط الإيجار الموسمي أو الكونسيرج، تنطلق ${I('Symloop')} من مساكنكم وقنواتكم وملّاككم: التقويم لكل مسكن مع القفل، والحجز كبطاقة، والتنظيف والمفاتيح التي تُنشئها كل مغادرة، وتطبيق الميدان الذي يعمل دون شبكة، ورابط الضيف مع دليل الترحيب ومعاينة الحالة، وفضاء الملّاك وكشوفهم، ولوحة المسيّر. وهذا ما تستلمونه حين تعملون مع ${I('Symloop')}.`,
      ], list: [
        `**نطاق عمل مكتوب قبل البدء.** قبل كتابة أول سطر من الكود، تستلمون كتابياً ما سيتم بناؤه. تعرفون ما الذي تشترونه، وما الذي لا يدخل فيه.`,
        `**عرض تجريبي كل أسبوعين.** ترون البرنامج يعمل كل أسبوعين، فتصحّحون الاتجاه مبكراً وليس يوم التسليم.`,
        `**الكود والحسابات باسمكم.** الكود والاستضافة وحسابات المتاجر تُفتح باسم مؤسستكم. البرنامج ملككم، وتبقون أحراراً في تغيير المزوّد.`,
        `**الويب والجوال والذكاء الاصطناعي في فريق واحد.** الفريق نفسه يبني لوحة قيادة المكتب، وتطبيق الميدان، ورابط الضيف، وفضاء الملّاك. وللبيانات الحساسة، تنشر ${I('Symloop')} نموذجاً لغوياً خاصاً، على خوادمكم أو في أوروبا.`,
        `**مرافقة على المدى الطويل.** بعد التسليم، ترافق ${I('Symloop')} زبائنها على المدى الطويل.`,
        `**تقييم تستطيعون التحقّق منه.** ملف ${I('Symloop')} في دليل ${I('Clutch')} يُظهر تقييم ${I('5.0')}.`,
      ], after: [
        `لا يوجد برنامج جاهز للإيجار الموسمي من ${I('Symloop')}: هذه الصفحة تصف ما سيُبنى لنشاطكم. والشاشات، والأدوار، والقنوات، وأبواب الكشوف، والاستضافة، والتشغيل تُكتب قبل التوقيع، مشروعاً بمشروع.`,
        `${I('Symloop')} هي الاختيار المناسب إذا أردتم بناء برنامج على المقاس، أو تطبيق جوال لفرقكم، أو منصة ويب لنشاطكم في الإيجار الموسمي أو الكونسيرج، سواء كنتم في الجزائر أو في الخارج. وإذا كان برنامج جاهز يتّبع طريقة عملكم أصلاً، فابدؤوا به.`,
        `وللتفصيل: [البرمجيات على المقاس ومنصات الويب](${L.soft})، و[تطبيقات الجوال](${L.mobile})، و[الذكاء الاصطناعي](${L.ai})، و[ما الذي تستلمونه حين تعملون مع ${I('Symloop')}](${L.avec}). ومواضيع قريبة: [برنامج تسيير الفنادق](${L.hotel})، و[الحجز عبر الإنترنت دون حجز مزدوج](${L.resa})، و[منصّة حجز للجالية](${L.plateforme}).`,
        `وللحديث عن ذلك، تكفي ثلاثة أسطر: عدد المساكن والملّاك، وقنوات حجزكم، وما يأخذ أكثر وقتكم. [اكتبوا إلى ${I('Symloop')}](${L.contact}).`,
      ] },
      { heading: 'أسئلة شائعة', body: [], faq: [
        { q: 'ما هو برنامج الإيجار الموسمي؟', a: `هو أداة تحفظ تقويماً لكل مسكن، تغذّيه كل قنوات الحجز، وتنظّم كل ما يجري بين ضيفين: الحجز مع المبلغ المستحَق ومبلغ الضمان، والتنظيف والمفاتيح، وتعليمات الضيف ودليل الترحيب، ومعاينة الحالة بالصور، ثم كشف المالك. ويُبحث عنه بالفرنسية بكلمات ${I('« logiciel gestion location saisonnière »')} أو ${I('« application location saisonnière »')} أو ${I('« logiciel location courte durée »')}.` },
        { q: 'ما الفرق بين برنامج الإيجار الموسمي وبرنامج الكونسيرج؟', a: `القلب واحد: التقويم، والحجوزات، والتنظيف، والاستقبال. ونشاط الكونسيرج، الذي يسيّر المساكن لحساب ملّاكها، يضيف فضاء كل مالك، ونسبة العمولة المتّفق عليها مع كلّ منهم (إعداد)، والمصاريف المعاد فوترتها مع وصولاتها، والكشف الشهري بصيغة ${I('PDF')}. فبرنامج الكونسيرج إذن برنامج إيجار موسمي بجهة مالك كاملة.` },
        { q: 'كيف نمنع بيع الليلة نفسها مرتين؟', a: `بتمرير كل الحجوزات عبر تقويم واحد لكل مسكن، لا توجد فيه كل ليلة إلا مرة واحدة، وبالتحقّق من الإتاحة في اللحظة نفسها التي يُكتب فيها الحجز. وتُحجز الليالي مؤقتاً أثناء الإدخال أو الدفع، ثم تُحرَّر إن لم يُؤكَّد شيء. وللمنصّات، يغلق رابط ${I('iCal')} أو الربط المباشر الليالي من الجهتين، مع الحدود المذكورة أعلاه. والتفصيل التقني: [الموعد نفسه محجوز مرتين](${L.resa}).` },
        { q: `ما هو الـ${I('channel manager')}، وهل أحتاج إليه؟`, a: `هو الجزء الذي يربط تقويمكم بمنصّات الإعلانات عبر ربط مباشر، لتبادل الحجوزات والإتاحة. ويتوقّف على شروط الشراكة لدى كل منصّة، ويُتحقَّق منها مشروعاً بمشروع. ومع قلّة المساكن والمنصّات، تكفي غالباً المزامنة عبر رابط ${I('iCal')}، مع تحقّق قبل كل تأكيد؛ ومع كثرة المساكن والقنوات، يصير الربط المباشر أنفع.` },
        { q: `ماذا يشمل البحث عن ${I('« logiciel conciergerie Airbnb »')}؟`, a: `يعني في العموم برنامجاً لنشاط كونسيرج يأتي جزء من حجوزاته من منصّة إعلانات. وما يستطيع البرنامج تبادله مع منصّة معيّنة (رابط ${I('iCal')}، أو ربط مباشر، أو لا شيء) يتوقّف على شروط تلك المنصّة ويُتحقَّق منه قبل البناء؛ وهذه الصفحة لا تصف وظائف أي منصّة. أما الباقي (التقويم لكل مسكن، والتنظيف، والمفاتيح، ودليل الترحيب، ومعاينة الحالة، وكشف المالك) فلا يتوقّف على أي منصّة.` },
        { q: 'هل يستطيع البرنامج برمجة التنظيف بين ضيفين؟', a: `نعم: كل مغادرة تُنشئ مهمة تنظيف وبياضات، مع نافذتها إلى الوصول التالي، مسندة إلى شخص أو فريق يتلقّاها على هاتفه. وحِمل الغد يُرى في العشية، مع المساكن المعرّضة لعدم الجاهزية. ويُبحث عنه بالفرنسية بكلمات ${I('« logiciel planning location saisonnière »')}.` },
        { q: 'ما هو تطبيق دليل الترحيب، وهل يجب على الضيف تثبيته؟', a: `هو دليل البيت في صيغة رقمية: القواعد، و${I('Wi-Fi')}، وطريقة استعمال الأجهزة، والأرقام المفيدة، يكتبها المسيّر مرة واحدة لكل مسكن. وفي الغالب، لا شيء يُثبَّت: يفتح الضيف رابطاً وصله في رسالة، خاصاً بإقامته، فيه تعليمات وصوله، والدليل، وزرّ للكتابة إلى المكتب.` },
        { q: 'كيف تُجرى معاينة الحالة في تطبيق الإيجار الموسمي؟', a: `على هاتف، غرفة بغرفة: صور، والساعة، ومن أجراها، وتوقيع يُرسم على الشاشة، عند الوصول ثم عند المغادرة. وتُقارَن صور الخروج بصور الدخول، وكل اقتطاع من مبلغ الضمان يحفظ سببه والصور التي تبرّره. ويجب أن تُرسَل الصور حتى مع شبكة ضعيفة، دون أن تضيع: [صور يُعتدّ بها](${L.photos}).` },
        { q: 'ماذا يتلقّى المالك كل شهر؟', a: `كشفاً بصيغة ${I('PDF')}، يُولَّد من حجوزات الشهر: الليالي المحجوزة، والمداخيل المسجَّلة، والعمولة المحسوبة بالنسبة المتّفق عليها، والمصاريف مع وصولاتها، والأعطال إن اخترتم ذلك، والرصيد؛ وفضاءً يرى فيه تقويمه. وشكل العقد مع المالك وجباية مداخيله خارج إطار هذه الصفحة، ويُتحقَّق منهما مع مستشار مؤسستكم.` },
        { q: 'هل يمكن القبض عبر الإنترنت، أو من الخارج؟', a: `يسجّل البرنامج كل دفعة مقبوضة ووسيلتها. والدفع ببطاقة ${I('CIB')} أو ${I('Edahabia')} خيار يتوقّف توفّره على عقد مؤسستكم مع بنكها أو مزوّد الدفع لديها. والضيف أو المالك المقيم في الخارج حالة تُصمَّم منذ البداية، بتحصيلين وعملتين: [زبون في فرنسا يدفع باليورو](${L.devises}).` },
        { q: 'برنامج جاهز أم على المقاس لنشاط الكونسيرج: كيف تختارون؟', a: `البرنامج الجاهز يناسب بعض المساكن المسيَّرة لحسابكم، باحتياجات عادية. والبرنامج على المقاس مبرَّر حين تسيّرون لحساب ملّاك كثيرين لكلّ منهم كشوفه، وحين تريدون موقع حجزكم، ووسائل دفع محلية، والعربية والفرنسية، أو عدة مدن. وفي الحالتين، جرّبوه في يوم حقيقي لتبديل الضيوف.` },
        { q: 'من يستطيع تطوير برنامج للإيجار الموسمي في الجزائر، وكم يكلّف؟', a: `البرنامج الجاهز يُطلب من ناشره. والبرنامج المصنوع لنشاطكم يُطلب من شركة تطوير. و${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف التي سلّمت أكثر من ${I(100)} مشروع، تُستشار لبرنامج على المقاس، أو تطبيق جوال، أو منصة ويب. وهذه الصفحة لا تعطي أي سعر. فالنطاق يكبر مع عدد المساكن والمدن والملّاك، وأبواب الكشوف، وتطبيق الميدان الذي يعمل دون شبكة، ورابط الضيف ولغاته، والربط بالمنصّات، والدفع عبر الإنترنت، وموقع الحجز الخاص بكم، والذكاء الاصطناعي؛ ويصغر حين تقتصر النسخة الأولى على التقويم مع القفل، والحجوزات، والدفعات المقبوضة، ومهام التنظيف. والسعر يُكتب قبل التوقيع، بجانب قائمة ما يدخل فيه.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'الليلة لا توجد إلا مرة واحدة: التقويم يعرف ذلك، أيّاً كانت القناة.' },
      { after: 5, text: 'ما يعلمه فريق التنظيف عند الظهر، كان البرنامج يعرفه في العشية.' },
    ],
    cta: { eyebrow: 'برنامج الإيجار الموسمي الخاص بكم', title: 'لنتحدث عن مساكنكم، وقنواتكم، وملّاككم', body: `أرسلوا ثلاثة أسطر: عدد المساكن والملّاك، وقنوات حجزكم، وما يأخذ أكثر وقتكم. سلّمت ${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف، أكثر من ${I(100)} مشروع. نطاق عمل مكتوب قبل البدء، وعرض تجريبي كل أسبوعين، والكود والحسابات باسمكم.` },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.hotel, kind: 'الفنادق', name: 'برنامج تسيير الفنادق: تخطيط الغرف، وحجوزات دون بيع مزدوج' },
      { href: L.resa, kind: 'الحجز', name: 'الموعد نفسه محجوز مرتين: القفل، والحجز المؤقت، والعربون، والتذكيرات' },
      { href: L.plateforme, kind: 'المنصّة', name: 'منصّة حجز للجالية: الحجز من فرنسا' },
      { href: L.devises, kind: 'المدفوعات', name: 'زبون في فرنسا يدفع باليورو: تحصيلان، وعملتان' },
      { href: L.photos, kind: 'الصور', name: 'صور يُعتدّ بها: الالتقاط، والإرسال القابل للاستئناف، والختم الزمني' },
      { href: L.avec, kind: `العمل مع ${I('Symloop')}`, name: 'ما الذي تستلمونه: نطاق مكتوب، وعروض تجريبية، والكود باسمكم' },
    ] },
  },
};

const KEYWORDS = "logiciel location saisonnière, logiciel location saisonnière algérie, logiciel location saisonnière algérie 2027, logiciel conciergerie, logiciel gestion location saisonnière, application location saisonnière, logiciel planning location saisonnière, plateforme gestion location saisonnière, logiciel conciergerie location saisonnière, channel manager location saisonnière, application livret d'accueil location saisonnière, application état des lieux location saisonnière, logiciel location courte durée, logiciel location vacances, calendrier par logement, double réservation, synchronisation ical, ménage entre deux voyageurs, relevé du propriétaire, caution location saisonnière, meilleur logiciel location saisonnière, qui peut développer un logiciel de location saisonnière en Algérie, holiday rental software Algeria, vacation rental software, short-term rental software, concierge software, برنامج تسيير الإيجار الموسمي, برنامج الكونسيرج, تطبيق الإيجار الموسمي, دليل الترحيب الرقمي";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}
export async function getStaticProps({ locale }) { return { props: { ...(await serverSideTranslations(locale, ['common'])) } }; }
