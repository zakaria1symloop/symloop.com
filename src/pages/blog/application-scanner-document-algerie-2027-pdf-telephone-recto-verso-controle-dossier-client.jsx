import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/application-scanner-document-algerie-2027-pdf-telephone-recto-verso-controle-dossier-client.mjs';

const SLUG = 'application-scanner-document-algerie-2027-pdf-telephone-recto-verso-controle-dossier-client';
const FIGURES = ['cadre', 'controle', 'couleurs', 'classement', 'envoi'];
const DATE = '2026-12-31';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  topapp: '/top-entreprises-developpement-application-algerie/',
  entapp: '/entreprises-developpement-application-mobile-algerie/',
  ged: '/logiciels-ged-algerie/',
  archiver: '/blog/comment-archiver-des-documents-en-entreprise-en-algerie-2027-papier-et-numerique-plan-de-classement-nom-des-fichiers-numerisation-recherche/',
  factures: '/blog/lire-factures-bons-de-commande-pieces-par-ia-algerie-2027-photo-en-champs-verifies-schema-controles-validation-humaine-erp/',
  photos: '/blog/photos-qui-font-foi-application-algerie-2027-capture-compression-envoi-reprenable-stockage-objet-empreinte-horodatage-acces-signe/',
  biblio: '/blog/creer-une-bibliotheque-numerique-algerie-2027-numeriser-livres-pdf-recherche-lecture-en-ligne/',
  courrier: '/blog/logiciel-gestion-de-courrier-bureau-d-ordre-algerie-2027-courrier-arrivee-depart-enregistrement-numerisation-affectation-delai-de-reponse/',
  imprimante: '/blog/comment-partager-une-imprimante-en-reseau-en-entreprise-algerie-2027-imprimante-hors-ligne-adresse-fixe-pilotes-file-d-attente-numerisation/',
  frais: '/blog/logiciel-note-de-frais-algerie-2027-application-mobile-photo-du-recu-validation-remboursement/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  espace: '/blog/comment-creer-un-espace-client-en-algerie-2027-suivi-de-dossier-documents-factures-demandes-connexion-par-code-chacun-ne-voit-que-le-sien/',
  signature: '/blog/logiciel-signature-electronique-algerie-2027-creer-parapheur-electronique-circuit-de-validation/',
  langues: '/blog/application-en-arabe-et-en-francais-algerie-2027-droite-a-gauche-chiffres-dates-polices-traductions-darija-ce-qu-on-construit/',
  android: '/blog/creer-une-application-android-algerie-2027-telephones-modestes-batterie-permissions-apk-google-play/',
  cahier: '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/',
  recette: '/blog/cahier-de-recette-informatique-algerie-2027-exemple-rempli-tester-une-application-avant-de-signer/',
  notes: 'https://support.apple.com/fr-fr/108963',
  notesen: 'https://support.apple.com/en-us/108963',
  drive: 'https://support.google.com/drive/answer/3145835',
  mlkit: 'https://developers.google.com/ml-kit/vision/doc-scanner',
  mlkitand: 'https://developers.google.com/ml-kit/vision/doc-scanner/android',
  vk: 'https://developer.apple.com/documentation/visionkit/vndocumentcameraviewcontroller',
  mllang: 'https://developers.google.com/ml-kit/vision/text-recognition/v2/languages',
  tess: 'https://tesseract-ocr.github.io/tessdoc/ImproveQuality.html',
  tesslang: 'https://tesseract-ocr.github.io/tessdoc/Data-Files-in-different-versions.html',
  pdfa: 'https://www.loc.gov/preservation/digital/formats/fdd/fdd000318.shtml',
};

