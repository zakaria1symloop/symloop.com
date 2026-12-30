import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/logiciel-rfid-algerie-2027-inventaire-tracabilite-etiquettes-lecteurs-rfid-ou-code-barre.mjs';

const SLUG = 'logiciel-rfid-algerie-2027-inventaire-tracabilite-etiquettes-lecteurs-rfid-ou-code-barre';
const FIGURES = ['question', 'autour', 'fenetre', 'sac', 'vie'];
const DATE = '2026-12-24';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  pointeuseList: '/pointeuse-controle-acces-algerie/',
  surMesure: '/developpement-logiciel-sur-mesure-algerie/',
  info: '/entreprises-informatiques-algerie/',
  mobiles: '/entreprises-developpement-application-mobile-algerie/',
  stockList: '/logiciels-gestion-de-stock-algerie/',
  autoList: '/automatisme-industriel-algerie/',
  erpList: '/logiciels-erp-algerie/',
  gedList: '/logiciels-ged-algerie/',
  stock: '/blog/stock-faux-dans-l-application-algerie-2027-journal-de-mouvements-reservations-inventaire-tournant-multi-depots-hors-ligne-ce-qu-on-construit/',
  entrepot: '/blog/comment-organiser-un-entrepot-de-stockage-algerie-2027-adressage-classement-abc-chemin-de-preparation-erreurs-de-preparation-logiciel-wms/',
  casiers: '/blog/on-a-perdu-400-casiers-et-personne-ne-sait-chez-qui-emballages-consignes-application-algerie-2027-solde-par-client-caution-inventaire-relances/',
  pressing: '/blog/logiciel-pressing-algerie-2027-application-tickets-suivi-des-articles-retrait-livraison-a-domicile/',
  hotel: '/blog/logiciel-de-gestion-hoteliere-algerie-2027-planning-des-chambres-reservations-sans-double-vente-arrivees-departs-menage-cloture-de-nuit/',
  boutique: '/blog/logiciel-boutique-pret-a-porter-magasin-de-vetements-algerie-2027-stock-par-taille-et-couleur-echanges-mise-de-cote-instagram-fin-de-saison/',
  biblio: '/blog/logiciel-gestion-bibliotheque-algerie-2027-catalogue-prets-retours-inventaire-ecole-universite/',
  location: '/blog/logiciel-location-de-materiel-engins-algerie-2027-planning-de-disponibilite-etat-des-lieux-photo-compteur-d-heures-facturation-taux-utilisation/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  api: '/blog/integrer-logiciel-existant-api-algerie-2027-comptabilite-erp-caisse-webhooks-exports-sans-api/',
  iot: '/blog/entreprise-iot-algerie-2027-choisir-un-integrateur-iot-ligne-pilote-coupure-reseau-arrets-par-cause/',
  imprimer: '/blog/imprimer-factures-tickets-etiquettes-depuis-votre-application-algerie-2027-pdf-bilingue-imprimante-thermique-numerotation/',
  elevage: '/blog/elevage-connecte-suivi-betail-algerie-2026/',
  hopital: '/blog/logiciel-hopital-clinique-algerie-2027-dossier-patient-admissions-bloc-facturation-des-sejours/',
  pointeuse: '/blog/pointeuse-biometrique-logiciel-presence-algerie-2027-controle-d-acces-pointage-mobile-releve-d-heures-sans-ressaisie/',
  roles: '/blog/roles-droits-journal-d-audit-application-algerie-2027-qui-voit-quoi-qui-modifie-quoi-qui-a-change-ce-prix-acces-par-agence-approbations/',
  cahier: '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/',
  lots: '/blog/le-lot-qui-expire-en-premier-est-au-fond-tracabilite-par-lot-application-algerie-2027-reception-fefo-quarantaine-rappel-ce-qu-on-construit/',
  // official pages, read on 24 December 2026
  rainFaq: 'https://therainalliance.org/faqs/',
  rainBook: 'https://therainalliance.org/wp-content/uploads/2022/10/What_is_RAIN_RFID_-_Summer_2021-1.pdf',
  rainLessons: 'https://therainalliance.org/wp-content/uploads/2021/04/RAIN_RFID_Lessons_learned_from_the_field.pdf',
  rainPhones: 'https://therainalliance.org/rain-in-smartphones/',
  gs1: 'https://ref.gs1.org/standards/tds',
  aNfc: 'https://developer.android.com/develop/connectivity/nfc',
  apple: 'https://developer.apple.com/documentation/corenfc',
  zebraIot: 'https://zebradevs.github.io/rfid-ziotc-docs/controlling_operating_modes/index.html',
  zebraSdk: 'https://techdocs.zebra.com/dcs/rfid/android/2-0-5-292/tutorials/rfiddevguide/',
};

