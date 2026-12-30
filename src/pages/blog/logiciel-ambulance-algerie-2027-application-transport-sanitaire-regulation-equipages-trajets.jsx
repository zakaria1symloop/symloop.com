import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/logiciel-ambulance-algerie-2027-application-transport-sanitaire-regulation-equipages-trajets.mjs';

const SLUG = 'logiciel-ambulance-algerie-2027-application-transport-sanitaire-regulation-equipages-trajets';
const FIGURES = ['fiche', 'proche', 'marge', 'heures', 'imprevu'];
const DATE = '2026-12-28';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  sm: '/developpement-logiciel-sur-mesure-algerie/',
  apps: '/top-entreprises-developpement-application-algerie/',
  gps: '/suivi-gps-vehicules-algerie/',
  parcs: '/logiciels-gestion-parc-automobile-transport-algerie/',
  medicales: '/applications-medicales-algerie/',
  assurance: '/assurance-en-ligne-algerie/',
  sms: '/api-sms-algerie/',
  flotte: '/blog/le-carburant-coute-plus-que-prevu-et-personne-ne-sait-pourquoi-gestion-de-flotte-application-algerie-2027-releves-consommation-entretien-au-km/',
  parc: '/blog/logiciel-gestion-parc-automobile-algerie-2027-fiche-vehicule-echeances-affectations-entretien/',
  tournees: '/blog/le-camion-repasse-deux-fois-dans-le-meme-quartier-tournees-de-livraison-application-algerie-2027-zones-charge-ordre-des-arrets-replanification/',
  hopital: '/blog/logiciel-hopital-clinique-algerie-2027-dossier-patient-admissions-bloc-facturation-des-sejours/',
  cabinet: '/blog/logiciel-de-gestion-cabinet-medical-algerie-2027-agenda-salle-d-attente-dossier-patient-ordonnances-imprimees-recettes-du-jour-qui-voit-quoi/',
  adresse: '/blog/livrer-sans-adresse-algerie-2027-point-gps-repere-zones-de-livraison-geocodage-confirmation-whatsapp-ce-qu-on-construit/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  planning: '/blog/personne-ne-sait-qui-travaille-demain-planning-des-equipes-application-algerie-2027-besoins-par-creneau-contraintes-echanges-pointage/',
  vocal: '/blog/agent-vocal-ia-standard-telephonique-ia-algerie-2027-appels-manques-prise-de-rendez-vous-francais-arabe-darija-temps-de-reponse-transfert/',
  carte: '/blog/creer-une-carte-interactive-algerie-2027-logiciel-sig-cartographie-site-web-application/',
  notifs: '/blog/notifications-application-algerie-2027-push-sms-whatsapp-boite-in-app-quel-canal-pour-quel-message-pourquoi-elles-n-arrivent-pas-cout-par-envoi/',
  roles: '/blog/roles-droits-journal-d-audit-application-algerie-2027-qui-voit-quoi-qui-modifie-quoi-qui-a-change-ce-prix-acces-par-agence-approbations/',
  api: '/blog/integrer-logiciel-existant-api-algerie-2027-comptabilite-erp-caisse-webhooks-exports-sans-api/',
  backup: '/blog/si-le-serveur-meurt-demain-algerie-2027-sauvegardes-restauration-testee-perte-maximale-delai-de-reprise-copie-inalterable/',
  cahier: '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/',
  choisir: '/blog/entreprise-developpement-logiciel-algerie-2027-sur-mesure-ou-logiciel-existant-comment-choisir/',
  llm: '/blog/deployer-un-modele-ia-sur-ses-serveurs-algerie-2027-llm-prive-quel-modele-quelle-machine-cout-par-requete-quand-rester-sur-une-api/',
  signature: '/blog/logiciel-signature-electronique-algerie-2027-creer-parapheur-electronique-circuit-de-validation/',
  bilingue: '/blog/application-en-arabe-et-en-francais-algerie-2027-droite-a-gauche-chiffres-dates-polices-traductions-darija-ce-qu-on-construit/',
  dgpc: 'https://dgpc.dz/',
  bgloc: 'https://developer.android.com/develop/sensors-and-location/location/background',
  fgs: 'https://developer.android.com/develop/background-work/services/fgs',
  iosloc: 'https://developer.apple.com/documentation/corelocation/handling-location-updates-in-the-background',
  critical: 'https://developer.apple.com/documentation/usernotifications/unnotificationinterruptionlevel',
  osm: 'https://www.openstreetmap.org/copyright',
  osrm: 'https://project-osrm.org/',
  rfc: 'https://www.rfc-editor.org/rfc/rfc3339',
};

