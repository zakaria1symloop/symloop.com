import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/application-reconnaissance-plante-algerie-2027-photo-nom-maladie-des-feuilles-ia.mjs';

const SLUG = 'application-reconnaissance-plante-algerie-2027-photo-nom-maladie-des-feuilles-ia';
const FIGURES = ['seuil', 'photo', 'test', 'lieu', 'liste'];
const DATE = '2026-12-30';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  topia: '/top-entreprises-ia-algerie/',
  entia: '/entreprises-ia-algerie/',
  topapp: '/top-entreprises-developpement-application-algerie/',
  ia: '/blog/mettre-de-l-ia-dans-une-application-algerie-2027-cinq-fonctions-recherche-documents-extraction-factures-classification-cout-par-requete/',
  mesurer: '/blog/mesurer-qu-une-ia-marche-avant-la-production-algerie-2027-jeu-d-evaluation-taux-d-erreur-hallucinations-regressions-seuil-de-livraison/',
  photos: '/blog/photos-qui-font-foi-application-algerie-2027-capture-compression-envoi-reprenable-stockage-objet-empreinte-horodatage-acces-signe/',
  factures: '/blog/lire-factures-bons-de-commande-pieces-par-ia-algerie-2027-photo-en-champs-verifies-schema-controles-validation-humaine-erp/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  gps: '/blog/application-gps-hors-ligne-algerie-2027-carte-sans-internet-sahara-montagne-trace-retour/',
  agricole: '/blog/application-gestion-agricole-algerie-2026/',
  prive: '/blog/deployer-un-modele-ia-sur-ses-serveurs-algerie-2027-llm-prive-quel-modele-quelle-machine-cout-par-requete-quand-rester-sur-une-api/',
  vision: '/blog/ia-computer-vision-industrie-algerie-2026/',
  pieces: '/blog/logiciel-pieces-auto-algerie-2027-magasin-pieces-detachees-recherche-par-vehicule-references-equivalentes-emplacements-demandes-non-servies/',
  android: '/blog/creer-une-application-android-algerie-2027-telephones-modestes-batterie-permissions-apk-google-play/',
  langues: '/blog/application-en-arabe-et-en-francais-algerie-2027-droite-a-gauche-chiffres-dates-polices-traductions-darija-ce-qu-on-construit/',
  agence: '/blog/agence-ia-algerie-2027-choisir-une-entreprise-d-intelligence-artificielle-essai-sur-vos-donnees-cout/',
  cahier: '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/',
  recette: '/blog/cahier-de-recette-informatique-algerie-2027-exemple-rempli-tester-une-application-avant-de-signer/',
  mohanty: 'https://www.frontiersin.org/journals/plant-science/articles/10.3389/fpls.2016.01419/full',
  pnget: 'https://my.plantnet.org/doc/getting-started/introduction',
  pnmal: 'https://my.plantnet.org/doc/api/diseases',
  wapp: 'https://support.apple.com/guide/iphone/identify-objects-in-your-photos-and-videos-iph21c29a1cf/ios',
  createml: 'https://developer.apple.com/documentation/createml/creating-an-image-classifier-model',
  splg: 'https://scikit-learn.org/stable/modules/cross_validation.html',
  splk: 'https://scikit-learn.org/stable/common_pitfalls.html',
  cal: 'https://arxiv.org/abs/1706.04599',
  gbif: 'https://api.gbif.org/v1/occurrence/search?country=DZ&taxonKey=6&limit=0&facet=mediaType&facet=license',
};

