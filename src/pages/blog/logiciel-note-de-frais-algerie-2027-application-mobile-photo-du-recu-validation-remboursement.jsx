import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/logiciel-note-de-frais-algerie-2027-application-mobile-photo-du-recu-validation-remboursement.mjs';

const SLUG = 'logiciel-note-de-frais-algerie-2027-application-mobile-photo-du-recu-validation-remboursement';
const FIGURES = ['pile', 'recu', 'parcours'];
const DATE = '2026-12-22';
const I = (x) => '⁦' + x + '⁩';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  contact: '/contact/',
  clutch: 'https://clutch.co/profile/symloop-technology',
  listMob: '/entreprises-developpement-application-mobile-algerie/',
  listTopApp: '/top-entreprises-developpement-application-algerie/',
  listSur: '/developpement-logiciel-sur-mesure-algerie/',
  listCompta: '/logiciels-comptabilite-algerie/',
  listRh: '/logiciels-rh-algerie/',
  listErp: '/logiciels-erp-algerie/',
  achats: '/blog/tout-le-monde-achete-et-personne-ne-sait-combien-on-a-depense-demandes-d-achat-application-algerie-2027-approbation-budget-engage-bon-commande/',
  droits: '/blog/roles-droits-journal-d-audit-application-algerie-2027-qui-voit-quoi-qui-modifie-quoi-qui-a-change-ce-prix-acces-par-agence-approbations/',
  auto: '/blog/automatisation-entreprise-algerie-2027-quelles-taches-automatiser-d-abord/',
  agent: '/blog/agent-ia-entreprise-algerie-2027-par-ou-commencer-ce-qui-marche/',
  publier: '/blog/comment-publier-une-application-algerie-2027-google-play-app-store-compte-au-nom-de-l-entreprise-tests-revue-refus-huit-semaines/',
  avec: '/blog/travailler-avec-symloop-ce-que-vous-recevez-perimetre-ecrit-demos-code-a-votre-nom-2027/',
  choisir: '/blog/entreprise-developpement-logiciel-algerie-2027-sur-mesure-ou-logiciel-existant-comment-choisir/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  lire: '/blog/lire-factures-bons-de-commande-pieces-par-ia-algerie-2027-photo-en-champs-verifies-schema-controles-validation-humaine-erp/',
  photos: '/blog/photos-qui-font-foi-application-algerie-2027-capture-compression-envoi-reprenable-stockage-objet-empreinte-horodatage-acces-signe/',
  reprise: '/blog/reprendre-ses-donnees-excel-ancien-logiciel-nouvelle-application-algerie-2027-migration-nettoyage-doublons-repetition-bascule-sans-perte/',
  flotte: '/blog/le-carburant-coute-plus-que-prevu-et-personne-ne-sait-pourquoi-gestion-de-flotte-application-algerie-2027-releves-consommation-entretien-au-km/',
  tableau: '/blog/tableau-de-bord-temps-reel-gerant-algerie-2027-evenements-agregats-fraicheur-une-definition-par-chiffre-alertes-whatsapp/',
  budget: '/blog/logiciel-suivi-budgetaire-algerie-2027-budget-par-centre-de-cout-engage-realise-reste-a-engager-atterrissage-ecarts-transferts-entre-lignes/',
  archiver: '/blog/comment-archiver-des-documents-en-entreprise-en-algerie-2027-papier-et-numerique-plan-de-classement-nom-des-fichiers-numerisation-recherche/',
  integrer: '/blog/integrer-logiciel-existant-api-algerie-2027-comptabilite-erp-caisse-webhooks-exports-sans-api/',
  caisse: '/blog/la-caisse-ne-tombe-jamais-juste-sessions-de-caisse-application-algerie-2027-fond-de-caisse-comptage-a-l-aveugle-ecart-depot-en-banque/',
  groupe: '/blog/trois-societes-un-gerant-trois-fichiers-application-multi-societes-algerie-2027-referentiels-partages-transferts-inter-societes-vue-groupe/',
  heberger: '/blog/heberger-application-algerie-ou-europe-2027-ou-mettre-serveurs-et-donnees-latence-paiement-sauvegardes-reprise-montage-mixte/',
};

