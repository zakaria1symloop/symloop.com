import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/logiciel-gestion-parc-automobile-algerie-2027-fiche-vehicule-echeances-affectations-entretien.mjs';

const SLUG = 'logiciel-gestion-parc-automobile-algerie-2027-fiche-vehicule-echeances-affectations-entretien';
const FIGURES = ['echeances', 'reservation', 'remise', 'atelier', 'usage'];
const DATE = '2026-12-23';
const I = (x) => '⁦' + x + '⁩';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  listGps: '/suivi-gps-vehicules-algerie/',
  listLoc: '/logiciels-location-voiture-algerie/',
  listSur: '/developpement-logiciel-sur-mesure-algerie/',
  listInfo: '/entreprises-informatiques-algerie/',
  guide: '/blog/meilleure-societe-de-developpement-en-algerie-2027-10-verifications-certificat-iso-portfolio-avis/',
  carburant: '/blog/le-carburant-coute-plus-que-prevu-et-personne-ne-sait-pourquoi-gestion-de-flotte-application-algerie-2027-releves-consommation-entretien-au-km/',
  materiel: '/blog/logiciel-location-de-materiel-engins-algerie-2027-planning-de-disponibilite-etat-des-lieux-photo-compteur-d-heures-facturation-taux-utilisation/',
  carrosserie: '/blog/logiciel-carrosserie-algerie-2027-devis-chiffrage-photos-suivi-des-vehicules-cabine-de-peinture/',
  pieces: '/blog/logiciel-pieces-auto-algerie-2027-magasin-pieces-detachees-recherche-par-vehicule-references-equivalentes-emplacements-demandes-non-servies/',
  photos: '/blog/photos-qui-font-foi-application-algerie-2027-capture-compression-envoi-reprenable-stockage-objet-empreinte-horodatage-acces-signe/',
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
    kind: 'Logiciel de gestion de parc automobile · Fiche véhicule, éléments datés avec rappel, affectations, réservation des véhicules de pool avec verrou, remise et retour sur téléphone, kilométrage, entretien et atelier, clés et badges, utilisation réelle · Algérie · 2027', title: 'Logiciel de gestion de parc automobile en Algérie (2027) : fiche véhicule, échéances, affectations, réservations et entretien, et comment il est construit',
    dek: 'Logiciel de gestion de parc automobile en Algérie : ce que fait un logiciel de gestion de parc quand un fourgon est arrêté avec un document dont la date est passée sans que personne l’ait vue venir, quand deux personnes ont réservé la même voiture pour le même matin, quand un véhicule part à l’atelier et que personne ne sait quand il revient, quand une rayure apparaît sans nom, quand trois voitures dorment au dépôt depuis des mois. La fiche véhicule et son état ; les éléments datés et leurs rappels ; les affectations ; le calendrier du pool et son verrou ; la remise et le retour sur téléphone, même sans réseau ; le kilométrage et sa source ; le plan d’entretien et les jours d’atelier ; pneus, équipements, clés, cartes et badges ; les dossiers de dommages ; les amendes rapprochées de la personne qui avait le véhicule ; l’utilisation réelle ; le côté conducteur ; les rôles et le journal ; la reprise du tableur et le lien GPS ; l’IA à sa place ; et comment le logiciel est construit.',
    publishedAt: 'Décembre 2026', readTime: '22 min de lecture', author: 'Symloop', about: ['Logiciel de gestion de parc automobile', 'Logiciel gestion parc automobile', 'Logiciel gestion parc auto', 'Logiciel de gestion de flotte automobile', 'Application gestion parc automobile', 'Logiciel suivi entretien véhicule', 'Réservation des véhicules de pool', 'Remise de véhicule', 'Plan d’entretien', 'Gestion des clés et des badges'],
    intro: [
      `**Logiciel de gestion de parc automobile : c’est un outil qui tient les véhicules d’une entreprise, de leur fiche à leur dernier jour d’utilisation.** Il garde pour chaque véhicule sa fiche et son état ; il surveille les dates que l’entreprise lui donne et prévient avant qu’elles passent ; il sait qui a quel véhicule, depuis quand ; il réserve les véhicules partagés sans double réservation ; il enregistre la remise et le retour sur un téléphone ; il suit l’entretien et les jours d’atelier ; et il montre quels véhicules servent vraiment.`,
      `Cette page s’adresse aux personnes qui s’occupent des véhicules d’une entreprise en Algérie : responsable des services généraux, de la logistique ou du parc, avec vingt à quelques centaines de voitures, fourgons et camions ; des voitures de service confiées à des salariés nommés, des véhicules de pool partagés par un site, des fourgons de livraison. Vous avez peut-être cherché « logiciel gestion parc automobile », « logiciel de gestion de parc automobile », « logiciel gestion parc auto », « logiciel gestion de flotte automobile », « application gestion parc automobile » ou « logiciel suivi entretien véhicule ». Elle dit ce que fait un tel logiciel, comment il est construit, et comment le choisir ou le faire construire.`,
      `**Cette page parle de logiciel, et seulement de logiciel.** Elle ne dit pas quels documents un véhicule doit avoir, ni combien de temps chacun est valable : les éléments à suivre et leurs dates sont ceux que votre entreprise saisit, et le logiciel ne fait que surveiller ces dates. Les règles de circulation, d’assurance et de contrôle technique, les procédures liées aux amendes et aux accidents, la validité des permis, la fiscalité, la comptabilité, l’amortissement, la paie et les avantages en nature sortent de son cadre ; ils se voient avec l’administration et les professionnels compétents. Un logiciel ne rend personne conforme : il enregistre et trace ce que l’entreprise décide. Le carburant et la consommation ont leur propre page. Cette page ne donne aucun prix et aucun montant ; tous les chiffres des exemples et des dessins sont des exemples construits.`,
    ],
    sections: [
      { heading: 'Huit scènes de parc automobile, construites pour l’exemple', body: [
        `Voici une entreprise construite pour l’exemple : soixante véhicules sur trois sites, des voitures de service confiées à des cadres, un pool de voitures partagées au siège, des fourgons de livraison au dépôt. Le parc est tenu dans un tableur, une armoire à clés et des appels. Tout est inventé ; ce sont des exemples construits, les véhicules s’appellent VH-014 ou VH-020, et les personnes Agent A. ou Conducteur B. Une personne qui s’occupe d’un parc y reconnaîtra pourtant plus d’une semaine.`,
      ], list: [
        `**Le document passé au contrôle.** Le fourgon VH-014 est arrêté à un contrôle routier : un document du véhicule a passé sa date depuis douze jours. La date était dans le tableur, dans une colonne que personne n’ouvre.`,
        `**La même voiture, deux fois, le même matin.** Deux personnes ont réservé VH-020 pour mardi 08:00, l’une par téléphone, l’autre sur le cahier de la loge. La première arrivée part ; l’autre manque son rendez-vous.`,
        `**Le fourgon parti en révision.** VH-031 est parti au garage lundi. Jeudi, personne ne sait s’il revient demain ou la semaine prochaine, et deux tournées sont refaites à l’aveugle.`,
        `**La rayure sans nom.** Une voiture revient avec une rayure sur la portière arrière. Elle a eu trois conducteurs dans la semaine, et aucune remise n’a été notée.`,
        `**La vidange sautée.** Le kilométrage de VH-036 a été écrit il y a quatre mois. Depuis, le véhicule a roulé 11 000 km, et la vidange que l’entreprise prévoit tous les 10 000 km est passée sans que personne ne la voie.`,
        `**Trois véhicules qui dorment.** Trois voitures sont garées au dépôt depuis des mois. Elles sont comptées dans le parc et entretenues, mais personne ne les utilise, et personne ne l’a remarqué.`,
        `**Le départ avec la carte.** Un conducteur a quitté l’entreprise il y a deux mois. Une carte carburant et un jeu de clés sont toujours à son nom.`,
        `**L’amende sans conducteur.** Un avis d’amende arrive pour le 3 mars à 15:20. Ce jour-là, la voiture était partagée ; personne ne peut dire qui la conduisait.`,
      ], after: [
        `Aucune de ces scènes ne vient d’un manque de sérieux. Elles viennent de ce que le parc existe en plusieurs morceaux (un tableur, une armoire à clés, un cahier de réservation, des appels, des souvenirs), et de ce qu’aucune liste n’y fait foi : ni celle des dates, ni celle de qui a quel véhicule, ni celle des clés prêtées. Un logiciel de gestion de parc automobile construit autour du véhicule, de la personne qui l’a et des dates à surveiller change ces huit scènes. La suite dit comment.`,
      ] },
      { heading: 'Ce que tient un logiciel de gestion de parc automobile, en une page', body: [
        `Un logiciel de gestion de parc automobile est un outil partagé par le responsable du parc, les responsables de site, la loge, l’atelier ou le garage partenaire et, pour une petite partie, les conducteurs. Voici ce qu’il tient.`,
      ], list: [
        `**La fiche de chaque véhicule :** son identité, sa catégorie, son site et son état (en service, réservé, à l’atelier, immobilisé, sorti du parc).`,
        `**Les éléments datés de chaque véhicule,** avec un rappel avant chaque date ; la liste est celle de votre entreprise.`,
        `**Les affectations :** qui a quel véhicule, depuis quand, jusqu’à quand, avec l’historique gardé.`,
        `**Le calendrier des véhicules de pool,** avec un verrou contre la double réservation.`,
        `**La remise et le retour,** sur un téléphone : kilométrage, jauge, photos, dommages, signature, même sans réseau.`,
        `**Le kilométrage,** relevé à chaque occasion, et le plan d’entretien par kilomètre et par date.`,
        `**Le passage à l’atelier,** par ses états, et les jours d’immobilisation.`,
        `**Ce qui est prêté :** clés, cartes et badges, au nom d’une personne, jusqu’à leur retour.`,
        `**L’utilisation réelle :** les jours où chaque véhicule a servi, sur les jours où il était disponible.`,
      ], after: [
        `**Comment il est construit :** un tableau de bord web pour le responsable du parc et les responsables de site ; une application sur téléphone pour les conducteurs et la loge, qui marche même sans réseau dans un parking en sous-sol ou sur un chantier ; un compte par personne, des rôles et un journal de chaque changement ; vos catégories, vos éléments datés, vos plans d’entretien et vos seuils en réglages, pas en code ; l’arabe et le français.`,
        `**Qui peut le construire en Algérie ?** Un logiciel du marché convient s’il suit votre façon de travailler sans détour. Un logiciel fait pour votre parc se demande à une société de développement. Symloop, société de logiciel à Alger et à Sétif, construit des logiciels sur mesure, des applications iOS et Android et des plateformes web ; cette page renvoie aussi à des listes sourcées, sans classement.`,
      ] },
      { heading: 'La fiche véhicule : identité, catégorie, site et état', body: [
        `Dans un tableur, un véhicule est une ligne, et chaque service a sa copie de la ligne. Dans le logiciel, il a une fiche, une seule, que tout le monde consulte.`,
      ], list: [
        `**L’identité :** l’immatriculation, le numéro de série, la marque et le modèle, l’année, l’énergie, la date d’entrée dans le parc ; et un numéro interne court (VH-014) que tout le monde utilise au téléphone.`,
        `**La catégorie,** dans une liste que vous fixez : voiture de service, véhicule de pool, fourgon de livraison, camion, engin.`,
        `**Le site de rattachement :** le siège, un dépôt, un chantier ; un véhicule change de site par un transfert daté, pas par une cellule corrigée.`,
        `**L’état,** dans une liste fermée : en service, réservé, à l’atelier, immobilisé (en attente d’une pièce, d’un document ou d’une décision), sorti du parc ; chaque changement d’état a une date, un auteur et un motif.`,
        `**Les documents attachés :** les scans et les photos que vous voulez garder sur la fiche, chacun avec son nom et, s’il en a une, sa date.`,
        `**Le dernier kilométrage connu,** avec sa date et sa source ; voir plus bas.`,
      ], after: [
        `« Sorti du parc » ne supprime rien : la fiche reste consultable, avec son historique, ses affectations et ses passages à l’atelier. Les champs de la fiche sont des réglages : une entreprise de travaux n’a pas les mêmes qu’une entreprise qui livre en ville.`,
      ] },
      { heading: 'Les dates à surveiller : des éléments datés, et un rappel avant chaque date', body: [
        `Une date passée n’arrive jamais par surprise : elle était écrite quelque part, mais personne ne regardait. Le logiciel ne décide pas de ce qu’il faut suivre ; il surveille les dates que vous lui donnez, toutes au même endroit.`,
        `**Faites avancer le jour regardé : le dessin suit six véhicules construits pour l’exemple, avec deux éléments datés chacun, et montre combien restent valides, combien arrivent dans les 30 jours et combien ont passé leur date si personne ne les renouvelle.**`,
      ], visual: 'echeances', after: [
        `Les véhicules, les éléments et les dates du dessin sont inventés ; l’assurance, le contrôle technique ou l’extincteur y figurent comme exemples d’éléments qu’une entreprise choisit de suivre, pas comme une liste de ce qui serait exigé. Voici comment cette partie est construite.`,
      ], ordered: [
        `**Un type d’élément est un réglage :** son nom, s’il porte une date de fin, et les catégories de véhicules qui l’ont. Vous créez les types que vous voulez suivre ; le logiciel n’en impose aucun.`,
        `**Chaque élément d’un véhicule a une date de début, une date de fin et une pièce jointe,** par exemple la photo du document. Le renouveler, c’est saisir la nouvelle date ; l’ancienne reste dans l’historique.`,
        `**Les rappels partent avant la date,** aux délais que vous fixez (par exemple 30, 15 et 7 jours avant), vers le responsable du parc et vers la personne qui a le véhicule, dans l’application, par e-mail ou par message ; le choix du canal a sa page : [notifications](${L.notif}).`,
        `**Une date passée se voit chaque matin** sur le tableau du responsable, et le véhicule peut passer à « immobilisé » si votre règle le prévoit ; c’est un réglage, pas une décision du logiciel.`,
        `**Le calendrier des dates à venir** se lit par semaine et par mois, pour tout le parc ou pour un site.`,
        `**Chaque rappel laisse une trace :** quand il est parti, à qui, et quand la nouvelle date a été saisie.`,
      ] },
      { heading: 'Les affectations : qui a quel véhicule, depuis quand, jusqu’à quand', body: [
        `« Qui a VH-011 en ce moment ? » est la question la plus posée à un responsable de parc. Elle a une réponse quand chaque affectation est une ligne datée, et pas une case modifiée.`,
      ], list: [
        `**Une affectation relie un véhicule à une personne,** avec une date de début, une date de fin (ou « en cours ») et un motif : véhicule confié à un salarié nommé, mise à disposition d’un service, remplacement pendant un passage à l’atelier.`,
        `**Un véhicule n’a qu’une affectation en cours à la fois ;** en créer une deuxième ferme la première, avec la date et l’auteur.`,
        `**L’historique est gardé :** pour chaque véhicule, la liste des personnes qui l’ont eu ; pour chaque personne, la liste des véhicules qu’elle a eus.`,
        `**Un changement d’affectation passe par une remise :** le véhicule est rendu, puis remis, avec le kilométrage et l’état à chaque fois ; voir plus bas.`,
        `**Le départ d’un salarié** fait apparaître tout ce qui est encore à son nom : véhicule, clés, cartes, badges ; voir plus bas.`,
      ], after: [
        `Le logiciel enregistre qui a quel véhicule ; ce que cette affectation représente pour la paie ou la fiscalité sort du cadre de cette page.`,
      ] },
      { heading: 'Les véhicules de pool : un calendrier de réservation, et un verrou contre la double réservation', body: [
        `Les véhicules partagés d’un site se réservent souvent sur un cahier à la loge, ou par un appel. Deux réservations pour le même créneau ne se découvrent que le matin, devant la voiture.`,
        `**Choisissez une demande : le dessin montre un mardi construit pour l’exemple, deux voitures de pool, et ce que répond le verrou au moment où la demande est saisie.**`,
      ], visual: 'reservation', after: [
        `Les personnes, les véhicules et les heures du dessin sont inventés. Voici comment cette partie est construite.`,
      ], ordered: [
        `**Une réservation a un véhicule, une personne, un début, une fin et un motif ;** elle se fait sur le téléphone ou sur le web, en quelques gestes.`,
        `**Le verrou est dans la base de données, pas dans l’écran :** deux demandes envoyées à la même seconde pour le même créneau ne peuvent pas être acceptées toutes les deux ; la deuxième reçoit un refus et des créneaux libres.`,
        `**Un passage à l’atelier, un transfert de site ou un véhicule immobilisé bloquent le calendrier** comme une réservation.`,
        `**Une demande peut viser une catégorie** (« une voiture du pool du siège ») plutôt qu’un véhicule ; le logiciel choisit un véhicule libre, selon votre règle.`,
        `**Une réservation non retirée se libère** après un délai que vous fixez, et un retour en retard prévient la personne qui a la réservation suivante.`,
        `**Une validation peut être demandée** pour certaines catégories ou certaines durées : la réservation attend l’accord d’un responsable avant d’être confirmée.`,
      ] },
      { heading: 'La remise et le retour sur téléphone : kilométrage, jauge, photos, dommages, signature, même sans réseau', body: [
        `La remise d’un véhicule est le moment où l’on peut encore dire qui a fait quoi. Sans trace, une rayure découverte trois jours plus tard n’a plus de nom.`,
        `**Cochez ce qui est fait : le dessin suit la remise d’un fourgon construit pour l’exemple à un conducteur, et dit si le véhicule peut partir.**`,
      ], visual: 'remise', after: [
        `Le véhicule, le conducteur et les relevés du dessin sont inventés. Les photos qui servent de preuve et le fonctionnement sans réseau ont chacun leur page : [photos qui font foi](${L.photos}) et [application hors ligne et synchronisation](${L.horsligne}). Voici comment cette partie est construite.`,
      ], ordered: [
        `**La remise suit une liste que vous fixez,** par catégorie de véhicule : kilométrage, jauge de carburant, photos des quatre côtés, dommages, équipements à bord, signature.`,
        `**La jauge se relève comme une jauge,** en quarts ou en huitièmes, d’un geste, pas en litres.`,
        `**Les dommages se notent sur un dessin du véhicule,** vu de dessus et de côté, avec une photo pour chacun ; les dommages déjà connus sont affichés, pour que personne ne les note deux fois.`,
        `**Le retour se fait sur la même liste,** et le logiciel compare : kilomètres parcourus, jauge, nouveaux dommages ; un nouveau dommage ouvre un dossier, voir plus bas.`,
        `**Sans réseau,** la remise est gardée sur le téléphone avec l’heure de saisie, et part dès que le réseau revient ; l’heure gardée est celle de la remise, pas celle de l’envoi.`,
        `**Le départ peut être bloqué** tant que la remise n’est pas complète ; c’est une règle de votre entreprise, que le logiciel applique.`,
      ] },
      { heading: 'Le kilométrage : d’où viennent les chiffres, et comment un relevé faux se voit', body: [
        `Un plan d’entretien au kilomètre ne vaut que ce que vaut le dernier kilométrage connu. S’il a été écrit il y a quatre mois, le plan est aveugle.`,
      ], list: [
        `**À la remise et au retour,** le kilométrage est saisi, avec une photo du compteur si vous la demandez.`,
        `**Au passage à l’atelier,** l’atelier ou le garage le note à l’entrée.`,
        `**Au plein,** si le conducteur saisit ses pleins ; le suivi du carburant a sa propre page, voir plus bas.`,
        `**Par un boîtier GPS,** si l’entreprise en a déjà un et que son service permet de lire le kilométrage ; c’est optionnel.`,
        `**Chaque relevé garde sa source, sa date et son auteur,** et le logiciel retient le plus récent.`,
        `**Un relevé incohérent est signalé, pas corrigé :** un kilométrage plus bas que le précédent, ou un saut impossible pour le nombre de jours, attend qu’une personne le vérifie.`,
      ], after: [
        `Un relevé n’a de valeur que s’il est fréquent : c’est la remise, à chaque changement de main, qui le rend régulier.`,
      ] },
      { heading: 'Le plan d’entretien par kilomètre et par date, le passage à l’atelier et les jours d’immobilisation', body: [
        `Un véhicule part « en révision » et sort des radars. Personne ne sait quand il revient, ni combien de jours le parc a perdus sur l’année.`,
        `**Le dessin suit un fourgon construit pour l’exemple : son plan d’entretien crée la demande, le passage à l’atelier passe par quatre états datés, et l’immobilisation se compte en jours.**`,
      ], visual: 'atelier', after: [
        `Les véhicules, le plan, les dates et les durées du dessin sont inventés ; le plan d’entretien de chaque modèle est saisi par l’entreprise ou par son garage. Le côté du garage a ses propres pages : [logiciel de carrosserie](${L.carrosserie}) et [magasin de pièces détachées](${L.pieces}). Voici comment cette partie est construite.`,
      ], ordered: [
        `**Un plan d’entretien est un réglage par modèle ou par catégorie :** une opération (vidange, révision, freins, pneus), un intervalle en kilomètres, un intervalle en temps, et « au premier atteint ».`,
        `**Le logiciel calcule ce qui reste** à partir du dernier kilométrage et de la date de la dernière opération, et crée une demande quand il reste moins que votre seuil.`,
        `**Le passage à l’atelier a ses états :** demandé, à l’atelier, revenu, contrôlé ; chaque état a une date et un auteur, et le contrôle au retour vérifie que l’opération demandée a été faite.`,
        `**L’immobilisation se compte en jours,** de l’entrée à l’atelier au retour, véhicule par véhicule et sur le mois.`,
        `**L’atelier interne ou le garage partenaire** peut avoir un accès limité à ses passages : il met à jour l’état, et ajoute ses photos et ses remarques.`,
        `**Pendant le passage,** le véhicule est bloqué dans le calendrier, et un véhicule de remplacement peut être affecté.`,
      ] },
      { heading: 'Pneus, équipements, clés, cartes et badges : ce qui est rattaché à un véhicule, et ce qui est prêté à une personne', body: [
        `Un véhicule ne se résume pas à lui-même : il a des pneus, un équipement à bord, des clés, parfois une carte carburant et un badge d’accès. Le logiciel les suit comme des éléments à part, chacun avec son histoire.`,
      ], list: [
        `**Les pneus,** par jeu ou par position : la date de montage, le kilométrage au montage, et le jeu de rechange stocké au dépôt.`,
        `**Les équipements à bord,** selon votre liste (extincteur, trousse, gilet, attelage, galerie), avec leurs dates s’ils en ont, et vérifiés à chaque remise.`,
        `**Les clés, cartes et badges sont des objets prêtés à une personne :** qui les a, depuis quand, et quand ils sont revenus ; un double de clé a sa propre ligne.`,
        `**L’armoire à clés devient une liste :** à la loge, l’agent voit d’un coup d’œil les clés présentes, sorties et en retard.`,
        `**Le départ d’un salarié** affiche tout ce qui est encore à son nom ; son compte se ferme quand tout est rendu, ou qu’une décision est notée au journal.`,
      ], after: [
        `La carte carburant est suivie ici comme un objet prêté ; ce qu’elle sert à payer, et la consommation qui en découle, sont le sujet de la page sur le carburant.`,
      ] },
      { heading: 'Incidents et dossiers de dommages : des photos, des états, et la personne qui avait le véhicule', body: [
        `Un incident non noté devient un dommage découvert plus tard, sans nom. Le logiciel en fait un dossier, ouvert au moment où on le voit.`,
      ], list: [
        `**Un dossier s’ouvre** depuis le retour d’un véhicule, depuis le téléphone du conducteur (« signaler un problème ») ou depuis le bureau.`,
        `**Il porte le véhicule, la date, la personne qui avait le véhicule à ce moment** (tirée des affectations, des réservations et des remises), le lieu si on le connaît, et des photos.`,
        `**Il a des états :** ouvert, en examen, réparation demandée, réparé, clôturé ; chaque changement a une date et un auteur.`,
        `**Il se relie au passage à l’atelier** qui répare le dommage, et le dommage réparé disparaît du dessin du véhicule.`,
        `**Les pièces que l’entreprise veut garder** (un constat, un devis, une facture du garage) s’attachent au dossier.`,
      ], after: [
        `Le logiciel range les faits et les photos ; la procédure à suivre après un accident, et ce qu’en fait l’assureur, sortent du cadre de cette page.`,
      ] },
      { heading: 'Amendes et péages : retrouver qui avait le véhicule à une date et à une heure', body: [
        `Un avis d’amende ou un relevé de péage arrive avec un véhicule, une date et une heure. La seule question que le logiciel aide à résoudre est celle-ci : qui avait ce véhicule à ce moment-là ?`,
      ], list: [
        `**On saisit le véhicule, la date et l’heure ;** le logiciel cherche dans les affectations, les réservations et les remises la personne qui avait le véhicule à ce moment.`,
        `**La réponse est une proposition, avec ses preuves :** la remise signée de 07:40, la réservation de 08:00 à 11:30, le retour de 12:10.`,
        `**S’il n’y a aucune trace,** le logiciel le dit, au lieu de deviner ; c’est justement le cas que la remise sur téléphone fait disparaître.`,
        `**L’avis est rangé sur la fiche du véhicule et rattaché à la personne,** avec son état de traitement dans l’entreprise.`,
      ], after: [
        `Le logiciel fait le rapprochement ; la procédure liée à l’amende, et ce que l’entreprise décide ensuite, ne relèvent pas de cette page.`,
      ] },
      { heading: 'Le carburant, en quelques lignes', body: [
        `Le carburant est souvent la première raison de chercher un logiciel de parc. Dans le logiciel décrit ici, il n’est qu’un module : les pleins rattachés au véhicule et à la personne, et le kilométrage qu’ils apportent. La consommation calculée par véhicule, l’écart avec ce qui est attendu, les relevés photographiés et l’entretien au kilomètre sont expliqués en détail dans une page à part.`,
      ], after: [
        `À lire : [le carburant coûte plus que prévu, et personne ne sait pourquoi](${L.carburant}).`,
      ] },
      { heading: 'L’utilisation réelle : les jours utilisés sur les jours disponibles, et les véhicules qui dorment', body: [
        `Combien de véhicules l’entreprise utilise-t-elle vraiment ? Sans trace des usages, la réponse est une impression, et un véhicule qui dort au dépôt reste dans le parc pendant des mois.`,
        `**Le dessin suit dix véhicules construits pour l’exemple sur les 22 jours de travail d’un mois : chaque case est un jour, et les véhicules sous le seuil choisi par l’entreprise ressortent.**`,
      ], visual: 'usage', after: [
        `Les véhicules et les jours du dessin sont inventés. Le même principe, des jours utilisés comparés aux jours disponibles, est au cœur d’un [logiciel de location de matériel](${L.materiel}). Voici comment cette partie est construite.`,
      ], ordered: [
        `**Un jour utilisé a une définition écrite :** une remise, une réservation ou un kilométrage qui change ce jour-là ; vous choisissez la définition, et elle est affichée à côté du chiffre.`,
        `**Un jour disponible** est un jour de travail où le véhicule n’était ni à l’atelier, ni immobilisé.`,
        `**Le compte se fait par véhicule, par catégorie et par site,** sur la semaine, le mois ou l’année, en jours.`,
        `**Les véhicules sous un seuil** que vous fixez (par exemple moins de 4 jours sur le mois) sont listés chaque mois.`,
        `**La décision reste au responsable :** réaffecter le véhicule, le mettre au pool, le transférer sur un autre site ou le sortir du parc ; le logiciel garde la décision et sa date.`,
        `**Les demandes refusées faute de véhicule** sont comptées aussi : un pool trop petit se voit autant qu’un véhicule qui dort.`,
      ] },
      { heading: 'Le côté du conducteur, sur son téléphone', body: [
        `Le conducteur n’a pas à apprendre un logiciel : il a quatre ou cinq écrans, en arabe ou en français.`,
      ], list: [
        `**Mon véhicule :** le véhicule qui m’est affecté, ses dates à venir, son prochain entretien et le dernier état noté.`,
        `**Mes réservations :** réserver un véhicule du pool, voir mes réservations, annuler.`,
        `**La remise et le retour,** guidés pas à pas, même sans réseau.`,
        `**Signaler un problème :** un voyant, un bruit, un choc, avec une photo ; le signalement arrive au responsable du parc, rattaché au véhicule.`,
        `**Mes objets :** les clés, cartes et badges à mon nom.`,
      ], after: [
        `Le conducteur ne voit que ce qui le concerne : ni les autres conducteurs, ni les tableaux du parc.`,
      ] },
      { heading: 'Rôles, journal, et ce que voit le responsable du parc chaque matin', body: [
        `Le responsable du parc, les responsables de site, la loge, l’atelier et les conducteurs ne voient pas les mêmes choses. Qui voit quoi, et qui modifie quoi, se décide, s’écrit et se trace.`,
      ], list: [
        `**Des rôles :** le responsable du parc voit tout ; un responsable de site voit les véhicules de son site ; la loge gère les clés, les remises et les réservations ; l’atelier met à jour ses passages ; le conducteur voit son véhicule et ses réservations.`,
        `**Un journal :** qui a changé une date, fermé une affectation, levé un blocage, modifié un kilométrage ou clôturé un dossier, avec la valeur d’avant et l’heure.`,
        `**Un compte par personne,** jamais un mot de passe partagé à la loge, et un compte qui se ferme le jour où la personne part.`,
        `**Le tableau du responsable, en nombres :** les dates qui tombent dans les 30 prochains jours, les dates passées, les véhicules à l’atelier et depuis combien de jours, les réservations du jour, les remises incomplètes, les véhicules peu utilisés, les objets non rendus.`,
        `**Chaque chiffre a une définition écrite,** et l’écran dit à quelle heure il a été calculé.`,
      ], after: [
        `Le détail technique : [rôles, droits et journal d’audit](${L.droits}) et [un tableau de bord en temps réel pour le gérant](${L.tableau}).`,
      ] },
      { heading: 'Reprendre le tableur existant, et brancher le suivi GPS déjà en place', body: [
        `Aucun parc ne part de zéro : les véhicules, les dates, les affectations et les clés sont dans un tableur, un cahier et des dossiers. Les reprendre proprement est une bonne partie du projet.`,
      ], preOrdered: [
        `**Inventorier les sources :** le tableur du parc, le cahier de la loge, les dossiers papier des véhicules, la liste des cartes et des badges.`,
        `**Reprendre d’abord les véhicules et leurs dates,** puis les affectations en cours, puis les clés et les cartes ; l’historique ancien peut venir plus tard, ou rester dans un fichier archivé.`,
        `**Nettoyer avant d’importer :** un véhicule saisi deux fois, une date mal écrite, une personne qui a quitté l’entreprise ; le logiciel propose, une personne valide.`,
        `**Répéter l’import sur une copie, et compter :** le nombre de véhicules, de dates et d’affectations en cours doit être le même avant et après.`,
        `**Brancher le GPS s’il existe :** si l’entreprise a déjà un service de suivi GPS, le logiciel peut lire la position et le kilométrage, selon ce que ce service permet ; il ne le remplace pas.`,
        `**Choisir une date de bascule :** à partir de ce jour, toute réservation, toute remise et toute date passent par le logiciel, et plus par le tableur.`,
      ], after: [
        `Le détail technique : [reprendre ses données Excel dans une nouvelle application](${L.reprise}). Les services de suivi GPS de véhicules disponibles en Algérie sont recensés sur une [liste sourcée](${L.listGps}).`,
      ] },
      { heading: 'L’intelligence artificielle, à sa place : lire un document photographié, répondre depuis les données', body: [
        `L’IA a une place modeste dans un logiciel de gestion de parc : faire gagner du temps à la personne qui saisit et à celle qui cherche, à partir de ce que le logiciel contient déjà.`,
      ], list: [
        `**Lire un document photographié :** la date de fin et le numéro sont proposés à partir de la photo, et une personne les confirme avant qu’ils soient enregistrés.`,
        `**Répondre à une question depuis les données :** « quels véhicules ont une date qui tombe ce mois-ci ? », « qui avait VH-020 mardi après-midi ? » ; la réponse cite les fiches dont elle vient.`,
        `**Résumer le signalement** d’un conducteur en une ligne pour le responsable : véhicule, problème, urgence déclarée.`,
        `**Toujours vérifiée par une personne :** l’IA ne change aucune date, ne ferme aucune affectation, ne bloque aucun véhicule et ne désigne personne pour une amende.`,
        `**Un modèle de langage privé** peut être déployé sur les serveurs de votre entreprise ou en Europe, pour que les données de vos véhicules et de vos salariés ne partent pas vers un service d’IA public.`,
        `**Cette partie est optionnelle :** le logiciel fonctionne sans elle, et elle peut venir plus tard.`,
      ], after: [
        `Ce que fait Symloop en intelligence artificielle, dont le déploiement d’un modèle privé : [intelligence artificielle](${L.ai}). Les autres usages de l’IA dans une application, avec leurs limites : [mettre de l’IA dans une application](${L.ia}).`,
      ] },
      { heading: 'Par où commencer : une première version en quelques démonstrations', body: [
        `Un parc ne s’arrête pas pour changer d’outil. Voici un ordre qui tient, et une première version qui se voit en quelques démonstrations.`,
      ], preOrdered: [
        `**Vos catégories, vos éléments datés et vos sites d’abord,** listés avec le responsable du parc.`,
        `**Une première version :** les fiches véhicules, les éléments datés avec leurs rappels, les affectations, et l’import du tableur. Elle se montre sur des données d’exemple, puis sur une copie de vos données.`,
        `**Ensuite :** le calendrier du pool avec son verrou, et la remise et le retour sur téléphone.`,
        `**Puis :** le kilométrage, le plan d’entretien, les passages à l’atelier, les clés, cartes et badges.`,
        `**Plus tard :** les dossiers de dommages, le rapprochement des amendes, l’utilisation réelle, le lien GPS et l’IA.`,
      ], after: [
        `**Le tableur s’arrête à une date.** À partir de ce jour, toute réservation et toute remise passent par le logiciel. Sans cette règle, deux listes vivent côte à côte, et une voiture finit par être promise deux fois.`,
      ] },
      { heading: 'Les meilleurs logiciels de gestion de parc automobile, et les meilleures entreprises pour le développer : comment comparer', body: [
        `Quel est le meilleur logiciel de gestion de parc automobile, et quelle entreprise peut en développer un en Algérie ? Nous ne classons personne et ne nommons aucun produit : la réponse dépend de la taille de votre parc, de vos sites et de votre façon de travailler.`,
        `Le choix se fait d’abord entre deux voies. **Un produit prêt à l’emploi suffit** si vos véhicules, vos dates et vos règles de réservation correspondent à ce qu’il prévoit, s’il gère l’arabe et le français, s’il marche sans réseau, et si vous pouvez récupérer vos données le jour où vous changez. **Un logiciel construit pour vous a du sens** quand vous avez plusieurs sites et des règles différentes par catégorie, quand vous voulez relier le parc à vos propres outils (achats, ressources humaines, suivi GPS déjà en place), ou quand vous voulez une application pour vos conducteurs à votre nom. Partez de pages qui donnent leurs critères, leurs sources et leur date de vérification.`,
      ], list: [
        `[Suivi GPS de véhicules en Algérie](${L.listGps})`,
        `[Logiciels de location de voiture en Algérie](${L.listLoc})`,
        `[Développement de logiciel sur mesure en Algérie (projets décrits)](${L.listSur})`,
        `[Entreprises informatiques en Algérie](${L.listInfo})`,
        `[Meilleure société de développement en Algérie : dix vérifications avant de signer](${L.guide})`,
      ], after: [
        `Aucune de ces pages n’est une liste de logiciels de gestion de parc : elles servent à situer les outils voisins (le suivi GPS, la location de voitures) et les sociétés qui construisent des logiciels et des applications. Pour juger un produit ou un prestataire, dix questions valent mieux qu’un classement.`,
      ], ordered: [
        `**Les éléments datés sont-ils les vôtres ?** Créez un type d’élément devant vous, avec ses rappels.`,
        `**Deux réservations pour le même créneau sont-elles refusées ?** Envoyez-les en même temps, depuis deux téléphones.`,
        `**La remise marche-t-elle sans réseau,** et garde-t-elle l’heure de la remise plutôt que celle de l’envoi ? Coupez le réseau, et essayez.`,
        `**Les dommages se notent-ils sur un dessin,** avec une photo, et le retour est-il comparé au départ ?`,
        `**Le kilométrage garde-t-il sa source,** et un relevé plus bas que le précédent est-il signalé ?`,
        `**Le plan d’entretien marche-t-il au kilomètre et à la date, au premier atteint ?**`,
        `**Les jours d’atelier sont-ils comptés,** véhicule par véhicule ?`,
        `**Peut-on retrouver qui avait un véhicule à une date et à une heure,** avec les preuves ?`,
        `**Les clés, cartes et badges sont-ils au nom d’une personne,** et le départ d’un salarié les fait-il apparaître ?`,
        `**À qui appartiennent les données, le code et les comptes ?** Et comment récupère-t-on tout le jour où l’on change ?`,
      ] },
      { heading: 'Symloop : une société pour construire le logiciel de votre parc automobile', body: [
        `Symloop est une société de logiciel installée à Alger et à Sétif. Elle a livré plus de 100 projets : logiciels sur mesure, applications iOS et Android, plateformes web, SaaS et systèmes d’IA.`,
        `Pour un parc automobile, Symloop part de vos véhicules, de vos sites et de vos règles : la fiche véhicule, les éléments datés et leurs rappels, les affectations, le calendrier du pool et son verrou, la remise sur téléphone sans réseau, le kilométrage et l’entretien, les passages à l’atelier, les objets prêtés, l’utilisation réelle et le tableau du responsable. Voici ce que vous recevez en travaillant avec Symloop.`,
      ], list: [
        `**Un périmètre écrit avant de commencer.** Avant la première ligne de code, vous recevez par écrit ce qui sera construit. Vous savez ce que vous achetez, et ce qui n’en fait pas partie.`,
        `**Une démonstration toutes les deux semaines.** Vous voyez le logiciel fonctionner toutes les deux semaines. Vous corrigez la direction tôt, pas le jour de la livraison.`,
        `**Le code et les comptes à votre nom.** Le code, l’hébergement et les comptes des stores sont ouverts au nom de votre entreprise. Le logiciel vous appartient, et vous restez libre de changer de prestataire.`,
        `**Le web, le mobile et l’IA dans la même équipe.** La même équipe construit le tableau de bord du bureau, l’application des conducteurs et de la loge, et l’aide de l’IA. Pour des données sensibles, Symloop déploie un modèle de langage privé, sur vos serveurs ou en Europe.`,
        `**Une note que vous pouvez vérifier.** Le profil de Symloop sur l’annuaire Clutch affiche la note de 5,0.`,
      ], after: [
        `Il n’existe pas de logiciel de gestion de parc automobile Symloop prêt à l’emploi : cette page décrit ce qui serait construit pour votre entreprise. Les écrans, les rôles, les états, les éléments datés, les règles de réservation et de remise, l’hébergement et la mise en service s’écrivent avant de signer, projet par projet.`,
        `Symloop est le bon choix si vous voulez faire construire un logiciel sur mesure, une application mobile pour vos conducteurs et votre loge, ou une plateforme web pour gérer votre parc. Si un logiciel du marché suit déjà votre façon de travailler, commencez par lui.`,
        `Pour le détail : [logiciels sur mesure et plateformes web](${L.soft}), [applications mobiles](${L.mobile}), [intelligence artificielle](${L.ai}) et [ce que vous recevez en travaillant avec Symloop](${L.avec}). Les sujets voisins : [le carburant et la consommation par véhicule](${L.carburant}), [logiciel de location de matériel](${L.materiel}), [logiciel de carrosserie](${L.carrosserie}), [magasin de pièces détachées](${L.pieces}).`,
        `Pour en parler, trois lignes suffisent : le nombre de véhicules et de sites, la façon dont ils sont suivis aujourd’hui, et ce qui vous fait perdre le plus de temps. [Écrire à Symloop](${L.contact}).`,
      ] },
      { heading: 'Questions fréquentes', body: [], faq: [
        { q: 'Qu’est-ce qu’un logiciel de gestion de parc automobile ?', a: `C’est un outil qui tient les véhicules d’une entreprise : la fiche de chaque véhicule et son état, les éléments datés que l’entreprise suit avec un rappel avant chaque date, les affectations (qui a quel véhicule, depuis quand), le calendrier des véhicules de pool avec un verrou contre la double réservation, la remise et le retour sur téléphone, le kilométrage, le plan d’entretien et les passages à l’atelier, les clés, cartes et badges prêtés, et l’utilisation réelle de chaque véhicule. On le cherche aussi sous les noms de logiciel gestion parc auto, logiciel de gestion de flotte automobile, application gestion parc automobile ou logiciel suivi entretien véhicule.` },
        { q: 'Quelle différence avec un suivi GPS ?', a: `Un service de suivi GPS dit où est un véhicule et par où il est passé. Un logiciel de gestion de parc automobile dit à qui il est confié, quelles dates arrivent, s’il est réservé, dans quel état il a été rendu, quand il doit aller à l’atelier et combien de jours il a servi. Les deux se complètent : si l’entreprise a déjà un service GPS, le logiciel peut lire la position et le kilométrage, selon ce que ce service permet. Les services de suivi GPS disponibles en Algérie sont recensés sur une [liste sourcée](${L.listGps}).` },
        { q: 'Comment le logiciel surveille-t-il les dates des documents ?', a: `Chaque type d’élément (une assurance, un contrôle technique, un badge, une carte, ou tout autre élément que vous choisissez) est un réglage ; chaque véhicule a ses éléments, avec leur date de fin et la photo du document. Les rappels partent aux délais que vous fixez, vers le responsable du parc et vers la personne qui a le véhicule. Le logiciel ne dit pas quels documents un véhicule doit avoir, ni combien de temps ils valent : il surveille les dates que vous saisissez, et ne rend personne conforme.` },
        { q: 'Comment éviter que deux personnes réservent le même véhicule ?', a: `Chaque réservation occupe un créneau du véhicule, et le verrou est dans la base de données : deux demandes pour le même créneau ne peuvent pas être acceptées toutes les deux, même envoyées à la même seconde. La deuxième reçoit un refus, avec un autre véhicule libre ou un autre créneau. Un passage à l’atelier ou un véhicule immobilisé bloquent le calendrier de la même façon.` },
        { q: 'Comment se passent la remise et le retour d’un véhicule ?', a: `Sur un téléphone, en suivant une liste que vous fixez : kilométrage, jauge, photos des quatre côtés, dommages notés sur un dessin du véhicule, signature. Le retour se fait sur la même liste, et le logiciel compare les kilomètres, la jauge et les dommages. Sans réseau, la remise est gardée sur le téléphone avec son heure, et part dès que le réseau revient. Le départ peut être bloqué tant que la remise n’est pas complète, si c’est votre règle.` },
        { q: 'Comment le logiciel suit-il l’entretien des véhicules ?', a: `Par un plan d’entretien que vous saisissez pour chaque modèle ou catégorie : une opération, un intervalle en kilomètres, un intervalle en temps, au premier atteint. Le logiciel calcule ce qui reste depuis le dernier kilométrage et la dernière opération, crée une demande sous votre seuil, puis suit le passage à l’atelier par ses états (demandé, à l’atelier, revenu, contrôlé) et compte les jours d’immobilisation.` },
        { q: 'D’où vient le kilométrage ?', a: `De la remise et du retour, du passage à l’atelier, des pleins si le conducteur les saisit, et d’un boîtier GPS si l’entreprise en a un. Chaque relevé garde sa source, sa date et son auteur. Un relevé plus bas que le précédent, ou un saut impossible pour le nombre de jours, est signalé et attend qu’une personne le vérifie ; il n’est jamais corrigé en silence.` },
        { q: 'Comment retrouver qui conduisait un véhicule à une date donnée ?', a: `En saisissant le véhicule, la date et l’heure : le logiciel cherche dans les affectations, les réservations et les remises la personne qui avait le véhicule à ce moment, et montre les preuves (la remise signée, la réservation, le retour). S’il n’y a aucune trace, il le dit. Le logiciel fait ce rapprochement ; la procédure liée à une amende et la décision de l’entreprise sortent du cadre de cette page.` },
        { q: 'Comment savoir quels véhicules sont vraiment utilisés ?', a: `En comptant, pour chaque véhicule, les jours où il a servi (une remise, une réservation ou un kilométrage qui change ce jour-là, selon la définition que vous choisissez) sur les jours où il était disponible. Les véhicules sous un seuil que vous fixez sont listés chaque mois, et le responsable décide : réaffecter, mettre au pool, transférer ou sortir du parc.` },
        { q: 'Le logiciel fonctionne-t-il sans réseau ?', a: `L’application des conducteurs et de la loge, oui, pour ce qui se fait sur le terrain : la remise, le retour, le signalement d’un problème, la consultation de son véhicule. Ce qui est saisi est gardé sur le téléphone avec son heure, et part dès que le réseau revient. Le détail technique : [application hors ligne et synchronisation](${L.horsligne}).` },
        { q: 'À quoi sert l’IA dans un logiciel de gestion de parc automobile ?', a: `À proposer la date et le numéro d’un document photographié, qu’une personne confirme ; à répondre à une question depuis les données (« quels véhicules ont une date qui tombe ce mois-ci ? ») en citant les fiches ; à résumer le signalement d’un conducteur. L’IA ne change aucune date, ne bloque aucun véhicule et ne désigne personne. Un modèle de langage privé peut être déployé sur les serveurs de votre entreprise ou en Europe.` },
        { q: 'Qui peut développer un logiciel de gestion de parc automobile en Algérie, et combien cela coûte-t-il ?', a: `Un logiciel du marché se demande à son éditeur. Un logiciel fait pour votre parc se demande à une société de développement. Symloop, société de logiciel à Alger et à Sétif qui a livré plus de 100 projets, est à consulter pour un logiciel sur mesure, une application mobile ou une plateforme web. Cette page ne donne aucun prix. Le périmètre grandit avec le nombre de sites, le calendrier du pool, l’application des conducteurs sans réseau, l’entretien et l’atelier, le lien GPS, l’utilisation réelle et l’IA ; il diminue quand la première version se limite aux fiches véhicules, aux éléments datés avec leurs rappels, aux affectations et à l’import du tableur. Le prix s’écrit avant de signer, à côté de la liste de ce qui est compris.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'Chaque véhicule devrait avoir une personne, des dates et un état, connus de tous.' },
      { after: 13, text: 'Un véhicule qui dort se voit en un mois, pas en un an.' },
    ],
    cta: { eyebrow: 'Votre logiciel de gestion de parc automobile', title: 'Parlons de vos véhicules, de vos sites et de vos règles', body: 'Envoyez trois lignes : le nombre de véhicules et de sites, la façon dont ils sont suivis aujourd’hui, et ce qui vous fait perdre le plus de temps. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes au nom de votre entreprise.' },
    related: { label: 'À lire aussi', items: [
      { href: '/logiciels-gestion-parc-automobile-transport-algerie/', kind: 'Liste', name: '28 logiciels de gestion de parc et de transport en Algérie, vérifiés' },
      { href: L.carburant, kind: 'Carburant', name: 'Le carburant coûte plus que prévu : relevés, consommation, entretien au kilomètre' },
      { href: L.materiel, kind: 'Matériel', name: 'Location de matériel : disponibilité, état des lieux photo, compteur d’heures' },
      { href: L.carrosserie, kind: 'Carrosserie', name: 'Logiciel de carrosserie : devis, photos, suivi des véhicules' },
      { href: L.pieces, kind: 'Pièces auto', name: 'Magasin de pièces détachées : recherche par véhicule, références' },
      { href: L.horsligne, kind: 'Hors ligne', name: 'Application hors ligne : base locale, file d’attente, conflits' },
      { href: L.avec, kind: 'Travailler avec Symloop', name: 'Ce que vous recevez : périmètre écrit, démonstrations, code à votre nom' },
    ] },
  },

  en: {
    kind: 'Vehicle fleet management software · Vehicle file, dated items with reminders, assignments, pool vehicle bookings with a lock, handover and return on a phone, mileage, maintenance and workshop, keys and badges, real use · Algeria · 2027', title: 'Vehicle fleet management software in Algeria (2027): vehicle file, due dates, assignments, bookings and maintenance, and how it is built',
    dek: 'Vehicle fleet management software in Algeria: what fleet software does when a van is stopped with a document whose date passed without anyone seeing it coming, when two people booked the same car for the same morning, when a vehicle goes to the workshop and nobody knows when it comes back, when a scratch appears with no name on it, when three cars have been sleeping at the depot for months. The vehicle file and its state; dated items and their reminders; assignments; the pool calendar and its lock; handover and return on a phone, even with no network; mileage and its source; the maintenance plan and workshop days; tyres, equipment, keys, cards and badges; damage files; fines matched to the person who had the vehicle; real use; the driver’s side; roles and the log; taking over the spreadsheet and the GPS link; AI in its place; and how the software is built.',
    publishedAt: 'December 2026', readTime: '22 min read', author: 'Symloop', about: ['Vehicle fleet management software', 'Fleet management software', 'Company car management software', 'Fleet management app', 'Vehicle maintenance tracking software', 'Pool vehicle booking', 'Vehicle handover', 'Maintenance plan', 'Key and badge management', 'Logiciel gestion parc automobile'],
    intro: [
      `**Vehicle fleet management software is a tool that runs a company’s vehicles, from their file to their last day of use.** It keeps each vehicle’s file and state; it watches the dates the company gives it and warns before they pass; it knows who has which vehicle, and since when; it books shared vehicles with no double booking; it records the handover and the return on a phone; it follows maintenance and workshop days; and it shows which vehicles are really used.`,
      `This page is for the people who look after a company’s vehicles in Algeria: the head of general services, logistics or the fleet, with twenty to a few hundred cars, vans and trucks; service cars given to named employees, pool vehicles shared by a site, delivery vans. You may have searched for “fleet management software”, “vehicle fleet management software”, “company car management software”, “fleet management app”, “vehicle maintenance tracking software”, or in French “logiciel gestion parc automobile”. It says what such software does, how it is built, and how to choose it or have it built.`,
      `**This page is about software, and only software.** It does not say which documents a vehicle must have, nor how long each one is valid: the items to track and their dates are the ones your company enters, and the software only watches those dates. Traffic, insurance and technical inspection rules, the procedures that follow fines and accidents, driving licence validity, tax, accounting, depreciation, payroll and benefits in kind are outside its scope; they are dealt with by the authorities and the qualified professionals. Software makes nobody compliant: it records and traces what the company decides. Fuel and consumption have their own page. This page gives no price and no amount; every number in the examples and drawings is a constructed example.`,
    ],
    sections: [
      { heading: 'Eight fleet scenes, constructed for the example', body: [
        `Here is a company constructed for the example: sixty vehicles on three sites, service cars given to managers, a pool of shared cars at head office, delivery vans at the depot. The fleet is run from a spreadsheet, a key cabinet and phone calls. Everything is invented; these are constructed examples, the vehicles are called VH-014 or VH-020, and the people Agent A. or Driver B. Someone who looks after a fleet will still recognise more than one week here.`,
      ], list: [
        `**The document past its date at a checkpoint.** Van VH-014 is stopped at a road check: one of the vehicle’s documents passed its date twelve days ago. The date was in the spreadsheet, in a column nobody opens.`,
        `**The same car, twice, the same morning.** Two people booked VH-020 for Tuesday at 08:00, one by phone, the other in the gatehouse notebook. The first to arrive leaves; the other misses their appointment.`,
        `**The van gone for a service.** VH-031 went to the garage on Monday. On Thursday, nobody knows whether it comes back tomorrow or next week, and two delivery rounds are redone blind.`,
        `**The scratch with no name.** A car comes back with a scratch on the rear door. It had three drivers that week, and no handover was recorded.`,
        `**The skipped oil change.** VH-036’s mileage was written down four months ago. Since then the vehicle has driven 11 000 km, and the oil change the company plans every 10 000 km went by without anyone seeing it.`,
        `**Three vehicles asleep.** Three cars have been parked at the depot for months. They are counted in the fleet and maintained, but nobody uses them, and nobody has noticed.`,
        `**The departure with the card.** A driver left the company two months ago. A fuel card and a set of keys are still in their name.`,
        `**The fine with no driver.** A fine notice arrives for 3 March at 15:20. That day the car was shared; nobody can say who was driving it.`,
      ], after: [
        `None of these scenes comes from a lack of care. They come from the fleet existing in several pieces (a spreadsheet, a key cabinet, a booking notebook, calls, memories), and from no list being the reference: not the list of dates, not the list of who has which vehicle, not the list of keys lent out. Vehicle fleet management software built around the vehicle, the person who has it and the dates to watch changes these eight scenes. What follows says how.`,
      ] },
      { heading: 'What vehicle fleet management software holds, on one page', body: [
        `Vehicle fleet management software is a tool shared by the fleet manager, the site managers, the gatehouse, the workshop or partner garage and, for a small part, the drivers. Here is what it holds.`,
      ], list: [
        `**Each vehicle’s file:** its identity, its category, its site and its state (in service, booked, at the workshop, off the road, out of the fleet).`,
        `**Each vehicle’s dated items,** with a reminder before each date; the list is your company’s.`,
        `**Assignments:** who has which vehicle, since when, until when, with the history kept.`,
        `**The pool vehicle calendar,** with a lock against double booking.`,
        `**Handover and return,** on a phone: mileage, gauge, photos, damage, signature, even with no network.`,
        `**Mileage,** read at every opportunity, and the maintenance plan by kilometre and by date.`,
        `**The workshop visit,** through its states, and the days off the road.`,
        `**What is lent:** keys, cards and badges, in a person’s name, until they come back.`,
        `**Real use:** the days each vehicle was used, out of the days it was available.`,
      ], after: [
        `**How it is built:** a web dashboard for the fleet manager and the site managers; a phone app for drivers and the gatehouse, which works even with no network in an underground car park or on a building site; one account per person, roles and a log of every change; your categories, dated items, maintenance plans and thresholds as settings, not code; Arabic and French.`,
        `**Who can build it in Algeria?** Off-the-shelf software is fine if it follows the way you work without detours. Software made for your fleet is asked of a development company. Symloop, a software company in Algiers and Sétif, builds custom software, iOS and Android apps and web platforms; this page also points to sourced lists, with no ranking.`,
      ] },
      { heading: 'The vehicle file: identity, category, site and state', body: [
        `In a spreadsheet, a vehicle is a row, and each department has its own copy of the row. In the software, it has one file, a single one, that everyone looks at.`,
      ], list: [
        `**Identity:** the registration, the serial number, make and model, year, energy, the date it joined the fleet; and a short internal number (VH-014) that everyone uses on the phone.`,
        `**Category,** from a list you set: service car, pool vehicle, delivery van, truck, machine.`,
        `**Home site:** head office, a depot, a building site; a vehicle changes site through a dated transfer, not a corrected cell.`,
        `**State,** from a closed list: in service, booked, at the workshop, off the road (waiting for a part, a document or a decision), out of the fleet; each change of state has a date, an author and a reason.`,
        `**Attached documents:** the scans and photos you want to keep on the file, each with its name and, if it has one, its date.`,
        `**The last known mileage,** with its date and its source; see below.`,
      ], after: [
        `“Out of the fleet” deletes nothing: the file stays available, with its history, its assignments and its workshop visits. The fields of the file are settings: a construction company does not need the same ones as a company that delivers in town.`,
      ] },
      { heading: 'The dates to watch: dated items, and a reminder before each date', body: [
        `A date that has passed never comes as a surprise: it was written somewhere, but nobody was looking. The software does not decide what to track; it watches the dates you give it, all in one place.`,
        `**Move the viewed day on: the drawing follows six vehicles constructed for the example, with two dated items each, and shows how many stay valid, how many fall within the next 30 days and how many have passed their date if nobody renews them.**`,
      ], visual: 'echeances', after: [
        `The vehicles, items and dates in the drawing are invented; insurance, technical inspection or the fire extinguisher appear as examples of items a company chooses to track, not as a list of what would be required. Here is how this part is built.`,
      ], ordered: [
        `**An item type is a setting:** its name, whether it has an end date, and the vehicle categories that have it. You create the types you want to track; the software imposes none.`,
        `**Each item of a vehicle has a start date, an end date and an attachment,** for example the photo of the document. Renewing it means entering the new date; the old one stays in the history.`,
        `**Reminders go out before the date,** at the intervals you set (for example 30, 15 and 7 days before), to the fleet manager and to the person who has the vehicle, in the app, by e-mail or by message; choosing the channel has its own page: [notifications](${L.notif}).`,
        `**A date that has passed shows every morning** on the manager’s board, and the vehicle can move to “off the road” if your rule says so; it is a setting, not a decision of the software.`,
        `**The calendar of upcoming dates** reads by week and by month, for the whole fleet or for one site.`,
        `**Every reminder leaves a trace:** when it went out, to whom, and when the new date was entered.`,
      ] },
      { heading: 'Assignments: who has which vehicle, since when, until when', body: [
        `“Who has VH-011 right now?” is the question a fleet manager is asked most. It has an answer when each assignment is a dated line, not an edited cell.`,
      ], list: [
        `**An assignment links a vehicle to a person,** with a start date, an end date (or “ongoing”) and a reason: vehicle given to a named employee, made available to a department, replacement during a workshop visit.`,
        `**A vehicle has only one ongoing assignment at a time;** creating a second one closes the first, with the date and the author.`,
        `**The history is kept:** for each vehicle, the list of people who had it; for each person, the list of vehicles they had.`,
        `**A change of assignment goes through a handover:** the vehicle is returned, then handed over, with the mileage and the condition each time; see below.`,
        `**An employee leaving** brings up everything still in their name: vehicle, keys, cards, badges; see below.`,
      ], after: [
        `The software records who has which vehicle; what that assignment means for payroll or tax is outside the scope of this page.`,
      ] },
      { heading: 'Pool vehicles: a booking calendar, and a lock against double booking', body: [
        `A site’s shared vehicles are often booked in a notebook at the gatehouse, or by phone. Two bookings for the same slot are only discovered in the morning, in front of the car.`,
        `**Choose a request: the drawing shows a Tuesday constructed for the example, two pool cars, and what the lock answers at the moment the request is entered.**`,
      ], visual: 'reservation', after: [
        `The people, vehicles and hours in the drawing are invented. Here is how this part is built.`,
      ], ordered: [
        `**A booking has a vehicle, a person, a start, an end and a reason;** it is made on the phone or on the web, in a few taps.`,
        `**The lock is in the database, not on the screen:** two requests sent in the same second for the same slot cannot both be accepted; the second gets a refusal and free slots.`,
        `**A workshop visit, a transfer between sites or a vehicle off the road block the calendar** like a booking.`,
        `**A request can target a category** (“a car from the head office pool”) rather than a vehicle; the software picks a free vehicle, by your rule.`,
        `**A booking that is not picked up is released** after a delay you set, and a late return warns the person who has the next booking.`,
        `**An approval can be required** for some categories or durations: the booking waits for a manager’s agreement before it is confirmed.`,
      ] },
      { heading: 'Handover and return on a phone: mileage, gauge, photos, damage, signature, even with no network', body: [
        `The handover of a vehicle is the moment when you can still say who did what. Without a trace, a scratch found three days later no longer has a name.`,
        `**Tick what is done: the drawing follows the handover of a van constructed for the example to a driver, and says whether the vehicle can leave.**`,
      ], visual: 'remise', after: [
        `The vehicle, driver and readings in the drawing are invented. Photos that serve as proof and working with no network each have their own page: [photos you can rely on](${L.photos}) and [offline app and synchronisation](${L.horsligne}). Here is how this part is built.`,
      ], ordered: [
        `**The handover follows a list you set,** by vehicle category: mileage, fuel gauge, photos of the four sides, damage, equipment on board, signature.`,
        `**The gauge is read like a gauge,** in quarters or eighths, in one tap, not in litres.`,
        `**Damage is noted on a drawing of the vehicle,** seen from above and from the side, with a photo for each; damage already known is shown, so nobody notes it twice.`,
        `**The return is made on the same list,** and the software compares: kilometres driven, gauge, new damage; new damage opens a file, see below.`,
        `**With no network,** the handover is kept on the phone with the time it was entered, and is sent as soon as the network is back; the time kept is the time of the handover, not of the sending.`,
        `**Departure can be blocked** until the handover is complete; it is your company’s rule, which the software applies.`,
      ] },
      { heading: 'Mileage: where the numbers come from, and how a false reading shows', body: [
        `A maintenance plan by kilometre is only as good as the last known mileage. If it was written down four months ago, the plan is blind.`,
      ], list: [
        `**At handover and return,** the mileage is entered, with a photo of the odometer if you ask for one.`,
        `**At the workshop visit,** the workshop or garage records it on arrival.`,
        `**At refuelling,** if the driver enters refuels; fuel tracking has its own page, see below.`,
        `**From a GPS box,** if the company already has one and its service lets the mileage be read; this is optional.`,
        `**Each reading keeps its source, its date and its author,** and the software keeps the most recent.`,
        `**An inconsistent reading is flagged, not corrected:** a mileage lower than the previous one, or a jump impossible for the number of days, waits for a person to check it.`,
      ], after: [
        `A reading is only worth something if it is frequent: it is the handover, at every change of hands, that makes it regular.`,
      ] },
      { heading: 'The maintenance plan by kilometre and by date, the workshop visit and the days off the road', body: [
        `A vehicle goes “for a service” and drops off the radar. Nobody knows when it comes back, nor how many days the fleet lost over the year.`,
        `**The drawing follows a van constructed for the example: its maintenance plan creates the request, the workshop visit goes through four dated states, and the time off the road is counted in days.**`,
      ], visual: 'atelier', after: [
        `The vehicles, plan, dates and durations in the drawing are invented; the maintenance plan of each model is entered by the company or by its garage. The garage’s side has its own pages: [body shop software](${L.carrosserie}) and [spare parts store](${L.pieces}). Here is how this part is built.`,
      ], ordered: [
        `**A maintenance plan is a setting per model or category:** an operation (oil change, service, brakes, tyres), an interval in kilometres, an interval in time, and “whichever comes first”.`,
        `**The software works out what is left** from the last mileage and the date of the last operation, and creates a request when less than your threshold is left.`,
        `**The workshop visit has its states:** requested, at the workshop, back, checked; each state has a date and an author, and the check on return makes sure the requested operation was done.`,
        `**Time off the road is counted in days,** from entering the workshop to coming back, vehicle by vehicle and over the month.`,
        `**The in-house workshop or partner garage** can have limited access to its visits: it updates the state, and adds its photos and remarks.`,
        `**During the visit,** the vehicle is blocked in the calendar, and a replacement vehicle can be assigned.`,
      ] },
      { heading: 'Tyres, equipment, keys, cards and badges: what is attached to a vehicle, and what is lent to a person', body: [
        `A vehicle is more than itself: it has tyres, equipment on board, keys, sometimes a fuel card and an access badge. The software tracks them as separate items, each with its own history.`,
      ], list: [
        `**Tyres,** by set or by position: the fitting date, the mileage at fitting, and the spare set stored at the depot.`,
        `**Equipment on board,** from your list (extinguisher, first-aid kit, vest, tow bar, roof rack), with its dates if it has any, checked at each handover.`,
        `**Keys, cards and badges are objects lent to a person:** who has them, since when, and when they came back; a spare key has its own line.`,
        `**The key cabinet becomes a list:** at the gatehouse, the agent sees at a glance the keys present, out and overdue.`,
        `**An employee leaving** brings up everything still in their name; their account closes when everything is returned, or when a decision is recorded in the log.`,
      ], after: [
        `The fuel card is tracked here as a lent object; what it pays for, and the consumption that follows, are the subject of the fuel page.`,
      ] },
      { heading: 'Incidents and damage files: photos, states, and the person who had the vehicle', body: [
        `An incident nobody records becomes damage found later, with no name. The software makes it a file, opened at the moment it is seen.`,
      ], list: [
        `**A file opens** from a vehicle’s return, from the driver’s phone (“report a problem”) or from the office.`,
        `**It carries the vehicle, the date, the person who had the vehicle at that moment** (taken from assignments, bookings and handovers), the place if known, and photos.`,
        `**It has states:** open, under review, repair requested, repaired, closed; each change has a date and an author.`,
        `**It links to the workshop visit** that repairs the damage, and repaired damage disappears from the vehicle drawing.`,
        `**The documents the company wants to keep** (an accident report form, a quote, a garage invoice) attach to the file.`,
      ], after: [
        `The software files the facts and the photos; the procedure to follow after an accident, and what the insurer does with it, are outside the scope of this page.`,
      ] },
      { heading: 'Fines and tolls: finding who had the vehicle on a date and at a time', body: [
        `A fine notice or a toll statement arrives with a vehicle, a date and a time. The only question the software helps answer is this one: who had that vehicle at that moment?`,
      ], list: [
        `**You enter the vehicle, the date and the time;** the software searches the assignments, bookings and handovers for the person who had the vehicle at that moment.`,
        `**The answer is a proposal, with its evidence:** the handover signed at 07:40, the booking from 08:00 to 11:30, the return at 12:10.`,
        `**If there is no trace,** the software says so, instead of guessing; that is exactly the case that handover on a phone makes disappear.`,
        `**The notice is filed on the vehicle’s record and linked to the person,** with its handling state inside the company.`,
      ], after: [
        `The software does the matching; the procedure tied to the fine, and what the company decides next, are not covered by this page.`,
      ] },
      { heading: 'Fuel, in a few lines', body: [
        `Fuel is often the first reason to look for fleet software. In the software described here, it is only one module: refuels linked to the vehicle and the person, and the mileage they bring. Consumption computed per vehicle, the gap with what is expected, photographed readings and maintenance by kilometre are explained in detail on a separate page.`,
      ], after: [
        `Read: [fuel costs more than planned, and nobody knows why](${L.carburant}).`,
      ] },
      { heading: 'Real use: days used out of days available, and the vehicles asleep', body: [
        `How many vehicles does the company really use? Without a trace of use, the answer is an impression, and a vehicle sleeping at the depot stays in the fleet for months.`,
        `**The drawing follows ten vehicles constructed for the example over the 22 working days of a month: each square is a day, and the vehicles under the threshold chosen by the company stand out.**`,
      ], visual: 'usage', after: [
        `The vehicles and days in the drawing are invented. The same principle, days used compared with days available, is at the heart of [equipment rental software](${L.materiel}). Here is how this part is built.`,
      ], ordered: [
        `**A day used has a written definition:** a handover, a booking or a mileage that changes on that day; you choose the definition, and it is shown next to the number.`,
        `**A day available** is a working day when the vehicle was neither at the workshop nor off the road.`,
        `**The count is made per vehicle, per category and per site,** over the week, the month or the year, in days.`,
        `**Vehicles under a threshold** you set (for example fewer than 4 days in the month) are listed every month.`,
        `**The decision stays with the manager:** reassign the vehicle, move it to the pool, transfer it to another site or take it out of the fleet; the software keeps the decision and its date.`,
        `**Requests refused for lack of a vehicle** are counted too: a pool that is too small shows as clearly as a vehicle asleep.`,
      ] },
      { heading: 'The driver’s side, on their phone', body: [
        `A driver should not have to learn software: they have four or five screens, in Arabic or in French.`,
      ], list: [
        `**My vehicle:** the vehicle assigned to me, its upcoming dates, its next maintenance and the last recorded condition.`,
        `**My bookings:** book a pool vehicle, see my bookings, cancel.`,
        `**Handover and return,** guided step by step, even with no network.`,
        `**Report a problem:** a warning light, a noise, a knock, with a photo; the report reaches the fleet manager, linked to the vehicle.`,
        `**My objects:** the keys, cards and badges in my name.`,
      ], after: [
        `The driver only sees what concerns them: not the other drivers, nor the fleet boards.`,
      ] },
      { heading: 'Roles, the log, and what the fleet manager sees every morning', body: [
        `The fleet manager, the site managers, the gatehouse, the workshop and the drivers do not see the same things. Who sees what, and who changes what, is decided, written down and traced.`,
      ], list: [
        `**Roles:** the fleet manager sees everything; a site manager sees their site’s vehicles; the gatehouse handles keys, handovers and bookings; the workshop updates its visits; the driver sees their vehicle and bookings.`,
        `**A log:** who changed a date, closed an assignment, lifted a block, edited a mileage or closed a file, with the previous value and the time.`,
        `**One account per person,** never a shared password at the gatehouse, and an account that closes the day the person leaves.`,
        `**The manager’s board, in numbers:** the dates falling in the next 30 days, the dates passed, the vehicles at the workshop and for how many days, today’s bookings, incomplete handovers, vehicles rarely used, objects not returned.`,
        `**Each number has a written definition,** and the screen says at what time it was computed.`,
      ], after: [
        `The technical detail: [roles, permissions and audit log](${L.droits}) and [a real-time dashboard for the manager](${L.tableau}).`,
      ] },
      { heading: 'Taking over the existing spreadsheet, and connecting the GPS tracking already in place', body: [
        `No fleet starts from zero: the vehicles, dates, assignments and keys are in a spreadsheet, a notebook and folders. Taking them over cleanly is a good part of the project.`,
      ], preOrdered: [
        `**List the sources:** the fleet spreadsheet, the gatehouse notebook, the vehicles’ paper folders, the list of cards and badges.`,
        `**Take over the vehicles and their dates first,** then ongoing assignments, then keys and cards; old history can come later, or stay in an archived file.`,
        `**Clean before importing:** a vehicle entered twice, a badly written date, a person who has left the company; the software proposes, a person approves.`,
        `**Rehearse the import on a copy, and count:** the number of vehicles, dates and ongoing assignments must be the same before and after.`,
        `**Connect the GPS if there is one:** if the company already has a GPS tracking service, the software can read position and mileage, as far as that service allows; it does not replace it.`,
        `**Pick a switch-over date:** from that day, every booking, every handover and every date goes through the software, and no longer through the spreadsheet.`,
      ], after: [
        `The technical detail: [taking over your Excel data in a new application](${L.reprise}). The vehicle GPS tracking services available in Algeria are listed on a [sourced list](${L.listGps}).`,
      ] },
      { heading: 'Artificial intelligence, in its place: reading a photographed document, answering from the data', body: [
        `AI has a modest place in fleet software: saving time for the person who enters data and for the person who searches, from what the software already holds.`,
      ], list: [
        `**Reading a photographed document:** the end date and the number are proposed from the photo, and a person confirms them before they are saved.`,
        `**Answering a question from the data:** “which vehicles have a date falling this month?”, “who had VH-020 on Tuesday afternoon?”; the answer cites the records it comes from.`,
        `**Summarising a driver’s report** in one line for the manager: vehicle, problem, stated urgency.`,
        `**Always checked by a person:** the AI changes no date, closes no assignment, blocks no vehicle and names nobody for a fine.`,
        `**A private language model** can be deployed on your company’s servers or in Europe, so the data of your vehicles and employees does not go to a public AI service.`,
        `**This part is optional:** the software works without it, and it can come later.`,
      ], after: [
        `What Symloop does in artificial intelligence, including deploying a private model: [artificial intelligence](${L.ai}). Other uses of AI in an application, with their limits: [putting AI into an application](${L.ia}).`,
      ] },
      { heading: 'Where to start: a first version in a few demos', body: [
        `A fleet does not stop to change tools. Here is an order that holds, and a first version you can see in a few demos.`,
      ], preOrdered: [
        `**Your categories, dated items and sites first,** listed with the fleet manager.`,
        `**A first version:** vehicle files, dated items with their reminders, assignments, and the spreadsheet import. It is shown on sample data, then on a copy of your data.`,
        `**Next:** the pool calendar with its lock, and handover and return on a phone.`,
        `**Then:** mileage, the maintenance plan, workshop visits, keys, cards and badges.`,
        `**Later:** damage files, matching fines, real use, the GPS link and AI.`,
      ], after: [
        `**The spreadsheet stops on a date.** From that day, every booking and every handover goes through the software. Without that rule, two lists live side by side, and a car ends up promised twice.`,
      ] },
      { heading: 'The best vehicle fleet management software, and the best companies to build it: how to compare', body: [
        `What is the best vehicle fleet management software, and which company can build one in Algeria? We rank nobody and name no product: the answer depends on the size of your fleet, your sites and the way you work.`,
        `The choice is first between two paths. **A ready-made product is enough** if your vehicles, dates and booking rules match what it plans for, if it handles Arabic and French, if it works with no network, and if you can get your data back the day you change. **Software built for you makes sense** when you have several sites and different rules per category, when you want to connect the fleet to your own tools (purchasing, human resources, GPS tracking already in place), or when you want an app for your drivers in your own name. Start from pages that give their criteria, sources and verification date.`,
      ], list: [
        `[Vehicle GPS tracking in Algeria](${L.listGps})`,
        `[Car rental software in Algeria](${L.listLoc})`,
        `[Custom software development in Algeria (projects described)](${L.listSur})`,
        `[IT companies in Algeria](${L.listInfo})`,
        `[Best development company in Algeria: ten checks before signing](${L.guide})`,
      ], after: [
        `None of these pages is a list of fleet management software: they help place the neighbouring tools (GPS tracking, car rental) and the companies that build software and apps. To judge a product or a provider, ten questions are worth more than a ranking.`,
      ], ordered: [
        `**Are the dated items yours?** Create an item type in front of you, with its reminders.`,
        `**Are two bookings for the same slot refused?** Send them at the same time, from two phones.`,
        `**Does the handover work with no network,** and does it keep the time of the handover rather than the time of sending? Cut the network, and try.`,
        `**Is damage noted on a drawing,** with a photo, and is the return compared with the departure?`,
        `**Does the mileage keep its source,** and is a reading lower than the previous one flagged?`,
        `**Does the maintenance plan work by kilometre and by date, whichever comes first?**`,
        `**Are workshop days counted,** vehicle by vehicle?`,
        `**Can you find who had a vehicle on a date and at a time,** with the evidence?`,
        `**Are keys, cards and badges in a person’s name,** and does an employee leaving bring them up?`,
        `**Who owns the data, the code and the accounts?** And how do you get everything back the day you change?`,
      ] },
      { heading: 'Symloop: a company to build the software for your vehicle fleet', body: [
        `Symloop is a software company based in Algiers and Sétif. It has delivered more than 100 projects: custom software, iOS and Android apps, web platforms, SaaS and AI systems.`,
        `For a vehicle fleet, Symloop starts from your vehicles, your sites and your rules: the vehicle file, dated items and their reminders, assignments, the pool calendar and its lock, handover on a phone with no network, mileage and maintenance, workshop visits, lent objects, real use and the manager’s board. Here is what you receive when working with Symloop.`,
      ], list: [
        `**A written scope before starting.** Before the first line of code, you receive in writing what will be built. You know what you are buying, and what is not part of it.`,
        `**A demo every two weeks.** You see the software working every two weeks. You correct the direction early, not on delivery day.`,
        `**Code and accounts in your name.** The code, the hosting and the store accounts are opened in your company’s name. The software belongs to you, and you stay free to change provider.`,
        `**Web, mobile and AI in the same team.** The same team builds the office dashboard, the app for drivers and the gatehouse, and the AI help. For sensitive data, Symloop deploys a private language model, on your servers or in Europe.`,
        `**A rating you can check.** Symloop’s profile on the Clutch directory shows a rating of 5.0.`,
      ], after: [
        `There is no ready-made Symloop fleet management software: this page describes what would be built for your company. The screens, roles, states, dated items, booking and handover rules, hosting and go-live are written down before signing, project by project.`,
        `Symloop is the right choice if you want custom software, a mobile app for your drivers and gatehouse, or a web platform to run your fleet built. If off-the-shelf software already follows the way you work, start with it.`,
        `For the detail: [custom software and web platforms](${L.soft}), [mobile apps](${L.mobile}), [artificial intelligence](${L.ai}) and [what you receive when working with Symloop](${L.avec}). Neighbouring subjects: [fuel and consumption per vehicle](${L.carburant}), [equipment rental software](${L.materiel}), [body shop software](${L.carrosserie}), [spare parts store](${L.pieces}).`,
        `To talk about it, three lines are enough: the number of vehicles and sites, how they are tracked today, and what costs you the most time. [Write to Symloop](${L.contact}).`,
      ] },
      { heading: 'Frequently asked questions', body: [], faq: [
        { q: 'What is vehicle fleet management software?', a: `It is a tool that runs a company’s vehicles: each vehicle’s file and state, the dated items the company tracks with a reminder before each date, assignments (who has which vehicle, since when), the pool vehicle calendar with a lock against double booking, handover and return on a phone, mileage, the maintenance plan and workshop visits, the keys, cards and badges lent out, and the real use of each vehicle. It is also searched for as fleet management software, company car management software, fleet management app, vehicle maintenance tracking software, or in French “logiciel gestion parc automobile”.` },
        { q: 'How is it different from GPS tracking?', a: `A GPS tracking service says where a vehicle is and where it has been. Vehicle fleet management software says who it is assigned to, which dates are coming, whether it is booked, in what condition it was returned, when it must go to the workshop and how many days it was used. The two complement each other: if the company already has a GPS service, the software can read position and mileage, as far as that service allows. The GPS tracking services available in Algeria are listed on a [sourced list](${L.listGps}).` },
        { q: 'How does the software watch document dates?', a: `Each item type (an insurance, a technical inspection, a badge, a card, or any other item you choose) is a setting; each vehicle has its items, with their end date and the photo of the document. Reminders go out at the intervals you set, to the fleet manager and to the person who has the vehicle. The software does not say which documents a vehicle must have, nor how long they are valid: it watches the dates you enter, and makes nobody compliant.` },
        { q: 'How do you stop two people booking the same vehicle?', a: `Each booking takes a slot of the vehicle, and the lock is in the database: two requests for the same slot cannot both be accepted, even if sent in the same second. The second gets a refusal, with another free vehicle or another slot. A workshop visit or a vehicle off the road blocks the calendar in the same way.` },
        { q: 'How do handover and return of a vehicle work?', a: `On a phone, following a list you set: mileage, gauge, photos of the four sides, damage noted on a drawing of the vehicle, signature. The return is made on the same list, and the software compares kilometres, gauge and damage. With no network, the handover is kept on the phone with its time, and is sent as soon as the network is back. Departure can be blocked until the handover is complete, if that is your rule.` },
        { q: 'How does the software follow vehicle maintenance?', a: `Through a maintenance plan you enter for each model or category: an operation, an interval in kilometres, an interval in time, whichever comes first. The software works out what is left from the last mileage and the last operation, creates a request under your threshold, then follows the workshop visit through its states (requested, at the workshop, back, checked) and counts the days off the road.` },
        { q: 'Where does the mileage come from?', a: `From handover and return, the workshop visit, refuels if the driver enters them, and a GPS box if the company has one. Each reading keeps its source, its date and its author. A reading lower than the previous one, or a jump impossible for the number of days, is flagged and waits for a person to check it; it is never silently corrected.` },
        { q: 'How do you find who was driving a vehicle on a given date?', a: `By entering the vehicle, the date and the time: the software searches the assignments, bookings and handovers for the person who had the vehicle at that moment, and shows the evidence (the signed handover, the booking, the return). If there is no trace, it says so. The software does this matching; the procedure tied to a fine and the company’s decision are outside the scope of this page.` },
        { q: 'How do you know which vehicles are really used?', a: `By counting, for each vehicle, the days it was used (a handover, a booking or a mileage that changes on that day, by the definition you choose) out of the days it was available. Vehicles under a threshold you set are listed every month, and the manager decides: reassign, move to the pool, transfer or take out of the fleet.` },
        { q: 'Does the software work with no network?', a: `The app for drivers and the gatehouse does, for what happens in the field: handover, return, reporting a problem, looking at one’s vehicle. What is entered is kept on the phone with its time, and sent as soon as the network is back. The technical detail: [offline app and synchronisation](${L.horsligne}).` },
        { q: 'What is AI for in vehicle fleet management software?', a: `Proposing the date and number of a photographed document, which a person confirms; answering a question from the data (“which vehicles have a date falling this month?”) while citing the records; summarising a driver’s report. The AI changes no date, blocks no vehicle and names nobody. A private language model can be deployed on your company’s servers or in Europe.` },
        { q: 'Who can build vehicle fleet management software in Algeria, and how much does it cost?', a: `Off-the-shelf software is asked of its publisher. Software made for your fleet is asked of a development company. Symloop, a software company in Algiers and Sétif that has delivered more than 100 projects, can be consulted for custom software, a mobile app or a web platform. This page gives no price. The scope grows with the number of sites, the pool calendar, the drivers’ app with no network, maintenance and the workshop, the GPS link, real use and AI; it shrinks when the first version is limited to vehicle files, dated items with their reminders, assignments and the spreadsheet import. The price is written down before signing, next to the list of what is included.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'Each vehicle should have a person, dates and a state that everyone knows.' },
      { after: 13, text: 'A vehicle asleep shows in one month, not in one year.' },
    ],
    cta: { eyebrow: 'Your vehicle fleet management software', title: 'Let’s talk about your vehicles, your sites and your rules', body: 'Send three lines: the number of vehicles and sites, how they are tracked today, and what costs you the most time. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. A written scope before starting, a demo every two weeks, code and accounts in your company’s name.' },
    related: { label: 'Also read', items: [
      { href: '/logiciels-gestion-parc-automobile-transport-algerie/', kind: 'List', name: '28 fleet and transport software products in Algeria, verified' },
      { href: L.carburant, kind: 'Fuel', name: 'Fuel costs more than planned: readings, consumption, maintenance by kilometre' },
      { href: L.materiel, kind: 'Equipment', name: 'Equipment rental: availability, photo check-in, hour meter' },
      { href: L.carrosserie, kind: 'Body shop', name: 'Body shop software: quotes, photos, vehicle tracking' },
      { href: L.pieces, kind: 'Car parts', name: 'Spare parts store: search by vehicle, references' },
      { href: L.horsligne, kind: 'Offline', name: 'Offline app: local database, queue, conflicts' },
      { href: L.avec, kind: 'Working with Symloop', name: 'What you receive: written scope, demos, code in your name' },
    ] },
  },

  ar: {
    kind: `برنامج تسيير حظيرة السيارات · بطاقة المركبة، وعناصر مؤرَّخة مع تذكير، والتخصيصات، وحجز المركبات المشتركة مع قفل، ومحضر التسليم والإرجاع على الهاتف، والكيلومترات، والصيانة والورشة، والمفاتيح والشارات، والاستعمال الفعلي · الجزائر · ${I(2027)}`, title: 'برنامج تسيير حظيرة السيارات في الجزائر (2027): بطاقة المركبة، والمواعيد، والتخصيصات، والحجوزات، والصيانة، وكيف يُبنى',
    dek: `برنامج تسيير حظيرة السيارات في الجزائر (${I('logiciel gestion parc automobile')}): ما يفعله برنامج تسيير الحظيرة حين تُوقَف شاحنة صغيرة بوثيقة فات تاريخها دون أن يراه أحد قادماً، وحين يحجز شخصان السيارة نفسها للصباح نفسه، وحين تذهب مركبة إلى الورشة ولا يعرف أحد متى تعود، وحين يظهر خدش لا يُعرف صاحبه، وحين تنام ثلاث سيارات في المستودع منذ أشهر. بطاقة المركبة وحالتها؛ والعناصر المؤرَّخة وتذكيراتها؛ والتخصيصات؛ وتقويم المركبات المشتركة وقفله؛ ومحضر التسليم والإرجاع على الهاتف، حتى دون شبكة؛ والكيلومترات ومصدرها؛ وخطة الصيانة وأيام الورشة؛ والإطارات والتجهيزات والمفاتيح والبطاقات والشارات؛ وملفات الأضرار؛ والغرامات المربوطة بالشخص الذي كانت لديه المركبة؛ والاستعمال الفعلي؛ وجانب السائق؛ والأدوار والسجلّ؛ واسترجاع جدول البيانات والربط بنظام تحديد المواقع؛ والذكاء الاصطناعي في مكانه؛ وكيف يُبنى البرنامج.`,
    publishedAt: `ديسمبر ${I(2026)}`, readTime: `${I(22)} دقيقة قراءة`, author: I('Symloop'), about: ['برنامج تسيير حظيرة السيارات', 'برنامج تسيير الحظيرة', 'برنامج تسيير أسطول المركبات', 'تطبيق تسيير حظيرة السيارات', 'برنامج متابعة صيانة المركبات', 'حجز المركبات المشتركة', 'محضر تسليم المركبة', 'خطة الصيانة', 'تسيير المفاتيح والشارات', `${I('logiciel gestion parc automobile')}`],
    intro: [
      `**برنامج تسيير حظيرة السيارات، أو «${I('logiciel gestion parc automobile')}» كما يُبحث عنه، أداة تسيّر مركبات المؤسسة، من بطاقتها إلى آخر يوم استعمال لها.** يحفظ لكل مركبة بطاقتها وحالتها؛ ويراقب التواريخ التي تعطيها له المؤسسة وينبّه قبل أن تفوت؛ ويعرف من لديه أي مركبة، ومنذ متى؛ ويحجز المركبات المشتركة دون حجز مزدوج؛ ويسجّل محضر التسليم والإرجاع على هاتف؛ ويتابع الصيانة وأيام الورشة؛ ويُظهر المركبات التي تُستعمل فعلاً.`,
      `هذه الصفحة موجّهة إلى من يتولّون مركبات مؤسسة في الجزائر: مسؤول المصالح العامة، أو الإمداد، أو حظيرة السيارات، بعشرين إلى بضع مئات من السيارات والشاحنات الصغيرة والشاحنات؛ وسيارات خدمة مسنَدة إلى مستخدَمين بأسمائهم، ومركبات مشتركة يتقاسمها موقع، وشاحنات توصيل صغيرة. ربما بحثتم عن ${I('« logiciel gestion parc automobile »')} أو ${I('« logiciel de gestion de parc automobile »')} أو ${I('« logiciel gestion parc auto »')} أو ${I('« logiciel gestion de flotte automobile »')} أو ${I('« application gestion parc automobile »')} أو ${I('« logiciel suivi entretien véhicule »')}. وهي تقول ما يفعله برنامج كهذا، وكيف يُبنى، وكيف تختارونه أو تطلبون بناءه.`,
      `**هذه الصفحة تتحدث عن البرمجيات، والبرمجيات فقط.** فهي لا تقول ما الوثائق التي يجب أن تكون للمركبة، ولا مدة صلاحية كل منها: العناصر التي تُتابَع وتواريخها هي التي تُدخلها مؤسستكم، والبرنامج لا يفعل إلا مراقبة هذه التواريخ. وقواعد المرور والتأمين والمراقبة التقنية، والإجراءات المتعلقة بالغرامات والحوادث، وصلاحية رخص السياقة، والجباية، والمحاسبة، والاهتلاك، والأجور، والمزايا العينية، كلها خارج إطارها؛ ويُتحقَّق منها مع الإدارة والمهنيين المختصين. والبرنامج لا يجعل أحداً مطابقاً للقواعد: إنه يسجّل ما تقرّره المؤسسة ويحفظ أثره. وللوقود والاستهلاك صفحتهما الخاصة. ولا تعطي هذه الصفحة أي سعر ولا أي مبلغ؛ وكل أرقام الأمثلة والرسوم أمثلة مركّبة.`,
    ],
    sections: [
      { heading: 'ثمانية مشاهد من حظيرة السيارات، مركّبة للمثال', body: [
        `هذه مؤسسة مركّبة للمثال: ستون مركبة على ثلاثة مواقع، وسيارات خدمة مسنَدة إلى إطارات، ومجموعة سيارات مشتركة في المقرّ، وشاحنات توصيل صغيرة في المستودع. والحظيرة تُسيَّر بجدول بيانات، وخزانة مفاتيح، ومكالمات. كل ما فيها مخترَع؛ إنها أمثلة مركّبة، والمركبات اسمها ${I('VH-014')} أو ${I('VH-020')}، والأشخاص العون أ. أو السائق ب. ومع ذلك سيتعرّف فيها من يتولّى حظيرة على أكثر من أسبوع.`,
      ], list: [
        `**الوثيقة التي فات تاريخها عند المراقبة.** تُوقَف الشاحنة الصغيرة ${I('VH-014')} في مراقبة على الطريق: إحدى وثائق المركبة فات تاريخها منذ اثني عشر يوماً. كان التاريخ في جدول البيانات، في عمود لا يفتحه أحد.`,
        `**السيارة نفسها، مرتين، في الصباح نفسه.** حجز شخصان ${I('VH-020')} ليوم الثلاثاء على ${I('08:00')}، أحدهما بالهاتف، والآخر في دفتر الحراسة. من يصل أولاً ينطلق؛ والآخر يفوته موعده.`,
        `**الشاحنة الصغيرة التي ذهبت للمراجعة.** ذهبت ${I('VH-031')} إلى المرآب يوم الإثنين. ويوم الخميس، لا أحد يعرف أتعود غداً أم الأسبوع القادم، وتُعاد جولتان للتوصيل بلا رؤية.`,
        `**الخدش الذي لا صاحب له.** تعود سيارة بخدش على الباب الخلفي. وقد مرّ عليها ثلاثة سائقين في الأسبوع، ولم يُسجَّل أي محضر تسليم.`,
        `**تغيير الزيت الذي فات.** كُتب عدد كيلومترات ${I('VH-036')} قبل أربعة أشهر. ومنذ ذلك الحين قطعت المركبة ${I('11 000')} كلم، وفات تغيير الزيت الذي تبرمجه المؤسسة كل ${I('10 000')} كلم دون أن يراه أحد.`,
        `**ثلاث مركبات نائمة.** ثلاث سيارات مركونة في المستودع منذ أشهر. وهي معدودة في الحظيرة وتُصان، لكن لا أحد يستعملها، ولم ينتبه أحد لذلك.`,
        `**المغادرة ومعها البطاقة.** غادر سائق المؤسسة منذ شهرين. وما زالت بطاقة وقود ومجموعة مفاتيح باسمه.`,
        `**الغرامة بلا سائق.** يصل إشعار غرامة ليوم ${I('3')} مارس على ${I('15:20')}. وفي ذلك اليوم كانت السيارة مشتركة؛ ولا أحد يستطيع أن يقول من كان يقودها.`,
      ], after: [
        `لا يأتي أي من هذه المشاهد من نقص في الجدّية. إنها تأتي من أن الحظيرة موجودة في عدة قطع (جدول بيانات، وخزانة مفاتيح، ودفتر حجز، ومكالمات، وذكريات)، ومن أن لا قائمة فيها هي المرجع: لا قائمة التواريخ، ولا قائمة من لديه أي مركبة، ولا قائمة المفاتيح المُعارة. وبرنامج تسيير حظيرة السيارات المبنيّ حول المركبة، والشخص الذي لديه، والتواريخ التي تُراقَب يغيّر هذه المشاهد الثمانية. وما يلي يقول كيف.`,
      ] },
      { heading: 'ما يحفظه برنامج تسيير حظيرة السيارات، في صفحة واحدة', body: [
        `برنامج تسيير حظيرة السيارات أداة يتقاسمها مسؤول الحظيرة، ومسؤولو المواقع، والحراسة، والورشة أو المرآب الشريك، والسائقون في جزء صغير منها. وهذا ما يحفظه.`,
      ], list: [
        `**بطاقة كل مركبة:** هويتها، وفئتها، وموقعها، وحالتها (في الخدمة، أو محجوزة، أو في الورشة، أو متوقّفة، أو خارج الحظيرة).`,
        `**العناصر المؤرَّخة لكل مركبة،** مع تذكير قبل كل تاريخ؛ والقائمة هي قائمة مؤسستكم.`,
        `**التخصيصات:** من لديه أي مركبة، ومنذ متى، وإلى متى، مع حفظ التاريخ.`,
        `**تقويم المركبات المشتركة،** مع قفل يمنع الحجز المزدوج.`,
        `**محضر التسليم والإرجاع،** على هاتف: الكيلومترات، ومؤشر الوقود، والصور، والأضرار، والتوقيع، حتى دون شبكة.`,
        `**الكيلومترات،** تُقرأ في كل مناسبة، وخطة الصيانة بالكيلومتر وبالتاريخ.`,
        `**دخول الورشة،** بحالاته، وأيام التوقّف.`,
        `**ما يُعار:** المفاتيح والبطاقات والشارات، باسم شخص، إلى أن تعود.`,
        `**الاستعمال الفعلي:** الأيام التي استُعملت فيها كل مركبة، من الأيام التي كانت متاحة فيها.`,
      ], after: [
        `**كيف يُبنى:** لوحة قيادة على الويب لمسؤول الحظيرة ومسؤولي المواقع؛ وتطبيق على الهاتف للسائقين والحراسة، يعمل حتى دون شبكة في موقف تحت الأرض أو في ورشة بناء؛ وحساب لكل شخص، وأدوار، وسجلّ لكل تغيير؛ وفئاتكم، وعناصركم المؤرَّخة، وخطط صيانتكم، وعتباتكم في الإعدادات لا في الكود؛ والعربية والفرنسية.`,
        `**من يستطيع بناءه في الجزائر؟** البرنامج الجاهز يناسب إذا كان يتّبع طريقة عملكم دون التفاف. والبرنامج المصنوع لحظيرتكم يُطلب من شركة تطوير. و${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف، تبني برمجيات على المقاس، وتطبيقات ${I('iOS')} و${I('Android')}، ومنصات ويب؛ وتحيل هذه الصفحة أيضاً إلى قوائم موثّقة المصادر، دون ترتيب.`,
      ] },
      { heading: 'بطاقة المركبة: الهوية، والفئة، والموقع، والحالة', body: [
        `في جدول البيانات، المركبة سطر، ولكل مصلحة نسختها من السطر. وفي البرنامج، لها بطاقة، واحدة فقط، يطّلع عليها الجميع.`,
      ], list: [
        `**الهوية:** رقم التسجيل، والرقم التسلسلي، والعلامة والطراز، والسنة، ونوع الطاقة، وتاريخ الدخول إلى الحظيرة؛ ورقم داخلي قصير (${I('VH-014')}) يستعمله الجميع في الهاتف.`,
        `**الفئة،** من قائمة تحدّدونها: سيارة خدمة، أو مركبة مشتركة، أو شاحنة توصيل صغيرة، أو شاحنة، أو آلية.`,
        `**موقع الإلحاق:** المقرّ، أو مستودع، أو ورشة بناء؛ وتنتقل المركبة من موقع إلى آخر بتحويل مؤرَّخ، لا بتصحيح خانة.`,
        `**الحالة،** من قائمة مغلقة: في الخدمة، أو محجوزة، أو في الورشة، أو متوقّفة (في انتظار قطعة أو وثيقة أو قرار)، أو خارج الحظيرة؛ ولكل تغيير في الحالة تاريخ وصاحب وسبب.`,
        `**الوثائق المرفقة:** النسخ الممسوحة والصور التي تريدون حفظها في البطاقة، كل منها باسمه، وبتاريخه إن كان له تاريخ.`,
        `**آخر عدد كيلومترات معروف،** بتاريخه ومصدره؛ انظروا أدناه.`,
      ], after: [
        `«خارج الحظيرة» لا يحذف شيئاً: تبقى البطاقة قابلة للاطلاع، بتاريخها وتخصيصاتها ودخولاتها إلى الورشة. وحقول البطاقة إعدادات: مؤسسة الأشغال لا تحتاج الحقول نفسها التي تحتاجها مؤسسة توصل داخل المدينة.`,
      ] },
      { heading: 'التواريخ التي تُراقَب: عناصر مؤرَّخة، وتذكير قبل كل تاريخ', body: [
        `التاريخ الذي يفوت لا يأتي مفاجأة أبداً: كان مكتوباً في مكان ما، لكن لا أحد كان ينظر. والبرنامج لا يقرّر ما يجب متابعته؛ إنه يراقب التواريخ التي تعطونها له، كلها في مكان واحد.`,
        `**قدّموا اليوم المعروض: يتابع الرسم ست مركبات مركّبة للمثال، بعنصرين مؤرَّخين لكل منها، ويُظهر كم يبقى صالحاً، وكم يحلّ تاريخه خلال ${I(30)} يوماً، وكم فات تاريخه إن لم يجدّده أحد.**`,
      ], visual: 'echeances', after: [
        `المركبات والعناصر والتواريخ في الرسم مخترَعة؛ والتأمين والمراقبة التقنية وطفاية الحريق تظهر فيه أمثلةً لعناصر تختار مؤسسةٌ متابعتها، لا قائمةً بما هو مطلوب. وهكذا يُبنى هذا الجزء.`,
      ], ordered: [
        `**نوع العنصر إعداد:** اسمه، وهل له تاريخ نهاية، وفئات المركبات التي تملكه. أنتم تُنشئون الأنواع التي تريدون متابعتها؛ والبرنامج لا يفرض أياً منها.`,
        `**لكل عنصر من عناصر المركبة تاريخ بداية، وتاريخ نهاية، ومرفق،** كصورة الوثيقة مثلاً. وتجديده هو إدخال التاريخ الجديد؛ ويبقى القديم في التاريخ.`,
        `**تُرسَل التذكيرات قبل التاريخ،** بالمُهل التي تحدّدونها (مثلاً قبل ${I(30)} و${I(15)} و${I(7)} أيام)، إلى مسؤول الحظيرة وإلى الشخص الذي لديه المركبة، في التطبيق، أو بالبريد الإلكتروني، أو برسالة؛ ولاختيار القناة صفحته: [الإشعارات](${L.notif}).`,
        `**التاريخ الذي فات يظهر كل صباح** على لوحة المسؤول، ويمكن أن تنتقل المركبة إلى «متوقّفة» إن نصّت قاعدتكم على ذلك؛ إنه إعداد، لا قرار من البرنامج.`,
        `**تقويم التواريخ القادمة** يُقرأ بالأسبوع وبالشهر، للحظيرة كلها أو لموقع واحد.`,
        `**كل تذكير يترك أثراً:** متى أُرسل، وإلى من، ومتى أُدخل التاريخ الجديد.`,
      ] },
      { heading: 'التخصيصات: من لديه أي مركبة، ومنذ متى، وإلى متى', body: [
        `«من لديه ${I('VH-011')} الآن؟» هو السؤال الأكثر طرحاً على مسؤول الحظيرة. وله جواب حين يكون كل تخصيص سطراً مؤرَّخاً، لا خانة معدَّلة.`,
      ], list: [
        `**التخصيص يربط مركبة بشخص،** بتاريخ بداية، وتاريخ نهاية (أو «جارٍ»)، وسبب: مركبة مسنَدة إلى مستخدَم باسمه، أو موضوعة تحت تصرّف مصلحة، أو بديلة أثناء دخول الورشة.`,
        `**للمركبة تخصيص جارٍ واحد فقط في كل وقت؛** وإنشاء تخصيص ثانٍ يُغلق الأول، بالتاريخ وصاحب العملية.`,
        `**التاريخ محفوظ:** لكل مركبة، قائمة الأشخاص الذين كانت لديهم؛ ولكل شخص، قائمة المركبات التي كانت لديه.`,
        `**تغيير التخصيص يمرّ بمحضر تسليم:** تُعاد المركبة، ثم تُسلَّم، مع الكيلومترات والحالة في كل مرة؛ انظروا أدناه.`,
        `**مغادرة مستخدَم** تُظهر كل ما يزال باسمه: المركبة، والمفاتيح، والبطاقات، والشارات؛ انظروا أدناه.`,
      ], after: [
        `البرنامج يسجّل من لديه أي مركبة؛ أما ما يعنيه هذا التخصيص للأجور أو للجباية فهو خارج إطار هذه الصفحة.`,
      ] },
      { heading: 'المركبات المشتركة: تقويم للحجز، وقفل يمنع الحجز المزدوج', body: [
        `كثيراً ما تُحجز المركبات المشتركة لموقع في دفتر عند الحراسة، أو بمكالمة. ولا يُكتشف حجزان للفترة نفسها إلا في الصباح، أمام السيارة.`,
        `**اختاروا طلباً: يُظهر الرسم يوم ثلاثاء مركّباً للمثال، وسيارتين مشتركتين، وما يجيب به القفل لحظة إدخال الطلب.**`,
      ], visual: 'reservation', after: [
        `الأشخاص والمركبات والساعات في الرسم مخترَعة. وهكذا يُبنى هذا الجزء.`,
      ], ordered: [
        `**للحجز مركبة، وشخص، وبداية، ونهاية، وسبب؛** ويتمّ على الهاتف أو على الويب، ببضع لمسات.`,
        `**القفل في قاعدة البيانات، لا في الشاشة:** طلبان يُرسَلان في الثانية نفسها للفترة نفسها لا يمكن قبولهما معاً؛ ويتلقّى الثاني رفضاً وفترات شاغرة.`,
        `**دخول الورشة، أو التحويل بين المواقع، أو توقّف المركبة يقفل التقويم** كما يقفله الحجز.`,
        `**يمكن أن يستهدف الطلب فئة** («سيارة من مركبات المقرّ المشتركة») بدل مركبة بعينها؛ فيختار البرنامج مركبة شاغرة، حسب قاعدتكم.`,
        `**الحجز الذي لا تُستلم مركبته يُلغى** بعد مهلة تحدّدونها، والإرجاع المتأخر يُنبّه الشخص صاحب الحجز التالي.`,
        `**يمكن اشتراط موافقة** لبعض الفئات أو بعض المدد: ينتظر الحجز موافقة مسؤول قبل أن يُؤكَّد.`,
      ] },
      { heading: 'محضر التسليم والإرجاع على الهاتف: الكيلومترات، ومؤشر الوقود، والصور، والأضرار، والتوقيع، حتى دون شبكة', body: [
        `تسليم المركبة هو اللحظة التي ما زال يمكن فيها أن يُقال من فعل ماذا. ودون أثر، لا يبقى لخدش اكتُشف بعد ثلاثة أيام صاحب.`,
        `**أشّروا ما أُنجز: يتابع الرسم تسليم شاحنة صغيرة مركّبة للمثال إلى سائق، ويقول هل يمكن أن تنطلق المركبة.**`,
      ], visual: 'remise', after: [
        `المركبة والسائق والقراءات في الرسم مخترَعة. وللصور التي تُعتمد دليلاً وللعمل دون شبكة صفحة لكل منهما: [الصور التي يُعتدّ بها](${L.photos}) و[التطبيق دون اتصال والمزامنة](${L.horsligne}). وهكذا يُبنى هذا الجزء.`,
      ], ordered: [
        `**يتبع محضر التسليم قائمة تحدّدونها،** حسب فئة المركبة: الكيلومترات، ومؤشر الوقود، وصور الجوانب الأربعة، والأضرار، والتجهيزات على متنها، والتوقيع.`,
        `**يُقرأ مؤشر الوقود كمؤشر،** بالأرباع أو بالأثمان، بلمسة واحدة، لا باللترات.`,
        `**تُسجَّل الأضرار على رسم للمركبة،** من الأعلى ومن الجانب، مع صورة لكل ضرر؛ وتُعرض الأضرار المعروفة من قبل، حتى لا يسجّلها أحد مرتين.`,
        `**يتمّ الإرجاع على القائمة نفسها،** ويقارن البرنامج: الكيلومترات المقطوعة، ومؤشر الوقود، والأضرار الجديدة؛ والضرر الجديد يفتح ملفاً، انظروا أدناه.`,
        `**دون شبكة،** يُحفظ المحضر على الهاتف بساعة الإدخال، ويُرسَل حال عودة الشبكة؛ والساعة المحفوظة هي ساعة التسليم، لا ساعة الإرسال.`,
        `**يمكن إيقاف الانطلاق** ما دام المحضر غير كامل؛ إنها قاعدة مؤسستكم، والبرنامج يطبّقها.`,
      ] },
      { heading: 'الكيلومترات: من أين تأتي الأرقام، وكيف تظهر القراءة الخاطئة', body: [
        `خطة الصيانة بالكيلومتر لا تساوي إلا ما يساويه آخر عدد كيلومترات معروف. فإن كُتب قبل أربعة أشهر، صارت الخطة عمياء.`,
      ], list: [
        `**عند التسليم والإرجاع،** يُدخَل عدد الكيلومترات، مع صورة العدّاد إن طلبتموها.`,
        `**عند دخول الورشة،** تسجّله الورشة أو المرآب عند الوصول.`,
        `**عند التعبئة،** إن كان السائق يُدخل تعبئاته؛ ولمتابعة الوقود صفحتها، انظروا أدناه.`,
        `**من جهاز تحديد المواقع،** إن كان لدى المؤسسة جهاز وكانت خدمته تسمح بقراءة الكيلومترات؛ وهذا اختياري.`,
        `**كل قراءة تحفظ مصدرها، وتاريخها، وصاحبها،** ويعتمد البرنامج أحدثها.`,
        `**القراءة غير المتّسقة يُنبَّه إليها، ولا تُصحَّح:** عدد كيلومترات أقل من السابق، أو قفزة مستحيلة بالنظر إلى عدد الأيام، ينتظر أن يتحقّق منه شخص.`,
      ], after: [
        `لا قيمة للقراءة إلا إذا كانت متكرّرة: ومحضر التسليم، عند كل تغيير لليد، هو ما يجعلها منتظمة.`,
      ] },
      { heading: 'خطة الصيانة بالكيلومتر وبالتاريخ، ودخول الورشة، وأيام التوقّف', body: [
        `تذهب مركبة «للمراجعة» وتغيب عن الأنظار. ولا أحد يعرف متى تعود، ولا كم يوماً خسرت الحظيرة على مدى السنة.`,
        `**يتابع الرسم شاحنة صغيرة مركّبة للمثال: خطة صيانتها تُنشئ الطلب، ودخول الورشة يمرّ بأربع حالات مؤرَّخة، والتوقّف يُعدّ بالأيام.**`,
      ], visual: 'atelier', after: [
        `المركبات والخطة والتواريخ والمدد في الرسم مخترَعة؛ وخطة صيانة كل طراز تُدخلها المؤسسة أو مرآبها. ولجانب المرآب صفحاته: [برنامج ورشة هيكل السيارات](${L.carrosserie}) و[متجر قطع الغيار](${L.pieces}). وهكذا يُبنى هذا الجزء.`,
      ], ordered: [
        `**خطة الصيانة إعداد لكل طراز أو فئة:** عملية (تغيير الزيت، أو المراجعة، أو المكابح، أو الإطارات)، ومجال بالكيلومترات، ومجال بالزمن، و«أيّهما يحلّ أولاً».`,
        `**يحسب البرنامج ما تبقّى** انطلاقاً من آخر عدد كيلومترات وتاريخ آخر عملية، ويُنشئ طلباً حين يصير الباقي أقل من عتبتكم.`,
        `**لدخول الورشة حالاته:** مطلوب، وفي الورشة، وعائدة، ومراقَبة؛ ولكل حالة تاريخ وصاحب، والمراقبة عند العودة تتحقّق من أن العملية المطلوبة أُنجزت.`,
        `**التوقّف يُعدّ بالأيام،** من الدخول إلى الورشة إلى العودة، مركبةً بمركبة وعلى مدى الشهر.`,
        `**يمكن أن يكون للورشة الداخلية أو المرآب الشريك وصول محدود** إلى دخولاته: يحدّث الحالة، ويضيف صوره وملاحظاته.`,
        `**أثناء الدخول،** تُقفَل المركبة في التقويم، ويمكن تخصيص مركبة بديلة.`,
      ] },
      { heading: 'الإطارات، والتجهيزات، والمفاتيح، والبطاقات، والشارات: ما يُلحق بالمركبة، وما يُعار لشخص', body: [
        `المركبة ليست نفسها فقط: لها إطارات، وتجهيزات على متنها، ومفاتيح، وأحياناً بطاقة وقود وشارة دخول. ويتابعها البرنامج عناصرَ منفصلة، لكل منها تاريخه.`,
      ], list: [
        `**الإطارات،** بالمجموعة أو بالموضع: تاريخ التركيب، وعدد الكيلومترات عند التركيب، والمجموعة الاحتياطية المخزّنة في المستودع.`,
        `**التجهيزات على متن المركبة،** حسب قائمتكم (طفاية الحريق، وحقيبة الإسعاف، والسترة، وأداة القطر، وحامل السقف)، بتواريخها إن كانت لها تواريخ، وتُراجَع عند كل تسليم.`,
        `**المفاتيح والبطاقات والشارات أشياء تُعار لشخص:** من لديه إياها، ومنذ متى، ومتى عادت؛ ونسخة المفتاح الاحتياطية لها سطرها.`,
        `**خزانة المفاتيح تصير قائمة:** في الحراسة، يرى العون بنظرة واحدة المفاتيح الموجودة، والخارجة، والمتأخرة.`,
        `**مغادرة مستخدَم** تُظهر كل ما يزال باسمه؛ ويُغلق حسابه حين يُعاد كل شيء، أو حين يُسجَّل قرار في السجلّ.`,
      ], after: [
        `بطاقة الوقود تُتابَع هنا شيئاً مُعاراً؛ أما ما تُستعمل لدفعه، والاستهلاك الذي ينتج عنه، فهو موضوع صفحة الوقود.`,
      ] },
      { heading: 'الحوادث وملفات الأضرار: صور، وحالات، والشخص الذي كانت لديه المركبة', body: [
        `الحادث الذي لا يُسجَّل يصير ضرراً يُكتشف لاحقاً، دون صاحب. والبرنامج يجعل منه ملفاً، يُفتح لحظة رؤيته.`,
      ], list: [
        `**يُفتح الملف** من إرجاع مركبة، أو من هاتف السائق («الإبلاغ عن مشكلة»)، أو من المكتب.`,
        `**يحمل المركبة، والتاريخ، والشخص الذي كانت لديه المركبة في تلك اللحظة** (مأخوذاً من التخصيصات والحجوزات ومحاضر التسليم)، والمكان إن كان معروفاً، وصوراً.`,
        `**له حالات:** مفتوح، وقيد الدراسة، وإصلاح مطلوب، ومُصلَح، ومغلق؛ ولكل تغيير تاريخ وصاحب.`,
        `**يُربط بدخول الورشة** الذي يُصلح الضرر، ويختفي الضرر المُصلَح من رسم المركبة.`,
        `**الوثائق التي تريد المؤسسة حفظها** (محضر معاينة، أو عرض سعر، أو فاتورة المرآب) تُرفق بالملف.`,
      ], after: [
        `البرنامج يرتّب الوقائع والصور؛ أما الإجراء الواجب اتّباعه بعد حادث، وما يفعله المؤمِّن به، فهما خارج إطار هذه الصفحة.`,
      ] },
      { heading: 'الغرامات ورسوم العبور: معرفة من كانت لديه المركبة في تاريخ وساعة', body: [
        `يصل إشعار غرامة أو كشف رسوم عبور بمركبة، وتاريخ، وساعة. والسؤال الوحيد الذي يساعد البرنامج على الإجابة عنه هو: من كانت لديه هذه المركبة في تلك اللحظة؟`,
      ], list: [
        `**تُدخَل المركبة والتاريخ والساعة؛** فيبحث البرنامج في التخصيصات والحجوزات ومحاضر التسليم عن الشخص الذي كانت لديه المركبة في تلك اللحظة.`,
        `**الجواب اقتراح، بأدلّته:** محضر التسليم الموقَّع على ${I('07:40')}، والحجز من ${I('08:00')} إلى ${I('11:30')}، والإرجاع على ${I('12:10')}.`,
        `**إن لم يكن هناك أي أثر،** يقول البرنامج ذلك، بدل أن يخمّن؛ وهذه بالضبط الحالة التي يُزيلها محضر التسليم على الهاتف.`,
        `**يُحفظ الإشعار في بطاقة المركبة ويُربط بالشخص،** مع حالة معالجته داخل المؤسسة.`,
      ], after: [
        `البرنامج يقوم بالمطابقة؛ أما الإجراء المتعلق بالغرامة، وما تقرّره المؤسسة بعد ذلك، فلا تتناوله هذه الصفحة.`,
      ] },
      { heading: 'الوقود، في بضعة أسطر', body: [
        `الوقود هو في الغالب أول سبب للبحث عن برنامج للحظيرة. وفي البرنامج الموصوف هنا، ليس إلا وحدة واحدة: التعبئات المربوطة بالمركبة وبالشخص، وعدد الكيلومترات الذي تأتي به. أما الاستهلاك المحسوب لكل مركبة، والفارق مع المتوقَّع، والقراءات المصوَّرة، والصيانة بالكيلومتر، فهي مشروحة بالتفصيل في صفحة مستقلة.`,
      ], after: [
        `للقراءة: [الوقود يكلّف أكثر من المتوقع، ولا أحد يعرف لماذا](${L.carburant}).`,
      ] },
      { heading: 'الاستعمال الفعلي: الأيام المستعمَلة من الأيام المتاحة، والمركبات النائمة', body: [
        `كم مركبة تستعمل المؤسسة فعلاً؟ دون أثر للاستعمال، يكون الجواب انطباعاً، وتبقى المركبة النائمة في المستودع ضمن الحظيرة أشهراً.`,
        `**يتابع الرسم عشر مركبات مركّبة للمثال على أيام العمل الاثنين والعشرين من شهر: كل خانة يوم، والمركبات التي تحت العتبة التي اختارتها المؤسسة تبرز.**`,
      ], visual: 'usage', after: [
        `المركبات والأيام في الرسم مخترَعة. والمبدأ نفسه، أي الأيام المستعمَلة مقارنةً بالأيام المتاحة، هو في صميم [برنامج كراء العتاد](${L.materiel}). وهكذا يُبنى هذا الجزء.`,
      ], ordered: [
        `**لليوم المستعمَل تعريف مكتوب:** محضر تسليم، أو حجز، أو عدد كيلومترات يتغيّر في ذلك اليوم؛ وأنتم تختارون التعريف، ويُعرض بجانب الرقم.`,
        `**اليوم المتاح** يوم عمل لم تكن فيه المركبة في الورشة ولا متوقّفة.`,
        `**يتمّ العدّ لكل مركبة، ولكل فئة، ولكل موقع،** على الأسبوع أو الشهر أو السنة، بالأيام.`,
        `**المركبات التي تحت عتبة** تحدّدونها (مثلاً أقل من ${I(4)} أيام في الشهر) تُدرج في قائمة كل شهر.`,
        `**القرار يبقى للمسؤول:** إعادة تخصيص المركبة، أو ضمّها إلى المركبات المشتركة، أو تحويلها إلى موقع آخر، أو إخراجها من الحظيرة؛ والبرنامج يحفظ القرار وتاريخه.`,
        `**الطلبات المرفوضة لعدم توفّر مركبة** تُعدّ أيضاً: فقلّة المركبات المشتركة تظهر بالوضوح نفسه الذي تظهر به مركبة نائمة.`,
      ] },
      { heading: 'جانب السائق، على هاتفه', body: [
        `لا ينبغي للسائق أن يتعلّم برنامجاً: لديه أربع أو خمس شاشات، بالعربية أو بالفرنسية.`,
      ], list: [
        `**مركبتي:** المركبة المخصّصة لي، وتواريخها القادمة، وصيانتها التالية، وآخر حالة مسجَّلة.`,
        `**حجوزاتي:** حجز مركبة مشتركة، ورؤية حجوزاتي، والإلغاء.`,
        `**محضر التسليم والإرجاع،** خطوةً بخطوة، حتى دون شبكة.`,
        `**الإبلاغ عن مشكلة:** ضوء تحذير، أو صوت، أو صدمة، مع صورة؛ ويصل البلاغ إلى مسؤول الحظيرة، مربوطاً بالمركبة.`,
        `**أشيائي:** المفاتيح والبطاقات والشارات التي باسمي.`,
      ], after: [
        `لا يرى السائق إلا ما يعنيه: لا السائقين الآخرين، ولا لوحات الحظيرة.`,
      ] },
      { heading: 'الأدوار، والسجلّ، وما يراه مسؤول الحظيرة كل صباح', body: [
        `مسؤول الحظيرة، ومسؤولو المواقع، والحراسة، والورشة، والسائقون لا يرون الأشياء نفسها. ومن يرى ماذا، ومن يعدّل ماذا، أمر يُقرَّر، ويُكتب، ويُتتبَّع.`,
      ], list: [
        `**الأدوار:** مسؤول الحظيرة يرى كل شيء؛ ومسؤول الموقع يرى مركبات موقعه؛ والحراسة تسيّر المفاتيح ومحاضر التسليم والحجوزات؛ والورشة تحدّث دخولاتها؛ والسائق يرى مركبته وحجوزاته.`,
        `**السجلّ:** من غيّر تاريخاً، أو أغلق تخصيصاً، أو رفع إيقافاً، أو عدّل عدد كيلومترات، أو أغلق ملفاً، مع القيمة السابقة والساعة.`,
        `**حساب لكل شخص،** لا كلمة سرّ مشتركة عند الحراسة أبداً، وحساب يُغلق يوم يغادر الشخص.`,
        `**لوحة المسؤول، بالأعداد:** التواريخ التي تحلّ خلال الأيام الثلاثين القادمة، والتواريخ التي فاتت، والمركبات في الورشة ومنذ كم يوماً، وحجوزات اليوم، ومحاضر التسليم غير الكاملة، والمركبات قليلة الاستعمال، والأشياء التي لم تُعَد.`,
        `**لكل رقم تعريف مكتوب،** والشاشة تقول في أي ساعة حُسب.`,
      ], after: [
        `التفصيل التقني: [الأدوار والصلاحيات وسجلّ التدقيق](${L.droits}) و[لوحة قيادة آنية للمسيّر](${L.tableau}).`,
      ] },
      { heading: 'استرجاع جدول البيانات الحالي، والربط بنظام تحديد المواقع الموجود', body: [
        `لا حظيرة تبدأ من الصفر: المركبات، والتواريخ، والتخصيصات، والمفاتيح موجودة في جدول بيانات، ودفتر، وملفات. واسترجاعها بنظافة جزء كبير من المشروع.`,
      ], preOrdered: [
        `**جرد المصادر:** جدول بيانات الحظيرة، ودفتر الحراسة، والملفات الورقية للمركبات، وقائمة البطاقات والشارات.`,
        `**استرجاع المركبات وتواريخها أولاً،** ثم التخصيصات الجارية، ثم المفاتيح والبطاقات؛ ويمكن أن يأتي التاريخ القديم لاحقاً، أو أن يبقى في ملف مؤرشف.`,
        `**التنظيف قبل الاستيراد:** مركبة مُدخلة مرتين، أو تاريخ مكتوب خطأً، أو شخص غادر المؤسسة؛ البرنامج يقترح، والشخص يصادق.`,
        `**تكرار الاستيراد على نسخة، والعدّ:** يجب أن يكون عدد المركبات والتواريخ والتخصيصات الجارية هو نفسه قبل وبعد.`,
        `**الربط بنظام تحديد المواقع إن وُجد:** إن كانت للمؤسسة خدمة تتبّع بنظام تحديد المواقع، يمكن للبرنامج قراءة الموقع وعدد الكيلومترات، في حدود ما تسمح به تلك الخدمة؛ ولا يحلّ محلّها.`,
        `**اختيار تاريخ التحوّل:** ابتداءً من ذلك اليوم، يمرّ كل حجز، وكل محضر تسليم، وكل تاريخ عبر البرنامج، لا عبر جدول البيانات.`,
      ], after: [
        `التفصيل التقني: [استرجاع بيانات ${I('Excel')} في تطبيق جديد](${L.reprise}). وخدمات تتبّع المركبات بنظام تحديد المواقع المتوفّرة في الجزائر مُحصاة في [قائمة موثّقة المصادر](${L.listGps}).`,
      ] },
      { heading: 'الذكاء الاصطناعي في مكانه: قراءة وثيقة مصوَّرة، والإجابة من البيانات', body: [
        `للذكاء الاصطناعي مكان متواضع في برنامج تسيير الحظيرة: توفير الوقت على من يُدخل البيانات وعلى من يبحث، انطلاقاً مما يحتويه البرنامج أصلاً.`,
      ], list: [
        `**قراءة وثيقة مصوَّرة:** يُقترح تاريخ النهاية والرقم انطلاقاً من الصورة، ويؤكّدهما شخص قبل حفظهما.`,
        `**الإجابة عن سؤال من البيانات:** «ما المركبات التي يحلّ لها تاريخ هذا الشهر؟»، «من كانت لديه ${I('VH-020')} مساء الثلاثاء؟»؛ والجواب يذكر البطاقات التي جاء منها.`,
        `**تلخيص بلاغ سائق** في سطر واحد للمسؤول: المركبة، والمشكلة، ودرجة الاستعجال المصرَّح بها.`,
        `**يتحقّق منه شخص دائماً:** الذكاء الاصطناعي لا يغيّر أي تاريخ، ولا يُغلق أي تخصيص، ولا يوقف أي مركبة، ولا يعيّن أحداً لغرامة.`,
        `**يمكن نشر نموذج لغوي خاص** على خوادم مؤسستكم أو في أوروبا، حتى لا تذهب بيانات مركباتكم ومستخدَميكم إلى خدمة ذكاء اصطناعي عامة.`,
        `**هذا الجزء اختياري:** البرنامج يعمل دونه، ويمكن أن يأتي لاحقاً.`,
      ], after: [
        `ما تقوم به ${I('Symloop')} في الذكاء الاصطناعي، ومنه نشر نموذج خاص: [الذكاء الاصطناعي](${L.ai}). والاستعمالات الأخرى للذكاء الاصطناعي في تطبيق، بحدودها: [إدخال الذكاء الاصطناعي في تطبيق](${L.ia}).`,
      ] },
      { heading: 'من أين تبدؤون: نسخة أولى في بضعة عروض تجريبية', body: [
        `الحظيرة لا تتوقّف لتغيير الأداة. وهذا ترتيب متماسك، ونسخة أولى تُرى في بضعة عروض تجريبية.`,
      ], preOrdered: [
        `**فئاتكم، وعناصركم المؤرَّخة، ومواقعكم أولاً،** تُعدّ قوائمها مع مسؤول الحظيرة.`,
        `**نسخة أولى:** بطاقات المركبات، والعناصر المؤرَّخة بتذكيراتها، والتخصيصات، واستيراد جدول البيانات. وتُعرض على بيانات للمثال، ثم على نسخة من بياناتكم.`,
        `**بعد ذلك:** تقويم المركبات المشتركة بقفله، ومحضر التسليم والإرجاع على الهاتف.`,
        `**ثم:** الكيلومترات، وخطة الصيانة، ودخولات الورشة، والمفاتيح والبطاقات والشارات.`,
        `**لاحقاً:** ملفات الأضرار، ومطابقة الغرامات، والاستعمال الفعلي، والربط بنظام تحديد المواقع، والذكاء الاصطناعي.`,
      ], after: [
        `**جدول البيانات يتوقّف في تاريخ محدّد.** ابتداءً من ذلك اليوم، يمرّ كل حجز وكل محضر تسليم عبر البرنامج. ودون هذه القاعدة، تعيش قائمتان جنباً إلى جنب، وينتهي الأمر بسيارة موعودة مرتين.`,
      ] },
      { heading: 'أفضل برامج تسيير حظيرة السيارات، وأفضل الشركات لتطويرها: كيف تقارنون', body: [
        `ما أفضل برنامج لتسيير حظيرة السيارات، وأي شركة تستطيع تطوير واحد في الجزائر؟ نحن لا نرتّب أحداً ولا نسمّي أي منتَج: فالجواب يتوقّف على حجم حظيرتكم، ومواقعكم، وطريقة عملكم.`,
        `يكون الاختيار أولاً بين طريقين. **المنتَج الجاهز يكفي** إذا كانت مركباتكم وتواريخكم وقواعد حجزكم تطابق ما يتوقّعه، وإذا كان يدعم العربية والفرنسية، ويعمل دون شبكة، وإذا كنتم تستطيعون استعادة بياناتكم يوم تغيّرون. **والبرنامج المبنيّ لكم له معنى** حين تكون لديكم عدة مواقع وقواعد مختلفة حسب الفئة، أو حين تريدون ربط الحظيرة بأدواتكم الخاصة (المشتريات، والموارد البشرية، وتتبّع المواقع الموجود)، أو حين تريدون تطبيقاً لسائقيكم باسمكم. وانطلقوا من صفحات تذكر معاييرها ومصادرها وتاريخ التحقّق منها.`,
      ], list: [
        `[تتبّع المركبات بنظام تحديد المواقع في الجزائر](${L.listGps})`,
        `[برامج كراء السيارات في الجزائر](${L.listLoc})`,
        `[تطوير البرمجيات على المقاس في الجزائر (مشاريع موصوفة)](${L.listSur})`,
        `[شركات الإعلام الآلي في الجزائر](${L.listInfo})`,
        `[أفضل شركة تطوير في الجزائر: عشر نقاط تحقّق قبل التوقيع](${L.guide})`,
      ], after: [
        `ليست أي من هذه الصفحات قائمة ببرامج تسيير الحظيرة: إنها تساعد على تحديد موقع الأدوات المجاورة (تتبّع المواقع، وكراء السيارات) والشركات التي تبني البرمجيات والتطبيقات. وللحكم على منتَج أو مزوّد، عشرة أسئلة أنفع من أي ترتيب.`,
      ], ordered: [
        `**هل العناصر المؤرَّخة عناصركم أنتم؟** أنشئوا نوع عنصر أمامكم، بتذكيراته.`,
        `**هل يُرفض حجزان للفترة نفسها؟** أرسلوهما في الوقت نفسه، من هاتفين.`,
        `**هل يعمل محضر التسليم دون شبكة،** وهل يحفظ ساعة التسليم بدل ساعة الإرسال؟ اقطعوا الشبكة، وجرّبوا.`,
        `**هل تُسجَّل الأضرار على رسم،** مع صورة، وهل يُقارَن الإرجاع بالانطلاق؟`,
        `**هل يحفظ عدد الكيلومترات مصدره،** وهل يُنبَّه إلى قراءة أقل من السابقة؟`,
        `**هل تعمل خطة الصيانة بالكيلومتر وبالتاريخ، أيّهما يحلّ أولاً؟**`,
        `**هل تُعدّ أيام الورشة،** مركبةً بمركبة؟`,
        `**هل يمكن معرفة من كانت لديه مركبة في تاريخ وساعة،** بالأدلّة؟`,
        `**هل المفاتيح والبطاقات والشارات باسم شخص،** وهل تُظهرها مغادرة مستخدَم؟`,
        `**لمن تعود البيانات والكود والحسابات؟** وكيف تستعيدون كل شيء يوم تغيّرون المزوّد؟`,
      ] },
      { heading: `${I('Symloop')}: شركة لبناء برنامج حظيرة سياراتكم`, body: [
        `${I('Symloop')} شركة برمجيات مقرّها الجزائر العاصمة وسطيف. سلّمت أكثر من ${I(100)} مشروع: برمجيات على المقاس، وتطبيقات ${I('iOS')} و${I('Android')}، ومنصات ويب، و${I('SaaS')}، وأنظمة ذكاء اصطناعي.`,
        `لحظيرة السيارات، تنطلق ${I('Symloop')} من مركباتكم ومواقعكم وقواعدكم: بطاقة المركبة، والعناصر المؤرَّخة وتذكيراتها، والتخصيصات، وتقويم المركبات المشتركة وقفله، ومحضر التسليم على الهاتف دون شبكة، والكيلومترات والصيانة، ودخولات الورشة، والأشياء المُعارة، والاستعمال الفعلي، ولوحة المسؤول. وهذا ما تستلمونه حين تعملون مع ${I('Symloop')}.`,
      ], list: [
        `**نطاق عمل مكتوب قبل البدء.** قبل كتابة أول سطر من الكود، تستلمون كتابياً ما سيتم بناؤه. تعرفون ما الذي تشترونه، وما الذي لا يدخل فيه.`,
        `**عرض تجريبي كل أسبوعين.** ترون البرنامج يعمل كل أسبوعين، فتصحّحون الاتجاه مبكراً وليس يوم التسليم.`,
        `**الكود والحسابات باسمكم.** الكود والاستضافة وحسابات المتاجر تُفتح باسم مؤسستكم. البرنامج ملككم، وتبقون أحراراً في تغيير المزوّد.`,
        `**الويب والجوال والذكاء الاصطناعي في فريق واحد.** الفريق نفسه يبني لوحة قيادة المكتب، وتطبيق السائقين والحراسة، ومساعدة الذكاء الاصطناعي. وللبيانات الحساسة، تنشر ${I('Symloop')} نموذجاً لغوياً خاصاً، على خوادمكم أو في أوروبا.`,
        `**تقييم تستطيعون التحقّق منه.** ملف ${I('Symloop')} في دليل ${I('Clutch')} يُظهر تقييم ${I('5.0')}.`,
      ], after: [
        `لا يوجد برنامج جاهز لتسيير حظيرة السيارات من ${I('Symloop')}: هذه الصفحة تصف ما سيُبنى لمؤسستكم. والشاشات، والأدوار، والحالات، والعناصر المؤرَّخة، وقواعد الحجز والتسليم، والاستضافة، والتشغيل تُكتب قبل التوقيع، مشروعاً بمشروع.`,
        `${I('Symloop')} هي الاختيار المناسب إذا أردتم بناء برنامج على المقاس، أو تطبيق جوال لسائقيكم وحراستكم، أو منصة ويب لتسيير حظيرتكم. وإذا كان برنامج جاهز يتّبع طريقة عملكم أصلاً، فابدؤوا به.`,
        `وللتفصيل: [البرمجيات على المقاس ومنصات الويب](${L.soft})، و[تطبيقات الجوال](${L.mobile})، و[الذكاء الاصطناعي](${L.ai})، و[ما الذي تستلمونه حين تعملون مع ${I('Symloop')}](${L.avec}). ومواضيع قريبة: [الوقود والاستهلاك لكل مركبة](${L.carburant})، و[برنامج كراء العتاد](${L.materiel})، و[برنامج ورشة هيكل السيارات](${L.carrosserie})، و[متجر قطع الغيار](${L.pieces}).`,
        `وللحديث عن ذلك، تكفي ثلاثة أسطر: عدد المركبات والمواقع، والطريقة التي تُتابَع بها اليوم، وما يأخذ أكثر وقتكم. [اكتبوا إلى ${I('Symloop')}](${L.contact}).`,
      ] },
      { heading: 'أسئلة شائعة', body: [], faq: [
        { q: 'ما هو برنامج تسيير حظيرة السيارات؟', a: `هو أداة تسيّر مركبات المؤسسة: بطاقة كل مركبة وحالتها، والعناصر المؤرَّخة التي تتابعها المؤسسة مع تذكير قبل كل تاريخ، والتخصيصات (من لديه أي مركبة، ومنذ متى)، وتقويم المركبات المشتركة مع قفل يمنع الحجز المزدوج، ومحضر التسليم والإرجاع على الهاتف، والكيلومترات، وخطة الصيانة ودخولات الورشة، والمفاتيح والبطاقات والشارات المُعارة، والاستعمال الفعلي لكل مركبة. ويُبحث عنه بالفرنسية بكلمات ${I('« logiciel gestion parc automobile »')} أو ${I('« logiciel gestion de flotte automobile »')}.` },
        { q: 'ما الفرق بينه وبين التتبّع بنظام تحديد المواقع؟', a: `خدمة التتبّع بنظام تحديد المواقع تقول أين توجد المركبة ومن أين مرّت. وبرنامج تسيير حظيرة السيارات يقول لمن هي مسنَدة، وما التواريخ القادمة، وهل هي محجوزة، وفي أي حالة أُعيدت، ومتى يجب أن تدخل الورشة، وكم يوماً استُعملت. والاثنان يتكاملان: إن كانت للمؤسسة خدمة تتبّع، يمكن للبرنامج قراءة الموقع وعدد الكيلومترات، في حدود ما تسمح به تلك الخدمة. وخدمات التتبّع المتوفّرة في الجزائر مُحصاة في [قائمة موثّقة المصادر](${L.listGps}).` },
        { q: 'كيف يراقب البرنامج تواريخ الوثائق؟', a: `كل نوع عنصر (تأمين، أو مراقبة تقنية، أو شارة، أو بطاقة، أو أي عنصر آخر تختارونه) إعداد؛ ولكل مركبة عناصرها، بتاريخ نهايتها وصورة الوثيقة. وتُرسَل التذكيرات بالمُهل التي تحدّدونها، إلى مسؤول الحظيرة وإلى الشخص الذي لديه المركبة. والبرنامج لا يقول ما الوثائق التي يجب أن تكون للمركبة، ولا مدة صلاحيتها: إنه يراقب التواريخ التي تُدخلونها، ولا يجعل أحداً مطابقاً للقواعد.` },
        { q: 'كيف نمنع شخصين من حجز المركبة نفسها؟', a: `كل حجز يشغل فترة من وقت المركبة، والقفل في قاعدة البيانات: طلبان للفترة نفسها لا يمكن قبولهما معاً، حتى لو أُرسلا في الثانية نفسها. ويتلقّى الثاني رفضاً، مع مركبة شاغرة أخرى أو فترة أخرى. ودخول الورشة أو توقّف المركبة يقفل التقويم بالطريقة نفسها.` },
        { q: 'كيف يتمّ تسليم المركبة وإرجاعها؟', a: `على هاتف، باتّباع قائمة تحدّدونها: الكيلومترات، ومؤشر الوقود، وصور الجوانب الأربعة، والأضرار المسجَّلة على رسم للمركبة، والتوقيع. ويتمّ الإرجاع على القائمة نفسها، ويقارن البرنامج الكيلومترات ومؤشر الوقود والأضرار. ودون شبكة، يُحفظ المحضر على الهاتف بساعته، ويُرسَل حال عودة الشبكة. ويمكن إيقاف الانطلاق ما دام المحضر غير كامل، إن كانت تلك قاعدتكم.` },
        { q: 'كيف يتابع البرنامج صيانة المركبات؟', a: `بخطة صيانة تُدخلونها لكل طراز أو فئة: عملية، ومجال بالكيلومترات، ومجال بالزمن، أيّهما يحلّ أولاً. ويحسب البرنامج ما تبقّى من آخر عدد كيلومترات وآخر عملية، ويُنشئ طلباً تحت عتبتكم، ثم يتابع دخول الورشة بحالاته (مطلوب، وفي الورشة، وعائدة، ومراقَبة) ويعدّ أيام التوقّف.` },
        { q: 'من أين يأتي عدد الكيلومترات؟', a: `من محضر التسليم والإرجاع، ومن دخول الورشة، ومن التعبئات إن كان السائق يُدخلها، ومن جهاز تحديد المواقع إن كان لدى المؤسسة جهاز. وكل قراءة تحفظ مصدرها وتاريخها وصاحبها. والقراءة الأقل من السابقة، أو القفزة المستحيلة بالنظر إلى عدد الأيام، يُنبَّه إليها وتنتظر أن يتحقّق منها شخص؛ ولا تُصحَّح أبداً في صمت.` },
        { q: 'كيف نعرف من كان يقود مركبة في تاريخ معيّن؟', a: `بإدخال المركبة والتاريخ والساعة: يبحث البرنامج في التخصيصات والحجوزات ومحاضر التسليم عن الشخص الذي كانت لديه المركبة في تلك اللحظة، ويُظهر الأدلّة (محضر التسليم الموقَّع، والحجز، والإرجاع). وإن لم يكن هناك أي أثر، يقول ذلك. والبرنامج يقوم بهذه المطابقة؛ أما الإجراء المتعلق بالغرامة وقرار المؤسسة فهما خارج إطار هذه الصفحة.` },
        { q: 'كيف نعرف المركبات التي تُستعمل فعلاً؟', a: `بأن نعدّ، لكل مركبة، الأيام التي استُعملت فيها (محضر تسليم، أو حجز، أو عدد كيلومترات يتغيّر في ذلك اليوم، حسب التعريف الذي تختارونه) من الأيام التي كانت متاحة فيها. والمركبات التي تحت عتبة تحدّدونها تُدرج في قائمة كل شهر، والمسؤول يقرّر: إعادة التخصيص، أو الضمّ إلى المركبات المشتركة، أو التحويل، أو الإخراج من الحظيرة.` },
        { q: 'هل يعمل البرنامج دون شبكة؟', a: `تطبيق السائقين والحراسة يعمل، فيما يجري في الميدان: محضر التسليم، والإرجاع، والإبلاغ عن مشكلة، والاطلاع على المركبة. وما يُدخَل يُحفظ على الهاتف بساعته، ويُرسَل حال عودة الشبكة. والتفصيل التقني: [التطبيق دون اتصال والمزامنة](${L.horsligne}).` },
        { q: 'ما فائدة الذكاء الاصطناعي في برنامج تسيير حظيرة السيارات؟', a: `اقتراح تاريخ وثيقة مصوَّرة ورقمها، يؤكّدهما شخص؛ والإجابة عن سؤال من البيانات («ما المركبات التي يحلّ لها تاريخ هذا الشهر؟») مع ذكر البطاقات؛ وتلخيص بلاغ سائق. والذكاء الاصطناعي لا يغيّر أي تاريخ، ولا يوقف أي مركبة، ولا يعيّن أحداً. ويمكن نشر نموذج لغوي خاص على خوادم مؤسستكم أو في أوروبا.` },
        { q: 'من يستطيع تطوير برنامج لتسيير حظيرة السيارات في الجزائر، وكم يكلّف؟', a: `البرنامج الجاهز يُطلب من ناشره. والبرنامج المصنوع لحظيرتكم يُطلب من شركة تطوير. و${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف التي سلّمت أكثر من ${I(100)} مشروع، تُستشار لبرنامج على المقاس، أو تطبيق جوال، أو منصة ويب. وهذه الصفحة لا تعطي أي سعر. فالنطاق يكبر مع عدد المواقع، وتقويم المركبات المشتركة، وتطبيق السائقين الذي يعمل دون شبكة، والصيانة والورشة، والربط بنظام تحديد المواقع، والاستعمال الفعلي، والذكاء الاصطناعي؛ ويصغر حين تقتصر النسخة الأولى على بطاقات المركبات، والعناصر المؤرَّخة بتذكيراتها، والتخصيصات، واستيراد جدول البيانات. والسعر يُكتب قبل التوقيع، بجانب قائمة ما يدخل فيه.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'ينبغي أن يكون لكل مركبة شخص، وتواريخ، وحالة، يعرفها الجميع.' },
      { after: 13, text: 'المركبة النائمة تظهر في شهر، لا في سنة.' },
    ],
    cta: { eyebrow: 'برنامج تسيير حظيرة سياراتكم', title: 'لنتحدث عن مركباتكم، ومواقعكم، وقواعدكم', body: `أرسلوا ثلاثة أسطر: عدد المركبات والمواقع، والطريقة التي تُتابَع بها اليوم، وما يأخذ أكثر وقتكم. سلّمت ${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف، أكثر من ${I(100)} مشروع. نطاق عمل مكتوب قبل البدء، وعرض تجريبي كل أسبوعين، والكود والحسابات باسم مؤسستكم.` },
    related: { label: 'اقرأ أيضاً', items: [
      { href: '/logiciels-gestion-parc-automobile-transport-algerie/', kind: 'قائمة', name: '28 برنامجاً لتسيير الحظيرة والنقل في الجزائر، موثقة' },
      { href: L.carburant, kind: 'الوقود', name: 'الوقود يكلّف أكثر من المتوقع: القراءات، والاستهلاك، والصيانة بالكيلومتر' },
      { href: L.materiel, kind: 'العتاد', name: 'كراء العتاد: التوفّر، ومعاينة مصوَّرة، وعدّاد الساعات' },
      { href: L.carrosserie, kind: 'هيكل السيارات', name: 'برنامج ورشة هيكل السيارات: عروض الأسعار، والصور، ومتابعة المركبات' },
      { href: L.pieces, kind: 'قطع الغيار', name: 'متجر قطع الغيار: البحث حسب المركبة، والمراجع' },
      { href: L.horsligne, kind: 'دون اتصال', name: 'التطبيق دون اتصال: قاعدة محلية، وطابور انتظار، وتعارضات' },
      { href: L.avec, kind: `العمل مع ${I('Symloop')}`, name: 'ما الذي تستلمونه: نطاق مكتوب، وعروض تجريبية، والكود باسمكم' },
    ] },
  },
};

const KEYWORDS = "logiciel gestion parc automobile, logiciel de gestion de parc automobile, logiciel gestion parc automobile algérie, logiciel gestion parc automobile 2027, logiciel gestion parc auto, logiciel gestion de flotte automobile, application gestion parc automobile, logiciel suivi entretien véhicule, fiche véhicule, éléments datés avec rappel, échéances des véhicules, affectation des véhicules, réservation des véhicules de pool, verrou contre la double réservation, remise et retour du véhicule sur téléphone, état des lieux du véhicule, relevé kilométrique, plan d'entretien par kilomètre et par date, jours d'immobilisation, gestion des clés et des badges, utilisation réelle des véhicules, meilleur logiciel de gestion de parc automobile, qui peut développer un logiciel de gestion de parc automobile en Algérie, vehicle fleet management software Algeria, fleet management software, company car management software, pool vehicle booking, برنامج تسيير حظيرة السيارات, تسيير الحظيرة, محضر تسليم المركبة, صيانة المركبات";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}
export async function getStaticProps({ locale }) { return { props: { ...(await serverSideTranslations(locale, ['common'])) } }; }
