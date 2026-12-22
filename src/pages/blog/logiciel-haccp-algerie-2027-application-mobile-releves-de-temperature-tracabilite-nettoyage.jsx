import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/logiciel-haccp-algerie-2027-application-mobile-releves-de-temperature-tracabilite-nettoyage.mjs';

const SLUG = 'logiciel-haccp-algerie-2027-application-mobile-releves-de-temperature-tracabilite-nettoyage';
const FIGURES = ['moments', 'garde', 'etiquette', 'trace', 'sites'];
const DATE = '2026-12-22';
const I = (x) => '⁦' + x + '⁩';

const L = {
  mobile: '/services/mobile/',
  soft: '/services/software-engineering/',
  contact: '/contact/',
  clutch: 'https://clutch.co/profile/symloop-technology',
  listResto: '/logiciels-restaurant-algerie/',
  listStock: '/logiciels-gestion-de-stock-algerie/',
  listProd: '/logiciels-gestion-production-algerie/',
  listTopApp: '/top-entreprises-developpement-application-algerie/',
  listMob: '/entreprises-developpement-application-mobile-algerie/',
  listSur: '/developpement-logiciel-sur-mesure-algerie/',
  restaurant: '/blog/logiciel-gestion-restaurant-algerie-2027-fiches-techniques-cout-matiere-par-plat-stock-decompte-a-la-vente-ecart-theorique-reel-salle-cuisine/',
  agro: '/blog/logiciel-agroalimentaire-algerie-2027-tracabilite-des-lots-de-la-matiere-a-la-palette-rappel-rendement-controles-qualite-dlc-erp-production/',
  froid: '/blog/chaine-du-froid-algerie-2027-grossiste-pharma-agroalimentaire-sondes-alertes-preuve-de-livraison/',
  cantine: '/blog/logiciel-cantine-entreprise-algerie-2027-reservation-des-repas-badge-au-comptoir-sans-reseau-commande-au-traiteur-repas-payes-non-servis-facture/',
  boulangerie: '/blog/logiciel-boulangerie-patisserie-algerie-2027-production-du-jour-invendus-ruptures-commandes-de-gateaux-acompte-cout-de-revient-recette/',
  hotel: '/blog/logiciel-de-gestion-hoteliere-algerie-2027-planning-des-chambres-reservations-sans-double-vente-arrivees-departs-menage-cloture-de-nuit/',
  qualite: '/blog/logiciel-gestion-de-la-qualite-algerie-2027-non-conformites-actions-correctives-jamais-closes-le-meme-defaut-revient-documents-audits-internes/',
  lot: '/blog/le-lot-qui-expire-en-premier-est-au-fond-tracabilite-par-lot-application-algerie-2027-reception-fefo-quarantaine-rappel-ce-qu-on-construit/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  photos: '/blog/photos-qui-font-foi-application-algerie-2027-capture-compression-envoi-reprenable-stockage-objet-empreinte-horodatage-acces-signe/',
  imprimer: '/blog/imprimer-factures-tickets-etiquettes-depuis-votre-application-algerie-2027-pdf-bilingue-imprimante-thermique-numerotation/',
  droits: '/blog/roles-droits-journal-d-audit-application-algerie-2027-qui-voit-quoi-qui-modifie-quoi-qui-a-change-ce-prix-acces-par-agence-approbations/',
  iot: '/blog/entreprise-iot-algerie-2027-choisir-un-integrateur-iot-ligne-pilote-coupure-reseau-arrets-par-cause/',
  tableau: '/blog/tableau-de-bord-temps-reel-gerant-algerie-2027-evenements-agregats-fraicheur-une-definition-par-chiffre-alertes-whatsapp/',
  heberger: '/blog/heberger-application-algerie-ou-europe-2027-ou-mettre-serveurs-et-donnees-latence-paiement-sauvegardes-reprise-montage-mixte/',
  sauvegarde: '/blog/si-le-serveur-meurt-demain-algerie-2027-sauvegardes-restauration-testee-perte-maximale-delai-de-reprise-copie-inalterable/',
  publier: '/blog/comment-publier-une-application-algerie-2027-google-play-app-store-compte-au-nom-de-l-entreprise-tests-revue-refus-huit-semaines/',
  notifications: '/blog/notifications-application-algerie-2027-push-sms-whatsapp-boite-in-app-quel-canal-pour-quel-message-pourquoi-elles-n-arrivent-pas-cout-par-envoi/',
  choisir: '/blog/entreprise-developpement-logiciel-algerie-2027-sur-mesure-ou-logiciel-existant-comment-choisir/',
  avec: '/blog/travailler-avec-symloop-ce-que-vous-recevez-perimetre-ecrit-demos-code-a-votre-nom-2027/',
};