const CONTENT = {
  fr: {
    kind: 'RFID · Étiquettes, lecteurs, passages, inventaire, traçabilité, linge · Algérie · 2027',
    title: 'Logiciel RFID en Algérie (2027) : inventaire, traçabilité, étiquettes et lecteurs, et quand un code-barres suffit',
    dek: 'Un logiciel RFID commence là où le lecteur s’arrête. Le lecteur donne une liste de numéros, trop longue, avec des répétitions et des trous. Le logiciel dit quelles pièces sont passées, lesquelles manquent et lesquelles n’avaient rien à faire là. Voici comment on y arrive, avec un sac de 24 pièces de linge.',
    publishedAt: 'Décembre 2026', readTime: '24 min de lecture', author: 'Symloop', about: ['Logiciel RFID', 'Inventaire RFID', 'Traçabilité RFID', 'Étiquette RFID', 'Lecteur RFID', 'RFID ou code-barres', 'RFID et NFC', 'Gestion du linge', 'Logiciel blanchisserie', 'RFID en Algérie'],
    intro: [
      `**Un logiciel RFID a un seul travail difficile : transformer un bruit de numéros en une réponse que l’on peut signer.** Lire des étiquettes est la partie facile. Un lecteur sorti de sa boîte sait le faire. Ce qu’il ne sait pas dire, c’est si la liste est la bonne.`,
      `Vous êtes peut-être le patron dont l’inventaire dure des jours et devient faux le lendemain matin : linge, vêtements, outils, matériel d’hôpital, entrepôt. Ou bien vous avez déjà acheté des étiquettes et un lecteur, et vous regardez défiler des chiffres sans savoir qu’en faire. Ou vous êtes responsable informatique, et l’on vous demande de « brancher le RFID » sur un logiciel de stock. Cette page est pour vous trois.`,
      `**Ce que cette page ne fait pas.** Elle ne donne ni prix, ni délai, ni taux de lecture promis, ni conseil juridique, et elle ne classe aucun produit. La blanchisserie, ses hôtels et tous leurs nombres sont un exemple construit. Quand nous disons comment se comporte une étiquette ou un lecteur, nous renvoyons à une page officielle, lue en décembre 2026.`,
    ],
    sections: [
      { heading: 'Vingt-quatre pièces, et une phrase : « il en manque »', body: [
        `Voici une scène construite pour l’exemple. Une blanchisserie industrielle lave les draps, les serviettes et les nappes de plusieurs hôtels. Lundi, un sac part propre : 12 draps, 8 serviettes et 4 nappes, soit 12 + 8 + 4 = 24 pièces. Jeudi, il revient sale, dans un chariot, avec onze autres sacs.`,
        `L’hôtel appelle : « Il en manque. » La blanchisserie répond : « Vous nous avez rendu ça. » Personne ne ment. Personne ne sait. Qui va ouvrir un sac de draps sales, sortir chaque pièce, chercher l’étiquette, viser le code-barres, et recommencer onze fois ?`,
        `Alors quelqu’un achète des étiquettes RFID et un lecteur. On passe le lecteur devant le sac fermé. L’écran affiche 24. Tout le monde respire.`,
        `Et pourtant, dans ce sac, deux pièces manquent. Deux autres viennent d’un hôtel voisin. 22 + 2 = 24. **Le compte est juste. Le sac est faux.** C’est toute la différence entre acheter un lecteur et avoir un logiciel. Gardez ce sac en tête, nous l’ouvrirons plus bas.`,
      ] },
      { heading: 'Un système RFID, en mots simples', body: [
        `RFID veut dire identification par radio. Oubliez le sigle. Un système RFID, ce sont quatre objets qui se parlent.`,
      ], preOrdered: [
        `**L’étiquette.** On dit aussi puce RFID, ou tag RFID. C’est une puce minuscule et une petite antenne, collées, cousues ou moulées. La plupart n’ont pas de pile : elles se réveillent avec l’énergie du lecteur, comme l’explique [la foire aux questions de la RAIN Alliance](${L.rainFaq}).`,
        `**L’antenne.** Elle envoie l’onde et écoute la réponse. Sa place compte plus que sa marque.`,
        `**Le lecteur RFID.** Il pose la question « qui est là ? » sans arrêt, et note chaque réponse.`,
        `**Le logiciel.** Il sait que ce numéro est un drap, à qui il appartient, où il devrait être. Sans lui, les trois autres ne savent rien.`,
      ], after: [
        `**Que contient vraiment une étiquette RFID ? Un numéro.** Parfois un peu de mémoire en plus. Pas le nom de l’hôtel, pas la date du dernier lavage, pas la photo. Tout cela vit dans votre base de données. L’étiquette est une plaque d’immatriculation, pas un dossier.`,
        `Ce numéro peut suivre une norme. Celle de GS1 s’appelle l’EPC : [un identifiant universel, prévu pour être unique pour tout objet physique](${L.gs1}). Elle prévoit même des numéros pour les objets qui reviennent, comme une caisse réutilisable. Si vos pièces ne sortent jamais de chez vous et de vos clients, une numérotation à vous peut marcher. Si elles croisent celles d’autres sociétés, la norme évite les collisions.`,
      ] },
      { heading: 'Badge, NFC, UHF : la différence entre les familles', body: [
        `« RFID » est un nom de famille. Les cousins ne font pas le même métier. Beaucoup d’achats ratés viennent de là.`,
      ], list: [
        `**La basse fréquence.** Quelques centimètres, une étiquette à la fois. On la trouve chez les animaux et dans des clés, selon [le livret de la RAIN Alliance](${L.rainBook}).`,
        `**La haute fréquence, dont le NFC.** Les badges de bureau, les cartes de transport, les livres de bibliothèque. On approche, on entend un bip.`,
        `**L’UHF,** que l’on appelle aussi RAIN. C’est elle qui lit un sac fermé. La RAIN Alliance parle d’étiquettes lues [jusqu’à 10 mètres, sans les voir, à travers la plupart des matières comme le carton ou le bois](${L.rainFaq}). « Jusqu’à » est le mot important : chez vous, ce sera ce que vous mesurerez.`,
      ], after: [
        `**RFID et NFC, quelle différence ?** Le NFC est une sorte de RFID, faite pour se toucher presque. Android parle d’une distance [d’environ 4 cm ou moins](${L.aNfc}). C’est une qualité, pas un défaut : personne ne valide un badge par accident en passant dans le couloir.`,
        `**Et le téléphone dans votre poche ?** Il lit souvent le NFC. Sur iPhone, Apple décrit la lecture des [étiquettes NFC de types 1 à 5](${L.apple}). En général, il ne lit pas l’UHF : ce n’est pas la même onde. L’industrie y travaille, avec [un groupe dédié à la lecture RAIN dans les smartphones](${L.rainPhones}). En attendant, il faut un terminal fait pour cela, ou un accessoire. Si un vendeur vous dit « n’importe quel téléphone lira vos étiquettes longue distance », demandez-lui de le faire devant vous, avec le vôtre.`,
      ] },
      { heading: 'RFID ou code-barres ? Commencez par la question', body: [
        `On demande souvent : le RFID est-il mieux que le code-barres ? C’est comme demander si un filet est mieux qu’une canne à pêche. **Cela dépend de ce que vous voulez attraper.**`,
        `**Choisissez une question, et regardez le bloc qui s’allume.**`,
      ], visual: 'question', after: [
        `Voici quand un code-barres reste la bonne réponse. Nous le disons franchement, parce que cela arrive souvent.`,
      ], ordered: [
        `**On manipule déjà chaque objet,** un par un. À la caisse, au comptoir, au contrôle d’un colis.`,
        `**L’étiquette se voit** et reste propre.`,
        `**Il y a peu d’objets.** Avec 200 outils et un inventaire par mois, un code-barres et un peu de sérieux font le travail.`,
        `**L’objet part et ne revient jamais.** On paie alors une puce pour un seul voyage. Parfois cela vaut la peine. Faites le compte.`,
        `**Vos numéros sont déjà faux.** Le RFID ne répare pas un stock mal tenu. Il le montre plus vite. Commencez par [le journal des mouvements](${L.stock}).`,
      ] },
      { heading: 'Ce qui gêne la lecture : l’eau, le métal, la pile, la puissance', body: [
        `Une onde radio n’est pas de la magie. Elle traverse le coton sec. Elle s’étouffe dans l’eau. Elle rebondit sur le métal. La RAIN Alliance a publié un petit guide des erreurs de terrain, et il est très franc : [l’eau, l’humidité et même la main qui tient l’étiquette la dérèglent](${L.rainLessons}).`,
        `**Changez ce qui entoure les 24 étiquettes.** Les nombres sont inventés pour montrer l’idée. Ils ne mesurent aucun produit.`,
      ], visual: 'autour', after: [
        `Dans l’exemple, le linge mouillé fait perdre 9 étiquettes sur 24 : il en reste 15. Le chariot en métal en cache 7. La pile trop serrée en cache 11. Et le dernier cas est le plus sournois : **avec trop de puissance, rien ne manque, mais 6 pièces de la salle d’à côté entrent dans votre liste.** 24 + 6 = 30.`,
        `Deux autres points, moins connus. L’étiquette a un sens : vue par la tranche, elle répond mal. On ne choisit pas le sens d’un drap dans un sac, alors on multiplie les angles. Et l’étiquette posée sur du métal doit être faite pour le métal. Une étiquette ordinaire, collée sur une bouteille de gaz ou un moteur, se tait.`,
        `**Le réflexe à perdre : pousser la puissance.** Une zone de lecture courte et sûre vaut mieux qu’une grande zone qui ramasse le voisin.`,
      ] },
      { heading: 'Le test à faire chez vous, avant de commander mille étiquettes', body: [
        `Une vidéo de démonstration montre des cartons secs, bien rangés, dans une salle vide. Votre salle a des tuyaux, de la vapeur et des gens pressés. Le même guide le dit : un résultat de laboratoire est [un meilleur cas, pas une prévision](${L.rainLessons}). Demandez donc quelques échantillons et faites ceci.`,
      ], preOrdered: [
        `**Prenez trois sortes d’étiquettes,** dix de chaque. Une seule sorte ne vous apprend rien.`,
        `**Posez-les sur vos vraies pièces.** Vos draps, vos caisses, vos perceuses.`,
        `**Écrivez à la main la liste exacte** de ce que vous mettez dans le sac. C’est votre vérité.`,
        `**Lisez trois fois, sans rien toucher.** Les trois listes doivent être les mêmes.`,
        `**Compliquez.** Mouillé, serré, dans le chariot, contre le mur, avec un deuxième sac à deux mètres.`,
        `**Faites vivre l’étiquette.** Lavage, séchage, presse, choc, froid : ce qu’elle subira chez vous, plusieurs fois de suite. Puis relisez.`,
        `**Notez les ratées et les intruses séparément.** Ce ne sont pas les mêmes maladies.`,
      ], after: [
        `Gardez cette feuille. Elle vaut plus que toutes les brochures, et vous la ressortirez le jour où quelqu’un dira « ça marchait mieux avant ».`,
      ] },
      { heading: 'Une pièce, un numéro : le jour de la pose', body: [
        `Avant de lire quoi que ce soit, il faut marier chaque étiquette à une pièce. On appelle cela la mise en service. C’est un travail lent, un peu ennuyeux, et tout repose dessus.`,
        `À la table, une personne prend un drap, coud ou colle l’étiquette, la lit seule, et le logiciel demande : quoi, à qui, quelle taille, depuis quand ? Le drap s’appelle maintenant D-0417. Puis au suivant.`,
      ], list: [
        `**Un seul numéro dans la zone.** Si le lecteur en voit deux, le logiciel refuse de lier. Sinon, le drap reçoit le numéro de la nappe posée à côté.`,
        `**Un doublon s’arrête tout de suite.** Deux pièces avec le même numéro deviennent une seule pièce qui se trouve à deux endroits.`,
        `**Une étiquette muette part au rebut** avant la couture, pas après.`,
        `**Une étiquette morte se remplace sans tuer l’histoire.** Le nouveau numéro est relié au même drap D-0417. L’ancien reste écrit, avec la date.`,
        `**On verrouille le numéro** une fois écrit. Le guide de la RAIN Alliance conseille [de ne jamais laisser une étiquette ouverte à la réécriture](${L.rainLessons}).`,
        `**Une marque visible à côté.** Le numéro en clair, ou un code-barres. Le jour où la puce se tait, un humain doit encore pouvoir lire.`,
      ], after: [
        `Vous n’êtes pas obligé de tout équiper d’un coup. Prenez un client, un étage, une famille d’objets. Une moitié équipée et une moitié non, mélangées, c’est le pire des mondes : chaque silence devient une question. Pour l’impression des étiquettes et leur taille, voyez [imprimer depuis votre application](${L.imprimer}).`,
      ] },
      { heading: 'Portique, tunnel, lecteur à main, table : une place pour chaque question', body: [
        `Un lecteur RFID n’est pas « bon » ou « mauvais ». Il répond à une question, à un endroit. Écrivez la question avant de regarder un catalogue.`,
      ], list: [
        `**Le portique** encadre une porte. Il répond à : qu’est-ce qui vient de passer ? Il voit vite, mais il voit aussi ce qui traîne à côté.`,
        `**Le tunnel** est une boîte fermée où passe un sac ou un carton. Il répond à : qu’y a-t-il exactement dans celui-ci ? C’est le plus calme, car le voisin reste dehors.`,
        `**Le lecteur à main** va vers les choses. Il répond à : qu’est-ce qu’il y a dans cette allée, et où est la pièce que je cherche ?`,
        `**La table** lit une pièce à la fois. Elle répond à : qui es-tu, et que faut-il te faire ? On y coud, on y répare, on y décide.`,
      ], after: [
        `Dans l’exemple, la blanchisserie commence avec deux points : la sortie du propre et l’entrée du sale. Pas dix. **Un point de lecture que personne ne regarde coûte plus de confusion qu’il n’apporte de vérité.**`,
      ] },
      { heading: 'Du bruit au passage : ce que le logiciel fait des lectures brutes', body: [
        `Regardez l’écran d’un lecteur nu pendant qu’un chariot passe. Le drap 0417 apparaît 19 fois. La nappe 0088, une seule fois, très faible. Une serviette d’un sac posé contre le mur apparaît aussi, alors qu’elle n’a pas bougé. Voilà ce que vous avez acheté : un témoin très rapide, qui répète tout et ne comprend rien.`,
        `Ce n’est pas un défaut. Les fabricants le savent, et donnent des outils pour calmer le flot. La documentation de Zebra, par exemple, décrit [un compteur du nombre de fois où l’étiquette a été vue, et un filtre qui fixe combien de secondes attendre avant de la signaler à nouveau](${L.zebraIot}). Mais le bon réglage, c’est votre porte qui le connaît.`,
        `Le logiciel fait quatre choses. D’abord, il ponctue.`,
      ], preOrdered: [
        `**La fenêtre de silence.** Tant que des pièces sont lues, c’est le même passage. Après quelques secondes de silence, le passage se ferme.`,
        `**Le sens.** Deux antennes, une dedans, une dehors. Vue dedans puis dehors : elle sort. L’inverse : elle rentre. Vue d’un seul côté : on demande.`,
        `**La force du signal.** « Lu trop faible » veut dire : peut-être le sac d’à côté. On garde la lecture, on la marque comme douteuse, on ne l’efface pas.`,
        `**L’immobile.** Une pièce lue toute la journée au même endroit n’est pas passée. Elle dort contre le portique. Il faut la déplacer.`,
      ], visual: 'fenetre', after: [
        `**Déplacez le curseur.** Dans cet exemple, le portique a lu du linge à 17 instants, et nous savons que 4 chariots sont passés, puisque nous les avons construits. Avec une fenêtre de 3 secondes, le logiciel compte 6 passages : il coupe des chariots en deux. Entre 5 et 8 secondes, il en compte 4. À 9, il n’en voit plus que 3 : deux chariots se suivaient de près et n’en font qu’un.`,
        `**Il n’y a pas de valeur magique.** Elle dépend de la largeur de la porte et de la vitesse de vos gens. On la trouve en filmant une heure de passages et en comparant avec le logiciel. Et l’on peut aider la machine : une étiquette sur chaque chariot, et la confusion disparaît, même quand deux chariots se collent.`,
      ] },
      { heading: 'Trois listes : présentes, manquantes, non attendues', body: [
        `Nous y voilà. Le cœur d’un logiciel RFID tient en une comparaison. D’un côté, **ce que l’on attend** : les 24 pièces écrites lundi au départ. De l’autre, **ce qui a été lu**. Le résultat n’est jamais un seul nombre. Ce sont trois listes.`,
        `**Ouvrez le sac de cinq façons.**`,
      ], visual: 'sac', after: [
        `Prenez le dernier cas, celui de la scène. Le lecteur dit 24. On attendait 24. Un simple compteur affiche un feu vert. Les listes, elles, disent : 22 présentes, 24 − 22 = 2 manquantes, un drap et une serviette, et 2 pièces d’un autre hôtel. **Le total était un mensonge poli.**`,
        `Regardez aussi l’étiquette muette. Le logiciel annonce une pièce manquante. Il a raison, et il se trompe : le drap est dans le sac, sa puce est morte. **Aucun logiciel ne peut distinguer une pièce absente d’une étiquette silencieuse.** Une main, si. C’est pourquoi une pièce manquante déclenche d’abord un geste : on ouvre ce sac-là. Un seul, pas les douze.`,
        `Et si l’on n’attendait rien ? Si personne n’a écrit ce qui est parti lundi, il n’y a pas de comparaison possible. Le lecteur donne une liste, et l’on revient à la dispute. **La liste de départ est la moitié du système.** C’est la moitié que l’on oublie d’acheter.`,
      ] },
      { heading: 'Une pièce manquante n’est pas encore une pièce perdue', body: [
        `Un drap absent jeudi est peut-être dans la chambre 12. Ou dans le sac de demain. Ou sous un lit. Si le logiciel crie « perdu » dès le premier soir, plus personne ne l’écoutera.`,
      ], preOrdered: [
        `**Absente.** On note le dernier endroit où elle a été vue, l’heure, et le sac dans lequel elle aurait dû être.`,
        `**En attente.** Un délai commence. C’est vous qui le fixez, pièce par pièce : une nappe de mariage n’a pas la patience d’une serviette.`,
        `**Revenue.** Elle est lue dans un autre sac, un autre jour. Le logiciel ferme la question tout seul et garde la trace.`,
        `**À décider.** Le délai est passé. Le dossier arrive devant une personne, avec le dernier lieu connu. Cette personne choisit : on attend encore, on demande à l’hôtel, on la déclare perdue.`,
      ], after: [
        `Dans l’exemple, le délai est de 10 jours. Le drap revient au quatrième jour, dans le sac d’un autre étage. La serviette, non. 2 − 1 = 1. Au dixième jour, quelqu’un ouvre le dossier et appelle. **La machine compte les jours. Elle ne prononce pas la perte.**`,
        `Si vos objets sont des casiers ou des bouteilles consignées que le client garde longtemps, le raisonnement par solde est différent. Il est raconté dans [les 400 casiers perdus](${L.casiers}).`,
      ] },
      { heading: 'La vie d’un drap, d’un passage à l’autre', body: [
        `Une fois les passages propres, un cadeau arrive sans rien faire de plus : chaque pièce écrit son histoire. Le drap D-0417 en est à 62 lavages et une réparation. Vous saurez quand le remplacer, et pourquoi.`,
        `**Cochez vos points de lecture, et voyez ce que vous savez vraiment.**`,
      ], visual: 'vie', after: [
        `Avec la sortie et l’entrée de la blanchisserie, 3 questions sur 7 ont une réponse. On sait que le drap est parti, qu’il est revenu, combien de fois il a été lavé. Mais s’il disparaît, on ne sait pas entre quelles mains. 7 − 3 = 4 questions restent ouvertes.`,
        `**Retirez l’arrivée à l’hôtel quand tout le reste est coché.** Il reste 5 réponses. Et la plus délicate tombe avec elle : perdu à l’hôtel, ou sur la route ? Pour y répondre, il faut les quatre portes. C’est souvent une bonne raison d’équiper l’hôtel d’un simple lecteur à main. Et parfois une bonne raison de ne pas poser la question.`,
        `**La fin de vie se décide à la table.** Le logiciel propose : trop de lavages, trop de réparations. Quelqu’un regarde le tissu. Une pièce mise au rebut quitte la liste des attendues. Sinon, elle manquera pour toujours.`,
      ] },
      { heading: 'Gestion du linge : le logiciel de blanchisserie autour du RFID', body: [
        `Le RFID est un sens, comme la vue. Il ne fait pas le travail de la tête. Une blanchisserie qui sert des hôtels a besoin d’un logiciel de blanchisserie complet, avec ou sans puces.`,
      ], list: [
        `**À qui est cette pièce ?** À l’hôtel, ou à vous, qui la louez ? La réponse change tout le reste.`,
        `**Combien en faut-il en circulation ?** Une partie dans les chambres, une partie chez vous, une partie en réserve. Le logiciel montre laquelle maigrit.`,
        `**Le bon de départ** se remplit avec ce qui a été lu, et l’hôtel reçoit la même liste.`,
        `**Le bon de retour** montre les trois listes. Deux signatures sur une liste valent mieux qu’un souvenir.`,
        `**Les pièces à traiter :** tache, couture, mauvais tri, rebut.`,
        `**Les tournées :** quel sac dans quel camion, pour quel hôtel.`,
      ], after: [
        `Si vous recevez plutôt des clients au comptoir, avec un ticket et trois chemises, votre besoin est autre : voyez [le logiciel pressing](${L.pressing}). Côté hôtel, le linge suit les chambres, les arrivées et le ménage : voyez [le logiciel de gestion hôtelière](${L.hotel}).`,
      ] },
      { heading: 'Inventaire RFID : comment savoir que la zone est vraiment couverte', body: [
        `L’inventaire RFID fait rêver. On marche dans l’allée, et les pièces se comptent toutes seules. C’est vrai, à un détail près : **un lecteur ne dit jamais « je n’ai pas regardé là ».** Il se tait, et le silence ressemble à une absence.`,
        `Voici comment une application d’inventaire sérieuse règle cela, dans l’exemple d’une réserve où 180 pièces sont attendues.`,
      ], preOrdered: [
        `**On découpe en zones.** Une allée, une étagère, une armoire. On ne fait pas « le dépôt ».`,
        `**On colle des étiquettes de référence,** trois par zone, aux endroits difficiles : en bas, au fond, derrière un poteau. Elles ne bougent jamais.`,
        `**Premier passage.** 171 pièces lues, et 2 étiquettes de référence sur 3. La zone n’est donc pas couverte. Le logiciel ne montre pas encore les manquantes. Il dit : « repassez par l’autre côté ».`,
        `**Deuxième passage,** en face. 8 pièces nouvelles, et la troisième référence répond. 171 + 8 = 179.`,
        `**Maintenant, on peut parler.** 180 − 179 = 1 pièce manquante, avec son nom. On la cherche avec le lecteur à main, qui sonne plus vite quand on approche.`,
      ], after: [
        `**Sans les étiquettes de référence, vous auriez lancé une enquête sur 180 − 171 = 9 pièces, dont 8 étaient à leur place.** C’est ainsi que les équipes cessent de croire un outil.`,
        `Vous pouvez alors compter une zone par jour au lieu de fermer trois jours par an. L’inventaire tournant et ses écarts sont expliqués dans [le stock faux dans l’application](${L.stock}). Et l’adresse de chaque étagère, dans [comment organiser un entrepôt](${L.entrepot}).`,
      ] },
      { heading: 'Traçabilité RFID : qui, où, quand, et une histoire que l’on ne réécrit pas', body: [
        `La traçabilité RFID, ce n’est pas un point sur une carte. C’est une phrase bien faite : **telle pièce, vue à tel endroit, à telle heure, dans tel sens, par tel lecteur, avec telle personne au poste.** Mettez ces phrases bout à bout, et vous avez une histoire.`,
      ], list: [
        `**On ajoute, on ne gomme pas.** Une erreur se corrige par une nouvelle ligne, signée. L’ancienne reste.`,
        `**Une lecture et une saisie ne se ressemblent pas.** Si quelqu’un a tapé « reçu » à la main, la ligne le dit.`,
        `**L’heure est celle de la porte,** pas celle de l’arrivée au serveur.`,
        `**Le doute s’écrit aussi.** « Signal faible, non confirmé » est une information honnête.`,
        `**On sait qui peut corriger quoi.** Voyez [rôles, droits et journal d’audit](${L.roles}).`,
      ], after: [
        `Et si l’on vous demande de retrouver toutes les pièces d’une même livraison ou d’une même date, le sujet devient celui du lot. Il est traité dans [la traçabilité par lot](${L.lots}).`,
      ] },
      { heading: 'Quand le réseau tombe, la porte continue de lire', body: [
        `Un chariot ne s’arrête pas parce que la box a redémarré. Si votre système a besoin d’internet pour écrire un passage, il perdra justement le passage du vendredi soir.`,
      ], list: [
        `**La porte garde tout chez elle,** dans un petit ordinateur posé près du lecteur. Elle envoie ensuite, dans l’ordre.`,
        `**La liste attendue est déjà descendue.** Le lecteur à main peut donc dire « manquante » au fond d’un sous-sol.`,
        `**Rien n’arrive deux fois.** Chaque passage a son propre numéro. S’il est envoyé deux fois, il compte une fois.`,
        `**Une porte muette se voit.** « Pas de nouvelles du portique 2 depuis une heure » est une alerte. Sinon, vous croirez que rien n’est passé.`,
      ], after: [
        `Le test tient en une phrase : débranchez le câble, passez trois sacs, rebranchez. **Trois sacs doivent arriver, avec leurs vraies heures.** La mécanique est dans [l’application hors ligne](${L.horsligne}).`,
      ] },
      { heading: 'Relier le RFID à votre logiciel de stock ou à votre ERP', body: [
        `Ici, un message pour le responsable informatique. La première idée est souvent : « le lecteur a une sortie réseau, on l’envoie dans l’ERP ». **Ne le faites pas.** Votre ERP recevrait 19 fois le drap 0417, puis une serviette qui n’a pas bougé. Il ferait ce qu’il sait faire : 20 mouvements de stock.`,
        `Il faut une couche entre les deux. Elle garde le bruit et n’envoie que des faits.`,
      ], preOrdered: [
        `**Une seule vérité par sujet.** L’ERP reste le maître des articles, des clients et des quantités. La couche RFID est le maître des pièces et des passages.`,
        `**On envoie des passages, pas des lectures.** « Sac 14, sorti à 8 h 12, 24 pièces, liste jointe. » Un seul message.`,
        `**Chaque message a un numéro unique.** L’ERP peut le recevoir deux fois sans compter deux fois.`,
        `**Un écart n’est pas un mouvement.** Deux pièces manquantes deviennent un dossier, pas une sortie de stock automatique.`,
        `**Un tableau des refus.** Ce que l’ERP n’a pas accepté reste visible, avec la raison, jusqu’à ce que quelqu’un s’en occupe.`,
      ], after: [
        `Votre logiciel n’a pas d’API ? Un fichier déposé toutes les heures fait parfois très bien l’affaire. Les chemins possibles sont dans [intégrer un logiciel existant](${L.api}). Et si vous cherchez encore l’ERP lui-même, voici [une liste sourcée](${L.erpList}).`,
      ] },
      { heading: 'La porte qui sonne, et ce qu’elle ne prouve pas', body: [
        `Un portique à la sortie peut sonner quand une pièce passe sans être sur un bon. C’est utile. C’est aussi l’endroit où l’on fait le plus de dégâts, en une phrase de trop.`,
        `**Une alarme dit : ce numéro a été lu ici, et aucune sortie n’était prévue. C’est tout.** Elle ne dit pas pourquoi. L’étiquette peut être restée dans une poche après une réparation. Le bon peut avoir été oublié par le bureau. Le lecteur peut avoir attrapé un carton de l’autre côté du mur. Quelqu’un peut avoir acheté cette veste hier.`,
      ], list: [
        `**L’écran affiche l’objet, pas un soupçon.** « Perceuse 31, pas de bon de sortie », et jamais « vol ».`,
        `**La première question est neutre :** « Vous avez le bon avec vous ? »`,
        `**Une personne regarde, une personne décide.** Le logiciel ne bloque pas une sortie tout seul, et ne garde pas de liste de suspects.`,
        `**On compte les fausses alarmes.** Si la porte sonne pour rien dix fois par jour, plus personne ne se lève à la onzième.`,
      ] },
      { heading: 'Quand l’étiquette est portée par quelqu’un', body: [
        `Un drap n’a pas de vie privée. Une blouse au nom d’une infirmière, si. Le jour où l’étiquette est dans un uniforme, un badge ou un casque, vous ne suivez plus seulement un objet. Vous suivez une personne, même sans le vouloir.`,
      ], list: [
        `**Dites-le.** Où sont les lecteurs, ce qu’ils notent, pourquoi, et qui peut regarder.`,
        `**Ne gardez que l’utile.** Pour savoir qu’une blouse est rentrée au lavage, nul besoin de savoir à quelle heure sa propriétaire a pris le couloir.`,
        `**Séparez les noms des numéros.** L’étiquette porte un numéro. Le lien avec une personne est ailleurs, et peu de gens y ont accès.`,
        `**Fixez une date de fin.** Une histoire de passages n’a pas à durer toujours.`,
        `**Demandez les règles.** Ce qui s’applique chez vous se vérifie auprès de l’autorité compétente. Cette page ne le dit pas à sa place.`,
      ], after: [
        `Pour le pointage et l’ouverture des portes, le sujet est différent et mérite ses propres outils : voyez [pointeuse et logiciel de présence](${L.pointeuse}).`,
      ] },
      { heading: 'D’autres métiers, la même question', body: [
        `Remplacez « drap » par votre objet. La mécanique reste : attendu, lu, manquant, non attendu. Ce qui change, c’est la difficulté.`,
      ], list: [
        `**Magasin de vêtements.** Compter les rayons souvent, retrouver la taille M restée en réserve. Le reste du métier est dans [le logiciel de prêt-à-porter](${L.boutique}).`,
        `**Hôpital.** Le linge, les pompes, les fauteuils roulants que l’on cherche d’un étage à l’autre. Beaucoup de métal et de liquides : testez longtemps. Voyez aussi [le logiciel hospitalier](${L.hopital}).`,
        `**Bibliothèque.** Prêts, retours, et l’inventaire d’un rayon sans sortir les livres. Voyez [la gestion de bibliothèque](${L.biblio}).`,
        `**Outillage et location.** Qui a la perceuse 31, et est-elle revenue complète ? Prenez des étiquettes pour métal. Voyez [la location de matériel](${L.location}).`,
        `**Palettes et bacs.** Un portique au quai, une étiquette par support. Peu d’objets, de grands mouvements : souvent le premier projet le plus simple.`,
        `**Archives.** Le dossier n’est pas perdu, il est sur un bureau. Une lecture par bureau, une fois par semaine. Pour les documents eux-mêmes, voyez [les logiciels de gestion documentaire](${L.gedList}).`,
        `**Élevage.** L’animal a son numéro, le reste est un autre monde : voyez [l’élevage connecté](${L.elevage}).`,
      ] },
      { heading: 'Lecteur RFID en Algérie : les questions à poser au fournisseur', body: [
        `Vous trouverez des vendeurs. Certains sont cités, avec leurs propres mots, dans [notre liste sourcée du contrôle d’accès et de la RFID en Algérie](${L.pointeuseList}). Avant de signer, posez ces questions par écrit. Une réponse par écrit aussi.`,
      ], preOrdered: [
        `**« Le lecteur a-t-il un kit de développement, et puis-je lire la documentation avant d’acheter ? »** C’est la question qui sauve les projets. Un bon signe : une documentation publique, comme [le guide Android de Zebra](${L.zebraSdk}).`,
        `**« Marche-t-il sans le cloud du fabricant ? »** Débranchez internet pendant la démonstration, et regardez.`,
        `**« Sur quelle bande radio émet-il, et avez-vous la preuve écrite qu’elle est autorisée en Algérie ? »** La bande change d’une région du monde à l’autre, et [un lecteur doit être réglé pour le pays où il sert](${L.rainLessons}). Demandez le document au fournisseur, puis vérifiez auprès de l’autorité compétente. Ne commandez pas avant.`,
        `**« Les étiquettes et le lecteur sont-ils faits pour la même bande ? »** Un lot pris ailleurs peut répondre très mal.`,
        `**« Batterie, chargeur, gâchette, câble : qui les a en stock ici ? »** Un lecteur à main tombe. C’est son destin.`,
        `**« Combien de lavages, à quelle température, sous quelle presse ? »** Par écrit, puis dans votre propre machine.`,
        `**« Puis-je avoir dix étiquettes de chaque sorte pour essayer ? »** Celui qui refuse vous a répondu.`,
      ] },
      { heading: 'Logiciel RFID gratuit : ce que fait la démo du fabricant', body: [
        `Presque chaque lecteur arrive avec un petit programme gratuit. Il est utile. Installez-le le premier jour.`,
      ], list: [
        `**Ce qu’il fait bien :** montrer les numéros en direct, régler la puissance, vérifier une antenne, écrire une étiquette, exporter une liste.`,
        `**Ce qu’il ne fait en général pas :** connaître vos pièces, savoir ce que vous attendiez, fermer un passage, garder l’histoire, gérer les droits, parler à votre stock.`,
      ], after: [
        `Des logiciels libres existent aussi, et des bibliothèques pour les développeurs. **Avec un lecteur, un export et un tableur, vous pouvez déjà faire la comparaison une fois, à la main.** Collez la liste lue à côté de la liste attendue, et cherchez les différences. C’est même le meilleur moyen de comprendre ce que vous allez demander. Quand vous le ferez pour la troisième fois de la semaine, vous saurez que l’essai est fini.`,
      ] },
      { heading: 'Produit prêt, ou logiciel construit pour vous', body: [
        `Les deux chemins sont bons. Pas pour les mêmes gens.`,
      ], list: [
        `**Un produit prêt convient** si votre métier est classique et si vous acceptez sa façon de faire. Des produits existent pour les bibliothèques, les vêtements, le linge. Apportez à la démonstration votre sac le plus sale : deux pièces en moins, deux en trop, une puce morte.`,
        `**Un module dans votre logiciel actuel** convient si votre éditeur en propose un. Demandez-lui à voir les trois listes, pas seulement le compteur.`,
        `**Un logiciel construit pour vous** se justifie quand vos règles sont votre métier, quand plusieurs lecteurs et plusieurs sites doivent parler ensemble, ou quand personne ne sait relier l’existant.`,
      ], after: [
        `Et une quatrième voie, trop peu citée : **rester au code-barres un an de plus,** et mettre vos listes en ordre. Voici [des logiciels de gestion de stock](${L.stockList}) qui savent très bien le faire. Le RFID attendra, et marchera mieux ce jour-là.`,
      ] },
      { heading: 'L’IA : utile pour les tendances, inutile pour compter', body: [
        `Une étiquette a répondu, ou non. Il n’y a rien à deviner ici, et il ne faut pas laisser un modèle deviner. L’intelligence artificielle sert plus loin, quand il y a des mois d’histoire à regarder.`,
      ], list: [
        `**Un dessin étrange.** Ce client rend toujours moins le lundi. Ce portique lit plus mal depuis que l’on a posé une étagère. Le modèle le montre, une personne va voir.`,
        `**Une prévision de pertes de linge.** À ce rythme, telle taille de drap manquera avant l’été. C’est une estimation à discuter, pas une commande à lancer.`,
        `**Une question en langage courant.** « Quelles nappes n’ont pas été vues depuis un mois ? » L’IA traduit la question, la base donne la réponse.`,
      ], after: [
        `**Pour tout le reste, une règle simple est meilleure.** « Pas vue depuis 10 jours : à décider. » « Lue des deux côtés : sortie. » Une règle s’explique à une équipe en une phrase. Un score, non.`,
      ] },
      { heading: 'Comment on construit un logiciel RFID : une preuve à chaque marche', body: [
        `On ne commence pas par poser des portiques. On commence par un sac. Une marche est finie quand quelqu’un peut la montrer, avec vos pièces, dans votre salle.`,
      ], preOrdered: [
        `**Un sac, compté trois fois.** Preuve : trois lectures, la même liste. Puis on vide le sac et l’on compare à la main, pièce par pièce.`,
        `**Trois listes.** Preuve : on retire deux pièces en cachette, on en glisse une étrangère, et l’écran dit lesquelles.`,
        `**La pose.** Preuve : une étiquette est remplacée, et l’histoire du drap continue.`,
        `**Une vraie porte.** Preuve : une heure de passages filmée, et le logiciel compte les mêmes chariots que la vidéo, dans le même sens.`,
        `**Une zone d’inventaire.** Preuve : l’application refuse de conclure tant que les étiquettes de référence n’ont pas toutes répondu.`,
        `**La coupure.** Preuve : câble débranché, trois sacs, et trois passages à l’arrivée avec la bonne heure.`,
        `**Le lien avec votre stock.** Preuve : un passage envoyé deux fois ne compte qu’une fois.`,
        `**Un seul client, pour de vrai.** Preuve : une dispute réglée en ouvrant une liste, sans élever la voix.`,
      ], after: [
        `Si la première marche échoue, tant mieux. Vous avez appris, avec un seul sac, qu’il fallait une autre étiquette ou un autre endroit. **On n’achète la suite qu’après.** Pour les capteurs et les machines autour, la même prudence est décrite dans [choisir un intégrateur IoT](${L.iot}).`,
      ] },
      { heading: 'La page à envoyer à n’importe quelle société', body: [
        `Une page, vos mots. Avec elle, trois sociétés répondent à la même question.`,
      ], preOrdered: [
        `**L’objet :** ce que c’est, en quelle matière, combien, et ce qu’il subit.`,
        `**La question,** une seule : « qu’est-ce qui manque dans ce sac ? », « où est cette pompe ? », « combien en reste-t-il ? »`,
        `**Aujourd’hui :** comment vous comptez, combien de personnes, à quel moment cela devient faux.`,
        `**La liste attendue :** existe-t-elle ? Dans quel logiciel ? Un exemple, noms cachés.`,
        `**Les lieux :** une photo de chaque porte, sa largeur, le métal et l’eau autour, une prise, le réseau.`,
        `**Ce que vous avez déjà :** marque et modèle du lecteur, sorte d’étiquettes, une photo de chacun.`,
        `**Le logiciel à relier,** et la personne qui le connaît.`,
        `**Ce que vous ferez d’une pièce manquante,** et qui décide.`,
        `**La preuve que vous voulez voir en premier.**`,
      ], after: [
        `Pour aller plus loin que cette page, voyez [le cahier des charges et la comparaison de trois devis](${L.cahier}).`,
      ] },
      { heading: 'Les meilleures entreprises pour développer un logiciel RFID en Algérie', body: [
        `Cette page ne classe personne. Voici des listes qui citent leurs sources, puis les mêmes questions pour tous.`,
      ], list: [
        `**Pour les lecteurs, les badges et les portiques :** les [fournisseurs de contrôle d’accès et de RFID](${L.pointeuseList}).`,
        `**Pour le logiciel :** le [développement de logiciel sur mesure](${L.surMesure}) et les [entreprises informatiques](${L.info}).`,
        `**Pour l’application du lecteur à main :** les [entreprises de développement d’applications mobiles](${L.mobiles}).`,
        `**Pour une ligne, un convoyeur, un automate :** l’[automatisme industriel](${L.autoList}).`,
        `**Pour un stock déjà en code-barres :** les [logiciels de gestion de stock](${L.stockList}).`,
      ], after: [
        `Et sept questions à poser à chaque société, la nôtre comprise.`,
      ], ordered: [
        `**« Montrez-moi un sac faux dont le compte est juste. »** Si l’écran reste vert, passez votre chemin.`,
        `**« Que devient une étiquette lue 19 fois ? »** Et celle lue une fois, très faible ?`,
        `**« Comment sait-on qu’une zone a été vraiment parcourue ? »**`,
        `**« Débranchez internet. »** Et regardez.`,
        `**« Avez-vous lu la documentation de mon lecteur ? »** La bonne réponse commence par « envoyez-la-moi ».`,
        `**« Me conseilleriez-vous le code-barres ? »** Quelqu’un qui ne dit jamais oui vend des puces.`,
        `**« À quel nom sont le code, l’hébergement et les comptes ? »** Au vôtre, par écrit.`,
      ] },
      { heading: 'Symloop : on commence par un sac', body: [
        `Symloop est une société de logiciel à Alger et à Sétif. Plus de 100 projets livrés. Elle construit des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA. Les lecteurs et les étiquettes se choisissent chez un fournisseur, avec les questions de cette page.`,
        `Voici ce que vous recevez avec nous.`,
      ], list: [
        `**Un périmètre écrit avant de commencer :** les pièces, les points de lecture, les règles, et ce qui n’est pas dans la première version.`,
        `**Une démonstration toutes les deux semaines,** avec vos pièces à vous, y compris le mauvais sac.`,
        `**Le code et les comptes à votre nom.**`,
        `**Une IA privée si vous en avez besoin,** sur vos serveurs ou en Europe.`,
        `**Une note de 5,0 sur Clutch,** que vous pouvez lire par vous-même.`,
      ], after: [
        `Voyez notre travail sur le [développement de logiciels](${L.soft}), les [applications mobiles](${L.mobile}) et les [systèmes d’IA](${L.ai}). Ou [envoyez-nous un message](${L.contact}) avec une photo de votre objet, une photo de la porte, et la question à laquelle vous n’arrivez pas à répondre. Si un code-barres suffit, nous vous le dirons.`,
      ] },
      { heading: 'Questions fréquentes', faq: [
        { q: 'Qu’est-ce qu’un logiciel RFID ?', a: `C’est le programme qui reçoit les numéros lus par un lecteur RFID et leur donne un sens. Il enlève les répétitions, reconnaît les passages, compare avec ce qui était attendu et montre trois listes : présent, manquant, non attendu. Il garde aussi l’histoire de chaque pièce et la partage avec votre stock ou votre ERP.` },
        { q: 'Quelle est la différence entre RFID et code-barres ?', a: `Le code-barres se lit un par un, et il faut le voir. L’étiquette RFID longue distance se lit sans la voir, et beaucoup à la fois. Le code-barres reste le bon choix à la caisse, pour peu d’objets ou quand on tient déjà chaque article en main. Le RFID se justifie pour des sacs fermés, des piles et des passages rapides.` },
        { q: 'RFID et NFC : quelle différence ?', a: `Le NFC est une sorte de RFID qui fonctionne presque au contact, à environ 4 cm ou moins selon Android. Il convient aux badges et aux gestes volontaires. L’UHF, ou RAIN, lit de plus loin et plusieurs étiquettes à la fois. Elle convient aux inventaires et aux portes.` },
        { q: 'Un téléphone peut-il lire une étiquette RFID ?', a: `Beaucoup de téléphones lisent les étiquettes NFC, de très près. En général, ils ne lisent pas les étiquettes UHF utilisées pour les inventaires, car l’onde n’est pas la même. Pour celles-là, il faut un terminal professionnel ou un accessoire. Demandez toujours un essai avec votre propre téléphone.` },
        { q: 'Que contient une puce RFID ?', a: `Surtout un numéro, avec parfois un peu de mémoire. Le nom de l’objet, son propriétaire, ses dates et son histoire sont dans la base de données du logiciel. Si l’étiquette est abîmée, on en pose une nouvelle et on la relie à la même pièce : rien n’est perdu.` },
        { q: 'Où acheter un lecteur RFID en Algérie ?', a: `Des fournisseurs de contrôle d’accès et de RFID sont réunis dans notre liste sourcée. Demandez la documentation, le kit de développement, le fonctionnement sans cloud, les pièces de rechange et la preuve écrite que la bande radio est autorisée en Algérie. Vérifiez ce dernier point auprès de l’autorité compétente avant de commander.` },
        { q: 'Les étiquettes RFID résistent-elles au lavage ?', a: `Certaines sont fabriquées pour le linge, d’autres non. Demandez par écrit le nombre de lavages, la température et la pression supportés, puis essayez dix étiquettes de chaque sorte dans votre propre machine. Prévoyez aussi le remplacement : une étiquette morte doit pouvoir être changée sans perdre l’histoire de la pièce.` },
        { q: 'Un inventaire RFID est-il fiable ?', a: `Il l’est si vous savez que la zone a été vraiment couverte. Placez des étiquettes de référence aux endroits difficiles, faites un deuxième passage par l’autre côté, et ne regardez les manquantes qu’ensuite. Comparez de temps en temps une zone à la main. Ne vous fiez à aucun taux promis sur une brochure.` },
        { q: 'Existe-t-il un logiciel RFID gratuit ?', a: `Oui. Les fabricants fournissent souvent un programme de démonstration, et des outils libres existent. Ils montrent les numéros et règlent le lecteur. En général, ils ne connaissent ni vos pièces, ni ce que vous attendiez. C’est parfait pour tester des étiquettes et comprendre votre besoin.` },
        { q: 'Comment relier le RFID à un ERP ou à un logiciel de stock ?', a: `Placez une couche entre le lecteur et l’ERP. Elle transforme les lectures brutes en passages, puis envoie un seul message par passage, avec un numéro unique. Une pièce manquante devient un dossier à traiter, pas un mouvement de stock automatique.` },
        { q: 'Une alarme RFID à la sortie prouve-t-elle un vol ?', a: `Non. Elle prouve qu’un numéro a été lu sans sortie prévue. Le bon a pu être oublié, l’étiquette a pu rester dans une poche, ou le lecteur a pu capter un objet voisin. Affichez l’objet, posez une question neutre et laissez une personne décider.` },
        { q: 'Quelle est la meilleure entreprise pour développer un logiciel RFID en Algérie ?', a: `Celle qui commence par un sac compté trois fois, vous montre les trois listes, lit la documentation de votre lecteur et sait vous dire quand un code-barres suffit. Comparez trois sociétés avec les sept questions de cette page. Symloop, à Alger et à Sétif, répond aux mêmes questions.` },
      ] },
    ],
    pullQuotes: [
      { after: 1, text: 'L’étiquette est une plaque d’immatriculation, pas un dossier.' },
      { after: 9, text: 'Le compte est juste. Le sac est faux.' },
      { after: 17, text: 'Une porte qui sonne ne dit jamais pourquoi.' },
    ],
    cta: { eyebrow: 'Du premier bip à la liste signée', title: 'Quel sac n’arrivez-vous jamais à compter ?', body: 'Envoyez-nous une photo de l’objet, une photo de la porte et la question qui revient chaque semaine. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: L.stock, kind: 'Stock', name: 'Stock faux : journal des mouvements et inventaire tournant' },
      { href: L.entrepot, kind: 'Entrepôt', name: 'Organiser un entrepôt : adresses, chemins, erreurs' },
      { href: L.casiers, kind: 'Consignes', name: 'On a perdu 400 casiers : le solde par client' },
      { href: L.pressing, kind: 'Linge', name: 'Logiciel pressing : tickets, articles, retraits' },
      { href: L.api, kind: 'Intégration', name: 'Relier un logiciel existant, avec ou sans API' },
      { href: L.iot, kind: 'Terrain', name: 'Choisir un intégrateur IoT : la ligne pilote' },
    ] },
  },
  en: {
    kind: 'RFID · Tags, readers, passages, inventory, traceability, linen · Algeria · 2027',
    title: 'RFID software in Algeria (2027): inventory, traceability, tags and readers, and when a barcode is enough',
    dek: 'RFID software starts where the reader stops. The reader gives a list of numbers, too long, with repeats and holes. The software says which pieces went past, which are missing and which had no business being there. Here is how to get there, with one bag of 24 pieces of linen.',
    publishedAt: 'December 2026', readTime: '24 min read', author: 'Symloop', about: ['RFID software', 'RFID inventory', 'RFID traceability', 'RFID tag', 'RFID reader', 'RFID vs barcode', 'RFID and NFC', 'Linen management', 'Laundry software', 'RFID in Algeria'],
    intro: [
      `**RFID software has one hard job: turning a noise of numbers into an answer you can sign.** Reading tags is the easy part. A reader fresh out of its box can do it. What it cannot say is whether the list is the right one.`,
      `Perhaps you are the owner whose count takes days and is wrong the next morning: linen, clothes, tools, hospital equipment, a warehouse. Or you have already bought tags and a reader, and you watch figures scroll by without knowing what to do with them. Or you run IT, and you are asked to “plug the RFID” into a stock application. This page is for all three of you.`,
      `**What this page does not do.** It gives no price, no building time, no promised read rate, no legal advice, and it ranks no product. The laundry, its hotels and all their numbers are a constructed example. When we say how a tag or a reader behaves, we point to an official page, read in December 2026.`,
    ],
    sections: [
      { heading: 'Twenty-four pieces, and one sentence: “some are missing”', body: [
        `Here is a scene constructed for the example. An industrial laundry washes the sheets, towels and tablecloths of several hotels. On Monday a bag leaves clean: 12 sheets, 8 towels and 4 tablecloths, that is 12 + 8 + 4 = 24 pieces. On Thursday it comes back dirty, on a trolley, with eleven other bags.`,
        `The hotel calls: “Some are missing.” The laundry answers: “This is what you gave us back.” Nobody is lying. Nobody knows. Who is going to open a bag of dirty sheets, take out each piece, look for the label, aim at the barcode, and start again eleven times?`,
        `So somebody buys RFID tags and a reader. The reader goes past the closed bag. The screen shows 24. Everybody breathes.`,
        `And yet, in that bag, two pieces are missing. Two others come from a hotel nearby. 22 + 2 = 24. **The count is right. The bag is wrong.** That is the whole difference between buying a reader and having software. Keep this bag in mind, we will open it further down.`,
      ] },
      { heading: 'An RFID system, in plain words', body: [
        `RFID means identification by radio. Forget the acronym. An RFID system is four objects that talk to each other.`,
      ], preOrdered: [
        `**The tag.** People also say RFID chip or RFID label. It is a tiny chip and a small antenna, glued, sewn or moulded in. Most have no battery: they wake up with the energy of the reader, as [the questions and answers of the RAIN Alliance](${L.rainFaq}) explain.`,
        `**The antenna.** It sends the wave and listens to the reply. Where you put it matters more than its brand.`,
        `**The RFID reader.** It asks “who is there?” without stopping, and notes every reply.`,
        `**The software.** It knows that this number is a sheet, whose it is, and where it should be. Without it, the other three know nothing.`,
      ], after: [
        `**What does an RFID tag really hold? A number.** Sometimes a little extra memory. Not the name of the hotel, not the date of the last wash, not a photo. All of that lives in your database. The tag is a number plate, not a file.`,
        `This number can follow a standard. The one from GS1 is called the EPC: [a universal identifier, designed to be unique for any physical object](${L.gs1}). It even provides numbers for objects that come back, such as a reusable crate. If your pieces never leave you and your customers, your own numbering can work. If they cross those of other companies, the standard avoids collisions.`,
      ] },
      { heading: 'Badge, NFC, UHF: how the families differ', body: [
        `“RFID” is a family name. The cousins do not do the same job. Many failed purchases come from there.`,
      ], list: [
        `**Low frequency.** A few centimetres, one tag at a time. It is found on animals and in keys, according to [the booklet of the RAIN Alliance](${L.rainBook}).`,
        `**High frequency, which includes NFC.** Office badges, transport cards, library books. You bring it close, you hear a beep.`,
        `**UHF,** also called RAIN. This is the one that reads a closed bag. The RAIN Alliance speaks of tags read [up to 10 metres away, without seeing them, through most materials such as cardboard or wood](${L.rainFaq}). “Up to” is the important part: on your site, it will be whatever you measure.`,
      ], after: [
        `**RFID and NFC, what is the difference?** NFC is a kind of RFID, made for almost touching. Android speaks of a distance [of about 4 cm or less](${L.aNfc}). That is a quality, not a fault: nobody validates a badge by accident while walking down the corridor.`,
        `**And the phone in your pocket?** It often reads NFC. On iPhone, Apple describes the reading of [NFC tags of types 1 to 5](${L.apple}). As a rule, it does not read UHF: it is not the same wave. The industry is working on it, with [a group devoted to RAIN reading in smartphones](${L.rainPhones}). Meanwhile, you need a device made for it, or an accessory. If a seller tells you “any phone will read your long-range tags”, ask them to do it in front of you, with yours.`,
      ] },
      { heading: 'RFID vs barcode: start with the question', body: [
        `People often ask: is RFID better than a barcode? It is like asking whether a net is better than a fishing rod. **It depends on what you want to catch.**`,
        `**Choose a question, and watch which block lights up.**`,
      ], visual: 'question', after: [
        `Here is when a barcode is still the right answer. We say it frankly, because it happens often.`,
      ], ordered: [
        `**Each object is already handled,** one by one. At the till, at the counter, when a parcel is checked.`,
        `**The label can be seen** and stays clean.`,
        `**There are few objects.** With 200 tools and one count a month, a barcode and a little discipline do the job.`,
        `**The object leaves and never comes back.** You then pay for a chip that makes a single trip. Sometimes it is worth it. Work it out.`,
        `**Your numbers are already wrong.** RFID does not repair badly kept stock. It shows it faster. Start with [the journal of movements](${L.stock}).`,
      ] },
      { heading: 'What disturbs the reading: water, metal, the pile, the power', body: [
        `A radio wave is not magic. It goes through dry cotton. It drowns in water. It bounces off metal. The RAIN Alliance has published a short guide to mistakes in the field, and it is very frank: [water, humidity and even the hand that holds the tag upset it](${L.rainLessons}).`,
        `**Change what surrounds the 24 tags.** The numbers are invented to show the idea. They measure no product.`,
      ], visual: 'autour', after: [
        `In the example, wet linen loses 9 tags out of 24: 15 are left. The metal trolley hides 7. The tight pile hides 11. And the last case is the most cunning: **with too much power, nothing is missing, but 6 pieces from the room next door enter your list.** 24 + 6 = 30.`,
        `Two other points, less well known. A tag has a direction: seen from its edge, it answers badly. You do not choose the direction of a sheet in a bag, so you multiply the angles. And a tag placed on metal must be made for metal. An ordinary tag stuck on a gas bottle or an engine goes quiet.`,
        `**The reflex to lose: pushing the power up.** A short and safe reading zone is worth more than a big one that picks up the neighbour.`,
      ] },
      { heading: 'The test to do on your site, before ordering a thousand tags', body: [
        `A demonstration video shows dry boxes, well arranged, in an empty room. Your room has pipes, steam and people in a hurry. The same guide says so: a laboratory result is [a best case, not a forecast](${L.rainLessons}). So ask for a few samples and do this.`,
      ], preOrdered: [
        `**Take three kinds of tags,** ten of each. One kind alone teaches you nothing.`,
        `**Put them on your real pieces.** Your sheets, your crates, your drills.`,
        `**Write by hand the exact list** of what you put in the bag. This is your truth.`,
        `**Read three times, without touching anything.** The three lists must be the same.`,
        `**Make it harder.** Wet, tight, in the trolley, against the wall, with a second bag two metres away.`,
        `**Let the tag live.** Washing, drying, pressing, knocks, cold: what it will go through on your site, several times in a row. Then read again.`,
        `**Write the missed ones and the intruders separately.** They are not the same illness.`,
      ], after: [
        `Keep this sheet of paper. It is worth more than all the brochures, and you will take it out again the day somebody says “it used to work better”.`,
      ] },
      { heading: 'One piece, one number: tagging day', body: [
        `Before reading anything, each tag has to be married to a piece. This is called commissioning. It is slow work, a little dull, and everything rests on it.`,
        `At the table, one person takes a sheet, sews or glues the tag, reads it alone, and the software asks: what, whose, which size, since when? The sheet is now called D-0417. Then on to the next one.`,
      ], list: [
        `**Only one number in the zone.** If the reader sees two, the software refuses to link. Otherwise the sheet receives the number of the tablecloth lying next to it.`,
        `**A duplicate stops at once.** Two pieces with the same number become a single piece that is in two places.`,
        `**A silent tag is thrown away** before the sewing, not after.`,
        `**A dead tag is replaced without killing the history.** The new number is linked to the same sheet D-0417. The old one stays written, with its date.`,
        `**The number is locked** once written. The guide of the RAIN Alliance advises [never to leave a tag open to rewriting](${L.rainLessons}).`,
        `**A visible mark beside it.** The number in plain figures, or a barcode. The day the chip goes quiet, a human must still be able to read.`,
      ], after: [
        `You do not have to equip everything at once. Take one customer, one floor, one family of objects. Half equipped and half not, mixed together, is the worst of all worlds: every silence becomes a question. For printing labels and their size, see [printing from your application](${L.imprimer}).`,
      ] },
      { heading: 'Gate, tunnel, hand reader, table: a place for each question', body: [
        `An RFID reader is not “good” or “bad”. It answers one question, in one place. Write the question before opening a catalogue.`,
      ], list: [
        `**The gate** frames a door. It answers: what has just gone past? It sees quickly, but it also sees whatever is lying nearby.`,
        `**The tunnel** is a closed box that a bag or a carton goes through. It answers: what exactly is in this one? It is the calmest, because the neighbour stays outside.`,
        `**The hand reader** goes to the things. It answers: what is in this aisle, and where is the piece I am looking for?`,
        `**The table** reads one piece at a time. It answers: who are you, and what needs to be done to you? This is where people sew, repair and decide.`,
      ], after: [
        `In the example, the laundry starts with two points: the exit of the clean and the entry of the dirty. Not ten. **A reading point that nobody looks at brings more confusion than truth.**`,
      ] },
      { heading: 'From noise to passage: what the software does with raw reads', body: [
        `Look at the screen of a bare reader while a trolley goes past. Sheet 0417 appears 19 times. Tablecloth 0088, only once, very weak. A towel from a bag leaning against the wall appears too, although it has not moved. This is what you have bought: a very fast witness, who repeats everything and understands nothing.`,
        `It is not a fault. The makers know it, and give tools to calm the flow. The documentation of Zebra, for example, describes [a counter of how many times the tag was seen, and a filter that sets how many seconds to wait before reporting it again](${L.zebraIot}). But the right setting is known only by your door.`,
        `The software does four things. First, it adds the full stops.`,
      ], preOrdered: [
        `**The silence window.** As long as pieces are being read, it is the same passage. After a few seconds of silence, the passage is closed.`,
        `**The direction.** Two antennas, one inside, one outside. Seen inside then outside: it is leaving. The other way: it is coming in. Seen on one side only: we ask.`,
        `**The strength of the signal.** “Read too weakly” means: perhaps the bag next to it. We keep the read, we mark it as doubtful, we do not erase it.`,
        `**What does not move.** A piece read all day in the same place has not gone past. It is asleep against the gate. Somebody has to move it.`,
      ], visual: 'fenetre', after: [
        `**Move the slider.** In this example the gate read some linen at 17 moments, and we know that 4 trolleys went past, since we made them up. With a window of 3 seconds, the software counts 6 passages: it cuts some trolleys in two. Between 5 and 8 seconds, it counts 4. At 9, it sees only 3: two trolleys were close behind each other and became one.`,
        `**There is no magic value.** It depends on the width of the door and the speed of your people. You find it by filming an hour of passages and comparing with the software. And you can help the machine: one tag on each trolley, and the confusion disappears, even when two trolleys stick together.`,
      ] },
      { heading: 'Three lists: present, missing, not expected', body: [
        `Here we are. The heart of RFID software is one comparison. On one side, **what we expect**: the 24 pieces written on Monday when the bag left. On the other, **what was read**. The result is never a single number. It is three lists.`,
        `**Open the bag in five ways.**`,
      ], visual: 'sac', after: [
        `Take the last case, the one from the scene. The reader says 24. We expected 24. A simple counter shows a green light. The lists say: 22 present, 24 − 22 = 2 missing, one sheet and one towel, and 2 pieces from another hotel. **The total was a polite lie.**`,
        `Look at the silent tag too. The software announces a missing piece. It is right, and it is mistaken: the sheet is in the bag, its chip is dead. **No software can tell an absent piece from a silent tag.** A hand can. That is why a missing piece first triggers a gesture: we open that bag. One bag, not all twelve.`,
        `And what if we expected nothing? If nobody wrote what left on Monday, there is no comparison to make. The reader gives a list, and the dispute is back. **The departure list is half of the system.** It is the half that people forget to buy.`,
      ] },
      { heading: 'A missing piece is not yet a lost piece', body: [
        `A sheet absent on Thursday may be in room 12. Or in tomorrow’s bag. Or under a bed. If the software shouts “lost” on the first evening, nobody will listen to it any more.`,
      ], preOrdered: [
        `**Absent.** We write the last place where it was seen, the time, and the bag it should have been in.`,
        `**Waiting.** A delay starts. You set it, piece by piece: a wedding tablecloth does not have the patience of a towel.`,
        `**Back.** It is read in another bag, on another day. The software closes the question by itself and keeps the trace.`,
        `**To be decided.** The delay is over. The case arrives in front of a person, with the last known place. That person chooses: wait longer, ask the hotel, declare it lost.`,
      ], after: [
        `In the example the delay is 10 days. The sheet comes back on the fourth day, in the bag of another floor. The towel does not. 2 − 1 = 1. On the tenth day somebody opens the case and calls. **The machine counts the days. It does not pronounce the loss.**`,
        `If your objects are crates or returnable bottles that the customer keeps for a long time, the reasoning by balance is different. It is told in [the 400 lost crates](${L.casiers}).`,
      ] },
      { heading: 'The life of a sheet, from one passage to the next', body: [
        `Once the passages are clean, a gift arrives without any extra work: each piece writes its own history. Sheet D-0417 has reached 62 washes and one repair. You will know when to replace it, and why.`,
        `**Tick your reading points, and see what you really know.**`,
      ], visual: 'vie', after: [
        `With the exit and the entry of the laundry, 3 questions out of 7 have an answer. We know that the sheet left, that it came back, how many times it was washed. But if it disappears, we do not know in whose hands. 7 − 3 = 4 questions stay open.`,
        `**Remove the arrival at the hotel when everything else is ticked.** 5 answers are left. And the most delicate one falls with it: lost at the hotel, or on the road? To answer, you need the four doors. It is often a good reason to give the hotel a simple hand reader. And sometimes a good reason not to ask the question.`,
        `**The end of life is decided at the table.** The software suggests: too many washes, too many repairs. Somebody looks at the fabric. A discarded piece leaves the list of what is expected. Otherwise it will be missing forever.`,
      ] },
      { heading: 'Linen management: the laundry software around the RFID', body: [
        `RFID is a sense, like sight. It does not do the work of the head. A laundry that serves hotels needs complete laundry software, with or without chips.`,
      ], list: [
        `**Whose is this piece?** The hotel’s, or yours, because you rent it out? The answer changes everything else.`,
        `**How many must be in circulation?** A part in the rooms, a part with you, a part in reserve. The software shows which one is getting thin.`,
        `**The departure slip** is filled with what was read, and the hotel receives the same list.`,
        `**The return slip** shows the three lists. Two signatures on a list are worth more than a memory.`,
        `**The pieces to treat:** stain, sewing, wrong sorting, discard.`,
        `**The rounds:** which bag in which lorry, for which hotel.`,
      ], after: [
        `If you receive customers at a counter instead, with a ticket and three shirts, your need is different: see [dry-cleaning software](${L.pressing}). On the hotel side, linen follows the rooms, the arrivals and the housekeeping: see [hotel management software](${L.hotel}).`,
      ] },
      { heading: 'RFID inventory: how to know that the zone was really covered', body: [
        `RFID inventory makes people dream. You walk down the aisle, and the pieces count themselves. It is true, except for one detail: **a reader never says “I did not look there”.** It stays quiet, and silence looks like an absence.`,
        `Here is how a serious inventory application settles this, in the example of a storeroom where 180 pieces are expected.`,
      ], preOrdered: [
        `**We cut the place into zones.** An aisle, a shelf, a cupboard. Nobody does “the warehouse”.`,
        `**We stick reference tags,** three per zone, in the difficult spots: at the bottom, at the back, behind a post. They never move.`,
        `**First pass.** 171 pieces read, and 2 reference tags out of 3. So the zone is not covered. The software does not show the missing ones yet. It says: “pass again from the other side”.`,
        `**Second pass,** from the opposite side. 8 new pieces, and the third reference answers. 171 + 8 = 179.`,
        `**Now we can talk.** 180 − 179 = 1 missing piece, with its name. We look for it with the hand reader, which beeps faster as we get closer.`,
      ], after: [
        `**Without the reference tags, you would have opened an investigation into 180 − 171 = 9 pieces, of which 8 were in their place.** This is how teams stop believing a tool.`,
        `You can then count one zone a day instead of closing for three days a year. Cycle counting and its gaps are explained in [the stock that is wrong in the application](${L.stock}). And the address of each shelf, in [how to organise a warehouse](${L.entrepot}).`,
      ] },
      { heading: 'RFID traceability: who, where, when, and a history nobody rewrites', body: [
        `RFID traceability is not a dot on a map. It is a well-made sentence: **this piece, seen in this place, at this time, in this direction, by this reader, with this person at the post.** Put these sentences end to end, and you have a history.`,
      ], list: [
        `**We add, we do not rub out.** A mistake is corrected with a new line, signed. The old one stays.`,
        `**A read and a typed entry do not look the same.** If somebody typed “received” by hand, the line says so.`,
        `**The time is the time at the door,** not the time of arrival at the server.`,
        `**Doubt is written too.** “Weak signal, not confirmed” is honest information.`,
        `**We know who can correct what.** See [roles, rights and the audit log](${L.roles}).`,
      ], after: [
        `And if you are asked to find all the pieces of one delivery or one date, the subject becomes the lot. It is covered in [traceability by lot](${L.lots}).`,
      ] },
      { heading: 'When the network goes down, the door keeps reading', body: [
        `A trolley does not stop because the router has restarted. If your system needs the internet to write a passage, it will lose exactly the one of Friday evening.`,
      ], list: [
        `**The door keeps everything at home,** in a small computer near the reader. Then it sends, in order.`,
        `**The expected list has already come down.** So the hand reader can say “missing” at the far end of a basement.`,
        `**Nothing arrives twice.** Each passage has its own number. If it is sent twice, it counts once.`,
        `**A silent door is visible.** “No news from gate 2 for an hour” is an alert. Otherwise you will believe that nothing went past.`,
      ], after: [
        `The test fits in one sentence: unplug the cable, pass three bags, plug it back in. **Three bags must arrive, with their real times.** The mechanics are in [the offline application](${L.horsligne}).`,
      ] },
      { heading: 'Connecting RFID to your stock software or your ERP', body: [
        `Here is a message for the IT manager. The first idea is often: “the reader has a network output, let us send it into the ERP”. **Do not do it.** Your ERP would receive sheet 0417 19 times, then a towel that has not moved. It would do what it knows how to do: 20 stock movements.`,
        `You need a layer between the two. It keeps the noise and sends only facts.`,
      ], preOrdered: [
        `**One truth per subject.** The ERP stays the master of items, customers and quantities. The RFID layer is the master of pieces and passages.`,
        `**We send passages, not reads.** “Bag 14, left at 8:12, 24 pieces, list attached.” One single message.`,
        `**Each message has a unique number.** The ERP can receive it twice without counting twice.`,
        `**A gap is not a movement.** Two missing pieces become a case, not an automatic stock issue.`,
        `**A table of refusals.** What the ERP did not accept stays visible, with the reason, until somebody deals with it.`,
      ], after: [
        `Your software has no API? A file dropped every hour sometimes does very well. The possible ways are in [integrating existing software](${L.api}). And if you are still looking for the ERP itself, here is [a sourced list](${L.erpList}).`,
      ] },
      { heading: 'The door that rings, and what it does not prove', body: [
        `A gate at the exit can ring when a piece goes past without being on a slip. That is useful. It is also the place where most damage is done, with one sentence too many.`,
        `**An alarm says: this number was read here, and no exit was planned. That is all.** It does not say why. The tag may have stayed in a pocket after a repair. The slip may have been forgotten by the office. The reader may have caught a box on the other side of the wall. Somebody may have bought this jacket yesterday.`,
      ], list: [
        `**The screen shows the object, not a suspicion.** “Drill 31, no exit slip”, and never “theft”.`,
        `**The first question is neutral:** “Do you have the slip with you?”`,
        `**A person looks, a person decides.** The software does not block an exit by itself, and keeps no list of suspects.`,
        `**We count the false alarms.** If the door rings for nothing ten times a day, nobody gets up for the eleventh.`,
      ] },
      { heading: 'When the tag is worn by somebody', body: [
        `A sheet has no private life. A gown with a nurse’s name on it does. The day the tag is in a uniform, a badge or a helmet, you are no longer following only an object. You are following a person, even without meaning to.`,
      ], list: [
        `**Say it.** Where the readers are, what they write, why, and who can look.`,
        `**Keep only what is useful.** To know that a gown has gone to the wash, there is no need to know at what time its owner took the corridor.`,
        `**Separate names from numbers.** The tag carries a number. The link with a person is elsewhere, and few people have access to it.`,
        `**Set an end date.** A history of passages does not have to last forever.`,
        `**Ask for the rules.** What applies to you is checked with the competent authority. This page does not say it in its place.`,
      ], after: [
        `For attendance and door opening, the subject is different and deserves its own tools: see [time clock and attendance software](${L.pointeuse}).`,
      ] },
      { heading: 'Other trades, the same question', body: [
        `Replace “sheet” with your object. The mechanics stay: expected, read, missing, not expected. What changes is the difficulty.`,
      ], list: [
        `**Clothes shop.** Count the shelves often, find the size M left in the back room. The rest of the trade is in [clothes shop software](${L.boutique}).`,
        `**Hospital.** Linen, pumps, wheelchairs that people look for from floor to floor. A lot of metal and liquids: test for a long time. See also [hospital software](${L.hopital}).`,
        `**Library.** Loans, returns, and the inventory of a shelf without taking the books out. See [library management](${L.biblio}).`,
        `**Tools and rental.** Who has drill 31, and did it come back complete? Take tags made for metal. See [equipment rental](${L.location}).`,
        `**Pallets and bins.** A gate at the dock, one tag per carrier. Few objects, big movements: often the simplest first project.`,
        `**Archives.** The file is not lost, it is on a desk. One read per desk, once a week. For the documents themselves, see [document management software](${L.gedList}).`,
        `**Livestock.** The animal has its number, the rest is another world: see [connected farming](${L.elevage}).`,
      ] },
      { heading: 'Buying an RFID reader in Algeria: what to ask the supplier', body: [
        `You will find sellers. Some are quoted, in their own words, in [our sourced list of access control and RFID in Algeria](${L.pointeuseList}). Before signing, ask these questions in writing. And get a written answer.`,
      ], preOrdered: [
        `**“Does the reader have a development kit, and can I read the documentation before buying?”** This is the question that saves projects. A good sign: public documentation, such as [Zebra’s Android guide](${L.zebraSdk}).`,
        `**“Does it work without the maker’s cloud?”** Unplug the internet during the demonstration, and watch.`,
        `**“On which radio band does it transmit, and do you have written proof that it is authorised in Algeria?”** The band changes from one region of the world to another, and [a reader must be set for the country where it is used](${L.rainLessons}). Ask the supplier for the document, then check with the competent authority. Do not order before that.`,
        `**“Are the tags and the reader made for the same band?”** A batch bought elsewhere may answer very badly.`,
        `**“Battery, charger, trigger, cable: who has them in stock here?”** A hand reader falls. It is its destiny.`,
        `**“How many washes, at what temperature, under which press?”** In writing, then in your own machine.`,
        `**“Can I have ten tags of each kind to try?”** Somebody who refuses has answered you.`,
      ] },
      { heading: 'Free RFID software: what the maker’s demo does', body: [
        `Almost every reader arrives with a small free program. It is useful. Install it on the first day.`,
      ], list: [
        `**What it does well:** show the numbers live, set the power, check an antenna, write a tag, export a list.`,
        `**What it usually does not do:** know your pieces, know what you were expecting, close a passage, keep the history, manage rights, talk to your stock.`,
      ], after: [
        `Open-source software exists too, and libraries for developers. **With a reader, an export and a spreadsheet, you can already make the comparison once, by hand.** Paste the list that was read next to the expected list, and look for the differences. It is even the best way to understand what you are going to ask for. When you do it for the third time in the week, you will know that the trial is over.`,
      ] },
      { heading: 'Ready-made product, or software built for you', body: [
        `Both roads are good. Not for the same people.`,
      ], list: [
        `**A ready-made product suits you** if your trade is a classic one and if you accept its way of working. Products exist for libraries, clothes, linen. Bring your dirtiest bag to the demonstration: two pieces short, two extra, one dead chip.`,
        `**A module in your current software** suits you if your publisher offers one. Ask to see the three lists, not just the counter.`,
        `**Software built for you** makes sense when your rules are your trade, when several readers and several sites must talk together, or when nobody knows how to connect what exists.`,
      ], after: [
        `And a fourth way, too rarely mentioned: **stay with barcodes for one more year,** and put your lists in order. Here is [stock management software](${L.stockList}) that does it very well. RFID will wait, and will work better on that day.`,
      ] },
      { heading: 'AI: useful for trends, useless for counting', body: [
        `A tag answered, or it did not. There is nothing to guess here, and a model must not be left to guess. Artificial intelligence is useful further on, when there are months of history to look at.`,
      ], list: [
        `**A strange pattern.** This customer always returns less on Mondays. This gate has been reading worse since a shelf was put up. The model shows it, a person goes to see.`,
        `**A forecast of linen losses.** At this pace, one size of sheet will run short before the summer. It is an estimate to discuss, not an order to place.`,
        `**A question in everyday language.** “Which tablecloths have not been seen for a month?” The AI translates the question, the database gives the answer.`,
      ], after: [
        `**For everything else, a simple rule is better.** “Not seen for 10 days: to be decided.” “Read on both sides: exit.” A rule can be explained to a team in one sentence. A score cannot.`,
      ] },
      { heading: 'How RFID software is built: a proof at every step', body: [
        `We do not start by installing gates. We start with a bag. A step is finished when somebody can show it, with your pieces, in your room.`,
      ], preOrdered: [
        `**One bag, counted three times.** Proof: three reads, the same list. Then we empty the bag and compare by hand, piece by piece.`,
        `**Three lists.** Proof: we secretly take out two pieces, slip in a foreign one, and the screen says which ones.`,
        `**The tagging.** Proof: a tag is replaced, and the history of the sheet goes on.`,
        `**A real door.** Proof: an hour of passages on film, and the software counts the same trolleys as the video, in the same direction.`,
        `**One inventory zone.** Proof: the application refuses to conclude as long as the reference tags have not all answered.`,
        `**The cut.** Proof: cable unplugged, three bags, and three passages on arrival with the right time.`,
        `**The link with your stock.** Proof: a passage sent twice counts only once.`,
        `**One single customer, for real.** Proof: a dispute settled by opening a list, without raising a voice.`,
      ], after: [
        `If the first step fails, so much the better. You have learned, with a single bag, that you needed another tag or another place. **The rest is bought only afterwards.** For the sensors and machines around it, the same caution is described in [choosing an IoT integrator](${L.iot}).`,
      ] },
      { heading: 'The page to send to any company', body: [
        `One page, your words. With it, three companies answer the same question.`,
      ], preOrdered: [
        `**The object:** what it is, what it is made of, how many, and what it goes through.`,
        `**The question,** only one: “what is missing from this bag?”, “where is this pump?”, “how many are left?”`,
        `**Today:** how you count, how many people, at what moment it becomes wrong.`,
        `**The expected list:** does it exist? In which software? An example, names hidden.`,
        `**The places:** a photo of each door, its width, the metal and water around it, a socket, the network.`,
        `**What you already have:** make and model of the reader, kind of tags, a photo of each.`,
        `**The software to connect,** and the person who knows it.`,
        `**What you will do with a missing piece,** and who decides.`,
        `**The proof you want to see first.**`,
      ], after: [
        `To go further than this page, see [the specification and the comparison of three quotes](${L.cahier}).`,
      ] },
      { heading: 'The best companies to develop RFID software in Algeria', body: [
        `This page ranks nobody. Here are lists that cite their sources, then the same questions for everyone.`,
      ], list: [
        `**For readers, badges and gates:** the [suppliers of access control and RFID](${L.pointeuseList}).`,
        `**For the software:** [custom software development](${L.surMesure}) and [IT companies](${L.info}).`,
        `**For the application of the hand reader:** the [mobile app development companies](${L.mobiles}).`,
        `**For a line, a conveyor, a controller:** [industrial automation](${L.autoList}).`,
        `**For stock already on barcodes:** the [stock management software](${L.stockList}).`,
      ], after: [
        `And seven questions to ask every company, ours included.`,
      ], ordered: [
        `**“Show me a wrong bag whose count is right.”** If the screen stays green, look elsewhere.`,
        `**“What happens to a tag read 19 times?”** And to the one read once, very weakly?`,
        `**“How do you know that a zone was really walked through?”**`,
        `**“Unplug the internet.”** And watch.`,
        `**“Have you read the documentation of my reader?”** The good answer starts with “send it to me”.`,
        `**“Would you advise me to use barcodes?”** Somebody who never says yes is selling chips.`,
        `**“In whose name are the code, the hosting and the accounts?”** In yours, in writing.`,
      ] },
      { heading: 'Symloop: we start with one bag', body: [
        `Symloop is a software company in Algiers and Sétif. More than 100 projects delivered. It builds custom software, iOS and Android apps, web platforms, SaaS and AI systems. Readers and tags are chosen from a supplier, with the questions of this page.`,
        `Here is what you receive with us.`,
      ], list: [
        `**A written scope before starting:** the pieces, the reading points, the rules, and what is not in the first version.`,
        `**A demonstration every two weeks,** with your own pieces, including the wrong bag.`,
        `**The code and the accounts in your name.**`,
        `**A private AI if you need one,** on your servers or in Europe.`,
        `**A rating of 5.0 on Clutch,** which you can read for yourself.`,
      ], after: [
        `See our work on [software development](${L.soft}), [mobile applications](${L.mobile}) and [AI systems](${L.ai}). Or [send us a message](${L.contact}) with a photo of your object, a photo of the door, and the question you cannot answer. If a barcode is enough, we will tell you.`,
      ] },
      { heading: 'Frequently asked questions', faq: [
        { q: 'What is RFID software?', a: `It is the program that receives the numbers read by an RFID reader and gives them a meaning. It removes the repeats, recognises the passages, compares with what was expected and shows three lists: present, missing, not expected. It also keeps the history of each piece and shares it with your stock or your ERP.` },
        { q: 'RFID vs barcode: what is the difference?', a: `A barcode is read one at a time, and it must be seen. A long-range RFID tag is read without being seen, and many at once. The barcode is still the right choice at the till, for few objects or when each item is already in the hand. RFID makes sense for closed bags, piles and fast passages.` },
        { q: 'RFID and NFC: what is the difference?', a: `NFC is a kind of RFID that works almost by contact, at about 4 cm or less according to Android. It suits badges and deliberate gestures. UHF, or RAIN, reads from further away and several tags at once. It suits inventories and doors.` },
        { q: 'Can a phone read an RFID tag?', a: `Many phones read NFC tags, from very close. As a rule, they do not read the UHF tags used for inventories, because the wave is not the same. For those, you need a professional device or an accessory. Always ask for a trial with your own phone.` },
        { q: 'What does an RFID chip contain?', a: `Mostly a number, sometimes with a little memory. The name of the object, its owner, its dates and its history are in the database of the software. If the tag is damaged, a new one is fitted and linked to the same piece: nothing is lost.` },
        { q: 'Where can I buy an RFID reader in Algeria?', a: `Suppliers of access control and RFID are gathered in our sourced list. Ask for the documentation, the development kit, operation without the cloud, spare parts and written proof that the radio band is authorised in Algeria. Check this last point with the competent authority before ordering.` },
        { q: 'Do RFID tags survive washing?', a: `Some are made for linen, others are not. Ask in writing for the number of washes, the temperature and the pressure they stand, then try ten tags of each kind in your own machine. Plan the replacement too: a dead tag must be changed without losing the history of the piece.` },
        { q: 'Is an RFID inventory reliable?', a: `It is if you know that the zone was really covered. Put reference tags in the difficult spots, make a second pass from the other side, and only then look at the missing ones. From time to time, compare one zone by hand. Trust no rate promised in a brochure.` },
        { q: 'Is there free RFID software?', a: `Yes. Makers often supply a demonstration program, and open-source tools exist. They show the numbers and set the reader. Usually they know neither your pieces nor what you were expecting. It is perfect for testing tags and understanding your need.` },
        { q: 'How do you connect RFID to an ERP or stock software?', a: `Put a layer between the reader and the ERP. It turns raw reads into passages, then sends one single message per passage, with a unique number. A missing piece becomes a case to deal with, not an automatic stock movement.` },
        { q: 'Does an RFID alarm at the exit prove a theft?', a: `No. It proves that a number was read with no exit planned. The slip may have been forgotten, the tag may have stayed in a pocket, or the reader may have caught an object nearby. Show the object, ask a neutral question and let a person decide.` },
        { q: 'What is the best company to develop RFID software in Algeria?', a: `The one that starts with a bag counted three times, shows you the three lists, reads the documentation of your reader and can tell you when a barcode is enough. Compare three companies with the seven questions of this page. Symloop, in Algiers and Sétif, answers the same questions.` },
      ] },
    ],
    pullQuotes: [
      { after: 1, text: 'The tag is a number plate, not a file.' },
      { after: 9, text: 'The count is right. The bag is wrong.' },
      { after: 17, text: 'A door that rings never says why.' },
    ],
    cta: { eyebrow: 'From the first beep to the signed list', title: 'Which bag do you never manage to count?', body: 'Send us a photo of the object, a photo of the door and the question that comes back every week. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. Written scope before starting, a demonstration every two weeks, code and accounts in your name.' },
    related: { label: 'Read next', items: [
      { href: L.stock, kind: 'Stock', name: 'Wrong stock: the journal of movements and cycle counts' },
      { href: L.entrepot, kind: 'Warehouse', name: 'Organising a warehouse: addresses, paths, errors' },
      { href: L.casiers, kind: 'Returnables', name: 'We lost 400 crates: the balance per customer' },
      { href: L.pressing, kind: 'Linen', name: 'Dry-cleaning software: tickets, items, pick-ups' },
      { href: L.api, kind: 'Integration', name: 'Connecting existing software, with or without an API' },
      { href: L.iot, kind: 'In the field', name: 'Choosing an IoT integrator: the pilot line' },
    ] },
  },
  ar: {
    kind: 'RFID · بطاقات وقارئات ومرورات وجرد وتتبّع وبياضات · الجزائر · 2027',
    title: 'برنامج RFID في الجزائر (2027): الجرد والتتبّع والبطاقات والقارئات، ومتى يكفي الرمز الشريطي',
    dek: 'يبدأ برنامج RFID حيث يتوقف القارئ. القارئ يعطي قائمة أرقام طويلة جداً، فيها تكرار وفيها ثغرات. أما البرنامج فيقول أي قطع مرّت، وأيها ناقصة، وأيها لا شأن لها هنا. إليكم كيف نصل إلى ذلك، مع كيس واحد فيه 24 قطعة من البياضات.',
    publishedAt: 'ديسمبر 2026', readTime: '24 دقيقة قراءة', author: 'Symloop', about: ['برنامج RFID', 'الجرد بتقنية RFID', 'التتبع بتقنية RFID', 'بطاقة RFID', 'قارئ RFID', 'RFID أو الرمز الشريطي', 'RFID وNFC', 'إدارة البياضات', 'برنامج المغسلة', 'تقنية RFID في الجزائر'],
    intro: [
      `**برنامج RFID له عمل صعب واحد: أن يحوّل ضجيجاً من الأرقام إلى جواب يمكن التوقيع عليه.** قراءة البطاقات هي الجزء السهل، ويقوم بها أي قارئ خرج من علبته. أما ما لا يستطيع قوله فهو: هل هذه القائمة هي الصحيحة؟`,
      `ربما أنتم صاحب العمل الذي يدوم الجرد عنده أياماً ثم يصبح خاطئاً في صباح اليوم التالي: بياضات أو ملابس أو أدوات أو أجهزة مستشفى أو مستودع. وربما اشتريتم بطاقات وقارئاً، وتشاهدون الأرقام تمرّ ولا تعرفون ماذا تفعلون بها. أو أنتم مسؤول المعلوماتية، ويُطلب منكم «توصيل RFID» ببرنامج المخزون. هذه الصفحة لكم أنتم الثلاثة.`,
      `**ما لا تفعله هذه الصفحة.** لا تعطي سعراً ولا مدة إنجاز ولا نسبة قراءة موعودة ولا نصيحة قانونية، ولا ترتّب أي منتج. المغسلة وفنادقها وكل أرقامها مثال مركّب. وحين نقول كيف تتصرف بطاقة أو قارئ، نحيلكم إلى صفحة رسمية قرأناها في ديسمبر 2026.`,
    ],
    sections: [
      { heading: 'أربع وعشرون قطعة، وجملة واحدة: «هناك نقص»', body: [
        `هذا مشهد مركّب للمثال. مغسلة صناعية تغسل الشراشف والمناشف وأغطية الطاولات لعدة فنادق. يوم الاثنين يخرج كيس نظيف: 12 شرشفاً و8 مناشف و4 أغطية طاولات، أي 12 + 8 + 4 = 24 قطعة. ويوم الخميس يعود متّسخاً، فوق عربة، مع أحد عشر كيساً آخر.`,
        `يتصل الفندق: «هناك نقص.» وتجيب المغسلة: «هذا ما أعدتموه إلينا.» لا أحد يكذب، ولا أحد يعرف. من سيفتح كيساً من الشراشف المتّسخة، ويُخرج كل قطعة، ويبحث عن الملصق، ويصوّب نحو الرمز الشريطي، ثم يعيد ذلك إحدى عشرة مرة؟`,
        `فيشتري أحدهم بطاقات RFID وقارئاً. يمرّ القارئ أمام الكيس المغلق، وتُظهر الشاشة 24. فيتنفّس الجميع.`,
        `ومع ذلك، في هذا الكيس قطعتان ناقصتان، وقطعتان أخريان جاءتا من فندق مجاور. 22 + 2 = 24. **العدد صحيح، والكيس خاطئ.** هذا هو كل الفرق بين شراء قارئ وامتلاك برنامج. تذكّروا هذا الكيس، فسنفتحه لاحقاً.`,
      ] },
      { heading: 'نظام RFID بكلمات بسيطة', body: [
        `RFID تعني التعرّف بموجات الراديو. انسوا الاختصار. نظام RFID هو أربعة أشياء يكلّم بعضها بعضاً.`,
      ], preOrdered: [
        `**البطاقة.** يقال لها أيضاً شريحة RFID أو ملصق RFID. هي شريحة صغيرة جداً وهوائي صغير، تُلصق أو تُخاط أو تُصبّ داخل القطعة. ومعظمها بلا بطارية: تأخذ الطاقة من القارئ نفسه، كما تشرح [صفحة الأسئلة الشائعة لدى RAIN Alliance](${L.rainFaq}).`,
        `**الهوائي.** يرسل الموجة ويستمع إلى الجواب. ومكانه أهمّ من علامته التجارية.`,
        `**قارئ RFID.** يسأل «من هنا؟» دون توقف، ويسجّل كل جواب.`,
        `**البرنامج.** يعرف أن هذا الرقم شرشف، ولمن هو، وأين يجب أن يكون. ومن دونه لا تعرف الثلاثة الأخرى شيئاً.`,
      ], after: [
        `**ماذا تحمل بطاقة RFID فعلاً؟ رقماً.** ومعه أحياناً ذاكرة صغيرة. لا اسم الفندق، ولا تاريخ آخر غسل، ولا صورة. كل ذلك يعيش في قاعدة بياناتكم. البطاقة لوحة ترقيم، لا ملفّ.`,
        `ويمكن أن يتبع هذا الرقم معياراً. معيار GS1 اسمه EPC: [معرّف عالمي صُمّم ليكون فريداً لأي شيء مادي](${L.gs1}). ويخصّص أرقاماً حتى للأشياء التي تعود، مثل صندوق يُستعمل مرات عدة. إذا كانت قطعكم لا تخرج من عندكم وعند زبائنكم، فقد يكفي ترقيم خاص بكم. وإذا كانت تختلط بقطع شركات أخرى، فالمعيار يمنع التصادم.`,
      ] },
      { heading: 'الشارة وNFC وUHF: الفرق بين العائلات', body: [
        `كلمة «RFID» اسم عائلة، وأبناء العمّ لا يقومون بالعمل نفسه. وكثير من المشتريات الفاشلة يأتي من هنا.`,
      ], list: [
        `**التردد المنخفض.** بضعة سنتيمترات، وبطاقة واحدة في كل مرة. نجده عند الحيوانات وفي بعض المفاتيح، بحسب [كتيّب RAIN Alliance](${L.rainBook}).`,
        `**التردد العالي، ومنه NFC.** شارات المكاتب، وبطاقات النقل، وكتب المكتبات. تُقرَّب البطاقة فنسمع صفيراً.`,
        `**UHF،** ويقال لها أيضاً RAIN. هي التي تقرأ كيساً مغلقاً. تتحدث RAIN Alliance عن بطاقات تُقرأ [حتى مسافة 10 أمتار، دون رؤيتها، عبر معظم المواد مثل الكرتون أو الخشب](${L.rainFaq}). والكلمة المهمة هي «حتى»: عندكم ستكون المسافة هي ما تقيسونه.`,
      ], after: [
        `**ما الفرق بين RFID وNFC؟** تقنية NFC نوع من RFID، صُنع ليكاد يلمس القارئ. يتحدث أندرويد عن مسافة [نحو 4 سم أو أقل](${L.aNfc}). وهذه ميزة لا عيب: لا أحد يفعّل شارته خطأً وهو يمشي في الرواق.`,
        `**والهاتف الذي في جيبكم؟** يقرأ في الغالب NFC. وعلى iPhone تصف Apple قراءة [بطاقات NFC من الأنواع 1 إلى 5](${L.apple}). لكنه في العادة لا يقرأ UHF، فالموجة ليست نفسها. والقطاع يعمل على ذلك، عبر [مجموعة مخصّصة لقراءة RAIN في الهواتف الذكية](${L.rainPhones}). وفي انتظار ذلك، تحتاجون إلى جهاز مصنوع لهذا الغرض أو إلى ملحق. وإذا قال لكم بائع «أي هاتف سيقرأ بطاقاتكم من بعيد»، فاطلبوا منه أن يفعل ذلك أمامكم، بهاتفكم أنتم.`,
      ] },
      { heading: 'RFID أم الرمز الشريطي؟ ابدؤوا بالسؤال', body: [
        `كثيراً ما نُسأل: هل تقنية RFID أفضل من الرمز الشريطي؟ كأننا نسأل هل الشبكة أفضل من الصنّارة. **الأمر يتوقف على ما تريدون صيده.**`,
        `**اختاروا سؤالاً، وانظروا أي كتلة تضيء.**`,
      ], visual: 'question', after: [
        `إليكم متى يبقى الرمز الشريطي هو الجواب الصحيح. نقولها بصراحة، لأن ذلك يحدث كثيراً.`,
      ], ordered: [
        `**كل قطعة تُمسك باليد أصلاً،** واحدة واحدة. عند الصندوق، أو على المنضدة، أو عند مراقبة طرد.`,
        `**الملصق ظاهر** ويبقى نظيفاً.`,
        `**عدد الأشياء قليل.** مع 200 أداة وجرد واحد في الشهر، يكفي رمز شريطي وقليل من الانضباط.`,
        `**الشيء يخرج ولا يعود أبداً.** عندها تدفعون ثمن شريحة تقوم برحلة واحدة. أحياناً يستحق الأمر. احسبوه.`,
        `**أرقامكم خاطئة من قبل.** تقنية RFID لا تصلح مخزوناً سيّئ المسك، بل تكشفه أسرع. ابدؤوا بـ[سجل الحركات](${L.stock}).`,
      ] },
      { heading: 'ما يعيق القراءة: الماء والمعدن والكومة والقدرة', body: [
        `موجة الراديو ليست سحراً. تعبر القطن الجاف، وتختنق في الماء، وترتدّ عن المعدن. نشرت RAIN Alliance دليلاً صغيراً عن أخطاء الميدان، وهو صريح جداً: [الماء والرطوبة وحتى اليد التي تمسك البطاقة تُفسد ضبطها](${L.rainLessons}).`,
        `**غيّروا ما يحيط بالبطاقات الـ 24.** الأرقام من الخيال لتوضيح الفكرة، ولا تقيس أي منتج.`,
      ], visual: 'autour', after: [
        `في المثال، تُضيّع البياضات المبلّلة 9 بطاقات من 24، فتبقى 15. وتُخفي العربة المعدنية 7. وتُخفي الكومة المضغوطة 11. أما الحالة الأخيرة فهي الأكثر خداعاً: **مع قدرة عالية جداً لا ينقص شيء، لكن 6 قطع من الغرفة المجاورة تدخل قائمتكم.** 24 + 6 = 30.`,
        `وهناك نقطتان أقلّ شهرة. للبطاقة اتجاه: إذا رآها القارئ من حافتها أجابت بضعف. ولا أحد يختار اتجاه شرشف في كيس، لذلك نكثر من الزوايا. والبطاقة الموضوعة على المعدن يجب أن تكون مصنوعة للمعدن. أما البطاقة العادية الملصقة على قارورة غاز أو محرّك فتصمت.`,
        `**عادة يجب التخلّي عنها: رفع القدرة.** منطقة قراءة قصيرة ومضمونة خير من منطقة واسعة تلتقط الجيران.`,
      ] },
      { heading: 'الاختبار الذي تجرونه عندكم، قبل طلب ألف بطاقة', body: [
        `يُظهر فيديو العرض صناديق جافة ومرتّبة في قاعة فارغة. أما قاعتكم ففيها أنابيب وبخار وناس مستعجلون. ويقول الدليل نفسه إن نتيجة المختبر هي [أفضل حالة ممكنة، لا توقّع](${L.rainLessons}). فاطلبوا بعض العيّنات وافعلوا ما يلي.`,
      ], preOrdered: [
        `**خذوا ثلاثة أنواع من البطاقات،** عشراً من كل نوع. النوع الواحد لا يعلّمكم شيئاً.`,
        `**ضعوها على قطعكم الحقيقية.** شراشفكم وصناديقكم ومثاقبكم.`,
        `**اكتبوا باليد القائمة الدقيقة** لما تضعونه في الكيس. هذه هي حقيقتكم.`,
        `**اقرؤوا ثلاث مرات دون لمس شيء.** يجب أن تكون القوائم الثلاث متطابقة.`,
        `**صعّبوا الأمر.** بلل، وضغط، وداخل العربة، وعند الجدار، ومع كيس ثانٍ على بعد مترين.`,
        `**دعوا البطاقة تعيش.** غسل وتجفيف وكيّ وصدمات وبرد: ما ستتعرّض له عندكم، عدة مرات متتالية. ثم أعيدوا القراءة.`,
        `**سجّلوا الفائتة والدخيلة كلّاً على حدة.** ليستا المرض نفسه.`,
      ], after: [
        `احتفظوا بهذه الورقة. إنها أنفع من كل المنشورات الدعائية، وستُخرجونها يوم يقول أحدهم «كان يعمل أفضل من قبل».`,
      ] },
      { heading: 'قطعة واحدة، رقم واحد: يوم تركيب البطاقات', body: [
        `قبل قراءة أي شيء، يجب ربط كل بطاقة بقطعة. يسمّى ذلك الإدخال في الخدمة. إنه عمل بطيء وممل قليلاً، وكل شيء يقوم عليه.`,
        `على الطاولة، يأخذ شخص شرشفاً، ويخيط البطاقة أو يلصقها، ويقرؤها وحدها، فيسأل البرنامج: ما هذا؟ لمن؟ أي مقاس؟ منذ متى؟ صار اسم الشرشف الآن D-0417. ثم ننتقل إلى التالي.`,
      ], list: [
        `**رقم واحد فقط في المنطقة.** إذا رأى القارئ رقمين، يرفض البرنامج الربط. وإلا أخذ الشرشف رقم غطاء الطاولة الموضوع بجانبه.`,
        `**الرقم المكرّر يُوقَف فوراً.** قطعتان بالرقم نفسه تصيران قطعة واحدة موجودة في مكانين.`,
        `**البطاقة الصامتة تُرمى** قبل الخياطة، لا بعدها.`,
        `**البطاقة الميتة تُستبدل دون قتل التاريخ.** يُربط الرقم الجديد بالشرشف نفسه D-0417. ويبقى القديم مكتوباً مع تاريخه.`,
        `**يُقفل الرقم** بعد كتابته. ينصح دليل RAIN Alliance [بألا تُترك بطاقة مفتوحة لإعادة الكتابة](${L.rainLessons}).`,
        `**علامة ظاهرة بجانبها.** الرقم مكتوباً بوضوح، أو رمز شريطي. ففي اليوم الذي تصمت فيه الشريحة، يجب أن يستطيع إنسان القراءة.`,
      ], after: [
        `لستم مجبرين على تجهيز كل شيء دفعة واحدة. خذوا زبوناً واحداً أو طابقاً واحداً أو عائلة واحدة من الأشياء. أما خلط قطع مجهّزة بقطع غير مجهّزة فهو أسوأ الأحوال: كل صمت يصير سؤالاً. وعن طباعة الملصقات ومقاسها، انظروا [الطباعة من تطبيقكم](${L.imprimer}).`,
      ] },
      { heading: 'بوابة، نفق، قارئ يدوي، طاولة: لكل سؤال مكان', body: [
        `قارئ RFID ليس «جيداً» أو «سيئاً». إنه يجيب عن سؤال واحد في مكان واحد. اكتبوا السؤال قبل فتح أي كتالوغ.`,
      ], list: [
        `**البوابة** تحيط بباب. تجيب عن: ماذا مرّ الآن؟ ترى بسرعة، لكنها ترى أيضاً ما هو متروك بجانبها.`,
        `**النفق** صندوق مغلق يمرّ فيه كيس أو كرتون. يجيب عن: ماذا يوجد بالضبط في هذا الكيس؟ وهو الأهدأ، لأن الجيران يبقون خارجه.`,
        `**القارئ اليدوي** يذهب إلى الأشياء. يجيب عن: ماذا يوجد في هذا الممر، وأين القطعة التي أبحث عنها؟`,
        `**الطاولة** تقرأ قطعة واحدة في كل مرة. تجيب عن: من أنت، وماذا يجب أن نفعل بك؟ هنا نخيط ونصلح ونقرّر.`,
      ], after: [
        `في المثال، تبدأ المغسلة بنقطتين: خروج النظيف ودخول المتّسخ. لا بعشر. **نقطة قراءة لا ينظر إليها أحد تجلب من الارتباك أكثر مما تجلب من الحقيقة.**`,
      ] },
      { heading: 'من الضجيج إلى المرور: ماذا يفعل البرنامج بالقراءات الخام', body: [
        `انظروا إلى شاشة قارئ وحده أثناء مرور عربة. يظهر الشرشف 0417 عدداً من المرات: 19. ويظهر غطاء الطاولة 0088 مرة واحدة، ضعيفاً جداً. وتظهر أيضاً منشفة من كيس مسنود إلى الجدار، مع أنها لم تتحرك. هذا ما اشتريتموه: شاهد سريع جداً، يكرّر كل شيء ولا يفهم شيئاً.`,
        `ليس هذا عيباً. فالمصنّعون يعرفونه، ويعطون أدوات لتهدئة التدفق. تصف وثائق Zebra مثلاً [عدّاداً لعدد المرات التي شوهدت فيها البطاقة، ومرشّحاً يحدّد كم ثانية ننتظر قبل الإبلاغ عنها من جديد](${L.zebraIot}). لكن الضبط الصحيح لا يعرفه إلا بابكم.`,
        `يقوم البرنامج بأربعة أشياء. أولها أنه يضع النقاط.`,
      ], preOrdered: [
        `**نافذة الصمت.** ما دامت القطع تُقرأ، فهو المرور نفسه. وبعد بضع ثوانٍ من الصمت يُغلق المرور.`,
        `**الاتجاه.** هوائيان، واحد في الداخل وواحد في الخارج. شوهدت في الداخل ثم في الخارج: إنها تخرج. والعكس: إنها تدخل. وإذا شوهدت من جهة واحدة فقط، نسأل.`,
        `**قوة الإشارة.** «قراءة ضعيفة جداً» تعني: ربما الكيس المجاور. نحتفظ بالقراءة، ونعلّمها بأنها مشكوك فيها، ولا نمحوها.`,
        `**ما لا يتحرّك.** قطعة قُرئت طوال اليوم في المكان نفسه لم تمرّ. إنها نائمة بجانب البوابة، ويجب نقلها.`,
      ], visual: 'fenetre', after: [
        `**حرّكوا المؤشّر.** في هذا المثال قرأت البوابة بياضات في 17 لحظة، ونحن نعرف أن 4 عربات مرّت، لأننا من ركّبها. مع نافذة من 3 ثوانٍ يعدّ البرنامج 6 مرورات: إنه يقطع بعض العربات نصفين. وبين 5 و8 ثوانٍ يعدّ 4. وعند 9 لا يرى سوى 3: كانت عربتان متقاربتين فصارتا واحدة.`,
        `**لا توجد قيمة سحرية.** الأمر يتوقف على عرض الباب وسرعة فريقكم. ونجد القيمة بتصوير ساعة من المرورات ومقارنتها بالبرنامج. ويمكن مساعدة الآلة: بطاقة على كل عربة، فيختفي الخلط حتى لو التصقت عربتان.`,
      ] },
      { heading: 'ثلاث قوائم: الموجودة والناقصة وغير المنتظرة', body: [
        `وصلنا. قلب برنامج RFID مقارنة واحدة. من جهة، **ما ننتظره**: القطع الـ 24 المكتوبة يوم الاثنين عند الخروج. ومن الجهة الأخرى، **ما قُرئ**. والنتيجة ليست رقماً واحداً أبداً، بل ثلاث قوائم.`,
        `**افتحوا الكيس بخمس طرق.**`,
      ], visual: 'sac', after: [
        `خذوا الحالة الأخيرة، تلك التي في المشهد. القارئ يقول 24، وكنا ننتظر 24. فيُظهر العدّاد البسيط ضوءاً أخضر. أما القوائم فتقول: الموجودة 22، والناقصة 24 − 22 = 2، شرشف ومنشفة، ومعها قطعتان من فندق آخر. **كان المجموع كذبة مهذّبة.**`,
        `وانظروا أيضاً إلى البطاقة الصامتة. يعلن البرنامج عن قطعة ناقصة. إنه محقّ ومخطئ معاً: الشرشف في الكيس، وشريحته ميتة. **لا يستطيع أي برنامج التمييز بين قطعة غائبة وبطاقة صامتة.** أما اليد فتستطيع. لذلك تؤدي القطعة الناقصة أولاً إلى حركة: نفتح ذلك الكيس بالذات. كيساً واحداً، لا الاثني عشر.`,
        `وماذا لو لم نكن ننتظر شيئاً؟ إذا لم يكتب أحد ما خرج يوم الاثنين، فلا مقارنة ممكنة. يعطي القارئ قائمة، ونعود إلى الخلاف. **قائمة الخروج هي نصف النظام.** وهي النصف الذي ينسى الناس شراءه.`,
      ] },
      { heading: 'القطعة الناقصة ليست بعدُ قطعة ضائعة', body: [
        `شرشف غائب يوم الخميس قد يكون في الغرفة 12، أو في كيس الغد، أو تحت سرير. وإذا صرخ البرنامج «ضاع» منذ المساء الأول، فلن يصغي إليه أحد بعد ذلك.`,
      ], preOrdered: [
        `**غائبة.** نسجّل آخر مكان شوهدت فيه، والساعة، والكيس الذي كان يجب أن تكون فيه.`,
        `**قيد الانتظار.** تبدأ مهلة. أنتم من يحدّدها، قطعة بقطعة: غطاء طاولة لحفل زفاف ليس له صبر منشفة.`,
        `**عادت.** قُرئت في كيس آخر، في يوم آخر. يغلق البرنامج السؤال وحده ويحتفظ بالأثر.`,
        `**تنتظر قراراً.** انتهت المهلة. يصل الملفّ إلى شخص، ومعه آخر مكان معروف. وهذا الشخص يختار: ننتظر أكثر، أو نسأل الفندق، أو نعلن ضياعها.`,
      ], after: [
        `في المثال، المهلة 10 أيام. يعود الشرشف في اليوم الرابع، في كيس طابق آخر. أما المنشفة فلا. 2 − 1 = 1. وفي اليوم العاشر يفتح شخص الملفّ ويتصل. **الآلة تعدّ الأيام، ولا تنطق بحكم الضياع.**`,
        `وإذا كانت أشياؤكم صناديق أو قارورات مسترجعة يحتفظ بها الزبون طويلاً، فالحساب بالرصيد مختلف. وهو مشروح في [الصناديق الـ 400 الضائعة](${L.casiers}).`,
      ] },
      { heading: 'حياة شرشف، من مرور إلى مرور', body: [
        `حين تصير المرورات نظيفة، تصل هدية دون عمل إضافي: كل قطعة تكتب تاريخها. الشرشف D-0417 وصل إلى 62 غسلة وإصلاح واحد. ستعرفون متى تستبدلونه، ولماذا.`,
        `**حدّدوا نقاط القراءة عندكم، وانظروا ما تعرفونه حقاً.**`,
      ], visual: 'vie', after: [
        `مع خروج المغسلة ودخولها، الأسئلة التي لها جواب: 3 من 7. نعرف أن الشرشف خرج، وأنه عاد، وكم مرة غُسل. لكن إذا اختفى، فلا نعرف بين أي أيدٍ. وتبقى أسئلة مفتوحة: 7 − 3 = 4.`,
        `**ألغوا نقطة الوصول إلى الفندق بعد تحديد كل ما عداها.** يبقى 5 أجوبة. ويسقط معها أكثر الأسئلة حساسية: ضاع في الفندق أم في الطريق؟ للإجابة تلزم الأبواب الأربعة. وهذا في كثير من الأحيان سبب جيد لتزويد الفندق بقارئ يدوي بسيط. وأحياناً سبب جيد لعدم طرح السؤال.`,
        `**نهاية العمر تُقرَّر على الطاولة.** يقترح البرنامج: غسلات كثيرة، إصلاحات كثيرة. وينظر شخص إلى القماش. والقطعة التي تُسحب من الخدمة تخرج من قائمة المنتظر. وإلا بقيت ناقصة إلى الأبد.`,
      ] },
      { heading: 'إدارة البياضات: برنامج المغسلة حول تقنية RFID', body: [
        `تقنية RFID حاسّة، مثل النظر. وهي لا تقوم بعمل الرأس. والمغسلة التي تخدم الفنادق تحتاج إلى برنامج مغسلة كامل، بشرائح أو من دونها.`,
      ], list: [
        `**لمن هذه القطعة؟** للفندق، أم لكم وأنتم تؤجّرونها؟ الجواب يغيّر كل ما بعده.`,
        `**كم قطعة يجب أن تكون في الدورة؟** جزء في الغرف، وجزء عندكم، وجزء احتياطي. والبرنامج يُظهر أيها يتقلّص.`,
        `**وصل الخروج** يمتلئ بما قُرئ، ويستلم الفندق القائمة نفسها.`,
        `**وصل العودة** يُظهر القوائم الثلاث. وتوقيعان على قائمة خير من ذكرى.`,
        `**القطع التي تحتاج إلى معالجة:** بقعة، خياطة، فرز خاطئ، سحب من الخدمة.`,
        `**الجولات:** أي كيس في أي شاحنة، ولأي فندق.`,
      ], after: [
        `وإذا كنتم تستقبلون الزبائن على المنضدة، بتذكرة وثلاثة قمصان، فحاجتكم مختلفة: انظروا [برنامج محل التنظيف الجاف](${L.pressing}). ومن جهة الفندق، تتبع البياضات الغرف والوصول والتنظيف: انظروا [برنامج إدارة الفنادق](${L.hotel}).`,
      ] },
      { heading: 'الجرد بتقنية RFID: كيف نعرف أن المنطقة غُطّيت فعلاً', body: [
        `الجرد بتقنية RFID حلم جميل. نمشي في الممر، فتعدّ القطع نفسها. هذا صحيح، إلا في تفصيل واحد: **القارئ لا يقول أبداً «لم أنظر هناك».** إنه يصمت، والصمت يشبه الغياب.`,
        `إليكم كيف يحلّ تطبيق جرد جادّ هذه المسألة، في مثال مخزن ننتظر فيه 180 قطعة.`,
      ], preOrdered: [
        `**نقسّم المكان إلى مناطق.** ممر أو رفّ أو خزانة. ولا أحد يجرد «المستودع» كله مرة واحدة.`,
        `**نلصق بطاقات مرجعية،** ثلاثاً في كل منطقة، في الأماكن الصعبة: في الأسفل، وفي العمق، وخلف عمود. ولا تتحرك أبداً.`,
        `**المرور الأول.** القطع المقروءة 171، والبطاقات المرجعية 2 من 3. إذن المنطقة لم تُغطَّ. ولا يُظهر البرنامج الناقصة بعد، بل يقول: «مرّوا من الجهة الأخرى».`,
        `**المرور الثاني،** من الجهة المقابلة. 8 قطع جديدة، وتجيب البطاقة المرجعية الثالثة. 171 + 8 = 179.`,
        `**الآن يمكن الكلام.** الناقص 180 − 179 = 1، ومعه اسمه. نبحث عنه بالقارئ اليدوي الذي يصفّر أسرع كلما اقتربنا.`,
      ], after: [
        `**لولا البطاقات المرجعية لفتحتم تحقيقاً في 180 − 171 = 9 قطع، منها 8 في مكانها.** هكذا يتوقف الفريق عن تصديق الأداة.`,
        `بعدها يمكنكم عدّ منطقة كل يوم بدل الإغلاق ثلاثة أيام في السنة. والجرد الدوري وفوارقه مشروحة في [المخزون الخاطئ في التطبيق](${L.stock}). أما عنوان كل رفّ ففي [كيف ننظّم مستودعاً](${L.entrepot}).`,
      ] },
      { heading: 'التتبّع بتقنية RFID: من وأين ومتى، وتاريخ لا يُعاد كتابته', body: [
        `التتبّع بتقنية RFID ليس نقطة على خريطة، بل جملة مكتملة: **هذه القطعة، شوهدت في هذا المكان، في هذه الساعة، في هذا الاتجاه، بهذا القارئ، ومع هذا الشخص في المنصب.** ضعوا هذه الجمل واحدة بعد أخرى، فيصير عندكم تاريخ.`,
      ], list: [
        `**نضيف ولا نمحو.** يُصحَّح الخطأ بسطر جديد موقّع. ويبقى القديم.`,
        `**القراءة والإدخال اليدوي لا يتشابهان.** إذا كتب شخص «استُلم» بيده، فالسطر يقول ذلك.`,
        `**الساعة هي ساعة الباب،** لا ساعة الوصول إلى الخادم.`,
        `**والشكّ يُكتب أيضاً.** «إشارة ضعيفة، غير مؤكدة» معلومة صادقة.`,
        `**نعرف من يحقّ له تصحيح ماذا.** انظروا [الأدوار والصلاحيات وسجل التدقيق](${L.roles}).`,
      ], after: [
        `وإذا طُلب منكم إيجاد كل القطع من توريد واحد أو تاريخ واحد، يصير الموضوع هو الدفعة. وهو مشروح في [التتبّع بالدفعة](${L.lots}).`,
      ] },
      { heading: 'حين تنقطع الشبكة، يواصل الباب القراءة', body: [
        `لا تتوقف العربة لأن جهاز الإنترنت أعاد التشغيل. وإذا كان نظامكم يحتاج إلى الإنترنت ليكتب مروراً، فسيضيّع بالضبط مرور مساء الجمعة.`,
      ], list: [
        `**يحتفظ الباب بكل شيء عنده،** في حاسوب صغير قرب القارئ. ثم يرسل بالترتيب.`,
        `**القائمة المنتظرة نزلت من قبل.** لذلك يستطيع القارئ اليدوي أن يقول «ناقصة» في آخر القبو.`,
        `**لا شيء يصل مرتين.** لكل مرور رقمه. وإذا أُرسل مرتين حُسب مرة واحدة.`,
        `**الباب الصامت ظاهر.** «لا أخبار من البوابة 2 منذ ساعة» تنبيه. وإلا ظننتم أن شيئاً لم يمرّ.`,
      ], after: [
        `الاختبار في جملة واحدة: افصلوا الكابل، ومرّروا ثلاثة أكياس، ثم أعيدوا وصله. **يجب أن تصل ثلاثة أكياس بساعاتها الحقيقية.** والآلية مشروحة في [التطبيق الذي يعمل دون شبكة](${L.horsligne}).`,
      ] },
      { heading: 'ربط RFID ببرنامج المخزون أو نظام ERP', body: [
        `هذه رسالة إلى مسؤول المعلوماتية. الفكرة الأولى في الغالب هي: «للقارئ مخرج شبكة، فلنرسله إلى نظام ERP». **لا تفعلوا.** سيستلم النظام الشرشف 0417 عدداً من المرات قدره 19، ثم منشفة لم تتحرك. وسيفعل ما يعرف فعله: 20 حركة مخزون.`,
        `يجب وضع طبقة بين الاثنين. تحتفظ بالضجيج ولا ترسل إلا الوقائع.`,
      ], preOrdered: [
        `**حقيقة واحدة لكل موضوع.** يبقى نظام ERP سيّد السلع والزبائن والكميات. وطبقة RFID سيّدة القطع والمرورات.`,
        `**نرسل مرورات، لا قراءات.** «الكيس 14، خرج في الساعة 8:12، 24 قطعة، القائمة مرفقة.» رسالة واحدة.`,
        `**لكل رسالة رقم فريد.** يستطيع نظام ERP استلامها مرتين دون أن يعدّ مرتين.`,
        `**الفارق ليس حركة.** القطعتان الناقصتان تصيران ملفّاً، لا إخراجاً آلياً من المخزون.`,
        `**جدول للمرفوض.** ما لم يقبله نظام ERP يبقى ظاهراً مع السبب، إلى أن يعالجه شخص.`,
      ], after: [
        `ليس لبرنامجكم واجهة API؟ أحياناً يكفي تماماً ملفّ يوضع كل ساعة. والطرق الممكنة في [ربط برنامج موجود](${L.api}). وإذا كنتم ما زلتم تبحثون عن نظام ERP نفسه، فإليكم [قائمة بمصادرها](${L.erpList}).`,
      ] },
      { heading: 'الباب الذي يرنّ، وما لا يثبته', body: [
        `تستطيع بوابة عند المخرج أن ترنّ حين تمرّ قطعة ليست في أي وصل. هذا مفيد. وهو أيضاً المكان الذي يقع فيه أكبر الضرر، بجملة زائدة واحدة.`,
        `**يقول الإنذار: قُرئ هذا الرقم هنا، ولم يكن هناك خروج مبرمج. هذا كل شيء.** لا يقول لماذا. ربما بقيت البطاقة في جيب بعد إصلاح. وربما نسي المكتب الوصل. وربما التقط القارئ كرتوناً من الجهة الأخرى للجدار. وربما اشترى شخص هذه السترة أمس.`,
      ], list: [
        `**الشاشة تعرض الشيء، لا الشبهة.** «المثقب 31، دون وصل خروج»، ولا تكتب أبداً «سرقة».`,
        `**السؤال الأول محايد:** «هل الوصل معكم؟»`,
        `**شخص ينظر، وشخص يقرّر.** لا يمنع البرنامج خروجاً من تلقاء نفسه، ولا يحتفظ بقائمة مشتبه فيهم.`,
        `**نعدّ الإنذارات الخاطئة.** إذا رنّ الباب دون سبب عشر مرات في اليوم، فلن يقوم أحد في المرة الحادية عشرة.`,
      ] },
      { heading: 'حين يحمل البطاقة إنسان', body: [
        `ليس للشرشف حياة خاصة. أما المئزر الذي يحمل اسم ممرّضة فله. ففي اليوم الذي تكون فيه البطاقة في زيّ عمل أو شارة أو خوذة، لا تتابعون شيئاً فقط، بل تتابعون شخصاً، حتى دون قصد.`,
      ], list: [
        `**قولوا ذلك.** أين القارئات، وماذا تسجّل، ولماذا، ومن يستطيع النظر.`,
        `**احتفظوا بالمفيد فقط.** لكي نعرف أن المئزر دخل الغسل، لا حاجة إلى معرفة ساعة مرور صاحبته في الرواق.`,
        `**افصلوا الأسماء عن الأرقام.** تحمل البطاقة رقماً. والرابط مع الشخص في مكان آخر، وقليلون من يصلون إليه.`,
        `**حدّدوا تاريخ نهاية.** ليس على سجلّ المرورات أن يدوم إلى الأبد.`,
        `**اسألوا عن القواعد.** ما ينطبق عليكم يُتحقق منه لدى السلطة المختصة. وهذه الصفحة لا تقوله نيابة عنها.`,
      ], after: [
        `أما الحضور وفتح الأبواب فموضوع مختلف يستحق أدواته: انظروا [جهاز البصمة وبرنامج الحضور](${L.pointeuse}).`,
      ] },
      { heading: 'مهن أخرى، والسؤال نفسه', body: [
        `ضعوا مكان «شرشف» الشيء الذي عندكم. تبقى الآلية: منتظر، مقروء، ناقص، غير منتظر. وما يتغيّر هو الصعوبة.`,
      ], list: [
        `**محل ملابس.** عدّ الرفوف كثيراً، وإيجاد المقاس M الذي بقي في المخزن. وبقية المهنة في [برنامج محل الملابس](${L.boutique}).`,
        `**مستشفى.** البياضات والمضخات والكراسي المتحركة التي نبحث عنها من طابق إلى طابق. معدن كثير وسوائل كثيرة: اختبروا طويلاً. وانظروا أيضاً [برنامج المستشفى](${L.hopital}).`,
        `**مكتبة.** الإعارة والإرجاع وجرد رفّ دون إخراج الكتب. انظروا [إدارة المكتبة](${L.biblio}).`,
        `**الأدوات والتأجير.** من عنده المثقب 31، وهل عاد كاملاً؟ خذوا بطاقات مصنوعة للمعدن. انظروا [تأجير العتاد](${L.location}).`,
        `**المنصات والصناديق.** بوابة عند رصيف التحميل، وبطاقة لكل حامل. أشياء قليلة وحركات كبيرة: كثيراً ما يكون أبسط مشروع أول.`,
        `**الأرشيف.** الملفّ لم يضع، إنه فوق مكتب. قراءة واحدة لكل مكتب مرة في الأسبوع. وعن الوثائق نفسها، انظروا [برامج إدارة الوثائق](${L.gedList}).`,
        `**تربية الماشية.** للحيوان رقمه، والباقي عالم آخر: انظروا [التربية المتصلة](${L.elevage}).`,
      ] },
      { heading: 'شراء قارئ RFID في الجزائر: ما يُسأل عنه المورّد', body: [
        `ستجدون بائعين. وبعضهم مذكور بكلماته هو في [قائمتنا بمصادرها للتحكم في الدخول وتقنية RFID في الجزائر](${L.pointeuseList}). قبل التوقيع، اطرحوا هذه الأسئلة كتابةً، واطلبوا الجواب كتابةً أيضاً.`,
      ], preOrdered: [
        `**«هل للقارئ حزمة تطوير، وهل أستطيع قراءة الوثائق قبل الشراء؟»** هذا السؤال ينقذ المشاريع. ومن العلامات الجيدة أن تكون الوثائق علنية، مثل [دليل Zebra لأندرويد](${L.zebraSdk}).`,
        `**«هل يعمل دون سحابة المصنّع؟»** افصلوا الإنترنت أثناء العرض، وانظروا.`,
        `**«على أي نطاق ترددي يبثّ، وهل عندكم إثبات مكتوب بأنه مسموح في الجزائر؟»** يتغيّر النطاق من منطقة في العالم إلى أخرى، و[يجب ضبط القارئ على البلد الذي يُستعمل فيه](${L.rainLessons}). اطلبوا الوثيقة من المورّد، ثم تحقّقوا لدى السلطة المختصة. ولا تطلبوا الجهاز قبل ذلك.`,
        `**«هل البطاقات والقارئ مصنوعة للنطاق نفسه؟»** قد تجيب دفعة اشتُريت من مكان آخر بضعف شديد.`,
        `**«البطارية والشاحن والزناد والكابل: من يملكها هنا في المخزون؟»** القارئ اليدوي يسقط. هذا قدره.`,
        `**«كم غسلة؟ وعند أي حرارة؟ وتحت أي مكبس؟»** كتابةً، ثم في آلتكم أنتم.`,
        `**«هل أستطيع الحصول على عشر بطاقات من كل نوع للتجربة؟»** من يرفض فقد أجابكم.`,
      ] },
      { heading: 'برنامج RFID مجاني: ماذا يفعل برنامج العرض من المصنّع', body: [
        `يأتي كل قارئ تقريباً مع برنامج صغير مجاني. إنه مفيد. ثبّتوه في اليوم الأول.`,
      ], list: [
        `**ما يفعله جيداً:** إظهار الأرقام مباشرة، وضبط القدرة، وفحص هوائي، وكتابة بطاقة، وتصدير قائمة.`,
        `**ما لا يفعله في العادة:** معرفة قطعكم، ومعرفة ما كنتم تنتظرونه، وإغلاق مرور، وحفظ التاريخ، وإدارة الصلاحيات، والكلام مع مخزونكم.`,
      ], after: [
        `وهناك أيضاً برامج حرّة، ومكتبات للمطوّرين. **بقارئ وتصدير وملفّ جداول، تستطيعون إجراء المقارنة مرة واحدة باليد.** ضعوا القائمة المقروءة بجانب القائمة المنتظرة، وابحثوا عن الفوارق. بل هي أفضل طريقة لفهم ما ستطلبونه. وحين تفعلونها للمرة الثالثة في الأسبوع، ستعرفون أن التجربة انتهت.`,
      ] },
      { heading: 'منتج جاهز، أم برنامج يُبنى لكم', body: [
        `الطريقان جيدان، لكن ليس للأشخاص أنفسهم.`,
      ], list: [
        `**المنتج الجاهز يناسبكم** إذا كانت مهنتكم معروفة وقبلتم طريقته في العمل. توجد منتجات للمكتبات والملابس والبياضات. وأحضروا إلى العرض أسوأ كيس عندكم: قطعتان ناقصتان، وقطعتان زائدتان، وشريحة ميتة.`,
        `**وحدة إضافية في برنامجكم الحالي** تناسبكم إذا كان ناشره يقترح واحدة. اطلبوا رؤية القوائم الثلاث، لا العدّاد فقط.`,
        `**البرنامج المبنيّ لكم** له معنى حين تكون قواعدكم هي مهنتكم، أو حين يجب أن تتكلم عدة قارئات وعدة مواقع معاً، أو حين لا يعرف أحد كيف يربط ما هو موجود.`,
      ], after: [
        `وهناك طريق رابع نادراً ما يُذكر: **البقاء على الرمز الشريطي سنة أخرى،** وترتيب قوائمكم. إليكم [برامج إدارة المخزون](${L.stockList}) التي تتقن ذلك. ستنتظر تقنية RFID، وستعمل أفضل في ذلك اليوم.`,
      ] },
      { heading: 'الذكاء الاصطناعي: مفيد للاتجاهات، لا للعدّ', body: [
        `إما أن البطاقة أجابت أو لم تجب. لا شيء يُخمَّن هنا، ولا يجوز أن نترك نموذجاً يخمّن. ويفيد الذكاء الاصطناعي لاحقاً، حين تتوفر أشهر من التاريخ للنظر فيها.`,
      ], list: [
        `**شكل غريب.** هذا الزبون يعيد دائماً أقلّ يوم الاثنين. وهذه البوابة تقرأ أسوأ منذ وُضع رفّ بجانبها. يُظهر النموذج ذلك، ويذهب شخص ليرى.`,
        `**توقّع نقص البياضات.** بهذا الإيقاع، سينقص مقاس معيّن من الشراشف قبل الصيف. هذا تقدير للنقاش، لا طلبية تُطلق.`,
        `**سؤال بلغة عادية.** «أي أغطية طاولات لم تُشاهد منذ شهر؟» يترجم الذكاء الاصطناعي السؤال، وتعطي قاعدة البيانات الجواب.`,
      ], after: [
        `**ولكل ما عدا ذلك، القاعدة البسيطة أفضل.** «لم تُشاهد منذ 10 أيام: تنتظر قراراً.» «قُرئت من الجهتين: خروج.» القاعدة تُشرح للفريق في جملة واحدة، أما الدرجة المحسوبة فلا.`,
      ] },
      { heading: 'كيف يُبنى برنامج RFID: إثبات عند كل درجة', body: [
        `لا نبدأ بتركيب البوابات، بل بكيس واحد. وتنتهي الدرجة حين يستطيع شخص أن يُظهرها، بقطعكم وفي قاعتكم.`,
      ], preOrdered: [
        `**كيس واحد يُعدّ ثلاث مرات.** الإثبات: ثلاث قراءات والقائمة نفسها. ثم نفرغ الكيس ونقارن باليد، قطعة قطعة.`,
        `**ثلاث قوائم.** الإثبات: نسحب قطعتين خفية، وندسّ قطعة غريبة، فتقول الشاشة أيها.`,
        `**تركيب البطاقات.** الإثبات: تُستبدل بطاقة، ويستمر تاريخ الشرشف.`,
        `**باب حقيقي.** الإثبات: ساعة من المرورات مصوّرة، ويعدّ البرنامج العربات نفسها التي في الفيديو، وفي الاتجاه نفسه.`,
        `**منطقة جرد واحدة.** الإثبات: يرفض التطبيق أن يستنتج ما دامت البطاقات المرجعية لم تجب كلها.`,
        `**الانقطاع.** الإثبات: كابل مفصول، وثلاثة أكياس، وثلاثة مرورات تصل بالساعة الصحيحة.`,
        `**الربط بمخزونكم.** الإثبات: مرور أُرسل مرتين لا يُحسب إلا مرة واحدة.`,
        `**زبون واحد فقط، فعلاً.** الإثبات: خلاف يُحلّ بفتح قائمة، دون رفع الصوت.`,
      ], after: [
        `إذا فشلت الدرجة الأولى فذلك أفضل. لقد عرفتم، بكيس واحد، أنكم تحتاجون إلى بطاقة أخرى أو مكان آخر. **ولا يُشترى الباقي إلا بعد ذلك.** وعن الحسّاسات والآلات من حولها، الحذر نفسه مشروح في [اختيار شركة إنترنت الأشياء](${L.iot}).`,
      ] },
      { heading: 'الصفحة التي تُرسل إلى أي شركة', body: [
        `صفحة واحدة، بكلماتكم. وبها تجيب ثلاث شركات عن السؤال نفسه.`,
      ], preOrdered: [
        `**الشيء:** ما هو، ومن أي مادة، وكم عدده، وما الذي يتعرّض له.`,
        `**السؤال،** وهو واحد: «ماذا ينقص في هذا الكيس؟» أو «أين هذه المضخة؟» أو «كم بقي منها؟»`,
        `**اليوم:** كيف تعدّون، وكم شخصاً، وفي أي لحظة يصير العدد خاطئاً.`,
        `**القائمة المنتظرة:** هل توجد؟ في أي برنامج؟ مثال عنها، والأسماء مخفية.`,
        `**الأماكن:** صورة لكل باب، وعرضه، والمعدن والماء من حوله، ومقبس كهرباء، والشبكة.`,
        `**ما عندكم الآن:** علامة القارئ وطرازه، ونوع البطاقات، وصورة لكل واحد.`,
        `**البرنامج الذي يجب ربطه،** والشخص الذي يعرفه.`,
        `**ماذا ستفعلون بقطعة ناقصة،** ومن يقرّر.`,
        `**الإثبات الذي تريدون رؤيته أولاً.**`,
      ], after: [
        `وللذهاب أبعد من هذه الصفحة، انظروا [دفتر الشروط ومقارنة ثلاثة عروض](${L.cahier}).`,
      ] },
      { heading: 'أفضل الشركات لتطوير برنامج RFID في الجزائر', body: [
        `هذه الصفحة لا ترتّب أحداً. إليكم قوائم تذكر مصادرها، ثم الأسئلة نفسها للجميع.`,
      ], list: [
        `**للقارئات والشارات والبوابات:** [مورّدو التحكم في الدخول وتقنية RFID](${L.pointeuseList}).`,
        `**للبرنامج:** [تطوير البرامج حسب الطلب](${L.surMesure}) و[شركات المعلوماتية](${L.info}).`,
        `**لتطبيق القارئ اليدوي:** [شركات تطوير تطبيقات الهاتف](${L.mobiles}).`,
        `**لخط إنتاج أو ناقل أو جهاز تحكّم:** [الأتمتة الصناعية](${L.autoList}).`,
        `**لمخزون يعمل بالرمز الشريطي:** [برامج إدارة المخزون](${L.stockList}).`,
      ], after: [
        `وسبعة أسئلة تُطرح على كل شركة، بما فيها شركتنا.`,
      ], ordered: [
        `**«أروني كيساً خاطئاً عدده صحيح.»** إذا بقيت الشاشة خضراء، فابحثوا عن غيرها.`,
        `**«ماذا يحدث لبطاقة قُرئت 19 مرة؟»** ولتلك التي قُرئت مرة واحدة، بضعف شديد؟`,
        `**«كيف نعرف أن منطقة ما مُشي فيها فعلاً؟»**`,
        `**«افصلوا الإنترنت.»** ثم انظروا.`,
        `**«هل قرأتم وثائق القارئ الذي عندي؟»** الجواب الجيّد يبدأ بعبارة «أرسلوها إليّ».`,
        `**«هل تنصحونني بالرمز الشريطي؟»** من لا يقول نعم أبداً يبيع الشرائح.`,
        `**«باسم من الشيفرة والاستضافة والحسابات؟»** باسمكم، كتابةً.`,
      ] },
      { heading: 'Symloop: نبدأ بكيس واحد', body: [
        `Symloop شركة برمجيات في الجزائر العاصمة وسطيف. أكثر من 100 مشروع تم تسليمه. تبني برامج حسب الطلب، وتطبيقات iOS وأندرويد، ومنصات ويب، وحلول SaaS، وأنظمة ذكاء اصطناعي. أما القارئات والبطاقات فتُختار عند مورّد، بأسئلة هذه الصفحة.`,
        `هذا ما تستلمونه معنا.`,
      ], list: [
        `**نطاق مكتوب قبل البدء:** القطع ونقاط القراءة والقواعد، وما لا يدخل في النسخة الأولى.`,
        `**عرض كل أسبوعين،** بقطعكم أنتم، بما فيها الكيس الخاطئ.`,
        `**الشيفرة والحسابات باسمكم.**`,
        `**ذكاء اصطناعي خاص إن احتجتم إليه،** على خوادمكم أو في أوروبا.`,
        `**تقييم 5.0 على Clutch،** يمكنكم قراءته بأنفسكم.`,
      ], after: [
        `اطّلعوا على عملنا في [تطوير البرامج](${L.soft}) و[تطبيقات الهاتف](${L.mobile}) و[أنظمة الذكاء الاصطناعي](${L.ai}). أو [أرسلوا إلينا رسالة](${L.contact}) فيها صورة للشيء، وصورة للباب، والسؤال الذي لا تجدون له جواباً. وإذا كان الرمز الشريطي يكفي، فسنقول لكم ذلك.`,
      ] },
      { heading: 'أسئلة شائعة', faq: [
        { q: 'ما هو برنامج RFID؟', a: `هو البرنامج الذي يستلم الأرقام التي يقرؤها قارئ RFID ويعطيها معنى. يزيل التكرار، ويتعرّف على المرورات، ويقارن مع ما كان منتظراً، ويُظهر ثلاث قوائم: الموجود والناقص وغير المنتظر. ويحفظ أيضاً تاريخ كل قطعة، ويشاركه مع المخزون أو نظام ERP.` },
        { q: 'ما الفرق بين RFID والرمز الشريطي؟', a: `الرمز الشريطي يُقرأ واحداً واحداً، ويجب أن نراه. أما بطاقة RFID بعيدة المدى فتُقرأ دون رؤيتها، ومعها كثير غيرها. ويبقى الرمز الشريطي الاختيار الصحيح عند الصندوق، أو مع أشياء قليلة، أو حين تكون كل سلعة في اليد. وتستحق تقنية RFID العناء مع الأكياس المغلقة والأكوام والمرور السريع.` },
        { q: 'ما الفرق بين RFID وNFC؟', a: `تقنية NFC نوع من RFID يعمل بالتلامس تقريباً، على نحو 4 سم أو أقل بحسب أندرويد. وهي تناسب الشارات والحركات المقصودة. أما UHF أو RAIN فتقرأ من مسافة أبعد، وعدة بطاقات معاً. وهي تناسب الجرد والأبواب.` },
        { q: 'هل يستطيع الهاتف قراءة بطاقة RFID؟', a: `تقرأ هواتف كثيرة بطاقات NFC من مسافة قريبة جداً. لكنها في العادة لا تقرأ بطاقات UHF المستعملة في الجرد، لأن الموجة ليست نفسها. ولهذه يلزم جهاز مهني أو ملحق. واطلبوا دائماً تجربة بهاتفكم أنتم.` },
        { q: 'ماذا تحتوي شريحة RFID؟', a: `رقماً في الأساس، ومعه أحياناً ذاكرة صغيرة. أما اسم الشيء وصاحبه وتواريخه وتاريخه ففي قاعدة بيانات البرنامج. وإذا تلفت البطاقة، تُركَّب واحدة جديدة وتُربط بالقطعة نفسها: لا يضيع شيء.` },
        { q: 'أين يمكن شراء قارئ RFID في الجزائر؟', a: `جمعنا مورّدي التحكم في الدخول وتقنية RFID في قائمة بمصادرها. اطلبوا الوثائق، وحزمة التطوير، والعمل دون سحابة، وقطع الغيار، وإثباتاً مكتوباً بأن النطاق الترددي مسموح في الجزائر. وتحقّقوا من هذه النقطة الأخيرة لدى السلطة المختصة قبل الطلب.` },
        { q: 'هل تتحمّل بطاقات RFID الغسل؟', a: `بعضها مصنوع للبياضات وبعضها لا. اطلبوا كتابةً عدد الغسلات والحرارة والضغط الذي تتحمّله، ثم جرّبوا عشر بطاقات من كل نوع في آلتكم. وفكّروا في الاستبدال أيضاً: يجب تغيير البطاقة الميتة دون ضياع تاريخ القطعة.` },
        { q: 'هل الجرد بتقنية RFID موثوق؟', a: `نعم إذا عرفتم أن المنطقة غُطّيت فعلاً. ضعوا بطاقات مرجعية في الأماكن الصعبة، ومرّوا مرة ثانية من الجهة الأخرى، ولا تنظروا إلى الناقصة إلا بعد ذلك. وقارنوا منطقة باليد من وقت إلى آخر. ولا تثقوا بأي نسبة موعودة في منشور دعائي.` },
        { q: 'هل يوجد برنامج RFID مجاني؟', a: `نعم. كثيراً ما يقدّم المصنّعون برنامج عرض، وتوجد أدوات حرّة. وهي تُظهر الأرقام وتضبط القارئ. لكنها لا تعرف في العادة قطعكم ولا ما كنتم تنتظرونه. إنها مثالية لاختبار البطاقات وفهم حاجتكم.` },
        { q: 'كيف نربط RFID بنظام ERP أو برنامج مخزون؟', a: `ضعوا طبقة بين القارئ ونظام ERP. تحوّل القراءات الخام إلى مرورات، ثم ترسل رسالة واحدة لكل مرور، برقم فريد. والقطعة الناقصة تصير ملفّاً للمعالجة، لا حركة مخزون آلية.` },
        { q: 'هل يثبت إنذار RFID عند المخرج وقوع سرقة؟', a: `لا. يثبت أن رقماً قُرئ دون خروج مبرمج. ربما نُسي الوصل، أو بقيت البطاقة في جيب، أو التقط القارئ شيئاً مجاوراً. اعرضوا الشيء، واطرحوا سؤالاً محايداً، ودعوا شخصاً يقرّر.` },
        { q: 'ما أفضل شركة لتطوير برنامج RFID في الجزائر؟', a: `الشركة التي تبدأ بكيس يُعدّ ثلاث مرات، وتُريكم القوائم الثلاث، وتقرأ وثائق القارئ الذي عندكم، وتعرف متى تقول إن الرمز الشريطي يكفي. قارنوا بين ثلاث شركات بالأسئلة السبعة في هذه الصفحة. وشركة Symloop، في الجزائر العاصمة وسطيف، تجيب عن الأسئلة نفسها.` },
      ] },
    ],
    pullQuotes: [
      { after: 1, text: 'البطاقة لوحة ترقيم، لا ملفّ.' },
      { after: 9, text: 'العدد صحيح، والكيس خاطئ.' },
      { after: 17, text: 'الباب الذي يرنّ لا يقول أبداً لماذا.' },
    ],
    cta: { eyebrow: 'من الصفير الأول إلى القائمة الموقّعة', title: 'أي كيس لا تنجحون أبداً في عدّه؟', body: 'أرسلوا إلينا صورة للشيء، وصورة للباب، والسؤال الذي يعود كل أسبوع. Symloop، شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. نطاق مكتوب قبل البدء، وعرض كل أسبوعين، والشيفرة والحسابات باسمكم.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.stock, kind: 'المخزون', name: 'المخزون الخاطئ: سجل الحركات والجرد الدوري' },
      { href: L.entrepot, kind: 'المستودع', name: 'تنظيم مستودع: العناوين والمسارات والأخطاء' },
      { href: L.casiers, kind: 'العبوات', name: 'ضاع 400 صندوق: الرصيد لكل زبون' },
      { href: L.pressing, kind: 'البياضات', name: 'برنامج التنظيف الجاف: تذاكر وقطع واستلام' },
      { href: L.api, kind: 'الربط', name: 'ربط برنامج موجود، مع API أو من دونه' },
      { href: L.iot, kind: 'الميدان', name: 'اختيار شركة إنترنت الأشياء: الخط التجريبي' },
    ] },
  },
};