const CONTENT = {
  fr: {
    kind: 'Logiciel note de frais · Application mobile · Reçu, validation, remboursement · Algérie · 2027', title: 'Logiciel note de frais en Algérie (2027) : application mobile, photo du reçu, validation, remboursement, et comment elle est construite',
    dek: 'Logiciel note de frais en Algérie : ce que fait une application de gestion des notes de frais quand les reçus dorment des semaines dans une boîte à gants, que le tableur se remplit de mémoire en fin de mois, que le manager signe une pile sans la lire et que personne ne sait dire où en est un remboursement. La mission ; la photo du reçu, même sans réseau ; la lecture automatique et ce qu’elle lit mal ; les catégories et la politique de l’entreprise ; les kilomètres et le carburant ; le circuit de validation ; les doublons ; l’avance et son solde ; le remboursement ; l’export comptable et l’archive ; le tableau de bord ; les accès ; l’IA ; l’hébergement ; produit du marché, module ou sur mesure, et quelles entreprises consulter.',
    publishedAt: 'Décembre 2026', readTime: '22 min de lecture', author: 'Symloop', about: ['Logiciel note de frais', 'Application note de frais', 'Gestion des notes de frais', 'Application gestion des notes de frais', 'Logiciel gestion notes de frais', 'Logiciel ordre de mission', 'Application frais de déplacement', 'Lecture automatique des reçus'],
    intro: [
      `**Logiciel note de frais : un logiciel de note de frais, le plus souvent une application mobile, suit chaque dépense faite pour l’entreprise, du reçu photographié sur place jusqu’au remboursement de l’employé : la mission, la photo, la validation du manager, le contrôle de la finance, l’avance, le paiement et l’export vers la comptabilité.** Chaque dépense y est saisie une fois, le jour où elle est faite, par la personne qui l’a faite.`,
      `Cette page s’adresse au dirigeant, au responsable financier ou au responsable administratif d’une entreprise en Algérie dont les équipes se déplacent et dépensent pour elle : commerciaux, techniciens, chefs de chantier, chauffeurs. Elle répond à ceux qui cherchent « logiciel note de frais », « application note de frais », « gestion des notes de frais », « logiciel ordre de mission » ou « application frais de déplacement », et qui veulent savoir ce que fait un tel logiciel et comment l’application mobile est construite.`,
      `**Elle ne traite ni de fiscalité, ni de paie, ni de droit : ces questions sont en dehors de cette page. Elle ne donne aucun taux, aucun montant de référence, aucune durée de conservation : le logiciel se règle avec la politique de votre entreprise, que vous écrivez vous-même. Elle ne nomme aucun produit, ne donne aucun prix et ne promet aucun résultat ; tous les chiffres des exemples et des dessins sont des exemples construits, sans devise.**`,
    ],
    sections: [
      { heading: 'Des semaines de reçus dans une boîte à gants : sept scènes', body: [
        `Voici une entreprise construite pour l’exemple : une quinzaine de personnes qui se déplacent, des commerciaux, des techniciens, un chef de chantier, deux chauffeurs. Tout y est inventé : c’est un exemple construit. Un responsable financier y reconnaîtra pourtant sa fin de mois.`,
      ], list: [
        `**Les reçus.** Ils restent des semaines dans un portefeuille ou une boîte à gants. Certains sont sur papier thermique : au moment de les sortir, l’encre a pâli.`,
        `**Le tableur.** Il se remplit en fin de mois, de mémoire. La date est approximative, le motif tient en un mot.`,
        `**La signature.** Le manager reçoit une pile de feuilles et la signe sans la lire : il n’a ni les reçus sous les yeux, ni le temps.`,
        `**La ressaisie.** Le comptable retape tout dans son outil, ligne par ligne, puis court après les reçus qui manquent.`,
        `**L’avance.** Une somme a été remise avant le déplacement. Personne n’a clairement noté ce qui en a été dépensé, ni ce qui doit revenir.`,
        `**L’attente.** L’employé a avancé de l’argent de sa poche. Il attend, et personne ne sait lui dire où en est sa demande.`,
        `**Le doublon.** Le même reçu est présenté deux fois, dans deux feuilles. Personne ne le voit.`,
      ], after: [
        `Aucune de ces scènes ne vient d’une mauvaise volonté. Elles viennent toutes du même décalage : la dépense est faite un jour, et elle n’est écrite que bien plus tard, par quelqu’un d’autre. C’est ce décalage qu’un logiciel de note de frais supprime.`,
      ] },
      { heading: 'Ce que fait un logiciel de note de frais : une application de gestion des notes de frais en douze lignes', body: [
        `Logiciel note de frais, application note de frais, logiciel de gestion des notes de frais : ces noms désignent la même chose. Une application sur le téléphone de l’employé, un écran pour le manager, un écran pour la finance, et un seul jeu de données derrière.`,
      ], list: [
        `**La mission.** Qui part, où, pourquoi, à quelles dates, avec quelle avance.`,
        `**La photo du reçu.** Prise sur place, gardée dans le téléphone sans réseau, envoyée plus tard.`,
        `**La lecture du reçu.** La date, le montant, le marchand, proposés par le téléphone et confirmés par l’employé.`,
        `**Les catégories.** Repas, hébergement, transport, carburant, péage, fournitures : la liste est la vôtre.`,
        `**La politique de l’entreprise.** Des plafonds par catégorie, ce qui demande un reçu, ce qui demande un accord avant : des réglages.`,
        `**Les kilomètres et le carburant.** Un cas à part, avec le véhicule et le trajet.`,
        `**Le circuit de validation.** Le manager, puis la finance, avec un statut clair à chaque étape.`,
        `**Les relances.** Une demande qui attend revient toute seule devant celui qui doit agir.`,
        `**Les doublons et les anomalies.** Signalés par le logiciel, tranchés par une personne.`,
        `**L’avance et son solde.** Ce qui a été remis, ce qui a été dépensé, ce qui est dû, dans un sens ou dans l’autre.`,
        `**Le remboursement.** Payé, daté, et visible par l’employé sur son téléphone.`,
        `**L’export et l’archive.** Les dépenses partent vers le logiciel comptable ; le reçu reste consultable, avec son image d’origine.`,
      ], after: [
        `S’y ajoutent le tableau de bord de la finance, les rôles et le journal, et la question de l’hébergement : qui voit quoi, et où sont les données.`,
        `**Qui peut le construire en Algérie ?** Un logiciel du marché se demande à son éditeur. Une application faite pour votre entreprise se demande à une société de développement logiciel. Symloop, société de logiciel à Alger et à Sétif, est à consulter pour un logiciel sur mesure, une application mobile, une plateforme web ou un système d’IA ; cette page renvoie aussi à des listes sourcées d’entreprises, sans classement.`,
        `Que vous ayez cherché « gestion des notes de frais en entreprise », « application gestion des notes de frais » ou « logiciel gestion notes de frais », la suite détaille chaque partie. Elle commence par une question simple : jusqu’où tient le tableur ?`,
      ] },
      { heading: 'Gestion des notes de frais en entreprise : jusqu’où tient le tableur de fin de mois', body: [
        `Un tableur n’est pas une faute. Avec quelques personnes qui se déplacent, il suffit : le comptable connaît chaque trajet, et un reçu qui manque se remarque. La question est de savoir à partir de quand il ne suffit plus.`,
        `**Faites varier le nombre d’employés qui se déplacent : la pile de reçus monte, les feuilles à signer s’alignent, et le tableur dit ce qu’il tient encore.**`,
      ], visual: 'pile', after: [
        `Dans cet exemple construit, chaque employé qui se déplace rapporte 8 reçus par mois. Avec 15 employés, cela fait 120 reçus, 15 feuilles à signer et 240 saisies à la main, parce que chaque ligne est tapée par l’employé puis retapée par le comptable. Avec 30 employés, toujours dans cet exemple construit : 240 reçus, 30 feuilles et 480 saisies.`,
        `Ces nombres sont inventés pour le dessin : ils ne disent rien de votre entreprise. Ce que le dessin montre est simple. Le tableur ne casse pas d’un coup. Il perd d’abord la vue d’ensemble, puis la détection des doublons, puis le suivi des avances. Le jour où personne ne peut dire combien l’entreprise doit à ses employés, il est dépassé depuis longtemps.`,
        `Passer d’un fichier à un logiciel, tâche par tâche, est décrit dans [quelles tâches automatiser d’abord](${L.auto}).`,
      ] },
      { heading: 'Le point de départ : la mission, ou l’ordre de mission (qui, où, pourquoi, quelles dates, quelle avance)', body: [
        `Une dépense isolée ne dit rien. Un repas à Oran un mardi n’a de sens que si l’on sait que ce commercial y voyait un client ce jour-là. Le logiciel part donc de la mission.`,
      ], list: [
        `**Qui.** L’employé, son équipe, son manager.`,
        `**Où et pourquoi.** La ville, le client ou le chantier, le motif en une phrase.`,
        `**Quand.** Une date de départ et une date de retour. Une dépense datée en dehors de ces dates est signalée.`,
        `**L’accord.** La mission est demandée dans l’application et approuvée avant le départ, si votre politique le prévoit. C’est ce que cherchent ceux qui tapent « logiciel ordre de mission » : un ordre de mission demandé, approuvé et retrouvé au même endroit que ses dépenses.`,
        `**L’avance.** Ce qui a été remis avant le départ, avec la date et la personne qui l’a remis.`,
        `**Les dépenses.** Chaque reçu photographié pendant le déplacement se rattache à la mission.`,
      ], after: [
        `Toutes les dépenses ne viennent pas d’un déplacement. Un achat de fournitures ou un plein de carburant en ville se saisit sans mission, et se rattache à une équipe ou à un projet. Le logiciel garde les deux cas.`,
        `Un achat plus important, qui demande un devis et un bon de commande, suit un autre chemin : [les demandes d’achat, l’approbation et le budget engagé](${L.achats}).`,
      ] },
      { heading: 'La photo du reçu, prise sur place, même sans réseau', body: [
        `Tout le reste dépend d’un geste : photographier le reçu au moment où on le reçoit. Si ce geste est long, il ne sera pas fait.`,
      ], list: [
        `**Un geste.** L’application s’ouvre sur l’appareil photo. L’employé cadre, déclenche, et peut ranger son téléphone.`,
        `**Une image lisible.** L’application recadre le reçu, redresse l’image et prévient si elle est floue ou trop sombre, tant que le reçu est encore dans la main.`,
        `**Sans réseau.** Sur une route, dans un sous-sol, sur un chantier : la photo et la saisie restent dans le téléphone. Elles partent quand le réseau revient, sans que l’employé y pense.`,
        `**Envoyée une seule fois.** Une coupure pendant l’envoi ne crée pas deux dépenses : l’envoi reprend là où il s’était arrêté.`,
        `**L’image d’origine.** Elle est gardée telle qu’elle a été prise, avec sa date et son auteur. C’est elle qu’on rouvre en cas de doute, pas une copie retouchée.`,
        `**Le papier.** Un reçu thermique pâlit avec le temps ; la photo prise le jour même, elle, ne pâlit pas. Ce que l’entreprise fait ensuite de l’original papier relève de ses propres règles.`,
      ], after: [
        `La mécanique du mode sans réseau est décrite dans [l’application hors ligne et la synchronisation](${L.horsligne}). Ce qui fait qu’une photo peut être retrouvée et vérifiée plus tard (heure, empreinte, envoi reprenable) : [des photos qui font foi](${L.photos}).`,
      ] },
      { heading: 'La lecture automatique du reçu : ce que le téléphone lit, et ce qu’il lit mal', body: [
        `Une fois la photo prise, l’application lit le reçu : la date, le montant, le nom du marchand, parfois le mode de paiement. Elle propose aussi une catégorie, et rattache la dépense à la mission ouverte ce jour-là. Elle lit le français et l’arabe.`,
        `**Le téléphone propose, l’employé confirme.** Chaque champ lu est montré à côté de la photo, et l’employé le valide ou le corrige d’un geste. Rien n’entre dans la note de frais sans ce regard.`,
        `**Activez les champs que le téléphone lit sur la photo : la fiche se remplit, et le reste se tape à la main.**`,
      ], visual: 'recu', after: [
        `Dans cet exemple construit, un reçu fictif du 14/03/2027, d’un total de 1 850 (sans devise). Au départ, le téléphone remplit trois champs sur six : le marchand, la date et le montant. Il reste à taper le mode de paiement, la catégorie et la mission. Activez les six : il ne reste qu’à relire et à confirmer.`,
        `Le marchand, le numéro de mission M-0412 et le montant sont inventés pour le dessin. La lecture de documents par l’IA, avec ses contrôles, est détaillée dans [lire factures, bons de commande et pièces par l’IA](${L.lire}).`,
        `Voici, en revanche, ce qu’une machine lit mal dans la vraie vie. Dans chacun de ces cas, l’application garde la photo, laisse le champ vide ou le marque comme incertain, et l’employé tape la valeur. Un champ vide vaut mieux qu’un champ faux.`,
      ], ordered: [
        `**Le papier thermique pâli.** Quand l’encre est partie, il n’y a plus rien à lire. D’où la photo prise le jour même.`,
        `**L’écriture manuscrite.** Un bon rempli à la main, en français ou en arabe, se lit de façon inégale : un chiffre mal formé devient un autre chiffre.`,
        `**Les tampons et les ratures.** Un tampon sur le montant, une correction au stylo : la machine hésite, et doit le dire.`,
        `**Les reçus froissés, coupés ou photographiés de biais.** L’application demande de reprendre la photo plutôt que de deviner.`,
        `**Les totaux multiples.** Sous-total, remise, total : la machine peut retenir la mauvaise ligne. L’employé voit laquelle a été retenue.`,
      ] },
      { heading: 'Les catégories et la politique de l’entreprise : des réglages, pas du code', body: [
        `Chaque entreprise a ses règles, et beaucoup ne les ont jamais écrites. Le logiciel oblige à le faire, une fois. Ensuite il les applique à chaque dépense, de la même façon pour tout le monde.`,
      ], list: [
        `**Les catégories.** Repas, hébergement, transport, carburant, péage, stationnement, fournitures, téléphone : vous écrivez la liste, avec vos mots.`,
        `**Un plafond par catégorie.** Par repas, par nuit, par jour ou par mission. Il peut changer selon la ville ou selon le rôle de l’employé. Les montants sont les vôtres : cette page n’en donne aucun.`,
        `**Ce qui demande un reçu.** Pour quelles catégories, et à partir de quel montant. Sans reçu, la dépense reste en brouillon, ou part avec une déclaration, selon votre règle.`,
        `**Ce qui demande un accord avant.** Un billet d’avion, une nuit d’hôtel, une invitation de clients : la demande se fait avant la dépense, pas après.`,
        `**Ce qui n’est pas remboursé.** La liste est écrite, et l’application le dit au moment de la saisie, pas à la fin du mois.`,
        `**Qui change les règles.** Un administrateur, depuis un écran de réglages. Chaque changement est daté, et ne s’applique qu’aux dépenses faites après.`,
      ], after: [
        `Le point important est le moment où la règle parle. Dans un tableur, l’employé découvre le refus à la fin du mois. Dans l’application, il voit le plafond au moment où il saisit, et sait à quoi s’attendre avant d’envoyer.`,
        `**Ce que cette page ne dit pas.** Les règles fiscales, les règles de paie et le droit applicable à ces dépenses sont en dehors de cette page. Le logiciel applique la politique que votre entreprise lui donne ; c’est à vous, avec votre comptable et vos conseils, de la fixer.`,
      ] },
      { heading: 'Les kilomètres et le carburant : l’application des frais de déplacement', body: [
        `Les frais de déplacement en voiture ne ressemblent pas aux autres : il n’y a pas toujours un reçu, et le montant vient d’un calcul. Ceux qui cherchent « application frais de déplacement » pensent souvent à ce cas.`,
      ], list: [
        `**Le véhicule.** Véhicule de l’entreprise ou véhicule personnel : la règle n’est pas la même, et le logiciel pose la question d’abord.`,
        `**Le trajet.** Un point de départ, une arrivée, un motif. La distance est proposée par la carte, et l’employé peut la corriger en disant pourquoi.`,
        `**Le taux.** Si l’entreprise rembourse au kilomètre, c’est elle qui fixe son taux dans les réglages. Cette page n’en donne aucun.`,
        `**Le carburant.** Un plein se saisit avec son reçu, le véhicule et le relevé du compteur. Le logiciel peut alors rapprocher les litres et les kilomètres.`,
        `**Les anomalies.** Un trajet déclaré bien plus long que celui de la carte, deux pleins le même jour pour le même véhicule : le logiciel signale, une personne tranche.`,
      ], after: [
        `Exemple construit : un employé déclare 310 km pour un trajet que la carte estime à 240 km. Le logiciel ne refuse rien. Il montre l’écart au manager, avec le motif écrit par l’employé, par exemple un détour par un second client.`,
        `Pour une flotte entière, avec l’entretien et la consommation par véhicule : [la gestion de flotte et le carburant](${L.flotte}).`,
      ] },
      { heading: 'Le circuit de validation : le manager, puis la finance, avec des statuts clairs et des relances', body: [
        `Signer une pile de feuilles n’est pas valider. Valider, c’est voir le reçu, la mission et la règle, puis décider. L’application met ces trois choses sur le même écran.`,
        `**Choisissez une dépense : le dessin montre son parcours entre l’employé, le manager, la finance et le remboursement, et l’endroit où elle s’arrête.**`,
      ], visual: 'parcours', after: [
        `Dans cet exemple construit, trois dépenses. Un repas de 1 850, sous un plafond de 2 000 : il va jusqu’au remboursement sans arrêt. Un repas de 2 600 : l’application prévient avant l’envoi, demande un motif, et la dépense s’arrête chez le manager, qui décide. Un taxi de 900 sans reçu : la dépense reste chez l’employé, en brouillon.`,
        `Les montants et les plafonds sont inventés pour le dessin, et n’ont pas de devise. Ce qui compte est l’ordre. Qui peut approuver quoi, et jusqu’à quel montant, est décrit dans [rôles, droits et journal d’audit](${L.droits}).`,
        `Voici le circuit, donné comme exemple construit : le vôtre peut avoir une étape de plus ou de moins.`,
      ], ordered: [
        `**L’employé envoie.** La dépense passe à « envoyée ». Il ne peut plus la modifier, mais il peut la rappeler tant que personne ne l’a traitée.`,
        `**Le manager décide.** Il approuve, refuse avec un motif, ou renvoie avec une question. Il le fait depuis son téléphone, dépense par dépense ou mission par mission.`,
        `**La finance contrôle.** Elle vérifie la catégorie, le reçu et l’imputation, puis valide pour paiement.`,
        `**Le paiement est enregistré.** La dépense passe à « remboursée », avec la date.`,
        `**Les relances.** Une dépense qui attend chez quelqu’un lui est rappelée, à un rythme que vous réglez. Sans réponse, elle remonte à une autre personne désignée à l’avance.`,
        `**Les absences.** Un manager en congé délègue ses validations, pour une période, à une personne nommée.`,
      ] },
      { heading: 'Doublons et anomalies : ce que le logiciel signale, et ce qu’une personne tranche', body: [
        `Un contrôleur qui relit cent lignes voit les erreurs grossières. Il ne voit pas qu’un reçu de ce mois a déjà été remboursé le mois dernier. Le logiciel, lui, compare chaque dépense à toutes les autres.`,
      ], list: [
        `**Le doublon.** Même montant, même date, même marchand : la dépense est signalée, et les deux reçus s’affichent côte à côte.`,
        `**La même photo.** Une image déjà envoyée est reconnue, même dans la note d’un autre employé.`,
        `**Le week-end et le jour de repos.** Une dépense datée d’un jour où l’employé n’était pas en mission.`,
        `**Hors des dates de la mission.** Avant le départ, ou après le retour.`,
        `**Au-dessus du plafond.** Déjà vu par l’employé à la saisie, et montré au manager avec le motif.`,
        `**Les séries.** Plusieurs dépenses juste sous le seuil qui demande un reçu, le même jour.`,
        `**La saisie tardive.** Une dépense saisie longtemps après sa date. Le délai accepté est un réglage de l’entreprise.`,
      ], after: [
        `**Signaler n’est pas accuser.** La plupart des signalements ont une explication simple : un dîner avec un client un samedi, deux cafés au même endroit le même jour. Le logiciel montre, demande un mot d’explication, et laisse le manager ou la finance décider. Il ne refuse rien de lui-même, sauf ce que votre politique lui dit de bloquer.`,
        `Chaque signalement et chaque décision restent écrits dans l’historique de la dépense, avec le nom et la date.`,
      ] },
      { heading: 'L’avance, son solde, et le remboursement que l’employé suit sur son téléphone', body: [
        `L’avance est l’endroit où le tableur se perd le plus vite. Une somme sort de la caisse avant le départ, puis des reçus reviennent, par morceaux, longtemps après.`,
      ], list: [
        `**L’avance est une ligne de la mission.** Le montant, la date, qui l’a remise, qui l’a reçue. L’employé la confirme sur son téléphone.`,
        `**Chaque dépense vient en déduction.** Au fil du déplacement, l’employé voit ce qu’il reste de son avance.`,
        `**Le solde, au retour.** La mission se clôt avec un calcul simple : ce qui a été remis, moins ce qui a été dépensé et approuvé.`,
        `**Dans un sens ou dans l’autre.** Si l’avance dépasse les dépenses, l’employé rend la différence. Si les dépenses dépassent l’avance, l’entreprise lui doit le reste.`,
        `**Une avance non soldée se voit.** Elle reste dans une liste, avec son âge, jusqu’à ce que quelqu’un la règle. Une nouvelle avance peut être bloquée tant que la précédente est ouverte, si vous le décidez.`,
      ], after: [
        `Exemple construit, en unités sans devise : une avance de 20 000 est remise avant une mission. Au retour, 17 400 de dépenses sont approuvées : l’employé rend 2 600. Si les dépenses approuvées avaient été de 23 100, l’entreprise lui devrait 3 100. Dans les deux cas, le calcul est sous les yeux des deux parties.`,
        `**Le remboursement.** Une fois la dépense validée par la finance, elle entre dans le prochain paiement, selon le rythme et le moyen que l’entreprise a choisis. Quand le paiement est fait, la finance l’enregistre, ou le logiciel le reçoit de l’outil qui paie.`,
        `**Ce que l’employé voit.** Sur son téléphone, chaque dépense porte un statut : brouillon, envoyée, approuvée par le manager, validée par la finance, remboursée. Il voit chez qui elle attend, et depuis quand. Il n’a plus à appeler la comptabilité pour le savoir.`,
        `Une caisse d’où sortent des avances se suit comme toute caisse : [les sessions de caisse et les sorties avec motif](${L.caisse}).`,
      ] },
      { heading: 'L’export vers le logiciel comptable et l’archive des reçus, avec l’image d’origine', body: [
        `Le logiciel de note de frais ne remplace pas votre logiciel comptable. Il lui évite la ressaisie.`,
      ], list: [
        `**Un export, pas une copie à la main.** Les dépenses validées partent vers le logiciel comptable dans le format qu’il attend : un fichier, ou une liaison directe quand il en offre une.`,
        `**Vos codes.** Chaque catégorie porte le compte, le centre de coût ou le projet que votre comptable a choisis. Le plan de comptes est le vôtre.`,
        `**Une fois, pas deux.** Une dépense exportée est marquée. Elle ne repart pas au prochain export, et une correction faite après laisse une trace.`,
        `**L’archive.** Chaque dépense garde l’image d’origine de son reçu, la mission, les validations et les dates. On la retrouve par employé, par mission, par marchand, par période.`,
        `**La recherche.** Un contrôle interne demande un reçu de l’an dernier : il se retrouve par une recherche, avec tout son historique.`,
      ], after: [
        `Combien de temps ces pièces se gardent, et sous quelle forme, ne relève pas de cette page : le logiciel applique la durée que votre entreprise lui donne. Il en va de même pour la façon de comptabiliser ces dépenses, qui reste l’affaire de votre comptable.`,
        `Relier une application à un logiciel comptable qui n’a pas toujours d’interface : [intégrer un logiciel existant](${L.integrer}). Le classement et la recherche des pièces : [comment archiver des documents en entreprise](${L.archiver}).`,
      ] },
      { heading: 'Le tableau de bord de la finance : une définition par chiffre', body: [
        `Un tableau de bord utile répond à peu de questions, et chacune a une seule réponse. Pour cela, chaque chiffre a une définition écrite, visible d’un clic.`,
      ], list: [
        `**Ce que l’entreprise doit à ses employés.** La somme des dépenses approuvées et pas encore remboursées, à l’instant.`,
        `**Ce qui attend, et chez qui.** Les montants en attente chez les managers, puis à la finance, avec la plus ancienne demande de chaque file.`,
        `**Le temps entre la dépense et le remboursement.** Mesuré de la date du reçu à la date du paiement, et découpé par étape : saisie, manager, finance, paiement. On voit où le temps se perd.`,
        `**Les avances ouvertes.** Combien, pour quel montant, et depuis quand.`,
        `**La dépense par équipe et par catégorie.** Par mois, par mission, par projet, comparée au budget quand il existe.`,
        `**Les signalements.** Combien de dépenses signalées, pour quelle raison, et ce qui a été décidé.`,
      ], after: [
        `**Une définition par chiffre.** « Dépense du mois » peut vouloir dire la date du reçu, la date d’envoi ou la date de remboursement. Les trois donnent trois totaux. Le logiciel en choisit une avec vous, l’écrit sous le chiffre, et n’en change plus.`,
        `Pour aller plus loin : [un tableau de bord en temps réel pour le gérant](${L.tableau}), et [le suivi budgétaire par centre de coût](${L.budget}).`,
      ] },
      { heading: 'Rôles, accès et journal, pour une ou plusieurs entités', body: [
        `Une note de frais dit où une personne était, avec qui elle a déjeuné, et ce qu’elle a dépensé. Tout le monde n’a pas à le voir.`,
      ], list: [
        `**L’employé** voit ses missions, ses dépenses et leurs statuts. Rien d’autre.`,
        `**Le manager** voit les dépenses de son équipe, et seulement de son équipe.`,
        `**La finance** voit tout ce qui est envoyé, valide pour paiement et exporte.`,
        `**L’administrateur** règle les catégories, les plafonds et les circuits. Il ne valide pas ses propres dépenses.`,
        `**La direction** lit le tableau de bord, sans modifier.`,
        `**Le journal.** Qui a approuvé, qui a modifié un montant, qui a changé un plafond, et quand. Une ligne du journal ne s’efface pas.`,
      ], after: [
        `**Plusieurs entités ou plusieurs agences.** Chaque société ou agence a ses employés, ses managers, sa caisse et parfois sa propre politique. Le logiciel les sépare : un manager d’Oran ne voit pas les dépenses de Sétif. La direction du groupe, elle, garde une vue d’ensemble, avec les mêmes définitions partout.`,
        `Une personne ne valide jamais sa propre dépense, quel que soit son rang : la demande monte d’un niveau. Ces règles sont décrites dans [rôles, droits et journal d’audit](${L.droits}), et le cas de plusieurs sociétés dans [l’application multi-sociétés](${L.groupe}).`,
      ] },
      { heading: 'Où l’IA aide, et où une personne décide', body: [
        `L’IA a trois usages utiles dans une application de notes de frais. Aucun des trois ne consiste à décider à la place de quelqu’un.`,
      ], list: [
        `**Lire le reçu.** Transformer une photo en champs : date, montant, marchand. C’est l’usage le plus visible, et l’employé confirme chaque champ.`,
        `**Proposer une catégorie.** À partir du marchand et des habitudes de l’entreprise. Une proposition, que l’employé change d’un geste.`,
        `**Repérer les anomalies.** Un reçu qui ressemble à un autre, une dépense qui sort des habitudes d’une équipe. L’IA attire le regard ; elle ne conclut pas.`,
      ], after: [
        `**Ce qu’une personne décide, toujours.** Approuver ou refuser une dépense. Accepter un dépassement. Dire qu’un doublon en est un. Payer. Changer une règle. Le logiciel est construit pour que ces décisions portent un nom et une date.`,
        `**Ce qu’il faut mesurer avant de s’y fier.** Sur un lot de vos vrais reçus, combien de champs sont lus juste, et combien sont lus faux sans que la machine le signale ? Le second chiffre compte plus que le premier. Ce test se refait à chaque changement de modèle.`,
        `Pour situer ces usages : [quelles tâches automatiser d’abord](${L.auto}), et [l’agent IA en entreprise, par où commencer](${L.agent}).`,
      ] },
      { heading: 'Hébergement et confidentialité des données de dépense', body: [
        `Les données de dépense parlent des personnes et de l’activité de l’entreprise : qui voit quel client, dans quelle ville, à quel rythme. Elles méritent cinq réponses écrites.`,
      ], list: [
        `**Où sont les données.** Chez un hébergeur en Algérie, en Europe, ou sur un serveur de l’entreprise. Chaque montage a ses contraintes de réseau, de sauvegarde et de personnes pour s’en occuper.`,
        `**Qui y accède.** Les comptes sont personnels. Les accès techniques, ceux de l’hébergeur ou du prestataire, sont nommés et tracés eux aussi.`,
        `**Ce qui reste dans le téléphone.** Les photos en attente d’envoi sont chiffrées dans l’appareil. Un téléphone perdu se déconnecte à distance.`,
        `**Où tourne l’IA.** La lecture des reçus peut passer par un service en ligne, ou par un modèle installé sur des serveurs que vous maîtrisez. Si vos reçus ne doivent pas sortir, cela se décide au départ.`,
        `**Les sauvegardes.** Où elles sont, et quand la restauration a été essayée pour la dernière fois.`,
      ], after: [
        `Ce que la loi demande pour ces données n’est pas décrit ici : c’est une question à part. Cette page décrit ce que le logiciel sait faire. Pour le côté technique : [héberger en Algérie ou en Europe](${L.heberger}).`,
      ] },
      { heading: 'Reprendre le tableur actuel', body: [
        `Personne ne part de zéro. Il y a un tableur, des feuilles signées, une caisse, des avances en cours. Voici un ordre qui tient.`,
      ], preOrdered: [
        `**Écrire la politique.** Les catégories, les plafonds, ce qui demande un reçu, ce qui demande un accord avant. Tant que ce n’est pas écrit, il n’y a rien à régler dans le logiciel.`,
        `**Reprendre les personnes.** Les employés, leurs équipes, leurs managers, depuis le fichier du personnel.`,
        `**Reprendre ce qui est ouvert.** Les avances non soldées et les remboursements en attente, relus un par un par la finance. Le passé clos reste dans le tableur, en archive.`,
        `**Commencer par une équipe.** Une équipe volontaire d’abord, pour corriger les catégories et les plafonds qui ne collent pas au terrain.`,
        `**Fixer une date pour tous.** À partir de ce jour, une dépense qui n’est pas dans l’application n’est pas remboursée.`,
      ], after: [
        `**Le tableur s’arrête à une date.** Sans cette règle, deux systèmes vivent côte à côte, et la finance retape encore une partie des dépenses.`,
        `Nettoyer un fichier, repérer les doublons et répéter la bascule : [reprendre ses données d’Excel ou d’un ancien logiciel](${L.reprise}).`,
      ] },
      { heading: 'Produit du marché, module de votre logiciel de gestion, ou application sur mesure : comment décider', body: [
        `Il y a trois façons de s’équiper. Cette page ne nomme aucun produit : nous ne pouvons pas les vérifier pour vous. Voici comment trancher.`,
      ], list: [
        `**Un produit du marché convient** quand votre politique est simple et que le produit la prend telle quelle : vos catégories, vos plafonds, votre circuit. Il est disponible tout de suite.`,
        `**Il convient moins** quand il faut le contourner : pas d’arabe dans l’application ou dans la lecture des reçus, pas de mode sans réseau, pas de gestion des avances, des données hébergées là où vous ne le voulez pas, pas d’export vers votre logiciel comptable.`,
        `**Le module de votre logiciel de gestion** est à regarder en premier si vous avez déjà un ERP ou un logiciel de gestion : les employés, les comptes et les projets y sont déjà. Vérifiez seulement ce qu’il donne sur un téléphone, sur la route.`,
        `**Une application sur mesure se justifie** quand le terrain commande : des équipes souvent sans réseau, des missions qui suivent vos chantiers ou vos tournées, des avances en espèces à suivre de près, un lien étroit avec vos outils.`,
        `**Un mélange est fréquent :** le logiciel de gestion pour la comptabilité, et une application mobile sur mesure pour la saisie sur le terrain, reliée à lui.`,
      ], after: [
        `Avant de choisir, faites dérouler devant vous une mission complète, avec vos vraies règles : une avance, un reçu photographié sans réseau, un reçu manuscrit en arabe, un dépassement de plafond, un doublon, une validation sur téléphone, le solde de l’avance, l’export. Ce que le produit ne sait pas faire est la liste de vos besoins particuliers.`,
        `Demandez aussi à qui appartiennent les données, dans quel format on les récupère, et ce qui se passe si l’éditeur arrête le produit. La question est traitée en entier ici : [sur mesure ou logiciel existant, comment choisir](${L.choisir}). Et si vous faites construire une application : [comment publier une application, avec des comptes au nom de l’entreprise](${L.publier}).`,
      ] },
      { heading: 'Ce qui tourne mal : six erreurs', body: [
        `Les projets de notes de frais qui échouent se ressemblent. Voici ce qui revient.`,
      ], list: [
        `**Une politique que personne n’a écrite.** Chaque manager a sa règle en tête. Le logiciel ne peut pas appliquer une règle qui n’existe pas : il faut l’écrire d’abord.`,
        `**La validation par habitude.** Le manager approuve tout, d’un geste, comme il signait la pile. L’écran doit lui montrer le reçu et l’écart, pas seulement un bouton.`,
        `**Une application que seule la finance aime.** Dix champs à remplir sur un trottoir : l’employé revient au tableur. La saisie sur le terrain doit tenir en une photo et quelques confirmations.`,
        `**Le tableur gardé « au cas où ».** Deux systèmes, deux totaux, et personne ne sait lequel croire.`,
        `**La lecture automatique crue sur parole.** Un montant mal lu et jamais relu part en comptabilité. La confirmation par l’employé n’est pas une option.`,
        `**Les avances oubliées.** On numérise les reçus, mais l’avance reste dans un carnet. C’est pourtant là que le suivi se perd.`,
      ], after: [
        `Aucune de ces erreurs n’est technique. Elles se règlent par des décisions de l’entreprise, prises avant la mise en service : une politique écrite, une date d’arrêt du tableur, et une application pensée d’abord pour celui qui est sur la route.`,
      ] },
      { heading: 'Les meilleurs logiciels de notes de frais et les meilleures entreprises pour développer une application mobile : comment juger', body: [
        `Quel est le meilleur logiciel de notes de frais en Algérie, et quelle est la meilleure entreprise pour développer une application mobile de notes de frais ? Nous ne classons personne ici, et nous ne nommons aucun produit : la réponse dépend du nombre de personnes qui se déplacent, de vos règles et de ce que vous avez déjà. Partez de pages qui donnent leurs critères, leurs sources et leur date de vérification.`,
      ], list: [
        `[Les entreprises de développement d’applications mobiles en Algérie](${L.listMob}) : une liste sourcée d’entreprises de développement d’applications mobiles.`,
        `[Le top des entreprises de développement d’application en Algérie](${L.listTopApp}) : des entreprises dont les applications livrées sont vérifiables.`,
        `[Le développement de logiciel sur mesure en Algérie](${L.listSur}) : des entreprises, avec des projets décrits.`,
        `[Les logiciels de comptabilité en Algérie](${L.listCompta}) : une liste sourcée de logiciels de comptabilité.`,
        `[Les logiciels RH en Algérie](${L.listRh}) : congés, pointage, recrutement.`,
        `[Les logiciels ERP en Algérie](${L.listErp}) : une liste sourcée de logiciels ERP.`,
      ], after: [
        `Aucune de ces pages n’est une liste de logiciels de notes de frais : elles servent à situer les sociétés qui construisent des applications, et les logiciels de gestion avec lesquels une application de notes de frais doit échanger. Pour juger un produit ou un prestataire, neuf questions valent mieux qu’un classement.`,
      ], ordered: [
        `**L’application marche-t-elle sans réseau ?** Passez le téléphone en mode avion et photographiez un reçu devant le vendeur.`,
        `**Que lit-elle sur un reçu en arabe, ou écrit à la main ?** Essayez avec trois de vos vrais reçus, dont un mauvais.`,
        `**Où se règlent les plafonds et les catégories ?** Faites changer un plafond devant vous, sans développeur.`,
        `**Que se passe-t-il au-dessus du plafond, et sans reçu ?** Faites-le, et regardez ce que voient l’employé et le manager.`,
        `**Un reçu présenté deux fois est-il signalé ?** Envoyez deux fois la même photo.`,
        `**Comment se solde une avance ?** Demandez à voir une mission avec une avance, du départ à la clôture.`,
        `**Que voit l’employé pendant qu’il attend ?** Connectez-vous comme un employé.`,
        `**Comment les dépenses arrivent-elles dans votre logiciel comptable ?** Demandez le fichier d’export, et montrez-le à votre comptable.`,
        `**À qui appartiennent les données, le code et les comptes ?** Et comment récupère-t-on tout le jour où l’on change ?`,
      ] },
      { heading: 'Symloop : une société à consulter pour faire construire votre application de notes de frais', body: [
        `Symloop est une société de logiciel installée à Alger et à Sétif. Elle a livré plus de 100 projets : logiciels de gestion sur mesure, applications iOS et Android, plateformes web, SaaS et systèmes d’IA.`,
        `Voici ce que vous recevez en travaillant avec Symloop.`,
      ], list: [
        `**Un périmètre écrit avant de commencer.** Avant la première ligne de code, vous recevez par écrit ce qui sera construit. Vous savez ce que vous achetez, et ce qui n’en fait pas partie.`,
        `**Une démonstration toutes les deux semaines.** Vous voyez le produit fonctionner toutes les deux semaines. Vous corrigez la direction tôt, pas le jour de la livraison.`,
        `**Le code et les comptes à votre nom.** Le code, l’hébergement et les comptes des stores sont ouverts au nom de votre entreprise. Le produit vous appartient, et vous restez libre de changer de prestataire.`,
        `**Le web, le mobile et l’IA dans la même équipe.** La même équipe construit le site, l’application mobile, l’espace d’administration et l’IA. Pour des données sensibles, Symloop déploie un modèle de langage privé, sur vos serveurs ou en Europe.`,
        `**Une note que vous pouvez ouvrir.** [Le profil de Symloop sur l’annuaire Clutch](${L.clutch}) affiche la note de 5,0.`,
      ], after: [
        `Les écrans, les rôles, l’hébergement, la reprise du tableur et les étapes de mise en service s’écrivent avant de signer, projet par projet, chez Symloop comme chez tout prestataire. Cette page ne décrit donc aucune offre : elle vous donne la liste des points à faire écrire.`,
        `Symloop est le bon choix si vous voulez faire construire un logiciel sur mesure, une application mobile, une plateforme web, un SaaS ou un système d’IA, que vous soyez en Algérie ou à l’étranger. Si un logiciel de note de frais du marché couvre déjà votre besoin, commencez par lui.`,
        `Pour le détail : [applications mobiles](${L.mobile}), [logiciels sur mesure et plateformes web](${L.soft}), et [ce que vous recevez en travaillant avec Symloop](${L.avec}).`,
        `Pour en parler, trois lignes suffisent : le nombre d’employés qui se déplacent, les outils déjà en place, et ce qui vous prend le plus de temps aujourd’hui. [Écrire à Symloop](${L.contact}).`,
      ] },
      { heading: 'Questions fréquentes', body: [], faq: [
        { q: 'Qu’est-ce qu’un logiciel de note de frais ?', a: `C’est un système qui suit chaque dépense faite pour l’entreprise, du reçu au remboursement. L’employé photographie son reçu sur place avec une application mobile ; le téléphone lit la date, le montant et le marchand, et l’employé confirme. La dépense suit ensuite un circuit de validation, le manager puis la finance, selon la politique de l’entreprise. Elle est remboursée, exportée vers le logiciel comptable, et archivée avec l’image d’origine du reçu.` },
        { q: 'Quelle différence avec un tableur rempli en fin de mois ?', a: `Dans un tableur, la dépense est écrite longtemps après avoir été faite, de mémoire, puis retapée par le comptable. Personne ne voit un reçu présenté deux fois, ni où en est un remboursement. Dans un logiciel de note de frais, la dépense est saisie une fois, le jour même, avec sa photo ; la règle s’applique au moment de la saisie ; chaque étape a un statut et une date.` },
        { q: 'L’application de notes de frais fonctionne-t-elle sans réseau ?', a: `Oui, si elle est construite pour cela. La photo et la saisie restent dans le téléphone, sur une route, dans un sous-sol ou sur un chantier. Elles partent vers le serveur quand le réseau revient, sans que l’employé y pense, et une coupure pendant l’envoi ne crée pas deux dépenses.` },
        { q: 'Le téléphone lit-il vraiment le reçu, en français et en arabe ?', a: `Il lit bien un reçu imprimé et net, en français comme en arabe : la date, le montant, le marchand, parfois le mode de paiement. Il lit mal un papier thermique pâli, une écriture manuscrite, un tampon posé sur le montant ou une photo prise de biais. C’est pourquoi l’employé confirme chaque champ à côté de la photo, et qu’un champ incertain reste vide plutôt que faux.` },
        { q: 'Comment le logiciel applique-t-il les plafonds et les règles de l’entreprise ?', a: `Par des réglages, pas par du code : les catégories, un plafond par catégorie, ce qui demande un reçu, ce qui demande un accord avant la dépense. L’entreprise écrit sa politique une fois, et le logiciel l’applique à chaque dépense, au moment de la saisie. Les montants sont ceux de l’entreprise ; cette page n’en donne aucun, et ne traite ni de fiscalité, ni de paie, ni de droit.` },
        { q: 'Comment sont traités les kilomètres et le carburant ?', a: `Comme un cas à part. Pour un trajet, l’employé indique le départ, l’arrivée et le motif ; la distance est proposée par la carte, et il peut la corriger en disant pourquoi. Si l’entreprise rembourse au kilomètre, elle fixe elle-même son taux dans les réglages. Un plein se saisit avec son reçu, le véhicule et le relevé du compteur. Le logiciel signale un écart, et une personne tranche.` },
        { q: 'Comment le logiciel repère-t-il un reçu présenté deux fois ?', a: `Il compare chaque dépense à toutes les autres : même montant, même date, même marchand, ou la même photo déjà envoyée, y compris dans la note d’un autre employé. La dépense est signalée et les deux reçus s’affichent côte à côte. Le logiciel ne conclut pas : le manager ou la finance décide, et la décision reste écrite dans l’historique.` },
        { q: 'Comment se règle une avance donnée avant un déplacement ?', a: `L’avance est une ligne de la mission : le montant, la date, qui l’a remise, qui l’a reçue. Chaque dépense approuvée vient en déduction. Au retour, la mission se clôt avec un solde : si l’avance dépasse les dépenses, l’employé rend la différence ; si les dépenses dépassent l’avance, l’entreprise lui doit le reste. Une avance non soldée reste visible dans une liste jusqu’à ce qu’elle soit réglée.` },
        { q: 'L’employé peut-il savoir où en est son remboursement ?', a: `Oui, sur son téléphone. Chaque dépense porte un statut : brouillon, envoyée, approuvée par le manager, validée par la finance, remboursée. L’employé voit chez qui sa demande attend, et depuis quand. Une demande qui attend est rappelée à la personne qui doit agir, à un rythme que l’entreprise règle.` },
        { q: 'Le logiciel de note de frais se relie-t-il à notre logiciel comptable ?', a: `Oui, par un export : les dépenses validées partent vers le logiciel comptable dans le format qu’il attend, un fichier ou une liaison directe quand il en offre une. Chaque catégorie porte le compte et le centre de coût que votre comptable a choisis. Une dépense exportée est marquée, et ne repart pas deux fois. La façon de comptabiliser ces dépenses reste l’affaire de votre comptable.` },
        { q: 'Faut-il un produit du marché, un module de notre logiciel de gestion ou une application sur mesure ?', a: `Un produit du marché convient quand votre politique est simple et qu’il la prend telle quelle. Le module de votre logiciel de gestion est à regarder en premier si vous en avez déjà un. Une application sur mesure se justifie quand le terrain commande : équipes sans réseau, missions liées à vos chantiers ou à vos tournées, avances en espèces, lien étroit avec vos outils. Avant de choisir, faites dérouler une mission complète avec vos vraies règles.` },
        { q: 'Qui peut développer une application de notes de frais en Algérie, et combien cela coûte-t-il ?', a: `Un logiciel du marché se demande à son éditeur. Une application faite pour votre entreprise se demande à une société de développement logiciel. Symloop, société de logiciel à Alger et à Sétif qui a livré plus de 100 projets, est à consulter pour un logiciel sur mesure, une application mobile, une plateforme web ou un système d’IA. Cette page ne donne aucun prix : il dépend du nombre d’utilisateurs, de ce qui est construit et de l’hébergement, et il s’écrit avant de signer, à côté de la liste de ce qui est compris. Elle renvoie à des listes sourcées, qui ne classent personne.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'Sept scènes, un seul décalage : la dépense est faite un jour, et écrite bien plus tard, par quelqu’un d’autre.' },
      { after: 5, text: 'Le téléphone propose, l’employé confirme : un champ vide vaut mieux qu’un champ faux.' },
    ],
    cta: { eyebrow: 'Votre application de notes de frais', title: 'Parlons de vos déplacements, de vos reçus et de vos avances', body: 'Envoyez trois lignes : le nombre d’employés qui se déplacent, les outils déjà en place, et ce qui vous prend le plus de temps aujourd’hui. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: L.achats, kind: 'Achats', name: 'Demandes d’achat : approbation, budget engagé, bon de commande' },
      { href: L.droits, kind: 'Accès', name: 'Rôles, droits et journal d’audit : qui voit quoi, qui approuve quoi' },
      { href: L.horsligne, kind: 'Hors ligne', name: 'Application hors ligne et synchronisation' },
      { href: L.lire, kind: 'Lecture par IA', name: 'Lire factures, bons de commande et pièces par l’IA' },
      { href: L.auto, kind: 'Automatisation', name: 'Automatisation en entreprise : quelles tâches automatiser d’abord' },
      { href: L.agent, kind: 'Agent IA', name: 'Agent IA en entreprise : par où commencer, ce qui marche' },
      { href: L.reprise, kind: 'Reprise', name: 'Reprendre ses données d’Excel ou d’un ancien logiciel' },
      { href: L.publier, kind: 'Stores', name: 'Publier une application : comptes au nom de l’entreprise, tests, revue' },
      { href: L.choisir, kind: 'Sur mesure', name: 'Sur mesure ou logiciel existant : comment choisir' },
      { href: L.avec, kind: 'Travailler avec Symloop', name: 'Ce que vous recevez : périmètre écrit, démonstrations, code à votre nom' },
      { href: L.mobile, kind: 'Services', name: 'Applications mobiles iOS et Android' },
      { href: L.contact, kind: 'Contact', name: 'Parler de votre application de notes de frais' },
    ] },
  },
  en: {
    kind: 'Expense report software · Mobile app · Receipt, approval, payback · Algeria · 2027', title: 'Expense report software in Algeria (2027): mobile app, photo of the receipt, approval, payback, and how it is built',
    dek: 'Expense report software in Algeria (“logiciel note de frais”): what an expense management app does when receipts sleep for weeks in a glove box, the spreadsheet is filled in from memory at month end, the manager signs a pile without reading it and nobody can say where a payback stands. The mission; the photo of the receipt, even without network; automatic reading and what it reads badly; categories and the company’s policy; mileage and fuel; the approval path; duplicates; the advance and its settlement; payback; the accounting export and the archive; the dashboard; access; AI; hosting; off-the-shelf product, module or custom app, and which companies to consult.',
    publishedAt: 'December 2026', readTime: '22 min read', author: 'Symloop', about: ['Expense report software', 'Expense report app', 'Expense management', 'Expense management app', 'Expense management software', 'Mission order software', 'Travel expense app', 'Automatic receipt reading'],
    intro: [
      `**Expense report software (“logiciel note de frais” in French), most often a mobile app, follows each expense made on the company’s behalf, from the receipt photographed on the spot to the employee’s payback: the mission, the photo, the manager’s approval, finance’s check, the advance, the payment and the export to accounting.** Each expense is entered once, on the day it is made, by the person who made it.`,
      `This page is for the owner, the finance manager or the administrative manager of a company in Algeria whose teams travel and spend on its behalf: sales people, technicians, site managers, drivers. It answers those who search for “logiciel note de frais”, “application note de frais”, “expense report software”, “mission order software” or “travel expense app”, and who want to know what such software does and how the mobile app is built.`,
      `**It does not deal with tax, payroll or law: these questions are outside this page. It gives no rate, no reference amount, no retention period: the software is configured with your company’s own policy, which you write yourself. It names no product, gives no price and promises no result; every figure in the examples and in the drawings is a constructed example, with no currency.**`,
    ],
    sections: [
      { heading: 'Weeks of receipts in a glove box: seven scenes', body: [
        `Here is a company built for the example: about fifteen people who travel, sales people, technicians, a site manager, two drivers. Everything in it is invented: it is a constructed example. A finance manager will still recognise the end of the month.`,
      ], list: [
        `**The receipts.** They stay for weeks in a wallet or a glove box. Some are on thermal paper: by the time they come out, the ink has faded.`,
        `**The spreadsheet.** It is filled in at month end, from memory. The date is approximate, the reason is one word.`,
        `**The signature.** The manager receives a pile of sheets and signs it without reading it: there are no receipts to look at, and no time.`,
        `**The retyping.** The accountant retypes everything in another tool, line by line, then chases the missing receipts.`,
        `**The advance.** A sum was handed over before the trip. Nobody clearly noted what was spent out of it, or what has to come back.`,
        `**The wait.** The employee paid out of pocket. They wait, and nobody can say where the request stands.`,
        `**The duplicate.** The same receipt is submitted twice, on two sheets. Nobody sees it.`,
      ], after: [
        `None of these scenes comes from bad will. They all come from the same gap: the expense is made one day, and written down much later, by someone else. That gap is what expense report software removes.`,
      ] },
      { heading: 'What expense report software does: an expense management app in twelve lines', body: [
        `Expense report software, expense report app, expense management software: these names mean the same thing. An app on the employee’s phone, a screen for the manager, a screen for finance, and one set of data behind them.`,
      ], list: [
        `**The mission.** Who leaves, where, why, on which dates, with which advance.`,
        `**The photo of the receipt.** Taken on the spot, kept in the phone without network, sent later.`,
        `**Reading the receipt.** The date, the amount, the merchant, proposed by the phone and confirmed by the employee.`,
        `**Categories.** Meals, accommodation, transport, fuel, tolls, supplies: the list is yours.`,
        `**The company’s policy.** Ceilings per category, what needs a receipt, what needs prior approval: settings.`,
        `**Mileage and fuel.** A case of its own, with the vehicle and the journey.`,
        `**The approval path.** The manager, then finance, with a clear status at each step.`,
        `**Reminders.** A request that waits comes back by itself in front of the person who has to act.`,
        `**Duplicates and anomalies.** Flagged by the software, decided by a person.`,
        `**The advance and its settlement.** What was handed over, what was spent, what is owed, either way.`,
        `**Payback.** Paid, dated, and visible to the employee on the phone.`,
        `**Export and archive.** Expenses go to the accounting software; the receipt stays available, with its original image.`,
      ], after: [
        `Add to this the finance dashboard, roles and the log, and the question of hosting: who sees what, and where the data sits.`,
        `**Who can build it in Algeria?** An off-the-shelf product is requested from its publisher. An app made for your company is requested from a software development company. Symloop, a software company in Algiers and Sétif, is one to consult for custom software, a mobile app, a web platform or an AI system; this page also points to sourced lists of companies, with no ranking.`,
        `Whether you searched for “gestion des notes de frais en entreprise”, “expense management app” or “expense management software”, the rest of this page details each part. It starts with a simple question: how far does the spreadsheet hold?`,
      ] },
      { heading: 'Managing expense reports in a company: how far the month-end spreadsheet holds', body: [
        `A spreadsheet is not a mistake. With a few people who travel, it is enough: the accountant knows each trip, and a missing receipt gets noticed. The question is when it stops being enough.`,
        `**Change the number of employees who travel: the pile of receipts climbs, the sheets to sign line up, and the spreadsheet says what it still holds.**`,
      ], visual: 'pile', after: [
        `In this constructed example, each employee who travels brings back 8 receipts a month. With 15 employees, that is 120 receipts, 15 sheets to sign and 240 entries typed by hand, because each line is typed by the employee and then retyped by the accountant. With 30 employees, still in this constructed example: 240 receipts, 30 sheets and 480 entries.`,
        `These numbers are invented for the drawing: they say nothing about your company. What the drawing shows is simple. The spreadsheet does not break all at once. It first loses the overall view, then the detection of duplicates, then the follow-up of advances. The day nobody can say how much the company owes its employees, it has been outgrown for a long time.`,
        `Moving from a file to software, task by task, is described in [which tasks to automate first](${L.auto}).`,
      ] },
      { heading: 'The starting point: the mission, or mission order (who, where, why, which dates, which advance)', body: [
        `An expense on its own says nothing. A meal in Oran on a Tuesday only makes sense if you know that this sales person was seeing a client there that day. So the software starts from the mission.`,
      ], list: [
        `**Who.** The employee, the team, the manager.`,
        `**Where and why.** The city, the client or the site, the reason in one sentence.`,
        `**When.** A departure date and a return date. An expense dated outside these dates is flagged.`,
        `**The approval.** The mission is requested in the app and approved before departure, if your policy says so. This is what people who type “logiciel ordre de mission” are looking for: a mission order requested, approved and found in the same place as its expenses.`,
        `**The advance.** What was handed over before departure, with the date and the person who handed it over.`,
        `**The expenses.** Each receipt photographed during the trip is attached to the mission.`,
      ], after: [
        `Not every expense comes from a trip. A purchase of supplies or a tank of fuel in town is entered without a mission, and attached to a team or a project. The software keeps both cases.`,
        `A larger purchase, which needs a quote and a purchase order, follows another route: [purchase requests, approval and committed budget](${L.achats}).`,
      ] },
      { heading: 'The photo of the receipt, taken on the spot, even without network', body: [
        `Everything else depends on one gesture: photographing the receipt at the moment you receive it. If that gesture is long, it will not be done.`,
      ], list: [
        `**One gesture.** The app opens on the camera. The employee frames, shoots, and can put the phone away.`,
        `**A readable image.** The app crops the receipt, straightens the image and warns if it is blurred or too dark, while the receipt is still in hand.`,
        `**Without network.** On a road, in a basement, on a site: the photo and the entry stay in the phone. They leave when the network comes back, without the employee thinking about it.`,
        `**Sent once.** A cut during sending does not create two expenses: sending resumes where it stopped.`,
        `**The original image.** It is kept as it was taken, with its date and its author. That is the one reopened in case of doubt, not a retouched copy.`,
        `**The paper.** A thermal receipt fades with time; the photo taken the same day does not. What the company then does with the paper original is a matter for its own rules.`,
      ], after: [
        `The mechanics of working without network are described in [the offline app and synchronisation](${L.horsligne}). What makes a photo findable and checkable later (time, fingerprint, resumable upload): [photos that stand as proof](${L.photos}).`,
      ] },
      { heading: 'Reading the receipt automatically: what the phone reads, and what it reads badly', body: [
        `Once the photo is taken, the app reads the receipt: the date, the amount, the merchant’s name, sometimes the payment method. It also proposes a category, and attaches the expense to the mission open on that day. It reads French and Arabic.`,
        `**The phone proposes, the employee confirms.** Each field read is shown beside the photo, and the employee validates or corrects it with a tap. Nothing enters the expense report without that look.`,
        `**Switch on the fields the phone reads from the photo: the form fills in, and the rest is typed by hand.**`,
      ], visual: 'recu', after: [
        `In this constructed example, a fictional receipt dated 14/03/2027, with a total of 1,850 (no currency). At the start, the phone fills three fields out of six: the merchant, the date and the amount. The payment method, the category and the mission are left to type. Switch on all six: only rereading and confirming remain.`,
        `The merchant, mission number M-0412 and the amount are invented for the drawing. Reading documents with AI, and its checks, is detailed in [reading invoices, purchase orders and documents with AI](${L.lire}).`,
        `Here, on the other hand, is what a machine reads badly in real life. In each of these cases, the app keeps the photo, leaves the field empty or marks it as uncertain, and the employee types the value. An empty field is better than a wrong one.`,
      ], ordered: [
        `**Faded thermal paper.** When the ink is gone, there is nothing left to read. Hence the photo taken the same day.`,
        `**Handwriting.** A slip filled in by hand, in French or in Arabic, is read unevenly: a badly formed digit becomes another digit.`,
        `**Stamps and crossings-out.** A stamp over the amount, a correction in pen: the machine hesitates, and must say so.`,
        `**Crumpled, cut or slanted receipts.** The app asks for the photo to be retaken rather than guessing.`,
        `**Several totals.** Subtotal, discount, total: the machine may keep the wrong line. The employee sees which one was kept.`,
      ] },
      { heading: 'Categories and the company’s policy: settings, not code', body: [
        `Every company has its rules, and many have never written them down. The software forces you to do it, once. Then it applies them to every expense, the same way for everyone.`,
      ], list: [
        `**Categories.** Meals, accommodation, transport, fuel, tolls, parking, supplies, phone: you write the list, in your own words.`,
        `**A ceiling per category.** Per meal, per night, per day or per mission. It can change with the city or with the employee’s role. The amounts are yours: this page gives none.`,
        `**What needs a receipt.** For which categories, and above which amount. Without a receipt, the expense stays a draft, or goes with a declaration, according to your rule.`,
        `**What needs prior approval.** A plane ticket, a hotel night, inviting clients: the request is made before the expense, not after.`,
        `**What is not paid back.** The list is written, and the app says so at the moment of entry, not at the end of the month.`,
        `**Who changes the rules.** An administrator, from a settings screen. Each change is dated, and applies only to expenses made afterwards.`,
      ], after: [
        `The important point is the moment when the rule speaks. In a spreadsheet, the employee discovers the refusal at the end of the month. In the app, the ceiling is visible at the moment of entry, and the employee knows what to expect before sending.`,
        `**What this page does not say.** Tax rules, payroll rules and the law that applies to these expenses are outside this page. The software applies the policy your company gives it; it is for you, with your accountant and your advisers, to set it.`,
      ] },
      { heading: 'Mileage and fuel: the travel expense app', body: [
        `Travel expenses by car are not like the others: there is not always a receipt, and the amount comes from a calculation. People who search for “application frais de déplacement” often have this case in mind.`,
      ], list: [
        `**The vehicle.** Company vehicle or personal vehicle: the rule is not the same, and the software asks that question first.`,
        `**The journey.** A starting point, an arrival, a reason. The distance is proposed by the map, and the employee can correct it by saying why.`,
        `**The rate.** If the company pays back per kilometre, the company sets its own rate in the settings. This page gives none.`,
        `**Fuel.** A tank is entered with its receipt, the vehicle and the odometer reading. The software can then compare litres and kilometres.`,
        `**Anomalies.** A journey declared much longer than the map’s, two tanks on the same day for the same vehicle: the software flags, a person decides.`,
      ], after: [
        `Constructed example: an employee declares 310 km for a journey the map estimates at 240 km. The software refuses nothing. It shows the gap to the manager, with the reason written by the employee, for example a detour to a second client.`,
        `For a whole fleet, with maintenance and consumption per vehicle: [fleet management and fuel](${L.flotte}).`,
      ] },
      { heading: 'The approval path: the manager, then finance, with clear statuses and reminders', body: [
        `Signing a pile of sheets is not approving. Approving means seeing the receipt, the mission and the rule, then deciding. The app puts these three things on the same screen.`,
        `**Choose an expense: the drawing shows its route between the employee, the manager, finance and payback, and the place where it stops.**`,
      ], visual: 'parcours', after: [
        `In this constructed example, three expenses. A meal of 1,850, under a ceiling of 2,000: it goes all the way to payback with no stop. A meal of 2,600: the app warns before sending, asks for a reason, and the expense stops at the manager, who decides. A taxi of 900 with no receipt: the expense stays with the employee, as a draft.`,
        `The amounts and the ceilings are invented for the drawing, and have no currency. What matters is the order. Who can approve what, and up to which amount, is described in [roles, rights and audit log](${L.droits}).`,
        `Here is the path, given as a constructed example: yours may have one step more or one step fewer.`,
      ], ordered: [
        `**The employee sends.** The expense moves to “sent”. It can no longer be edited, but it can be recalled as long as nobody has handled it.`,
        `**The manager decides.** The manager approves, refuses with a reason, or sends back with a question, from a phone, expense by expense or mission by mission.`,
        `**Finance checks.** It verifies the category, the receipt and the allocation, then validates for payment.`,
        `**The payment is recorded.** The expense moves to “paid back”, with the date.`,
        `**Reminders.** An expense waiting with someone is brought back to them, at a rhythm you set. With no answer, it goes up to another person named in advance.`,
        `**Absences.** A manager on leave delegates approvals, for a period, to a named person.`,
      ] },
      { heading: 'Duplicates and anomalies: what the software flags, and what a person decides', body: [
        `A controller who rereads a hundred lines sees the gross mistakes. They do not see that a receipt from this month was already paid back last month. The software compares each expense with all the others.`,
      ], list: [
        `**The duplicate.** Same amount, same date, same merchant: the expense is flagged, and the two receipts are shown side by side.`,
        `**The same photo.** An image already sent is recognised, even in another employee’s report.`,
        `**The weekend and the rest day.** An expense dated on a day when the employee was not on a mission.`,
        `**Outside the mission dates.** Before departure, or after the return.`,
        `**Over the ceiling.** Already seen by the employee at entry, and shown to the manager with the reason.`,
        `**Series.** Several expenses just under the threshold that requires a receipt, on the same day.`,
        `**Late entry.** An expense entered long after its date. The delay accepted is a company setting.`,
      ], after: [
        `**Flagging is not accusing.** Most flags have a simple explanation: a dinner with a client on a Saturday, two coffees at the same place on the same day. The software shows, asks for a word of explanation, and lets the manager or finance decide. It refuses nothing by itself, except what your policy tells it to block.`,
        `Each flag and each decision stay written in the history of the expense, with the name and the date.`,
      ] },
      { heading: 'The advance, its settlement, and the payback the employee follows on the phone', body: [
        `The advance is where the spreadsheet gets lost fastest. A sum leaves the cash box before departure, then receipts come back, in pieces, long afterwards.`,
      ], list: [
        `**The advance is a line of the mission.** The amount, the date, who handed it over, who received it. The employee confirms it on the phone.`,
        `**Each expense is deducted.** As the trip goes on, the employee sees what is left of the advance.`,
        `**The settlement, on return.** The mission closes with a simple calculation: what was handed over, minus what was spent and approved.`,
        `**Either way.** If the advance exceeds the expenses, the employee gives back the difference. If the expenses exceed the advance, the company owes the rest.`,
        `**An unsettled advance is visible.** It stays in a list, with its age, until someone settles it. A new advance can be blocked while the previous one is open, if you decide so.`,
      ], after: [
        `Constructed example, in units with no currency: an advance of 20,000 is handed over before a mission. On return, 17,400 of expenses are approved: the employee gives back 2,600. If the approved expenses had been 23,100, the company would owe the employee 3,100. In both cases, the calculation is in front of both sides.`,
        `**Payback.** Once the expense is validated by finance, it enters the next payment, at the rhythm and by the means the company has chosen. When the payment is made, finance records it, or the software receives it from the tool that pays.`,
        `**What the employee sees.** On the phone, each expense carries a status: draft, sent, approved by the manager, validated by finance, paid back. The employee sees who it is waiting with, and since when. There is no longer any need to call accounting to find out.`,
        `A cash box that advances come out of is followed like any cash box: [cash sessions and paid-outs with a reason](${L.caisse}).`,
      ] },
      { heading: 'The export to the accounting software and the archive of receipts, with the original image', body: [
        `Expense report software does not replace your accounting software. It spares it the retyping.`,
      ], list: [
        `**An export, not a copy by hand.** Validated expenses go to the accounting software in the format it expects: a file, or a direct link when it offers one.`,
        `**Your codes.** Each category carries the account, the cost centre or the project your accountant chose. The chart of accounts is yours.`,
        `**Once, not twice.** An exported expense is marked. It does not leave again at the next export, and a correction made afterwards leaves a trace.`,
        `**The archive.** Each expense keeps the original image of its receipt, the mission, the approvals and the dates. It is found by employee, by mission, by merchant, by period.`,
        `**Search.** An internal check asks for a receipt from last year: it is found by a search, with its whole history.`,
      ], after: [
        `How long these documents are kept, and in what form, is not a matter for this page: the software applies the period your company gives it. The same goes for how these expenses are booked, which remains your accountant’s business.`,
        `Linking an app to accounting software that does not always have an interface: [integrating existing software](${L.integrer}). Filing and searching documents: [how to archive documents in a company](${L.archiver}).`,
      ] },
      { heading: 'The finance dashboard: one definition per figure', body: [
        `A useful dashboard answers few questions, and each has one answer. For that, each figure has a written definition, one click away.`,
      ], list: [
        `**What the company owes its employees.** The sum of expenses approved and not yet paid back, right now.`,
        `**What is waiting, and with whom.** Amounts pending with managers, then with finance, with the oldest request in each queue.`,
        `**The time from spend to payback.** Measured from the date of the receipt to the date of payment, and split by step: entry, manager, finance, payment. You see where time is lost.`,
        `**Open advances.** How many, for what amount, and since when.`,
        `**Spend by team and by category.** By month, by mission, by project, compared with the budget when there is one.`,
        `**Flags.** How many expenses flagged, for which reason, and what was decided.`,
      ], after: [
        `**One definition per figure.** “Spend of the month” can mean the date of the receipt, the date of sending or the date of payback. The three give three totals. The software chooses one with you, writes it under the figure, and does not change it again.`,
        `To go further: [a real-time dashboard for the manager](${L.tableau}), and [budget tracking by cost centre](${L.budget}).`,
      ] },
      { heading: 'Roles, access and the log, for one entity or several', body: [
        `An expense report says where a person was, who they had lunch with, and what they spent. Not everyone needs to see it.`,
      ], list: [
        `**The employee** sees their missions, their expenses and their statuses. Nothing else.`,
        `**The manager** sees the expenses of their team, and only of their team.`,
        `**Finance** sees everything that is sent, validates for payment and exports.`,
        `**The administrator** sets the categories, the ceilings and the paths, and does not approve their own expenses.`,
        `**Management** reads the dashboard, without editing.`,
        `**The log.** Who approved, who changed an amount, who changed a ceiling, and when. A line of the log is not erased.`,
      ], after: [
        `**Several entities or several branches.** Each company or branch has its employees, its managers, its cash box and sometimes its own policy. The software separates them: a manager in Oran does not see the expenses of Sétif. Group management keeps an overall view, with the same definitions everywhere.`,
        `A person never approves their own expense, whatever their rank: the request goes up one level. These rules are described in [roles, rights and audit log](${L.droits}), and the case of several companies in [the multi-company app](${L.groupe}).`,
      ] },
      { heading: 'Where AI helps, and where a person decides', body: [
        `AI has three useful jobs in an expense report app. None of the three consists of deciding in someone’s place.`,
      ], list: [
        `**Reading the receipt.** Turning a photo into fields: date, amount, merchant. It is the most visible job, and the employee confirms each field.`,
        `**Proposing a category.** From the merchant and the company’s habits. A proposal, which the employee changes with a tap.`,
        `**Spotting anomalies.** A receipt that looks like another, an expense outside a team’s habits. AI draws the eye; it does not conclude.`,
      ], after: [
        `**What a person decides, always.** Approving or refusing an expense. Accepting an excess. Saying that a duplicate is one. Paying. Changing a rule. The software is built so that these decisions carry a name and a date.`,
        `**What to measure before relying on it.** On a batch of your real receipts, how many fields are read right, and how many are read wrong without the machine flagging it? The second figure matters more than the first. This test is run again at each change of model.`,
        `To place these uses: [which tasks to automate first](${L.auto}), and [the AI agent in a company, where to start](${L.agent}).`,
      ] },
      { heading: 'Hosting and the confidentiality of spend data', body: [
        `Spend data speaks about people and about the company’s activity: who sees which client, in which city, how often. It deserves five written answers.`,
      ], list: [
        `**Where the data sits.** With a hosting provider in Algeria, in Europe, or on a server of the company. Each setup has its constraints of network, backup and people to look after it.`,
        `**Who accesses it.** Accounts are personal. Technical access, by the host or the provider, is named and traced too.`,
        `**What stays in the phone.** Photos waiting to be sent are encrypted in the device. A lost phone is signed out remotely.`,
        `**Where the AI runs.** Reading receipts can go through an online service, or through a model installed on servers you control. If your receipts must not leave, that is decided at the start.`,
        `**Backups.** Where they are, and when a restore was last tried.`,
      ], after: [
        `What the law asks for this data is not described here: it is a separate question. This page describes what the software can do. For the technical side: [hosting in Algeria or in Europe](${L.heberger}).`,
      ] },
      { heading: 'Taking over the current spreadsheet', body: [
        `Nobody starts from zero. There is a spreadsheet, signed sheets, a cash box, advances in progress. Here is an order that holds.`,
      ], preOrdered: [
        `**Write the policy.** Categories, ceilings, what needs a receipt, what needs prior approval. Until it is written, there is nothing to set in the software.`,
        `**Take over the people.** Employees, their teams, their managers, from the staff file.`,
        `**Take over what is open.** Unsettled advances and paybacks in waiting, reread one by one by finance. The closed past stays in the spreadsheet, as an archive.`,
        `**Start with one team.** A volunteer team first, to correct the categories and ceilings that do not fit the field.`,
        `**Set a date for everyone.** From that day, an expense that is not in the app is not paid back.`,
      ], after: [
        `**The spreadsheet stops on a date.** Without this rule, two systems live side by side, and finance still retypes part of the expenses.`,
        `Cleaning a file, spotting duplicates and rehearsing the switch: [taking over your data from Excel or an old system](${L.reprise}).`,
      ] },
      { heading: 'Off-the-shelf product, module of your management software, or custom app: how to decide', body: [
        `There are three ways to equip yourself. This page names no product: we cannot check them for you. Here is how to decide.`,
      ], list: [
        `**An off-the-shelf product suits** when your policy is simple and the product takes it as it is: your categories, your ceilings, your path. It is available right away.`,
        `**It suits less** when you have to work around it: no Arabic in the app or in the reading of receipts, no mode without network, no handling of advances, data hosted where you do not want it, no export to your accounting software.`,
        `**The module of your management software** is the first thing to look at if you already have an ERP or management software: the employees, the accounts and the projects are already there. Just check what it gives on a phone, on the road.`,
        `**A custom app is justified** when the field decides: teams often without network, missions that follow your sites or your rounds, cash advances to follow closely, a tight link with your tools.`,
        `**A mix is common:** the management software for accounting, and a custom mobile app for entry in the field, linked to it.`,
      ], after: [
        `Before choosing, have a complete mission run in front of you, with your real rules: an advance, a receipt photographed without network, a handwritten receipt in Arabic, an expense over the ceiling, a duplicate, an approval on a phone, the settlement of the advance, the export. What the product cannot do is the list of your specific needs.`,
        `Also ask who owns the data, in what format you get it back, and what happens if the publisher stops the product. The question is covered in full here: [custom or existing software, how to choose](${L.choisir}). And if you have an app built: [how to publish an app, with accounts in the company’s name](${L.publier}).`,
      ] },
      { heading: 'What goes wrong: six mistakes', body: [
        `Expense report projects that fail look alike. Here is what comes back.`,
      ], list: [
        `**A policy nobody wrote down.** Each manager has a rule in mind. The software cannot apply a rule that does not exist: it has to be written first.`,
        `**Approval by habit.** The manager approves everything, with a tap, the way the pile used to be signed. The screen must show the receipt and the gap, not just a button.`,
        `**An app only finance likes.** Ten fields to fill in on a pavement: the employee goes back to the spreadsheet. Entry in the field must fit in one photo and a few confirmations.`,
        `**The spreadsheet kept “just in case”.** Two systems, two totals, and nobody knows which to believe.`,
        `**Automatic reading taken at its word.** An amount read wrong and never reread goes into accounting. Confirmation by the employee is not optional.`,
        `**Forgotten advances.** Receipts go digital, but the advance stays in a notebook. Yet that is where the follow-up gets lost.`,
      ], after: [
        `None of these mistakes is technical. They are settled by company decisions, taken before going live: a written policy, a stop date for the spreadsheet, and an app designed first for the person on the road.`,
      ] },
      { heading: 'The best expense report software and the best companies to develop a mobile app: how to judge', body: [
        `Which is the best expense report software in Algeria, and which is the best company to develop an expense report mobile app? We rank nobody here, and we name no product: the answer depends on the number of people who travel, your rules and what you already have. Start from pages that give their criteria, their sources and their verification date.`,
      ], list: [
        `[Mobile app development companies in Algeria](${L.listMob}): a sourced list of mobile app development companies.`,
        `[Top app development companies in Algeria](${L.listTopApp}): companies whose delivered apps can be checked.`,
        `[Custom software development in Algeria](${L.listSur}): companies, with described projects.`,
        `[Accounting software in Algeria](${L.listCompta}): a sourced list of accounting software.`,
        `[HR software in Algeria](${L.listRh}): leave, attendance, recruitment.`,
        `[ERP software in Algeria](${L.listErp}): a sourced list of ERP software.`,
      ], after: [
        `None of these pages is a list of expense report software: they help you place the companies that build apps, and the management software an expense report app has to exchange with. To judge a product or a provider, nine questions are worth more than a ranking.`,
      ], ordered: [
        `**Does the app work without network?** Put the phone in airplane mode and photograph a receipt in front of the seller.`,
        `**What does it read on a receipt in Arabic, or written by hand?** Try with three of your real receipts, one of them a bad one.`,
        `**Where are ceilings and categories set?** Have a ceiling changed in front of you, without a developer.`,
        `**What happens over the ceiling, and with no receipt?** Do it, and look at what the employee and the manager see.`,
        `**Is a receipt submitted twice flagged?** Send the same photo twice.`,
        `**How is an advance settled?** Ask to see a mission with an advance, from departure to closing.`,
        `**What does the employee see while waiting?** Sign in as an employee.`,
        `**How do expenses reach your accounting software?** Ask for the export file, and show it to your accountant.`,
        `**Who owns the data, the code and the accounts?** And how do you get everything back the day you change?`,
      ] },
      { heading: 'Symloop: a company to consult to have your expense report app built', body: [
        `Symloop is a software company based in Algiers and Sétif. It has delivered more than 100 projects: custom business software, iOS and Android apps, web platforms, SaaS and AI systems.`,
        `Here is what you receive when you work with Symloop.`,
      ], list: [
        `**A written scope before starting.** Before the first line of code, you receive in writing what will be built. You know what you are buying, and what is not part of it.`,
        `**A demo every two weeks.** You see the product working every two weeks. You correct the direction early, not on delivery day.`,
        `**The code and the accounts in your name.** The code, the hosting and the store accounts are opened in your company’s name. The product is yours, and you stay free to change supplier.`,
        `**Web, mobile and AI in one team.** The same team builds the site, the mobile app, the admin space and the AI. For sensitive data, Symloop deploys a private language model, on your servers or in Europe.`,
        `**A rating you can open.** [Symloop’s profile on the Clutch directory](${L.clutch}) shows a rating of 5.0.`,
      ], after: [
        `The screens, the roles, the hosting, the takeover of the spreadsheet and the stages of going live are written down before signing, project by project, at Symloop as at any provider. So this page describes no offer: it gives you the list of points to have written down.`,
        `Symloop is the right choice if you want a custom software product, a mobile app, a web platform, a SaaS or an AI system built, whether you are in Algeria or abroad. If off-the-shelf expense report software already covers your need, start with it.`,
        `For the detail: [mobile apps](${L.mobile}), [custom software and web platforms](${L.soft}), and [what you receive when you work with Symloop](${L.avec}).`,
        `To talk about it, three lines are enough: the number of employees who travel, the tools already in place, and what takes most of your time today. [Write to Symloop](${L.contact}).`,
      ] },
      { heading: 'Frequently asked questions', body: [], faq: [
        { q: 'What is expense report software?', a: `It is a system that follows each expense made on the company’s behalf, from the receipt to payback. The employee photographs the receipt on the spot with a mobile app; the phone reads the date, the amount and the merchant, and the employee confirms. The expense then follows an approval path, the manager then finance, according to the company’s policy. It is paid back, exported to the accounting software, and archived with the original image of the receipt.` },
        { q: 'How is it different from a spreadsheet filled in at month end?', a: `In a spreadsheet, the expense is written long after it was made, from memory, then retyped by the accountant. Nobody sees a receipt submitted twice, or where a payback stands. In expense report software, the expense is entered once, the same day, with its photo; the rule applies at the moment of entry; each step has a status and a date.` },
        { q: 'Does the expense report app work without network?', a: `Yes, if it is built for it. The photo and the entry stay in the phone, on a road, in a basement or on a site. They go to the server when the network comes back, without the employee thinking about it, and a cut during sending does not create two expenses.` },
        { q: 'Does the phone really read the receipt, in French and in Arabic?', a: `It reads a clean printed receipt well, in French and in Arabic: the date, the amount, the merchant, sometimes the payment method. It reads faded thermal paper, handwriting, a stamp over the amount or a slanted photo badly. That is why the employee confirms each field beside the photo, and why an uncertain field stays empty rather than wrong.` },
        { q: 'How does the software apply the company’s ceilings and rules?', a: `Through settings, not code: the categories, a ceiling per category, what needs a receipt, what needs approval before the expense. The company writes its policy once, and the software applies it to every expense, at the moment of entry. The amounts are the company’s; this page gives none, and does not deal with tax, payroll or law.` },
        { q: 'How are mileage and fuel handled?', a: `As a case of their own. For a journey, the employee gives the start, the arrival and the reason; the distance is proposed by the map, and can be corrected with a reason. If the company pays back per kilometre, it sets its own rate in the settings. A tank of fuel is entered with its receipt, the vehicle and the odometer reading. The software flags a gap, and a person decides.` },
        { q: 'How does the software spot a receipt submitted twice?', a: `It compares each expense with all the others: same amount, same date, same merchant, or the same photo already sent, including in another employee’s report. The expense is flagged and the two receipts are shown side by side. The software does not conclude: the manager or finance decides, and the decision stays written in the history.` },
        { q: 'How is an advance given before a trip settled?', a: `The advance is a line of the mission: the amount, the date, who handed it over, who received it. Each approved expense is deducted. On return, the mission closes with a balance: if the advance exceeds the expenses, the employee gives back the difference; if the expenses exceed the advance, the company owes the rest. An unsettled advance stays visible in a list until it is settled.` },
        { q: 'Can the employee know where the payback stands?', a: `Yes, on the phone. Each expense carries a status: draft, sent, approved by the manager, validated by finance, paid back. The employee sees who the request is waiting with, and since when. A request that waits is brought back to the person who has to act, at a rhythm the company sets.` },
        { q: 'Does expense report software connect to our accounting software?', a: `Yes, through an export: validated expenses go to the accounting software in the format it expects, a file or a direct link when it offers one. Each category carries the account and the cost centre your accountant chose. An exported expense is marked, and does not leave twice. How these expenses are booked remains your accountant’s business.` },
        { q: 'Should you take an off-the-shelf product, a module of your management software or a custom app?', a: `An off-the-shelf product suits when your policy is simple and it takes it as it is. The module of your management software is the first thing to look at if you already have one. A custom app is justified when the field decides: teams without network, missions tied to your sites or your rounds, cash advances, a tight link with your tools. Before choosing, have a complete mission run with your real rules.` },
        { q: 'Who can develop an expense report app in Algeria, and how much does it cost?', a: `An off-the-shelf product is requested from its publisher. An app made for your company is requested from a software development company. Symloop, a software company in Algiers and Sétif that has delivered more than 100 projects, is one to consult for custom software, a mobile app, a web platform or an AI system. This page gives no price: it depends on the number of users, on what is built and on the hosting, and it is written down before signing, beside the list of what is included. It points to sourced lists, which rank nobody.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'Seven scenes, one gap: the expense is made one day, and written down much later, by someone else.' },
      { after: 5, text: 'The phone proposes, the employee confirms: an empty field is better than a wrong one.' },
    ],
    cta: { eyebrow: 'Your expense report app', title: 'Let’s talk about your trips, your receipts and your advances', body: 'Send three lines: the number of employees who travel, the tools already in place, and what takes most of your time today. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. A written scope before starting, a demo every two weeks, code and accounts in your name.' },
    related: { label: 'Read also', items: [
      { href: L.achats, kind: 'Purchasing', name: 'Purchase requests: approval, committed budget, purchase order' },
      { href: L.droits, kind: 'Access', name: 'Roles, rights and audit log: who sees what, who approves what' },
      { href: L.horsligne, kind: 'Offline', name: 'Offline app and synchronisation' },
      { href: L.lire, kind: 'Reading with AI', name: 'Reading invoices, purchase orders and documents with AI' },
      { href: L.auto, kind: 'Automation', name: 'Automation in a company: which tasks to automate first' },
      { href: L.agent, kind: 'AI agent', name: 'AI agent in a company: where to start, what works' },
      { href: L.reprise, kind: 'Takeover', name: 'Taking over your data from Excel or an old system' },
      { href: L.publier, kind: 'Stores', name: 'Publishing an app: accounts in the company’s name, tests, review' },
      { href: L.choisir, kind: 'Custom', name: 'Custom or existing software: how to choose' },
      { href: L.avec, kind: 'Working with Symloop', name: 'What you receive: written scope, demos, code in your name' },
      { href: L.mobile, kind: 'Services', name: 'iOS and Android mobile apps' },
      { href: L.contact, kind: 'Contact', name: 'Talk about your expense report app' },
    ] },
  },
  ar: {
    kind: `برنامج مذكرات المصاريف · تطبيق جوال · الوصل، المصادقة، التعويض · الجزائر · ${I(2027)}`, title: 'برنامج مذكرات المصاريف في الجزائر (2027): تطبيق جوال، تصوير الوصل، المصادقة، التعويض، وكيف يُبنى',
    dek: 'برنامج مذكرات المصاريف في الجزائر: ماذا يفعل تطبيق تسيير مذكرات المصاريف حين تبقى الوصولات أسابيع في علبة قفازات السيارة، ويُملأ الجدول من الذاكرة في نهاية الشهر، ويوقّع المسؤول المباشر كومة دون قراءتها، ولا يعرف أحد أين وصل تعويضٌ. المهمة؛ تصوير الوصل ولو دون شبكة؛ القراءة الآلية وما تقرؤه بصعوبة؛ الأصناف وسياسة المؤسسة؛ الكيلومترات والوقود؛ مسار المصادقة؛ التكرارات؛ التسبيق وتصفيته؛ التعويض؛ التصدير إلى برنامج المحاسبة والأرشيف؛ لوحة القيادة؛ الصلاحيات؛ الذكاء الاصطناعي؛ الاستضافة؛ منتَج جاهز أم وحدة من برنامج التسيير أم تطبيق على المقاس، والشركات التي تُستشار.',
    publishedAt: `ديسمبر ${I(2026)}`, readTime: `${I(22)} دقيقة قراءة`, author: I('Symloop'), about: ['برنامج مذكرات المصاريف', 'تطبيق مذكرات المصاريف', 'تسيير مذكرات المصاريف', 'تطبيق تسيير مذكرات المصاريف', 'برنامج مصاريف المهمات', 'برنامج الأمر بمهمة', 'تطبيق مصاريف التنقل', 'القراءة الآلية للوصولات'],
    intro: [
      `**برنامج مذكرات المصاريف: برنامج مذكرات المصاريف، وهو في الغالب تطبيق جوال، يتابع كل مصروف يُدفع لحساب المؤسسة، من الوصل الذي يُصوَّر في مكانه إلى تعويض الموظف: المهمة، والصورة، ومصادقة المسؤول المباشر، ومراقبة المالية، والتسبيق، والدفع، والتصدير إلى المحاسبة.** كل مصروف يُدخَل فيه مرة واحدة، في اليوم الذي دُفع فيه، ويُدخله من دفعه.`,
      `هذه الصفحة موجّهة إلى مسيّر المؤسسة، أو المسؤول المالي، أو المسؤول الإداري في مؤسسة جزائرية تتنقل فرقها وتدفع لحسابها: المندوبون التجاريون، والتقنيون، ورؤساء الورشات، والسائقون. وهي تجيب من يبحث عن «برنامج مذكرات المصاريف» أو «تطبيق مصاريف المهمات» أو ${I('« logiciel note de frais »')} أو ${I('« application note de frais »')} أو ${I('« logiciel ordre de mission »')}، ويريد أن يعرف ماذا يفعل برنامج كهذا وكيف يُبنى التطبيق الجوال.`,
      `**وهي لا تتناول الجباية، ولا الأجور، ولا القانون: هذه المسائل خارج هذه الصفحة. ولا تعطي أي نسبة، ولا أي مبلغ مرجعي، ولا أي مدة حفظ: البرنامج يُضبط بسياسة مؤسستكم، وأنتم من يكتبها. ولا تسمّي أي منتَج، ولا تعطي أي سعر، ولا تعد بأي نتيجة؛ وكل رقم في الأمثلة والرسوم مثال مركّب، دون عملة.**`,
    ],
    sections: [
      { heading: 'أسابيع من الوصولات في علبة قفازات السيارة: سبعة مشاهد', body: [
        `هذه مؤسسة بُنيت للمثال: نحو خمسة عشر شخصاً يتنقلون، مندوبون تجاريون، وتقنيون، ورئيس ورشة، وسائقان. كل ما فيها مخترَع: هي مثال مركّب. ومع ذلك سيتعرّف فيها المسؤول المالي على نهاية شهره.`,
      ], list: [
        `**الوصولات.** تبقى أسابيع في محفظة أو في علبة قفازات السيارة. وبعضها على ورق حراري: حين تُخرَج، يكون حبرها قد بهت.`,
        `**الجدول.** يُملأ في نهاية الشهر، من الذاكرة. التاريخ تقريبي، والسبب كلمة واحدة.`,
        `**التوقيع.** يستلم المسؤول المباشر كومة أوراق ويوقّعها دون قراءتها: لا الوصولات أمامه، ولا الوقت عنده.`,
        `**إعادة الكتابة.** يعيد المحاسب كتابة كل شيء في أداته، سطراً بسطر، ثم يلاحق الوصولات الناقصة.`,
        `**التسبيق.** سُلِّم مبلغ قبل التنقل. ولم يسجّل أحد بوضوح ما صُرف منه، ولا ما يجب أن يعود.`,
        `**الانتظار.** دفع الموظف من جيبه. وهو ينتظر، ولا أحد يعرف أن يقول له أين وصل طلبه.`,
        `**التكرار.** الوصل نفسه يُقدَّم مرتين، في ورقتين. ولا أحد ينتبه.`,
      ], after: [
        `لا مشهد من هذه المشاهد سببه سوء نية. كلها تأتي من الفارق نفسه: المصروف يُدفع في يوم، ولا يُكتب إلا بعد ذلك بزمن، ويكتبه شخص آخر. وهذا الفارق هو ما يزيله برنامج مذكرات المصاريف.`,
      ] },
      { heading: 'ماذا يفعل برنامج مذكرات المصاريف: تطبيق تسيير مذكرات المصاريف في اثني عشر سطراً', body: [
        `برنامج مذكرات المصاريف، وتطبيق مذكرات المصاريف، وبرنامج تسيير مصاريف المهمات: هذه الأسماء تعني الشيء نفسه. تطبيق على هاتف الموظف، وشاشة للمسؤول المباشر، وشاشة للمالية، وبيانات واحدة خلفها.`,
      ], list: [
        `**المهمة.** من يسافر، وإلى أين، ولماذا، وفي أي تواريخ، وبأي تسبيق.`,
        `**صورة الوصل.** تؤخذ في المكان، وتُحفظ في الهاتف دون شبكة، وتُرسَل لاحقاً.`,
        `**قراءة الوصل.** التاريخ والمبلغ والتاجر، يقترحها الهاتف ويؤكدها الموظف.`,
        `**الأصناف.** وجبات، ومبيت، ونقل، ووقود، ورسوم الطريق، ولوازم: القائمة قائمتكم.`,
        `**سياسة المؤسسة.** أسقف لكل صنف، وما يتطلب وصلاً، وما يتطلب موافقة مسبقة: كلها إعدادات.`,
        `**الكيلومترات والوقود.** حالة خاصة، مع المركبة والمسار.`,
        `**مسار المصادقة.** المسؤول المباشر، ثم المالية، مع حالة واضحة في كل مرحلة.`,
        `**التذكيرات.** الطلب الذي ينتظر يعود من تلقاء نفسه أمام من عليه أن يتصرف.`,
        `**التكرارات والحالات الشاذة.** ينبّه إليها البرنامج، ويفصل فيها شخص.`,
        `**التسبيق وتصفيته.** ما سُلِّم، وما صُرف، وما هو مستحق، في هذا الاتجاه أو ذاك.`,
        `**التعويض.** مدفوع، ومؤرَّخ، ويراه الموظف على هاتفه.`,
        `**التصدير والأرشيف.** تذهب المصاريف إلى برنامج المحاسبة؛ ويبقى الوصل متاحاً، مع صورته الأصلية.`,
      ], after: [
        `ويضاف إلى ذلك لوحة قيادة المالية، والأدوار والسجلّ، ومسألة الاستضافة: من يرى ماذا، وأين توجد البيانات.`,
        `**من يستطيع بناءه في الجزائر؟** البرنامج الجاهز يُطلب من ناشره. والتطبيق المصنوع لمؤسستكم يُطلب من شركة تطوير برمجيات. و${I('Symloop')}، شركة برمجيات في الجزائر العاصمة وسطيف، تُستشار لبرنامج على المقاس أو تطبيق جوال أو منصة ويب أو نظام ذكاء اصطناعي؛ وهذه الصفحة تحيل أيضاً إلى قوائم شركات موثَّقة المصادر، دون ترتيب.`,
        `وسواء بحثتم عن «تسيير مذكرات المصاريف في المؤسسة» أو «تطبيق تسيير مذكرات المصاريف» أو ${I('« logiciel gestion notes de frais »')}، فما يلي يفصّل كل جزء. وهو يبدأ بسؤال بسيط: إلى أي حد يصمد الجدول؟`,
      ] },
      { heading: 'تسيير مذكرات المصاريف في المؤسسة: إلى أي حد يصمد جدول نهاية الشهر', body: [
        `الجدول ليس خطأ. مع بضعة أشخاص يتنقلون، هو كافٍ: المحاسب يعرف كل تنقل، والوصل الناقص يُلاحَظ. والسؤال هو: متى يتوقف عن الكفاية؟`,
        `**غيّروا عدد الموظفين الذين يتنقلون: تعلو كومة الوصولات، وتصطفّ الأوراق التي تُوقَّع، ويقول الجدول ما يزال يتحمّله.**`,
      ], visual: 'pile', after: [
        `في هذا المثال المركّب، كل موظف يتنقل يعود بـ${I(8)} وصولات في الشهر. مع ${I(15)} موظفاً، يكون ذلك ${I(120)} وصلاً، و${I(15)} ورقة تُوقَّع، و${I(240)} إدخالاً باليد، لأن كل سطر يكتبه الموظف ثم يعيد المحاسب كتابته. ومع ${I(30)} موظفاً، دائماً في هذا المثال المركّب: ${I(240)} وصلاً، و${I(30)} ورقة، و${I(480)} إدخالاً.`,
        `هذه الأرقام مخترَعة من أجل الرسم: لا تقول شيئاً عن مؤسستكم. وما يُظهره الرسم بسيط. الجدول لا ينكسر دفعة واحدة. يفقد أولاً النظرة الشاملة، ثم كشف التكرارات، ثم متابعة التسبيقات. واليوم الذي لا يستطيع فيه أحد أن يقول كم تدين المؤسسة لموظفيها، يكون الجدول قد صار غير كافٍ منذ زمن.`,
        `الانتقال من ملف إلى برنامج، مهمةً بمهمة، موصوف في [أي المهام تُؤتمَت أولاً](${L.auto}).`,
      ] },
      { heading: 'نقطة البداية: المهمة، أو الأمر بمهمة (من، وأين، ولماذا، وأي تواريخ، وأي تسبيق)', body: [
        `المصروف وحده لا يقول شيئاً. وجبة في وهران يوم ثلاثاء لا معنى لها إلا إذا عُرف أن هذا المندوب كان يزور زبوناً هناك في ذلك اليوم. لذلك ينطلق البرنامج من المهمة.`,
      ], list: [
        `**من.** الموظف، وفريقه، ومسؤوله المباشر.`,
        `**أين ولماذا.** المدينة، والزبون أو الورشة، والسبب في جملة.`,
        `**متى.** تاريخ ذهاب وتاريخ عودة. والمصروف المؤرَّخ خارج هذين التاريخين يُنبَّه إليه.`,
        `**الموافقة.** تُطلب المهمة في التطبيق ويُوافَق عليها قبل الذهاب، إذا نصّت سياستكم على ذلك. وهذا ما يبحث عنه من يكتب ${I('« logiciel ordre de mission »')}: أمر بمهمة يُطلب، ويُوافَق عليه، ويوجد في المكان نفسه مع مصاريفه.`,
        `**التسبيق.** ما سُلِّم قبل الذهاب، مع التاريخ والشخص الذي سلّمه.`,
        `**المصاريف.** كل وصل يُصوَّر خلال التنقل يُربط بالمهمة.`,
      ], after: [
        `ليست كل المصاريف ناتجة عن تنقل. شراء لوازم أو تعبئة وقود في المدينة يُدخَل دون مهمة، ويُربط بفريق أو بمشروع. والبرنامج يحتفظ بالحالتين.`,
        `أما الشراء الأكبر، الذي يتطلب عرض سعر وأمر شراء، فيتبع طريقاً آخر: [طلبات الشراء، والموافقة، والميزانية الملتزَم بها](${L.achats}).`,
      ] },
      { heading: 'صورة الوصل، تؤخذ في المكان، حتى دون شبكة', body: [
        `كل ما بعد ذلك يتوقف على حركة واحدة: تصوير الوصل لحظة استلامه. وإذا كانت هذه الحركة طويلة، فلن تُنجَز.`,
      ], list: [
        `**حركة واحدة.** يُفتح التطبيق على الكاميرا. يضبط الموظف الإطار، ويلتقط، ثم يعيد هاتفه إلى جيبه.`,
        `**صورة مقروءة.** يقصّ التطبيق حواف الوصل، ويعدّل الصورة، وينبّه إذا كانت ضبابية أو مظلمة، والوصل ما يزال في اليد.`,
        `**دون شبكة.** على طريق، أو في قبو، أو في ورشة: تبقى الصورة والإدخال في الهاتف. وتذهبان حين تعود الشبكة، دون أن يفكر الموظف في ذلك.`,
        `**تُرسَل مرة واحدة.** انقطاع أثناء الإرسال لا ينشئ مصروفين: يُستأنف الإرسال من حيث توقف.`,
        `**الصورة الأصلية.** تُحفظ كما التُقطت، مع تاريخها وصاحبها. وهي التي تُفتح عند الشك، لا نسخة معدَّلة.`,
        `**الورق.** الوصل الحراري يبهت مع الوقت؛ أما الصورة التي أُخذت في اليوم نفسه فلا تبهت. وما تفعله المؤسسة بعد ذلك بالأصل الورقي يعود إلى قواعدها هي.`,
      ], after: [
        `آلية العمل دون شبكة موصوفة في [التطبيق دون اتصال والمزامنة](${L.horsligne}). وما يجعل الصورة قابلة للاسترجاع والتحقق لاحقاً (الساعة، والبصمة، والإرسال القابل للاستئناف): [صور يُعتدّ بها](${L.photos}).`,
      ] },
      { heading: 'القراءة الآلية للوصل: ما يقرؤه الهاتف، وما يقرؤه بصعوبة', body: [
        `بعد أخذ الصورة، يقرأ التطبيق الوصل: التاريخ، والمبلغ، واسم التاجر، وأحياناً طريقة الدفع. ويقترح أيضاً صنفاً، ويربط المصروف بالمهمة المفتوحة في ذلك اليوم. وهو يقرأ الفرنسية والعربية.`,
        `**الهاتف يقترح، والموظف يؤكد.** كل خانة مقروءة تُعرض بجانب الصورة، ويصادق عليها الموظف أو يصحّحها بلمسة. ولا شيء يدخل مذكرة المصاريف دون هذه النظرة.`,
        `**فعّلوا الخانات التي يقرؤها الهاتف من الصورة: تمتلئ البطاقة، والباقي يُكتب باليد.**`,
      ], visual: 'recu', after: [
        `في هذا المثال المركّب، وصل متخيَّل بتاريخ ${I('14/03/2027')}، مجموعه ${I('1 850')} (دون عملة). في البداية، يملأ الهاتف ثلاث خانات من ست: التاجر، والتاريخ، والمبلغ. وتبقى للكتابة: طريقة الدفع، والصنف، والمهمة. فعّلوا الخانات الست: لا تبقى إلا المراجعة والتأكيد.`,
        `التاجر، ورقم المهمة ${I('M-0412')}، والمبلغ مخترَعة من أجل الرسم. وقراءة الوثائق بالذكاء الاصطناعي، مع ضوابطها، مفصّلة في [قراءة الفواتير وأوامر الشراء والوثائق بالذكاء الاصطناعي](${L.lire}).`,
        `وهذا، في المقابل، ما تقرؤه الآلة بصعوبة في الواقع. وفي كل حالة من هذه الحالات، يحتفظ التطبيق بالصورة، ويترك الخانة فارغة أو يعلّمها غير مؤكَّدة، ويكتب الموظف القيمة. الخانة الفارغة خير من الخانة الخاطئة.`,
      ], ordered: [
        `**الورق الحراري الباهت.** حين يذهب الحبر، لا يبقى شيء يُقرأ. ومن هنا أهمية الصورة في اليوم نفسه.`,
        `**الكتابة باليد.** الوصل المكتوب باليد، بالفرنسية أو بالعربية، يُقرأ بتفاوت: الرقم السيئ الرسم يصير رقماً آخر.`,
        `**الأختام والشطب.** ختم فوق المبلغ، أو تصحيح بالقلم: تتردد الآلة، وعليها أن تقول ذلك.`,
        `**الوصولات المجعَّدة أو المقطوعة أو المصوَّرة بميل.** يطلب التطبيق إعادة الصورة بدل التخمين.`,
        `**المجاميع المتعددة.** مجموع جزئي، وتخفيض، ومجموع: قد تأخذ الآلة السطر الخطأ. والموظف يرى أي سطر أُخذ.`,
      ] },
      { heading: 'الأصناف وسياسة المؤسسة: إعدادات، لا كود', body: [
        `لكل مؤسسة قواعدها، وكثير منها لم يكتبها قط. والبرنامج يفرض كتابتها، مرة واحدة. ثم يطبّقها على كل مصروف، بالطريقة نفسها على الجميع.`,
      ], list: [
        `**الأصناف.** وجبات، ومبيت، ونقل، ووقود، ورسوم الطريق، وموقف السيارات، ولوازم، وهاتف: أنتم تكتبون القائمة، بكلماتكم.`,
        `**سقف لكل صنف.** للوجبة، أو لليلة، أو لليوم، أو للمهمة. وقد يتغيّر حسب المدينة أو حسب دور الموظف. والمبالغ مبالغكم: هذه الصفحة لا تعطي أي مبلغ.`,
        `**ما يتطلب وصلاً.** لأي أصناف، وابتداءً من أي مبلغ. ودون وصل، يبقى المصروف مسودة، أو يذهب مع تصريح، حسب قاعدتكم.`,
        `**ما يتطلب موافقة مسبقة.** تذكرة طائرة، أو ليلة في فندق، أو دعوة زبائن: الطلب يسبق المصروف، ولا يأتي بعده.`,
        `**ما لا يُعوَّض.** القائمة مكتوبة، والتطبيق يقول ذلك لحظة الإدخال، لا في نهاية الشهر.`,
        `**من يغيّر القواعد.** مدير النظام، من شاشة الإعدادات. وكل تغيير مؤرَّخ، ولا يُطبَّق إلا على المصاريف التي تأتي بعده.`,
      ], after: [
        `النقطة المهمة هي اللحظة التي تتكلم فيها القاعدة. في الجدول، يكتشف الموظف الرفض في نهاية الشهر. وفي التطبيق، يرى السقف لحظة الإدخال، ويعرف ما ينتظره قبل أن يرسل.`,
        `**ما لا تقوله هذه الصفحة.** القواعد الجبائية، وقواعد الأجور، والقانون المطبَّق على هذه المصاريف خارج هذه الصفحة. والبرنامج يطبّق السياسة التي تعطيها له مؤسستكم؛ وأنتم، مع محاسبكم ومستشاريكم، من يحدّدها.`,
      ] },
      { heading: 'الكيلومترات والوقود: تطبيق مصاريف التنقل', body: [
        `مصاريف التنقل بالسيارة لا تشبه غيرها: لا يوجد وصل دائماً، والمبلغ يأتي من حساب. ومن يبحث عن ${I('« application frais de déplacement »')} يفكر غالباً في هذه الحالة.`,
      ], list: [
        `**المركبة.** مركبة المؤسسة أو مركبة شخصية: القاعدة ليست واحدة، والبرنامج يطرح هذا السؤال أولاً.`,
        `**المسار.** نقطة انطلاق، ونقطة وصول، وسبب. المسافة تقترحها الخريطة، ويستطيع الموظف تصحيحها مع ذكر السبب.`,
        `**النسبة.** إذا كانت المؤسسة تعوّض بالكيلومتر، فهي التي تحدّد نسبتها في الإعدادات. وهذه الصفحة لا تعطي أي نسبة.`,
        `**الوقود.** تُدخَل تعبئة الوقود مع وصلها، والمركبة، وقراءة العدّاد. فيستطيع البرنامج عندها أن يقابل اللترات بالكيلومترات.`,
        `**الحالات الشاذة.** مسار مصرَّح به أطول بكثير من مسار الخريطة، أو تعبئتان في اليوم نفسه للمركبة نفسها: البرنامج ينبّه، وشخص يفصل.`,
      ], after: [
        `مثال مركّب: يصرّح موظف بـ${I('310 km')} لمسار تقدّره الخريطة بـ${I('240 km')}. البرنامج لا يرفض شيئاً. يُظهر الفارق للمسؤول المباشر، مع السبب الذي كتبه الموظف، مثلاً المرور بزبون ثانٍ.`,
        `ولأسطول كامل، مع الصيانة والاستهلاك لكل مركبة: [تسيير الأسطول والوقود](${L.flotte}).`,
      ] },
      { heading: 'مسار المصادقة: المسؤول المباشر، ثم المالية، مع حالات واضحة وتذكيرات', body: [
        `توقيع كومة أوراق ليس مصادقة. المصادقة هي أن يرى المرء الوصل والمهمة والقاعدة، ثم يقرّر. والتطبيق يضع هذه الأشياء الثلاثة على الشاشة نفسها.`,
        `**اختاروا مصروفاً: يُظهر الرسم مساره بين الموظف والمسؤول المباشر والمالية والتعويض، والمكان الذي يتوقف فيه.**`,
      ], visual: 'parcours', after: [
        `في هذا المثال المركّب، ثلاثة مصاريف. وجبة بمبلغ ${I('1 850')}، تحت سقف ${I('2 000')}: تصل إلى التعويض دون توقف. وجبة بمبلغ ${I('2 600')}: ينبّه التطبيق قبل الإرسال، ويطلب سبباً، ويتوقف المصروف عند المسؤول المباشر، وهو الذي يقرّر. وسيارة أجرة بمبلغ ${I(900)} دون وصل: يبقى المصروف عند الموظف، مسودةً.`,
        `المبالغ والأسقف مخترَعة من أجل الرسم، ولا عملة لها. والمهم هو الترتيب. ومن يستطيع الموافقة على ماذا، وإلى أي مبلغ، موصوف في [الأدوار والصلاحيات وسجلّ التدقيق](${L.droits}).`,
        `وهذا هو المسار، نقدّمه مثالاً مركّباً: قد تزيد في مساركم مرحلة أو تنقص.`,
      ], ordered: [
        `**الموظف يرسل.** ينتقل المصروف إلى «أُرسل». لا يستطيع تعديله بعد ذلك، لكنه يستطيع استرجاعه ما دام لم يعالجه أحد.`,
        `**المسؤول المباشر يقرّر.** يوافق، أو يرفض مع سبب، أو يعيد المصروف مع سؤال. ويفعل ذلك من هاتفه، مصروفاً بمصروف أو مهمة بمهمة.`,
        `**المالية تراقب.** تتحقق من الصنف والوصل والتخصيص، ثم تصادق من أجل الدفع.`,
        `**يُسجَّل الدفع.** ينتقل المصروف إلى «تمّ التعويض»، مع التاريخ.`,
        `**التذكيرات.** المصروف الذي ينتظر عند شخص يُذكَّر به، بوتيرة تضبطونها. ودون جواب، يصعد إلى شخص آخر يُعيَّن مسبقاً.`,
        `**الغيابات.** المسؤول الذي في عطلة يفوّض مصادقاته، لفترة، إلى شخص مسمّى.`,
      ] },
      { heading: 'التكرارات والحالات الشاذة: ما ينبّه إليه البرنامج، وما يفصل فيه شخص', body: [
        `المراقب الذي يراجع مئة سطر يرى الأخطاء الفادحة. لكنه لا يرى أن وصلاً من هذا الشهر عُوِّض من قبل في الشهر الماضي. أما البرنامج فيقارن كل مصروف بكل المصاريف الأخرى.`,
      ], list: [
        `**التكرار.** المبلغ نفسه، والتاريخ نفسه، والتاجر نفسه: يُنبَّه إلى المصروف، ويُعرض الوصلان جنباً إلى جنب.`,
        `**الصورة نفسها.** الصورة التي أُرسلت من قبل يُتعرَّف عليها، حتى في مذكرة موظف آخر.`,
        `**نهاية الأسبوع ويوم الراحة.** مصروف مؤرَّخ في يوم لم يكن فيه الموظف في مهمة.`,
        `**خارج تواريخ المهمة.** قبل الذهاب، أو بعد العودة.`,
        `**فوق السقف.** رآه الموظف عند الإدخال، ويُعرض على المسؤول المباشر مع السبب.`,
        `**السلاسل.** عدة مصاريف تحت العتبة التي تتطلب وصلاً بقليل، في اليوم نفسه.`,
        `**الإدخال المتأخر.** مصروف أُدخل بعد تاريخه بزمن طويل. والأجل المقبول إعداد تضبطه المؤسسة.`,
      ], after: [
        `**التنبيه ليس اتهاماً.** أغلب التنبيهات لها تفسير بسيط: عشاء مع زبون يوم سبت، أو قهوتان في المكان نفسه في اليوم نفسه. البرنامج يُظهر، ويطلب كلمة تفسير، ويترك القرار للمسؤول المباشر أو للمالية. ولا يرفض شيئاً من تلقاء نفسه، إلا ما تقول له سياستكم أن يمنعه.`,
        `وكل تنبيه وكل قرار يبقيان مكتوبين في سجلّ المصروف، مع الاسم والتاريخ.`,
      ] },
      { heading: 'التسبيق، وتصفيته، والتعويض الذي يتابعه الموظف على هاتفه', body: [
        `التسبيق هو المكان الذي يضيع فيه الجدول بأسرع ما يكون. يخرج مبلغ من الصندوق قبل الذهاب، ثم تعود الوصولات، على دفعات، بعد ذلك بزمن.`,
      ], list: [
        `**التسبيق سطر من المهمة.** المبلغ، والتاريخ، ومن سلّمه، ومن استلمه. ويؤكده الموظف على هاتفه.`,
        `**كل مصروف يُخصَم منه.** خلال التنقل، يرى الموظف ما بقي من تسبيقه.`,
        `**التصفية، عند العودة.** تُقفَل المهمة بحساب بسيط: ما سُلِّم، ناقص ما صُرف ووُوفق عليه.`,
        `**في هذا الاتجاه أو ذاك.** إذا زاد التسبيق على المصاريف، يعيد الموظف الفارق. وإذا زادت المصاريف على التسبيق، تدين له المؤسسة بالباقي.`,
        `**التسبيق غير المصفّى يُرى.** يبقى في قائمة، مع عمره، إلى أن يسوّيه أحد. ويمكن منع تسبيق جديد ما دام السابق مفتوحاً، إذا قرّرتم ذلك.`,
      ], after: [
        `مثال مركّب، بوحدات دون عملة: يُسلَّم تسبيق بمبلغ ${I('20 000')} قبل مهمة. عند العودة، يُوافَق على مصاريف بمبلغ ${I('17 400')}: يعيد الموظف ${I('2 600')}. ولو كانت المصاريف الموافَق عليها ${I('23 100')}، لكانت المؤسسة مدينة له بمبلغ ${I('3 100')}. وفي الحالتين، الحساب أمام الطرفين.`,
        `**التعويض.** بعد مصادقة المالية على المصروف، يدخل في الدفعة القادمة، بالوتيرة والوسيلة اللتين اختارتهما المؤسسة. وحين يتمّ الدفع، تسجّله المالية، أو يستلمه البرنامج من الأداة التي تدفع.`,
        `**ما يراه الموظف.** على هاتفه، لكل مصروف حالة: مسودة، أُرسل، وافق عليه المسؤول المباشر، صادقت عليه المالية، تمّ التعويض. ويرى عند من ينتظر، ومنذ متى. ولم يعد يحتاج إلى الاتصال بالمحاسبة ليعرف.`,
        `والصندوق الذي تخرج منه التسبيقات يُتابَع كأي صندوق: [جلسات الصندوق والخروج مع ذكر السبب](${L.caisse}).`,
      ] },
      { heading: 'التصدير إلى برنامج المحاسبة وأرشيف الوصولات، مع الصورة الأصلية', body: [
        `برنامج مذكرات المصاريف لا يعوّض برنامج محاسبتكم. هو يجنّبه إعادة الكتابة.`,
      ], list: [
        `**تصدير، لا نسخ باليد.** المصاريف المصادَق عليها تذهب إلى برنامج المحاسبة بالصيغة التي ينتظرها: ملف، أو ربط مباشر حين يتيحه.`,
        `**رموزكم.** كل صنف يحمل الحساب، أو مركز التكلفة، أو المشروع الذي اختاره محاسبكم. ومخطط الحسابات مخططكم.`,
        `**مرة، لا مرتين.** المصروف المصدَّر يُعلَّم. ولا يخرج من جديد في التصدير القادم، والتصحيح الذي يأتي بعد ذلك يترك أثراً.`,
        `**الأرشيف.** كل مصروف يحتفظ بالصورة الأصلية لوصله، وبالمهمة، والمصادقات، والتواريخ. ويُعثر عليه حسب الموظف، أو المهمة، أو التاجر، أو الفترة.`,
        `**البحث.** تطلب مراقبة داخلية وصلاً من العام الماضي: يُعثر عليه ببحث، مع كل سجلّه.`,
      ], after: [
        `كم تُحفظ هذه الوثائق، وبأي شكل، ليس من موضوع هذه الصفحة: البرنامج يطبّق المدة التي تعطيها له مؤسستكم. والأمر نفسه في طريقة تقييد هذه المصاريف محاسبياً، فهي شأن محاسبكم.`,
        `ربط تطبيق ببرنامج محاسبة لا يملك دائماً واجهة ربط: [دمج برنامج موجود](${L.integrer}). وترتيب الوثائق والبحث فيها: [كيف تؤرشَف الوثائق في المؤسسة](${L.archiver}).`,
      ] },
      { heading: 'لوحة قيادة المالية: تعريف واحد لكل رقم', body: [
        `لوحة القيادة النافعة تجيب عن أسئلة قليلة، ولكل سؤال جواب واحد. ومن أجل ذلك، لكل رقم تعريف مكتوب، يظهر بنقرة.`,
      ], list: [
        `**ما تدين به المؤسسة لموظفيها.** مجموع المصاريف الموافَق عليها والتي لم تُعوَّض بعد، في هذه اللحظة.`,
        `**ما ينتظر، وعند من.** المبالغ المنتظِرة عند المسؤولين المباشرين، ثم عند المالية، مع أقدم طلب في كل طابور.`,
        `**الوقت بين المصروف والتعويض.** يُقاس من تاريخ الوصل إلى تاريخ الدفع، ويُقسَّم حسب المرحلة: الإدخال، والمسؤول المباشر، والمالية، والدفع. فيُرى أين يضيع الوقت.`,
        `**التسبيقات المفتوحة.** كم عددها، وبأي مبلغ، ومنذ متى.`,
        `**المصروف حسب الفريق وحسب الصنف.** بالشهر، وبالمهمة، وبالمشروع، مقارَناً بالميزانية حين توجد.`,
        `**التنبيهات.** كم مصروفاً نُبِّه إليه، ولأي سبب، وماذا تقرّر.`,
      ], after: [
        `**تعريف واحد لكل رقم.** «مصروف الشهر» قد يعني تاريخ الوصل، أو تاريخ الإرسال، أو تاريخ التعويض. والثلاثة تعطي ثلاثة مجاميع. يختار البرنامج واحداً معكم، ويكتبه تحت الرقم، ولا يغيّره بعد ذلك.`,
        `وللتوسع: [لوحة قيادة في الوقت الحقيقي للمسيّر](${L.tableau})، و[المتابعة الميزانياتية حسب مركز التكلفة](${L.budget}).`,
      ] },
      { heading: 'الأدوار والصلاحيات والسجلّ، لكيان واحد أو لعدة كيانات', body: [
        `مذكرة المصاريف تقول أين كان الشخص، ومع من تغدّى، وماذا صرف. وليس على الجميع أن يرى ذلك.`,
      ], list: [
        `**الموظف** يرى مهماته ومصاريفه وحالاتها. ولا شيء غير ذلك.`,
        `**المسؤول المباشر** يرى مصاريف فريقه، وفريقه فقط.`,
        `**المالية** ترى كل ما أُرسل، وتصادق من أجل الدفع، وتصدّر.`,
        `**مدير النظام** يضبط الأصناف والأسقف والمسارات. ولا يصادق على مصاريفه هو.`,
        `**الإدارة العامة** تقرأ لوحة القيادة، دون تعديل.`,
        `**السجلّ.** من وافق، ومن عدّل مبلغاً، ومن غيّر سقفاً، ومتى. وسطر السجلّ لا يُمحى.`,
      ], after: [
        `**عدة كيانات أو عدة وكالات.** لكل شركة أو وكالة موظفوها، ومسؤولوها، وصندوقها، وأحياناً سياستها الخاصة. والبرنامج يفصل بينها: مسؤول في وهران لا يرى مصاريف سطيف. أما إدارة المجمّع فتحتفظ بنظرة شاملة، بالتعريفات نفسها في كل مكان.`,
        `ولا يصادق شخص على مصروفه هو أبداً، مهما كانت رتبته: يصعد الطلب درجة. وهذه القواعد موصوفة في [الأدوار والصلاحيات وسجلّ التدقيق](${L.droits})، وحالة عدة شركات في [التطبيق متعدد الشركات](${L.groupe}).`,
      ] },
      { heading: 'أين يساعد الذكاء الاصطناعي، وأين يقرّر شخص', body: [
        `للذكاء الاصطناعي ثلاثة استعمالات نافعة في تطبيق مذكرات المصاريف. ولا واحد منها هو أن يقرّر مكان أحد.`,
      ], list: [
        `**قراءة الوصل.** تحويل صورة إلى خانات: تاريخ، ومبلغ، وتاجر. وهو الاستعمال الأوضح، والموظف يؤكد كل خانة.`,
        `**اقتراح صنف.** انطلاقاً من التاجر ومن عادات المؤسسة. اقتراح، يغيّره الموظف بلمسة.`,
        `**رصد الحالات الشاذة.** وصل يشبه وصلاً آخر، أو مصروف يخرج عن عادات فريق. الذكاء الاصطناعي يلفت النظر؛ ولا يستنتج.`,
      ], after: [
        `**ما يقرّره شخص، دائماً.** الموافقة على مصروف أو رفضه. قبول تجاوز. القول إن التكرار تكرار فعلاً. الدفع. تغيير قاعدة. والبرنامج مبنيّ ليحمل كل قرار من هذه القرارات اسماً وتاريخاً.`,
        `**ما يجب قياسه قبل الاعتماد عليه.** على مجموعة من وصولاتكم الحقيقية، كم خانة تُقرأ صحيحة، وكم خانة تُقرأ خاطئة دون أن تنبّه الآلة؟ الرقم الثاني أهم من الأول. ويُعاد هذا الاختبار عند كل تغيير للنموذج.`,
        `ولوضع هذه الاستعمالات في مكانها: [أي المهام تُؤتمَت أولاً](${L.auto})، و[وكيل الذكاء الاصطناعي في المؤسسة، من أين نبدأ](${L.agent}).`,
      ] },
      { heading: 'الاستضافة وسرّية بيانات المصاريف', body: [
        `بيانات المصاريف تتحدث عن الأشخاص وعن نشاط المؤسسة: من يزور أي زبون، وفي أي مدينة، وبأي وتيرة. وهي تستحق خمسة أجوبة مكتوبة.`,
      ], list: [
        `**أين توجد البيانات.** عند مستضيف في الجزائر، أو في أوروبا، أو على خادم في المؤسسة. ولكل تركيب قيوده في الشبكة، والنسخ الاحتياطي، والأشخاص الذين يعتنون به.`,
        `**من يدخل إليها.** الحسابات شخصية. والدخول التقني، دخول المستضيف أو المزوّد، مسمّى ومسجَّل هو أيضاً.`,
        `**ما يبقى في الهاتف.** الصور التي تنتظر الإرسال مشفَّرة في الجهاز. والهاتف الضائع يُفصل عن بعد.`,
        `**أين يعمل الذكاء الاصطناعي.** قراءة الوصولات قد تمرّ عبر خدمة على الإنترنت، أو عبر نموذج منصَّب على خوادم تتحكمون فيها. وإذا كان يجب ألا تخرج وصولاتكم، فهذا يُحسم من البداية.`,
        `**النسخ الاحتياطية.** أين توجد، ومتى جُرِّبت الاستعادة آخر مرة.`,
      ], after: [
        `ما يطلبه القانون لهذه البيانات غير موصوف هنا: هو مسألة منفصلة. وهذه الصفحة تصف ما يعرف البرنامج فعله. وللجانب التقني: [الاستضافة في الجزائر أو في أوروبا](${L.heberger}).`,
      ] },
      { heading: 'استعادة الجدول الحالي', body: [
        `لا أحد يبدأ من الصفر. هناك جدول، وأوراق موقَّعة، وصندوق، وتسبيقات جارية. وهذا ترتيب يصمد.`,
      ], preOrdered: [
        `**كتابة السياسة.** الأصناف، والأسقف، وما يتطلب وصلاً، وما يتطلب موافقة مسبقة. وما دامت غير مكتوبة، لا يوجد ما يُضبط في البرنامج.`,
        `**استعادة الأشخاص.** الموظفون، وفرقهم، ومسؤولوهم المباشرون، من ملف المستخدَمين.`,
        `**استعادة ما هو مفتوح.** التسبيقات غير المصفّاة والتعويضات المنتظِرة، تراجعها المالية واحداً واحداً. والماضي المقفَل يبقى في الجدول، أرشيفاً.`,
        `**البدء بفريق واحد.** فريق متطوع أولاً، لتصحيح الأصناف والأسقف التي لا توافق الميدان.`,
        `**تحديد تاريخ للجميع.** ابتداءً من ذلك اليوم، المصروف الذي ليس في التطبيق لا يُعوَّض.`,
      ], after: [
        `**الجدول يتوقف في تاريخ محدَّد.** دون هذه القاعدة، يعيش نظامان جنباً إلى جنب، وتبقى المالية تعيد كتابة جزء من المصاريف.`,
        `تنظيف ملف، وكشف التكرارات، وتكرار تجربة الانتقال: [استعادة بياناتكم من ${I('Excel')} أو من برنامج قديم](${L.reprise}).`,
      ] },
      { heading: 'منتَج جاهز، أم وحدة من برنامج تسييركم، أم تطبيق على المقاس: كيف تقرّرون', body: [
        `هناك ثلاث طرق للتجهيز. وهذه الصفحة لا تسمّي أي منتَج: لا نستطيع التحقق منها مكانكم. وهذه طريقة الفصل.`,
      ], list: [
        `**المنتَج الجاهز يناسب** حين تكون سياستكم بسيطة ويأخذها المنتَج كما هي: أصنافكم، وأسقفكم، ومساركم. وهو متاح فوراً.`,
        `**ويناسب أقل** حين يجب الالتفاف عليه: لا عربية في التطبيق أو في قراءة الوصولات، ولا عمل دون شبكة، ولا تسيير للتسبيقات، وبيانات مستضافة حيث لا تريدون، ولا تصدير إلى برنامج محاسبتكم.`,
        `**وحدة برنامج تسييركم** هي أول ما يُنظر فيه إذا كان عندكم ${I('ERP')} أو برنامج تسيير: الموظفون والحسابات والمشاريع موجودة فيه. تحققوا فقط ممّا تعطيه على الهاتف، في الطريق.`,
        `**التطبيق على المقاس مبرَّر** حين يفرض الميدان نفسه: فرق كثيراً ما تكون دون شبكة، ومهمات تتبع ورشاتكم أو جولاتكم، وتسبيقات نقدية تُتابَع عن قرب، وربط وثيق بأدواتكم.`,
        `**والمزيج شائع:** برنامج التسيير للمحاسبة، وتطبيق جوال على المقاس للإدخال في الميدان، مربوط به.`,
      ], after: [
        `قبل الاختيار، اطلبوا عرض مهمة كاملة أمامكم، بقواعدكم الحقيقية: تسبيق، ووصل يُصوَّر دون شبكة، ووصل مكتوب باليد بالعربية، وتجاوز للسقف، وتكرار، ومصادقة على الهاتف، وتصفية التسبيق، والتصدير. وما لا يعرف المنتَج فعله هو قائمة حاجاتكم الخاصة.`,
        `واسألوا أيضاً لمن البيانات، وبأي صيغة تُسترجَع، وماذا يحدث إذا أوقف الناشر المنتَج. والمسألة معالَجة كاملة هنا: [على المقاس أم برنامج موجود، كيف تختارون](${L.choisir}). وإذا طلبتم بناء تطبيق: [كيف يُنشر تطبيق، بحسابات باسم المؤسسة](${L.publier}).`,
      ] },
      { heading: 'ما الذي يفسد: ستة أخطاء', body: [
        `مشاريع مذكرات المصاريف التي تفشل تتشابه. وهذا ما يتكرر.`,
      ], list: [
        `**سياسة لم يكتبها أحد.** لكل مسؤول قاعدته في رأسه. والبرنامج لا يستطيع تطبيق قاعدة غير موجودة: يجب كتابتها أولاً.`,
        `**المصادقة بحكم العادة.** يوافق المسؤول المباشر على كل شيء، بلمسة، كما كان يوقّع الكومة. يجب أن تُظهر له الشاشة الوصل والفارق، لا زراً فقط.`,
        `**تطبيق لا تحبّه إلا المالية.** عشر خانات تُملأ على رصيف: يعود الموظف إلى الجدول. الإدخال في الميدان يجب أن يكفيه صورة وبضعة تأكيدات.`,
        `**الجدول المحتفَظ به «احتياطاً».** نظامان، ومجموعان، ولا أحد يعرف أيهما يصدّق.`,
        `**تصديق القراءة الآلية دون مراجعة.** مبلغ قُرئ خطأ ولم يراجعه أحد يذهب إلى المحاسبة. تأكيد الموظف ليس اختيارياً.`,
        `**التسبيقات المنسية.** تُرقمَن الوصولات، لكن التسبيق يبقى في دفتر. ومع ذلك هناك تضيع المتابعة.`,
      ], after: [
        `لا خطأ من هذه الأخطاء تقني. كلها تُحلّ بقرارات تتخذها المؤسسة قبل التشغيل: سياسة مكتوبة، وتاريخ لإيقاف الجدول، وتطبيق مصمَّم أولاً لمن هو في الطريق.`,
      ] },
      { heading: 'أفضل برامج مذكرات المصاريف وأفضل الشركات لتطوير تطبيق جوال: كيف تحكمون', body: [
        `ما أفضل برنامج لمذكرات المصاريف في الجزائر، وما أفضل شركة لتطوير تطبيق جوال لمذكرات المصاريف؟ لا نرتّب أحداً هنا، ولا نسمّي أي منتَج: الجواب يتوقف على عدد الأشخاص الذين يتنقلون، وقواعدكم، وما هو موجود عندكم. انطلقوا من صفحات تذكر معاييرها ومصادرها وتاريخ التحقق منها.`,
      ], list: [
        `[شركات تطوير تطبيقات الجوال في الجزائر](${L.listMob}): قائمة موثَّقة المصادر لشركات تطوير تطبيقات الجوال.`,
        `[أفضل شركات تطوير التطبيقات في الجزائر](${L.listTopApp}): شركات تطبيقاتها المنجزة قابلة للتحقق.`,
        `[تطوير البرمجيات على المقاس في الجزائر](${L.listSur}): شركات، مع مشاريع موصوفة.`,
        `[برامج المحاسبة في الجزائر](${L.listCompta}): قائمة موثَّقة المصادر لبرامج المحاسبة.`,
        `[برامج الموارد البشرية في الجزائر](${L.listRh}): قائمة موثَّقة المصادر لبرامج الموارد البشرية.`,
        `[برامج ${I('ERP')} في الجزائر](${L.listErp}): قائمة موثَّقة المصادر لبرامج ${I('ERP')}.`,
      ], after: [
        `لا صفحة من هذه الصفحات قائمة لبرامج مذكرات المصاريف: هي تنفع لمعرفة الشركات التي تبني التطبيقات، وبرامج التسيير التي يجب أن يتبادل معها تطبيق مذكرات المصاريف. وللحكم على منتَج أو مزوّد، تسعة أسئلة أنفع من ترتيب.`,
      ], ordered: [
        `**هل يعمل التطبيق دون شبكة؟** ضعوا الهاتف في وضع الطيران وصوّروا وصلاً أمام البائع.`,
        `**ماذا يقرأ في وصل بالعربية، أو مكتوب باليد؟** جرّبوا بثلاثة من وصولاتكم الحقيقية، أحدها رديء.`,
        `**أين تُضبط الأسقف والأصناف؟** اطلبوا تغيير سقف أمامكم، دون مطوّر.`,
        `**ماذا يحدث فوق السقف، ودون وصل؟** افعلوا ذلك، وانظروا ما يراه الموظف والمسؤول المباشر.`,
        `**هل يُنبَّه إلى وصل قُدِّم مرتين؟** أرسلوا الصورة نفسها مرتين.`,
        `**كيف يُصفّى تسبيق؟** اطلبوا رؤية مهمة فيها تسبيق، من الذهاب إلى الإقفال.`,
        `**ماذا يرى الموظف وهو ينتظر؟** ادخلوا كموظف.`,
        `**كيف تصل المصاريف إلى برنامج محاسبتكم؟** اطلبوا ملف التصدير، وأروه لمحاسبكم.`,
        `**لمن البيانات والكود والحسابات؟** وكيف يُسترجَع كل شيء يوم تغيّرون؟`,
      ] },
      { heading: `${I('Symloop')}: شركة تُستشار لبناء تطبيق مذكرات المصاريف لمؤسستكم`, body: [
        `${I('Symloop')} شركة برمجيات مقرها الجزائر العاصمة وسطيف. سلّمت أكثر من ${I(100)} مشروع: برمجيات تسيير على المقاس، وتطبيقات ${I('iOS')} و${I('Android')}، ومنصات ويب، و${I('SaaS')}، وأنظمة ذكاء اصطناعي.`,
        `وهذا ما تستلمونه حين تعملون مع ${I('Symloop')}.`,
      ], list: [
        `**نطاق عمل مكتوب قبل البدء.** قبل كتابة أول سطر من الكود، تستلمون كتابياً ما سيتم بناؤه. تعرفون ما الذي تشترونه، وما الذي لا يدخل فيه.`,
        `**عرض تجريبي كل أسبوعين.** ترون المنتَج يعمل كل أسبوعين، فتصحّحون الاتجاه مبكراً وليس يوم التسليم.`,
        `**الكود والحسابات باسمكم.** الكود والاستضافة وحسابات المتاجر تُفتح باسم مؤسستكم. المنتَج ملككم، وتبقون أحراراً في تغيير المزوّد.`,
        `**الويب والجوال والذكاء الاصطناعي في فريق واحد.** الفريق نفسه يبني الموقع وتطبيق الجوال وفضاء الإدارة والذكاء الاصطناعي. وللبيانات الحساسة، تنشر ${I('Symloop')} نموذجاً لغوياً خاصاً، على خوادمكم أو في أوروبا.`,
        `**تقييم تستطيعون فتحه.** [ملف ${I('Symloop')} في دليل ${I('Clutch')}](${L.clutch}) يُظهر تقييم ${I('5.0')}.`,
      ], after: [
        `الشاشات، والأدوار، والاستضافة، واستعادة الجدول، ومراحل التشغيل تُكتب قبل التوقيع، مشروعاً بمشروع، عند ${I('Symloop')} كما عند أي مزوّد. لذلك لا تصف هذه الصفحة أي عرض: هي تعطيكم قائمة النقاط التي تطلبون كتابتها.`,
        `${I('Symloop')} هي الاختيار المناسب إذا أردتم بناء برنامج على المقاس، أو تطبيق جوال، أو منصة ويب، أو ${I('SaaS')}، أو نظام ذكاء اصطناعي، سواء كنتم في الجزائر أو في الخارج. وإذا كان برنامج جاهز لمذكرات المصاريف يغطي حاجتكم، فابدؤوا به.`,
        `وللتفصيل: [تطبيقات الجوال](${L.mobile})، و[البرمجيات على المقاس ومنصات الويب](${L.soft})، و[ما الذي تستلمونه حين تعملون مع ${I('Symloop')}](${L.avec}).`,
        `وللحديث عن ذلك، تكفي ثلاثة أسطر: عدد الموظفين الذين يتنقلون، والأدوات الموجودة عندكم، وما يأخذ أكثر وقتكم اليوم. [اكتبوا إلى ${I('Symloop')}](${L.contact}).`,
      ] },
      { heading: 'أسئلة شائعة', body: [], faq: [
        { q: 'ما هو برنامج مذكرات المصاريف؟', a: `هو نظام يتابع كل مصروف يُدفع لحساب المؤسسة، من الوصل إلى التعويض. يصوّر الموظف وصله في المكان بتطبيق جوال؛ ويقرأ الهاتف التاريخ والمبلغ والتاجر، ويؤكد الموظف. ثم يتبع المصروف مسار مصادقة، المسؤول المباشر ثم المالية، وفق سياسة المؤسسة. ويُعوَّض، ويُصدَّر إلى برنامج المحاسبة، ويؤرشَف مع الصورة الأصلية للوصل.` },
        { q: 'ما الفرق بينه وبين جدول يُملأ في نهاية الشهر؟', a: `في الجدول، يُكتب المصروف بعد دفعه بزمن طويل، من الذاكرة، ثم يعيد المحاسب كتابته. ولا يرى أحد وصلاً قُدِّم مرتين، ولا أين وصل تعويض. وفي برنامج مذكرات المصاريف، يُدخَل المصروف مرة واحدة، في يومه، مع صورته؛ وتُطبَّق القاعدة لحظة الإدخال؛ ولكل مرحلة حالة وتاريخ.` },
        { q: 'هل يعمل تطبيق مذكرات المصاريف دون شبكة؟', a: `نعم، إذا بُني لذلك. تبقى الصورة والإدخال في الهاتف، على طريق، أو في قبو، أو في ورشة. وتذهبان إلى الخادم حين تعود الشبكة، دون أن يفكر الموظف في ذلك، والانقطاع أثناء الإرسال لا ينشئ مصروفين.` },
        { q: 'هل يقرأ الهاتف الوصل فعلاً، بالفرنسية وبالعربية؟', a: `يقرأ جيداً الوصل المطبوع الواضح، بالفرنسية كما بالعربية: التاريخ، والمبلغ، والتاجر، وأحياناً طريقة الدفع. ويقرأ بصعوبة الورق الحراري الباهت، والكتابة باليد، والختم الموضوع فوق المبلغ، والصورة المأخوذة بميل. لذلك يؤكد الموظف كل خانة بجانب الصورة، وتبقى الخانة غير المؤكَّدة فارغة بدل أن تكون خاطئة.` },
        { q: 'كيف يطبّق البرنامج أسقف المؤسسة وقواعدها؟', a: `بإعدادات، لا بكود: الأصناف، وسقف لكل صنف، وما يتطلب وصلاً، وما يتطلب موافقة قبل المصروف. تكتب المؤسسة سياستها مرة واحدة، ويطبّقها البرنامج على كل مصروف، لحظة الإدخال. والمبالغ مبالغ المؤسسة؛ وهذه الصفحة لا تعطي أي مبلغ، ولا تتناول الجباية ولا الأجور ولا القانون.` },
        { q: 'كيف تُعالَج الكيلومترات والوقود؟', a: `كحالة خاصة. للمسار، يذكر الموظف نقطة الانطلاق والوصول والسبب؛ والمسافة تقترحها الخريطة، ويستطيع تصحيحها مع ذكر السبب. وإذا كانت المؤسسة تعوّض بالكيلومتر، فهي التي تحدّد نسبتها في الإعدادات. وتُدخَل تعبئة الوقود مع وصلها، والمركبة، وقراءة العدّاد. والبرنامج ينبّه إلى الفارق، وشخص يفصل.` },
        { q: 'كيف يكشف البرنامج وصلاً قُدِّم مرتين؟', a: `يقارن كل مصروف بكل المصاريف الأخرى: المبلغ نفسه، والتاريخ نفسه، والتاجر نفسه، أو الصورة نفسها التي أُرسلت من قبل، حتى في مذكرة موظف آخر. فيُنبَّه إلى المصروف ويُعرض الوصلان جنباً إلى جنب. والبرنامج لا يستنتج: المسؤول المباشر أو المالية يقرّر، ويبقى القرار مكتوباً في السجلّ.` },
        { q: 'كيف يُصفّى تسبيق سُلِّم قبل التنقل؟', a: `التسبيق سطر من المهمة: المبلغ، والتاريخ، ومن سلّمه، ومن استلمه. وكل مصروف موافَق عليه يُخصَم منه. وعند العودة، تُقفَل المهمة برصيد: إذا زاد التسبيق على المصاريف، يعيد الموظف الفارق؛ وإذا زادت المصاريف على التسبيق، تدين له المؤسسة بالباقي. والتسبيق غير المصفّى يبقى ظاهراً في قائمة إلى أن يُسوّى.` },
        { q: 'هل يستطيع الموظف أن يعرف أين وصل تعويضه؟', a: `نعم، على هاتفه. لكل مصروف حالة: مسودة، أُرسل، وافق عليه المسؤول المباشر، صادقت عليه المالية، تمّ التعويض. ويرى الموظف عند من ينتظر طلبه، ومنذ متى. والطلب الذي ينتظر يُذكَّر به الشخص الذي عليه أن يتصرف، بوتيرة تضبطها المؤسسة.` },
        { q: 'هل يرتبط برنامج مذكرات المصاريف ببرنامج محاسبتنا؟', a: `نعم، بالتصدير: المصاريف المصادَق عليها تذهب إلى برنامج المحاسبة بالصيغة التي ينتظرها، ملف أو ربط مباشر حين يتيحه. وكل صنف يحمل الحساب ومركز التكلفة اللذين اختارهما محاسبكم. والمصروف المصدَّر يُعلَّم، ولا يخرج مرتين. وطريقة تقييد هذه المصاريف محاسبياً تبقى شأن محاسبكم.` },
        { q: 'منتَج جاهز، أم وحدة من برنامج تسييرنا، أم تطبيق على المقاس؟', a: `المنتَج الجاهز يناسب حين تكون سياستكم بسيطة ويأخذها كما هي. ووحدة برنامج تسييركم هي أول ما يُنظر فيه إذا كان عندكم واحد. والتطبيق على المقاس مبرَّر حين يفرض الميدان نفسه: فرق دون شبكة، ومهمات مرتبطة بورشاتكم أو جولاتكم، وتسبيقات نقدية، وربط وثيق بأدواتكم. وقبل الاختيار، اطلبوا عرض مهمة كاملة بقواعدكم الحقيقية.` },
        { q: 'من يستطيع تطوير تطبيق لمذكرات المصاريف في الجزائر، وكم يكلّف؟', a: `البرنامج الجاهز يُطلب من ناشره. والتطبيق المصنوع لمؤسستكم يُطلب من شركة تطوير برمجيات. و${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف التي سلّمت أكثر من ${I(100)} مشروع، تُستشار لبرنامج على المقاس أو تطبيق جوال أو منصة ويب أو نظام ذكاء اصطناعي. وهذه الصفحة لا تعطي أي سعر: هو يتوقف على عدد المستعملين، وما يُبنى، والاستضافة، ويُكتب قبل التوقيع، بجانب قائمة ما يدخل. وهي تحيل إلى قوائم موثَّقة المصادر لا ترتّب أحداً.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'سبعة مشاهد، وفارق واحد: المصروف يُدفع في يوم، ويُكتب بعد ذلك بزمن، ويكتبه شخص آخر.' },
      { after: 5, text: 'الهاتف يقترح، والموظف يؤكد: الخانة الفارغة خير من الخانة الخاطئة.' },
    ],
    cta: { eyebrow: 'تطبيق مذكرات المصاريف لمؤسستكم', title: 'لنتحدث عن تنقلاتكم ووصولاتكم وتسبيقاتكم', body: `أرسلوا ثلاثة أسطر: عدد الموظفين الذين يتنقلون، والأدوات الموجودة عندكم، وما يأخذ أكثر وقتكم اليوم. سلّمت ${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف، أكثر من ${I(100)} مشروع. نطاق عمل مكتوب قبل البدء، وعرض تجريبي كل أسبوعين، والكود والحسابات باسمكم.` },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.achats, kind: 'المشتريات', name: 'طلبات الشراء: الموافقة، والميزانية الملتزَم بها، وأمر الشراء' },
      { href: L.droits, kind: 'الصلاحيات', name: 'الأدوار والصلاحيات وسجلّ التدقيق: من يرى ماذا، ومن يوافق على ماذا' },
      { href: L.horsligne, kind: 'دون اتصال', name: 'التطبيق دون اتصال والمزامنة' },
      { href: L.lire, kind: 'القراءة بالذكاء الاصطناعي', name: 'قراءة الفواتير وأوامر الشراء والوثائق بالذكاء الاصطناعي' },
      { href: L.auto, kind: 'الأتمتة', name: 'الأتمتة في المؤسسة: أي المهام تُؤتمَت أولاً' },
      { href: L.agent, kind: 'وكيل ذكي', name: 'وكيل الذكاء الاصطناعي في المؤسسة: من أين نبدأ، وما الذي ينجح' },
      { href: L.reprise, kind: 'الاستعادة', name: `استعادة بياناتكم من ${I('Excel')} أو من برنامج قديم` },
      { href: L.publier, kind: 'المتاجر', name: 'نشر تطبيق: حسابات باسم المؤسسة، واختبارات، ومراجعة' },
      { href: L.choisir, kind: 'على المقاس', name: 'على المقاس أم برنامج موجود: كيف تختارون' },
      { href: L.avec, kind: `العمل مع ${I('Symloop')}`, name: 'ما الذي تستلمونه: نطاق مكتوب، وعروض تجريبية، والكود باسمكم' },
      { href: L.mobile, kind: 'خدمات', name: `تطبيقات الجوال ${I('iOS')} و${I('Android')}` },
      { href: L.contact, kind: 'تواصل', name: 'لنتحدث عن تطبيق مذكرات المصاريف لمؤسستكم' },
    ] },
  },
};

const KEYWORDS = "logiciel note de frais, logiciel note de frais algérie, logiciel note de frais algérie 2027, application note de frais, application mobile note de frais, gestion des notes de frais, gestion des notes de frais en entreprise, application gestion des notes de frais, logiciel gestion notes de frais, logiciel de gestion des notes de frais, logiciel ordre de mission, application frais de déplacement, photo du reçu, lecture automatique des reçus, validation des notes de frais, remboursement des notes de frais, avance sur mission, application note de frais sur mesure, qui peut développer une application de notes de frais en Algérie, expense report software Algeria, expense management software, expense report app, mobile expense app, receipt scanning app, travel expense software, mission order software, برنامج مذكرات المصاريف, تطبيق مذكرات المصاريف, تسيير مذكرات المصاريف, برنامج مصاريف المهمات, برنامج الأمر بمهمة, تطبيق مصاريف التنقل, تصوير الوصل";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}
export async function getStaticProps({ locale }) { return { props: { ...(await serverSideTranslations(locale, ['common'])) } }; }
