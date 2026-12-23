import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/logiciel-societe-de-nettoyage-algerie-2027-planning-des-agents-pointage-sur-site-controle-qualite.mjs';

const SLUG = 'logiciel-societe-de-nettoyage-algerie-2027-planning-des-agents-pointage-sur-site-controle-qualite';
const FIGURES = ['plan', 'releve', 'absence', 'inspection', 'rapport'];
const DATE = '2026-12-23';
const I = (x) => '⁦' + x + '⁩';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  listPointeuse: '/pointeuse-controle-acces-algerie/',
  listRh: '/logiciels-rh-algerie/',
  listCrm: '/logiciels-crm-algerie/',
  listSur: '/developpement-logiciel-sur-mesure-algerie/',
  listInfo: '/entreprises-informatiques-algerie/',
  guide: '/blog/meilleure-societe-de-developpement-en-algerie-2027-10-verifications-certificat-iso-portfolio-avis/',
  gardiennage: '/blog/comment-gerer-une-societe-de-gardiennage-algerie-2027-logiciel-planning-des-postes-pointage-sur-site-rondes-main-courante-heures-facturees/',
  planning: '/blog/personne-ne-sait-qui-travaille-demain-planning-des-equipes-application-algerie-2027-besoins-par-creneau-contraintes-echanges-pointage/',
  pointeuse: '/blog/pointeuse-biometrique-logiciel-presence-algerie-2027-controle-d-acces-pointage-mobile-releve-d-heures-sans-ressaisie/',
  terrain: '/blog/le-technicien-est-reparti-sans-la-piece-interventions-terrain-application-algerie-2027-equipements-ordres-de-travail-repartition-preventif/',
  location: '/blog/logiciel-location-saisonniere-algerie-2027-conciergerie-calendrier-menage-arrivees-proprietaires/',
  photos: '/blog/photos-qui-font-foi-application-algerie-2027-capture-compression-envoi-reprenable-stockage-objet-empreinte-horodatage-acces-signe/',
  espace: '/blog/comment-creer-un-espace-client-en-algerie-2027-suivi-de-dossier-documents-factures-demandes-connexion-par-code-chacun-ne-voit-que-le-sien/',
  droits: '/blog/roles-droits-journal-d-audit-application-algerie-2027-qui-voit-quoi-qui-modifie-quoi-qui-a-change-ce-prix-acces-par-agence-approbations/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  reprise: '/blog/reprendre-ses-donnees-excel-ancien-logiciel-nouvelle-application-algerie-2027-migration-nettoyage-doublons-repetition-bascule-sans-perte/',
  notif: '/blog/notifications-application-algerie-2027-push-sms-whatsapp-boite-in-app-quel-canal-pour-quel-message-pourquoi-elles-n-arrivent-pas-cout-par-envoi/',
  ia: '/blog/mettre-de-l-ia-dans-une-application-algerie-2027-cinq-fonctions-recherche-documents-extraction-factures-classification-cout-par-requete/',
  avec: '/blog/travailler-avec-symloop-ce-que-vous-recevez-perimetre-ecrit-demos-code-a-votre-nom-2027/',
};

