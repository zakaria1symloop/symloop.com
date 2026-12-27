import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/creer-un-site-de-voyage-algerie-2027-site-touristique-application-guide-circuits-reservation.mjs';

const SLUG = 'creer-un-site-de-voyage-algerie-2027-site-touristique-application-guide-circuits-reservation';
const FIGURES = ['bocal', 'jour', 'trace', 'soiree', 'sac'];
const DATE = '2026-12-27';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  sm: '/developpement-logiciel-sur-mesure-algerie/',
  apps: '/top-entreprises-developpement-application-algerie/',
  sites: '/top-agences-creation-site-web-algerie/',
  logvoyage: '/logiciels-agence-de-voyage-algerie/',
  resa: '/sites-reservation-en-ligne-algerie/',
  agence: '/blog/logiciel-agence-de-voyage-algerie-2027-un-dossier-par-voyage-places-bloquees-acomptes-echeances-fournisseurs-passeports-marge-par-dossier/',
  saharien: '/blog/agence-tourisme-saharien-algerie-2027-reservation-en-ligne-circuits-djanet/',
  hotel: '/blog/logiciel-de-gestion-hoteliere-algerie-2027-planning-des-chambres-reservations-sans-double-vente-arrivees-departs-menage-cloture-de-nuit/',
  transporteur: '/blog/transporteur-voyageurs-algerie-2027-billets-en-ligne-caisse-receveur-colis/',
  creneau: '/blog/meme-creneau-reserve-deux-fois-reservation-en-ligne-application-algerie-2027-creneaux-verrou-tenue-acompte-liste-d-attente-rappels/',
  paiement: '/blog/integrer-paiement-en-ligne-cib-edahabia-application-algerie-2027-page-de-paiement-confirmation-webhook-etats-de-commande-rapprochement-remboursement/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  position: '/blog/livrer-sans-adresse-algerie-2027-point-gps-repere-zones-de-livraison-geocodage-confirmation-whatsapp-ce-qu-on-construit/',
  carte: '/blog/creer-une-carte-interactive-algerie-2027-logiciel-sig-cartographie-site-web-application/',
  bilingue: '/blog/application-en-arabe-et-en-francais-algerie-2027-droite-a-gauche-chiffres-dates-polices-traductions-darija-ce-qu-on-construit/',
  multilingue: '/blog/site-multilingue-algerie-2027-site-web-en-arabe-francais-anglais-une-adresse-par-langue/',
  plateforme: '/blog/creer-une-plateforme-en-ligne-algerie-2027-marketplace-reservation-formation-saas-par-ou-commencer/',
  cahier: '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/',
  formulaire: '/blog/comment-faire-un-formulaire-en-ligne-en-algerie-2027-inscriptions-demandes-de-devis-reponses-dans-un-tableur-doublons-spam-accuse-de-reception/',
  chatbot: '/blog/chatbot-entreprise-algerie-2027-assistant-ia-qui-repond-avec-vos-documents-cite-la-page-droits-d-acces-je-ne-sais-pas-jeu-de-questions/',
  webview: '/blog/transformer-un-site-web-en-application-mobile-algerie-2027-webview-pwa-android-iphone/',
  // public pages, read in December 2026
  ont: 'https://ont.dz/fr/',
  noaa: 'https://gml.noaa.gov/grad/solcalc/calcdetails.html',
  almanach: 'https://www.timeanddate.com/sun/algeria/algiers?month=12&year=2026',
  tz: 'https://data.iana.org/time-zones/tzdb/africa',
  hreflang: 'https://developers.google.com/search/docs/specialty/international/localized-versions',
  event: 'https://developers.google.com/search/docs/appearance/structured-data/event',
  trip: 'https://schema.org/TouristTrip',
  alt: 'https://www.w3.org/WAI/tutorials/images/',
  osm: 'https://www.openstreetmap.org/copyright',
};

