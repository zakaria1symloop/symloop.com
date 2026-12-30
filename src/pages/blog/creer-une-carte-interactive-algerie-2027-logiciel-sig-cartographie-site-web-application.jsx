import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/creer-une-carte-interactive-algerie-2027-logiciel-sig-cartographie-site-web-application.mjs';

const SLUG = 'creer-une-carte-interactive-algerie-2027-logiciel-sig-cartographie-site-web-application';
const FIGURES = ['decimales', 'piquets', 'quartiers', 'locaux', 'plate'];
const DATE = '2026-12-25';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  surMesure: '/developpement-logiciel-sur-mesure-algerie/',
  mobileList: '/entreprises-developpement-application-mobile-algerie/',
  webList: '/agences-web-algerie/',
  gps: '/suivi-gps-vehicules-algerie/',
  livrer: '/blog/livrer-sans-adresse-algerie-2027-point-gps-repere-zones-de-livraison-geocodage-confirmation-whatsapp-ce-qu-on-construit/',
  camion: '/blog/le-camion-repasse-deux-fois-dans-le-meme-quartier-tournees-de-livraison-application-algerie-2027-zones-charge-ordre-des-arrets-replanification/',
  parc: '/blog/logiciel-gestion-parc-automobile-algerie-2027-fiche-vehicule-echeances-affectations-entretien/',
  promoteur: '/blog/promoteur-immobilier-vendre-sur-plan-diaspora-2027-espace-acquereur-suivi-chantier/',
  tableau: '/blog/tableau-de-bord-temps-reel-gerant-algerie-2027-evenements-agregats-fraicheur-une-definition-par-chiffre-alertes-whatsapp/',
  excel: '/blog/importer-un-fichier-excel-chaque-semaine-sans-casser-application-algerie-2027-correspondance-validation-essai-a-blanc-retour-arriere/',
  dechets: '/blog/logiciel-gestion-des-dechets-algerie-2027-collecte-tournees-pesee-tri-lots-application-recyclage/',
  photos: '/blog/photos-qui-font-foi-application-algerie-2027-capture-compression-envoi-reprenable-stockage-objet-empreinte-horodatage-acces-signe/',
  roles: '/blog/roles-droits-journal-d-audit-application-algerie-2027-qui-voit-quoi-qui-modifie-quoi-qui-a-change-ce-prix-acces-par-agence-approbations/',
  publics: '/blog/digitalisation-des-services-publics-algerie-2027-entreprise-de-developpement-logiciel-a-consulter/',
  appel: '/blog/appel-d-offres-developpement-logiciel-algerie-2027-cahier-des-charges-technique-organisme-public/',
  lente: '/blog/application-lente-reseau-faible-algerie-2027-ce-qu-on-construit-pour-qu-elle-soit-rapide-poids-des-ecrans-cache-pagination-index-mesure/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  recherche: '/blog/recherche-dans-une-application-algerie-2027-catalogue-arabe-francais-darija-fautes-synonymes-classement-zero-resultat/',
  bilingue: '/blog/application-en-arabe-et-en-francais-algerie-2027-droite-a-gauche-chiffres-dates-polices-traductions-darija-ce-qu-on-construit/',
  annuaire: '/blog/comment-creer-un-annuaire-en-ligne-en-algerie-2027-annuaire-d-entreprises-fiches-verifiees-revendication-recherche-par-wilaya-revue-annuelle/',
  heberger: '/blog/heberger-application-algerie-ou-europe-2027-ou-mettre-serveurs-et-donnees-latence-paiement-sauvegardes-reprise-montage-mixte/',
  api: '/blog/ouvrir-une-api-a-vos-partenaires-algerie-2027-cles-droits-quotas-webhooks-versions-documentation-sans-exposer-votre-systeme/',
  integrer: '/blog/integrer-logiciel-existant-api-algerie-2027-comptabilite-erp-caisse-webhooks-exports-sans-api/',
  ra: '/blog/application-realite-augmentee-algerie-2027-creer-application-ar-meuble-chez-soi-visite-virtuelle-3d/',
  multi: '/blog/construire-saas-multi-tenant-algerie-2027-isolation-clients-base-partagee-rls-plans-abonnement-mises-a-jour/',
  cahier: '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/',
  // public pages, read in December 2026
  geojson: 'https://www.rfc-editor.org/rfc/rfc7946',
  gpsgov: 'https://www.gps.gov/gps-accuracy',
  wcag: 'https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html',
  mercator: 'https://learn.microsoft.com/en-us/azure/azure-maps/zoom-levels-and-tile-grid',
  area: 'https://postgis.net/docs/ST_Area.html',
  osm: 'https://www.openstreetmap.org/copyright',
  tiles: 'https://operations.osmfoundation.org/policies/tiles/',
  qgis: 'https://qgis.org/',
};