const CONTENT = {
  fr: {
    kind: 'Logiciel société de nettoyage · Cahier des charges zone par zone et liste de tâches de chaque visite, fiche du site avec clés et badges, relevé sur téléphone et devis par versions, écran de l’agent en pictogrammes, planning et remplacement, pointage sur site, contrôle qualité et reprises, rapport du mois pour le client, réclamations, produits et machines, travaux ponctuels et contrats, tableau du gérant · Algérie · 2027',
    title: 'Logiciel société de nettoyage en Algérie (2027) : cahier des charges zone par zone, planning des agents, pointage sur site et contrôle qualité, et comment il est construit',
    dek: 'Logiciel société de nettoyage en Algérie : ce que fait un logiciel pour entreprise de nettoyage quand un client dit que la salle de réunion n’a pas été faite et que personne ne peut montrer le contraire, quand un agent est absent à six heures et que le bureau l’apprend du client à neuf heures, quand le contrat dit « les vitres une fois par mois » et que personne ne sait quel mois a été manqué, quand un devis fait de mémoire oublie un étage, et quand un client part sans s’être plaint. Le cahier des charges zone par zone, d’où sort la liste de tâches de chaque visite ; la fiche du site, ses clés et ses badges ; le relevé sur téléphone et le devis ; l’écran de l’agent, en grands pictogrammes, en arabe et en français ; le planning et le remplacement ; le pointage sur site ; le contrôle qualité et les reprises ; le rapport du mois que le client peut lire ; les réclamations ; les produits et les machines ; les travaux ponctuels et les contrats ; le tableau du gérant ; la reprise du tableur ; l’IA à sa place ; et comment le logiciel est construit.',
    publishedAt: 'Décembre 2026', readTime: '21 min de lecture', author: 'Symloop', about: ['Logiciel société de nettoyage', 'Logiciel entreprise de nettoyage', 'Logiciel entreprise de propreté', 'Logiciel planning entreprise de nettoyage', 'Logiciel gestion entreprise de nettoyage', 'Logiciel devis nettoyage', 'Application société de nettoyage', 'Cahier des charges de nettoyage', 'Contrôle qualité nettoyage', 'Rapport mensuel client'],
    intro: [
      `**Logiciel société de nettoyage : c’est un outil qui tient ce qui a été promis à chaque client, zone par zone, et ce qui a été fait, visite par visite.** Il garde le cahier des charges de chaque site (quelle zone, quelle tâche, à quelle fréquence) et en tire la liste de tâches de chaque visite ; il dit qui va où demain, et propose un remplaçant quand quelqu’un manque ; il donne à l’agent, sur son téléphone, une liste simple à cocher ; il garde le résultat des contrôles du superviseur et crée les reprises ; il prépare le rapport que le client lit à la fin du mois ; et il sait où sont les clés, les produits et les machines.`,
      `Cette page s’adresse à la personne qui dirige une société de nettoyage en Algérie, ou qui en tient l’exploitation : des bureaux, des cliniques, des magasins, des résidences, des chantiers en fin de travaux ; des dizaines de sites clients ; des agents qui travaillent seuls ou en petites équipes, souvent avant l’ouverture ou après la fermeture ; un ou deux superviseurs sur la route. Vous avez peut-être cherché « logiciel société de nettoyage », « logiciel entreprise de nettoyage », « logiciel entreprise de propreté », « logiciel planning entreprise de nettoyage », « logiciel gestion entreprise de nettoyage », « logiciel devis nettoyage » ou « application société de nettoyage ». Elle dit ce que fait un tel logiciel, comment il est construit, et comment le choisir ou le faire construire.`,
      `**Cette page parle de logiciel, et seulement de logiciel.** Elle ne donne aucun conseil de nettoyage, de désinfection, de produit ou de santé : les zones, les tâches, les fréquences et les produits sont ceux que la société convient avec son client, et le logiciel ne fait que les tenir. Elle ne dit pas ce qu’une loi, une règle d’hygiène ou une administration demande, ni à une société de nettoyage, ni à une clinique ; un logiciel ne rend personne conforme. La fiscalité, la facturation, la comptabilité, la paie, les contrats de travail et les déclarations du personnel ne sont pas traités ici. Sur les données personnelles, elle dit seulement que la position n’est lue qu’au moment du pointage et que les agents le savent ; le côté juridique sort de son cadre. Elle ne donne aucun prix et aucun montant ; tous les chiffres des exemples et des dessins sont des exemples construits.`,
    ],
    sections: [
      { heading: 'Huit scènes d’une société de nettoyage, construites pour l’exemple', body: [
        `Voici une société construite pour l’exemple : une quarantaine de sites, une soixantaine d’agents, deux superviseurs en voiture, un bureau de trois personnes. Le planning est dans un tableur, les consignes passent par téléphone, une feuille papier est accrochée sur chaque site. Tout est inventé ; ce sont des exemples construits, les clients s’appellent Client A ou Client B, les sites Site B ou Site C, les agents Agent 1 ou Agent 2.`,
      ], list: [
        `**La salle de réunion.** Client A écrit à dix heures : « la salle de réunion n’a pas été faite ». L’agent dit que si. La feuille accrochée au mur porte une signature, pas une zone. Personne ne peut montrer quoi que ce soit, ni d’un côté, ni de l’autre.`,
        `**Six heures, puis neuf heures.** Agent 1 ne peut pas venir ; son message est parti sur le téléphone d’un superviseur qui conduit. Le bureau l’apprend à neuf heures, par le client qui ouvre ses portes.`,
        `**Les vitres, une fois par mois.** C’est écrit dans le contrat. Elles ont été faites en novembre, en décembre, en janvier. Et en février ? Le client dit que non, le bureau n’en sait rien.`,
        `**Le premier matin d’Agent 5.** Elle est envoyée seule sur un site qu’elle ne connaît pas. Deux portes sont interdites, une alarme attend un code, le local à produits est au sous-sol. Personne ne le lui a dit.`,
        `**La machine de l’autre site.** Une monobrosse est promise pour samedi. Tout le monde la croit sur Site C ; elle est chez un autre client depuis trois semaines.`,
        `**Plus de sacs, plus de savon.** L’agent l’a signalé lundi, dans un message vocal. Le message a été écouté, puis recouvert par quarante autres.`,
        `**L’étage de trop.** Un devis est écrit de mémoire, après une visite rapide du hall. Le jour du démarrage, l’équipe découvre un troisième étage.`,
        `**Le client qui part sans rien dire.** Client B ne renouvelle pas. Il ne s’est jamais plaint. Les trois derniers contrôles du superviseur étaient en baisse ; ils sont sur papier, dans un tiroir.`,
      ], after: [
        `Dans ces huit scènes, le travail n’est pas en cause : il a peut-être été fait. Ce qui manque, c’est un endroit où le service promis et le service fait se regardent, zone par zone. C’est autour de cela qu’un logiciel de société de nettoyage se construit ; le planning, le pointage et les contrôles viennent s’y accrocher.`,
      ] },
      { heading: 'Ce que tient un logiciel de société de nettoyage, et comment il est construit', body: [
        `En une page, voici ce que tient l’outil. Chaque ligne est développée plus bas.`,
      ], list: [
        `**Le cahier des charges de chaque site :** des zones, des tâches, des fréquences ; la liste de chaque visite en sort toute seule.`,
        `**La fiche du site :** les accès, les horaires, les personnes à appeler, les clés et les badges prêtés, les consignes.`,
        `**Le relevé et le devis :** ce qui a été compté sur place, le devis qui en part, ses versions et l’accord du client.`,
        `**L’écran de l’agent :** sa visite, ses zones, ses tâches, en pictogrammes, en arabe et en français, même sans réseau.`,
        `**Le planning et le pointage :** qui va où, qui remplace, qui est arrivé.`,
        `**Le contrôle qualité :** une grille par zone, les reprises, la tendance du site.`,
        `**Ce que voit le client :** un rapport chaque mois, ou un espace à lui, et ses réclamations suivies.`,
        `**Les produits, les machines, les travaux ponctuels, les contrats,** et le tableau du gérant, en nombres.`,
      ], after: [
        `**Comment il est construit :** un écran web pour le bureau ; une application sur téléphone pour les agents et une autre vue pour les superviseurs ; si vous le voulez, un espace en ligne pour les clients ; une seule base de données, un compte par personne, des rôles, un journal de chaque changement ; vos zones, vos tâches et vos fréquences en réglages, pas en code.`,
        `**Qui peut le construire en Algérie ?** Un logiciel du marché convient s’il suit votre façon de travailler sans détour. Un logiciel fait pour votre société se demande à une société de développement. Symloop, société de logiciel à Alger et à Sétif, construit des logiciels sur mesure, des applications iOS et Android et des plateformes web ; cette page renvoie aussi à des listes sourcées, sans classement.`,
      ] },
      { heading: 'Le cahier des charges du nettoyage : quelle zone, quelle tâche, quel jour', body: [
        `Un contrat de nettoyage est une promesse détaillée : le sol de l’accueil à chaque visite, le mobilier des bureaux chaque semaine, les vitres chaque mois. Tant que cette promesse vit dans un document que l’agent n’a jamais vu, elle dépend de la mémoire du superviseur. Dans le logiciel, elle devient des lignes, et ces lignes fabriquent la liste de chaque visite.`,
        `**Faites varier le jour du mois : le dessin montre un étage de Site B, construit pour l’exemple, et allume dans chaque zone les tâches dues ce jour-là. Essayez le 9, puis le 11.**`,
      ], visual: 'plan', after: [
        `Sur ce mois d’avril 2027 construit pour l’exemple, Site B a 21 visites et 124 tâches : 105 à chaque visite, 16 de la semaine, 3 du mois. Les zones, les tâches et les fréquences du dessin sont inventées : les vôtres sont celles que vous convenez avec chaque client. Voici comment cette partie est construite.`,
      ], ordered: [
        `**Une ligne du cahier des charges** dit quatre choses : la zone, la tâche, la fréquence (à chaque visite, chaque semaine, chaque mois, à la demande) et, si le client le veut, une photo.`,
        `**La liste d’une visite se calcule :** le logiciel prend le jour, regarde les fréquences et écrit les tâches dues. Une tâche du mois ne peut donc pas être oubliée en silence.`,
        `**Une date qui tombe un jour sans visite se déplace selon votre règle :** dans l’exemple, les lampes prévues le 9, un vendredi, passent à la visite du dimanche 11.`,
        `**Une tâche non faite ne disparaît pas :** elle reste due, avec son motif (salle fermée, réunion en cours), et revient à la visite suivante.`,
        `**Une tâche à la demande** n’apparaît que si quelqu’un la demande, avec le nom et la date.`,
        `**Le cahier des charges a des versions :** quand le client ajoute une zone en mai, avril reste comme il était, et le rapport d’avril aussi.`,
        `**Un modèle se recopie :** un cahier des charges de bureaux ou de résidence sert de départ au site suivant, et se corrige sur place.`,
      ] },
      { heading: 'La fiche du site : accès, clés, badges et consignes', body: [
        `Un agent envoyé seul sur un site qu’il découvre a besoin de quelques informations avant d’ouvrir la porte. La fiche du site les lui donne, et seulement celles-là.`,
      ], list: [
        `**L’adresse et l’entrée à prendre,** avec une photo de la bonne porte, les horaires permis et l’heure d’ouverture du client.`,
        `**Les personnes à appeler,** chez le client et au bureau, dans l’ordre.`,
        `**Les zones interdites,** affichées en premier sur le téléphone de l’agent, avec un pictogramme.`,
        `**Les clés et les badges sont des objets prêtés :** chacun a un numéro, une personne qui l’a en main, une date de remise et une date de retour ; quand quelqu’un quitte la société, la liste de ce qu’il doit rendre est déjà faite.`,
        `**Les consignes d’alarme** ne se lisent pas par tous : seules les personnes prévues sur ce site, aux jours prévus, peuvent les ouvrir, et le journal garde qui les a ouvertes et quand.`,
        `**L’endroit du local à produits,** de l’eau et des prises utiles, avec des photos prises lors du relevé.`,
      ], after: [
        `Une fiche se remplit une fois, lors du relevé, puis se corrige par les agents eux-mêmes : « la porte de gauche ne s’ouvre plus » est une information que l’agent connaît avant le bureau.`,
      ] },
      { heading: 'Le relevé sur place et le devis : compter avant de promettre', body: [
        `Un devis de nettoyage fait de mémoire se trompe souvent sur la même chose : ce que personne n’a vu. Le relevé sur téléphone oblige à passer par chaque étage, et le devis part de ce qui a été compté.`,
        `**Le dessin suit le relevé de Site D, un immeuble construit pour l’exemple : quatre niveaux, leurs surfaces, leurs sols, et les deux versions du devis.**`,
      ], visual: 'releve', after: [
        `Dans l’exemple, la version de mémoire comptait trois niveaux et 500 m² ; le relevé en trouve quatre, et 620 m². Le dessin et cette page ne donnent aucun montant : vos tarifs sont vos réglages. Voici comment cette partie est construite.`,
      ], ordered: [
        `**Le relevé se fait en marchant :** étage, zone, surface en mètres carrés, type de sol, nombre de vitres, photos, remarques ; tout s’enregistre sans réseau.`,
        `**Ce qui n’a pas été vu se dit :** une zone fermée ce jour-là est notée « non visitée », et le devis le montre au lieu de l’oublier.`,
        `**Les zones du relevé deviennent le cahier des charges :** on leur ajoute des tâches et des fréquences, et rien n’est ressaisi.`,
        `**Le temps prévu est votre estimation :** vous saisissez les minutes par zone d’après votre expérience ; le logiciel les additionne par visite et par mois, et ne propose aucune norme.`,
        `**Le devis a des versions,** chacune avec sa date, ce qui a changé, et son état : brouillon, envoyée, remplacée, acceptée, refusée.`,
        `**L’accord du client** se garde avec son nom, sa date et la version exacte qu’il a acceptée ; le site se crée depuis cette version.`,
      ] },
      { heading: 'L’écran de l’agent : de grands pictogrammes, l’arabe et le français', body: [
        `L’agent est la première personne à se servir de l’outil, et celle qui a le moins de temps pour lui. Si l’écran demande plus d’attention que le travail, il ne sera pas utilisé. Il se dessine donc avec des agents, et il s’essaie sur un vrai site.`,
      ], list: [
        `**Une visite tient en trois gestes :** j’arrive, je coche, je pars.`,
        `**Chaque zone a une image,** chaque tâche a un pictogramme et une couleur ; une personne qui lit peu s’y retrouve, et peut toucher un haut-parleur pour entendre la consigne.`,
        `**L’arabe et le français** se changent d’un geste, sur le téléphone de chacun, sans changer la langue du bureau.`,
        `**De gros boutons,** utilisables d’une main, lisibles dans un couloir peu éclairé.`,
        `**Une seule question à la fois,** et jamais de texte à taper : un choix, une photo, un message vocal.`,
        `**Mon planning, mes sites, mes heures notées :** l’agent voit ce que le logiciel sait de son travail, et peut signaler une erreur.`,
        `**Un téléphone de site** peut servir à une équipe : chacun s’y identifie en arrivant.`,
      ], after: [
        `**Et sans réseau ?** Un sous-sol ou un immeuble neuf n’en ont souvent pas. La visite du jour est déjà dans le téléphone ; ce que l’agent coche est gardé avec son heure, et part dès que le réseau revient : [application hors ligne et synchronisation](${L.horsligne}).`,
      ] },
      { heading: 'Zone par zone : la tâche faite, la photo demandée, l’anomalie signalée', body: [
        `« La salle de réunion n’a pas été faite » trouve une réponse quand la visite est cochée zone par zone, avec une heure. Et parfois, la réponse est que le client a raison : la salle était fermée à clé, et l’agent l’avait signalé.`,
      ], list: [
        `**Une zone se coche quand elle est finie,** pas toutes ensemble en partant ; l’heure est prise par le téléphone.`,
        `**« Pas possible aujourd’hui »** est une vraie réponse, avec un motif à toucher : salle fermée, réunion en cours, travaux, plus de produit.`,
        `**Une photo seulement là où le client l’a demandée,** ou pour montrer une anomalie : pas de photo de chaque geste, et pas de photo de personnes.`,
        `**Une anomalie se signale en deux touches :** une fuite, une lampe cassée, une vitre fêlée, une porte qui ne ferme plus, avec la zone et une photo.`,
        `**L’anomalie va au bureau, puis au client,** avec un état : reçue, transmise, close. Un agent qui voit une fuite à six heures rend un service que personne n’avait commandé ; autant que le client le sache.`,
      ], after: [
        `Prendre, envoyer et garder des photos qui restent utilisables des mois plus tard est un sujet à part : [les photos qui font foi](${L.photos}).`,
      ] },
      { heading: 'Le planning des agents, et le remplacement à six heures du matin', body: [
        `Le planning d’une société de nettoyage se lit dans deux sens : par site (qui vient ?) et par agent (où vais-je ?). Sa difficulté tient dans un moment : quelqu’un manque, il est six heures, et le client ouvre à neuf.`,
        `**Choisissez ce qui arrive à 06:00 : le dessin suit une matinée construite pour l’exemple, montre qui peut remplacer Agent 1, et ce que le client voit.**`,
      ], visual: 'absence', after: [
        `L’alerte après 15 min, les trajets et les horaires sont des réglages de l’exemple. **Le remplaçant proposé** est celui qui connaît le site, qui est libre à cette heure et qui peut arriver à temps ; le superviseur décide, et la personne accepte ou refuse. **Le remplaçant reçoit la fiche du site et la liste du jour** en même temps que la demande, et l’accès aux consignes pour cette visite seulement.`,
        `La construction d’un planning complet (besoins par créneau, règles, échanges entre collègues) a sa propre page : [le planning des équipes](${L.planning}). Le cas des postes à tenir jour et nuit est traité dans [comment gérer une société de gardiennage](${L.gardiennage}).`,
      ] },
      { heading: 'L’arrivée et le départ sur site : un pointage, pas un suivi', body: [
        `Le pointage répond à une question simple : la visite a-t-elle commencé ? Il sert d’abord à prévenir le bureau avant le client, et à compter les heures sans feuille à recopier.`,
      ], list: [
        `**Un code QR posé sur le site,** lu par le téléphone à l’arrivée et au départ ; ou la position du téléphone, lue à cet instant et à aucun autre.`,
        `**Aucun suivi entre les deux :** le logiciel ne lit pas la position pendant la visite, ni sur le trajet, ni après le travail. Les agents le savent, parce que l’écran le dit.`,
        `**Sans réseau,** le pointage se garde avec son heure et part plus tard.`,
        `**Un oubli se corrige :** l’agent le signale, le superviseur valide, et le journal garde les deux.`,
        `**Une visite non commencée** apparaît au bureau après le délai que vous fixez.`,
      ], after: [
        `Le choix entre badge, borne et téléphone, et le relevé des heures : [pointeuse et pointage mobile](${L.pointeuse}). Ce que le droit demande sur la position et sur les données des agents sort du cadre de cette page.`,
      ] },
      { heading: 'Le contrôle qualité : conforme, ou à reprendre', body: [
        `Un contrôle qui finit dans un tiroir ne sert ni à l’agent, ni au client. Dans le logiciel, le superviseur passe avec son téléphone, donne un résultat simple par zone, et chaque « à reprendre » devient aussitôt une tâche.`,
        `**Choisissez les zones à reprendre : le dessin tamponne les six zones de Site B, crée les reprises et montre la tendance des quatre derniers contrôles.**`,
      ], visual: 'inspection', after: [
        `Les zones, les dates et le seuil du signal (deux contrôles de suite sous 5 zones conformes sur 6) sont des réglages de l’exemple. Voici comment cette partie est construite.`,
      ], ordered: [
        `**Une grille par zone,** tirée du cahier des charges : le superviseur contrôle ce qui a été promis, pas une liste générale.`,
        `**Deux résultats, conforme ou à reprendre,** avec une remarque et, s’il le faut, une photo de la zone. Pas de note sur une personne.`,
        `**La reprise se crée tout de suite,** avec sa zone et sa visite ; elle se coche comme une autre tâche, et le superviseur voit qu’elle est faite.`,
        `**La tendance du site se lit en nombres :** zones conformes sur zones contrôlées, contrôle après contrôle. Un site qui baisse est signalé avant que le client ne le dise.`,
        `**Une baisse a souvent une cause pratique :** un temps prévu trop court, un produit qui manque, une zone ajoutée sans être comptée. Le logiciel met ces éléments côte à côte ; la décision revient au responsable, avec l’équipe.`,
        `**Le client peut contrôler aussi :** une visite commune, une grille remplie ensemble, deux noms.`,
        `**Les contrôles se planifient :** la liste des sites pas contrôlés depuis le délai que vous fixez.`,
      ] },
      { heading: 'Le rapport du mois : ce qui était promis, ce qui a été fait', body: [
        `Le bon nettoyage ne se voit pas : on ne remarque que ce qui manque. Le rapport du mois rend visible le reste. Il se prépare tout seul depuis les visites, et une personne le relit avant de l’envoyer.`,
        `**Le dessin montre le rapport d’avril 2027 de Site B, construit pour l’exemple : le calendrier des visites, quatre comptes, et une tâche du mois suivie sur six mois.**`,
      ], visual: 'rapport', after: [
        `Dans l’exemple, 21 visites sur 21 sont faites, dont 2 par un remplaçant ; 122 tâches sur 124 sont faites à la date prévue, et les 2 de la salle fermée le 6 sont rattrapées le 7 ; les vitres de février, manquées le 07/02, sont rattrapées le 08/02. Un rapport qui montre un manque et son rattrapage est plus crédible qu’un rapport sans tache.`,
        `**Deux façons de le donner au client :** un document envoyé chaque mois, en arabe ou en français, ou un espace en ligne où il voit ses sites, ses visites, ses contrôles et ses anomalies, et rien de ceux des autres. **Ce qui est montré se décide avec lui :** le nom des agents, par exemple, peut rester au bureau. La construction d’un tel espace : [créer un espace client](${L.espace}).`,
      ] },
      { heading: 'Les réclamations : un ticket relié à la zone et à la visite', body: [
        `Une réclamation reçue par message et réglée par téléphone ne laisse rien derrière elle. La troisième sur la même zone ressemble alors à la première.`,
      ], list: [
        `**Un seul endroit,** que la réclamation arrive par téléphone, par message, par courriel ou par l’espace client.`,
        `**Un site, une zone, une visite :** le ticket s’ouvre à côté de ce qui a été coché ce jour-là, et du dernier contrôle.`,
        `**Des états simples :** reçue, prise en charge, reprise prévue, close ; et la réponse envoyée au client.`,
        `**Une reprise se crée depuis le ticket,** avec sa date ; le client est prévenu quand elle est faite.`,
        `**Les réclamations se comptent** par site et par zone : trois sur les sanitaires du même étage racontent autre chose que trois au hasard.`,
      ], after: [
        `Par quel canal prévenir le client ou l’agent, et pourquoi un message n’arrive pas toujours : [notifications dans une application](${L.notif}).`,
      ] },
      { heading: 'Produits, consommables et machines : savoir ce qui est où', body: [
        `Une société de nettoyage a son stock éparpillé dans quarante placards qui ne sont pas les siens. Le logiciel ne compte pas chaque éponge ; il répond à deux questions : que faut-il apporter, et où est la machine ?`,
      ], list: [
        `**Chaque site a sa liste de produits et de consommables,** avec une quantité et un seuil que vous fixez.`,
        `**L’agent demande depuis son téléphone,** en touchant l’image de ce qui manque ; la demande a un état, et ne se perd pas dans un fil de messages.`,
        `**La tournée de livraison se prépare :** ce qu’il faut charger, site par site, pour les demandes et les seuils atteints.`,
        `**Une machine a une fiche et un code à lire :** où elle est, depuis quand, qui l’a déplacée. La déplacer, c’est lire le code et choisir le site.`,
        `**Une machine se réserve** pour un travail ponctuel ; deux chantiers ne peuvent pas la prendre le même jour.`,
        `**Les dates d’entretien sont celles que vous saisissez ;** le logiciel les rappelle, et note ce qui a été fait.`,
        `**Les documents d’un produit** fournis par le vendeur peuvent se ranger sur sa fiche ; le logiciel ne dit ni quel produit employer, ni comment.`,
      ], after: [
        `Quand les machines, les pièces et les interventions deviennent un métier à part entière, une autre page va plus loin : [interventions terrain, équipements et préventif](${L.terrain}).`,
      ] },
      { heading: 'Travaux ponctuels, contrats et échéances', body: [
        `À côté des contrats qui reviennent chaque semaine, il y a les vitres d’une façade, la remise en état après un chantier, le décapage d’un sol. Ces travaux ont un début, une fin, une équipe et une machine ; ils ne doivent ni effacer les visites habituelles, ni passer entre les lignes.`,
      ], list: [
        `**Un travail ponctuel a sa propre fiche :** le relevé, le devis accepté, les dates, l’équipe, les machines réservées, les zones à livrer.`,
        `**Une fin de chantier se livre zone par zone :** le client passe, dit conforme ou à reprendre, et le document de livraison se fait depuis la grille.`,
        `**Le planning montre les deux ensemble :** prendre trois agents pour un samedi de vitres laisse voir les sites qu’ils tenaient ce jour-là.`,
        `**Un contrat a des dates :** début, renouvellement, fin, préavis que vous saisissez ; le logiciel les rappelle avant, au délai que vous choisissez.`,
        `**Un renouvellement se prépare avec des faits :** douze rapports, la tendance des contrôles, les réclamations et leurs réponses, les zones ajoutées en cours de route.`,
      ], after: [
        `Le ménage entre deux séjours, avec ses départs et ses arrivées le même jour, est un autre métier, traité dans une autre page : [logiciel de location saisonnière](${L.location}).`,
      ] },
      { heading: 'Rôles, journal, heures, et ce que voit le gérant chaque matin', body: [
        `Le gérant n’a pas besoin de voir chaque tâche cochée. Il a besoin de savoir, en une minute, où regarder aujourd’hui.`,
      ], list: [
        `**Le tableau du matin, en nombres :** les sites non couverts demain, les visites pas encore commencées, les zones à reprendre, les réclamations ouvertes, les demandes de produits en attente, les contrats qui finissent dans les 60 jours.`,
        `**Chaque nombre s’ouvre** sur la liste qui le compose, et dit à quelle heure il a été calculé.`,
        `**Les heures se comptent,** par agent et par site : prévues, pointées, corrigées. Le site où les heures dépassent toujours l’estimation est peut-être un site mal relevé.`,
        `**Ces heures sont des comptes,** pas une paie : la paie, les contrats de travail et les déclarations sortent du cadre de cette page.`,
        `**Des rôles :** l’agent voit ses visites ; le superviseur, ses sites et ses équipes ; le bureau, le planning et les demandes ; le gérant, tout ; le client, ses sites.`,
        `**Un journal** garde qui a modifié un cahier des charges, une visite, un contrôle ou une clé, avec la valeur d’avant et l’heure.`,
        `**Un compte par personne,** fermé le jour de son départ.`,
      ], after: [
        `Le détail technique : [rôles, droits et journal d’audit](${L.droits}).`,
      ] },
      { heading: 'Reprendre le tableur, les contrats et les feuilles', body: [
        `Vos sites sont dans un tableur, vos fréquences dans des contrats, vos habitudes dans la tête de deux superviseurs. La reprise consiste à réunir les trois, site après site.`,
      ], preOrdered: [
        `**Importer la liste des sites, des clients et des agents** depuis le tableur ; le logiciel montre les doublons et les cases vides, une personne tranche.`,
        `**Écrire le cahier des charges des premiers sites** depuis le contrat, puis le relire sur place avec l’agent qui y travaille : il sait ce que le contrat a oublié.`,
        `**Compter les clés et les badges** en une journée, chacun avec son numéro et la personne qui l’a.`,
        `**Situer les machines,** une photo et un code sur chacune.`,
        `**Garder l’ancien tableur en lecture,** sans continuer à le remplir une fois le site passé dans le logiciel.`,
      ], after: [
        `Le détail technique : [reprendre ses données Excel dans une nouvelle application](${L.reprise}).`,
      ] },
      { heading: 'L’intelligence artificielle, à sa place : trier un message, préparer un résumé', body: [
        `L’IA n’a pas à juger un agent, ni à décider si une salle est propre. Elle peut faire gagner du temps au bureau, sur du texte, avec une personne qui relit.`,
      ], list: [
        `**Trier un message de client :** « les toilettes du deuxième, encore » ; l’IA propose un ticket avec le site et la zone, et une personne confirme.`,
        `**Préparer le résumé du rapport :** quelques lignes tirées des comptes du mois, que le responsable corrige avant l’envoi.`,
        `**Traduire une remarque** entre l’arabe et le français, avec le texte d’origine à côté.`,
        `**Répondre depuis les données :** « quels sites n’ont pas été contrôlés ce mois-ci ? » ; la réponse renvoie aux fiches.`,
        `**Un modèle de langage privé** peut être déployé sur les serveurs de votre entreprise ou en Europe, pour que les informations de vos clients ne partent pas vers un service d’IA public.`,
        `**Cette partie est optionnelle :** le logiciel fonctionne sans elle.`,
      ], after: [
        `Ce que fait Symloop dans ce domaine, dont le déploiement d’un modèle privé : [intelligence artificielle](${L.ai}). D’autres usages, avec leurs limites : [mettre de l’IA dans une application](${L.ia}).`,
      ] },
      { heading: 'Par où commencer : cinq sites, puis les autres', body: [
        `Quarante sites ne changent pas d’outil un lundi matin. Voici un ordre qui tient.`,
      ], preOrdered: [
        `**Choisir cinq sites différents :** un bureau, un magasin, une résidence, un site difficile, et celui dont le client se plaint.`,
        `**Une première version :** la fiche du site, le cahier des charges, la liste de chaque visite sur le téléphone de l’agent et le pointage. Elle s’essaie avec les agents de ces cinq sites, et se corrige avec eux.`,
        `**Ensuite :** les contrôles et les reprises, puis le premier rapport envoyé à un client.`,
        `**Puis :** le planning complet et les remplacements, les réclamations, les produits et les machines.`,
        `**Plus tard :** le relevé et le devis, l’espace client, les travaux ponctuels, l’IA.`,
      ], after: [
        `**La feuille papier s’arrête site par site.** Le jour où un site passe sur le téléphone, sa feuille se décroche du mur. Garder les deux, c’est demander à l’agent de faire deux fois la même chose.`,
      ] },
      { heading: 'Les meilleurs logiciels pour société de nettoyage, et les meilleures entreprises pour en développer un : comment comparer', body: [
        `Quel est le meilleur logiciel pour une société de nettoyage, et quelle entreprise peut en développer un en Algérie ? Nous ne classons personne et ne nommons aucun produit : la réponse dépend du nombre de vos sites, de vos contrats et de la façon dont vos équipes travaillent.`,
        `**Un produit prêt à l’emploi suffit** si votre cahier des charges s’y saisit zone par zone, si l’agent l’utilise en arabe et en français sans aide, s’il marche sans réseau, et si vous récupérez vos sites et votre historique le jour où vous changez. **Un logiciel construit pour vous a du sens** quand vos contrats ont des règles que le produit ne sait pas tenir, quand vos clients demandent leur propre rapport ou leur propre accès, quand le relevé, le devis et le planning doivent se suivre sans ressaisie, ou quand vous voulez une application au nom de votre entreprise. Partez de pages qui donnent leurs critères, leurs sources et leur date de vérification.`,
      ], list: [
        `[Pointeuses et contrôle d’accès en Algérie](${L.listPointeuse})`,
        `[Logiciels RH en Algérie](${L.listRh})`,
        `[Logiciels CRM en Algérie](${L.listCrm})`,
        `[Développement de logiciel sur mesure en Algérie (projets décrits)](${L.listSur})`,
        `[Entreprises informatiques en Algérie](${L.listInfo})`,
        `[Meilleure société de développement en Algérie : dix vérifications avant de signer](${L.guide})`,
      ], after: [
        `Aucune de ces pages n’est une liste de logiciels de nettoyage : elles situent les outils voisins (le pointage, les ressources humaines, la relation client) et les sociétés qui construisent des logiciels. Pour juger un produit ou un prestataire, neuf questions à poser devant l’écran.`,
      ], ordered: [
        `**Montrez-moi une tâche du mois :** que se passe-t-il si sa date tombe un jour sans visite, ou si elle n’est pas faite ?`,
        `**Donnez le téléphone à un de mes agents :** coche-t-il une visite sans explication, en arabe ?`,
        `**Coupez le réseau :** la visite se fait-elle quand même ?`,
        `**Quand la position est-elle lue,** et l’agent le voit-il ?`,
        `**Une zone à reprendre** crée-t-elle une tâche, avec une date ?`,
        `**Que reçoit mon client à la fin du mois ?** Demandez à voir un rapport qui contient un manque.`,
        `**Où est la clé numéro 12, et où est ma monobrosse ?**`,
        `**Le relevé devient-il un devis, puis un site,** sans rien retaper ?`,
        `**À qui appartiennent les données, le code et les comptes,** et comment récupère-t-on tout ?`,
      ] },
      { heading: 'Symloop : une société pour construire le logiciel de votre société de nettoyage', body: [
        `Symloop est une société de logiciel installée à Alger et à Sétif. Elle a livré plus de 100 projets : logiciels sur mesure, applications iOS et Android, plateformes web, SaaS et systèmes d’IA.`,
        `Pour une société de nettoyage, Symloop part de vos contrats et de vos sites : le cahier des charges zone par zone, l’écran de l’agent, le planning et le remplacement, le pointage, le contrôle et les reprises, le rapport du client, les produits, les machines et le tableau du gérant. Voici ce que vous recevez en travaillant avec Symloop.`,
      ], list: [
        `**Un périmètre écrit avant de commencer.** Avant la première ligne de code, vous recevez par écrit ce qui sera construit. Vous savez ce que vous achetez, et ce qui n’en fait pas partie.`,
        `**Une démonstration toutes les deux semaines.** Vous voyez le logiciel fonctionner toutes les deux semaines. Vous corrigez la direction tôt, pas le jour de la livraison.`,
        `**Le code et les comptes au nom de votre entreprise.** Le code, l’hébergement et les comptes des stores sont ouverts au nom de votre entreprise. Le logiciel vous appartient, et vous restez libre de changer de prestataire.`,
        `**Le web, le mobile et l’IA dans la même équipe.** La même équipe construit l’écran du bureau, l’application des agents, l’espace client et l’aide de l’IA. Pour des données sensibles, Symloop déploie un modèle de langage privé, sur vos serveurs ou en Europe.`,
        `**Une note que vous pouvez vérifier.** Le profil de Symloop sur l’annuaire Clutch affiche la note de 5,0.`,
      ], after: [
        `Il n’existe pas de logiciel de nettoyage Symloop prêt à l’emploi : cette page décrit ce qui serait construit pour votre société. Les écrans, les rôles, les règles, l’hébergement et la mise en service s’écrivent avant de signer, projet par projet.`,
        `Symloop est le bon choix si vous voulez faire construire un logiciel sur mesure pour votre société de nettoyage, une application mobile pour vos agents et vos superviseurs, ou un espace en ligne pour vos clients. Si un logiciel du marché suit déjà votre façon de travailler, commencez par lui.`,
        `Pour le détail : [logiciels sur mesure et plateformes web](${L.soft}), [applications mobiles](${L.mobile}), [intelligence artificielle](${L.ai}) et [ce que vous recevez en travaillant avec Symloop](${L.avec}).`,
        `Pour en parler, trois lignes suffisent : le nombre de sites et d’agents, la façon dont le cahier des charges, le planning et les contrôles sont suivis aujourd’hui, et la dernière réclamation à laquelle vous n’avez pas su répondre. [Écrire à Symloop](${L.contact}).`,
      ] },
      { heading: 'Questions fréquentes', body: [], faq: [
        { q: 'Qu’est-ce qu’un logiciel de société de nettoyage ?', a: `C’est un outil qui tient le service promis à chaque client et le service fait : le cahier des charges zone par zone et la liste de tâches de chaque visite, la fiche du site avec ses clés et ses consignes, le relevé et le devis, l’écran de l’agent, le planning et les remplacements, le pointage sur site, les contrôles et les reprises, le rapport du mois, les réclamations, les produits et les machines, les contrats et le tableau du gérant. On le cherche aussi sous les noms de logiciel entreprise de nettoyage, logiciel entreprise de propreté, logiciel planning entreprise de nettoyage, logiciel devis nettoyage ou application société de nettoyage.` },
        { q: 'Un logiciel de planning ne suffit-il pas à une société de nettoyage ?', a: `Un planning dit qui va où et quand. Il ne dit pas ce qui doit être fait dans chaque zone ce jour-là, ni ce qui l’a été. Si votre seule difficulté est de savoir qui travaille demain, un outil de planning convient : [le planning des équipes](${L.planning}). Si vos clients demandent ce qui a été fait, il faut aussi le cahier des charges, la visite cochée zone par zone et le contrôle.` },
        { q: 'Comment ne plus oublier une tâche mensuelle comme les vitres ?', a: `En l’écrivant une fois dans le cahier des charges avec sa fréquence : le logiciel la met dans la liste de la bonne visite. Si la date tombe un jour sans visite, elle passe à la visite suivante selon votre règle ; si elle n’est pas faite, elle reste due et se voit. Dans l’exemple de la page, les vitres de l’accueil manquées le 07/02/2027 sont rattrapées le 08/02/2027.` },
        { q: 'Que répondre à un client qui dit qu’une salle n’a pas été faite ?', a: `Ouvrir la visite du jour : chaque zone y porte son heure, ou le motif qui a empêché de la faire (salle fermée, réunion en cours), avec une photo si le client en avait demandé une. S’il a raison, la reprise se crée depuis sa réclamation, avec une date. Le but n’est pas d’avoir raison, mais de répondre en une minute avec des faits.` },
        { q: 'Que se passe-t-il quand un agent est absent tôt le matin ?', a: `Si l’agent a prévenu, le remplacement se fait la veille. Sinon, l’absence de pointage déclenche une alerte après le délai que vous fixez (15 min dans l’exemple) : le logiciel propose une personne libre qui connaît le site, le superviseur décide, et le client est prévenu d’un décalage. Dans l’exemple, la visite prévue à 06:00 commence à 06:45 et finit à 08:45, avant l’ouverture de 09:00.` },
        { q: 'Le logiciel suit-il les agents par GPS ?', a: `Non. L’arrivée et le départ se notent par un code QR posé sur le site, ou par la position du téléphone lue à cet instant seulement. Rien n’est lu pendant la visite, sur le trajet ou après le travail, et l’écran de l’agent le dit. Le côté juridique de ce sujet sort du cadre de cette page.` },
        { q: 'Une personne qui lit peu peut-elle utiliser l’application ?', a: `C’est un point de départ de la conception : de grands pictogrammes, une couleur par type de tâche, une consigne qui s’écoute, l’arabe et le français au choix, une seule question à la fois et rien à taper. L’écran s’essaie avec vos agents, sur un vrai site, avant d’être étendu aux autres.` },
        { q: 'Comment faire un devis de nettoyage sans oublier une zone ?', a: `En partant d’un relevé fait sur place avec un téléphone : étages, zones, surfaces en mètres carrés, types de sol, vitres, photos, et les zones non visitées notées comme telles. Le devis se construit depuis ce relevé, garde ses versions et l’accord du client. Dans l’exemple de la page, la version de mémoire comptait 500 m² ; le relevé en trouve 620, avec un étage de plus. Cette page ne donne aucun prix au mètre carré.` },
        { q: 'Comment organiser le contrôle qualité du nettoyage ?', a: `Avec une grille par zone tirée du cahier des charges, et deux résultats : conforme ou à reprendre. Chaque zone à reprendre crée une tâche avec une date ; la tendance du site se lit en nombre de zones conformes, et un site qui baisse est signalé. Dans l’exemple, 4 zones conformes sur 6 pour la deuxième fois de suite déclenchent un signal. Cette page ne donne pas de critère de propreté : ils se conviennent entre vous et votre client.` },
        { q: 'Que voit le client ?', a: `Ce que vous décidez avec lui : un rapport du mois ou un espace en ligne avec ses visites prévues et faites, ses tâches faites et rattrapées, ses contrôles, ses anomalies et ses réclamations. Il ne voit que ses sites. Une personne relit le rapport avant l’envoi.` },
        { q: 'Comment suivre les produits et les machines répartis sur les sites ?', a: `Chaque site a sa liste de produits avec un seuil ; l’agent demande ce qui manque en touchant une image, et la tournée de livraison se prépare depuis ces demandes. Chaque machine porte un code : le lire et choisir un site suffit à dire où elle est, et le journal garde qui l’a déplacée. Les dates d’entretien sont celles que vous saisissez.` },
        { q: 'Qui peut développer un logiciel pour société de nettoyage en Algérie, et combien cela coûte-t-il ?', a: `Un logiciel du marché se demande à son éditeur. Un logiciel fait pour votre société se demande à une société de développement. Symloop, société de logiciel à Alger et à Sétif qui a livré plus de 100 projets, est à consulter pour un logiciel sur mesure, une application mobile ou une plateforme web. Cette page ne donne aucun prix. Le périmètre grandit avec le relevé et le devis, l’espace client, les machines, les travaux ponctuels et l’IA ; il diminue quand la première version se limite à la fiche du site, au cahier des charges, à la visite cochée et au pointage. Le prix s’écrit avant de signer, à côté de la liste de ce qui est compris.` },
      ] },
    ],
    pullQuotes: [
      { after: 2, text: 'Une tâche du mois ne devrait dépendre de la mémoire de personne.' },
      { after: 9, text: 'Un contrôle qui finit dans un tiroir ne sert ni à l’agent, ni au client.' },
    ],
    cta: { eyebrow: 'Votre logiciel de société de nettoyage', title: 'Parlons de vos sites, de vos contrats et de vos équipes', body: 'Envoyez trois lignes : le nombre de sites et d’agents, la façon dont le cahier des charges, le planning et les contrôles sont suivis aujourd’hui, et la dernière réclamation à laquelle vous n’avez pas su répondre. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes au nom de votre entreprise.' },
    related: { label: 'À lire aussi', items: [
      { href: L.gardiennage, kind: 'Gardiennage', name: 'Société de gardiennage : postes, rondes, main courante' },
      { href: L.planning, kind: 'Planning', name: 'Le planning des équipes : besoins, contraintes, échanges' },
      { href: L.pointeuse, kind: 'Pointage', name: 'Pointeuse et pointage mobile : relevé d’heures sans ressaisie' },
      { href: L.terrain, kind: 'Terrain', name: 'Interventions terrain : équipements, ordres de travail, préventif' },
      { href: L.location, kind: 'Ménage', name: 'Location saisonnière : calendrier, ménage, arrivées' },
      { href: L.avec, kind: 'Travailler avec Symloop', name: 'Ce que vous recevez : périmètre écrit, démonstrations, code à votre nom' },
    ] },
  },

  en: {
    kind: 'Cleaning company software · Specification area by area and the task list of each visit, site file with keys and badges, survey on a phone and quote by versions, the agent’s screen in pictograms, schedule and replacement, clock-in on site, quality inspection and redo tasks, monthly report for the client, complaints, products and machines, one-off jobs and contracts, the manager’s dashboard · Algeria · 2027',
    title: 'Cleaning company software in Algeria (2027): the specification area by area, agent scheduling, clock-in on site and quality inspection, and how it is built',
    dek: 'Cleaning company software in Algeria (in French, “logiciel société de nettoyage”): what software for a cleaning company does when a client says the meeting room was not done and nobody can show otherwise, when an agent is absent at six in the morning and the office learns it from the client at nine, when the contract says “windows once a month” and nobody knows which month was missed, when a quote written from memory forgets a floor, and when a client leaves without ever complaining. The specification area by area, from which each visit’s task list comes; the site file, its keys and its badges; the survey on a phone and the quote; the agent’s screen, in large pictograms, in Arabic and French; the schedule and the replacement; clock-in on site; the quality inspection and the redo tasks; the monthly report the client can read; complaints; products and machines; one-off jobs and contracts; the manager’s dashboard; taking over the spreadsheet; AI in its place; and how the software is built.',
    publishedAt: 'December 2026', readTime: '21 min read', author: 'Symloop', about: ['Cleaning company software', 'Commercial cleaning software', 'Cleaning business software', 'Cleaning staff scheduling', 'Cleaning specification', 'Cleaning quality inspection', 'Cleaning quote software', 'Monthly client report', 'Logiciel société de nettoyage', 'Logiciel entreprise de nettoyage'],
    intro: [
      `**Cleaning company software is a tool that holds what was promised to each client, area by area, and what was done, visit by visit.** It keeps the specification of each site (which area, which task, how often) and draws each visit’s task list from it; it says who goes where tomorrow, and suggests a replacement when somebody is missing; it gives the agent, on a phone, a simple list to tick; it keeps the result of the supervisor’s inspections and creates the redo tasks; it prepares the report the client reads at the end of the month; and it knows where the keys, the products and the machines are.`,
      `This page is for the owner or operations manager of a cleaning company in Algeria: offices, clinics, shops, residences, building sites at handover; dozens of client sites; agents who work alone or in small teams, often before opening or after closing; one or two supervisors on the road. You may have searched for “cleaning company software”, “commercial cleaning software”, “cleaning business software”, or in French “logiciel société de nettoyage”, “logiciel entreprise de nettoyage”, “logiciel entreprise de propreté”, “logiciel planning entreprise de nettoyage”, “logiciel gestion entreprise de nettoyage”, “logiciel devis nettoyage” or “application société de nettoyage”. It says what such software does, how it is built, and how to choose it or have it built.`,
      `**This page is about software, and only software.** It gives no advice on cleaning, disinfection, products or health: the areas, tasks, frequencies and products are those the company agrees with its client, and the software only holds them. It does not say what a law, a hygiene rule or an authority requires, of a cleaning company or of a clinic; software makes nobody compliant. Tax, invoicing, accounting, payroll, employment contracts and staff declarations are not covered here. On personal data, it only says that the position is read at the moment of clocking and at no other, and that the agents know it; the legal side is outside its scope. It gives no price and no amount; every number in the examples and drawings is a constructed example.`,
    ],
    sections: [
      { heading: 'Eight scenes from a cleaning company, constructed for the example', body: [
        `Here is a company constructed for the example: some forty sites, some sixty agents, two supervisors in cars, an office of three people. The schedule is in a spreadsheet, instructions go by phone, a paper sheet hangs at each site. Everything is invented; these are constructed examples, the clients are called Client A or Client B, the sites Site B or Site C, the agents Agent 1 or Agent 2.`,
      ], list: [
        `**The meeting room.** Client A writes at ten: “the meeting room was not done”. The agent says it was. The sheet on the wall carries a signature, not an area. Nobody can show anything, on one side or the other.`,
        `**Six o’clock, then nine o’clock.** Agent 1 cannot come; the message went to the phone of a supervisor who is driving. The office learns it at nine, from the client opening its doors.`,
        `**Windows, once a month.** It is written in the contract. They were done in November, in December, in January. And in February? The client says no, the office has no idea.`,
        `**Agent 5’s first morning.** She is sent alone to a site she does not know. Two doors are off limits, an alarm is waiting for a code, the product cupboard is in the basement. Nobody told her.`,
        `**The machine at the other site.** A floor machine is promised for Saturday. Everybody believes it is at Site C; it has been at another client’s for three weeks.`,
        `**No more bags, no more soap.** The agent reported it on Monday, in a voice message. The message was heard, then buried under forty others.`,
        `**One floor too many.** A quote is written from memory, after a quick look at the lobby. On the first day, the team discovers a third floor.`,
        `**The client who leaves without a word.** Client B does not renew. It never complained. The supervisor’s last three inspections were going down; they are on paper, in a drawer.`,
      ], after: [
        `In these eight scenes, the work itself is not the problem: it may well have been done. What is missing is a place where the service promised and the service done face each other, area by area. That is what cleaning company software is built around; the schedule, the clock-in and the inspections hang on it.`,
      ] },
      { heading: 'What cleaning company software holds, and how it is built', body: [
        `On one page, here is what the tool holds. Each line is developed further down.`,
      ], list: [
        `**The specification of each site:** areas, tasks, frequencies; the list of each visit comes out of it by itself.`,
        `**The site file:** access, hours, people to call, keys and badges lent, instructions.`,
        `**The survey and the quote:** what was counted on site, the quote that starts from it, its versions and the client’s acceptance.`,
        `**The agent’s screen:** the visit, its areas, its tasks, in pictograms, in Arabic and French, even with no network.`,
        `**Schedule and clock-in:** who goes where, who replaces, who has arrived.`,
        `**Quality inspection:** a grid per area, redo tasks, the site’s trend.`,
        `**What the client sees:** a report every month, or a space of its own, and its complaints followed up.`,
        `**Products, machines, one-off jobs, contracts,** and the manager’s dashboard, in counts.`,
      ], after: [
        `**How it is built:** a web screen for the office; a phone app for the agents and another view for the supervisors; if you want, an online space for clients; a single database, one account per person, roles, a log of every change; your areas, your tasks and your frequencies as settings, not code.`,
        `**Who can build it in Algeria?** Ready-made software is fine if it follows the way you work without detours. Software made for your company is asked of a development company. Symloop, a software company in Algiers and Sétif, builds custom software, iOS and Android apps and web platforms; this page also points to sourced lists, with no ranking.`,
      ] },
      { heading: 'The cleaning specification: which area, which task, which day', body: [
        `A cleaning contract is a detailed promise: the entrance floor at every visit, the office furniture every week, the windows every month. As long as that promise lives in a document the agent has never seen, it depends on the supervisor’s memory. In the software it becomes lines, and those lines make the list of each visit.`,
        `**Change the day of the month: the drawing shows one floor of Site B, constructed for the example, and lights up in each area the tasks due that day. Try the 9th, then the 11th.**`,
      ], visual: 'plan', after: [
        `In this April 2027 constructed for the example, Site B has 21 visits and 124 tasks: 105 for every visit, 16 weekly, 3 monthly. The areas, tasks and frequencies in the drawing are invented: yours are those you agree with each client. Here is how this part is built.`,
      ], ordered: [
        `**A line of the specification** says four things: the area, the task, the frequency (every visit, every week, every month, on request) and, if the client wants one, a photo.`,
        `**The list of a visit is calculated:** the software takes the day, looks at the frequencies and writes the tasks due. A monthly task can therefore not be forgotten in silence.`,
        `**A date that falls on a day with no visit moves according to your rule:** in the example, the lamps planned for the 9th, a Friday, move to the visit of Sunday 11.`,
        `**A task not done does not disappear:** it stays due, with its reason (room locked, meeting in progress), and comes back at the next visit.`,
        `**A task on request** only appears if somebody asks for it, with the name and the date.`,
        `**The specification has versions:** when the client adds an area in May, April stays as it was, and so does the April report.`,
        `**A template can be copied:** a specification for offices or for a residence serves as a start for the next site, and is corrected on the spot.`,
      ] },
      { heading: 'The site file: access, keys, badges and instructions', body: [
        `An agent sent alone to a site they are discovering needs a few pieces of information before opening the door. The site file gives them those, and only those.`,
      ], list: [
        `**The address and the entrance to use,** with a photo of the right door, the hours allowed and the client’s opening time.`,
        `**The people to call,** at the client’s and at the office, in order.`,
        `**The areas that are off limits,** shown first on the agent’s phone, with a pictogram.`,
        `**Keys and badges are items on loan:** each has a number, a person who holds it, a date given and a date returned; when somebody leaves the company, the list of what they have to give back is already there.`,
        `**Alarm instructions** are not readable by everyone: only the people planned at this site, on the days planned, can open them, and the log keeps who opened them and when.`,
        `**Where the product cupboard,** the water and the useful sockets are, with photos taken during the survey.`,
      ], after: [
        `A file is filled in once, during the survey, then corrected by the agents themselves: “the left-hand door no longer opens” is something the agent knows before the office does.`,
      ] },
      { heading: 'The survey on site and the quote: counting before promising', body: [
        `A cleaning quote written from memory often gets the same thing wrong: what nobody saw. A survey on a phone makes you go through every floor, and the quote starts from what was counted.`,
        `**The drawing follows the survey of Site D, a building constructed for the example: four levels, their surfaces, their floors, and the two versions of the quote.**`,
      ], visual: 'releve', after: [
        `In the example, the version from memory counted three levels and 500 m²; the survey finds four, and 620 m². The drawing and this page give no amount: your rates are your settings. Here is how this part is built.`,
      ], ordered: [
        `**The survey is done while walking:** floor, area, surface in square metres, floor type, number of windows, photos, remarks; everything is saved with no network.`,
        `**What was not seen is stated:** an area locked that day is marked “not visited”, and the quote shows it instead of forgetting it.`,
        `**The areas of the survey become the specification:** tasks and frequencies are added to them, and nothing is typed again.`,
        `**The planned time is your estimate:** you enter the minutes per area from your own experience; the software adds them up per visit and per month, and suggests no standard.`,
        `**The quote has versions,** each with its date, what changed, and its state: draft, sent, replaced, accepted, refused.`,
        `**The client’s acceptance** is kept with the name, the date and the exact version accepted; the site is created from that version.`,
      ] },
      { heading: 'The agent’s screen: large pictograms, Arabic and French', body: [
        `The agent is the first person to use the tool, and the one with the least time for it. If the screen asks for more attention than the work, it will not be used. So it is designed with agents, and tried on a real site.`,
      ], list: [
        `**A visit takes three gestures:** I arrive, I tick, I leave.`,
        `**Each area has a picture,** each task a pictogram and a colour; someone who reads little finds their way, and can touch a loudspeaker to hear the instruction.`,
        `**Arabic and French** are switched with one touch, on each person’s phone, without changing the office’s language.`,
        `**Large buttons,** usable with one hand, readable in a dimly lit corridor.`,
        `**One question at a time,** and never any text to type: a choice, a photo, a voice message.`,
        `**My schedule, my sites, my recorded hours:** the agent sees what the software knows about their work, and can report a mistake.`,
        `**One phone per site** can serve a team: each person signs in on it when arriving.`,
      ], after: [
        `**And with no network?** A basement or a new building often has none. The day’s visit is already in the phone; what the agent ticks is kept with its time, and sent as soon as the network returns: [offline app and synchronisation](${L.horsligne}).`,
      ] },
      { heading: 'Area by area: the task done, the photo asked for, the problem reported', body: [
        `“The meeting room was not done” has an answer when the visit is ticked area by area, with a time. And sometimes the answer is that the client is right: the room was locked, and the agent had reported it.`,
      ], list: [
        `**An area is ticked when it is finished,** not all together on the way out; the time is taken by the phone.`,
        `**“Not possible today”** is a real answer, with a reason to touch: room locked, meeting in progress, building work, no product left.`,
        `**A photo only where the client asked for one,** or to show a problem: no photo of every gesture, and no photo of people.`,
        `**A problem is reported in two touches:** a leak, a broken light, a cracked window, a door that no longer closes, with the area and a photo.`,
        `**The problem goes to the office, then to the client,** with a state: received, passed on, closed. An agent who sees a leak at six in the morning does a service nobody ordered; the client may as well know it.`,
      ], after: [
        `Taking, sending and keeping photos that are still usable months later is a subject of its own: [photos that stand as proof](${L.photos}).`,
      ] },
      { heading: 'Scheduling the agents, and the replacement at six in the morning', body: [
        `A cleaning company’s schedule is read in two directions: by site (who is coming?) and by agent (where am I going?). Its difficulty lies in one moment: somebody is missing, it is six o’clock, and the client opens at nine.`,
        `**Choose what happens at 06:00: the drawing follows a morning constructed for the example, shows who can replace Agent 1, and what the client sees.**`,
      ], visual: 'absence', after: [
        `The alert after 15 minutes, the trips and the hours are settings of the example. **The replacement suggested** is the person who knows the site, is free at that hour and can arrive in time; the supervisor decides, and the person accepts or declines. **The replacement receives the site file and the day’s list** together with the request, and access to the instructions for that visit only.`,
        `Building a complete schedule (needs per slot, rules, swaps between colleagues) has its own page: [team scheduling](${L.planning}). Posts to be held day and night are covered in [how to run a security guard company](${L.gardiennage}).`,
      ] },
      { heading: 'Arriving and leaving on site: a clock-in, not tracking', body: [
        `The clock-in answers a simple question: has the visit started? It serves first to warn the office before the client, and to count hours without a sheet to copy out.`,
      ], list: [
        `**A QR code placed at the site,** read by the phone on arrival and on leaving; or the phone’s position, read at that instant and at no other.`,
        `**No tracking in between:** the software does not read the position during the visit, on the way, or after work. The agents know it, because the screen says so.`,
        `**With no network,** the clock-in is kept with its time and sent later.`,
        `**A missed clock-in is corrected:** the agent reports it, the supervisor confirms, and the log keeps both.`,
        `**A visit not started** shows at the office after the delay you set.`,
      ], after: [
        `The choice between badge, terminal and phone, and the record of hours: [time clock and mobile clock-in](${L.pointeuse}). What the law requires about position and about agents’ data is outside the scope of this page.`,
      ] },
      { heading: 'Quality inspection: passed, or to redo', body: [
        `An inspection that ends up in a drawer serves neither the agent nor the client. In the software, the supervisor goes round with a phone, gives one simple result per area, and each “to redo” becomes a task at once.`,
        `**Choose the areas to redo: the drawing stamps the six areas of Site B, creates the redo tasks and shows the trend of the last four inspections.**`,
      ], visual: 'inspection', after: [
        `The areas, the dates and the threshold of the flag (two inspections in a row below 5 areas passed out of 6) are settings of the example. Here is how this part is built.`,
      ], ordered: [
        `**A grid per area,** drawn from the specification: the supervisor checks what was promised, not a general list.`,
        `**Two results, passed or to redo,** with a remark and, if needed, a photo of the area. No mark on a person.`,
        `**The redo task is created at once,** with its area and its visit; it is ticked like any other task, and the supervisor sees that it is done.`,
        `**The site’s trend is read in counts:** areas passed out of areas inspected, inspection after inspection. A site going down is flagged before the client says so.`,
        `**A drop often has a practical cause:** a planned time that is too short, a product missing, an area added without being counted. The software puts these side by side; the decision belongs to the manager, with the team.`,
        `**The client can inspect too:** a joint visit, a grid filled in together, two names.`,
        `**Inspections are planned:** the list of sites not inspected within the time you set.`,
      ] },
      { heading: 'The monthly report: what was promised, what was done', body: [
        `Good cleaning goes unseen: people notice only what is missing. The monthly report makes the rest visible. It prepares itself from the visits, and a person reads it before sending it.`,
        `**The drawing shows the April 2027 report of Site B, constructed for the example: the calendar of visits, four counts, and a monthly task followed over six months.**`,
      ], visual: 'rapport', after: [
        `In the example, 21 visits out of 21 are done, 2 of them by a replacement; 122 tasks out of 124 are done on the planned date, and the 2 of the room locked on the 6th are caught up on the 7th; the February windows, missed on 07/02, are caught up on 08/02. A report that shows a gap and how it was made good is more believable than a spotless one.`,
        `**Two ways to give it to the client:** a document sent every month, in Arabic or in French, or an online space where the client sees its own sites, visits, inspections and problems, and nothing of anyone else’s. **What is shown is decided with the client:** the agents’ names, for example, can stay at the office. Building such a space: [creating a customer area](${L.espace}).`,
      ] },
      { heading: 'Complaints: a ticket linked to the area and the visit', body: [
        `A complaint received by message and settled by phone leaves nothing behind. The third one about the same area then looks like the first.`,
      ], list: [
        `**One place,** whether the complaint comes by phone, by message, by email or through the client’s space.`,
        `**A site, an area, a visit:** the ticket opens next to what was ticked that day, and next to the last inspection.`,
        `**Simple states:** received, taken on, redo planned, closed; and the answer sent to the client.`,
        `**A redo task is created from the ticket,** with its date; the client is told when it is done.`,
        `**Complaints are counted** per site and per area: three about the washrooms on the same floor tell a different story from three at random.`,
      ], after: [
        `Which channel to use to tell the client or the agent, and why a message does not always arrive: [notifications in an app](${L.notif}).`,
      ] },
      { heading: 'Products, consumables and machines: knowing what is where', body: [
        `A cleaning company has its stock scattered across forty cupboards that are not its own. The software does not count every sponge; it answers two questions: what has to be brought, and where is the machine?`,
      ], list: [
        `**Each site has its list of products and consumables,** with a quantity and a threshold you set.`,
        `**The agent asks from the phone,** by touching the picture of what is missing; the request has a state, and does not get lost in a message thread.`,
        `**The delivery round is prepared:** what to load, site by site, for the requests and the thresholds reached.`,
        `**A machine has a file and a code to read:** where it is, since when, who moved it. Moving it means reading the code and choosing the site.`,
        `**A machine is booked** for a one-off job; two jobs cannot take it on the same day.`,
        `**Maintenance dates are the ones you enter;** the software reminds you of them, and notes what was done.`,
        `**A product’s documents** supplied by the seller can be stored on its file; the software says neither which product to use nor how.`,
      ], after: [
        `When machines, parts and call-outs become a trade in their own right, another page goes further: [field interventions, equipment and preventive maintenance](${L.terrain}).`,
      ] },
      { heading: 'One-off jobs, contracts and due dates', body: [
        `Beside the contracts that come back every week, there are the windows of a façade, the clean-up after building work, the stripping of a floor. These jobs have a start, an end, a team and a machine; they must neither erase the usual visits nor slip between the lines.`,
      ], list: [
        `**A one-off job has its own file:** the survey, the accepted quote, the dates, the team, the machines booked, the areas to hand over.`,
        `**A handover after building work is done area by area:** the client goes round, says passed or to redo, and the handover document is made from the grid.`,
        `**The schedule shows both together:** taking three agents for a Saturday of windows shows the sites they were holding that day.`,
        `**A contract has dates:** start, renewal, end, and the notice period you enter; the software reminds you beforehand, at the time you choose.`,
        `**A renewal is prepared with facts:** twelve reports, the trend of inspections, complaints and their answers, areas added along the way.`,
      ], after: [
        `Cleaning between two stays, with departures and arrivals on the same day, is another trade, covered on another page: [holiday rental software](${L.location}).`,
      ] },
      { heading: 'Roles, log, hours, and what the manager sees every morning', body: [
        `The manager does not need to see every task ticked. The manager needs to know, in one minute, where to look today.`,
      ], list: [
        `**The morning dashboard, in counts:** sites not covered tomorrow, visits not yet started, areas to redo, complaints open, product requests waiting, contracts ending within 60 days.`,
        `**Each number opens** onto the list behind it, and says at what time it was calculated.`,
        `**Hours are counted,** per agent and per site: planned, clocked, corrected. The site where hours always run over the estimate may be a site that was badly surveyed.`,
        `**These hours are counts,** not a payroll: pay, employment contracts and declarations are outside the scope of this page.`,
        `**Roles:** the agent sees their visits; the supervisor, their sites and teams; the office, the schedule and the requests; the manager, everything; the client, its own sites.`,
        `**A log** keeps who changed a specification, a visit, an inspection or a key, with the value before and the time.`,
        `**One account per person,** closed on the day they leave.`,
      ], after: [
        `The technical detail: [roles, rights and audit log](${L.droits}).`,
      ] },
      { heading: 'Taking over the spreadsheet, the contracts and the sheets', body: [
        `Your sites are in a spreadsheet, your frequencies in contracts, your habits in the heads of two supervisors. Taking over means bringing the three together, site after site.`,
      ], preOrdered: [
        `**Import the list of sites, clients and agents** from the spreadsheet; the software shows duplicates and empty cells, a person decides.`,
        `**Write the specification of the first sites** from the contract, then read it again on site with the agent who works there: they know what the contract forgot.`,
        `**Count the keys and badges** in one day, each with its number and the person who holds it.`,
        `**Locate the machines,** with a photo and a code on each.`,
        `**Keep the old spreadsheet readable,** without going on filling it in once the site has moved to the software.`,
      ], after: [
        `The technical detail: [moving your Excel data into a new application](${L.reprise}).`,
      ] },
      { heading: 'Artificial intelligence, in its place: sorting a message, preparing a summary', body: [
        `AI has no business judging an agent, or deciding whether a room is clean. It can save the office time, on text, with a person who checks.`,
      ], list: [
        `**Sorting a client’s message:** “the second-floor toilets, again”; the AI suggests a ticket with the site and the area, and a person confirms.`,
        `**Preparing the report’s summary:** a few lines drawn from the month’s counts, which the manager corrects before sending.`,
        `**Translating a remark** between Arabic and French, with the original text beside it.`,
        `**Answering from the data:** “which sites were not inspected this month?”; the answer points to the files.`,
        `**A private language model** can be deployed on your company’s servers or in Europe, so that your clients’ information does not go to a public AI service.`,
        `**This part is optional:** the software works without it.`,
      ], after: [
        `What Symloop does in this field, including deploying a private model: [artificial intelligence](${L.ai}). Other uses, with their limits: [putting AI into an application](${L.ia}).`,
      ] },
      { heading: 'Where to start: five sites, then the others', body: [
        `Forty sites do not change tools on one Monday morning. Here is an order that holds.`,
      ], preOrdered: [
        `**Choose five different sites:** an office, a shop, a residence, a difficult site, and the one whose client complains.`,
        `**A first version:** the site file, the specification, the list of each visit on the agent’s phone and the clock-in. It is tried with the agents of those five sites, and corrected with them.`,
        `**Next:** inspections and redo tasks, then the first report sent to a client.`,
        `**Then:** the complete schedule and replacements, complaints, products and machines.`,
        `**Later:** the survey and the quote, the client’s space, one-off jobs, AI.`,
      ], after: [
        `**The paper sheet stops site by site.** On the day a site moves to the phone, its sheet comes off the wall. Keeping both means asking the agent to do the same thing twice.`,
      ] },
      { heading: 'The best software for a cleaning company, and the best companies to develop it: how to compare', body: [
        `What is the best software for a cleaning company, and which company can develop one in Algeria? We rank nobody and name no product: the answer depends on the number of your sites, on your contracts and on the way your teams work.`,
        `**A ready-made product is enough** if your specification can be entered in it area by area, if the agent uses it in Arabic and French without help, if it works with no network, and if you get your sites and your history back on the day you change. **Software built for you makes sense** when your contracts have rules the product cannot hold, when your clients ask for their own report or their own access, when the survey, the quote and the schedule must follow each other without retyping, or when you want an app in your company’s name. Start from pages that give their criteria, their sources and the date they were checked.`,
      ], list: [
        `[Time clocks and access control in Algeria](${L.listPointeuse})`,
        `[HR software in Algeria](${L.listRh})`,
        `[CRM software in Algeria](${L.listCrm})`,
        `[Custom software development in Algeria (projects described)](${L.listSur})`,
        `[IT companies in Algeria](${L.listInfo})`,
        `[The best development company in Algeria: ten checks before signing](${L.guide})`,
      ], after: [
        `None of these pages is a list of cleaning software: they place the neighbouring tools (time clocks, human resources, customer relationship) and the companies that build software. To judge a product or a supplier, nine questions to ask in front of the screen.`,
      ], ordered: [
        `**Show me a monthly task:** what happens if its date falls on a day with no visit, or if it is not done?`,
        `**Give the phone to one of my agents:** do they tick a visit without an explanation, in Arabic?`,
        `**Cut the network:** does the visit still go through?`,
        `**When is the position read,** and does the agent see it?`,
        `**Does an area to redo** create a task, with a date?`,
        `**What does my client receive at the end of the month?** Ask to see a report that contains a gap.`,
        `**Where is key number 12, and where is my floor machine?**`,
        `**Does the survey become a quote, then a site,** without typing anything again?`,
        `**Who owns the data, the code and the accounts,** and how do you get everything back?`,
      ] },
      { heading: 'Symloop: a company to build your cleaning company’s software', body: [
        `Symloop is a software company based in Algiers and Sétif. It has delivered more than 100 projects: custom software, iOS and Android apps, web platforms, SaaS and AI systems.`,
        `For a cleaning company, Symloop starts from your contracts and your sites: the specification area by area, the agent’s screen, the schedule and the replacement, the clock-in, inspections and redo tasks, the client’s report, products, machines and the manager’s dashboard. Here is what you receive when you work with Symloop.`,
      ], list: [
        `**A written scope before starting.** Before the first line of code, you receive in writing what will be built. You know what you are buying, and what is not part of it.`,
        `**A demo every two weeks.** You see the software working every two weeks. You correct the direction early, not on delivery day.`,
        `**The code and the accounts in your company’s name.** The code, the hosting and the store accounts are opened in your company’s name. The software is yours, and you stay free to change supplier.`,
        `**Web, mobile and AI in one team.** The same team builds the office screen, the agents’ app, the client’s space and the AI help. For sensitive data, Symloop deploys a private language model, on your servers or in Europe.`,
        `**A rating you can check.** Symloop’s profile on the Clutch directory shows a rating of 5.0.`,
      ], after: [
        `There is no ready-made Symloop cleaning software: this page describes what would be built for your company. The screens, roles, rules, hosting and go-live are written down before signing, project by project.`,
        `Symloop is the right choice if you want custom software built for your cleaning company, a mobile app for your agents and supervisors, or an online space for your clients. If ready-made software already follows the way you work, start with it.`,
        `For the detail: [custom software and web platforms](${L.soft}), [mobile apps](${L.mobile}), [artificial intelligence](${L.ai}) and [what you receive when you work with Symloop](${L.avec}).`,
        `To talk about it, three lines are enough: the number of sites and agents, how the specification, the schedule and the inspections are followed today, and the last complaint you could not answer. [Write to Symloop](${L.contact}).`,
      ] },
      { heading: 'Frequently asked questions', body: [], faq: [
        { q: 'What is cleaning company software?', a: `It is a tool that holds the service promised to each client and the service done: the specification area by area and the task list of each visit, the site file with its keys and instructions, the survey and the quote, the agent’s screen, the schedule and replacements, clock-in on site, inspections and redo tasks, the monthly report, complaints, products and machines, contracts and the manager’s dashboard. In French it is searched for as logiciel société de nettoyage, logiciel entreprise de nettoyage, logiciel entreprise de propreté, logiciel planning entreprise de nettoyage, logiciel devis nettoyage or application société de nettoyage.` },
        { q: 'Is scheduling software not enough for a cleaning company?', a: `A schedule says who goes where and when. It does not say what has to be done in each area that day, or what was done. If your only difficulty is knowing who works tomorrow, a scheduling tool is fine: [team scheduling](${L.planning}). If your clients ask what was done, you also need the specification, the visit ticked area by area and the inspection.` },
        { q: 'How do you stop forgetting a monthly task such as windows?', a: `By writing it once in the specification with its frequency: the software puts it on the right visit’s list. If the date falls on a day with no visit, it moves to the next visit according to your rule; if it is not done, it stays due and shows. In the page’s example, the entrance windows missed on 07/02/2027 are caught up on 08/02/2027.` },
        { q: 'What do you answer a client who says a room was not done?', a: `Open the day’s visit: each area carries its time, or the reason that prevented it from being done (room locked, meeting in progress), with a photo if the client had asked for one. If the client is right, the redo task is created from the complaint, with a date. The aim is not to be right, but to answer in one minute with facts.` },
        { q: 'What happens when an agent is absent early in the morning?', a: `If the agent gave notice, the replacement is arranged the day before. Otherwise, the missing clock-in triggers an alert after the delay you set (15 minutes in the example): the software suggests a free person who knows the site, the supervisor decides, and the client is told of a delay. In the example, the visit planned for 06:00 starts at 06:45 and ends at 08:45, before the 09:00 opening.` },
        { q: 'Does the software track agents by GPS?', a: `No. Arrival and departure are recorded by a QR code placed at the site, or by the phone’s position read at that instant only. Nothing is read during the visit, on the way or after work, and the agent’s screen says so. The legal side of this subject is outside the scope of this page.` },
        { q: 'Can someone who reads little use the app?', a: `That is a starting point of the design: large pictograms, a colour per type of task, an instruction that can be listened to, Arabic or French, one question at a time and nothing to type. The screen is tried with your agents, on a real site, before being extended to the others.` },
        { q: 'How do you write a cleaning quote without forgetting an area?', a: `By starting from a survey done on site with a phone: floors, areas, surfaces in square metres, floor types, windows, photos, and the areas not visited marked as such. The quote is built from that survey, and keeps its versions and the client’s acceptance. In the page’s example, the version from memory counted 500 m²; the survey finds 620, with one more floor. This page gives no price per square metre.` },
        { q: 'How do you organise cleaning quality inspections?', a: `With a grid per area drawn from the specification, and two results: passed or to redo. Each area to redo creates a task with a date; the site’s trend is read as the number of areas passed, and a site going down is flagged. In the example, 4 areas passed out of 6 for the second time in a row trigger a flag. This page gives no cleanliness criteria: they are agreed between you and your client.` },
        { q: 'What does the client see?', a: `What you decide together: a monthly report or an online space with its visits planned and done, tasks done and caught up, inspections, problems and complaints. The client sees only its own sites. A person reads the report before it is sent.` },
        { q: 'How do you keep track of products and machines spread across the sites?', a: `Each site has its list of products with a threshold; the agent asks for what is missing by touching a picture, and the delivery round is prepared from those requests. Each machine carries a code: reading it and choosing a site is enough to say where it is, and the log keeps who moved it. Maintenance dates are the ones you enter.` },
        { q: 'Who can develop software for a cleaning company in Algeria, and how much does it cost?', a: `Ready-made software is asked of its publisher. Software made for your company is asked of a development company. Symloop, a software company in Algiers and Sétif that has delivered more than 100 projects, can be consulted for custom software, a mobile app or a web platform. This page gives no price. The scope grows with the survey and the quote, the client’s space, machines, one-off jobs and AI; it shrinks when the first version is limited to the site file, the specification, the ticked visit and the clock-in. The price is written down before signing, next to the list of what is included.` },
      ] },
    ],
    pullQuotes: [
      { after: 2, text: 'A monthly task should depend on nobody’s memory.' },
      { after: 9, text: 'An inspection that ends up in a drawer serves neither the agent nor the client.' },
    ],
    cta: { eyebrow: 'Your cleaning company software', title: 'Let’s talk about your sites, your contracts and your teams', body: 'Send three lines: the number of sites and agents, how the specification, the schedule and the inspections are followed today, and the last complaint you could not answer. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. A written scope before starting, a demo every two weeks, code and accounts in your company’s name.' },
    related: { label: 'Read also', items: [
      { href: L.gardiennage, kind: 'Security guarding', name: 'Security guard company: posts, rounds, incident log' },
      { href: L.planning, kind: 'Scheduling', name: 'Team scheduling: needs, constraints, swaps' },
      { href: L.pointeuse, kind: 'Clock-in', name: 'Time clock and mobile clock-in: hours with no retyping' },
      { href: L.terrain, kind: 'Field service', name: 'Field interventions: equipment, work orders, preventive maintenance' },
      { href: L.location, kind: 'Housekeeping', name: 'Holiday rentals: calendar, cleaning, arrivals' },
      { href: L.avec, kind: 'Working with Symloop', name: 'What you receive: written scope, demos, code in your name' },
    ] },
  },

  ar: {
    kind: `برنامج شركة التنظيف · دفتر المهام منطقة بمنطقة وقائمة مهام كل زيارة، وبطاقة الموقع بالمفاتيح والشارات، والمعاينة على الهاتف وعرض السعر بنسخه، وشاشة العون بالرموز المصوّرة، والبرنامج الزمني والتعويض، وتسجيل الحضور في الموقع، وتفتيش الجودة ومهام الإعادة، والتقرير الشهري للزبون، والشكاوى، والمواد والآلات، والأشغال الظرفية والعقود، ولوحة المسيّر · الجزائر · ${I(2027)}`,
    title: 'برنامج شركة التنظيف في الجزائر (2027): دفتر المهام منطقة بمنطقة، وتوزيع الأعوان، وتسجيل الحضور في الموقع، وتفتيش الجودة، وكيف يُبنى',
    dek: `برنامج شركة التنظيف في الجزائر (${I('logiciel société de nettoyage')}): ما يفعله البرنامج حين يقول زبون إن قاعة الاجتماع لم تُنظَّف ولا يستطيع أحد أن يُظهر العكس، وحين يغيب عون على السادسة صباحاً ويعرف المكتب ذلك من الزبون على التاسعة، وحين يقول العقد «الزجاج مرة في الشهر» ولا يعرف أحد أي شهر فات، وحين ينسى عرض سعر مكتوب من الذاكرة طابقاً كاملاً، وحين يغادر زبون دون أن يشتكي أبداً. دفتر المهام منطقة بمنطقة، ومنه تخرج قائمة مهام كل زيارة؛ وبطاقة الموقع ومفاتيحها وشاراتها؛ والمعاينة على الهاتف وعرض السعر؛ وشاشة العون، برموز مصوّرة كبيرة، بالعربية والفرنسية؛ والبرنامج الزمني والتعويض؛ وتسجيل الحضور في الموقع؛ وتفتيش الجودة ومهام الإعادة؛ والتقرير الشهري الذي يقرؤه الزبون؛ والشكاوى؛ والمواد والآلات؛ والأشغال الظرفية والعقود؛ ولوحة المسيّر؛ واسترجاع جدول البيانات؛ والذكاء الاصطناعي في مكانه؛ وكيف يُبنى البرنامج.`,
    publishedAt: `ديسمبر ${I(2026)}`, readTime: `${I(21)} دقيقة قراءة`, author: I('Symloop'), about: ['برنامج شركة التنظيف', 'تطبيق شركة التنظيف', 'برنامج تسيير شركة التنظيف', 'توزيع أعوان التنظيف', 'دفتر المهام', 'تفتيش الجودة', 'عرض سعر التنظيف', 'تسجيل الحضور في الموقع', 'التقرير الشهري للزبون', `${I('logiciel société de nettoyage')}`],
    intro: [
      `**برنامج شركة التنظيف، أو «${I('logiciel société de nettoyage')}» كما يُبحث عنه، أداة تحفظ ما وُعد به كل زبون، منطقة بمنطقة، وما أُنجز، زيارة بزيارة.** يحفظ دفتر المهام لكل موقع (أي منطقة، وأي مهمة، وبأي تكرار) ويستخرج منه قائمة مهام كل زيارة؛ ويقول من يذهب إلى أين غداً، ويقترح بديلاً حين يغيب أحدهم؛ ويعطي العون، على هاتفه، قائمة بسيطة يؤشّر عليها؛ ويحفظ نتيجة تفتيش المشرف وينشئ مهام الإعادة؛ ويُعدّ التقرير الذي يقرؤه الزبون في آخر الشهر؛ ويعرف أين المفاتيح والمواد والآلات.`,
      `هذه الصفحة موجّهة إلى من يدير شركة تنظيف في الجزائر أو يسيّر عملياتها: مكاتب، وعيادات، ومحلات، وإقامات سكنية، وورشات بناء عند التسليم؛ وعشرات المواقع لدى الزبائن؛ وأعوان يعملون وحدهم أو في فرق صغيرة، غالباً قبل الافتتاح أو بعد الإغلاق؛ ومشرف أو مشرفان على الطريق. ربما بحثتم عن «برنامج شركة التنظيف» أو «تطبيق شركة التنظيف»، أو بالفرنسية عن ${I('« logiciel société de nettoyage »')} أو ${I('« logiciel entreprise de nettoyage »')} أو ${I('« logiciel entreprise de propreté »')} أو ${I('« logiciel planning entreprise de nettoyage »')} أو ${I('« logiciel gestion entreprise de nettoyage »')} أو ${I('« logiciel devis nettoyage »')} أو ${I('« application société de nettoyage »')}. وهي تقول ما يفعله برنامج كهذا، وكيف يُبنى، وكيف تختارونه أو تطلبون بناءه.`,
      `**هذه الصفحة تتحدث عن البرمجيات، والبرمجيات فقط.** فهي لا تعطي أي نصيحة في التنظيف أو التعقيم أو المواد أو الصحة: المناطق والمهام والتكرار والمواد هي ما تتّفق عليه الشركة مع زبونها، والبرنامج لا يفعل إلا حفظها. ولا تقول ما يفرضه قانون أو قاعدة نظافة أو إدارة، لا على شركة تنظيف ولا على عيادة؛ والبرنامج لا يجعل أحداً مطابقاً للقواعد. والجباية، والفوترة، والمحاسبة، والأجور، وعقود العمل، والتصريح بالعمال لا تتناولها هذه الصفحة. وفي ما يخصّ البيانات الشخصية، تقول فقط إن الموقع الجغرافي لا يُقرأ إلا لحظة تسجيل الحضور، وإن الأعوان يعلمون ذلك؛ والجانب القانوني خارج إطارها. ولا تعطي أي سعر ولا أي مبلغ؛ وكل أرقام الأمثلة والرسوم أمثلة مركّبة.`,
    ],
    sections: [
      { heading: 'ثمانية مشاهد من شركة تنظيف، مركّبة للمثال', body: [
        `هذه شركة مركّبة للمثال: نحو أربعين موقعاً، ونحو ستين عوناً، ومشرفان بالسيارة، ومكتب من ثلاثة أشخاص. البرنامج الزمني في جدول بيانات، والتعليمات تمرّ بالهاتف، وورقة معلّقة في كل موقع. كل ما فيها مخترَع؛ إنها أمثلة مركّبة، والزبائن اسمهم الزبون أ أو الزبون ب، والمواقع الموقع ب أو الموقع ج، والأعوان العون ${I(1)} أو العون ${I(2)}.`,
      ], list: [
        `**قاعة الاجتماع.** يكتب الزبون أ على العاشرة: «قاعة الاجتماع لم تُنظَّف». ويقول العون إنها نُظّفت. والورقة المعلّقة على الجدار تحمل توقيعاً، لا منطقة. ولا يستطيع أحد أن يُظهر شيئاً، لا من هذا الجانب ولا من ذاك.`,
        `**السادسة، ثم التاسعة.** لا يستطيع العون ${I(1)} أن يأتي؛ وقد ذهبت رسالته إلى هاتف مشرف يقود سيارته. ويعرف المكتب ذلك على التاسعة، من الزبون الذي يفتح أبوابه.`,
        `**الزجاج، مرة في الشهر.** ذلك مكتوب في العقد. نُظّف في نوفمبر، وفي ديسمبر، وفي جانفي. وفي فيفري؟ يقول الزبون لا، والمكتب لا يعرف شيئاً.`,
        `**الصباح الأول للعون ${I(5)}.** تُرسل وحدها إلى موقع لا تعرفه. بابان ممنوعان، وجهاز إنذار ينتظر رمزاً، وخزانة المواد في الطابق تحت الأرضي. ولم يقل لها أحد ذلك.`,
        `**آلة الموقع الآخر.** وُعد زبون بآلة تنظيف الأرضيات ليوم السبت. والجميع يظنّها في الموقع ج؛ وهي عند زبون آخر منذ ثلاثة أسابيع.`,
        `**لا أكياس، ولا صابون.** أبلغ العون عن ذلك يوم الاثنين، في رسالة صوتية. سُمعت الرسالة، ثم غطّتها أربعون رسالة أخرى.`,
        `**طابق زائد.** يُكتب عرض سعر من الذاكرة، بعد نظرة سريعة إلى البهو. وفي اليوم الأول، يكتشف الفريق طابقاً ثالثاً.`,
        `**الزبون الذي يغادر دون كلمة.** الزبون ب لا يجدّد عقده. ولم يشتكِ أبداً. وكانت التفتيشات الثلاثة الأخيرة للمشرف في تراجع؛ وهي على ورق، في درج.`,
      ], after: [
        `في هذه المشاهد الثمانية، ليس العمل هو المشكلة: فربما أُنجز فعلاً. والناقص هو مكان تتقابل فيه الخدمة الموعودة والخدمة المنجزة، منطقة بمنطقة. وحول ذلك يُبنى برنامج شركة التنظيف؛ ثم يرتبط به البرنامج الزمني، وتسجيل الحضور، والتفتيش.`,
      ] },
      { heading: 'ما يحفظه برنامج شركة التنظيف، وكيف يُبنى', body: [
        `في صفحة واحدة، هذا ما تحفظه الأداة. وكل سطر مفصّل في ما يلي.`,
      ], list: [
        `**دفتر المهام لكل موقع:** مناطق، ومهام، وتكرار؛ ومنه تخرج قائمة كل زيارة تلقائياً.`,
        `**بطاقة الموقع:** الدخول، والأوقات، والأشخاص الذين يُتّصل بهم، والمفاتيح والشارات المُعارة، والتعليمات.`,
        `**المعاينة وعرض السعر:** ما عُدّ في المكان، وعرض السعر الذي ينطلق منه، ونسخه، وقبول الزبون.`,
        `**شاشة العون:** زيارته، ومناطقه، ومهامه، بالرموز المصوّرة، بالعربية والفرنسية، حتى دون شبكة.`,
        `**البرنامج الزمني وتسجيل الحضور:** من يذهب إلى أين، ومن يعوّض، ومن وصل.`,
        `**تفتيش الجودة:** شبكة لكل منطقة، ومهام الإعادة، ومنحى الموقع.`,
        `**ما يراه الزبون:** تقرير كل شهر، أو فضاء خاص به، وشكاواه متابَعة.`,
        `**المواد، والآلات، والأشغال الظرفية، والعقود،** ولوحة المسيّر، بالأعداد.`,
      ], after: [
        `**كيف يُبنى:** شاشة ويب للمكتب؛ وتطبيق على الهاتف للأعوان وعرض آخر للمشرفين؛ وإذا أردتم، فضاء عبر الإنترنت للزبائن؛ وقاعدة بيانات واحدة، وحساب لكل شخص، وأدوار، وسجلّ لكل تغيير؛ ومناطقكم ومهامكم وتكرارها في الإعدادات، لا في الكود.`,
        `**من يستطيع بناءه في الجزائر؟** البرنامج الجاهز يكفي إذا كان يتّبع طريقة عملكم دون التفاف. والبرنامج المصنوع لشركتكم يُطلب من شركة تطوير. و${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف، تبني برمجيات على المقاس، وتطبيقات ${I('iOS')} و${I('Android')}، ومنصات ويب؛ وتحيل هذه الصفحة أيضاً إلى قوائم موثَّقة المصادر، دون ترتيب.`,
      ] },
      { heading: 'دفتر المهام: أي منطقة، وأي مهمة، وفي أي يوم', body: [
        `عقد التنظيف وعد مفصّل: أرضية المدخل في كل زيارة، وأثاث المكاتب كل أسبوع، والزجاج كل شهر. وما دام هذا الوعد في وثيقة لم يرها العون قط، فهو يتوقّف على ذاكرة المشرف. وفي البرنامج، يصير أسطراً، وهذه الأسطر تصنع قائمة كل زيارة.`,
        `**غيّروا يوم الشهر: يُظهر الرسم طابقاً من الموقع ب، مركّباً للمثال، ويُضيء في كل منطقة المهام المطلوبة في ذلك اليوم. جرّبوا يوم ${I(9)}، ثم يوم ${I(11)}.**`,
      ], visual: 'plan', after: [
        `في شهر أفريل ${I(2027)} المركّب للمثال، للموقع ب ${I(21)} زيارة و${I(124)} مهمة: ${I(105)} لكل زيارة، و${I(16)} أسبوعية، و${I(3)} شهرية. والمناطق والمهام والتكرار في الرسم مخترَعة: وما يخصّكم هو ما تتّفقون عليه مع كل زبون. وهكذا يُبنى هذا الجزء.`,
      ], ordered: [
        `**سطر دفتر المهام** يقول أربعة أشياء: المنطقة، والمهمة، والتكرار (في كل زيارة، أو كل أسبوع، أو كل شهر، أو عند الطلب)، وإذا أراد الزبون، صورة.`,
        `**قائمة الزيارة تُحسب:** يأخذ البرنامج اليوم، وينظر في التكرار، ويكتب المهام المطلوبة. فلا يمكن أن تُنسى مهمة شهرية في صمت.`,
        `**التاريخ الذي يقع في يوم بلا زيارة ينتقل حسب قاعدتكم:** في المثال، المصابيح المبرمجة يوم ${I(9)}، وهو يوم جمعة، تنتقل إلى زيارة الأحد ${I(11)}.`,
        `**المهمة غير المنجزة لا تختفي:** تبقى مطلوبة، مع سببها (قاعة مقفلة، أو اجتماع جارٍ)، وتعود في الزيارة التالية.`,
        `**المهمة عند الطلب** لا تظهر إلا إذا طلبها أحد، مع الاسم والتاريخ.`,
        `**لدفتر المهام نسخ:** حين يضيف الزبون منطقة في ماي، يبقى أفريل كما كان، وتقرير أفريل أيضاً.`,
        `**النموذج يُنسخ:** دفتر مهام لمكاتب أو لإقامة سكنية يصلح بداية للموقع التالي، ثم يُصحَّح في المكان.`,
      ] },
      { heading: 'بطاقة الموقع: الدخول، والمفاتيح، والشارات، والتعليمات', body: [
        `العون الذي يُرسل وحده إلى موقع يكتشفه يحتاج بضع معلومات قبل أن يفتح الباب. وبطاقة الموقع تعطيه إياها، ولا شيء غيرها.`,
      ], list: [
        `**العنوان والمدخل الذي يُستعمل،** مع صورة للباب الصحيح، والأوقات المسموح بها، وساعة افتتاح الزبون.`,
        `**الأشخاص الذين يُتّصل بهم،** عند الزبون وفي المكتب، بالترتيب.`,
        `**المناطق الممنوعة،** تظهر أولاً على هاتف العون، برمز مصوّر.`,
        `**المفاتيح والشارات أشياء مُعارة:** لكل واحد رقم، وشخص يحمله، وتاريخ تسليم، وتاريخ إرجاع؛ وحين يغادر أحد الشركة، تكون قائمة ما عليه إرجاعه جاهزة.`,
        `**تعليمات الإنذار** لا يقرؤها الجميع: لا يفتحها إلا الأشخاص المبرمجون في هذا الموقع، في الأيام المبرمجة، ويحفظ السجلّ من فتحها ومتى.`,
        `**مكان خزانة المواد،** والماء، والمقابس المفيدة، بصور أُخذت أثناء المعاينة.`,
      ], after: [
        `تُملأ البطاقة مرة واحدة، أثناء المعاينة، ثم يصحّحها الأعوان أنفسهم: «الباب الأيسر لم يعد يُفتح» معلومة يعرفها العون قبل المكتب.`,
      ] },
      { heading: 'المعاينة في المكان وعرض السعر: العدّ قبل الوعد', body: [
        `عرض سعر التنظيف المكتوب من الذاكرة يخطئ غالباً في الشيء نفسه: ما لم يره أحد. والمعاينة على الهاتف تُلزم بالمرور على كل طابق، وعرض السعر ينطلق ممّا عُدّ.`,
        `**يتابع الرسم معاينة الموقع د، وهو مبنى مركّب للمثال: أربعة مستويات، ومساحاتها، وأرضياتها، ونسختا عرض السعر.**`,
      ], visual: 'releve', after: [
        `في المثال، كانت النسخة المكتوبة من الذاكرة تعدّ ثلاثة مستويات و${I(500)} م²؛ والمعاينة تجد أربعة، و${I(620)} م². ولا يعطي الرسم ولا هذه الصفحة أي مبلغ: أسعاركم إعداداتكم. وهكذا يُبنى هذا الجزء.`,
      ], ordered: [
        `**تُجرى المعاينة مشياً:** الطابق، والمنطقة، والمساحة بالمتر المربع، ونوع الأرضية، وعدد النوافذ، والصور، والملاحظات؛ وكل شيء يُحفظ دون شبكة.`,
        `**ما لم يُرَ يُقال:** المنطقة المقفلة في ذلك اليوم تُسجَّل «لم تُعايَن»، ويُظهرها عرض السعر بدل أن ينساها.`,
        `**مناطق المعاينة تصير دفتر المهام:** تُضاف إليها المهام والتكرار، ولا يُعاد إدخال شيء.`,
        `**الوقت المتوقّع تقديركم أنتم:** تُدخلون الدقائق لكل منطقة حسب خبرتكم؛ والبرنامج يجمعها لكل زيارة ولكل شهر، ولا يقترح أي معيار.`,
        `**لعرض السعر نسخ،** لكل واحدة تاريخها، وما تغيّر فيها، وحالتها: مسودة، أو مُرسلة، أو مستبدَلة، أو مقبولة، أو مرفوضة.`,
        `**قبول الزبون** يُحفظ بالاسم، والتاريخ، والنسخة التي قبلها بالضبط؛ ويُنشأ الموقع من تلك النسخة.`,
      ] },
      { heading: 'شاشة العون: رموز مصوّرة كبيرة، بالعربية والفرنسية', body: [
        `العون أول من يستعمل الأداة، وأقلّهم وقتاً لها. وإذا طلبت الشاشة انتباهاً أكثر من العمل نفسه، فلن تُستعمل. لذلك تُصمَّم مع الأعوان، وتُجرَّب في موقع حقيقي.`,
      ], list: [
        `**الزيارة ثلاث حركات:** أصل، وأؤشّر، وأغادر.`,
        `**لكل منطقة صورة،** ولكل مهمة رمز مصوّر ولون؛ ومن يقرأ قليلاً يجد طريقه، ويستطيع أن يلمس مكبّر الصوت ليسمع التعليمة.`,
        `**العربية والفرنسية** تتبدّلان بلمسة، على هاتف كل واحد، دون تغيير لغة المكتب.`,
        `**أزرار كبيرة،** تُستعمل بيد واحدة، وتُقرأ في رواق قليل الإضاءة.`,
        `**سؤال واحد في كل مرة،** ولا نصّ يُكتب أبداً: اختيار، أو صورة، أو رسالة صوتية.`,
        `**برنامجي، ومواقعي، وساعاتي المسجّلة:** يرى العون ما يعرفه البرنامج عن عمله، ويستطيع أن يبلّغ عن خطأ.`,
        `**هاتف واحد للموقع** يمكن أن يخدم فريقاً: يعرّف كل واحد بنفسه عليه عند الوصول.`,
      ], after: [
        `**ودون شبكة؟** الطابق تحت الأرضي أو المبنى الجديد غالباً بلا شبكة. زيارة اليوم موجودة في الهاتف مسبقاً؛ وما يؤشّر عليه العون يُحفظ بساعته، ويُرسل حال عودة الشبكة: [التطبيق دون اتصال والمزامنة](${L.horsligne}).`,
      ] },
      { heading: 'منطقة بمنطقة: المهمة المنجزة، والصورة المطلوبة، والبلاغ', body: [
        `«قاعة الاجتماع لم تُنظَّف» تجد جواباً حين يُؤشَّر على الزيارة منطقة بمنطقة، مع الساعة. وأحياناً يكون الجواب أن الزبون على حق: كانت القاعة مقفلة، وكان العون قد أبلغ عن ذلك.`,
      ], list: [
        `**يُؤشَّر على المنطقة حين تنتهي،** لا على كل المناطق معاً عند المغادرة؛ والساعة يأخذها الهاتف.`,
        `**«غير ممكن اليوم»** جواب حقيقي، بسبب يُلمس: قاعة مقفلة، أو اجتماع جارٍ، أو أشغال، أو نفاد المواد.`,
        `**صورة فقط حيث طلبها الزبون،** أو لإظهار عطل: لا صورة لكل حركة، ولا صورة لأشخاص.`,
        `**البلاغ يُرسل بلمستين:** تسرّب ماء، أو مصباح معطّل، أو زجاج متشقّق، أو باب لم يعد يُغلق، مع المنطقة وصورة.`,
        `**يذهب البلاغ إلى المكتب، ثم إلى الزبون،** بحالة: مستلَم، أو محوَّل، أو مغلق. والعون الذي يرى تسرّباً على السادسة صباحاً يقدّم خدمة لم يطلبها أحد؛ فمن الأفضل أن يعرف الزبون ذلك.`,
      ], after: [
        `أخذ الصور وإرسالها وحفظها بحيث تبقى صالحة للاستعمال بعد أشهر موضوع قائم بذاته: [الصور التي تُعتمد دليلاً](${L.photos}).`,
      ] },
      { heading: 'توزيع الأعوان، والتعويض على السادسة صباحاً', body: [
        `يُقرأ البرنامج الزمني لشركة التنظيف في اتجاهين: حسب الموقع (من يأتي؟) وحسب العون (إلى أين أذهب؟). وصعوبته في لحظة واحدة: أحدهم غائب، والساعة السادسة، والزبون يفتح على التاسعة.`,
        `**اختاروا ما يحدث على ${I('06:00')}: يتابع الرسم صباحاً مركّباً للمثال، ويُظهر من يستطيع تعويض العون ${I(1)}، وما يراه الزبون.**`,
      ], visual: 'absence', after: [
        `التنبيه بعد ${I(15)} دقيقة، والطرق، والساعات إعدادات للمثال. **البديل المقترح** هو من يعرف الموقع، ويكون متاحاً في تلك الساعة، ويستطيع الوصول في الوقت؛ والمشرف يقرّر، والشخص يقبل أو يرفض. **ويتلقّى البديل بطاقة الموقع وقائمة اليوم** مع الطلب نفسه، والدخول إلى التعليمات لتلك الزيارة فقط.`,
        `بناء برنامج زمني كامل (الحاجات لكل فترة، والقواعد، والتبادل بين الزملاء) له صفحته الخاصة: [برنامج الفرق](${L.planning}). وحالة المراكز التي تُشغَل ليلاً ونهاراً في [كيف تُسيَّر شركة حراسة](${L.gardiennage}).`,
      ] },
      { heading: 'الوصول إلى الموقع ومغادرته: تسجيل حضور، لا تتبّع', body: [
        `يجيب تسجيل الحضور عن سؤال بسيط: هل بدأت الزيارة؟ وهو يفيد أولاً في إبلاغ المكتب قبل الزبون، وفي عدّ الساعات دون ورقة تُنقل.`,
      ], list: [
        `**رمز ${I('QR')} موضوع في الموقع،** يقرؤه الهاتف عند الوصول وعند المغادرة؛ أو موقع الهاتف الجغرافي، يُقرأ في تلك اللحظة ولا في غيرها.`,
        `**لا تتبّع بين اللحظتين:** البرنامج لا يقرأ الموقع الجغرافي أثناء الزيارة، ولا في الطريق، ولا بعد العمل. والأعوان يعلمون ذلك، لأن الشاشة تقوله.`,
        `**دون شبكة،** يُحفظ تسجيل الحضور بساعته ويُرسل لاحقاً.`,
        `**النسيان يُصحَّح:** يبلّغ عنه العون، ويؤكّده المشرف، ويحفظ السجلّ الاثنين.`,
        `**الزيارة التي لم تبدأ** تظهر في المكتب بعد المدّة التي تحدّدونها.`,
      ], after: [
        `الاختيار بين الشارة والجهاز الثابت والهاتف، وكشف الساعات: [آلة الحضور والتسجيل المتنقل](${L.pointeuse}). وما يفرضه القانون بشأن الموقع الجغرافي وبيانات الأعوان خارج إطار هذه الصفحة.`,
      ] },
      { heading: 'تفتيش الجودة: مطابق، أو للإعادة', body: [
        `التفتيش الذي ينتهي في درج لا يفيد العون ولا الزبون. وفي البرنامج، يمرّ المشرف بهاتفه، ويعطي نتيجة بسيطة لكل منطقة، وكل «للإعادة» تصير مهمة فوراً.`,
        `**اختاروا المناطق للإعادة: يضع الرسم ختماً على المناطق الست للموقع ب، وينشئ مهام الإعادة، ويُظهر منحى آخر أربعة تفتيشات.**`,
      ], visual: 'inspection', after: [
        `المناطق والتواريخ وحدّ التنبيه (تفتيشان على التوالي بأقل من ${I(5)} مناطق مطابقة من ${I(6)}) إعدادات للمثال. وهكذا يُبنى هذا الجزء.`,
      ], ordered: [
        `**شبكة لكل منطقة،** مأخوذة من دفتر المهام: يفتّش المشرف ما وُعد به، لا قائمة عامة.`,
        `**نتيجتان، مطابق أو للإعادة،** مع ملاحظة، وعند الحاجة، صورة للمنطقة. ولا علامة على شخص.`,
        `**تُنشأ مهمة الإعادة فوراً،** بمنطقتها وزيارتها؛ ويُؤشَّر عليها كأي مهمة أخرى، ويرى المشرف أنها أُنجزت.`,
        `**يُقرأ منحى الموقع بالأعداد:** المناطق المطابقة من المناطق المفتَّشة، تفتيشاً بعد تفتيش. والموقع الذي يتراجع يُنبَّه إليه قبل أن يقول الزبون ذلك.`,
        `**للتراجع غالباً سبب عملي:** وقت متوقّع أقصر من اللازم، أو مادة ناقصة، أو منطقة أُضيفت دون أن تُعدّ. ويضع البرنامج هذه العناصر جنباً إلى جنب؛ والقرار للمسؤول، مع الفريق.`,
        `**يستطيع الزبون أن يفتّش أيضاً:** زيارة مشتركة، وشبكة تُملأ معاً، واسمان.`,
        `**التفتيشات تُبرمَج:** قائمة المواقع التي لم تُفتَّش منذ المدّة التي تحدّدونها.`,
      ] },
      { heading: 'التقرير الشهري: ما وُعد به، وما أُنجز', body: [
        `التنظيف الجيد لا يُرى: لا يلاحظ الناس إلا ما ينقص. والتقرير الشهري يجعل الباقي مرئياً. يُعدّ تلقائياً من الزيارات، ويقرؤه شخص قبل إرساله.`,
        `**يُظهر الرسم تقرير أفريل ${I(2027)} للموقع ب، مركّباً للمثال: تقويم الزيارات، وأربعة أعداد، ومهمة شهرية متابَعة على ستة أشهر.**`,
      ], visual: 'rapport', after: [
        `في المثال، أُنجزت ${I(21)} زيارة من ${I(21)}، منها زيارتان على يد بديل؛ و${I(122)} مهمة من ${I(124)} أُنجزت في تاريخها، والمهمتان الخاصتان بالقاعة المقفلة يوم ${I(6)} استُدركتا يوم ${I(7)}؛ وزجاج فيفري، الذي فات يوم ${I('07/02')}، استُدرك يوم ${I('08/02')}. والتقرير الذي يُظهر نقصاً وكيف استُدرك أصدق من تقرير بلا شائبة.`,
        `**طريقتان لتقديمه إلى الزبون:** وثيقة تُرسل كل شهر، بالعربية أو بالفرنسية، أو فضاء عبر الإنترنت يرى فيه مواقعه وزياراته وتفتيشاته وبلاغاته، ولا شيء من بيانات غيره. **وما يُعرض يُقرَّر معه:** أسماء الأعوان، مثلاً، يمكن أن تبقى في المكتب. وبناء فضاء كهذا: [إنشاء فضاء للزبون](${L.espace}).`,
      ] },
      { heading: 'الشكاوى: تذكرة مربوطة بالمنطقة وبالزيارة', body: [
        `الشكوى التي تصل برسالة وتُحلّ بالهاتف لا تترك أثراً. فتبدو الشكوى الثالثة عن المنطقة نفسها كأنها الأولى.`,
      ], list: [
        `**مكان واحد،** سواء وصلت الشكوى بالهاتف، أو برسالة، أو بالبريد الإلكتروني، أو عبر فضاء الزبون.`,
        `**موقع، ومنطقة، وزيارة:** تُفتح التذكرة بجانب ما أُشّر عليه في ذلك اليوم، وبجانب آخر تفتيش.`,
        `**حالات بسيطة:** مستلَمة، وقيد المعالجة، وإعادة مبرمجة، ومغلقة؛ والجواب المرسل إلى الزبون.`,
        `**تُنشأ مهمة إعادة من التذكرة،** بتاريخها؛ ويُبلَّغ الزبون حين تُنجز.`,
        `**الشكاوى تُعدّ** لكل موقع ولكل منطقة: ثلاث شكاوى عن دورات المياه في الطابق نفسه تحكي غير ما تحكيه ثلاث متفرّقة.`,
      ], after: [
        `بأي قناة يُبلَّغ الزبون أو العون، ولماذا لا تصل الرسالة دائماً: [الإشعارات في التطبيق](${L.notif}).`,
      ] },
      { heading: 'المواد والمستهلكات والآلات: معرفة ما يوجد وأين', body: [
        `مخزون شركة التنظيف موزّع على أربعين خزانة ليست لها. والبرنامج لا يعدّ كل إسفنجة؛ إنه يجيب عن سؤالين: ما الذي يجب إحضاره، وأين الآلة؟`,
      ], list: [
        `**لكل موقع قائمة مواد ومستهلكات،** بكمية وحدّ تضبطونهما.`,
        `**يطلب العون من هاتفه،** بلمس صورة ما ينقص؛ وللطلب حالة، ولا يضيع في سلسلة رسائل.`,
        `**جولة التوزيع تُحضَّر:** ما يجب تحميله، موقعاً بموقع، للطلبات وللحدود التي بُلغت.`,
        `**للآلة بطاقة ورمز يُقرأ:** أين هي، ومنذ متى، ومن نقلها. ونقلها يعني قراءة الرمز واختيار الموقع.`,
        `**الآلة تُحجز** لعمل ظرفي؛ ولا يستطيع عملان أن يأخذاها في اليوم نفسه.`,
        `**تواريخ الصيانة هي التي تُدخلونها؛** والبرنامج يذكّر بها، ويسجّل ما أُنجز.`,
        `**وثائق المادة** التي يقدّمها البائع يمكن حفظها في بطاقتها؛ والبرنامج لا يقول أي مادة تُستعمل ولا كيف.`,
      ], after: [
        `حين تصير الآلات وقطع الغيار والتدخّلات مهنة قائمة بذاتها، تذهب صفحة أخرى أبعد: [التدخّلات الميدانية والتجهيزات والصيانة الوقائية](${L.terrain}).`,
      ] },
      { heading: 'الأشغال الظرفية، والعقود، والمواعيد', body: [
        `إلى جانب العقود التي تعود كل أسبوع، هناك زجاج واجهة، والتنظيف بعد أشغال البناء، وتقشير طبقة قديمة عن أرضية. ولهذه الأشغال بداية، ونهاية، وفريق، وآلة؛ ولا يجوز أن تمحو الزيارات المعتادة، ولا أن تضيع بين الأسطر.`,
      ], list: [
        `**للعمل الظرفي بطاقته:** المعاينة، وعرض السعر المقبول، والتواريخ، والفريق، والآلات المحجوزة، والمناطق التي تُسلَّم.`,
        `**التسليم بعد أشغال البناء يتمّ منطقة بمنطقة:** يمرّ الزبون، ويقول مطابق أو للإعادة، وتُعدّ وثيقة التسليم من الشبكة.`,
        `**البرنامج الزمني يُظهر الاثنين معاً:** أخذ ثلاثة أعوان ليوم سبت مخصّص للزجاج يُظهر المواقع التي كانوا يتولّونها في ذلك اليوم.`,
        `**للعقد تواريخ:** البداية، والتجديد، والنهاية، ومهلة الإشعار التي تُدخلونها؛ والبرنامج يذكّر بها مسبقاً، في الأجل الذي تختارونه.`,
        `**التجديد يُحضَّر بالوقائع:** اثنا عشر تقريراً، ومنحى التفتيشات، والشكاوى وأجوبتها، والمناطق التي أُضيفت في الطريق.`,
      ], after: [
        `التنظيف بين إقامتين، مع مغادرة ووصول في اليوم نفسه، مهنة أخرى تتناولها صفحة أخرى: [برنامج الكراء الموسمي](${L.location}).`,
      ] },
      { heading: 'الأدوار، والسجلّ، والساعات، وما يراه المسيّر كل صباح', body: [
        `لا يحتاج المسيّر إلى رؤية كل مهمة مؤشَّر عليها. إنه يحتاج أن يعرف، في دقيقة، أين ينظر اليوم.`,
      ], list: [
        `**لوحة الصباح، بالأعداد:** المواقع غير المغطّاة غداً، والزيارات التي لم تبدأ بعد، والمناطق للإعادة، والشكاوى المفتوحة، وطلبات المواد المنتظرة، والعقود التي تنتهي خلال ${I(60)} يوماً.`,
        `**كل عدد يُفتح** على القائمة التي تكوّنه، ويقول في أي ساعة حُسب.`,
        `**الساعات تُعدّ،** لكل عون ولكل موقع: المبرمجة، والمسجّلة، والمصحَّحة. والموقع الذي تتجاوز ساعاته التقدير دائماً ربما كانت معاينته ناقصة.`,
        `**هذه الساعات أعداد،** لا أجور: الأجور وعقود العمل والتصريحات خارج إطار هذه الصفحة.`,
        `**أدوار:** يرى العون زياراته؛ والمشرف مواقعه وفرقه؛ والمكتب البرنامج الزمني والطلبات؛ والمسيّر كل شيء؛ والزبون مواقعه.`,
        `**سجلّ** يحفظ من عدّل دفتر مهام، أو زيارة، أو تفتيشاً، أو مفتاحاً، مع القيمة السابقة والساعة.`,
        `**حساب لكل شخص،** يُغلق يوم مغادرته.`,
      ], after: [
        `التفصيل التقني: [الأدوار والصلاحيات وسجلّ التدقيق](${L.droits}).`,
      ] },
      { heading: 'استرجاع جدول البيانات، والعقود، والأوراق', body: [
        `مواقعكم في جدول بيانات، والتكرار في العقود، والعادات في رأس مشرفَين. والاسترجاع يعني جمع الثلاثة، موقعاً بعد موقع.`,
      ], preOrdered: [
        `**استيراد قائمة المواقع والزبائن والأعوان** من جدول البيانات؛ ويُظهر البرنامج المكرّرات والخانات الفارغة، وشخص يفصل فيها.`,
        `**كتابة دفتر المهام للمواقع الأولى** انطلاقاً من العقد، ثم قراءته في المكان مع العون الذي يعمل هناك: فهو يعرف ما نسيه العقد.`,
        `**عدّ المفاتيح والشارات** في يوم واحد، كل واحد برقمه والشخص الذي يحمله.`,
        `**تحديد مكان الآلات،** بصورة ورمز على كل واحدة.`,
        `**إبقاء جدول البيانات القديم للقراءة،** دون الاستمرار في ملئه بعد انتقال الموقع إلى البرنامج.`,
      ], after: [
        `التفصيل التقني: [استرجاع بيانات ${I('Excel')} في تطبيق جديد](${L.reprise}).`,
      ] },
      { heading: 'الذكاء الاصطناعي في مكانه: فرز رسالة، وتحضير ملخّص', body: [
        `ليس للذكاء الاصطناعي أن يحكم على عون، ولا أن يقرّر هل القاعة نظيفة. ويستطيع أن يوفّر الوقت على المكتب، في النصوص، مع شخص يراجع.`,
      ], list: [
        `**فرز رسالة زبون:** «مراحيض الطابق الثاني، مرة أخرى»؛ يقترح الذكاء الاصطناعي تذكرة بالموقع والمنطقة، وشخص يؤكّد.`,
        `**تحضير ملخّص التقرير:** بضعة أسطر من أعداد الشهر، يصحّحها المسؤول قبل الإرسال.`,
        `**ترجمة ملاحظة** بين العربية والفرنسية، مع النصّ الأصلي بجانبها.`,
        `**الإجابة من البيانات:** «أي مواقع لم تُفتَّش هذا الشهر؟»؛ والجواب يحيل إلى البطاقات.`,
        `**نموذج لغوي خاص** يمكن نشره على خوادم مؤسستكم أو في أوروبا، لكي لا تذهب معلومات زبائنكم إلى خدمة ذكاء اصطناعي عامة.`,
        `**هذا الجزء اختياري:** البرنامج يعمل دونه.`,
      ], after: [
        `ما تفعله ${I('Symloop')} في هذا المجال، ومنه نشر نموذج خاص: [الذكاء الاصطناعي](${L.ai}). واستعمالات أخرى، بحدودها: [إدخال الذكاء الاصطناعي في تطبيق](${L.ia}).`,
      ] },
      { heading: 'من أين تبدؤون: خمسة مواقع، ثم البقية', body: [
        `أربعون موقعاً لا تغيّر أداتها في صباح أحد واحد. وهذا ترتيب ثابت.`,
      ], preOrdered: [
        `**اختيار خمسة مواقع مختلفة:** مكتب، ومحل، وإقامة سكنية، وموقع صعب، والموقع الذي يشتكي زبونه.`,
        `**نسخة أولى:** بطاقة الموقع، ودفتر المهام، وقائمة كل زيارة على هاتف العون، وتسجيل الحضور. وتُجرَّب مع أعوان هذه المواقع الخمسة، وتُصحَّح معهم.`,
        `**بعد ذلك:** التفتيش ومهام الإعادة، ثم أول تقرير يُرسل إلى زبون.`,
        `**ثم:** البرنامج الزمني الكامل والتعويضات، والشكاوى، والمواد والآلات.`,
        `**لاحقاً:** المعاينة وعرض السعر، وفضاء الزبون، والأشغال الظرفية، والذكاء الاصطناعي.`,
      ], after: [
        `**الورقة تتوقّف موقعاً بموقع.** يوم ينتقل موقع إلى الهاتف، تُنزع ورقته من الجدار. وإبقاء الاثنتين يعني أن نطلب من العون أن يفعل الشيء نفسه مرتين.`,
      ] },
      { heading: 'أفضل البرامج لشركة التنظيف، وأفضل الشركات لتطويرها: كيف تقارنون', body: [
        `ما أفضل برنامج لشركة التنظيف، وأي شركة تستطيع تطوير واحد في الجزائر؟ نحن لا نرتّب أحداً ولا نسمّي أي منتَج: الجواب يتوقّف على عدد مواقعكم، وعلى عقودكم، وعلى طريقة عمل فرقكم.`,
        `**المنتَج الجاهز يكفي** إذا كان دفتر مهامكم يُدخَل فيه منطقة بمنطقة، وإذا كان العون يستعمله بالعربية والفرنسية دون مساعدة، وإذا كان يعمل دون شبكة، وإذا كنتم تسترجعون مواقعكم وتاريخها يوم تغيّرون. **والبرنامج المبنيّ لكم منطقي** حين تكون لعقودكم قواعد لا يعرف المنتَج حفظها، وحين يطلب زبائنكم تقريرهم الخاص أو دخولهم الخاص، وحين يجب أن تتوالى المعاينة وعرض السعر والبرنامج الزمني دون إعادة إدخال، أو حين تريدون تطبيقاً باسم مؤسستكم. وانطلقوا من صفحات تعطي معاييرها، ومصادرها، وتاريخ التحقّق منها.`,
      ], list: [
        `[آلات الحضور ومراقبة الدخول في الجزائر](${L.listPointeuse})`,
        `[برامج الموارد البشرية في الجزائر](${L.listRh})`,
        `[برامج ${I('CRM')} في الجزائر](${L.listCrm})`,
        `[تطوير البرمجيات على المقاس في الجزائر (مشاريع موصوفة)](${L.listSur})`,
        `[شركات الإعلام الآلي في الجزائر](${L.listInfo})`,
        `[أفضل شركة تطوير في الجزائر: عشر نقاط تحقّق قبل التوقيع](${L.guide})`,
      ], after: [
        `لا توجد بين هذه الصفحات قائمة لبرامج التنظيف: إنها تحدّد موقع الأدوات القريبة (تسجيل الحضور، والموارد البشرية، والعلاقة مع الزبائن) والشركات التي تبني البرمجيات. ولتقييم منتَج أو مزوّد، تسعة أسئلة تُطرح أمام الشاشة.`,
      ], ordered: [
        `**أروني مهمة شهرية:** ماذا يحدث إذا وقع تاريخها في يوم بلا زيارة، أو إذا لم تُنجز؟`,
        `**أعطوا الهاتف لأحد أعواني:** هل يؤشّر على زيارة دون شرح، بالعربية؟`,
        `**اقطعوا الشبكة:** هل تتمّ الزيارة رغم ذلك؟`,
        `**متى يُقرأ الموقع الجغرافي،** وهل يرى العون ذلك؟`,
        `**هل تُنشئ المنطقة للإعادة** مهمة، بتاريخ؟`,
        `**ماذا يتلقّى زبوني في آخر الشهر؟** اطلبوا رؤية تقرير فيه نقص.`,
        `**أين المفتاح رقم ${I(12)}، وأين آلة تنظيف الأرضيات؟**`,
        `**هل تصير المعاينة عرض سعر، ثم موقعاً،** دون إعادة كتابة أي شيء؟`,
        `**لمن تعود البيانات، والكود، والحسابات،** وكيف نسترجع كل شيء؟`,
      ] },
      { heading: `${I('Symloop')}: شركة لبناء برنامج شركة التنظيف الخاصة بكم`, body: [
        `${I('Symloop')} شركة برمجيات مقرّها الجزائر العاصمة وسطيف. سلّمت أكثر من ${I(100)} مشروع: برمجيات على المقاس، وتطبيقات ${I('iOS')} و${I('Android')}، ومنصات ويب، و${I('SaaS')}، وأنظمة ذكاء اصطناعي.`,
        `لشركة تنظيف، تنطلق ${I('Symloop')} من عقودكم ومواقعكم: دفتر المهام منطقة بمنطقة، وشاشة العون، والبرنامج الزمني والتعويض، وتسجيل الحضور، والتفتيش ومهام الإعادة، وتقرير الزبون، والمواد، والآلات، ولوحة المسيّر. وهذا ما تستلمونه حين تعملون مع ${I('Symloop')}.`,
      ], list: [
        `**نطاق عمل مكتوب قبل البدء.** قبل كتابة أول سطر من الكود، تستلمون كتابياً ما سيتم بناؤه. تعرفون ما الذي تشترونه، وما الذي لا يدخل فيه.`,
        `**عرض تجريبي كل أسبوعين.** ترون البرنامج يعمل كل أسبوعين، فتصحّحون الاتجاه مبكراً وليس يوم التسليم.`,
        `**الكود والحسابات باسم مؤسستكم.** الكود والاستضافة وحسابات المتاجر تُفتح باسم مؤسستكم. البرنامج ملككم، وتبقون أحراراً في تغيير المزوّد.`,
        `**الويب والجوال والذكاء الاصطناعي في فريق واحد.** الفريق نفسه يبني شاشة المكتب، وتطبيق الأعوان، وفضاء الزبون، ومساعدة الذكاء الاصطناعي. وللبيانات الحساسة، تنشر ${I('Symloop')} نموذجاً لغوياً خاصاً، على خوادمكم أو في أوروبا.`,
        `**تقييم تستطيعون التحقّق منه.** ملف ${I('Symloop')} في دليل ${I('Clutch')} يُظهر تقييم ${I('5.0')}.`,
      ], after: [
        `لا يوجد برنامج تنظيف جاهز من ${I('Symloop')}: هذه الصفحة تصف ما سيُبنى لشركتكم. والشاشات، والأدوار، والقواعد، والاستضافة، والتشغيل تُكتب قبل التوقيع، مشروعاً بمشروع.`,
        `${I('Symloop')} هي الاختيار المناسب إذا أردتم بناء برنامج على المقاس لشركة التنظيف الخاصة بكم، أو تطبيق جوال لأعوانكم ومشرفيكم، أو فضاء عبر الإنترنت لزبائنكم. وإذا كان برنامج جاهز يتّبع طريقة عملكم أصلاً، فابدؤوا به.`,
        `وللتفصيل: [البرمجيات على المقاس ومنصات الويب](${L.soft})، و[تطبيقات الجوال](${L.mobile})، و[الذكاء الاصطناعي](${L.ai})، و[ما الذي تستلمونه حين تعملون مع ${I('Symloop')}](${L.avec}).`,
        `وللحديث عن ذلك، تكفي ثلاثة أسطر: عدد المواقع والأعوان، والطريقة التي يُتابَع بها دفتر المهام والبرنامج الزمني والتفتيش اليوم، وآخر شكوى لم تجدوا لها جواباً. [اكتبوا إلى ${I('Symloop')}](${L.contact}).`,
      ] },
      { heading: 'أسئلة شائعة', body: [], faq: [
        { q: 'ما هو برنامج شركة التنظيف؟', a: `هو أداة تحفظ الخدمة الموعودة لكل زبون والخدمة المنجزة: دفتر المهام منطقة بمنطقة وقائمة مهام كل زيارة، وبطاقة الموقع بمفاتيحها وتعليماتها، والمعاينة وعرض السعر، وشاشة العون، والبرنامج الزمني والتعويضات، وتسجيل الحضور في الموقع، والتفتيش ومهام الإعادة، والتقرير الشهري، والشكاوى، والمواد والآلات، والعقود، ولوحة المسيّر. ويُبحث عنه بالفرنسية بكلمات ${I('« logiciel société de nettoyage »')} أو ${I('« logiciel entreprise de nettoyage »')} أو ${I('« logiciel devis nettoyage »')}.` },
        { q: 'ألا يكفي برنامج لتوزيع الفرق لشركة التنظيف؟', a: `البرنامج الزمني يقول من يذهب إلى أين ومتى. ولا يقول ما يجب إنجازه في كل منطقة في ذلك اليوم، ولا ما أُنجز. وإذا كانت صعوبتكم الوحيدة أن تعرفوا من يعمل غداً، فأداة لتوزيع الفرق تكفي: [برنامج الفرق](${L.planning}). وإذا كان زبائنكم يسألون عمّا أُنجز، فيلزم أيضاً دفتر المهام، والزيارة المؤشَّر عليها منطقة بمنطقة، والتفتيش.` },
        { q: 'كيف لا ننسى بعد اليوم مهمة شهرية مثل الزجاج؟', a: `بكتابتها مرة واحدة في دفتر المهام مع تكرارها: يضعها البرنامج في قائمة الزيارة المناسبة. وإذا وقع التاريخ في يوم بلا زيارة، انتقلت إلى الزيارة التالية حسب قاعدتكم؛ وإذا لم تُنجز، بقيت مطلوبة وظاهرة. وفي مثال الصفحة، زجاج المدخل الذي فات يوم ${I('07/02/2027')} استُدرك يوم ${I('08/02/2027')}.` },
        { q: 'بماذا نجيب زبوناً يقول إن قاعة لم تُنظَّف؟', a: `بفتح زيارة ذلك اليوم: كل منطقة فيها تحمل ساعتها، أو السبب الذي منع إنجازها (قاعة مقفلة، أو اجتماع جارٍ)، مع صورة إذا كان الزبون قد طلبها. وإذا كان على حق، تُنشأ مهمة الإعادة من شكواه، بتاريخ. وليس الهدف أن نكون على حق، بل أن نجيب في دقيقة بالوقائع.` },
        { q: 'ماذا يحدث حين يغيب عون في الصباح الباكر؟', a: `إذا أعلم العون بغيابه، تمّ التعويض عشية الموعد. وإلا، فغياب تسجيل الحضور يُطلق تنبيهاً بعد المدّة التي تحدّدونها (${I(15)} دقيقة في المثال): يقترح البرنامج شخصاً متاحاً يعرف الموقع، والمشرف يقرّر، ويُبلَّغ الزبون بالتأخّر. وفي المثال، تبدأ الزيارة المبرمجة على ${I('06:00')} على ${I('06:45')} وتنتهي على ${I('08:45')}، قبل الافتتاح على ${I('09:00')}.` },
        { q: `هل يتتبّع البرنامج الأعوان بنظام ${I('GPS')}؟`, a: `لا. يُسجَّل الوصول والمغادرة برمز ${I('QR')} موضوع في الموقع، أو بموقع الهاتف الجغرافي الذي يُقرأ في تلك اللحظة فقط. ولا يُقرأ شيء أثناء الزيارة، ولا في الطريق، ولا بعد العمل، وشاشة العون تقول ذلك. والجانب القانوني لهذا الموضوع خارج إطار هذه الصفحة.` },
        { q: 'هل يستطيع من يقرأ قليلاً أن يستعمل التطبيق؟', a: `هذه نقطة انطلاق في التصميم: رموز مصوّرة كبيرة، ولون لكل نوع من المهام، وتعليمة تُسمع، والعربية أو الفرنسية حسب الاختيار، وسؤال واحد في كل مرة، ولا شيء يُكتب. وتُجرَّب الشاشة مع أعوانكم، في موقع حقيقي، قبل تعميمها.` },
        { q: 'كيف نُعدّ عرض سعر للتنظيف دون نسيان منطقة؟', a: `انطلاقاً من معاينة في المكان على هاتف: الطوابق، والمناطق، والمساحات بالمتر المربع، وأنواع الأرضيات، والنوافذ، والصور، والمناطق التي لم تُعايَن مسجّلة كذلك. ويُبنى عرض السعر من هذه المعاينة، ويحفظ نسخه وقبول الزبون. وفي مثال الصفحة، كانت النسخة المكتوبة من الذاكرة تعدّ ${I(500)} م²؛ والمعاينة تجد ${I(620)} م²، بطابق إضافي. ولا تعطي هذه الصفحة أي سعر للمتر المربع.` },
        { q: 'كيف ننظّم تفتيش جودة التنظيف؟', a: `بشبكة لكل منطقة مأخوذة من دفتر المهام، ونتيجتين: مطابق أو للإعادة. وكل منطقة للإعادة تُنشئ مهمة بتاريخ؛ ويُقرأ منحى الموقع بعدد المناطق المطابقة، ويُنبَّه إلى الموقع الذي يتراجع. وفي المثال، ${I(4)} مناطق مطابقة من ${I(6)} للمرة الثانية على التوالي تُطلق تنبيهاً. ولا تعطي هذه الصفحة معايير للنظافة: إنها تُتّفق بينكم وبين زبونكم.` },
        { q: 'ماذا يرى الزبون؟', a: `ما تقرّرونه معه: تقرير شهري أو فضاء عبر الإنترنت، بزياراته المبرمجة والمنجزة، ومهامه المنجزة والمستدركة، وتفتيشاته، وبلاغاته، وشكاواه. ولا يرى إلا مواقعه. ويقرأ شخص التقرير قبل إرساله.` },
        { q: 'كيف نتابع المواد والآلات الموزّعة على المواقع؟', a: `لكل موقع قائمة مواد بحدّ؛ ويطلب العون ما ينقص بلمس صورة، وتُحضَّر جولة التوزيع من هذه الطلبات. وكل آلة تحمل رمزاً: قراءته واختيار موقع يكفيان لقول أين هي، ويحفظ السجلّ من نقلها. وتواريخ الصيانة هي التي تُدخلونها.` },
        { q: 'من يستطيع تطوير برنامج لشركة التنظيف في الجزائر، وكم يكلّف؟', a: `البرنامج الجاهز يُطلب من ناشره. والبرنامج المصنوع لشركتكم يُطلب من شركة تطوير. و${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف التي سلّمت أكثر من ${I(100)} مشروع، تُستشار لبرنامج على المقاس، أو تطبيق جوال، أو منصة ويب. وهذه الصفحة لا تعطي أي سعر. فالنطاق يكبر مع المعاينة وعرض السعر، وفضاء الزبون، والآلات، والأشغال الظرفية، والذكاء الاصطناعي؛ ويصغر حين تقتصر النسخة الأولى على بطاقة الموقع، ودفتر المهام، والزيارة المؤشَّر عليها، وتسجيل الحضور. والسعر يُكتب قبل التوقيع، بجانب قائمة ما يدخل فيه.` },
      ] },
    ],
    pullQuotes: [
      { after: 2, text: 'المهمة الشهرية لا ينبغي أن تتوقّف على ذاكرة أحد.' },
      { after: 9, text: 'التفتيش الذي ينتهي في درج لا يفيد العون ولا الزبون.' },
    ],
    cta: { eyebrow: 'برنامج شركة التنظيف الخاصة بكم', title: 'لنتحدث عن مواقعكم، وعقودكم، وفرقكم', body: `أرسلوا ثلاثة أسطر: عدد المواقع والأعوان، والطريقة التي يُتابَع بها دفتر المهام والبرنامج الزمني والتفتيش اليوم، وآخر شكوى لم تجدوا لها جواباً. سلّمت ${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف، أكثر من ${I(100)} مشروع. نطاق عمل مكتوب قبل البدء، وعرض تجريبي كل أسبوعين، والكود والحسابات باسم مؤسستكم.` },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.gardiennage, kind: 'الحراسة', name: 'شركة الحراسة: المراكز، والدوريات، وسجلّ الأحداث' },
      { href: L.planning, kind: 'البرنامج الزمني', name: 'برنامج الفرق: الحاجات، والقيود، والتبادل' },
      { href: L.pointeuse, kind: 'الحضور', name: 'آلة الحضور والتسجيل المتنقل: كشف الساعات دون إعادة إدخال' },
      { href: L.terrain, kind: 'الميدان', name: 'التدخّلات الميدانية: التجهيزات، وأوامر العمل، والصيانة الوقائية' },
      { href: L.location, kind: 'التنظيف', name: 'الكراء الموسمي: التقويم، والتنظيف، والوصول' },
      { href: L.avec, kind: `العمل مع ${I('Symloop')}`, name: 'ما الذي تستلمونه: نطاق مكتوب، وعروض تجريبية، والكود باسمكم' },
    ] },
  },
};