const CONTENT = {
  fr: {
    kind: 'Logiciel HACCP · Application mobile · Relevés, réception, nettoyage, étiquettes, trace du lot · Algérie · 2027', title: 'Logiciel HACCP en Algérie (2027) : une application mobile pour les relevés de température, la réception, le plan de nettoyage, les étiquettes et la traçabilité, et comment elle est construite',
    dek: 'Logiciel HACCP en Algérie : ce que fait une application HACCP quand les relevés de la cuisine sont des feuilles dans un classeur accroché près de la chambre froide, remplies en fin de journée, mouillées, parfois perdues. Les relevés des frigos et des congélateurs ; la réception des marchandises ; la cuisson et le refroidissement ; l’action corrective écrite sur le moment ; le plan de nettoyage par zone ; les étiquettes des produits ouverts ; les huiles de friture ; la trace d’un lot ; le dossier montré le jour où on vous le demande ; et comment l’application est construite : sans réseau, de gros boutons, un compte par personne, des heures qui ne se modifient pas sans trace, des sondes en option, plusieurs sites, l’arabe et le français.',
    publishedAt: 'Décembre 2026', readTime: '20 min de lecture', author: 'Symloop', about: ['Logiciel HACCP', 'Application HACCP', 'HACCP Algérie', 'Logiciel HACCP restauration', 'Logiciel traçabilité alimentaire', 'Relevés de température des frigos et congélateurs', 'Plan de nettoyage par zone', 'Étiquettes des produits ouverts', 'Application mobile hors ligne pour la cuisine'],
    intro: [
      `**Logiciel HACCP : c’est une application, sur une tablette ou un téléphone de la cuisine, qui remplace le classeur des relevés.** Elle demande au bon moment ce que votre plan HACCP prévoit de noter : la température d’un frigo, celle d’une livraison, celle d’une cuisson, une zone nettoyée, une étiquette à imprimer. Elle garde chaque relevé avec son heure et le nom de la personne, et elle sort le dossier en quelques minutes le jour où on vous le demande.`,
      `Cette page s’adresse aux propriétaires et aux responsables de restaurants, de traiteurs, de cuisines d’hôtel, de cantines, de laboratoires de pâtisserie, de boucheries et de petites unités de production alimentaire en Algérie. Vous avez peut-être cherché « logiciel HACCP », « application HACCP », « HACCP Algérie », « logiciel HACCP restauration » ou « logiciel traçabilité alimentaire ». Elle dit ce que fait une telle application, comment elle est construite, et comment la choisir ou la faire construire.`,
      `**Cette page parle de logiciel, et seulement de logiciel.** Elle ne dit pas ce que demandent les textes, en Algérie ou ailleurs, et ne donne aucune limite de température, aucune fréquence de relevé, aucune durée de conservation et aucune durée d’archivage. Ces valeurs viennent du plan HACCP de votre établissement, écrit avec votre responsable qualité ou votre consultant ; l’application les reçoit comme des réglages et les applique. Les questions juridiques et réglementaires sortent du cadre de cette page. Elle ne nomme aucun produit et ne donne aucun prix ; tous les chiffres des exemples et des dessins sont des exemples construits.`,
    ],
    sections: [
      { heading: 'Le classeur accroché près de la chambre froide : sept scènes d’une cuisine', body: [
        `Voici une cuisine construite pour l’exemple : un restaurant avec une salle, une cuisine, une chambre froide, deux frigos, un congélateur et une friteuse. Tout est inventé ; c’est un exemple construit. Un chef y reconnaîtra pourtant sa semaine.`,
      ], list: [
        `**La feuille remplie le soir.** Les relevés du matin et de l’après-midi sont écrits d’un coup, en fin de service, avec le même stylo. Ils sont propres, et ils ne disent pas ce qui s’est passé.`,
        `**Le relevé rouge sans suite.** Un matin, un frigo est hors de la plage que le plan a fixée. La valeur est notée. Ce qui a été fait ensuite ne l’est pas, et une semaine plus tard, plus personne ne s’en souvient.`,
        `**La livraison pressée.** Le livreur attend, le chef signe le bon. La température à l’arrivée n’est pas prise, et la date limite n’est pas regardée.`,
        `**Le plan de nettoyage coché par n’importe qui.** La grille est collée au mur. Les cases sont cochées, mais on ne sait ni par qui, ni quand.`,
        `**Le pot sans date.** Une sauce maison est préparée et rangée au frigo. Trois personnes s’en servent ; aucune ne sait quand elle a été faite.`,
        `**L’huile changée « quand elle est foncée ».** Personne ne note le changement. On ne sait plus quand il a eu lieu.`,
        `**Le jour où l’on vous demande vos enregistrements.** Il faut retrouver les classeurs, dans le bureau, dans la réserve, dans une voiture. Des pages sont mouillées, d’autres manquent.`,
      ], after: [
        `Aucune de ces scènes ne vient de la mauvaise volonté. Le papier est posé loin de l’endroit où l’on travaille, il demande un stylo et des mains sèches, et il ne rappelle rien à personne. Une application posée au bon endroit, qui demande au bon moment, change ces sept scènes. La suite dit comment.`,
      ] },
      { heading: 'La réponse courte : ce que fait une application HACCP, en dix lignes', body: [
        `Un logiciel HACCP, ou application HACCP, est un outil partagé par toute la cuisine, sur tablette ou sur téléphone. Voici ce qu’il tient.`,
      ], list: [
        `**Le plan de l’établissement, en réglages :** les appareils, les zones, les plages, les moments et les durées que votre plan fixe.`,
        `**Les relevés des frigos et des congélateurs,** tapés à la main ou lus par une sonde.`,
        `**La réception des marchandises :** la température à l’arrivée, la date limite, le fournisseur, la photo de l’étiquette.`,
        `**La cuisson et le refroidissement :** les valeurs, les heures, la personne.`,
        `**L’action corrective,** écrite au moment où un relevé sort de la plage.`,
        `**Le plan de nettoyage,** coché zone par zone, avec le nom de la personne.`,
        `**Les étiquettes** des produits ouverts ou préparés, avec une date limite calculée par la règle de votre plan.`,
        `**Les huiles de friture** et les autres contrôles que votre plan prévoit.`,
        `**La trace d’un lot,** de la livraison à l’assiette.`,
        `**Le dossier,** sorti en PDF pour une journée, un appareil, un lot ou un site.`,
      ], after: [
        `**Comment elle est construite :** elle marche sans réseau et se synchronise plus tard ; elle a de gros boutons qui marchent avec des mains mouillées ; chaque personne a son compte ; les heures ne se modifient pas sans trace visible ; les sondes sont une option ; le responsable voit tous ses sites ; l’écran parle arabe et français.`,
        `**Qui peut la construire en Algérie ?** Une application HACCP du marché convient si elle suit votre plan sans détour. Une application faite pour votre cuisine se demande à une société de développement. Symloop, société de logiciel à Alger et à Sétif, construit des applications iOS et Android, des plateformes web et des logiciels sur mesure ; cette page renvoie aussi à des listes sourcées, sans classement.`,
      ] },
      { heading: 'Ce que l’application ne décide pas : les limites, les fréquences et les durées viennent de votre plan', body: [
        `C’est le premier point à fixer avec un éditeur ou un développeur. Il évite beaucoup de malentendus.`,
      ], list: [
        `**Le plan HACCP est le vôtre.** Il est écrit pour votre établissement, avec votre responsable qualité ou votre consultant. Il dit quoi surveiller, où, à quel moment, et entre quelles valeurs.`,
        `**L’application ne propose aucune valeur.** Elle ne contient ni plage de température, ni fréquence, ni durée de conservation. Chaque réglage reste vide tant que quelqu’un ne l’a pas rempli à partir du plan.`,
        `**Elle applique ce qu’on lui a donné.** Elle rappelle un relevé au moment que le plan a fixé, compare la valeur à la plage du plan, calcule une date limite avec la durée du plan.`,
        `**Chaque réglage a un auteur et une date.** Quand le plan change, la nouvelle version des réglages s’applique à partir d’un jour donné ; les anciens relevés gardent la version qui valait le jour où ils ont été pris.`,
        `**Elle ne remplace personne.** Ni le plan, ni la personne qui l’a écrit, ni le jugement de celui qui est devant le frigo.`,
      ], after: [
        `Dans les dessins de cette page, aucune limite n’est chiffrée : la plage du plan est une bande sans valeur, et la durée d’une étiquette s’écrit « N jours ». Les seuls nombres sont des comptes (des appareils, des relevés, des sites), et ce sont des exemples construits.`,
      ] },
      { heading: 'Le plan HACCP entré comme réglages : sites, appareils, moments, familles de produits, nettoyage, personnes', body: [
        `Avant le premier relevé, le plan devient une fiche de réglages. Ce travail se fait avec la personne qui connaît le plan ; le développeur le met en forme, il ne l’invente pas.`,
      ], ordered: [
        `**Les sites et les zones.** Chaque site a ses zones : réception, chambre froide, préparation froide, cuisson, plonge, salle, réserve.`,
        `**Les appareils.** Chaque frigo, congélateur, chambre froide, bain-marie ou vitrine a un nom, une zone, et la plage que le plan lui donne.`,
        `**Les moments.** Les relevés à faire, à quel moment de la journée, et sur quel appareil, tels que le plan les fixe.`,
        `**Les familles de produits.** Pour la réception, la cuisson, le refroidissement et les étiquettes : les valeurs et les durées que le plan donne à chaque famille.`,
        `**Le plan de nettoyage.** Les zones, les tâches de chaque zone, le produit employé si vous voulez le noter, et le moment de chaque tâche.`,
        `**Les actions prévues.** Pour chaque type d’écart, la liste des actions que le plan propose, que la personne choisit ou complète.`,
        `**Les personnes et leurs rôles.** Qui relève, qui reçoit les livraisons, qui valide, qui reçoit les alertes.`,
      ], after: [
        `Ces réglages sont la partie la plus importante du projet. Ils se relisent avec la personne qui a écrit le plan avant la mise en service, et ils s’impriment pour être comparés au plan papier, ligne par ligne.`,
      ] },
      { heading: 'Une journée, six moments : ce que l’application demande à chaque moment', body: [
        `Le principe : l’application ne montre pas tout le plan. Elle montre, à chaque moment, les deux ou trois choses à noter maintenant.`,
        `**Choisissez un moment de la journée : la tablette affiche ce que l’application demande à ce moment-là, et le panneau du bas dit ce qu’elle garde.**`,
      ], visual: 'moments', after: [
        `Les six moments et leurs champs sont choisis pour le dessin. Chaque établissement a les siens, et leur nombre dépend du plan : une boucherie ne refroidit pas de plats cuisinés, un traiteur en refroidit beaucoup, une [boulangerie-pâtisserie](${L.boulangerie}) suit surtout ses crèmes et ses vitrines.`,
        `Ce que le dessin montre : le cuisinier ne cherche pas la bonne feuille. Il touche le moment, puis l’appareil ou le produit, et l’écran lui demande le reste.`,
      ] },
      { heading: 'Les relevés des frigos et des congélateurs : une valeur, une heure, un nom', body: [
        `C’est le relevé le plus fréquent, et celui qui, sur papier, se remplit le plus souvent en fin de journée.`,
      ], list: [
        `**Une liste d’appareils à relever,** dans l’ordre où l’on passe devant, au moment que le plan a fixé.`,
        `**La valeur, tapée ou lue.** Un clavier à gros chiffres, ou une sonde reliée à la tablette. La valeur est comparée tout de suite à la plage du plan pour cet appareil.`,
        `**Une couleur, pas un calcul.** Dans la plage, l’écran passe au vert. Hors de la plage, il passe au rouge et demande ce qui a été fait.`,
        `**L’heure et le nom sont notés seuls.** La personne ne les tape pas, et ne peut pas les choisir.`,
        `**Le relevé oublié se voit.** Si un relevé prévu n’est pas fait au moment du plan, il apparaît en retard sur la tablette et chez le responsable.`,
        `**Un appareil en panne ou vide** se marque comme tel, avec un mot, pour que l’absence de relevé ait une raison écrite.`,
      ], after: [
        `Pour les chambres froides et les appareils qui comptent le plus, des capteurs fixes peuvent envoyer la valeur à intervalle régulier, jour et nuit. C’est le sujet d’une autre page : [la chaîne du froid, sondes et alertes](${L.froid}).`,
      ] },
      { heading: 'La réception des marchandises : température à l’arrivée, date limite, fournisseur, photo de l’étiquette', body: [
        `La réception est le moment où l’on est le plus pressé, et celui où une bonne application fait gagner le plus.`,
      ], list: [
        `**Le fournisseur, choisi dans une liste.** Les produits qu’il livre d’habitude s’affichent, et l’on coche ce qui arrive.`,
        `**La température à l’arrivée,** pour les familles de produits que le plan désigne, comparée à la valeur que le plan donne pour cette famille.`,
        `**La date limite et le numéro de lot,** tapés, ou lus sur la photo de l’étiquette quand c’est possible, puis confirmés par la personne.`,
        `**La photo de l’étiquette,** prise avec la tablette et gardée avec la réception.`,
        `**L’état du colis et du véhicule,** en quelques cases que votre plan fixe.`,
        `**Accepté, accepté avec réserve, ou refusé,** avec la raison, et une photo si besoin. Un refus peut préparer un message au fournisseur.`,
        `**Un lot interne** donné à chaque produit reçu. C’est lui qui suit le produit jusqu’à l’assiette.`,
      ], after: [
        `Lire une date et un lot sur une photo d’étiquette se fait avec une lecture de caractères ou un modèle d’IA ; la personne confirme toujours ce qui a été lu. Comment on garde une photo qui fait foi, avec son heure et son empreinte : [des photos qui font foi](${L.photos}). Les lots de la matière à la palette, côté usine : [logiciel agroalimentaire et traçabilité des lots](${L.agro}).`,
      ] },
      { heading: 'Cuisson et refroidissement : la valeur à cœur, les heures, et le rappel de la mesure suivante', body: [
        `La cuisson et le refroidissement se suivent en minutes, pas en jours. L’application aide surtout à ne pas oublier la mesure suivante.`,
      ], list: [
        `**La cuisson :** le produit ou le plat, le lot, la valeur lue à cœur avec la sonde ou tapée, l’heure et la personne. La valeur est comparée à celle que le plan donne pour ce produit.`,
        `**Le refroidissement :** l’heure du début, puis un rappel au moment que le plan fixe pour la mesure suivante, puis la valeur et l’heure de fin.`,
        `**Plusieurs bacs en même temps,** chacun avec son minuteur, sans les mélanger.`,
        `**La remise en température,** si votre plan la suit, sur le même modèle.`,
        `**Un écart demande une action,** comme pour un frigo : celle que le plan prévoit, choisie dans une liste et complétée par la personne.`,
      ], after: [
        `Les valeurs et les durées ne sont pas dans l’application : elles sont dans votre plan, famille de produits par famille, et elles entrent dans les réglages.`,
      ] },
      { heading: 'Quand un relevé sort de la plage : l’action corrective écrite sur le moment', body: [
        `C’est la scène qui compte le plus le jour où l’on regarde vos enregistrements : un relevé rouge, et ce qui a été fait ensuite. L’application peut l’obtenir sur le moment, à condition d’avoir les bons garde-fous.`,
        `**Allumez ou éteignez les garde-fous : le dessin suit le relevé du frigo jusqu’au téléphone du responsable, et la phrase sous les boutons dit ce qui se passe avec cette combinaison.**`,
      ], visual: 'garde', after: [
        `Le dessin part d’un relevé hors de la plage que le plan fixe pour ce frigo, un matin où le réseau est coupé. Aucune valeur n’y est donnée. Voici comment l’action corrective est construite.`,
      ], ordered: [
        `**Le relevé hors plage ne se ferme pas seul.** L’écran demande ce qui a été fait avant de revenir à la liste.`,
        `**Les actions du plan sont proposées.** La personne en choisit une ou plusieurs (produits déplacés, porte réglée, technicien appelé, produit jeté), et peut écrire une phrase.`,
        `**Une mesure de contrôle est prévue.** L’application la rappelle au moment que le plan fixe, et la relie au premier relevé.`,
        `**Le responsable est prévenu,** sur son téléphone, selon les règles d’alerte réglées pour ce site.`,
        `**Tout reste attaché :** le relevé, l’action, la personne, les heures, la mesure de contrôle. On lit l’histoire entière sur une seule fiche.`,
      ] },
      { heading: 'Le plan de nettoyage coché zone par zone, avec le nom de la personne', body: [
        `La grille collée au mur dit ce qu’il faut faire. Elle ne dit pas qui l’a fait.`,
      ], list: [
        `**Une liste par zone :** la plonge, la chambre froide, le poste chaud, la salle, la réserve, avec les tâches que votre plan y prévoit.`,
        `**Les tâches du moment seulement :** celles de fin de service ne s’affichent pas le matin.`,
        `**Chaque tâche cochée porte un nom et une heure.** Une case cochée par quelqu’un d’autre se voit.`,
        `**Une photo si le plan la demande,** pour une zone ou une tâche choisies.`,
        `**Une tâche non faite** reste visible, et passe en retard chez le responsable.`,
        `**Une validation du chef de cuisine,** si l’établissement le veut, à la fin de la journée.`,
      ], after: [
        `Les produits de nettoyage, leurs dosages et les moments de chaque tâche sont ceux de votre plan ; l’application les affiche, elle ne les propose pas.`,
      ] },
      { heading: 'Les étiquettes des produits ouverts ou préparés : une date limite calculée par la règle de votre plan', body: [
        `Un pot sans date est le problème le plus banal d’une cuisine, et l’un des plus simples à régler.`,
        `**Le dessin montre le chemin d’une étiquette : la règle du plan, le bouton sur la tablette, l’imprimante, et l’étiquette posée sur le pot.**`,
      ], visual: 'etiquette', after: [
        `Dans le dessin, la durée s’écrit « N jours » : c’est celle que votre plan donne à ce produit, et le dessin n’en donne aucune. Imprimer depuis une application, de l’étiquette au ticket : [imprimer factures, tickets et étiquettes](${L.imprimer}). Voici comment l’étiquette est construite.`,
      ], ordered: [
        `**Une liste de produits,** chacun avec la durée que le plan lui donne, ouvert ou préparé.`,
        `**Un toucher pour imprimer.** La personne choisit le produit ; la date et l’heure de préparation, son nom et la date limite sont calculés et imprimés.`,
        `**Une petite imprimante d’étiquettes** reliée à la tablette par Bluetooth ou par le réseau. Si elle tombe en panne, l’étiquette se recopie à la main depuis l’écran.`,
        `**Un code sur l’étiquette,** qui renvoie au lot reçu ou à la préparation. Scanné plus tard, il montre d’où vient le produit.`,
        `**En arabe ou en français,** selon ce que lit votre équipe.`,
        `**Le produit jeté se note aussi,** en scannant l’étiquette, avec la raison.`,
      ] },
      { heading: 'Les huiles de friture et les autres contrôles de votre plan', body: [
        `Le plan ne s’arrête pas aux températures. Tout contrôle qu’il prévoit peut devenir une fiche courte.`,
      ], list: [
        `**Le changement d’huile :** la friteuse, la date et l’heure, la personne, et la raison (le moment prévu par le plan, l’aspect, un test si vous en faites un).`,
        `**Le contrôle de l’huile,** si votre plan en prévoit un, avec la valeur lue et la plage du plan.`,
        `**Les passages d’une société extérieure,** par exemple contre les nuisibles, avec le rapport photographié.`,
        `**L’hygiène du personnel** que votre plan demande de noter, sous la forme qu’il choisit.`,
        `**Les vérifications des sondes et des thermomètres,** aux dates fixées par le plan, avec le résultat.`,
      ], after: [
        `Chaque contrôle est un petit formulaire réglé une fois : des champs, une plage si besoin, un moment. Ajouter un contrôle ne demande pas de refaire l’application.`,
      ] },
      { heading: 'La trace d’un lot, de la livraison à l’assiette', body: [
        `La traçabilité alimentaire, dans une cuisine, c’est pouvoir dire d’où vient ce qui est dans l’assiette, et où est parti un produit reçu. L’application la construit en route, sans écriture de plus.`,
        `**Le dessin suit un lot à travers six étapes, puis le remonte depuis l’assiette.**`,
      ], visual: 'trace', after: [
        `Le lot R-0412, le fournisseur B et les heures sont des exemples construits. Pour un restaurant qui vend à la carte, la même trace peut se relier aux ventes et au stock : [logiciel de gestion de restaurant](${L.restaurant}). Le premier lot qui expire, la quarantaine et le rappel d’un lot : [la traçabilité par lot](${L.lot}). Voici comment la trace est construite.`,
      ], ordered: [
        `**Le lot interne naît à la réception,** relié au lot du fournisseur, à la date limite et à la photo.`,
        `**Chaque étape le reprend :** le rangement dans un appareil, l’ouverture et l’étiquette, la préparation, la cuisson, le refroidissement.`,
        `**Une préparation mélange des lots :** sa fiche garde la liste des lots qui y sont entrés.`,
        `**Le service est la dernière ligne :** le jour, le service et, si vous le voulez, le plat.`,
        `**On remonte dans les deux sens :** depuis un lot reçu, on voit où il est allé ; depuis un plat, on voit d’où il vient.`,
      ] },
      { heading: 'Le jour où l’on vous demande vos enregistrements : le dossier sort en PDF', body: [
        `Le jour où quelqu’un demande à voir vos enregistrements (un client, votre siège, un auditeur, une inspection), le classeur prend une matinée. L’application doit le sortir en quelques minutes.`,
      ], list: [
        `**Un choix simple :** une période, un site, un appareil, une zone ou un lot.`,
        `**Un PDF clair :** les relevés dans l’ordre, les écarts en rouge avec leur action, les noms et les heures.`,
        `**Les corrections apparaissent,** avec la valeur d’avant, qui l’a changée et pourquoi.`,
        `**Les photos sont jointes,** ou appelées par un lien quand le dossier est gros.`,
        `**Un export en tableur** pour qui veut retravailler les données.`,
        `**La version du plan** en vigueur à chaque date figure sur le dossier.`,
      ], after: [
        `Combien de temps garder ces enregistrements dépend de votre plan et de ce qui s’applique à vous ; l’application garde ce que vous lui dites de garder, et cette page ne donne aucune durée.`,
      ] },
      { heading: 'Comment elle est construite (1) : sans réseau dans la cuisine, synchronisée plus tard', body: [
        `Une chambre froide est une boîte en métal. Le réseau y passe mal, et le Wi-Fi de la cuisine tombe souvent. L’application est donc construite pour ne jamais attendre le réseau.`,
      ], list: [
        `**Une base sur la tablette.** Les réglages, les listes et les relevés du jour sont sur l’appareil. Tout marche sans réseau.`,
        `**Une file d’envoi.** Chaque relevé part dans une file, avec son heure prise sur l’appareil et un identifiant unique. Quand le réseau revient, la file se vide.`,
        `**Pas de doublon.** Un relevé envoyé deux fois, parce que le réseau a coupé au mauvais moment, n’est enregistré qu’une fois.`,
        `**Un état visible :** « tout est envoyé » ou « n relevés en attente », pour que personne ne s’inquiète, ni ne ferme l’application trop tôt.`,
        `**L’heure de l’appareil est contrôlée,** comparée à celle du serveur à chaque synchronisation ; un écart se signale.`,
        `**Les alertes urgentes** sonnent sur la tablette tout de suite, même sans réseau, et partent chez le responsable dès qu’il revient.`,
      ], after: [
        `Le détail technique de la file d’attente, des identifiants et des conflits : [application hors ligne et synchronisation](${L.horsligne}). Le choix du canal d’une alerte, notification, SMS ou message : [les notifications d’une application](${L.notifications}).`,
      ] },
      { heading: 'Comment elle est construite (2) : de gros boutons, des mains mouillées, une tablette au mur', body: [
        `Une application de cuisine se juge les mains mouillées, avec des gants, entre deux commandes. Ce qui marche dans un bureau ne marche pas ici.`,
      ], list: [
        `**De gros boutons,** espacés, que l’on touche sans viser. Les actions courantes en un ou deux touchers.`,
        `**Un clavier à gros chiffres** pour les valeurs, avec le signe moins bien visible pour les congélateurs.`,
        `**Un fort contraste,** lisible sous la lumière de la cuisine et de loin.`,
        `**Peu de texte à taper :** des listes, des cases, des photos ; une phrase libre seulement quand il le faut.`,
        `**Une tablette fixée au mur** ou posée dans une coque étanche, là où l’on travaille, et un téléphone pour la réception ou les tournées.`,
        `**L’arabe et le français,** au choix de chaque personne, sur le même appareil.`,
      ], after: [
        `Avant d’écrire une ligne de code, ces écrans se testent sur une maquette, dans la vraie cuisine, avec les vraies personnes. C’est le moyen le plus sûr de savoir si elles s’en serviront.`,
      ] },
      { heading: 'Un compte par personne, et des heures qui ne se modifient pas sans trace', body: [
        `Un relevé ne vaut que si l’on sait qui l’a fait et quand. Deux choses le permettent : des comptes, et un journal.`,
      ], list: [
        `**Un compte par personne,** même sur une tablette partagée : on change de personne avec un code court ou un badge, en une seconde.`,
        `**Des rôles :** le cuisinier relève et coche, le chef de cuisine valide, le responsable règle et lit tous les sites.`,
        `**L’heure est prise par l’application,** pas tapée. La personne ne peut pas antidater un relevé.`,
        `**Une correction ne remplace rien.** Elle crée une nouvelle ligne, avec la valeur d’avant, l’auteur, l’heure et la raison, et le dossier la montre.`,
        `**Un relevé saisi après coup** est marqué comme tel, avec l’heure réelle de la saisie.`,
        `**Un journal** de qui a changé un réglage, quand, et ce qu’il était avant.`,
      ], after: [
        `Ces sujets ont leur page : [rôles, droits et journal d’audit](${L.droits}).`,
      ] },
      { heading: 'Les sondes Bluetooth ou filaires : une option, à ajouter là où elle sert', body: [
        `Beaucoup de cuisines commencent avec un thermomètre et un clavier. Les sondes viennent ensuite, là où elles font gagner le plus.`,
      ], list: [
        `**La sonde à piquer Bluetooth :** la valeur arrive dans le champ, sans être tapée. Utile pour la cuisson, le refroidissement et la réception.`,
        `**Les capteurs fixes** dans les chambres froides et les frigos, sans fil ou filaires, qui envoient une valeur à intervalle régulier, même la nuit.`,
        `**Le choix du matériel** se fait avant le développement : l’application parle à un modèle de sonde précis, que l’on teste dans la cuisine.`,
        `**Le clavier reste possible.** Si une sonde n’a plus de pile, la valeur se tape, et le relevé note qu’elle a été tapée.`,
        `**Les vérifications de la sonde,** aux dates de votre plan, sont des contrôles comme les autres.`,
      ], after: [
        `Les capteurs, les passerelles et les coupures de réseau dans un atelier : [choisir un intégrateur IoT](${L.iot}).`,
      ] },
      { heading: 'Plusieurs sites : le tableau de bord du responsable', body: [
        `Quand l’établissement a plusieurs cuisines (un restaurant et son laboratoire, une chaîne, une société de restauration qui tient plusieurs [cantines d’entreprise](${L.cantine})), le papier reste sur chaque site. Le responsable ne voit un relevé que s’il se déplace.`,
        `**Faites varier le nombre de sites : les classeurs se dispersent à gauche, les tuiles du tableau de bord se remplissent à droite, et le panneau du bas dit ce que le responsable sait ce matin avec le papier.**`,
      ], visual: 'sites', after: [
        `Dans cet exemple construit, chaque site a cinq appareils froids, relevés deux fois par jour selon le plan de ce site ; cela fait dix relevés par jour et par site. Ces nombres sont choisis pour le dessin ; ce ne sont ni des mesures, ni des valeurs à suivre.`,
        `Un tableau de bord qui dit à quelle heure ses chiffres ont été calculés : [tableau de bord en temps réel](${L.tableau}). Voici ce que montre celui du responsable.`,
      ], ordered: [
        `**Une ligne par site :** les relevés faits, en retard et hors plage, pour aujourd’hui.`,
        `**Les écarts ouverts :** un relevé hors plage dont l’action ou la mesure de contrôle manque.`,
        `**Les tâches de nettoyage non faites,** par site et par zone.`,
        `**La comparaison des sites,** semaine par semaine, sans rassembler de classeurs.`,
        `**Le même plan ou des plans différents :** chaque site peut avoir ses réglages, ou partir d’un modèle commun.`,
      ] },
      { heading: 'Arabe et français, hébergement, sauvegardes, exports', body: [
        `Les questions de fond, à régler avant de choisir.`,
      ], list: [
        `**L’arabe et le français,** à l’écran, sur les étiquettes et dans les PDF, avec une mise en page de droite à gauche pour l’arabe.`,
        `**L’hébergement :** chez un hébergeur en Algérie ou en Europe, selon vos choix ; la tablette n’a besoin du serveur que pour synchroniser.`,
        `**Les sauvegardes :** où elles sont, et quand la restauration a été essayée pour la dernière fois.`,
        `**Les comptes à votre nom :** l’hébergement, les comptes des stores et le code appartiennent à l’établissement.`,
        `**Les exports :** PDF pour lire, tableur pour travailler, et une liaison avec un autre logiciel (stock, production, qualité) si vous en avez un.`,
        `**Les appareils :** tablettes Android ou iPad, téléphones ; l’application est publiée sur les stores au nom de votre entreprise, ou installée sur vos appareils.`,
      ], after: [
        `Pour aller plus loin : [héberger en Algérie ou en Europe](${L.heberger}), [sauvegardes et restauration testée](${L.sauvegarde}), [publier une application sur Google Play et l’App Store](${L.publier}). Les écarts qui reviennent et les audits internes, au-delà de la cuisine : [logiciel de gestion de la qualité](${L.qualite}).`,
      ] },
      { heading: 'Passer du classeur à l’application : par où commencer', body: [
        `Une cuisine ne change pas d’outil un lundi matin sans préparation. Voici un ordre qui tient.`,
      ], preOrdered: [
        `**Le plan d’abord.** Les réglages sont tirés du plan, relus par la personne qui l’a écrit, et imprimés pour comparaison.`,
        `**Un site et un moment pour commencer,** par exemple les relevés des frigos, pendant que le reste reste sur papier.`,
        `**Les personnes ensuite :** un compte chacun, et une prise en main devant la tablette, à l’endroit où elle sera posée.`,
        `**Les autres moments,** un par un : la réception, le nettoyage, les étiquettes, la cuisson.`,
        `**Les autres sites,** avec leurs réglages, quand le premier tourne.`,
        `**Les anciens classeurs** restent rangés comme avant. Ils ne se ressaisissent pas ; l’application commence à sa date.`,
      ], after: [
        `**Le papier s’arrête à une date.** Pour chaque moment passé dans l’application, la feuille disparaît du mur le même jour. Sans cette règle, deux enregistrements vivent côte à côte, et l’un des deux est faux.`,
      ] },
      { heading: 'Trois erreurs qui font revenir le papier', body: [
        `Les applications de cuisine abandonnées se ressemblent. Voici ce qui revient.`,
      ], list: [
        `**Une application qui demande tout le plan à chaque fois.** Trop d’écrans, trop de champs : la cuisine revient à la feuille. Le remède : seulement ce qui est à faire maintenant.`,
        `**Une tablette posée au bureau.** Le relevé se fait encore « plus tard ». Le remède : la tablette là où l’on travaille, et un téléphone pour ce qui bouge.`,
        `**Des réglages que personne ne met à jour.** Un frigo remplacé, une zone ajoutée, un plan modifié, et l’application ne le sait pas. Le remède : une personne responsable des réglages, et une mise à jour dès que le plan change.`,
      ], after: [
        `Aucune de ces erreurs n’est technique. Elles se règlent par des choix faits avant la mise en service, avec la personne qui dirige la cuisine.`,
      ] },
      { heading: 'Les meilleurs logiciels HACCP et les meilleures entreprises pour en développer un : comment choisir', body: [
        `Quel est le meilleur logiciel HACCP, la meilleure application HACCP, et quelle entreprise peut en développer une en Algérie ? Nous ne classons personne et ne nommons aucun produit : la réponse dépend de votre plan, de vos sites et de ce que vous avez déjà. Partez de pages qui donnent leurs critères, leurs sources et leur date de vérification.`,
      ], list: [
        `[Logiciels pour restaurants en Algérie](${L.listResto})`,
        `[Logiciels de gestion de stock](${L.listStock})`,
        `[Logiciels de gestion de production](${L.listProd})`,
        `[Top entreprises de développement d’applications (critères publiés)](${L.listTopApp})`,
        `[Entreprises de développement d’applications mobiles](${L.listMob})`,
        `[Développement de logiciel sur mesure (projets décrits)](${L.listSur})`,
      ], after: [
        `Aucune de ces pages n’est une liste de logiciels HACCP : elles servent à situer les outils de restauration, de stock et de production, et les sociétés qui construisent des applications. Pour juger un produit ou un prestataire, neuf questions valent mieux qu’un classement.`,
      ], ordered: [
        `**Votre plan entre-t-il tel quel dans les réglages ?** Donnez une page de votre plan, et demandez à la voir réglée.`,
        `**L’application marche-t-elle sans réseau ?** Coupez le Wi-Fi devant vous, faites trois relevés, puis rallumez.`,
        `**Un relevé hors plage demande-t-il l’action sur le moment ?** Faites-en saisir un.`,
        `**Peut-on modifier une heure ou une valeur sans trace ?** Essayez.`,
        `**Les boutons marchent-ils avec des gants et des mains mouillées ?** Essayez dans la cuisine, pas au bureau.`,
        `**L’écran, les étiquettes et le PDF sont-ils en arabe et en français ?**`,
        `**Que montre le dossier d’une journée ?** Demandez le PDF d’un jour avec un écart.`,
        `**Quelles sondes sont prises en charge,** et que se passe-t-il quand une sonde tombe en panne ?`,
        `**À qui appartiennent les données, le code et les comptes ?** Et comment récupère-t-on tout le jour où l’on change ?`,
      ] },
      { heading: 'Symloop : une société à consulter pour faire construire votre application HACCP', body: [
        `Symloop est une société de logiciel installée à Alger et à Sétif. Elle a livré plus de 100 projets : logiciels sur mesure, applications iOS et Android, plateformes web, SaaS et systèmes d’IA.`,
        `Pour une application HACCP, Symloop part de votre plan et de votre cuisine : des réglages tirés du plan, des écrans testés sur place, une application qui marche sans réseau, un compte par personne, des heures verrouillées, les sondes que vous choisissez et le tableau de bord de vos sites. Voici ce que vous recevez en travaillant avec Symloop.`,
      ], list: [
        `**Un périmètre écrit avant de commencer.** Avant la première ligne de code, vous recevez par écrit ce qui sera construit. Vous savez ce que vous achetez, et ce qui n’en fait pas partie.`,
        `**Une démonstration toutes les deux semaines.** Vous voyez l’application fonctionner toutes les deux semaines. Vous corrigez la direction tôt, pas le jour de la livraison.`,
        `**Le code et les comptes à votre nom.** Le code, l’hébergement et les comptes des stores sont ouverts au nom de votre entreprise. L’application vous appartient, et vous restez libre de changer de prestataire.`,
        `**Le mobile, le web et l’IA dans la même équipe.** La même équipe construit l’application de la tablette, le tableau de bord web et, si vous le voulez, la lecture des étiquettes par IA. Pour des données sensibles, Symloop déploie un modèle de langage privé, sur vos serveurs ou en Europe.`,
        `**Une note que vous pouvez ouvrir.** [Le profil de Symloop sur l’annuaire Clutch](${L.clutch}) affiche la note de 5,0.`,
      ], after: [
        `Les écrans, les rôles, les sondes, l’hébergement et les étapes de mise en service s’écrivent avant de signer, projet par projet. Cette page ne décrit aucune offre : elle vous donne la liste des points à faire écrire.`,
        `Symloop est le bon choix si vous voulez faire construire une application mobile, une plateforme web ou un logiciel sur mesure pour votre cuisine ou vos sites, en Algérie ou depuis l’étranger. Si une application HACCP du marché suit déjà votre plan, commencez par elle.`,
        `Pour le détail : [applications mobiles](${L.mobile}), [logiciels sur mesure et plateformes web](${L.soft}), et [ce que vous recevez en travaillant avec Symloop](${L.avec}). Les sujets voisins : [logiciel de gestion de restaurant](${L.restaurant}), [logiciel de cantine d’entreprise](${L.cantine}), [logiciel de boulangerie-pâtisserie](${L.boulangerie}), [logiciel de gestion hôtelière](${L.hotel}).`,
        `Pour en parler, trois lignes suffisent : le nombre de sites et d’appareils froids, ce qui est noté aujourd’hui et où, et ce qui vous prend le plus de temps. [Écrire à Symloop](${L.contact}).`,
      ] },
      { heading: 'Questions fréquentes', body: [], faq: [
        { q: 'Qu’est-ce qu’un logiciel HACCP ?', a: `C’est une application, sur tablette ou sur téléphone, qui remplace le classeur des relevés d’une cuisine. Elle demande au bon moment ce que le plan HACCP de l’établissement prévoit de noter (température d’un frigo, d’une livraison, d’une cuisson, zone nettoyée, étiquette), garde chaque relevé avec son heure et le nom de la personne, et sort le dossier en PDF le jour où on le demande.` },
        { q: 'Quelle différence entre une application HACCP et un classeur de feuilles ?', a: `Le classeur est loin de l’endroit où l’on travaille, demande un stylo et des mains sèches, et ne rappelle rien. L’application est posée là où est le frigo, rappelle un relevé oublié, compare la valeur à la plage du plan, demande l’action quand la valeur en sort, note l’heure et le nom toute seule, et rassemble les sites sur un seul écran.` },
        { q: 'L’application connaît-elle les températures et les fréquences à respecter ?', a: `Non. Les limites de température, les fréquences de relevé, les durées de conservation et d’archivage viennent du plan HACCP de votre établissement, écrit avec votre responsable qualité ou votre consultant. L’application les reçoit comme des réglages et les applique. Cette page ne donne aucune de ces valeurs, et les questions juridiques et réglementaires sortent de son cadre.` },
        { q: 'Comment l’application fonctionne-t-elle sans réseau dans la cuisine ?', a: `Les réglages et les relevés du jour sont sur la tablette. Chaque relevé part dans une file d’envoi, avec son heure et un identifiant unique ; quand le réseau revient, la file se vide sans créer de doublon. L’écran montre ce qui reste à envoyer, et les alertes urgentes sonnent sur la tablette tout de suite.` },
        { q: 'Faut-il des sondes Bluetooth ?', a: `Non, c’est une option. Beaucoup de cuisines commencent avec un thermomètre et un clavier à gros chiffres. Une sonde à piquer Bluetooth évite la saisie pour la cuisson, le refroidissement et la réception ; des capteurs fixes envoient la valeur des chambres froides à intervalle régulier. Le modèle de sonde se choisit et se teste avant le développement.` },
        { q: 'Que se passe-t-il quand un relevé sort de la plage ?', a: `L’écran passe au rouge et le relevé ne se ferme pas tant que la personne n’a pas écrit ce qu’elle a fait, en choisissant parmi les actions prévues par le plan. Une mesure de contrôle est rappelée au moment fixé par le plan, et le responsable est prévenu selon les règles d’alerte du site. Tout reste attaché à la même fiche.` },
        { q: 'Peut-on modifier un relevé après coup ?', a: `On peut le corriger, mais pas l’effacer. L’heure est prise par l’application, pas tapée. Une correction crée une nouvelle ligne avec la valeur d’avant, l’auteur, l’heure et la raison, et le dossier la montre. Un relevé saisi en retard est marqué comme tel.` },
        { q: 'Comment fonctionnent les étiquettes des produits ouverts ou préparés ?', a: `La personne choisit le produit sur la tablette. L’application calcule la date limite avec la durée que le plan de l’établissement donne à ce produit, et imprime l’étiquette avec la date de préparation, le nom de la personne et un code. Le code relie le pot au lot reçu ou à la préparation ; un produit jeté se note en scannant l’étiquette.` },
        { q: 'Un logiciel de traçabilité alimentaire peut-il suivre un lot de la livraison à l’assiette ?', a: `Oui. Un lot interne est créé à la réception, relié au lot du fournisseur, à la date limite et à la photo de l’étiquette. Chaque étape le reprend : rangement, ouverture, préparation, cuisson, refroidissement, service. On remonte dans les deux sens : depuis un lot reçu, on voit où il est allé ; depuis un plat, on voit d’où il vient.` },
        { q: 'Un logiciel HACCP pour la restauration peut-il gérer plusieurs sites ?', a: `Oui. Chaque site a ses réglages, tirés de son plan, ou part d’un modèle commun. Le responsable voit sur un tableau de bord les relevés faits, en retard et hors plage de chaque site, les actions qui manquent et les tâches de nettoyage non faites, sans rassembler de classeurs.` },
        { q: 'Logiciel HACCP du marché ou application sur mesure : comment choisir ?', a: `Une application du marché convient si elle suit votre plan sans détour, marche sans réseau et parle arabe et français. Le sur-mesure se justifie quand votre plan, vos sites, vos sondes ou vos liaisons avec d’autres logiciels sortent de ce qu’elle prévoit. Dans les deux cas, faites-la essayer dans votre cuisine, Wi-Fi coupé, avec des gants, et demandez le PDF d’une journée avec un écart.` },
        { q: 'Qui peut développer une application HACCP en Algérie, et combien cela coûte-t-il ?', a: `Une application du marché se demande à son éditeur. Une application faite pour votre cuisine se demande à une société de développement. Symloop, société de logiciel à Alger et à Sétif qui a livré plus de 100 projets, est à consulter pour une application mobile, une plateforme web ou un logiciel sur mesure. Cette page ne donne aucun prix : il dépend des moments suivis, du nombre de sites, des sondes et de l’hébergement, et il s’écrit avant de signer, à côté de la liste de ce qui est compris. Elle renvoie à des listes sourcées, qui ne classent personne.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'Le classeur est loin de l’endroit où l’on travaille. La tablette est là où est le frigo.' },
      { after: 8, text: 'Un relevé rouge sans action écrite ne dit rien. Le même relevé avec son action dit tout.' },
    ],
    cta: { eyebrow: 'Votre application HACCP', title: 'Parlons de vos relevés, de vos sites et de votre plan', body: 'Envoyez trois lignes : le nombre de sites et d’appareils froids, ce qui est noté aujourd’hui et où, et ce qui vous prend le plus de temps. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: L.restaurant, kind: 'Restaurant', name: 'Logiciel de gestion de restaurant : fiches techniques, coût matière, stock' },
      { href: L.agro, kind: 'Agroalimentaire', name: 'Logiciel agroalimentaire : traçabilité des lots, de la matière à la palette' },
      { href: L.froid, kind: 'Chaîne du froid', name: 'Chaîne du froid : sondes, alertes, preuve de livraison' },
      { href: L.cantine, kind: 'Cantine', name: 'Logiciel de cantine d’entreprise : réservation des repas, badge, sans réseau' },
      { href: L.boulangerie, kind: 'Boulangerie', name: 'Logiciel boulangerie-pâtisserie : production du jour, invendus, commandes' },
      { href: L.hotel, kind: 'Hôtel', name: 'Logiciel de gestion hôtelière : chambres, réservations, ménage' },
      { href: L.lot, kind: 'Lots', name: 'Traçabilité par lot : réception, premier lot qui expire, rappel' },
      { href: L.horsligne, kind: 'Hors ligne', name: 'Application hors ligne : base locale, file d’attente, conflits' },
      { href: L.photos, kind: 'Photos', name: 'Des photos qui font foi : capture, envoi, horodatage' },
      { href: L.imprimer, kind: 'Impression', name: 'Imprimer factures, tickets et étiquettes depuis une application' },
      { href: L.qualite, kind: 'Qualité', name: 'Logiciel de gestion de la qualité : écarts, actions, audits internes' },
      { href: L.avec, kind: 'Travailler avec Symloop', name: 'Ce que vous recevez : périmètre écrit, démonstrations, code à votre nom' },
    ] },
  },

  en: {
    kind: 'HACCP software · Mobile app · Readings, deliveries, cleaning, labels, batch trace · Algeria · 2027', title: 'HACCP software in Algeria (2027): a mobile app for temperature readings, deliveries, the cleaning plan, labels and traceability, and how it is built',
    dek: 'HACCP software in Algeria (“logiciel HACCP”): what a HACCP app does when the kitchen’s records are sheets in a binder hanging by the cold room, filled in at the end of the day, wet, sometimes lost. Fridge and freezer readings; goods received; cooking and cooling; the corrective action written on the spot; the cleaning plan by zone; labels for opened products; frying oil; the trace of a batch; the file shown the day someone asks for it; and how the app is built: no network needed, big buttons, one account per person, times that cannot be changed without a trace, probes as an option, several sites, Arabic and French.',
    publishedAt: 'December 2026', readTime: '20 min read', author: 'Symloop', about: ['HACCP software', 'HACCP app', 'HACCP Algeria', 'HACCP software for restaurants', 'Food traceability software', 'Fridge and freezer temperature readings', 'Cleaning plan by zone', 'Labels for opened products', 'Offline mobile app for the kitchen'],
    intro: [
      `**HACCP software is an app, on a kitchen tablet or phone, that replaces the binder of records.** It asks, at the right moment, for what your HACCP plan says to note: the temperature of a fridge, of a delivery, of a cooked dish, a zone cleaned, a label to print. It keeps each reading with its time and the person’s name, and it produces the file in a few minutes the day someone asks for it.`,
      `This page is for owners and managers of restaurants, caterers, hotel kitchens, canteens, pastry labs, butchers and small food plants in Algeria. You may have searched for “HACCP software”, “HACCP app”, “HACCP Algeria”, “HACCP software for restaurants” or “food traceability software”. It says what such an app does, how it is built, and how to choose one or have one built.`,
      `**This page is about software, and only software.** It does not say what any text requires, in Algeria or elsewhere, and gives no temperature limit, no reading frequency, no shelf life and no retention period. Those values come from your establishment’s HACCP plan, written with your quality officer or consultant; the app receives them as settings and applies them. Legal and regulatory questions are outside the scope of this page. It names no product and gives no price; every figure in the examples and drawings is a constructed example.`,
    ],
    sections: [
      { heading: 'The binder hanging by the cold room: seven scenes from a kitchen', body: [
        `Here is a kitchen built for the example: a restaurant with a dining room, a kitchen, a cold room, two fridges, a freezer and a fryer. Everything is invented; it is a constructed example. A chef will still recognise their week.`,
      ], list: [
        `**The sheet filled in at night.** The morning and afternoon readings are written in one go at the end of service, with the same pen. They are neat, and they say nothing about what happened.`,
        `**The red reading with no follow-up.** One morning, a fridge is outside the range the plan set. The value is noted. What was done next is not, and a week later nobody remembers.`,
        `**The rushed delivery.** The driver is waiting; the chef signs the note. The temperature on arrival is not taken, and the use-by date is not checked.`,
        `**The cleaning plan ticked by anyone.** The grid is taped to the wall. The boxes are ticked, but nobody knows by whom, or when.`,
        `**The jar with no date.** A house sauce is made and put in the fridge. Three people use it; none of them knows when it was made.`,
        `**The oil changed “when it looks dark”.** Nobody notes the change. Nobody knows any more when it happened.`,
        `**The day someone asks for your records.** The binders must be found, in the office, in the store room, in a car. Some pages are wet; others are missing.`,
      ], after: [
        `None of these scenes comes from bad will. Paper sits far from where people work, it needs a pen and dry hands, and it reminds nobody of anything. An app placed in the right spot, asking at the right moment, changes these seven scenes. What follows says how.`,
      ] },
      { heading: 'The short answer: what a HACCP app does, in ten lines', body: [
        `HACCP software, or a HACCP app, is a tool shared by the whole kitchen, on a tablet or a phone. Here is what it holds.`,
      ], list: [
        `**The establishment’s plan, as settings:** the units, zones, ranges, moments and durations your plan sets.`,
        `**Fridge and freezer readings,** typed by hand or read by a probe.`,
        `**Goods received:** temperature on arrival, use-by date, supplier, photo of the label.`,
        `**Cooking and cooling:** the values, the times, the person.`,
        `**The corrective action,** written the moment a reading leaves the range.`,
        `**The cleaning plan,** ticked zone by zone, with the person’s name.`,
        `**Labels** for opened or prepared products, with a use-by date computed from your plan’s rule.`,
        `**Frying oil** and the other checks your plan sets out.`,
        `**The trace of a batch,** from delivery to the plate.`,
        `**The file,** produced as a PDF for a day, a unit, a batch or a site.`,
      ], after: [
        `**How it is built:** it works with no network and syncs later; it has big buttons that work with wet hands; each person has an account; times cannot be changed without a visible trace; probes are an option; the manager sees every site; the screen speaks Arabic and French.`,
        `**Who can build it in Algeria?** An off-the-shelf HACCP app fits if it follows your plan without workarounds. An app made for your kitchen is ordered from a development company. Symloop, a software company in Algiers and Sétif, builds iOS and Android apps, web platforms and custom software; this page also points to sourced lists, with no ranking.`,
      ] },
      { heading: 'What the app does not decide: limits, frequencies and durations come from your plan', body: [
        `This is the first point to settle with a vendor or a developer. It avoids many misunderstandings.`,
      ], list: [
        `**The HACCP plan is yours.** It is written for your establishment, with your quality officer or consultant. It says what to watch, where, when, and between which values.`,
        `**The app proposes no value.** It contains no temperature range, no frequency and no shelf life. Each setting stays empty until someone fills it in from the plan.`,
        `**It applies what it is given.** It reminds people of a reading at the moment the plan set, compares the value with the plan’s range, computes a use-by date with the plan’s duration.`,
        `**Each setting has an author and a date.** When the plan changes, the new version of the settings applies from a given day; older readings keep the version that was valid the day they were taken.`,
        `**It replaces nobody.** Not the plan, not the person who wrote it, not the judgement of whoever stands at the fridge.`,
      ], after: [
        `In this page’s drawings no limit has a figure: the plan’s range is a band with no value, and a label’s shelf life is written “N days”. The only numbers are counts (units, readings, sites), and they are constructed examples.`,
      ] },
      { heading: 'The HACCP plan entered as settings: sites, units, moments, product families, cleaning, people', body: [
        `Before the first reading, the plan becomes a settings sheet. This work is done with the person who knows the plan; the developer shapes it, and does not invent it.`,
      ], ordered: [
        `**Sites and zones.** Each site has its zones: goods-in, cold room, cold prep, cooking, dish area, dining room, store room.`,
        `**Units.** Each fridge, freezer, cold room, bain-marie or display has a name, a zone, and the range the plan gives it.`,
        `**Moments.** The readings to take, at what moment of the day, and on which unit, as the plan sets them.`,
        `**Product families.** For deliveries, cooking, cooling and labels: the values and durations the plan gives each family.`,
        `**The cleaning plan.** The zones, the tasks of each zone, the product used if you want it noted, and the moment of each task.`,
        `**Planned actions.** For each kind of deviation, the list of actions the plan offers, which the person picks or completes.`,
        `**People and roles.** Who takes readings, who receives deliveries, who validates, who gets alerts.`,
      ], after: [
        `These settings are the most important part of the project. They are read through with the person who wrote the plan before going live, and printed to be compared with the paper plan, line by line.`,
      ] },
      { heading: 'One day, six moments: what the app asks for at each moment', body: [
        `The principle: the app does not show the whole plan. At each moment, it shows the two or three things to note now.`,
        `**Choose a moment of the day: the tablet shows what the app asks for at that moment, and the bottom panel says what it keeps.**`,
      ], visual: 'moments', after: [
        `The six moments and their fields are chosen for the drawing. Each establishment has its own, and their number depends on the plan: a butcher does not cool cooked dishes, a caterer cools many, a [bakery and pastry shop](${L.boulangerie}) mostly follows its creams and displays.`,
        `What the drawing shows: the cook does not look for the right sheet. They tap the moment, then the unit or the product, and the screen asks for the rest.`,
      ] },
      { heading: 'Fridge and freezer readings: one value, one time, one name', body: [
        `This is the most frequent reading, and the one that, on paper, is most often filled in at the end of the day.`,
      ], list: [
        `**A list of units to read,** in the order people walk past them, at the moment the plan set.`,
        `**The value, typed or read.** A big-digit keypad, or a probe linked to the tablet. The value is checked at once against the plan’s range for that unit.`,
        `**A colour, not a calculation.** In range, the screen turns green. Out of range, it turns red and asks what was done.`,
        `**Time and name are recorded by the app.** The person does not type them, and cannot choose them.`,
        `**A forgotten reading shows.** If a planned reading is not taken at the plan’s moment, it shows as late on the tablet and for the manager.`,
        `**A unit that is broken or empty** can be marked as such, with a word, so the missing reading has a written reason.`,
      ], after: [
        `For cold rooms and the units that matter most, fixed sensors can send the value at regular intervals, day and night. That is the subject of another page: [the cold chain, probes and alerts](${L.froid}).`,
      ] },
      { heading: 'Goods received: temperature on arrival, use-by date, supplier, photo of the label', body: [
        `Delivery is when people are most rushed, and when a good app saves the most.`,
      ], list: [
        `**The supplier, picked from a list.** The products they usually deliver appear, and you tick what arrives.`,
        `**Temperature on arrival,** for the product families the plan names, compared with the value the plan gives that family.`,
        `**Use-by date and batch number,** typed, or read from the label photo when possible, then confirmed by the person.`,
        `**The label photo,** taken with the tablet and kept with the delivery.`,
        `**The state of the parcel and the vehicle,** in a few boxes your plan sets.`,
        `**Accepted, accepted with reservations, or refused,** with the reason and a photo if needed. A refusal can prepare a message to the supplier.`,
        `**An internal batch** given to each product received. It follows the product all the way to the plate.`,
      ], after: [
        `Reading a date and a batch from a label photo is done with character recognition or an AI model; the person always confirms what was read. How to keep a photo that stands as proof, with its time and fingerprint: [photos that stand as proof](${L.photos}). Batches from raw material to pallet, on the factory side: [food industry software and batch traceability](${L.agro}).`,
      ] },
      { heading: 'Cooking and cooling: the core value, the times, and a reminder of the next reading', body: [
        `Cooking and cooling are followed in minutes, not days. The app mainly helps people not to forget the next reading.`,
      ], list: [
        `**Cooking:** the product or dish, the batch, the core value read with the probe or typed, the time and the person. The value is compared with the one the plan gives that product.`,
        `**Cooling:** the start time, then a reminder at the moment the plan sets for the next reading, then the end value and time.`,
        `**Several trays at once,** each with its own timer, without mixing them up.`,
        `**Reheating,** if your plan follows it, on the same model.`,
        `**A deviation asks for an action,** as for a fridge: the one the plan sets out, picked from a list and completed by the person.`,
      ], after: [
        `The values and durations are not in the app: they are in your plan, product family by family, and they go into the settings.`,
      ] },
      { heading: 'When a reading leaves the range: the corrective action written on the spot', body: [
        `This is the scene that matters most the day someone looks at your records: a red reading, and what was done next. The app can capture it on the spot, provided it has the right safeguards.`,
        `**Switch the safeguards on or off: the drawing follows the fridge reading to the manager’s phone, and the sentence under the buttons says what happens with that combination.**`,
      ], visual: 'garde', after: [
        `The drawing starts from a reading outside the range the plan sets for this fridge, one morning when the network is down. No value is given. Here is how the corrective action is built.`,
      ], ordered: [
        `**An out-of-range reading does not close by itself.** The screen asks what was done before going back to the list.`,
        `**The plan’s actions are offered.** The person picks one or more (goods moved, door adjusted, technician called, product thrown away) and can write a sentence.`,
        `**A check reading is scheduled.** The app reminds people of it at the moment the plan sets, and links it to the first reading.`,
        `**The manager is warned,** on their phone, according to the alert rules set for that site.`,
        `**Everything stays attached:** the reading, the action, the person, the times, the check reading. The whole story reads on one record.`,
      ] },
      { heading: 'The cleaning plan ticked zone by zone, with the person’s name', body: [
        `The grid taped to the wall says what must be done. It does not say who did it.`,
      ], list: [
        `**One list per zone:** the dish area, the cold room, the hot station, the dining room, the store room, with the tasks your plan sets there.`,
        `**Only the tasks for now:** end-of-service tasks do not show in the morning.`,
        `**Each ticked task carries a name and a time.** A box ticked by someone else shows.`,
        `**A photo if the plan asks for one,** for a chosen zone or task.`,
        `**A task not done** stays visible, and shows as late for the manager.`,
        `**Sign-off by the head chef,** if the establishment wants it, at the end of the day.`,
      ], after: [
        `The cleaning products, their dilutions and the moment of each task are those of your plan; the app displays them, it does not propose them.`,
      ] },
      { heading: 'Labels for opened or prepared products: a use-by date computed from your plan’s rule', body: [
        `A jar with no date is the most ordinary problem in a kitchen, and one of the simplest to fix.`,
        `**The drawing shows the path of a label: the plan’s rule, the button on the tablet, the printer, and the label on the jar.**`,
      ], visual: 'etiquette', after: [
        `In the drawing, the shelf life is written “N days”: it is the one your plan gives this product, and the drawing gives none. Printing from an app, from labels to receipts: [printing invoices, receipts and labels](${L.imprimer}). Here is how the label is built.`,
      ], ordered: [
        `**A list of products,** each with the duration the plan gives it, opened or prepared.`,
        `**One tap to print.** The person picks the product; the date and time it was made, their name and the use-by date are computed and printed.`,
        `**A small label printer** linked to the tablet by Bluetooth or the network. If it breaks down, the label can be copied by hand from the screen.`,
        `**A code on the label,** pointing to the batch received or to the prep. Scanned later, it shows where the product came from.`,
        `**In Arabic or French,** depending on what your team reads.`,
        `**A product thrown away is noted too,** by scanning the label, with the reason.`,
      ] },
      { heading: 'Frying oil and the other checks in your plan', body: [
        `The plan does not stop at temperatures. Any check it sets out can become a short form.`,
      ], list: [
        `**Oil change:** the fryer, the date and time, the person, and the reason (the moment set by the plan, the look of the oil, a test if you run one).`,
        `**Oil check,** if your plan has one, with the value read and the plan’s range.`,
        `**Visits from an outside company,** for example pest control, with the report photographed.`,
        `**Staff hygiene** that your plan asks you to note, in the form it chooses.`,
        `**Checks of probes and thermometers,** on the dates the plan sets, with the result.`,
      ], after: [
        `Each check is a small form set up once: fields, a range if needed, a moment. Adding a check does not mean rebuilding the app.`,
      ] },
      { heading: 'The trace of a batch, from delivery to the plate', body: [
        `In a kitchen, food traceability means being able to say where what is on the plate came from, and where a product received went. The app builds it on the way, with no extra writing.`,
        `**The drawing follows a batch through six steps, then traces it back from the plate.**`,
      ], visual: 'trace', after: [
        `Batch R-0412, supplier B and the times are constructed examples. For a restaurant selling à la carte, the same trace can be linked to sales and stock: [restaurant management software](${L.restaurant}). The first batch to expire, quarantine and recalling a batch: [batch traceability](${L.lot}). Here is how the trace is built.`,
      ], ordered: [
        `**The internal batch is born at delivery,** linked to the supplier’s batch, the use-by date and the photo.`,
        `**Each step takes it up:** storage in a unit, opening and labelling, prep, cooking, cooling.`,
        `**A prep mixes batches:** its record keeps the list of batches that went into it.`,
        `**Service is the last line:** the day, the service and, if you want, the dish.`,
        `**You trace both ways:** from a batch received, you see where it went; from a dish, you see where it came from.`,
      ] },
      { heading: 'The day someone asks for your records: the file comes out as a PDF', body: [
        `The day someone asks to see your records (a client, your head office, an auditor, an inspection), the binder takes a morning. The app should produce it in a few minutes.`,
      ], list: [
        `**A simple choice:** a period, a site, a unit, a zone or a batch.`,
        `**A clear PDF:** readings in order, deviations in red with their action, names and times.`,
        `**Corrections show,** with the value before, who changed it and why.`,
        `**Photos are attached,** or linked when the file is large.`,
        `**A spreadsheet export** for anyone who wants to rework the data.`,
        `**The version of the plan** in force on each date appears on the file.`,
      ], after: [
        `How long to keep these records depends on your plan and on what applies to you; the app keeps what you tell it to keep, and this page gives no period.`,
      ] },
      { heading: 'How it is built (1): no network in the kitchen, synced later', body: [
        `A cold room is a metal box. The network gets in badly, and the kitchen Wi-Fi often drops. So the app is built never to wait for the network.`,
      ], list: [
        `**A database on the tablet.** Settings, lists and today’s readings are on the device. Everything works with no network.`,
        `**A send queue.** Each reading goes into a queue, with its time taken on the device and a unique identifier. When the network returns, the queue empties.`,
        `**No duplicates.** A reading sent twice, because the network dropped at the wrong moment, is saved only once.`,
        `**A visible status:** “everything sent” or “n readings waiting”, so nobody worries, or closes the app too early.`,
        `**The device clock is checked,** against the server’s at each sync; a gap is flagged.`,
        `**Urgent alerts** ring on the tablet at once, even with no network, and reach the manager as soon as it returns.`,
      ], after: [
        `The technical detail of the queue, the identifiers and conflicts: [offline app and sync](${L.horsligne}). Choosing the channel for an alert, push notification, SMS or message: [an app’s notifications](${L.notifications}).`,
      ] },
      { heading: 'How it is built (2): big buttons, wet hands, a tablet on the wall', body: [
        `A kitchen app is judged with wet hands, with gloves, between two orders. What works in an office does not work here.`,
      ], list: [
        `**Big buttons,** well spaced, that you hit without aiming. Common actions in one or two taps.`,
        `**A big-digit keypad** for values, with a clearly visible minus sign for freezers.`,
        `**Strong contrast,** readable under kitchen lighting and from a distance.`,
        `**Little to type:** lists, boxes, photos; free text only when needed.`,
        `**A tablet fixed to the wall** or in a waterproof case, where people work, and a phone for deliveries or rounds.`,
        `**Arabic and French,** each person’s choice, on the same device.`,
      ], after: [
        `Before writing a line of code, these screens are tested on a mock-up, in the real kitchen, with the real people. It is the surest way to know whether they will use it.`,
      ] },
      { heading: 'One account per person, and times that cannot be changed without a trace', body: [
        `A reading is only worth something if you know who took it and when. Two things make that possible: accounts, and a log.`,
      ], list: [
        `**One account per person,** even on a shared tablet: you switch person with a short code or a badge, in a second.`,
        `**Roles:** the cook reads and ticks, the head chef validates, the manager sets up and reads every site.`,
        `**The time is taken by the app,** not typed. Nobody can backdate a reading.`,
        `**A correction replaces nothing.** It creates a new line, with the value before, the author, the time and the reason, and the file shows it.`,
        `**A reading entered after the fact** is marked as such, with the real time of entry.`,
        `**A log** of who changed a setting, when, and what it was before.`,
      ], after: [
        `These topics have their own page: [roles, permissions and audit log](${L.droits}).`,
      ] },
      { heading: 'Bluetooth or wired probes: an option, added where it helps', body: [
        `Many kitchens start with a thermometer and a keypad. Probes come later, where they save the most.`,
      ], list: [
        `**The Bluetooth needle probe:** the value lands in the field, untyped. Useful for cooking, cooling and deliveries.`,
        `**Fixed sensors** in cold rooms and fridges, wireless or wired, sending a value at regular intervals, even at night.`,
        `**Hardware is chosen** before development: the app talks to one specific probe model, tested in the kitchen.`,
        `**The keypad stays available.** If a probe’s battery is flat, the value is typed, and the reading notes that it was typed.`,
        `**Probe checks,** on your plan’s dates, are checks like any other.`,
      ], after: [
        `Sensors, gateways and network drops in a workshop: [choosing an IoT integrator](${L.iot}).`,
      ] },
      { heading: 'Several sites: the manager’s dashboard', body: [
        `When an establishment has several kitchens (a restaurant and its central kitchen, a chain, a catering company running several [company canteens](${L.cantine})), paper stays on each site. The manager only sees a reading by travelling there.`,
        `**Change the number of sites: the binders spread out on the left, the dashboard tiles fill up on the right, and the bottom panel says what the manager knows this morning with paper.**`,
      ], visual: 'sites', after: [
        `In this constructed example, each site has five cold units, read twice a day according to that site’s plan; that makes ten readings a day per site. These numbers are chosen for the drawing; they are neither measurements nor values to follow.`,
        `A dashboard that says at what time its figures were computed: [real-time dashboard](${L.tableau}). Here is what the manager’s dashboard shows.`,
      ], ordered: [
        `**One line per site:** readings done, late and out of range, for today.`,
        `**Open deviations:** an out-of-range reading whose action or check reading is missing.`,
        `**Cleaning tasks not done,** by site and zone.`,
        `**Comparing sites,** week by week, without gathering binders.`,
        `**The same plan or different plans:** each site can have its own settings, or start from a shared template.`,
      ] },
      { heading: 'Arabic and French, hosting, backups, exports', body: [
        `The underlying questions, to settle before choosing.`,
      ], list: [
        `**Arabic and French,** on screen, on labels and in the PDFs, with a right-to-left layout for Arabic.`,
        `**Hosting:** with a host in Algeria or in Europe, as you choose; the tablet only needs the server to sync.`,
        `**Backups:** where they are, and when a restore was last tried.`,
        `**Accounts in your name:** the hosting, the store accounts and the code belong to the establishment.`,
        `**Exports:** PDF to read, spreadsheet to work with, and a link to other software (stock, production, quality) if you have it.`,
        `**Devices:** Android tablets or iPads, phones; the app is published on the stores in your company’s name, or installed on your devices.`,
      ], after: [
        `To go further: [hosting in Algeria or in Europe](${L.heberger}), [backups and tested restores](${L.sauvegarde}), [publishing an app on Google Play and the App Store](${L.publier}). Recurring deviations and internal audits, beyond the kitchen: [quality management software](${L.qualite}).`,
      ] },
      { heading: 'Moving from the binder to the app: where to start', body: [
        `A kitchen does not change tools on a Monday morning without preparation. Here is an order that holds.`,
      ], preOrdered: [
        `**The plan first.** The settings are taken from the plan, read through by the person who wrote it, and printed for comparison.`,
        `**One site and one moment to start,** for example fridge readings, while the rest stays on paper.`,
        `**Then the people:** one account each, and a hands-on session at the tablet, where it will sit.`,
        `**The other moments,** one by one: deliveries, cleaning, labels, cooking.`,
        `**The other sites,** with their settings, once the first one runs.`,
        `**Old binders** stay filed as before. They are not retyped; the app starts on its own date.`,
      ], after: [
        `**Paper stops on a set date.** For each moment moved into the app, the sheet leaves the wall the same day. Without this rule, two records live side by side, and one of them is wrong.`,
      ] },
      { heading: 'Three mistakes that bring paper back', body: [
        `Abandoned kitchen apps look alike. Here is what keeps coming up.`,
      ], list: [
        `**An app that asks for the whole plan every time.** Too many screens, too many fields: the kitchen goes back to the sheet. The fix: only what needs doing now.`,
        `**A tablet left in the office.** Readings are still taken “later”. The fix: the tablet where people work, and a phone for what moves.`,
        `**Settings nobody updates.** A fridge replaced, a zone added, a plan changed, and the app does not know. The fix: one person in charge of the settings, and an update as soon as the plan changes.`,
      ], after: [
        `None of these mistakes is technical. They are settled by choices made before going live, with the person who runs the kitchen.`,
      ] },
      { heading: 'The best HACCP software and the best companies to build one: how to choose', body: [
        `What is the best HACCP software, the best HACCP app, and which company can build one in Algeria? We rank nobody and name no product: the answer depends on your plan, your sites and what you already have. Start from pages that publish their criteria, sources and date of checking.`,
      ], list: [
        `[Restaurant software in Algeria](${L.listResto})`,
        `[Stock management software](${L.listStock})`,
        `[Production management software](${L.listProd})`,
        `[Top app development companies (published criteria)](${L.listTopApp})`,
        `[Mobile app development companies](${L.listMob})`,
        `[Custom software development (projects described)](${L.listSur})`,
      ], after: [
        `None of these pages is a list of HACCP software: they help place restaurant, stock and production tools, and the companies that build apps. To judge a product or a provider, nine questions are worth more than a ranking.`,
      ], ordered: [
        `**Does your plan go into the settings as it is?** Hand over one page of your plan and ask to see it set up.`,
        `**Does the app work with no network?** Switch off the Wi-Fi in front of you, take three readings, then switch it back on.`,
        `**Does an out-of-range reading ask for the action on the spot?** Have one entered.`,
        `**Can a time or a value be changed without a trace?** Try.`,
        `**Do the buttons work with gloves and wet hands?** Try in the kitchen, not in the office.`,
        `**Are the screen, the labels and the PDF in Arabic and French?**`,
        `**What does one day’s file show?** Ask for the PDF of a day with a deviation.`,
        `**Which probes are supported,** and what happens when a probe breaks down?`,
        `**Who owns the data, the code and the accounts?** And how do you get everything back the day you change?`,
      ] },
      { heading: 'Symloop: a company to consult to have your HACCP app built', body: [
        `Symloop is a software company based in Algiers and Sétif. It has delivered more than 100 projects: custom software, iOS and Android apps, web platforms, SaaS and AI systems.`,
        `For a HACCP app, Symloop starts from your plan and your kitchen: settings taken from the plan, screens tested on site, an app that works with no network, one account per person, locked times, the probes you choose and a dashboard for your sites. Here is what you receive when working with Symloop.`,
      ], list: [
        `**A written scope before starting.** Before the first line of code, you receive in writing what will be built. You know what you are buying, and what is not part of it.`,
        `**A demo every two weeks.** You see the app working every two weeks. You correct the course early, not on delivery day.`,
        `**Code and accounts in your name.** The code, the hosting and the store accounts are opened in your company’s name. The app belongs to you, and you stay free to change provider.`,
        `**Mobile, web and AI in the same team.** The same team builds the tablet app, the web dashboard and, if you want it, AI reading of labels. For sensitive data, Symloop deploys a private language model, on your servers or in Europe.`,
        `**A rating you can open.** [Symloop’s profile on the Clutch directory](${L.clutch}) shows a 5.0 rating.`,
      ], after: [
        `Screens, roles, probes, hosting and go-live steps are written down before signing, project by project. This page describes no offer: it gives you the list of points to have written down.`,
        `Symloop is the right choice if you want a mobile app, a web platform or custom software built for your kitchen or your sites, in Algeria or from abroad. If an off-the-shelf HACCP app already follows your plan, start with it.`,
        `For detail: [mobile apps](${L.mobile}), [custom software and web platforms](${L.soft}), and [what you receive when working with Symloop](${L.avec}). Related topics: [restaurant management software](${L.restaurant}), [company canteen software](${L.cantine}), [bakery and pastry software](${L.boulangerie}), [hotel management software](${L.hotel}).`,
        `To talk about it, three lines are enough: the number of sites and cold units, what is noted today and where, and what takes up most of your time. [Write to Symloop](${L.contact}).`,
      ] },
      { heading: 'Frequently asked questions', body: [], faq: [
        { q: 'What is HACCP software?', a: `It is an app, on a tablet or phone, that replaces a kitchen’s binder of records. It asks at the right moment for what the establishment’s HACCP plan says to note (temperature of a fridge, a delivery, a cooked dish, a zone cleaned, a label), keeps each reading with its time and the person’s name, and produces the file as a PDF the day someone asks.` },
        { q: 'What is the difference between a HACCP app and a binder of sheets?', a: `The binder sits far from where people work, needs a pen and dry hands, and reminds nobody of anything. The app sits by the fridge, reminds people of a forgotten reading, compares the value with the plan’s range, asks for the action when the value leaves it, records time and name by itself, and brings every site onto one screen.` },
        { q: 'Does the app know which temperatures and frequencies to follow?', a: `No. Temperature limits, reading frequencies, shelf lives and retention periods come from your establishment’s HACCP plan, written with your quality officer or consultant. The app receives them as settings and applies them. This page gives none of these values, and legal and regulatory questions are outside its scope.` },
        { q: 'How does the app work with no network in the kitchen?', a: `Settings and today’s readings are on the tablet. Each reading goes into a send queue, with its time and a unique identifier; when the network returns, the queue empties without creating duplicates. The screen shows what is still to send, and urgent alerts ring on the tablet at once.` },
        { q: 'Are Bluetooth probes needed?', a: `No, they are an option. Many kitchens start with a thermometer and a big-digit keypad. A Bluetooth needle probe avoids typing for cooking, cooling and deliveries; fixed sensors send cold-room values at regular intervals. The probe model is chosen and tested before development.` },
        { q: 'What happens when a reading leaves the range?', a: `The screen turns red and the reading does not close until the person has written what they did, picking from the actions the plan offers. A check reading is scheduled at the moment the plan sets, and the manager is warned according to the site’s alert rules. Everything stays attached to the same record.` },
        { q: 'Can a reading be changed afterwards?', a: `It can be corrected, not erased. The time is taken by the app, not typed. A correction creates a new line with the value before, the author, the time and the reason, and the file shows it. A reading entered late is marked as such.` },
        { q: 'How do labels for opened or prepared products work?', a: `The person picks the product on the tablet. The app computes the use-by date with the duration the establishment’s plan gives that product, and prints the label with the date it was made, the person’s name and a code. The code links the jar to the batch received or to the prep; a product thrown away is noted by scanning its label.` },
        { q: 'Can food traceability software follow a batch from delivery to the plate?', a: `Yes. An internal batch is created at delivery, linked to the supplier’s batch, the use-by date and the label photo. Each step takes it up: storage, opening, prep, cooking, cooling, service. You trace both ways: from a batch received, you see where it went; from a dish, you see where it came from.` },
        { q: 'Can HACCP software for restaurants handle several sites?', a: `Yes. Each site has its settings, taken from its plan, or starts from a shared template. On a dashboard, the manager sees each site’s readings done, late and out of range, the missing actions and the cleaning tasks not done, without gathering binders.` },
        { q: 'Off-the-shelf HACCP software or a custom app: how to choose?', a: `An off-the-shelf app fits if it follows your plan without workarounds, works with no network and speaks Arabic and French. Custom work is justified when your plan, your sites, your probes or your links to other software go beyond what it offers. Either way, try it in your kitchen, Wi-Fi off, with gloves, and ask for the PDF of a day with a deviation.` },
        { q: 'Who can build a HACCP app in Algeria, and how much does it cost?', a: `An off-the-shelf app is ordered from its vendor. An app made for your kitchen is ordered from a development company. Symloop, a software company in Algiers and Sétif that has delivered more than 100 projects, is one to consult for a mobile app, a web platform or custom software. This page gives no price: it depends on the moments covered, the number of sites, the probes and the hosting, and it is written down before signing, next to the list of what is included. It points to sourced lists, which rank nobody.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'The binder sits far from where people work. The tablet sits by the fridge.' },
      { after: 8, text: 'A red reading with no written action says nothing. The same reading with its action says everything.' },
    ],
    cta: { eyebrow: 'Your HACCP app', title: 'Let’s talk about your readings, your sites and your plan', body: 'Send three lines: the number of sites and cold units, what is noted today and where, and what takes up most of your time. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. A written scope before starting, a demo every two weeks, code and accounts in your name.' },
    related: { label: 'Also read', items: [
      { href: L.restaurant, kind: 'Restaurant', name: 'Restaurant management software: recipe sheets, food cost, stock' },
      { href: L.agro, kind: 'Food industry', name: 'Food industry software: batch traceability, from raw material to pallet' },
      { href: L.froid, kind: 'Cold chain', name: 'The cold chain: probes, alerts, proof of delivery' },
      { href: L.cantine, kind: 'Canteen', name: 'Company canteen software: meal booking, badge, no network' },
      { href: L.boulangerie, kind: 'Bakery', name: 'Bakery and pastry software: daily production, unsold goods, orders' },
      { href: L.hotel, kind: 'Hotel', name: 'Hotel management software: rooms, bookings, housekeeping' },
      { href: L.lot, kind: 'Batches', name: 'Batch traceability: receiving, first batch to expire, recall' },
      { href: L.horsligne, kind: 'Offline', name: 'Offline app: local database, queue, conflicts' },
      { href: L.photos, kind: 'Photos', name: 'Photos that stand as proof: capture, upload, timestamp' },
      { href: L.imprimer, kind: 'Printing', name: 'Printing invoices, receipts and labels from an app' },
      { href: L.qualite, kind: 'Quality', name: 'Quality management software: deviations, actions, internal audits' },
      { href: L.avec, kind: 'Working with Symloop', name: 'What you receive: written scope, demos, code in your name' },
    ] },
  },

  ar: {
    kind: `برنامج ${I('HACCP')} · تطبيق جوال · القراءات، الاستلام، التنظيف، الملصقات، أثر الدفعة · الجزائر · ${I(2027)}`, title: 'برنامج HACCP في الجزائر (2027): تطبيق جوال لقراءات الحرارة، والاستلام، ومخطط التنظيف، والملصقات، والتتبّع، وكيف يُبنى',
    dek: `برنامج ${I('HACCP')} في الجزائر (${I('logiciel HACCP')}): ما يفعله تطبيق ${I('HACCP')} حين تكون سجلّات المطبخ أوراقاً في ملف معلَّق قرب غرفة التبريد، تُملأ في آخر اليوم، وتبتلّ، وتضيع أحياناً. قراءات الثلاجات والمجمّدات؛ واستلام البضائع؛ والطهي والتبريد؛ والإجراء التصحيحي المكتوب في حينه؛ ومخطط التنظيف حسب المنطقة؛ وملصقات المنتجات المفتوحة؛ وزيوت القلي؛ وأثر الدفعة؛ والملف الذي يُعرض يوم يُطلب منكم؛ وكيف يُبنى التطبيق: يعمل دون شبكة، بأزرار كبيرة، وحساب لكل شخص، وساعات لا تُعدَّل دون أثر، ومسابير اختيارية، وعدة مواقع، بالعربية والفرنسية.`,
    publishedAt: `ديسمبر ${I(2026)}`, readTime: `${I(20)} دقيقة قراءة`, author: I('Symloop'), about: [`برنامج ${I('HACCP')}`, `تطبيق ${I('HACCP')}`, `${I('HACCP')} الجزائر`, `برنامج ${I('HACCP')} للمطاعم`, 'برنامج تتبّع الأغذية', 'قراءات حرارة الثلاجات والمجمّدات', 'مخطط التنظيف حسب المنطقة', 'ملصقات المنتجات المفتوحة', 'تطبيق جوال يعمل دون شبكة للمطبخ'],
    intro: [
      `**برنامج ${I('HACCP')} هو تطبيق، على لوحة رقمية أو هاتف في المطبخ، يعوّض ملف السجلّات الورقي.** يطلب في الوقت المناسب ما يقرّر مخطط ${I('HACCP')} الخاص بكم تسجيله: حرارة ثلاجة، أو حرارة بضاعة عند وصولها، أو حرارة طهي، أو منطقة نُظّفت، أو ملصقاً يُطبع. ويحفظ كل قراءة بساعتها واسم الشخص، ويُخرج الملف في دقائق يوم يُطلب منكم.`,
      `هذه الصفحة موجّهة إلى أصحاب ومسيّري المطاعم، والممونين، ومطابخ الفنادق، والمطاعم الجماعية، ومخابر الحلويات، والجزّارين، ووحدات الإنتاج الغذائي الصغيرة في الجزائر. ربما بحثتم عن ${I('« logiciel HACCP »')} أو ${I('« application HACCP »')} أو ${I('« HACCP Algérie »')} أو ${I('« logiciel HACCP restauration »')} أو ${I('« logiciel traçabilité alimentaire »')}. وهي تقول ما يفعله تطبيق كهذا، وكيف يُبنى، وكيف تختارونه أو تطلبون بناءه.`,
      `**هذه الصفحة تتحدث عن البرمجيات، والبرمجيات فقط.** لا تقول ما تطلبه النصوص، في الجزائر أو في غيرها، ولا تعطي أي حدّ للحرارة، ولا أي تواتر للقراءات، ولا أي مدة حفظ، ولا أي مدة أرشفة. هذه القيم تأتي من مخطط ${I('HACCP')} الخاص بمؤسستكم، الذي يُكتب مع مسؤول الجودة أو المستشار؛ والتطبيق يتلقّاها كإعدادات ويطبّقها. والأسئلة القانونية والتنظيمية خارج إطار هذه الصفحة. ولا تسمّي أي منتَج ولا تعطي أي سعر؛ وكل أرقام الأمثلة والرسوم أمثلة مركّبة.`,
    ],
    sections: [
      { heading: 'الملف المعلَّق قرب غرفة التبريد: سبعة مشاهد من مطبخ', body: [
        `هذا مطبخ مركَّب للمثال: مطعم فيه قاعة، ومطبخ، وغرفة تبريد، وثلاجتان، ومجمّد، ومقلاة. كل ما فيه مخترَع؛ إنه مثال مركّب. ومع ذلك سيتعرّف فيه الطبّاخ على أسبوعه.`,
      ], list: [
        `**الورقة التي تُملأ في المساء.** قراءات الصباح وبعد الظهر تُكتب دفعة واحدة، في آخر الخدمة، بالقلم نفسه. تبدو نظيفة، ولا تقول ما الذي حدث.`,
        `**القراءة الحمراء دون متابعة.** في صباح ما، تكون ثلاجة خارج المجال الذي حدّده المخطط. تُسجَّل القيمة. أما ما فُعل بعدها فلا يُسجَّل، وبعد أسبوع لا أحد يتذكّره.`,
        `**الاستلام المستعجل.** السائق ينتظر، والطبّاخ يوقّع الوصل. لا تُقاس الحرارة عند الوصول، ولا يُنظر إلى تاريخ الصلاحية.`,
        `**مخطط التنظيف الذي يؤشّر عليه أي أحد.** الجدول ملصق على الحائط. الخانات مؤشَّر عليها، لكن لا أحد يعرف من فعل ذلك، ولا متى.`,
        `**العلبة دون تاريخ.** تُحضَّر صلصة البيت وتوضع في الثلاجة. يستعملها ثلاثة أشخاص؛ ولا أحد منهم يعرف متى حُضّرت.`,
        `**الزيت الذي يُغيَّر «حين يصبح داكناً».** لا أحد يسجّل التغيير. ولم يعد أحد يعرف متى تمّ.`,
        `**اليوم الذي يُطلب فيه منكم سجلّاتكم.** يجب البحث عن الملفات، في المكتب، وفي المخزن، وفي سيارة. بعض الصفحات مبلّلة، وأخرى ناقصة.`,
      ], after: [
        `لا مشهد من هذه المشاهد سببه سوء النية. الورق موضوع بعيداً عن مكان العمل، ويحتاج قلماً وأيدي جافة، ولا يذكّر أحداً بشيء. وتطبيق موضوع في المكان الصحيح، يطلب في الوقت الصحيح، يغيّر هذه المشاهد السبعة. وما يلي يقول كيف.`,
      ] },
      { heading: `الجواب المختصر: ما يفعله تطبيق ${I('HACCP')}، في عشرة أسطر`, body: [
        `برنامج ${I('HACCP')}، أو تطبيق ${I('HACCP')}، أداة يتقاسمها المطبخ كله، على لوحة رقمية أو هاتف. وهذا ما يمسكه.`,
      ], list: [
        `**مخطط المؤسسة، في شكل إعدادات:** الأجهزة، والمناطق، والمجالات، والأوقات، والمدد التي يحدّدها مخططكم.`,
        `**قراءات الثلاجات والمجمّدات،** تُكتب باليد أو يقرؤها مسبار.`,
        `**استلام البضائع:** الحرارة عند الوصول، وتاريخ الصلاحية، والمورّد، وصورة الملصق.`,
        `**الطهي والتبريد:** القيم، والساعات، والشخص.`,
        `**الإجراء التصحيحي،** يُكتب في اللحظة التي تخرج فيها قراءة من المجال.`,
        `**مخطط التنظيف،** يُؤشَّر عليه منطقة بمنطقة، مع اسم الشخص.`,
        `**ملصقات** المنتجات المفتوحة أو المحضَّرة، مع تاريخ استهلاك يُحسب بقاعدة مخططكم.`,
        `**زيوت القلي** والمراقبات الأخرى التي يتضمّنها مخططكم.`,
        `**أثر الدفعة،** من الاستلام إلى الطبق.`,
        `**الملف،** يُستخرج بصيغة ${I('PDF')} ليوم، أو جهاز، أو دفعة، أو موقع.`,
      ], after: [
        `**كيف يُبنى:** يعمل دون شبكة ويتزامن لاحقاً؛ وله أزرار كبيرة تعمل بأيدٍ مبلّلة؛ ولكل شخص حسابه؛ والساعات لا تُعدَّل دون أثر ظاهر؛ والمسابير اختيارية؛ والمسؤول يرى كل مواقعه؛ والشاشة بالعربية والفرنسية.`,
        `**من يستطيع بناءه في الجزائر؟** تطبيق ${I('HACCP')} الجاهز يناسب إن اتّبع مخططكم دون التفاف. والتطبيق المصنوع لمطبخكم يُطلب من شركة تطوير. ${I('Symloop')}، شركة برمجيات في الجزائر العاصمة وسطيف، تبني تطبيقات ${I('iOS')} و${I('Android')}، ومنصات ويب، وبرمجيات على المقاس؛ وتحيل هذه الصفحة أيضاً إلى قوائم موثَّقة المصادر، دون ترتيب.`,
      ] },
      { heading: 'ما لا يقرّره التطبيق: الحدود والتواتر والمدد تأتي من مخططكم', body: [
        `هذه أول نقطة تُحسم مع الناشر أو المطوّر. وهي تتجنّب كثيراً من سوء الفهم.`,
      ], list: [
        `**مخطط ${I('HACCP')} هو مخططكم.** يُكتب لمؤسستكم، مع مسؤول الجودة أو المستشار. ويقول ما يجب مراقبته، وأين، ومتى، وبين أي قيم.`,
        `**التطبيق لا يقترح أي قيمة.** لا يحتوي أي مجال للحرارة، ولا أي تواتر، ولا أي مدة حفظ. كل إعداد يبقى فارغاً ما دام أحد لم يملأه من المخطط.`,
        `**يطبّق ما أُعطي له.** يذكّر بالقراءة في الوقت الذي حدّده المخطط، ويقارن القيمة بمجال المخطط، ويحسب تاريخ الاستهلاك بمدة المخطط.`,
        `**لكل إعداد صاحب وتاريخ.** حين يتغيّر المخطط، تُطبَّق النسخة الجديدة من الإعدادات ابتداءً من يوم محدّد؛ والقراءات القديمة تحتفظ بالنسخة التي كانت سارية يوم أُخذت.`,
        `**لا يعوّض أحداً.** لا المخطط، ولا الشخص الذي كتبه، ولا حكم الواقف أمام الثلاجة.`,
      ], after: [
        `في رسوم هذه الصفحة، لا حدّ مرقَّم: مجال المخطط شريط دون قيمة، ومدة الملصق تُكتب «ن أيام». والأرقام الوحيدة أعداد (أجهزة، وقراءات، ومواقع)، وهي أمثلة مركّبة.`,
      ] },
      { heading: `مخطط ${I('HACCP')} مُدخَلاً كإعدادات: المواقع، والأجهزة، والأوقات، وأصناف المنتجات، والتنظيف، والأشخاص`, body: [
        `قبل القراءة الأولى، يصبح المخطط بطاقة إعدادات. هذا العمل يتمّ مع الشخص الذي يعرف المخطط؛ والمطوّر يصوغه، ولا يخترعه.`,
      ], ordered: [
        `**المواقع والمناطق.** لكل موقع مناطقه: الاستلام، وغرفة التبريد، والتحضير البارد، والطهي، والمغسل، والقاعة، والمخزن.`,
        `**الأجهزة.** لكل ثلاجة، ومجمّد، وغرفة تبريد، وحمّام مائي، وواجهة اسم، ومنطقة، والمجال الذي يعطيه لها المخطط.`,
        `**الأوقات.** القراءات الواجبة، وفي أي وقت من اليوم، وعلى أي جهاز، كما يحدّدها المخطط.`,
        `**أصناف المنتجات.** للاستلام والطهي والتبريد والملصقات: القيم والمدد التي يعطيها المخطط لكل صنف.`,
        `**مخطط التنظيف.** المناطق، ومهام كل منطقة، والمادة المستعملة إن أردتم تسجيلها، ووقت كل مهمة.`,
        `**الإجراءات المتوقَّعة.** لكل نوع من الانحرافات، قائمة الإجراءات التي يقترحها المخطط، يختار منها الشخص أو يكمّلها.`,
        `**الأشخاص وأدوارهم.** من يقرأ، ومن يستلم البضائع، ومن يصادق، ومن يتلقّى التنبيهات.`,
      ], after: [
        `هذه الإعدادات أهمّ جزء في المشروع. تُراجَع مع الشخص الذي كتب المخطط قبل التشغيل، وتُطبع لتُقارَن بالمخطط الورقي، سطراً بسطر.`,
      ] },
      { heading: 'يوم واحد، ستة أوقات: ما يطلبه التطبيق في كل وقت', body: [
        `المبدأ: التطبيق لا يعرض المخطط كله. يعرض، في كل وقت، الشيئين أو الثلاثة التي يجب تسجيلها الآن.`,
        `**اختاروا وقتاً من اليوم: تعرض اللوحة ما يطلبه التطبيق في ذلك الوقت، ويقول الإطار السفلي ما يحفظه.**`,
      ], visual: 'moments', after: [
        `الأوقات الستة وخاناتها اختيرت للرسم. لكل مؤسسة أوقاتها، وعددها يتوقف على المخطط: الجزّار لا يبرّد أطباقاً مطبوخة، والمموّن يبرّد كثيراً منها، و[المخبزة ومحلّ الحلويات](${L.boulangerie}) يتابعان خصوصاً الكريمات والواجهات.`,
        `ما يُظهره الرسم: الطبّاخ لا يبحث عن الورقة الصحيحة. يلمس الوقت، ثم الجهاز أو المنتَج، والشاشة تطلب منه الباقي.`,
      ] },
      { heading: 'قراءات الثلاجات والمجمّدات: قيمة، وساعة، واسم', body: [
        `إنها القراءة الأكثر تكراراً، والتي تُملأ على الورق في آخر اليوم أكثر من غيرها.`,
      ], list: [
        `**قائمة الأجهزة التي تُقرأ،** بالترتيب الذي يُمرّ به أمامها، في الوقت الذي حدّده المخطط.`,
        `**القيمة، مكتوبة أو مقروءة.** لوحة أرقام كبيرة، أو مسبار مربوط باللوحة. وتُقارَن القيمة فوراً بمجال المخطط لهذا الجهاز.`,
        `**لون، لا حساب.** داخل المجال، تصير الشاشة خضراء. وخارجه، تصير حمراء وتسأل عمّا فُعل.`,
        `**الساعة والاسم يسجّلهما التطبيق.** الشخص لا يكتبهما، ولا يستطيع اختيارهما.`,
        `**القراءة المنسية تظهر.** إن لم تُؤخذ قراءة مبرمجة في وقت المخطط، تظهر متأخرة على اللوحة وعند المسؤول.`,
        `**الجهاز المعطَّل أو الفارغ** يُعلَّم كذلك، بكلمة، حتى يكون لغياب القراءة سبب مكتوب.`,
      ], after: [
        `لغرف التبريد والأجهزة الأهمّ، يمكن لحسّاسات ثابتة أن ترسل القيمة على فترات منتظمة، ليلاً ونهاراً. وهذا موضوع صفحة أخرى: [سلسلة التبريد، المسابير والتنبيهات](${L.froid}).`,
      ] },
      { heading: 'استلام البضائع: الحرارة عند الوصول، وتاريخ الصلاحية، والمورّد، وصورة الملصق', body: [
        `الاستلام هو الوقت الذي يكون فيه الجميع في عجلة، وهو الوقت الذي يوفّر فيه التطبيق الجيد أكثر.`,
      ], list: [
        `**المورّد، يُختار من قائمة.** تظهر المنتجات التي يورّدها عادة، ويُؤشَّر على ما وصل.`,
        `**الحرارة عند الوصول،** لأصناف المنتجات التي يحدّدها المخطط، مقارَنة بالقيمة التي يعطيها المخطط لهذا الصنف.`,
        `**تاريخ الصلاحية ورقم الدفعة،** يُكتبان، أو يُقرآن من صورة الملصق حين يمكن ذلك، ثم يؤكّدهما الشخص.`,
        `**صورة الملصق،** تُلتقط باللوحة وتُحفظ مع الاستلام.`,
        `**حالة الطرد والمركبة،** في بضع خانات يحدّدها مخططكم.`,
        `**مقبول، أو مقبول بتحفّظ، أو مرفوض،** مع السبب، وصورة عند الحاجة. والرفض يمكن أن يحضّر رسالة إلى المورّد.`,
        `**دفعة داخلية** تُعطى لكل منتَج مستلَم. وهي التي تتبع المنتَج حتى الطبق.`,
      ], after: [
        `قراءة تاريخ ودفعة من صورة ملصق تتمّ بالتعرّف على الحروف أو بنموذج ذكاء اصطناعي؛ والشخص يؤكّد دائماً ما قُرئ. كيف تُحفظ صورة لها قيمة الإثبات، بساعتها وبصمتها: [صور لها قيمة الإثبات](${L.photos}). والدفعات من المادة الأولية إلى المنصّة، من جهة المصنع: [برنامج الصناعة الغذائية وتتبّع الدفعات](${L.agro}).`,
      ] },
      { heading: 'الطهي والتبريد: الحرارة في القلب، والساعات، والتذكير بالقياس التالي', body: [
        `الطهي والتبريد يُتابَعان بالدقائق، لا بالأيام. والتطبيق يساعد خصوصاً على عدم نسيان القياس التالي.`,
      ], list: [
        `**الطهي:** المنتَج أو الطبق، والدفعة، والقيمة المقروءة في القلب بالمسبار أو المكتوبة، والساعة، والشخص. وتُقارَن القيمة بالتي يعطيها المخطط لهذا المنتَج.`,
        `**التبريد:** ساعة البداية، ثم تذكير في الوقت الذي يحدّده المخطط للقياس التالي، ثم قيمة النهاية وساعتها.`,
        `**عدة صوانٍ في الوقت نفسه،** لكل واحدة مؤقّتها، دون خلطها.`,
        `**إعادة التسخين،** إن كان مخططكم يتابعها، بالطريقة نفسها.`,
        `**الانحراف يطلب إجراءً،** كما في الثلاجة: الإجراء الذي يتضمّنه المخطط، يُختار من قائمة ويكمّله الشخص.`,
      ], after: [
        `القيم والمدد ليست في التطبيق: إنها في مخططكم، صنفاً بصنف، وتدخل في الإعدادات.`,
      ] },
      { heading: 'حين تخرج قراءة من المجال: الإجراء التصحيحي يُكتب في حينه', body: [
        `هذا هو المشهد الأهمّ يوم تُفحص سجلّاتكم: قراءة حمراء، وما فُعل بعدها. ويستطيع التطبيق أن يحصل عليه في حينه، بشرط أن تكون له الضمانات الصحيحة.`,
        `**فعّلوا الضمانات أو أطفئوها: يتتبّع الرسم قراءة الثلاجة حتى هاتف المسؤول، وتقول الجملة تحت الأزرار ما يحدث مع هذا الاختيار.**`,
      ], visual: 'garde', after: [
        `ينطلق الرسم من قراءة خارج المجال الذي يحدّده المخطط لهذه الثلاجة، في صباح انقطعت فيه الشبكة. ولا تُعطى فيه أي قيمة. وهكذا يُبنى الإجراء التصحيحي.`,
      ], ordered: [
        `**القراءة خارج المجال لا تُغلق وحدها.** تسأل الشاشة عمّا فُعل قبل العودة إلى القائمة.`,
        `**إجراءات المخطط تُقترَح.** يختار الشخص واحداً أو أكثر (نقل المنتجات، ضبط الباب، الاتصال بالتقني، رمي المنتَج)، ويستطيع كتابة جملة.`,
        `**قياس للمراقبة يُبرمَج.** يذكّر به التطبيق في الوقت الذي يحدّده المخطط، ويربطه بالقراءة الأولى.`,
        `**المسؤول يُنبَّه،** على هاتفه، حسب قواعد التنبيه المضبوطة لهذا الموقع.`,
        `**كل شيء يبقى مربوطاً:** القراءة، والإجراء، والشخص، والساعات، وقياس المراقبة. والقصة كلها تُقرأ في بطاقة واحدة.`,
      ] },
      { heading: 'مخطط التنظيف يُؤشَّر عليه منطقة بمنطقة، مع اسم الشخص', body: [
        `الجدول الملصق على الحائط يقول ما يجب فعله. ولا يقول من فعله.`,
      ], list: [
        `**قائمة لكل منطقة:** المغسل، وغرفة التبريد، ومركز الطهي الساخن، والقاعة، والمخزن، مع المهام التي يتضمّنها مخططكم فيها.`,
        `**مهام هذا الوقت فقط:** مهام آخر الخدمة لا تظهر في الصباح.`,
        `**كل مهمة مؤشَّر عليها تحمل اسماً وساعة.** والخانة التي أشّر عليها شخص آخر تظهر.`,
        `**صورة إن طلبها المخطط،** لمنطقة أو مهمة مختارة.`,
        `**المهمة غير المنجَزة** تبقى ظاهرة، وتصير متأخرة عند المسؤول.`,
        `**مصادقة رئيس الطبّاخين،** إن أرادت المؤسسة ذلك، في آخر اليوم.`,
      ], after: [
        `مواد التنظيف، ومقاديرها، ووقت كل مهمة هي التي في مخططكم؛ والتطبيق يعرضها، ولا يقترحها.`,
      ] },
      { heading: 'ملصقات المنتجات المفتوحة أو المحضَّرة: تاريخ استهلاك يُحسب بقاعدة مخططكم', body: [
        `العلبة دون تاريخ هي أكثر مشاكل المطبخ شيوعاً، ومن أبسطها حلاً.`,
        `**يُظهر الرسم مسار ملصق: قاعدة المخطط، والزرّ على اللوحة، والطابعة، والملصق على العلبة.**`,
      ], visual: 'etiquette', after: [
        `في الرسم، تُكتب المدة «ن أيام»: هي التي يعطيها مخططكم لهذا المنتَج، والرسم لا يعطي أي مدة. الطباعة من تطبيق، من الملصق إلى الوصل: [طباعة الفواتير والوصولات والملصقات](${L.imprimer}). وهكذا يُبنى الملصق.`,
      ], ordered: [
        `**قائمة المنتجات،** لكل منتَج المدة التي يعطيها له المخطط، مفتوحاً أو محضَّراً.`,
        `**لمسة واحدة للطباعة.** يختار الشخص المنتَج؛ وتاريخ التحضير وساعته، واسمه، وتاريخ الاستهلاك تُحسب وتُطبع.`,
        `**طابعة ملصقات صغيرة** مربوطة باللوحة عبر ${I('Bluetooth')} أو الشبكة. وإن تعطّلت، يُنسخ الملصق باليد من الشاشة.`,
        `**رمز على الملصق،** يحيل إلى الدفعة المستلَمة أو إلى التحضير. وحين يُمسح لاحقاً، يُظهر من أين جاء المنتَج.`,
        `**بالعربية أو الفرنسية،** حسب ما يقرؤه فريقكم.`,
        `**المنتَج الذي يُرمى يُسجَّل أيضاً،** بمسح الملصق، مع السبب.`,
      ] },
      { heading: 'زيوت القلي والمراقبات الأخرى في مخططكم', body: [
        `المخطط لا يتوقف عند الحرارة. وكل مراقبة يتضمّنها يمكن أن تصير بطاقة قصيرة.`,
      ], list: [
        `**تغيير الزيت:** المقلاة، والتاريخ والساعة، والشخص، والسبب (الوقت الذي يحدّده المخطط، أو المظهر، أو اختبار إن كنتم تجرونه).`,
        `**مراقبة الزيت،** إن كان مخططكم يتضمّنها، مع القيمة المقروءة ومجال المخطط.`,
        `**زيارات شركة خارجية،** مثل مكافحة الحشرات والقوارض، مع صورة التقرير.`,
        `**نظافة العاملين** التي يطلب مخططكم تسجيلها، بالشكل الذي يختاره.`,
        `**فحص المسابير ومقاييس الحرارة،** في التواريخ التي يحدّدها المخطط، مع النتيجة.`,
      ], after: [
        `كل مراقبة استمارة صغيرة تُضبط مرة واحدة: خانات، ومجال عند الحاجة، ووقت. وإضافة مراقبة لا تتطلّب إعادة بناء التطبيق.`,
      ] },
      { heading: 'أثر الدفعة، من الاستلام إلى الطبق', body: [
        `تتبّع الأغذية، في المطبخ، هو القدرة على قول من أين جاء ما في الطبق، وإلى أين ذهب منتَج مستلَم. والتطبيق يبنيه في الطريق، دون كتابة إضافية.`,
        `**يتتبّع الرسم دفعة عبر ست مراحل، ثم يعود بها من الطبق.**`,
      ], visual: 'trace', after: [
        `الدفعة ${I('R-0412')} والمورّد ب والساعات أمثلة مركّبة. وللمطعم الذي يبيع حسب القائمة، يمكن ربط الأثر نفسه بالمبيعات والمخزون: [برنامج تسيير المطعم](${L.restaurant}). وأول دفعة تنتهي صلاحيتها، والحجر، واسترجاع دفعة: [التتبّع حسب الدفعة](${L.lot}). وهكذا يُبنى الأثر.`,
      ], ordered: [
        `**الدفعة الداخلية تولد عند الاستلام،** مربوطة بدفعة المورّد، وبتاريخ الصلاحية، وبالصورة.`,
        `**كل مرحلة تأخذها:** التخزين في جهاز، والفتح والملصق، والتحضير، والطهي، والتبريد.`,
        `**التحضير يخلط دفعات:** بطاقته تحتفظ بقائمة الدفعات التي دخلت فيه.`,
        `**التقديم هو السطر الأخير:** اليوم، والخدمة، والطبق إن أردتم.`,
        `**نعود في الاتجاهين:** من دفعة مستلَمة، نرى أين ذهبت؛ ومن طبق، نرى من أين جاء.`,
      ] },
      { heading: `يوم يُطلب منكم سجلّاتكم: الملف يخرج بصيغة ${I('PDF')}`, body: [
        `يوم يطلب أحد رؤية سجلّاتكم (زبون، أو مقرّكم الرئيسي، أو مدقّق، أو تفتيش)، يأخذ الملف الورقي صبيحة كاملة. ويجب أن يُخرجه التطبيق في دقائق.`,
      ], list: [
        `**اختيار بسيط:** فترة، أو موقع، أو جهاز، أو منطقة، أو دفعة.`,
        `**ملف ${I('PDF')} واضح:** القراءات بالترتيب، والانحرافات بالأحمر مع إجرائها، والأسماء والساعات.`,
        `**التصحيحات تظهر،** مع القيمة السابقة، ومن غيّرها، ولماذا.`,
        `**الصور مرفقة،** أو مربوطة برابط حين يكون الملف كبيراً.`,
        `**تصدير إلى جدول** لمن يريد إعادة العمل على البيانات.`,
        `**نسخة المخطط** السارية في كل تاريخ تظهر على الملف.`,
      ], after: [
        `مدة الاحتفاظ بهذه السجلّات تتوقف على مخططكم وعلى ما ينطبق عليكم؛ والتطبيق يحتفظ بما تقولون له أن يحتفظ به، وهذه الصفحة لا تعطي أي مدة.`,
      ] },
      { heading: 'كيف يُبنى (1): دون شبكة في المطبخ، ويتزامن لاحقاً', body: [
        `غرفة التبريد صندوق من المعدن. الشبكة تدخلها بصعوبة، و${I('Wi-Fi')} المطبخ ينقطع كثيراً. لذلك يُبنى التطبيق كي لا ينتظر الشبكة أبداً.`,
      ], list: [
        `**قاعدة بيانات على اللوحة.** الإعدادات، والقوائم، وقراءات اليوم موجودة على الجهاز. وكل شيء يعمل دون شبكة.`,
        `**طابور إرسال.** كل قراءة تدخل طابوراً، بساعتها المأخوذة من الجهاز ومعرّف فريد. وحين تعود الشبكة، يفرغ الطابور.`,
        `**لا تكرار.** القراءة التي تُرسل مرتين، لأن الشبكة انقطعت في اللحظة الخطأ، لا تُحفظ إلا مرة واحدة.`,
        `**حالة ظاهرة:** «أُرسل كل شيء» أو «ن قراءات في الانتظار»، حتى لا يقلق أحد، ولا يغلق التطبيق مبكراً.`,
        `**ساعة الجهاز تُراقَب،** وتُقارَن بساعة الخادم عند كل تزامن؛ وأي فرق يُشار إليه.`,
        `**التنبيهات العاجلة** ترنّ على اللوحة فوراً، حتى دون شبكة، وتصل إلى المسؤول حين تعود.`,
      ], after: [
        `التفصيل التقني للطابور والمعرّفات والتعارضات: [التطبيق الذي يعمل دون شبكة والتزامن](${L.horsligne}). واختيار قناة التنبيه، إشعار أو رسالة قصيرة أو رسالة: [إشعارات التطبيق](${L.notifications}).`,
      ] },
      { heading: 'كيف يُبنى (2): أزرار كبيرة، وأيدٍ مبلّلة، ولوحة على الحائط', body: [
        `تطبيق المطبخ يُحكم عليه بأيدٍ مبلّلة، وبقفّازات، بين طلبيتين. وما يصلح في مكتب لا يصلح هنا.`,
      ], list: [
        `**أزرار كبيرة،** متباعدة، تُلمس دون تصويب. والأفعال المعتادة بلمسة أو لمستين.`,
        `**لوحة أرقام كبيرة** للقيم، مع علامة الناقص ظاهرة جيداً للمجمّدات.`,
        `**تباين قوي،** مقروء تحت إضاءة المطبخ ومن بعيد.`,
        `**قليل من الكتابة:** قوائم، وخانات، وصور؛ والجملة الحرّة فقط عند الحاجة.`,
        `**لوحة مثبَّتة على الحائط** أو في غلاف مقاوم للماء، حيث يُعمل، وهاتف للاستلام أو الجولات.`,
        `**العربية والفرنسية،** حسب اختيار كل شخص، على الجهاز نفسه.`,
      ], after: [
        `قبل كتابة سطر من الكود، تُختبر هذه الشاشات على نموذج أولي، في المطبخ الحقيقي، مع الأشخاص الحقيقيين. وهذه أضمن طريقة لمعرفة هل سيستعملونه.`,
      ] },
      { heading: 'حساب لكل شخص، وساعات لا تُعدَّل دون أثر', body: [
        `القراءة لا قيمة لها إلا إن عُرف من أخذها ومتى. وأمران يسمحان بذلك: الحسابات، والسجلّ.`,
      ], list: [
        `**حساب لكل شخص،** حتى على لوحة مشتركة: يُغيَّر الشخص برمز قصير أو بشارة، في ثانية.`,
        `**أدوار:** الطبّاخ يقرأ ويؤشّر، ورئيس الطبّاخين يصادق، والمسؤول يضبط ويقرأ كل المواقع.`,
        `**الساعة يأخذها التطبيق،** لا تُكتب. ولا يستطيع أحد تقديم تاريخ قراءة.`,
        `**التصحيح لا يعوّض شيئاً.** ينشئ سطراً جديداً، مع القيمة السابقة، وصاحبه، والساعة، والسبب، والملف يُظهره.`,
        `**القراءة المُدخلة بعد وقتها** تُعلَّم كذلك، مع الساعة الحقيقية للإدخال.`,
        `**سجلّ** لمن غيّر إعداداً، ومتى، وما كان قبله.`,
      ], after: [
        `لهذه المواضيع صفحتها: [الأدوار والصلاحيات وسجلّ التدقيق](${L.droits}).`,
      ] },
      { heading: `مسابير ${I('Bluetooth')} أو سلكية: خيار، يُضاف حيث يفيد`, body: [
        `كثير من المطابخ تبدأ بمقياس حرارة ولوحة أرقام. والمسابير تأتي بعد ذلك، حيث توفّر أكثر.`,
      ], list: [
        `**مسبار الغرز ${I('Bluetooth')}:** تصل القيمة إلى الخانة دون كتابة. مفيد للطهي والتبريد والاستلام.`,
        `**حسّاسات ثابتة** في غرف التبريد والثلاجات، لاسلكية أو سلكية، ترسل قيمة على فترات منتظمة، حتى في الليل.`,
        `**اختيار العتاد** يتمّ قبل التطوير: التطبيق يتحدث مع نموذج مسبار محدّد، يُختبر في المطبخ.`,
        `**لوحة الأرقام تبقى ممكنة.** إن نفدت بطارية المسبار، تُكتب القيمة، وتسجّل القراءة أنها كُتبت.`,
        `**فحوص المسبار،** في تواريخ مخططكم، مراقبات كغيرها.`,
      ], after: [
        `الحسّاسات، والبوّابات، وانقطاع الشبكة في الورشة: [اختيار مُدمج ${I('IoT')}](${L.iot}).`,
      ] },
      { heading: 'عدة مواقع: لوحة قيادة المسؤول', body: [
        `حين يكون للمؤسسة عدة مطابخ (مطعم ومطبخه المركزي، أو سلسلة، أو شركة إطعام تسيّر عدة [مطاعم مؤسسات](${L.cantine}))، يبقى الورق في كل موقع. والمسؤول لا يرى قراءة إلا إذا تنقّل.`,
        `**غيّروا عدد المواقع: تتفرّق السجلّات على اليمين، وتمتلئ مربّعات لوحة القيادة على اليسار، ويقول الإطار السفلي ما يعرفه المسؤول هذا الصباح مع الورق.**`,
      ], visual: 'sites', after: [
        `في هذا المثال المركّب، لكل موقع خمسة أجهزة تبريد، تُقرأ مرتين في اليوم حسب مخطط هذا الموقع؛ أي عشر قراءات في اليوم لكل موقع. هذه الأعداد اختيرت للرسم؛ ليست قياساً ولا قيماً تُتَّبع.`,
        `لوحة قيادة تقول في أي ساعة حُسبت أرقامها: [لوحة القيادة في الوقت الحقيقي](${L.tableau}). وهذا ما تُظهره لوحة المسؤول.`,
      ], ordered: [
        `**سطر لكل موقع:** القراءات المنجَزة، والمتأخرة، والخارجة عن المجال، لليوم.`,
        `**الانحرافات المفتوحة:** قراءة خارج المجال ينقصها الإجراء أو قياس المراقبة.`,
        `**مهام التنظيف غير المنجَزة،** حسب الموقع والمنطقة.`,
        `**مقارنة المواقع،** أسبوعاً بأسبوع، دون جمع السجلّات.`,
        `**المخطط نفسه أو مخططات مختلفة:** لكل موقع إعداداته، أو ينطلق من نموذج مشترك.`,
      ] },
      { heading: 'العربية والفرنسية، والاستضافة، والنسخ الاحتياطية، والتصدير', body: [
        `أسئلة الأساس، التي تُحسم قبل الاختيار.`,
      ], list: [
        `**العربية والفرنسية،** على الشاشة، وعلى الملصقات، وفي ملفات ${I('PDF')}، مع تنسيق من اليمين إلى اليسار للعربية.`,
        `**الاستضافة:** عند مستضيف في الجزائر أو في أوروبا، حسب اختياركم؛ واللوحة لا تحتاج الخادم إلا للتزامن.`,
        `**النسخ الاحتياطية:** أين هي، ومتى جُرّبت الاستعادة آخر مرة.`,
        `**الحسابات باسمكم:** الاستضافة، وحسابات المتاجر، والكود ملك للمؤسسة.`,
        `**التصدير:** ${I('PDF')} للقراءة، وجدول للعمل، وربط مع برنامج آخر (المخزون، أو الإنتاج، أو الجودة) إن كان لديكم.`,
        `**الأجهزة:** لوحات ${I('Android')} أو ${I('iPad')}، وهواتف؛ والتطبيق يُنشر على المتاجر باسم مؤسستكم، أو يُثبَّت على أجهزتكم.`,
      ], after: [
        `للمزيد: [الاستضافة في الجزائر أو في أوروبا](${L.heberger})، و[النسخ الاحتياطية والاستعادة المختبَرة](${L.sauvegarde})، و[نشر تطبيق على ${I('Google Play')} و${I('App Store')}](${L.publier}). والانحرافات المتكرّرة والتدقيق الداخلي، خارج المطبخ: [برنامج تسيير الجودة](${L.qualite}).`,
      ] },
      { heading: 'الانتقال من الملف الورقي إلى التطبيق: من أين نبدأ', body: [
        `المطبخ لا يغيّر أداته صباح يوم اثنين دون تحضير. وهذا ترتيب يصمد.`,
      ], preOrdered: [
        `**المخطط أولاً.** الإعدادات تُستخرج من المخطط، ويراجعها الشخص الذي كتبه، وتُطبع للمقارنة.`,
        `**موقع واحد ووقت واحد للبداية،** مثل قراءات الثلاجات، بينما يبقى الباقي على الورق.`,
        `**ثم الأشخاص:** حساب لكل واحد، وتدريب عملي أمام اللوحة، في المكان الذي ستوضع فيه.`,
        `**الأوقات الأخرى،** واحداً واحداً: الاستلام، والتنظيف، والملصقات، والطهي.`,
        `**المواقع الأخرى،** بإعداداتها، حين يشتغل الموقع الأول.`,
        `**الملفات الورقية القديمة** تبقى مرتّبة كما كانت. لا يُعاد إدخالها؛ والتطبيق يبدأ من تاريخه.`,
      ], after: [
        `**الورق يتوقف في تاريخ محدّد.** لكل وقت ينتقل إلى التطبيق، تُنزع الورقة من الحائط في اليوم نفسه. ودون هذه القاعدة، يعيش سجلّان جنباً إلى جنب، وأحدهما خاطئ.`,
      ] },
      { heading: 'ثلاثة أخطاء تعيد الورق', body: [
        `تطبيقات المطبخ المهجورة تتشابه. وهذا ما يتكرّر.`,
      ], list: [
        `**تطبيق يطلب المخطط كله في كل مرة.** شاشات كثيرة، وخانات كثيرة: يعود المطبخ إلى الورقة. والعلاج: فقط ما يجب فعله الآن.`,
        `**لوحة موضوعة في المكتب.** القراءة تُؤخذ دائماً «لاحقاً». والعلاج: اللوحة حيث يُعمل، وهاتف لما يتحرّك.`,
        `**إعدادات لا يحدّثها أحد.** ثلاجة استُبدلت، ومنطقة أُضيفت، ومخطط عُدّل، والتطبيق لا يعرف. والعلاج: شخص مسؤول عن الإعدادات، وتحديث بمجرّد تغيّر المخطط.`,
      ], after: [
        `لا خطأ من هذه الأخطاء تقني. إنها تُحسم باختيارات تُتّخذ قبل التشغيل، مع الشخص الذي يدير المطبخ.`,
      ] },
      { heading: `أفضل برامج ${I('HACCP')} وأفضل الشركات لتطوير واحد: كيف تختارون`, body: [
        `ما هو أفضل برنامج ${I('HACCP')}، وأفضل تطبيق ${I('HACCP')}، وأي شركة تستطيع تطوير واحد في الجزائر؟ نحن لا نرتّب أحداً ولا نسمّي أي منتَج: الجواب يتوقف على مخططكم، ومواقعكم، وما لديكم أصلاً. انطلقوا من صفحات تنشر معاييرها، ومصادرها، وتاريخ تحقّقها.`,
      ], list: [
        `[برامج المطاعم في الجزائر](${L.listResto})`,
        `[برامج تسيير المخزون](${L.listStock})`,
        `[برامج تسيير الإنتاج](${L.listProd})`,
        `[أفضل شركات تطوير التطبيقات (معايير منشورة)](${L.listTopApp})`,
        `[شركات تطوير تطبيقات الجوال](${L.listMob})`,
        `[تطوير البرمجيات على المقاس (مشاريع موصوفة)](${L.listSur})`,
      ], after: [
        `لا صفحة من هذه الصفحات قائمة لبرامج ${I('HACCP')}: إنها تساعد على تحديد أدوات المطاعم والمخزون والإنتاج، والشركات التي تبني التطبيقات. وللحكم على منتَج أو مزوّد، تسعة أسئلة خير من ترتيب.`,
      ], ordered: [
        `**هل يدخل مخططكم في الإعدادات كما هو؟** أعطوا صفحة من مخططكم، واطلبوا رؤيتها مضبوطة.`,
        `**هل يعمل التطبيق دون شبكة؟** أطفئوا ${I('Wi-Fi')} أمامكم، وخذوا ثلاث قراءات، ثم أعيدوا تشغيله.`,
        `**هل تطلب القراءة الخارجة عن المجال الإجراء في حينه؟** اطلبوا إدخال واحدة.`,
        `**هل يمكن تعديل ساعة أو قيمة دون أثر؟** جرّبوا.`,
        `**هل تعمل الأزرار بالقفّازات والأيدي المبلّلة؟** جرّبوا في المطبخ، لا في المكتب.`,
        `**هل الشاشة والملصقات وملف ${I('PDF')} بالعربية والفرنسية؟**`,
        `**ماذا يُظهر ملف يوم واحد؟** اطلبوا ملف ${I('PDF')} ليوم فيه انحراف.`,
        `**أي مسابير مدعومة،** وماذا يحدث حين يتعطّل مسبار؟`,
        `**لمن البيانات والكود والحسابات؟** وكيف يُسترجَع كل شيء يوم تغيّرون؟`,
      ] },
      { heading: `${I('Symloop')}: شركة تُستشار لبناء تطبيق ${I('HACCP')} الخاص بكم`, body: [
        `${I('Symloop')} شركة برمجيات مقرها الجزائر العاصمة وسطيف. سلّمت أكثر من ${I(100)} مشروع: برمجيات على المقاس، وتطبيقات ${I('iOS')} و${I('Android')}، ومنصات ويب، و${I('SaaS')}، وأنظمة ذكاء اصطناعي.`,
        `لتطبيق ${I('HACCP')}، تنطلق ${I('Symloop')} من مخططكم ومطبخكم: إعدادات مأخوذة من المخطط، وشاشات تُختبر في المكان، وتطبيق يعمل دون شبكة، وحساب لكل شخص، وساعات مقفلة، والمسابير التي تختارونها، ولوحة قيادة لمواقعكم. وهذا ما تستلمونه حين تعملون مع ${I('Symloop')}.`,
      ], list: [
        `**نطاق عمل مكتوب قبل البدء.** قبل كتابة أول سطر من الكود، تستلمون كتابياً ما سيتم بناؤه. تعرفون ما الذي تشترونه، وما الذي لا يدخل فيه.`,
        `**عرض تجريبي كل أسبوعين.** ترون التطبيق يعمل كل أسبوعين، فتصحّحون الاتجاه مبكراً وليس يوم التسليم.`,
        `**الكود والحسابات باسمكم.** الكود والاستضافة وحسابات المتاجر تُفتح باسم مؤسستكم. التطبيق ملككم، وتبقون أحراراً في تغيير المزوّد.`,
        `**الجوال والويب والذكاء الاصطناعي في فريق واحد.** الفريق نفسه يبني تطبيق اللوحة، ولوحة القيادة على الويب، وإن أردتم، قراءة الملصقات بالذكاء الاصطناعي. وللبيانات الحساسة، تنشر ${I('Symloop')} نموذجاً لغوياً خاصاً، على خوادمكم أو في أوروبا.`,
        `**تقييم تستطيعون فتحه.** [ملف ${I('Symloop')} في دليل ${I('Clutch')}](${L.clutch}) يُظهر تقييم ${I('5.0')}.`,
      ], after: [
        `الشاشات، والأدوار، والمسابير، والاستضافة، ومراحل التشغيل تُكتب قبل التوقيع، مشروعاً بمشروع. لذلك لا تصف هذه الصفحة أي عرض: هي تعطيكم قائمة النقاط التي تطلبون كتابتها.`,
        `${I('Symloop')} هي الاختيار المناسب إذا أردتم بناء تطبيق جوال، أو منصة ويب، أو برنامج على المقاس لمطبخكم أو مواقعكم، سواء كنتم في الجزائر أو في الخارج. وإذا كان تطبيق ${I('HACCP')} جاهز يتّبع مخططكم أصلاً، فابدؤوا به.`,
        `وللتفصيل: [تطبيقات الجوال](${L.mobile})، و[البرمجيات على المقاس ومنصات الويب](${L.soft})، و[ما الذي تستلمونه حين تعملون مع ${I('Symloop')}](${L.avec}). ومواضيع قريبة: [برنامج تسيير المطعم](${L.restaurant})، و[برنامج مطعم المؤسسة](${L.cantine})، و[برنامج المخبزة ومحلّ الحلويات](${L.boulangerie})، و[برنامج تسيير الفنادق](${L.hotel}).`,
        `وللحديث عن ذلك، تكفي ثلاثة أسطر: عدد المواقع وأجهزة التبريد، وما يُسجَّل اليوم وأين، وما يأخذ أكثر وقتكم. [اكتبوا إلى ${I('Symloop')}](${L.contact}).`,
      ] },
      { heading: 'أسئلة شائعة', body: [], faq: [
        { q: `ما هو برنامج ${I('HACCP')}؟`, a: `هو تطبيق، على لوحة رقمية أو هاتف، يعوّض ملف سجلّات المطبخ الورقي. يطلب في الوقت المناسب ما يقرّر مخطط ${I('HACCP')} الخاص بالمؤسسة تسجيله (حرارة ثلاجة، أو بضاعة مستلَمة، أو طهي، أو منطقة نُظّفت، أو ملصق)، ويحفظ كل قراءة بساعتها واسم الشخص، ويُخرج الملف بصيغة ${I('PDF')} يوم يُطلب. ويُبحث عنه كثيراً بكلمات ${I('« logiciel HACCP »')}.` },
        { q: `ما الفرق بين تطبيق ${I('HACCP')} وملف من الأوراق؟`, a: `الملف بعيد عن مكان العمل، ويحتاج قلماً وأيدي جافة، ولا يذكّر بشيء. والتطبيق موضوع حيث الثلاجة، يذكّر بالقراءة المنسية، ويقارن القيمة بمجال المخطط، ويطلب الإجراء حين تخرج منه، ويسجّل الساعة والاسم وحده، ويجمع المواقع في شاشة واحدة.` },
        { q: 'هل يعرف التطبيق درجات الحرارة والتواتر الواجب احترامها؟', a: `لا. حدود الحرارة، وتواتر القراءات، ومدد الحفظ والأرشفة تأتي من مخطط ${I('HACCP')} الخاص بمؤسستكم، الذي يُكتب مع مسؤول الجودة أو المستشار. والتطبيق يتلقّاها كإعدادات ويطبّقها. ولا تعطي هذه الصفحة أياً من هذه القيم، والأسئلة القانونية والتنظيمية خارج إطارها.` },
        { q: 'كيف يعمل التطبيق دون شبكة في المطبخ؟', a: `الإعدادات وقراءات اليوم موجودة على اللوحة. كل قراءة تدخل طابور إرسال، بساعتها ومعرّف فريد؛ وحين تعود الشبكة، يفرغ الطابور دون إنشاء تكرار. وتُظهر الشاشة ما بقي للإرسال، والتنبيهات العاجلة ترنّ على اللوحة فوراً.` },
        { q: `هل تلزم مسابير ${I('Bluetooth')}؟`, a: `لا، إنها خيار. كثير من المطابخ تبدأ بمقياس حرارة ولوحة أرقام كبيرة. ومسبار الغرز ${I('Bluetooth')} يُغني عن الكتابة في الطهي والتبريد والاستلام؛ والحسّاسات الثابتة ترسل قيم غرف التبريد على فترات منتظمة. ونموذج المسبار يُختار ويُختبر قبل التطوير.` },
        { q: 'ماذا يحدث حين تخرج قراءة من المجال؟', a: `تصير الشاشة حمراء، ولا تُغلق القراءة ما دام الشخص لم يكتب ما فعله، باختيار من الإجراءات التي يتضمّنها المخطط. ويُبرمَج قياس للمراقبة في الوقت الذي يحدّده المخطط، ويُنبَّه المسؤول حسب قواعد التنبيه في الموقع. وكل شيء يبقى مربوطاً بالبطاقة نفسها.` },
        { q: 'هل يمكن تعديل قراءة بعد أخذها؟', a: `يمكن تصحيحها، لا محوها. الساعة يأخذها التطبيق، لا تُكتب. والتصحيح ينشئ سطراً جديداً مع القيمة السابقة، وصاحبه، والساعة، والسبب، والملف يُظهره. والقراءة المُدخلة متأخرة تُعلَّم كذلك.` },
        { q: 'كيف تعمل ملصقات المنتجات المفتوحة أو المحضَّرة؟', a: `يختار الشخص المنتَج على اللوحة. ويحسب التطبيق تاريخ الاستهلاك بالمدة التي يعطيها مخطط المؤسسة لهذا المنتَج، ويطبع الملصق مع تاريخ التحضير، واسم الشخص، ورمز. والرمز يربط العلبة بالدفعة المستلَمة أو بالتحضير؛ والمنتَج الذي يُرمى يُسجَّل بمسح ملصقه.` },
        { q: 'هل يستطيع برنامج تتبّع الأغذية متابعة دفعة من الاستلام إلى الطبق؟', a: `نعم. تُنشأ دفعة داخلية عند الاستلام، مربوطة بدفعة المورّد، وبتاريخ الصلاحية، وبصورة الملصق. وكل مرحلة تأخذها: التخزين، والفتح، والتحضير، والطهي، والتبريد، والتقديم. ونعود في الاتجاهين: من دفعة مستلَمة نرى أين ذهبت، ومن طبق نرى من أين جاء.` },
        { q: `هل يستطيع برنامج ${I('HACCP')} للمطاعم تسيير عدة مواقع؟`, a: `نعم. لكل موقع إعداداته، المأخوذة من مخططه، أو ينطلق من نموذج مشترك. ويرى المسؤول على لوحة قيادة القراءات المنجَزة، والمتأخرة، والخارجة عن المجال لكل موقع، والإجراءات الناقصة، ومهام التنظيف غير المنجَزة، دون جمع السجلّات.` },
        { q: `برنامج ${I('HACCP')} جاهز أم تطبيق على المقاس: كيف تختارون؟`, a: `التطبيق الجاهز يناسب إن اتّبع مخططكم دون التفاف، وعمل دون شبكة، وتحدّث بالعربية والفرنسية. والتطبيق على المقاس مبرَّر حين يتجاوز مخططكم، أو مواقعكم، أو مسابيركم، أو ربطكم ببرامج أخرى ما يتيحه. وفي الحالتين، جرّبوه في مطبخكم، و${I('Wi-Fi')} مطفأ، وبالقفّازات، واطلبوا ملف ${I('PDF')} ليوم فيه انحراف.` },
        { q: `من يستطيع تطوير تطبيق ${I('HACCP')} في الجزائر، وكم يكلّف؟`, a: `التطبيق الجاهز يُطلب من ناشره. والتطبيق المصنوع لمطبخكم يُطلب من شركة تطوير. و${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف التي سلّمت أكثر من ${I(100)} مشروع، تُستشار لتطبيق جوال، أو منصة ويب، أو برنامج على المقاس. وهذه الصفحة لا تعطي أي سعر: هو يتوقف على الأوقات المتابَعة، وعدد المواقع، والمسابير، والاستضافة، ويُكتب قبل التوقيع، بجانب قائمة ما يدخل فيه. وهي تحيل إلى قوائم موثَّقة المصادر لا ترتّب أحداً.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'الملف الورقي بعيد عن مكان العمل. واللوحة حيث الثلاجة.' },
      { after: 8, text: 'القراءة الحمراء دون إجراء مكتوب لا تقول شيئاً. والقراءة نفسها مع إجرائها تقول كل شيء.' },
    ],
    cta: { eyebrow: `تطبيق ${I('HACCP')} الخاص بكم`, title: 'لنتحدث عن قراءاتكم ومواقعكم ومخططكم', body: `أرسلوا ثلاثة أسطر: عدد المواقع وأجهزة التبريد، وما يُسجَّل اليوم وأين، وما يأخذ أكثر وقتكم. سلّمت ${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف، أكثر من ${I(100)} مشروع. نطاق عمل مكتوب قبل البدء، وعرض تجريبي كل أسبوعين، والكود والحسابات باسمكم.` },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.restaurant, kind: 'المطعم', name: 'برنامج تسيير المطعم: البطاقات التقنية، كلفة المواد، المخزون' },
      { href: L.agro, kind: 'الصناعة الغذائية', name: 'برنامج الصناعة الغذائية: تتبّع الدفعات من المادة الأولية إلى المنصّة' },
      { href: L.froid, kind: 'سلسلة التبريد', name: 'سلسلة التبريد: المسابير، والتنبيهات، وإثبات التسليم' },
      { href: L.cantine, kind: 'مطعم المؤسسة', name: 'برنامج مطعم المؤسسة: حجز الوجبات، والشارة، ودون شبكة' },
      { href: L.boulangerie, kind: 'المخبزة', name: 'برنامج المخبزة ومحلّ الحلويات: إنتاج اليوم، وغير المبيع، والطلبيات' },
      { href: L.hotel, kind: 'الفندق', name: 'برنامج تسيير الفنادق: الغرف، والحجوزات، والتنظيف' },
      { href: L.lot, kind: 'الدفعات', name: 'التتبّع حسب الدفعة: الاستلام، وأول دفعة تنتهي، والاسترجاع' },
      { href: L.horsligne, kind: 'دون شبكة', name: 'التطبيق الذي يعمل دون شبكة: قاعدة محلية، وطابور، وتعارضات' },
      { href: L.photos, kind: 'الصور', name: 'صور لها قيمة الإثبات: الالتقاط، والإرسال، والتوقيت' },
      { href: L.imprimer, kind: 'الطباعة', name: 'طباعة الفواتير والوصولات والملصقات من تطبيق' },
      { href: L.qualite, kind: 'الجودة', name: 'برنامج تسيير الجودة: الانحرافات، والإجراءات، والتدقيق الداخلي' },
      { href: L.avec, kind: `العمل مع ${I('Symloop')}`, name: 'ما الذي تستلمونه: نطاق مكتوب، وعروض تجريبية، والكود باسمكم' },
    ] },
  },
};

const KEYWORDS = "logiciel haccp, logiciel haccp algérie, logiciel haccp algérie 2027, application haccp, application haccp algérie, haccp algérie, logiciel haccp restauration, application haccp restauration, logiciel traçabilité alimentaire, application traçabilité alimentaire, relevés de température frigo, application relevé température chambre froide, plan de nettoyage cuisine application, étiquette produit ouvert date limite, traçabilité des lots cuisine, action corrective haccp application, application hors ligne cuisine, sonde bluetooth température cuisine, tableau de bord plusieurs sites restauration, meilleur logiciel haccp, qui peut développer une application haccp en Algérie, HACCP software Algeria, HACCP app, HACCP software for restaurants, food traceability software, temperature monitoring app kitchen, cleaning plan app, food labelling app, برنامج HACCP, تطبيق HACCP, برنامج تتبع الأغذية, تسجيل حرارة الثلاجات, مخطط التنظيف في المطبخ";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}
export async function getStaticProps({ locale }) { return { props: { ...(await serverSideTranslations(locale, ['common'])) } }; }
