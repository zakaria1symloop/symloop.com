import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/application-realite-augmentee-algerie-2027-creer-application-ar-meuble-chez-soi-visite-virtuelle-3d.mjs';

const SLUG = 'application-realite-augmentee-algerie-2027-creer-application-ar-meuble-chez-soi-visite-virtuelle-3d';
const FIGURES = ['mur', 'doute', 'sol', 'tissus', 'acheteurs'];
const DATE = '2026-12-25';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  topApp: '/top-entreprises-developpement-application-algerie/',
  surMesure: '/developpement-logiciel-sur-mesure-algerie/',
  topWeb: '/top-agences-creation-site-web-algerie/',
  iaList: '/top-entreprises-ia-algerie/',
  immoList: '/logiciels-promotion-immobiliere-algerie/',
  shopList: '/creer-boutique-en-ligne-algerie/',
  catalogue: '/blog/comment-creer-un-catalogue-en-ligne-en-algerie-2027-catalogue-pdf-jamais-a-jour-fiches-produits-prix-par-client-demande-de-devis-sans-boutique/',
  ecommerce: '/blog/comment-creer-un-site-e-commerce-en-algerie-2027-paiement-a-la-livraison-livraison-par-wilaya-confirmation-retours-plateforme-ou-sur-mesure/',
  config: '/blog/chaque-devis-prend-deux-heures-configurateur-produit-sur-mesure-application-algerie-2027-options-contraintes-regles-de-prix-nomenclature/',
  menuiserie: '/blog/logiciel-menuiserie-aluminium-pvc-algerie-2027-devis-par-chassis-debit-des-barres-vitrage-pose/',
  promoteur: '/blog/promoteur-immobilier-vendre-sur-plan-diaspora-2027-espace-acquereur-suivi-chantier/',
  jeu: '/blog/creer-un-jeu-mobile-algerie-2027-prototype-moteur-niveaux-scores-triche-tests-lancement-stores/',
  flutter: '/blog/flutter-ou-react-native-algerie-2027-natif-ou-multiplateforme-choisir-sans-etre-developpeur/',
  iphone: '/blog/creer-une-application-iphone-algerie-2027-ecran-verrouille-widget-face-id-testflight-app-store/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  secu: '/blog/comment-securiser-une-application-mobile-ou-web-en-algerie-2027-donnees-clients-acces-verifies-sur-le-serveur-mots-de-passe-haches-mises-a-jour/',
  formation: '/blog/comment-creer-une-plateforme-de-formation-en-ligne-algerie-2027-e-learning-paiement-acces-videos-protegees-quiz-certificat-suivi-des-eleves/',
  cahier: '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/',
  iaapp: '/blog/mettre-de-l-ia-dans-une-application-algerie-2027-cinq-fonctions-recherche-documents-extraction-factures-classification-cout-par-requete/',
  arabe: '/blog/application-en-arabe-et-en-francais-algerie-2027-droite-a-gauche-chiffres-dates-polices-traductions-darija-ce-qu-on-construit/',
  // official pages, read on 25 December 2026
  env: 'https://developers.google.com/ar/design/environment/definition',
  devices: 'https://developers.google.com/ar/devices',
  optional: 'https://developers.google.com/ar/develop/java/enable-arcore',
  scene: 'https://developers.google.com/ar/develop/scene-viewer',
  quicklook: 'https://developer.apple.com/documentation/arkit/previewing-a-model-with-ar-quick-look',
  roomplan: 'https://developer.apple.com/documentation/roomplan',
  variants: 'https://github.com/KhronosGroup/glTF/blob/main/extensions/2.0/Khronos/KHR_materials_variants/README.md',
  mdn: 'https://developer.mozilla.org/en-US/docs/Web/API/WebXR_Device_API',
};