const KEYWORDS = "logiciel société de nettoyage, logiciel entreprise de nettoyage, logiciel entreprise de propreté, logiciel planning entreprise de nettoyage, logiciel gestion entreprise de nettoyage, logiciel devis nettoyage, application société de nettoyage, logiciel société de nettoyage algérie, logiciel société de nettoyage 2027, cahier des charges nettoyage, liste de tâches de nettoyage par zone, fréquence de nettoyage, planning des agents d'entretien, remplacement d'un agent absent, pointage sur site QR, pointage hors ligne, contrôle qualité nettoyage, grille de contrôle nettoyage, conforme à reprendre, rapport mensuel de nettoyage, espace client nettoyage, réclamation client nettoyage, relevé de surfaces, devis nettoyage bureaux, clés et badges, produits et consommables par site, suivi des machines de nettoyage, nettoyage fin de chantier, meilleur logiciel société de nettoyage, qui peut développer un logiciel pour société de nettoyage en Algérie, cleaning company software Algeria, commercial cleaning software, cleaning quality inspection app, برنامج شركة التنظيف, تطبيق شركة التنظيف, برنامج تسيير شركة التنظيف, أعوان التنظيف";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}
export async function getStaticProps({ locale }) { return { props: { ...(await serverSideTranslations(locale, ['common'])) } }; }
