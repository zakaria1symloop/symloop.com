import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/application-gps-hors-ligne-algerie-2027-carte-sans-internet-sahara-montagne-trace-retour.mjs';

const SLUG = 'application-gps-hors-ligne-algerie-2027-carte-sans-internet-sahara-montagne-trace-retour';
const FIGURES = ['niveaux', 'formes', 'points', 'alertes', 'sac'];
const DATE = '2026-12-30';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  topapp: '/top-entreprises-developpement-application-algerie/',
  entmob: '/entreprises-developpement-application-mobile-algerie/',
  sm: '/developpement-logiciel-sur-mesure-algerie/',
  saas: '/developpement-saas-algerie/',
  suivi: '/suivi-gps-vehicules-algerie/',
  carte: '/blog/creer-une-carte-interactive-algerie-2027-logiciel-sig-cartographie-site-web-application/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  adresse: '/blog/livrer-sans-adresse-algerie-2027-point-gps-repere-zones-de-livraison-geocodage-confirmation-whatsapp-ce-qu-on-construit/',
  parc: '/blog/logiciel-gestion-parc-automobile-algerie-2027-fiche-vehicule-echeances-affectations-entretien/',
  livreur: '/blog/application-pour-livreur-algerie-2027-preuve-de-livraison-photo-code-signature-hors-ligne/',
  covoit: '/blog/application-covoiturage-algerie-2027-creer-application-covoiturage-entreprise-entre-villes/',
  terrain: '/blog/le-technicien-est-reparti-sans-la-piece-interventions-terrain-application-algerie-2027-equipements-ordres-de-travail-repartition-preventif/',
  sahara: '/blog/agence-tourisme-saharien-algerie-2027-reservation-en-ligne-circuits-djanet/',
  voyage: '/blog/creer-un-site-de-voyage-algerie-2027-site-touristique-application-guide-circuits-reservation/',
  android: '/blog/creer-une-application-android-algerie-2027-telephones-modestes-batterie-permissions-apk-google-play/',
  langues: '/blog/application-en-arabe-et-en-francais-algerie-2027-droite-a-gauche-chiffres-dates-polices-traductions-darija-ce-qu-on-construit/',
  cahier: '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/',
  recette: '/blog/cahier-de-recette-informatique-algerie-2027-exemple-rempli-tester-une-application-avant-de-signer/',
  osmtile: 'https://operations.osmfoundation.org/policies/tiles/',
  osmcopy: 'https://www.openstreetmap.org/copyright',
  osmzoom: 'https://wiki.openstreetmap.org/wiki/Zoom_levels',
  gmain: 'https://cloud.google.com/maps-platform/terms',
  geof: 'https://download.geofabrik.de/africa/algeria.html',
  cop: 'https://dataspace.copernicus.eu/explore-data/data-collections/copernicus-contributing-missions/collections-description/COP-DEM',
  iair: 'https://support.apple.com/en-us/102515',
  ibg: 'https://developer.apple.com/documentation/corelocation/handling-location-updates-in-the-background',
  aloc: 'https://developer.android.com/develop/sensors-and-location/location/permissions',
};

