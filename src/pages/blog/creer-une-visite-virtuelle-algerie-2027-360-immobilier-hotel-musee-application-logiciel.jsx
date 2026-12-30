import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/creer-une-visite-virtuelle-algerie-2027-360-immobilier-hotel-musee-application-logiciel.mjs';

const SLUG = 'creer-une-visite-virtuelle-algerie-2027-360-immobilier-hotel-musee-application-logiciel';
const FIGURES = ['plan', 'sorte', 'verre', 'finesse', 'essais'];
const DATE = '2026-12-27';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  sm: '/developpement-logiciel-sur-mesure-algerie/',
  apps: '/top-entreprises-developpement-application-algerie/',
  sites: '/top-agences-creation-site-web-algerie/',
  logimmo: '/logiciels-promotion-immobiliere-algerie/',
  siteimmo: '/sites-immobiliers-algerie/',
  ra: '/blog/application-realite-augmentee-algerie-2027-creer-application-ar-meuble-chez-soi-visite-virtuelle-3d/',
  promoteur: '/blog/promoteur-immobilier-vendre-sur-plan-diaspora-2027-espace-acquereur-suivi-chantier/',
  locative: '/blog/logiciel-gestion-locative-algerie-2027-loyers-quittances-relances-etat-des-lieux-espace-locataire/',
  saison: '/blog/logiciel-location-saisonniere-algerie-2027-conciergerie-calendrier-menage-arrivees-proprietaires/',
  hotel: '/blog/logiciel-de-gestion-hoteliere-algerie-2027-planning-des-chambres-reservations-sans-double-vente-arrivees-departs-menage-cloture-de-nuit/',
  salle: '/blog/creer-equivalent-mariages-net-algerie-2027-salle-des-fetes-reservation-depuis-la-france-acompte-dates/',
  config: '/blog/chaque-devis-prend-deux-heures-configurateur-produit-sur-mesure-application-algerie-2027-options-contraintes-regles-de-prix-nomenclature/',
  voyage: '/blog/creer-un-site-de-voyage-algerie-2027-site-touristique-application-guide-circuits-reservation/',
  biblio: '/blog/creer-une-bibliotheque-numerique-algerie-2027-numeriser-livres-pdf-recherche-lecture-en-ligne/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  formulaire: '/blog/comment-faire-un-formulaire-en-ligne-en-algerie-2027-inscriptions-demandes-de-devis-reponses-dans-un-tableur-doublons-spam-accuse-de-reception/',
  plateforme: '/blog/creer-une-plateforme-en-ligne-algerie-2027-marketplace-reservation-formation-saas-par-ou-commencer/',
  cahier: '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/',
  lente: '/blog/application-lente-reseau-faible-algerie-2027-ce-qu-on-construit-pour-qu-elle-soit-rapide-poids-des-ecrans-cache-pagination-index-mesure/',
  bilingue: '/blog/application-en-arabe-et-en-francais-algerie-2027-droite-a-gauche-chiffres-dates-polices-traductions-darija-ce-qu-on-construit/',
  roles: '/blog/roles-droits-journal-d-audit-application-algerie-2027-qui-voit-quoi-qui-modifie-quoi-qui-a-change-ce-prix-acces-par-agence-approbations/',
  chatbot: '/blog/chatbot-entreprise-algerie-2027-assistant-ia-qui-repond-avec-vos-documents-cite-la-page-droits-d-acces-je-ne-sais-pas-jeu-de-questions/',
  // public pages, read in December 2026
  sphere: 'https://support.google.com/maps/answer/7012050?hl=en',
  images: 'https://developers.google.com/search/docs/appearance/google-images',
  webgl: 'https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices',
  capteur: 'https://developer.mozilla.org/en-US/docs/Web/API/DeviceOrientationEvent/requestPermission_static',
  pause: 'https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html',
  complexe: 'https://www.w3.org/WAI/tutorials/images/complex/',
  tuiles: 'https://photo-sphere-viewer.js.org/guide/adapters/equirectangular-tiles.html',
  cadre: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/iframe',
};