const CONTENT = {
  fr: {
    kind: 'Agences, maisons d’hôtes, guides, communes, plateformes, médias de voyage · Algérie · 2027',
    title: 'Créer un site de voyage en Algérie (2027) : site touristique, application guide, circuits et réservation',
    dek: 'Une photo donne envie de partir. Une réponse donne envie d’écrire. Voici comment faire un site qui répond, la nuit, dans la langue du visiteur, et un guide qui marche encore quand le réseau s’arrête. Ou comment vous passer d’un développeur.',
    publishedAt: 'Décembre 2026', readTime: '31 min de lecture', author: 'Symloop', about: ['Créer un site de voyage', 'Site touristique', 'Site de voyage en Algérie', 'Application touristique', 'Application guide touristique', 'Site web agence de voyage', 'Réservation de circuits en ligne', 'Programme de circuit', 'Guide sans réseau', 'Tourisme en Algérie'],
    intro: [
      `**Créer un site de voyage, ce n’est pas ranger de belles photos.** C’est répondre à une personne qui ne connaît pas l’endroit, qui a peur de se tromper, et qui décide un soir, loin de vous. La photo l’arrête. La réponse la fait écrire.`,
      `Vous vendez des circuits, et votre site ressemble à un album. Ou vous tenez une maison d’hôtes, un camp, ou vous êtes guide à votre compte. Ou vous travaillez pour une commune, une région, une association, et vous voulez que les gens trouvent un lieu et le comprennent. Ou vous préparez, ici ou depuis l’étranger, une plateforme avec plusieurs organisateurs. Ou vous écrivez sur les voyages. Cette page est pour vous.`,
      `**Vous cherchez un voyage, pas un site ?** Cette page n’en vend aucun et ne recommande aucune agence. L’Office national du tourisme, un établissement public, a [son site officiel](${L.ont}), avec une rubrique sur les destinations. Commencez là.`,
      `**Une précision, une seule fois.** L’agence, le guide, le visa, l’assurance, les lieux protégés, les images prises du ciel, les données des personnes et l’annulation ont leurs règles. Demandez-les à l’autorité compétente, au consulat ou à une personne du métier. Cette page n’en résume aucune. La famille, le circuit, la région, le bureau, les poids et tous les comptes qui suivent sont des exemples construits. Les pages citées ont été lues en décembre 2026.`,
    ],
    sections: [
      { heading: 'Un film superbe, et personne pour la grand-mère', body: [
        `La scène est inventée. Un soir d’automne, loin d’Algérie, une famille tombe sur la page d’un circuit de cinq jours. Le film tourné depuis le ciel est superbe. Ils le regardent deux fois. Puis ils cherchent. Quand part-on ? Le prix comprend quoi ? Où nous attend-on ? Et la grand-mère, peut-elle marcher jusque-là ?`,
        `Rien. Un bouton dit « Contactez-nous ». Ils écrivent. La réponse arrive deux jours après, et elle demande : « Quelles sont vos dates ? » **Ils ont déjà choisi un autre voyage. Moins beau, mieux expliqué.**`,
      ], after: [
        `Regardez travailler quelqu’un qui fait des tableaux de sable coloré. Le sable ne se verse pas d’un coup. Il se pose, couleur après couleur. Et la couche oubliée ne s’ajoute pas à la fin. Un site de voyage se construit pareil : les photos sont la dernière couche, celle du dessus. Dessous, il faut les réponses.`,
        `Trois idées tiennent cette page. On juge un voyage aux questions qu’il laisse ouvertes. Le visiteur est réveillé quand vous dormez. **Et sur place, il n’y a peut-être plus de réseau : ce qui a servi à vendre doit aussi servir à marcher.**`,
      ] },
      { heading: 'Être en ligne ce soir, sans développeur', body: [
        `Créer un site de voyage en ligne peut commencer par une seule page. Vous avez une maison d’hôtes, une excursion, deux circuits ? Vous n’avez pas besoin de nous ce soir. Une soirée de travail sérieux suffit pour ceci.`,
      ], list: [
        `**Une fiche complète sur un service de cartes.** Le nom exact, la position vérifiée sur place, les horaires, le téléphone, dix photos de cette année.`,
        `**Une seule page, faite avec un constructeur de site.** En haut, une phrase : ce que l’on fait, où, en combien de temps. Puis le programme, le point de rendez-vous, un numéro.`,
        `**Les trois prochaines dates.** Écrites en toutes lettres. À corriger chaque lundi.`,
        `**Les cinq questions que l’on vous pose au téléphone,** avec vos réponses, telles que vous les dites.`,
      ], after: [
        `Envoyez l’adresse à quelqu’un qui n’est jamais venu. S’il lui reste une question, ajoutez la réponse. **Cette page propre fera mieux qu’un grand site à moitié rempli.**`,
        `La suite parle du moment où elle ne suffit plus : beaucoup de dates, plusieurs langues, un lieu à expliquer sur place, d’autres organisateurs avec vous.`,
      ] },
      { heading: 'Cinq sites que l’on appelle tous « site touristique »', body: [
        `Même nom, cinq métiers. Pour chacun : qui vient, ce qu’il veut faire, et la panne qui tue.`,
      ], preOrdered: [
        `**Le site web d’une agence de voyage.** Vient une famille, un couple, un groupe d’amis. On veut comparer deux circuits et demander des places. Ce qui le tue : des photos partout, aucune date.`,
        `**La maison d’hôtes, le camp, le guide, l’organisatrice d’excursions.** Vient quelqu’un qui passe déjà dans la région. On veut savoir si c’est ouvert samedi, et comment venir. Ce qui le tue : une position fausse sur la carte.`,
        `**Le site d’une destination.** Une commune, une région, un parc, un site ancien. Vient un visiteur curieux, qui n’achète rien ici. Il veut trouver, comprendre, circuler. Ce qui le tue : un beau lancement, puis des horaires de l’année d’avant.`,
        `**La plateforme de plusieurs organisateurs.** On veut choisir entre dix sorties avec les mêmes critères. Ce qui la tue : dix façons de décrire la même chose, et personne ne sait qui répond.`,
        `**Le média, le guide écrit.** Vient quelqu’un qui prépare, des mois avant. On veut un avis honnête et daté. Ce qui le tue : des textes recopiés, que l’on a déjà lus ailleurs.`,
      ], after: [
        `Et ce qui n’est pas ici. Les dossiers, les places bloquées et les fournisseurs : [le logiciel de l’agence de voyage](${L.agence}). Le Grand Sud en particulier : [l’agence de tourisme saharien](${L.saharien}). Les chambres : [la gestion hôtelière](${L.hotel}). Les billets de car : [le transporteur de voyageurs](${L.transporteur}).`,
        `**Choisissez-en un.** Une page d’accueil qui parle à la fois au voyageur, au maire et au journaliste ne parle à personne.`,
      ] },
      { heading: 'La fiche d’un circuit : le vrai cœur du site', body: [
        `L’accueil plaît à la direction. Le visiteur, lui, arrive tout droit sur un circuit, par un lien qu’une cousine lui a envoyé. C’est donc là que l’on travaille d’abord.`,
      ], list: [
        `**Un titre qui dit où, et combien de temps.** « Les gorges et l’oasis, 5 jours à pied et en voiture. » Pas « Évasion magique ».`,
        `**Le programme, jour par jour.** Le matin, l’après-midi, le soir. Les heures de route sont écrites. Une longue route n’est pas une honte. Une longue route cachée, si.`,
        `**Compris, et pas compris.** Deux colonnes. La deuxième rassure plus que la première.`,
        `**L’effort, en mesures.** « Trois heures de marche, sur des pierres, avec une montée. » Le mot « facile » ne veut rien dire pour une personne de 74 ans.`,
        `**Le rendez-vous.** Un point sur la carte, une photo de l’endroit, une heure, un numéro qui répond ce jour-là.`,
        `**Les langues parlées par l’accompagnateur ou l’accompagnatrice.** Pas celles du site.`,
        `**Une page et une adresse par circuit.** Le lien s’envoie à la famille, et il ouvre le bon circuit.`,
      ], after: [
        `Faites saisir tout cela dans des champs, pas dans un grand texte libre. Le jour où vous ajoutez l’anglais, une application ou une impression, les mêmes champs servent. Et l’outil peut dire : « Le rendez-vous manque. Fiche non publiée. »`,
      ] },
      { heading: 'Huit questions, et ce que coûte chaque silence', body: [
        `Voici les huit questions de la famille. Une page peut répondre à chacune, ou la laisser ouverte.`,
        `Notre modèle est construit, et il est plus gentil que la scène. La personne pose au plus deux questions par message. Un message et sa réponse prennent un jour. Ensuite, il lui faut un jour pour décider. **Cochez ce que votre page dit déjà, et regardez la bouteille se remplir.**`,
      ], visual: 'bocal', after: [
        `Sans aucune réponse sur la page : 8 questions, 4 messages, 5 jours. Avec les huit : 0 message, et 1 jour pour décider. Entre les deux, les réponses se gagnent par deux : passer de 2 à 3 réponses laisse encore 3 messages. En ajouter une quatrième en enlève un.`,
        `**Répondez sur la page, pas dans la boîte mail.** Nous ne donnons ici aucun taux de vente : nous n’en avons pas de vérifié. Mais comptez chez vous. Prenez vos vingt derniers messages, et soulignez les questions qui reviennent. Ce sont vos couches manquantes.`,
      ] },
      { heading: 'Le même circuit, en décembre et en juin', body: [
        `Un programme se vend toute l’année avec le même texte. Le soleil, lui, change le sien. Prenons une journée construite : 4 h de route, 6 h de visites, 1 h pour le repas. En tout, 11 h.`,
        `Combien de jour y a-t-il pour la faire ? Cela se calcule, avec la hauteur du soleil à cette date et la latitude du lieu. Nous suivons la méthode décrite par [la NOAA](${L.noaa}), l’agence américaine de l’océan et de l’atmosphère, avec sa correction de 0,833 degré au lever et au coucher. **Déplacez le mois jusqu’à décembre.**`,
      ], visual: 'jour', after: [
        `Le 21 décembre, le jour dure 9 h 40 à Alger : il manque 1 h 20. À Djanet, 10 h 35 : il manque 25 min. Le 21 juin, 14 h 40 à Alger et 13 h 40 à Djanet : tout tient, avec de la marge. En février, à Alger, il reste 5 min. Un pneu crevé, et le groupe visite dans le noir.`,
        `Nous avons comparé nos deux valeurs d’Alger, juin et décembre, avec [un almanach publié](${L.almanach}) : moins d’une minute d’écart avant l’arrondi. Et le jour n’est pas tout. La chaleur, le vent et les horaires des lieux se demandent aux gens de l’endroit.`,
        `**Un circuit a une saison, et une fiche par saison.** Quand la personne choisit une date, la page montre le programme de CETTE date. Avec le lever, le coucher, et ce que l’on enlève en hiver.`,
      ] },
      { heading: 'Un calendrier qui dit la vérité', body: [
        `« Départs toute l’année. » Cela semble généreux. La personne lit : « Il n’y a rien de prévu. » Une date vaut mieux qu’une promesse.`,
      ], list: [
        `**Chaque départ a un état, en mots.** Ouvert. Confirmé. Complet. Reporté. Pas seulement une couleur.`,
        `**« Confirmé » veut dire une chose précise.** « Nous partons, même à quatre. » Écrivez votre règle à côté du mot.`,
        `**Les places restantes, seulement si elles sont vraies.** Un « plus que 2 places » affiché tout l’été se remarque.`,
        `**Complet n’est pas une fin.** Proposez la date suivante, et une liste d’attente.`,
        `**Pas de départ fixe ?** Dites-le : « Sur demande, à partir de deux personnes, d’octobre à avril. »`,
        `**Une date passée disparaît toute seule.** Personne ne devrait devoir y penser.`,
      ], after: [
        `Le calendrier vient d’un seul endroit, celui où le bureau travaille. S’il faut le recopier sur le site, il sera faux un jour de grande affluence. C’est-à-dire le pire jour.`,
      ] },
      { heading: 'La carte voit l’erreur avant le voyageur', body: [
        `Une région imaginaire, cinq étapes : le port, les ruines, les gorges, l’oasis, le village. On part du port et on y revient. Deux jours de 8 h, donc 16 h en tout. Tout ce qui n’est pas de la route sert à visiter.`,
        `Un dépliant a mis les étapes dans l’ordre où elles font rêver. **Changez l’ordre, et regardez le bâton tracer dans le sable.**`,
      ], visual: 'trace', after: [
        `Dans l’ordre du dépliant, 8 h 55 de route, et 7 h 05 pour visiter. En boucle, 5 h 45 de route, et 10 h 15 pour visiter. Les mêmes lieux, la même voiture, et 3 h 10 rendues aux voyageurs. Nous avons compté les 24 suites possibles : la boucle est la plus courte, dans un sens ou dans l’autre. Celle du dépliant est la plus longue.`,
        `Regardez aussi « toujours le plus près ». C’est un réflexe naturel. Il coûte 1 h 15 de plus que la boucle.`,
        `Bien sûr, le plus court n’est pas toujours le meilleur. Le coucher du soleil sur les gorges vaut peut-être un détour. Mais alors, c’est un choix, et on l’écrit. **La carte, la liste des jours et le prix doivent sortir des mêmes données.** Déplacez une étape, et les trois changent. Pour la position d’un lieu sans adresse, voyez [le point sur la carte et le repère](${L.position}). Pour la carte elle-même, [créer une carte interactive](${L.carte}).`,
      ] },
      { heading: 'Des photos qui disent vrai', body: [
        `La photo est la couche du dessus. Elle attire l’œil, et elle peut aussi casser la confiance en une seconde. Quelques habitudes.`,
      ], list: [
        `**Le vrai lieu, le vrai véhicule, la vraie chambre.** Jamais une dune prise dans un autre pays. Quelqu’un la reconnaîtra.`,
        `**Une date.** « Avril 2026. » Une source coule au printemps et pas en août : la date évite la déception.`,
        `**L’accord des personnes que l’on voit.** Demandé, noté, et retiré si elles changent d’avis.`,
        `**Une légende qui apprend quelque chose.** « Le sentier après la pluie, prévoyez des chaussures fermées. » Pas « Magie du Sud ».`,
        `**Un texte pour la personne qui ne voit pas l’image.** Le W3C le dit simplement : [les images doivent avoir une alternative en texte qui décrit l’information ou la fonction qu’elles portent](${L.alt}).`,
        `**Des fichiers légers.** Le téléphone reçoit une image à sa taille, pas celle de l’appareil photo. Le film attend que l’on appuie.`,
        `**Une image fabriquée par une IA ne montre pas un lieu.** Un arc de pierre qui n’existe pas n’est pas une illustration. C’est un mensonge avec un bel éclairage.`,
      ], after: [
        `Gardez aussi trois photos ordinaires : le parking, la porte, la salle de bain. Elles n’ont jamais fait rêver personne. **Elles font réserver.**`,
      ] },
      { heading: 'Traduire la fiche, pas seulement le menu', body: [
        `Un site affiche trois drapeaux. On clique sur l’anglais. Le menu change, le programme reste en français. La personne ferme.`,
        `Google décrit ce cas. Sa documentation parle de sites qui [gardent le contenu principal dans une seule langue et ne traduisent que le cadre, comme la navigation et le bas de page](${L.hreflang}). Elle demande aussi d’indiquer les versions d’une même page dans d’autres langues.`,
      ], list: [
        `**Peu de langues, mais entières.** Deux langues complètes servent mieux que cinq menus.`,
        `**Commencez par ceux qui vous écrivent déjà.** L’arabe, le français, l’anglais, puis la langue que vos messages réclament.`,
        `**La réponse aussi.** Si la page est en espagnol, qui répondra en espagnol ? Écrivez-le : « Vous pouvez nous écrire en espagnol, nous répondons en français ou en anglais. »`,
        `**Une date sans piège.** « 03/04 » est en mars pour les uns, en avril pour les autres. Écrivez « samedi 3 avril 2027 ».`,
        `**Un numéro qui marche depuis l’étranger.** Avec l’indicatif du pays, et un lien que l’on touche pour appeler.`,
        `**Des noms de lieux dans les deux écritures.** Le voyageur montrera son écran à quelqu’un, dans la rue.`,
        `**La monnaie et l’heure, avec leur nom.** « 9 h, heure d’Alger. »`,
      ], after: [
        `Les adresses de chaque langue sont expliquées dans [le site multilingue](${L.multilingue}). Le sens de lecture, les chiffres et les polices sont dans [une application en arabe et en français](${L.bilingue}).`,
      ] },
      { heading: 'Il est 23 heures, et votre bureau dort', body: [
        `On prépare un voyage après le dîner, quand les enfants sont couchés. Dans notre exemple, la personne écrit entre 18 h et 23 h, chez elle. Votre bureau, construit lui aussi, est ouvert de 9 h à 17 h à Alger.`,
        `Les décalages sont ceux de décembre. [La table publique des fuseaux de l’IANA](${L.tz}) donne à l’Algérie une heure d’avance sur le temps universel, sans heure d’été. **Choisissez la ville d’où l’on vous écrit.**`,
      ], visual: 'soiree', after: [
        `Depuis Paris, 0 heure commune, et 10 heures à attendre une fois la soirée finie. Depuis Montréal, il est entre 0 h et 5 h à Alger, le lendemain : encore 4 heures. Depuis Dubaï, 2 heures communes. Depuis Tokyo, 5. Et depuis Alger même, zéro : vos voisins aussi écrivent le soir. En été, certaines villes changent d’heure et pas Alger : refaites le compte.`,
        `**À cette heure-là, c’est le site qui reçoit.** Il doit donc savoir faire quatre choses. Montrer les dates. Répondre aux huit questions. Confirmer tout de suite qu’une demande est arrivée, avec une copie de ce qui a été écrit. Et dire quand une personne répondra : « Demain avant midi, heure d’Alger. »`,
        `Un assistant peut aussi répondre la nuit, à partir de VOS fiches, puis passer la main le matin. Nous y revenons plus bas.`,
      ] },
      { heading: 'Demander, retenir, réserver : trois boutons, trois promesses', body: [
        `Sur un même site, un bouton « Réserver » ouvre parfois un simple formulaire. La personne croit avoir sa place. Vous croyez avoir une question. Une dispute commence.`,
      ], preOrdered: [
        `**« Demander ».** Promesse : une personne répond. Aucune place n’est retenue. On demande peu : les dates, combien de personnes, une question, un moyen de répondre.`,
        `**« Retenir pour 48 heures ».** Promesse : ces places sont à votre nom jusqu’à jeudi 18 h, puis elles se libèrent. La durée est la vôtre, le jour et l’heure sont écrits. Il faut un vrai compte de places derrière.`,
        `**« Réserver ».** Promesse : c’est fait. La place est prise, un numéro existe, les conditions ont été lues avant. Il faut un calendrier exact, une confirmation, et quelqu’un si quelque chose casse.`,
      ], after: [
        `**Commencez par le premier, et faites-le très bien.** Bien des organisateurs n’auront pas besoin du troisième. La fabrication d’un bon formulaire, avec son accusé de réception, a [sa propre page](${L.formulaire}). Et ne vendez jamais deux fois la même place : [la réservation et le verrou](${L.creneau}).`,
        `Mesurez aussi la longueur. Un numéro de passeport n’a rien à faire dans une première question. Demandez-le quand vous en avez besoin, à un endroit protégé.`,
      ] },
      { heading: 'Payer en ligne : ce que l’on vérifie avant', body: [
        `« Il nous faut le paiement en ligne. » Peut-être. Posez d’abord la question à votre banque ou à votre prestataire de paiement : quelles cartes, quels pays, quelle activité, quels documents ? Leur réponse décide. Pas la page que vous dessinez.`,
      ], list: [
        `**Écrivez ce que la personne paie, et quand.** Un acompte, un solde, une date. Avant le bouton, pas après.`,
        `**La place et le paiement vont ensemble.** Payé sans place, ou place sans paiement : l’outil doit voir les deux cas et prévenir quelqu’un.`,
        `**Un reçu qui parle.** Le circuit, la date, le nombre de personnes, ce qui reste à payer, un contact.`,
        `**Une autre façon de payer.** Elle existe peut-être déjà chez vous. Décrivez-la aussi clairement.`,
        `**Jamais un numéro de carte par message.** Ni par courriel, ni par téléphone recopié sur un papier.`,
      ], after: [
        `La partie technique, avec les confirmations perdues et les remboursements, est dans [intégrer le paiement en ligne](${L.paiement}). Nous n’y ajoutons rien ici, et nous ne citons aucun tarif.`,
      ] },
      { heading: 'Des avis que l’on peut croire', body: [
        `Vingt avis parfaits, tous du même mois, avec les mêmes mots. Personne n’y croit, même s’ils sont vrais. Un avis sert quand on sait d’où il vient.`,
      ], list: [
        `**Demandé après le retour.** Trois jours après, avec un lien, pas dans la voiture devant le guide.`,
        `**Relié à un vrai départ.** « Circuit des gorges, avril 2026. »`,
        `**Une question précise.** « Qu’est-ce qui vous a surpris ? Que faut-il savoir avant de venir ? » Les réponses remplissent aussi votre fiche.`,
        `**Les réserves restent.** « La route est longue » fait venir les gens qui aiment la route. Et il évite les autres.`,
        `**Une réponse à chacun,** courte, sans colère, avec ce que vous avez changé.`,
        `**Jamais écrit par vous.** Ni par un cousin, ni par une machine.`,
      ], after: [
        `Trois avis datés et reliés à un départ valent mieux qu’une étoile sans histoire.`,
      ] },
      { heading: 'Être trouvé : une page par vraie question', body: [
        `Personne ne tape « Bienvenue sur notre site ». On tape : « quand aller à… », « comment aller de… à… », « que mettre dans son sac pour… ». À chaque vraie question, une vraie page.`,
      ], list: [
        `**Quand venir.** Mois par mois, avec la durée du jour, et ce qui est fermé.`,
        `**Comment venir.** Depuis l’aéroport, la gare, la grande ville. Avec le dernier départ.`,
        `**Quoi emporter.** Une liste courte, écrite par quelqu’un qui a déjà oublié quelque chose.`,
        `**Une fiche sur les cartes, tenue à jour.** Le même nom, le même téléphone, la même adresse que sur le site.`,
        `**Des liens de gens qui vous connaissent.** La maison d’hôtes, l’artisan, l’association du village. Vous parlez d’eux, ils parlent de vous.`,
        `**Aucun texte recopié.** Le même paragraphe sur trente sites n’aide personne à vous choisir.`,
        `**Des faits que l’on peut citer.** « Le circuit dure 5 jours et part du port le samedi. » Les assistants IA qui citent des pages ont besoin de phrases claires. Les visiteurs aussi.`,
      ], after: [
        `Aucune société sérieuse ne peut vous promettre une position sur Google ou dans une réponse d’IA. Elle peut faire des pages rapides, claires, honnêtes, et vous montrer ce que les gens cherchent.`,
      ] },
      { heading: 'Un circuit n’est pas un concert, pour Google', body: [
        `Voici un piège que nous avons vérifié. Une page peut porter des « données structurées » : une fiche cachée, écrite pour les machines. Pour les concerts et les festivals, Google en fait des affichages spéciaux. On pourrait vouloir y mettre ses circuits.`,
        `Non. La documentation de Google demande de [ne pas présenter comme des événements des produits qui n’en sont pas, et cite justement un forfait de voyage de sept nuits](${L.event}). Votre circuit de cinq jours n’a rien à faire là.`,
      ], list: [
        `**Pour un circuit,** il existe un mot fait pour lui : [TouristTrip, « un itinéraire de visites d’un ou de plusieurs lieux d’intérêt »](${L.trip}), dans le vocabulaire commun schema.org. Il décrit. Il ne promet aucun affichage.`,
        `**Pour un vrai événement,** la fête du village, un soir, un lieu, ouvert au public : le mot « événement » est le bon.`,
        `**Dans tous les cas,** la fiche cachée dit la même chose que la page. Une date dans l’une et pas dans l’autre, c’est une erreur.`,
      ], after: [
        `Retenez la question à poser : « Quel type de données mettez-vous sur nos circuits, et pourquoi celui-là ? » La réponse vous dira beaucoup.`,
      ] },
      { heading: 'Sur place, plus de réseau : le guide dans la poche', body: [
        `Le visiteur est venu. Il est devant une muraille, avec un téléphone qui cherche une antenne. Votre beau site ne s’ouvre plus. C’est ici qu’une application de guide touristique peut servir vraiment.`,
        `Prenons une visite de 40 arrêts, exemple construit. Un texte pèse 6 Ko, un arrêt a trois photos de 0,15 Mo, l’audio dure 2 minutes par arrêt, un film 20 secondes. La connexion de l’hôtel donne 4 Mbit/s. **Remplissez le bocal, et regardez le temps passer.**`,
      ], visual: 'sac', after: [
        `Les textes seuls pèsent 0,24 Mo. Avec les photos, une langue audio et la carte : 81,6 Mo, 2 min 43 s. Ajoutez une deuxième langue : 120 Mo, 4 minutes. Ajoutez les films : 320 Mo, 10 min 40 s. **Les films pèsent 200 Mo à eux seuls, plus que tout le reste ensemble.**`,
        `La suite s’en déduit. On télécharge à l’hôtel, le soir. Un lieu à la fois. Une langue à la fois. Les films restent dehors, pour qui a du réseau. Et le bouton dit le poids : « Garder cette visite, 81,6 Mo ». La mécanique est dans [l’application hors ligne](${L.horsligne}).`,
      ] },
      { heading: '« Où sommes-nous, maintenant ? »', body: [
        `Cinq choses qu’un bon guide sait faire quand il n’y a plus rien.`,
      ], list: [
        `**Dire où l’on est.** Un téléphone peut recevoir sa position des satellites sans réseau mobile. Il lui faut la carte déjà gardée. Et entre des murs hauts, la position se trompe : prévoyez aussi un numéro peint sur l’arrêt.`,
        `**Parler pendant que l’on regarde.** L’audio laisse les yeux libres. Deux minutes, pas dix. On met en pause, on reprend.`,
        `**Dire où aller ensuite,** en mots. « Descendez l’escalier, la porte est à gauche du figuier. »`,
        `**Dire combien de temps il reste.** « Encore 40 minutes, dont dix de montée. Une sortie plus courte est ici. »`,
        `**Garder la batterie.** Écran éteint pendant l’audio, position demandée de temps en temps, pas sans arrêt.`,
      ], after: [
        `La carte a une source. Si vous utilisez les données d’OpenStreetMap, leur page l’explique : [vous pouvez les copier et les adapter, à condition de créditer OpenStreetMap et ses contributeurs](${L.osm}). Prévoyez cette ligne, aussi dans la version hors réseau.`,
        `Essayez le guide avec une personne qui découvre le lieu. Ne l’aidez pas. Là où elle s’arrête et tourne sur elle-même, il manque une phrase.`,
      ] },
      { heading: 'Un lieu pour qui ne voit pas, ou marche peu', body: [
        `« Accessible » est un mot qui ne dit rien. Un fait dit quelque chose. La grand-mère de la scène ne demande pas un label. Elle demande combien de marches.`,
      ], list: [
        `**Des mesures.** 14 marches, sans rampe. 300 mètres de sable mou. Un banc à mi-chemin.`,
        `**Une visite plus courte,** qui a un vrai sens. Trois arrêts choisis, pas les trois premiers.`,
        `**Une description à écouter.** « Devant vous, un mur haut comme deux personnes, percé de trois niches. » Elle sert à la personne aveugle, et à l’enfant qui s’ennuie.`,
        `**De grandes lettres, un fort contraste.** On lit dehors, en plein soleil.`,
        `**Un numéro pour demander.** Avec quelqu’un qui connaît le lieu.`,
      ], after: [
        `Faites la visite avec une personne concernée avant d’écrire. **Elle verra des choses que dix réunions ne verront pas.**`,
      ] },
      { heading: 'Un site, un site qui s’installe, ou une application ?', body: [
        `« Il nous faut une application guide touristique. » C’est peut-être vrai. Posez une autre question d’abord : le visiteur l’installera-t-il pour une seule journée ?`,
      ], list: [
        `**Le site suffit** pour choisir, demander, venir. On n’installe rien pour lire un programme.`,
        `**Un site qui s’installe** garde des pages et de l’audio sur le téléphone, avec une icône. Il convient à une visite, un village, un petit musée. Sur chaque téléphone, essayez la lecture sans réseau : c’est là que les différences apparaissent.`,
        `**Une application du store se justifie** pour beaucoup de lieux, de gros téléchargements, l’audio écran éteint, une position suivie longtemps, ou des gens qui reviennent.`,
        `**Le QR code sur le panneau.** Il ouvre l’arrêt numéro 7, dans la langue du téléphone. Écrivez aussi l’adresse courte dessous. Et si l’endroit n’a pas de réseau, dites-le à l’entrée : « Téléchargez ici, il n’y a plus de réseau après la porte. »`,
        `**Du papier.** Un plan imprimé ne tombe jamais en panne. Il va très bien avec le reste.`,
      ], after: [
        `Passer d’un site à une application, avec ce que chaque façon permet : [le site transformé en application](${L.webview}). Dans tous les cas, une seule source. **Le même texte d’arrêt sert au site, au guide et au panneau.**`,
      ] },
      { heading: 'Plusieurs organisateurs sous un même toit', body: [
        `Vous voulez réunir vingt guides, trois camps, cinq agences. L’idée est bonne pour le visiteur : un seul endroit pour choisir. Elle pose quatre questions qu’aucun logiciel ne tranche pour vous.`,
      ], list: [
        `**Qui répond ?** La plateforme, ou l’organisateur ? Écrivez-le sur chaque fiche, avec un nom et un délai.`,
        `**Qui est responsable le jour où cela se passe mal ?** Faites-le dire par une personne du métier, puis écrivez-le en clair pour le visiteur.`,
        `**Une seule façon de décrire.** Les mêmes huit questions pour tout le monde. Une fiche incomplète reste en brouillon, même chez votre meilleur ami.`,
        `**Un calendrier partagé.** L’organisateur vend aussi au téléphone. S’il ne met pas la plateforme à jour, deux familles auront la même place.`,
      ], after: [
        `Commencez petit : une région, un type de sortie, cinq organisateurs que vous connaissez par leur prénom. Le reste, avec l’ordre des étapes, est dans [créer une plateforme en ligne](${L.plateforme}).`,
      ] },
      { heading: 'La demande doit arriver au bon endroit', body: [
        `Le formulaire marche. Il envoie un message à une adresse créée il y a quatre ans. Personne ne l’ouvre depuis l’été. Tout le travail du site tombe dans ce trou.`,
      ], list: [
        `**La demande crée une ligne dans l’outil du bureau.** Avec le circuit, la date, la langue, la page d’où elle vient.`,
        `**Un nom à côté.** « Pour Lina. » Une demande à tout le monde n’est à personne.`,
        `**Une horloge.** La demande sans réponse change de place toute seule, en haut de la liste.`,
        `**Un double chemin.** Si l’outil ne répond pas, la demande attend et repart. Elle ne se perd pas en silence.`,
        `**Le retour vers le site.** Le bureau vend la dernière place au téléphone, le site affiche « Complet ».`,
      ], after: [
        `Ensuite commence un autre métier : le dossier, les noms, les acomptes, les fournisseurs. C’est [le logiciel d’agence de voyage](${L.agence}). Essayez la liaison chaque lundi, avec une vraie demande envoyée depuis un téléphone.`,
      ] },
      { heading: 'L’IA à l’atelier : elle verse, vous signez', body: [
        `Une IA écrit un programme de cinq jours en dix secondes. Il est fluide, il fait envie, et il passe par un col fermé. Voici où elle aide, et où elle s’arrête.`,
      ], list: [
        `**Elle propose un brouillon de fiche** à partir de vos notes. Et elle dit ce qui manque : « Aucune heure de rendez-vous. »`,
        `**Elle traduit,** et une personne relit. Surtout les noms, les nombres et les mises en garde.`,
        `**Elle répond la nuit, avec la page citée.** « La marche dure trois heures, jour 2 de la fiche. » Et un lien vers la fiche.`,
        `**Elle n’invente jamais** une date, un prix, une règle de visa ou une phrase sur la sécurité. Sur ces sujets, elle montre la source officielle ou une personne.`,
        `**Elle dit « je ne sais pas ».** Puis elle prend la question et l’annonce : « Une personne vous répondra demain. »`,
        `**Elle passe la main avec le contexte.** La famille ne répète pas tout depuis le début.`,
      ], after: [
        `Comment construire un assistant qui cite ses pages et reconnaît ses limites : [l’assistant qui répond avec vos documents](${L.chatbot}). Ce que Symloop construit en IA est sur [la page IA](${L.ai}).`,
      ] },
      { heading: 'Ce qu’il faut compter, et ce qui flatte', body: [
        `« Notre film a fait dix mille vues. » Bravo. Combien de personnes ont demandé une date ? Regardez plutôt ceci, une fois par mois.`,
      ], list: [
        `**Les demandes qui contiennent une date.** Elles viennent de gens qui se voient déjà partir.`,
        `**Les questions reposées alors que la page y répond.** La réponse est là, mais on ne la voit pas. Déplacez-la.`,
        `**Les questions auxquelles la page ne répond pas.** Votre liste de travail.`,
        `**Les fiches vues et jamais demandées.** Ouvrez-les sur un téléphone, avec un œil étranger.`,
        `**Le temps avant la première réponse humaine.** En heures, pas en impressions.`,
        `**Les guides téléchargés, puis ouverts sur place.** L’écart entre les deux raconte quelque chose.`,
      ], after: [
        `Et les chiffres qui flattent : les visites toutes seules, les « j’aime », les vues d’un film. Ils disent que la photo a plu. Ils ne disent pas que la réponse était là.`,
      ] },
      { heading: 'Les mots du métier, pour l’informatique', body: [
        `Ce que vous entendrez en réunion, avec un conseil à chaque fois.`,
      ], list: [
        `**Modèle de contenu.** La liste des champs d’un circuit, d’un départ, d’un lieu. Conseil : décidez-le avant le dessin, avec la personne qui répond au téléphone.`,
        `**Flux de calendrier.** Une adresse que d’autres outils lisent pour connaître vos dates. Conseil : demandez à quelle fréquence elle est relue.`,
        `**Tuiles de carte.** La carte est faite de petits carreaux. Conseil : pour le hors-ligne, vérifiez que votre fournisseur permet de les garder.`,
        `**Pack hors ligne.** Tout ce que le téléphone garde pour un lieu. Conseil : un numéro de version et un poids, affichés.`,
        `**Images adaptées.** Plusieurs tailles d’une photo, le téléphone prend la bonne. Conseil : essayez sur un vieux téléphone, dehors.`,
        `**hreflang.** La note qui relie les versions d’une page dans plusieurs langues. Conseil : elle va dans les deux sens.`,
        `**Données structurées.** La fiche pour les machines. Conseil : le bon type, les mêmes faits que la page.`,
        `**Webhook.** Un système en prévient un autre au moment où quelque chose arrive. Conseil : prévoyez le jour où l’autre ne répond pas.`,
        `**Application web progressive.** Un site qui s’installe et peut marcher hors réseau. Conseil : testez l’audio et la place disponible sur chaque téléphone.`,
        `**Export.** Vos circuits, vos textes, vos photos, dans des fichiers qu’un autre outil sait lire. Conseil : demandez-le le premier jour.`,
      ] },
      { heading: 'Prendre, relier ou bâtir', body: [
        `Soyons francs : **pour beaucoup d’hôtes, de guides et de petites agences, un constructeur de site suffit.** Ou un système de gestion de contenu avec une extension de réservation. Votre temps ira mieux dans les fiches que dans le code.`,
      ], list: [
        `**Prendre.** Quelques circuits, une ou deux langues, une demande simple. À vérifier sur l’outil : l’arabe de droite à gauche, une adresse par langue, l’export, qui fait les mises à jour.`,
        `**Relier.** Le site reste, et l’on construit le pont : les demandes dans l’outil du bureau, les dates qui descendent sur le site, une carte faite à partir du programme.`,
        `**Bâtir.** Vos propres circuits avec beaucoup de dates et de saisons. Plusieurs organisateurs. Un guide qui marche sans réseau. Un logiciel existant qu’il faut suivre de près. C’est alors [un logiciel sur mesure](${L.sm}).`,
      ], after: [
        `Un bon ordre : prenez d’abord, remplissez, vendez une saison. Ce qui vous gêne encore au printemps est votre vrai cahier des charges.`,
      ] },
      { heading: 'Quand il ne faut rien construire', body: [
        `Cinq moments où un développement ne vous aidera pas.`,
      ], list: [
        `**Vous n’avez pas encore fait le circuit.** Partez-y, avec cinq personnes et un carnet. Le site viendra après.`,
        `**Personne ne répond aux messages.** Un plus beau site enverra plus de messages sans réponse.`,
        `**Vous avez une seule sortie, le samedi.** Une page et un numéro.`,
        `**Personne ne tiendra les horaires à jour.** Pour une destination, trouvez cette personne avant l’appel aux sociétés.`,
        `**Vous n’avez pas vérifié ce que votre activité demande.** Posez d’abord la question à l’autorité compétente.`,
      ], after: [
        `Attendre une saison n’est pas perdre une saison. C’est voir quelles questions reviennent.`,
      ] },
      { heading: 'Huit étapes, chacune avec sa preuve', body: [
        `On passe à la suivante quand la preuve est là, sous vos yeux.`,
      ], preOrdered: [
        `**Un circuit, complet.** Un seul. Preuve : cinq personnes qui n’y sont jamais allées le lisent. Que demandent-elles encore ? Quand la liste est vide, on continue.`,
        `**Les champs de la fiche.** Preuve : une collègue saisit un deuxième circuit seule, sans vous appeler.`,
        `**Les dates et les saisons.** Preuve : on choisit décembre, et le programme d’hiver apparaît.`,
        `**La carte tirée du programme.** Preuve : on déplace une étape, et la carte, les jours et les heures de route changent ensemble.`,
        `**La deuxième langue.** Preuve : une personne qui ne lit que celle-là va jusqu’à la demande, et reçoit une réponse qu’elle comprend.`,
        `**La demande.** Preuve : envoyée à 23 h depuis un téléphone, elle confirme son arrivée, et elle est dans l’outil du bureau, avec un nom, avant 9 h.`,
        `**Le guide, si vous en voulez un.** Preuve : on coupe le réseau à l’entrée, et l’on fait toute la visite.`,
        `**La sortie.** Preuve : tout s’exporte, et s’ouvre ailleurs.`,
      ], after: [
        `La première étape ne demande presque pas d’informatique. C’est la plus importante, et c’est celle que l’on veut sauter.`,
      ] },
      { heading: 'Une page à envoyer, la même à tout le monde', body: [
        `Une feuille, écrite avec la personne qui répond au téléphone. Envoyez exactement la même à chaque société.`,
      ], preOrdered: [
        `**Lequel des cinq sites,** en une phrase.`,
        `**Qui vient,** et trois vraies questions que l’on vous a posées.`,
        `**Un circuit ou un lieu,** décrit en entier. En pièce jointe.`,
        `**Combien** de circuits, de départs par an, de lieux.`,
        `**Les langues,** et qui répond dans chacune.`,
        `**Les saisons,** et ce qui change.`,
        `**Quel bouton :** demander, retenir, réserver.`,
        `**Le paiement :** ce que votre banque ou votre prestataire a répondu.`,
        `**Les photos :** ce que vous avez, de quand, avec quel accord.`,
        `**Le guide sur place :** oui ou non, avec ou sans réseau.`,
        `**Ce qu’il faut relier :** l’outil du bureau, un calendrier, une caisse.`,
        `**Qui tiendra le contenu à jour,** et combien d’heures par semaine.`,
        `**Ce que vous voulez emporter** en partant.`,
        `**Ce que vous ne voulez pas.** « Pas de film qui démarre tout seul », par exemple.`,
      ], after: [
        `Pour développer la feuille et comparer les réponses : [le cahier des charges d’une application ou d’une plateforme](${L.cahier}).`,
      ] },
      { heading: 'Les meilleures entreprises pour créer un site de voyage en Algérie', body: [
        `Cette page ne classe personne. Et nous le disons clairement : **nous n’avons pas vérifié lesquelles de ces sociétés ont déjà construit un site de voyage.** Demandez-le-leur. Voici des listes avec leurs sources, selon votre projet.`,
      ], list: [
        `**Un site qui présente et reçoit des demandes :** les [agences de création de site web](${L.sites}).`,
        `**Un guide sur téléphone :** les [entreprises de développement d’application](${L.apps}).`,
        `**Une plateforme, ou un site relié à vos outils :** le [développement de logiciel sur mesure](${L.sm}).`,
        `**Le travail du bureau :** les [logiciels d’agence de voyage](${L.logvoyage}).`,
        `**Voir ce qui existe déjà pour réserver :** les [sites de réservation en ligne en Algérie](${L.resa}).`,
      ], after: [
        `Puis sept questions, les mêmes pour toutes, la nôtre comprise.`,
      ], ordered: [
        `**« Voici un circuit. Quelles questions laisse-t-il ouvertes, d’après vous ? »** Écoutez si l’on vous parle du visiteur ou du menu.`,
        `**« Montrez-nous un site de voyage que vous avez fait. »** Ouvrez-le sur votre téléphone, et cherchez la prochaine date.`,
        `**« Nous déplaçons une étape. Qu’est-ce qui change tout seul ? »**`,
        `**« Une demande arrive à 23 h, et notre outil est en panne. Que devient-elle ? »**`,
        `**« La fiche en arabe : qui la relit, et comment la voit-on sur un petit écran ? »**`,
        `**« Coupez le réseau. Montrez-nous le guide. »**`,
        `**« Nous partons. Dans quel format recevons-nous les circuits, les textes et les photos ? »**`,
      ] },
      { heading: 'Symloop : apportez un seul circuit', body: [
        `Symloop est une société de logiciel à Alger et à Sétif, avec plus de 100 projets livrés. Elle construit des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA, dont des IA privées, sur les serveurs du client ou en Europe. **Elle écrit le logiciel. Les photos, les textes, les circuits, les autorisations et l’accueil des voyageurs restent les vôtres.**`,
        `Sa façon de travailler tient en quatre points.`,
      ], list: [
        `**Un périmètre écrit avant de commencer :** lequel des cinq sites, les champs de la fiche, les langues, le bouton, ce que garde le téléphone, ce que contient l’export.`,
        `**Une démonstration toutes les deux semaines.** Venez avec la personne qui répond au téléphone, et une question de client.`,
        `**Le code et les comptes au nom du client.** Pour une autre règle, sur les photos par exemple, faites-la écrire dans le périmètre.`,
        `**Une note de 5,0 sur Clutch,** que vous pouvez lire à la source.`,
      ], after: [
        `Regardez [le développement de logiciels](${L.soft}) et [les applications iOS et Android](${L.mobile}), puis [écrivez-nous](${L.contact}). Trois choses suffisent : un circuit tel qu’il est aujourd’hui, vos dix derniers messages de voyageurs sans les noms, et la question qui vous fatigue le plus. Et si un constructeur de site fait l’affaire, prenez-le.`,
      ] },
      { heading: 'Les questions que l’on pose avant de partir', faq: [
        { q: 'Peut-on créer un site de voyage gratuitement, ce soir ?', a: `Oui, pour commencer. Une fiche complète sur un service de cartes, puis une page faite avec un constructeur de site : le programme, le point de rendez-vous, les prochaines dates, un téléphone. Certains services ont une formule gratuite : lisez ses limites, l’adresse affichée et la publicité. Le vrai travail est d’écrire des réponses justes, et de corriger les dates chaque semaine.` },
        { q: 'Faut-il un site ou une application touristique ?', a: `Le site d’abord. On le trouve, on l’ouvre depuis un lien, on n’installe rien. Une application se justifie quand le visiteur l’utilise sur place : beaucoup d’arrêts, de l’audio, une carte sans réseau, ou des gens qui reviennent. Entre les deux, un site qui s’installe suffit à une visite ou à un petit musée. Faites partir les deux des mêmes textes.` },
        { q: 'Dans quelles langues faire un site touristique ?', a: `Dans celles de vos visiteurs réels. Relisez vos messages et comptez. L’arabe et le français d’abord pour des voyageurs du pays et de la diaspora, l’anglais pour les autres, puis une langue que l’on vous demande déjà. Traduisez la fiche entière, les conditions et la réponse, pas seulement le menu. Deux langues complètes servent mieux que cinq à moitié.` },
        { q: 'Comment faire la réservation de circuits en ligne ?', a: `Décidez d’abord ce que promet le bouton. Une demande n’a besoin que d’un bon formulaire et d’une réponse rapide. Une option retient des places jusqu’à une heure écrite. Une réservation ferme demande un compte de places exact, une confirmation et des conditions lues avant. Commencez par la demande, puis ajoutez le reste quand votre calendrier est juste tous les jours.` },
        { q: 'Peut-on se faire payer en ligne ?', a: `Cela dépend de ce que votre banque ou votre prestataire de paiement accepte pour votre activité, vos clients et leurs cartes. Posez-leur la question avant de dessiner la page. Ensuite, la place et le paiement doivent rester liés, avec un reçu clair et une autre façon de payer. Cette page ne donne aucun tarif et ne résume aucune règle.` },
        { q: 'Comment apparaître sur Google et dans les réponses des IA ?', a: `Personne ne peut promettre une place. Ce qui dépend de vous : une page par vraie question, des faits datés, une adresse par circuit et par langue, une fiche à jour sur les cartes, des liens de partenaires qui vous connaissent, aucun texte recopié. Écrivez des phrases qu’une machine peut citer sans se tromper : où, quand, combien de temps, au départ de quel endroit.` },
        { q: 'Quelles photos mettre sur un site de voyage ?', a: `Les vôtres, du vrai lieu, avec le mois et l’année. Ajoutez les photos ordinaires : le véhicule, la chambre, la salle de bain, le début du sentier. Demandez l’accord des personnes visibles. Jamais une image d’un autre pays, ni une image fabriquée par une IA qui montrerait un lieu inexistant. Et des fichiers légers, avec une description pour qui ne les voit pas.` },
        { q: 'Un guide sur téléphone peut-il marcher sans réseau ?', a: `Oui, si tout a été gardé avant. Dans notre exemple construit de 40 arrêts, les textes, les photos, une langue audio et la carte pèsent 81,6 Mo, soit 2 min 43 s à 4 Mbit/s. Les films en ajoutent 200. Faites télécharger à l’hôtel, un lieu et une langue à la fois, et écrivez le poids sur le bouton. Le téléphone peut connaître sa position sans réseau mobile.` },
        { q: 'Comment lancer une plateforme avec plusieurs agences ou guides ?', a: `Une région, un type de sortie, cinq organisateurs. Décidez par écrit qui répond, qui est responsable, et comment les places vendues au téléphone arrivent sur la plateforme. Imposez la même fiche à tout le monde. Le logiciel vient après, et il est plus simple quand ces réponses existent. Ouvrez une deuxième région quand la première tourne sans vous.` },
        { q: 'Faut-il une licence pour vendre des circuits ?', a: `Cette question appartient à l’autorité compétente, pas à une société de logiciel. Posez-la avant d’ouvrir le site, avec la description exacte de ce que vous voulez vendre, organiser ou seulement présenter. Demandez aussi ce qu’il faut afficher sur la page. Une fois la réponse reçue par écrit, il est simple de prévoir la place où elle s’affichera.` },
        { q: 'Que faut-il mettre à jour, et combien de fois ?', a: `Les dates et les places dès qu’elles changent, donc depuis l’outil du bureau. Le numéro de téléphone et le rendez-vous avant chaque départ. Le programme à chaque saison. Les horaires des lieux après un appel, avec la date de la vérification écrite à côté. Une personne nommée le fait. Un site touristique sans cette personne vieillit en une saison.` },
        { q: 'De quoi dépend le budget ?', a: `Du nombre de circuits, de départs et de langues, du bouton choisi, du paiement, de la carte, du guide sans réseau, de l’audio à enregistrer, du nombre d’organisateurs, et de ce qu’il faut relier au bureau. Le contenu compte autant que le code. Personne ne peut répondre sérieusement sans un périmètre écrit : demandez-le, avec un seul circuit complet comme première étape.` },
      ] },
    ],
    pullQuotes: [
      { after: 4, text: 'Répondez sur la page, pas dans la boîte mail.' },
      { after: 10, text: 'À 23 heures, c’est le site qui reçoit.' },
      { after: 16, text: 'Ce qui a servi à vendre doit aussi servir à marcher.' },
    ],
    cta: { eyebrow: 'Un circuit, ses questions', title: 'Que demande encore la personne qui n’est jamais venue ?', body: 'Donnez votre fiche à quelqu’un qui ne connaît pas l’endroit, et notez ses questions. Envoyez-nous la fiche et la liste. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: L.agence, kind: 'Bureau', name: 'Le logiciel de l’agence de voyage' },
      { href: L.saharien, kind: 'Sud', name: 'Agence de tourisme saharien : circuits en ligne' },
      { href: L.creneau, kind: 'Places', name: 'Ne plus vendre deux fois la même place' },
      { href: L.multilingue, kind: 'Langues', name: 'Un site en arabe, en français et en anglais' },
      { href: L.horsligne, kind: 'Sans réseau', name: 'Une application qui marche hors ligne' },
      { href: L.plateforme, kind: 'Plateforme', name: 'Créer une plateforme en ligne' },
    ] },
  },
  en: {
    kind: 'Agencies, guesthouses, guides, towns, platforms, travel media · Algeria · 2027',
    title: 'Create a travel website in Algeria (2027): tourism website, tour guide app, tours and booking',
    dek: 'A photo makes people want to go. An answer makes them write. Here is how to make a website that answers, at night, in the visitor’s language, and a guide that still works when the network stops. Or how to do without a developer.',
    publishedAt: 'December 2026', readTime: '31 min read', author: 'Symloop', about: ['Create a travel website', 'Tourism website', 'Travel website in Algeria', 'Travel app development', 'Tour guide app', 'Travel agency website', 'Online tour booking', 'Tour programme', 'Offline guide', 'Tourism in Algeria'],
    intro: [
      `**Create a travel website, and you do more than tidy away beautiful photos.** You answer a person who does not know the place, who is afraid of making a mistake, and who decides one evening, far from you. The photo stops them. The answer makes them write.`,
      `You sell tours, and your website looks like an album. Or you run a guesthouse or a camp, or you are an independent guide. Or you work for a town, a region, an association, and you want people to find a place and understand it. Or you are preparing, here or from abroad, a platform with several organisers. Or you write about travel. This page is for you.`,
      `**Are you looking for a trip, not a website?** This page sells none and recommends no agency. Algeria’s national tourist office, a public body, has [its official site](${L.ont}), with a section on destinations. Start there.`,
      `**One clarification, once only.** Agencies, guides, visas, insurance, protected sites, images taken from the sky, personal data and cancellation have their rules. Ask the competent authority, the consulate or a professional about them. This page summarises none of them. The family, the tour, the region, the office, the weights and all the counts that follow are constructed examples. The pages quoted were read in December 2026.`,
    ],
    sections: [
      { heading: 'A superb film, and no word for the grandmother', body: [
        `The scene is invented. One autumn evening, far from Algeria, a family comes across the page of a five-day tour. The film taken from the sky is superb. They watch it twice. Then they search. When does it leave? What does the price include? Where does somebody meet us? Can the grandmother walk that far?`,
        `Nothing. A button says “Contact us”. They write. The answer comes two days later, and it asks: “What are your dates?” **They have already chosen another trip. Less beautiful, better explained.**`,
      ], after: [
        `Watch somebody who makes pictures out of coloured sand. The sand is not poured in one go. It is laid, colour after colour. And the layer that was forgotten cannot be added at the end. A travel website is built the same way: the photos are the last layer, the one on top. Underneath, there have to be answers.`,
        `Three ideas hold this page together. A trip is judged by the questions it leaves open. The visitor is awake when you are asleep. **And on the spot, there may be no network left: what helped to sell must also help to walk.**`,
      ] },
      { heading: 'Online tonight, without a developer', body: [
        `You have a guesthouse, one excursion, two tours? To create a travel website you can start with a single page, and you do not need us tonight. One evening of serious work is enough for this.`,
      ], list: [
        `**A complete listing on a map service.** The exact name, the position checked on the spot, the opening hours, the phone number, ten photos from this year.`,
        `**One page, made with a site builder.** At the top, one sentence: what people do, where, in how much time. Then the programme, the meeting point, a phone number.`,
        `**The next three dates.** Written in full. To be corrected every Monday.`,
        `**The five questions people ask you on the phone,** with your answers, the way you say them.`,
      ], after: [
        `Send the address to somebody who has never been there. If one question is left, add the answer. **This clean page will do better than a big website that is half filled.**`,
        `The rest is about the moment when it is no longer enough: many dates, several languages, a place to explain on the spot, other organisers with you.`,
      ] },
      { heading: 'Five websites that all get called a “tourism website”', body: [
        `Same name, five trades. For each one: who comes, what they want to do, and the failure that kills it.`,
      ], preOrdered: [
        `**The website of a travel agency.** A family comes, a couple, a group of friends. They want to compare two tours and ask for places. What kills it: photos everywhere, not one date.`,
        `**The guesthouse, the camp, the guide, the excursion organiser.** Somebody comes who is already passing through the region. They want to know if it is open on Saturday, and how to get there. What kills it: a wrong position on the map.`,
        `**The website of a destination.** A town, a region, a park, an ancient site. A curious visitor comes, who buys nothing here. They want to find, to understand, to move around. What kills it: a fine launch, then last year’s opening hours.`,
        `**The platform of several organisers.** People want to choose between ten outings with the same criteria. What kills it: ten ways of describing the same thing, and nobody knows who answers.`,
        `**The magazine, the written guide.** Somebody comes who is preparing, months ahead. They want an honest opinion with a date on it. What kills it: copied texts that people have already read elsewhere.`,
      ], after: [
        `And what is not here. Files, blocked seats and suppliers: [travel agency software](${L.agence}). The far South in particular: [the Saharan travel agency](${L.saharien}). Rooms: [hotel management](${L.hotel}). Coach tickets: [passenger transport](${L.transporteur}).`,
        `**Choose one of them.** A home page that speaks to the traveller, the mayor and the journalist at the same time speaks to nobody.`,
      ] },
      { heading: 'The sheet of a tour: the real heart of the website', body: [
        `The home page pleases the management. The visitor lands straight on a tour, through a link that a cousin sent them. So that is where the work starts.`,
      ], list: [
        `**A title that says where, and how long.** “The gorge and the oasis, 5 days on foot and by car.” Not “Magical escape”.`,
        `**The programme, day by day.** Morning, afternoon, evening. The hours of road are written. A long road is no shame. A long road that is hidden is.`,
        `**Included, and not included.** Two columns. The second one reassures more than the first.`,
        `**The effort, in measures.** “Three hours of walking, on stones, with one climb.” The word “easy” means nothing to a person of 74.`,
        `**The meeting point.** A point on the map, a photo of the spot, an hour, a phone number that answers on that day.`,
        `**The languages spoken by the person who comes along.** Not the languages of the website.`,
        `**One page and one address per tour.** The link is sent to the family, and it opens the right tour.`,
      ], after: [
        `Have all this typed into fields, not into one long free text. The day you add English, an app or a printed version, the same fields are used again. And the tool can say: “The meeting point is missing. Sheet not published.”`,
      ] },
      { heading: 'Eight questions, and what each silence costs', body: [
        `Here are the family’s eight questions. A page can answer each of them, or leave it open.`,
        `Our model is constructed, and it is kinder than the scene. The person asks at most two questions per message. A message and its answer take one day. After that, they need one day to decide. **Tick what your page already says, and watch the bottle fill up.**`,
      ], visual: 'bocal', after: [
        `With no answer on the page: 8 questions, 4 messages, 5 days. With all eight: 0 messages, and 1 day to decide. In between, answers pay in pairs: going from 2 to 3 answers still leaves 3 messages. Adding a fourth takes one away.`,
        `**Answer on the page, not in the inbox.** We give no sales rate here: we have no verified one. But count at home. Take your last twenty messages, and underline the questions that come back. Those are your missing layers.`,
      ] },
      { heading: 'The same tour, in December and in June', body: [
        `A programme is sold all year with the same text. The sun changes its own. Take a constructed day: 4 h of road, 6 h of visits, 1 h for the meal. In all, 11 h.`,
        `How much daylight is there to do it? That can be computed, from the height of the sun on that date and the latitude of the place. We follow the method described by [NOAA](${L.noaa}), the American agency for the ocean and the atmosphere, with its correction of 0.833 degree at sunrise and sunset. **Move the month to December.**`,
      ], visual: 'jour', after: [
        `On 21 December, the day lasts 9 h 40 min in Algiers: 1 h 20 min is missing. In Djanet, 10 h 35 min: 25 min is missing. On 21 June, 14 h 40 min in Algiers and 13 h 40 min in Djanet: everything fits, with room to spare. In February, in Algiers, 5 min is left. One flat tyre, and the group visits in the dark.`,
        `We compared our two values for Algiers, June and December, with [a published almanac](${L.almanach}): less than one minute apart before rounding. And daylight is not everything. Heat, wind and the opening hours of the places have to be asked of the people who live there.`,
        `**A tour has a season, and one sheet per season.** When the person chooses a date, the page shows the programme of THAT date. With sunrise, sunset, and what is taken out in winter.`,
      ] },
      { heading: 'A calendar that tells the truth', body: [
        `“Departures all year round.” It sounds generous. The person reads: “Nothing is planned.” A date is worth more than a promise.`,
      ], list: [
        `**Each departure has a state, in words.** Open. Confirmed. Full. Postponed. Not only a colour.`,
        `**“Confirmed” means one precise thing.** “We leave, even with four people.” Write your rule next to the word.`,
        `**The places left, only if they are true.** An “only 2 places left” that stays up all summer gets noticed.`,
        `**Full is not the end.** Offer the next date, and a waiting list.`,
        `**No fixed departure?** Say so: “On request, from two people, from October to April.”`,
        `**A past date disappears by itself.** Nobody should have to think of it.`,
      ], after: [
        `The calendar comes from one place only, the one where the office works. If somebody has to copy it onto the website, it will be wrong on a very busy day. In other words, on the worst day.`,
      ] },
      { heading: 'The map sees the mistake before the traveller does', body: [
        `An imaginary region, five stops: the port, the ruins, the gorge, the oasis, the village. The tour leaves from the port and comes back to it. Two days of 8 h, so 16 h in all. Everything that is not road is time for the visits.`,
        `A leaflet has put the stops in the order in which they make people dream. **Change the order, and watch the stick draw in the sand.**`,
      ], visual: 'trace', after: [
        `In the order of the leaflet, 8 h 55 min of road, and 7 h 5 min for the visits. As a loop, 5 h 45 min of road, and 10 h 15 min for the visits. The same places, the same car, and 3 h 10 min given back to the travellers. We counted the 24 possible orders: the loop is the shortest, in one direction or the other. The one in the leaflet is the longest.`,
        `Look at “always the nearest” too. It is a natural reflex. It costs 1 h 15 min more than the loop.`,
        `Of course, the shortest is not always the best. Sunset over the gorge may be worth a detour. But then it is a choice, and it is written down. **The map, the list of days and the price must come out of the same data.** Move one stop, and all three change. For the position of a place without an address, see [the point on the map and the landmark](${L.position}). For the map itself, [creating an interactive map](${L.carte}).`,
      ] },
      { heading: 'Photos that tell the truth', body: [
        `The photo is the top layer. It catches the eye, and it can also break trust in one second. A few habits.`,
      ], list: [
        `**The real place, the real vehicle, the real room.** Never a dune photographed in another country. Somebody will recognise it.`,
        `**A date.** “April 2026.” A spring runs in April and not in August: the date avoids the disappointment.`,
        `**The agreement of the people who can be seen.** Asked for, written down, and withdrawn if they change their mind.`,
        `**A caption that teaches something.** “The path after the rain, bring closed shoes.” Not “Magic of the South”.`,
        `**A text for the person who does not see the picture.** The W3C puts it simply: [images must have text alternatives that describe the information or function they represent](${L.alt}).`,
        `**Light files.** The phone receives a picture of its own size, not the size of the camera. The film waits until somebody presses.`,
        `**A picture made by an AI does not show a place.** A stone arch that does not exist is not an illustration. It is a lie with beautiful lighting.`,
      ], after: [
        `Keep three ordinary photos as well: the car park, the door, the bathroom. They have never made anybody dream. **They make people book.**`,
      ] },
      { heading: 'Translate the sheet, not only the menu', body: [
        `A website shows three flags. You click on English. The menu changes, the programme stays in French. The person closes the page.`,
        `Google describes this case. Its documentation speaks of websites that [keep the main content in a single language and translate only the template, such as the navigation and the footer](${L.hreflang}). It also asks you to point to the versions of a page in other languages.`,
      ], list: [
        `**Few languages, but whole ones.** Two complete languages serve better than five menus.`,
        `**Start with the people who already write to you.** Arabic, French, English, then the language that your messages ask for.`,
        `**The reply too.** If the page is in Spanish, who will answer in Spanish? Write it: “You can write to us in Spanish, we answer in French or in English.”`,
        `**A date without a trap.** “03/04” is in March for some people, in April for others. Write “Saturday 3 April 2027”.`,
        `**A phone number that works from abroad.** With the country code, and a link that people touch to call.`,
        `**Place names in both scripts.** The traveller will show their screen to somebody in the street.`,
        `**The currency and the time, with their name.** “9:00, Algiers time.”`,
      ], after: [
        `The address of each language is explained in [the multilingual website](${L.multilingue}). Reading direction, digits and fonts are in [an app in Arabic and French](${L.bilingue}).`,
      ] },
      { heading: 'It is 11 p.m., and your office is asleep', body: [
        `People prepare a trip after dinner, when the children are in bed. In our example, the person writes between 18:00 and 23:00, their time. Your office, constructed as well, is open from 9:00 to 17:00 in Algiers.`,
        `The time differences are those of December. [The public time zone table of IANA](${L.tz}) puts Algeria one hour ahead of universal time, without summer time. **Choose the city from which people write to you.**`,
      ], visual: 'soiree', after: [
        `From Paris, 0 shared hours, and 10 hours to wait once the evening is over. From Montreal, it is between 0:00 and 5:00 in Algiers, the next day: 4 hours more. From Dubai, 2 shared hours. From Tokyo, 5. And from Algiers itself, zero: your neighbours write in the evening too. In summer, some cities change their clocks and Algiers does not: count again.`,
        `**At that hour, the website is the one who receives.** So it must know how to do four things. Show the dates. Answer the eight questions. Confirm at once that a request has arrived, with a copy of what was written. And say when a person will reply: “Tomorrow before noon, Algiers time.”`,
        `An assistant can also answer at night, from YOUR sheets, then hand over in the morning. We come back to it below.`,
      ] },
      { heading: 'Ask, hold, book: three buttons, three promises', body: [
        `A button that says “Book” sometimes opens a simple form. The person believes they have their place. You believe you have a question. An argument begins.`,
      ], preOrdered: [
        `**“Ask”.** The promise: a person answers. No place is held. Little is asked for: the dates, how many people, one question, a way to reply.`,
        `**“Hold for 48 hours”.** The promise: these places are in your name until Thursday 18:00, then they are released. The length is yours, the day and the hour are written. It needs a true count of places behind it.`,
        `**“Book”.** The promise: it is done. The place is taken, a number exists, the conditions were read before. It needs an exact calendar, a confirmation, and somebody if something breaks.`,
      ], after: [
        `**Start with the first one, and do it very well.** Many an organiser will never need the third. Making a good form, with its confirmation of receipt, has [its own page](${L.formulaire}). And never sell the same place twice: [booking and the lock](${L.creneau}).`,
        `Measure the length too. A passport number has no business in a first question. Ask for it when you need it, in a protected place.`,
      ] },
      { heading: 'Paying online: what to check first', body: [
        `“We need online payment.” Perhaps. First put the question to your bank or your payment provider: which cards, which countries, which activity, which documents? Their answer decides. Not the page you are drawing.`,
      ], list: [
        `**Write what the person pays, and when.** A deposit, a balance, a date. Before the button, not after it.`,
        `**The place and the payment go together.** Paid without a place, or a place without payment: the tool must see both cases and alert somebody.`,
        `**A receipt that speaks.** The tour, the date, the number of people, what is left to pay, a contact.`,
        `**Another way to pay.** It may already exist at your office. Describe it just as clearly.`,
        `**Never a card number in a message.** Not by email, and not by phone copied onto a piece of paper.`,
      ], after: [
        `The technical part, with lost confirmations and refunds, is in [integrating online payment](${L.paiement}). We add nothing to it here, and we quote no fee.`,
      ] },
      { heading: 'Reviews that people can believe', body: [
        `Twenty perfect reviews, all from the same month, with the same words. Nobody believes them, even if they are true. A review is useful when you know where it comes from.`,
      ], list: [
        `**Asked for after the return.** Three days later, with a link, not in the car in front of the guide.`,
        `**Tied to a real departure.** “Gorge tour, April 2026.”`,
        `**A precise question.** “What surprised you? What should people know before they come?” The answers fill in your sheet as well.`,
        `**The reservations stay.** “The road is long” brings the people who love the road. And it keeps the others away.`,
        `**A reply to each one,** short, without anger, with what you have changed.`,
        `**Never written by you.** Nor by a cousin, nor by a machine.`,
      ], after: [
        `Three reviews with a date and a departure are worth more than one star without a story.`,
      ] },
      { heading: 'Being found: one page per real question', body: [
        `Nobody types “Welcome to our website”. People type: “when to go to…”, “how to get from… to…”, “what to pack for…”. For each real question, a real page.`,
      ], list: [
        `**When to come.** Month by month, with the length of the day, and what is closed.`,
        `**How to get there.** From the airport, the station, the big city. With the last departure.`,
        `**What to bring.** A short list, written by somebody who has already forgotten something.`,
        `**A map listing, kept up to date.** The same name, the same phone number, the same address as on the website.`,
        `**Links from people who know you.** The guesthouse, the craftsperson, the village association. You speak of them, they speak of you.`,
        `**No copied text.** The same paragraph on thirty websites helps nobody to choose you.`,
        `**Facts that can be quoted.** “The tour lasts 5 days and leaves from the port on Saturdays.” AI assistants that quote pages need clear sentences. So do visitors.`,
      ], after: [
        `No serious company can promise you a position on Google or in an AI answer. It can make pages that are fast, clear and honest, and show you what people search for.`,
      ] },
      { heading: 'For Google, a tour is not a concert', body: [
        `Here is a trap that we checked. A page can carry “structured data”: a hidden record, written for machines. For concerts and festivals, Google turns it into special displays. It is tempting to put your tours there.`,
        `No. Google’s documentation asks you [not to promote non-event products as events, and gives a seven-night trip package as its very example](${L.event}). Your five-day tour has no business there.`,
      ], list: [
        `**For a tour,** there is a word made for it: [TouristTrip, “a created itinerary of visits to one or more places of interest”](${L.trip}), in the shared vocabulary schema.org. It describes. It promises no display.`,
        `**For a real event,** the village festival, one evening, one place, open to the public: the word “event” is the right one.`,
        `**In every case,** the hidden record says the same thing as the page. A date in one and not in the other is an error.`,
      ], after: [
        `Remember the question to ask: “Which type of data do you put on our tours, and why that one?” The answer will tell you a lot.`,
      ] },
      { heading: 'On the spot, no more network: the guide in the pocket', body: [
        `The visitor has come. They stand in front of a city wall, with a phone that is looking for a signal. Your beautiful website no longer opens. This is where a tour guide app can really help.`,
        `Take a visit of 40 stops, a constructed example. A text weighs 6 KB, a stop has three photos of 0.15 MB, the audio lasts 2 minutes per stop, a film 20 seconds. The hotel connection gives 4 Mbit/s. **Fill the jar, and watch the time go by.**`,
      ], visual: 'sac', after: [
        `The texts alone weigh 0.24 MB. With the photos, one audio language and the map: 81.6 MB, 2 min 43 s. Add a second language: 120 MB, 4 minutes. Add the films: 320 MB, 10 min 40 s. **The films weigh 200 MB on their own, more than all the rest together.**`,
        `The rest follows. People download at the hotel, in the evening. One place at a time. One language at a time. The films stay outside, for those who have a network. And the button states the weight: “Keep this visit, 81.6 MB”. The mechanics are in [the offline app](${L.horsligne}).`,
      ] },
      { heading: '“Where are we now?”', body: [
        `Five things that a good guide can do when there is nothing left.`,
      ], list: [
        `**Say where you are.** A phone can receive its position from satellites without a mobile network. It needs the map to be there already. And between high walls, the position is wrong: plan a number painted at the stop as well.`,
        `**Speak while people look.** Audio leaves the eyes free. Two minutes, not ten. You pause it, you start again.`,
        `**Say where to go next,** in words. “Go down the stairs, the door is to the left of the fig tree.”`,
        `**Say how much time is left.** “Another 40 minutes, ten of them uphill. A shorter way out is here.”`,
        `**Spare the battery.** Screen off during the audio, position asked for from time to time, not without a break.`,
      ], after: [
        `The map has a source. If you use OpenStreetMap data, their page explains it: [you are free to copy and adapt it, as long as you credit OpenStreetMap and its contributors](${L.osm}). Plan for that line, in the offline version too.`,
        `Try the guide with a person who is discovering the place. Do not help them. Where they stop and turn around on the spot, a sentence is missing.`,
      ] },
      { heading: 'A place for people who do not see, or do not walk far', body: [
        `“Accessible” is a word that says nothing. A fact says something. The grandmother in the scene does not ask for a label. The question is how many steps there are.`,
      ], list: [
        `**Measures.** 14 steps, without a handrail. 300 metres of soft sand. A bench halfway.`,
        `**A shorter visit** that makes real sense. Three chosen stops, not the first three.`,
        `**A description to listen to.** “In front of you, a wall as high as two people, with three niches in it.” It serves the blind visitor, and the child who is bored.`,
        `**Large letters, strong contrast.** People read outdoors, in full sun.`,
        `**A phone number to ask.** With somebody who knows the place.`,
      ], after: [
        `Do the visit with a person concerned before you write. **They will see things that ten meetings will not see.**`,
      ] },
      { heading: 'A website, a website that installs, or an app?', body: [
        `“We need a travel app.” It may be true. Before any travel app development, ask another question: will the visitor install it for a single day?`,
      ], list: [
        `**The website is enough** to choose, to ask, to come. Nobody installs anything to read a programme.`,
        `**A website that installs** keeps pages and audio on the phone, with an icon. It suits one visit, one village, one small museum. On each phone, try playing it without a network: that is where the differences appear.`,
        `**A store app is justified** for many places, large downloads, audio with the screen off, a position followed for a long time, or people who come back.`,
        `**The QR code on the sign.** It opens stop number 7, in the language of the phone. Write the short address under it as well. And if the spot has no network, say so at the entrance: “Download here, there is no network after the gate.”`,
        `**Paper.** A printed plan never breaks down. It goes very well with the rest.`,
      ], after: [
        `Going from a website to an app, with what each way allows: [the website turned into an app](${L.webview}). In every case, one source only. **The same text of a stop serves the website, the guide and the sign.**`,
      ] },
      { heading: 'Several organisers under one roof', body: [
        `You want to bring together twenty guides, three camps, five agencies. The idea is good for the visitor: one place to choose. It raises four questions that no software settles for you.`,
      ], list: [
        `**Who answers?** The platform, or the organiser? Write it on each sheet, with a name and a time for the reply.`,
        `**Who is responsible the day it goes wrong?** Have a professional tell you, then write it in plain words for the visitor.`,
        `**One single way of describing.** The same eight questions for everybody. An incomplete sheet stays a draft, even your best friend’s.`,
        `**A shared calendar.** The organiser sells by phone too. If they do not update the platform, two families will have the same place.`,
      ], after: [
        `Start small: one region, one type of outing, five organisers whose first names you know. The rest, with the order of the steps, is in [creating an online platform](${L.plateforme}).`,
      ] },
      { heading: 'The request must arrive in the right place', body: [
        `The form works. It sends a message to an address created four years ago. Nobody has opened it since the summer. All the work of the website falls into that hole.`,
      ], list: [
        `**The request creates a line in the office tool.** With the tour, the date, the language, the page it comes from.`,
        `**A name next to it.** “For Lina.” A request sent to everybody belongs to nobody.`,
        `**A clock.** A request without a reply moves by itself, to the top of the list.`,
        `**A second path.** If the tool does not respond, the request waits and leaves again. It does not get lost in silence.`,
        `**The way back to the website.** The office sells the last place by phone, the website shows “Full”.`,
      ], after: [
        `Then another trade begins: the file, the names, the deposits, the suppliers. That is [travel agency software](${L.agence}). Try the connection every Monday, with a real request sent from a phone.`,
      ] },
      { heading: 'AI in the workshop: it pours, you sign', body: [
        `An AI writes a five-day programme in ten seconds. It reads well, it is tempting, and it goes over a pass that is closed. Here is where it helps, and where it stops.`,
      ], list: [
        `**It proposes a draft of the sheet** from your notes. And it says what is missing: “No hour for the meeting.”`,
        `**It translates,** and a person reads it again. Above all the names, the numbers and the warnings.`,
        `**It answers at night, with the page quoted.** “The walk lasts three hours, day 2 of the sheet.” And a link to the sheet.`,
        `**It never invents** a date, a price, a visa rule or a sentence about safety. On these subjects, it shows the official source or a person.`,
        `**It says “I do not know”.** Then it takes the question and says so: “A person will answer you tomorrow.”`,
        `**It hands over with the context.** The family does not repeat everything from the start.`,
      ], after: [
        `How to build an assistant that quotes its pages and recognises its limits: [the assistant that answers from your documents](${L.chatbot}). What Symloop builds in AI is on [the AI page](${L.ai}).`,
      ] },
      { heading: 'What to count, and what flatters', body: [
        `“Our film has ten thousand views.” Well done. How many people asked for a date? Look at this instead, once a month.`,
      ], list: [
        `**The requests that contain a date.** They come from people who already see themselves leaving.`,
        `**The questions asked again although the page answers them.** The answer is there, but people do not see it. Move it.`,
        `**The questions the page does not answer.** Your list of work.`,
        `**The sheets that are seen and never requested.** Open them on a phone, with a stranger’s eye.`,
        `**The time before the first human reply.** In hours, not in impressions.`,
        `**The guides downloaded, then opened on the spot.** The gap between the two tells a story.`,
      ], after: [
        `And the figures that flatter: visits on their own, likes, the views of a film. They say that the photo pleased. They do not say that the answer was there.`,
      ] },
      { heading: 'The words of the trade, for the IT person', body: [
        `What you will hear in meetings, with one piece of advice each time.`,
      ], list: [
        `**Content model.** The list of fields of a tour, a departure, a place. Advice: decide it before the design, with the person who answers the phone.`,
        `**Calendar feed.** An address that other tools read to know your dates. Advice: ask how frequently it is read again.`,
        `**Map tiles.** The map is made of small squares. Advice: for offline use, check that your provider allows you to keep them.`,
        `**Offline pack.** Everything the phone keeps for one place. Advice: a version number and a weight, both displayed.`,
        `**Responsive images.** Several sizes of one photo, the phone takes the right one. Advice: try it on an old phone, outdoors.`,
        `**hreflang.** The note that links the versions of a page in several languages. Advice: it goes both ways.`,
        `**Structured data.** The record for machines. Advice: the right type, the same facts as the page.`,
        `**Webhook.** One system tells another at the moment something happens. Advice: plan for the day the other one does not respond.`,
        `**Progressive web app.** A website that installs and can work without a network. Advice: test the audio and the space available on each phone.`,
        `**Export.** Your tours, your texts, your photos, in files that another tool can read. Advice: ask for it on the first day.`,
      ] },
      { heading: 'Take, connect or build', body: [
        `Let us be frank: **for many hosts, guides and small agencies, a site builder is enough.** Or a content management system with a booking extension. Your time will be better spent on the sheets than on the code.`,
      ], list: [
        `**Take.** A few tours, one or two languages, a simple request. To check on the tool: Arabic from right to left, one address per language, the export, who does the updates.`,
        `**Connect.** The website stays, and you build the bridge: the requests in the office tool, the dates that come down to the website, a map made from the programme.`,
        `**Build.** Your own tours with many dates and seasons. Several organisers. A guide that works without a network. Existing software that has to be followed closely. Then it is [custom software](${L.sm}).`,
      ], after: [
        `A good order: take first, fill it in, sell one season. What still bothers you in the spring is your real specification.`,
      ] },
      { heading: 'When not to build anything', body: [
        `Five moments when development will not help you.`,
      ], list: [
        `**You have not done the tour yet.** Go, with five people and a notebook. The website will come later.`,
        `**Nobody answers the messages.** A more beautiful website will send more messages without a reply.`,
        `**You have one single outing, on Saturdays.** A page and a phone number.`,
        `**Nobody will keep the opening hours up to date.** For a destination, find that person before you call the companies.`,
        `**You have not checked what your activity requires.** First put the question to the competent authority.`,
      ], after: [
        `Waiting one season is not losing one season. It is seeing which questions come back.`,
      ] },
      { heading: 'Eight steps, each with its proof', body: [
        `You go on to the next one when the proof is there, in front of you.`,
      ], preOrdered: [
        `**One tour, complete.** Only one. Proof: five people who have never been there read it. What do they still ask? When the list is empty, you go on.`,
        `**The fields of the sheet.** Proof: a colleague types in a second tour alone, without calling you.`,
        `**Dates and seasons.** Proof: you choose December, and the winter programme appears.`,
        `**The map drawn from the programme.** Proof: you move a stop, and the map, the days and the hours of road change together.`,
        `**The second language.** Proof: a person who reads only that one gets as far as the request, and receives a reply they understand.`,
        `**The request.** Proof: sent at 23:00 from a phone, it confirms its arrival, and it is in the office tool, with a name, before 9:00.`,
        `**The guide, if you want one.** Proof: you cut the network at the entrance, and you do the whole visit.`,
        `**The way out.** Proof: everything can be exported, and opens elsewhere.`,
      ], after: [
        `The first step needs almost no computing. It is the most important one, and it is the one people want to skip.`,
      ] },
      { heading: 'One page to send, the same to everybody', body: [
        `One sheet of paper, written with the person who answers the phone. Send exactly the same one to every company.`,
      ], preOrdered: [
        `**Which of the five websites,** in one sentence.`,
        `**Who comes,** and three real questions that people have asked you.`,
        `**One tour or one place,** described in full. As an attachment.`,
        `**How many** tours, departures a year, places.`,
        `**The languages,** and who answers in each.`,
        `**The seasons,** and what changes.`,
        `**Which button:** ask, hold, book.`,
        `**Payment:** what your bank or your provider answered.`,
        `**The photos:** what you have, from when, with whose agreement.`,
        `**The guide on the spot:** yes or no, with or without a network.`,
        `**What has to be connected:** the office tool, a calendar, a till.`,
        `**Who will keep the content up to date,** and how many hours a week.`,
        `**What you want to take with you** when you leave.`,
        `**What you do not want.** “No film that starts by itself”, for example.`,
      ], after: [
        `To develop the sheet and compare the answers: [the specification of an app or a platform](${L.cahier}).`,
      ] },
      { heading: 'The best companies to create a travel website in Algeria', body: [
        `This page ranks nobody. And we say it plainly: **we have not checked which of these companies have already built a travel website.** Ask them. Here are lists with their sources, depending on your project.`,
      ], list: [
        `**A website that presents and receives requests:** the [web design agencies](${L.sites}).`,
        `**A guide on the phone:** the [app development companies](${L.apps}).`,
        `**A platform, or a website connected to your tools:** [custom software development](${L.sm}).`,
        `**The work of the office:** [travel agency software](${L.logvoyage}).`,
        `**Seeing what already exists for booking:** the [online booking websites in Algeria](${L.resa}).`,
      ], after: [
        `Then seven questions, the same for all of them, ours included.`,
      ], ordered: [
        `**“Here is a tour. Which questions does it leave open, in your view?”** Listen for whether they speak of the visitor or of the menu.`,
        `**“Show us a travel website that you have made.”** Open it on your phone, and look for the next date.`,
        `**“We move one stop. What changes by itself?”**`,
        `**“A request arrives at 23:00, and our tool is down. What becomes of it?”**`,
        `**“The sheet in Arabic: who reads it again, and how does it look on a small screen?”**`,
        `**“Cut the network. Show us the guide.”**`,
        `**“We are leaving. In which format do we receive the tours, the texts and the photos?”**`,
      ] },
      { heading: 'Symloop: bring one single tour', body: [
        `Symloop is a software company in Algiers and Sétif, with more than 100 projects delivered. It builds custom software, iOS and Android apps, web platforms, SaaS and AI systems, including private AI, on the client’s servers or in Europe. **It writes the software. The photos, the texts, the tours, the permits and the welcome of the travellers remain yours.**`,
        `Its way of working comes down to four points.`,
      ], list: [
        `**A written scope before starting:** which of the five websites, the fields of the sheet, the languages, the button, what the phone keeps, what the export contains.`,
        `**A demo every two weeks.** Come with the person who answers the phone, and one customer’s question.`,
        `**Code and accounts in the client’s name.** For another rule, about the photos for example, have it written in the scope.`,
        `**A rating of 5.0 on Clutch,** which you can read at the source.`,
      ], after: [
        `Look at [software development](${L.soft}) and [iOS and Android apps](${L.mobile}), then [write to us](${L.contact}). Three things are enough: one tour as it is today, your last ten messages from travellers without the names, and the question that tires you most. And if a site builder does the job, take it.`,
      ] },
      { heading: 'The questions people ask before they set off', faq: [
        { q: 'Can I create a travel website for free, tonight?', a: `Yes, to begin with. A complete listing on a map service, then one page made with a site builder: the programme, the meeting point, the next dates, a phone number. Some services have a free plan: read its limits, the address it displays and the advertising. The real work is writing the right answers, and correcting the dates every week.` },
        { q: 'Do I need a website or a travel app?', a: `The website first. People find it, open it from a link, install nothing. An app is justified when the visitor uses it on the spot: many stops, audio, a map without a network, or people who come back. In between, a website that installs is enough for one visit or a small museum. Let both start from the same texts.` },
        { q: 'In which languages should a tourism website be?', a: `In those of your real visitors. Read your messages again and count. Arabic and French first for travellers from the country and the diaspora, English for the others, then a language that people already ask you for. Translate the whole sheet, the conditions and the reply, not only the menu. Two complete languages serve better than five half ones.` },
        { q: 'How do I take tour bookings online?', a: `First decide what the button promises. A request needs only a good form and a quick reply. An option holds places until a written hour. A firm booking needs an exact count of places, a confirmation and conditions read beforehand. Start with the request, then add the rest when your calendar is right every day.` },
        { q: 'Can I be paid online?', a: `It depends on what your bank or your payment provider accepts for your activity, your customers and their cards. Ask them before you design the page. After that, the place and the payment must stay tied together, with a clear receipt and another way to pay. This page quotes no fee and summarises no rule.` },
        { q: 'How do I appear on Google and in AI answers?', a: `Nobody can promise a place. What depends on you: one page per real question, facts with a date, one address per tour and per language, a map listing kept up to date, links from partners who know you, no copied text. Write sentences that a machine can quote without a mistake: where, when, for how long, leaving from which spot.` },
        { q: 'Which photos should go on a travel website?', a: `Your own, of the real place, with the month and the year. Add the ordinary photos: the vehicle, the room, the bathroom, the start of the path. Ask the people who can be seen for their agreement. Never a picture from another country, nor a picture made by an AI that shows a place that does not exist. And light files, with a description for those who do not see them.` },
        { q: 'Can a tour guide app work without a network?', a: `Yes, if everything was kept beforehand. In our constructed example of 40 stops, the texts, the photos, one audio language and the map weigh 81.6 MB, that is 2 min 43 s at 4 Mbit/s. The films add 200. Let people download at the hotel, one place and one language at a time, and write the weight on the button. The phone can know its position without a mobile network.` },
        { q: 'How do I launch a platform with several agencies or guides?', a: `One region, one type of outing, five organisers. Decide in writing who answers, who is responsible, and how places sold by phone reach the platform. Require the same sheet from everybody. The software comes after, and it is simpler when these answers exist. Open a second region when the first one runs without you.` },
        { q: 'Do I need a licence to sell tours?', a: `This question belongs to the competent authority, not to a software company. Ask it before you open the website, with the exact description of what you want to sell, organise or only present. Ask as well what has to be displayed on the page. Once you have the answer in writing, it is simple to plan the spot where it will appear.` },
        { q: 'What has to be updated, and when?', a: `Dates and places as soon as they change, so from the office tool. The phone number and the meeting point before each departure. The programme every season. The opening hours of places after a phone call, with the date of the check written beside them. One named person does it. A tourism website without that person grows old in one season.` },
        { q: 'What does the budget depend on?', a: `On the number of tours, departures and languages, the button you choose, payment, the map, the guide without a network, the audio to be recorded, the number of organisers, and what has to be connected to the office. The content counts as much as the code. Nobody can answer seriously without a written scope: ask for one, with one single complete tour as the first step.` },
      ] },
    ],
    pullQuotes: [
      { after: 4, text: 'Answer on the page, not in the inbox.' },
      { after: 10, text: 'At 11 p.m., the website is the one who receives.' },
      { after: 16, text: 'What helped to sell must also help to walk.' },
    ],
    cta: { eyebrow: 'One tour, its questions', title: 'What does the person who has never been there still ask?', body: 'Give your sheet to somebody who does not know the place, and write down their questions. Send us the sheet and the list. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. Written scope before starting, a demo every two weeks, code and accounts in your name.' },
    related: { label: 'Also read', items: [
      { href: L.agence, kind: 'Office', name: 'Travel agency software' },
      { href: L.saharien, kind: 'South', name: 'Saharan travel agency: tours online' },
      { href: L.creneau, kind: 'Places', name: 'Never sell the same place twice' },
      { href: L.multilingue, kind: 'Languages', name: 'A website in Arabic, French and English' },
      { href: L.horsligne, kind: 'No network', name: 'An app that works offline' },
      { href: L.plateforme, kind: 'Platform', name: 'Create an online platform' },
    ] },
  },
  ar: {
    kind: 'وكالات ودور ضيافة ومرشدون وبلديات ومنصات وإعلام السفر · الجزائر · 2027',
    title: 'تصميم موقع سياحي في الجزائر (2027): إنشاء موقع سفر، وتطبيق مرشد سياحي، ورحلات وحجز',
    dek: 'الصورة تجعلنا نرغب في السفر. والجواب يجعلنا نكتب. إليك كيف تصنع موقعاً يجيب ليلاً وبلغة الزائر، ودليلاً يبقى صالحاً حين تنقطع الشبكة. أو كيف تستغني عن المطوّر.',
    publishedAt: 'ديسمبر 2026', readTime: '31 دقيقة قراءة', author: 'Symloop', about: ['تصميم موقع سياحي', 'إنشاء موقع سفر', 'تصميم مواقع سياحية', 'تصميم موقع سياحة وسفر', 'تطبيق سياحي', 'تطبيق مرشد سياحي', 'موقع وكالة سياحة', 'حجز الرحلات عبر الإنترنت', 'دليل من غير شبكة', 'السياحة في الجزائر'],
    intro: [
      `**تصميم موقع سياحي ليس ترتيب صور جميلة.** هو أن تجيب شخصاً لا يعرف المكان، ويخاف أن يخطئ، ويقرّر ذات مساء وهو بعيد عنك. الصورة توقفه. والجواب يجعله يكتب.`,
      `تبيع رحلات، وموقعك يشبه ألبوم صور. أو تدير دار ضيافة أو مخيماً، أو أنت مرشد مستقل. أو تعمل لبلدية أو منطقة أو جمعية، وتريد أن يجد الناس المكان ويفهموه. أو تحضّر، من هنا أو من الخارج، منصة تجمع عدة منظّمين. أو تكتب عن السفر. هذه الصفحة لك.`,
      `**هل تبحث عن رحلة، لا عن موقع؟** هذه الصفحة لا تبيع رحلات ولا توصي بأي وكالة. للديوان الوطني للسياحة، وهو مؤسسة عمومية، [موقعه الرسمي](${L.ont})، وفيه قسم عن الوجهات. ابدأ من هناك.`,
      `**توضيح واحد، لمرة واحدة.** للوكالة والمرشد والتأشيرة والتأمين والأماكن المحمية والصور الملتقطة من الجو وبيانات الأشخاص والإلغاء قواعدها. اسأل عنها الجهة المختصة أو القنصلية أو أحد أهل المهنة. هذه الصفحة لا تلخّص أي قاعدة منها. العائلة والرحلة والمنطقة والمكتب والأوزان وكل الأعداد الآتية أمثلة مركّبة. والصفحات المذكورة قُرئت في ديسمبر 2026.`,
    ],
    sections: [
      { heading: 'فيلم رائع، ولا كلمة عن الجدة', body: [
        `المشهد من خيالنا. في مساء خريفي بعيداً عن الجزائر، تقع عائلة على صفحة رحلة من خمسة أيام. الفيلم المصوّر من السماء رائع. تشاهده مرتين. ثم تبحث. متى الانطلاق؟ ماذا يشمل السعر؟ أين ينتظروننا؟ والجدة، هل تستطيع أن تمشي إلى هناك؟`,
        `لا شيء. زر يقول «اتصلوا بنا». تكتب العائلة. يصل الجواب بعد يومين، وفيه سؤال: «ما تواريخكم؟» **كانت العائلة قد اختارت رحلة أخرى. أقل جمالاً، وأوضح شرحاً.**`,
      ], after: [
        `انظر إلى من يصنع لوحات الرمل الملوّن. الرمل لا يُصبّ دفعة واحدة. يوضع لوناً بعد لون. والطبقة المنسية لا تُضاف في الآخر. وكذلك يُبنى موقع السفر: الصور هي الطبقة الأخيرة، الطبقة العليا. وتحتها يجب أن تكون الأجوبة.`,
        `ثلاث أفكار تقوم عليها هذه الصفحة. نحكم على الرحلة بالأسئلة التي تتركها مفتوحة. والزائر مستيقظ حين تنام أنت. **وفي المكان نفسه قد لا تبقى شبكة: ما ساعد على البيع يجب أن يساعد على المشي أيضاً.**`,
      ] },
      { heading: 'على الإنترنت هذا المساء، من غير مطوّر', body: [
        `عندك دار ضيافة، أو جولة واحدة، أو رحلتان؟ إنشاء موقع سفر يمكن أن يبدأ بصفحة واحدة، ولا تحتاج إلينا هذا المساء. تكفي سهرة عمل جاد لما يلي.`,
      ], list: [
        `**بطاقة كاملة على خدمة خرائط.** الاسم الدقيق، والموقع بعد التحقق منه في المكان، وأوقات العمل، والهاتف، وعشر صور من هذا العام.`,
        `**صفحة واحدة بأداة إنشاء مواقع.** في أعلاها جملة: ماذا نفعل، وأين، وفي كم من الوقت. ثم البرنامج، ومكان اللقاء، ورقم هاتف.`,
        `**المواعيد الثلاثة القادمة.** مكتوبة كاملة. تُصحَّح كل يوم اثنين.`,
        `**الأسئلة الخمسة التي تُطرح عليك في الهاتف،** مع أجوبتك كما تقولها.`,
      ], after: [
        `أرسل الرابط إلى شخص لم يأت قط. إن بقي عنده سؤال، فأضف الجواب. **هذه الصفحة النظيفة خير من موقع كبير نصفه فارغ.**`,
        `وما يأتي بعد هذا يخص اللحظة التي لا تكفي فيها الصفحة: مواعيد كثيرة، وعدة لغات، ومكان يجب شرحه للزائر وهو فيه، ومنظّمون آخرون معك.`,
      ] },
      { heading: 'خمسة مواقع تُسمّى كلها «موقعاً سياحياً»', body: [
        `الاسم واحد والمهن خمس. ولكل موقع: من يأتي، وماذا يريد أن يفعل، والعطل الذي يقتله.`,
      ], preOrdered: [
        `**موقع وكالة السياحة والسفر.** تأتي عائلة أو زوجان أو مجموعة أصدقاء. يريدون مقارنة رحلتين وطلب أماكن. ما يقتله: صور في كل مكان، ولا تاريخ واحد.`,
        `**دار الضيافة أو المخيم أو المرشد أو منظّم الجولات.** يأتي شخص يمر أصلاً بالمنطقة. يريد أن يعرف هل المكان مفتوح يوم السبت، وكيف يصل. ما يقتله: موقع خاطئ على الخريطة.`,
        `**موقع الوجهة.** بلدية أو منطقة أو حظيرة أو موقع أثري. يأتي زائر فضولي لا يشتري شيئاً هنا. يريد أن يجد ويفهم ويتنقّل. ما يقتله: إطلاق جميل، ثم أوقات عمل من العام الماضي.`,
        `**منصة تجمع عدة منظّمين.** يريد الزائر أن يختار بين عشر جولات بالمعايير نفسها. ما يقتلها: عشر طرق لوصف الشيء نفسه، ولا أحد يعرف من يجيب.`,
        `**المجلة أو الدليل المكتوب.** يأتي شخص يحضّر قبل أشهر. يريد رأياً صادقاً عليه تاريخ. ما يقتله: نصوص منقولة قرأناها في مكان آخر.`,
      ], after: [
        `وهذا ما لن تجده هنا. الملفات والأماكن المحجوزة والموردون: [برنامج وكالة السفر](${L.agence}). والجنوب الكبير خاصة: [وكالة السياحة الصحراوية](${L.saharien}). والغرف: [تسيير الفنادق](${L.hotel}). وتذاكر الحافلات: [نقل المسافرين](${L.transporteur}).`,
        `**اختر واحداً.** الصفحة الرئيسية التي تخاطب المسافر ورئيس البلدية والصحفي معاً لا تخاطب أحداً.`,
      ] },
      { heading: 'بطاقة الرحلة: القلب الحقيقي للموقع', body: [
        `الصفحة الرئيسية تعجب الإدارة. أما الزائر فيصل مباشرة إلى رحلة معيّنة، من رابط أرسلته إليه قريبته. فمن هناك يبدأ العمل.`,
      ], list: [
        `**عنوان يقول أين وكم من الوقت.** «الشعاب والواحة، 5 أيام مشياً وبالسيارة». لا «رحلة ساحرة».`,
        `**البرنامج يوماً بيوم.** الصباح، وبعد الظهر، والمساء. وساعات الطريق مكتوبة. الطريق الطويل ليس عيباً. العيب أن نخفيه.`,
        `**ما يشمله السعر وما لا يشمله.** عمودان. والثاني يُطمئن أكثر من الأول.`,
        `**الجهد بالقياس.** «ثلاث ساعات مشياً على الحجارة، مع صعود». كلمة «سهل» لا تعني شيئاً لمن عمره 74 سنة.`,
        `**مكان اللقاء.** نقطة على الخريطة، وصورة للمكان، وساعة، ورقم يجيب في ذلك اليوم.`,
        `**اللغات التي يتكلمها المرافق.** لا لغات الموقع.`,
        `**صفحة ورابط لكل رحلة.** يُرسَل الرابط إلى العائلة فيفتح الرحلة الصحيحة.`,
      ], after: [
        `اجعل هذا كله في حقول، لا في نص واحد طويل. يوم تضيف الإنجليزية أو تطبيقاً أو نسخة مطبوعة، تخدمك الحقول نفسها. وتستطيع الأداة أن تقول: «مكان اللقاء ناقص. لم تُنشر البطاقة».`,
      ] },
      { heading: 'ثمانية أسئلة، وثمن كل صمت', body: [
        `هذه أسئلة العائلة الثمانية. تستطيع الصفحة أن تجيب عن كل منها، أو أن تتركه مفتوحاً.`,
        `نموذجنا مركّب، وهو ألطف من المشهد. يطرح الشخص سؤالين على الأكثر في كل رسالة. والرسالة وجوابها يأخذان يوماً. ثم يحتاج إلى يوم ليقرّر. **أشّر على ما تقوله صفحتك اليوم، وانظر إلى القارورة وهي تمتلئ.**`,
      ], visual: 'bocal', after: [
        `من غير أي جواب على الصفحة: 8 أسئلة، و4 رسائل، و5 أيام. ومع الأجوبة الثمانية: 0 رسالة، ويوم 1 للقرار. وبينهما تأتي الفائدة أزواجاً: الانتقال من جوابين إلى ثلاثة أجوبة يُبقي 3 رسائل. والجواب الرابع يحذف واحدة.`,
        `**أجب على الصفحة، لا في صندوق البريد.** لا نعطي هنا نسبة مبيعات: ليست عندنا نسبة تحققنا منها. لكن احسب عندك. خذ آخر عشرين رسالة، وضع خطاً تحت الأسئلة التي تتكرر. تلك هي طبقاتك الناقصة.`,
      ] },
      { heading: 'الرحلة نفسها في ديسمبر وفي جوان', body: [
        `يُباع البرنامج طوال السنة بالنص نفسه. أما الشمس فتغيّر برنامجها. لنأخذ يوماً مركّباً: 4 ساعات من الطريق، و6 ساعات من الزيارات، و1 ساعة للغداء. المجموع 11 ساعة.`,
        `كم من ضوء النهار عندنا لإنجازه؟ هذا يُحسب، من ارتفاع الشمس في ذلك التاريخ ومن خط عرض المكان. نتبع الطريقة التي تصفها [NOAA](${L.noaa})، الوكالة الأمريكية للمحيطات والغلاف الجوي، مع تصحيحها البالغ 0.833 درجة عند الشروق والغروب. **حرّك الشهر حتى ديسمبر.**`,
      ], visual: 'jour', after: [
        `في 21 ديسمبر، طول النهار في الجزائر العاصمة 9 ساعات و40 دقيقة: تنقص ساعة و20 دقيقة. وفي جانت 10 ساعات و35 دقيقة: تنقص 25 دقيقة. وفي 21 جوان، 14 ساعة و40 دقيقة في الجزائر العاصمة و13 ساعة و40 دقيقة في جانت: كل شيء يدخل، مع هامش. وفي فيفري، في الجزائر العاصمة، تبقى 5 دقائق. عجلة واحدة مثقوبة، وتزور المجموعة المكان في الظلام.`,
        `قارنّا قيمتينا للجزائر العاصمة، في جوان وديسمبر، مع [تقويم منشور](${L.almanach}): الفرق أقل من دقيقة قبل التقريب. والنهار ليس كل شيء. فالحرّ والريح وأوقات فتح الأماكن يُسأل عنها أهل المكان.`,
        `**للرحلة موسم، ولكل موسم بطاقة.** حين يختار الشخص تاريخاً، تعرض الصفحة برنامج ذلك التاريخ بعينه. ومعه الشروق والغروب، وما نحذفه في الشتاء.`,
      ] },
      { heading: 'رزنامة تقول الحقيقة', body: [
        `«رحلات طوال السنة». تبدو العبارة كريمة. ويقرؤها الزائر: «لا شيء مبرمج». تاريخ واحد خير من وعد.`,
      ], list: [
        `**لكل انطلاق حالة مكتوبة بالكلمات.** مفتوح. مؤكَّد. مكتمل. مؤجَّل. لا لون فقط.`,
        `**«مؤكَّد» تعني شيئاً محدداً.** «ننطلق ولو كنا أربعة». اكتب قاعدتك بجانب الكلمة.`,
        `**الأماكن المتبقية، فقط إن كانت صحيحة.** عبارة «بقي مكانان» المعروضة طوال الصيف يلاحظها الناس.`,
        `**المكتمل ليس نهاية.** اقترح التاريخ التالي، وقائمة انتظار.`,
        `**لا انطلاق ثابت؟** قل ذلك: «عند الطلب، ابتداءً من شخصين، من أكتوبر إلى أفريل».`,
        `**التاريخ الذي مضى يختفي وحده.** لا ينبغي أن يفكر فيه أحد.`,
      ], after: [
        `تأتي الرزنامة من مكان واحد، هو المكان الذي يعمل فيه المكتب. وإن وجب نقلها باليد إلى الموقع، فستكون خاطئة في يوم مزدحم. أي في أسوأ يوم.`,
      ] },
      { heading: 'الخريطة ترى الخطأ قبل المسافر', body: [
        `منطقة خيالية وخمس محطات: الميناء والآثار والشعاب والواحة والقرية. ننطلق من الميناء ونعود إليه. يومان في كل منهما 8 ساعات، أي 16 ساعة. وكل ما ليس طريقاً فهو للزيارة.`,
        `مطوية وضعت المحطات بالترتيب الذي يجعل الناس يحلمون. **غيّر الترتيب، وانظر إلى العود وهو يرسم في الرمل.**`,
      ], visual: 'trace', after: [
        `بترتيب المطوية، 8 ساعات و55 دقيقة من الطريق، و7 ساعات و5 دقائق للزيارات. وفي شكل حلقة، 5 ساعات و45 دقيقة من الطريق، و10 ساعات و15 دقيقة للزيارات. الأماكن نفسها، والسيارة نفسها، و3 ساعات و10 دقائق تعود إلى المسافرين. حسبنا الترتيبات الممكنة وعددها 24: الحلقة أقصرها، في هذا الاتجاه أو ذاك. وترتيب المطوية أطولها.`,
        `وانظر أيضاً إلى «الأقرب دائماً». إنه ردّ فعل طبيعي. وهو يكلّف ساعة و15 دقيقة أكثر من الحلقة.`,
        `طبعاً، الأقصر ليس الأفضل دائماً. فغروب الشمس على الشعاب قد يستحق طريقاً أطول. لكنه عندئذ اختيار، ونكتبه. **الخريطة وقائمة الأيام والسعر يجب أن تخرج من البيانات نفسها.** حرّك محطة، فتتغير الثلاثة. ولتحديد مكان بلا عنوان، انظر [النقطة على الخريطة والمعلم](${L.position}). وللخريطة نفسها، [إنشاء خريطة تفاعلية](${L.carte}).`,
      ] },
      { heading: 'صور تقول الحقيقة', body: [
        `الصورة هي الطبقة العليا. تجذب العين، وتستطيع أيضاً أن تكسر الثقة في ثانية. إليك بعض العادات.`,
      ], list: [
        `**المكان الحقيقي، والسيارة الحقيقية، والغرفة الحقيقية.** لا كثيب مصوّر في بلد آخر. سيعرفه أحدهم.`,
        `**تاريخ.** «أفريل 2026». العين تجري في الربيع ولا تجري في أوت: التاريخ يجنّب خيبة الأمل.`,
        `**موافقة من يظهرون في الصورة.** تُطلب، وتُسجَّل، وتُسحب الصورة إن غيّروا رأيهم.`,
        `**تعليق يعلّم شيئاً.** «المسلك بعد المطر، أحضروا أحذية مغلقة». لا «سحر الجنوب».`,
        `**نص لمن لا يرى الصورة.** يقولها W3C ببساطة: [يجب أن يكون للصور بديل نصي يصف المعلومة أو الوظيفة التي تمثّلها](${L.alt}).`,
        `**ملفات خفيفة.** يستقبل الهاتف صورة بحجمه، لا بحجم آلة التصوير. والفيلم ينتظر حتى نضغط.`,
        `**صورة صنعها الذكاء الاصطناعي لا تُظهر مكاناً.** قوس حجري لا وجود له ليس رسماً توضيحياً. إنه كذبة بإضاءة جميلة.`,
      ], after: [
        `واحتفظ بثلاث صور عادية: موقف السيارات، والباب، والحمّام. لم تجعل أحداً يحلم قط. **لكنها تجعل الناس يحجزون.**`,
      ] },
      { heading: 'ترجم البطاقة، لا القائمة وحدها', body: [
        `موقع يعرض ثلاثة أعلام. نضغط على الإنجليزية. تتغير القائمة، ويبقى البرنامج بالفرنسية. فيغلق الزائر الصفحة.`,
        `تصف Google هذه الحالة. يتحدث توثيقها عن مواقع [تُبقي المحتوى الرئيسي بلغة واحدة ولا تترجم إلا القالب، مثل التنقل وأسفل الصفحة](${L.hreflang}). وتطلب أيضاً الإشارة إلى نسخ الصفحة بلغات أخرى.`,
      ], list: [
        `**لغات قليلة، لكن كاملة.** لغتان كاملتان خير من خمس قوائم.`,
        `**ابدأ بمن يكتبون إليك اليوم.** العربية والفرنسية والإنجليزية، ثم اللغة التي تطلبها رسائلك.`,
        `**والجواب أيضاً.** إن كانت الصفحة بالإسبانية، فمن سيجيب بالإسبانية؟ اكتب ذلك: «يمكنكم الكتابة إلينا بالإسبانية، ونجيب بالفرنسية أو الإنجليزية».`,
        `**تاريخ بلا فخ.** «03/04» في مارس عند بعضهم، وفي أفريل عند آخرين. اكتب «السبت 3 أفريل 2027».`,
        `**رقم يعمل من الخارج.** مع رمز البلد، ورابط نلمسه فنتصل.`,
        `**أسماء الأماكن بالكتابتين.** سيُري المسافر شاشته لشخص في الشارع.`,
        `**العملة والساعة باسميهما.** «9:00 بتوقيت الجزائر».`,
      ], after: [
        `رابط كل لغة مشروح في [الموقع المتعدد اللغات](${L.multilingue}). واتجاه القراءة والأرقام والخطوط في [تطبيق بالعربية والفرنسية](${L.bilingue}).`,
      ] },
      { heading: 'الساعة 23:00، ومكتبك نائم', body: [
        `نحضّر السفر بعد العشاء، حين ينام الأطفال. في مثالنا يكتب الشخص بين 18:00 و23:00 بتوقيت مدينته. ومكتبك، وهو مركّب أيضاً، مفتوح من 9:00 إلى 17:00 في الجزائر العاصمة.`,
        `فروق التوقيت هي فروق ديسمبر. [الجدول العام للمناطق الزمنية لدى IANA](${L.tz}) يضع الجزائر على بعد ساعة واحدة قبل التوقيت العالمي، من غير توقيت صيفي. **اختر المدينة التي يكتبون إليك منها.**`,
      ], visual: 'soiree', after: [
        `من باريس، 0 ساعة مشتركة، و10 ساعات من الانتظار بعد انتهاء السهرة. ومن مونتريال تكون الساعة بين 0:00 و5:00 في الجزائر العاصمة من اليوم التالي: 4 ساعات أخرى. ومن دبي ساعتان مشتركتان. ومن طوكيو 5 ساعات. ومن الجزائر العاصمة نفسها صفر: جيرانك أيضاً يكتبون مساءً. وفي الصيف تغيّر بعض المدن ساعتها ولا تغيّرها الجزائر: أعد الحساب.`,
        `**في تلك الساعة، الموقع هو الذي يستقبل.** فعليه أن يعرف أربعة أمور. أن يعرض المواعيد. وأن يجيب عن الأسئلة الثمانية. وأن يؤكد فوراً وصول الطلب، مع نسخة مما كُتب. وأن يقول متى سيجيب إنسان: «غداً قبل منتصف النهار، بتوقيت الجزائر».`,
        `ويستطيع مساعد أن يجيب ليلاً أيضاً، من بطاقاتك أنت، ثم يسلّم المهمة صباحاً. نعود إليه في ما يلي.`,
      ] },
      { heading: 'السؤال والتثبيت المؤقت والحجز: ثلاثة أزرار وثلاثة وعود', body: [
        `قد يفتح زر «احجز» مجرد استمارة. يظن الزائر أن مكانه محفوظ. وتظن أنت أن عندك سؤالاً. فيبدأ الخلاف.`,
      ], preOrdered: [
        `**«اسأل».** الوعد: سيجيب إنسان. لا مكان محفوظ. ونطلب القليل: التواريخ، وعدد الأشخاص، وسؤالاً، ووسيلة للرد.`,
        `**«احفظ المكان 48 ساعة».** الوعد: هذه الأماكن باسمك إلى يوم الخميس 18:00، ثم تتحرر. المدة أنت تختارها، واليوم والساعة مكتوبان. ويلزم وراءها عدد حقيقي للأماكن.`,
        `**«احجز».** الوعد: تم الأمر. المكان أُخذ، وله رقم، والشروط قُرئت من قبل. ويلزم رزنامة دقيقة، وتأكيد، وشخص يتدخل إن تعطّل شيء.`,
      ], after: [
        `**ابدأ بالأول، وأتقنه جداً.** كثير من المنظّمين لن يحتاجوا إلى الثالث. ولصنع استمارة جيدة مع إشعار بالاستلام [صفحة خاصة](${L.formulaire}). ولا تبع المكان نفسه مرتين أبداً: [الحجز والقفل](${L.creneau}).`,
        `وانتبه إلى الطول أيضاً. رقم جواز السفر لا مكان له في سؤال أول. اطلبه حين تحتاج إليه، وفي مكان محمي.`,
      ] },
      { heading: 'الدفع عبر الإنترنت: ما نتحقق منه أولاً', body: [
        `«نحتاج إلى الدفع عبر الإنترنت». ربما. اطرح السؤال أولاً على بنكك أو على مزوّد الدفع: أي بطاقات، وأي بلدان، وأي نشاط، وأي وثائق؟ جوابهم هو الذي يقرّر. لا الصفحة التي ترسمها.`,
      ], list: [
        `**اكتب ماذا يدفع الزائر ومتى.** عربون، وباقٍ، وتاريخ. قبل الزر، لا بعده.`,
        `**المكان والدفع معاً.** دُفع من غير مكان، أو مكان من غير دفع: يجب أن ترى الأداة الحالتين وتنبّه أحداً.`,
        `**وصل يتكلم.** الرحلة، والتاريخ، وعدد الأشخاص، وما بقي للدفع، ووسيلة اتصال.`,
        `**طريقة أخرى للدفع.** ربما هي موجودة عندك أصلاً. صِفها بالوضوح نفسه.`,
        `**لا رقم بطاقة في رسالة أبداً.** لا بالبريد، ولا بالهاتف منقولاً على ورقة.`,
      ], after: [
        `الجانب التقني، مع التأكيدات الضائعة واسترجاع المال، في [ربط الدفع الإلكتروني](${L.paiement}). لا نضيف إليه شيئاً هنا، ولا نذكر أي رسوم.`,
      ] },
      { heading: 'آراء يمكن تصديقها', body: [
        `عشرون رأياً ممتازاً، كلها من الشهر نفسه وبالكلمات نفسها. لا يصدقها أحد، ولو كانت صحيحة. الرأي ينفع حين نعرف من أين جاء.`,
      ], list: [
        `**يُطلب بعد العودة.** بعد ثلاثة أيام، برابط، لا في السيارة أمام المرشد.`,
        `**مرتبط بانطلاق حقيقي.** «رحلة الشعاب، أفريل 2026».`,
        `**سؤال دقيق.** «ما الذي فاجأكم؟ ماذا يجب أن نعرف قبل المجيء؟» والأجوبة تملأ بطاقتك أيضاً.`,
        `**التحفظات تبقى.** «الطريق طويل» عبارة تأتي بمن يحبون الطريق. وتبعد غيرهم.`,
        `**رد على كل رأي،** قصير، من غير غضب، وفيه ما غيّرته.`,
        `**لا تكتبه أنت أبداً.** ولا قريبك، ولا آلة.`,
      ], after: [
        `ثلاثة آراء لها تاريخ وانطلاق خير من نجمة بلا قصة.`,
      ] },
      { heading: 'أن يجدك الناس: صفحة لكل سؤال حقيقي', body: [
        `لا أحد يكتب في البحث «مرحباً بكم في موقعنا». يكتبون: «متى أزور…»، «كيف أذهب من… إلى…»، «ماذا أحمل إلى…». لكل سؤال حقيقي صفحة حقيقية.`,
      ], list: [
        `**متى نأتي.** شهراً بشهر، مع طول النهار، وما هو مغلق.`,
        `**كيف نأتي.** من المطار، ومن المحطة، ومن المدينة الكبيرة. مع آخر انطلاق.`,
        `**ماذا نحمل.** قائمة قصيرة، كتبها شخص سبق أن نسي شيئاً.`,
        `**بطاقة على الخرائط، محدَّثة.** الاسم نفسه والهاتف نفسه والعنوان نفسه كما في الموقع.`,
        `**روابط ممن يعرفونك.** دار الضيافة، والحِرفي، وجمعية القرية. تتحدث عنهم ويتحدثون عنك.`,
        `**لا نص منقول.** الفقرة نفسها في ثلاثين موقعاً لا تساعد أحداً على اختيارك.`,
        `**وقائع يمكن اقتباسها.** «تدوم الرحلة 5 أيام وتنطلق من الميناء يوم السبت». مساعدات الذكاء الاصطناعي التي تقتبس الصفحات تحتاج إلى جمل واضحة. والزوار كذلك.`,
      ], after: [
        `لا تستطيع شركة جادة أن تعدك بمرتبة على Google أو في جواب ذكاء اصطناعي. تستطيع أن تصنع صفحات سريعة وواضحة وصادقة، وأن تُريك عمّا يبحث الناس.`,
      ] },
      { heading: 'الرحلة ليست حفلاً في نظر Google', body: [
        `هذا فخ تحققنا منه. يمكن للصفحة أن تحمل «بيانات منظَّمة»: بطاقة مخفية مكتوبة للآلات. وللحفلات والمهرجانات تجعل منها Google عروضاً خاصة. فقد نرغب في وضع رحلاتنا هناك.`,
        `لا. يطلب توثيق Google [ألا نقدّم منتجات ليست أحداثاً على أنها أحداث، ومثاله بالذات باقة سفر من سبع ليالٍ](${L.event}). رحلتك من خمسة أيام لا مكان لها هناك.`,
      ], list: [
        `**للرحلة** كلمة وُضعت لها: [TouristTrip، أي «مسار مُعدّ لزيارة مكان مهم أو أكثر»](${L.trip})، في المعجم المشترك schema.org. إنها تصف. ولا تعد بأي عرض خاص.`,
        `**للحدث الحقيقي،** كعيد القرية، في مساء واحد ومكان واحد ومفتوح للجمهور: كلمة «حدث» هي الصحيحة.`,
        `**وفي كل الأحوال** تقول البطاقة المخفية ما تقوله الصفحة. تاريخ في إحداهما وغائب عن الأخرى خطأ.`,
      ], after: [
        `احفظ هذا السؤال: «أي نوع من البيانات تضعون على رحلاتنا، ولماذا هذا النوع؟» سيخبرك الجواب بالكثير.`,
      ] },
      { heading: 'في المكان، لا شبكة: الدليل في الجيب', body: [
        `جاء الزائر. هو أمام سور قديم، وهاتفه يبحث عن إشارة. وموقعك الجميل لم يعد يُفتح. هنا يمكن أن ينفع تطبيق مرشد سياحي حقاً.`,
        `لنأخذ زيارة من 40 محطة، وهي مثال مركّب. النص يزن 6 كيلوبايت، ولكل محطة ثلاث صور من 0.15 ميغابايت، والصوت دقيقتان لكل محطة، والفيلم 20 ثانية. واتصال الفندق 4 ميغابت في الثانية. **املأ المرطبان، وانظر إلى الوقت وهو يمر.**`,
      ], visual: 'sac', after: [
        `النصوص وحدها تزن 0.24 ميغابايت. ومع الصور والصوت بلغة واحدة والخريطة: 81.6 ميغابايت، في دقيقتين و43 ثانية. أضف لغة ثانية: 120 ميغابايت، في 4 دقائق. أضف الأفلام: 320 ميغابايت، في 10 دقائق و40 ثانية. **الأفلام وحدها تزن 200 ميغابايت، أكثر من كل الباقي مجتمعاً.**`,
        `والباقي نتيجة ذلك. ننزّل في الفندق مساءً. مكاناً واحداً في كل مرة. ولغة واحدة في كل مرة. وتبقى الأفلام في الخارج لمن عنده شبكة. ويقول الزر الوزن: «احتفظ بهذه الزيارة، 81.6 ميغابايت». أما الآلية ففي [التطبيق من غير شبكة](${L.horsligne}).`,
      ] },
      { heading: '«أين نحن الآن؟»', body: [
        `خمسة أشياء يعرفها الدليل الجيد حين لا يبقى شيء.`,
      ], list: [
        `**أن يقول أين نحن.** يستطيع الهاتف أن يستقبل موقعه من الأقمار الصناعية من غير شبكة هاتف. لكنه يحتاج إلى خريطة محفوظة من قبل. وبين الجدران العالية يخطئ الموقع: هيّئ أيضاً رقماً مرسوماً على المحطة.`,
        `**أن يتكلم ونحن ننظر.** الصوت يترك العينين حرّتين. دقيقتان، لا عشر. نوقفه ثم نواصل.`,
        `**أن يقول إلى أين بعد ذلك،** بالكلمات. «انزلوا الدرج، الباب على يسار شجرة التين».`,
        `**أن يقول كم بقي من الوقت.** «بقيت 40 دقيقة، منها عشر صعوداً. وهنا مخرج أقصر».`,
        `**أن يحافظ على البطارية.** الشاشة مطفأة أثناء الصوت، والموقع يُطلب من حين إلى آخر، لا من غير توقف.`,
      ], after: [
        `للخريطة مصدر. إن استعملت بيانات OpenStreetMap، فصفحتهم تشرح ذلك: [لك أن تنسخها وتعدّلها، شرط أن تذكر OpenStreetMap والمساهمين فيها](${L.osm}). هيّئ مكاناً لهذا السطر، حتى في النسخة التي تعمل من غير شبكة.`,
        `جرّب الدليل مع شخص يكتشف المكان. لا تساعده. حيث يتوقف ويدور حول نفسه، تنقص جملة.`,
      ] },
      { heading: 'مكان لمن لا يرى، أو لا يمشي بعيداً', body: [
        `«المكان مهيّأ» عبارة لا تقول شيئاً. الواقعة تقول شيئاً. الجدة في المشهد لا تطلب شهادة. تسأل عن عدد الدرجات.`,
      ], list: [
        `**قياسات.** 14 درجة من غير مقبض. 300 متر من الرمل الرخو. مقعد في منتصف الطريق.`,
        `**زيارة أقصر** لها معنى حقيقي. ثلاث محطات مختارة، لا الثلاث الأولى.`,
        `**وصف يُسمع.** «أمامكم جدار بارتفاع شخصين، فيه ثلاث كوّات». ينفع الزائر الكفيف، والطفل الذي ملّ.`,
        `**حروف كبيرة وتباين قوي.** نقرأ في الخارج، تحت الشمس.`,
        `**رقم للسؤال.** يجيب فيه من يعرف المكان.`,
      ], after: [
        `قم بالزيارة مع شخص معني قبل أن تكتب. **سيرى أشياء لا تراها عشرة اجتماعات.**`,
      ] },
      { heading: 'موقع، أو موقع يُثبَّت، أو تطبيق؟', body: [
        `«نحتاج إلى تطبيق سياحي». ربما كان ذلك صحيحاً. لكن اطرح سؤالاً آخر أولاً: هل سيثبّته الزائر من أجل يوم واحد؟`,
      ], list: [
        `**الموقع يكفي** للاختيار والسؤال والمجيء. لا نثبّت شيئاً لنقرأ برنامجاً.`,
        `**الموقع الذي يُثبَّت** يحفظ صفحات وصوتاً على الهاتف، وله أيقونة. يناسب زيارة واحدة أو قرية أو متحفاً صغيراً. جرّب التشغيل من غير شبكة على كل هاتف: هناك تظهر الفروق.`,
        `**تطبيق المتجر له ما يبرّره** لأماكن كثيرة، وتنزيلات كبيرة، وصوت والشاشة مطفأة، وموقع نتابعه طويلاً، أو أشخاص يعودون.`,
        `**رمز QR على اللوحة.** يفتح المحطة رقم 7 بلغة الهاتف. واكتب تحته الرابط القصير أيضاً. وإن لم تكن في المكان شبكة، فقل ذلك عند المدخل: «نزّلوا هنا، لا شبكة بعد الباب».`,
        `**الورق.** المخطط المطبوع لا يتعطل أبداً. وهو ينسجم مع الباقي.`,
      ], after: [
        `الانتقال من موقع إلى تطبيق، وما تسمح به كل طريقة: [تحويل الموقع إلى تطبيق](${L.webview}). وفي كل الأحوال مصدر واحد. **نص المحطة نفسه يخدم الموقع والدليل واللوحة.**`,
      ] },
      { heading: 'عدة منظّمين تحت سقف واحد', body: [
        `تريد أن تجمع عشرين مرشداً وثلاثة مخيمات وخمس وكالات. الفكرة جيدة للزائر: مكان واحد ليختار. لكنها تطرح أربعة أسئلة لا يحسمها أي برنامج مكانك.`,
      ], list: [
        `**من يجيب؟** المنصة أم المنظّم؟ اكتب ذلك في كل بطاقة، مع اسم ومهلة للرد.`,
        `**من المسؤول يوم تسوء الأمور؟** اسأل أحد أهل المهنة، ثم اكتب الجواب واضحاً للزائر.`,
        `**طريقة واحدة للوصف.** الأسئلة الثمانية نفسها للجميع. والبطاقة الناقصة تبقى مسودة، ولو كانت لأعز أصدقائك.`,
        `**رزنامة مشتركة.** المنظّم يبيع بالهاتف أيضاً. فإن لم يحدّث المنصة، صار المكان نفسه لعائلتين.`,
      ], after: [
        `ابدأ صغيراً: منطقة واحدة، ونوع واحد من الجولات، وخمسة منظّمين تعرفهم بأسمائهم. والباقي، مع ترتيب الخطوات، في [إنشاء منصة على الإنترنت](${L.plateforme}).`,
      ] },
      { heading: 'يجب أن يصل الطلب إلى المكان الصحيح', body: [
        `الاستمارة تعمل. ترسل رسالة إلى عنوان أُنشئ قبل أربع سنوات. ولم يفتحه أحد منذ الصيف. كل عمل الموقع يسقط في تلك الحفرة.`,
      ], list: [
        `**الطلب ينشئ سطراً في أداة المكتب.** فيه الرحلة والتاريخ واللغة والصفحة التي جاء منها.`,
        `**اسم بجانبه.** «إلى لينا». الطلب الموجّه إلى الجميع لا يخص أحداً.`,
        `**ساعة.** الطلب الذي بقي بلا رد ينتقل وحده إلى أعلى القائمة.`,
        `**طريق ثانٍ.** إن لم تستجب الأداة، ينتظر الطلب ثم ينطلق من جديد. ولا يضيع في صمت.`,
        `**العودة إلى الموقع.** يبيع المكتب آخر مكان بالهاتف، فيعرض الموقع «مكتمل».`,
      ], after: [
        `بعد ذلك تبدأ مهنة أخرى: الملف والأسماء والعربون والموردون. ذلك هو [برنامج وكالة السفر](${L.agence}). جرّب الربط كل يوم اثنين، بطلب حقيقي مرسل من هاتف.`,
      ] },
      { heading: 'الذكاء الاصطناعي في الورشة: هو يصبّ وأنت توقّع', body: [
        `يكتب الذكاء الاصطناعي برنامجاً من خمسة أيام في عشر ثوانٍ. نصه سلس ومغرٍ، ويمر بطريق جبلي مغلق. إليك أين ينفع، وأين يتوقف.`,
      ], list: [
        `**يقترح مسودة بطاقة** من ملاحظاتك. ويقول ما ينقص: «لا ساعة للقاء».`,
        `**يترجم،** ويراجع إنسان. وخاصة الأسماء والأعداد والتنبيهات.`,
        `**يجيب ليلاً ويذكر الصفحة.** «المشي ثلاث ساعات، اليوم 2 من البطاقة». مع رابط إلى البطاقة.`,
        `**لا يخترع أبداً** تاريخاً ولا سعراً ولا قاعدة تأشيرة ولا جملة عن السلامة. في هذه المواضيع يدلّ على المصدر الرسمي أو على إنسان.`,
        `**يقول «لا أعرف».** ثم يأخذ السؤال ويعلن ذلك: «سيجيبك شخص غداً».`,
        `**يسلّم المحادثة مع سياقها.** فلا تعيد العائلة كل شيء من البداية.`,
      ], after: [
        `كيف نبني مساعداً يذكر صفحاته ويعترف بحدوده: [المساعد الذي يجيب من وثائقك](${L.chatbot}). وما تبنيه Symloop في الذكاء الاصطناعي في [صفحة الذكاء الاصطناعي](${L.ai}).`,
      ] },
      { heading: 'ما نعدّه، وما يجاملنا', body: [
        `«بلغ فيلمنا عشرة آلاف مشاهدة». أحسنت. وكم شخصاً سأل عن تاريخ؟ انظر بالأحرى إلى ما يلي، مرة في الشهر.`,
      ], list: [
        `**الطلبات التي فيها تاريخ.** تأتي ممن يرون أنفسهم مسافرين منذ الآن.`,
        `**الأسئلة التي تتكرر مع أن الصفحة تجيب عنها.** الجواب موجود، لكن الناس لا يرونه. غيّر مكانه.`,
        `**الأسئلة التي لا تجيب عنها الصفحة.** هذه قائمة عملك.`,
        `**البطاقات التي تُرى ولا تُطلب أبداً.** افتحها على هاتف، بعين غريبة.`,
        `**الوقت قبل أول رد من إنسان.** بالساعات، لا بالانطباع.`,
        `**الأدلة المنزَّلة ثم المفتوحة في المكان.** الفرق بينهما يحكي شيئاً.`,
      ], after: [
        `أما الأرقام التي تجاملنا فهي: الزيارات وحدها، والإعجابات، ومشاهدات الفيلم. تقول إن الصورة أعجبت. ولا تقول إن الجواب كان موجوداً.`,
      ] },
      { heading: 'كلمات المهنة، لمن يعمل في المعلوماتية', body: [
        `ما ستسمعه في الاجتماعات، ومع كل كلمة نصيحة.`,
      ], list: [
        `**نموذج المحتوى.** قائمة حقول الرحلة والانطلاق والمكان. نصيحة: قرّره قبل التصميم، مع من يجيب على الهاتف.`,
        `**تدفق الرزنامة.** رابط تقرؤه أدوات أخرى لتعرف مواعيدك. نصيحة: اسأل كم مرة يُعاد قراءته.`,
        `**بلاطات الخريطة.** الخريطة مصنوعة من مربعات صغيرة. نصيحة: للعمل من غير شبكة، تحقق من أن المزوّد يسمح بحفظها.`,
        `**حزمة من غير شبكة.** كل ما يحفظه الهاتف لمكان واحد. نصيحة: رقم نسخة ووزن، وكلاهما معروض.`,
        `**الصور المتكيّفة.** عدة أحجام للصورة، ويأخذ الهاتف المناسب. نصيحة: جرّب على هاتف قديم في الخارج.`,
        `**hreflang.** الملاحظة التي تربط نسخ الصفحة بعدة لغات. نصيحة: تعمل في الاتجاهين.`,
        `**البيانات المنظَّمة.** البطاقة المكتوبة للآلات. نصيحة: النوع الصحيح، والوقائع نفسها كما في الصفحة.`,
        `**Webhook.** نظام ينبّه نظاماً آخر لحظة وقوع شيء. نصيحة: احسب حساب اليوم الذي لا يستجيب فيه الآخر.`,
        `**تطبيق الويب التقدمي.** موقع يُثبَّت ويمكن أن يعمل من غير شبكة. نصيحة: اختبر الصوت والمساحة المتاحة على كل هاتف.`,
        `**التصدير.** رحلاتك ونصوصك وصورك في ملفات تقرؤها أداة أخرى. نصيحة: اطلبه في اليوم الأول.`,
      ] },
      { heading: 'نأخذ أو نربط أو نبني', body: [
        `لنكن صرحاء: **لكثير من دور الضيافة والمرشدين والوكالات الصغيرة، تكفي أداة إنشاء مواقع.** أو نظام إدارة محتوى مع إضافة للحجز. وقتك أنفع في البطاقات منه في الكود.`,
      ], list: [
        `**نأخذ.** بضع رحلات، ولغة أو لغتان، وطلب بسيط. ما نتحقق منه في الأداة: العربية من اليمين إلى اليسار، ورابط لكل لغة، والتصدير، ومن يقوم بالتحديثات.`,
        `**نربط.** يبقى الموقع، ونبني الجسر: الطلبات في أداة المكتب، والمواعيد التي تنزل إلى الموقع، وخريطة مصنوعة من البرنامج.`,
        `**نبني.** رحلاتك الخاصة بمواعيد ومواسم كثيرة. عدة منظّمين. دليل يعمل من غير شبكة. برنامج موجود يجب أن نتبعه عن قرب. عندئذ نتحدث عن [برنامج على المقاس](${L.sm}).`,
      ], after: [
        `ترتيب جيد: خذ أولاً، ثم املأ، ثم بع موسماً. وما يزال يزعجك في الربيع هو دفتر شروطك الحقيقي.`,
      ] },
      { heading: 'متى لا نبني شيئاً', body: [
        `خمس لحظات لن ينفعك فيها التطوير.`,
      ], list: [
        `**لم تقم بالرحلة بعد.** اذهب، مع خمسة أشخاص ودفتر. وسيأتي الموقع لاحقاً.`,
        `**لا أحد يجيب عن الرسائل.** موقع أجمل سيرسل رسائل أكثر بلا جواب.`,
        `**عندك جولة واحدة يوم السبت.** صفحة ورقم هاتف.`,
        `**لا أحد سيحدّث أوقات العمل.** إن كان الموقع لوجهة، فابحث عن هذا الشخص قبل أن تتصل بالشركات.`,
        `**لم تتحقق مما يتطلبه نشاطك.** اطرح السؤال أولاً على الجهة المختصة.`,
      ], after: [
        `انتظار موسم ليس خسارة موسم. هو أن ترى أي الأسئلة تتكرر.`,
      ] },
      { heading: 'ثماني خطوات، ولكل خطوة برهانها', body: [
        `لا ننتقل إلى التالية إلا حين يكون البرهان أمام أعيننا.`,
      ], preOrdered: [
        `**رحلة واحدة كاملة.** واحدة فقط. البرهان: يقرؤها خمسة أشخاص لم يذهبوا قط إلى هناك. ماذا يسألون بعد؟ حين تفرغ القائمة، نواصل.`,
        `**حقول البطاقة.** البرهان: تُدخل زميلة رحلة ثانية وحدها، من غير أن تتصل بك.`,
        `**المواعيد والمواسم.** البرهان: نختار ديسمبر فيظهر برنامج الشتاء.`,
        `**الخريطة المستخرجة من البرنامج.** البرهان: نحرّك محطة، فتتغير الخريطة والأيام وساعات الطريق معاً.`,
        `**اللغة الثانية.** البرهان: شخص لا يقرأ غيرها يصل إلى الطلب، ويتلقى رداً يفهمه.`,
        `**الطلب.** البرهان: يُرسَل في الساعة 23:00 من هاتف، فيؤكد وصوله، ويكون في أداة المكتب، ومعه اسم، قبل 9:00.`,
        `**الدليل السياحي، إن أردت واحداً.** البرهان: نقطع الشبكة عند المدخل، ونقوم بالزيارة كلها.`,
        `**الخروج.** البرهان: كل شيء يُصدَّر ويُفتح في مكان آخر.`,
      ], after: [
        `الخطوة الأولى لا تكاد تحتاج إلى معلوماتية. وهي الأهم، وهي التي نرغب في القفز فوقها.`,
      ] },
      { heading: 'صفحة ترسلها، هي نفسها للجميع', body: [
        `ورقة واحدة، تكتبها مع من يجيب على الهاتف. أرسل النسخة نفسها تماماً إلى كل شركة.`,
      ], preOrdered: [
        `**أي المواقع الخمسة،** في جملة واحدة.`,
        `**من يأتي،** وثلاثة أسئلة حقيقية طُرحت عليك.`,
        `**رحلة أو مكان،** موصوف كاملاً. في ملف مرفق.`,
        `**كم** عدد الرحلات، والانطلاقات في السنة، والأماكن.`,
        `**اللغات،** ومن يجيب بكل منها.`,
        `**المواسم،** وما يتغير.`,
        `**أي زر:** السؤال، أو التثبيت المؤقت، أو الحجز.`,
        `**الدفع:** ما أجابك به بنكك أو مزوّد الدفع.`,
        `**الصور:** ماذا عندك، ومن أي تاريخ، وبموافقة من.`,
        `**الدليل في المكان:** نعم أو لا، بشبكة أو من غيرها.`,
        `**ما يجب ربطه:** أداة المكتب، أو رزنامة، أو صندوق.`,
        `**من سيحدّث المحتوى،** وكم ساعة في الأسبوع.`,
        `**ما تريد أن تأخذه معك** يوم تغادر.`,
        `**ما لا تريده.** «لا فيلم يبدأ وحده»، مثلاً.`,
      ], after: [
        `لتطوير الورقة ومقارنة الأجوبة: [دفتر شروط تطبيق أو منصة](${L.cahier}).`,
      ] },
      { heading: 'أفضل الشركات لتصميم موقع سياحي في الجزائر', body: [
        `هذه الصفحة لا ترتّب أحداً. ونقولها بوضوح: **لم نتحقق أيُّ هذه الشركات سبق أن بنت موقع سفر.** اسألها. هذه قوائم بمصادرها، بحسب مشروعك.`,
      ], list: [
        `**موقع يعرض ويستقبل الطلبات:** شركات [تصميم المواقع](${L.sites}). واسألها عن تصميم مواقع سياحية بالذات.`,
        `**دليل على الهاتف:** شركات [تطوير التطبيقات](${L.apps}).`,
        `**منصة، أو موقع مرتبط بأدواتك:** [تطوير البرمجيات على المقاس](${L.sm}).`,
        `**عمل المكتب:** [برامج وكالات السفر](${L.logvoyage}).`,
        `**لترى ما هو موجود للحجز:** [مواقع الحجز عبر الإنترنت في الجزائر](${L.resa}).`,
      ], after: [
        `ثم سبعة أسئلة، هي نفسها للجميع، ولنا أيضاً.`,
      ], ordered: [
        `**«هذه رحلة. أي أسئلة تتركها مفتوحة في رأيكم؟»** أصغِ: هل يحدثونك عن الزائر أم عن القائمة.`,
        `**«أرونا موقع سفر صنعتموه.»** افتحه على هاتفك، وابحث عن الموعد القادم.`,
        `**«حرّكنا محطة. ما الذي يتغير وحده؟»**`,
        `**«يصل طلب في الساعة 23:00 وأداتنا معطلة. ما مصيره؟»**`,
        `**«البطاقة بالعربية: من يراجعها، وكيف تظهر على شاشة صغيرة؟»**`,
        `**«اقطعوا الشبكة. أرونا الدليل.»**`,
        `**«نحن مغادرون. بأي صيغة نستلم الرحلات والنصوص والصور؟»**`,
      ] },
      { heading: 'Symloop: أحضر رحلة واحدة', body: [
        `Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. تبني برمجيات على المقاس، وتطبيقات iOS وAndroid، ومنصات ويب، وبرمجيات SaaS، وأنظمة ذكاء اصطناعي، منها ذكاء اصطناعي خاص على خوادم العميل أو في أوروبا. **هي تكتب البرنامج. أما الصور والنصوص والرحلات والتراخيص واستقبال المسافرين فتبقى لكم.**`,
        `طريقة عملها في أربع نقاط.`,
      ], list: [
        `**نطاق مكتوب قبل البدء:** أي المواقع الخمسة، وحقول البطاقة، واللغات، والزر، وما يحفظه الهاتف، وما يحتويه التصدير.`,
        `**عرض كل أسبوعين.** تعال مع من يجيب على الهاتف، ومعكما سؤال من عميل.`,
        `**الكود والحسابات باسم العميل.** وإن أردت قاعدة أخرى، بشأن الصور مثلاً، فاطلب كتابتها في النطاق.`,
        `**تقييم 5.0 على Clutch،** يمكنك قراءته في مصدره.`,
      ], after: [
        `اطّلع على [تطوير البرمجيات](${L.soft}) وعلى [تطبيقات iOS وAndroid](${L.mobile})، ثم [راسلنا](${L.contact}). تكفي ثلاثة أشياء: رحلة كما هي اليوم، وآخر عشر رسائل من المسافرين من غير الأسماء، والسؤال الذي يتعبك أكثر من غيره. وإن كفتك أداة إنشاء مواقع، فخذها.`,
      ] },
      { heading: 'أسئلة تُطرح قبل الانطلاق', faq: [
        { q: 'هل يمكن إنشاء موقع سفر مجاناً هذا المساء؟', a: `نعم، للبداية. بطاقة كاملة على خدمة خرائط، ثم صفحة بأداة إنشاء مواقع: البرنامج، ومكان اللقاء، والمواعيد القادمة، ورقم هاتف. لبعض الخدمات صيغة مجانية: اقرأ حدودها، والرابط الذي يظهر، والإعلانات. والعمل الحقيقي هو كتابة أجوبة صحيحة، وتصحيح المواعيد كل أسبوع.` },
        { q: 'موقع أم تطبيق سياحي؟', a: `الموقع أولاً. نجده، ونفتحه من رابط، ولا نثبّت شيئاً. والتطبيق له ما يبرّره حين يستعمله الزائر في المكان: محطات كثيرة، أو صوت، أو خريطة من غير شبكة، أو أشخاص يعودون. وبين الاثنين، موقع يُثبَّت يكفي لزيارة واحدة أو متحف صغير. واجعل الاثنين ينطلقان من النصوص نفسها.` },
        { q: 'بأي لغات يكون تصميم موقع سياحة وسفر؟', a: `بلغات زوارك الحقيقيين. أعد قراءة رسائلك واحسب. العربية والفرنسية أولاً لمسافري البلد والجالية، والإنجليزية لغيرهم، ثم لغة يطلبها الناس منك اليوم. ترجم البطاقة كلها والشروط والرد، لا القائمة وحدها. لغتان كاملتان خير من خمس ناقصة.` },
        { q: 'كيف نستقبل حجز الرحلات عبر الإنترنت؟', a: `قرّر أولاً ماذا يعد الزر. الطلب لا يحتاج إلا إلى استمارة جيدة ورد سريع. والتثبيت المؤقت يحفظ أماكن إلى ساعة مكتوبة. والحجز النهائي يحتاج إلى عدد دقيق للأماكن، وتأكيد، وشروط قُرئت من قبل. ابدأ بالطلب، ثم أضف الباقي حين تصبح رزنامتك صحيحة كل يوم.` },
        { q: 'هل يمكن تلقي الدفع عبر الإنترنت؟', a: `يتوقف ذلك على ما يقبله بنكك أو مزوّد الدفع لنشاطك وعملائك وبطاقاتهم. اسألهم قبل تصميم الصفحة. ثم يجب أن يبقى المكان والدفع مرتبطين، مع وصل واضح وطريقة أخرى للدفع. هذه الصفحة لا تذكر أي رسوم ولا تلخّص أي قاعدة.` },
        { q: 'كيف أظهر على Google وفي أجوبة الذكاء الاصطناعي؟', a: `لا يستطيع أحد أن يعدك بمكان. وما يتوقف عليك: صفحة لكل سؤال حقيقي، ووقائع لها تاريخ، ورابط لكل رحلة ولكل لغة، وبطاقة محدَّثة على الخرائط، وروابط من شركاء يعرفونك، ولا نص منقول. اكتب جملاً تستطيع الآلة أن تقتبسها من غير خطأ: أين، ومتى، وكم من الوقت، ومن أي مكان الانطلاق.` },
        { q: 'أي صور نضع في موقع سياحي؟', a: `صورك أنت، للمكان الحقيقي، مع الشهر والسنة. وأضف الصور العادية: السيارة، والغرفة، والحمّام، وبداية المسلك. اطلب موافقة من يظهرون فيها. ولا تضع أبداً صورة من بلد آخر، ولا صورة صنعها الذكاء الاصطناعي لمكان لا وجود له. ولتكن الملفات خفيفة، مع وصف لمن لا يراها.` },
        { q: 'هل يعمل تطبيق مرشد سياحي من غير شبكة؟', a: `نعم، إن حُفظ كل شيء من قبل. في مثالنا المركّب من 40 محطة، تزن النصوص والصور والصوت بلغة واحدة والخريطة 81.6 ميغابايت، أي دقيقتين و43 ثانية بسرعة 4 ميغابت في الثانية. وتضيف الأفلام 200. اجعل التنزيل في الفندق، مكاناً واحداً ولغة واحدة في كل مرة، واكتب الوزن على الزر. ويستطيع الهاتف أن يعرف موقعه من غير شبكة هاتف.` },
        { q: 'كيف أطلق منصة تجمع عدة وكالات أو مرشدين؟', a: `منطقة واحدة، ونوع واحد من الجولات، وخمسة منظّمين. قرّر كتابةً من يجيب، ومن المسؤول، وكيف تصل الأماكن المبيعة بالهاتف إلى المنصة. وافرض البطاقة نفسها على الجميع. ثم يأتي البرنامج، ويكون أبسط حين توجد هذه الأجوبة. وافتح منطقة ثانية حين تسير الأولى من دونك.` },
        { q: 'هل أحتاج إلى رخصة لبيع الرحلات؟', a: `هذا السؤال من شأن الجهة المختصة، لا من شأن شركة برمجيات. اطرحه قبل فتح الموقع، مع وصف دقيق لما تريد أن تبيعه أو تنظّمه أو تعرضه فقط. واسأل أيضاً عمّا يجب عرضه على الصفحة. وحين يصلك الجواب مكتوباً، يسهل أن نهيّئ المكان الذي سيظهر فيه.` },
        { q: 'ماذا يجب تحديثه، ومتى؟', a: `المواعيد والأماكن فور تغيّرها، أي من أداة المكتب. ورقم الهاتف ومكان اللقاء قبل كل انطلاق. والبرنامج في كل موسم. وأوقات فتح الأماكن بعد مكالمة، مع كتابة تاريخ التحقق بجانبها. يقوم بذلك شخص معروف الاسم. والموقع السياحي من غير هذا الشخص يشيخ في موسم واحد.` },
        { q: 'علامَ تتوقف الميزانية؟', a: `على عدد الرحلات والانطلاقات واللغات، والزر المختار، والدفع، والخريطة، والدليل من غير شبكة، والصوت الذي يجب تسجيله، وعدد المنظّمين، وما يجب ربطه بالمكتب. والمحتوى مهم بقدر الكود. ولا يستطيع أحد أن يجيب بجدية من غير نطاق مكتوب: اطلبه، ومعه رحلة واحدة كاملة خطوةً أولى.` },
      ] },
    ],
    pullQuotes: [
      { after: 4, text: 'أجب على الصفحة، لا في صندوق البريد.' },
      { after: 10, text: 'في الساعة 23:00، الموقع هو الذي يستقبل.' },
      { after: 16, text: 'ما ساعد على البيع يجب أن يساعد على المشي أيضاً.' },
    ],
    cta: { eyebrow: 'رحلة واحدة وأسئلتها', title: 'ماذا يسأل بعد من لم يأت قط؟', body: 'أعط بطاقتك لشخص لا يعرف المكان، وسجّل أسئلته. ثم أرسل إلينا البطاقة والقائمة. Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. نطاق مكتوب قبل البدء، وعرض كل أسبوعين، والكود والحسابات باسمك.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.agence, kind: 'المكتب', name: 'برنامج وكالة السفر' },
      { href: L.saharien, kind: 'الجنوب', name: 'وكالة السياحة الصحراوية: رحلات على الإنترنت' },
      { href: L.creneau, kind: 'الأماكن', name: 'لا نبيع المكان نفسه مرتين' },
      { href: L.multilingue, kind: 'لغات', name: 'موقع بالعربية والفرنسية والإنجليزية' },
      { href: L.horsligne, kind: 'من غير شبكة', name: 'تطبيق يعمل من غير إنترنت' },
      { href: L.plateforme, kind: 'منصة', name: 'إنشاء منصة على الإنترنت' },
    ] },
  },
};

const KEYWORDS = "créer un site de voyage, site touristique, site de voyage en Algérie, créer un site de voyage en ligne, application touristique, application guide touristique, site web agence de voyage, réservation de circuits en ligne, create a travel website, tourism website, travel app development, tour guide app, travel website Algeria, تصميم موقع سياحي, إنشاء موقع سفر, تصميم مواقع سياحية, تصميم موقع سياحة وسفر, تطبيق سياحي, تطبيق مرشد سياحي, موقع سياحي في الجزائر";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}

export async function getStaticProps({ locale }) {
  return { props: { ...(await serverSideTranslations(locale, ['common'])) } };
}