const CONTENT = {
  fr: {
    kind: 'Agences de voyage, clubs de randonnée, parcs, équipes loin du réseau, porteurs de projet · Algérie · 2027',
    title: 'Application GPS hors ligne en Algérie (2027) : le point bleu est là, la carte a disparu',
    dek: 'Le téléphone trouve sa position sans internet. La carte, elle, vient d’un serveur. Comment construire une application qui prépare le départ : la bonne zone, le bon détail, le droit d’enregistrer la carte et un test, réseau coupé.',
    publishedAt: 'Décembre 2026', readTime: '40 min de lecture', author: 'Symloop', about: ['Application GPS hors ligne', 'Application carte hors ligne', 'GPS sans internet', 'Application randonnée', 'Application GPS randonnée', 'Carte vectorielle', 'Trace et itinéraire', 'Circuits au Sahara et en montagne'],
    intro: [
      `**Application GPS hors ligne : le téléphone peut trouver sa position sans internet, mais la carte, les noms, le relief et l’itinéraire viennent du réseau, sauf s’ils ont été enregistrés avant de partir.** C’est donc d’abord une application qui prépare le départ : la bonne zone, le bon niveau de détail, le droit d’enregistrer la carte, et un test avec le réseau coupé.`,
      `Cette page s’adresse à une agence qui guide des groupes au Sahara, à un club de randonnée ou de montagne, à un parc ou à un site touristique, à une entreprise dont les équipes travaillent loin du réseau, et à toute personne qui veut créer une telle application. Aucune connaissance en programmation n’est nécessaire.`,
      `**Vous cherchez une application gratuite pour une seule balade ?** Une application toute prête sur votre téléphone est suffisante. Essayez-la en mode avion avant de partir. Cette page ne vous apprendra rien de plus.`,
      `**Les exemples sont construits :** le guide, le groupe, le circuit, le rectangle, le poids des morceaux, le chemin de 12,0 km, les alertes et les dix questions. Ils montrent un mécanisme et ne décrivent aucun lieu réel. Seuls le calcul du nombre de morceaux et celui des mètres par pixel sont réels. Les pages officielles citées ont été lues le 30 décembre 2026 et peuvent changer.`,
    ],
    sections: [
      { heading: 'Deuxième jour : un point bleu sur une grille grise', body: [
        `La scène est construite pour l’exemple. Un guide et huit voyageurs, neuf personnes en tout, font un circuit de plusieurs jours. Le deuxième jour, l’étape mesure 48 km à partir de l’hôtel.`,
      ], preOrdered: [
        `**La veille au soir, à l’hôtel.** Le guide ouvre l’application et montre l’étape du lendemain. La carte s’affiche, les noms aussi. Tout le monde est content.`,
        `**Le matin.** Le groupe part. Après le dernier village, il n’y a plus de réseau.`,
        `**Au kilomètre 21.** Le guide ouvre l’application pour choisir entre deux pistes. Le point bleu est au milieu de l’écran. Autour, une grille grise.`,
        `**Dix minutes plus tard.** Le guide, qui connaît la région, a sorti sa carte en papier et le groupe repart.`,
      ], after: [
        `Le point est juste à quelques mètres près. Il ne sert à rien, parce que rien n’est dessiné autour de lui. À l’hôtel, la carte arrivait par le réseau de l’hôtel, au moment où on la regardait.`,
        `**« Ça marchait à l’hôtel » ne prouve rien.** La suite de cette page montre comment le savoir avant de partir.`,
      ] },
      { heading: 'La réponse courte, en huit décisions', body: [
        `Chacune est expliquée plus bas.`,
      ], list: [
        `**La position et la carte sont deux choses différentes.** La première vient de satellites, la seconde d’un serveur ou de la mémoire du téléphone.`,
        `**Chaque niveau de détail coûte environ quatre fois le précédent.** On choisit donc le niveau, au lieu de tout prendre.`,
        `**On enregistre une forme :** un couloir détaillé, la région en vue d’ensemble, et les sorties.`,
        `**Une carte a un propriétaire.** Le droit de l’afficher n’est pas le droit de l’enregistrer.`,
        `**Un point a un cercle.** L’application montre son incertitude.`,
        `**Une trace a un rythme.** Trop de points allongent la marche, trop peu la raccourcissent.`,
        `**Un point d’eau a une date** de dernière vérification.`,
        `**L’application aide un guide.** Elle ne le remplace pas, ni l’eau, ni le plan laissé à quelqu’un.`,
      ], after: [
        `**Ce que cette page ne traite pas.** Une carte sur un site web, ou un SIG : [la carte interactive](${L.carte}). L’envoi plus tard de ce qui a été saisi sur le terrain : [l’application hors ligne et la synchronisation](${L.horsligne}). Une adresse sans numéro de rue : [livrer sans adresse](${L.adresse}). La position des véhicules d’une société : [le suivi GPS](${L.suivi}) et [la gestion du parc](${L.parc}). La remise d’un colis : [l’application du livreur](${L.livreur}). Le partage d’un trajet entre villes : [le covoiturage](${L.covoit}). Les tournées de techniciens : [les interventions sur le terrain](${L.terrain}).`,
      ] },
      { heading: 'Toute prête ou la vôtre : trois cas honnêtes', body: [
        `Un seul des trois demande une application à vous.`,
      ], preOrdered: [
        `**Une application toute prête et un fichier d’itinéraire.** Vous avez deux ou trois parcours et des guides à l’aise avec leur téléphone. Une application de randonnée ou de cartes, avec votre parcours dans un fichier GPX, est suffisante. Mettez votre temps dans la préparation : la zone enregistrée, puis le test en mode avion.`,
        `**Une application toute prête qui ne montre pas ce que vous voulez.** Vos points d’eau avec leur date, vos consignes par groupe, vos langues, vos lieux à ne pas publier. Notez pendant un mois ce qui manque. Si la liste tient en trois lignes, un bon document partagé peut encore faire l’affaire.`,
        `**La vôtre.** Les points, les parcours et la préparation sont votre métier. Vous voulez savoir, avant chaque départ, quel guide a quel paquet, de quelle date, testé ou non. Dans ce cas, une application à vous a un sens.`,
      ], after: [
        `Si votre besoin est de vendre des circuits en ligne, c’est un autre projet : voyez [l’agence de tourisme saharien](${L.sahara}) et [le site de voyage](${L.voyage}).`,
      ] },
      { heading: 'Position, carte, itinéraire, recherche : lequel marche sans réseau ?', body: [
        `Quatre fonctions qui se ressemblent à l’écran et qui n’ont pas les mêmes besoins.`,
      ], list: [
        `**La position.** Marche sans internet. Elle demande un récepteur dans le téléphone, une vue dégagée du ciel et l’autorisation de l’utilisateur.`,
        `**La carte.** Marche sans internet si la zone a été enregistrée, au bon niveau de détail. Sinon : une grille grise.`,
        `**L’itinéraire.** Celui qui a été tracé avant le départ marche, c’est une ligne enregistrée. En calculer un nouveau sur place demande un réseau de chemins enregistré et un moteur de calcul dans le téléphone.`,
        `**La recherche d’un nom.** Marche sans internet si la liste des noms est enregistrée. Sinon, la question part vers un serveur et ne revient pas.`,
      ], after: [
        `Les satellites émettent, le téléphone écoute. Il n’envoie rien vers eux. C’est pour cette raison que la position ne prouve pas que le réseau fonctionne, et que le réseau absent n’empêche pas la position.`,
        `Faites écrire ces quatre lignes dans votre projet, avec « sans réseau : oui » ou « sans réseau : non » en face de chacune.`,
      ] },
      { heading: 'La première position peut prendre plusieurs minutes', body: [
        `Le téléphone vient d’être allumé, au fond d’une vallée. Le point n’apparaît pas tout de suite. Ce n’est pas forcément une panne.`,
        `[La page d’Apple sur la localisation](${L.iair}) explique que la précision dépend du nombre de satellites visibles, que les repérer tous peut prendre plusieurs minutes, et que des murs, un toit de véhicule, de grands bâtiments ou des montagnes peuvent gêner la réception. La même page conseille de vérifier la date et l’heure du téléphone.`,
      ], list: [
        `**Pendant l’attente,** l’écran dit ce qui se passe : « Recherche de la position depuis 40 secondes. Sortez du véhicule, ciel dégagé. »`,
        `**La dernière position connue** reste visible, en gris, avec son heure. Elle ne se fait jamais passer pour la position actuelle.`,
        `**Quand une position imprécise arrive,** un grand cercle est dessiné, et il se resserre.`,
        `**Avant le départ,** on ouvre l’application dehors et on attend le point. Pas dans le hall de l’hôtel.`,
      ], after: [
        `**Le cercle est aussi important que le point.** La documentation d’Android décrit ce rayon ainsi : il y a 68 % de chances que la vraie position soit à l’intérieur. Donc, à l’extérieur, il reste une chance réelle. Celle d’Apple précise qu’une valeur négative veut dire que la position n’est pas valable : l’application ne doit alors rien dessiner.`,
      ] },
      { heading: 'Jusqu’à quel détail enregistrer la carte ?', body: [
        `Une carte de téléphone est découpée en petits carrés, que les techniciens appellent « tuiles ». Nous dirons « morceaux ». À chaque niveau de zoom, chaque morceau est recoupé en quatre. Le wiki d’OpenStreetMap donne [ce tableau et la formule des mètres par pixel](${L.osmzoom}).`,
        `Prenons un rectangle dans le sud-est, de 60 km sur 40 km, autour de 24,5° de latitude nord. La région est construite, le calcul est réel. Le poids de 15 ko par morceau est une hypothèse, à mesurer avec votre propre carte. Déplacez le curseur.`,
      ], visual: 'niveaux', after: [
        `**Au niveau 10,** 6 morceaux couvrent le rectangle, et un pixel représente 139 m : une palmeraie tient en quelques points. **Au niveau 14,** 532 morceaux, 742 en comptant les niveaux du dessus, et 8,7 m par pixel. **Au niveau 16,** 7957 morceaux, 10734 en tout, et 2,2 m par pixel.`,
        `Le poids suit : 11,1 Mo jusqu’au niveau 14, 161,0 Mo jusqu’au niveau 16. **Deux niveaux de plus, et le poids est multiplié par plus de quatorze.** Le rapport n’est pas exactement de quatre à chaque pas, parce que les morceaux du bord dépassent du rectangle ; il s’en approche à mesure que l’on descend.`,
        `La question à poser à un guide est donc : « à quelle distance deux pistes sont-elles encore distinctes sur votre écran ? » C’est elle qui choisit le niveau. Pas l’envie de tout avoir.`,
      ] },
      { heading: 'Carte en images ou carte vectorielle', body: [
        `Il y a deux façons de ranger une carte dans un téléphone.`,
      ], list: [
        `**En images.** Chaque morceau est une petite photo de la carte. Le rendu est fixé d’avance : la langue des noms, les couleurs, la taille des lettres. Chaque niveau s’ajoute au poids.`,
        `**En vecteurs.** Chaque morceau contient des lignes, des surfaces et des noms. Le téléphone les dessine au moment de l’affichage, avec un style. On peut agrandir au-delà du dernier niveau enregistré : le trait reste net, mais aucun détail nouveau n’apparaît.`,
        `**Ce que le vecteur permet ici :** une carte claire et une carte sombre avec les mêmes données, les noms en arabe ou en français, des lettres plus grandes.`,
        `**Ce qu’il demande :** le style, les polices et les symboles doivent être enregistrés aussi. Une carte vectorielle sans ses polices s’affiche sans aucun nom.`,
      ], after: [
        `La fondation OpenStreetMap écrit que, dans bien des cas, les morceaux vectoriels conviennent mieux aux cartes hors ligne. Des outils publics existent : la documentation de MapLibre montre comment charger, sur Android, une carte rangée dans un seul fichier du téléphone, au format PMTiles.`,
        `Une photo aérienne ou satellite, elle, est toujours une image. Gardez-la pour quelques endroits, pas pour toute la région. Et mesurez : le poids d’une carte vectorielle dépend de ce qu’elle contient, pas seulement de sa surface.`,
      ] },
      { heading: 'Quelle zone enregistrer : le rectangle, le couloir, les sorties', body: [
        `Reprenons la région de 60 km sur 40 km, coupée en 150 pièces de 4 km de côté. L’itinéraire mesure 48 km. Entre les kilomètres 38 et 42, le passage est fermé ce jour-là : un détour de 9 km le contourne. Tout est construit. Changez ce que l’on enregistre.`,
      ], visual: 'formes', after: [
        `**Seulement ce qu’on a regardé** sur le réseau de l’hôtel : 2 pièces, 3,9 km d’itinéraire. C’est la scène du début. **Un rectangle autour de l’hôtel :** 20 pièces, 18,1 km, et la grille grise revient avant la moitié de l’étape. **Un couloir le long de l’itinéraire :** 22 pièces, les 48 km, mais 3,7 km de détour sur 9.`,
        `**Le couloir, la vue d’ensemble et deux sorties :** 50 pièces, tout l’itinéraire et tout le détour. Les 44 pièces détaillées suivent l’itinéraire et les sorties. Les 6 grandes pièces couvrent toute la région sans détail : on y lit la forme du terrain et les pistes principales.`,
        `Avec le détour, l’étape passe de 48 à 53 km, parce que 4 km sont remplacés par 9. **Un couloir protège le plan. La vue d’ensemble protège le changement de plan.**`,
      ] },
      { heading: 'À qui appartient la carte ?', body: [
        `C’est la section la plus importante pour qui paie l’application. Une carte peut s’afficher sur votre écran sans que vous ayez le droit de l’enregistrer dans le téléphone.`,
        `**Le serveur d’images d’OpenStreetMap.** Sa règle est écrite : [« Offline use is not permitted on tile.openstreetmap.org »](${L.osmtile}), l’usage hors ligne n’y est pas permis. Un bouton « enregistrer cette zone » qui puise dans ce serveur est interdit. La page renvoie vers son propre serveur, ou vers un fournisseur qui l’autorise clairement.`,
        `**Google Maps.** [Les conditions de Google Maps Platform](${L.gmain}) interdisent de conserver le contenu de la carte, sauf dans les cas que ses conditions particulières autorisent expressément. Elles interdisent aussi de le télécharger en masse à l’avance. L’application Google Maps de votre téléphone a bien une fonction hors ligne ; cela ne donne aucun droit à votre propre application.`,
        `**Les données d’OpenStreetMap,** c’est autre chose que son serveur. [Elles peuvent être copiées, distribuées et adaptées](${L.osmcopy}) à condition de citer OpenStreetMap et ses contributeurs. Si vous modifiez ces données ou construisez à partir d’elles, le résultat ne se distribue que sous la même licence. Faites relire ce point avant de mélanger ces données avec vos points privés.`,
      ], preOrdered: [
        `**Fabriquer votre fichier de carte** à partir des données ouvertes, sur votre serveur, puis le copier dans les téléphones. Vous choisissez la zone, les niveaux, les langues et la date.`,
        `**Prendre un fournisseur dont le contrat autorise l’usage hors ligne par écrit.** Mapbox, par exemple, publie une documentation sur le téléchargement de régions, avec une limite sur la quantité téléchargée. Lisez les limites et la durée.`,
        `**Utiliser votre propre relevé :** les pistes, les limites et les points que vos équipes ont mesurés. Il complète une carte de fond, et il vous appartient.`,
      ], after: [
        `**« D’où vient la carte, et quel document nous autorise à l’enregistrer dans le téléphone ? »** Posez cette question avant de parler des écrans. Une réponse sans document n’est pas une réponse.`,
      ] },
      { heading: 'Le crédit sans réseau, et cinq lignes à écrire', body: [
        `Le crédit est la mention qui dit d’où vient la carte. Sans réseau, un lien ne s’ouvre pas : le texte doit donc être dans l’application.`,
      ], list: [
        `**Sur la carte :** « © les contributeurs d’OpenStreetMap », ou la mention demandée par le fournisseur, lisible sans toucher l’écran.`,
        `**Dans une page « Sources »,** enregistrée : la licence, la date des données, le nom du relief, le nom de vos relevés.`,
        `**Sur une image partagée** ou imprimée : la même mention.`,
      ], after: [
        `Et voici cinq lignes à faire écrire avec le fournisseur ou l’équipe qui prépare la carte. Ce sont des questions à poser, pas un avis juridique. Pour les règles qui concernent les cartes, le matériel de positionnement ou les zones protégées, adressez-vous aux autorités concernées.`,
      ], ordered: [
        `Le nom de la source de la carte de fond et le document qui autorise l’enregistrement.`,
        `Les niveaux de détail, la zone et le nombre de téléphones autorisés.`,
        `La durée : que deviennent les cartes déjà enregistrées si le contrat s’arrête ?`,
        `À qui appartiennent les points et les traces que vos équipes ajoutent.`,
        `Qui refait le fichier de carte, à quel rythme, et avec quels outils remis au client.`,
      ] },
      { heading: 'Données ouvertes pour l’Algérie : prendre, puis vérifier sur place', body: [
        `Geofabrik publie [un extrait d’OpenStreetMap pour l’Algérie](${L.geof}). Le 30 décembre 2026, le fichier principal pesait 289 Mo et avait été modifié quelques heures plus tôt. C’est la matière première, pas une carte : il faut choisir ce que l’on garde, le découper et le dessiner.`,
        `Une carte ouverte est faite par des contributeurs. Une piste peut y manquer. Un puits peut y être au mauvais endroit, ou ne plus exister. Prévoyez donc une vérification.`,
      ], preOrdered: [
        `**Imprimez la zone** avec les pistes et les points de la carte ouverte.`,
        `**Montrez-la à deux guides,** séparément. Chacun corrige au stylo.`,
        `**Classez** en trois tas : confirmé par les deux, corrigé, inconnu.`,
        `**Vérifiez sur place** les corrections qui touchent l’itinéraire, l’eau et les sorties, lors d’une sortie normale, avec une photo et une date.`,
        `**Notez l’auteur et la date** de chaque correction dans votre base.`,
      ], after: [
        `Vous pouvez aussi rendre à OpenStreetMap ce qui peut être public. Un lieu fragile n’en fait pas partie ; nous y revenons plus bas.`,
      ] },
      { heading: 'Le relief : une hauteur tous les 30 mètres', body: [
        `Pour dire si une pente est raide ou combien il reste à monter, l’application a besoin des hauteurs du terrain.`,
        `Le programme européen Copernicus propose [un modèle mondial à 30 m](${L.cop}), avec une licence gratuite pour les utilisateurs inscrits. La page précise que c’est un modèle de surface : il inclut les bâtiments et la végétation. Les mesures datent de 2011 à 2015.`,
      ], list: [
        `**Ce que l’on peut en tirer :** des courbes de niveau, un ombrage, un profil de montée, une idée de la pente.`,
        `**Ce qu’il ne montre pas :** une marche de trois mètres, un ravin étroit, un éboulement de l’hiver dernier.`,
        `**Dans l’écran :** « pente moyenne sur 30 m », jamais « passage possible ».`,
      ], after: [
        `Le poids se calcule. Une hauteur tous les 30 m sur 60 km par 40 km, à deux octets chacune : 5,3 Mo avant compression.`,
      ] },
      { heading: 'Un point toutes les combien de secondes ?', body: [
        `Pendant la marche, l’application note la position à intervalles réguliers. La ligne obtenue s’appelle la trace. L’itinéraire est ce qui était prévu ; la trace est ce qui a été parcouru.`,
        `L’exemple est construit : un chemin sinueux de 12,0 km exactement, parcouru en 3 h 20, donc à 3,6 km/h. Chaque position porte une erreur de quelques mètres. Changez l’intervalle.`,
      ], visual: 'points', after: [
        `**Un point par seconde :** 12001 points, et l’application annonce 14,0 km, soit 2,0 km de trop. Les petites erreurs s’ajoutent, comme si le marcheur tremblait. **Un point toutes les 15 secondes :** 801 points et 12,1 km. **Un point toutes les 15 minutes :** 15 points et 10,3 km. Les virages sont coupés.`,
        `Il y a un moyen de garder les points serrés sans allonger la marche : ignorer un point trop proche du précédent, plus proche que sa propre incertitude. Sur le même exemple, avec un point par seconde et un filtre de 15 m, il reste 771 points et 12,1 km.`,
        `**Mesurez d’abord sur un chemin dont vous connaissez la longueur.** Un tour de stade ou une route bornée. Notez l’écart, puis réglez. À vélo ou en véhicule, le bon intervalle n’est pas le même.`,
      ] },
      { heading: 'L’écran est éteint, dans une poche', body: [
        `Un guide ne marche pas les yeux sur son écran. La trace doit donc continuer quand l’application n’est plus visible. Les téléphones ne le permettent pas sans demande.`,
      ], list: [
        `**Sur iPhone,** le système [suspend la majorité des applications](${L.ibg}) peu après leur passage en arrière-plan, et une application suspendue ne reçoit plus de positions. Il faut déclarer cette fonction dans l’application.`,
        `**Sur Android,** la position en arrière-plan est une autorisation à part, à demander seulement si la fonction principale en a besoin.`,
        `**Pour la boutique Google Play,** la page d’aide demande une déclaration, une explication bien visible dans l’application et une courte vidéo. Prévoyez-les dans le projet.`,
        `**Une phrase avant la demande du système :** « Nous enregistrons votre trace, écran éteint, jusqu’à ce que vous touchiez Arrêter. Elle reste dans ce téléphone. »`,
        `**Un signe visible** pendant l’enregistrement, et un bouton Arrêter que l’on trouve sans chercher.`,
      ], after: [
        `Testez sur les téléphones réels de vos équipes. Regardez ce que fait l’économie de batterie de chaque modèle : [une application Android pour des téléphones modestes](${L.android}) traite ce sujet.`,
      ] },
      { heading: 'Position approximative : continuer, et le dire', body: [
        `Sur Android, une personne peut n’accorder qu’une position approximative. [La documentation](${L.aloc}) parle d’une zone d’environ 3 km², contre une cinquantaine de mètres en général pour la position précise, et parfois quelques mètres. Elle demande que l’application marche encore dans ce cas.`,
      ], list: [
        `**La carte s’ouvre,** avec une grande zone colorée à la place du point.`,
        `**La phrase est claire :** « Position approximative : vous êtes quelque part dans cette zone. »`,
        `**Ce qui n’a plus de sens est arrêté :** la trace, l’alerte de sortie du chemin, la distance jusqu’au prochain point.`,
        `**Un seul bouton** explique comment passer à la position précise. Il n’est pas répété à chaque ouverture.`,
      ] },
      { heading: 'Un paquet de circuit, rempli', body: [
        `Appelons « paquet » tout ce qu’un téléphone emporte pour un circuit. Voici celui qui aurait changé la scène du début. L’exemple est construit, les points portent des lettres et n’existent pas.`,
      ], list: [
        `**Nom :** « Circuit d’exemple, jour 2 ». Version 3.`,
        `**Zone :** région de 60 km sur 40 km ; couloir de l’itinéraire et de deux sorties.`,
        `**Niveaux :** région entière jusqu’au niveau 12 ; couloir et sorties jusqu’au niveau 16.`,
        `**Date de la carte :** 20 décembre 2026. **Crédit :** contributeurs d’OpenStreetMap ; relief Copernicus ; relevés de l’agence.`,
        `**Itinéraire :** 48 km. **Détour connu :** 9 km, entre les kilomètres 38 et 42.`,
        `**Sorties :** deux, au kilomètre 14 vers le nord-ouest, au kilomètre 33 vers le sud-est.`,
        `**Point d’eau A :** vérifié le 4 décembre 2026. **Point d’eau B :** vérifié le 4 décembre 2026. **Point d’eau C :** pas vérifié depuis mars 2025.`,
        `**Fiche d’urgence :** trois numéros, la liste des neuf personnes, le nom de celle qui a le plan.`,
        `**Taille :** 54,2 Mo. Soit 47,2 pour les 44 pièces détaillées, 1,1 pour la vue d’ensemble et 5,9 pour le reste.`,
        `**Langues :** arabe et français.`,
        `**Préparé par :** Samia, à l’agence. **Testé en mode avion :** le 22 décembre 2026, sur trois téléphones.`,
      ], after: [
        `La ligne du point d’eau C est la plus utile. Elle ne dit pas « à sec », ni « bon ». Elle dit ce que l’agence sait, et depuis quand.`,
      ] },
      { heading: 'Le même paquet, vide, à copier', body: [
        `Copiez ces lignes dans un document et remplissez-les pour un vrai circuit. Celles que vous ne savez pas remplir sont le vrai début du projet.`,
      ], list: [
        `**Nom et version :** [ ]`,
        `**Région :** [longueur et largeur en km]`,
        `**Couloir :** [largeur de chaque côté, en m ou en km]`,
        `**Niveaux :** [région jusqu’à… ; couloir jusqu’à…]`,
        `**Source de la carte, document qui autorise l’enregistrement, crédit :** [ ]`,
        `**Date de la carte :** [ ]`,
        `**Itinéraire et variantes connues :** [km]`,
        `**Sorties :** [où elles commencent, où elles mènent]`,
        `**Points d’eau et abris :** [nom, date de dernière vérification, par qui]`,
        `**Dangers signalés :** [quoi, date, source]`,
        `**Fiche d’urgence :** [qui appeler, liste du groupe, qui a le plan]`,
        `**Lieux à ne pas publier :** [ ]`,
        `**Taille mesurée :** [Mo]`,
        `**Préparé par, testé en mode avion le, sur quels téléphones :** [ ]`,
      ] },
      { heading: 'L’écran de départ : cinq lignes vertes, ou ce qui manque', body: [
        `Le matin, le guide n’a pas le temps de fouiller dans des réglages. Un seul écran répond à la question : « peut-on couper le réseau ? »`,
      ], list: [
        `**Carte :** « couloir complet, 44 pièces sur 44 ».`,
        `**Itinéraire et sorties :** « présents, 48 km, deux sorties ».`,
        `**Points d’eau et abris :** « trois points, un pas vérifié depuis mars 2025 ».`,
        `**Fiche d’urgence :** « présente, ouverte une fois aujourd’hui ».`,
        `**Test :** « ouverte en mode avion aujourd’hui à 07:10 ».`,
      ], after: [
        `Quand une ligne n’est pas prête, l’écran donne le nom de ce qui manque, la taille et le geste : « Il manque 3 pièces du couloir, entre les kilomètres 28 et 38. 3,2 Mo. Télécharger maintenant. »`,
        `**Une ligne verte a une forme en plus de sa couleur :** une coche, un mot. Au soleil, le vert et le gris se ressemblent. Et l’écran ne dit jamais « départ sans risque » : il dit que le paquet est complet.`,
      ] },
      { heading: 'Le test en mode avion, en sept étapes', body: [
        `Un quart d’heure, la veille, tant que le réseau est là pour réparer.`,
      ], preOrdered: [
        `**Fermez l’application** complètement, pas seulement l’écran.`,
        `**Activez le mode avion,** puis vérifiez que le Wi-Fi est bien coupé aussi.`,
        `**Rouvrez l’application.** Elle doit s’ouvrir sans demander de mot de passe.`,
        `**Allez à un point éloigné** de l’itinéraire, que vous n’avez jamais affiché, et agrandissez jusqu’au dernier niveau.`,
        `**Cherchez un nom,** en arabe puis en français. Ouvrez la fiche d’urgence.`,
        `**Sortez dehors** et attendez le point bleu. Démarrez une trace, éteignez l’écran, marchez cinq minutes, rallumez.`,
        `**Redémarrez le téléphone,** toujours en mode avion, et ouvrez l’application une dernière fois.`,
      ], after: [
        `La quatrième étape est celle qui aurait tout montré à l’hôtel. **Regarder l’endroit où l’on se trouve ne teste rien :** ces morceaux-là viennent d’arriver par le réseau.`,
      ] },
      { heading: 'Quand prévenir que l’on a quitté le chemin ?', body: [
        `Reprenons le chemin de 12,0 km. Au kilomètre 7,3, le marcheur prend un mauvais embranchement. Avant et après, il est sur le bon chemin, mais sa position saute parfois, surtout le long de deux falaises. L’exemple est construit. Changez la règle.`,
      ], visual: 'alertes', after: [
        `**À 10 m :** 17 fausses alertes. La vraie arrive tôt, après 30 m, mais qui l’écoute encore ? **À 50 m :** 3 fausses alertes et 70 m. **À 150 m :** aucune fausse alerte, et 170 m dans la mauvaise direction. **À 40 m, avec trois points de suite dehors :** 1 fausse alerte et 80 m.`,
        `La règle peut faire mieux si elle lit le cercle. On ne compte un point comme « dehors » que si le cercle entier est à plus de 40 m du chemin. Sur la même marche : aucune fausse alerte, et 90 m avant la vraie. Dix mètres de plus à marcher, une fausse alerte de moins.`,
        `**Une alerte trop sensible finit coupée.** Prévoyez aussi un bouton « c’est voulu », qui la fait taire jusqu’au retour sur le chemin, et une vibration différente de celle des messages.`,
      ] },
      { heading: 'Revenir au départ : deux distances, pas une flèche', body: [
        `Exemple construit : le groupe est de l’autre côté d’un ravin. En ligne droite, le point de départ est à 1,4 km. En suivant la trace à l’envers, il est à 3,1 km. Une flèche seule pointe vers le ravin.`,
      ], list: [
        `**Les deux nombres sont affichés :** « 1,4 km en ligne droite, 3,1 km par votre trace ».`,
        `**La trace est dessinée,** avec le sens du retour.`,
        `**La phrase dit la limite :** « Ce chemin a été parcouru aujourd’hui. L’application ne sait pas s’il est encore praticable. »`,
        `**La direction a besoin d’une source.** Une flèche se fie à la boussole du téléphone ou au déplacement. Prévoyez que l’application le dise quand elle ne sait pas : « Direction inconnue. Marchez quelques pas en ligne droite. »`,
        `**Loin du métal.** Conseillez de vérifier la flèche hors du véhicule, avec un repère que l’on voit.`,
      ], after: [
        `Et si la trace a un trou, parce que le téléphone s’est éteint une demi-heure, ce trou est montré en pointillé. Il n’est jamais comblé par une ligne droite qui ressemble au reste.`,
      ] },
      { heading: 'Un point d’eau a une date, un danger aussi', body: [
        `Un puits dessiné sur une carte dit que quelqu’un l’a vu un jour. Pour un guide, la question est : quand, et qui ?`,
      ], list: [
        `**Trois informations par point :** ce qui a été constaté, la date, la source.`,
        `**« Pas vérifié depuis mars 2025 »** plutôt qu’une coche verte sans date.`,
        `**Un avis de guide s’ajoute,** il n’efface pas le précédent. Les deux dates restent lisibles.`,
        `**Un danger a une fin de validité.** « Passage fermé, signalé le 18 décembre 2026, à revoir après 30 jours. »`,
        `**Sans réseau, une correction est notée** dans le téléphone, puis envoyée plus tard, avec l’heure de la constatation et non celle de l’envoi.`,
      ], after: [
        `L’application ne dit jamais qu’une eau est potable. Elle n’a aucun moyen de le savoir.`,
      ] },
      { heading: 'Ce qui part dans le sac', body: [
        `Cinq choses à enregistrer avant de partir. Et dix questions qu’un guide pose dans la journée, construites pour l’exemple : la prochaine eau vérifiée, la distance de la sortie, une pente, la personne à appeler. Cochez, puis regardez lesquelles trouvent une réponse sans réseau.`,
      ], visual: 'sac', after: [
        `**La carte seule répond à 1 question sur 10.** C’est pourtant la plus lourde : 23,6 Mo sur 29,5. Le relief ajoute 5,3 Mo. Les trois autres pèsent 0,6 Mo à elles trois, et répondent seules à 5 questions.`,
        `Trois questions ont besoin de deux choses à la fois. « Gauche ou droite ici ? » demande la carte et l’itinéraire. « Combien de montée ? » demande le relief et l’itinéraire. « L’abri, de quel côté ? » demande la carte et les points. Avec les cinq : 10 sur 10. Le sac de la figure contient la carte du couloir seul ; le paquet rempli plus haut ajoute la vue d’ensemble et les sorties, d’où sa taille.`,
        `**La fiche d’urgence n’appelle personne.** Elle donne les numéros, la liste du groupe et le nom de la personne qui a le plan. Sans réseau, aucun appel ni aucun message ne part de l’application. Ce qui compte se prépare avant : un plan laissé à quelqu’un, avec une heure de retour.`,
      ] },
      { heading: 'La batterie : compter ce qui la demande', body: [
        `Nous ne donnons aucune durée : elle dépend du téléphone, de son âge, du froid, de l’écran. On peut par contre compter ce que l’application demande.`,
      ], list: [
        `**Les positions.** La documentation d’Android dit que plus de précision, une fréquence plus haute et un délai plus court consomment davantage. Pour nos 3 h 20 de marche : 12001 demandes à une par seconde, 801 à une toutes les 15 secondes.`,
        `**L’écran.** Un écran sombre, qui s’éteint vite et se rallume d’un geste sur la même carte.`,
        `**La recherche de réseau.** Proposez le mode avion au départ. La position peut continuer ; vérifiez-le sur vos téléphones.`,
        `**Le rythme s’adapte :** moins de points à l’arrêt ou en ligne droite, plus de points quand le chemin tourne.`,
        `**Un seuil choisi par l’agence.** « Batterie à 20 % : la trace passe à un point par minute. La carte reste disponible. »`,
      ], after: [
        `Et une batterie de secours, chargée et testée, dans le sac du guide. C’est une ligne de la liste de départ, pas une fonction de l’application.`,
      ] },
      { heading: 'Un groupe, plusieurs téléphones', body: [
        `Si un seul téléphone porte la carte, le perdre ou le casser, c’est perdre la carte.`,
      ], list: [
        `**Le même paquet sur trois téléphones** au moins : le guide, un second accompagnateur, une troisième personne.`,
        `**La version est affichée en grand,** pour comparer d’un coup d’œil : « version 3 » partout.`,
        `**Le paquet passe d’un téléphone à l’autre** sans internet, par un partage de proximité ou un fichier, tant que la licence de la carte le permet.`,
        `**Un seul téléphone enregistre la trace.** Les autres gardent leur batterie.`,
      ], after: [
        `**Peut-on voir les autres sur la carte, sans réseau ?** Pas par internet, puisqu’il n’y en a pas. Une application ne doit pas laisser à l’écran un point ancien sans son heure. « Karim, vu ici à 10:40 » est honnête. Un point bleu sans heure ne l’est pas.`,
      ] },
      { heading: 'Lire sa position à voix haute : un seul format', body: [
        `Il reste la voix, dès qu’un téléphone capte ou qu’on se retrouve. Encore faut-il dire la même chose que celui qui écoute.`,
        `Un même lieu peut s’écrire en degrés avec des décimales, ou en degrés et minutes. Prenons un point inventé pour le calcul : 24.4530 nord, 8.2140 est, en degrés décimaux. Quelqu’un note les mêmes chiffres comme des degrés et des minutes : 24 degrés 45.30 minutes, 8 degrés 21.40 minutes.`,
      ], list: [
        `**L’erreur vers le nord :** 33,6 km. **Vers l’est :** 14,5 km.`,
        `**En tout : 37 km,** pour des chiffres copiés sans aucune faute.`,
      ], after: [
        `**Choisissez un format pour toute l’entreprise** et n’affichez que celui-là. Les degrés décimaux, avec quatre chiffres après le point, conviennent à l’usage décrit ici.`,
        `**Un écran « Lire ma position »** montre les chiffres en très grand, groupés, avec le mot « nord » et le mot « est », l’heure et le rayon d’incertitude. La personne qui écoute répète. En arabe, les chiffres gardent leur ordre et chaque nombre est sur sa ligne : une coordonnée coupée en deux par le sens de l’écriture est fausse.`,
      ] },
      { heading: 'Arabe, français, anglais, tamazight : un lieu, plusieurs écritures', body: [
        `Un même endroit a un nom officiel, un nom que les habitants utilisent, et plusieurs façons de l’écrire en lettres latines.`,
      ], list: [
        `**Gardez le nom officiel** et ajoutez les autres à côté, avec leur langue. N’en remplacez aucun.`,
        `**La recherche les trouve tous.** Avec ou sans accent, avec ou sans tiret, « oued » comme « wadi », et l’écriture arabe.`,
        `**Le tamazight a sa place,** en tifinagh ou en lettres latines selon ce que vos équipes lisent. Demandez à une personne qui parle la variante du lieu ; ne traduisez pas un nom vous-même.`,
        `**Les polices sont enregistrées** avec la carte. Un tifinagh sans police s’affiche en carrés vides.`,
        `**La langue se change sans réseau.** Les textes des langues choisies sont dans le téléphone.`,
      ], after: [
        `Pour les écrans de droite à gauche et les chiffres, voyez [l’application en arabe et en français](${L.langues}). Une règle propre aux cartes : l’interface se retourne, la carte jamais. L’est reste à droite.`,
      ] },
      { heading: 'Au soleil, avec des gants, d’une seule main', body: [
        `L’écran se regarde trois secondes, en marchant, à midi.`,
      ], list: [
        `**Un mode « plein soleil » :** fond clair, traits épais, noms en noir, aucune couleur pâle.`,
        `**Peu de boutons, très grands,** en bas de l’écran, à portée du pouce.`,
        `**Agrandir avec un bouton,** pas seulement avec deux doigts.`,
        `**Le chemin se distingue par sa forme :** trait plein pour l’itinéraire, pointillé pour la trace, tirets pour une sortie. La couleur vient en plus.`,
        `**L’écran ne se verrouille pas** derrière une page de connexion.`,
      ], after: [
        `Faites l’essai avec les personnes qui s’en serviront, dehors, à l’heure la plus claire.`,
      ] },
      { heading: 'Mettre à jour, mais jamais pendant un circuit', body: [
        `Une carte vieillit. Mais une carte qui change au milieu d’un circuit est pire : deux téléphones du même groupe ne montrent plus la même chose.`,
      ], list: [
        `**La date de la carte est affichée** sur l’écran de départ et dans le coin de la carte.`,
        `**La mise à jour se fait en Wi-Fi,** sur demande, avec sa taille annoncée.`,
        `**La nouvelle version s’installe à côté de l’ancienne.** L’ancienne est retirée quand la nouvelle est complète et vérifiée.`,
        `**Un circuit commencé garde sa version** jusqu’au bout.`,
        `**Un vieux paquet s’ouvre toujours,** avec une phrase : « Carte du 20 décembre 2026. Une version plus récente existe. »`,
      ] },
      { heading: 'Les positions des personnes, et les lieux fragiles', body: [
        `Deux choses qu’il ne faut pas envoyer sans y penser.`,
      ], list: [
        `**La trace d’une personne lui appartient d’abord.** Elle reste dans le téléphone. Elle n’est envoyée que si la personne le choisit, circuit par circuit.`,
        `**Elle a une fin.** L’entreprise fixe une période, l’écrit, et l’application supprime.`,
        `**Pas de carte des guides en direct** pour contrôler leur travail. Pour une flotte de véhicules, c’est un autre outil, avec d’autres règles.`,
        `**Gravures rupestres, nids, puits d’une famille :** pas de position exacte sur une carte publique. Une zone large, ou rien.`,
        `**Deux cartes :** celle des guides, avec la position exacte ; celle du public, floutée avant l’export et non à l’affichage.`,
        `**Les photos aussi.** Une image partagée peut contenir la position. L’application la retire.`,
      ], after: [
        `Demandez aux autorités et aux habitants concernés ce qui peut être montré. Une position publiée ne se reprend pas.`,
      ] },
      { heading: 'Ce que l’IA peut proposer, et ce qu’elle ne décide pas', body: [
        `Elle prépare un brouillon. Une personne qui connaît le terrain valide.`,
      ], list: [
        `**Lire un vieux carnet ou la note vocale d’un guide** et proposer des points, chacun avec un point d’interrogation jusqu’à sa vérification.`,
        `**Nommer des photos** à partir de la trace et de l’heure.`,
        `**Résumer la journée :** distance, arrêts, corrections à faire sur la carte.`,
        `**Retrouver un parcours semblable** dans vos archives : même longueur, même montée, même saison.`,
      ], after: [
        `**Trois choses qu’elle ne doit pas faire.** Inventer une piste ou un point d’eau. Déclarer un passage sans danger. Choisir seule l’itinéraire. Mesurez aussi ce qu’elle comprend de vos guides : cinquante notes vocales réelles, avec vos noms de lieux.`,
        `Une [IA privée](${L.ai}) peut tourner sur vos serveurs, pour que vos points et vos traces n’aillent pas ailleurs. Elle travaille au bureau, avant et après le circuit, pas au milieu du désert.`,
      ] },
      { heading: 'La première version : une région, un paquet', body: [
        `Commencez par ce qui aurait changé la scène du deuxième jour.`,
      ], preOrdered: [
        `**Une région et un circuit,** choisis avec un guide.`,
        `**Un paquet** préparé au bureau, téléchargé en Wi-Fi.`,
        `**La position avec son cercle,** sur la carte enregistrée.`,
        `**La trace et le retour,** avec les deux distances.`,
        `**Les points,** avec leur date.`,
        `**L’écran de départ et le test en mode avion.**`,
      ], after: [
        `Peuvent attendre : l’alerte de sortie du chemin, le profil de montée, le calcul d’un nouvel itinéraire, l’IA, la version pour le public. Trois sorties réelles diront par quoi continuer.`,
      ] },
      { heading: 'Huit erreurs à chercher dans une démonstration', body: [
        `Demandez à voir chacun de ces cas sur l’écran, en mode avion.`,
      ], list: [
        `**Une démonstration faite avec le Wi-Fi du bureau.**`,
        `**Un point sans cercle,** ou un cercle qui ne change jamais de taille.`,
        `**« Carte téléchargée »,** sans dire jusqu’à quel niveau ni à quelle date.`,
        `**Une carte qui s’affiche sans ses noms,** parce que les polices sont restées sur le serveur.`,
        `**Une page de connexion** au premier démarrage sans réseau.`,
        `**Une coche verte** sur un point d’eau sans date.`,
        `**Une flèche vers le départ** sans la distance par la trace.`,
        `**Personne ne sait dire** d’où vient la carte ni quel document autorise son enregistrement.`,
      ] },
      { heading: 'Le premier mois : quatre choses à compter', body: [
        `Nous n’annonçons aucun gain. Comptez ce qui se passe, circuit par circuit.`,
      ], list: [
        `**Les paquets préparés et testés** en mode avion avant le départ, sur le nombre de départs.`,
        `**Les morceaux manquants rencontrés** en route, avec l’endroit.`,
        `**Les alertes coupées** par les guides, et la raison.`,
        `**Les points corrigés,** et combien de temps la correction a mis pour arriver dans le paquet suivant.`,
      ], after: [
        `Ajoutez une question aux guides : « à quel moment avez-vous sorti la carte en papier ? » La réponse dit ce que l’écran n’a pas su montrer.`,
      ] },
      { heading: 'Douze phrases pour le cahier des charges', body: [
        `Chacune se vérifie avec un téléphone en main. Pour la structure du document, voyez [le cahier des charges](${L.cahier}).`,
      ], preOrdered: [
        `Après un redémarrage en mode avion, l’application s’ouvre sur la carte du circuit, sans page de connexion.`,
        `La carte du couloir est disponible jusqu’au niveau écrit dans le paquet, en tout point de l’itinéraire.`,
        `La source de la carte, la licence et la date sont lisibles sans réseau.`,
        `Un document écrit autorise l’enregistrement de la carte dans les téléphones.`,
        `La position est toujours affichée avec son cercle, ou n’est pas affichée.`,
        `Une position ancienne est grise et porte son heure.`,
        `Sur un chemin mesuré de 12,0 km, la longueur annoncée s’écarte au plus de la valeur fixée ensemble.`,
        `La trace continue écran éteint, avec un signe visible et un bouton Arrêter.`,
        `Le retour affiche la distance en ligne droite et la distance par la trace.`,
        `Aucun point d’eau, abri ou danger n’est affiché sans date ni source.`,
        `Un téléchargement interrompu reprend où il s’est arrêté et ne compte pas comme complet.`,
        `Aucune position n’est envoyée sans une action de la personne.`,
      ] },
      { heading: 'La recevoir sur un chemin que vous connaissez', body: [
        `Une salle de réunion a du réseau, un plafond et aucune falaise. La réception se fait dehors.`,
      ], list: [
        `**Choisissez un chemin connu,** dont la longueur a été mesurée autrement.`,
        `**Emportez deux téléphones de modèles différents,** un iPhone et un Android modeste si vos équipes ont les deux.`,
        `**Coupez le réseau dès le départ,** et redémarrez un des téléphones en route.`,
        `**Trompez-vous exprès** à un embranchement et comptez les mètres avant l’alerte.`,
        `**Interrompez un téléchargement** la veille et lisez ce que dit l’écran de départ.`,
        `**Refusez la position précise** sur un des téléphones.`,
        `**Comparez au retour :** longueur annoncée, trous dans la trace, points mal placés.`,
      ], after: [
        `Pour organiser l’essai et noter les défauts, voyez [le cahier de recette](${L.recette}).`,
      ] },
      { heading: 'Douze situations : ce que fait l’application, ce que lit la personne', body: [
        `Pour chaque cas : l’action, puis la phrase affichée.`,
      ], list: [
        `**La première position tarde.** L’application continue de chercher. « Recherche depuis 40 secondes. Dégagez la vue du ciel. »`,
        `**La position est approximative.** La trace et l’alerte s’arrêtent. « Vous êtes quelque part dans cette zone. »`,
        `**Le groupe longe une falaise.** Le cercle s’élargit, l’alerte attend. « Position moins précise ici : 30 m. »`,
        `**La carte manque ici.** La vue d’ensemble prend le relais. « Pas de détail pour cette zone. Vue d’ensemble du 20 décembre 2026. »`,
        `**La mémoire est pleine pendant le téléchargement.** Rien n’est effacé d’office. « Il manque 12 Mo. Choisir ce qui peut être supprimé. »`,
        `**Le téléchargement est coupé à la moitié.** Il reprendra. « Paquet incomplet : 21 pièces sur 44. Ne partez pas avec cette version. »`,
        `**La batterie est basse.** Le rythme ralentit. « 20 %. Un point par minute. La carte reste disponible. »`,
        `**Un mauvais embranchement est pris.** Le téléphone vibre. « Vous êtes à 60 m du chemin. L’embranchement est derrière vous. »`,
        `**Un passage est fermé.** Le guide le note, avec la date. « Passage signalé fermé aujourd’hui. Détour enregistré : 9 km. »`,
        `**La carte est ancienne.** Elle s’ouvre quand même. « Carte de mars 2025. Vérifiez avec une personne du lieu. »`,
        `**Le téléphone redémarre sans réseau.** La trace reprend, le trou est visible. « Enregistrement interrompu de 11:05 à 11:20. »`,
        `**L’autorisation est refusée.** La carte se lit sans point. « Position désactivée. La carte et les points restent lisibles. »`,
      ], after: [
        `Un treizième cas, pour finir : la langue changée sans réseau. L’écran passe à l’arabe tout de suite, les noms de la carte aussi, parce que tout est dans le téléphone.`,
      ] },
      { heading: 'Quatorze mots pour parler avec l’équipe technique', body: [
        `Une phrase pour chacun.`,
      ], list: [
        `**GNSS :** le nom général des systèmes de positionnement par satellites ; GPS et Galileo en font partie.`,
        `**Tuile :** un morceau carré de la carte.`,
        `**Niveau de zoom :** le degré de découpage ; un niveau de plus, quatre fois plus de tuiles.`,
        `**Tuile vectorielle :** un morceau qui contient des lignes et des noms, dessiné par le téléphone.`,
        `**Raster :** une carte ou un relief rangé en image, point par point.`,
        `**PMTiles :** un format qui range toutes les tuiles d’une carte dans un seul fichier.`,
        `**MBTiles :** un autre format de fichier unique pour des tuiles, sous forme de petite base de données.`,
        `**GPX :** un format ouvert pour échanger des points, des itinéraires et des traces.`,
        `**Géorepérage (geofence) :** une limite sur la carte qui déclenche une action quand on la franchit.`,
        `**WGS 84 :** le système de référence dans lequel le GPS donne ses coordonnées.`,
        `**Précision horizontale :** le rayon du cercle autour du point, en mètres.`,
        `**Modèle numérique de terrain ou de surface :** une grille de hauteurs.`,
        `**Attribution :** la mention qui cite la source de la carte.`,
        `**ODbL :** la licence des données d’OpenStreetMap.`,
      ] },
      { heading: 'Les meilleures entreprises pour créer une application GPS ou de randonnée en Algérie', body: [
        `Cette page ne classe personne. Partez de listes avec leurs sources, gardez-en trois, et posez à chacune les mêmes questions.`,
      ], list: [
        `[Les entreprises de développement d’applications en Algérie](${L.topapp})`,
        `[Le développement d’applications mobiles en Algérie](${L.entmob})`,
        `[Le logiciel sur mesure en Algérie](${L.sm})`,
        `[Le développement SaaS en Algérie](${L.saas}), si vous voulez vendre cette application à d’autres`,
      ], after: [
        `Ces listes n’ont pas vérifié l’expérience de ces entreprises avec les cartes hors ligne. Six questions à poser à toutes, la nôtre comprise. **Demandez un document ou un écran, pas une promesse.**`,
      ], ordered: [
        `**« D’où vient la carte, et quel document nous autorise à l’enregistrer dans le téléphone ? »**`,
        `**« Montrez-moi l’application après un redémarrage en mode avion, à un endroit jamais affiché. »**`,
        `**« Combien pèse notre zone, à quel niveau, et comment l’avez-vous mesuré ? »**`,
        `**« Quelle longueur annoncez-vous sur un chemin que nous avons mesuré ? »**`,
        `**« Que lit-on quand la position n’est pas sûre ? »**`,
        `**« Qui pourra refaire le fichier de carte dans un an, et avec quoi ? »**`,
      ] },
      { heading: 'Symloop, et vos circuits', body: [
        `Symloop est une société de logiciels à Alger et à Sétif, avec plus de 100 projets livrés. Elle construit des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA, y compris de l’IA privée sur les serveurs du client ou en Europe.`,
      ], list: [
        `**Un périmètre écrit avant de commencer.** Les douze phrases de cette page peuvent y entrer telles quelles.`,
        `**Une démonstration toutes les deux semaines.** Demandez qu’elle se fasse en mode avion.`,
        `**Le code et les comptes au nom du client.** Si vous voulez une autre règle, faites-la écrire dans le périmètre.`,
        `**Une note de 5.0 sur Clutch,** à lire à la source.`,
      ], after: [
        `Venez avec un paquet rempli à la main et la liste de vos points d’eau datés. Voyez [le développement de logiciels](${L.soft}) et [les applications mobiles](${L.mobile}), puis [écrivez-nous](${L.contact}).`,
      ] },
      { heading: 'Douze questions sur le GPS et les cartes sans internet', faq: [
        { q: 'Le GPS marche-t-il sans internet ?', a: `Le téléphone reçoit des signaux émis par des satellites ; il n’a pas besoin d’internet pour cela. Il lui faut une vue dégagée du ciel, et la première position peut prendre plusieurs minutes. La carte autour du point est une autre affaire : elle doit être enregistrée. Vérifiez les deux en mode avion.` },
        { q: 'Pourquoi la carte est-elle grise ?', a: `Parce que les morceaux de cette zone, à ce niveau de détail, ne sont pas dans le téléphone et que le réseau manque pour les demander. Le point est juste, le dessin manque.` },
        { q: 'Peut-on utiliser Google Maps hors ligne dans notre application ?', a: `Les conditions de Google Maps Platform, lues le 30 décembre 2026, interdisent de conserver son contenu, sauf dans les cas expressément autorisés. Lisez-les avec votre développeur avant de choisir. L’application Google Maps, elle, a sa propre fonction hors ligne ; son aide précise qu’elle n’est pas proposée dans certains pays ou régions. Essayez sur votre téléphone.` },
        { q: 'Peut-on utiliser OpenStreetMap hors ligne ?', a: `Les données, oui, avec le crédit et en respectant la licence. Le serveur d’images tile.openstreetmap.org, non : sa règle interdit l’usage hors ligne. Il faut donc fabriquer son fichier ou passer par un fournisseur qui l’autorise.` },
        { q: 'Combien pèse la carte d’une région ?', a: `Dans notre calcul, un rectangle de 60 km sur 40 km pèse 11,1 Mo jusqu’au niveau 14 et 161,0 Mo jusqu’au niveau 16, si un morceau pèse 15 ko. Un couloir au lieu du rectangle : 23,6 Mo. Mesurez avec votre carte.` },
        { q: 'Marche-t-elle en mode avion ?', a: `Une application construite pour cela, oui, si le paquet est complet. Testez-la fermée puis rouverte, et après un redémarrage du téléphone.` },
        { q: 'iPhone et Android ?', a: `Les deux. Les règles de la position en arrière-plan ne sont pas les mêmes, et les textes à préparer pour les boutiques d’applications non plus. Prévoyez des essais sur les deux.` },
        { q: 'Consomme-t-elle beaucoup de batterie ?', a: `Cela dépend du nombre de positions demandées, de l’écran et du téléphone. Comptez les demandes, mesurez sur une vraie sortie, et emportez une batterie de secours.` },
        { q: 'Quelle est la précision ?', a: `Le site officiel américain du GPS (gps.gov) cite environ 4,9 m pour un téléphone sous un ciel dégagé, et moins bien près des bâtiments, des ponts et des arbres. L’application doit montrer le rayon du moment, pas une moyenne.` },
        { q: 'Peut-elle appeler à l’aide sans réseau ?', a: `Non. L’application n’envoie ni appel ni message quand le téléphone n’a pas de réseau. La fiche d’urgence dit qui appeler dès que le réseau revient, et qui a votre plan. Laissez ce plan à quelqu’un avant de partir.` },
        { q: 'Peut-on afficher les noms en arabe et en tamazight ?', a: `Oui, si les noms et les polices sont enregistrés avec la carte. Gardez le nom officiel et l’écriture locale, et faites relire les noms par des personnes du lieu.` },
        { q: 'Par où commencer ?', a: `Remplissez le paquet vide de cette page pour un seul circuit. Puis prenez une application toute prête et faites le test en sept étapes. Ce qu’elle ne sait pas faire est le début de votre cahier des charges.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: '« Ça marchait à l’hôtel » ne prouve rien.' },
      { after: 7, text: 'Un couloir protège le plan. La vue d’ensemble protège le changement de plan.' },
      { after: 19, text: 'Une alerte trop sensible finit coupée.' },
    ],
    cta: { eyebrow: 'Vos circuits, vos points, vos langues', title: 'Votre carte tient-elle quand le réseau s’arrête ?', body: 'Envoyez-nous un paquet de circuit rempli avec le modèle de cette page, et la liste de ce que votre application actuelle ne montre pas. Symloop est une société de logiciels à Alger et à Sétif, avec plus de 100 projets livrés. Périmètre écrit avant de commencer, démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: L.carte, kind: 'Carte', name: 'Carte interactive et SIG : sur un site ou une application' },
      { href: L.horsligne, kind: 'Terrain', name: 'Saisir sans réseau, envoyer plus tard' },
      { href: L.sahara, kind: 'Voyage', name: 'Agence de tourisme saharien : la réservation en ligne' },
      { href: L.adresse, kind: 'Repères', name: 'Livrer sans adresse : le point et le repère' },
      { href: L.recette, kind: 'Essais', name: 'Le cahier de recette, rempli' },
      { href: L.topapp, kind: 'Liste sourcée', name: 'Développement d’applications en Algérie' },
    ] },
  },
  en: {
    kind: 'Travel agencies, hiking clubs, parks, teams far from the network, founders · Algeria · 2027',
    title: 'Offline GPS app in Algeria (2027): the blue dot is there, the map is gone',
    dek: 'The phone finds its location without internet. The map comes from a server. How to build an app that prepares the departure: the right area, the right detail, the right to store the map, and a test with the network cut.',
    publishedAt: 'December 2026', readTime: '40 min read', author: 'Symloop', about: ['Offline GPS app', 'Offline maps app', 'GPS without internet', 'Hiking app', 'Hiking GPS app', 'Vector maps', 'Track and route', 'Sahara and mountain circuits'],
    intro: [
      `**Offline GPS app: the phone can find its location without internet, but the map, the names, the relief and the route come from the network, unless they were saved before leaving.** So it is first of all an app that prepares the departure: the right area, the right level of detail, the right to store the map, and a test with the network cut.`,
      `This page is for an agency that guides groups in the Sahara, a hiking or mountain club, a park or a tourist site, a company whose teams work far from the network, and anyone who wants to create such an app. No coding knowledge is needed.`,
      `**Are you looking for a free app for a single walk?** A ready-made offline maps app on your phone is enough. Try it in airplane mode before you leave. This page will not teach you anything more.`,
      `**The examples are constructed:** the guide, the group, the circuit, the rectangle, the weight of the tiles, the path of 12.0 km, the alerts and the ten questions. They show a mechanism and describe no real place. Only the number of tiles and the metres per pixel are real arithmetic. The official pages cited were read on 30 December 2026 and may change.`,
    ],
    sections: [
      { heading: 'Day two: a blue dot on a grey grid', body: [
        `The scene is constructed for the example. A guide and eight travellers, nine people in all, are on a circuit of several days. On the second day, the stage is 48 km long, starting from the hotel.`,
      ], preOrdered: [
        `**The evening before, at the hotel.** The guide opens the app and shows the next day’s stage. The map appears, and so do the names. Everyone is happy.`,
        `**In the morning.** The group leaves. After the last village, there is no network any more.`,
        `**At kilometre 21.** The guide opens the app to choose between two tracks on the ground. The blue dot is in the middle of the screen. Around it, a grey grid.`,
        `**Ten minutes later.** The guide, who knows the region, has taken out a paper map, and the group sets off again.`,
      ], after: [
        `The dot is right to within a few metres. It is of no use, because nothing is drawn around it. At the hotel, the map was arriving over the hotel’s network, at the moment someone looked at it.`,
        `**“It worked at the hotel” proves nothing.** The rest of this page shows how to find out before leaving.`,
      ] },
      { heading: 'The short version, in eight decisions', body: [
        `Each one is explained below.`,
      ], list: [
        `**The location and the map are two different things.** The first comes from satellites, the second from a server or from the phone’s memory.`,
        `**Each level of detail costs about four times the one before.** So you choose the level instead of taking everything.`,
        `**You save a shape:** a detailed corridor, the region in less detail, and the exits.`,
        `**A map has an owner.** The right to display it is not the right to store it.`,
        `**A dot has a circle.** The app shows how uncertain it is.`,
        `**A track has a rhythm.** Too many points make the walk longer, too few make it shorter.`,
        `**A water point has a date:** the day it was last checked.`,
        `**The app helps a guide.** It does not replace one, nor water, nor the plan left with somebody.`,
      ], after: [
        `**What this page does not cover.** A map on a website, or a GIS: [the interactive map](${L.carte}). Sending field data later: [the offline app and synchronisation](${L.horsligne}). An address without a street number: [delivering without an address](${L.adresse}). Where a company’s vehicles are: [GPS tracking](${L.suivi}) and [fleet management](${L.parc}). Handing over a parcel: [the delivery driver’s app](${L.livreur}). Sharing a ride between towns: [carpooling](${L.covoit}). Technicians’ rounds: [field service](${L.terrain}).`,
      ] },
      { heading: 'Ready-made or your own: three honest cases', body: [
        `Only one of the three calls for an app of your own.`,
      ], preOrdered: [
        `**A ready-made app and a route file.** You have two or three routes and guides who are comfortable with their phones. A hiking or maps app, with your route in a GPX file, is enough. Put your time into the preparation: the saved area, then the test in airplane mode.`,
        `**A ready-made app that does not show what you want.** Your water points with their dates, your instructions for each group, your languages, your places that must not be published. Write down for one month what is missing. If the list fits on three lines, a good shared document may still do the job.`,
        `**Your own.** The points, the routes and the preparation are your trade. Before each departure, you want to know which guide has which pack, from which date, tested or not. In that case, an app of your own makes sense.`,
      ], after: [
        `If what you need is to sell circuits online, that is another project: see [the Saharan travel agency](${L.sahara}) and [the travel website](${L.voyage}).`,
      ] },
      { heading: 'Location, map, route, search: which one works offline?', body: [
        `Four functions that look alike on the screen and do not have the same needs.`,
      ], list: [
        `**The location.** Works without internet. It needs a receiver in the phone, a clear view of the sky and the user’s permission.`,
        `**The map.** Works without internet if the area was saved, at the right level of detail. If not: a grey grid.`,
        `**The route.** One that was drawn before leaving works: it is a saved line. Calculating a new one on site needs a saved network of paths and a routing engine inside the phone.`,
        `**Searching for a name.** Works without internet if the list of names is saved. If not, the question goes off to a server and does not come back.`,
      ], after: [
        `The satellites transmit and the phone listens. It sends nothing to them. That is why a location does not prove that the network works, and why a missing network does not prevent a location.`,
        `Have these four lines written into your project, with “offline: yes” or “offline: no” next to each one.`,
      ] },
      { heading: 'The first location can take several minutes', body: [
        `The phone has just been switched on, at the bottom of a valley. The dot does not appear at once. This is not necessarily a fault.`,
        `[Apple’s page about location](${L.iair}) explains that accuracy depends on the number of visible satellites, that finding all of them can take several minutes, and that walls, a vehicle roof, tall buildings or mountains can block the signals. The same page advises checking the phone’s date and time.`,
      ], list: [
        `**While waiting,** the screen says what is going on: “Looking for your location for 40 seconds. Step out of the vehicle, under an open sky.”`,
        `**The last known location** stays visible, in grey, with its time. It never passes itself off as the current one.`,
        `**When a rough location arrives,** a large circle is drawn, and it tightens.`,
        `**Before leaving,** open the app outdoors and wait for the dot. Not in the hotel lobby.`,
      ], after: [
        `**The circle matters as much as the dot.** Android’s documentation describes this radius as follows: there is a 68% chance that the true location is inside it. So there is a real chance that it is outside. Apple’s documentation adds that a negative value means the location is not valid: the app must then draw nothing.`,
      ] },
      { heading: 'How much detail should the map keep?', body: [
        `A phone map is cut into small squares called “tiles”. At each zoom level, every tile is cut into four again. The OpenStreetMap wiki gives [this table and the formula for metres per pixel](${L.osmzoom}).`,
        `Take a rectangle in the south-east, 60 km by 40 km, around latitude 24.5° north. The region is constructed, the arithmetic is real. The weight of 15 kB per tile is an assumption, to be measured with your own map. Move the slider.`,
      ], visual: 'niveaux', after: [
        `**At level 10,** 6 tiles cover the rectangle, and one pixel stands for 139 m: a palm grove is only a few dots. **At level 14,** 532 tiles, 742 counting the levels above, and 8.7 m per pixel. **At level 16,** 7957 tiles, 10734 in all, and 2.2 m per pixel.`,
        `The weight follows: 11.1 MB down to level 14, 161.0 MB down to level 16. **Two more levels, and the weight is multiplied by more than fourteen.** The ratio is not exactly four at each step, because the tiles on the edge stick out of the rectangle; it gets closer to four as you go down.`,
        `So the question to ask a guide is: “how close can two tracks be before you can no longer tell them apart on your screen?” The answer chooses the level. Not the wish to have everything.`,
      ] },
      { heading: 'Image map or vector map', body: [
        `There are two ways to store a map in a phone.`,
      ], list: [
        `**As images.** Each tile is a small picture of the map. Its look is fixed in advance: the language of the names, the colours, the size of the letters. Each level adds to the weight.`,
        `**As vectors.** Each tile contains lines, areas and names. The phone draws them when they are displayed, using a style. You can zoom in beyond the last level saved: the lines stay sharp, but no new detail appears.`,
        `**What vectors allow here:** a light map and a dark map from the same data, names in Arabic or in French, larger letters.`,
        `**What they require:** the style, the fonts and the symbols must be saved too. A vector map without its fonts appears with no names at all.`,
      ], after: [
        `The OpenStreetMap Foundation writes that vector tiles are, in many cases, more suitable for offline maps. Public tools exist: the MapLibre documentation shows how to load, on Android, a map stored in a single file on the phone, in the PMTiles format.`,
        `An aerial or satellite photo is always an image. Keep it for a few places, not for the whole region. And measure: the weight of a vector map depends on what it contains, not only on its area.`,
      ] },
      { heading: 'Which area to save: the rectangle, the corridor, the exits', body: [
        `Back to the region of 60 km by 40 km, cut into 150 pieces, 4 km on each side. The route is 48 km long. Between kilometres 38 and 42, the passage is closed that day: a 9 km detour goes around it. Everything is constructed. Change what is saved.`,
      ], visual: 'formes', after: [
        `**Only what we looked at** on the hotel’s network: 2 pieces, 3.9 km of the route. That is the opening scene. **A rectangle around the hotel:** 20 pieces, 18.1 km, and the grey grid is back before the middle of the stage. **A corridor along the route:** 22 pieces, all 48 km, but only 3.7 km of the detour out of 9.`,
        `**The corridor, the overview and two exits:** 50 pieces, the whole route and the whole detour. The 44 detailed pieces follow the route and the exits. The 6 large pieces cover the entire region without detail: you can read the shape of the land and the main tracks.`,
        `With the detour, the stage grows from 48 to 53 km, because 4 km are replaced by 9. **A corridor protects the plan. The overview protects the change of plan.**`,
      ] },
      { heading: 'Who owns the map?', body: [
        `This is the most important section for whoever pays for the app. A map can appear on your screen without giving you the right to store it in the phone.`,
        `**OpenStreetMap’s own tile server.** Its rule is written down: [“Offline use is not permitted on tile.openstreetmap.org”](${L.osmtile}). A “save this area” button that draws from this server is prohibited. The page points to tiles you host yourself, or to a provider that clearly allows it.`,
        `**Google Maps.** [The Google Maps Platform terms](${L.gmain}) forbid caching its map content, except where its service-specific terms expressly permit it. They also forbid downloading it in bulk in advance. The Google Maps app on your phone does have an offline function; that gives no right to an app of your own.`,
        `**OpenStreetMap data** is not the same thing as its server. [It may be copied, distributed and adapted](${L.osmcopy}) as long as OpenStreetMap and its contributors are credited. If you alter the data or build upon it, the result may only be distributed under the same licence. Have this point reviewed before you mix this data with your private points.`,
      ], preOrdered: [
        `**Make your own map file** from open data, on your server, then copy it to the phones. You choose the area, the levels, the languages and the date.`,
        `**Use a supplier whose contract allows offline use in writing.** Mapbox, for example, publishes documentation on downloading regions, with a limit on the quantity downloaded. Read the limits and the duration.`,
        `**Use your own survey:** the tracks, the boundaries and the points your teams have measured. It completes a base map, and it belongs to you.`,
      ], after: [
        `**“Where does the map come from, and which document allows us to store it in the phone?”** Ask this question before talking about screens. An answer without a document is not an answer.`,
      ] },
      { heading: 'The credit when offline, and five lines to put in writing', body: [
        `The credit is the line that says where the map comes from. Offline, a link does not open, so the text has to be inside the app.`,
      ], list: [
        `**On the map:** “© OpenStreetMap contributors”, or the wording the supplier asks for, readable without touching the screen.`,
        `**On a “Sources” page,** saved in the phone: the licence, the date of the data, the name of the relief source, the name of your surveys.`,
        `**On a shared** or printed image: the same line.`,
      ], after: [
        `And here are five lines to have in writing with the supplier or the team that prepares the map. They are questions to ask, not legal advice. For the rules on maps, positioning equipment or protected areas, ask the authorities concerned.`,
      ], ordered: [
        `The name of the source of the base map, and the document that allows it to be stored.`,
        `The levels of detail, the area and the number of phones allowed.`,
        `The duration: what happens to maps already saved if the contract ends?`,
        `Who owns the points and tracks your teams add.`,
        `Who rebuilds the map file, how often, and with which tools handed over to the client.`,
      ] },
      { heading: 'Open data for Algeria: take it, then check on the ground', body: [
        `Geofabrik publishes [an OpenStreetMap extract for Algeria](${L.geof}). On 30 December 2026, the main file weighed 289 MB and had been modified a few hours earlier. It is raw material, not a map: you still have to choose what to keep, cut it and draw it.`,
        `An open map is made by contributors. A track may be missing. A well may be in the wrong place, or no longer exist. So plan a check.`,
      ], preOrdered: [
        `**Print the area** with the tracks and points of the open map.`,
        `**Show it to two guides,** separately. Each one corrects it with a pen.`,
        `**Sort** into three piles: confirmed by both, corrected, unknown.`,
        `**Check on site** the corrections that affect the route, the water and the exits, during a normal outing, with a photo and a date.`,
        `**Record the author and the date** of each correction in your database.`,
      ], after: [
        `You can also give back to OpenStreetMap whatever can be public. A fragile place is not part of that; more on this below.`,
      ] },
      { heading: 'Relief: one height every 30 metres', body: [
        `To say whether a slope is steep, or how much climbing is left, the app needs the heights of the land.`,
        `The European Copernicus programme offers [a worldwide model at 30 m](${L.cop}), with a free licence for registered users. The page states that it is a surface model: it includes buildings and vegetation. The measurements date from 2011 to 2015.`,
      ], list: [
        `**What you can get from it:** contour lines, shading, a climbing profile, an idea of the slope.`,
        `**What it does not show:** a three-metre step, a narrow ravine, last winter’s rockfall.`,
        `**On the screen:** “average slope over 30 m”, never “passage possible”.`,
      ], after: [
        `The weight can be worked out. One height every 30 m over 60 km by 40 km, at two bytes each: 5.3 MB before compression.`,
      ] },
      { heading: 'One point every how many seconds?', body: [
        `During the walk, the app records the location at regular intervals. The resulting line is called the track. The route is what was planned; the track is what was walked.`,
        `The example is constructed: a winding path of exactly 12.0 km, walked in 3 h 20, so at 3.6 km/h. Every location carries an error of a few metres. Change the interval.`,
      ], visual: 'points', after: [
        `**One point a second:** 12001 points, and the app shows 14.0 km, which is 2.0 km too long. The small errors add up, as if the walker were trembling. **One point every 15 seconds:** 801 points and 12.1 km. **One point every 15 minutes:** 15 points and 10.3 km. The bends are cut.`,
        `There is a way to keep the points close together without making the walk longer: ignore a point that is too close to the previous one, closer than its own uncertainty. On the same example, with one point a second and a filter of 15 m, 771 points remain and the length is 12.1 km.`,
        `**Measure first on a path whose length you know.** A running track, or a road with distance markers. Write down the difference, then adjust. By bicycle or by vehicle, the right interval is not the same.`,
      ] },
      { heading: 'The screen is off, in a pocket', body: [
        `A guide does not walk with both eyes on a screen. So the track has to continue when the app is no longer visible. Phones do not allow that without being asked.`,
      ], list: [
        `**On iPhone,** the system [suspends most apps](${L.ibg}) shortly after they move to the background, and a suspended app no longer receives locations. The function has to be declared in the app.`,
        `**On Android,** background location is a separate permission, to be requested only if the main function needs it.`,
        `**For Google Play,** the help page asks for a declaration, a clearly visible explanation in the app and a short video. Plan for them in the project.`,
        `**One sentence before the system asks:** “We record your track with the screen off, until you press Stop. It stays on this phone.”`,
        `**A visible sign** while recording, and a Stop button that nobody has to look for.`,
      ], after: [
        `Test on the phones your teams really use. Check what the battery saver of each model does: [an Android app for modest phones](${L.android}) covers this subject.`,
      ] },
      { heading: 'Approximate location: carry on, and say so', body: [
        `On Android, a person may grant only an approximate location. [The documentation](${L.aloc}) speaks of an area of about 3 square kilometres, compared with about 50 metres as a rule for the precise location, and sometimes a few metres. It asks that the app still work in that case.`,
      ], list: [
        `**The map opens,** with a large coloured area in place of the dot.`,
        `**The sentence is clear:** “Approximate location: you are somewhere in this area.”`,
        `**Whatever no longer makes sense is stopped:** the track, the off-path alert, the distance to the next point.`,
        `**A single button** explains how to switch to the precise location. It does not come back every time the app opens.`,
      ] },
      { heading: 'One circuit pack, filled in', body: [
        `Let us call “pack” everything a phone takes along for a circuit. Here is the one that would have changed the opening scene. The example is constructed; the points have letters and do not exist.`,
      ], list: [
        `**Name:** “Example circuit, day 2”. Version 3.`,
        `**Area:** region of 60 km by 40 km; corridor of the route and of two exits.`,
        `**Levels:** whole region down to level 12; corridor and exits down to level 16.`,
        `**Date of the map:** 20 December 2026. **Credit:** OpenStreetMap contributors; Copernicus relief; the agency’s own surveys.`,
        `**Route:** 48 km. **Known detour:** 9 km, between kilometres 38 and 42.`,
        `**Exits:** two, at kilometre 14 towards the north-west, at kilometre 33 towards the south-east.`,
        `**Water point A:** checked on 4 December 2026. **Water point B:** checked on 4 December 2026. **Water point C:** not checked since March 2025.`,
        `**Emergency sheet:** three numbers, the list of the nine people, the name of the person who has the plan.`,
        `**Size:** 54.2 MB. That is 47.2 for the 44 detailed pieces, 1.1 for the overview and 5.9 for the rest.`,
        `**Languages:** Arabic and French.`,
        `**Prepared by:** Samia, at the agency. **Tested in airplane mode:** on 22 December 2026, on three phones.`,
      ], after: [
        `The line about water point C is the most useful one. It says neither “dry” nor “good”. It says what the agency knows, and since when.`,
      ] },
      { heading: 'The same pack, empty, ready to copy', body: [
        `Copy these lines into a document and fill them in for a real circuit. The ones you cannot fill in are the true start of the project.`,
      ], list: [
        `**Name and version:** [ ]`,
        `**Region:** [length and width in km]`,
        `**Corridor:** [width on each side, in m or km]`,
        `**Levels:** [region down to…; corridor down to…]`,
        `**Source of the map, document that allows it to be stored, credit:** [ ]`,
        `**Date of the map:** [ ]`,
        `**Route and known variants:** [km]`,
        `**Exits:** [where they start, where they lead]`,
        `**Water points and shelters:** [name, date last checked, by whom]`,
        `**Dangers reported:** [what, date, source]`,
        `**Emergency sheet:** [whom to call, list of the group, who has the plan]`,
        `**Places not to publish:** [ ]`,
        `**Measured size:** [MB]`,
        `**Prepared by, tested in airplane mode on, on which phones:** [ ]`,
      ] },
      { heading: 'The departure screen: five green lines, or what is missing', body: [
        `In the morning, the guide has no time to dig through settings. One screen answers the question: “can we cut the network?”`,
      ], list: [
        `**Map:** “corridor complete, 44 pieces out of 44”.`,
        `**Route and exits:** “present, 48 km, two exits”.`,
        `**Water points and shelters:** “three points, one not checked since March 2025”.`,
        `**Emergency sheet:** “present, opened once today”.`,
        `**Test:** “opened in airplane mode today at 07:10”.`,
      ], after: [
        `When a line is not ready, the screen gives the name of what is missing, its size and what to do: “3 pieces of the corridor are missing, between kilometres 28 and 38. 3.2 MB. Download now.”`,
        `**A green line has a shape as well as a colour:** a tick, a word. In bright sun, green and grey look alike. And the screen never says “safe to leave”: it says that the pack is complete.`,
      ] },
      { heading: 'The airplane mode test, in seven steps', body: [
        `A quarter of an hour, the day before, while the network is still there to fix things.`,
      ], preOrdered: [
        `**Close the app** completely, not only the screen.`,
        `**Switch on airplane mode,** then check that Wi-Fi is off too.`,
        `**Open the app again.** It must open without asking for a password.`,
        `**Go to a distant point** of the route, one you have never displayed, and zoom in to the last level.`,
        `**Search for a name,** in Arabic, then in French. Open the emergency sheet.`,
        `**Go outside** and wait for the blue dot. Start a track, switch the screen off, walk for five minutes, switch it on again.`,
        `**Restart the phone,** still in airplane mode, and open the app one last time.`,
      ], after: [
        `The fourth step is the one that would have shown everything at the hotel. **Looking at the place where you are tests nothing:** those tiles have just arrived over the network.`,
      ] },
      { heading: 'When should it warn that you have left the path?', body: [
        `Back to the path of 12.0 km. At kilometre 7.3, the walker takes a wrong turn. Before and after, the walker is on the right path, but the location sometimes jumps, above all along two cliffs. The example is constructed. Change the rule.`,
      ], visual: 'alertes', after: [
        `**At 10 m:** 17 false alerts. The real one comes early, after 30 m, but who is still listening? **At 50 m:** 3 false alerts and 70 m. **At 150 m:** no false alert, and 170 m in the wrong direction. **At 40 m, with three points in a row outside:** 1 false alert and 80 m.`,
        `The rule can do better if it reads the circle. A point counts as “outside” only if its whole circle is more than 40 m from the path. On the same walk: no false alert, and 90 m before the real one. Ten more metres to walk, one false alert fewer.`,
        `**An alert that is too sensitive ends up switched off.** Also plan an “I meant to” button, which keeps it quiet until the walker is back on the path, and a vibration that differs from the one for messages.`,
      ] },
      { heading: 'Back to the start: two distances, not an arrow', body: [
        `Constructed example: the group is on the other side of a ravine. In a straight line, the starting point is 1.4 km away. Following the track backwards, it is 3.1 km away. An arrow alone points at the ravine.`,
      ], list: [
        `**Both numbers are shown:** “1.4 km in a straight line, 3.1 km along your track”.`,
        `**The track is drawn,** with the direction of the return.`,
        `**The sentence states the limit:** “This way was walked today. The app does not know whether it is still passable.”`,
        `**The direction needs a source.** An arrow relies on the phone’s compass or on movement. Have the app say so when it does not know: “Direction unknown. Walk a few steps in a straight line.”`,
        `**Away from metal.** Advise people to check the arrow outside the vehicle, against a landmark they can see.`,
      ], after: [
        `And if the track has a gap, because the phone was off for half an hour, the gap is shown as a dotted line. It is never filled with a straight line that looks like the rest.`,
      ] },
      { heading: 'A water point has a date, and so does a danger', body: [
        `A well drawn on a map says that someone saw it one day. For a guide, the question is: when, and who?`,
      ], list: [
        `**Three pieces of information per point:** what was observed, the date, the source.`,
        `**“Not checked since March 2025”** rather than a green tick without a date.`,
        `**A guide’s report is added,** it does not erase the previous one. Both dates stay readable.`,
        `**A danger has an expiry date.** “Passage closed, reported on 18 December 2026, to be reviewed after 30 days.”`,
        `**Offline, a correction is noted** in the phone, then sent later, with the time of the observation and not the time of sending.`,
      ], after: [
        `The app never says that water is safe to drink. It has no way of knowing.`,
      ] },
      { heading: 'What goes in the bag', body: [
        `Five things to save before leaving. And ten questions a guide asks during the day, constructed for the example: the next checked water, the distance to the exit, a slope, the person to call. Tick the boxes, then see which questions find an answer offline.`,
      ], visual: 'sac', after: [
        `**The map alone answers 1 question out of 10.** Yet it is the heaviest: 23.6 MB out of 29.5. The relief adds 5.3 MB. The other three weigh 0.6 MB between them, and answer 5 questions on their own.`,
        `Three questions need two things at once. “Left or right here?” needs the map and the route. “How much climbing left?” needs the relief and the route. “Shelter, on which side?” needs the map and the points. With all five: 10 out of 10. The bag in the figure holds the map of the corridor alone; the pack filled in above adds the overview and the exits, hence its size.`,
        `**The emergency sheet calls nobody.** It gives the numbers, the list of the group and the name of the person who has the plan. Offline, no call and no message leaves the app. What matters is prepared beforehand: a plan left with somebody, with a time of return.`,
      ] },
      { heading: 'The battery: count what asks for it', body: [
        `We give no number of hours: it depends on the phone, its age, the cold, the screen. What can be counted is what the app asks for.`,
      ], list: [
        `**Locations.** Android’s documentation says that higher accuracy, higher frequency and shorter delays use more battery. For our 3 h 20 of walking: 12001 requests at one a second, 801 at one every 15 seconds.`,
        `**The screen.** A dark screen, which switches off quickly and comes back on the same map with one touch.`,
        `**Searching for a network.** Suggest airplane mode at the start. The location can continue; check this on your phones.`,
        `**The rhythm adapts:** fewer points when stopped or in a straight line, more points when the path winds.`,
        `**A threshold chosen by the agency.** “Battery at 20%: the track goes down to one point a minute. The map stays available.”`,
      ], after: [
        `And a spare battery, charged and tested, in the guide’s bag. That is a line on the departure list, not a function of the app.`,
      ] },
      { heading: 'One group, several phones', body: [
        `If only one phone carries the map, losing it or breaking it means losing the map.`,
      ], list: [
        `**The same pack on three phones** at least: the guide, a second leader, a third person.`,
        `**The version is shown in large type,** so that it can be compared at a glance: “version 3” everywhere.`,
        `**The pack moves from one phone to another** without internet, by nearby sharing or as a file, as long as the licence of the map allows it.`,
        `**Only one phone records the track.** The others save their battery.`,
      ], after: [
        `**Can we see the others on the map when offline?** Not over the internet, since there is none. An app must not leave an old dot on the screen without its time. “Karim, seen here at 10:40” is honest. A blue dot without a time is not.`,
      ] },
      { heading: 'Reading your location aloud: one format', body: [
        `The voice remains, as soon as a phone picks up a signal or people meet. The speaker and the listener still have to mean the same thing.`,
        `One place can be written in degrees with decimals, or in degrees and minutes. Take a point invented for the calculation: 24.4530 north, 8.2140 east, in decimal degrees. Someone writes the same digits down as degrees and minutes: 24 degrees 45.30 minutes, 8 degrees 21.40 minutes.`,
      ], list: [
        `**The error to the north:** 33.6 km. **To the east:** 14.5 km.`,
        `**In all: 37 km,** for digits copied without a single mistake.`,
      ], after: [
        `**Choose one format for the whole company** and show only that one. Decimal degrees, with four digits after the point, suit the use described here.`,
        `**A “Read my location” screen** shows the digits very large, in groups, with the word “north” and the word “east”, the time and the radius of uncertainty. The person listening repeats them. In Arabic, the digits keep their order and each number has its own line: a coordinate split in two by the direction of the text is wrong.`,
      ] },
      { heading: 'Arabic, French, English, Tamazight: one place, several spellings', body: [
        `One place has an official name, a name used by the people who live there, and several spellings in Latin letters.`,
      ], list: [
        `**Keep the official name** and add the others next to it, with their language. Replace none of them.`,
        `**The search finds them all.** With or without accents, with or without a hyphen, “oued” as well as “wadi”, and the Arabic spelling.`,
        `**Tamazight has its place,** in Tifinagh or in Latin letters depending on what your teams read. Ask a person who speaks the local variety; do not translate a name yourself.`,
        `**The fonts are saved** with the map. Tifinagh without its font appears as empty squares.`,
        `**The language can be changed offline.** The texts of the chosen languages are in the phone.`,
      ], after: [
        `For right-to-left screens and numbers, see [the app in Arabic and French](${L.langues}). One rule is specific to maps: the interface is mirrored, the map never is. East stays on the right.`,
      ] },
      { heading: 'In the sun, with gloves, with one hand', body: [
        `People look at the screen for three seconds, while walking, at noon.`,
      ], list: [
        `**A “bright sun” mode:** light background, thick lines, names in black, no pale colours.`,
        `**Few buttons, very large,** at the bottom of the screen, within reach of the thumb.`,
        `**Zoom with a button,** not only with two fingers.`,
        `**The path is recognised by its shape:** solid line for the route, dotted line for the track, dashes for an exit. Colour comes on top of that.`,
        `**The app does not lock itself** behind a sign-in page.`,
      ], after: [
        `Try it with the people who will use it, outdoors, at the brightest hour.`,
      ] },
      { heading: 'Update the map, but never during a circuit', body: [
        `A map grows old. But a map that changes in the middle of a circuit is worse: two phones in the same group no longer show the same thing.`,
      ], list: [
        `**The date of the map is shown** on the departure screen and at the edge of the map.`,
        `**Updates happen on Wi-Fi,** on request, with their size shown first.`,
        `**The new version is installed next to the old one.** The old one is removed when the new one is complete and checked.`,
        `**A circuit that has started keeps its version** to the end.`,
        `**An old pack still opens,** with a sentence: “Map of 20 December 2026. A more recent version exists.”`,
      ] },
      { heading: 'People’s locations, and fragile places', body: [
        `Two things that must not be sent without thinking.`,
      ], list: [
        `**A person’s track belongs to that person first.** It stays on the phone. It is sent only if the person chooses to, circuit by circuit.`,
        `**It has an end.** The company sets a period, writes it down, and the app deletes.`,
        `**No live map of the guides** to check on their work. For a fleet of vehicles, that is another tool, with other rules.`,
        `**Rock art, nests, a family’s wells:** no exact location on a public map. A wide area, or nothing.`,
        `**Two maps:** the guides’ map, with the exact location; the public map, blurred before the export and not at display time.`,
        `**Photos too.** A shared image can contain the location. The app removes it.`,
      ], after: [
        `Ask the authorities and the local people concerned what may be shown. A location that has been published cannot be taken back.`,
      ] },
      { heading: 'What AI may propose, and what it does not decide', body: [
        `It prepares a draft. A person who knows the ground approves it.`,
      ], list: [
        `**Read an old notebook or a guide’s voice note** and propose points, each with a question mark until it has been checked.`,
        `**Name photos** from the track and the time.`,
        `**Summarise the day:** distance, stops, corrections to make on the map.`,
        `**Find a similar route** in your archives: same length, same climb, same season.`,
      ], after: [
        `**Three things it must not do.** Invent a track or a water point. Declare a passage safe. Choose the route on its own. Also measure what it understands of your guides: fifty real voice notes, with your place names.`,
        `A [private AI](${L.ai}) can run on your servers, so that your points and your tracks do not go elsewhere. It works at the office, before and after the circuit, not in the middle of the desert.`,
      ] },
      { heading: 'The first version: one region, one pack', body: [
        `Start with what would have changed the scene on day two.`,
      ], preOrdered: [
        `**One region and one circuit,** chosen with a guide.`,
        `**One pack** prepared at the office, downloaded over Wi-Fi.`,
        `**The location with its circle,** on the saved map.`,
        `**The track and the return,** with both distances.`,
        `**The points,** with their dates.`,
        `**The departure screen and the airplane mode test.**`,
      ], after: [
        `These can wait: the off-path alert, the climbing profile, the calculation of a new route, AI, the version for the public. Three real outings will show what comes next.`,
      ] },
      { heading: 'Eight mistakes to look for in a demonstration', body: [
        `Ask to see each of these cases on the screen, in airplane mode.`,
      ], list: [
        `**A demonstration given on the office Wi-Fi.**`,
        `**A dot without a circle,** or a circle that never changes size.`,
        `**“Map downloaded”,** without saying down to which level or from which date.`,
        `**A map that appears without its names,** because the fonts stayed on the server.`,
        `**A sign-in page** at the first start without a network.`,
        `**A green tick** on a water point without a date.`,
        `**An arrow to the start** without the distance along the track.`,
        `**Nobody can say** where the map comes from, or which document allows it to be stored.`,
      ] },
      { heading: 'The first month: what to count', body: [
        `We announce no gain. Count what happens, circuit by circuit.`,
      ], list: [
        `**Packs prepared and tested** in airplane mode before departure, out of the number of departures.`,
        `**Missing tiles met** on the way, with the place.`,
        `**Alerts switched off** by the guides, and the reason.`,
        `**Points corrected,** and how long the correction took to reach the next pack.`,
      ], after: [
        `Add one question for the guides: “at what moment did you take out the paper map?” The answer says what the screen failed to show.`,
      ] },
      { heading: 'Twelve sentences for the specification', body: [
        `Each one can be checked with a phone in hand. For the structure of the document, see [the specification](${L.cahier}).`,
      ], preOrdered: [
        `After a restart in airplane mode, the app opens on the map of the circuit, without a sign-in page.`,
        `The map of the corridor is available down to the level written in the pack, at every point of the route.`,
        `The source of the map, its licence and its date can be read offline.`,
        `A written document allows the map to be stored in the phones.`,
        `The location is always shown with its circle, or is not shown.`,
        `An old location is grey and carries its time.`,
        `On a measured path of 12.0 km, the length shown differs by no more than the value agreed together.`,
        `The track continues with the screen off, with a visible sign and a Stop button.`,
        `The return shows the distance in a straight line and the distance along the track.`,
        `No water point, shelter or danger is shown without a date and a source.`,
        `An interrupted download resumes where it stopped and does not count as complete.`,
        `No location is sent without an action by the person.`,
      ] },
      { heading: 'Accept it on a path you know', body: [
        `A meeting room has a network, a ceiling and no cliffs. The acceptance test takes place outdoors.`,
      ], list: [
        `**Choose a known path,** whose length was measured in another way.`,
        `**Take two phones of different models,** an iPhone and a modest Android phone if your teams have both.`,
        `**Cut the network from the start,** and restart one of the phones on the way.`,
        `**Take a wrong turn on purpose** and count the metres before the alert.`,
        `**Interrupt a download** the day before and read what the departure screen says.`,
        `**Refuse the precise location** on one of the phones.`,
        `**Compare on return:** length shown, gaps in the track, points in the wrong place.`,
      ], after: [
        `To organise the test and write down the issues, see [the acceptance test](${L.recette}).`,
      ] },
      { heading: 'Twelve situations: what the app does, what the person reads', body: [
        `For each case: the action, then the sentence shown.`,
      ], list: [
        `**The first location is slow.** The app keeps looking. “Searching for 40 seconds. Move to a clear view of the sky.”`,
        `**The location is approximate.** The track and the alert stop. “You are somewhere in this area.”`,
        `**The group walks along a cliff.** The circle grows, the alert waits. “Location less accurate here: 30 m.”`,
        `**The map is missing here.** The overview takes over. “No detail for this area. Overview of 20 December 2026.”`,
        `**The memory is full during the download.** Nothing is deleted automatically. “12 MB short. Choose what can be deleted.”`,
        `**The download is cut halfway.** It will resume. “Pack incomplete: 21 pieces out of 44. Do not leave with this version.”`,
        `**The battery is low.** The rhythm slows down. “20%. One point a minute. The map stays available.”`,
        `**A wrong turn is taken.** The phone vibrates. “You are 60 m from the path. The turning is behind you.”`,
        `**A passage is closed.** The guide records it, with the date. “Passage reported closed today. Saved detour: 9 km.”`,
        `**The map is old.** It opens all the same. “Map of March 2025. Check with someone who lives here.”`,
        `**The phone restarts without a network.** The track resumes, the gap is visible. “Recording interrupted from 11:05 to 11:20.”`,
        `**Permission is refused.** The map can be read without a dot. “Location switched off. The map and the points can still be read.”`,
      ], after: [
        `A thirteenth case to finish: the language changed offline. The screen switches to Arabic at once, and so do the names on the map, because everything is in the phone.`,
      ] },
      { heading: 'Fourteen terms for talking to the technical team', body: [
        `One sentence each.`,
      ], list: [
        `**GNSS:** the general name of satellite positioning systems; GPS and Galileo are two of them.`,
        `**Tile:** one square piece of the map.`,
        `**Zoom level:** how finely the map is cut; one more level, four times more tiles.`,
        `**Vector tile:** a tile that contains lines and names, drawn by the phone.`,
        `**Raster:** a map or a relief stored as an image, dot by dot.`,
        `**PMTiles:** a format that stores all the tiles of a map in a single file.`,
        `**MBTiles:** another single-file format for tiles, in the form of a small database.`,
        `**GPX:** an open format for exchanging waypoints, routes and tracks.`,
        `**Geofence:** a boundary on the map that triggers an action when it is crossed.`,
        `**WGS 84:** the reference system in which GPS gives its coordinates.`,
        `**Horizontal accuracy:** the radius of the circle around the dot, in metres.`,
        `**Digital elevation model:** a grid of heights.`,
        `**Attribution:** the line that names the source of the map.`,
        `**ODbL:** the licence of OpenStreetMap data.`,
      ] },
      { heading: 'The best companies to build a GPS or hiking app in Algeria', body: [
        `This page ranks nobody. Start from lists with their sources, keep a shortlist of three, and ask each of them the same questions.`,
      ], list: [
        `[App development companies in Algeria](${L.topapp})`,
        `[Mobile app development in Algeria](${L.entmob})`,
        `[Custom software in Algeria](${L.sm})`,
        `[SaaS development in Algeria](${L.saas}), if you want to sell this app to others`,
      ], after: [
        `These lists did not check the experience of these companies with offline maps. Six questions to ask all of them, ours included. **Ask for a document or a screen, not a promise.**`,
      ], ordered: [
        `**“Where does the map come from, and which document allows us to store it in the phone?”**`,
        `**“Show me the app after a restart in airplane mode, at a place never displayed.”**`,
        `**“How much does our area weigh, down to which level, and how did you measure it?”**`,
        `**“What length do you show on a path that we have measured?”**`,
        `**“What does the screen say when the location is uncertain?”**`,
        `**“Who will be able to rebuild the map file in a year, and with what?”**`,
      ] },
      { heading: 'Symloop, and your circuits', body: [
        `Symloop is a software company in Algiers and Sétif, with more than 100 projects delivered. It builds custom software, iOS and Android apps, web platforms, SaaS and AI systems, including private AI on the client’s servers or in Europe.`,
      ], list: [
        `**A written scope before starting.** The twelve sentences on this page can go into it as they are.`,
        `**A demonstration every two weeks.** Ask for it to be given in airplane mode.`,
        `**Code and accounts in the client’s name.** If you want another rule, have it written into the scope.`,
        `**A rating of 5.0 on Clutch,** to be read at the source.`,
      ], after: [
        `Come with one pack filled in by hand and the list of your water points with their dates. See [software development](${L.soft}) and [mobile apps](${L.mobile}), then [write to us](${L.contact}).`,
      ] },
      { heading: 'Twelve questions about GPS and maps without internet', faq: [
        { q: 'Does GPS work without internet?', a: `The phone receives signals sent by satellites; it does not need internet for that. It needs a clear view of the sky, and the first location can take several minutes. The map around the dot is another matter: it has to be saved. Check both in airplane mode.` },
        { q: 'Why is the map grey?', a: `Because the tiles of this area, at this level of detail, are not in the phone and there is no network to ask for them. The dot is right, the drawing is missing.` },
        { q: 'Can we use Google Maps offline in our app?', a: `The Google Maps Platform terms, read on 30 December 2026, forbid caching its content except where expressly permitted. Read them with your developer before choosing. The Google Maps app has its own offline function; its help page states that it is not available in some countries or regions. Try it on your phone.` },
        { q: 'Can we use OpenStreetMap offline?', a: `The data, yes, with the credit and under its licence. The tile.openstreetmap.org tile server, no: its rule prohibits offline use. So you make your own file, or use a supplier that allows it.` },
        { q: 'How big is the map of a region?', a: `In our calculation, a rectangle of 60 km by 40 km weighs 11.1 MB down to level 14 and 161.0 MB down to level 16, if one tile weighs 15 kB. A corridor instead of the rectangle: 23.6 MB. Measure with your own map.` },
        { q: 'Does it work in airplane mode?', a: `An app built for it does, if the pack is complete. Test it closed and reopened, and after restarting the phone.` },
        { q: 'iPhone and Android?', a: `Both. The rules for background location differ, and so do the texts to prepare for the app stores. Plan tests on both.` },
        { q: 'Does it use a lot of battery?', a: `That depends on the number of locations requested, the screen and the phone. Count the requests, measure on a real outing, and take a spare battery.` },
        { q: 'How accurate is it?', a: `The official US website on GPS (gps.gov) gives about 4.9 m for a phone under an open sky, and worse near buildings, bridges and trees. The app has to show the radius of the moment, not an average.` },
        { q: 'Can it call for help without a network?', a: `No. The app sends no call and no message when the phone has no network. The emergency sheet says whom to call once the network is back, and who has your plan. Leave that plan with somebody before you go.` },
        { q: 'Can names be shown in Arabic and Tamazight?', a: `Yes, if the names and the fonts are saved with the map. Keep the official name and the local spelling, and have the names checked by local people.` },
        { q: 'Where do we begin?', a: `Fill in the empty pack on this page for a single circuit. Then take a ready-made app and run the seven-step test. What it cannot do is the start of your specification.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: '“It worked at the hotel” proves nothing.' },
      { after: 7, text: 'A corridor protects the plan. The overview protects the change of plan.' },
      { after: 19, text: 'An alert that is too sensitive ends up switched off.' },
    ],
    cta: { eyebrow: 'Your circuits, your points, your languages', title: 'Does your map hold when the network stops?', body: 'Send us one circuit pack filled in with the template on this page, and the list of what your current app does not show. Symloop is a software company in Algiers and Sétif, with more than 100 projects delivered. Written scope before starting, a demonstration every two weeks, code and accounts in your name.' },
    related: { label: 'Read also', items: [
      { href: L.carte, kind: 'Map', name: 'Interactive map and GIS: on a website or in an app' },
      { href: L.horsligne, kind: 'Field', name: 'Enter data offline, send it later' },
      { href: L.sahara, kind: 'Travel', name: 'Saharan travel agency: booking online' },
      { href: L.adresse, kind: 'Landmarks', name: 'Delivering without an address: the point and the landmark' },
      { href: L.recette, kind: 'Tests', name: 'The acceptance test, filled in' },
      { href: L.topapp, kind: 'Sourced list', name: 'App development in Algeria' },
    ] },
  },
  ar: {
    kind: 'وكالات أسفار، نوادي مشي، حظائر، فرق بعيدة عن الشبكة، أصحاب مشاريع · الجزائر · 2027',
    title: 'تطبيق خرائط بدون إنترنت في الجزائر (2027): النقطة الزرقاء ظاهرة والخريطة اختفت',
    dek: 'يجد الهاتف موقعه بدون إنترنت، أما الخريطة فتأتي من خادم. كيف تبني تطبيقاً يحضّر الانطلاق: المنطقة الصحيحة، والتفاصيل المناسبة، والحق في حفظ الخريطة، واختبار والشبكة مقطوعة.',
    publishedAt: 'ديسمبر 2026', readTime: '40 دقيقة قراءة', author: 'Symloop', about: ['تطبيق خرائط بدون إنترنت', 'تطبيق GPS بدون إنترنت', 'الخرائط بدون إنترنت', 'تطبيق المشي في الطبيعة', 'تحديد الموقع بدون إنترنت', 'الخريطة المتجهية', 'المسار المخطط والأثر المسجَّل', 'جولات الصحراء والجبل'],
    intro: [
      `**تطبيق خرائط بدون إنترنت: يستطيع الهاتف أن يجد موقعه بدون إنترنت، لكن الخريطة والأسماء والتضاريس والمسار تأتي من الشبكة، إلا إذا حُفظت قبل الانطلاق.** فهو إذن قبل كل شيء تطبيق يحضّر الانطلاق: المنطقة الصحيحة، ومستوى التفاصيل المناسب، والحق في حفظ الخريطة، واختبار والشبكة مقطوعة.`,
      `هذه الصفحة موجّهة إلى وكالة ترشد مجموعات في الصحراء، أو نادٍ للمشي أو لتسلّق الجبال، أو حظيرة أو موقع سياحي، أو شركة تعمل فرقها بعيداً عن الشبكة، وإلى كل من يريد إنشاء تطبيق كهذا. لا حاجة إلى معرفة بالبرمجة.`,
      `**هل تبحث عن تطبيق GPS بدون إنترنت مجاني لنزهة واحدة؟** يكفيك تطبيق جاهز على هاتفك. جرّبه في وضع الطيران قبل أن تنطلق. لن تضيف لك هذه الصفحة شيئاً.`,
      `**الأمثلة مركّبة:** المرشد والمجموعة والجولة والمستطيل ووزن المربعات والمسار الذي طوله 12.0 كيلومتر والتنبيهات والأسئلة العشرة. إنها تُظهر آلية ولا تصف أي مكان حقيقي. الحقيقي هو حساب عدد المربعات وحساب الأمتار لكل بكسل فقط. الصفحات الرسمية المذكورة قُرئت يوم 30 ديسمبر 2026 وقد تتغير.`,
    ],
    sections: [
      { heading: 'اليوم الثاني: نقطة زرقاء على شبكة خطوط رمادية', body: [
        `المشهد مركّب من أجل المثال. مرشد وثمانية مسافرين، أي تسعة أشخاص، في جولة من عدة أيام. في اليوم الثاني، طول المرحلة 48 كيلومتراً انطلاقاً من الفندق.`,
      ], preOrdered: [
        `**مساء اليوم السابق، في الفندق.** يفتح المرشد التطبيق ويعرض مرحلة الغد. تظهر الخريطة وتظهر الأسماء. الجميع راضٍ.`,
        `**في الصباح.** تنطلق المجموعة. بعد آخر قرية، لا توجد شبكة.`,
        `**عند الكيلومتر 21.** يفتح المرشد التطبيق ليختار بين طريقين. النقطة الزرقاء في وسط الشاشة، وحولها خطوط رمادية فارغة.`,
        `**بعد عشر دقائق.** المرشد يعرف المنطقة. أخرج خريطته الورقية، وواصلت المجموعة طريقها.`,
      ], after: [
        `النقطة صحيحة بفارق بضعة أمتار. لكنها لا تفيد في شيء، إذ لا شيء مرسوم حولها. في الفندق، كانت الخريطة تصل عبر شبكة الفندق في اللحظة التي ينظر إليها أحد.`,
        `**«كان يعمل في الفندق» لا يثبت شيئاً.** بقية هذه الصفحة تُظهر كيف نعرف ذلك قبل الانطلاق.`,
      ] },
      { heading: 'الجواب المختصر في ثمانية قرارات', body: [
        `كل قرار منها مشروح في الأسفل.`,
      ], list: [
        `**الموقع والخريطة شيئان مختلفان.** الأول يأتي من الأقمار الصناعية، والثانية من خادم أو من ذاكرة الهاتف.`,
        `**كل مستوى من التفاصيل يكلّف نحو أربعة أضعاف المستوى الذي قبله.** لذلك نختار المستوى بدل أخذ كل شيء.`,
        `**نحفظ شكلاً:** شريطاً مفصّلاً، والمنطقة بتفاصيل أقل، والمخارج.`,
        `**للخريطة مالك.** الحق في عرضها ليس الحق في حفظها.`,
        `**للنقطة دائرة.** يُظهر التطبيق مقدار عدم اليقين.`,
        `**للأثر المسجَّل إيقاع.** النقاط الكثيرة جداً تطيل المسافة، والقليلة جداً تقصّرها.`,
        `**لنقطة الماء تاريخ،** هو تاريخ آخر تحقق منها.`,
        `**التطبيق يساعد المرشد.** لا يحلّ محله، ولا محل الماء، ولا محل الخطة المتروكة عند شخص.`,
      ], after: [
        `**ما لا تتناوله هذه الصفحة.** خريطة على موقع إلكتروني أو نظام معلومات جغرافية: [الخريطة التفاعلية](${L.carte}). إرسال بيانات الميدان لاحقاً: [التطبيق بدون إنترنت والمزامنة](${L.horsligne}). عنوان بلا رقم شارع: [التوصيل بلا عنوان](${L.adresse}). مواقع سيارات الشركة: [التتبّع عبر GPS](${L.suivi}) و[تسيير الحظيرة](${L.parc}). تسليم طرد: [تطبيق عامل التوصيل](${L.livreur}). تقاسم الرحلة بين المدن: [النقل التشاركي](${L.covoit}). جولات التقنيين: [التدخلات الميدانية](${L.terrain}).`,
      ] },
      { heading: 'تطبيق جاهز أم تطبيقك: ثلاث حالات بصراحة', body: [
        `حالة واحدة من الثلاث تستدعي تطبيقاً خاصاً بك.`,
      ], preOrdered: [
        `**تطبيق جاهز وملف للمسار.** لديك مساران أو ثلاثة ومرشدون يجيدون استعمال هواتفهم. يكفيك تطبيق مشي أو خرائط مع مسارك في ملف GPX. ضع وقتك في التحضير: المنطقة المحفوظة، ثم الاختبار في وضع الطيران.`,
        `**تطبيق جاهز لا يُظهر ما تريد.** نقاط الماء عندك مع تاريخها، وتعليماتك لكل مجموعة، ولغاتك، والأماكن التي لا يجب نشرها. سجّل خلال شهر ما ينقص. إذا كانت القائمة ثلاثة أسطر، فقد تكفي وثيقة مشتركة جيدة.`,
        `**تطبيقك الخاص.** النقاط والمسارات والتحضير هي مهنتك. تريد أن تعرف قبل كل انطلاق أي مرشد يحمل أي حزمة، وتاريخها، وهل اختُبرت. في هذه الحالة يكون للتطبيق الخاص معنى.`,
      ], after: [
        `إذا كانت حاجتك هي بيع الجولات على الإنترنت، فذلك مشروع آخر: انظر [وكالة السياحة الصحراوية](${L.sahara}) و[موقع الأسفار](${L.voyage}).`,
      ] },
      { heading: 'الموقع والخريطة والمسار والبحث: أيها يعمل بدون شبكة؟', body: [
        `أربع وظائف تتشابه على الشاشة ولا تحتاج إلى الأشياء نفسها.`,
      ], list: [
        `**الموقع.** يعمل بدون إنترنت. يحتاج إلى مستقبل في الهاتف، وسماء مكشوفة، وإذن المستخدم.`,
        `**الخريطة.** تعمل بدون إنترنت إذا حُفظت المنطقة بمستوى التفاصيل المناسب. وإلا ظهرت خطوط رمادية فارغة.`,
        `**المسار.** المسار الذي رُسم قبل الانطلاق يعمل، فهو خط محفوظ. أما حساب مسار جديد في المكان فيحتاج إلى شبكة دروب محفوظة وإلى محرّك حساب داخل الهاتف.`,
        `**البحث عن اسم.** يعمل بدون إنترنت إذا حُفظت قائمة الأسماء. وإلا ذهب السؤال إلى خادم ولم يعد.`,
      ], after: [
        `الأقمار الصناعية تبثّ والهاتف يستمع. لا يرسل إليها شيئاً. لذلك فإن ظهور الموقع لا يثبت أن الشبكة تعمل، وغياب الشبكة لا يمنع الموقع.`,
        `اطلب كتابة هذه الأسطر الأربعة في مشروعك، وأمام كل سطر «بدون شبكة: نعم» أو «بدون شبكة: لا».`,
      ] },
      { heading: 'قد يتأخر أول موقع عدة دقائق', body: [
        `شُغّل الهاتف للتو في قاع وادٍ. لا تظهر النقطة فوراً. ليس هذا عطلاً بالضرورة.`,
        `تشرح [صفحة Apple عن تحديد الموقع](${L.iair}) أن الدقة تتوقف على عدد الأقمار الصناعية المرئية، وأن العثور عليها كلها قد يستغرق عدة دقائق، وأن الجدران وسقف السيارة والمباني العالية والجبال قد تحجب الإشارة. وتنصح الصفحة نفسها بالتحقق من تاريخ الهاتف وساعته.`,
      ], list: [
        `**أثناء الانتظار،** تقول الشاشة ما يجري: «البحث عن الموقع منذ 40 ثانية. اخرج من السيارة إلى مكان مكشوف».`,
        `**آخر موقع معروف** يبقى ظاهراً باللون الرمادي مع ساعته. ولا يُعرض أبداً على أنه الموقع الحالي.`,
        `**حين يصل موقع تقريبي،** تُرسم دائرة كبيرة ثم تضيق.`,
        `**قبل الانطلاق،** نفتح التطبيق في الخارج وننتظر النقطة، لا في بهو الفندق.`,
      ], after: [
        `**الدائرة مهمة بقدر النقطة.** تصف وثائق Android نصف قطرها هكذا: احتمال وجود الموقع الحقيقي داخلها 68 في المئة. إذن يبقى احتمال حقيقي أن يكون خارجها. وتضيف وثائق Apple أن القيمة السالبة تعني أن الموقع غير صالح، وعندها يجب ألا يرسم التطبيق شيئاً.`,
      ] },
      { heading: 'إلى أي مستوى من التفاصيل نحفظ الخريطة؟', body: [
        `تُقطّع خريطة الهاتف إلى مربعات صغيرة. وفي كل مستوى من التكبير، يُقطّع كل مربع إلى أربعة من جديد. تقدّم موسوعة OpenStreetMap [هذا الجدول ومعادلة الأمتار لكل بكسل](${L.osmzoom}).`,
        `لنأخذ مستطيلاً في الجنوب الشرقي، من 60 كيلومتراً على 40، حول خط العرض 24.5 شمالاً. المنطقة مركّبة والحساب حقيقي. وزن المربع، 15 كيلوبايت، فرضية يجب قياسها بخريطتك. حرّك المؤشر.`,
      ], visual: 'niveaux', after: [
        `**في المستوى 10،** تغطي ستة مربعات المستطيل كله، ويمثّل البكسل الواحد 139 متراً: واحة النخيل بضع نقاط فقط. **في المستوى 14،** عدد المربعات 532، و742 مع المستويات التي قبله، والبكسل 8.7 متر. **في المستوى 16،** عدد المربعات 7957، و10734 في المجموع، والبكسل 2.2 متر.`,
        `والوزن يتبع: 11.1 ميغابايت حتى المستوى 14، و161.0 ميغابايت حتى المستوى 16. **مستويان إضافيان فقط، ويصير وزن الخريطة أكثر من أربعة عشر ضعفاً.** النسبة ليست أربعة بالضبط في كل خطوة، إذ تتجاوز مربعات الحافة حدود المستطيل، وهي تقترب من أربعة كلما نزلنا.`,
        `السؤال الذي نطرحه على المرشد هو إذن: «على أي مسافة يبقى طريقان متجاوران منفصلين على شاشتك؟» الجواب هو الذي يختار المستوى، لا الرغبة في الحصول على كل شيء.`,
      ] },
      { heading: 'خريطة صور أم خريطة متجهية', body: [
        `هناك طريقتان لحفظ خريطة في الهاتف.`,
      ], list: [
        `**صور.** كل مربع صورة صغيرة من الخريطة. شكلها محدد مسبقاً: لغة الأسماء والألوان وحجم الحروف. وكل مستوى يزيد الوزن.`,
        `**متجهات.** يحتوي كل مربع على خطوط ومساحات وأسماء، ويرسمها الهاتف لحظة العرض وفق نمط. يمكن التكبير أبعد من آخر مستوى محفوظ: يبقى الخط واضحاً، لكن لا تظهر تفاصيل جديدة.`,
        `**ما تسمح به المتجهات هنا:** خريطة فاتحة وأخرى داكنة من البيانات نفسها، وأسماء بالعربية أو بالفرنسية، وحروف أكبر.`,
        `**ما تتطلبه:** يجب حفظ النمط وخطوط الكتابة والرموز أيضاً. الخريطة المتجهية بلا خطوط الكتابة تظهر بلا أي اسم.`,
      ], after: [
        `تكتب مؤسسة OpenStreetMap أن المربعات المتجهية أنسب للخرائط بدون إنترنت في حالات كثيرة. وتوجد أدوات عمومية: تُظهر وثائق MapLibre كيف نفتح على Android خريطة محفوظة في ملف واحد داخل الهاتف، بصيغة PMTiles.`,
        `أما الصورة الجوية أو صورة القمر الصناعي فهي دائماً صورة. احتفظ بها لبضعة أماكن، لا للمنطقة كلها. وقِس: وزن الخريطة المتجهية يتوقف على ما فيها، لا على مساحتها فقط.`,
      ] },
      { heading: 'أي منطقة نحفظ: المستطيل أم الشريط أم المخارج', body: [
        `لنعد إلى المنطقة التي تمتد 60 كيلومتراً على 40، مقطّعة إلى 150 قطعة ضلع كل منها أربعة كيلومترات. طول المسار 48 كيلومتراً. بين الكيلومترين 38 و42 الممر مغلق في ذلك اليوم، ويدور حوله طريق بديل من تسعة كيلومترات. كل شيء مركّب. غيّر ما نحفظه.`,
      ], visual: 'formes', after: [
        `**ما نظرنا إليه فقط** على شبكة الفندق: قطعتان و3.9 كيلومتر من المسار. هذا هو مشهد البداية. **مستطيل حول الفندق:** 20 قطعة و18.1 كيلومتر، ثم تعود الخطوط الرمادية قبل منتصف المرحلة. **شريط على طول المسار:** 22 قطعة والمسار كله، لكن 3.7 كيلومتر فقط من الطريق البديل.`,
        `**الشريط والخريطة العامة ومخرجان:** 50 قطعة، والمسار كله والطريق البديل كله. القطع المفصّلة، وعددها 44، تتبع المسار والمخرجين. والقطع الكبيرة الست تغطي المنطقة كلها بلا تفاصيل: نقرأ فيها شكل الأرض والطرق الرئيسية.`,
        `مع الطريق البديل، ترتفع المرحلة من 48 إلى 53 كيلومتراً، لأن أربعة كيلومترات عُوّضت بتسعة. **الشريط يحمي الخطة، والخريطة العامة تحمي تغيير الخطة.**`,
      ] },
      { heading: 'لمن الخريطة؟', body: [
        `هذا أهم قسم لمن يدفع ثمن التطبيق. قد تظهر الخريطة على شاشتك من دون أن يكون لك الحق في حفظها في الهاتف.`,
        `**خادم الصور التابع لـ OpenStreetMap.** قاعدته مكتوبة: [الاستعمال بدون إنترنت غير مسموح على tile.openstreetmap.org](${L.osmtile}). زر «احفظ هذه المنطقة» الذي يأخذ من هذا الخادم ممنوع. وتحيل الصفحة إلى خادم خاص بك، أو إلى مزوّد يسمح بذلك صراحة.`,
        `**خرائط Google.** تمنع [شروط Google Maps Platform](${L.gmain}) حفظ محتوى الخريطة، إلا في الحالات التي تسمح بها شروط الخدمة الخاصة صراحة. وتمنع أيضاً تنزيله بالجملة مسبقاً. صحيح أن في تطبيق خرائط Google على هاتفك وظيفة بدون إنترنت، لكن ذلك لا يمنح أي حق لتطبيقك.`,
        `**بيانات OpenStreetMap** شيء آخر غير خادمه. [يجوز نسخها وتوزيعها وتكييفها](${L.osmcopy}) بشرط ذكر OpenStreetMap والمساهمين فيه. إذا عدّلت هذه البيانات أو بنيت عليها، فلا توزَّع النتيجة إلا بالرخصة نفسها. اطلب مراجعة هذه النقطة قبل خلط هذه البيانات بنقاطك الخاصة.`,
      ], preOrdered: [
        `**أن تصنع ملف خريطتك** من البيانات المفتوحة على خادمك، ثم تنسخه إلى الهواتف. أنت تختار المنطقة والمستويات واللغات والتاريخ.`,
        `**أن تأخذ مزوّداً يسمح عقده كتابةً بالاستعمال بدون إنترنت.** ينشر Mapbox مثلاً وثائق عن تنزيل المناطق، مع حد للكمية المنزَّلة. اقرأ الحدود والمدة.`,
        `**أن تستعمل مسحك الخاص:** الطرق والحدود والنقاط التي قاستها فرقك. إنه يكمّل خريطة أساس، وهو ملكك.`,
      ], after: [
        `**«من أين تأتي الخريطة، وأي وثيقة تسمح لنا بحفظها في الهاتف؟»** اطرح هذا السؤال قبل الحديث عن الشاشات. جواب بلا وثيقة ليس جواباً.`,
      ] },
      { heading: 'ذكر المصدر بدون شبكة، وخمسة أسطر تُكتب', body: [
        `ذكر المصدر هو السطر الذي يقول من أين جاءت الخريطة. بدون شبكة لا يُفتح أي رابط، فيجب أن يكون النص داخل التطبيق.`,
      ], list: [
        `**على الخريطة:** «المساهمون في OpenStreetMap»، أو العبارة التي يطلبها المزوّد، مقروءة من دون لمس الشاشة.`,
        `**في صفحة «المصادر»،** محفوظة في الهاتف: الرخصة، وتاريخ البيانات، واسم مصدر التضاريس، واسم مسوحاتك.`,
        `**على كل صورة تُشارك** أو تُطبع: العبارة نفسها.`,
      ], after: [
        `وإليك خمسة أسطر تُكتب مع المزوّد أو مع الفريق الذي يحضّر الخريطة. إنها أسئلة تُطرح، لا استشارة قانونية. أما القواعد المتعلقة بالخرائط أو بأجهزة تحديد الموقع أو بالمناطق المحمية، فاسأل عنها السلطات المعنية.`,
      ], ordered: [
        `اسم مصدر خريطة الأساس، والوثيقة التي تسمح بحفظها.`,
        `مستويات التفاصيل والمنطقة وعدد الهواتف المسموح بها.`,
        `المدة: ماذا يحدث للخرائط المحفوظة إذا انتهى العقد؟`,
        `لمن تعود النقاط والآثار المسجَّلة التي تضيفها فرقك.`,
        `من يعيد صنع ملف الخريطة، وكل كم من الوقت، وبأي أدوات تُسلَّم إلى الزبون.`,
      ] },
      { heading: 'البيانات المفتوحة للجزائر: نأخذها ثم نتحقق في الميدان', body: [
        `ينشر Geofabrik [مستخرجاً من OpenStreetMap خاصاً بالجزائر](${L.geof}). يوم 30 ديسمبر 2026 كان حجم الملف الرئيسي 289 ميغابايت، وقد عُدّل قبل بضع ساعات. إنه مادة أولية لا خريطة: يبقى أن نختار ما نحتفظ به، ونقطّعه، ونرسمه.`,
        `الخريطة المفتوحة يصنعها مساهمون. قد يغيب عنها طريق. وقد تكون بئر في غير مكانها، أو لم تعد موجودة. خطّط إذن للتحقق.`,
      ], preOrdered: [
        `**اطبع المنطقة** بطرق الخريطة المفتوحة ونقاطها.`,
        `**اعرضها على مرشدَين،** كل على حدة. يصحّح كل منهما بالقلم.`,
        `**رتّب** في ثلاث مجموعات: أكّده الاثنان، صُحّح، مجهول.`,
        `**تحقّق في المكان** من التصحيحات التي تمسّ المسار والماء والمخارج، أثناء خروج عادي، مع صورة وتاريخ.`,
        `**سجّل صاحب كل تصحيح وتاريخه** في قاعدة بياناتك.`,
      ], after: [
        `يمكنك أيضاً أن تعيد إلى OpenStreetMap ما يجوز أن يكون عاماً. المكان الهش ليس من ذلك، ونعود إليه في الأسفل.`,
      ] },
      { heading: 'التضاريس: ارتفاع كل 30 متراً', body: [
        `لكي يقول التطبيق إن منحدراً حاد، أو كم بقي من الصعود، يحتاج إلى ارتفاعات الأرض.`,
        `يقدّم البرنامج الأوروبي Copernicus [نموذجاً عالمياً كل 30 متراً](${L.cop})، برخصة مجانية للمستخدمين المسجَّلين. وتوضّح الصفحة أنه نموذج سطح: يشمل المباني والنباتات. وتعود القياسات إلى الفترة من 2011 إلى 2015.`,
      ], list: [
        `**ما نستخرجه منه:** خطوط الارتفاع، والتظليل، ومقطع الصعود، وفكرة عن الانحدار.`,
        `**ما لا يُظهره:** درجة صخرية من ثلاثة أمتار، أو شعبة ضيقة، أو انهيار صخور في الشتاء الماضي.`,
        `**على الشاشة:** «متوسط الانحدار على 30 متراً»، لا «المرور ممكن».`,
      ], after: [
        `الوزن يُحسب. ارتفاع كل 30 متراً على 60 كيلومتراً في 40، ببايتين لكل ارتفاع: 5.3 ميغابايت قبل الضغط.`,
      ] },
      { heading: 'نقطة كل كم من الثواني؟', body: [
        `أثناء المشي، يسجّل التطبيق الموقع على فترات منتظمة. الخط الناتج هو الأثر المسجَّل. المسار المخطط هو ما كان مقرراً، والأثر المسجَّل هو ما مُشي فعلاً.`,
        `المثال مركّب: مسار متعرّج طوله 12.0 كيلومتر بالضبط، قُطع في ثلاث ساعات و20 دقيقة، أي بسرعة 3.6 كيلومتر في الساعة. في كل موقع خطأ من بضعة أمتار. غيّر الفترة.`,
      ], visual: 'points', after: [
        `**نقطة كل ثانية:** 12001 نقطة، ويعرض التطبيق 14.0 كيلومتر، أي بزيادة 2.0 كيلومتر. الأخطاء الصغيرة تتراكم كأن الماشي يرتجف. **نقطة كل 15 ثانية:** 801 نقطة و12.1 كيلومتر. **نقطة كل 15 دقيقة:** 15 نقطة و10.3 كيلومتر. المنعطفات تُقطع.`,
        `هناك طريقة لإبقاء النقاط متقاربة من دون إطالة المسافة: تجاهل نقطة قريبة جداً من التي قبلها، أقرب من مقدار عدم اليقين فيها. في المثال نفسه، بنقطة كل ثانية ومصفاة من 15 متراً، تبقى 771 نقطة ويكون الطول 12.1 كيلومتر.`,
        `**قِس أولاً على مسار تعرف طوله:** مضمار ملعب، أو طريق عليه علامات المسافة. سجّل الفرق ثم اضبط. بالدراجة أو بالسيارة، الفترة المناسبة ليست هي نفسها.`,
      ] },
      { heading: 'الشاشة مطفأة والهاتف في الجيب', body: [
        `المرشد لا يمشي وعيناه على الشاشة. يجب إذن أن يستمر الأثر المسجَّل حين لا يكون التطبيق ظاهراً. ولا تسمح الهواتف بذلك من دون طلب.`,
      ], list: [
        `**على iPhone،** [يعلّق النظام أغلب التطبيقات](${L.ibg}) بعد وقت قصير من انتقالها إلى الخلفية، والتطبيق المعلَّق لا يستقبل المواقع. يجب التصريح بهذه الوظيفة في التطبيق.`,
        `**على Android،** تحديد الموقع في الخلفية إذن مستقل، لا يُطلب إلا إذا احتاجت إليه الوظيفة الرئيسية.`,
        `**في متجر Google Play،** تطلب صفحة المساعدة تصريحاً، وشرحاً ظاهراً في التطبيق، ومقطع فيديو قصيراً. أدرجها في المشروع.`,
        `**جملة قبل طلب النظام:** «نسجّل أثرك والشاشة مطفأة إلى أن تضغط على زر التوقف. يبقى في هذا الهاتف».`,
        `**علامة ظاهرة** أثناء التسجيل، وزر توقف نجده من دون بحث.`,
      ], after: [
        `اختبر على الهواتف التي تستعملها فرقك فعلاً. وانظر ماذا يفعل توفير البطارية في كل طراز: [تطبيق Android للهواتف المتواضعة](${L.android}) يتناول هذا الموضوع.`,
      ] },
      { heading: 'موقع تقريبي: نواصل ونقول ذلك', body: [
        `على Android، قد يمنح الشخص موقعاً تقريبياً فقط. تتحدث [الوثائق](${L.aloc}) عن منطقة من نحو ثلاثة كيلومترات مربعة، مقابل نحو 50 متراً عموماً للموقع الدقيق، وبضعة أمتار أحياناً. وتطلب أن يبقى التطبيق صالحاً للاستعمال في هذه الحالة.`,
      ], list: [
        `**تُفتح الخريطة،** وفيها مساحة ملوّنة كبيرة بدل النقطة.`,
        `**الجملة واضحة:** «موقع تقريبي: أنت في مكان ما داخل هذه المنطقة».`,
        `**ما فقد معناه يتوقف:** الأثر المسجَّل، والتنبيه عند الخروج عن المسار، والمسافة إلى النقطة التالية.`,
        `**زر واحد** يشرح كيف ننتقل إلى الموقع الدقيق. ولا يتكرر عند كل فتح.`,
      ] },
      { heading: 'حزمة جولة مملوءة', body: [
        `لنسمِّ «حزمة» كل ما يحمله الهاتف من أجل جولة. إليك الحزمة التي كانت ستغيّر مشهد البداية. المثال مركّب، والنقاط تحمل حروفاً ولا وجود لها.`,
      ], list: [
        `**الاسم:** «جولة المثال، اليوم الثاني». النسخة الثالثة.`,
        `**المنطقة:** 60 كيلومتراً على 40، مع شريط المسار وشريط المخرجين.`,
        `**المستويات:** المنطقة كلها حتى المستوى 12، والشريط والمخرجان حتى المستوى 16.`,
        `**تاريخ الخريطة:** 20 ديسمبر 2026. **المصدر:** المساهمون في OpenStreetMap، وتضاريس Copernicus، ومسوحات الوكالة.`,
        `**المسار:** 48 كيلومتراً. **الطريق البديل المعروف:** تسعة كيلومترات، بين الكيلومترين 38 و42.`,
        `**المخارج:** اثنان، عند الكيلومتر 14 نحو الشمال الغربي، وعند الكيلومتر 33 نحو الجنوب الشرقي.`,
        `**نقطة الماء أ:** جرى التحقق منها في الرابع من ديسمبر 2026. **نقطة الماء ب:** في الرابع من ديسمبر 2026. **نقطة الماء ج:** لم يُتحقق منها منذ مارس 2025.`,
        `**ورقة الطوارئ:** ثلاثة أرقام هاتف، وقائمة الأشخاص التسعة، واسم من لديه الخطة.`,
        `**الحجم:** 54.2 ميغابايت، منها 47.2 للقطع المفصّلة الأربع والأربعين، و1.1 للخريطة العامة، و5.9 للباقي.`,
        `**اللغات:** العربية والفرنسية.`,
        `**من حضّرها:** سامية، في الوكالة. **اختُبرت في وضع الطيران:** يوم 22 ديسمبر 2026 على ثلاثة هواتف.`,
      ], after: [
        `سطر نقطة الماء ج هو الأكثر فائدة. لا يقول «جافة» ولا «جيدة». يقول ما تعرفه الوكالة، ومنذ متى.`,
      ] },
      { heading: 'الحزمة نفسها فارغة، للنسخ', body: [
        `انسخ هذه الأسطر في وثيقة واملأها لجولة حقيقية. الأسطر التي لا تعرف كيف تملؤها هي البداية الحقيقية للمشروع.`,
      ], list: [
        `**الاسم والنسخة:** [ ]`,
        `**المنطقة العامة:** [الطول والعرض بالكيلومتر]`,
        `**الشريط:** [العرض من كل جهة]`,
        `**المستويات:** [المنطقة حتى…، والشريط حتى…]`,
        `**مصدر الخريطة، والوثيقة التي تسمح بحفظها، والعبارة المطلوبة:** [ ]`,
        `**تاريخ الخريطة:** [ ]`,
        `**المسار والطرق البديلة المعروفة:** [بالكيلومتر]`,
        `**المخارج:** [أين تبدأ وإلى أين تؤدي]`,
        `**نقاط الماء والملاجئ:** [الاسم، تاريخ آخر تحقق، من تحقق]`,
        `**الأخطار المبلَّغ عنها:** [ما هي، التاريخ، المصدر]`,
        `**ورقة الطوارئ:** [بمن نتصل، قائمة المجموعة، من لديه الخطة]`,
        `**أماكن لا تُنشر:** [ ]`,
        `**الحجم المقيس:** [بالميغابايت]`,
        `**من حضّرها، ومتى اختُبرت في وضع الطيران، وعلى أي هواتف:** [ ]`,
      ] },
      { heading: 'شاشة الانطلاق: خمسة أسطر خضراء، أو ما ينقص', body: [
        `في الصباح لا وقت للمرشد للبحث في الإعدادات. شاشة واحدة تجيب عن السؤال: «هل يمكن قطع الشبكة؟»`,
      ], list: [
        `**الخريطة:** «الشريط كامل، 44 قطعة من 44».`,
        `**المسار والمخارج:** «موجودة، 48 كيلومتراً ومخرجان».`,
        `**نقاط الماء والملاجئ:** «ثلاث نقاط، واحدة لم يُتحقق منها منذ مارس 2025».`,
        `**ورقة الطوارئ:** «موجودة، فُتحت مرة اليوم».`,
        `**الاختبار:** «فُتح التطبيق في وضع الطيران اليوم على الساعة 07:10».`,
      ], after: [
        `حين لا يكون سطر جاهزاً، تعطي الشاشة اسم ما ينقص وحجمه وما يجب فعله: «تنقص ثلاث قطع من الشريط، بين الكيلومترين 28 و38. الحجم 3.2 ميغابايت. نزّلها الآن».`,
        `**للسطر الأخضر شكل إضافة إلى لونه:** علامة صح وكلمة. تحت الشمس يتشابه الأخضر والرمادي. ولا تقول الشاشة أبداً «انطلق بلا خطر»، بل تقول إن الحزمة كاملة.`,
      ] },
      { heading: 'اختبار وضع الطيران في سبع خطوات', body: [
        `ربع ساعة في اليوم السابق، ما دامت الشبكة موجودة لإصلاح النقص.`,
      ], preOrdered: [
        `**أغلق التطبيق** تماماً، لا الشاشة فقط.`,
        `**شغّل وضع الطيران،** ثم تأكد أن الواي فاي مقطوع أيضاً.`,
        `**افتح التطبيق من جديد.** يجب أن يُفتح من دون طلب كلمة سر.`,
        `**اذهب إلى نقطة بعيدة** من المسار لم تعرضها من قبل، وكبّر حتى آخر مستوى.`,
        `**ابحث عن اسم** بالعربية ثم بالفرنسية. افتح ورقة الطوارئ.`,
        `**اخرج** وانتظر النقطة الزرقاء. ابدأ تسجيل الأثر، وأطفئ الشاشة، وامشِ خمس دقائق، ثم أعد تشغيلها.`,
        `**أعد تشغيل الهاتف** وهو لا يزال في وضع الطيران، وافتح التطبيق مرة أخيرة.`,
      ], after: [
        `الخطوة الرابعة هي التي كانت ستكشف كل شيء في الفندق. **النظر إلى المكان الذي أنت فيه لا يختبر شيئاً:** تلك المربعات وصلت للتو عبر الشبكة.`,
      ] },
      { heading: 'متى ننبّه إلى الخروج عن المسار؟', body: [
        `لنعد إلى المسار الذي طوله 12.0 كيلومتر. عند الكيلومتر 7.3 يأخذ الماشي منعطفاً خاطئاً. قبل ذلك وبعده هو على المسار الصحيح، لكن موقعه يقفز أحياناً، خصوصاً على طول جرفين. المثال مركّب. غيّر القاعدة.`,
      ], visual: 'alertes', after: [
        `**بعد عشرة أمتار:** 17 تنبيهاً خاطئاً. يصل التنبيه الصحيح مبكراً، بعد 30 متراً، لكن من لا يزال يستمع؟ **بعد 50 متراً:** ثلاثة تنبيهات خاطئة و70 متراً. **بعد 150 متراً:** لا تنبيه خاطئ، و170 متراً في الاتجاه الخطأ. **بعد 40 متراً مع ثلاث نقاط متتالية في الخارج:** تنبيه خاطئ واحد و80 متراً.`,
        `يمكن للقاعدة أن تكون أفضل إذا قرأت الدائرة. لا تُحسب النقطة «في الخارج» إلا إذا كانت دائرتها كلها على أكثر من 40 متراً من المسار. في المشي نفسه: لا تنبيه خاطئ، و90 متراً قبل التنبيه الصحيح. عشرة أمتار إضافية من المشي، وتنبيه خاطئ أقل.`,
        `**التنبيه الحساس أكثر من اللازم يوقفه الناس في النهاية.** خطّط أيضاً لزر «هذا مقصود» يُسكته إلى أن يعود الماشي إلى المسار، ولاهتزاز يختلف عن اهتزاز الرسائل.`,
      ] },
      { heading: 'العودة إلى نقطة البداية: مسافتان لا سهم', body: [
        `مثال مركّب: المجموعة في الجهة الأخرى من وادٍ عميق. في خط مستقيم، تبعد نقطة البداية 1.4 كيلومتر. وباتباع الأثر المسجَّل عكسياً، تبعد 3.1 كيلومتر. السهم وحده يشير إلى الوادي.`,
      ], list: [
        `**يُعرض الرقمان:** «1.4 كيلومتر في خط مستقيم، و3.1 كيلومتر على أثرك المسجَّل».`,
        `**يُرسم الأثر المسجَّل** مع اتجاه العودة.`,
        `**تقول الجملة الحد:** «مُشي هذا الطريق اليوم. لا يعرف التطبيق هل ما زال صالحاً للمرور».`,
        `**الاتجاه يحتاج إلى مصدر.** يستند السهم إلى بوصلة الهاتف أو إلى الحركة. اطلب أن يقول التطبيق ذلك حين لا يعرف: «الاتجاه غير معروف. امشِ بضع خطوات في خط مستقيم».`,
        `**بعيداً عن المعدن.** انصح بالتحقق من السهم خارج السيارة، مع معلم نراه بالعين.`,
      ], after: [
        `وإذا كان في الأثر المسجَّل انقطاع، لأن الهاتف انطفأ نصف ساعة، يُعرض الانقطاع بخط منقّط. ولا يُملأ أبداً بخط مستقيم يشبه الباقي.`,
      ] },
      { heading: 'لنقطة الماء تاريخ، وللخطر أيضاً', body: [
        `بئر مرسومة على خريطة تقول إن أحداً رآها يوماً. وسؤال المرشد هو: متى، ومن؟`,
      ], list: [
        `**ثلاث معلومات لكل نقطة:** ما لوحظ، والتاريخ، والمصدر.`,
        `**«لم يُتحقق منها منذ مارس 2025»** بدل علامة خضراء بلا تاريخ.`,
        `**ملاحظة المرشد تُضاف** ولا تمحو السابقة. يبقى التاريخان مقروءين.`,
        `**للخطر نهاية صلاحية.** «ممر مغلق، أُبلغ عنه يوم 18 ديسمبر 2026، يُراجع بعد 30 يوماً».`,
        `**بدون شبكة، يُسجَّل التصحيح** في الهاتف ثم يُرسل لاحقاً، بساعة الملاحظة لا بساعة الإرسال.`,
      ], after: [
        `لا يقول التطبيق أبداً إن الماء صالح للشرب. لا وسيلة لديه لمعرفة ذلك.`,
      ] },
      { heading: 'ماذا نضع في الحقيبة', body: [
        `خمسة أشياء تُحفظ قبل الانطلاق. وعشرة أسئلة يطرحها المرشد خلال اليوم، مركّبة من أجل المثال: أقرب ماء متحقَّق منه، وبُعد المخرج، والمنحدر، والشخص الذي نتصل به. ضع علامة أمام ما تأخذه، ثم انظر أي الأسئلة يجد جواباً بدون شبكة.`,
      ], visual: 'sac', after: [
        `**الخريطة وحدها تجيب عن سؤال واحد من عشرة.** ومع ذلك هي الأثقل: 23.6 ميغابايت من 29.5. تضيف التضاريس 5.3 ميغابايت. ووزن الثلاثة الباقية معاً 0.6 ميغابايت، وتجيب وحدها عن خمسة أسئلة.`,
        `ثلاثة أسئلة تحتاج إلى شيئين معاً. «يميناً أم يساراً هنا؟» يحتاج إلى الخريطة والمسار. و«كم بقي من الصعود؟» يحتاج إلى التضاريس والمسار. و«في أي جهة الملجأ؟» يحتاج إلى الخريطة والنقاط. وبالأشياء الخمسة: عشرة من عشرة. حقيبة الشكل فيها خريطة الشريط وحده، أما الحزمة المملوءة أعلاه فتضيف الخريطة العامة والمخرجين، ومن هنا حجمها.`,
        `**ورقة الطوارئ لا تتصل بأحد.** إنها تعطي الأرقام وقائمة المجموعة واسم من لديه الخطة. بدون شبكة، لا تخرج من التطبيق أي مكالمة ولا أي رسالة. المهم يُحضَّر قبل ذلك: خطة متروكة عند شخص، مع ساعة العودة.`,
      ] },
      { heading: 'البطارية: نعدّ ما يستهلكها', body: [
        `لا نعطي أي مدة: إنها تتوقف على الهاتف وعمره والبرد والشاشة. لكن يمكن أن نعدّ ما يطلبه التطبيق.`,
      ], list: [
        `**المواقع.** تقول وثائق Android إن الدقة الأعلى والتكرار الأكبر والتأخير الأقصر تستهلك بطارية أكثر. في مشينا الذي دام ثلاث ساعات و20 دقيقة: 12001 طلب بمعدل طلب كل ثانية، و801 بمعدل طلب كل 15 ثانية.`,
        `**الشاشة.** شاشة داكنة تنطفئ بسرعة وتعود بلمسة إلى الخريطة نفسها.`,
        `**البحث عن الشبكة.** اقترح وضع الطيران عند الانطلاق. يمكن أن يستمر تحديد الموقع، فتحقّق من ذلك على هواتفك.`,
        `**الإيقاع يتكيّف:** نقاط أقل عند التوقف أو في خط مستقيم، ونقاط أكثر حين يتعرّج المسار.`,
        `**عتبة تختارها الوكالة.** «البطارية 20 في المئة: ينتقل الأثر المسجَّل إلى نقطة كل دقيقة. تبقى الخريطة متاحة».`,
      ], after: [
        `ومعها بطارية احتياطية مشحونة ومجرَّبة في حقيبة المرشد. هذا سطر في قائمة الانطلاق، لا وظيفة في التطبيق.`,
      ] },
      { heading: 'مجموعة واحدة وعدة هواتف', body: [
        `إذا كان هاتف واحد يحمل الخريطة، فضياعه أو كسره يعني ضياع الخريطة.`,
      ], list: [
        `**الحزمة نفسها على ثلاثة هواتف** على الأقل: المرشد، ومرافق ثانٍ، وشخص ثالث.`,
        `**رقم النسخة معروض بحجم كبير** للمقارنة بنظرة: النسخة نفسها على كل الهواتف.`,
        `**تنتقل الحزمة من هاتف إلى آخر** بدون إنترنت، بالمشاركة القريبة أو في ملف، ما دامت رخصة الخريطة تسمح بذلك.`,
        `**هاتف واحد يسجّل الأثر.** والهواتف الأخرى توفّر بطاريتها.`,
      ], after: [
        `**هل نرى الآخرين على الخريطة بدون شبكة؟** ليس عبر الإنترنت، فهو غير موجود. ولا يجوز أن يترك التطبيق على الشاشة نقطة قديمة بلا ساعتها. «كريم، شوهد هنا على الساعة 10:40» عبارة صادقة. أما نقطة زرقاء بلا ساعة فليست كذلك.`,
      ] },
      { heading: 'قراءة الموقع بصوت عالٍ: صيغة واحدة', body: [
        `يبقى الصوت، ما إن يلتقط هاتف الشبكة أو يلتقي الناس. لكن يجب أن يقصد المتكلم والمستمع الشيء نفسه.`,
        `يمكن كتابة المكان الواحد بالدرجات مع أرقام عشرية، أو بالدرجات والدقائق. لنأخذ نقطة مخترعة من أجل الحساب، بالدرجات العشرية: خط العرض 24.4530 شمالاً، وخط الطول 8.2140 شرقاً. يكتب أحدهم الأرقام نفسها على أنها درجات ودقائق: 24 درجة و45.30 دقيقة شمالاً، وثماني درجات و21.40 دقيقة شرقاً.`,
      ], list: [
        `**الخطأ نحو الشمال:** 33.6 كيلومتر. **ونحو الشرق:** 14.5 كيلومتر.`,
        `**في المجموع: 37 كيلومتراً،** مع أن الأرقام نُسخت بلا أي خطأ.`,
      ], after: [
        `**اختر صيغة واحدة للشركة كلها** ولا تعرض غيرها. الدرجات العشرية، بأربعة أرقام بعد الفاصلة، تناسب الاستعمال الموصوف هنا.`,
        `**شاشة «اقرأ موقعي»** تعرض الأرقام بحجم كبير جداً، في مجموعات، مع كلمة «شمال» وكلمة «شرق» والساعة ونصف قطر عدم اليقين. ومن يستمع يعيد ما سمعه. في العربية تحافظ الأرقام على ترتيبها، ولكل عدد سطره: الإحداثية التي يقسمها اتجاه الكتابة إلى نصفين إحداثية خاطئة.`,
      ] },
      { heading: 'العربية والفرنسية والإنجليزية والأمازيغية: مكان واحد وكتابات عديدة', body: [
        `للمكان الواحد اسم رسمي، واسم يستعمله أهله، وعدة طرق لكتابته بالحروف اللاتينية.`,
      ], list: [
        `**احتفظ بالاسم الرسمي** وأضف الأسماء الأخرى بجانبه مع لغتها. لا تستبدل أي اسم.`,
        `**البحث يجدها كلها:** بالهمزة وبدونها، وبالواصلة وبدونها، وبالكتابة العربية واللاتينية.`,
        `**للأمازيغية مكانها،** بحروف تيفيناغ أو بالحروف اللاتينية حسب ما تقرؤه فرقك. اسأل شخصاً يتكلم لهجة المكان، ولا تترجم اسماً بنفسك.`,
        `**خطوط الكتابة تُحفظ** مع الخريطة. حروف تيفيناغ بلا خطها تظهر مربعات فارغة.`,
        `**تغيير اللغة ممكن بدون شبكة.** نصوص اللغات المختارة موجودة في الهاتف.`,
      ], after: [
        `للشاشات من اليمين إلى اليسار وللأرقام، انظر [التطبيق بالعربية والفرنسية](${L.langues}). وللخرائط قاعدة خاصة: الواجهة تنقلب، والخريطة لا تنقلب أبداً. الشرق يبقى على اليمين.`,
      ] },
      { heading: 'تحت الشمس، بالقفازات، وبيد واحدة', body: [
        `ننظر إلى الشاشة ثلاث ثوانٍ ونحن نمشي، في منتصف النهار.`,
      ], list: [
        `**وضع «شمس قوية»:** خلفية فاتحة، وخطوط سميكة، وأسماء بالأسود، ولا ألوان باهتة.`,
        `**أزرار قليلة وكبيرة جداً** في أسفل الشاشة، في متناول الإبهام.`,
        `**التكبير بزر،** لا بإصبعين فقط.`,
        `**يُعرف الخط من شكله:** متصل للمسار المخطط، ومنقّط للأثر المسجَّل، ومتقطّع للمخرج. واللون يأتي إضافة.`,
        `**لا يُقفل التطبيق** خلف صفحة دخول.`,
      ], after: [
        `جرّبه مع من سيستعمله، في الخارج، في أشد ساعات النهار ضوءاً.`,
      ] },
      { heading: 'تحديث الخريطة، لكن ليس أثناء الجولة', body: [
        `الخريطة تشيخ. لكن الخريطة التي تتغير في منتصف جولة أسوأ: هاتفان في المجموعة نفسها لا يُظهران الشيء نفسه.`,
      ], list: [
        `**تاريخ الخريطة معروض** على شاشة الانطلاق وفي طرف الخريطة.`,
        `**التحديث عبر الواي فاي،** عند الطلب، مع إعلان حجمه مسبقاً.`,
        `**تُثبَّت النسخة الجديدة بجانب القديمة.** وتُحذف القديمة حين تكتمل الجديدة ويُتحقق منها.`,
        `**الجولة التي بدأت تحتفظ بنسختها** حتى النهاية.`,
        `**الحزمة القديمة تُفتح دائماً،** مع جملة: «خريطة 20 ديسمبر 2026. توجد نسخة أحدث».`,
      ] },
      { heading: 'مواقع الأشخاص والأماكن الهشة', body: [
        `شيئان لا يُرسلان من دون تفكير.`,
      ], list: [
        `**الأثر المسجَّل لشخص هو له أولاً.** يبقى في الهاتف. ولا يُرسل إلا إذا اختار الشخص ذلك، جولة بجولة.`,
        `**وله نهاية.** تحدد الشركة مدة وتكتبها، ثم يحذف التطبيق.`,
        `**لا خريطة مباشرة للمرشدين** لمراقبة عملهم. وأسطول السيارات شأن أداة أخرى بقواعد أخرى.`,
        `**النقوش الصخرية والأعشاش وآبار العائلات:** لا موقع دقيقاً على خريطة عامة. منطقة واسعة، أو لا شيء.`,
        `**خريطتان:** خريطة المرشدين بالموقع الدقيق، وخريطة الجمهور مموّهة قبل التصدير، لا عند العرض.`,
        `**والصور أيضاً.** قد تحتوي الصورة المشتركة على الموقع. يزيله التطبيق منها.`,
      ], after: [
        `اسأل السلطات والسكان المعنيين عمّا يجوز إظهاره. الموقع المنشور لا يُسترجع.`,
      ] },
      { heading: 'ما يقترحه الذكاء الاصطناعي وما لا يقرره', body: [
        `يحضّر مسوّدة، ويصادق عليها شخص يعرف الميدان.`,
      ], list: [
        `**قراءة دفتر قديم أو رسالة صوتية من مرشد** واقتراح نقاط، ومع كل نقطة علامة استفهام إلى أن يُتحقق منها.`,
        `**تسمية الصور** انطلاقاً من الأثر المسجَّل والساعة.`,
        `**تلخيص اليوم:** المسافة، والتوقفات، والتصحيحات المطلوبة على الخريطة.`,
        `**العثور على مسار مشابه** في أرشيفك: الطول نفسه، والصعود نفسه، والفصل نفسه.`,
      ], after: [
        `**ثلاثة أشياء يجب ألا يفعلها.** أن يخترع طريقاً أو نقطة ماء. أن يعلن أن ممراً بلا خطر. أن يختار المسار وحده. وقِس أيضاً ما يفهمه من مرشديك: خمسون رسالة صوتية حقيقية فيها أسماء أماكنك.`,
        `يمكن أن يعمل [ذكاء اصطناعي خاص](${L.ai}) على خوادمك، فلا تذهب نقاطك وآثارك المسجَّلة إلى مكان آخر. وهو يعمل في المكتب، قبل الجولة وبعدها، لا في وسط الصحراء.`,
      ] },
      { heading: 'النسخة الأولى: منطقة واحدة وحزمة واحدة', body: [
        `ابدأ بما كان سيغيّر مشهد اليوم الثاني.`,
      ], preOrdered: [
        `**منطقة واحدة وجولة واحدة،** تُختاران مع مرشد.`,
        `**حزمة واحدة** تُحضَّر في المكتب وتُنزَّل عبر الواي فاي.`,
        `**الموقع مع دائرته** على الخريطة المحفوظة.`,
        `**الأثر المسجَّل والعودة،** مع المسافتين.`,
        `**النقاط،** مع تواريخها.`,
        `**شاشة الانطلاق والاختبار في وضع الطيران.**`,
      ], after: [
        `يمكن أن ينتظر الباقي: التنبيه عند الخروج عن المسار، ومقطع الصعود، وحساب مسار جديد، والذكاء الاصطناعي، ونسخة الجمهور. ثلاث خرجات حقيقية ستقول بماذا نواصل.`,
      ] },
      { heading: 'ثمانية أخطاء نبحث عنها في العرض', body: [
        `اطلب رؤية كل حالة منها على الشاشة، في وضع الطيران.`,
      ], list: [
        `**عرض يُقدَّم على واي فاي المكتب.**`,
        `**نقطة بلا دائرة،** أو دائرة لا يتغير حجمها أبداً.`,
        `**«تم تنزيل الخريطة»** من دون ذكر المستوى ولا التاريخ.`,
        `**خريطة تظهر بلا أسماء،** لأن خطوط الكتابة بقيت على الخادم.`,
        `**صفحة دخول** عند أول تشغيل بدون شبكة.`,
        `**علامة خضراء** على نقطة ماء بلا تاريخ.`,
        `**سهم نحو البداية** من دون المسافة على الأثر المسجَّل.`,
        `**لا أحد يعرف** من أين تأتي الخريطة ولا أي وثيقة تسمح بحفظها.`,
      ] },
      { heading: 'الشهر الأول: ما الذي نعدّه', body: [
        `لا نعلن أي مكسب. عُدّ ما يحدث، جولة بجولة.`,
      ], list: [
        `**الحزم التي حُضّرت واختُبرت** في وضع الطيران قبل الانطلاق، من مجموع مرات الانطلاق.`,
        `**المربعات الناقصة التي صودفت** في الطريق، مع مكانها.`,
        `**التنبيهات التي أوقفها المرشدون،** والسبب.`,
        `**النقاط التي صُحّحت،** وكم استغرق وصول التصحيح إلى الحزمة التالية.`,
      ], after: [
        `أضف سؤالاً للمرشدين: «متى أخرجتم الخريطة الورقية؟» الجواب يقول ما عجزت الشاشة عن إظهاره.`,
      ] },
      { heading: 'اثنتا عشرة جملة لدفتر الشروط', body: [
        `يمكن التحقق من كل جملة والهاتف في اليد. أما بنية الوثيقة، فانظر [دفتر الشروط](${L.cahier}).`,
      ], preOrdered: [
        `بعد إعادة تشغيل الهاتف في وضع الطيران، يُفتح التطبيق على خريطة الجولة من دون صفحة دخول.`,
        `خريطة الشريط متاحة حتى المستوى المكتوب في الحزمة، في كل نقطة من المسار.`,
        `مصدر الخريطة ورخصتها وتاريخها مقروءة بدون شبكة.`,
        `وثيقة مكتوبة تسمح بحفظ الخريطة في الهواتف.`,
        `يُعرض الموقع دائماً مع دائرته، أو لا يُعرض.`,
        `الموقع القديم رمادي ويحمل ساعته.`,
        `على مسار مقيس طوله 12.0 كيلومتر، لا يتجاوز فرق الطول المعروض القيمة المتفق عليها.`,
        `يستمر الأثر المسجَّل والشاشة مطفأة، مع علامة ظاهرة وزر توقف.`,
        `تعرض العودة المسافة في خط مستقيم والمسافة على الأثر المسجَّل.`,
        `لا تُعرض نقطة ماء ولا ملجأ ولا خطر بلا تاريخ ومصدر.`,
        `التنزيل المقطوع يُستأنف من حيث توقف، ولا يُحسب كاملاً.`,
        `لا يُرسل أي موقع من دون فعل من الشخص.`,
      ] },
      { heading: 'استلام التطبيق على مسار تعرفه', body: [
        `في قاعة الاجتماعات شبكة وسقف ولا جرف فيها. الاستلام يكون في الخارج.`,
      ], list: [
        `**اختر مساراً معروفاً** قيس طوله بطريقة أخرى.`,
        `**خذ هاتفين من طرازين مختلفين:** iPhone وهاتف Android متواضع إذا كان لدى فرقك النوعان.`,
        `**اقطع الشبكة منذ الانطلاق،** وأعد تشغيل أحد الهاتفين في الطريق.`,
        `**أخطئ عمداً** عند مفترق وعُدّ الأمتار قبل التنبيه.`,
        `**اقطع تنزيلاً** في اليوم السابق واقرأ ما تقوله شاشة الانطلاق.`,
        `**ارفض الموقع الدقيق** على أحد الهاتفين.`,
        `**قارن عند العودة:** الطول المعروض، والانقطاعات في الأثر المسجَّل، والنقاط الموضوعة في غير مكانها.`,
      ], after: [
        `لتنظيم الاختبار وتسجيل العيوب، انظر [دفتر الاستلام](${L.recette}).`,
      ] },
      { heading: 'اثنتا عشرة حالة: ماذا يفعل التطبيق وماذا يقرأ الشخص', body: [
        `في كل حالة: الفعل، ثم الجملة المعروضة.`,
      ], list: [
        `**يتأخر أول موقع.** يواصل التطبيق البحث. «البحث منذ 40 ثانية. انتقل إلى مكان مكشوف».`,
        `**الموقع تقريبي.** يتوقف تسجيل الأثر والتنبيه. «أنت في مكان ما داخل هذه المنطقة».`,
        `**تمشي المجموعة على طول جرف.** تتسع الدائرة وينتظر التنبيه. «الدقة أقل هنا: 30 متراً».`,
        `**الخريطة ناقصة هنا.** تحلّ محلها الخريطة العامة. «لا تفاصيل لهذه المنطقة. خريطة عامة بتاريخ 20 ديسمبر 2026».`,
        `**تمتلئ الذاكرة أثناء التنزيل.** لا يُحذف شيء تلقائياً. «ينقص 12 ميغابايت. اختر ما يمكن حذفه».`,
        `**ينقطع التنزيل في منتصفه.** سيُستأنف. «الحزمة ناقصة: 21 قطعة من 44. لا تنطلق بهذه النسخة».`,
        `**البطارية ضعيفة.** يبطؤ الإيقاع. «البطارية 20 في المئة. نقطة كل دقيقة. تبقى الخريطة متاحة».`,
        `**أُخذ منعطف خاطئ.** يهتز الهاتف. «أنت على 60 متراً من المسار. المفترق خلفك».`,
        `**ممر مغلق.** يسجّله المرشد مع التاريخ. «أُبلغ عن إغلاق الممر اليوم. الطريق البديل المحفوظ: تسعة كيلومترات».`,
        `**الخريطة قديمة.** تُفتح مع ذلك. «خريطة مارس 2025. تأكد مع شخص من أهل المكان».`,
        `**يُعاد تشغيل الهاتف بدون شبكة.** يُستأنف الأثر ويظهر الانقطاع. «توقف التسجيل من 11:05 إلى 11:20».`,
        `**رُفض الإذن.** تُقرأ الخريطة بلا نقطة. «تحديد الموقع متوقف. تبقى الخريطة والنقاط مقروءة».`,
      ], after: [
        `وحالة أخيرة: تغيير اللغة بدون شبكة. تنتقل الشاشة إلى العربية فوراً، وأسماء الخريطة كذلك، لأن كل شيء موجود في الهاتف.`,
      ] },
      { heading: 'أربعة عشر مصطلحاً للحديث مع الفريق التقني', body: [
        `جملة واحدة لكل مصطلح.`,
      ], list: [
        `**GNSS:** الاسم العام لأنظمة تحديد الموقع بالأقمار الصناعية، ومنها GPS وGalileo.`,
        `**المربع (tile):** جزء مربع من الخريطة.`,
        `**مستوى التكبير:** درجة تقطيع الخريطة؛ مستوى إضافي يعني أربعة أضعاف المربعات.`,
        `**المربع المتجهي:** مربع يحتوي على خطوط وأسماء يرسمها الهاتف.`,
        `**النقطي (raster):** خريطة أو تضاريس محفوظة كصورة، نقطة بنقطة.`,
        `**PMTiles:** صيغة تجمع كل مربعات الخريطة في ملف واحد.`,
        `**MBTiles:** صيغة أخرى من ملف واحد للمربعات، على شكل قاعدة بيانات صغيرة.`,
        `**GPX:** صيغة مفتوحة لتبادل النقاط والمسارات والآثار المسجَّلة.`,
        `**السياج الجغرافي (geofence):** حد على الخريطة يطلق فعلاً عند عبوره.`,
        `**WGS 84:** النظام المرجعي الذي يعطي فيه GPS إحداثياته.`,
        `**الدقة الأفقية:** نصف قطر الدائرة حول النقطة، بالمتر.`,
        `**نموذج الارتفاعات الرقمي:** شبكة من الارتفاعات.`,
        `**ذكر المصدر (attribution):** السطر الذي يسمّي مصدر الخريطة.`,
        `**ODbL:** رخصة بيانات OpenStreetMap.`,
      ] },
      { heading: 'أفضل الشركات لإنشاء تطبيق GPS أو تطبيق مشي في الجزائر', body: [
        `هذه الصفحة لا ترتّب أحداً. ابدأ من قوائم تذكر مصادرها، واحتفظ بثلاث شركات، واطرح على كل منها الأسئلة نفسها.`,
      ], list: [
        `[شركات تطوير التطبيقات في الجزائر](${L.topapp})`,
        `[تطوير تطبيقات الهاتف في الجزائر](${L.entmob})`,
        `[البرمجيات حسب الطلب في الجزائر](${L.sm})`,
        `[تطوير SaaS في الجزائر](${L.saas})، إذا أردت بيع هذا التطبيق لغيرك`,
      ], after: [
        `لم تتحقق هذه القوائم من خبرة هذه الشركات في الخرائط بدون إنترنت. إليك ستة أسئلة تُطرح عليها كلها، وشركتنا منها. **اطلب وثيقة أو شاشة، لا وعداً.**`,
      ], ordered: [
        `**«من أين تأتي الخريطة، وأي وثيقة تسمح لنا بحفظها في الهاتف؟»**`,
        `**«أروني التطبيق بعد إعادة تشغيل الهاتف في وضع الطيران، في مكان لم يُعرض من قبل.»**`,
        `**«كم تزن منطقتنا، وحتى أي مستوى، وكيف قستم ذلك؟»**`,
        `**«أي طول تعرضون على مسار قسناه نحن؟»**`,
        `**«ماذا تقول الشاشة حين لا يكون الموقع مؤكداً؟»**`,
        `**«من يستطيع أن يعيد صنع ملف الخريطة بعد سنة، وبماذا؟»**`,
      ] },
      { heading: 'Symloop وجولاتكم', body: [
        `Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. تبني برمجيات حسب الطلب وتطبيقات iOS وAndroid ومنصات ويب وحلول SaaS وأنظمة ذكاء اصطناعي، منها الذكاء الاصطناعي الخاص على خوادم الزبون أو في أوروبا.`,
      ], list: [
        `**نطاق مكتوب قبل البدء.** يمكن أن تدخله الجمل الاثنتا عشرة في هذه الصفحة كما هي.`,
        `**عرض كل أسبوعين.** اطلب أن يكون في وضع الطيران.`,
        `**الشيفرة والحسابات باسم الزبون.** إذا أردت قاعدة أخرى، فاطلب كتابتها في النطاق.`,
        `**تقييم 5.0 على Clutch،** يُقرأ في مصدره.`,
      ], after: [
        `تعال بحزمة مملوءة باليد وبقائمة نقاط الماء مع تواريخها. انظر [تطوير البرمجيات](${L.soft}) و[تطبيقات الهاتف](${L.mobile})، ثم [اكتب إلينا](${L.contact}).`,
      ] },
      { heading: 'اثنا عشر سؤالاً عن GPS والخرائط بدون إنترنت', faq: [
        { q: 'هل يعمل GPS بدون إنترنت؟', a: `يستقبل الهاتف إشارات تبثها الأقمار الصناعية، ولا يحتاج إلى الإنترنت لذلك. يحتاج إلى سماء مكشوفة، وقد يستغرق أول موقع عدة دقائق. أما الخريطة حول النقطة فأمر آخر: يجب أن تكون محفوظة. تحقّق من الاثنين في وضع الطيران.` },
        { q: 'لماذا الخريطة رمادية؟', a: `لأن مربعات هذه المنطقة، بهذا المستوى من التفاصيل، ليست في الهاتف، ولا توجد شبكة لطلبها. النقطة صحيحة والرسم غائب.` },
        { q: 'هل يمكن استعمال خرائط Google بدون إنترنت في تطبيقنا؟', a: `شروط Google Maps Platform، التي قُرئت يوم 30 ديسمبر 2026، تمنع حفظ محتواها إلا في الحالات المسموح بها صراحة. اقرأها مع المطوّر قبل الاختيار. ولتطبيق خرائط Google وظيفته الخاصة بدون إنترنت، وتوضّح صفحة المساعدة أنها غير متاحة في بعض البلدان أو المناطق. جرّبها على هاتفك.` },
        { q: 'هل يمكن استعمال OpenStreetMap بدون إنترنت؟', a: `البيانات نعم، مع ذكر المصدر واحترام الرخصة. أما خادم الصور tile.openstreetmap.org فلا: قاعدته تمنع الاستعمال بدون إنترنت. لذلك نصنع ملفنا أو نمرّ عبر مزوّد يسمح بذلك.` },
        { q: 'كم تزن خريطة منطقة؟', a: `في حسابنا، يزن مستطيل من 60 كيلومتراً على 40 ما قدره 11.1 ميغابايت حتى المستوى 14، و161.0 ميغابايت حتى المستوى 16، إذا كان وزن المربع 15 كيلوبايت. وشريط بدل المستطيل: 23.6 ميغابايت. قِس بخريطتك.` },
        { q: 'هل يعمل في وضع الطيران؟', a: `نعم، إذا بُني لذلك وكانت الحزمة كاملة. اختبره بعد إغلاقه وفتحه، وبعد إعادة تشغيل الهاتف.` },
        { q: 'على iPhone وعلى Android؟', a: `على الاثنين. تختلف قواعد تحديد الموقع في الخلفية، وتختلف النصوص التي تُحضَّر لمتاجر التطبيقات. خطّط لاختبارات على الاثنين.` },
        { q: 'هل يستهلك بطارية كثيرة؟', a: `يتوقف ذلك على عدد المواقع المطلوبة وعلى الشاشة والهاتف. عُدّ الطلبات، وقِس في خرجة حقيقية، وخذ بطارية احتياطية.` },
        { q: 'ما هي الدقة؟', a: `يذكر الموقع الرسمي الأمريكي لنظام GPS نحو 4.9 متر لهاتف تحت سماء مكشوفة، وأقل من ذلك دقةً قرب المباني والجسور والأشجار. على التطبيق أن يُظهر نصف القطر في تلك اللحظة، لا متوسطاً.` },
        { q: 'هل يستطيع طلب النجدة بدون شبكة؟', a: `لا. لا يرسل التطبيق مكالمة ولا رسالة حين لا تكون للهاتف شبكة. تقول ورقة الطوارئ بمن نتصل حين تعود الشبكة، ومن لديه خطتكم. اتركوا هذه الخطة عند شخص قبل الانطلاق.` },
        { q: 'هل يمكن عرض الأسماء بالعربية والأمازيغية؟', a: `نعم، إذا حُفظت الأسماء وخطوط الكتابة مع الخريطة. احتفظ بالاسم الرسمي وبالكتابة المحلية، واطلب من أهل المكان مراجعة الأسماء.` },
        { q: 'من أين نبدأ؟', a: `املأ الحزمة الفارغة في هذه الصفحة لجولة واحدة. ثم خذ تطبيقاً جاهزاً وأجرِ الاختبار ذا الخطوات السبع. ما لا يستطيع فعله هو بداية دفتر شروطك.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: '«كان يعمل في الفندق» لا يثبت شيئاً.' },
      { after: 7, text: 'الشريط يحمي الخطة، والخريطة العامة تحمي تغيير الخطة.' },
      { after: 19, text: 'التنبيه الحساس أكثر من اللازم يوقفه الناس في النهاية.' },
    ],
    cta: { eyebrow: 'جولاتكم ونقاطكم ولغاتكم', title: 'هل تصمد خريطتكم حين تتوقف الشبكة؟', body: 'أرسلوا إلينا حزمة جولة مملوءة بنموذج هذه الصفحة، وقائمة ما لا يُظهره تطبيقكم الحالي. Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. نطاق مكتوب قبل البدء، وعرض كل أسبوعين، والشيفرة والحسابات باسمكم.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.carte, kind: 'خريطة', name: 'الخريطة التفاعلية ونظم المعلومات الجغرافية' },
      { href: L.horsligne, kind: 'ميدان', name: 'إدخال البيانات بدون شبكة وإرسالها لاحقاً' },
      { href: L.sahara, kind: 'أسفار', name: 'وكالة السياحة الصحراوية: الحجز على الإنترنت' },
      { href: L.adresse, kind: 'معالم', name: 'التوصيل بلا عنوان: النقطة والمعلم' },
      { href: L.recette, kind: 'اختبارات', name: 'دفتر الاستلام، مثال مملوء' },
      { href: L.topapp, kind: 'قائمة بمصادرها', name: 'تطوير التطبيقات في الجزائر' },
    ] },
  },
};

const KEYWORDS = "application gps hors ligne, application carte hors ligne, gps sans internet, application randonnée, application gps randonnée, carte hors ligne algérie, application sahara, trace gpx, offline gps app, offline maps app, hiking gps app, gps without internet, offline map app development Algeria, تطبيق خرائط بدون انترنت, تطبيق gps بدون انترنت, الخرائط بدون إنترنت, تحديد الموقع بدون إنترنت";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}

export async function getStaticProps({ locale }) {
  return { props: { ...(await serverSideTranslations(locale, ['common'])) } };
}