const CONTENT = {
  fr: {
    kind: 'Réalité augmentée · Meuble, appartement, machine · Algérie · 2027',
    title: 'Application de réalité augmentée en Algérie (2027) : créer une application AR qui répond à « est-ce que ça rentre chez moi ? »',
    dek: 'Personne n’achète un canapé parce qu’il tourne sur un écran. On l’achète quand un doute disparaît : est-ce qu’il tient contre ce mur, passe-t-il la porte, va-t-il avec mes rideaux ? Voici quand une application de réalité augmentée vaut la peine, quand une bonne photo suffit, et comment on la construit.',
    publishedAt: 'Décembre 2026', readTime: '25 min de lecture', author: 'Symloop', about: ['Application de réalité augmentée', 'Créer une application de réalité augmentée', 'Réalité augmentée en Algérie', 'Application 3D', 'Visite virtuelle 3D', 'Configurateur 3D', 'Application décoration intérieur', 'Voir un meuble chez soi', 'Modèle 3D', 'Immobilier sur plan'],
    intro: [
      `**Une application de réalité augmentée vaut la peine quand elle enlève un doute, un seul, qui vous coûte aujourd’hui une visite, un retour ou une vente perdue.** Sinon, une bonne photo avec les dimensions fait mieux. C’est toute l’idée de cette page.`,
      `Vous fabriquez ou vendez des meubles, des cuisines, des portes, des luminaires, et vos clients hésitent parce qu’ils n’imaginent pas la pièce chez eux. Ou vous vendez des appartements qui ne sont pas encore construits. Ou vous voulez montrer une machine, un geste, un monument disparu, à l’endroit où il devrait être. Ou vous avez une idée d’application, ici ou depuis l’étranger. Cette page est pour vous quatre.`,
      `**Si vous cherchez seulement une application gratuite à télécharger, cette page ne vous aidera pas :** elle explique comment en faire construire une. L’exemple qui suit est construit : l’atelier, le canapé, les acheteurs et les points d’accroche sont inventés pour le calcul. Les pages officielles citées ont été lues en décembre 2026.`,
    ],
    sections: [
      { heading: 'Le canapé tient contre le mur. Il ne passe pas la porte.', body: [
        `Un atelier vend 40 meubles. Une cliente regarde un canapé trois places, large de 228 cm. Son mur mesure 240 cm. Elle a sorti son mètre, elle a compté : 240 − 228 = 12. Il tient. Pourtant, elle n’achète pas. Quelque chose la gêne, et la jolie photo ne répond pas.`,
        `Elle a raison d’hésiter. La porte de son appartement a une ouverture de 78 cm, haute de 204 cm. Le canapé a une profondeur de 92 cm et une hauteur de 80 cm. **Debout ou couché, avec ses pieds, il reste sur le palier.** Pieds dévissés, sa hauteur tombe à 72 cm. On le couche sur le dossier, et il entre.`,
        `**Faites glisser la largeur du canapé.** Le mur change d’avis. La porte, jamais.`,
      ], visual: 'mur', after: [
        `À 228 cm, il reste 6 cm de chaque côté. À 240 cm, zéro. À 264 cm, 264 − 240 = 24 : il mord sur la porte. Et en bas de la figure, toujours la même vérité : 80 > 78, 72 < 78.`,
        `La photo ne disait rien de cela. **Un modèle 3D à l’échelle réelle, plus trois nombres écrits, dit tout.** L’effet « waouh » dure dix secondes. Le bon centimètre, lui, fait vendre, et il évite le camion qui repart plein.`,
        `Une limite, pour être honnête : après la porte, il y a parfois un couloir étroit ou un tournant d’escalier. La longueur de 228 cm compte alors aussi. Un déménageur habile gagne parfois deux centimètres en pivotant : ne vendez rien là-dessus. Une bonne fiche le rappelle : « Mesurez le chemin, pas seulement le mur. »`,
      ] },
      { heading: 'Réalité augmentée : une définition, et quatre voisins à ne pas confondre', body: [
        `**La réalité augmentée pose un objet virtuel dans la vraie pièce, vue à travers la caméra du téléphone, à sa taille réelle, et l’objet reste à sa place quand vous marchez autour.** Trois choses comptent : la vraie pièce, la vraie taille, la place qui ne bouge pas.`,
        `Beaucoup de projets demandent « de la RA » et ont besoin d’autre chose, souvent de plus simple.`,
      ], list: [
        `**La réalité virtuelle** remplace tout ce que vous voyez, avec un casque. Elle enlève le doute « à quoi ressemblera un lieu où je ne peux pas aller ? ».`,
        `**La visionneuse 3D** fait tourner l’objet sur un fond neutre. Elle répond à « comment est-il derrière ? ». Elle marche sur presque tous les téléphones.`,
        `**La visite virtuelle à 360°** vous place dans un lieu, d’un point à l’autre. Elle répond à « comment sont les pièces entre elles ? ».`,
        `**Le configurateur 3D** change le tissu, les pieds, la poignée. Il répond à « et en bleu, avec des pieds en bois ? ». Si vos options changent aussi le devis, voyez [le configurateur de produit sur mesure](${L.config}).`,
      ], after: [
        `Ces outils se combinent. Le même modèle 3D peut servir aux quatre. Mais n’en construisez qu’un pour commencer : celui qui enlève le doute le plus coûteux.`,
      ] },
      { heading: 'Partez du doute, pas de la technologie', body: [
        `Écrivez les cinq dernières questions que des clients vous ont posées avant de dire « je vais réfléchir ». Le bon outil est dans ces phrases.`,
        `**Choisissez un doute, et tournez la page du catalogue.**`,
      ], visual: 'doute', after: [
        `Sur ces cinq doutes, 2 demandent la réalité augmentée : la taille, et l’accord avec ce que l’on possède déjà. Les trois autres se règlent mieux avec un configurateur 3D, une visite virtuelle, ou une vidéo tournée avec soin. **Un doute mal choisi donne une belle application que personne n’ouvre deux fois.**`,
      ] },
      { heading: 'Quand il ne faut pas en faire', body: [
        `Autant le dire ici, avant le premier devis. La réalité augmentée est un mauvais choix dans ces cas.`,
      ], list: [
        `**Un petit objet facile à rendre.** Une lampe de chevet, un coussin, un vase : le client le commande, regarde, le rapporte. Le doute ne coûte presque rien.`,
        `**Un produit acheté sur sa fiche technique.** Un disjoncteur, une pompe, un pneu : l’acheteur veut une référence et un schéma coté.`,
        `**Aucun doute sur la taille ou l’allure.** Si les clients demandent surtout « quand livrez-vous ? », réparez la livraison.`,
        `**Un catalogue qui change chaque semaine.** Le temps de modéliser une pièce, elle n’est plus en vente.`,
        `**Des fiches sans dimensions.** Commencez par là. Largeur, profondeur, hauteur, poids, taille du plus grand colis.`,
      ], after: [
        `**Une photo bien prise, avec les trois cotes et la silhouette d’une personne à côté, bat une réalité augmentée mal faite.** Si vos produits ne sont encore nulle part en ligne, commencez par [créer un catalogue en ligne](${L.catalogue}) : la 3D viendra s’y accrocher ensuite.`,
      ] },
      { heading: 'Six usages, et le doute que chacun enlève', body: [
        `La même technique, six métiers. Cherchez le vôtre, et regardez la question plutôt que l’image.`,
      ], preOrdered: [
        `**Meubles et décoration : « Est-ce que ça rentre, et avec mes rideaux ? »** L’usage le plus connu. C’est l’application de décoration d’intérieur : voir un meuble chez soi avant de payer.`,
        `**Cuisines, portes, fenêtres, menuiserie : « Est-ce que j’ouvre le tiroir sans toucher le frigo ? »** Ici, l’objet bouge. Les portes du modèle doivent s’ouvrir. Pour le devis et la fabrication, voyez [le logiciel de menuiserie aluminium et PVC](${L.menuiserie}).`,
        `**Appartements sur plan : « Est-ce que notre lit entre dans la chambre 2 ? »** La maquette de l’immeuble sur la table du bureau de vente, ou le séjour vide que l’on meuble.`,
        `**Une machine d’atelier : « Peut-on encore passer avec le chariot ? »** On la pose sur le sol de l’usine avant de la commander, avec sa zone de service dessinée autour.`,
        `**Maintenance et formation : « Quelle vis, et dans quel ordre ? »** Une flèche sur la vraie machine, une étape à la fois.`,
        `**Musée, patrimoine, tourisme : « Comment était-ce ? »** Le mur revient sur ses fondations, à l’endroit exact où l’on se tient.`,
      ] },
      { heading: 'Ce que fait votre téléphone pendant que vous regardez le canapé', body: [
        `Trois gestes, répétés sans arrêt. Les comprendre suffit pour poser de bonnes questions à une société.`,
      ], preOrdered: [
        `**Il trouve une surface plate.** La caméra repère des détails qui se distinguent, le coin d’un carreau, le motif d’un tapis. Beaucoup de détails sur un même plan, c’est un sol.`,
        `**Il y accroche l’objet.** Quand vous avancez d’un pas, il recalcule où vous êtes et redessine le canapé au même endroit. C’est ce qui donne l’impression qu’il est là.`,
        `**Il le dessine à l’échelle.** Un modèle de 228 cm doit mesurer 228 cm à l’écran, à toute distance.`,
      ], after: [
        `Ce troisième point est souvent raté pour une raison simple. Sur iPhone, la visionneuse d’Apple laisse par défaut la personne [déplacer l’objet et l’agrandir avec les doigts](${L.quicklook}). Pratique pour un jouet. Dangereux pour un canapé : on le réduit un peu, « il rentre », on commande. **Pour un meuble, bloquez l’échelle.** Cela se règle, et la même page explique comment.`,
      ] },
      { heading: 'Ce qui le perd : le carrelage blanc, le noir, le miroir', body: [
        `Le téléphone s’accroche à des détails. Enlevez les détails, il flotte. Google le dit aux concepteurs : [un bureau blanc uni, une lumière faible ou trop forte, le verre et les surfaces qui reflètent limitent la détection](${L.env}).`,
        `**Changez le sol, et regardez les deux couches d’encre.** Bien accrochées, elles se superposent. Perdues, elles se séparent.`,
      ], visual: 'sol', after: [
        `Dans l’exemple, il faut 12 points utiles. Le tapis en donne 26. Le carrelage blanc, 3 ; la pièce sombre, 7. Le miroir est le plus sournois : 21 points trouvés, un beau score, mais 12 sont des reflets, et 21 − 12 = 9. **Le téléphone se croit sûr de lui, et la table s’en va.**`,
        `Or, chez nous, le carrelage clair et brillant est partout. Votre application doit donc aider la personne, et non l’accuser.`,
      ], ordered: [
        `**Une phrase, pas un manuel.** « Visez le sol et marchez doucement. »`,
        `**La raison exacte quand cela échoue.** « Il fait trop sombre », et non « erreur ».`,
        `**Un geste simple qui aide.** Poser un tapis à motifs ou un journal ouvert, allumer la lampe, s’éloigner du miroir.`,
        `**Une sortie.** Après deux essais, proposer la photo et les cotes. Personne ne doit se battre avec un téléphone pour acheter un canapé.`,
      ] },
      { heading: 'Le modèle 3D : quatre façons de l’obtenir', body: [
        `Voici le vrai travail. L’application se construit une fois. Les modèles, eux, se fabriquent un par un, et il en faut un par meuble.`,
      ], preOrdered: [
        `**Partir des fichiers de fabrication.** Si l’atelier dessine déjà sur ordinateur, les cotes sont justes. Le fichier est en revanche bien trop lourd : chaque vis y est. Il faut l’alléger.`,
        `**Modéliser d’après photos et cotes.** Une personne reconstruit le meuble avec un mètre et une vingtaine d’images. C’est souvent la voie la plus propre pour des formes simples.`,
        `**Reconstituer à partir de photos.** On tourne autour du meuble, un logiciel calcule la forme. Bon pour un fauteuil sculpté. Difficile pour le verre, le chrome, un tissu noir. L’échelle doit être donnée, elle n’est pas devinée.`,
        `**Scanner avec un capteur de profondeur.** Certains téléphones et tablettes en ont un. Utile pour une pièce ou une grosse machine, trop grossier pour un pied tourné.`,
      ], after: [
        `Demandez à qui appartiendront ces fichiers. La réponse doit être : à vous, avec les fichiers sources, pas seulement la version finale. Un modèle propre servira aussi au site, au catalogue, au showroom.`,
      ] },
      { heading: 'Le mètre ruban a le dernier mot', body: [
        `Un modèle peut être magnifique et faux de quatre centimètres. Personne ne le verra. Sauf la cliente, le jour de la livraison.`,
        `**Avant publication, quelqu’un mesure le vrai meuble, puis le modèle, et signe.** Pas la personne qui a dessiné le modèle : une autre.`,
      ], list: [
        `**Largeur, profondeur, hauteur,** hors tout, coussins compris.`,
        `**La cote qui passe la porte :** hauteur sans pieds, plus grand élément démonté, plus grand carton.`,
        `**Ce qui s’ouvre :** tiroir tiré, dossier incliné, canapé-lit déplié. Pour le client, c’est la taille réelle.`,
        `**Le point de pose.** Un pied enfoncé dans le sol de deux centimètres se remarque plus qu’un défaut de couleur.`,
        `**L’écart accepté, écrit.** À vous de le fixer, puis de le mesurer dans de vraies pièces. Ne croyez aucune promesse de précision sans mètre ruban, la nôtre non plus.`,
      ] },
      { heading: 'Léger, ou jamais ouvert : le poids des fichiers', body: [
        `Un modèle trop lourd ne s’affiche pas mal. Il ne s’affiche pas du tout, et la cliente est déjà repartie. Un réseau mobile moyen, un téléphone modeste : c’est votre cas normal, pas l’exception.`,
      ], list: [
        `**Moins de triangles.** On garde la silhouette, on peint les détails sur une image. Une couture n’a pas besoin d’être en relief.`,
        `**Des images à la bonne taille.** Une photo de tissu géante pour un accoudoir de quelques centimètres à l’écran, c’est du poids perdu.`,
        `**Un téléchargement au bon moment.** La photo et les cotes d’abord. Le modèle quand la personne le demande, avec une barre qui avance.`,
      ], after: [
        `Deux formats dominent. **GLB** est le fichier 3D compact que le web et Android savent lire. **USDZ** est celui que l’iPhone ouvre directement en réalité augmentée. On fabrique un seul modèle, et l’on exporte les deux. Pour sa propre visionneuse, Google [publie des recommandations de poids, de triangles et de textures](${L.scene}) : un bon point de départ pour écrire votre limite dans le contrat.`,
      ] },
      { heading: '40 meubles, 12 tissus : 480 fichiers ou 52', body: [
        `Chaque meuble existe en 12 tissus. La tentation est de fabriquer un fichier par combinaison. Essayez.`,
        `**Faites glisser le nombre de tissus.** Chaque point est un fichier que quelqu’un devra fabriquer, vérifier et corriger.`,
      ], visual: 'tissus', after: [
        `40 × 12 = 480 fichiers d’un côté. De l’autre, 40 modèles et 12 matières : 40 + 12 = 52. Et le pire vient après. Un tissu disparaît chez le fournisseur : 40 fichiers à reprendre, contre 1. Un pied change de forme : 12, contre 1.`,
        `**Mal rangé, votre catalogue 3D meurt de sa propre mise à jour.** Séparez la forme et la matière dès le premier meuble. Ce n’est pas une astuce maison : le format glTF, la famille du GLB, prévoit [plusieurs matières pour un même objet, avec un changement rapide à l’écran](${L.variants}).`,
        `Avec un seul tissu, remarquez-le, la méthode simple gagne : 40 fichiers contre 41. Si vous n’avez aucune variante, ne payez pas cette organisation.`,
      ] },
      { heading: 'Derrière l’image, un catalogue qui sait ce qu’il montre', body: [
        `Le modèle n’est qu’une pièce de la fiche. L’application lit un catalogue : référence, nom en français et en arabe, cotes, poids, options, prix, stock, photos, modèle, matières. S’il existe déjà dans un logiciel, on s’y relie. On ne le recopie pas.`,
        `Donnez à chaque modèle un état, visible par tous.`,
      ], preOrdered: [
        `**À modéliser.** Les photos et les cotes sont là, personne n’a commencé. Triez par nombre de questions reçues, pas par ordre alphabétique.`,
        `**À vérifier.** Le modèle existe. Le mètre n’est pas passé.`,
        `**Publié.** Vérifié, daté, avec le nom de la personne qui a signé.`,
        `**Retiré.** Le meuble n’est plus fabriqué, ou il a changé.`,
      ], after: [
        `Le dernier état est celui que l’on oublie. L’atelier élargit l’accoudoir de trois centimètres, le modèle reste l’ancien, et l’application ment en silence. **La règle : une cote modifiée dans la fiche renvoie le modèle à « à vérifier », tout seul.** Entre-temps, le client voit la photo et les nouvelles cotes.`,
      ] },
      { heading: 'La couleur : ne promettez pas ce qu’un écran ne sait pas tenir', body: [
        `Le même velours vert sera différent sur deux téléphones, et encore autre chose sous l’ampoule jaune du salon. Aucune application ne règle cela. Dites-le avant que le client ne le découvre.`,
      ], list: [
        `**Une phrase sous le tissu :** « La couleur à l’écran est indicative. Demandez un échantillon. »`,
        `**Un bouton qui envoie l’échantillon,** ou qui indique le showroom où le toucher. Pour un canapé, c’est souvent l’étape qui rassure le plus.`,
        `**Une photo du vrai tissu, à la lumière du jour,** à côté du modèle.`,
        `**La référence du tissu dans la commande,** pas seulement « vert ».`,
      ], after: [
        `La réalité augmentée répond bien à « est-ce trop foncé pour ce coin ? ». Elle répond mal à « est-ce exactement ce vert ? ». Séparez les deux, et l’on vous croira pour le premier.`,
      ] },
      { heading: 'Quatre acheteurs, quatre téléphones, une seule page', body: [
        `Tous les téléphones ne savent pas faire de réalité augmentée. Sur Android, Google certifie les modèles un par un et [publie la liste des appareils compatibles](${L.devices}). Ne demandez jamais au client s’il est dans la liste. L’application le sait, et choisit pour lui.`,
        `**Cochez ce que vous avez préparé, et voyez ce que chacun reçoit.**`,
      ], visual: 'acheteurs', after: [
        `Avec les cotes et un modèle 3D, 2 acheteurs sur 4 peuvent décider, et 1 seul voit le canapé chez soi. Ajoutez la version légère et la photo avec silhouette : 4 sur 4 peuvent décider, 2 le voient chez eux.`,
        `Essayez maintenant les cotes et la photo, sans aucun modèle : 4 sur 4 peuvent décider, 0 le voit chez soi. **Voilà l’ordre des travaux : d’abord les cotes et la photo, pour tout le monde. Ensuite la 3D, pour ceux dont le doute est l’allure.** Et décochez les cotes : plus personne ne peut décider, même avec le plus beau modèle.`,
        `La même page produit marche donc toujours, en trois marches : la réalité augmentée si le téléphone sait, sinon la visionneuse 3D, sinon la photo. La visionneuse de Google suit cette logique : sans compatibilité, [elle affiche le modèle en simple vue 3D](${L.scene}).`,
      ] },
      { heading: 'Un site ou une application ?', body: [
        `La question se tranche avec une autre : combien de fois la même personne reviendra-t-elle ? On achète rarement un canapé. On n’installe pas une application pour cela.`,
      ], list: [
        `**Depuis la page produit, sans rien installer.** Un bouton « Voir chez moi », et le téléphone ouvre sa propre visionneuse. Suffisant pour une boutique, un fabricant, un premier essai. Si vous vendez déjà en ligne, le bouton s’ajoute à [votre site e-commerce](${L.ecommerce}).`,
        `**Une application, quand il y a un travail à faire.** Mesurer une pièce, enregistrer trois pièces de la maison, poser plusieurs meubles ensemble, revenir chaque semaine.`,
        `**Une application pour vos vendeurs.** C’est souvent là que tout commence : dix tablettes que vous connaissez, plutôt que mille téléphones inconnus.`,
        `**Une application pour un showroom ou un salon sans réseau.** Les modèles attendent dans la tablette : voyez [l’application hors ligne](${L.horsligne}).`,
      ], after: [
        `Si c’est une application Android, une précision qui change vos ventes : on peut la déclarer « AR facultative ». Elle [s’installe alors aussi sur les téléphones qui ne font pas de réalité augmentée](${L.optional}). Dans l’autre cas, elle leur est refusée.`,
      ] },
      { heading: 'Le vendeur, la tablette et le salon du client', body: [
        `Imaginez la visite. Le vendeur arrive avec une tablette, pas avec trois catalogues. Il mesure le mur, pose le meuble, et laisse la famille tourner autour. La grand-mère dit : « Et la porte du balcon ? » On la voit tout de suite, la porte du balcon.`,
        `Certains iPhone et iPad savent même relever une pièce. Apple décrit un outil qui [utilise la caméra et le capteur LiDAR pour reconnaître murs, fenêtres, ouvertures et portes](${L.roomplan}). Pour une cuisine, c’est un bon brouillon. Le métreur repasse quand même avant de couper le panneau.`,
      ], list: [
        `**Une pièce enregistrée par client,** avec la date et les meubles posés.`,
        `**Deux propositions, pas dix.** On les compare d’un geste.`,
        `**Tout marche sans réseau,** et s’envoie au retour.`,
        `**Une note du vendeur :** « Interphone à gauche, ascenseur petit, pieds à dévisser. »`,
      ] },
      { heading: 'De « je le vois » à « je le commande »', body: [
        `Beaucoup d’applications de réalité augmentée s’arrêtent au moment où le client sourit. Le canapé est chez lui, il est content, et il n’y a rien à toucher.`,
      ], preOrdered: [
        `**Garder la pièce.** Le meuble, sa place, son tissu, la date. On revient demain, tout est là.`,
        `**Prendre la photo, et l’envoyer par WhatsApp.** On décide rarement seul. L’image part avec le nom du meuble et ses trois cotes écrites dessus, pour que la personne qui la reçoit ait tout.`,
        `**Répondre aux deux questions pratiques :** « Passe-t-il votre porte ? » et « Quel étage ? ». Avec les cotes de la porte, l’application fait la comparaison 72 < 78 à la place du client.`,
        `**Demander un devis ou commander.** Avec la référence du meuble, celle du tissu, les pieds choisis. Le vendeur ne redemande rien.`,
        `**Livrer avec la bonne note.** « Dévisser les pieds avant la porte. » Le livreur le lit avant de monter.`,
      ] },
      { heading: 'La caméra regarde l’intérieur d’une maison', body: [
        `Pensez à ce que filme un client qui pose un canapé : son salon, ses photos de famille, un enfant qui passe. Il vous fait confiance sans y penser. À vous d’y penser.`,
      ], list: [
        `**L’image reste sur le téléphone.** Poser un meuble n’exige pas d’envoyer la vidéo de la pièce à votre serveur.`,
        `**Elle ne part que si la personne la partage,** par un geste clair, après avoir vu ce qui part.`,
        `**L’autorisation se demande au bon moment,** quand on touche « Voir chez moi », avec une phrase honnête. Un refus mène à la visionneuse 3D, pas à une porte fermée.`,
        `**Une pièce enregistrée se supprime,** et elle disparaît vraiment.`,
        `**Les mesures d’audience ne contiennent aucune image.** « Meuble 14 posé, 40 secondes » suffit.`,
      ], after: [
        `Le reste, comptes, accès et mises à jour, suit les règles de toute [application bien sécurisée](${L.secu}).`,
      ] },
      { heading: 'Vendre un appartement qui n’existe pas encore', body: [
        `Un plan se lit mal. Les acheteurs hochent la tête, puis rentrent chez eux et se demandent si la table entre dans la cuisine. Pour l’immobilier, la chaîne est toujours la même : **le plan devient un modèle, le modèle devient une visite.**`,
      ], preOrdered: [
        `**La maquette sur la table.** L’immeuble entier, posé en réalité augmentée au bureau de vente. On trouve son étage, on voit de quel côté vient le soleil.`,
        `**La visite virtuelle 3D.** Le logement, pièce par pièce, depuis un canapé à Lyon ou à Oran. Pour des acheteurs éloignés, c’est l’outil le plus utile, avant la réalité augmentée.`,
        `**Le salon grandeur nature.** Sur un terrain vide ou dans une grande salle, on marche dans les murs. Impressionnant, plus fragile : il faut de la place et un sol que le téléphone comprend.`,
        `**La pièce vide que l’on meuble.** Une fois le gros œuvre visitable, la réalité augmentée reprend tout son sens.`,
      ], after: [
        `**Ce qui doit coller au plan, c’est tout ce que l’acheteur peut mesurer :** surfaces, hauteurs, portes, fenêtres, poteaux. Le poteau oublié dans le séjour est la pire surprise. Les meubles, eux, sont un décor, et l’écran le dit. La mention « illustration non contractuelle » et ses effets sont une question pour votre propre conseil.`,
        `Quand le plan change, la visite change le jour même, ou elle est retirée. Pour suivre les acquéreurs et le chantier, voyez [vendre sur plan à la diaspora](${L.promoteur}).`,
      ] },
      { heading: 'Une machine, un geste, un monument', body: [
        `Hors du commerce, la réalité augmentée sert à montrer ce que l’on ne peut pas déplacer.`,
      ], list: [
        `**La machine avant la commande.** On la pose dans l’atelier avec ses portes ouvertes, son bras au maximum, l’espace pour la personne qui la répare. On découvre le poteau, ou le portail trop bas, avant le transporteur.`,
        `**Le geste de maintenance.** Une étape, une flèche, une photo de ce que l’on doit voir quand c’est réussi. Avec des mains sales et des gants, il faut de gros boutons, ou la voix. Les consignes de sécurité restent celles de votre entreprise.`,
        `**La formation.** On s’entraîne sur la machine virtuelle avant de toucher la vraie. Pour les cours et le suivi des élèves, voyez [la plateforme de formation en ligne](${L.formation}).`,
        `**Le patrimoine.** Le visiteur se place au point marqué au sol, et la salle disparue revient. Montrez clairement ce qui est attesté et ce qui est supposé : un trait plein, un trait en points. Dehors, prévoyez le plein soleil et l’absence de réseau.`,
      ], after: [
        `Une question avant de commander : **une affiche bien dessinée, collée sur la machine, ferait-elle le même travail ?** Parfois oui. Dans ce cas, imprimez-la.`,
      ] },
      { heading: 'Les technologies, en mots simples', body: [
        `Vous n’avez pas à choisir seul. Mais vous devez comprendre la réponse que l’on vous donnera.`,
      ], list: [
        `**Le natif.** ARKit pour l’iPhone, ARCore pour Android. Le meilleur contrôle, et deux applications à écrire. Le bon choix quand la réalité augmentée est le cœur du produit. Voyez aussi [créer une application iPhone](${L.iphone}).`,
        `**Flutter ou React Native, avec un module natif pour la scène.** Une seule application pour le catalogue, le compte, la commande. Seul l’écran de réalité augmentée est écrit à part. Souvent le plus raisonnable pour vendre des meubles : [Flutter ou React Native, comment choisir](${L.flutter}).`,
        `**Unity.** Un moteur de jeu. Excellent pour des machines qui bougent, des formations, une reconstitution riche. Lourd pour poser un canapé. C’est aussi l’outil fréquent des [jeux mobiles](${L.jeu}).`,
        `**Le web avec la visionneuse du téléphone.** La page ouvre l’outil d’Apple ou de Google. Peu de code, rien à installer, peu de liberté. Très bon premier pas.`,
        `**Le web avec WebXR.** La scène se joue dans le navigateur, avec vos propres boutons. MDN prévient que [WebXR ne fonctionne pas dans certains des navigateurs les plus utilisés](${L.mdn}). À réserver aux cas où vous connaissez les appareils.`,
      ] },
      { heading: 'Pour la personne qui s’occupe de l’informatique', body: [
        `Sept conseils à lui transmettre. Ils évitent la plupart des mauvaises surprises.`,
      ], list: [
        `**Une seule unité : le mètre.** Et un test automatique qui compare la boîte du modèle aux cotes de la fiche. Un écart, et la publication est refusée.`,
        `**L’origine au sol, au centre, face avant dans un sens fixe.** Pour toute la collection.`,
        `**Le fichier source est rangé et numéroté,** le GLB et l’USDZ sont fabriqués à partir de lui, jamais retouchés à la main.`,
        `**Une adresse de fichier par version.** Sinon, le téléphone garde l’ancien canapé en mémoire.`,
        `**Mesurez les capacités, pas les marques.** L’appareil sait-il faire de la RA ? A-t-il la place ? Le réseau suit-il ? Puis choisissez la marche.`,
        `**Surveillez la chaleur et la batterie.** Une scène que l’on garde dix minutes à la main n’est pas une scène de démonstration.`,
        `**Testez avec les téléphones de vos clients,** achetés ici, et pas seulement avec celui du développeur.`,
      ] },
      { heading: 'Est-ce que cela fait vendre ? Comparez honnêtement', body: [
        `On vous montrera un beau tableau : « Ceux qui ouvrent la réalité augmentée achètent davantage. » Peut-être. Mais ceux qui l’ouvrent étaient déjà les plus intéressés. Le tableau ne prouve rien.`,
      ], preOrdered: [
        `**Comptez quatre choses.** Combien voient le bouton, combien l’ouvrent, combien posent vraiment le meuble, combien commandent.`,
        `**Comptez les retours, avec leur raison.** « Trop grand » et « ne passe pas la porte » sont vos deux chiffres. Notez-les dès aujourd’hui, avant l’application, sinon vous n’aurez rien à comparer.`,
        `**Comparez des choses comparables.** Pendant une période, montrez le bouton à la moitié des visiteurs, tirés au hasard. Ou équipez la moitié des meubles, en choisissant des paires semblables.`,
        `**Écoutez les échecs.** « Surface non trouvée » sur un tiers des essais n’est pas un détail, c’est votre prochaine tâche.`,
        `**Décidez avant.** Écrivez le résultat qui vous ferait continuer, et celui qui vous ferait arrêter.`,
      ] },
      { heading: 'L’IA : un bon brouillon, jamais le mètre', body: [
        `L’IA change vraiment une partie de ce travail. Pas celle que l’on croit.`,
      ], list: [
        `**Le premier jet d’un modèle.** À partir de quelques photos, elle propose une forme et des matières. Une personne corrige, puis on mesure. Sur les formes simples, cela peut faire gagner du temps.`,
        `**La recherche par photo.** « J’ai vu ce fauteuil chez une amie. » L’application propose les trois plus proches de votre catalogue.`,
        `**Des idées pour la pièce.** Trois ambiances avec vos propres produits, en stock. Présentées comme des idées, pas comme une photo de chez soi.`,
        `**L’aide à la fiche.** Un titre, une description en français et en arabe, relus par vous.`,
      ], after: [
        `**Elle ne décide jamais d’une dimension.** Une cote absente reste absente, et l’écran l’affiche. Une image générée d’un salon meublé est jolie et ne prouve rien : le canapé y a la taille que l’image a bien voulu lui donner. Pour ajouter ces fonctions sans tout refaire, voyez [mettre de l’IA dans une application](${L.iaapp}) et [notre travail sur l’IA](${L.ai}).`,
      ] },
      { heading: 'Construire : trois meubles, dix maisons, un mètre', body: [
        `Créer une application de réalité augmentée ne commence pas par un logo. Cela commence par trois meubles et des salons ordinaires.`,
      ], preOrdered: [
        `**Trois meubles, dix maisons.** Un grand, un petit, un brillant. On pose, on mesure à l’écran, on mesure au sol. Preuve : le tableau des écarts, en centimètres, y compris là où cela a échoué.`,
        `**Le doute.** Preuve : dix personnes qui hésitaient disent, sans aide, si le meuble entre et passe la porte.`,
        `**La page produit avec ses trois marches.** Preuve : la même page ouverte sur quatre téléphones, dont un ancien, et chacun peut décider.`,
        `**La chaîne des modèles.** Preuve : une personne de votre équipe fait passer un meuble de « à modéliser » à « publié », et une cote modifiée renvoie bien le modèle en vérification.`,
        `**Les tissus.** Preuve : un tissu retiré, une seule correction, toute la collection à jour.`,
        `**De la scène à la commande.** Preuve : une commande arrive avec le meuble, le tissu, la photo et la note « pieds à dévisser ».`,
        `**Le reste du catalogue, par vagues,** en commençant par les meubles qui provoquent le plus de questions.`,
        `**La mesure.** Preuve : une comparaison honnête, et la décision de continuer ou non.`,
      ], after: [
        `**Si la première preuve échoue, vous n’avez perdu que trois modèles.** C’est exactement à cela qu’elle sert.`,
      ] },
      { heading: 'Une page à envoyer à toute société', body: [
        `Recopiez, complétez, envoyez la même à chacune. Une page suffit pour recevoir des réponses comparables.`,
      ], preOrdered: [
        `**Le doute à enlever,** en une phrase, avec les mots de vos clients.`,
        `**Ce qu’il vous coûte :** visites inutiles, retours, ventes perdues. Une estimation honnête suffit.`,
        `**Trois produits réels,** avec photos, cotes et poids. Un facile, un grand, un difficile.`,
        `**Le nombre de produits, de variantes, et le rythme des nouveautés.**`,
        `**Ce qui existe :** fichiers de fabrication, photos, site, logiciel de stock.`,
        `**Qui s’en sert :** le client chez lui, le vendeur en visite, le visiteur sur place.`,
        `**Les téléphones et le réseau** de ces personnes.`,
        `**Les langues.** En arabe, l’écran se lit de droite à gauche, et « 228 cm » doit rester lisible : voyez [une application en arabe et en français](${L.arabe}).`,
        `**La suite attendue :** devis, commande, rendez-vous, simple photo partagée.`,
        `**Qui mesure et qui signe les modèles** chez vous.`,
        `**La première preuve demandée :** trois produits, dix lieux, un mètre ruban.`,
      ], after: [
        `Pour comparer ensuite trois devis ligne à ligne, voyez [le cahier des charges d’une application](${L.cahier}).`,
      ] },
      { heading: 'Les meilleures entreprises pour créer une application de réalité augmentée en Algérie', body: [
        `Nous ne classons personne, et nous le disons clairement : **nous n’avons pas vérifié lesquelles de ces sociétés ont déjà fait de la réalité augmentée.** Ces listes citent leurs sources. Elles vous donnent des noms à appeler. À vous de demander une démonstration.`,
      ], list: [
        `**Pour une application Android et iPhone :** les [entreprises de développement d’applications](${L.topApp}).`,
        `**Pour un projet avec un catalogue et des règles à vous :** le [développement de logiciel sur mesure](${L.surMesure}).`,
        `**Pour un bouton sur votre site :** les [agences de création de site web](${L.topWeb}).`,
        `**Pour la recherche par photo ou l’aide à la modélisation :** les [entreprises d’IA](${L.iaList}).`,
        `**Pour un promoteur :** les [logiciels de promotion immobilière](${L.immoList}).`,
        `**Pour vendre d’abord en ligne :** [créer une boutique en ligne](${L.shopList}).`,
      ], after: [
        `Posez ces sept questions à chacune, la nôtre comprise.`,
      ], ordered: [
        `**« Posez ce meuble dans cette pièce, maintenant, et donnez-moi le mètre. »**`,
        `**« Que se passe-t-il sur un carrelage blanc ? »** Faites-le devant moi.`,
        `**« Que voit une personne dont le téléphone ne sait pas faire ? »**`,
        `**« Qui fabrique les modèles, qui les vérifie, et à qui sont les fichiers sources ? »**`,
        `**« Je change un tissu. Combien de fichiers touchez-vous ? »**`,
        `**« Où part l’image de mon salon ? »** La bonne réponse est : nulle part.`,
        `**« Pour mon cas, qu’est-ce qui serait plus simple que la réalité augmentée ? »** Méfiez-vous si la réponse est « rien ».`,
      ] },
      { heading: 'Symloop : on commence par votre doute et trois objets', body: [
        `Symloop est une société de logiciel à Alger et à Sétif, avec plus de 100 projets livrés. Elle construit des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA.`,
        `Voici ce que vous recevez.`,
      ], list: [
        `**Un périmètre écrit avant de commencer :** le doute à enlever, les produits de la première vague, l’écart accepté, ce que voit un téléphone ancien.`,
        `**Une démonstration toutes les deux semaines,** avec vos objets, et un mètre à la main.`,
        `**Le code et les comptes à votre nom.** Pour les modèles 3D, faites écrire la même règle dans le périmètre.`,
        `**Une IA privée si vous en avez besoin,** sur vos serveurs ou en Europe.`,
        `**Une note de 5,0 sur Clutch,** à lire par vous-même.`,
      ], after: [
        `Voyez notre travail sur les [applications mobiles](${L.mobile}) et le [développement de logiciels](${L.soft}). Puis [écrivez-nous](${L.contact}) avec trois produits, leurs cotes et la question que vos clients posent toujours. Si une bonne photo suffit, nous vous le dirons.`,
      ] },
      { heading: 'Questions fréquentes', faq: [
        { q: 'Comment créer une application de réalité augmentée ?', a: `Choisissez un doute précis à enlever. Prenez trois produits réels, faites leurs modèles 3D aux vraies dimensions, et posez-les dans dix lieux ordinaires avec un mètre à la main. Si le résultat tient, construisez la page produit, le catalogue, la version pour téléphones sans RA, puis la commande.` },
        { q: 'Existe-t-il des applications de réalité augmentée gratuites ou prêtes à l’emploi ?', a: `Oui. Des applications gratuites montrent des objets, et des services prêts ajoutent un bouton 3D à une boutique. Pour quelques produits sans règle particulière, essayez-les d’abord. Vérifiez l’échelle bloquée, l’arabe, le propriétaire des fichiers 3D et ce que voit un téléphone sans RA.` },
        { q: 'Quels téléphones sont compatibles avec la réalité augmentée ?', a: `Sur Android, ceux de la liste publiée par Google, qui certifie les modèles un par un. Sur iPhone, les modèles assez récents. Une bonne application vérifie toute seule, et propose une vue 3D ou une photo avec les cotes aux autres téléphones.` },
        { q: 'Faut-il une application ou un site web suffit-il ?', a: `Le site suffit quand la personne achète une fois : un bouton sur la page produit ouvre la visionneuse du téléphone, sans installation. L’application se justifie pour mesurer des pièces, les enregistrer, revenir souvent, équiper des vendeurs ou travailler sans réseau.` },
        { q: 'Qui fabrique les modèles 3D de mes produits ?', a: `Trois possibilités : votre atelier, à partir de ses fichiers de fabrication à alléger ; la société qui construit l’application ; ou un modeleur 3D indépendant. Dans tous les cas, une autre personne mesure le vrai produit avant publication, et les fichiers sources vous appartiennent.` },
        { q: 'Quelle différence entre visite virtuelle et réalité augmentée ?', a: `La visite virtuelle vous emmène dans un lieu où vous n’êtes pas, par exemple un appartement pas encore construit. La réalité augmentée ajoute un objet là où vous êtes, par exemple un canapé dans votre salon. Pour un acheteur éloigné, la visite virtuelle est souvent plus utile.` },
        { q: 'Est-ce que ça marche sans connexion ?', a: `Oui, dans une application qui a déjà téléchargé les modèles : poser un meuble se calcule sur le téléphone. C’est utile pour un vendeur en visite ou un salon. Depuis une page web, il faut du réseau au moins pour ouvrir la page et recevoir le modèle.` },
        { q: 'L’application peut-elle être en arabe et en français ?', a: `Oui, et il vaut mieux le prévoir dès le premier écran. Les textes, les consignes de la caméra et les fiches existent dans les deux langues. En arabe, l’écran se lit de droite à gauche, et les cotes comme 228 cm gardent leur ordre normal.` },
        { q: 'Les dimensions affichées sont-elles exactes ?', a: `Le modèle peut être exact si quelqu’un l’a mesuré. Sa pose dans la pièce dépend du téléphone, du sol et de la lumière. L’écart doit donc être mesuré dans de vraies pièces dès la première preuve. Pour passer une porte, fiez-vous toujours aux cotes écrites.` },
        { q: 'Peut-on montrer un appartement avant sa construction ?', a: `Oui. À partir des plans, on fabrique un modèle, puis une visite virtuelle 3D, et parfois une maquette posée sur une table en réalité augmentée. Surfaces, portes et poteaux doivent suivre le plan à jour. Les mentions à écrire se vérifient avec votre conseil.` },
        { q: 'La caméra envoie-t-elle des images de chez moi ?', a: `Elle n’a pas besoin de le faire. Poser un objet se calcule sur le téléphone. Une application bien construite garde l’image sur l’appareil, et ne l’envoie que si vous la partagez vous-même. Posez la question avant d’acheter ou de commander une application.` },
        { q: 'Quelle est la meilleure entreprise pour créer une application de réalité augmentée en Algérie ?', a: `Celle qui pose votre produit dans votre pièce, vous tend le mètre, montre ce qui se passe sur un carrelage blanc et sur un téléphone ancien, et vous dit quand une photo suffit. Comparez trois sociétés avec les sept questions de cette page. Symloop, à Alger et à Sétif, répond aux mêmes.` },
      ] },
    ],
    pullQuotes: [
      { after: 3, text: 'L’effet dure dix secondes. Le bon centimètre fait vendre.' },
      { after: 10, text: 'L’application se construit une fois. Les modèles, eux, se mesurent un par un.' },
      { after: 19, text: 'Une réalité augmentée qui s’arrête au sourire du client n’a rien vendu.' },
    ],
    cta: { eyebrow: 'Trois objets, dix lieux, un mètre', title: 'Quelle question vos clients posent-ils avant de dire « je vais réfléchir » ?', body: 'Envoyez-la-nous, avec trois produits et leurs cotes. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: '/blog/creer-une-visite-virtuelle-algerie-2027-360-immobilier-hotel-musee-application-logiciel/', kind: 'Visite virtuelle', name: 'Créer une visite virtuelle : 360, immobilier, hôtel, musée' },
      { href: L.catalogue, kind: 'Catalogue', name: 'Créer un catalogue en ligne toujours à jour' },
      { href: L.config, kind: 'Configurateur', name: 'Produit sur mesure : options, contraintes, devis' },
      { href: L.ecommerce, kind: 'E-commerce', name: 'Créer un site e-commerce : livraison, retours' },
      { href: L.promoteur, kind: 'Immobilier', name: 'Vendre sur plan : l’espace acquéreur' },
      { href: L.flutter, kind: 'Mobile', name: 'Flutter ou React Native : comment choisir' },
      { href: L.menuiserie, kind: 'Menuiserie', name: 'Logiciel de menuiserie : devis par châssis' },
    ] },
  },
  en: {
    kind: 'Augmented reality · Furniture, apartment, machine · Algeria · 2027',
    title: 'Augmented reality app in Algeria (2027): building an AR app that answers “will it fit in my home?”',
    dek: 'Nobody buys a sofa because it spins on a screen. They buy it when one doubt disappears: does it fit against that wall, does it go through the door, does it suit the curtains? Here is when an augmented reality app is worth building, when a good photo is enough, and how the work is done.',
    publishedAt: 'December 2026', readTime: '25 min read', author: 'Symloop', about: ['Augmented reality app', 'Augmented reality app development', 'AR app development', 'Augmented reality in Algeria', '3D app', '3D virtual tour', '3D configurator', 'Interior design app', 'See furniture at home', '3D model', 'Off-plan property'],
    intro: [
      `**An augmented reality app is worth building when it removes one doubt, a single one, that costs you a visit, a return or a lost sale today.** Otherwise a good photo with the dimensions does better. That is the whole idea of this page.`,
      `Perhaps you make or sell furniture, kitchens, doors or lighting, and your customers hesitate because they cannot picture the piece at home. Or you sell apartments that are not built yet. Or you want to show a machine, a gesture or a vanished monument in the place where it should stand. Or you have an idea for an AR app, in Algeria or from abroad. This page is for all four of you.`,
      `**If you are only looking for a free app to download, this page will not help you:** it explains how to have one built. The example that follows is constructed: the workshop, the sofa, the buyers and the anchor points are invented for the arithmetic. The official pages quoted were read in December 2026.`,
    ],
    sections: [
      { heading: 'The sofa fits the wall. It does not go through the door.', body: [
        `A workshop sells 40 pieces of furniture. A customer is looking at a three-seat sofa, 228 cm wide. Their wall measures 240 cm. They took out a tape and did the sum: 240 − 228 = 12. It fits. And yet they do not buy. Something bothers them, and the handsome photo has no answer.`,
        `They are right to hesitate. The door of their flat has an opening 78 cm wide and 204 cm high. The sofa is 92 cm deep and 80 cm high. **Upright or on its back, with its legs on, it stays on the landing.** With the legs unscrewed, its height drops to 72 cm. Lay it on its back, and it goes in.`,
        `**Slide the width of the sofa.** The wall changes its mind. The door never does.`,
      ], visual: 'mur', after: [
        `At 228 cm, 6 cm are left on each side. At 240 cm, zero. At 264 cm, 264 − 240 = 24: it runs into the door. And at the bottom of the figure, always the same truth: 80 > 78, 72 < 78.`,
        `The photo said none of that. **A 3D model at real scale, plus three written numbers, says it all.** The “wow” lasts ten seconds. The right centimetre is what sells, and it spares you the lorry that drives back full.`,
        `One limit, to be honest: after the door there is sometimes a narrow corridor or a turn in the stairs. The 228 cm of length then count too. A skilled mover sometimes gains two centimetres by pivoting: do not sell anything on that. A good product sheet says so: “Measure the way in, not only the wall.”`,
      ] },
      { heading: 'Augmented reality: a definition, and four neighbours not to confuse it with', body: [
        `**Augmented reality places a virtual object in the real room, seen through the phone’s camera, at its real size, and the object stays put when you walk around it.** Three things matter: the real room, the real size, the place that does not move.`,
        `Many projects ask for “AR” and need something else, often something simpler.`,
      ], list: [
        `**Virtual reality** replaces everything you see, with a headset. It removes the doubt “what will a place I cannot visit look like?”.`,
        `**A 3D viewer** turns the object on a neutral background. It answers “what does the back look like?”. It works on almost any phone.`,
        `**A 360° virtual tour** puts you inside a place, from one point to the next. It answers “how do the rooms relate to each other?”.`,
        `**A 3D configurator** changes the fabric, the legs, the handle. It answers “and in blue, with wooden legs?”. If your options also change the quote, see [the configurator for made-to-measure products](${L.config}).`,
      ], after: [
        `These tools combine. The same 3D model can serve all four. But build only one to begin with: the one that removes the most expensive doubt.`,
      ] },
      { heading: 'Start from the doubt, not from the technology', body: [
        `Write down the last five questions customers asked you before saying “I’ll think about it”. The right tool is in those sentences.`,
        `**Choose a doubt, and turn the page of the catalogue.**`,
      ], visual: 'doute', after: [
        `Of these five doubts, 2 call for augmented reality: the size, and the match with what the buyer already owns. The other three are better settled by a 3D configurator, a virtual tour, or a video shot with care. **A badly chosen doubt gives you a handsome app that nobody opens twice.**`,
      ] },
      { heading: 'When you should not build one', body: [
        `Better to say it here, before the first quote. Augmented reality is a poor choice in these cases.`,
      ], list: [
        `**A small item that is easy to return.** A bedside lamp, a cushion, a vase: people order it, look at it, bring it back. The doubt costs next to nothing.`,
        `**A product bought on its specification.** A circuit breaker, a pump, a tyre: the buyer wants a reference and a dimensioned drawing.`,
        `**No doubt about size or looks.** If customers mostly ask “when do you deliver?”, fix the delivery.`,
        `**A range that changes every week.** By the time a piece is modelled, it is no longer on sale.`,
        `**Product sheets without dimensions.** Start there. Width, depth, height, weight, size of the largest parcel.`,
      ], after: [
        `**A well-taken photo, with the three dimensions and the silhouette of a person beside it, beats badly made augmented reality.** If your products are not online anywhere yet, begin by [building an online catalogue](${L.catalogue}): the 3D will hang on it later.`,
      ] },
      { heading: 'Six uses, and the doubt each one removes', body: [
        `One technique, six trades. Find yours, and look at the question rather than at the picture.`,
      ], preOrdered: [
        `**Furniture and decoration: “Will it fit, and does it go with my curtains?”** The best-known use. This is the interior design app: see a piece of furniture at home before paying.`,
        `**Kitchens, doors, windows, joinery: “Can I open the drawer without hitting the fridge?”** Here the object moves. The doors of the model must open. For the quote and the production, see [software for aluminium and PVC joinery](${L.menuiserie}).`,
        `**Off-plan apartments: “Will our bed go into bedroom 2?”** The model of the building on the table of the sales office, or the empty living room that you furnish.`,
        `**A workshop machine: “Can the forklift still get past?”** You stand it on the factory floor before ordering it, with its service area drawn around it.`,
        `**Maintenance and training: “Which screw, and in what order?”** An arrow on the real machine, one step at a time.`,
        `**Museum, heritage, tourism: “What was it like?”** The wall rises again on its foundations, exactly where the visitor is standing.`,
      ] },
      { heading: 'What your phone does while you look at the sofa', body: [
        `Three gestures, repeated without a pause. Understanding them is enough to ask a company good questions.`,
      ], preOrdered: [
        `**It finds a flat surface.** The camera spots details that stand out, the corner of a tile, the pattern of a rug. Many details on one plane make a floor.`,
        `**It fastens the object to it.** When you take a step, it works out again where you are and redraws the sofa in the same spot. That is what gives the impression that it is there.`,
        `**It draws it to scale.** A 228 cm model must measure 228 cm on the screen, from any distance.`,
      ], after: [
        `That third point is often missed, for a simple reason. On an iPhone, Apple’s viewer by default lets the person [move the object and scale it with their fingers](${L.quicklook}). Handy for a toy. Dangerous for a sofa: they shrink it a little, “it fits”, they order. **For furniture, lock the scale.** It is a setting, and the same page explains how.`,
      ] },
      { heading: 'What defeats it: white tiles, darkness, mirrors', body: [
        `The phone holds on to details. Take the details away and it floats. Google tells designers so: [a plain white desk, light that is too dim or too bright, glass and reflective surfaces limit detection](${L.env}).`,
        `**Change the floor, and watch the two layers of ink.** Well anchored, they line up. Lost, they come apart.`,
      ], visual: 'sol', after: [
        `In the example, 12 useful points are needed. The rug gives 26. The white tiles, 3; the dim room, 7. The mirror is the sly one: 21 points found, a fine score, but 12 are reflections, and 21 − 12 = 9. **The phone feels sure of itself, and the table wanders off.**`,
        `Now, light and shiny tiles are everywhere in Algerian homes. So your app has to help the person, not blame them.`,
      ], ordered: [
        `**One sentence, not a manual.** “Aim at the floor and walk slowly.”`,
        `**The exact reason when it fails.** “It is too dark”, not “error”.`,
        `**A simple gesture that helps.** Lay down a patterned rug or an open newspaper, turn on the lamp, step away from the mirror.`,
        `**A way out.** After two attempts, offer the photo and the dimensions. Nobody should have to fight a phone to buy a sofa.`,
      ] },
      { heading: 'The 3D model: four ways to get one', body: [
        `This is the real work. The app is built once. The models are made one by one, and you need one per piece.`,
      ], preOrdered: [
        `**Start from the production files.** If the workshop already draws on a computer, the dimensions are right. The file, however, is far too heavy: every screw is in it. It has to be slimmed down.`,
        `**Model from photos and dimensions.** Someone rebuilds the piece with a tape measure and about twenty pictures. This is often the cleanest route for simple shapes.`,
        `**Reconstruct from photos.** You walk around the piece, and software works out the shape. Good for a carved armchair. Difficult for glass, chrome or black fabric. The scale has to be given, it is not guessed.`,
        `**Scan with a depth sensor.** Some phones and tablets have one. Useful for a room or a large machine, too coarse for a turned leg.`,
      ], after: [
        `Ask who will own these files. The answer must be: you, with the source files, not only the final version. A clean model will also serve the website, the catalogue and the showroom.`,
      ] },
      { heading: 'The tape measure has the last word', body: [
        `A model can be magnificent and four centimetres wrong. Nobody will see it. Except the customer, on delivery day.`,
        `**Before publication, someone measures the real piece, then the model, and signs.** Not the person who drew the model: someone else.`,
      ], list: [
        `**Width, depth, height,** overall, cushions included.`,
        `**The dimension that goes through the door:** height without legs, largest part once dismantled, largest box.`,
        `**Whatever opens:** drawer pulled out, back reclined, sofa bed unfolded. For the customer, that is the real size.`,
        `**The point where it touches the floor.** A leg sunk two centimetres into the ground is more visible than a wrong colour.`,
        `**The accepted deviation, in writing.** You set it, then you measure it in real rooms. Believe no promise of accuracy without a tape measure, ours included.`,
      ] },
      { heading: 'Light, or never opened: the weight of the files', body: [
        `A model that is too heavy does not display badly. It does not display at all, and the customer has already gone. An average mobile network, a modest phone: that is your normal case, not the exception.`,
      ], list: [
        `**Fewer triangles.** Keep the silhouette, paint the details on an image. A seam does not need to stand out in relief.`,
        `**Images of the right size.** A giant photo of fabric for an armrest that takes a few centimetres on screen is wasted weight.`,
        `**A download at the right moment.** The photo and the dimensions first. The model when the person asks for it, with a bar that moves.`,
      ], after: [
        `Two formats dominate. **GLB** is the compact 3D file that the web and Android can read. **USDZ** is the one an iPhone opens directly in augmented reality. You make a single model and export both. For its own viewer, Google [publishes recommendations on size, triangles and textures](${L.scene}): a good starting point for writing your limit into the contract.`,
      ] },
      { heading: '40 pieces, 12 fabrics: 480 files or 52', body: [
        `Each piece comes in 12 fabrics. It is tempting to make one file per combination. Try it.`,
        `**Slide the number of fabrics.** Every dot is a file that somebody will have to make, check and correct.`,
      ], visual: 'tissus', after: [
        `40 × 12 = 480 files on one side. On the other, 40 models and 12 materials: 40 + 12 = 52. And the worst comes later. The supplier drops a fabric: 40 files to redo, against 1. A leg changes shape: 12, against 1.`,
        `**Badly organised, your 3D catalogue dies of its own updates.** Separate shape and material from the very first piece. This is not a house trick: the glTF format, the family GLB belongs to, provides for [several materials on one object, with a quick switch on screen](${L.variants}).`,
        `With a single fabric, note it, the simple method wins: 40 files against 41. If you have no variants, do not pay for this organisation.`,
      ] },
      { heading: 'Behind the picture, a catalogue that knows what it is showing', body: [
        `The model is only one part of the product sheet. The app reads a catalogue: reference, name in French and Arabic, dimensions, weight, options, price, stock, photos, model, materials. If it already lives in a piece of software, you connect to it. You do not copy it.`,
        `Give every model a state that everybody can see.`,
      ], preOrdered: [
        `**To model.** The photos and dimensions are there, nobody has started. Sort by number of questions received, not alphabetically.`,
        `**To check.** The model exists. The tape measure has not been out yet.`,
        `**Published.** Checked, dated, with the name of the person who signed.`,
        `**Withdrawn.** The piece is no longer made, or it has changed.`,
      ], after: [
        `The last state is the one people forget. The workshop widens the armrest by three centimetres, the model stays as it was, and the app lies in silence. **The rule: a dimension changed on the sheet sends the model back to “to check”, by itself.** In the meantime, the customer sees the photo and the new dimensions.`,
      ] },
      { heading: 'Colour: do not promise what a screen cannot keep', body: [
        `The same green velvet will differ on two phones, and be something else again under the yellow bulb of the living room. No app fixes that. Say so before the customer finds out.`,
      ], list: [
        `**One sentence under the fabric:** “The colour on screen is indicative. Ask for a sample.”`,
        `**A button that sends the sample,** or shows the showroom where it can be touched. For a sofa, this is often the step that reassures most.`,
        `**A photo of the real fabric, in daylight,** next to the model.`,
        `**The fabric reference in the order,** not just “green”.`,
      ], after: [
        `Augmented reality is good at “is it too dark for that corner?”. It is bad at “is it exactly this green?”. Keep the two apart, and people will believe you on the first.`,
      ] },
      { heading: 'Four buyers, four phones, a single page', body: [
        `Not every phone can do augmented reality. On Android, Google certifies models one by one and [publishes the list of supported devices](${L.devices}). Never ask customers whether they are on the list. The app knows, and chooses for them.`,
        `**Tick what you have prepared, and see what each person gets.**`,
      ], visual: 'acheteurs', after: [
        `With the dimensions and a 3D model, 2 buyers out of 4 can decide, and only 1 sees the sofa at home. Add the light version and the photo with a silhouette: 4 out of 4 can decide, 2 see it at home.`,
        `Now try the dimensions and the photo, with no model at all: 4 out of 4 can decide, 0 see it at home. **That is the order of work: first the dimensions and the photo, for everybody. Then the 3D, for those whose doubt is about looks.** And untick the dimensions: nobody can decide any more, even with the finest model.`,
        `So the same product page always works, in three steps: augmented reality if the phone can, otherwise the 3D viewer, otherwise the photo. Google’s own viewer follows this logic: without support, [it shows the model in a plain 3D view](${L.scene}).`,
      ] },
      { heading: 'A website or an app?', body: [
        `Another question settles it: how many times will the same person come back? People seldom buy a sofa. They do not install an app for it.`,
      ], list: [
        `**From the product page, with nothing to install.** A “See it at home” button, and the phone opens its own viewer. Enough for a shop, a maker, a first trial. If you already sell online, the button is added to [your e-commerce site](${L.ecommerce}).`,
        `**An app, when there is work to do.** Measuring a room, saving three rooms of the house, placing several pieces together, coming back every week.`,
        `**An app for your sales team.** This is often where it all starts: ten tablets you know, rather than a thousand phones you do not.`,
        `**An app for a showroom or a fair with no network.** The models wait inside the tablet: see [the offline app](${L.horsligne}).`,
      ], after: [
        `For an Android app, one detail changes your sales: it can be declared “AR Optional”. It then [also installs on phones that do not do augmented reality](${L.optional}). Declared the other way, it is refused to them.`,
      ] },
      { heading: 'The salesperson, the tablet and the customer’s living room', body: [
        `Picture the visit. The salesperson arrives with a tablet, not with three catalogues. They measure the wall, place the piece, and let the family walk around it. The grandmother says: “What about the balcony door?” Everybody sees it at once, the balcony door.`,
        `Some iPhones and iPads can even survey a room. Apple describes a tool that [uses the camera and the LiDAR sensor to identify walls, windows, openings and doors](${L.roomplan}). For a kitchen, it is a good draft. The fitter still measures again before cutting the panel.`,
      ], list: [
        `**One saved room per customer,** with the date and the pieces placed.`,
        `**Two proposals, not ten.** Compared with one gesture.`,
        `**Everything works without a network,** and is sent on the way back.`,
        `**A note from the salesperson:** “Doorbell on the left, small lift, legs to unscrew.”`,
      ] },
      { heading: 'From “I see it” to “I order it”', body: [
        `Many augmented reality apps stop at the moment the customer smiles. The sofa is in their home, they are happy, and there is nothing to press.`,
      ], preOrdered: [
        `**Keep the room.** The piece, its place, its fabric, the date. They come back tomorrow and it is all there.`,
        `**Take the photo, and send it by WhatsApp.** People seldom decide alone. The picture leaves with the name of the piece and its three dimensions written on it, so that whoever receives it has everything.`,
        `**Answer the two practical questions:** “Will it go through your door?” and “Which floor?”. Given the size of the door, the app makes the comparison 72 < 78 for the customer.`,
        `**Ask for a quote or order.** With the reference of the piece, that of the fabric, and the legs chosen. The salesperson asks for nothing twice.`,
        `**Deliver with the right note.** “Unscrew the legs before the door.” The delivery team reads it before going up.`,
      ] },
      { heading: 'The camera is looking at the inside of a home', body: [
        `Think of what a customer films when placing a sofa: their living room, their family photos, a child walking past. They trust you without thinking about it. It is up to you to think about it.`,
      ], list: [
        `**The picture stays on the phone.** Placing a piece of furniture does not require sending video of the room to your server.`,
        `**It leaves only if the person shares it,** with a clear gesture, after seeing what is being sent.`,
        `**Permission is asked at the right moment,** when they press “See it at home”, with an honest sentence. A refusal leads to the 3D viewer, not to a closed door.`,
        `**A saved room can be deleted,** and it really disappears.`,
        `**Usage figures contain no picture.** “Piece 14 placed, 40 seconds” is enough.`,
      ], after: [
        `The rest, accounts, access and updates, follows the rules of any [well-secured app](${L.secu}).`,
      ] },
      { heading: 'Selling an apartment that does not exist yet', body: [
        `Plans are hard to read. Buyers nod, then go home and wonder whether the table fits in the kitchen. In property, the chain is always the same: **the plan becomes a model, the model becomes a tour.**`,
      ], preOrdered: [
        `**The model on the table.** The whole building, placed in augmented reality in the sales office. Buyers find their floor and see which side the sun comes from.`,
        `**The 3D virtual tour.** The home, room by room, from a sofa in Lyon or in Oran. For distant buyers it is the most useful tool, ahead of augmented reality.`,
        `**The living room at full size.** On an empty plot or in a large hall, they walk between the walls. Impressive, and more fragile: it takes space and a floor the phone understands.`,
        `**The empty room that you furnish.** Once the shell can be visited, augmented reality makes full sense again.`,
      ], after: [
        `**What must match the plan is everything the buyer can measure:** areas, heights, doors, windows, columns. The column forgotten in the living room is the worst surprise. The furniture is only scenery, and the screen says so. The wording “illustration only, not contractual” and its effects are a question for your own adviser.`,
        `When the plan changes, the tour changes the same day, or it is withdrawn. To keep buyers and the building site in step, see [selling off plan to the diaspora](${L.promoteur}).`,
      ] },
      { heading: 'A machine, a gesture, a monument', body: [
        `Outside retail, augmented reality serves to show what cannot be moved.`,
      ], list: [
        `**The machine before the order.** You stand it in the workshop with its doors open, its arm fully extended, and the space for the person who repairs it. You discover the column, or the gate that is too low, before the haulier does.`,
        `**The maintenance gesture.** One step, one arrow, one photo of what it should look like when done right. With dirty hands and gloves, you need big buttons, or voice. The safety instructions remain those of your company.`,
        `**Training.** People practise on the virtual machine before touching the real one. For courses and learner follow-up, see [the online training platform](${L.formation}).`,
        `**Heritage.** The visitor stands on the spot marked on the ground, and the vanished hall returns. Show clearly what is documented and what is assumed: a solid line, a dotted line. Outdoors, plan for bright sun and no network.`,
      ], after: [
        `One question before you order: **would a well-drawn poster, stuck on the machine, do the same job?** Sometimes yes. In that case, print it.`,
      ] },
      { heading: 'The technologies, in plain words', body: [
        `You do not have to choose alone. But you must understand the answer you are given.`,
      ], list: [
        `**Native.** ARKit for the iPhone, ARCore for Android. The best control, and two apps to write. The right choice when augmented reality is the heart of the product. See also [building an iPhone app](${L.iphone}).`,
        `**Flutter or React Native, with a native module for the scene.** One app for the catalogue, the account and the order. Only the augmented reality screen is written separately. Often the most sensible route for selling furniture: [Flutter or React Native, how to choose](${L.flutter}).`,
        `**Unity.** A game engine. Excellent for moving machines, training and rich reconstructions. Heavy for placing a sofa. It is also a frequent tool for [mobile games](${L.jeu}).`,
        `**The web with the phone’s own viewer.** The page opens Apple’s or Google’s tool. Little code, nothing to install, little freedom. A very good first step.`,
        `**The web with WebXR.** The scene plays inside the browser, with your own buttons. MDN warns that [WebXR does not work in some of the most widely used browsers](${L.mdn}). Keep it for cases where you know the devices.`,
      ] },
      { heading: 'For the person in charge of IT', body: [
        `Seven pieces of advice to pass on. They prevent most of the bad surprises.`,
      ], list: [
        `**One unit only: the metre.** And an automatic test that compares the model’s bounding box with the dimensions on the sheet. Any gap, and publication is refused.`,
        `**Origin on the floor, in the centre, front facing a fixed direction.** For the whole collection.`,
        `**The source file is stored and numbered,** the GLB and the USDZ are generated from it, never retouched by hand.`,
        `**One file address per version.** Otherwise the phone keeps the old sofa in memory.`,
        `**Test for capabilities, not brands.** Can the device do AR? Does it have the space? Does the network keep up? Then choose the step.`,
        `**Watch the heat and the battery.** A scene someone holds up for ten minutes is not a demonstration scene.`,
        `**Test with your customers’ phones,** bought here, and not only with the developer’s own.`,
      ] },
      { heading: 'Does it sell? Compare honestly', body: [
        `You will be shown a handsome table: “People who open augmented reality buy more.” Perhaps. But those who open it were already the most interested. The table proves nothing.`,
      ], preOrdered: [
        `**Count four things.** How many see the button, how many open it, how many actually place the piece, how many order.`,
        `**Count the returns, with their reason.** “Too big” and “does not go through the door” are your two figures. Start noting them today, before the app, or you will have nothing to compare with.`,
        `**Compare like with like.** For a period, show the button to half the visitors, drawn at random. Or equip half of the pieces, choosing pairs that resemble each other.`,
        `**Listen to the failures.** “Surface not found” on a third of attempts is not a detail, it is your next task.`,
        `**Decide beforehand.** Write down the result that would make you go on, and the one that would make you stop.`,
      ] },
      { heading: 'AI: a good draft, never the tape measure', body: [
        `AI really does change part of this work. Not the part people think.`,
      ], list: [
        `**The first draft of a model.** From a few photos, it proposes a shape and materials. A person corrects, then someone measures. On simple shapes, this can save time.`,
        `**Search by photo.** “I saw this armchair at a friend’s.” The app offers the three closest in your catalogue.`,
        `**Ideas for the room.** Three moods with your own products, in stock. Presented as ideas, not as a photo of the customer’s home.`,
        `**Help with the product sheet.** A title, a description in French and Arabic, reread by you.`,
      ], after: [
        `**It never decides a dimension.** A missing measurement stays missing, and the screen says so. A generated picture of a furnished living room is pretty and proves nothing: the sofa has whatever size the picture felt like giving it. To add these functions without redoing everything, see [putting AI into an app](${L.iaapp}) and [our work on AI](${L.ai}).`,
      ] },
      { heading: 'Building it: three pieces, ten homes, one tape measure', body: [
        `Augmented reality app development does not begin with a logo. It begins with three pieces of furniture and some ordinary living rooms.`,
      ], preOrdered: [
        `**Three pieces, ten homes.** One large, one small, one shiny. Place it, measure on screen, measure on the floor. Proof: the table of deviations, in centimetres, including where it failed.`,
        `**The doubt.** Proof: ten people who were hesitating say, unaided, whether the piece fits and goes through the door.`,
        `**The product page with its three steps.** Proof: the same page opened on four phones, one of them old, and everybody can decide.`,
        `**The model pipeline.** Proof: someone on your team takes a piece from “to model” to “published”, and a changed dimension does send the model back for checking.`,
        `**The fabrics.** Proof: one fabric withdrawn, a single correction, the whole collection up to date.`,
        `**From the scene to the order.** Proof: an order arrives with the piece, the fabric, the photo and the note “legs to unscrew”.`,
        `**The rest of the catalogue, in waves,** starting with the pieces that raise the most questions.`,
        `**The measurement.** Proof: an honest comparison, and the decision to go on or not.`,
      ], after: [
        `**If the first proof fails, you have lost only three models.** That is exactly what it is for.`,
      ] },
      { heading: 'One page to send to any company', body: [
        `Copy it, fill it in, send the same one to each. One page is enough to get answers you can compare.`,
      ], preOrdered: [
        `**The doubt to remove,** in one sentence, in your customers’ words.`,
        `**What it costs you:** wasted visits, returns, lost sales. An honest estimate will do.`,
        `**Three real products,** with photos, dimensions and weight. One easy, one large, one difficult.`,
        `**The number of products, of variants, and the pace of new arrivals.**`,
        `**What already exists:** production files, photos, website, stock software.`,
        `**Who uses it:** the customer at home, the salesperson on a visit, the visitor on site.`,
        `**The phones and the network** of those people.`,
        `**The languages.** In Arabic the screen reads from right to left, and “228 cm” must stay readable: see [an app in Arabic and French](${L.arabe}).`,
        `**What should follow:** quote, order, appointment, or simply a shared photo.`,
        `**Who measures and signs the models** on your side.`,
        `**The first proof requested:** three products, ten places, one tape measure.`,
      ], after: [
        `To compare three quotes line by line afterwards, see [the specification for an app](${L.cahier}).`,
      ] },
      { heading: 'The best companies to build an augmented reality app in Algeria', body: [
        `We rank nobody, and we say it plainly: **we have not checked which of these companies have already done augmented reality.** These lists quote their sources. They give you names to call. It is up to you to ask for a demonstration.`,
      ], list: [
        `**For an Android and iPhone app:** the [app development companies](${L.topApp}).`,
        `**For a project with your own catalogue and rules:** [custom software development](${L.surMesure}).`,
        `**For a button on your website:** the [web design agencies](${L.topWeb}).`,
        `**For search by photo or help with modelling:** the [AI companies](${L.iaList}).`,
        `**For a property developer:** the [property development software](${L.immoList}).`,
        `**To sell online first:** [creating an online shop](${L.shopList}).`,
      ], after: [
        `Put these seven questions to each of them, ours included.`,
      ], ordered: [
        `**“Place this piece in this room, now, and hand me the tape measure.”**`,
        `**“What happens on white tiles?”** Do it in front of me.`,
        `**“What does a person see whose phone cannot do it?”**`,
        `**“Who makes the models, who checks them, and who owns the source files?”**`,
        `**“I change one fabric. How many files do you touch?”**`,
        `**“Where does the picture of my living room go?”** The right answer is: nowhere.`,
        `**“In my case, what would be simpler than augmented reality?”** Be wary if the answer is “nothing”.`,
      ] },
      { heading: 'Symloop: we start with your doubt and three objects', body: [
        `Symloop is a software company in Algiers and Sétif, with more than 100 projects delivered. It builds custom software, iOS and Android apps, web platforms, SaaS and AI systems.`,
        `Here is what you receive.`,
      ], list: [
        `**A written scope before starting:** the doubt to remove, the products of the first wave, the accepted deviation, what an old phone shows.`,
        `**A demonstration every two weeks,** with your objects, and a tape measure in hand.`,
        `**The code and the accounts in your name.** For the 3D models, have the same rule written into the scope.`,
        `**A private AI if you need one,** on your servers or in Europe.`,
        `**A rating of 5.0 on Clutch,** to read for yourself.`,
      ], after: [
        `See our work on [mobile apps](${L.mobile}) and [software development](${L.soft}). Then [write to us](${L.contact}) with three products, their dimensions and the question your customers always ask. If a good photo is enough, we will tell you.`,
      ] },
      { heading: 'Frequently asked questions', faq: [
        { q: 'How do you build an augmented reality app?', a: `Choose one precise doubt to remove. Take three real products, make their 3D models at true dimensions, and place them in ten ordinary homes with a tape measure in hand. If the result holds, build the product page, the catalogue, the version for phones without AR, then the order.` },
        { q: 'Are there free or ready-made augmented reality apps?', a: `Yes. Free apps show objects, and ready-made services add a 3D button to a shop. For a few products with no special rules, try them first. Check that the scale is locked, that Arabic works, who owns the 3D files and what a phone without AR shows.` },
        { q: 'Which phones support augmented reality?', a: `On Android, those on the list published by Google, which certifies models one by one. On iPhone, reasonably recent models. A good app checks by itself, and offers the other phones a 3D view or a photo with the dimensions.` },
        { q: 'Do I need an app, or is a website enough?', a: `The website is enough when people buy once: a button on the product page opens the phone’s viewer, with nothing to install. An app makes sense for measuring rooms, saving them, coming back often, equipping a sales team or working without a network.` },
        { q: 'Who makes the 3D models of my products?', a: `Three possibilities: your workshop, from its production files once slimmed down; the company building the app; or an independent 3D modeller. In every case, another person measures the real product before publication, and the source files belong to you.` },
        { q: 'What is the difference between a virtual tour and augmented reality?', a: `A virtual tour takes you to a place where you are not, for example an apartment that is not built yet. Augmented reality adds an object where you are, for example a sofa in your living room. For a distant buyer, the virtual tour is often more useful.` },
        { q: 'Does it work without a connection?', a: `Yes, in an app that has already downloaded the models: placing a piece of furniture is computed on the phone. That is useful for a salesperson on a visit or at a fair. From a web page, a network is needed at least to open the page and receive the model.` },
        { q: 'Can the app be in Arabic and in French?', a: `Yes, and it is better to plan for it from the first screen. The texts, the camera instructions and the product sheets exist in both languages. In Arabic the screen reads from right to left, and dimensions such as 228 cm keep their normal order.` },
        { q: 'Are the displayed dimensions exact?', a: `The model can be exact if someone has measured it. Its position in the room depends on the phone, the floor and the light. So the deviation must be measured in real rooms from the first proof. To get through a door, always rely on the written dimensions.` },
        { q: 'Can an apartment be shown before it is built?', a: `Yes. From the plans, a model is made, then a 3D virtual tour, and sometimes a scale model placed on a table in augmented reality. Areas, doors and columns must follow the current plan. The wording to display should be checked with your adviser.` },
        { q: 'Does the camera send pictures of my home?', a: `It does not need to. Placing an object is computed on the phone. A well-built app keeps the picture on the device and sends it only if you share it yourself. Ask the question before buying or commissioning an app.` },
        { q: 'What is the best company to build an augmented reality app in Algeria?', a: `The one that places your product in your room, hands you the tape measure, shows what happens on white tiles and on an old phone, and tells you when a photo is enough. Compare three companies with the seven questions on this page. Symloop, in Algiers and Sétif, answers the same ones.` },
      ] },
    ],
    pullQuotes: [
      { after: 3, text: 'The effect lasts ten seconds. The right centimetre is what sells.' },
      { after: 10, text: 'The app is built once. The models are measured one by one.' },
      { after: 19, text: 'Augmented reality that stops at the customer’s smile has sold nothing.' },
    ],
    cta: { eyebrow: 'Three objects, ten places, one tape measure', title: 'What do your customers ask before they say “I’ll think about it”?', body: 'Send us that question, with three products and their dimensions. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. Written scope before starting, a demonstration every two weeks, code and accounts in your name.' },
    related: { label: 'Read next', items: [
      { href: '/blog/creer-une-visite-virtuelle-algerie-2027-360-immobilier-hotel-musee-application-logiciel/', kind: 'Virtual tour', name: 'Create a virtual tour: 360, real estate, hotel, museum' },
      { href: L.catalogue, kind: 'Catalogue', name: 'Building an online catalogue that stays up to date' },
      { href: L.config, kind: 'Configurator', name: 'Made-to-measure products: options, constraints, quote' },
      { href: L.ecommerce, kind: 'E-commerce', name: 'Building an e-commerce site: delivery, returns' },
      { href: L.promoteur, kind: 'Property', name: 'Selling off plan: the buyer’s area' },
      { href: L.flutter, kind: 'Mobile', name: 'Flutter or React Native: how to choose' },
      { href: L.menuiserie, kind: 'Joinery', name: 'Joinery software: a quote per frame' },
    ] },
  },
  ar: {
    kind: 'الواقع المعزز · أثاث وشقق وآلات · الجزائر · 2027',
    title: 'تطبيق الواقع المعزز في الجزائر (2027): إنشاء تطبيق يجيب عن سؤال «هل تتّسع لها غرفتي؟»',
    dek: 'لا أحد يشتري أريكة لأنها تدور على الشاشة. يشتريها حين يزول شكّ واحد: هل يتّسع لها ذلك الجدار، وهل تمرّ من الباب، وهل تناسب الستائر؟ هنا نشرح متى يستحق تطبيق الواقع المعزز أن يُبنى، ومتى تكفي صورة جيدة، وكيف يُنجز العمل.',
    publishedAt: 'ديسمبر 2026', readTime: '25 دقيقة قراءة', author: 'Symloop', about: ['تطبيق الواقع المعزز', 'تطوير تطبيق الواقع المعزز', 'الواقع المعزز', 'الواقع المعزز في الجزائر', 'تطبيق ثلاثي الأبعاد', 'جولة افتراضية', 'عرض ثلاثي الأبعاد', 'تطبيق ديكور منزلي', 'رؤية الأثاث في البيت', 'نموذج ثلاثي الأبعاد', 'البيع على المخطط'],
    intro: [
      `**تطبيق الواقع المعزز يستحق أن يُبنى حين يزيل شكّاً واحداً يكلّفكم اليوم زيارة أو إرجاعاً أو بيعاً ضائعاً.** وإلا فإن صورة جيدة مع القياسات تؤدي عملاً أفضل. هذه هي فكرة الصفحة كلها.`,
      `ربما تصنعون أو تبيعون الأثاث أو المطابخ أو الأبواب أو المصابيح، ويتردّد زبائنكم لأنهم لا يتخيّلون القطعة في بيتهم. أو تبيعون شققاً لم تُبنَ بعد. أو تريدون إظهار آلة أو حركة أو معلم اندثر، في المكان الذي ينبغي أن يكون فيه. أو لديكم فكرة تطبيق، من الجزائر أو من الخارج. هذه الصفحة لكم أنتم الأربعة.`,
      `**إن كنتم تبحثون فقط عن تطبيق مجاني للتنزيل، فلن تفيدكم هذه الصفحة:** فهي تشرح كيف يُبنى لكم تطبيق. والمثال الآتي مركّب: الورشة والأريكة والمشترون ونقاط التثبيت مخترعة من أجل الحساب. أما الصفحات الرسمية المذكورة فقُرئت في ديسمبر 2026.`,
    ],
    sections: [
      { heading: 'الجدار يتّسع للأريكة. لكنها لا تمرّ من الباب.', body: [
        `ورشة تبيع 40 قطعة أثاث. تنظر زبونة إلى أريكة بثلاثة مقاعد، عرضها 228 سم. جدارها طوله 240 سم. أخرجت المتر وحسبت: 240 − 228 = 12. الجدار يتّسع لها. ومع ذلك لا تشتري. شيء ما يقلقها، والصورة الجميلة لا تجيب.`,
        `هي محقّة في تردّدها. باب شقتها عرض فتحته 78 سم وارتفاعها 204 سم. والأريكة عمقها 92 سم وارتفاعها 80 سم. **واقفةً أو ممدّدة، ما دامت أرجلها مركّبة، تبقى أمام الباب.** وحين تُفكّ الأرجل، ينزل الارتفاع إلى 72 سم. نمدّدها على ظهرها فتدخل.`,
        `**حرّكوا عرض الأريكة.** الجدار يغيّر رأيه. أما الباب فلا يغيّره أبداً.`,
      ], visual: 'mur', after: [
        `عند 228 سم يبقى 6 سم في كل جهة. وعند 240 سم لا يبقى شيء. وعند 264 سم: 264 − 240 = 24، فتغطّي جزءاً من الباب. وفي أسفل الشكل الحقيقة نفسها دائماً: ارتفاع 80 أكبر من 78، و72 أصغر من 78.`,
        `لم تقل الصورة شيئاً من ذلك. **نموذج ثلاثي الأبعاد بالحجم الحقيقي، مع ثلاثة أرقام مكتوبة، يقول كل شيء.** الإبهار يدوم عشر ثوانٍ. أما السنتيمتر الصحيح فهو الذي يبيع، وهو الذي يجنّبكم شاحنة تعود محمّلة.`,
        `وثمة حدّ نذكره بأمانة: بعد الباب قد يأتي رواق ضيّق أو منعطف في السلّم. عندها يُحسب الطول أيضاً، وهو 228 سم. وقد يربح ناقل ماهر سنتيمترين بتدوير القطعة: لا تبنوا بيعاً على ذلك. والبطاقة الجيدة تذكّر: «قيسوا الطريق، لا الجدار وحده.»`,
      ] },
      { heading: 'الواقع المعزز: تعريف، وأربعة جيران لا يصحّ الخلط بينهم', body: [
        `**الواقع المعزز يضع شيئاً افتراضياً في الغرفة الحقيقية كما تراها كاميرا الهاتف، بحجمه الحقيقي، ويبقى هذا الشيء في مكانه حين تدورون حوله.** ثلاثة أمور تهمّ: الغرفة الحقيقية، والحجم الحقيقي، والمكان الذي لا يتحرّك.`,
        `كثير من المشاريع تطلب «الواقع المعزز» وهي تحتاج إلى شيء آخر، أبسط في الغالب.`,
      ], list: [
        `**الواقع الافتراضي** يستبدل كل ما ترونه، بواسطة نظارة. ويزيل الشك «كيف يبدو مكان لا أستطيع الذهاب إليه؟».`,
        `**العارض ثلاثي الأبعاد** يدير القطعة على خلفية محايدة. ويجيب عن «كيف تبدو من الخلف؟». ويعمل على معظم الهواتف تقريباً.`,
        `**الجولة الافتراضية بزاوية 360 درجة** تضعكم داخل مكان، من نقطة إلى أخرى. وتجيب عن «كيف تتصل الغرف بعضها ببعض؟».`,
        `**أداة التخصيص ثلاثية الأبعاد** تغيّر القماش والأرجل والمقبض. وتجيب عن «وماذا لو كانت زرقاء بأرجل خشبية؟». وإن كانت الخيارات تغيّر عرض السعر أيضاً، فانظروا [أداة تخصيص المنتج حسب الطلب](${L.config}).`,
      ], after: [
        `هذه الأدوات تجتمع. فالنموذج نفسه قد يخدم الأربع. لكن ابنوا واحدة فقط في البداية: تلك التي تزيل أغلى شكّ عندكم.`,
      ] },
      { heading: 'انطلقوا من الشك، لا من التقنية', body: [
        `اكتبوا آخر خمسة أسئلة طرحها زبائنكم قبل أن يقولوا «سأفكر في الأمر». الأداة المناسبة موجودة في هذه الجمل.`,
        `**اختاروا شكّاً، واقلبوا صفحة الكتالوج.**`,
      ], visual: 'doute', after: [
        `من هذه الشكوك الخمسة، 2 يحتاجان إلى الواقع المعزز: الحجم، والانسجام مع ما يملكه المشتري من قبل. أما الثلاثة الأخرى فتحلّها أفضل أداة تخصيص ثلاثية الأبعاد، أو جولة افتراضية، أو فيديو مصوّر بعناية. **الشك المختار خطأً يعطي تطبيقاً جميلاً لا يفتحه أحد مرتين.**`,
      ] },
      { heading: 'متى لا يجب أن تبنوه', body: [
        `الأفضل أن نقولها هنا، قبل أول عرض سعر. الواقع المعزز خيار سيّئ في هذه الحالات.`,
      ], list: [
        `**قطعة صغيرة يسهل إرجاعها.** مصباح سرير أو وسادة أو مزهرية: يطلبها الزبون، ينظر إليها، ثم يعيدها. الشك هنا لا يكاد يكلّف شيئاً.`,
        `**منتج يُشترى من بطاقته التقنية.** قاطع كهربائي أو مضخة أو إطار: المشتري يريد مرجعاً ورسماً عليه القياسات.`,
        `**لا شكّ في الحجم ولا في الشكل.** إن كان الزبائن يسألون خصوصاً «متى توصلون؟»، فأصلحوا التوصيل.`,
        `**تشكيلة تتغيّر كل أسبوع.** قبل أن يكتمل نموذج القطعة تكون قد خرجت من البيع.`,
        `**بطاقات بلا قياسات.** ابدأوا من هنا: العرض والعمق والارتفاع والوزن وحجم أكبر طرد.`,
      ], after: [
        `**صورة جيدة، مع القياسات الثلاثة وظلّ شخص بجانب القطعة، تتفوّق على واقع معزز سيّئ الصنع.** وإن لم تكن منتجاتكم موجودة على الإنترنت بعد، فابدأوا بـ[إنشاء كتالوج إلكتروني](${L.catalogue}): وسيتعلّق به العرض ثلاثي الأبعاد لاحقاً.`,
      ] },
      { heading: 'ستة استعمالات، والشك الذي يزيله كل واحد', body: [
        `التقنية نفسها، وست مهن. ابحثوا عن مهنتكم، وانظروا إلى السؤال لا إلى الصورة.`,
      ], preOrdered: [
        `**الأثاث والديكور: «هل تتّسع لها الغرفة، وهل تناسب ستائري؟»** أشهر استعمال. إنه تطبيق الديكور المنزلي: رؤية الأثاث في البيت قبل الدفع.`,
        `**المطابخ والأبواب والنوافذ والنجارة: «هل أفتح الدرج من دون أن يصطدم بالثلاجة؟»** هنا تتحرّك القطعة، فيجب أن تُفتح أبواب النموذج. ولعرض السعر والتصنيع، انظروا [برنامج نجارة الألمنيوم وPVC](${L.menuiserie}).`,
        `**شقق على المخطط: «هل يدخل سريرنا إلى الغرفة الثانية؟»** مجسّم العمارة على طاولة مكتب البيع، أو الصالون الفارغ الذي نؤثّثه.`,
        `**آلة في ورشة: «هل تبقى الرافعة قادرة على المرور؟»** نضعها على أرض المصنع قبل طلبها، ومساحة الخدمة مرسومة حولها.`,
        `**الصيانة والتكوين: «أي برغي، وبأي ترتيب؟»** سهم على الآلة الحقيقية، وخطوة واحدة في كل مرة.`,
        `**المتاحف والتراث والسياحة: «كيف كان المكان؟»** يعود الجدار فوق أساساته، حيث يقف الزائر بالضبط.`,
      ] },
      { heading: 'ماذا يفعل هاتفكم وأنتم تنظرون إلى الأريكة', body: [
        `ثلاث حركات تتكرّر بلا توقف. ويكفي فهمها لطرح أسئلة جيدة على أي شركة.`,
      ], preOrdered: [
        `**يجد سطحاً مستوياً.** تلتقط الكاميرا تفاصيل بارزة: زاوية بلاطة، أو نقشاً في سجادة. وتفاصيل كثيرة على مستوى واحد تعني أرضية.`,
        `**يثبّت القطعة عليه.** حين تتقدّمون خطوة، يحسب من جديد أين أنتم، ويعيد رسم الأريكة في المكان نفسه. وهذا ما يعطي الانطباع بأنها هناك.`,
        `**يرسمها بمقياسها.** نموذج عرضه 228 سم يجب أن يساوي 228 سم على الشاشة، من أي مسافة.`,
      ], after: [
        `هذه النقطة الثالثة تُهمل كثيراً لسبب بسيط. على الآيفون، يسمح عارض Apple في وضعه الافتراضي بأن [يحرّك الشخص القطعة ويغيّر حجمها بأصابعه](${L.quicklook}). هذا عملي للعبة. وهو خطر على أريكة: يصغّرها قليلاً، «اتّسع لها المكان»، ثم يطلبها. **في الأثاث، أقفلوا المقياس.** إنه إعداد متاح، والصفحة نفسها تشرح كيف.`,
      ] },
      { heading: 'ما يُربكه: البلاط الأبيض والعتمة والمرآة', body: [
        `يتمسّك الهاتف بالتفاصيل. أزيلوا التفاصيل فيطفو. وGoogle تقول ذلك للمصمّمين: [مكتب أبيض موحّد، أو ضوء ضعيف أو شديد جداً، أو الزجاج والأسطح العاكسة، كلها تحدّ من الكشف](${L.env}).`,
        `**غيّروا الأرضية، وانظروا إلى طبقتي الحبر.** حين تثبتان جيداً تنطبقان. وحين يضيع الهاتف تنفصلان.`,
      ], visual: 'sol', after: [
        `في المثال نحتاج إلى 12 نقطة مفيدة. السجادة تعطي 26. والبلاط الأبيض يعطي 3، والغرفة المعتمة 7. أما المرآة فهي الأكثر خداعاً: النقاط الموجودة 21، وهي نتيجة جميلة، لكن 12 منها انعكاسات، و21 − 12 = 9. **الهاتف واثق من نفسه، والطاولة تبتعد.**`,
        `والبلاط الفاتح اللامع موجود في كل بيت عندنا تقريباً. لذلك على تطبيقكم أن يساعد الشخص، لا أن يلومه.`,
      ], ordered: [
        `**جملة واحدة، لا دليل استعمال.** «وجّهوا الهاتف نحو الأرض وامشوا ببطء.»`,
        `**السبب الدقيق عند الفشل.** «الضوء ضعيف جداً»، لا «خطأ».`,
        `**حركة بسيطة تساعد.** وضع سجادة منقوشة أو جريدة مفتوحة، أو إشعال المصباح، أو الابتعاد عن المرآة.`,
        `**مخرج.** بعد محاولتين، نقترح الصورة والقياسات. لا ينبغي لأحد أن يصارع هاتفاً ليشتري أريكة.`,
      ] },
      { heading: 'النموذج ثلاثي الأبعاد: أربع طرق للحصول عليه', body: [
        `هنا العمل الحقيقي. التطبيق يُبنى مرة واحدة. أما النماذج فتُصنع واحداً واحداً، ويلزم نموذج لكل قطعة.`,
      ], preOrdered: [
        `**الانطلاق من ملفات التصنيع.** إن كانت الورشة ترسم بالحاسوب من قبل، فالقياسات صحيحة. لكن الملف أثقل بكثير مما يجب: كل برغي موجود فيه. فيجب تخفيفه.`,
        `**النمذجة انطلاقاً من صور وقياسات.** يعيد شخص بناء القطعة بمتر وبنحو عشرين صورة. وهي غالباً أنظف طريقة للأشكال البسيطة.`,
        `**إعادة التكوين من الصور.** ندور حول القطعة، ويحسب برنامج شكلها. جيدة لكرسي منحوت، وصعبة مع الزجاج والمعدن اللامع والقماش الأسود. والمقياس يجب أن يُعطى، فهو لا يُخمَّن.`,
        `**المسح بحسّاس عمق.** بعض الهواتف والأجهزة اللوحية مزوّدة به. مفيد لغرفة أو لآلة كبيرة، وغير دقيق بما يكفي لرِجل مخروطة.`,
      ], after: [
        `اسألوا لمن ستكون هذه الملفات. يجب أن يكون الجواب: لكم، مع الملفات المصدرية، لا النسخة النهائية وحدها. فالنموذج النظيف سيخدم أيضاً الموقع والكتالوج وصالة العرض.`,
      ] },
      { heading: 'الكلمة الأخيرة للمتر', body: [
        `قد يكون النموذج رائعاً وخاطئاً بأربعة سنتيمترات. لن يلاحظ أحد. إلا الزبونة، يوم التوصيل.`,
        `**قبل النشر، يقيس شخص القطعة الحقيقية، ثم النموذج، ويوقّع.** وليس من رسم النموذج: بل شخص آخر.`,
      ], list: [
        `**العرض والعمق والارتفاع،** من الطرف إلى الطرف، والوسائد محسوبة.`,
        `**القياس الذي يمرّ من الباب:** الارتفاع من دون أرجل، وأكبر جزء بعد التفكيك، وأكبر علبة.`,
        `**كل ما يُفتح:** درج مسحوب، ومسند مائل، وأريكة سرير مفتوحة. فهذا هو الحجم الحقيقي عند الزبون.`,
        `**نقطة ملامسة الأرض.** رِجل غائصة سنتيمترين في الأرض تُلاحَظ أكثر من عيب في اللون.`,
        `**الفارق المقبول، مكتوباً.** أنتم تحدّدونه، ثم تقيسونه في غرف حقيقية. لا تصدّقوا أي وعد بالدقة من دون متر، ولا وعدنا نحن.`,
      ] },
      { heading: 'خفيف، أو لا يُفتح أبداً: وزن الملفات', body: [
        `النموذج الثقيل جداً لا يظهر بشكل سيّئ. إنه لا يظهر أصلاً، وتكون الزبونة قد غادرت. شبكة هاتف متوسطة وهاتف متواضع: هذه حالتكم العادية، لا الاستثناء.`,
      ], list: [
        `**مثلثات أقل.** نحتفظ بالشكل العام، ونرسم التفاصيل على صورة. فالخياطة لا تحتاج إلى أن تكون بارزة.`,
        `**صور بالحجم المناسب.** صورة قماش عملاقة لمسند ذراع يشغل بضعة سنتيمترات على الشاشة وزن ضائع.`,
        `**تنزيل في الوقت المناسب.** الصورة والقياسات أولاً. ثم النموذج حين يطلبه الشخص، مع شريط يتقدّم.`,
      ], after: [
        `صيغتان هما الأكثر استعمالاً. **GLB** هو الملف ثلاثي الأبعاد المضغوط الذي يقرؤه الويب وأندرويد. و**USDZ** هو الذي يفتحه الآيفون مباشرة في الواقع المعزز. نصنع نموذجاً واحداً ونصدّر الاثنين. ولعارضها الخاص، [تنشر Google توصيات عن الحجم والمثلثات والصور](${L.scene}): وهي نقطة انطلاق جيدة لكتابة الحدّ الأقصى في العقد.`,
      ] },
      { heading: '40 قطعة و12 قماشاً: 480 ملفاً أم 52', body: [
        `كل قطعة متوفرة في 12 قماشاً. والإغراء هو صنع ملف لكل تركيبة. جرّبوا.`,
        `**حرّكوا عدد الأقمشة.** كل نقطة ملف يجب أن يصنعه أحد ويتحقق منه ويصحّحه.`,
      ], visual: 'tissus', after: [
        `40 × 12 = 480 ملفاً من جهة. ومن الجهة الأخرى 40 نموذجاً و12 خامة: 40 + 12 = 52. والأسوأ يأتي بعد ذلك. يختفي قماش عند المورّد: الملفات التي تُعاد 40 مقابل 1. ويتغيّر شكل رِجل: 12 مقابل 1.`,
        `**الكتالوج ثلاثي الأبعاد السيّئ التنظيم يموت من تحديثاته.** افصلوا الشكل عن الخامة منذ القطعة الأولى. وهذه ليست حيلة خاصة بنا: فصيغة glTF، وهي عائلة GLB، توفّر [عدة خامات للشيء الواحد مع تبديل سريع على الشاشة](${L.variants}).`,
        `ولاحظوا أنه مع قماش واحد تفوز الطريقة البسيطة: 40 ملفاً مقابل 41. فإن لم تكن لديكم خيارات، فلا تدفعوا ثمن هذا التنظيم.`,
      ] },
      { heading: 'وراء الصورة كتالوج يعرف ما يعرضه', body: [
        `النموذج جزء واحد من البطاقة. يقرأ التطبيق كتالوجاً: المرجع، والاسم بالفرنسية والعربية، والقياسات، والوزن، والخيارات، والسعر، والمخزون، والصور، والنموذج، والخامات. وإن كان موجوداً في برنامج من قبل، نرتبط به ولا ننسخه.`,
        `أعطوا كل نموذج حالة يراها الجميع.`,
      ], preOrdered: [
        `**للنمذجة.** الصور والقياسات موجودة، ولم يبدأ أحد. رتّبوا حسب عدد الأسئلة الواردة، لا حسب الحروف.`,
        `**للتحقق.** النموذج موجود، والمتر لم يمرّ بعد.`,
        `**منشور.** تم التحقق منه، بتاريخ، وباسم من وقّع.`,
        `**مسحوب.** لم تعد القطعة تُصنع، أو تغيّرت.`,
      ], after: [
        `الحالة الأخيرة هي التي تُنسى. توسّع الورشة مسند الذراع بثلاثة سنتيمترات، ويبقى النموذج القديم، فيكذب التطبيق بصمت. **القاعدة: كل قياس يتغيّر في البطاقة يعيد النموذج إلى «للتحقق» تلقائياً.** وفي الأثناء يرى الزبون الصورة والقياسات الجديدة.`,
      ] },
      { heading: 'اللون: لا تعدوا بما لا تستطيع الشاشة الوفاء به', body: [
        `المخمل الأخضر نفسه سيختلف بين هاتفين، وسيصبح شيئاً ثالثاً تحت مصباح الصالون الأصفر. لا تطبيق يحلّ ذلك. قولوها قبل أن يكتشفها الزبون.`,
      ], list: [
        `**جملة تحت القماش:** «اللون على الشاشة تقريبي. اطلبوا عيّنة.»`,
        `**زر يرسل العيّنة،** أو يدلّ على صالة العرض حيث يمكن لمسها. وفي حالة الأريكة، كثيراً ما تكون هذه الخطوة الأكثر طمأنة.`,
        `**صورة للقماش الحقيقي في ضوء النهار،** بجانب النموذج.`,
        `**مرجع القماش في الطلب،** لا كلمة «أخضر» وحدها.`,
      ], after: [
        `الواقع المعزز يجيب جيداً عن «هل هو داكن أكثر من اللازم لهذه الزاوية؟». ويجيب بشكل سيّئ عن «هل هو هذا الأخضر بالضبط؟». افصلوا بين السؤالين، فيصدّقكم الناس في الأول.`,
      ] },
      { heading: 'أربعة مشترين، وأربعة هواتف، وصفحة واحدة', body: [
        `ليست كل الهواتف قادرة على الواقع المعزز. على أندرويد، تعتمد Google الطرازات واحداً واحداً و[تنشر قائمة الأجهزة المتوافقة](${L.devices}). لا تسألوا الزبون أبداً إن كان هاتفه في القائمة. التطبيق يعرف، ويختار عنه.`,
        `**علّموا على ما حضّرتموه، وانظروا ما يصل إلى كل واحد.**`,
      ], visual: 'acheteurs', after: [
        `مع القياسات ونموذج ثلاثي الأبعاد، يستطيع 2 من 4 أن يقرّروا، و1 فقط يرى الأريكة في بيته. أضيفوا النسخة الخفيفة والصورة مع ظلّ شخص: يستطيع 4 من 4 أن يقرّروا، و2 يريانها في بيتهما.`,
        `جرّبوا الآن القياسات والصورة من دون أي نموذج: يستطيع 4 من 4 أن يقرّروا، وعدد من يراها في بيته 0. **هذا هو ترتيب العمل: القياسات والصورة أولاً، للجميع. ثم العرض ثلاثي الأبعاد لمن كان شكّه في الشكل.** وأزيلوا علامة القياسات: لن يستطيع أحد أن يقرّر، ولو مع أجمل نموذج.`,
        `فصفحة المنتج نفسها تعمل دائماً على ثلاث درجات: الواقع المعزز إن استطاع الهاتف، وإلا فالعارض ثلاثي الأبعاد، وإلا فالصورة. وعارض Google يتبع هذا المنطق: حين لا يتوافق الجهاز، [يعرض النموذج في مشهد ثلاثي الأبعاد عادي](${L.scene}).`,
      ] },
      { heading: 'موقع أم تطبيق؟', body: [
        `سؤال آخر يحسم الأمر: كم مرة سيعود الشخص نفسه؟ نادراً ما يشتري الناس أريكة. ولا أحد يثبّت تطبيقاً من أجلها.`,
      ], list: [
        `**من صفحة المنتج، من دون تثبيت شيء.** زر «أراها في بيتي»، فيفتح الهاتف عارضه الخاص. يكفي هذا لمتجر أو لصانع أو لتجربة أولى. وإن كنتم تبيعون على الإنترنت من قبل، يُضاف الزر إلى [موقع التجارة الإلكترونية](${L.ecommerce}).`,
        `**تطبيق، حين يوجد عمل يُنجز.** قياس غرفة، وحفظ ثلاث غرف من البيت، ووضع عدة قطع معاً، والعودة كل أسبوع.`,
        `**تطبيق لبائعيكم.** كثيراً ما تكون هذه هي البداية: عشرة أجهزة لوحية تعرفونها، بدل ألف هاتف لا تعرفونها.`,
        `**تطبيق لصالة عرض أو لمعرض بلا شبكة.** النماذج تنتظر داخل الجهاز: انظروا [التطبيق الذي يعمل دون اتصال](${L.horsligne}).`,
      ], after: [
        `وفي تطبيق أندرويد، تفصيل واحد يغيّر مبيعاتكم: يمكن التصريح بأن الواقع المعزز فيه «اختياري». عندها [يُثبَّت أيضاً على الهواتف التي لا تدعم الواقع المعزز](${L.optional}). وفي الحالة الأخرى يُرفض تثبيته عليها.`,
      ] },
      { heading: 'البائع والجهاز اللوحي وصالون الزبون', body: [
        `تخيّلوا الزيارة. يصل البائع ومعه جهاز لوحي، لا ثلاثة كتالوجات. يقيس الجدار، ويضع القطعة، ويترك العائلة تدور حولها. تقول الجدة: «وباب الشرفة؟» فيراه الجميع فوراً، باب الشرفة.`,
        `وبعض أجهزة الآيفون والآيباد تستطيع رفع قياسات غرفة. تصف Apple أداة [تستعمل الكاميرا وحسّاس LiDAR للتعرّف على الجدران والنوافذ والفتحات والأبواب](${L.roomplan}). وهي مسودة جيدة لمطبخ. لكن الفنّي يقيس مرة أخرى قبل قصّ اللوح.`,
      ], list: [
        `**غرفة محفوظة لكل زبون،** مع التاريخ والقطع الموضوعة.`,
        `**اقتراحان لا عشرة.** يُقارن بينهما بحركة واحدة.`,
        `**كل شيء يعمل بلا شبكة،** ويُرسل عند العودة.`,
        `**ملاحظة من البائع:** «الجرس على اليسار، والمصعد صغير، والأرجل تُفكّ.»`,
      ] },
      { heading: 'من «أراها» إلى «أطلبها»', body: [
        `كثير من تطبيقات الواقع المعزز تتوقف لحظة يبتسم الزبون. الأريكة في بيته، وهو سعيد، ولا يوجد ما يضغط عليه.`,
      ], preOrdered: [
        `**حفظ الغرفة.** القطعة ومكانها وقماشها والتاريخ. يعود غداً فيجد كل شيء.`,
        `**التقاط الصورة وإرسالها عبر واتساب.** نادراً ما يقرّر المرء وحده. تخرج الصورة وعليها اسم القطعة وقياساتها الثلاثة، حتى يجد من يستلمها كل ما يلزمه.`,
        `**الجواب عن السؤالين العمليين:** «هل تمرّ من بابكم؟» و«أي طابق؟». فإذا أُدخل عرض الباب، قارن التطبيق عن الزبون: 72 أصغر من 78.`,
        `**طلب عرض سعر أو الشراء.** مع مرجع القطعة ومرجع القماش والأرجل المختارة. ولا يعيد البائع طرح أي سؤال.`,
        `**التوصيل بالملاحظة الصحيحة.** «فكّوا الأرجل قبل الباب.» يقرؤها فريق التوصيل قبل الصعود.`,
      ] },
      { heading: 'الكاميرا تنظر إلى داخل بيت', body: [
        `فكّروا فيما يصوّره زبون يضع أريكة: صالونه، وصور عائلته، وطفل يمرّ. إنه يثق بكم من دون أن يفكّر في ذلك. وعليكم أنتم أن تفكّروا.`,
      ], list: [
        `**الصورة تبقى في الهاتف.** وضع قطعة أثاث لا يتطلّب إرسال فيديو الغرفة إلى خادمكم.`,
        `**لا تخرج إلا إذا شاركها الشخص،** بحركة واضحة، وبعد أن يرى ما سيُرسل.`,
        `**يُطلب الإذن في اللحظة المناسبة،** عند الضغط على «أراها في بيتي»، بجملة صادقة. والرفض يقود إلى العارض ثلاثي الأبعاد، لا إلى باب مغلق.`,
        `**الغرفة المحفوظة يمكن حذفها،** وتختفي فعلاً.`,
        `**أرقام الاستعمال لا تحتوي على أي صورة.** «وُضعت القطعة 14، والمدة 40 ثانية» تكفي.`,
      ], after: [
        `أما الباقي، من حسابات وصلاحيات وتحديثات، فيتبع قواعد أي [تطبيق مؤمَّن جيداً](${L.secu}).`,
      ] },
      { heading: 'بيع شقة لم توجد بعد', body: [
        `المخطط صعب القراءة. يهزّ المشترون رؤوسهم، ثم يعودون إلى بيوتهم ويتساءلون إن كانت الطاولة تدخل المطبخ. وفي العقار السلسلة واحدة دائماً: **المخطط يصبح نموذجاً، والنموذج يصبح جولة.**`,
      ], preOrdered: [
        `**المجسّم على الطاولة.** العمارة كلها، موضوعة بالواقع المعزز في مكتب البيع. يجد المشتري طابقه ويرى من أي جهة تأتي الشمس.`,
        `**الجولة الافتراضية ثلاثية الأبعاد.** المسكن غرفة غرفة، من أريكة في ليون أو في وهران. وللمشترين البعيدين هي الأداة الأنفع، قبل الواقع المعزز.`,
        `**الصالون بحجمه الطبيعي.** على أرض فارغة أو في قاعة كبيرة، يمشي الناس بين الجدران. مبهر، لكنه أكثر هشاشة: يحتاج إلى مساحة وإلى أرضية يفهمها الهاتف.`,
        `**الغرفة الفارغة التي نؤثّثها.** حين يصبح البناء قابلاً للزيارة، يستعيد الواقع المعزز معناه كاملاً.`,
      ], after: [
        `**ما يجب أن يطابق المخطط هو كل ما يستطيع المشتري قياسه:** المساحات والارتفاعات والأبواب والنوافذ والأعمدة. والعمود المنسيّ في الصالون أسوأ مفاجأة. أما الأثاث فديكور، والشاشة تقول ذلك. وعبارة «صورة توضيحية غير تعاقدية» وآثارها سؤال يُطرح على مستشاركم.`,
        `وحين يتغيّر المخطط، تتغيّر الجولة في اليوم نفسه، أو تُسحب. ولمتابعة المشترين والورشة، انظروا [البيع على المخطط للجالية](${L.promoteur}).`,
      ] },
      { heading: 'آلة وحركة ومعلم', body: [
        `خارج التجارة، يفيد الواقع المعزز في إظهار ما لا يمكن نقله.`,
      ], list: [
        `**الآلة قبل طلبها.** نضعها في الورشة وأبوابها مفتوحة وذراعها ممدودة إلى أقصاها، مع مساحة لمن يصلحها. فنكتشف العمود، أو البوابة المنخفضة، قبل الناقل.`,
        `**حركة الصيانة.** خطوة، وسهم، وصورة لما يجب أن نراه حين تنجح. ومع أيدٍ متّسخة وقفازات، تلزم أزرار كبيرة أو أوامر صوتية. وتبقى تعليمات السلامة تعليمات مؤسستكم.`,
        `**التكوين.** يتدرّب الناس على الآلة الافتراضية قبل لمس الحقيقية. وللدروس ومتابعة المتكوّنين، انظروا [منصة التكوين عبر الإنترنت](${L.formation}).`,
        `**التراث.** يقف الزائر على النقطة المعلّمة في الأرض فتعود القاعة المندثرة. أظهروا بوضوح ما هو موثّق وما هو مفترض: خط متصل وخط منقّط. وفي الخارج، احسبوا حساب الشمس القوية وغياب الشبكة.`,
      ], after: [
        `سؤال قبل الطلب: **هل تؤدي لوحة مرسومة جيداً وملصقة على الآلة العمل نفسه؟** أحياناً نعم. وفي هذه الحالة، اطبعوها.`,
      ] },
      { heading: 'التقنيات بكلمات بسيطة', body: [
        `لستم مضطرين إلى الاختيار وحدكم. لكن عليكم أن تفهموا الجواب الذي سيُعطى لكم.`,
      ], list: [
        `**التطوير الأصلي.** ARKit للآيفون وARCore لأندرويد. أفضل تحكّم، مع كتابة تطبيقين. وهو الخيار الصحيح حين يكون الواقع المعزز قلب المنتج. انظروا أيضاً [إنشاء تطبيق آيفون](${L.iphone}).`,
        `**Flutter أو React Native مع وحدة أصلية للمشهد.** تطبيق واحد للكتالوج والحساب والطلب، وشاشة الواقع المعزز وحدها تُكتب على حدة. وهو في الغالب الخيار الأكثر تعقّلاً لبيع الأثاث: [Flutter أم React Native، كيف نختار](${L.flutter}).`,
        `**Unity.** محرّك ألعاب. ممتاز للآلات المتحرّكة والتكوين وإعادة البناء الغنية بالتفاصيل. وثقيل لوضع أريكة. وهو أيضاً أداة شائعة في [ألعاب الهاتف](${L.jeu}).`,
        `**الويب مع عارض الهاتف.** تفتح الصفحة أداة Apple أو Google. شيفرة قليلة، ولا تثبيت، وحرية قليلة. خطوة أولى جيدة جداً.`,
        `**الويب مع WebXR.** يجري المشهد داخل المتصفح بأزراركم الخاصة. وتنبّه MDN إلى أن [WebXR لا تعمل في بعض المتصفحات الأكثر استعمالاً](${L.mdn}). فاتركوها للحالات التي تعرفون فيها الأجهزة.`,
      ] },
      { heading: 'لمن يتولّى المعلوماتية عندكم', body: [
        `سبع نصائح تنقلونها إليه. وهي تجنّبكم معظم المفاجآت السيئة.`,
      ], list: [
        `**وحدة قياس واحدة: المتر.** واختبار تلقائي يقارن حدود النموذج بقياسات البطاقة. وعند أي فرق يُرفض النشر.`,
        `**نقطة الأصل على الأرض، في الوسط، والواجهة في اتجاه ثابت.** للمجموعة كلها.`,
        `**الملف المصدري محفوظ ومرقّم،** ومنه يُصنع GLB وUSDZ، ولا يُعدَّلان باليد أبداً.`,
        `**عنوان ملف لكل نسخة.** وإلا احتفظ الهاتف بالأريكة القديمة في ذاكرته.`,
        `**اختبروا القدرات لا العلامات.** هل يدعم الجهاز الواقع المعزز؟ هل فيه مساحة؟ هل تكفي الشبكة؟ ثم اختاروا الدرجة.`,
        `**راقبوا الحرارة والبطارية.** فالمشهد الذي يُمسك باليد عشر دقائق ليس مشهد عرض سريع.`,
        `**اختبروا بهواتف زبائنكم،** المشتراة هنا، لا بهاتف المطوّر وحده.`,
      ] },
      { heading: 'هل يزيد المبيعات؟ قارنوا بأمانة', body: [
        `سيعرضون عليكم جدولاً جميلاً: «من يفتح الواقع المعزز يشتري أكثر.» ربما. لكن من يفتحه كان من قبل الأكثر اهتماماً. فالجدول لا يثبت شيئاً.`,
      ], preOrdered: [
        `**عدّوا أربعة أشياء.** كم شخصاً يرى الزر، وكم يفتحه، وكم يضع القطعة فعلاً، وكم يطلبها.`,
        `**عدّوا الإرجاعات مع سببها.** «كبيرة جداً» و«لا تمرّ من الباب» هما رقماكم. سجّلوهما من اليوم، قبل التطبيق، وإلا فلن تجدوا ما تقارنون به.`,
        `**قارنوا المتشابه بالمتشابه.** خلال فترة، أظهروا الزر لنصف الزوار، يُختارون عشوائياً. أو جهّزوا نصف القطع، باختيار أزواج متشابهة.`,
        `**أصغوا إلى الإخفاقات.** «لم يُعثر على سطح» في ثلث المحاولات ليس تفصيلاً، بل مهمتكم التالية.`,
        `**قرّروا مسبقاً.** اكتبوا النتيجة التي تجعلكم تواصلون، والنتيجة التي تجعلكم تتوقفون.`,
      ] },
      { heading: 'الذكاء الاصطناعي: مسودة جيدة، ولا يحلّ أبداً محلّ المتر', body: [
        `الذكاء الاصطناعي يغيّر فعلاً جزءاً من هذا العمل. وليس الجزء الذي يظنه الناس.`,
      ], list: [
        `**المسودة الأولى للنموذج.** من بضع صور يقترح شكلاً وخامات. ثم يصحّح شخص، ونقيس. وفي الأشكال البسيطة قد يوفّر ذلك وقتاً.`,
        `**البحث بالصورة.** «رأيت هذا الكرسي عند صديقة.» فيقترح التطبيق أقرب ثلاث قطع في كتالوجكم.`,
        `**أفكار للغرفة.** ثلاثة أجواء بمنتجاتكم أنتم، المتوفرة في المخزون. وتُقدَّم على أنها أفكار، لا صورة لبيت الزبون.`,
        `**المساعدة في البطاقة.** عنوان ووصف بالفرنسية والعربية، تراجعونهما أنتم.`,
      ], after: [
        `**ولا يقرّر أبداً أي قياس.** القياس الغائب يبقى غائباً، والشاشة تقول ذلك. وصورة مولّدة لصالون مؤثّث جميلة ولا تثبت شيئاً: فالأريكة فيها بالحجم الذي شاءته الصورة. ولإضافة هذه الوظائف من دون إعادة كل شيء، انظروا [إدخال الذكاء الاصطناعي في تطبيق](${L.iaapp}) و[عملنا في الذكاء الاصطناعي](${L.ai}).`,
      ] },
      { heading: 'البناء: ثلاث قطع وعشرة بيوت ومتر', body: [
        `تطوير تطبيق الواقع المعزز لا يبدأ بشعار. يبدأ بثلاث قطع أثاث وصالونات عادية.`,
      ], preOrdered: [
        `**ثلاث قطع وعشرة بيوت.** واحدة كبيرة، وواحدة صغيرة، وواحدة لامعة. نضع، ونقيس على الشاشة، ونقيس على الأرض. الدليل: جدول الفوارق بالسنتيمتر، بما فيه الأماكن التي فشلت فيها التجربة.`,
        `**الشك.** الدليل: عشرة أشخاص كانوا متردّدين يقولون، بلا مساعدة، إن كان المكان يتّسع للقطعة وإن كانت تمرّ من الباب.`,
        `**صفحة المنتج بدرجاتها الثلاث.** الدليل: الصفحة نفسها مفتوحة على أربعة هواتف، أحدها قديم، وكل واحد يستطيع أن يقرّر.`,
        `**سلسلة النماذج.** الدليل: شخص من فريقكم ينقل قطعة من «للنمذجة» إلى «منشور»، وقياس يتغيّر فيعيد النموذج إلى التحقق.`,
        `**الأقمشة.** الدليل: قماش مسحوب، وتصحيح واحد، والمجموعة كلها محدّثة.`,
        `**من المشهد إلى الطلب.** الدليل: طلب يصل ومعه القطعة والقماش والصورة وملاحظة «الأرجل تُفكّ».`,
        `**بقية الكتالوج على دفعات،** بدءاً بالقطع التي تثير أكثر الأسئلة.`,
        `**القياس.** الدليل: مقارنة أمينة، وقرار بالمواصلة أو التوقف.`,
      ], after: [
        `**إن فشل الدليل الأول، فلم تخسروا سوى ثلاثة نماذج.** وهذا بالضبط هو الغرض منه.`,
      ] },
      { heading: 'صفحة واحدة ترسلونها إلى أي شركة', body: [
        `انسخوا، وأكملوا، وأرسلوا الصفحة نفسها إلى كل واحدة. صفحة واحدة تكفي لتصلكم أجوبة قابلة للمقارنة.`,
      ], preOrdered: [
        `**الشك الذي تريدون إزالته،** في جملة واحدة، بكلمات زبائنكم.`,
        `**ما يكلّفكم إياه:** زيارات بلا جدوى، وإرجاعات، ومبيعات ضائعة. ويكفي تقدير أمين.`,
        `**ثلاثة منتجات حقيقية،** مع الصور والقياسات والوزن. واحد سهل، وواحد كبير، وواحد صعب.`,
        `**عدد المنتجات والخيارات، ووتيرة الجديد.**`,
        `**ما هو موجود:** ملفات تصنيع، وصور، وموقع، وبرنامج مخزون.`,
        `**من يستعمله:** الزبون في بيته، أو البائع في زيارة، أو الزائر في الموقع.`,
        `**هواتف هؤلاء الأشخاص وشبكتهم.**`,
        `**اللغات.** بالعربية تُقرأ الشاشة من اليمين إلى اليسار، ويجب أن يبقى «228 سم» واضحاً: انظروا [تطبيق بالعربية والفرنسية](${L.arabe}).`,
        `**ما يأتي بعد ذلك:** عرض سعر، أو طلب، أو موعد، أو مجرد صورة مشتركة.`,
        `**من يقيس النماذج ويوقّعها** عندكم.`,
        `**الدليل الأول المطلوب:** ثلاثة منتجات، وعشرة أماكن، ومتر.`,
      ], after: [
        `ثم لمقارنة ثلاثة عروض أسعار سطراً بسطر، انظروا [دفتر شروط التطبيق](${L.cahier}).`,
      ] },
      { heading: 'أفضل الشركات لإنشاء تطبيق الواقع المعزز في الجزائر', body: [
        `لا نرتّب أحداً، ونقولها بوضوح: **لم نتحقق أيّ هذه الشركات سبق لها أن أنجزت الواقع المعزز.** هذه القوائم تذكر مصادرها. وهي تعطيكم أسماء تتصلون بها. وعليكم أنتم أن تطلبوا عرضاً حياً.`,
      ], list: [
        `**لتطبيق أندرويد وآيفون:** [شركات تطوير التطبيقات](${L.topApp}).`,
        `**لمشروع بكتالوج وقواعد خاصة بكم:** [تطوير البرمجيات حسب الطلب](${L.surMesure}).`,
        `**لزر على موقعكم:** [وكالات إنشاء المواقع](${L.topWeb}).`,
        `**للبحث بالصورة أو المساعدة في النمذجة:** [شركات الذكاء الاصطناعي](${L.iaList}).`,
        `**للمرقّي العقاري:** [برامج الترقية العقارية](${L.immoList}).`,
        `**للبيع على الإنترنت أولاً:** [إنشاء متجر إلكتروني](${L.shopList}).`,
      ], after: [
        `اطرحوا هذه الأسئلة السبعة على كل واحدة، وشركتنا منها.`,
      ], ordered: [
        `**«ضعوا هذه القطعة في هذه الغرفة الآن، وأعطوني المتر.»**`,
        `**«ماذا يحدث على بلاط أبيض؟»** افعلوا ذلك أمامي.`,
        `**«ماذا يرى من لا يدعم هاتفه الواقع المعزز؟»**`,
        `**«من يصنع النماذج، ومن يتحقق منها، ولمن الملفات المصدرية؟»**`,
        `**«أغيّر قماشاً واحداً. كم ملفاً تلمسون؟»**`,
        `**«أين تذهب صورة صالوني؟»** الجواب الصحيح: لا تذهب إلى أي مكان.`,
        `**«في حالتي، ما الذي يكون أبسط من الواقع المعزز؟»** احذروا إن كان الجواب «لا شيء».`,
      ] },
      { heading: 'Symloop: نبدأ بشكّكم وبثلاث قطع', body: [
        `Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. تبني البرمجيات حسب الطلب، وتطبيقات iOS وأندرويد، ومنصات الويب، وخدمات SaaS، وأنظمة الذكاء الاصطناعي.`,
        `وهذا ما تتسلمونه.`,
      ], list: [
        `**نطاق مكتوب قبل البدء:** الشك الذي يُزال، ومنتجات الدفعة الأولى، والفارق المقبول، وما يراه هاتف قديم.`,
        `**عرض تجريبي كل أسبوعين،** بقطعكم، والمتر في اليد.`,
        `**الشيفرة والحسابات باسمكم.** أما النماذج ثلاثية الأبعاد فاطلبوا كتابة القاعدة نفسها في النطاق.`,
        `**ذكاء اصطناعي خاص عند الحاجة،** على خوادمكم أو في أوروبا.`,
        `**تقييم 5.0 على Clutch،** تقرؤونه بأنفسكم.`,
      ], after: [
        `انظروا عملنا في [تطبيقات الهاتف](${L.mobile}) و[تطوير البرمجيات](${L.soft}). ثم [راسلونا](${L.contact}) بثلاثة منتجات وقياساتها والسؤال الذي يطرحه زبائنكم دائماً. وإن كانت صورة جيدة تكفي، فسنقول لكم ذلك.`,
      ] },
      { heading: 'أسئلة متكررة', faq: [
        { q: 'كيف يُنشأ تطبيق الواقع المعزز؟', a: `اختاروا شكّاً محدّداً تريدون إزالته. خذوا ثلاثة منتجات حقيقية، واصنعوا نماذجها ثلاثية الأبعاد بالقياسات الحقيقية، وضعوها في عشرة أماكن عادية والمتر في اليد. فإن ثبتت النتيجة، ابنوا صفحة المنتج، ثم الكتالوج، ثم نسخة الهواتف التي لا تدعم الواقع المعزز، ثم الطلب.` },
        { q: 'هل توجد تطبيقات واقع معزز مجانية أو جاهزة؟', a: `نعم. توجد تطبيقات مجانية تعرض أشياء، وخدمات جاهزة تضيف زراً ثلاثي الأبعاد إلى متجر. ولبضعة منتجات بلا قواعد خاصة، جرّبوها أولاً. تحققوا من قفل المقياس، ومن العربية، ومن مالك الملفات ثلاثية الأبعاد، وممّا يراه هاتف لا يدعم الواقع المعزز.` },
        { q: 'ما الهواتف المتوافقة مع الواقع المعزز؟', a: `على أندرويد، الطرازات الواردة في القائمة التي تنشرها Google، وهي تعتمدها واحداً واحداً. وعلى الآيفون، الطرازات الحديثة نسبياً. والتطبيق الجيد يتحقق وحده، ويقترح على الهواتف الأخرى عرضاً ثلاثي الأبعاد أو صورة مع القياسات.` },
        { q: 'هل يلزم تطبيق، أم يكفي موقع؟', a: `الموقع يكفي حين يشتري الشخص مرة واحدة: زر في صفحة المنتج يفتح عارض الهاتف بلا تثبيت. ويصبح التطبيق مبرّراً لقياس الغرف وحفظها، والعودة كثيراً، وتجهيز البائعين، والعمل بلا شبكة.` },
        { q: 'من يصنع النماذج ثلاثية الأبعاد لمنتجاتي؟', a: `ثلاثة احتمالات: ورشتكم، انطلاقاً من ملفات التصنيع بعد تخفيفها؛ أو الشركة التي تبني التطبيق؛ أو مصمّم نماذج مستقل. وفي كل الحالات، يقيس شخص آخر المنتج الحقيقي قبل النشر، والملفات المصدرية ملك لكم.` },
        { q: 'ما الفرق بين الجولة الافتراضية والواقع المعزز؟', a: `الجولة الافتراضية تأخذكم إلى مكان لستم فيه، مثل شقة لم تُبنَ بعد. والواقع المعزز يضيف شيئاً إلى المكان الذي أنتم فيه، مثل أريكة في صالونكم. وللمشتري البعيد، تكون الجولة الافتراضية أنفع في الغالب.` },
        { q: 'هل يعمل من دون اتصال؟', a: `نعم، في تطبيق سبق أن نزّل النماذج: فوضع القطعة يُحسب في الهاتف. وهذا مفيد لبائع في زيارة أو في معرض. أما من صفحة ويب، فتلزم الشبكة على الأقل لفتح الصفحة واستلام النموذج.` },
        { q: 'هل يمكن أن يكون التطبيق بالعربية والفرنسية؟', a: `نعم، والأفضل التخطيط لذلك منذ الشاشة الأولى. فالنصوص وتعليمات الكاميرا والبطاقات موجودة باللغتين. وبالعربية تُقرأ الشاشة من اليمين إلى اليسار، وتحافظ القياسات مثل 228 سم على ترتيبها المعتاد.` },
        { q: 'هل القياسات المعروضة دقيقة؟', a: `قد يكون النموذج دقيقاً إن قاسه شخص. أما موضعه في الغرفة فيتوقف على الهاتف والأرضية والضوء. لذلك يجب قياس الفارق في غرف حقيقية منذ الدليل الأول. وللمرور من باب، اعتمدوا دائماً على القياسات المكتوبة.` },
        { q: 'هل يمكن عرض شقة قبل بنائها؟', a: `نعم. من المخططات نصنع نموذجاً، ثم جولة افتراضية ثلاثية الأبعاد، وأحياناً مجسّماً يوضع على طاولة بالواقع المعزز. ويجب أن تتبع المساحات والأبواب والأعمدة المخطط المحدّث. أما العبارات الواجب كتابتها فتُراجع مع مستشاركم.` },
        { q: 'هل ترسل الكاميرا صوراً من بيتي؟', a: `ليست بحاجة إلى ذلك. فوضع القطعة يُحسب في الهاتف. والتطبيق المبني جيداً يُبقي الصورة في الجهاز، ولا يرسلها إلا إذا شاركتموها بأنفسكم. اطرحوا السؤال قبل شراء تطبيق أو طلب بنائه.` },
        { q: 'ما أفضل شركة لإنشاء تطبيق الواقع المعزز في الجزائر؟', a: `هي التي تضع منتجكم في غرفتكم، وتناولكم المتر، وتُريكم ما يحدث على بلاط أبيض وعلى هاتف قديم، وتقول لكم متى تكفي صورة. قارنوا بين ثلاث شركات بالأسئلة السبعة في هذه الصفحة. وSymloop، في الجزائر العاصمة وسطيف، تجيب عن الأسئلة نفسها.` },
      ] },
    ],
    pullQuotes: [
      { after: 3, text: 'الإبهار يدوم عشر ثوانٍ. والسنتيمتر الصحيح هو الذي يبيع.' },
      { after: 10, text: 'التطبيق يُبنى مرة واحدة. أما النماذج فتُقاس واحداً واحداً.' },
      { after: 19, text: 'واقع معزز يتوقف عند ابتسامة الزبون لم يبع شيئاً.' },
    ],
    cta: { eyebrow: 'ثلاث قطع، وعشرة أماكن، ومتر', title: 'ما السؤال الذي يطرحه زبائنكم قبل أن يقولوا «سأفكر في الأمر»؟', body: 'أرسلوه إلينا، مع ثلاثة منتجات وقياساتها. Symloop، شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. نطاق مكتوب قبل البدء، وعرض تجريبي كل أسبوعين، والشيفرة والحسابات باسمكم.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: '/blog/creer-une-visite-virtuelle-algerie-2027-360-immobilier-hotel-musee-application-logiciel/', kind: 'جولة افتراضية', name: 'إنشاء جولة افتراضية: 360 والعقارات والفنادق والمتاحف' },
      { href: L.catalogue, kind: 'كتالوج', name: 'إنشاء كتالوج إلكتروني محدّث دائماً' },
      { href: L.config, kind: 'تخصيص', name: 'منتج حسب الطلب: الخيارات والقيود وعرض السعر' },
      { href: L.ecommerce, kind: 'تجارة إلكترونية', name: 'إنشاء موقع تجارة إلكترونية: التوصيل والإرجاع' },
      { href: L.promoteur, kind: 'عقار', name: 'البيع على المخطط: فضاء المشتري' },
      { href: L.flutter, kind: 'هاتف', name: 'Flutter أم React Native: كيف نختار' },
      { href: L.menuiserie, kind: 'نجارة', name: 'برنامج النجارة: عرض سعر لكل إطار' },
    ] },
  },
};

