import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/application-mesure-surface-distance-algerie-2027-largeur-hauteur-photo-plan-gps-commande-juste.mjs';

const SLUG = 'application-mesure-surface-distance-algerie-2027-largeur-hauteur-photo-plan-gps-commande-juste';
const FIGURES = ['notes', 'outils', 'erreur', 'points', 'frappe'];
const DATE = '2027-01-01';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  topapp: '/top-entreprises-developpement-application-algerie/',
  entapp: '/entreprises-developpement-application-mobile-algerie/',
  surmesure: '/developpement-logiciel-sur-mesure-algerie/',
  menuis: '/blog/logiciel-menuiserie-aluminium-pvc-algerie-2027-devis-par-chassis-debit-des-barres-vitrage-pose/',
  btp: '/blog/logiciel-entreprise-batiment-btp-algerie-2027-devis-metre-suivi-de-chantier-situations-de-travaux-achats-pointage-marge-par-chantier/',
  ra: '/blog/application-realite-augmentee-algerie-2027-creer-application-ar-meuble-chez-soi-visite-virtuelle-3d/',
  config: '/blog/chaque-devis-prend-deux-heures-configurateur-produit-sur-mesure-application-algerie-2027-options-contraintes-regles-de-prix-nomenclature/',
  carte: '/blog/creer-une-carte-interactive-algerie-2027-logiciel-sig-cartographie-site-web-application/',
  gps: '/blog/application-gps-hors-ligne-algerie-2027-carte-sans-internet-sahara-montagne-trace-retour/',
  scan: '/blog/application-scanner-document-algerie-2027-pdf-telephone-recto-verso-controle-dossier-client/',
  photos: '/blog/photos-qui-font-foi-application-algerie-2027-capture-compression-envoi-reprenable-stockage-objet-empreinte-horodatage-acces-signe/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  interv: '/blog/le-technicien-est-reparti-sans-la-piece-interventions-terrain-application-algerie-2027-equipements-ordres-de-travail-repartition-preventif/',
  api: '/blog/integrer-logiciel-existant-api-algerie-2027-comptabilite-erp-caisse-webhooks-exports-sans-api/',
  iot: '/blog/entreprise-iot-algerie-2027-choisir-un-integrateur-iot-ligne-pilote-coupure-reseau-arrets-par-cause/',
  recette: '/blog/cahier-de-recette-informatique-algerie-2027-exemple-rempli-tester-une-application-avant-de-signer/',
  ferme: '/blog/application-gestion-agricole-algerie-2026/',
  etiq: '/blog/imprimer-factures-tickets-etiquettes-depuis-votre-application-algerie-2027-pdf-bilingue-imprimante-thermique-numerotation/',
  langues: '/blog/application-en-arabe-et-en-francais-algerie-2027-droite-a-gauche-chiffres-dates-polices-traductions-darija-ce-qu-on-construit/',
  cahier: '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/',
  apple: 'https://support.apple.com/guide/iphone/measure-dimensions-iphd8ac2cfea/ios',
  arcore: 'https://developers.google.com/ar/develop/depth',
  wwdc: 'https://developer.apple.com/videos/play/wwdc2022/10127/',
  rpdoc: 'https://developer.apple.com/documentation/roomplan',
  gpsgov: 'https://www.gps.gov/gps-accuracy',
  android: 'https://developer.android.com/reference/android/location/Location',
  leica: 'https://shop.leica-geosystems.com/global/measurement-tools/disto/leica-disto-x3',
  bipm: 'https://www.bipm.org/en/si-base-units/metre',
};

