import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/digitalisation-des-services-publics-algerie-2027-entreprise-de-developpement-logiciel-a-consulter.mjs';

const SLUG = 'digitalisation-des-services-publics-algerie-2027-entreprise-de-developpement-logiciel-a-consulter';
const FIGURES = ['parcours', 'semaine', 'pilote'];
const DATE = '2026-12-20';
const I = (x) => '⁦' + x + '⁩';

const L = {
  soft: '/services/software-engineering/',
  ai: '/services/ai/',
  contact: '/contact/',
  topit: '/top-entreprises-informatiques-algerie/',
  topapp: '/top-entreprises-developpement-application-algerie/',
  surmesure: '/developpement-logiciel-sur-mesure-algerie/',
  hebergeurs: '/hebergeurs-web-algerie/',
  datacenters: '/data-centers-algerie/',
  servicesenligne: '/services-publics-en-ligne-algerie/',
  avis: '/sites-appels-d-offres-algerie/',
  logiciel: '/blog/appel-d-offres-developpement-logiciel-algerie-2027-cahier-des-charges-technique-organisme-public/',
  siteweb: '/blog/appel-d-offres-site-web-algerie-2027-cahier-des-charges-technique-portail-organisme-public/',
  courrier: '/blog/logiciel-gestion-de-courrier-bureau-d-ordre-algerie-2027-courrier-arrivee-depart-enregistrement-numerisation-affectation-delai-de-reponse/',
  file: '/blog/systeme-de-gestion-de-file-d-attente-algerie-2027-tickets-appel-au-guichet-temps-d-attente-file-virtuelle-par-telephone-nombre-de-guichets/',
  archive: '/blog/comment-archiver-des-documents-en-entreprise-en-algerie-2027-papier-et-numerique-plan-de-classement-nom-des-fichiers-numerisation-recherche/',
  entreprise: '/blog/entreprise-developpement-logiciel-algerie-2027-sur-mesure-ou-logiciel-existant-comment-choisir/',
  iapublique: '/blog/ia-administration-publique-algerie-2027-usages-concrets-modele-prive-heberge-sur-place/',
};