const CONTENT = {
  fr: {
    kind: 'Promoteurs, agences, hôtels, salles, musées, usines, plateformes · Algérie · 2027',
    title: 'Créer une visite virtuelle en Algérie (2027) : 360, immobilier, hôtel, musée, application et logiciel',
    dek: 'Une photo choisit pour vous. Une visite vous laisse tourner la tête. Voici comment préparer les points, les liens, les mesures et la page autour. Et comment vous passer d’un développeur, si cinq points suffisent.',
    publishedAt: 'Décembre 2026', readTime: '31 min de lecture', author: 'Symloop', about: ['Créer une visite virtuelle', 'Visite virtuelle 360', 'Visite virtuelle immobilier', 'Application visite virtuelle', 'Logiciel visite virtuelle', 'Visite virtuelle musée', 'Visite virtuelle hôtel', 'Visite virtuelle en Algérie', 'Visite avant construction', 'Points d’information'],
    intro: [
      `**Créer une visite virtuelle, c’est relier des vues, pas les empiler.** Une photographie montre ce que quelqu’un a choisi. Une visite répond à la personne qui veut voir le reste : le coin, le plafond, ce qu’il y a derrière la porte.`,
      `Vous vendez des logements à des gens qui vivent loin, ou des logements qui n’existent pas encore. Vous avez un hôtel, une salle de fêtes, une clinique, une école, une salle de sport, et l’on vous demande toujours « c’est comment, à l’intérieur ? ». Vous tenez un musée ou un site. Vous voulez montrer une usine à un client qui ne peut pas voyager, ou préparer les nouveaux avant leur premier jour. Ou vous imaginez une plateforme où plusieurs propriétaires publient leurs visites. Cette page est pour vous.`,
      `**Vous voulez visiter un lieu célèbre, là, maintenant ?** Nous n’avons pas de visite à vous offrir ici. Cherchez le site officiel du musée ou du monument, et regardez s’il propose une visite en ligne. C’est aussi là que les horaires et les noms des salles ont le plus de chances d’être justes.`,
      `**Une précision, une seule fois.** L’image d’une personne, les vues prises du ciel, la publicité d’un logement, un lieu protégé et les données personnelles ont leurs règles. Demandez-les à l’autorité compétente ou à une personne du métier. Cette page n’en résume aucune. L’acheteuse, l’appartement, la niche, l’armoire, les poids, les heures et tous les comptes qui suivent sont des exemples construits. Les pages citées ont été lues en décembre 2026.`,
    ],
    sections: [
      { heading: 'Douze photos superbes, et le coin que personne n’a montré', body: [
        `La scène est inventée. Une personne vit loin d’Algérie et cherche un appartement pour ses parents. Elle reçoit douze photographies. La lumière est belle, le séjour paraît immense. Elle répond par une seule question : « Et derrière vous, il y a quoi ? »`,
        `On lui envoie un film tourné au téléphone. La personne qui filme marche trop vite. La cuisine passe en deux secondes. Alors elle prend un avion. Sur place, il lui faut une minute pour comprendre : l’armoire de sa mère n’entre pas dans la chambre.`,
        `Plus tard, le vendeur fait faire une vraie visite. On clique, on tourne, c’est réussi. Sauf une pièce. **La salle de bain a été photographiée, et aucun point n’y mène. Personne ne la verra.**`,
      ], after: [
        `Dans un atelier de vitrail, on voit d’abord les couleurs. La personne qui assemble regarde autre chose : le plomb, ce ruban gris qui tient les morceaux ensemble. Sans lui, on a une boîte de jolis verres. Une visite est faite de la même manière. Chaque vue est un morceau. Le lien entre deux vues, c’est le plomb.`,
        `D’où les trois idées de cette page. Une visite est un ensemble de liens avant d’être un ensemble d’images. Elle répond à des questions. **Et si personne ne la met à jour, elle montre un lieu qui n’existe plus.**`,
      ] },
      { heading: 'Ce soir, sans développeur : cinq points bien placés', body: [
        `Un seul logement à montrer, une petite salle, un gîte ? N’attendez personne. Il faut un téléphone qui fait des panoramas, ou une caméra 360 prêtée pour la journée, et une visionneuse libre ou un service hébergé qui affiche ce genre d’image. Si le service a une formule gratuite, lisez ses limites, et ce qu’elle affiche à côté de votre lieu.`,
      ], list: [
        `**Rangez, ouvrez les portes, allumez.** Une demi-heure de rangement change plus l’image qu’un meilleur appareil.`,
        `**Choisissez cinq points.** L’entrée, la pièce principale, le passage, la cuisine ou l’accueil, et l’endroit sur lequel on vous pose toujours une question.`,
        `**Gardez la même hauteur partout,** et notez-la sur un papier.`,
        `**Reliez les points dans les deux sens.** On doit pouvoir revenir.`,
        `**Écrivez une ligne par point.** « Cuisine, fenêtre au nord, porte vers le séchoir. »`,
      ], after: [
        `Le panorama d’un téléphone ne montre qu’une bande : ni le sol, ni le plafond. Pour un début, cela peut suffire, si vous le dites. Envoyez le lien à quelqu’un qui ne connaît pas l’endroit et demandez-lui de dessiner le plan. **Si le dessin tient debout, votre visite est bonne.**`,
        `Le reste de la page sert quand cinq points ne suffisent plus : vingt logements, un immeuble encore sur le papier, un accès réservé, des mesures, plusieurs langues.`,
      ] },
      { heading: 'Cinq lieux qui demandent cinq visites différentes', body: [
        `Visite virtuelle d’hôtel, de musée, d’appartement : on emploie le même mot pour tout. Regardez plutôt qui vient, ce que cette personne veut savoir, et ce qui fait tout échouer.`,
      ], preOrdered: [
        `**Le logement à vendre ou à louer.** Vient un acheteur, un parent, un locataire qui habite loin. Sa question : « Est-ce que nos meubles et notre vie entrent là-dedans ? » L’échec : une pièce absente, sans un mot d’explication. On imagine le pire.`,
        `**Le logement qui n’est pas encore construit.** Vient quelqu’un qui s’engage sur un plan. Sa question : « Qu’est-ce qui sera vraiment comme cela ? » L’échec : une image parfaite qui ne dit pas qu’elle est un dessin.`,
        `**L’hôtel, la salle de fêtes, la clinique, l’école, la salle de sport.** Vient quelqu’un qui choisit entre trois adresses, ou qui a peur d’y aller. Sa question : « Comment est-ce que ce sera pour nous, le jour venu ? » L’échec : une salle vide, sans tables ni nombre de places.`,
        `**Le musée, le site, le lieu de mémoire.** Vient une classe, un curieux, une personne qui ne peut pas se déplacer. Sa question : « Qu’est-ce que je regarde ? » L’échec : de belles salles et aucune explication, ou un texte de catalogue que l’on ne lit pas sur un téléphone.`,
        `**L’usine, l’atelier, le chantier.** Vient un client étranger, un auditeur, un nouvel arrivant. Sa question : « Comment travaillez-vous, et où est-ce que je me tiens ? » L’échec : une visite publique où l’on lit un tableau de production ou le nom d’un client.`,
      ], after: [
        `**Choisissez un lieu et une question.** La suite de l’outil en découle : le nombre de points, les textes, les accès.`,
        `Ce que vous ne trouverez pas ici : poser un canapé dans son propre salon avec la caméra du téléphone, c’est [la réalité augmentée](${L.ra}). Choisir les options d’un produit, c’est [le configurateur](${L.config}). Vendre et suivre un programme neuf, c’est [le logiciel du promoteur](${L.promoteur}).`,
      ] },
      { heading: 'Dessinez les liens avant de prendre la première image', body: [
        `Prenez une feuille. Dessinez le lieu. Posez un point dans chaque pièce, puis tracez un trait entre deux points quand on voit l’un depuis l’autre. Cela prend dix minutes, et cela évite de revenir avec tout le matériel.`,
        `L’appartement de notre exemple a huit points. L’entrée est toujours là, c’est le départ. Les liens possibles suivent les portes : entrée et séjour, entrée et couloir, séjour et balcon, couloir et cuisine, couloir et chaque chambre, chambre 2 et salle de bain. **Ajoutez ou retirez une vue, et regardez ce que le visiteur peut encore atteindre.**`,
      ], visual: 'plan', after: [
        `Au départ, 4 vues sont prises, et le visiteur n’en atteint que 3. La cuisine est superbe, et elle attend à côté. Photographiez tout sauf le couloir : 7 vues prises, 3 atteintes, 4 perdues, la cuisine, les deux chambres et la salle de bain. Ajoutez le couloir. Les 8 se tiennent.`,
        `Personne n’a envie de photographier un couloir. Il est étroit, un peu sombre, il ne fait rêver personne. **C’est pourtant lui qui porte la moitié de l’appartement.** Dans un hôtel, ce sera le palier. Dans une usine, l’allée entre deux ateliers. Dans un musée, la petite salle qui mène aux deux grandes.`,
        `Un bon logiciel de visite virtuelle fait ce contrôle tout seul. Avant de publier, il part de l’entrée, suit les liens, et dit : « La salle de bain n’est reliée à rien. »`,
      ] },
      { heading: 'Où poser l’appareil, et combien de fois', body: [
        `Il n’y a pas de bon nombre de points. Il y a des questions, et des endroits d’où l’on voit la réponse.`,
      ], list: [
        `**Là où l’on se tient dans la vraie vie.** Devant l’évier, au pied du lit, à la table du fond. Pas dans un angle, collé au mur, pour faire paraître la pièce plus grande.`,
        `**Un point par décision.** Une grande salle en a besoin de trois si l’on hésite entre trois tables. Un placard n’en a pas besoin, une photographie suffit.`,
        `**À chaque point, au moins deux sorties,** sauf au bout. Un visiteur qui doit revenir sur ses pas quatre fois s’en va.`,
        `**Des pas courts.** Si la vue suivante est derrière un mur, on perd le sens de l’endroit. Ajoutez un point sur le seuil.`,
        `**Une direction gardée.** On avance vers la cuisine, on arrive face à la cuisine, pas face au mur que l’on vient de passer.`,
        `**Le coin moins beau.** Le compteur, la colonne au milieu, la vue sur le mur d’en face. Il sera vu un jour. Autant que ce soit avant le voyage.`,
      ], after: [
        `Et retirez des points sans regret. Une vue qui ne répond à aucune question ralentit toutes les autres.`,
      ] },
      { heading: 'Le jour de la prise de vue', body: [
        `Une visite virtuelle 360 voit tout. Elle voit aussi la poubelle, le carton sous la table, et la personne qui tient l’appareil.`,
      ], list: [
        `**La même hauteur partout,** mesurée au mètre ruban, du sol jusqu’à l’objectif, puis écrite. Vous en aurez besoin plus bas.`,
        `**La lumière à la même heure.** Volets ouverts, lampes allumées partout. Un passage du plein soleil au noir donne l’impression de changer de maison.`,
        `**Les portes intérieures ouvertes.** Une porte fermée est une question de plus.`,
        `**Les miroirs, les vitres, les écrans éteints.** Tournez-vous lentement et cherchez votre reflet. Dans une salle de bain, c’est le premier piège.`,
        `**Personne dans l’image, et aucune plaque de voiture.** Prévenez, attendez, recommencez. Si quelqu’un doit apparaître, demandez son accord.`,
        `**Les papiers et les photos de famille rangés.** Une ordonnance sur le frigo, un diplôme au mur, une adresse sur une enveloppe : tout se lit, en grand.`,
        `**Le lieu tel qu’il est.** On range, on nettoie. On ne cache pas la fissure derrière une plante.`,
        `**Un nom de fichier qui dit tout.** « B12_cuisine_2026-12-14_155cm. » Dans un an, vous remercierez la personne qui l’a écrit.`,
      ], after: [
        `Vérifiez les images avant de démonter le pied. Zoomez sur le sol, sur les fenêtres, dans les coins. Revenir coûte une journée, regarder coûte cinq minutes.`,
        `Dans une usine, c’est la personne responsable du site qui décide où l’on va, quand, et ce que l’on peut montrer. Demandez-lui avant, et par écrit.`,
      ] },
      { heading: 'Photos, film, 360, scan ou modèle : quelle sorte choisir', body: [
        `Cinq sortes de visites se vendent sous le même nom. Nous leur avons posé sept questions de visiteur, avec une règle stricte : si la réponse honnête est « cela dépend », nous comptons non. **Changez de sorte, et regardez quels carreaux laissent passer la lumière.**`,
      ], visual: 'sorte', after: [
        `Aucune ne répond oui aux sept. Et si l’on en réunit deux, une seule paire les couvre toutes : les photographies datées et le modèle d’après les plans. L’une montre ce qui est, l’autre ce qui sera. Écrivez toujours laquelle on regarde.`,
        `**Partez de la question du visiteur, puis mélangez.** Un film court pour l’ambiance, des vues 360 pour se repérer, trois photographies pour les détails. Voici la raison de chaque case.`,
      ], ordered: [
        `**Des photographies en ordre : 2 oui.** Elles montrent le lieu tel qu’il est, et s’ouvrent vite même sur un téléphone modeste. Mais l’ordre est le vôtre, et l’on ne se retourne pas.`,
        `**Un film : 1 oui.** Il montre le vrai lieu, au rythme de quelqu’un d’autre. S’ouvre-t-il vite ? Cela dépend de son poids et de la connexion, donc non.`,
        `**Des vues 360 reliées : 3 oui.** On tourne la tête, on va où l’on veut, on voit le lieu réel. Lire une longueur dépend d’une hauteur bien notée. S’ouvrir vite dépend de la préparation des images. Deux non, donc, et les deux se travaillent.`,
        `**Un modèle 3D scanné : 4 oui.** L’appareil relève des distances en même temps que l’image, alors on peut lire une longueur, à titre d’indication. Les finitions sont celles du jour du scan. Et la vitesse dépend de sa taille, donc non.`,
        `**Un modèle 3D d’après les plans : 5 oui.** Il existe avant la construction, et le carrelage y change d’un geste si les choix ont été préparés. Il ne montre pas le lieu tel qu’il est, et ses longueurs sont celles du plan. Rapide ? Cela dépend du modèle.`,
      ] },
      { heading: 'Est-ce que l’armoire entre ?', body: [
        `Voici la question qui a fait prendre un avion. Des logiciels proposent de mesurer dans l’image. C’est utile, à une condition que l’on oublie de dire.`,
        `Une image 360 ne connaît que des angles. Regardez un point au sol : vous baissez les yeux d’un certain angle. Pour en faire une distance, le logiciel a besoin d’un nombre, la hauteur de l’appareil. La distance vaut la hauteur divisée par la tangente de cet angle. Donc toute longueur lue au sol grandit ou rétrécit avec la hauteur que l’on a écrite.`,
        `Dans l’exemple, l’appareil était vraiment à 155 cm. La niche mesure 225 cm, l’armoire 220 cm. En vrai, elle entre. **Déplacez la hauteur écrite, et lisez ce que le logiciel conclut.**`,
      ], visual: 'verre', after: [
        `Quelqu’un a noté 150 cm au lieu de 155. Le logiciel lit 217,7 cm, soit 7,3 cm de moins, et annonce que l’armoire n’entre pas. Il manque 2,3 cm, dit-il. L’acheteuse renonce pour rien. À 140 cm, il lit 203,2 cm.`,
        `L’erreur inverse est plus sournoise. Prenez une armoire de 230 cm et une hauteur écrite de 160 cm : le logiciel lit 232,3 cm et dit oui. Le jour de la livraison, il manque 5 cm.`,
        `**Trois gestes suffisent.** Mesurez la hauteur et écrivez-la avec l’image. Dans chaque pièce, contrôlez une longueur que vous connaissez, la largeur d’une porte par exemple. Affichez la mesure comme une indication, avec cette phrase : « À vérifier sur place avant d’acheter un meuble. » Un relevé, c’est le travail d’une personne du métier.`,
      ] },
      { heading: 'Un point d’information doit informer', body: [
        `On connaît ces petits ronds qui clignotent. On clique, et une bulle dit : « Une cuisine moderne et chaleureuse. » Merci. On le voyait.`,
      ], list: [
        `**Un mot sur ce qui ne se voit pas.** « Ce mur est porteur. » « L’eau chaude vient d’ici. » « Fenêtre au nord. »`,
        `**Une réponse déjà demandée.** Prenez les dix questions du téléphone. Chacune a un endroit dans le lieu. Posez-la là.`,
        `**Pas le tarif.** Un prix écrit dans une image vieillit en silence. Mettez un lien vers la page qui le tient à jour.`,
        `**Un document, au bon endroit.** Le plan dans l’entrée, la fiche de la machine à côté de la machine.`,
        `**Un son court.** Dans un musée, une voix de quarante secondes devant l’œuvre, avec le texte écrit dessous. Jamais un son qui part tout seul.`,
        `**« Une question sur cette pièce ? »** Le formulaire sait déjà de quelle pièce on parle. La personne n’a pas à expliquer où elle est.`,
        `**Un nombre qui aide.** « 180 personnes assises, 12 tables », et la photographie de la salle dressée ainsi.`,
      ], after: [
        `Au musée, le texte change de nature. On le lit debout, sur un écran de la taille d’une main. Trois phrases, puis « en savoir plus » pour qui veut. Les fiches complètes et les documents anciens ont leur place dans [une bibliothèque numérique](${L.biblio}).`,
        `Comptez les points à la fin. Si l’on en retire un et que personne ne le remarque, il n’informait pas.`,
      ] },
      { heading: 'Un lien qui ouvre sur la cuisine', body: [
        `Une cliente écrit : « Vous avez parlé d’une fenêtre dans la cuisine ? » On lui renvoie le lien de la visite. Elle arrive à la porte, traverse trois pièces, se perd, abandonne.`,
        `Chaque vue doit avoir sa propre adresse. Celle-ci ouvre la cuisine, tournée vers la fenêtre, avec le bon zoom. On la colle dans un message, dans un devis, dans un courriel, sur un QR code à l’accueil.`,
      ], list: [
        `**Le bouton « envoyer cette vue ».** Il copie ce que l’on regarde, pas la page d’accueil.`,
        `**Le retour du téléphone.** Il ramène à la pièce d’avant, pas hors du site.`,
        `**Une porte pour chacun.** Depuis l’annonce, on entre par le séjour. Depuis la page des mariages, par la salle dressée. Depuis la formation, par le vestiaire.`,
        `**Une adresse qui tient.** Si une vue est refaite, l’ancienne adresse montre la nouvelle image, pas une erreur.`,
      ], after: [
        `Essayez cela au téléphone avec un proche : « Tu vois le radiateur ? » Si vous arrivez tous les deux devant le même radiateur, c’est gagné.`,
      ] },
      { heading: 'Net ou rapide : le poids d’une image qui fait le tour', body: [
        `Une image 360 est toujours deux fois plus large que haute. Google demande ce format, 2 pour 1, et [au moins 3 840 × 1 920 pixels, sans trou à l’horizon, pour publier sur ses cartes](${L.sphere}).`,
        `Cela paraît énorme. Mais le visiteur n’en voit qu’une part. Dans notre exemple, sa fenêtre couvre 75 degrés sur 360, et son écran a 1 080 pixels de large. Pour le poids, nous supposons 2 bits par pixel : c’est une hypothèse, vos images en donneront une autre. **Changez la largeur, et regardez les deux barres.**`,
      ], visual: 'finesse', after: [
        `Avec 4 096 pixels, il en reste 853 dans la fenêtre, 0,79 pour 1 pixel d’écran : c’est mou. Avec 8 192, on a 1 707 pixels, 1,58 pour 1 : c’est net. Avec 12 288, on a 2,37 pour 1, et cela ne sert que si l’on agrandit pour lire une étiquette. Mais la vue de 8 192 pèse 8,4 Mo, et envoyée d’un bloc à 4 Mbit/s, elle prend 16,8 s. Celle de 12 288, 37,7 s.`,
        `**La solution tient en un ordre.** D’abord une petite vue entière, de 2 048 pixels de large : 0,5 Mo, 1 s. Elle est floue, mais on est déjà dans la pièce. Ensuite, seulement les carreaux que la personne regarde. La documentation d’une visionneuse libre décrit ce découpage : [réduire l’attente et le débit en coupant les grandes images en petites tuiles](${L.tuiles}). Et pendant que l’on regarde le séjour, on prépare la première petite vue du couloir.`,
        `Il reste la mémoire. Une fois ouverte, une image n’est plus compressée. À 4 octets par pixel, celle de 8 192 occupe 134 Mo, celle de 12 288 en occupe 302. La documentation de Mozilla prévient : [un ordinateur peut accepter des textures de 16k, un appareil plus simple non, et le même contenu n’y marchera pas](${L.webgl}). Elle conseille d’en tenir compte et cite 4 096 comme une taille acceptée à peu près partout. D’où les tuiles, encore. Le reste du sujet est dans [une application rapide sur un réseau faible](${L.lente}).`,
      ] },
      { heading: 'Le pouce d’abord, le casque plus tard', body: [
        `Le lien arrivera dans une messagerie, et on l’ouvrira dans le bus. C’est là que la visite doit marcher.`,
      ], list: [
        `**On glisse, on touche.** Les flèches sont assez grandes pour un pouce, et loin du bord.`,
        `**Tourner le téléphone pour regarder,** c’est une belle idée, si la personne la demande. Sur certains navigateurs, l’autorisation est obligatoire et [doit partir d’un geste, comme l’appui sur un bouton](${L.capteur}). Dans le bus, on ne veut pas tourner sur soi-même.`,
        `**L’écran tenu debout.** On voit moins large. Le premier regard doit donc viser l’essentiel.`,
        `**Le nom de la pièce, toujours là.** Et un petit plan que l’on ouvre d’un doigt.`,
        `**Le bouton pour poser une question.** Visible, sans couvrir l’image.`,
        `**Une version sans 3D.** Si l’appareil ne suit pas, on affiche les photographies, dans l’ordre, avec leurs textes. Pas un écran noir.`,
      ], after: [
        `Et le casque ? C’est une façon de regarder, pas le projet. Il peut avoir du sens dans un bureau de vente, sur un salon, pour une formation, avec quelqu’un à côté. Prévoyez que les mêmes vues s’y ouvrent. Ne commencez pas par là.`,
      ] },
      { heading: 'Pour qui a le vertige, qui ne voit pas, qui n’a pas de souris', body: [
        `Une image qui tourne toute seule au chargement plaît en réunion. Chez certains visiteurs, elle donne la nausée.`,
      ], list: [
        `**Aucune rotation automatique.** Si vous y tenez, il faut pouvoir l’arrêter. La règle du W3C vise [ce qui bouge tout seul plus de cinq secondes à côté d’un autre contenu : on doit pouvoir le mettre en pause, l’arrêter ou le cacher](${L.pause}).`,
        `**Respecter le réglage « réduire les animations ».** On passe d’une pièce à l’autre par un fondu court, pas par un vol à travers le mur.`,
        `**Une liste des pièces,** en texte, avec des liens. Elle sert au clavier, au lecteur d’écran, et à la personne pressée.`,
        `**Un texte pour chaque vue.** Le W3C propose, pour une image riche, [deux parties : une courte qui dit ce que c’est, une longue qui donne l’information](${L.complexe}). « Cuisine. » Puis : « 3 m sur 2,80 m, évier sous la fenêtre, porte à gauche vers le séchoir, seuil de 2 cm. »`,
        `**Des touches qui marchent.** Flèches pour tourner, Entrée pour avancer, Échap pour fermer.`,
        `**Des mots simples dans les boutons.** « Vers le couloir », pas un dessin de flèche sans nom.`,
      ], after: [
        `Ce texte rend un autre service. **Il est la première chose que l’on lit quand l’image ne s’ouvre pas,** et la seule que lisent les machines.`,
      ] },
      { heading: 'Avant la construction, dites que c’est un dessin', body: [
        `Une visite virtuelle dans l’immobilier neuf ne montre aucun lieu : elle montre une intention. C’est honnête, à condition de l’écrire.`,
      ], list: [
        `**Sur chaque vue, une ligne :** « Image dessinée d’après les plans du 3 novembre 2026. » La date compte autant que le mot « dessinée ».`,
        `**Ce qui est compris, ce qui est une option.** La cuisine équipée, le parquet, les lampes. Un rond « option » vaut mieux qu’une étoile en bas de page.`,
        `**Jamais une vue par la fenêtre qui n’est pas la bonne.** Pas de mer si l’on verra un parking. Au besoin, un ciel neutre et les mots « vue réelle non représentée ».`,
        `**Des meubles à leur taille.** Un lit trop étroit de vingt centimètres agrandit la chambre. On le remarque à la remise des clés.`,
        `**Le plan change, la visite aussi.** Sinon, retirez-la ce jour-là.`,
        `**Le chantier, à côté.** Une photographie du mois, prise du même endroit, calme plus d’inquiétude qu’un rendu parfait.`,
      ], after: [
        `Ce que l’acheteur a vu, et à quelle date, se garde dans son dossier. L’espace de l’acquéreur et le suivi du chantier sont dans [vendre sur plan à la diaspora](${L.promoteur}). Pour ce que la publicité d’un logement doit dire, demandez à l’autorité compétente.`,
      ] },
      { heading: 'Enlever la poussière, jamais le poteau', body: [
        `Un outil d’IA efface un trépied, une tache, un reflet. Il efface aussi un poteau, avec la même facilité. Écrivez votre règle avant la première image.`,
      ], list: [
        `**Permis :** le pied de l’appareil, une poussière sur l’objectif, une plaque de voiture ou un visage à flouter, une exposition trop sombre.`,
        `**Interdit :** enlever un pilier, une fissure, un compteur, un pylône. Élargir une pièce. Changer l’heure du soleil. Ajouter une fenêtre.`,
        `**À dire :** les meubles ajoutés dans une pièce vide. « Meubles ajoutés à l’image. » Et à côté, la même vue, vide.`,
        `**À garder :** l’image d’origine, telle qu’elle est sortie de l’appareil. En cas de doute, on compare.`,
        `**Une personne regarde.** Une machine floute un visage sur une affiche et oublie celui qui se reflète dans la vitre.`,
      ], after: [
        `Le test est simple. Une personne visite en ligne, puis vient. **Si elle dit « ce n’était pas comme cela », l’image a menti, quel que soit l’outil.**`,
      ] },
      { heading: 'L’IA prépare l’étiquette, vous signez', body: [
        `Trente logements, huit vues chacun, trois langues : cela fait 720 textes. Ici, une IA rend un vrai service.`,
      ], list: [
        `**Elle propose une description** à partir de l’image et de votre fiche. Une personne qui connaît le lieu corrige.`,
        `**Elle traduit.** Quelqu’un relit les noms, les nombres et l’orientation. « Nord » mal traduit, c’est un salon sans soleil.`,
        `**Elle signale les oublis.** « Aucun texte pour la chambre 2. Aucune date sur quatre vues. »`,
        `**Elle répond aux questions, avec les fiches approuvées.** « La cuisine fait 8,4 m², fiche du 3 novembre. » Avec le lien vers la vue.`,
        `**Elle n’invente jamais** une surface, un prix, une exposition ou une date de livraison. Si la fiche ne le dit pas : « Je ne sais pas, je transmets. »`,
      ], after: [
        `Mesurer une pièce en la regardant n’est pas son métier non plus. Comment construire un assistant qui cite sa source : [l’assistant qui répond avec vos documents](${L.chatbot}). Ce que Symloop construit dans ce domaine est sur [la page IA](${L.ai}).`,
      ] },
      { heading: 'La page autour de la fenêtre', body: [
        `Vous publiez la visite. Elle vit dans un cadre, au milieu d’une page presque vide. Pour un visiteur, c’est joli. Pour un moteur de recherche ou un assistant IA, un cadre plein de pixels ne dit ni l’adresse, ni le nombre de pièces.`,
        `Google l’explique pour les images : il s’appuie sur [le texte de remplacement et le contenu de la page, et demande de placer les images près d’un texte qui en parle](${L.images}). Une visite mérite au moins autant.`,
      ], list: [
        `**Un titre qui dit quoi et où.** « Appartement de 4 pièces, 3e étage, Sétif. » Pas « Visite virtuelle ».`,
        `**Les faits, en toutes lettres :** adresse ou quartier, surfaces, étage, orientation, capacité, horaires, date des images.`,
        `**La liste des pièces,** avec deux phrases pour chacune. C’est le texte écrit pour l’accessibilité. Il sert deux fois.`,
        `**Une page par lieu et par langue.** Voyez [une application en arabe et en français](${L.bilingue}) pour le sens de lecture et les chiffres.`,
        `**Trois photographies normales** à côté, avec leur description.`,
        `**Le cadre qui attend.** Il se charge quand on s’en approche : c’est [le chargement différé, prévu pour les cadres](${L.cadre}). La page s’affiche tout de suite.`,
        `**La fiche sur les cartes,** si le service l’accepte. Le même nom, la même adresse, le même téléphone.`,
      ], after: [
        `Aucune société sérieuse ne vous promettra une position. Faites l’essai suivant : retirez la visite de la page, et lisez ce qui reste. **Si l’on comprend encore le lieu, la page est bonne.**`,
      ] },
      { heading: 'Un logement habité, une usine : qui a la clé ?', body: [
        `Une visite publique, c’est une porte ouverte la nuit. Dans un appartement où l’on vit encore, elle montre la serrure, le chien, la chambre des enfants et le bijou sur la commode.`,
      ], list: [
        `**Par défaut, un lien personnel.** Envoyé à une personne, avec une date de fin. « Valable jusqu’au 20 janvier. »`,
        `**Une version publique plus courte :** l’entrée, le séjour, la vue. Le reste, sur demande.`,
        `**Un lien que l’on coupe d’un geste.** Le bien est loué ce matin, la porte se ferme ce matin.`,
        `**Pour l’usine, un compte.** On sait qui a vu quoi, et l’on ne montre à chacun que son atelier.`,
        `**Les écrans et les tableaux.** Relisez chaque vue avec la personne responsable du site : références, noms de clients, procédés. Elle décide.`,
        `**L’image protégée aussi, pas seulement la page.** Si l’adresse du fichier s’ouvre sans contrôle, la serrure ne sert à rien.`,
      ], after: [
        `Demandez l’accord de la personne qui habite là, avec la date de retrait. Les rôles et l’historique des accès sont dans [qui voit quoi, qui modifie quoi](${L.roles}). Pour visiter sans réseau, dans un sous-sol ou un atelier, il faut garder la visite sur l’appareil : c’est [l’application hors ligne](${L.horsligne}).`,
      ] },
      { heading: 'La question part de la chambre 2 et arrive au bon bureau', body: [
        `« Est-ce qu’un lit de 160 passe ici ? » Voilà une question en or. Elle vient d’une personne qui se voit déjà dormir là. Et elle tombe dans une boîte commune, sans dire de quel appartement il s’agit.`,
      ], list: [
        `**La question emporte son lieu.** Le bien, la pièce, la vue exacte, la langue, un moyen de répondre.`,
        `**Elle entre dans le bon dossier.** [Le programme du promoteur](${L.promoteur}), [la gestion des locations](${L.locative}), [les locations de courte durée](${L.saison}), [les chambres de l’hôtel](${L.hotel}) ou [la salle et ses dates](${L.salle}).`,
        `**La disponibilité descend dans la visite.** Vendu, loué, complet ce jour-là : cela s’affiche avant que l’on pose la question.`,
        `**La réponse remonte.** Si trois personnes demandent la même chose, elle devient un point d’information.`,
        `**Un accusé de réception,** avec l’heure d’une réponse humaine.`,
      ], after: [
        `Un formulaire simple suffit pour commencer, s’il connaît la pièce : [faire un formulaire en ligne](${L.formulaire}). Pour un lieu que l’on visite en voyage, avec des dates et des circuits : [créer un site de voyage](${L.voyage}).`,
      ] },
      { heading: 'Les trajets que la visite épargne', body: [
        `Une visite ne vend pas un appartement. Elle fait autre chose. Quelqu’un la regarde, comprend que la troisième chambre donne sur la rue, et ne prend pas rendez-vous. Vous pensez avoir perdu quelqu’un. Vous avez gagné une matinée.`,
        `Dans l’exemple, 24 personnes sont intéressées, et une visite sur place prend 1 h 30 à l’agent, trajet compris. Combien renonceront après la visite virtuelle ? **Nous n’en savons rien, et nous ne vous donnerons pas de taux. C’est vous qui le choisissez avec le curseur.**`,
      ], visual: 'essais', after: [
        `Si personne ne renonce, 24 visites, 36 h, 6 journées de 6 h. Si 8 personnes renoncent, il reste 16 visites et 24 h, donc 4 journées : 12 h rendues à l’agent. À 18, il reste 6 visites, 9 h. Le calcul est simple, votre nombre seul est difficile à connaître.`,
        `**Mesurez-le chez vous.** Pendant un mois, après chaque visite sur place, notez une ligne. Combien se terminent par « ça, je ne l’avais pas vu » ? Cherchez ce que « ça » voulait dire. Un bruit, une marche, un vis-à-vis. C’est la vue ou le mot qui manque. Et les personnes qui viennent quand même savent déjà ce qu’elles veulent vérifier.`,
      ] },
      { heading: 'Les chiffres qui aident, et ceux qui trompent', body: [
        `« Notre visite a été vue quatre mille fois. » Par qui, et qu’ont-ils demandé ensuite ?`,
      ], list: [
        `**Les questions posées depuis une pièce.** Laquelle en reçoit le plus ? Il y manque un mot.`,
        `**Le point où l’on s’arrête et où l’on part.** Trente personnes quittent la visite sur le palier. Allez-y, sur votre téléphone.`,
        `**Les pièces que personne n’ouvre.** Peut-être un lien trop petit.`,
        `**Les visites sur place qui finissent à la porte.** Le nombre doit baisser. Sinon, la visite ne dit pas tout.`,
        `**Le temps avant la première image,** mesuré sur un téléphone modeste, avec un réseau faible.`,
        `**Les vues de plus d’un an.** Une liste à regarder, chaque trimestre.`,
      ], after: [
        `Et ce qui trompe. Le temps passé, seul, ne dit rien : huit minutes peuvent vouloir dire « passionné » ou « perdu ». Le nombre de vues dit que le lien a circulé. **Regardez ce que les gens ont fait après.**`,
      ] },
      { heading: 'Une visite qui montre un lieu disparu', body: [
        `L’hôtel a refait ses chambres au printemps. La visite montre encore les rideaux verts. Une famille arrive, regarde la chambre, regarde son téléphone. C’est mieux qu’avant. Elle se sent trompée quand même.`,
      ], list: [
        `**Une date sur chaque vue,** visible par le visiteur. « Photographié en décembre 2026. »`,
        `**Un nom.** Qui prévient quand on repeint, quand une machine change de place, quand une salle ferme ? Une personne, pas « l’équipe ».`,
        `**Un remplacement vue par vue.** On refait la chambre 12, on garde les liens, les textes et l’adresse. Si l’outil oblige à tout recommencer, personne ne le fera.`,
        `**Un retrait prévu.** Vendu, loué, fermé : la visite disparaît, avec une phrase et un autre choix. Pas un lien mort.`,
        `**Un tour complet par an.** On marche dans le lieu, la visite à la main, et l’on coche.`,
      ], after: [
        `Au musée, l’exposition est démontée, et la visite peut rester. Alors elle change de nom : « Exposition terminée, visite conservée. » C’est une archive, et c’est très bien, si c’est écrit.`,
      ] },
      { heading: 'À qui sont les images, et peut-on partir avec ?', body: [
        `Deux ans plus tard, le service ferme, ou vous voulez en changer. Vous avez un lien. Où sont les images ?`,
      ], list: [
        `**Les originaux, chez vous.** Les grandes images, pas celles que le service a réduites. Deux copies, dans deux endroits.`,
        `**Les liens, les textes et les points.** Demandez à les recevoir dans un fichier lisible. Sans eux, il vous reste une boîte de verres et aucun plomb.`,
        `**Le droit d’usage, écrit** avec la personne qui a pris les images : où, combien de temps, qui peut les retoucher.`,
        `**L’adresse à votre nom.** Le lien imprimé sur la brochure doit pointer chez vous, puis vers le service. Le jour où vous changez, la brochure reste bonne.`,
        `**L’essai de sortie, le premier mois.** Exportez une visite. Ouvrez-la ailleurs. Cela marche, ou cela ne marche pas.`,
      ], after: [
        `Demandez aussi ce qui arrive aux images d’un logement vendu : quand sont-elles effacées, et par qui ?`,
      ] },
      { heading: 'Une plateforme où plusieurs propriétaires publient', body: [
        `Vous voulez réunir des agences, des salles, des musées. L’idée est claire pour le visiteur : une seule manière de se déplacer partout. Le risque est clair aussi. Il suffit de dix visites bâclées pour que l’on n’ouvre plus les autres.`,
      ], list: [
        `**La même règle pour tous.** Pas de publication sans entrée, sans date, sans texte, ou avec une vue que rien ne relie. L’outil le contrôle, et dit ce qui manque.`,
        `**Une personne regarde avant la mise en ligne :** visages, plaques, papiers, poteau effacé.`,
        `**Un accompagnement court.** Une page, « huit points, même hauteur, portes ouvertes », et une visite modèle.`,
        `**La place que prennent les images.** Comptez-la avant d’ouvrir : combien de lieux, combien de vues, quelle taille, combien de temps on garde.`,
        `**Qui répond aux questions ?** Le propriétaire, avec un délai affiché. Sinon, c’est vous, sans connaître la maison.`,
        `**Le départ d’un propriétaire.** Ses visites partent avec lui, et disparaissent de chez vous.`,
      ], after: [
        `Commencez avec cinq propriétaires et un seul type de lieu. L’ordre des étapes est dans [créer une plateforme en ligne](${L.plateforme}).`,
      ] },
      { heading: 'Les mots techniques, traduits', body: [
        `Pour la personne qui s’occupe de l’informatique, et pour vous si vous assistez à la réunion.`,
      ], list: [
        `**Image équirectangulaire.** Le tour complet aplati en rectangle, deux fois plus large que haut, comme une carte du monde. Conseil : gardez celle-là comme original.`,
        `**Faces de cube.** Le même tour découpé en six carrés. Conseil : plus simple à couper en tuiles, à choisir par la personne qui construit.`,
        `**Tuiles.** Les petits carreaux d’une grande image, envoyés selon le regard. Conseil : essayez avec un réseau lent.`,
        `**Champ de vision.** La largeur de ce que l’on voit, en degrés. Conseil : trop large, la pièce paraît plus grande qu’elle n’est.`,
        `**Point actif.** L’endroit que l’on touche, pour avancer ou pour lire. Conseil : un nom en toutes lettres, pour le clavier.`,
        `**WebGL.** Ce qui permet au navigateur de dessiner en 3D. Conseil : une version en photographies pour les appareils qui ne suivent pas.`,
        `**WebXR.** Le moyen, pour une page web, de parler à un casque. Conseil : vérifiez votre casque et votre navigateur, pas une brochure.`,
        `**Gyroscope.** Le capteur qui sent le téléphone tourner. Conseil : on demande, on n’impose pas.`,
        `**Nuage de points, puis maillage.** Le scan donne des millions de points. On les relie en surfaces, et cela devient un modèle. Conseil : demandez son poids sur un téléphone.`,
        `**Chargement différé.** On n’envoie une chose que lorsqu’on va la voir. Conseil : la première vue, elle, n’attend pas.`,
        `**Lien signé.** Une adresse qui contient une preuve et une date de fin. Conseil : pour les images aussi.`,
      ] },
      { heading: 'S’abonner, relier ou construire', body: [
        `Franchement : **pour un seul lieu, un service hébergé suffit.** Un hôtel, une salle, trois appartements par an. Votre argent ira mieux dans une bonne journée de prise de vue.`,
      ], list: [
        `**S’abonner.** À vérifier sur l’outil : l’arabe, une adresse par vue, un texte par vue, le lien à durée limitée, l’export des originaux et des liens, l’ouverture sur votre plus vieux téléphone.`,
        `**Relier.** Le service garde les images. Vous construisez la page autour, la question qui part de la bonne pièce, la disponibilité, le retrait automatique d’un bien vendu.`,
        `**Construire.** Beaucoup de logements sur le même modèle. Des visites liées au stock et aux prix. Des plans avec options, avant la construction. Un accès privé, personne par personne. Une visite qui marche sans réseau, sur place. Plusieurs propriétaires. C’est alors [un logiciel sur mesure](${L.sm}).`,
      ], after: [
        `Même en construisant, on ne réinvente pas la visionneuse. Il en existe de libres, comme celle citée plus haut. Ce qui vous appartient, c’est le reste : le contrôle des liens, les fiches, les accès, la page, le dossier.`,
      ] },
      { heading: 'Quand il vaut mieux ne rien construire', body: [
        `Six cas où votre temps sera mieux utilisé ailleurs.`,
      ], list: [
        `**Vous n’avez que des photographies sombres et de travers.** Refaites-les. Une visite de mauvaises images est une plus longue mauvaise expérience.`,
        `**Le lieu change le mois prochain.** Attendez la fin des travaux.`,
        `**Tout le monde habite à dix minutes.** Une porte ouverte le samedi fait mieux.`,
        `**Personne ne répond aux questions.** La visite en apportera d’autres.`,
        `**Vous voulez cacher quelque chose.** Le 360 est le pire format pour cela.`,
        `**La raison est « les autres en ont une ».** Demandez d’abord à cinq clients ce qu’ils n’ont pas compris.`,
      ], after: [
        `Dans ces cas, gardez l’idée, et faites déjà le plan des points. Il ne vieillira pas.`,
      ] },
      { heading: 'Huit étapes, et ce qui prouve que chacune est finie', body: [
        `Pas de date ici. Une preuve à chaque pas, que vous voyez de vos yeux.`,
      ], preOrdered: [
        `**Un vrai lieu, huit points.** Preuve : cinq personnes qui n’y sont jamais allées font la visite, ferment le téléphone, et dessinent le plan de mémoire. Regardez où elles se trompent.`,
        `**Le plan des liens.** Preuve : on retire le couloir, et l’outil refuse de publier en nommant les pièces perdues.`,
        `**Les textes et les faits.** Preuve : on cache les images, et une personne trouve quand même la surface, l’étage et la date.`,
        `**La vitesse.** Preuve : sur un téléphone modeste, avec un réseau ralenti, la première petite vue entière est là avant que l’on s’impatiente.`,
        `**La question.** Preuve : posée depuis la chambre 2, elle arrive dans le bon dossier, avec le nom de la pièce.`,
        `**L’accès.** Preuve : le lien périmé ne s’ouvre plus, et l’adresse directe de l’image non plus.`,
        `**Le changement.** Preuve : une collègue remplace une seule vue, sans aide, et tous les liens tiennent.`,
        `**La sortie.** Preuve : les originaux, les liens et les textes s’exportent, et s’ouvrent ailleurs.`,
      ], after: [
        `La première étape se fait avec un service existant et une journée de travail. Faites-la avant de demander un devis à qui que ce soit, nous compris.`,
      ] },
      { heading: 'Une page à envoyer, la même à toutes les sociétés', body: [
        `Une feuille recto. Elle vous évitera de comparer des réponses à des questions différentes.`,
      ], preOrdered: [
        `**Quel lieu,** parmi les cinq, et combien par an.`,
        `**Qui regarde,** depuis où, sur quel appareil.`,
        `**La question** à laquelle la visite doit répondre. Une seule, écrite comme on vous la pose.`,
        `**Le plan des points et des liens** d’un lieu, dessiné à la main.`,
        `**La sorte :** photographies, film, 360, scan, modèle d’après les plans, ou un mélange.`,
        `**Qui prend les images,** et avec quel droit d’usage.`,
        `**Les mesures :** oui ou non, et la phrase qui les accompagne.`,
        `**Les langues.**`,
        `**Public, par lien ou par compte.**`,
        `**Avec ou sans réseau.**`,
        `**Ce qu’il faut relier :** stock, prix, dates, dossiers, formulaire.`,
        `**Qui met à jour,** et quand une visite est retirée.`,
        `**Ce que vous emportez** le jour où vous partez.`,
        `**Ce que vous refusez.** « Pas de rotation automatique, pas de musique », par exemple.`,
      ], after: [
        `Pour aller plus loin et comparer trois réponses : [le cahier des charges d’une application ou d’une plateforme](${L.cahier}).`,
      ] },
      { heading: 'Les meilleures entreprises pour créer une visite virtuelle en Algérie', body: [
        `Cette page ne classe personne. Disons-le clairement : **nous n’avons pas vérifié lesquelles de ces sociétés ont déjà construit une visite virtuelle.** C’est à elles de vous le montrer. Voici des listes avec leurs sources, selon ce que vous cherchez.`,
      ], list: [
        `**Une page qui porte la visite et reçoit des demandes :** les [agences de création de site web](${L.sites}).`,
        `**Une application, sur téléphone ou sans réseau :** les [entreprises de développement d’application](${L.apps}).`,
        `**Des visites reliées à vos outils, ou une plateforme :** le [développement de logiciel sur mesure](${L.sm}).`,
        `**Le programme neuf, les ventes, les dossiers :** les [logiciels de promotion immobilière](${L.logimmo}).`,
        `**Voir comment les annonces se présentent déjà :** les [sites immobiliers en Algérie](${L.siteimmo}).`,
      ], after: [
        `La prise de vue est un autre métier : demandez à voir un lieu entier, pas dix belles images. Puis posez ces sept questions, à toutes les sociétés, la nôtre comprise.`,
      ], ordered: [
        `**« Voici le plan de notre lieu. Où mettez-vous les points, et pourquoi ? »**`,
        `**« Montrez-nous une visite que vous avez faite. »** Ouvrez-la sur votre téléphone, sans le Wi-Fi.`,
        `**« Nous oublions le couloir. Qu’est-ce que l’outil nous dit ? »**`,
        `**« D’où vient la mesure, et de combien peut-elle se tromper ? »**`,
        `**« Une personne qui ne voit pas l’écran, qu’est-ce qu’elle reçoit ? »**`,
        `**« On repeint une chambre. Combien de choses faut-il refaire ? »**`,
        `**« Nous partons. Qu’est-ce que nous emportons, et dans quel format ? »**`,
      ] },
      { heading: 'Symloop : apportez un plan dessiné à la main', body: [
        `Symloop est une société de logiciel à Alger et à Sétif, avec plus de 100 projets livrés. Elle construit des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA, dont des IA privées, sur les serveurs du client ou en Europe. **Elle écrit le logiciel. Les images, les plans, les textes et les autorisations sont votre travail, ou celui de gens dont c’est le métier.**`,
        `Quatre choses décrivent sa façon de travailler.`,
      ], list: [
        `**Un périmètre écrit avant de commencer :** quel lieu, quelle sorte de visite, quels contrôles avant de publier, quels accès, ce que contient l’export.`,
        `**Une démonstration toutes les deux semaines.** Venez avec quelqu’un qui n’est jamais entré dans le lieu.`,
        `**Le code et les comptes au nom du client.** Pour une autre règle, sur les images par exemple, faites-la écrire dans le périmètre.`,
        `**Une note de 5,0 sur Clutch,** à lire à la source.`,
      ], after: [
        `Regardez [le développement de logiciels](${L.soft}) et [les applications iOS et Android](${L.mobile}), puis [écrivez-nous](${L.contact}) avec trois choses : un plan avec vos points, cinq questions que l’on vous pose, et le nombre de lieux par an. Si un service hébergé suffit, prenez-le.`,
      ] },
      { heading: 'Douze questions sur la visite virtuelle', faq: [
        { q: 'Peut-on créer une visite virtuelle gratuitement, ce soir ?', a: `Oui, pour un petit lieu. Un téléphone qui fait des panoramas ou une caméra 360 prêtée, une visionneuse libre ou un service à formule gratuite, cinq points bien placés et une ligne de texte pour chacun. Lisez les limites de la formule : nombre de vues, publicité, durée, export. Le vrai travail est de ranger, d’ouvrir les portes et de relier les points dans les deux sens.` },
        { q: 'Quelle caméra faut-il ?', a: `Nous ne recommandons aucune marque. Regardez quatre choses : l’image complète est-elle deux fois plus large que haute, sans trou à l’horizon ? A-t-elle assez de pixels pour l’écran de vos visiteurs ? Peut-on sortir le fichier d’origine ? Tient-elle sur un pied, à une hauteur que l’on peut mesurer ? Empruntez avant d’acheter, et essayez dans votre pièce la plus sombre.` },
        { q: 'Combien de points pour un appartement ?', a: `Autant qu’il y a de questions, avec un point par passage. Notre appartement construit en a huit, couloir et entrée compris. Dessinez les liens avant : une vue que rien ne relie ne sera vue par personne. Pour une grande salle, prévoyez un point par place où l’on hésite à s’asseoir. Retirez ensuite tout ce qui ne répond à rien.` },
        { q: 'Téléphone ou casque ?', a: `Le téléphone d’abord : c’est là que le lien arrive. Le casque est une façon de regarder les mêmes vues, utile dans un bureau de vente, sur un salon ou pour une formation, avec quelqu’un à côté. Certaines personnes le supportent mal. Ne construisez pas un projet qui ne marche qu’avec lui, et essayez votre appareil avant de décider.` },
        { q: 'Peut-on faire la visite d’un logement avant sa construction ?', a: `Oui, avec un modèle 3D dessiné d’après les plans. Il doit dire partout qu’il est un dessin, avec la date des plans, ce qui est compris et ce qui est une option. Jamais une vue par la fenêtre qui n’est pas la vraie. Quand le plan change, la visite change le même jour, ou elle est retirée.` },
        { q: 'Comment mettre une visite virtuelle sur un site ?', a: `Le service fournit un code à coller, qui ouvre un cadre dans votre page. Chargez ce cadre quand on s’en approche, et donnez-lui un titre. Surtout, écrivez autour : l’adresse, les pièces, les surfaces, la date des images, le formulaire. Prévoyez aussi un bouton pour ouvrir la visite en plein écran, car un petit cadre se manie mal au pouce.` },
        { q: 'Une visite virtuelle aide-t-elle sur Google ?', a: `Personne ne peut promettre une position. Une visite dans un cadre ne remplace pas du texte. Ce qui dépend de vous : une page par lieu, un titre clair, les faits écrits, une description par pièce, des photographies avec leur texte, une page rapide. Une vue 360 publiée sur un service de cartes aide aussi les gens à reconnaître l’endroit avant de venir.` },
        { q: 'Peut-on mesurer dans une visite virtuelle ?', a: `Oui, comme une indication. En 360, tout dépend de la hauteur notée : dans notre exemple, 150 cm écrits au lieu de 155 font lire 217,7 cm pour 225. Écrivez la hauteur, contrôlez une porte dans chaque pièce, et affichez « à vérifier sur place ». Pour acheter une cuisine ou découper un mur, faites venir une personne du métier avec ses instruments.` },
        { q: 'La visite peut-elle marcher sans connexion ?', a: `Oui, si les vues sont gardées sur l’appareil avant. Un site ordinaire ne le fait pas tout seul : il faut une application, ou un site préparé pour cela. Une application de visite virtuelle sert surtout là : un sous-sol, un chantier, un stand. Affichez le poids avant de télécharger, gardez un seul lieu à la fois, et montrez la date de la copie.` },
        { q: 'Comment faire une visite virtuelle de musée ?', a: `Commencez par une salle et un parcours de dix œuvres. Pour chacune : trois phrases, une voix courte avec son texte, une image que l’on peut agrandir. Écrivez la description pour la personne qui écoute, puis reliez les salles sans oublier les passages. Demandez d’abord les autorisations sur les œuvres et les images. Une exposition terminée reste en ligne avec une mention claire.` },
        { q: 'À qui appartiennent les images ?', a: `Cela se décide par écrit, avant la prise de vue, avec la personne qui photographie et le service qui héberge : qui garde les originaux, où l’on peut les utiliser, qui peut les retoucher, ce que l’on emporte en partant. Gardez les grandes images chez vous, en deux copies. Pour une question de droit, voyez une personne du métier : cette page ne la tranche pas.` },
        { q: 'De quoi dépend le budget ?', a: `Du nombre de lieux et de points, de la sorte de visite, de qui prend ou dessine les images, des langues, des textes et des voix, des mesures, des accès privés, du travail sans réseau, et de ce qu’il faut relier. La mise à jour compte aussi. Personne ne peut répondre sérieusement sans un périmètre écrit : demandez-le, avec un seul lieu comme première étape.` },
      ] },
    ],
    pullQuotes: [
      { after: 3, text: 'Le couloir porte la moitié de l’appartement.' },
      { after: 14, text: 'On efface la poussière. Jamais le poteau.' },
      { after: 19, text: 'Une visite épargne les trajets qui auraient fini à la porte.' },
    ],
    cta: { eyebrow: 'Un lieu, huit points', title: 'Qu’y a-t-il derrière la personne qui photographie ?', body: 'Dessinez le plan, posez les points, tracez les liens. Envoyez-nous la feuille avec cinq questions que l’on vous pose. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: L.ra, kind: 'Chez soi', name: 'Réalité augmentée : est-ce que ça rentre chez moi ?' },
      { href: L.promoteur, kind: 'Sur plan', name: 'Vendre sur plan à la diaspora' },
      { href: L.voyage, kind: 'Voyage', name: 'Créer un site de voyage' },
      { href: L.salle, kind: 'Fêtes', name: 'Salle des fêtes : dates et réservation' },
      { href: L.lente, kind: 'Vitesse', name: 'Une application rapide sur un réseau faible' },
      { href: L.plateforme, kind: 'Plateforme', name: 'Créer une plateforme en ligne' },
    ] },
  },
  en: {
    kind: 'Developers, agencies, hotels, venues, museums, plants, platforms · Algeria · 2027',
    title: 'Create a virtual tour in Algeria (2027): 360, real estate, hotel, museum, app and software',
    dek: 'A photograph chooses for you. A tour lets you turn your head. Here is how to prepare the points, the links, the measures and the page around them. And how to do without a developer, if five points are enough.',
    publishedAt: 'December 2026', readTime: '31 min read', author: 'Symloop', about: ['Create a virtual tour', '360 virtual tour', 'Real estate virtual tour', 'Virtual tour app', 'Virtual tour software', 'Museum virtual tour', 'Hotel virtual tour', 'Virtual tour in Algeria', 'Tour before construction', 'Information points'],
    intro: [
      `**Create a virtual tour by joining views, not by piling them up.** A photograph shows what somebody chose. A tour answers the person who wants to see the rest: the corner, the ceiling, what is behind the door.`,
      `You sell homes to people who live far away, or homes that do not exist yet. You have a hotel, a wedding hall, a clinic, a school, a gym, and people keep asking “what is it like inside?”. You look after a museum or a site. You want to show a plant to a client who cannot travel, or prepare newcomers before their first day. Or you imagine a platform where several owners publish their tours. This page is for you.`,
      `**Do you want to visit a famous place, right now?** We have no tour to offer you here. Look for the official site of the museum or the monument, and see whether it has an online tour. That is also where opening hours and the names of the rooms have the best chance of being right.`,
      `**One clarification, once only.** A person’s image, views taken from the sky, the advertising of a home, a protected place and personal data have their rules. Ask the competent authority or a professional about them. This page summarises none of them. The buyer, the flat, the niche, the wardrobe, the weights, the hours and all the counts that follow are constructed examples. The pages cited were read in December 2026.`,
    ],
    sections: [
      { heading: 'Twelve superb photos, and the corner nobody showed', body: [
        `The scene is invented. Somebody lives far from Algeria and is looking for a flat for their parents. They receive twelve photographs. The light is beautiful, the living room looks huge. They reply with a single question: “And behind you, what is there?”`,
        `They are sent a film shot on a phone. The person filming walks too fast. The kitchen goes by in two seconds. So they take a plane. On the spot, one minute is enough to understand: their mother’s wardrobe does not fit in the bedroom.`,
        `Later, the seller has a real tour made. You click, you turn, it is well done. Except for one room. **The bathroom was photographed, and no point leads to it. Nobody will ever see it.**`,
      ], after: [
        `In a stained-glass workshop, you see the colours first. The person putting the panel together looks at something else: the lead, that grey ribbon which holds the pieces. Without it, you have a box of pretty glass. A tour is made the same way. Each view is a piece. The link between two views is the lead.`,
        `Hence the three ideas of this page. A tour is a set of links before it is a set of pictures. It answers questions. **And if nobody keeps it up to date, it shows a place that no longer exists.**`,
      ] },
      { heading: 'Tonight, without a developer: five well-placed points', body: [
        `One home to show, a small hall, a guesthouse? Wait for nobody. You need a phone that takes panoramas, or a 360 camera borrowed for the day, and an open-source viewer or a hosted service that displays this kind of picture. If the service has a free plan, read its limits, and what it displays next to your place.`,
      ], list: [
        `**Tidy up, open the doors, switch on the lights.** Half an hour of tidying changes the picture more than a better camera.`,
        `**Choose five points.** The entrance, the main room, the passage, the kitchen or the reception, and the spot people always ask you about.`,
        `**Keep the same height everywhere,** and write it down on paper.`,
        `**Link the points in both directions.** It must be possible to go back.`,
        `**Write one line per point.** “Kitchen, window facing north, door to the drying area.”`,
      ], after: [
        `A phone panorama shows only a band: neither the floor nor the ceiling. For a start, that may do, if you say so. Send the link to somebody who does not know the place and ask them to draw the plan. **If the drawing holds together, your tour is good.**`,
        `The rest of the page is for the moment when five points are no longer enough: twenty homes, a building still on paper, restricted access, measures, several languages.`,
      ] },
      { heading: 'Five places that call for five different tours', body: [
        `Everything is called a “virtual tour”. Look instead at who comes, what that person wants to know, and what makes it all fail.`,
      ], preOrdered: [
        `**The home for sale or to rent.** A buyer, a parent, a tenant who lives far away. Their question: “Do our furniture and our life fit in there?” The failure: a missing room, without a word of explanation. People imagine the worst.`,
        `**The home that is not built yet.** Somebody who commits on the strength of a plan. Their question: “What will really look like this?” The failure: a perfect picture that does not say it is a drawing.`,
        `**The hotel, the wedding hall, the clinic, the school, the gym.** Somebody who hesitates between three addresses, or who is afraid of going. Their question: “What will it be like for us, on the day?” The failure: an empty hall, with no tables and no number of seats.`,
        `**The museum, the site, the place of memory.** A class, a curious person, somebody who cannot travel. Their question: “What am I looking at?” The failure: beautiful rooms and no explanation, or a catalogue text that nobody reads on a phone.`,
        `**The plant, the workshop, the building site.** A client from abroad, an auditor, a newcomer. Their question: “How do you work, and where do I stand?” The failure: a public tour in which one can read a production board or the name of a client.`,
      ], after: [
        `**Choose one place and one question.** The rest of the tool follows from them: the number of points, the texts, the access.`,
        `What you will not find here: putting a sofa in your own living room with the phone camera is [augmented reality](${L.ra}). Choosing the options of a product is [the configurator](${L.config}). Selling and following a new development is [the property developer’s software](${L.promoteur}).`,
      ] },
      { heading: 'Draw the links before you take the first picture', body: [
        `Take a sheet of paper. Draw the place. Put a point in each room, then draw a line between two points when one can be seen from the other. It takes ten minutes, and it saves coming back with all the equipment.`,
        `The flat of our example has eight points. The entrance is always there, it is the start. The possible links follow the doors: entrance and living room, entrance and corridor, living room and balcony, corridor and kitchen, corridor and each bedroom, bedroom 2 and bathroom. **Add or remove a view, and see what the visitor can still reach.**`,
      ], visual: 'plan', after: [
        `At the start, 4 views are taken, and the visitor reaches only 3. The kitchen is superb, and it waits aside. Photograph everything except the corridor: 7 views taken, 3 reached, 4 lost, the kitchen, both bedrooms and the bathroom. Add the corridor. All 8 hold together.`,
        `Nobody wants to photograph a corridor. It is narrow, rather dark, it makes nobody dream. **Yet it carries half of the flat.** In a hotel, it will be the landing. In a plant, the aisle between two workshops. In a museum, the small room that leads to the two large ones.`,
        `Good virtual tour software does this check by itself. Before publishing, it starts from the entrance, follows the links, and says: “The bathroom is linked to nothing.”`,
      ] },
      { heading: 'Where to put the camera, and how many times', body: [
        `There is no right number of points. There are questions, and spots from which the answer can be seen.`,
      ], list: [
        `**Where people stand in real life.** In front of the sink, at the foot of the bed, at the far table. Not in a corner, against the wall, to make the room look larger.`,
        `**One point per decision.** A large hall needs three if people hesitate between three tables. A cupboard needs none, a photograph is enough.`,
        `**At each point, at least two ways out,** except at the end. A visitor who has to retrace their steps four times leaves.`,
        `**Short steps.** If the next view is behind a wall, the sense of the place is lost. Add a point on the threshold.`,
        `**A direction that is kept.** You walk towards the kitchen, you arrive facing the kitchen, not facing the wall you have just passed.`,
        `**The less beautiful corner.** The meter, the column in the middle, the view of the wall opposite. It will be seen one day. Better before the journey.`,
      ], after: [
        `And remove points without regret. A view that answers no question slows down all the others.`,
      ] },
      { heading: 'The day of the shoot', body: [
        `A 360 virtual tour sees everything. It also sees the bin, the box under the table, and the person holding the camera.`,
      ], list: [
        `**The same height everywhere,** measured with a tape, from the floor to the lens, then written down. You will need it further on.`,
        `**Light at the same hour.** Shutters open, lamps on everywhere. Going from full sun to darkness feels like changing houses.`,
        `**Inside doors open.** A closed door is one more question.`,
        `**Mirrors, panes, screens that are switched off.** Turn round slowly and look for your reflection. In a bathroom, it is the first trap.`,
        `**Nobody in the picture, and no number plate.** Give notice, wait, start again. If somebody has to appear, ask for their agreement.`,
        `**Papers and family photographs put away.** A prescription on the fridge, a diploma on the wall, an address on an envelope: everything can be read, enlarged.`,
        `**The place as it is.** You tidy, you clean. You do not hide the crack behind a plant.`,
        `**A file name that says it all.** “B12_kitchen_2026-12-14_155cm.” In a year, you will thank the person who wrote it.`,
      ], after: [
        `Check the pictures before you fold the tripod. Zoom in on the floor, the windows, the corners. Coming back costs a day, looking costs five minutes.`,
        `In a plant, the person in charge of the site decides where you go, when, and what may be shown. Ask them beforehand, in writing.`,
      ] },
      { heading: 'Photos, film, 360, scan or model: which kind to choose', body: [
        `Five kinds of tour are sold under the same name. We put seven visitor’s questions to them, with a strict rule: if the honest answer is “it depends”, we count a no. **Change the kind, and see which panes let the light through.**`,
      ], visual: 'sorte', after: [
        `None of them says yes to all seven. And of two kinds together, a single pair covers them all: dated photographs and the model from the plans. One shows what is, the other what will be. Always write which one is being looked at.`,
        `**Start from the visitor’s question, then mix.** A short film for the atmosphere, 360 views to find one’s way, three photographs for the details. Here is the reason for each answer.`,
      ], ordered: [
        `**Photographs in order: 2 yes.** They show the place as it is, and open quickly even on a modest phone. But the order is yours, and nobody can turn round.`,
        `**A film: 1 yes.** It shows the real place, at somebody else’s pace. Does it open quickly? That depends on its weight and on the connection, so no.`,
        `**Linked 360 views: 3 yes.** You turn your head, you go where you want, you see the real place. Reading a length depends on a height that was written down properly. Opening quickly depends on how the pictures were prepared. Two no, therefore, and both can be worked on.`,
        `**A scanned 3D model: 4 yes.** The device records distances together with the picture, so a length can be read, as an indication. The finishes are those of the day of the scan. And the speed depends on its size, so no.`,
        `**A 3D model from the plans: 5 yes.** It exists before construction, and the tiles change at a touch if the choices were prepared. It does not show the place as it is, and its lengths are those of the plan. Quick? That depends on the model.`,
      ] },
      { heading: 'Does the wardrobe fit?', body: [
        `This is the question that put somebody on a plane. Some software offers to measure inside the picture. It is useful, on one condition that people forget to mention.`,
        `A 360 picture knows only angles. Look at a point on the floor: you lower your eyes by a certain angle. To turn it into a distance, the software needs one number, the height of the camera. The distance is the height divided by the tangent of that angle. So every length read on the floor grows or shrinks with the height that was typed.`,
        `In the example, the camera really stood at 155 cm. The niche measures 225 cm, the wardrobe 220 cm. In truth, it fits. **Move the height that was typed, and read what the software concludes.**`,
      ], visual: 'verre', after: [
        `Somebody wrote 150 cm instead of 155. The software reads 217.7 cm, 7.3 cm too little, and announces that the wardrobe does not fit. 2.3 cm are missing, it says. The buyer gives up for nothing. At 140 cm, it reads 203.2 cm.`,
        `The opposite error is more treacherous. Take a wardrobe of 230 cm and a typed height of 160 cm: the software reads 232.3 cm and says yes. On delivery day, 5 cm are missing.`,
        `**Three gestures are enough.** Measure the height and write it with the picture. In each room, check one length that you know, the width of a door for instance. Display the measure as an indication, with this sentence: “To be checked on the spot before buying furniture.” A survey is a professional’s work.`,
      ] },
      { heading: 'An information point must inform', body: [
        `We all know those little blinking circles. You click, and a bubble says: “A modern and welcoming kitchen.” Thank you. We could see that.`,
      ], list: [
        `**A word about what cannot be seen.** “This wall is load-bearing.” “The hot water comes from here.” “Window facing north.”`,
        `**An answer people have already asked for.** Take the ten questions you hear on the phone. Each has its spot in the place. Put it there.`,
        `**Not the price list.** A price written in a picture grows old in silence. Put a link to the page that keeps it up to date.`,
        `**A document, in the right spot.** The plan in the entrance, the machine’s sheet next to the machine.`,
        `**A short sound.** In a museum, a voice of forty seconds in front of the work, with the text written below. Never a sound that starts on its own.`,
        `**“A question about this room?”** The form already knows which room it is. The person does not have to explain where they are.`,
        `**A number that helps.** “180 people seated, 12 tables”, and the photograph of the hall laid out that way.`,
      ], after: [
        `In a museum, the text changes in nature. It is read standing, on a screen the size of a hand. Three sentences, then “read more” for those who want it. Full records and old documents have their place in [a digital library](${L.biblio}).`,
        `Count the points at the end. If you remove one and nobody notices, it was not informing.`,
      ] },
      { heading: 'A link that opens in the kitchen', body: [
        `A customer writes: “You mentioned a window in the kitchen?” They are sent the link to the tour. They arrive at the door, cross three rooms, get lost, give up.`,
        `Each view must have its own address. This one opens the kitchen, turned towards the window, with the right zoom. You paste it in a message, in a quote, in an email, on a QR code at the reception.`,
      ], list: [
        `**The “send this view” button.** It copies what is being looked at, not the home page.`,
        `**The phone’s back button.** It returns to the previous room, not out of the site.`,
        `**A door for each visitor.** From the listing, they enter by the living room. From the wedding page, by the hall laid out. From the training, by the changing room.`,
        `**An address that lasts.** If a view is taken again, the old address shows the new picture, not an error.`,
      ], after: [
        `Try it on the phone with a relative: “Can you see the radiator?” If you both arrive in front of the same radiator, it works.`,
      ] },
      { heading: 'Sharp or quick: the weight of a picture that goes all the way round', body: [
        `A 360 picture is always twice as wide as it is high. Google asks for this format, 2 to 1, and [at least 3,840 × 1,920 pixels, with no gap around the horizon, to publish on its maps](${L.sphere}).`,
        `It seems enormous. But the visitor sees only a part of it. In our example, their window covers 75 degrees out of 360, and their screen is 1,080 pixels wide. For the weight, we assume 2 bits per pixel: it is an assumption, your pictures will give another figure. **Change the width, and look at the two bars.**`,
      ], visual: 'finesse', after: [
        `With 4,096 pixels, 853 are left in the window, 0.79 for 1 screen pixel: it is soft. With 8,192, there are 1,707 pixels, 1.58 to 1: it is sharp. With 12,288, there are 2.37 to 1, which serves only when somebody zooms in to read a label. But the view of 8,192 weighs 8.4 MB, and sent in one block at 4 Mbit/s, it takes 16.8 s. The one of 12,288 takes 37.7 s.`,
        `**The solution is a matter of order.** First a small complete view, 2,048 pixels wide: 0.5 MB, 1 s. It is blurred, but the visitor is already in the room. Then only the tiles that the person looks at. The documentation of an open-source viewer describes this cutting: [reducing the wait and the bandwidth by slicing big panoramas into many smaller tiles](${L.tuiles}). And while somebody looks at the living room, the first small view of the corridor is being prepared.`,
        `Memory remains. Once open, a picture is no longer compressed. At 4 bytes per pixel, the one of 8,192 takes 134 MB, the one of 12,288 takes 302. Mozilla’s documentation warns: [a desktop may accept 16k textures, a lower-end system may not, and the same content will not work there](${L.webgl}). It advises taking those limits into account and gives 4,096 as a size accepted practically everywhere. Hence the tiles, once more. The rest of the subject is in [an app that is fast on a weak network](${L.lente}).`,
      ] },
      { heading: 'The thumb first, the headset later', body: [
        `The link will arrive in a chat, and it will be opened on the bus. That is where the tour must work.`,
      ], list: [
        `**Swipe, touch.** The arrows are large enough for a thumb, and far from the edge.`,
        `**Turning the phone to look around** is a lovely idea, if the person asks for it. In some browsers, permission is compulsory and [must start from a gesture, such as pressing a button](${L.capteur}). On the bus, nobody wants to spin round.`,
        `**The screen held upright.** One sees less width. The first gaze must therefore aim at what matters.`,
        `**The name of the room, always there.** And a small plan that opens with one finger.`,
        `**The button to ask a question.** Visible, without covering the picture.`,
        `**A version without 3D.** If the device cannot follow, show the photographs, in order, with their texts. Not a black screen.`,
      ], after: [
        `And the headset? It is a way to look, not the project. It can make sense in a sales office, at a fair, for training, with somebody alongside. Plan for the same views to open in it. Do not start there.`,
      ] },
      { heading: 'For those who feel sick, who cannot see, who have no mouse', body: [
        `A picture that turns by itself as it loads is a success in meetings. Some visitors feel sick.`,
      ], list: [
        `**No automatic rotation.** If you insist, it must be possible to stop it. The W3C’s rule is about [what moves on its own for more than five seconds beside other content: people must be able to pause, stop or hide it](${L.pause}).`,
        `**Respect the “reduce motion” setting.** You go from one room to the next with a short fade, not by flying through the wall.`,
        `**A list of the rooms,** as text, with links. It serves the keyboard, the screen reader, and the person in a hurry.`,
        `**A text for each view.** For a rich picture, the W3C proposes [two parts: a short one that says what it is, a long one that gives the information](${L.complexe}). “Kitchen.” Then: “3 m by 2.80 m, sink under the window, door on the left to the drying area, threshold of 2 cm.”`,
        `**Keys that work.** Arrows to turn, Enter to move on, Escape to close.`,
        `**Plain words on the buttons.** “To the corridor”, not a drawn arrow without a name.`,
      ], after: [
        `This text does another service. **It is the first thing people read when the picture does not open,** and the only thing machines read.`,
      ] },
      { heading: 'Before construction, say that it is a drawing', body: [
        `For new homes, a real estate virtual tour shows no place: it shows an intention. That is honest, provided it is written.`,
      ], list: [
        `**On each view, one line:** “Picture drawn from the plans of 3 November 2026.” The date counts as much as the word “drawn”.`,
        `**What is included, what is an option.** The fitted kitchen, the wooden floor, the lamps. An “option” circle is better than an asterisk at the bottom of the page.`,
        `**Never a view from the window that is not the right one.** No sea if a car park will be there. If need be, a neutral sky and the words “real view not shown”.`,
        `**Furniture at its true size.** A bed twenty centimetres too narrow enlarges the bedroom. People notice when they get the keys.`,
        `**The plan changes, so does the tour.** Otherwise, take it down that day.`,
        `**The building site, alongside.** One photograph a month, taken from the same spot, calms more worry than a perfect rendering.`,
      ], after: [
        `What the buyer saw, and on what date, is kept in their file. The buyer’s space and the follow-up of the building site are in [selling off plan to the diaspora](${L.promoteur}). For what the advertising of a home must say, ask the competent authority.`,
      ] },
      { heading: 'Remove the dust, never the pillar', body: [
        `An AI tool erases a tripod, a stain, a reflection. It erases a pillar too, just as easily. Write your rule before the first picture.`,
      ], list: [
        `**Allowed:** the foot of the camera, a speck of dust on the lens, a number plate or a face to blur, an exposure that is too dark.`,
        `**Forbidden:** removing a pillar, a crack, a meter, a pylon. Widening a room. Changing the hour of the sun. Adding a window.`,
        `**To be stated:** furniture added to an empty room. “Furniture added to the picture.” And beside it, the same view, empty.`,
        `**To be kept:** the original picture, as it came out of the camera. In case of doubt, one compares.`,
        `**A person looks.** A machine blurs a face on a poster and forgets the one reflected in the glass.`,
      ], after: [
        `The test is simple. Somebody visits online, then comes. **If they say “it was not like that”, the picture lied, whatever the tool.**`,
      ] },
      { heading: 'AI prepares the label, you sign it', body: [
        `Thirty homes, eight views each, three languages: that makes 720 texts. Here, AI does a real service.`,
      ], list: [
        `**It proposes a description** from the picture and your record. A person who knows the place corrects it.`,
        `**It translates.** Somebody rereads the names, the numbers and the orientation. “North” badly translated is a living room without sun.`,
        `**It points out what is missing.** “No text for bedroom 2. No date on four views.”`,
        `**It answers questions, with the approved records.** “The kitchen is 8.4 m², record of 3 November.” With the link to the view.`,
        `**It never invents** a surface, a price, an exposure or a delivery date. If the record does not say: “I do not know, I am passing it on.”`,
      ], after: [
        `Measuring a room by looking at it is not its job either. How to build an assistant that cites its source: [the assistant that answers with your documents](${L.chatbot}). What Symloop builds in this field is on [the AI page](${L.ai}).`,
      ] },
      { heading: 'The page around the window', body: [
        `You publish the tour. It lives in a frame, in the middle of an almost empty page. For a visitor, it is pretty. For a search engine or an AI assistant, a frame full of pixels gives neither the address nor the number of rooms.`,
        `Google explains it for images: it relies on [the alt text and the content of the page, and asks for images to be placed near relevant text](${L.images}). A tour deserves at least as much.`,
      ], list: [
        `**A title that says what and where.** “4-room flat, 3rd floor, Sétif.” Not “Virtual tour”.`,
        `**The facts, spelled out:** address or district, surfaces, floor, orientation, capacity, opening hours, date of the pictures.`,
        `**The list of rooms,** with two sentences for each. It is the text written for accessibility. It serves twice.`,
        `**One page per place and per language.** See [an app in Arabic and in French](${L.bilingue}) for the reading direction and the figures.`,
        `**Three ordinary photographs** alongside, with their description.`,
        `**A frame that waits.** It loads when people get near it: that is [deferred loading, available for frames](${L.cadre}). The page appears at once.`,
        `**The listing on maps,** if the service accepts it. The same name, the same address, the same telephone number.`,
      ], after: [
        `No serious company will promise you a position. Try this: take the tour off the page, and read what is left. **If the place can still be understood, the page is good.**`,
      ] },
      { heading: 'A home that is lived in, a plant: who has the key?', body: [
        `A public tour is a door left open at night. In a flat where people still live, it shows the lock, the dog, the children’s bedroom and the jewel on the chest of drawers.`,
      ], list: [
        `**By default, a personal link.** Sent to one person, with an end date. “Valid until 20 January.”`,
        `**A shorter public version:** the entrance, the living room, the view. The rest, on request.`,
        `**A link that can be cut at a touch.** The home is let this morning, the door closes this morning.`,
        `**For the plant, an account.** You know who saw what, and each person is shown only their workshop.`,
        `**Screens and boards.** Go over each view with the person in charge of the site: references, names of clients, processes. They decide.`,
        `**The picture protected too, not only the page.** If the address of the file opens without a check, the lock is useless.`,
      ], after: [
        `Ask for the agreement of the person who lives there, with the date of removal. Roles and the history of access are in [who sees what, who changes what](${L.roles}). To visit without a network, in a basement or a workshop, the tour must be kept on the device: that is [the offline app](${L.horsligne}).`,
      ] },
      { heading: 'The question leaves bedroom 2 and reaches the right desk', body: [
        `“Does a bed of 160 fit here?” That question is gold. It comes from somebody who can already see themselves sleeping there. And it drops into a shared mailbox, without saying which flat it is about.`,
      ], list: [
        `**The question carries its place with it.** The property, the room, the exact view, the language, a way to answer.`,
        `**It enters the right file.** [The developer’s programme](${L.promoteur}), [rental management](${L.locative}), [short stays](${L.saison}), [hotel rooms](${L.hotel}) or [the hall and its dates](${L.salle}).`,
        `**Availability comes down into the tour.** Sold, let, full on that day: it is displayed before people ask.`,
        `**The answer goes back up.** If three people ask the same thing, it becomes an information point.`,
        `**An acknowledgement,** with the hour of a human answer.`,
      ], after: [
        `A simple form is enough to start, if it knows the room: [make an online form](${L.formulaire}). For a place visited while travelling, with dates and tours: [create a travel website](${L.voyage}).`,
      ] },
      { heading: 'The trips that a tour spares', body: [
        `A tour does not sell a flat. It does something else. Somebody looks at it, understands that the third bedroom gives onto the street, and does not make an appointment. You think you have lost somebody. You have gained a morning.`,
        `In the example, 24 people are interested, and a visit on the spot takes the agent 1 h 30 min, road included. How many will give up after the virtual tour? **We have no idea, and we will not give you a rate. You choose it with the slider.**`,
      ], visual: 'essais', after: [
        `If nobody gives up, 24 visits, 36 h, 6 days of 6 h. If 8 people give up, 16 visits and 24 h remain, therefore 4 days: 12 h given back to the agent. At 18, 6 visits remain, 9 h. The computation is simple, only your number is hard to know.`,
        `**Measure it at home.** For a month, after each visit on the spot, write one line. How many end with “that, I had not seen”? Find out what “that” meant. A noise, a step, a facing window. It is the view or the word that is missing. And the people who come all the same already know what they want to check.`,
      ] },
      { heading: 'The figures that help, and those that mislead', body: [
        `“Our tour has been seen four thousand times.” By whom, and what did they ask for next?`,
      ], list: [
        `**Questions asked from a room.** Which one gets the most? A word is missing there.`,
        `**The point where people stop and leave.** Thirty people leave the tour on the landing. Go there, on your phone.`,
        `**The rooms that nobody opens.** Perhaps a link that is too small.`,
        `**Visits on the spot that end at the door.** The number should go down. Otherwise, the tour is not saying everything.`,
        `**The time before the first picture,** measured on a modest phone, with a weak network.`,
        `**Views more than a year old.** A list to look at, every quarter.`,
      ], after: [
        `And what misleads. Time spent, alone, says nothing: eight minutes may mean “fascinated” or “lost”. The number of views says that the link went round. **Look at what people did next.**`,
      ] },
      { heading: 'A tour that shows a vanished place', body: [
        `The hotel redid its rooms in the spring. The tour still shows the green curtains. A family arrives, looks at the room, looks at their phone. It is better than before. They feel misled all the same.`,
      ], list: [
        `**A date on each view,** visible to the visitor. “Photographed in December 2026.”`,
        `**A name.** Who gives notice when a wall is painted, when a machine is moved, when a hall closes? A person, not “the team”.`,
        `**A replacement view by view.** Room 12 is taken again, the links, the texts and the address are kept. If the tool forces you to start all over, nobody will do it.`,
        `**A planned removal.** Sold, let, closed: the tour disappears, with a sentence and another choice. Not a dead link.`,
        `**One complete round a year.** Somebody walks through the place, tour in hand, and ticks.`,
      ], after: [
        `In a museum, the exhibition is taken down, and the tour may stay. Then it changes name: “Exhibition over, tour kept.” It is an archive, and that is fine, if it is written.`,
      ] },
      { heading: 'Whose pictures are they, and can you leave with them?', body: [
        `Two years later, the service closes, or you want another one. You have a link. Where are the pictures?`,
      ], list: [
        `**The originals, with you.** The large pictures, not those that the service reduced. Two copies, in two places.`,
        `**The links, the texts and the points.** Ask to receive them in a readable file. Without them, you are left with a box of glass and no lead.`,
        `**The right of use, in writing** with the person who took the pictures: where, for how long, who may retouch them.`,
        `**The address in your name.** The link printed on the brochure must point to you, then to the service. The day you change, the brochure is still good.`,
        `**The exit test, in the first month.** Export one tour. Open it somewhere else. It works, or it does not.`,
      ], after: [
        `Ask also what happens to the pictures of a home that has been sold: when are they erased, and by whom?`,
      ] },
      { heading: 'A platform where several owners publish', body: [
        `You want to bring together agencies, halls, museums. The idea is clear for the visitor: one single way of moving around everywhere. The risk is clear too. Ten botched tours are enough for people to stop opening the others.`,
      ], list: [
        `**The same rule for all.** No publication without an entrance, without a date, without a text, or with a view that nothing links. The tool checks it, and says what is missing.`,
        `**A person looks before it goes online:** faces, number plates, papers, an erased pillar.`,
        `**A short guide.** One page, “eight points, same height, doors open”, and a model tour.`,
        `**The room that pictures take up.** Count it before opening: how many places, how many views, what size, how long they are kept.`,
        `**Who answers the questions?** The owner, with a displayed delay. Otherwise it is you, without knowing the house.`,
        `**When an owner leaves.** Their tours go with them, and disappear from your side.`,
      ], after: [
        `Start with five owners and a single type of place. The order of the steps is in [create an online platform](${L.plateforme}).`,
      ] },
      { heading: 'The technical words, translated', body: [
        `For the person who looks after IT, and for you if you attend the meeting.`,
      ], list: [
        `**Equirectangular image.** The full turn flattened into a rectangle, twice as wide as it is high, like a map of the world. Advice: keep that one as the original.`,
        `**Cube faces.** The same turn cut into six squares. Advice: easier to cut into tiles, to be chosen by the person who builds.`,
        `**Tiles.** The small squares of a large picture, sent according to where one looks. Advice: test with a slow network.`,
        `**Field of view.** The width of what is seen, in degrees. Advice: too wide, and the room looks larger than it is.`,
        `**Hot spot.** The place one touches, to move on or to read. Advice: a name in full words, for the keyboard.`,
        `**WebGL.** What allows the browser to draw in 3D. Advice: a version in photographs for the devices that cannot follow.`,
        `**WebXR.** The way for a web page to talk to a headset. Advice: check your headset and your browser, not a brochure.`,
        `**Gyroscope.** The sensor that feels the phone turning. Advice: you ask, you do not impose.`,
        `**Point cloud, then mesh.** The scan gives millions of points. They are joined into surfaces, and that becomes a model. Advice: ask how much it weighs on a phone.`,
        `**Lazy loading.** Something is sent only when it is about to be seen. Advice: the first view does not wait.`,
        `**Signed link.** An address that contains a proof and an end date. Advice: for the pictures too.`,
      ] },
      { heading: 'Subscribe, connect or build', body: [
        `Frankly: **for a single place, a hosted service is enough.** A hotel, a hall, three flats a year. Your money is better spent on a good day of shooting.`,
      ], list: [
        `**Subscribe.** To check on the tool: Arabic, an address per view, a text per view, the link with an end date, the export of the originals and the links, how it opens on your oldest phone.`,
        `**Connect.** The service keeps the pictures. You build the page around, the question that leaves from the right room, the availability, the automatic removal of a property that has been sold.`,
        `**Build.** Many homes on the same template. Tours tied to stock and prices. Plans with options, before construction. Private access, person by person. A tour that works without a network, on site. Several owners. It is then [custom software](${L.sm}).`,
      ], after: [
        `Even when building, one does not reinvent the viewer. There are open-source ones, like the one cited above. What belongs to you is the rest: the check of the links, the records, the access, the page, the file.`,
      ] },
      { heading: 'When it is better to build nothing', body: [
        `Six cases in which your time will be better spent elsewhere.`,
      ], list: [
        `**You only have dark, crooked photographs.** Take them again. A tour made of bad pictures is a longer bad experience.`,
        `**The place changes next month.** Wait for the end of the works.`,
        `**Everybody lives ten minutes away.** An open door on Saturday does better.`,
        `**Nobody answers the questions.** The tour will bring more of them.`,
        `**You want to hide something.** 360 is the worst format for that.`,
        `**The reason is “the others have one”.** First ask five customers what they did not understand.`,
      ], after: [
        `In these cases, keep the idea, and draw the plan of the points already. It will not grow old.`,
      ] },
      { heading: 'Eight steps, and what proves that each one is done', body: [
        `No dates here. A proof at each step, that you see with your own eyes.`,
      ], preOrdered: [
        `**One real place, eight points.** Proof: five people who have never been there take the tour, close the phone, and draw the plan from memory. See where they go wrong.`,
        `**The plan of the links.** Proof: the corridor is removed, and the tool refuses to publish and names the lost rooms.`,
        `**The texts and the facts.** Proof: the pictures are hidden, and a person still finds the surface, the floor and the date.`,
        `**The speed.** Proof: on a modest phone, with a slowed-down network, the first small complete view is there before anybody grows impatient.`,
        `**The question.** Proof: asked from bedroom 2, it arrives in the right file, with the name of the room.`,
        `**The access.** Proof: the expired link no longer opens, and neither does the direct address of the picture.`,
        `**The change.** Proof: a colleague replaces a single view, without help, and all the links hold.`,
        `**The exit.** Proof: the originals, the links and the texts are exported, and open somewhere else.`,
      ], after: [
        `The first step is done with an existing service and a day of work. Do it before asking anybody for a quote, ourselves included.`,
      ] },
      { heading: 'One page to send, the same to every company', body: [
        `A single-sided sheet. It will save you from comparing answers to different questions.`,
      ], preOrdered: [
        `**Which place,** among the five, and how many a year.`,
        `**Who looks,** from where, on what device.`,
        `**The question** that the tour must answer. A single one, written as people ask it.`,
        `**The plan of the points and the links** of one place, drawn by hand.`,
        `**The kind:** photographs, film, 360, scan, model from the plans, or a mix.`,
        `**Who takes the pictures,** and with what right of use.`,
        `**Measures:** yes or no, and the sentence that goes with them.`,
        `**The languages.**`,
        `**Public, by link or by account.**`,
        `**With or without a network.**`,
        `**What must be connected:** stock, prices, dates, files, form.`,
        `**Who updates,** and when a tour is removed.`,
        `**What you take away** the day you leave.`,
        `**What you refuse.** “No automatic rotation, no music”, for example.`,
      ], after: [
        `To go further and compare three answers: [the specification of an app or a platform](${L.cahier}).`,
      ] },
      { heading: 'The best companies to create a virtual tour in Algeria', body: [
        `This page ranks nobody. Let us say it clearly: **we have not checked which of these companies have already built a virtual tour.** It is for them to show you. Here are lists with their sources, depending on what you are looking for.`,
      ], list: [
        `**A page that carries the tour and receives requests:** [website creation agencies](${L.sites}).`,
        `**An app, on a phone or without a network:** [app development companies](${L.apps}).`,
        `**Tours connected to your tools, or a platform:** [custom software development](${L.sm}).`,
        `**New developments, sales, files:** [property development software](${L.logimmo}).`,
        `**See how listings are presented already:** [property websites in Algeria](${L.siteimmo}).`,
      ], after: [
        `Shooting is another trade: ask to see one whole place, not ten beautiful pictures. Then put these seven questions to every company, ours included.`,
      ], ordered: [
        `**“Here is the plan of our place. Where do you put the points, and why?”**`,
        `**“Show us a tour that you have made.”** Open it on your phone, without Wi-Fi.`,
        `**“We forget the corridor. What does the tool tell us?”**`,
        `**“Where does the measure come from, and how far wrong can it be?”**`,
        `**“A person who cannot see the screen: what do they receive?”**`,
        `**“We repaint a bedroom. How many things have to be redone?”**`,
        `**“We leave. What do we take with us, and in what format?”**`,
      ] },
      { heading: 'Symloop: bring a plan drawn by hand', body: [
        `Symloop is a software company in Algiers and Sétif, with more than 100 projects delivered. It builds custom software, iOS and Android apps, web platforms, SaaS and AI systems, including private AI, on the client’s servers or in Europe. **It writes the software. The pictures, the plans, the texts and the permissions are your work, or that of people whose trade it is.**`,
        `Four things describe its way of working.`,
      ], list: [
        `**A written scope before starting:** which place, what kind of tour, what checks before publishing, what access, what the export contains.`,
        `**A demo every two weeks.** Come with somebody who has never entered the place.`,
        `**The code and the accounts in the client’s name.** For another rule, about the pictures for example, have it written in the scope.`,
        `**A rating of 5.0 on Clutch,** to be read at the source.`,
      ], after: [
        `Look at [software development](${L.soft}) and [iOS and Android apps](${L.mobile}), then [write to us](${L.contact}) with three things: a plan with your points, five questions that people ask you, and the number of places a year. If a hosted service is enough, take it.`,
      ] },
      { heading: 'Twelve questions about virtual tours', faq: [
        { q: 'Can I create a virtual tour for free, tonight?', a: `Yes, for a small place. A phone that takes panoramas or a borrowed 360 camera, an open-source viewer or a service with a free plan, five well-placed points and a line of text for each. Read the limits of the plan: number of views, advertising, duration, export. The real work is to tidy up, open the doors and link the points in both directions.` },
        { q: 'Which camera do I need?', a: `We recommend no brand. Look at four things: is the full picture twice as wide as it is high, with no gap around the horizon? Does it have enough pixels for your visitors’ screens? Can the original file be taken out? Does it stand on a tripod, at a height that can be measured? Borrow before buying, and test it in your darkest room.` },
        { q: 'How many points for a flat?', a: `As many as there are questions, with one point per passage. Our constructed flat has eight, corridor and entrance included. Draw the links first: a view that nothing links will be seen by nobody. For a large hall, plan one point for each spot where people hesitate to sit. Then remove everything that answers nothing.` },
        { q: 'Phone or headset?', a: `The phone first: that is where the link arrives. The headset is a way to look at the same views, useful in a sales office, at a fair or for training, with somebody alongside. Some people do not tolerate it well. Do not build a project that works only with it, and try your device before deciding.` },
        { q: 'Can a home be toured before it is built?', a: `Yes, with a 3D model drawn from the plans. It must say everywhere that it is a drawing, with the date of the plans, what is included and what is an option. Never a view from the window that is not the real one. When the plan changes, the tour changes the same day, or it is taken down.` },
        { q: 'How do I put a virtual tour on a website?', a: `The service provides a piece of code to paste, which opens a frame in your page. Load that frame when people get near it, and give it a title. Above all, write around it: the address, the rooms, the surfaces, the date of the pictures, the form. Also plan a button to open the tour full screen, since a small frame is hard to handle with a thumb.` },
        { q: 'Does a virtual tour help on Google?', a: `Nobody can promise a position. A tour in a frame does not replace text. What depends on you: one page per place, a clear title, the facts in writing, a description per room, photographs with their text, a fast page. A 360 view published on a map service also helps people recognise the place before they come.` },
        { q: 'Can you measure in a virtual tour?', a: `Yes, as an indication. In 360, everything depends on the height that was written down: in our example, 150 cm typed instead of 155 makes 217.7 cm out of 225. Write the height, check one door in each room, and display “to be checked on the spot”. To buy a kitchen or cut into a wall, call a professional with their instruments.` },
        { q: 'Can the tour work without a connection?', a: `Yes, if the views were kept on the device beforehand. An ordinary website does not do that by itself: it takes an app, or a site prepared for it. That is where a virtual tour app earns its place: a basement, a building site, a stand. Display the weight before downloading, keep a single place at a time, and show the date of the copy.` },
        { q: 'How do you make a museum virtual tour?', a: `Start with one room and a path of ten works. For each: three sentences, a short voice with its text, a picture that can be enlarged. Write the description for the person who listens, then link the rooms without forgetting the passages. First ask for the permissions on the works and the pictures. An exhibition that is over stays online with a clear notice.` },
        { q: 'Who owns the pictures?', a: `That is decided in writing, before the shoot, with the person who photographs and the service that hosts: who keeps the originals, where they may be used, who may retouch them, what you take away when you leave. Keep the large pictures with you, in two copies. For a question of rights, see a professional: this page does not settle it.` },
        { q: 'What does the budget depend on?', a: `On the number of places and points, the kind of tour, who takes or draws the pictures, the languages, the texts and the voices, the measures, private access, work without a network, and what must be connected. Updating counts too. Nobody can answer seriously without a written scope: ask for it, with a single place as the first step.` },
      ] },
    ],
    pullQuotes: [
      { after: 3, text: 'The corridor carries half of the flat.' },
      { after: 14, text: 'Remove the dust. Never the pillar.' },
      { after: 19, text: 'A tour spares the trips that would have ended at the door.' },
    ],
    cta: { eyebrow: 'One place, eight points', title: 'What is behind the person taking the photograph?', body: 'Draw the plan, put the points, trace the links. Send us the sheet with five questions that people ask you. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. Written scope before starting, a demo every two weeks, code and accounts in your name.' },
    related: { label: 'Read next', items: [
      { href: L.ra, kind: 'At home', name: 'Augmented reality: does it fit in my home?' },
      { href: L.promoteur, kind: 'Off plan', name: 'Selling off plan to the diaspora' },
      { href: L.voyage, kind: 'Travel', name: 'Create a travel website' },
      { href: L.salle, kind: 'Weddings', name: 'Wedding hall: dates and booking' },
      { href: L.lente, kind: 'Speed', name: 'An app that is fast on a weak network' },
      { href: L.plateforme, kind: 'Platform', name: 'Create an online platform' },
    ] },
  },
  ar: {
    kind: 'مرقون عقاريون ووكالات وفنادق وقاعات ومتاحف ومصانع ومنصات · الجزائر · 2027',
    title: 'إنشاء جولة افتراضية في الجزائر (2027): جولة 360 للعقارات والفنادق والمتاحف، وتطبيق وبرنامج',
    dek: 'الصورة تختار بدلاً منك. والجولة تدعك تدير رأسك. إليك كيف تحضّر النقاط والوصلات والقياسات والصفحة التي تحيط بها. وكيف تستغني عن المطوّر إن كانت خمس نقاط تكفي.',
    publishedAt: 'ديسمبر 2026', readTime: '31 دقيقة قراءة', author: 'Symloop', about: ['إنشاء جولة افتراضية', 'جولة افتراضية 360', 'جولة افتراضية للعقارات', 'تطبيق جولة افتراضية', 'برنامج جولة افتراضية', 'جولة افتراضية لمتحف', 'جولة افتراضية لفندق', 'جولة افتراضية في الجزائر', 'جولة قبل البناء', 'نقاط المعلومات'],
    intro: [
      `**إنشاء جولة افتراضية هو أن تصل المشاهد بعضها ببعض، لا أن تكدّسها.** الصورة تُظهر ما اختاره شخص آخر. والجولة تجيب من يريد أن يرى الباقي: الركن، والسقف، وما وراء الباب.`,
      `تبيع مساكن لأناس يعيشون بعيداً، أو مساكن لم تُبنَ بعد. أو عندك فندق أو قاعة أفراح أو عيادة أو مدرسة أو قاعة رياضة، ويسألك الناس كل مرة: «كيف هو المكان من الداخل؟». أو تدير متحفاً أو موقعاً. أو تريد أن تُري مصنعك لزبون لا يستطيع السفر، أو أن تحضّر العمال الجدد قبل يومهم الأول. أو تفكّر في منصة ينشر فيها عدة ملاك جولاتهم. هذه الصفحة لك.`,
      `**هل تريد أن تزور مكاناً مشهوراً الآن؟** ليست عندنا جولة نقدّمها لك هنا. ابحث عن الموقع الرسمي للمتحف أو المعلم، وانظر هل يقترح جولة على الإنترنت. وهناك أيضاً تكون أوقات الفتح وأسماء القاعات أقرب إلى الصواب.`,
      `**توضيح واحد، لمرة واحدة.** لصورة الشخص، والمشاهد الملتقطة من الجو، وإشهار المساكن، والأماكن المحمية، والبيانات الشخصية قواعدها. اسأل عنها الجهة المختصة أو أحد أهل المهنة. هذه الصفحة لا تلخّص أي قاعدة منها. المشترية والشقة والتجويف والخزانة والأوزان والساعات وكل الأعداد الآتية أمثلة مركّبة. والصفحات المذكورة قُرئت في ديسمبر 2026.`,
    ],
    sections: [
      { heading: 'اثنتا عشرة صورة رائعة، وركن لم يُظهره أحد', body: [
        `المشهد من خيالنا. شخص يعيش بعيداً عن الجزائر ويبحث عن شقة لوالديه. تصله اثنتا عشرة صورة. الضوء جميل، والصالون يبدو واسعاً جداً. فيجيب بسؤال واحد: «وماذا يوجد خلفك؟»`,
        `يرسلون إليه فيلماً مصوّراً بالهاتف. من يصوّر يمشي أسرع من اللازم. ويمر المطبخ في ثانيتين. فيركب الطائرة. وفي المكان تكفيه دقيقة واحدة ليفهم: خزانة أمه لا تدخل الغرفة.`,
        `وبعد ذلك يطلب البائع جولة حقيقية. ننقر، ندور، والنتيجة جيدة. إلا غرفة واحدة. **الحمّام مصوَّر، ولا نقطة تؤدي إليه. لن يراه أحد.**`,
      ], after: [
        `في ورشة الزجاج المعشّق، نرى الألوان أولاً. أما من يركّب اللوحة فينظر إلى شيء آخر: الرصاص، ذلك الشريط الرمادي الذي يمسك القطع معاً. من دونه لا يبقى عندنا إلا علبة زجاج جميل. والجولة تُصنع بالطريقة نفسها. كل مشهد قطعة. والوصلة بين مشهدين هي الرصاص.`,
        `ومن هنا أفكار هذه الصفحة الثلاث. الجولة مجموعة وصلات قبل أن تكون مجموعة صور. وهي تجيب عن أسئلة. **وإن لم يحدّثها أحد، فهي تُظهر مكاناً لم يعد موجوداً.**`,
      ] },
      { heading: 'هذا المساء، من غير مطوّر: خمس نقاط في مكانها', body: [
        `عندك مسكن واحد، أو قاعة صغيرة، أو بيت ضيافة؟ لا تنتظر أحداً. يلزمك هاتف يلتقط صوراً بانورامية، أو كاميرا 360 تستعيرها ليوم واحد، وعارض حر أو خدمة مستضافة تعرض هذا النوع من الصور. وإن كانت للخدمة صيغة مجانية، فاقرأ حدودها، وما الذي تعرضه بجانب مكانك.`,
      ], list: [
        `**رتّب المكان، وافتح الأبواب، وأشعل الأضواء.** نصف ساعة من الترتيب تغيّر الصورة أكثر من جهاز أفضل.`,
        `**اختر خمس نقاط.** المدخل، والغرفة الرئيسية، والممر، والمطبخ أو الاستقبال، والمكان الذي يسألك عنه الناس كل مرة.`,
        `**حافظ على الارتفاع نفسه في كل مكان،** وسجّله على ورقة.`,
        `**صِل النقاط في الاتجاهين.** يجب أن نستطيع الرجوع.`,
        `**اكتب سطراً لكل نقطة.** «المطبخ، النافذة نحو الشمال، وباب يؤدي إلى مكان نشر الغسيل».`,
      ], after: [
        `الصورة البانورامية بالهاتف لا تُظهر إلا شريطاً: لا الأرض ولا السقف. وقد يكفي هذا للبداية إن قلته بوضوح. أرسل الرابط إلى شخص لا يعرف المكان، واطلب منه أن يرسم المخطط. **إن كان الرسم متماسكاً، فجولتك جيدة.**`,
        `وبقية الصفحة لليوم الذي لا تكفي فيه خمس نقاط: عشرون مسكناً، وعمارة ما زالت على الورق، ودخول محدود، وقياسات، وعدة لغات.`,
      ] },
      { heading: 'خمسة أماكن تحتاج إلى خمس جولات مختلفة', body: [
        `نقول «جولة افتراضية» عن كل شيء. فلننظر بدلاً من ذلك إلى من يأتي، وماذا يريد أن يعرف، وما الذي يُفشل كل شيء.`,
      ], preOrdered: [
        `**مسكن للبيع أو للكراء.** يأتي مشترٍ أو أحد الوالدين أو مستأجر يعيش بعيداً. سؤاله: «هل يتسع هذا المكان لأثاثنا وحياتنا؟» والفشل: غرفة غائبة من غير كلمة تشرح السبب. فيتخيّل الناس الأسوأ.`,
        `**مسكن لم يُبنَ بعد.** يأتي شخص يلتزم اعتماداً على مخطط. سؤاله: «ما الذي سيكون هكذا فعلاً؟» والفشل: صورة كاملة الجمال لا تقول إنها رسم.`,
        `**فندق أو قاعة أفراح أو عيادة أو مدرسة أو قاعة رياضة.** يأتي شخص متردّد بين ثلاثة عناوين، أو يخاف من الذهاب. سؤاله: «كيف سيكون الأمر لنا في ذلك اليوم؟» والفشل: قاعة فارغة بلا طاولات وبلا عدد مقاعد.`,
        `**متحف أو موقع أو مكان ذاكرة.** يأتي قسم مدرسي، أو شخص فضولي، أو من لا يستطيع التنقّل. سؤاله: «إلى ماذا أنظر؟» والفشل: قاعات جميلة بلا شرح، أو نص كتالوج لا يُقرأ على هاتف.`,
        `**مصنع أو مشغل أو ورشة بناء.** يأتي زبون من الخارج، أو مدقّق، أو عامل جديد. سؤاله: «كيف تعملون، وأين أقف أنا؟» والفشل: جولة عمومية نقرأ فيها لوحة إنتاج أو اسم زبون.`,
      ], after: [
        `**اختر مكاناً واحداً وسؤالاً واحداً.** وبقية الأداة تأتي من هذا الاختيار: عدد النقاط، والنصوص، وحقوق الدخول.`,
        `وهذا ما لن تجده هنا. وضع أريكة في صالونك بكاميرا الهاتف هو [الواقع المعزّز](${L.ra}). واختيار مواصفات منتج هو [أداة التخصيص](${L.config}). وبيع مشروع جديد ومتابعته هو [برنامج المرقي العقاري](${L.promoteur}).`,
      ] },
      { heading: 'ارسم الوصلات قبل أن تلتقط أول صورة', body: [
        `خذ ورقة. ارسم المكان. ضع نقطة في كل غرفة، ثم ارسم خطاً بين نقطتين حين نرى إحداهما من الأخرى. يأخذ هذا عشر دقائق، ويغنيك عن العودة بكل العتاد.`,
        `في شقة مثالنا ثماني نقاط. المدخل موجود دائماً، فهو البداية. والوصلات الممكنة تتبع الأبواب: المدخل والصالون، والمدخل والرواق، والصالون والشرفة، والرواق والمطبخ، والرواق وكل غرفة، والغرفة 2 والحمّام. **أضف مشهداً أو احذفه، وانظر إلى ما يستطيع الزائر أن يصل إليه.**`,
      ], visual: 'plan', after: [
        `في البداية، المشاهد المصوّرة 4، ويصل الزائر إلى 3 منها فقط. المطبخ رائع، وهو ينتظر جانباً. صوّر كل شيء ما عدا الرواق: 7 مشاهد مصوّرة، ونصل إلى 3، ويضيع 4، هي المطبخ والغرفتان والحمّام. أضف الرواق، فتتماسك المشاهد كلها وعددها 8.`,
        `لا أحد يرغب في تصوير رواق. إنه ضيّق، ومظلم قليلاً، ولا يجعل أحداً يحلم. **ومع ذلك فهو يحمل نصف الشقة.** وفي الفندق يكون هو بهو الطابق. وفي المصنع، الممر بين ورشتين. وفي المتحف، القاعة الصغيرة التي تؤدي إلى القاعتين الكبيرتين.`,
        `وبرنامج الجولة الافتراضية الجيد يقوم بهذا الفحص وحده. قبل النشر، ينطلق من المدخل، ويتبع الوصلات، ويقول: «الحمّام غير موصول بشيء».`,
      ] },
      { heading: 'أين نضع الكاميرا، وكم مرة', body: [
        `لا يوجد عدد مثالي للنقاط. توجد أسئلة، وأماكن نرى منها الجواب.`,
      ], list: [
        `**حيث نقف في الحياة العادية.** أمام المغسلة، وعند طرف السرير، وعلى الطاولة البعيدة. لا في ركن ملاصق للجدار كي تبدو الغرفة أوسع.`,
        `**نقطة لكل قرار.** تحتاج القاعة الكبيرة إلى ثلاث نقاط إن تردّد الناس بين ثلاث طاولات. وخزانة الجدار لا تحتاج إلى نقطة، وتكفيها صورة.`,
        `**لكل نقطة مخرجان على الأقل،** إلا في نهاية المسار. الزائر الذي يعود على خطاه أربع مرات ينصرف.`,
        `**خطوات قصيرة.** إن كان المشهد التالي وراء جدار، ضاع إحساسنا بالمكان. أضف نقطة على العتبة.`,
        `**اتجاه محفوظ.** نمشي نحو المطبخ فنصل ووجهنا إلى المطبخ، لا إلى الجدار الذي تركناه.`,
        `**الركن الأقل جمالاً.** العدّاد، والعمود في الوسط، والجدار المقابل للنافذة. سيراه الزائر يوماً. فليكن قبل السفر.`,
      ], after: [
        `واحذف النقاط من غير ندم. المشهد الذي لا يجيب عن أي سؤال يبطئ كل المشاهد الأخرى.`,
      ] },
      { heading: 'يوم التصوير', body: [
        `كل جولة افتراضية 360 ترى كل شيء. ترى أيضاً سلة المهملات، والعلبة تحت الطاولة، ومن يمسك الجهاز.`,
      ], list: [
        `**الارتفاع نفسه في كل مكان،** نقيسه بالشريط من الأرض إلى العدسة، ثم نكتبه. ستحتاج إليه بعد قليل.`,
        `**ضوء في الساعة نفسها.** النوافذ مفتوحة والمصابيح مشتعلة في كل مكان. الانتقال من الشمس القوية إلى العتمة يشعرك بأنك غيّرت البيت.`,
        `**الأبواب الداخلية مفتوحة.** الباب المغلق سؤال إضافي.`,
        `**المرايا والزجاج والشاشات المطفأة.** دُر ببطء وابحث عن انعكاسك. في الحمّام، هذا أول فخ.`,
        `**لا أحد في الصورة، ولا لوحة ترقيم سيارة.** أخبر الناس، وانتظر، وأعد التصوير. وإن وجب أن يظهر شخص، فاطلب موافقته.`,
        `**الأوراق وصور العائلة بعيدة عن الأنظار.** وصفة طبية على الثلاجة، وشهادة على الجدار، وعنوان على ظرف: كل ذلك يُقرأ مكبّراً.`,
        `**المكان كما هو.** نرتّب وننظّف. ولا نخفي الشق وراء نبتة.`,
        `**اسم ملف يقول كل شيء.** «B12_cuisine_2026-12-14_155cm». بعد سنة ستشكر من كتبه.`,
      ], after: [
        `افحص الصور قبل أن تطوي الحامل. كبّر الأرض والنوافذ والأركان. العودة تكلّف يوماً، والنظر يكلّف خمس دقائق.`,
        `وفي المصنع، المسؤول عن الموقع هو من يقرّر أين نذهب، ومتى، وما الذي يجوز إظهاره. اسأله قبل ذلك، وكتابةً.`,
      ] },
      { heading: 'صور أم فيلم أم 360 أم مسح أم نموذج: أي نوع نختار؟', body: [
        `خمسة أنواع من الجولات تُباع بالاسم نفسه. طرحنا عليها سبعة أسئلة من أسئلة الزوار، بقاعدة صارمة: إن كان الجواب الصادق «حسب الحالة»، حسبناه لا. **غيّر النوع، وانظر أي ألواح تدع الضوء يمر.**`,
      ], visual: 'sorte', after: [
        `لا يجيب أي نوع بنعم عن الأسئلة السبعة. وإن جمعنا نوعين، فزوج واحد فقط يغطيها كلها: الصور المؤرّخة والنموذج المرسوم من المخططات. أحدهما يُظهر الموجود، والآخر ما سيكون. فاكتب دائماً أيهما ينظر إليه الزائر.`,
        `**انطلق من سؤال الزائر، ثم امزج.** فيلم قصير للأجواء، ومشاهد 360 لمعرفة الاتجاه، وثلاث صور للتفاصيل. وهذا سبب كل جواب.`,
      ], ordered: [
        `**صور مرتّبة: 2 نعم.** تُظهر المكان كما هو، وتُفتح بسرعة حتى على هاتف متواضع. لكن الترتيب ترتيبك أنت، ولا أحد يستطيع أن يلتفت.`,
        `**فيلم: 1 نعم.** يُظهر المكان الحقيقي بإيقاع شخص آخر. هل يُفتح بسرعة؟ حسب وزنه وحسب الاتصال، فالجواب لا.`,
        `**مشاهد 360 موصولة: 3 نعم.** ندير رأسنا، ونذهب حيث نريد، ونرى المكان الحقيقي. قراءة الطول تتوقف على ارتفاع مسجّل بدقة. والفتح السريع يتوقف على تحضير الصور. إذن لا مرتين، وكلتاهما قابلة للتحسين.`,
        `**نموذج 3D ممسوح: 4 نعم.** يسجّل الجهاز المسافات مع الصورة، فنستطيع قراءة طول على سبيل التقريب. والمواد هي مواد يوم المسح. أما السرعة فحسب الحجم، فالجواب لا.`,
        `**نموذج 3D من المخططات: 5 نعم.** يوجد قبل البناء، ويتغيّر فيه البلاط بلمسة إن حُضّرت الاختيارات. لا يُظهر المكان كما هو، وأطواله أطوال المخطط. سريع؟ حسب النموذج.`,
      ] },
      { heading: 'هل تدخل الخزانة؟', body: [
        `هذا هو السؤال الذي جعل شخصاً يركب الطائرة. توجد برامج تقترح القياس داخل الصورة. وهذا مفيد، بشرط ننسى أن نذكره.`,
        `الصورة 360 لا تعرف إلا الزوايا. انظر إلى نقطة على الأرض: تخفض عينيك بزاوية معيّنة. ولتحويلها إلى مسافة، يحتاج البرنامج إلى رقم واحد هو ارتفاع الكاميرا. المسافة هي الارتفاع مقسوماً على ظل هذه الزاوية. فكل طول نقرؤه على الأرض يكبر أو يصغر مع الارتفاع الذي كتبناه.`,
        `في المثال، كانت الكاميرا على ارتفاع 155 سم فعلاً. عرض التجويف 225 سم، وعرض الخزانة 220 سم. إنها تدخل في الحقيقة. **حرّك الارتفاع المكتوب، واقرأ ما يستنتجه البرنامج.**`,
      ], visual: 'verre', after: [
        `كتب أحدهم 150 سم بدلاً من 155. فقرأ البرنامج 217.7 سم، أي بنقص 7.3 سم، وأعلن أن الخزانة لا تدخل. يقول إن الناقص 2.3 سم. فتتراجع المشترية بلا سبب. وعند 140 سم يقرأ 203.2 سم.`,
        `والخطأ المعاكس أخبث. خذ خزانة عرضها 230 سم وارتفاعاً مكتوباً 160 سم: يقرأ البرنامج 232.3 سم ويقول نعم. وفي يوم التسليم يكون الناقص 5 سم.`,
        `**تكفي ثلاث حركات.** قِس الارتفاع واكتبه مع الصورة. وفي كل غرفة، راجع طولاً تعرفه، مثل عرض باب. واعرض القياس على أنه تقريبي، مع هذه الجملة: «يُراجَع في المكان قبل شراء أي أثاث». أما الرفع الدقيق فعمل أهل المهنة.`,
      ] },
      { heading: 'نقطة المعلومات يجب أن تُعلِم', body: [
        `نعرف كلنا تلك الدوائر الصغيرة التي تومض. ننقر، فتقول فقاعة: «مطبخ عصري ودافئ». شكراً. كنا نرى ذلك.`,
      ], list: [
        `**كلمة عمّا لا يُرى.** «هذا الجدار حامل». «الماء الساخن يأتي من هنا». «النافذة نحو الشمال».`,
        `**جواب عن سؤال طُرح من قبل.** خذ الأسئلة العشرة التي تسمعها في الهاتف. لكل منها مكان. ضعه هناك.`,
        `**لا قائمة أسعار.** السعر المكتوب داخل صورة يشيخ في صمت. ضع رابطاً إلى الصفحة التي تحدّثه.`,
        `**وثيقة في مكانها.** المخطط في المدخل، وبطاقة الآلة بجانب الآلة.`,
        `**صوت قصير.** في متحف، صوت من أربعين ثانية أمام العمل الفني، والنص مكتوب تحته. ولا صوت يبدأ وحده أبداً.`,
        `**«هل عندك سؤال عن هذه الغرفة؟»** الاستمارة تعرف مسبقاً عن أي غرفة نتكلم. فلا يحتاج الشخص إلى أن يشرح أين هو.`,
        `**عدد ينفع.** «180 شخصاً جالساً، 12 طاولة»، وصورة القاعة مرتّبة هكذا.`,
      ], after: [
        `وفي المتحف يتغيّر النص. نقرؤه واقفين، على شاشة بحجم الكف. ثلاث جمل، ثم «اقرأ المزيد» لمن يريد. أما البطاقات الكاملة والوثائق القديمة فمكانها [مكتبة رقمية](${L.biblio}).`,
        `وفي النهاية عُدّ النقاط. إن حذفت واحدة ولم يلاحظ أحد، فهي لم تكن تُعلِم.`,
      ] },
      { heading: 'رابط يفتح على المطبخ', body: [
        `تكتب زبونة: «ذكرتم نافذة في المطبخ؟» فنعيد إليها رابط الجولة. تصل إلى الباب، وتعبر ثلاث غرف، وتضيع، وتترك.`,
        `يجب أن يكون لكل مشهد عنوانه الخاص. هذا الرابط يفتح المطبخ، ووجهنا إلى النافذة، بالتكبير المناسب. نلصقه في رسالة، أو في عرض سعر، أو في بريد، أو على رمز QR في الاستقبال.`,
      ], list: [
        `**زر «أرسل هذا المشهد».** ينسخ ما ننظر إليه، لا الصفحة الرئيسية.`,
        `**زر الرجوع في الهاتف.** يعيدنا إلى الغرفة السابقة، لا إلى خارج الموقع.`,
        `**باب لكل زائر.** من الإعلان ندخل من الصالون. ومن صفحة الأعراس، من القاعة المرتّبة. ومن التكوين، من غرفة تبديل الملابس.`,
        `**عنوان يدوم.** إن أُعيد تصوير مشهد، أظهر العنوان القديم الصورة الجديدة، لا رسالة خطأ.`,
      ], after: [
        `جرّب هذا على الهاتف مع أحد الأقارب: «هل ترى المدفأة؟» إن وصلتما معاً أمام المدفأة نفسها، فقد نجح الأمر.`,
      ] },
      { heading: 'واضحة أم سريعة: وزن صورة تدور حول المكان', body: [
        `عرض الصورة 360 ضعف ارتفاعها دائماً. وتطلب Google هذه النسبة، 2 إلى 1، و[3,840 في 1,920 بكسل على الأقل، من غير فراغ عند الأفق، للنشر على خرائطها](${L.sphere}).`,
        `يبدو هذا ضخماً. لكن الزائر لا يرى إلا جزءاً منه. في مثالنا تغطي نافذته 75 درجة من 360، وعرض شاشته 1,080 بكسل. وللوزن نفترض 2 بت لكل بكسل: هذا افتراض، وصورك ستعطي رقماً آخر. **غيّر العرض، وانظر إلى الشريطين.**`,
      ], visual: 'finesse', after: [
        `مع 4,096 بكسل، يبقى في النافذة 853، أي 0.79 لكل بكسل من الشاشة: الصورة باهتة التفاصيل. ومع 8,192 نجد 1,707 بكسل، أي 1.58 لكل 1: الصورة واضحة. ومع 12,288 نجد 2.37 لكل 1، ولا ينفع هذا إلا حين نكبّر لقراءة ملصق. لكن مشهد 8,192 يزن 8.4 ميغابايت، وإن أُرسل كتلة واحدة بسرعة 4 ميغابت في الثانية أخذ 16.8 ثانية. ومشهد 12,288 يأخذ 37.7 ثانية.`,
        `**الحل في الترتيب.** أولاً مشهد صغير وكامل عرضه 2,048 بكسل: 0.5 ميغابايت، وثانية واحدة. هو غير واضح، لكن الزائر صار داخل الغرفة. ثم المربعات التي ينظر إليها فقط. يصف توثيق عارض حر هذا التقطيع: [تقليل الانتظار والاستهلاك بتقسيم الصور الكبيرة إلى مربعات صغيرة كثيرة](${L.tuiles}). وبينما ننظر إلى الصالون، يُحضَّر المشهد الصغير الأول للرواق.`,
        `وتبقى الذاكرة. حين تُفتح الصورة لا تبقى مضغوطة. وبحساب 4 بايت لكل بكسل، تأخذ صورة 8,192 من الذاكرة 134 ميغابايت، وصورة 12,288 تأخذ 302. وينبّه توثيق Mozilla إلى أن [الحاسوب قد يقبل صوراً بعرض 16k، وأن جهازاً أبسط قد لا يقبلها، فلا يعمل فيه المحتوى نفسه](${L.webgl}). وينصح بمراعاة هذه الحدود، ويذكر 4,096 حجماً مقبولاً في كل مكان تقريباً. ومن هنا المربعات مرة أخرى. وبقية الموضوع في [تطبيق سريع على شبكة ضعيفة](${L.lente}).`,
      ] },
      { heading: 'الإبهام أولاً، والنظارة لاحقاً', body: [
        `سيصل الرابط في تطبيق مراسلة، وسيُفتح في الحافلة. هناك يجب أن تعمل الجولة.`,
      ], list: [
        `**نمرّر الإصبع ونلمس.** الأسهم كبيرة بما يكفي للإبهام، وبعيدة عن الحافة.`,
        `**تدوير الهاتف للنظر حولنا** فكرة جميلة، إن طلبها الشخص. وفي بعض المتصفحات يكون الإذن إلزامياً، و[يجب أن ينطلق من حركة، مثل الضغط على زر](${L.capteur}). وفي الحافلة لا يريد أحد أن يدور حول نفسه.`,
        `**الشاشة واقفة.** نرى عرضاً أقل. فيجب أن تقع النظرة الأولى على الأهم.`,
        `**اسم الغرفة حاضر دائماً.** ومعه مخطط صغير يُفتح بإصبع.`,
        `**زر طرح السؤال.** ظاهر، من غير أن يغطي الصورة.`,
        `**نسخة من غير 3D.** إن عجز الجهاز، عرضنا الصور بالترتيب مع نصوصها. لا شاشة سوداء.`,
      ], after: [
        `والنظارة؟ هي طريقة للنظر، وليست المشروع. قد تنفع في مكتب مبيعات أو معرض أو تكوين، مع شخص بجانب المستعمل. هيّئ المشاهد نفسها لتُفتح فيها. ولا تبدأ من هناك.`,
      ] },
      { heading: 'لمن يصيبه الدوار، ولمن لا يرى، ولمن لا فأرة عنده', body: [
        `الصورة التي تدور وحدها عند الفتح تعجب الحاضرين في الاجتماع. ويصيب بعض الزوار منها الغثيان.`,
      ], list: [
        `**لا دوران تلقائي.** وإن تمسّكت به، فليكن إيقافه ممكناً. قاعدة W3C تخص [ما يتحرك وحده أكثر من خمس ثوانٍ بجانب محتوى آخر: يجب أن نستطيع إيقافه مؤقتاً أو نهائياً أو إخفاءه](${L.pause}).`,
        `**احترام إعداد «تقليل الحركة».** ننتقل من غرفة إلى أخرى بتلاشٍ قصير، لا بطيران عبر الجدار.`,
        `**قائمة بالغرف،** نصاً وروابط. تخدم لوحة المفاتيح وقارئ الشاشة ومن هو مستعجل.`,
        `**نص لكل مشهد.** تقترح W3C للصورة الغنية [جزأين: قصير يقول ما هي، وطويل يعطي المعلومة](${L.complexe}). «المطبخ». ثم: «3 م في 2.80 م، المغسلة تحت النافذة، وعلى اليسار باب نحو مكان نشر الغسيل، وعتبة ارتفاعها 2 سم».`,
        `**مفاتيح تعمل.** الأسهم للدوران، وEnter للتقدم، وEsc للإغلاق.`,
        `**كلمات بسيطة على الأزرار.** «نحو الرواق»، لا سهم مرسوم بلا اسم.`,
      ], after: [
        `ولهذا النص خدمة أخرى. **هو أول ما نقرؤه حين لا تُفتح الصورة،** والشيء الوحيد الذي تقرؤه الآلات.`,
      ] },
      { heading: 'قبل البناء، قل إنه رسم', body: [
        `الجولة الافتراضية للعقارات الجديدة لا تُظهر مكاناً: إنها تُظهر نيّة. وهذا صادق، بشرط أن يُكتب.`,
      ], list: [
        `**سطر على كل مشهد:** «صورة مرسومة من مخططات 3 نوفمبر 2026». التاريخ مهم بقدر كلمة «مرسومة».`,
        `**ما هو مشمول وما هو اختياري.** المطبخ المجهّز، والأرضية الخشبية، والمصابيح. دائرة «اختياري» خير من نجمة في أسفل الصفحة.`,
        `**لا منظر من النافذة غير المنظر الصحيح.** لا بحر إن كان هناك موقف سيارات. وعند الحاجة، سماء محايدة وعبارة «المنظر الحقيقي غير معروض».`,
        `**أثاث بحجمه الحقيقي.** سرير أضيق بعشرين سنتيمتراً يوسّع الغرفة. ويلاحظ الناس ذلك يوم تسليم المفاتيح.`,
        `**يتغيّر المخطط فتتغيّر الجولة.** وإلا فاسحبها في ذلك اليوم.`,
        `**ورشة البناء بجانبها.** صورة كل شهر من المكان نفسه تهدّئ القلق أكثر من رسم كامل الجمال.`,
      ], after: [
        `وما رآه المشتري، وفي أي تاريخ، يُحفظ في ملفه. فضاء المشتري ومتابعة الورشة في [البيع على المخطط للجالية](${L.promoteur}). أما ما يجب أن يقوله إشهار المسكن، فاسأل عنه الجهة المختصة.`,
      ] },
      { heading: 'نمحو الغبار، ولا نمحو العمود أبداً', body: [
        `أداة الذكاء الاصطناعي تمحو حاملاً ثلاثياً أو بقعة أو انعكاساً. وتمحو عموداً أيضاً بالسهولة نفسها. اكتب قاعدتك قبل أول صورة.`,
      ], list: [
        `**مسموح:** قدم الجهاز، وذرّة غبار على العدسة، ولوحة ترقيم أو وجه نطمسه، وإضاءة أضعف من اللازم.`,
        `**ممنوع:** حذف عمود أو شق أو عدّاد أو برج كهرباء. توسيع غرفة. تغيير ساعة الشمس. إضافة نافذة.`,
        `**يُذكر:** الأثاث المضاف إلى غرفة فارغة. «أثاث مضاف إلى الصورة». وبجانبها المشهد نفسه فارغاً.`,
        `**يُحفظ:** الصورة الأصلية كما خرجت من الجهاز. وعند الشك نقارن.`,
        `**إنسان ينظر.** الآلة تطمس وجهاً على ملصق، وتنسى الوجه المنعكس في الزجاج.`,
      ], after: [
        `والاختبار بسيط. يزور الشخص المكان على الإنترنت، ثم يأتي. **إن قال «لم يكن هكذا»، فالصورة كذبت، أياً كانت الأداة.**`,
      ] },
      { heading: 'الذكاء الاصطناعي يحضّر البطاقة، وأنت توقّع', body: [
        `ثلاثون مسكناً، وثمانية مشاهد لكل منها، وثلاث لغات: المجموع 720 نصاً. هنا يقدّم الذكاء الاصطناعي خدمة حقيقية.`,
      ], list: [
        `**يقترح وصفاً** من الصورة ومن بطاقتك. ويصحّحه شخص يعرف المكان.`,
        `**يترجم.** ويراجع شخص الأسماء والأرقام والاتجاه. كلمة «شمال» بترجمة خاطئة تعني صالوناً بلا شمس.`,
        `**ينبّه إلى المنسي.** «لا نص للغرفة 2. ولا تاريخ على أربعة مشاهد».`,
        `**يجيب عن الأسئلة من البطاقات المعتمدة.** «مساحة المطبخ 8.4 م²، بطاقة 3 نوفمبر». ومعها رابط المشهد.`,
        `**لا يخترع أبداً** مساحة أو سعراً أو اتجاهاً أو تاريخ تسليم. وإن سكتت البطاقة: «لا أعرف، سأحيل السؤال».`,
      ], after: [
        `وقياس غرفة بالنظر إليها ليس عمله أيضاً. كيف نبني مساعداً يذكر مصدره: [المساعد الذي يجيب من وثائقك](${L.chatbot}). وما تبنيه Symloop في هذا المجال على [صفحة الذكاء الاصطناعي](${L.ai}).`,
      ] },
      { heading: 'الصفحة التي تحيط بالنافذة', body: [
        `تنشر الجولة. فتعيش داخل إطار، وسط صفحة شبه فارغة. الزائر يراها جميلة. أما محرك البحث أو مساعد الذكاء الاصطناعي، فلا يجد في إطار مليء بالبكسلات لا العنوان ولا عدد الغرف.`,
        `تشرح Google ذلك في شأن الصور: تعتمد على [النص البديل ومحتوى الصفحة، وتطلب وضع الصور قرب نص يتحدث عنها](${L.images}). والجولة تستحق ذلك على الأقل.`,
      ], list: [
        `**عنوان يقول ماذا وأين.** «شقة من 4 غرف، الطابق 3، سطيف». لا «جولة افتراضية».`,
        `**الوقائع مكتوبة كاملة:** العنوان أو الحي، والمساحات، والطابق، والاتجاه، والسعة، وأوقات الفتح، وتاريخ الصور.`,
        `**قائمة الغرف،** وجملتان لكل غرفة. هو النص الذي كتبناه لمن لا يرى. ينفع مرتين.`,
        `**صفحة لكل مكان ولكل لغة.** انظر [تطبيق بالعربية والفرنسية](${L.bilingue}) في شأن اتجاه القراءة والأرقام.`,
        `**ثلاث صور عادية** بجانبها، مع وصفها.`,
        `**إطار ينتظر.** يُحمَّل حين نقترب منه: هذا هو [التحميل المؤجَّل، وهو متاح للإطارات](${L.cadre}). فتظهر الصفحة فوراً.`,
        `**البطاقة على الخرائط،** إن قبلت الخدمة ذلك. الاسم نفسه والعنوان نفسه والهاتف نفسه.`,
      ], after: [
        `لن تعدك شركة جادة بمرتبة. جرّب هذا: احذف الجولة من الصفحة، واقرأ ما يبقى. **إن ظل المكان مفهوماً، فالصفحة جيدة.**`,
      ] },
      { heading: 'مسكن يعيش فيه أهله، ومصنع: من عنده المفتاح؟', body: [
        `الجولة العمومية باب مفتوح ليلاً. وفي شقة ما زال أهلها فيها، تُظهر القفل والكلب وغرفة الأطفال والحلية على الخزانة.`,
      ], list: [
        `**الأصل رابط شخصي.** يُرسَل إلى شخص واحد وله تاريخ نهاية. «صالح إلى 20 جانفي».`,
        `**نسخة عمومية أقصر:** المدخل والصالون والمنظر. والباقي عند الطلب.`,
        `**رابط نقطعه بحركة.** أُجّر المسكن هذا الصباح، فيُغلق الباب هذا الصباح.`,
        `**وللمصنع حساب.** نعرف من رأى ماذا، ولا يرى كل شخص إلا ورشته.`,
        `**الشاشات واللوحات.** راجع كل مشهد مع المسؤول عن الموقع: المراجع، وأسماء الزبائن، وطرق الصنع. هو الذي يقرّر.`,
        `**الصورة محمية أيضاً، لا الصفحة وحدها.** إن فُتح عنوان الملف من غير تحقق، فالقفل بلا فائدة.`,
      ], after: [
        `اطلب موافقة من يسكن هناك، مع تاريخ السحب. الأدوار وسجل الدخول في [من يرى ماذا ومن يغيّر ماذا](${L.roles}). وللزيارة من غير شبكة، في قبو أو ورشة، يجب حفظ الجولة على الجهاز: هذا هو [التطبيق من غير إنترنت](${L.horsligne}).`,
      ] },
      { heading: 'السؤال ينطلق من الغرفة 2 ويصل إلى المكتب الصحيح', body: [
        `«هل يدخل هنا سرير عرضه 160؟» هذا سؤال من ذهب. يأتي من شخص يرى نفسه نائماً هناك. ثم يسقط في بريد مشترك، من غير أن يقول عن أي شقة يتكلم.`,
      ], list: [
        `**السؤال يحمل مكانه معه.** العقار، والغرفة، والمشهد بعينه، واللغة، ووسيلة للرد.`,
        `**يدخل الملف الصحيح.** [مشروع المرقي](${L.promoteur})، أو [تسيير الكراء](${L.locative})، أو [الكراء لمدة قصيرة](${L.saison})، أو [غرف الفندق](${L.hotel})، أو [القاعة وتواريخها](${L.salle}).`,
        `**التوفّر ينزل إلى الجولة.** مبيع، أو مؤجَّر، أو محجوز في ذلك اليوم: يظهر هذا قبل أن نسأل.`,
        `**والجواب يصعد.** إن سأل ثلاثة أشخاص عن الشيء نفسه، صار نقطة معلومات.`,
        `**إشعار بالاستلام،** مع ساعة الرد البشري.`,
      ], after: [
        `تكفي استمارة بسيطة للبداية، إن كانت تعرف الغرفة: [إنشاء استمارة على الإنترنت](${L.formulaire}). ولمكان نزوره في سفر، مع تواريخ ورحلات: [تصميم موقع سياحي](${L.voyage}).`,
      ] },
      { heading: 'الرحلات التي توفّرها الجولة على الناس', body: [
        `الجولة لا تبيع شقة. إنها تفعل شيئاً آخر. ينظر إليها أحدهم، فيفهم أن الغرفة الثالثة تطل على الشارع، ولا يأخذ موعداً. تظن أنك خسرت شخصاً. لقد ربحت صباحاً.`,
        `في المثال، عدد المهتمين 24 شخصاً، والزيارة في المكان تأخذ من الوكيل ساعة و30 دقيقة مع الطريق. كم منهم سيتخلّى عن الزيارة بعد الجولة الافتراضية؟ **لا نعرف، ولن نعطيك نسبة. أنت من يختار العدد بالمؤشر.**`,
      ], visual: 'essais', after: [
        `إن لم يتخلَّ أحد، فالزيارات 24، ومدتها 36 ساعة، أي 6 أيام من 6 ساعات. وإن تخلّى 8 أشخاص، بقيت 16 زيارة و24 ساعة، أي 4 أيام: تعود 12 ساعة إلى الوكيل. وعند 18، تبقى 6 زيارات و9 ساعات. الحساب سهل، وعددك أنت هو الصعب.`,
        `**قِس ذلك عندك.** طوال شهر، بعد كل زيارة في المكان، اكتب سطراً. كم زيارة تنتهي بعبارة «هذا لم أره من قبل»؟ ابحث عمّا كانت تعنيه كلمة «هذا». ضجيج، أو درجة، أو نافذة الجار. ذلك هو المشهد أو الكلمة الناقصة. ومن يأتون رغم ذلك يعرفون مسبقاً ماذا يريدون أن يتحققوا منه.`,
      ] },
      { heading: 'أرقام تنفع، وأرقام تخدع', body: [
        `«شوهدت جولتنا أربعة آلاف مرة». من شاهدها، وماذا طلب بعدها؟`,
      ], list: [
        `**الأسئلة المطروحة من غرفة.** أي غرفة تتلقى أكثرها؟ هناك كلمة ناقصة.`,
        `**النقطة التي نتوقف عندها ونغادر.** ثلاثون شخصاً يتركون الجولة عند بهو الطابق. اذهب إليه بهاتفك.`,
        `**الغرف التي لا يفتحها أحد.** ربما الرابط صغير جداً.`,
        `**الزيارات التي تنتهي عند الباب.** يجب أن يقل عددها. وإلا فالجولة لا تقول كل شيء.`,
        `**الوقت قبل أول صورة،** مقيساً على هاتف متواضع وشبكة ضعيفة.`,
        `**المشاهد التي مرّ عليها أكثر من عام.** قائمة ننظر إليها كل ثلاثة أشهر.`,
      ], after: [
        `أما ما يخدع، فمدة البقاء وحدها لا تقول شيئاً: ثماني دقائق قد تعني «مهتم» أو «ضائع». وعدد المشاهدات يقول إن الرابط انتشر. **انظر إلى ما فعله الناس بعد ذلك.**`,
      ] },
      { heading: 'جولة تُظهر مكاناً اختفى', body: [
        `جدّد الفندق غرفه في الربيع. وما زالت الجولة تُظهر الستائر الخضراء. تصل عائلة، فتنظر إلى الغرفة، ثم إلى هاتفها. الغرفة أفضل من قبل. ومع ذلك تشعر العائلة بأنها خُدعت.`,
      ], list: [
        `**تاريخ على كل مشهد،** يراه الزائر. «صُوّر في ديسمبر 2026».`,
        `**اسم.** من يخبرنا حين نعيد الطلاء، أو ننقل آلة، أو نغلق قاعة؟ شخص، لا «الفريق».`,
        `**استبدال مشهد بعد مشهد.** نعيد تصوير الغرفة 12 ونحتفظ بالوصلات والنصوص والعنوان. وإن أجبرتنا الأداة على إعادة كل شيء، فلن يفعل ذلك أحد.`,
        `**سحب مقرَّر من قبل.** بيع، أو أُجّر، أو أُغلق: تختفي الجولة، ومعها جملة واقتراح آخر. لا رابط ميت.`,
        `**دورة كاملة كل سنة.** نمشي في المكان والجولة في اليد، ونؤشّر.`,
      ], after: [
        `وفي المتحف يُفكّ المعرض، وقد تبقى الجولة. عندئذ يتغيّر اسمها: «انتهى المعرض، والجولة محفوظة». إنها أرشيف، وهذا حسن جداً إن كان مكتوباً.`,
      ] },
      { heading: 'لمن الصور، وهل نستطيع أن نرحل بها؟', body: [
        `بعد سنتين تتوقف الخدمة، أو تريد أن تغيّرها. عندك رابط. فأين الصور؟`,
      ], list: [
        `**الأصول عندك.** الصور الكبيرة، لا التي صغّرتها الخدمة. نسختان في مكانين.`,
        `**الوصلات والنصوص والنقاط.** اطلب أن تستلمها في ملف مقروء. من دونها تبقى لك علبة زجاج بلا رصاص.`,
        `**حق الاستعمال مكتوب** مع من التقط الصور: أين، وكم من الوقت، ومن يجوز له أن يعدّلها.`,
        `**العنوان باسمك.** الرابط المطبوع على المطوية يجب أن يشير إليك، ثم إلى الخدمة. ويوم تغيّرها تبقى المطوية صالحة.`,
        `**تجربة الخروج في الشهر الأول.** صدّر جولة. وافتحها في مكان آخر. إما أن تعمل وإما ألا تعمل.`,
      ], after: [
        `واسأل أيضاً عن مصير صور مسكن بيع: متى تُمحى، ومن يمحوها؟`,
      ] },
      { heading: 'منصة ينشر فيها عدة ملاك', body: [
        `تريد أن تجمع وكالات وقاعات ومتاحف. الفكرة واضحة للزائر: طريقة واحدة للتنقّل في كل مكان. والخطر واضح أيضاً. تكفي عشر جولات رديئة كي لا يفتح الناس البقية.`,
      ], list: [
        `**قاعدة واحدة للجميع.** لا نشر من غير مدخل، أو من غير تاريخ، أو من غير نص، أو مع مشهد لا يصله شيء. تتحقق الأداة، وتقول ما الناقص.`,
        `**إنسان ينظر قبل النشر:** الوجوه، ولوحات الترقيم، والأوراق، وعمود مُحي.`,
        `**مرافقة قصيرة.** صفحة واحدة، «ثماني نقاط، وارتفاع واحد، وأبواب مفتوحة»، وجولة نموذجية.`,
        `**المساحة التي تأخذها الصور.** احسبها قبل الفتح: كم مكاناً، وكم مشهداً، وبأي حجم، وكم من الوقت نحتفظ بها.`,
        `**من يجيب عن الأسئلة؟** المالك، مع أجل معروض. وإلا فأنت، من غير أن تعرف البيت.`,
        `**رحيل مالك.** ترحل جولاته معه، وتختفي من عندك.`,
      ], after: [
        `ابدأ بخمسة ملاك وبنوع واحد من الأماكن. وترتيب الخطوات في [إنشاء منصة على الإنترنت](${L.plateforme}).`,
      ] },
      { heading: 'الكلمات التقنية مترجمة', body: [
        `لمن يهتم بالمعلوماتية، ولك إن حضرت الاجتماع.`,
      ], list: [
        `**الصورة المتساوية المستطيلات (equirectangular).** الدورة الكاملة مبسوطة في مستطيل عرضه ضعف ارتفاعه، مثل خريطة العالم. نصيحة: احتفظ بها أصلاً.`,
        `**أوجه المكعّب.** الدورة نفسها مقسّمة إلى ستة مربعات. نصيحة: أسهل في التقطيع إلى مربعات صغيرة، ويختارها من يبني.`,
        `**المربعات الصغيرة (tiles).** أجزاء صورة كبيرة، تُرسَل بحسب اتجاه النظر. نصيحة: جرّب بشبكة بطيئة.`,
        `**مجال الرؤية.** عرض ما نراه بالدرجات. نصيحة: إن كان واسعاً جداً، بدت الغرفة أكبر مما هي.`,
        `**النقطة النشطة (hot spot).** المكان الذي نلمسه لنتقدم أو لنقرأ. نصيحة: اسم مكتوب كاملاً، من أجل لوحة المفاتيح.`,
        `**WebGL.** ما يسمح للمتصفح بأن يرسم بالأبعاد الثلاثة. نصيحة: نسخة بالصور للأجهزة التي لا تقدر.`,
        `**WebXR.** الطريقة التي تخاطب بها صفحة ويب نظارة. نصيحة: تحقق من نظارتك ومتصفحك، لا من مطوية.`,
        `**الجيروسكوب.** المستشعر الذي يحس بدوران الهاتف. نصيحة: نطلب ولا نفرض.`,
        `**سحابة نقاط، ثم شبكة سطوح.** يعطي المسح ملايين النقاط. نصلها فتصير سطوحاً، ثم نموذجاً. نصيحة: اسأل عن وزنه على هاتف.`,
        `**التحميل المؤجَّل.** لا نرسل الشيء إلا حين نوشك أن نراه. نصيحة: المشهد الأول لا ينتظر.`,
        `**الرابط الموقَّع.** عنوان يحمل دليلاً وتاريخ نهاية. نصيحة: للصور أيضاً.`,
      ] },
      { heading: 'نشترك أم نربط أم نبني', body: [
        `بصراحة: **لمكان واحد، تكفي خدمة مستضافة.** فندق، أو قاعة، أو ثلاث شقق في السنة. وأفضل ما تنفق عليه مالك هو يوم تصوير جيد.`,
      ], list: [
        `**نشترك.** وما نتحقق منه في الأداة: العربية، وعنوان لكل مشهد، ونص لكل مشهد، والرابط المحدود المدة، وتصدير الأصول والوصلات، والفتح على أقدم هاتف عندك.`,
        `**نربط.** تحتفظ الخدمة بالصور. وتبني أنت الصفحة حولها، والسؤال الذي ينطلق من الغرفة الصحيحة، والتوفّر، والسحب التلقائي لعقار بيع.`,
        `**نبني.** مساكن كثيرة على النموذج نفسه. جولات مربوطة بالمخزون والأسعار. مخططات مع اختيارات قبل البناء. دخول خاص لكل شخص. جولة تعمل في المكان من غير شبكة. عدة ملاك. هذا عندئذ [برنامج على المقاس](${L.sm}).`,
      ], after: [
        `وحتى حين نبني، لا نعيد اختراع العارض. توجد عارضات حرة، منها العارض المذكور أعلاه. وما هو لك هو الباقي: فحص الوصلات، والبطاقات، وحقوق الدخول، والصفحة، والملف.`,
      ] },
      { heading: 'متى يكون الأفضل ألا نبني شيئاً', body: [
        `ست حالات يكون فيها وقتك أنفع في مكان آخر.`,
      ], list: [
        `**ليس عندك إلا صور مظلمة ومائلة.** أعد تصويرها. جولة من صور رديئة تجربة رديئة أطول.`,
        `**المكان يتغيّر الشهر القادم.** انتظر نهاية الأشغال.`,
        `**الجميع يسكن على بعد عشر دقائق.** باب مفتوح يوم السبت أفضل.`,
        `**لا أحد يجيب عن الأسئلة.** ستأتي الجولة بأسئلة أخرى.`,
        `**تريد أن تخفي شيئاً.** صيغة 360 أسوأ صيغة لذلك.`,
        `**السبب هو «عند الآخرين واحدة».** اسأل أولاً خمسة زبائن عمّا لم يفهموه.`,
      ], after: [
        `في هذه الحالات، احتفظ بالفكرة، وارسم مخطط النقاط من الآن. فهو لن يشيخ.`,
      ] },
      { heading: 'ثماني خطوات، وما يثبت أن كلاً منها انتهت', body: [
        `لا مواعيد هنا. دليل في كل خطوة، تراه بعينيك.`,
      ], preOrdered: [
        `**مكان حقيقي واحد وثماني نقاط.** الدليل: خمسة أشخاص لم يذهبوا إليه قط يقومون بالجولة، ويغلقون الهاتف، ويرسمون المخطط من الذاكرة. انظر أين يخطئون.`,
        `**مخطط الوصلات.** الدليل: نحذف الرواق، فترفض الأداة النشر وتسمّي الغرف الضائعة.`,
        `**النصوص والوقائع.** الدليل: نخفي الصور، ومع ذلك يجد الشخص المساحة والطابق والتاريخ.`,
        `**السرعة.** الدليل: على هاتف متواضع وشبكة مبطّأة، يظهر المشهد الصغير الكامل الأول قبل أن ينفد الصبر.`,
        `**السؤال.** الدليل: طُرح من الغرفة 2، فوصل إلى الملف الصحيح ومعه اسم الغرفة.`,
        `**الدخول.** الدليل: الرابط المنتهي لا يُفتح، ولا العنوان المباشر للصورة.`,
        `**التغيير.** الدليل: زميلة تستبدل مشهداً واحداً من غير مساعدة، وتبقى الوصلات كلها.`,
        `**الخروج.** الدليل: الأصول والوصلات والنصوص تُصدَّر وتُفتح في مكان آخر.`,
      ], after: [
        `الخطوة الأولى تتم بخدمة موجودة ويوم عمل. قم بها قبل أن تطلب عرض سعر من أي أحد، ونحن منهم.`,
      ] },
      { heading: 'صفحة واحدة ترسلها، هي نفسها إلى كل الشركات', body: [
        `ورقة على وجه واحد. تجنّبك مقارنة أجوبة عن أسئلة مختلفة.`,
      ], preOrdered: [
        `**أي مكان** من الخمسة، وكم في السنة.`,
        `**من ينظر،** ومن أين، وعلى أي جهاز.`,
        `**السؤال** الذي يجب أن تجيب عنه الجولة. سؤال واحد، كما يطرحه الناس عليك.`,
        `**مخطط النقاط والوصلات** لمكان واحد، مرسوماً باليد.`,
        `**النوع:** صور، أو فيلم، أو 360، أو مسح، أو نموذج من المخططات، أو مزيج.`,
        `**من يلتقط الصور،** وبأي حق استعمال.`,
        `**القياسات:** نعم أو لا، والجملة التي ترافقها.`,
        `**اللغات.**`,
        `**عمومية، أو برابط، أو بحساب.**`,
        `**بشبكة أو من غيرها.**`,
        `**ما يجب ربطه:** المخزون، والأسعار، والتواريخ، والملفات، والاستمارة.`,
        `**من يحدّث،** ومتى تُسحب الجولة.`,
        `**ما تأخذه معك** يوم ترحل.`,
        `**ما ترفضه.** «لا دوران تلقائي ولا موسيقى»، مثلاً.`,
      ], after: [
        `وللمزيد، ولمقارنة ثلاثة أجوبة: [دفتر شروط تطبيق أو منصة](${L.cahier}).`,
      ] },
      { heading: 'أفضل الشركات لإنشاء جولة افتراضية في الجزائر', body: [
        `هذه الصفحة لا ترتّب أحداً. ونقولها بوضوح: **لم نتحقق أيُّ هذه الشركات أنجزت جولة افتراضية من قبل.** عليها هي أن تُريك ذلك. وهذه قوائم مع مصادرها، بحسب ما تبحث عنه.`,
      ], list: [
        `**صفحة تحمل الجولة وتستقبل الطلبات:** [وكالات إنشاء المواقع](${L.sites}).`,
        `**تطبيق على الهاتف أو من غير شبكة:** [شركات تطوير التطبيقات](${L.apps}).`,
        `**جولات مربوطة بأدواتك، أو منصة:** [تطوير البرمجيات على المقاس](${L.sm}).`,
        `**المشروع الجديد والمبيعات والملفات:** [برامج الترقية العقارية](${L.logimmo}).`,
        `**لترى كيف تُعرض الإعلانات اليوم:** [مواقع العقارات في الجزائر](${L.siteimmo}).`,
      ], after: [
        `والتصوير مهنة أخرى: اطلب أن ترى مكاناً كاملاً، لا عشر صور جميلة. ثم اطرح هذه الأسئلة السبعة على كل الشركات، وشركتنا منها.`,
      ], ordered: [
        `**«هذا مخطط مكاننا. أين تضعون النقاط، ولماذا؟»**`,
        `**«أرونا جولة أنجزتموها».** افتحها على هاتفك من غير Wi-Fi.`,
        `**«نسينا الرواق. ماذا تقول لنا الأداة؟»**`,
        `**«من أين يأتي القياس، وكم قد يخطئ؟»**`,
        `**«من لا يرى الشاشة، ماذا يصله؟»**`,
        `**«أعدنا طلاء غرفة. كم شيئاً يجب أن نعيد؟»**`,
        `**«سنرحل. ماذا نأخذ معنا، وبأي صيغة؟»**`,
      ] },
      { heading: 'Symloop: أحضر مخططاً مرسوماً باليد', body: [
        `Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. تبني برمجيات على المقاس، وتطبيقات iOS وAndroid، ومنصات ويب، وSaaS، وأنظمة ذكاء اصطناعي، منها الخاصة على خوادم الزبون أو في أوروبا. **هي تكتب البرنامج. أما الصور والمخططات والنصوص والتراخيص فعملك أنت، أو عمل أهل تلك المهن.**`,
        `أربعة أمور تصف طريقتها في العمل.`,
      ], list: [
        `**نطاق مكتوب قبل البدء:** أي مكان، وأي نوع من الجولات، وأي فحوص قبل النشر، وأي حقوق دخول، وماذا يحتوي التصدير.`,
        `**عرض كل أسبوعين.** تعال مع شخص لم يدخل المكان قط.`,
        `**الكود والحسابات باسم الزبون.** وإن أردت قاعدة أخرى، في شأن الصور مثلاً، فاطلب كتابتها في النطاق.`,
        `**تقييم 5.0 على Clutch،** تقرؤه في مصدره.`,
      ], after: [
        `انظر [تطوير البرمجيات](${L.soft}) و[تطبيقات iOS وAndroid](${L.mobile})، ثم [اكتب إلينا](${L.contact}) بثلاثة أشياء: مخطط عليه نقاطك، وخمسة أسئلة يطرحها الناس عليك، وعدد الأماكن في السنة. وإن كفتك خدمة مستضافة، فخذها.`,
      ] },
      { heading: 'اثنا عشر سؤالاً عن الجولة الافتراضية', faq: [
        { q: 'هل يمكن إنشاء جولة افتراضية مجاناً هذا المساء؟', a: `نعم، لمكان صغير. هاتف يلتقط صوراً بانورامية أو كاميرا 360 مستعارة، وعارض حر أو خدمة لها صيغة مجانية، وخمس نقاط في مكانها، وسطر نص لكل نقطة. اقرأ حدود الصيغة: عدد المشاهد، والإشهار، والمدة، والتصدير. والعمل الحقيقي هو الترتيب، وفتح الأبواب، ووصل النقاط في الاتجاهين.` },
        { q: 'أي كاميرا نحتاج؟', a: `لا نوصي بأي علامة. انظر إلى أربعة أمور: هل عرض الصورة الكاملة ضعف ارتفاعها، من غير فراغ عند الأفق؟ هل فيها بكسلات تكفي شاشات زوارك؟ هل يمكن إخراج الملف الأصلي؟ هل تثبت على حامل، بارتفاع يمكن قياسه؟ استعر قبل أن تشتري، وجرّب في أظلم غرفة عندك.` },
        { q: 'كم نقطة تلزم لشقة؟', a: `بعدد الأسئلة، مع نقطة لكل ممر. في شقتنا المركّبة ثماني نقاط، منها الرواق والمدخل. ارسم الوصلات أولاً: المشهد الذي لا يصله شيء لن يراه أحد. وفي قاعة كبيرة، ضع نقطة لكل مكان يتردّد الناس في الجلوس فيه. ثم احذف كل ما لا يجيب عن شيء.` },
        { q: 'الهاتف أم النظارة؟', a: `الهاتف أولاً: إليه يصل الرابط. والنظارة طريقة للنظر إلى المشاهد نفسها، تنفع في مكتب مبيعات أو معرض أو تكوين، مع شخص بجانب المستعمل. ولا يتحمّلها بعض الناس. لا تبنِ مشروعاً لا يعمل إلا بها، وجرّب جهازك قبل أن تقرّر.` },
        { q: 'هل يمكن زيارة مسكن قبل بنائه؟', a: `نعم، بنموذج 3D مرسوم من المخططات. يجب أن يقول في كل مكان إنه رسم، مع تاريخ المخططات، وما هو مشمول وما هو اختياري. ولا منظر من النافذة غير المنظر الحقيقي. وحين يتغيّر المخطط، تتغيّر الجولة في اليوم نفسه أو تُسحب.` },
        { q: 'كيف نضع جولة افتراضية في موقع؟', a: `تعطيك الخدمة رمزاً تلصقه، فيفتح إطاراً في صفحتك. حمّل هذا الإطار حين يقترب منه الزائر، وأعطه عنواناً. والأهم أن تكتب حوله: العنوان، والغرف، والمساحات، وتاريخ الصور، والاستمارة. وأضف زراً يفتح الجولة على كامل الشاشة، فالإطار الصغير صعب على الإبهام.` },
        { q: 'هل تساعد الجولة الافتراضية على Google؟', a: `لا يستطيع أحد أن يعدك بمرتبة. والجولة داخل إطار لا تعوّض النص. وما يتوقف عليك: صفحة لكل مكان، وعنوان واضح، ووقائع مكتوبة، ووصف لكل غرفة، وصور مع نصوصها، وصفحة سريعة. والمشهد 360 المنشور على خدمة خرائط يساعد الناس أيضاً على التعرف إلى المكان قبل المجيء.` },
        { q: 'هل يمكن القياس داخل جولة افتراضية؟', a: `نعم، على سبيل التقريب. في صيغة 360 يتوقف كل شيء على الارتفاع المسجّل: في مثالنا، كتابة 150 سم بدلاً من 155 تجعل البرنامج يقرأ 217.7 سم بدلاً من 225. اكتب الارتفاع، وراجع باباً في كل غرفة، واعرض «يُراجَع في المكان». ولشراء مطبخ أو قطع جدار، استدعِ أحد أهل المهنة بأدواته.` },
        { q: 'هل تعمل الجولة من غير اتصال؟', a: `نعم، إن حُفظت المشاهد على الجهاز من قبل. والموقع العادي لا يفعل ذلك وحده: يلزم تطبيق، أو موقع مهيّأ لذلك. وهنا ينفع تطبيق جولة افتراضية فعلاً: في قبو أو ورشة بناء أو جناح معرض. اعرض الوزن قبل التنزيل، واحفظ مكاناً واحداً في كل مرة، وأظهر تاريخ النسخة.` },
        { q: 'كيف ننجز جولة افتراضية لمتحف؟', a: `ابدأ بقاعة واحدة ومسار من عشرة أعمال. لكل عمل: ثلاث جمل، وصوت قصير مع نصه، وصورة يمكن تكبيرها. اكتب الوصف لمن يستمع، ثم صِل القاعات من غير أن تنسى الممرات. واطلب أولاً التراخيص الخاصة بالأعمال والصور. والمعرض الذي انتهى يبقى على الإنترنت مع عبارة واضحة.` },
        { q: 'لمن تعود الصور؟', a: `يُقرَّر ذلك كتابةً قبل التصوير، مع المصوّر ومع الخدمة المستضيفة: من يحتفظ بالأصول، وأين يجوز استعمالها، ومن يعدّلها، وماذا تأخذ معك حين ترحل. احتفظ بالصور الكبيرة عندك في نسختين. ولأي مسألة حقوق، راجع أحد أهل المهنة: هذه الصفحة لا تفصل فيها.` },
        { q: 'علامَ تتوقف الميزانية؟', a: `على عدد الأماكن والنقاط، ونوع الجولة، ومن يلتقط الصور أو يرسمها، واللغات، والنصوص والأصوات، والقياسات، والدخول الخاص، والعمل من غير شبكة، وما يجب ربطه. والتحديث يُحسب أيضاً. ولا يستطيع أحد أن يجيب بجدية من غير نطاق مكتوب: اطلبه، ومعه مكان واحد خطوةً أولى.` },
      ] },
    ],
    pullQuotes: [
      { after: 3, text: 'الرواق يحمل نصف الشقة.' },
      { after: 14, text: 'نمحو الغبار. ولا نمحو العمود أبداً.' },
      { after: 19, text: 'الجولة توفّر الرحلات التي كانت ستنتهي عند الباب.' },
    ],
    cta: { eyebrow: 'مكان واحد وثماني نقاط', title: 'ماذا يوجد خلف من يلتقط الصورة؟', body: 'ارسم المخطط، وضع النقاط، وصِل بينها. وأرسل إلينا الورقة مع خمسة أسئلة يطرحها الناس عليك. Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. نطاق مكتوب قبل البدء، وعرض كل أسبوعين، والكود والحسابات باسمك.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.ra, kind: 'في بيتي', name: 'الواقع المعزّز: هل يدخل هذا في بيتي؟' },
      { href: L.promoteur, kind: 'على المخطط', name: 'البيع على المخطط للجالية' },
      { href: L.voyage, kind: 'سفر', name: 'تصميم موقع سياحي' },
      { href: L.salle, kind: 'أفراح', name: 'قاعة الأفراح: التواريخ والحجز' },
      { href: L.lente, kind: 'السرعة', name: 'تطبيق سريع على شبكة ضعيفة' },
      { href: L.plateforme, kind: 'منصة', name: 'إنشاء منصة على الإنترنت' },
    ] },
  },
};

const KEYWORDS = "créer une visite virtuelle, visite virtuelle 360, visite virtuelle immobilier, application visite virtuelle, logiciel visite virtuelle, visite virtuelle musée, visite virtuelle hôtel, visite virtuelle en Algérie, visite virtuelle appartement, create a virtual tour, virtual tour software, 360 virtual tour, real estate virtual tour, virtual tour app, virtual tour Algeria, إنشاء جولة افتراضية, جولة افتراضية 360, جولة افتراضية للعقارات, تطبيق جولة افتراضية, برنامج جولة افتراضية, جولة افتراضية في الجزائر";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}

export async function getStaticProps({ locale }) {
  return { props: { ...(await serverSideTranslations(locale, ['common'])) } };
}