const CONTENT = {
  fr: {
    kind: 'Stores, sols, carrelage, cuisines, vitrage, enseignes, peinture, clôtures, arrosage, stands, porteurs de projet · Algérie · 2027',
    title: 'Application de mesure en Algérie (2027) : 34 fenêtres bien mesurées, neuf stores arrivés couchés',
    dek: 'Mesurer, un mètre ruban ou un laser le fait déjà. Ce qu’une entreprise doit construire, c’est le chemin du nombre : ce qu’il mesure, dans quel sens, dans quelle unité, avec quel outil, et dans quelle commande il arrive sans être retapé.',
    publishedAt: 'Janvier 2027', readTime: '40 min de lecture', author: 'Symloop', about: ['Application de mesure', 'Application pour mesurer une surface', 'Application mesure distance', 'Mesurer avec le téléphone', 'Application métré', 'Mesure par photo', 'Relevé de cotes', 'Commande sur mesure'],
    intro: [
      `**Application de mesure : obtenir une longueur est la partie la plus courte du travail, car un mètre ruban, un laser ou l’appareil photo du téléphone la donnent déjà.** Ce qu’une entreprise doit construire, c’est le chemin de ce nombre : ce qu’il mesure, dans quel sens, dans quelle unité, avec quel outil, et dans quelle commande il entre sans être retapé.`,
      `Cette page s’adresse à une entreprise qui vend, fabrique ou pose quelque chose sur mesure : stores et rideaux, sols, carrelage, cuisines, vitrage, enseignes, peinture, isolation, clôtures, arrosage de jardin, déménagement, stands d’exposition. Elle sert aussi au porteur de projet qui a une idée de service de mesure. Aucune connaissance en programmation n’est nécessaire.`,
      `**Vous voulez seulement mesurer une table ce soir ?** L’application de mesure déjà présente sur votre téléphone, ou un mètre ruban, le fait. Cette page ne vous apprendra rien de plus.`,
      `**Les exemples sont construits :** l’entreprise de stores, les deux personnes, l’étage, les 34 fenêtres, la pièce de 24 m², les boîtes de carreaux, les jeux de quelques millimètres et le taux d’une erreur sur 100. Ils montrent un mécanisme et ne décrivent aucun client. Sont réelles les informations des pages citées, lues le 1er janvier 2027 ; ces pages peuvent changer.`,
    ],
    sections: [
      { heading: 'Deux lasers, 34 fenêtres, et neuf stores couchés', body: [
        `La scène est construite pour l’exemple. Une entreprise fournit les stores d’un étage de bureaux : 34 fenêtres. Un dimanche matin, deux personnes viennent mesurer, chacune avec un laser.`,
      ], preOrdered: [
        `**La première personne mesure 20 fenêtres.** Elle écrit la largeur d’abord, puis la hauteur.`,
        `**La seconde mesure les 14 autres.** Elle écrit la hauteur d’abord, puis la largeur. C’est son habitude.`,
        `**La fenêtre 12 est à la seconde personne.** Elle a 1200 mm de largeur et 1400 mm de hauteur. Sur la feuille : « 1400 × 1200 ».`,
        `**L’atelier lit largeur × hauteur,** comme pour toutes ses commandes. Il fabrique un store de 1400 mm de largeur et de 1200 mm de hauteur.`,
        `**Le jour de la pose,** parmi les 14 fenêtres de la seconde personne, 5 sont carrées : aucun dégât. Les 9 autres stores sont couchés.`,
      ], after: [
        `**Personne n’a mal mesuré.** Les deux lasers disaient vrai, au millimètre. Personne n’avait écrit lequel des deux nombres était la largeur.`,
        `Un store de 1400 mm de largeur et de 1200 mm de hauteur ne se retaille pas pour cette fenêtre : il manque de la hauteur. Fait sur mesure pour une ouverture qui n’existe pas, il ne sert à personne d’autre.`,
      ] },
      { heading: 'La réponse courte, en neuf décisions', body: [
        `Chacune est expliquée plus bas.`,
      ], list: [
        `**Un nombre sans nom n’est pas une mesure.** Objet, sens, valeur, unité, outil, personne, date.`,
        `**L’application pose la question avant la mesure :** « Largeur de la fenêtre 12 ? »`,
        `**Une seule unité de saisie par métier,** jamais tapée en texte libre.`,
        `**L’outil dépend de la taille de l’objet.** L’appareil photo peut estimer une fenêtre, la position du téléphone un grand terrain ; l’inverse n’a pas de sens.`,
        `**Une ouverture se mesure en plusieurs points,** selon la notice du fabricant.`,
        `**La mesure brute et la taille commandée** sont deux nombres, tous deux gardés.`,
        `**Le doute s’écrit :** « non mesuré », « à confirmer ». Il ne ressemble jamais à zéro.`,
        `**Le contrôle se fait sur place,** quand une vérification ne coûte qu’une minute.`,
        `**Le nombre voyage seul** jusqu’à l’étiquette du poseur.`,
      ], after: [
        `**Ce que cette page ne traite pas.** Le devis par châssis et la coupe des barres : [le logiciel de menuiserie](${L.menuis}). Les quantités d’un bâtiment entier : [le logiciel BTP](${L.btp}). Voir un meuble chez soi : [la réalité augmentée](${L.ra}). Les options et les prix d’un produit : [le configurateur sur mesure](${L.config}). La surface d’une parcelle lue sur une carte web, et la déformation des cartes : [la carte interactive](${L.carte}).`,
      ] },
      { heading: 'Faut-il la construire ? Trois cas honnêtes', body: [
        `Un seul des trois cas demande un développement.`,
      ], preOrdered: [
        `**Une pièce, chez vous.** L’application de mesure du téléphone donne un ordre de grandeur, un mètre ruban donne la cote.`,
        `**Quelques commandes par mois.** Une feuille de papier avec un dessin de fenêtre, une flèche, et deux cases nommées « largeur » et « hauteur ». Dans notre exemple, elle aurait évité huit des neuf stores couchés ; le neuvième vient d’un lapsus, montré plus bas.`,
        `**Votre propre fonction.** Elle se justifie quand plusieurs personnes mesurent, que les tailles alimentent chaque jour des devis et des commandes, et qu’une erreur revient sous la forme d’un objet sur mesure dont personne ne veut.`,
      ], after: [
        `Essayez la feuille pendant un mois avant de parler de logiciel. Si vos équipes ne remplissent pas deux cases sur papier, un écran ne les remplira pas à leur place.`,
      ] },
      { heading: 'Quatre façons de noter la même fenêtre', body: [
        `Voici les 34 fenêtres de la scène. La seconde personne mesure les fenêtres 1 à 14, la première les fenêtres 15 à 34. Une seule chose change : la façon d’écrire les deux nombres. Un store est « couché » quand l’atelier reçoit la largeur à la place de la hauteur ; une fenêtre carrée ne risque rien. Choisissez.`,
      ], visual: 'notes', after: [
        `**Deux nombres nus :** 9 stores couchés. La seconde personne suit son habitude sur ses 14 fenêtres, dont 5 carrées. **Une phrase en haut de la feuille, « largeur × hauteur » :** 3 stores couchés. Dans l’exemple, elle est respectée sur la page 1, fenêtres 1 à 10. La page 2 ne la répète pas, et l’habitude revient : fenêtres 11, 12 et 13. La 14 est carrée.`,
        `**Deux cases nommées et un dessin :** 1 store couché. L’habitude ne compte plus. Reste un lapsus, que nous avons placé sur la fenêtre 12 : les deux nombres tapés dans les mauvaises cases. **Cases, photo et question :** 0 store couché, et 4 questions.`,
        `La question est celle-ci : « Cette fenêtre est plus large que haute, et ses voisines sont plus hautes que larges. Est-ce exact ? » Elle attrape la fenêtre 12. Elle se pose aussi pour rien devant les fenêtres 18, 25 et 31, qui sont vraiment larges et basses : 1800 mm de largeur, 600 mm de hauteur. **Trois réponses « oui » contre un store à refaire : voilà le prix de la dernière façon.**`,
      ] },
      { heading: 'Ce que contient une mesure complète', body: [
        `« 1200 » ne dit rien. Voici les neuf informations qui en font une mesure. L’application remplit elle-même la personne et la date, et propose les autres.`,
      ], list: [
        `**Objet :** store à enrouleur, plan de travail, vitre.`,
        `**Lieu :** étage 2, bureau côté rue, fenêtre 12.`,
        `**Sens :** largeur, hauteur, profondeur, diagonale.`,
        `**Valeur :** 1200.`,
        `**Unité :** le millimètre, fixé pour tout le métier.`,
        `**Outil :** mètre ruban, laser, appareil photo, position, plan.`,
        `**Personne :** celle qui a lu le nombre, pas celle qui l’a recopié.`,
        `**Date :** le jour de la mesure, pas le jour du devis.`,
        `**État :** mesurée, estimée, à confirmer.`,
      ], after: [
        `Si une seule ligne devait rester obligatoire, gardez le sens. C’est elle qui manquait dans la scène.`,
        `**L’état commande la suite.** Un devis peut partir avec des mesures estimées, s’il le dit. Un ordre de fabrication ne part qu’avec des mesures mesurées.`,
      ] },
      { heading: 'Une unité pour saisir, une autre pour afficher', body: [
        `« 1,40 », « 140 » et « 1400 » sont la même fenêtre, écrite par trois personnes. Le mètre est [l’unité de longueur du Système international](${L.bipm}), lu sur la page du BIPM le 1er janvier 2027. Le reste est un choix d’affichage.`,
      ], list: [
        `**Chaque métier a son unité de saisie.** Le millimètre pour un atelier de stores, par exemple.`,
        `**L’unité n’est jamais tapée.** Elle est écrite dans la case, à droite du nombre.`,
        `**L’affichage peut changer.** Le client lit 1,40 m sur son devis, l’atelier lit 1400 mm sur son ordre, et la valeur gardée est la même.`,
        `**Une virgule est un signal.** Si quelqu’un tape « 1,4 » dans une case en millimètres, l’application demande : « 1400 mm ? »`,
        `**Des bornes par objet.** Une fenêtre de 14 m ou de 14 cm n’est pas refusée en silence : l’application demande de confirmer ou de corriger.`,
      ], after: [
        `Les bornes viennent de vos commandes passées : la plus petite et la plus grande fenêtre que vous ayez équipées. L’exception reste possible, avec une confirmation et un nom.`,
      ] },
      { heading: 'Quel outil pour quelle taille ?', body: [
        `Un écart n’a de sens que face à la longueur mesurée. La figure prend un seul nombre réel, les 4,9 m que GPS.gov donne pour la position d’un téléphone à ciel ouvert, et le place devant cinq longueurs construites. Choisissez ce que vous mesurez.`,
      ], visual: 'outils', after: [
        `À un seul bout, 4,9 m représentent **61 fois** une plaque d’interrupteur de 8 cm, **3,5 fois** une fenêtre de 1,40 m, **82 %** d’une pièce de 6 m, **27 %** d’une façade de 18 m et **2,5 %** d’un terrain de 200 m.`,
        `Ce calcul porte sur un seul bout. Une distance entre deux positions a deux bouts, et leurs écarts peuvent s’ajouter ou se compenser : ne lisez pas ces pourcentages comme l’erreur de votre mesure.`,
        `**La règle à retenir pour une application de mesure de distance :** elle propose l’outil d’après l’objet, et masque ceux qui n’ont pas de sens. Devant une fenêtre, le bouton « position » n’existe pas.`,
      ] },
      { heading: 'Mesurer avec l’appareil photo du téléphone', body: [
        `Deux pages officielles disent ce qu’on peut en attendre. Nous les avons lues le 1er janvier 2027.`,
      ], list: [
        `**Apple,** pour son application Mesures sur iPhone, [conseille des objets bien définis, situés entre 0,5 et 3 mètres](${L.apple}) du téléphone, et précise que les mesures sont approximatives.`,
        `**Google,** pour les données de profondeur d’ARCore, indique qu’elles sont [les plus exactes entre un demi-mètre et environ cinq mètres](${L.arcore}) de la scène réelle.`,
      ], after: [
        `**Ce que nous en tirons pour votre écran :** une mesure par l’appareil photo sert à estimer, à préparer un devis, à attraper une grosse erreur. Elle ne sert pas à couper du verre. Elle entre dans la fiche avec l’état « estimée » et la phrase « à confirmer avant fabrication ».`,
        `Un usage utile : comparer. Pour la largeur de la fenêtre 12, quelqu’un a saisi 1400, et l’appareil photo estime 1210. L’application ne choisit pas entre les deux. Elle demande : « Est-ce bien la largeur ? »`,
      ] },
      { heading: 'Numériser une pièce entière', body: [
        `Apple propose aux développeurs un outil nommé RoomPlan, [présent à partir d’iOS 16](${L.rpdoc}). Il utilise l’appareil photo et le capteur LiDAR pour construire le modèle 3D d’une pièce intérieure, avec ses murs, ses fenêtres, ses ouvertures et ses portes.`,
      ], list: [
        `**Une limite de taille.** Dans [sa présentation de 2022](${L.wwdc}), Apple dit que l’outil fonctionne mieux pour une seule pièce d’habitation, d’environ 9 mètres sur 9 au plus.`,
        `**Une limite de lumière.** La même présentation recommande au moins 50 lux.`,
        `**Une limite de matière.** Les miroirs et les vitres de toute hauteur y sont cités comme une difficulté.`,
        `**Une limite de téléphone.** Il faut un appareil équipé d’un capteur LiDAR.`,
      ], after: [
        `**Donc : pas tous les téléphones, et pas toutes les pièces.** Un plateau de bureaux vitré réunit plusieurs de ces difficultés. Gardez la saisie à la main dans tous les cas, et traitez le modèle numérisé comme un plan de départ, dont les cotes de fabrication sont reprises une par une.`,
      ] },
      { heading: 'Le laser qui envoie sa mesure', body: [
        `Certains lasers transmettent la valeur au téléphone. La page du fabricant du [Leica DISTO X3](${L.leica}), lue le 1er janvier 2027, décrit un transfert des données de mesure vers un téléphone ou une tablette par Bluetooth. C’est un exemple, pas une recommandation.`,
      ], after: [
        `**La valeur arrive sans frappe. Elle arrive aussi sans nom.** Le laser connaît la distance entre lui et le mur d’en face. Il ne sait pas si c’est la largeur de la fenêtre 12 ou la hauteur de la 13.`,
        `L’ordre des gestes change donc tout. L’application affiche d’abord la question : « Largeur de la fenêtre 12 ? », avec la flèche sur le dessin. La personne vise, appuie, et la valeur tombe dans cette case-là. Puis l’écran passe à la hauteur, et la flèche tourne.`,
        `Prévoyez la pile vide. Le même écran accepte une valeur tapée, avec l’outil « mètre ruban ». Pour relier d’autres appareils, voyez [l’intégrateur IoT](${L.iot}).`,
      ] },
      { heading: 'Mesurer une distance dehors, avec la position', body: [
        `Une application pour mesurer une surface dehors peut marcher le long d’un terrain et relier les points. Deux faits officiels fixent ce que cela vaut.`,
      ], list: [
        `**GPS.gov** écrit qu’un téléphone équipé du GPS est typiquement exact [dans un rayon de 4,9 m à ciel ouvert](${L.gpsgov}), et que cela se dégrade près des bâtiments, des ponts et des arbres.`,
        `**Android** documente [le rayon fourni avec chaque position](${L.android}) : il y a 68 % de chances que la vraie position se trouve dans le cercle. Environ une fois sur trois, elle est donc dehors.`,
      ], after: [
        `**Pour un grand terrain, cela donne un ordre de grandeur :** de quoi préparer un devis d’arrosage ou de clôture, avant de venir mesurer. Affichez le rayon à côté du résultat, et enregistrez la mesure comme « estimée ».`,
        `**Pour une limite de terrain, cela ne remplace pas un géomètre professionnel.** L’application l’écrit sous le résultat.`,
        `Pour vous repérer sans réseau, voyez [le GPS hors ligne](${L.gps}) ; pour les parcelles d’une ferme, [l’application de gestion agricole](${L.ferme}).`,
      ] },
      { heading: 'Une petite erreur sur la longueur, presque le double sur la surface', body: [
        `Une pièce construite mesure 6,00 m sur 4,00 m, soit 24 m². Les carreaux sont vendus en boîtes de 1,44 m². L’exemple ajoute 10 % pour les coupes et arrondit à la boîte entière. Déplacez l’erreur, la même sur les deux côtés.`,
      ], visual: 'erreur', after: [
        `**Sans erreur :** 24 m², 19 boîtes. **Avec 2 % de trop sur chaque côté :** 24,97 m², soit 4,04 % de trop, et 20 boîtes. **Avec 4 % de trop :** 25,96 m², soit 8,16 %, et toujours 20 boîtes. **Avec 4 % de moins :** 22,12 m², 17 boîtes, et il en manque 2 au milieu du chantier.`,
        `Pourquoi 4,04 et pas 4 ? Parce que les deux erreurs se multiplient : 1,02 × 1,02 = 1,0404. C’est de l’arithmétique, pas un avis.`,
        `L’arrondi cache l’erreur ou la grossit : de 2 % à 4 % de trop, la commande ne bouge pas ; à 1 % de moins, il manque déjà une boîte. **La part à ajouter pour les coupes vient du métier et du fabricant, pas de cette page.** L’application la garde à part, visible, pour que personne ne l’ajoute deux fois.`,
      ] },
      { heading: 'Mesurer sur une photo, avec une feuille A4', body: [
        `Un client envoie une photo de son mur et demande un prix. Une mesure par photo est possible si un objet de taille connue figure dans l’image : une feuille A4 fait 210 mm sur 297 mm.`,
      ], preOrdered: [
        `**La feuille est collée sur le mur,** dans le même plan que l’objet. Tenue à la main devant le mur, elle est plus proche du téléphone, donc plus grande sur la photo, et l’objet paraît plus petit qu’il n’est.`,
        `**La photo est prise en face.** De côté, le bord éloigné rétrécit : c’est la perspective. Deux carreaux identiques n’y ont plus la même largeur.`,
        `**La personne touche les quatre coins de la feuille,** puis les bords de l’objet. L’application calcule.`,
      ], after: [
        `Imaginez un couloir carrelé : au fond, les carreaux semblent minuscules. Ils ont tous la même taille. Une photo sans repère ne dit pas à quelle distance se trouve ce qu’elle montre.`,
        `Le résultat porte l’étiquette « estimation ». Sans repère dans l’image, l’application garde la photo et laisse la case vide. Pour lire une feuille de mesures écrite à la main, voyez [le scanner de documents](${L.scan}) ; pour garder des photos qui prouvent, [les photos qui font foi](${L.photos}).`,
      ] },
      { heading: 'Une cote lue sur un plan n’est pas une cote relevée', body: [
        `Un plan dit ce qui devait être construit. Le mur dit ce qui l’a été.`,
      ], list: [
        `**L’échelle.** Une distance lue sur un plan n’a de sens qu’avec son échelle. Une impression réduite pour tenir sur la page la fausse.`,
        `**La date.** Un plan ancien ignore la cloison ajoutée depuis.`,
        `**L’étiquette.** L’application enregistre « lue sur plan, version du… », à côté de « relevée sur place, par… ».`,
      ], after: [
        `Une cote lue sur un plan suffit pour un premier devis. Pour fabriquer, la cote relevée la remplace, et l’ancienne reste visible en dessous. Un écart important entre les deux mérite une question : a-t-on mesuré la bonne pièce ?`,
      ] },
      { heading: 'Combien de points faut-il mesurer par largeur ?', body: [
        `Une ouverture est rarement un rectangle parfait. Voici 34 autres ouvertures construites, dont chaque largeur varie de 2 à 9 mm selon la hauteur où l’on mesure. Le store est commandé à la plus petite largeur mesurée, moins 4 mm de jeu. Il coince s’il est plus large que l’endroit le plus étroit. Ajoutez des points.`,
      ], visual: 'points', after: [
        `**Un point, au milieu :** 13 stores coincent sur 34. **Deux points, avec le haut :** 6. **Trois points, avec le bas :** 2. **Quatre points :** 1. **Cinq points :** 0.`,
        `**Le calcul pour l’ouverture 7.** Ses largeurs : 1208 au milieu, 1206 en haut, 1200 en bas, 1201 et 1203 entre les deux. Avec un seul point, on commande 1208 − 4 = 1204 : trop large pour un passage de 1200. Avec deux points, 1206 − 4 = 1202 : trop large encore. Avec trois, 1200 − 4 = 1196 : il passe.`,
        `**Quand un point de plus cesse-t-il de valoir la peine ?** Chaque point ajoute 34 mesures. Le deuxième évite 7 stores coincés, le troisième 4, le quatrième 1, le cinquième 1. Dans cet exemple, trois points sont un bon arrêt, et un quatrième se justifie si le store est long à refaire.`,
        `**La consigne du fabricant passe avant cet exemple :** où mesurer, combien de fois, et quel jeu laisser. L’application la recopie dans l’écran de saisie, avec sa source.`,
      ] },
      { heading: 'La mesure brute et la taille commandée', body: [
        `1200 mm, c’est la largeur de l’ouverture. 1196 mm, c’est celle du store. Si la feuille ne porte qu’un nombre, personne ne sait si le jeu a déjà été retiré, et il peut l’être deux fois.`,
      ], list: [
        `**Deux colonnes,** toujours visibles ensemble : « mesuré » et « commandé ».`,
        `**Une règle entre les deux,** écrite une seule fois par produit : le jeu d’un store, la coupe d’un panneau, le pli d’une toile.`,
        `**Aucun calcul de tête sur place.** La personne saisit ce qu’elle lit. L’application applique la règle.`,
        `**Une règle datée.** Si le fabricant change sa consigne, les anciennes commandes gardent l’ancienne règle.`,
      ], after: [
        `Ainsi, un store trop étroit s’explique en deux minutes : mesure fausse, ou règle fausse ? Sans les deux colonnes, la discussion n’a pas de fin.`,
      ] },
      { heading: 'Combien de fois le nombre est-il retapé ?', body: [
        `Entre la fenêtre et la pose, le nombre passe par cinq endroits : du chantier au devis, du devis à la commande, de la commande à l’atelier, de l’atelier à l’étiquette, de l’étiquette au poseur. À chaque passage, 34 fenêtres et deux nombres font 68 nombres. Cochez les passages où le nombre voyage seul.`,
      ], visual: 'frappe', after: [
        `**Aucun passage relié :** 340 nombres retapés. Avec un taux construit d’une erreur pour 100 nombres tapés, il faut en attendre environ 3. **Un seul passage relié :** 272. **Les cinq :** 0. Nous arrondissons au plus proche ; avec un seul passage à la main, 68 nombres, c’est « moins d’un ».`,
        `**Le moment où l’erreur se voit compte autant que le nombre.** Tapée avant la fabrication, elle devient un store, découvert à la pose et à refaire. Tapée après, elle ne touche que l’étiquette : le store est bon, et l’erreur apparaît au déballage. Commencez donc par relier les trois premiers passages.`,
        `**Un nombre faux au départ voyage très bien, lui aussi.** Relier les passages n’aurait pas redressé la fenêtre 12. Il faut les deux : des cases nommées sur place, et un chemin sans frappe. Pour relier un logiciel déjà en place, voyez [l’intégration par API](${L.api}) ; pour l’étiquette, [l’impression depuis l’application](${L.etiq}).`,
      ] },
      { heading: 'Contrôler avant de quitter l’étage', body: [
        `Sur place, une vérification prend une minute. De retour au bureau, elle demande un trajet. L’application pose donc ses questions avant le départ.`,
      ], list: [
        `**Une fenêtre plus large que son mur.** L’une des deux mesures est fausse.`,
        `**Des pièces dont la somme dépasse la longueur** de la pièce.`,
        `**Une voisine deux fois plus grande** que les autres.`,
        `**Un sens qui change** d’une fenêtre à l’autre, comme à la fenêtre 12.`,
        `**Une absente :** « 33 sur 34. La fenêtre 21 n’a pas de hauteur. »`,
      ], after: [
        `**Une question n’est pas un refus.** La personne répond « c’est exact », et sa réponse est gardée avec son nom. Comptez aussi les questions posées pour rien : si elles deviennent nombreuses, on finit par répondre « oui » sans lire. Dans notre figure, il y en a 3 sur 4, pour 34 fenêtres.`,
      ] },
      { heading: 'Un doute doit pouvoir s’écrire', body: [
        `Une armoire cache le bord de la fenêtre 27. La personne n’a pas la hauteur. Si l’écran n’accepte que des nombres, elle en écrira un.`,
      ], list: [
        `**« Non mesuré »** est une réponse, avec sa raison : « armoire devant ».`,
        `**« Estimée »** est une autre réponse, avec l’outil utilisé.`,
        `**« À confirmer »** bloque la fabrication, pas le devis.`,
        `**Une case vide n’affiche jamais 0.** Zéro est un nombre ; l’absence a son propre dessin et son propre mot.`,
      ], after: [
        `La liste des doutes devient la liste des choses à faire au prochain passage : trois fenêtres, leur raison, leur étage. Pour organiser ce passage, voyez [les interventions sur le terrain](${L.interv}).`,
      ] },
      { heading: 'Une mesure a un âge, et personne ne la change en silence', body: [
        `Entre la mesure et la pose, un encadrement est refait ou un sol est surélevé. La mesure était juste. Elle ne l’est plus.`,
      ], list: [
        `**La date s’affiche à côté du nombre** sur le devis et sur l’ordre de fabrication.`,
        `**Une question au client avant de fabriquer :** « Des travaux ont-ils touché ces ouvertures depuis le relevé ? »`,
        `**Une nouvelle valeur crée une nouvelle version,** avec sa raison et son auteur. L’ancienne reste lisible.`,
        `**Après la commande, l’atelier est prévenu** et répond : « pas commencé », « en cours », « déjà fait ».`,
      ], after: [
        `Écrivez aussi qui a le droit de changer une mesure après la commande. Un nom, et un remplaçant. Sinon, deux personnes corrigeront la même fenêtre, chacune à sa façon.`,
      ] },
      { heading: 'Sans réseau, à deux sur le même étage', body: [
        `Un sous-sol, un immeuble neuf, un étage sans connexion : la fiche, les dessins et les photos restent sur le téléphone, et partent plus tard.`,
      ], list: [
        `**Chaque fenêtre a son propre enregistrement.** Deux personnes qui mesurent deux fenêtres ne se gênent pas.`,
        `**La même fenêtre mesurée deux fois** garde les deux mesures. L’application montre l’écart et demande laquelle retenir.`,
        `**L’écran dit ce qui n’est pas parti :** « 12 fenêtres sur ce téléphone, en attente d’envoi ».`,
        `**Le bureau voit « 20 sur 34 reçues »** et n’envoie rien à l’atelier avant 34.`,
      ], after: [
        `La mécanique de cet envoi différé est expliquée dans [l’application hors ligne](${L.horsligne}).`,
      ] },
      { heading: 'Français, arabe, darija : deux cases valent mieux qu’un signe ×', body: [
        `Sur un même chantier, l’un dit « largeur », l’autre « العرض ». Le nombre est le même, à condition de garder son nom.`,
      ], list: [
        `**Dans une phrase arabe,** le texte se lit de droite à gauche, et un nombre de gauche à droite. Deux nombres séparés par le signe × peuvent alors s’afficher dans l’ordre inverse de celui où ils ont été tapés, si le logiciel ne l’empêche pas. C’est une raison de plus d’avoir deux cases nommées.`,
        `**Le dessin porte la flèche.** Elle parle toutes les langues de l’équipe.`,
        `**Les mots de l’atelier** sont choisis une fois, dans chaque langue, et repris sur l’étiquette.`,
      ], after: [
        `Testez l’écran arabe avec une largeur de 1200 et une hauteur de 1400, puis lisez l’ordre de fabrication imprimé. Pour le reste, voyez [l’application en arabe et en français](${L.langues}).`,
      ] },
      { heading: 'Avec des gants, au soleil, le mètre dans l’autre main', body: [
        `La personne qui mesure a une main libre, parfois aucune.`,
      ], list: [
        `**De grandes touches de chiffres,** sans le clavier complet du téléphone.`,
        `**Une seule question par écran,** avec le dessin et la flèche.`,
        `**La dictée, relue à voix haute.** La personne dit « mille deux cents ». Le téléphone répond : « mille deux cents, largeur ». Elle confirme ou corrige.`,
        `**Un fort contraste,** et jamais une couleur seule pour dire « à confirmer ».`,
        `**Un retour arrière visible,** car on se trompe de touche avec des gants.`,
      ], after: [
        `Essayez la dictée avec vos propres équipes et vos propres bruits de chantier avant de compter sur elle. Les touches restent disponibles à côté.`,
      ] },
      { heading: 'Ce que l’IA peut faire ici, et ce qu’elle ne fait pas', body: [
        `Une IA peut servir à trois endroits, sous contrôle.`,
      ], list: [
        `**Proposer les fenêtres visibles sur une photo,** numérotées, pour préparer la liste avant de mesurer.`,
        `**Lire une feuille écrite à la main** et proposer les valeurs, chacune à côté de l’image de la ligne.`,
        `**Signaler l’intruse :** la fenêtre qui ne ressemble pas à ses voisines.`,
      ], after: [
        `**Elle n’invente pas de longueur.** Chaque valeur garde son outil et la personne qui l’a confirmée. Une IA qui lit « 1400 × 1200 » sur une feuille ne sait pas mieux que l’atelier lequel est la largeur : elle doit poser la question. Essayez-la sur vos propres feuilles avant de vous y fier. Pour garder ces données chez vous, une [IA privée](${L.ai}) peut tourner sur vos serveurs.`,
      ] },
      { heading: 'Application métré : le même chemin pour un sol, une vitre, une clôture', body: [
        `Les stores servent d’exemple. Les autres métiers ont les mêmes deux questions : lequel est lequel, et que retire-t-on ?`,
      ], list: [
        `**Sol et carrelage :** longueur et largeur de la pièce, portes et piliers à déduire, part de coupe à part.`,
        `**Cuisine :** longueur de mur, arrivée d’eau, prises, et l’angle réel du coin, qui n’est pas supposé droit.`,
        `**Vitrage :** largeur, hauteur, et les deux diagonales, qui disent si l’ouverture est d’équerre.`,
        `**Peinture et isolation :** surface des murs, moins les ouvertures, avec le nombre de couches dans une autre case.`,
        `**Enseigne :** largeur et hauteur de la façade disponible, et ce qui dépasse : climatiseur, câble, volet.`,
        `**Clôture et arrosage :** longueur par côté, portails, et un relevé sur place avant la commande.`,
        `**Déménagement et stand :** le plus grand meuble ou panneau, et le passage le plus étroit sur son chemin.`,
      ], after: [
        `Commencez par un seul de ces objets. Un écran unique pour tous les métiers redevient une feuille avec deux nombres.`,
      ] },
      { heading: 'Une fiche de mesure, remplie', body: [
        `Voici la fenêtre 12, avec l’application cette fois. La fiche est construite.`,
      ], list: [
        `**Objet :** store à enrouleur. **Lieu :** étage 2, fenêtre 12.`,
        `**Largeur, en trois points :** 1202 en haut, 1203 au milieu, 1200 en bas.`,
        `**Hauteur, en trois points :** 1404 à gauche, 1402 au milieu, 1400 à droite.`,
        `**Unité :** mm. **Outil :** laser.`,
        `**Mesurée par :** la seconde personne, le dimanche 27 décembre 2026.`,
        `**Photo :** oui, avec les deux flèches dessinées.`,
        `**Obstacle :** poignée du radiateur sous la fenêtre.`,
        `**État :** mesurée.`,
        `**Question de contrôle :** aucune, plus haute que large comme ses voisines.`,
        `**Règle de l’exemple :** la plus petite valeur, moins 4 mm en largeur et en hauteur.`,
        `**Taille commandée :** largeur 1196, hauteur 1396.`,
      ], after: [
        `L’obstacle n’est pas une mesure, et c’est pourtant la ligne que le poseur lira en premier.`,
      ] },
      { heading: 'La même fiche, vide, à copier', body: [
        `Remplissez-la à la main pour cinq ouvertures de votre prochain chantier. Les lignes difficiles à remplir sont celles qu’il faut régler avant de parler d’écrans.`,
      ], list: [
        `**Objet :** [ ] **Lieu et numéro :** [ ]`,
        `**Dessin avec deux flèches :** [ ]`,
        `**Largeur, point 1, 2, 3 :** [ ] [ ] [ ]`,
        `**Hauteur, point 1, 2, 3 :** [ ] [ ] [ ]`,
        `**Unité du métier :** [ ] **Outil :** [mètre ; laser ; appareil photo ; position ; plan]`,
        `**Mesurée par, le :** [ ]`,
        `**Photo :** [ ] **Obstacle :** [ ]`,
        `**État :** [mesurée ; estimée ; à confirmer ; non mesurée, parce que…]`,
        `**Règle, et sa source :** [ ]`,
        `**Taille commandée, largeur :** [ ] **hauteur :** [ ]`,
      ] },
      { heading: 'La première version : un objet, une équipe, deux cases', body: [
        `Une version étroite, pendant un mois, montre si le chemin tient.`,
      ], preOrdered: [
        `**Un seul type d’objet,** celui dont une erreur est la plus difficile à rattraper.`,
        `**Une seule équipe,** avec au moins deux personnes qui mesurent.`,
        `**Deux cases nommées** et un dessin avec sa flèche.`,
        `**Les états « à confirmer » et « non mesuré »,** dès le premier jour.`,
        `**Un seul contrôle,** celui du sens.`,
        `**L’export de la commande** vers l’atelier, sans nouvelle frappe.`,
      ], after: [
        `Peuvent attendre : la numérisation en 3D, la mesure par photo, l’IA, la connexion au laser, l’accès du client final.`,
      ] },
      { heading: 'Neuf erreurs à chercher dans une démonstration', body: [
        `Apportez deux fenêtres réelles, dont une plus large que haute. Demandez à voir chaque cas.`,
      ], list: [
        `**Un champ unique « dimensions »** où l’on tape les deux nombres.`,
        `**Une unité à choisir** dans une liste, fenêtre par fenêtre.`,
        `**Un 0** à la place d’une mesure absente.`,
        `**Une mesure d’appareil photo** rangée comme une mesure au laser.`,
        `**Une précision promise** sans objet, ni distance, ni source.`,
        `**Une taille commandée seule,** sans la mesure brute.`,
        `**Une mesure corrigée** dont l’ancienne valeur a disparu.`,
        `**Un contrôle qui s’affiche au bureau,** après le départ de l’équipe.`,
        `**Un ordre de fabrication retapé** à partir d’un PDF.`,
      ] },
      { heading: 'Le premier mois : cinq choses à compter', body: [
        `Aucun gain n’est promis ici. Notez d’abord le mois précédent, même de mémoire.`,
      ], list: [
        `**Les pièces refaites,** avec la cause : sens, unité, point manquant, règle, frappe.`,
        `**Les retours sur place** pour reprendre une mesure.`,
        `**Les nombres retapés,** passage par passage.`,
        `**Les fiches envoyées incomplètes.**`,
        `**Les questions de contrôle :** posées, utiles, pour rien.`,
      ], after: [
        `La colonne « cause » vaut plus que le total. Si les pièces refaites viennent du jeu et non du sens, c’est la règle qu’il faut reprendre, pas l’écran de saisie.`,
      ] },
      { heading: 'Douze phrases pour le cahier des charges', body: [
        `Chacune se vérifie. Pour la structure du document, voyez [le cahier des charges](${L.cahier}).`,
      ], preOrdered: [
        `La largeur et la hauteur ont chacune une case nommée, avec une flèche sur un dessin ; aucun champ n’accepte les deux nombres.`,
        `L’unité de saisie est fixée par type d’objet ; l’utilisateur ne la tape jamais.`,
        `Chaque mesure garde l’objet, le lieu, le sens, la valeur, l’unité, l’outil, la personne, la date et l’état.`,
        `L’application affiche ce qu’il faut mesurer avant de recevoir la valeur d’un laser.`,
        `Une valeur hors des bornes de l’objet demande une confirmation, gardée avec le nom de la personne.`,
        `Une ouverture dont le sens diffère de celui de ses voisines déclenche une question sur place.`,
        `« Non mesuré », « estimée » et « à confirmer » s’affichent avec des mots et un dessin, jamais avec un 0.`,
        `Le nombre de points par largeur et par hauteur est réglé par produit, avec la source de la consigne.`,
        `La mesure brute et la taille commandée sont deux champs ; la règle entre les deux est datée.`,
        `Aucun ordre de fabrication ne part avec une mesure estimée, à confirmer ou absente.`,
        `Du chantier à l’étiquette, aucune dimension n’est retapée.`,
        `Après la commande, toute nouvelle valeur crée une version, avec sa raison, et prévient l’atelier.`,
      ] },
      { heading: 'La recevoir avec la fenêtre retournée', body: [
        `Le meilleur essai est celui de la scène. Faites volontairement l’erreur, et regardez qui est prévenu.`,
      ], list: [
        `**Tapez 1400 comme largeur de la fenêtre 12,** et 1200 comme hauteur. La question doit venir avant de quitter l’étage.`,
        `**Tapez 1,4** dans une case en millimètres.`,
        `**Envoyez 33 fenêtres sur 34.** L’écran doit nommer l’absente.`,
        `**Mesurez la même fenêtre sur deux téléphones** sans réseau, puis rétablissez la connexion.`,
        `**Changez une mesure après la commande.** L’ancienne valeur doit rester visible, et l’atelier doit recevoir un message.`,
        `**Imprimez l’étiquette** en français et en arabe, et posez-la sur la bonne ouverture sans demander d’aide.`,
      ], after: [
        `Notez chaque essai avec son résultat. Pour organiser cette journée, voyez [le cahier de recette](${L.recette}).`,
      ] },
      { heading: 'Douze situations : ce que fait l’application, ce que lit la personne', body: [
        `Pour chaque cas : l’action, puis la phrase affichée.`,
      ], list: [
        `**Deux personnes, même fenêtre.** Les deux mesures sont gardées. « Fenêtre 12 : 1200 et 1206 en largeur. Laquelle retenir ? »`,
        `**Une unité oubliée.** La valeur est mise en attente. « 1,4 dans une case en mm. Vouliez-vous dire 1400 ? »`,
        `**Une pièce fermée à clé.** Ses fenêtres passent à « non mesuré ». « Bureau fermé : 2 fenêtres à reprendre. »`,
        `**Le laser n’a plus de pile.** L’outil change, la case reste. « Mètre ruban. Largeur de la fenêtre 28 ? »`,
        `**Une fenêtre remplacée depuis.** L’ancienne mesure est datée. « Mesurée avant les travaux. À reprendre. »`,
        `**Une mesure estimée.** Le devis part, l’ordre attend. « 3 mesures estimées : fabrication bloquée. »`,
        `**Une photo sans repère.** La photo est gardée, la case reste vide. « Pas de feuille A4 visible : aucune mesure calculée. »`,
        `**Pas de réseau.** Tout reste sur le téléphone. « 14 fenêtres en attente d’envoi. »`,
        `**Une fiche envoyée avec 33 sur 34.** Le bureau reçoit la fiche, pas l’atelier. « Il manque la fenêtre 21. »`,
        `**Une commande déjà en production.** La nouvelle valeur devient une version. « L’atelier a commencé. Appelez-le avant de valider. »`,
        `**Une valeur lue sur un plan.** L’étiquette suit le nombre. « Cote lue, à relever avant fabrication. »`,
        `**Le client envoie ses propres mesures.** Elles portent son nom. « Mesures du client : à vérifier sur place avant de fabriquer. »`,
      ], after: [
        `La dernière situation mérite sa propre règle écrite : qui refait les mesures du client, et avant quelle étape.`,
      ] },
      { heading: 'Onze mots pour parler avec l’équipe technique', body: [
        `Une phrase pour chacun.`,
      ], list: [
        `**Tolérance :** l’écart accepté par le fabricant entre la taille demandée et la taille livrée.`,
        `**Jeu :** l’espace laissé volontairement entre l’objet et son ouverture.`,
        `**LiDAR :** un capteur qui mesure des distances avec de la lumière.`,
        `**Réalité augmentée :** l’affichage d’éléments dessinés par-dessus l’image de l’appareil photo.`,
        `**Profondeur :** pour chaque point de l’image, sa distance au téléphone.`,
        `**Rayon d’exactitude (accuracy) :** la taille du cercle autour d’une position.`,
        `**Percentile :** la part des cas couverts ; au 68e percentile, 68 cas sur 100 sont dans le cercle.`,
        `**Bluetooth :** la liaison sans fil à courte distance entre un laser et un téléphone.`,
        `**Valeur brute :** le nombre lu sur place, avant toute règle.`,
        `**Version :** un état daté d’une mesure, gardé quand elle change.`,
        `**Export :** l’envoi des données dans un format que l’autre logiciel sait lire.`,
      ] },
      { heading: 'Les meilleures entreprises pour créer une application de mesure en Algérie', body: [
        `Cette page ne classe personne. Partez de listes avec leurs sources, gardez-en trois, et posez à chacune les mêmes questions.`,
      ], list: [
        `[Les entreprises de développement d’applications en Algérie, comparées](${L.topapp})`,
        `[Les entreprises de développement d’applications mobiles](${L.entapp})`,
        `[Le développement de logiciels sur mesure](${L.surmesure})`,
      ], after: [
        `Ces listes n’ont pas vérifié l’expérience de ces entreprises avec la mesure. Six questions à poser à toutes, la nôtre comprise. **Demandez un écran ou un document, pas une promesse.**`,
      ], ordered: [
        `**« Comment l’application sait-elle quel nombre est la largeur ? »**`,
        `**« Que devient une mesure changée après la commande ? »**`,
        `**« Que voit l’atelier quand une mesure est estimée ? »**`,
        `**« Où est écrite la règle entre la mesure et la taille commandée ? »**`,
        `**« Que se passe-t-il sans réseau, à deux sur la même fenêtre ? »**`,
        `**« D’où vient la précision que vous annoncez, et à quelle distance ? »**`,
      ] },
      { heading: 'Symloop, et votre fenêtre 12', body: [
        `Symloop est une société de logiciels à Alger et à Sétif, avec plus de 100 projets livrés. Elle construit des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA, y compris de l’IA privée sur les serveurs du client ou en Europe.`,
      ], list: [
        `**Un périmètre écrit avant de commencer.** Les douze phrases de cette page peuvent y entrer telles quelles.`,
        `**Une démonstration toutes les deux semaines.** Apportez-y une fenêtre retournée.`,
        `**Le code et les comptes au nom du client.** Pour toute autre règle, par exemple qui peut changer une mesure, faites-la écrire dans le périmètre.`,
        `**Une note de 5.0 sur Clutch,** à lire à la source.`,
      ], after: [
        `Venez avec trois feuilles de mesures réelles et un objet refait. Voyez [le développement de logiciels](${L.soft}) et [les applications mobiles](${L.mobile}), puis [écrivez-nous](${L.contact}).`,
      ] },
      { heading: 'Douze questions sur une application de mesure', faq: [
        { q: 'Puis-je mesurer avec mon téléphone ?', a: `Oui, pour estimer. L’iPhone a une application Mesures, et Google propose aux développeurs Android des données de profondeur avec ARCore. Pour fabriquer, reprenez la cote avec un mètre ruban ou un laser.` },
        { q: 'Quelle est l’exactitude d’une mesure par l’appareil photo ?', a: `Les fabricants donnent des conditions plutôt qu’un chiffre. Apple parle de mesures approximatives, avec des objets entre 0,5 et 3 mètres. Google indique que la profondeur d’ARCore est la plus exacte entre un demi-mètre et environ cinq mètres. Pages lues le 1er janvier 2027.` },
        { q: 'Comment mesurer une surface avec une application ?', a: `Mesurez deux longueurs, nommez-les, et laissez l’application multiplier. Attention à l’erreur : 2 % de trop sur chaque côté donnent 4,04 % de trop sur la surface.` },
        { q: 'Comment mesurer une distance à l’extérieur ?', a: `Sur une grande longueur, la position du téléphone donne un ordre de grandeur. GPS.gov cite un rayon de 4,9 m à ciel ouvert, moins bon près des bâtiments, des ponts et des arbres. Pour commander une clôture, mesurez sur place.` },
        { q: 'Faut-il un téléphone particulier ?', a: `Pas pour deux cases, un dessin et une photo. Pour numériser une pièce avec RoomPlan d’Apple, il faut un appareil équipé d’un capteur LiDAR. Gardez la saisie à la main pour tous les autres.` },
        { q: 'L’application peut-elle se connecter à mon laser ?', a: `Si votre laser transmet ses valeurs et que son fabricant documente cette liaison, oui. Vérifiez-le sur votre modèle avant de signer. L’application doit demander ce que vous mesurez avant de recevoir la valeur.` },
        { q: 'Peut-on mesurer à partir d’une photo ?', a: `Oui, avec un objet de taille connue dans le même plan, comme une feuille A4 de 210 mm sur 297 mm, et une photo prise en face. Le résultat reste une estimation.` },
        { q: 'Une application peut-elle remplacer un géomètre ?', a: `Non. Pour une limite de terrain, adressez-vous à un géomètre professionnel. L’application peut préparer un devis, pas fixer une limite.` },
        { q: 'Millimètres ou centimètres ?', a: `Une seule unité par métier pour la saisie. Le millimètre évite la virgule dans un atelier. L’affichage pour le client peut être en mètres.` },
        { q: 'L’application fonctionne-t-elle sans réseau ?', a: `Elle doit le faire. Les mesures, les dessins et les photos restent sur le téléphone, et l’écran dit ce qui attend l’envoi.` },
        { q: 'Peut-elle faire le devis et la commande ?', a: `Oui, si la mesure et la taille commandée sont deux champs séparés et que la règle est écrite. Le devis accepte une estimation signalée, l’ordre de fabrication non.` },
        { q: 'Par où commencer ?', a: `Par une feuille. Un dessin, une flèche, deux cases nommées, une ligne « à confirmer ». Utilisez-la un mois, et notez chaque pièce refaite avec sa cause. Ce cahier sera votre meilleur document de départ.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'Personne n’avait écrit lequel des deux nombres était la largeur.' },
      { after: 9, text: 'La valeur arrive sans frappe. Elle arrive aussi sans nom.' },
      { after: 16, text: 'Un nombre faux au départ voyage très bien, lui aussi.' },
    ],
    cta: { eyebrow: 'Vos ouvertures, vos feuilles, votre atelier', title: 'Quelle pièce avez-vous dû refaire à cause d’un nombre ?', body: 'Envoyez-nous trois feuilles de mesures et l’histoire d’un objet refait : ce qui était écrit, ce que l’atelier a lu, et quand l’erreur s’est vue. Symloop est une société de logiciels à Alger et à Sétif, avec plus de 100 projets livrés. Périmètre écrit avant de commencer, démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: L.menuis, kind: 'Menuiserie', name: 'Logiciel de menuiserie : devis par châssis, débit, pose' },
      { href: L.config, kind: 'Sur mesure', name: 'Configurateur : options, règles, prix' },
      { href: L.ra, kind: '3D', name: 'Réalité augmentée : voir avant d’acheter' },
      { href: L.photos, kind: 'Preuve', name: 'Les photos qui font foi' },
      { href: L.horsligne, kind: 'Terrain', name: 'Application hors ligne et synchronisation' },
      { href: L.topapp, kind: 'Liste sourcée', name: 'Entreprises de développement d’applications' },
    ] },
  },
  en: {
    kind: 'Blinds, flooring, tiles, kitchens, glass, signs, paint, fencing, irrigation, event stands, founders · Algeria · 2027',
    title: 'Measuring app in Algeria (2027): 34 windows measured right, nine blinds arrived sideways',
    dek: 'A tape or a laser already measures. What a company has to build is the path of the number: what it measures, in which direction, in which unit, with which tool, and into which order it goes without being typed again.',
    publishedAt: 'January 2027', readTime: '40 min read', author: 'Symloop', about: ['Measuring app', 'App to measure an area', 'Distance measuring app', 'Measuring with a phone', 'Site measurement app', 'Measuring from a photo', 'Measurement sheet', 'Made-to-size orders'],
    intro: [
      `**Measuring app: getting a length is the shortest part of the job, because a tape, a laser or the phone’s camera already gives one.** What a company has to build is the path of that number: what it measures, in which direction, in which unit, with which tool, and into which order it goes without being typed again.`,
      `This page is for a company that sells, makes or installs something to size: blinds and curtains, flooring, tiles, kitchens, glass, signs, paint, insulation, fencing, garden irrigation, moving, event stands. It is also for a founder with an idea for a measuring service. You do not need to know how to code.`,
      `**You only want to measure a table tonight?** The measuring application already on your phone, or a tape, does that. This page will teach you nothing more.`,
      `**The examples are constructed:** the blinds company, the two people, the office floor, the 34 windows, the room of 24 m², the boxes of tiles, the clearances of a few millimetres and the rate of one error in 100. They show a mechanism and describe no client. What is real is the information from the pages cited, read on 1 January 2027; those pages may change.`,
    ],
    sections: [
      { heading: 'Two lasers, 34 windows and nine blinds made sideways', body: [
        `The scene is constructed for this example. A company supplies the blinds for an office floor: 34 windows. On a Sunday morning, two people come to measure, each with a laser.`,
      ], preOrdered: [
        `**The first person measures 20 windows.** They write the width first, then the height.`,
        `**The second person measures the other 14.** They write the height first, then the width. It is their habit.`,
        `**Window 12 belongs to the second person.** It is 1200 mm wide and 1400 mm high. On the sheet: “1400 × 1200”.`,
        `**The workshop reads width × height,** as it does for all its orders. It makes a blind 1400 mm wide and 1200 mm high.`,
        `**On installation day,** of the second person’s 14 windows, 5 are square: no harm done. The other 9 blinds were made sideways.`,
      ], after: [
        `**Nobody measured badly.** Both lasers were right, to the millimetre. Nobody had written which of the two numbers was the width.`,
        `A blind 1400 mm wide and 1200 mm high cannot be cut down for this window: it is not tall enough. Made to size for an opening that does not exist, it is of no use to anybody else.`,
      ] },
      { heading: 'The short answer, in nine decisions', body: [
        `Each one is explained below.`,
      ], list: [
        `**A number without a name is not a measurement.** Object, direction, value, unit, tool, person, date.`,
        `**The application asks before the measurement is taken:** “Width of window 12?”`,
        `**One entry unit per trade,** never typed as free text.`,
        `**The tool depends on the size of the object.** The camera can estimate a window, the phone’s location a large plot; the reverse makes no sense.`,
        `**An opening is measured at several points,** following the manufacturer’s instructions.`,
        `**The raw measurement and the ordered size** are two numbers, and both are kept.`,
        `**A doubt can be written down:** “not measured”, “to confirm”. It never looks like zero.`,
        `**The check happens on site,** while it still costs one minute.`,
        `**The number travels by itself** as far as the installer’s label.`,
      ], after: [
        `**What this page does not cover.** Quotes by frame and bar cutting: [joinery software](${L.menuis}). Quantities for a whole building: [construction software](${L.btp}). Seeing a piece of furniture in your home: [augmented reality](${L.ra}). The options and prices of a product: [the made-to-order configurator](${L.config}). The area of a plot read on a web map, and how maps distort: [the interactive map](${L.carte}).`,
      ] },
      { heading: 'Do you need to build one? Three honest cases', body: [
        `Only one of the three calls for development.`,
      ], preOrdered: [
        `**One room, at home.** The phone’s measuring application gives a rough figure, a tape gives the dimension.`,
        `**A few orders a month.** A paper sheet with a drawing of a window, an arrow, and two boxes named “width” and “height”. In our example, it would have prevented eight of the nine sideways blinds; the ninth comes from a slip, shown further down.`,
        `**Your own function.** It is justified when several people measure, when sizes feed quotes and orders every day, and when an error comes back as a made-to-size object nobody wants.`,
      ], after: [
        `Try the sheet for a month before you talk about software. If your teams do not fill in two boxes on paper, a screen will not fill them in for them.`,
      ] },
      { heading: 'Four ways to write down the same window', body: [
        `Here are the 34 windows of the scene. The second person measures windows 1 to 14, the first person windows 15 to 34. Only one thing changes: how the two numbers are written. A blind is “sideways” when the workshop receives the width in place of the height; a square window is not at risk. Choose.`,
      ], visual: 'notes', after: [
        `**Two bare numbers:** 9 sideways blinds. The second person follows their habit on all 14 windows, 5 of them square. **A sentence at the top of the sheet, “width × height”:** 3 sideways blinds. In the example, it is followed on page 1, windows 1 to 10. Page 2 does not repeat it, and the habit returns: windows 11, 12 and 13. Window 14 is square.`,
        `**Two named boxes and a drawing:** 1 sideways blind. The habit no longer matters. What remains is a slip, which we placed on window 12: both numbers entered in the wrong boxes. **Boxes, photo and question:** 0 sideways blinds, and 4 questions.`,
        `The question is this one: “This window is wider than it is tall, and its neighbours are taller than they are wide. Is that right?” It catches window 12. It is also asked for nothing at windows 18, 25 and 31, which really are wide and low: 1800 mm wide, 600 mm high. **Three “yes” answers against one blind to remake: that is the price of the last way.**`,
      ] },
      { heading: 'What a complete measurement contains', body: [
        `“1200” says nothing. Here are the nine pieces of information that turn it into a measurement. The application fills in the person and the date itself, and suggests the others.`,
      ], list: [
        `**Object:** roller blind, worktop, pane of glass.`,
        `**Place:** second floor, street-side office, window 12.`,
        `**Direction:** width, height, depth, diagonal.`,
        `**Value:** 1200.`,
        `**Unit:** the millimetre, set for the whole trade.`,
        `**Tool:** tape, laser, camera, location, plan.`,
        `**Person:** the one who read the number, not the one who copied it.`,
        `**Date:** the day of the measurement, not the day of the quote.`,
        `**Status:** measured, estimated, to confirm.`,
      ], after: [
        `If only one line could be compulsory, keep the direction. It is the one that was missing in the scene.`,
        `**The status decides what happens next.** A quote can go out with estimated measurements, if it says so. A production order only goes out with measurements that were really taken.`,
      ] },
      { heading: 'One unit to enter, another to display', body: [
        `“1.40”, “140” and “1400” are the same window, written by three people. The metre is [the unit of length of the International System](${L.bipm}), as read on the BIPM page on 1 January 2027. The rest is a choice of display.`,
      ], list: [
        `**Each trade has its entry unit.** The millimetre for a blinds workshop, for example.`,
        `**The unit is never typed.** It is printed in the box, to the right of the number.`,
        `**The display can change.** The customer reads 1.40 m on the quote, the workshop reads 1400 mm on its order, and the stored value is the same.`,
        `**A decimal point is a signal.** If someone enters “1.4” in a box set to millimetres, the application asks: “1400 mm?”`,
        `**Limits for each object.** A window of 14 m or 14 cm is not rejected without a word: the application asks for a confirmation or a correction.`,
      ], after: [
        `The limits come from your past orders: the smallest and the largest window you have fitted. An exception is still possible, with a confirmation and a name.`,
      ] },
      { heading: 'Which tool for which size?', body: [
        `An error only means something next to the length being measured. The figure takes one real number, the 4.9 m that GPS.gov gives for a phone’s location under open sky, and sets it against five constructed lengths. Choose what you are measuring.`,
      ], visual: 'outils', after: [
        `At one end only, 4.9 m is **61 times** a switch plate of 8 cm, **3.5 times** a window of 1.40 m, **82%** of a room of 6 m, **27%** of a façade of 18 m and **2.5%** of a plot 200 m long.`,
        `This calculation covers one end only. A distance between two locations has two ends, and their errors can add up or cancel out: do not read these percentages as the error of your measurement.`,
        `**The rule to remember for a distance measuring app:** it offers the tool that suits the object, and does not offer the ones that make no sense. In front of a window, there is no “location” button.`,
      ] },
      { heading: 'Measuring with the phone’s camera', body: [
        `Two official pages say what to expect. We read them on 1 January 2027.`,
      ], list: [
        `**Apple,** for its Measure app on iPhone, [recommends well-defined objects located 0.5 to 3 metres](${L.apple}) from the phone, and states that measurements are approximate.`,
        `**Google,** for ARCore depth data, says it is [most accurate between half a metre and about five metres](${L.arcore}) from the real-world scene.`,
      ], after: [
        `**What we take from this for your screen:** a camera measurement is for estimating, preparing a quote, catching a large error. It is not for cutting glass. It enters the sheet with the status “estimated” and the sentence “to confirm before production”.`,
        `One useful role is comparison: for the width of window 12, someone entered 1400, and the camera estimates 1210. The application does not choose between the two. It asks: “Is this really the width?”`,
      ] },
      { heading: 'Scanning a whole room', body: [
        `Apple offers developers a tool called RoomPlan, [available from iOS 16](${L.rpdoc}). It uses the camera and the LiDAR sensor to build a 3D model of an interior room, with its walls, windows, openings and doors.`,
      ], list: [
        `**A limit on size.** In [its 2022 presentation](${L.wwdc}), Apple says the tool works best for a single residential room of about 9 metres by 9 at most.`,
        `**A limit on light.** The same presentation recommends at least 50 lux.`,
        `**A limit on materials.** Full-height mirrors and glass are named there as a challenge.`,
        `**A limit on phones.** The device must have a LiDAR sensor.`,
      ], after: [
        `**So: not every phone, and not every room.** A glazed open-plan office combines several of these difficulties. Keep manual entry in every case, and treat the scanned model as a starting plan, whose production sizes are taken again one by one.`,
      ] },
      { heading: 'The laser that sends its measurement', body: [
        `Some lasers send the value to the phone. The manufacturer’s page for the [Leica DISTO X3](${L.leica}), read on 1 January 2027, describes measurement data being transferred to a phone or a tablet over Bluetooth. It is an example, not a recommendation.`,
      ], after: [
        `**The value arrives without typing. It also arrives without a name.** The laser knows the distance between itself and the wall opposite. It does not know whether that is the width of window 12 or the height of window 13.`,
        `So the order of the steps changes everything. The application shows the question first: “Width of window 12?”, with the arrow on the drawing. The person aims, presses, and the value lands in that box. Then the screen moves to the height, and the arrow turns.`,
        `Plan for a flat battery. The same screen accepts a typed value, with the tool “tape”. To connect other devices, see [the IoT integrator](${L.iot}).`,
      ] },
      { heading: 'Measuring a distance outdoors, with the phone’s location', body: [
        `An app to measure an area outdoors can follow you around a plot and join up the points. Two official facts set what that is worth.`,
      ], list: [
        `**GPS.gov** writes that GPS-enabled smartphones are typically accurate [to within a 4.9 m radius under open sky](${L.gpsgov}), and that this gets worse near buildings, bridges and trees.`,
        `**Android** documents [the radius supplied with each location](${L.android}): there is a 68% chance that the true location is inside the circle. So about one time in three, it is outside.`,
      ], after: [
        `**For a large plot, this gives a rough figure:** enough to prepare an irrigation or fencing quote before coming to measure. Show the radius next to the result, and save the measurement as “estimated”.`,
        `**For the boundary of a plot, it does not replace a professional surveyor.** The application says so under the result.`,
        `To find your way with no signal, see [offline GPS](${L.gps}); for the plots of a farm, [the farm management app](${L.ferme}).`,
      ] },
      { heading: 'A small error on the length, almost double on the area', body: [
        `A constructed room measures 6.00 m by 4.00 m, which is 24 m². The tiles are sold in boxes of 1.44 m². The example adds 10% for cuts and rounds up to a full box. Move the error, the same on both sides.`,
      ], visual: 'erreur', after: [
        `**No error:** 24 m², 19 boxes. **2% too much on each side:** 24.97 m², or 4.04% too much, and 20 boxes. **4% too much:** 25.96 m², or 8.16%, and still 20 boxes. **4% too little:** 22.12 m², 17 boxes, and 2 are missing halfway through the job.`,
        `Why 4.04 and not 4? Because the two errors multiply: 1.02 × 1.02 = 1.0404. That is arithmetic, not an opinion.`,
        `Rounding hides the error or makes it larger: from 2% to 4% too much, the order stays the same; at 1% too little, one box is already missing. **The allowance for cuts comes from the trade and the manufacturer, not from this page.** The application keeps it separate and visible, so that nobody adds it twice.`,
      ] },
      { heading: 'Measuring from a photo, with a sheet of A4', body: [
        `A customer sends a photo of their wall and asks for a price. Measuring from a photo is possible if an object of known size is in the picture: a sheet of A4 is 210 mm by 297 mm.`,
      ], preOrdered: [
        `**The sheet is stuck to the wall,** in the same plane as the object. Held in the hand in front of the wall, it is closer to the phone, so it looks larger in the photo, and the object seems smaller than it is.`,
        `**The photo is taken from straight in front.** From the side, the far edge shrinks: that is perspective. Two identical tiles no longer have the same width.`,
        `**The person touches the four corners of the sheet,** then the edges of the object. The application does the calculation.`,
      ], after: [
        `Picture a tiled corridor: at the far end, the tiles look tiny. They are all the same size. A photo with no reference does not say how far away the things it shows are.`,
        `The result carries the label “estimate”. With no reference in the picture, the application keeps the photo and leaves the box empty. To read a handwritten measurement sheet, see [the document scanner](${L.scan}); to keep photos as evidence, [photos that count as proof](${L.photos}).`,
      ] },
      { heading: 'A dimension read on a plan is not one taken on site', body: [
        `A plan says what was supposed to be built. The wall says what was built.`,
      ], list: [
        `**The scale.** A distance read on a plan only means something with its scale. A print reduced to fit the page makes it wrong.`,
        `**The date.** An old plan knows nothing of the partition added since.`,
        `**The label.** The application records “read on plan, version of…”, next to “taken on site, by…”.`,
      ], after: [
        `A dimension read on a plan is enough for a first quote. For production, the one taken on site replaces it, and the old one stays visible underneath. A large gap between the two deserves a question: was the right room measured?`,
      ] },
      { heading: 'How many points should be measured on each width?', body: [
        `An opening is rarely a perfect rectangle. Here are 34 other constructed openings, where each width varies by 2 to 9 mm depending on the height at which it is measured. The blind is ordered at the smallest width measured, minus 4 mm of clearance. It jams if it is wider than the narrowest place. Add points.`,
      ], visual: 'points', after: [
        `**One point, in the middle:** 13 blinds out of 34 jam. **Two points, adding the top:** 6. **Three points, adding the bottom:** 2. **Four points:** 1. **Five points:** 0.`,
        `**The calculation for opening 7.** Its widths: 1208 in the middle, 1206 at the top, 1200 at the bottom, 1201 and 1203 in between. With one point, the order is 1208 − 4 = 1204: too wide for a gap of 1200. With two points, 1206 − 4 = 1202: still too wide. With three, 1200 − 4 = 1196: it fits.`,
        `**When does one more point stop being worth it?** Each point adds 34 measurements. The second prevents 7 jammed blinds, the third 4, the fourth 1, the fifth 1. In this example, three points are a good place to stop, and a fourth is justified if the blind takes a long time to remake.`,
        `**The manufacturer’s instructions come before this example:** where to measure, how many times, and what clearance to leave. The application repeats them on the entry screen, with their source.`,
      ] },
      { heading: 'The raw measurement and the ordered size', body: [
        `1200 mm is the width of the opening. 1196 mm is the width of the blind. If the sheet holds only one number, nobody knows whether the clearance has already been taken off, and it may be taken off twice.`,
      ], list: [
        `**Two columns,** always visible together: “measured” and “ordered”.`,
        `**One rule between them,** written once for each product: the clearance of a blind, the cut of a panel, the fold of a fabric.`,
        `**No mental arithmetic on site.** The person enters what they read. The application applies the rule.`,
        `**A dated rule.** If the manufacturer changes the instructions, old orders keep the old rule.`,
      ], after: [
        `This way, a blind that is too narrow is explained in two minutes: wrong measurement, or wrong rule? Without the two columns, the discussion never ends.`,
      ] },
      { heading: 'How many times is the number retyped?', body: [
        `Between the window and the installation, the number goes through five passages: site to quote, quote to order, order to workshop, workshop to label, label to installer. At each passage, 34 windows and two numbers make 68 numbers. Tick the passages where the number travels by itself.`,
      ], visual: 'frappe', after: [
        `**No passage connected:** 340 numbers retyped. At a constructed rate of one error in 100 numbers typed, expect about 3. **One passage connected:** 272. **All five:** 0. We round to the nearest whole number; with a single manual passage, 68 numbers, the answer is “fewer than one”.`,
        `**When the error is noticed matters as much as how many there are.** Typed before production, it becomes a blind, discovered at installation and to be remade. Typed after, it only affects the label: the blind is right, and the error shows when it is unpacked. So connect the first three passages first.`,
        `**A number that is wrong at the start travels very well too.** Connecting the passages would not have corrected window 12. You need both: named boxes on site, and a path without typing. To connect software you already have, see [integration through an API](${L.api}); for the label, [printing from the application](${L.etiq}).`,
      ] },
      { heading: 'Check before leaving the floor', body: [
        `On site, a check takes a minute. Back at the office, it takes a trip. So the application asks its questions before the team leaves.`,
      ], list: [
        `**A window wider than its wall.** One of the two measurements is wrong.`,
        `**Pieces that add up to more than the length** of the room.`,
        `**A neighbour twice as large** as the others.`,
        `**A direction that changes** from one window to the next, as at window 12.`,
        `**A missing one:** “33 of 34. Window 21 has no height.”`,
      ], after: [
        `**A question is not a refusal.** The person answers “that is right”, and the answer is kept with their name. Count the questions asked for nothing too: if there are too many, people end up answering “yes” without looking. In our figure, that is 3 out of 4, for 34 windows.`,
      ] },
      { heading: 'There must be a way to write down a doubt', body: [
        `A cupboard hides the edge of window 27. The person cannot get the height. If the screen only accepts numbers, they will write one.`,
      ], list: [
        `**“Not measured”** is an answer, with its reason: “cupboard in the way”.`,
        `**“Estimated”** is another answer, with the tool used.`,
        `**“To confirm”** blocks production, not the quote.`,
        `**An empty box never shows 0.** Zero is a number; a missing value has its own symbol and its own word.`,
      ], after: [
        `The list of doubts becomes the to-do list for the next visit: three windows, the reason for each, the floor. To organise that visit, see [field work](${L.interv}).`,
      ] },
      { heading: 'A measurement has an age, and nobody changes it silently', body: [
        `Between the measurement and the installation, a frame is redone or a floor is raised. The measurement was right. It no longer is.`,
      ], list: [
        `**The date is shown next to the number** on the quote and on the production order.`,
        `**One question to the customer before production:** “Has any work changed these openings since they were measured?”`,
        `**A new value creates a new version,** with its reason and its author. The old one can still be read.`,
        `**After the order, the workshop is told** and answers: “not started”, “in progress”, “already made”.`,
      ], after: [
        `Also write down who is allowed to change a measurement after the order. One name, and one deputy. Otherwise two people will correct the same window, each in their own way.`,
      ] },
      { heading: 'Offline, with two people on the same floor', body: [
        `A basement, a new building, a floor with no signal: the sheet, the drawings and the photos stay on the phone, and are sent later.`,
      ], list: [
        `**Each window has its own record.** Two people measuring two windows do not get in each other’s way.`,
        `**The same window measured twice** keeps both measurements. The application shows the gap and asks which one to keep.`,
        `**The screen says what has not been sent:** “12 windows on this phone, waiting to be sent”.`,
        `**The office sees “20 of 34 received”** and sends nothing to the workshop before 34.`,
      ], after: [
        `How this delayed sending works is explained in [the offline application](${L.horsligne}).`,
      ] },
      { heading: 'French, Arabic, Darija: two boxes are better than a × sign', body: [
        `On the same job, one person says “largeur”, another “العرض”. The number is the same, provided it keeps its name.`,
      ], list: [
        `**In an Arabic sentence,** the text is read from right to left, and a number from left to right. Two numbers separated by a × sign can then be displayed in the opposite order to the one in which they were typed, if the software does not prevent it. It is one more reason to have two named boxes.`,
        `**The drawing carries the arrow.** It speaks every language of the team.`,
        `**The workshop’s words** are chosen once, in each language, and used again on the label.`,
      ], after: [
        `Test the Arabic screen with a width of 1200 and a height of 1400, then read the printed production order. For the rest, see [the application in Arabic and French](${L.langues}).`,
      ] },
      { heading: 'Wearing gloves, in the sun, with the tape in the other hand', body: [
        `The person measuring has one free hand, sometimes none.`,
      ], list: [
        `**Large number keys,** without the phone’s full keyboard.`,
        `**One question per screen,** with the drawing and the arrow.`,
        `**Voice entry, read back aloud.** The person says “twelve hundred”. The phone answers: “twelve hundred, width”. They confirm or correct.`,
        `**Strong contrast,** and never a colour on its own to say “to confirm”.`,
        `**A visible undo button,** because fingers in gloves hit the wrong key.`,
      ], after: [
        `Test how well dictation works with your own teams and your own site noise before you rely on it. The keys stay available beside it.`,
      ] },
      { heading: 'What AI can do here, and what it does not do', body: [
        `AI can help in three places, under supervision.`,
      ], list: [
        `**Suggest the windows visible in a photo,** numbered, to prepare the list before measuring.`,
        `**Read a handwritten sheet** and suggest the values, each one next to the picture of its line.`,
        `**Point out the odd one:** the window that does not look like its neighbours.`,
      ], after: [
        `**It does not invent a length.** Each value keeps its tool and the person who confirmed it. An AI that reads “1400 × 1200” on a sheet knows no better than the workshop which one is the width: it has to ask. Test it on your own sheets before you trust it. To keep this data in-house, a [private AI](${L.ai}) can run on your servers.`,
      ] },
      { heading: 'The same path for a floor, a pane of glass or a fence', body: [
        `Blinds are the example. Other trades have the same two questions: which number is which, and what has to be taken off?`,
      ], list: [
        `**Flooring and tiles:** length and width of the room, doors and pillars to deduct, the allowance for cuts kept separate.`,
        `**Kitchen:** wall length, water supply, sockets, and the real angle of the corner, which is not assumed to be square.`,
        `**Glass:** width, height and both diagonals, which show whether the opening is square.`,
        `**Paint and insulation:** wall area, minus the openings, with the number of coats in another box.`,
        `**Sign:** width and height available on the façade, and whatever sticks out: air conditioner, cable, shutter.`,
        `**Fencing and irrigation:** length of each side, gates, and measurements taken on site before the order.`,
        `**Moving and event stands:** the largest piece of furniture or panel, and the narrowest passage on its way.`,
      ], after: [
        `Start with just one of these objects. A single screen for every trade turns back into a sheet with two numbers.`,
      ] },
      { heading: 'A measurement sheet, filled in', body: [
        `Here is window 12, with the application this time. The sheet is constructed.`,
      ], list: [
        `**Object:** roller blind. **Place:** second floor, window 12.`,
        `**Width, at three points:** 1202 at the top, 1203 in the middle, 1200 at the bottom.`,
        `**Height, at three points:** 1404 on the left, 1402 in the middle, 1400 on the right.`,
        `**Unit:** mm. **Tool:** laser.`,
        `**Measured by:** the second person, on Sunday 27 December 2026.`,
        `**Photo:** yes, with both arrows drawn.`,
        `**Obstacle:** radiator handle under the window.`,
        `**Status:** measured.`,
        `**Check question:** none, taller than it is wide, like its neighbours.`,
        `**Rule of the example:** the smallest value, minus 4 mm on the width and on the height.`,
        `**Ordered size:** width 1196, height 1396.`,
      ], after: [
        `The obstacle is not a measurement, and yet it is the line the installer will read first.`,
      ] },
      { heading: 'The same sheet, empty, ready to copy', body: [
        `Fill it in by hand for five openings of your next job. The lines that are hard to fill in are the ones to settle before you talk about screens.`,
      ], list: [
        `**Object:** [ ] **Place and number:** [ ]`,
        `**Drawing with two arrows:** [ ]`,
        `**Width, point 1, 2, 3:** [ ] [ ] [ ]`,
        `**Height, point 1, 2, 3:** [ ] [ ] [ ]`,
        `**Unit of the trade:** [ ] **Tool:** [tape; laser; camera; location; plan]`,
        `**Measured by, on:** [ ]`,
        `**Photo:** [ ] **Obstacle:** [ ]`,
        `**Status:** [measured; estimated; to confirm; not measured, because…]`,
        `**Rule, and its source:** [ ]`,
        `**Ordered size, width:** [ ] **height:** [ ]`,
      ] },
      { heading: 'The first version: one object, one team, two boxes', body: [
        `A narrow version, used for a month, shows whether the path holds.`,
      ], preOrdered: [
        `**One kind of object,** the one whose errors are hardest to put right.`,
        `**One team,** with at least two people who measure.`,
        `**Two named boxes** and a drawing with its arrow.`,
        `**The statuses “to confirm” and “not measured”,** from the first day.`,
        `**One check,** the one on direction.`,
        `**The export of the order** to the workshop, with no retyping.`,
      ], after: [
        `These can wait: 3D scanning, measuring from a photo, AI, the connection to the laser, access for the end customer.`,
      ] },
      { heading: 'Nine mistakes to look for in a demonstration', body: [
        `Bring two real windows, one of them wider than it is tall. Ask to see each case.`,
      ], list: [
        `**A single “dimensions” field** where both numbers are typed.`,
        `**A unit to pick** from a list, window by window.`,
        `**A 0** in place of a missing measurement.`,
        `**A camera measurement** stored as if it were a laser measurement.`,
        `**An accuracy promised** with no object, no distance and no source.`,
        `**An ordered size on its own,** without the raw measurement.`,
        `**A corrected measurement** whose old value has disappeared.`,
        `**A check that appears at the office,** after the team has left.`,
        `**A production order retyped** from a PDF.`,
      ] },
      { heading: 'The first month: five things to count', body: [
        `No gain is promised here. First note the previous month, even from memory.`,
      ], list: [
        `**Pieces remade,** with the cause: direction, unit, missing point, rule, typing.`,
        `**Return visits** to take a measurement again.`,
        `**Numbers retyped,** passage by passage.`,
        `**Sheets sent incomplete.**`,
        `**Check questions:** asked, useful, for nothing.`,
      ], after: [
        `The “cause” column is worth more than the total. If pieces are remade because of the clearance and not the direction, it is the rule that needs work, not the entry screen.`,
      ] },
      { heading: 'Twelve sentences for the specification', body: [
        `Each one can be checked. For the structure of the document, see [the specification](${L.cahier}).`,
      ], preOrdered: [
        `The width and the height each have a named box, with an arrow on a drawing; no field accepts both numbers.`,
        `The entry unit is set for each kind of object; the user never types it.`,
        `Each measurement keeps the object, place, direction, value, unit, tool, person, date and status.`,
        `The application shows what is to be measured before it receives the value from a laser.`,
        `A value outside the limits of the object asks for a confirmation, kept with the person’s name.`,
        `An opening whose direction differs from its neighbours triggers a question on site.`,
        `“Not measured”, “estimated” and “to confirm” are shown with words and a symbol, never with a 0.`,
        `The number of points for each width and each height is set for each product, with the source of the instruction.`,
        `The raw measurement and the ordered size are two fields; the rule between them is dated.`,
        `No production order goes out with a measurement that is estimated, to confirm or missing.`,
        `From the site to the label, no dimension is retyped.`,
        `After the order, any new value creates a version, with its reason, and alerts the workshop.`,
      ] },
      { heading: 'Accept it with the swapped window', body: [
        `The best test is the one from the scene. Make the mistake on purpose, and see who is warned.`,
      ], list: [
        `**Enter 1400 as the width of window 12,** and 1200 as the height. The question must come before you leave the floor.`,
        `**Enter 1.4** in a box set to millimetres.`,
        `**Send 33 windows out of 34.** The screen must name the missing one.`,
        `**Measure the same window on two phones** offline, then restore the connection.`,
        `**Change a measurement after the order.** The old value must stay visible, and the workshop must get a message.`,
        `**Print the label** in French and in Arabic, and match it to the right opening without asking for help.`,
      ], after: [
        `Write down each test with its result. To organise that day, see [the acceptance test plan](${L.recette}).`,
      ] },
      { heading: 'Twelve situations: what the application does, what the person reads', body: [
        `For each case: the action, then the sentence displayed.`,
      ], list: [
        `**Two people, same window.** Both measurements are kept. “Window 12: 1200 and 1206 for the width. Which one should be kept?”`,
        `**A forgotten unit.** The value is put on hold. “1.4 in a box in mm. Did you mean 1400?”`,
        `**A locked room.** Its windows become “not measured”. “Office locked: 2 windows to go back for.”`,
        `**The laser’s battery is flat.** The tool changes, the box stays. “Tape. Width of window 28?”`,
        `**A window replaced since.** The old measurement is dated. “Measured before the work. Measure again.”`,
        `**An estimated measurement.** The quote goes out, the order waits. “3 estimated measurements: production blocked.”`,
        `**A photo with no reference.** The photo is kept, the box stays empty. “No sheet of A4 visible: no measurement calculated.”`,
        `**No signal.** Everything stays on the phone. “14 windows waiting to be sent.”`,
        `**A sheet sent with 33 of 34.** The office receives the sheet, the workshop does not. “Window 21 is missing.”`,
        `**An order already in production.** The new value becomes a version. “The workshop has started. Call before you confirm.”`,
        `**A value read on a plan.** The label follows the number. “Read on plan, to be taken on site before production.”`,
        `**The customer sends their own measurements.** They carry the customer’s name. “Customer’s measurements: check on site before production.”`,
      ], after: [
        `The last situation deserves its own written rule: who takes the customer’s measurements again, and before which step.`,
      ] },
      { heading: 'Eleven words for talking with the technical team', body: [
        `One sentence for each.`,
      ], list: [
        `**Tolerance:** the difference the manufacturer accepts between the size requested and the size delivered.`,
        `**Clearance:** the space left on purpose between the object and its opening.`,
        `**LiDAR:** a sensor that measures distances with light.`,
        `**Augmented reality:** drawn elements displayed on top of the camera picture.`,
        `**Depth:** for each point of the picture, its distance from the phone.`,
        `**Accuracy radius:** the size of the circle around a location.`,
        `**Percentile:** the share of cases covered; at the 68th percentile, 68 cases in 100 are inside the circle.`,
        `**Bluetooth:** the short-range wireless connection between a laser and a phone.`,
        `**Raw value:** the number read on site, before any rule.`,
        `**Version:** a dated copy of a measurement, kept when it changes.`,
        `**Export:** sending the data in a format the other software can read.`,
      ] },
      { heading: 'The best companies to build a measuring app in Algeria', body: [
        `This page ranks nobody. Start from lists that show their sources, keep three names, and ask each one the same questions.`,
      ], list: [
        `[App development companies in Algeria, compared](${L.topapp})`,
        `[Mobile app development companies](${L.entapp})`,
        `[Custom software development](${L.surmesure})`,
      ], after: [
        `These lists did not check how much experience these companies have with measuring. Six questions to ask all of them, ours included. **Ask for a screen or a document, not a promise.**`,
      ], ordered: [
        `**“How does the application know which number is the width?”**`,
        `**“What happens to a measurement changed after the order?”**`,
        `**“What does the workshop see when a measurement is estimated?”**`,
        `**“Where is the rule between the measurement and the ordered size written?”**`,
        `**“What happens offline, with two people on the same window?”**`,
        `**“Where does the accuracy you quote come from, and at what distance?”**`,
      ] },
      { heading: 'Symloop, and your window 12', body: [
        `Symloop is a software company in Algiers and Sétif, with more than 100 projects delivered. It builds custom software, iOS and Android apps, web platforms, SaaS and AI systems, including private AI on the client’s servers or in Europe.`,
      ], list: [
        `**A written scope before starting.** The twelve sentences on this page can go into it as they are.`,
        `**A demo every two weeks.** Bring a swapped window to it.`,
        `**Code and accounts in the client’s name.** For any other rule, such as who may change a measurement, have it written in the scope.`,
        `**Rated 5.0 on Clutch,** to be read at the source.`,
      ], after: [
        `Come with three real measurement sheets and one object that had to be remade. See [software development](${L.soft}) and [mobile apps](${L.mobile}), then [write to us](${L.contact}).`,
      ] },
      { heading: 'Twelve questions about a measuring app', faq: [
        { q: 'Can I measure with my phone?', a: `Yes, to estimate. The iPhone has a Measure app, and Google offers Android developers depth data with ARCore. For production, take the dimension again with a tape or a laser.` },
        { q: 'How accurate is a camera measurement?', a: `The makers give conditions rather than a figure. Apple speaks of approximate measurements, with objects 0.5 to 3 metres away. Google says ARCore depth is most accurate between half a metre and about five metres. Pages read on 1 January 2027.` },
        { q: 'How do I measure an area with an app?', a: `Measure two lengths, name them, and let the application multiply. Watch the error: 2% too much on each side gives 4.04% too much on the area.` },
        { q: 'How do I measure a distance outdoors?', a: `Over a long distance, the phone’s location gives a rough figure. GPS.gov quotes a 4.9 m radius under open sky, worse near buildings, bridges and trees. To order a fence, measure on site.` },
        { q: 'Does it need a special phone?', a: `Not for two boxes, a drawing and a photo. To scan a room with Apple’s RoomPlan, the device must have a LiDAR sensor. Keep manual entry for all the others.` },
        { q: 'Can the application connect to my laser?', a: `If your laser sends its values and its manufacturer documents that connection, yes. Check it on your own model before you sign. The application must ask what you are measuring before it receives the value.` },
        { q: 'Can it measure from a photo?', a: `Yes, with an object of known size in the same plane, such as a sheet of A4 of 210 mm by 297 mm, and a photo taken from straight in front. The result is still an estimate.` },
        { q: 'Can an application replace a surveyor?', a: `No. For the boundary of a plot, go to a professional surveyor. The application can prepare a quote, not set a boundary.` },
        { q: 'Millimetres or centimetres?', a: `One entry unit for each trade. The millimetre avoids decimals in a workshop. What the customer sees can be in metres.` },
        { q: 'Does the application work offline?', a: `It should. Measurements, drawings and photos stay on the phone, and the screen says what is waiting to be sent.` },
        { q: 'Can it make the quote and the order?', a: `Yes, if the measurement and the ordered size are two separate fields and the rule is written down. A quote accepts an estimate that is marked as one; a production order does not.` },
        { q: 'Where should we start?', a: `With a sheet of paper. A drawing, an arrow, two named boxes, a “to confirm” line. Use it for a month, and note each piece remade with its cause. That notebook will be your best starting document.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'Nobody had written which of the two numbers was the width.' },
      { after: 9, text: 'The value arrives without typing. It also arrives without a name.' },
      { after: 16, text: 'A number that is wrong at the start travels very well too.' },
    ],
    cta: { eyebrow: 'Your openings, your sheets, your workshop', title: 'Which piece did you have to remake because of a number?', body: 'Send us three measurement sheets and the story of one object that was remade: what was written, what the workshop read, and when the error was noticed. Symloop is a software company in Algiers and Sétif, with more than 100 projects delivered. Written scope before starting, a demo every two weeks, code and accounts in your name.' },
    related: { label: 'Read also', items: [
      { href: L.menuis, kind: 'Joinery', name: 'Joinery software: quotes by frame, cutting, installation' },
      { href: L.config, kind: 'Made to order', name: 'Configurator: options, rules, prices' },
      { href: L.ra, kind: '3D', name: 'Augmented reality: see it before you buy' },
      { href: L.photos, kind: 'Evidence', name: 'Photos that count as proof' },
      { href: L.horsligne, kind: 'In the field', name: 'Offline application and synchronisation' },
      { href: L.topapp, kind: 'Sourced list', name: 'App development companies' },
    ] },
  },
  ar: {
    kind: 'ستائر، أرضيات، بلاط، مطابخ، زجاج، لافتات، طلاء، أسيجة، ريّ، أجنحة معارض، أصحاب مشاريع · الجزائر · 2027',
    title: 'تطبيق القياس في الجزائر (2027): 34 فتحة قيست بشكل صحيح، وتسع ستائر وصلت معكوسة',
    dek: 'القياس يقوم به شريط أو جهاز ليزر منذ زمن. أما ما يجب أن تبنيه الشركة فهو طريق الرقم: ماذا يقيس، وفي أي اتجاه، وبأي وحدة، وبأي أداة، وإلى أي أمر تصنيع يصل دون أن يُكتب من جديد.',
    publishedAt: 'جانفي 2027', readTime: '40 دقيقة قراءة', author: 'Symloop', about: ['تطبيق القياس', 'تطبيق قياس المساحة', 'تطبيق قياس المسافات', 'القياس بالهاتف', 'أخذ المقاسات في الموقع', 'القياس من صورة', 'ورقة القياس', 'الطلب حسب المقاس'],
    intro: [
      `**تطبيق القياس: الحصول على طول هو أقصر جزء من العمل، فشريط القياس أو الليزر أو كاميرا الهاتف تعطيه أصلاً.** وما يجب أن تبنيه الشركة هو طريق هذا الرقم: ماذا يقيس، وفي أي اتجاه، وبأي وحدة، وبأي أداة، وإلى أي أمر تصنيع يدخل دون أن يُكتب من جديد.`,
      `هذه الصفحة موجّهة إلى شركة تبيع شيئاً حسب المقاس أو تصنعه أو تركّبه: ستائر، وأرضيات، وبلاط، ومطابخ، وزجاج، ولافتات، وطلاء، وعزل، وأسيجة، وريّ حدائق، ونقل أثاث، وأجنحة معارض. وهي موجّهة أيضاً إلى صاحب مشروع لديه فكرة خدمة قياس. ولا تحتاج إلى أي معرفة بالبرمجة.`,
      `**تريد فقط أن تقيس طاولة هذا المساء؟** تطبيق القياس الموجود في هاتفك، أو شريط القياس، يكفي. ولن تضيف إليك هذه الصفحة شيئاً.`,
      `**الأمثلة مركّبة:** شركة الستائر، والشخصان، والطابق، والفتحات الـ34، والغرفة التي مساحتها 24 متراً مربعاً، وصناديق البلاط، والخلوص ببضعة مليمترات، ونسبة خطأ واحد في كل 100 رقم. فهي تشرح آلية ولا تصف أي زبون. أما الحقيقي فهو ما نقلناه عن الصفحات المذكورة، وقد قرأناها في الأول من جانفي 2027، وقد تتغير هذه الصفحات.`,
    ],
    sections: [
      { heading: 'جهازا ليزر، و34 فتحة، وتسع ستائر معكوسة', body: [
        `المشهد مركّب لغرض الشرح. شركة تورّد ستائر طابق من المكاتب: 34 فتحة، أي نافذة. وفي صباح يوم أحد جاء شخصان للقياس، ومع كل واحد منهما جهاز ليزر.`,
      ], preOrdered: [
        `**الشخص الأول يقيس 20 فتحة.** يكتب العرض أولاً، ثم الارتفاع.`,
        `**الشخص الثاني يقيس الفتحات الـ14 الباقية.** يكتب الارتفاع أولاً، ثم العرض. هذه عادته.`,
        `**الفتحة رقم 12 من نصيب الشخص الثاني.** عرضها 1200 مليمتر وارتفاعها 1400 مليمتر. وعلى الورقة رقمان بينهما علامة الضرب: 1400 ثم 1200.`,
        `**الورشة تقرأ العرض أولاً ثم الارتفاع،** كما في كل طلباتها. فتصنع ستارة عرضها 1400 مليمتر وارتفاعها 1200 مليمتر.`,
        `**يوم التركيب،** كانت خمس فتحات مربعة من أصل 14 قاسها الشخص الثاني: لا ضرر فيها. أما الستائر التسع الباقية فوصلت معكوسة.`,
      ], after: [
        `**لم يخطئ أحد في القياس.** كان الجهازان على صواب بالمليمتر. لكن لم يكتب أحد أي الرقمين هو العرض.`,
        `ستارة عرضها 1400 مليمتر وارتفاعها 1200 مليمتر لا يمكن قصّها لتناسب هذه الفتحة: ينقصها الارتفاع. وقد صُنعت حسب مقاس فتحة لا وجود لها، فلا تصلح لأي زبون آخر.`,
      ] },
      { heading: 'الجواب المختصر في تسعة قرارات', body: [
        `كل قرار مشروح في ما يلي.`,
      ], list: [
        `**رقم بلا اسم ليس قياساً.** الشيء، والاتجاه، والقيمة، والوحدة، والأداة، والشخص، والتاريخ.`,
        `**يسأل التطبيق قبل أخذ القياس:** «ما عرض الفتحة رقم 12؟»`,
        `**وحدة إدخال واحدة لكل مهنة،** ولا تُكتب أبداً كنص حر.`,
        `**تتوقف الأداة على حجم الشيء.** الكاميرا قد تقدّر فتحة، وموقع الهاتف قد يقدّر أرضاً كبيرة، والعكس لا معنى له.`,
        `**تُقاس الفتحة في عدة نقاط،** وفق تعليمات الصانع.`,
        `**القياس الخام والمقاس المطلوب** رقمان، ويُحفظ الاثنان.`,
        `**الشك يُكتب:** «لم يُقَس»، «للتأكيد». ولا يشبه الصفر أبداً.`,
        `**المراجعة تتم في المكان،** حين لا تكلف إلا دقيقة.`,
        `**ينتقل الرقم وحده** حتى يصل إلى ملصق عامل التركيب.`,
      ], after: [
        `**ما لا تتناوله هذه الصفحة.** عرض السعر لكل إطار وتقطيع القضبان: [برنامج النجارة](${L.menuis}). وكميات مبنى كامل: [برنامج البناء والأشغال](${L.btp}). ورؤية قطعة أثاث في بيتك: [الواقع المعزز](${L.ra}). وخيارات المنتج وأسعاره: [أداة ضبط المنتج حسب الطلب](${L.config}). ومساحة قطعة أرض تُقرأ على خريطة في الويب، وتشوّه الخرائط: [الخريطة التفاعلية](${L.carte}).`,
      ] },
      { heading: 'هل يجب أن تبنيه؟ ثلاث حالات صريحة', body: [
        `حالة واحدة فقط من الثلاث تحتاج إلى تطوير.`,
      ], preOrdered: [
        `**غرفة واحدة في بيتك.** تطبيق القياس في الهاتف يعطي رقماً تقريبياً، وشريط القياس يعطي المقاس.`,
        `**بضعة طلبات في الشهر.** ورقة عليها رسم فتحة وسهم، وخانتان باسم «العرض» و«الارتفاع». في مثالنا كانت هذه الورقة ستمنع ثماني ستائر من التسع المعكوسة، أما التاسعة فسببها سهو نعرضه لاحقاً.`,
        `**وظيفة خاصة بك.** لها ما يبررها حين يقيس عدة أشخاص، وتغذّي المقاسات كل يوم عروض الأسعار وأوامر التصنيع، ويعود الخطأ في صورة شيء مصنوع حسب المقاس لا يريده أحد.`,
      ], after: [
        `جرّب الورقة شهراً قبل أن تتحدث عن برنامج. فإن كانت فرقك لا تملأ خانتين على الورق، فلن تملأهما الشاشة بدلاً منها.`,
      ] },
      { heading: 'أربع طرق لكتابة الفتحة نفسها', body: [
        `هذه هي الفتحات الـ34 في المشهد. الشخص الثاني يقيس الفتحات الـ14 الأولى، والشخص الأول يقيس الفتحات من 15 إلى 34. ولا يتغير إلا شيء واحد: طريقة كتابة الرقمين. والستارة «معكوسة» حين تستلم الورشة العرض مكان الارتفاع، أما الفتحة المربعة فلا خطر عليها. اختر.`,
      ], visual: 'notes', after: [
        `**رقمان بلا اسم:** تسع ستائر معكوسة. الشخص الثاني يتبع عادته في فتحاته الـ14، ومنها خمس مربعة. **جملة في أعلى الورقة «العرض ثم الارتفاع»:** ثلاث ستائر معكوسة. في المثال تُحترم الجملة في الصفحة الأولى، أي الفتحات العشر الأولى. والصفحة الثانية لا تكررها، فتعود العادة في الفتحات 11 و12 و13. والفتحة رقم 14 مربعة.`,
        `**خانتان مسمّاتان ورسم:** ستارة معكوسة واحدة. لم يعد للعادة أثر. ويبقى السهو، وقد وضعناه في الفتحة رقم 12: كُتب الرقمان في الخانتين الخطأ. **خانتان وصورة وسؤال:** لا ستارة معكوسة، وأربعة أسئلة.`,
        `والسؤال هو: «عرض هذه الفتحة أكبر من ارتفاعها، وجاراتها ارتفاعها أكبر من عرضها. هل هذا صحيح؟» وهو يكشف خطأ الفتحة رقم 12. ويُطرح أيضاً بلا فائدة أمام الفتحات 18 و25 و31، فهي واسعة ومنخفضة فعلاً: عرضها 1800 مليمتر وارتفاعها 600 مليمتر. **ثلاثة أجوبة بـ«نعم» مقابل ستارة يُعاد صنعها: هذا ثمن الطريقة الأخيرة.**`,
      ] },
      { heading: 'ماذا يحتوي القياس الكامل؟', body: [
        `الرقم 1200 وحده لا يقول شيئاً. إليك المعلومات التسع التي تجعل منه قياساً. يملأ التطبيق بنفسه الشخص والتاريخ، ويقترح البقية.`,
      ], list: [
        `**الشيء:** ستارة لفّافة، سطح مطبخ، لوح زجاج.`,
        `**المكان:** الطابق الثاني، المكتب المطل على الشارع، الفتحة رقم 12.`,
        `**الاتجاه:** العرض، الارتفاع، العمق، القطر.`,
        `**القيمة:** 1200.`,
        `**الوحدة:** المليمتر، محددة للمهنة كلها.`,
        `**الأداة:** شريط القياس، الليزر، الكاميرا، موقع الهاتف، المخطط.`,
        `**الشخص:** من قرأ الرقم، لا من نقله.`,
        `**التاريخ:** يوم القياس، لا يوم عرض السعر.`,
        `**الحالة:** مقيس، تقديري، للتأكيد.`,
      ], after: [
        `إن كان لا بد من سطر إلزامي واحد فاحتفظ بالاتجاه. فهو السطر الذي غاب في المشهد.`,
        `**الحالة تحدد ما يأتي بعدها.** يمكن أن يُرسل عرض السعر بقياسات تقديرية، بشرط أن يذكر ذلك. أما أمر التصنيع فلا يُرسل إلا بقياسات أُخذت فعلاً.`,
      ] },
      { heading: 'وحدة للإدخال، ووحدة أخرى للإظهار', body: [
        `«1.40» و«140» و«1400» هي الفتحة نفسها كما كتبها ثلاثة أشخاص. والمتر هو [وحدة الطول في النظام الدولي](${L.bipm})، كما قرأنا في صفحة BIPM في الأول من جانفي 2027. وما عدا ذلك اختيار في طريقة الإظهار.`,
      ], list: [
        `**لكل مهنة وحدة إدخال.** المليمتر لورشة ستائر مثلاً.`,
        `**لا تُكتب الوحدة أبداً.** فهي مطبوعة في الخانة بجانب الرقم.`,
        `**قد تتغير طريقة الإظهار.** يقرأ الزبون 1.40 متر في عرض السعر، وتقرأ الورشة 1400 مليمتر في أمر التصنيع، والقيمة المحفوظة واحدة.`,
        `**الفاصلة العشرية إشارة.** إذا كتب أحدهم 1.4 في خانة بالمليمتر، سأل التطبيق: «هل تقصد 1400 مليمتر؟»`,
        `**حدود لكل شيء.** فتحة ارتفاعها 14 متراً أو 14 سنتيمتراً لا تُرفض بصمت: يطلب التطبيق التأكيد أو التصحيح.`,
      ], after: [
        `تأتي الحدود من طلباتك السابقة: أصغر فتحة وأكبر فتحة جهّزتهما. ويبقى الاستثناء ممكناً، مع تأكيد واسم.`,
      ] },
      { heading: 'أي أداة لأي حجم؟', body: [
        `لا معنى للخطأ إلا أمام الطول الذي نقيسه. يأخذ الشكل رقماً حقيقياً واحداً، وهو 4.9 متر التي يذكرها موقع GPS.gov لموقع الهاتف تحت سماء مفتوحة، ويضعه أمام خمسة أطوال مركّبة. اختر ما تقيسه.`,
      ], visual: 'outils', after: [
        `في طرف واحد فقط، تساوي 4.9 متر **61 مرة** غطاء مفتاح كهربائي طوله ثمانية سنتيمترات، و**3.5 مرة** فتحة ارتفاعها 1.40 متر، و**82%** من غرفة طولها ستة أمتار، و**27%** من واجهة طولها 18 متراً، و**2.5%** من أرض طولها 200 متر.`,
        `هذا الحساب يخص طرفاً واحداً. والمسافة بين موقعين لها طرفان، وقد يُجمع خطآهما أو يلغي أحدهما الآخر: فلا تقرأ هذه النسب على أنها خطأ قياسك.`,
        `**القاعدة التي تحتفظ بها لتطبيق قياس المسافات:** أن يقترح الأداة حسب الشيء، وألا يقترح الأدوات التي لا معنى لها. أمام فتحة نافذة، لا وجود لزر «موقع الهاتف».`,
      ] },
      { heading: 'القياس بكاميرا الهاتف', body: [
        `صفحتان رسميتان تقولان ما يمكن انتظاره منها. قرأناهما في الأول من جانفي 2027.`,
      ], list: [
        `**Apple:** في تطبيق القياس على iPhone، [تنصح بأشياء واضحة الحدود على بعد يتراوح بين نصف متر وثلاثة أمتار](${L.apple}) من الهاتف، وتوضّح أن القياسات تقريبية.`,
        `**Google:** تقول عن بيانات العمق في ARCore إنها [في أفضل دقة لها بين نصف متر ونحو خمسة أمتار](${L.arcore}) من المشهد الحقيقي.`,
      ], after: [
        `**ما نستخلصه لشاشتك:** القياس بالكاميرا يصلح للتقدير، ولتحضير عرض السعر، ولكشف خطأ كبير. ولا يصلح لقص الزجاج. فيدخل الورقة بحالة «تقديري» ومعه جملة «للتأكيد قبل التصنيع».`,
        `ومن استعمالاته المفيدة المقارنة: في خانة عرض الفتحة رقم 12 كتب أحدهم 1400، والكاميرا تقدّر 1210. لا يختار التطبيق بين الرقمين، بل يسأل: «هل هذا هو العرض فعلاً؟»`,
      ] },
      { heading: 'مسح غرفة كاملة', body: [
        `توفر Apple للمطورين أداة اسمها RoomPlan، [متاحة ابتداءً من iOS 16](${L.rpdoc}). وهي تستعمل الكاميرا ومستشعر LiDAR لبناء نموذج ثلاثي الأبعاد لغرفة داخلية، بجدرانها ونوافذها وفتحاتها وأبوابها.`,
      ], list: [
        `**حد في الحجم.** في [عرضها التقديمي لسنة 2022](${L.wwdc})، تقول Apple إن الأداة تعمل بشكل أفضل في غرفة سكنية واحدة لا يتجاوز كل ضلع منها نحو تسعة أمتار.`,
        `**حد في الإضاءة.** يوصي العرض التقديمي نفسه بما لا يقل عن 50 لوكس.`,
        `**حد في المواد.** يذكر المرايا والزجاج بارتفاع الجدار كله على أنها صعوبة.`,
        `**حد في الهاتف.** يجب أن يكون الجهاز مزوداً بمستشعر LiDAR.`,
      ], after: [
        `**إذن: ليس كل هاتف، وليس كل غرفة.** وطابق مكاتب واجهته من زجاج يجمع أكثر من صعوبة من هذه. فاحتفظ بالإدخال اليدوي في كل الحالات، وتعامل مع النموذج الممسوح كمخطط أولي، تُؤخذ مقاسات التصنيع فيه من جديد واحداً واحداً.`,
      ] },
      { heading: 'جهاز الليزر الذي يرسل قياسه', body: [
        `بعض أجهزة الليزر ترسل القيمة إلى الهاتف. تصف صفحة الصانع لجهاز [Leica DISTO X3](${L.leica})، وقد قرأناها في الأول من جانفي 2027، نقل بيانات القياس إلى هاتف أو جهاز لوحي عبر Bluetooth. هذا مثال، وليس توصية.`,
      ], after: [
        `**تصل القيمة دون كتابة. لكنها تصل أيضاً دون اسم.** يعرف الليزر المسافة بينه وبين الجدار المقابل. ولا يعرف هل هي عرض الفتحة رقم 12 أم ارتفاع الفتحة رقم 13.`,
        `لذلك يغيّر ترتيب الخطوات كل شيء. يُظهر التطبيق السؤال أولاً: «ما عرض الفتحة رقم 12؟» ومعه السهم على الرسم. يصوّب الشخص ويضغط، فتدخل القيمة في تلك الخانة بالذات. ثم تنتقل الشاشة إلى الارتفاع، ويدور السهم.`,
        `وفكّر في البطارية الفارغة. فالشاشة نفسها تقبل قيمة مكتوبة باليد، مع أداة «شريط القياس». ولربط أجهزة أخرى، انظر [مُدمج إنترنت الأشياء](${L.iot}).`,
      ] },
      { heading: 'قياس مسافة في الخارج بموقع الهاتف', body: [
        `يمكن لتطبيق يقيس المساحة في الخارج أن يتبعك وأنت تمشي حول أرض، وأن يصل بين النقاط. وهناك معلومتان رسميتان تحددان قيمة ذلك.`,
      ], list: [
        `**GPS.gov:** يكتب أن الهاتف المزود بنظام GPS تكون دقته نموذجياً [ضمن دائرة نصف قطرها 4.9 متر تحت سماء مفتوحة](${L.gpsgov})، وأن الدقة تسوء قرب المباني والجسور والأشجار.`,
        `**Android:** يوثّق [نصف القطر المرفق بكل موقع](${L.android}): احتمال وجود الموقع الحقيقي داخل الدائرة هو 68%. فهو إذن خارجها مرة من كل ثلاث مرات تقريباً.`,
      ], after: [
        `**لأرض كبيرة، يعطي هذا رقماً تقريبياً:** ما يكفي لتحضير عرض السعر لشبكة ريّ أو سياج قبل المجيء للقياس. أظهر نصف القطر بجانب النتيجة، واحفظ القياس بحالة «تقديري».`,
        `**أما حدود الأرض، فلا يغني هذا فيها عن مسّاح محترف.** ويكتب التطبيق ذلك تحت النتيجة.`,
        `ولمعرفة طريقك بلا اتصال، انظر [نظام GPS دون اتصال](${L.gps})، ولقطع أراضي مزرعة، [تطبيق إدارة المزرعة](${L.ferme}).`,
      ] },
      { heading: 'خطأ صغير في الطول، وضعفه تقريباً في المساحة', body: [
        `غرفة مركّبة طولها ستة أمتار وعرضها أربعة أمتار، أي 24 متراً مربعاً. ويُباع البلاط في صناديق، في كل صندوق 1.44 متر مربع. يضيف المثال 10% للقص، ثم يقرّب إلى الصندوق الكامل الأعلى. حرّك الخطأ، وهو نفسه في الضلعين.`,
      ], visual: 'erreur', after: [
        `**دون خطأ:** 24 متراً مربعاً، و19 صندوقاً. **زيادة 2% في كل ضلع:** 24.97 متراً مربعاً، أي زيادة 4.04%، و20 صندوقاً. **زيادة 4%:** 25.96 متراً مربعاً، أي زيادة 8.16%، و20 صندوقاً أيضاً. **نقص 4%:** 22.12 متراً مربعاً، و17 صندوقاً، فينقص صندوقان في منتصف الأشغال.`,
        `لماذا 4.04 وليس أربعة؟ لأن الخطأين يُضرب أحدهما في الآخر: 1.02 مضروبة في 1.02 تساوي 1.0404. هذا حساب، وليس رأياً.`,
        `والتقريب يخفي الخطأ أو يكبّره: من زيادة 2% إلى زيادة 4% لا يتغير الطلب، ومع نقص 1% ينقص صندوق. **أما ما يضاف للقص فمصدره المهنة والصانع، لا هذه الصفحة.** ويحفظه التطبيق منفصلاً وظاهراً، حتى لا يضيفه أحد مرتين.`,
      ] },
      { heading: 'القياس من صورة مع ورقة A4', body: [
        `يرسل زبون صورة جداره ويطلب السعر. القياس من صورة ممكن إذا ظهر فيها شيء معروف المقاس: ورقة A4 عرضها 210 مليمترات وارتفاعها 297 مليمتراً.`,
      ], preOrdered: [
        `**الورقة ملصقة على الجدار،** في مستوى الشيء نفسه. فإن أُمسكت باليد أمام الجدار كانت أقرب إلى الهاتف، فتبدو أكبر في الصورة، ويبدو الشيء أصغر مما هو عليه.`,
        `**تُلتقط الصورة من الأمام تماماً.** أما من الجانب فتضيق الحافة البعيدة: هذا هو المنظور. وبلاطتان متطابقتان لا يبقى لهما العرض نفسه.`,
        `**يلمس الشخص زوايا الورقة الأربع،** ثم حواف الشيء. ويقوم التطبيق بالحساب.`,
      ], after: [
        `تخيّل رواقاً مبلطاً: في آخره تبدو البلاطات صغيرة جداً، ومقاسها كلها واحد. والصورة التي ليس فيها شيء مرجعي لا تقول على أي بعد يوجد ما تُظهره.`,
        `تحمل النتيجة كلمة «تقديري». وإن لم يكن في الصورة شيء مرجعي، احتفظ التطبيق بالصورة وترك الخانة فارغة. ولقراءة ورقة قياس مكتوبة باليد، انظر [ماسح الوثائق](${L.scan})، ولحفظ صور تصلح دليلاً، [الصور التي تُعتمد دليلاً](${L.photos}).`,
      ] },
      { heading: 'مقاس يُقرأ على مخطط ليس مقاساً أُخذ في المكان', body: [
        `المخطط يقول ما كان يجب أن يُبنى. والجدار يقول ما بُني.`,
      ], list: [
        `**المقياس.** لا معنى لمسافة تُقرأ على مخطط دون مقياس رسمه. ونسخة صُغّرت لتدخل في الصفحة تجعلها خاطئة.`,
        `**التاريخ.** المخطط القديم لا يعرف الجدار الفاصل الذي أضيف بعده.`,
        `**العبارة المرافقة.** يسجل التطبيق «قُرئ على المخطط، نسخة تاريخ كذا» بجانب «أُخذ في المكان، بواسطة فلان».`,
      ], after: [
        `المقاس الذي يُقرأ على المخطط يكفي لأول عرض سعر. وللتصنيع يحل محله المقاس المأخوذ في المكان، ويبقى القديم ظاهراً تحته. والفرق الكبير بين الاثنين يستحق سؤالاً: هل قيست الغرفة الصحيحة؟`,
      ] },
      { heading: 'كم نقطة يجب أن نقيس في كل عرض؟', body: [
        `قلّما تكون الفتحة مستطيلاً تاماً. إليك 34 فتحة أخرى مركّبة، يتغير عرض كل واحدة منها بين مليمترين وتسعة مليمترات حسب الارتفاع الذي نقيس عنده. تُطلب الستارة بأصغر عرض مقيس، ناقص أربعة مليمترات للخلوص. وتعلق إذا كانت أعرض من أضيق مكان في الفتحة. أضف نقاطاً.`,
      ], visual: 'points', after: [
        `**نقطة واحدة في الوسط:** 13 ستارة عالقة من أصل 34. **نقطتان، بإضافة الأعلى:** ست ستائر. **ثلاث نقاط، بإضافة الأسفل:** ستارتان. **أربع نقاط:** ستارة واحدة. **خمس نقاط:** لا ستارة عالقة.`,
        `**حساب الفتحة السابعة.** عرضها 1208 في الوسط، و1206 في الأعلى، و1200 في الأسفل، و1201 و1203 بينها. بنقطة واحدة نطلب 1208 ناقص أربعة، أي 1204: أعرض من ممر عرضه 1200. وبنقطتين نطلب 1206 ناقص أربعة، أي 1202: ما زالت أعرض. وبثلاث نقاط نطلب 1200 ناقص أربعة، أي 1196: فتدخل.`,
        `**متى لا تعود النقطة الإضافية مجدية؟** كل نقطة تضيف 34 قياساً. النقطة الثانية تجنّبك سبع ستائر عالقة، والثالثة أربعاً، والرابعة واحدة، والخامسة واحدة. في هذا المثال، ثلاث نقاط حد مناسب، وللرابعة ما يبررها إذا كانت إعادة صنع الستارة تستغرق وقتاً طويلاً.`,
        `**تعليمات الصانع تأتي قبل هذا المثال:** أين نقيس، وكم مرة، وأي خلوص نترك. وينقلها التطبيق إلى شاشة الإدخال مع مصدرها.`,
      ] },
      { heading: 'القياس الخام والمقاس المطلوب', body: [
        `1200 مليمتر هي عرض الفتحة. و1196 مليمتراً هي عرض الستارة. فإن كان على الورقة رقم واحد، لا يعرف أحد هل طُرح الخلوص أم لا، وقد يُطرح مرتين.`,
      ], list: [
        `**عمودان** ظاهران معاً دائماً: «المقيس» و«المطلوب».`,
        `**قاعدة واحدة بينهما،** تُكتب مرة واحدة لكل منتج: خلوص الستارة، أو قص اللوح، أو ثنية القماش.`,
        `**لا حساب ذهني في المكان.** يُدخل الشخص ما يقرؤه، ويطبّق التطبيق القاعدة.`,
        `**قاعدة مؤرخة.** إذا غيّر الصانع تعليماته، احتفظت الطلبات القديمة بالقاعدة القديمة.`,
      ], after: [
        `وهكذا يُفسَّر ضيق ستارة في دقيقتين: هل الخطأ في القياس أم في القاعدة؟ ودون العمودين لا ينتهي النقاش.`,
      ] },
      { heading: 'كم مرة يُكتب الرقم من جديد؟', body: [
        `بين الفتحة والتركيب يمر الرقم بخمسة انتقالات: من الموقع إلى عرض السعر، ومن عرض السعر إلى أمر التصنيع، ومن أمر التصنيع إلى الورشة، ومن الورشة إلى الملصق، ومن الملصق إلى عامل التركيب. وفي كل انتقال، 34 فتحة ورقمان لكل فتحة، أي 68 رقماً. ضع علامة على الانتقالات التي يسافر فيها الرقم وحده.`,
      ], visual: 'frappe', after: [
        `**لا انتقال مربوط:** 340 رقماً تُعاد كتابتها. وبنسبة مركّبة قدرها خطأ واحد في كل 100 رقم مكتوب، توقّع نحو ثلاثة أخطاء. **انتقال واحد مربوط:** 272 رقماً. **الانتقالات الخمسة:** لا رقم يُعاد. ونقرّب إلى أقرب عدد صحيح، ومع انتقال يدوي واحد، أي 68 رقماً، يكون الجواب «أقل من خطأ واحد».`,
        `**وقت ظهور الخطأ مهم بقدر عدد الأخطاء.** إذا كُتب الرقم خطأً قبل التصنيع صار ستارة، تُكتشف عند التركيب ويُعاد صنعها. وإذا كُتب خطأً بعده لم يمس إلا الملصق: الستارة صحيحة، ويظهر الخطأ عند فتح الطرد. فابدأ إذن بربط الانتقالات الثلاثة الأولى.`,
        `**والرقم الخاطئ من البداية يسافر هو أيضاً على أحسن وجه.** فربط الانتقالات لم يكن ليصحح الفتحة رقم 12. أنت بحاجة إلى الاثنين: خانات لها أسماء في المكان، وطريق دون إعادة الكتابة. ولربط برنامج تستعمله اليوم، انظر [الربط عبر واجهة برمجية](${L.api})، وللملصق، [الطباعة من التطبيق](${L.etiq}).`,
      ] },
      { heading: 'المراجعة قبل مغادرة الطابق', body: [
        `في المكان، تستغرق المراجعة دقيقة. ومن المكتب، تحتاج إلى تنقّل. لذلك يطرح التطبيق أسئلته قبل المغادرة.`,
      ], list: [
        `**فتحة أعرض من جدارها.** أحد القياسين خطأ.`,
        `**قطع مجموعها أطول** من الغرفة.`,
        `**فتحة حجمها ضعف حجم** جاراتها.`,
        `**اتجاه يتغير** من فتحة إلى أخرى، كما في الفتحة رقم 12.`,
        `**فتحة ناقصة:** «وصلت 33 فتحة من أصل 34. الفتحة رقم 21 بلا ارتفاع.»`,
      ], after: [
        `**السؤال ليس رفضاً.** يجيب الشخص «هذا صحيح»، ويُحفظ جوابه مع اسمه. واحسب أيضاً الأسئلة المطروحة بلا فائدة: إن كثرت، صار الناس يجيبون «نعم» دون قراءة. في شكلنا هي ثلاثة من أربعة، لـ34 فتحة.`,
      ] },
      { heading: 'يجب أن يكون للشك مكان يُكتب فيه', body: [
        `خزانة تخفي حافة الفتحة رقم 27، ولا يستطيع الشخص قياس الارتفاع. فإن كانت الشاشة لا تقبل إلا الأرقام، كتب رقماً.`,
      ], list: [
        `**«لم يُقَس»** جواب، ومعه سببه: «خزانة أمام الفتحة».`,
        `**«تقديري»** جواب آخر، ومعه الأداة المستعملة.`,
        `**«للتأكيد»** يوقف التصنيع، لا عرض السعر.`,
        `**الخانة الفارغة لا تُظهر صفراً أبداً.** الصفر رقم، أما الغياب فله رسمه وكلمته.`,
      ], after: [
        `وتصبح قائمة الشكوك قائمة أعمال الزيارة المقبلة: ثلاث فتحات، وسبب كل واحدة، وطابقها. ولتنظيم هذه الزيارة، انظر [التدخلات الميدانية](${L.interv}).`,
      ] },
      { heading: 'للقياس عمر، ولا أحد يغيّره بصمت', body: [
        `بين القياس والتركيب يُعاد إطار أو تُرفع أرضية. كان القياس صحيحاً، ولم يعد كذلك.`,
      ], list: [
        `**يظهر التاريخ بجانب الرقم** في عرض السعر وفي أمر التصنيع.`,
        `**سؤال واحد للزبون قبل التصنيع:** «هل مسّت أشغال هذه الفتحات منذ قياسها؟»`,
        `**القيمة الجديدة تنشئ نسخة جديدة،** مع سببها وصاحبها. وتبقى القديمة قابلة للقراءة.`,
        `**بعد الطلب تُبلَّغ الورشة** وتجيب: «لم نبدأ»، «قيد الصنع»، «انتهينا».`,
      ], after: [
        `واكتب أيضاً من يحق له تغيير قياس بعد الطلب. اسم واحد، ومن ينوب عنه. وإلا صحّح شخصان الفتحة نفسها، كل واحد بطريقته.`,
      ] },
      { heading: 'بلا اتصال، وشخصان في الطابق نفسه', body: [
        `قبو، أو عمارة جديدة، أو طابق بلا تغطية: تبقى الورقة والرسوم والصور في الهاتف، وتُرسل لاحقاً.`,
      ], list: [
        `**لكل فتحة سجلّها الخاص.** شخصان يقيسان فتحتين لا يزعج أحدهما الآخر.`,
        `**الفتحة التي قيست مرتين** تحتفظ بالقياسين. يُظهر التطبيق الفرق ويسأل أيهما يُعتمد.`,
        `**تقول الشاشة ما لم يُرسل:** «12 فتحة في هذا الهاتف تنتظر الإرسال».`,
        `**يرى المكتب «وصلت 20 فتحة من أصل 34»** ولا يرسل شيئاً إلى الورشة قبل اكتمال 34.`,
      ], after: [
        `وطريقة عمل هذا الإرسال المؤجل مشروحة في [التطبيق الذي يعمل دون اتصال](${L.horsligne}).`,
      ] },
      { heading: 'فرنسية وعربية ودارجة: خانتان خير من علامة الضرب', body: [
        `في العمل الواحد يقول أحدهم «largeur» ويقول آخر «العرض». والرقم واحد، بشرط أن يحتفظ باسمه.`,
      ], list: [
        `**في الجملة العربية** يُقرأ النص من اليمين إلى اليسار، ويُقرأ الرقم من اليسار إلى اليمين. فقد يظهر رقمان بينهما علامة الضرب بعكس الترتيب الذي كُتبا به، إن لم يمنع البرنامج ذلك. وهذا سبب إضافي لخانتين مسمّاتين.`,
        `**الرسم يحمل السهم.** والسهم يفهمه كل الفريق بأي لغة.`,
        `**كلمات الورشة** تُختار مرة واحدة في كل لغة، وتُستعمل هي نفسها على الملصق.`,
      ], after: [
        `جرّب الشاشة العربية بعرض 1200 وارتفاع 1400، ثم اقرأ أمر التصنيع المطبوع. ولبقية المسألة، انظر [التطبيق بالعربية والفرنسية](${L.langues}).`,
      ] },
      { heading: 'في اليدين قفازات، والشمس على الشاشة، والشريط في اليد الأخرى', body: [
        `من يقيس له يد واحدة حرة، وأحياناً تكون يداه مشغولتين.`,
      ], list: [
        `**أزرار أرقام كبيرة،** دون لوحة مفاتيح الهاتف الكاملة.`,
        `**سؤال واحد في كل شاشة،** مع الرسم والسهم.`,
        `**إملاء صوتي يُعاد بصوت مسموع.** يقول الشخص «ألف ومئتان». فيجيب الهاتف: «ألف ومئتان، العرض». فيؤكد أو يصحح.`,
        `**تباين قوي،** ولا يُكتفى أبداً بلون وحده لقول «للتأكيد».`,
        `**زر تراجع ظاهر،** فالأصابع في القفازات تخطئ الزر.`,
      ], after: [
        `جرّب الإملاء الصوتي مع فرقك أنت وضجيج مواقعك أنت قبل أن تعوّل عليه. وتبقى الأزرار متاحة بجانبه.`,
      ] },
      { heading: 'ما يستطيع الذكاء الاصطناعي فعله هنا، وما لا يفعله', body: [
        `يمكن أن يفيد الذكاء الاصطناعي في ثلاثة مواضع، تحت المراقبة.`,
      ], list: [
        `**اقتراح الفتحات الظاهرة في صورة،** مرقّمة، لتحضير القائمة قبل القياس.`,
        `**قراءة ورقة مكتوبة باليد** واقتراح القيم، كل قيمة بجانب صورة سطرها.`,
        `**الإشارة إلى الفتحة المختلفة:** تلك التي لا تشبه جاراتها.`,
      ], after: [
        `**وهو لا يخترع طولاً.** كل قيمة تحتفظ بأداتها وبالشخص الذي أكدها. وإذا قرأ الذكاء الاصطناعي على ورقة رقمين، 1400 ثم 1200، بلا اسم، فهو لا يعرف أكثر من الورشة أيهما العرض: عليه أن يسأل. جرّبه على أوراقك أنت قبل أن تثق به. وللاحتفاظ بهذه البيانات عندك، يمكن تشغيل [ذكاء اصطناعي خاص](${L.ai}) على خوادمك.`,
      ] },
      { heading: 'الطريق نفسه لأرضية أو لوح زجاج أو سياج', body: [
        `الستائر مثال. وللمهن الأخرى السؤالان نفسهما: أي رقم هو أي مقاس؟ وماذا نطرح منه؟`,
      ], list: [
        `**الأرضيات والبلاط:** طول الغرفة وعرضها، والأبواب والأعمدة التي تُطرح، وما يضاف للقص في خانة منفصلة.`,
        `**المطابخ:** طول الجدار، ومكان وصول الماء، والمقابس، والزاوية الحقيقية للركن، ولا يُفترض أنها قائمة.`,
        `**الزجاج:** العرض والارتفاع والقطران، فهما يبيّنان هل زوايا الفتحة قائمة.`,
        `**الطلاء والعزل:** مساحة الجدران ناقص الفتحات، وعدد الطبقات في خانة أخرى.`,
        `**اللافتات:** العرض والارتفاع المتاحان على الواجهة، وما يبرز منها: مكيّف، أو كابل، أو مصراع.`,
        `**الأسيجة والريّ:** طول كل جهة، والبوابات، وقياس في المكان قبل الطلب.`,
        `**نقل الأثاث وأجنحة المعارض:** أكبر قطعة أو لوح، وأضيق ممر في طريقه.`,
      ], after: [
        `ابدأ بشيء واحد من هذه الأشياء. فشاشة واحدة لكل المهن تعود ورقة عليها رقمان.`,
      ] },
      { heading: 'ورقة قياس مملوءة', body: [
        `هذه هي الفتحة رقم 12، مع التطبيق هذه المرة. والورقة مركّبة.`,
      ], list: [
        `**الشيء:** ستارة لفّافة. **المكان:** الطابق الثاني، الفتحة رقم 12.`,
        `**العرض في ثلاث نقاط:** 1202 في الأعلى، و1203 في الوسط، و1200 في الأسفل.`,
        `**الارتفاع في ثلاث نقاط:** 1404 في اليسار، و1402 في الوسط، و1400 في اليمين.`,
        `**الوحدة:** المليمتر. **الأداة:** الليزر.`,
        `**قاسها:** الشخص الثاني، يوم الأحد 27 ديسمبر 2026.`,
        `**الصورة:** نعم، وعليها السهمان.`,
        `**العائق:** مقبض المدفأة تحت الفتحة.`,
        `**الحالة:** مقيس.`,
        `**سؤال المراجعة:** لا سؤال، فارتفاعها أكبر من عرضها مثل جاراتها.`,
        `**قاعدة المثال:** أصغر قيمة، ناقص أربعة مليمترات في العرض وفي الارتفاع.`,
        `**المقاس المطلوب:** العرض 1196، والارتفاع 1396.`,
      ], after: [
        `العائق ليس قياساً، ومع ذلك فهو أول سطر سيقرؤه عامل التركيب.`,
      ] },
      { heading: 'الورقة نفسها فارغة للنسخ', body: [
        `املأها بيدك لخمس فتحات في عملك المقبل. فالسطور التي يصعب ملؤها هي التي يجب حسمها قبل الحديث عن الشاشات.`,
      ], list: [
        `**الشيء:** [ ] **المكان والرقم:** [ ]`,
        `**رسم عليه سهمان:** [ ]`,
        `**العرض في ثلاث نقاط:** [ ] [ ] [ ]`,
        `**الارتفاع في ثلاث نقاط:** [ ] [ ] [ ]`,
        `**وحدة المهنة:** [ ] **الأداة:** [شريط القياس؛ الليزر؛ الكاميرا؛ موقع الهاتف؛ المخطط]`,
        `**من قاسها، ومتى:** [ ]`,
        `**الصورة:** [ ] **العائق:** [ ]`,
        `**الحالة:** [مقيس؛ تقديري؛ للتأكيد؛ لم يُقَس والسبب…]`,
        `**القاعدة ومصدرها:** [ ]`,
        `**المقاس المطلوب، العرض:** [ ] **الارتفاع:** [ ]`,
      ] },
      { heading: 'النسخة الأولى: شيء واحد، وفريق واحد، وخانتان', body: [
        `نسخة ضيقة لمدة شهر تبيّن هل الطريق سليم.`,
      ], preOrdered: [
        `**نوع واحد من الأشياء،** وهو الذي يصعب إصلاح خطئه أكثر من غيره.`,
        `**فريق واحد،** يقيس فيه شخصان على الأقل.`,
        `**خانتان مسمّاتان** ورسم عليه سهم.`,
        `**الحالتان «للتأكيد» و«لم يُقَس»** منذ اليوم الأول.`,
        `**مراجعة واحدة،** هي مراجعة الاتجاه.`,
        `**تصدير أمر التصنيع** إلى الورشة دون إعادة الكتابة.`,
      ], after: [
        `ويمكن أن ينتظر: المسح ثلاثي الأبعاد، والقياس من صورة، والذكاء الاصطناعي، وربط جهاز الليزر، ودخول الزبون النهائي.`,
      ] },
      { heading: 'تسعة أخطاء تبحث عنها في عرض تجريبي', body: [
        `أحضر فتحتين حقيقيتين، إحداهما عرضها أكبر من ارتفاعها. واطلب رؤية كل حالة.`,
      ], list: [
        `**خانة واحدة باسم «الأبعاد»** يُكتب فيها الرقمان.`,
        `**وحدة تُختار** من قائمة، فتحة بعد فتحة.`,
        `**صفر** في مكان قياس غائب.`,
        `**قياس بالكاميرا** محفوظ كأنه قياس بالليزر.`,
        `**دقة موعودة** دون ذكر الشيء ولا المسافة ولا المصدر.`,
        `**مقاس مطلوب وحده،** دون القياس الخام.`,
        `**قياس مصحَّح** اختفت قيمته القديمة.`,
        `**مراجعة تظهر في المكتب** بعد مغادرة الفريق.`,
        `**أمر تصنيع أُعيدت كتابته** انطلاقاً من ملف PDF.`,
      ] },
      { heading: 'الشهر الأول: خمسة أشياء تحسبها', body: [
        `لا نَعِد هنا بأي ربح. سجّل أولاً أرقام الشهر السابق، ولو من الذاكرة.`,
      ], list: [
        `**القطع التي أُعيد صنعها،** مع السبب: الاتجاه، أو الوحدة، أو نقطة ناقصة، أو القاعدة، أو الكتابة.`,
        `**العودة إلى المكان** لأخذ قياس من جديد.`,
        `**الأرقام المعاد كتابتها،** انتقالاً بعد انتقال.`,
        `**الأوراق المرسلة ناقصة.**`,
        `**أسئلة المراجعة:** المطروحة، والمفيدة، والتي بلا فائدة.`,
      ], after: [
        `عمود «السبب» أهم من المجموع. فإن كانت القطع يُعاد صنعها بسبب الخلوص لا الاتجاه، فالقاعدة هي التي يجب تصحيحها، لا شاشة الإدخال.`,
      ] },
      { heading: 'اثنتا عشرة جملة لدفتر الشروط', body: [
        `كل جملة يمكن التحقق منها. ولبنية الوثيقة، انظر [دفتر الشروط](${L.cahier}).`,
      ], preOrdered: [
        `للعرض خانة باسمه وللارتفاع خانة باسمه، مع سهم على رسم، ولا تقبل أي خانة الرقمين معاً.`,
        `وحدة الإدخال محددة لكل نوع من الأشياء، ولا يكتبها المستخدم أبداً.`,
        `يحفظ كل قياس الشيء والمكان والاتجاه والقيمة والوحدة والأداة والشخص والتاريخ والحالة.`,
        `يُظهر التطبيق ما يجب قياسه قبل أن يستقبل قيمة من جهاز ليزر.`,
        `كل قيمة خارج حدود الشيء تطلب تأكيداً يُحفظ مع اسم الشخص.`,
        `كل فتحة يختلف اتجاهها عن جاراتها تُطلق سؤالاً في المكان.`,
        `تظهر الحالات «لم يُقَس» و«تقديري» و«للتأكيد» بكلمات ورسم، ولا تظهر أبداً بصفر.`,
        `عدد النقاط في كل عرض وكل ارتفاع محدد لكل منتج، مع مصدر التعليمات.`,
        `القياس الخام والمقاس المطلوب خانتان، والقاعدة بينهما مؤرخة.`,
        `لا يُرسل أي أمر تصنيع فيه قياس تقديري أو للتأكيد أو غائب.`,
        `من الموقع إلى الملصق، لا تُعاد كتابة أي مقاس.`,
        `بعد الطلب، تنشئ كل قيمة جديدة نسخة مع سببها، وتنبّه الورشة.`,
      ] },
      { heading: 'استلمه بالفتحة المقلوبة', body: [
        `أفضل اختبار هو اختبار المشهد. ارتكب الخطأ عمداً، وانظر من يُنبَّه.`,
      ], list: [
        `**اكتب 1400 في عرض الفتحة رقم 12،** و1200 في ارتفاعها. يجب أن يأتي السؤال قبل مغادرة الطابق.`,
        `**اكتب 1.4** في خانة بالمليمتر.`,
        `**أرسل 33 فتحة من أصل 34.** يجب أن تسمّي الشاشة الفتحة الناقصة.`,
        `**قِس الفتحة نفسها على هاتفين** بلا اتصال، ثم أعد الاتصال.`,
        `**غيّر قياساً بعد الطلب.** يجب أن تبقى القيمة القديمة ظاهرة، وأن تصل رسالة إلى الورشة.`,
        `**اطبع الملصق** بالفرنسية وبالعربية، وضعه على الفتحة الصحيحة دون طلب مساعدة.`,
      ], after: [
        `سجّل كل اختبار مع نتيجته. ولتنظيم هذا اليوم، انظر [دفتر اختبارات الاستلام](${L.recette}).`,
      ] },
      { heading: 'اثنتا عشرة حالة: ما يفعله التطبيق، وما يقرؤه الشخص', body: [
        `لكل حالة: الفعل، ثم الجملة الظاهرة.`,
      ], list: [
        `**شخصان وفتحة واحدة.** يُحفظ القياسان. «للفتحة رقم 12 عرضان: 1200 و1206. أيهما نعتمد؟»`,
        `**وحدة منسية.** تُعلَّق القيمة. «كُتب 1.4 في خانة بالمليمتر. هل تقصد 1400؟»`,
        `**غرفة مقفلة.** تصبح فتحاتها «لم يُقَس». «المكتب مقفل: فتحتان تحتاجان إلى عودة.»`,
        `**فرغت بطارية الليزر.** تتغير الأداة وتبقى الخانة. «شريط القياس. ما عرض الفتحة رقم 28؟»`,
        `**فتحة استُبدلت بعد القياس.** القياس القديم مؤرخ. «قيست قبل الأشغال. يجب قياسها من جديد.»`,
        `**قياس تقديري.** يُرسل عرض السعر وينتظر أمر التصنيع. «ثلاثة قياسات تقديرية: التصنيع موقوف.»`,
        `**صورة ليس فيها شيء مرجعي.** تُحفظ الصورة وتبقى الخانة فارغة. «لا تظهر ورقة A4 في الصورة: لم يُحسب أي قياس.»`,
        `**لا اتصال.** يبقى كل شيء في الهاتف. «14 فتحة تنتظر الإرسال.»`,
        `**ورقة أُرسلت بـ33 فتحة من أصل 34.** تصل الورقة إلى المكتب، لا إلى الورشة. «الفتحة رقم 21 ناقصة.»`,
        `**طلب بدأ تصنيعه.** تصبح القيمة الجديدة نسخة. «بدأت الورشة العمل. اتصل بها قبل التأكيد.»`,
        `**قيمة قُرئت على مخطط.** ترافق العبارة الرقم. «قُرئ على المخطط، يجب قياسه في المكان قبل التصنيع.»`,
        `**الزبون يرسل قياساته بنفسه.** تحمل اسمه. «قياسات الزبون: يجب التحقق منها في المكان قبل التصنيع.»`,
      ], after: [
        `الحالة الأخيرة تستحق قاعدة مكتوبة خاصة بها: من يعيد أخذ قياسات الزبون، وقبل أي مرحلة.`,
      ] },
      { heading: 'إحدى عشرة كلمة للحديث مع الفريق التقني', body: [
        `جملة واحدة لكل كلمة.`,
      ], list: [
        `**التفاوت المسموح (tolerance):** الفرق الذي يقبله الصانع بين المقاس المطلوب والمقاس المسلَّم.`,
        `**الخلوص:** الفراغ المتروك عمداً بين الشيء وفتحته.`,
        `**LiDAR:** مستشعر يقيس المسافات بالضوء.`,
        `**الواقع المعزز:** إظهار عناصر مرسومة فوق صورة الكاميرا.`,
        `**العمق:** بُعد كل نقطة من الصورة عن الهاتف.`,
        `**نصف قطر الدقة (accuracy):** حجم الدائرة حول موقع الهاتف.`,
        `**المئين (percentile):** نسبة الحالات المشمولة، وعند المئين 68 تقع 68 حالة من كل 100 داخل الدائرة.`,
        `**Bluetooth:** اتصال لاسلكي قصير المدى بين جهاز الليزر والهاتف.`,
        `**القيمة الخام:** الرقم المقروء في المكان قبل أي قاعدة.`,
        `**النسخة:** صورة مؤرخة من القياس، تُحفظ حين يتغير.`,
        `**التصدير:** إرسال البيانات بصيغة يستطيع البرنامج الآخر قراءتها.`,
      ] },
      { heading: 'أفضل الشركات لإنشاء تطبيق قياس في الجزائر', body: [
        `هذه الصفحة لا ترتّب أحداً. انطلق من قوائم تذكر مصادرها، واحتفظ بثلاثة أسماء، واطرح على الجميع الأسئلة نفسها.`,
      ], list: [
        `[مقارنة شركات تطوير التطبيقات في الجزائر](${L.topapp})`,
        `[شركات تطوير تطبيقات الهاتف](${L.entapp})`,
        `[تطوير البرمجيات حسب الطلب](${L.surmesure})`,
      ], after: [
        `هذه القوائم لم تتحقق من خبرة هذه الشركات في القياس. إليك ستة أسئلة تطرحها على الجميع، ونحن منهم. **اطلب شاشة أو وثيقة، لا وعداً.**`,
      ], ordered: [
        `**«كيف يعرف التطبيق أي الرقمين هو العرض؟»**`,
        `**«ماذا يحدث لقياس تغيّر بعد الطلب؟»**`,
        `**«ماذا ترى الورشة حين يكون القياس تقديرياً؟»**`,
        `**«أين كُتبت القاعدة بين القياس والمقاس المطلوب؟»**`,
        `**«ماذا يحدث بلا اتصال، حين يقيس شخصان الفتحة نفسها؟»**`,
        `**«من أين جاءت الدقة التي تذكرونها، وعلى أي مسافة؟»**`,
      ] },
      { heading: 'Symloop والفتحة رقم 12 عندك', body: [
        `Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. تبني برمجيات حسب الطلب، وتطبيقات iOS وAndroid، ومنصات ويب، وخدمات SaaS، وأنظمة ذكاء اصطناعي، ومنها الذكاء الاصطناعي الخاص على خوادم الزبون أو في أوروبا.`,
      ], list: [
        `**نطاق مكتوب قبل البدء.** ويمكن أن تدخله جمل هذه الصفحة الاثنتا عشرة كما هي.`,
        `**عرض تجريبي كل أسبوعين.** أحضر إليه فتحة مقلوبة.`,
        `**الشيفرة والحسابات باسم الزبون.** ولأي قاعدة أخرى، مثل من يحق له تغيير قياس، اطلب كتابتها في النطاق.`,
        `**تقييم 5.0 على Clutch،** ويمكن قراءته في مصدره.`,
      ], after: [
        `تعالَ ومعك ثلاث أوراق قياس حقيقية وشيء أُعيد صنعه. انظر [تطوير البرمجيات](${L.soft}) و[تطبيقات الهاتف](${L.mobile})، ثم [اكتب إلينا](${L.contact}).`,
      ] },
      { heading: 'اثنا عشر سؤالاً عن تطبيق القياس', faq: [
        { q: 'هل يمكنني القياس بهاتفي؟', a: `نعم، للتقدير. في iPhone تطبيق قياس، وتوفر Google لمطوري Android بيانات عمق عبر ARCore. وللتصنيع، خذ المقاس من جديد بشريط القياس أو بالليزر.` },
        { q: 'ما دقة القياس بالكاميرا؟', a: `يذكر الصانعان شروطاً لا رقماً. تتحدث Apple عن قياسات تقريبية لأشياء على بعد يتراوح بين نصف متر وثلاثة أمتار. وتقول Google إن العمق في ARCore يكون في أفضل دقة له بين نصف متر ونحو خمسة أمتار. قُرئت الصفحتان في الأول من جانفي 2027.` },
        { q: 'كيف أقيس مساحة بتطبيق؟', a: `قِس طولين، وسمّ كل واحد منهما، ودع التطبيق يضرب. وانتبه إلى الخطأ: زيادة 2% في كل ضلع تعطي زيادة 4.04% في المساحة.` },
        { q: 'كيف أقيس مسافة في الخارج؟', a: `في الأطوال الكبيرة يعطي موقع الهاتف رقماً تقريبياً. يذكر موقع GPS.gov دائرة نصف قطرها 4.9 متر تحت سماء مفتوحة، وتسوء الدقة قرب المباني والجسور والأشجار. ولطلب سياج، قِس في المكان.` },
        { q: 'هل يحتاج إلى هاتف خاص؟', a: `لا، إن كان المطلوب خانتين ورسماً وصورة. أما مسح غرفة بأداة RoomPlan من Apple فيحتاج إلى جهاز مزود بمستشعر LiDAR. واحتفظ بالإدخال اليدوي لبقية الهواتف.` },
        { q: 'هل يمكن ربط التطبيق بجهاز الليزر عندي؟', a: `نعم، إن كان جهازك يرسل قيمه وكان صانعه يوثّق هذا الاتصال. تحقق من ذلك على طرازك قبل التوقيع. ويجب أن يسأل التطبيق ماذا تقيس قبل أن يستقبل القيمة.` },
        { q: 'هل يمكن القياس من صورة؟', a: `نعم، بشيء معروف المقاس في المستوى نفسه، مثل ورقة A4 التي عرضها 210 مليمترات وارتفاعها 297 مليمتراً، وبصورة التُقطت من الأمام. وتبقى النتيجة تقديراً.` },
        { q: 'هل يغني التطبيق عن المسّاح؟', a: `لا. لحدود الأرض، توجّه إلى مسّاح محترف. يمكن للتطبيق أن يحضّر عرض السعر، لا أن يضع حداً.` },
        { q: 'المليمتر أم السنتيمتر؟', a: `وحدة إدخال واحدة لكل مهنة. والمليمتر يجنّب الورشة الفاصلة العشرية. أما ما يراه الزبون فيمكن أن يكون بالمتر.` },
        { q: 'هل يعمل التطبيق بلا اتصال؟', a: `يجب أن يعمل. تبقى القياسات والرسوم والصور في الهاتف، وتقول الشاشة ما ينتظر الإرسال.` },
        { q: 'هل يستطيع إعداد عرض السعر وأمر التصنيع؟', a: `نعم، إذا كان القياس والمقاس المطلوب خانتين منفصلتين وكانت القاعدة مكتوبة. يقبل عرض السعر تقديراً مشاراً إليه، ولا يقبله أمر التصنيع.` },
        { q: 'من أين نبدأ؟', a: `من ورقة. رسم، وسهم، وخانتان مسمّاتان، وسطر «للتأكيد». استعملها شهراً، وسجّل كل قطعة أُعيد صنعها مع سببها. وسيكون هذا الدفتر أفضل وثيقة تبدأ بها.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'لكن لم يكتب أحد أي الرقمين هو العرض.' },
      { after: 9, text: 'تصل القيمة دون كتابة. لكنها تصل أيضاً دون اسم.' },
      { after: 16, text: 'والرقم الخاطئ من البداية يسافر هو أيضاً على أحسن وجه.' },
    ],
    cta: { eyebrow: 'فتحاتك، وأوراقك، وورشتك', title: 'ما القطعة التي أعدت صنعها بسبب رقم؟', body: 'أرسل إلينا ثلاث أوراق قياس وقصة شيء أُعيد صنعه: ماذا كُتب، وماذا قرأت الورشة، ومتى ظهر الخطأ. Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. نطاق مكتوب قبل البدء، وعرض تجريبي كل أسبوعين، والشيفرة والحسابات باسمك.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.menuis, kind: 'نجارة', name: 'برنامج النجارة: عرض السعر لكل إطار، والتقطيع، والتركيب' },
      { href: L.config, kind: 'حسب الطلب', name: 'أداة ضبط المنتج: الخيارات والقواعد والأسعار' },
      { href: L.ra, kind: 'ثلاثي الأبعاد', name: 'الواقع المعزز: شاهد قبل أن تشتري' },
      { href: L.photos, kind: 'دليل', name: 'الصور التي تُعتمد دليلاً' },
      { href: L.horsligne, kind: 'ميدان', name: 'تطبيق دون اتصال ومزامنة' },
      { href: L.topapp, kind: 'قائمة بمصادرها', name: 'شركات تطوير التطبيقات' },
    ] },
  },
};

const KEYWORDS = "application mesure, application de mesure, application pour mesurer, application mesurer surface, application mesure distance, mesurer avec le téléphone, application métré, mesure par photo, relevé de cotes, measuring app, measuring app Algeria, distance measuring app, area measuring app, site measurement app, تطبيق القياس, تطبيق قياس المسافات, تطبيق قياس المساحة, القياس بالهاتف";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}

export async function getStaticProps({ locale }) {
  return { props: { ...(await serverSideTranslations(locale, ['common'])) } };
}