const CONTENT = {
  fr: {
    kind: 'Réseaux, terrains, services · Algérie · 2027',
    title: 'Créer une carte interactive en Algérie (2027) : logiciel SIG, carte sur un site web, et la question à écrire avant',
    dek: 'On avait demandé une carte « avec tout dessus ». Elle est arrivée, avec 300 piquets, et tout le monde l’a trouvée belle. Le lundi suivant, elle n’a servi à personne. Une carte n’est pas un décor : c’est une réponse. Voici comment écrire la question, ne poser que ce qu’elle demande, et garder la carte vivante.',
    publishedAt: 'Décembre 2026', readTime: '30 min de lecture', author: 'Symloop', about: ['Créer une carte interactive', 'Logiciel SIG', 'SIG en Algérie', 'Système d’information géographique', 'Logiciel de cartographie', 'Application de cartographie', 'Carte interactive sur un site web', 'Créer une application GPS', 'Carte hors ligne', 'Données géographiques'],
    intro: [
      `**Créer une carte interactive commence par une question, pas par un fond de carte.** Où est le magasin le plus proche ? Qu’est-ce qui est en panne près de moi ? Quel lot est encore libre ? Tant que la question n’est pas écrite, on ne sait pas quoi poser dessus.`,
      `Vous dirigez un réseau de magasins, d’agences, de cliniques ou de stations, et vos clients cherchent le lieu le plus proche. Ou vous gérez des poteaux, des compteurs, des bacs, des panneaux, des terrains, dans un tableur où personne ne voit où sont les choses. Ou vous vendez des lots, et vous voulez un plan sur lequel on clique. Ou vous travaillez pour une commune ou un organisme qui veut montrer des travaux et recevoir des signalements. Ou l’on vous a demandé, au service informatique, « un SIG », un système d’information géographique. Ou votre futur produit est une carte. Cette page est pour vous.`,
      `**Dix adresses sur une page, ou une carte pour une seule présentation ? Un outil gratuit existant le fait très bien, en une séance.** Prenez-le. La suite concerne la carte qui vit : elle change, plusieurs personnes la nourrissent, elle est reliée à vos données. Une précision, une seule fois : les images aériennes et les drones, les limites officielles et le cadastre, les sites sensibles, la position des personnes, tout cela dépend de règles et d’autorisations. Un avocat ou une avocate, ou l’administration compétente, vous répondra. Nous n’y répondons pas. Les 300 points, les 8 quartiers et les 12 locaux de cette page sont des exemples construits. Les pages citées ont été lues en décembre 2026.`,
    ],
    sections: [
      { heading: 'Elle est magnifique. Et lundi, on fait quoi ?', body: [
        `Une salle de réunion. On allume l’écran. Le pays se couvre de piquets : les clients, les magasins, les dépôts, les camions, les concurrents, les limites des communes. Trois cents points. Quelqu’un dit « ah oui, quand même ». On zoome, on dézoome, on applaudit.`,
        `Puis une voix, au fond : « Et donc, on ouvre où ? » Silence. La carte montre tout. **Elle ne répond à rien.**`,
      ], after: [
        `Scène inventée. La personne qui a commandé cette carte n’a pas eu tort de la vouloir, et celle qui l’a construite a fait ce qu’on lui demandait. Il manquait une ligne au départ, une seule : la question.`,
      ] },
      { heading: 'La maquette vide sur l’établi', body: [
        `Regardez une personne qui fabrique des maquettes de relief. Elle découpe des plaques de bois, les empile, courbe après courbe. Puis elle s’arrête, un piquet à la main, et demande : « À quoi sert cette maquette ? » Pour expliquer une crue, elle posera l’eau et les ponts. Pour placer une antenne, elle posera les sommets. Jamais les deux « au cas où ».`,
        `Votre carte a le droit à la même exigence. **Écrivez la question dans une phrase, avec un point d’interrogation, et le nom de la personne qui agira après l’avoir lue.** « Quels lampadaires réparer lundi, dans quel ordre, par quelle équipe ? » Voilà une question. « Visualiser notre patrimoine » n’en est pas une.`,
      ], after: [
        `Il y a une raison de plus d’être exigeant. **Une carte convainc trop facilement.** Un piquet faux a l’air aussi sûr qu’un piquet juste. La plus grande tache de couleur peut simplement montrer l’endroit où vivent le plus de gens. Et une carte plate ne garde pas les surfaces. Nous allons voir ces trois pièges, avec des nombres.`,
      ] },
      { heading: 'Six questions, six cartes différentes', body: [
        `Voici six familles de questions. Cherchez la vôtre. Si vous en cochez quatre, vous avez quatre cartes, et il faut choisir la première.`,
      ], preOrdered: [
        `**« Où est le plus proche ? »** Trouver un magasin, une clinique, une station. Il faut : des points justes, des horaires à jour, et la position de la personne, si elle l’accepte.`,
        `**« Lequel choisir ? »** Un lot, un local, une place. Il faut : des zones dessinées, un état (libre, réservé, vendu) relié à la vente, et une fiche. Pour un programme immobilier, voyez aussi [vendre sur plan](${L.promoteur}).`,
        `**« Dans quel état sont mes objets ? »** Poteaux, compteurs, bacs, vannes, panneaux. Il faut : un numéro par objet, une date de dernière vérification, une façon de mettre à jour depuis le terrain.`,
        `**« Où est-ce pire qu’ailleurs ? »** Comparer des zones. Il faut : les limites des zones, prises à la bonne source, et ce qui permet de comparer honnêtement, par habitant ou par km².`,
        `**« Voici un problème, ici. »** Signaler. Il faut : un point, une photo, une catégorie, une personne qui valide, et une réponse à celle qui a signalé.`,
        `**« Par où cela passe-t-il ? »** Une ligne de bus, une conduite, une fibre. Il faut : des lignes qui se touchent vraiment à leurs extrémités, et un sens. Sinon le dessin est joli et le réseau est coupé.`,
      ], after: [
        `Trois sujets voisins ont déjà leur page, et nous ne les répétons pas ici. Trouver et confirmer l’adresse d’un client : [livrer sans adresse](${L.livrer}). Organiser les arrêts d’un camion : [les tournées de livraison](${L.camion}). Suivre des véhicules : [la gestion du parc automobile](${L.parc}) et [la liste des solutions de suivi GPS](${L.gps}).`,
      ] },
      { heading: 'Et si une simple liste répondait mieux ?', body: [
        `Prenez votre question. Effacez le lieu. La décision change-t-elle ? **Si le lieu ne change rien à la décision, vous n’avez pas besoin d’une carte.**`,
      ], list: [
        `**« Quels magasins ont vendu le moins ce mois-ci ? »** Une liste triée. La carte vous ferait chercher des couleurs là où un ordre suffit.`,
        `**« Combien de contrats se terminent en mars ? »** Un nombre.`,
        `**« Comment évoluent les pannes ? »** Une courbe. Pour ces questions-là, un [tableau de bord](${L.tableau}) fait mieux le travail.`,
        `**« Quelles pannes puis-je réparer sans traverser la ville deux fois ? »** Ah. Ici, le lieu décide. Voilà une carte.`,
      ], after: [
        `Un bon outil propose donc les deux, côte à côte : la carte, et la même information en liste. On clique sur une ligne, le piquet s’allume. On clique sur le piquet, la ligne remonte. Personne n’est obligé d’aimer les cartes.`,
      ] },
      { heading: 'Un point, une ligne, une zone. Et derrière, une fiche', body: [
        `Tout ce que vous poserez aura une de ces trois formes. Un point pour une chose que l’on regarde de loin, un magasin, un arbre. Une ligne pour ce qui passe, une rue, une conduite. Une zone pour ce qui couvre, un lot, un quartier.`,
        `Le choix dépend de la question, pas de l’objet. Pour trouver une école, un point suffit. Pour savoir si un terrain touche l’école, il faut son contour.`,
      ], after: [
        `**Mais la carte n’est qu’une porte.** Derrière chaque objet, il y a une fiche : un numéro qui ne change jamais, un nom, un état, une photo, une date, l’historique. C’est la fiche qui a de la valeur. Un piquet sans fiche dit « il y a quelque chose ici », et l’on doit téléphoner pour savoir quoi. Commencez par écrire la fiche, en huit lignes. Si vous n’arrivez pas à la remplir pour dix objets réels, ne dessinez pas encore.`,
      ] },
      { heading: 'D’où viendront vos objets', body: [
        `Quatre sources, qui se mélangent sans difficulté si chacun de vos objets garde son numéro.`,
      ], list: [
        `**Votre tableur.** Il a déjà les noms, les états, les dates. Il lui manque deux colonnes de coordonnées, ou il en a une seule avec « près du rond-point ». On l’importe, on refuse les lignes bancales avec une raison, on recommence chaque semaine sans rien casser : [importer un fichier Excel](${L.excel}).`,
        `**Le terrain.** Une personne se tient devant l’objet, appuie, photographie, choisit un état. C’est la source la plus sûre, car quelqu’un a vraiment vu la chose.`,
        `**Des données ouvertes existantes.** Rues, bâtiments, cours d’eau. Utiles comme fond. Lisez leur licence, et vérifiez un petit secteur que vous connaissez par cœur avant de faire confiance au reste.`,
        `**Vos plans, en PDF ou en dessin technique.** Un plan de lotissement ne sait pas où il est. On le « cale » : on choisit quelques points visibles à la fois sur le plan et sur le terrain, un angle de mur, un carrefour, et l’on place le plan dessus. Puis on contrôle avec un point que l’on n’a pas utilisé.`,
      ], after: [
        `**Une limite officielle se prend auprès de l’organisme qui en est responsable. Elle ne se dessine jamais à la main,** même « pour aller plus vite ». Notez sa source et sa date sur la carte.`,
      ] },
      { heading: 'Un lieu, deux nombres. Combien de chiffres ?', body: [
        `Un point sur la Terre s’écrit avec deux nombres : la latitude, du sud au nord, et la longitude, d’ouest en est. Reste à savoir combien de chiffres garder après la virgule. Trop peu, et votre bouche d’égout tombe dans le quartier d’à côté.`,
        `Ici, rien d’inventé, c’est un calcul. On prend un point du centre d’Alger, on l’arrondit, et l’on mesure de combien il peut bouger. L’erreur la plus grande est une demi-unité du dernier chiffre. Un degré de latitude vaut environ 111 km ; un degré de longitude vaut 111 km multipliés par le cosinus de la latitude. **Faites glisser, et regardez les plateaux se refermer sur le piquet.**`,
      ], visual: 'decimales', after: [
        `Sans décimale, le point peut se tromper d’environ 56 km du nord au sud. Avec 1 décimale, 5,6 km. Avec 2, 560 m : c’est un quartier. Avec 3, 56 m. Avec 4, 5,6 m : un bâtiment. Avec 5, 0,56 m : une plaque dans la rue. **Chaque chiffre de plus divise l’erreur par dix.** Le standard GeoJSON, un format pour échanger des données géographiques, donne le même ordre de grandeur : [la RFC 7946](${L.geojson}) dit que 6 décimales correspondent à une dizaine de centimètres.`,
        `**Mais écrire plus de chiffres ne rend pas la mesure plus juste.** Un téléphone peut afficher sept décimales et se tromper de rue. Le site officiel américain du GPS indique qu’un smartphone est précis, en général, à [4,9 m près sous un ciel dégagé](${L.gpsgov}), et moins bien près des bâtiments, des ponts et des arbres. Demandez donc deux choses à l’application : garder 5 ou 6 décimales, et enregistrer aussi la précision annoncée par le téléphone au moment de la mesure.`,
      ] },
      { heading: 'Alger, au bord du lac Turkana', body: [
        `Deux nombres, et une erreur que l’on reconnaît au premier coup d’œil une fois qu’on l’a vue. Alger se trouve vers 36,75 nord et 3,06 est. Échangez les deux nombres : 3,06 nord et 36,75 est. **Vous voilà au nord du Kenya, près du lac Turkana.** Tous vos magasins y sont, en bon ordre, au milieu de nulle part.`,
        `Personne n’a été négligent. On dit « latitude, longitude » en parlant. Mais dans un fichier GeoJSON, l’ordre est l’inverse : [la RFC 7946](${L.geojson}) écrit la longitude d’abord, puis la latitude, « précisément dans cet ordre ». Deux conventions, un seul fichier.`,
      ], list: [
        `**Donnez un nom aux colonnes.** « latitude » et « longitude », jamais « x » et « y », jamais « coordonnées ».`,
        `**Posez une barrière.** Si tous vos lieux sont en Algérie, l’import doit refuser un point qui tombe ailleurs, et dire lequel.`,
        `**Regardez dix points au hasard,** sur la carte, avec une personne qui connaît les lieux. Pas les dix premiers.`,
        `**Méfiez-vous du zéro.** Un champ vide devient 0 et 0, un point dans l’océan, au large de l’Afrique. Un point absent doit rester absent.`,
      ] },
      { heading: 'Le point posé sur la mairie', body: [
        `Un outil cherche une adresse et ne la trouve pas. Au lieu de le dire, il pose le point au centre de la commune. Vingt clients habitent maintenant la mairie. Sur la carte, ces vingt piquets ont exactement l’air des autres.`,
        `**Un point douteux doit avoir l’air douteux.** Un piquet creux au lieu d’un piquet plein, un point d’interrogation, une phrase dans la fiche : « placé au centre de la commune, adresse non trouvée ».`,
      ], list: [
        `**Trois niveaux suffisent :** vérifié sur place, placé d’après une adresse, placé approximativement.`,
        `**La liste des douteux est une page à part,** que quelqu’un vide un peu chaque semaine.`,
        `**Un calcul ne mélange pas les trois.** « Le plus proche » ne doit pas proposer un point approximatif sans le dire.`,
      ], after: [
        `Et si votre difficulté est justement l’adresse, son repère, sa confirmation par la personne qui habite là, tout est dans [livrer sans adresse](${L.livrer}).`,
      ] },
      { heading: 'Trois cents piquets, et l’on n’en voit que quelques-uns', body: [
        `Revenons à la salle de réunion. Trois cents points inventés, sur un territoire inventé : beaucoup dans trois villes, quelques-uns partout ailleurs. À l’écran, ils se marchent dessus. On croit voir quelques dizaines de magasins, il y en a trois cents.`,
        `La solution s’appelle le regroupement : plusieurs piquets trop proches deviennent un gros piquet qui porte leur nombre. Notre règle tient en une phrase. On prend les points dans l’ordre de la liste ; à moins de 8 % de la largeur du cadre d’une marque déjà posée, un point la rejoint ; sinon, il pose la sienne. **Zoomez, et comptez ce qui resterait caché.**`,
      ], visual: 'piquets', after: [
        `Au niveau 1, tout le territoire tient dans le cadre : 300 points, 38 marques. Sans regroupement, 271 piquets seraient cachés, en tout ou en partie, sous un autre. Au niveau 3, le cadre ne montre plus qu’un quart de la largeur : 125 points, 44 marques. Au niveau 5, 29 points et 21 marques, et l’on voit enfin des lieux. **La carte n’a jamais eu trop de points. Elle les montrait tous au même moment.**`,
        `Trois détails séparent un bon regroupement d’un gadget. Le nombre se lit sur la marque, au lieu d’être suggéré par sa taille. Un appui dessus rapproche la vue jusqu’à ouvrir le groupe. Et deux objets au même endroit exact, deux médecins dans le même immeuble, s’ouvrent en liste, car aucun zoom ne les séparera.`,
      ] },
      { heading: 'Trois couleurs, trois quartiers coupables', body: [
        `Une ville inventée, huit quartiers, un mois de signalements : 441 lampadaires en panne. Vous voulez une carte en couleurs, plus foncée là où « ça va mal ». Mais que veut dire « mal » ? Le nombre de pannes ? Le nombre pour 1 000 habitants ? Le nombre par km² ?`,
        `Les 441 signalements ne changent pas. **Changez seulement ce que la couleur veut dire, et regardez quel quartier devient le plus foncé.**`,
      ], visual: 'quartiers', after: [
        `Avec le nombre, C est en tête : 120 signalements. Pour 1 000 habitants, c’est G, avec 20, alors qu’il n’a que 30 signalements en tout, parce que 1 500 personnes seulement y vivent. Par km², c’est A : 64 signalements sur 2 km², soit 32. **Trois cartes vraies, trois quartiers différents.**`,
        `Aucune n’est meilleure que les autres. Chacune sert une décision. Le nombre dit où envoyer le plus d’équipes. Le nombre par habitant dit où les habitants en souffrent le plus. Le nombre par km² dit où une équipe réparera le plus de lampadaires en marchant le moins. Avec le nombre seul, un quartier très peuplé peut passer devant, même s’il est bien entretenu. **Écrivez donc la décision d’abord, et la couleur suivra.** Pour des bacs et des collectes, le même raisonnement s’applique : [la gestion des déchets](${L.dechets}).`,
      ] },
      { heading: 'Une légende que l’on lit sans deviner', body: [
        `Une carte en couleurs est une phrase. La légende en est la grammaire. Si elle demande plus de cinq secondes, on ne la lit pas, et chaque personne invente la sienne.`,
      ], list: [
        `**Quatre classes, cinq au plus.** Personne ne distingue onze bleus sur un téléphone au soleil.`,
        `**Une seule teinte, du clair au foncé,** pour une quantité. Des teintes différentes, pour des catégories.`,
        `**Des mots, pas un nom de colonne.** « Plus de 15 pannes pour 1 000 habitants » au lieu de « tx_pan_2 ».`,
        `**Jamais rouge et vert seuls.** Certaines personnes les confondent. Ajoutez une forme, un signe, un nombre. C’est aussi ce que demandent les règles d’accessibilité du web : [la couleur ne doit pas être le seul moyen](${L.wcag}) de donner une information.`,
        `**« Pas de donnée » a sa propre apparence.** Une zone vide n’est pas une zone à zéro. Hachurez-la, et dites-le.`,
        `**La date sous le titre.** Une carte sans date se croit d’aujourd’hui.`,
      ], after: [
        `Dans notre exemple, le bois monte d’une plaque à chaque classe : on lit la hauteur même en noir et blanc. Imprimez votre carte sur une vieille imprimante. Si elle dit encore la vérité, elle est bonne.`,
      ] },
      { heading: 'Ce que l’on laisse sur l’établi', body: [
        `Une carte se construit en couches, comme la maquette. Une couche pour les clients, une pour vos magasins, une pour les routes. La tentation est de toutes les allumer. Essayons l’inverse.`,
        `Question : où ouvrir le prochain magasin ? Exemple construit : 12 locaux inventés, et quatre conditions auxquelles on répond par oui ou par non. **Cochez-les une à une. Les piquets qui ne tiennent pas se couchent.**`,
      ], visual: 'locaux', after: [
        `Assez de clients autour : il en reste 9. À 2 km au moins de vos propres magasins : 5. Le camion peut s’arrêter : 3. Libre avant mars 2027 : 2. **B et G. Vous pouvez aller les visiter cet après-midi.** Voilà ce qu’est une carte qui répond : à la fin, il reste peu de piquets, et quelqu’un prend ses clés.`,
        `Remarquez ce qui n’y est pas. Les limites administratives, toutes les routes, les concurrents : rangés sur l’établi, parce que dans cet exemple ils ne changent pas la réponse. S’ils la changent chez vous, écrivez-en une cinquième condition. **Une couche mérite sa place si, en l’éteignant, on déciderait autrement.** Sinon, elle fait du bruit.`,
      ] },
      { heading: 'La carte plate agrandit le nord', body: [
        `Vous tracez le contour d’un terrain sur la carte de votre site, et l’outil annonce une surface. La croyez-vous ? La Terre est ronde, l’écran est plat, et la projection utilisée par la carte du web, appelée Web Mercator, étire les choses de plus en plus en s’éloignant de l’équateur. Une [documentation de cartographie](${L.mercator}) le dit sans détour : elle déforme nettement l’échelle et la surface, mais elle garde la forme des petits objets, ce qui est bien pratique pour se repérer.`,
        `Encore un calcul, pas une invention. Un même terrain carré de 10 hectares, posé dans cinq villes, et mesuré à la règle sur la carte plate, sans correction. Nous utilisons la formule sphérique simple : la surface est multipliée par 1 ÷ cos²(latitude). **Choisissez une ville.**`,
      ], visual: 'plate', after: [
        `À Alger, 10 hectares en deviennent 15,58, soit 55,8 % de trop. À Annaba, 15,64. À Ghardaïa, 14,05. À In Salah, 12,64. À Tamanrasset, 11,77, soit 17,7 % de trop. **Le même terrain, cinq surfaces, et une seule vraie.** Pour un prix au mètre carré, une dose d’engrais ou un devis de clôture, l’écart se paie.`,
        `La bonne méthode existe et n’a rien de rare. Une surface se mesure avec un calcul géodésique, sur la forme de la Terre, ou avec une projection adaptée à l’endroit. Jamais avec une règle sur la carte du web. La base de données PostGIS, par exemple, [documente les deux façons de calculer](${L.area}) : à plat, dans les unités de la projection, ou sur un ellipsoïde, en mètres carrés. Demandez à chaque société : « Comment votre application mesure-t-elle une surface ? » Puis donnez-lui un terrain dont vous connaissez la vraie taille.`,
      ] },
      { heading: 'Cinq cents mètres, avec un oued au milieu', body: [
        `« Le plus proche » a deux sens. À vol d’oiseau, l’agence est à 500 mètres. Par la route, il faut remonter jusqu’au pont. La personne qui cherche une pharmacie de garde avec un enfant malade ne vole pas.`,
      ], list: [
        `**À vol d’oiseau** suffit pour trier des lieux éloignés, ou dire « dans votre ville ».`,
        `**Par la route** devient nécessaire dès qu’il y a une montagne, un oued, une voie rapide, une entrée d’un seul côté. Il faut alors un moteur d’itinéraires et un réseau de routes tenu à jour.`,
        `**« À 10 minutes »** dépend de l’heure. Si vous l’écrivez, dites d’où vient ce temps.`,
      ], after: [
        `La règle honnête : l’écran dit ce qu’il a mesuré. « 500 m à vol d’oiseau » est une information. « 500 m » tout court est une promesse que la personne fera à pied.`,
      ] },
      { heading: 'Une carte meurt en silence', body: [
        `Un tableur périmé finit par gêner quelqu’un : un total ne tombe pas juste. Une carte périmée ne gêne personne. Elle reste belle. L’agence a déménagé en juin, le piquet sourit toujours, et les clients trouvent un rideau baissé.`,
      ], preOrdered: [
        `**Chaque objet dit quand il a été vérifié pour la dernière fois, et par qui.** Pas « modifié le », qui change dès que l’on corrige une virgule. Vérifié : quelqu’un a regardé la chose.`,
        `**Chaque couche a une personne responsable,** avec un nom. Les bacs, c’est elle. Les horaires, c’est lui. Une couche sans nom s’éteint.`,
        `**Au-delà d’un âge que vous fixez, le piquet pâlit** et passe dans une liste « à revoir ». L’outil réclame, vous n’avez pas à y penser.`,
        `**On met à jour depuis le terrain, en trois gestes :** on ouvre l’objet, on choisit l’état, on prend une photo. Comment une photo garde sa date et sa valeur : [les photos qui font foi](${L.photos}).`,
        `**On ne supprime pas, on ferme.** « Fermé le 12 juin » explique. Un piquet disparu laisse tout le monde se demander s’il a existé.`,
      ], after: [
        `Qui peut déplacer un point, qui peut seulement proposer, qui a changé quoi : cela se règle comme les autres droits, avec [des rôles et un journal](${L.roles}). Sur une carte, prévoyez aussi le geste malheureux. Un doigt qui glisse déplace une borne de 40 mètres. Déplacer un point doit demander une confirmation, et pouvoir s’annuler.`,
      ] },
      { heading: 'Quand le public pose un piquet', body: [
        `Une rue sans lumière, un trottoir ouvert, un bac renversé. Les habitants voient avant vous. Leur donner la carte est une bonne idée, à une condition : **ce que le public propose n’apparaît pas avant qu’une personne l’ait lu.**`,
      ], list: [
        `**Trois champs, pas douze :** le lieu, une photo, une catégorie. Le téléphone propose le lieu, la personne le corrige avec le doigt.`,
        `**« C’est déjà signalé ».** L’outil montre les signalements proches avant d’en créer un nouveau. La personne ajoute sa voix au premier, au lieu d’en poser un trentième.`,
        `**Une validation humaine.** On écarte la photo d’un visage, d’une plaque, d’une insulte. On corrige la catégorie.`,
        `**Une réponse.** « Reçu », « prévu », « réparé, voici la photo ». Sans réponse, les gens arrêtent de signaler, et la carte se met à dire que tout va bien.`,
      ], after: [
        `Ce dernier point est important aussi pour lire la carte : un quartier sans signalement est peut-être un quartier où personne ne connaît l’application. Pour les communes et les organismes, la partie technique de ces projets est décrite dans [la digitalisation des services publics](${L.publics}) et dans [l’appel d’offres de développement logiciel](${L.appel}).`,
      ] },
      { heading: 'Au bord de la piste, une barre de réseau', body: [
        `Une carte est lourde, car son fond est fait d’images ou de morceaux de données qui arrivent un par un. Au bureau, cela passe. Au bord d’une piste, l’écran reste gris, avec vos piquets qui flottent sur rien.`,
      ], list: [
        `**La liste arrive d’abord.** Les dix lieux les plus proches, en texte. La carte vient ensuite, si elle peut. La personne n’attend pas une image pour lire un numéro de téléphone.`,
        `**On n’envoie que ce qui se voit.** Les points du cadre, déjà regroupés par le serveur, pas tous ceux du pays. D’autres façons d’alléger un écran : [une application rapide sur un réseau faible](${L.lente}).`,
        `**Une région préparée, gardée dans le téléphone.** Avant de partir, l’équipe charge sa zone, à un niveau de détail choisi. Pas le pays entier.`,
        `**Les relevés se notent sur place et partent plus tard.** Si deux personnes ont modifié le même poteau, l’outil montre les deux versions : [travailler hors ligne](${L.horsligne}).`,
        `**Le GPS n’a pas besoin d’internet pour donner une position.** C’est le dessin autour qui en a besoin. Dites-le aux équipes, elles s’en serviront mieux.`,
      ], after: [
        `Créer une application GPS pour des équipes de terrain, c’est surtout réussir ces cinq lignes. Essayez-la en mode avion, dehors, avec des doigts poussiéreux.`,
      ] },
      { heading: 'Le fond de carte appartient à quelqu’un', body: [
        `Les rues sous vos piquets ne tombent pas du ciel. Quelqu’un les a relevées, quelqu’un d’autre les sert. **Avant de choisir, posez quatre questions : qui fournit, à quelles conditions, avec quel volume, et quel texte faut-il afficher ?**`,
        `Prenons OpenStreetMap, une base de données de rues et de lieux construite par des contributeurs. Ses données sont ouvertes, sous une licence qui demande de [la citer et d’indiquer cette licence](${L.osm}). Mais données ouvertes ne veut pas dire serveur à votre service. Les images de fond servies par ses propres machines ont [une politique d’usage](${L.tiles}) : l’attribution doit rester visible sur la carte, la disponibilité n’est pas assurée, un service commercial peut perdre l’accès à tout moment, et le téléchargement en masse comme l’usage hors ligne sont interdits sur ce serveur.`,
      ], after: [
        `Il reste donc trois chemins sérieux : un fournisseur avec un contrat, votre propre serveur de fonds de carte construit à partir de données ouvertes, ou un fond très simple que vous préparez vous-même. **Faites écrire dans le périmètre qui paie le fond de carte, à quel nom est le compte, et ce qui arrive le jour où le volume double.** Et gardez la possibilité d’en changer : vos objets sont à vous, le fond se remplace.`,
      ] },
      { heading: 'Un village, trois écritures', body: [
        `Un même lieu s’écrit en arabe, en français, parfois en tamazight, avec ou sans tiret, avec ou sans « El ». Une personne tape « Bordj », une autre « Bourj », une troisième « برج ». Si la recherche ne connaît qu’une écriture, les deux autres personnes croient que vous n’y êtes pas.`,
      ], list: [
        `**Une fiche de lieu, plusieurs noms.** Le nom affiché dans chaque langue, et les variantes acceptées à la recherche.`,
        `**La recherche pardonne :** accents, hamza, tiret, article collé ou séparé, une lettre doublée. Les techniques sont dans [la recherche en arabe et en français](${L.recherche}).`,
        `**Deux lieux du même nom se distinguent** par la commune et la wilaya, dans la liste, avant d’appuyer.`,
        `**L’écran arabe se retourne, la carte non.** Les menus passent à droite. L’est, lui, reste à droite. Le détail est dans [une application en arabe et en français](${L.bilingue}).`,
      ], after: [
        `Pour l’orthographe officielle d’un nom, prenez la source de l’organisme responsable, et gardez les autres écritures comme variantes. La recherche sert à trouver, pas à corriger les gens.`,
      ] },
      { heading: 'La même carte pour une personne qui ne la voit pas', body: [
        `Une personne aveugle, une personne qui navigue au clavier, une personne dont la main tremble. Une carte faite seulement pour la souris leur ferme la porte.`,
      ], list: [
        `**Tout ce qui est sur la carte existe en liste,** avec les mêmes filtres. Pas une version réduite : la même.`,
        `**Le clavier suffit.** On passe d’un résultat à l’autre, on ouvre la fiche, on revient, sans piège.`,
        `**Des cibles que l’on touche sans viser,** et des boutons « plus » et « moins » en plus du geste à deux doigts.`,
        `**Des textes qui grandissent** quand la personne grossit les caractères de son téléphone.`,
      ], after: [
        `Cette liste sert à tout le monde. Au soleil, dans un bus, sur un écran fendu, une liste triée par distance va plus vite qu’une carte.`,
      ] },
      { heading: 'Votre carte est muette pour un moteur de recherche', body: [
        `Un piquet n’est pas du texte. Si vos quarante agences n’existent que sur la carte, une page web ne contient, pour un moteur de recherche, presque rien à lire : pas d’adresse, pas d’horaires, pas de nom de quartier.`,
        `**Donnez à chaque lieu sa propre page.** Son nom, son adresse et son repère, ses horaires, son téléphone, deux photos, ce que l’on y trouve et que l’on ne trouve pas ailleurs. La carte mène à ces pages, et les pages mènent à la carte.`,
      ], after: [
        `Nous ne promettons aucun classement, et personne ne devrait le faire. Mais une page que l’on peut lire a une chance d’être trouvée. Une carte seule ne donne au moteur presque rien à lire. Quand les lieux ne sont pas les vôtres mais ceux de centaines d’entreprises, votre projet est plutôt [un annuaire en ligne](${L.annuaire}), avec des fiches vérifiées.`,
      ] },
      { heading: 'Ce que votre carte ne doit pas dire', body: [
        `Une carte publique est lue par des clients, et par d’autres. Un dépôt isolé avec ses horaires de fermeture, le domicile d’une personne qui a signalé une panne, le trajet d’une technicienne seule : chaque point est peut-être un renseignement de trop.`,
      ], list: [
        `**Deux cartes, deux publics.** Celle du site, celle de l’équipe. Pas une carte unique où l’on cache des boutons.`,
        `**Le serveur n’envoie que ce que la personne a le droit de voir.** Un point masqué à l’écran mais présent dans le fichier est un point publié.`,
        `**Flouter un lieu, c’est le remplacer par sa zone,** pas le déplacer de cent mètres au hasard.`,
        `**La position d’une personne se demande, sert une fois, et ne se garde pas** sans une raison écrite.`,
      ], after: [
        `Ce qui a le droit d’être montré, photographié ou enregistré se décide avec votre conseil juridique ou l’administration, avant la première ligne de code. L’endroit où dorment les données est un autre choix : [serveur en Algérie ou en Europe](${L.heberger}).`,
      ] },
      { heading: 'Brancher la carte sur ce que vous avez déjà', body: [
        `Une carte isolée oblige quelqu’un à recopier. Cette personne se lassera, et c’est normal. Reliez.`,
      ], list: [
        `**L’ERP ou le logiciel de vente :** un lot vendu change de couleur parce que le contrat est signé, pas parce que l’on a pensé à la carte.`,
        `**Le CRM et les commandes :** un appui sur une zone, et l’on voit les clients sans visite depuis trois mois.`,
        `**Des capteurs :** un niveau de cuve, une température, un compteur. La carte montre la dernière valeur, et surtout son âge. Un capteur muet n’est pas un capteur à zéro.`,
        `**Des partenaires :** ils lisent une couche, une seule, avec leur propre clé : [ouvrir une API](${L.api}).`,
      ], after: [
        `**La règle : une information a une seule maison.** Le prix du lot vit dans la vente, le contour du lot vit dans la carte, et le numéro du lot les relie. Comment se brancher à un logiciel qui n’a rien prévu pour : [relier un logiciel existant](${L.integrer}).`,
      ] },
      { heading: 'Ce que l’IA sait lire sur une carte', body: [
        `Elle va vite sur ce qui fatigue les yeux. Elle ne sait pas ce qu’elle n’a pas vu.`,
      ], list: [
        `**Lire un vieux plan :** repérer les numéros de lots, proposer des contours. Une personne les contrôle un par un.`,
        `**Proposer une catégorie** à partir d’une photo : lampadaire, trottoir, bac. La personne qui valide garde la main.`,
        `**Rapprocher les doublons :** deux fiches à 12 mètres, deux noms presque pareils. Elle demande, elle ne fusionne pas.`,
        `**Répondre à une question en mots simples.** « Quels poteaux du secteur nord n’ont pas été vus depuis juin ? » La réponse doit venir de votre base, avec la liste des objets utilisés, pour que l’on puisse vérifier.`,
      ], after: [
        `**Ce qu’elle ne doit pas faire :** inventer une coordonnée manquante, tracer une limite officielle, décider seule où va l’argent, ou reconnaître des gens. Et si elle ne sait pas, elle doit le dire. Un « je n’ai rien trouvé » vaut mieux qu’un piquet de plus sur la mairie. Ce que nous construisons dans ce domaine est décrit sur [la page IA](${L.ai}).`,
      ] },
      { heading: 'Le vocabulaire, pour la personne de l’informatique', body: [
        `On vous a demandé « un SIG » un jeudi à 16 heures. Voici les mots, et le conseil qui va avec.`,
      ], list: [
        `**Une base de données spatiale,** comme PostGIS, l’extension de PostgreSQL. Elle sait répondre à « lesquels sont dans cette zone ? ». Gardez vos objets là, avec le reste de vos données, pas dans des fichiers épars.`,
        `**Un système de coordonnées, écrit.** Chaque jeu de données a un code, dit EPSG. Notez-le à côté des données. Deux fichiers décalés de quelques centaines de mètres sont peut-être deux systèmes différents que personne n’a nommés.`,
        `**Un index spatial.** Sans lui, chaque recherche parcourt toute la table. Vérifiez qu’il existe, et qu’il sert vraiment.`,
        `**Le regroupement côté serveur.** Le téléphone reçoit 44 marques, pas 125 points.`,
        `**Tuiles images ou tuiles vectorielles.** Les premières sont des images découpées. Les secondes sont des données que l’appareil dessine, ce qui permet de changer la langue ou le style.`,
        `**GeoJSON** pour échanger des objets, longitude d’abord. Pratique pour quelques milliers d’objets, lourd au-delà.`,
        `**WMS, WFS, OGC API :** des services standard pour lire ou échanger des couches avec un SIG existant. Demandez lesquels votre partenaire sait déjà lire, au lieu de tous les construire.`,
        `**Des calculs géodésiques** pour les surfaces et les distances, avec un essai automatique sur un terrain connu.`,
        `**Un historique par objet** : forme, état, auteur, date. On doit pouvoir afficher la carte du 1er mars.`,
        `**Un export complet, dans un format ouvert,** testé avant de signer. Vos données doivent pouvoir partir.`,
      ], after: [
        `Rien de tout cela n’est exotique. La difficulté est ailleurs : les données, et les gens qui les tiennent à jour.`,
      ] },
      { heading: 'Le SIG des spécialistes et la carte de tous les autres', body: [
        `Un logiciel SIG de bureau et une carte sur le web ne sont pas le même outil. Le premier est un atelier. Le second est une vitrine, ou un guichet.`,
      ], list: [
        `**Le logiciel SIG de bureau** sert à une ou deux personnes formées : préparer des couches, caler un plan, croiser, produire une carte à imprimer. QGIS en est un exemple. [Son site](${L.qgis}) le présente comme un logiciel libre et gratuit, pour Windows, Mac et Linux, qui lit de nombreux formats et les services web ouverts.`,
        `**La carte web** sert à cinquante, à cinq mille personnes qui n’ont jamais entendu le mot « projection ». Un champ de recherche, une liste, une fiche, un bouton.`,
      ], after: [
        `Les deux peuvent partager la même base. Les spécialistes préparent les couches dans leur logiciel, la carte web les montre, le terrain corrige les états. **Donner un SIG de bureau à un vendeur, c’est lui tendre un atelier quand il demandait un tournevis.** Et donner une carte web à une géomaticienne, c’est lui retirer ses outils.`,
      ] },
      { heading: 'Dans ces cas, ne construisez rien', body: [
        `Les outils de cartes existants font très bien le cas simple. Franchement.`,
      ], list: [
        `**Une dizaine de lieux qui bougent peu.** Une carte existante, intégrée à votre page, et la liste des adresses en texte au-dessous.`,
        `**Une carte pour une réunion.** Un outil gratuit, une image, et c’est fini. Prenez le temps gagné pour écrire la question.`,
        `**Deux spécialistes, et personne d’autre ne regarde.** Un SIG de bureau, des dossiers bien rangés, une sauvegarde.`,
        `**Personne pour tenir les données.** Une carte à vous, sans responsable, finira par être fausse. Nommez la personne d’abord.`,
        `**Une envie de 3D ou de réalité augmentée.** C’est un autre sujet, qui a [sa propre page](${L.ra}).`,
      ], after: [
        `**Construisez quand la carte décide avec vos données à vous :** des états qui changent, des équipes sur le terrain, des droits différents, un lien avec la vente ou la maintenance. Ou quand la carte est le produit.`,
      ] },
      { heading: 'Utiliser, relier ou construire', body: [
        `Trois chemins, du plus court au plus long. S’arrêter au deuxième est une bonne décision, dès qu’il suffit.`,
      ], list: [
        `**Utiliser** un outil de cartographie existant. À vérifier avant de s’engager : l’export complet, l’arabe, les limites de volume, qui voit quoi, et ce que devient la carte si l’on arrête.`,
        `**Relier.** Votre tableur ou votre ERP reste la source, un logiciel de cartographie l’affiche, un pont les synchronise. La carte se met à jour sans que personne n’y pense.`,
        `**Construire** une application cartographie à votre mesure, sur le web, sur téléphone, ou dans le logiciel que vos équipes ouvrent déjà.`,
      ], after: [
        `Si la carte est votre produit, vendu à plusieurs clients, chaque client doit avoir ses couches, ses équipes et ses droits, étanches : [construire un SaaS](${L.multi}).`,
      ] },
      { heading: 'De la première question au dernier piquet', body: [
        `Une étape, une preuve. Pas de preuve, pas d’étape suivante.`,
      ], preOrdered: [
        `**Une vraie question, une vraie couche, cinquante vrais objets.** Preuve : une personne sort avec son téléphone, va voir, et les cinquante objets sont là où la carte le dit. Ceux qui n’y sont pas vous apprennent plus que les autres.`,
        `**La fiche.** Preuve : quelqu’un qui n’a pas participé au projet ouvre un objet et comprend quoi faire.`,
        `**L’import.** Preuve : un fichier volontairement abîmé, colonnes échangées, zéros, doublons, est refusé ligne par ligne, avec des raisons.`,
        `**La liste et la carte ensemble.** Preuve : on trouve le bon lieu sans jamais toucher la carte.`,
        `**La mise à jour depuis le terrain, sans réseau.** Preuve : téléphone en mode avion, trois états changés, trois photos, tout arrive au retour, une seule fois.`,
        `**Les droits.** Preuve : une personne extérieure regarde ce que le serveur envoie, et n’y trouve rien de caché.`,
        `**La mesure.** Preuve : un terrain dont vous connaissez la surface, et l’application tombe juste.`,
        `**Le grand nombre.** Preuve : toutes vos données, sur le téléphone le plus ancien de l’équipe.`,
        `**Le lien avec votre système.** Preuve : une vente signée change la couleur du lot sans que personne n’ouvre la carte.`,
        `**L’export.** Preuve : le fichier s’ouvre dans un autre logiciel, et rien ne manque.`,
      ], after: [
        `La première étape répond à la seule question qui compte au début : vos données sont-elles vraies ?`,
      ] },
      { heading: 'La page à envoyer, avant toute démonstration', body: [
        `Une page, la même pour chaque société. Écrivez-la avec une personne qui va sur le terrain.`,
      ], preOrdered: [
        `**La question,** avec son point d’interrogation.`,
        `**Qui la pose, et ce que cette personne fera** cinq minutes après avoir lu la réponse.`,
        `**Les objets :** points, lignes ou zones, combien aujourd’hui, combien dans deux ans.`,
        `**La fiche,** en huit lignes, remplie pour trois objets réels.`,
        `**D’où viennent les données,** dans quel état, avec un extrait de vingt lignes non nettoyées.`,
        `**Qui met à jour, et tous les combien.**`,
        `**Qui voit quoi :** le public, l’équipe, la direction, un partenaire.`,
        `**La précision nécessaire :** une ville, une rue, une porte, une vanne.`,
        `**Le terrain :** quels téléphones, quel réseau, dehors ou dedans.`,
        `**Les langues,** et trois noms de lieux qui s’écrivent de plusieurs façons.`,
        `**Ce que l’on mesure :** surfaces, distances, itinéraires, ou rien.`,
        `**Les logiciels à relier,** et le nom de la personne qui les connaît.`,
        `**Ce que l’on ne veut pas voir sur la carte.**`,
        `**La première preuve :** quels cinquante objets, dans quel secteur, avec qui.`,
      ], after: [
        `Pour en faire un document que l’on peut chiffrer et comparer, suivez [le cahier des charges d’une application](${L.cahier}).`,
      ] },
      { heading: 'Les meilleures entreprises pour créer une carte interactive en Algérie', body: [
        `Cette page ne classe personne. Disons-le clairement : **nous n’avons pas vérifié lesquelles de ces sociétés ont déjà construit une application de cartographie ou un SIG.** Demandez-leur. Voici des listes avec leurs sources, pour savoir à qui écrire.`,
      ], list: [
        `**Une carte sur votre site, avec une page par lieu :** les [agences web en Algérie](${L.webList}).`,
        `**Une application pour des équipes de terrain :** les [entreprises de développement mobile](${L.mobileList}).`,
        `**Un outil relié à vos données et à votre ERP :** le [développement de logiciel sur mesure](${L.surMesure}).`,
      ], after: [
        `Ensuite, sept questions. Les mêmes pour chaque société, la nôtre comprise.`,
      ], ordered: [
        `**« Voici notre question. Quelles couches ne mettriez-vous pas ? »** Une bonne réponse retire des choses.`,
        `**« Voici vingt lignes de notre fichier, telles quelles. Montrez-les-nous sur une carte, et dites lesquelles sont fausses. »**`,
        `**« Ce terrain mesure 10 hectares. Combien votre application trouve-t-elle, et avec quelle méthode ? »**`,
        `**« Qui fournit le fond de carte, sous quelles conditions, et à quel nom est le compte ? »**`,
        `**« Coupez le réseau. Que voit la personne sur le terrain ? »**`,
        `**« Comment saura-t-on, dans un an, qu’un point est périmé ? »**`,
        `**« Sortez toutes nos données, maintenant, et ouvrez-les dans un autre logiciel. »**`,
      ] },
      { heading: 'Symloop : apportez la question, pas la carte', body: [
        `Symloop est une société de logiciel à Alger et à Sétif, avec plus de 100 projets livrés. Elle construit des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA, dont des IA privées, sur les serveurs du client ou en Europe.`,
        `Sa façon de travailler tient sur quatre plaques.`,
      ], list: [
        `**Un périmètre écrit avant de commencer :** la question, les couches, la fiche, les droits, la façon de mesurer, et ce que l’on laisse sur l’établi.`,
        `**Une démonstration toutes les deux semaines.** Venez-y avec une personne de terrain et vos vraies données.`,
        `**Le code et les comptes au nom du client.** Pour une autre règle, sur le fond de carte ou l’archivage par exemple, faites-la écrire dans le périmètre.`,
        `**Une note de 5,0 sur Clutch,** que vous pouvez lire à la source.`,
      ], after: [
        `Regardez [le développement de logiciels](${L.soft}) et [les applications mobiles](${L.mobile}), puis [écrivez-nous](${L.contact}) avec votre question en une phrase et dix lignes de votre fichier, sans données personnelles. Et si un outil gratuit suffit, utilisez-le.`,
      ] },
      { heading: 'Ce que l’on demande avant de poser le premier piquet', faq: [
        { q: 'Peut-on créer une carte interactive gratuitement ?', a: `Oui. Pour une dizaine d’adresses, ou une carte montrée une seule fois, un outil gratuit existant suffit, en une séance. Regardez ses limites : nombre de points, nombre de visites, export, arabe, qui peut modifier. Une carte à vous se justifie quand elle change, que plusieurs personnes la nourrissent, et qu’elle est reliée à vos données.` },
        { q: 'Comment intégrer une carte interactive sur son site web, étape par étape ?', a: `Écrivez la question. Préparez un tableau : nom, latitude, longitude, adresse, horaires, téléphone. Vérifiez dix points au hasard. Choisissez un outil et lisez les conditions de son fond de carte. Placez la carte dans la page, avec la même liste en texte à côté. Donnez une page à chaque lieu. Essayez sur un vieux téléphone, avec un réseau faible. Enfin, notez le nom de la personne qui mettra à jour.` },
        { q: 'Quelle différence entre un logiciel SIG et une carte web ?', a: `Un logiciel SIG de bureau est un atelier pour des personnes formées : préparer des couches, caler un plan, analyser, imprimer. Une carte web est faite pour tous les autres : chercher, filtrer, ouvrir une fiche, signaler. Les deux peuvent partager la même base de données. Une société avec deux spécialistes n’a peut-être besoin que du premier.` },
        { q: 'Quelles données préparer avant de commencer ?', a: `Cinquante objets réels, avec un numéro qui ne changera pas, un nom, un état, une date de vérification et une position. Ajoutez vos plans, en indiquant leur date. Ne nettoyez pas tout en secret : montrez vingt lignes telles qu’elles sont, avec leurs trous. Ce sont elles qui disent la taille réelle du travail.` },
        { q: 'Une carte peut-elle fonctionner sans internet ?', a: `Oui, si une région est préparée et gardée dans le téléphone, si les fiches y sont aussi, et si les relevés attendent le réseau pour partir. Vérifiez que le fournisseur du fond de carte autorise l’usage hors ligne : certains serveurs l’interdisent. La position, elle, vient du GPS et n’a pas besoin d’internet.` },
        { q: 'Comment gérer les noms de lieux en arabe, en français et en tamazight ?', a: `Une seule fiche par lieu, avec un nom affiché par langue et une liste de variantes pour la recherche. Elle doit accepter les accents oubliés, la hamza, le tiret, l’article collé ou séparé. Montrez la commune et la wilaya pour distinguer deux lieux du même nom. Dans l’écran arabe, les menus se retournent, mais l’est reste à droite.` },
        { q: 'Le GPS d’un téléphone est-il assez précis ?', a: `Pour trouver un magasin, oui. Le site officiel américain du GPS donne environ 4,9 m sous un ciel dégagé, et moins bien près des bâtiments et des arbres. Pour une vanne enterrée ou une borne, demandez du matériel et une méthode adaptés. Dans tous les cas, l’application doit enregistrer la précision annoncée au moment de la mesure, et pas seulement la position.` },
        { q: 'Peut-on utiliser des limites officielles, le cadastre ou un drone ?', a: `Demandez-le avant de commencer à un avocat ou une avocate, ou à l’administration compétente : des règles et des autorisations s’appliquent, et cette page ne les résume pas. Côté technique, une limite officielle se prend auprès de l’organisme qui en est responsable, avec sa date et sa source. On ne la redessine pas à la main.` },
        { q: 'Qui doit mettre la carte à jour ?', a: `Une personne nommée par couche, et les équipes qui passent de toute façon devant les objets. Chaque objet affiche la date de sa dernière vérification et le nom de la personne qui l’a faite. Passé un certain âge, il change d’apparence et rejoint une liste à revoir. Si personne ne peut tenir ce rôle, repoussez le projet.` },
        { q: 'Que faut-il savoir sur le fond de carte ?', a: `Qui le fournit, quel texte d’attribution afficher, quel volume est permis, et si l’usage commercial ou hors ligne est accepté. Les données d’OpenStreetMap sont ouvertes, à condition de les citer, mais les serveurs publics du projet ont leurs propres règles d’usage. Pour un service qui compte, prévoyez un fournisseur avec un contrat ou votre propre serveur.` },
        { q: 'Que peut faire l’IA avec une carte ?', a: `Lire un plan ancien et proposer des contours, suggérer une catégorie à partir d’une photo, trouver des doublons, répondre à une question en mots simples avec la liste des objets utilisés. Une personne confirme. Elle ne doit ni inventer une position, ni tracer une limite officielle, ni identifier des gens.` },
        { q: 'De quoi dépend le budget d’une carte interactive ?', a: `De l’état de vos données d’abord. Puis du nombre de rôles, de la mise à jour depuis le terrain, du travail hors ligne, des mesures et des itinéraires, des logiciels à relier, et des conditions du fond de carte. Personne ne peut le dire sérieusement sans un périmètre écrit. Demandez-le, avec une première étape courte et une preuve à la fin.` },
      ] },
    ],
    pullQuotes: [
      { after: 1, text: 'Une carte convainc trop facilement. Écrivez d’abord la question.' },
      { after: 10, text: 'Trois cartes vraies, trois quartiers différents.' },
      { after: 15, text: 'Un tableur périmé gêne quelqu’un. Une carte périmée reste belle.' },
    ],
    cta: { eyebrow: 'Vos lieux, vos objets, votre question', title: 'Quelle question votre carte doit-elle résoudre lundi ?', body: 'Écrivez-la en une phrase, joignez dix lignes de votre fichier sans données personnelles, et dites qui agira après avoir lu la réponse. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: '/blog/application-gps-hors-ligne-algerie-2027-carte-sans-internet-sahara-montagne-trace-retour/', kind: '2027', name: 'Application GPS hors ligne : le point bleu, la carte, le départ' },
      { href: L.livrer, kind: 'Adresses', name: 'Livrer quand il n’y a pas d’adresse' },
      { href: L.camion, kind: 'Tournées', name: 'Le camion qui repasse deux fois' },
      { href: L.horsligne, kind: 'Hors ligne', name: 'Travailler quand le réseau tombe' },
      { href: L.photos, kind: 'Preuves', name: 'Des photos qui font foi' },
      { href: L.excel, kind: 'Données', name: 'Importer un fichier Excel chaque semaine' },
      { href: L.annuaire, kind: 'Annuaire', name: 'Des centaines de fiches vérifiées' },
    ] },
  },
  en: {
    kind: 'Networks, land, services · Algeria · 2027',
    title: 'Create an interactive map in Algeria (2027): GIS software, a web map on your site, and the question to write first',
    dek: 'The map was ordered “with everything on it”. It arrived with 300 pins, and everybody found it beautiful. The following Monday, it helped nobody. A map is not a decoration: it is an answer. Here is how to write the question, set down only what it needs, and keep the map alive.',
    publishedAt: 'December 2026', readTime: '30 min read', author: 'Symloop', about: ['Create an interactive map', 'GIS software', 'GIS in Algeria', 'Geographic information system', 'Mapping software', 'Mapping application', 'Interactive map on a website', 'Build a GPS app', 'Offline map', 'Geographic data'],
    intro: [
      `**To create an interactive map, start with a question, not with a background map.** Where is the nearest shop? What is broken near me? Which plot is still free? Until the question is written, nobody knows what to put on top.`,
      `You run a network of shops, branches, clinics or stations, and your customers look for the nearest one. Or you manage poles, meters, containers, signs or plots, in a spreadsheet where nobody can see where things are. Or you sell plots, and you want a plan people can click on. Or you work for a municipality or a public body that wants to show works and receive reports. Or somebody has asked you, in the IT department, for “a GIS”, a geographic information system. Or your future product is a map. This page is for you.`,
      `**Ten addresses on a page, or a map for a single presentation? An existing free tool does that very well, in one sitting.** Use it. The rest is about the map that lives: it changes, several people feed it, and it is linked to your data. One clarification, once: aerial images and drones, official boundaries and the land registry, sensitive sites, the location of people, all of this depends on rules and authorisations. Those questions are to be answered by a lawyer, or by the competent administration. We do not answer them. The 300 points, the 8 districts and the 12 premises on this page are constructed examples. The pages quoted were read in December 2026.`,
    ],
    sections: [
      { heading: 'It is magnificent. And on Monday, what do we do?', body: [
        `A meeting room. The screen lights up. The country fills with pins: customers, shops, depots, lorries, competitors, municipal limits. Three hundred points. Somebody says “oh, that is quite something”. People zoom in, zoom out, applaud.`,
        `Then a voice from the back: “So, where do we open?” Silence. The map shows everything. **It answers nothing.**`,
      ], after: [
        `An invented scene. The person who ordered that map was not wrong to want it, and the person who built it did what was asked. One line was missing at the start, just one: the question.`,
      ] },
      { heading: 'The empty model on the bench', body: [
        `Watch somebody who makes relief models. They cut plates of wood and stack them, contour after contour. Then they stop, a pin in their hand, and ask: “What is this model for?” To explain a flood, they will add the water and the bridges. To place an antenna, they will add the summits. Never both, “just in case”.`,
        `Your map deserves the same demand. **Write the question in one sentence, with a question mark, and the name of the person who will act after reading it.** “Which street lamps do we repair on Monday, in which order, with which team?” That is a question. “Visualise our assets” is not one.`,
      ], after: [
        `There is one more reason to be demanding. **A map convinces too easily.** A wrong pin looks as sure of itself as a right one. The biggest patch of colour may simply show where the most people live. And a flat map does not keep areas. We are going to look at these three traps, with numbers.`,
      ] },
      { heading: 'Six questions, six different maps', body: [
        `Here are six families of questions. Look for yours. If you tick four of them, you have four maps, and you have to choose which one comes first.`,
      ], preOrdered: [
        `**“Where is the nearest one?”** Finding a shop, a clinic, a station. It needs: correct points, opening hours that are up to date, and the person’s position, if they agree to share it.`,
        `**“Which one do I choose?”** A plot, a shop unit, a seat. It needs: drawn zones, a state (free, reserved, sold) linked to the sale, and a record. For a housing development, see also [selling off plan](${L.promoteur}).`,
        `**“What state are my things in?”** Poles, meters, containers, valves, signs. It needs: a number for each object, the date it was last checked, a way to update it from the field.`,
        `**“Where is it worse than elsewhere?”** Comparing zones. It needs: the limits of the zones, taken from the right source, and something that makes the comparison honest, per resident or per km².`,
        `**“There is a problem, here.”** Reporting. It needs: a point, a photo, a category, a person who validates, and a reply to whoever reported it.`,
        `**“Which way does it go?”** A bus line, a pipe, a fibre. It needs: lines that really touch at their ends, and a direction. Otherwise the drawing is pretty and the network is cut.`,
      ], after: [
        `Three neighbouring subjects already have their own page, and we do not repeat them here. Finding and confirming a customer’s address: [delivering without an address](${L.livrer}). Organising a lorry’s stops: [delivery rounds](${L.camion}). Following vehicles: [managing a fleet](${L.parc}) and [the list of GPS tracking solutions](${L.gps}).`,
      ] },
      { heading: 'What if a simple list answered better?', body: [
        `Take your question. Remove the place. Does the decision change? **If the place changes nothing to the decision, you do not need a map.**`,
      ], list: [
        `**“Which shops sold the least this month?”** A sorted list. The map would make you hunt for colours where an order is enough.`,
        `**“How many contracts end in March?”** A number.`,
        `**“How are breakdowns changing over time?”** A curve. For questions like these, a [dashboard](${L.tableau}) does the job better.`,
        `**“Which breakdowns can I repair without crossing the town twice?”** Ah. Here, the place decides. That is a map.`,
      ], after: [
        `So a good tool offers both, side by side: the map, and the same information as a list. Click on a line, the pin lights up. Click on the pin, the line comes to the top. Nobody is obliged to like maps.`,
      ] },
      { heading: 'A point, a line, a zone. And behind it, a record', body: [
        `Everything you set down will have one of these three shapes. A point for something seen from afar, a shop, a tree. A line for what passes, a street, a pipe. A zone for what covers, a plot, a district.`,
        `The choice depends on the question, not on the object. To find a school, a point is enough. To know whether a piece of land touches the school, you need its outline.`,
      ], after: [
        `**But the map is only a door.** Behind each object there is a record: a number that never changes, a name, a state, a photo, a date, the history. The record is what has value. A pin without a record says “there is something here”, and somebody has to phone to find out what. Begin by writing the record, in eight lines. If you cannot fill it in for ten real objects, do not draw yet.`,
      ] },
      { heading: 'Where your objects will come from', body: [
        `Four sources, which mix without difficulty if each of your objects keeps its number.`,
      ], list: [
        `**Your spreadsheet.** It already has the names, the states, the dates. It lacks two columns of coordinates, or it has a single one that says “near the roundabout”. Import it, refuse the shaky lines with a reason, do it again every week without breaking anything: [importing an Excel file](${L.excel}).`,
        `**The field.** A person stands in front of the object, taps, takes a photo, chooses a state. It is the safest source, because somebody really saw the thing.`,
        `**Existing open data.** Streets, buildings, watercourses. Useful as a background. Read their licence, and check a small area you know by heart before trusting the rest.`,
        `**Your plans, in PDF or as technical drawings.** A housing plan does not know where it is. It has to be “fitted”: choose a few points visible both on the plan and on the ground, the corner of a wall, a crossroads, and lay the plan on top. Then check with a point you did not use.`,
      ], after: [
        `**An official boundary is taken from the body responsible for it. It is never drawn by hand,** not even “to go faster”. Write its source and its date on the map.`,
      ] },
      { heading: 'One place, two numbers. How many digits?', body: [
        `A point on Earth is written with two numbers: latitude, from south to north, and longitude, from west to east. What remains is how many digits to keep after the decimal point. Too few, and your manhole lands in the next district.`,
        `Nothing invented here, it is a computation. Take one point in the centre of Algiers, round it, and measure how far it can move. The largest error is half a unit of the last digit. One degree of latitude is about 111 km; one degree of longitude is 111 km multiplied by the cosine of the latitude. **Slide, and watch the plates close in on the peg.**`,
      ], visual: 'decimales', after: [
        `With no decimal, the point can be wrong by about 56 km north to south. With 1 decimal, 5.6 km. With 2, 560 m: that is a district. With 3, 56 m. With 4, 5.6 m: a building. With 5, 0.56 m: a cover in the street. **Each extra digit divides the error by ten.** The GeoJSON standard, a format for exchanging geographic data, gives the same order of magnitude: [RFC 7946](${L.geojson}) says that 6 decimals amount to about ten centimetres.`,
        `**But writing more digits does not make the measurement more exact.** A phone can display seven decimals and be in the wrong street. The official American GPS site says that a smartphone is typically accurate to within [4.9 m under an open sky](${L.gpsgov}), and less near buildings, bridges and trees. So ask two things of the application: to keep 5 or 6 decimals, and to store the accuracy the phone announced at the moment of the measurement.`,
      ] },
      { heading: 'Algiers, on the shores of Lake Turkana', body: [
        `Two numbers, and a mistake you recognise at first glance once you have seen it. Algiers lies around 36.75 north and 3.06 east. Swap the two numbers: 3.06 north and 36.75 east. **You are now in northern Kenya, near Lake Turkana.** All your shops are there, in good order, in the middle of nowhere.`,
        `Nobody was careless. People say “latitude, longitude” out loud. But in a GeoJSON file, the order is reversed: [RFC 7946](${L.geojson}) writes longitude first, then latitude, “precisely in that order”. Two conventions, a single file.`,
      ], list: [
        `**Give the columns a name.** “latitude” and “longitude”, never “x” and “y”, never “coordinates”.`,
        `**Put up a barrier.** If all your places are in Algeria, the import must refuse a point that falls elsewhere, and say which one.`,
        `**Look at ten points picked at random,** on the map, with a person who knows the places. Not the first ten.`,
        `**Beware of zero.** An empty field becomes 0 and 0, a point in the ocean, off the coast of Africa. A missing point has to stay missing.`,
      ] },
      { heading: 'The point placed on the town hall', body: [
        `A tool looks for an address and does not find it. Instead of saying so, it places the point in the centre of the municipality. Twenty customers now live in the town hall. On the map, those twenty pins look exactly like the others.`,
        `**A doubtful point has to look doubtful.** A hollow pin instead of a solid one, a question mark, a sentence in the record: “placed in the centre of the municipality, address not found”.`,
      ], list: [
        `**Three levels are enough:** checked at the place itself, placed from an address, placed approximately.`,
        `**The list of doubtful points is a page of its own,** which somebody empties a little every week.`,
        `**A calculation does not mix the three.** “The nearest” must not suggest an approximate point without saying so.`,
      ], after: [
        `And if your difficulty is the address itself, its landmark, its confirmation by the person who lives there, everything is in [delivering without an address](${L.livrer}).`,
      ] },
      { heading: 'Three hundred pins, and only a few can be seen', body: [
        `Back to the meeting room. Three hundred invented points, on an invented territory: many in three towns, a few everywhere else. On the screen they tread on each other. You believe you see a few dozen shops; there are three hundred.`,
        `The solution is called grouping: several pins that are too close become one large peg that carries their number. Our rule fits in one sentence. Points are taken in the order of the list; closer than 8% of the width of the frame to a mark already set, a point joins it; otherwise it sets its own. **Zoom, and count what would stay hidden.**`,
      ], visual: 'piquets', after: [
        `At level 1, the whole territory fits in the frame: 300 points, 38 marks. Without grouping, 271 pins would be hidden, wholly or partly, under another one. At level 3, the frame shows only a quarter of the width: 125 points, 44 marks. At level 5, 29 points and 21 marks, and you can finally see places. **The map never had too many points. It was showing them all at the same moment.**`,
        `Three details separate good grouping from a gadget. The number can be read on the mark, instead of being hinted at by its size. A tap on it moves closer until the group opens. And two objects in exactly the same place, two doctors in the same building, open as a list, because no zoom will ever separate them.`,
      ] },
      { heading: 'Three colours, three guilty districts', body: [
        `An invented town, eight districts, one month of reports: 441 street lamps not working. You want a coloured map, darker where “things are bad”. But what does “bad” mean? The number of breakdowns? The number per 1,000 residents? The number per km²?`,
        `The 441 reports do not change. **Change only what the colour means, and see which district becomes the darkest.**`,
      ], visual: 'quartiers', after: [
        `With the number, C is in the lead: 120 reports. Per 1,000 residents, it is G, with 20, although it has only 30 reports in all, because just 1,500 people live there. Per km², it is A: 64 reports over 2 km², which makes 32. **Three true maps, three different districts.**`,
        `None is better than the others. Each one serves a decision. The number says where to send the most teams. The number per resident says where residents suffer the most. The number per km² says where a team will repair the most lamps while walking the least. With the number alone, a very populated district can come out ahead even if it is well looked after. **So write the decision first, and the colour will follow.** For containers and collections, the same reasoning applies: [waste management](${L.dechets}).`,
      ] },
      { heading: 'A legend you can read without guessing', body: [
        `A coloured map is a sentence. The legend is its grammar. If it takes more than five seconds, people do not read it, and each of them invents their own.`,
      ], list: [
        `**Four classes, five at most.** Nobody can tell eleven blues apart on a phone in the sun.`,
        `**A single hue, from light to dark,** for a quantity. Different hues, for categories.`,
        `**Words, not the name of a column.** “More than 15 breakdowns per 1,000 residents” instead of “brk_rt_2”.`,
        `**Never red and green alone.** Some people cannot tell them apart. Add a shape, a sign, a number. The web’s accessibility rules ask for it too: [colour must not be the only means](${L.wcag}) of giving information.`,
        `**“No data” has its own look.** An empty zone is not a zone at zero. Hatch it, and say so.`,
        `**The date under the title.** A map without a date believes it is today’s.`,
      ], after: [
        `In our example, the wood rises by one plate with each class: the height can be read even in black and white. Print your map on an old printer. If it still tells the truth, it is a good one.`,
      ] },
      { heading: 'What stays on the bench', body: [
        `A map is built in layers, like the model. A layer for customers, one for your shops, one for the roads. The temptation is to switch them all on. Let us try the opposite.`,
        `Question: where should the next shop open? A constructed example: 12 invented premises, and four conditions answered by yes or no. **Tick them one by one. The pegs that fail lie down.**`,
      ], visual: 'locaux', after: [
        `Enough customers around: 9 are left. At least 2 km from your own shops: 5. The lorry can stop: 3. Free before March 2027: 2. **B and G. You can go and see them this afternoon.** That is what a map that answers looks like: in the end, few pegs are left, and somebody picks up their keys.`,
        `Notice what is not there. Administrative limits, all the roads, competitors: put aside on the bench, because in this example they do not change the answer. If they change it for you, make them a fifth condition. **A layer earns its place if, with it switched off, you would decide differently.** Otherwise it is noise.`,
      ] },
      { heading: 'The flat map makes the north bigger', body: [
        `You trace the outline of a field on the map of your site, and the tool announces an area. Do you believe it? The Earth is round, the screen is flat, and the projection used by the web map, called Web Mercator, stretches things more and more as you move away from the equator. One [mapping documentation page](${L.mercator}) says it plainly: it significantly distorts scale and area, but it keeps the shape of small objects, which is very handy for finding your way.`,
        `Again a computation, not an invention. The same square field of 10 hectares, placed in five towns and measured with a ruler on the flat map, with no correction. We use the simple spherical formula: the area is multiplied by 1 ÷ cos²(latitude). **Choose a town.**`,
      ], visual: 'plate', after: [
        `In Algiers, 10 hectares become 15.58, which is 55.8% too much. In Annaba, 15.64. In Ghardaïa, 14.05. In In Salah, 12.64. In Tamanrasset, 11.77, which is 17.7% too much. **The same field, five areas, and only one true.** For a price per square metre, a dose of fertiliser or a quote for a fence, the gap costs money.`,
        `The right method exists and there is nothing rare about it. An area is measured with a geodesic computation, on the shape of the Earth, or with a projection suited to the place. Never with a ruler on the web map. The PostGIS database, for example, [documents both ways of computing](${L.area}): flat, in the units of the projection, or on a spheroid, in square metres. Ask every company: “How does your application measure an area?” Then give them a field whose real size you know.`,
      ] },
      { heading: 'Five hundred metres, with a river in the middle', body: [
        `“The nearest” has two meanings. As the crow flies, the branch is 500 metres away. By road, you have to go back up to the bridge. A person looking for the pharmacy on duty with a sick child does not fly.`,
      ], list: [
        `**As the crow flies** is enough to sort places that are far apart, or to say “in your town”.`,
        `**By road** becomes necessary as soon as there is a mountain, a river, an expressway, an entrance on one side only. You then need a routing engine and a road network that is kept up to date.`,
        `**“10 minutes away”** depends on the hour. If you write it, say where that time comes from.`,
      ], after: [
        `The honest rule: the screen says what it measured. “500 m as the crow flies” is information. “500 m” alone is a promise the person will have to walk.`,
      ] },
      { heading: 'A map dies in silence', body: [
        `A spreadsheet that is out of date ends up bothering somebody: a total does not add up. A map that is out of date bothers nobody. It stays beautiful. The branch moved in June, the pin is still smiling, and customers find a closed shutter.`,
      ], preOrdered: [
        `**Each object says when it was last checked, and by whom.** Not “modified on”, which changes as soon as somebody corrects a comma. Checked: somebody looked at the thing.`,
        `**Each layer has a person in charge,** with a name. Containers: this colleague. Opening hours: that one. A layer without a name is switched off.`,
        `**Beyond an age you decide, the pin turns pale** and moves to a “to review” list. The tool asks for it; you do not have to think about it.`,
        `**Updates are made from the field, in three gestures:** open the object, choose the state, take a photo. How a photo keeps its date and its value: [photos that stand as proof](${L.photos}).`,
        `**Nothing is deleted, it is closed.** “Closed on 12 June” explains. A pin that has vanished leaves everybody wondering whether it ever existed.`,
      ], after: [
        `Who can move a point, who can only suggest, who changed what: that is settled like any other permission, with [roles and a log](${L.roles}). On a map, plan for the unlucky gesture too. A finger that slips moves a marker by 40 metres. Moving a point has to ask for confirmation, and it has to be possible to undo it.`,
      ] },
      { heading: 'When the public sets a pin', body: [
        `A street with no light, a pavement dug up, a container on its side. Residents see it before you do. Giving them the map is a good idea, on one condition: **what the public suggests does not appear before a person has read it.**`,
      ], list: [
        `**Three fields, not twelve:** the place, a photo, a category. The phone suggests the place, the person corrects it with a finger.`,
        `**“Already reported.”** The tool shows nearby reports before creating a new one. The person adds their voice to the first, instead of setting a thirtieth.`,
        `**A human validation.** The photo of a face, a number plate or an insult is set aside. The category is corrected.`,
        `**A reply.** “Received”, “planned”, “repaired, here is the photo”. Without a reply people stop reporting, and the map begins to say that all is well.`,
      ], after: [
        `That last point also matters when you read the map: a district with no report may be a district where nobody knows the application. For municipalities and public bodies, the technical side of these projects is described in [digitising public services](${L.publics}) and in [the call for tenders for software development](${L.appel}).`,
      ] },
      { heading: 'On the edge of the track, one bar of signal', body: [
        `A map is heavy, because its background is made of images or pieces of data that arrive one by one. At the office, that is fine. On the edge of a track, the screen stays grey, with your pins floating on nothing.`,
      ], list: [
        `**The list arrives first.** The ten nearest places, as text. The map comes next, if it can. Nobody should wait for an image to read a phone number.`,
        `**Send only what can be seen.** The points in the frame, already grouped by the server, not all those in the country. Other ways to lighten a screen: [a fast application on a weak network](${L.lente}).`,
        `**One region prepared, kept on the phone.** Before leaving, the team loads its area, at a chosen level of detail. Not the whole country.`,
        `**Readings are noted on the spot and leave later.** If two people changed the same pole, the tool shows both versions: [working offline](${L.horsligne}).`,
        `**GPS does not need the internet to give a position.** The drawing around it does. Tell the teams, and they will make better use of it.`,
      ], after: [
        `Building a GPS app for field teams mostly means getting these five lines right. Try it in flight mode, outdoors, with dusty fingers.`,
      ] },
      { heading: 'The background map belongs to somebody', body: [
        `The streets under your pins do not fall from the sky. Somebody surveyed them, somebody else serves them. **Before choosing, ask four questions: who supplies it, on what conditions, for what volume, and what text has to be displayed?**`,
        `Take OpenStreetMap, a database of streets and places built by contributors. Its data are open, under a licence that asks you [to credit it and to state that licence](${L.osm}). But open data does not mean a server at your service. The background images served by the project’s own machines come with [a usage policy](${L.tiles}): attribution has to stay visible on the map, availability is not guaranteed, a commercial service may lose access at any point, and both bulk downloading and offline use are prohibited on that server.`,
      ], after: [
        `So three serious paths remain: a supplier with a contract, your own background-map server built from open data, or a very simple background you prepare yourself. **Have it written in the scope who pays for the background map, in whose name the account is, and what happens the day the volume doubles.** And keep the possibility of changing it: your objects are yours, the background can be replaced.`,
      ] },
      { heading: 'One village, three spellings', body: [
        `The same place is written in Arabic, in French, sometimes in Tamazight, with or without a hyphen, with or without “El”. One person types “Bordj”, another “Bourj”, a third “برج”. If the search knows only one spelling, the other two people believe you are not there.`,
      ], list: [
        `**One place record, several names.** The name displayed in each language, and the variants accepted by the search.`,
        `**The search forgives:** accents, hamza, hyphens, an article joined or separate, a doubled letter. The techniques are in [searching in Arabic and French](${L.recherche}).`,
        `**Two places with the same name are told apart** by municipality and wilaya, in the list, before the tap.`,
        `**The Arabic screen turns around, the map does not.** The menus move to the right. East stays on the right. The details are in [an application in Arabic and French](${L.bilingue}).`,
      ], after: [
        `For the official spelling of a name, take the source of the body responsible for it, and keep the other spellings as variants. The search is there to find, not to correct people.`,
      ] },
      { heading: 'The same map for a person who cannot see it', body: [
        `A blind person, a person who moves with the keyboard, a person whose hand shakes. A map made only for the mouse closes the door on them.`,
      ], list: [
        `**Everything on the map exists as a list,** with the same filters. Not a reduced version: the same one.`,
        `**The keyboard is enough.** Move from one result to the next, open the record, come back, with no trap.`,
        `**Targets you can touch without aiming,** and “plus” and “minus” buttons in addition to the two-finger gesture.`,
        `**Text that grows** when the person enlarges the characters on their phone.`,
      ], after: [
        `This list serves everybody. In the sun, on a bus, on a cracked screen, a list sorted by distance is quicker than a map.`,
      ] },
      { heading: 'To a search engine, your map is silent', body: [
        `A pin is not text. If your forty branches exist only on the map, a web page holds almost nothing for a search engine to read: no address, no opening hours, no district name.`,
        `**Give each place its own page.** Its name, its address and landmark, its hours, its phone number, two photos, what people find there and nowhere else. The map leads to these pages, and the pages lead to the map.`,
      ], after: [
        `We promise no ranking, and nobody should. But a page that can be read has a chance of being found. A map alone gives the search engine almost nothing to read. When the places are not yours but those of hundreds of companies, your project is rather [an online directory](${L.annuaire}), with verified records.`,
      ] },
      { heading: 'What your map must not say', body: [
        `A public map is read by customers, and by others. An isolated depot with its closing times, the home of a person who reported a breakdown, the route of a technician working alone: each point may be one piece of information too many.`,
      ], list: [
        `**Two maps, two audiences.** The one on the site, the one for the team. Not a single map where buttons are hidden.`,
        `**The server sends only what the person is allowed to see.** A point hidden on the screen but present in the file is a published point.`,
        `**To blur a place is to replace it with its zone,** not to shift it a hundred metres at random.`,
        `**A person’s position is asked for, used once, and not kept** without a written reason.`,
      ], after: [
        `What may be shown, photographed or recorded is decided with your legal adviser or the administration, before the first line of code. Where the data sleeps is another choice: [a server in Algeria or in Europe](${L.heberger}).`,
      ] },
      { heading: 'Plugging the map into what you already have', body: [
        `An isolated map forces somebody to copy things over. That person will grow tired of it, and that is normal. Link it.`,
      ], list: [
        `**The ERP or the sales software:** a sold plot changes colour because the contract is signed, not because somebody remembered the map.`,
        `**The CRM and the orders:** a tap on a zone, and you see the customers with no visit for three months.`,
        `**Sensors:** the level of a tank, a temperature, a meter. The map shows the last value, and above all its age. A silent sensor is not a sensor at zero.`,
        `**Partners:** they read one layer, only one, with their own key: [opening an API](${L.api}).`,
      ], after: [
        `**The rule: a piece of information has a single home.** The price of the plot lives in the sale, the outline of the plot lives in the map, and the number of the plot links them. How to plug into software that planned nothing for it: [linking existing software](${L.integrer}).`,
      ] },
      { heading: 'What AI can read on a map', body: [
        `It is fast at what tires the eyes. It does not know what it has not seen.`,
      ], list: [
        `**Reading an old plan:** spotting plot numbers, suggesting outlines. A person checks them one by one.`,
        `**Suggesting a category** from a photo: street lamp, pavement, container. The person who validates keeps control.`,
        `**Bringing duplicates together:** two records 12 metres apart, two names almost the same. It asks, it does not merge.`,
        `**Answering a question in plain words.** “Which poles in the north sector have not been seen since June?” The answer has to come from your database, with the list of objects used, so that somebody can check.`,
      ], after: [
        `**What it must not do:** invent a missing coordinate, trace an official boundary, decide alone where the money goes, or recognise people. And if it does not know, it has to say so. “I found nothing” is better than one more pin on the town hall. What we build in this field is described on [the AI page](${L.ai}).`,
      ] },
      { heading: 'The vocabulary, for the person in IT', body: [
        `Somebody asked you for “a GIS” on a Thursday at 4 pm. Here are the words, and the advice that goes with them.`,
      ], list: [
        `**A spatial database,** such as PostGIS, the extension of PostgreSQL. It can answer “which ones are in this zone?”. Keep your objects there, with the rest of your data, not in scattered files.`,
        `**A coordinate system, written down.** Every dataset has a code, called EPSG. Note it next to the data. Two files a few hundred metres apart may be two different systems that nobody named.`,
        `**A spatial index.** Without it, each search goes through the whole table. Check that it exists, and that it is really used.`,
        `**Grouping on the server side.** The phone receives 44 marks, not 125 points.`,
        `**Image tiles or vector tiles.** The first are pictures cut into squares. The second are data that the device draws, which makes it possible to change the language or the style.`,
        `**GeoJSON** to exchange objects, longitude first. Handy for a few thousand objects, heavy beyond that.`,
        `**WMS, WFS, OGC API:** standard services to read or exchange layers with an existing GIS. Ask which ones your partner can already read, instead of building them all.`,
        `**Geodesic computations** for areas and distances, with an automatic test on a known field.`,
        `**A history for each object**: shape, state, author, date. It should be possible to display the map of 1 March.`,
        `**A complete export, in an open format,** tested before signing. Your data have to be able to leave.`,
      ], after: [
        `None of this is exotic. The difficulty is elsewhere: the data, and the people who keep them up to date.`,
      ] },
      { heading: 'The specialists’ GIS and everybody else’s map', body: [
        `Desktop GIS software and a map on the web are not the same tool. The first is a workshop. The second is a shop window, or a counter.`,
      ], list: [
        `**Desktop GIS software** serves one or two trained people: preparing layers, fitting a plan, crossing data, producing a map to print. QGIS is an example. [Its site](${L.qgis}) presents it as free and open source software, for Windows, Mac and Linux, which reads many formats and open web services.`,
        `**The web map** serves fifty people, or five thousand, who have never heard the word “projection”. A search field, a list, a record, a button.`,
      ], after: [
        `The two can share the same database. The specialists prepare the layers in their software, the web map shows them, the field corrects the states. **Giving a salesperson a desktop GIS means handing them a workshop when they asked for a screwdriver.** And giving a GIS specialist only a web map means taking their tools away.`,
      ] },
      { heading: 'In these cases, build nothing', body: [
        `Existing map tools handle the simple case very well. Frankly.`,
      ], list: [
        `**About ten places that hardly move.** An existing map, embedded in your page, and the list of addresses as text below it.`,
        `**A map for one meeting.** A free tool, a picture, and it is done. Use the time you saved to write the question.`,
        `**Two specialists, and nobody else looks.** A desktop GIS, tidy folders, a backup.`,
        `**Nobody to look after the data.** A map of your own, with nobody in charge, will end up wrong. Name the person first.`,
        `**A wish for 3D or augmented reality.** That is another subject, with [its own page](${L.ra}).`,
      ], after: [
        `**Build when the map decides with data of your own:** states that change, teams in the field, different permissions, a link with sales or maintenance. Or when the map is the product.`,
      ] },
      { heading: 'Use, link or build', body: [
        `Three paths, from the shortest to the longest. Stopping at the second is a good decision whenever it is enough.`,
      ], list: [
        `**Use** an existing mapping tool. Check before committing: the complete export, Arabic, the volume limits, who sees what, and what becomes of the map if you stop.`,
        `**Link.** Your spreadsheet or your ERP stays the source, mapping software displays it, a bridge keeps them in step. The map updates without anybody thinking about it.`,
        `**Build** a mapping application made to measure, on the web, on phones, or inside the software your teams already open.`,
      ], after: [
        `If the map is your product, sold to several clients, each client has to have their own layers, teams and permissions, sealed off from the others: [building a SaaS](${L.multi}).`,
      ] },
      { heading: 'From the first question to the last pin', body: [
        `One step, one proof. No proof, no next step.`,
      ], preOrdered: [
        `**One real question, one real layer, fifty real objects.** Proof: a person goes out with their phone, looks, and the fifty objects are where the map says. The ones that are not teach you more than the others.`,
        `**The record.** Proof: somebody who took no part in the project opens an object and understands what to do.`,
        `**The import.** Proof: a file damaged on purpose, swapped columns, zeros, duplicates, is refused line by line, with reasons.`,
        `**The list and the map together.** Proof: the right place is found without ever touching the map.`,
        `**Updating from the field, with no network.** Proof: phone in flight mode, three states changed, three photos, everything arrives on return, once.`,
        `**Permissions.** Proof: an outside person looks at what the server sends, and finds nothing hidden in it.`,
        `**Measurement.** Proof: a field whose area you know, and the application gets it right.`,
        `**Large numbers.** Proof: all your data, on the oldest phone in the team.`,
        `**The link with your system.** Proof: a signed sale changes the colour of the plot without anybody opening the map.`,
        `**The export.** Proof: the file opens in another piece of software, and nothing is missing.`,
      ], after: [
        `The first step answers the only question that matters at the beginning: are your data true?`,
      ] },
      { heading: 'The page to send, before any demonstration', body: [
        `One page, the same for every company. Write it with a person who goes out into the field.`,
      ], preOrdered: [
        `**The question,** with its question mark.`,
        `**Who asks it, and what that person will do** five minutes after reading the answer.`,
        `**The objects:** points, lines or zones, how many today, how many in two years.`,
        `**The record,** in eight lines, filled in for three real objects.`,
        `**Where the data come from,** in what state, with an extract of twenty lines that nobody has cleaned.`,
        `**Who updates, and how regularly.**`,
        `**Who sees what:** the public, the team, the management, a partner.`,
        `**The accuracy needed:** a town, a street, a door, a valve.`,
        `**The field:** which phones, which network, outdoors or indoors.`,
        `**The languages,** and three place names that are written in several ways.`,
        `**What gets measured:** areas, distances, routes, or nothing.`,
        `**The software to link,** and the name of the person who knows it.`,
        `**What you do not want to see on the map.**`,
        `**The first proof:** which fifty objects, in which sector, with whom.`,
      ], after: [
        `To turn it into a document that can be priced and compared, follow [the specification of an application](${L.cahier}).`,
      ] },
      { heading: 'The best companies to create an interactive map in Algeria', body: [
        `This page ranks nobody. Let us say it clearly: **we have not checked which of these companies have already built a mapping application or a GIS.** Ask them. Here are lists with their sources, so that you know whom to write to.`,
      ], list: [
        `**A map on your site, with a page per place:** the [web agencies in Algeria](${L.webList}).`,
        `**An application for field teams:** the [mobile app development companies](${L.mobileList}).`,
        `**A tool linked to your data and your ERP:** [custom software development](${L.surMesure}).`,
      ], after: [
        `Then, seven questions. The same for every company, ours included.`,
      ], ordered: [
        `**“Here is our question. Which layers would you leave out?”** A good answer takes things away.`,
        `**“Here are twenty lines of our file, as they are. Show them to us on a map, and say which ones are wrong.”**`,
        `**“This field measures 10 hectares. How many does your application find, and with what method?”**`,
        `**“Who supplies the background map, on what conditions, and in whose name is the account?”**`,
        `**“Switch the network off. What does the person in the field see?”**`,
        `**“How will we know, in a year, that a point is out of date?”**`,
        `**“Take all our data out, now, and open them in another piece of software.”**`,
      ] },
      { heading: 'Symloop: bring the question, not the map', body: [
        `Symloop is a software company in Algiers and Sétif, with more than 100 projects delivered. It builds custom software, iOS and Android apps, web platforms, SaaS and AI systems, including private AI, on the client’s servers or in Europe.`,
        `Its way of working fits on four plates.`,
      ], list: [
        `**A written scope before starting:** the question, the layers, the record, the permissions, the way of measuring, and what stays on the bench.`,
        `**A demonstration every two weeks.** Come with a person from the field and your real data.`,
        `**The code and the accounts in the client’s name.** For another rule, about the background map or archiving for example, have it written in the scope.`,
        `**A rating of 5.0 on Clutch,** which you can read at the source.`,
      ], after: [
        `Look at [software development](${L.soft}) and [mobile applications](${L.mobile}), then [write to us](${L.contact}) with your question in one sentence and ten lines of your file, without personal data. And if a free tool is enough, use it.`,
      ] },
      { heading: 'What people ask before setting the first pin', faq: [
        { q: 'Can I create an interactive map for free?', a: `Yes. For about ten addresses, or a map shown only once, an existing free tool is enough, in one sitting. Look at its limits: number of points, number of visits, export, Arabic, who can edit. A map of your own is justified when it changes, when several people feed it, and when it is linked to your data.` },
        { q: 'How do I put an interactive map on my website, step by step?', a: `Write the question. Prepare a table: name, latitude, longitude, address, opening hours, phone. Check ten points at random. Choose a tool and read the conditions of its background map. Place the map in the page, with the same list as text beside it. Give each place its own page. Try it on an old phone, with a weak network. Finally, write down the name of the person who will keep it up to date.` },
        { q: 'What is the difference between GIS software and a web map?', a: `Desktop GIS software is a workshop for trained people: preparing layers, fitting a plan, analysing, printing. A web map is made for everybody else: searching, filtering, opening a record, reporting. The two can share the same database. A company with two specialists may need only the first.` },
        { q: 'Which data should I prepare before starting?', a: `Fifty real objects, with a number that will not change, a name, a state, a date of checking and a position. Add your plans, stating their date. Do not clean everything in secret: show twenty lines as they are, with their gaps. They are what reveals the real size of the work.` },
        { q: 'Can a map work without the internet?', a: `Yes, if a region is prepared and kept on the phone, if the records are there too, and if the readings wait for the network before leaving. Check that the supplier of the background map allows offline use: some servers prohibit it. The position itself comes from GPS and does not need the internet.` },
        { q: 'How should place names in Arabic, French and Tamazight be handled?', a: `One record per place, with a name displayed for each language and a list of variants for the search. It has to accept forgotten accents, the hamza, the hyphen, an article joined or separate. Show the municipality and the wilaya to tell apart two places with the same name. On the Arabic screen the menus turn around, but east stays on the right.` },
        { q: 'Is a phone’s GPS accurate enough?', a: `To find a shop, yes. The official American GPS site gives about 4.9 m under an open sky, and less near buildings and trees. For a buried valve or a boundary marker, ask for suitable equipment and a suitable method. In every case, the application should store the accuracy announced at the moment of the measurement, and not only the position.` },
        { q: 'Can I use official boundaries, the land registry or a drone?', a: `Before starting, have the question answered by a lawyer or by the competent administration: rules and authorisations apply, and this page does not summarise them. On the technical side, an official boundary is taken from the body responsible for it, with its date and its source. It is not redrawn by hand.` },
        { q: 'Who should keep the map up to date?', a: `One named person per layer, and the teams who pass in front of the objects anyway. Each object displays the date of its last check and the name of the person who did it. Past a certain age, it changes its look and joins a list to review. If nobody can hold this role, postpone the project.` },
        { q: 'What should I know about the background map?', a: `Who supplies it, which attribution text to display, what volume is allowed, and whether commercial or offline use is accepted. OpenStreetMap data are open, provided you credit them, but the project’s public servers have their own usage rules. For a service that matters, plan for a supplier with a contract or your own server.` },
        { q: 'What can AI do with a map?', a: `Read an old plan and suggest outlines, suggest a category from a photo, find duplicates, answer a question in plain words with the list of objects used. A person confirms. It must not invent a position, trace an official boundary, or identify people.` },
        { q: 'What drives the budget of an interactive map?', a: `The state of your data, first. Then the number of roles, updating from the field, offline work, measurements and routes, the software to link, and the conditions of the background map. Nobody can say seriously without a written scope. Ask for one, with a short first step and a proof at the end.` },
      ] },
    ],
    pullQuotes: [
      { after: 1, text: 'A map convinces too easily. Write the question first.' },
      { after: 10, text: 'Three true maps, three different districts.' },
      { after: 15, text: 'An outdated spreadsheet bothers somebody. An outdated map stays beautiful.' },
    ],
    cta: { eyebrow: 'Your places, your objects, your question', title: 'Which question should your map settle on Monday?', body: 'Write it in one sentence, add ten lines of your file without personal data, and say who will act after reading the answer. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. A written scope before starting, a demonstration every two weeks, code and accounts in your name.' },
    related: { label: 'Read next', items: [
      { href: '/blog/application-gps-hors-ligne-algerie-2027-carte-sans-internet-sahara-montagne-trace-retour/', kind: '2027', name: 'Offline GPS app: the blue dot, the map, the departure' },
      { href: L.livrer, kind: 'Addresses', name: 'Delivering when there is no address' },
      { href: L.camion, kind: 'Rounds', name: 'The lorry that comes back twice' },
      { href: L.horsligne, kind: 'Offline', name: 'Working when the network drops' },
      { href: L.photos, kind: 'Proof', name: 'Photos that stand as proof' },
      { href: L.excel, kind: 'Data', name: 'Importing an Excel file every week' },
      { href: L.annuaire, kind: 'Directory', name: 'Hundreds of verified records' },
    ] },
  },
  ar: {
    kind: 'شبكات وأراضٍ وخدمات · الجزائر · 2027',
    title: 'إنشاء خريطة تفاعلية في الجزائر (2027): برنامج نظم المعلومات الجغرافية، وخريطة على موقعكم، والسؤال الذي نكتبه أولاً',
    dek: 'طُلبت خريطة «فيها كل شيء». وصلت وعليها 300 وتد، ووجدها الجميع جميلة. وفي يوم الاثنين التالي لم تنفع أحداً. الخريطة ليست زينة: إنها جواب. إليكم كيف نكتب السؤال، ولا نضع إلا ما يحتاج إليه، ونُبقي الخريطة حية.',
    publishedAt: 'ديسمبر 2026', readTime: '30 دقيقة قراءة', author: 'Symloop', about: ['إنشاء خريطة تفاعلية', 'خريطة تفاعلية', 'خريطة تفاعلية للجزائر', 'برنامج نظم المعلومات الجغرافية', 'نظم المعلومات الجغرافية في الجزائر', 'برنامج رسم الخرائط', 'خريطة على موقع إلكتروني', 'تطبيق GPS', 'خريطة بلا إنترنت', 'البيانات الجغرافية'],
    intro: [
      `**إنشاء خريطة تفاعلية يبدأ بسؤال، لا بخلفية خريطة.** أين أقرب محل؟ ما المعطَّل بالقرب مني؟ أي قطعة ما زالت شاغرة؟ ما دام السؤال غير مكتوب، فلا أحد يعرف ماذا يضع فوقها.`,
      `تديرون شبكة محلات أو وكالات أو عيادات أو محطات، وزبائنكم يبحثون عن الأقرب إليهم. أو تسيّرون أعمدة وعدادات وحاويات ولوحات وأراضي، في جدول لا يرى فيه أحد أين توجد الأشياء. أو تبيعون قطعاً، وتريدون مخططاً يُضغط عليه. أو تعملون في بلدية أو هيئة عمومية تريد أن تعرض الأشغال وتستقبل البلاغات. أو طُلب منكم في مصلحة الإعلام الآلي «نظام SIG»، أي نظام معلومات جغرافية. أو منتجكم القادم هو خريطة. هذه الصفحة لكم.`,
      `**عشرة عناوين في صفحة، أو خريطة لعرض واحد؟ أداة مجانية موجودة تفعل ذلك جيداً جداً، في جلسة واحدة.** استعملوها. أما الباقي فيخص الخريطة التي تعيش: تتغير، ويغذيها أكثر من شخص، وترتبط ببياناتكم. وتوضيح نقوله مرة واحدة: الصور الجوية والطائرات بلا طيار، والحدود الرسمية ومسح الأراضي، والمواقع الحساسة، ومواقع الأشخاص، كلها تخضع لقواعد وتراخيص. يجيبكم عنها محامٍ أو محامية، أو الإدارة المختصة. نحن لا نجيب عنها. والنقاط الـ300 والأحياء الـ8 والمحلات الـ12 في هذه الصفحة أمثلة مركّبة. أما الصفحات المذكورة فقد قرأناها في ديسمبر 2026.`,
    ],
    sections: [
      { heading: 'إنها رائعة. ويوم الاثنين، ماذا نفعل؟', body: [
        `قاعة اجتماعات. تضيء الشاشة. تمتلئ البلاد بالأوتاد: الزبائن والمحلات والمستودعات والشاحنات والمنافسون وحدود البلديات. ثلاثمئة نقطة. يقول أحدهم: «ما شاء الله». نكبّر، ونصغّر، ونصفّق.`,
        `ثم يأتي صوت من آخر القاعة: «إذن، أين نفتح؟» صمت. الخريطة تُظهر كل شيء. **ولا تجيب عن شيء.**`,
      ], after: [
        `المشهد من نسج الخيال. من طلب هذه الخريطة لم يخطئ حين أرادها، ومن بناها أنجز ما طُلب منه. كان ينقص سطر في البداية، سطر واحد: السؤال.`,
      ] },
      { heading: 'المجسّم الفارغ على طاولة العمل', body: [
        `انظروا إلى شخص يصنع مجسّمات التضاريس. يقصّ ألواح الخشب ويكدّسها، منحنى فوق منحنى. ثم يتوقف وفي يده وتد، ويسأل: «ما فائدة هذا المجسّم؟» لشرح فيضان، سيضع الماء والجسور. ولاختيار مكان هوائي، سيضع القمم. ولن يضع الاثنين معاً «من باب الاحتياط».`,
        `خريطتكم تستحق الصرامة نفسها. **اكتبوا السؤال في جملة واحدة، بعلامة استفهام، ومعها اسم الشخص الذي سيتحرك بعد قراءتها.** «أي أعمدة إنارة نصلح يوم الاثنين، وبأي ترتيب، ومع أي فريق؟» هذا سؤال. أما «عرض ممتلكاتنا» فليس سؤالاً.`,
      ], after: [
        `وهناك سبب آخر للصرامة. **الخريطة تُقنع بسهولة زائدة.** الوتد الخاطئ يبدو واثقاً مثل الوتد الصحيح. وأكبر بقعة لون قد تدل فقط على المكان الذي يسكنه أكثر الناس. والخريطة المسطحة لا تحفظ المساحات. سنرى هذه الفخاخ الثلاثة بالأرقام.`,
      ] },
      { heading: 'ستة أسئلة، وست خرائط مختلفة', body: [
        `هذه ست عائلات من الأسئلة. ابحثوا عن سؤالكم بينها. وإن اخترتم أربعاً، فلديكم أربع خرائط، وعليكم أن تختاروا الأولى.`,
      ], preOrdered: [
        `**«أين الأقرب؟»** العثور على محل أو عيادة أو محطة. يلزم: نقاط صحيحة، ومواقيت محدَّثة، وموقع الشخص إن قبل أن يعطيه.`,
        `**«أيها أختار؟»** قطعة أرض أو محل أو مكان. يلزم: مناطق مرسومة، وحالة (شاغر، محجوز، مبيع) مرتبطة بالبيع، وبطاقة. وللمشاريع العقارية انظروا أيضاً [البيع على المخطط](${L.promoteur}).`,
        `**«ما حال أشيائي؟»** أعمدة وعدادات وحاويات وصمامات ولوحات. يلزم: رقم لكل شيء، وتاريخ آخر فحص، وطريقة للتحديث من الميدان.`,
        `**«أين الوضع أسوأ من غيره؟»** مقارنة مناطق. يلزم: حدود المناطق من المصدر الصحيح، وما يجعل المقارنة منصفة، لكل ساكن أو لكل كم².`,
        `**«هنا مشكلة.»** التبليغ. يلزم: نقطة وصورة وصنف، وشخص يتحقق، وجواب لمن بلّغ.`,
        `**«من أين يمرّ؟»** خط حافلة أو أنبوب أو ألياف. يلزم: خطوط تتلامس أطرافها حقاً، واتجاه. وإلا كان الرسم جميلاً والشبكة مقطوعة.`,
      ], after: [
        `ثلاثة مواضيع قريبة لها صفحاتها، ولا نعيدها هنا. العثور على عنوان الزبون وتأكيده: [التوصيل بلا عنوان](${L.livrer}). تنظيم توقفات الشاحنة: [جولات التوصيل](${L.camion}). متابعة المركبات: [تسيير حظيرة السيارات](${L.parc}) و[قائمة حلول التتبع عبر GPS](${L.gps}).`,
      ] },
      { heading: 'وماذا لو كانت قائمة بسيطة أفضل جواباً؟', body: [
        `خذوا سؤالكم. امحوا المكان منه. هل يتغير القرار؟ **إن كان المكان لا يغيّر شيئاً في القرار، فلستم بحاجة إلى خريطة.**`,
      ], list: [
        `**«أي المحلات باع أقل هذا الشهر؟»** قائمة مرتّبة. الخريطة ستجعلكم تبحثون عن الألوان حيث يكفي ترتيب.`,
        `**«كم عقداً ينتهي في مارس؟»** عدد.`,
        `**«كيف تتطور الأعطال مع الوقت؟»** منحنى. ولأسئلة كهذه، [لوحة القيادة](${L.tableau}) تؤدي العمل أفضل.`,
        `**«أي الأعطال أصلحها من دون أن أعبر المدينة مرتين؟»** آه. هنا المكان هو الذي يقرر. هذه خريطة.`,
      ], after: [
        `فالأداة الجيدة تعرض الاثنين جنباً إلى جنب: الخريطة، والمعلومة نفسها في قائمة. نضغط على سطر فيضيء الوتد. ونضغط على الوتد فيصعد السطر. لا أحد مجبر على حب الخرائط.`,
      ] },
      { heading: 'نقطة أو خط أو منطقة. ووراءها بطاقة', body: [
        `كل ما ستضعونه سيأخذ واحداً من هذه الأشكال الثلاثة. نقطة لما نراه من بعيد، كمحل أو شجرة. وخط لما يمرّ، كشارع أو أنبوب. ومنطقة لما يغطّي، كقطعة أرض أو حي.`,
        `الاختيار يتبع السؤال، لا الشيء. للعثور على مدرسة تكفي نقطة. ولمعرفة هل تلامس الأرض المدرسة، يلزم محيطها.`,
      ], after: [
        `**لكن الخريطة ليست إلا باباً.** وراء كل شيء بطاقة: رقم لا يتغير أبداً، واسم، وحالة، وصورة، وتاريخ، وسجل ما مضى. القيمة في البطاقة. الوتد بلا بطاقة يقول «هنا شيء ما»، وعلى أحدهم أن يتصل ليعرف ما هو. ابدؤوا بكتابة البطاقة، في ثمانية أسطر. وإن لم تستطيعوا ملأها لعشرة أشياء حقيقية، فلا ترسموا بعد.`,
      ] },
      { heading: 'من أين ستأتي أشياؤكم', body: [
        `أربعة مصادر تمتزج بلا صعوبة إن احتفظ كل شيء برقمه.`,
      ], list: [
        `**جدولكم.** فيه الأسماء والحالات والتواريخ. ينقصه عمودان للإحداثيات، أو فيه عمود واحد كُتب فيه «قرب مفترق الطرق». نستورده، ونرفض الأسطر المختلة مع ذكر السبب، ونعيد ذلك كل أسبوع من دون أن نكسر شيئاً: [استيراد ملف Excel](${L.excel}).`,
        `**الميدان.** يقف شخص أمام الشيء، ويضغط، ويصوّر، ويختار الحالة. هذا آمن المصادر، لأن أحداً رأى الشيء فعلاً.`,
        `**بيانات مفتوحة موجودة.** شوارع ومبانٍ ومجاري مياه. تنفع كخلفية. اقرؤوا رخصتها، وتحققوا من مساحة صغيرة تعرفونها عن ظهر قلب قبل أن تثقوا بالباقي.`,
        `**مخططاتكم، بصيغة PDF أو برسم تقني.** مخطط التجزئة لا يعرف أين هو. علينا أن «نثبّته»: نختار بضع نقاط تُرى على المخطط وعلى الأرض معاً، كزاوية جدار أو مفترق، ثم نضع المخطط فوقها. وبعدها نتحقق بنقطة لم نستعملها.`,
      ], after: [
        `**الحد الرسمي يؤخذ من الهيئة المسؤولة عنه، ولا يُرسم باليد أبداً،** ولو «لنربح الوقت». واكتبوا مصدره وتاريخه على الخريطة.`,
      ] },
      { heading: 'مكان واحد، وعددان. كم منزلة نكتب؟', body: [
        `تُكتب النقطة على الأرض بعددين: خط العرض، من الجنوب إلى الشمال، وخط الطول، من الغرب إلى الشرق. ويبقى أن نعرف كم منزلة نحتفظ بها بعد الفاصلة. إن قلّت كثيراً، سقط غطاء البالوعة في الحي المجاور.`,
        `لا شيء هنا من الخيال، إنه حساب. نأخذ نقطة في وسط الجزائر العاصمة، ونقرّبها، ونقيس كم يمكن أن تتحرك. أكبر خطأ هو نصف وحدة من آخر منزلة. درجة العرض الواحدة نحو 111 كم، ودرجة الطول الواحدة هي 111 كم مضروبة في جيب تمام خط العرض. **حرّكوا المؤشر، وانظروا إلى الأقراص وهي تضيق حول الوتد.**`,
      ], visual: 'decimales', after: [
        `بلا أي منزلة عشرية، قد تخطئ النقطة بنحو 56 كم بين الشمال والجنوب. ومع منزلة واحدة (1): 5.6 كم. ومع 2: 560 م، وهذا حي. ومع 3: 56 م. ومع 4: 5.6 م، وهذا مبنى. ومع 5: 0.56 م، وهذا غطاء في الشارع. **كل منزلة إضافية تقسم الخطأ على عشرة.** ومعيار GeoJSON، وهو صيغة لتبادل البيانات الجغرافية، يعطي الحجم نفسه تقريباً: تقول [الوثيقة RFC 7946](${L.geojson}) إن 6 منازل عشرية تعادل نحو عشرة سنتيمترات.`,
        `**لكن كتابة أرقام أكثر لا تجعل القياس أدق.** قد يعرض الهاتف سبع منازل وهو في الشارع الخطأ. ويذكر الموقع الأمريكي الرسمي لنظام GPS أن دقة الهاتف الذكي في العادة ضمن [4.9 م تحت سماء مفتوحة](${L.gpsgov})، وأنها تقل قرب المباني والجسور والأشجار. فاطلبوا من التطبيق شيئين: أن يحتفظ بـ5 أو 6 منازل عشرية، وأن يسجّل أيضاً الدقة التي أعلنها الهاتف لحظة القياس.`,
      ] },
      { heading: 'الجزائر العاصمة على ضفة بحيرة توركانا', body: [
        `عددان، وخطأ تعرفونه من النظرة الأولى بعد أن ترَوه مرة. تقع الجزائر العاصمة عند 36.75 شمالاً و3.06 شرقاً تقريباً. اقلبوا العددين: 3.06 شمالاً و36.75 شرقاً. **أنتم الآن في شمال كينيا، قرب بحيرة توركانا.** كل محلاتكم هناك، مرتّبة أحسن ترتيب، في وسط الخلاء.`,
        `لم يهمل أحد عمله. فالناس يقولون في كلامهم «خط العرض ثم خط الطول». أما في ملف GeoJSON فالترتيب معكوس: [الوثيقة RFC 7946](${L.geojson}) تكتب خط الطول أولاً ثم خط العرض، «بهذا الترتيب بالضبط». عُرفان اثنان، وملف واحد.`,
      ], list: [
        `**سمّوا الأعمدة بأسمائها.** «خط العرض» و«خط الطول»، لا «x» و«y»، ولا «إحداثيات».`,
        `**ضعوا حاجزاً.** إن كانت كل أماكنكم في الجزائر، فعلى الاستيراد أن يرفض نقطة تقع خارجها، وأن يقول أي نقطة هي.`,
        `**انظروا إلى عشر نقاط عشوائية** على الخريطة، مع شخص يعرف الأماكن. لا إلى العشر الأولى.`,
        `**احذروا الصفر.** الخانة الفارغة تصبح 0 و0، أي نقطة في المحيط قبالة إفريقيا. النقطة الغائبة يجب أن تبقى غائبة.`,
      ] },
      { heading: 'النقطة الموضوعة على مقر البلدية', body: [
        `تبحث الأداة عن عنوان فلا تجده. وبدل أن تقول ذلك، تضع النقطة في وسط البلدية. صار عشرون زبوناً يسكنون مقر البلدية. وعلى الخريطة، هذه الأوتاد العشرون تشبه غيرها تماماً.`,
        `**النقطة المشكوك فيها يجب أن يظهر عليها الشك.** وتد أجوف بدل وتد ممتلئ، أو علامة استفهام، أو جملة في البطاقة: «وُضعت في وسط البلدية، والعنوان غير موجود».`,
      ], list: [
        `**ثلاثة مستويات تكفي:** تم التحقق منها في مكانها، أو وُضعت حسب عنوان، أو وُضعت تقريباً.`,
        `**قائمة النقاط المشكوك فيها صفحة قائمة بذاتها،** يُنقص منها أحدهم قليلاً كل أسبوع.`,
        `**لا يخلط الحساب بين الثلاثة.** «الأقرب» لا ينبغي أن يقترح نقطة تقريبية من دون أن يقول ذلك.`,
      ], after: [
        `وإن كانت صعوبتكم هي العنوان نفسه، والمعلم القريب منه، وتأكيد الساكن له، فكل ذلك في [التوصيل بلا عنوان](${L.livrer}).`,
      ] },
      { heading: 'ثلاثمئة وتد، ولا نرى منها إلا القليل', body: [
        `نعود إلى قاعة الاجتماعات. ثلاثمئة نقطة متخيَّلة، على منطقة متخيَّلة: كثير منها في ثلاث مدن، وقليل في كل مكان آخر. على الشاشة يدوس بعضها بعضاً. نظن أننا نرى بضع عشرات من المحلات، وهي ثلاثمئة.`,
        `الحل اسمه التجميع: عدة أوتاد متقاربة جداً تصبح وتداً كبيراً يحمل عددها. وقاعدتنا جملة واحدة. نأخذ النقاط بترتيب القائمة، فإن وقعت نقطة على أقل من 8% من عرض الإطار من علامة موضوعة انضمت إليها، وإلا وضعت علامتها. **كبّروا، وعدّوا ما كان سيبقى مخفياً.**`,
      ], visual: 'piquets', after: [
        `في المستوى 1 تدخل المنطقة كلها في الإطار: 300 نقطة و38 علامة. ومن دون تجميع يختفي 271 وتداً، كلياً أو جزئياً، تحت وتد آخر. وفي المستوى 3 لا يُظهر الإطار إلا ربع العرض: 125 نقطة و44 علامة. وفي المستوى 5: 29 نقطة و21 علامة، ونرى أخيراً أماكن. **لم تكن نقاط الخريطة أكثر من اللازم يوماً. كانت تُظهرها كلها في اللحظة نفسها.**`,
        `ثلاثة تفاصيل تفصل التجميع الجيد عن مجرد حيلة جميلة. العدد يُقرأ على العلامة، ولا يُفهم من حجمها. والضغط عليها يقرّب المشهد حتى تنفتح المجموعة. والشيئان الموجودان في المكان نفسه تماماً، كطبيبين في عمارة واحدة، ينفتحان في قائمة، لأن أي تكبير لن يفصل بينهما.`,
      ] },
      { heading: 'ثلاثة ألوان، وثلاثة أحياء متهمة', body: [
        `مدينة متخيَّلة، وثمانية أحياء، وشهر من البلاغات: 441 بلاغاً عن أعطال الإنارة. تريدون خريطة ملوّنة، أغمق حيث «الوضع سيئ». لكن ما معنى «سيئ»؟ عدد الأعطال؟ عددها لكل 1000 ساكن؟ عددها لكل كم²؟`,
        `البلاغات الـ441 لا تتغير. **غيّروا فقط معنى اللون، وانظروا أي حي يصبح الأغمق.**`,
      ], visual: 'quartiers', after: [
        `مع العدد يتقدم الحي C: 120 بلاغاً. ولكل 1000 ساكن يتقدم الحي G بقيمة 20، مع أن فيه 30 بلاغاً فقط، لأن سكانه 1500 شخص لا أكثر. ولكل كم² يتقدم الحي A: 64 بلاغاً على 2 كم²، أي 32. **ثلاث خرائط صادقة، وثلاثة أحياء مختلفة.**`,
        `لا واحدة أفضل من الأخرى. كل واحدة تخدم قراراً. العدد يقول أين نرسل أكبر عدد من الفرق. والعدد لكل ساكن يقول أين يعاني السكان أكثر. والعدد لكل كم² يقول أين يصلح الفريق أكبر عدد من الأعمدة بأقل مشي. ومع العدد وحده، قد يتقدم حي كثير السكان ولو كان يُعتنى به جيداً. **فاكتبوا القرار أولاً، وسيتبعه اللون.** وللحاويات وجمع النفايات، المنطق نفسه: [تسيير النفايات](${L.dechets}).`,
      ] },
      { heading: 'مفتاح نقرؤه بلا تخمين', body: [
        `الخريطة الملوّنة جملة، ومفتاحها نحوها. إن احتاج إلى أكثر من خمس ثوانٍ فلن يقرأه أحد، وسيخترع كل واحد مفتاحه.`,
      ], list: [
        `**أربع فئات، وخمس على الأكثر.** لا أحد يميّز بين أحد عشر أزرق على هاتف تحت الشمس.`,
        `**لون واحد من الفاتح إلى الغامق** لكل ما هو كمية. وألوان مختلفة للأصناف.`,
        `**كلمات، لا اسم عمود.** «أكثر من 15 عطلاً لكل 1000 ساكن» بدل «tx_pan_2».`,
        `**لا أحمر وأخضر وحدهما أبداً.** بعض الناس لا يميّزون بينهما. أضيفوا شكلاً أو علامة أو عدداً. وهذا ما تطلبه أيضاً قواعد إتاحة الويب: [ألا يكون اللون الوسيلة الوحيدة](${L.wcag}) لنقل المعلومة.`,
        `**«لا بيانات» لها مظهرها الخاص.** المنطقة الفارغة ليست منطقة قيمتها صفر. ارسموا فيها خطوطاً، وقولوا ذلك.`,
        `**التاريخ تحت العنوان.** الخريطة بلا تاريخ تظن نفسها ابنة اليوم.`,
      ], after: [
        `في مثالنا يرتفع الخشب لوحاً مع كل فئة، فنقرأ الارتفاع حتى بالأبيض والأسود. اطبعوا خريطتكم على طابعة قديمة. إن ظلت تقول الحقيقة، فهي جيدة.`,
      ] },
      { heading: 'ما نتركه على طاولة العمل', body: [
        `تُبنى الخريطة طبقات، مثل المجسّم. طبقة للزبائن، وأخرى لمحلاتكم، وأخرى للطرق. والإغراء أن نشغّلها كلها. فلنجرّب العكس.`,
        `السؤال: أين نفتح المحل القادم؟ مثال مركّب: 12 محلاً متخيَّلاً، وأربعة شروط جوابها نعم أو لا. **اختاروها واحداً واحداً. الأوتاد التي لا تحقق الشرط تستلقي.**`,
      ], visual: 'locaux', after: [
        `زبائن كافون في الجوار: يبقى 9. وعلى بعد 2 كم على الأقل من محلاتكم: 5. والشاحنة تستطيع التوقف: 3. وشاغر قبل مارس 2027: يبقى 2. **B وG. يمكنكم زيارتهما بعد ظهر اليوم.** هكذا تكون الخريطة التي تجيب: في النهاية تبقى أوتاد قليلة، ويأخذ أحدهم مفاتيحه.`,
        `لاحظوا ما ليس فيها. الحدود الإدارية، وكل الطرق، والمنافسون: كلها موضوعة جانباً، لأنها في هذا المثال لا تغيّر الجواب. وإن كانت تغيّره عندكم، فاجعلوها شرطاً خامساً. **تستحق الطبقة مكانها إن كان إطفاؤها يغيّر قراركم.** وإلا فهي ضجيج.`,
      ] },
      { heading: 'الخريطة المسطحة تكبّر الشمال', body: [
        `ترسمون محيط أرض على خريطة موقعكم، فتعلن الأداة مساحة. هل تصدّقونها؟ الأرض كروية، والشاشة مسطحة، والإسقاط الذي تستعمله خريطة الويب، واسمه Web Mercator، يمدّد الأشياء أكثر فأكثر كلما ابتعدنا عن خط الاستواء. تقولها [صفحة توثيق للخرائط](${L.mercator}) بلا مواربة: إنه يشوّه المقياس والمساحة تشويهاً كبيراً، لكنه يحفظ شكل الأشياء الصغيرة، وهذا عملي جداً لمن يبحث عن طريقه.`,
        `هذا أيضاً حساب لا خيال. أرض مربعة واحدة مساحتها 10 هكتارات، نضعها في خمس مدن ونقيسها بالمسطرة على الخريطة المسطحة بلا تصحيح. نستعمل الصيغة الكروية البسيطة: تُقسم المساحة الحقيقية على مربع جيب تمام خط العرض. **اختاروا مدينة.**`,
      ], visual: 'plate', after: [
        `في الجزائر العاصمة تصبح 10 هكتارات 15.58 هكتاراً، أي بزيادة 55.8%. وفي عنابة 15.64. وفي غرداية 14.05. وفي عين صالح 12.64. وفي تمنراست 11.77، أي بزيادة 17.7%. **الأرض نفسها، وخمس مساحات، وواحدة فقط صحيحة.** وفي سعر المتر المربع، أو جرعة السماد، أو عرض سعر لسياج، لهذا الفرق ثمن.`,
        `الطريقة الصحيحة موجودة وليست نادرة. تُقاس المساحة بحساب جيوديسي على شكل الأرض، أو بإسقاط مناسب للمكان. ولا تُقاس أبداً بمسطرة على خريطة الويب. قاعدة البيانات PostGIS مثلاً [توثّق طريقتي الحساب](${L.area}): على سطح مستوٍ بوحدات الإسقاط، أو على مجسّم كروي مفلطح بالأمتار المربعة. اسألوا كل شركة: «كيف يقيس تطبيقكم المساحة؟» ثم أعطوها أرضاً تعرفون مساحتها الحقيقية.`,
      ] },
      { heading: 'خمسمئة متر، وفي وسطها وادٍ', body: [
        `لكلمة «الأقرب» معنيان. في خط مستقيم، تبعد الوكالة 500 متر. وعلى الطريق، يجب الصعود حتى الجسر. ومن يبحث عن صيدلية مناوبة ومعه طفل مريض لا يطير.`,
      ], list: [
        `**الخط المستقيم** يكفي لترتيب أماكن متباعدة، أو لقول «في مدينتكم».`,
        `**المسافة على الطريق** تصبح ضرورية متى وُجد جبل أو وادٍ أو طريق سريع أو مدخل من جهة واحدة. ويلزم عندها محرك مسارات وشبكة طرق محدَّثة.`,
        `**«على بعد 10 دقائق»** تتوقف على الساعة. وإن كتبتموها فقولوا من أين جاء هذا الزمن.`,
      ], after: [
        `القاعدة الصادقة: تقول الشاشة ما الذي قاسته. «500 م في خط مستقيم» معلومة. أما «500 م» وحدها فوعد سيمشيه الشخص على قدميه.`,
      ] },
      { heading: 'الخريطة تموت في صمت', body: [
        `الجدول القديم يزعج أحداً في النهاية: مجموع لا يستقيم. أما الخريطة القديمة فلا تزعج أحداً. تبقى جميلة. انتقلت الوكالة في جوان، وما زال الوتد يبتسم، والزبائن يجدون باباً مغلقاً.`,
      ], preOrdered: [
        `**كل شيء يقول متى فُحص آخر مرة، ومن فحصه.** لا «عُدّل في»، فهو يتغير كلما صحّح أحدهم فاصلة. فُحص، أي أن أحداً نظر إلى الشيء.`,
        `**لكل طبقة شخص مسؤول** له اسم. الحاويات لهذه الزميلة. والمواقيت لذلك الزميل. والطبقة التي لا اسم لها تُطفأ.`,
        `**بعد عمر تحددونه أنتم، يبهت الوتد** وينتقل إلى قائمة «للمراجعة». الأداة هي التي تطلب، ولا حاجة إلى أن تتذكروا.`,
        `**التحديث من الميدان بثلاث حركات:** نفتح الشيء، ونختار الحالة، ونلتقط صورة. وكيف تحتفظ الصورة بتاريخها وقيمتها: [الصور التي تصلح دليلاً](${L.photos}).`,
        `**لا نحذف، بل نُغلق.** «أُغلق يوم 12 جوان» تشرح. أما الوتد الذي اختفى فيترك الجميع يتساءلون هل وُجد أصلاً.`,
      ], after: [
        `من يحرّك نقطة، ومن يقترح فقط، ومن غيّر ماذا: هذا يُضبط كباقي الصلاحيات، [بالأدوار والسجل](${L.roles}). وعلى الخريطة، احسبوا أيضاً حساب الحركة العاثرة. إصبع ينزلق فيزيح علامة 40 متراً. تحريك النقطة يجب أن يطلب تأكيداً، وأن يمكن التراجع عنه.`,
      ] },
      { heading: 'حين يضع الجمهور وتداً', body: [
        `شارع بلا ضوء، ورصيف محفور، وحاوية مقلوبة. السكان يرون قبلكم. وإعطاؤهم الخريطة فكرة جيدة بشرط واحد: **ما يقترحه الجمهور لا يظهر قبل أن يقرأه شخص.**`,
      ], list: [
        `**ثلاث خانات، لا اثنتا عشرة:** المكان، وصورة، وصنف. يقترح الهاتف المكان، ويصححه الشخص بإصبعه.`,
        `**«سبق التبليغ عنه».** تعرض الأداة البلاغات القريبة قبل أن تنشئ بلاغاً جديداً. فيضيف الشخص صوته إلى الأول، بدل أن يضع البلاغ الثلاثين.`,
        `**تحقق بشري.** نستبعد صورة فيها وجه أو لوحة ترقيم أو إساءة. ونصحّح الصنف.`,
        `**جواب.** «وصل»، «مبرمج»، «أُصلح، وهذه الصورة». بلا جواب يتوقف الناس عن التبليغ، وتبدأ الخريطة بالقول إن كل شيء بخير.`,
      ], after: [
        `وهذه النقطة الأخيرة تهم أيضاً عند قراءة الخريطة: الحي الذي بلا بلاغات قد يكون حياً لا يعرف فيه أحد التطبيق. وللبلديات والهيئات، الجانب التقني من هذه المشاريع موصوف في [رقمنة الخدمات العمومية](${L.publics}) وفي [مناقصة تطوير البرمجيات](${L.appel}).`,
      ] },
      { heading: 'على حافة المسلك، وإشارة ضعيفة', body: [
        `الخريطة ثقيلة، لأن خلفيتها صور أو قطع بيانات تصل واحدة واحدة. في المكتب، لا بأس. أما على حافة مسلك فتبقى الشاشة رمادية، وأوتادكم معلّقة فوق لا شيء.`,
      ], list: [
        `**القائمة تصل أولاً.** أقرب عشرة أماكن، نصاً. ثم تأتي الخريطة إن استطاعت. لا أحد ينتظر صورة ليقرأ رقم هاتف.`,
        `**لا نرسل إلا ما يُرى.** نقاط الإطار، وقد جمعها الخادم من قبل، لا كل نقاط البلاد. وطرق أخرى لتخفيف الشاشة: [تطبيق سريع على شبكة ضعيفة](${L.lente}).`,
        `**منطقة واحدة مجهّزة ومحفوظة في الهاتف.** قبل الخروج يحمّل الفريق منطقته، بمستوى تفصيل مختار. لا البلاد كلها.`,
        `**تُسجَّل القراءات في مكانها وتُرسل لاحقاً.** وإن عدّل شخصان العمود نفسه، تعرض الأداة النسختين: [العمل بلا اتصال](${L.horsligne}).`,
        `**لا يحتاج GPS إلى الإنترنت ليعطي موقعاً.** الرسم الذي حوله هو الذي يحتاج إليه. قولوا ذلك للفرق، فيحسنوا استعماله.`,
      ], after: [
        `إنشاء تطبيق GPS لفرق الميدان معناه أولاً إتقان هذه الأسطر الخمسة. جرّبوه في وضع الطيران، في الخارج، وبأصابع عليها غبار.`,
      ] },
      { heading: 'خلفية الخريطة لها صاحب', body: [
        `الشوارع التي تحت أوتادكم لا تنزل من السماء. رسمها أحد، ويقدّمها أحد آخر. **قبل أن تختاروا، اطرحوا أربعة أسئلة: من يقدّمها، وبأي شروط، ولأي حجم، وأي نص يجب عرضه؟**`,
        `لنأخذ OpenStreetMap، وهي قاعدة بيانات للشوارع والأماكن يبنيها مساهمون. بياناتها مفتوحة، برخصة تطلب [ذكر المصدر وذكر الرخصة](${L.osm}). لكن البيانات المفتوحة لا تعني خادماً في خدمتكم. فصور الخلفية التي تقدّمها آلات المشروع نفسه لها [سياسة استعمال](${L.tiles}): يجب أن يبقى ذكر المصدر ظاهراً على الخريطة، ولا ضمان لاستمرار الخدمة، وقد تفقد الخدمة التجارية حق الوصول في أي وقت، والتحميل بالجملة والاستعمال بلا اتصال ممنوعان على هذا الخادم.`,
      ], after: [
        `فتبقى ثلاثة طرق جدّية: مورّد معه عقد، أو خادم خرائط خاص بكم مبني من بيانات مفتوحة، أو خلفية بسيطة جداً تجهّزونها بأنفسكم. **اطلبوا أن يُكتب في نطاق العمل من يدفع ثمن الخلفية، وباسم من يكون الحساب، وماذا يحدث يوم يتضاعف الحجم.** واحتفظوا بإمكانية تغييرها: أشياؤكم لكم، والخلفية تُستبدل.`,
      ] },
      { heading: 'قرية واحدة، وثلاث كتابات', body: [
        `يُكتب المكان الواحد بالعربية وبالفرنسية، وأحياناً بالأمازيغية، بشرطة أو من دونها، وبأداة التعريف أو من دونها. يكتب شخص «Bordj»، وآخر «Bourj»، وثالث «برج». فإن كان البحث لا يعرف إلا كتابة واحدة، ظن الاثنان الآخران أنكم لستم هناك.`,
      ], list: [
        `**بطاقة واحدة للمكان، وأسماء عدة.** الاسم المعروض في كل لغة، والصيغ التي يقبلها البحث.`,
        `**البحث يسامح:** الحركات والهمزة والشرطة، وأداة التعريف متصلة أو منفصلة، والحرف المكرر. والتقنيات في [البحث بالعربية والفرنسية](${L.recherche}).`,
        `**مكانان يحملان الاسم نفسه يُميَّزان** بالبلدية والولاية، في القائمة، قبل الضغط.`,
        `**الشاشة العربية تنقلب، والخريطة لا.** تنتقل القوائم إلى اليمين. أما الشرق فيبقى على اليمين. والتفاصيل في [تطبيق بالعربية والفرنسية](${L.bilingue}).`,
      ], after: [
        `وللكتابة الرسمية للاسم، خذوا مصدر الهيئة المسؤولة عنه، واحتفظوا بالكتابات الأخرى كصيغ إضافية. وُجد البحث ليَعثر، لا ليصحّح للناس.`,
      ] },
      { heading: 'الخريطة نفسها لمن لا يراها', body: [
        `شخص كفيف، وشخص يتنقل بلوحة المفاتيح، وشخص ترتجف يده. الخريطة المصنوعة للفأرة وحدها تغلق الباب في وجوههم.`,
      ], list: [
        `**كل ما على الخريطة موجود في قائمة،** وبالمرشحات نفسها. لا نسخة منقوصة، بل هي نفسها.`,
        `**لوحة المفاتيح تكفي.** ننتقل من نتيجة إلى أخرى، ونفتح البطاقة، ونعود، بلا فخ.`,
        `**أهداف نلمسها من دون تصويب،** وزرّا «زائد» و«ناقص» إلى جانب حركة الإصبعين.`,
        `**نصوص تكبر** حين يكبّر الشخص حروف هاتفه.`,
      ], after: [
        `هذه القائمة تنفع الجميع. تحت الشمس، أو في حافلة، أو على شاشة مكسورة، قائمة مرتّبة حسب المسافة أسرع من خريطة.`,
      ] },
      { heading: 'خريطتكم صامتة أمام محرك البحث', body: [
        `الوتد ليس نصاً. إن كانت وكالاتكم الأربعون لا توجد إلا على الخريطة، فالصفحة لا تحوي لمحرك البحث شيئاً يُقرأ تقريباً: لا عنوان، ولا مواقيت، ولا اسم حي.`,
        `**أعطوا كل مكان صفحته الخاصة.** اسمه، وعنوانه والمعلم القريب منه، ومواقيته، وهاتفه، وصورتان، وما يجده الناس فيه ولا يجدونه في غيره. الخريطة تقود إلى هذه الصفحات، والصفحات تقود إلى الخريطة.`,
      ], after: [
        `لا نعد بأي ترتيب، ولا ينبغي لأحد أن يعد به. لكن الصفحة التي يمكن قراءتها لها فرصة في أن يُعثر عليها. أما الخريطة وحدها فلا تعطي محرك البحث ما يقرؤه تقريباً. وحين لا تكون الأماكن لكم بل لمئات المؤسسات، فمشروعكم أقرب إلى [دليل على الإنترنت](${L.annuaire}) ببطاقات تم التحقق منها.`,
      ] },
      { heading: 'ما لا ينبغي لخريطتكم أن تقوله', body: [
        `الخريطة العامة يقرؤها الزبائن، ويقرؤها غيرهم. مستودع معزول ومعه مواقيت إغلاقه، وبيت شخص بلّغ عن عطل، ومسار تقنية تعمل وحدها: كل نقطة قد تكون معلومة زائدة.`,
      ], list: [
        `**خريطتان لجمهورين.** واحدة للموقع، وأخرى للفريق. لا خريطة واحدة نخفي فيها أزراراً.`,
        `**لا يرسل الخادم إلا ما يحق للشخص أن يراه.** النقطة المخفية على الشاشة والموجودة في الملف نقطة منشورة.`,
        `**تمويه المكان يعني استبداله بمنطقته،** لا إزاحته مئة متر عشوائياً.`,
        `**موقع الشخص يُطلب منه، ويُستعمل مرة، ولا يُحفظ** بلا سبب مكتوب.`,
      ], after: [
        `ما يحق عرضه أو تصويره أو تسجيله يُقرَّر مع مستشاركم القانوني أو مع الإدارة، قبل أول سطر من الشيفرة. أما أين تنام البيانات فاختيار آخر: [خادم في الجزائر أو في أوروبا](${L.heberger}).`,
      ] },
      { heading: 'ربط الخريطة بما لديكم', body: [
        `الخريطة المعزولة تجبر أحداً على النقل يدوياً. وسيملّ هذا الشخص، وهذا طبيعي. اربطوها.`,
      ], list: [
        `**نظام ERP أو برنامج البيع:** القطعة المبيعة تغيّر لونها لأن العقد وُقّع، لا لأن أحداً تذكّر الخريطة.`,
        `**نظام CRM والطلبيات:** ضغطة على منطقة، فترون الزبائن الذين لم يزرهم أحد منذ ثلاثة أشهر.`,
        `**المستشعرات:** مستوى خزان، أو حرارة، أو عداد. تعرض الخريطة آخر قيمة، وتعرض قبل ذلك عمرها. المستشعر الصامت ليس مستشعراً قيمته صفر.`,
        `**الشركاء:** يقرؤون طبقة واحدة لا غير، بمفتاحهم الخاص: [فتح واجهة API](${L.api}).`,
      ], after: [
        `**القاعدة: للمعلومة بيت واحد.** سعر القطعة يسكن في البيع، ومحيطها يسكن في الخريطة، ورقمها يربط بينهما. وكيف نرتبط ببرنامج لم يُحسب فيه حساب لذلك: [ربط برنامج موجود](${L.integrer}).`,
      ] },
      { heading: 'ما يعرف الذكاء الاصطناعي قراءته على خريطة', body: [
        `هو سريع فيما يتعب العيون. ولا يعرف ما لم يره.`,
      ], list: [
        `**قراءة مخطط قديم:** يلتقط أرقام القطع ويقترح محيطاتها. ويراجعها شخص واحدة واحدة.`,
        `**اقتراح صنف** من صورة: عمود إنارة، أو رصيف، أو حاوية. والكلمة الأخيرة لمن يتحقق.`,
        `**تقريب المكرر:** بطاقتان بينهما 12 متراً، واسمان متشابهان. يسأل، ولا يدمج.`,
        `**الإجابة عن سؤال بكلمات بسيطة.** «أي أعمدة القطاع الشمالي لم يرها أحد منذ جوان؟» ويجب أن يأتي الجواب من قاعدتكم، ومعه قائمة الأشياء المستعملة، حتى يمكن التحقق.`,
      ], after: [
        `**ما لا ينبغي له أن يفعله:** أن يخترع إحداثية ناقصة، أو يرسم حداً رسمياً، أو يقرر وحده أين يذهب المال، أو يتعرف على الناس. وإن لم يعرف فعليه أن يقول ذلك. «لم أجد شيئاً» خير من وتد إضافي على مقر البلدية. وما نبنيه في هذا المجال موصوف في [صفحة الذكاء الاصطناعي](${L.ai}).`,
      ] },
      { heading: 'المفردات، لمن يتولى الإعلام الآلي', body: [
        `طُلب منكم «نظام SIG» يوم خميس على الساعة 16. إليكم الكلمات، ومع كل كلمة نصيحتها.`,
      ], list: [
        `**قاعدة بيانات مكانية** مثل PostGIS، وهي إضافة PostgreSQL. تعرف كيف تجيب عن «أيها داخل هذه المنطقة؟». احتفظوا بأشيائكم فيها مع باقي بياناتكم، لا في ملفات متفرقة.`,
        `**نظام إحداثيات مكتوب.** لكل مجموعة بيانات رمز اسمه EPSG. اكتبوه إلى جانب البيانات. ملفان بينهما بضع مئات من الأمتار قد يكونان نظامين مختلفين لم يسمّهما أحد.`,
        `**فهرس مكاني.** من دونه يمر كل بحث على الجدول كله. تحققوا من وجوده، ومن أنه يُستعمل فعلاً.`,
        `**التجميع في الخادم.** يستقبل الهاتف 44 علامة، لا 125 نقطة.`,
        `**بلاطات صور أو بلاطات متجهة.** الأولى صور مقطّعة. والثانية بيانات يرسمها الجهاز، فيمكن تغيير اللغة أو المظهر.`,
        `**صيغة GeoJSON** لتبادل الأشياء، وخط الطول أولاً. عملية لبضعة آلاف من الأشياء، وثقيلة بعد ذلك.`,
        `**خدمات WMS وWFS وOGC API:** خدمات معيارية لقراءة الطبقات أو تبادلها مع نظام معلومات جغرافية موجود. اسألوا شريككم أيها يقرأ من الآن، بدل أن تبنوها كلها.`,
        `**حسابات جيوديسية** للمساحات والمسافات، مع اختبار آلي على أرض معروفة.`,
        `**سجل لكل شيء**: الشكل والحالة ومن عدّل والتاريخ. يجب أن نستطيع عرض خريطة 1 مارس.`,
        `**تصدير كامل بصيغة مفتوحة،** يُجرَّب قبل التوقيع. يجب أن تستطيع بياناتكم الرحيل.`,
      ], after: [
        `لا شيء غريباً في هذا كله. الصعوبة في مكان آخر: في البيانات، وفي من يحدّثها.`,
      ] },
      { heading: 'نظام المختصين وخريطة الباقين', body: [
        `برنامج نظم المعلومات الجغرافية على الحاسوب وخريطة الويب ليسا الأداة نفسها. الأول ورشة. والثانية واجهة محل، أو شباك.`,
      ], list: [
        `**برنامج نظم المعلومات الجغرافية على الحاسوب** يخدم شخصاً أو شخصين مدرَّبين: تجهيز الطبقات، وتثبيت مخطط، ومقاطعة البيانات، وإنتاج خريطة للطباعة. وQGIS مثال عليه. يقدّمه [موقعه](${L.qgis}) برنامجاً حراً ومجانياً، لأنظمة Windows وMac وLinux، يقرأ صيغاً كثيرة وخدمات الويب المفتوحة.`,
        `**خريطة الويب** تخدم خمسين شخصاً أو خمسة آلاف لم يسمعوا قط بكلمة «إسقاط». خانة بحث، وقائمة، وبطاقة، وزر.`,
      ], after: [
        `ويمكن للاثنين أن يتشاركا قاعدة البيانات نفسها. المختصون يجهّزون الطبقات في برنامجهم، وخريطة الويب تعرضها، والميدان يصحّح الحالات. **من يعطي بائعاً برنامج المختصين يسلّمه ورشة وقد طلب مفكاً.** ومن يعطي مختصة خريطة ويب فقط ينزع منها أدواتها.`,
      ] },
      { heading: 'في هذه الحالات، لا تبنوا شيئاً', body: [
        `أدوات الخرائط الموجودة تتقن الحالة البسيطة جيداً جداً. بكل صراحة.`,
      ], list: [
        `**نحو عشرة أماكن قلّما تتغير.** خريطة موجودة مدمجة في صفحتكم، وتحتها قائمة العناوين نصاً.`,
        `**خريطة لاجتماع واحد.** أداة مجانية، وصورة، وانتهى الأمر. واستعملوا الوقت الذي ربحتموه لكتابة السؤال.`,
        `**مختصان اثنان، ولا أحد غيرهما ينظر.** برنامج على الحاسوب، وملفات مرتّبة، ونسخة احتياطية.`,
        `**لا أحد يعتني بالبيانات.** خريطة خاصة بكم بلا مسؤول ستنتهي إلى الخطأ. سمّوا الشخص أولاً.`,
        `**رغبة في الأبعاد الثلاثية أو الواقع المعزز.** هذا موضوع آخر، وله [صفحته](${L.ra}).`,
      ], after: [
        `**ابنوا حين تقرر الخريطة ببياناتكم أنتم:** حالات تتغير، وفرق في الميدان، وصلاحيات مختلفة، وارتباط بالبيع أو الصيانة. أو حين تكون الخريطة هي المنتج.`,
      ] },
      { heading: 'أن نستعمل، أو نربط، أو نبني', body: [
        `ثلاثة طرق، من الأقصر إلى الأطول. والتوقف عند الثاني قرار جيد متى كان كافياً.`,
      ], list: [
        `**الاستعمال:** أداة خرائط موجودة. تحققوا قبل الالتزام من التصدير الكامل، والعربية، وحدود الحجم، ومن يرى ماذا، ومصير الخريطة إن توقفتم.`,
        `**الربط:** يبقى جدولكم أو نظام ERP هو المصدر، ويعرضه برنامج خرائط، وبينهما جسر يوافق بينهما. فتتحدّث الخريطة من دون أن يفكر أحد في ذلك.`,
        `**البناء:** تطبيق خرائط على مقاسكم، على الويب أو على الهاتف أو داخل البرنامج الذي تفتحه فرقكم أصلاً.`,
      ], after: [
        `وإن كانت الخريطة منتجكم تبيعونه لعدة زبائن، فلكل زبون طبقاته وفرقه وصلاحياته، معزولة عن غيره: [بناء منصة SaaS](${L.multi}).`,
      ] },
      { heading: 'من السؤال الأول إلى آخر وتد', body: [
        `خطوة واحدة، ودليل واحد. لا دليل، لا خطوة تالية.`,
      ], preOrdered: [
        `**سؤال حقيقي واحد، وطبقة حقيقية واحدة، وخمسون شيئاً حقيقياً.** الدليل: يخرج شخص بهاتفه، وينظر، فيجد الأشياء الخمسين حيث تقول الخريطة. وما لا يجده في مكانه يعلّمكم أكثر من غيره.`,
        `**البطاقة.** الدليل: شخص لم يشارك في المشروع يفتح شيئاً ويفهم ماذا يفعل.`,
        `**الاستيراد.** الدليل: ملف أُفسد عمداً، بأعمدة مقلوبة وأصفار ومكررات، يُرفض سطراً سطراً مع الأسباب.`,
        `**القائمة والخريطة معاً.** الدليل: نجد المكان الصحيح من دون أن نلمس الخريطة.`,
        `**التحديث من الميدان بلا شبكة.** الدليل: هاتف في وضع الطيران، وثلاث حالات تغيّرت، وثلاث صور، ويصل كل شيء عند العودة، مرة واحدة.`,
        `**الصلاحيات.** الدليل: ينظر شخص من الخارج إلى ما يرسله الخادم، فلا يجد فيه شيئاً مخفياً.`,
        `**القياس.** الدليل: أرض تعرفون مساحتها، والتطبيق يصيب.`,
        `**العدد الكبير.** الدليل: كل بياناتكم، على أقدم هاتف في الفريق.`,
        `**الربط بنظامكم.** الدليل: بيع موقّع يغيّر لون القطعة من دون أن يفتح أحد الخريطة.`,
        `**التصدير.** الدليل: يُفتح الملف في برنامج آخر، ولا ينقصه شيء.`,
      ], after: [
        `الخطوة الأولى تجيب عن السؤال الوحيد الذي يهم في البداية: هل بياناتكم صحيحة؟`,
      ] },
      { heading: 'الصفحة التي ترسلونها قبل أي عرض', body: [
        `صفحة واحدة، هي نفسها لكل شركة. اكتبوها مع شخص يخرج إلى الميدان.`,
      ], preOrdered: [
        `**السؤال،** ومعه علامة الاستفهام.`,
        `**من يطرحه، وماذا سيفعل هذا الشخص** بعد خمس دقائق من قراءة الجواب.`,
        `**الأشياء:** نقاط أم خطوط أم مناطق، وكم عددها اليوم، وكم بعد سنتين.`,
        `**البطاقة،** في ثمانية أسطر، مملوءة لثلاثة أشياء حقيقية.`,
        `**من أين تأتي البيانات،** وما حالها، مع عيّنة من عشرين سطراً لم ينظفها أحد.`,
        `**من يحدّث، وكل كم من الوقت.**`,
        `**من يرى ماذا:** الجمهور، والفريق، والإدارة، وشريك.`,
        `**الدقة اللازمة:** مدينة، أو شارع، أو باب، أو صمام.`,
        `**الميدان:** أي هواتف، وأي شبكة، وفي الخارج أم في الداخل.`,
        `**اللغات،** وثلاثة أسماء أماكن تُكتب بأكثر من طريقة.`,
        `**ما الذي نقيسه:** مساحات، أو مسافات، أو مسارات، أو لا شيء.`,
        `**البرامج التي يجب ربطها،** واسم الشخص الذي يعرفها.`,
        `**ما لا تريدون رؤيته على الخريطة.**`,
        `**الدليل الأول:** أي خمسين شيئاً، وفي أي قطاع، ومع من.`,
      ], after: [
        `ولتحويلها إلى وثيقة يمكن تسعيرها ومقارنتها، انظروا [دفتر شروط التطبيق](${L.cahier}).`,
      ] },
      { heading: 'أفضل الشركات لإنشاء خريطة تفاعلية في الجزائر', body: [
        `هذه الصفحة لا ترتّب أحداً. ونقولها بوضوح: **لم نتحقق أيُّ هذه الشركات سبق لها أن بنت تطبيق خرائط أو نظام معلومات جغرافية.** اسألوها. وهذه قوائم مع مصادرها، لتعرفوا إلى من تكتبون.`,
      ], list: [
        `**خريطة على موقعكم، وصفحة لكل مكان:** [وكالات الويب في الجزائر](${L.webList}).`,
        `**تطبيق لفرق الميدان:** [شركات تطوير تطبيقات الهاتف](${L.mobileList}).`,
        `**أداة مرتبطة ببياناتكم وبنظام ERP:** [تطوير البرمجيات حسب الطلب](${L.surMesure}).`,
      ], after: [
        `ثم سبعة أسئلة، هي نفسها لكل شركة، ومنها شركتنا.`,
      ], ordered: [
        `**«هذا سؤالنا. ما الطبقات التي لن تضعوها؟»** الجواب الجيد يحذف أشياء.`,
        `**«هذه عشرون سطراً من ملفنا كما هي. أرونا إياها على خريطة، وقولوا أيها خاطئ.»**`,
        `**«مساحة هذه الأرض 10 هكتارات. كم يجد تطبيقكم، وبأي طريقة؟»**`,
        `**«من يقدّم خلفية الخريطة، وبأي شروط، وباسم من يكون الحساب؟»**`,
        `**«اقطعوا الشبكة. ماذا يرى الشخص في الميدان؟»**`,
        `**«كيف سنعرف بعد سنة أن نقطة ما صارت قديمة؟»**`,
        `**«أخرجوا كل بياناتنا الآن، وافتحوها في برنامج آخر.»**`,
      ] },
      { heading: 'Symloop: أحضروا السؤال، لا الخريطة', body: [
        `Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. تبني برمجيات حسب الطلب، وتطبيقات iOS وAndroid، ومنصات ويب، وبرمجيات SaaS، وأنظمة ذكاء اصطناعي، منها أنظمة خاصة على خوادم الزبون أو في أوروبا.`,
        `وطريقة عملها أربعة ألواح.`,
      ], list: [
        `**نطاق مكتوب قبل البداية:** السؤال، والطبقات، والبطاقة، والصلاحيات، وطريقة القياس، وما نتركه على طاولة العمل.`,
        `**عرض كل أسبوعين.** احضروا إليه مع شخص من الميدان وببياناتكم الحقيقية.`,
        `**الشيفرة والحسابات باسم الزبون.** وإن أردتم قاعدة أخرى، عن خلفية الخريطة أو الأرشفة مثلاً، فاطلبوا كتابتها في نطاق العمل.`,
        `**تقييم 5.0 على Clutch،** يمكنكم قراءته في مصدره.`,
      ], after: [
        `انظروا [تطوير البرمجيات](${L.soft}) و[تطبيقات الهاتف](${L.mobile})، ثم [اكتبوا إلينا](${L.contact}) بسؤالكم في جملة واحدة وعشرة أسطر من ملفكم، بلا بيانات شخصية. وإن كانت أداة مجانية تكفيكم، فاستعملوها.`,
      ] },
      { heading: 'ما يُسأل قبل وضع أول وتد', faq: [
        { q: 'هل يمكن إنشاء خريطة تفاعلية مجاناً؟', a: `نعم. لنحو عشرة عناوين، أو لخريطة تُعرض مرة واحدة، تكفي أداة مجانية موجودة، في جلسة واحدة. انظروا إلى حدودها: عدد النقاط، وعدد الزيارات، والتصدير، والعربية، ومن يستطيع التعديل. أما خريطة خاصة بكم فلها ما يبررها حين تتغير، ويغذيها أكثر من شخص، وترتبط ببياناتكم.` },
        { q: 'كيف أضع خريطة تفاعلية على موقعي، خطوة خطوة؟', a: `اكتبوا السؤال. جهّزوا جدولاً: الاسم، وخط العرض، وخط الطول، والعنوان، والمواقيت، والهاتف. تحققوا من عشر نقاط عشوائية. اختاروا أداة واقرؤوا شروط خلفيتها. ضعوا الخريطة في الصفحة، وإلى جانبها القائمة نفسها نصاً. أعطوا كل مكان صفحته. جرّبوها على هاتف قديم وشبكة ضعيفة. وأخيراً، اكتبوا اسم الشخص الذي سيحدّثها.` },
        { q: 'ما الفرق بين برنامج نظم المعلومات الجغرافية وخريطة الويب؟', a: `برنامج نظم المعلومات الجغرافية على الحاسوب ورشة لأشخاص مدرَّبين: تجهيز الطبقات، وتثبيت مخطط، والتحليل، والطباعة. أما خريطة الويب فلكل الباقين: البحث، والترشيح، وفتح بطاقة، والتبليغ. ويمكن للاثنين أن يتشاركا قاعدة البيانات نفسها. ومؤسسة فيها مختصان قد لا تحتاج إلا إلى الأول.` },
        { q: 'ما البيانات التي نجهّزها قبل البداية؟', a: `خمسون شيئاً حقيقياً، لكل منها رقم لن يتغير، واسم، وحالة، وتاريخ فحص، وموقع. أضيفوا مخططاتكم مع ذكر تاريخها. ولا تنظفوا كل شيء في السر: أظهروا عشرين سطراً كما هي، بما ينقصها. فهي التي تكشف الحجم الحقيقي للعمل.` },
        { q: 'هل تعمل الخريطة بلا إنترنت؟', a: `نعم، إن جُهّزت منطقة وحُفظت في الهاتف، وكانت البطاقات فيه أيضاً، وانتظرت القراءات عودة الشبكة لتُرسل. وتحققوا من أن مورّد خلفية الخريطة يسمح بالاستعمال بلا اتصال: بعض الخوادم تمنعه. أما الموقع نفسه فيأتي من GPS ولا يحتاج إلى الإنترنت.` },
        { q: 'كيف نتعامل مع أسماء الأماكن بالعربية والفرنسية والأمازيغية؟', a: `بطاقة واحدة لكل مكان، فيها اسم معروض لكل لغة وقائمة صيغ للبحث. وعلى البحث أن يقبل الحركات المنسية والهمزة والشرطة وأداة التعريف متصلة أو منفصلة. اعرضوا البلدية والولاية للتمييز بين مكانين يحملان الاسم نفسه. وفي الشاشة العربية تنقلب القوائم، لكن الشرق يبقى على اليمين.` },
        { q: 'هل نظام GPS في الهاتف دقيق بما يكفي؟', a: `للعثور على محل، نعم. يذكر الموقع الأمريكي الرسمي لنظام GPS نحو 4.9 م تحت سماء مفتوحة، ودقة أقل قرب المباني والأشجار. أما لصمام مدفون أو علامة حدود أرض، فاطلبوا معدات وطريقة مناسبتين. وفي كل الحالات، على التطبيق أن يسجّل الدقة المعلنة لحظة القياس، لا الموقع وحده.` },
        { q: 'هل يمكن استعمال الحدود الرسمية أو مسح الأراضي أو طائرة بلا طيار؟', a: `اسألوا قبل البداية محامياً أو محامية، أو الإدارة المختصة: هناك قواعد وتراخيص، وهذه الصفحة لا تلخّصها. ومن الناحية التقنية، يؤخذ الحد الرسمي من الهيئة المسؤولة عنه، مع تاريخه ومصدره. ولا يُعاد رسمه باليد.` },
        { q: 'من يحدّث الخريطة؟', a: `شخص مسمّى لكل طبقة، والفرق التي تمر أمام الأشياء في كل الأحوال. يعرض كل شيء تاريخ آخر فحص واسم من قام به. وبعد عمر معيّن يتغير مظهره وينضم إلى قائمة للمراجعة. وإن لم يستطع أحد القيام بهذا الدور، فأجّلوا المشروع.` },
        { q: 'ماذا يجب أن نعرف عن خلفية الخريطة؟', a: `من يقدّمها، وأي نص لذكر المصدر يجب عرضه، وأي حجم مسموح، وهل يُقبل الاستعمال التجاري أو بلا اتصال. بيانات OpenStreetMap مفتوحة بشرط ذكرها، لكن للخوادم العامة للمشروع قواعد استعمال خاصة بها. ولخدمة تهمكم، احسبوا حساب مورّد معه عقد أو خادم خاص بكم.` },
        { q: 'ماذا يستطيع الذكاء الاصطناعي أن يفعل بخريطة؟', a: `يقرأ مخططاً قديماً ويقترح المحيطات، ويقترح صنفاً من صورة، ويجد المكرر، ويجيب عن سؤال بكلمات بسيطة مع قائمة الأشياء المستعملة. ويؤكد شخص ذلك. ولا ينبغي له أن يخترع موقعاً، ولا أن يرسم حداً رسمياً، ولا أن يتعرف على الناس.` },
        { q: 'على ماذا تتوقف ميزانية خريطة تفاعلية؟', a: `على حال بياناتكم أولاً. ثم على عدد الأدوار، والتحديث من الميدان، والعمل بلا اتصال، والقياسات والمسارات، والبرامج التي يجب ربطها، وشروط خلفية الخريطة. لا أحد يستطيع أن يقولها بجدية من دون نطاق مكتوب. اطلبوه، ومعه خطوة أولى قصيرة ودليل في نهايتها.` },
      ] },
    ],
    pullQuotes: [
      { after: 1, text: 'الخريطة تُقنع بسهولة زائدة. اكتبوا السؤال أولاً.' },
      { after: 10, text: 'ثلاث خرائط صادقة، وثلاثة أحياء مختلفة.' },
      { after: 15, text: 'الجدول القديم يزعج أحداً. أما الخريطة القديمة فتبقى جميلة.' },
    ],
    cta: { eyebrow: 'أماكنكم، وأشياؤكم، وسؤالكم', title: 'أي سؤال يجب أن تحسمه خريطتكم يوم الاثنين؟', body: 'اكتبوه في جملة واحدة، وأرفقوا عشرة أسطر من ملفكم بلا بيانات شخصية، وقولوا من سيتحرك بعد قراءة الجواب. Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. نطاق مكتوب قبل البداية، وعرض كل أسبوعين، والشيفرة والحسابات باسمكم.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: '/blog/application-gps-hors-ligne-algerie-2027-carte-sans-internet-sahara-montagne-trace-retour/', kind: '2027', name: 'تطبيق خرائط بدون إنترنت: النقطة الزرقاء والخريطة والانطلاق' },
      { href: L.livrer, kind: 'العناوين', name: 'التوصيل حين لا يوجد عنوان' },
      { href: L.camion, kind: 'الجولات', name: 'الشاحنة التي تعود مرتين' },
      { href: L.horsligne, kind: 'بلا اتصال', name: 'العمل حين تنقطع الشبكة' },
      { href: L.photos, kind: 'الأدلة', name: 'صور تصلح دليلاً' },
      { href: L.excel, kind: 'البيانات', name: 'استيراد ملف Excel كل أسبوع' },
      { href: L.annuaire, kind: 'الدليل', name: 'مئات البطاقات المتحقق منها' },
    ] },
  },
};

const KEYWORDS = "créer une carte interactive, carte interactive, logiciel SIG, SIG Algérie, système d'information géographique, système d'information géographique Algérie, logiciel cartographie, application cartographie, carte interactive site web, intégrer une carte interactive sur son site web, créer une application GPS, carte interactive Algérie, carte hors ligne, plan de lotissement interactif, store locator, create an interactive map, interactive map, GIS software, GIS software Algeria, web map, mapping application, build a GPS app, store locator Algeria, إنشاء خريطة تفاعلية, خريطة تفاعلية, خريطة تفاعلية للجزائر, برنامج نظم المعلومات الجغرافية, نظم المعلومات الجغرافية الجزائر, تطبيق خرائط";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}

export async function getStaticProps({ locale }) {
  return { props: { ...(await serverSideTranslations(locale, ['common'])) } };
}