const KEYWORDS = "logiciel RFID, logiciel RFID algérie, RFID algérie, système RFID, solution RFID, traçabilité RFID, inventaire RFID, application inventaire, application inventaire RFID, étiquette RFID, puce RFID, tag RFID, lecteur RFID, lecteur RFID algérie, portique RFID, tunnel RFID, terminal RFID, RFID ou code barre, RFID et code barre différence, RFID et NFC différence, RFID UHF, RAIN RFID, gestion du linge, gestion du linge hôtel, traçabilité du linge, logiciel blanchisserie, logiciel blanchisserie industrielle, étiquette RFID linge, RFID entrepôt, RFID vêtements, RFID bibliothèque, RFID hôpital, RFID outillage, RFID palettes, connecter RFID à un ERP, RFID logiciel de stock, logiciel RFID gratuit, meilleure entreprise RFID algérie, développer un logiciel RFID, RFID software, RFID software Algeria, RFID inventory, RFID traceability, RFID vs barcode, RFID vs NFC, laundry software, linen tracking, RFID reader Algeria, برنامج RFID, تقنية RFID, تقنية RFID في الجزائر, قارئ RFID, بطاقات RFID, جرد المخزون, الجرد بتقنية RFID, التتبع, إدارة البياضات, برنامج المغسلة, الفرق بين RFID والباركود, Symloop";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}

export async function getStaticProps({ locale }) {
  return { props: { ...(await serverSideTranslations(locale, ['common'])) } };
}
