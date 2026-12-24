import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/logiciel-inventaire-algerie-2027-application-de-comptage-zones-equipes-ecarts-stock-et-materiel.mjs';

const SLUG = 'logiciel-inventaire-algerie-2027-application-de-comptage-zones-equipes-ecarts-stock-et-materiel';
const FIGURES = ['facade', 'douze', 'second', 'photo', 'materiel'];
const DATE = '2026-12-24';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  stockList: '/logiciels-gestion-de-stock-algerie/',
  surMesure: '/developpement-logiciel-sur-mesure-algerie/',
  mobiles: '/entreprises-developpement-application-mobile-algerie/',
  info: '/entreprises-informatiques-algerie/',
  erpList: '/logiciels-erp-algerie/',
  gmaoList: '/logiciels-gmao-algerie/',
  superetteList: '/logiciels-superette-algerie/',
  stock: '/blog/stock-faux-dans-l-application-algerie-2027-journal-de-mouvements-reservations-inventaire-tournant-multi-depots-hors-ligne-ce-qu-on-construit/',
  rfid: '/blog/logiciel-rfid-algerie-2027-inventaire-tracabilite-etiquettes-lecteurs-rfid-ou-code-barre/',
  entrepot: '/blog/comment-organiser-un-entrepot-de-stockage-algerie-2027-adressage-classement-abc-chemin-de-preparation-erreurs-de-preparation-logiciel-wms/',
  parc: '/blog/comment-gerer-un-parc-informatique-entreprise-algerie-2027-inventaire-des-postes-qui-a-quoi-licences-mises-a-jour-arrivee-depart-renouvellement/',
  excel: '/blog/transformer-un-fichier-excel-en-application-algerie-2027-couleurs-formules-macros-web-android/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  api: '/blog/integrer-logiciel-existant-api-algerie-2027-comptabilite-erp-caisse-webhooks-exports-sans-api/',
  imprimer: '/blog/imprimer-factures-tickets-etiquettes-depuis-votre-application-algerie-2027-pdf-bilingue-imprimante-thermique-numerotation/',
  bijou: '/blog/logiciel-bijouterie-algerie-2027-prix-au-gramme-du-jour-etiquette-par-piece-reprise-de-vieil-or-reparations-acomptes-inventaire-au-poids/',
  biblio: '/blog/logiciel-gestion-bibliotheque-algerie-2027-catalogue-prets-retours-inventaire-ecole-universite/',
  android: '/blog/creer-une-application-android-algerie-2027-telephones-modestes-batterie-permissions-apk-google-play/',
  location: '/blog/logiciel-location-de-materiel-engins-algerie-2027-planning-de-disponibilite-etat-des-lieux-photo-compteur-d-heures-facturation-taux-utilisation/',
  quinca: '/blog/logiciel-quincaillerie-materiaux-de-construction-algerie-2027-caisse-stock-unites-multiples-credit-artisans-marchandise-payee-non-enlevee/',
  pharma: '/blog/logiciel-pharmacie-gestion-stock-algerie-2026/',
  arabe: '/blog/application-en-arabe-et-en-francais-algerie-2027-droite-a-gauche-chiffres-dates-polices-traductions-darija-ce-qu-on-construit/',
  roles: '/blog/roles-droits-journal-d-audit-application-algerie-2027-qui-voit-quoi-qui-modifie-quoi-qui-a-change-ce-prix-acces-par-agence-approbations/',
  cahier: '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/',
  // official pages, read on 24 December 2026
  gs1: 'https://documents.gs1us.org/adobe/assets/deliver/urn:aaid:aem:3b583151-bc32-4223-a190-5bb1ae565b0e/Guideline-An-Introduction-to-the-Global-Trade-Item-Number-GTIN.pdf',
  erpnext: 'https://docs.frappe.io/erpnext/user/manual/en/stock-reconciliation',
  odoo: 'https://www.odoo.com/documentation/18.0/applications/inventory_and_mrp/inventory/warehouses_storage/inventory_management/count_products.html',
  mlkit: 'https://developers.google.com/ml-kit/vision/barcode-scanning',
  visionkit: 'https://developer.apple.com/documentation/visionkit/datascannerviewcontroller',
  datawedge: 'https://techdocs.zebra.com/datawedge/latest/guide/output/intent/',
  gsheets: 'https://support.google.com/a/users/answer/13309904?hl=en',
  snipe: 'https://snipe-it.readme.io/docs/overview',
};

