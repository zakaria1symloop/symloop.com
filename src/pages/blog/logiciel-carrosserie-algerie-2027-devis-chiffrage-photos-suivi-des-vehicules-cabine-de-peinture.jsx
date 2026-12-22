import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/logiciel-carrosserie-algerie-2027-devis-chiffrage-photos-suivi-des-vehicules-cabine-de-peinture.mjs';

const SLUG = 'logiciel-carrosserie-algerie-2027-devis-chiffrage-photos-suivi-des-vehicules-cabine-de-peinture';
const FIGURES = ['reception', 'parcours', 'chiffrage', 'cabine', 'suivi'];
const DATE = '2026-12-22';
const I = (x) => '⁦' + x + '⁩';

const L = {
  mobile: '/services/mobile/',
  soft: '/services/software-engineering/',
  ai: '/services/ai/',
  contact: '/contact/',
  listSur: '/developpement-logiciel-sur-mesure-algerie/',
  listInfo: '/entreprises-informatiques-algerie/',
  listMob: '/entreprises-developpement-application-mobile-algerie/',
  listStock: '/logiciels-gestion-de-stock-algerie/',
  listFact: '/logiciels-facturation-algerie/',
  listCom: '/logiciels-gestion-commerciale-algerie/',
  guide: '/blog/meilleure-societe-de-developpement-en-algerie-2027-10-verifications-certificat-iso-portfolio-avis/',
  garage: '/blog/creer-equivalent-idgarages-algerie-2027-garage-devis-pieces-carnet-entretien/',
  pieces: '/blog/logiciel-pieces-auto-algerie-2027-magasin-pieces-detachees-recherche-par-vehicule-references-equivalentes-emplacements-demandes-non-servies/',
  devis: '/blog/du-devis-a-la-facture-sans-ressaisie-application-algerie-2027-moteur-de-prix-remises-approbation-versions-acceptation-ce-qu-on-construit/',
  flotte: '/blog/le-carburant-coute-plus-que-prevu-et-personne-ne-sait-pourquoi-gestion-de-flotte-application-algerie-2027-releves-consommation-entretien-au-km/',
  photos: '/blog/photos-qui-font-foi-application-algerie-2027-capture-compression-envoi-reprenable-stockage-objet-empreinte-horodatage-acces-signe/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  notifications: '/blog/notifications-application-algerie-2027-push-sms-whatsapp-boite-in-app-quel-canal-pour-quel-message-pourquoi-elles-n-arrivent-pas-cout-par-envoi/',
  droits: '/blog/roles-droits-journal-d-audit-application-algerie-2027-qui-voit-quoi-qui-modifie-quoi-qui-a-change-ce-prix-acces-par-agence-approbations/',
  tableau: '/blog/tableau-de-bord-temps-reel-gerant-algerie-2027-evenements-agregats-fraicheur-une-definition-par-chiffre-alertes-whatsapp/',
  avec: '/blog/travailler-avec-symloop-ce-que-vous-recevez-perimetre-ecrit-demos-code-a-votre-nom-2027/',
};