const CONTENT = {
  fr: {
    kind: 'Assurances, location de matériel, notaires, transport, cliniques, écoles, travaux, porteurs de projet · Algérie · 2027',
    title: 'Application scanner document en Algérie (2027) : le PDF est parti, il manque le verso',
    dek: 'Un téléphone fait un PDF propre en quelques gestes. Une entreprise a besoin d’autre chose : que l’envoi soit complet, lisible et rangé dans le bon dossier avant que l’agent quitte la table du client. Comment construire cette fonction dans votre application.',
    publishedAt: 'Décembre 2026', readTime: '40 min de lecture', author: 'Symloop', about: ['Application scanner document', 'Application pour scanner des documents', 'Application scanner PDF', 'Scanner un document avec son téléphone', 'Application numérisation documents', 'Recto verso', 'Contrôle qualité des scans', 'Dossier client'],
    intro: [
      `**Application scanner document : un téléphone suffit pour faire un PDF propre en quelques gestes ; ce qu’une entreprise attend de l’application, c’est que l’envoi soit complet, lisible et rattaché au bon dossier avant que la personne quitte le client.** Elle se construit donc autour de quatre choses : une prise de vue bien cadrée, des contrôles sur place, un fichier léger qui garde ce qui compte, et un rangement que personne ne tape à la main.`,
      `Cette page s’adresse à une entreprise dont les équipes collectent des papiers loin du bureau : assureur, banque, société de location de matériel, étude de notaire, cabinet comptable, transporteur, transitaire, clinique, école, distributeur, entreprise de travaux, agence immobilière. Elle sert aussi à toute personne qui veut mettre une telle fonction dans son application ou son espace client. Aucune connaissance en programmation n’est nécessaire.`,
      `**Vous voulez seulement le PDF d’une feuille ?** Votre téléphone le fait déjà : [l’app Notes](${L.notes}) sur un iPhone, ou [Google Drive](${L.drive}) sur Android. Cette page ne vous apprendra rien de plus.`,
      `**Les exemples sont construits :** la société de location, l’agent, les six feuilles, les 40 pages, l’envoi de 12 pages et ses 9 marques, les 600 scans, les 12 questions et les 24 envois avec un défaut. Ils montrent un mécanisme et ne mesurent aucune application réelle. Sont réels le calcul de la page A4 et les informations des pages citées, lues le 31 décembre 2026 ; ces pages peuvent changer.`,
    ],
    sections: [
      { heading: 'Six feuilles sur une table, et un PDF parfait', body: [
        `La scène est construite pour l’exemple. Une société loue du matériel à des entreprises. Son agent est assis à la table d’un client avec six feuilles : le contrat sur deux feuilles, l’annexe, le bon de livraison, l’attestation et la fiche de contact. La deuxième feuille du contrat est imprimée des deux côtés. Cela fait sept pages imprimées.`,
      ], preOrdered: [
        `**Dimanche 6 décembre, à la table.** L’agent scanne avec une application installée sur son téléphone. Six photos, six pages droites. Le PDF est net à l’écran.`,
        `**Une minute plus tard.** Le PDF part dans un message. Il s’appelle « Scan 14 ». L’agent range les feuilles, remercie et s’en va.`,
        `**Mardi 8 décembre, au bureau.** Une collègue ouvre « Scan 14 » et cherche d’abord à quel client il appartient. Rien ne le dit.`,
        `**Dix minutes plus tard.** Le client est trouvé. Le PDF a six pages, et le contrat s’arrête au milieu d’une phrase : le verso de la deuxième feuille n’a pas été scanné. Sur le bon de livraison, un reflet blanc cache le tampon.`,
        `**Mercredi 9 décembre.** L’agent reprend la route.`,
      ], after: [
        `Rien n’était en panne. On avait demandé un PDF à l’application, et elle a fait un PDF. Personne ne lui avait demandé si l’envoi était complet.`,
        `**Le défaut existait déjà dimanche, quand la feuille était encore sur la table.** C’était le seul moment où il se corrigeait en dix secondes. Toute cette page parle de ce moment.`,
      ] },
      { heading: 'La réponse courte, en huit décisions', body: [
        `Chacune est expliquée plus bas.`,
      ], list: [
        `**Quatre actes séparés :** voir la page, la corriger, la contrôler, la ranger. Des composants tout faits s’occupent des deux premiers.`,
        `**Le contrôle se fait à la table,** pas au bureau.`,
        `**Le verso est une question,** posée à chaque feuille.`,
        `**Le dossier dit combien de pièces il attend.** L’écran montre ce qui manque.`,
        `**Le scan part du dossier.** Le nom du fichier est le travail de l’application.`,
        `**La couleur se garde là où elle dit quelque chose.** Le poids vient après.`,
        `**« Envoyé » et « reçu par le bureau »** sont deux mots différents.`,
        `**Le téléphone ne garde pas les papiers des clients.** Il les transporte.`,
      ], after: [
        `**Ce que cette page ne traite pas.** Le plan de classement et les noms dans toute l’entreprise : [archiver des documents](${L.archiver}). La lecture des montants par une IA : [lire les factures](${L.factures}). La photo comme preuve : [les photos qui font foi](${L.photos}). Les livres : [la bibliothèque numérique](${L.biblio}). Le courrier : [le bureau d’ordre](${L.courrier}). Le scanner du bureau : [l’imprimante partagée](${L.imprimante}). Les reçus des salariés : [la note de frais](${L.frais}). La signature : [la signature électronique](${L.signature}).`,
      ] },
      { heading: 'Faut-il la construire ? Trois cas honnêtes', body: [
        `Une application pour scanner des documents ne se construit pas toujours. Un seul des trois cas demande un développement.`,
      ], preOrdered: [
        `**Un besoin personnel.** Une feuille de temps en temps, pour soi. Notes ou Google Drive répondent à ce besoin.`,
        `**Une petite équipe et peu de dossiers.** Un dossier partagé et une règle de nommage écrite peuvent suffire. Commencez par là, avec [la méthode d’archivage](${L.archiver}), et comptez pendant un mois les envois incomplets.`,
        `**Votre propre fonction.** Elle se justifie quand le scan doit entrer dans un dossier précis, être contrôlé avant l’envoi, et n’être vu que par certaines personnes.`,
      ], after: [
        `Le bon signe pour passer au troisième cas n’est pas le nombre de scans. C’est le nombre de fois où quelqu’un a dû retourner chez un client, le rappeler, ou chercher à qui appartient un fichier.`,
      ] },
      { heading: 'Voir, corriger, contrôler, ranger', body: [
        `Scanner un document avec son téléphone, c’est quatre actes. Les séparer évite de payer deux fois le même et d’en oublier un.`,
      ], list: [
        `**Voir la page.** L’appareil photo trouve les quatre bords de la feuille et prend l’image.`,
        `**La corriger.** La page est redressée, recadrée, débarrassée d’une ombre.`,
        `**La contrôler.** Est-elle nette ? Entière ? Y a-t-il un verso ? Est-ce la bonne pièce ?`,
        `**La ranger.** Quel dossier, quel document, quelle page, qui peut l’ouvrir ?`,
      ], after: [
        `Dans la scène, les deux premiers actes ont réussi. Les deux autres n’existaient pas. L’écran était donc parfait, et l’envoi inutilisable.`,
      ] },
      { heading: 'Deux composants tout faits, et ce qu’ils vous laissent', body: [
        `Un développeur n’a pas à réécrire la détection d’une feuille. Chaque système propose un composant, que votre application appelle.`,
      ], list: [
        `**Sur Android :** [le scanner de documents de ML Kit](${L.mlkit}). Sa page annonce la capture automatique, la détection des bords, la rotation, le recadrage, des filtres, le retrait des ombres et des taches. Le traitement se fait sur l’appareil, et votre application n’a pas à demander l’autorisation d’utiliser l’appareil photo.`,
        `**Ses conditions,** sur [la page pour Android](${L.mlkitand}) : niveau d’API 21 ou plus, au moins 1,7 Go de mémoire vive, sinon il renvoie l’erreur « UNSUPPORTED ». L’import depuis la galerie et le nombre maximal de pages se règlent. Il rend des PDF et des JPEG.`,
        `**Sur iPhone et iPad :** [la caméra de documents de VisionKit](${L.vk}). Elle permet de scanner un document page par page et rend des images, classées par numéro de page, que votre application peut exporter en PDF.`,
      ], after: [
        `La page pour Android prévient aussi que l’utilisateur peut devoir attendre un téléchargement avant la première utilisation. **Faites donc le premier scan au bureau, pas chez le client,** et prévoyez une prise de vue ordinaire pour un téléphone que le composant refuse.`,
        `Ces composants s’occupent de la page. Ils ne connaissent pas votre métier. Trois questions restent les vôtres : l’envoi est-il complet ? Est-ce le bon dossier ? Qui a le droit de le voir ?`,
      ] },
      { heading: 'À quelle distance tenir le téléphone ?', body: [
        `Ce calcul est réel. Une page A4 mesure 210 mm sur 297 mm. Une photo de 12 mégapixels compte 3024 pixels sur 4032. Si la page remplit toute la hauteur, on obtient 4032 / (297 / 25,4) = 344,8 points par pouce. La largeur donnerait 365,8 : c’est donc la hauteur qui décide. Déplacez le curseur pour éloigner ou rapprocher le téléphone. L’échelle donne la part de la hauteur remplie, en pour cent. Le dessin montre un agrandisseur de photographe, qui monte quand la page grandit ; un téléphone, lui, se rapproche.`,
      ], visual: 'cadre', after: [
        `**Page entière dans le cadre :** 345 points par pouce, et 38 pixels de haut pour une lettre en corps 8. **À 70 % :** 241 et 27. **À 40 % :** 138 et 15. La même feuille, le même téléphone : seule la distance a changé.`,
        `Un repère existe pour la lecture automatique du texte. [La documentation de Tesseract](${L.tess}), un moteur libre de reconnaissance de texte, dit qu’il travaille mieux à partir de 300 points par pouce. Avec cette photo, la page doit remplir environ 87 % de la hauteur : 300 divisé par 344,8.`,
        `**Une image lisible sur un téléphone n’est pas encore lisible sur une page imprimée.** L’écran est petit et l’œil corrige. Contrôlez à la taille réelle, au bureau.`,
        `Et la résolution n’est pas la netteté. Une photo bougée a le même nombre de pixels qu’une photo nette. Il faut deux contrôles, pas un.`,
      ] },
      { heading: 'Aider la main avant de juger la photo', body: [
        `La personne est debout, le client attend, la feuille est pliée. L’écran doit guider avant de refuser.`,
      ], list: [
        `**Un contour** suit les bords de la feuille. Il change de forme quand la page est assez grande, et pas seulement de couleur.`,
        `**Une phrase à la fois :** « Rapprochez-vous. » « Ne bougez plus. » « Un coin est caché. »`,
        `**Un fond sombre sous une feuille blanche.** Une chemise cartonnée dans le sac fait l’affaire, et les bords se trouvent mieux.`,
        `**La feuille à plat.** Un pli fait une ombre, et l’ombre mange une ligne.`,
        `**La lumière de côté.** Une lampe juste au-dessus fait un reflet sur un tampon brillant ou une pochette plastique. Sortez la feuille de la pochette.`,
        `**Le déclenchement automatique** quand l’image est stable, parce qu’appuyer sur l’écran fait bouger le téléphone. Un bouton reste là pour les cas difficiles.`,
      ], after: [
        `Comptez les phrases affichées. Si « rapprochez-vous » revient à chaque page, c’est le contour qui est mal réglé, pas l’équipe.`,
      ] },
      { heading: 'Accepter ou refuser une page', body: [
        `Voici 40 pages construites, avec leurs défauts : 14 sans défaut, 7 de travers, 6 avec une ombre, 6 floues, 5 avec un reflet et 2 avec un coin plié sur une ligne. Quatre applications reçoivent les mêmes photos. Choisissez ce que fait l’application avant d’accepter une page.`,
      ], visual: 'controle', after: [
        `**La photo gardée telle quelle :** 14 bonnes pages, 26 refusées au bureau deux jours plus tard. **La page trouvée et redressée :** 21 et 19. **Les ombres retirées en plus :** 27 et 13.`,
        `**La page floue ou avec un reflet est refusée sur place :** toujours 27 bonnes dès la première photo, 11 reprises à la table, 2 refusées au bureau. Le compte est 27 + 11 + 2 = 40.`,
        `**La dernière application ne fait pas de meilleures photos. Elle déplace la découverte vers la table.** Les 11 défauts étaient là dans les quatre cas. Un seul des quatre écrans l’a dit pendant que la feuille était encore à portée de main.`,
        `Les 2 dernières pages rappellent la limite : un coin plié sur une ligne donne une image nette, droite et fausse. Aucun des contrôles de cet exemple ne le voit.`,
        `Laissez une sortie. Après deux refus, la personne peut garder la photo, et la page porte la mention « prise difficile ». Une application qui bloque pousse à revenir au message.`,
      ] },
      { heading: 'Le verso : une question à chaque feuille', body: [
        `Une feuille a deux pages. Une application qui compte des photos ne le sait pas. Il faut donc demander, et la question tient en une ligne : « Y a-t-il quelque chose au dos ? »`,
      ], list: [
        `**« Oui ».** L’appareil reste ouvert, et l’écran montre la feuille retournée.`,
        `**« Non, le dos est vide ».** L’application note « verso vide » pour cette feuille. C’est une réponse, avec un nom et une heure. Au bureau, personne ne se demande plus si la page a été oubliée.`,
        `**« Pour toute la liasse ».** Un contrat de vingt feuilles imprimées d’un seul côté ne doit pas poser vingt questions. La personne répond une fois, et peut changer d’avis à la feuille douze.`,
      ], after: [
        `Quand le modèle est connu, l’application peut faire mieux. Elle sait que votre contrat compte deux feuilles et trois pages imprimées : elle réclame la troisième.`,
        `Dans la scène, cette seule question aurait évité le trajet pour le contrat. Pas pour le tampon : lui dépendait du contrôle du reflet.`,
      ] },
      { heading: 'La liste des pièces attendues', body: [
        `Un scanner répond à « ce que j’ai photographié ». Un dossier répond à « ce qu’il me faut ». La différence est une liste. Celle de notre exemple, construite :`,
      ], list: [
        `**Contrat :** 2 feuilles, 3 pages. Reçu : 2 pages. **Il manque la page 3.**`,
        `**Annexe du matériel :** 1 page. Reçue.`,
        `**Bon de livraison :** 1 page. Reçue, à reprendre : reflet sur le tampon.`,
        `**Attestation du client :** 1 page. Reçue.`,
        `**Fiche de contact :** 1 page. Reçue.`,
      ], after: [
        `Avec cette liste, l’agent lit « 6 pages sur 7, 1 à reprendre » avant de se lever.`,
        `La liste appartient à votre métier et change avec le type de dossier. Une personne du bureau doit pouvoir l’allonger sans nouvelle version de l’application. Prévoyez aussi « pièce absente aujourd’hui », avec une raison et une date : le client ne l’a pas toujours sous la main, et l’agent doit pouvoir partir avec un dossier dont le manque est écrit.`,
        `Cette page ne dit pas quelles pièces votre activité exige. Posez la question à la personne qui en est responsable dans l’entreprise.`,
      ] },
      { heading: 'Liasses, agrafes et page oubliée', body: [
        `Un long document pose d’autres questions qu’une feuille seule.`,
      ], list: [
        `**L’agrafe.** On photographie page tournée après page tournée, et le pli fait une ombre près du bord. Le contour doit accepter une feuille dont un coin n’est pas visible, et le signaler.`,
        `**L’ordre.** Des vignettes numérotées se déplacent au doigt. Le numéro imprimé sur la page, quand il existe, sert à vérifier.`,
        `**La page ajoutée ensuite.** Elle s’insère à sa place, pas à la fin. Le document garde une trace : « page 12 ajoutée le 9 décembre ».`,
        `**Des feuilles de tailles différentes.** Chaque page garde sa taille. Un bon étroit étiré en A4 devient illisible.`,
        `**Deux documents dans la même série.** Un bouton « nouveau document » les sépare pendant la prise. Au bureau, une coupe entre deux vignettes doit rester possible.`,
        `**Quarante pages.** L’application enregistre chaque page tout de suite. Un appel à la page 31 ne doit rien effacer.`,
      ] },
      { heading: 'Cartes, reçus, plans et tampon sec', body: [
        `Une page A4 blanche est le cas favorable. Voici les autres.`,
      ], list: [
        `**La petite carte.** Elle est brillante et le contour la confond avec la table. Un cadre à sa taille, deux faces l’une après l’autre, une lumière de côté.`,
        `**Le reçu.** Long, gondolé, imprimé en gris clair. Gardez-le en gris, jamais en noir et blanc, et permettez deux photos pour un même reçu.`,
        `**Le plan plié.** Une seule photo d’une grande feuille perd les petits textes : le calcul de la distance le montre. Prévoyez plusieurs photos qui se recouvrent, ou écrivez « à scanner au bureau ».`,
        `**Le tampon en relief,** sans encre. Une lumière rasante fait apparaître l’ombre du relief ; une lumière de face l’efface. Ne retirez pas les ombres de cette page.`,
        `**Le papier carbone.** Pâle et bleuté. La page se garde en couleur.`,
      ] },
      { heading: 'Couleur, gris, noir et blanc : ce que l’on perd', body: [
        `Un envoi de 12 pages, construit. Neuf pages portent chacune une marque qui compte : un tampon bleu, un paraphe au stylo, une ligne au surligneur jaune, une note au crayon, un numéro rouge, un surligneur très pâle, une correction à l’encre verte, un tampon dateur, une signature pâle. Choisissez ce que l’application garde.`,
      ], visual: 'couleurs', after: [
        `**Tout en couleur :** 10,8 Mo, 9 marques sur 9. **Tout en gris :** 4,6 Mo, 7 marques ; les deux surligneurs ont disparu. **Tout en noir et blanc :** 0,7 Mo, 3 marques. Le texte est net, et la signature pâle n’est plus là.`,
        `**Au choix, page par page :** la couleur pour 6 pages, le gris pour les autres. 8,3 Mo et 8 marques. Le surligneur très pâle est perdu, parce que l’application a cru voir une page sans couleur. Un bouton « garder en couleur » corrige ce cas à la main.`,
        `**Le noir et blanc est léger, mais il efface ce qui est pâle ou coloré, et l’écran n’en dit rien.** Décidez donc d’abord ce qui doit rester visible, ensuite le poids.`,
        `D’où vient le poids ? Ce calcul-ci est réel. Une page A4 à 300 points par pouce compte 2480 pixels sur 3508. Sans compression, cela fait 26,1 Mo en couleur, 8,7 Mo en gris et 1,1 Mo en noir et blanc pur. La compression fait le reste, et son résultat dépend de la page. Pesez dix de vos papiers avant de choisir une limite.`,
      ] },
      { heading: 'PDF, JPEG, PDF/A : lequel demander ?', body: [
        `Trois noms reviennent dans les devis. Ils ne servent pas à la même chose.`,
      ], list: [
        `**JPEG :** une image, une page. Utile pour contrôler, corriger et remplacer une seule page. Trop compressé, il ajoute des taches autour des lettres.`,
        `**PDF :** plusieurs pages dans un seul fichier, dans l’ordre. C’est ce que l’on envoie et ce que l’on ouvre. Une application scanner PDF fabrique ce fichier à partir des images.`,
        `**PDF/A :** une famille de normes ISO pour la conservation à long terme, décrite par [la Bibliothèque du Congrès des États-Unis](${L.pdfa}). Le chiffrement y est interdit et les polices doivent être incluses dans le fichier.`,
      ], after: [
        `**Ne demandez PDF/A que si quelqu’un en a besoin,** par exemple la personne qui tient vos archives. Un fichier PDF/A ne se chiffre pas lui-même : la protection vient alors de l’endroit où il est rangé.`,
        `Gardez aussi les images des pages tant que le dossier n’est pas accepté. Refaire un PDF à partir de bonnes images prend un instant ; l’inverse perd de la qualité.`,
      ] },
      { heading: 'Une image de texte n’est pas du texte', body: [
        `Un scan est une photo. Pour chercher un mot dedans, il faut une couche de texte, écrite par un moteur de reconnaissance et posée derrière l’image.`,
      ], list: [
        `**En français :** les deux outils nommés ici lisent l’écriture latine. L’imprimé et l’écriture à la main sont deux essais séparés.`,
        `**En arabe :** [la page des langues de ML Kit](${L.mllang}) cite les écritures chinoise, devanagari, japonaise, coréenne et latine. Elle ne cite pas l’arabe, lu le 31 décembre 2026. Une application pour des papiers algériens doit donc prévoir un autre moteur.`,
        `**Un moteur possible :** Tesseract, dont [la liste des langues](${L.tesslang}) comprend l’arabe. Figurer dans une liste ne dit rien du résultat sur vos papiers.`,
        `**Une page droite se lit mieux.** La documentation de Tesseract signale que la séparation des lignes se dégrade nettement quand la page est trop de travers.`,
      ], after: [
        `**Aucune précision ne peut être promise avant un essai.** Prenez trente de vos pages, en arabe, en français et mélangées, écrivez à la main les vingt mots que le bureau cherche, et comptez ceux que le moteur retrouve.`,
        `Lire un montant ou une date pour remplir un champ est un autre travail, avec ses propres contrôles : voyez [lire les factures avec une IA](${L.factures}).`,
      ] },
      { heading: 'Comment retrouve-t-on un scan ?', body: [
        `Voici 600 scans construits : 100 clients avec 6 scans chacun, sur 30 jours de travail avec 20 scans par jour. Le bureau pose 12 questions. Quand il faudrait ouvrir plus de 30 fichiers, la question est comptée sans réponse. Choisissez ce que porte le fichier.`,
      ], visual: 'classement', after: [
        `**« Scan 14 » :** aucune question résolue tout de suite, 4 après avoir ouvert plusieurs fichiers, 8 sans réponse. **La date seule :** 2, 2 et 8. **Un nom tapé à la main :** 2, 7 et 3. Le nom aide, mais il ne dit ni le document ni la page, et « Belkacem » tapé « Belkacim » ne se retrouve plus.`,
        `**Le scan lancé depuis le dossier :** 11, 1 et 0. L’agent ouvre le dossier 0187, touche « contrat », et photographie. Le client, le type de document, le numéro de page, la date et l’auteur s’ajoutent sans rien taper.`,
        `**Voilà la vraie raison de mettre le scan dans votre application plutôt que d’utiliser un scanner à part : le dossier est déjà ouvert.** Un outil séparé ne connaît pas vos dossiers : trouver le bon nom revient à la personne qui scanne, debout devant le client.`,
        `Une question reste lente, même ainsi : « où est la page avec la note au crayon ? » Rien de ce que l’application a ajouté ne parle de cette note. Il faut ouvrir les pages.`,
        `Ce que l’application ajoute au fichier, écrivez-le une fois : numéro de dossier, type de document, page, date. Le nom lisible se fabrique à partir de ces champs. Pour les règles de toute l’entreprise, voyez [l’archivage](${L.archiver}).`,
      ] },
      { heading: 'Cinq contrôles avant « Envoyer »', body: [
        `Vingt-quatre envois construits, chacun avec un défaut. Cochez les contrôles que fait l’application avant d’envoyer. Un seul est coché au départ : le nombre de pages.`,
      ], visual: 'envoi', after: [
        `**Le nombre de pages seul :** 5 défauts arrêtés à la table, 19 découverts au bureau. **Avec le verso demandé :** 11 et 13. **Les cinq contrôles :** 21 et 3.`,
      ], ordered: [
        `**Le nombre de pages :** 5 envois où une feuille manque.`,
        `**Le verso demandé :** 6 envois où un dos imprimé a été oublié.`,
        `**La netteté :** 4 envois avec une page floue.`,
        `**Le bord coupé ou le doigt :** 3 envois.`,
        `**Le bon dossier confirmé à l’écran :** 3 envois rattachés au voisin. Le nom du client s’affiche en grand, avec sa ville, et la personne confirme.`,
      ] },
      { heading: 'Ce qu’aucun de ces contrôles ne voit', body: [
        `Dans l’exemple, 3 envois passent les cinq contrôles et restent mauvais. Deux contiennent une ancienne version du contrat, complète, nette et signée. Le troisième porte une date mal écrite dans le contrat lui-même.`,
        `**Un contrôle vérifie l’image, pas le contenu.** Pour la version du contrat, une marque imprimée en bas de page, comme un code lisible par l’appareil, permettrait à l’application de comparer. Pour la date, il faut une personne.`,
        `Écrivez ces limites sur l’écran du bureau : « contrôlé : pages, verso, netteté, bords, dossier. À lire : le contenu. » Celui qui ouvre le dossier sait alors ce qui reste à faire.`,
      ] },
      { heading: 'Sans réseau : « envoyé » n’est pas « reçu »', body: [
        `Une cave, un dépôt, une route : le réseau peut manquer à la table du client. Le scan et les contrôles doivent fonctionner quand même.`,
      ], list: [
        `**Le scan attend, chiffré,** dans l’application. Il part seul au retour du réseau.`,
        `**Quatre mots, pas un :** « gardé sur le téléphone », « en cours d’envoi », « reçu par le bureau », « accepté ».`,
        `**« Reçu » vient du serveur.** Le téléphone ne se l’accorde pas à lui-même.`,
        `**Un envoi coupé reprend où il s’est arrêté.** À la page 9 sur 12, les huit premières ne repartent pas.`,
        `**Le même envoi reçu deux fois** ne fait pas deux documents.`,
        `**La liste des pièces est dans le téléphone.** Sans elle, l’agent ne sait pas ce qui manque.`,
      ], after: [
        `Le fonctionnement complet de cette attente est décrit dans [l’application hors ligne](${L.horsligne}).`,
      ] },
      { heading: 'Les papiers d’un client sur un téléphone', body: [
        `La galerie de photos est le mauvais endroit. Elle peut être copiée vers d’autres services, elle s’ouvre quand on prête son téléphone, et rien n’y prévoit la date où un papier disparaît. Le scan reste donc dans l’application.`,
      ], list: [
        `**Rien dans la galerie,** ni l’image de départ ni le PDF.`,
        `**Les fichiers temporaires aussi.** Chaque correction peut laisser une copie. Demandez leur liste, et le moment où chacune disparaît.`,
        `**Une règle d’effacement écrite :** par exemple, le scan quitte le téléphone quand le serveur a confirmé la réception. L’écran le dit.`,
        `**Une vignette sans détail** dans la liste des applications ouvertes, et aucune page dans une notification.`,
        `**Qui ouvre quoi au bureau.** Le droit suit le dossier, pas le grade.`,
        `**Une trace des ouvertures :** qui, quand, quel document. La trace ne contient pas le document.`,
        `**Un téléphone perdu.** L’accès se coupe depuis le bureau. Ce qui n’était pas encore envoyé est perdu ou chiffré : écrivez lequel des deux.`,
      ], after: [
        `**Le téléphone ne doit pas devenir une deuxième archive.** Demandez à voir le stockage de l’application après dix scans envoyés.`,
        `Cette page ne donne pas d’avis juridique. Les règles qui s’appliquent à ces papiers se demandent à la personne qui conseille votre entreprise.`,
      ] },
      { heading: 'Remplacer une page sans perdre l’ancienne', body: [
        `Une page se corrige. L’histoire de la page se garde.`,
      ], preOrdered: [
        `**Le bureau refuse la page 3,** avec une raison.`,
        `**L’agent en scanne une autre.** Elle prend la place de l’ancienne dans le document.`,
        `**L’ancienne reste consultable,** marquée « remplacée », avec le nom et l’heure.`,
        `**Le PDF est refait.** Il porte une nouvelle version. Celui de la veille n’est pas modifié en silence.`,
      ], after: [
        `Décidez aussi qui peut supprimer un document, et combien de temps un document supprimé reste récupérable. « Personne, sauf une demande écrite » est une règle possible.`,
        `**Le papier reste l’original.** L’application ne dit jamais qu’un scan le remplace. C’est une question pour l’avocat ou le notaire de l’entreprise, et l’écran ne doit pas y répondre à leur place.`,
      ] },
      { heading: 'Côté bureau : accepter en un clic, refuser avec une raison', body: [
        `La personne du bureau reçoit une liste, pas une boîte de messages.`,
      ], list: [
        `**Une ligne par envoi :** client, document, pages reçues sur attendues, agent, heure de réception.`,
        `**Les pages à côté de la liste des pièces,** dans l’ordre, à une taille où l’on peut lire.`,
        `**« Accepter » :** un clic, une date, un nom.`,
        `**« Refuser » :** une page et une raison choisie dans une liste courte : reflet, flou, bord coupé, page manquante, mauvais document, mauvais dossier, autre.`,
        `**Le refus revient chez l’agent** avec la page montrée : « Contrat, page 3 : reflet sur la signature. »`,
        `**Les raisons sont comptées.** Un reflet qui revient chaque semaine chez trois agents se règle avec une consigne ou un contrôle, pas avec trois messages.`,
      ], after: [
        `Fixez une heure de lecture. Un défaut lu le jour même, pendant que l’agent est encore dans la ville, vaut mieux qu’un défaut lu mardi.`,
      ] },
      { heading: 'Quand le client scanne lui-même', body: [
        `Le même contrôle peut servir dans votre espace client, avec d’autres mots. Le client fait cela une fois par an. Il ne connaît ni vos sigles ni vos numéros.`,
      ], list: [
        `**La demande précise :** « Il nous manque le dos de la deuxième feuille du contrat. » Pas « pièce non conforme ».`,
        `**Une image de l’objet attendu,** avec le bon côté.`,
        `**Les mêmes contrôles,** avec les mêmes phrases courtes.`,
        `**Un ordinateur sans appareil photo :** la page affiche un code QR ou envoie un lien, et la suite se fait sur le téléphone, dans le même dossier.`,
        `**Un fichier déjà prêt** est accepté aussi. Il passe les contrôles possibles : nombre de pages, taille, lisibilité.`,
        `**Un reçu à la fin :** ce qui est arrivé, ce qui manque, à qui écrire.`,
      ], after: [
        `Le lien ouvre une seule demande, pour une durée limitée. Pour les comptes et les droits, voyez [l’espace client](${L.espace}).`,
      ] },
      { heading: 'Une fiche de prise, remplie', body: [
        `Voici le contrat de la scène, repris le mercredi 9 décembre, cette fois avec une application qui pose les questions de cette page. La fiche est construite.`,
      ], list: [
        `**Dossier :** 0187, client Haddad. **Document :** contrat, 1 sur 5.`,
        `**Attendu :** 2 feuilles, 3 pages. **Reçu :** 3 pages.`,
        `**Verso :** feuille 1, « vide », confirmé ; feuille 2, « imprimé », scanné.`,
        `**Mode :** pages 1 et 2 en gris, page 3 en couleur, à cause du tampon.`,
        `**Poids :** 0,4 + 0,4 + 1,1 = 1,9 Mo.`,
        `**Points par pouce :** 310, la page remplit 90 % de la hauteur.`,
        `**Reprise sur place :** page 3, une fois, raison « reflet ».`,
        `**Dossier confirmé à l’écran :** oui, par l’agent.`,
        `**Envoyé :** 9 décembre 2026 à 14:05. **Reçu par le serveur :** 14:06.`,
        `**Accepté par :** Samira, bureau, le 10 décembre 2026 à 09:10.`,
        `**Version du document :** 1. **Effacé du téléphone :** 9 décembre 2026 à 14:06.`,
      ], after: [
        `La ligne « reprise sur place » est celle qui compte. Avec l’ancien écran, ce reflet aurait été découvert deux jours plus tard.`,
      ] },
      { heading: 'La même fiche, vide, à copier', body: [
        `Copiez ces lignes. Remplissez-les à la main pour dix documents avant de parler d’application : vous verrez lesquelles manquent chez vous.`,
      ], list: [
        `**Dossier, client :** [ ]`,
        `**Document, rang dans la liste :** [ ]`,
        `**Feuilles et pages attendues, pages reçues :** [ ]`,
        `**Verso, feuille par feuille :** [vide ; imprimé et scanné]`,
        `**Mode de chaque page :** [couleur ; gris ; noir et blanc]`,
        `**Poids :** [ ]`,
        `**Points par pouce, part de la hauteur remplie :** [ ]`,
        `**Pages reprises sur place, raison :** [ ]`,
        `**Dossier confirmé par :** [ ]`,
        `**Gardé, envoyé, reçu par le serveur :** [trois heures]`,
        `**Accepté ou refusé par, raison :** [ ]`,
        `**Version ; effacé du téléphone le :** [ ]`,
      ] },
      { heading: 'La place de l’IA, et sa limite', body: [
        `Elle propose et elle signale. Une personne décide.`,
      ], list: [
        `**Proposer le type de document :** « Ceci ressemble à un bon de livraison. » La personne confirme.`,
        `**Signaler une zone de signature vide,** ou un tampon attendu et absent.`,
        `**Suggérer le dossier** à partir d’un numéro lu sur la page, sans jamais ranger seule.`,
        `**Repérer deux documents dans une même série** et proposer une coupe.`,
      ], after: [
        `**Elle ne décide pas qu’un document est valable ou authentique.** Elle peut dire qu’une signature semble présente, pas qu’elle est la bonne.`,
        `**Elle ne redessine rien.** Une IA d’image peut « réparer » une photo en inventant les parties manquantes. Sur un document, c’est à exclure : une application ne doit jamais montrer un mot que le papier ne montre pas. Redresser, éclaircir et recadrer suffisent, et l’image de départ reste disponible jusqu’à l’acceptation.`,
        `Mesurez chaque proposition avec vos propres papiers. Pour que ces papiers n’aillent pas ailleurs, une [IA privée](${L.ai}) peut tourner sur vos serveurs.`,
      ] },
      { heading: 'Une main occupée, deux langues', body: [
        `L’autre main tient la feuille. L’écran se conçoit pour un pouce.`,
      ], list: [
        `**Un grand bouton en bas,** et les réponses « oui » et « non » assez éloignées l’une de l’autre.`,
        `**Une vibration courte** quand la page est acceptée, une autre quand elle est refusée.`,
        `**L’arabe et le français** se changent sans réseau. Les raisons de refus existent dans les deux langues, avec le même numéro, pour être comptées ensemble.`,
        `**Le sens de lecture.** En arabe, les vignettes avancent de droite à gauche. L’ordre des pages dans le PDF, lui, suit le document.`,
        `**Une forme avec chaque couleur.** Une page refusée porte un mot et un signe.`,
      ], after: [
        `Voyez [l’application en arabe et en français](${L.langues}) pour les écrans de droite à gauche, et [l’application Android](${L.android}) pour les téléphones modestes.`,
      ] },
      { heading: 'La première version : un dossier, cinq documents, trois agents', body: [
        `Une première version étroite montre vite ce qui manque.`,
      ], preOrdered: [
        `**Un seul type de dossier,** celui qui revient le plus incomplet.`,
        `**Cinq documents** dans la liste, avec leur nombre de pages.`,
        `**Trois agents,** dont un avec le téléphone le plus ancien.`,
        `**Une personne au bureau** qui accepte ou refuse chaque jour.`,
        `**Les cinq contrôles,** avec la sortie « prise difficile ».`,
        `**L’envoi sans réseau,** dès le début : l’ajouter plus tard oblige à tout reprendre.`,
      ], after: [
        `Peuvent attendre : la recherche dans le texte, les propositions de l’IA, le scan par le client, les autres types de dossiers.`,
      ] },
      { heading: 'Neuf erreurs à chercher dans une démonstration', body: [
        `Apportez vos feuilles. Demandez à voir chaque cas.`,
      ], list: [
        `**Une seule feuille blanche,** sur une table sombre, près d’une fenêtre.`,
        `**Aucune question sur le verso.**`,
        `**Un nom de fichier à taper.**`,
        `**« Envoyé »** affiché en mode avion.`,
        `**Les pages visibles dans la galerie** après la démonstration.`,
        `**Le noir et blanc imposé,** sans montrer ce qu’il efface.`,
        `**Un refus sans raison,** ou une raison que l’agent ne peut pas corriger.`,
        `**Une page remplacée** dont l’ancienne image a disparu.`,
        `**Une promesse de lecture de l’arabe** sans essai sur vos papiers.`,
      ] },
      { heading: 'Le premier mois : cinq choses à compter', body: [
        `Aucun gain n’est annoncé ici. Notez l’état d’aujourd’hui avant de commencer, sinon vous n’aurez rien à comparer.`,
      ], list: [
        `**Les envois acceptés du premier coup** par le bureau.`,
        `**Les pages reprises à la table,** par raison.`,
        `**Les refus du bureau,** par raison et par type de document.`,
        `**Le temps entre la table et l’acceptation,** en heures.`,
        `**Les fichiers sans dossier.** Le bon nombre est zéro.`,
      ], after: [
        `Des reprises à la table qui montent pendant que les refus du bureau baissent : c’est l’effet recherché. Si les deux montent, le contrôle refuse de bonnes pages.`,
      ] },
      { heading: 'Douze phrases pour le cahier des charges', body: [
        `Chacune se vérifie. Pour la structure du document, voyez [le cahier des charges](${L.cahier}).`,
      ], preOrdered: [
        `Un scan se lance depuis un dossier ouvert ; aucun scan n’existe sans dossier, ou il apparaît dans une liste « à rattacher ».`,
        `Pour chaque feuille, l’application enregistre une réponse sur le verso : scanné ou vide.`,
        `L’écran affiche les pièces attendues, reçues et manquantes avant l’envoi.`,
        `Une page floue, coupée ou avec un reflet est signalée sur le téléphone, avec la raison, avant l’envoi.`,
        `Après deux essais, la personne peut garder la page, et la page porte la mention « prise difficile ».`,
        `Le nombre de points par pouce est calculé et gardé pour chaque page.`,
        `Le mode couleur, gris ou noir et blanc se règle par type de document, et par page à la main.`,
        `Sans réseau, le scan et les contrôles fonctionnent ; un envoi coupé reprend sans renvoyer les pages déjà reçues.`,
        `Le mot « reçu » ne s’affiche qu’après la confirmation du serveur.`,
        `Aucune image n’apparaît dans la galerie, et les copies temporaires sont effacées à un moment écrit.`,
        `Remplacer une page garde l’ancienne, l’auteur et l’heure.`,
        `L’application n’ajoute, ne complète et ne redessine aucun mot, et ne déclare aucun document valable.`,
      ] },
      { heading: 'La recevoir avec vos papiers les plus difficiles', body: [
        `Aucune connaissance technique n’est nécessaire. Il vous faut une pochette de vingt feuilles et le plus vieux téléphone de l’équipe.`,
      ], list: [
        `**Choisissez des feuilles réelles, puis cachez les noms,** ou fabriquez-en de semblables : froissée, tachée, brillante, pliée, pâle, agrafée.`,
        `**Glissez-y quatre versos imprimés,** sans le dire.`,
        `**Glissez-y une feuille d’un autre dossier.**`,
        `**Passez en mode avion** au milieu, puis revenez.`,
        `**Fermez l’application** à la page 9 d’un long document. Rouvrez-la.`,
        `**Imprimez trois pages reçues** à la taille réelle et lisez les petites lignes.`,
        `**Ouvrez la galerie du téléphone.** Elle ne doit rien montrer.`,
        `**Comptez :** versos retrouvés, pages refusées à raison, pages refusées à tort, défauts découverts seulement au bureau.`,
      ], after: [
        `Pour organiser l’essai et noter les défauts, voyez [le cahier de recette](${L.recette}).`,
      ] },
      { heading: 'Douze situations : ce que fait l’application, ce que lit la personne', body: [
        `Pour chaque cas : l’action, puis la phrase affichée.`,
      ], list: [
        `**Un reflet sur le tampon.** La page est refusée, la zone est entourée. « Reflet ici. Inclinez un peu la feuille. »`,
        `**Un doigt sur le bord.** Le doigt est repéré, la page n’est pas recadrée dessus. « Un doigt cache le bord. Reprenez. »`,
        `**Un dos vide.** La réponse est gardée. « Feuille 1 : verso vide, noté. »`,
        `**Un contrat de 40 pages.** Chaque page est enregistrée aussitôt. « 31 pages gardées. Vous pouvez faire une pause. »`,
        `**Pas de réseau.** Le scan attend. « Gardé sur le téléphone. Il partira au retour du réseau. »`,
        `**Le téléphone est plein.** L’application prévient avant de commencer. « Place pour 6 pages environ. Envoyez d’abord les scans en attente. »`,
        `**Deux clients du même nom.** Les deux dossiers s’affichent avec la ville et le numéro. « Haddad, Sétif, 0187 ou Haddad, Alger, 0342 ? »`,
        `**Un papier plus grand que A4.** Le calcul montre des lettres trop petites. « Page trop grande pour une seule photo. Prenez deux moitiés. »`,
        `**Une carte brillante.** Le cadre change de taille. « Posez la carte sur un fond sombre, lumière de côté. »`,
        `**Une page oubliée, ajoutée plus tard.** Elle prend sa place, avec sa date. « Page 3 ajoutée le 9 décembre. Nouveau PDF créé. »`,
        `**Une photo de la galerie.** Elle passe les mêmes contrôles et porte son origine. « Image importée. Vérifiez la date et les bords. »`,
        `**L’agent change de téléphone.** Les scans en attente sont comptés avant. « 2 scans ne sont pas encore reçus. Envoyez-les avant de changer. »`,
      ], after: [
        `Un treizième cas : le client refuse que l’on photographie une pièce. L’agent note « refus du client », et la pièce reste dans la liste des manquantes.`,
      ] },
      { heading: 'Quatorze mots pour parler avec l’équipe technique', body: [
        `Une phrase pour chacun.`,
      ], list: [
        `**Points par pouce (dpi) :** le nombre de pixels qui couvrent 25,4 mm de papier.`,
        `**Correction de perspective :** transformer une page vue de biais en rectangle.`,
        `**Redressement (deskew) :** remettre des lignes penchées à l’horizontale.`,
        `**Binarisation :** passer une image en noir et blanc pur, sans gris.`,
        `**OCR :** la reconnaissance du texte dans une image.`,
        `**Couche de texte :** le texte reconnu, placé derrière l’image pour la recherche.`,
        `**Segmentation de page :** séparer colonnes, lignes et tableaux avant de lire.`,
        `**JPEG :** une image compressée, qui perd un peu de détail.`,
        `**PDF/A :** la famille de PDF pour la conservation longue.`,
        `**ML Kit :** les composants de Google pour les applications, dont un scanner de documents pour Android.`,
        `**VisionKit :** le composant d’Apple qui contient la caméra de documents.`,
        `**Version minimale d’Android :** le système le plus ancien sur lequel l’application s’installe.`,
        `**Envoi reprenable (resumable upload) :** un envoi qui continue après une coupure.`,
        `**Métadonnées :** les informations rangées avec le fichier, comme le dossier, la page et la date.`,
      ] },
      { heading: 'Les meilleures entreprises pour créer une application qui scanne des documents en Algérie', body: [
        `Cette page ne classe personne. Partez de listes avec leurs sources, gardez-en trois, et posez à chacune les mêmes questions.`,
      ], list: [
        `[Les entreprises de développement d’applications en Algérie, comparées](${L.topapp})`,
        `[Les entreprises de développement d’applications mobiles](${L.entapp})`,
        `[Les logiciels de gestion de documents en Algérie](${L.ged}), si un produit existant suffit`,
      ], after: [
        `Ces listes n’ont pas vérifié l’expérience de ces entreprises avec la prise de vue de documents. Six questions à poser à toutes, la nôtre comprise. **Demandez un écran ou un document, pas une promesse.**`,
      ], ordered: [
        `**« Que se passe-t-il quand le verso n’a pas été scanné ? »**`,
        `**« Où reste la photo sur le téléphone, et jusqu’à quand ? »**`,
        `**« Qui donne son nom au fichier ? »**`,
        `**« Que lit l’agent quand l’envoi s’arrête à la page 9 ? »**`,
        `**« Quel moteur lit nos papiers en arabe, et avec quel essai ? »**`,
        `**« Comment remplace-t-on une page, et où va l’ancienne ? »**`,
      ] },
      { heading: 'Symloop, et vos dossiers', body: [
        `Symloop est une société de logiciels à Alger et à Sétif, avec plus de 100 projets livrés. Elle construit des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA, y compris de l’IA privée sur les serveurs du client ou en Europe.`,
      ], list: [
        `**Un périmètre écrit avant de commencer.** Les douze phrases de cette page peuvent y entrer telles quelles.`,
        `**Une démonstration toutes les deux semaines.** Apportez-y une feuille imprimée des deux côtés et ne dites rien.`,
        `**Le code et les comptes au nom du client.** Pour toute autre règle, par exemple l’endroit où les scans sont gardés, faites-la écrire dans le périmètre.`,
        `**Une note de 5.0 sur Clutch,** à lire à la source.`,
      ], after: [
        `Venez avec un type de dossier, la liste de ses pièces et trois envois qui ont dû être refaits. Voyez [le développement de logiciels](${L.soft}) et [les applications mobiles](${L.mobile}), puis [écrivez-nous](${L.contact}).`,
      ] },
      { heading: 'Douze questions sur le scan de documents avec un téléphone', faq: [
        { q: 'Quelle application pour scanner des documents avec un téléphone ?', a: `Pour un besoin personnel, celles qui sont déjà là : l’app Notes sur iPhone scanne des documents, et Google Drive sur Android enregistre des scans en PDF dans lesquels on peut chercher. Une application à vous n’a de sens que si le scan doit entrer dans un dossier et être contrôlé.` },
        { q: 'Le scan peut-il aller directement dans notre logiciel ?', a: `Oui, si votre logiciel accepte des fichiers depuis l’extérieur ou si la fonction est construite dedans. Lancez le scan depuis le dossier : dans notre exemple construit, 11 questions du bureau sur 12 trouvent alors leur réponse tout de suite.` },
        { q: 'Est-ce que cela marche sur iPhone et sur Android ?', a: `Oui. Chaque système a son composant : VisionKit d’un côté, ML Kit de l’autre. Les contrôles, la liste des pièces et le rangement sont les vôtres et doivent être identiques des deux côtés. Testez le plus vieux téléphone de l’équipe.` },
        { q: 'Comment scanner plusieurs pages dans un seul PDF ?', a: `On ajoute les pages l’une après l’autre dans le même document, puis l’application crée un seul PDF. Vérifiez trois choses : l’ordre se corrige, une page oubliée s’insère à sa place, et chaque verso reçoit une réponse.` },
        { q: 'Quelle résolution faut-il ?', a: `300 points par pouce est le repère donné par Tesseract pour la lecture du texte. Avec une photo de 3024 sur 4032 pixels, une page A4 doit remplir environ 87 % de la hauteur. La netteté se contrôle à part.` },
        { q: 'Couleur ou noir et blanc ?', a: `La couleur pour les pages avec un tampon, un stylo de couleur ou un surligneur ; le gris pour les autres. Dans notre exemple, le noir et blanc ne laisse que 3 marques visibles sur 9.` },
        { q: 'Peut-on scanner sans internet ?', a: `Oui. La prise de vue, les contrôles et la liste des pièces peuvent rester dans le téléphone, et l’envoi part plus tard. Sur Android, faites la première utilisation avec du réseau, parce que le composant peut avoir un téléchargement à terminer.` },
        { q: 'L’application lit-elle l’arabe ?', a: `Scanner, oui : une image n’a pas de langue. Lire le texte demande un moteur qui connaît l’arabe. La page des langues de ML Kit ne le cite pas, lu le 31 décembre 2026 ; Tesseract le compte parmi ses langues. Faites l’essai avec trente de vos pages.` },
        { q: 'Un scan remplace-t-il l’original ?', a: `L’application ne le décide pas, et cette page non plus. Posez la question à l’avocat ou au notaire de votre entreprise, document par document. En attendant sa réponse, gardez le papier.` },
        { q: 'Les papiers restent-ils sur le téléphone ?', a: `Seulement le temps de l’envoi, si vous l’écrivez ainsi. Pas de copie dans la galerie, des fichiers chiffrés, et un effacement après la confirmation du serveur. Vérifiez-le en ouvrant le stockage après dix scans.` },
        { q: 'Le client peut-il scanner lui-même ?', a: `Oui, depuis votre espace client, avec les mêmes contrôles et des mots plus courants. S’il est sur un ordinateur, un code QR lui permet de continuer sur son téléphone, dans la même demande.` },
        { q: 'Par où commencer ?', a: `Reprenez vos vingt derniers envois. Notez pour chacun ce qui manquait : une page, un verso, la netteté, le nom du client. La raison la plus fréquente est votre premier contrôle.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'Le défaut existait déjà dimanche, quand la feuille était encore sur la table.' },
      { after: 7, text: 'La dernière application ne fait pas de meilleures photos. Elle déplace la découverte vers la table.' },
      { after: 12, text: 'Le noir et blanc est léger, mais il efface ce qui est pâle ou coloré, et l’écran n’en dit rien.' },
    ],
    cta: { eyebrow: 'Vos dossiers, vos agents, votre bureau', title: 'Combien d’envois reviennent incomplets chez vous ?', body: 'Envoyez-nous un type de dossier, la liste de ses pièces et trois envois qui ont dû être refaits, noms cachés. Symloop est une société de logiciels à Alger et à Sétif, avec plus de 100 projets livrés. Périmètre écrit avant de commencer, démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: L.archiver, kind: 'Classement', name: 'Archiver des documents : plan, noms et recherche' },
      { href: L.factures, kind: 'IA', name: 'Lire factures et bons de commande avec une IA' },
      { href: L.photos, kind: 'Photos', name: 'Les photos qui font foi : prise, envoi, accès' },
      { href: L.horsligne, kind: 'Terrain', name: 'Saisir sans réseau, envoyer plus tard' },
      { href: L.espace, kind: 'Espace client', name: 'Un espace où chacun ne voit que son dossier' },
      { href: L.ged, kind: 'Liste sourcée', name: 'Les logiciels de gestion de documents en Algérie' },
    ] },
  },
  en: {
    kind: 'Insurers, equipment leasing, notaries, transport, clinics, schools, contractors, founders · Algeria · 2027',
    title: 'Document scanner app in Algeria (2027): the PDF has gone, the back of the sheet is missing',
    dek: 'A phone makes a clean PDF in a few taps. A company needs something else: a file that is complete, readable and attached to the right case before the agent leaves the customer’s table. How to build this feature into your own app.',
    publishedAt: 'December 2026', readTime: '40 min read', author: 'Symloop', about: ['Document scanner app', 'Scan documents app', 'PDF scanner app', 'Scan a document with a phone', 'Document capture', 'Front and back of a sheet', 'Scan quality checks', 'Customer case'],
    intro: [
      `**Document scanner app: a phone is enough to make a clean PDF in a few taps; what a company expects from the app is that the file is complete, readable and attached to the right case before the person leaves the customer.** It is therefore built around four things: a well-framed capture, checks at the table, a light file that keeps what matters, and filing that nobody has to type by hand.`,
      `This page is for a company whose teams collect papers far from the office: an insurer, a bank, an equipment-leasing company, a notary’s office, an accounting firm, a carrier, a customs broker, a clinic, a school, a distributor, a building contractor, a property agency. It also serves anyone who wants to put this feature into an app or a client space. No coding knowledge is needed.`,
      `**Do you only want the PDF of one sheet?** Your phone already does it: [the Notes app](${L.notesen}) on an iPhone, or [Google Drive](${L.drive}) on Android. This page will not teach you anything more.`,
      `**The examples are constructed:** the leasing company, the agent, the six sheets, the 40 pages, the file of 12 pages and its 9 marks, the 600 scans, the 12 questions and the 24 files with a defect. They show a mechanism and measure no real app. What is real is the arithmetic of the A4 page and the information from the pages cited, read on 31 December 2026; those pages may change.`,
    ],
    sections: [
      { heading: 'Six sheets on a table, and a perfect PDF', body: [
        `The scene is constructed for the example. A company leases equipment to other companies. Its agent is sitting at a customer’s table with six sheets: the contract on two sheets, the appendix, the delivery slip, the certificate and the contact form. The second sheet of the contract is printed on both sides. That makes seven printed pages.`,
      ], preOrdered: [
        `**Sunday 6 December, at the table.** The agent scans with an app installed on the phone. Six photos, six straight pages. The PDF is sharp on the screen.`,
        `**One minute later.** The PDF leaves in a message. It is called “Scan 14”. The agent puts the sheets away, says thank you and leaves.`,
        `**Tuesday 8 December, at the office.** A colleague opens “Scan 14” and first tries to work out which customer it belongs to. Nothing says so.`,
        `**Ten minutes later.** The customer is found. The PDF has six pages, and the contract stops in the middle of a sentence: the back of the second sheet was not scanned. On the delivery slip, a white reflection hides the stamp.`,
        `**Wednesday 9 December.** The agent drives back.`,
      ], after: [
        `Nothing was broken. The app had been asked for a PDF, and it made a PDF. Nobody had asked it whether the file was complete.`,
        `**The defect was already there on Sunday, while the sheet was still on the table.** That was the only moment when it could be corrected in ten seconds. This whole page is about that moment.`,
      ] },
      { heading: 'The short version, in eight decisions', body: [
        `Each one is explained below.`,
      ], list: [
        `**Four separate acts:** see the page, correct it, check it, file it. Ready-made components take care of the first two.`,
        `**The check happens at the table,** not at the office.`,
        `**The back is a question,** asked for every sheet.`,
        `**The case says how many documents it expects.** The screen shows what is missing.`,
        `**The scan starts from the case.** Naming the file is the app’s job.`,
        `**Colour is kept where it says something.** Weight comes after.`,
        `**“Sent” and “received by the office”** are two different words.`,
        `**The phone does not keep customers’ papers.** It carries them.`,
      ], after: [
        `**What this page does not cover.** The filing plan and the names used across the company: [archiving documents](${L.archiver}). Reading amounts with AI: [reading invoices](${L.factures}). Photos as proof: [photos that can be relied on](${L.photos}). Books: [the digital library](${L.biblio}). Mail: [the mail desk](${L.courrier}). The office scanner: [the shared printer](${L.imprimante}). Employees’ receipts: [expense notes](${L.frais}). Signing: [electronic signature](${L.signature}).`,
      ] },
      { heading: 'Do you need to build one? Three honest cases', body: [
        `A document scanning app does not always have to be built. Only one of the three cases calls for development.`,
      ], preOrdered: [
        `**A personal need.** One sheet from time to time, for yourself. Notes or Google Drive meet this need.`,
        `**A small team and few cases.** A shared folder and a written naming rule may be enough. Start there, with [the archiving method](${L.archiver}), and count the incomplete files for a month.`,
        `**Your own feature.** It makes sense when the scan must enter a precise case, be checked before it is sent, and be seen only by certain people.`,
      ], after: [
        `The sign that you should move to the third case is not the number of scans. It is the number of times someone had to go back to a customer, call them again, or find out whose file it was.`,
      ] },
      { heading: 'See, correct, check, file', body: [
        `Scanning a document with a phone is four acts. Separating them keeps you from paying twice for one and forgetting another.`,
      ], list: [
        `**See the page.** The camera finds the four edges of the sheet and takes the picture.`,
        `**Correct it.** The page is straightened, cropped, cleared of a shadow.`,
        `**Check it.** Is it sharp? Whole? Is there a back? Is it the right document?`,
        `**File it.** Which case, which document, which page, and who may open it?`,
      ], after: [
        `In the scene, the first two acts succeeded. The other two did not exist. So the screen was perfect, and the file could not be used.`,
      ] },
      { heading: 'Two ready-made components, and what they leave to you', body: [
        `A developer does not have to rewrite the detection of a sheet of paper. Each system offers a component that your app calls.`,
      ], list: [
        `**On Android:** [the ML Kit document scanner](${L.mlkit}). Its page lists automatic capture, edge detection, rotation, cropping, filters, and the removal of shadows and stains. The processing happens on the device, and your app does not need to ask for permission to use the camera.`,
        `**Its conditions,** on [the page for Android](${L.mlkitand}): API level 21 or above and at least 1.7 GB of RAM, otherwise it returns the error “UNSUPPORTED”. Import from the gallery and the maximum number of pages can be set. It returns PDF and JPEG files.`,
        `**On iPhone and iPad:** [the VisionKit document camera](${L.vk}). It lets a person scan a document page by page and returns images, by page number, that your app can export to PDF.`,
      ], after: [
        `The page for Android also warns that users might have to wait for a download before the first use. **So do the first scan at the office, not at the customer’s,** and plan an ordinary camera screen for a phone the component refuses.`,
        `These components take care of the page. They do not know your trade. Three questions remain yours: is the file complete? Is it the right case? Who has the right to see it?`,
      ] },
      { heading: 'How far away should the phone be?', body: [
        `This arithmetic is real. An A4 page measures 210 mm by 297 mm. A 12-megapixel photo has 3024 by 4032 pixels. If the page fills the whole height, the result is 4032 / (297 / 25.4) = 344.8 dots per inch. The width would give 365.8, so the height decides. Move the slider to take the phone further away or closer. The scale gives the share of the height that is filled, in per cent. The drawing shows a photographer’s enlarger, which goes up as the page grows; a phone moves closer instead.`,
      ], visual: 'cadre', after: [
        `**Whole page in the frame:** 345 dots per inch, and 38 pixels of height for an 8-point letter. **At 70%:** 241 and 27. **At 40%:** 138 and 15. Same sheet, same phone: only the distance has changed.`,
        `There is a reference for the automatic reading of text. [The Tesseract documentation](${L.tess}), an open source text recognition engine, says it works best from 300 dots per inch. With this photo, the page must fill about 87% of the height: 300 divided by 344.8.`,
        `**An image that can be read on a phone is not yet readable on a printed page.** The screen is small and the eye compensates. Check at real size, at the office.`,
        `And resolution is not sharpness. A blurred photo has the same number of pixels as a sharp one. You need two checks, not one.`,
      ] },
      { heading: 'Help the hand before judging the photo', body: [
        `The person is standing, the customer is waiting, the sheet is folded. The screen must guide before it refuses.`,
      ], list: [
        `**An outline** follows the edges of the sheet. It changes shape when the page is large enough, and not only colour.`,
        `**One sentence at a time:** “Move closer.” “Hold still.” “One corner is hidden.”`,
        `**A dark background under a white sheet.** A cardboard folder carried in the bag will do, and the edges are easier to find.`,
        `**The sheet flat.** A fold makes a shadow, and the shadow hides a line.`,
        `**Light from the side.** A lamp directly overhead makes a reflection on a shiny stamp or a plastic sleeve. Take the sheet out of the sleeve.`,
        `**Automatic capture** once the image is steady, because touching the screen moves the phone. A button stays there for difficult cases.`,
      ], after: [
        `Count the sentences shown. If “move closer” comes back on every page, the outline is badly set, not the team.`,
      ] },
      { heading: 'Accepting or refusing a page', body: [
        `Here are 40 constructed pages, with their defects: 14 with none, 7 askew, 6 with a shadow, 6 blurred, 5 with a reflection and 2 with a corner folded over a line. Four apps receive the same photos. Choose what the app does before it accepts a page.`,
      ], visual: 'controle', after: [
        `**The photo kept as it is:** 14 good pages, 26 refused at the office two days later. **The page found and straightened:** 21 and 19. **Shadows removed as well:** 27 and 13.`,
        `**A blurred page or a reflection is refused at the table:** still 27 good from the first photo, 11 retaken at the table, 2 refused at the office. The count is 27 + 11 + 2 = 40.`,
        `**The last app does not take better photos. It moves the discovery to the table.** The 11 defects were there in all four cases. Only one of the four screens said so while the sheet was still within reach.`,
        `The last 2 pages are a reminder of the limit: a corner folded over a line gives an image that is sharp, straight and wrong. None of the checks in this example sees it.`,
        `Leave a way out. After two refusals, the person may keep the photo, and the page carries the note “difficult capture”. An app that blocks people sends them back to messaging.`,
      ] },
      { heading: 'The back: one question for every sheet', body: [
        `A sheet has two pages. An app that counts photos does not know that. So it has to ask, and the question fits on one line: “Is anything printed on the back?”`,
      ], list: [
        `**“Yes”.** The camera stays open, and the screen shows the sheet turned over.`,
        `**“No, the back is blank”.** The app records “blank back” for this sheet. That is an answer, with a name and a time. At the office, nobody wonders any more whether the page was forgotten.`,
        `**“For the whole bundle”.** A contract of twenty sheets printed on one side must not ask twenty questions. The person answers once, and may change the answer at sheet twelve.`,
      ], after: [
        `When the template is known, the app can do better. It knows that your contract has two sheets and three printed pages: it asks for the third.`,
        `In the scene, this question alone would have saved the journey for the contract. Not for the stamp: that depended on the check for reflections.`,
      ] },
      { heading: 'The list of expected documents', body: [
        `A scanner answers “what I photographed”. A case answers “what I need”. The difference is a list. The one in our example, constructed:`,
      ], list: [
        `**Contract:** 2 sheets, 3 pages. Received: 2 pages. **Page 3 is missing.**`,
        `**Equipment appendix:** 1 page. Received.`,
        `**Delivery slip:** 1 page. Received, to be retaken: reflection on the stamp.`,
        `**Customer’s certificate:** 1 page. Received.`,
        `**Contact form:** 1 page. Received.`,
      ], after: [
        `With this list, the agent reads “6 pages out of 7, 1 to retake” before standing up.`,
        `The list belongs to your trade and changes with the type of case. Someone at the office must be able to extend it without a new version of the app. Plan for “document not available today” as well, with a reason and a date: the customer may not have it to hand, and the agent must be able to leave with a case whose gap is written down.`,
        `This page does not say which documents your activity requires. Ask the person responsible for that in your company.`,
      ] },
      { heading: 'Bundles, staples and the forgotten page', body: [
        `A long document raises questions that a single sheet does not.`,
      ], list: [
        `**The staple.** Pages are photographed one turned page after another, and the fold makes a shadow near the edge. The outline must accept a sheet with one corner out of sight, and say so.`,
        `**The order.** Numbered thumbnails can be moved with a finger. The number printed on the page, when there is one, is used to verify.`,
        `**The page added later.** It goes into its place, not at the end. The document keeps a record: “page 12 added on 9 December”.`,
        `**Sheets of different sizes.** Each page keeps its own size. A narrow slip stretched to A4 becomes unreadable.`,
        `**Two documents in the same series.** A “new document” button separates them during the capture. At the office, a cut between two thumbnails must remain possible.`,
        `**Forty pages.** The app saves each page at once. A phone call at page 31 must not erase anything.`,
      ] },
      { heading: 'Cards, receipts, plans and embossed stamps', body: [
        `A white A4 page is the favourable case. Here are the others.`,
      ], list: [
        `**The small card.** It is shiny, and the outline confuses it with the table. A frame of its size, two sides one after the other, light from the side.`,
        `**The receipt.** Long, curled, printed in light grey. Keep it in grey, never in black and white, and allow two photos for the same receipt.`,
        `**The folded plan.** A single photo of a large sheet loses the small text: the arithmetic of the distance shows it. Plan several overlapping photos, or write “to be scanned at the office”.`,
        `**The embossed stamp,** with no ink. Light from a low angle brings out the shadow of the relief; light from the front erases it. Do not remove the shadows from this page.`,
        `**Carbon paper.** Pale and bluish. The page is kept in colour.`,
      ] },
      { heading: 'Colour, grey, black and white: what is lost', body: [
        `A file of 12 pages, constructed. Nine pages each carry a mark that matters: a blue stamp, initials in pen, a line in yellow highlighter, a pencil note, a red number, a very pale highlighter, a correction in green ink, a date stamp, a pale signature. Choose what the app keeps.`,
      ], visual: 'couleurs', after: [
        `**All in colour:** 10.8 MB, 9 marks out of 9. **All in grey:** 4.6 MB, 7 marks; both highlighters have disappeared. **All in black and white:** 0.7 MB, 3 marks. The text is sharp, and the pale signature is no longer there.`,
        `**Chosen page by page:** colour for 6 pages, grey for the others. 8.3 MB and 8 marks. The very pale highlighter is lost, because the app thought it saw a page without colour. A “keep in colour” button corrects this case by hand.`,
        `**Black and white is light, but it erases what is pale or coloured, and the screen says nothing about it.** So decide first what must stay visible, and then the weight.`,
        `Where does the weight come from? This arithmetic is real. An A4 page at 300 dots per inch has 2480 by 3508 pixels. Without compression, that is 26.1 MB in colour, 8.7 MB in grey and 1.1 MB in pure black and white. Compression does the rest, and its result depends on the page. Weigh ten of your own papers before you choose a limit.`,
      ] },
      { heading: 'PDF, JPEG, PDF/A: which one to ask for?', body: [
        `Three names come up in quotes. They do not serve the same purpose.`,
      ], list: [
        `**JPEG:** one image, one page. Useful for checking, correcting and replacing a single page. Compressed too much, it adds smudges around the letters.`,
        `**PDF:** several pages in one file, in order. This is what you send and what you open. A PDF scanner app makes this file from the images.`,
        `**PDF/A:** a family of ISO standards for long-term preservation, described by [the Library of Congress](${L.pdfa}). Encryption is not allowed in it, and the fonts must be embedded in the file.`,
      ], after: [
        `**Ask for PDF/A only if somebody needs it,** for example the person who keeps your archives. A PDF/A file does not encrypt itself: protection then comes from the place where it is stored.`,
        `Also keep the page images until the case is accepted. Making a PDF again from good images takes a moment; going the other way loses quality.`,
      ] },
      { heading: 'A picture of text is not text', body: [
        `A scan is a photo. To search for a word in it, you need a text layer, written by a recognition engine and placed behind the image.`,
      ], list: [
        `**In French:** both tools named here read the Latin script. Print and handwriting are two separate tests.`,
        `**In Arabic:** [the ML Kit language page](${L.mllang}) names the Chinese, Devanagari, Japanese, Korean and Latin scripts. It does not name Arabic, as read on 31 December 2026. An app for Algerian papers must therefore plan another engine.`,
        `**A possible engine:** Tesseract, whose [list of languages](${L.tesslang}) includes Arabic. Being in a list says nothing about the result on your papers.`,
        `**A straight page reads better.** The Tesseract documentation notes that the separation of lines gets significantly worse when a page is too skewed.`,
      ], after: [
        `**No accuracy can be promised before a test.** Take thirty of your pages, in Arabic, in French and mixed, write down by hand the twenty words the office looks for, and count the ones the engine finds.`,
        `Reading an amount or a date to fill in a field is another job, with checks of its own: see [reading invoices with AI](${L.factures}).`,
      ] },
      { heading: 'How is a scan found again?', body: [
        `Here are 600 constructed scans: 100 customers with 6 scans each, over 30 working days with 20 scans a day. The office asks 12 questions. When more than 30 files would have to be opened, the question counts as not answered. Choose what the file carries.`,
      ], visual: 'classement', after: [
        `**“Scan 14”:** no question answered at once, 4 after opening several files, 8 not answered. **The date only:** 2, 2 and 8. **A name typed by hand:** 2, 7 and 3. The name helps, but it gives neither the document nor the page, and “Belkacem” typed “Belkacim” cannot be found any more.`,
        `**The scan started from the case:** 11, 1 and 0. The agent opens case 0187, taps “contract”, and takes the photo. The customer, the type of document, the page number, the date and the author are added without typing anything.`,
        `**This is the real reason to put the scan into your own app instead of using a separate scanner: the case is already open.** A separate tool does not know your cases: finding the right name is left to the person scanning, standing in front of the customer.`,
        `One question stays slow even so: “where is the page with the pencil note?” Nothing the app has added mentions that note. The pages have to be opened.`,
        `Write down once what the app adds to the file: case number, type of document, page, date. The readable name is made from these fields. For the rules of the whole company, see [archiving](${L.archiver}).`,
      ] },
      { heading: 'Five checks before “Send”', body: [
        `Twenty-four constructed files, each with one defect. Tick the checks that the app makes before sending. Only one is ticked at the start: the number of pages.`,
      ], visual: 'envoi', after: [
        `**The number of pages alone:** 5 defects stopped at the table, 19 discovered at the office. **With the back asked for:** 11 and 13. **All five checks:** 21 and 3.`,
      ], ordered: [
        `**The number of pages:** 5 files with a sheet missing.`,
        `**The back asked for:** 6 files where a printed back was forgotten.`,
        `**Sharpness:** 4 files with a blurred page.`,
        `**The cut edge or the finger:** 3 files.`,
        `**The right case confirmed on screen:** 3 files attached to the wrong customer. The customer’s name is shown in large letters, with the town, and the person confirms.`,
      ] },
      { heading: 'What none of these checks sees', body: [
        `In the example, 3 files pass all five checks and are still wrong. Two contain an old version of the contract, complete, sharp and signed. The third has a wrong date in the contract itself.`,
        `**A check verifies the image, not the content.** For the version of the contract, a mark printed at the bottom of the page, such as a code the camera can read, would let the app compare. For the date, you need a person.`,
        `Write these limits on the office screen: “checked: pages, back, sharpness, edges, case. To be read: the content.” Whoever opens the case then knows what is left to do.`,
      ] },
      { heading: 'Offline: “sent” is not “received”', body: [
        `A basement, a depot, a road: there may be no signal at the customer’s table. The scan and the checks must work all the same.`,
      ], list: [
        `**The scan waits, encrypted,** inside the app. It leaves by itself when the network is back.`,
        `**Four statuses, not one:** “kept on the phone”, “sending”, “received by the office”, “accepted”.`,
        `**“Received” comes from the server.** The phone does not award it to itself.`,
        `**An interrupted upload resumes where it stopped.** At page 9 of 12, the first eight are not sent again.`,
        `**The same file received twice** does not make two documents.`,
        `**The list of documents is on the phone.** Without it, the agent does not know what is missing.`,
      ], after: [
        `The full working of this queue is described in [the offline app](${L.horsligne}).`,
      ] },
      { heading: 'A customer’s papers on a phone', body: [
        `The photo gallery is the wrong place. It can be copied to other services, it opens when the phone is lent to someone, and nothing in it sets the date when a paper disappears. So the scan stays inside the app.`,
      ], list: [
        `**Nothing in the gallery,** neither the original image nor the PDF.`,
        `**Temporary files too.** Each correction can leave a copy. Ask for the list of them, and for the moment when each one disappears.`,
        `**A written deletion rule:** for example, the scan leaves the phone once the server has confirmed that it arrived. The screen says so.`,
        `**A thumbnail without detail** in the list of open apps, and no page in a notification.`,
        `**Who opens what at the office.** The right follows the case, not the rank.`,
        `**A log of each opening:** who, when, which document. The log does not contain the document.`,
        `**A lost phone.** Access is cut from the office. What had not yet been sent is either lost or encrypted: write down which.`,
      ], after: [
        `**The phone must not become a second archive.** Ask to see the app’s storage after ten scans have been sent.`,
        `This page gives no legal advice. For the rules that apply to these papers, ask the person who advises your company.`,
      ] },
      { heading: 'Replace a page without losing the previous one', body: [
        `A page can be corrected. Its history is kept.`,
      ], preOrdered: [
        `**The office refuses page 3,** with a reason.`,
        `**The agent scans another one.** It takes the place of the old one in the document.`,
        `**The old one can still be viewed,** marked “replaced”, with the name and the time.`,
        `**The PDF is made again.** It carries a new version. The one from the day before is not changed without a word.`,
      ], after: [
        `Decide too who may delete a document, and for how long a deleted document can be recovered. “Nobody, except on a written request” is one possible rule.`,
        `**The paper remains the original.** The app never says that a scan replaces it. That is a question for the company’s lawyer or notary, and the screen must not answer for them.`,
      ] },
      { heading: 'At the office: accept in one click, refuse with a reason', body: [
        `The person at the office gets a list, not an inbox.`,
      ], list: [
        `**One line per file:** customer, document, pages received out of expected, agent, time of arrival.`,
        `**The pages next to the list of documents,** in order, at a size that can be read.`,
        `**“Accept”:** one click, a date, a name.`,
        `**“Refuse”:** one page and one reason chosen from a short list: reflection, blur, cut edge, missing page, wrong document, wrong case, other.`,
        `**The refusal goes back to the agent** with the page shown: “Contract, page 3: reflection on the signature.”`,
        `**The reasons are counted.** A reflection that comes back every week from three agents is solved with an instruction or a check, not with three messages.`,
      ], after: [
        `Set a time for reading. A defect read the same day, while the agent is still in town, is better than a defect read on Tuesday.`,
      ] },
      { heading: 'When the customer does the scanning', body: [
        `The same check can work in your client space, with other words. The customer does this once a year and knows neither your abbreviations nor your numbers.`,
      ], list: [
        `**A precise request:** “We are missing the back of the second sheet of the contract.” Not “non-compliant document”.`,
        `**A picture of what is expected,** showing the right side.`,
        `**The same checks,** with the same short sentences.`,
        `**A computer without a camera:** the page shows a QR code or sends a link, and the rest happens on the phone, in the same case.`,
        `**A file that is already prepared** is accepted too. It goes through the checks that are possible: number of pages, size, readability.`,
        `**A receipt at the end:** what has arrived, what is missing, whom to write to.`,
      ], after: [
        `The link opens one request only, for a limited time. For accounts and rights, see [the client space](${L.espace}).`,
      ] },
      { heading: 'A capture sheet, filled in', body: [
        `Here is the contract from the scene, scanned again on Wednesday 9 December, this time with an app that asks the questions of this page. The capture sheet is constructed.`,
      ], list: [
        `**Case:** 0187, customer Haddad. **Document:** contract, 1 of 5.`,
        `**Expected:** 2 sheets, 3 pages. **Received:** 3 pages.`,
        `**Back:** sheet 1, “blank”, confirmed; sheet 2, “printed”, scanned.`,
        `**Mode:** pages 1 and 2 in grey, page 3 in colour, because of the stamp.`,
        `**Weight:** 0.4 + 0.4 + 1.1 = 1.9 MB.`,
        `**Dots per inch:** 310, the page fills 90% of the height.`,
        `**Retaken at the table:** page 3, once, reason “reflection”.`,
        `**Case confirmed on screen:** yes, by the agent.`,
        `**Sent:** 9 December 2026 at 14:05. **Received by the server:** 14:06.`,
        `**Accepted by:** Samira, office, on 10 December 2026 at 09:10.`,
        `**Version of the document:** 1. **Deleted from the phone:** 9 December 2026 at 14:06.`,
      ], after: [
        `The line “retaken at the table” is the one that counts. With the previous screen, that reflection would have been discovered two days later.`,
      ] },
      { heading: 'The same capture sheet, empty, ready to copy', body: [
        `Copy these lines. Fill them in by hand for ten documents before you talk about an app: you will see which ones are missing in your company.`,
      ], list: [
        `**Case, customer:** [ ]`,
        `**Document, place in the list:** [ ]`,
        `**Sheets and pages expected, pages received:** [ ]`,
        `**Back, sheet by sheet:** [blank; printed and scanned]`,
        `**Mode of each page:** [colour; grey; black and white]`,
        `**Weight:** [ ]`,
        `**Dots per inch, share of the height filled:** [ ]`,
        `**Pages retaken at the table, reason:** [ ]`,
        `**Case confirmed by:** [ ]`,
        `**Kept, sent, received by the server:** [three times]`,
        `**Accepted or refused by, reason:** [ ]`,
        `**Version; deleted from the phone on:** [ ]`,
      ] },
      { heading: 'Where AI helps, and where it stops', body: [
        `It suggests and it points out. A person decides.`,
      ], list: [
        `**Suggest the type of document:** “This looks like a delivery slip.” The person confirms.`,
        `**Point out an empty signature area,** or a stamp that is expected and absent.`,
        `**Suggest the case** from a number read on the page, without ever filing alone.`,
        `**Spot two documents in one series** and suggest a cut.`,
      ], after: [
        `**It does not decide that a document is valid or authentic.** It can say that a signature seems to be present, not that it is the right one.`,
        `**It redraws nothing.** An image AI can “repair” a photo by inventing the missing parts. On a document, rule this out: an app must never show a word that the paper does not show. Straightening, lightening and cropping are enough, and the original image stays available until acceptance.`,
        `Measure each suggestion with your own papers. To keep those papers from going elsewhere, a [private AI](${L.ai}) can run on your servers.`,
      ] },
      { heading: 'One busy hand, two languages', body: [
        `The other hand is holding the sheet. The screen is designed for one thumb.`,
      ], list: [
        `**A large button at the bottom,** with the answers “yes” and “no” far enough apart.`,
        `**A short vibration** when the page is accepted, a different one when it is refused.`,
        `**Arabic and French** can be switched offline. The reasons for refusal exist in both languages, with the same number, so that they are counted together.`,
        `**The direction of reading.** In Arabic, the thumbnails run from right to left. The order of the pages in the PDF follows the document.`,
        `**A shape with every colour.** A refused page carries a word and a sign.`,
      ], after: [
        `See [the app in Arabic and French](${L.langues}) for right-to-left screens, and [the Android app](${L.android}) for entry-level phones.`,
      ] },
      { heading: 'The first version: one case, five documents, three agents', body: [
        `A narrow first version quickly shows what is missing.`,
      ], preOrdered: [
        `**One type of case only,** the one that comes back incomplete the most.`,
        `**Five documents** in the list, with their number of pages.`,
        `**Three agents,** one of them with the oldest phone.`,
        `**One person at the office** who accepts or refuses every day.`,
        `**The five checks,** with the “difficult capture” way out.`,
        `**Offline work,** from the start: adding it later means going back over everything.`,
      ], after: [
        `These can wait: searching inside the text, the AI suggestions, scanning by the customer, the other types of case.`,
      ] },
      { heading: 'Nine mistakes to look for in a demonstration', body: [
        `Bring your own sheets. Ask to see each case.`,
      ], list: [
        `**A single white sheet,** on a dark table, near a window.`,
        `**No question about the back.**`,
        `**A file name to type.**`,
        `**“Sent”** shown in airplane mode.`,
        `**Pages visible in the gallery** after the demonstration.`,
        `**Black and white imposed,** without showing what it erases.`,
        `**A refusal without a reason,** or a reason the agent cannot act on.`,
        `**A replaced page** whose previous image has gone.`,
        `**A promise to read Arabic** without a test on your papers.`,
      ] },
      { heading: 'The first month: five things to count', body: [
        `No gain is claimed here. Write down today’s figures before you start, or you will have nothing to compare with.`,
      ], list: [
        `**Files accepted the first time** by the office.`,
        `**Pages retaken at the table,** by reason.`,
        `**Refusals by the office,** by reason and by type of document.`,
        `**The time between the table and acceptance,** in hours.`,
        `**Files without a case.** The right number is zero.`,
      ], after: [
        `Retakes at the table going up while refusals at the office go down: that is the effect you want. If both go up, the check is refusing good pages.`,
      ] },
      { heading: 'Twelve sentences for the specification', body: [
        `Each one can be verified. For the structure of the document, see [the specification](${L.cahier}).`,
      ], preOrdered: [
        `A scan starts from an open case; no scan exists without a case, or it appears in a list “to be attached”.`,
        `For each sheet, the app records an answer about the back: scanned or blank.`,
        `The screen shows the documents expected, received and missing before sending.`,
        `A page that is blurred, cut or has a reflection is reported on the phone, with the reason, before sending.`,
        `After two attempts, the person may keep the page, and the page carries the note “difficult capture”.`,
        `The number of dots per inch is calculated and kept for each page.`,
        `Colour, grey or black and white is set by type of document, and by hand for a page.`,
        `Offline, the scan and the checks work; an interrupted upload resumes without resending the pages already received.`,
        `The word “received” is shown only after confirmation from the server.`,
        `No image appears in the gallery, and temporary copies are deleted at a moment set in writing.`,
        `Replacing a page keeps the previous one, the author and the time.`,
        `The app adds, completes and redraws no word, and declares no document valid.`,
      ] },
      { heading: 'Test it on your most difficult papers before you accept it', body: [
        `No technical knowledge is needed. You need a folder of twenty sheets and the oldest phone in the team.`,
      ], list: [
        `**Choose real sheets, then hide the names,** or make similar ones: creased, stained, shiny, folded, pale, stapled.`,
        `**Slip in four printed backs,** without saying so.`,
        `**Slip in a sheet from another case.**`,
        `**Switch to airplane mode** halfway through, then back.`,
        `**Close the app** at page 9 of a long document. Open it again.`,
        `**Print three received pages** at real size and read the small lines.`,
        `**Open the phone’s gallery.** It must show nothing.`,
        `**Count:** backs found, pages rightly refused, pages wrongly refused, defects discovered only at the office.`,
      ], after: [
        `To organise the test and record the defects, see [the acceptance test](${L.recette}).`,
      ] },
      { heading: 'Twelve situations: what the app does, what the person reads', body: [
        `For each case: the action, then the sentence shown.`,
      ], list: [
        `**A reflection on the stamp.** The page is refused, the area is circled. “Reflection here. Tilt the sheet a little.”`,
        `**A finger on the edge.** The finger is spotted, and the page is not cropped over it. “A finger hides the edge. Please retake.”`,
        `**A blank back.** The answer is kept. “Sheet 1: blank back, recorded.”`,
        `**A 40-page contract.** Each page is saved at once. “31 pages kept. You can take a break.”`,
        `**No network.** The scan waits. “Kept on the phone. It will leave when the network is back.”`,
        `**The phone is full.** The app warns before starting. “Room for about 6 pages. Send the waiting scans first.”`,
        `**Two customers with the same name.** Both cases are shown with the town and the number. “Haddad, Sétif, 0187 or Haddad, Algiers, 0342?”`,
        `**A paper larger than A4.** The arithmetic shows letters that are too small. “Page too large for a single photo. Take two halves.”`,
        `**A glossy card.** The frame changes size. “Put the card on a dark background, light from the side.”`,
        `**A forgotten page, added later.** It takes its place, with its date. “Page 3 added on 9 December. New PDF created.”`,
        `**A photo from the gallery.** It goes through the same checks and carries its origin. “Imported image. Check the date and the edges.”`,
        `**The agent changes phone.** The waiting scans are counted first. “2 scans have not been received yet. Send them before you change.”`,
      ], after: [
        `A thirteenth case: the customer refuses to have a document photographed. The agent records “refused by the customer”, and the document stays in the list of missing ones.`,
      ] },
      { heading: 'Fourteen words for talking with the technical team', body: [
        `One sentence for each.`,
      ], list: [
        `**Dots per inch (dpi):** the number of pixels that cover 25.4 mm of paper.`,
        `**Perspective correction:** turning a page seen at an angle into a rectangle.`,
        `**Deskew:** bringing slanted lines back to horizontal.`,
        `**Binarisation:** turning an image into pure black and white, without grey.`,
        `**OCR:** the recognition of text in an image.`,
        `**Text layer:** the recognised text, placed behind the image for searching.`,
        `**Page segmentation:** separating columns, lines and tables before reading.`,
        `**JPEG:** a compressed image, which loses a little detail.`,
        `**PDF/A:** the family of PDF standards for long-term preservation.`,
        `**ML Kit:** Google’s components for apps, including a document scanner for Android.`,
        `**VisionKit:** Apple’s component that contains the document camera.`,
        `**Minimum Android version:** the oldest system on which the app can be installed.`,
        `**Resumable upload:** an upload that continues after an interruption.`,
        `**Metadata:** the information stored with the file, such as the case, the page and the date.`,
      ] },
      { heading: 'The best companies to create an app that scans documents in Algeria', body: [
        `This page ranks nobody. Start from lists with their sources, keep three companies, and ask each one the same questions.`,
      ], list: [
        `[App development companies in Algeria, compared](${L.topapp})`,
        `[Mobile app development companies](${L.entapp})`,
        `[Document management software in Algeria](${L.ged}), if an existing product is enough`,
      ], after: [
        `These lists did not check these companies’ experience with document capture. Six questions to ask all of them, ours included. **Ask for a screen or a document, not a promise.**`,
      ], ordered: [
        `**“What happens when the back has not been scanned?”**`,
        `**“Where does the photo stay on the phone, and until when?”**`,
        `**“Who gives the file its name?”**`,
        `**“What does the agent read when the upload stops at page 9?”**`,
        `**“Which engine reads our papers in Arabic, and with what test?”**`,
        `**“How is a page replaced, and where does the previous one go?”**`,
      ] },
      { heading: 'Symloop, and your cases', body: [
        `Symloop is a software company in Algiers and Sétif, with more than 100 projects delivered. It builds custom software, iOS and Android apps, web platforms, SaaS and AI systems, including private AI on the client’s servers or in Europe.`,
      ], list: [
        `**A written scope before starting.** The twelve sentences on this page can go into it as they are.`,
        `**A demonstration every two weeks.** Bring a sheet printed on both sides and say nothing.`,
        `**The code and the accounts in the client’s name.** For any other rule, such as where the scans are kept, have it written in the scope.`,
        `**A rating of 5.0 on Clutch,** which you can check there.`,
      ], after: [
        `Come with one type of case, the list of its documents and three files that had to be done again. See [software development](${L.soft}) and [mobile apps](${L.mobile}), then [write to us](${L.contact}).`,
      ] },
      { heading: 'Twelve questions about scanning documents with a phone', faq: [
        { q: 'Which app scans documents with a phone?', a: `For a personal need, the ones that are already there: the Notes app on an iPhone scans documents, and Google Drive on Android saves scans as PDFs that can be searched. A scan documents app of your own makes sense only if the scan must enter a case and be checked.` },
        { q: 'Can the scan go straight into our software?', a: `Yes, if your software accepts files from outside or if the feature is built into it. Start the scan from the case: in our constructed example, 11 of the office’s 12 questions are then answered at once.` },
        { q: 'Does it work on iPhone and on Android?', a: `Yes. Each system has its own component: VisionKit on one side, ML Kit on the other. The checks, the list of documents and the filing are yours and must be identical on both. Test the oldest phone in the team.` },
        { q: 'How do I scan several pages into one PDF?', a: `You add the pages one after another to the same document, then the app creates a single PDF. Check three things: the order can be corrected, a forgotten page goes into its place, and every back gets an answer.` },
        { q: 'Which resolution is needed?', a: `300 dots per inch is the reference given by Tesseract for reading text. With a photo of 3024 by 4032 pixels, an A4 page must fill about 87% of the height. Sharpness is checked separately.` },
        { q: 'Colour or black and white?', a: `Colour for pages with a stamp, a coloured pen or a highlighter; grey for the others. In our example, black and white leaves only 3 marks visible out of 9.` },
        { q: 'Can we scan offline?', a: `Yes. The capture, the checks and the list of documents can stay on the phone, and the file leaves later. On Android, do the first use with a network, because the component may have a download to finish.` },
        { q: 'Does the app read Arabic?', a: `Scanning, yes: an image has no language. Reading the text needs an engine that knows Arabic. The ML Kit language page does not name it, as read on 31 December 2026; Tesseract counts it among its languages. Run the test with thirty of your pages.` },
        { q: 'Does a scan replace the original?', a: `The app does not decide that, and neither does this page. Ask your company’s lawyer or notary, document by document. Until you have the answer, keep the paper.` },
        { q: 'Do the papers stay on the phone?', a: `Only until the upload is confirmed, if you write it that way. No copy in the gallery, encrypted files, and deletion after confirmation from the server. Verify it by opening the storage after ten scans.` },
        { q: 'Can the customer do the scanning?', a: `Yes, from your client space, with the same checks and more everyday words. On a computer, a QR code lets the customer continue on a phone, in the same request.` },
        { q: 'Where do we begin?', a: `Take your last twenty files. For each one, write down what was missing: a page, a back, sharpness, the customer’s name. The reason that comes up the most is your first check.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'The defect was already there on Sunday, while the sheet was still on the table.' },
      { after: 7, text: 'The last app does not take better photos. It moves the discovery to the table.' },
      { after: 12, text: 'Black and white is light, but it erases what is pale or coloured, and the screen says nothing about it.' },
    ],
    cta: { eyebrow: 'Your cases, your agents, your office', title: 'How many files come back incomplete in your company?', body: 'Send us one type of case, the list of its documents and three files that had to be done again, with the names hidden. Symloop is a software company in Algiers and Sétif, with more than 100 projects delivered. Written scope before starting, a demonstration every two weeks, code and accounts in your name.' },
    related: { label: 'Also read', items: [
      { href: L.archiver, kind: 'Filing', name: 'Archiving documents: plan, names and search' },
      { href: L.factures, kind: 'AI', name: 'Reading invoices and purchase orders with AI' },
      { href: L.photos, kind: 'Photos', name: 'Photos that can be relied on: capture, sending, access' },
      { href: L.horsligne, kind: 'Field work', name: 'Enter data offline, send it later' },
      { href: L.espace, kind: 'Client space', name: 'A space where people see only their own case' },
      { href: L.ged, kind: 'Sourced list', name: 'Document management software in Algeria' },
    ] },
  },
  ar: {
    kind: 'تأمين، تأجير معدات، موثّقون، نقل، عيادات، مدارس، أشغال، أصحاب مشاريع · الجزائر · 2027',
    title: 'تطبيق سكانير الوثائق في الجزائر (2027): وصل ملف PDF وظهر الورقة ناقص',
    dek: 'الهاتف يصنع ملف PDF نظيفاً في بضع لمسات. أما الشركة فتحتاج إلى شيء آخر: أن تكون الوثائق كاملة ومقروءة ومرتبطة بملف الزبون الصحيح قبل أن يغادر المندوب طاولة الزبون. كيف تبني هذه الوظيفة داخل تطبيقك.',
    publishedAt: 'ديسمبر 2026', readTime: '40 دقيقة قراءة', author: 'Symloop', about: ['تطبيق سكانير الوثائق', 'تطبيق تصوير المستندات', 'تصوير وثيقة بالهاتف', 'تحويل الورق إلى ملف PDF', 'وجه الورقة وظهرها', 'فحص الصفحات المصوّرة', 'ملف الزبون', 'التعرف على النص العربي'],
    intro: [
      `**تطبيق سكانير الوثائق: يكفي الهاتف لصنع ملف PDF نظيف في بضع لمسات؛ أما ما تنتظره الشركة من التطبيق فهو أن تكون الوثائق كاملة ومقروءة ومرتبطة بملف الزبون الصحيح قبل أن يغادر الشخص مكان الزبون.** لذلك يُبنى حول أربعة أشياء: صورة مؤطّرة جيداً، وفحوص تجري في المكان، وملف PDF خفيف يحتفظ بما يهم، وترتيب لا يكتبه أحد بيده.`,
      `هذه الصفحة موجّهة إلى شركة تجمع فرقها الأوراق بعيداً عن المكتب: شركة تأمين، أو بنك، أو شركة تأجير معدات، أو مكتب موثّق، أو مكتب محاسبة، أو ناقل، أو وكيل عبور، أو عيادة، أو مدرسة، أو موزّع، أو شركة أشغال، أو وكالة عقارية. وتفيد أيضاً كل من يريد وضع هذه الوظيفة في تطبيقه أو في فضاء زبائنه. لا تحتاج إلى أي معرفة بالبرمجة.`,
      `**هل تريد ملف PDF لورقة واحدة فقط؟** هاتفك يفعل ذلك الآن: [تطبيق الملاحظات](${L.notesen}) على iPhone، أو [Google Drive](${L.drive}) على Android. لن تضيف لك هذه الصفحة شيئاً.`,
      `**الأمثلة مركّبة:** شركة التأجير، والمندوب، والأوراق الست، والصفحات الأربعون، وملف PDF المكوّن من 12 صفحة وعلاماته التسع، والوثائق الـ600 المصوّرة، والأسئلة الاثنا عشر، والعيوب الأربعة والعشرون. إنها تُظهر آلية ولا تقيس أي تطبيق حقيقي. أما الحقيقي فهو حساب صفحة A4 ومعلومات الصفحات المذكورة، وقد قُرئت في 31 ديسمبر 2026 وقد تتغير.`,
    ],
    sections: [
      { heading: 'ست أوراق على طاولة، وملف PDF بلا عيب ظاهر', body: [
        `المشهد مركّب من أجل المثال. شركة تؤجّر معدات لشركات أخرى. يجلس مندوبها إلى طاولة زبون ومعه ست أوراق: العقد في ورقتين، والملحق، ووصل التسليم، والشهادة، وبطاقة الاتصال. الورقة الثانية من العقد مطبوعة على الوجهين. المجموع إذن سبع صفحات مطبوعة.`,
      ], preOrdered: [
        `**الأحد 6 ديسمبر، على الطاولة.** يصوّر المندوب الأوراق بتطبيق مثبّت على هاتفه. ست صور، وست صفحات مستقيمة. ملف PDF واضح على الشاشة.`,
        `**بعد دقيقة.** يُرسل ملف PDF في رسالة. اسمه «Scan 14». يجمع المندوب الأوراق ويشكر الزبون وينصرف.`,
        `**الثلاثاء 8 ديسمبر، في المكتب.** تفتح زميلة «Scan 14» وتبحث أولاً عن الزبون الذي يخصه. لا شيء يدل عليه.`,
        `**بعد عشر دقائق.** عُرف الزبون. في ملف PDF ست صفحات، والعقد يتوقف في وسط جملة: ظهر الورقة الثانية لم يُصوَّر. وعلى وصل التسليم انعكاس أبيض يخفي الختم.`,
        `**الأربعاء 9 ديسمبر.** يعود المندوب إلى الطريق.`,
      ], after: [
        `لم يكن هناك أي عطل. طُلب من التطبيق ملف PDF فصنع ملف PDF. ولم يسأله أحد هل الوثائق كاملة.`,
        `**كان العيب موجوداً منذ الأحد، حين كانت الورقة ما زالت على الطاولة.** كانت تلك هي اللحظة الوحيدة التي يُصحَّح فيها في عشر ثوانٍ. وهذه الصفحة كلها عن تلك اللحظة.`,
      ] },
      { heading: 'الجواب القصير، في ثمانية قرارات', body: [
        `كل قرار مشروح في ما يلي.`,
      ], list: [
        `**أربعة أفعال منفصلة:** رؤية الصفحة، وتصحيحها، وفحصها، وترتيبها. مكوّنات جاهزة تتكفل بالفعلين الأولين.`,
        `**الفحص يجري على طاولة الزبون،** لا في المكتب.`,
        `**الظهر سؤال،** يُطرح مع كل ورقة.`,
        `**ملف الزبون يقول كم وثيقة ينتظر.** والشاشة تُظهر ما ينقص.`,
        `**التصوير يبدأ من ملف الزبون.** تسمية ملف PDF من عمل التطبيق.`,
        `**تُحفظ الألوان حيث تقول شيئاً.** ثم يأتي الحجم.`,
        `**«أُرسل» و«وصل إلى المكتب»** كلمتان مختلفتان.`,
        `**الهاتف لا يحتفظ بأوراق الزبائن.** إنه ينقلها.`,
      ], after: [
        `**ما لا تعالجه هذه الصفحة.** خطة الترتيب والأسماء في الشركة كلها: [أرشفة الوثائق](${L.archiver}). قراءة المبالغ بالذكاء الاصطناعي: [قراءة الفواتير](${L.factures}). الصورة كدليل: [الصور التي يُعتدّ بها](${L.photos}). الكتب: [المكتبة الرقمية](${L.biblio}). البريد: [مكتب البريد الوارد والصادر](${L.courrier}). سكانير المكتب: [الطابعة المشتركة](${L.imprimante}). وصولات الموظفين: [مصاريف المهمات](${L.frais}). التوقيع: [التوقيع الإلكتروني](${L.signature}).`,
      ] },
      { heading: 'هل يجب أن تبنيه؟ ثلاث حالات بصراحة', body: [
        `لا يحتاج تطبيق تصوير المستندات دائماً إلى بناء. حالة واحدة من الثلاث تتطلب تطويراً.`,
      ], preOrdered: [
        `**حاجة شخصية.** ورقة من حين إلى آخر، لنفسك. تطبيق الملاحظات أو Google Drive يلبّي هذه الحاجة.`,
        `**فريق صغير وملفات زبائن قليلة.** قد يكفي مجلد مشترك وقاعدة تسمية مكتوبة. ابدأ من هنا، مع [طريقة الأرشفة](${L.archiver})، واحسب خلال شهر عدد المرات التي وصلت فيها الوثائق ناقصة.`,
        `**وظيفتك أنت.** تصبح مبرَّرة حين يجب أن تدخل الوثيقة في ملف زبون محدد، وأن تُفحص قبل الإرسال، وألا يراها إلا أشخاص معيّنون.`,
      ], after: [
        `علامة الانتقال إلى الحالة الثالثة ليست عدد الوثائق المصوّرة. إنها عدد المرات التي اضطر فيها شخص إلى العودة إلى زبون، أو إلى الاتصال به من جديد، أو إلى البحث عن صاحب ملف PDF.`,
      ] },
      { heading: 'رؤية، ثم تصحيح، ثم فحص، ثم ترتيب', body: [
        `تصوير وثيقة بالهاتف أربعة أفعال. الفصل بينها يجنّبك دفع ثمن فعل مرتين ونسيان آخر.`,
      ], list: [
        `**رؤية الصفحة.** تجد آلة التصوير حواف الورقة الأربع وتلتقط الصورة.`,
        `**تصحيحها.** تُقوَّم الصفحة وتُقصّ ويُزال عنها الظل.`,
        `**فحصها.** هل هي واضحة؟ كاملة؟ هل لها ظهر؟ هل هي الوثيقة المطلوبة؟`,
        `**ترتيبها.** أي ملف زبون، وأي وثيقة، وأي صفحة، ومن يحق له فتحها؟`,
      ], after: [
        `في المشهد نجح الفعلان الأولان. أما الآخران فلم يكونا موجودين. لذلك كانت الشاشة بلا عيب، وكان ملف PDF غير صالح للاستعمال.`,
      ] },
      { heading: 'مكوّنان جاهزان، وما يتركانه لك', body: [
        `لا يحتاج المطوّر إلى كتابة التعرف على حواف الورقة من جديد. كل نظام يوفّر مكوّناً يستدعيه تطبيقك.`,
      ], list: [
        `**على Android:** [ماسح الوثائق في ML Kit](${L.mlkit}). تذكر صفحته الالتقاط التلقائي، واكتشاف الحواف، والتدوير، والقص، والمرشّحات، وإزالة الظلال والبقع. تجري المعالجة على الجهاز، ولا يحتاج تطبيقك إلى طلب إذن استعمال آلة التصوير.`,
        `**شروطه،** في [الصفحة الخاصة بنظام Android](${L.mlkitand}): مستوى API 21 أو أعلى، وذاكرة عشوائية لا تقل عن 1.7 غيغابايت، وإلا أعاد الخطأ «UNSUPPORTED». يمكن ضبط الاستيراد من معرض الصور والعدد الأقصى للصفحات. ويعيد ملفات PDF وصور JPEG.`,
        `**على iPhone وiPad:** [آلة تصوير الوثائق في VisionKit](${L.vk}). تتيح تصوير وثيقة صفحة بصفحة، وتعيد صوراً حسب رقم الصفحة، يستطيع تطبيقك أن يصدّرها إلى ملف PDF.`,
      ], after: [
        `وتنبّه الصفحة الخاصة بنظام Android إلى أن المستعمل قد ينتظر تنزيلاً قبل أول استعمال. **لذلك صوّر أول وثيقة في المكتب، لا عند الزبون،** وجهّز شاشة تصوير عادية لهاتف يرفضه المكوّن.`,
        `هذان المكوّنان يتكفلان بالصفحة، ولا يعرفان مهنتك. تبقى ثلاثة أسئلة لك: هل الوثائق كاملة؟ هل هذا ملف الزبون الصحيح؟ من يحق له أن يراها؟`,
      ] },
      { heading: 'على أي مسافة نمسك الهاتف؟', body: [
        `هذا الحساب حقيقي. عرض صفحة A4 هو 210 مليمترات وارتفاعها 297 مليمتراً. وصورة من 12 ميغابكسل عرضها 3024 بكسل وارتفاعها 4032 بكسل. إذا ملأت الصفحة الارتفاع كله، قسمنا 4032 على ارتفاع الصفحة بالبوصة، أي 297 مقسومة على 25.4، فنحصل على 344.8 نقطة في البوصة. أما العرض فيعطي 365.8، إذن الارتفاع هو الذي يقرر. حرّك المؤشر لتُبعد الهاتف أو تقرّبه. يبيّن السلّم الجزء المملوء من الارتفاع بالمئة. والرسم يُظهر مكبّر صور في غرفة تحميض، يرتفع حين تكبر الصفحة؛ أما الهاتف فيقترب.`,
      ], visual: 'cadre', after: [
        `**الصفحة كاملة في الإطار:** 345 نقطة في البوصة، و38 بكسل لارتفاع حرف بحجم ثماني نقاط. **عند 70%:** 241 نقطة و27 بكسل. **عند 40%:** 138 نقطة و15 بكسل. الورقة نفسها والهاتف نفسه: لم تتغير إلا المسافة.`,
        `توجد علامة مرجعية للقراءة الآلية للنص. تقول [وثائق Tesseract](${L.tess})، وهو محرك مفتوح المصدر للتعرف على النص، إنه يعمل بشكل أفضل ابتداءً من 300 نقطة في البوصة. ومع هذه الصورة، يجب أن تملأ الصفحة نحو 87% من الارتفاع: 300 مقسومة على 344.8.`,
        `**الصورة المقروءة على هاتف ليست بعدُ مقروءة على صفحة مطبوعة.** الشاشة صغيرة والعين تعوّض. افحصها بالحجم الحقيقي في المكتب.`,
        `والدقة ليست الوضوح. للصورة المهزوزة عدد البكسلات نفسه الذي للصورة الواضحة. يلزم فحصان، لا فحص واحد.`,
      ] },
      { heading: 'ساعد اليد قبل أن تحكم على الصورة', body: [
        `الشخص واقف، والزبون ينتظر، والورقة مطوية. على الشاشة أن ترشد قبل أن ترفض.`,
      ], list: [
        `**إطار** يتبع حواف الورقة. يتغير شكله حين تصبح الصفحة كبيرة بما يكفي، ولا يكتفي بتغيير لونه.`,
        `**جملة واحدة في كل مرة:** «اقترب.» «لا تتحرك.» «إحدى الزوايا مخفية.»`,
        `**خلفية داكنة تحت ورقة بيضاء.** يكفي غلاف من الورق المقوّى في الحقيبة، فتظهر الحواف بشكل أوضح.`,
        `**الورقة مبسوطة.** الطيّة تصنع ظلاً، والظل يخفي سطراً.`,
        `**الضوء من الجانب.** المصباح الواقع فوق الورقة تماماً يصنع انعكاساً على ختم لامع أو على غلاف بلاستيكي. أخرج الورقة من الغلاف.`,
        `**الالتقاط التلقائي** حين تستقر الصورة، لأن لمس الشاشة يحرّك الهاتف. ويبقى زر للحالات الصعبة.`,
      ], after: [
        `احسب الجمل المعروضة. إذا تكررت «اقترب» مع كل صفحة، فضبط الإطار هو الخاطئ، لا الفريق.`,
      ] },
      { heading: 'قبول الصفحة أو رفضها', body: [
        `هذه 40 صفحة مركّبة مع عيوبها: 14 صفحة بلا عيب، وسبع صفحات مائلة، وست عليها ظل، وست مهزوزة، وخمس عليها انعكاس، وصفحتان فيهما زاوية مطوية فوق سطر. تتلقى أربعة تطبيقات الصور نفسها. اختر ما يفعله التطبيق قبل قبول الصفحة.`,
      ], visual: 'controle', after: [
        `**الصورة كما هي:** 14 صفحة جيدة، و26 صفحة مرفوضة في المكتب بعد يومين. **تحديد الصفحة وتقويمها:** 21 و19. **مع إزالة الظلال:** 27 و13.`,
        `**رفض الصفحة المهزوزة أو التي عليها انعكاس في المكان:** تبقى 27 صفحة جيدة من الصورة الأولى، ويُعاد تصوير 11 صفحة على طاولة الزبون، وتُرفض صفحتان في المكتب. المجموع 40 صفحة.`,
        `**التطبيق الأخير لا يلتقط صوراً أفضل. إنه ينقل اكتشاف العيب إلى طاولة الزبون.** كانت العيوب الأحد عشر موجودة في الحالات الأربع. وشاشة واحدة من أربع قالت ذلك والورقة ما زالت في متناول اليد.`,
        `والصفحتان الأخيرتان تذكّران بالحد: زاوية مطوية فوق سطر تعطي صورة واضحة ومستقيمة وخاطئة. لا يراها أي فحص من فحوص هذا المثال.`,
        `اترك مخرجاً. بعد رفضين، يستطيع الشخص أن يحتفظ بالصورة، وتحمل الصفحة عبارة «تصوير صعب». التطبيق الذي يمنع كل شيء يعيد الناس إلى الرسائل.`,
      ] },
      { heading: 'الظهر: سؤال مع كل ورقة', body: [
        `للورقة صفحتان. والتطبيق الذي يعدّ الصور لا يعرف ذلك. لذلك يجب أن يسأل، والسؤال سطر واحد: «هل يوجد شيء مطبوع على الظهر؟»`,
      ], list: [
        `**«نعم».** تبقى آلة التصوير مفتوحة، وتُظهر الشاشة الورقة مقلوبة.`,
        `**«لا، الظهر فارغ».** يسجّل التطبيق «ظهر فارغ» لهذه الورقة. هذا جواب، له اسم وساعة. وفي المكتب لا يتساءل أحد بعد ذلك هل نُسيت الصفحة.`,
        `**«للرزمة كلها».** عقد من عشرين ورقة مطبوعة على وجه واحد لا يجب أن يطرح عشرين سؤالاً. يجيب الشخص مرة واحدة، ويستطيع تغيير جوابه عند الورقة الثانية عشرة.`,
      ], after: [
        `حين يكون نموذج الوثيقة معروفاً، يستطيع التطبيق أن يفعل أكثر. يعرف أن عقدك ورقتان وثلاث صفحات مطبوعة، فيطلب الصفحة الثالثة.`,
        `في المشهد، كان هذا السؤال وحده كافياً لتجنّب الرحلة من أجل العقد. أما الختم فلا: كان يتوقف على فحص الانعكاس.`,
      ] },
      { heading: 'قائمة الوثائق المنتظرة', body: [
        `السكانير يجيب عن «ما صوّرته». وملف الزبون يجيب عن «ما أحتاج إليه». والفرق بينهما قائمة. هذه قائمة مثالنا المركّب:`,
      ], list: [
        `**العقد:** ورقتان، ثلاث صفحات. وصلت صفحتان. **الصفحة الثالثة ناقصة.**`,
        `**ملحق المعدات:** صفحة واحدة. وصلت.`,
        `**وصل التسليم:** صفحة واحدة. وصلت ويجب إعادة تصويرها: انعكاس على الختم.`,
        `**شهادة الزبون:** صفحة واحدة. وصلت.`,
        `**بطاقة الاتصال:** صفحة واحدة. وصلت.`,
      ], after: [
        `بهذه القائمة يقرأ المندوب قبل أن يقوم: «وصلت ست صفحات من سبع، وصفحة واحدة يجب إعادة تصويرها».`,
        `القائمة ملك مهنتك، وتتغير مع نوع ملف الزبون. يجب أن يستطيع شخص من المكتب إضافة وثيقة إليها دون إصدار جديد من التطبيق. وأضف أيضاً «وثيقة غير متوفرة اليوم»، مع سبب وتاريخ: قد لا تكون عند الزبون في تلك اللحظة، ويجب أن يستطيع المندوب المغادرة بملف زبون كُتب فيه ما ينقص.`,
        `لا تقول هذه الصفحة أي وثائق يتطلبها نشاطك. اطرح السؤال على الشخص المسؤول عن ذلك في شركتك.`,
      ] },
      { heading: 'الرزم والدبابيس والصفحة المنسية', body: [
        `الوثيقة الطويلة تطرح أسئلة لا تطرحها ورقة واحدة.`,
      ], list: [
        `**الدبوس.** تُصوَّر الصفحات واحدة بعد قلب الأخرى، وتصنع الطيّة ظلاً قرب الحافة. على الإطار أن يقبل ورقة إحدى زواياها غير ظاهرة، وأن ينبّه إلى ذلك.`,
        `**الترتيب.** مصغّرات مرقّمة تُنقل بالإصبع. والرقم المطبوع على الصفحة، إن وُجد، يفيد في التحقق.`,
        `**الصفحة المضافة لاحقاً.** تدخل في مكانها، لا في آخر الوثيقة. وتحتفظ الوثيقة بأثر: «أُضيفت الصفحة 12 في 9 ديسمبر».`,
        `**أوراق بمقاسات مختلفة.** تحتفظ كل صفحة بمقاسها. الوصل الضيق الذي يُمدّد إلى A4 يصبح غير مقروء.`,
        `**وثيقتان في سلسلة واحدة.** زر «وثيقة جديدة» يفصل بينهما أثناء التصوير. وفي المكتب يجب أن يبقى الفصل بين مصغّرتين ممكناً.`,
        `**أربعون صفحة.** يحفظ التطبيق كل صفحة فوراً. مكالمة عند الصفحة 31 لا يجب أن تمحو شيئاً.`,
      ] },
      { heading: 'بطاقات ووصولات ومخططات وختم بارز', body: [
        `صفحة A4 البيضاء هي الحالة المريحة. وهذه الحالات الأخرى.`,
      ], list: [
        `**البطاقة الصغيرة.** لامعة، ويخلط الإطار بينها وبين الطاولة. إطار بمقاسها، ووجهان الواحد بعد الآخر، وضوء من الجانب.`,
        `**الوصل.** طويل ومقوّس ومطبوع بالرمادي الفاتح. احفظه بالرمادي، ولا تحفظه أبداً بالأبيض والأسود، واسمح بصورتين للوصل نفسه.`,
        `**المخطط المطوي.** صورة واحدة لورقة كبيرة تُضيع النصوص الصغيرة: حساب المسافة يبيّن ذلك. خطّط لعدة صور متداخلة، أو اكتب «يُصوَّر في المكتب».`,
        `**الختم البارز** بلا حبر. الضوء المنخفض من الجانب يُظهر ظل البروز، والضوء المواجه يمحوه. لا تُزل الظلال من هذه الصفحة.`,
        `**ورق الكربون.** باهت ومائل إلى الأزرق. تُحفظ الصفحة بالألوان.`,
      ] },
      { heading: 'ألوان أو رمادي أو أبيض وأسود: ما الذي نفقده', body: [
        `ملف PDF مركّب من 12 صفحة. تسع صفحات تحمل كل منها علامة مهمة: ختم أزرق، وتأشيرة بالقلم، وسطر مظلّل بالأصفر، وملاحظة بقلم الرصاص، ورقم أحمر، وتظليل باهت جداً، وتصحيح بالحبر الأخضر، وختم التاريخ، وتوقيع باهت. اختر ما يحتفظ به التطبيق.`,
      ], visual: 'couleurs', after: [
        `**كل الصفحات بالألوان:** 10.8 ميغابايت والعلامات التسع كلها. **بالرمادي:** 4.6 ميغابايت وسبع علامات؛ اختفى التظليلان. **بالأبيض والأسود:** 0.7 ميغابايت وثلاث علامات. النص واضح، والتوقيع الباهت لم يعد موجوداً.`,
        `**الاختيار صفحة بصفحة:** ست صفحات بالألوان والبقية بالرمادي. 8.3 ميغابايت وثماني علامات. ضاع التظليل الباهت جداً لأن التطبيق ظن أنه يرى صفحة بلا ألوان. زر «احتفظ بالألوان» يصحّح هذه الحالة باليد.`,
        `**الأبيض والأسود خفيف، لكنه يمحو ما هو باهت أو ملوّن، والشاشة لا تقول شيئاً عن ذلك.** لذلك قرّر أولاً ما يجب أن يبقى ظاهراً، ثم الحجم.`,
        `من أين يأتي الحجم؟ هذا الحساب حقيقي. صفحة A4 بدقة 300 نقطة في البوصة عرضها 2480 بكسل وارتفاعها 3508 بكسل. وبدون ضغط يعطي ذلك 26.1 ميغابايت بالألوان، و8.7 ميغابايت بالرمادي، و1.1 ميغابايت بالأبيض والأسود الخالص. والضغط يتكفل بالباقي، ونتيجته تتوقف على الصفحة. قِس عشراً من أوراقك قبل أن تختار حداً.`,
      ] },
      { heading: 'أيّ صيغة تطلب: PDF أو JPEG أو PDF/A؟', body: [
        `ثلاثة أسماء تتكرر في عروض الأسعار. وليست لغرض واحد.`,
      ], list: [
        `**صيغة JPEG:** صورة واحدة لصفحة واحدة. تفيد في الفحص والتصحيح واستبدال صفحة واحدة. وإذا زاد ضغطها ظهرت بقع حول الحروف.`,
        `**صيغة PDF:** عدة صفحات في ملف واحد وبالترتيب. هذا ما يُرسل وما يُفتح. ويصنعه التطبيق من الصور.`,
        `**صيغة PDF/A:** عائلة من معايير ISO للحفظ طويل الأمد، تصفها [مكتبة الكونغرس الأمريكية](${L.pdfa}). التشفير ممنوع فيها، ويجب أن تكون خطوط الكتابة مضمّنة في ملف PDF نفسه.`,
      ], after: [
        `**لا تطلب PDF/A إلا إذا كان شخص يحتاج إليها،** مثل المسؤول عن الأرشيف. هذه الصيغة لا تشفّر نفسها: تأتي الحماية عندئذ من المكان الذي تُحفظ فيه.`,
        `واحتفظ أيضاً بصور الصفحات ما دام ملف الزبون لم يُقبل. إعادة صنع PDF من صور جيدة تتم في لحظة، أما الاتجاه المعاكس فيُفقد الجودة.`,
      ] },
      { heading: 'صورة النص ليست نصاً', body: [
        `الوثيقة المصوّرة صورة. وللبحث عن كلمة داخلها تلزم طبقة نص يكتبها محرك تعرف وتوضع خلف الصورة.`,
      ], list: [
        `**بالفرنسية:** الأداتان المذكورتان هنا تقرآن الحروف اللاتينية. المطبوع والمكتوب بخط اليد اختباران منفصلان.`,
        `**بالعربية:** تذكر [صفحة لغات ML Kit](${L.mllang}) الكتابات الصينية والديفاناغارية واليابانية والكورية واللاتينية. ولا تذكر العربية، وقد قُرئت في 31 ديسمبر 2026. إذن يجب على تطبيق لأوراق جزائرية أن يخطّط لمحرك آخر.`,
        `**محرك ممكن:** Tesseract، الذي تضم [قائمة لغاته](${L.tesslang}) العربية. ووجود اللغة في قائمة لا يقول شيئاً عن النتيجة على أوراقك.`,
        `**الصفحة المستقيمة تُقرأ بشكل أفضل.** تشير وثائق Tesseract إلى أن الفصل بين الأسطر يتراجع كثيراً حين تكون الصفحة مائلة أكثر من اللازم.`,
      ], after: [
        `**لا يمكن الوعد بأي نسبة نجاح قبل اختبار.** خذ ثلاثين من صفحاتك، بالعربية والفرنسية وبالاثنتين معاً، واكتب بيدك الكلمات العشرين التي يبحث عنها المكتب، واحسب ما يجده المحرك منها.`,
        `أما قراءة مبلغ أو تاريخ لملء خانة فعمل آخر له فحوصه: انظر [قراءة الفواتير بالذكاء الاصطناعي](${L.factures}).`,
      ] },
      { heading: 'كيف نجد الوثيقة المصوّرة من جديد؟', body: [
        `هذه 600 وثيقة مصوّرة مركّبة: 100 زبون لكل منهم ست وثائق، خلال 30 يوم عمل في كل يوم 20 وثيقة. يطرح المكتب 12 سؤالاً. وإذا وجب فتح أكثر من 30 ملف PDF عددنا السؤال بلا جواب. اختر ما يحمله ملف PDF.`,
      ], visual: 'classement', after: [
        `**الاسم «Scan 14»:** لا سؤال أُجيب عنه فوراً، وأربعة أسئلة بعد فتح عدة ملفات PDF، وثمانية بلا جواب. **التاريخ وحده:** سؤالان، ثم سؤالان، ثم ثمانية. **اسم مكتوب باليد:** سؤالان، ثم سبعة، ثم ثلاثة. الاسم يساعد، لكنه لا يذكر الوثيقة ولا الصفحة، و«بلقاسم» الذي كُتب «بلقاسيم» لا يُعثر عليه.`,
        `**التصوير انطلاقاً من ملف الزبون:** 11 سؤالاً فوراً، وسؤال واحد بعد فتح عدة ملفات PDF، ولا سؤال بلا جواب. يفتح المندوب ملف الزبون 0187، ويلمس «العقد»، ويصوّر. يُضاف الزبون ونوع الوثيقة ورقم الصفحة والتاريخ واسم المندوب دون كتابة أي شيء.`,
        `**هذا هو السبب الحقيقي لوضع التصوير داخل تطبيقك بدلاً من استعمال سكانير منفصل: ملف الزبون مفتوح أصلاً.** الأداة المنفصلة لا تعرف ملفات زبائنك: يبقى إيجاد الاسم الصحيح على من يصوّر وهو واقف أمام الزبون.`,
        `يبقى سؤال واحد بطيئاً حتى في هذه الحالة: «أين الصفحة التي عليها الملاحظة بقلم الرصاص؟» لا شيء مما أضافه التطبيق يذكر هذه الملاحظة. يجب فتح الصفحات.`,
        `اكتب مرة واحدة ما يضيفه التطبيق إلى ملف PDF: رقم ملف الزبون، ونوع الوثيقة، والصفحة، والتاريخ. ومن هذه الخانات يُصنع الاسم المقروء. وعن قواعد الشركة كلها، انظر [الأرشفة](${L.archiver}).`,
      ] },
      { heading: 'خمسة فحوص قبل «إرسال»', body: [
        `إليك 24 ملف PDF مركّباً، في كل منها عيب واحد. اختر الفحوص التي يجريها التطبيق قبل الإرسال. فحص واحد مختار في البداية: عدد الصفحات.`,
      ], visual: 'envoi', after: [
        `**عدد الصفحات وحده:** خمسة عيوب أُوقفت على طاولة الزبون، و19 عيباً اكتُشفت في المكتب. **مع السؤال عن الظهر:** 11 و13. **الفحوص الخمسة:** 21 عيباً، ثم ثلاثة عيوب في المكتب.`,
      ], ordered: [
        `**عدد الصفحات:** خمس مرات تنقص ورقة.`,
        `**السؤال عن الظهر:** ست مرات نُسي ظهر مطبوع.`,
        `**وضوح الصورة:** أربع مرات صفحة مهزوزة.`,
        `**الحافة المقطوعة أو الإصبع:** ثلاث مرات.`,
        `**تأكيد ملف الزبون على الشاشة:** ثلاث مرات ذهبت الوثائق إلى زبون آخر. يظهر اسم الزبون بحروف كبيرة مع مدينته، ويؤكد الشخص.`,
      ] },
      { heading: 'ما لا يراه أي فحص من هذه الفحوص', body: [
        `في المثال، تمر ثلاثة ملفات PDF من الفحوص الخمسة وتبقى خاطئة. اثنان منها يحملان نسخة قديمة من العقد، كاملة وواضحة وموقّعة. والثالث فيه تاريخ مكتوب خطأً داخل العقد نفسه.`,
        `**الفحص يتحقق من الصورة، لا من المضمون.** فيما يخص نسخة العقد، علامة مطبوعة أسفل الصفحة، مثل رمز تقرؤه آلة التصوير، تسمح للتطبيق بالمقارنة. أما التاريخ فيحتاج إلى شخص.`,
        `اكتب هذه الحدود على شاشة المكتب: «فُحص: الصفحات، الظهر، الوضوح، الحواف، ملف الزبون. يجب قراءة: المضمون.» عندئذ يعرف من يفتح ملف الزبون ما بقي عليه.`,
      ] },
      { heading: 'بلا شبكة: «أُرسل» لا تعني «وصل»', body: [
        `قبو، أو مستودع، أو طريق: قد تغيب الشبكة عند طاولة الزبون. ويجب أن يعمل التصوير والفحوص رغم ذلك.`,
      ], list: [
        `**الوثيقة تنتظر مشفّرة** داخل التطبيق. وترحل وحدها حين تعود الشبكة.`,
        `**أربع عبارات، لا عبارة واحدة:** «محفوظة في الهاتف»، «جارٍ الإرسال»، «وصلت إلى المكتب»، «قُبلت».`,
        `**كلمة «وصلت» تأتي من الخادم.** لا يمنحها الهاتف لنفسه.`,
        `**الإرسال المنقطع يُستأنف من حيث توقف.** عند الصفحة التاسعة من 12، لا تُرسل الصفحات الثماني الأولى من جديد.`,
        `**ملف PDF نفسه إذا وصل مرتين** لا يصنع وثيقتين.`,
        `**قائمة الوثائق موجودة في الهاتف.** بدونها لا يعرف المندوب ما ينقص.`,
      ], after: [
        `العمل الكامل لقائمة الانتظار هذه موصوف في [التطبيق بلا شبكة](${L.horsligne}).`,
      ] },
      { heading: 'أوراق زبون على هاتف', body: [
        `معرض الصور هو المكان الخاطئ. يمكن أن يُنسخ إلى خدمات أخرى، ويُفتح حين تعير هاتفك، ولا شيء فيه يحدد متى تختفي ورقة. لذلك تبقى الوثيقة داخل التطبيق.`,
      ], list: [
        `**لا شيء في معرض الصور،** لا الصورة الأصلية ولا ملف PDF.`,
        `**الملفات المؤقتة أيضاً.** قد يترك كل تصحيح نسخة. اطلب قائمتها، ومتى تختفي كل واحدة.`,
        `**قاعدة حذف مكتوبة:** مثلاً، تغادر الوثيقة الهاتف حين يؤكد الخادم وصولها. والشاشة تقول ذلك.`,
        `**صورة مصغّرة بلا تفاصيل** في قائمة التطبيقات المفتوحة، ولا صفحة في إشعار.`,
        `**من يفتح ماذا في المكتب.** الحق يتبع ملف الزبون، لا الرتبة.`,
        `**أثر لكل فتح:** من، ومتى، وأي وثيقة. ولا يحتوي الأثر على الوثيقة نفسها.`,
        `**هاتف ضائع.** يُقطع الوصول من المكتب. وما لم يُرسل بعد إما ضائع وإما مشفّر: اكتب أيّهما.`,
      ], after: [
        `**لا يجب أن يصبح الهاتف أرشيفاً ثانياً.** اطلب رؤية مساحة تخزين التطبيق بعد إرسال عشر وثائق.`,
        `لا تعطي هذه الصفحة أي رأي قانوني. القواعد التي تنطبق على هذه الأوراق يُسأل عنها من ينصح شركتك.`,
      ] },
      { heading: 'استبدال صفحة دون فقدان السابقة', body: [
        `الصفحة تُصحَّح، وتاريخها يُحفظ.`,
      ], preOrdered: [
        `**يرفض المكتب الصفحة الثالثة،** مع سبب.`,
        `**يعيد المندوب تصويرها.** تأخذ الصفحة الجديدة مكان القديمة في الوثيقة.`,
        `**تبقى القديمة متاحة للاطلاع،** وعليها كلمة «استُبدلت» مع الاسم والساعة.`,
        `**يُصنع ملف PDF من جديد.** ويحمل رقم نسخة جديداً. ولا يتغير ملف الأمس دون إشعار.`,
      ], after: [
        `قرّر أيضاً من يستطيع حذف وثيقة، وكم من الوقت تبقى الوثيقة المحذوفة قابلة للاسترجاع. «لا أحد، إلا بطلب مكتوب» قاعدة ممكنة.`,
        `**الورق يبقى هو الأصل.** لا يقول التطبيق أبداً إن الصورة تحل محله. هذا سؤال لمحامي الشركة أو موثّقها، ولا يجب أن تجيب الشاشة بدلاً منهما.`,
      ] },
      { heading: 'في المكتب: قبول بنقرة، ورفض بسبب', body: [
        `يتلقى الشخص في المكتب قائمة، لا علبة رسائل.`,
      ], list: [
        `**سطر لكل إرسال:** الزبون، والوثيقة، والصفحات الواصلة من المنتظرة، والمندوب، وساعة الوصول.`,
        `**الصفحات بجانب قائمة الوثائق،** بالترتيب، وبحجم يمكن قراءته.`,
        `**«قبول»:** نقرة، وتاريخ، واسم.`,
        `**«رفض»:** صفحة وسبب يُختار من قائمة قصيرة: انعكاس، صورة مهزوزة، حافة مقطوعة، صفحة ناقصة، وثيقة خاطئة، ملف زبون خاطئ، سبب آخر.`,
        `**يعود الرفض إلى المندوب** مع إظهار الصفحة: «العقد، الصفحة الثالثة: انعكاس على التوقيع.»`,
        `**تُحسب الأسباب.** الانعكاس الذي يتكرر كل أسبوع عند ثلاثة مندوبين يُحل بتعليمة أو بفحص، لا بثلاث رسائل.`,
      ], after: [
        `حدّد ساعة للقراءة. عيب يُقرأ في اليوم نفسه، والمندوب ما زال في المدينة، خير من عيب يُقرأ يوم الثلاثاء.`,
      ] },
      { heading: 'حين يصوّر الزبون بنفسه', body: [
        `يمكن أن تعمل الفحوص نفسها في فضاء زبائنك، بكلمات أخرى. يفعل الزبون ذلك مرة في السنة، ولا يعرف اختصاراتك ولا أرقامك.`,
      ], list: [
        `**طلب دقيق:** «ينقصنا ظهر الورقة الثانية من العقد.» لا «وثيقة غير مطابقة».`,
        `**صورة لما هو منتظر،** تُظهر الوجه المطلوب.`,
        `**الفحوص نفسها،** بالجمل القصيرة نفسها.`,
        `**حاسوب بلا آلة تصوير:** تعرض الصفحة رمز QR أو ترسل رابطاً، ويكتمل التصوير على الهاتف، في ملف الزبون نفسه.`,
        `**ملف PDF جاهز من قبل** يُقبل أيضاً. ويمر بالفحوص الممكنة: عدد الصفحات، والمقاس، وإمكان القراءة.`,
        `**وصل في النهاية:** ما وصل، وما ينقص، ومن يُراسَل.`,
      ], after: [
        `يفتح الرابط طلباً واحداً فقط ولمدة محدودة. وعن الحسابات والحقوق، انظر [فضاء الزبون](${L.espace}).`,
      ] },
      { heading: 'بطاقة تصوير، مملوءة', body: [
        `هذا عقد المشهد، وقد أُعيد تصويره يوم الأربعاء 9 ديسمبر، هذه المرة بتطبيق يطرح أسئلة هذه الصفحة. البطاقة مركّبة.`,
      ], list: [
        `**ملف الزبون:** رقم 0187، الزبون حداد. **الوثيقة:** العقد، الأولى من خمس وثائق.`,
        `**المنتظر:** ورقتان، ثلاث صفحات. **الواصل:** ثلاث صفحات.`,
        `**الظهر:** الورقة الأولى «فارغ»، مؤكَّد؛ الورقة الثانية «مطبوع»، صُوّر.`,
        `**الألوان:** الصفحتان الأولى والثانية بالرمادي، والثالثة بالألوان بسبب الختم.`,
        `**الحجم:** 1.9 ميغابايت، أي 0.4 و0.4 و1.1.`,
        `**الدقة:** 310 نقاط في البوصة، والصفحة تملأ 90% من الارتفاع.`,
        `**إعادة التصوير في المكان:** الصفحة الثالثة، مرة واحدة، السبب «انعكاس».`,
        `**تأكيد ملف الزبون على الشاشة:** نعم، من المندوب.`,
        `**الإرسال:** 9 ديسمبر 2026 على الساعة 14:05. **الوصول إلى الخادم:** 14:06.`,
        `**القبول:** سميرة، المكتب، 10 ديسمبر 2026 على الساعة 09:10.`,
        `**نسخة الوثيقة:** الأولى. **الحذف من الهاتف:** 9 ديسمبر 2026 على الساعة 14:06.`,
      ], after: [
        `السطر المهم هو «إعادة التصوير في المكان». مع الشاشة السابقة كان هذا الانعكاس سيُكتشف بعد يومين.`,
      ] },
      { heading: 'البطاقة نفسها، فارغة، للنسخ', body: [
        `انسخ هذه الأسطر. املأها بيدك لعشر وثائق قبل أن تتحدث عن تطبيق: سترى أيّها ينقص عندك.`,
      ], list: [
        `**ملف الزبون، اسم الزبون:** [ ]`,
        `**الوثيقة، رتبتها في القائمة:** [ ]`,
        `**الأوراق والصفحات المنتظرة، الصفحات الواصلة:** [ ]`,
        `**الظهر، ورقة بورقة:** [فارغ؛ مطبوع وصُوّر]`,
        `**ألوان كل صفحة:** [بالألوان؛ بالرمادي؛ بالأبيض والأسود]`,
        `**الحجم:** [ ]`,
        `**عدد النقاط في البوصة، والجزء المملوء من الارتفاع:** [ ]`,
        `**الصفحات التي أُعيد تصويرها في المكان، السبب:** [ ]`,
        `**من أكّد ملف الزبون:** [ ]`,
        `**الحفظ، الإرسال، الوصول إلى الخادم:** [ثلاث ساعات]`,
        `**من قبل أو رفض، السبب:** [ ]`,
        `**النسخة؛ تاريخ الحذف من الهاتف:** [ ]`,
      ] },
      { heading: 'أين يساعد الذكاء الاصطناعي، وأين يتوقف', body: [
        `إنه يقترح وينبّه. والقرار لشخص.`,
      ], list: [
        `**اقتراح نوع الوثيقة:** «هذه تشبه وصل تسليم.» والشخص يؤكد.`,
        `**التنبيه إلى خانة توقيع فارغة،** أو إلى ختم منتظر وغائب.`,
        `**اقتراح ملف الزبون** انطلاقاً من رقم مقروء على الصفحة، دون أن يرتّب وحده أبداً.`,
        `**ملاحظة وجود وثيقتين في سلسلة واحدة** واقتراح الفصل بينهما.`,
      ], after: [
        `**لا يقرر أن وثيقة صالحة أو أصلية.** يستطيع أن يقول إن توقيعاً يبدو موجوداً، لا إنه التوقيع الصحيح.`,
        `**لا يعيد رسم أي شيء.** قد «يُصلح» ذكاء اصطناعي للصور صورةً باختراع أجزائها الناقصة. وهذا مرفوض مع الوثائق: لا يجب أن يُظهر التطبيق كلمة لا تُظهرها الورقة. التقويم والتفتيح والقص تكفي، وتبقى الصورة الأصلية متاحة حتى القبول.`,
        `قِس كل اقتراح بأوراقك أنت. وحتى لا تذهب هذه الأوراق إلى مكان آخر، يمكن أن يعمل [ذكاء اصطناعي خاص](${L.ai}) على خوادمك.`,
      ] },
      { heading: 'يد مشغولة ولغتان', body: [
        `اليد الأخرى تمسك الورقة. تُصمَّم الشاشة لإبهام واحد.`,
      ], list: [
        `**زر كبير في الأسفل،** والجوابان «نعم» و«لا» متباعدان بما يكفي.`,
        `**اهتزاز قصير** حين تُقبل الصفحة، واهتزاز مختلف حين تُرفض.`,
        `**العربية والفرنسية** تتبدلان بلا شبكة. أسباب الرفض موجودة باللغتين وبالرقم نفسه، حتى تُحسب معاً.`,
        `**اتجاه القراءة.** بالعربية تتقدم المصغّرات من اليمين إلى اليسار. أما ترتيب الصفحات في ملف PDF فيتبع الوثيقة.`,
        `**شكل مع كل لون.** الصفحة المرفوضة تحمل كلمة وعلامة.`,
      ], after: [
        `انظر [التطبيق بالعربية والفرنسية](${L.langues}) للشاشات من اليمين إلى اليسار، و[تطبيق Android](${L.android}) للهواتف المتواضعة.`,
      ] },
      { heading: 'النسخة الأولى: نوع واحد، وخمس وثائق، وثلاثة مندوبين', body: [
        `نسخة أولى ضيقة تُظهر بسرعة ما ينقص.`,
      ], preOrdered: [
        `**نوع واحد من ملفات الزبائن،** وهو الذي يعود ناقصاً أكثر من غيره.`,
        `**خمس وثائق** في القائمة، مع عدد صفحات كل منها.`,
        `**ثلاثة مندوبين،** أحدهم يحمل أقدم هاتف.`,
        `**شخص واحد في المكتب** يقبل أو يرفض كل يوم.`,
        `**الفحوص الخمسة،** مع مخرج «تصوير صعب».`,
        `**الإرسال بعد عودة الشبكة،** منذ البداية: إضافته لاحقاً تفرض مراجعة كل شيء.`,
      ], after: [
        `يمكن أن ينتظر: البحث داخل النص، واقتراحات الذكاء الاصطناعي، وتصوير الزبون بنفسه، والأنواع الأخرى من ملفات الزبائن.`,
      ] },
      { heading: 'تسعة أخطاء تبحث عنها في عرض تجريبي', body: [
        `أحضر أوراقك. واطلب رؤية كل حالة.`,
      ], list: [
        `**ورقة بيضاء واحدة،** على طاولة داكنة، قرب نافذة.`,
        `**لا سؤال عن الظهر.**`,
        `**اسم ملف PDF يُكتب باليد.**`,
        `**كلمة «أُرسل»** تظهر في وضع الطيران.`,
        `**صفحات ظاهرة في معرض الصور** بعد العرض.`,
        `**أبيض وأسود مفروض،** دون إظهار ما يمحوه.`,
        `**رفض بلا سبب،** أو بسبب لا يستطيع المندوب تصحيحه.`,
        `**صفحة استُبدلت** واختفت صورتها السابقة.`,
        `**وعد بقراءة العربية** دون اختبار على أوراقك.`,
      ] },
      { heading: 'الشهر الأول: خمسة أشياء تُحسب', body: [
        `لا نعلن هنا أي مكسب. سجّل أرقام اليوم قبل أن تبدأ، وإلا فلن تجد ما تقارن به.`,
      ], list: [
        `**ما قبله المكتب من المرة الأولى.**`,
        `**الصفحات التي أُعيد تصويرها على طاولة الزبون،** حسب السبب.`,
        `**ما رفضه المكتب،** حسب السبب ونوع الوثيقة.`,
        `**الوقت بين طاولة الزبون والقبول،** بالساعات.`,
        `**ملفات PDF بلا ملف زبون.** العدد الصحيح هو صفر.`,
      ], after: [
        `إذا ارتفعت إعادة التصوير على الطاولة وانخفض الرفض في المكتب، فهذا هو الأثر المطلوب. وإذا ارتفع الاثنان، فالفحص يرفض صفحات جيدة.`,
      ] },
      { heading: 'اثنتا عشرة جملة لدفتر الشروط', body: [
        `كل جملة يمكن التحقق منها. وعن بنية الوثيقة، انظر [دفتر الشروط](${L.cahier}).`,
      ], preOrdered: [
        `يبدأ التصوير من ملف زبون مفتوح؛ ولا توجد وثيقة مصوّرة بلا ملف زبون، وإلا ظهرت في قائمة «يجب ربطها».`,
        `يسجّل التطبيق لكل ورقة جواباً عن الظهر: صُوّر أو فارغ.`,
        `تعرض الشاشة الوثائق المنتظرة والواصلة والناقصة قبل الإرسال.`,
        `يُنبَّه على الهاتف، قبل الإرسال ومع السبب، إلى كل صفحة مهزوزة أو مقطوعة أو عليها انعكاس.`,
        `بعد محاولتين، يستطيع الشخص الاحتفاظ بالصفحة، وتحمل عبارة «تصوير صعب».`,
        `يُحسب عدد النقاط في البوصة ويُحفظ لكل صفحة.`,
        `يُضبط الحفظ بالألوان أو بالرمادي أو بالأبيض والأسود حسب نوع الوثيقة، وباليد لكل صفحة.`,
        `يعمل التصوير والفحوص بلا شبكة؛ ويُستأنف الإرسال المنقطع دون إعادة إرسال الصفحات الواصلة.`,
        `لا تظهر كلمة «وصلت» إلا بعد تأكيد الخادم.`,
        `لا تظهر أي صورة في معرض الصور، وتُحذف النسخ المؤقتة في وقت محدد كتابةً.`,
        `استبدال صفحة يحتفظ بالسابقة وباسم من استبدلها وبالساعة.`,
        `لا يضيف التطبيق أي كلمة ولا يكملها ولا يعيد رسمها، ولا يعلن أن وثيقة ما صالحة.`,
      ] },
      { heading: 'استلمه بأصعب أوراقك', body: [
        `لا تحتاج إلى معرفة تقنية. تحتاج إلى حافظة فيها عشرون ورقة وأقدم هاتف في الفريق.`,
      ], list: [
        `**اختر أوراقاً حقيقية ثم أخفِ الأسماء،** أو اصنع أوراقاً مشابهة: مجعّدة، ملطّخة، لامعة، مطوية، باهتة، مدبّسة.`,
        `**ضع بينها أربعة ظهور مطبوعة،** دون أن تقول ذلك.`,
        `**ضع بينها ورقة من ملف زبون آخر.**`,
        `**انتقل إلى وضع الطيران** في المنتصف، ثم عد.`,
        `**أغلق التطبيق** عند الصفحة التاسعة من وثيقة طويلة. ثم افتحه.`,
        `**اطبع ثلاث صفحات واصلة** بالحجم الحقيقي واقرأ الأسطر الصغيرة.`,
        `**افتح معرض صور الهاتف.** يجب ألا يُظهر شيئاً.`,
        `**احسب:** الظهور التي وُجدت، والصفحات المرفوضة عن حق، والصفحات المرفوضة خطأً، والعيوب التي لم تُكتشف إلا في المكتب.`,
      ], after: [
        `لتنظيم الاختبار وتسجيل العيوب، انظر [دفتر الاستلام](${L.recette}).`,
      ] },
      { heading: 'اثنتا عشرة حالة: ما يفعله التطبيق وما يقرؤه الشخص', body: [
        `لكل حالة: الفعل، ثم الجملة المعروضة.`,
      ], list: [
        `**انعكاس على الختم.** تُرفض الصفحة ويُحاط المكان بدائرة. «انعكاس هنا. أمِل الورقة قليلاً.»`,
        `**إصبع على الحافة.** يُلاحَظ الإصبع ولا تُقصّ الصفحة عنده. «إصبع يخفي الحافة. أعد التصوير.»`,
        `**ظهر فارغ.** يُحفظ الجواب. «الورقة الأولى: ظهر فارغ، سُجّل.»`,
        `**عقد من 40 صفحة.** تُحفظ كل صفحة فوراً. «حُفظت 31 صفحة. يمكنك أن تتوقف قليلاً.»`,
        `**لا شبكة.** تنتظر الوثيقة. «محفوظة في الهاتف. ستُرسل حين تعود الشبكة.»`,
        `**الهاتف ممتلئ.** ينبّه التطبيق قبل البدء. «المكان يكفي لست صفحات تقريباً. أرسل أولاً الوثائق المنتظرة.»`,
        `**زبونان بالاسم نفسه.** يظهر الملفان مع المدينة والرقم. «حداد في سطيف، رقم 0187، أم حداد في الجزائر العاصمة، رقم 0342؟»`,
        `**ورقة أكبر من A4.** يُظهر الحساب حروفاً أصغر من اللازم. «الصفحة كبيرة على صورة واحدة. صوّر نصفين.»`,
        `**بطاقة لامعة.** يتغير مقاس الإطار. «ضع البطاقة على خلفية داكنة، والضوء من الجانب.»`,
        `**صفحة منسية أُضيفت لاحقاً.** تأخذ مكانها مع تاريخها. «أُضيفت الصفحة الثالثة في 9 ديسمبر. صُنع ملف PDF جديد.»`,
        `**صورة من معرض الصور.** تمر بالفحوص نفسها وتحمل مصدرها. «صورة مستوردة. تحقق من التاريخ والحواف.»`,
        `**يغيّر المندوب هاتفه.** تُحسب الوثائق المنتظرة أولاً. «وثيقتان لم تصلا بعد. أرسلهما قبل تغيير الهاتف.»`,
      ], after: [
        `حالة أخرى: يرفض الزبون تصوير وثيقة. يسجّل المندوب «رفض الزبون»، وتبقى الوثيقة في قائمة الناقص.`,
      ] },
      { heading: 'أربع عشرة كلمة للحديث مع الفريق التقني', body: [
        `جملة لكل كلمة.`,
      ], list: [
        `**النقاط في البوصة (dpi):** عدد البكسلات التي تغطي 25.4 مليمتراً من الورق.`,
        `**تصحيح المنظور (perspective correction):** تحويل صفحة صُوّرت من زاوية إلى مستطيل.`,
        `**التقويم (deskew):** إعادة الأسطر المائلة إلى الوضع الأفقي.`,
        `**التحويل الثنائي (binarisation):** تحويل صورة إلى أبيض وأسود خالص بلا رمادي.`,
        `**التعرف الضوئي (OCR):** التعرف على النص داخل صورة.`,
        `**طبقة النص (text layer):** النص الذي تعرّف عليه المحرك، موضوعاً خلف الصورة من أجل البحث.`,
        `**تجزئة الصفحة (page segmentation):** فصل الأعمدة والأسطر والجداول قبل القراءة.`,
        `**صيغة JPEG:** صورة مضغوطة تفقد قليلاً من التفاصيل.`,
        `**صيغة PDF/A:** عائلة PDF المخصصة للحفظ الطويل.`,
        `**مكوّنات ML Kit:** مكوّنات Google للتطبيقات، ومنها ماسح وثائق لنظام Android.`,
        `**مكوّن VisionKit:** مكوّن Apple الذي يحتوي على آلة تصوير الوثائق.`,
        `**أدنى إصدار من Android:** أقدم نظام يمكن تثبيت التطبيق عليه.`,
        `**الإرسال القابل للاستئناف (resumable upload):** إرسال يتواصل بعد انقطاع.`,
        `**البيانات الوصفية (metadata):** المعلومات المحفوظة مع ملف PDF، مثل ملف الزبون والصفحة والتاريخ.`,
      ] },
      { heading: 'أفضل الشركات لإنشاء تطبيق يصوّر الوثائق في الجزائر', body: [
        `هذه الصفحة لا ترتّب أحداً. انطلق من قوائم بمصادرها، واحتفظ بثلاث شركات، واطرح على كل منها الأسئلة نفسها.`,
      ], list: [
        `[مقارنة شركات تطوير التطبيقات في الجزائر](${L.topapp})`,
        `[شركات تطوير تطبيقات الهاتف](${L.entapp})`,
        `[برامج تسيير الوثائق في الجزائر](${L.ged})، إذا كان منتج موجود يكفي`,
      ], after: [
        `لم تتحقق هذه القوائم من خبرة هذه الشركات في تصوير الوثائق. إليك ستة أسئلة تُطرح على الجميع، ونحن منهم. **اطلب شاشة أو وثيقة، لا وعداً.**`,
      ], ordered: [
        `**«ماذا يحدث حين لا يُصوَّر ظهر الورقة؟»**`,
        `**«أين تبقى الصورة في الهاتف، وإلى متى؟»**`,
        `**«من يعطي ملف PDF اسمه؟»**`,
        `**«ماذا يقرأ المندوب حين يتوقف الإرسال عند الصفحة التاسعة؟»**`,
        `**«أي محرك يقرأ أوراقنا بالعربية، وبأي اختبار؟»**`,
        `**«كيف تُستبدل صفحة، وأين تذهب السابقة؟»**`,
      ] },
      { heading: 'Symloop وملفات زبائنك', body: [
        `Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. تبني برمجيات حسب الطلب وتطبيقات iOS وAndroid ومنصات ويب وحلول SaaS وأنظمة ذكاء اصطناعي، منها الذكاء الاصطناعي الخاص على خوادم الزبون أو في أوروبا.`,
      ], list: [
        `**نطاق عمل مكتوب قبل البدء.** يمكن أن تدخل فيه جمل هذه الصفحة الاثنتا عشرة كما هي.`,
        `**عرض تجريبي كل أسبوعين.** أحضر إليه ورقة مطبوعة على الوجهين ولا تقل شيئاً.`,
        `**الشيفرة والحسابات باسم الزبون.** أما أي قاعدة أخرى، مثل مكان حفظ الوثائق، فاطلب كتابتها في نطاق العمل.`,
        `**تقييم 5.0 على Clutch،** يُقرأ في مصدره.`,
      ], after: [
        `تعال بنوع واحد من ملفات الزبائن، وقائمة وثائقه، وثلاث حالات وجبت إعادتها. انظر [تطوير البرمجيات](${L.soft}) و[تطبيقات الهاتف](${L.mobile})، ثم [راسلنا](${L.contact}).`,
      ] },
      { heading: 'اثنا عشر سؤالاً عن تصوير الوثائق بالهاتف', faq: [
        { q: 'ما هو تطبيق تصوير المستندات بالهاتف؟', a: `للحاجة الشخصية، يوجد ما هو على هاتفك الآن: تطبيق الملاحظات على iPhone يصوّر الوثائق، وGoogle Drive على Android يحفظ الوثائق المصوّرة في ملفات PDF يمكن البحث فيها. ولا معنى لتطبيق خاص بك إلا إذا وجب أن تدخل الوثيقة في ملف زبون وأن تُفحص.` },
        { q: 'هل يمكن أن تذهب الوثيقة مباشرة إلى برنامجنا؟', a: `نعم، إذا كان برنامجك يقبل ملفات من الخارج أو إذا بُنيت الوظيفة داخله. ابدأ التصوير من ملف الزبون: في مثالنا المركّب، يجد 11 سؤالاً من أسئلة المكتب الاثني عشر جوابه فوراً.` },
        { q: 'هل يعمل على iPhone وAndroid؟', a: `نعم. لكل نظام مكوّنه: VisionKit من جهة، وML Kit من الجهة الأخرى. أما الفحوص وقائمة الوثائق والترتيب فهي لك، ويجب أن تكون متطابقة في الجهتين. اختبر أقدم هاتف في الفريق.` },
        { q: 'كيف نصوّر عدة صفحات في ملف PDF واحد؟', a: `تُضاف الصفحات واحدة بعد الأخرى إلى الوثيقة نفسها، ثم يصنع التطبيق ملف PDF واحداً. تحقق من ثلاثة أشياء: يمكن تصحيح الترتيب، والصفحة المنسية تدخل في مكانها، ولكل ظهر جواب.` },
        { q: 'ما الدقة المطلوبة؟', a: `يعطي Tesseract علامة 300 نقطة في البوصة لقراءة النص. ومع صورة عرضها 3024 بكسل وارتفاعها 4032 بكسل، يجب أن تملأ صفحة A4 نحو 87% من الارتفاع. أما الوضوح فيُفحص على حدة.` },
        { q: 'بالألوان أم بالأبيض والأسود؟', a: `بالألوان للصفحات التي عليها ختم أو قلم ملوّن أو تظليل، وبالرمادي للبقية. في مثالنا، لا يترك الأبيض والأسود إلا ثلاث علامات ظاهرة من أصل تسع.` },
        { q: 'هل يمكن التصوير بدون إنترنت؟', a: `نعم. يمكن أن يبقى التصوير والفحوص وقائمة الوثائق في الهاتف، ويتم الإرسال لاحقاً. وعلى Android، اجعل أول استعمال مع شبكة، لأن المكوّن قد يحتاج إلى إكمال تنزيل.` },
        { q: 'هل يقرأ التطبيق العربية؟', a: `التصوير نعم: لا لغة للصورة. أما قراءة النص فتحتاج إلى محرك يعرف العربية. صفحة لغات ML Kit لا تذكرها، وقد قُرئت في 31 ديسمبر 2026؛ وTesseract يعدّها بين لغاته. جرّب بثلاثين من صفحاتك.` },
        { q: 'هل تحل الوثيقة المصوّرة محل الأصل؟', a: `لا يقرر التطبيق ذلك، ولا هذه الصفحة. اسأل محامي شركتك أو موثّقها عن كل وثيقة. وإلى أن يصل الجواب، احتفظ بالورق.` },
        { q: 'هل تبقى الأوراق في الهاتف؟', a: `مدة الإرسال فقط، إذا كتبت ذلك. لا نسخة في معرض الصور، وملفات مشفّرة، وحذف بعد تأكيد الخادم. تحقق بفتح مساحة التخزين بعد عشر وثائق.` },
        { q: 'هل يستطيع الزبون أن يصوّر بنفسه؟', a: `نعم، من فضاء زبائنك، بالفحوص نفسها وبكلمات أقرب إليه. وإذا كان على حاسوب، يسمح له رمز QR بالمتابعة على هاتفه، في الطلب نفسه.` },
        { q: 'من أين نبدأ؟', a: `خذ آخر عشرين مرة أُرسلت فيها وثائق. سجّل لكل مرة ما كان ناقصاً: صفحة، أو ظهر، أو وضوح، أو اسم الزبون. السبب الأكثر تكراراً هو أول فحص عندك.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'كان العيب موجوداً منذ الأحد، حين كانت الورقة ما زالت على الطاولة.' },
      { after: 7, text: 'التطبيق الأخير لا يلتقط صوراً أفضل. إنه ينقل اكتشاف العيب إلى طاولة الزبون.' },
      { after: 12, text: 'الأبيض والأسود خفيف، لكنه يمحو ما هو باهت أو ملوّن، والشاشة لا تقول شيئاً عن ذلك.' },
    ],
    cta: { eyebrow: 'ملفات زبائنكم ومندوبوكم ومكتبكم', title: 'كم مرة تصل الوثائق ناقصة عندكم؟', body: 'أرسلوا إلينا نوعاً واحداً من ملفات الزبائن، وقائمة وثائقه، وثلاث حالات وجبت إعادتها، مع إخفاء الأسماء. Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. نطاق عمل مكتوب قبل البدء، وعرض تجريبي كل أسبوعين، والشيفرة والحسابات باسمكم.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.archiver, kind: 'ترتيب', name: 'أرشفة الوثائق: الخطة والأسماء والبحث' },
      { href: L.factures, kind: 'ذكاء اصطناعي', name: 'قراءة الفواتير وسندات الطلب بالذكاء الاصطناعي' },
      { href: L.photos, kind: 'صور', name: 'الصور كدليل: الالتقاط والإرسال والاطلاع' },
      { href: L.horsligne, kind: 'ميدان', name: 'الإدخال بلا شبكة والإرسال لاحقاً' },
      { href: L.espace, kind: 'فضاء الزبون', name: 'فضاء لا يرى فيه كل زبون إلا ملفه' },
      { href: L.ged, kind: 'قائمة بمصادرها', name: 'برامج تسيير الوثائق في الجزائر' },
    ] },
  },
};

const KEYWORDS = "application scanner document, application pour scanner des documents, application scanner pdf, scanner un document avec son téléphone, application numérisation documents, scan recto verso, numérisation de dossiers clients Algérie, document scanner app, scan documents app, document scanning app development Algeria, تطبيق سكانير الوثائق, تطبيق تصوير المستندات, تطبيق سكانير, تصوير وثيقة بالهاتف";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}

export async function getStaticProps({ locale }) {
  return { props: { ...(await serverSideTranslations(locale, ['common'])) } };
}