const CONTENT = {
  fr: {
    kind: 'Inventaire · Zones, équipes, écarts, stock, matériel · Algérie · 2027',
    title: 'Logiciel d’inventaire en Algérie (2027) : zones, équipes de comptage, écarts, stock et matériel, pour un total que l’on peut croire',
    dek: 'Un logiciel d’inventaire sert un seul jour : celui où l’on ferme pour compter. Il ne dit pas combien il devrait y avoir. Il dit combien il y a, qui a compté, et pourquoi on peut le croire. Voici comment, avec un dépôt de matériel électrique, 24 rayons et un camion qui arrive au mauvais moment.',
    publishedAt: 'Décembre 2026', readTime: '24 min de lecture', author: 'Symloop', about: ['Logiciel d’inventaire', 'Application inventaire', 'Inventaire physique des stocks', 'Inventaire du matériel', 'Comptage à l’aveugle', 'Écarts d’inventaire', 'Inventaire par code-barres', 'Inventaire Excel', 'Logiciel d’inventaire gratuit', 'Logiciel d’inventaire en Algérie'],
    intro: [
      `**Un logiciel d’inventaire répond à une question que votre logiciel de stock ne pose jamais : combien y en a-t-il vraiment, qui l’a compté, et peut-on le croire ?** Le logiciel de stock, lui, calcule chaque jour combien il devrait y en avoir. Ce n’est pas le même travail.`,
      `Vous êtes peut-être le patron ou le responsable qui ferme un dépôt une journée entière et repart avec un chiffre auquel personne ne croit. Ou l’administrateur d’une école, d’une clinique, d’un bureau, à qui l’on demande quel matériel existe, où il est et chez qui. Ou le responsable informatique qui doit relier ce comptage au logiciel déjà en place. Cette page parle à tous les trois.`,
      `**Ce que cette page ne fait pas.** Elle ne donne ni prix, ni délai, ni valeur de stock, ni conseil comptable. Si vous vous demandez si l’inventaire est obligatoire pour vous, et à quelle date, la bonne personne est votre comptable. Ici, on parle de la façon de compter. Le grossiste, l’école et tous leurs nombres sont un exemple construit. Les pages officielles citées ont été lues en décembre 2026.`,
    ],
    sections: [
      { heading: 'Dix-neuf heures, rideau baissé : il manque 132 pièces', body: [
        `Voici une scène construite pour l’exemple. Un grossiste en matériel électrique baisse le rideau un jeudi. Des tourets de câble, des disjoncteurs, des prises, des lampes. Quatre allées de six rayons : 4 × 6 = 24. Des équipes de deux, des feuilles, des stylos, un thermos de café.`,
        `Le logiciel de stock attend 2 400 pièces. Le soir, on additionne les feuilles : 2 268. Il en manque 2 400 − 2 268 = 132.`,
        `Le patron demande : « Où ? » Silence. Quelqu’un dit que l’allée D était peut-être pour l’autre équipe. Un autre se souvient d’un camion. Une feuille porte le nombre 12, sans rien à côté. Il est tard. On écrit « écart d’inventaire », on corrige le total, et l’on rentre.`,
        `**Le lendemain, le stock est faux d’une nouvelle façon.** On a perdu une journée de vente pour remplacer un doute par un autre. Le problème n’est pas que les gens comptent mal. Le problème est qu’un total ne se souvient de rien.`,
      ] },
      { heading: 'Logiciel d’inventaire : la définition la plus simple', body: [
        `**Une application d’inventaire organise un comptage et en garde la preuve : quel endroit, quel article, quelle quantité, quelle unité, par qui, à quelle heure.** Ensuite, elle compare avec ce qui était attendu, et elle fait signer les différences.`,
        `On mélange souvent trois outils. Voici comment les séparer.`,
      ], list: [
        `**Le logiciel de stock** enregistre les entrées et les sorties. Il répond à : combien devrait-il y en avoir ? S’il se trompe tous les jours, commencez par lui, avec [le journal des mouvements](${L.stock}).`,
        `**Le logiciel d’inventaire** pilote le jour du comptage. Il répond à : combien y en a-t-il ? Il peut être une fonction du premier, ou une application à part.`,
        `**L’inventaire du matériel** ne compte pas des quantités. Il vérifie une présence : cet ordinateur précis est-il là, et chez qui ? Nous y venons dans la seconde moitié.`,
      ], after: [
        `Un inventaire physique des stocks reste un travail de jambes et d’yeux. Aucun logiciel ne compte à votre place. Il empêche seulement que le travail se perde entre le rayon et le total.`,
      ] },
      { heading: 'Les cinq blessures cachées dans un seul total', body: [
        `Revenons aux 132 pièces. Comme nous avons construit l’exemple, nous pouvons l’ouvrir. Voici ce qui s’est passé dans la journée.`,
      ], preOrdered: [
        `**L’allée A a été comptée deux fois.** Elle est près de la porte, deux équipes sont passées. Le total gagne 360 pièces.`,
        `**L’allée D n’a été comptée par personne.** Chacun croyait que c’était l’autre. Le total perd 480 pièces.`,
        `**Une feuille dit « 12 ».** C’étaient 12 cartons de 10 disjoncteurs, donc 120 pièces. Le total perd 120 − 12 = 108.`,
        `**Un camion est arrivé à 11 h 10.** 96 lampes ont été rangées, puis comptées, alors que le stock attendu datait du matin. Le total gagne 96.`,
        `**Un compteur a vu le nombre attendu, 40, et l’a recopié.** Il y avait 28 prises sur l’étagère. Le total ne bouge pas, et 40 − 28 = 12 pièces manquent sans que personne ne le sache.`,
      ], after: [
        `Faites le calcul : 2 400 + 360 − 480 − 108 + 96 = 2 268. Tout y est. Et maintenant, le plus gênant. **Il ne manque pas 132 pièces. Il en manque 12, et elles sont sur la seule ligne qui avait l’air parfaite.**`,
        `Chaque blessure a son remède, et chaque remède est une chose précise que l’application fait. Des zones avec un état. Une unité demandée avec l’emballage. Une heure de coupure. Un nombre attendu que l’on ne montre pas. Un second comptage, là où il sert. Prenons-les dans l’ordre de la journée.`,
      ] },
      { heading: 'La veille compte autant que le jour', body: [
        `Faire un inventaire de stock commence la veille, avec un balai. Ce qui est mal rangé sera mal compté, sur du papier comme sur un téléphone.`,
      ], preOrdered: [
        `**Rangez.** Un article à un seul endroit, si possible. Les cartons ouverts devant. Les retours et la casse dans un coin nommé, pas « par là ».`,
        `**Étiquetez ce qui n’a pas de code.** Une étiquette interne avec un numéro suffit. Le jour du comptage, il sera trop tard.`,
        `**Figez la liste des articles.** On ne crée pas une référence, on ne renomme rien, on ne fusionne rien ce jour-là.`,
        `**Découpez le lieu en zones.** Une zone, c’est ce qu’une équipe finit sans pause : un rayon, une armoire, une palette. Collez son nom dessus, en grand, avec un code à scanner.`,
        `**Formez les équipes,** et faites-leur compter un même rayon pour s’entraîner. Les questions arriveront ce soir-là, pas le lendemain à neuf heures.`,
        `**Dites ce que l’on ne compte pas :** le matériel prêté par un fournisseur, la commande déjà payée par un client, le carton destiné au rebut.`,
        `**N’imprimez rien, ou presque.** Un plan des zones à l’entrée. Une feuille de secours par équipe, au cas où un téléphone tombe.`,
      ], after: [
        `Si vos étagères n’ont pas encore d’adresse, faites cela d’abord. La méthode est dans [organiser un entrepôt de stockage](${L.entrepot}). Pour le format et l’impression des étiquettes, voyez [imprimer depuis votre application](${L.imprimer}).`,
      ] },
      { heading: 'Des zones qui ont un état, au lieu de gens qui ont un doute', body: [
        `« Tout le monde commence à la porte » a l’air efficace. En pratique, les premières allées sont comptées avec énergie, parfois deux fois. Le fond du dépôt est compté par la rumeur.`,
        `**Choisissez une façon de partager le dépôt, et regardez les fenêtres.** Une fenêtre éclairée est un rayon compté.`,
      ], visual: 'facade', after: [
        `Avec le départ à la porte, 12 rayons sont comptés une fois, 6 deux fois et 6 jamais. Rien que cette erreur donne 2 400 + 360 − 480 = 2 280.`,
        `Regardez surtout les feuilles par étagère. Deux rayons comptés deux fois, trois oubliés, et un total de 2 400, exactement celui que l’on attendait : 270 pièces en trop, 270 en moins. **Un total juste ne prouve pas un comptage juste.** Dans ce cas, 2 + 3 = 5 rayons sont faux, et tout le monde rentre content.`,
        `Avec des zones, chaque rayon porte un état, et un seul.`,
      ], ordered: [
        `**À faire.** Personne n’y est encore.`,
        `**En cours.** Une équipe l’a pris, son nom est dessus. Une autre équipe qui scanne la zone lit : « déjà en cours, par Samir et Lina ».`,
        `**Compté.** L’équipe a scanné l’étiquette de fin. Le rayon vide se déclare aussi, d’un bouton : « rien ici ». Une zone vide et une zone oubliée ne se ressemblent plus.`,
        `**À recompter.** Quelque chose cloche, et l’application dit quoi.`,
        `**Fermé.** Plus personne n’y écrit sans une raison et un nom.`,
      ] },
      { heading: 'L’écran de comptage : peu de choses, dans le bon ordre', body: [
        `Le compteur est debout, une main sur un carton, la lumière est mauvaise. Son écran doit tenir en six gestes.`,
      ], preOrdered: [
        `**Scanner la zone.** L’application sait où il est. Il ne tape pas « rayon B1 ».`,
        `**Scanner l’article.** Le nom et la photo apparaissent. Si la photo ne ressemble pas à l’objet dans sa main, il s’arrête.`,
        `**Choisir l’unité.** Carton, pièce, mètre, kilo. Jamais sous-entendue.`,
        `**Entrer la quantité,** avec de gros chiffres. Un clavier qui accepte « 6 × 4 » évite un calcul de tête par rayon.`,
        `**Dire « je ne suis pas sûr ».** Un vrai bouton, sans honte. Il envoie la ligne au second comptage au lieu de l’enterrer.`,
        `**Prendre une photo** quand l’étiquette est illisible, le carton abîmé, l’article inconnu.`,
      ], after: [
        `Et une septième chose, invisible : chaque ligne garde le compteur, le téléphone et l’heure. **Une correction ajoute une ligne, elle n’efface pas l’ancienne.**`,
        `L’écran doit parler la langue de celui qui compte. Une interface en arabe, une autre en français, sur les mêmes données et le même jour, c’est normal en Algérie. Les pièges du sens de lecture, des chiffres et des noms de produits sont dans [une application en arabe et en français](${L.arabe}).`,
      ] },
      { heading: '« 12 » : cartons, pièces, ou carton ouvert ?', body: [
        `C’est la blessure la plus banale. Le compteur sait très bien ce qu’il a vu. La feuille, elle, n’a gardé que le nombre.`,
        `**Changez ce que « 12 » voulait dire.** La référence est toujours la même : un disjoncteur vendu par cartons de 10.`,
      ], visual: 'douze', after: [
        `Douze cartons fermés font 12 × 10 = 120 pièces. Onze cartons pleins et un carton ouvert où il en reste 4 : 11 × 10 + 4 = 114. Neuf cartons et trois pièces en vrac : 9 × 10 + 3 = 93. Et parfois 12 veut vraiment dire 12. **Quatre vérités, une seule écriture.**`,
        `L’application demande donc deux nombres, pas un : combien de cartons, combien de pièces. Le carton ouvert compte toujours en pièces. C’est elle qui multiplie.`,
        `Le code-barres peut aider, s’il est bien fait. Dans le système GS1, [chaque niveau d’emballage a son propre numéro GTIN : l’unité, le lot de quatre et le carton n’ont pas le même](${L.gs1}). Scanner le carton dit alors « carton ». Mais tous vos fournisseurs ne le font pas, et un carton porte parfois le code de la pièce. **Vérifiez avec dix articles réels avant d’y croire.** Pour les commerces où chaque article a plusieurs unités de vente, voyez [le logiciel de quincaillerie](${L.quinca}).`,
      ] },
      { heading: 'Le câble au mètre, les vis au poids', body: [
        `Tout ne se compte pas sur les doigts. Personne ne déroule un touret de câble pour l’inventaire. Personne ne compte des vis.`,
      ], list: [
        `**Le câble.** On inscrit la longueur restante sur le touret à chaque coupe. Le jour du comptage, on lit ce nombre et on le note comme « lu », pas comme « mesuré ». Un touret sans marque part au second comptage.`,
        `**Les vis et les petites pièces.** On pèse. Exemple construit : le bac pèse 1 240 g, le bac vide 40 g. 1 240 − 40 = 1 200 g. Cent vis pèsent 240 g. 1 200 ÷ 240 = 5, et 5 × 100 = 500 vis. L’application garde les trois poids, pas seulement le 500.`,
        `**Les paquets entamés.** Une règle, la même pour tous : on compte ce qui reste, ou l’on marque « entamé ». L’important est qu’elle soit écrite avant.`,
      ], after: [
        `Une quantité pesée ou lue sur une étiquette n’a pas la force d’une quantité comptée. **L’application écrit comment le nombre a été obtenu,** et le responsable sait où regarder. Pour les métiers où le poids est tout, comme les bijoux, l’inventaire au poids est traité dans [le logiciel de bijouterie](${L.bijou}).`,
      ] },
      { heading: 'Sans code-barres, ou avec le même code que le voisin', body: [
        `Deux surprises attendent toujours au fond d’un dépôt.`,
        `**L’article sans code.** On lui colle une étiquette interne, avec un numéro à vous. Ce numéro ne doit pas ressembler à un code de fabricant : un préfixe clair, « INT-0382 » par exemple, évite toute confusion. Si la pièce est trop petite, l’étiquette va sur le bac ou sur l’étagère.`,
        `**Le code partagé.** Deux produits, un seul code. La prise blanche et la prise ivoire, parce que le fournisseur n’a pas changé son étiquette. Le lecteur bipe, tout paraît normal, et l’application choisit en silence. C’est la pire des réponses.`,
      ], list: [
        `**Un code qui mène à deux articles pose une question,** avec deux photos. Le compteur choisit.`,
        `**Un code inconnu ne bloque pas.** On prend une photo, une quantité, un lieu, et l’on continue. Quelqu’un tranchera au bureau.`,
        `**Personne ne crée un article depuis l’allée.** On crée un « à identifier ». Sinon, vous finirez la journée avec trois fiches pour la même ampoule.`,
      ] },
      { heading: 'Le comptage à l’aveugle : pourquoi l’on cache le nombre attendu', body: [
        `Imaginez : l’écran affiche « attendu : 40 ». Il est dix-sept heures. L’étagère a l’air pleine. Vous écrivez 40. Tout le monde le ferait, et ce n’est pas de la malhonnêteté. C’est de la fatigue, avec une réponse déjà écrite sous les yeux.`,
        `**Le comptage à l’aveugle consiste à ne pas montrer ce nombre au compteur.** L’écran dit : « Prise encastrée blanche, combien ? » Rien de plus. S’il tape 28, l’application ne crie pas « erreur ! ». Elle dit merci, et elle garde l’écart pour quelqu’un d’autre.`,
        `Attention à la petite fuite. Si l’application demande « êtes-vous sûr ? » seulement quand le nombre est différent, le compteur comprend vite le jeu. **Demandez une confirmation au hasard, ou jamais.**`,
        `Des logiciels connus ont déjà une partie de cette idée. Dans ERPNext par exemple, le mode scan de la réconciliation de stock [ne récupère pas la quantité existante et ajoute les articles scannés un par un](${L.erpnext}). Posez la question à votre éditeur : « Le compteur voit-il le stock théorique ? Peut-on le cacher ? »`,
        `Le responsable, lui, voit tout. Il lui faut les deux nombres pour décider. C’est une question de rôle, pas de secret.`,
      ] },
      { heading: 'Le second comptage : où, et par qui', body: [
        `Tout recompter fatigue tout le monde. Ne rien recompter laisse passer les erreurs. On choisit donc, avec des règles écrites avant la journée.`,
        `**Cochez vos règles dans la figure.** C’est le même dépôt, avec 6 erreurs que nous avons placées nous-mêmes.`,
      ], list: [
        `**Un grand écart** entre ce qui est compté et ce qui est attendu.`,
        `**Un article important,** celui dont l’absence arrête un client ou un chantier.`,
        `**Un article qui se trompe souvent :** deux modèles jumeaux, des petites pièces, un emballage trompeur.`,
        `**Un compteur nouveau.** Ce n’est pas un reproche. C’est sa première fois.`,
      ], visual: 'second', after: [
        `Avec un grand écart et un article important, on trouve 4 erreurs sur 6 en recomptant 8 rayons sur 24.`,
        `Ajoutez « se trompe souvent » : 10 rayons, 5 erreurs. Ajoutez « nouveau compteur » : 13 rayons, et toujours 5 erreurs. Ce jour-là, le nouveau n’a fait aucune faute de plus. Cela arrive, et la règle reste bonne.`,
        `**Une erreur passe à travers les quatre règles, en C6.** Un petit écart, sur un article ordinaire, compté par quelqu’un d’habitué. Aucun système honnête ne vous promettra de tout trouver. Certains ajoutent un ou deux rayons tirés au sort, et c’est une bonne habitude.`,
        `Trois principes rendent ce second passage utile.`,
      ], ordered: [
        `**Une autre équipe.** La même personne refait la même erreur, avec plus d’assurance.`,
        `**Elle ne connaît pas le premier nombre.** Sinon, ce n’est pas un comptage, c’est une approbation.`,
        `**Si les deux ne sont pas d’accord, une troisième personne va voir.** Elle ne fait pas la moyenne. Entre 40 et 28, la vérité n’est pas 34.`,
      ] },
      { heading: 'Le camion de 11 h : faut-il fermer le portail ?', body: [
        `Vous avez prévenu tout le monde. Le camion arrive quand même. Le chauffeur a encore quatre livraisons, il ne reviendra pas demain. Que faire ?`,
        `**On prend une photo du stock théorique, à une heure écrite.** On appelle cela la coupure. Tout ce qui a bougé avant est dans la photo. Tout ce qui bouge après va dans un panier à part, avec son heure. Et l’on commence à compter après la photo, jamais avant.`,
        `**Déplacez l’heure de la photo.** Une seule lampe, six mouvements, un rayon compté à 16 h.`,
      ], visual: 'photo', after: [
        `Photo à 8 h : 108 − 30 − 18 = 60 lampes attendues. À 16 h, on en compte 156. Sans coupure, voici 156 − 60 = 96 lampes « en trop », et une soirée perdue à les expliquer. Avec le panier, tout se tient : 60 + 96 = 156.`,
        `Remarquez le hasard cruel. Le panier contient un retour de 20, le camion de 96, et deux sorties de 12 et de 8 : 20 + 96 − 12 − 8 = 96. Le résultat ressemble au camion, mais il y avait quatre mouvements.`,
        `Prendre la photo plus tard vide le panier, c’est vrai. À 15 h, il ne reste rien dedans. Mais les équipes, là depuis 8 h, ont attendu 15 − 8 = 7 heures. **Une heure de coupure bien écrite vaut mieux qu’un portail fermé.**`,
        `Pour le camion lui-même, deux solutions, dans cet ordre.`,
      ], ordered: [
        `**Le quai d’attente.** La marchandise reste dans une zone « arrivée après la coupure », avec un ruban et une affiche. Personne ne la compte, personne ne la range.`,
        `**Le mouvement daté.** S’il faut vraiment ranger ou vendre, on l’écrit tout de suite avec son heure, et l’application compare avec l’heure à laquelle le rayon a été compté.`,
      ] },
      { heading: 'Les écarts : cinq causes, à chercher dans cet ordre', body: [
        `Le comptage est fini. Il reste une liste de différences. C’est ici que les inventaires deviennent des procès, et c’est dommage, car la plupart des écarts ont une explication ennuyeuse.`,
        `**Cherchez du plus fréquent au plus rare, et du plus facile au plus long.**`,
      ], preOrdered: [
        `**La mauvaise unité.** L’écart ressemble-t-il à un multiple du carton ? 108 pour des cartons de 10, cela fait penser à 12 cartons écrits comme 12 pièces.`,
        `**Le mauvais endroit.** Il en manque dans un rayon, il y en a en trop dans un autre. Regardez les deux ensemble.`,
        `**Le mouvement oublié.** Une livraison reçue et jamais saisie, un retour posé là, une sortie urgente du mardi.`,
        `**La référence confondue.** Quinze prises blanches en moins, quinze prises ivoire en plus. 15 − 15 = 0. Rien n’a disparu, on a échangé les noms.`,
        `**Ce qui manque vraiment.** On n’arrive ici qu’après les quatre autres.`,
      ], after: [
        `Dans l’exemple, l’inventaire refait avec l’application laisse 6 lignes d’écart. Cinq trouvent leur cause dans cette liste. 6 − 5 = 1. Il reste les prises : 40 attendues, 28 trouvées par chacune des deux équipes, 40 − 28 = 12 pièces absentes. **La seule vraie question de la journée apparaît enfin, seule, sur une ligne.**`,
        `Et l’on ne met pas de nom à côté. L’application montre qui a compté, parce qu’il faut pouvoir demander. Elle ne dit pas qui a pris. **Un écart est une question posée à un rayon, pas à une personne.**`,
      ] },
      { heading: 'Fermer l’inventaire : une signature, puis une écriture', body: [
        `Un inventaire n’est pas terminé quand on a fini de compter. Il est terminé quand quelqu’un a dit oui, ligne par ligne.`,
      ], preOrdered: [
        `**Chaque écart reçoit une cause et une décision :** corriger, attendre, chercher encore, recompter demain.`,
        `**Une personne approuve,** et ce n’est pas celle qui a compté. Au-dessus d’un seuil que vous fixez, une deuxième personne confirme.`,
        `**Alors seulement, on écrit dans le logiciel de stock.** Une ligne par écart approuvé, avec le numéro de l’inventaire. Pas un nouveau total qui écrase l’ancien.`,
        `**L’inventaire se verrouille.** Si une erreur apparaît plus tard, on ajoute une correction datée. On ne retouche pas.`,
      ], after: [
        `Cette séparation existe déjà dans de bons logiciels. Odoo par exemple montre [la quantité enregistrée, la quantité comptée et la différence ; le comptage est d’abord noté, puis appliqué par une action à part](${L.odoo}).`,
        `**Pensez à celui qui ouvrira le dossier dans un an.** Il doit pouvoir lire, sans vous appeler : l’heure de la photo, la liste des zones et leur équipe, les deux comptages quand il y en a eu deux, la cause écrite avec des mots, le nom de celui qui a approuvé, et les photos. Un PDF et un export font l’affaire. « Écart divers » n’est pas une cause.`,
      ] },
      { heading: 'Compter sans baisser le rideau', body: [
        `Fermer une journée pèse sur les ventes, et sur l’humeur. Avec des zones, rien ne vous oblige à tout compter le même jour.`,
        `**L’inventaire tournant prend une zone à la fois.** Dans l’exemple, 6 rayons par semaine : 24 ÷ 6 = 4. Chaque rayon revient donc toutes les quatre semaines. On compte tôt le matin, avant la première commande, avec une photo du stock pour ce rayon-là seulement.`,
        `L’avantage n’est pas seulement de rester ouvert. Un écart trouvé trois semaines après l’erreur se raconte encore. Un écart trouvé onze mois après, non.`,
        `Le choix des rayons à compter plus souvent et le lien avec les mouvements de chaque jour sont expliqués dans [le stock faux dans l’application](${L.stock}). Et si un comptage annuel vous est demandé, voyez avec votre comptable ce qu’il attend de vous.`,
      ] },
      { heading: 'Inventaire du matériel : une présence, pas une quantité', body: [
        `Changeons de lieu. Une école, une clinique, un siège, un chantier. La question n’est plus « combien de disjoncteurs ? ». Elle est : **« Cet ordinateur-là, celui de la salle 4, est-il encore dans la salle 4 ? »**`,
        `On l’appelle parfois l’inventaire physique des immobilisations. Cette page n’en garde que le comptage. Et ici, « 12 ordinateurs » ne veut rien dire. Chaque objet est unique, avec son propre numéro. On vérifie sa présence, et il n’existe que quatre réponses.`,
        `**Choisissez une réponse.** Une école, exemple construit : quatre pièces, 20 objets sur la liste.`,
      ], visual: 'materiel', after: [
        `14 objets sont à leur place, 3 sont ailleurs, 3 n’ont pas été trouvés : 14 + 3 + 3 = 20, la liste est complète. Et l’on a vu 14 + 3 + 2 = 19 objets, car 2 étaient là sans que personne ne les connaisse.`,
        `Regardez ce que donnerait un simple total : 19 vus, 20 attendus. « Il en manque un. » **En réalité, il y a 3 objets à chercher, 3 à remettre sur le bon plan et 2 à identifier.** 3 + 3 + 2 = 8 petites tâches, au lieu d’un reproche.`,
      ] },
      { heading: 'Une étiquette, un lieu, une personne, un état', body: [
        `La fiche d’un objet tient sur un écran de téléphone. Ne lui ajoutez pas vingt champs que personne ne remplira.`,
      ], list: [
        `**Une étiquette par objet,** collée au même endroit pour chaque type. Sous l’écran, derrière la chaise. On ne la cherche pas.`,
        `**Le lieu :** bâtiment, étage, pièce. Une étiquette sur la porte de la pièce, pour scanner le lieu avant les objets.`,
        `**Le détenteur.** Une personne, ou un responsable de salle. Un objet « à tout le monde » n’est à personne.`,
        `**L’état,** en trois ou quatre mots choisis d’avance : bon, à réparer, hors d’usage. Avec une photo quand il change.`,
        `**Le numéro de série,** lu une fois, le jour de la pose. Il sauvera la fiche si l’étiquette s’arrache.`,
        `**L’histoire :** qui l’a eu, quand il a changé de pièce, quand il a été vu pour la dernière fois.`,
      ], after: [
        `Pour l’objet non trouvé, l’ordre est toujours le même : le dernier lieu, le dernier détenteur, l’atelier de réparation, puis une décision à une date fixée. **« Non trouvé » n’est pas « volé ».** C’est un état d’attente.`,
        `Un logiciel d’inventaire informatique va plus loin, avec les licences, les mises à jour et le départ d’un salarié : voyez [comment gérer un parc informatique](${L.parc}). Pour les livres d’une école, voyez [la gestion de bibliothèque](${L.biblio}). Pour des perceuses et des engins qui sortent et reviennent, voyez [la location de matériel](${L.location}).`,
      ] },
      { heading: 'Téléphone ou terminal à gâchette ?', body: [
        `Une application d’inventaire par code-barres marche très bien sur un téléphone ordinaire. Commencez par là.`,
        `L’appareil photo lit les codes courants, même de travers. L’outil de Google pour Android et iPhone, par exemple, [travaille sur l’appareil, sans connexion, et lit les codes linéaires et les QR](${L.mlkit}). Apple propose le sien, qui [cherche du texte et des codes dans l’image en direct](${L.visionkit}).`,
      ], list: [
        `**Le téléphone suffit** pour du matériel, une boutique, une réserve de taille moyenne, un inventaire tournant. Il prend aussi les photos.`,
        `**Le terminal à gâchette devient utile** quand on scanne des heures d’affilée, avec des gants, en hauteur, dans une allée sombre, ou quand les codes sont petits et abîmés.`,
        `**Entre les deux :** un petit lecteur Bluetooth au doigt ou en main, relié au téléphone.`,
      ], after: [
        `Le bon test est simple. Prenez vos vingt étiquettes les plus laides et scannez-les au fond de l’allée la plus sombre. Pas sur le bureau du vendeur.`,
        `Côté logiciel, une même application Android peut servir aux deux. Sur les terminaux Zebra, un service nommé DataWedge peut [envoyer ce qui est lu à l’application ouverte à l’écran](${L.datawedge}). Demandez donc que l’application accepte la caméra et la gâchette dès le début. Pour les téléphones modestes, la batterie et l’installation, voyez [créer une application Android](${L.android}). Et si vous rêvez de compter sans viser chaque article, lisez d’abord [quand le RFID vaut la peine](${L.rfid}).`,
      ] },
      { heading: 'Au fond de l’allée, il n’y a pas de réseau', body: [
        `Du métal, des murs épais, un sous-sol. Le wifi s’arrête souvent là où les cartons commencent. Une application qui tourne en rond au rayon D4 sera remplacée par une feuille avant midi.`,
      ], list: [
        `**La liste des articles descend le matin** dans chaque téléphone, avec les photos utiles.`,
        `**Chaque ligne s’écrit d’abord dans le téléphone,** puis part quand le réseau revient. Le compteur voit combien de lignes attendent.`,
        `**Une ligne envoyée deux fois compte une fois.** Chacune a son numéro.`,
        `**Deux équipes hors ligne peuvent prendre la même zone.** L’application ne peut pas l’empêcher. Elle doit le voir au retour du réseau, garder les deux comptages, et demander.`,
        `**On ne ferme pas la journée** tant qu’un téléphone n’a pas tout rendu.`,
      ], after: [
        `Le test : mode avion, trois zones comptées, on rallume. Trois zones doivent arriver, avec leurs vraies heures. Le mécanisme est décrit dans [l’application hors ligne](${L.horsligne}).`,
      ] },
      { heading: 'Inventaire sur Excel : jusqu’où une feuille suffit', body: [
        `Disons-le franchement : un inventaire Excel est parfois la bonne réponse. Une boutique, une personne ou deux, quelques centaines de références, un seul endroit. Une feuille bien faite, et vous avez fini ce soir.`,
        `Voici la feuille que nous conseillons, sans rien vendre.`,
      ], preOrdered: [
        `**Une ligne par comptage,** pas une case par article que l’on écrase.`,
        `**Huit colonnes :** heure, zone, code, article, cartons, pièces, compté par, remarque.`,
        `**Une colonne calculée** pour le total en pièces. Personne ne multiplie de tête.`,
        `**Le stock attendu dans un autre onglet,** que les compteurs n’ouvrent pas.`,
        `**Une liste des zones** avec leur état, tenue par une seule personne.`,
      ], after: [
        `Google Sheets permet de compter à plusieurs : [jusqu’à 100 personnes peuvent travailler sur un même fichier en même temps](${L.gsheets}). C’est largement assez. La limite est ailleurs.`,
        `**La feuille ne suffit plus** quand il y a plusieurs équipes, des allées sans réseau, des codes à scanner, deux dépôts, un second comptage, ou quelqu’un qui trie une colonne et pas les autres. Si votre fichier fait déjà presque tout le travail, il est votre cahier des charges : voyez [transformer un fichier Excel en application](${L.excel}).`,
      ] },
      { heading: 'Logiciel d’inventaire gratuit ou open source : ce qu’il fait bien', body: [
        `Il en existe, et de bons. Un logiciel d’inventaire open source se télécharge, s’essaie, et montre comment d’autres ont résolu le problème.`,
      ], list: [
        `**Pour le matériel,** Snipe-IT demande [une étiquette unique par objet et propose un contrôle où l’on scanne les étiquettes à la suite](${L.snipe}).`,
        `**Pour le stock,** des systèmes comme ERPNext ou Odoo ont une fonction de comptage, dont nous avons parlé plus haut. Vérifiez ce qui est compris dans la version que vous prenez.`,
        `**Les applications gratuites pour téléphone** scannent et exportent une liste. Pour un petit magasin, cela peut suffire.`,
      ], after: [
        `Avant de choisir, passez une heure avec un vrai rayon, et posez ces questions.`,
      ], ordered: [
        `**« Compte-t-il sans réseau, et que se passe-t-il au retour ? »**`,
        `**« L’écran existe-t-il en arabe, et les noms d’articles aussi ? »**`,
        `**« Peut-on cacher la quantité attendue ? »**`,
        `**« Deux équipes peuvent-elles compter le même rayon sans s’écraser ? »**`,
        `**« Carton et pièce : deux cases, ou une seule ? »**`,
        `**« Puis-je sortir toutes les lignes, avec l’heure et le nom, dans un fichier ? »** Si l’export n’a que le total, votre preuve reste chez eux.`,
        `**« Qui l’installe, le sauvegarde et le met à jour ? »** Gratuit à télécharger ne veut pas dire sans travail.`,
      ] },
      { heading: 'Relier le comptage à votre logiciel de stock ou à votre ERP', body: [
        `Ce passage est pour le responsable informatique. Bonne nouvelle : le lien est étroit. L’application d’inventaire n’a besoin que de deux portes.`,
      ], preOrdered: [
        `**Elle lit, une fois, au moment de la photo :** les articles, leurs codes, leurs unités, leurs emballages, les emplacements, et le stock théorique avec son heure.`,
        `**Elle lit ensuite les mouvements** qui ont suivi, pour remplir le panier.`,
        `**Elle écrit à la fin,** et seulement les écarts approuvés. Une ligne par article et par lieu, avec le numéro de l’inventaire.`,
        `**Un écart envoyé deux fois n’est appliqué qu’une fois.** Votre logiciel reconnaît le numéro.`,
        `**Ce qu’il refuse reste visible,** avec la raison : article supprimé, lieu inconnu, période fermée.`,
      ], after: [
        `**N’envoyez jamais les comptages bruts dans le stock.** Une équipe qui corrige trois fois une ligne créerait trois mouvements. Envoyez le résultat signé, rien d’autre.`,
        `Pas d’API ? Un fichier à l’aller, un fichier au retour, et un contrôle du nombre de lignes. Les chemins possibles sont dans [intégrer un logiciel existant](${L.api}). Si vous changez de système en même temps, faites l’inventaire d’abord. Et si vous le cherchez encore, voici [les logiciels de gestion de stock](${L.stockList}) et [les ERP](${L.erpList}) présents en Algérie.`,
      ] },
      { heading: 'Qui peut faire quoi, ce jour-là', body: [
        `Quatre rôles suffisent presque toujours.`,
      ], list: [
        `**Le compteur** voit sa zone, saisit, corrige ses lignes tant que la zone est ouverte. Il ne voit pas le stock attendu.`,
        `**Le chef de salle** distribue les zones, voit les états, envoie au second comptage. Il ne change aucun nombre.`,
        `**Celui qui décide** compare, écrit la cause, tranche les désaccords.`,
        `**Celui qui approuve** ferme l’inventaire et autorise l’écriture dans le stock. Ce n’est pas le même que le précédent, si vous êtes assez nombreux.`,
      ], after: [
        `Dans une petite équipe, une personne tient deux rôles. Ce n’est pas grave, à condition que ce soit écrit. **La seule combinaison à éviter : compter et approuver la même ligne.** Pour aller plus loin, voyez [rôles, droits et journal d’audit](${L.roles}).`,
      ] },
      { heading: 'L’IA : elle propose, elle ne compte pas', body: [
        `On vous montrera peut-être une vidéo où une caméra compte une étagère entière. Demandez ce qu’il y a derrière la première rangée.`,
        `Il y a pourtant trois endroits où l’IA aide vraiment.`,
      ], list: [
        `**Lire une vieille étiquette.** Une photo, un texte à moitié effacé, et trois articles proposés. Le compteur choisit.`,
        `**Proposer une cause.** « Cet écart est un multiple du carton. » « Il y a le même nombre en trop dans le rayon voisin. » Une piste, avec ses raisons.`,
        `**Choisir quoi recompter,** quand il y a plusieurs inventaires derrière vous et des erreurs qui se répètent.`,
      ], after: [
        `Pour le reste, une règle simple est meilleure. « Écart au-dessus du seuil : on recompte. » « Zone sans étiquette de fin : elle reste ouverte. » Une règle s’explique à une équipe en une phrase.`,
        `**Et une limite qui ne bouge pas : l’IA n’écrit jamais seule le nombre final.** Une quantité a toujours le nom d’une personne à côté. Si vos données ne doivent pas sortir, une IA privée peut tourner sur vos serveurs : voyez [notre travail sur l’IA](${L.ai}).`,
      ] },
      { heading: 'Comment on construit un logiciel d’inventaire, preuve après preuve', body: [
        `On ne commence pas par des tableaux de bord. On commence par une allée. Chaque étape finit par quelque chose que vous pouvez voir et contester.`,
      ], preOrdered: [
        `**Une allée, comptée deux fois, par deux équipes.** Preuve : les deux listes côte à côte, et les mêmes différences expliquées. Si l’on n’arrive pas à les expliquer, on s’arrête et l’on cherche.`,
        `**L’unité.** Preuve : dix articles pièges, cartons ouverts compris, et le bon nombre de pièces à chaque fois.`,
        `**Les zones.** Preuve : une équipe essaie de prendre une zone déjà prise, une autre laisse un rayon vide, et l’écran dit la vérité dans les deux cas.`,
        `**Le mode avion.** Preuve : trois zones comptées sans réseau, trois zones reçues, aucune en double.`,
        `**La coupure.** Preuve : une livraison entre au milieu du comptage, et aucun faux écart n’apparaît.`,
        `**Le second comptage et la signature.** Preuve : l’approbateur ferme, et plus personne ne peut retoucher une ligne sans laisser de trace.`,
        `**Le lien avec votre logiciel.** Preuve : les écarts approuvés arrivent une seule fois, même envoyés deux fois.`,
        `**Un vrai jour d’inventaire, sur un petit dépôt.** Preuve : le soir, une liste d’écarts avec des causes, et personne qui demande « où ? ».`,
      ], after: [
        `Le matériel peut attendre la fin, ou passer en premier si c’est votre vraie question. **C’est la même application, avec une autre question.** On ne construit pas les deux en même temps.`,
      ] },
      { heading: 'Produit prêt, fonction déjà là, ou application à vous', body: [
        `Regardez d’abord ce que vous avez.`,
      ], list: [
        `**Votre logiciel de stock a une fonction d’inventaire.** Essayez-la sur une allée, avec les questions de cette page. Souvent, elle suffit, et personne ne l’avait ouverte.`,
        `**Un produit prêt convient** si vos articles sont simples et si l’export vous rend toutes vos lignes. Les supérettes et les pharmacies ont leurs propres outils : voyez [les logiciels pour supérette](${L.superetteList}) et [le stock d’une pharmacie](${L.pharma}).`,
        `**Une application construite pour vous** se justifie quand vos unités sont particulières, quand plusieurs dépôts comptent ensemble, quand il faut compter du stock et du matériel, ou quand votre logiciel actuel ne sait ni cacher un nombre ni travailler sans réseau.`,
      ], after: [
        `Il y a aussi un bon compromis : garder votre logiciel, et n’ajouter qu’une application de comptage qui lit et rend. C’est petit, et c’est souvent là que se trouve la douleur.`,
      ] },
      { heading: 'Une page à envoyer à n’importe quelle société', body: [
        `Écrivez-la avec vos mots. Trois sociétés répondront alors à la même question, et vous pourrez comparer.`,
      ], preOrdered: [
        `**Ce que l’on compte :** du stock, du matériel, ou les deux. Environ combien de références, combien d’objets.`,
        `**Où :** le nombre de lieux, un plan dessiné à la main, une photo de l’allée la plus difficile.`,
        `**Qui compte :** combien de personnes, en quelle langue, avec quels téléphones.`,
        `**Les unités pièges :** cartons, mètres, kilos, paquets entamés. Trois exemples réels.`,
        `**Les codes :** ce qui en a, ce qui n’en a pas, une photo de votre pire étiquette.`,
        `**Le réseau :** où il s’arrête.`,
        `**Le logiciel actuel,** sa version, et la personne qui le connaît.`,
        `**Le dernier inventaire :** ce qui a mal tourné, en cinq lignes.`,
        `**Qui approuve,** et ce que vous voulez encore pouvoir lire dans un an.`,
        `**La première preuve que vous voulez voir.** Nous proposons : une allée, deux équipes.`,
      ], after: [
        `Pour transformer cette page en document complet et comparer les réponses, voyez [le cahier des charges et les trois devis](${L.cahier}).`,
      ] },
      { heading: 'Les meilleures entreprises pour développer un logiciel d’inventaire en Algérie', body: [
        `Cette page ne classe personne. Elle vous envoie vers des listes qui citent leurs sources, puis vous donne les mêmes questions pour tout le monde.`,
      ], list: [
        `**Si un produit existe peut-être déjà :** les [logiciels de gestion de stock](${L.stockList}) et les [logiciels ERP](${L.erpList}).`,
        `**Pour une application à vous :** le [développement de logiciel sur mesure](${L.surMesure}).`,
        `**Pour l’application de comptage sur téléphone :** les [entreprises de développement d’applications mobiles](${L.mobiles}).`,
        `**Pour le réseau, les postes et l’installation :** les [entreprises informatiques](${L.info}).`,
        `**Pour le matériel qu’il faut aussi entretenir :** les [logiciels de GMAO](${L.gmaoList}).`,
      ], after: [
        `Et sept questions à poser à chacune, la nôtre comprise.`,
      ], ordered: [
        `**« Montrez-moi deux équipes qui prennent la même zone. »**`,
        `**« Où est-il écrit que 12 veut dire 12 cartons ? »**`,
        `**« Le compteur voit-il le nombre attendu ? »** Demandez à tenir le téléphone.`,
        `**« Un camion arrive à 11 h. Que se passe-t-il ? »** Une réponse qui commence par « il faut fermer » est trop courte.`,
        `**« Mode avion, s’il vous plaît. »** Et regardez.`,
        `**« Qu’envoyez-vous dans mon logiciel, et quand ? »**`,
        `**« Au nom de qui sont le code, les comptes et les données ? »** Au vôtre, par écrit.`,
      ] },
      { heading: 'Symloop : on commence par une allée', body: [
        `Symloop est une société de logiciel à Alger et à Sétif. Plus de 100 projets livrés. Elle construit des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA.`,
        `Voici ce que vous recevez avec nous.`,
      ], list: [
        `**Un périmètre écrit avant de commencer :** les lieux, les unités, les rôles, les règles du second comptage, et ce qui n’est pas dans la première version.`,
        `**Une démonstration toutes les deux semaines,** avec vos articles, y compris le carton ouvert et l’étiquette illisible.`,
        `**Le code et les comptes à votre nom.**`,
        `**Une IA privée si vous en avez besoin,** sur vos serveurs ou en Europe.`,
        `**Une note de 5,0 sur Clutch,** que vous pouvez lire par vous-même.`,
      ], after: [
        `Voyez notre travail sur le [développement de logiciels](${L.soft}) et les [applications mobiles](${L.mobile}). Ou [écrivez-nous](${L.contact}) avec une photo de votre allée la plus difficile et l’histoire de votre dernier inventaire. Si la fonction de votre logiciel actuel suffit, nous vous le dirons.`,
      ] },
      { heading: 'Questions fréquentes', faq: [
        { q: 'Qu’est-ce qu’un logiciel d’inventaire ?', a: `C’est une application qui organise un comptage et en garde la preuve : l’endroit, l’article, la quantité, l’unité, la personne et l’heure. Elle compare ensuite avec ce qui était attendu, fait expliquer les écarts et les fait approuver. Elle sert pour un stock ou pour du matériel.` },
        { q: 'Quelle différence avec un logiciel de gestion de stock ?', a: `Le logiciel de stock enregistre les entrées et les sorties et calcule combien il devrait y avoir. Le logiciel d’inventaire dit combien il y a réellement, le jour où l’on compte. Certains logiciels font les deux. Essayez la fonction d’inventaire du vôtre sur une allée avant d’en chercher un autre.` },
        { q: 'Comment faire un inventaire de stock sans se tromper ?', a: `Rangez la veille, découpez le lieu en zones, prenez une photo du stock théorique à une heure écrite, comptez sans montrer le nombre attendu, notez l’unité, faites recompter les lignes douteuses par une autre équipe, puis expliquez et approuvez chaque écart.` },
        { q: 'Existe-t-il un logiciel d’inventaire gratuit ?', a: `Oui. Il existe des applications gratuites pour téléphone et des logiciels libres, pour le stock comme pour le matériel. Vérifiez avant tout le travail sans réseau, l’arabe, la possibilité de cacher la quantité attendue et l’export de toutes les lignes. Prévoyez aussi qui l’installe et le sauvegarde.` },
        { q: 'Peut-on faire un inventaire avec Excel ?', a: `Oui, pour un seul lieu, une ou deux personnes et quelques centaines de références. Écrivez une ligne par comptage, avec l’heure, la zone, les cartons, les pièces et le nom. Au-delà, avec plusieurs équipes, des codes à scanner ou des allées sans réseau, une application évite les doublons et les oublis.` },
        { q: 'Un téléphone suffit-il pour scanner les codes-barres ?', a: `Souvent, oui. L’appareil photo d’un téléphone lit les codes-barres courants et les QR, même sans connexion si l’application est faite pour cela. Un terminal à gâchette devient intéressant quand on scanne des heures, avec des gants, en hauteur ou sur des étiquettes abîmées.` },
        { q: 'L’application d’inventaire fonctionne-t-elle sans internet ?', a: `Elle le doit, car beaucoup de dépôts n’ont pas de réseau au fond. La liste des articles est descendue le matin, chaque ligne est gardée dans le téléphone, puis envoyée au retour du réseau. Testez-la en mode avion avec trois zones avant de choisir.` },
        { q: 'Comment faire l’inventaire du matériel d’une école ou d’un bureau ?', a: `Collez une étiquette sur chaque objet et une sur chaque porte. Scannez la pièce, puis les objets. Chacun reçoit un résultat : à sa place, ailleurs, non trouvé, ou trouvé mais inconnu. Notez aussi le détenteur, l’état et une photo si l’état a changé.` },
        { q: 'L’application peut-elle être en arabe et en français ?', a: `Oui. Chaque compteur choisit sa langue et tous travaillent sur les mêmes données. Demandez à voir l’écran en arabe avec vos vrais noms d’articles, car le sens de lecture, les chiffres et les noms mélangés sont l’endroit où les applications mal traduites se trahissent.` },
        { q: 'Faut-il fermer le magasin pour faire l’inventaire ?', a: `Pas forcément. Avec un inventaire tournant, on compte une zone à la fois, tôt le matin, et chaque rayon revient régulièrement. Si vous comptez tout en un jour, une heure de coupure et un panier pour les mouvements suivants permettent de recevoir un camion sans créer de faux écarts.` },
        { q: 'L’inventaire est-il obligatoire pour mon entreprise ?', a: `Cette page explique comment compter, pas ce qui vous est demandé. Posez la question à votre comptable : il vous dira ce qui s’applique à votre cas, à quelle date et sous quelle forme. Demandez-lui aussi quels documents garder, avant de choisir un logiciel.` },
        { q: 'Quelle est la meilleure entreprise pour développer un logiciel d’inventaire en Algérie ?', a: `Celle qui commence par une allée comptée deux fois, demande l’unité avant le nombre, cache la quantité attendue et sait quoi faire d’un camion qui arrive à 11 h. Comparez trois sociétés avec les sept questions de cette page. Symloop, à Alger et à Sétif, répond aux mêmes questions.` },
      ] },
    ],
    pullQuotes: [
      { after: 2, text: 'Un total ne se souvient de rien.' },
      { after: 9, text: 'Entre un nombre attendu et un nombre compté, il faut un mur.' },
      { after: 16, text: '« Non trouvé » n’est pas « volé ». C’est un état d’attente.' },
    ],
    cta: { eyebrow: 'De la première zone à la liste signée', title: 'Quelle allée personne n’a envie de compter ?', body: 'Envoyez-nous sa photo, une étiquette illisible et l’histoire de votre dernier inventaire. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: L.stock, kind: 'Stock', name: 'Stock faux : le journal des mouvements, jour après jour' },
      { href: L.rfid, kind: 'RFID', name: 'Logiciel RFID : quand un code-barres suffit' },
      { href: L.entrepot, kind: 'Entrepôt', name: 'Organiser un entrepôt : adresses, chemins, erreurs' },
      { href: L.parc, kind: 'Informatique', name: 'Gérer un parc informatique : qui a quoi' },
      { href: L.excel, kind: 'Excel', name: 'Transformer un fichier Excel en application' },
      { href: L.horsligne, kind: 'Terrain', name: 'Application hors ligne : base locale et file d’attente' },
    ] },
  },
  en: {
    kind: 'Inventory · Zones, teams, differences, stock, equipment · Algeria · 2027',
    title: 'Inventory software in Algeria (2027): zones, counting teams, differences, stock and equipment, for a total you can believe',
    dek: 'Inventory software serves one single day: the day you close in order to count. It does not say how many there should be. It says how many there are, who counted, and why you can believe it. Here is how, with a depot of electrical supplies, 24 bays and a truck that arrives at the wrong moment.',
    publishedAt: 'December 2026', readTime: '24 min read', author: 'Symloop', about: ['Inventory software', 'Inventory app', 'Stocktake', 'Physical inventory', 'Equipment inventory', 'Blind count', 'Stock differences', 'Barcode inventory', 'Excel inventory', 'Free inventory software', 'Inventory software in Algeria'],
    intro: [
      `**Inventory software answers a question your stock software never asks: how many are there really, who counted them, and can we believe it?** Stock software works out every day how many there should be. That is a different job.`,
      `You may be the owner or the manager who closes a depot for a whole day and leaves with a number nobody believes. Or the administrator of a school, a clinic or an office, asked to say what equipment exists, where it is and who holds it. Or the IT manager who has to link this count to the software already in place. This page speaks to all three.`,
      `**What this page does not do.** It gives no price, no deadline, no stock value and no accounting advice. If you wonder whether a stocktake is compulsory for you, and on which date, the right person is your accountant. Here we talk about how to count. The wholesaler, the school and all their numbers are a constructed example. The official pages quoted were read in December 2026.`,
    ],
    sections: [
      { heading: 'Seven in the evening, shutter down: 132 pieces are missing', body: [
        `Here is a scene constructed for the example. A wholesaler of electrical supplies pulls the shutter down on a Thursday. Cable reels, breakers, sockets, lamps. Four aisles of six bays: 4 × 6 = 24. Teams of two, sheets of paper, pens, a flask of coffee.`,
        `The stock software expects 2,400 pieces. In the evening, the sheets are added up: 2,268. The shortage is 2,400 − 2,268 = 132.`,
        `The owner asks: “Where?” Silence. Somebody says that aisle D was perhaps for the other team. Another person remembers a truck. One sheet carries the number 12, with nothing next to it. It is late. They write “inventory difference”, correct the total, and go home.`,
        `**The next day, the stock is wrong in a new way.** A day of sales has been given up to replace one doubt with another. The problem is not that people count badly. The problem is that a total remembers nothing.`,
      ] },
      { heading: 'Inventory software: the simplest definition', body: [
        `**An inventory app organises a count and keeps the proof of it: which place, which item, which quantity, which unit, by whom, at what time.** Then it compares with what was expected, and has the differences signed.`,
        `Three tools are often mixed up. Here is how to tell them apart.`,
      ], list: [
        `**Stock software** records what comes in and what goes out. It answers: how many should there be? If it is wrong every day, start there, with [the journal of movements](${L.stock}).`,
        `**Inventory software** runs the day of the count. It answers: how many are there? It can be a function of the first one, or a separate application.`,
        `**Equipment inventory** does not count quantities. It checks a presence: is this precise computer here, and who has it? We come to it in the second half.`,
      ], after: [
        `A physical inventory remains a job for legs and eyes. No software counts in your place. It only prevents the work from getting lost between the bay and the total.`,
      ] },
      { heading: 'The five wounds hidden in a single total', body: [
        `Back to the 132 pieces. Since we constructed the example, we can open it. Here is what happened during the day.`,
      ], preOrdered: [
        `**Aisle A was counted twice.** It is close to the door, and two teams went through it. The total gains 360 pieces.`,
        `**Aisle D was counted by nobody.** Each team thought it was for the other. The total loses 480 pieces.`,
        `**One sheet says “12”.** They were 12 cartons of 10 breakers, so 120 pieces. The total loses 120 − 12 = 108.`,
        `**A truck arrived at 11:10.** 96 lamps were put away, then counted, while the expected stock dated from the morning. The total gains 96.`,
        `**One counter saw the expected number, 40, and copied it.** There were 28 sockets on the shelf. The total does not move, and 40 − 28 = 12 pieces are missing without anyone knowing.`,
      ], after: [
        `Do the sum: 2,400 + 360 − 480 − 108 + 96 = 2,268. Everything is there. And now the awkward part. **It is not 132 pieces that are missing. It is 12, and they are on the only line that looked perfect.**`,
        `Each wound has its remedy, and each remedy is one precise thing the application does. Zones with a state. A unit asked for with the packaging. A cut-off time. An expected number that is not shown. A second count, where it is useful. Let us take them in the order of the day.`,
      ] },
      { heading: 'The day before counts as much as the day', body: [
        `A stocktake starts the day before, with a broom. What is badly put away will be badly counted, on paper as on a phone.`,
      ], preOrdered: [
        `**Tidy up.** One item in one single place, if possible. Open cartons in front. Returns and breakage in a named corner, not “over there”.`,
        `**Label whatever has no code.** An internal label with a number is enough. On the day of the count, it will be too late.`,
        `**Freeze the list of items.** No new reference, no renaming, no merging that day.`,
        `**Cut the place into zones.** A zone is what one team finishes without a break: a bay, a cupboard, a pallet. Stick its name on it, in large letters, with a code to scan.`,
        `**Form the teams,** and have them count the same bay as practice. The questions will come that evening, not the next day at nine.`,
        `**Say what is not counted:** equipment lent by a supplier, an order a customer has already paid for, the carton that is going to be thrown away.`,
        `**Print nothing, or almost.** A map of the zones at the entrance. One spare sheet per team, in case a phone falls.`,
      ], after: [
        `If your shelves have no address yet, do that first. The method is in [organising a storage depot](${L.entrepot}). For the size and printing of labels, see [printing from your application](${L.imprimer}).`,
      ] },
      { heading: 'Zones that have a state, instead of people who have a doubt', body: [
        `“Everyone starts at the door” looks efficient. In practice, the first aisles are counted with energy, sometimes twice. The back of the depot is counted by rumour.`,
        `**Choose a way to share the depot, and look at the windows.** A lit window is a counted bay.`,
      ], visual: 'facade', after: [
        `With a start at the door, 12 bays are counted once, 6 twice and 6 never. That error alone gives 2,400 + 360 − 480 = 2,280.`,
        `Look above all at the sheets by shelf. Two bays counted twice, three forgotten, and a total of 2,400, exactly the one that was expected: 270 pieces too many, 270 missing. **A right total does not prove a right count.** In this case, 2 + 3 = 5 bays are wrong, and everybody goes home happy.`,
        `With zones, each bay carries a state, and only one.`,
      ], ordered: [
        `**To do.** Nobody is there yet.`,
        `**Being counted.** A team has taken it, with its name on it. Another team that scans the zone reads: “already being counted, by Samir and Lina”.`,
        `**Counted.** The team has scanned the end label. An empty bay is declared too, with one button: “nothing here”. An empty zone and a forgotten zone no longer look alike.`,
        `**To recount.** Something does not fit, and the application says what.`,
        `**Closed.** Nobody writes in it any more without a reason and a name.`,
      ] },
      { heading: 'The counting screen: few things, in the right order', body: [
        `The counter is standing, one hand on a carton, in poor light. The screen must fit in six gestures.`,
      ], preOrdered: [
        `**Scan the zone.** The application knows where the counter is. Nobody types “bay B1”.`,
        `**Scan the item.** The name and the photo appear. If the photo does not look like the object in the hand, stop.`,
        `**Choose the unit.** Carton, piece, metre, kilo. Never implied.`,
        `**Enter the quantity,** with large digits. A keyboard that accepts “6 × 4” saves one mental sum per bay.`,
        `**Say “I am not sure”.** A real button, without shame. It sends the line to the second count instead of burying it.`,
        `**Take a photo** when the label cannot be read, the carton is damaged, the item is unknown.`,
      ], after: [
        `And a seventh thing, invisible: each line keeps the counter, the phone and the time. **A correction adds a line, it does not erase the old one.**`,
        `The screen must speak the language of the person counting. One interface in Arabic, another in French, on the same data and the same day, is normal in Algeria. The traps of reading direction, digits and product names are in [an application in Arabic and French](${L.arabe}).`,
      ] },
      { heading: '“12”: cartons, pieces, or an open carton?', body: [
        `This is the most ordinary wound. The counter knows very well what was on the shelf. The sheet kept only the number.`,
        `**Change what “12” meant.** The reference is always the same: a breaker sold by cartons of 10.`,
      ], visual: 'douze', after: [
        `Twelve closed cartons make 12 × 10 = 120 pieces. Eleven full cartons and an open one with 4 left: 11 × 10 + 4 = 114. Nine cartons and three loose pieces: 9 × 10 + 3 = 93. And sometimes 12 really means 12. **Four truths, one single way of writing them.**`,
        `So the application asks for two numbers, not one: how many cartons, how many pieces. An open carton always counts in pieces. The application does the multiplying.`,
        `The barcode can help, if it is well made. In the GS1 system, [each packaging level has its own GTIN: the unit, the four-pack and the case do not share the same one](${L.gs1}). Scanning the carton then says “carton”. But not all your suppliers do it, and a carton sometimes carries the code of the piece. **Check with ten real items before you believe it.** For shops where each item has several units of sale, see [hardware store software](${L.quinca}).`,
      ] },
      { heading: 'Cable by the metre, screws by weight', body: [
        `Not everything is counted on fingers. Nobody unrolls a reel of cable for a stocktake. Nobody counts screws.`,
      ], list: [
        `**Cable.** The remaining length is written on the reel at each cut. On the day of the count, that number is read and recorded as “read”, not as “measured”. A reel without a mark goes to the second count.`,
        `**Screws and small parts.** They are weighed. Constructed example: the bin weighs 1,240 g, the empty bin 40 g. 1,240 − 40 = 1,200 g. One hundred screws weigh 240 g. 1,200 ÷ 240 = 5, and 5 × 100 = 500 screws. The application keeps the three weights, not only the 500.`,
        `**Opened packs.** One rule, the same for all: either what is left is counted, or the pack is marked “opened”. What matters is that it was written beforehand.`,
      ], after: [
        `A quantity that was weighed, or read on a label, does not have the strength of a counted one. **The application writes how the number was obtained,** and the manager knows where to look. For trades where weight is everything, such as jewellery, the inventory by weight is covered in [jewellery software](${L.bijou}).`,
      ] },
      { heading: 'Without a barcode, or with the same code as the neighbour', body: [
        `Two surprises always wait at the back of a depot.`,
        `**The item without a code.** It gets an internal label, with a number of your own. That number must not look like a manufacturer’s code: a clear prefix, “INT-0382” for example, avoids any confusion. If the part is too small, the label goes on the bin or on the shelf.`,
        `**The shared code.** Two products, one code. The white socket and the ivory socket, because the supplier did not change the label. The reader beeps, everything looks normal, and the application chooses in silence. That is the worst of answers.`,
      ], list: [
        `**A code that leads to two items asks a question,** with two photos. The counter chooses.`,
        `**An unknown code does not block the work.** Take a photo, a quantity, a place, and carry on. Somebody will settle it at the office.`,
        `**Nobody creates an item from the aisle.** They create a “to be identified”. Otherwise you will end the day with three records for the same bulb.`,
      ] },
      { heading: 'The blind count: why the expected number is hidden', body: [
        `Imagine: the screen shows “expected: 40”. It is five in the afternoon. The shelf looks full. You write 40. Everyone would, and it is not dishonesty. It is tiredness, with an answer already written in front of your eyes.`,
        `**A blind count means not showing that number to the counter.** The screen says: “White recessed socket, how many?” Nothing more. If the answer is 28, the application does not shout “error!”. It says thank you, and keeps the difference for somebody else.`,
        `Beware of the small leak. If the application asks “are you sure?” only when the number is different, the counter soon understands the game. **Ask for a confirmation at random, or never.**`,
        `Well-known software already has part of this idea. In ERPNext for example, the scan mode of the stock reconciliation [does not fetch the existing quantity and adds the scanned items one by one](${L.erpnext}). Ask your own vendor: “Does the counter see the theoretical stock? Can it be hidden?”`,
        `The manager sees everything. Both numbers are needed to decide. It is a matter of role, not of secrecy.`,
      ] },
      { heading: 'The second count: where, and by whom', body: [
        `Recounting everything exhausts everybody. Recounting nothing lets the errors through. So you choose, with rules written before the day.`,
        `**Tick your rules in the figure.** It is the same depot, with 6 errors that we placed ourselves.`,
      ], list: [
        `**A large difference** between what was counted and what was expected.`,
        `**An important item,** the one whose absence stops a customer or a building site.`,
        `**An item that often errs:** two twin models, small parts, a misleading package.`,
        `**A new counter.** This is not a reproach. It is their first time.`,
      ], visual: 'second', after: [
        `With a large difference and an important item, 4 errors out of 6 are found by recounting 8 bays out of 24.`,
        `Add “often errs”: 10 bays, 5 errors. Add “new counter”: 13 bays, and still 5 errors. That day, the newcomer made no extra mistake. It happens, and the rule remains a good one.`,
        `**One error slips through all four rules, in C6.** A small difference, on an ordinary item, counted by an experienced person. No honest system will promise to find everything. Some people add one or two bays drawn at random, and it is a good habit.`,
        `Three principles make this second pass useful.`,
      ], ordered: [
        `**Another team.** The same person makes the same error again, with more confidence.`,
        `**It does not know the first number.** Otherwise it is not a count, it is an approval.`,
        `**If the two disagree, a third person goes and looks.** They do not take the average. Between 40 and 28, the truth is not 34.`,
      ] },
      { heading: 'The 11 o’clock truck: should you lock the gate?', body: [
        `You warned everybody. The truck comes anyway. The driver has four more deliveries and will not be back tomorrow. What do you do?`,
        `**You take a photo of the theoretical stock, at a written time.** This is called the cut-off. Everything that moved before is in the photo. Everything that moves after goes into a separate basket, with its time. And the counting starts after the photo, never before.`,
        `**Move the time of the photo.** One lamp, six movements, one bay counted at 16:00.`,
      ], visual: 'photo', after: [
        `Photo at 8:00: 108 − 30 − 18 = 60 lamps expected. At 16:00, 156 are counted. Without a cut-off, here are 156 − 60 = 96 lamps “too many”, and an evening lost explaining them. With the basket, everything holds: 60 + 96 = 156.`,
        `Notice the cruel coincidence. The basket holds a return of 20, the truck of 96, and two outgoing movements of 12 and 8: 20 + 96 − 12 − 8 = 96. The result looks like the truck, but there were four movements.`,
        `Taking the photo later does empty the basket. At 15:00, nothing is left in it. But the teams, there since 8:00, waited 15 − 8 = 7 hours. **A cut-off time clearly written is better than a locked gate.**`,
        `For the truck itself, two solutions, in this order.`,
      ], ordered: [
        `**The waiting bay.** The goods stay in a zone called “arrived after the cut-off”, with a ribbon and a sign. Nobody counts them, nobody puts them away.`,
        `**The timed movement.** If they really must be put away or sold, it is written at once with its time, and the application compares it with the time at which the bay was counted.`,
      ] },
      { heading: 'The differences: five causes, to look for in this order', body: [
        `The count is over. A list of differences remains. This is where stocktakes turn into trials, and it is a pity, because most differences have a boring explanation.`,
        `**Look from the most common to the rarest, and from the easiest to the longest.**`,
      ], preOrdered: [
        `**The wrong unit.** Does the difference look like a multiple of the carton? 108 for cartons of 10 suggests 12 cartons written as 12 pieces.`,
        `**The wrong place.** Some are missing in one bay, there are too many in another. Look at the two together.`,
        `**The forgotten movement.** A delivery received and never entered, a return left there, an urgent order on Tuesday.`,
        `**The confused reference.** Fifteen white sockets missing, fifteen ivory sockets too many. 15 − 15 = 0. Nothing has disappeared, the names were swapped.`,
        `**What is really missing.** You only arrive here after the other four.`,
      ], after: [
        `In the example, the count done again with the application leaves 6 lines of difference. Five find their cause in this list. 6 − 5 = 1. The sockets remain: 40 expected, 28 found by each of the two teams, 40 − 28 = 12 pieces absent. **The only real question of the day finally appears, alone, on one line.**`,
        `And no name is put beside it. The application shows who counted, because you must be able to ask. It does not say who took. **A difference is a question put to a bay, not to a person.**`,
      ] },
      { heading: 'Closing the count: a signature, then an entry', body: [
        `A stocktake is not finished when the counting is over. It is finished when somebody has said yes, line by line.`,
      ], preOrdered: [
        `**Each difference receives a cause and a decision:** correct, wait, keep looking, recount tomorrow.`,
        `**One person approves,** and it is not the one who counted. Above a threshold that you set, a second person confirms.`,
        `**Only then is anything written into the stock software.** One line per approved difference, with the number of the count. Not a new total that overwrites the old one.`,
        `**The count is locked.** If an error appears later, a dated correction is added. Nothing is touched up.`,
      ], after: [
        `This separation already exists in good software. Odoo for example shows [the quantity on record, the counted quantity and the difference; the count is first recorded, then applied by a separate action](${L.odoo}).`,
        `**Think of the person who will open the file in a year.** They must be able to read, without calling you: the time of the photo, the list of zones and their team, both counts where there were two, the cause written in words, the name of the person who approved, and the photos. A PDF and an export do the job. “Miscellaneous difference” is not a cause.`,
      ] },
      { heading: 'Counting without pulling the shutter down', body: [
        `Closing for a day weighs on sales, and on the mood. With zones, nothing forces you to count everything on the same day.`,
        `**A rolling count takes one zone at a time.** In the example, 6 bays a week: 24 ÷ 6 = 4. So each bay comes back every four weeks. You count early in the morning, before the first order, with a photo of the stock for that bay only.`,
        `The benefit is not only that you stay open. A difference found three weeks after the error can still be told. A difference found eleven months later cannot.`,
        `How to choose the bays that are counted more often, and the link with the movements of every day, are explained in [the wrong stock in the application](${L.stock}). And if a yearly count is asked of you, check with your accountant what is expected.`,
      ] },
      { heading: 'Equipment inventory: a presence, not a quantity', body: [
        `Let us change places. A school, a clinic, a head office, a building site. The question is no longer “how many breakers?”. It is: **“That computer, the one from room 4, is it still in room 4?”**`,
        `Some call it the physical inventory of fixed assets. This page keeps only the counting. And here, “12 computers” means nothing. Each object is unique, with its own number. You check its presence, and only four answers exist.`,
        `**Choose an answer.** A school, constructed example: four rooms, 20 objects on the list.`,
      ], visual: 'materiel', after: [
        `14 objects are in place, 3 are elsewhere, 3 were not found: 14 + 3 + 3 = 20, the list is complete. And 14 + 3 + 2 = 19 objects were seen, because 2 were there without anyone knowing them.`,
        `Look at what a simple total would give: 19 seen, 20 expected. “One is missing.” **In reality, there are 3 objects to look for, 3 to put back on the right plan and 2 to identify.** 3 + 3 + 2 = 8 small tasks, instead of a reproach.`,
      ] },
      { heading: 'One tag, one place, one person, one condition', body: [
        `The record of an object fits on a phone screen. Do not add twenty fields that nobody will fill in.`,
      ], list: [
        `**One tag per object,** stuck in the same spot for each type. Under the screen, behind the chair. Nobody has to hunt for it.`,
        `**The place:** building, floor, room. One tag on the door of the room, to scan the place before the objects.`,
        `**The holder.** A person, or somebody in charge of the room. An object that belongs “to everyone” belongs to nobody.`,
        `**The condition,** in three or four words chosen beforehand: good, to repair, out of use. With a photo when it changes.`,
        `**The serial number,** read once, on the day the tag is stuck. It will save the record if the tag is torn off.`,
        `**The history:** who had it, when it changed rooms, when it was last seen.`,
      ], after: [
        `For the object that was not found, the order is always the same: the last place, the last holder, the repair workshop, then a decision on a set date. **“Not found” is not “stolen”.** It is a waiting state.`,
        `IT inventory software goes further, with licences, updates and the departure of an employee: see [how to manage a company’s computers](${L.parc}). For the books of a school, see [library management](${L.biblio}). For drills and machines that go out and come back, see [equipment rental](${L.location}).`,
      ] },
      { heading: 'Phone, or terminal with a trigger?', body: [
        `A barcode inventory app works very well on an ordinary phone. Start there.`,
        `The camera reads common codes, even at an angle. Google’s tool for Android and iPhone, for example, [works on the device, without a connection, and reads linear codes and QR codes](${L.mlkit}). Apple offers its own, which [looks for text and codes in the live image](${L.visionkit}).`,
      ], list: [
        `**The phone is enough** for equipment, a shop, a medium-sized store room, a rolling count. It also takes the photos.`,
        `**A terminal with a trigger becomes useful** when people scan for hours on end, with gloves, high up, in a dark aisle, or when the codes are small and damaged.`,
        `**In between:** a small Bluetooth scanner worn on the finger or held in the hand, linked to the phone.`,
      ], after: [
        `The right test is simple. Take your twenty ugliest labels and scan them at the end of the darkest aisle. Not on the salesperson’s desk.`,
        `On the software side, one Android application can serve both. On Zebra terminals, a service named DataWedge can [send what was read to the application open on the screen](${L.datawedge}). So ask for the application to accept both the camera and the trigger from the start. For modest phones, the battery and the installation, see [creating an Android application](${L.android}). And if you dream of counting without aiming at each item, first read [when RFID is worth it](${L.rfid}).`,
      ] },
      { heading: 'At the end of the aisle, there is no network', body: [
        `Metal, thick walls, a basement. The wifi often stops where the cartons start. An application that keeps spinning at bay D4 will be replaced by a sheet of paper before noon.`,
      ], list: [
        `**The list of items comes down in the morning** into each phone, with the useful photos.`,
        `**Each line is first written in the phone,** then leaves when the network comes back. The counter sees how many lines are waiting.`,
        `**A line sent twice counts once.** Each has its own number.`,
        `**Two offline teams can take the same zone.** The application cannot prevent it. It must see it when the network returns, keep both counts, and ask.`,
        `**The day is not closed** until every phone has handed everything over.`,
      ], after: [
        `The test: aeroplane mode, three zones counted, network on again. Three zones must arrive, with their true times. The mechanism is described in [the offline application](${L.horsligne}).`,
      ] },
      { heading: 'Inventory in Excel: how far a sheet is enough', body: [
        `Let us be frank: an Excel inventory is sometimes the right answer. One shop, one person or two, a few hundred references, a single place. A well-made sheet, and you are done this evening.`,
        `Here is the sheet we recommend, without selling anything.`,
      ], preOrdered: [
        `**One line per count,** not one cell per item that gets overwritten.`,
        `**Eight columns:** time, zone, code, item, cartons, pieces, counted by, remark.`,
        `**One calculated column** for the total in pieces. Nobody multiplies in their head.`,
        `**The expected stock in another tab,** which the counters do not open.`,
        `**A list of the zones** with their state, kept by one single person.`,
      ], after: [
        `Google Sheets lets several people count: [up to 100 people can work on one file at the same time](${L.gsheets}). That is more than enough. The limit is elsewhere.`,
        `**The sheet is no longer enough** when there are several teams, aisles without a network, codes to scan, two depots, a second count, or somebody who sorts one column and not the others. If your file already does almost all the work, it is your specification: see [turning an Excel file into an application](${L.excel}).`,
      ] },
      { heading: 'Free or open-source inventory software: what it does well', body: [
        `It exists, and some of it is good. Open-source inventory software can be downloaded and tried, and shows how others solved the problem.`,
      ], list: [
        `**For equipment,** Snipe-IT requires [a unique tag per object and offers an audit where tags are scanned one after another](${L.snipe}).`,
        `**For stock,** systems such as ERPNext or Odoo have a counting function, mentioned above. Check what is included in the version you take.`,
        `**Free phone apps** scan and export a list. For a small shop, that can be enough.`,
      ], after: [
        `Before choosing, spend one hour with a real bay, and ask these questions.`,
      ], ordered: [
        `**“Does it count without a network, and what happens when it returns?”**`,
        `**“Does the screen exist in Arabic, and the names of the items too?”**`,
        `**“Can the expected quantity be hidden?”**`,
        `**“Can two teams count the same bay without overwriting each other?”**`,
        `**“Carton and piece: two boxes, or only one?”**`,
        `**“Can I take out every line, with the time and the name, in a file?”** If the export holds only the total, your proof stays with them.`,
        `**“Who installs it, backs it up and updates it?”** Free to download does not mean free of work.`,
      ] },
      { heading: 'Linking the count to your stock software or your ERP', body: [
        `This passage is for the IT manager. Good news: the link is narrow. The inventory application needs only two doors.`,
      ], preOrdered: [
        `**It reads once, at the moment of the photo:** the items, their codes, their units, their packaging, the locations, and the theoretical stock with its time.`,
        `**It then reads the movements** that followed, to fill the basket.`,
        `**It writes at the end,** and only the approved differences. One line per item and per place, with the number of the count.`,
        `**A difference sent twice is applied once.** Your software recognises the number.`,
        `**Whatever is refused stays visible,** with the reason: deleted item, unknown place, closed period.`,
      ], after: [
        `**Never send the raw counts into the stock.** A team that corrects a line three times would create three movements. Send the signed result, nothing else.`,
        `No API? One file on the way in, one file on the way out, and a check of the number of lines. The possible routes are in [integrating existing software](${L.api}). If you are changing system at the same time, do the count first. And if you are still looking for one, here are [the stock management products](${L.stockList}) and [the ERPs](${L.erpList}) present in Algeria.`,
      ] },
      { heading: 'Who can do what, on that day', body: [
        `Four roles are almost always enough.`,
      ], list: [
        `**The counter** sees their zone, enters, and corrects their own lines while the zone is open. They do not see the expected stock.`,
        `**The floor manager** hands out the zones, sees the states, sends bays to the second count. They change no number.`,
        `**The person who decides** compares, writes the cause, settles disagreements.`,
        `**The person who approves** closes the count and authorises the entry into the stock. It is not the same as the previous one, if there are enough of you.`,
      ], after: [
        `In a small team, one person holds two roles. That is not serious, as long as it is written down. **The only combination to avoid: counting and approving the same line.** To go further, see [roles, rights and audit log](${L.roles}).`,
      ] },
      { heading: 'AI: it suggests, it does not count', body: [
        `You may be shown a video where a camera counts a whole shelf. Ask what is behind the first row.`,
        `Yet there are three places where AI really helps.`,
      ], list: [
        `**Reading an old label.** One photo, a half-erased text, and three items suggested. The counter chooses.`,
        `**Suggesting a cause.** “This difference is a multiple of the carton.” “The same number is in excess in the next bay.” A lead, with its reasons.`,
        `**Choosing what to recount,** when several counts are behind you and some errors repeat themselves.`,
      ], after: [
        `For the rest, a simple rule is better. “Difference above the threshold: recount.” “Zone without an end label: it stays open.” A rule is explained to a team in one sentence.`,
        `**And one limit that does not move: AI never writes the final number alone.** A quantity always has a person’s name beside it. If your data must not leave, a private AI can run on your servers: see [our work on AI](${L.ai}).`,
      ] },
      { heading: 'How inventory software is built, proof after proof', body: [
        `You do not start with dashboards. You start with one aisle. Each step ends with something you can see and dispute.`,
      ], preOrdered: [
        `**One aisle, counted twice, by two teams.** Proof: the two lists side by side, and the same differences explained. If they cannot be explained, we stop and look.`,
        `**The unit.** Proof: ten trap items, open cartons included, and the right number of pieces every time.`,
        `**The zones.** Proof: one team tries to take a zone already taken, another leaves a bay empty, and the screen tells the truth in both cases.`,
        `**Aeroplane mode.** Proof: three zones counted without a network, three zones received, none in duplicate.`,
        `**The cut-off.** Proof: a delivery comes in during the count, and no false difference appears.`,
        `**The second count and the signature.** Proof: the approver closes, and nobody can touch a line any more without leaving a trace.`,
        `**The link with your software.** Proof: the approved differences arrive only once, even when sent twice.`,
        `**A real day of counting, on a small depot.** Proof: in the evening, a list of differences with causes, and nobody asking “where?”.`,
      ], after: [
        `Equipment can wait until the end, or go first if it is your real question. **It is the same application, with another question.** The two are not built at the same time.`,
      ] },
      { heading: 'Ready product, function already there, or an application of your own', body: [
        `First look at what you have.`,
      ], list: [
        `**Your stock software has an inventory function.** Try it on one aisle, with the questions of this page. Often it is enough, and nobody had ever opened it.`,
        `**A ready product suits you** if your items are simple and if the export gives you all your lines back. Mini-markets and pharmacies have their own tools: see [software for mini-markets](${L.superetteList}) and [the stock of a pharmacy](${L.pharma}).`,
        `**An application built for you** is justified when your units are unusual, when several depots count together, when you have both stock and equipment to count, or when your current software can neither hide a number nor work without a network.`,
      ], after: [
        `There is also a good compromise: keep your software, and add only a counting application that reads and hands back. It is small, and it is often where the pain is.`,
      ] },
      { heading: 'One page to send to any company', body: [
        `Write it in your own words. Three companies will then answer the same question, and you will be able to compare.`,
      ], preOrdered: [
        `**What is counted:** stock, equipment, or both. Roughly how many references, how many objects.`,
        `**Where:** the number of places, a map drawn by hand, a photo of the most difficult aisle.`,
        `**Who counts:** how many people, in which language, with which phones.`,
        `**The trap units:** cartons, metres, kilos, opened packs. Three real examples.`,
        `**The codes:** what has one, what has none, a photo of your worst label.`,
        `**The network:** where it stops.`,
        `**The current software,** its version, and the person who knows it.`,
        `**The last stocktake:** what went wrong, in five lines.`,
        `**Who approves,** and what you still want to be able to read in a year.`,
        `**The first proof you want to see.** Our suggestion: one aisle, two teams.`,
      ], after: [
        `To turn this page into a full document and compare the answers, see [the specification and the three quotes](${L.cahier}).`,
      ] },
      { heading: 'The best companies to develop inventory software in Algeria', body: [
        `This page ranks nobody. It sends you to lists that quote their sources, then gives you the same questions for everyone.`,
      ], list: [
        `**If a product may already exist:** the [stock management products](${L.stockList}) and the [ERP products](${L.erpList}).`,
        `**For an application of your own:** [custom software development](${L.surMesure}).`,
        `**For the counting application on a phone:** the [mobile application development companies](${L.mobiles}).`,
        `**For the network, the computers and the installation:** the [IT companies](${L.info}).`,
        `**For equipment that also needs maintenance:** the [maintenance management products](${L.gmaoList}).`,
      ], after: [
        `And seven questions to ask each of them, ours included.`,
      ], ordered: [
        `**“Show me two teams taking the same zone.”**`,
        `**“Where is it written that 12 means 12 cartons?”**`,
        `**“Does the counter see the expected number?”** Ask to hold the phone.`,
        `**“A truck arrives at 11. What happens?”** An answer that starts with “you must close” is too short.`,
        `**“Aeroplane mode, please.”** And watch.`,
        `**“What do you send into my software, and when?”**`,
        `**“In whose name are the code, the accounts and the data?”** In yours, in writing.`,
      ] },
      { heading: 'Symloop: we start with one aisle', body: [
        `Symloop is a software company in Algiers and Sétif. More than 100 projects delivered. It builds custom software, iOS and Android applications, web platforms, SaaS and AI systems.`,
        `Here is what you receive with us.`,
      ], list: [
        `**A written scope before starting:** the places, the units, the roles, the rules of the second count, and what is not in the first version.`,
        `**A demonstration every two weeks,** with your items, including the open carton and the label nobody can read.`,
        `**The code and the accounts in your name.**`,
        `**A private AI if you need one,** on your servers or in Europe.`,
        `**A 5.0 rating on Clutch,** which you can read for yourself.`,
      ], after: [
        `See our work on [software development](${L.soft}) and [mobile applications](${L.mobile}). Or [write to us](${L.contact}) with a photo of your most difficult aisle and the story of your last stocktake. If the function of your current software is enough, we will tell you.`,
      ] },
      { heading: 'Frequently asked questions', faq: [
        { q: 'What is inventory software?', a: `It is an application that organises a count and keeps the proof of it: the place, the item, the quantity, the unit, the person and the time. It then compares with what was expected, has the differences explained and has them approved. It serves for stock or for equipment.` },
        { q: 'What is the difference with stock management software?', a: `Stock software records what comes in and goes out and works out how many there should be. Inventory software says how many there really are, on the day you count. Some products do both. Try the inventory function of yours on one aisle before looking for another.` },
        { q: 'How do you do a stocktake without mistakes?', a: `Tidy up the day before, cut the place into zones, take a photo of the theoretical stock at a written time, count without showing the expected number, note the unit, have doubtful lines recounted by another team, then explain and approve each difference.` },
        { q: 'Is there free inventory software?', a: `Yes. There are free phone apps and open-source products, for stock and for equipment. Check above all the work without a network, Arabic, the possibility to hide the expected quantity and the export of every line. Also decide who installs it and backs it up.` },
        { q: 'Can a stocktake be done with Excel?', a: `Yes, for a single place, one or two people and a few hundred references. Write one line per count, with the time, the zone, the cartons, the pieces and the name. Beyond that, with several teams, codes to scan or aisles without a network, an application prevents duplicates and omissions.` },
        { q: 'Is a phone enough to scan barcodes?', a: `Often, yes. The camera of a phone reads common barcodes and QR codes, even without a connection if the application is made for it. A terminal with a trigger becomes interesting when people scan for hours, with gloves, high up or on damaged labels.` },
        { q: 'Does the inventory app work without internet?', a: `It must, because many depots have no network at the back. The list of items comes down in the morning, each line is kept in the phone, then sent when the network returns. Test it in aeroplane mode with three zones before choosing.` },
        { q: 'How do you make an inventory of the equipment of a school or an office?', a: `Stick a tag on each object and one on each door. Scan the room, then the objects. Each one receives a result: in place, elsewhere, not found, or found but unknown. Also note the holder, the condition and a photo if the condition has changed.` },
        { q: 'Can the application be in Arabic and in French?', a: `Yes. Each counter chooses a language and everyone works on the same data. Ask to see the screen in Arabic with your real item names, because reading direction, digits and mixed names are where badly translated applications give themselves away.` },
        { q: 'Do you have to close the shop for a stocktake?', a: `Not necessarily. With a rolling count, one zone is counted at a time, early in the morning, and each bay comes back regularly. If you count everything in one day, a cut-off time and a basket for later movements let you receive a truck without creating false differences.` },
        { q: 'Is a stocktake compulsory for my company?', a: `This page explains how to count, not what is required of you. Ask your accountant, who will tell you what applies to your case, on which date and in which form. Also ask which documents to keep, before you choose any software.` },
        { q: 'What is the best company to develop inventory software in Algeria?', a: `The one that starts with an aisle counted twice, asks for the unit before the number, hides the expected quantity and knows what to do with a truck that arrives at 11. Compare three companies with the seven questions of this page. Symloop, in Algiers and Sétif, answers the same questions.` },
      ] },
    ],
    pullQuotes: [
      { after: 2, text: 'A total remembers nothing.' },
      { after: 9, text: 'Between an expected number and a counted number, there must be a wall.' },
      { after: 16, text: '“Not found” is not “stolen”. It is a waiting state.' },
    ],
    cta: { eyebrow: 'From the first zone to the signed list', title: 'Which aisle does nobody want to count?', body: 'Send us its photo, a label nobody can read and the story of your last stocktake. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. Written scope before starting, a demonstration every two weeks, code and accounts in your name.' },
    related: { label: 'Read next', items: [
      { href: L.stock, kind: 'Stock', name: 'Wrong stock: the journal of movements, day after day' },
      { href: L.rfid, kind: 'RFID', name: 'RFID software: when a barcode is enough' },
      { href: L.entrepot, kind: 'Depot', name: 'Organising a depot: addresses, paths, errors' },
      { href: L.parc, kind: 'IT', name: 'Managing company computers: who has what' },
      { href: L.excel, kind: 'Excel', name: 'Turning an Excel file into an application' },
      { href: L.horsligne, kind: 'Field', name: 'Offline application: local database and queue' },
    ] },
  },
  ar: {
    kind: 'الجرد · مناطق وفرق عدّ وفوارق ومخزون وعتاد · الجزائر · 2027',
    title: 'برنامج جرد في الجزائر (2027): المناطق وفرق العدّ والفوارق، للمخزون والعتاد، من أجل مجموع يمكن تصديقه',
    dek: 'برنامج الجرد يخدم يوماً واحداً: اليوم الذي تغلقون فيه لكي تعدّوا. لا يقول كم يجب أن يكون العدد، بل يقول كم هو فعلاً، ومن عدّه، ولماذا يمكن تصديقه. إليكم كيف، مع مستودع للوازم الكهرباء، و24 رفّاً، وشاحنة تصل في الوقت غير المناسب.',
    publishedAt: 'ديسمبر 2026', readTime: '24 دقيقة قراءة', author: 'Symloop', about: ['برنامج جرد', 'تطبيق جرد', 'جرد المخزون', 'جرد المخازن', 'برنامج جرد المخازن للاندرويد', 'جرد العتاد', 'العدّ الأعمى', 'فوارق الجرد', 'الجرد بالرمز الشريطي', 'الجرد على Excel', 'برنامج جرد مجاني', 'برنامج جرد في الجزائر'],
    intro: [
      `**برنامج الجرد يجيب عن سؤال لا يطرحه برنامج المخزون أبداً: كم العدد فعلاً، ومن عدّه، وهل يمكن تصديقه؟** أما برنامج المخزون فيحسب كل يوم كم يجب أن يكون العدد. وهذا عمل آخر.`,
      `ربما أنتم صاحب العمل أو المسؤول الذي يغلق المستودع يوماً كاملاً ثم يخرج برقم لا يصدّقه أحد. أو مدير مدرسة أو عيادة أو مكتب، يُطلب منه أن يقول أي عتاد موجود، وأين هو، وعند من. أو مسؤول المعلوماتية الذي عليه أن يربط هذا العدّ بالبرنامج الموجود. هذه الصفحة تخاطبكم أنتم الثلاثة.`,
      `**ما لا تفعله هذه الصفحة.** لا تعطي سعراً ولا مدة إنجاز ولا قيمة للمخزون ولا نصيحة محاسبية. وإذا كنتم تتساءلون هل الجرد إلزامي عليكم، وفي أي تاريخ، فالشخص المناسب هو محاسبكم. هنا نتحدث عن طريقة العدّ. تاجر الجملة والمدرسة وكل أرقامهما مثال مركّب. أما الصفحات الرسمية المذكورة فقد قرأناها في ديسمبر 2026.`,
    ],
    sections: [
      { heading: 'السابعة مساءً، والستار مغلق: 132 قطعة ناقصة', body: [
        `هذا مشهد مركّب للمثال. تاجر جملة في لوازم الكهرباء يُنزل الستار يوم خميس. بكرات كابلات، وقواطع، ومقابس، ومصابيح. أربعة ممرات في كل منها ستة رفوف: 4 × 6 = 24. وفرق من شخصين، وأوراق وأقلام وإبريق قهوة.`,
        `ينتظر برنامج المخزون 2400 قطعة. وفي المساء تُجمع الأوراق: 2268. النقص إذن 2400 − 2268 = 132.`,
        `يسأل صاحب العمل: «أين؟» صمت. يقول أحدهم إن الممر D ربما كان للفريق الآخر. ويتذكّر آخر شاحنة. وعلى ورقة رقم 12، ولا شيء بجانبه. الوقت متأخر. يكتبون «فارق جرد»، ويصحّحون المجموع، ويعودون إلى بيوتهم.`,
        `**وفي الغد يصبح المخزون خاطئاً بطريقة جديدة.** ضاع يوم من المبيعات لاستبدال شكّ بشكّ آخر. المشكلة ليست أن الناس يعدّون بشكل سيّئ. المشكلة أن المجموع لا يتذكّر شيئاً.`,
      ] },
      { heading: 'برنامج الجرد: أبسط تعريف', body: [
        `**تطبيق الجرد ينظّم العدّ ويحتفظ بدليله: أي مكان، وأي سلعة، وأي كمية، وأي وحدة، ومن عدّ، وفي أي ساعة.** ثم يقارن بما كان منتظراً، ويطلب التوقيع على الفوارق.`,
        `كثيراً ما تختلط ثلاث أدوات. إليكم كيف نميّز بينها.`,
      ], list: [
        `**برنامج المخزون** يسجّل ما يدخل وما يخرج. ويجيب عن: كم يجب أن يكون العدد؟ إذا كان يخطئ كل يوم، فابدؤوا به، مع [سجل الحركات](${L.stock}).`,
        `**برنامج الجرد** يقود يوم العدّ. ويجيب عن: كم العدد الموجود؟ قد يكون وظيفة داخل الأول، أو تطبيقاً مستقلاً.`,
        `**جرد العتاد** لا يعدّ كميات، بل يتحقق من حضور: هل هذا الحاسوب بالذات هنا، وعند من؟ نصل إليه في النصف الثاني.`,
      ], after: [
        `يبقى جرد المخازن عمل أرجل وعيون. لا يوجد برنامج يعدّ مكانكم. إنه يمنع فقط أن يضيع العمل بين الرفّ والمجموع.`,
      ] },
      { heading: 'خمسة جروح مخفية في مجموع واحد', body: [
        `نعود إلى القطع الـ 132. بما أننا نحن من ركّب المثال، نستطيع أن نفتحه. هذا ما حدث خلال النهار.`,
      ], preOrdered: [
        `**الممر A عُدّ مرتين.** إنه قريب من الباب، ومرّ به فريقان. يزيد المجموع 360 قطعة.`,
        `**الممر D لم يعدّه أحد.** ظنّ كل فريق أنه للآخر. ينقص المجموع 480 قطعة.`,
        `**ورقة تقول «12».** كانت 12 كرتوناً، في كل واحد 10 قواطع، أي 120 قطعة. ينقص المجموع 120 − 12 = 108.`,
        `**وصلت شاحنة عند الساعة 11:10.** رُتّب 96 مصباحاً ثم عُدّ، بينما المخزون المنتظر يعود إلى الصباح. يزيد المجموع 96.`,
        `**رأى أحد العمال الرقم المنتظر، 40، فنسخه.** كان على الرفّ 28 مقبساً. لا يتحرّك المجموع، وهناك 40 − 28 = 12 قطعة ناقصة دون أن يعرف أحد.`,
      ], after: [
        `احسبوا: 2400 + 360 − 480 − 108 + 96 = 2268. كل شيء هنا. والآن الجزء المحرج. **النقص ليس 132 قطعة، بل 12، وهي في السطر الوحيد الذي بدا سليماً تماماً.**`,
        `لكل جرح علاج، وكل علاج شيء محدّد يفعله التطبيق. مناطق لها حالة. ووحدة نسأل عنها مع التغليف. وساعة توقيف. ورقم منتظر لا نُظهره. وعدّ ثانٍ حيث يفيد. فلنأخذها بترتيب النهار.`,
      ] },
      { heading: 'اليوم السابق مهمّ بقدر يوم الجرد', body: [
        `يبدأ جرد المخزون في اليوم السابق، بمكنسة. فما رُتّب بشكل سيّئ سيُعدّ بشكل سيّئ، على الورق كما على الهاتف.`,
      ], preOrdered: [
        `**رتّبوا.** سلعة واحدة في مكان واحد إن أمكن. والكراتين المفتوحة في الأمام. والمرتجعات والمكسور في زاوية لها اسم، لا «هناك».`,
        `**ضعوا ملصقاً على كل ما ليس له رمز.** يكفي ملصق داخلي عليه رقم. في يوم العدّ يكون الوقت قد فات.`,
        `**ثبّتوا قائمة السلع.** لا نضيف مرجعاً ولا نغيّر اسماً ولا ندمج شيئاً في ذلك اليوم.`,
        `**قسّموا المكان إلى مناطق.** المنطقة هي ما ينهيه فريق واحد دون استراحة: رفّ أو خزانة أو منصة. ألصقوا اسمها عليها بخطّ كبير، مع رمز يُمسح.`,
        `**شكّلوا الفرق،** ودعوها تعدّ رفّاً واحداً للتدريب. ستأتي الأسئلة في ذلك المساء، لا في التاسعة من صباح الغد.`,
        `**قولوا ما لا يُعدّ:** عتاد أعاره مورّد، وطلبية دفع زبون ثمنها من قبل، وكرتون سيُرمى.`,
        `**لا تطبعوا شيئاً، أو تقريباً لا شيء.** مخطط للمناطق عند المدخل. وورقة احتياطية لكل فريق، إذا سقط هاتف.`,
      ], after: [
        `إذا لم تكن لرفوفكم عناوين بعد، فافعلوا ذلك أولاً. الطريقة في [كيف تنظّمون مستودع تخزين](${L.entrepot}). وعن مقاس الملصقات وطباعتها، انظروا [الطباعة من تطبيقكم](${L.imprimer}).`,
      ] },
      { heading: 'مناطق لها حالة، بدل أشخاص لديهم شكّ', body: [
        `«الجميع يبدأ من الباب» تبدو طريقة فعّالة. وفي الواقع، تُعدّ الممرات الأولى بحماس، وأحياناً مرتين. أما آخر المستودع فتعدّه الإشاعة.`,
        `**اختاروا طريقة لتقسيم المستودع، وانظروا إلى النوافذ.** النافذة المضاءة رفّ معدود.`,
      ], visual: 'facade', after: [
        `مع الانطلاق من الباب، هناك 12 رفّاً عُدّت مرة واحدة، و6 مرتين، و6 لم تُعدّ أبداً. هذا الخطأ وحده يعطي 2400 + 360 − 480 = 2280.`,
        `وانظروا خاصة إلى الأوراق حسب الرفّ. رفّان عُدّا مرتين، وثلاثة نُسيت، والمجموع 2400، وهو المنتظر تماماً: 270 قطعة زائدة و270 ناقصة. **المجموع الصحيح لا يثبت أن العدّ صحيح.** في هذه الحالة عدد الرفوف الخاطئة 2 + 3 = 5، والجميع يعود إلى بيته راضياً.`,
        `أما مع المناطق، فلكل رفّ حالة واحدة لا غير.`,
      ], ordered: [
        `**للعدّ.** لم يصل إليه أحد بعد.`,
        `**قيد العدّ.** أخذه فريق واسمه عليه. وإذا مسح فريق آخر المنطقة قرأ: «قيد العدّ من طرف سمير ولينا».`,
        `**معدود.** مسح الفريق ملصق النهاية. والرفّ الفارغ يُعلَن أيضاً بزرّ واحد: «لا شيء هنا». فلا تتشابه بعد ذلك منطقة فارغة ومنطقة منسية.`,
        `**يُعاد عدّه.** هناك شيء لا يستقيم، والتطبيق يقول ما هو.`,
        `**مغلق.** لا أحد يكتب فيه بعد ذلك دون سبب واسم.`,
      ] },
      { heading: 'شاشة العدّ: أشياء قليلة بالترتيب الصحيح', body: [
        `من يعدّ واقف، ويده على كرتون، والضوء ضعيف. يجب أن تكفيه شاشة من ستّ حركات.`,
      ], preOrdered: [
        `**مسح المنطقة.** يعرف التطبيق أين هو. ولا يكتب أحد «الرفّ B1».`,
        `**مسح السلعة.** يظهر الاسم والصورة. وإذا كانت الصورة لا تشبه الشيء الذي في يده، يتوقف.`,
        `**اختيار الوحدة.** كرتون أو قطعة أو متر أو كيلوغرام. ولا تُترك ضمنية أبداً.`,
        `**إدخال الكمية،** بأرقام كبيرة. ولوحة مفاتيح تقبل «6 × 4» توفّر حساباً ذهنياً في كل رفّ.`,
        `**قول «لست متأكداً».** زرّ حقيقي، دون خجل. يرسل السطر إلى العدّ الثاني بدل أن يدفنه.`,
        `**أخذ صورة** إذا كان الملصق غير مقروء، أو الكرتون متضرّراً، أو السلعة مجهولة.`,
      ], after: [
        `وهناك شيء سابع لا يُرى: كل سطر يحتفظ باسم من عدّ، وبالهاتف، وبالساعة. **التصحيح يضيف سطراً ولا يمحو القديم.**`,
        `ويجب أن تتكلم الشاشة لغة من يعدّ. واجهة بالعربية وأخرى بالفرنسية، على البيانات نفسها وفي اليوم نفسه، أمر عادي في الجزائر. أما مشاكل اتجاه القراءة والأرقام وأسماء المنتجات فتجدونها في [تطبيق بالعربية والفرنسية](${L.arabe}).`,
      ] },
      { heading: '«12»: كراتين أم قطع أم كرتون مفتوح؟', body: [
        `هذا أكثر الجروح شيوعاً. من عدّ يعرف جيداً ما رآه، لكن الورقة لم تحتفظ إلا بالرقم.`,
        `**غيّروا معنى «12».** المرجع هو نفسه دائماً: قاطع كهربائي يباع بكراتين من 10.`,
      ], visual: 'douze', after: [
        `اثنا عشر كرتوناً مغلقاً تساوي 12 × 10 = 120 قطعة. وأحد عشر كرتوناً كاملاً مع كرتون مفتوح بقيت فيه 4 قطع: 11 × 10 + 4 = 114. وتسعة كراتين وثلاث قطع مفردة: 9 × 10 + 3 = 93. وأحياناً تعني 12 فعلاً 12. **أربع حقائق، وكتابة واحدة.**`,
        `لذلك يطلب التطبيق رقمين لا رقماً واحداً: كم كرتوناً، وكم قطعة. والكرتون المفتوح يُحسب دائماً بالقطع. والتطبيق هو الذي يضرب.`,
        `وقد يساعد الرمز الشريطي إذا كان معدّاً جيداً. في نظام GS1، [لكل مستوى تغليف رقم GTIN خاص به: القطعة وعلبة الأربع والكرتون لا تحمل الرقم نفسه](${L.gs1}). فيصبح مسح الكرتون يعني «كرتون». لكن ليس كل مورّديكم يفعلون ذلك، وقد يحمل الكرتون أحياناً رمز القطعة. **تحقّقوا بعشر سلع حقيقية قبل أن تثقوا بذلك.** وعن المحلات التي تباع فيها السلعة بوحدات عدة، انظروا [برنامج محل الخردوات ومواد البناء](${L.quinca}).`,
      ] },
      { heading: 'الكابل بالمتر والبراغي بالوزن', body: [
        `لا يُعدّ كل شيء على الأصابع. لا أحد يفتح بكرة كابل كاملة من أجل الجرد. ولا أحد يعدّ البراغي.`,
      ], list: [
        `**الكابل.** يُكتب الطول المتبقي على البكرة عند كل قطع. وفي يوم العدّ نقرأ هذا الرقم ونسجّله على أنه «مقروء» لا «مقيس». والبكرة التي لا علامة عليها تذهب إلى العدّ الثاني.`,
        `**البراغي والقطع الصغيرة.** نزنها. مثال مركّب: الصندوق يزن 1240 غراماً، والصندوق الفارغ 40 غراماً. وزن البراغي 1240 − 40 = 1200 غرام. ومئة برغي تزن 240 غراماً. إذن 1200 ÷ 240 = 5، ثم 5 × 100 = 500 برغي. ويحتفظ التطبيق بالأوزان الثلاثة، لا بالرقم 500 وحده.`,
        `**العلب المفتوحة.** قاعدة واحدة للجميع: إما نعدّ ما بقي، أو نكتب «مفتوحة». المهم أن تكون القاعدة مكتوبة من قبل.`,
      ], after: [
        `الكمية الموزونة أو المقروءة على ملصق ليست بقوة الكمية المعدودة. **يكتب التطبيق كيف حصلنا على الرقم،** فيعرف المسؤول أين ينظر. وفي المهن التي يكون فيها الوزن هو كل شيء، مثل الذهب، تجدون الجرد بالوزن في [برنامج محل المجوهرات](${L.bijou}).`,
      ] },
      { heading: 'سلعة بلا رمز، أو برمز جارتها', body: [
        `هناك مفاجأتان تنتظران دائماً في آخر المستودع.`,
        `**السلعة التي لا رمز لها.** نلصق عليها ملصقاً داخلياً برقم خاص بكم. ويجب ألا يشبه هذا الرقم رمز المصنّع: بداية واضحة، مثل «INT-0382»، تمنع أي خلط. وإذا كانت القطعة صغيرة جداً، يوضع الملصق على الصندوق أو على الرفّ.`,
        `**الرمز المشترك.** منتجان ورمز واحد. المقبس الأبيض والمقبس العاجي، لأن المورّد لم يغيّر الملصق. يصفر القارئ، ويبدو كل شيء عادياً، ويختار التطبيق في صمت. وهذا أسوأ جواب.`,
      ], list: [
        `**الرمز الذي يؤدي إلى سلعتين يطرح سؤالاً،** مع صورتين. ومن يعدّ هو الذي يختار.`,
        `**الرمز المجهول لا يوقف العمل.** نأخذ صورة وكمية ومكاناً ونواصل. وسيحسم شخص الأمر في المكتب.`,
        `**لا أحد يضيف سلعة جديدة من الممر.** بل نكتب «للتعرّف عليها». وإلا أنهيتم اليوم بثلاث بطاقات للمصباح نفسه.`,
      ] },
      { heading: 'العدّ الأعمى: لماذا نخفي الرقم المنتظر', body: [
        `تخيّلوا: تُظهر الشاشة «المنتظر: 40». الساعة الخامسة مساءً. ويبدو الرفّ ممتلئاً. فتكتبون 40. الجميع سيفعل ذلك، وليس هذا غشّاً. إنه تعب، والجواب مكتوب سلفاً أمام العين.`,
        `**العدّ الأعمى يعني ألا نُظهر هذا الرقم لمن يعدّ.** تقول الشاشة: «مقبس أبيض، كم العدد؟» ولا شيء أكثر. وإذا كتب 28، لا يصرخ التطبيق «خطأ!»، بل يشكره، ويحتفظ بالفارق لشخص آخر.`,
        `واحذروا التسريب الصغير. إذا سأل التطبيق «هل أنتم متأكدون؟» فقط حين يختلف الرقم، فسيفهم العامل اللعبة بسرعة. **اطلبوا التأكيد عشوائياً، أو لا تطلبوه أبداً.**`,
        `وبعض البرامج المعروفة فيها جزء من هذه الفكرة. ففي ERPNext مثلاً، وضع المسح في تسوية المخزون [لا يجلب الكمية الموجودة، ويضيف السلع الممسوحة واحدة واحدة](${L.erpnext}). اسألوا صاحب برنامجكم: «هل يرى من يعدّ المخزون النظري؟ وهل يمكن إخفاؤه؟»`,
        `أما المسؤول فيرى كل شيء، لأنه يحتاج إلى الرقمين ليقرّر. إنها مسألة دور، لا مسألة سرّ.`,
      ] },
      { heading: 'العدّ الثاني: أين، ومن يقوم به', body: [
        `إعادة عدّ كل شيء تُتعب الجميع. وعدم إعادة أي شيء يترك الأخطاء تمرّ. فنختار إذن، بقواعد مكتوبة قبل ذلك اليوم.`,
        `**حدّدوا قواعدكم في الشكل.** إنه المستودع نفسه، وفيه 6 أخطاء وضعناها بأنفسنا.`,
      ], list: [
        `**فارق كبير** بين المعدود والمنتظر.`,
        `**سلعة مهمة،** غيابها يوقف زبوناً أو ورشة بناء.`,
        `**سلعة يكثر فيها الخطأ:** نموذجان متشابهان، أو قطع صغيرة، أو تغليف مضلّل.`,
        `**عامل جديد.** ليس هذا لوماً. إنها مرته الأولى.`,
      ], visual: 'second', after: [
        `مع فارق كبير وسلعة مهمة، نكتشف 4 أخطاء من 6 بإعادة عدّ 8 رفوف من 24.`,
        `أضيفوا «يكثر فيها الخطأ»: 10 رفوف و5 أخطاء. وأضيفوا «عامل جديد»: 13 رفّاً، ويبقى عدد الأخطاء المكتشفة 5. في ذلك اليوم لم يرتكب الجديد أي خطأ إضافي. يحدث هذا، وتبقى القاعدة جيدة.`,
        `**خطأ واحد يفلت من القواعد الأربع، في C6.** فارق صغير، في سلعة عادية، عدّها شخص متمرّس. لا يوجد نظام صادق يعدكم باكتشاف كل شيء. وبعضهم يضيف رفّاً أو رفّين بالقرعة، وهي عادة حسنة.`,
        `وثلاثة مبادئ تجعل هذا المرور الثاني مفيداً.`,
      ], ordered: [
        `**فريق آخر.** الشخص نفسه يعيد الخطأ نفسه، بثقة أكبر.`,
        `**لا يعرف الرقم الأول.** وإلا لم يكن عدّاً، بل موافقة.`,
        `**إذا اختلف الاثنان، يذهب شخص ثالث ليرى.** وهو لا يحسب المتوسط. فبين 40 و28، ليست الحقيقة 34.`,
      ] },
      { heading: 'شاحنة الساعة 11: هل نغلق البوابة؟', body: [
        `أخبرتم الجميع، ومع ذلك وصلت الشاحنة. أمام السائق أربع توصيلات أخرى، ولن يعود غداً. ماذا تفعلون؟`,
        `**نأخذ صورة للمخزون النظري عند ساعة مكتوبة.** نسمّيها ساعة التوقيف. كل ما تحرّك قبلها موجود في الصورة. وكل ما يتحرّك بعدها يوضع في سلة منفصلة، مع ساعته. ونبدأ العدّ بعد الصورة، لا قبلها أبداً.`,
        `**حرّكوا ساعة الصورة.** مصباح واحد، وست حركات، ورفّ يُعدّ عند الساعة 16:00.`,
      ], visual: 'photo', after: [
        `صورة عند الساعة 8:00: المنتظر 108 − 30 − 18 = 60 مصباحاً. وعند الساعة 16:00 نعدّ 156. من دون توقيف، تظهر زيادة 156 − 60 = 96 مصباحاً، وتضيع أمسية في تفسيرها. ومع السلة يستقيم كل شيء: 60 + 96 = 156.`,
        `ولاحظوا هذه المصادفة القاسية. في السلة مرتجع من 20، وشاحنة من 96، وخروجان من 12 ومن 8: 20 + 96 − 12 − 8 = 96. تشبه النتيجة حمولة الشاحنة، لكن الحركات كانت أربعاً.`,
        `صحيح أن تأخير الصورة يُفرغ السلة. فعند الساعة 15:00 لا يبقى فيها شيء. لكن العمال الموجودين منذ الساعة 8:00 انتظروا، وعدد ساعات انتظارهم 15 − 8 = 7. **ساعة توقيف مكتوبة بوضوح خير من بوابة مغلقة.**`,
        `أما الشاحنة نفسها، فلها حلّان، بهذا الترتيب.`,
      ], ordered: [
        `**رصيف الانتظار.** تبقى البضاعة في منطقة اسمها «وصلت بعد التوقيف»، مع شريط ولافتة. لا أحد يعدّها ولا أحد يرتّبها.`,
        `**الحركة المؤرّخة.** إذا كان لا بدّ من ترتيبها أو بيعها، نكتب ذلك فوراً مع الساعة، ويقارنها التطبيق بالساعة التي عُدّ فيها الرفّ.`,
      ] },
      { heading: 'الفوارق: خمسة أسباب، نبحث عنها بهذا الترتيب', body: [
        `انتهى العدّ، وبقيت قائمة من الفوارق. هنا يتحوّل الجرد إلى محاكمة، وهذا مؤسف، لأن لمعظم الفوارق تفسيراً مملاً.`,
        `**ابحثوا من الأكثر حدوثاً إلى الأندر، ومن الأسهل إلى الأطول.**`,
      ], preOrdered: [
        `**الوحدة الخاطئة.** هل يشبه الفارق مضاعفاً للكرتون؟ 108 مع كراتين من 10 توحي بأن 12 كرتوناً كُتبت على أنها 12 قطعة.`,
        `**المكان الخاطئ.** نقص في رفّ وزيادة في رفّ آخر. انظروا إلى الاثنين معاً.`,
        `**الحركة المنسية.** توصيلة استُلمت ولم تُسجَّل، أو مرتجع وُضع هناك، أو خروج مستعجل يوم الثلاثاء.`,
        `**المرجع المختلط.** خمسة عشر مقبساً أبيض ناقصة، وخمسة عشر مقبساً عاجياً زائدة. 15 − 15 = 0. لم يختفِ شيء، بل تبادلت الأسماء.`,
        `**ما هو ناقص فعلاً.** لا نصل إلى هنا إلا بعد الأربعة الأخرى.`,
      ], after: [
        `في المثال، يترك الجرد الذي أُعيد بالتطبيق 6 أسطر فيها فوارق. خمسة منها تجد سببها في هذه القائمة. 6 − 5 = 1. وتبقى المقابس: المنتظر 40، ووجد كل من الفريقين 28، إذن الغائب 40 − 28 = 12 قطعة. **يظهر أخيراً السؤال الحقيقي الوحيد في ذلك اليوم، وحده، في سطر واحد.**`,
        `ولا نضع اسماً بجانبه. يُظهر التطبيق من عدّ، لأننا نحتاج إلى أن نسأل. لكنه لا يقول من أخذ. **الفارق سؤال يُطرح على رفّ، لا على شخص.**`,
      ] },
      { heading: 'إغلاق الجرد: توقيع، ثم كتابة', body: [
        `لا ينتهي الجرد حين ينتهي العدّ. ينتهي حين يقول شخص نعم، سطراً بعد سطر.`,
      ], preOrdered: [
        `**لكل فارق سبب وقرار:** نصحّح، أو ننتظر، أو نواصل البحث، أو نعيد العدّ غداً.`,
        `**شخص واحد يوافق،** وليس هو من عدّ. وفوق حدّ تحدّدونه أنتم، يؤكّد شخص ثانٍ.`,
        `**عندها فقط نكتب في برنامج المخزون.** سطر لكل فارق موافَق عليه، مع رقم الجرد. لا مجموع جديد يمحو القديم.`,
        `**يُقفل الجرد.** وإذا ظهر خطأ بعد ذلك، نضيف تصحيحاً مؤرّخاً. ولا نعدّل ما كُتب.`,
      ], after: [
        `هذا الفصل موجود في برامج جيدة. يعرض Odoo مثلاً [الكمية المسجّلة والكمية المعدودة والفارق بينهما؛ ويُسجَّل العدّ أولاً، ثم يُطبَّق بخطوة منفصلة](${L.odoo}).`,
        `**فكّروا في من سيفتح الملفّ بعد سنة.** يجب أن يستطيع قراءة ما يلي دون أن يتصل بكم: ساعة الصورة، وقائمة المناطق وفرقها، والعدّين إن وُجد عدّان، والسبب مكتوباً بالكلمات، واسم من وافق، والصور. ويكفي لذلك ملفّ PDF وتصدير. أما «فارق متنوّع» فليس سبباً.`,
      ] },
      { heading: 'العدّ دون إنزال الستار', body: [
        `إغلاق يوم كامل يثقل على المبيعات وعلى المزاج. ومع المناطق، لا شيء يجبركم على عدّ كل شيء في اليوم نفسه.`,
        `**الجرد الدوري يأخذ منطقة واحدة في كل مرة.** في المثال، 6 رفوف كل أسبوع: 24 ÷ 6 = 4. فيعود كل رفّ مرة كل أربعة أسابيع. ونعدّ في الصباح الباكر، قبل أول طلبية، مع صورة لمخزون ذلك الرفّ وحده.`,
        `ولا تقتصر الفائدة على البقاء مفتوحين. فالفارق الذي نجده بعد ثلاثة أسابيع من الخطأ ما زال يمكن أن يُروى. أما الذي نجده بعد أحد عشر شهراً فلا.`,
        `واختيار الرفوف التي تُعدّ أكثر من غيرها، والصلة بحركات كل يوم، مشروحان في [المخزون الخاطئ في التطبيق](${L.stock}). وإذا طُلب منكم جرد سنوي، فاسألوا محاسبكم عمّا هو منتظر منكم.`,
      ] },
      { heading: 'جرد العتاد: حضور لا كمية', body: [
        `لنغيّر المكان. مدرسة أو عيادة أو مقرّ شركة أو ورشة بناء. لم يعد السؤال «كم قاطعاً؟». صار: **«ذلك الحاسوب، حاسوب القاعة 4، هل ما زال في القاعة 4؟»**`,
        `يسمّيه بعضهم الجرد المادي للأصول الثابتة. ولا تأخذ هذه الصفحة منه إلا العدّ. وهنا لا تعني عبارة «12 حاسوباً» شيئاً. كل غرض فريد وله رقمه الخاص. نتحقق من حضوره، ولا يوجد إلا أربعة أجوبة.`,
        `**اختاروا جواباً.** مدرسة، مثال مركّب: أربع قاعات، و20 شيئاً في القائمة.`,
      ], visual: 'materiel', after: [
        `14 شيئاً في مكانه، و3 في مكان آخر، و3 لم توجد: 14 + 3 + 3 = 20، والقائمة كاملة. وعدد الأشياء التي شوهدت 14 + 3 + 2 = 19، لأن شيئين كانا هناك دون أن يعرفهما أحد.`,
        `وانظروا ماذا كان سيعطي مجموع بسيط: المشاهَد 19 والمنتظر 20. «ينقص واحد.» **في الحقيقة هناك 3 أشياء نبحث عنها، و3 نعيدها إلى المخطط الصحيح، و2 نتعرّف عليهما.** 3 + 3 + 2 = 8 مهام صغيرة، بدل لوم.`,
      ] },
      { heading: 'بطاقة واحدة، ومكان، وشخص، وحالة', body: [
        `بطاقة الشيء تكفيها شاشة هاتف واحدة. لا تضيفوا إليها عشرين خانة لن يملأها أحد.`,
      ], list: [
        `**ملصق لكل شيء،** في الموضع نفسه لكل نوع. تحت الشاشة، أو خلف الكرسي. فلا يبحث عنه أحد.`,
        `**المكان:** المبنى والطابق والقاعة. وملصق على باب القاعة، نمسح به المكان قبل الأشياء.`,
        `**الحائز.** شخص، أو مسؤول عن القاعة. فالشيء الذي «للجميع» ليس لأحد.`,
        `**الحالة،** بثلاث كلمات أو أربع تُختار مسبقاً: جيّد، للإصلاح، خارج الخدمة. مع صورة حين تتغيّر.`,
        `**الرقم التسلسلي،** يُقرأ مرة واحدة يوم وضع الملصق. وهو ينقذ البطاقة إذا نُزع الملصق.`,
        `**التاريخ:** من كان عنده، ومتى انتقل من قاعة إلى أخرى، ومتى شوهد آخر مرة.`,
      ], after: [
        `أما الشيء الذي لم يوجد، فالترتيب واحد دائماً: آخر مكان، ثم آخر حائز، ثم ورشة الإصلاح، ثم قرار في تاريخ محدّد. **«لم يوجد» لا تعني «سُرق».** إنها حالة انتظار.`,
        `وبرنامج جرد العتاد المعلوماتي يذهب أبعد من ذلك، مع التراخيص والتحديثات ومغادرة موظف: انظروا [كيف تديرون أجهزة الشركة](${L.parc}). وعن كتب مدرسة، انظروا [إدارة المكتبة](${L.biblio}). وعن المثاقب والآليات التي تخرج وتعود، انظروا [تأجير المعدات](${L.location}).`,
      ] },
      { heading: 'هاتف أم جهاز بزناد؟', body: [
        `برنامج جرد المخازن للاندرويد يعمل جيداً على هاتف عادي، مع قراءة الرمز الشريطي بالكاميرا. ابدؤوا من هنا.`,
        `الكاميرا تقرأ الرموز الشائعة، حتى وهي مائلة. فأداة Google لأندرويد وiPhone مثلاً [تعمل على الجهاز نفسه دون اتصال، وتقرأ الرموز الخطية ورموز QR](${L.mlkit}). وتقدّم Apple أداتها التي [تبحث عن النص والرموز في الصورة المباشرة](${L.visionkit}).`,
      ], list: [
        `**الهاتف يكفي** للعتاد، ولمحل، ولمخزن متوسط الحجم، وللجرد الدوري. وهو يأخذ الصور أيضاً.`,
        `**الجهاز ذو الزناد يصير مفيداً** حين نمسح ساعات متتالية، أو بالقفازات، أو في الأعلى، أو في ممر مظلم، أو حين تكون الرموز صغيرة ومتضرّرة.`,
        `**وبينهما:** قارئ Bluetooth صغير على الإصبع أو في اليد، مربوط بالهاتف.`,
      ], after: [
        `والاختبار الصحيح بسيط. خذوا أبشع عشرين ملصقاً عندكم وامسحوها في آخر ممر وأكثره ظلاماً. لا على مكتب البائع.`,
        `ومن جهة البرنامج، يمكن لتطبيق أندرويد واحد أن يخدم الاثنين. ففي أجهزة Zebra خدمة اسمها DataWedge يمكنها أن [ترسل ما قُرئ إلى التطبيق المفتوح على الشاشة](${L.datawedge}). فاطلبوا أن يقبل التطبيق الكاميرا والزناد منذ البداية. وعن الهواتف المتواضعة والبطارية والتثبيت، انظروا [إنشاء تطبيق أندرويد](${L.android}). وإذا كنتم تحلمون بالعدّ دون التصويب نحو كل سلعة، فاقرؤوا أولاً [متى تستحق تقنية RFID](${L.rfid}).`,
      ] },
      { heading: 'في آخر الممر لا توجد شبكة', body: [
        `معدن وجدران سميكة وقبو. كثيراً ما تتوقف شبكة الواي فاي حيث تبدأ الكراتين. والتطبيق الذي يدور دون نهاية عند الرفّ D4 ستحلّ محلّه ورقة قبل الظهر.`,
      ], list: [
        `**قائمة السلع تنزل صباحاً** إلى كل هاتف، مع الصور المفيدة.`,
        `**كل سطر يُكتب أولاً في الهاتف،** ثم يُرسل حين تعود الشبكة. ويرى من يعدّ كم سطراً ينتظر.`,
        `**السطر المرسل مرتين يُحسب مرة واحدة.** لكل سطر رقمه.`,
        `**قد يأخذ فريقان دون شبكة المنطقة نفسها.** لا يستطيع التطبيق منع ذلك. بل يجب أن يراه عند عودة الشبكة، ويحتفظ بالعدّين، ويسأل.`,
        `**لا يُغلق اليوم** ما دام هاتف لم يسلّم كل ما عنده.`,
      ], after: [
        `الاختبار: وضع الطيران، وثلاث مناطق معدودة، ثم نعيد الشبكة. يجب أن تصل المناطق الثلاث بساعاتها الحقيقية. والآلية مشروحة في [التطبيق دون اتصال](${L.horsligne}).`,
      ] },
      { heading: 'الجرد على Excel: إلى أي حدّ يكفي الجدول', body: [
        `لنقلها بصراحة: الجرد على Excel هو أحياناً الجواب الصحيح. محل واحد، وشخص أو شخصان، وبضع مئات من المراجع، ومكان واحد. جدول معدّ جيداً، وتنتهون هذا المساء.`,
        `هذا هو الجدول الذي ننصح به، دون أن نبيعكم شيئاً.`,
      ], preOrdered: [
        `**سطر لكل عدّ،** لا خانة لكل سلعة نكتب فوقها.`,
        `**ثمانية أعمدة:** الساعة، والمنطقة، والرمز، والسلعة، والكراتين، والقطع، ومن عدّ، وملاحظة.`,
        `**عمود محسوب** لمجموع القطع. فلا يضرب أحد في ذهنه.`,
        `**المخزون المنتظر في صفحة أخرى،** لا يفتحها من يعدّ.`,
        `**قائمة المناطق** مع حالتها، يمسكها شخص واحد.`,
      ], after: [
        `ويسمح Google Sheets بأن يعدّ أشخاص عدة: [يمكن أن يعمل حتى 100 شخص على ملفّ واحد في الوقت نفسه](${L.gsheets}). هذا أكثر من كافٍ. فالحدّ في مكان آخر.`,
        `**لا يعود الجدول كافياً** حين تكون هناك فرق عدة، أو ممرات بلا شبكة، أو رموز تُمسح، أو مستودعان، أو عدّ ثانٍ، أو شخص يفرز عموداً واحداً وينسى الأخرى. وإذا كان ملفّكم يقوم بمعظم العمل، فهو دفتر الشروط عندكم: انظروا [تحويل ملفّ Excel إلى تطبيق](${L.excel}).`,
      ] },
      { heading: 'برنامج جرد مجاني أو مفتوح المصدر: ما الذي يحسنه', body: [
        `هذه البرامج موجودة، وفيها الجيّد. برنامج الجرد المفتوح المصدر يُحمَّل ويُجرَّب، ويُظهر كيف حلّ آخرون المشكلة.`,
      ], list: [
        `**للعتاد،** يطلب Snipe-IT [بطاقة فريدة لكل شيء، ويقترح مراقبة تُمسح فيها البطاقات واحدة بعد أخرى](${L.snipe}).`,
        `**للمخزون،** توجد في أنظمة مثل ERPNext أو Odoo وظيفة للعدّ، ذكرناها أعلاه. تحقّقوا ممّا تشمله النسخة التي تأخذونها.`,
        `**التطبيقات المجانية للهاتف** تمسح وتصدّر قائمة. وقد يكفي ذلك لمحل صغير.`,
      ], after: [
        `قبل الاختيار، اقضوا ساعة مع رفّ حقيقي، واطرحوا هذه الأسئلة.`,
      ], ordered: [
        `**«هل يعدّ دون شبكة، وماذا يحدث حين تعود؟»**`,
        `**«هل توجد الشاشة بالعربية، وأسماء السلع أيضاً؟»**`,
        `**«هل يمكن إخفاء الكمية المنتظرة؟»**`,
        `**«هل يستطيع فريقان عدّ الرفّ نفسه دون أن يمحو أحدهما عمل الآخر؟»**`,
        `**«الكرتون والقطعة: خانتان أم خانة واحدة؟»**`,
        `**«هل أستطيع إخراج كل الأسطر، مع الساعة والاسم، في ملفّ؟»** إذا لم يكن في التصدير إلا المجموع، فدليلكم يبقى عندهم.`,
        `**«من يثبّته ويحفظ نسخه ويحدّثه؟»** مجاني عند التحميل لا يعني أنه بلا عمل.`,
      ] },
      { heading: 'ربط العدّ ببرنامج المخزون أو نظام ERP', body: [
        `هذا المقطع لمسؤول المعلوماتية. والخبر الجيد أن الرابط ضيّق. لا يحتاج تطبيق الجرد إلا إلى بابين.`,
      ], preOrdered: [
        `**يقرأ مرة واحدة، لحظة الصورة:** السلع ورموزها ووحداتها وتغليفها والمواقع، والمخزون النظري مع ساعته.`,
        `**ثم يقرأ الحركات** التي جاءت بعدها، ليملأ السلة.`,
        `**ويكتب في النهاية،** الفوارق الموافَق عليها فقط. سطر لكل سلعة ولكل مكان، مع رقم الجرد.`,
        `**الفارق المرسل مرتين يُطبَّق مرة واحدة.** فبرنامجكم يتعرّف على الرقم.`,
        `**وما يرفضه يبقى ظاهراً،** مع السبب: سلعة محذوفة، أو مكان مجهول، أو فترة مغلقة.`,
      ], after: [
        `**لا ترسلوا أبداً العدّ الخام إلى المخزون.** فالفريق الذي يصحّح سطراً ثلاث مرات سينشئ ثلاث حركات. أرسلوا النتيجة الموقّعة ولا شيء غيرها.`,
        `لا توجد API؟ ملفّ في الذهاب، وملفّ في الإياب، ومراقبة لعدد الأسطر. الطرق الممكنة في [ربط برنامج موجود](${L.api}). وإذا كنتم تغيّرون النظام في الوقت نفسه، فقوموا بالجرد أولاً. وإذا كنتم ما زلتم تبحثون عنه، فهذه [برامج إدارة المخزون](${L.stockList}) و[أنظمة ERP](${L.erpList}) الموجودة في الجزائر.`,
      ] },
      { heading: 'من يستطيع فعل ماذا في ذلك اليوم', body: [
        `أربعة أدوار تكفي في أغلب الأحيان.`,
      ], list: [
        `**من يعدّ** يرى منطقته، ويُدخل، ويصحّح أسطره ما دامت المنطقة مفتوحة. ولا يرى المخزون المنتظر.`,
        `**مشرف القاعة** يوزّع المناطق، ويرى الحالات، ويرسل إلى العدّ الثاني. ولا يغيّر أي رقم.`,
        `**من يقرّر** يقارن، ويكتب السبب، ويحسم الخلاف.`,
        `**من يوافق** يغلق الجرد ويسمح بالكتابة في المخزون. وليس هو الشخص السابق، إذا كان عددكم كافياً.`,
      ], after: [
        `في فريق صغير يقوم شخص واحد بدورين. لا بأس، بشرط أن يكون ذلك مكتوباً. **الجمع الوحيد الذي يجب تجنّبه: أن يعدّ الشخص السطر نفسه ويوافق عليه.** وللتوسّع، انظروا [الأدوار والصلاحيات وسجل التدقيق](${L.roles}).`,
      ] },
      { heading: 'الذكاء الاصطناعي: يقترح ولا يعدّ', body: [
        `قد يعرضون عليكم فيديو تعدّ فيه كاميرا رفّاً كاملاً. اسألوا ماذا يوجد خلف الصفّ الأول.`,
        `ومع ذلك، هناك ثلاثة مواضع يساعد فيها الذكاء الاصطناعي فعلاً.`,
      ], list: [
        `**قراءة ملصق قديم.** صورة، ونص نصفه ممحوّ، وثلاث سلع مقترحة. ومن يعدّ هو الذي يختار.`,
        `**اقتراح سبب.** «هذا الفارق مضاعف للكرتون.» «العدد نفسه زائد في الرفّ المجاور.» خيط للبحث، مع أسبابه.`,
        `**اختيار ما يُعاد عدّه،** حين تكون خلفكم عمليات جرد عدة وأخطاء تتكرّر.`,
      ], after: [
        `وفي ما عدا ذلك، القاعدة البسيطة أفضل. «فارق فوق الحدّ: نعيد العدّ.» «منطقة بلا ملصق نهاية: تبقى مفتوحة.» القاعدة تُشرح للفريق في جملة واحدة.`,
        `**وحدّ لا يتحرّك: لا يكتب الذكاء الاصطناعي الرقم النهائي وحده أبداً.** بجانب كل كمية اسم شخص. وإذا كان يجب ألا تخرج بياناتكم، فيمكن تشغيل ذكاء اصطناعي خاص على خوادمكم: انظروا [عملنا في الذكاء الاصطناعي](${L.ai}).`,
      ] },
      { heading: 'كيف يُبنى برنامج جرد، دليلاً بعد دليل', body: [
        `لا نبدأ بلوحات القيادة، بل بممر واحد. وتنتهي كل خطوة بشيء تستطيعون رؤيته والاعتراض عليه.`,
      ], preOrdered: [
        `**ممر واحد يعدّه فريقان، كلّ على حدة.** الدليل: القائمتان جنباً إلى جنب، والفوارق نفسها مفسَّرة. وإذا لم نستطع تفسيرها، نتوقف ونبحث.`,
        `**الوحدة.** الدليل: عشر سلع مخادعة، بما فيها الكراتين المفتوحة، والعدد الصحيح من القطع في كل مرة.`,
        `**المناطق.** الدليل: يحاول فريق أخذ منطقة مأخوذة، ويترك آخر رفّاً فارغاً، وتقول الشاشة الحقيقة في الحالتين.`,
        `**وضع الطيران.** الدليل: ثلاث مناطق معدودة دون شبكة، وثلاث مناطق وصلت، ولا واحدة مكرّرة.`,
        `**التوقيف.** الدليل: تدخل توصيلة في وسط العدّ، ولا يظهر أي فارق وهمي.`,
        `**العدّ الثاني والتوقيع.** الدليل: يغلق من يوافق، ولا يستطيع أحد بعدها لمس سطر دون ترك أثر.`,
        `**الربط ببرنامجكم.** الدليل: تصل الفوارق الموافَق عليها مرة واحدة، حتى لو أُرسلت مرتين.`,
        `**يوم جرد حقيقي في مستودع صغير.** الدليل: في المساء قائمة فوارق مع أسبابها، ولا أحد يسأل «أين؟».`,
      ], after: [
        `ويمكن للعتاد أن ينتظر النهاية، أو أن يأتي أولاً إذا كان هو سؤالكم الحقيقي. **إنه التطبيق نفسه مع سؤال آخر.** ولا يُبنى الاثنان في الوقت نفسه.`,
      ] },
      { heading: 'منتج جاهز، أو وظيفة موجودة عندكم، أو تطبيق خاص بكم', body: [
        `انظروا أولاً إلى ما عندكم.`,
      ], list: [
        `**في برنامج مخزونكم وظيفة جرد.** جرّبوها في ممر واحد، بأسئلة هذه الصفحة. كثيراً ما تكفي، ولم يفتحها أحد من قبل.`,
        `**المنتج الجاهز يناسبكم** إذا كانت سلعكم بسيطة وكان التصدير يعيد إليكم كل الأسطر. وللمتاجر الصغيرة والصيدليات أدواتها: انظروا [برامج السوبيرات](${L.superetteList}) و[مخزون الصيدلية](${L.pharma}).`,
        `**التطبيق المبني لكم** له ما يبرّره حين تكون وحداتكم خاصة، أو حين تعدّ مستودعات عدة معاً، أو حين يجب عدّ المخزون والعتاد، أو حين لا يستطيع برنامجكم الحالي إخفاء رقم ولا العمل دون شبكة.`,
      ], after: [
        `وهناك حلّ وسط جيد: احتفظوا ببرنامجكم، وأضيفوا فقط تطبيقاً للعدّ يقرأ ثم يعيد النتيجة. إنه صغير، وكثيراً ما يكون الألم في هذا الموضع بالذات.`,
      ] },
      { heading: 'صفحة ترسلونها إلى أي شركة', body: [
        `اكتبوها بكلماتكم. عندها تجيب ثلاث شركات عن السؤال نفسه، وتستطيعون المقارنة.`,
      ], preOrdered: [
        `**ما الذي يُعدّ:** مخزون أو عتاد أو الاثنان. وكم مرجعاً وكم شيئاً تقريباً.`,
        `**أين:** عدد الأماكن، ومخطط مرسوم باليد، وصورة لأصعب ممر.`,
        `**من يعدّ:** كم شخصاً، وبأي لغة، وبأي هواتف.`,
        `**الوحدات المخادعة:** كراتين وأمتار وكيلوغرامات وعلب مفتوحة. ثلاثة أمثلة حقيقية.`,
        `**الرموز:** ما له رمز وما ليس له، وصورة لأسوأ ملصق عندكم.`,
        `**الشبكة:** أين تتوقف.`,
        `**البرنامج الحالي،** ونسخته، والشخص الذي يعرفه.`,
        `**آخر جرد:** ما الذي ساء فيه، في خمسة أسطر.`,
        `**من يوافق،** وما تريدون أن تبقوا قادرين على قراءته بعد سنة.`,
        `**أول دليل تريدون رؤيته.** نقترح: ممر واحد وفريقان.`,
      ], after: [
        `ولتحويل هذه الصفحة إلى وثيقة كاملة ومقارنة الأجوبة، انظروا [دفتر الشروط وعروض الأسعار الثلاثة](${L.cahier}).`,
      ] },
      { heading: 'أفضل الشركات لتطوير برنامج جرد في الجزائر', body: [
        `لا ترتّب هذه الصفحة أحداً. إنها ترسلكم إلى قوائم تذكر مصادرها، ثم تعطيكم الأسئلة نفسها للجميع.`,
      ], list: [
        `**إذا كان المنتج موجوداً ربما:** [برامج إدارة المخزون](${L.stockList}) و[برامج ERP](${L.erpList}).`,
        `**لتطبيق خاص بكم:** [تطوير البرامج حسب الطلب](${L.surMesure}).`,
        `**لتطبيق العدّ على الهاتف:** [شركات تطوير تطبيقات الهاتف](${L.mobiles}).`,
        `**للشبكة والأجهزة والتثبيت:** [شركات المعلوماتية](${L.info}).`,
        `**للعتاد الذي يحتاج إلى صيانة أيضاً:** [برامج إدارة الصيانة](${L.gmaoList}).`,
      ], after: [
        `وسبعة أسئلة تطرحونها على كل واحدة منها، ونحن منها.`,
      ], ordered: [
        `**«أروني فريقين يأخذان المنطقة نفسها.»**`,
        `**«أين كُتب أن 12 تعني 12 كرتوناً؟»**`,
        `**«هل يرى من يعدّ الرقم المنتظر؟»** اطلبوا أن تمسكوا الهاتف.`,
        `**«تصل شاحنة عند الساعة 11. ماذا يحدث؟»** الجواب الذي يبدأ بعبارة «يجب أن تغلقوا» قصير أكثر من اللازم.`,
        `**«وضع الطيران من فضلكم.»** ثم انظروا.`,
        `**«ماذا ترسلون إلى برنامجي، ومتى؟»**`,
        `**«باسم من الشيفرة والحسابات والبيانات؟»** باسمكم، كتابةً.`,
      ] },
      { heading: 'Symloop: نبدأ بممر واحد', body: [
        `Symloop شركة برمجيات في الجزائر العاصمة وسطيف. أكثر من 100 مشروع تم تسليمه. تبني برامج حسب الطلب، وتطبيقات iOS وأندرويد، ومنصات ويب، وحلول SaaS، وأنظمة ذكاء اصطناعي.`,
        `هذا ما تستلمونه معنا.`,
      ], list: [
        `**نطاق مكتوب قبل البدء:** الأماكن والوحدات والأدوار وقواعد العدّ الثاني، وما لا يدخل في النسخة الأولى.`,
        `**عرض كل أسبوعين،** بسلعكم أنتم، بما فيها الكرتون المفتوح والملصق غير المقروء.`,
        `**الشيفرة والحسابات باسمكم.**`,
        `**ذكاء اصطناعي خاص إن احتجتم إليه،** على خوادمكم أو في أوروبا.`,
        `**تقييم 5.0 على Clutch،** يمكنكم قراءته بأنفسكم.`,
      ], after: [
        `اطّلعوا على عملنا في [تطوير البرامج](${L.soft}) و[تطبيقات الهاتف](${L.mobile}). أو [راسلونا](${L.contact}) مع صورة لأصعب ممر عندكم وقصة آخر جرد قمتم به. وإذا كانت وظيفة برنامجكم الحالي تكفي، فسنقول لكم ذلك.`,
      ] },
      { heading: 'أسئلة شائعة', faq: [
        { q: 'ما هو برنامج الجرد؟', a: `هو تطبيق ينظّم العدّ ويحتفظ بدليله: المكان والسلعة والكمية والوحدة والشخص والساعة. ثم يقارن بما كان منتظراً، ويطلب تفسير الفوارق والموافقة عليها. ويصلح للمخزون كما يصلح للعتاد.` },
        { q: 'ما الفرق بينه وبين برنامج إدارة المخزون؟', a: `برنامج المخزون يسجّل الدخول والخروج ويحسب كم يجب أن يكون العدد. وبرنامج الجرد يقول كم هو العدد فعلاً يوم العدّ. وبعض البرامج تقوم بالاثنين. جرّبوا وظيفة الجرد في برنامجكم على ممر واحد قبل البحث عن غيره.` },
        { q: 'كيف نقوم بجرد المخزون دون أخطاء؟', a: `رتّبوا في اليوم السابق، وقسّموا المكان إلى مناطق، وخذوا صورة للمخزون النظري عند ساعة مكتوبة، وعدّوا دون إظهار الرقم المنتظر، واكتبوا الوحدة، ودعوا فريقاً آخر يعيد عدّ الأسطر المشكوك فيها، ثم فسّروا كل فارق ووافقوا عليه.` },
        { q: 'هل يوجد برنامج جرد مجاني؟', a: `نعم. توجد تطبيقات مجانية للهاتف وبرامج مفتوحة المصدر، للمخزون وللعتاد. تحقّقوا قبل كل شيء من العمل دون شبكة، ومن العربية، ومن إمكانية إخفاء الكمية المنتظرة، ومن تصدير كل الأسطر. وحدّدوا أيضاً من يثبّته ويحفظ نسخه.` },
        { q: 'هل يمكن القيام بالجرد على Excel؟', a: `نعم، لمكان واحد، وشخص أو شخصين، وبضع مئات من المراجع. اكتبوا سطراً لكل عدّ، مع الساعة والمنطقة والكراتين والقطع والاسم. وما فوق ذلك، مع فرق عدة أو رموز تُمسح أو ممرات بلا شبكة، يمنع التطبيق التكرار والنسيان.` },
        { q: 'هل يكفي الهاتف لقراءة الرمز الشريطي؟', a: `في أغلب الأحيان نعم. كاميرا الهاتف تقرأ الرموز الشريطية الشائعة ورموز QR، حتى دون اتصال إذا كان التطبيق معدّاً لذلك. ويصير الجهاز ذو الزناد مفيداً حين نمسح ساعات طويلة، أو بالقفازات، أو في الأعلى، أو على ملصقات متضرّرة.` },
        { q: 'هل يعمل تطبيق الجرد دون إنترنت؟', a: `يجب أن يعمل، لأن كثيراً من المستودعات لا شبكة في آخرها. تنزل قائمة السلع صباحاً، ويُحفظ كل سطر في الهاتف، ثم يُرسل عند عودة الشبكة. اختبروه في وضع الطيران مع ثلاث مناطق قبل الاختيار.` },
        { q: 'كيف نجرد عتاد مدرسة أو مكتب؟', a: `ألصقوا بطاقة على كل شيء وأخرى على كل باب. امسحوا القاعة ثم الأشياء. ويحصل كل شيء على نتيجة: في مكانه، أو في مكان آخر، أو لم يوجد، أو وُجد وهو مجهول. واكتبوا أيضاً الحائز والحالة، وخذوا صورة إذا تغيّرت الحالة.` },
        { q: 'هل يمكن أن يكون التطبيق بالعربية والفرنسية؟', a: `نعم. يختار كل شخص لغته، ويعمل الجميع على البيانات نفسها. اطلبوا رؤية الشاشة بالعربية مع أسماء سلعكم الحقيقية، لأن اتجاه القراءة والأرقام والأسماء المختلطة هي الموضع الذي تنكشف فيه التطبيقات المترجمة بشكل سيّئ.` },
        { q: 'هل يجب إغلاق المحل للقيام بالجرد؟', a: `ليس بالضرورة. مع الجرد الدوري نعدّ منطقة واحدة في كل مرة، في الصباح الباكر، ويعود كل رفّ بانتظام. وإذا كنتم تعدّون كل شيء في يوم واحد، فإن ساعة توقيف وسلة للحركات اللاحقة تسمحان باستقبال شاحنة دون فوارق وهمية.` },
        { q: 'هل الجرد إلزامي على شركتي؟', a: `تشرح هذه الصفحة كيف نعدّ، لا ما هو مطلوب منكم. اطرحوا السؤال على محاسبكم: سيقول لكم ما ينطبق على حالتكم، وفي أي تاريخ، وبأي شكل. واسألوه أيضاً عن الوثائق التي يجب حفظها، قبل اختيار أي برنامج.` },
        { q: 'ما هي أفضل شركة لتطوير برنامج جرد في الجزائر؟', a: `هي التي تبدأ بممر يعدّه فريقان، وتسأل عن الوحدة قبل الرقم، وتخفي الكمية المنتظرة، وتعرف ماذا تفعل بشاحنة تصل عند الساعة 11. قارنوا بين ثلاث شركات بالأسئلة السبعة في هذه الصفحة. وSymloop، في الجزائر العاصمة وسطيف، تجيب عن الأسئلة نفسها.` },
      ] },
    ],
    pullQuotes: [
      { after: 2, text: 'المجموع لا يتذكّر شيئاً.' },
      { after: 9, text: 'بين الرقم المنتظر والرقم المعدود، يجب أن يكون هناك جدار.' },
      { after: 16, text: '«لم يوجد» لا تعني «سُرق». إنها حالة انتظار.' },
    ],
    cta: { eyebrow: 'من المنطقة الأولى إلى القائمة الموقّعة', title: 'أي ممر لا يرغب أحد في عدّه؟', body: 'أرسلوا إلينا صورته، وملصقاً غير مقروء، وقصة آخر جرد قمتم به. Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. نطاق مكتوب قبل البدء، وعرض كل أسبوعين، والشيفرة والحسابات باسمكم.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.stock, kind: 'المخزون', name: 'المخزون الخاطئ: سجل الحركات يوماً بعد يوم' },
      { href: L.rfid, kind: 'RFID', name: 'برنامج RFID: متى يكفي الرمز الشريطي' },
      { href: L.entrepot, kind: 'المستودع', name: 'تنظيم المستودع: العناوين والمسارات والأخطاء' },
      { href: L.parc, kind: 'المعلوماتية', name: 'إدارة أجهزة الشركة: من عنده ماذا' },
      { href: L.excel, kind: 'Excel', name: 'تحويل ملفّ Excel إلى تطبيق' },
      { href: L.horsligne, kind: 'الميدان', name: 'تطبيق دون اتصال: قاعدة محلية وطابور' },
    ] },
  },
};

