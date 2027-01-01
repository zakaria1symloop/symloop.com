import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/logiciel-menuiserie-aluminium-pvc-algerie-2027-devis-par-chassis-debit-des-barres-vitrage-pose.mjs';

const SLUG = 'logiciel-menuiserie-aluminium-pvc-algerie-2027-devis-par-chassis-debit-des-barres-vitrage-pose';
const FIGURES = ['releve', 'coulissant', 'debit', 'etapes', 'pose'];
const DATE = '2026-12-23';
const I = (x) => '⁦' + x + '⁩';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  listProd: '/logiciels-gestion-production-algerie/',
  listCom: '/logiciels-gestion-commerciale-algerie/',
  listStock: '/logiciels-gestion-de-stock-algerie/',
  listSur: '/developpement-logiciel-sur-mesure-algerie/',
  listInfo: '/entreprises-informatiques-algerie/',
  guide: '/blog/meilleure-societe-de-developpement-en-algerie-2027-10-verifications-certificat-iso-portfolio-avis/',
  btp: '/blog/logiciel-entreprise-batiment-btp-algerie-2027-devis-metre-suivi-de-chantier-situations-de-travaux-achats-pointage-marge-par-chantier/',
  gpao: '/blog/logiciel-de-gestion-de-production-gpao-algerie-2027-suivi-d-atelier-au-poste-arrets-machine-par-cause-trs-en-cours-ordres-de-fabrication/',
  cout: '/blog/personne-ne-sait-ce-que-coute-un-produit-fini-fabrication-application-algerie-2027-nomenclature-ordre-de-fabrication-rendement-cout-d-atelier/',
  quincaillerie: '/blog/logiciel-quincaillerie-materiaux-de-construction-algerie-2027-caisse-stock-unites-multiples-credit-artisans-marchandise-payee-non-enlevee/',
  imprimerie: '/blog/logiciel-imprimerie-algerie-2027-devis-d-impression-prix-par-quantite-bon-a-tirer-dossier-de-fabrication-planning-des-machines-stock-papier/',
  devis: '/blog/du-devis-a-la-facture-sans-ressaisie-application-algerie-2027-moteur-de-prix-remises-approbation-versions-acceptation-ce-qu-on-construit/',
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
    kind: 'Logiciel menuiserie aluminium et PVC · Relevé de cotes sur téléphone, devis par châssis avec versions, dessin du châssis, fiche de débit, optimisation des barres et rack des chutes, commande de vitrage, étapes d’atelier, planning de pose, réserves, acomptes par états, SAV · Algérie · 2027', title: 'Logiciel menuiserie aluminium et PVC en Algérie (2027) : devis par châssis, débit des barres, vitrage et pose, et comment il est construit',
    dek: 'Logiciel menuiserie aluminium et PVC en Algérie : ce que fait un logiciel de menuiserie quand un devis au mètre carré a oublié l’imposte fixe et la poignée, quand une cote dictée au téléphone donne un châssis coupé à la mauvaise largeur, quand les barres coupées châssis par châssis remplissent un rack de chutes que personne n’utilise, quand le vitrage commandé trop tôt revient trop grand, quand deux équipes de pose arrivent au même chantier le même matin. Le catalogue des séries et des profilés saisi par l’atelier ; le relevé de cotes sur téléphone, même sans réseau ; le devis par châssis, ses versions et l’accord du client ; le dessin du châssis ; la fiche de débit ; l’optimisation des barres et le rack des chutes ; la commande de vitrage par fournisseur ; le stock ; les étapes d’atelier et l’étiquette de chaque châssis ; le planning de pose et ses conflits ; le rapport de pose et les réserves ; les acomptes par états ; le SAV ; les rôles et le journal ; la reprise du tableur ; l’IA à sa place ; et comment le logiciel est construit.',
    publishedAt: 'Décembre 2026', readTime: '21 min de lecture', author: 'Symloop', about: ['Logiciel menuiserie', 'Logiciel menuiserie aluminium', 'Logiciel devis menuiserie', 'Logiciel devis menuiserie aluminium', 'Logiciel menuiserie PVC', 'Logiciel devis fenêtre', 'Application menuiserie aluminium', 'Fiche de débit', 'Optimisation des barres', 'Planning de pose'],
    intro: [
      `**Logiciel menuiserie : c’est un outil qui tient un atelier de menuiserie aluminium ou PVC, du relevé de cotes chez le client jusqu’au dernier châssis posé.** Il garde les cotes de chaque ouverture, prises sur un téléphone ; il construit le devis châssis par châssis, et en garde chaque version ; il calcule pour chaque châssis les longueurs de profilés, les accessoires et les dimensions du vitrage ; il regroupe les coupes d’une commande pour utiliser moins de barres ; il suit chaque châssis dans l’atelier ; il planifie la pose par équipe ; et il garde ce qui reste à poser jusqu’à ce que ce soit fait.`,
      `Cette page s’adresse au gérant ou au chef d’atelier d’une menuiserie aluminium ou PVC en Algérie : fenêtres, portes, baies coulissantes, devantures de magasin, volets roulants et moustiquaires, fabriqués sur mesure à partir de barres de profilés, avec un vitrage commandé ou découpé, et posés sur chantier par les équipes de l’atelier. Vous avez peut-être cherché « logiciel menuiserie », « logiciel menuiserie aluminium », « logiciel devis menuiserie », « logiciel devis menuiserie aluminium », « logiciel menuiserie PVC », « logiciel devis fenêtre » ou « application menuiserie aluminium ». Elle dit ce que fait un tel logiciel, comment il est construit, et comment le choisir ou le faire construire.`,
      `**Cette page parle de logiciel, et seulement de logiciel.** Elle ne dit pas quel profilé, quel vitrage ou quel accessoire choisir pour une ouverture : ce choix est celui de l’atelier et de son client, et le logiciel ne fait que tenir les données que l’atelier saisit. Les performances thermiques et acoustiques, le choix des verres, la tenue au vent, les garanties, les certifications et ce que demandent les règles de construction sortent de son cadre ; ils se voient avec les fabricants, les professionnels et l’administration compétents. Un logiciel ne rend aucun châssis conforme ni certifié. La facturation, la fiscalité, la comptabilité, la paie et les contrats du personnel ne sont pas traités ici. Les déductions, les jeux, la longueur des barres et le trait de scie des dessins sont des réglages de l’exemple : chaque série a les siens. Cette page ne donne aucun prix et aucun montant ; tous les chiffres des exemples et des dessins sont des exemples construits.`,
    ],
    sections: [
      { heading: 'Huit scènes d’atelier de menuiserie, construites pour l’exemple', body: [
        `Voici un atelier construit pour l’exemple : une menuiserie aluminium et PVC, un bureau, un atelier avec une scie et un poste d’assemblage, deux équipes de pose. Les devis sont faits sur une calculatrice et un cahier, les cotes arrivent par message, les commandes de vitrage partent par téléphone. Tout est inventé ; ce sont des exemples construits, les clients s’appellent Client A ou Client B, les chantiers Chantier A ou Chantier B, les équipes Équipe 1 et Équipe 2. Un gérant de menuiserie y reconnaîtra pourtant plus d’une semaine.`,
      ], list: [
        `**Le devis au mètre carré.** Le devis de Client A est calculé au mètre carré, fenêtre par fenêtre. L’imposte fixe au-dessus de la porte-fenêtre n’y est pas, ni la poignée à clé demandée pour la porte de la terrasse. Le client a signé ce qui était écrit.`,
        `**La cote dictée.** Le poseur mesure une fenêtre à 1 185 mm de large et dicte la cote par téléphone. Au bureau, on note 1 158. Le châssis est coupé, assemblé, vitré, et il ne rentre pas.`,
        `**Le rack des chutes.** Les barres sont coupées châssis par châssis. Au bout de six mois, le rack déborde de morceaux de 400 à 2 000 mm. Personne ne sait lesquels sont du même profilé et de la même couleur, alors on ouvre une barre neuve.`,
        `**Le vitrage commandé trop tôt.** Pour gagner une semaine, le vitrage d’un chantier est commandé sur les cotes du devis. Les cotes de fabrication changent après le relevé définitif ; quatre vitrages reviennent trop grands.`,
        `**Deux équipes au même endroit.** Lundi matin, l’Équipe 1 et l’Équipe 2 arrivent au Chantier B : chacune croyait que c’était son tour. Pendant ce temps, Client C attend depuis jeudi des châssis prêts à l’atelier.`,
        `**La couleur convenue.** Client D dit qu’il avait choisi un gris plus clair. La couleur n’est écrite nulle part ; le message où on en avait parlé est sur le téléphone d’un poseur parti en congé.`,
        `**L’acompte sans commande.** Un acompte est arrivé en espèces la semaine dernière, avec un reçu écrit à la main. Personne n’est sûr de la commande à laquelle il se rapporte.`,
        `**Les trois moustiquaires.** Le Chantier B est fini et le client a réglé le solde. Trois moustiquaires restent à poser ; personne ne l’a noté, et le client rappelle deux mois plus tard.`,
      ], after: [
        `Aucune de ces scènes ne vient d’un manque de métier. Elles viennent de ce que l’atelier existe en plusieurs morceaux (une calculatrice, un cahier, des messages, un rack, des souvenirs), et de ce qu’aucune liste n’y fait foi : ni celle des cotes, ni celle des coupes, ni celle de ce qui reste à poser. Un logiciel de menuiserie construit autour de l’ouverture, du châssis et du chantier change ces huit scènes. La suite dit comment.`,
      ] },
      { heading: 'Ce que tient un logiciel de menuiserie aluminium et PVC, en une page', body: [
        `Un logiciel de menuiserie est un outil partagé par le gérant, le bureau, le métreur, le chef d’atelier, les postes de l’atelier et les équipes de pose. Voici ce qu’il tient.`,
      ], list: [
        `**Le catalogue de l’atelier :** séries, profilés, longueurs de barre, accessoires par type d’ouverture, vitrages, couleurs, et les règles de calcul que l’atelier fixe.`,
        `**Le relevé de cotes,** ouverture par ouverture, sur un téléphone, même sans réseau.`,
        `**Le devis par châssis,** construit depuis le relevé, avec ses versions et l’accord du client.`,
        `**Le dessin de chaque châssis,** généré depuis ses cotes et affiché sur le devis.`,
        `**La fiche de débit :** longueurs de profilés, accessoires et dimensions du vitrage de chaque châssis.`,
        `**L’optimisation des barres** sur une commande ou une journée, et le rack des chutes réutilisables.`,
        `**La commande de vitrage** par fournisseur, et le stock de barres, d’accessoires et de chutes.`,
        `**Les étapes de chaque châssis dans l’atelier,** avec une étiquette ou un QR par châssis.`,
        `**Le planning de pose** par équipe et par chantier, le rapport de pose et les réserves jusqu’à leur levée.`,
        `**Les acomptes et le solde par leurs états,** et le SAV relié au châssis.`,
      ], after: [
        `**Comment il est construit :** un tableau de bord web pour le gérant et le bureau ; une application sur téléphone pour le relevé de cotes et la pose, qui marche même sans réseau dans un immeuble en construction ; une tablette ou un écran aux postes de l’atelier ; un compte par personne, des rôles et un journal de chaque changement ; vos séries, vos règles de calcul et vos étapes en réglages, pas en code ; l’arabe et le français.`,
        `**Qui peut le construire en Algérie ?** Un logiciel du marché convient s’il suit votre façon de travailler sans détour. Un logiciel fait pour votre atelier se demande à une société de développement. Symloop, société de logiciel à Alger et à Sétif, construit des logiciels sur mesure, des applications iOS et Android et des plateformes web ; cette page renvoie aussi à des listes sourcées, sans classement.`,
      ] },
      { heading: 'Le catalogue des séries et des profilés : des données que l’atelier saisit', body: [
        `Un devis juste et une fiche de débit juste partent de la même chose : un catalogue que l’atelier tient lui-même. Le logiciel n’arrive avec aucune série toute faite ; il donne la place de saisir les vôtres.`,
      ], list: [
        `**Une série** a un nom que vous choisissez, une matière (aluminium ou PVC) et la liste des types d’ouverture qu’elle permet : fixe, coulissant, ouvrant à la française, oscillo-battant, porte, imposte.`,
        `**Un profilé** a sa référence, son rôle (dormant, ouvrant, traverse, meneau, parclose), sa longueur de barre et les couleurs dans lesquelles l’atelier le tient.`,
        `**Les règles de calcul** sont écrites par l’atelier pour chaque type d’ouverture : quelle longueur de profilé pour quelle cote, avec quelle déduction ; elles se modifient sans toucher au code.`,
        `**Les accessoires** sont listés par type d’ouverture et par nombre de vantaux : poignées, fermetures, roulettes, paumelles, joints, équerres, avec la quantité par châssis.`,
        `**Les vitrages** sont une liste que l’atelier fixe, avec les jeux de l’atelier entre le châssis et le verre.`,
        `**Les couleurs** sont une liste fermée : une commande porte une couleur choisie dans la liste, jamais un mot écrit à la main.`,
      ], after: [
        `Le logiciel ne dit pas quel profilé ou quel vitrage convient à une ouverture : c’est ce que l’atelier et son client décident. Il retient leur choix, et l’applique sans le recopier à la main. Le catalogue se remplit peu à peu : on commence par les deux ou trois séries que l’atelier fabrique le plus.`,
      ] },
      { heading: 'Le relevé de cotes sur téléphone : ouverture par ouverture, même sans réseau', body: [
        `Une cote dictée au téléphone passe par deux personnes et une feuille. Sur le téléphone du métreur, elle est saisie une fois, là où elle est prise.`,
      ], list: [
        `**Une ouverture à la fois :** la pièce et l’étage, la largeur et la hauteur du tableau, le type d’ouverture, le nombre de vantaux, le sens d’ouverture, l’appui ou le seuil, et une ou plusieurs photos.`,
        `**Trois mesures si vous le voulez :** en haut, au milieu et en bas ; le logiciel retient la règle que vous avez fixée, par exemple la plus petite.`,
        `**Une cote improbable est signalée :** une largeur hors des limites que vous fixez pour ce type d’ouverture, ou une hauteur saisie à la place de la largeur, attend une confirmation.`,
        `**Sans réseau,** dans un immeuble en construction ou un sous-sol, le relevé est gardé sur le téléphone avec l’heure de saisie, et part dès que le réseau revient.`,
        `**Le relevé porte un état :** provisoire (pour un premier devis) ou définitif (pour la fabrication) ; seul un relevé définitif ouvre la fiche de débit et la commande de vitrage.`,
      ], after: [
        `Le détail technique du fonctionnement sans réseau et des photos gardées comme preuve : [application hors ligne et synchronisation](${L.horsligne}) et [photos qui font foi](${L.photos}).`,
      ] },
      { heading: 'Le devis par châssis : construit depuis le relevé, avec ses versions et l’accord du client', body: [
        `Un devis au mètre carré oublie ce qui ne se mesure pas en mètres carrés : une imposte, une poignée à clé, un appui, une moustiquaire. Un devis construit châssis par châssis part du relevé, et chaque ligne porte tout ce que le châssis demande.`,
        `**Le dessin suit un devis construit pour l’exemple : le relevé de l’ouverture O2 est saisi sur le téléphone, sans réseau, puis le devis se construit ouverture par ouverture, passe de la version 1 à la version 2, et est accepté par le client.**`,
      ], visual: 'releve', after: [
        `Le client, les ouvertures, les cotes et les dates du dessin sont inventés. La chaîne du devis à la facture, avec ses versions et ses approbations, a sa propre page : [du devis à la facture sans ressaisie](${L.devis}). Voici comment cette partie est construite.`,
      ], ordered: [
        `**Une ligne de devis est un châssis :** son ouverture, son type, ses cotes, sa série, sa couleur, son vitrage, ses accessoires et ses options (moustiquaire, volet roulant, appui), tirés du relevé et du catalogue.`,
        `**Les quantités se calculent depuis les règles de l’atelier :** les mètres de profilés, le nombre d’accessoires et la surface de vitrage de chaque châssis ; l’atelier y applique sa propre façon de chiffrer, que le logiciel ne choisit pas.`,
        `**Chaque envoi est une version :** V1, V2, V3, avec sa date et ce qui a changé ; une version envoyée ne se modifie plus, on en crée une nouvelle.`,
        `**L’accord du client** se note sur une version précise : signée au bureau, signée sur le téléphone du métreur ou acceptée par un lien ; la commande part de cette version, et de nulle autre.`,
        `**La couleur, le vitrage et le sens d’ouverture sont sur la version acceptée,** visibles par le client ; la question « quel gris avions-nous choisi ? » a une réponse écrite.`,
        `**Un devis sans réponse se voit :** le bureau voit les devis envoyés, leur âge, et ceux à relancer, selon un délai que vous fixez.`,
      ] },
      { heading: 'Le dessin du châssis sur le devis : un schéma tiré des cotes, pas un modèle 3D', body: [
        `Un client signe plus sereinement ce qu’il voit. Le logiciel dessine chaque châssis depuis ses cotes et le joint à sa ligne de devis, sans qu’une personne le redessine.`,
      ], list: [
        `**Un schéma simple :** le dormant, les vantaux, les parties fixes, le sens d’ouverture selon les conventions de dessin que l’atelier utilise, le sens de coulissement par une flèche.`,
        `**Les cotes sur le dessin :** la largeur et la hauteur, la hauteur de l’imposte, la position d’un meneau ou d’une traverse.`,
        `**Vu de l’intérieur ou de l’extérieur,** selon votre réglage, écrit sous le dessin pour que personne ne lise le sens à l’envers.`,
        `**Le même dessin** sert sur le devis, sur la fiche de l’atelier et sur l’étiquette du châssis.`,
      ], after: [
        `**Un mot honnête sur la 3D.** Il existe des logiciels de dessin pour la menuiserie, qui modélisent les profilés et les assemblages en trois dimensions. C’est un autre outil. Cette page parle de faire tourner l’atelier : les devis, le débit, le vitrage, la pose et les paiements. Le dessin décrit ici est un schéma tiré des cotes, pas un modèle 3D ; si l’atelier utilise déjà un outil de dessin, la question est d’échanger des fichiers avec lui, à vérifier au cas par cas.`,
      ] },
      { heading: 'La fiche de débit d’un châssis : longueurs de profilés, accessoires et dimensions du vitrage', body: [
        `Une fois le relevé définitif, chaque châssis a sa fiche de débit : ce qu’il faut couper, dans quel profilé, à quelle longueur, et quel verre commander. Le logiciel la calcule avec les règles que l’atelier a saisies, et personne ne refait le calcul sur une calculatrice.`,
        `**Faites varier la largeur du tableau : le dessin redessine un coulissant à deux vantaux construit pour l’exemple, d’une hauteur fixe de 1 200 mm, et recalcule les longueurs de profilés et la dimension des deux vitrages avec les déductions de l’exemple.**`,
      ], visual: 'coulissant', after: [
        `Les déductions du dessin (10, 30, 70, 110 et 150 mm) sont des réglages de l’exemple : chaque série a les siens, et l’atelier les saisit. Voici comment cette partie est construite.`,
      ], ordered: [
        `**Chaque règle est une ligne lisible :** un profilé, une quantité, une cote de départ (largeur ou hauteur, entière ou divisée par le nombre de vantaux) et une déduction en millimètres.`,
        `**La fiche liste chaque coupe** avec son profilé, sa couleur, sa longueur, son angle de coupe et le châssis auquel elle appartient.`,
        `**Les accessoires** sont comptés par châssis depuis la liste du type d’ouverture, puis additionnés sur la commande.`,
        `**Le vitrage** est calculé en largeur et en hauteur avec les jeux que l’atelier fixe, pour chaque vantail ou partie fixe.`,
        `**Une règle modifiée ne change pas le passé :** les fiches déjà sorties gardent la règle qui les a calculées ; le journal dit qui a changé la règle, et quand.`,
        `**Le calcul est vérifiable :** à côté de chaque longueur, la fiche affiche la cote et la déduction dont elle vient.`,
      ] },
      { heading: 'L’optimisation des barres : couper toute la commande ensemble, et garder les chutes qui servent', body: [
        `Couper châssis par châssis remplit le rack de morceaux. Couper toute la commande, ou toute la journée, ensemble, permet de placer les coupes de plusieurs châssis sur les mêmes barres.`,
        `**Choisissez une façon de couper : le dessin montre les seize coupes de dormant de quatre châssis construits pour l’exemple, sur des barres de 6 000 mm, d’abord châssis par châssis, puis toute la commande ensemble.**`,
      ], visual: 'debit', after: [
        `Les châssis, les cotes, la longueur de barre (6 000 mm), le trait de scie (4 mm, compté à chaque coupe) et la longueur minimale d’une chute gardée (500 mm) sont des réglages de l’exemple : chaque atelier a les siens. Dans les deux cas, chaque barre se vérifie de la même façon : les coupes, plus un trait de scie par coupe, plus la chute, font 6 000 mm. Voici comment cette partie est construite.`,
      ], ordered: [
        `**Les coupes sont regroupées par profilé et par couleur :** on ne place sur une barre que des coupes du même profilé, dans la même couleur.`,
        `**Le calcul place les coupes sur le moins de barres possible,** en comptant le trait de scie à chaque coupe, sur une commande, plusieurs commandes ou une journée, selon votre choix.`,
        `**Les chutes du rack passent avant les barres neuves :** le calcul regarde d’abord les chutes du même profilé et de la même couleur qui sont au rack.`,
        `**Chaque chute plus longue que votre minimum** reçoit une étiquette avec son profilé, sa couleur, sa longueur et sa case dans le rack ; les plus courtes sont comptées comme perdues.`,
        `**La feuille de coupe** sort par barre, dans l’ordre de coupe, pour le poste de la scie, sur papier ou sur une tablette.`,
        `**L’opérateur confirme chaque barre coupée,** et le stock de barres et de chutes se met à jour.`,
      ] },
      { heading: 'Le rack des chutes, et le stock de barres, d’accessoires et de vitrages', body: [
        `Une chute qui n’est dans aucune liste est une chute perdue, même si elle est rangée. Le logiciel tient le rack comme un stock à part entière.`,
      ], list: [
        `**Le rack a des cases** que vous nommez (R1-01, R1-02…) ; chaque chute est rangée dans une case, et sa case est écrite sur son étiquette.`,
        `**Une chute a son profilé, sa couleur et sa longueur ;** quand elle sert, elle sort du rack, et ce qui reste d’elle y revient avec sa nouvelle longueur, ou part en perte.`,
        `**Le stock des barres neuves** se compte par profilé, par couleur et par longueur de barre ; les barres réservées pour une commande déjà débitée sont mises de côté.`,
        `**Les accessoires** se comptent à l’unité ; une commande qui demande plus que le stock le signale avant le débit, pas le jour de l’assemblage.`,
        `**Un seuil par article,** que vous fixez, prévient avant la rupture.`,
        `**Un inventaire du rack** se fait case par case sur un téléphone, et les écarts se voient.`,
      ], after: [
        `Les outils de stock tenus par articles, emplacements et inventaires sont recensés sur une liste sourcée, sans classement : [logiciels de gestion de stock en Algérie](${L.listStock}). La même logique d’unités multiples (une barre, un mètre, une chute) se retrouve dans un [logiciel de quincaillerie et de matériaux de construction](${L.quincaillerie}).`,
      ] },
      { heading: 'La commande de vitrage par fournisseur, après les cotes définitives', body: [
        `Un vitrage commandé sur les cotes du devis revient trop grand dès qu’une cote change. Le logiciel ne prépare la commande de verre qu’à partir des cotes de fabrication.`,
      ], list: [
        `**La liste des vitrages** sort de la fiche de débit : pour chaque vitrage, le type, la largeur, la hauteur, le châssis et le chantier.`,
        `**Elle n’est prête qu’après le relevé définitif ;** une commande sur un relevé provisoire demande une décision notée au journal.`,
        `**Une feuille par fournisseur :** les vitrages sont regroupés par fournisseur et par type, avec un repère par vitrage, pour que chaque verre revienne vers son châssis.`,
        `**La commande a ses états :** préparée, envoyée, confirmée, reçue, reçue en partie ; un vitrage reçu se coche, un vitrage manquant ou cassé ouvre une demande au fournisseur.`,
        `**Si l’atelier découpe lui-même une partie du verre,** la liste se divise entre ce qui est commandé et ce qui est découpé sur place.`,
      ], after: [
        `Le type de vitrage de chaque ouverture est celui que l’atelier et son client ont choisi ; le logiciel le reporte sur la commande sans le changer.`,
      ] },
      { heading: 'L’atelier, châssis par châssis : six étapes et une étiquette par châssis', body: [
        `« Où en est la commande de Client E ? » se répond en quelques secondes quand chaque châssis a une étiquette et que chaque poste note ce qu’il a fait.`,
        `**Cochez les étapes faites : le dessin suit le châssis 3 d’une commande construite pour l’exemple, de la coupe à l’emballage, et dit s’il est prêt à poser.**`,
      ], visual: 'etapes', after: [
        `Le châssis, la commande et les heures du dessin sont inventés ; les six étapes sont celles de l’exemple, et chaque atelier fixe les siennes. Le suivi d’atelier poste par poste, avec les arrêts et les en-cours, a sa propre page : [logiciel de gestion de production (GPAO)](${L.gpao}). Voici comment cette partie est construite.`,
      ], ordered: [
        `**Les étapes sont un réglage :** par exemple coupé, usiné, assemblé, vitré, contrôlé, emballé ; un atelier qui fait laquer ses profilés ailleurs ajoute une étape « laqué ».`,
        `**Chaque châssis reçoit une étiquette au débit,** avec un QR ou un code-barres, son numéro, sa commande, son chantier et son dessin.`,
        `**Au poste, on scanne l’étiquette** et on valide l’étape ; l’heure et la personne sont gardées, et une étape sautée est signalée.`,
        `**Un défaut au contrôle** renvoie le châssis à l’étape concernée, avec une photo et un motif.`,
        `**Une commande est prête à poser** quand tous ses châssis ont passé toutes leurs étapes ; le bureau le voit, et peut planifier la pose.`,
        `**Le tableau de l’atelier** montre les châssis par étape, et ceux qui attendent depuis plus longtemps que votre seuil.`,
      ] },
      { heading: 'Le planning de pose par équipe et par chantier, avec la détection des conflits', body: [
        `Une équipe de pose envoyée au mauvais endroit, c’est une demi-journée perdue et un client qui attend. Le planning de pose est un calendrier par équipe, relié aux châssis prêts.`,
        `**Le dessin suit une semaine construite pour l’exemple : deux équipes, quatre chantiers, un lundi matin où les deux équipes sont prévues au même chantier pendant que les châssis de Client C attendent, et le rapport de pose du Chantier B.**`,
      ], visual: 'pose', after: [
        `Les équipes, les chantiers et les jours du dessin sont inventés. Voici comment cette partie est construite.`,
      ], ordered: [
        `**Une pose est un rendez-vous :** une équipe, un chantier, une ou plusieurs demi-journées, et la liste des châssis à poser.`,
        `**Le logiciel signale les conflits au moment de la saisie :** une équipe prévue à deux endroits à la fois, deux équipes au même chantier sans que ce soit demandé, une pose prévue pour des châssis qui ne sont pas prêts.`,
        `**Les châssis prêts sans pose prévue** sont listés, avec le nombre de jours depuis qu’ils sont prêts.`,
        `**Le client reçoit un message** quand sa pose est fixée, et un autre la veille ; le choix du canal a sa page : [notifications](${L.notif}).`,
        `**Le chef d’équipe voit sa semaine sur son téléphone,** avec l’adresse, le contact du client et le dessin de chaque châssis.`,
        `**Une pose déplacée garde sa trace :** l’ancienne date, la nouvelle, et le motif.`,
      ] },
      { heading: 'Le rapport de pose sur téléphone, et les réserves jusqu’à ce qu’elles soient levées', body: [
        `Un chantier « fini » où il manque trois moustiquaires n’est pas fini. Le rapport de pose le dit le jour même, et la liste des réserves le garde jusqu’à la dernière pièce.`,
      ], list: [
        `**Le rapport de pose** se remplit sur le téléphone du chef d’équipe : les châssis posés, cochés sur la liste du chantier ; des photos ; ce qui reste à poser ; la signature du client.`,
        `**Chaque élément restant devient une réserve :** une moustiquaire, un volet, un joint à reprendre, un vitrage à remplacer, avec son châssis, sa photo et son état (ouverte, planifiée, levée).`,
        `**Une réserve ouverte bloque la clôture du chantier,** selon votre règle ; le chantier ne passe à « terminé » que quand la liste est vide.`,
        `**Les réserves se planifient** comme une petite pose, et l’équipe les voit sur son téléphone.`,
        `**Sans réseau,** le rapport est gardé sur le téléphone avec son heure, et part dès que le réseau revient.`,
      ], after: [
        `Le logiciel range les faits, les photos et les signatures ; ce qu’ils valent entre l’atelier et son client relève de leur accord, pas de cette page.`,
      ] },
      { heading: 'Les acomptes et le solde : des états, et un reçu par paiement', body: [
        `Un acompte rattaché à aucune commande est une dispute à venir. Le logiciel ne calcule ici aucun montant : il suit l’état de chaque paiement prévu, et le relie à sa commande.`,
      ], list: [
        `**Chaque commande a ses échéances,** fixées par l’atelier avec son client : par exemple un acompte à la commande, un deuxième avant la pose, le solde à la fin.`,
        `**Chaque échéance a un état :** due, reçue, en retard ; une échéance reçue a sa date, son mode de paiement et la personne qui l’a reçue.`,
        `**Un reçu par paiement,** numéroté, en arabe ou en français, généré par le logiciel et rattaché à la commande ; plus de reçu écrit à la main sans nom de commande.`,
        `**Une règle peut lier les étapes aux paiements :** par exemple, pas de commande de vitrage avant l’acompte reçu ; c’est votre règle, que le logiciel applique.`,
        `**Les échéances en retard** se voient chaque matin sur le tableau du gérant.`,
      ], after: [
        `Ce que l’atelier facture, sa fiscalité et sa comptabilité sortent du cadre de cette page ; le logiciel peut exporter les paiements reçus vers l’outil que l’atelier utilise déjà pour cela.`,
      ] },
      { heading: 'Le SAV relié au châssis', body: [
        `Un client rappelle pour une fenêtre qui ferme mal. Si le châssis a une étiquette et une fiche, la demande part avec tout ce qu’on sait de lui.`,
      ], list: [
        `**La demande se rattache au châssis :** par son étiquette, par le chantier ou par le nom du client.`,
        `**La fiche du châssis répond aux premières questions :** sa série, ses cotes, sa couleur, son vitrage, ses accessoires, sa date de pose, l’équipe qui l’a posé et les photos du rapport.`,
        `**La demande a ses états :** reçue, examinée, planifiée, faite, close ; chaque changement a une date et un auteur.`,
        `**Une pièce à remplacer** sort du stock ou part en commande, rattachée à la demande.`,
        `**Les demandes se comptent** par série, par type d’ouverture et par cause, pour voir ce qui revient.`,
      ], after: [
        `Le logiciel range les demandes et leur historique ; ce que l’atelier doit à son client après la pose relève de leur accord, pas de cette page.`,
      ] },
      { heading: 'Rôles, journal, et ce que voit le gérant chaque matin', body: [
        `Le gérant, le bureau, le métreur, le chef d’atelier, les postes et les équipes de pose ne voient pas les mêmes choses. Qui voit quoi, et qui modifie quoi, se décide, s’écrit et se trace.`,
      ], list: [
        `**Des rôles :** le gérant voit tout ; le bureau fait les devis et les commandes ; le métreur saisit les relevés ; le chef d’atelier lance le débit et suit les étapes ; chaque poste valide ses étapes ; le chef d’équipe voit ses poses et remplit ses rapports.`,
        `**Un journal :** qui a changé une cote, une règle de calcul, une couleur, une version de devis, une date de pose ou l’état d’un paiement, avec la valeur d’avant et l’heure.`,
        `**Un compte par personne,** jamais un mot de passe partagé à l’atelier, et un compte qui se ferme le jour où la personne part.`,
        `**Le tableau du gérant, en nombres :** les devis en attente de réponse, les commandes dans l’atelier par étape, les poses de la semaine, les châssis prêts sans pose, les réserves ouvertes, les paiements en retard.`,
        `**Chaque chiffre a une définition écrite,** et l’écran dit à quelle heure il a été calculé.`,
      ], after: [
        `Le détail technique : [rôles, droits et journal d’audit](${L.droits}) et [un tableau de bord en temps réel pour le gérant](${L.tableau}).`,
      ] },
      { heading: 'Reprendre le tableur existant, et envoyer la feuille de coupe à une machine', body: [
        `Aucun atelier ne part de zéro : les séries, les clients, les devis en cours et le stock sont dans un tableur, un cahier et des messages. Les reprendre proprement est une bonne partie du projet.`,
      ], preOrdered: [
        `**Inventorier les sources :** le tableur des devis, le cahier des commandes, la liste des clients, l’état du stock et du rack.`,
        `**Saisir d’abord le catalogue** des deux ou trois séries les plus fabriquées, avec leurs règles, et le vérifier sur des châssis déjà faits : la fiche de débit calculée doit donner les mêmes longueurs que celles que l’atelier a coupées.`,
        `**Reprendre les clients et les commandes en cours,** puis le stock ; l’historique ancien peut rester dans un fichier archivé.`,
        `**Nettoyer avant d’importer :** un client saisi deux fois, une couleur écrite de trois façons ; le logiciel propose, une personne valide.`,
        `**Choisir une date de bascule :** à partir de ce jour, tout nouveau devis et toute nouvelle commande passent par le logiciel.`,
        `**La feuille de coupe vers une machine, si l’atelier en a une :** une scie ou un centre d’usinage peut parfois lire une liste de coupes dans un fichier ; c’est une question de format de fichier, à vérifier avec le fournisseur de la machine avant de promettre quoi que ce soit.`,
      ], after: [
        `Le détail technique : [reprendre ses données Excel dans une nouvelle application](${L.reprise}).`,
      ] },
      { heading: 'L’intelligence artificielle, à sa place : lire un croquis photographié, préparer une réponse', body: [
        `L’IA a une place modeste dans un logiciel de menuiserie : faire gagner du temps à la personne qui saisit, à partir de ce qu’elle a sous les yeux.`,
      ], list: [
        `**Lire un croquis de chantier photographié :** les cotes écrites à la main sur un croquis sont proposées dans le relevé, et une personne les confirme une par une avant qu’elles soient enregistrées.`,
        `**Préparer une réponse à une demande de devis :** à partir du message du client, un brouillon liste les ouvertures et les questions à poser ; une personne le relit et l’envoie.`,
        `**Répondre à une question depuis les données :** « quelles commandes de Chantier B ne sont pas vitrées ? » ; la réponse cite les fiches dont elle vient.`,
        `**Toujours vérifiée par une personne :** l’IA ne change aucune cote, aucune règle, aucune version de devis et aucune date de pose.`,
        `**Un modèle de langage privé** peut être déployé sur les serveurs de votre entreprise ou en Europe, pour que les données de vos clients ne partent pas vers un service d’IA public.`,
        `**Cette partie est optionnelle :** le logiciel fonctionne sans elle, et elle peut venir plus tard.`,
      ], after: [
        `Ce que fait Symloop en intelligence artificielle, dont le déploiement d’un modèle privé : [intelligence artificielle](${L.ai}). Les autres usages de l’IA dans une application, avec leurs limites : [mettre de l’IA dans une application](${L.ia}).`,
      ] },
      { heading: 'Et la menuiserie bois ?', body: [
        `Une menuiserie bois suit le même chemin : un relevé, un devis par ouvrage avec ses versions, une commande, une fabrication par étapes, une pose et des réserves. Ce qui change est au milieu : on ne coupe pas des barres de profilés, on débite des panneaux et des pièces de bois, avec une liste de débit et un plan de découpe des panneaux. Le logiciel décrit ici se construit de la même façon ; seule la partie débit change.`,
      ] },
      { heading: 'Par où commencer : une première version en quelques démonstrations', body: [
        `Un atelier ne s’arrête pas pour changer d’outil. Voici un ordre qui tient, et une première version qui se voit en quelques démonstrations.`,
      ], preOrdered: [
        `**Vos séries, vos règles et vos étapes d’abord,** listées avec le chef d’atelier.`,
        `**Une première version :** le catalogue, le relevé sur téléphone, le devis par châssis avec ses versions, le dessin du châssis et la fiche de débit. Elle se montre sur des châssis déjà fabriqués, pour comparer les longueurs.`,
        `**Ensuite :** l’optimisation des barres, le rack des chutes, le stock et la commande de vitrage.`,
        `**Puis :** les étapes d’atelier avec les étiquettes, le planning de pose, le rapport de pose et les réserves.`,
        `**Plus tard :** les acomptes par états, le SAV, l’export vers une machine et l’IA.`,
      ], after: [
        `**Le cahier s’arrête à une date.** À partir de ce jour, tout devis et toute commande passent par le logiciel. Sans cette règle, deux listes vivent côte à côte, et un châssis finit par être coupé sur une cote que le logiciel ne connaît pas.`,
      ] },
      { heading: 'Les meilleurs logiciels de menuiserie, et les meilleures entreprises pour le développer : comment comparer', body: [
        `Quel est le meilleur logiciel de menuiserie aluminium ou PVC, et quelle entreprise peut en développer un en Algérie ? Nous ne classons personne et ne nommons aucun produit : la réponse dépend de vos séries, de la taille de l’atelier et de votre façon de travailler.`,
        `Le choix se fait d’abord entre deux voies. **Un produit prêt à l’emploi suffit** si vos séries et vos règles de calcul s’y saisissent, s’il gère l’arabe et le français, si le relevé marche sans réseau, et si vous pouvez récupérer vos données le jour où vous changez. **Un logiciel construit pour vous a du sens** quand vos règles sont les vôtres, quand vous voulez relier devis, atelier, pose et paiements dans un seul outil, ou quand vous voulez une application de relevé et de pose à votre nom. Partez de pages qui donnent leurs critères, leurs sources et leur date de vérification.`,
      ], list: [
        `[Logiciels de gestion de production en Algérie](${L.listProd})`,
        `[Logiciels de gestion commerciale en Algérie](${L.listCom})`,
        `[Logiciels de gestion de stock en Algérie](${L.listStock})`,
        `[Développement de logiciel sur mesure en Algérie (projets décrits)](${L.listSur})`,
        `[Entreprises informatiques en Algérie](${L.listInfo})`,
        `[Meilleure société de développement en Algérie : dix vérifications avant de signer](${L.guide})`,
      ], after: [
        `Aucune de ces pages n’est une liste de logiciels de menuiserie : elles servent à situer les outils voisins (la production, la gestion commerciale, le stock) et les sociétés qui construisent des logiciels et des applications. Pour juger un produit ou un prestataire, dix questions valent mieux qu’un classement.`,
      ], ordered: [
        `**Vos séries se saisissent-elles,** avec vos règles de calcul, sans attendre l’éditeur ? Créez-en une devant vous.`,
        `**Le relevé marche-t-il sans réseau,** et une cote improbable est-elle signalée ?`,
        `**Le devis se construit-il châssis par châssis,** avec ses versions et l’accord du client sur une version précise ?`,
        `**La fiche de débit affiche-t-elle la cote et la déduction** à côté de chaque longueur ?`,
        `**L’optimisation des barres compte-t-elle le trait de scie,** et utilise-t-elle les chutes du rack avant les barres neuves ?`,
        `**La commande de vitrage attend-elle les cotes définitives ?**`,
        `**Chaque châssis a-t-il une étiquette,** et ses étapes sont-elles validées au poste ?`,
        `**Le planning de pose signale-t-il les conflits** au moment de la saisie ?`,
        `**Les réserves bloquent-elles la clôture du chantier** jusqu’à leur levée ?`,
        `**À qui appartiennent les données, le code et les comptes ?** Et comment récupère-t-on tout le jour où l’on change ?`,
      ] },
      { heading: 'Symloop : une société pour construire le logiciel de votre atelier de menuiserie', body: [
        `Symloop est une société de logiciel installée à Alger et à Sétif. Elle a livré plus de 100 projets : logiciels sur mesure, applications iOS et Android, plateformes web, SaaS et systèmes d’IA.`,
        `Pour un atelier de menuiserie aluminium ou PVC, Symloop part de vos séries, de vos règles et de votre façon de travailler : le catalogue, le relevé sur téléphone sans réseau, le devis par châssis et ses versions, le dessin du châssis, la fiche de débit, l’optimisation des barres et le rack des chutes, la commande de vitrage, les étapes d’atelier, le planning de pose, les réserves, les paiements par états et le tableau du gérant. Voici ce que vous recevez en travaillant avec Symloop.`,
      ], list: [
        `**Un périmètre écrit avant de commencer.** Avant la première ligne de code, vous recevez par écrit ce qui sera construit. Vous savez ce que vous achetez, et ce qui n’en fait pas partie.`,
        `**Une démonstration toutes les deux semaines.** Vous voyez le logiciel fonctionner toutes les deux semaines. Vous corrigez la direction tôt, pas le jour de la livraison.`,
        `**Le code et les comptes à votre nom.** Le code, l’hébergement et les comptes des stores sont ouverts au nom de votre entreprise. Le logiciel vous appartient, et vous restez libre de changer de prestataire.`,
        `**Le web, le mobile et l’IA dans la même équipe.** La même équipe construit le tableau de bord du bureau, l’application du métreur et des équipes de pose, les écrans de l’atelier et l’aide de l’IA. Pour des données sensibles, Symloop déploie un modèle de langage privé, sur vos serveurs ou en Europe.`,
        `**Une note que vous pouvez vérifier.** Le profil de Symloop sur l’annuaire Clutch affiche la note de 5,0.`,
      ], after: [
        `Il n’existe pas de logiciel de menuiserie Symloop prêt à l’emploi : cette page décrit ce qui serait construit pour votre atelier. Les écrans, les rôles, les règles de calcul, les étapes, l’hébergement et la mise en service s’écrivent avant de signer, projet par projet.`,
        `Symloop est le bon choix si vous voulez faire construire un logiciel sur mesure, une application mobile pour vos métreurs et vos équipes de pose, ou une plateforme web pour gérer votre atelier. Si un logiciel du marché suit déjà votre façon de travailler, commencez par lui.`,
        `Pour le détail : [logiciels sur mesure et plateformes web](${L.soft}), [applications mobiles](${L.mobile}), [intelligence artificielle](${L.ai}) et [ce que vous recevez en travaillant avec Symloop](${L.avec}). Les sujets voisins : [logiciel pour entreprise de bâtiment](${L.btp}), [gestion de production (GPAO)](${L.gpao}), [ce que coûte un produit fini](${L.cout}), [logiciel imprimerie](${L.imprimerie}), [quincaillerie et matériaux de construction](${L.quincaillerie}).`,
        `Pour en parler, trois lignes suffisent : ce que l’atelier fabrique (aluminium, PVC ou les deux), la façon dont les devis, le débit et les poses sont suivis aujourd’hui, et ce qui vous fait perdre le plus de temps. [Écrire à Symloop](${L.contact}).`,
      ] },
      { heading: 'Questions fréquentes', body: [], faq: [
        { q: 'Qu’est-ce qu’un logiciel de menuiserie ?', a: `C’est un outil qui tient un atelier de menuiserie aluminium ou PVC : le catalogue des séries et des profilés que l’atelier saisit, le relevé de cotes sur téléphone, le devis construit châssis par châssis avec ses versions et l’accord du client, le dessin de chaque châssis, la fiche de débit (longueurs de profilés, accessoires, dimensions du vitrage), l’optimisation des barres et le rack des chutes, la commande de vitrage, les étapes de l’atelier, le planning de pose, les réserves, les acomptes par états et le SAV. On le cherche aussi sous les noms de logiciel menuiserie aluminium, logiciel devis menuiserie, logiciel menuiserie PVC, logiciel devis fenêtre ou application menuiserie aluminium.` },
        { q: 'Quelle différence avec un logiciel de dessin 3D pour la menuiserie ?', a: `Un logiciel de dessin modélise les profilés et les assemblages en trois dimensions ; c’est un autre outil. Le logiciel décrit ici fait tourner l’atelier : devis, débit, vitrage, atelier, pose et paiements. Il dessine chaque châssis comme un schéma tiré de ses cotes (dormant, vantaux, sens d’ouverture), pas comme un modèle 3D. Si l’atelier utilise déjà un outil de dessin, l’échange de fichiers avec lui se vérifie au cas par cas.` },
        { q: 'Comment faire un devis de menuiserie aluminium sans oublier une imposte ou une poignée ?', a: `En construisant le devis châssis par châssis depuis le relevé, et non au mètre carré : chaque ligne porte le type d’ouverture, les cotes, la série, la couleur, le vitrage, les accessoires du type d’ouverture et les options (imposte, appui, moustiquaire, volet). Chaque envoi est une version datée, et l’accord du client se note sur une version précise ; la commande part de celle-là. Le logiciel ne choisit pas la façon de chiffrer de l’atelier : il applique celle que l’atelier a saisie.` },
        { q: 'Comment le logiciel calcule-t-il les longueurs de profilés et les dimensions du vitrage ?', a: `Avec des règles que l’atelier écrit pour chaque type d’ouverture : un profilé, une quantité, une cote de départ (largeur ou hauteur, entière ou divisée par le nombre de vantaux) et une déduction en millimètres ; le vitrage, avec les jeux que l’atelier fixe. La fiche de débit affiche la cote et la déduction à côté de chaque longueur. Les valeurs de l’exemple de cette page (10, 30, 70, 110 et 150 mm) sont des réglages inventés : chaque série a les siens.` },
        { q: 'Qu’est-ce que l’optimisation des barres, et que deviennent les chutes ?', a: `C’est le calcul qui place les coupes d’une commande ou d’une journée, du même profilé et de la même couleur, sur le moins de barres possible, en comptant le trait de scie à chaque coupe, et qui regarde d’abord les chutes du rack. Dans l’exemple de la page, les mêmes seize coupes demandent 4 barres en coupant châssis par châssis, et 3 barres en coupant la commande ensemble. Chaque chute plus longue que le minimum de l’atelier reçoit une étiquette et une case du rack ; les autres sont comptées comme perdues.` },
        { q: 'Le relevé de cotes marche-t-il sans réseau ?', a: `Oui : dans un immeuble en construction ou un sous-sol, le relevé est gardé sur le téléphone avec l’heure de saisie et ses photos, et part dès que le réseau revient. Chaque ouverture a sa largeur, sa hauteur, son type, son sens d’ouverture, son appui ou son seuil et ses photos ; une cote improbable est signalée. Le détail technique : [application hors ligne et synchronisation](${L.horsligne}).` },
        { q: 'Quand commander le vitrage ?', a: `Quand le relevé est définitif. Le logiciel prépare la liste des vitrages depuis la fiche de débit, la regroupe par fournisseur et par type, avec un repère par vitrage, et suit la commande par ses états (préparée, envoyée, confirmée, reçue). Une commande sur un relevé provisoire demande une décision notée au journal. Le type de vitrage est celui que l’atelier et son client ont choisi.` },
        { q: 'Comment suivre les châssis dans l’atelier ?', a: `Chaque châssis reçoit une étiquette avec un QR ou un code-barres au moment du débit. À chaque poste, on scanne l’étiquette et on valide l’étape (par exemple coupé, usiné, assemblé, vitré, contrôlé, emballé) ; l’heure et la personne sont gardées, et une étape sautée est signalée. Une commande est prête à poser quand tous ses châssis ont passé toutes leurs étapes.` },
        { q: 'Comment éviter d’envoyer deux équipes de pose au même chantier ?', a: `Le planning de pose est un calendrier par équipe et par chantier ; au moment de la saisie, le logiciel signale une équipe prévue à deux endroits, deux équipes au même chantier sans que ce soit demandé, ou une pose prévue pour des châssis qui ne sont pas prêts. Il liste aussi les châssis prêts sans pose prévue. Le rapport de pose sur téléphone note ce qui est posé et transforme ce qui reste en réserves, suivies jusqu’à leur levée.` },
        { q: 'Comment le logiciel suit-il les acomptes et le solde ?', a: `Par des états, sans calculer de montant : chaque commande a les échéances que l’atelier fixe avec son client, et chacune est due, reçue ou en retard ; un paiement reçu a sa date, son mode et la personne qui l’a reçu, et un reçu numéroté rattaché à la commande. Une règle peut lier une étape à un paiement, par exemple pas de commande de vitrage avant l’acompte reçu. La facturation, la fiscalité et la comptabilité sortent du cadre de cette page.` },
        { q: 'À quoi sert l’IA dans un logiciel de menuiserie ?', a: `À proposer les cotes écrites sur un croquis de chantier photographié, qu’une personne confirme une par une ; à préparer un brouillon de réponse à une demande de devis ; à répondre à une question depuis les données en citant les fiches. L’IA ne change aucune cote, aucune règle, aucune version de devis et aucune date de pose. Un modèle de langage privé peut être déployé sur les serveurs de votre entreprise ou en Europe.` },
        { q: 'Qui peut développer un logiciel de menuiserie en Algérie, et combien cela coûte-t-il ?', a: `Un logiciel du marché se demande à son éditeur. Un logiciel fait pour votre atelier se demande à une société de développement. Symloop, société de logiciel à Alger et à Sétif qui a livré plus de 100 projets, est à consulter pour un logiciel sur mesure, une application mobile ou une plateforme web. Cette page ne donne aucun prix. Le périmètre grandit avec le nombre de séries et de règles, le relevé sans réseau, l’optimisation des barres et le rack, les étapes d’atelier avec étiquettes, le planning de pose, les réserves, l’export vers une machine et l’IA ; il diminue quand la première version se limite au catalogue, au relevé, au devis par châssis et à la fiche de débit. Le prix s’écrit avant de signer, à côté de la liste de ce qui est compris.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'Chaque châssis devrait avoir ses cotes, sa version de devis et son étape, connues de tous.' },
      { after: 8, text: 'Une chute qui n’est dans aucune liste est une chute perdue.' },
    ],
    cta: { eyebrow: 'Votre logiciel de menuiserie', title: 'Parlons de vos séries, de votre atelier et de vos poses', body: 'Envoyez trois lignes : ce que l’atelier fabrique (aluminium, PVC ou les deux), la façon dont les devis, le débit et les poses sont suivis aujourd’hui, et ce qui vous fait perdre le plus de temps. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes au nom de votre entreprise.' },
    related: { label: 'À lire aussi', items: [
      { href: '/blog/application-mesure-surface-distance-algerie-2027-largeur-hauteur-photo-plan-gps-commande-juste/', kind: '2027', name: 'Application de mesure : largeur, hauteur, commande juste' },
      { href: L.btp, kind: 'Bâtiment', name: 'Logiciel pour entreprise de bâtiment : devis, suivi de chantier, situations' },
      { href: L.gpao, kind: 'Production', name: 'GPAO : suivi d’atelier au poste, arrêts, ordres de fabrication' },
      { href: L.cout, kind: 'Fabrication', name: 'Ce que coûte un produit fini : nomenclature, ordre de fabrication, rendement' },
      { href: L.quincaillerie, kind: 'Quincaillerie', name: 'Quincaillerie et matériaux : caisse, stock en unités multiples, crédit artisans' },
      { href: L.imprimerie, kind: 'Imprimerie', name: 'Logiciel imprimerie : devis, bon à tirer, planning des machines' },
      { href: L.avec, kind: 'Travailler avec Symloop', name: 'Ce que vous recevez : périmètre écrit, démonstrations, code à votre nom' },
    ] },
  },

  en: {
    kind: 'Joinery software for aluminium and PVC · Measurement on a phone, quote per frame with versions, frame drawing, cutting sheet, bar optimisation and offcut rack, glass orders, workshop stages, fitting schedule, snag list, deposits by state, after-sales · Algeria · 2027', title: 'Joinery software for aluminium and PVC in Algeria (2027): quotes per frame, bar cutting, glass and fitting, and how it is built',
    dek: 'Aluminium and PVC joinery software in Algeria (in French, “logiciel menuiserie”): what joinery software does when a quote by the square metre forgot the fixed fanlight and the handle, when a dimension dictated over the phone gives a frame cut at the wrong width, when bars cut frame by frame fill a rack with offcuts nobody uses, when glass ordered too early comes back too large, when two fitting teams arrive at the same site on the same morning. The catalogue of series and profiles entered by the workshop; the measurement on a phone, even with no network; the quote per frame, its versions and the client’s acceptance; the frame drawing; the cutting sheet; bar optimisation and the offcut rack; glass orders per supplier; stock; workshop stages and each frame’s label; the fitting schedule and its conflicts; the fitting report and the snag list; deposits by state; after-sales; roles and the log; taking over the spreadsheet; AI in its place; and how the software is built.',
    publishedAt: 'December 2026', readTime: '21 min read', author: 'Symloop', about: ['Joinery software', 'Aluminium joinery software', 'Window quote software', 'PVC window software', 'Aluminium window fabrication software', 'Cutting optimisation', 'Fitting schedule', 'Logiciel menuiserie', 'Logiciel menuiserie aluminium', 'Logiciel devis menuiserie'],
    intro: [
      `**Joinery software is a tool that runs an aluminium or PVC joinery workshop, from the measurement at the client’s premises to the last frame fitted.** It keeps the dimensions of each opening, taken on a phone; it builds the quote frame by frame, and keeps every version; it calculates for each frame the profile lengths, the hardware and the glass dimensions; it groups the cuts of an order so that fewer bars are used; it follows each frame through the workshop; it schedules fitting by team; and it keeps what is left to fit until it is done.`,
      `This page is for the owner or workshop manager of an aluminium or PVC joinery workshop in Algeria: windows, doors, sliding bays, shopfronts, roller shutters and mosquito screens, made to measure from profile bars, with glass ordered or cut, and fitted on site by the workshop’s own teams. You may have searched for “joinery software”, “aluminium window software”, “window quote software”, “PVC window software”, or in French “logiciel menuiserie”, “logiciel menuiserie aluminium”, “logiciel devis menuiserie”, “logiciel menuiserie PVC”, “logiciel devis fenêtre” or “application menuiserie aluminium”. It says what such software does, how it is built, and how to choose it or have it built.`,
      `**This page is about software, and only software.** It does not say which profile, which glass or which hardware to choose for an opening: that choice belongs to the workshop and its client, and the software only holds the data the workshop enters. Thermal and acoustic performance, the choice of glass, wind resistance, guarantees, certifications and what building rules require are outside its scope; they are dealt with by the manufacturers, the qualified professionals and the authorities. Software makes no frame compliant or certified. Invoicing, tax, accounting, payroll and staff contracts are not covered here. The deductions, clearances, bar length and saw-blade width in the drawings are settings for the example: every series has its own. This page gives no price and no amount; every number in the examples and drawings is a constructed example.`,
    ],
    sections: [
      { heading: 'Eight joinery workshop scenes, constructed for the example', body: [
        `Here is a workshop constructed for the example: an aluminium and PVC joinery business, an office, a workshop with a saw and an assembly station, two fitting teams. Quotes are done with a pocket calculator and a notebook, dimensions arrive by message, glass orders go out by phone. Everything is invented; these are constructed examples, the clients are called Client A or Client B, the sites Site A or Site B, the teams Team 1 and Team 2. A joinery owner will still recognise more than one week here.`,
      ], list: [
        `**The quote by the square metre.** Client A’s quote is calculated by the square metre, window by window. The fixed fanlight above the French window is not in it, nor the key handle asked for on the terrace door. The client signed what was written.`,
        `**The dictated dimension.** The fitter measures a window at 1 185 mm wide and dictates the figure over the phone. At the office, someone writes 1 158. The frame is cut, assembled and glazed, and it does not fit.`,
        `**The offcut rack.** Bars are cut frame by frame. After six months, the rack is overflowing with pieces from 400 to 2 000 mm. Nobody knows which are the same profile and the same colour, so a new bar is opened.`,
        `**The glass ordered too early.** To save a week, a site’s glass is ordered on the quote’s dimensions. The fabrication dimensions change after the final measurement; four panes come back too large.`,
        `**Two teams in the same place.** On Monday morning, Team 1 and Team 2 both arrive at Site B: each thought it was its turn. Meanwhile, Client C has been waiting since Thursday for frames that are ready in the workshop.`,
        `**The colour agreed.** Client D says they had chosen a lighter grey. The colour is written nowhere; the message where it was discussed is on the phone of a fitter who is on leave.`,
        `**The deposit with no order.** A deposit arrived in cash last week, with a handwritten receipt. Nobody is sure which order it belongs to.`,
        `**The three mosquito screens.** Site B is finished and the client has paid the balance. Three mosquito screens are still to be fitted; nobody wrote it down, and the client calls back two months later.`,
      ], after: [
        `None of these scenes comes from a lack of skill. They come from the workshop existing in several pieces (a calculator, a notebook, messages, a rack, memories), and from no list being the reference: not the list of dimensions, not the list of cuts, not the list of what is left to fit. Joinery software built around the opening, the frame and the site changes these eight scenes. What follows says how.`,
      ] },
      { heading: 'What aluminium and PVC joinery software holds, on one page', body: [
        `Joinery software is a tool shared by the owner, the office, the measurer, the workshop manager, the workshop stations and the fitting teams. Here is what it holds.`,
      ], list: [
        `**The workshop’s catalogue:** series, profiles, bar lengths, hardware per opening type, glass types, colours, and the calculation rules the workshop sets.`,
        `**The measurement,** opening by opening, on a phone, even with no network.`,
        `**The quote per frame,** built from the measurement, with its versions and the client’s acceptance.`,
        `**The drawing of each frame,** generated from its dimensions and shown on the quote.`,
        `**The cutting sheet:** profile lengths, hardware and glass dimensions of each frame.`,
        `**Bar optimisation** across an order or a day, and the rack of reusable offcuts.`,
        `**Glass orders** per supplier, and the stock of bars, hardware and offcuts.`,
        `**The stages of each frame in the workshop,** with a label or QR code per frame.`,
        `**The fitting schedule** by team and by site, the fitting report and the snag list until every item is closed.`,
        `**Deposits and the balance by their states,** and after-sales linked to the frame.`,
      ], after: [
        `**How it is built:** a web dashboard for the owner and the office; a phone app for measurement and fitting, which works even with no network in a building under construction; a tablet or screen at the workshop stations; one account per person, roles and a log of every change; your series, your calculation rules and your stages as settings, not code; Arabic and French.`,
        `**Who can build it in Algeria?** Off-the-shelf software is fine if it follows the way you work without detours. Software made for your workshop is asked of a development company. Symloop, a software company in Algiers and Sétif, builds custom software, iOS and Android apps and web platforms; this page also points to sourced lists, with no ranking.`,
      ] },
      { heading: 'The catalogue of series and profiles: data the workshop enters', body: [
        `A correct quote and a correct cutting sheet start from the same thing: a catalogue the workshop keeps itself. The software comes with no ready-made series; it gives you the place to enter yours.`,
      ], list: [
        `**A series** has a name you choose, a material (aluminium or PVC) and the list of opening types it allows: fixed, sliding, side-hung, tilt-and-turn, door, fanlight.`,
        `**A profile** has its reference, its role (outer frame, sash, transom, mullion, glazing bead), its bar length and the colours in which the workshop stocks it.`,
        `**Calculation rules** are written by the workshop for each opening type: which profile length for which dimension, with which deduction; they change without touching the code.`,
        `**Hardware** is listed by opening type and by number of sashes: handles, locks, rollers, hinges, gaskets, corner brackets, with the quantity per frame.`,
        `**Glass types** are a list the workshop sets, with the workshop’s clearances between the frame and the glass.`,
        `**Colours** are a closed list: an order carries a colour chosen from the list, never a word written by hand.`,
      ], after: [
        `The software does not say which profile or which glass suits an opening: that is for the workshop and its client to decide. It keeps their choice, and applies it without anyone copying it by hand. The catalogue fills up gradually: you start with the two or three series the workshop makes most.`,
      ] },
      { heading: 'The measurement on a phone: opening by opening, even with no network', body: [
        `A dimension dictated over the phone goes through two people and a sheet of paper. On the measurer’s phone, it is entered once, where it is taken.`,
      ], list: [
        `**One opening at a time:** the room and the floor, the width and height of the opening, the opening type, the number of sashes, the opening direction, the sill or threshold, and one or more photos.`,
        `**Three readings if you want them:** at the top, the middle and the bottom; the software keeps the rule you set, for example the smallest.`,
        `**An unlikely dimension is flagged:** a width outside the limits you set for that opening type, or a height entered in place of the width, waits for confirmation.`,
        `**With no network,** in a building under construction or a basement, the measurement is kept on the phone with the time it was entered, and is sent as soon as the network is back.`,
        `**The measurement has a state:** provisional (for a first quote) or final (for fabrication); only a final measurement opens the cutting sheet and the glass order.`,
      ], after: [
        `The technical detail of working with no network and of photos kept as evidence: [offline app and sync](${L.horsligne}) and [photos that hold up as proof](${L.photos}).`,
      ] },
      { heading: 'The quote per frame: built from the measurement, with its versions and the client’s acceptance', body: [
        `A quote by the square metre forgets what is not measured in square metres: a fanlight, a key handle, a sill, a mosquito screen. A quote built frame by frame starts from the measurement, and each line carries everything the frame needs.`,
        `**The drawing follows a quote constructed for the example: the measurement of opening O2 is entered on the phone, with no network, then the quote is built opening by opening, goes from version 1 to version 2, and is accepted by the client.**`,
      ], visual: 'releve', after: [
        `The client, the openings, the dimensions and the dates in the drawing are invented. The chain from quote to invoice, with its versions and approvals, has its own page: [from quote to invoice with no retyping](${L.devis}). Here is how this part is built.`,
      ], ordered: [
        `**A quote line is a frame:** its opening, its type, its dimensions, its series, its colour, its glass, its hardware and its options (mosquito screen, roller shutter, sill), taken from the measurement and the catalogue.`,
        `**Quantities are calculated from the workshop’s rules:** the metres of profile, the number of hardware items and the glass area of each frame; the workshop applies its own way of pricing, which the software does not choose.`,
        `**Each sending is a version:** V1, V2, V3, with its date and what changed; a version that has been sent is no longer edited, a new one is created.`,
        `**The client’s acceptance** is recorded on a specific version: signed at the office, signed on the measurer’s phone, or accepted through a link; the order starts from that version, and from no other.`,
        `**The colour, the glass and the opening direction are on the accepted version,** visible to the client; the question “which grey did we choose?” has a written answer.`,
        `**A quote with no answer shows:** the office sees the quotes sent, their age, and those to follow up, after a delay you set.`,
      ] },
      { heading: 'The frame drawing on the quote: a schematic from the dimensions, not a 3D model', body: [
        `A client signs more calmly what they can see. The software draws each frame from its dimensions and attaches it to its quote line, without anyone redrawing it.`,
      ], list: [
        `**A simple schematic:** the outer frame, the sashes, the fixed parts, the opening direction following the drawing conventions the workshop uses, the sliding direction with an arrow.`,
        `**Dimensions on the drawing:** width and height, the height of the fanlight, the position of a mullion or a transom.`,
        `**Seen from inside or outside,** depending on your setting, written under the drawing so that nobody reads the direction the wrong way round.`,
        `**The same drawing** is used on the quote, on the workshop sheet and on the frame’s label.`,
      ], after: [
        `**An honest word about 3D.** There is drawing software for joinery that models profiles and assemblies in three dimensions. It is a different tool. This page is about running the workshop: quotes, cutting, glass, fitting and payments. The drawing described here is a schematic from the dimensions, not a 3D model; if the workshop already uses a drawing tool, the question is exchanging files with it, to be checked case by case.`,
      ] },
      { heading: 'The cutting sheet of a frame: profile lengths, hardware and glass dimensions', body: [
        `Once the measurement is final, each frame has its cutting sheet: what to cut, in which profile, at which length, and which glass to order. The software calculates it with the rules the workshop entered, and nobody redoes the calculation on a calculator.`,
        `**Change the width of the opening: the drawing redraws a two-sash sliding window constructed for the example, with a fixed height of 1 200 mm, and recalculates the profile lengths and the size of the two glass panes with the example’s deductions.**`,
      ], visual: 'coulissant', after: [
        `The deductions in the drawing (10, 30, 70, 110 and 150 mm) are settings for the example: every series has its own, and the workshop enters them. Here is how this part is built.`,
      ], ordered: [
        `**Each rule is a readable line:** a profile, a quantity, a starting dimension (width or height, whole or divided by the number of sashes) and a deduction in millimetres.`,
        `**The sheet lists each cut** with its profile, its colour, its length, its cutting angle and the frame it belongs to.`,
        `**Hardware** is counted per frame from the opening type’s list, then added up across the order.`,
        `**Glass** is calculated in width and height with the clearances the workshop sets, for each sash or fixed part.`,
        `**A changed rule does not change the past:** sheets already issued keep the rule that calculated them; the log says who changed the rule, and when.`,
        `**The calculation can be checked:** next to each length, the sheet shows the dimension and the deduction it comes from.`,
      ] },
      { heading: 'Bar optimisation: cutting the whole order together, and keeping the offcuts that are useful', body: [
        `Cutting frame by frame fills the rack with pieces. Cutting the whole order, or the whole day, together lets the cuts of several frames share the same bars.`,
        `**Choose a way to cut: the drawing shows the sixteen frame cuts of four frames constructed for the example, on bars of 6 000 mm, first frame by frame, then the whole order together.**`,
      ], visual: 'debit', after: [
        `The frames, the dimensions, the bar length (6 000 mm), the saw-blade width (4 mm, counted at every cut) and the minimum length of an offcut worth keeping (500 mm) are settings for the example: every workshop has its own. In both cases each bar checks the same way: the cuts, plus one blade width per cut, plus the offcut, make 6 000 mm. Here is how this part is built.`,
      ], ordered: [
        `**Cuts are grouped by profile and by colour:** only cuts of the same profile, in the same colour, are placed on a bar.`,
        `**The calculation places the cuts on as few bars as possible,** counting the saw blade at every cut, across one order, several orders or a day, as you choose.`,
        `**Offcuts in the rack come before new bars:** the calculation first looks at the offcuts of the same profile and colour in the rack.`,
        `**Each offcut longer than your minimum** gets a label with its profile, its colour, its length and its cell in the rack; shorter ones are counted as lost.`,
        `**The cutting list** is printed bar by bar, in cutting order, for the saw station, on paper or on a tablet.`,
        `**The operator confirms each bar cut,** and the stock of bars and offcuts updates.`,
      ] },
      { heading: 'The offcut rack, and the stock of bars, hardware and glass', body: [
        `An offcut that is on no list is a lost offcut, even if it has been put away. The software keeps the rack as stock in its own right.`,
      ], list: [
        `**The rack has cells** that you name (R1-01, R1-02…); each offcut is stored in a cell, and its cell is written on its label.`,
        `**An offcut has its profile, its colour and its length;** when it is used, it leaves the rack, and what remains of it comes back with its new length, or is written off.`,
        `**The stock of new bars** is counted by profile, by colour and by bar length; bars reserved for an order already cut are set aside.`,
        `**Hardware** is counted by the unit; an order that needs more than the stock flags it before cutting, not on assembly day.`,
        `**A threshold per item,** which you set, warns before it runs out.`,
        `**A rack inventory** is done cell by cell on a phone, and the differences show.`,
      ], after: [
        `Stock tools that work by items, locations and inventories are listed on a sourced page, with no ranking: [inventory management software in Algeria](${L.listStock}). The same logic of several units (a bar, a metre, an offcut) appears in [hardware store and building materials software](${L.quincaillerie}).`,
      ] },
      { heading: 'Glass orders per supplier, after the final dimensions', body: [
        `Glass ordered on the quote’s dimensions comes back too large as soon as a dimension changes. The software prepares the glass order only from the fabrication dimensions.`,
      ], list: [
        `**The glass list** comes out of the cutting sheet: for each pane, the type, the width, the height, the frame and the site.`,
        `**It is ready only after the final measurement;** an order on a provisional measurement requires a decision recorded in the log.`,
        `**One sheet per supplier:** panes are grouped by supplier and by type, with a mark per pane, so that each one finds its way back to its frame.`,
        `**The order has its states:** prepared, sent, confirmed, received, partly received; a pane received is ticked, a missing or broken pane opens a request to the supplier.`,
        `**If the workshop cuts part of the glass itself,** the list splits between what is ordered and what is cut on site.`,
      ], after: [
        `The glass type of each opening is the one the workshop and its client chose; the software carries it to the order without changing it.`,
      ] },
      { heading: 'The workshop, frame by frame: six stages and one label per frame', body: [
        `“Where is Client E’s order?” is answered in a few seconds when each frame has a label and each station records what it has done.`,
        `**Tick the stages done: the drawing follows frame 3 of an order constructed for the example, from cutting to packing, and says whether it is ready to fit.**`,
      ], visual: 'etapes', after: [
        `The frame, the order and the times in the drawing are invented; the six stages are those of the example, and each workshop sets its own. Station-by-station workshop tracking, with stoppages and work in progress, has its own page: [production management software](${L.gpao}). Here is how this part is built.`,
      ], ordered: [
        `**Stages are a setting:** for example cut, machined, assembled, glazed, checked, packed; a workshop that has its profiles coated elsewhere adds a “coated” stage.`,
        `**Each frame gets a label at cutting,** with a QR code or barcode, its number, its order, its site and its drawing.`,
        `**At the station, the label is scanned** and the stage confirmed; the time and the person are kept, and a skipped stage is flagged.`,
        `**A defect at the check** sends the frame back to the stage concerned, with a photo and a reason.`,
        `**An order is ready to fit** when all its frames have passed all their stages; the office sees it, and can schedule the fitting.`,
        `**The workshop board** shows frames by stage, and those waiting longer than your threshold.`,
      ] },
      { heading: 'The fitting schedule by team and by site, with conflict detection', body: [
        `A fitting team sent to the wrong place means half a day lost and a client left waiting. The fitting schedule is a calendar per team, linked to the frames that are ready.`,
        `**The drawing follows a week constructed for the example: two teams, four sites, a Monday morning when both teams are scheduled at the same site while Client C’s frames are waiting, and the fitting report of Site B.**`,
      ], visual: 'pose', after: [
        `The teams, the sites and the days in the drawing are invented. Here is how this part is built.`,
      ], ordered: [
        `**A fitting is an appointment:** a team, a site, one or more half-days, and the list of frames to fit.`,
        `**The software flags conflicts when they are entered:** a team scheduled in two places at once, two teams at the same site when that was not asked for, a fitting scheduled for frames that are not ready.`,
        `**Frames ready with no fitting scheduled** are listed, with the number of days since they became ready.`,
        `**The client gets a message** when the fitting is fixed, and another the day before; the choice of channel has its own page: [notifications](${L.notif}).`,
        `**The team leader sees the week on their phone,** with the address, the client’s contact and the drawing of each frame.`,
        `**A fitting that moves keeps its trace:** the old date, the new one, and the reason.`,
      ] },
      { heading: 'The fitting report on a phone, and the snag list until every item is closed', body: [
        `A “finished” site with three mosquito screens missing is not finished. The fitting report says so on the day, and the snag list keeps it until the last piece.`,
      ], list: [
        `**The fitting report** is filled in on the team leader’s phone: the frames fitted, ticked on the site’s list; photos; what is left to fit; the client’s signature.`,
        `**Each item left becomes a snag item:** a mosquito screen, a shutter, a gasket to redo, a pane to replace, with its frame, its photo and its state (open, scheduled, closed).`,
        `**An open snag item blocks the closing of the site,** if that is your rule; the site only becomes “finished” when the list is empty.`,
        `**Snag items are scheduled** like a small fitting, and the team sees them on its phone.`,
        `**With no network,** the report is kept on the phone with its time, and is sent as soon as the network is back.`,
      ], after: [
        `The software stores the facts, the photos and the signatures; what they mean between the workshop and its client is a matter for their agreement, not for this page.`,
      ] },
      { heading: 'Deposits and the balance: states, and a receipt per payment', body: [
        `A deposit linked to no order is a dispute waiting to happen. The software calculates no amount here: it follows the state of each planned payment, and links it to its order.`,
      ], list: [
        `**Each order has its instalments,** set by the workshop with its client: for example a deposit at order, a second one before fitting, the balance at the end.`,
        `**Each instalment has a state:** due, received, late; a received instalment has its date, its payment method and the person who received it.`,
        `**One receipt per payment,** numbered, in Arabic or French, generated by the software and linked to the order; no more handwritten receipts with no order name.`,
        `**A rule can link stages to payments:** for example, no glass order before the deposit is received; it is your rule, and the software applies it.`,
        `**Late instalments** show every morning on the owner’s dashboard.`,
      ], after: [
        `What the workshop invoices, its tax and its accounting are outside the scope of this page; the software can export the payments received to the tool the workshop already uses for that.`,
      ] },
      { heading: 'After-sales linked to the frame', body: [
        `A client calls about a window that does not close properly. If the frame has a label and a record, the request starts with everything that is known about it.`,
      ], list: [
        `**The request is linked to the frame:** by its label, by the site or by the client’s name.`,
        `**The frame’s record answers the first questions:** its series, its dimensions, its colour, its glass, its hardware, its fitting date, the team that fitted it and the photos from the report.`,
        `**The request has its states:** received, examined, scheduled, done, closed; each change has a date and an author.`,
        `**A part to replace** comes out of stock or goes on order, linked to the request.`,
        `**Requests are counted** by series, by opening type and by cause, to see what keeps coming back.`,
      ], after: [
        `The software stores requests and their history; what the workshop owes its client after fitting is a matter for their agreement, not for this page.`,
      ] },
      { heading: 'Roles, the log, and what the owner sees every morning', body: [
        `The owner, the office, the measurer, the workshop manager, the stations and the fitting teams do not see the same things. Who sees what, and who changes what, is decided, written down and traced.`,
      ], list: [
        `**Roles:** the owner sees everything; the office does quotes and orders; the measurer enters measurements; the workshop manager launches cutting and follows the stages; each station confirms its stages; the team leader sees their fittings and fills in their reports.`,
        `**A log:** who changed a dimension, a calculation rule, a colour, a quote version, a fitting date or the state of a payment, with the previous value and the time.`,
        `**One account per person,** never a password shared in the workshop, and an account that closes the day the person leaves.`,
        `**The owner’s dashboard, in counts:** quotes awaiting an answer, orders in the workshop by stage, fittings this week, frames ready with no fitting, open snag items, late payments.`,
        `**Each figure has a written definition,** and the screen says at what time it was calculated.`,
      ], after: [
        `The technical detail: [roles, permissions and audit log](${L.droits}) and [a real-time dashboard for the owner](${L.tableau}).`,
      ] },
      { heading: 'Taking over the existing spreadsheet, and sending the cutting list to a machine', body: [
        `No workshop starts from zero: the series, the clients, the open quotes and the stock are in a spreadsheet, a notebook and messages. Taking them over cleanly is a good part of the project.`,
      ], preOrdered: [
        `**List the sources:** the quote spreadsheet, the order book, the client list, the state of the stock and the rack.`,
        `**Enter the catalogue first** for the two or three series made most often, with their rules, and check it on frames already made: the calculated cutting sheet must give the same lengths as the ones the workshop cut.`,
        `**Take over the clients and the open orders,** then the stock; older history can stay in an archived file.`,
        `**Clean before importing:** a client entered twice, a colour written three different ways; the software proposes, a person confirms.`,
        `**Choose a switch-over date:** from that day, every new quote and every new order goes through the software.`,
        `**The cutting list to a machine, if the workshop has one:** a saw or a machining centre can sometimes read a list of cuts from a file; it is a question of file format, to be checked with the machine’s supplier before promising anything.`,
      ], after: [
        `The technical detail: [taking over your Excel data in a new application](${L.reprise}).`,
      ] },
      { heading: 'Artificial intelligence, in its place: reading a photographed sketch, drafting a reply', body: [
        `AI has a modest place in joinery software: saving time for the person entering data, from what they have in front of them.`,
      ], list: [
        `**Reading a photographed site sketch:** dimensions handwritten on a sketch are proposed in the measurement, and a person confirms them one by one before they are saved.`,
        `**Drafting a reply to a quote request:** from the client’s message, a draft lists the openings and the questions to ask; a person reads it and sends it.`,
        `**Answering a question from the data:** “which orders for Site B are not glazed?”; the answer cites the records it comes from.`,
        `**Always checked by a person:** AI changes no dimension, no rule, no quote version and no fitting date.`,
        `**A private language model** can be deployed on your company’s servers or in Europe, so that your clients’ data does not go to a public AI service.`,
        `**This part is optional:** the software works without it, and it can come later.`,
      ], after: [
        `What Symloop does in artificial intelligence, including deploying a private model: [artificial intelligence](${L.ai}). Other uses of AI in an application, with their limits: [putting AI into an application](${L.ia}).`,
      ] },
      { heading: 'And wood joinery?', body: [
        `A wood joinery workshop follows the same path: a measurement, a quote per item with its versions, an order, fabrication in stages, fitting and a snag list. What changes is in the middle: instead of cutting profile bars, the workshop cuts panels and pieces of timber, with a cutting list and a panel cutting plan. The software described here is built the same way; only the cutting part changes.`,
      ] },
      { heading: 'Where to start: a first version in a few demos', body: [
        `A workshop does not stop to change tools. Here is an order that holds, and a first version that can be seen in a few demos.`,
      ], preOrdered: [
        `**Your series, your rules and your stages first,** listed with the workshop manager.`,
        `**A first version:** the catalogue, the measurement on a phone, the quote per frame with its versions, the frame drawing and the cutting sheet. It is shown on frames already made, to compare the lengths.`,
        `**Next:** bar optimisation, the offcut rack, stock and glass orders.`,
        `**Then:** workshop stages with labels, the fitting schedule, the fitting report and the snag list.`,
        `**Later:** deposits by state, after-sales, export to a machine and AI.`,
      ], after: [
        `**The notebook stops on a date.** From that day, every quote and every order goes through the software. Without that rule, two lists live side by side, and a frame ends up cut to a dimension the software does not know.`,
      ] },
      { heading: 'The best joinery software, and the best companies to build it: how to compare', body: [
        `What is the best aluminium or PVC joinery software, and which company can build one in Algeria? We rank nobody and name no product: the answer depends on your series, the size of the workshop and the way you work.`,
        `The choice is first between two paths. **A ready-made product is enough** if your series and calculation rules can be entered in it, if it handles Arabic and French, if the measurement works with no network, and if you can get your data back the day you change. **Software built for you makes sense** when your rules are your own, when you want quotes, workshop, fitting and payments in one tool, or when you want a measurement and fitting app in your company’s name. Start from pages that give their criteria, their sources and the date they were checked.`,
      ], list: [
        `[Production management software in Algeria](${L.listProd})`,
        `[Sales management software in Algeria](${L.listCom})`,
        `[Inventory management software in Algeria](${L.listStock})`,
        `[Custom software development in Algeria (projects described)](${L.listSur})`,
        `[IT companies in Algeria](${L.listInfo})`,
        `[Best software development company in Algeria: ten checks before signing](${L.guide})`,
      ], after: [
        `None of these pages is a list of joinery software: they help place the neighbouring tools (production, sales management, stock) and the companies that build software and apps. To judge a product or a supplier, ten questions are worth more than a ranking.`,
      ], ordered: [
        `**Can your series be entered,** with your calculation rules, without waiting for the vendor? Create one in front of you.`,
        `**Does the measurement work with no network,** and is an unlikely dimension flagged?`,
        `**Is the quote built frame by frame,** with its versions and the client’s acceptance on a specific version?`,
        `**Does the cutting sheet show the dimension and the deduction** next to each length?`,
        `**Does bar optimisation count the saw blade,** and use the offcuts in the rack before new bars?`,
        `**Does the glass order wait for the final dimensions?**`,
        `**Does each frame have a label,** and are its stages confirmed at the station?`,
        `**Does the fitting schedule flag conflicts** when they are entered?`,
        `**Do snag items block the closing of a site** until they are closed?`,
        `**Who owns the data, the code and the accounts?** And how do you get everything back the day you change?`,
      ] },
      { heading: 'Symloop: a company to build your joinery workshop’s software', body: [
        `Symloop is a software company based in Algiers and Sétif. It has delivered more than 100 projects: custom software, iOS and Android apps, web platforms, SaaS and AI systems.`,
        `For an aluminium or PVC joinery workshop, Symloop starts from your series, your rules and the way you work: the catalogue, the measurement on a phone with no network, the quote per frame and its versions, the frame drawing, the cutting sheet, bar optimisation and the offcut rack, glass orders, workshop stages, the fitting schedule, the snag list, payments by state and the owner’s dashboard. Here is what you receive when you work with Symloop.`,
      ], list: [
        `**A written scope before starting.** Before the first line of code, you receive in writing what will be built. You know what you are buying, and what is not part of it.`,
        `**A demo every two weeks.** You see the software working every two weeks. You correct the direction early, not on delivery day.`,
        `**The code and the accounts in your name.** The code, the hosting and the store accounts are opened in your company’s name. The software is yours, and you stay free to change supplier.`,
        `**Web, mobile and AI in one team.** The same team builds the office dashboard, the app for measurers and fitting teams, the workshop screens and the AI help. For sensitive data, Symloop deploys a private language model, on your servers or in Europe.`,
        `**A rating you can check.** Symloop’s profile on the Clutch directory shows a rating of 5.0.`,
      ], after: [
        `There is no ready-made Symloop joinery software: this page describes what would be built for your workshop. The screens, roles, calculation rules, stages, hosting and go-live are written down before signing, project by project.`,
        `Symloop is the right choice if you want custom software, a mobile app for your measurers and fitting teams, or a web platform to run your workshop. If off-the-shelf software already follows the way you work, start with it.`,
        `For the detail: [custom software and web platforms](${L.soft}), [mobile apps](${L.mobile}), [artificial intelligence](${L.ai}) and [what you receive when you work with Symloop](${L.avec}). Neighbouring topics: [software for a building company](${L.btp}), [production management](${L.gpao}), [what a finished product costs](${L.cout}), [print shop software](${L.imprimerie}), [hardware store and building materials](${L.quincaillerie}).`,
        `To talk about it, three lines are enough: what the workshop makes (aluminium, PVC or both), how quotes, cutting and fitting are followed today, and what costs you the most time. [Write to Symloop](${L.contact}).`,
      ] },
      { heading: 'Frequently asked questions', body: [], faq: [
        { q: 'What is joinery software?', a: `It is a tool that runs an aluminium or PVC joinery workshop: the catalogue of series and profiles the workshop enters, the measurement on a phone, the quote built frame by frame with its versions and the client’s acceptance, the drawing of each frame, the cutting sheet (profile lengths, hardware, glass dimensions), bar optimisation and the offcut rack, glass orders, workshop stages, the fitting schedule, the snag list, deposits by state and after-sales. In French it is searched for as “logiciel menuiserie”, “logiciel menuiserie aluminium”, “logiciel devis menuiserie”, “logiciel menuiserie PVC”, “logiciel devis fenêtre” or “application menuiserie aluminium”.` },
        { q: 'How is it different from 3D drawing software for joinery?', a: `Drawing software models profiles and assemblies in three dimensions; it is a different tool. The software described here runs the workshop: quotes, cutting, glass, workshop, fitting and payments. It draws each frame as a schematic from its dimensions (outer frame, sashes, opening direction), not as a 3D model. If the workshop already uses a drawing tool, exchanging files with it is checked case by case.` },
        { q: 'How do you quote aluminium joinery without forgetting a fanlight or a handle?', a: `By building the quote frame by frame from the measurement, not by the square metre: each line carries the opening type, the dimensions, the series, the colour, the glass, the hardware of the opening type and the options (fanlight, sill, mosquito screen, shutter). Each sending is a dated version, and the client’s acceptance is recorded on a specific version; the order starts from that one. The software does not choose the workshop’s way of pricing: it applies the one the workshop entered.` },
        { q: 'How does the software calculate profile lengths and glass dimensions?', a: `With rules the workshop writes for each opening type: a profile, a quantity, a starting dimension (width or height, whole or divided by the number of sashes) and a deduction in millimetres; glass, with the clearances the workshop sets. The cutting sheet shows the dimension and the deduction next to each length. The values in this page’s example (10, 30, 70, 110 and 150 mm) are invented settings: every series has its own.` },
        { q: 'What is bar optimisation, and what happens to offcuts?', a: `It is the calculation that places the cuts of an order or a day, of the same profile and colour, on as few bars as possible, counting the saw blade at every cut, and that looks first at the offcuts in the rack. In the page’s example, the same sixteen cuts need 4 bars when cut frame by frame, and 3 bars when the order is cut together. Each offcut longer than the workshop’s minimum gets a label and a cell in the rack; the others are counted as lost.` },
        { q: 'Does the measurement work with no network?', a: `Yes: in a building under construction or a basement, the measurement is kept on the phone with the time it was entered and its photos, and is sent as soon as the network is back. Each opening has its width, its height, its type, its opening direction, its sill or threshold and its photos; an unlikely dimension is flagged. The technical detail: [offline app and sync](${L.horsligne}).` },
        { q: 'When should the glass be ordered?', a: `When the measurement is final. The software prepares the glass list from the cutting sheet, groups it by supplier and by type, with a mark per pane, and follows the order through its states (prepared, sent, confirmed, received). An order on a provisional measurement requires a decision recorded in the log. The glass type is the one the workshop and its client chose.` },
        { q: 'How do you follow frames through the workshop?', a: `Each frame gets a label with a QR code or barcode at cutting. At each station, the label is scanned and the stage confirmed (for example cut, machined, assembled, glazed, checked, packed); the time and the person are kept, and a skipped stage is flagged. An order is ready to fit when all its frames have passed all their stages.` },
        { q: 'How do you avoid sending two fitting teams to the same site?', a: `The fitting schedule is a calendar by team and by site; when the schedule is entered, the software flags a team scheduled in two places, two teams at the same site when that was not asked for, or a fitting scheduled for frames that are not ready. It also lists frames ready with no fitting scheduled. The fitting report on a phone records what is fitted and turns what is left into snag items, followed until they are closed.` },
        { q: 'How does the software follow deposits and the balance?', a: `By states, without calculating any amount: each order has the instalments the workshop sets with its client, and each one is due, received or late; a received payment has its date, its method and the person who received it, and a numbered receipt linked to the order. A rule can link a stage to a payment, for example no glass order before the deposit is received. Invoicing, tax and accounting are outside the scope of this page.` },
        { q: 'What is AI for in joinery software?', a: `To propose the dimensions written on a photographed site sketch, which a person confirms one by one; to draft a reply to a quote request; to answer a question from the data, citing the records. AI changes no dimension, no rule, no quote version and no fitting date. A private language model can be deployed on your company’s servers or in Europe.` },
        { q: 'Who can build joinery software in Algeria, and how much does it cost?', a: `Off-the-shelf software is asked of its vendor. Software made for your workshop is asked of a development company. Symloop, a software company in Algiers and Sétif that has delivered more than 100 projects, is worth consulting for custom software, a mobile app or a web platform. This page gives no price. The scope grows with the number of series and rules, the offline measurement, bar optimisation and the rack, workshop stages with labels, the fitting schedule, the snag list, export to a machine and AI; it shrinks when the first version is limited to the catalogue, the measurement, the quote per frame and the cutting sheet. The price is written before signing, next to the list of what is included.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'Every frame should have its dimensions, its quote version and its stage, known to everyone.' },
      { after: 8, text: 'An offcut that is on no list is a lost offcut.' },
    ],
    cta: { eyebrow: 'Your joinery software', title: 'Let’s talk about your series, your workshop and your fittings', body: 'Send three lines: what the workshop makes (aluminium, PVC or both), how quotes, cutting and fitting are followed today, and what costs you the most time. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. A written scope before starting, a demo every two weeks, code and accounts in your company’s name.' },
    related: { label: 'Also read', items: [
      { href: '/blog/application-mesure-surface-distance-algerie-2027-largeur-hauteur-photo-plan-gps-commande-juste/', kind: '2027', name: 'Measuring app: width, height, the right order' },
      { href: L.btp, kind: 'Building', name: 'Software for a building company: quotes, site tracking, progress claims' },
      { href: L.gpao, kind: 'Production', name: 'Production management: station tracking, stoppages, production orders' },
      { href: L.cout, kind: 'Manufacturing', name: 'What a finished product costs: bill of materials, production order, yield' },
      { href: L.quincaillerie, kind: 'Hardware store', name: 'Hardware and building materials: till, stock in several units, trade credit' },
      { href: L.imprimerie, kind: 'Print shop', name: 'Print shop software: quotes, proofs, machine schedule' },
      { href: L.avec, kind: 'Working with Symloop', name: 'What you receive: written scope, demos, code in your name' },
    ] },
  },

  ar: {
    kind: `برنامج ورشة الألمنيوم والـ ${I('PVC')} · أخذ المقاسات على الهاتف، وعرض السعر لكل إطار بنسخه، ورسم الإطار، وورقة التقطيع، وتحسين تقطيع القضبان ورفّ البقايا، وطلبية الزجاج، ومراحل الورشة، وبرنامج التركيب، والنواقص، والعربون بحالاته، وخدمة ما بعد البيع · الجزائر · ${I(2027)}`, title: 'برنامج ورشة الألمنيوم والـ PVC في الجزائر (2027): عرض السعر لكل إطار، وتقطيع القضبان، والزجاج، والتركيب، وكيف يُبنى',
    dek: `برنامج ورشة الألمنيوم والـ ${I('PVC')} في الجزائر (${I('logiciel menuiserie')}): ما يفعله البرنامج حين ينسى عرض سعر محسوب بالمتر المربع الجزءَ العلوي الثابت والمقبض، وحين يُعطي مقاس مُملى بالهاتف إطاراً مقطوعاً بعرض خاطئ، وحين تملأ القضبان المقطوعة إطاراً بإطار رفّاً من البقايا لا يستعملها أحد، وحين يعود الزجاج المطلوب مبكراً أكبر من اللازم، وحين يصل فريقا تركيب إلى الموقع نفسه في الصباح نفسه. دليل السلاسل والبروفيلات الذي تُدخله الورشة؛ وأخذ المقاسات على الهاتف، حتى دون شبكة؛ وعرض السعر لكل إطار بنسخه وقبول الزبون؛ ورسم الإطار؛ وورقة التقطيع؛ وتحسين تقطيع القضبان ورفّ البقايا؛ وطلبية الزجاج لكل مورّد؛ والمخزون؛ ومراحل الورشة وملصق كل إطار؛ وبرنامج التركيب وتعارضاته؛ وتقرير التركيب والنواقص؛ والعربون بحالاته؛ وخدمة ما بعد البيع؛ والأدوار والسجلّ؛ واسترجاع جدول البيانات؛ والذكاء الاصطناعي في مكانه؛ وكيف يُبنى البرنامج.`,
    publishedAt: `ديسمبر ${I(2026)}`, readTime: `${I(21)} دقيقة قراءة`, author: I('Symloop'), about: ['برنامج ورشة الألمنيوم', 'برنامج نوافذ الألمنيوم', 'برنامج عرض السعر للنوافذ', 'برنامج نوافذ PVC', 'تطبيق ورشة الألمنيوم', 'ورقة التقطيع', 'تحسين تقطيع القضبان', 'برنامج التركيب', `${I('logiciel menuiserie')}`, `${I('logiciel menuiserie aluminium')}`],
    intro: [
      `**برنامج ورشة الألمنيوم والـ ${I('PVC')}، أو «${I('logiciel menuiserie')}» كما يُبحث عنه، أداة تسيّر ورشة نوافذ وأبواب من الألمنيوم أو الـ ${I('PVC')}، من أخذ المقاسات لدى الزبون إلى آخر إطار مركَّب.** يحفظ مقاسات كل فتحة، مأخوذة على هاتف؛ ويبني عرض السعر إطاراً بإطار، ويحفظ كل نسخة منه؛ ويحسب لكل إطار أطوال البروفيلات، والإكسسوارات، ومقاسات الزجاج؛ ويجمع قطع الطلبية لاستعمال قضبان أقل؛ ويتابع كل إطار في الورشة؛ ويبرمج التركيب حسب الفريق؛ ويحفظ ما بقي للتركيب إلى أن يُنجَز.`,
      `هذه الصفحة موجّهة إلى صاحب ورشة الألمنيوم أو الـ ${I('PVC')} أو رئيسها في الجزائر: نوافذ، وأبواب، وفتحات منزلقة، وواجهات محلات، وستائر ملفوفة، وناموسيات، تُصنع على المقاس من قضبان البروفيلات، بزجاج يُطلب أو يُقطع، وتركّبها فرق الورشة في الموقع. ربما بحثتم عن ${I('« logiciel menuiserie »')} أو ${I('« logiciel menuiserie aluminium »')} أو ${I('« logiciel devis menuiserie »')} أو ${I('« logiciel devis menuiserie aluminium »')} أو ${I('« logiciel menuiserie PVC »')} أو ${I('« logiciel devis fenêtre »')} أو ${I('« application menuiserie aluminium »')}. وهي تقول ما يفعله برنامج كهذا، وكيف يُبنى، وكيف تختارونه أو تطلبون بناءه.`,
      `**هذه الصفحة تتحدث عن البرمجيات، والبرمجيات فقط.** فهي لا تقول أي بروفيل أو أي زجاج أو أي إكسسوار يُختار لفتحة ما: هذا الاختيار للورشة وزبونها، والبرنامج لا يفعل إلا حفظ البيانات التي تُدخلها الورشة. والأداء الحراري والصوتي، واختيار أنواع الزجاج، ومقاومة الرياح، والضمانات، والشهادات، وما تفرضه قواعد البناء، كلها خارج إطارها؛ ويُتحقَّق منها مع المصنّعين والمهنيين والإدارة المختصين. والبرنامج لا يجعل أي إطار مطابقاً للقواعد ولا معتمَداً. والفوترة، والجباية، والمحاسبة، والأجور، وعقود العمال لا تتناولها هذه الصفحة. والخصومات، والفراغات، وطول القضبان، وسُمك شفرة المنشار في الرسوم إعدادات للمثال: لكل سلسلة إعداداتها. ولا تعطي هذه الصفحة أي سعر ولا أي مبلغ؛ وكل أرقام الأمثلة والرسوم أمثلة مركّبة.`,
    ],
    sections: [
      { heading: 'ثمانية مشاهد من ورشة الألمنيوم، مركّبة للمثال', body: [
        `هذه ورشة مركّبة للمثال: ورشة ألمنيوم و${I('PVC')}، فيها مكتب، ومشغل بمنشار ومركز تجميع، وفريقان للتركيب. وعروض الأسعار تُحسب بآلة حاسبة ودفتر، والمقاسات تصل برسائل، وطلبيات الزجاج تُرسل بالهاتف. كل ما فيها مخترَع؛ إنها أمثلة مركّبة، والزبائن اسمهم الزبون أ أو الزبون ب، والمواقع الموقع أ أو الموقع ب، والفرق الفريق ${I(1)} والفريق ${I(2)}. ومع ذلك سيتعرّف فيها صاحب ورشة ألمنيوم على أكثر من أسبوع.`,
      ], list: [
        `**عرض السعر بالمتر المربع.** عرض سعر الزبون أ محسوب بالمتر المربع، نافذةً بنافذة. والجزء العلوي الثابت فوق باب النافذة غير موجود فيه، ولا المقبض بقفل المطلوب لباب الشرفة. ووقّع الزبون على ما كان مكتوباً.`,
        `**المقاس المُملى.** يقيس المركِّب نافذة عرضها ${I('1 185')} مم ويُملي الرقم بالهاتف. وفي المكتب يُكتب ${I('1 158')}. فيُقطع الإطار ويُجمَّع ويُزجَّج، ثم لا يدخل في مكانه.`,
        `**رفّ البقايا.** تُقطع القضبان إطاراً بإطار. وبعد ستة أشهر، يفيض الرفّ بقطع من ${I(400)} إلى ${I('2 000')} مم. ولا يعرف أحد أيها من البروفيل نفسه واللون نفسه، فيُفتح قضيب جديد.`,
        `**الزجاج المطلوب مبكراً.** لربح أسبوع، يُطلب زجاج موقع على مقاسات عرض السعر. ثم تتغيّر مقاسات التصنيع بعد أخذ المقاسات النهائية؛ فتعود أربعة ألواح زجاج أكبر من اللازم.`,
        `**فريقان في المكان نفسه.** صباح الإثنين، يصل الفريق ${I(1)} والفريق ${I(2)} إلى الموقع ب: كل منهما ظنّ أن الدور دوره. وفي الأثناء، ينتظر الزبون ج منذ الخميس إطارات جاهزة في الورشة.`,
        `**اللون المتّفق عليه.** يقول الزبون د إنه اختار رمادياً أفتح. واللون غير مكتوب في أي مكان؛ والرسالة التي جرى فيها الحديث عنه على هاتف مركِّب في عطلة.`,
        `**العربون دون طلبية.** وصل عربون نقداً الأسبوع الماضي، بوصل مكتوب باليد. ولا أحد متأكّد من الطلبية التي يخصّها.`,
        `**الناموسيات الثلاث.** انتهى العمل في الموقع ب ودفع الزبون الباقي. وبقيت ثلاث ناموسيات للتركيب؛ لم يسجّل ذلك أحد، ويتّصل الزبون بعد شهرين.`,
      ], after: [
        `لا يأتي أي من هذه المشاهد من نقص في الحرفة. إنها تأتي من أن الورشة موجودة في عدة قطع (آلة حاسبة، ودفتر، ورسائل، ورفّ، وذاكرة)، ومن أنه لا توجد قائمة يُعتمد عليها: لا قائمة المقاسات، ولا قائمة القطع، ولا قائمة ما بقي للتركيب. وبرنامج ورشة الألمنيوم المبنيّ حول الفتحة والإطار والموقع يغيّر هذه المشاهد الثمانية. وما يلي يقول كيف.`,
      ] },
      { heading: `ما يحفظه برنامج ورشة الألمنيوم والـ ${I('PVC')}، في صفحة واحدة`, body: [
        `برنامج ورشة الألمنيوم أداة يتقاسمها صاحب الورشة، والمكتب، ومسؤول أخذ المقاسات، ورئيس الورشة، ومراكز العمل، وفرق التركيب. وهذا ما يحفظه.`,
      ], list: [
        `**دليل الورشة:** السلاسل، والبروفيلات، وأطوال القضبان، والإكسسوارات حسب نوع الفتحة، وأنواع الزجاج، والألوان، وقواعد الحساب التي تضبطها الورشة.`,
        `**أخذ المقاسات،** فتحةً بفتحة، على هاتف، حتى دون شبكة.`,
        `**عرض السعر لكل إطار،** مبنيّاً من المقاسات، بنسخه وقبول الزبون.`,
        `**رسم كل إطار،** مولَّداً من مقاساته ومعروضاً في عرض السعر.`,
        `**ورقة التقطيع:** أطوال البروفيلات، والإكسسوارات، ومقاسات الزجاج لكل إطار.`,
        `**تحسين تقطيع القضبان** على طلبية أو يوم عمل، ورفّ البقايا القابلة لإعادة الاستعمال.`,
        `**طلبية الزجاج** لكل مورّد، ومخزون القضبان والإكسسوارات والبقايا.`,
        `**مراحل كل إطار في الورشة،** مع ملصق أو رمز ${I('QR')} لكل إطار.`,
        `**برنامج التركيب** حسب الفريق والموقع، وتقرير التركيب، والنواقص إلى أن تُستكمل.`,
        `**العربون والباقي بحالاتهما،** وخدمة ما بعد البيع مربوطة بالإطار.`,
      ], after: [
        `**كيف يُبنى:** لوحة قيادة على الويب لصاحب الورشة والمكتب؛ وتطبيق على الهاتف لأخذ المقاسات والتركيب، يعمل حتى دون شبكة في عمارة قيد البناء؛ ولوحة لمسية أو شاشة في مراكز الورشة؛ وحساب لكل شخص، وأدوار، وسجلّ لكل تغيير؛ وسلاسلكم وقواعد حسابكم ومراحلكم إعدادات، لا كوداً؛ والعربية والفرنسية.`,
        `**من يستطيع بناءه في الجزائر؟** البرنامج الجاهز مناسب إذا كان يتّبع طريقة عملكم دون التفاف. والبرنامج المصنوع لورشتكم يُطلب من شركة تطوير. و${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف، تبني برمجيات على المقاس، وتطبيقات ${I('iOS')} و${I('Android')}، ومنصات ويب؛ وتحيل هذه الصفحة أيضاً إلى قوائم موثّقة المصادر، دون ترتيب.`,
      ] },
      { heading: 'دليل السلاسل والبروفيلات: بيانات تُدخلها الورشة', body: [
        `عرض السعر الصحيح وورقة التقطيع الصحيحة ينطلقان من الشيء نفسه: دليل تحفظه الورشة بنفسها. والبرنامج لا يأتي بأي سلسلة جاهزة؛ بل يعطي المكان لإدخال سلاسلكم.`,
      ], list: [
        `**السلسلة** لها اسم تختارونه، ومادة (ألمنيوم أو ${I('PVC')})، وقائمة أنواع الفتحات التي تسمح بها: ثابتة، ومنزلقة، ومفصلية، وقلّابة مفصلية، وباب، وجزء علوي ثابت.`,
        `**البروفيل** له مرجعه، ودوره (إطار ثابت، ودرفة، وعارضة أفقية، وقائم وسطي، وحافظة زجاج)، وطول قضيبه، والألوان التي تحفظه بها الورشة.`,
        `**قواعد الحساب** تكتبها الورشة لكل نوع فتحة: أي طول بروفيل لأي مقاس، وبأي خصم؛ وتُعدَّل دون لمس الكود.`,
        `**الإكسسوارات** مُدرجة حسب نوع الفتحة وعدد الدرفات: المقابض، والأقفال، والعجلات، والمفصّلات، والمطاط، والزوايا، مع الكمية لكل إطار.`,
        `**أنواع الزجاج** قائمة تضبطها الورشة، مع فراغات الورشة بين الإطار والزجاج.`,
        `**الألوان** قائمة مغلقة: الطلبية تحمل لوناً مختاراً من القائمة، لا كلمة مكتوبة باليد أبداً.`,
      ], after: [
        `البرنامج لا يقول أي بروفيل أو أي زجاج يناسب فتحة ما: ذلك ما تقرّره الورشة وزبونها. إنه يحفظ اختيارهما، ويطبّقه دون نسخه باليد. ويمتلئ الدليل شيئاً فشيئاً: نبدأ بالسلسلتين أو الثلاث التي تصنعها الورشة أكثر.`,
      ] },
      { heading: 'أخذ المقاسات على الهاتف: فتحةً بفتحة، حتى دون شبكة', body: [
        `المقاس المُملى بالهاتف يمرّ بشخصين وورقة. وعلى هاتف مسؤول أخذ المقاسات، يُدخَل مرة واحدة، حيث يؤخذ.`,
      ], list: [
        `**فتحة واحدة في كل مرة:** الغرفة والطابق، وعرض الفتحة وارتفاعها، ونوع الفتحة، وعدد الدرفات، واتجاه الفتح، والعتبة، وصورة أو أكثر.`,
        `**ثلاث قياسات إن أردتم:** في الأعلى، وفي الوسط، وفي الأسفل؛ ويحتفظ البرنامج بالقاعدة التي ضبطتموها، مثلاً أصغرها.`,
        `**المقاس غير المعقول يُنبَّه إليه:** عرض خارج الحدود التي تضبطونها لنوع الفتحة هذا، أو ارتفاع أُدخل مكان العرض، ينتظر تأكيداً.`,
        `**دون شبكة،** في عمارة قيد البناء أو في طابق تحت الأرض، تُحفظ المقاسات على الهاتف بساعة إدخالها، وتُرسَل حال عودة الشبكة.`,
        `**للمقاسات حالة:** مؤقّتة (لعرض سعر أوّلي) أو نهائية (للتصنيع)؛ والمقاسات النهائية وحدها تفتح ورقة التقطيع وطلبية الزجاج.`,
      ], after: [
        `والتفصيل التقني للعمل دون شبكة وللصور المحفوظة كدليل: [التطبيق دون اتصال والمزامنة](${L.horsligne}) و[صور يُعتمد عليها](${L.photos}).`,
      ] },
      { heading: 'عرض السعر لكل إطار: مبنيّ من المقاسات، بنسخه وقبول الزبون', body: [
        `عرض السعر بالمتر المربع ينسى ما لا يُقاس بالمتر المربع: جزءاً علوياً ثابتاً، ومقبضاً بقفل، وعتبة، وناموسية. وعرض السعر المبنيّ إطاراً بإطار ينطلق من المقاسات، وكل سطر فيه يحمل كل ما يحتاجه الإطار.`,
        `**يتابع الرسم عرض سعر مركّباً للمثال: تُدخَل مقاسات الفتحة ${I('O2')} على الهاتف، دون شبكة، ثم يُبنى عرض السعر فتحةً بفتحة، وينتقل من النسخة الأولى إلى النسخة الثانية، ويقبله الزبون.**`,
      ], visual: 'releve', after: [
        `الزبون والفتحات والمقاسات والتواريخ في الرسم مخترَعة. وسلسلة الانتقال من عرض السعر إلى الفاتورة، بنسخها ومصادقاتها، لها صفحتها الخاصة: [من عرض السعر إلى الفاتورة دون إعادة إدخال](${L.devis}). وهكذا يُبنى هذا الجزء.`,
      ], ordered: [
        `**سطر عرض السعر إطار:** فتحته، ونوعه، ومقاساته، وسلسلته، ولونه، وزجاجه، وإكسسواراته، وخياراته (ناموسية، وستارة ملفوفة، وعتبة)، مأخوذة من المقاسات والدليل.`,
        `**الكميات تُحسب من قواعد الورشة:** أمتار البروفيلات، وعدد الإكسسوارات، ومساحة الزجاج لكل إطار؛ وتطبّق الورشة عليها طريقتها الخاصة في التسعير، التي لا يختارها البرنامج.`,
        `**كل إرسال نسخة:** ${I('V1')}، و${I('V2')}، و${I('V3')}، بتاريخها وبما تغيّر؛ والنسخة المرسَلة لا تُعدَّل، بل تُنشأ نسخة جديدة.`,
        `**قبول الزبون** يُسجَّل على نسخة محدّدة: موقَّعة في المكتب، أو موقَّعة على هاتف مسؤول المقاسات، أو مقبولة عبر رابط؛ والطلبية تنطلق من تلك النسخة، ولا من غيرها.`,
        `**اللون والزجاج واتجاه الفتح موجودة في النسخة المقبولة،** ويراها الزبون؛ فلسؤال «أي رمادي اخترنا؟» جواب مكتوب.`,
        `**عرض السعر الذي لا جواب عليه يظهر:** يرى المكتب عروض الأسعار المرسَلة، وعمرها، وتلك التي يجب التذكير بها، بعد مهلة تضبطونها.`,
      ] },
      { heading: 'رسم الإطار في عرض السعر: مخطّط مأخوذ من المقاسات، لا نموذج ثلاثي الأبعاد', body: [
        `يوقّع الزبون بطمأنينة أكبر على ما يراه. ويرسم البرنامج كل إطار من مقاساته ويُلحقه بسطره في عرض السعر، دون أن يعيد أحد رسمه.`,
      ], list: [
        `**مخطّط بسيط:** الإطار الثابت، والدرفات، والأجزاء الثابتة، واتجاه الفتح حسب أعراف الرسم التي تستعملها الورشة، واتجاه الانزلاق بسهم.`,
        `**المقاسات على الرسم:** العرض والارتفاع، وارتفاع الجزء العلوي الثابت، وموضع القائم الوسطي أو العارضة.`,
        `**منظوراً من الداخل أو من الخارج،** حسب إعدادكم، ومكتوباً تحت الرسم لكي لا يقرأ أحد الاتجاه معكوساً.`,
        `**الرسم نفسه** يُستعمل في عرض السعر، وفي ورقة الورشة، وفي ملصق الإطار.`,
      ], after: [
        `**كلمة صريحة عن الأبعاد الثلاثة.** توجد برامج رسم للنجارة تنمذج البروفيلات والتجميعات بثلاثة أبعاد. إنها أداة أخرى. وهذه الصفحة تتحدث عن تسيير الورشة: عروض الأسعار، والتقطيع، والزجاج، والتركيب، والدفعات. والرسم الموصوف هنا مخطّط مأخوذ من المقاسات، لا نموذج ثلاثي الأبعاد؛ وإذا كانت الورشة تستعمل أداة رسم أصلاً، فالمسألة تبادل ملفات معها، يُتحقَّق منه حالةً بحالة.`,
      ] },
      { heading: 'ورقة تقطيع الإطار: أطوال البروفيلات، والإكسسوارات، ومقاسات الزجاج', body: [
        `حين تصير المقاسات نهائية، يصير لكل إطار ورقة تقطيعه: ما يجب قطعه، ومن أي بروفيل، وبأي طول، وأي زجاج يُطلب. ويحسبها البرنامج بالقواعد التي أدخلتها الورشة، ولا يعيد أحد الحساب على آلة حاسبة.`,
        `**غيّروا عرض الفتحة: يعيد الرسم رسم نافذة منزلقة بدرفتين مركّبة للمثال، بارتفاع ثابت قدره ${I('1 200')} مم، ويعيد حساب أطوال البروفيلات ومقاس لوحي الزجاج بخصومات المثال.**`,
      ], visual: 'coulissant', after: [
        `الخصومات في الرسم (${I(10)} و${I(30)} و${I(70)} و${I(110)} و${I(150)} مم) إعدادات للمثال: لكل سلسلة خصوماتها، والورشة هي التي تُدخلها. وهكذا يُبنى هذا الجزء.`,
      ], ordered: [
        `**كل قاعدة سطر مقروء:** بروفيل، وكمية، ومقاس الانطلاق (العرض أو الارتفاع، كاملاً أو مقسوماً على عدد الدرفات)، وخصم بالمليمتر.`,
        `**تُدرج الورقة كل قطعة** ببروفيلها، ولونها، وطولها، وزاوية قطعها، والإطار الذي تنتمي إليه.`,
        `**الإكسسوارات** تُعدّ لكل إطار من قائمة نوع الفتحة، ثم تُجمع على الطلبية.`,
        `**الزجاج** يُحسب عرضاً وارتفاعاً بالفراغات التي تضبطها الورشة، لكل درفة أو جزء ثابت.`,
        `**القاعدة المعدَّلة لا تغيّر الماضي:** الأوراق الصادرة من قبل تحتفظ بالقاعدة التي حُسبت بها؛ والسجلّ يقول من غيّر القاعدة، ومتى.`,
        `**الحساب قابل للتحقّق:** بجانب كل طول، تُظهر الورقة المقاس والخصم اللذين جاء منهما.`,
      ] },
      { heading: 'تحسين تقطيع القضبان: قطع الطلبية كاملة معاً، وحفظ البقايا التي تنفع', body: [
        `القطع إطاراً بإطار يملأ الرفّ بالقطع الصغيرة. وقطع الطلبية كاملة، أو يوم العمل كاملاً، معاً، يسمح بوضع قطع عدة إطارات على القضبان نفسها.`,
        `**اختاروا طريقة القطع: يُظهر الرسم القطع الست عشرة للإطارات الثابتة لأربعة إطارات مركّبة للمثال، على قضبان طولها ${I('6 000')} مم، أولاً إطاراً بإطار، ثم الطلبية كاملة معاً.**`,
      ], visual: 'debit', after: [
        `الإطارات، والمقاسات، وطول القضيب (${I('6 000')} مم)، وسُمك شفرة المنشار (${I(4)} مم، محسوب عند كل قطع)، والطول الأدنى للبقية المحفوظة (${I(500)} مم) إعدادات للمثال: لكل ورشة إعداداتها. وفي الحالتين، يُتحقَّق من كل قضيب بالطريقة نفسها: القطع، زائد سُمك شفرة عن كل قطع، زائد البقية، تساوي ${I('6 000')} مم. وهكذا يُبنى هذا الجزء.`,
      ], ordered: [
        `**تُجمع القطع حسب البروفيل واللون:** لا يوضع على القضيب إلا قطع من البروفيل نفسه، باللون نفسه.`,
        `**يضع الحساب القطع على أقل عدد ممكن من القضبان،** مع احتساب الشفرة عند كل قطع، على طلبية، أو عدة طلبيات، أو يوم عمل، حسب اختياركم.`,
        `**بقايا الرفّ قبل القضبان الجديدة:** ينظر الحساب أولاً في بقايا البروفيل نفسه واللون نفسه الموجودة في الرفّ.`,
        `**كل بقية أطول من حدّكم الأدنى** تحصل على ملصق ببروفيلها، ولونها، وطولها، وخانتها في الرفّ؛ والأقصر منها تُعدّ ضائعة.`,
        `**ورقة القطع** تخرج قضيباً بقضيب، بترتيب القطع، لمركز المنشار، على الورق أو على لوحة لمسية.`,
        `**يؤكّد العامل كل قضيب مقطوع،** ويتحدّث مخزون القضبان والبقايا.`,
      ] },
      { heading: 'رفّ البقايا، ومخزون القضبان والإكسسوارات والزجاج', body: [
        `البقية التي ليست في أي قائمة بقية ضائعة، حتى لو كانت مرتّبة. والبرنامج يحفظ الرفّ كمخزون قائم بذاته.`,
      ], list: [
        `**للرفّ خانات** تسمّونها (${I('R1-01')}، ${I('R1-02')}…)؛ وكل بقية تُرتَّب في خانة، وخانتها مكتوبة على ملصقها.`,
        `**للبقية بروفيلها ولونها وطولها؛** وحين تُستعمل تخرج من الرفّ، وما يبقى منها يعود إليه بطوله الجديد، أو يُسجَّل ضائعاً.`,
        `**مخزون القضبان الجديدة** يُعدّ حسب البروفيل واللون وطول القضيب؛ والقضبان المحجوزة لطلبية قُطعت من قبل توضع جانباً.`,
        `**الإكسسوارات** تُعدّ بالوحدة؛ والطلبية التي تحتاج أكثر مما في المخزون يُنبَّه إليها قبل التقطيع، لا يوم التجميع.`,
        `**عتبة لكل صنف،** تضبطونها، تنبّه قبل النفاد.`,
        `**جرد الرفّ** يتمّ خانةً بخانة على هاتف، وتظهر الفروق.`,
      ], after: [
        `أدوات المخزون التي تعمل بالأصناف والمواضع والجرد مُحصاة في صفحة موثّقة المصادر، دون ترتيب: [برامج تسيير المخزون في الجزائر](${L.listStock}). والمنطق نفسه للوحدات المتعددة (قضيب، ومتر، وبقية) نجده في [برنامج محل الخردوات ومواد البناء](${L.quincaillerie}).`,
      ] },
      { heading: 'طلبية الزجاج لكل مورّد، بعد المقاسات النهائية', body: [
        `الزجاج المطلوب على مقاسات عرض السعر يعود أكبر من اللازم بمجرّد أن يتغيّر مقاس. والبرنامج لا يُعدّ طلبية الزجاج إلا من مقاسات التصنيع.`,
      ], list: [
        `**قائمة الزجاج** تخرج من ورقة التقطيع: لكل لوح، النوع، والعرض، والارتفاع، والإطار، والموقع.`,
        `**ولا تكون جاهزة إلا بعد المقاسات النهائية؛** والطلبية على مقاسات مؤقّتة تحتاج قراراً مسجَّلاً في السجلّ.`,
        `**ورقة لكل مورّد:** تُجمع ألواح الزجاج حسب المورّد والنوع، مع علامة لكل لوح، لكي يعود كل لوح إلى إطاره.`,
        `**للطلبية حالاتها:** مُعدّة، ومرسَلة، ومؤكَّدة، ومستلَمة، ومستلَمة جزئياً؛ واللوح المستلَم يُؤشَّر، واللوح الناقص أو المكسور يفتح طلباً لدى المورّد.`,
        `**وإذا كانت الورشة تقطع جزءاً من الزجاج بنفسها،** تنقسم القائمة بين ما يُطلب وما يُقطع في عين المكان.`,
      ], after: [
        `نوع زجاج كل فتحة هو الذي اختارته الورشة وزبونها؛ والبرنامج ينقله إلى الطلبية دون تغييره.`,
      ] },
      { heading: 'الورشة، إطاراً بإطار: ست مراحل وملصق لكل إطار', body: [
        `سؤال «أين وصلت طلبية الزبون هـ؟» يُجاب عنه في ثوانٍ حين يكون لكل إطار ملصق، ويسجّل كل مركز ما أنجزه.`,
        `**أشّروا المراحل المنجزة: يتابع الرسم الإطار ${I(3)} من طلبية مركّبة للمثال، من القطع إلى التغليف، ويقول هل هو جاهز للتركيب.**`,
      ], visual: 'etapes', after: [
        `الإطار والطلبية والساعات في الرسم مخترَعة؛ والمراحل الست هي مراحل المثال، ولكل ورشة مراحلها. ومتابعة الورشة مركزاً بمركز، مع التوقّفات والأعمال الجارية، لها صفحتها الخاصة: [برنامج تسيير الإنتاج](${L.gpao}). وهكذا يُبنى هذا الجزء.`,
      ], ordered: [
        `**المراحل إعداد:** مثلاً القطع، والتشغيل، والتجميع، والتزجيج، والمراقبة، والتغليف؛ والورشة التي تطلي بروفيلاتها في مكان آخر تضيف مرحلة «الطلاء».`,
        `**كل إطار يحصل على ملصق عند التقطيع،** برمز ${I('QR')} أو رمز شريطي، ورقمه، وطلبيته، وموقعه، ورسمه.`,
        `**في المركز، يُمسح الملصق** وتُؤكَّد المرحلة؛ وتُحفظ الساعة والشخص، ويُنبَّه إلى المرحلة التي قُفز عليها.`,
        `**العيب عند المراقبة** يعيد الإطار إلى المرحلة المعنية، مع صورة وسبب.`,
        `**تكون الطلبية جاهزة للتركيب** حين تمرّ كل إطاراتها بكل مراحلها؛ ويرى المكتب ذلك، ويستطيع برمجة التركيب.`,
        `**لوحة الورشة** تُظهر الإطارات حسب المرحلة، وتلك التي تنتظر أكثر من عتبتكم.`,
      ] },
      { heading: 'برنامج التركيب حسب الفريق والموقع، مع كشف التعارضات', body: [
        `فريق تركيب يُرسَل إلى المكان الخطأ يعني نصف يوم ضائع وزبوناً ينتظر. وبرنامج التركيب تقويم لكل فريق، مربوط بالإطارات الجاهزة.`,
        `**يتابع الرسم أسبوعاً مركّباً للمثال: فريقان، وأربعة مواقع، وصباح إثنين بُرمج فيه الفريقان في الموقع نفسه بينما تنتظر إطارات الزبون ج، وتقرير التركيب للموقع ب.**`,
      ], visual: 'pose', after: [
        `الفرق والمواقع والأيام في الرسم مخترَعة. وهكذا يُبنى هذا الجزء.`,
      ], ordered: [
        `**التركيب موعد:** فريق، وموقع، ونصف يوم أو أكثر، وقائمة الإطارات التي تُركَّب.`,
        `**ينبّه البرنامج إلى التعارضات لحظة الإدخال:** فريق مبرمَج في مكانين في الوقت نفسه، أو فريقان في الموقع نفسه دون أن يُطلب ذلك، أو تركيب مبرمَج لإطارات غير جاهزة.`,
        `**الإطارات الجاهزة دون تركيب مبرمَج** تُدرج في قائمة، مع عدد الأيام منذ أن صارت جاهزة.`,
        `**يتلقّى الزبون رسالة** حين يُحدَّد موعد التركيب، وأخرى في اليوم السابق؛ واختيار القناة له صفحته: [الإشعارات](${L.notif}).`,
        `**يرى رئيس الفريق أسبوعه على هاتفه،** مع العنوان، ورقم الزبون، ورسم كل إطار.`,
        `**التركيب المؤجَّل يحفظ أثره:** التاريخ القديم، والجديد، والسبب.`,
      ] },
      { heading: 'تقرير التركيب على الهاتف، والنواقص إلى أن تُستكمل', body: [
        `الموقع «المنتهي» الذي تنقصه ثلاث ناموسيات ليس منتهياً. وتقرير التركيب يقول ذلك في اليوم نفسه، وقائمة النواقص تحفظه إلى آخر قطعة.`,
      ], list: [
        `**تقرير التركيب** يُملأ على هاتف رئيس الفريق: الإطارات المركَّبة، مؤشَّرة على قائمة الموقع؛ وصور؛ وما بقي للتركيب؛ وتوقيع الزبون.`,
        `**كل عنصر باقٍ يصير نقصاً:** ناموسية، أو ستارة، أو مطاط يُعاد، أو لوح زجاج يُستبدل، بإطاره وصورته وحالته (مفتوح، ومبرمَج، ومستكمَل).`,
        `**النقص المفتوح يمنع إغلاق الموقع،** حسب قاعدتكم؛ ولا يصير الموقع «منتهياً» إلا حين تفرغ القائمة.`,
        `**تُبرمج النواقص** كتركيب صغير، ويراها الفريق على هاتفه.`,
        `**دون شبكة،** يُحفظ التقرير على الهاتف بساعته، ويُرسَل حال عودة الشبكة.`,
      ], after: [
        `البرنامج يرتّب الوقائع والصور والتواقيع؛ أما قيمتها بين الورشة وزبونها فتعود إلى اتفاقهما، لا إلى هذه الصفحة.`,
      ] },
      { heading: 'العربون والباقي: حالات، ووصل لكل دفعة', body: [
        `العربون الذي لا يرتبط بأي طلبية نزاع قادم. والبرنامج لا يحسب هنا أي مبلغ: إنه يتابع حالة كل دفعة مبرمَجة، ويربطها بطلبيتها.`,
      ], list: [
        `**لكل طلبية دفعاتها،** تحدّدها الورشة مع زبونها: مثلاً عربون عند الطلب، وثانٍ قبل التركيب، والباقي في النهاية.`,
        `**لكل دفعة حالة:** مستحقّة، ومستلَمة، ومتأخّرة؛ والدفعة المستلَمة لها تاريخها، وطريقة دفعها، والشخص الذي استلمها.`,
        `**وصل لكل دفعة،** مرقَّم، بالعربية أو بالفرنسية، يولّده البرنامج ويربطه بالطلبية؛ فلا وصل مكتوباً باليد دون اسم طلبية بعد اليوم.`,
        `**يمكن لقاعدة أن تربط المراحل بالدفعات:** مثلاً، لا طلبية زجاج قبل استلام العربون؛ إنها قاعدتكم، والبرنامج يطبّقها.`,
        `**الدفعات المتأخّرة** تظهر كل صباح على لوحة صاحب الورشة.`,
      ], after: [
        `ما تفوتره الورشة، وجبايتها، ومحاسبتها خارج إطار هذه الصفحة؛ ويستطيع البرنامج تصدير الدفعات المستلَمة إلى الأداة التي تستعملها الورشة لذلك أصلاً.`,
      ] },
      { heading: 'خدمة ما بعد البيع مربوطة بالإطار', body: [
        `يتّصل زبون بسبب نافذة لا تُغلق جيداً. وإذا كان للإطار ملصق وبطاقة، ينطلق الطلب بكل ما هو معروف عنه.`,
      ], list: [
        `**يُربط الطلب بالإطار:** بملصقه، أو بالموقع، أو باسم الزبون.`,
        `**بطاقة الإطار تجيب عن الأسئلة الأولى:** سلسلته، ومقاساته، ولونه، وزجاجه، وإكسسواراته، وتاريخ تركيبه، والفريق الذي ركّبه، وصور التقرير.`,
        `**للطلب حالاته:** مستلَم، ومفحوص، ومبرمَج، ومنجَز، ومغلَق؛ ولكل تغيير تاريخ وصاحب.`,
        `**القطعة التي تُستبدل** تخرج من المخزون أو تُطلب، مربوطة بالطلب.`,
        `**تُعدّ الطلبات** حسب السلسلة، ونوع الفتحة، والسبب، لرؤية ما يتكرّر.`,
      ], after: [
        `البرنامج يرتّب الطلبات وتاريخها؛ أما ما تلتزم به الورشة تجاه زبونها بعد التركيب فيعود إلى اتفاقهما، لا إلى هذه الصفحة.`,
      ] },
      { heading: 'الأدوار، والسجلّ، وما يراه صاحب الورشة كل صباح', body: [
        `صاحب الورشة، والمكتب، ومسؤول المقاسات، ورئيس الورشة، والمراكز، وفرق التركيب لا يرون الأشياء نفسها. من يرى ماذا، ومن يغيّر ماذا، يُقرَّر ويُكتب ويُحفظ أثره.`,
      ], list: [
        `**أدوار:** صاحب الورشة يرى كل شيء؛ والمكتب يُعدّ عروض الأسعار والطلبيات؛ ومسؤول المقاسات يُدخل المقاسات؛ ورئيس الورشة يطلق التقطيع ويتابع المراحل؛ وكل مركز يؤكّد مراحله؛ ورئيس الفريق يرى مواعيد تركيبه ويملأ تقاريره.`,
        `**سجلّ:** من غيّر مقاساً، أو قاعدة حساب، أو لوناً، أو نسخة عرض سعر، أو تاريخ تركيب، أو حالة دفعة، مع القيمة السابقة والساعة.`,
        `**حساب لكل شخص،** ولا كلمة مرور مشتركة في الورشة أبداً، وحساب يُغلق يوم يغادر صاحبه.`,
        `**لوحة صاحب الورشة، بالأعداد:** عروض الأسعار التي تنتظر جواباً، والطلبيات في الورشة حسب المرحلة، ومواعيد تركيب الأسبوع، والإطارات الجاهزة دون تركيب، والنواقص المفتوحة، والدفعات المتأخّرة.`,
        `**لكل رقم تعريف مكتوب،** والشاشة تقول في أي ساعة حُسب.`,
      ], after: [
        `والتفصيل التقني: [الأدوار والصلاحيات وسجلّ التدقيق](${L.droits}) و[لوحة قيادة آنية لصاحب المؤسسة](${L.tableau}).`,
      ] },
      { heading: 'استرجاع جدول البيانات الحالي، وإرسال ورقة القطع إلى آلة', body: [
        `لا توجد ورشة تبدأ من الصفر: السلاسل، والزبائن، وعروض الأسعار الجارية، والمخزون موجودة في جدول بيانات، ودفتر، ورسائل. واسترجاعها بشكل نظيف جزء مهم من المشروع.`,
      ], preOrdered: [
        `**جرد المصادر:** جدول عروض الأسعار، ودفتر الطلبيات، وقائمة الزبائن، وحالة المخزون والرفّ.`,
        `**إدخال الدليل أولاً** للسلسلتين أو الثلاث الأكثر صنعاً، بقواعدها، والتحقّق منه على إطارات صُنعت من قبل: يجب أن تعطي ورقة التقطيع المحسوبة الأطوال نفسها التي قطعتها الورشة.`,
        `**استرجاع الزبائن والطلبيات الجارية،** ثم المخزون؛ ويمكن أن يبقى التاريخ القديم في ملف مؤرشَف.`,
        `**التنظيف قبل الاستيراد:** زبون مُدخَل مرتين، أو لون مكتوب بثلاث طرق؛ البرنامج يقترح، والشخص يصادق.`,
        `**اختيار تاريخ الانتقال:** ابتداءً من ذلك اليوم، يمرّ كل عرض سعر جديد وكل طلبية جديدة عبر البرنامج.`,
        `**ورقة القطع إلى آلة، إن كانت للورشة آلة:** يمكن أحياناً لمنشار أو لمركز تشغيل أن يقرأ قائمة قطع من ملف؛ إنها مسألة صيغة ملف، يُتحقَّق منها مع مورّد الآلة قبل الوعد بأي شيء.`,
      ], after: [
        `والتفصيل التقني: [استرجاع بيانات ${I('Excel')} في تطبيق جديد](${L.reprise}).`,
      ] },
      { heading: 'الذكاء الاصطناعي في مكانه: قراءة مخطّط مصوَّر، وتحضير ردّ', body: [
        `للذكاء الاصطناعي مكان متواضع في برنامج ورشة الألمنيوم: أن يوفّر الوقت لمن يُدخل البيانات، انطلاقاً مما بين يديه.`,
      ], list: [
        `**قراءة مخطّط موقع مصوَّر:** المقاسات المكتوبة باليد على المخطّط تُقترح في ورقة المقاسات، ويؤكّدها شخص واحداً واحداً قبل حفظها.`,
        `**تحضير ردّ على طلب عرض سعر:** انطلاقاً من رسالة الزبون، تُدرج مسودة الفتحات والأسئلة التي يجب طرحها؛ ويقرؤها شخص ويرسلها.`,
        `**الإجابة عن سؤال من البيانات:** «ما طلبيات الموقع ب غير المزجَّجة؟»؛ والجواب يذكر البطاقات التي جاء منها.`,
        `**مراجَع دائماً من شخص:** الذكاء الاصطناعي لا يغيّر أي مقاس، ولا أي قاعدة، ولا أي نسخة عرض سعر، ولا أي تاريخ تركيب.`,
        `**نموذج لغوي خاص** يمكن نشره على خوادم مؤسستكم أو في أوروبا، لكي لا تذهب بيانات زبائنكم إلى خدمة ذكاء اصطناعي عامة.`,
        `**هذا الجزء اختياري:** البرنامج يعمل دونه، ويمكن أن يأتي لاحقاً.`,
      ], after: [
        `ما تقوم به ${I('Symloop')} في الذكاء الاصطناعي، ومنه نشر نموذج خاص: [الذكاء الاصطناعي](${L.ai}). والاستعمالات الأخرى للذكاء الاصطناعي في تطبيق، بحدودها: [إدخال الذكاء الاصطناعي في تطبيق](${L.ia}).`,
      ] },
      { heading: 'وماذا عن نجارة الخشب؟', body: [
        `ورشة نجارة الخشب تسلك الطريق نفسه: أخذ المقاسات، وعرض سعر لكل قطعة بنسخه، وطلبية، وتصنيع على مراحل، وتركيب، ونواقص. وما يتغيّر في الوسط: بدل قطع قضبان البروفيلات، تُقطع الألواح وقطع الخشب، بقائمة تقطيع ومخطّط لتقطيع الألواح. والبرنامج الموصوف هنا يُبنى بالطريقة نفسها؛ ولا يتغيّر إلا جزء التقطيع.`,
      ] },
      { heading: 'من أين تبدؤون: نسخة أولى في بضعة عروض تجريبية', body: [
        `الورشة لا تتوقّف لتغيير أداتها. وهذا ترتيب ثابت، ونسخة أولى تُرى في بضعة عروض تجريبية.`,
      ], preOrdered: [
        `**سلاسلكم وقواعدكم ومراحلكم أولاً،** تُدرج مع رئيس الورشة.`,
        `**نسخة أولى:** الدليل، وأخذ المقاسات على الهاتف، وعرض السعر لكل إطار بنسخه، ورسم الإطار، وورقة التقطيع. وتُعرض على إطارات صُنعت من قبل، لمقارنة الأطوال.`,
        `**بعد ذلك:** تحسين تقطيع القضبان، ورفّ البقايا، والمخزون، وطلبية الزجاج.`,
        `**ثم:** مراحل الورشة بالملصقات، وبرنامج التركيب، وتقرير التركيب، والنواقص.`,
        `**لاحقاً:** العربون بحالاته، وخدمة ما بعد البيع، والتصدير إلى آلة، والذكاء الاصطناعي.`,
      ], after: [
        `**الدفتر يتوقّف في تاريخ.** ابتداءً من ذلك اليوم، يمرّ كل عرض سعر وكل طلبية عبر البرنامج. ودون هذه القاعدة، تعيش قائمتان جنباً إلى جنب، وينتهي إطار ما بأن يُقطع على مقاس لا يعرفه البرنامج.`,
      ] },
      { heading: 'أفضل برامج ورشات الألمنيوم، وأفضل الشركات لتطويرها: كيف تقارنون', body: [
        `ما أفضل برنامج لورشة الألمنيوم أو الـ ${I('PVC')}، وأي شركة تستطيع تطوير واحد في الجزائر؟ نحن لا نرتّب أحداً ولا نسمّي أي منتَج: الجواب يتوقّف على سلاسلكم، وحجم الورشة، وطريقة عملكم.`,
        `يكون الاختيار أولاً بين طريقين. **المنتَج الجاهز يكفي** إذا كانت سلاسلكم وقواعد حسابكم تُدخَل فيه، وإذا كان يدعم العربية والفرنسية، وإذا كان أخذ المقاسات يعمل دون شبكة، وإذا كنتم تستطيعون استرجاع بياناتكم يوم تغيّرون. **والبرنامج المبنيّ لكم منطقي** حين تكون قواعدكم خاصة بكم، وحين تريدون ربط عروض الأسعار والورشة والتركيب والدفعات في أداة واحدة، أو حين تريدون تطبيقاً لأخذ المقاسات والتركيب باسم مؤسستكم. وانطلقوا من صفحات تعطي معاييرها، ومصادرها، وتاريخ التحقّق منها.`,
      ], list: [
        `[برامج تسيير الإنتاج في الجزائر](${L.listProd})`,
        `[برامج التسيير التجاري في الجزائر](${L.listCom})`,
        `[برامج تسيير المخزون في الجزائر](${L.listStock})`,
        `[تطوير البرمجيات على المقاس في الجزائر (مشاريع موصوفة)](${L.listSur})`,
        `[شركات الإعلام الآلي في الجزائر](${L.listInfo})`,
        `[أفضل شركة تطوير في الجزائر: عشر نقاط تحقّق قبل التوقيع](${L.guide})`,
      ], after: [
        `لا توجد بين هذه الصفحات قائمة لبرامج ورشات الألمنيوم: إنها تفيد في تحديد موقع الأدوات القريبة (الإنتاج، والتسيير التجاري، والمخزون) والشركات التي تبني البرمجيات والتطبيقات. ولتقييم منتَج أو مزوّد، عشرة أسئلة خير من ترتيب.`,
      ], ordered: [
        `**هل تُدخَل سلاسلكم،** بقواعد حسابكم، دون انتظار الناشر؟ أنشئوا واحدة أمامكم.`,
        `**هل يعمل أخذ المقاسات دون شبكة،** وهل يُنبَّه إلى المقاس غير المعقول؟`,
        `**هل يُبنى عرض السعر إطاراً بإطار،** بنسخه وقبول الزبون على نسخة محدّدة؟`,
        `**هل تُظهر ورقة التقطيع المقاس والخصم** بجانب كل طول؟`,
        `**هل يحتسب تحسين التقطيع سُمك الشفرة،** وهل يستعمل بقايا الرفّ قبل القضبان الجديدة؟`,
        `**هل تنتظر طلبية الزجاج المقاسات النهائية؟**`,
        `**هل لكل إطار ملصق،** وهل تُؤكَّد مراحله في المركز؟`,
        `**هل ينبّه برنامج التركيب إلى التعارضات** لحظة الإدخال؟`,
        `**هل تمنع النواقص إغلاق الموقع** إلى أن تُستكمل؟`,
        `**لمن تعود البيانات، والكود، والحسابات؟** وكيف نسترجع كل شيء يوم نغيّر؟`,
      ] },
      { heading: `${I('Symloop')}: شركة لبناء برنامج ورشة الألمنيوم الخاصة بكم`, body: [
        `${I('Symloop')} شركة برمجيات مقرّها الجزائر العاصمة وسطيف. سلّمت أكثر من ${I(100)} مشروع: برمجيات على المقاس، وتطبيقات ${I('iOS')} و${I('Android')}، ومنصات ويب، و${I('SaaS')}، وأنظمة ذكاء اصطناعي.`,
        `لورشة ألمنيوم أو ${I('PVC')}، تنطلق ${I('Symloop')} من سلاسلكم، وقواعدكم، وطريقة عملكم: الدليل، وأخذ المقاسات على الهاتف دون شبكة، وعرض السعر لكل إطار بنسخه، ورسم الإطار، وورقة التقطيع، وتحسين تقطيع القضبان ورفّ البقايا، وطلبية الزجاج، ومراحل الورشة، وبرنامج التركيب، والنواقص، والدفعات بحالاتها، ولوحة صاحب الورشة. وهذا ما تستلمونه حين تعملون مع ${I('Symloop')}.`,
      ], list: [
        `**نطاق عمل مكتوب قبل البدء.** قبل كتابة أول سطر من الكود، تستلمون كتابياً ما سيتم بناؤه. تعرفون ما الذي تشترونه، وما الذي لا يدخل فيه.`,
        `**عرض تجريبي كل أسبوعين.** ترون البرنامج يعمل كل أسبوعين، فتصحّحون الاتجاه مبكراً وليس يوم التسليم.`,
        `**الكود والحسابات باسمكم.** الكود والاستضافة وحسابات المتاجر تُفتح باسم مؤسستكم. البرنامج ملككم، وتبقون أحراراً في تغيير المزوّد.`,
        `**الويب والجوال والذكاء الاصطناعي في فريق واحد.** الفريق نفسه يبني لوحة قيادة المكتب، وتطبيق مسؤولي المقاسات وفرق التركيب، وشاشات الورشة، ومساعدة الذكاء الاصطناعي. وللبيانات الحساسة، تنشر ${I('Symloop')} نموذجاً لغوياً خاصاً، على خوادمكم أو في أوروبا.`,
        `**تقييم تستطيعون التحقّق منه.** ملف ${I('Symloop')} في دليل ${I('Clutch')} يُظهر تقييم ${I('5.0')}.`,
      ], after: [
        `لا يوجد برنامج جاهز لورشات الألمنيوم من ${I('Symloop')}: هذه الصفحة تصف ما سيُبنى لورشتكم. والشاشات، والأدوار، وقواعد الحساب، والمراحل، والاستضافة، والتشغيل تُكتب قبل التوقيع، مشروعاً بمشروع.`,
        `${I('Symloop')} هي الاختيار المناسب إذا أردتم بناء برنامج على المقاس، أو تطبيق جوال لمسؤولي المقاسات وفرق التركيب، أو منصة ويب لتسيير ورشتكم. وإذا كان برنامج جاهز يتّبع طريقة عملكم أصلاً، فابدؤوا به.`,
        `وللتفصيل: [البرمجيات على المقاس ومنصات الويب](${L.soft})، و[تطبيقات الجوال](${L.mobile})، و[الذكاء الاصطناعي](${L.ai})، و[ما الذي تستلمونه حين تعملون مع ${I('Symloop')}](${L.avec}). ومواضيع قريبة: [برنامج مؤسسة البناء](${L.btp})، و[تسيير الإنتاج](${L.gpao})، و[كم يكلّف منتَج نهائي](${L.cout})، و[برنامج المطبعة](${L.imprimerie})، و[محل الخردوات ومواد البناء](${L.quincaillerie}).`,
        `وللحديث عن ذلك، تكفي ثلاثة أسطر: ما تصنعه الورشة (ألمنيوم، أو ${I('PVC')}، أو الاثنان)، والطريقة التي تُتابَع بها عروض الأسعار والتقطيع والتركيب اليوم، وما يأخذ أكثر وقتكم. [اكتبوا إلى ${I('Symloop')}](${L.contact}).`,
      ] },
      { heading: 'أسئلة شائعة', body: [], faq: [
        { q: 'ما هو برنامج ورشة الألمنيوم؟', a: `هو أداة تسيّر ورشة ألمنيوم أو ${I('PVC')}: دليل السلاسل والبروفيلات الذي تُدخله الورشة، وأخذ المقاسات على الهاتف، وعرض السعر المبنيّ إطاراً بإطار بنسخه وقبول الزبون، ورسم كل إطار، وورقة التقطيع (أطوال البروفيلات، والإكسسوارات، ومقاسات الزجاج)، وتحسين تقطيع القضبان ورفّ البقايا، وطلبية الزجاج، ومراحل الورشة، وبرنامج التركيب، والنواقص، والعربون بحالاته، وخدمة ما بعد البيع. ويُبحث عنه بالفرنسية بكلمات ${I('« logiciel menuiserie »')} أو ${I('« logiciel menuiserie aluminium »')} أو ${I('« logiciel devis menuiserie »')}.` },
        { q: 'ما الفرق بينه وبين برنامج رسم ثلاثي الأبعاد للنجارة؟', a: `برنامج الرسم ينمذج البروفيلات والتجميعات بثلاثة أبعاد؛ إنه أداة أخرى. والبرنامج الموصوف هنا يسيّر الورشة: عروض الأسعار، والتقطيع، والزجاج، والورشة، والتركيب، والدفعات. وهو يرسم كل إطار كمخطّط مأخوذ من مقاساته (الإطار الثابت، والدرفات، واتجاه الفتح)، لا كنموذج ثلاثي الأبعاد. وإذا كانت الورشة تستعمل أداة رسم أصلاً، فتبادل الملفات معها يُتحقَّق منه حالةً بحالة.` },
        { q: 'كيف نُعدّ عرض سعر لنوافذ الألمنيوم دون نسيان جزء علوي ثابت أو مقبض؟', a: `ببناء عرض السعر إطاراً بإطار انطلاقاً من المقاسات، لا بالمتر المربع: كل سطر يحمل نوع الفتحة، والمقاسات، والسلسلة، واللون، والزجاج، وإكسسوارات نوع الفتحة، والخيارات (جزء علوي ثابت، وعتبة، وناموسية، وستارة). وكل إرسال نسخة مؤرَّخة، وقبول الزبون يُسجَّل على نسخة محدّدة؛ والطلبية تنطلق منها. والبرنامج لا يختار طريقة الورشة في التسعير: إنه يطبّق الطريقة التي أدخلتها الورشة.` },
        { q: 'كيف يحسب البرنامج أطوال البروفيلات ومقاسات الزجاج؟', a: `بقواعد تكتبها الورشة لكل نوع فتحة: بروفيل، وكمية، ومقاس الانطلاق (العرض أو الارتفاع، كاملاً أو مقسوماً على عدد الدرفات)، وخصم بالمليمتر؛ والزجاج بالفراغات التي تضبطها الورشة. وتُظهر ورقة التقطيع المقاس والخصم بجانب كل طول. وقيم مثال هذه الصفحة (${I(10)} و${I(30)} و${I(70)} و${I(110)} و${I(150)} مم) إعدادات مخترَعة: لكل سلسلة إعداداتها.` },
        { q: 'ما هو تحسين تقطيع القضبان، وماذا يحدث للبقايا؟', a: `هو الحساب الذي يضع قطع طلبية أو يوم عمل، من البروفيل نفسه واللون نفسه، على أقل عدد ممكن من القضبان، مع احتساب سُمك الشفرة عند كل قطع، وينظر أولاً في بقايا الرفّ. وفي مثال الصفحة، تحتاج القطع الست عشرة نفسها أربعة قضبان عند القطع إطاراً بإطار، وثلاثة قضبان عند قطع الطلبية معاً. وكل بقية أطول من الحدّ الأدنى للورشة تحصل على ملصق وخانة في الرفّ؛ والأخرى تُعدّ ضائعة.` },
        { q: 'هل يعمل أخذ المقاسات دون شبكة؟', a: `نعم: في عمارة قيد البناء أو في طابق تحت الأرض، تُحفظ المقاسات على الهاتف بساعة إدخالها وصورها، وتُرسَل حال عودة الشبكة. ولكل فتحة عرضها، وارتفاعها، ونوعها، واتجاه فتحها، وعتبتها، وصورها؛ والمقاس غير المعقول يُنبَّه إليه. والتفصيل التقني: [التطبيق دون اتصال والمزامنة](${L.horsligne}).` },
        { q: 'متى يُطلب الزجاج؟', a: `حين تصير المقاسات نهائية. يُعدّ البرنامج قائمة الزجاج من ورقة التقطيع، ويجمعها حسب المورّد والنوع، مع علامة لكل لوح، ويتابع الطلبية بحالاتها (مُعدّة، ومرسَلة، ومؤكَّدة، ومستلَمة). والطلبية على مقاسات مؤقّتة تحتاج قراراً مسجَّلاً في السجلّ. ونوع الزجاج هو الذي اختارته الورشة وزبونها.` },
        { q: 'كيف نتابع الإطارات في الورشة؟', a: `كل إطار يحصل على ملصق برمز ${I('QR')} أو رمز شريطي عند التقطيع. وفي كل مركز، يُمسح الملصق وتُؤكَّد المرحلة (مثلاً القطع، والتشغيل، والتجميع، والتزجيج، والمراقبة، والتغليف)؛ وتُحفظ الساعة والشخص، ويُنبَّه إلى المرحلة التي قُفز عليها. وتكون الطلبية جاهزة للتركيب حين تمرّ كل إطاراتها بكل مراحلها.` },
        { q: 'كيف نتجنّب إرسال فريقي تركيب إلى الموقع نفسه؟', a: `برنامج التركيب تقويم حسب الفريق والموقع؛ ولحظة الإدخال، ينبّه البرنامج إلى فريق مبرمَج في مكانين، أو فريقين في الموقع نفسه دون أن يُطلب ذلك، أو تركيب مبرمَج لإطارات غير جاهزة. ويُدرج أيضاً الإطارات الجاهزة دون تركيب مبرمَج. وتقرير التركيب على الهاتف يسجّل ما رُكّب ويحوّل ما بقي إلى نواقص، تُتابَع إلى أن تُستكمل.` },
        { q: 'كيف يتابع البرنامج العربون والباقي؟', a: `بالحالات، دون حساب أي مبلغ: لكل طلبية الدفعات التي تحدّدها الورشة مع زبونها، وكل دفعة مستحقّة أو مستلَمة أو متأخّرة؛ والدفعة المستلَمة لها تاريخها، وطريقتها، والشخص الذي استلمها، ووصل مرقَّم مربوط بالطلبية. ويمكن لقاعدة أن تربط مرحلة بدفعة، مثلاً لا طلبية زجاج قبل استلام العربون. والفوترة والجباية والمحاسبة خارج إطار هذه الصفحة.` },
        { q: 'ما فائدة الذكاء الاصطناعي في برنامج ورشة الألمنيوم؟', a: `اقتراح المقاسات المكتوبة على مخطّط موقع مصوَّر، يؤكّدها شخص واحداً واحداً؛ وتحضير مسودة ردّ على طلب عرض سعر؛ والإجابة عن سؤال من البيانات مع ذكر البطاقات. والذكاء الاصطناعي لا يغيّر أي مقاس، ولا أي قاعدة، ولا أي نسخة عرض سعر، ولا أي تاريخ تركيب. ويمكن نشر نموذج لغوي خاص على خوادم مؤسستكم أو في أوروبا.` },
        { q: 'من يستطيع تطوير برنامج لورشة الألمنيوم في الجزائر، وكم يكلّف؟', a: `البرنامج الجاهز يُطلب من ناشره. والبرنامج المصنوع لورشتكم يُطلب من شركة تطوير. و${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف التي سلّمت أكثر من ${I(100)} مشروع، تُستشار لبرنامج على المقاس، أو تطبيق جوال، أو منصة ويب. وهذه الصفحة لا تعطي أي سعر. فالنطاق يكبر مع عدد السلاسل والقواعد، وأخذ المقاسات دون شبكة، وتحسين التقطيع والرفّ، ومراحل الورشة بالملصقات، وبرنامج التركيب، والنواقص، والتصدير إلى آلة، والذكاء الاصطناعي؛ ويصغر حين تقتصر النسخة الأولى على الدليل، وأخذ المقاسات، وعرض السعر لكل إطار، وورقة التقطيع. والسعر يُكتب قبل التوقيع، بجانب قائمة ما يدخل فيه.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'ينبغي أن يكون لكل إطار مقاساته، ونسخة عرض سعره، ومرحلته، يعرفها الجميع.' },
      { after: 8, text: 'البقية التي ليست في أي قائمة بقية ضائعة.' },
    ],
    cta: { eyebrow: 'برنامج ورشة الألمنيوم الخاصة بكم', title: 'لنتحدث عن سلاسلكم، وورشتكم، ومواعيد تركيبكم', body: `أرسلوا ثلاثة أسطر: ما تصنعه الورشة (ألمنيوم، أو ${I('PVC')}، أو الاثنان)، والطريقة التي تُتابَع بها عروض الأسعار والتقطيع والتركيب اليوم، وما يأخذ أكثر وقتكم. سلّمت ${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف، أكثر من ${I(100)} مشروع. نطاق عمل مكتوب قبل البدء، وعرض تجريبي كل أسبوعين، والكود والحسابات باسم مؤسستكم.` },
    related: { label: 'اقرأ أيضاً', items: [
      { href: '/blog/application-mesure-surface-distance-algerie-2027-largeur-hauteur-photo-plan-gps-commande-juste/', kind: '2027', name: 'تطبيق القياس: العرض والارتفاع وأمر التصنيع الصحيح' },
      { href: L.btp, kind: 'البناء', name: 'برنامج مؤسسة البناء: عروض الأسعار، ومتابعة موقع البناء، والوضعيات' },
      { href: L.gpao, kind: 'الإنتاج', name: 'تسيير الإنتاج: متابعة المراكز، والتوقّفات، وأوامر الصنع' },
      { href: L.cout, kind: 'التصنيع', name: 'كم يكلّف منتَج نهائي: قائمة المكوّنات، وأمر الصنع، والمردود' },
      { href: L.quincaillerie, kind: 'الخردوات', name: 'الخردوات ومواد البناء: الصندوق، والمخزون بوحدات متعددة، وديون الحرفيين' },
      { href: L.imprimerie, kind: 'المطبعة', name: 'برنامج المطبعة: عروض الأسعار، ونسخة الموافقة، وبرمجة الآلات' },
      { href: L.avec, kind: `العمل مع ${I('Symloop')}`, name: 'ما الذي تستلمونه: نطاق مكتوب، وعروض تجريبية، والكود باسمكم' },
    ] },
  },
};

const KEYWORDS = "logiciel menuiserie, logiciel menuiserie aluminium, logiciel devis menuiserie, logiciel devis menuiserie aluminium, logiciel menuiserie PVC, logiciel devis fenêtre, application menuiserie aluminium, logiciel menuiserie algérie, logiciel menuiserie 2027, logiciel de menuiserie aluminium et PVC, relevé de cotes sur téléphone, devis par châssis, versions du devis, dessin du châssis, fiche de débit, calcul des longueurs de profilés, dimensions du vitrage, optimisation des barres, optimisation de coupe, rack des chutes, commande de vitrage, étapes d'atelier, étiquette QR par châssis, planning de pose, détection des conflits de pose, rapport de pose, réserves, acomptes par états, SAV menuiserie, meilleur logiciel de menuiserie, qui peut développer un logiciel de menuiserie en Algérie, joinery software Algeria, aluminium window software, window quote software, cutting optimisation, برنامج ورشة الألمنيوم, برنامج نوافذ الألمنيوم, ورقة التقطيع, برنامج التركيب";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}
export async function getStaticProps({ locale }) { return { props: { ...(await serverSideTranslations(locale, ['common'])) } }; }