const CONTENT = {
  fr: {
    kind: 'Logiciel carrosserie · Réception avec photos, devis et chiffrage, accord, pièces, cabine de peinture, suivi, livraison · Algérie · 2027', title: 'Logiciel carrosserie en Algérie (2027) : devis et chiffrage, photos à la réception, suivi des véhicules, cabine de peinture, et comment il est construit',
    dek: 'Logiciel carrosserie en Algérie : ce que fait un logiciel de gestion de carrosserie quand les devis s’écrivent de mémoire, que les rayures se discutent au retrait et que la cabine de peinture attend le matin puis déborde l’après-midi. La réception avec une photo par zone ; le devis ligne par ligne, avec vos temps et vos taux ; l’accord du client et le supplément après démontage ; les pièces commandées, reçues, montées ; les étapes de l’atelier ; le planning de la cabine ; le code couleur sur le dossier ; le lien de suivi du client ; la livraison avec les photos avant et après ; et comment le logiciel est construit : téléphone et tablette dans l’atelier, sans réseau près de la cabine, un écran au bureau, des rôles, la trace de chaque changement, l’arabe et le français.',
    publishedAt: 'Décembre 2026', readTime: '20 min de lecture', author: 'Symloop', about: ['Logiciel carrosserie', 'Logiciel gestion carrosserie', 'Logiciel devis carrosserie', 'Logiciel chiffrage carrosserie', 'Logiciel planning carrosserie', 'Logiciel facturation carrosserie', 'Logiciel gestion atelier carrosserie', 'Photos à la réception du véhicule', 'Planning de la cabine de peinture', 'Suivi de réparation pour le client'],
    intro: [
      `**Logiciel carrosserie : c’est un outil qui tient le dossier de chaque voiture, de la réception avec photos à la livraison avec photos.** Entre les deux, il garde le devis ligne par ligne, l’accord du client, les pièces commandées, puis les étapes de l’atelier (démontage, tôlerie, préparation, peinture, remontage, contrôle), et dit à tout moment où en est chaque voiture et pourquoi elle attend.`,
      `Cette page s’adresse aux propriétaires et aux chefs d’atelier de carrosseries et d’ateliers de carrosserie-peinture en Algérie, d’un atelier avec une cabine à un réseau de plusieurs ateliers, qui veulent faire construire leur outil. Vous avez peut-être cherché « logiciel carrosserie », « logiciel gestion carrosserie », « logiciel devis carrosserie », « logiciel chiffrage carrosserie », « logiciel planning carrosserie », « logiciel facturation carrosserie » ou « logiciel gestion atelier carrosserie ». Elle dit ce que fait un tel logiciel, comment il est construit, et comment le choisir ou le faire construire.`,
      `**Cette page parle de logiciel, et seulement de logiciel.** Elle ne donne aucune méthode de réparation ni de peinture, aucune règle de sécurité, aucun tarif et aucune règle de facturation ou de fiscalité ; les procédures entre assurés, assureurs et experts, et toute question juridique, sortent de son cadre. Elle ne nomme aucun produit et ne donne aucun prix ; tous les chiffres des exemples et des dessins sont des exemples construits.`,
    ],
    sections: [
      { heading: 'Six scènes d’une carrosserie, construites pour l’exemple', body: [
        `Voici une carrosserie construite pour l’exemple : un accueil, quatre postes de tôlerie, une zone de préparation, une cabine de peinture, un petit stock de pièces et un bureau. Tout est inventé ; ce sont des exemples construits. Un chef d’atelier y reconnaîtra pourtant plus d’une journée.`,
      ], list: [
        `**Le devis écrit de mémoire.** La voiture est passée le matin ; le devis s’écrit le soir, sur un carnet, de mémoire. Une aile oubliée, un raccord de peinture oublié, et le client conteste la différence plus tard.`,
        `**La rayure « qui n’y était pas ».** Au retrait, le client montre une rayure sur la portière droite et dit qu’elle n’y était pas en arrivant. Personne n’a photographié ce côté. C’est sa parole contre celle de l’accueil.`,
        `**La voiture qui attend une pièce que personne n’a commandée.** Démontée depuis trois jours, elle occupe un poste. Chacun pensait que l’autre avait passé la commande.`,
        `**La cabine vide le matin, saturée l’après-midi.** Le matin, aucune voiture n’est prête pour la peinture ; l’après-midi, quatre arrivent en même temps, et deux passent au lendemain sans que leurs clients le sachent.`,
        `**Le client qui appelle chaque jour.** « Elle est prête ? » Le chef d’atelier quitte son poste, va voir la voiture, rappelle. Le lendemain, la même question.`,
        `**Le dommage trouvé au démontage, accepté au téléphone.** Derrière le pare-choc, la traverse est touchée. Le client dit oui au téléphone ; à la facture, il ne se souvient plus de quoi il a dit oui.`,
      ], after: [
        `Aucune de ces scènes ne vient d’un manque de métier. Elles viennent d’un dossier qui n’existe pas : rien ne garde l’état de la voiture à l’arrivée, rien ne relie le devis aux pièces et aux étapes, et rien ne prévient le client. Un logiciel carrosserie construit autour du dossier change ces six scènes. La suite dit comment.`,
      ] },
      { heading: 'La réponse courte : un dossier qui commence par des photos et finit par des photos', body: [
        `Un logiciel carrosserie, ou logiciel de gestion de carrosserie, est un outil partagé par l’accueil, les tôliers, les peintres, le bureau et le propriétaire, avec une page de suivi pour le client. Voici ce qu’il tient, dossier par dossier.`,
      ], list: [
        `**La réception :** une photo par zone de la voiture, les dommages déjà présents, les kilomètres, le carburant, les objets laissés à bord, et la signature du client à l’écran.`,
        `**Le devis, ou chiffrage, ligne par ligne :** remplacer, réparer, peindre ; un temps par ligne ; les pièces avec leur origine ; les produits de peinture.`,
        `**L’accord du client,** par un lien ou à l’écran, avec la version du devis acceptée et l’heure.`,
        `**Le supplément après démontage,** avec ses photos et un nouvel accord enregistré.`,
        `**Les pièces,** commandées, reçues, montées, rattachées au dossier.`,
        `**Les étapes de l’atelier,** avec qui travaille sur la voiture et pourquoi elle est bloquée quand elle l’est.`,
        `**Le planning de la cabine de peinture,** qui ne prend une voiture que si ses pièces sont là.`,
        `**Le code couleur et la référence de la formule,** gardés sur le dossier pour une retouche plus tard.`,
        `**Le suivi du client,** par un lien : les étapes, les photos, le message « prête ».`,
        `**La livraison avec les photos avant et après,** et un devis accepté qui sert de base à la facture, sans ressaisie.`,
      ], after: [
        `**Comment il est construit :** un téléphone ou une tablette pour l’accueil et l’atelier, qui marche sans réseau près de la cabine ; un écran pour le bureau ; un compte par personne et la trace de chaque changement ; vos temps, vos taux et vos étapes en réglages, pas en code ; l’arabe et le français.`,
        `**Qui peut le construire en Algérie ?** Un logiciel carrosserie du marché convient s’il suit votre façon de travailler sans détour. Un logiciel fait pour votre carrosserie se demande à une société de développement. Symloop, société de logiciel à Alger et à Sétif, construit des logiciels sur mesure, des applications iOS et Android et des plateformes web ; cette page renvoie aussi à des listes sourcées, sans classement.`,
      ] },
      { heading: 'Ce que le logiciel garde : le dossier de réparation, pas seulement le devis', body: [
        `C’est le choix qui sépare un logiciel de devis d’un vrai logiciel de gestion de carrosserie. Le devis dit ce qui est prévu ; le dossier dit ce qui s’est passé, dans l’ordre, avec des preuves.`,
      ], list: [
        `**Le client et le véhicule :** un numéro de téléphone, un nom, l’immatriculation, la marque, le modèle, la couleur, le numéro de série si vous le notez.`,
        `**Le dossier :** un code unique (R-0214 dans nos dessins), la date d’entrée, la date promise, qui paie, et l’étape en cours.`,
        `**Les photos :** chacune rattachée à une zone, à une étape (réception, démontage, livraison) et à une heure.`,
        `**Le devis :** ses versions, ses lignes, ses accords, chacun avec sa date et la personne qui l’a donné.`,
        `**Les pièces :** chaque pièce du devis, son origine, son fournisseur, et son état : à commander, commandée, reçue, montée, retournée.`,
        `**Les événements :** chaque changement d’étape, chaque blocage et sa raison, chaque personne qui a travaillé sur la voiture.`,
        `**Les messages :** ce qui a été envoyé au client, quand, et par quel canal.`,
      ], after: [
        `Avec ce modèle, la question « pourquoi la R-0214 est-elle encore là ? » a une réponse : la dernière ligne de ses événements. Sans lui, il faut aller voir, et demander.`,
      ] },
      { heading: 'La réception : une photo par zone, avant que la voiture n’entre à l’atelier', body: [
        `La rayure contestée au retrait se règle à la réception, pas au retrait. Le logiciel n’invente rien : il demande à l’accueil de faire le tour de la voiture avec un téléphone, zone par zone, et il garde ce qui a été vu.`,
        `**Cochez les zones photographiées : le dessin montre la voiture, la fiche de réception, et ce qui se passe quand le client conteste une rayure à droite.**`,
      ], visual: 'reception', after: [
        `Les zones, les heures et les kilomètres du dessin sont inventés pour l’exemple. Voici comment la réception est construite.`,
      ], ordered: [
        `**Une liste de zones à photographier,** réglée par l’atelier : avant, arrière, côtés, toit, jantes, intérieur, tableau de bord. L’écran ne passe à la suite que lorsque chaque zone a sa photo, ou une raison écrite.`,
        `**Les dommages déjà présents,** notés sur un schéma de la voiture et reliés à leur photo.`,
        `**Les kilomètres et le niveau de carburant,** photographiés au tableau de bord et recopiés dans le dossier.`,
        `**Les objets laissés à bord,** listés en une ligne, pour qu’ils soient rendus au retrait.`,
        `**La signature du client à l’écran,** sur la fiche de réception, et un lien vers cette fiche envoyé sur son téléphone.`,
        `**Chaque photo garde son heure** et reste attachée au dossier ; elle ne vit pas dans la galerie d’un téléphone personnel.`,
      ] },
      { heading: 'Le parcours d’une voiture : onze étapes, et une raison quand elle est bloquée', body: [
        `Dans beaucoup d’ateliers, l’état d’une voiture se sait en allant la voir. Le logiciel le dit sur un écran : chaque dossier a une étape, et chaque étape a une personne.`,
        `**Le dessin suit un dossier construit pour l’exemple : onze étapes qui s’allument à tour de rôle, et la boucle qui renvoie à l’accord quand un supplément apparaît.**`,
      ], visual: 'parcours', after: [
        `Ces onze étapes sont choisies pour le dessin. Chaque atelier a les siennes : certains séparent le débosselage de la tôlerie lourde, d’autres ajoutent un lavage avant la livraison. Les étapes sont des réglages. Voici comment le tableau de l’atelier est construit.`,
      ], ordered: [
        `**Une étape par dossier,** changée d’un geste sur le téléphone ou la tablette du poste, avec l’heure et la personne.`,
        `**Un tableau de l’atelier :** une colonne par étape, une carte par voiture, la personne qui y travaille, et depuis combien de jours elle est là.`,
        `**Un blocage dit sa raison :** pièce attendue, accord attendu, cabine occupée, ou une raison écrite. Une voiture bloquée change de couleur sur le tableau.`,
        `**Une durée normale par étape,** réglée par vous ; une voiture qui la dépasse ressort sur le tableau, avant que le client n’appelle.`,
        `**Des photos aux étapes qui comptent :** à la réception, au démontage et à la livraison, au minimum.`,
      ] },
      { heading: 'Le chiffrage ligne par ligne : opérations, temps, pièces et produits de peinture', body: [
        `Le devis écrit de mémoire oublie des lignes. Le devis écrit dans le logiciel, devant la voiture ou à partir des photos de réception, les met dans l’ordre, avec une opération et un temps par ligne.`,
        `**Choisissez un cas : le dessin montre la zone abîmée, la carte du devis et ses lignes, en heures et en nombre de pièces, jamais en montant.**`,
      ], visual: 'chiffrage', after: [
        `Les opérations et les temps du dessin sont inventés pour l’exemple. Voici comment le chiffrage est construit.`,
      ], list: [
        `**Une ligne par opération :** remplacer, réparer, peindre, démonter et remonter, avec l’élément concerné.`,
        `**Un temps par ligne,** saisi par la personne qui chiffre, ou proposé depuis votre propre liste de temps habituels, qu’elle peut corriger.`,
        `**Vos temps et vos taux sont vos réglages.** Le logiciel additionne et applique ce que vous avez saisi ; il n’invente aucun tarif et ne fixe aucun temps à votre place.`,
        `**Les pièces avec leur origine :** d’origine, adaptable ou d’occasion, telle que vous la notez, pour que le client sache ce qu’il accepte.`,
        `**Les produits de peinture** sur une ligne à part, selon la règle que vous choisissez, et la quantité réellement préparée notée au mélange.`,
        `**Le devis en PDF ou en lien,** en arabe ou en français, avec les photos qui le justifient.`,
      ] },
      { heading: 'Versions du devis, accord du client et supplément après démontage', body: [
        `La scène du dommage accepté au téléphone se règle par une règle simple : rien ne change dans un devis sans une nouvelle version et un accord enregistré.`,
      ], list: [
        `**Un devis a des versions :** v1, v2, v3. Une version acceptée ne se modifie plus ; un changement crée la version suivante.`,
        `**L’accord du client** se donne par un lien reçu sur son téléphone, ou à l’écran de l’accueil ; le dossier garde la version, l’heure et le moyen.`,
        `**Le supplément après démontage** s’écrit comme une version : les lignes ajoutées, trois photos de ce que le démontage a montré, et une demande d’accord envoyée au client.`,
        `**Tant que l’accord n’est pas donné,** le dossier reste bloqué à « accord attendu », et le tableau de l’atelier le montre.`,
        `**Un refus est noté aussi,** avec ce que le client a choisi à la place.`,
        `**Le devis accepté devient la base de la facture,** sans ressaisie ; la façon de facturer reste la vôtre.`,
      ], after: [
        `Comment un devis se construit avec ses versions, ses approbations et son acceptation, jusqu’à la facture : [du devis à la facture sans ressaisie](${L.devis}). Ce que couvrent les logiciels de facturation : [logiciels de facturation](${L.listFact}).`,
      ] },
      { heading: 'Quand un tiers paie ou contrôle : assureur, expert, flotte d’entreprise', body: [
        `Une partie des réparations n’est pas payée, ou pas seulement, par le conducteur : un assureur, une entreprise propriétaire de la voiture, ou une autre partie peut intervenir, et un expert peut venir voir la voiture. Ce que le logiciel peut faire ici est seulement technique.`,
      ], list: [
        `**Le dossier note qui paie,** et qui doit donner son accord, sans en tirer aucune règle.`,
        `**Les photos, les versions du devis et les accords,** avec leurs dates, se partagent en un lien ou en un PDF, à la personne que vous choisissez.`,
        `**Un accès en lecture seule** peut être ouvert pour un dossier précis, et fermé ensuite.`,
        `**Les documents reçus** (un rapport, un bon de commande) s’attachent au dossier, avec leur date.`,
        `**Pour une flotte d’entreprise,** les dossiers d’un même client se regroupent, avec l’historique de chaque véhicule.`,
      ], after: [
        `**Cette page ne dit rien de la procédure elle-même.** Les règles entre assuré, assureur et expert, les délais, les documents exigés et ce que chacun a le droit de décider sortent de son cadre ; ils se voient avec les parties concernées et votre conseil. Le logiciel garde les traces ; il ne décide de rien. Pour une entreprise qui suit ses véhicules de son côté : [gestion de flotte](${L.flotte}).`,
      ] },
      { heading: 'Les pièces : commandées, reçues, montées, dossier par dossier', body: [
        `La voiture qui attend une pièce que personne n’a commandée attend parce que la pièce n’appartient à aucun dossier. Dans le logiciel, chaque pièce du devis accepté devient une ligne à suivre.`,
      ], list: [
        `**À commander :** la liste se remplit d’elle-même quand le client accepte le devis.`,
        `**Commandée :** chez quel fournisseur, quand, par qui, et pour quelle date annoncée.`,
        `**Reçue :** contrôlée à l’arrivée, avec une photo si elle est abîmée ou ne correspond pas.`,
        `**Montée,** ou **retournée,** avec la raison.`,
        `**Une voiture n’entre pas dans le planning de la cabine** tant que ses pièces à peindre ne sont pas reçues.`,
        `**Les pièces en retard** ressortent chaque matin, dossier par dossier, avec le client à prévenir.`,
      ], after: [
        `Le côté du magasin de pièces, la recherche par véhicule et les références équivalentes : [logiciel pièces auto](${L.pieces}). Ce que couvrent les logiciels de stock : [logiciels de gestion de stock](${L.listStock}).`,
      ] },
      { heading: 'La cabine de peinture : le goulot qu’on planifie', body: [
        `Dans beaucoup de carrosseries, la cabine est la ressource que tout le monde attend. Si elle reste vide le matin et déborde l’après-midi, ce n’est pas un manque de travail : c’est un manque de planning.`,
        `**Faites varier le nombre de voitures prêtes : le dessin les place dans les passages de la cabine, et dit combien attendent le lendemain.**`,
      ], visual: 'cabine', after: [
        `Dans cet exemple construit, la cabine fait quatre passages par jour. Ce nombre est choisi pour le dessin ; ce n’est ni une mesure, ni une valeur à suivre. Voici comment le planning de la cabine est construit.`,
      ], ordered: [
        `**Le nombre de passages par jour et la durée de séchage sont des réglages,** que le chef d’atelier change quand il le décide.`,
        `**Une voiture est « prête pour la peinture »** quand ses pièces sont reçues et sa tôlerie terminée ; avant, elle n’apparaît pas dans la file.`,
        `**La file se trie par date promise,** et le chef d’atelier peut la changer en écrivant pourquoi.`,
        `**Le planning se voit dès le matin :** les passages libres de l’après-midi se remplissent en avançant une préparation.`,
        `**Une voiture qui passe au lendemain** décale sa date promise, et le client reçoit la nouvelle date avant d’appeler.`,
      ] },
      { heading: 'La peinture sur le dossier : code couleur, référence de formule, quantité préparée', body: [
        `Une retouche demandée un an plus tard commence souvent par une question : quelle teinte avait-on faite ? Le dossier peut y répondre.`,
      ], list: [
        `**Le code couleur du véhicule,** noté à la réception ou au chiffrage.`,
        `**La référence de la formule utilisée,** telle que le peintre la note, et la variante si une teinte a été ajustée.`,
        `**La quantité préparée,** notée au mélange, pour que la ligne de produits du devis corresponde à ce qui a été fait.`,
        `**Une photo de la plaque ou de l’étiquette de couleur,** si la voiture en a une.`,
        `**Les éléments peints,** reliés aux lignes du devis.`,
      ], after: [
        `Le logiciel garde des références ; il ne donne aucune méthode de peinture et aucune règle de sécurité ou de réglementation. Ces sujets relèvent de votre métier et de vos fournisseurs.`,
      ] },
      { heading: 'Le client suit sa voiture : un lien, les étapes, les photos, le message « prête »', body: [
        `Le client qui appelle chaque jour veut une chose : savoir. Un lien de suivi lui donne l’étape et les photos sans qu’il installe quoi que ce soit.`,
        `**Le dessin suit un dossier construit pour l’exemple : le message reçu à la réception, les étapes qui se cochent, le message « prête », puis la livraison avec les photos avant et après.**`,
      ], visual: 'suivi', after: [
        `Le dossier, les heures et les photos du dessin sont inventés. Voici comment le suivi du client est construit.`,
      ], list: [
        `**Un lien envoyé à la réception,** par SMS ou WhatsApp : une page qui montre l’étape en cours, sans mot de passe à retenir, avec un code court si vous le voulez.`,
        `**Les étapes que vous choisissez de montrer** au client, pas forcément toutes celles de l’atelier.`,
        `**Les photos que vous choisissez de partager :** la réception, le supplément, la livraison.`,
        `**Le supplément à accepter** depuis la même page, avec ses lignes et ses photos.`,
        `**Le message « prête »,** envoyé quand le contrôle est validé, avec l’heure à partir de laquelle la voiture peut être reprise.`,
        `**La livraison :** les photos avant et après côte à côte, la signature à l’écran, et le dossier fermé.`,
      ], after: [
        `Chaque canal de message demande une intégration avec un fournisseur, un compte au nom de l’atelier, et un coût par envoi à vérifier avec lui. Quel canal pour quel message, et pourquoi certains n’arrivent pas : [les notifications d’une application](${L.notifications}).`,
      ] },
      { heading: 'Dans l’atelier : téléphone, tablette, écran du bureau, et un réseau faible près de la cabine', body: [
        `Un atelier de carrosserie n’est pas un bureau : des mains sales, du bruit, de la poussière, et un Wi-Fi qui passe mal près de la cabine. L’outil se juge là.`,
      ], list: [
        `**Un téléphone ou une tablette** pour l’accueil et les postes ; un écran au bureau pour le chiffrage, le planning et le tableau.`,
        `**De gros boutons** et peu de champs : changer d’étape ou signaler un blocage tient en un geste.`,
        `**Sans réseau,** le téléphone garde les photos et les changements d’étape, puis les envoie quand le réseau revient, sans doublon, avec un état visible : « tout est envoyé » ou « n en attente ».`,
        `**Des rôles :** l’accueil reçoit et livre ; le tôlier et le peintre changent les étapes et ajoutent des photos ; le bureau chiffre et commande ; le propriétaire voit tout et règle les temps et les taux.`,
        `**Une modification ne remplace rien :** elle crée une ligne avec la valeur d’avant, l’auteur, l’heure et la raison.`,
        `**L’arabe et le français,** à l’écran, dans les devis, dans les messages et sur la page de suivi.`,
      ], after: [
        `Le détail technique : [application hors ligne et synchronisation](${L.horsligne}), [des photos qui font foi](${L.photos}), [rôles, droits et journal d’audit](${L.droits}).`,
      ] },
      { heading: 'Ce que voit le propriétaire : des voitures, des étapes et des jours', body: [
        `Le propriétaire veut savoir, chaque matin, ce qui avance et ce qui attend, sans faire le tour de l’atelier. Les chiffres utiles se comptent en voitures et en jours.`,
      ], list: [
        `**Les voitures par étape,** et celles qui ont dépassé la durée normale.`,
        `**Le nombre moyen de jours par étape,** pour voir où les dossiers s’attardent.`,
        `**Les devis en attente d’accord,** et depuis combien de jours.`,
        `**Les suppléments** ouverts, acceptés ou refusés.`,
        `**Les pièces en retard,** dossier par dossier.`,
        `**Les reprises :** les voitures revenues pour une retouche, avec le dossier d’origine.`,
      ], after: [
        `Un tableau de bord qui dit à quelle heure ses chiffres ont été calculés : [tableau de bord en temps réel](${L.tableau}).`,
      ] },
      { heading: 'Par où commencer : une première version en quelques démonstrations', body: [
        `Une carrosserie ne change pas d’outil en une journée. Voici un ordre qui tient, et une première version qui se voit en quelques démonstrations.`,
      ], preOrdered: [
        `**Vos étapes, vos zones de réception et vos opérations d’abord,** listées avec l’accueil, les tôliers et les peintres.`,
        `**Une première version :** la réception avec photos, le dossier, le devis ligne par ligne avec vos temps, l’accord par lien et les étapes de l’atelier. Elle se montre en quelques démonstrations, sur des dossiers d’exemple.`,
        `**Un essai sur quelques voitures,** avec le carnet à côté pour comparer.`,
        `**Ensuite :** les pièces, le planning de la cabine et le lien de suivi du client.`,
        `**Plus tard :** les accès pour un tiers, plusieurs ateliers, les liaisons avec votre comptabilité.`,
        `**Les dossiers en cours** sont saisis une fois, au démarrage ; les anciens restent dans le carnet.`,
      ], after: [
        `**Le carnet s’arrête à une date.** À partir de ce jour, chaque nouvelle voiture entre dans le logiciel. Sans cette règle, deux registres vivent côte à côte, et l’un des deux est faux.`,
      ] },
      { heading: 'Logiciel du marché ou logiciel sur mesure : quand chacun a du sens', body: [
        `La réponse honnête dépend de votre atelier, pas d’un principe.`,
      ], list: [
        `**Un logiciel du marché suffit** si ses étapes, son devis et sa réception suivent votre façon de travailler, s’il marche sans réseau dans l’atelier, s’il parle arabe et français, et si vos données restent à vous.`,
        `**Un logiciel sur mesure a du sens** quand votre façon de chiffrer, vos étapes, vos clients professionnels, votre réseau d’ateliers ou vos liaisons avec d’autres outils sortent de ce qu’un produit prévoit.`,
        `**Il a aussi du sens** quand le suivi du client fait partie de votre manière de vous distinguer, et que vous voulez décider vous-même ce qu’il voit.`,
        `**Dans les deux cas,** essayez avec une vraie voiture : faites la réception, coupez le Wi-Fi, ajoutez un supplément, et regardez ce que le client reçoit.`,
      ] },
      { heading: 'Trois erreurs à éviter', body: [
        `Les logiciels de carrosserie abandonnés se ressemblent. Voici ce qui revient.`,
      ], list: [
        `**Une réception plus longue que le tour de la voiture.** Trop d’écrans, trop de champs : l’accueil saute les photos, et la rayure contestée revient. Le remède : une zone, une photo, un geste.`,
        `**Un devis que personne ne met à jour.** Si le supplément se négocie encore au téléphone, le dossier ment. Le remède : aucune ligne ajoutée sans une nouvelle version et un accord enregistré.`,
        `**Un tableau d’atelier que personne ne touche.** Si les étapes ne changent pas sur le téléphone, le tableau devient décoratif. Le remède : un geste par étape, au poste, et un planning de cabine qui en dépend.`,
      ], after: [
        `Aucune de ces erreurs ne tient au code. Elles se règlent par des choix faits avant la mise en service, avec l’accueil, les tôliers et les peintres.`,
      ] },
      { heading: 'Les meilleurs logiciels et sociétés pour une carrosserie en Algérie : où regarder', body: [
        `Quel est le meilleur logiciel carrosserie, et quelle société peut en développer un en Algérie ? Nous ne classons personne et ne nommons aucun produit : la réponse dépend de votre atelier, de vos clients et de ce que vous avez déjà. Partez de pages qui donnent leurs critères, leurs sources et leur date de vérification.`,
      ], list: [
        `[Développement de logiciel sur mesure en Algérie (projets décrits)](${L.listSur})`,
        `[Entreprises informatiques en Algérie](${L.listInfo})`,
        `[Entreprises de développement d’applications mobiles](${L.listMob})`,
        `[Logiciels de gestion de stock](${L.listStock})`,
        `[Logiciels de facturation](${L.listFact})`,
        `[Logiciels de gestion commerciale](${L.listCom})`,
        `[Meilleure société de développement en Algérie : dix vérifications avant de signer](${L.guide})`,
      ], after: [
        `Aucune de ces pages n’est une liste de logiciels de carrosserie : elles servent à situer les sociétés qui construisent des logiciels et des applications, et les outils de stock, de facturation et de gestion commerciale. Pour juger un produit ou un prestataire, dix questions valent mieux qu’un classement.`,
      ], ordered: [
        `**Combien de temps prend une réception avec photos ?** Faites-la devant vous, sur une vraie voiture.`,
        `**Le devis se fait-il ligne par ligne, avec vos temps et vos taux ?** Demandez qui fixe les temps.`,
        `**Un supplément crée-t-il une nouvelle version et une demande d’accord ?** Essayez-le.`,
        `**Les étapes et les zones de réception sont-elles des réglages ?** Demandez à en ajouter une devant vous.`,
        `**L’outil marche-t-il sans réseau ?** Coupez le Wi-Fi, prenez trois photos, changez une étape, puis rallumez.`,
        `**Les pièces se suivent-elles par dossier ?** Demandez ce qui bloque une voiture qui attend une pièce.`,
        `**Le planning de la cabine tient-il compte des pièces reçues ?**`,
        `**Que voit le client, et comment le reçoit-il ?** Demandez à voir le lien de suivi.`,
        `**Peut-on modifier un devis accepté sans trace ?** Essayez.`,
        `**À qui appartiennent les données, le code et les comptes ?** Et comment récupère-t-on tout le jour où l’on change ?`,
      ] },
      { heading: 'Symloop : une société pour construire le logiciel de votre carrosserie', body: [
        `Symloop est une société de logiciel installée à Alger et à Sétif. Elle a livré plus de 100 projets : logiciels sur mesure, applications iOS et Android, plateformes web, SaaS et systèmes d’IA.`,
        `Pour une carrosserie, Symloop part de votre accueil, de votre atelier et de votre cabine : la réception avec une photo par zone, le devis ligne par ligne avec vos temps et vos taux, l’accord du client et les suppléments, les pièces suivies dossier par dossier, le planning de la cabine, le lien de suivi du client et le tableau du propriétaire. Voici ce que vous recevez en travaillant avec Symloop.`,
      ], list: [
        `**Un périmètre écrit avant de commencer.** Avant la première ligne de code, vous recevez par écrit ce qui sera construit. Vous savez ce que vous achetez, et ce qui n’en fait pas partie.`,
        `**Une démonstration toutes les deux semaines.** Vous voyez le logiciel fonctionner toutes les deux semaines. Vous corrigez la direction tôt, pas le jour de la livraison.`,
        `**Le code et les comptes à votre nom.** Le code, l’hébergement et les comptes des stores sont ouverts au nom de votre entreprise. Le logiciel vous appartient, et vous restez libre de changer de prestataire.`,
        `**Le mobile, le web et l’IA dans la même équipe.** La même équipe construit l’application de l’accueil et de l’atelier, la page de suivi du client et le tableau de bord web. Pour des données sensibles, Symloop déploie un modèle de langage privé, sur vos serveurs ou en Europe.`,
        `**Un accompagnement dans la durée.** Après la livraison, Symloop accompagne ses clients dans la durée.`,
        `**Une note que vous pouvez vérifier.** Le profil de Symloop sur l’annuaire Clutch affiche la note de 5,0.`,
      ], after: [
        `Il n’existe pas de logiciel carrosserie Symloop prêt à l’emploi : cette page décrit ce qui serait construit pour votre atelier. Les écrans, les rôles, les étapes, les réglages de temps, les canaux de message, l’hébergement et la mise en service s’écrivent avant de signer, projet par projet.`,
        `Symloop est le bon choix si vous voulez faire construire un logiciel sur mesure, une application mobile ou une plateforme web pour votre carrosserie ou votre réseau d’ateliers, en Algérie ou depuis l’étranger. Si un logiciel carrosserie du marché suit déjà votre façon de travailler, commencez par lui.`,
        `Pour le détail : [logiciels sur mesure et plateformes web](${L.soft}), [applications mobiles](${L.mobile}), [intelligence artificielle](${L.ai}) et [ce que vous recevez en travaillant avec Symloop](${L.avec}). Les sujets voisins : [logiciel garage automobile](${L.garage}), [logiciel pièces auto](${L.pieces}), [du devis à la facture](${L.devis}), [gestion de flotte](${L.flotte}).`,
        `Pour en parler, trois lignes suffisent : le nombre de postes et de cabines, le nombre de voitures un mois normal, et ce qui vous fait perdre le plus de temps. [Écrire à Symloop](${L.contact}).`,
      ] },
      { heading: 'Questions fréquentes', body: [], faq: [
        { q: 'Qu’est-ce qu’un logiciel carrosserie ?', a: `C’est un outil qui tient le dossier de chaque voiture, de la réception avec photos à la livraison avec photos. Entre les deux, il garde le devis ligne par ligne, l’accord du client, les suppléments, les pièces commandées et reçues, les étapes de l’atelier et le planning de la cabine de peinture, et il envoie au client un lien de suivi. On le cherche aussi sous les noms de logiciel gestion carrosserie ou logiciel gestion atelier carrosserie.` },
        { q: 'Quelle différence entre un logiciel carrosserie et un logiciel de garage mécanique ?', a: `Les deux tiennent un dossier par voiture, un devis et des pièces. La carrosserie ajoute la réception photographiée zone par zone, les opérations de tôlerie et de peinture, les suppléments fréquents après démontage, le planning de la cabine et le code couleur sur le dossier. Le côté garage mécanique a sa page : [logiciel garage automobile](${L.garage}).` },
        { q: 'Comment un logiciel aide-t-il à faire un devis carrosserie ?', a: `Il met le chiffrage en lignes : une opération (remplacer, réparer, peindre, démonter et remonter), un élément, un temps, la pièce et son origine, puis les produits de peinture. Il additionne, garde les versions, joint les photos de réception, et produit un PDF ou un lien en arabe ou en français. Un logiciel devis carrosserie bien construit ne laisse pas modifier un devis accepté sans créer une nouvelle version.` },
        { q: 'Le logiciel donne-t-il les temps et les prix des réparations ?', a: `Non. Les temps et les taux sont des réglages de l’atelier, saisis par vous ; le logiciel peut proposer vos temps habituels et additionner, mais il n’invente aucun tarif. Cette page ne décrit aucune base de données commerciale de temps ou de pièces, et ne donne aucun prix.` },
        { q: 'Comment prouver l’état d’une voiture à la réception ?', a: `En faisant le tour de la voiture avec un téléphone : une photo par zone (avant, arrière, côtés, toit, intérieur, tableau de bord), les dommages déjà présents notés sur un schéma, les kilomètres, le carburant, les objets à bord, puis la signature du client à l’écran. Chaque photo garde son heure et reste dans le dossier. Au retrait, un dommage contesté se compare à la photo d’entrée.` },
        { q: 'Que se passe-t-il quand le démontage révèle d’autres dommages ?', a: `Le chef d’atelier ajoute un supplément : une nouvelle version du devis, avec les lignes ajoutées et les photos de ce que le démontage a montré. Le client reçoit une demande d’accord par lien. Tant qu’il n’a pas répondu, le dossier reste à « accord attendu » sur le tableau de l’atelier. Son accord, ou son refus, est enregistré avec l’heure.` },
        { q: 'Comment planifier la cabine de peinture avec un logiciel ?', a: `Le nombre de passages par jour et la durée de séchage sont des réglages. Une voiture n’entre dans la file que lorsque ses pièces sont reçues et sa tôlerie terminée ; la file se trie par date promise. Le planning montre dès le matin les passages libres et les voitures qui passeront au lendemain, dont la date promise se décale et dont le client est prévenu. C’est le cœur d’un logiciel planning carrosserie.` },
        { q: 'Comment le client suit-il la réparation sans appeler ?', a: `Il reçoit à la réception un lien, par SMS ou WhatsApp, vers une page qui montre l’étape en cours et les photos que vous choisissez de partager. Il y accepte un supplément, reçoit le message « prête », et voit à la livraison les photos avant et après. Chaque canal demande une intégration avec un fournisseur et un compte au nom de l’atelier.` },
        { q: 'Le logiciel peut-il servir quand un assureur ou un expert intervient ?', a: `Du côté technique seulement. Le dossier note qui paie et qui doit donner son accord, et il partage en un lien ou en un PDF les photos, les versions du devis et les accords avec leurs dates ; un accès en lecture seule peut être ouvert pour un dossier. La procédure elle-même, les règles entre assuré, assureur et expert et les documents exigés sortent du cadre de cette page.` },
        { q: 'Le logiciel marche-t-il sans réseau dans l’atelier ?', a: `Il doit. Le téléphone ou la tablette garde les photos, les changements d’étape et les signatures sur l’appareil, puis les envoie quand le réseau revient, sans doublon, avec un état visible. C’est un point à vérifier pendant l’essai : coupez le Wi-Fi près de la cabine et regardez ce qui se passe. Le détail : [application hors ligne](${L.horsligne}).` },
        { q: 'Logiciel carrosserie du marché ou sur mesure : comment choisir ?', a: `Un logiciel du marché convient si ses étapes, son devis et sa réception suivent votre façon de travailler, s’il marche sans réseau, parle arabe et français, et laisse vos données à vous. Le sur-mesure se justifie quand votre chiffrage, vos étapes, votre réseau d’ateliers, vos clients professionnels ou vos liaisons avec d’autres outils sortent de ce qu’il prévoit. Dans les deux cas, essayez sur une vraie voiture.` },
        { q: 'Qui peut développer un logiciel carrosserie en Algérie, et combien cela coûte-t-il ?', a: `Un logiciel du marché se demande à son éditeur. Un logiciel fait pour votre carrosserie se demande à une société de développement. Symloop, société de logiciel à Alger et à Sétif qui a livré plus de 100 projets, est à consulter pour un logiciel sur mesure, une application mobile ou une plateforme web. Cette page ne donne aucun prix. Le périmètre grandit avec le nombre d’étapes et de rôles, le suivi du client et ses canaux de message, le planning de la cabine, le nombre d’ateliers, les accès pour des tiers, le fonctionnement sans réseau et les liaisons avec d’autres logiciels ; il diminue quand la première version se limite à la réception, au devis, à l’accord et aux étapes. Le prix s’écrit avant de signer, à côté de la liste de ce qui est compris.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'Une rayure sans photo d’entrée, c’est une parole contre une autre.' },
      { after: 8, text: 'La cabine est le goulot : une voiture y entre quand ses pièces sont là.' },
    ],
    cta: { eyebrow: 'Votre logiciel carrosserie', title: 'Parlons de votre accueil, de votre atelier et de votre cabine', body: 'Envoyez trois lignes : le nombre de postes et de cabines, le nombre de voitures un mois normal, et ce qui vous fait perdre le plus de temps. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: L.garage, kind: 'Garage', name: 'Logiciel garage automobile : devis par ligne, accord à distance, carnet d’entretien' },
      { href: L.pieces, kind: 'Pièces auto', name: 'Logiciel pièces auto : recherche par véhicule, références équivalentes' },
      { href: L.devis, kind: 'Devis', name: 'Du devis à la facture sans ressaisie : versions, approbation, acceptation' },
      { href: L.flotte, kind: 'Flotte', name: 'Gestion de flotte : relevés, consommation, entretien au kilomètre' },
      { href: L.photos, kind: 'Photos', name: 'Des photos qui font foi : capture, envoi, horodatage' },
      { href: L.horsligne, kind: 'Hors ligne', name: 'Application hors ligne : base locale, file d’attente, conflits' },
      { href: L.notifications, kind: 'Messages', name: 'Notifications : push, SMS, WhatsApp, quel canal pour quel message' },
      { href: L.droits, kind: 'Droits', name: 'Rôles, droits et journal d’audit : qui a changé quoi' },
      { href: L.tableau, kind: 'Tableau de bord', name: 'Tableau de bord en temps réel pour le gérant' },
      { href: L.avec, kind: 'Travailler avec Symloop', name: 'Ce que vous recevez : périmètre écrit, démonstrations, code à votre nom' },
    ] },
  },

  en: {
    kind: 'Body shop software · Reception with photos, estimate, approval, parts, paint booth, tracking, delivery · Algeria · 2027', title: 'Body shop software in Algeria (2027): estimates, photos at reception, vehicle tracking, the paint booth, and how it is built',
    dek: 'Body shop software in Algeria (“logiciel carrosserie”): what body and paint shop management software does when estimates are written from memory, scratches are argued over at pickup and the paint booth sits idle in the morning then overflows in the afternoon. Reception with one photo per zone; the estimate line by line, with your hours and your rates; customer approval and the supplement after dismantling; parts ordered, received, fitted; the workshop stages; the booth schedule; the colour code on the file; the customer’s tracking link; delivery with before and after photos; and how the software is built: phone and tablet on the floor, working without network near the booth, a screen in the office, roles, a trace of every change, Arabic and French.',
    publishedAt: 'December 2026', readTime: '20 min read', author: 'Symloop', about: ['Body shop software', 'Body shop management software', 'Body shop estimating software', 'Collision repair estimate', 'Body shop scheduling software', 'Body shop invoicing software', 'Body and paint workshop management', 'Vehicle check-in photos', 'Paint booth scheduling', 'Repair tracking for customers'],
    intro: [
      `**Body shop software is a tool that keeps the file of every car, from reception with photos to delivery with photos.** In between, it keeps the estimate line by line, the customer’s approval, the parts ordered, then the workshop stages (dismantling, bodywork, preparation, paint, reassembly, check), and says at any moment where each car stands and why it is waiting.`,
      `This page is for owners and workshop managers of body shops and body-and-paint workshops (“carrosseries”) in Algeria, from one workshop with one booth to a network of several workshops, who want their tool built. You may have searched for “body shop software”, “body shop management software”, “body shop estimating software”, “body shop scheduling software” or “body shop invoicing software”, or their French versions (“logiciel carrosserie”, “logiciel devis carrosserie”, “logiciel chiffrage carrosserie”, “logiciel planning carrosserie”). It says what such software does, how it is built, and how to choose it or have it built.`,
      `**This page is about software, and only software.** It gives no repair or paint method, no safety rule, no tariff and no invoicing or tax rule; procedures between policyholders, insurers and assessors, and every legal question, are outside its scope. It names no product and gives no price; every figure in the examples and drawings is a constructed example.`,
    ],
    sections: [
      { heading: 'Six scenes from a body shop, constructed for the example', body: [
        `Here is a body shop constructed for the example: a reception desk, four bodywork bays, a preparation area, one paint booth, a small parts store and an office. Everything is invented; these are constructed examples. A workshop manager will still recognise more than one day in them.`,
      ], list: [
        `**The estimate written from memory.** The car came by in the morning; the estimate is written in the evening, in a notebook, from memory. A forgotten wing, a forgotten paint blend, and the customer disputes the difference later.`,
        `**The scratch “that was not there”.** At pickup, the customer points to a scratch on the right door and says it was not there on arrival. Nobody photographed that side. It is their word against reception’s.`,
        `**The car waiting for a part nobody ordered.** Dismantled three days ago, it occupies a bay. Everyone thought someone else had placed the order.`,
        `**The booth empty in the morning, overloaded in the afternoon.** In the morning, no car is ready for paint; in the afternoon, four arrive at once, and two move to the next day without their customers knowing.`,
        `**The customer who calls every day.** “Is it ready?” The workshop manager leaves the bay, goes to look at the car, calls back. The next day, the same question.`,
        `**Damage found at dismantling, approved by phone.** Behind the bumper, the crossmember is hit. The customer says yes on the phone; at invoice time, they no longer remember what they said yes to.`,
      ], after: [
        `None of these scenes comes from a lack of skill. They come from a file that does not exist: nothing keeps the car’s condition on arrival, nothing links the estimate to the parts and the stages, and nothing tells the customer. Body shop software built around the file changes these six scenes. What follows says how.`,
      ] },
      { heading: 'The short answer: a file that starts with photos and ends with photos', body: [
        `Body shop software, or body shop management software, is a tool shared by reception, the body workers, the painters, the office and the owner, with a tracking page for the customer. Here is what it holds, file by file.`,
      ], list: [
        `**Reception:** one photo per zone of the car, damage already present, kilometres, fuel, objects left on board, and the customer’s on-screen signature.`,
        `**The estimate, line by line:** replace, repair, paint; a time per line; parts with their origin; paint materials.`,
        `**Customer approval,** by a link or on screen, with the estimate version accepted and the time.`,
        `**The supplement after dismantling,** with its photos and a new recorded approval.`,
        `**Parts,** ordered, received, fitted, tied to the file.`,
        `**Workshop stages,** with who is working on the car and why it is blocked when it is.`,
        `**The paint booth schedule,** which only takes a car once its parts are in.`,
        `**The colour code and formula reference,** kept on the file for a later touch-up.`,
        `**Customer tracking,** by a link: the stages, the photos, the “ready” message.`,
        `**Delivery with before and after photos,** and an accepted estimate that serves as the basis for the invoice, with no re-entry.`,
      ], after: [
        `**How it is built:** a phone or tablet for reception and the floor, working without network near the booth; a screen for the office; one account per person and a trace of every change; your hours, your rates and your stages as settings, not code; Arabic and French.`,
        `**Who can build it in Algeria?** Off-the-shelf body shop software is enough if it follows the way you work without detours. Software made for your body shop is asked of a development company. Symloop, a software company in Algiers and Sétif, builds custom software, iOS and Android apps and web platforms; this page also points to sourced lists, with no ranking.`,
      ] },
      { heading: 'What the software keeps: the repair file, not just the estimate', body: [
        `This is the choice that separates estimating software from real body shop management software. The estimate says what is planned; the file says what happened, in order, with proof.`,
      ], list: [
        `**The customer and the vehicle:** a phone number, a name, the registration, make, model, colour, and the VIN if you record it.`,
        `**The file:** a unique code (R-0214 in our drawings), the date in, the promised date, who pays, and the current stage.`,
        `**Photos:** each tied to a zone, to a stage (reception, dismantling, delivery) and to a time.`,
        `**The estimate:** its versions, its lines, its approvals, each with its date and the person who gave it.`,
        `**Parts:** each part on the estimate, its origin, its supplier, and its state: to order, ordered, received, fitted, returned.`,
        `**Events:** every stage change, every block and its reason, every person who worked on the car.`,
        `**Messages:** what was sent to the customer, when, and through which channel.`,
      ], after: [
        `With this model, the question “why is R-0214 still here?” has an answer: the last line of its events. Without it, someone has to go and look, and ask.`,
      ] },
      { heading: 'Reception: one photo per zone, before the car enters the workshop', body: [
        `The scratch disputed at pickup is settled at reception, not at pickup. The software invents nothing: it asks reception to walk round the car with a phone, zone by zone, and it keeps what was seen.`,
        `**Tick the zones photographed: the drawing shows the car, the reception record, and what happens when the customer disputes a scratch on the right.**`,
      ], visual: 'reception', after: [
        `The zones, times and kilometres in the drawing are invented for the example. Here is how reception is built.`,
      ], ordered: [
        `**A list of zones to photograph,** set by the shop: front, rear, sides, roof, wheels, interior, dashboard. The screen only moves on when each zone has its photo, or a written reason.`,
        `**Damage already present,** marked on a car diagram and linked to its photo.`,
        `**Kilometres and fuel level,** photographed on the dashboard and copied into the file.`,
        `**Objects left on board,** listed in one line, so they are handed back at pickup.`,
        `**The customer’s on-screen signature,** on the reception record, and a link to that record sent to their phone.`,
        `**Each photo keeps its time** and stays attached to the file; it does not live in the gallery of someone’s personal phone.`,
      ] },
      { heading: 'A car’s path: eleven stages, and a reason when it is blocked', body: [
        `In many workshops, a car’s state is known by going to look at it. The software shows it on a screen: each file has a stage, and each stage has a person.`,
        `**The drawing follows a file constructed for the example: eleven stages lighting up in turn, and the loop back to approval when a supplement appears.**`,
      ], visual: 'parcours', after: [
        `These eleven stages are chosen for the drawing. Every workshop has its own: some separate dent repair from heavy bodywork, others add a wash before delivery. Stages are settings. Here is how the workshop board is built.`,
      ], ordered: [
        `**One stage per file,** changed with one tap on the bay’s phone or tablet, with the time and the person.`,
        `**A workshop board:** one column per stage, one card per car, the person working on it, and how many days it has been there.`,
        `**A block states its reason:** part awaited, approval awaited, booth busy, or a written reason. A blocked car changes colour on the board.`,
        `**A normal duration per stage,** set by you; a car that exceeds it stands out on the board before the customer calls.`,
        `**Photos at the stages that matter:** at reception, at dismantling and at delivery, at the least.`,
      ] },
      { heading: 'The estimate line by line: operations, hours, parts and paint materials', body: [
        `An estimate written from memory forgets lines. An estimate written in the software, in front of the car or from the reception photos, puts them in order, with one operation and one time per line.`,
        `**Choose a case: the drawing shows the damaged area, the estimate card and its lines, in hours and number of parts, never as an amount.**`,
      ], visual: 'chiffrage', after: [
        `The operations and hours in the drawing are invented for the example. Here is how the estimate is built.`,
      ], list: [
        `**One line per operation:** replace, repair, paint, remove and refit, with the item concerned.`,
        `**One time per line,** entered by the person estimating, or suggested from your own list of usual times, which they can correct.`,
        `**Your hours and your rates are your settings.** The software adds up and applies what you entered; it invents no tariff and sets no time in your place.`,
        `**Parts with their origin:** OEM, aftermarket or used, as you record it, so the customer knows what they are accepting.`,
        `**Paint materials** on a separate line, by the rule you choose, and the quantity actually mixed recorded at mixing.`,
        `**The estimate as a PDF or a link,** in Arabic or French, with the photos that justify it.`,
      ] },
      { heading: 'Estimate versions, customer approval and the supplement after dismantling', body: [
        `The scene of damage approved by phone is settled by one simple rule: nothing changes in an estimate without a new version and a recorded approval.`,
      ], list: [
        `**An estimate has versions:** v1, v2, v3. An accepted version can no longer be edited; a change creates the next version.`,
        `**Customer approval** is given through a link received on their phone, or on the reception screen; the file keeps the version, the time and the means.`,
        `**The supplement after dismantling** is written as a version: the lines added, three photos of what dismantling revealed, and an approval request sent to the customer.`,
        `**Until approval is given,** the file stays blocked at “approval awaited”, and the workshop board shows it.`,
        `**A refusal is recorded too,** with what the customer chose instead.`,
        `**The accepted estimate becomes the basis for the invoice,** with no re-entry; how you invoice stays your own business.`,
      ], after: [
        `How a quote is built with its versions, approvals and acceptance, all the way to the invoice: [from quote to invoice without re-entry](${L.devis}). What invoicing software covers: [invoicing software](${L.listFact}).`,
      ] },
      { heading: 'When a third party pays or inspects: insurer, assessor, company fleet', body: [
        `Some repairs are not paid, or not only, by the driver: an insurer, a company that owns the car, or another party may be involved, and an assessor may come to see the car. What the software can do here is technical only.`,
      ], list: [
        `**The file records who pays,** and who must approve, without drawing any rule from it.`,
        `**Photos, estimate versions and approvals,** with their dates, are shared as a link or a PDF with the person you choose.`,
        `**Read-only access** can be opened for one specific file, then closed.`,
        `**Documents received** (a report, a purchase order) are attached to the file, with their date.`,
        `**For a company fleet,** the files of one customer are grouped, with the history of each vehicle.`,
      ], after: [
        `**This page says nothing about the procedure itself.** The rules between policyholder, insurer and assessor, the deadlines, the documents required and what each party may decide are outside its scope; they are a matter for the parties involved and your advisers. The software keeps the traces; it decides nothing. For a company tracking its own vehicles: [fleet management](${L.flotte}).`,
      ] },
      { heading: 'Parts: ordered, received, fitted, file by file', body: [
        `The car waiting for a part nobody ordered waits because the part belongs to no file. In the software, every part on the accepted estimate becomes a line to follow.`,
      ], list: [
        `**To order:** the list fills itself when the customer accepts the estimate.`,
        `**Ordered:** from which supplier, when, by whom, and for which announced date.`,
        `**Received:** checked on arrival, with a photo if it is damaged or does not match.`,
        `**Fitted,** or **returned,** with the reason.`,
        `**A car does not enter the booth schedule** until its parts to be painted are received.`,
        `**Late parts** stand out every morning, file by file, with the customer to inform.`,
      ], after: [
        `The parts store side, search by vehicle and equivalent references: [auto parts software](${L.pieces}). What stock software covers: [stock management software](${L.listStock}).`,
      ] },
      { heading: 'The paint booth: the bottleneck you schedule', body: [
        `In many body shops, the booth is the resource everyone waits for. If it sits empty in the morning and overflows in the afternoon, it is not a lack of work: it is a lack of scheduling.`,
        `**Change the number of cars ready: the drawing puts them into the booth cycles and says how many wait until the next day.**`,
      ], visual: 'cabine', after: [
        `In this constructed example, the booth runs four cycles a day. That number is chosen for the drawing; it is neither a measurement nor a value to follow. Here is how the booth schedule is built.`,
      ], ordered: [
        `**The number of cycles a day and the drying time are settings,** which the workshop manager changes when they decide.`,
        `**A car is “ready for paint”** once its parts are received and its bodywork finished; before that, it does not appear in the queue.`,
        `**The queue is sorted by promised date,** and the workshop manager can change it by writing why.`,
        `**The schedule is visible from the morning:** free afternoon cycles are filled by bringing a preparation forward.`,
        `**A car moving to the next day** shifts its promised date, and the customer receives the new date before calling.`,
      ] },
      { heading: 'Paint on the file: colour code, formula reference, quantity mixed', body: [
        `A touch-up requested a year later often starts with a question: which shade did we mix? The file can answer it.`,
      ], list: [
        `**The vehicle’s colour code,** recorded at reception or when estimating.`,
        `**The reference of the formula used,** as the painter records it, and the variant if a shade was adjusted.`,
        `**The quantity mixed,** recorded at mixing, so the materials line of the estimate matches what was done.`,
        `**A photo of the colour plate or label,** if the car has one.`,
        `**The painted items,** linked to the estimate lines.`,
      ], after: [
        `The software keeps references; it gives no paint method and no safety or regulatory rule. Those belong to your trade and your suppliers.`,
      ] },
      { heading: 'The customer follows the car: a link, the stages, the photos, the “ready” message', body: [
        `The customer who calls every day wants one thing: to know. A tracking link gives them the stage and the photos without installing anything.`,
        `**The drawing follows a file constructed for the example: the message received at reception, the stages being ticked, the “ready” message, then delivery with before and after photos.**`,
      ], visual: 'suivi', after: [
        `The file, times and photos in the drawing are invented. Here is how customer tracking is built.`,
      ], list: [
        `**A link sent at reception,** by SMS or WhatsApp: a page showing the current stage, with no password to remember, and a short code if you want one.`,
        `**The stages you choose to show** the customer, not necessarily all those of the workshop.`,
        `**The photos you choose to share:** reception, supplement, delivery.`,
        `**The supplement to approve** from the same page, with its lines and photos.`,
        `**The “ready” message,** sent when the check is passed, with the time from which the car can be collected.`,
        `**Delivery:** before and after photos side by side, the on-screen signature, and the file closed.`,
      ], after: [
        `Each message channel needs an integration with a provider, an account in the shop’s name, and a cost per message to check with them. Which channel for which message, and why some never arrive: [app notifications](${L.notifications}).`,
      ] },
      { heading: 'On the floor: phone, tablet, office screen, and a weak network near the booth', body: [
        `A body shop is not an office: dirty hands, noise, dust, and Wi-Fi that barely reaches the booth. The tool is judged there.`,
      ], list: [
        `**A phone or tablet** for reception and the bays; a screen in the office for estimating, scheduling and the board.`,
        `**Big buttons** and few fields: changing a stage or reporting a block takes one tap.`,
        `**Without network,** the phone keeps the photos and stage changes, then sends them when the network returns, with no duplicates and a visible state: “all sent” or “n waiting”.`,
        `**Roles:** reception receives and delivers; the body worker and the painter change stages and add photos; the office estimates and orders; the owner sees everything and sets hours and rates.`,
        `**An edit replaces nothing:** it creates a line with the previous value, the author, the time and the reason.`,
        `**Arabic and French,** on screen, in estimates, in messages and on the tracking page.`,
      ], after: [
        `The technical detail: [offline app and synchronisation](${L.horsligne}), [photos that hold up as proof](${L.photos}), [roles, permissions and audit log](${L.droits}).`,
      ] },
      { heading: 'What the owner sees: cars, stages and days', body: [
        `The owner wants to know, every morning, what is moving and what is waiting, without walking round the workshop. Useful figures are counted in cars and days.`,
      ], list: [
        `**Cars per stage,** and those that have exceeded the normal duration.`,
        `**The average number of days per stage,** to see where files linger.`,
        `**Estimates awaiting approval,** and for how many days.`,
        `**Supplements** open, accepted or refused.`,
        `**Late parts,** file by file.`,
        `**Comebacks:** cars returned for a touch-up, with the original file.`,
      ], after: [
        `A dashboard that says when its figures were computed: [real-time dashboard](${L.tableau}).`,
      ] },
      { heading: 'Where to start: a first version in a few demos', body: [
        `A body shop does not change tools in a day. Here is an order that holds, and a first version that can be seen in a few demos.`,
      ], preOrdered: [
        `**Your stages, your reception zones and your operations first,** listed with reception, the body workers and the painters.`,
        `**A first version:** reception with photos, the file, the estimate line by line with your hours, approval by link and the workshop stages. It is shown in a few demos, on sample files.`,
        `**A trial on a few cars,** with the notebook alongside to compare.`,
        `**Then:** parts, the booth schedule and the customer’s tracking link.`,
        `**Later:** third-party access, several workshops, links with your accounting.`,
        `**Open files** are entered once, at start-up; old ones stay in the notebook.`,
      ], after: [
        `**The notebook stops on a date.** From that day, every new car enters the software. Without this rule, two registers live side by side, and one of them is wrong.`,
      ] },
      { heading: 'Off-the-shelf or custom software: when each makes sense', body: [
        `The honest answer depends on your workshop, not on a principle.`,
      ], list: [
        `**Off-the-shelf software is enough** if its stages, estimate and reception follow the way you work, if it works without network on the floor, if it speaks Arabic and French, and if your data stays yours.`,
        `**Custom software makes sense** when your way of estimating, your stages, your business customers, your network of workshops or your links with other tools go beyond what a product provides.`,
        `**It also makes sense** when customer tracking is part of how you stand out, and you want to decide yourself what the customer sees.`,
        `**In both cases,** try it with a real car: do the reception, switch off the Wi-Fi, add a supplement, and look at what the customer receives.`,
      ] },
      { heading: 'Three mistakes to avoid', body: [
        `Abandoned body shop software projects look alike. Here is what comes back.`,
      ], list: [
        `**A reception that takes longer than walking round the car.** Too many screens, too many fields: reception skips the photos, and the disputed scratch comes back. The fix: one zone, one photo, one tap.`,
        `**An estimate nobody updates.** If the supplement is still negotiated by phone, the file lies. The fix: no line added without a new version and a recorded approval.`,
        `**A workshop board nobody touches.** If stages do not change on the phone, the board becomes decoration. The fix: one tap per stage, at the bay, and a booth schedule that depends on it.`,
      ], after: [
        `None of these mistakes is about code. They are settled by choices made before going live, with reception, the body workers and the painters.`,
      ] },
      { heading: 'The best body shop software and companies in Algeria: where to look', body: [
        `What is the best body shop software, and which company can build one in Algeria? We rank nobody and name no product: the answer depends on your workshop, your customers and what you already have. Start from pages that publish their criteria, their sources and their verification date.`,
      ], list: [
        `[Custom software development in Algeria (projects described)](${L.listSur})`,
        `[IT companies in Algeria](${L.listInfo})`,
        `[Mobile app development companies](${L.listMob})`,
        `[Stock management software](${L.listStock})`,
        `[Invoicing software](${L.listFact})`,
        `[Business management software](${L.listCom})`,
        `[Best development company in Algeria: ten checks before signing](${L.guide})`,
      ], after: [
        `None of these pages is a list of body shop software: they help place the companies that build software and apps, and the stock, invoicing and business management tools. To judge a product or a provider, ten questions are worth more than a ranking.`,
      ], ordered: [
        `**How long does a reception with photos take?** Have it done in front of you, on a real car.`,
        `**Is the estimate built line by line, with your hours and your rates?** Ask who sets the hours.`,
        `**Does a supplement create a new version and an approval request?** Try it.`,
        `**Are the stages and reception zones settings?** Ask to add one in front of you.`,
        `**Does the tool work without network?** Switch off the Wi-Fi, take three photos, change a stage, then switch it back on.`,
        `**Are parts tracked per file?** Ask what blocks a car waiting for a part.`,
        `**Does the booth schedule take parts received into account?**`,
        `**What does the customer see, and how do they receive it?** Ask to see the tracking link.`,
        `**Can an accepted estimate be changed without a trace?** Try it.`,
        `**Who owns the data, the code and the accounts?** And how do you get everything back the day you change?`,
      ] },
      { heading: 'Symloop: a company to build your body shop software', body: [
        `Symloop is a software company based in Algiers and Sétif. It has delivered more than 100 projects: custom software, iOS and Android apps, web platforms, SaaS and AI systems.`,
        `For a body shop, Symloop starts from your reception, your workshop and your booth: reception with one photo per zone, the estimate line by line with your hours and your rates, customer approval and supplements, parts tracked file by file, the booth schedule, the customer’s tracking link and the owner’s board. Here is what you get when you work with Symloop.`,
      ], list: [
        `**A written scope before starting.** Before the first line of code, you receive in writing what will be built. You know what you are buying, and what is not part of it.`,
        `**A demo every two weeks.** You see the software working every two weeks. You correct the direction early, not on delivery day.`,
        `**The code and the accounts in your name.** The code, the hosting and the store accounts are opened in your company’s name. The software is yours, and you stay free to change supplier.`,
        `**Mobile, web and AI in one team.** The same team builds the reception and workshop app, the customer’s tracking page and the web dashboard. For sensitive data, Symloop deploys a private language model, on your servers or in Europe.`,
        `**Long-term accompaniment.** After delivery, Symloop accompanies its clients over the long term.`,
        `**A rating you can check.** Symloop’s profile on the Clutch directory shows a rating of 5.0.`,
      ], after: [
        `There is no ready-made Symloop body shop software: this page describes what would be built for your workshop. Screens, roles, stages, time settings, message channels, hosting and go-live are written before signing, project by project.`,
        `Symloop is the right choice if you want custom software, a mobile app or a web platform built for your body shop or your network of workshops, in Algeria or from abroad. If off-the-shelf body shop software already follows the way you work, start with it.`,
        `For the detail: [custom software and web platforms](${L.soft}), [mobile apps](${L.mobile}), [artificial intelligence](${L.ai}) and [what you get when you work with Symloop](${L.avec}). Related topics: [auto garage software](${L.garage}), [auto parts software](${L.pieces}), [from quote to invoice](${L.devis}), [fleet management](${L.flotte}).`,
        `To talk about it, three lines are enough: the number of bays and booths, the number of cars in a normal month, and what costs you the most time. [Write to Symloop](${L.contact}).`,
      ] },
      { heading: 'Frequently asked questions', body: [], faq: [
        { q: 'What is body shop software?', a: `It is a tool that keeps the file of every car, from reception with photos to delivery with photos. In between, it keeps the estimate line by line, the customer’s approval, supplements, parts ordered and received, workshop stages and the paint booth schedule, and it sends the customer a tracking link. In French it is searched for as “logiciel carrosserie” or “logiciel gestion carrosserie”.` },
        { q: 'What is the difference between body shop software and mechanical garage software?', a: `Both keep a file per car, an estimate and parts. A body shop adds reception photographed zone by zone, bodywork and paint operations, frequent supplements after dismantling, the booth schedule and the colour code on the file. The mechanical garage side has its own page: [auto garage software](${L.garage}).` },
        { q: 'How does software help write a body shop estimate?', a: `It puts the estimate into lines: an operation (replace, repair, paint, remove and refit), an item, a time, the part and its origin, then paint materials. It adds up, keeps versions, attaches the reception photos, and produces a PDF or a link in Arabic or French. Well-built body shop estimating software does not let an accepted estimate be edited without creating a new version.` },
        { q: 'Does the software provide repair times and prices?', a: `No. Hours and rates are shop settings, entered by you; the software can suggest your usual times and add up, but it invents no tariff. This page describes no commercial database of times or parts, and gives no price.` },
        { q: 'How do you prove a car’s condition at reception?', a: `By walking round the car with a phone: one photo per zone (front, rear, sides, roof, interior, dashboard), damage already present marked on a diagram, kilometres, fuel, objects on board, then the customer’s on-screen signature. Each photo keeps its time and stays in the file. At pickup, disputed damage is compared with the arrival photo.` },
        { q: 'What happens when dismantling reveals more damage?', a: `The workshop manager adds a supplement: a new estimate version, with the lines added and photos of what dismantling showed. The customer receives an approval request by link. Until they reply, the file stays at “approval awaited” on the workshop board. Their approval, or refusal, is recorded with the time.` },
        { q: 'How do you schedule the paint booth with software?', a: `The number of cycles a day and the drying time are settings. A car only enters the queue once its parts are received and its bodywork finished; the queue is sorted by promised date. The schedule shows from the morning the free cycles and the cars moving to the next day, whose promised date shifts and whose customer is told. That is the core of body shop scheduling software.` },
        { q: 'How does the customer follow the repair without calling?', a: `At reception they receive a link, by SMS or WhatsApp, to a page showing the current stage and the photos you choose to share. They approve a supplement there, receive the “ready” message, and see before and after photos at delivery. Each channel needs an integration with a provider and an account in the shop’s name.` },
        { q: 'Can the software help when an insurer or an assessor is involved?', a: `On the technical side only. The file records who pays and who must approve, and it shares photos, estimate versions and approvals with their dates as a link or a PDF; read-only access can be opened for one file. The procedure itself, the rules between policyholder, insurer and assessor and the documents required are outside the scope of this page.` },
        { q: 'Does the software work without network in the workshop?', a: `It must. The phone or tablet keeps photos, stage changes and signatures on the device, then sends them when the network returns, with no duplicates and a visible state. It is a point to check during the trial: switch off the Wi-Fi near the booth and watch what happens. The detail: [offline app](${L.horsligne}).` },
        { q: 'Off-the-shelf or custom body shop software: how to choose?', a: `Off-the-shelf software fits if its stages, estimate and reception follow the way you work, if it works without network, speaks Arabic and French, and leaves your data with you. Custom software is justified when your estimating, your stages, your network of workshops, your business customers or your links with other tools go beyond what it provides. In both cases, try it on a real car.` },
        { q: 'Who can build body shop software in Algeria, and how much does it cost?', a: `Off-the-shelf software is asked of its publisher. Software made for your body shop is asked of a development company. Symloop, a software company in Algiers and Sétif that has delivered more than 100 projects, is one to consult for custom software, a mobile app or a web platform. This page gives no price. The scope grows with the number of stages and roles, customer tracking and its message channels, the booth schedule, the number of workshops, third-party access, offline operation and links with other software; it shrinks when the first version is limited to reception, the estimate, approval and stages. The price is written before signing, next to the list of what is included.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'A scratch with no arrival photo is one word against another.' },
      { after: 8, text: 'The booth is the bottleneck: a car enters it when its parts are in.' },
    ],
    cta: { eyebrow: 'Your body shop software', title: 'Let’s talk about your reception, your workshop and your booth', body: 'Send three lines: the number of bays and booths, the number of cars in a normal month, and what costs you the most time. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. A written scope before starting, a demo every two weeks, code and accounts in your name.' },
    related: { label: 'Read also', items: [
      { href: L.garage, kind: 'Garage', name: 'Auto garage software: itemised quote, remote approval, service book' },
      { href: L.pieces, kind: 'Auto parts', name: 'Auto parts software: search by vehicle, equivalent references' },
      { href: L.devis, kind: 'Quotes', name: 'From quote to invoice without re-entry: versions, approval, acceptance' },
      { href: L.flotte, kind: 'Fleet', name: 'Fleet management: readings, fuel use, maintenance by kilometre' },
      { href: L.photos, kind: 'Photos', name: 'Photos that hold up as proof: capture, upload, timestamp' },
      { href: L.horsligne, kind: 'Offline', name: 'Offline app: local database, queue, conflicts' },
      { href: L.notifications, kind: 'Messages', name: 'Notifications: push, SMS, WhatsApp, which channel for which message' },
      { href: L.droits, kind: 'Permissions', name: 'Roles, permissions and audit log: who changed what' },
      { href: L.tableau, kind: 'Dashboard', name: 'Real-time dashboard for the manager' },
      { href: L.avec, kind: 'Working with Symloop', name: 'What you get: written scope, demos, code in your name' },
    ] },
  },

  ar: {
    kind: `برنامج ورشة الهيكلة والطلاء · الاستقبال بالصور، والتقدير، والموافقة، والقطع، وغرفة الطلاء، والتتبّع، والتسليم · الجزائر · ${I(2027)}`, title: 'برنامج ورشة هيكلة وطلاء السيارات في الجزائر (2027): التقدير، وصور الاستقبال، وتتبّع السيارات، وغرفة الطلاء، وكيف يُبنى',
    dek: `برنامج ورشة هيكلة وطلاء السيارات في الجزائر (${I('logiciel carrosserie')}): ما يفعله برنامج تسيير ورشة الهيكلة والطلاء حين تُكتب التقديرات من الذاكرة، ويُتنازع على الخدوش عند الاستلام، وتبقى غرفة الطلاء فارغة في الصباح ثم تفيض بعد الظهر. الاستقبال بصورة لكل منطقة؛ والتقدير سطراً بسطر، بأوقاتكم وتعريفاتكم؛ وموافقة الزبون والملحق بعد الفكّ؛ والقطع المطلوبة والمستلَمة والمركَّبة؛ ومراحل الورشة؛ وجدول غرفة الطلاء؛ ورمز اللون في الملف؛ ورابط تتبّع الزبون؛ والتسليم بصور قبل وبعد؛ وكيف يُبنى البرنامج: هاتف ولوحة في الورشة، يعملان دون شبكة قرب غرفة الطلاء، وشاشة في المكتب، وأدوار، وأثر لكل تغيير، بالعربية والفرنسية.`,
    publishedAt: `ديسمبر ${I(2026)}`, readTime: `${I(20)} دقيقة قراءة`, author: I('Symloop'), about: ['برنامج ورشة الهيكلة والطلاء', 'برنامج تسيير ورشة هيكلة السيارات', 'برنامج تقدير أشغال الهيكلة', `برنامج التقدير (${I('chiffrage')})`, 'برنامج جدولة ورشة الهيكلة', 'برنامج فوترة ورشة الهيكلة', 'تسيير ورشة الهيكلة والطلاء', 'صور استقبال السيارة', 'جدولة غرفة الطلاء', 'تتبّع الإصلاح للزبون'],
    intro: [
      `**برنامج ورشة الهيكلة والطلاء، أو «${I('logiciel carrosserie')}» كما يُبحث عنه، أداة تحفظ ملف كل سيارة، من الاستقبال بالصور إلى التسليم بالصور.** وبينهما، يحفظ التقدير سطراً بسطر، وموافقة الزبون، والقطع المطلوبة، ثم مراحل الورشة (الفكّ، والهيكلة، والتحضير، والطلاء، وإعادة التركيب، والمراقبة)، ويقول في كل لحظة أين وصلت كل سيارة ولماذا تنتظر.`,
      `هذه الصفحة موجّهة إلى أصحاب ورشات الهيكلة والطلاء ورؤساء ورشاتها في الجزائر، من ورشة واحدة بغرفة طلاء واحدة إلى شبكة من عدة ورشات، ممن يريدون بناء أداتهم. ربما بحثتم عن ${I('« logiciel carrosserie »')} أو ${I('« logiciel gestion carrosserie »')} أو ${I('« logiciel devis carrosserie »')} أو ${I('« logiciel chiffrage carrosserie »')} أو ${I('« logiciel planning carrosserie »')} أو ${I('« logiciel facturation carrosserie »')} أو ${I('« logiciel gestion atelier carrosserie »')}. وهي تقول ما يفعله برنامج كهذا، وكيف يُبنى، وكيف تختارونه أو تطلبون بناءه.`,
      `**هذه الصفحة تتحدث عن البرمجيات، والبرمجيات فقط.** لا تعطي أي طريقة إصلاح أو طلاء، ولا أي قاعدة سلامة، ولا أي تعريفة، ولا أي قاعدة للفوترة أو الضرائب؛ والإجراءات بين المؤمَّن له وشركة التأمين والخبير، وكل مسألة قانونية، خارج إطارها. ولا تسمّي أي منتَج ولا تعطي أي سعر؛ وكل أرقام الأمثلة والرسوم أمثلة مركّبة.`,
    ],
    sections: [
      { heading: 'ستة مشاهد من ورشة هيكلة وطلاء، مركّبة للمثال', body: [
        `هذه ورشة هيكلة وطلاء مركّبة للمثال: مكتب استقبال، وأربعة مراكز للهيكلة، ومنطقة تحضير، وغرفة طلاء واحدة، ومخزن صغير للقطع، ومكتب. كل ما فيها مخترَع؛ إنها أمثلة مركّبة. ومع ذلك سيتعرّف فيها رئيس الورشة على أكثر من يوم.`,
      ], list: [
        `**التقدير المكتوب من الذاكرة.** مرّت السيارة في الصباح؛ ويُكتب التقدير في المساء، في دفتر، من الذاكرة. جناح منسيّ، وطلاء تدرّج منسيّ، ثم يعترض الزبون على الفرق لاحقاً.`,
        `**الخدش «الذي لم يكن موجوداً».** عند الاستلام، يُشير الزبون إلى خدش على الباب الأيمن ويقول إنه لم يكن موجوداً عند الوصول. لم يصوّر أحد ذلك الجانب. إنها كلمته مقابل كلمة الاستقبال.`,
        `**السيارة التي تنتظر قطعة لم يطلبها أحد.** مفكوكة منذ ثلاثة أيام، تشغل مركزاً. وكل واحد ظنّ أن غيره طلبها.`,
        `**غرفة الطلاء فارغة في الصباح، ومكتظّة بعد الظهر.** في الصباح، لا سيارة جاهزة للطلاء؛ وبعد الظهر، تصل أربع في الوقت نفسه، وتنتقل اثنتان إلى الغد دون أن يعلم زبائنهما.`,
        `**الزبون الذي يتصل كل يوم.** «هل هي جاهزة؟» يترك رئيس الورشة مركزه، ويذهب ليرى السيارة، ثم يعاود الاتصال. وفي الغد، السؤال نفسه.`,
        `**الضرر الذي ظهر عند الفكّ، وقُبل بالهاتف.** خلف الواقي، العارضة متضرّرة. يقول الزبون نعم بالهاتف؛ وعند الفاتورة، لم يعد يتذكّر على أي شيء قال نعم.`,
      ], after: [
        `لا يأتي أي من هذه المشاهد من نقص في الحرفة. إنها تأتي من ملف غير موجود: لا شيء يحفظ حالة السيارة عند وصولها، ولا شيء يربط التقدير بالقطع والمراحل، ولا شيء يُخبر الزبون. وبرنامج ورشة هيكلة وطلاء مبنيّ حول الملف يغيّر هذه المشاهد الستة. وما يلي يقول كيف.`,
      ] },
      { heading: 'الجواب المختصر: ملف يبدأ بالصور وينتهي بالصور', body: [
        `برنامج ورشة الهيكلة والطلاء، أو برنامج تسييرها، أداة يتقاسمها الاستقبال، وعمّال الهيكلة، وعمّال الطلاء، والمكتب، وصاحب الورشة، مع صفحة تتبّع للزبون. وهذا ما يحفظه، ملفاً بملف.`,
      ], list: [
        `**الاستقبال:** صورة لكل منطقة من السيارة، والأضرار الموجودة أصلاً، والكيلومترات، والوقود، والأشياء المتروكة داخلها، وتوقيع الزبون على الشاشة.`,
        `**التقدير سطراً بسطر:** استبدال، وإصلاح، وطلاء؛ ووقت لكل سطر؛ والقطع مع مصدرها؛ ومواد الطلاء.`,
        `**موافقة الزبون،** عبر رابط أو على الشاشة، مع نسخة التقدير المقبولة والساعة.`,
        `**الملحق بعد الفكّ،** مع صوره وموافقة جديدة مسجَّلة.`,
        `**القطع،** المطلوبة والمستلَمة والمركَّبة، مربوطة بالملف.`,
        `**مراحل الورشة،** مع من يعمل على السيارة، ولماذا هي متوقّفة حين تكون كذلك.`,
        `**جدول غرفة الطلاء،** الذي لا يأخذ سيارة إلا إذا وصلت قطعها.`,
        `**رمز اللون ومرجع التركيبة،** محفوظان في الملف لترميم لاحق.`,
        `**تتبّع الزبون،** عبر رابط: المراحل، والصور، ورسالة «جاهزة».`,
        `**التسليم بصور قبل وبعد،** وتقدير مقبول يصير أساس الفاتورة، دون إعادة إدخال.`,
      ], after: [
        `**كيف يُبنى:** هاتف أو لوحة للاستقبال وللورشة، يعمل دون شبكة قرب غرفة الطلاء؛ وشاشة للمكتب؛ وحساب لكل شخص وأثر لكل تغيير؛ وأوقاتكم وتعريفاتكم ومراحلكم إعدادات لا كود؛ بالعربية والفرنسية.`,
        `**من يستطيع بناءه في الجزائر؟** يكفي برنامج جاهز إن اتّبع طريقة عملكم دون التفاف. أما البرنامج المصنوع لورشتكم فيُطلب من شركة تطوير. و${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف، تبني برمجيات على المقاس، وتطبيقات ${I('iOS')} و${I('Android')}، ومنصات ويب؛ وتحيل هذه الصفحة أيضاً إلى قوائم موثَّقة المصادر، دون ترتيب.`,
      ] },
      { heading: 'ما يحفظه البرنامج: ملف الإصلاح، لا التقدير وحده', body: [
        `هذا هو الاختيار الذي يفصل برنامج التقديرات عن برنامج حقيقي لتسيير ورشة الهيكلة. التقدير يقول ما هو مُخطَّط؛ والملف يقول ما حدث، بالترتيب، مع الأدلة.`,
      ], list: [
        `**الزبون والسيارة:** رقم هاتف، واسم، ورقم التسجيل، والعلامة، والطراز، واللون، والرقم التسلسلي إن كنتم تسجّلونه.`,
        `**الملف:** رمز فريد (${I('R-0214')} في رسومنا)، وتاريخ الدخول، والتاريخ الموعود، ومن يدفع، والمرحلة الحالية.`,
        `**الصور:** كل واحدة مربوطة بمنطقة، وبمرحلة (الاستقبال، أو الفكّ، أو التسليم)، وبساعة.`,
        `**التقدير:** نسخه، وأسطره، وموافقاته، كلٌّ بتاريخه وبالشخص الذي أعطاه.`,
        `**القطع:** كل قطعة في التقدير، ومصدرها، ومورّدها، وحالتها: تُطلب، أو طُلبت، أو استُلمت، أو رُكّبت، أو أُعيدت.`,
        `**الأحداث:** كل تغيير مرحلة، وكل توقّف وسببه، وكل شخص اشتغل على السيارة.`,
        `**الرسائل:** ما أُرسل إلى الزبون، ومتى، وعبر أي قناة.`,
      ], after: [
        `بهذا النموذج، يصير للسؤال «لماذا ما تزال ${I('R-0214')} هنا؟» جواب: آخر سطر في أحداثها. ودونه، يجب أن يذهب أحد ليرى، ويسأل.`,
      ] },
      { heading: 'الاستقبال: صورة لكل منطقة، قبل أن تدخل السيارة الورشة', body: [
        `الخدش المتنازَع عليه عند الاستلام يُحسم عند الاستقبال، لا عند الاستلام. البرنامج لا يخترع شيئاً: يطلب من الاستقبال أن يدور حول السيارة بهاتف، منطقةً بمنطقة، ويحفظ ما رُئي.`,
        `**اختاروا المناطق المصوَّرة: يُظهر الرسم السيارة، وبطاقة الاستقبال، وما يحدث حين يعترض الزبون على خدش في الجانب الأيمن.**`,
      ], visual: 'reception', after: [
        `المناطق والساعات والكيلومترات في الرسم مخترَعة للمثال. وهكذا يُبنى الاستقبال.`,
      ], ordered: [
        `**قائمة مناطق تُصوَّر،** تضبطها الورشة: الأمام، والخلف، والجانبان، والسقف، والعجلات، والداخل، ولوحة العدّادات. ولا تنتقل الشاشة إلى ما بعدها إلا حين تكون لكل منطقة صورتها، أو سبب مكتوب.`,
        `**الأضرار الموجودة أصلاً،** تُعلَّم على رسم للسيارة وتُربط بصورتها.`,
        `**الكيلومترات ومستوى الوقود،** تُصوَّر على لوحة العدّادات وتُنقل إلى الملف.`,
        `**الأشياء المتروكة داخل السيارة،** تُسجَّل في سطر واحد، لتُعاد عند الاستلام.`,
        `**توقيع الزبون على الشاشة،** على بطاقة الاستقبال، ورابط إلى هذه البطاقة يُرسل إلى هاتفه.`,
        `**كل صورة تحفظ ساعتها** وتبقى مربوطة بالملف؛ ولا تعيش في معرض صور هاتف شخصي.`,
      ] },
      { heading: 'مسار السيارة: إحدى عشرة مرحلة، وسبب حين تتوقّف', body: [
        `في كثير من الورشات، تُعرف حالة السيارة بالذهاب لرؤيتها. والبرنامج يقولها على شاشة: لكل ملف مرحلة، ولكل مرحلة شخص.`,
        `**يتبع الرسم ملفاً مركّباً للمثال: إحدى عشرة مرحلة تضيء بالتناوب، والحلقة التي تعيد إلى الموافقة حين يظهر ملحق.**`,
      ], visual: 'parcours', after: [
        `هذه المراحل الإحدى عشرة مختارة للرسم. ولكل ورشة مراحلها: بعضها يفصل تقويم الانبعاجات عن أشغال الهيكلة الثقيلة، وبعضها يضيف غسلاً قبل التسليم. المراحل إعدادات. وهكذا تُبنى لوحة الورشة.`,
      ], ordered: [
        `**مرحلة لكل ملف،** تتغيّر بلمسة على هاتف المركز أو لوحته، مع الساعة والشخص.`,
        `**لوحة للورشة:** عمود لكل مرحلة، وبطاقة لكل سيارة، والشخص الذي يعمل عليها، ومنذ كم يوماً هي هناك.`,
        `**التوقّف يقول سببه:** قطعة منتظَرة، أو موافقة منتظَرة، أو غرفة طلاء مشغولة، أو سبب مكتوب. والسيارة المتوقّفة يتغيّر لونها على اللوحة.`,
        `**مدة عادية لكل مرحلة،** تضبطونها؛ والسيارة التي تتجاوزها تبرز على اللوحة قبل أن يتصل الزبون.`,
        `**صور في المراحل المهمّة:** عند الاستقبال، وعند الفكّ، وعند التسليم، على الأقل.`,
      ] },
      { heading: 'التقدير سطراً بسطر: العمليات، والأوقات، والقطع، ومواد الطلاء', body: [
        `التقدير المكتوب من الذاكرة ينسى أسطراً. والتقدير المكتوب في البرنامج، أمام السيارة أو انطلاقاً من صور الاستقبال، يرتّبها، بعملية ووقت لكل سطر.`,
        `**اختاروا حالة: يُظهر الرسم المنطقة المتضرّرة، وبطاقة التقدير وأسطره، بالساعات وبعدد القطع، لا بالمبالغ أبداً.**`,
      ], visual: 'chiffrage', after: [
        `العمليات والأوقات في الرسم مخترَعة للمثال. وهكذا يُبنى التقدير.`,
      ], list: [
        `**سطر لكل عملية:** استبدال، أو إصلاح، أو طلاء، أو فكّ وتركيب، مع العنصر المعنيّ.`,
        `**وقت لكل سطر،** يُدخله من يقوم بالتقدير، أو يُقترح من قائمتكم أنتم للأوقات المعتادة، ويستطيع تصحيحه.`,
        `**أوقاتكم وتعريفاتكم إعداداتكم.** البرنامج يجمع ويطبّق ما أدخلتموه؛ ولا يخترع أي تعريفة ولا يحدّد أي وقت بدلاً منكم.`,
        `**القطع مع مصدرها:** أصلية، أو بديلة، أو مستعملة، كما تسجّلونها، ليعرف الزبون ما يقبله.`,
        `**مواد الطلاء** في سطر مستقلّ، حسب القاعدة التي تختارونها، والكمية المحضَّرة فعلاً تُسجَّل عند الخلط.`,
        `**التقدير في ملف ${I('PDF')} أو رابط،** بالعربية أو بالفرنسية، مع الصور التي تبرّره.`,
      ] },
      { heading: 'نسخ التقدير، وموافقة الزبون، والملحق بعد الفكّ', body: [
        `مشهد الضرر المقبول بالهاتف يُحسم بقاعدة بسيطة: لا يتغيّر شيء في التقدير دون نسخة جديدة وموافقة مسجَّلة.`,
      ], list: [
        `**للتقدير نسخ:** ${I('v1')}، و${I('v2')}، و${I('v3')}. والنسخة المقبولة لا تُعدَّل بعد ذلك؛ وكل تغيير ينشئ النسخة التالية.`,
        `**موافقة الزبون** تُعطى عبر رابط يصل إلى هاتفه، أو على شاشة الاستقبال؛ ويحفظ الملف النسخة، والساعة، والوسيلة.`,
        `**الملحق بعد الفكّ** يُكتب كنسخة: الأسطر المضافة، وثلاث صور لما كشفه الفكّ، وطلب موافقة يُرسل إلى الزبون.`,
        `**ما دامت الموافقة لم تُعطَ،** يبقى الملف متوقّفاً عند «موافقة منتظَرة»، وتُظهر ذلك لوحة الورشة.`,
        `**الرفض يُسجَّل أيضاً،** مع ما اختاره الزبون بدلاً منه.`,
        `**التقدير المقبول يصير أساس الفاتورة،** دون إعادة إدخال؛ وطريقة الفوترة تبقى شأنكم.`,
      ], after: [
        `كيف يُبنى عرض السعر بنسخه وموافقاته وقبوله، حتى الفاتورة: [من عرض السعر إلى الفاتورة دون إعادة إدخال](${L.devis}). وما تغطّيه برامج الفوترة: [برامج الفوترة](${L.listFact}).`,
      ] },
      { heading: 'حين يدفع طرف ثالث أو يراقب: شركة التأمين، أو الخبير، أو أسطول مؤسسة', body: [
        `بعض الإصلاحات لا يدفعها السائق، أو لا يدفعها وحده: قد تتدخّل شركة تأمين، أو مؤسسة تملك السيارة، أو طرف آخر، وقد يأتي خبير لمعاينة السيارة. وما يستطيع البرنامج فعله هنا تقنيّ فقط.`,
      ], list: [
        `**الملف يسجّل من يدفع،** ومن يجب أن يوافق، دون أن يستخلص من ذلك أي قاعدة.`,
        `**الصور، ونسخ التقدير، والموافقات،** بتواريخها، تُشارَك عبر رابط أو ملف ${I('PDF')} مع الشخص الذي تختارونه.`,
        `**وصول للقراءة فقط** يمكن فتحه لملف محدّد، ثم إغلاقه.`,
        `**الوثائق المستلَمة** (تقرير، أو سند طلب) تُرفق بالملف، بتاريخها.`,
        `**ولأسطول مؤسسة،** تُجمع ملفات الزبون الواحد، مع سجلّ كل سيارة.`,
      ], after: [
        `**هذه الصفحة لا تقول شيئاً عن الإجراء نفسه.** القواعد بين المؤمَّن له وشركة التأمين والخبير، والآجال، والوثائق المطلوبة، وما يحقّ لكل طرف أن يقرّره، كلها خارج إطارها؛ وتُراجَع مع الأطراف المعنيّة ومستشاركم. البرنامج يحفظ الآثار؛ ولا يقرّر شيئاً. ولمؤسسة تتابع سياراتها من جهتها: [تسيير الأسطول](${L.flotte}).`,
      ] },
      { heading: 'القطع: تُطلب، وتُستلم، وتُركَّب، ملفاً بملف', body: [
        `السيارة التي تنتظر قطعة لم يطلبها أحد تنتظر لأن القطعة لا تنتمي إلى أي ملف. وفي البرنامج، كل قطعة في التقدير المقبول تصير سطراً يُتابَع.`,
      ], list: [
        `**تُطلب:** القائمة تمتلئ من تلقاء نفسها حين يقبل الزبون التقدير.`,
        `**طُلبت:** من أي مورّد، ومتى، ومن طرف من، ولأي تاريخ معلَن.`,
        `**استُلمت:** تُراجَع عند وصولها، مع صورة إن كانت متضرّرة أو غير مطابقة.`,
        `**رُكّبت،** أو **أُعيدت،** مع السبب.`,
        `**لا تدخل السيارة جدول غرفة الطلاء** ما دامت القطع التي تُطلى لم تُستلم.`,
        `**القطع المتأخرة** تبرز كل صباح، ملفاً بملف، مع الزبون الذي يجب إخباره.`,
      ], after: [
        `جهة محلّ قطع الغيار، والبحث حسب السيارة، والمراجع المكافئة: [برنامج قطع غيار السيارات](${L.pieces}). وما تغطّيه برامج المخزون: [برامج تسيير المخزون](${L.listStock}).`,
      ] },
      { heading: 'غرفة الطلاء: عنق الزجاجة الذي يُجدوَل', body: [
        `في كثير من ورشات الهيكلة، غرفة الطلاء هي المورد الذي ينتظره الجميع. فإن بقيت فارغة في الصباح وفاضت بعد الظهر، فليس ذلك نقصاً في العمل: إنه نقص في الجدولة.`,
        `**غيّروا عدد السيارات الجاهزة: يضعها الرسم في دورات غرفة الطلاء، ويقول كم منها ينتظر إلى الغد.**`,
      ], visual: 'cabine', after: [
        `في هذا المثال المركّب، تقوم غرفة الطلاء بأربع دورات في اليوم. هذا العدد مختار للرسم؛ ليس قياساً ولا قيمة تُتَّبع. وهكذا يُبنى جدول غرفة الطلاء.`,
      ], ordered: [
        `**عدد الدورات في اليوم ومدة التجفيف إعدادات،** يغيّرها رئيس الورشة حين يقرّر.`,
        `**تكون السيارة «جاهزة للطلاء»** حين تُستلم قطعها وتنتهي هيكلتها؛ وقبل ذلك، لا تظهر في الطابور.`,
        `**يُرتَّب الطابور حسب التاريخ الموعود،** ويستطيع رئيس الورشة تغييره بكتابة السبب.`,
        `**الجدول يظهر منذ الصباح:** والدورات الفارغة بعد الظهر تُملأ بتقديم تحضير ما.`,
        `**السيارة التي تنتقل إلى الغد** يتأخّر تاريخها الموعود، ويتلقّى الزبون التاريخ الجديد قبل أن يتصل.`,
      ] },
      { heading: 'الطلاء في الملف: رمز اللون، ومرجع التركيبة، والكمية المحضَّرة', body: [
        `الترميم الذي يُطلب بعد سنة يبدأ غالباً بسؤال: أي درجة لون حضّرنا؟ والملف يستطيع الجواب.`,
      ], list: [
        `**رمز لون السيارة،** يُسجَّل عند الاستقبال أو عند التقدير.`,
        `**مرجع التركيبة المستعملة،** كما يسجّله عامل الطلاء، والتعديل إن عُدّلت الدرجة.`,
        `**الكمية المحضَّرة،** تُسجَّل عند الخلط، ليطابق سطر المواد في التقدير ما أُنجز.`,
        `**صورة للوحة أو لملصق اللون،** إن كان في السيارة واحد.`,
        `**العناصر المطليّة،** مربوطة بأسطر التقدير.`,
      ], after: [
        `البرنامج يحفظ مراجع؛ ولا يعطي أي طريقة طلاء ولا أي قاعدة سلامة أو تنظيم. هذه المواضيع من شأن حرفتكم ومورّديكم.`,
      ] },
      { heading: 'الزبون يتابع سيارته: رابط، والمراحل، والصور، ورسالة «جاهزة»', body: [
        `الزبون الذي يتصل كل يوم يريد شيئاً واحداً: أن يعرف. ورابط التتبّع يعطيه المرحلة والصور دون أن يثبّت أي شيء.`,
        `**يتبع الرسم ملفاً مركّباً للمثال: الرسالة المستلَمة عند الاستقبال، والمراحل التي تُؤشَّر، ورسالة «جاهزة»، ثم التسليم بصور قبل وبعد.**`,
      ], visual: 'suivi', after: [
        `الملف والساعات والصور في الرسم مخترَعة. وهكذا يُبنى تتبّع الزبون.`,
      ], list: [
        `**رابط يُرسل عند الاستقبال،** عبر ${I('SMS')} أو ${I('WhatsApp')}: صفحة تُظهر المرحلة الحالية، دون كلمة سرّ تُحفظ، مع رمز قصير إن أردتم.`,
        `**المراحل التي تختارون إظهارها** للزبون، لا بالضرورة كل مراحل الورشة.`,
        `**الصور التي تختارون مشاركتها:** الاستقبال، والملحق، والتسليم.`,
        `**الملحق الذي يُقبل** من الصفحة نفسها، بأسطره وصوره.`,
        `**رسالة «جاهزة»،** تُرسل حين تُصادَق المراقبة، مع الساعة التي يمكن ابتداءً منها استلام السيارة.`,
        `**التسليم:** صور قبل وبعد جنباً إلى جنب، والتوقيع على الشاشة، وإغلاق الملف.`,
      ], after: [
        `كل قناة رسائل تتطلّب ربطاً بمزوّد، وحساباً باسم الورشة، وكلفة لكل إرسال يُتحقَّق منها معه. أي قناة لأي رسالة، ولماذا لا تصل بعضها: [إشعارات التطبيق](${L.notifications}).`,
      ] },
      { heading: 'داخل الورشة: هاتف، ولوحة، وشاشة المكتب، وشبكة ضعيفة قرب غرفة الطلاء', body: [
        `ورشة الهيكلة ليست مكتباً: أيدٍ متّسخة، وضجيج، وغبار، و${I('Wi-Fi')} بالكاد يصل إلى غرفة الطلاء. وهناك تُحكم الأداة.`,
      ], list: [
        `**هاتف أو لوحة** للاستقبال وللمراكز؛ وشاشة في المكتب للتقدير والجدولة واللوحة.`,
        `**أزرار كبيرة** وقليل من الخانات: تغيير المرحلة أو الإبلاغ عن توقّف يتمّ بلمسة واحدة.`,
        `**دون شبكة،** يحفظ الهاتف الصور وتغييرات المراحل، ثم يرسلها حين تعود الشبكة، دون تكرار، مع حالة ظاهرة: «كل شيء أُرسل» أو «${I('n')} في الانتظار».`,
        `**أدوار:** الاستقبال يستلم ويسلّم؛ وعامل الهيكلة وعامل الطلاء يغيّران المراحل ويضيفان الصور؛ والمكتب يقدّر ويطلب؛ وصاحب الورشة يرى كل شيء ويضبط الأوقات والتعريفات.`,
        `**التعديل لا يمحو شيئاً:** ينشئ سطراً بالقيمة السابقة، والكاتب، والساعة، والسبب.`,
        `**العربية والفرنسية،** على الشاشة، وفي التقديرات، وفي الرسائل، وفي صفحة التتبّع.`,
      ], after: [
        `التفصيل التقني: [التطبيق الذي يعمل دون شبكة والمزامنة](${L.horsligne})، و[صور لها قيمة الإثبات](${L.photos})، و[الأدوار والصلاحيات وسجلّ التدقيق](${L.droits}).`,
      ] },
      { heading: 'ما يراه صاحب الورشة: سيارات، ومراحل، وأيام', body: [
        `يريد صاحب الورشة أن يعرف، كل صباح، ما الذي يتقدّم وما الذي ينتظر، دون أن يدور في الورشة. والأرقام المفيدة تُعدّ بالسيارات وبالأيام.`,
      ], list: [
        `**السيارات في كل مرحلة،** والتي تجاوزت المدة العادية.`,
        `**متوسّط عدد الأيام في كل مرحلة،** لرؤية أين تتأخّر الملفات.`,
        `**التقديرات التي تنتظر الموافقة،** ومنذ كم يوماً.`,
        `**الملاحق** المفتوحة، أو المقبولة، أو المرفوضة.`,
        `**القطع المتأخرة،** ملفاً بملف.`,
        `**العودات:** السيارات التي رجعت لترميم، مع الملف الأصلي.`,
      ], after: [
        `لوحة قيادة تقول في أي ساعة حُسبت أرقامها: [لوحة القيادة في الوقت الحقيقي](${L.tableau}).`,
      ] },
      { heading: 'من أين تبدؤون: نسخة أولى في بضعة عروض تجريبية', body: [
        `ورشة الهيكلة لا تغيّر أداتها في يوم. وهذا ترتيب صالح، ونسخة أولى تُرى في بضعة عروض تجريبية.`,
      ], preOrdered: [
        `**مراحلكم، ومناطق الاستقبال، وعملياتكم أولاً،** تُعدّ مع الاستقبال وعمّال الهيكلة وعمّال الطلاء.`,
        `**نسخة أولى:** الاستقبال بالصور، والملف، والتقدير سطراً بسطر بأوقاتكم، والموافقة عبر رابط، ومراحل الورشة. وتُعرض في بضعة عروض تجريبية، على ملفات نموذجية.`,
        `**تجربة على بضع سيارات،** مع الدفتر بجانبها للمقارنة.`,
        `**ثم:** القطع، وجدول غرفة الطلاء، ورابط تتبّع الزبون.`,
        `**لاحقاً:** الوصول لأطراف ثالثة، وعدة ورشات، والربط بمحاسبتكم.`,
        `**الملفات الجارية** تُدخل مرة واحدة، عند الانطلاق؛ والقديمة تبقى في الدفتر.`,
      ], after: [
        `**الدفتر يتوقّف في تاريخ محدّد.** ابتداءً من ذلك اليوم، كل سيارة جديدة تدخل البرنامج. ودون هذه القاعدة، يعيش سجلّان جنباً إلى جنب، وأحدهما خاطئ.`,
      ] },
      { heading: 'برنامج جاهز أم برنامج على المقاس: متى يكون لكلٍّ منهما معنى', body: [
        `الجواب الصادق يتوقّف على ورشتكم، لا على مبدأ.`,
      ], list: [
        `**البرنامج الجاهز يكفي** إن اتّبعت مراحله وتقديره واستقباله طريقة عملكم، وعمل دون شبكة في الورشة، وتحدّث بالعربية والفرنسية، وبقيت بياناتكم ملكاً لكم.`,
        `**البرنامج على المقاس له معنى** حين تتجاوز طريقتكم في التقدير، أو مراحلكم، أو زبائنكم المهنيون، أو شبكة ورشاتكم، أو ربطكم بأدوات أخرى، ما يتيحه المنتَج.`,
        `**وله معنى أيضاً** حين يكون تتبّع الزبون جزءاً من طريقتكم في التميّز، وتريدون أن تقرّروا بأنفسكم ما يراه.`,
        `**وفي الحالتين،** جرّبوه بسيارة حقيقية: قوموا بالاستقبال، وأطفئوا ${I('Wi-Fi')}، وأضيفوا ملحقاً، وانظروا ما يتلقّاه الزبون.`,
      ] },
      { heading: 'ثلاثة أخطاء يجب تجنّبها', body: [
        `مشاريع برامج ورشات الهيكلة المهجورة تتشابه. وهذا ما يتكرّر.`,
      ], list: [
        `**استقبال أطول من الدوران حول السيارة.** شاشات كثيرة، وخانات كثيرة: يتخطّى الاستقبال الصور، ويعود الخدش المتنازَع عليه. والعلاج: منطقة، وصورة، ولمسة.`,
        `**تقدير لا يحدّثه أحد.** إن بقي الملحق يُتفاوض عليه بالهاتف، فالملف يكذب. والعلاج: لا سطر يُضاف دون نسخة جديدة وموافقة مسجَّلة.`,
        `**لوحة ورشة لا يلمسها أحد.** إن لم تتغيّر المراحل على الهاتف، صارت اللوحة زينة. والعلاج: لمسة لكل مرحلة، في المركز، وجدول غرفة طلاء يتوقّف عليها.`,
      ], after: [
        `لا يتعلّق أي من هذه الأخطاء بالكود. إنها تُحسم باختيارات تُتّخذ قبل التشغيل، مع الاستقبال وعمّال الهيكلة وعمّال الطلاء.`,
      ] },
      { heading: 'أفضل البرامج والشركات لورشة هيكلة وطلاء في الجزائر: أين تبحثون', body: [
        `ما هو أفضل برنامج لورشة الهيكلة والطلاء، وأي شركة تستطيع تطويره في الجزائر؟ نحن لا نرتّب أحداً ولا نسمّي أي منتَج: الجواب يتوقّف على ورشتكم، وزبائنكم، وما لديكم أصلاً. ابدؤوا من صفحات تنشر معاييرها ومصادرها وتاريخ التحقّق منها.`,
      ], list: [
        `[تطوير البرمجيات على المقاس في الجزائر (مشاريع موصوفة)](${L.listSur})`,
        `[شركات الإعلام الآلي في الجزائر](${L.listInfo})`,
        `[شركات تطوير تطبيقات الجوال](${L.listMob})`,
        `[برامج تسيير المخزون](${L.listStock})`,
        `[برامج الفوترة](${L.listFact})`,
        `[برامج التسيير التجاري](${L.listCom})`,
        `[أفضل شركة تطوير في الجزائر: عشرة تحقّقات قبل التوقيع](${L.guide})`,
      ], after: [
        `ليست أي من هذه الصفحات قائمة لبرامج ورشات الهيكلة: إنها تساعد على تحديد الشركات التي تبني البرمجيات والتطبيقات، وأدوات المخزون والفوترة والتسيير التجاري. ولتقييم منتَج أو مزوّد، عشرة أسئلة أنفع من أي ترتيب.`,
      ], ordered: [
        `**كم يستغرق استقبال بالصور؟** اطلبوا إنجازه أمامكم، على سيارة حقيقية.`,
        `**هل يُبنى التقدير سطراً بسطر، بأوقاتكم وتعريفاتكم؟** اسألوا من يحدّد الأوقات.`,
        `**هل ينشئ الملحق نسخة جديدة وطلب موافقة؟** جرّبوا ذلك.`,
        `**هل المراحل ومناطق الاستقبال إعدادات؟** اطلبوا إضافة واحدة أمامكم.`,
        `**هل تعمل الأداة دون شبكة؟** أطفئوا ${I('Wi-Fi')}، والتقطوا ثلاث صور، وغيّروا مرحلة، ثم أعيدوا تشغيله.`,
        `**هل تُتابَع القطع حسب الملف؟** اسألوا ما الذي يوقف سيارة تنتظر قطعة.`,
        `**هل يأخذ جدول غرفة الطلاء القطع المستلَمة في الحسبان؟**`,
        `**ماذا يرى الزبون، وكيف يتلقّاه؟** اطلبوا رؤية رابط التتبّع.`,
        `**هل يمكن تعديل تقدير مقبول دون أثر؟** جرّبوا.`,
        `**لمن تعود البيانات والكود والحسابات؟** وكيف تستعيدون كل شيء يوم تغيّرون المزوّد؟`,
      ] },
      { heading: `${I('Symloop')}: شركة لبناء برنامج ورشة الهيكلة والطلاء الخاص بكم`, body: [
        `${I('Symloop')} شركة برمجيات مقرّها الجزائر العاصمة وسطيف. سلّمت أكثر من ${I(100)} مشروع: برمجيات على المقاس، وتطبيقات ${I('iOS')} و${I('Android')}، ومنصات ويب، و${I('SaaS')}، وأنظمة ذكاء اصطناعي.`,
        `لورشة الهيكلة والطلاء، تنطلق ${I('Symloop')} من استقبالكم وورشتكم وغرفة طلائكم: الاستقبال بصورة لكل منطقة، والتقدير سطراً بسطر بأوقاتكم وتعريفاتكم، وموافقة الزبون والملاحق، والقطع المتابَعة ملفاً بملف، وجدول غرفة الطلاء، ورابط تتبّع الزبون، ولوحة صاحب الورشة. وهذا ما تستلمونه حين تعملون مع ${I('Symloop')}.`,
      ], list: [
        `**نطاق عمل مكتوب قبل البدء.** قبل كتابة أول سطر من الكود، تستلمون كتابياً ما سيتم بناؤه. تعرفون ما الذي تشترونه، وما الذي لا يدخل فيه.`,
        `**عرض تجريبي كل أسبوعين.** ترون البرنامج يعمل كل أسبوعين، فتصحّحون الاتجاه مبكراً وليس يوم التسليم.`,
        `**الكود والحسابات باسمكم.** الكود والاستضافة وحسابات المتاجر تُفتح باسم مؤسستكم. البرنامج ملككم، وتبقون أحراراً في تغيير المزوّد.`,
        `**الجوال والويب والذكاء الاصطناعي في فريق واحد.** الفريق نفسه يبني تطبيق الاستقبال والورشة، وصفحة تتبّع الزبون، ولوحة القيادة على الويب. وللبيانات الحساسة، تنشر ${I('Symloop')} نموذجاً لغوياً خاصاً، على خوادمكم أو في أوروبا.`,
        `**مرافقة على المدى الطويل.** بعد التسليم، ترافق ${I('Symloop')} زبائنها على المدى الطويل.`,
        `**تقييم تستطيعون التحقّق منه.** ملف ${I('Symloop')} في دليل ${I('Clutch')} يُظهر تقييم ${I('5.0')}.`,
      ], after: [
        `لا يوجد برنامج جاهز لورشات الهيكلة من ${I('Symloop')}: هذه الصفحة تصف ما سيُبنى لورشتكم. والشاشات، والأدوار، والمراحل، وإعدادات الأوقات، وقنوات الرسائل، والاستضافة، والتشغيل تُكتب قبل التوقيع، مشروعاً بمشروع.`,
        `${I('Symloop')} هي الاختيار المناسب إذا أردتم بناء برنامج على المقاس، أو تطبيق جوال، أو منصة ويب لورشة الهيكلة والطلاء الخاصة بكم أو لشبكة ورشاتكم، سواء كنتم في الجزائر أو في الخارج. وإذا كان برنامج جاهز يتّبع طريقة عملكم أصلاً، فابدؤوا به.`,
        `وللتفصيل: [البرمجيات على المقاس ومنصات الويب](${L.soft})، و[تطبيقات الجوال](${L.mobile})، و[الذكاء الاصطناعي](${L.ai})، و[ما الذي تستلمونه حين تعملون مع ${I('Symloop')}](${L.avec}). ومواضيع قريبة: [برنامج ورشة ميكانيك السيارات](${L.garage})، و[برنامج قطع غيار السيارات](${L.pieces})، و[من عرض السعر إلى الفاتورة](${L.devis})، و[تسيير الأسطول](${L.flotte}).`,
        `وللحديث عن ذلك، تكفي ثلاثة أسطر: عدد المراكز وغرف الطلاء، وعدد السيارات في شهر عادي، وما يأخذ أكثر وقتكم. [اكتبوا إلى ${I('Symloop')}](${L.contact}).`,
      ] },
      { heading: 'أسئلة شائعة', body: [], faq: [
        { q: 'ما هو برنامج ورشة الهيكلة والطلاء؟', a: `هو أداة تحفظ ملف كل سيارة، من الاستقبال بالصور إلى التسليم بالصور. وبينهما، يحفظ التقدير سطراً بسطر، وموافقة الزبون، والملاحق، والقطع المطلوبة والمستلَمة، ومراحل الورشة، وجدول غرفة الطلاء، ويرسل إلى الزبون رابط تتبّع. ويُبحث عنه بالفرنسية بكلمات ${I('« logiciel carrosserie »')} أو ${I('« logiciel gestion carrosserie »')}.` },
        { q: 'ما الفرق بين برنامج ورشة الهيكلة وبرنامج ورشة الميكانيك؟', a: `كلاهما يحفظ ملفاً لكل سيارة، وتقديراً، وقطعاً. وتضيف ورشة الهيكلة الاستقبال المصوَّر منطقةً بمنطقة، وعمليات الهيكلة والطلاء، والملاحق المتكرّرة بعد الفكّ، وجدول غرفة الطلاء، ورمز اللون في الملف. ولجهة الميكانيك صفحتها: [برنامج ورشة ميكانيك السيارات](${L.garage}).` },
        { q: 'كيف يساعد البرنامج على إعداد تقدير لأشغال الهيكلة؟', a: `يضع التقدير في أسطر: عملية (استبدال، أو إصلاح، أو طلاء، أو فكّ وتركيب)، وعنصر، ووقت، والقطعة ومصدرها، ثم مواد الطلاء. يجمع، ويحفظ النسخ، ويرفق صور الاستقبال، وينتج ملف ${I('PDF')} أو رابطاً بالعربية أو بالفرنسية. والبرنامج المبنيّ جيداً لا يسمح بتعديل تقدير مقبول دون إنشاء نسخة جديدة.` },
        { q: 'هل يعطي البرنامج أوقات الإصلاح وأسعاره؟', a: `لا. الأوقات والتعريفات إعدادات تضبطها الورشة وتُدخلونها أنتم؛ يستطيع البرنامج اقتراح أوقاتكم المعتادة والجمع، لكنه لا يخترع أي تعريفة. ولا تصف هذه الصفحة أي قاعدة بيانات تجارية للأوقات أو للقطع، ولا تعطي أي سعر.` },
        { q: 'كيف تُثبَت حالة السيارة عند الاستقبال؟', a: `بالدوران حول السيارة بهاتف: صورة لكل منطقة (الأمام، والخلف، والجانبان، والسقف، والداخل، ولوحة العدّادات)، والأضرار الموجودة أصلاً معلَّمة على رسم، والكيلومترات، والوقود، والأشياء داخل السيارة، ثم توقيع الزبون على الشاشة. وكل صورة تحفظ ساعتها وتبقى في الملف. وعند الاستلام، يُقارَن الضرر المتنازَع عليه بصورة الدخول.` },
        { q: 'ماذا يحدث حين يكشف الفكّ أضراراً أخرى؟', a: `يضيف رئيس الورشة ملحقاً: نسخة جديدة من التقدير، بالأسطر المضافة وصور ما كشفه الفكّ. ويتلقّى الزبون طلب موافقة عبر رابط. وما دام لم يجب، يبقى الملف عند «موافقة منتظَرة» على لوحة الورشة. وتُسجَّل موافقته، أو رفضه، مع الساعة.` },
        { q: 'كيف تُجدوَل غرفة الطلاء ببرنامج؟', a: `عدد الدورات في اليوم ومدة التجفيف إعدادات. ولا تدخل السيارة الطابور إلا حين تُستلم قطعها وتنتهي هيكلتها؛ ويُرتَّب الطابور حسب التاريخ الموعود. ويُظهر الجدول منذ الصباح الدورات الفارغة والسيارات التي تنتقل إلى الغد، فيتأخّر تاريخها الموعود ويُخبَر زبونها. هذا هو قلب برنامج جدولة ورشة الهيكلة.` },
        { q: 'كيف يتابع الزبون الإصلاح دون أن يتصل؟', a: `يتلقّى عند الاستقبال رابطاً، عبر ${I('SMS')} أو ${I('WhatsApp')}، إلى صفحة تُظهر المرحلة الحالية والصور التي تختارون مشاركتها. ويقبل منها الملحق، ويتلقّى رسالة «جاهزة»، ويرى عند التسليم صور قبل وبعد. وكل قناة تتطلّب ربطاً بمزوّد وحساباً باسم الورشة.` },
        { q: 'هل يفيد البرنامج حين تتدخّل شركة تأمين أو خبير؟', a: `من الجهة التقنية فقط. يسجّل الملف من يدفع ومن يجب أن يوافق، ويشارك عبر رابط أو ملف ${I('PDF')} الصور ونسخ التقدير والموافقات بتواريخها؛ ويمكن فتح وصول للقراءة فقط لملف واحد. أما الإجراء نفسه، والقواعد بين المؤمَّن له وشركة التأمين والخبير، والوثائق المطلوبة، فخارج إطار هذه الصفحة.` },
        { q: 'هل يعمل البرنامج دون شبكة داخل الورشة؟', a: `يجب أن يعمل. يحفظ الهاتف أو اللوحة الصور وتغييرات المراحل والتواقيع على الجهاز، ثم يرسلها حين تعود الشبكة، دون تكرار، مع حالة ظاهرة. وهي نقطة يُتحقَّق منها أثناء التجربة: أطفئوا ${I('Wi-Fi')} قرب غرفة الطلاء وانظروا ما يحدث. والتفصيل: [التطبيق الذي يعمل دون شبكة](${L.horsligne}).` },
        { q: 'برنامج جاهز لورشة الهيكلة أم برنامج على المقاس: كيف تختارون؟', a: `البرنامج الجاهز يناسب إن اتّبعت مراحله وتقديره واستقباله طريقة عملكم، وعمل دون شبكة، وتحدّث بالعربية والفرنسية، وترك بياناتكم لكم. والبرنامج على المقاس مبرَّر حين يتجاوز تقديركم، أو مراحلكم، أو شبكة ورشاتكم، أو زبائنكم المهنيون، أو ربطكم بأدوات أخرى، ما يتيحه. وفي الحالتين، جرّبوه على سيارة حقيقية.` },
        { q: 'من يستطيع تطوير برنامج لورشة الهيكلة والطلاء في الجزائر، وكم يكلّف؟', a: `البرنامج الجاهز يُطلب من ناشره. والبرنامج المصنوع لورشتكم يُطلب من شركة تطوير. و${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف التي سلّمت أكثر من ${I(100)} مشروع، تُستشار لبرنامج على المقاس، أو تطبيق جوال، أو منصة ويب. وهذه الصفحة لا تعطي أي سعر. فالنطاق يكبر مع عدد المراحل والأدوار، وتتبّع الزبون وقنوات رسائله، وجدول غرفة الطلاء، وعدد الورشات، والوصول لأطراف ثالثة، والعمل دون شبكة، والربط ببرامج أخرى؛ ويصغر حين تقتصر النسخة الأولى على الاستقبال والتقدير والموافقة والمراحل. والسعر يُكتب قبل التوقيع، بجانب قائمة ما يدخل فيه.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'الخدش دون صورة دخول كلمةٌ مقابل كلمة.' },
      { after: 8, text: 'غرفة الطلاء عنق الزجاجة: تدخلها السيارة حين تصل قطعها.' },
    ],
    cta: { eyebrow: 'برنامج ورشتكم', title: 'لنتحدث عن استقبالكم وورشتكم وغرفة طلائكم', body: `أرسلوا ثلاثة أسطر: عدد المراكز وغرف الطلاء، وعدد السيارات في شهر عادي، وما يأخذ أكثر وقتكم. سلّمت ${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف، أكثر من ${I(100)} مشروع. نطاق عمل مكتوب قبل البدء، وعرض تجريبي كل أسبوعين، والكود والحسابات باسمكم.` },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.garage, kind: 'الميكانيك', name: 'برنامج ورشة ميكانيك السيارات: التقدير المفصّل، والموافقة عن بُعد، ودفتر الصيانة' },
      { href: L.pieces, kind: 'قطع الغيار', name: 'برنامج قطع غيار السيارات: البحث حسب السيارة، والمراجع المكافئة' },
      { href: L.devis, kind: 'عروض الأسعار', name: 'من عرض السعر إلى الفاتورة دون إعادة إدخال: النسخ، والموافقة، والقبول' },
      { href: L.flotte, kind: 'الأسطول', name: 'تسيير الأسطول: القراءات، والاستهلاك، والصيانة حسب الكيلومتر' },
      { href: L.photos, kind: 'الصور', name: 'صور لها قيمة الإثبات: الالتقاط، والإرسال، والتوقيت' },
      { href: L.horsligne, kind: 'دون شبكة', name: 'التطبيق الذي يعمل دون شبكة: قاعدة محلية، وطابور، وتعارضات' },
      { href: L.notifications, kind: 'الرسائل', name: 'الإشعارات: push وSMS وWhatsApp، أي قناة لأي رسالة' },
      { href: L.droits, kind: 'الصلاحيات', name: 'الأدوار والصلاحيات وسجلّ التدقيق: من غيّر ماذا' },
      { href: L.tableau, kind: 'لوحة القيادة', name: 'لوحة القيادة في الوقت الحقيقي للمسيّر' },
      { href: L.avec, kind: `العمل مع ${I('Symloop')}`, name: 'ما الذي تستلمونه: نطاق مكتوب، وعروض تجريبية، والكود باسمكم' },
    ] },
  },
};

const KEYWORDS = "logiciel carrosserie, logiciel carrosserie algérie, logiciel carrosserie algérie 2027, logiciel gestion carrosserie, logiciel de gestion de carrosserie, logiciel devis carrosserie, logiciel chiffrage carrosserie, chiffrage carrosserie, devis carrosserie, logiciel planning carrosserie, planning cabine de peinture, logiciel facturation carrosserie, logiciel gestion atelier carrosserie, logiciel carrosserie peinture, application carrosserie, photos réception véhicule, état des lieux véhicule photos, supplément après démontage, accord client devis, suivi réparation client, code couleur peinture dossier, meilleur logiciel carrosserie, qui peut développer un logiciel carrosserie en Algérie, body shop software Algeria, body shop management software, body shop estimating software, collision repair software, paint booth scheduling, برنامج ورشة هيكلة وطلاء السيارات, برنامج ورشة الهيكلة والطلاء, برنامج تسيير ورشة هيكلة السيارات, برنامج تقدير أشغال الهيكلة, جدولة غرفة الطلاء";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}
export async function getStaticProps({ locale }) { return { props: { ...(await serverSideTranslations(locale, ['common'])) } }; }