const KEYWORDS = "logiciel d'inventaire, logiciel inventaire, logiciel d'inventaire algérie, application inventaire, application d'inventaire, application inventaire code barre, inventaire physique, inventaire physique des stocks, inventaire physique des immobilisations, faire un inventaire de stock, inventaire de stock, inventaire magasin, inventaire dépôt, inventaire tournant, comptage à l'aveugle, second comptage, écart d'inventaire, fiche d'inventaire, inventaire par code-barres, terminal d'inventaire, inventaire avec téléphone, inventaire Excel, inventaire Google Sheets, logiciel d'inventaire gratuit, logiciel inventaire open source, logiciel d'inventaire informatique, inventaire du matériel, inventaire matériel école, inventaire matériel médical, logiciel inventaire ERP, développer un logiciel d'inventaire, meilleure entreprise logiciel inventaire algérie, inventory software, inventory software Algeria, inventory app, stocktake, stocktaking app, physical inventory, blind count, cycle count, equipment inventory, barcode inventory app, free inventory software, برنامج جرد, برنامج الجرد, برنامج جرد المخزون, جرد المخزون, جرد المخازن, تطبيق جرد, برنامج جرد المخازن للاندرويد, برنامج جرد مجاني, جرد العتاد, الجرد الدوري, برنامج جرد في الجزائر, Symloop";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}

export async function getStaticProps({ locale }) {
  return { props: { ...(await serverSideTranslations(locale, ['common'])) } };
}