const CONTENT = {
  fr: {
    kind: 'Pépinières, semenciers, coopératives, grandes fermes, jardins botaniques, porteurs de projet · Algérie · 2027',
    title: 'Application reconnaissance plante en Algérie (2027) : elle donne un nom, même quand elle ne sait pas',
    dek: 'Un modèle choisit un nom dans une liste. Si personne ne lui a appris à dire « je ne sais pas », il en donne un pour tout. Comment construire une application qui reconnaît une plante ou une maladie des feuilles, et qui s’arrête quand elle doute.',
    publishedAt: 'Décembre 2026', readTime: '40 min de lecture', author: 'Symloop', about: ['Application reconnaissance plante', 'Application identifier plante', 'Application maladie des plantes', 'Application reconnaissance photo', 'Reconnaître un objet en photo', 'Classification d’images', 'Seuil de confiance', 'Photos d’apprentissage et de test'],
    intro: [
      `**Application reconnaissance plante : un modèle donne un nom, choisi dans une liste apprise à partir de photos ; si on ne lui a pas appris à refuser, il donne un nom à tout, même à une feuille qui n’est pas dans sa liste.** Une telle application se construit donc autour de quatre choses : les bonnes photos, prises là où elle servira ; un test honnête ; la réponse « je ne sais pas » ; et une personne qui regarde les cas douteux.`,
      `Cette page s’adresse à une pépinière, à un fournisseur de semences ou de produits agricoles, à une coopérative, à une grande ferme à plusieurs sites, à un jardin botanique, à une université, à un parc, et à toute personne qui veut créer une application de reconnaissance de plantes. Elle sert aussi à une entreprise qui veut reconnaître ses propres objets en photo : pièces, tissus, carreaux. Aucune connaissance en programmation n’est nécessaire.`,
      `**Vous voulez seulement le nom d’une fleur ?** Des applications le font déjà : [Pl@ntNet](${L.pnget}), projet de science participative, ou la fonction [Recherche visuelle](${L.wapp}) d’un iPhone. Cette page ne vous apprendra rien de plus.`,
      `**Les exemples sont construits :** le fournisseur, le technicien, la liste de douze noms, les 100 photos, les 40 plantes, les 600 photos, la journée de 30 photos et les 24 surprises. Ils montrent un mécanisme et ne mesurent aucune application réelle. Seuls les chiffres des pages citées sont réels ; elles ont été lues le 30 décembre 2026 et peuvent changer.`,
    ],
    sections: [
      { heading: 'Une feuille de figuier, et l’écran répond « Vigne, 91 % »', body: [
        `La scène est construite pour l’exemple. Un fournisseur de semences et de jeunes plants a fait faire une application. Elle connaît douze noms : des plantes et quelques problèmes de feuilles.`,
      ], preOrdered: [
        `**Au bureau.** On montre douze photos, une par nom. L’application donne douze bons noms. Tout le monde est content.`,
        `**Chez un client, le matin.** Le technicien photographie une feuille de tomate. Bon nom.`,
        `**Près du portail.** Il photographie une feuille de figuier, par curiosité. Le figuier n’est pas dans la liste. L’écran affiche : « Vigne, 91 % ».`,
        `**Dix secondes plus tard.** Le technicien sourit et range son téléphone. Il connaît les deux plantes.`,
      ], after: [
        `Rien n’est en panne. L’application devait choisir entre douze noms, et la vigne était celui qui ressemblait le plus. Personne ne lui avait donné une treizième réponse.`,
        `**Le technicien a vu l’erreur. Le client, seul avec le téléphone, ne l’aurait pas vue.** C’est pour lui que l’application est faite, et la suite de cette page traite de cet écart.`,
      ] },
      { heading: 'La réponse courte, en huit décisions', body: [
        `Chacune est expliquée plus bas.`,
      ], list: [
        `**Reconnaître, c’est choisir dans une liste.** La liste est la première décision, avant les photos et avant l’écran.`,
        `**Un score n’est pas une chance d’avoir raison** tant qu’on ne l’a pas vérifié avec ses propres photos.`,
        `**Une photo prise sur une table blanche n’apprend pas un champ.**`,
        `**La même plante des deux côtés du test,** et le test mesure la mémoire.`,
        `**« Je ne sais pas » est une réponse,** comme « reprenez la photo » ou « montrez-la au technicien ».`,
        `**Nommer n’est pas conseiller.** L’application ne dit jamais quoi mettre sur un champ.`,
        `**Une personne lit les cas douteux,** et sa réponse arrive à celui qui a pris la photo.`,
        `**Une photo corrigée est la plus utile** de votre collection : elle montre où l’application se trompe.`,
      ], after: [
        `**Ce que cette page ne traite pas.** Les autres fonctions d’IA d’une application : [mettre de l’IA dans une application](${L.ia}). L’évaluation d’une IA en général : [mesurer qu’une IA marche](${L.mesurer}). La photo comme preuve : [les photos qui font foi](${L.photos}). La lecture d’une facture : [les documents en photo](${L.factures}). L’envoi plus tard : [la synchronisation hors ligne](${L.horsligne}). La carte dans un champ sans réseau : [l’application GPS hors ligne](${L.gps}). La gestion d’une ferme : [l’application agricole](${L.agricole}).`,
      ] },
      { heading: 'Faut-il construire la vôtre ? Trois cas honnêtes', body: [
        `Un seul des trois demande un modèle à vous.`,
      ], preOrdered: [
        `**Une application existante est suffisante.** Vos équipes veulent le nom d’une plante sauvage ou ornementale, de temps en temps. Essayez Pl@ntNet sur vingt plantes que vous connaissez et comptez les bons noms.`,
        `**Un service existant, relié à votre application.** Pl@ntNet propose [une interface pour développeurs](${L.pnget}) : on envoie de 1 à 5 images d’une même plante, elle renvoie les espèces les plus probables avec un score. Sa documentation a aussi une page pour [les maladies](${L.pnmal}), qui précise que la fonction ne couvre pour l’instant qu’une liste limitée d’espèces et de maladies, et une autre pour les variétés. Ce chemin convient si sa liste contient vos plantes et si ses conditions vous conviennent. L’usage commercial a les siennes : lisez-les avant de commencer.`,
        `**Votre modèle.** La liste, les photos et la décision sont votre métier : vos variétés, vos fermes, vos problèmes de feuilles, vos mots. Dans ce cas, la collection de photos devient votre bien le plus long à constituer.`,
      ], after: [
        `Rien n’empêche de commencer par le deuxième cas et de passer au troisième pour les seuls noms que le service ne connaît pas. Gardez vos photos corrigées dès le premier jour : elles serviront dans les deux cas.`,
      ] },
      { heading: 'Comment ça marche, en cinq mots', body: [
        `Cinq mots reviennent dans toute la page. Les voici sans formule.`,
      ], list: [
        `**La liste.** Tous les noms que l’application a le droit de répondre. Elle ne peut pas en inventer un autre.`,
        `**Les photos d’apprentissage.** Des images déjà nommées par une personne. Le modèle y cherche ce qui distingue un nom d’un autre.`,
        `**Le modèle.** Le fichier obtenu. Il reçoit une photo et donne une note à chaque nom de la liste.`,
        `**Le score.** La note du premier nom, écrite en pour cent. Les notes de tous les noms font 100 ensemble : il y a donc toujours un premier, même devant une chaussure.`,
        `**Le seuil.** Le score en dessous duquel l’application se tait. C’est vous qui le choisissez.`,
      ], after: [
        `Voilà pourquoi le figuier est devenu une vigne. Les douze notes devaient faire 100, et aucune n’était réservée à « autre chose ».`,
        `Un modèle ne sait pas ce qu’est une feuille. Il a trouvé des formes et des couleurs qui vont avec un nom. Si toutes les photos de vigne ont été prises le soir, la lumière du soir peut faire partie de sa « vigne ».`,
      ] },
      { heading: 'La liste d’abord : douze noms bien séparés', body: [
        `La question « combien de plantes saura-t-elle reconnaître ? » vient trop tôt. Commencez par : « quels noms changent quelque chose pour nous ? »`,
      ], list: [
        `**Douze noms bien séparés valent mieux que 200 noms approximatifs.** Une liste courte se photographie, se teste et se corrige.`,
        `**Pour chaque nom, écrivez son jumeau :** la plante ou le problème avec lequel vos équipes le confondent. Si deux jumeaux se distinguent seulement au toucher ou au microscope, une photo ne suffira pas. Faites-en un seul nom : « l’un des deux, à vérifier ».`,
        `**« Saine » est un nom.** Une liste de problèmes sans « feuille saine » trouve un problème à chaque feuille.`,
        `**« Autre plante » est un nom aussi.** Et « pas une plante ». Nous y revenons avec les 24 surprises.`,
        `**Un nom que personne n’utilise sort de la liste.** Demandez pour chacun : « que faisons-nous de différent quand nous lisons ce nom ? »`,
      ], after: [
        `Vos fiches de vente, vos carnets de visite et les questions des clients donnent la première liste. Une heure avec deux techniciens et un tableau vaut mieux qu’un catalogue.`,
      ] },
      { heading: 'Un nom, plusieurs langues, un seul nom clé', body: [
        `Vos clients disent un nom, vos étiquettes en portent un autre. L’application doit accepter les deux.`,
      ], list: [
        `**Le nom latin sert de clé.** Il ne s’affiche pas forcément en grand, mais tout s’y rattache : photos, fiches, traductions.`,
        `**Le français, l’arabe et l’anglais** sont des colonnes à côté de cette clé.`,
        `**Le nom local a sa colonne, avec sa région.** Le même mot peut désigner deux plantes dans deux endroits. Deux noms clés l’empêchent de les mélanger.`,
        `**La recherche trouve tous ces noms,** avec ou sans accent, en lettres arabes ou latines.`,
        `**Un problème de feuille a aussi une clé** et une description courte, en mots que l’on peut vérifier à l’œil.`,
      ], after: [
        `Faites relire chaque nom local par une personne de la région. Pour les écrans de droite à gauche, voyez [l’application en arabe et en français](${L.langues}).`,
      ] },
      { heading: 'À partir de quel score répondre ?', body: [
        `Voici cent photos prises aux champs. Quatre-vingts montrent un nom de la liste, vingt montrent autre chose, dont la feuille de figuier de la scène. Tout est construit. Déplacez le seuil : en dessous, l’application répond « je ne sais pas ».`,
      ], visual: 'seuil', after: [
        `**Sans seuil :** 64 bons noms et 36 noms faux. Les 20 photos hors de la liste ont toutes reçu un nom. **Seuil 80 % :** 39 bons noms, 11 noms faux, 50 « je ne sais pas ». **Seuil 95 % :** 11 bons noms, 2 noms faux, 87 « je ne sais pas ».`,
        `La vigne à 91 % résiste jusqu’au seuil 90 %. Un seuil seul ne règle donc pas la scène : il faut aussi « autre plante » dans la liste, avec ses photos.`,
        `**Le seuil n’améliore pas le modèle. Il partage le travail entre l’application et une personne.** À 80 %, parmi les 50 photos sans réponse, 25 avaient le bon nom en première place : une personne le confirmera. Les 25 autres auraient été des erreurs affichées.`,
        `Qui choisit ? Le métier, pas le développeur. Demandez ce que coûte un nom faux et ce que coûte une question au technicien. Le seuil peut être différent pour chaque nom : plus haut pour deux jumeaux, plus bas pour une feuille que rien n’imite dans votre liste.`,
      ] },
      { heading: 'Ce que « 91 % » veut dire, et ce qu’il ne dit pas', body: [
        `On lit « 91 % » comme « 91 chances sur 100 ». Ce n’est vrai que si quelqu’un l’a vérifié. Un article de recherche de 2017, signé Guo et d’autres auteurs, constate que les réseaux de neurones modernes [« are poorly calibrated »](${L.cal}) : leurs scores correspondent mal à leurs réussites. Un autre, de Hendrycks et Gimpel (2016), observe que les bonnes réponses tendent à recevoir des scores plus élevés que les erreurs et que les images hors liste. Le score aide donc à trier. Il ne garantit pas.`,
        `La vérification tient sur une feuille de papier : rangez les réponses par tranche de score et comptez les bonnes. Avec les cent photos construites de la figure :`,
      ], list: [
        `**Score de moins de 50 % :** 9 réponses, 3 bonnes.`,
        `**Score de 50 à 59 % :** 11 réponses, 5 bonnes.`,
        `**Score de 60 à 69 % :** 14 réponses, 7 bonnes.`,
        `**Score de 70 à 79 % :** 16 réponses, 10 bonnes.`,
        `**Score de 80 à 89 % :** 21 réponses, 15 bonnes.`,
        `**Score de 90 % et plus :** 29 réponses, 24 bonnes.`,
      ], after: [
        `Dans cet exemple, « 80 et quelques » veut dire 15 fois sur 21, et non 8 fois sur 10 ou plus. Refaites ce tableau avec vos photos à chaque nouvelle version du modèle.`,
        `**N’affichez jamais le pourcentage seul.** Des mots liés à votre tableau sont plus clairs : « probable », « à vérifier », « je ne sais pas ».`,
      ] },
      { heading: 'Que photographie-t-on ?', body: [
        `Quarante plantes, toutes dans la liste. Le modèle est le même ; seule la façon de prendre la photo change. L’exemple est construit, à mesurer avec vos propres plantes. Choisissez une habitude.`,
      ], visual: 'photo', after: [
        `**La plante entière, à deux mètres :** 13 bons noms, 19 noms faux, 8 photos à refaire. La feuille n’occupe que quelques points de l’image, et le sol prend le reste. **Une feuille en main, face au ciel :** 20, 11 et 9. On voit un contour noir, sans nervures.`,
        `**Une feuille à plat, de près, à l’ombre :** 29, 6 et 5. **Trois photos, la feuille, son dessous et la plante :** 33, 4 et 3. Chaque photo répond à une question que les autres laissent ouverte.`,
        `Il y a une limite : les photos d’apprentissage doivent ressembler à celles de l’usage. Si vos utilisateurs photographient à deux mètres, il faut les guider, ou apprendre avec des photos prises à deux mètres.`,
      ] },
      { heading: 'L’application guide la main avant d’envoyer', body: [
        `Une mauvaise photo se refait sur place, devant la plante. Le soir, il est trop tard. Le contrôle se fait donc avant l’analyse.`,
      ], list: [
        `**Un contour** au milieu de l’écran, à la taille voulue. La feuille le remplit.`,
        `**Une phrase à la fois :** « Trop sombre. Tournez-vous. » « Approchez. » « Une seule feuille. » « Tenez le téléphone immobile. »`,
        `**La photo est contrôlée** pour la lumière, le flou et la taille du sujet. Si elle échoue, l’écran dit pourquoi.`,
        `**Trois cases :** feuille, dessous, plante. La troisième peut rester vide, et la fiche le note.`,
        `**Un bouton « envoyer quand même ».** Au bout de deux essais, la personne décide. La photo part avec la mention « prise difficile ».`,
        `**Les refus sont comptés** par raison et par modèle de téléphone. Si « trop sombre » revient partout, c’est le réglage qu’il faut revoir.`,
      ], after: [
        `Une photo choisie dans la galerie passe les mêmes contrôles, plus un : sa date. Une photo de l’an dernier décrit la feuille de l’an dernier.`,
      ] },
      { heading: 'Combien de photos ? La variété avant le nombre', body: [
        `[La page d’Apple sur la création d’un modèle](${L.createml}) demande au moins 10 images par catégorie, et ajoute que le résultat s’améliore avec des images plus variées, sous plusieurs angles et plusieurs lumières. Elle demande aussi d’équilibrer les catégories : pas 10 images pour l’une et 1000 pour l’autre.`,
        `**Dix images sont une ligne de départ pour un essai, pas pour un champ.** Aucun nombre ne peut être promis avant un premier test. Ce que l’on peut prévoir, c’est la variété.`,
      ], list: [
        `**Plusieurs fermes.** Autre sol, autre arrosage, autre variété.`,
        `**Plusieurs mois.** Jeune feuille, feuille adulte, feuille de fin de saison.`,
        `**Plusieurs téléphones,** dont un modeste.`,
        `**Plusieurs lumières :** matin, midi, ombre, temps couvert.`,
        `**Plusieurs degrés du même problème,** du premier signe au plus visible.`,
        `**Plusieurs personnes** qui prennent les photos.`,
      ], after: [
        `Tenez un tableau : un nom par ligne, une ferme par colonne. Une case vide se remplit avant d’ajouter cent photos à une case pleine. **Cinquante photos de la même plante, le même matin, n’apportent presque aucune variété.**`,
        `Et prenez les photos comme le modèle les verra. La documentation de Pl@ntNet va dans le même sens : la reconnaissance varie d’une espèce à l’autre et dépend d’abord du nombre d’images de cette espèce dans sa base, puis de la qualité des images envoyées.`,
      ] },
      { heading: 'D’où viennent les photos : les vôtres, puis les collections', body: [
        `Vos photos d’abord. Elles montrent vos plantes, vos sols et vos téléphones, et vous savez qui les a prises.`,
        `Des collections publiques existent. L’index mondial GBIF, interrogé le 30 décembre 2026, compte [220 491 observations de plantes pour l’Algérie](${L.gbif}), dont 153 611 avec une image. Ces observations portent trois licences : CC BY pour 128 652, CC BY-NC pour 62 994, CC0 pour 28 845. **Ce sont les licences des fiches d’observation. Chaque photo porte la sienne,** à lire une par une.`,
      ], list: [
        `**« NC » veut dire non commercial.** La licence limite la photo à un usage non commercial. Pour un produit vendu, demandez l’accord de l’auteur, par écrit.`,
        `**« BY » demande de citer l’auteur.** Gardez son nom, le lien et la licence à côté de chaque fichier, dès le téléchargement. Plus tard, il faudrait les rechercher une par une.`,
        `**Une photo trouvée par un moteur de recherche** n’a pas de licence connue. Laissez-la.`,
        `**Une photo d’herbier ou de laboratoire** montre bien la forme. Elle ne remplace pas une photo de champ.`,
      ], after: [
        `Ceci n’est pas un avis juridique. Pour un cas particulier, posez la question à l’auteur ou à un juriste.`,
      ] },
      { heading: 'Qui donne le nom ? Deux personnes, séparément', body: [
        `Le modèle apprend ce qu’on lui dit. Si le nom écrit sous la photo est faux, il apprend l’erreur, avec application.`,
      ], preOrdered: [
        `**Deux personnes qui connaissent la plante** nomment les mêmes photos, chacune de son côté, sans voir la réponse de l’autre.`,
        `**Les noms identiques** entrent dans la collection.`,
        `**Les désaccords** sont mis à part, avec les deux noms.`,
        `**Une troisième personne,** ou une analyse quand elle existe, tranche. Sinon la photo reste « incertaine ».`,
      ], after: [
        `Exemple construit : 60 photos, 51 noms identiques et 9 désaccords. **Ces 9 photos apprennent plus que les 51 autres.** Elles montrent quels noms sont des jumeaux, quel signe manque sur l’image, et parfois que deux techniciens n’utilisent pas le même mot pour la même chose.`,
        `Si vos deux spécialistes ne sont pas d’accord sur une photo, n’attendez pas mieux du modèle.`,
      ] },
      { heading: 'Ce que la photo contient sans le montrer', body: [
        `Une image prise par un téléphone peut contenir l’endroit exact, l’heure et le modèle de l’appareil. Le champ appartient à quelqu’un.`,
      ], list: [
        `**Demandez.** Une phrase avant la première photo : à quoi elle sert, qui la voit, combien de temps elle est gardée.`,
        `**Gardez la commune, pas le point.** Pour la collection, le nom de la commune suffit ici. Le point exact est retiré du fichier.`,
        `**Un visage, une plaque, une maison :** l’application propose de recadrer. Sinon la photo n’entre pas dans la collection.`,
        `**Le client peut dire non** à la collection et garder la réponse. Deux cases séparées.`,
        `**Une photo retirée est retirée partout,** y compris de la prochaine version du modèle.`,
      ], after: [
        `Notez pour chaque photo son auteur, son accord et sa date. Sans ces trois lignes, vous ne pourrez pas dire d’où vient votre modèle.`,
      ] },
      { heading: 'Comment l’a-t-on testée ? La question d’un acheteur', body: [
        `Un développeur annonce « 98 % ». Demandez comment ce chiffre a été obtenu. Voici une collection construite : 6 fermes, 20 plantes par ferme, 5 photos par plante, soit 600 photos. On en met une partie de côté pour le test. L’application livrée ensuite est toujours la même. Seule la façon de choisir les photos de test change.`,
      ], visual: 'test', after: [
        `**Photos tirées au hasard : 98 sur 100 annoncés,** 62 ensuite sur une ferme jamais vue. Écart : 36 points. Sur 120 plantes, 75 sont des deux côtés, et chacune des 100 photos de test montre une plante déjà vue pendant l’apprentissage. Le test a mesuré la mémoire.`,
        `**Plantes gardées entières :** 83 annoncés, 21 points d’écart. Aucune plante n’est partagée, mais les fermes le sont. **Une ferme mise à part :** 71 annoncés, 9 points. **Une nouvelle ferme, un autre mois :** 68 annoncés, 6 points. Il reste un écart, parce qu’une autre ferme est encore une autre ferme.`,
        `**Le chiffre le plus bas est le plus utile : c’est le plus proche de ce que vos clients rencontreront.** Un développeur qui annonce 68 avec la bonne méthode vous informe mieux qu’un autre qui annonce 98 sans dire comment.`,
        `Les outils existent. La documentation de scikit-learn décrit [une séparation par groupes](${L.splg}) qui empêche un même groupe d’être à la fois dans l’apprentissage et dans le test. Une autre de ses pages explique [la fuite de données](${L.splk}) : elle donne des estimations trop optimistes, puis de moins bons résultats sur des données nouvelles.`,
      ] },
      { heading: 'Une étude de 2016 : 99,35 %, puis un peu plus de 31 %', body: [
        `[Mohanty, Hughes et Salathé](${L.mohanty}) ont entraîné un modèle sur 54 306 photos de feuilles prises dans des conditions contrôlées : 14 espèces cultivées, 26 maladies, 38 réponses possibles.`,
      ], list: [
        `**Sur des photos de la même collection,** mises de côté pour le test : 99,35 % de bonnes réponses.`,
        `**Sur des photos prises dans d’autres conditions :** un peu plus de 31 %.`,
        `**En répondant au hasard** entre 38 possibilités : 2,6 %.`,
      ], after: [
        `Les auteurs l’écrivent eux-mêmes : il faut des photos d’apprentissage plus diverses. C’est une étude, de 2016, avec les modèles de l’époque. Ce n’est pas une règle générale, et votre écart sera différent. Mais la question reste bonne : **« et sur des photos prises ailleurs ? »**`,
      ] },
      { heading: 'Où la photo est-elle analysée ?', body: [
        `Une journée construite de 30 photos, dont 11 prises sans réseau. Le téléphone hésite sur 9 d’entre elles. Chaque photo pèse 0,4 Mo après réduction : une hypothèse, à mesurer avec les vôtres. Changez l’endroit où le modèle travaille.`,
      ], visual: 'lieu', after: [
        `**Sur un serveur seulement :** 19 réponses sur place, 11 en attente, 12,0 Mo envoyés, et les 30 photos sortent du téléphone. **Sur le téléphone seulement :** 30 réponses, rien n’est envoyé, et personne d’autre ne voit les photos douteuses.`,
        `**Téléphone, puis serveur si le réseau est là :** 30 réponses sur place, 7,6 Mo, 19 photos relues par un modèle plus grand. **Téléphone, et seulement les doutes au serveur :** 26 réponses sur place, 4 en attente, 3,6 Mo, 9 photos sorties.`,
        `Le quatrième montage est celui qui nourrit la file du technicien sans envoyer le reste. Ce n’est pas toujours le bon : un jardin botanique couvert par le Wi-Fi peut vivre avec un serveur.`,
      ] },
      { heading: 'Ce que chaque montage demande', body: [
        `Chacun demande du travail, à un endroit différent.`,
      ], list: [
        `**Sur le serveur.** La liste se met à jour en un seul endroit. Il faut une machine, une surveillance, et une réponse prévue quand le réseau manque.`,
        `**Sur le téléphone.** Le modèle fait partie de l’application, ou se télécharge ensuite. Il doit être assez petit et assez rapide pour un téléphone ancien : essayez sur le plus vieux de vos équipes. La documentation de ML Kit, de Google, décrit comment utiliser un modèle à soi sur Android et sur iPhone ; Core ML est l’outil d’Apple.`,
        `**Les deux.** Il faut deux modèles, ou un modèle en deux tailles, et une règle écrite quand ils ne sont pas d’accord : on garde le doute, pas la moyenne.`,
        `**Dans tous les cas,** la version du modèle et celle de la liste s’affichent dans la réponse et s’enregistrent avec elle.`,
      ], after: [
        `ML Kit fournit aussi un modèle prêt à l’emploi, qui reconnaît plus de 400 catégories courantes. Il peut dire « plante ». Il ne connaît pas vos variétés.`,
        `Si vos photos ne doivent pas sortir de vos murs, le serveur peut être le vôtre : voyez [un modèle d’IA sur ses serveurs](${L.prive}). Pour l’envoi des photos en retard, [la synchronisation hors ligne](${L.horsligne}) décrit la file d’attente.`,
      ] },
      { heading: 'Vingt-quatre surprises, cinq réponses sans nom de plante', body: [
        `Voici 24 photos que personne n’avait prévues, construites pour l’exemple : une feuille saine couverte de poussière, une mauvaise herbe inconnue, une main, un tas de terre, une ombre, une étiquette, une feuille floue, une feuille avec deux problèmes. Et la feuille de figuier de la scène. Ajoutez des réponses à la liste.`,
      ], visual: 'liste', after: [
        `**Aucune des cinq réponses :** 24 noms faux. **« Feuille saine » seule :** 6 photos bien classées, 18 noms faux. **Les cinq :** 24 bien classées. La plus utile ici est « autre plante », avec 7 photos ; dans votre collection, ce sera peut-être une autre.`,
        `La figure est généreuse : elle suppose que chaque réponse a été bien apprise. Dans une vraie application, une partie de ces photos resterait mal classée. **Ces réponses ont besoin de photos, comme les autres.** Il faut donc collecter les ratés exprès : des mains, des sols, des feuilles poussiéreuses, des plantes du bord du champ.`,
        `Deux de ces réponses ne parlent pas de la plante, mais de la suite. « Photo à refaire » renvoie à l’appareil. « À montrer au technicien » renvoie à une personne.`,
      ] },
      { heading: 'L’écran de réponse : jamais un nom seul', body: [
        `Un nom seul se croit ou se rejette. Une réponse complète se vérifie.`,
      ], list: [
        `**Un mot de confiance :** « probable », « à vérifier », « je ne sais pas ».`,
        `**Le nom,** dans la langue de la personne, avec le nom latin en petit.`,
        `**Le deuxième nom,** quand il est proche. « Vigne ou figuier ? » aide plus qu’un seul nom sûr de lui.`,
        `**Trois photos de comparaison,** prises chez vous, avec leur date.`,
        `**Les deux signes** qui séparent ce nom de son jumeau.`,
        `**Une question à laquelle on répond à l’œil :** « Voyez-vous des vrilles sur la tige ? Oui. Non. Je ne sais pas. »`,
        `**La date de la liste :** « Liste du 13 décembre 2026, douze noms ». La personne sait que l’application ne connaît pas tout.`,
        `**Un bouton « ce n’est pas ça »,** aussi grand que « d’accord ».`,
      ], after: [
        `Pour le figuier de la scène, cette question suffit à changer la fin : la vigne porte des vrilles, le figuier n’en a pas.`,
      ] },
      { heading: 'Nommer n’est pas conseiller', body: [
        `« Application maladie des plantes » fait penser à une ordonnance. Celle que nous décrivons s’arrête avant.`,
      ], list: [
        `**Elle donne un nom possible** et ce qu’il faut regarder pour le confirmer.`,
        `**Elle ne donne aucun produit, aucune dose, aucun traitement.** Elle ne propose pas d’en acheter un depuis cet écran.`,
        `**Elle ne dit rien sur le fait de manger une plante ou de la toucher.** Ni pour une feuille, ni pour un fruit, ni pour un champignon.`,
        `**Elle envoie vers un technicien,** avec la photo, le nom proposé et le doute.`,
        `**Elle le dit :** « Ceci est un nom proposé à partir d’une photo. Un technicien confirme avant toute décision. »`,
      ], after: [
        `**Un même signe peut avoir plusieurs causes, et la photo n’en montre qu’une feuille.** Le sol, l’eau, l’historique du champ sont hors du cadre. C’est le travail du technicien, et l’application lui prépare le dossier.`,
      ] },
      { heading: 'La photo douteuse arrive chez quelqu’un', body: [
        `« Je ne sais pas » n’est utile que s’il est suivi de quelque chose.`,
      ], preOrdered: [
        `**La photo entre dans une file,** avec les deux premiers noms, la commune et la question de l’utilisateur.`,
        `**Un technicien l’ouvre.** Il voit d’abord la photo, puis les noms proposés, pour ne pas être influencé.`,
        `**Il choisit :** un nom de la liste, « hors de la liste », « photo à refaire », « visite nécessaire ».`,
        `**La réponse revient** dans le téléphone, avec le prénom de la personne et la date.`,
        `**La photo rejoint la collection** quand une deuxième personne a confirmé le nom.`,
        `**Une fois par mois,** on regarde les noms qui reviennent dans la file et n’existent pas dans la liste.`,
      ], after: [
        `Prévoyez qui regarde la file quand le technicien est absent, et ce que l’écran dit en attendant : « Reçue lundi à 10:20. Pas encore lue. » N’affichez pas un délai que personne ne tient.`,
      ] },
      { heading: 'Une fiche d’identification, remplie', body: [
        `Voici la même feuille de figuier, dans une application qui a la treizième réponse. La fiche est construite.`,
      ], list: [
        `**Numéro :** 0214. **Photos :** feuille, dessous, plante. Prises sur place.`,
        `**Date :** 14 décembre 2026. **Lieu :** le nom de la commune, sans point GPS.`,
        `**Accord :** réponse, oui ; collection, oui.`,
        `**Premier nom proposé :** vigne. **Deuxième nom :** autre plante.`,
        `**Mot de confiance affiché :** « à vérifier ».`,
        `**Signe vérifié par l’utilisateur :** vrilles sur la tige, « non ».`,
        `**Réponse affichée :** « Peut-être hors de notre liste. Envoyée au technicien. »`,
        `**Personne qui a confirmé :** Yanis, technicien. **Nom retenu :** figuier, hors de la liste.`,
        `**Corrigée le :** 15 décembre 2026. Deuxième avis : Lila, le 16 décembre 2026.`,
        `**Version de la liste :** 4. **Version du modèle :** 4.1. **Téléphone :** Android, 2021.`,
        `**Suite :** photo ajoutée à « autre plante ».`,
      ], after: [
        `La ligne la plus utile est la dernière. À la prochaine version, cette feuille ne sera plus une surprise.`,
      ] },
      { heading: 'La même fiche, vide, à copier', body: [
        `Copiez ces lignes dans un document. Essayez-les à la main sur dix photos avant de parler d’application.`,
      ], list: [
        `**Numéro :** [ ]`,
        `**Photos :** [feuille ; dessous ; plante entière ; prises sur place ou dans la galerie]`,
        `**Date et commune :** [ ]`,
        `**Accord du propriétaire :** [réponse ; collection]`,
        `**Premier nom proposé, deuxième nom :** [ ]`,
        `**Mot de confiance affiché :** [probable ; à vérifier ; je ne sais pas]`,
        `**Signe vérifié par l’utilisateur, sa réponse :** [ ]`,
        `**Phrase affichée :** [ ]`,
        `**Confirmé par, nom retenu, date :** [ ]`,
        `**Deuxième avis :** [ ]`,
        `**Version de la liste, version du modèle, téléphone :** [ ]`,
        `**Suite :** [ajoutée à quel nom ; à refaire ; visite]`,
      ] },
      { heading: 'La fiche de la liste : une ligne par nom', body: [
        `C’est le premier document du projet. Il tient dans un tableur. Une ligne remplie, construite :`,
      ], list: [
        `**Nom clé et noms affichés :** nom latin ; vigne ; كرمة ; nom local et région.`,
        `**Jumeau :** figuier, qui n’est pas dans la liste.`,
        `**Signe qui les sépare :** vrilles sur la tige, présentes chez la vigne.`,
        `**Photos collectées par ferme :** A, 40 ; B, 30 ; C, 0. Total : 70.`,
        `**Mois couverts :** mai, juin, septembre.`,
        `**Qui donne le nom :** deux techniciens, séparément.`,
        `**Ce que nous faisons de différent quand nous lisons ce nom :** une phrase.`,
      ], after: [
        `La ferme C est à zéro. C’est là qu’il faut aller, et non à la ferme A pour une quarante et unième photo.`,
        `Remplissez une ligne pour chacun de vos noms, y compris « feuille saine » et « autre plante ». Une ligne que personne ne sait remplir est un nom à retirer de la première version.`,
      ] },
      { heading: 'Les plantes changent : versions, saisons, nouveau test chaque mois', body: [
        `Une nouvelle saison, une nouvelle variété, un problème jamais vu : le modèle ne le saura pas, et son score ne baissera pas forcément.`,
      ], list: [
        `**Un jeu de photos fixe,** jamais utilisé pour l’apprentissage, sert de test chaque mois. Mêmes photos, même façon de compter.`,
        `**Quelques photos récentes en plus,** comptées à part. Si le jeu fixe reste stable et que les récentes baissent, la saison a changé.`,
        `**Une liste a une version et une date.** Un nom ajouté, fusionné ou retiré crée une version.`,
        `**Une mise à jour ne réécrit pas le passé.** Une fiche de décembre garde le nom donné en décembre. Si le nouveau modèle n’est plus d’accord, il ajoute une ligne : « relu le…, autre nom proposé », et une personne tranche.`,
        `**On peut revenir en arrière.** La version précédente reste prête tant que la nouvelle n’a pas passé le test.`,
      ], after: [
        `Comparez nom par nom, pas seulement le total. Un total qui monte peut cacher un nom dont les résultats ont fortement baissé.`,
      ] },
      { heading: 'Pièce, tissu, carreau : reconnaître un objet en photo', body: [
        `Une application de reconnaissance photo pour des objets se construit avec la même méthode. Un magasin de pièces, un marchand de tissus ou de carrelage a sa liste, ses jumeaux et ses surprises.`,
      ], list: [
        `**Ce qui ne change pas :** la liste courte, « je ne sais pas », les photos prises sur place, le test sur des objets jamais vus, la personne qui confirme.`,
        `**Ce qui disparaît :** les saisons et les stades de croissance.`,
        `**Ce qui arrive :** l’usure, la rouille, la graisse, les reflets, l’emballage, la pièce cassée dont il manque justement le bout utile.`,
        `**Les jumeaux sont plus proches.** Deux joints ne diffèrent que de deux millimètres : une pièce de monnaie ou une règle dans l’image donne l’échelle.`,
        `**Une référence imprimée se lit.** Quand il y a un code ou un numéro, lisez-le d’abord, et gardez l’image pour le reste.`,
        `**L’objet mis à part pour le test** est un autre exemplaire, pas une autre photo du même.`,
      ], after: [
        `Pour une chaîne de production, avec des caméras fixes, voyez [la vision par ordinateur dans l’industrie](${L.vision}). Pour un comptoir, [le logiciel de pièces auto](${L.pieces}) traite la recherche par véhicule et par référence.`,
      ] },
      { heading: 'Ce que l’IA peut faire ici, et ce qu’elle ne fait pas', body: [
        `Elle propose et elle trie. Une personne qui connaît la plante confirme.`,
      ], list: [
        `**Proposer des noms,** du plus probable au moins probable.`,
        `**Trier les photos :** floues, trop sombres, sans plante.`,
        `**Retrouver des cas semblables** dans votre collection, avec le nom confirmé et la date.`,
        `**Écrire une première description** de ce que l’on voit, que le technicien corrige avant qu’elle entre dans la fiche.`,
      ], after: [
        `**Trois choses qu’elle ne doit pas faire.** Décider d’un traitement. Certifier une plante, une variété ou un lot. Cacher son doute derrière une phrase bien écrite.`,
        `Un assistant de texte peut décrire une image avec assurance et se tromper de plante. Mesurez-le comme le reste, avec vos propres photos. Une [IA privée](${L.ai}) peut tourner sur vos serveurs, pour que vos photos et vos fiches n’aillent pas ailleurs.`,
      ] },
      { heading: 'Mains pleines, plein soleil, deux langues', body: [
        `L’écran se regarde debout, dans un champ, une plante dans une main.`,
      ], list: [
        `**De grands boutons,** en bas de l’écran, à portée du pouce. Un seul pour prendre la photo.`,
        `**Un fond clair, des lettres noires,** et aucun texte posé sur la photo.`,
        `**La couleur ne porte rien toute seule.** « Probable » et « à vérifier » ont un mot et une forme différents.`,
        `**La voix, en entrée et en sortie.** Une note vocale remplace un texte ; l’écran peut lire la réponse. Mesurez la reconnaissance de la parole avec des phrases réelles de vos équipes, dans leur langue.`,
        `**L’arabe et le français se changent sans réseau.** Les noms, les signes et les questions sont dans le téléphone.`,
        `**Un vibreur court** quand la photo est bonne, pour ne pas devoir regarder.`,
      ], after: [
        `Essayez avec les personnes qui s’en serviront, à midi, et regardez leurs mains plutôt que leur avis. Pour des téléphones modestes, voyez [l’application Android](${L.android}).`,
      ] },
      { heading: 'La première version : une culture, douze réponses', body: [
        `Une première version étroite apprend plus qu’une grande liste.`,
      ], preOrdered: [
        `**Une culture,** celle pour laquelle vous recevez le plus de photos.`,
        `**Douze réponses, dont cinq ne sont pas des noms de plantes ou de problèmes.** Il reste sept noms à photographier.`,
        `**Deux fermes** pour apprendre, une troisième pour tester.`,
        `**Un technicien** qui lit la file, et une deuxième personne pour confirmer.`,
        `**Trois photos par plante,** avec le contour et les phrases de guidage.`,
        `**Une fiche** comme celle de cette page, et le nombre de « je ne sais pas » affiché chaque semaine.`,
      ], after: [
        `Peuvent attendre : la deuxième culture, la voix, l’ouverture au public, la description écrite par l’IA. Le contenu de la file du technicien dira par quoi continuer.`,
      ] },
      { heading: 'Neuf erreurs à chercher dans une démonstration', body: [
        `Apportez vos propres photos. Demandez à voir chaque cas.`,
      ], list: [
        `**Les photos de la démonstration** viennent de la collection d’apprentissage.`,
        `**Une main, un sol, une chaussure** reçoivent un nom de plante.`,
        `**Un seul chiffre de réussite,** sans la façon de séparer les photos.`,
        `**Une liste sans « feuille saine ».**`,
        `**Des photos sur fond blanc** pour une application de champ.`,
        `**Un pourcentage affiché** sans qu’on l’ait comparé aux réussites.`,
        `**Un conseil de produit** sous le nom.`,
        `**Aucun bouton « ce n’est pas ça »,** ou un bouton dont la réponse ne va nulle part.`,
        `**Personne ne sait dire** d’où viennent les photos et avec quelle licence.`,
      ] },
      { heading: 'Le premier mois : cinq choses à compter', body: [
        `Aucun gain n’est annoncé ici. Comptez ce qui se passe, par ferme et par modèle de téléphone.`,
      ], list: [
        `**Les noms faux,** confirmés par une personne. Notez le nom affiché et le bon nom.`,
        `**Les « je ne sais pas »,** et combien étaient justifiés.`,
        `**Les photos reprises,** avec la raison donnée par l’écran.`,
        `**Les réponses corrigées par un technicien,** et ce que la correction a changé dans la liste.`,
        `**Les photos restées sans réponse** dans la file.`,
      ], after: [
        `Tirez aussi vingt réponses « probable » au hasard et faites-les relire. Les erreurs que personne ne signale ne se trouvent que de cette façon.`,
      ] },
      { heading: 'Douze phrases pour le cahier des charges', body: [
        `Chacune se vérifie. Pour la structure du document, voyez [le cahier des charges](${L.cahier}).`,
      ], preOrdered: [
        `La liste des réponses est écrite, datée, et contient « autre plante », « feuille saine », « pas une plante », « photo à refaire » et « à montrer au technicien ».`,
        `Une photo sans plante ne reçoit jamais un nom de plante au-dessus du seuil, sur les cent photos de contrôle fournies par le client.`,
        `Le seuil se règle nom par nom, par une personne autorisée, sans nouvelle version de l’application.`,
        `Le rapport de test indique comment les photos ont été séparées, et aucune plante ni aucune ferme n’est des deux côtés.`,
        `Le rapport donne les résultats nom par nom, avec les confusions entre noms.`,
        `Le mot de confiance affiché suit un tableau de réussite par tranche de score, refait à chaque version.`,
        `L’application refuse une photo trop sombre, trop floue ou trop éloignée, et dit pourquoi.`,
        `Sans réseau, l’application répond ou dit que la photo attend ; aucune photo n’est perdue.`,
        `Aucun produit, aucune dose et aucun usage alimentaire n’apparaît dans une réponse.`,
        `Chaque réponse garde la version de la liste, la version du modèle et le nom de la personne qui a corrigé.`,
        `Le point exact est retiré de la photo avant qu’elle entre dans la collection.`,
        `Les photos, les noms, les fiches et le modèle sont remis au client, avec la licence de chaque photo extérieure.`,
      ] },
      { heading: 'La recevoir avec des photos que le développeur n’a jamais vues', body: [
        `Aucune connaissance technique n’est nécessaire pour cela. Il vous faut des photos, et ne les montrer à personne avant l’essai.`,
      ], list: [
        `**Mettez cent photos de côté** avant de signer, prises dans une ferme que vous ne citerez pas. Dites qu’elles existent, pas ce qu’elles montrent.`,
        `**Incluez vingt surprises :** autres plantes, feuilles saines sales, mains, sols, photos floues.`,
        `**Faites nommer ces photos par deux personnes** et gardez leurs réponses fermées.`,
        `**Lancez le test devant le développeur,** en mode avion pour une partie.`,
        `**Comptez quatre choses :** bons noms, noms faux, « je ne sais pas », photos refusées.`,
        `**Comparez avec le rapport de test.** Un écart n’est pas une faute en soi. Un écart que personne n’explique en est une.`,
        `**Ne donnez pas ces cent photos** pour l’apprentissage. Elles resteront votre test.`,
      ], after: [
        `Pour organiser l’essai et noter les défauts, voyez [le cahier de recette](${L.recette}).`,
      ] },
      { heading: 'Douze situations : ce que fait l’application, ce que lit la personne', body: [
        `Pour chaque cas : l’action, puis la phrase affichée.`,
      ], list: [
        `**La feuille n’est pas dans la liste.** La photo part au technicien. « Peut-être hors de notre liste. Envoyée. »`,
        `**Une main est dans le cadre.** L’application cadre la feuille ou demande une autre photo. « Je vois surtout une main. Approchez la feuille. »`,
        `**Il fait nuit.** Le flash est proposé, puis la photo est contrôlée. « Trop sombre pour un nom. Reprenez-la demain, à l’ombre. »`,
        `**Deux problèmes sur une feuille.** Aucun des deux n’est choisi. « Deux signes différents. À montrer au technicien. »`,
        `**Pas de réseau.** Le téléphone répond et garde le doute. « Réponse du téléphone. La photo partira au retour du réseau. »`,
        `**Un téléphone très ancien.** Le petit modèle est utilisé, l’attente est montrée. « Analyse en cours. Vous pouvez ranger le téléphone. »`,
        `**Une photo de la galerie.** Sa date est lue. « Photo du 3 mars 2025. La réponse décrit ce jour-là. »`,
        `**Un écran photographié.** Le motif de l’écran est repéré. « Ceci ressemble à la photo d’un écran. Photographiez la feuille. »`,
        `**De la poussière.** La réponse reste prudente. « Feuille couverte de poussière. Prenez-en une autre, plus propre. »`,
        `**Une feuille mouillée.** Les reflets sont signalés. « Des reflets cachent la feuille. Changez d’angle. »`,
        `**Deux plantes jumelles.** Les deux noms sont affichés, avec le signe. « L’une ou l’autre. Voyez-vous des vrilles ? »`,
        `**La liste a changé.** L’ancienne réponse reste, la nouvelle s’ajoute. « Nommée avec la liste 4. La liste 5 propose un autre nom. »`,
      ], after: [
        `Un cas de plus : la personne n’est pas d’accord. Le bouton « ce n’est pas ça » ouvre les noms voisins et la file du technicien, et remercie.`,
      ] },
      { heading: 'Quinze mots pour parler avec l’équipe technique', body: [
        `Une phrase pour chacun.`,
      ], list: [
        `**Classification :** ranger une image sous un des noms d’une liste.`,
        `**Classe :** un nom de cette liste.`,
        `**Softmax :** le calcul qui transforme les notes en scores dont la somme fait 100 %.`,
        `**Seuil (threshold) :** le score en dessous duquel on ne répond pas.`,
        `**Calibration :** l’accord entre le score affiché et le nombre réel de bonnes réponses.`,
        `**Précision :** parmi les photos nommées « vigne », la part qui montre une vigne.`,
        `**Rappel (recall) :** parmi les vraies vignes, la part que l’application a nommées « vigne ».`,
        `**Matrice de confusion :** le tableau qui montre quel nom est pris pour quel autre.`,
        `**Hors distribution (out-of-distribution) :** une image qui ne ressemble à rien de ce qui a été appris.`,
        `**Fuite de données (data leakage) :** une information du test qui s’est glissée dans l’apprentissage.`,
        `**Séparation par groupes (group split) :** une plante ou une ferme reste entière d’un seul côté.`,
        `**Embedding :** une suite de nombres qui résume une image, utile pour trouver des images semblables.`,
        `**Core ML :** l’outil d’Apple pour faire tourner un modèle dans une application.`,
        `**LiteRT :** l’outil de Google, construit à partir de TensorFlow Lite, pour des modèles sur le téléphone.`,
        `**EXIF :** les informations rangées dans le fichier photo, comme la date et parfois le lieu.`,
      ] },
      { heading: 'Les meilleures entreprises pour créer une application de reconnaissance d’image en Algérie', body: [
        `Cette page ne classe personne. Partez de listes avec leurs sources, gardez-en trois, et posez à chacune les mêmes questions.`,
      ], list: [
        `[Les entreprises d’IA en Algérie, comparées](${L.topia})`,
        `[Les entreprises d’IA en Algérie, la liste](${L.entia})`,
        `[Les entreprises de développement d’applications en Algérie](${L.topapp})`,
        `[Choisir une entreprise d’IA](${L.agence}), avec un essai sur vos données`,
      ], after: [
        `Ces listes n’ont pas vérifié l’expérience de ces entreprises avec les photos de plantes. Six questions à poser à toutes, la nôtre comprise. **Demandez un document ou un écran, pas une promesse.**`,
      ], ordered: [
        `**« Que répond l’application quand la plante n’est pas dans sa liste ? »**`,
        `**« Vos photos de test viennent-elles des mêmes plantes que celles d’apprentissage ? »**`,
        `**« Parmi les réponses à 80 %, combien étaient justes ? »**`,
        `**« D’où viennent les photos, et quelle licence porte chacune ? »**`,
        `**« Que se passe-t-il sans réseau, sur notre plus vieux téléphone ? »**`,
        `**« Qui garde les photos corrigées et le modèle si nous changeons d’entreprise ? »**`,
      ] },
      { heading: 'Symloop, et votre liste', body: [
        `Symloop est une société de logiciels à Alger et à Sétif, avec plus de 100 projets livrés. Elle construit des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA, y compris de l’IA privée sur les serveurs du client ou en Europe.`,
      ], list: [
        `**Un périmètre écrit avant de commencer.** Les douze phrases de cette page peuvent y entrer telles quelles.`,
        `**Une démonstration toutes les deux semaines.** Apportez-y des photos nouvelles, dont une surprise.`,
        `**Le code et les comptes au nom du client.** Pour les photos et le modèle, faites écrire la règle que vous voulez dans le périmètre.`,
        `**Une note de 5.0 sur Clutch,** à lire à la source.`,
      ], after: [
        `Venez avec votre liste de noms, leurs jumeaux et trente photos prises sur place. Voyez [le développement de logiciels](${L.soft}) et [les applications mobiles](${L.mobile}), puis [écrivez-nous](${L.contact}).`,
      ] },
      { heading: 'Douze questions sur la reconnaissance des plantes en photo', faq: [
        { q: 'Quelle application pour identifier une plante ?', a: `Pour le nom d’une plante sauvage ou ornementale, Pl@ntNet, ou la Recherche visuelle d’un iPhone, qui identifie aussi des plantes. Essayez avec des plantes que vous connaissez. Une application à vous n’a de sens que si la liste, les photos et la décision sont votre métier.` },
        { q: 'Une application peut-elle reconnaître une maladie des plantes ?', a: `Elle peut proposer un nom possible à partir d’une feuille, parmi ceux qu’elle a appris. Un même signe peut avoir plusieurs causes, et le reste du champ n’est pas sur la photo. Un technicien confirme. L’application décrite ici ne donne ni produit ni dose.` },
        { q: 'Combien de photos faut-il ?', a: `La page d’Apple citée plus haut parle d’au moins 10 images par catégorie : c’est assez pour un essai, pas pour un champ. Regardez d’abord la variété : fermes, mois, téléphones, lumières. Le test sur une ferme mise à part dira s’il en faut d’autres.` },
        { q: 'Marche-t-elle sans internet ?', a: `Oui, si le modèle et la liste sont dans le téléphone. Dans notre journée construite, 11 photos sur 30 sont prises sans réseau : avec un serveur seul, ces 11 réponses attendent. Testez en mode avion.` },
        { q: 'Quelle est la précision d’une telle application ?', a: `Aucun chiffre n’a de sens sans la méthode. Dans notre exemple, la même application affiche 98 ou 68 sur 100 selon la façon de choisir les photos de test. Demandez le résultat sur une ferme jamais vue, nom par nom.` },
        { q: 'Peut-elle nommer toutes les plantes ?', a: `Non. Elle choisit parmi les noms de sa liste. C’est pour cette raison que « autre plante » et « je ne sais pas » font partie des réponses.` },
        { q: 'Peut-on utiliser Pl@ntNet dans notre application ?', a: `Pl@ntNet propose une interface pour les développeurs, avec sa documentation et ses conditions, dont certaines concernent l’usage commercial. Ses conditions, lues le 30 décembre 2026, écartent toute responsabilité quant à l’exactitude des résultats. Vérifiez que vos plantes sont dans sa liste, et lisez les conditions avant de construire.` },
        { q: 'Et pour les champignons ou les plantes à manger ?', a: `Non. Ne vous fiez pas à une application pour décider de manger ou de toucher quoi que ce soit. Celle que nous décrivons ne donne aucune information de ce genre et l’écrit sur l’écran.` },
        { q: 'iPhone et Android ?', a: `Les deux. Le modèle peut être préparé pour chaque système. Testez sur les téléphones réels de vos équipes, dont le plus ancien, parce que l’appareil photo et la vitesse changent le résultat.` },
        { q: 'Peut-elle afficher les noms en arabe et les noms locaux ?', a: `Oui, si la liste les contient. Gardez le nom latin comme clé et notez la région de chaque nom local, parce que le même mot peut désigner deux plantes.` },
        { q: 'Peut-on faire une application de reconnaissance photo pour autre chose que des plantes ?', a: `Oui : pièces, tissus, carreaux, produits en rayon. La méthode est la même. Les saisons disparaissent, l’usure et les reflets arrivent, et l’objet de test doit être un autre exemplaire.` },
        { q: 'Par où commencer ?', a: `Écrivez douze noms, et le jumeau de chacun. Prenez trente photos sur place, dont dix surprises. Faites-les nommer par deux personnes. Les désaccords et les surprises sont le début de votre cahier des charges.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'Le technicien a vu l’erreur. Le client, seul avec le téléphone, ne l’aurait pas vue.' },
      { after: 6, text: 'Le seuil n’améliore pas le modèle. Il partage le travail entre l’application et une personne.' },
      { after: 14, text: 'Le chiffre le plus bas est le plus utile : c’est le plus proche de ce que vos clients rencontreront.' },
    ],
    cta: { eyebrow: 'Votre liste, vos photos, vos techniciens', title: 'Que répond votre application quand elle ne sait pas ?', body: 'Envoyez-nous votre liste de noms avec leurs jumeaux et trente photos prises sur place, dont quelques surprises. Symloop est une société de logiciels à Alger et à Sétif, avec plus de 100 projets livrés. Périmètre écrit avant de commencer, démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: L.ia, kind: 'IA', name: 'Mettre de l’IA dans une application : les autres fonctions' },
      { href: L.mesurer, kind: 'Mesure', name: 'Mesurer qu’une IA marche avant la production' },
      { href: L.photos, kind: 'Photos', name: 'Les photos qui font foi : capture, envoi, accès' },
      { href: L.horsligne, kind: 'Terrain', name: 'Saisir sans réseau, envoyer plus tard' },
      { href: L.recette, kind: 'Essais', name: 'Le cahier de recette, rempli' },
      { href: L.topia, kind: 'Liste sourcée', name: 'Entreprises d’IA en Algérie' },
    ] },
  },
  en: {
    kind: 'Nurseries, seed companies, cooperatives, large farms, botanical gardens, founders · Algeria · 2027',
    title: 'Plant identifier app in Algeria (2027): it gives a name, even when it does not know',
    dek: 'A model picks a name from a list. If nobody has taught it to say “I do not know”, it gives a name to everything. How to build an app that recognises a plant or a leaf disease, and that stops when it is in doubt.',
    publishedAt: 'December 2026', readTime: '40 min read', author: 'Symloop', about: ['Plant identifier app', 'Plant disease app', 'Plant recognition from a photo', 'Photo recognition app', 'Object recognition from a photo', 'Image classification', 'Confidence threshold', 'Training photos and test photos'],
    intro: [
      `**Plant identifier app: a model gives a name, chosen from a list it learned from photos; unless it has been taught to refuse, it gives a name to everything, even to a leaf that is not in its list.** Such an app is therefore built around four things: the right photos, taken where the app will be used; an honest test; the answer “I do not know”; and a person who looks at the doubtful cases.`,
      `This page is for a nursery, a supplier of seeds or agricultural products, a cooperative, a large farm with several sites, a botanical garden, a university, a park, and anyone who wants to create an app that recognises plants. It also serves a company that wants to recognise its own objects from a photo: parts, fabrics, tiles. No coding knowledge is needed.`,
      `**Do you only want the name of a flower?** Existing apps already do that: [Pl@ntNet](${L.pnget}), a citizen science project, or [Visual Look Up](${L.wapp}) on an iPhone. This page will not teach you anything more.`,
      `**The examples are constructed:** the supplier, the technician, the list of twelve names, the 100 photos, the 40 plants, the 600 photos, the day of 30 photos and the 24 surprises. They show a mechanism and measure no real app. Only the figures from the pages cited are real; those pages were read on 30 December 2026 and may change.`,
    ],
    sections: [
      { heading: 'A fig leaf, and the screen answers “Vine, 91%”', body: [
        `The scene is constructed for the example. A supplier of seeds and young plants has had an app built. It knows twelve names: plants, and a few leaf problems.`,
      ], preOrdered: [
        `**At the office.** Twelve photos are shown, one for each name. The app gives twelve right names. Everyone is happy.`,
        `**At a customer’s farm, in the morning.** The technician photographs a tomato leaf. Right name.`,
        `**Near the gate.** The technician photographs a fig leaf, out of curiosity. Fig is not in the list. The screen shows: “Vine, 91%”.`,
        `**Ten seconds later.** The technician smiles and puts the phone away. Both plants are familiar to someone who works with them every day.`,
      ], after: [
        `Nothing is broken. The app had to choose among twelve names, and vine was the one that looked most similar. Nobody had given it a thirteenth answer.`,
        `**The technician saw the mistake. The customer, alone with the phone, would not have seen it.** The app is made for that customer, and the rest of this page is about this gap.`,
      ] },
      { heading: 'The short version, in eight decisions', body: [
        `Each one is explained below.`,
      ], list: [
        `**Recognising means choosing from a list.** The list is the first decision, before the photos and before the screen.`,
        `**A score is not a chance of being right** until you have checked it with your own photos.`,
        `**A photo taken on a white table does not teach a field.**`,
        `**The same plant on both sides of the test,** and the test measures memory.`,
        `**“I do not know” is an answer,** and so are “take the photo again” and “show it to the technician”.`,
        `**Naming is not advising.** The app never says what to put on a field.`,
        `**A person reads the doubtful cases,** and that person’s answer reaches whoever took the photo.`,
        `**A corrected photo is the most useful one** in your collection: it shows where the app goes wrong.`,
      ], after: [
        `**What this page does not cover.** The other AI functions of an app: [putting AI into an app](${L.ia}). Evaluating an AI in general: [measuring whether an AI works](${L.mesurer}). Photos as proof: [photos that can be relied on](${L.photos}). Reading an invoice: [documents from a photo](${L.factures}). Sending later: [offline synchronisation](${L.horsligne}). The map in a field with no signal: [the offline GPS app](${L.gps}). Running a farm: [the farm management app](${L.agricole}).`,
      ] },
      { heading: 'Do you need to build one? Three honest cases', body: [
        `Only one of the three calls for a model of your own.`,
      ], preOrdered: [
        `**An existing app is enough.** Your teams want the name of a wild or ornamental plant from time to time. Try Pl@ntNet on twenty plants you know and count the right names.`,
        `**An existing service, connected to your app.** Pl@ntNet offers [an interface for developers](${L.pnget}): you send 1 to 5 images of the same plant, and it returns the most likely species with a score. Its documentation also has a page for [diseases](${L.pnmal}), which says that the feature currently covers only a limited list of species and diseases, and another for varieties. This route suits you if its list holds your plants and its conditions suit you. Commercial use has its own conditions: read them before you start.`,
        `**Your own model.** The list, the photos and the decision are your trade: your varieties, your farms, your leaf problems, your words. In that case, the collection of photos is the asset that takes the longest to build.`,
      ], after: [
        `Nothing prevents you from starting with the second case and moving to the third only for the names the service does not know. Keep your corrected photos from the first day: they will be useful either way.`,
      ] },
      { heading: 'How it works, in five words', body: [
        `Five words come back throughout this page. Here they are without a formula.`,
      ], list: [
        `**The list.** All the names the app is allowed to answer. It cannot make up another one.`,
        `**The training photos.** Images already named by a person. The model looks in them for what separates one name from another.`,
        `**The model.** The file that comes out. It receives a photo and gives a mark to every name in the list.`,
        `**The score.** The mark of the first name, written as a percentage. The marks of all the names add up to 100: so there is always a first name, even in front of a shoe.`,
        `**The threshold.** The score below which the app stays silent. You are the one who chooses it.`,
      ], after: [
        `That is why the fig became a vine. The twelve marks had to add up to 100, and none was reserved for “something else”.`,
        `A model does not know what a leaf is. It has found shapes and colours that go with a name. If all the vine photos were taken in the evening, evening light may be part of its “vine”.`,
      ] },
      { heading: 'The list first: twelve names, well separated', body: [
        `The question “how many plants will it recognise?” comes too early. Start with: “which names change something for us?”`,
      ], list: [
        `**Twelve well separated names are worth more than 200 approximate ones.** A short list can be photographed, tested and corrected.`,
        `**For each name, write down its twin:** the plant or the problem your teams confuse it with. If two twins can only be told apart by touch or under a microscope, a photo will not be enough. Make them a single name: “one of the two, to be checked”.`,
        `**“Healthy” is a name.** A list of problems without “healthy leaf” finds a problem on every leaf.`,
        `**“Another plant” is a name too.** So is “not a plant”. We come back to this with the 24 surprises.`,
        `**A name nobody uses leaves the list.** Ask for each one: “what do we do differently when we read this name?”`,
      ], after: [
        `Your sales sheets, your visit notebooks and your customers’ questions give you the first list. One hour with two technicians and a whiteboard is worth more than a catalogue.`,
      ] },
      { heading: 'One plant, several languages, a single key name', body: [
        `Your customers say one name, your labels carry another. The app must accept both.`,
      ], list: [
        `**The Latin name is the key.** It does not have to be shown in large letters, but everything is attached to it: photos, sheets, translations.`,
        `**French, Arabic and English** are columns next to that key.`,
        `**The local name has its own column, with its region.** The same word can mean two plants in two places. Two key names keep them apart.`,
        `**Search finds all these names,** with or without accents, in Arabic or Latin letters.`,
        `**A leaf problem has a key too,** and a short description in words that can be checked by eye.`,
      ], after: [
        `Have every local name checked by someone from the region. For right-to-left screens, see [the app in Arabic and French](${L.langues}).`,
      ] },
      { heading: 'From which score should it answer?', body: [
        `Here are a hundred photos taken in the field. Eighty show a name from the list, twenty show something else, including the fig leaf of the scene. Everything is constructed. Move the threshold: below it, the app answers “I do not know”.`,
      ], visual: 'seuil', after: [
        `**No threshold:** 64 right names and 36 wrong names. The 20 photos outside the list all received a name. **Threshold 80%:** 39 right names, 11 wrong names, 50 “I do not know”. **Threshold 95%:** 11 right names, 2 wrong names, 87 “I do not know”.`,
        `The vine at 91% stays on the screen up to the 90% threshold. So a threshold alone does not fix the scene: “another plant” must also be in the list, with photos of its own.`,
        `**The threshold does not improve the model. It divides the work between the app and a person.** At 80%, among the 50 photos without an answer, 25 had the right name in first place: a person will confirm it. The other 25 would have been mistakes on the screen.`,
        `Who chooses? The trade, not the developer. Ask what a wrong name costs and what a question to the technician costs. The threshold can be different for each name: higher for two twins, lower for a leaf that nothing else in your list resembles.`,
      ] },
      { heading: 'What “91%” means, and what it does not say', body: [
        `People read “91%” as “91 chances out of 100”. That is only true if someone has checked it. A research paper of 2017, by Guo and other authors, finds that modern neural networks [“are poorly calibrated”](${L.cal}): their scores do not match how often they are right. Another, by Hendrycks and Gimpel (2016), observes that right answers tend to receive higher scores than mistakes and than images outside the list. So the score helps to sort. It does not guarantee.`,
        `The check fits on a sheet of paper: group the answers by score band and count the right ones. With the hundred constructed photos of the figure:`,
      ], list: [
        `**Score below 50%:** 9 answers, 3 right.`,
        `**Score from 50 to 59%:** 11 answers, 5 right.`,
        `**Score from 60 to 69%:** 14 answers, 7 right.`,
        `**Score from 70 to 79%:** 16 answers, 10 right.`,
        `**Score from 80 to 89%:** 21 answers, 15 right.`,
        `**Score of 90% and more:** 29 answers, 24 right.`,
      ], after: [
        `In this example, “eighty-something” means 15 times out of 21, not 8 times out of 10 or more. Make this table again with your own photos for every new version of the model.`,
        `**Never show the percentage alone.** Words tied to your table are clearer: “probable”, “to be checked”, “I do not know”.`,
      ] },
      { heading: 'What do we photograph?', body: [
        `Forty plants, all in the list. The model is the same; only the way of taking the photo changes. The example is constructed, to be measured with your own plants. Choose a habit.`,
      ], visual: 'photo', after: [
        `**The whole plant, from two metres:** 13 right names, 19 wrong names, 8 photos to retake. The leaf covers only a few dots of the image, and the soil takes the rest. **One leaf in the hand, against the sky:** 20, 11 and 9. You see a black outline, with no veins.`,
        `**One leaf laid flat, close, in the shade:** 29, 6 and 5. **Three photos, the leaf, its underside and the plant:** 33, 4 and 3. Each photo answers a question that the others leave open.`,
        `There is a limit: the training photos must look like the photos the app will receive. If your users take photos from two metres, either guide them, or train with photos taken from two metres.`,
      ] },
      { heading: 'The app guides the hand before anything is sent', body: [
        `A bad photo is retaken on site, in front of the plant. In the evening it is too late. So the check happens before the analysis.`,
      ], list: [
        `**An outline** in the middle of the screen, at the size you want. The leaf fills it.`,
        `**One sentence at a time:** “Too dark. Turn around.” “Move closer.” “One leaf only.” “Hold the phone still.”`,
        `**The photo is checked** for light, blur and the size of the subject. If it fails, the screen says why.`,
        `**Three boxes:** leaf, underside, plant. The third may stay empty, and the sheet records it.`,
        `**A “send anyway” button.** After two attempts, the person decides. The photo is sent with the note “difficult shot”.`,
        `**Refusals are counted** by reason and by phone model. If “too dark” comes up everywhere, the setting is what needs reviewing.`,
      ], after: [
        `A photo chosen from the gallery goes through the same checks, plus one: its date. Last year’s photo describes last year’s leaf.`,
      ] },
      { heading: 'How many photos? Variety before number', body: [
        `[Apple’s page on creating a model](${L.createml}) asks for at least 10 images per category, and adds that the result improves with more diverse images, from several angles and in different light. It also asks you to balance the categories: not 10 images for one and 1000 for another.`,
        `**Ten images are a starting line for a trial, not for a field.** No number can be promised before a first test. What you can plan is variety.`,
      ], list: [
        `**Several farms.** Different soil, different watering, different varieties.`,
        `**Several months.** Young leaf, adult leaf, end-of-season leaf.`,
        `**Several phones,** including a modest one.`,
        `**Several kinds of light:** morning, noon, shade, overcast.`,
        `**Several degrees of the same problem,** from the first sign to the most visible.`,
        `**Several people** taking the photos.`,
      ], after: [
        `Keep a table: one name per row, one farm per column. Fill an empty cell before adding a hundred photos to a full one. **Fifty photos of the same plant, on the same morning, add almost no variety.**`,
        `And take the photos as the model will see them. The Pl@ntNet documentation makes a related point: recognition varies from one species to another and depends first on the number of images of that species in its database, then on the quality of the images sent.`,
      ] },
      { heading: 'Where the photos come from: yours, then the collections', body: [
        `Your own photos first. They show your plants, your soils and your phones, and you know who took them.`,
        `Public collections exist. The global index GBIF, queried on 30 December 2026, counts [220,491 plant observations for Algeria](${L.gbif}), of which 153,611 have an image. These observations carry three licences: CC BY for 128,652, CC BY-NC for 62,994, CC0 for 28,845. **These are the licences of the observation records. Each photo carries its own,** to be read one by one.`,
      ], list: [
        `**“NC” means non-commercial.** The licence limits the photo to non-commercial use. For a product that is sold, ask the author for permission, in writing.`,
        `**“BY” requires you to credit the author.** Keep the name, the link and the licence next to each file, from the moment you download it. Later, you would have to search for them one by one.`,
        `**A photo found through a search engine** has no known licence. Leave it.`,
        `**A herbarium or laboratory photo** shows the shape well. It does not replace a photo from the field.`,
      ], after: [
        `This is not legal advice. For a specific case, ask the author or a lawyer.`,
      ] },
      { heading: 'Who gives the name? Two people, separately', body: [
        `The model learns what it is told. If the name written under the photo is wrong, it learns the mistake, faithfully.`,
      ], preOrdered: [
        `**Two people who know the plant** name the same photos, each on their own, without seeing the other’s answer.`,
        `**Identical names** enter the collection.`,
        `**Disagreements** are set aside, with both names.`,
        `**A third person,** or a laboratory analysis when there is one, decides. Otherwise the photo stays “uncertain”.`,
      ], after: [
        `Constructed example: 60 photos, 51 identical names and 9 disagreements. **These 9 photos teach more than the other 51.** They show which names are twins, which sign is missing from the image, and sometimes that two technicians do not use the same word for the same thing.`,
        `If your two specialists disagree about a photo, do not expect better from the model.`,
      ] },
      { heading: 'What the photo contains without showing it', body: [
        `An image taken with a phone can contain the exact place, the time and the model of the device. The field belongs to someone.`,
      ], list: [
        `**Ask.** One sentence before the first photo: what it is for, who sees it, how long it is kept.`,
        `**Keep the municipality, not the point.** For the collection, the name of the municipality is enough here. The exact point is removed from the file.`,
        `**A face, a number plate, a house:** the app offers to crop. Otherwise the photo does not enter the collection.`,
        `**The customer can say no** to the collection and still get the answer. Two separate boxes.`,
        `**A photo that is withdrawn is withdrawn everywhere,** including from the next version of the model.`,
      ], after: [
        `For each photo, record its author, the permission and the date. Without these three lines, you will not be able to say where your model comes from.`,
      ] },
      { heading: 'How was it tested? The buyer’s question', body: [
        `A developer announces “98%”. Ask how that figure was obtained. Here is a constructed collection: 6 farms, 20 plants per farm, 5 photos per plant, so 600 photos. Some of them are set aside for the test. The app delivered afterwards is always the same. Only the way of choosing the test photos changes.`,
      ], visual: 'test', after: [
        `**Photos drawn at random: 98 out of 100 in the test,** then 62 on a farm never seen before. Gap: 36 points. Out of 120 plants, 75 are on both sides, and each of the 100 test photos shows a plant already seen in training. The test measured memory.`,
        `**Whole plants kept together:** 83 in the test, a gap of 21 points. No plant is shared, but the farms are. **One farm kept apart:** 71 in the test, 9 points. **A new farm, another month:** 68 in the test, 6 points. A gap remains, because another farm is still another farm.`,
        `**The lowest figure is the most useful one: it is the closest to what your customers will meet.** A developer who announces 68 with the right method tells you more than one who announces 98 without saying how.`,
        `The tools exist. The scikit-learn documentation describes [a split by groups](${L.splg}) that keeps the same group from being in both training and test. Another of its pages explains [data leakage](${L.splk}): it gives overly optimistic estimates, then poorer results on new data.`,
      ] },
      { heading: 'A study from 2016: 99.35%, then just above 31%', body: [
        `[Mohanty, Hughes and Salathé](${L.mohanty}) trained a model on 54,306 photos of leaves taken under controlled conditions: 14 crop species, 26 diseases, 38 possible answers.`,
      ], list: [
        `**On photos from the same collection,** set aside for the test: 99.35% right answers.`,
        `**On photos taken under other conditions:** just above 31%.`,
        `**Answering at random** among 38 possibilities: 2.6%.`,
      ], after: [
        `The authors say it themselves: more diverse training photos are needed. This is one study, from 2016, with the models of that time. It is not a general rule, and your gap will be different. But the question remains a good one: **“and on photos taken elsewhere?”**`,
      ] },
      { heading: 'Where is the photo analysed?', body: [
        `A constructed day of 30 photos, 11 of them taken offline. The phone hesitates over 9 of them. Each photo weighs 0.4 MB after reduction: an assumption, to be measured with yours. Change the place where the model works.`,
      ], visual: 'lieu', after: [
        `**On a server only:** 19 answers in the field, 11 waiting, 12.0 MB sent, and all 30 photos leave the phone. **On the phone only:** 30 answers, nothing is sent, and nobody else sees the doubtful photos.`,
        `**Phone, then server if online:** 30 answers in the field, 7.6 MB, 19 photos checked again by a larger model. **Phone, and only the doubts to the server:** 26 answers in the field, 4 waiting, 3.6 MB, 9 photos leaving the phone.`,
        `The fourth design feeds the technician’s queue without sending the rest. It is not always the right one: a botanical garden covered by Wi-Fi can live with a server.`,
      ] },
      { heading: 'What each design asks of you', body: [
        `Each one takes work, in a different place.`,
      ], list: [
        `**On the server.** The list is updated in a single place. You need a machine, monitoring, and a planned answer for when the network is missing.`,
        `**On the phone.** The model is part of the app, or is downloaded afterwards. It must be small enough and fast enough for an older phone: try it on the oldest one your teams use. The documentation of Google’s ML Kit describes how to use your own model on Android and on iPhone; Core ML is Apple’s tool.`,
        `**Both.** You need two models, or one model in two sizes, and a written rule for when they disagree: keep the doubt, not the average.`,
        `**In every case,** the version of the model and the version of the list are shown in the answer and saved with it.`,
      ], after: [
        `ML Kit also provides a ready-made model that recognises more than 400 common categories. It can say “plant”. It does not know your varieties.`,
        `If your photos must not leave your premises, the server can be yours: see [an AI model on your own servers](${L.prive}). For photos sent later, [offline synchronisation](${L.horsligne}) describes the queue.`,
      ] },
      { heading: 'Twenty-four surprises, five answers without a plant name', body: [
        `Here are 24 photos nobody had planned for, constructed for the example: a healthy leaf covered in dust, an unknown weed, a hand, a heap of soil, a shadow, a tag, a blurred leaf, a leaf with two problems. And the fig leaf from the scene. Add answers to the list.`,
      ], visual: 'liste', after: [
        `**None of the five answers:** 24 wrong names. **“Healthy leaf” alone:** 6 photos rightly sorted, 18 wrong names. **All five:** 24 rightly sorted. The most useful one here is “another plant”, with 7 photos; in your collection it may be a different one.`,
        `The figure is generous: it assumes that each answer has been learned well. In a real app, some of these photos would still be sorted wrongly. **These answers need photos, like the others.** So collect the misses on purpose: hands, soils, dusty leaves, plants from the edge of the field.`,
        `Two of these answers are not about the plant but about what comes next. “Photo to retake” sends you back to the camera. “Show to the technician” sends you to a person.`,
      ] },
      { heading: 'The answer screen: never a name alone', body: [
        `A name alone is believed or rejected. A complete answer can be checked.`,
      ], list: [
        `**A confidence word:** “probable”, “to be checked”, “I do not know”.`,
        `**The name,** in the person’s language, with the Latin name in small letters.`,
        `**The second name,** when it is close. “Vine or fig?” helps more than a single name that sounds certain.`,
        `**Three comparison photos,** taken on your own sites, with their dates.`,
        `**The two signs** that separate this name from its twin.`,
        `**A question that can be answered by eye:** “Do you see tendrils on the stem? Yes. No. I do not know.”`,
        `**The date of the list:** “List of 13 December 2026, twelve names”. The person knows that the app does not know everything.`,
        `**A “that is not it” button,** as large as “OK”.`,
      ], after: [
        `For the fig in the scene, this question is enough to change the ending: a vine has tendrils, a fig has none.`,
      ] },
      { heading: 'Naming is not advising', body: [
        `“Plant disease app” sounds like a prescription. The one we describe stops before that.`,
      ], list: [
        `**It gives a possible name** and what to look at to confirm it.`,
        `**It gives no product, no dose, no treatment.** It does not offer to sell one from this screen.`,
        `**It says nothing about eating a plant or touching it.** Not for a leaf, not for a fruit, not for a mushroom.`,
        `**It sends the case to a technician,** with the photo, the proposed name and the doubt.`,
        `**It says so:** “This is a name proposed from a photo. A technician confirms before any decision.”`,
      ], after: [
        `**The same sign can have several causes, and the photo shows only one leaf.** The soil, the water and the history of the field are outside the frame. That is the technician’s work, and the app prepares the file.`,
      ] },
      { heading: 'The doubtful photo reaches somebody', body: [
        `“I do not know” is only useful if something follows it.`,
      ], preOrdered: [
        `**The photo enters a queue,** with the first two names, the municipality and the user’s question.`,
        `**A technician opens it.** The photo comes first, then the proposed names, so that they do not influence the answer.`,
        `**The technician chooses:** a name from the list, “outside the list”, “photo to retake”, “visit needed”.`,
        `**The answer comes back** to the phone, with the person’s first name and the date.`,
        `**The photo joins the collection** when a second person has confirmed the name.`,
        `**Once a month,** you look at the names that keep coming up in the queue and are not in the list.`,
      ], after: [
        `Plan who looks at the queue when the technician is away, and what the screen says in the meantime: “Received on Monday at 10:20. Not read yet.” Do not display a deadline that nobody keeps.`,
      ] },
      { heading: 'An identification sheet, filled in', body: [
        `Here is the same fig leaf, in an app that has the thirteenth answer. The sheet is constructed.`,
      ], list: [
        `**Number:** 0214. **Photos:** leaf, underside, plant. Taken on site.`,
        `**Date:** 14 December 2026. **Place:** the name of the municipality, no GPS point.`,
        `**Permission:** answer, yes; collection, yes.`,
        `**First proposed name:** vine. **Second name:** another plant.`,
        `**Confidence word shown:** “to be checked”.`,
        `**Sign checked by the user:** tendrils on the stem, “no”.`,
        `**Answer shown:** “Possibly not in our list. Sent to the technician.”`,
        `**Confirmed by:** Yanis, technician. **Final name:** fig, outside the list.`,
        `**Corrected on:** 15 December 2026. Second opinion: Lila, on 16 December 2026.`,
        `**List version:** 4. **Model version:** 4.1. **Phone:** Android, 2021.`,
        `**Next:** photo added to “another plant”.`,
      ], after: [
        `The most useful line is the last one. In the next version, this leaf will no longer be a surprise.`,
      ] },
      { heading: 'The same sheet, empty, to copy', body: [
        `Copy these lines into a document. Try them by hand on ten photos before you talk about an app.`,
      ], list: [
        `**Number:** [ ]`,
        `**Photos:** [leaf; underside; whole plant; taken on site or from the gallery]`,
        `**Date and municipality:** [ ]`,
        `**Owner’s permission:** [answer; collection]`,
        `**First proposed name, second name:** [ ]`,
        `**Confidence word shown:** [probable; to be checked; I do not know]`,
        `**Sign checked by the user, and the answer:** [ ]`,
        `**Sentence shown:** [ ]`,
        `**Confirmed by, final name, date:** [ ]`,
        `**Second opinion:** [ ]`,
        `**List version, model version, phone:** [ ]`,
        `**Next:** [added to which name; to retake; visit]`,
      ] },
      { heading: 'The list sheet: one row per name', body: [
        `This is the first document of the project. It fits in a spreadsheet. One row filled in, constructed:`,
      ], list: [
        `**Key name and displayed names:** Latin name; vigne; كرمة; local name and region.`,
        `**Twin:** fig, which is not in the list.`,
        `**Sign that separates them:** tendrils on the stem, present on the vine.`,
        `**Photos collected per farm:** A, 40; B, 30; C, 0. Total: 70.`,
        `**Months covered:** May, June, September.`,
        `**Who gives the name:** two technicians, separately.`,
        `**What we do differently when we read this name:** one sentence.`,
      ], after: [
        `Farm C is at zero. That is where to go next, not to farm A for a forty-first photo.`,
        `Fill in a row for each of your names, including “healthy leaf” and “another plant”. A row that nobody can fill in is a name to remove from the first version.`,
      ] },
      { heading: 'Plants change: versions, seasons, a new test every month', body: [
        `A new season, a new variety, a problem never seen before: the model will not know, and its score will not necessarily go down.`,
      ], list: [
        `**A fixed set of photos,** never used for training, serves as the test every month. Same photos, same way of counting.`,
        `**A few recent photos in addition,** counted separately. If the fixed set stays stable and the recent ones go down, the season has changed.`,
        `**A list has a version and a date.** Adding, merging or removing a name creates a version.`,
        `**An update does not rewrite the past.** A sheet from December keeps the name given in December. If the new model disagrees, it adds a line: “checked again on…, another name proposed”, and a person decides.`,
        `**You can go back.** The previous version stays ready until the new one has passed the test.`,
      ], after: [
        `Compare name by name, not only the total. A total that rises can hide a name whose results have dropped sharply.`,
      ] },
      { heading: 'Part, fabric, tile: recognising an object from a photo', body: [
        `A photo recognition app for objects is built with the same method. A parts shop, a fabric seller or a tile merchant has a list, twins and surprises.`,
      ], list: [
        `**What does not change:** the short list, “I do not know”, photos taken on site, the test on objects never seen before, the person who confirms.`,
        `**What disappears:** seasons and growth stages.`,
        `**What arrives:** wear, rust, grease, reflections, packaging, the broken part whose useful end is the piece that is missing.`,
        `**The twins are closer.** Two seals differ by only two millimetres: a coin or a ruler in the image gives the scale.`,
        `**A printed reference can be read.** When there is a code or a number, read it first, and keep the image for the rest.`,
        `**The object set aside for the test** is another copy of the item, not another photo of the same one.`,
      ], after: [
        `For a production line with fixed cameras, see [computer vision in industry](${L.vision}). For a counter, [car parts software](${L.pieces}) covers searching by vehicle and by reference.`,
      ] },
      { heading: 'What AI can do here, and what it does not do', body: [
        `It proposes and it sorts. A person who knows the plant confirms.`,
      ], list: [
        `**Propose names,** from the most probable to the least.`,
        `**Sort the photos:** blurred, too dark, no plant.`,
        `**Find similar cases** in your collection, with the confirmed name and the date.`,
        `**Write a first description** of what can be seen, which the technician corrects before it enters the sheet.`,
      ], after: [
        `**Three things it must not do.** Decide on a treatment. Certify a plant, a variety or a batch. Hide its doubt behind a well-written sentence.`,
        `A text assistant can describe an image with assurance and name the wrong plant. Measure it like the rest, with your own photos. A [private AI](${L.ai}) can run on your servers, so that your photos and your sheets do not go elsewhere.`,
      ] },
      { heading: 'Full hands, bright sun, two languages', body: [
        `The screen is used standing up, in a field, with a plant in one hand.`,
      ], list: [
        `**Large buttons,** at the bottom of the screen, within reach of the thumb. A single one to take the photo.`,
        `**A light background, black letters,** and no text placed over the photo.`,
        `**Colour carries nothing on its own.** “Probable” and “to be checked” have different words and different shapes.`,
        `**Voice, in and out.** A voice note replaces typing; the screen can read the answer aloud. Measure speech recognition with real sentences from your teams, in their language.`,
        `**Arabic and French can be switched offline.** The names, the signs and the questions are on the phone.`,
        `**A short vibration** when the photo is good, so that nobody has to look.`,
      ], after: [
        `Try it with the people who will use it, at noon, and watch their hands rather than asking their opinion. For modest phones, see [the Android app](${L.android}).`,
      ] },
      { heading: 'The first version: one crop, twelve answers', body: [
        `A narrow first version teaches more than a long list.`,
      ], preOrdered: [
        `**One crop,** the one you receive the most photos of.`,
        `**Twelve answers, five of which are not names of plants or problems.** That leaves seven names to photograph.`,
        `**Two farms** for training, a third for the test.`,
        `**One technician** who reads the queue, and a second person to confirm.`,
        `**Three photos per plant,** with the outline and the guiding sentences.`,
        `**One sheet** like the one on this page, and the number of “I do not know” shown every week.`,
      ], after: [
        `These can wait: the second crop, voice, opening the app to the public, the description written by AI. What arrives in the technician’s queue will say what to do next.`,
      ] },
      { heading: 'Nine mistakes to look for in a demonstration', body: [
        `Bring your own photos. Ask to see each case.`,
      ], list: [
        `**The demonstration photos** come from the training collection.`,
        `**A hand, some soil, a shoe** receive a plant name.`,
        `**A single success figure,** without the way the photos were split.`,
        `**A list without “healthy leaf”.**`,
        `**Photos on a white background** for an app used in the field.`,
        `**A percentage on the screen** that nobody has compared with the right answers.`,
        `**A product recommendation** under the name.`,
        `**No “that is not it” button,** or a button whose answer goes nowhere.`,
        `**Nobody can say** where the photos come from and under which licence.`,
      ] },
      { heading: 'The first month: five things to count', body: [
        `No gain is promised here. Count what happens, by farm and by phone model.`,
      ], list: [
        `**Wrong names,** confirmed by a person. Record the name shown and the right name.`,
        `**“I do not know” answers,** and how many were justified.`,
        `**Photos retaken,** with the reason given by the screen.`,
        `**Answers corrected by a technician,** and what the correction changed in the list.`,
        `**Photos left unanswered** in the queue.`,
      ], after: [
        `Also draw twenty “probable” answers at random and have them checked. Mistakes that nobody reports can only be found this way.`,
      ] },
      { heading: 'Twelve sentences for the specification', body: [
        `Each one can be checked. For the structure of the document, see [the specification](${L.cahier}).`,
      ], preOrdered: [
        `The list of answers is written, dated, and contains “another plant”, “healthy leaf”, “not a plant”, “photo to retake” and “show to the technician”.`,
        `A photo without a plant never receives a plant name above the threshold, on the hundred control photos supplied by the client.`,
        `The threshold is set name by name, by an authorised person, without a new version of the app.`,
        `The test report says how the photos were split, and no plant and no farm is on both sides.`,
        `The report gives the results name by name, with the confusions between names.`,
        `The confidence word shown follows a table of right answers by score band, made again for every version.`,
        `The app refuses a photo that is too dark, too blurred or too far away, and says why.`,
        `Offline, the app answers or says that the photo is waiting; no photo is lost.`,
        `No product, no dose and no food use appears in an answer.`,
        `Each answer keeps the version of the list, the version of the model and the name of the person who corrected it.`,
        `The exact point is removed from the photo before it enters the collection.`,
        `The photos, the names, the sheets and the model are handed over to the client, with the licence of each outside photo.`,
      ] },
      { heading: 'Accept it with photos the developer has never seen', body: [
        `You need no technical knowledge for this. You need photos, and you need to keep them to yourself until the test.`,
      ], list: [
        `**Set a hundred photos aside** before signing, taken on a farm you will not name. Say that they exist, not what they show.`,
        `**Include twenty surprises:** other plants, dirty healthy leaves, hands, soils, blurred photos.`,
        `**Have two people name these photos** and keep their answers sealed.`,
        `**Run the test in front of the developer,** in airplane mode for part of it.`,
        `**Count four things:** right names, wrong names, “I do not know”, photos refused.`,
        `**Compare with the test report.** A gap is not a fault in itself. A gap nobody can explain is one.`,
        `**Do not give these hundred photos** for training. They will remain your test.`,
      ], after: [
        `To organise the trial and record the defects, see [the acceptance test](${L.recette}).`,
      ] },
      { heading: 'Twelve situations: what the app does, what the person reads', body: [
        `For each case: the action, then the sentence shown.`,
      ], list: [
        `**The leaf is not in the list.** The photo goes to the technician. “Possibly not in our list. Sent.”`,
        `**A hand is in the frame.** The app crops to the leaf or asks for another photo. “I mostly see a hand. Bring the leaf closer.”`,
        `**It is night.** The flash is offered, then the photo is checked. “Too dark for a name. Take it again tomorrow, in the shade.”`,
        `**Two problems on one leaf.** Neither is chosen. “Two different signs. Show it to the technician.”`,
        `**No network.** The phone answers and keeps the doubt. “Answer from the phone. The photo will be sent when the network returns.”`,
        `**A very old phone.** The small model is used, and the wait is shown. “Analysis in progress. You can put the phone away.”`,
        `**A photo from the gallery.** Its date is read. “Photo of 3 March 2025. The answer describes that day.”`,
        `**A photographed screen.** The pattern of the screen is detected. “This looks like a photo of a screen. Photograph the leaf.”`,
        `**Dust.** The answer stays cautious. “Leaf covered in dust. Take another, cleaner one.”`,
        `**A wet leaf.** The reflections are pointed out. “Reflections hide the leaf. Change the angle.”`,
        `**Two twin plants.** Both names are shown, with the sign. “One or the other. Do you see tendrils?”`,
        `**The list has changed.** The old answer stays, the new one is added. “Named with list 4. List 5 proposes another name.”`,
      ], after: [
        `One more case: the person disagrees. The “that is not it” button opens the similar names and the technician’s queue, and says thank you.`,
      ] },
      { heading: 'Fifteen words for talking with the technical team', body: [
        `One sentence for each.`,
      ], list: [
        `**Classification:** putting an image under one of the names in a list.`,
        `**Class:** one name in that list.`,
        `**Softmax:** the calculation that turns the marks into scores that add up to 100%.`,
        `**Threshold:** the score below which no answer is given.`,
        `**Calibration:** the agreement between the score shown and the real number of right answers.`,
        `**Precision:** among the photos named “vine”, the share that show a vine.`,
        `**Recall:** among the real vines, the share that the app named “vine”.`,
        `**Confusion matrix:** the table that shows which name is taken for which other.`,
        `**Out-of-distribution:** an image that resembles nothing the model has learned.`,
        `**Data leakage:** information from the test that has slipped into the training.`,
        `**Group split:** a plant or a farm stays whole, on one side only.`,
        `**Embedding:** a series of numbers that summarises an image, useful for finding similar images.`,
        `**Core ML:** Apple’s tool for running a model inside an app.`,
        `**LiteRT:** Google’s tool, built on TensorFlow Lite, for models on the phone.`,
        `**EXIF:** the information stored in the photo file, such as the date and sometimes the place.`,
      ] },
      { heading: 'The best companies to build an image recognition app in Algeria', body: [
        `This page ranks nobody. Start from lists that give their sources, keep three names, and ask each one the same questions.`,
      ], list: [
        `[AI companies in Algeria, compared](${L.topia})`,
        `[AI companies in Algeria, the list](${L.entia})`,
        `[App development companies in Algeria](${L.topapp})`,
        `[Choosing an AI company](${L.agence}), with a trial on your own data`,
      ], after: [
        `These lists did not check the experience of these companies with plant photos. Six questions to ask all of them, ours included. **Ask for a document or a screen, not a promise.**`,
      ], ordered: [
        `**“What does the app answer when the plant is not in its list?”**`,
        `**“Do your test photos come from the same plants as your training photos?”**`,
        `**“Among the answers at 80%, how many were right?”**`,
        `**“Where do the photos come from, and which licence does each one carry?”**`,
        `**“What happens offline, on our oldest phone?”**`,
        `**“Who keeps the corrected photos and the model if we change company?”**`,
      ] },
      { heading: 'Symloop, and your list', body: [
        `Symloop is a software company in Algiers and Sétif, with more than 100 projects delivered. It builds custom software, iOS and Android apps, web platforms, SaaS and AI systems, including private AI on the client’s servers or in Europe.`,
      ], list: [
        `**A written scope before starting.** The twelve sentences on this page can go into it as they are.`,
        `**A demonstration every two weeks.** Bring new photos to it, including a surprise.`,
        `**The code and the accounts in the client’s name.** For the photos and the model, have the rule you want written in the scope.`,
        `**A rating of 5.0 on Clutch,** to be read at the source.`,
      ], after: [
        `Come with your list of names, their twins and thirty photos taken on site. See [software development](${L.soft}) and [mobile apps](${L.mobile}), then [write to us](${L.contact}).`,
      ] },
      { heading: 'Twelve questions about recognising plants from a photo', faq: [
        { q: 'Which app recognises a plant?', a: `For the name of a wild or ornamental plant, Pl@ntNet, or Visual Look Up on an iPhone, which also identifies plants. Try them with plants you know. An app of your own only makes sense if the list, the photos and the decision are your trade.` },
        { q: 'Can an app recognise a plant disease?', a: `A plant disease app can propose a possible name from a leaf, among those it has learned. The same sign can have several causes, and the rest of the field is not in the photo. A technician confirms. The app described here gives no product and no dose.` },
        { q: 'How many photos are needed?', a: `The Apple page cited above speaks of at least 10 images per category: that is enough for a trial, not for a field. Look at variety first: farms, months, phones, light. The test on a farm kept apart will say whether more are needed.` },
        { q: 'Does it work offline?', a: `Yes, if the model and the list are on the phone. In our constructed day, 11 photos out of 30 are taken offline: with a server alone, those 11 answers wait. Test it in airplane mode.` },
        { q: 'How accurate is such an app?', a: `No figure means anything without the method. In our example, the same app shows 98 or 68 out of 100 depending on how the test photos were chosen. Ask for the result on a farm never seen before, name by name.` },
        { q: 'Can it name every plant?', a: `No. It chooses among the names in its list. That is why “another plant” and “I do not know” are part of the answers.` },
        { q: 'Can we use Pl@ntNet in our app?', a: `Pl@ntNet offers an interface for developers, with its documentation and its conditions, some of which concern commercial use. Its terms, read on 30 December 2026, decline any liability for the accuracy of the results. Check that your plants are in its list, and read the terms before you build.` },
        { q: 'What about mushrooms or edible plants?', a: `No. Do not rely on an app to decide whether to eat or touch anything. The one we describe gives no information of that kind and says so on the screen.` },
        { q: 'iPhone and Android?', a: `Both. The model can be prepared for each system. Test on the real phones your teams use, including the oldest one, because the camera and the speed change the result.` },
        { q: 'Can it show names in Arabic and local names?', a: `Yes, if the list contains them. Keep the Latin name as the key and record the region of each local name, because the same word can mean two plants.` },
        { q: 'Can a photo recognition app be built for something other than plants?', a: `Yes: parts, fabrics, tiles, products on a shelf. The method is the same. Seasons disappear, wear and reflections arrive, and the test object must be another copy of the item.` },
        { q: 'Where do we begin?', a: `Write down twelve names, and the twin of each one. Take thirty photos on site, including ten surprises. Have two people name them. The disagreements and the surprises are the start of your specification.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'The technician saw the mistake. The customer, alone with the phone, would not have seen it.' },
      { after: 6, text: 'The threshold does not improve the model. It divides the work between the app and a person.' },
      { after: 14, text: 'The lowest figure is the most useful one: it is the closest to what your customers will meet.' },
    ],
    cta: { eyebrow: 'Your list, your photos, your technicians', title: 'What does your app answer when it does not know?', body: 'Send us your list of names with their twins and thirty photos taken on site, including a few surprises. Symloop is a software company in Algiers and Sétif, with more than 100 projects delivered. Written scope before starting, a demonstration every two weeks, code and accounts in your name.' },
    related: { label: 'Read also', items: [
      { href: L.ia, kind: 'AI', name: 'Putting AI into an app: the other functions' },
      { href: L.mesurer, kind: 'Measurement', name: 'Measuring whether an AI works before production' },
      { href: L.photos, kind: 'Photos', name: 'Photos as proof: capture, upload, access' },
      { href: L.horsligne, kind: 'Field', name: 'Enter data offline, send it later' },
      { href: L.recette, kind: 'Tests', name: 'The acceptance test, filled in' },
      { href: L.topia, kind: 'Sourced list', name: 'AI companies in Algeria' },
    ] },
  },
  ar: {
    kind: 'مشاتل، شركات بذور، تعاونيات، مزارع كبيرة، حدائق نباتية، أصحاب مشاريع · الجزائر · 2027',
    title: 'تطبيق التعرف على النباتات في الجزائر (2027): يعطي اسماً حتى حين لا يعرف',
    dek: 'النموذج يختار اسماً من قائمة. وإذا لم يعلّمه أحد أن يقول «لا أعرف»، أعطى اسماً لكل شيء. كيف تبني تطبيقاً يتعرف على نبتة أو على مرض في الأوراق، ويتوقف حين يشك.',
    publishedAt: 'ديسمبر 2026', readTime: '40 دقيقة قراءة', author: 'Symloop', about: ['تطبيق التعرف على النباتات', 'تطبيق معرفة النباتات', 'تطبيق أمراض النباتات', 'التعرف على الأشياء بالصورة', 'تصنيف الصور', 'درجة الثقة', 'العتبة', 'صور التعلّم وصور الاختبار'],
    intro: [
      `**تطبيق التعرف على النباتات: نموذج يعطي اسماً يختاره من قائمة تعلّمها من الصور؛ وإذا لم يُعلَّم أن يمتنع، أعطى اسماً لكل شيء، حتى لورقة نبات ليست في قائمته.** لذلك يُبنى مثل هذا التطبيق حول أربعة أشياء: الصور المناسبة، الملتقطة في المكان الذي سيُستعمل فيه؛ واختبار نزيه؛ والجواب «لا أعرف»؛ وشخص ينظر في الحالات المشكوك فيها.`,
      `هذه الصفحة موجّهة إلى مشتلة، أو مورّد بذور أو منتجات فلاحية، أو تعاونية، أو مزرعة كبيرة بعدة مواقع، أو حديقة نباتية، أو جامعة، أو حظيرة طبيعية، وإلى كل من يريد إنشاء تطبيق يتعرف على النباتات. وتفيد أيضاً شركة تريد التعرف على أشيائها بالصورة: قطع غيار، أقمشة، بلاط. لا تحتاج إلى أي معرفة بالبرمجة.`,
      `**هل تريد اسم زهرة فقط؟** توجد تطبيقات تفعل ذلك: [Pl@ntNet](${L.pnget})، وهو مشروع علم تشاركي، أو وظيفة [البحث العام المرئي](${L.wapp}) في هاتف iPhone. لن تضيف لك هذه الصفحة شيئاً.`,
      `**الأمثلة مركّبة:** المورّد، والتقني، وقائمة الاثني عشر اسماً، والصور المئة، والنباتات الأربعون، والصور الستمئة، ويوم الثلاثين صورة، والمفاجآت الأربع والعشرون. إنها تُظهر آلية ولا تقيس أي تطبيق حقيقي. الأرقام الحقيقية هي أرقام الصفحات المذكورة فقط، وقد قُرئت في 30 ديسمبر 2026 وقد تتغير.`,
    ],
    sections: [
      { heading: 'ورقة تين، والشاشة تجيب «كرمة، 91%»', body: [
        `المشهد مركّب من أجل المثال. مورّد بذور وشتلات طلب بناء تطبيق. يعرف التطبيق اثني عشر اسماً: نباتات وبعض مشاكل الأوراق.`,
      ], preOrdered: [
        `**في المكتب.** تُعرض اثنتا عشرة صورة، واحدة لكل اسم. يعطي التطبيق اثني عشر اسماً صحيحاً. الجميع راضٍ.`,
        `**عند زبون، صباحاً.** يصوّر التقني ورقة طماطم. الاسم صحيح.`,
        `**قرب البوابة.** يصوّر ورقة تين بدافع الفضول. التين ليس في القائمة. تعرض الشاشة: «كرمة، 91%».`,
        `**بعد عشر ثوانٍ.** يبتسم التقني ويعيد هاتفه إلى جيبه. إنه يعرف النبتتين.`,
      ], after: [
        `لا يوجد أي عطل. كان على التطبيق أن يختار بين اثني عشر اسماً، وكانت الكرمة أقربها شبهاً. ولم يعطه أحد جواباً ثالث عشر.`,
        `**رأى التقني الخطأ. أما الزبون، وحده مع الهاتف، فما كان ليراه.** والتطبيق مصنوع لهذا الزبون، وبقية الصفحة تعالج هذا الفارق.`,
      ] },
      { heading: 'الجواب القصير، في ثمانية قرارات', body: [
        `كل قرار مشروح في ما يلي.`,
      ], list: [
        `**التعرف اختيار من قائمة.** القائمة هي القرار الأول، قبل الصور وقبل الشاشة.`,
        `**درجة الثقة ليست احتمال الصواب** ما لم تتحقق منها بصورك أنت.`,
        `**صورة ملتقطة على طاولة بيضاء لا تعلّم النموذج شكل الحقل.**`,
        `**النبتة نفسها في جهتي الاختبار،** فيقيس الاختبار الذاكرة.`,
        `**«لا أعرف» جواب،** ومثله «أعد التقاط الصورة» و«اعرضها على التقني».`,
        `**التسمية ليست نصيحة.** لا يقول التطبيق أبداً ماذا يوضع في الحقل.`,
        `**شخص يقرأ الحالات المشكوك فيها،** ويصل جوابه إلى من التقط الصورة.`,
        `**الصورة المصحَّحة هي الأنفع** في مجموعتك: فهي تُظهر أين يخطئ التطبيق.`,
      ], after: [
        `**ما لا تعالجه هذه الصفحة.** وظائف الذكاء الاصطناعي الأخرى في تطبيق: [إدخال الذكاء الاصطناعي في تطبيق](${L.ia}). تقييم الذكاء الاصطناعي عموماً: [قياس عمل الذكاء الاصطناعي](${L.mesurer}). الصورة كدليل: [الصور التي يُعتدّ بها](${L.photos}). قراءة فاتورة: [الوثائق المصوّرة](${L.factures}). الإرسال لاحقاً: [المزامنة بدون شبكة](${L.horsligne}). الخريطة في حقل بلا شبكة: [تطبيق الخرائط بدون إنترنت](${L.gps}). تسيير مزرعة: [التطبيق الفلاحي](${L.agricole}).`,
      ] },
      { heading: 'هل يجب أن تبني تطبيقك؟ ثلاث حالات بصراحة', body: [
        `حالة واحدة من الثلاث تحتاج إلى نموذج خاص بك.`,
      ], preOrdered: [
        `**تطبيق موجود يكفي.** تريد فرقك اسم نبتة برية أو نبتة زينة من حين إلى آخر. جرّب Pl@ntNet على عشرين نبتة تعرفها واحسب الأسماء الصحيحة.`,
        `**خدمة موجودة تُربط بتطبيقك.** يوفّر Pl@ntNet [واجهة للمطوّرين](${L.pnget}): تُرسل إليها صورة واحدة إلى خمس صور للنبتة نفسها، فتعيد الأنواع الأرجح مع درجة ثقة. وفي وثائقها صفحة عن [الأمراض](${L.pnmal})، تذكر أن الوظيفة لا تغطي حالياً إلا قائمة محدودة من الأنواع والأمراض، وصفحة أخرى عن الأصناف. يناسبك هذا الطريق إذا كانت قائمتها تحتوي على نباتاتك وكانت شروطها تلائمك. للاستعمال التجاري شروطه الخاصة: اقرأها قبل أن تبدأ.`,
        `**نموذجك أنت.** القائمة والصور والقرار هي مهنتك: أصنافك، ومزارعك، ومشاكل أوراق نباتاتك، وكلماتك. في هذه الحالة تصبح مجموعة الصور أطول ممتلكاتك وقتاً في التكوين.`,
      ], after: [
        `لا شيء يمنع من البدء بالحالة الثانية ثم الانتقال إلى الثالثة للأسماء التي لا تعرفها الخدمة فقط. احتفظ بصورك المصحَّحة من اليوم الأول: ستنفعك في الحالتين.`,
      ] },
      { heading: 'كيف يعمل، في خمس كلمات', body: [
        `خمس كلمات تتكرر في الصفحة كلها. هذه هي، من دون معادلات.`,
      ], list: [
        `**القائمة.** كل الأسماء التي يحق للتطبيق أن يجيب بها. لا يمكنه أن يخترع اسماً آخر.`,
        `**صور التعلّم.** صور سمّاها شخص من قبل. يبحث فيها النموذج عمّا يميّز اسماً عن آخر.`,
        `**النموذج.** الملف الناتج. يتلقى صورة ويعطي كل اسم في القائمة عدداً من النقاط.`,
        `**درجة الثقة.** نقاط الاسم الأول مكتوبة بالمئة. مجموع نقاط كل الأسماء 100: لذلك يوجد دائماً اسم أول، حتى أمام حذاء.`,
        `**العتبة.** الدرجة التي يسكت التطبيق تحتها. وأنت من يختارها.`,
      ], after: [
        `لهذا صار التين كرمة. كان يجب أن يكون مجموع نقاط الأسماء الاثني عشر 100، ولم يُخصَّص شيء منها لـ«شيء آخر».`,
        `النموذج لا يعرف ما هي ورقة النبات. لقد وجد أشكالاً وألواناً ترافق اسماً. وإذا التُقطت كل صور الكرمة مساءً، فقد يصبح ضوء المساء جزءاً من «الكرمة» عنده.`,
      ] },
      { heading: 'القائمة أولاً: اثنا عشر اسماً متمايزاً', body: [
        `سؤال «كم نبتة سيعرف؟» يأتي مبكراً. ابدأ بسؤال: «ما الأسماء التي تغيّر شيئاً عندنا؟»`,
      ], list: [
        `**اثنا عشر اسماً متمايزاً خير من 200 اسم تقريبي.** القائمة القصيرة تُصوَّر وتُختبر وتُصحَّح.`,
        `**اكتب لكل اسم توأمه:** النبتة أو المشكلة التي تخلط فرقك بينها وبينه. وإذا كان التوأمان لا يتميزان إلا باللمس أو تحت المجهر، فلن تكفي صورة. اجعلهما اسماً واحداً: «أحد الاثنين، يجب التحقق».`,
        `**«سليمة» اسم.** قائمة مشاكل بلا «ورقة سليمة» تجد مشكلة في كل ورقة نبات.`,
        `**«نبتة أخرى» اسم أيضاً.** وكذلك «ليست نبتة». نعود إلى ذلك مع المفاجآت الأربع والعشرين.`,
        `**الاسم الذي لا يستعمله أحد يخرج من القائمة.** اسأل عن كل اسم: «ماذا نفعل بشكل مختلف حين نقرأ هذا الاسم؟»`,
      ], after: [
        `بطاقات البيع ودفاتر الزيارات وأسئلة الزبائن تعطي القائمة الأولى. ساعة مع تقنيَّين وسبّورة أنفع من فهرس كامل.`,
      ] },
      { heading: 'نبتة واحدة، عدة لغات، واسم مرجعي واحد', body: [
        `زبائنك يقولون اسماً، وملصقاتك تحمل اسماً آخر. يجب أن يقبل التطبيق الاثنين.`,
      ], list: [
        `**الاسم اللاتيني هو المرجع.** لا يلزم أن يُعرض بحروف كبيرة، لكن كل شيء مرتبط به: الصور والبطاقات والترجمات.`,
        `**العربية والفرنسية والإنجليزية** أعمدة بجانب هذا المرجع.`,
        `**للاسم المحلي عموده، مع منطقته.** قد تدل الكلمة نفسها على نبتتين في مكانين مختلفين. وجود مرجعين يمنع الخلط بينهما.`,
        `**البحث يجد كل هذه الأسماء،** بالتشكيل أو بدونه، بحروف عربية أو لاتينية.`,
        `**لمشكلة الورقة مرجع أيضاً،** ووصف قصير بكلمات يمكن التحقق منها بالعين.`,
      ], after: [
        `اطلب من شخص من المنطقة أن يراجع كل اسم محلي. وعن الشاشات من اليمين إلى اليسار، انظر [التطبيق بالعربية والفرنسية](${L.langues}).`,
      ] },
      { heading: 'ابتداءً من أي درجة يجيب؟', body: [
        `هذه مئة صورة من الحقول. ثمانون منها تُظهر اسماً من القائمة، وعشرون تُظهر شيئاً آخر، ومنها ورقة التين في المشهد. كل شيء مركّب. حرّك العتبة: تحتها يجيب التطبيق «لا أعرف».`,
      ], visual: 'seuil', after: [
        `**بلا عتبة:** 64 اسماً صحيحاً و36 اسماً خاطئاً. الصور العشرون الخارجة عن القائمة تلقّت كلها اسماً. **العتبة 80%:** 39 اسماً صحيحاً، و11 اسماً خاطئاً، و50 جواباً «لا أعرف». **العتبة 95%:** 11 اسماً صحيحاً، واسمان خاطئان، و87 جواباً «لا أعرف».`,
        `الكرمة بدرجة 91% تبقى معروضة حتى العتبة 90%. إذن لا تحل العتبة وحدها مشكلة المشهد: يجب أن تكون «نبتة أخرى» في القائمة أيضاً، ومعها صورها.`,
        `**العتبة لا تحسّن النموذج. إنها توزّع العمل بين التطبيق وشخص.** عند 80%، ومن بين الصور الخمسين التي بقيت بلا جواب، كان الاسم الصحيح في المرتبة الأولى في 25 صورة: سيؤكده شخص. أما الصور الـ25 الأخرى فكانت ستصبح أخطاء معروضة على الشاشة.`,
        `من يختار؟ أهل المهنة، لا المطوّر. اسأل ماذا يكلّف اسم خاطئ وماذا يكلّف سؤال يُطرح على التقني. وقد تختلف العتبة من اسم إلى آخر: أعلى للتوأمين، وأدنى لورقة لا يشبهها شيء في قائمتك.`,
      ] },
      { heading: 'ماذا تعني «91%»، وما الذي لا تقوله', body: [
        `تُقرأ «91%» كأنها «91 فرصة من 100». ولا يصح ذلك إلا إذا تحقق منه أحد. يلاحظ مقال بحثي من سنة 2017، كتبه Guo ومؤلفون آخرون، أن الشبكات العصبية الحديثة [سيئة المعايرة](${L.cal}): درجاتها لا تطابق عدد مرات صوابها. ويلاحظ مقال آخر لـHendrycks وGimpel (2016) أن الأجوبة الصحيحة تميل إلى نيل درجات أعلى من الأخطاء ومن الصور الخارجة عن القائمة. الدرجة إذن تساعد على الفرز، ولا تضمن شيئاً.`,
        `يمكن إجراء التحقق في صفحة واحدة: رتّب الأجوبة حسب فئات الدرجات واحسب الصحيح منها. مع الصور المئة المركّبة في الشكل:`,
      ], list: [
        `**الدرجة أقل من 50%:** تسعة أجوبة، ثلاثة منها صحيحة.`,
        `**الدرجة من 50 إلى 59%:** 11 جواباً، خمسة منها صحيحة.`,
        `**الدرجة من 60 إلى 69%:** 14 جواباً، سبعة منها صحيحة.`,
        `**الدرجة من 70 إلى 79%:** 16 جواباً، عشرة منها صحيحة.`,
        `**الدرجة من 80 إلى 89%:** 21 جواباً، 15 منها صحيحة.`,
        `**الدرجة 90% فأكثر:** 29 جواباً، 24 منها صحيحة.`,
      ], after: [
        `في هذا المثال، «ثمانون ونيّف» تعني 15 مرة من 21، لا ثماني مرات من عشر أو أكثر. أعد هذا الجدول بصورك مع كل إصدار جديد من النموذج.`,
        `**لا تعرض النسبة وحدها أبداً.** الكلمات المرتبطة بجدولك أوضح: «مرجّح»، «يجب التحقق»، «لا أعرف».`,
      ] },
      { heading: 'ماذا نصوّر؟', body: [
        `أربعون نبتة، كلها في القائمة. النموذج هو نفسه، وطريقة التقاط الصورة وحدها تتغير. المثال مركّب، ويجب قياسه بنباتاتك أنت. اختر عادة.`,
      ], visual: 'photo', after: [
        `**النبتة كاملة من بعد مترين:** 13 اسماً صحيحاً، و19 اسماً خاطئاً، وثماني صور يجب إعادتها. لا تشغل الورقة إلا نقاطاً قليلة من الصورة، والتربة تأخذ الباقي. **ورقة في اليد أمام السماء:** 20 و11 وتسع صور. يُرى حدّ أسود بلا عروق.`,
        `**ورقة مبسوطة عن قرب في الظل:** 29 اسماً صحيحاً، وستة خاطئة، وخمس صور يجب إعادتها. **ثلاث صور، الورقة وظهرها والنبتة:** 33 اسماً صحيحاً، وأربعة خاطئة، وثلاث صور يجب إعادتها. كل صورة تجيب عن سؤال تتركه الأخريان مفتوحاً.`,
        `لهذا حدّ: يجب أن تشبه صور التعلّم الصور التي سيتلقاها التطبيق. فإذا كان مستعملوك يصوّرون من بعد مترين، فإما أن ترشدهم وإما أن تعلّم النموذج بصور ملتقطة من بعد مترين.`,
      ] },
      { heading: 'التطبيق يرشد اليد قبل أن يرسل', body: [
        `الصورة الرديئة تُعاد في المكان نفسه، أمام النبتة. في المساء يكون الوقت قد فات. لذلك يجري الفحص قبل التحليل.`,
      ], list: [
        `**إطار** في وسط الشاشة بالحجم المطلوب. تملؤه الورقة.`,
        `**جملة واحدة في كل مرة:** «الصورة مظلمة. غيّر اتجاهك.» «اقترب.» «ورقة واحدة فقط.» «ثبّت الهاتف.»`,
        `**تُفحص الصورة:** الضوء والوضوح وحجم الورقة. وإذا لم تنجح، تقول الشاشة لماذا.`,
        `**ثلاث خانات:** الورقة وظهرها والنبتة. قد تبقى الثالثة فارغة، وتسجّل البطاقة ذلك.`,
        `**زر «أرسل رغم ذلك».** بعد محاولتين يقرر الشخص. تُرسل الصورة ومعها عبارة «التقاط صعب».`,
        `**تُحصى الصور المرفوضة** حسب السبب وحسب طراز الهاتف. وإذا تكرر «الصورة مظلمة» في كل مكان، فالإعداد هو ما يجب مراجعته.`,
      ], after: [
        `الصورة المختارة من معرض الصور تمر بالفحوص نفسها، ويضاف إليها فحص تاريخها. صورة من العام الماضي تصف ورقة العام الماضي.`,
      ] },
      { heading: 'كم صورة؟ التنوع قبل العدد', body: [
        `تطلب [صفحة Apple عن إنشاء نموذج](${L.createml}) عشر صور على الأقل لكل فئة، وتضيف أن النتيجة تتحسن مع صور أكثر تنوعاً، من عدة زوايا وفي عدة أضواء. وتطلب أيضاً الموازنة بين الفئات: لا عشر صور لفئة و1000 صورة لأخرى.`,
        `**عشر صور خط انطلاق لتجربة، لا لحقل.** لا يمكن الوعد بأي عدد قبل اختبار أول. ما يمكن التخطيط له هو التنوع.`,
      ], list: [
        `**عدة مزارع.** تربة أخرى، وسقي آخر، وصنف آخر.`,
        `**عدة أشهر.** ورقة فتية، وورقة مكتملة، وورقة آخر الموسم.`,
        `**عدة هواتف،** أحدها متواضع.`,
        `**عدة أضواء:** الصباح، والظهر، والظل، والسماء الغائمة.`,
        `**عدة مراحل من المشكلة نفسها،** من أول علامة إلى أوضحها.`,
        `**عدة أشخاص** يلتقطون الصور.`,
      ], after: [
        `احتفظ بجدول: سطر لكل اسم وعمود لكل مزرعة. املأ الخانة الفارغة قبل أن تضيف مئة صورة إلى خانة ممتلئة. **خمسون صورة للنبتة نفسها في الصباح نفسه لا تضيف تنوعاً يُذكر.**`,
        `والتقط الصور كما سيراها النموذج. وثائق Pl@ntNet تسير في الاتجاه نفسه: يختلف التعرف من نوع إلى آخر، ويتوقف أولاً على عدد صور هذا النوع في قاعدتها، ثم على جودة الصور المرسلة.`,
      ] },
      { heading: 'من أين تأتي الصور: صورك أولاً، ثم المجموعات', body: [
        `صورك أولاً. فهي تُظهر نباتاتك وتربتك وهواتفك، وتعرف من التقطها.`,
        `توجد مجموعات عمومية. الفهرس العالمي GBIF، الذي استُعلم في 30 ديسمبر 2026، يحصي [220491 ملاحظة نباتية للجزائر](${L.gbif})، منها 153611 معها صورة. تحمل هذه الملاحظات ثلاث رخص: CC BY لعدد 128652، وCC BY-NC لعدد 62994، وCC0 لعدد 28845. **هذه رخص سجلات الملاحظة. ولكل صورة رخصتها،** تُقرأ واحدة واحدة.`,
      ], list: [
        `**«NC» تعني غير تجاري.** تحصر الرخصة الصورة في الاستعمال غير التجاري. لمنتج يُباع، اطلب موافقة صاحب الصورة كتابياً.`,
        `**«BY» تطلب ذكر صاحب الصورة.** احفظ اسمه والرابط والرخصة بجانب كل ملف منذ لحظة التنزيل. لاحقاً ستضطر إلى البحث عنها واحداً واحداً.`,
        `**صورة وُجدت عبر محرك بحث** بلا رخصة معروفة. اتركها.`,
        `**صورة من معشبة أو من مخبر** تُظهر الشكل جيداً. لكنها لا تعوّض صورة من الحقل.`,
      ], after: [
        `ليس هذا رأياً قانونياً. في حالة معيّنة، اطرح السؤال على صاحب الصورة أو على مختص في القانون.`,
      ] },
      { heading: 'من يعطي الاسم؟ شخصان، كل على حدة', body: [
        `يتعلم النموذج ما يقال له. فإذا كان الاسم المكتوب تحت الصورة خاطئاً، تعلّم الخطأ بأمانة.`,
      ], preOrdered: [
        `**شخصان يعرفان النبتة** يسمّيان الصور نفسها، كل على حدة، دون أن يرى أحدهما جواب الآخر.`,
        `**الأسماء المتطابقة** تدخل المجموعة.`,
        `**حالات الاختلاف** توضع جانباً مع الاسمين.`,
        `**شخص ثالث،** أو تحليل مخبري إن وُجد، يحسم. وإلا تبقى الصورة «غير مؤكدة».`,
      ], after: [
        `مثال مركّب: 60 صورة، منها 51 اسماً متطابقاً وتسع حالات اختلاف. **هذه الصور التسع تعلّم أكثر من الـ51 الأخرى.** فهي تُظهر أي الأسماء توائم، وأي علامة تغيب عن الصورة، وأحياناً أن تقنيَّين لا يستعملان الكلمة نفسها للشيء نفسه.`,
        `إذا لم يتفق مختصّاك على صورة، فلا تنتظر من النموذج أفضل من ذلك.`,
      ] },
      { heading: 'ما تحتويه الصورة دون أن تُظهره', body: [
        `قد تحتوي صورة ملتقطة بالهاتف على المكان الدقيق والساعة وطراز الجهاز. وللحقل صاحب.`,
      ], list: [
        `**اطلب الإذن.** جملة قبل الصورة الأولى: لماذا تُستعمل، ومن يراها، وكم تُحفظ.`,
        `**احفظ البلدية لا النقطة.** اسم البلدية يكفي هنا للمجموعة. تُحذف النقطة الدقيقة من الملف.`,
        `**وجه، أو لوحة سيارة، أو منزل:** يقترح التطبيق قص الصورة. وإلا فلا تدخل المجموعة.`,
        `**يمكن للزبون أن يرفض** المجموعة ويحصل على الجواب. خانتان منفصلتان.`,
        `**الصورة المسحوبة تُسحب من كل مكان،** بما في ذلك الإصدار القادم من النموذج.`,
      ], after: [
        `سجّل لكل صورة صاحبها وموافقته وتاريخها. بدون هذه الأسطر الثلاثة لن تستطيع أن تقول من أين جاء نموذجك.`,
      ] },
      { heading: 'كيف اختُبر؟ سؤال المشتري', body: [
        `مطوّر يعلن «98%». اسأل كيف حُسب هذا الرقم. هذه مجموعة مركّبة: ست مزارع، و20 نبتة في كل مزرعة، وخمس صور لكل نبتة، أي 600 صورة. يوضع جزء منها جانباً للاختبار. التطبيق الذي يُسلَّم بعد ذلك هو نفسه دائماً. طريقة اختيار صور الاختبار وحدها تتغير.`,
      ], visual: 'test', after: [
        `**صور مسحوبة عشوائياً: 98 من 100 في الاختبار،** ثم 62 في مزرعة لم يرها من قبل. الفارق: 36 نقطة. من بين 120 نبتة، توجد 75 في الجهتين، وكل صورة من صور الاختبار المئة تُظهر نبتة رآها النموذج أثناء التعلّم. لقد قاس الاختبار الذاكرة.`,
        `**كل نبتة في جهة واحدة:** 83 في الاختبار، وفارق 21 نقطة. لا توجد نبتة مشتركة، لكن المزارع مشتركة. **مزرعة معزولة كاملة:** 71 في الاختبار، وفارق تسع نقاط. **مزرعة جديدة في شهر آخر:** 68 في الاختبار، وفارق ست نقاط. يبقى فارق، لأن مزرعة أخرى تظل مزرعة أخرى.`,
        `**أدنى رقم هو الأنفع: إنه الأقرب إلى ما سيلقاه زبائنك.** مطوّر يعلن 68 بالطريقة الصحيحة يفيدك أكثر من آخر يعلن 98 دون أن يقول كيف.`,
        `الأدوات موجودة. تصف وثائق scikit-learn [الفصل حسب المجموعات](${L.splg})، وهو يمنع أن تكون المجموعة نفسها في التعلّم وفي الاختبار معاً. وتشرح صفحة أخرى منها [تسرّب البيانات](${L.splk}): يعطي تقديرات متفائلة أكثر من اللازم، ثم نتائج أضعف على بيانات جديدة.`,
      ] },
      { heading: 'دراسة من سنة 2016: من 99.35% إلى ما يزيد قليلاً على 31%', body: [
        `درّب [Mohanty وHughes وSalathé](${L.mohanty}) نموذجاً على 54306 صور لأوراق نباتات التُقطت في ظروف مضبوطة: 14 نوعاً مزروعاً، و26 مرضاً، و38 جواباً ممكناً.`,
      ], list: [
        `**على صور من المجموعة نفسها،** وُضعت جانباً للاختبار: 99.35% من الأجوبة صحيحة.`,
        `**على صور التُقطت في ظروف أخرى:** ما يزيد قليلاً على 31%.`,
        `**بالإجابة عشوائياً** بين 38 احتمالاً: 2.6%.`,
      ], after: [
        `يكتب المؤلفون ذلك بأنفسهم: يلزم مزيد من التنوع في صور التعلّم. إنها دراسة واحدة، من سنة 2016، بنماذج ذلك الوقت. ليست قاعدة عامة، وسيكون الفارق عندك مختلفاً. لكن السؤال يبقى صالحاً: **«وعلى صور التُقطت في مكان آخر؟»**`,
      ] },
      { heading: 'أين تُحلَّل الصورة؟', body: [
        `يوم مركّب من 30 صورة، منها 11 التُقطت بلا شبكة. يتردد الهاتف أمام تسع منها. تزن كل صورة 0.4 ميغابايت بعد التصغير: هذه فرضية، قِسها بصورك. غيّر المكان الذي يعمل فيه النموذج.`,
      ], visual: 'lieu', after: [
        `**على خادم فقط:** 19 جواباً فورياً في الحقل، و11 تنتظر، و12.0 ميغابايت مرسلة، والصور الثلاثون كلها تغادر الهاتف. **على الهاتف فقط:** 30 جواباً، ولا يُرسل شيء، ولا يرى أحد غيرك الصور المشكوك فيها.`,
        `**الهاتف ثم الخادم إن وُجدت الشبكة:** 30 جواباً فورياً، و7.6 ميغابايت، و19 صورة يراجعها نموذج أكبر. **الهاتف، والصور المشكوك فيها فقط إلى الخادم:** 26 جواباً فورياً، وأربعة تنتظر، و3.6 ميغابايت، وتسع صور تغادر الهاتف.`,
        `التصميم الرابع يغذّي قائمة انتظار التقني دون إرسال الباقي. وليس هو المناسب دائماً: حديقة نباتية تغطيها شبكة Wi-Fi يمكنها أن تعمل بخادم.`,
      ] },
      { heading: 'ماذا يتطلب كل تصميم', body: [
        `كل تصميم يحتاج إلى عمل، في موضع مختلف.`,
      ], list: [
        `**على الخادم.** تُحدَّث القائمة في مكان واحد. يلزم جهاز، ومراقبة، وجواب معدّ سلفاً حين تغيب الشبكة.`,
        `**على الهاتف.** النموذج جزء من التطبيق، أو يُنزَّل بعد ذلك. يجب أن يكون صغيراً وسريعاً بما يكفي لهاتف قديم: جرّبه على أقدم هاتف لدى فرقك. تصف وثائق ML Kit من Google كيف تستعمل نموذجك الخاص على Android وعلى iPhone، وCore ML هي أداة Apple.`,
        `**الاثنان معاً.** يلزم نموذجان، أو نموذج بحجمين، وقاعدة مكتوبة حين لا يتفقان: نُبقي الشك، لا المعدّل.`,
        `**في كل الحالات،** يظهر إصدار النموذج وإصدار القائمة في الجواب ويُحفظان معه.`,
      ], after: [
        `توفّر ML Kit أيضاً نموذجاً جاهزاً يتعرف على أكثر من 400 فئة شائعة. يمكنه أن يقول «نبتة». لكنه لا يعرف أصنافك.`,
        `إذا كان يجب ألا تغادر صورك مؤسستك، فيمكن أن يكون الخادم خادمك: انظر [نموذج ذكاء اصطناعي على خوادمك](${L.prive}). وعن الصور المرسلة متأخرة، تصف [المزامنة بدون شبكة](${L.horsligne}) قائمة الانتظار.`,
      ] },
      { heading: 'أربع وعشرون مفاجأة، وخمسة أجوبة بلا اسم نبتة', body: [
        `هذه 24 صورة لم يتوقعها أحد، مركّبة من أجل المثال: ورقة سليمة يغطيها الغبار، وعشبة مجهولة، ويد، وكومة تراب، وظل، وبطاقة، وورقة غير واضحة، وورقة فيها مشكلتان. ومعها ورقة التين في المشهد. أضف أجوبة إلى القائمة.`,
      ], visual: 'liste', after: [
        `**بلا أي من الأجوبة الخمسة:** 24 اسماً خاطئاً. **«ورقة سليمة» وحدها:** ست صور مصنّفة تصنيفاً صحيحاً، و18 اسماً خاطئاً. **الخمسة معاً:** 24 صورة مصنّفة تصنيفاً صحيحاً. الأنفع هنا هو «نبتة أخرى»، بسبع صور؛ وقد يكون غيره في مجموعتك.`,
        `الشكل متساهل: فهو يفترض أن كل جواب جرى تعلّمه جيداً. في تطبيق حقيقي سيبقى جزء من هذه الصور مصنّفاً تصنيفاً خاطئاً. **هذه الأجوبة تحتاج إلى صور مثل غيرها.** لذلك اجمع الصور الفاشلة عمداً: أيدٍ، وتربة، وأوراق مغبرّة، ونباتات من حافة الحقل.`,
        `جوابان من هذه الأجوبة لا يتحدثان عن النبتة بل عمّا يأتي بعدها. «صورة يجب إعادتها» يعيدك إلى آلة التصوير. و«تُعرض على التقني» يحيلك إلى شخص.`,
      ] },
      { heading: 'شاشة الجواب: لا اسم وحده أبداً', body: [
        `الاسم وحده يُصدَّق أو يُرفض. أما الجواب الكامل فيمكن التحقق منه.`,
      ], list: [
        `**كلمة ثقة:** «مرجّح»، «يجب التحقق»، «لا أعرف».`,
        `**الاسم** بلغة الشخص، ومعه الاسم اللاتيني بحروف صغيرة.`,
        `**الاسم الثاني،** حين يكون قريباً. «كرمة أم تين؟» أنفع من اسم واحد يبدو واثقاً.`,
        `**ثلاث صور للمقارنة،** ملتقطة في مواقعك، مع تاريخها.`,
        `**العلامتان** اللتان تفصلان هذا الاسم عن توأمه.`,
        `**سؤال يُجاب عنه بالعين:** «هل ترى محاليق على الساق؟ نعم. لا. لا أعرف.»`,
        `**تاريخ القائمة:** «قائمة 13 ديسمبر 2026، اثنا عشر اسماً». يعرف الشخص أن التطبيق لا يعرف كل شيء.`,
        `**زر «ليس هذا»،** بحجم زر «موافق».`,
      ], after: [
        `في حالة التين في المشهد، يكفي هذا السؤال لتغيير النهاية: للكرمة محاليق، وليس للتين محاليق.`,
      ] },
      { heading: 'التسمية ليست نصيحة', body: [
        `عبارة «تطبيق أمراض النباتات» توحي بوصفة علاج. التطبيق الذي نصفه يتوقف قبل ذلك.`,
      ], list: [
        `**يعطي اسماً محتملاً** وما يجب النظر إليه لتأكيده.`,
        `**لا يعطي أي منتج ولا جرعة ولا علاج.** ولا يعرض شراء منتج من هذه الشاشة.`,
        `**لا يقول شيئاً عن أكل نبتة أو لمسها.** لا عن ورقة، ولا عن ثمرة، ولا عن فطر.`,
        `**يحيل إلى تقني،** ومعه الصورة والاسم المقترح والشك.`,
        `**ويقول ذلك:** «هذا اسم مقترح انطلاقاً من صورة. يؤكده تقني قبل أي قرار.»`,
      ], after: [
        `**قد تكون للعلامة نفسها عدة أسباب، والصورة لا تُظهر إلا ورقة واحدة.** التربة والماء وتاريخ الحقل خارج الإطار. هذا عمل التقني، والتطبيق يحضّر له الملف.`,
      ] },
      { heading: 'الصورة المشكوك فيها تصل إلى شخص', body: [
        `لا ينفع «لا أعرف» إلا إذا تبعه شيء.`,
      ], preOrdered: [
        `**تدخل الصورة قائمة الانتظار،** ومعها الاسمان الأولان والبلدية وسؤال المستعمل.`,
        `**يفتحها تقني.** يرى الصورة أولاً ثم الأسماء المقترحة، حتى لا تؤثر في جوابه.`,
        `**يختار:** اسماً من القائمة، أو «خارج القائمة»، أو «صورة يجب إعادتها»، أو «تلزم زيارة».`,
        `**يعود الجواب** إلى الهاتف ومعه اسم الشخص والتاريخ.`,
        `**تنضم الصورة إلى المجموعة** حين يؤكد شخص ثانٍ الاسم.`,
        `**مرة في الشهر،** تُراجَع الأسماء التي تتكرر في قائمة الانتظار وليست في قائمة الأسماء.`,
      ], after: [
        `حدّد من ينظر في قائمة الانتظار حين يغيب التقني، وماذا تقول الشاشة في الأثناء: «وصلت يوم الاثنين على الساعة 10:20. لم تُقرأ بعد.» ولا تعرض أجلاً لا يلتزم به أحد.`,
      ] },
      { heading: 'بطاقة تعرّف مملوءة', body: [
        `هذه ورقة التين نفسها، في تطبيق يملك الجواب الثالث عشر. البطاقة مركّبة.`,
      ], list: [
        `**الرقم:** 0214. **الصور:** الورقة وظهرها والنبتة. التُقطت في المكان.`,
        `**التاريخ:** 14 ديسمبر 2026. **المكان:** اسم البلدية، بلا نقطة GPS.`,
        `**الموافقة:** على الجواب، نعم؛ وعلى المجموعة، نعم.`,
        `**الاسم المقترح الأول:** كرمة. **الاسم الثاني:** نبتة أخرى.`,
        `**كلمة الثقة المعروضة:** «يجب التحقق».`,
        `**العلامة التي تحقق منها المستعمل:** محاليق على الساق، «لا».`,
        `**الجواب المعروض:** «ربما خارج قائمتنا. أُرسلت إلى التقني.»`,
        `**الشخص الذي أكّد:** يانيس، تقني. **الاسم المعتمد:** تين، خارج القائمة.`,
        `**صُحّحت في:** 15 ديسمبر 2026. الرأي الثاني: ليلى، في 16 ديسمبر 2026.`,
        `**إصدار القائمة:** الرابع. **إصدار النموذج:** 4.1. **الهاتف:** Android، سنة 2021.`,
        `**ما بعد ذلك:** أُضيفت الصورة إلى «نبتة أخرى».`,
      ], after: [
        `أنفع سطر هو الأخير. في الإصدار القادم لن تكون هذه الورقة مفاجأة.`,
      ] },
      { heading: 'البطاقة نفسها فارغة، للنسخ', body: [
        `انسخ هذه الأسطر في وثيقة. جرّبها يدوياً على عشر صور قبل أن تتحدث عن تطبيق.`,
      ], list: [
        `**الرقم:** [ ]`,
        `**الصور:** [الورقة؛ ظهرها؛ النبتة كاملة؛ في المكان أو من معرض الصور]`,
        `**التاريخ والبلدية:** [ ]`,
        `**موافقة صاحب الحقل:** [على الجواب؛ على المجموعة]`,
        `**الاسم المقترح الأول، الاسم الثاني:** [ ]`,
        `**كلمة الثقة المعروضة:** [مرجّح؛ يجب التحقق؛ لا أعرف]`,
        `**العلامة التي تحقق منها المستعمل، وجوابه:** [ ]`,
        `**الجملة المعروضة:** [ ]`,
        `**أكّدها، الاسم المعتمد، التاريخ:** [ ]`,
        `**الرأي الثاني:** [ ]`,
        `**إصدار القائمة، إصدار النموذج، الهاتف:** [ ]`,
        `**ما بعد ذلك:** [أُضيفت إلى أي اسم؛ تُعاد؛ زيارة]`,
      ] },
      { heading: 'بطاقة القائمة: سطر لكل اسم', body: [
        `هذه أول وثيقة في المشروع. يتسع لها جدول حسابي. سطر مملوء، مركّب:`,
      ], list: [
        `**الاسم المرجعي والأسماء المعروضة:** الاسم اللاتيني؛ vigne؛ كرمة؛ الاسم المحلي والمنطقة.`,
        `**التوأم:** التين، وهو ليس في القائمة.`,
        `**العلامة التي تفصل بينهما:** محاليق على الساق، موجودة في الكرمة.`,
        `**الصور المجموعة حسب المزرعة:** المزرعة الأولى 40؛ والثانية 30؛ والثالثة صفر. المجموع: 70.`,
        `**الأشهر المغطاة:** ماي، جوان، سبتمبر.`,
        `**من يعطي الاسم:** تقنيان، كل على حدة.`,
        `**ماذا نفعل بشكل مختلف حين نقرأ هذا الاسم:** جملة واحدة.`,
      ], after: [
        `المزرعة الثالثة عند الصفر. إليها يجب الذهاب، لا إلى الأولى من أجل الصورة الحادية والأربعين.`,
        `املأ سطراً لكل اسم من أسمائك، بما فيها «ورقة سليمة» و«نبتة أخرى». السطر الذي لا يستطيع أحد ملأه اسم يُحذف من الإصدار الأول.`,
      ] },
      { heading: 'النباتات تتغير: إصدارات، ومواسم، واختبار جديد كل شهر', body: [
        `موسم جديد، أو صنف جديد، أو مشكلة لم تُرَ من قبل: لن يعرف النموذج ذلك، ولن تنخفض درجته بالضرورة.`,
      ], list: [
        `**مجموعة صور ثابتة،** لم تُستعمل قط في التعلّم، تصلح للاختبار كل شهر. الصور نفسها وطريقة الحساب نفسها.`,
        `**بضع صور حديثة إضافية،** تُحسب وحدها. إذا بقيت المجموعة الثابتة مستقرة وانخفضت نتائج الحديثة، فقد تغيّر الموسم.`,
        `**للقائمة إصدار وتاريخ.** كل اسم يُضاف أو يُدمج أو يُحذف ينشئ إصداراً.`,
        `**التحديث لا يعيد كتابة الماضي.** بطاقة ديسمبر تحتفظ بالاسم الذي أُعطي في ديسمبر. وإذا لم يوافق النموذج الجديد، أضاف سطراً: «روجعت في…، اسم آخر مقترح»، ويحسم شخص.`,
        `**يمكن الرجوع إلى الوراء.** يبقى الإصدار السابق جاهزاً ما لم ينجح الجديد في الاختبار.`,
      ], after: [
        `قارن اسماً باسم، لا المجموع فقط. فالمجموع الذي يرتفع قد يخفي اسماً تراجعت نتائجه كثيراً.`,
      ] },
      { heading: 'قطعة أو قماش أو بلاطة: التعرف على شيء بالصورة', body: [
        `يُبنى تطبيق التعرف على الأشياء بالصورة بالطريقة نفسها. لمحل قطع الغيار أو بائع الأقمشة أو البلاط قائمته وتوائمه ومفاجآته.`,
      ], list: [
        `**ما لا يتغير:** القائمة القصيرة، و«لا أعرف»، والصور الملتقطة في المكان، والاختبار على أشياء لم تُرَ من قبل، والشخص الذي يؤكد.`,
        `**ما يختفي:** المواسم ومراحل النمو.`,
        `**ما يظهر:** التآكل، والصدأ، والشحم، والانعكاسات، والتغليف، والقطعة المكسورة التي ينقصها الجزء المفيد بالذات.`,
        `**التوائم أقرب.** لا يختلف خاتما إحكام إلا بميليمترين: قطعة نقدية أو مسطرة في الصورة تعطي المقياس.`,
        `**المرجع المطبوع يُقرأ.** حين يوجد رمز أو رقم، اقرأه أولاً، واترك الصورة لما بقي.`,
        `**الشيء الموضوع جانباً للاختبار** نسخة أخرى منه، لا صورة أخرى للنسخة نفسها.`,
      ], after: [
        `لخط إنتاج بكاميرات ثابتة، انظر [الرؤية الحاسوبية في الصناعة](${L.vision}). ولمحل بيع، يعالج [برنامج قطع السيارات](${L.pieces}) البحث بالمركبة وبالمرجع.`,
      ] },
      { heading: 'ما يمكن للذكاء الاصطناعي أن يفعله هنا، وما لا يفعله', body: [
        `يقترح ويفرز. ويؤكد شخص يعرف النبتة.`,
      ], list: [
        `**اقتراح أسماء،** من الأرجح إلى الأقل رجحاناً.`,
        `**فرز الصور:** غير واضحة، مظلمة، بلا نبتة.`,
        `**إيجاد حالات مشابهة** في مجموعتك، مع الاسم المؤكد والتاريخ.`,
        `**كتابة وصف أول** لما يُرى، يصححه التقني قبل أن يدخل البطاقة.`,
      ], after: [
        `**ثلاثة أشياء يجب ألا يفعلها.** أن يقرر علاجاً. أن يصادق على نبتة أو صنف أو دفعة. أن يخفي شكه وراء جملة حسنة الصياغة.`,
        `قد يصف مساعد نصي صورة بثقة ويخطئ في النبتة. قِسه كغيره بصورك أنت. ويمكن لـ[ذكاء اصطناعي خاص](${L.ai}) أن يعمل على خوادمك، حتى لا تذهب صورك وبطاقاتك إلى مكان آخر.`,
      ] },
      { heading: 'يدان مشغولتان، وشمس ساطعة، ولغتان', body: [
        `تُستعمل الشاشة وقوفاً، في حقل، ونبتة في إحدى اليدين.`,
      ], list: [
        `**أزرار كبيرة** في أسفل الشاشة، يصل إليها الإبهام. زر واحد لالتقاط الصورة.`,
        `**خلفية فاتحة وحروف سوداء،** ولا نص فوق الصورة.`,
        `**اللون لا يحمل معنى وحده.** لـ«مرجّح» و«يجب التحقق» كلمتان وشكلان مختلفان.`,
        `**الصوت، في الإدخال وفي الجواب.** رسالة صوتية تعوّض الكتابة، ويمكن للشاشة أن تقرأ الجواب. قِس التعرف على الكلام بجمل حقيقية من فرقك وبلغتها.`,
        `**التبديل بين العربية والفرنسية يعمل بلا شبكة.** الأسماء والعلامات والأسئلة موجودة في الهاتف.`,
        `**اهتزاز قصير** حين تكون الصورة جيدة، حتى لا يلزم النظر إلى الشاشة.`,
      ], after: [
        `جرّب مع الذين سيستعملونه، في منتصف النهار، وانظر إلى أيديهم بدل أن تسألهم عن رأيهم. وعن الهواتف المتواضعة، انظر [تطبيق Android](${L.android}).`,
      ] },
      { heading: 'الإصدار الأول: محصول واحد واثنا عشر جواباً', body: [
        `إصدار أول ضيّق يعلّم أكثر من قائمة طويلة.`,
      ], preOrdered: [
        `**محصول واحد،** هو الذي تصلك عنه أكثر الصور.`,
        `**اثنا عشر جواباً، خمسة منها ليست أسماء نباتات ولا مشاكل.** تبقى سبعة أسماء تحتاج إلى التصوير.`,
        `**مزرعتان** للتعلّم، وثالثة للاختبار.`,
        `**تقني واحد** يقرأ قائمة الانتظار، وشخص ثانٍ يؤكد.`,
        `**ثلاث صور لكل نبتة،** مع الإطار وجمل الإرشاد.`,
        `**بطاقة** مثل بطاقة هذه الصفحة، وعدد أجوبة «لا أعرف» معروض كل أسبوع.`,
      ], after: [
        `يمكن أن ينتظر: المحصول الثاني، والصوت، وفتح التطبيق للجمهور، والوصف الذي يكتبه الذكاء الاصطناعي. ما يصل إلى قائمة انتظار التقني سيبيّن بماذا تُكمل.`,
      ] },
      { heading: 'تسعة أخطاء تبحث عنها في عرض تجريبي', body: [
        `أحضر صورك أنت. واطلب رؤية كل حالة.`,
      ], list: [
        `**صور العرض** مأخوذة من مجموعة التعلّم.`,
        `**يد أو تربة أو حذاء** تحصل على اسم نبتة.`,
        `**رقم نجاح واحد،** دون ذكر طريقة فصل الصور.`,
        `**قائمة بلا «ورقة سليمة».**`,
        `**صور على خلفية بيضاء** لتطبيق يُستعمل في الحقل.`,
        `**نسبة معروضة** لم يقارنها أحد بالأجوبة الصحيحة.`,
        `**نصيحة بمنتج** تحت الاسم.`,
        `**لا يوجد زر «ليس هذا»،** أو يوجد زر لا يصل جوابه إلى أحد.`,
        `**لا أحد يعرف** من أين جاءت الصور وبأي رخصة.`,
      ] },
      { heading: 'الشهر الأول: خمسة أشياء تُحسب', body: [
        `لا نعد هنا بأي مكسب. احسب ما يحدث، حسب المزرعة وحسب طراز الهاتف.`,
      ], list: [
        `**الأسماء الخاطئة،** بعد أن يؤكدها شخص. سجّل الاسم المعروض والاسم الصحيح.`,
        `**أجوبة «لا أعرف»،** وكم منها كان في محله.`,
        `**الصور المعادة،** مع السبب الذي أعطته الشاشة.`,
        `**الأجوبة التي صححها تقني،** وماذا غيّر التصحيح في القائمة.`,
        `**الصور التي بقيت بلا جواب** في قائمة الانتظار.`,
      ], after: [
        `واسحب أيضاً عشرين جواباً «مرجّحاً» عشوائياً واطلب مراجعتها. الأخطاء التي لا يبلّغ عنها أحد لا تُكتشف إلا بهذه الطريقة.`,
      ] },
      { heading: 'اثنتا عشرة جملة لدفتر الشروط', body: [
        `يمكن التحقق من كل جملة. أما بنية الوثيقة، فانظر [دفتر الشروط](${L.cahier}).`,
      ], preOrdered: [
        `قائمة الأجوبة مكتوبة ومؤرخة، وتحتوي على «نبتة أخرى» و«ورقة سليمة» و«ليست نبتة» و«صورة يجب إعادتها» و«تُعرض على التقني».`,
        `لا تحصل صورة بلا نبتة أبداً على اسم نبتة فوق العتبة، في صور المراقبة المئة التي يقدمها الزبون.`,
        `تُضبط العتبة اسماً باسم، من طرف شخص مخوّل، دون إصدار جديد من التطبيق.`,
        `يذكر تقرير الاختبار كيف فُصلت الصور، ولا توجد أي نبتة ولا أي مزرعة في الجهتين.`,
        `يعطي التقرير النتائج اسماً باسم، مع حالات الخلط بين الأسماء.`,
        `تتبع كلمة الثقة المعروضة جدولاً للأجوبة الصحيحة حسب فئات الدرجات، يُعاد مع كل إصدار.`,
        `يرفض التطبيق صورة مظلمة أو غير واضحة أو بعيدة، ويقول لماذا.`,
        `بلا شبكة، يجيب التطبيق أو يقول إن الصورة تنتظر؛ ولا تضيع أي صورة.`,
        `لا يظهر في أي جواب منتج ولا جرعة ولا استعمال غذائي.`,
        `يحتفظ كل جواب بإصدار القائمة وإصدار النموذج واسم الشخص الذي صحّح.`,
        `تُحذف النقطة الدقيقة من الصورة قبل أن تدخل المجموعة.`,
        `تُسلَّم الصور والأسماء والبطاقات والنموذج إلى الزبون، مع رخصة كل صورة خارجية.`,
      ] },
      { heading: 'استلمه بصور لم يرها المطوّر قط', body: [
        `لا تحتاج في ذلك إلى أي معرفة تقنية. تحتاج إلى صور، وإلى ألا تُريها لأحد قبل الاختبار.`,
      ], list: [
        `**ضع مئة صورة جانباً** قبل التوقيع، ملتقطة في مزرعة لا تذكر اسمها. قل إنها موجودة، لا ماذا تُظهر.`,
        `**أدخل فيها عشرين مفاجأة:** نباتات أخرى، وأوراقاً سليمة متسخة، وأيدي، وتربة، وصوراً غير واضحة.`,
        `**اطلب من شخصين تسمية هذه الصور** واحتفظ بأجوبتهما مغلقة.`,
        `**أجرِ الاختبار أمام المطوّر،** وجزء منه في وضع الطيران.`,
        `**احسب أربعة أشياء:** الأسماء الصحيحة، والأسماء الخاطئة، وأجوبة «لا أعرف»، والصور المرفوضة.`,
        `**قارن بتقرير الاختبار.** الفارق ليس عيباً في ذاته. أما الفارق الذي لا يفسّره أحد فهو عيب.`,
        `**لا تعطِ هذه الصور المئة** للتعلّم. ستبقى اختبارك.`,
      ], after: [
        `لتنظيم الاختبار وتسجيل العيوب، انظر [دفتر الاستلام](${L.recette}).`,
      ] },
      { heading: 'اثنتا عشرة حالة: ماذا يفعل التطبيق، وماذا يقرأ الشخص', body: [
        `لكل حالة: الفعل، ثم الجملة المعروضة.`,
      ], list: [
        `**الورقة ليست في القائمة.** تُرسل الصورة إلى التقني. «ربما خارج قائمتنا. أُرسلت.»`,
        `**يد في الإطار.** يقص التطبيق الصورة حول الورقة أو يطلب صورة أخرى. «أرى يداً أكثر مما أرى ورقة. قرّب الورقة.»`,
        `**الوقت ليل.** يُقترح الضوء ثم تُفحص الصورة. «الصورة مظلمة ولا تسمح بإعطاء اسم. أعدها غداً في الظل.»`,
        `**مشكلتان في ورقة واحدة.** لا يُختار أي منهما. «علامتان مختلفتان. اعرضها على التقني.»`,
        `**لا شبكة.** يجيب الهاتف ويحتفظ بالشك. «جواب الهاتف. ستُرسل الصورة حين تعود الشبكة.»`,
        `**هاتف قديم جداً.** يُستعمل النموذج الصغير ويظهر الانتظار. «التحليل جارٍ. يمكنك وضع الهاتف جانباً.»`,
        `**صورة من معرض الصور.** يُقرأ تاريخها. «صورة من 3 مارس 2025. يصف الجواب ذلك اليوم.»`,
        `**شاشة مصوَّرة.** تُكتشف نقوش الشاشة. «تبدو هذه صورة لشاشة. صوّر الورقة نفسها.»`,
        `**غبار.** يبقى الجواب حذراً. «الورقة مغطاة بالغبار. صوّر ورقة أنظف.»`,
        `**ورقة مبللة.** يُشار إلى الانعكاسات. «انعكاسات تخفي الورقة. غيّر الزاوية.»`,
        `**نبتتان توأمان.** يُعرض الاسمان مع العلامة. «إحداهما. هل ترى محاليق؟»`,
        `**تغيّرت القائمة.** يبقى الجواب القديم ويُضاف الجديد. «سُمّيت بالقائمة الرابعة. القائمة الخامسة تقترح اسماً آخر.»`,
      ], after: [
        `وحالة أخرى: الشخص لا يوافق. يفتح زر «ليس هذا» الأسماء المجاورة وقائمة انتظار التقني، ويشكره.`,
      ] },
      { heading: 'خمس عشرة كلمة للحديث مع الفريق التقني', body: [
        `جملة لكل كلمة.`,
      ], list: [
        `**التصنيف (classification):** وضع صورة تحت أحد أسماء قائمة.`,
        `**الفئة (class):** اسم من هذه القائمة.`,
        `**Softmax:** الحساب الذي يحوّل النقاط إلى درجات مجموعها 100%.`,
        `**العتبة (threshold):** الدرجة التي لا يُجاب تحتها.`,
        `**المعايرة (calibration):** توافق الدرجة المعروضة مع العدد الحقيقي للأجوبة الصحيحة.`,
        `**الدقة (precision):** من بين الصور المسماة «كرمة»، حصة الصور التي تُظهر كرمة.`,
        `**الاستدعاء (recall):** من بين صور الكرمة الحقيقية، حصة ما سمّاه التطبيق «كرمة».`,
        `**مصفوفة الخلط (confusion matrix):** الجدول الذي يُظهر أي اسم أُخذ مكان أي اسم.`,
        `**خارج التوزيع (out-of-distribution):** صورة لا تشبه شيئاً مما جرى تعلّمه.`,
        `**تسرّب البيانات (data leakage):** معلومة من الاختبار دخلت في التعلّم.`,
        `**الفصل حسب المجموعات (group split):** تبقى النبتة أو المزرعة كاملة في جهة واحدة.`,
        `**التضمين (embedding):** سلسلة أعداد تلخّص صورة، وتفيد في إيجاد صور مشابهة.`,
        `**Core ML:** أداة Apple لتشغيل نموذج داخل تطبيق.`,
        `**LiteRT:** أداة Google، المبنية على أساس TensorFlow Lite، لتشغيل النماذج على الهاتف.`,
        `**EXIF:** المعلومات المحفوظة في ملف الصورة، مثل التاريخ والمكان أحياناً.`,
      ] },
      { heading: 'أفضل الشركات لإنشاء تطبيق للتعرف على الصور في الجزائر', body: [
        `هذه الصفحة لا ترتّب أحداً. انطلق من قوائم تذكر مصادرها، واحتفظ بثلاث شركات، واطرح عليها الأسئلة نفسها.`,
      ], list: [
        `[شركات الذكاء الاصطناعي في الجزائر، مقارنة](${L.topia})`,
        `[شركات الذكاء الاصطناعي في الجزائر، القائمة](${L.entia})`,
        `[شركات تطوير التطبيقات في الجزائر](${L.topapp})`,
        `[اختيار شركة ذكاء اصطناعي](${L.agence})، مع تجربة على بياناتك`,
      ], after: [
        `هذه القوائم لم تتحقق من خبرة الشركات في صور النباتات. إليك ستة أسئلة تطرحها على الجميع، ومنهم نحن. **اطلب وثيقة أو شاشة، لا وعداً.**`,
      ], ordered: [
        `**«بماذا يجيب التطبيق حين لا تكون النبتة في قائمته؟»**`,
        `**«هل تأتي صور الاختبار من نباتات صور التعلّم نفسها؟»**`,
        `**«من بين الأجوبة التي درجتها 80%، كم جواباً كان صحيحاً؟»**`,
        `**«من أين تأتي الصور، وأي رخصة تحمل كل صورة؟»**`,
        `**«ماذا يحدث بلا شبكة، على أقدم هاتف عندنا؟»**`,
        `**«من يحتفظ بالصور المصحَّحة وبالنموذج إذا غيّرنا الشركة؟»**`,
      ] },
      { heading: 'Symloop وقائمتك', body: [
        `Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. تبني برمجيات حسب الطلب وتطبيقات iOS وAndroid ومنصات ويب وحلول SaaS وأنظمة ذكاء اصطناعي، منها الذكاء الاصطناعي الخاص على خوادم الزبون أو في أوروبا.`,
      ], list: [
        `**نطاق عمل مكتوب قبل البدء.** يمكن أن تدخل فيه جمل هذه الصفحة الاثنتا عشرة كما هي.`,
        `**عرض تجريبي كل أسبوعين.** أحضر إليه صوراً جديدة، بينها مفاجأة.`,
        `**الشيفرة والحسابات باسم الزبون.** أما الصور والنموذج، فاطلب كتابة القاعدة التي تريدها في نطاق العمل.`,
        `**تقييم 5.0 على Clutch،** يُقرأ في مصدره.`,
      ], after: [
        `تعال بقائمة أسمائك وتوائمها وبثلاثين صورة ملتقطة في المكان. انظر [تطوير البرمجيات](${L.soft}) و[تطبيقات الهاتف](${L.mobile})، ثم [راسلنا](${L.contact}).`,
      ] },
      { heading: 'اثنا عشر سؤالاً عن التعرف على النباتات بالصورة', faq: [
        { q: 'ما هو تطبيق معرفة النباتات بالصورة؟', a: `لمعرفة اسم نبتة برية أو نبتة زينة، يوجد Pl@ntNet، أو البحث العام المرئي في iPhone الذي يتعرف أيضاً على نباتات. جرّبهما على نباتات تعرفها. ولا معنى لتطبيق خاص بك إلا إذا كانت القائمة والصور والقرار هي مهنتك.` },
        { q: 'هل يستطيع تطبيق أن يتعرف على أمراض النباتات؟', a: `يستطيع تطبيق أمراض النباتات أن يقترح اسماً محتملاً انطلاقاً من ورقة، من بين الأسماء التي تعلّمها. وقد تكون للعلامة نفسها عدة أسباب، وبقية الحقل ليست في الصورة. يؤكد تقني. التطبيق الموصوف هنا لا يعطي منتجاً ولا جرعة.` },
        { q: 'كم صورة يلزم؟', a: `تتحدث صفحة Apple المذكورة أعلاه عن عشر صور على الأقل لكل فئة: يكفي ذلك لتجربة، لا لحقل. انظر أولاً إلى التنوع: المزارع والأشهر والهواتف والأضواء. والاختبار على مزرعة معزولة يبيّن هل يلزم المزيد.` },
        { q: 'هل يعمل بدون إنترنت؟', a: `نعم، إذا كان النموذج والقائمة في الهاتف. في يومنا المركّب، التُقطت 11 صورة من 30 بلا شبكة: ومع خادم وحده تنتظر هذه الأجوبة. اختبره في وضع الطيران.` },
        { q: 'ما دقة مثل هذا التطبيق؟', a: `لا معنى لأي رقم دون معرفة الطريقة. في مثالنا، يُظهر التطبيق نفسه 98 أو 68 من 100 حسب طريقة اختيار صور الاختبار. اطلب النتيجة على مزرعة لم يرها قط، اسماً باسم.` },
        { q: 'هل يستطيع تسمية كل النباتات؟', a: `لا. إنه يختار من بين أسماء قائمته. ولهذا تدخل «نبتة أخرى» و«لا أعرف» ضمن الأجوبة.` },
        { q: 'هل يمكن استعمال Pl@ntNet في تطبيقنا؟', a: `يوفّر Pl@ntNet واجهة للمطوّرين، بوثائقها وشروطها، وبعض هذه الشروط يخص الاستعمال التجاري. وتنفي شروطه، التي قُرئت في 30 ديسمبر 2026، أي مسؤولية عن دقة النتائج. تأكد من أن نباتاتك في قائمته، واقرأ الشروط قبل أن تبني.` },
        { q: 'وماذا عن الفطر أو النباتات التي تؤكل؟', a: `لا. لا تعتمد على تطبيق لتقرر أكل أي شيء أو لمسه. التطبيق الذي نصفه لا يعطي أي معلومة من هذا النوع، ويكتب ذلك على الشاشة.` },
        { q: 'هل يعمل على iPhone وAndroid؟', a: `على الاثنين. يمكن تحضير النموذج لكل نظام. اختبره على هواتف فرقك الحقيقية، ومنها أقدمها، لأن آلة التصوير والسرعة تغيّران النتيجة.` },
        { q: 'هل يستطيع عرض الأسماء بالعربية والأسماء المحلية؟', a: `نعم، إذا كانت القائمة تحتويها. احتفظ بالاسم اللاتيني مرجعاً وسجّل منطقة كل اسم محلي، لأن الكلمة نفسها قد تدل على نبتتين.` },
        { q: 'هل يمكن بناء تطبيق للتعرف بالصورة على غير النباتات؟', a: `نعم: قطع غيار، وأقمشة، وبلاط، ومنتجات على الرف. الطريقة نفسها. تختفي المواسم، ويظهر التآكل والانعكاسات، ويجب أن يكون شيء الاختبار نسخة أخرى.` },
        { q: 'من أين نبدأ؟', a: `اكتب اثني عشر اسماً وتوأم كل منها. التقط ثلاثين صورة في المكان، منها عشر مفاجآت. واطلب من شخصين تسميتها. حالات الاختلاف والمفاجآت هي بداية دفتر شروطك.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'رأى التقني الخطأ. أما الزبون، وحده مع الهاتف، فما كان ليراه.' },
      { after: 6, text: 'العتبة لا تحسّن النموذج. إنها توزّع العمل بين التطبيق وشخص.' },
      { after: 14, text: 'أدنى رقم هو الأنفع: إنه الأقرب إلى ما سيلقاه زبائنك.' },
    ],
    cta: { eyebrow: 'قائمتكم وصوركم وتقنيوكم', title: 'بماذا يجيب تطبيقكم حين لا يعرف؟', body: 'أرسلوا إلينا قائمة أسمائكم مع توائمها، وثلاثين صورة ملتقطة في المكان، منها بعض المفاجآت. Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. نطاق عمل مكتوب قبل البدء، وعرض تجريبي كل أسبوعين، والشيفرة والحسابات باسمكم.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.ia, kind: 'ذكاء اصطناعي', name: 'إدخال الذكاء الاصطناعي في تطبيق: الوظائف الأخرى' },
      { href: L.mesurer, kind: 'قياس', name: 'قياس عمل الذكاء الاصطناعي قبل الإطلاق' },
      { href: L.photos, kind: 'صور', name: 'الصور كدليل: الالتقاط والإرسال والاطلاع' },
      { href: L.horsligne, kind: 'ميدان', name: 'الإدخال بلا شبكة والإرسال لاحقاً' },
      { href: L.recette, kind: 'اختبارات', name: 'دفتر الاستلام، مثال مملوء' },
      { href: L.topia, kind: 'قائمة بمصادرها', name: 'شركات الذكاء الاصطناعي في الجزائر' },
    ] },
  },
};

const KEYWORDS = "application reconnaissance plante, application de reconnaissance de plantes, application identifier plante, application maladie des plantes, application reconnaissance photo, application reconnaître un objet, reconnaissance de plantes Algérie, plant identifier app, plant disease app, plant recognition app development Algeria, object recognition app, تطبيق التعرف على النباتات, تطبيق معرفة النباتات, تطبيق أمراض النباتات, التعرف على الأشياء بالصورة";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}

export async function getStaticProps({ locale }) {
  return { props: { ...(await serverSideTranslations(locale, ['common'])) } };
}