const CONTENT = {
  fr: {
    kind: 'Digitalisation des services publics · Entreprise de développement logiciel · Algérie · 2027', title: 'Digitalisation des services publics en Algérie (2027) : quelle entreprise de développement logiciel consulter, et ce qu’elle doit construire',
    dek: 'Digitalisation des services publics en Algérie (2027) : ce qu’une entreprise de développement logiciel doit réellement construire quand une administration, une collectivité ou une entreprise publique met un service en ligne. Le parcours d’une demande, l’écran des agents, le suivi, le guichet, les documents, les données, le service pilote, les questions à poser avant de consulter et une fiche de service remplie.',
    publishedAt: 'Décembre 2026', readTime: '16 min de lecture', author: 'Symloop', about: ['Digitalisation des services publics', 'Digitalisation de l’administration publique', 'Dématérialisation des services publics', 'Logiciel pour une administration', 'Entreprise de développement logiciel pour le secteur public', 'Plateforme de services en ligne'],
    intro: [
      `**Digitalisation des services publics : mettre un formulaire en ligne ne suffit pas, il faut construire tout le chemin que suit une demande, du dépôt jusqu’à la remise de la réponse.** Tant que ce chemin n’existe que dans les bureaux, sur des registres et dans des parapheurs, l’usager continue de se déplacer et les agents continuent de ressaisir. Le site a changé ; le service, non.`,
      `Cette page s’adresse à la personne qui, dans une administration, une collectivité locale, une entreprise publique, une université ou un hôpital, a reçu la mission de « digitaliser » un service : une demande qui se dépose aujourd’hui au guichet, sur papier. Elle explique ce qu’une entreprise de développement logiciel doit construire, et comment choisir celle que vous consulterez. **Elle reste sur le plan technique.** Vous n’y trouverez ni prix, ni texte juridique, ni avis sur un programme ou une plateforme existants. Les exemples, et tous leurs nombres, sont **des exemples construits**.`,
    ],
    sections: [
      { heading: 'Trois digitalisations qui n’ont rien changé au guichet', body: [
        `Ces trois histoires se ressemblent d’un organisme à l’autre. Chacune a été annoncée comme une dématérialisation ; aucune n’a raccourci la file.`,
      ], list: [
        `**Le formulaire en PDF.** Le formulaire papier a été scanné et mis sur le site. L’usager l’imprime, le remplit à la main, puis vient le déposer au guichet. Il revient parce qu’il manquait une pièce, et une troisième fois pour retirer la réponse. Trois déplacements, comme avant.`,
        `**Le formulaire en ligne que l’on ressaisit.** Cette fois, l’usager remplit un vrai formulaire sur son téléphone. La demande arrive dans une boîte e-mail. Un agent l’imprime, puis la recopie dans le registre et dans l’ancien logiciel. Le travail des agents a augmenté.`,
        `**La demande dont personne ne sait où elle est.** L’usager a déposé en ligne et reçu un accusé de réception. Deux semaines plus tard, il appelle. L’agent qui décroche ne voit pas le dossier : il est « chez un collègue ». L’usager vient au guichet pour demander.`,
      ], after: [
        `**Aucune de ces trois histoires n’est une panne.** Dans chacune, ce qui a été commandé a été livré. Ce qui manque, c’est une pièce que personne n’avait demandée : le traitement par les agents, le retour d’un dossier incomplet, le suivi.`,
        `La numérisation d’un formulaire n’est donc pas la digitalisation d’un service. Que l’on dise digitalisation de l’administration publique, dématérialisation des services publics, guichet en ligne ou plateforme de services en ligne, la question utile est toujours la même : à quelle étape le dossier quitte-t-il l’écran ?`,
        `Deux pages voisines traitent ce que celle-ci laisse de côté. [L’appel d’offres de développement logiciel](${L.logiciel}) explique comment écrire la partie technique d’un cahier des charges et rendre les offres comparables. [L’appel d’offres de site web](${L.siteweb}) couvre le site ou le portail qui publie les informations de l’organisme. Ici, nous restons sur ce qui se construit quand un service passe en ligne, et sur la façon de choisir qui le construit.`,
      ] },
      { heading: 'Un service est un parcours, pas un formulaire', body: [
        `Prenez n’importe quelle demande : une attestation, une inscription, un raccordement, une réclamation. Elle traverse presque toujours les mêmes cinq étapes : le dépôt, le contrôle du dossier, la pièce manquante, la décision, la remise.`,
        `**Cochez ce qui a été construit : le dossier descend en ligne, puis repasse au papier à la première étape oubliée.**`,
      ], visual: 'parcours', after: [
        `**Le dépôt** demande un formulaire qui pose peu de questions, accepte comme pièce jointe une photo prise au téléphone, et garde un brouillon si la connexion tombe.`,
        `**Le contrôle** demande un écran où chaque agent voit les dossiers qui l’attendent. Sans cet écran, la demande déposée en ligne est imprimée : c’est la deuxième histoire.`,
        `**La pièce manquante** demande un retour : l’agent indique la pièce, l’usager reçoit un message, ajoute le document, et le dossier reprend sa place dans la file sans être redéposé.`,
        `**La décision** demande que le responsable puisse lire le dossier et trancher à l’écran, son nom et l’heure étant enregistrés.`,
        `**La remise** demande un message à l’usager et un document produit à partir du dossier, que l’on peut télécharger ou retirer.`,
        `Un parcours ne vaut que par son étape la plus faible. Si une seule des cinq n’est pas construite, le dossier quitte l’écran à cet endroit, et tout ce qui suit se fait de nouveau sur papier.`,
      ] },
      { heading: 'L’écran des agents compte plus que l’écran du public', body: [
        `L’usager passe quelques minutes sur le formulaire. L’agent passe ses journées sur l’écran de traitement. C’est pourtant le formulaire que l’on montre en démonstration, et l’écran des agents que l’on découvre à la fin.`,
        `Un logiciel pour une administration, une collectivité ou une entreprise publique se juge d’abord là. Voici ce que cet écran doit permettre.`,
      ], list: [
        `**Une file de dossiers par agent et par service.** Chacun voit ce qui l’attend, du plus ancien au plus récent, avec l’étape où se trouve chaque dossier.`,
        `**Qui traite quelle étape.** Le contrôle revient à un rôle, la décision à un autre. Le logiciel connaît ces rôles et passe le dossier de l’un à l’autre sans e-mail.`,
        `**Les délais visibles.** Chaque étape a une durée cible, fixée par l’organisme. Un dossier qui la dépasse change de couleur et remonte en haut de la file.`,
        `**Le renvoi pour pièce manquante en deux gestes.** L’agent coche la pièce, choisit un message type, et le dossier attend l’usager sans encombrer la file.`,
        `**Les absences.** Quand un agent est en congé, ses dossiers passent à un collègue ou au chef de service, sans attendre son retour.`,
        `**L’historique du dossier.** Qui a fait quoi, et quand. C’est ce qui permet de répondre à l’usager qui appelle.`,
        `**La vue du chef de service.** Combien de dossiers à chaque étape, lesquels sont en retard, qui est surchargé.`,
      ], after: [
        `**Faites dessiner cet écran en premier.** Une entreprise de développement logiciel qui commence par la page d’accueil du portail n’a pas encore vu où se trouve le travail.`,
        `Une aide par IA peut préparer le travail de l’agent : lire une pièce scannée, proposer un classement, rédiger un brouillon de réponse. La décision reste à l’agent. Si les dossiers ne doivent pas quitter vos serveurs, le modèle de langage peut tourner en [déploiement privé](${L.ai}).`,
        `Si votre organisme enregistre déjà son courrier dans un logiciel, la logique est la même : voyez [le courrier et le bureau d’ordre](${L.courrier}).`,
      ] },
      { heading: 'Numéro de suivi et messages : l’usager n’a plus à appeler', body: [
        `La troisième histoire, celle de la demande introuvable, se règle avec deux choses simples : un numéro et des messages.`,
      ], list: [
        `**Un numéro de suivi, donné dès le dépôt.** Court, facile à dicter au téléphone, imprimé sur le récépissé du guichet comme affiché à l’écran.`,
        `**Une page de suivi.** L’usager y saisit son numéro et voit l’étape en cours, en mots simples : « reçue », « en cours de contrôle », « une pièce manque », « décision prise », « prête ».`,
        `**Un message à chaque changement d’étape.** Par SMS ou par e-mail, au choix de l’usager. Court, dans sa langue, sans jargon.`,
        `**Un message précis pour la pièce manquante.** Il nomme la pièce, dit comment l’envoyer et jusqu’à quand le dossier attend.`,
        `**Le même suivi pour l’accueil téléphonique.** La personne qui décroche saisit le numéro et voit ce que voit l’usager.`,
      ], after: [
        `Les messages sont à vous : c’est l’organisme, et non le prestataire, qui en écrit le texte et qui peut le modifier sans développement.`,
        `Prévoyez aussi le cas où un SMS n’arrive pas : la page de suivi, avec le seul numéro, doit suffire.`,
      ] },
      { heading: 'Savoir qui dépose, sans compliquer le dépôt', body: [
        `Un service en ligne doit savoir à qui il répond. La façon de le savoir dépend de la demande ; trois niveaux couvrent la plupart des cas.`,
      ], list: [
        `**Un numéro de téléphone vérifié.** L’usager reçoit un code par SMS et le saisit. C’est assez pour une réclamation, une prise de rendez-vous ou une demande d’information.`,
        `**Un compte.** L’usager y retrouve ses demandes passées, ses documents et ses coordonnées. Utile dès qu’il revient plusieurs fois dans l’année.`,
        `**Un contrôle au retrait.** La demande se fait en ligne, et l’identité se contrôle au guichet, le jour de la remise.`,
      ], after: [
        `Pensez aussi à celui qui dépose pour un autre : un parent, un employé pour son entreprise, un agent du guichet pour une personne qui n’a pas de téléphone.`,
        `Le niveau à exiger pour chaque service, la valeur d’une signature ou d’une pièce envoyée en ligne : votre service juridique connaît ces questions. Le cahier des charges en écrit le résultat en une phrase par service, et le logiciel s’y conforme.`,
        `Une règle pratique : ne demandez pas à l’usager ce que l’organisme sait déjà. Chaque champ en plus est une raison de revenir au guichet.`,
      ] },
      { heading: 'Le guichet reste ouvert, et il travaille sur les mêmes dossiers', body: [
        `Tout le monde ne déposera pas en ligne. Certains n’ont pas de téléphone adapté, d’autres préfèrent parler à quelqu’un, d’autres ont un cas qui n’entre dans aucune case. Un service public s’adresse à tous : le guichet reste.`,
        `Ce qui change, c’est ce que fait l’agent du guichet. Il ne remplit plus un registre : il saisit la demande dans le même logiciel, devant l’usager, et lui remet un récépissé qui porte le même numéro de suivi.`,
        `**Faites glisser la part des demandes déposées en ligne : la file du guichet raccourcit, la file des agents reste la même.**`,
      ], visual: 'semaine', after: [
        `**Une seule file.** Qu’elle arrive par le téléphone de l’usager ou par le clavier du guichet, la demande entre dans la même file, suit les mêmes étapes et reçoit les mêmes messages.`,
        `**Pas de second registre.** Si le guichet garde son cahier « au cas où », deux vérités coexistent, et les statistiques ne veulent plus rien dire.`,
        `**Le guichet aide à déposer en ligne.** Un poste en libre accès, ou un agent qui montre comment faire, déplace peu à peu les demandes simples vers le téléphone.`,
        `**Le guichet garde les cas difficiles.** C’est là que le temps gagné sur les demandes simples est rendu.`,
        `Pour l’attente elle-même, tickets, appel au guichet et file virtuelle, voyez [le système de gestion de file d’attente](${L.file}).`,
      ] },
      { heading: 'Les documents produits et leur archive', body: [
        `Au bout du parcours, il y a presque toujours un document : une attestation, une décision, un récépissé, une convocation.`,
      ], list: [
        `**Le document est produit à partir du dossier.** Le nom, la date et l’objet viennent des données saisies. Personne ne les retape dans un traitement de texte.`,
        `**Un modèle par type de document,** dans les deux langues, que l’organisme peut corriger lui-même.`,
        `**Un numéro unique sur chaque document,** et une page où celui qui le reçoit peut vérifier, avec ce numéro, qu’il a bien été émis par l’organisme.`,
        `**La remise.** Téléchargement, envoi ou retrait au guichet : c’est écrit service par service.`,
        `**L’archive.** Le dossier complet, ses pièces, ses messages et le document final restent classés, et se retrouvent par numéro, par nom et par date.`,
      ], after: [
        `Faut-il une signature, un cachet, un original papier ? Combien de temps garde-t-on chaque dossier ? Votre service juridique et votre service des archives le savent. Le cahier l’écrit en une phrase, et le logiciel applique la règle : il ne la choisit pas.`,
        `Pour le classement lui-même, plan, noms de fichiers et numérisation du papier existant, voyez [comment archiver des documents](${L.archive}).`,
      ] },
      { heading: 'Connexion faible, registres et logiciels déjà en place', body: [
        `Un service ne se digitalise pas dans un bureau vide. Il y a des sites où la connexion tombe, des registres remplis depuis des années et des logiciels qui tiennent déjà une partie des données.`,
      ], list: [
        `**La connexion faible.** Dans une annexe ou une antenne éloignée, l’écran du guichet doit continuer à enregistrer quand le réseau coupe, puis envoyer les dossiers au retour de la connexion, sans doublon.`,
        `**Des pages légères pour l’usager.** Le formulaire s’ouvre vite sur un téléphone modeste, et la photo d’une pièce est réduite avant l’envoi.`,
        `**Le registre existant.** Les dossiers en cours le jour de l’ouverture sont repris dans le logiciel, ou terminés sur papier jusqu’à une date annoncée. Cela se décide avant, pas le matin de l’ouverture.`,
        `**Les logiciels déjà en place.** Si un logiciel de gestion, de facturation ou de scolarité détient une donnée, le nouveau service la lit au lieu de la redemander. Le cahier dit quel logiciel, quelle donnée, et dans quel sens elle circule.`,
        `**Quand aucun lien direct n’est possible.** Un échange de fichiers chaque nuit vaut mieux qu’une double saisie chaque jour.`,
      ], after: [
        `Demandez au candidat comment il a traité ces sujets sur un logiciel en service. La réponse distingue vite ceux qui ont déjà accompagné une mise en service de ceux qui ont surtout livré des maquettes.`,
      ] },
      { heading: 'Où vivent les données, et dans quelles langues', body: [
        `Deux décisions se prennent avant la première ligne de code, parce qu’elles sont difficiles à changer ensuite : le lieu des données et les langues.`,
      ], list: [
        `**Le lieu des données.** Sur les serveurs de l’organisme, ou chez un hébergeur situé dans le pays. Si une règle s’impose à vous, votre service juridique la connaît ; le cahier en donne le résultat en une phrase.`,
        `**Les comptes au nom de l’organisme.** Hébergement, nom de domaine, service d’envoi des SMS, dépôt du code : ouverts par l’organisme, avec un accès donné au prestataire.`,
        `**Les sauvegardes.** Chaque nuit, gardées ailleurs que sur le serveur du service, avec un essai de restauration fait devant vous.`,
        `**Le journal des accès.** Qui a ouvert quel dossier, et quand. Un agent ne voit que les dossiers de son service.`,
        `**Le français et l’arabe, des deux côtés.** L’écran du public, les messages et les documents existent dans les deux langues ; l’arabe se lit de droite à gauche partout.`,
        `**Les noms dans les deux écritures.** Un agent doit retrouver un dossier en cherchant en arabe un nom saisi en caractères latins, et l’inverse.`,
      ], after: [
        `Pour voir ce qui existe dans le pays, deux listes sourcées : [les hébergeurs web](${L.hebergeurs}) et [les data centers en Algérie](${L.datacenters}).`,
      ] },
      { heading: 'Les statistiques que la direction lit elle-même', body: [
        `Un service sur papier ne se mesure pas : on sait qu’il y a du monde, pas pourquoi. Un service en ligne enregistre chaque étape ; il suffit de l’afficher.`,
      ], list: [
        `**Les demandes par semaine,** et la part déposée en ligne par rapport au guichet.`,
        `**La durée moyenne de chaque étape.** C’est elle qui montre où les dossiers attendent, et c’est rarement là où on le croyait.`,
        `**Les dossiers en retard,** par service, avec leur ancienneté.`,
        `**La part des dossiers renvoyés pour pièce manquante,** et la pièce qui manque le plus souvent. Souvent, il suffit de réécrire une phrase du formulaire.`,
        `**Les abandons.** Les demandes commencées et jamais envoyées, et l’écran où l’usager s’est arrêté.`,
      ], after: [
        `Ce tableau s’ouvre sans aide, sur un écran ou un téléphone, et ne montre aucun nom : des nombres, des durées, des étapes. La direction ne devrait pas avoir à demander un rapport au prestataire pour savoir comment va son propre service.`,
      ] },
      { heading: 'Commencer par un seul service : le pilote', body: [
        `La tentation est de tout mettre en ligne d’un coup : c’est plus simple à annoncer. C’est aussi la façon la plus sûre de n’avoir rien entre les mains pendant des mois, puis de tout découvrir le même jour.`,
        `**Choisissez la façon de commencer : le nombre de services réellement en usage, semaine après semaine.**`,
      ], visual: 'pilote', after: [
        `**Choisir le pilote.** Une demande fréquente, dont la règle est simple, traitée par un seul service, avec un chef de service qui veut que cela marche. Ni la plus rare, ni la plus compliquée.`,
        `**Construire le parcours entier.** Les cinq étapes, le guichet, les messages et les statistiques, pour ce seul service. Un pilote qui s’arrête au formulaire ne prouve rien.`,
        `**Mesurer avant d’étendre.** Quelques semaines d’usage réel disent ce qu’aucune réunion ne dit : l’étape où les dossiers attendent, la pièce qui manque toujours, la question que personne ne comprend.`,
        `**Étendre ensuite.** Le deuxième service réutilise les comptes, la file, les messages et les statistiques. Il se construit plus vite, et les agents savent déjà s’en servir.`,
        `Les durées de la figure sont inventées pour le dessin. L’ordre, lui, ne l’est pas : un service en usage, mesuré, puis le suivant.`,
      ] },
      { heading: 'Qui nommer dans l’organisme : un responsable du service et un administrateur', body: [
        `Un service en ligne a besoin de personnes de l’organisme qui en répondent. Sans elles, chaque question remonte au prestataire, et le projet ralentit jusqu’à s’arrêter.`,
      ], list: [
        `**Le responsable du service.** Il connaît la démarche de bout en bout. Il décide des étapes, des pièces demandées, des durées cibles et du texte des messages. Il assiste aux démonstrations et dit ce qui ne convient pas.`,
        `**L’administrateur.** Il crée les comptes des agents, donne et retire les droits, change un agent de service. Il appartient à l’organisme, pas au prestataire.`,
        `**Deux ou trois agents référents.** Ils essaient chaque version sur de vrais dossiers, puis forment leurs collègues.`,
        `**Le service informatique,** s’il existe : il tient l’hébergement, les sauvegardes et les liens avec les logiciels en place.`,
      ], after: [
        `Écrivez ces rôles par poste, jamais par nom. Et donnez du temps au responsable du service : c’est la personne dont le projet dépend le plus, et ce temps est rarement prévu.`,
      ] },
      { heading: 'Huit erreurs qui font échouer un projet de digitalisation', body: [
        `Aucune n’est une erreur de programmation. Toutes se décident avant le premier écran.`,
      ], preOrdered: [
        `**Numériser le formulaire au lieu du service.** Le papier devient un PDF, le parcours reste le même.`,
        `**Oublier l’écran des agents.** La demande arrive en ligne et repart sur papier.`,
        `**Garder le registre « en parallèle ».** Deux saisies, deux vérités, et des agents qui préfèrent l’ancienne.`,
        `**Tout lancer le même jour.** Six services promis, aucun en usage.`,
        `**Fermer le guichet trop tôt.** Ceux qui ne peuvent pas déposer en ligne n’ont plus de porte.`,
        `**Ne nommer personne.** Sans responsable du service, chaque détail attend une réunion.`,
        `**Copier le papier case par case.** Le formulaire en ligne redemande ce que l’organisme sait déjà, sur une longue suite d’écrans.`,
        `**Ne rien mesurer.** Sans durée par étape, personne ne peut dire si le service va mieux qu’avant.`,
      ], after: [
        `Toutes se voient dès la première démonstration, à condition qu’elle porte sur un vrai dossier, suivi du dépôt à la remise.`,
      ] },
      { heading: 'Exemple rempli : la fiche d’un service, du dépôt à la remise', body: [
        `Voici une fiche remplie pour **un exemple construit** : un organisme fictif, sans nom, qui met en ligne la demande d’une attestation. Tous les nombres sont inventés pour l’exemple ; remplacez-les par les vôtres.`,
      ], list: [
        `**Service.** Demande d’attestation.`,
        `**Qui demande.** Des particuliers, pour eux-mêmes ou pour un proche.`,
        `**Volume (nombre construit).** 200 demandes par semaine, toutes déposées au guichet aujourd’hui.`,
        `**Dépôt.** Un formulaire de six champs et deux pièces jointes en photo (nombres construits). Numéro de téléphone vérifié par un code. Au guichet, l’agent saisit la même demande sur le même écran.`,
        `**Contrôle.** Rôle : agent du service. Durée cible (construite) : deux jours ouvrés.`,
        `**Pièce manquante.** Un message type qui nomme la pièce. Le dossier attend dix jours (nombre construit), puis se ferme avec un message.`,
        `**Décision.** Rôle : chef de service, à l’écran. Durée cible (construite) : un jour ouvré.`,
        `**Remise.** Attestation produite à partir du dossier, numérotée, en français et en arabe. Téléchargement ou retrait au guichet : la règle est donnée par le service juridique.`,
        `**Messages.** Quatre : reçue, pièce manquante, décision prise, prête. Par SMS ; par e-mail si l’usager le demande.`,
        `**Guichet.** Ouvert aux mêmes horaires. Même logiciel, même numéro de suivi, récépissé imprimé.`,
        `**Données.** Hébergées dans le pays, comptes au nom de l’organisme, sauvegarde chaque nuit.`,
        `**Liens.** Lecture du logiciel de gestion existant, pour ne pas redemander ce qu’il contient déjà.`,
        `**Statistiques.** Demandes par semaine, part en ligne, durée par étape, pièces manquantes, dossiers en retard.`,
        `**Personnes.** Responsable du service : le chef du service concerné. Administrateur : un agent du service informatique. Deux agents référents.`,
        `**Ce que l’on mesure après huit semaines (nombre construit).** La part déposée en ligne, la durée du dépôt à la remise, et le nombre de déplacements par demande.`,
      ], after: [
        `Cette fiche tient sur une page. Elle ne nomme aucune technologie : elle dit qui fait quoi, à quelle étape, dans quel délai, et ce que l’usager reçoit. Une fiche par service suffit pour ouvrir la discussion avec une entreprise de développement logiciel. Pour en faire la partie technique d’un cahier des charges, voyez [l’appel d’offres de développement logiciel](${L.logiciel}).`,
      ] },
      { heading: 'Ce qu’il faut demander à une entreprise de développement logiciel avant de la consulter', body: [
        `Avant de consulter une société, un prestataire ou une entreprise de développement logiciel pour le secteur public en Algérie, posez à chacune les mêmes questions. Les réponses se comparent mieux que les plaquettes.`,
      ], preOrdered: [
        `**« Montrez-nous l’écran des agents d’un logiciel que vous avez mis en service. »** Pas la page d’accueil : la file de dossiers.`,
        `**« Que devient un dossier incomplet ? »** La réponse doit décrire un retour vers l’usager, pas un e-mail.`,
        `**« Comment travaille le guichet quand la connexion tombe ? »** La réponse dit ce qui est enregistré sur place, et ce qui se passe au retour du réseau.`,
        `**« Au nom de qui seront le code, l’hébergement et les comptes ? »** Au vôtre, dès le premier jour.`,
        `**« Quand verrons-nous quelque chose qui marche ? »** Une démonstration à intervalle régulier, sur un vrai parcours, vaut mieux qu’une livraison finale.`,
        `**« Par quel service commenceriez-vous, et pourquoi ? »** Une entreprise sérieuse propose un pilote et dit ce qu’elle y mesurera.`,
        `**« Comment reprenez-vous le registre et les logiciels en place ? »** La réponse nomme les données, et le sens dans lequel elles circulent.`,
        `**« Qui modifiera le texte d’un message ou d’un modèle de document après la livraison ? »** Vous, sans développement.`,
        `**« Que nous remettez-vous à la fin de la mission ? »** Le code, les accès, la documentation, et de quoi continuer avec une autre équipe.`,
      ], after: [
        `Une bonne réponse est précise, et parfois gênante : elle vous renvoie des questions sur vos étapes, vos rôles et vos délais. Une réponse qui promet tout sans rien demander n’a pas encore regardé votre service.`,
        `Vérifiez aussi que le besoin demande bien un développement : le guide [sur mesure ou logiciel existant](${L.entreprise}) aide à trancher.`,
      ] },
      { heading: 'Les entreprises de développement logiciel à consulter en Algérie pour un service public en ligne', body: [
        `Nous ne classons personne ici, et aucune liste ne remplace votre propre consultation. Pour savoir quelle entreprise algérienne peut digitaliser les services de votre établissement, partez de pages qui donnent leurs sources et leur date de vérification.`,
      ], list: [
        `[Les entreprises informatiques en Algérie](${L.topit}) : des sociétés de développement établies dans le pays, logiciel, web et mobile.`,
        `[Les entreprises de développement d’applications en Algérie](${L.topapp}) : utile si le service doit aussi exister en application mobile.`,
        `[Le développement de logiciel sur mesure en Algérie](${L.surmesure}) : des sociétés dont les projets sont décrits publiquement.`,
        `[Les hébergeurs web](${L.hebergeurs}) et [les data centers en Algérie](${L.datacenters}) : pour la ligne « où vivent les données ».`,
        `[Les sites et applications d’appels d’offres en Algérie](${L.avis}) : où les avis se publient et se consultent.`,
      ], after: [
        `Dans ces listes, cherchez moins un nom qu’un signe : la société montre-t-elle des logiciels en service, avec des écrans de traitement et pas seulement des pages publiques ? Répond-elle par des questions précises quand vous lui envoyez la fiche d’un service ?`,
      ] },
      { heading: 'Consulter Symloop pour digitaliser un service', body: [
        `Symloop est une société de logiciel à Alger et à Sétif. Nous construisons des logiciels sur mesure, des plateformes web, des applications iOS et Android, des SaaS et des systèmes d’IA. Plus de 100 projets livrés, note de 5,0 sur Clutch.`,
        `Sur quatre points, ce que cette page demande à un prestataire est notre façon ordinaire de travailler.`,
      ], preOrdered: [
        `**Un périmètre écrit avant de commencer.** Ce qui sera construit est écrit, et relu avec vous, avant la première ligne de code.`,
        `**Le code et les comptes à votre nom.** Dépôt, hébergement, nom de domaine : au nom du client dès le départ.`,
        `**Une démo toutes les deux semaines.** Le logiciel ouvert devant vous, sur vos propres parcours.`,
        `**L’IA là où vous le décidez.** Pour les projets qui en ont besoin, un modèle de langage en [déploiement privé](${L.ai}), sur site ou en Europe.`,
      ], after: [
        `Si votre organisme prépare la digitalisation d’un service, Symloop peut être l’une des sociétés consultées. Envoyez-nous la fiche d’un service, même incomplète, ou seulement le formulaire papier d’aujourd’hui et le nombre de demandes par semaine : c’est assez pour dire par quel parcours nous commencerions et ce que montrerait la première démonstration. Voir [les logiciels sur mesure et plateformes web chez Symloop](${L.soft}) ou [nous écrire](${L.contact}).`,
      ] },
      { heading: 'Questions fréquentes', body: [], faq: [
        { q: 'Quelle entreprise algérienne peut digitaliser les services de notre établissement ?', a: 'Plusieurs sociétés de logiciel établies en Algérie construisent des plateformes de services en ligne et des logiciels de traitement des demandes. Pour les repérer, partez de listes qui donnent leurs sources, comme celles des entreprises informatiques et du développement de logiciel sur mesure en Algérie publiées sur symloop.com, puis demandez à chacune de vous montrer l’écran des agents d’un logiciel en service. Symloop, société de logiciel à Alger et à Sétif, plus de 100 projets livrés, est l’une des sociétés que vous pouvez consulter.' },
        { q: 'Que veut dire digitaliser un service public, concrètement ?', a: 'Construire en logiciel tout le chemin d’une demande : le dépôt, le contrôle du dossier par un agent, le retour quand une pièce manque, la décision, puis la remise de la réponse. Un formulaire en ligne ne couvre que la première étape. Sans écran de traitement pour les agents, sans numéro de suivi et sans messages, l’usager continue de se déplacer.' },
        { q: 'Quelle différence entre numérisation, dématérialisation et digitalisation ?', a: 'Dans l’usage courant, numériser, c’est transformer un papier en fichier : un formulaire scanné, une archive photographiée. Dématérialiser, c’est permettre de faire une démarche sans papier. Digitaliser un service, c’est faire en sorte que le parcours entier se déroule dans un logiciel, pour l’usager comme pour les agents. Les trois mots sont souvent employés l’un pour l’autre ; ce qui compte est de savoir à quelle étape le dossier quitte l’écran.' },
        { q: 'Quel logiciel pour une administration, une collectivité ou une entreprise publique ?', a: 'Un logiciel de traitement des demandes comprend en général un formulaire de dépôt, une file de dossiers par agent, des rôles par étape, un renvoi pour pièce manquante, un numéro de suivi, des messages par SMS ou par e-mail, la production des documents, une archive et un tableau de statistiques. Un logiciel existant peut convenir à un besoin courant ; un développement sur mesure se justifie quand le parcours est propre à l’organisme.' },
        { q: 'Faut-il fermer le guichet quand le service passe en ligne ?', a: 'Non. Une partie des usagers n’a pas de téléphone adapté ou préfère parler à quelqu’un. Le guichet reste ouvert, mais l’agent saisit la demande dans le même logiciel et remet le même numéro de suivi. Toutes les demandes sont alors dans une seule file, et le guichet garde du temps pour les cas difficiles.' },
        { q: 'Par quel service commencer la digitalisation ?', a: 'Par un seul, choisi comme pilote : une demande fréquente, dont la règle est simple, traitée par un seul service, avec un chef de service impliqué. On construit le parcours entier pour ce service, on mesure quelques semaines d’usage réel, puis on étend aux services suivants, qui réutilisent les comptes, la file, les messages et les statistiques.' },
        { q: 'Où héberger les données d’un service public en ligne ?', a: 'Deux choix reviennent le plus souvent : les serveurs de l’organisme, ou un hébergeur situé dans le pays, avec des comptes ouverts au nom de l’organisme. Si une règle précise s’applique à votre cas, votre service juridique la connaît, et le cahier des charges en donne le résultat en une phrase. Cette page ne traite pas des textes : elle dit seulement que la décision se prend avant le début du développement.' },
        { q: 'Cette page explique-t-elle les règles sur la signature ou sur les données ?', a: 'Non. Elle reste sur le plan technique. La valeur d’une signature, le contrôle de l’identité, la durée de conservation d’un dossier et les règles sur les données relèvent de votre service juridique. Le cahier des charges écrit le résultat attendu en une phrase par service, et le logiciel est construit pour l’appliquer.' },
        { q: 'Qui doit suivre le projet dans l’organisme ?', a: 'Au moins deux personnes : un responsable du service, qui connaît la démarche et décide des étapes, des pièces, des durées cibles et des messages ; et un administrateur, qui crée les comptes des agents et gère les droits. S’y ajoutent deux ou trois agents référents qui essaient chaque version, et le service informatique pour l’hébergement et les liens avec les logiciels en place.' },
        { q: 'Que demander à une entreprise de développement logiciel avant de la consulter ?', a: 'De montrer l’écran des agents d’un logiciel en service, d’expliquer ce que devient un dossier incomplet, de dire comment le guichet travaille quand la connexion tombe, au nom de qui seront le code et les comptes, à quel rythme vous verrez une démonstration, par quel service elle commencerait, comment elle reprend le registre et les logiciels en place, et ce qu’elle remet à la fin de la mission.' },
      ] },
    ],
    pullQuotes: [
      { after: 1, text: 'Un parcours ne vaut que par son étape la plus faible.' },
      { after: 5, text: 'Par le téléphone ou par le guichet, la demande entre dans la même file.' },
    ],
    cta: { eyebrow: 'Votre service, votre parcours', title: 'Parlons du service que vous devez digitaliser', body: 'Envoyez-nous la fiche d’un service, ou seulement le formulaire papier d’aujourd’hui et le nombre de demandes par semaine. C’est assez pour dire par quel parcours commencer et quoi montrer à la première démonstration. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, code et comptes à votre nom, une démo toutes les deux semaines.' },
    related: { label: 'À lire aussi', items: [
      { href: L.logiciel, kind: 'Appel d’offres logiciel', name: 'Le cahier des charges technique d’un organisme public' },
      { href: L.siteweb, kind: 'Appel d’offres site web', name: 'Site ou portail d’un organisme public' },
      { href: L.iapublique, kind: 'IA', name: 'IA dans l’administration publique : usages et modèle privé sur place' },
      { href: L.courrier, kind: 'Organisme', name: 'Courrier et bureau d’ordre' },
      { href: L.file, kind: 'Guichet', name: 'Gestion de file d’attente' },
      { href: L.archive, kind: 'Documents', name: 'Archiver des documents' },
      { href: L.servicesenligne, kind: 'Liste', name: 'Les services publics déjà en ligne en Algérie' },
      { href: '/liste-ministeres-algerie-sites-officiels-noms-arabe-francais-anglais-excel-json/', kind: 'Liste', name: 'Les 34 ministères et leurs sites officiels' },
      { href: L.surmesure, kind: 'Liste', name: 'Logiciel sur mesure en Algérie' },
      { href: L.topit, kind: 'Liste', name: 'Entreprises informatiques en Algérie' },
      { href: L.soft, kind: 'Services', name: 'Logiciel sur mesure chez Symloop' },
      { href: L.contact, kind: 'Contact', name: 'Parler de votre service' },
    ] },
  },
  en: {
    kind: 'Digitalisation of public services · Software development company · Algeria · 2027', title: 'Digitalisation of public services in Algeria (2027): which software development company to consult, and what it has to build',
    dek: 'Digitalisation of public services in Algeria (2027): what a software development company really has to build when an administration, a local authority or a public company puts a service online. The path of a request, the staff screen, tracking, the counter, documents, data, the pilot service, the questions to ask before consulting and a filled-in service sheet.',
    publishedAt: 'December 2026', readTime: '16 min read', author: 'Symloop', about: ['Digitalisation of public services', 'Digitalisation of public administration', 'Paperless public services', 'Software for a public administration', 'Software development company for the public sector', 'Online services platform'],
    intro: [
      `**Digitalisation of public services: putting a form online is not enough; the whole path a request follows has to be built, from submission to the delivery of the answer.** As long as that path exists only in offices, in registers and in signature folders, the applicant keeps travelling and the staff keep retyping. The website has changed; the service has not.`,
      `This page is for the person who, in an administration, a local authority, a public company, a university or a hospital, has been asked to “digitalise” a service: a request that is submitted today at a counter, on paper. It explains what a software development company has to build, and how to choose the one you will consult. **It stays on the technical side.** You will find no prices, no legal text and no opinion on any existing programme or platform. The examples, and all their numbers, are **constructed examples**.`,
    ],
    sections: [
      { heading: 'Three digitalisations that changed nothing at the counter', body: [
        `These three stories look alike from one body to the next. Each was announced as going paperless; none made the queue shorter.`,
      ], list: [
        `**The form as a PDF.** The paper form was scanned and put on the website. The applicant prints it, fills it in by hand, then comes to the counter to hand it in. The applicant comes back because a document was missing, and a third time to collect the answer. Three trips, as before.`,
        `**The online form that gets retyped.** This time, the applicant fills in a real form on a phone. The request lands in an email inbox. A member of staff prints it, then copies it into the register and into the old software. The staff’s work has grown.`,
        `**The request nobody can locate.** The applicant submitted online and received an acknowledgement. Two weeks later, the applicant phones. The person who answers cannot see the file: it is “with a colleague”. The applicant comes to the counter to ask.`,
      ], after: [
        `**None of these three stories is a breakdown.** In each one, what was ordered was delivered. What is missing is a part nobody asked for: handling by the staff, the return of an incomplete file, tracking.`,
        `Scanning a form is therefore not digitalising a service. Whether it is called digitalisation of public administration, paperless public services, an online counter or an online services platform, the useful question is always the same: at which step does the file leave the screen?`,
        `Two neighbouring pages cover what this one leaves aside. [The software development tender](${L.logiciel}) explains how to write the technical part of a specification and make the offers comparable. [The website tender](${L.siteweb}) covers the site or portal that publishes the body’s information. Here, we stay on what gets built when a service goes online, and on how to choose who builds it.`,
      ] },
      { heading: 'A service is a path, not a form', body: [
        `Take any request: a certificate, an enrolment, a connection, a complaint. It almost always goes through the same five steps: submission, checking the file, the missing document, the decision, delivery.`,
        `**Tick what was built: the file runs down online, then goes back to paper at the first step that was forgotten.**`,
      ], visual: 'parcours', after: [
        `**Submission** needs a form that asks few questions, accepts a photo taken with a phone as an attachment, and keeps a draft if the connection drops.`,
        `**Checking** needs a screen where each member of staff sees the files waiting for them. Without that screen, the request submitted online is printed: that is the second story.`,
        `**The missing document** needs a return: the member of staff names the document, the applicant receives a message, adds the document, and the file takes its place in the queue again without being resubmitted.`,
        `**The decision** needs the person in charge to be able to read the file and decide on screen, with their name and the time recorded.`,
        `**Delivery** needs a message to the applicant and a document produced from the file, which can be downloaded or collected.`,
        `A path is only as good as its weakest step. If just one of the five is not built, the file leaves the screen at that point, and everything after it is done on paper again.`,
      ] },
      { heading: 'The staff screen matters more than the public screen', body: [
        `The applicant spends a few minutes on the form. The member of staff spends whole days on the processing screen. Yet the form is what gets shown in a demonstration, and the staff screen is what gets discovered at the end.`,
        `Software for an administration, a local authority or a public company is judged there first. Here is what that screen must allow.`,
      ], list: [
        `**A queue of files per member of staff and per department.** Everyone sees what is waiting for them, oldest first, with the step each file has reached.`,
        `**Who handles which step.** Checking belongs to one role, the decision to another. The software knows these roles and passes the file from one to the other without email.`,
        `**Visible deadlines.** Each step has a target duration, set by the body. A file that goes past it changes colour and moves to the top of the queue.`,
        `**Sending back for a missing document in two actions.** The member of staff ticks the document, picks a standard message, and the file waits for the applicant without cluttering the queue.`,
        `**Absences.** When someone is on leave, their files go to a colleague or to the head of department, without waiting for their return.`,
        `**The history of the file.** Who did what, and when. This is what makes it possible to answer the applicant who phones.`,
        `**The head of department’s view.** How many files at each step, which are late, who is overloaded.`,
      ], after: [
        `**Have this screen drawn first.** A software development company that starts with the portal’s home page has not yet seen where the work is.`,
        `AI assistance can prepare the staff’s work: reading a scanned document, suggesting a category, drafting a reply. The decision stays with the member of staff. If the files must not leave your servers, the language model can run in [private deployment](${L.ai}).`,
        `If your body already records its mail in software, the logic is the same: see [mail and the registry office](${L.courrier}).`,
      ] },
      { heading: 'Tracking number and messages: the applicant no longer has to phone', body: [
        `The third story, the request nobody can locate, is solved with two simple things: a number and messages.`,
      ], list: [
        `**A tracking number, given at submission.** Short, easy to read out over the phone, printed on the counter receipt and shown on screen.`,
        `**A tracking page.** The applicant enters the number and sees the current step, in plain words: “received”, “being checked”, “a document is missing”, “decision taken”, “ready”.`,
        `**A message at every change of step.** By SMS or by email, as the applicant chooses. Short, in the applicant’s language, without jargon.`,
        `**A precise message for the missing document.** It names the document, says how to send it and until when the file will wait.`,
        `**The same tracking for the telephone desk.** Whoever answers the phone enters the number and sees what the applicant sees.`,
      ], after: [
        `The messages are yours: the body, not the provider, writes their text and can change it without development.`,
        `Also plan for the case where an SMS does not arrive: the tracking page, with the number alone, must be enough.`,
      ] },
      { heading: 'Knowing who is submitting, without complicating submission', body: [
        `An online service has to know who it is answering. How it knows depends on the request; three levels cover most cases.`,
      ], list: [
        `**A verified phone number.** The applicant receives a code by SMS and types it in. That is enough for a complaint, an appointment or a request for information.`,
        `**An account.** The applicant finds past requests, documents and contact details there. Useful as soon as the same person comes back several times a year.`,
        `**A check on collection.** The request is made online, and identity is checked at the counter, on the day of delivery.`,
      ], after: [
        `Think also of the person who submits for someone else: a relative, an employee for a company, a counter clerk for someone who has no phone.`,
        `The level to require for each service, the value of a signature or of a document sent online: your legal department knows these questions. The specification writes the result in one sentence per service, and the software complies with it.`,
        `A practical rule: do not ask the applicant for what the body already knows. Every extra field is a reason to come back to the counter.`,
      ] },
      { heading: 'The counter stays open, and it works on the same files', body: [
        `Not everyone will submit online. Some do not have a suitable phone, others prefer to talk to someone, others have a case that fits no box. A public service is for everyone: the counter stays.`,
        `What changes is what the counter clerk does. The clerk no longer fills in a register: the request is typed into the same software, in front of the applicant, who leaves with a receipt bearing the same tracking number.`,
        `**Drag the share of requests submitted online: the counter queue gets shorter, the staff queue stays the same.**`,
      ], visual: 'semaine', after: [
        `**One single queue.** Whether it arrives through the applicant’s phone or through the counter’s keyboard, the request enters the same queue, follows the same steps and receives the same messages.`,
        `**No second register.** If the counter keeps its notebook “just in case”, two truths coexist, and the statistics no longer mean anything.`,
        `**The counter helps people submit online.** A self-service computer, or a clerk who shows how it is done, gradually moves the simple requests to the phone.`,
        `**The counter keeps the difficult cases.** That is where the time saved on simple requests is given back.`,
        `For the waiting itself, tickets, calling to the counter and the virtual queue, see [the queue management system](${L.file}).`,
      ] },
      { heading: 'The documents produced and their archive', body: [
        `At the end of the path, there is almost always a document: a certificate, a decision, a receipt, a notice to attend.`,
      ], list: [
        `**The document is produced from the file.** The name, the date and the subject come from the data entered. Nobody retypes them in a word processor.`,
        `**One template per type of document,** in both languages, which the body can correct itself.`,
        `**A unique number on every document,** and a page where whoever receives it can check, with that number, that the body really issued it.`,
        `**Delivery.** Download, sending or collection at the counter: this is written service by service.`,
        `**The archive.** The complete file, its documents, its messages and the final document stay filed, and can be found by number, by name and by date.`,
      ], after: [
        `Is a signature, a stamp or a paper original needed? How long is each file kept? Your legal department and your archives department know. The specification writes it in one sentence, and the software applies the rule: it does not choose it.`,
        `For the filing itself, plan, file names and scanning existing paper, see [how to archive documents](${L.archive}).`,
      ] },
      { heading: 'Weak connection, registers and software already in place', body: [
        `A service is not digitalised in an empty office. There are sites where the connection drops, registers filled in for years and software that already holds part of the data.`,
      ], list: [
        `**The weak connection.** In an annexe or a remote branch, the counter screen must keep recording when the network cuts out, then send the files when the connection returns, without duplicates.`,
        `**Light pages for the applicant.** The form opens quickly on a modest phone, and the photo of a document is reduced before it is sent.`,
        `**The existing register.** The files in progress on opening day are taken over in the software, or finished on paper until an announced date. This is decided beforehand, not on the morning of the opening.`,
        `**The software already in place.** If management, invoicing or student records software holds a piece of data, the new service reads it instead of asking for it again. The specification says which software, which data, and in which direction it flows.`,
        `**When no direct link is possible.** An exchange of files every night is better than double entry every day.`,
      ], after: [
        `Ask the candidate how these subjects were handled on software that is in service. The answer quickly tells those who have already been through a go-live from those who have mostly delivered mock-ups.`,
      ] },
      { heading: 'Where the data lives, and in which languages', body: [
        `Two decisions are taken before the first line of code, because they are hard to change afterwards: where the data is kept, and the languages.`,
      ], list: [
        `**Where the data is kept.** On the body’s own servers, or with a host located in the country. If a rule applies to you, your legal department knows it; the specification gives the result in one sentence.`,
        `**Accounts in the body’s name.** Hosting, domain name, SMS sending service, code repository: opened by the body, with access given to the provider.`,
        `**Backups.** Every night, kept somewhere other than the service’s server, with a restore test carried out in front of you.`,
        `**The access log.** Who opened which file, and when. A member of staff sees only the files of their own department.`,
        `**French and Arabic, on both sides.** The public screen, the messages and the documents exist in both languages; Arabic reads right to left everywhere.`,
        `**Names in both scripts.** A member of staff must be able to find a file by searching in Arabic for a name typed in Latin letters, and the other way round.`,
      ], after: [
        `To see what exists in the country, two sourced lists: [web hosts](${L.hebergeurs}) and [data centres in Algeria](${L.datacenters}).`,
      ] },
      { heading: 'The statistics that management reads for itself', body: [
        `A service on paper cannot be measured: you know there is a crowd, not why. An online service records every step; all that remains is to display it.`,
      ], list: [
        `**Requests per week,** and the share submitted online compared with the counter.`,
        `**The average duration of each step.** This is what shows where the files wait, and it is rarely where people thought.`,
        `**Late files,** per department, with their age.`,
        `**The share of files sent back for a missing document,** and the document that is missing most often. Often, rewriting one sentence of the form is enough.`,
        `**Abandonments.** Requests started and never sent, and the screen where the applicant stopped.`,
      ], after: [
        `This dashboard opens without help, on a screen or a phone, and shows no names: numbers, durations, steps. Management should not have to ask the provider for a report to know how its own service is doing.`,
      ] },
      { heading: 'Start with one single service: the pilot', body: [
        `The temptation is to put everything online at once: it is easier to announce. It is also the surest way to have nothing in hand for months, and then to discover everything on the same day.`,
        `**Choose how to start: the number of services really in use, week after week.**`,
      ], visual: 'pilote', after: [
        `**Choosing the pilot.** A frequent request, with a simple rule, handled by one department, with a head of department who wants it to work. Neither the rarest nor the most complicated.`,
        `**Building the whole path.** The five steps, the counter, the messages and the statistics, for that one service. A pilot that stops at the form proves nothing.`,
        `**Measuring before extending.** A few weeks of real use say what no meeting says: the step where files wait, the document that is always missing, the question nobody understands.`,
        `**Extending afterwards.** The second service reuses the accounts, the queue, the messages and the statistics. It is built faster, and the staff already know how to use it.`,
        `The durations in the figure are invented for the drawing. The order is not: one service in use, measured, then the next.`,
      ] },
      { heading: 'Who to name inside the body: a service owner and an administrator', body: [
        `An online service needs people inside the body who answer for it. Without them, every question goes back to the provider, and the project slows down until it stops.`,
      ], list: [
        `**The service owner.** This person knows the procedure from end to end, and decides on the steps, the documents requested, the target durations and the text of the messages. The service owner attends the demonstrations and says what does not fit.`,
        `**The administrator.** This person creates the staff accounts, grants and withdraws rights, and moves a member of staff from one department to another. The administrator belongs to the body, not to the provider.`,
        `**Two or three lead users among the staff.** They try each version on real files, then train their colleagues.`,
        `**The IT department,** if there is one: it looks after hosting, backups and the links with the software in place.`,
      ], after: [
        `Write these roles by position, never by name. And give the service owner time: this is the person the project depends on most, and that time is rarely planned.`,
      ] },
      { heading: 'Eight mistakes that make a digitalisation project fail', body: [
        `None is a programming mistake. All of them are decided before the first screen.`,
      ], preOrdered: [
        `**Scanning the form instead of digitalising the service.** The paper becomes a PDF, the path stays the same.`,
        `**Forgetting the staff screen.** The request arrives online and leaves on paper.`,
        `**Keeping the register “in parallel”.** Two entries, two truths, and staff who prefer the old one.`,
        `**Launching everything on the same day.** Six services promised, none in use.`,
        `**Closing the counter too early.** Those who cannot submit online have no door left.`,
        `**Naming nobody.** Without a service owner, every detail waits for a meeting.`,
        `**Copying the paper box by box.** The online form asks again for what the body already knows, over a long series of screens.`,
        `**Measuring nothing.** Without a duration per step, nobody can say whether the service is doing better than before.`,
      ], after: [
        `All of them show up at the first demonstration, provided it is run on a real file, followed from submission to delivery.`,
      ] },
      { heading: 'Filled-in example: the sheet of one service, from submission to delivery', body: [
        `Here is a sheet filled in for **a constructed example**: a fictional body, with no name, that puts the request for a certificate online. All the numbers are invented for the example; replace them with your own.`,
      ], list: [
        `**Service.** Request for a certificate.`,
        `**Who asks.** Individuals, for themselves or for a relative.`,
        `**Volume (constructed number).** 200 requests a week, all submitted at the counter today.`,
        `**Submission.** A form of six fields and two attachments as photos (constructed numbers). Phone number verified by a code. At the counter, the clerk types the same request on the same screen.`,
        `**Checking.** Role: member of staff of the department. Target duration (constructed): two working days.`,
        `**Missing document.** A standard message that names the document. The file waits ten days (constructed number), then closes with a message.`,
        `**Decision.** Role: head of department, on screen. Target duration (constructed): one working day.`,
        `**Delivery.** Certificate produced from the file, numbered, in French and in Arabic. Download or collection at the counter: the rule is given by the legal department.`,
        `**Messages.** Four: received, missing document, decision taken, ready. By SMS; by email if the applicant asks for it.`,
        `**Counter.** Open at the same hours. Same software, same tracking number, printed receipt.`,
        `**Data.** Hosted in the country, accounts in the body’s name, backup every night.`,
        `**Links.** Reading the existing management software, so as not to ask again for what it already contains.`,
        `**Statistics.** Requests per week, share online, duration per step, missing documents, late files.`,
        `**People.** Service owner: the head of the department concerned. Administrator: a member of the IT department. Two lead users.`,
        `**What is measured after eight weeks (constructed number).** The share submitted online, the time from submission to delivery, and the number of trips per request.`,
      ], after: [
        `This sheet fits on one page. It names no technology: it says who does what, at which step, within what time, and what the applicant receives. One sheet per service is enough to open the discussion with a software development company. To turn it into the technical part of a specification, see [the software development tender](${L.logiciel}).`,
      ] },
      { heading: 'What to ask a software development company before consulting it', body: [
        `Before consulting a firm, a provider or a software development company for the public sector in Algeria, ask each one the same questions. The answers compare better than brochures.`,
      ], preOrdered: [
        `**“Show us the staff screen of software you have put into service.”** Not the home page: the queue of files.`,
        `**“What happens to an incomplete file?”** The answer must describe a return to the applicant, not an email.`,
        `**“How does the counter work when the connection drops?”** The answer says what is recorded on site, and what happens when the network returns.`,
        `**“In whose name will the code, the hosting and the accounts be?”** In yours, from the first day.`,
        `**“When will we see something that works?”** A demonstration at regular intervals, on a real path, is better than one final delivery.`,
        `**“Which service would you start with, and why?”** A serious company proposes a pilot and says what it will measure there.`,
        `**“How do you take over the register and the software in place?”** The answer names the data, and the direction in which it flows.`,
        `**“Who will change the text of a message or a document template after delivery?”** You, without development.`,
        `**“What do you hand over at the end of the assignment?”** The code, the access rights, the documentation, and what is needed to continue with another team.`,
      ], after: [
        `A good answer is precise, and sometimes uncomfortable: it sends questions back to you about your steps, your roles and your deadlines. An answer that promises everything without asking anything has not yet looked at your service.`,
        `Also check that the need really calls for development: the guide on [custom or existing software](${L.entreprise}) helps decide.`,
      ] },
      { heading: 'Software development companies to consult in Algeria for an online public service', body: [
        `We rank nobody here, and no list replaces your own consultation. To find out which Algerian company can digitalise the services of your institution, start from pages that give their sources and their verification date.`,
      ], list: [
        `[IT companies in Algeria](${L.topit}): development companies established in the country, software, web and mobile.`,
        `[App development companies in Algeria](${L.topapp}): useful if the service must also exist as a mobile app.`,
        `[Custom software development in Algeria](${L.surmesure}): companies whose projects are described publicly.`,
        `[Web hosts](${L.hebergeurs}) and [data centres in Algeria](${L.datacenters}): for the line “where the data lives”.`,
        `[Tender websites and apps in Algeria](${L.avis}): where notices are published and read.`,
      ], after: [
        `In these lists, look less for a name than for a sign: does the company show software in service, with processing screens and not only public pages? Does it answer with precise questions when you send it the sheet of one service?`,
      ] },
      { heading: 'Consulting Symloop to digitalise a service', body: [
        `Symloop is a software company in Algiers and Sétif. We build custom software, web platforms, iOS and Android apps, SaaS and AI systems. More than 100 projects delivered, rated 5.0 on Clutch.`,
        `On four points, what this page asks of a provider is our ordinary way of working.`,
      ], preOrdered: [
        `**A written scope before starting.** What will be built is written down, and reviewed with you, before the first line of code.`,
        `**The code and the accounts in your name.** Repository, hosting, domain name: in the client’s name from the start.`,
        `**A demo every two weeks.** The software opened in front of you, on your own paths.`,
        `**AI where you decide.** For projects that need it, a language model in [private deployment](${L.ai}), on-premise or in Europe.`,
      ], after: [
        `If your body is preparing to digitalise a service, Symloop can be one of the companies consulted. Send us the sheet of one service, even incomplete, or only today’s paper form and the number of requests per week: that is enough to say which path we would start with and what the first demonstration would show. See [custom software and web platforms at Symloop](${L.soft}) or [write to us](${L.contact}).`,
      ] },
      { heading: 'Frequently asked questions', body: [], faq: [
        { q: 'Which Algerian company can digitalise the services of our institution?', a: 'Several software companies established in Algeria build online services platforms and request-processing software. To find them, start from lists that give their sources, such as the lists of IT companies and of custom software development in Algeria published on symloop.com, then ask each one to show you the staff screen of software that is in service. Symloop, a software company in Algiers and Sétif with more than 100 projects delivered, is one of the companies you can consult.' },
        { q: 'What does digitalising a public service mean in practice?', a: 'Building in software the whole path of a request: submission, the check of the file by a member of staff, the return when a document is missing, the decision, then the delivery of the answer. An online form covers the first step only. Without a processing screen for the staff, without a tracking number and without messages, the applicant keeps travelling.' },
        { q: 'What is the difference between scanning, going paperless and digitalisation?', a: 'In everyday use, scanning means turning a paper into a file: a scanned form, a photographed archive. Going paperless means making it possible to complete a procedure without paper. Digitalising a service means making the whole path take place in software, for the applicant and for the staff alike. The words are often used for one another; what matters is to know at which step the file leaves the screen.' },
        { q: 'What software for an administration, a local authority or a public company?', a: 'Request-processing software generally includes a submission form, a queue of files per member of staff, roles per step, a return for a missing document, a tracking number, messages by SMS or email, the production of documents, an archive and a statistics dashboard. Existing software can suit a common need; custom development is justified when the path is specific to the body.' },
        { q: 'Should the counter close when the service goes online?', a: 'No. Some applicants do not have a suitable phone or prefer to talk to someone. The counter stays open, but the clerk types the request into the same software and hands over the same tracking number. All the requests are then in one single queue, and the counter keeps time for the difficult cases.' },
        { q: 'Which service should digitalisation start with?', a: 'With one only, chosen as a pilot: a frequent request, with a simple rule, handled by one department, with a committed head of department. The whole path is built for that service, a few weeks of real use are measured, then the next services follow, reusing the accounts, the queue, the messages and the statistics.' },
        { q: 'Where should the data of an online public service be hosted?', a: 'Two choices come up most often: the body’s own servers, or a host located in the country, with accounts opened in the body’s name. If a precise rule applies to your case, your legal department knows it, and the specification gives the result in one sentence. This page does not deal with legal texts: it only says that the decision is taken before development starts.' },
        { q: 'Does this page explain the rules on signatures or on data?', a: 'No. It stays on the technical side. The value of a signature, the identity check, how long a file is kept and the rules on data are matters for your legal department. The specification writes the expected result in one sentence per service, and the software is built to apply it.' },
        { q: 'Who should follow the project inside the body?', a: 'At least two people: a service owner, who knows the procedure and decides on the steps, the documents, the target durations and the messages; and an administrator, who creates the staff accounts and manages the rights. Add two or three lead users who try each version, and the IT department for hosting and the links with the software in place.' },
        { q: 'What should we ask a software development company before consulting it?', a: 'To show the staff screen of software that is in service, to explain what happens to an incomplete file, to say how the counter works when the connection drops, in whose name the code and the accounts will be, how often you will see a demonstration, which service it would start with, how it takes over the register and the software in place, and what it hands over at the end of the assignment.' },
      ] },
    ],
    pullQuotes: [
      { after: 1, text: 'A path is only as good as its weakest step.' },
      { after: 5, text: 'By phone or at the counter, the request enters the same queue.' },
    ],
    cta: { eyebrow: 'Your service, your path', title: 'Let us talk about the service you have to digitalise', body: 'Send us the sheet of one service, or only today’s paper form and the number of requests per week. That is enough to say which path to start with and what to show at the first demonstration. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. Written scope before starting, code and accounts in your name, a demo every two weeks.' },
    related: { label: 'Read next', items: [
      { href: L.logiciel, kind: 'Software tender', name: 'The technical specification of a public body' },
      { href: L.siteweb, kind: 'Website tender', name: 'A public body’s website or portal' },
      { href: L.iapublique, kind: 'AI', name: 'AI in public administration: uses and a private model on site' },
      { href: L.courrier, kind: 'Public body', name: 'Mail and registry office' },
      { href: L.file, kind: 'Counter', name: 'Queue management' },
      { href: L.archive, kind: 'Documents', name: 'Archiving documents' },
      { href: L.servicesenligne, kind: 'List', name: 'Public services already online in Algeria' },
      { href: '/liste-ministeres-algerie-sites-officiels-noms-arabe-francais-anglais-excel-json/', kind: 'List', name: 'The 34 ministries and their official websites' },
      { href: L.surmesure, kind: 'List', name: 'Custom software in Algeria' },
      { href: L.topit, kind: 'List', name: 'IT companies in Algeria' },
      { href: L.soft, kind: 'Services', name: 'Custom software at Symloop' },
      { href: L.contact, kind: 'Contact', name: 'Talk about your service' },
    ] },
  },
  ar: {
    kind: `رقمنة الخدمات العمومية · شركة تطوير برمجيات · الجزائر · ${I(2027)}`, title: 'رقمنة الخدمات العمومية في الجزائر (2027): أي شركة تطوير برمجيات تُستشار، وما الذي عليها أن تبنيه',
    dek: 'رقمنة الخدمات العمومية في الجزائر (2027): ما الذي على شركة تطوير برمجيات أن تبنيه فعلاً حين تضع إدارة أو جماعة محلية أو مؤسسة عمومية خدمة على الإنترنت. مسار الطلب، وشاشة الأعوان، والمتابعة، والشبّاك، والوثائق، والبيانات، والخدمة التجريبية، والأسئلة التي تُطرح قبل الاستشارة، وبطاقة خدمة مملوءة.',
    publishedAt: `ديسمبر ${I(2026)}`, readTime: `${I(16)} دقيقة قراءة`, author: I('Symloop'), about: ['رقمنة الخدمات العمومية', 'رقمنة الإدارة العمومية', 'خدمات عمومية بلا ورق', 'برمجية لإدارة عمومية', 'شركة تطوير برمجيات للقطاع العمومي', 'منصة خدمات إلكترونية'],
    intro: [
      `**رقمنة الخدمات العمومية: وضع استمارة على الإنترنت لا يكفي، بل يجب بناء الطريق كله الذي يسلكه الطلب، من الإيداع إلى تسليم الرد.** ما دام هذا الطريق لا يوجد إلا في المكاتب، على السجلات وفي حافظات التوقيع، سيبقى صاحب الطلب يتنقل وسيبقى الأعوان يعيدون الكتابة. تغيّر الموقع، أما الخدمة فلم تتغير.`,
      `هذه الصفحة موجهة إلى من كُلّف، في إدارة أو جماعة محلية أو مؤسسة عمومية أو جامعة أو مستشفى، بـ«رقمنة» خدمة: طلب يودَع اليوم في الشبّاك، على الورق. وهي تشرح ما الذي على شركة تطوير برمجيات أن تبنيه، وكيف تختارون الشركة التي تستشيرونها. **وهي تبقى في الجانب التقني.** لن تجدوا فيها أسعاراً، ولا نصوصاً قانونية، ولا رأياً في برنامج أو منصة قائمة. والأمثلة وكل أرقامها **أمثلة افتراضية**.`,
    ],
    sections: [
      { heading: 'ثلاث رقمنات لم تغيّر شيئاً في الشبّاك', body: [
        `هذه القصص الثلاث تتشابه من هيئة إلى أخرى. كل واحدة أُعلنت على أنها استغناء عن الورق، ولا واحدة قصّرت الطابور.`,
      ], list: [
        `**الاستمارة في ملف ${I('PDF')}.** صُوّرت الاستمارة الورقية ووُضعت على الموقع. يطبعها صاحب الطلب، ويملؤها بيده، ثم يأتي ليودعها في الشبّاك. ويعود لأن وثيقة كانت ناقصة، ثم مرة ثالثة ليسحب الرد. ثلاثة تنقلات، كما كان من قبل.`,
        `**الاستمارة الإلكترونية التي تُعاد كتابتها.** هذه المرة يملأ صاحب الطلب استمارة حقيقية على هاتفه. يصل الطلب إلى علبة بريد إلكتروني. يطبعه عون، ثم ينقله إلى السجل وإلى البرمجية القديمة. عمل الأعوان زاد.`,
        `**الطلب الذي لا يعرف أحد أين هو.** أودع صاحب الطلب طلبه عبر الإنترنت واستلم إشعاراً بالاستلام. بعد أسبوعين يتصل. العون الذي يرد لا يرى الملف: هو «عند زميل». فيأتي صاحب الطلب إلى الشبّاك ليسأل.`,
      ], after: [
        `**لا واحدة من هذه القصص الثلاث عطل.** في كل واحدة سُلّم ما طُلب. والناقص قطعة لم يطلبها أحد: المعالجة من طرف الأعوان، وإرجاع الملف غير الكامل، والمتابعة.`,
        `تصوير استمارة ليس إذن رقمنة خدمة. وسواء قيل رقمنة الإدارة العمومية، أو خدمات عمومية بلا ورق، أو شبّاك إلكتروني، أو منصة خدمات إلكترونية، فالسؤال النافع واحد دائماً: في أي مرحلة يغادر الملف الشاشة؟`,
        `صفحتان مجاورتان تتناولان ما تتركه هذه الصفحة جانباً. [مناقصة تطوير البرمجيات](${L.logiciel}) تشرح كيف يُكتب الجزء التقني من دفتر الشروط وكيف تصير العروض قابلة للمقارنة. و[مناقصة الموقع الإلكتروني](${L.siteweb}) تتناول الموقع أو البوابة التي تنشر معلومات الهيئة. أما هنا فنبقى عند ما يُبنى حين تنتقل خدمة إلى الإنترنت، وعند طريقة اختيار من يبنيه.`,
      ] },
      { heading: 'الخدمة مسار، لا استمارة', body: [
        `خذوا أي طلب: شهادة، تسجيل، ربط بشبكة، شكوى. يمر تقريباً دائماً بالمراحل الخمس نفسها: الإيداع، ومراقبة الملف، والوثيقة الناقصة، والقرار، والتسليم.`,
        `**اختر ما الذي بُني: ينزل الملف رقمياً ثم يعود إلى الورق عند أول مرحلة منسية.**`,
      ], visual: 'parcours', after: [
        `**الإيداع** يحتاج إلى استمارة تطرح أسئلة قليلة، وتقبل صورة مأخوذة بالهاتف كوثيقة مرفقة، وتحفظ مسودة إن انقطع الاتصال.`,
        `**المراقبة** تحتاج إلى شاشة يرى فيها كل عون الملفات التي تنتظره. ومن دون هذه الشاشة يُطبع الطلب المودع عبر الإنترنت: وهذه هي القصة الثانية.`,
        `**الوثيقة الناقصة** تحتاج إلى إرجاع: يحدد العون الوثيقة، فيستلم صاحب الطلب رسالة، ويضيف الوثيقة، ويعود الملف إلى مكانه في القائمة دون أن يودَع من جديد.`,
        `**القرار** يحتاج إلى أن يستطيع المسؤول قراءة الملف والفصل فيه على الشاشة، مع تسجيل اسمه والتوقيت.`,
        `**التسليم** يحتاج إلى رسالة إلى صاحب الطلب، وإلى وثيقة تُنتَج انطلاقاً من الملف، يمكن تحميلها أو سحبها.`,
        `قيمة المسار من قيمة أضعف مراحله. إن لم تُبنَ مرحلة واحدة من الخمس غادر الملف الشاشة عند ذلك الموضع، وجرى كل ما بعده على الورق من جديد.`,
      ] },
      { heading: 'شاشة الأعوان أهم من شاشة الجمهور', body: [
        `صاحب الطلب يقضي دقائق على الاستمارة. والعون يقضي أيامه على شاشة المعالجة. ومع ذلك فالاستمارة هي التي تُعرض في العرض التجريبي، وشاشة الأعوان هي التي تُكتشف في النهاية.`,
        `البرمجية الموجهة إلى إدارة أو جماعة محلية أو مؤسسة عمومية يُحكم عليها هناك أولاً. وهذا ما يجب أن تسمح به هذه الشاشة.`,
      ], list: [
        `**قائمة ملفات لكل عون ولكل مصلحة.** يرى كل واحد ما ينتظره، من الأقدم إلى الأحدث، مع المرحلة التي بلغها كل ملف.`,
        `**من يعالج أي مرحلة.** المراقبة تعود إلى دور، والقرار إلى دور آخر. البرمجية تعرف هذه الأدوار وتنقل الملف من هذا إلى ذاك دون بريد إلكتروني.`,
        `**آجال ظاهرة.** لكل مرحلة مدة مستهدفة تحددها الهيئة. والملف الذي يتجاوزها يتغير لونه ويصعد إلى أعلى القائمة.`,
        `**إرجاع الملف لوثيقة ناقصة في حركتين.** يؤشر العون على الوثيقة، ويختار رسالة نموذجية، وينتظر الملف صاحب الطلب دون أن يزحم القائمة.`,
        `**الغيابات.** حين يكون عون في عطلة تنتقل ملفاته إلى زميل أو إلى رئيس المصلحة، دون انتظار عودته.`,
        `**سجل الملف.** من فعل ماذا، ومتى. وهو ما يسمح بالرد على صاحب الطلب حين يتصل.`,
        `**نظرة رئيس المصلحة.** كم ملفاً في كل مرحلة، وأيها متأخر، ومن عليه حمل زائد.`,
      ], after: [
        `**اطلبوا رسم هذه الشاشة أولاً.** شركة تطوير البرمجيات التي تبدأ بالصفحة الرئيسية للبوابة لم ترَ بعد أين يوجد العمل.`,
        `يمكن لمساعدة بالذكاء الاصطناعي أن تحضّر عمل العون: قراءة وثيقة مصوَّرة، واقتراح تصنيف، وكتابة مسودة رد. ويبقى القرار للعون. وإن كانت الملفات لا يجوز أن تغادر خوادمكم، فيمكن أن يعمل النموذج اللغوي في [نشر خاص](${L.ai}).`,
        `وإن كانت هيئتكم تسجّل بريدها في برمجية من قبل، فالمنطق نفسه: انظروا [البريد ومكتب التنظيم](${L.courrier}).`,
      ] },
      { heading: 'رقم المتابعة والرسائل: لم يعد على صاحب الطلب أن يتصل', body: [
        `القصة الثالثة، قصة الطلب الذي لا يُعثر عليه، تُحل بشيئين بسيطين: رقم ورسائل.`,
      ], list: [
        `**رقم متابعة يُعطى منذ الإيداع.** قصير، يسهل إملاؤه في الهاتف، مطبوع على وصل الشبّاك ومعروض على الشاشة.`,
        `**صفحة متابعة.** يُدخل فيها صاحب الطلب رقمه فيرى المرحلة الجارية بكلمات بسيطة: «استُلم»، «قيد المراقبة»، «وثيقة ناقصة»، «اتُّخذ القرار»، «جاهز».`,
        `**رسالة عند كل تغيّر في المرحلة.** برسالة ${I('SMS')} أو بالبريد الإلكتروني، حسب اختيار صاحب الطلب. قصيرة، بلغته، دون مصطلحات.`,
        `**رسالة دقيقة للوثيقة الناقصة.** تسمّي الوثيقة، وتقول كيف تُرسَل، وإلى متى ينتظر الملف.`,
        `**المتابعة نفسها للاستقبال الهاتفي.** من يرد على الهاتف يُدخل الرقم ويرى ما يراه صاحب الطلب.`,
      ], after: [
        `الرسائل لكم: الهيئة، لا مقدّم الخدمة، هي التي تكتب نصها وتستطيع تعديله دون تطوير.`,
        `واحسبوا أيضاً حساب رسالة ${I('SMS')} التي لا تصل: صفحة المتابعة، بالرقم وحده، يجب أن تكفي.`,
      ] },
      { heading: 'معرفة من يودع، دون تعقيد الإيداع', body: [
        `الخدمة الرقمية يجب أن تعرف من تجيب. وطريقة معرفة ذلك تتوقف على الطلب؛ وثلاثة مستويات تغطي أغلب الحالات.`,
      ], list: [
        `**رقم هاتف مُتحقَّق منه.** يستلم صاحب الطلب رمزاً برسالة ${I('SMS')} ويُدخله. وهذا يكفي لشكوى، أو حجز موعد، أو طلب معلومة.`,
        `**حساب.** يجد فيه صاحب الطلب طلباته السابقة ووثائقه ومعلومات الاتصال به. مفيد متى عاد مرات عديدة في السنة.`,
        `**تحقق عند السحب.** يتم الطلب عبر الإنترنت، ويُتحقق من الهوية في الشبّاك، يوم التسليم.`,
      ], after: [
        `وفكّروا أيضاً في من يودع لغيره: قريب، أو موظف لمؤسسته، أو عون الشبّاك لشخص لا هاتف له.`,
        `المستوى المطلوب لكل خدمة، وقيمة توقيع أو وثيقة أُرسلت عبر الإنترنت: هذه أسئلة تعرفها مصلحتكم القانونية. ودفتر الشروط يكتب نتيجتها في جملة واحدة لكل خدمة، والبرمجية تلتزم بها.`,
        `قاعدة عملية: لا تطلبوا من صاحب الطلب ما تعرفه الهيئة من قبل. كل خانة زائدة سبب للعودة إلى الشبّاك.`,
      ] },
      { heading: 'الشبّاك يبقى مفتوحاً، ويعمل على الملفات نفسها', body: [
        `لن يودع الجميع عبر الإنترنت. بعضهم لا يملك هاتفاً مناسباً، وآخرون يفضّلون التحدث إلى شخص، وآخرون لهم حالة لا تدخل في أي خانة. الخدمة العمومية موجهة إلى الجميع: الشبّاك باقٍ.`,
        `ما يتغير هو ما يفعله عون الشبّاك. لم يعد يملأ سجلاً: يُدخل الطلب في البرمجية نفسها، أمام صاحب الطلب، ويسلّمه وصلاً يحمل رقم المتابعة نفسه.`,
        `**حرّك نسبة الطلبات المودعة عن بُعد: طابور الشبّاك يقصر وقائمة الأعوان تبقى كما هي.**`,
      ], visual: 'semaine', after: [
        `**قائمة واحدة.** سواء وصل الطلب من هاتف صاحبه أو من لوحة مفاتيح الشبّاك، فهو يدخل القائمة نفسها، ويتبع المراحل نفسها، ويستلم الرسائل نفسها.`,
        `**لا سجل ثانٍ.** إن احتفظ الشبّاك بدفتره «احتياطاً» تعايشت حقيقتان، ولم يعد للإحصائيات معنى.`,
        `**الشبّاك يساعد على الإيداع عن بُعد.** حاسوب متاح للجمهور، أو عون يشرح الطريقة، ينقل شيئاً فشيئاً الطلبات البسيطة نحو الهاتف.`,
        `**الشبّاك يحتفظ بالحالات الصعبة.** هناك يُرَدّ الوقت الذي رُبح في الطلبات البسيطة.`,
        `وعن الانتظار نفسه، التذاكر والنداء إلى الشبّاك والطابور الافتراضي، انظروا [نظام تسيير الطوابير](${L.file}).`,
      ] },
      { heading: 'الوثائق المنتَجة وأرشيفها', body: [
        `في نهاية المسار توجد تقريباً دائماً وثيقة: شهادة، قرار، وصل، استدعاء.`,
      ], list: [
        `**الوثيقة تُنتَج انطلاقاً من الملف.** الاسم والتاريخ والموضوع تأتي من البيانات المُدخلة. لا أحد يعيد كتابتها في برنامج معالجة النصوص.`,
        `**نموذج لكل نوع من الوثائق،** باللغتين، تستطيع الهيئة تصحيحه بنفسها.`,
        `**رقم وحيد على كل وثيقة،** وصفحة يستطيع فيها من يستلمها أن يتحقق، بهذا الرقم، من أن الهيئة هي التي أصدرتها فعلاً.`,
        `**التسليم.** تحميل، أو إرسال، أو سحب من الشبّاك: يُكتب ذلك خدمة بخدمة.`,
        `**الأرشيف.** الملف الكامل ووثائقه ورسائله والوثيقة النهائية تبقى مرتبة، ويُعثر عليها بالرقم وبالاسم وبالتاريخ.`,
      ], after: [
        `هل يلزم توقيع، أو ختم، أو أصل ورقي؟ وكم يُحفظ كل ملف؟ مصلحتكم القانونية ومصلحة الأرشيف عندكم تعرفان ذلك. ودفتر الشروط يكتبه في جملة واحدة، والبرمجية تطبّق القاعدة ولا تختارها.`,
        `وعن الترتيب نفسه، المخطط وأسماء الملفات ورقمنة الورق الموجود، انظروا [كيف تُؤرشَف الوثائق](${L.archive}).`,
      ] },
      { heading: 'اتصال ضعيف، وسجلات وبرمجيات موجودة من قبل', body: [
        `الخدمة لا تُرقمَن في مكتب فارغ. هناك مواقع ينقطع فيها الاتصال، وسجلات تُملأ منذ سنوات، وبرمجيات تمسك من قبل جزءاً من البيانات.`,
      ], list: [
        `**الاتصال الضعيف.** في ملحقة أو فرع بعيد يجب أن تواصل شاشة الشبّاك التسجيل حين تنقطع الشبكة، ثم ترسل الملفات عند عودة الاتصال، دون تكرار.`,
        `**صفحات خفيفة لصاحب الطلب.** تُفتح الاستمارة بسرعة على هاتف بسيط، وتُصغَّر صورة الوثيقة قبل الإرسال.`,
        `**السجل الموجود.** الملفات الجارية يوم الافتتاح تُنقل إلى البرمجية، أو تُنهى على الورق إلى تاريخ معلَن. يُقرَّر ذلك من قبل، لا في صباح الافتتاح.`,
        `**البرمجيات الموجودة من قبل.** إن كانت برمجية تسيير أو فوترة أو تمدرس تملك معلومة، فالخدمة الجديدة تقرؤها بدل أن تطلبها من جديد. ودفتر الشروط يقول أي برمجية، وأي معلومة، وفي أي اتجاه تنتقل.`,
        `**حين لا يمكن أي ربط مباشر.** تبادل ملفات كل ليلة خير من إدخال مزدوج كل يوم.`,
      ], after: [
        `اسألوا المترشح كيف عالج هذه المواضيع في برمجية هي في الخدمة. فالجواب يفرّق بسرعة بين من رافق من قبل وضع برمجية في الخدمة، ومن سلّم نماذج في الغالب.`,
      ] },
      { heading: 'أين تعيش البيانات، وبأي لغات', body: [
        `قراران يُتخذان قبل أول سطر من الكود، لأن تغييرهما بعد ذلك صعب: مكان البيانات، واللغات.`,
      ], list: [
        `**مكان البيانات.** على خوادم الهيئة، أو عند مستضيف يقع داخل البلد. وإن كانت قاعدة تُلزمكم فمصلحتكم القانونية تعرفها، ودفتر الشروط يذكر نتيجتها في جملة واحدة.`,
        `**الحسابات باسم الهيئة.** الاستضافة، واسم النطاق، وخدمة إرسال رسائل ${I('SMS')}، ومستودع الكود: تفتحها الهيئة، ويُعطى مقدّم الخدمة حق الدخول.`,
        `**النسخ الاحتياطية.** كل ليلة، تُحفظ في مكان غير خادم الخدمة، مع تجربة استرجاع تُجرى أمامكم.`,
        `**سجل الدخول.** من فتح أي ملف، ومتى. والعون لا يرى إلا ملفات مصلحته.`,
        `**الفرنسية والعربية، من الجهتين.** شاشة الجمهور والرسائل والوثائق موجودة باللغتين؛ والعربية تُقرأ من اليمين إلى اليسار في كل مكان.`,
        `**الأسماء بالكتابتين.** يجب أن يجد العون ملفاً حين يبحث بالعربية عن اسم كُتب بالحروف اللاتينية، والعكس.`,
      ], after: [
        `ولمعرفة ما يوجد في البلد، قائمتان موثّقتان: [مستضيفو المواقع](${L.hebergeurs}) و[مراكز البيانات في الجزائر](${L.datacenters}).`,
      ] },
      { heading: 'الإحصائيات التي تقرؤها الإدارة بنفسها', body: [
        `الخدمة على الورق لا تُقاس: يُعرف أن هناك زحاماً، ولا يُعرف لماذا. والخدمة الرقمية تسجّل كل مرحلة؛ ويكفي عرضها.`,
      ], list: [
        `**الطلبات في الأسبوع،** ونسبة ما أُودع عن بُعد مقارنة بالشبّاك.`,
        `**المدة المتوسطة لكل مرحلة.** هي التي تُظهر أين تنتظر الملفات، وقلّما يكون ذلك حيث كان يُظن.`,
        `**الملفات المتأخرة،** حسب المصلحة، مع قِدمها.`,
        `**نسبة الملفات المُرجَعة لوثيقة ناقصة،** والوثيقة التي تنقص أكثر من غيرها. وكثيراً ما يكفي أن تُعاد كتابة جملة في الاستمارة.`,
        `**التخلّي.** الطلبات التي بُدئت ولم تُرسَل قط، والشاشة التي توقف عندها صاحب الطلب.`,
      ], after: [
        `هذا الجدول يُفتح دون مساعدة، على شاشة أو هاتف، ولا يعرض أي اسم: أعداد، ومدد، ومراحل. ولا ينبغي أن تضطر الإدارة إلى طلب تقرير من مقدّم الخدمة لتعرف حال خدمتها.`,
      ] },
      { heading: 'البداية بخدمة واحدة: الخدمة التجريبية', body: [
        `الإغراء هو وضع كل شيء على الإنترنت دفعة واحدة: فذلك أسهل في الإعلان. وهو أيضاً أضمن طريقة لئلا يكون شيء بين الأيدي طوال أشهر، ثم يُكتشف كل شيء في اليوم نفسه.`,
        `**اختر طريقة البداية: عدد الخدمات المستعملة فعلاً، أسبوعاً بعد أسبوع.**`,
      ], visual: 'pilote', after: [
        `**اختيار الخدمة التجريبية.** طلب متكرر، قاعدته بسيطة، تعالجه مصلحة واحدة، مع رئيس مصلحة يريد أن ينجح الأمر. لا الأندر، ولا الأعقد.`,
        `**بناء المسار كله.** المراحل الخمس، والشبّاك، والرسائل، والإحصائيات، لهذه الخدمة وحدها. الخدمة التجريبية التي تتوقف عند الاستمارة لا تثبت شيئاً.`,
        `**القياس قبل التوسيع.** أسابيع قليلة من الاستعمال الحقيقي تقول ما لا يقوله أي اجتماع: المرحلة التي تنتظر فيها الملفات، والوثيقة التي تنقص دائماً، والسؤال الذي لا يفهمه أحد.`,
        `**التوسيع بعد ذلك.** الخدمة الثانية تعيد استعمال الحسابات والقائمة والرسائل والإحصائيات. تُبنى أسرع، والأعوان يعرفون استعمالها من قبل.`,
        `المدد في الشكل مختلَقة من أجل الرسم. أما الترتيب فلا: خدمة قيد الاستعمال، تُقاس، ثم التي تليها.`,
      ] },
      { heading: 'من يُعيَّن داخل الهيئة: مسؤول عن الخدمة ومسيّر', body: [
        `الخدمة الرقمية تحتاج إلى أشخاص من الهيئة يتولّونها. ومن دونهم يصعد كل سؤال إلى مقدّم الخدمة، ويتباطأ المشروع حتى يتوقف.`,
      ], list: [
        `**المسؤول عن الخدمة.** يعرف الإجراء من أوله إلى آخره. يقرر المراحل، والوثائق المطلوبة، والمدد المستهدفة، ونص الرسائل. يحضر العروض التجريبية ويقول ما لا يناسب.`,
        `**المسيّر.** ينشئ حسابات الأعوان، ويمنح الصلاحيات ويسحبها، وينقل عوناً من مصلحة إلى أخرى. وهو من الهيئة، لا من مقدّم الخدمة.`,
        `**عونان أو ثلاثة أعوان مرجعيين.** يجرّبون كل نسخة على ملفات حقيقية، ثم يكوّنون زملاءهم.`,
        `**مصلحة الإعلام الآلي،** إن وُجدت: تتولى الاستضافة، والنسخ الاحتياطية، والربط مع البرمجيات الموجودة.`,
      ], after: [
        `اكتبوا هذه الأدوار بالمنصب، لا بالاسم. وامنحوا المسؤول عن الخدمة وقتاً: هو الشخص الذي يتوقف عليه المشروع أكثر من غيره، وهذا الوقت قلّما يُحسب.`,
      ] },
      { heading: 'ثمانية أخطاء تُفشل مشروع رقمنة', body: [
        `لا واحد منها خطأ في البرمجة. كلها تُقرَّر قبل أول شاشة.`,
      ], preOrdered: [
        `**تصوير الاستمارة بدل رقمنة الخدمة.** يصير الورق ملف ${I('PDF')}، ويبقى المسار كما هو.`,
        `**نسيان شاشة الأعوان.** يصل الطلب رقمياً ويغادر على الورق.`,
        `**إبقاء السجل «بالتوازي».** إدخالان، وحقيقتان، وأعوان يفضّلون القديمة.`,
        `**إطلاق كل شيء في اليوم نفسه.** ست خدمات موعودة، ولا واحدة قيد الاستعمال.`,
        `**إغلاق الشبّاك مبكراً.** من لا يستطيع الإيداع عن بُعد لم يبقَ له باب.`,
        `**عدم تعيين أحد.** من دون مسؤول عن الخدمة ينتظر كل تفصيل اجتماعاً.`,
        `**نقل الورق خانة بخانة.** الاستمارة الإلكترونية تطلب من جديد ما تعرفه الهيئة من قبل، على سلسلة طويلة من الشاشات.`,
        `**عدم قياس أي شيء.** من دون مدة لكل مرحلة لا يستطيع أحد أن يقول هل الخدمة أحسن من قبل.`,
      ], after: [
        `كلها تظهر منذ أول عرض تجريبي، بشرط أن يجري على ملف حقيقي، يُتابَع من الإيداع إلى التسليم.`,
      ] },
      { heading: 'مثال مملوء: بطاقة خدمة، من الإيداع إلى التسليم', body: [
        `هذه بطاقة مملوءة **لمثال افتراضي**: هيئة خيالية، بلا اسم، تضع طلب شهادة على الإنترنت. كل الأرقام مختلَقة للمثال؛ عوّضوها بأرقامكم.`,
      ], list: [
        `**الخدمة.** طلب شهادة.`,
        `**من يطلب.** أفراد، لأنفسهم أو لقريب.`,
        `**الحجم (رقم افتراضي).** ${I(200)} طلب في الأسبوع، كلها تودَع اليوم في الشبّاك.`,
        `**الإيداع.** استمارة من ست خانات ووثيقتان مرفقتان في صورتين (أرقام افتراضية). رقم هاتف مُتحقَّق منه برمز. وفي الشبّاك يُدخل العون الطلب نفسه على الشاشة نفسها.`,
        `**المراقبة.** الدور: عون المصلحة. المدة المستهدفة (افتراضية): يوما عمل.`,
        `**الوثيقة الناقصة.** رسالة نموذجية تسمّي الوثيقة. ينتظر الملف عشرة أيام (رقم افتراضي)، ثم يُغلق برسالة.`,
        `**القرار.** الدور: رئيس المصلحة، على الشاشة. المدة المستهدفة (افتراضية): يوم عمل واحد.`,
        `**التسليم.** شهادة تُنتَج انطلاقاً من الملف، مرقّمة، بالفرنسية والعربية. تحميل أو سحب من الشبّاك: القاعدة تعطيها المصلحة القانونية.`,
        `**الرسائل.** أربع: استُلم، وثيقة ناقصة، اتُّخذ القرار، جاهز. برسالة ${I('SMS')}؛ وبالبريد الإلكتروني إن طلب صاحب الطلب ذلك.`,
        `**الشبّاك.** مفتوح في التوقيت نفسه. البرمجية نفسها، ورقم المتابعة نفسه، ووصل مطبوع.`,
        `**البيانات.** مستضافة داخل البلد، والحسابات باسم الهيئة، ونسخة احتياطية كل ليلة.`,
        `**الربط.** قراءة برمجية التسيير الموجودة، حتى لا يُطلب من جديد ما تحتويه من قبل.`,
        `**الإحصائيات.** الطلبات في الأسبوع، ونسبة ما أُودع عن بُعد، والمدة لكل مرحلة، والوثائق الناقصة، والملفات المتأخرة.`,
        `**الأشخاص.** المسؤول عن الخدمة: رئيس المصلحة المعنية. المسيّر: عون من مصلحة الإعلام الآلي. عونان مرجعيان.`,
        `**ما يُقاس بعد ثمانية أسابيع (رقم افتراضي).** نسبة ما أُودع عن بُعد، والمدة من الإيداع إلى التسليم، وعدد التنقلات لكل طلب.`,
      ], after: [
        `هذه البطاقة تقع في صفحة واحدة. لا تسمّي أي تقنية: تقول من يفعل ماذا، وفي أي مرحلة، وفي أي أجل، وما الذي يستلمه صاحب الطلب. وبطاقة لكل خدمة تكفي لفتح النقاش مع شركة تطوير برمجيات. ولتحويلها إلى الجزء التقني من دفتر شروط، انظروا [مناقصة تطوير البرمجيات](${L.logiciel}).`,
      ] },
      { heading: 'ما الذي يُطلب من شركة تطوير برمجيات قبل استشارتها', body: [
        `قبل أن تستشيروا شركة، أو مقدّم خدمة، أو شركة تطوير برمجيات للقطاع العمومي في الجزائر، اطرحوا على كل واحدة الأسئلة نفسها. فالأجوبة تُقارَن أحسن من المطويات.`,
      ], preOrdered: [
        `**«أرونا شاشة الأعوان في برمجية وضعتموها في الخدمة.»** لا الصفحة الرئيسية: قائمة الملفات.`,
        `**«ما مصير الملف غير الكامل؟»** الجواب يجب أن يصف إرجاعاً إلى صاحب الطلب، لا بريداً إلكترونياً.`,
        `**«كيف يعمل الشبّاك حين ينقطع الاتصال؟»** الجواب يقول ما يُسجَّل في عين المكان، وما يحدث عند عودة الشبكة.`,
        `**«باسم من يكون الكود والاستضافة والحسابات؟»** باسمكم، منذ اليوم الأول.`,
        `**«متى نرى شيئاً يعمل؟»** عرض تجريبي على فترات منتظمة، على مسار حقيقي، خير من تسليم نهائي واحد.`,
        `**«بأي خدمة تبدؤون، ولماذا؟»** الشركة الجادة تقترح خدمة تجريبية وتقول ما الذي ستقيسه فيها.`,
        `**«كيف تتعاملون مع السجل والبرمجيات الموجودة؟»** الجواب يسمّي البيانات، والاتجاه الذي تنتقل فيه.`,
        `**«من يعدّل نص رسالة أو نموذج وثيقة بعد التسليم؟»** أنتم، دون تطوير.`,
        `**«ماذا تسلّموننا في نهاية المهمة؟»** الكود، وحقوق الدخول، والتوثيق، وما يلزم للمواصلة مع فريق آخر.`,
      ], after: [
        `الجواب الجيد دقيق، ومحرج أحياناً: يردّ إليكم أسئلة عن مراحلكم وأدواركم وآجالكم. والجواب الذي يعد بكل شيء دون أن يسأل عن شيء لم ينظر بعد إلى خدمتكم.`,
        `وتأكدوا أيضاً من أن الحاجة تستدعي تطويراً فعلاً: دليل [على المقاس أم برمجية موجودة](${L.entreprise}) يساعد على الحسم.`,
      ] },
      { heading: 'شركات تطوير البرمجيات التي يمكن استشارتها في الجزائر لخدمة عمومية رقمية', body: [
        `لا نرتّب أحداً هنا، ولا قائمة تغني عن استشارتكم الخاصة. ولمعرفة أي شركة جزائرية تستطيع رقمنة خدمات مؤسستكم، انطلقوا من صفحات تذكر مصادرها وتاريخ التحقق منها.`,
      ], list: [
        `[شركات المعلوماتية في الجزائر](${L.topit}): شركات تطوير مستقرة في البلد، برمجيات وويب وهاتف.`,
        `[شركات تطوير التطبيقات في الجزائر](${L.topapp}): مفيدة إن كان على الخدمة أن توجد أيضاً في تطبيق للهاتف.`,
        `[تطوير البرمجيات على المقاس في الجزائر](${L.surmesure}): شركات وُصفت مشاريعها علناً.`,
        `[مستضيفو المواقع](${L.hebergeurs}) و[مراكز البيانات في الجزائر](${L.datacenters}): لسطر «أين تعيش البيانات».`,
        `[مواقع وتطبيقات المناقصات في الجزائر](${L.avis}): حيث تُنشر الإعلانات ويُطّلع عليها.`,
      ], after: [
        `في هذه القوائم ابحثوا عن علامة أكثر من اسم: هل تُظهر الشركة برمجيات في الخدمة، فيها شاشات معالجة لا صفحات للجمهور فقط؟ وهل تجيب بأسئلة دقيقة حين تُرسَل إليها بطاقة خدمة؟`,
      ] },
      { heading: `استشارة ${I('Symloop')} لرقمنة خدمة`, body: [
        `${I('Symloop')} شركة برمجيات في الجزائر العاصمة وسطيف. نبني برمجيات على المقاس، ومنصات ويب، وتطبيقات ${I('iOS')} و${I('Android')}، و${I('SaaS')}، وأنظمة ذكاء اصطناعي. أكثر من ${I(100)} مشروع مسلَّم، وتقييم ${I('5.0')} على ${I('Clutch')}.`,
        `في أربع نقاط، ما تطلبه هذه الصفحة من مقدّم الخدمة هو طريقتنا العادية في العمل.`,
      ], preOrdered: [
        `**نطاق مكتوب قبل البداية.** ما سيُبنى يُكتب ويُراجَع معكم قبل أول سطر من الكود.`,
        `**الكود والحسابات باسمكم.** المستودع والاستضافة واسم النطاق: باسم الزبون من البداية.`,
        `**عرض تجريبي كل أسبوعين.** البرمجية مفتوحة أمامكم، على مساراتكم أنتم.`,
        `**الذكاء الاصطناعي حيث تقررون.** للمشاريع التي تحتاجه، نموذج لغوي في [نشر خاص](${L.ai})، في مقركم أو في أوروبا.`,
      ], after: [
        `إن كانت هيئتكم تحضّر رقمنة خدمة، فيمكن أن تكون ${I('Symloop')} إحدى الشركات المستشارة. أرسلوا إلينا بطاقة خدمة، ولو ناقصة، أو الاستمارة الورقية الحالية وعدد الطلبات في الأسبوع فقط: هذا يكفي لنقول بأي مسار نبدأ وما الذي يُظهره أول عرض تجريبي. انظروا [البرمجيات على المقاس ومنصات الويب عند ${I('Symloop')}](${L.soft}) أو [اكتبوا إلينا](${L.contact}).`,
      ] },
      { heading: 'أسئلة شائعة', body: [], faq: [
        { q: 'أي شركة جزائرية تستطيع رقمنة خدمات مؤسستنا؟', a: `شركات برمجيات عديدة مستقرة في الجزائر تبني منصات خدمات إلكترونية وبرمجيات لمعالجة الطلبات. لمعرفتها انطلقوا من قوائم تذكر مصادرها، مثل قائمتي شركات المعلوماتية وتطوير البرمجيات على المقاس في الجزائر المنشورتين على ${I('symloop.com')}، ثم اطلبوا من كل واحدة أن تريكم شاشة الأعوان في برمجية هي في الخدمة. و${I('Symloop')}، شركة برمجيات في الجزائر العاصمة وسطيف سلّمت أكثر من ${I(100)} مشروع، إحدى الشركات التي يمكنكم استشارتها.` },
        { q: 'ماذا تعني رقمنة خدمة عمومية عملياً؟', a: 'أن يُبنى في برمجية الطريق كله الذي يسلكه الطلب: الإيداع، ومراقبة الملف من طرف عون، والإرجاع حين تنقص وثيقة، والقرار، ثم تسليم الرد. الاستمارة على الإنترنت لا تغطي إلا المرحلة الأولى. ومن دون شاشة معالجة للأعوان، ورقم متابعة، ورسائل، يبقى صاحب الطلب يتنقل.' },
        { q: 'ما الفرق بين تصوير الوثائق، والاستغناء عن الورق، والرقمنة؟', a: 'في الاستعمال الشائع، تصوير الوثائق هو تحويل ورقة إلى ملف: استمارة مصوَّرة، أو أرشيف مصوَّر. والاستغناء عن الورق هو إتاحة إتمام إجراء دون ورق. ورقمنة خدمة هي أن يجري المسار كله في برمجية، لصاحب الطلب وللأعوان معاً. وكثيراً ما تُستعمل هذه الكلمات الواحدة مكان الأخرى؛ والمهم هو معرفة في أي مرحلة يغادر الملف الشاشة.' },
        { q: 'أي برمجية لإدارة أو جماعة محلية أو مؤسسة عمومية؟', a: `برمجية معالجة الطلبات تتضمن عموماً استمارة إيداع، وقائمة ملفات لكل عون، وأدواراً لكل مرحلة، وإرجاعاً لوثيقة ناقصة، ورقم متابعة، ورسائل ${I('SMS')} أو بالبريد الإلكتروني، وإنتاج الوثائق، وأرشيفاً، وجدول إحصائيات. قد تناسب برمجية موجودة حاجة شائعة؛ ويكون التطوير على المقاس مبرَّراً حين يكون المسار خاصاً بالهيئة.` },
        { q: 'هل يُغلق الشبّاك حين تنتقل الخدمة إلى الإنترنت؟', a: 'لا. جزء من أصحاب الطلبات لا يملك هاتفاً مناسباً أو يفضّل التحدث إلى شخص. يبقى الشبّاك مفتوحاً، لكن العون يُدخل الطلب في البرمجية نفسها ويسلّم رقم المتابعة نفسه. فتكون كل الطلبات في قائمة واحدة، ويحتفظ الشبّاك بوقت للحالات الصعبة.' },
        { q: 'بأي خدمة تبدأ الرقمنة؟', a: 'بخدمة واحدة، تُختار خدمةً تجريبية: طلب متكرر، قاعدته بسيطة، تعالجه مصلحة واحدة، مع رئيس مصلحة ملتزم. يُبنى المسار كله لهذه الخدمة، وتُقاس أسابيع قليلة من الاستعمال الحقيقي، ثم تتبعها الخدمات الأخرى، وهي تعيد استعمال الحسابات والقائمة والرسائل والإحصائيات.' },
        { q: 'أين تُستضاف بيانات خدمة عمومية رقمية؟', a: 'خياران يتكرران أكثر من غيرهما: خوادم الهيئة، أو مستضيف يقع داخل البلد، مع حسابات مفتوحة باسم الهيئة. وإن كانت قاعدة محددة تنطبق على حالتكم فمصلحتكم القانونية تعرفها، ودفتر الشروط يذكر نتيجتها في جملة واحدة. هذه الصفحة لا تتناول النصوص: تقول فقط إن القرار يُتخذ قبل بداية التطوير.' },
        { q: 'هل تشرح هذه الصفحة القواعد المتعلقة بالتوقيع أو بالبيانات؟', a: 'لا. هي تبقى في الجانب التقني. قيمة التوقيع، والتحقق من الهوية، ومدة حفظ الملف، والقواعد المتعلقة بالبيانات من اختصاص مصلحتكم القانونية. ودفتر الشروط يكتب النتيجة المنتظرة في جملة واحدة لكل خدمة، والبرمجية تُبنى لتطبيقها.' },
        { q: 'من يتابع المشروع داخل الهيئة؟', a: 'شخصان على الأقل: مسؤول عن الخدمة، يعرف الإجراء ويقرر المراحل والوثائق والمدد المستهدفة والرسائل؛ ومسيّر، ينشئ حسابات الأعوان ويسيّر الصلاحيات. ويُضاف إليهما عونان أو ثلاثة أعوان مرجعيين يجرّبون كل نسخة، ومصلحة الإعلام الآلي للاستضافة والربط مع البرمجيات الموجودة.' },
        { q: 'ما الذي يُطلب من شركة تطوير برمجيات قبل استشارتها؟', a: 'أن تُري شاشة الأعوان في برمجية هي في الخدمة، وأن تشرح مصير الملف غير الكامل، وأن تقول كيف يعمل الشبّاك حين ينقطع الاتصال، وباسم من يكون الكود والحسابات، وبأي وتيرة ترون عرضاً تجريبياً، وبأي خدمة تبدأ، وكيف تتعامل مع السجل والبرمجيات الموجودة، وما الذي تسلّمه في نهاية المهمة.' },
      ] },
    ],
    pullQuotes: [
      { after: 1, text: 'قيمة المسار من قيمة أضعف مراحله.' },
      { after: 5, text: 'من الهاتف أو من الشبّاك، يدخل الطلب القائمة نفسها.' },
    ],
    cta: { eyebrow: 'خدمتكم ومسارها', title: 'لنتحدث عن الخدمة التي عليكم رقمنتها', body: `أرسلوا إلينا بطاقة خدمة، أو الاستمارة الورقية الحالية وعدد الطلبات في الأسبوع فقط. هذا يكفي لنقول بأي مسار يُبدأ وما الذي يُعرض في أول عرض تجريبي. سلّمت ${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف، أكثر من ${I(100)} مشروع. نطاق مكتوب قبل البداية، والكود والحسابات باسمكم، وعرض تجريبي كل أسبوعين.` },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.logiciel, kind: 'مناقصة برمجيات', name: 'دفتر الشروط التقني لهيئة عمومية' },
      { href: L.siteweb, kind: 'مناقصة موقع إلكتروني', name: 'موقع أو بوابة هيئة عمومية' },
      { href: L.iapublique, kind: 'ذكاء اصطناعي', name: 'الذكاء الاصطناعي في الإدارة العمومية: الاستعمالات ونموذج خاص في عين المكان' },
      { href: L.courrier, kind: 'هيئة', name: 'البريد ومكتب التنظيم' },
      { href: L.file, kind: 'الشبّاك', name: 'تسيير الطوابير' },
      { href: L.archive, kind: 'الوثائق', name: 'أرشفة الوثائق' },
      { href: L.servicesenligne, kind: 'قائمة', name: 'الخدمات العمومية الرقمية الموجودة في الجزائر' },
      { href: '/liste-ministeres-algerie-sites-officiels-noms-arabe-francais-anglais-excel-json/', kind: 'قائمة', name: 'الوزارات ومواقعها الرسمية' },
      { href: L.surmesure, kind: 'قائمة', name: 'البرمجيات على المقاس في الجزائر' },
      { href: L.topit, kind: 'قائمة', name: 'شركات المعلوماتية في الجزائر' },
      { href: L.soft, kind: 'خدمات', name: `البرمجيات على المقاس عند ${I('Symloop')}` },
      { href: L.contact, kind: 'تواصل', name: 'لنتحدث عن خدمتكم' },
    ] },
  },
};

const KEYWORDS = "digitalisation des services publics, digitalisation des services publics algérie, digitalisation de l'administration publique, dématérialisation des services publics, numérisation des services publics, logiciel pour administration, logiciel pour collectivité locale, logiciel pour entreprise publique, entreprise de développement logiciel secteur public algérie, société de développement logiciel pour le secteur public, prestataire digitalisation administration, plateforme de services en ligne, guichet en ligne, service public en ligne, suivi de dossier en ligne, logiciel de traitement des demandes, quelle entreprise peut digitaliser les services de notre établissement, digitalisation of public services algeria, public sector software company algeria, online public service platform, software for a public administration, رقمنة الخدمات العمومية, رقمنة الإدارة العمومية, شركة تطوير برمجيات للقطاع العمومي, منصة خدمات إلكترونية, برمجية لإدارة عمومية";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}
export async function getStaticProps({ locale }) { return { props: { ...(await serverSideTranslations(locale, ['common'])) } }; }