const KEYWORDS = "application réalité augmentée, application de réalité augmentée, application réalité augmentée algérie, créer une application de réalité augmentée, développement application réalité augmentée, réalité augmentée en Algérie, réalité augmentée, application AR, application 3D, modèle 3D, visionneuse 3D, visite virtuelle 3D, visite virtuelle immobilier, visite virtuelle appartement sur plan, configurateur 3D, application décoration intérieur, voir un meuble chez soi, réalité augmentée meuble, réalité augmentée cuisine, réalité augmentée immobilier, réalité augmentée maintenance, réalité augmentée formation, réalité augmentée musée, réalité augmentée e-commerce, ARKit, ARCore, WebXR, USDZ, GLB, application réalité augmentée gratuite, meilleure entreprise réalité augmentée algérie, augmented reality app, augmented reality app development, AR app development, augmented reality Algeria, AR furniture app, 3D configurator, virtual tour, 3D virtual tour, AR product visualization, interior design app, تطبيق الواقع المعزز, تطوير تطبيق الواقع المعزز, إنشاء تطبيق الواقع المعزز, الواقع المعزز, الواقع المعزز في الجزائر, جولة افتراضية, جولة افتراضية للشقق, عرض ثلاثي الأبعاد, نموذج ثلاثي الأبعاد, تطبيق ديكور منزلي, أفضل شركة لتطوير الواقع المعزز, Symloop";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}

export async function getStaticProps({ locale }) {
  return { props: { ...(await serverSideTranslations(locale, ['common'])) } };
}