const CONTENT = {
  fr: {
    kind: 'Sociétés d’ambulance, cliniques, dialyse, assistance · Appel, équipage, remise · Algérie · 2027',
    title: 'Logiciel ambulance en Algérie (2027) : transport sanitaire, régulation, équipages et trajets',
    dek: 'Urgence en ce moment ? Appelez les secours publics ou l’hôpital le plus proche. Cette page est écrite pour les personnes qui organisent des transports : comment un logiciel ambulance garde la ligne ouverte, de l’appel jusqu’à la remise du patient.',
    publishedAt: 'Décembre 2026', readTime: '34 min de lecture', author: 'Symloop', about: ['Logiciel ambulance', 'Application ambulance', 'Logiciel transport sanitaire', 'Logiciel régulation ambulance', 'Gestion société d’ambulance', 'Planning ambulancier', 'Ambulance privée Alger'],
    intro: [
      `**Vous avez besoin d’une ambulance maintenant ? Arrêtez de lire et appelez les secours publics : la Protection civile, le SAMU, ou l’hôpital le plus proche.** Le [site de la Protection civile](${L.dgpc}), lu le 28 décembre 2026, affiche deux numéros verts : 14 et 1021. Cette page ne peut pas vous envoyer de véhicule ; elle s’adresse aux personnes qui organisent des transports.`,
      `**Un logiciel ambulance suit une demande de transport depuis le premier appel jusqu’au moment où le patient est remis à quelqu’un, avec un nom et une heure.** Entre les deux, il aide à choisir un véhicule qui convient, prévient l’équipage, et garde une trace que l’on peut relire.`,
      `La suite est écrite pour la personne qui dirige une société d’ambulance privée ; pour celle qui répond au téléphone ; pour une clinique, un centre de dialyse ou un hôpital qui a ses propres véhicules ; pour quelqu’un qui veut créer une application de demande de transport ; pour un assureur, un site industriel ou un organisateur d’événements.`,
      `**Une précision, une seule fois.** La société, les véhicules, les demandes, les trajets, les minutes et tous les comptes qui suivent sont des exemples construits. Aucun logiciel ne juge la gravité d’un état, et aucun ne remplace les secours publics ou un médecin. Les pages officielles citées ont été lues le 28 décembre 2026.`,
    ],
    sections: [
      { heading: '9 h 40, trois appels en six minutes', body: [
        `La scène est construite pour l’exemple. Une clinique demande un transfert couché. Une famille demande un retour de dialyse, « comme la dernière fois ». Un troisième appel concerne une personne au quatrième étage, sans ascenseur.`,
        `La personne au téléphone écrit sur une feuille et appelle l’équipage le plus proche. Le véhicule arrive vite. Mais il n’a pas le matériel pour descendre l’escalier, et à deux, l’équipage ne peut pas porter quelqu’un sur quatre étages. Un deuxième véhicule part. À 11 h 15, la clinique rappelle : « Où est-il ? » Personne ne sait répondre.`,
      ], after: [
        `Le soir, on compte : un trajet fait deux fois, un retour oublié. Personne n’a été négligent. L’information était coupée en trois, entre le téléphone, la feuille et le véhicule.`,
        `Pensez à un ancien standard téléphonique. Une personne branche un cordon entre celle qui appelle et celle qui peut répondre. Une petite lampe reste allumée tant que la conversation dure. **Un transport de patient demande la même chose : la ligne s’ouvre au premier appel, et ne se ferme que lorsque le patient est remis à quelqu’un.**`,
        `Cinq idées tiennent toute la page. Le plus proche n’est pas toujours celui qui convient. Le temps compte depuis l’appel, pas depuis le départ. Ce que l’on ne demande pas au téléphone se découvre dans l’escalier. Un retour est une deuxième demande, pas un souvenir. Et le logiciel ne décide jamais de la gravité.`,
      ] },
      { heading: 'Un ou deux véhicules : un calendrier peut suffire', body: [
        `Vous avez un véhicule ou deux, et une seule personne au téléphone ? Un calendrier partagé, un modèle de fiche et un seul numéro peuvent très bien faire le travail. Commencez par là, et gardez votre argent.`,
        `Un logiciel de transport sanitaire devient utile quand un de ces signes apparaît.`,
      ], list: [
        `**Plusieurs véhicules roulent en même temps,** et il faut appeler chacun pour savoir où il en est.`,
        `**Des trajets reviennent chaque semaine,** comme la dialyse, avec un aller et un retour.`,
        `**Plusieurs personnes prennent les appels,** ou se relaient entre le jour et la nuit.`,
        `**Une clinique demande une preuve :** à quelle heure, par qui, remis à qui.`,
        `**Un retour a été oublié.** Une fois suffit pour se poser la question.`,
        `**La mémoire du service tient dans une seule tête,** et cette personne part en congé.`,
      ], after: [
        `**Aucun de ces signes ? Écrivez d’abord un bon modèle de fiche.** Il servira demain, avec ou sans logiciel. Celui de cette page est à vous.`,
      ] },
      { heading: 'Une seule ligne, sept moments', body: [
        `La gestion d’une société d’ambulance, vue du téléphone, tient dans une phrase : pour chaque demande, savoir à quel moment on en est. Il y en a sept.`,
      ], preOrdered: [
        `**L’appel est reçu.** Une fiche s’ouvre, avec son heure. La lampe s’allume.`,
        `**Le véhicule est choisi.** Une personne décide, et la raison reste écrite.`,
        `**L’équipage part.** Il a la fiche sous les yeux, pas un résumé crié au téléphone.`,
        `**L’équipage arrive chez le patient.** La famille cesse de guetter la fenêtre.`,
        `**Le patient est à bord.** Le service d’arrivée peut se préparer.`,
        `**Le véhicule arrive à destination.** Attention, ce n’est pas la fin : le patient est à la porte, pas encore accueilli.`,
        `**Le patient est remis.** Un nom, un service, une heure. La lampe s’éteint, et le véhicule redevient libre.`,
      ], after: [
        `Un appui par moment, rien de plus. **Une demande qui n’a pas atteint le septième moment reste affichée en haut de l’écran, jour et nuit, même si l’équipe a changé.** C’est la règle la plus utile de tout le logiciel, et elle est simple à construire.`,
        `Une demande annulée se ferme aussi, avec un mot : qui a annulé, quand, pourquoi. Elle ne disparaît pas.`,
      ] },
      { heading: 'Six organisations, six manières de travailler', body: [
        `« Application ambulance », « logiciel transport sanitaire », « logiciel régulation ambulance », « ambulance privée Alger » : ces mots cachent des métiers différents. Cherchez la ligne qui vous ressemble : le geste qui compte, ce que l’on craint, ce qui arrête le projet.`,
      ], preOrdered: [
        `**Une petite société d’ambulance.** Le geste : prendre un appel et proposer une heure honnête. La crainte : deux personnes qui promettent le même véhicule. Ce qui arrête le projet : un écran plus lent que la feuille.`,
        `**Une société qui a des contrats de dialyse.** Le geste : préparer la semaine en une fois. La crainte : un retour oublié. Ce qui arrête le projet : un outil qui ne sait pas répéter un trajet, ni en sauter un.`,
        `**Une clinique avec ses propres véhicules.** Le geste : demander un transfert depuis le service, sans téléphoner. La crainte : un patient qui attend dans un couloir. Ce qui arrête le projet : une deuxième saisie du nom, à côté du logiciel de la clinique.`,
        `**Une société d’assistance ou un assureur.** Le geste : suivre un dossier confié à un partenaire. La crainte : ne rien savoir pendant trois heures. Ce qui arrête le projet : obliger chaque partenaire à changer d’outil.`,
        `**Un site industriel ou une base isolée.** Le geste : vérifier chaque matin que le véhicule est prêt. La crainte : une batterie vide le jour où l’on en a besoin. Ce qui arrête le projet : une application qui exige du réseau au milieu du désert.`,
        `**Un organisateur d’événements et de matchs.** Le geste : savoir qui est posté où, et qui le remplace. La crainte : un poste vide quand un véhicule s’en va. Ce qui arrête le projet : un plan fait pour un seul jour et jamais relu.`,
      ], after: [
        `Vous vous reconnaissez dans deux lignes ? Écrivez laquelle passe en premier. **Une première version qui sert bien une seule manière de travailler vaut mieux qu’un écran rempli pour les six.** Et si votre besoin est le dossier du patient, les admissions ou les consultations, il se trouve ailleurs : [le logiciel d’hôpital et de clinique](${L.hopital}), ou [celui du cabinet médical](${L.cabinet}).`,
      ] },
      { heading: 'Au téléphone : dix questions, posées une seule fois', body: [
        `Au téléphone, la famille est inquiète et parle vite. La fiche aide à demander l’essentiel dans le même ordre, à chaque appel. La personne peut parler en darija, en arabe, en tamazight ou en français. La fiche, elle, s’écrit une fois, et tout le monde lit la même.`,
      ], preOrdered: [
        `**Qui appelle, et à quel numéro rappeler ?** Le numéro d’abord : si la ligne coupe, on peut rappeler.`,
        `**Pour quel jour et quelle heure ?** Maintenant, cet après-midi, ou tous les mardis.`,
        `**Où est le patient ?** Une commune, un quartier, un repère, un étage. Un point sur la carte si la famille peut l’envoyer.`,
        `**Y a-t-il un ascenseur, et marche-t-il aujourd’hui ?**`,
        `**La personne marche-t-elle, est-elle assise, ou couchée ?** Reste-t-elle dans son propre fauteuil ?`,
        `**Quel matériel doit suivre ?** On note ce que la famille ou la clinique signale, avec ses mots. Ce n’est pas une décision médicale de votre part.`,
        `**Où va le patient, et quel service l’attend ?** Le nom du service, pas seulement celui de l’hôpital.`,
        `**Qui sera là à l’arrivée ?** Un nom et un numéro, au départ comme à destination.`,
        `**Quelqu’un accompagne-t-il ?** Combien de personnes ?`,
        `**Faut-il un retour ?** Si oui, une deuxième demande s’ouvre tout de suite, reliée à la première.`,
      ], after: [
        `**Relisez à voix haute avant de raccrocher : le lieu, l’heure, l’étage, le service.** Quelques secondes, et une erreur se corrige pendant que la personne est encore au bout du fil.`,
        `« Comme la dernière fois » est une phrase dangereuse. La fiche peut proposer la dernière demande du même numéro. Elle affiche alors chaque ligne à confirmer : l’étage a peut-être changé, et le patient marche peut-être moins bien qu’avant. Pour un lieu sans numéro de rue, voyez [comment livrer sans adresse](${L.adresse}) : le point sur la carte, le repère et la bonne porte servent ici aussi.`,
      ] },
      { heading: 'L’appel que votre société ne doit pas garder', body: [
        `Certaines personnes vous appellent parce qu’elles ont trouvé votre numéro en premier. Ce qu’elles décrivent relève des secours publics, pas d’un transport organisé.`,
        `Dans ce cas, la personne au téléphone ne remplit pas une fiche. Elle dit clairement d’appeler les secours publics, donne le numéro écrit devant elle, et le répète.`,
      ], after: [
        `Que fait le logiciel ? Très peu de choses, et c’est voulu. Il affiche en permanence une phrase validée par votre responsable médical, avec les numéros officiels de votre wilaya, vérifiés par vous. Il propose un bouton « orienté vers les secours », qui garde l’heure. **Il ne pose aucune question de tri, n’affiche aucun score, et ne classe jamais un appel par gravité.**`,
        `Qui écrit cette phrase ? Un médecin responsable, pas une société de logiciel. Demandez-lui ce texte avant que l’écran ne soit dessiné. Si personne ne peut l’écrire, ce manque passe avant le logiciel.`,
      ] },
      { heading: 'Ce que l’on n’a pas demandé attend dans l’escalier', body: [
        `Voici six questions de la fiche, et six surprises d’exemple. Un équipage de deux pour quatre étages. Un brancard trop long pour l’escalier. Un appareil annoncé trop tard. Une entrée introuvable. Une porte fermée. Un service qui n’attend personne.`,
        `Chaque question posée branche un cordon. Quand tous les cordons d’une surprise sont branchés, la lampe s’éteint. **Ajoutez une question, retirez-en une.**`,
      ], visual: 'fiche', after: [
        `Avec le lieu et la personne à appeler, deux surprises sur 6 sont évitées : l’équipage trouve la porte, et quelqu’un l’ouvre. Les quatre autres restent. Posez les questions dans l’ordre de la fiche, et le compte monte d’une surprise à chaque fois, jusqu’à 6.`,
        `Remarquez la sixième. Le nom du service ne suffit pas, il faut aussi quelqu’un à appeler. **Une fiche pleine de mots et sans numéro de téléphone laisse l’équipage seul devant une porte.**`,
        `Dans la vraie vie, il restera des surprises. La fiche ne les supprime pas toutes. Demandez à vos équipages les trois dernières, et ajoutez la question qui manquait.`,
      ] },
      { heading: 'Le plus proche, ou celui qui convient ?', body: [
        `« Quelle est l’ambulance la plus proche ? » Une carte sait répondre. Mais ce n’est pas la bonne question. La bonne est : « laquelle peut faire ce trajet ? »`,
        `Il est 9 h 45 dans notre exemple. Six véhicules, chacun avec ses minutes de route, son matériel, son équipage et son état. Un seul est au garage, un équipage est en pause, un véhicule est occupé. **Choisissez une demande, et suivez le cordon.**`,
      ], visual: 'proche', after: [
        `Au quatrième étage sans ascenseur, le véhicule 2 est à 4 minutes. Il n’a pas de chaise portoire, et son équipage compte deux personnes alors qu’il en faut trois. Le premier qui convient est le véhicule 4, à 18 minutes : 14 de plus, mais un seul déplacement.`,
        `Pour la dialyse, patient assis, le plus proche est le bon : le véhicule 1, à 6 minutes. Pour le poste sur un match, le véhicule 5 est tout près et bien équipé, mais l’équipage est en pause jusqu’à 10 h. **La pause se respecte. Un logiciel qui la propose comme disponible fatigue les équipes et ment au bureau.**`,
        `Le nombre à surveiller est le dernier : combien de véhicules conviennent ? Quand il vaut 1, votre journée tient à un seul équipage. Vous le savez avant la panne, pas après.`,
      ] },
      { heading: 'Le logiciel propose, une personne décide', body: [
        `Une bonne régulation d’ambulances laisse la décision à la personne qui connaît la ville, les équipes et les familles. L’outil range, elle choisit.`,
      ], list: [
        `**Trois propositions, pas une.** Avec, pour chacune, les minutes et la raison en clair.`,
        `**Les véhicules écartés restent visibles,** avec leur motif : « pas de rampe », « occupé jusqu’à 10 h 10 ».`,
        `**Choisir autrement demande un mot.** « L’équipage connaît cette famille. » Ce mot n’est pas une faute, c’est une information.`,
        `**Deux personnes ne prennent pas la même demande.** Dès que l’une l’ouvre, l’autre voit son nom.`,
        `**Changer de véhicule en route se fait en un geste,** et l’ancien équipage est prévenu avant le nouveau.`,
        `**Refuser est une réponse.** On note pourquoi, et l’on dit à la famille qu’il faut chercher ailleurs.`,
      ], after: [
        `**Un mois plus tard, relisez les raisons.** Si « pas de chaise portoire » revient chaque semaine, vous n’avez pas un problème de logiciel : il manque une chaise portoire.`,
      ] },
      { heading: 'La dialyse : un aller, un retour, et la semaine suivante', body: [
        `Les mêmes personnes, les mêmes jours, la même route. C’est le travail le plus régulier, et l’endroit où un oubli fait le plus mal : une personne fatiguée attend seule, dans un hall.`,
      ], list: [
        `**Une série, pas une copie.** « Mardi, jeudi, samedi, prise en charge à 6 h 30. » Les trajets se créent seuls, et chacun peut changer sans casser les autres.`,
        `**Le retour est sa propre demande.** Il a son heure, son véhicule, sa lampe. Il n’est pas une note au bas de l’aller.`,
        `**L’heure du retour bouge.** La séance peut finir tard. Le centre appuie sur « prêt dans quinze minutes », et le retour se place.`,
        `**Un jour férié, un centre fermé, une séance déplacée.** La série demande une confirmation la veille pour ces jours-là.`,
        `**Ramadan.** Le centre peut changer ses heures, et la circulation change avant l’iftar. Préparez une série à part, avec une date de début et une date de fin.`,
        `**Une hospitalisation.** La série se met en pause. Elle ne continue pas à envoyer un véhicule devant une porte.`,
        `**Le même équipage si possible.** Le patient le connaît, et il connaît l’escalier.`,
      ], after: [
        `Chaque soir, une seule liste est à lire : les allers d’aujourd’hui qui n’ont pas de retour fermé. **Si elle n’est pas vide, on appelle avant de rentrer chez soi.** Même avec un simple tableau, cette liste mérite d’exister dès demain.`,
      ] },
      { heading: 'Combien de minutes laisser entre deux trajets ?', body: [
        `Un planning ambulancier trop serré est beau à 7 h, et faux à 10 h. Un planning trop large laisse des patients sans place. Regardons les deux.`,
        `Notre exemple : un véhicule, une journée de 7 h à 17 h, deux équipages qui se relaient, douze trajets demandés dans un ordre fixe. Chaque trajet prend de 40 à 55 minutes. Huit d’entre eux prennent du retard en route, de 5 à 40 minutes : circulation, ascenseur arrêté, séance finie tard. **Changez la marge.**`,
      ], visual: 'marge', after: [
        `Sans marge, les douze trajets entrent dans la journée, et 11 commencent en retard. Les patients attendent 940 minutes en tout, et le dernier départ glisse de 15 h 40 à 18 h 25. Avec 15 minutes, 9 trajets ont une place, 5 commencent en retard, et l’attente tombe à 70 minutes. Avec 35 minutes, plus aucun retard, mais 5 demandes restent sans place.`,
        `**Il n’existe pas de bon nombre valable partout. Il y a un choix, et il faut le dire.** Quinze minutes de marge et neuf patients transportés correctement, ou douze promesses et onze appels d’excuse ?`,
        `La marge peut aussi changer selon l’heure, la commune et l’hôpital. Vos propres heures le diront mieux qu’une règle générale. C’est pourquoi il faut les noter, sans en oublier une : nous y venons. Pour l’ordre des arrêts d’une tournée de livraison, le raisonnement est différent : [voici cette page](${L.tournees}).`,
      ] },
      { heading: 'Dans la main de l’équipage', body: [
        `Il fait nuit, il pleut, une main tient une porte. L’application de l’équipage n’a pas le droit d’être compliquée.`,
      ], list: [
        `**Un seul grand bouton à la fois.** Celui du moment suivant : « Je suis arrivé ». Il se touche avec un gant.`,
        `**Un fond sombre la nuit,** et des lettres que l’on lit à bout de bras.`,
        `**Rien à écrire en conduisant.** Quand le véhicule roule, l’écran montre la route et l’heure. Le reste attend l’arrêt.`,
        `**Une phrase dictée, à l’arrêt.** « Ascenseur en panne, on descend par l’escalier. » Elle se relit avant l’envoi.`,
        `**Tout marche sans réseau.** L’appui garde son heure, et part quand le téléphone retrouve la connexion. La méthode a [sa propre page](${L.horsligne}).`,
        `**Une erreur se corrige.** « Je me suis trompé de bouton » doit exister, et laisser une trace.`,
        `**Appeler reste possible,** d’un seul geste : la famille, le bureau, les secours publics.`,
      ], after: [
        `Faites essayer la maquette par l’équipage le plus sceptique, dans le véhicule, avec ses gants. **S’il faut une formation de deux jours, l’écran est à refaire.** Et prévoyez un support fixe et un chargeur dans chaque véhicule : c’est un détail, et il évite un téléphone vide à 16 h.`,
      ] },
      { heading: 'La position : pendant le service, et pas après', body: [
        `Le bureau a besoin de savoir où se trouve le véhicule. Il n’a pas besoin de savoir où l’équipage passe sa soirée. Mettez cette phrase dans le règlement, et dans le code.`,
      ], list: [
        `**La position commence avec le service et s’arrête avec lui.** Un signe à l’écran le montre en permanence.`,
        `**Sur Android,** une application restée en arrière-plan ne reçoit la position que [quelques fois par heure](${L.bgloc}), sur Android 8.0 et les versions suivantes. Pour un suivi continu, la documentation prévoit un service de premier plan, qui affiche [une notification dans la barre d’état](${L.fgs}) : l’équipage voit que le partage est actif.`,
        `**Sur iPhone,** le système suspend la majorité des applications peu après leur passage en arrière-plan. Apple explique [comment demander les mises à jour de position](${L.iosloc}), et invite à se demander si l’application en a vraiment besoin.`,
        `**Un boîtier GPS déjà posé dans le véhicule** peut suffire. Il ne dépend pas du téléphone, et ne suit personne à la maison.`,
        `**L’historique a une fin.** Décidez combien de temps les trajets restent, et qui peut les relire.`,
      ], after: [
        `Expliquez tout cela aux équipages avant d’installer quoi que ce soit, et demandez leur avis. **Une équipe qui se sent surveillée finit par éteindre le téléphone, et la ligne se coupe.** Pour les règles sur le suivi des employés, demandez à un professionnel.`,
      ] },
      { heading: 'Une demande doit sonner, puis être confirmée', body: [
        `Une demande envoyée n’est pas une demande reçue. Le téléphone peut être silencieux, vide, ou au fond d’un sac.`,
      ], preOrdered: [
        `**L’équipage confirme d’un appui.** Sans confirmation, la demande reste orange sur l’écran du bureau.`,
        `**Après un délai choisi par vous, le bureau appelle.** Un vrai appel, d’une personne à une autre.`,
        `**Sans réponse, on change de véhicule,** et on l’écrit.`,
      ], after: [
        `Le téléphone lui-même pose des limites. Chez Apple, une alerte dite critique, qui passe outre le mode silencieux, [demande une autorisation approuvée](${L.critical}). Personne ne peut vous la garantir. Un niveau inférieur, « time sensitive », peut traverser certains filtres, mais la personne peut le désactiver.`,
        `**Conclusion pratique : la notification aide, la confirmation prouve, et l’appel rattrape.** Construisez les trois. Le reste du sujet, avec les canaux et les raisons d’un message qui n’arrive pas, a [sa page](${L.notifs}).`,
      ] },
      { heading: 'Sept heures notées sur une ligne, et une seule qui manque', body: [
        `Prenons une mission d’exemple. Appel reçu à 9 h 40. Véhicule choisi à 9 h 46. Départ à 9 h 50. Arrivée chez le patient à 10 h 12. Patient à bord à 10 h 31. Arrivée à destination à 10 h 55. Remise à 11 h 20. En tout, 100 minutes.`,
        `Chaque heure répond à une question. **Retirez-en une, et regardez laquelle reste sans réponse.**`,
      ], visual: 'heures', after: [
        `Sans l’heure de l’appel, votre journal montre 26 minutes avant l’arrivée. La famille, elle, en a attendu 32. Les deux ont raison, et la conversation commence mal. **Le temps se compte depuis l’appel : c’est à ce moment que l’attente commence pour quelqu’un.**`,
        `Sans l’arrivée à destination, 49 minutes se mélangent : 24 de route, et 25 à la porte de l’hôpital. Vous ne pouvez plus dire à la clinique que son accueil prend plus de temps que votre trajet.`,
        `Sans la remise, le véhicule paraît encore occupé, et personne ne sait qui a reçu le patient. C’est une heure facile à oublier : l’équipage pense déjà à la suite. Rendez-la simple : un appui, un nom, un service.`,
        `Un mot pour l’informatique : enregistrez chaque heure au format [RFC 3339](${L.rfc}), avec le décalage horaire écrit, et gardez à part l’heure du geste et l’heure d’envoi.`,
      ] },
      { heading: 'La famille regarde un lien, pas la fenêtre', body: [
        `« Où êtes-vous ? » Un lien simple peut répondre à cette question, sans compte ni installation. Comptez ces appels avant et après, pour savoir ce qu’il change chez vous.`,
      ], list: [
        `**L’état, en une ligne.** « L’équipage est parti. » « L’équipage est arrivé. » « Le patient est remis. »`,
        `**Une heure estimée, et le mot « estimée ».** Une fourchette vaut mieux qu’une minute précise. Une carte ne connaît pas l’ascenseur en panne.`,
        `**Aucun nom dans l’adresse du lien.** Ni le patient, ni la maladie, ni l’hôpital. Une suite de lettres tirée au hasard, rien d’autre.`,
        `**Un lien qui expire** peu après la remise. Partagé par erreur dans un groupe, il ne montre plus rien.`,
        `**La clinique a sa propre page,** avec toutes ses demandes en cours, et une seule connexion par personne.`,
        `**Le retard se dit avant l’heure prévue,** pas après. Même deux mots suffisent.`,
      ], after: [
        `Certaines familles ne liront jamais un lien. Le téléphone reste. Mais la personne qui répond a maintenant la même information sous les yeux. **Dire « l’équipage est à la porte de l’immeuble depuis deux minutes » calme davantage que « il arrive ».** Pour envoyer ce lien par SMS, voyez [les services d’envoi en Algérie](${L.sms}).`,
      ] },
      { heading: 'Cartes : la bonne porte compte plus que la bonne route', body: [
        `Un hôpital a plusieurs entrées. Le guidage vous amène à l’adresse. Il ne vous dit pas que la dialyse se trouve derrière, et que cette grille ferme à 18 h.`,
      ], list: [
        `**Votre propre carnet de portes.** Pour chaque établissement : l’entrée des ambulances, l’étage, le service, le numéro de l’accueil, une photo du portail.`,
        `**Des repères, comme les gens parlent.** « Après la station, la ruelle à droite. »`,
        `**Une route barrée se signale en un geste,** et disparaît seule au bout d’un temps choisi, sauf si quelqu’un la confirme.`,
        `**Des minutes, pas des kilomètres.** On compare les durées, à l’heure du trajet.`,
        `**Aucune promesse.** La carte estime. La pluie, un match ou une manifestation la contredisent.`,
      ], after: [
        `Pour le fond de carte, [OpenStreetMap](${L.osm}) propose des données ouvertes. Sa licence demande de citer OpenStreetMap et ses contributeurs ; si vous modifiez ces données ou construisez à partir d’elles, vous ne pouvez distribuer le résultat que sous la même licence. Le moteur libre [OSRM](${L.osrm}) sait lire ces données et calculer des itinéraires en voiture. **Avant de choisir une carte, libre ou payante, essayez-la sur vingt de vos vraies adresses, dont dix hors des grandes villes.**`,
        `Votre carnet de portes, lui, vous appartient. Il vaut plus que la carte. Le reste du sujet est traité dans [la carte interactive](${L.carte}).`,
      ] },
      { heading: 'Avant de prendre la route : cinq minutes, une signature', body: [
        `Le contrôle du matin existe peut-être déjà sur papier. Le téléphone ajoute une chose : l’écart est visible tout de suite, par la bonne personne.`,
      ], preOrdered: [
        `**La liste est la vôtre,** écrite par votre responsable. Le logiciel n’invente aucune ligne.`,
        `**L’oxygène et les consommables se comptent,** avec un seuil fixé par vous. Sous ce seuil, une demande de réassort part.`,
        `**Une photo quand quelque chose est abîmé.** Pas du patient, jamais.`,
        `**Le nettoyage se note** après le trajet, avec un nom et une heure.`,
        `**Signature de l’équipage qui prend le véhicule,** et de celui qui le rend.`,
        `**Un défaut bloque ou ne bloque pas.** Votre responsable a décidé à l’avance lesquels retirent le véhicule du service.`,
      ], after: [
        `Un véhicule retiré du service disparaît des propositions, avec son motif. **C’est le lien le plus utile entre le garage et le téléphone.** Le carburant, l’entretien au kilomètre et la fiche de chaque véhicule ont déjà leurs pages : [la gestion de flotte](${L.flotte}) et [le parc automobile](${L.parc}).`,
      ] },
      { heading: 'Des équipages reposés, et des papiers à jour', body: [
        `Un véhicule sans équipage est un véhicule garé. L’outil doit connaître les personnes, pas seulement les moteurs.`,
      ], list: [
        `**Qui est de service, avec qui, jusqu’à quelle heure.** Le bureau voit la fin de service avant de proposer un long trajet.`,
        `**La pause est une plage protégée.** La déplacer demande l’accord de l’équipage.`,
        `**Les papiers qui expirent :** permis, attestations, visite. Un rappel avant la date, à la personne et à son responsable.`,
        `**Le passage de relais.** L’équipe du soir voit les lignes encore ouvertes, et les reprend une par une, à haute voix.`,
        `**Un trajet difficile se signale.** Un mot discret, lu par une seule personne, pour que quelqu’un prenne des nouvelles de l’équipage.`,
      ], after: [
        `La construction d’un planning, les échanges et les remplacements ont [leur page](${L.planning}). Les règles sur les heures de travail se demandent à un professionnel. **Ici, retenez une chose : la fatigue doit se voir sur l’écran avant de se voir sur la route.**`,
      ] },
      { heading: 'Informations de santé : juste ce que le trajet demande', body: [
        `Pour transporter une personne, il faut savoir si elle marche, à quel étage elle vit et quel matériel suit. Il ne faut pas connaître toute son histoire.`,
      ], list: [
        `**Une ligne « ce que l’équipage doit savoir »,** remplie avec les mots de la clinique ou de la famille. Pas de diagnostic par habitude.`,
        `**Chacun voit sa part.** L’équipage voit sa mission du jour. La facturation voit une date et un trajet. La clinique voit ses propres patients.`,
        `**Après la remise, l’équipage ne voit plus la fiche,** passé un délai fixé par vous.`,
        `**Un journal dit qui a ouvert quoi.** Il se relit, sinon il ne sert à rien. [Les droits et le journal](${L.roles}) sont expliqués à part.`,
        `**Une date d’effacement,** écrite avant la première fiche.`,
        `**Aucun groupe de discussion avec des noms de patients.** C’est l’habitude la plus simple à prendre, et la plus difficile à réparer. Une capture d’écran ne revient jamais.`,
        `**Un téléphone perdu se coupe à distance,** et ne garde presque rien.`,
      ], after: [
        `Les données de santé ont des règles. Nous sommes une société de logiciel, et nous n’en résumons aucune : demandez à un professionnel ce que vous devez déclarer, conserver et effacer, et où les données peuvent être hébergées. **Posez la question avant le premier écran, car la réponse peut changer l’architecture.**`,
      ] },
      { heading: 'Les agréments, avant le logiciel', body: [
        `Ouvrir une société de transport de patients demande des autorisations. Le véhicule, l’équipement et le personnel peuvent avoir leurs propres exigences. Cette page n’en cite aucune, car elle pourrait se tromper. Voici les questions à porter à la direction compétente de votre wilaya et à un professionnel.`,
      ], preOrdered: [
        `**Quel agrément pour mon activité,** et qui doit en faire la demande ?`,
        `**Que doit contenir chaque véhicule,** et qui le vérifie ?`,
        `**Quelles personnes puis-je employer dans l’équipage ?**`,
        `**Une application qui met en relation des familles et des sociétés d’ambulance a-t-elle besoin d’une autorisation à elle ?**`,
        `**Quels documents garder, et pendant combien de temps ?**`,
        `**Puis-je me présenter comme un service d’urgence ?** Sinon, comment le dire clairement au public ?`,
      ], after: [
        `**Demandez une réponse écrite, et rangez-la avec le cahier des charges.** Un agrément refusé après six écrans construits est une dépense que personne ne récupère.`,
      ] },
      { heading: 'Trois papiers que tout le monde réclame', body: [
        `La ligne est fermée, le patient est arrivé. Il reste à le prouver, sans ressaisir quoi que ce soit.`,
      ], list: [
        `**Le bon de transport.** Qui, d’où, vers où, les heures, l’équipage, le véhicule. Il se remplit avec les appuis de la journée. Le modèle est le vôtre.`,
        `**La signature à la remise.** Le nom et le service de la personne qui reçoit. Si elle n’a pas le temps de signer, l’équipage le note, avec le nom.`,
        `**L’état du mois pour une clinique.** Tous ses transports, avec leurs heures, dans un fichier qu’elle peut ouvrir. Les écarts se discutent ligne par ligne.`,
        `**L’export pour la comptabilité.** Une liste propre des missions terminées. Les montants, les taxes et la facturation se règlent avec votre comptable, dans son outil.`,
      ], after: [
        `**Un bon corrigé garde sa première version.** Sinon, il ne prouve plus rien. Si vos partenaires demandent une signature plus formelle, demandez à un professionnel ce qui est accepté, puis voyez [la signature électronique](${L.signature}).`,
      ] },
      { heading: 'Six imprévus, avec une réponse écrite la veille', body: [
        `Un trajet peut mal se passer sans que personne ait mal travaillé. Mieux vaut avoir écrit la suite un jour calme.`,
        `Pour chaque imprévu d’exemple : ce que fait l’équipage, ce que fait l’application, qui est prévenu, ce qui est écrit. **Choisissez ce qui arrive.**`,
      ], visual: 'imprevu', after: [
        `Prenez « Pas de réseau au sous-sol ». L’équipage appuie comme d’habitude. L’heure du geste reste juste, même si l’envoi se fait vingt minutes plus tard. Pendant ce temps, le bureau lit « dernier contact à 10 h 52 », et non « tout va bien ».`,
        `Prenez « Le service n’attend pas le patient ». La tentation est d’appuyer sur « remis » pour repartir. L’écran demande un nom. **Pas de nom, pas de remise : la lampe reste allumée, et le bureau appelle.**`,
        `Prenez enfin « L’état du patient change en route ». Là, l’application se tait presque. L’équipage suit sa propre formation et appelle les secours publics. L’écran offre un bouton d’appel et la position du véhicule. **Il ne donne aucun conseil, aucune mesure, aucun avis.** Ce n’est pas sa place.`,
      ] },
      { heading: 'Une application pour demander un transport', body: [
        `Vous rêvez d’une application ambulance où une famille demande un trajet en trois gestes. L’idée est bonne. Elle est aussi plus difficile que l’outil interne, pour des raisons qui n’ont rien à voir avec l’écran.`,
      ], list: [
        `**Le premier écran parle d’urgence.** « Est-ce une urgence ? Appelez les secours publics », avec le bouton. Avant l’inscription, avant tout.`,
        `**Une demande n’est pas une réservation.** Une personne rappelle pour vérifier l’étage, l’heure et le service. L’application affiche « reçue », puis « confirmée ».`,
        `**La disponibilité se montre honnêtement.** « Aucun véhicule avant 14 h » est une bonne réponse. Des petites ambulances qui bougent sur une carte et ne sont pas libres sont une mauvaise réponse.`,
        `**Une wilaya à la fois.** Si vous couvrez Alger et Blida, dites-le dès l’entrée. Ailleurs, l’application refuse poliment.`,
        `**Les abus existent.** Un numéro vérifié, une limite de demandes, et une personne qui peut bloquer.`,
        `**Le paiement se discute avant de se programmer.** Avec qui, quand, et que se passe-t-il si le trajet est annulé ? Demandez aussi à un professionnel.`,
        `**Des partenaires agréés, vérifiés par vous.** Leur document, sa date de fin, et un retrait immédiat s’il expire.`,
      ], after: [
        `**Commencez par l’outil interne.** Sans lui, une demande reçue par l’application arrive dans la même feuille que les autres, et se perd de la même façon. Quand vos équipages appuient sur les sept boutons sans y penser, ouvrez la porte à dix familles que vous connaissez. Puis à cent.`,
      ] },
      { heading: 'Mesurer, après avoir écrit la définition', body: [
        `Un chiffre sans définition crée une dispute. Écrivez d’abord la phrase, puis comptez.`,
      ], list: [
        `**De l’appel au choix :** entre la fiche ouverte et le véhicule choisi. Il montre votre propre organisation.`,
        `**De l’appel à l’arrivée :** ce que la famille ressent. Pour une demande faite la veille, comptez plutôt l’écart avec l’heure promise.`,
        `**À la porte de l’hôpital :** entre l’arrivée et la remise. À regarder par établissement, puis à en parler avec lui.`,
        `**Les retours oubliés.** Le seul objectif raisonnable est zéro, et chacun se raconte en équipe, sans chercher un coupable.`,
        `**Les trajets faits deux fois,** avec leur raison : fiche incomplète, mauvais véhicule, adresse.`,
        `**Les demandes refusées, et pourquoi.** C’est la liste d’achat la plus sincère que vous aurez.`,
      ], after: [
        `**Aucun classement d’équipages.** Celui qui prend les escaliers difficiles aura toujours les trajets les plus longs. Un tableau des plus rapides pousse à courir, puis à appuyer trop tôt sur le bouton. Mesurez le chemin, pas les personnes.`,
      ] },
      { heading: 'L’IA : elle prépare la fiche, elle ne juge pas un patient', body: [
        `Une IA peut enlever de la frappe au clavier et repérer un oubli. D’abord, ce qu’elle peut préparer.`,
      ], preOrdered: [
        `**Écrire ce qui s’est dit,** à partir d’un appel enregistré avec accord. Une personne corrige avant que la fiche ne parte.`,
        `**Remplir la fiche depuis un message dicté.** « Transfert demain huit heures, clinique, deuxième étage, patient couché. » Chaque case reste à confirmer.`,
        `**Regrouper des trajets réguliers** qui vont dans la même direction, et soumettre l’idée au bureau.`,
        `**Repérer un retour qui manque.** Un simple calcul suffit d’ailleurs, sans IA : un aller fermé, aucun retour ouvert.`,
      ], after: [
        `Et ce qu’elle ne doit jamais faire :`,
      ], ordered: [
        `**Juger la gravité d’un état.** Ni par une note, ni par une couleur, ni par « probablement ».`,
        `**Refuser un appel** ou le mettre en attente selon ce qu’elle croit comprendre.`,
        `**Répondre à la place d’une personne** quand quelqu’un appelle pour une urgence. Un [agent vocal](${L.vocal}) peut confirmer un trajet prévu le lendemain, et passe la main dès que la conversation sort de ce cadre.`,
        `**Garder les voix et les noms ailleurs que chez vous.** Une [IA privée](${L.llm}) peut tourner sur vos serveurs ou en Europe. Voyez [nos systèmes d’IA](${L.ai}).`,
      ] },
      { heading: 'Relier la ligne à ce que vous avez déjà', body: [
        `Vous avez un téléphone, peut-être des boîtiers GPS, et un logiciel de comptabilité. Un bon projet s’appuie dessus.`,
      ], list: [
        `**Le téléphone du bureau.** Quand un numéro connu appelle, sa dernière fiche apparaît. Demandez à votre opérateur ce que votre installation permet.`,
        `**Le logiciel de la clinique.** Il envoie une demande de transfert avec le strict nécessaire, et reçoit l’heure de remise. Le dossier médical reste chez lui.`,
        `**Les boîtiers GPS.** Certains fournissent une interface pour lire les positions. Vérifiez-le dans le contrat avant de signer. Voici [les fournisseurs de suivi GPS en Algérie](${L.gps}).`,
        `**La comptabilité.** Un export propre chaque mois vaut mieux qu’une connexion fragile.`,
        `**Un partenaire qui n’a rien.** Un simple lien lui permet de confirmer une mission et d’en donner les heures.`,
      ], after: [
        `**Décidez pour chaque connexion ce qui se passe quand elle tombe.** La réponse doit être : on continue à travailler, et les données se rattrapent. La façon de relier un logiciel existant a [sa propre page](${L.api}).`,
      ] },
      { heading: 'Français, arabe, darija, tamazight', body: [
        `Le bureau écrit peut-être en français, l’équipage lit en arabe, la famille parle en darija ou en tamazight. La ligne ne doit pas se couper à cause d’un mot.`,
      ], list: [
        `**Des choix plutôt que du texte libre.** « Assis », « couché », « 4e étage » se traduisent sans erreur. Une phrase libre, non.`,
        `**Chaque personne choisit la langue de son écran.** La fiche est la même.`,
        `**Les noms s’écrivent dans les deux écritures.** Un nom mal lu à la porte d’un service fait perdre du temps à tout le monde.`,
        `**Les questions de la fiche existent en darija,** écrites comme on les dit. Lisez-les à voix haute avec la personne qui répond au téléphone.`,
        `**Tamazight :** demandez à vos équipes et aux familles quels mots elles emploient, et dans quelle écriture elles les lisent.`,
        `**Pour une transcription,** mesurez avec vos propres phrases, dans chaque langue. Comptez les étages, les heures et les noms faux.`,
      ], after: [
        `Un écran arabe se lit de droite à gauche, avec des heures et des numéros au milieu : [cela se construit dès le départ](${L.bilingue}).`,
      ] },
      { heading: 'Outil prêt, outil réglé, ou sur mesure', body: [
        `Trois réponses honnêtes, de la plus légère à la plus longue.`,
      ], preOrdered: [
        `**Un calendrier et une fiche partagée** conviennent à un ou deux véhicules. Ajoutez une colonne « retour fermé » et relisez-la chaque soir.`,
        `**Un logiciel de régulation existant, réglé pour vous,** convient si votre travail ressemble à ce qu’il prévoit. Vérifiez cinq points : l’arabe à l’écran, le travail sans réseau, les trajets répétés avec leur retour, l’export de vos données, et l’endroit où elles sont hébergées.`,
        `**Un logiciel sur mesure se discute** quand vous avez des contrats aux règles différentes, plusieurs bases, des partenaires à relier, une clinique qui veut demander depuis son propre outil, ou des données qui ne doivent pas quitter vos serveurs.`,
      ], after: [
        `**Essayez un outil existant pendant deux semaines, avec deux véhicules et le papier à côté.** Ce qui vous manque à la fin devient votre liste. Si elle tient en trois lignes, gardez l’outil. Pour l’application des équipages elle-même, voyez [ce que nous faisons sur mobile](${L.mobile}).`,
      ] },
      { heading: 'L’essai : un sous-sol, une batterie vide, minuit', body: [
        `Un logiciel d’ambulance se teste là où il tombera en panne, avant que cela compte.`,
      ], preOrdered: [
        `**Le sous-sol sans réseau.** Trois appuis, puis la remontée. Les trois heures sont-elles justes, et dans l’ordre ?`,
        `**Le téléphone à 5 %.** Il s’éteint. L’équipage se connecte sur un autre. La mission est-elle encore là ?`,
        `**Deux personnes prennent la même demande,** au même instant. Une seule doit l’obtenir, et l’autre doit le savoir.`,
        `**Minuit.** Un trajet commence le lundi à 23 h 50 et finit le mardi. Dans quelle journée apparaît-il ?`,
        `**Un véhicule réservé deux fois.** L’outil doit le dire au moment du choix, pas le lendemain.`,
        `**Un aller sans retour.** Attendez le soir. Qui est prévenu ?`,
        `**Le bouton touché deux fois.** Une seule arrivée doit être écrite.`,
        `**Une vraie semaine, avec le papier en parallèle.** Chaque soir, on compare les deux. Chaque différence a une explication.`,
      ], after: [
        `**Le papier n’est retiré qu’après une semaine sans différence inexpliquée.** Et c’est l’équipe qui le décide, pas la société de logiciel.`,
      ] },
      { heading: 'Tout est en panne ? Le papier est prêt', body: [
        `Un jour, le serveur, l’électricité ou Internet manquera. Les patients seront toujours là.`,
      ], preOrdered: [
        `**Un bloc de fiches imprimées,** avec les mêmes questions dans le même ordre que l’écran. Au bureau, et dans chaque véhicule.`,
        `**La liste du jour s’imprime chaque matin :** trajets, retours, numéros. Une feuille suffit. Elle se range sous clé, puis se détruit.`,
        `**Un deuxième téléphone, chez un autre opérateur,** chargé.`,
        `**Une phrase connue de tous :** « On passe au papier. » Une seule personne la dit, et note l’heure.`,
        `**Au retour, on recopie les heures,** marquées « saisies après coup », avec un nom.`,
      ], after: [
        `**Faites l’exercice deux fois par an, un matin calme, pendant une heure.** Vous saurez où se trouvent les fiches. Et pour que les données reviennent aussi, il faut avoir essayé la restauration : [voici comment](${L.backup}).`,
      ] },
      { heading: 'Les cas où il vaut mieux ne pas construire', body: [
        `Voici quand nous conseillons d’attendre, ou de faire plus simple.`,
      ], list: [
        `**Vous n’avez pas encore votre agrément.** Obtenez-le d’abord.`,
        `**Un véhicule, une personne au téléphone.** Une fiche et un calendrier suffisent.`,
        `**Personne ne veut remplir la fiche.** Un écran ne crée pas cette habitude. Commencez sur papier.`,
        `**Vous cherchez un outil qui trie les patients.** Ce n’est pas ce que décrit cette page, et ce n’est pas à une société de logiciel de le décider.`,
        `**Vous voulez surveiller vos équipes.** Elles le comprendront dès le premier jour, et elles n’appuieront plus.`,
        `**Personne ne répondra aux questions du logiciel après l’ouverture.** Il faut quelqu’un chez vous, même quelques heures par semaine.`,
      ], after: [
        `**Une chose à faire ce soir, sans aucun logiciel :** prenez les allers d’aujourd’hui, et cherchez le retour de chacun. Notez l’heure et le nom de la personne qui a reçu le patient. S’il en manque un, vous avez trouvé votre première ligne ouverte.`,
      ] },
      { heading: 'Quinze mots pour la personne de l’informatique', body: [
        `À lire avant la réunion, pour poser de bonnes questions.`,
      ], list: [
        `**CAD, computer-aided dispatch.** Le nom anglais d’un logiciel de régulation. Rien à voir avec le dessin industriel.`,
        `**State machine.** La règle qui dit quel moment peut suivre quel autre. Une remise sans arrivée doit être impossible.`,
        `**Geofence.** Une zone sur la carte. Elle peut proposer « vous êtes arrivé ». L’équipage confirme.`,
        `**ETA matrix.** Le tableau des durées entre chaque véhicule et chaque lieu.`,
        `**Geocoding.** Transformer une adresse en point sur la carte. À essayer avec vos vraies adresses.`,
        `**Idempotent event.** Un appui reçu deux fois ne compte qu’une fois.`,
        `**Offline queue.** La file des appuis qui attendent le réseau, dans l’ordre.`,
        `**Optimistic lock.** Ce qui empêche deux personnes de modifier la même demande sans le savoir.`,
        `**Webhook.** Un message envoyé par un logiciel à un autre quand quelque chose change.`,
        `**SIP.** Le langage de la téléphonie par Internet. Utile pour afficher la fiche à l’appel.`,
        `**Audit log.** Le journal que personne ne peut réécrire.`,
        `**UTC.** L’heure de référence. On stocke dans celle-ci, on affiche l’heure d’Alger.`,
        `**RFC 3339.** La façon d’écrire une date et une heure sans ambiguïté.`,
        `**Foreground service.** Sur Android, un travail que la personne voit, grâce à une notification.`,
        `**Data retention.** La durée de garde de chaque donnée, puis son effacement.`,
      ] },
      { heading: 'Construire, une preuve à la fois', body: [
        `Aucune durée ici. À chaque étape, une chose que vous pouvez vérifier vous-même.`,
      ], preOrdered: [
        `**Les règles, écrites.** La phrase pour les urgences, les données gardées, les agréments. Preuve : les réponses, dans un dossier, avec un nom.`,
        `**La fiche, sur papier.** Preuve : une semaine d’appels, et les trois questions que vous avez ajoutées.`,
        `**L’écran du bureau.** Une demande, sept moments, une lampe. Preuve : une journée rejouée sans téléphone.`,
        `**L’application de l’équipage,** avec ses grands boutons, sans réseau. Preuve : le sous-sol.`,
        `**Le choix du véhicule,** avec sa raison. Preuve : dix demandes passées, relues avec la personne au téléphone.`,
        `**Les séries et les retours.** Preuve : une semaine de dialyse, dont un jour férié et une séance qui finit tard.`,
        `**Le lien pour la famille, la page de la clinique.** Preuve : le lien ouvert une semaine plus tard ne montre plus rien.`,
        `**Une semaine en parallèle avec le papier.** Preuve : la liste des différences, toutes expliquées.`,
      ], after: [
        `L’application ouverte aux familles, la téléphonie et l’IA viennent après. **La troisième étape est déjà utile seule : une page qui montre les lignes encore ouvertes.**`,
      ] },
      { heading: 'Votre projet, sur une seule page', body: [
        `Recopiez ces lignes, répondez en quelques mots, et envoyez la même feuille à chaque entreprise.`,
      ], preOrdered: [
        `**Qui vous êtes :** société, clinique, assistance, site, événement.`,
        `**Votre agrément :** obtenu, demandé, ou à vérifier.`,
        `**Vos véhicules :** combien, et ce que chacun contient.`,
        `**Vos équipages :** combien de personnes, quels horaires.`,
        `**Une journée réelle :** chaque demande, sans aucun nom de patient.`,
        `**La part des trajets réguliers,** et comment vous suivez les retours.`,
        `**Qui répond au téléphone,** le jour, la nuit, le vendredi.`,
        `**Votre phrase pour les urgences,** et qui l’a validée.`,
        `**Les trois dernières surprises sur place.**`,
        `**Vos outils actuels :** téléphone, GPS, clinique, comptabilité.`,
        `**Les langues,** au bureau et dans les véhicules.`,
        `**Les endroits sans réseau.**`,
        `**Qui voit quoi, et quand on efface.**`,
        `**Au nom de qui** seront le code et les comptes.`,
      ], after: [
        `La version longue s’écrit avec [le cahier des charges](${L.cahier}). Pour peser un logiciel existant face au sur-mesure, voyez [comment décider](${L.choisir}).`,
      ] },
      { heading: 'Les meilleures entreprises pour développer un logiciel d’ambulance en Algérie', body: [
        `Cette page ne classe personne. Et disons-le franchement : **nous n’avons pas vérifié lesquelles de ces entreprises ont déjà construit un logiciel d’ambulance.** Voici des listes avec leurs sources, selon ce que vous cherchez.`,
      ], list: [
        `**Un outil interne, du téléphone à la remise :** le [développement de logiciel sur mesure](${L.sm}).`,
        `**Une application pour les équipages ou les familles :** les [entreprises de développement d’application](${L.apps}).`,
        `**Savoir où sont les véhicules :** le [suivi GPS](${L.gps}), et les [logiciels de parc et de transport](${L.parcs}).`,
        `**Connaître les applications de santé déjà présentes :** les [applications médicales en Algérie](${L.medicales}).`,
        `**Parler à un assureur :** ce que [les sociétés d’assurance proposent en ligne](${L.assurance}).`,
      ], after: [
        `Puis sept questions, à toutes, la nôtre comprise. **Demandez une démonstration plutôt qu’une réponse.**`,
      ], ordered: [
        `**« Coupez le réseau, appuyez trois fois, remettez-le. Montrez-nous les heures. »**`,
        `**« Fermez cette mission sans nom de personne qui reçoit. Que se passe-t-il ? »**`,
        `**« Deux d’entre nous prennent la même demande. Qui l’obtient ? »**`,
        `**« Créez une série de dialyse, puis déplacez un seul jeudi. Où est le retour ? »**`,
        `**« Que fait votre outil quand quelqu’un décrit une urgence ? »** La bonne réponse est courte.`,
        `**« Qui a ouvert cette fiche hier ? Montrez-nous le journal. »**`,
        `**« Nous partons dans un an. Exportez nos missions devant nous. »**`,
      ] },
      { heading: 'Symloop, et la ligne entre l’appel et la remise', body: [
        `Symloop est une société de logiciel à Alger et à Sétif, avec plus de 100 projets livrés. Elle construit des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA, dont des IA privées, sur les serveurs du client ou en Europe. **Le soin, la route et la décision restent votre métier. Le nôtre est de garder l’information entière entre les trois.**`,
        `Quatre points à connaître avant de nous écrire.`,
      ], list: [
        `**Un périmètre écrit avant de commencer.** La fiche d’appel, les sept moments, les six imprévus et la phrase d’urgence y ont leur place. Si un point compte pour vous, demandez qu’il y figure.`,
        `**Une démonstration toutes les deux semaines.** Venez avec un équipage et un téléphone du service.`,
        `**Le code et les comptes au nom du client.** Pour une autre règle, faites-la écrire dans le périmètre.`,
        `**Une note de 5,0 sur Clutch,** à lire à la source.`,
      ], after: [
        `Voyez [le développement de logiciels](${L.soft}), puis [écrivez-nous](${L.contact}) avec trois choses : votre fiche d’appel actuelle, vide, une journée de trajets sans aucun nom, et la dernière surprise dans un escalier. **Même une feuille froissée est un bon début.**`,
      ] },
      { heading: 'Douze questions sur le logiciel ambulance', faq: [
        { q: 'Qu’est-ce qu’un logiciel ambulance ?', a: `Un outil qui suit une demande de transport depuis l’appel jusqu’à la remise du patient. Il garde la fiche, aide à choisir un véhicule qui convient, prévient l’équipage, note les heures et prépare les documents. Il ne décide pas de l’état d’un patient.` },
        { q: 'Par quelles fonctions commencer ?', a: `La fiche d’appel, les sept moments de la mission et la liste des lignes encore ouvertes. Ajoutez ensuite l’application de l’équipage sans réseau, puis les trajets réguliers avec leur retour. Le reste peut attendre.` },
        { q: 'Un fichier Excel suffit-il ?', a: `Oui, avec un ou deux véhicules et une seule personne au téléphone. Il devient fragile quand plusieurs personnes le modifient, quand les trajets se répètent, ou quand une clinique demande l’heure exacte d’une remise.` },
        { q: 'L’application peut-elle trouver l’ambulance la plus proche ?', a: `Oui, mais la plus proche ne convient pas toujours. Dans notre exemple du quatrième étage, elle est à 4 minutes sans le matériel nécessaire, et la première qui convient est à 18. L’outil compare le matériel, l’équipage, l’état et les minutes, puis une personne choisit.` },
        { q: 'Comment gérer les trajets de dialyse ?', a: `Avec des séries, et un retour qui est une demande à part, avec sa propre heure. Gardez une marge entre deux trajets : dans notre exemple, sans marge, 11 trajets sur 12 commencent en retard ; avec 15 minutes, 5 sur 9. Relisez chaque soir les retours encore ouverts.` },
        { q: 'Est-ce que cela marche sans réseau ?', a: `Oui, si c’est construit pour cela. L’appui garde son heure sur le téléphone et part au retour de la connexion. Demandez l’essai du sous-sol avant de signer. Le bureau, pendant ce temps, voit l’heure du dernier contact.` },
        { q: 'La famille peut-elle suivre le véhicule ?', a: `Oui, par un lien qui montre l’état du transport et une heure estimée. Il ne contient aucun nom et expire après la remise. Une estimation reste une estimation : la circulation et l’hôpital peuvent la changer.` },
        { q: 'Le logiciel décide-t-il de la priorité d’un patient ?', a: `Non. Il ne trie pas, ne note pas et ne conseille pas. Si un appel relève de l’urgence, la personne au téléphone dit d’appeler les secours publics. Cette phrase est écrite et validée par un responsable médical.` },
        { q: 'Existe-t-il une application pour appeler une ambulance en Algérie ?', a: `Nous n’avons pas fait cette liste, donc nous n’en nommons aucune. Pour une urgence, n’attendez pas une application : appelez les secours publics ou l’hôpital le plus proche.` },
        { q: 'Comment les informations du patient sont-elles protégées ?', a: `En gardant peu : ce que le trajet demande, et rien d’autre. Chacun voit sa part, un journal note les ouvertures, une date d’effacement est fixée, et aucun nom ne circule dans un groupe de discussion. Pour les règles, demandez à un professionnel.` },
        { q: 'Quels téléphones pour les équipages ?', a: `Des téléphones du service plutôt que ceux des personnes, avec un écran lisible la nuit, une bonne batterie, un support et un chargeur dans le véhicule. Essayez l’application sur le modèle choisi, avec des gants, avant d’en acheter dix.` },
        { q: 'Qui peut développer un logiciel ambulance en Algérie ?', a: `Une société de logiciel sur mesure, à condition qu’elle montre le travail sans réseau, la remise avec un nom et le journal des accès. Cette page renvoie vers des listes avec leurs sources, sans classer personne. Posez les sept questions à chacune, la nôtre comprise.` },
      ] },
    ],
    pullQuotes: [
      { after: 7, text: 'Le plus proche n’est pas toujours celui qui convient.' },
      { after: 14, text: 'Le temps se compte depuis l’appel, pas depuis le départ.' },
      { after: 24, text: 'Mesurez le chemin, pas les personnes.' },
    ],
    cta: { eyebrow: 'Une lampe allumée, une ligne ouverte', title: 'Combien de lignes sont encore ouvertes ce soir ?', body: 'Comptez les allers d’aujourd’hui sans retour fermé, puis racontez-nous votre journée, sans aucun nom de patient. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: L.flotte, kind: 'Flotte', name: 'Carburant, entretien et suivi des véhicules' },
      { href: L.planning, kind: 'Équipes', name: 'Personne ne sait qui travaille demain' },
      { href: L.horsligne, kind: 'Hors ligne', name: 'Une application qui marche sans réseau' },
      { href: L.hopital, kind: 'Clinique', name: 'Le logiciel d’hôpital et de clinique' },
      { href: L.adresse, kind: 'Adresse', name: 'Trouver une porte sans adresse' },
      { href: L.vocal, kind: 'Téléphone', name: 'Un agent vocal pour les appels prévus' },
    ] },
  },
  en: {
    kind: 'Ambulance companies, clinics, dialysis, assistance · Call, crew, handover · Algeria · 2027',
    title: 'Ambulance software in Algeria (2027): patient transport, dispatch, crews and journeys',
    dek: 'An emergency right now? Call the public emergency services or the nearest hospital. This page is written for people who organise transport: how ambulance software keeps the line open, from the call to the patient handover.',
    publishedAt: 'December 2026', readTime: '34 min read', author: 'Symloop', about: ['Ambulance software', 'Ambulance dispatch software', 'Ambulance app', 'Patient transport software', 'Non-emergency medical transport app', 'Dialysis transport', 'Ambulance company in Algeria'],
    intro: [
      `**Do you need an ambulance now? Stop reading and call the public emergency services: the Protection civile, the SAMU, or the nearest hospital.** The [Protection civile website](${L.dgpc}), read on 28 December 2026, displays two toll-free numbers: 14 and 1021. This page cannot send you a vehicle; it is for people who organise transport.`,
      `**Ambulance software follows a transport request from the first call to the moment the patient is handed to somebody, with a name and a time.** In between, it helps to choose a vehicle that suits, tells the crew, and keeps a record that can be read again.`,
      `What follows is written for the person who runs a private ambulance company; for the one who answers the phone there; for a clinic, a dialysis centre or a hospital with its own vehicles; for somebody who wants to create an app to request a transport; for an insurer, an industrial site or an event organiser.`,
      `**One clarification, once.** The company, the vehicles, the requests, the journeys, the minutes and all the counts below are constructed examples. No software judges how serious a person’s condition is, and none replaces the public emergency services or a doctor. The official pages quoted were read on 28 December 2026.`,
    ],
    sections: [
      { heading: '9:40, three calls in six minutes', body: [
        `The scene is constructed for the example. A clinic asks for a lying transfer. A family asks for a dialysis return, “like last time”. A third call is about a person on the fourth floor, without a lift.`,
        `The person at the phone writes on a sheet and calls the nearest crew. The vehicle arrives quickly. But it does not have the equipment to go down the stairs, and a crew of two cannot carry somebody down four floors. A second vehicle leaves. At 11:15 the clinic calls again: “Where is it?” Nobody can answer.`,
      ], after: [
        `In the evening, they count: one journey made twice, one return forgotten. Nobody was careless. The information was cut in three, between the phone, the sheet and the vehicle.`,
        `Think of an old telephone switchboard. A person plugs a cord between the one who calls and the one who can answer. A small lamp stays lit as long as the conversation lasts. **A patient transport asks for the same thing: the line opens at the first call, and closes only when the patient is handed to somebody.**`,
        `Five ideas hold the whole page together. The nearest is not always the one that suits. Time counts from the call, not from the departure. What is not asked on the phone is discovered on the stairs. A return is a second request, not a memory. And the software never decides how serious a condition is.`,
      ] },
      { heading: 'One or two vehicles: a calendar can be enough', body: [
        `You have one vehicle or two, and a single person at the phone? A shared calendar, one sheet model and one phone number can do the work very well. Start there, and keep your money.`,
        `Patient transport software becomes useful when one of these signs appears.`,
      ], list: [
        `**Several vehicles are on the road at the same time,** and you have to call each one to know where it stands.`,
        `**Journeys come back every week,** such as dialysis, with an outward trip and a return.`,
        `**Several people take calls,** or take over from one another between day and night.`,
        `**A clinic asks for proof:** at what time, by whom, handed to whom.`,
        `**A return was forgotten.** Once is enough to ask the question.`,
        `**The memory of the service sits in one head,** and that person goes on leave.`,
      ], after: [
        `**None of these signs? Write a good sheet model first.** It will serve tomorrow, with or without software. The one on this page is yours.`,
      ] },
      { heading: 'One single line, seven moments', body: [
        `Seen from the phone, running an ambulance company fits in one sentence: for each request, know which moment it has reached. There are seven.`,
      ], preOrdered: [
        `**The call is received.** A sheet opens, with its time. The lamp lights.`,
        `**The vehicle is chosen.** A person decides, and the reason stays written.`,
        `**The crew leaves.** They have the sheet in front of them, not a summary shouted over the phone.`,
        `**The crew arrives at the patient.** The family stops watching the window.`,
        `**The patient is on board.** The receiving service can prepare.`,
        `**The vehicle arrives at destination.** Careful, this is not the end: the patient is at the door, not yet received.`,
        `**The patient is handed over.** A name, a service, a time. The lamp goes out, and the vehicle is free again.`,
      ], after: [
        `One press per moment, nothing more. **A request that has not reached the seventh moment stays at the top of the screen, day and night, even if the team has changed.** It is the most useful rule of the whole software, and it is simple to build.`,
        `A cancelled request is closed too, with a word: who cancelled, when, why. It does not disappear.`,
      ] },
      { heading: 'Six organisations, six ways of working', body: [
        `“Ambulance app”, “ambulance dispatch software”, “patient transport software”: these words cover different trades. Look for the line that resembles you: the gesture that matters, what is feared, what stops the project.`,
      ], preOrdered: [
        `**A small ambulance company.** The gesture: take a call and offer an honest time. The fear: two people promising the same vehicle. What stops the project: a screen slower than the sheet.`,
        `**A company with dialysis contracts.** The gesture: prepare the week in one go. The fear: a forgotten return. What stops the project: a tool that cannot repeat a journey, or skip one.`,
        `**A clinic with its own vehicles.** The gesture: ask for a transfer from the ward, without phoning. The fear: a patient waiting in a corridor. What stops the project: typing the name a second time, next to the clinic software.`,
        `**An assistance company or an insurer.** The gesture: follow a case entrusted to a partner. The fear: knowing nothing for three hours. What stops the project: forcing every partner to change tools.`,
        `**An industrial site or a remote base.** The gesture: check every morning that the vehicle is ready. The fear: a flat battery on the day it is needed. What stops the project: an app that demands a network in the middle of the desert.`,
        `**An organiser of events and matches.** The gesture: know who is posted where, and who replaces them. The fear: an empty post when a vehicle leaves. What stops the project: a plan made for one day and never read again.`,
      ], after: [
        `You recognise yourself in two lines? Write down which one comes first. **A first version that serves one way of working well is better than a screen filled for all six.** And if what you need is the patient record, admissions or consultations, it lives elsewhere: [hospital and clinic software](${L.hopital}), or [software for a medical practice](${L.cabinet}).`,
      ] },
      { heading: 'On the phone: ten questions, asked only once', body: [
        `On the phone, the family is worried and speaks fast. The sheet helps to ask for the essentials in the same order, at every call. The person may speak in Darija, Arabic, Tamazight or French. The sheet is written once, and everybody reads the same one.`,
      ], preOrdered: [
        `**Who is calling, and on which number can we call back?** The number first: if the line drops, you can call again.`,
        `**For which day and what time?** Now, this afternoon, or every Tuesday.`,
        `**Where is the patient?** A municipality, a district, a landmark, a floor. A point on the map if the family can send it.`,
        `**Is there a lift, and is it working today?**`,
        `**Does the person walk, sit or lie down?** Do they stay in their own wheelchair?`,
        `**Which equipment must follow?** Note what the family or the clinic reports, in their words. It is not a medical decision on your side.`,
        `**Where is the patient going, and which service expects them?** The name of the service, not only the name of the hospital.`,
        `**Who will be there on arrival?** A name and a number, at the start and at the destination.`,
        `**Is somebody coming along?** How many people?`,
        `**Is a return needed?** If so, a second request opens at once, linked to the first.`,
      ], after: [
        `**Read it back aloud before hanging up: the place, the time, the floor, the service.** A few seconds, and a mistake is corrected while the person is still on the line.`,
        `“Like last time” is a dangerous phrase. The sheet can offer the last request from the same number. It then shows every line to confirm: the floor may have changed, and the patient may walk less well than before. For a place without a street number, see [how to deliver without an address](${L.adresse}): the point on the map, the landmark and the right door serve here too.`,
      ] },
      { heading: 'The call your company must not keep', body: [
        `Some people call you because they found your number first. What they describe belongs to the public emergency services, not to an organised transport.`,
        `In that case, the person at the phone does not fill in a sheet. They say clearly to call the emergency services, give the number written in front of them, and repeat it.`,
      ], after: [
        `What does the software do? Very little, and on purpose. It keeps on screen a sentence approved by your medical lead, with the official numbers for your wilaya, checked by you. It offers a button, “directed to the emergency services”, which keeps the time. **It asks no triage question, shows no score, and never ranks a call by severity.**`,
        `Who writes that sentence? A responsible doctor, not a software company. Ask for this text before the screen is drawn. If nobody can write it, that gap comes before the software.`,
      ] },
      { heading: 'What was not asked is waiting on the stairs', body: [
        `Here are six questions of the sheet, and six example surprises. A crew of two for four floors. A stretcher too long for the stairs. A device announced too late. An entrance nobody can find. A locked door. A service that expects nobody.`,
        `Each question asked plugs in a cord. When all the cords of a surprise are plugged in, the lamp goes out. **Add a question, take one away.**`,
      ], visual: 'fiche', after: [
        `With the place and the person to call, two surprises out of 6 are avoided: the crew finds the door, and somebody opens it. The other four remain. Ask the questions in the order of the sheet, and the count rises by one surprise each time, up to 6.`,
        `Notice the sixth. The name of the service is not enough, there must also be somebody to call. **A sheet full of words and without a phone number leaves the crew alone at a door.**`,
        `In real life, surprises will remain. The sheet does not remove them all. Ask your crews for the last three, and add the question that was missing.`,
      ] },
      { heading: 'The nearest, or the one that suits?', body: [
        `“Which ambulance is the nearest?” A map can answer. But it is not the right question. The right one is: “which one can make this journey?”`,
        `It is 9:45 in our example. Six vehicles, each with its minutes of road, its equipment, its crew and its state. One is at the garage, one crew is on break, one vehicle is busy. **Choose a request, and follow the cord.**`,
      ], visual: 'proche', after: [
        `On the fourth floor without a lift, vehicle 2 is 4 minutes away. It has no carrying chair, and its crew is two people when three are needed. The first one that suits is vehicle 4, 18 minutes away: 14 more, but a single trip.`,
        `For dialysis, with a seated patient, the nearest is the right one: vehicle 1, 6 minutes away. For the stand-by at a match, vehicle 5 is close and well equipped, but the crew is on break until 10:00. **A break is respected. Software that shows it as available tires the teams and misleads the office.**`,
        `The number to watch is the last one: how many vehicles suit? When it is 1, your day rests on a single crew. You know it before the breakdown, not after.`,
      ] },
      { heading: 'The software proposes, a person decides', body: [
        `Good ambulance dispatch leaves the decision to the person who knows the town, the teams and the families. The tool sorts, they choose.`,
      ], list: [
        `**Three proposals, not one.** With, for each, the minutes and the reason in plain words.`,
        `**The vehicles set aside stay visible,** with their reason: “no ramp”, “busy until 10:10”.`,
        `**Choosing differently asks for a word.** “The crew knows this family.” That word is not a fault, it is information.`,
        `**Two people do not take the same request.** As soon as one opens it, the other sees their name.`,
        `**Changing vehicle on the way takes one gesture,** and the first crew is told before the new one.`,
        `**Refusing is an answer.** Note why, and tell the family that they need to look elsewhere.`,
      ], after: [
        `**A month later, read the reasons again.** If “no carrying chair” comes back every week, you do not have a software problem: you are missing a carrying chair.`,
      ] },
      { heading: 'Dialysis: an outward trip, a return, and next week', body: [
        `The same people, the same days, the same road. It is the most regular work, and the place where an omission hurts most: a tired person waits alone, in a hall.`,
      ], list: [
        `**A series, not a copy.** “Tuesday, Thursday, Saturday, pick-up at 6:30.” The journeys create themselves, and each can change without breaking the others.`,
        `**The return is its own request.** It has its time, its vehicle, its lamp. It is not a note at the bottom of the outward trip.`,
        `**The time of the return moves.** The session may end late. The centre presses “ready in fifteen minutes”, and the return finds its place.`,
        `**A public holiday, a closed centre, a moved session.** The series asks for a confirmation the day before for those days.`,
        `**Ramadan.** The centre may change its hours, and traffic changes before iftar. Prepare a separate series, with a start date and an end date.`,
        `**A hospital stay.** The series is paused. It does not keep sending a vehicle to a door.`,
        `**The same crew where possible.** The patient knows them, and they know the stairs.`,
      ], after: [
        `Every evening, there is a single list to read: today’s outward trips that have no closed return. **If it is not empty, call before going home.** Even with a simple table, this list deserves to exist from tomorrow.`,
      ] },
      { heading: 'How many minutes to leave between two journeys?', body: [
        `A crew schedule that is too tight looks good at 7:00, and is wrong by 10:00. A schedule that is too loose leaves patients without a place. Let us look at both.`,
        `Our example: one vehicle, a day from 7:00 to 17:00, two crews who take turns, twelve journeys asked for in a fixed order. Each journey takes 40 to 55 minutes. Eight of them lose time on the way, from 5 to 40 minutes: traffic, lift out of order, session ended late. **Change the margin.**`,
      ], visual: 'marge', after: [
        `Without a margin, all twelve journeys fit in the day, and 11 start late. Patients wait 940 minutes in total, and the last departure slips from 15:40 to 18:25. With 15 minutes, 9 journeys have a place, 5 start late, and the wait falls to 70 minutes. With 35 minutes, no delay is left, but 5 requests have no place.`,
        `**There is no right number that holds everywhere. There is a choice, and it must be said.** Fifteen minutes of margin and nine patients transported properly, or twelve promises and eleven calls to apologise?`,
        `The margin can also change with the hour, the municipality and the hospital. Your own times will tell you better than a general rule. That is why they must be noted, without missing one: we are coming to it. For the order of stops on a delivery round, the reasoning is different: [here is that page](${L.tournees}).`,
      ] },
      { heading: 'In the hands of the crew', body: [
        `It is night, it is raining, one hand is holding a door. The crew’s app has no right to be complicated.`,
      ], list: [
        `**One large button at a time.** The one for the next moment: “I have arrived”. It can be pressed with a glove.`,
        `**A dark background at night,** and letters that can be read at arm’s length.`,
        `**Nothing to type while driving.** When the vehicle moves, the screen shows the road and the time. The rest waits for the stop.`,
        `**A dictated sentence, when stopped.** “Lift out of order, we are taking the stairs.” It is read back before sending.`,
        `**Everything works without a network.** The press keeps its time, and leaves when the phone finds the connection again. The method has [its own page](${L.horsligne}).`,
        `**A mistake can be corrected.** “I pressed the wrong button” must exist, and leave a trace.`,
        `**Calling stays possible,** in one gesture: the family, the office, the emergency services.`,
      ], after: [
        `Have the mock-up tried by the most sceptical crew, in the vehicle, with their gloves. **If two days of training are needed, the screen must be redrawn.** And plan a fixed mount and a charger in every vehicle: it is a detail, and it avoids a dead phone at 16:00.`,
      ] },
      { heading: 'Position: during the shift, and not after', body: [
        `The office needs to know where the vehicle is. It does not need to know where the crew spends the evening. Put this sentence in the rules, and in the code.`,
      ], list: [
        `**The position starts with the shift and stops with it.** A sign on the screen shows it all the time.`,
        `**On Android,** an app left in the background receives the position only [a few times each hour](${L.bgloc}), on Android 8.0 and higher. For continuous tracking, the documentation provides a foreground service, which shows [a status bar notification](${L.fgs}): the crew sees that sharing is active.`,
        `**On iPhone,** the system suspends most apps shortly after they move to the background. Apple explains [how to request location updates](${L.iosloc}), and invites you to consider whether the app really needs them.`,
        `**A GPS box already fitted in the vehicle** may be enough. It does not depend on the phone, and follows nobody home.`,
        `**History has an end.** Decide how long journeys are kept, and who may read them again.`,
      ], after: [
        `Explain all this to the crews before installing anything, and ask for their opinion. **A team that feels watched ends up switching the phone off, and the line is cut.** For the rules on tracking employees, ask a professional.`,
      ] },
      { heading: 'A request must ring, then be confirmed', body: [
        `A request sent is not a request received. The phone may be silent, empty, or at the bottom of a bag.`,
      ], preOrdered: [
        `**The crew confirms with one press.** Without a confirmation, the request stays orange on the office screen.`,
        `**After a delay chosen by you, the office calls.** A real call, from one person to another.`,
        `**Without an answer, change vehicle,** and write it down.`,
      ], after: [
        `The phone itself sets limits. At Apple, a so-called critical alert, which bypasses the mute switch, [requires an approved authorisation](${L.critical}). Nobody can guarantee it to you. A lower level, “time sensitive”, can break through some filters, but the person can turn it off.`,
        `**Practical conclusion: the notification helps, the confirmation proves, and the call catches what is left.** Build all three. The rest of the subject, with the channels and the reasons why a message does not arrive, has [its page](${L.notifs}).`,
      ] },
      { heading: 'Seven times on one line, and a single one missing', body: [
        `Let us take an example mission. Call received at 9:40. Vehicle chosen at 9:46. Departure at 9:50. Arrival at the patient at 10:12. Patient on board at 10:31. Arrival at destination at 10:55. Handover at 11:20. In total, 100 minutes.`,
        `Each time answers a question. **Take one away, and see which question is left without an answer.**`,
      ], visual: 'heures', after: [
        `Without the time of the call, your log shows 26 minutes before the arrival. The family waited 32. Both are right, and the conversation starts badly. **Time is counted from the call: that is when the wait begins for somebody.**`,
        `Without the arrival at destination, 49 minutes are mixed together: 24 on the road, and 25 at the hospital door. You can no longer tell the clinic that its reception takes longer than your journey.`,
        `Without the handover, the vehicle still looks busy, and nobody knows who received the patient. It is an easy time to forget: the crew is already thinking of what comes next. Make it simple: one press, one name, one service.`,
        `A word for the IT person: store each time in the [RFC 3339](${L.rfc}) format, with the offset written, and keep the time of the press apart from the time of sending.`,
      ] },
      { heading: 'The family watches a link, not the window', body: [
        `“Where are you?” A simple link can answer this question, without an account or an installation. Count these calls before and after, to know what it changes for you.`,
      ], list: [
        `**The state, in one line.** “The crew has left.” “The crew has arrived.” “The patient has been handed over.”`,
        `**An estimated time, and the word “estimated”.** A range is better than a precise minute. A map does not know about the broken lift.`,
        `**No name in the address of the link.** Neither the patient, nor the illness, nor the hospital. A series of letters drawn at random, nothing else.`,
        `**A link that expires** shortly after the handover. Shared by mistake in a group, it no longer shows anything.`,
        `**The clinic has its own page,** with all its open requests, and one login per person.`,
        `**A delay is announced before the planned time,** not after. Even two words are enough.`,
      ], after: [
        `Some families will never read a link. The phone remains. But the person who answers now has the same information in front of them. **Saying “the crew has been at the door of the building for two minutes” is calmer than “it is coming”.** To send this link by SMS, see [the sending services in Algeria](${L.sms}).`,
      ] },
      { heading: 'Maps: the right door matters more than the right road', body: [
        `A hospital has several entrances. Navigation takes you to the address. It does not tell you that dialysis is at the back, and that this gate closes at 18:00.`,
      ], list: [
        `**Your own book of doors.** For each establishment: the ambulance entrance, the floor, the service, the reception number, a photo of the gate.`,
        `**Landmarks, the way people speak.** “After the station, the lane on the right.”`,
        `**A closed road is reported in one gesture,** and disappears by itself after a chosen time, unless somebody confirms it.`,
        `**Minutes, not kilometres.** Compare durations, at the hour of the journey.`,
        `**No promise.** The map estimates. Rain, a match or a demonstration contradicts it.`,
      ], after: [
        `For the base map, [OpenStreetMap](${L.osm}) offers open data. Its licence asks you to credit OpenStreetMap and its contributors; if you alter the data or build upon it, you may distribute the result only under the same licence. The open engine [OSRM](${L.osrm}) can read this data and compute road routes. **Before choosing a map, free or paid, try it on twenty of your real addresses, ten of them outside the big cities.**`,
        `Your book of doors belongs to you. It is worth more than the map. The rest of the subject is covered in [the interactive map](${L.carte}).`,
      ] },
      { heading: 'Before taking the road: five minutes, one signature', body: [
        `The morning check may already exist on paper. The phone adds one thing: the gap is visible at once, to the right person.`,
      ], preOrdered: [
        `**The list is yours,** written by your manager. The software invents no line.`,
        `**Oxygen and consumables are counted,** with a threshold set by you. Below it, a restocking request leaves.`,
        `**A photo when something is damaged.** Never of the patient.`,
        `**Cleaning is noted** after the journey, with a name and a time.`,
        `**A signature from the crew who takes the vehicle,** and from the one who returns it.`,
        `**A defect blocks or does not block.** Your manager has decided in advance which ones take the vehicle out of service.`,
      ], after: [
        `A vehicle taken out of service disappears from the proposals, with its reason. **It is the most useful link between the garage and the phone.** Fuel, maintenance by kilometre and the record of each vehicle already have their pages: [fleet management](${L.flotte}) and [the vehicle fleet file](${L.parc}).`,
      ] },
      { heading: 'Rested crews, and papers up to date', body: [
        `A vehicle without a crew is a parked vehicle. The tool must know the people, not only the engines.`,
      ], list: [
        `**Who is on duty, with whom, until what time.** The office sees the end of the shift before proposing a long journey.`,
        `**The break is a protected slot.** Moving it needs the crew’s agreement.`,
        `**Papers that expire:** licences, certificates, medical visit. A reminder before the date, to the person and to their manager.`,
        `**The change of shift.** The evening team sees the lines still open, and takes them over one by one, aloud.`,
        `**A difficult journey can be flagged.** A discreet word, read by a single person, so that somebody checks on the crew.`,
      ], after: [
        `Building a schedule, swaps and replacements have [their page](${L.planning}). For the rules on working hours, ask a professional. **Here, remember one thing: tiredness must show on the screen before it shows on the road.**`,
      ] },
      { heading: 'Health information: only what the journey needs', body: [
        `To transport a person, you need to know whether they walk, on which floor they live and which equipment follows. You do not need to know their whole history.`,
      ], list: [
        `**One line, “what the crew must know”,** filled in with the words of the clinic or the family. No diagnosis out of habit.`,
        `**Each person sees their part.** The crew sees today’s mission. Billing sees a date and a journey. The clinic sees its own patients.`,
        `**After the handover, the crew no longer sees the sheet,** once a delay set by you has passed.`,
        `**A log says who opened what.** Somebody reads it, otherwise it serves no purpose. [Rights and the log](${L.roles}) are explained separately.`,
        `**A deletion date,** written before the first sheet.`,
        `**No chat group with names of patients.** It is the easiest habit to pick up, and the hardest to repair. A screenshot never comes back.`,
        `**A lost phone is cut off remotely,** and keeps almost nothing.`,
      ], after: [
        `Health data has rules. We are a software company, and we summarise none of them: ask a professional what you must declare, keep and delete, and where the data may be hosted. **Ask before the first screen, because the answer can change the architecture.**`,
      ] },
      { heading: 'The approvals, before the software', body: [
        `Opening a patient transport company requires authorisations. The vehicle, the equipment and the staff may have their own requirements. This page quotes none, because it could be wrong. Here are the questions to take to the competent directorate of your wilaya and to a professional.`,
      ], preOrdered: [
        `**Which approval for my activity,** and who must apply for it?`,
        `**What must each vehicle contain,** and who checks it?`,
        `**Whom may I employ in the crew?**`,
        `**Does an app that connects families with ambulance companies need an authorisation of its own?**`,
        `**Which documents must be kept, and for how long?**`,
        `**May I present myself as an emergency service?** If not, how do I say so clearly to the public?`,
      ], after: [
        `**Ask for a written answer, and file it with the specification.** An approval refused after six screens have been built is an expense nobody gets back.`,
      ] },
      { heading: 'Three papers that everybody asks for', body: [
        `The line is closed, the patient has arrived. What is left is to prove it, without typing anything again.`,
      ], list: [
        `**The transport slip.** Who, from where, to where, the times, the crew, the vehicle. It fills itself with the presses of the day. The model is yours.`,
        `**The signature at the handover.** The name and the service of the person who receives. If they have no time to sign, the crew notes it, with the name.`,
        `**The monthly statement for a clinic.** All its transports, with their times, in a file it can open. Gaps are discussed line by line.`,
        `**The accounting export.** A clean list of completed missions. Amounts, taxes and invoices are settled with your accountant, in their tool.`,
      ], after: [
        `**A corrected slip keeps its first version.** Otherwise it no longer proves anything. If your partners ask for a more formal signature, ask a professional what is accepted, then see [electronic signature](${L.signature}).`,
      ] },
      { heading: 'Six unexpected events, with an answer written the day before', body: [
        `A journey can go wrong without anybody having worked badly. It is better to have written what comes next on a quiet day.`,
        `For each example event: what the crew does, what the application does, who is told, what is written. **Choose what happens.**`,
      ], visual: 'imprevu', after: [
        `Take “No network in the basement”. The crew presses as usual. The time of the press stays right, even if it is sent twenty minutes later. Meanwhile, the office reads “last contact at 10:52”, and not “all is well”.`,
        `Take “The service does not expect the patient”. The temptation is to press “handed over” in order to leave. The screen asks for a name. **No name, no handover: the lamp stays lit, and the office calls.**`,
        `Take, finally, “The patient’s condition changes on the road”. Here the application is almost silent. The crew follows its own training and calls the public emergency services. The screen offers a call button and the position of the vehicle. **It gives no advice, no measurement, no opinion.** That is not its place.`,
      ] },
      { heading: 'An app to request a transport', body: [
        `You dream of an ambulance app where a family requests a journey in three gestures: a non-emergency medical transport app. The idea is good. It is also harder than the internal tool, for reasons that have nothing to do with the screen.`,
      ], list: [
        `**The first screen talks about emergencies.** “Is this an emergency? Call the public emergency services”, with the button. Before signing up, before anything.`,
        `**A request is not a booking.** A person calls back to check the floor, the time and the service. The app shows “received”, then “confirmed”.`,
        `**Availability is shown honestly.** “No vehicle before 14:00” is a good answer. Little ambulances moving on a map and not free are a bad one.`,
        `**One wilaya at a time.** If you cover Algiers and Blida, say so at the entrance. Elsewhere, the app declines politely.`,
        `**Abuse exists.** A verified number, a limit on requests, and a person who can block.`,
        `**Payment is discussed before it is programmed.** With whom, when, and what happens if the journey is cancelled? Ask a professional too.`,
        `**Approved partners, checked by you.** Their document, its end date, and immediate removal if it expires.`,
      ], after: [
        `**Start with the internal tool.** Without it, a request received through the app lands on the same sheet as the others, and gets lost in the same way. When your crews press the seven buttons without thinking about it, open the door to ten families you know. Then to a hundred.`,
      ] },
      { heading: 'Measure, after writing the definition', body: [
        `A figure without a definition creates a dispute. Write the sentence first, then count.`,
      ], list: [
        `**From the call to the choice:** between the sheet opened and the vehicle chosen. It shows your own organisation.`,
        `**From the call to the arrival:** what the family feels. For a request made the day before, count the gap with the promised time instead.`,
        `**At the hospital door:** between the arrival and the handover. Look at it by establishment, then talk about it with them.`,
        `**Forgotten returns.** The only reasonable goal is zero, and each one is told in the team, without looking for somebody to blame.`,
        `**Journeys made twice,** with their reason: incomplete sheet, wrong vehicle, address.`,
        `**Refused requests, and why.** It is the most sincere shopping list you will have.`,
      ], after: [
        `**No ranking of crews.** The crew that takes the difficult stairs will always have the longest journeys. A table of the fastest pushes people to rush, then to press the button too early. Measure the path, not the people.`,
      ] },
      { heading: 'AI: it prepares the sheet, it does not judge a patient', body: [
        `An AI can remove typing and spot an omission. First, what it can prepare.`,
      ], preOrdered: [
        `**Write down what was said,** from a call recorded with consent. A person corrects it before the sheet leaves.`,
        `**Fill in the sheet from a dictated message.** “Transfer tomorrow at eight, clinic, second floor, patient lying down.” Every box is still to be confirmed.`,
        `**Group regular journeys** that go in the same direction, and submit the idea to the office.`,
        `**Spot a missing return.** A simple calculation is enough for that, without AI: an outward trip closed, no return open.`,
      ], after: [
        `And what it must never do:`,
      ], ordered: [
        `**Judge how serious a condition is.** Not with a mark, not with a colour, not with “probably”.`,
        `**Refuse a call** or put it on hold according to what it believes it understands.`,
        `**Answer in place of a person** when somebody calls for an emergency. A [voice agent](${L.vocal}) can confirm a journey planned for the next day, and hands over as soon as the conversation leaves that frame.`,
        `**Keep voices and names anywhere but with you.** A [private AI](${L.llm}) can run on your servers or in Europe. See [our AI systems](${L.ai}).`,
      ] },
      { heading: 'Connect the line to what you already have', body: [
        `You have a phone, perhaps GPS boxes, and accounting software. A good project builds on them.`,
      ], list: [
        `**The office phone.** When a known number calls, its last sheet appears. Ask your operator what your installation allows.`,
        `**The clinic software.** It sends a transfer request with the bare minimum, and receives the handover time. The medical record stays with the clinic.`,
        `**The GPS boxes.** Some provide an interface to read positions. Check it in the contract before signing. Here are [the GPS tracking suppliers in Algeria](${L.gps}).`,
        `**Accounting.** A clean export every month is better than a fragile connection.`,
        `**A partner who has nothing.** A simple link lets them confirm a mission and give its times.`,
      ], after: [
        `**Decide for each connection what happens when it goes down.** The answer must be: work goes on, and the data catches up. How to link existing software has [its own page](${L.api}).`,
      ] },
      { heading: 'French, Arabic, Darija, Tamazight', body: [
        `The office may write in French, the crew reads in Arabic, the family speaks Darija or Tamazight. The line must not be cut because of a word.`,
      ], list: [
        `**Choices rather than free text.** “Sitting”, “lying”, “4th floor” translate without error. A free sentence does not.`,
        `**Each person chooses the language of their screen.** The sheet is the same.`,
        `**Names are written in both scripts.** A name misread at the door of a service costs everybody time.`,
        `**The questions of the sheet exist in Darija,** written as they are spoken. Read them aloud with the person at the phone.`,
        `**Tamazight:** ask your teams and the families which words they use, and in which script they read them.`,
        `**For a transcription,** measure with your own sentences, in each language. Count the wrong floors, times and names.`,
      ], after: [
        `An Arabic screen is read from right to left, with times and numbers in the middle: [this is built from the start](${L.bilingue}).`,
      ] },
      { heading: 'Ready-made, configured, or custom', body: [
        `Three honest answers, from the lightest to the longest.`,
      ], preOrdered: [
        `**A calendar and a shared sheet** suit one or two vehicles. Add a “return closed” column and read it again every evening.`,
        `**Existing dispatch software, configured for you,** suits you if your work resembles what it provides for. Check five points: Arabic on screen, work without a network, repeated journeys with their return, export of your data, and where it is hosted.`,
        `**Custom software is worth discussing** when you have contracts with different rules, several bases, partners to connect, a clinic that wants to request from its own tool, or data that must not leave your servers.`,
      ], after: [
        `**Try an existing tool for two weeks, with two vehicles and paper alongside.** What you miss at the end becomes your list. If it fits in three lines, keep the tool. For the crew’s app itself, see [what we do on mobile](${L.mobile}).`,
      ] },
      { heading: 'The test: a basement, an empty battery, midnight', body: [
        `Ambulance software is tested where it will fail, before it matters.`,
      ], preOrdered: [
        `**The basement without a network.** Three presses, then back up. Are the three times right, and in order?`,
        `**The phone at 5%.** It switches off. The crew logs in on another one. Is the mission still there?`,
        `**Two people take the same request,** at the same instant. Only one must get it, and the other must know.`,
        `**Midnight.** A journey starts on Monday at 23:50 and ends on Tuesday. In which day does it appear?`,
        `**A vehicle booked twice.** The tool must say so at the moment of choice, not the next day.`,
        `**An outward trip without a return.** Wait until evening. Who is told?`,
        `**The button pressed twice.** Only one arrival must be written.`,
        `**A real week, with paper in parallel.** Every evening, compare the two. Every difference has an explanation.`,
      ], after: [
        `**Paper is removed only after a week without an unexplained difference.** And the team decides it, not the software company.`,
      ] },
      { heading: 'Everything is down? Paper is ready', body: [
        `One day, the server, the electricity or the Internet will be missing. The patients will still be there.`,
      ], preOrdered: [
        `**A pad of printed sheets,** with the same questions in the same order as the screen. In the office, and in every vehicle.`,
        `**The list of the day is printed every morning:** journeys, returns, numbers. One sheet is enough. It is locked away, then destroyed.`,
        `**A second phone, with another operator,** charged.`,
        `**A sentence everybody knows:** “We are switching to paper.” A single person says it, and notes the time.`,
        `**On return, the times are copied in,** marked “entered afterwards”, with a name.`,
      ], after: [
        `**Do the exercise twice a year, on a quiet morning, for one hour.** You will know where the sheets are. And for the data to come back too, the restore must have been tried: [here is how](${L.backup}).`,
      ] },
      { heading: 'The cases where it is better not to build', body: [
        `Here is when we advise you to wait, or to do something simpler.`,
      ], list: [
        `**You do not have your approval yet.** Get it first.`,
        `**One vehicle, one person at the phone.** A sheet and a calendar are enough.`,
        `**Nobody wants to fill in the sheet.** A screen does not create that habit. Start on paper.`,
        `**You are looking for a tool that triages patients.** It is not what this page describes, and it is not for a software company to decide.`,
        `**You want to watch your teams.** They will understand it from the first day, and they will stop pressing.`,
        `**Nobody will answer the software’s questions after the opening.** You need somebody on your side, even a few hours a week.`,
      ], after: [
        `**One thing to do this evening, without any software:** take today’s outward trips, and look for the return of each. Note the time and the name of the person who received the patient. If one is missing, you have found your first open line.`,
      ] },
      { heading: 'Fifteen words for the IT person', body: [
        `To read before the meeting, in order to ask good questions.`,
      ], list: [
        `**CAD, computer-aided dispatch.** The name of software that helps to assign vehicles. Nothing to do with industrial drawing.`,
        `**State machine.** The rule that says which moment can follow which. A handover without an arrival must be impossible.`,
        `**Geofence.** An area on the map. It can suggest “you have arrived”. The crew confirms.`,
        `**ETA matrix.** The table of durations between each vehicle and each place.`,
        `**Geocoding.** Turning an address into a point on the map. To be tried with your real addresses.`,
        `**Idempotent event.** A press received twice counts only once.`,
        `**Offline queue.** The line of presses waiting for the network, in order.`,
        `**Optimistic lock.** What stops two people from changing the same request without knowing it.`,
        `**Webhook.** A message sent by one piece of software to another when something changes.`,
        `**SIP.** The language of telephony over the Internet. Useful to show the sheet when a call comes in.`,
        `**Audit log.** The log that nobody can rewrite.`,
        `**UTC.** The reference time. Store in it, display the time in Algiers.`,
        `**RFC 3339.** The way to write a date and a time without ambiguity.`,
        `**Foreground service.** On Android, work that the person can see, thanks to a notification.`,
        `**Data retention.** How long each piece of data is kept, then its deletion.`,
      ] },
      { heading: 'Building, one proof at a time', body: [
        `No duration here. At each step, something you can check yourself.`,
      ], preOrdered: [
        `**The rules, written.** The sentence for emergencies, the data kept, the approvals. Proof: the answers, in a folder, with a name.`,
        `**The sheet, on paper.** Proof: a week of calls, and the three questions you added.`,
        `**The office screen.** One request, seven moments, one lamp. Proof: a day replayed without a phone.`,
        `**The crew’s app,** with its large buttons, without a network. Proof: the basement.`,
        `**The choice of vehicle,** with its reason. Proof: ten past requests, read again with the person at the phone.`,
        `**Series and returns.** Proof: a week of dialysis, including a public holiday and a session that ends late.`,
        `**The link for the family, the clinic’s page.** Proof: the link opened a week later no longer shows anything.`,
        `**A week in parallel with paper.** Proof: the list of differences, all explained.`,
      ], after: [
        `The app open to families, telephony and AI come after. **The third step is already useful alone: one page that shows the lines still open.**`,
      ] },
      { heading: 'Your project, on a single page', body: [
        `Copy these lines, answer in a few words, and send the same sheet to every company.`,
      ], preOrdered: [
        `**Who you are:** company, clinic, assistance, site, event.`,
        `**Your approval:** obtained, applied for, or to be checked.`,
        `**Your vehicles:** how many, and what each contains.`,
        `**Your crews:** how many people, which hours.`,
        `**A real day:** every request, without any patient’s name.`,
        `**The share of regular journeys,** and how you follow the returns.`,
        `**Who answers the phone,** by day, at night, on Friday.`,
        `**Your sentence for emergencies,** and who approved it.`,
        `**The last three surprises on site.**`,
        `**Your current tools:** phone, GPS, clinic, accounting.`,
        `**The languages,** in the office and in the vehicles.`,
        `**The places without a network.**`,
        `**Who sees what, and when it is deleted.**`,
        `**In whose name** the code and the accounts will be.`,
      ], after: [
        `The long version is written with [the specification](${L.cahier}). To weigh existing software against custom work, see [how to decide](${L.choisir}).`,
      ] },
      { heading: 'The best companies to develop ambulance software in Algeria', body: [
        `This page ranks nobody. And let us say it plainly: **we have not checked which of these companies have already built ambulance software.** Here are lists with their sources, according to what you are looking for.`,
      ], list: [
        `**An internal tool, from the phone to the handover:** [custom software development](${L.sm}).`,
        `**An app for crews or families:** the [app development companies](${L.apps}).`,
        `**Knowing where the vehicles are:** [GPS tracking](${L.gps}), and [fleet and transport software](${L.parcs}).`,
        `**Knowing the health apps already present:** [medical apps in Algeria](${L.medicales}).`,
        `**Talking to an insurer:** what [insurance companies offer online](${L.assurance}).`,
      ], after: [
        `Then seven questions, for all of them, ours included. **Ask for a demonstration rather than an answer.**`,
      ], ordered: [
        `**“Cut the network, press three times, put it back. Show us the times.”**`,
        `**“Close this mission without the name of a person who receives. What happens?”**`,
        `**“Two of us take the same request. Who gets it?”**`,
        `**“Create a dialysis series, then move a single Thursday. Where is the return?”**`,
        `**“What does your tool do when somebody describes an emergency?”** The right answer is short.`,
        `**“Who opened this sheet yesterday? Show us the log.”**`,
        `**“We are leaving in a year. Export our missions in front of us.”**`,
      ] },
      { heading: 'Symloop, and the line between the call and the handover', body: [
        `Symloop is a software company in Algiers and Sétif, with more than 100 projects delivered. It builds custom software, iOS and Android apps, web platforms, SaaS and AI systems, including private AI, on the client’s servers or in Europe. **Care, the road and the decision remain your work. Ours is to keep the information whole between the three.**`,
        `Four points to know before writing to us.`,
      ], list: [
        `**A written scope before starting.** The call sheet, the seven moments, the six unexpected events and the emergency sentence have their place in it. If a point matters to you, ask for it to be there.`,
        `**A demo every two weeks.** Come with a crew and a phone from the service.`,
        `**The code and the accounts in the client’s name.** For another rule, have it written in the scope.`,
        `**A rating of 5.0 on Clutch,** to read at the source.`,
      ], after: [
        `See [software development](${L.soft}), then [write to us](${L.contact}) with three things: your current call sheet, empty, a day of journeys without any name, and the last surprise on a staircase. **Even a crumpled sheet is a good start.**`,
      ] },
      { heading: 'Twelve questions about ambulance software', faq: [
        { q: 'What is ambulance software?', a: `A tool that follows a transport request from the call to the patient handover. It keeps the sheet, helps to choose a vehicle that suits, tells the crew, notes the times and prepares the documents. It does not decide on the condition of a patient.` },
        { q: 'Which functions come first?', a: `The call sheet, the seven moments of the mission and the list of lines still open. Then add the crew’s app without a network, then regular journeys with their return. The rest can wait.` },
        { q: 'Is an Excel sheet enough?', a: `Yes, with one or two vehicles and a single person at the phone. It becomes fragile when several people edit it, when journeys repeat, or when a clinic asks for the exact time of a handover.` },
        { q: 'Can the app find the nearest ambulance?', a: `Yes, but the nearest does not always suit. In our fourth-floor example, it is 4 minutes away without the equipment needed, and the first one that suits is 18 minutes away. The tool compares equipment, crew, state and minutes, then a person chooses.` },
        { q: 'How should dialysis journeys be managed?', a: `With series, and a return that is a separate request with its own time. Keep a margin between two journeys: in our example, without a margin, 11 journeys out of 12 start late; with 15 minutes, 5 out of 9. Read the returns still open every evening.` },
        { q: 'Does it work without a network?', a: `Yes, if it is built for that. The press keeps its time on the phone and leaves when the connection returns. Ask for the basement test before signing. Meanwhile, the office sees the time of the last contact.` },
        { q: 'Can the family follow the vehicle?', a: `Yes, through a link that shows the state of the transport and an estimated time. It contains no name and expires after the handover. An estimate remains an estimate: traffic and the hospital can change it.` },
        { q: 'Does the software decide the priority of a patient?', a: `No. It does not triage, score or advise. If a call is an emergency, the person at the phone says to call the public emergency services. That sentence is written and approved by a medical lead.` },
        { q: 'Is there an app to call an ambulance in Algeria?', a: `We have not made that list, so we name none. In an emergency, do not wait for an app: call the public emergency services or the nearest hospital.` },
        { q: 'How is patient information protected?', a: `By keeping little: what the journey needs, and nothing else. Each person sees their part, a log notes who opened what, a deletion date is set, and no name circulates in a chat group. For the rules, ask a professional.` },
        { q: 'Which phones for the crews?', a: `Phones that belong to the service rather than to the people, with a screen that is readable at night, a good battery, a mount and a charger in the vehicle. Try the app on the chosen model, with gloves, before buying ten.` },
        { q: 'Who can develop ambulance software in Algeria?', a: `A custom software company, provided it shows the work without a network, the handover with a name and the access log. This page points to lists with their sources, without ranking anybody. Ask each of them the seven questions, ours included.` },
      ] },
    ],
    pullQuotes: [
      { after: 7, text: 'The nearest is not always the one that suits.' },
      { after: 14, text: 'Time is counted from the call, not from the departure.' },
      { after: 24, text: 'Measure the path, not the people.' },
    ],
    cta: { eyebrow: 'A lamp lit, a line open', title: 'How many lines are still open this evening?', body: 'Count today’s outward trips without a closed return, then tell us about your day, without any patient’s name. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. Written scope before starting, a demo every two weeks, code and accounts in your name.' },
    related: { label: 'Read also', items: [
      { href: L.flotte, kind: 'Fleet', name: 'Fuel, maintenance and vehicle tracking' },
      { href: L.planning, kind: 'Teams', name: 'Nobody knows who works tomorrow' },
      { href: L.horsligne, kind: 'Offline', name: 'An app that works without a network' },
      { href: L.hopital, kind: 'Clinic', name: 'Hospital and clinic software' },
      { href: L.adresse, kind: 'Address', name: 'Finding a door without an address' },
      { href: L.vocal, kind: 'Phone', name: 'A voice agent for planned calls' },
    ] },
  },
  ar: {
    kind: 'شركات الإسعاف والعيادات ومراكز غسيل الكلى والمساعدة · المكالمة والطاقم وتسليم المريض · الجزائر · 2027',
    title: 'برنامج إدارة سيارات الإسعاف في الجزائر (2027): النقل الصحي وتنسيق الطلبات والأطقم والرحلات',
    dek: 'حالة طارئة الآن؟ اتصل بمصالح الطوارئ العمومية أو بأقرب مستشفى. كُتبت هذه الصفحة لمن ينظّمون النقل: كيف يُبقي برنامج إدارة سيارات الإسعاف الخط مفتوحاً، من المكالمة إلى تسليم المريض.',
    publishedAt: 'ديسمبر 2026', readTime: '34 دقيقة قراءة', author: 'Symloop', about: ['برنامج إدارة سيارات الإسعاف', 'تطبيق إسعاف', 'النقل الصحي', 'سيارة إسعاف خاصة في الجزائر', 'تنسيق سيارات الإسعاف', 'نقل مرضى غسيل الكلى', 'جدول أطقم الإسعاف'],
    intro: [
      `**هل تحتاج إلى سيارة إسعاف الآن؟ توقّف عن القراءة واتصل بمصالح الطوارئ العمومية: الحماية المدنية، أو مصلحة SAMU، أو أقرب مستشفى.** يعرض [موقع الحماية المدنية](${L.dgpc})، كما قرأناه يوم 28 ديسمبر 2026، رقمين أخضرين: 14 و1021. لا تستطيع هذه الصفحة أن ترسل إليك سيارة، فهي موجّهة إلى من ينظّمون النقل.`,
      `**برنامج إدارة سيارات الإسعاف يتابع طلب النقل من أول مكالمة إلى لحظة تسليم المريض إلى شخص، مع اسم وساعة.** وبين اللحظتين يساعد على اختيار سيارة مناسبة، ويبلّغ الطاقم، ويحفظ أثراً يمكن الرجوع إليه.`,
      `كُتب ما يلي لمن يدير شركة إسعاف خاصة، ولمن يردّ على الهاتف فيها، ولعيادة أو مركز غسيل كلى أو مستشفى له سياراته، ولمن يريد إنشاء تطبيق لطلب النقل، ولشركة تأمين أو موقع صناعي أو منظّم تظاهرات.`,
      `**توضيح واحد، مرة واحدة.** الشركة والسيارات والطلبات والرحلات والدقائق وكل الأعداد الواردة أدناه أمثلة مركّبة. لا يوجد برنامج يحكم على خطورة حالة، ولا برنامج يعوّض مصالح الطوارئ العمومية أو الطبيب. قُرئت الصفحات الرسمية المذكورة يوم 28 ديسمبر 2026.`,
    ],
    sections: [
      { heading: 'الساعة 9:40، ثلاث مكالمات في ست دقائق', body: [
        `المشهد مركّب للمثال. تطلب عيادة نقل مريض مستلقٍ. وتطلب عائلة رحلة عودة من غسيل الكلى، «مثل المرة الماضية». أما المكالمة الثالثة فتخصّ شخصاً في الطابق الرابع، بلا مصعد.`,
        `يكتب المنسّق على ورقة، ثم يتصل بأقرب طاقم. تصل السيارة بسرعة، لكن ليس فيها ما يلزم لنزول الدرج، ولا يستطيع شخصان حمل مريض من الطابق الرابع. فتنطلق سيارة ثانية. وعلى الساعة 11:15 تتصل العيادة من جديد: «أين هي؟» ولا أحد يعرف الجواب.`,
      ], after: [
        `في المساء يأتي الحساب: رحلة أُنجزت مرتين، وعودة نُسيت. لم يهمل أحد عمله. كانت المعلومة مقطّعة بين الهاتف والورقة والسيارة.`,
        `تخيّل بدّالة هاتف قديمة. شخص يصل بسلك بين من يتصل ومن يستطيع أن يجيب، ويبقى مصباح صغير مضاءً ما دامت المكالمة مستمرة. **ونقل المريض يحتاج إلى الأمر نفسه: يُفتح الخط مع أول مكالمة، ولا يُغلق إلا حين يُسلَّم المريض إلى شخص.**`,
        `خمس أفكار تحمل هذه الصفحة كلها. الأقرب ليست دائماً المناسبة. الوقت يُحسب من المكالمة، لا من الانطلاق. ما لا يُسأل عنه في الهاتف يُكتشف على الدرج. العودة طلب ثانٍ، وليست شيئاً نتذكّره. والبرنامج لا يقرّر أبداً مدى خطورة الحالة.`,
      ] },
      { heading: 'سيارة أو سيارتان: قد يكفي تقويم', body: [
        `لديك سيارة أو سيارتان، وشخص واحد على الهاتف؟ قد يكفيك تماماً تقويم مشترك ونموذج استمارة ورقم هاتف واحد. ابدأ من هنا، واحتفظ بمالك.`,
        `يصبح برنامج النقل الصحي مفيداً حين تظهر واحدة من هذه العلامات.`,
      ], list: [
        `**عدة سيارات على الطريق في الوقت نفسه،** ولا بد من الاتصال بكل واحدة لمعرفة أين وصلت.`,
        `**رحلات تتكرر كل أسبوع،** مثل غسيل الكلى، بذهاب وعودة.`,
        `**عدة أشخاص يستقبلون المكالمات،** أو يتناوبون بين النهار والليل.`,
        `**عيادة تطلب إثباتاً:** في أي ساعة، ومن نقل، ومن استلم.`,
        `**عودة نُسيت.** مرة واحدة تكفي لطرح السؤال.`,
        `**ذاكرة المصلحة كلها عند شخص واحد،** وهذا الشخص سيخرج في عطلة.`,
      ], after: [
        `**لا شيء من هذا؟ اكتب أولاً نموذج استمارة جيداً.** سينفعك غداً، ببرنامج أو من دونه. والنموذج الوارد في هذه الصفحة لك.`,
      ] },
      { heading: 'خط واحد، وسبع لحظات', body: [
        `تسيير شركة إسعاف، من جهة الهاتف، يُختصر في جملة: أن تعرف لكل طلب إلى أي لحظة وصل. واللحظات سبع.`,
      ], preOrdered: [
        `**وصلت المكالمة.** تُفتح استمارة مع ساعتها، ويضيء المصباح.`,
        `**اختيرت السيارة.** شخص يقرّر، ويبقى السبب مكتوباً.`,
        `**انطلق الطاقم.** الاستمارة أمامه، لا ملخّص يُقال على عجل في الهاتف.`,
        `**وصل الطاقم إلى المريض.** تتوقف العائلة عن مراقبة النافذة.`,
        `**المريض في السيارة.** تستطيع المصلحة المستقبِلة أن تستعدّ.`,
        `**وصلت السيارة إلى الوجهة.** انتبه، ليست هذه هي النهاية: المريض عند الباب، ولم يُستقبل بعد.`,
        `**سُلّم المريض.** اسم ومصلحة وساعة. ينطفئ المصباح، وتصبح السيارة متاحة من جديد.`,
      ], after: [
        `ضغطة واحدة لكل لحظة، ولا شيء أكثر. **كل طلب لم يبلغ اللحظة السابعة يبقى في أعلى الشاشة، ليلاً ونهاراً، حتى لو تغيّر الفريق.** هذه أنفع قاعدة في البرنامج كله، وبناؤها بسيط.`,
        `والطلب الملغى يُغلق أيضاً، مع كلمة: من ألغى، ومتى، ولماذا. ولا يختفي.`,
      ] },
      { heading: 'ست مؤسسات، وست طرق للعمل', body: [
        `«تطبيق إسعاف»، «برنامج النقل الصحي»، «سيارة إسعاف خاصة في الجزائر»: كلمات تخفي وراءها مهناً مختلفة. ابحث عن السطر الذي يشبهك: الحركة المهمة، وما يُخشى، وما يوقف المشروع.`,
      ], preOrdered: [
        `**شركة إسعاف صغيرة.** الحركة: استقبال مكالمة واقتراح ساعة صادقة. الخشية: شخصان يَعِدان بالسيارة نفسها. ما يوقف المشروع: شاشة أبطأ من الورقة.`,
        `**شركة لها عقود لنقل مرضى غسيل الكلى.** الحركة: تحضير الأسبوع دفعة واحدة. الخشية: عودة منسية. ما يوقف المشروع: أداة لا تعرف كيف تكرّر رحلة، ولا كيف تتجاوز واحدة.`,
        `**عيادة لها سياراتها.** الحركة: طلب النقل من المصلحة، بلا هاتف. الخشية: مريض ينتظر في ممر. ما يوقف المشروع: كتابة الاسم مرة ثانية، إلى جانب برنامج العيادة.`,
        `**شركة مساعدة أو تأمين.** الحركة: متابعة ملف أُسند إلى شريك. الخشية: ألا يُعرف شيء طوال ثلاث ساعات. ما يوقف المشروع: إجبار كل شريك على تغيير أداته.`,
        `**موقع صناعي أو قاعدة معزولة.** الحركة: التأكد كل صباح من جاهزية السيارة. الخشية: بطارية فارغة يوم الحاجة إليها. ما يوقف المشروع: تطبيق يشترط الشبكة في وسط الصحراء.`,
        `**منظّم تظاهرات ومباريات.** الحركة: معرفة من يقف أين، ومن يعوّضه. الخشية: موقع فارغ حين تغادر سيارة. ما يوقف المشروع: خطة وُضعت ليوم واحد ولم تُراجَع بعده.`,
      ], after: [
        `وجدت نفسك في سطرين؟ اكتب أيهما يأتي أولاً. **نسخة أولى تخدم طريقة عمل واحدة جيداً أفضل من شاشة مملوءة للست كلها.** وإذا كانت حاجتك ملف المريض أو الدخول أو الفحوص، فمكانها آخر: [برنامج المستشفى والعيادة](${L.hopital})، أو [برنامج العيادة الطبية](${L.cabinet}).`,
      ] },
      { heading: 'على الهاتف: عشرة أسئلة، تُطرح مرة واحدة', body: [
        `على الهاتف تكون العائلة قلقة وتتكلم بسرعة. تساعد الاستمارة على طلب الأساسي بالترتيب نفسه، في كل مكالمة. قد يتكلم المتصل بالدارجة أو العربية أو الأمازيغية أو الفرنسية. أما الاستمارة فتُكتب مرة واحدة، ويقرأ الجميع النسخة نفسها.`,
      ], preOrdered: [
        `**من يتصل، وعلى أي رقم نعاود الاتصال؟** الرقم أولاً: إذا انقطع الخط أمكن الاتصال من جديد.`,
        `**لأي يوم وأي ساعة؟** الآن، أو بعد الظهر، أو كل يوم ثلاثاء.`,
        `**أين المريض؟** بلدية وحي ومَعلم وطابق. ونقطة على الخريطة إن استطاعت العائلة إرسالها.`,
        `**هل يوجد مصعد، وهل يعمل اليوم؟**`,
        `**هل يمشي المريض، أم يجلس، أم يبقى مستلقياً؟** وهل يبقى على كرسيه المتحرك؟`,
        `**أي تجهيزات يجب أن ترافقه؟** يُكتب ما تقوله العائلة أو العيادة، بكلماتها. وليس هذا قراراً طبياً من جهتك.`,
        `**إلى أين يذهب المريض، وأي مصلحة تنتظره؟** اسم المصلحة، لا اسم المستشفى وحده.`,
        `**من سيكون هناك عند الوصول؟** اسم ورقم، عند الانطلاق وعند الوجهة.`,
        `**هل يرافقه أحد؟** وكم شخصاً؟`,
        `**هل تلزم رحلة عودة؟** إذا كان الجواب نعم، يُفتح طلب ثانٍ فوراً، مربوط بالأول.`,
      ], after: [
        `**أعد القراءة بصوت مسموع قبل إنهاء المكالمة: المكان، والساعة، والطابق، والمصلحة.** ثوانٍ قليلة، ويُصحَّح الخطأ والمتصل ما زال على الخط.`,
        `«مثل المرة الماضية» عبارة خطيرة. تستطيع الاستمارة أن تقترح آخر طلب من الرقم نفسه، ثم تعرض كل سطر للتأكيد: قد يكون الطابق تغيّر، وقد يكون مشي المريض أصعب من قبل. وللمكان الذي لا رقم لشارعه، انظر [كيف نصل بلا عنوان](${L.adresse}): النقطة على الخريطة والمَعلم والباب الصحيح تنفع هنا أيضاً.`,
      ] },
      { heading: 'المكالمة التي لا يجب أن تحتفظ بها شركتك', body: [
        `يتصل بك بعض الناس لأنهم وجدوا رقمك أولاً. وما يصفونه من شأن مصالح الطوارئ العمومية، لا من شأن نقل منظَّم.`,
        `في هذه الحالة لا يملأ المنسّق أي استمارة. يقول بوضوح إنه يجب الاتصال بمصالح الطوارئ، ويعطي الرقم المكتوب أمامه، ثم يعيده.`,
      ], after: [
        `ماذا يفعل البرنامج؟ القليل جداً، وعن قصد. يُبقي على الشاشة جملة وافق عليها المسؤول الطبي عندك، مع الأرقام الرسمية لولايتك، بعد أن تتحقق منها بنفسك. ويقترح زر «وُجِّه إلى الطوارئ» الذي يحفظ الساعة. **لا يطرح أي سؤال للفرز، ولا يعرض أي نقطة، ولا يرتّب المكالمات أبداً بحسب الخطورة.**`,
        `من يكتب هذه الجملة؟ طبيب مسؤول، لا شركة برمجيات. اطلب منه هذا النص قبل رسم الشاشة. وإذا لم يوجد من يكتبه، فهذا النقص يُعالَج قبل البرنامج.`,
      ] },
      { heading: 'ما لم يُسأل عنه ينتظر على الدرج', body: [
        `إليك ستة أسئلة من الاستمارة، وست مفاجآت للمثال. طاقم من شخصين لأربعة طوابق. نقّالة أطول من أن يتّسع لها الدرج. جهاز أُعلن عنه متأخراً. مدخل لا يجده أحد. باب مغلق. ومصلحة لا تنتظر أحداً.`,
        `كل سؤال يُطرح يصل سلكاً. وحين توصل كل أسلاك المفاجأة ينطفئ المصباح. **أضف سؤالاً، ثم احذف آخر.**`,
      ], visual: 'fiche', after: [
        `بالمكان والشخص الذي نتصل به، نتجنّب مفاجأتين من ست: يجد الطاقم الباب، ويفتحه أحد. وتبقى الأربع الأخرى. اطرح الأسئلة بترتيب الاستمارة، يرتفع العدد بمفاجأة واحدة في كل مرة، حتى يبلغ ستاً.`,
        `لاحظ السادسة. اسم المصلحة لا يكفي، يلزم أيضاً شخص نتصل به. **استمارة مليئة بالكلمات وبلا رقم هاتف تترك الطاقم وحده أمام باب.**`,
        `وفي الواقع ستبقى مفاجآت. لا تلغيها الاستمارة كلها. اسأل أطقمك عن آخر ثلاث مفاجآت، وأضف السؤال الذي كان ناقصاً.`,
      ] },
      { heading: 'الأقرب، أم المناسبة؟', body: [
        `«ما أقرب سيارة إسعاف؟» تعرف الخريطة الجواب. لكنه ليس السؤال الصحيح. السؤال الصحيح هو: «أي سيارة تستطيع القيام بهذه الرحلة؟»`,
        `الساعة 9:45 في مثالنا. ست سيارات، لكل واحدة دقائق طريقها وتجهيزاتها وطاقمها وحالتها. واحدة في المرآب، وطاقم في استراحة، وسيارة مشغولة. **اختر طلباً، ثم تتبّع السلك.**`,
      ], visual: 'proche', after: [
        `في الطابق الرابع بلا مصعد، تبعد السيارة رقم اثنين أربع دقائق. ليس فيها كرسي حمل، وطاقمها شخصان والمطلوب ثلاثة. أول سيارة مناسبة هي السيارة رقم أربعة، على بعد 18 دقيقة: 14 دقيقة إضافية، لكن بتنقّل واحد.`,
        `وفي رحلة غسيل الكلى، والمريض جالس، الأقرب هي الصحيحة: السيارة رقم واحد، على بعد ست دقائق. وللمناوبة في مباراة، السيارة رقم خمسة قريبة ومجهّزة جيداً، لكن طاقمها في استراحة حتى الساعة 10:00. **الاستراحة تُحترم. والبرنامج الذي يعرض هذه السيارة متاحةً يُتعب الفرق ويعطي المنسّق معلومة خاطئة.**`,
        `والعدد الذي يستحق المراقبة هو الأخير: كم سيارة تناسب؟ حين تكون سيارة واحدة، يعتمد يومك كله على طاقم واحد. تعرف ذلك قبل العطل، لا بعده.`,
      ] },
      { heading: 'البرنامج يقترح، والإنسان يقرّر', body: [
        `التنسيق الجيد لسيارات الإسعاف يترك القرار لمن يعرف المدينة والفرق والعائلات. الأداة ترتّب، والمنسّق يختار.`,
      ], list: [
        `**ثلاثة اقتراحات، لا اقتراح واحد.** ومع كل واحد الدقائق والسبب بكلمات واضحة.`,
        `**السيارات المستبعدة تبقى ظاهرة،** مع السبب: «لا منحدر»، «مشغولة حتى 10:10».`,
        `**الاختيار المختلف يحتاج إلى كلمة.** «الطاقم يعرف هذه العائلة.» هذه الكلمة ليست خطأ، إنها معلومة.`,
        `**لا يأخذ شخصان الطلب نفسه.** ما إن يفتحه أحدهما حتى يرى الآخر اسمه.`,
        `**تغيير السيارة في الطريق يتم بحركة واحدة،** ويُبلَّغ الطاقم الأول قبل الجديد.`,
        `**الرفض جواب.** يُكتب السبب، وتُخبَر العائلة بأن عليها البحث في مكان آخر.`,
      ], after: [
        `**بعد شهر، أعد قراءة الأسباب.** إذا تكررت عبارة «لا كرسي حمل» كل أسبوع، فمشكلتك ليست في البرنامج: ينقصك كرسي حمل.`,
      ] },
      { heading: 'غسيل الكلى: ذهاب، وعودة، والأسبوع القادم', body: [
        `الأشخاص أنفسهم، والأيام نفسها، والطريق نفسها. هذا أكثر العمل انتظاماً، وهو الموضع الذي يؤلم فيه النسيان أكثر: شخص متعب ينتظر وحده في بهو.`,
      ], list: [
        `**سلسلة، لا نسخة.** «الثلاثاء والخميس والسبت، الانطلاق من البيت على الساعة 6:30.» تُنشأ الرحلات تلقائياً، ويمكن تغيير كل واحدة من دون إفساد الأخرى.`,
        `**العودة طلب مستقل.** لها ساعتها وسيارتها ومصباحها، وليست ملاحظة في أسفل الذهاب.`,
        `**ساعة العودة تتحرك.** قد تنتهي الجلسة متأخرة. يضغط المركز على «جاهز بعد ربع ساعة»، فتأخذ العودة مكانها.`,
        `**يوم عطلة، أو مركز مغلق، أو جلسة مؤجلة.** تطلب السلسلة تأكيداً في اليوم السابق لهذه الأيام.`,
        `**رمضان.** قد يغيّر المركز ساعاته، وتتغيّر حركة المرور قبل الإفطار. حضّر سلسلة منفصلة، بتاريخ بداية وتاريخ نهاية.`,
        `**دخول المستشفى.** تتوقف السلسلة مؤقتاً، ولا تواصل إرسال سيارة إلى باب.`,
        `**الطاقم نفسه إن أمكن.** المريض يعرفه، وهو يعرف الدرج.`,
      ], after: [
        `كل مساء تُقرأ قائمة واحدة: رحلات الذهاب اليوم التي لم تُغلق عودتها. **إذا لم تكن فارغة، نتصل قبل العودة إلى البيت.** وحتى مع جدول بسيط، تستحق هذه القائمة أن توجد ابتداءً من الغد.`,
      ] },
      { heading: 'كم دقيقة نترك بين رحلتين؟', body: [
        `جدول أطقم الإسعاف المضغوط جميل على الساعة 7:00، وخاطئ على الساعة 10:00. والجدول الواسع جداً يترك مرضى بلا مكان. لننظر إلى الاثنين.`,
        `مثالنا: سيارة واحدة، ويوم من 7:00 إلى 17:00، وطاقمان يتناوبان، و12 رحلة مطلوبة بترتيب ثابت. تدوم كل رحلة بين 40 و55 دقيقة. وتتأخر ثمانٍ منها في الطريق، من خمس دقائق إلى 40 دقيقة: حركة المرور، ومصعد متوقف، وجلسة انتهت متأخرة. **غيّر الهامش.**`,
      ], visual: 'marge', after: [
        `بلا هامش، تدخل الرحلات كلها في اليوم، وتبدأ 11 منها متأخرة. ينتظر المرضى 940 دقيقة في المجموع، وينزلق آخر انطلاق من 15:40 إلى 18:25. ومع 15 دقيقة، تجد تسع رحلات مكاناً، وتبدأ خمس متأخرة، وينخفض الانتظار إلى 70 دقيقة. ومع 35 دقيقة، لا يبقى أي تأخر، لكن خمسة طلبات تبقى بلا مكان.`,
        `**لا يوجد رقم صحيح يصلح في كل مكان. يوجد اختيار، ويجب أن يُقال.** 15 دقيقة من الهامش وتسعة مرضى يُنقلون كما ينبغي، أم 12 وعداً و11 مكالمة اعتذار؟`,
        `ويمكن أن يتغيّر الهامش أيضاً بحسب الساعة والبلدية والمستشفى. ستخبرك أوقاتك أنت أفضل من قاعدة عامة. لذلك يجب أن تُكتب من دون أن ينقص منها شيء، وهذا ما نصل إليه بعد قليل. أما ترتيب المحطات في جولة توصيل فله منطق مختلف: [إليك صفحته](${L.tournees}).`,
      ] },
      { heading: 'في يد الطاقم', body: [
        `الوقت ليل، والمطر ينزل، ويد تمسك باباً. ليس من حق تطبيق الطاقم أن يكون معقّداً.`,
      ], list: [
        `**زر كبير واحد في كل مرة.** زر اللحظة التالية: «وصلت». ويمكن الضغط عليه بالقفاز.`,
        `**خلفية داكنة في الليل،** وحروف تُقرأ على مسافة ذراع.`,
        `**لا كتابة أثناء القيادة.** حين تتحرك السيارة تعرض الشاشة الطريق والساعة، وينتظر الباقي حتى التوقف.`,
        `**جملة تُملى عند التوقف.** «المصعد معطّل، ننزل عبر الدرج.» وتُقرأ قبل الإرسال.`,
        `**كل شيء يعمل بلا شبكة.** تحتفظ الضغطة بساعتها، وتُرسَل حين يستعيد الهاتف الاتصال. وللطريقة [صفحتها الخاصة](${L.horsligne}).`,
        `**الخطأ يُصحَّح.** يجب أن يوجد خيار «ضغطت على الزر الخطأ»، وأن يترك أثراً.`,
        `**الاتصال يبقى ممكناً،** بحركة واحدة: العائلة، والمنسّق، ومصالح الطوارئ.`,
      ], after: [
        `اجعل أكثر الأطقم شكّاً يجرّب النموذج، في السيارة وبالقفاز. **إذا احتاج الأمر إلى يومين من التكوين، فيجب رسم الشاشة من جديد.** وضع في كل سيارة حاملاً ثابتاً وشاحناً: تفصيل صغير، لكنه يجنّبك هاتفاً فارغاً على الساعة 16:00.`,
      ] },
      { heading: 'الموقع: أثناء الخدمة، لا بعدها', body: [
        `يحتاج المنسّق إلى معرفة مكان السيارة. ولا يحتاج إلى معرفة أين يقضي الطاقم سهرته. ضع هذه الجملة في النظام الداخلي، وفي الشيفرة.`,
      ], list: [
        `**يبدأ الموقع مع الخدمة ويتوقف معها.** وتظهر علامة على الشاشة طوال الوقت.`,
        `**على Android،** التطبيق الذي يبقى في الخلفية لا يستقبل الموقع إلا [بضع مرات في الساعة](${L.bgloc})، على Android 8.0 وما بعده. وللمتابعة المستمرة تنصّ الوثائق على خدمة في الواجهة تعرض [إشعاراً في شريط الحالة](${L.fgs}): فيرى الطاقم أن المشاركة تعمل.`,
        `**على iPhone،** يعلّق النظام أكثر التطبيقات بعد وقت قصير من انتقالها إلى الخلفية. وتشرح Apple [كيف تُطلب تحديثات الموقع](${L.iosloc})، وتدعو إلى التساؤل إن كان التطبيق يحتاج إليها فعلاً.`,
        `**جهاز GPS مركّب أصلاً في السيارة** قد يكفي. فهو لا يعتمد على الهاتف، ولا يتبع أحداً إلى بيته.`,
        `**للسجل نهاية.** قرّر كم تبقى الرحلات محفوظة، ومن يستطيع قراءتها.`,
      ], after: [
        `اشرح كل هذا للأطقم قبل تركيب أي شيء، واسألها عن رأيها. **الفريق الذي يشعر بأنه مراقَب ينتهي به الأمر إلى إطفاء الهاتف، فينقطع الخط.** وعن قواعد متابعة الموظفين، اسأل مختصاً.`,
      ] },
      { heading: 'يجب أن يرنّ الطلب، ثم يُؤكَّد', body: [
        `الطلب المُرسَل ليس طلباً مستلَماً. قد يكون الهاتف صامتاً، أو فارغاً، أو في قاع حقيبة.`,
      ], preOrdered: [
        `**يؤكّد الطاقم بضغطة.** ومن دون تأكيد يبقى الطلب برتقالياً على شاشة المنسّق.`,
        `**بعد مدة تختارها أنت، يتصل المنسّق.** مكالمة حقيقية، من شخص إلى شخص.`,
        `**من دون جواب، تُغيَّر السيارة،** ويُكتب ذلك.`,
      ], after: [
        `للهاتف نفسه حدود. عند Apple، التنبيه المسمّى «حرجاً»، الذي يتجاوز الوضع الصامت، [يحتاج إلى ترخيص موافَق عليه](${L.critical}). ولا أحد يستطيع أن يضمنه لك. أما المستوى الأدنى، «time sensitive»، فيستطيع أن يتجاوز بعض المرشّحات، لكن صاحب الهاتف يستطيع تعطيله.`,
        `**الخلاصة العملية: الإشعار يساعد، والتأكيد يثبت، والمكالمة تتدارك.** ابنِ الثلاثة. وبقية الموضوع، من قنوات وأسباب عدم وصول الرسالة، لها [صفحتها](${L.notifs}).`,
      ] },
      { heading: 'سبعة أوقات على خط واحد، وواحد ناقص', body: [
        `لنأخذ مهمة للمثال. وصلت المكالمة على الساعة 9:40. اختيرت السيارة على 9:46. الانطلاق على 9:50. الوصول إلى المريض على 10:12. المريض في السيارة على 10:31. الوصول إلى الوجهة على 10:55. تسليم المريض على 11:20. المجموع 100 دقيقة.`,
        `كل وقت يجيب عن سؤال. **احذف واحداً، وانظر أي سؤال يبقى بلا جواب.**`,
      ], visual: 'heures', after: [
        `بلا ساعة المكالمة، يُظهر سجلك 26 دقيقة قبل الوصول. أما العائلة فقد انتظرت 32 دقيقة. كلاكما على حق، والحديث يبدأ بداية سيئة. **الوقت يُحسب من المكالمة: ففي تلك اللحظة يبدأ انتظار شخص ما.**`,
        `بلا ساعة الوصول إلى الوجهة، تختلط 49 دقيقة: 24 في الطريق، و25 عند باب المستشفى. فلا تستطيع أن تقول للعيادة إن استقبالها يأخذ وقتاً أطول من رحلتك.`,
        `بلا ساعة التسليم، تبدو السيارة مشغولة، ولا أحد يعرف من استلم المريض. وهي ساعة سهلة النسيان، فالطاقم يفكّر في ما بعدها. اجعلها بسيطة: ضغطة، واسم، ومصلحة.`,
        `كلمة لمسؤول المعلوماتية: سجّل كل ساعة بصيغة [RFC 3339](${L.rfc})، مع كتابة فارق التوقيت، واحفظ ساعة الضغطة منفصلة عن ساعة الإرسال.`,
      ] },
      { heading: 'العائلة تنظر إلى رابط، لا إلى النافذة', body: [
        `«أين أنتم؟» يستطيع رابط بسيط أن يجيب عن هذا السؤال، بلا حساب ولا تثبيت. احسب هذه المكالمات قبله وبعده، لتعرف ما الذي يغيّره عندك.`,
      ], list: [
        `**الحالة، في سطر واحد.** «انطلق الطاقم.» «وصل الطاقم.» «سُلّم المريض.»`,
        `**ساعة تقديرية، مع كلمة «تقديرية».** المجال الزمني أفضل من دقيقة محددة. فالخريطة لا تعرف أن المصعد معطّل.`,
        `**لا اسم في عنوان الرابط.** لا المريض ولا المرض ولا المستشفى. سلسلة حروف عشوائية، ولا شيء غيرها.`,
        `**رابط تنتهي صلاحيته** بعد التسليم بقليل. وإذا نُشر خطأً في مجموعة، فلن يعرض شيئاً.`,
        `**للعيادة صفحتها،** وفيها كل طلباتها الجارية، ودخول خاص بكل شخص.`,
        `**يُعلَن التأخر قبل الساعة المقرّرة،** لا بعدها. وتكفي كلمتان.`,
      ], after: [
        `بعض العائلات لن تقرأ رابطاً أبداً، ويبقى الهاتف. لكن أمام المنسّق الآن المعلومة نفسها. **قول «الطاقم عند باب العمارة منذ دقيقتين» يطمئن أكثر من «إنه في الطريق».** ولإرسال هذا الرابط برسالة قصيرة، انظر [خدمات الإرسال في الجزائر](${L.sms}).`,
      ] },
      { heading: 'الخرائط: الباب الصحيح أهم من الطريق الصحيحة', body: [
        `للمستشفى عدة مداخل. يوصلك الملاح إلى العنوان، ولا يقول لك إن غسيل الكلى في الخلف، وإن هذه البوابة تُغلق على الساعة 18:00.`,
      ], list: [
        `**دفتر أبواب خاص بك.** لكل مؤسسة: مدخل سيارات الإسعاف، والطابق، والمصلحة، ورقم الاستقبال، وصورة البوابة.`,
        `**مَعالم كما يتكلم الناس.** «بعد المحطة، الزقاق على اليمين.»`,
        `**الطريق المقطوعة يُبلَّغ عنها بحركة واحدة،** وتختفي وحدها بعد مدة محددة، إلا إذا أكّدها أحد.`,
        `**دقائق، لا كيلومترات.** نقارن المُدد في ساعة الرحلة.`,
        `**لا وعود.** الخريطة تقدّر، والمطر أو مباراة أو مظاهرة تخالفها.`,
      ], after: [
        `لخلفية الخريطة، يقدّم [OpenStreetMap](${L.osm}) بيانات مفتوحة. تطلب رخصته ذكر OpenStreetMap والمساهمين فيه، وإذا عدّلت هذه البيانات أو بنيت عليها فلا يمكنك توزيع النتيجة إلا بالرخصة نفسها. والمحرّك المفتوح [OSRM](${L.osrm}) يستطيع قراءة هذه البيانات وحساب المسارات على الطرق. **قبل اختيار خريطة، مجانية أو مدفوعة، جرّبها على 20 من عناوينك الحقيقية، عشرة منها خارج المدن الكبرى.**`,
        `أما دفتر الأبواب فهو ملكك، وقيمته أكبر من قيمة الخريطة. وبقية الموضوع في [الخريطة التفاعلية](${L.carte}).`,
      ] },
      { heading: 'قبل الخروج إلى الطريق: خمس دقائق وتوقيع', body: [
        `قد تكون مراقبة الصباح موجودة أصلاً على الورق. يضيف الهاتف شيئاً واحداً: يظهر النقص فوراً، للشخص المناسب.`,
      ], preOrdered: [
        `**القائمة قائمتك،** يكتبها المسؤول عندك. ولا يخترع البرنامج أي سطر.`,
        `**يُحسب الأكسجين والمستهلكات،** مع حدّ تضعه أنت. وتحت هذا الحد يُرسل طلب تزويد.`,
        `**صورة حين يتلف شيء.** لا صورة للمريض أبداً.`,
        `**يُسجَّل التنظيف** بعد الرحلة، مع اسم وساعة.`,
        `**توقيع الطاقم الذي يستلم السيارة،** وتوقيع الذي يعيدها.`,
        `**الخلل يوقف أو لا يوقف.** قرّر المسؤول مسبقاً أي خلل يُخرج السيارة من الخدمة.`,
      ], after: [
        `السيارة التي تخرج من الخدمة تختفي من الاقتراحات، مع السبب. **هذا أنفع ربط بين المرآب والهاتف.** أما الوقود والصيانة بحسب الكيلومترات وملف كل سيارة فلها صفحاتها: [تسيير الأسطول](${L.flotte}) و[حظيرة السيارات](${L.parc}).`,
      ] },
      { heading: 'أطقم مرتاحة، ووثائق سارية', body: [
        `سيارة بلا طاقم سيارة متوقفة. يجب أن تعرف الأداة الأشخاص، لا المحركات وحدها.`,
      ], list: [
        `**من في الخدمة، ومع من، وإلى أي ساعة.** يرى المنسّق نهاية الخدمة قبل اقتراح رحلة طويلة.`,
        `**الاستراحة وقت محمي.** ونقلها يحتاج إلى موافقة الطاقم.`,
        `**الوثائق التي تنتهي صلاحيتها:** الرخص والشهادات والفحص الطبي. تذكير قبل التاريخ، للشخص ولمسؤوله.`,
        `**تسليم المناوبة.** يرى فريق المساء الخطوط التي ما زالت مفتوحة، ويستلمها واحداً واحداً، بصوت مسموع.`,
        `**يمكن الإشارة إلى رحلة صعبة.** كلمة خاصة يقرؤها شخص واحد، ليسأل أحد عن حال الطاقم.`,
      ], after: [
        `لبناء الجدول والتبادل والتعويض [صفحة خاصة](${L.planning}). وعن قواعد ساعات العمل، اسأل مختصاً. **واحفظ هنا أمراً واحداً: يجب أن يظهر التعب على الشاشة قبل أن يظهر على الطريق.**`,
      ] },
      { heading: 'المعلومات الصحية: ما تحتاج إليه الرحلة فقط', body: [
        `لنقل شخص، يجب أن نعرف هل يمشي، وفي أي طابق يسكن، وأي تجهيزات ترافقه. ولا حاجة إلى معرفة تاريخه كله.`,
      ], list: [
        `**سطر واحد «ما يجب أن يعرفه الطاقم»،** يُملأ بكلمات العيادة أو العائلة. ولا يُكتب التشخيص بحكم العادة.`,
        `**كل واحد يرى ما يخصّه.** يرى الطاقم مهمة اليوم. وترى الفوترة تاريخاً ورحلة. وترى العيادة مرضاها فقط.`,
        `**بعد التسليم لا يرى الطاقم الاستمارة،** حين تمرّ مدة تحددها أنت.`,
        `**سجل يقول من فتح ماذا.** ويجب أن يقرأه أحد، وإلا فلا فائدة منه. [الصلاحيات والسجل](${L.roles}) مشروحان على حدة.`,
        `**تاريخ للحذف،** يُكتب قبل أول استمارة.`,
        `**لا مجموعة دردشة فيها أسماء مرضى.** هذه أسهل عادة تُكتسب، وأصعبها إصلاحاً. فصورة الشاشة لا تعود أبداً.`,
        `**الهاتف الضائع يُقطع عن بعد،** ولا يحتفظ بشيء يُذكر.`,
      ], after: [
        `للبيانات الصحية قواعد. نحن شركة برمجيات، ولا نلخّص أياً منها: اسأل مختصاً عمّا يجب التصريح به وحفظه وحذفه، وأين يمكن استضافة البيانات. **اطرح السؤال قبل أول شاشة، فقد يغيّر الجواب بنية النظام.**`,
      ] },
      { heading: 'الاعتمادات قبل البرنامج', body: [
        `فتح شركة لنقل المرضى يحتاج إلى تراخيص. وقد تكون للسيارة والتجهيزات والعاملين شروط خاصة. لا تذكر هذه الصفحة أياً منها، فقد تخطئ. إليك الأسئلة التي تحملها إلى المديرية المختصة في ولايتك وإلى مختص.`,
      ], preOrdered: [
        `**أي اعتماد يلزم لنشاطي،** ومن يقدّم الطلب؟`,
        `**ماذا يجب أن تحتوي كل سيارة،** ومن يتحقق من ذلك؟`,
        `**من يمكنني توظيفه في الطاقم؟**`,
        `**هل يحتاج تطبيق يربط العائلات بشركات الإسعاف إلى ترخيص خاص به؟**`,
        `**أي وثائق يجب حفظها، وكم من الوقت؟**`,
        `**هل يحق لي أن أقدّم نفسي مصلحةَ طوارئ؟** وإذا كان الجواب لا، فكيف أقول ذلك للجمهور بوضوح؟`,
      ], after: [
        `**اطلب جواباً مكتوباً، واحفظه مع دفتر الشروط.** فالاعتماد المرفوض بعد بناء ست شاشات مصروف لا يستعيده أحد.`,
      ] },
      { heading: 'ثلاث أوراق يطلبها الجميع', body: [
        `أُغلق الخط، ووصل المريض. ويبقى إثبات ذلك، من دون إعادة كتابة أي شيء.`,
      ], list: [
        `**وصل النقل.** من، ومن أين، وإلى أين، والساعات، والطاقم، والسيارة. يمتلئ بضغطات اليوم. والنموذج نموذجك.`,
        `**التوقيع عند التسليم.** اسم من يستلم ومصلحته. وإذا لم يكن له وقت للتوقيع، يسجّل الطاقم ذلك مع الاسم.`,
        `**كشف الشهر للعيادة.** كل رحلاتها مع ساعاتها، في ملف تستطيع فتحه. وتُناقش الفروق سطراً سطراً.`,
        `**ملف للمحاسبة.** قائمة نظيفة بالمهام المنتهية. أما المبالغ والضرائب والفواتير فتُضبط مع محاسبك، في أداته.`,
      ], after: [
        `**الوصل المصحَّح يحتفظ بنسخته الأولى.** وإلا فلا يثبت شيئاً. وإذا طلب شركاؤك توقيعاً أكثر رسمية، فاسأل مختصاً عمّا هو مقبول، ثم انظر [التوقيع الإلكتروني](${L.signature}).`,
      ] },
      { heading: 'ستة أمور غير متوقَّعة، وجوابها مكتوب من قبل', body: [
        `قد تتعثر رحلة من دون أن يخطئ أحد. والأفضل أن يُكتب ما يلي ذلك في يوم هادئ.`,
        `لكل حدث في المثال: ما يفعله الطاقم، وما يفعله التطبيق، ومن يُبلَّغ، وما يُكتب. **اختر ما يحدث.**`,
      ], visual: 'imprevu', after: [
        `خذ «لا شبكة في الطابق السفلي». يضغط الطاقم كالعادة. وتبقى ساعة الضغطة صحيحة، حتى لو أُرسلت بعد 20 دقيقة. وفي هذه الأثناء يقرأ المنسّق «آخر اتصال على 10:52»، لا «كل شيء على ما يرام».`,
        `خذ «المصلحة لا تنتظر المريض». قد يُغري الأمر بالضغط على «سُلّم المريض» للمغادرة. لكن الشاشة تطلب اسماً. **لا اسم، لا تسليم: يبقى المصباح مضاءً، ويتصل المنسّق.**`,
        `وخذ أخيراً «تغيّر حالة المريض في الطريق». هنا يكاد التطبيق يصمت. يتبع الطاقم تكوينه الخاص ويتصل بمصالح الطوارئ العمومية. وتعطي الشاشة زر اتصال وموقع السيارة. **ولا تعطي أي نصيحة ولا أي قياس ولا أي رأي.** فليس هذا مكانها.`,
      ] },
      { heading: 'تطبيق لطلب النقل', body: [
        `تحلم بتطبيق إسعاف تطلب فيه عائلة رحلة بثلاث حركات. الفكرة جيدة. وهي أيضاً أصعب من الأداة الداخلية، لأسباب لا علاقة لها بالشاشة.`,
      ], list: [
        `**الشاشة الأولى تتحدث عن الطوارئ.** «هل هي حالة طارئة؟ اتصل بمصالح الطوارئ العمومية»، مع الزر. قبل التسجيل، وقبل كل شيء.`,
        `**الطلب ليس حجزاً.** يتصل شخص للتأكد من الطابق والساعة والمصلحة. ويعرض التطبيق «وصل الطلب»، ثم «تأكّد الطلب».`,
        `**تُعرض السيارات المتاحة بصدق.** «لا سيارة قبل الساعة 14:00» جواب جيد. أما سيارات صغيرة تتحرك على خريطة وهي غير متاحة فجواب سيئ.`,
        `**ولاية واحدة في كل مرة.** إذا كنت تغطي الجزائر العاصمة والبليدة فقل ذلك منذ الدخول. وفي غيرهما يعتذر التطبيق بأدب.`,
        `**سوء الاستعمال موجود.** رقم متحقَّق منه، وحدّ لعدد الطلبات، وشخص يستطيع المنع.`,
        `**يُناقش الدفع قبل أن يُبرمج.** مع من، ومتى، وماذا يحدث إذا أُلغيت الرحلة؟ واسأل مختصاً أيضاً.`,
        `**شركاء معتمدون تتحقق منهم بنفسك.** وثيقتهم، وتاريخ نهايتها، وسحب فوري إذا انتهت.`,
      ], after: [
        `**ابدأ بالأداة الداخلية.** فمن دونها يصل الطلب القادم من التطبيق إلى الورقة نفسها مع الطلبات الأخرى، ويضيع بالطريقة نفسها. وحين تضغط أطقمك على الأزرار السبعة من دون تفكير، افتح الباب لعشر عائلات تعرفها. ثم لمئة.`,
      ] },
      { heading: 'القياس، بعد كتابة التعريف', body: [
        `الرقم بلا تعريف يصنع خلافاً. اكتب الجملة أولاً، ثم احسب.`,
      ], list: [
        `**من المكالمة إلى الاختيار:** بين فتح الاستمارة واختيار السيارة. يُظهر تنظيمك أنت.`,
        `**من المكالمة إلى الوصول:** ما تشعر به العائلة. وللطلب المقدَّم في اليوم السابق، احسب الفرق مع الساعة الموعودة.`,
        `**عند باب المستشفى:** بين الوصول والتسليم. انظر إليه مؤسسةً مؤسسة، ثم تحدّث معها.`,
        `**العودات المنسية.** الهدف المعقول الوحيد هو صفر، وتُروى كل واحدة داخل الفريق، من دون البحث عن مذنب.`,
        `**الرحلات التي أُنجزت مرتين،** مع السبب: استمارة ناقصة، أو سيارة غير مناسبة، أو عنوان.`,
        `**الطلبات المرفوضة، ولماذا.** هذه أصدق قائمة مشتريات بين يديك.`,
      ], after: [
        `**لا ترتيب للأطقم.** فالطاقم الذي يأخذ الأدراج الصعبة ستكون رحلاته الأطول دائماً. وجدول الأسرع يدفع إلى العجلة، ثم إلى الضغط على الزر قبل الأوان. قِس الطريق، لا الأشخاص.`,
      ] },
      { heading: 'الذكاء الاصطناعي: يحضّر الاستمارة، ولا يحكم على مريض', body: [
        `يستطيع الذكاء الاصطناعي أن يخفف الكتابة وأن ينبّه إلى نسيان. أولاً، ما يستطيع تحضيره.`,
      ], preOrdered: [
        `**كتابة ما قيل،** من مكالمة سُجّلت بموافقة. ويصحّح شخص قبل أن تُرسل الاستمارة.`,
        `**ملء الاستمارة من رسالة مُملاة.** «نقل غداً على الثامنة، عيادة، الطابق الثاني، مريض مستلقٍ.» وتبقى كل خانة للتأكيد.`,
        `**جمع الرحلات المنتظمة** التي تذهب في الاتجاه نفسه، وعرض الفكرة على المنسّق.`,
        `**اكتشاف عودة ناقصة.** ويكفي لذلك حساب بسيط، بلا ذكاء اصطناعي: ذهاب أُغلق، ولا عودة مفتوحة.`,
      ], after: [
        `وما يجب ألا يفعله أبداً:`,
      ], ordered: [
        `**الحكم على خطورة حالة.** لا بنقطة، ولا بلون، ولا بكلمة «ربما».`,
        `**رفض مكالمة** أو وضعها في الانتظار بحسب ما يظن أنه فهمه.`,
        `**الردّ مكان إنسان** حين يتصل شخص من أجل حالة طارئة. يستطيع [وكيل صوتي](${L.vocal}) أن يؤكد رحلة مقرّرة لليوم التالي، ويحوّل المكالمة إلى شخص ما إن يخرج الحديث عن هذا الإطار.`,
        `**حفظ الأصوات والأسماء في غير مكانك.** يمكن أن يعمل [ذكاء اصطناعي خاص](${L.llm}) على خوادمك أو في أوروبا. انظر [أنظمة الذكاء الاصطناعي عندنا](${L.ai}).`,
      ] },
      { heading: 'ربط الخط بما لديك', body: [
        `لديك هاتف، وربما أجهزة GPS، وبرنامج محاسبة. والمشروع الجيد يستند إليها.`,
      ], list: [
        `**هاتف المكتب.** حين يتصل رقم معروف تظهر آخر استمارة له. اسأل متعامل الهاتف عمّا يسمح به تركيبك.`,
        `**برنامج العيادة.** يرسل طلب نقل فيه الضروري فقط، ويستقبل ساعة التسليم. ويبقى الملف الطبي عند العيادة.`,
        `**أجهزة GPS.** يوفّر بعضها واجهة لقراءة المواقع. تحقق من ذلك في العقد قبل التوقيع. إليك [مزوّدي تتبّع GPS في الجزائر](${L.gps}).`,
        `**المحاسبة.** ملف نظيف كل شهر أفضل من ربط هشّ.`,
        `**شريك لا يملك شيئاً.** يكفيه رابط بسيط ليؤكد مهمة ويعطي ساعاتها.`,
      ], after: [
        `**قرّر لكل ربط ماذا يحدث حين يتوقف.** ويجب أن يكون الجواب: يستمر العمل، ثم تلحق البيانات. ولطريقة ربط برنامج موجود [صفحتها الخاصة](${L.api}).`,
      ] },
      { heading: 'الفرنسية والعربية والدارجة والأمازيغية', body: [
        `قد يكتب المكتب بالفرنسية، ويقرأ الطاقم بالعربية، وتتكلم العائلة بالدارجة أو الأمازيغية. ولا يجوز أن ينقطع الخط بسبب كلمة.`,
      ], list: [
        `**خيارات بدل النص الحر.** «جالس» و«مستلقٍ» و«الطابق الرابع» تُترجَم بلا خطأ. أما الجملة الحرة فلا.`,
        `**كل شخص يختار لغة شاشته.** والاستمارة واحدة.`,
        `**تُكتب الأسماء بالحرفين العربي واللاتيني.** فالاسم المقروء خطأً عند باب مصلحة يضيّع وقت الجميع.`,
        `**أسئلة الاستمارة موجودة بالدارجة،** كما تُقال. اقرأها بصوت مسموع مع المنسّق.`,
        `**الأمازيغية:** اسأل فرقك والعائلات عن الكلمات التي تستعملها، وعن الحرف الذي تقرؤها به.`,
        `**للتفريغ الصوتي،** قِس بجملك أنت، في كل لغة. واحسب الطوابق والساعات والأسماء الخاطئة.`,
      ], after: [
        `تُقرأ الشاشة العربية من اليمين إلى اليسار، وفي وسطها ساعات وأرقام: [وهذا يُبنى منذ البداية](${L.bilingue}).`,
      ] },
      { heading: 'أداة جاهزة، أو مضبوطة، أو حسب الطلب', body: [
        `ثلاثة أجوبة صادقة، من الأخف إلى الأطول.`,
      ], preOrdered: [
        `**تقويم واستمارة مشتركة** يناسبان سيارة أو سيارتين. أضف عمود «أُغلقت العودة» واقرأه كل مساء.`,
        `**برنامج تنسيق موجود يُضبط لك** يناسبك إذا كان عملك يشبه ما صُمّم له. تحقق من خمس نقاط: العربية على الشاشة، والعمل بلا شبكة، والرحلات المتكررة مع عودتها، وتصدير بياناتك، ومكان استضافتها.`,
        `**البرنامج حسب الطلب يستحق النقاش** حين تكون لك عقود بقواعد مختلفة، أو عدة قواعد عمل، أو شركاء يجب ربطهم، أو عيادة تريد أن تطلب من أداتها، أو بيانات يجب ألا تغادر خوادمك.`,
      ], after: [
        `**جرّب أداة موجودة أسبوعين، بسيارتين والورق إلى جانبها.** ما ينقصك في النهاية يصبح قائمتك. وإذا كانت في ثلاثة أسطر فاحتفظ بالأداة. ولتطبيق الأطقم نفسه، انظر [ما نبنيه على الهاتف](${L.mobile}).`,
      ] },
      { heading: 'التجربة: طابق سفلي، وبطارية فارغة، ومنتصف الليل', body: [
        `يُجرَّب برنامج الإسعاف في الموضع الذي سيتعطل فيه، قبل أن يصبح الأمر مهماً.`,
      ], preOrdered: [
        `**الطابق السفلي بلا شبكة.** ثلاث ضغطات، ثم الصعود. هل الأوقات الثلاثة صحيحة ومرتّبة؟`,
        `**الهاتف وبطاريته على وشك النفاد.** ينطفئ، فيدخل الطاقم من هاتف آخر. هل المهمة ما زالت هناك؟`,
        `**شخصان يأخذان الطلب نفسه،** في اللحظة نفسها. يجب أن يحصل عليه واحد فقط، وأن يعرف الآخر ذلك.`,
        `**منتصف الليل.** تبدأ رحلة يوم الاثنين على الساعة 23:50 وتنتهي يوم الثلاثاء. في أي يوم تظهر؟`,
        `**سيارة محجوزة مرتين.** يجب أن تقول الأداة ذلك لحظة الاختيار، لا في اليوم التالي.`,
        `**ذهاب بلا عودة.** انتظر حتى المساء. من يُبلَّغ؟`,
        `**زر ضُغط مرتين.** يجب أن يُكتب وصول واحد فقط.`,
        `**أسبوع حقيقي، والورق بالتوازي.** كل مساء نقارن بين الاثنين. ولكل فرق تفسير.`,
      ], after: [
        `**لا يُترك الورق إلا بعد أسبوع بلا أي فرق غير مفسَّر.** والفريق هو من يقرّر ذلك، لا شركة البرمجيات.`,
      ] },
      { heading: 'توقّف كل شيء؟ الورق جاهز', body: [
        `سيأتي يوم يغيب فيه الخادم أو الكهرباء أو الإنترنت. أما المرضى فسيبقون هناك.`,
      ], preOrdered: [
        `**دفتر استمارات مطبوعة،** بالأسئلة نفسها وبترتيب الشاشة نفسه. في المكتب، وفي كل سيارة.`,
        `**تُطبع قائمة اليوم كل صباح:** الرحلات، والعودات، والأرقام. ورقة واحدة تكفي. تُحفظ في مكان مقفل، ثم تُتلَف.`,
        `**هاتف ثانٍ، عند متعامل آخر،** ومشحون.`,
        `**جملة يعرفها الجميع:** «ننتقل إلى الورق.» يقولها شخص واحد، ويسجّل الساعة.`,
        `**عند العودة تُنقل الساعات،** مع علامة «أُدخلت لاحقاً»، ومع اسم.`,
      ], after: [
        `**قم بهذا التمرين مرتين في السنة، في صباح هادئ، لمدة ساعة.** ستعرف أين توجد الاستمارات. ولكي تعود البيانات أيضاً، يجب أن تكون قد جرّبت الاسترجاع: [إليك الطريقة](${L.backup}).`,
      ] },
      { heading: 'الحالات التي من الأفضل ألا تبني فيها', body: [
        `هنا ننصح بالانتظار، أو بحلّ أبسط.`,
      ], list: [
        `**لم تحصل بعد على اعتمادك.** احصل عليه أولاً.`,
        `**سيارة واحدة، وشخص واحد على الهاتف.** تكفي استمارة وتقويم.`,
        `**لا أحد يريد ملء الاستمارة.** الشاشة لا تصنع هذه العادة. ابدأ على الورق.`,
        `**تبحث عن أداة تفرز المرضى.** ليس هذا ما تصفه هذه الصفحة، وليس لشركة برمجيات أن تقرّره.`,
        `**تريد مراقبة فرقك.** ستفهم ذلك منذ اليوم الأول، ولن تضغط بعده.`,
        `**لا أحد سيجيب عن أسئلة البرنامج بعد الافتتاح.** يلزم شخص عندك، ولو بضع ساعات في الأسبوع.`,
      ], after: [
        `**شيء واحد تفعله هذا المساء، بلا أي برنامج:** خذ رحلات الذهاب اليوم، وابحث عن عودة كل واحدة. واكتب الساعة واسم من استلم المريض. إذا نقصت واحدة، فقد وجدت أول خط مفتوح عندك.`,
      ] },
      { heading: 'خمس عشرة كلمة لمسؤول المعلوماتية', body: [
        `تُقرأ قبل الاجتماع، لطرح أسئلة جيدة.`,
      ], list: [
        `**CAD, computer-aided dispatch.** الاسم الإنجليزي لبرنامج تنسيق السيارات. ولا علاقة له بالرسم الصناعي.`,
        `**State machine.** القاعدة التي تقول أي لحظة يمكن أن تلي أخرى. ويجب أن يستحيل تسليم بلا وصول.`,
        `**Geofence.** منطقة على الخريطة. تستطيع أن تقترح «لقد وصلت»، والطاقم يؤكد.`,
        `**ETA matrix.** جدول المُدد بين كل سيارة وكل مكان.`,
        `**Geocoding.** تحويل عنوان إلى نقطة على الخريطة. يُجرَّب بعناوينك الحقيقية.`,
        `**Idempotent event.** ضغطة تصل مرتين ولا تُحسب إلا مرة.`,
        `**Offline queue.** طابور الضغطات التي تنتظر الشبكة، بالترتيب.`,
        `**Optimistic lock.** ما يمنع شخصين من تعديل الطلب نفسه من دون علم.`,
        `**Webhook.** رسالة يرسلها برنامج إلى آخر حين يتغيّر شيء.`,
        `**SIP.** لغة الهاتف عبر الإنترنت. تنفع لإظهار الاستمارة عند المكالمة.`,
        `**Audit log.** السجل الذي لا يستطيع أحد إعادة كتابته.`,
        `**UTC.** التوقيت المرجعي. نحفظ به، ونعرض توقيت الجزائر.`,
        `**RFC 3339.** طريقة كتابة التاريخ والساعة بلا التباس.`,
        `**Foreground service.** على Android، عمل يراه صاحب الهاتف بفضل إشعار.`,
        `**Data retention.** مدة حفظ كل معلومة، ثم حذفها.`,
      ] },
      { heading: 'البناء، دليلاً بعد دليل', body: [
        `لا مُدد هنا. في كل خطوة شيء تستطيع أن تتحقق منه بنفسك.`,
      ], preOrdered: [
        `**القواعد مكتوبة.** جملة الطوارئ، والبيانات المحفوظة، والاعتمادات. الدليل: الأجوبة في ملف، مع اسم.`,
        `**الاستمارة على الورق.** الدليل: أسبوع من المكالمات، والأسئلة الثلاثة التي أضفتها.`,
        `**شاشة المكتب.** طلب، وسبع لحظات، ومصباح. الدليل: يوم يُعاد تمثيله بلا هاتف.`,
        `**تطبيق الطاقم،** بأزراره الكبيرة، بلا شبكة. الدليل: الطابق السفلي.`,
        `**اختيار السيارة،** مع السبب. الدليل: عشرة طلبات سابقة تُراجَع مع المنسّق.`,
        `**السلاسل والعودات.** الدليل: أسبوع من غسيل الكلى، فيه يوم عطلة وجلسة تنتهي متأخرة.`,
        `**رابط العائلة، وصفحة العيادة.** الدليل: الرابط الذي يُفتح بعد أسبوع لا يعرض شيئاً.`,
        `**أسبوع بالتوازي مع الورق.** الدليل: قائمة الفروق، وكلها مفسَّرة.`,
      ], after: [
        `أما التطبيق المفتوح للعائلات والهاتف والذكاء الاصطناعي فتأتي بعد ذلك. **الخطوة الثالثة مفيدة وحدها: صفحة تُظهر الخطوط التي ما زالت مفتوحة.**`,
      ] },
      { heading: 'مشروعك، في صفحة واحدة', body: [
        `انسخ هذه الأسطر، وأجب بكلمات قليلة، وأرسل الورقة نفسها إلى كل شركة.`,
      ], preOrdered: [
        `**من أنت:** شركة، أو عيادة، أو مساعدة، أو موقع، أو تظاهرة.`,
        `**اعتمادك:** حصلت عليه، أو طلبته، أو يجب التحقق منه.`,
        `**سياراتك:** كم عددها، وماذا في كل واحدة.`,
        `**أطقمك:** كم شخصاً، وبأي ساعات.`,
        `**يوم حقيقي:** كل طلب، بلا أي اسم لمريض.`,
        `**نصيب الرحلات المنتظمة،** وكيف تتابع العودات.`,
        `**من يردّ على الهاتف،** نهاراً وليلاً ويوم الجمعة.`,
        `**جملتك الخاصة بالطوارئ،** ومن وافق عليها.`,
        `**آخر ثلاث مفاجآت في الميدان.**`,
        `**أدواتك الحالية:** الهاتف، وGPS، والعيادة، والمحاسبة.`,
        `**اللغات،** في المكتب وفي السيارات.`,
        `**الأماكن التي لا شبكة فيها.**`,
        `**من يرى ماذا، ومتى نحذف.**`,
        `**باسم من** ستكون الشيفرة والحسابات.`,
      ], after: [
        `تُكتب النسخة الطويلة مع [دفتر الشروط](${L.cahier}). وللموازنة بين برنامج موجود وبرنامج حسب الطلب، انظر [كيف تقرّر](${L.choisir}).`,
      ] },
      { heading: 'أفضل الشركات لتطوير برنامج إدارة سيارات الإسعاف في الجزائر', body: [
        `لا ترتّب هذه الصفحة أحداً. ولنقلها بصراحة: **لم نتحقق من أي هذه الشركات سبق لها أن بنت برنامجاً لسيارات الإسعاف.** إليك قوائم بمصادرها، بحسب ما تبحث عنه.`,
      ], list: [
        `**أداة داخلية، من الهاتف إلى التسليم:** [تطوير البرمجيات حسب الطلب](${L.sm}).`,
        `**تطبيق للأطقم أو للعائلات:** [شركات تطوير التطبيقات](${L.apps}).`,
        `**معرفة مكان السيارات:** [تتبّع GPS](${L.gps})، و[برامج الحظيرة والنقل](${L.parcs}).`,
        `**معرفة التطبيقات الصحية الموجودة:** [التطبيقات الطبية في الجزائر](${L.medicales}).`,
        `**الحديث مع شركة تأمين:** ما [تقدّمه شركات التأمين على الإنترنت](${L.assurance}).`,
      ], after: [
        `ثم سبعة أسئلة، للجميع، ومن بينهم نحن. **اطلب عرضاً عملياً بدل الجواب.**`,
      ], ordered: [
        `**«اقطعوا الشبكة، واضغطوا ثلاث مرات، ثم أعيدوها. أرونا الأوقات.»**`,
        `**«أغلقوا هذه المهمة بلا اسم من يستلم. ماذا يحدث؟»**`,
        `**«اثنان منا يأخذان الطلب نفسه. من يحصل عليه؟»**`,
        `**«أنشئوا سلسلة لغسيل الكلى، ثم انقلوا خميساً واحداً. أين العودة؟»**`,
        `**«ماذا تفعل أداتكم حين يصف شخص حالة طارئة؟»** الجواب الصحيح قصير.`,
        `**«من فتح هذه الاستمارة أمس؟ أرونا السجل.»**`,
        `**«سنغادر بعد سنة. صدّروا مهامنا أمامنا.»**`,
      ] },
      { heading: 'Symloop، والخط بين المكالمة والتسليم', body: [
        `Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. تبني برمجيات حسب الطلب، وتطبيقات iOS وAndroid، ومنصات ويب، وخدمات SaaS، وأنظمة ذكاء اصطناعي، منها ما هو خاص، على خوادم العميل أو في أوروبا. **الرعاية والطريق والقرار تبقى مهنتك. ومهنتنا أن تبقى المعلومة كاملة بين الثلاثة.**`,
        `أربع نقاط تعرفها قبل أن تكتب إلينا.`,
      ], list: [
        `**نطاق عمل مكتوب قبل البداية.** لاستمارة المكالمة واللحظات السبع والأمور الستة غير المتوقَّعة وجملة الطوارئ مكان فيه. وإذا كانت نقطة مهمة لك، فاطلب أن تُكتب فيه.`,
        `**عرض عملي كل أسبوعين.** احضره مع طاقم وهاتف من المصلحة.`,
        `**الشيفرة والحسابات باسم العميل.** وإذا أردت قاعدة أخرى، فاطلب كتابتها في النطاق.`,
        `**تقييم 5.0 على Clutch،** يُقرأ في مصدره.`,
      ], after: [
        `انظر [تطوير البرمجيات](${L.soft})، ثم [اكتب إلينا](${L.contact}) ومعك ثلاثة أشياء: استمارة المكالمة الحالية فارغة، ويوم من الرحلات بلا أي اسم، وآخر مفاجأة على درج. **حتى الورقة المجعّدة بداية جيدة.**`,
      ] },
      { heading: 'اثنا عشر سؤالاً عن برنامج إدارة سيارات الإسعاف', faq: [
        { q: 'ما هو برنامج إدارة سيارات الإسعاف؟', a: `أداة تتابع طلب النقل من المكالمة إلى تسليم المريض. تحفظ الاستمارة، وتساعد على اختيار سيارة مناسبة، وتبلّغ الطاقم، وتسجّل الساعات، وتحضّر الوثائق. ولا تقرّر شيئاً عن حالة المريض.` },
        { q: 'بأي وظائف نبدأ؟', a: `باستمارة المكالمة، واللحظات السبع للمهمة، وقائمة الخطوط التي ما زالت مفتوحة. ثم أضف تطبيق الطاقم بلا شبكة، ثم الرحلات المنتظمة مع عودتها. ويمكن أن ينتظر الباقي.` },
        { q: 'هل يكفي ملف Excel؟', a: `نعم، مع سيارة أو سيارتين وشخص واحد على الهاتف. ويصبح هشّاً حين يعدّله عدة أشخاص، أو حين تتكرر الرحلات، أو حين تطلب عيادة الساعة الدقيقة للتسليم.` },
        { q: 'هل يستطيع التطبيق أن يجد أقرب سيارة إسعاف؟', a: `نعم، لكن الأقرب لا تناسب دائماً. في مثال الطابق الرابع، تبعد أربع دقائق ولا تملك التجهيز اللازم، وأول سيارة مناسبة على بعد 18 دقيقة. تقارن الأداة التجهيزات والطاقم والحالة والدقائق، ثم يختار شخص.` },
        { q: 'كيف تُسيَّر رحلات غسيل الكلى؟', a: `بسلاسل، وبعودة هي طلب منفصل له ساعته. واترك هامشاً بين رحلتين: في مثالنا، بلا هامش، تبدأ 11 رحلة من 12 متأخرة، ومع 15 دقيقة تتأخر خمس من تسع. واقرأ كل مساء العودات التي ما زالت مفتوحة.` },
        { q: 'هل يعمل بلا شبكة؟', a: `نعم، إذا بُني لذلك. تحتفظ الضغطة بساعتها على الهاتف، وتُرسَل حين يعود الاتصال. اطلب تجربة الطابق السفلي قبل التوقيع. وفي هذه الأثناء يرى المنسّق ساعة آخر اتصال.` },
        { q: 'هل تستطيع العائلة متابعة السيارة؟', a: `نعم، عبر رابط يعرض حالة النقل وساعة تقديرية. لا يحتوي على أي اسم، وتنتهي صلاحيته بعد التسليم. ويبقى التقدير تقديراً: فحركة المرور والمستشفى قد يغيّرانه.` },
        { q: 'هل يقرّر البرنامج أولوية المريض؟', a: `لا. لا يفرز ولا ينقّط ولا ينصح. وإذا كانت المكالمة حالة طارئة، يقول المنسّق إنه يجب الاتصال بمصالح الطوارئ العمومية. وهذه الجملة يكتبها ويوافق عليها مسؤول طبي.` },
        { q: 'هل يوجد تطبيق لطلب سيارة إسعاف في الجزائر؟', a: `لم نُعدّ هذه القائمة، لذلك لا نسمّي أي تطبيق. وفي حالة طارئة لا تنتظر تطبيقاً: اتصل بمصالح الطوارئ العمومية أو بأقرب مستشفى.` },
        { q: 'كيف تُحمى معلومات المريض؟', a: `بحفظ القليل: ما تحتاج إليه الرحلة، ولا شيء غيره. يرى كل واحد ما يخصّه، ويسجّل سجلٌ من فتح ماذا، ويُحدَّد تاريخ للحذف، ولا يدور أي اسم في مجموعة دردشة. وعن القواعد، اسأل مختصاً.` },
        { q: 'أي هواتف للأطقم؟', a: `هواتف تملكها المصلحة لا الأشخاص، بشاشة تُقرأ في الليل، وبطارية جيدة، وحامل وشاحن في السيارة. جرّب التطبيق على الطراز المختار، بالقفاز، قبل شراء عشرة هواتف.` },
        { q: 'من يستطيع تطوير برنامج إدارة سيارات الإسعاف في الجزائر؟', a: `شركة برمجيات تعمل حسب الطلب، بشرط أن تُظهر العمل بلا شبكة، والتسليم مع اسم، وسجل الدخول إلى الاستمارات. تحيل هذه الصفحة إلى قوائم بمصادرها، من دون ترتيب أحد. اطرح الأسئلة السبعة على كل واحدة، ومنها نحن.` },
      ] },
    ],
    pullQuotes: [
      { after: 7, text: 'الأقرب ليست دائماً المناسبة.' },
      { after: 14, text: 'الوقت يُحسب من المكالمة، لا من الانطلاق.' },
      { after: 24, text: 'قِس الطريق، لا الأشخاص.' },
    ],
    cta: { eyebrow: 'مصباح مضاء، وخط مفتوح', title: 'كم خطاً ما زال مفتوحاً هذا المساء؟', body: 'احسب رحلات الذهاب اليوم التي لم تُغلق عودتها، ثم حدّثنا عن يومك، بلا أي اسم لمريض. Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. نطاق عمل مكتوب قبل البداية، وعرض عملي كل أسبوعين، والشيفرة والحسابات باسمك.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.flotte, kind: 'الأسطول', name: 'الوقود والصيانة ومتابعة السيارات' },
      { href: L.planning, kind: 'الفرق', name: 'لا أحد يعرف من يعمل غداً' },
      { href: L.horsligne, kind: 'بلا شبكة', name: 'تطبيق يعمل بلا شبكة' },
      { href: L.hopital, kind: 'العيادة', name: 'برنامج المستشفى والعيادة' },
      { href: L.adresse, kind: 'العنوان', name: 'إيجاد باب بلا عنوان' },
      { href: L.vocal, kind: 'الهاتف', name: 'وكيل صوتي للمكالمات المقرّرة' },
    ] },
  },
};

const KEYWORDS = "logiciel ambulance, logiciel ambulance Algérie, application ambulance, logiciel transport sanitaire, logiciel régulation ambulance, gestion société d’ambulance, planning ambulancier, ambulance privée Alger, transport de patients dialyse, ambulance software, ambulance dispatch software, ambulance app, patient transport software, non-emergency medical transport app, برنامج إدارة سيارات الإسعاف, تطبيق إسعاف, النقل الصحي, سيارة إسعاف خاصة في الجزائر";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}

export async function getStaticProps({ locale }) {
  return { props: { ...(await serverSideTranslations(locale, ['common'])) } };
}
