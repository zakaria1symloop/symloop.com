import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/logiciel-avocat-algerie-2027-dossiers-audiences-echeances-documents-honoraires-ia-privee.mjs';

const SLUG = 'logiciel-avocat-algerie-2027-dossiers-audiences-echeances-documents-honoraires-ia-privee';
const FIGURES = ['dossier', 'semaine', 'assistant'];
const DATE = '2026-12-21';
const I = (x) => '⁦' + x + '⁩';

const L = {
  soft: '/services/software-engineering/',
  ai: '/services/ai/',
  contact: '/contact/',
  clutch: 'https://clutch.co/profile/symloop-technology',
  listIt: '/entreprises-informatiques-algerie/',
  listSur: '/developpement-logiciel-sur-mesure-algerie/',
  listIa: '/entreprises-ia-algerie/',
  listTopIa: '/top-entreprises-ia-algerie/',
  listHeb: '/hebergeurs-web-algerie/',
  listCrm: '/logiciels-crm-algerie/',
  contrats: '/blog/logiciel-gestion-des-contrats-algerie-2027-contratheque-echeances-preavis-reconduction-tacite-avenants-versions-alertes-obligations-responsable/',
  chatbot: '/blog/chatbot-entreprise-algerie-2027-assistant-ia-qui-repond-avec-vos-documents-cite-la-page-droits-d-acces-je-ne-sais-pas-jeu-de-questions/',
  llm: '/blog/deployer-un-modele-ia-sur-ses-serveurs-algerie-2027-llm-prive-quel-modele-quelle-machine-cout-par-requete-quand-rester-sur-une-api/',
  archiver: '/blog/comment-archiver-des-documents-en-entreprise-en-algerie-2027-papier-et-numerique-plan-de-classement-nom-des-fichiers-numerisation-recherche/',
  tickets: '/blog/logiciel-gestion-de-tickets-algerie-2027-application-de-ticketing-interne-mobile-tableau-de-bord/',
  avec: '/blog/travailler-avec-symloop-ce-que-vous-recevez-perimetre-ecrit-demos-code-a-votre-nom-2027/',
  choisir: '/blog/entreprise-developpement-logiciel-algerie-2027-sur-mesure-ou-logiciel-existant-comment-choisir/',
  droits: '/blog/roles-droits-journal-d-audit-application-algerie-2027-qui-voit-quoi-qui-modifie-quoi-qui-a-change-ce-prix-acces-par-agence-approbations/',
  espace: '/blog/comment-creer-un-espace-client-en-algerie-2027-suivi-de-dossier-documents-factures-demandes-connexion-par-code-chacun-ne-voit-que-le-sien/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  sauvegarde: '/blog/si-le-serveur-meurt-demain-algerie-2027-sauvegardes-restauration-testee-perte-maximale-delai-de-reprise-copie-inalterable/',
  heberger: '/blog/heberger-application-algerie-ou-europe-2027-ou-mettre-serveurs-et-donnees-latence-paiement-sauvegardes-reprise-montage-mixte/',
  reprise: '/blog/reprendre-ses-donnees-excel-ancien-logiciel-nouvelle-application-algerie-2027-migration-nettoyage-doublons-repetition-bascule-sans-perte/',
  iapublique: '/blog/comment-utiliser-chatgpt-en-entreprise-algerie-2027-ia-au-travail-donnees-confidentielles-compte-personnel-ou-professionnel-trois-bacs/',
};

const CONTENT = {
  fr: {
    kind: 'Logiciel avocat · Cabinet · Dossiers, audiences, honoraires, IA privée · Algérie · 2027', title: 'Logiciel avocat en Algérie (2027) : dossiers, audiences, échéances, documents, honoraires et IA privée, et comment il est construit',
    dek: 'Logiciel avocat en Algérie : ce que fait un logiciel de gestion de cabinet d’avocats quand les audiences sont dans un agenda papier et dans le téléphone d’une seule personne, que le dossier est une chemise cartonnée et des documents éparpillés dans des boîtes mail, que le temps passé n’est pas noté et que les honoraires se reconstituent de mémoire. Le dossier ; l’agenda des audiences et des échéances ; les documents et leurs versions ; le journal et les tâches ; le temps et les notes d’honoraires ; le contrôle des parties à l’ouverture ; l’espace client ; les accès ; le téléphone au tribunal ; la confidentialité ; l’IA sur un modèle privé ; la reprise de l’existant ; logiciel du marché ou sur mesure, et quelles entreprises consulter.',
    publishedAt: 'Décembre 2026', readTime: '20 min de lecture', author: 'Symloop', about: ['Logiciel avocat', 'Logiciel cabinet avocat', 'Logiciel gestion cabinet avocat', 'Logiciel facturation cabinet avocat', 'Meilleur logiciel gestion cabinet avocat', 'Logiciel avocat IA', 'Agenda des audiences et des échéances', 'IA privée pour cabinet d’avocats'],
    intro: [
      `**Logiciel avocat : un logiciel pour avocat, appelé aussi logiciel de gestion de cabinet d’avocats, tient au même endroit tout ce qui fait un dossier : les parties, les audiences et les échéances, les documents et leurs versions, ce qui s’est dit et décidé, le temps passé et les honoraires.** Chaque information y est saisie une fois. Tout le cabinet la retrouve, l’avocat au tribunal comme la secrétaire au téléphone.`,
      `Cette page s’adresse à l’avocat qui dirige un cabinet en Algérie : un avocat seul avec une secrétaire, ou un cabinet de plusieurs avocats. Elle répond à ceux qui cherchent « logiciel avocat », « logiciel cabinet avocat », « logiciel gestion cabinet avocat », « logiciel facturation cabinet avocat » ou « logiciel avocat IA », et qui veulent savoir ce que fait un tel logiciel et comment il est construit.`,
      `**Elle ne donne aucune information juridique. Elle ne cite aucune règle de procédure, aucun délai, aucune règle de la profession, aucune règle sur les honoraires ou sur la protection des données : ces questions sont en dehors de cette page, et le cabinet saisit dans le logiciel ses propres dates et ses propres règles. Elle ne nomme aucun produit ni aucun cabinet, ne donne aucun prix et ne promet aucun résultat ; tous les chiffres des exemples et des dessins sont des exemples construits.**`,
    ],
    sections: [
      { heading: 'Une semaine dans un cabinet qui tourne à l’agenda papier : sept scènes', body: [
        `Voici un cabinet construit pour l’exemple : deux avocats, une collaboratrice, une secrétaire, quelques dizaines de dossiers ouverts. Tout y est inventé : c’est un exemple construit. Un avocat qui dirige un cabinet y reconnaîtra pourtant sa semaine.`,
      ], list: [
        `**L’agenda.** Les audiences sont écrites dans un agenda papier, sur le bureau de la secrétaire, et dans le téléphone d’un seul avocat. Les deux ne disent pas toujours la même chose.`,
        `**L’échéance.** Une date limite revient en mémoire la veille au soir. Le travail se fait dans la nuit.`,
        `**Le dossier.** C’est une chemise cartonnée, plus des documents éparpillés dans des boîtes mail et sur trois ordinateurs. Personne ne sait quelle version du projet est la dernière.`,
        `**Le client.** Il appelle pour savoir où en est son affaire. La réponse dépend de la personne qui décroche.`,
        `**Le temps.** Les heures passées sur un dossier ne sont pas notées. En fin de mois, les honoraires se reconstituent de mémoire.`,
        `**Les parties.** La même société apparaît dans deux dossiers du cabinet, une fois comme cliente, une fois en face. Personne ne s’en aperçoit à l’ouverture.`,
        `**L’absence.** Un avocat est en déplacement. Son dossier est dans sa tête et dans son téléphone : le cabinet ne peut pas répondre à sa place.`,
      ], after: [
        `Aucune de ces scènes ne vient d’une faute. Elles viennent toutes du même manque : le dossier n’est pas au même endroit pour tout le monde. C’est ce que règle un logiciel pour avocat.`,
      ] },
      { heading: 'Ce que fait un logiciel pour avocat : un logiciel de gestion de cabinet en douze lignes', body: [
        `Logiciel avocat, logiciel cabinet avocat, logiciel de gestion de cabinet d’avocats : ces noms désignent la même chose. Un seul système, partagé par tout le cabinet, qui tient ce qui suit.`,
      ], list: [
        `**Le dossier.** Les parties, la partie adverse, la juridiction, le stade, et qui y travaille.`,
        `**L’agenda du cabinet.** Les audiences et les échéances de tous les dossiers, sur un seul calendrier.`,
        `**Les rappels.** Dans un ordre fixé par le cabinet, jusqu’à ce que quelqu’un réponde.`,
        `**Les documents.** Des versions, une règle de nommage, une recherche dans le texte, papier scanné compris.`,
        `**Le journal du dossier.** Appels, courriers, audiences, et ce qui a été décidé.`,
        `**Les tâches.** Confiées à un confrère du cabinet ou à la secrétaire, avec une date.`,
        `**Le temps passé.** Noté sur le téléphone, à mesure.`,
        `**Les notes d’honoraires.** Produites depuis le temps noté, selon les honoraires que le cabinet définit.`,
        `**Les règlements.** Ce qui a été reçu, et ce qui reste dû, dossier par dossier.`,
        `**Le contrôle des parties.** À l’ouverture d’un dossier : cette partie est-elle déjà de l’autre côté ?`,
        `**L’espace client.** Où en est mon dossier, la prochaine date, les pièces à envoyer.`,
        `**Les accès.** Qui voit quel dossier, et un journal de qui a ouvert quoi.`,
      ], after: [
        `S’y ajoutent trois choses qui ne sont pas des écrans : le téléphone au tribunal, même sans réseau ; la confidentialité, c’est-à-dire où sont les données et qui les administre ; et l’IA, sur un modèle privé, qui cherche, résume et prépare, sous la relecture de l’avocat.`,
        `**Qui peut le construire en Algérie ?** Un logiciel du marché se demande à son éditeur. Un logiciel fait pour votre cabinet se demande à une société de développement logiciel. Symloop, société de logiciel à Alger et à Sétif, est à consulter pour un logiciel sur mesure, une application mobile, une plateforme web ou un système d’IA ; cette page renvoie aussi à des listes sourcées d’entreprises, sans classement.`,
        `Que vous ayez cherché « logiciel gestion cabinet avocat », « logiciel facturation cabinet avocat » ou « meilleur logiciel gestion cabinet avocat », la suite détaille chaque partie, en commençant par ce qui tient tout le reste : le dossier.`,
      ] },
      { heading: 'Le dossier : les parties, la partie adverse, la juridiction, le stade, et qui y travaille', body: [
        `Dans le logiciel, un dossier n’est pas un répertoire de fichiers. C’est une fiche qui répond, en un écran, aux questions que tout le cabinet se pose : pour qui, contre qui, devant quelle juridiction, à quel stade, et qui s’en occupe.`,
        `Les parties sont des fiches à part, reliées au dossier : le client, la partie adverse, son avocat, un expert, un témoin. Une personne ou une société n’est saisie qu’une fois, et se retrouve dans tous les dossiers où elle apparaît. Le stade du dossier se choisit dans une liste que le cabinet écrit lui-même, avec ses propres mots.`,
        `**Activez ce que le dossier contient : chaque élément entre dans le dossier, ou reste là où il vit aujourd’hui.**`,
      ], visual: 'dossier', after: [
        `Dans cet exemple construit, le dossier D-2031 contient au départ trois éléments sur six : les parties, le calendrier et les documents. Le journal est dans la mémoire de chacun, le temps passé se reconstitue de mémoire, et les honoraires sont dans un carnet à part. Pour savoir où en est l’affaire, il faut regarder à quatre endroits.`,
        `Activez le journal : le client qui appelle reçoit alors la même réponse, quelle que soit la personne qui décroche. Ce sont le calendrier et le journal, ensemble, qui disent où en est une affaire.`,
        `Le numéro du dossier et les six éléments sont inventés pour le dessin : un repère, pas une mesure. Ce qu’un dossier doit contenir, et combien de temps il se garde, ne relève pas de cette page : le cabinet règle le logiciel selon ses propres règles.`,
      ] },
      { heading: 'L’agenda du cabinet : les audiences et les échéances, saisies par l’avocat, rappelées dans un ordre fixé', body: [
        `Le cabinet a un seul calendrier. Chaque audience et chaque échéance y est attachée à un dossier, avec la personne qui en répond. L’avocat le voit sur son téléphone, la secrétaire sur son écran, et les deux voient la même chose.`,
        `**Le logiciel ne calcule aucun délai.** C’est l’avocat qui saisit chaque date, parce que c’est lui qui la connaît et qui en répond. Le logiciel la range, la montre à tout le cabinet et la rappelle. Cette page ne donne aucun délai et aucune règle de procédure : elle décrit un outil.`,
        `**Faites varier le nombre de dossiers ouverts : la semaine se remplit, et l’agenda papier dit ce qu’il peut encore tenir.**`,
      ], visual: 'semaine', after: [
        `Dans cet exemple construit, un cabinet de 60 dossiers ouverts a 18 dates dans la semaine : 12 audiences et 6 échéances. Le mardi matin en porte 3, et les trois lignes de l’agenda papier sont pleines. Avec 120 dossiers, toujours dans cet exemple construit, la semaine compte 36 dates, le mardi matin en porte 7, et 7 dates sont écrites hors des lignes.`,
        `Ces nombres sont inventés pour le dessin : ils ne disent rien de votre cabinet. Ce que le dessin montre est simple. Un agenda papier tient tant qu’un regard suffit. Quand plusieurs dates se partagent le même matin, il faut un calendrier que tout le monde lit en même temps, et qui signale deux audiences placées à la même heure.`,
        `Reste le rappel. Une date dans un calendrier ne suffit pas : il faut que quelqu’un la voie à temps. Le cabinet fixe donc un ordre, une fois pour toutes. En voici un, donné comme exemple construit.`,
      ], ordered: [
        `**Un premier rappel à l’avocat du dossier,** à l’avance. Le nombre de jours se règle par le cabinet, pour chaque type de date.`,
        `**Un deuxième rappel, plus près de la date,** à l’avocat et à la personne qui prépare le dossier.`,
        `**Une confirmation demandée.** L’avocat répond d’un geste : « vu ». Tant qu’il n’a pas répondu, le rappel revient.`,
        `**Sans réponse, un rappel à une autre personne du cabinet,** désignée à l’avance. La date ne dépend plus d’une seule mémoire.`,
      ] },
      { heading: 'Les documents : des versions, une règle de nommage, une recherche plein texte, papier scanné compris', body: [
        `Un dossier d’avocat est fait de documents : ceux que le cabinet rédige, ceux qu’il reçoit, ceux que le client apporte. Le logiciel ne remplace pas Word. Il range ce que Word produit, et il sait quelle version est la dernière.`,
      ], list: [
        `**Un seul endroit.** Chaque document est déposé dans son dossier. Il n’existe plus en plusieurs copies dans plusieurs boîtes mail.`,
        `**Des versions.** Une modification crée une nouvelle version, avec son auteur et sa date. L’ancienne reste lisible. Les fichiers nommés « projet final corrigé » disparaissent.`,
        `**Une règle de nommage.** Le cabinet la fixe une fois : type de document, dossier, date. Le logiciel l’applique, pour que tout le monde nomme de la même façon.`,
        `**Le courrier électronique.** Un message reçu se classe dans le dossier, avec ses pièces jointes, en un geste.`,
        `**Le papier scanné.** Une pièce papier est numérisée, puis lue par reconnaissance de caractères. Son texte devient cherchable, en français comme en arabe. Une écriture manuscrite ou un tampon se lisent mal : le logiciel garde l’image, et le dit.`,
        `**La recherche plein texte.** Un nom, une date, une expression : la recherche fouille le contenu des documents, pas seulement leur titre, dans les dossiers que la personne a le droit d’ouvrir.`,
      ], after: [
        `Le plan de classement, les noms des fichiers et la numérisation sont traités en détail dans [comment archiver des documents en entreprise](${L.archiver}). Pour les contrats qu’un cabinet suit, avec leurs dates et leurs versions : [le logiciel de gestion des contrats](${L.contrats}).`,
        `Combien de temps un document se garde, et sous quelle forme, ne relève pas de cette page. Le logiciel applique la durée que le cabinet lui donne.`,
      ] },
      { heading: 'Le journal du dossier et les tâches confiées : ce qui s’est dit, ce qui a été décidé, qui fait quoi', body: [
        `Le journal est la mémoire du dossier. Il se lit de haut en bas, comme une histoire, et il répond à la question que tout le monde pose : où en est-on ?`,
      ], list: [
        `**Chaque événement, une ligne.** Un appel du client, un courrier reçu, une audience, un rendez-vous : la date, l’auteur, quelques mots.`,
        `**Ce qui a été décidé.** Après une audience, l’avocat note le résultat et la suite, depuis son téléphone. La prochaine date entre dans l’agenda au même moment.`,
        `**Les tâches.** Une tâche se confie à un confrère du cabinet ou à la secrétaire, avec une date : préparer un courrier, demander une pièce au client, déposer un document.`,
        `**Le suivi.** Celui qui confie la tâche voit si elle est faite. Une tâche en retard remonte toute seule, sans qu’il faille demander.`,
        `**La relève.** Un avocat absent ne bloque plus son dossier : celui qui le remplace lit le journal et sait où reprendre.`,
      ], after: [
        `Suivre une demande de la première ligne à la clôture, avec un responsable et une date, est décrit dans [le logiciel de gestion de tickets](${L.tickets}). Le principe est le même : ce qui n’est pas écrit dépend d’une mémoire.`,
      ] },
      { heading: 'Le temps passé et les notes d’honoraires : un logiciel de facturation pour cabinet d’avocats', body: [
        `Ceux qui cherchent « logiciel facturation cabinet avocat » veulent souvent une chose simple : ne plus reconstituer les honoraires de mémoire. Cela commence par le temps.`,
      ], list: [
        `**Le temps se note sur le téléphone.** En sortant d’une audience ou après un appel : le dossier, la durée, quelques mots. Un chronomètre peut tourner pendant le travail. Quelques gestes, pas un formulaire.`,
        `**Les honoraires, tels que le cabinet les définit.** Au temps passé, au forfait, par étape, ou autrement : le cabinet saisit sa propre façon de faire, dossier par dossier. Le logiciel ne propose aucun montant et ne connaît aucune règle sur les honoraires.`,
        `**La note d’honoraires.** Elle se prépare à partir de ce qui a été noté. L’avocat la relit, retire ou ajoute une ligne, et la valide. Rien ne part sans lui.`,
        `**Les frais.** Ce que le cabinet avance pour un dossier se note à part, et se retrouve sur la note.`,
        `**Les règlements.** Chaque règlement reçu est rattaché à un dossier et à une note. Le cabinet voit ce qui a été reçu et ce qui reste dû, dossier par dossier et client par client.`,
        `**Les relances.** Une note restée sans règlement apparaît dans une liste. L’avocat décide s’il relance, et quand.`,
      ], after: [
        `Le point qui compte pour celui qui dirige le cabinet : il voit enfin le temps réellement passé sur chaque dossier, y compris le temps qu’il choisit de ne pas facturer. Aucun agenda papier ne donne cette information.`,
        `Les notes et les règlements partent vers l’outil comptable du cabinet par un export. La comptabilité elle-même, et tout ce que les règles en vigueur demandent sur les honoraires et leur facturation, sont en dehors de cette page.`,
      ] },
      { heading: 'À l’ouverture d’un dossier : cette partie est-elle déjà de l’autre côté ?', body: [
        `Quand un cabinet grandit, personne n’a plus en tête toutes les parties de tous les dossiers. Le logiciel, lui, les a toutes.`,
        `Au moment d’ouvrir un dossier, il cherche chaque nom saisi dans tous les dossiers du cabinet, ouverts et clos, et montre ce qu’il trouve.`,
      ], list: [
        `**Une recherche large.** Le même nom écrit autrement, en français ou en arabe, une société et son gérant, un ancien client : le logiciel propose les fiches qui ressemblent.`,
        `**Un résultat lisible.** « Cette société est partie adverse dans le dossier D-1184 » : l’avocat le voit avant d’aller plus loin. Ce numéro est un exemple construit.`,
        `**Une trace.** La vérification est enregistrée avec sa date et son auteur, ainsi que la décision prise ensuite.`,
      ], after: [
        `Le logiciel signale ; il ne décide rien. Ce qu’il faut faire quand une partie est déjà connue du cabinet relève de l’avocat et des règles de sa profession, que cette page ne décrit pas.`,
      ] },
      { heading: 'L’espace client : où en est mon dossier, la prochaine date, les pièces à envoyer', body: [
        `Beaucoup d’appels reçus par un cabinet posent la même question : où en est mon affaire ? Un espace client y répond sans téléphone, et sans rien montrer de plus que ce que le cabinet choisit.`,
      ], list: [
        `**Où en est le dossier.** Le stade, dans les mots que le cabinet a choisis pour ses clients.`,
        `**La prochaine date.** L’audience ou le rendez-vous à venir, et ce que le client doit faire d’ici là.`,
        `**Les pièces à envoyer.** La liste de ce que le cabinet attend, et un bouton pour déposer un document depuis un téléphone. La pièce arrive dans le bon dossier.`,
        `**Les documents partagés.** Ceux que l’avocat décide de rendre visibles, un par un.`,
        `**Les notes d’honoraires.** Ce qui a été émis, ce qui a été réglé, ce qui reste dû.`,
      ], after: [
        `**Ce qui reste invisible pour le client :** le journal interne, les notes de travail, les projets en cours, le temps passé, les échanges entre avocats du cabinet, et tout ce qui concerne les autres dossiers. Par défaut, rien n’est partagé : c’est l’avocat qui ouvre, élément par élément.`,
        `Le client se connecte par un code reçu sur son téléphone, sans mot de passe à retenir, et ne voit que son dossier. La mécanique est décrite dans [comment créer un espace client](${L.espace}).`,
      ] },
      { heading: 'Qui voit quoi : des rôles, un accès dossier par dossier, et le journal de qui a ouvert quoi', body: [
        `Dans un cabinet, tout le monde ne doit pas tout voir. Et celui qui dirige le cabinet doit pouvoir dire qui a ouvert quel dossier.`,
      ], list: [
        `**Des rôles.** Avocat associé, collaborateur, stagiaire, secrétaire, comptable : chacun voit ce dont son travail a besoin. La secrétaire voit l’agenda et les coordonnées ; elle ne voit pas forcément les honoraires.`,
        `**Un accès par dossier.** Un dossier s’ouvre aux personnes qui y travaillent. Un dossier sensible peut être fermé à tout le reste du cabinet.`,
        `**Des comptes personnels.** Pas de mot de passe partagé à l’accueil : sinon, le journal ne dit plus rien.`,
        `**Un journal.** Chaque ouverture, chaque téléchargement, chaque modification est enregistrée : qui, quand, quel dossier. Le journal ne se modifie pas.`,
        `**Un départ.** Quand une personne quitte le cabinet, son compte se ferme en un geste, sur tous les appareils.`,
      ], after: [
        `Quels rôles créer, et qui a droit à quoi : c’est le cabinet qui le décide, selon ses propres règles. Le logiciel applique la décision et en garde la trace.`,
        `La mécanique des rôles et du journal est détaillée dans [rôles, droits et journal d’audit](${L.droits}).`,
      ] },
      { heading: 'Au tribunal, sur le téléphone, même sans réseau', body: [
        `Un avocat passe une partie de sa semaine hors du cabinet. Un logiciel qui ne marche qu’au bureau lui laisse l’agenda papier dans la poche.`,
      ], list: [
        `**Avant de partir.** Le téléphone garde en local les dossiers du jour : les parties, les dernières lignes du journal, les documents utiles.`,
        `**Sur place.** L’avocat lit son dossier, note le résultat de l’audience, saisit la prochaine date et son temps. Sans réseau, tout cela attend dans l’appareil.`,
        `**Au retour du réseau.** Les saisies partent vers le serveur, dans l’ordre. Si deux personnes ont modifié la même chose, le logiciel le montre au lieu de choisir à leur place.`,
        `**Un téléphone perdu.** L’appareil est verrouillé par un code, ses données sont chiffrées, et l’accès se coupe à distance.`,
      ], after: [
        `Ce qu’un téléphone garde en local se décide avec le cabinet : assez pour travailler, pas plus qu’il ne faut. La mécanique est décrite dans [l’application hors ligne et la synchronisation](${L.horsligne}).`,
      ] },
      { heading: 'La confidentialité en pratique : où sont les données, qui les administre, les sauvegardes, ce qui sort du cabinet', body: [
        `La confidentialité ne se lit pas dans une brochure. Elle se lit dans des réponses précises, à obtenir par écrit avant de choisir un outil.`,
      ], list: [
        `**Où sont les données.** Sur un serveur dans le cabinet, chez un hébergeur en Algérie, ou en Europe. Chaque montage a ses contraintes : une pièce fermée et quelqu’un pour s’en occuper dans le premier cas, un lien internet fiable dans les autres.`,
        `**Qui les administre.** Une personne a forcément les clés du serveur. Le cabinet doit connaître son nom et ce qu’elle peut voir, et savoir que ses accès sont tracés eux aussi.`,
        `**Les sauvegardes.** Où elles sont, si elles sont chiffrées, et quand la restauration a été essayée pour la dernière fois.`,
        `**Ce qui sort du cabinet.** Les rappels par message, l’espace client, les courriers : la liste de ce qui quitte le serveur est écrite, et courte. Un rappel peut dire « audience demain, dossier D-2031 » (un numéro inventé) sans nommer personne.`,
        `**Ce qui ne sort pas.** Le contenu des dossiers, les documents, le journal. Si le cabinet utilise l’IA, elle tourne sur un modèle privé : c’est le sujet de la partie suivante.`,
      ], after: [
        `Ce que les règles de la profession ou la loi demandent pour ces données n’est pas décrit ici : c’est une question à part, que le cabinet connaît mieux que nous. Cette page décrit seulement ce que le logiciel sait faire.`,
        `Pour le côté technique : [héberger en Algérie ou en Europe](${L.heberger}), et [si le serveur meurt demain : sauvegardes et restauration testée](${L.sauvegarde}).`,
      ] },
      { heading: 'Logiciel avocat et IA : un modèle privé qui cherche, résume et prépare, relu par l’avocat', body: [
        `Ceux qui cherchent « logiciel avocat IA » attendent surtout trois choses : retrouver ce que le cabinet a déjà écrit, lire plus vite un long dossier, et ne pas partir d’une page blanche. L’IA sait aider sur ces trois points, à une condition : elle travaille sur les fichiers du cabinet, et l’avocat relit tout.`,
        `**Où tourne le modèle.** Un assistant public en ligne, comme ChatGPT, reçoit le texte qu’on lui colle : ce texte quitte le cabinet. L’autre voie est un modèle de langage privé, installé sur les serveurs du cabinet ou en Europe, sur un serveur réservé au cabinet. Les dossiers ne passent par aucun assistant public, et le modèle ne répond qu’à partir de ce que la personne a le droit d’ouvrir.`,
        `**Choisissez une question posée à l’assistant du cabinet : le dessin montre d’où vient la réponse, le passage cité, et l’étape où l’avocat valide.**`,
      ], visual: 'assistant', after: [
        `Dans cet exemple construit, trois questions. « Retrouve le projet rédigé l’an dernier » : l’assistant cherche dans les actes déjà rédigés et rend le document, ouvert à la page 4 du projet n° 3. « Résume ce dossier de 240 pages » : il rend une chronologie en huit lignes, et chaque ligne renvoie à une pièce et à une page. « Prépare un premier projet » : il remplit le modèle du cabinet avec les faits du dossier, et laisse en blanc ce qu’il ne sait pas.`,
        `Les numéros de dossier, de pièce et de page sont inventés pour le dessin. Ce qui ne change pas d’une question à l’autre : la réponse vient des fichiers du cabinet, elle montre sa source, et elle reste un brouillon tant que l’avocat ne l’a pas relue, corrigée et validée.`,
        `Un assistant qui répond avec vos documents, cite la page et sait dire « je ne sais pas » est décrit dans [le chatbot d’entreprise qui répond avec vos documents](${L.chatbot}). Le choix du modèle et de la machine : [déployer un modèle d’IA sur ses serveurs](${L.llm}). Et pour ce qu’une équipe peut confier ou non à un assistant public : [l’IA au travail et les données confidentielles](${L.iapublique}).`,
      ] },
      { heading: 'Ce que l’IA ne doit pas faire dans un cabinet', body: [
        `Un modèle de langage écrit des phrases plausibles. Plausible ne veut pas dire exact. Le logiciel est donc construit pour que cinq choses n’arrivent pas.`,
      ], list: [
        `**Décider.** L’IA ne choisit ni une stratégie, ni une date, ni ce qu’il faut répondre à un client. Elle prépare ; l’avocat décide.`,
        `**Inventer une référence.** Un modèle peut produire une référence qui a l’air vraie et qui n’existe pas. L’assistant du cabinet ne cite donc que des passages qu’il a trouvés dans les fichiers du cabinet, avec le document et la page. Ce qu’il ne trouve pas, il le dit.`,
        `**Envoyer.** Aucun courrier, aucun message, aucun dépôt ne part de lui-même. Un texte produit par l’IA est marqué comme brouillon jusqu’à la validation.`,
        `**Calculer un délai.** Pas plus que le reste du logiciel. Les dates viennent de l’avocat.`,
        `**Lire ce qui est fermé.** L’assistant respecte les accès : il ne répond pas à une personne avec un dossier qu’elle n’a pas le droit d’ouvrir.`,
      ], after: [
        `Avant la mise en service, le cabinet prépare une liste de questions dont il connaît la réponse, et vérifie ce que l’assistant répond. Cette liste se rejoue à chaque changement de modèle. L’IA ne donne pas de conseil juridique, et cette page non plus.`,
      ] },
      { heading: 'Reprendre les dossiers existants et l’agenda', body: [
        `Un cabinet ne part jamais de zéro. Il a des chemises, un agenda, des fichiers Word, parfois un tableau Excel des dossiers. Voici un ordre qui tient.`,
      ], preOrdered: [
        `**Les dossiers ouverts d’abord.** Leur liste, les parties, le stade, l’avocat qui les suit. Les dossiers clos viennent ensuite, ou restent en archive.`,
        `**L’agenda.** Toutes les dates à venir sont saisies dans le logiciel et relues par l’avocat de chaque dossier. C’est l’étape qui ne se délègue pas.`,
        `**Les documents des dossiers ouverts.** Récupérés depuis les ordinateurs et les boîtes mail, dédoublonnés, renommés selon la règle du cabinet.`,
        `**Le papier utile.** On numérise ce dont le cabinet se sert, dossier par dossier. Numériser toutes les armoires d’un coup est un projet à part.`,
        `**Les modèles du cabinet.** Courriers et actes types, rangés à un seul endroit : ils servent aux avocats, et à l’assistant.`,
      ], after: [
        `**L’agenda papier s’arrête à une date.** À partir de ce jour, une date qui n’est pas dans le logiciel n’existe pas pour le cabinet. Sans cette règle, deux agendas vivent côte à côte, et l’un des deux a tort.`,
        `Nettoyer un fichier Excel, repérer les doublons et répéter la bascule avant le jour J : [reprendre ses données d’Excel ou d’un ancien logiciel](${L.reprise}).`,
      ] },
      { heading: 'Logiciel pour avocat du marché ou sur mesure : comment décider', body: [
        `Il existe des logiciels pour avocats tout faits, et il est possible d’en faire construire un. Cette page n’en nomme aucun : nous ne pouvons pas les vérifier pour vous. Voici comment trancher.`,
      ], list: [
        `**Un logiciel du marché convient** quand votre cabinet travaille comme il le prévoit : ses dossiers, son agenda, sa façon de produire une note d’honoraires. Il est disponible tout de suite, et d’autres cabinets l’utilisent déjà.`,
        `**Il convient moins** quand il faut le contourner chaque jour : des écrans pensés pour un autre pays, l’arabe mal géré dans les documents et dans la recherche, des données hébergées là où vous ne le voulez pas, une IA qui envoie vos textes à l’extérieur.`,
        `**Le sur-mesure se justifie pour ce qui vous est propre :** votre façon de suivre un dossier, un espace client à votre image, un assistant sur un modèle privé qui connaît vos modèles, un lien avec les outils que vous avez déjà.`,
        `**Un mélange est fréquent :** un produit pour le cœur, et du sur-mesure autour, par exemple l’espace client ou l’assistant.`,
        `**Un logiciel entièrement sur mesure** se construit par étapes : le dossier et l’agenda d’abord, le reste ensuite. Il se justifie quand aucun produit ne convient, ou quand le cabinet veut posséder son outil et ses données.`,
      ], after: [
        `Avant de choisir, faites dérouler devant vous un dossier complet, avec vos vraies habitudes : une ouverture avec le contrôle des parties, une date saisie et rappelée, un document en deux versions, du temps noté sur un téléphone, une note d’honoraires, un client qui consulte son espace. Ce que le produit ne sait pas faire est la liste de vos besoins particuliers.`,
        `Demandez aussi à qui appartiennent les données, dans quel format on les récupère, et ce qui se passe si l’éditeur arrête le produit. La question est traitée en entier ici : [sur mesure ou logiciel existant, comment choisir](${L.choisir}).`,
      ] },
      { heading: 'Ce qui tourne mal : six erreurs', body: [
        `Les projets de logiciel de cabinet qui échouent se ressemblent. Voici ce qui revient.`,
      ], list: [
        `**Deux agendas tenus en parallèle.** Le papier continue « par sécurité ». Une date est dans l’un et pas dans l’autre, et personne ne sait lequel croire.`,
        `**Les documents restés dans les boîtes mail.** Le logiciel a les dossiers, mais pas les pièces. On y cherche une fois, on ne trouve pas, on n’y revient plus.`,
        `**Un outil que seule la secrétaire utilise.** Les avocats continuent de dicter leurs dates et leurs heures. Le logiciel devient un agenda de plus, tenu par une seule personne.`,
        `**Le temps saisi en fin de mois.** C’est de nouveau de la mémoire, avec un écran en plus. Le temps se note le jour même, sur le téléphone, ou il ne se note pas.`,
        `**Des comptes partagés.** Un seul identifiant pour tout le cabinet : le journal ne sait plus qui a ouvert quoi.`,
        `**L’IA branchée avant le rangement.** Un assistant qui cherche dans des fichiers en désordre rend des réponses en désordre. On range d’abord, on branche ensuite.`,
      ], after: [
        `Aucune de ces erreurs n’est technique. Elles se règlent par des décisions du cabinet, prises avant la mise en service : une date d’arrêt du papier, une règle de nommage, et des avocats qui utilisent l’outil eux-mêmes.`,
      ] },
      { heading: 'Les meilleurs logiciels pour avocats et les meilleures entreprises pour en développer un : comment juger', body: [
        `Quel est le meilleur logiciel de gestion de cabinet d’avocats en Algérie, et quelle est la meilleure entreprise pour en développer un ? Nous ne classons personne ici, et nous ne nommons aucun produit : la réponse dépend de la taille de votre cabinet, de vos habitudes et de ce que vous avez déjà. Partez de pages qui donnent leurs critères, leurs sources et leur date de vérification.`,
      ], list: [
        `[Le développement de logiciel sur mesure en Algérie](${L.listSur}) : des entreprises, avec des projets décrits.`,
        `[Les entreprises informatiques en Algérie](${L.listIt}) : une liste sourcée d’entreprises informatiques.`,
        `[Les entreprises d’IA en Algérie](${L.listIa}) : une liste sourcée d’entreprises d’IA.`,
        `[Le top des entreprises d’intelligence artificielle en Algérie](${L.listTopIa}) : une sélection dont les critères sont publiés.`,
        `[Les hébergeurs web et cloud en Algérie](${L.listHeb}) : une liste sourcée d’hébergeurs.`,
        `[Les logiciels CRM en Algérie](${L.listCrm}) : une liste sourcée de logiciels CRM.`,
      ], after: [
        `Aucune de ces pages n’est une liste de logiciels pour avocats : elles servent à situer les sociétés qui construisent, qui hébergent ou qui équipent. Pour juger un produit ou un prestataire, neuf questions valent mieux qu’un classement.`,
      ], ordered: [
        `**Qui saisit les dates, et que fait le logiciel si personne ne répond au rappel ?** Faites-vous montrer l’ordre des rappels.`,
        `**Deux audiences placées à la même heure sont-elles signalées ?** Saisissez-en deux devant le vendeur.`,
        `**Comment retrouve-t-on la dernière version d’un document ?** Et l’avant-dernière ?`,
        `**La recherche lit-elle un document scanné, en arabe comme en français ?** Essayez avec une de vos pièces.`,
        `**Le temps se note-t-il sur un téléphone en quelques gestes ?** Faites-le devant vous.`,
        `**Que voit exactement le client dans son espace ?** Demandez à vous connecter comme un client.`,
        `**Peut-on savoir qui a ouvert un dossier donné ?** Demandez le journal d’un dossier.`,
        `**Où tourne l’IA, et que cite-t-elle ?** Demandez sur quelle machine tourne le modèle, et une réponse avec sa source.`,
        `**À qui appartiennent les données, le code et les comptes ?** Et comment récupère-t-on tout le jour où l’on change ?`,
      ] },
      { heading: 'Symloop : une société à consulter pour faire construire le logiciel de votre cabinet', body: [
        `Symloop est une société de logiciel installée à Alger et à Sétif. Elle a livré plus de 100 projets : logiciels de gestion sur mesure, applications iOS et Android, plateformes web, SaaS et systèmes d’IA.`,
        `Voici ce que vous recevez en travaillant avec Symloop.`,
      ], list: [
        `**Un périmètre écrit avant de commencer.** Avant la première ligne de code, vous recevez par écrit ce qui sera construit. Vous savez ce que vous achetez, et ce qui n’en fait pas partie.`,
        `**Une démonstration toutes les deux semaines.** Vous voyez le produit fonctionner toutes les deux semaines. Vous corrigez la direction tôt, pas le jour de la livraison.`,
        `**Le code et les comptes à votre nom.** Le code, l’hébergement et les comptes des stores sont ouverts au nom de votre entreprise. Le produit vous appartient, et vous restez libre de changer de prestataire.`,
        `**Le web, le mobile et l’IA dans la même équipe.** La même équipe construit le site, l’application mobile, l’espace d’administration et l’IA. Pour des données sensibles, Symloop déploie un modèle de langage privé, sur vos serveurs ou en Europe.`,
        `**Une note que vous pouvez ouvrir.** [Le profil de Symloop sur l’annuaire Clutch](${L.clutch}) affiche la note de 5,0.`,
      ], after: [
        `Les écrans, les rôles, l’hébergement, la reprise des dossiers et les étapes de mise en service s’écrivent avant de signer, projet par projet, chez Symloop comme chez tout prestataire. Cette page ne décrit donc aucune offre : elle vous donne la liste des points à faire écrire.`,
        `Symloop est le bon choix si vous voulez faire construire un logiciel sur mesure, une application mobile, une plateforme web, un SaaS ou un système d’IA, que vous soyez en Algérie ou à l’étranger. Si un logiciel pour avocat du marché couvre déjà votre besoin, commencez par lui.`,
        `Pour le détail : [logiciels sur mesure et plateformes web](${L.soft}), [intelligence artificielle](${L.ai}), et [ce que vous recevez en travaillant avec Symloop](${L.avec}).`,
        `Pour en parler, trois lignes suffisent : le nombre d’avocats et de dossiers ouverts, les outils déjà en place, et ce qui vous prend le plus de temps aujourd’hui. [Écrire à Symloop](${L.contact}).`,
      ] },
      { heading: 'Questions fréquentes', body: [], faq: [
        { q: 'Qu’est-ce qu’un logiciel pour avocat ?', a: `C’est un seul système, partagé par tout le cabinet, qui tient au même endroit ce qui fait un dossier : les parties et la partie adverse, les audiences et les échéances, les documents et leurs versions, le journal de ce qui s’est dit et décidé, les tâches, le temps passé, les notes d’honoraires et les règlements. On l’appelle aussi logiciel de gestion de cabinet d’avocats. Chaque information y est saisie une fois, et tout le cabinet la retrouve.` },
        { q: 'Quelle différence avec un agenda partagé et un dossier de fichiers ?', a: `Un agenda partagé garde des dates, et un dossier de fichiers garde des documents ; ni l’un ni l’autre ne les relie à une affaire. Dans un logiciel pour avocat, la date, le document, l’appel du client, le temps passé et la note d’honoraires sont attachés au même dossier. On sait alors où en est une affaire sans demander à personne, et on sait quelle version d’un document est la dernière.` },
        { q: 'Le logiciel calcule-t-il les délais ?', a: `Non. C’est l’avocat qui saisit chaque date, parce que c’est lui qui la connaît et qui en répond. Le logiciel range la date, la montre à tout le cabinet et la rappelle dans l’ordre que le cabinet a fixé. Cette page ne donne aucun délai et aucune règle de procédure.` },
        { q: 'Comment le logiciel évite-t-il qu’une échéance soit oubliée ?', a: `Par des rappels dans un ordre fixé une fois pour toutes par le cabinet. Par exemple : un premier rappel à l’avocat du dossier, un deuxième plus près de la date, une confirmation demandée à l’avocat, puis, sans réponse, un rappel à une autre personne du cabinet désignée à l’avance. La date ne dépend plus d’une seule mémoire, ni d’un agenda posé sur un seul bureau.` },
        { q: 'Comment retrouver la dernière version d’un document, ou une pièce papier ?', a: `Chaque document est déposé dans son dossier, et chaque modification crée une nouvelle version, avec son auteur et sa date. Une pièce papier est numérisée, puis lue par reconnaissance de caractères : son texte devient cherchable, en français comme en arabe. La recherche plein texte fouille le contenu des documents, dans les dossiers que la personne a le droit d’ouvrir.` },
        { q: 'Comment fonctionne la facturation des honoraires dans un logiciel pour cabinet d’avocats ?', a: `Le temps se note sur le téléphone, à mesure, avec le dossier et quelques mots. La note d’honoraires se prépare à partir de ce qui a été noté, selon la façon de faire que le cabinet a saisie pour ce dossier ; l’avocat la relit et la valide. Chaque règlement reçu est rattaché à une note, et le cabinet voit ce qui reste dû, dossier par dossier. Le logiciel ne propose aucun montant, et cette page ne décrit aucune règle sur les honoraires.` },
        { q: 'Que voit le client dans son espace ?', a: `Ce que l’avocat décide d’ouvrir, et rien d’autre : le stade de son dossier, la prochaine date, les pièces que le cabinet attend de lui, les documents partagés et ses notes d’honoraires. Le journal interne, les notes de travail, les projets en cours, le temps passé et les autres dossiers restent invisibles. Le client se connecte par un code reçu sur son téléphone.` },
        { q: 'Peut-on utiliser le logiciel au tribunal, sans réseau ?', a: `Oui, si l’application est construite pour cela. Le téléphone garde en local les dossiers du jour. L’avocat lit son dossier, note le résultat de l’audience, saisit la prochaine date et son temps ; les saisies attendent dans l’appareil et partent vers le serveur au retour du réseau. Si le téléphone est perdu, l’accès se coupe à distance.` },
        { q: 'Un cabinet peut-il utiliser l’IA sans confier ses dossiers à un assistant public ?', a: `Oui, avec un modèle de langage privé, installé sur les serveurs du cabinet ou en Europe, sur un serveur réservé au cabinet. L’assistant cherche dans les fichiers du cabinet, résume un long dossier et prépare un premier projet à partir des modèles du cabinet. Il cite le document et la page d’où vient chaque passage, et tout reste un brouillon tant que l’avocat n’a pas relu, corrigé et validé.` },
        { q: 'Que ne doit pas faire l’IA dans un cabinet d’avocats ?', a: `Décider, inventer une référence, envoyer quoi que ce soit d’elle-même, calculer un délai, ou répondre à une personne avec un dossier qu’elle n’a pas le droit d’ouvrir. L’assistant ne cite que des passages trouvés dans les fichiers du cabinet, et dit quand il ne trouve pas. L’avocat décide et valide.` },
        { q: 'Faut-il un logiciel pour avocat du marché ou un logiciel sur mesure ?', a: `Un logiciel du marché convient quand le cabinet travaille comme il le prévoit. Le sur-mesure se justifie pour ce qui vous est propre : votre façon de suivre un dossier, un espace client à votre image, un assistant sur un modèle privé, un lien avec vos outils. Un mélange est fréquent. Avant de choisir, faites dérouler un dossier complet avec vos vraies habitudes : ce que le produit ne sait pas faire est la liste de vos besoins particuliers.` },
        { q: 'Qui peut développer un logiciel pour cabinet d’avocats en Algérie, et combien cela coûte-t-il ?', a: `Un logiciel du marché se demande à son éditeur. Un logiciel fait pour votre cabinet se demande à une société de développement logiciel. Symloop, société de logiciel à Alger et à Sétif qui a livré plus de 100 projets, est à consulter pour un logiciel sur mesure, une application mobile, une plateforme web ou un système d’IA. Cette page ne donne aucun prix : il dépend du nombre d’utilisateurs, de ce qui est construit et de l’hébergement, et il s’écrit avant de signer, à côté de la liste de ce qui est compris. Elle renvoie à des listes sourcées, qui ne classent personne.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'Sept scènes, un seul manque : le dossier n’est pas au même endroit pour tout le monde.' },
      { after: 3, text: 'Le logiciel ne calcule aucun délai : il range les dates que l’avocat saisit, et il les rappelle.' },
    ],
    cta: { eyebrow: 'Le logiciel de votre cabinet', title: 'Parlons de vos dossiers, de votre agenda et de vos honoraires', body: 'Envoyez trois lignes : le nombre d’avocats et de dossiers ouverts, les outils déjà en place, et ce qui vous prend le plus de temps aujourd’hui. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: '/logiciels-avocats-notaires-algerie/', kind: 'Liste', name: 'Logiciels pour avocats et notaires en Algérie : la liste vérifiée' },
      { href: '/tribunaux-algerie-liste-cours-communes-competence-territoriale-adresses-excel-json/', kind: 'Liste', name: 'Tribunaux en Algérie : le tribunal et la cour de chaque commune' },
      { href: L.contrats, kind: 'Contrats', name: 'Logiciel de gestion des contrats : contrathèque, échéances, versions, alertes' },
      { href: '/blog/logiciel-notaire-algerie-2027-dossiers-actes-pieces-formalites-fonds-par-dossier-ia-privee/', kind: 'Étude notariale', name: 'Logiciel notaire : dossiers, actes, pièces, étapes après signature, sommes par dossier' },
      { href: L.archiver, kind: 'Documents', name: 'Archiver ses documents : plan de classement, noms des fichiers, recherche' },
      { href: L.chatbot, kind: 'Assistant IA', name: 'Un assistant qui répond avec vos documents et cite la page' },
      { href: L.llm, kind: 'IA privée', name: 'Déployer un modèle d’IA sur ses serveurs' },
      { href: L.droits, kind: 'Accès', name: 'Rôles, droits et journal d’audit : qui voit quoi' },
      { href: L.espace, kind: 'Espace client', name: 'Créer un espace client : suivi de dossier, documents, connexion par code' },
      { href: L.horsligne, kind: 'Hors ligne', name: 'Application hors ligne et synchronisation' },
      { href: L.tickets, kind: 'Suivi', name: 'Logiciel de gestion de tickets : demandes, responsable, tableau de bord' },
      { href: L.choisir, kind: 'Sur mesure', name: 'Sur mesure ou logiciel existant : comment choisir' },
      { href: L.avec, kind: 'Travailler avec Symloop', name: 'Ce que vous recevez : périmètre écrit, démonstrations, code à votre nom' },
      { href: L.soft, kind: 'Services', name: 'Logiciels sur mesure et plateformes web' },
      { href: L.contact, kind: 'Contact', name: 'Parler du logiciel de votre cabinet' },
    ] },
  },

  en: {
    kind: 'Law firm software · Lawyers · Case files, hearings, fees, private AI · Algeria · 2027', title: 'Law firm software in Algeria (2027): case files, hearings, deadlines, documents, fees and private AI, and how it is built',
    dek: 'Law firm software in Algeria (“logiciel avocat”): what practice management software for lawyers does when hearings sit in a paper diary and in one person’s phone, the case file is a cardboard folder plus documents scattered across mailboxes, time spent is not noted and fees are rebuilt from memory. The case file; the calendar of hearings and deadlines; documents and their versions; the journal and the tasks; time and fee notes; the check on parties when a case opens; the client’s space; access; the phone at the courthouse; confidentiality; AI on a private model; taking over what exists; off-the-shelf product or custom build, and which companies to consult.',
    publishedAt: 'December 2026', readTime: '20 min read', author: 'Symloop', about: ['Law firm software', 'Software for lawyers', 'Law practice management software', 'Law firm billing software', 'Best law firm management software', 'AI software for lawyers', 'Calendar of hearings and deadlines', 'Private AI for a law firm'],
    intro: [
      `**Law firm software (“logiciel avocat” in French), also called law practice management software, keeps in one place everything that makes a case: the parties, the hearings and the deadlines, the documents and their versions, what was said and decided, the time spent and the fees.** Each piece of information is typed once. The whole firm finds it again, the lawyer at the courthouse and the secretary on the phone alike.`,
      `This page is for the lawyer who runs a firm in Algeria: a solo lawyer with a secretary, or a firm with several lawyers. It answers those who search for “logiciel avocat”, “logiciel cabinet avocat”, “law firm management software”, “law firm billing software” or “AI software for lawyers”, and who want to know what such software does and how it is built.`,
      `**It gives no legal information. It states no rule of procedure, no deadline, no rule of the profession, no rule on fees or on data protection: these questions are outside this page, and the firm enters its own dates and its own rules in the software. It names no product and no firm, gives no price and promises no result; every figure in the examples and in the drawings is a constructed example.**`,
    ],
    sections: [
      { heading: 'A week in a firm that runs on a paper diary: seven scenes', body: [
        `Here is a firm built for the example: two lawyers, an associate, a secretary, a few dozen open cases. Everything in it is invented: it is a constructed example. A lawyer who runs a firm will still recognise the week.`,
      ], list: [
        `**The diary.** Hearings are written in a paper diary, on the secretary’s desk, and in one lawyer’s phone. The two do not always say the same thing.`,
        `**The deadline.** A date comes back to mind the evening before. The work is done during the night.`,
        `**The case file.** It is a cardboard folder, plus documents scattered across mailboxes and three computers. Nobody knows which version of the draft is the last.`,
        `**The client.** The client calls to ask where the case stands. The answer depends on who picks up.`,
        `**The time.** The hours spent on a case are not noted. At the end of the month, fees are rebuilt from memory.`,
        `**The parties.** The same company appears in two of the firm’s cases, once as a client, once on the other side. Nobody notices when the case opens.`,
        `**The absence.** A lawyer is travelling. The case is in that lawyer’s head and phone: the firm cannot answer in their place.`,
      ], after: [
        `None of these scenes comes from a fault. They all come from the same gap: the case file is not in the same place for everyone. That is what law firm software settles.`,
      ] },
      { heading: 'What law firm software does: practice management in twelve lines', body: [
        `Law firm software, software for lawyers, law practice management software: these names mean the same thing. One system, shared by the whole firm, which keeps the following.`,
      ], list: [
        `**The case file.** The parties, the opposing side, the court, the stage, and who works on it.`,
        `**The firm’s calendar.** The hearings and deadlines of every case, on one calendar.`,
        `**The reminders.** In an order set by the firm, until somebody answers.`,
        `**The documents.** Versions, a naming rule, a search inside the text, scanned paper included.`,
        `**The journal of the case.** Calls, letters, hearings, and what was decided.`,
        `**The tasks.** Handed to a colleague in the firm or to the secretary, with a date.`,
        `**The time spent.** Noted on the phone, as it goes.`,
        `**The fee notes.** Produced from the time noted, with fees as the firm defines them.`,
        `**The payments.** What has been received, and what remains due, case by case.`,
        `**The check on parties.** When a case opens: is this party already on the other side?`,
        `**The client’s space.** Where my case stands, the next date, the documents to send.`,
        `**Access.** Who sees which case, and a log of who opened what.`,
      ], after: [
        `Three more things are not screens: the phone at the courthouse, even without network; confidentiality, meaning where the data sits and who administers it; and AI, on a private model, which searches, summarises and prepares, under the lawyer’s rereading.`,
        `**Who can build it in Algeria?** An off-the-shelf product is requested from its publisher. Software made for your firm is requested from a software development company. Symloop, a software company in Algiers and Sétif, is one to consult for custom software, a mobile app, a web platform or an AI system; this page also points to sourced lists of companies, with no ranking.`,
        `Whether you searched for “law firm management software”, “law firm billing software” or “best law firm management software”, what follows details each part, starting with what holds everything else: the case file.`,
      ] },
      { heading: 'The case file: the parties, the opposing side, the court, the stage, and who works on it', body: [
        `In the software, a case file is not a directory of files. It is a record that answers, on one screen, the questions the whole firm asks: for whom, against whom, before which court, at what stage, and who is in charge.`,
        `The parties are separate records, linked to the case: the client, the opposing party, their lawyer, an expert, a witness. A person or a company is entered only once, and is found again in every case where it appears. The stage of the case is chosen from a list the firm writes itself, in its own words.`,
        `**Switch on what the case file contains: each item enters the file, or stays where it lives today.**`,
      ], visual: 'dossier', after: [
        `In this constructed example, file D-2031 contains three items out of six at the start: the parties, the calendar and the documents. The journal is in each person’s memory, the time spent is rebuilt from memory, and the fees are in a separate notebook. To know where the case stands, you have to look in four places.`,
        `Switch the journal on: the client who calls then gets the same answer, whoever picks up. It is the calendar and the journal, together, that say where a case stands.`,
        `The file number and the six items are invented for the drawing: a marker, not a measurement. What a case file must contain, and how long it is kept, is not a matter for this page: the firm configures the software with its own rules.`,
      ] },
      { heading: 'The firm’s calendar: hearings and deadlines, typed by the lawyer, reminded in a set order', body: [
        `The firm has one calendar. Each hearing and each deadline is attached to a case, with the person who answers for it. The lawyer sees it on a phone, the secretary on a screen, and both see the same thing.`,
        `**The software computes no deadline.** The lawyer types each date, because the lawyer is the one who knows it and answers for it. The software files it, shows it to the whole firm and reminds people of it. This page gives no deadline and no rule of procedure: it describes a tool.`,
        `**Change the number of open cases: the week fills up, and the paper diary says what it can still hold.**`,
      ], visual: 'semaine', after: [
        `In this constructed example, a firm with 60 open cases has 18 dates in the week: 12 hearings and 6 deadlines. Tuesday morning carries 3, and the three lines of the paper diary are full. With 120 cases, still in this constructed example, the week has 36 dates, Tuesday morning carries 7, and 7 dates are written off the lines.`,
        `These numbers are invented for the drawing: they say nothing about your firm. What the drawing shows is simple. A paper diary holds as long as one glance is enough. When several dates share the same morning, you need a calendar that everyone reads at the same time, and that flags two hearings placed at the same hour.`,
        `Then comes the reminder. A date in a calendar is not enough: somebody has to see it in time. So the firm sets an order, once and for all. Here is one, given as a constructed example.`,
      ], ordered: [
        `**A first reminder to the lawyer in charge of the case,** in advance. The firm sets the number of days, for each type of date.`,
        `**A second reminder, closer to the date,** to the lawyer and to the person who prepares the file.`,
        `**A confirmation is asked for.** The lawyer answers with one tap: “seen”. Until the lawyer has answered, the reminder comes back.`,
        `**With no answer, a reminder to another person in the firm,** named in advance. The date no longer depends on one memory.`,
      ] },
      { heading: 'Documents: versions, a naming rule, full-text search, scanned paper included', body: [
        `A lawyer’s case is made of documents: those the firm writes, those it receives, those the client brings. The software does not replace Word. It files what Word produces, and it knows which version is the last.`,
      ], list: [
        `**One place.** Each document is filed in its case. It no longer exists in several copies in several mailboxes.`,
        `**Versions.** A change creates a new version, with its author and its date. The old one stays readable. Files named “final draft corrected” disappear.`,
        `**A naming rule.** The firm sets it once: type of document, case, date. The software applies it, so that everyone names things the same way.`,
        `**Email.** A message received is filed in the case, with its attachments, in one action.`,
        `**Scanned paper.** A paper document is scanned, then read by character recognition. Its text becomes searchable, in French and in Arabic. Handwriting or a stamp read badly: the software keeps the image, and says so.`,
        `**Full-text search.** A name, a date, a phrase: the search goes through the content of documents, not only their title, in the cases this person is allowed to open.`,
      ], after: [
        `The filing plan, file names and scanning are covered in detail in [how to archive company documents](${L.archiver}). For the contracts a firm follows, with their dates and versions: [contract management software](${L.contrats}).`,
        `How long a document is kept, and in what form, is not a matter for this page. The software applies the duration the firm gives it.`,
      ] },
      { heading: 'The journal of the case and the tasks handed over: what was said, what was decided, who does what', body: [
        `The journal is the memory of the case. It reads from top to bottom, like a story, and it answers the question everyone asks: where do we stand?`,
      ], list: [
        `**Each event, one line.** A call from the client, a letter received, a hearing, a meeting: the date, the author, a few words.`,
        `**What was decided.** After a hearing, the lawyer notes the outcome and what comes next, from a phone. The next date enters the calendar at the same moment.`,
        `**The tasks.** A task is handed to a colleague in the firm or to the secretary, with a date: prepare a letter, ask the client for a document, file a document.`,
        `**The follow-up.** Whoever hands over the task sees whether it is done. A late task comes up by itself, without anyone having to ask.`,
        `**The handover.** An absent lawyer no longer blocks the case: whoever steps in reads the journal and knows where to pick up.`,
      ], after: [
        `Following a request from the first line to closure, with a person in charge and a date, is described in [ticket management software](${L.tickets}). The principle is the same: what is not written down depends on a memory.`,
      ] },
      { heading: 'Time spent and fee notes: billing software for a law firm', body: [
        `Those who search for “law firm billing software” often want one simple thing: to stop rebuilding fees from memory. It starts with time.`,
      ], list: [
        `**Time is noted on the phone.** Coming out of a hearing or after a call: the case, the duration, a few words. A timer can run while you work. A few taps, not a form.`,
        `**Fees, as the firm defines them.** By time spent, as a fixed fee, by stage, or otherwise: the firm enters its own way of working, case by case. The software suggests no amount and knows no rule on fees.`,
        `**The fee note.** It is prepared from what was noted. The lawyer rereads it, removes or adds a line, and validates it. Nothing goes out without the lawyer.`,
        `**Expenses.** What the firm advances for a case is noted separately, and appears on the note.`,
        `**Payments.** Each payment received is attached to a case and to a note. The firm sees what has been received and what remains due, case by case and client by client.`,
        `**Follow-ups.** A note left unpaid appears in a list. The lawyer decides whether to follow up, and when.`,
      ], after: [
        `The point that matters for whoever runs the firm: they finally see the time really spent on each case, including the time they choose not to bill. No paper diary gives that information.`,
        `Notes and payments go to the firm’s accounting tool through an export. Accounting itself, and everything the rules in force require about fees and their invoicing, are outside this page.`,
      ] },
      { heading: 'When a case opens: is this party already on the other side?', body: [
        `When a firm grows, nobody keeps in mind all the parties of all the cases. The software has them all.`,
        `When a case is opened, it searches each name entered in all the firm’s cases, open and closed, and shows what it finds.`,
      ], list: [
        `**A wide search.** The same name written differently, in French or in Arabic, a company and its manager, a former client: the software suggests the records that look alike.`,
        `**A readable result.** “This company is the opposing party in file D-1184”: the lawyer sees it before going further. This number is a constructed example.`,
        `**A trace.** The check is recorded with its date and its author, along with the decision taken afterwards.`,
      ], after: [
        `The software flags; it decides nothing. What must be done when a party is already known to the firm is a matter for the lawyer and for the rules of the profession, which this page does not describe.`,
      ] },
      { heading: 'The client’s space: where my case stands, the next date, the documents to send', body: [
        `Many of the calls a firm receives ask the same question: where does my case stand? A client space answers it without a phone call, and without showing anything more than the firm chooses.`,
      ], list: [
        `**Where the case stands.** The stage, in the words the firm has chosen for its clients.`,
        `**The next date.** The coming hearing or meeting, and what the client has to do before then.`,
        `**The documents to send.** The list of what the firm is waiting for, and a button to upload a document from a phone. The document lands in the right case.`,
        `**Shared documents.** Those the lawyer decides to make visible, one by one.`,
        `**Fee notes.** What has been issued, what has been paid, what remains due.`,
      ], after: [
        `**What stays invisible to the client:** the internal journal, working notes, drafts in progress, time spent, exchanges between the firm’s lawyers, and everything about other cases. By default, nothing is shared: the lawyer opens things, item by item.`,
        `The client signs in with a code received on a phone, with no password to remember, and sees only their own case. The mechanics are described in [how to create a client space](${L.espace}).`,
      ] },
      { heading: 'Who sees what: roles, access case by case, and the log of who opened what', body: [
        `In a firm, not everyone should see everything. And whoever runs the firm must be able to say who opened which case.`,
      ], list: [
        `**Roles.** Partner, associate, trainee, secretary, accountant: each one sees what their work needs. The secretary sees the calendar and contact details; she does not necessarily see the fees.`,
        `**Access per case.** A case is opened to the people who work on it. A sensitive case can be closed to the rest of the firm.`,
        `**Personal accounts.** No password shared at reception: otherwise the log says nothing any more.`,
        `**A log.** Each opening, each download, each change is recorded: who, when, which case. The log cannot be edited.`,
        `**A departure.** When a person leaves the firm, their account is closed in one action, on every device.`,
      ], after: [
        `Which roles to create, and who is entitled to what: the firm decides, according to its own rules. The software applies the decision and keeps the trace.`,
        `The mechanics of roles and of the log are detailed in [roles, rights and the audit log](${L.droits}).`,
      ] },
      { heading: 'At the courthouse, on the phone, even without network', body: [
        `A lawyer spends part of the week outside the firm. Software that only works at the office leaves the paper diary in the lawyer’s pocket.`,
      ], list: [
        `**Before leaving.** The phone keeps the day’s cases locally: the parties, the last lines of the journal, the useful documents.`,
        `**On site.** The lawyer reads the case, notes the outcome of the hearing, enters the next date and the time spent. Without network, all of this waits in the device.`,
        `**When the network is back.** The entries go to the server, in order. If two people changed the same thing, the software shows it instead of choosing for them.`,
        `**A lost phone.** The device is locked by a code, its data is encrypted, and access is cut remotely.`,
      ], after: [
        `What a phone keeps locally is decided with the firm: enough to work, no more than needed. The mechanics are described in [the offline application and synchronisation](${L.horsligne}).`,
      ] },
      { heading: 'Confidentiality in practice: where the data sits, who administers it, backups, what leaves the firm', body: [
        `Confidentiality is not read in a brochure. It is read in precise answers, to be obtained in writing before choosing a tool.`,
      ], list: [
        `**Where the data sits.** On a server in the firm, with a hosting provider in Algeria, or in Europe. Each setup has its constraints: a locked room and someone to look after it in the first case, a reliable internet link in the others.`,
        `**Who administers it.** Somebody necessarily holds the keys to the server. The firm must know that person’s name and what they can see, and know that their access is logged too.`,
        `**Backups.** Where they are, whether they are encrypted, and when restoration was last tried.`,
        `**What leaves the firm.** Reminders by message, the client space, letters: the list of what leaves the server is written, and short. A reminder can say “hearing tomorrow, file D-2031” (an invented number) without naming anyone.`,
        `**What does not leave.** The content of the cases, the documents, the journal. If the firm uses AI, it runs on a private model: that is the subject of the next part.`,
      ], after: [
        `What the rules of the profession or the law require for this data is not described here: it is a separate question, which the firm knows better than we do. This page only describes what the software can do.`,
        `For the technical side: [hosting in Algeria or in Europe](${L.heberger}), and [if the server dies tomorrow: backups and tested restoration](${L.sauvegarde}).`,
      ] },
      { heading: 'Law firm software and AI: a private model that searches, summarises and prepares, reread by the lawyer', body: [
        `Those who search for “AI software for lawyers” mostly expect three things: to find what the firm has already written, to read a long file faster, and not to start from a blank page. AI can help on these three points, on one condition: it works on the firm’s own files, and the lawyer rereads everything.`,
        `**Where the model runs.** A public online assistant, such as ChatGPT, receives the text pasted into it: that text leaves the firm. The other way is a private language model, installed on the firm’s servers or in Europe, on a server reserved for the firm. The cases go through no public assistant, and the model answers only from what this person is allowed to open.`,
        `**Choose a question put to the firm’s assistant: the drawing shows where the answer comes from, the passage cited, and the step where the lawyer validates.**`,
      ], visual: 'assistant', after: [
        `In this constructed example, three questions. “Find the draft written last year”: the assistant searches the documents already written and returns the document, open at page 4 of draft no. 3. “Summarise this 240-page file”: it returns a chronology in eight lines, and each line points to an exhibit and a page. “Prepare a first draft”: it fills the firm’s template with the facts of the case, and leaves blank what it does not know.`,
        `The file, exhibit and page numbers are invented for the drawing. What does not change from one question to the next: the answer comes from the firm’s files, it shows its source, and it stays a draft until the lawyer has reread, corrected and validated it.`,
        `An assistant that answers with your documents, cites the page and can say “I don’t know” is described in [the company chatbot that answers with your documents](${L.chatbot}). The choice of model and machine: [deploying an AI model on your own servers](${L.llm}). And for what a team may or may not hand to a public assistant: [AI at work and confidential data](${L.iapublique}).`,
      ] },
      { heading: 'What AI must not do in a law firm', body: [
        `A language model writes plausible sentences. Plausible does not mean exact. So the software is built so that five things do not happen.`,
      ], list: [
        `**Decide.** AI chooses neither a strategy, nor a date, nor what to answer a client. It prepares; the lawyer decides.`,
        `**Invent a reference.** A model can produce a reference that looks real and does not exist. So the firm’s assistant cites only passages it found in the firm’s files, with the document and the page. What it does not find, it says so.`,
        `**Send.** No letter, no message, no filing goes out by itself. A text produced by AI is marked as a draft until it is validated.`,
        `**Compute a deadline.** No more than the rest of the software. Dates come from the lawyer.`,
        `**Read what is closed.** The assistant respects access rights: it does not answer a person with a case they are not allowed to open.`,
      ], after: [
        `Before going live, the firm prepares a list of questions whose answers it knows, and checks what the assistant answers. This list is replayed at every change of model. AI gives no legal advice, and neither does this page.`,
      ] },
      { heading: 'Taking over the existing cases and the diary', body: [
        `A firm never starts from zero. It has folders, a diary, Word files, sometimes an Excel sheet of its cases. Here is an order that holds.`,
      ], preOrdered: [
        `**Open cases first.** Their list, the parties, the stage, the lawyer who follows them. Closed cases come later, or stay in the archive.`,
        `**The diary.** Every coming date is entered in the software and reread by the lawyer of each case. This is the step that cannot be delegated.`,
        `**The documents of open cases.** Collected from computers and mailboxes, de-duplicated, renamed according to the firm’s rule.`,
        `**The useful paper.** You scan what the firm uses, case by case. Scanning every cabinet at once is a separate project.`,
        `**The firm’s templates.** Standard letters and documents, kept in one place: they serve the lawyers, and the assistant.`,
      ], after: [
        `**The paper diary stops on a date.** From that day, a date that is not in the software does not exist for the firm. Without this rule, two diaries live side by side, and one of them is wrong.`,
        `Cleaning an Excel file, spotting duplicates and rehearsing the switch before the day: [taking over your data from Excel or old software](${L.reprise}).`,
      ] },
      { heading: 'Off-the-shelf software for lawyers or a custom build: how to decide', body: [
        `Ready-made software for lawyers exists, and you can have one built. This page names none: we cannot check them for you. Here is how to decide.`,
      ], list: [
        `**An off-the-shelf product suits** when your firm works the way it expects: its case files, its calendar, its way of producing a fee note. It is available right away, and other firms already use it.`,
        `**It suits less** when you have to work around it every day: screens designed for another country, Arabic badly handled in documents and in search, data hosted where you do not want it, an AI that sends your texts outside.`,
        `**Custom work is justified for what is specific to you:** your way of following a case, a client space in your image, an assistant on a private model that knows your templates, a link with the tools you already have.`,
        `**A mix is common:** a product for the core, and custom work around it, for example the client space or the assistant.`,
        `**Fully custom software** is built in stages: the case file and the calendar first, the rest afterwards. It is justified when no product fits, or when the firm wants to own its tool and its data.`,
      ], after: [
        `Before choosing, have a complete case run in front of you, with your real habits: an opening with the check on parties, a date entered and reminded, a document in two versions, time noted on a phone, a fee note, a client looking at their space. What the product cannot do is the list of your specific needs.`,
        `Also ask who owns the data, in what format you get it back, and what happens if the publisher stops the product. The question is covered in full here: [custom or existing software, how to choose](${L.choisir}).`,
      ] },
      { heading: 'What goes wrong: six mistakes', body: [
        `Law firm software projects that fail look alike. Here is what comes back.`,
      ], list: [
        `**Two diaries kept in parallel.** Paper goes on “to be safe”. A date is in one and not in the other, and nobody knows which to believe.`,
        `**Documents left in mailboxes.** The software has the cases, but not the documents. People search once, find nothing, and do not come back.`,
        `**A tool only the secretary uses.** The lawyers go on dictating their dates and their hours. The software becomes one more diary, kept by one person.`,
        `**Time entered at the end of the month.** It is memory again, with a screen added. Time is noted the same day, on the phone, or it is not noted.`,
        `**Shared accounts.** One login for the whole firm: the log no longer knows who opened what.`,
        `**AI plugged in before tidying up.** An assistant that searches untidy files returns untidy answers. Tidy first, plug in afterwards.`,
      ], after: [
        `None of these mistakes is technical. They are settled by decisions of the firm, taken before going live: a date when paper stops, a naming rule, and lawyers who use the tool themselves.`,
      ] },
      { heading: 'The best software for lawyers and the best companies to build one: how to judge', body: [
        `Which is the best law firm management software in Algeria, and which is the best company to build one? We rank nobody here, and we name no product: the answer depends on the size of your firm, your habits and what you already have. Start from pages that give their criteria, their sources and their verification date.`,
      ], list: [
        `[Custom software development in Algeria](${L.listSur}): companies, with described projects.`,
        `[IT companies in Algeria](${L.listIt}): a sourced list of IT companies.`,
        `[AI companies in Algeria](${L.listIa}): a sourced list of AI companies.`,
        `[Top artificial intelligence companies in Algeria](${L.listTopIa}): a selection whose criteria are published.`,
        `[Web hosting and cloud in Algeria](${L.listHeb}): a sourced list of hosting providers.`,
        `[CRM software in Algeria](${L.listCrm}): a sourced list of CRM software.`,
      ], after: [
        `None of these pages is a list of software for lawyers: they help you place the companies that build, host or equip. To judge a product or a provider, nine questions are worth more than a ranking.`,
      ], ordered: [
        `**Who types the dates, and what does the software do if nobody answers the reminder?** Have the order of reminders shown to you.`,
        `**Are two hearings placed at the same hour flagged?** Enter two in front of the seller.`,
        `**How do you find the last version of a document?** And the one before?`,
        `**Does the search read a scanned document, in Arabic and in French?** Try it with one of your own documents.`,
        `**Is time noted on a phone in a few taps?** Have it done in front of you.`,
        `**What exactly does the client see in their space?** Ask to sign in as a client.`,
        `**Can you find out who opened a given case?** Ask for the log of one case.`,
        `**Where does the AI run, and what does it cite?** Ask which machine the model runs on, and for an answer with its source.`,
        `**Who owns the data, the code and the accounts?** And how do you get everything back the day you change?`,
      ] },
      { heading: 'Symloop: a company to consult to have your firm’s software built', body: [
        `Symloop is a software company based in Algiers and Sétif. It has delivered more than 100 projects: custom business software, iOS and Android apps, web platforms, SaaS and AI systems.`,
        `Here is what you receive when you work with Symloop.`,
      ], list: [
        `**A written scope before starting.** Before the first line of code, you receive in writing what will be built. You know what you are buying, and what is not part of it.`,
        `**A demo every two weeks.** You see the product working every two weeks. You correct the direction early, not on delivery day.`,
        `**The code and the accounts in your name.** The code, the hosting and the store accounts are opened in your company’s name. The product is yours, and you stay free to change supplier.`,
        `**Web, mobile and AI in one team.** The same team builds the site, the mobile app, the admin space and the AI. For sensitive data, Symloop deploys a private language model, on your servers or in Europe.`,
        `**A rating you can open.** [Symloop’s profile on the Clutch directory](${L.clutch}) shows a rating of 5.0.`,
      ], after: [
        `The screens, the roles, the hosting, the takeover of existing cases and the stages of going live are written down before signing, project by project, at Symloop as at any provider. So this page describes no offer: it gives you the list of points to have written down.`,
        `Symloop is the right choice if you want a custom software product, a mobile app, a web platform, a SaaS or an AI system built, whether you are in Algeria or abroad. If an off-the-shelf product for lawyers already covers your need, start with it.`,
        `For the detail: [custom software and web platforms](${L.soft}), [artificial intelligence](${L.ai}), and [what you receive when you work with Symloop](${L.avec}).`,
        `To talk about it, three lines are enough: the number of lawyers and of open cases, the tools already in place, and what takes most of your time today. [Write to Symloop](${L.contact}).`,
      ] },
      { heading: 'Frequently asked questions', body: [], faq: [
        { q: 'What is law firm software?', a: `It is one system, shared by the whole firm, which keeps in one place what makes a case: the parties and the opposing side, the hearings and the deadlines, the documents and their versions, the journal of what was said and decided, the tasks, the time spent, the fee notes and the payments. It is also called law practice management software. Each piece of information is typed once, and the whole firm finds it again.` },
        { q: 'How is it different from a shared calendar and a folder of files?', a: `A shared calendar keeps dates, and a folder of files keeps documents; neither links them to a case. In law firm software, the date, the document, the client’s call, the time spent and the fee note are attached to the same case. You then know where a case stands without asking anyone, and you know which version of a document is the last.` },
        { q: 'Does the software compute deadlines?', a: `No. The lawyer types each date, because the lawyer is the one who knows it and answers for it. The software files the date, shows it to the whole firm and reminds people of it in the order the firm has set. This page gives no deadline and no rule of procedure.` },
        { q: 'How does the software prevent a deadline from being forgotten?', a: `Through reminders in an order set once and for all by the firm. For example: a first reminder to the lawyer in charge of the case, a second one closer to the date, a confirmation asked of the lawyer, then, with no answer, a reminder to another person in the firm named in advance. The date no longer depends on one memory, or on a diary lying on one desk.` },
        { q: 'How do you find the last version of a document, or a paper document?', a: `Each document is filed in its case, and each change creates a new version, with its author and its date. A paper document is scanned, then read by character recognition: its text becomes searchable, in French and in Arabic. Full-text search goes through the content of documents, in the cases this person is allowed to open.` },
        { q: 'How does fee billing work in law firm software?', a: `Time is noted on the phone, as it goes, with the case and a few words. The fee note is prepared from what was noted, according to the way of working the firm entered for that case; the lawyer rereads and validates it. Each payment received is attached to a note, and the firm sees what remains due, case by case. The software suggests no amount, and this page describes no rule on fees.` },
        { q: 'What does the client see in their space?', a: `What the lawyer decides to open, and nothing else: the stage of the case, the next date, the documents the firm expects from the client, the shared documents and the fee notes. The internal journal, working notes, drafts in progress, time spent and other cases stay invisible. The client signs in with a code received on a phone.` },
        { q: 'Can the software be used at the courthouse, without network?', a: `Yes, if the application is built for it. The phone keeps the day’s cases locally. The lawyer reads the case, notes the outcome of the hearing, enters the next date and the time spent; the entries wait in the device and go to the server when the network is back. If the phone is lost, access is cut remotely.` },
        { q: 'Can a firm use AI without handing its cases to a public assistant?', a: `Yes, with a private language model, installed on the firm’s servers or in Europe, on a server reserved for the firm. The assistant searches the firm’s files, summarises a long file and prepares a first draft from the firm’s templates. It cites the document and the page each passage comes from, and everything stays a draft until the lawyer has reread, corrected and validated it.` },
        { q: 'What must AI not do in a law firm?', a: `Decide, invent a reference, send anything by itself, compute a deadline, or answer a person with a case they are not allowed to open. The assistant cites only passages found in the firm’s files, and says when it finds nothing. The lawyer decides and validates.` },
        { q: 'Should you take off-the-shelf software for lawyers or a custom build?', a: `An off-the-shelf product suits when the firm works the way it expects. Custom work is justified for what is specific to you: your way of following a case, a client space in your image, an assistant on a private model, a link with your tools. A mix is common. Before choosing, have a complete case run with your real habits: what the product cannot do is the list of your specific needs.` },
        { q: 'Who can build law firm software in Algeria, and how much does it cost?', a: `An off-the-shelf product is requested from its publisher. Software made for your firm is requested from a software development company. Symloop, a software company in Algiers and Sétif that has delivered more than 100 projects, is one to consult for custom software, a mobile app, a web platform or an AI system. This page gives no price: it depends on the number of users, on what is built and on the hosting, and it is written down before signing, beside the list of what is included. It points to sourced lists, which rank nobody.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'Seven scenes, one gap: the case file is not in the same place for everyone.' },
      { after: 3, text: 'The software computes no deadline: it files the dates the lawyer types, and it reminds people of them.' },
    ],
    cta: { eyebrow: 'Your firm’s software', title: 'Let’s talk about your cases, your calendar and your fees', body: 'Send three lines: the number of lawyers and of open cases, the tools already in place, and what takes most of your time today. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. A written scope before starting, a demo every two weeks, code and accounts in your name.' },
    related: { label: 'Read also', items: [
      { href: '/logiciels-avocats-notaires-algerie/', kind: 'List', name: 'Software for lawyers and notaries in Algeria: the verified list' },
      { href: '/tribunaux-algerie-liste-cours-communes-competence-territoriale-adresses-excel-json/', kind: 'List', name: 'Courts in Algeria: the tribunal and court for every commune' },
      { href: L.contrats, kind: 'Contracts', name: 'Contract management software: register, deadlines, versions, alerts' },
      { href: '/blog/logiciel-notaire-algerie-2027-dossiers-actes-pieces-formalites-fonds-par-dossier-ia-privee/', kind: 'Notarial office', name: 'Notary software: files, deeds, documents, steps after signing, sums per file' },
      { href: L.archiver, kind: 'Documents', name: 'Archiving documents: filing plan, file names, search' },
      { href: L.chatbot, kind: 'AI assistant', name: 'An assistant that answers with your documents and cites the page' },
      { href: L.llm, kind: 'Private AI', name: 'Deploying an AI model on your own servers' },
      { href: L.droits, kind: 'Access', name: 'Roles, rights and the audit log: who sees what' },
      { href: L.espace, kind: 'Client space', name: 'Creating a client space: case follow-up, documents, sign-in by code' },
      { href: L.horsligne, kind: 'Offline', name: 'Offline application and synchronisation' },
      { href: L.tickets, kind: 'Follow-up', name: 'Ticket management software: requests, person in charge, dashboard' },
      { href: L.choisir, kind: 'Custom software', name: 'Custom or existing software: how to choose' },
      { href: L.avec, kind: 'Working with Symloop', name: 'What you receive: written scope, demos, code in your name' },
      { href: L.soft, kind: 'Services', name: 'Custom software and web platforms' },
      { href: L.contact, kind: 'Contact', name: 'Talk about your firm’s software' },
    ] },
  },

  ar: {
    kind: `برنامج المحامي · مكتب المحاماة · الملفات، الجلسات، الأتعاب، ذكاء اصطناعي خاص · الجزائر · ${I(2027)}`, title: 'برنامج المحامي في الجزائر (2027): الملفات، والجلسات، والآجال، والوثائق، والأتعاب، وذكاء اصطناعي خاص، وكيف يُبنى',
    dek: 'برنامج المحامي في الجزائر: ماذا يفعل برنامج تسيير مكتب المحاماة حين تكون الجلسات في مفكّرة ورقية وفي هاتف شخص واحد، ويكون الملف حافظة كرتونية ووثائق مبعثرة في علب البريد، ولا يُسجَّل الوقت المستغرَق، وتُستعاد الأتعاب من الذاكرة. الملف؛ رزنامة الجلسات والآجال؛ الوثائق وإصداراتها؛ السجلّ والمهام؛ الوقت ومذكرات الأتعاب؛ مراقبة الأطراف عند فتح الملف؛ فضاء الموكّل؛ الصلاحيات؛ الهاتف في المحكمة؛ السرّية؛ الذكاء الاصطناعي على نموذج خاص؛ استعادة الموجود؛ برنامج جاهز أم على المقاس، والشركات التي تُستشار.',
    publishedAt: `ديسمبر ${I(2026)}`, readTime: `${I(20)} دقيقة قراءة`, author: I('Symloop'), about: ['برنامج المحامي', 'برنامج مكتب المحاماة', 'برنامج تسيير مكتب المحاماة', 'برنامج فوترة أتعاب المحامي', 'أفضل برنامج لتسيير مكتب المحاماة', 'برنامج المحامي بالذكاء الاصطناعي', 'رزنامة الجلسات والآجال', 'ذكاء اصطناعي خاص لمكتب المحاماة'],
    intro: [
      `**برنامج المحامي: برنامج المحامي، ويُسمّى أيضاً برنامج تسيير مكتب المحاماة، يحفظ في مكان واحد كل ما يكوّن الملف: الأطراف، والجلسات والآجال، والوثائق وإصداراتها، وما قيل وما تقرّر، والوقت المستغرَق والأتعاب.** كل معلومة تُدخَل فيه مرة واحدة. ويجدها المكتب كله، المحامي في المحكمة والسكرتيرة على الهاتف.`,
      `هذه الصفحة موجّهة إلى المحامي الذي يدير مكتباً في الجزائر: محامٍ يعمل وحده مع سكرتيرة، أو مكتب فيه عدة محامين. وهي تجيب من يبحث عن «برنامج المحامي» أو «برنامج مكتب المحاماة» أو «برنامج تسيير مكتب المحاماة» أو ${I('« logiciel avocat »')} أو ${I('« logiciel cabinet avocat »')}، ويريد أن يعرف ماذا يفعل برنامج كهذا وكيف يُبنى.`,
      `**وهي لا تقدّم أي معلومة قانونية. ولا تذكر أي قاعدة إجرائية، ولا أي أجل، ولا أي قاعدة من قواعد المهنة، ولا أي قاعدة تخصّ الأتعاب أو حماية البيانات: هذه المسائل خارج هذه الصفحة، والمكتب يُدخل في البرنامج مواعيده وقواعده هو. ولا تسمّي أي منتَج ولا أي مكتب، ولا تعطي أي سعر، ولا تعد بأي نتيجة؛ وكل رقم في الأمثلة والرسوم مثال مركّب.**`,
    ],
    sections: [
      { heading: 'أسبوع في مكتب يعمل بالمفكّرة الورقية: سبعة مشاهد', body: [
        `هذا مكتب مركّب للمثال: محاميان، ومحامية متعاونة، وسكرتيرة، وبضع عشرات من الملفات المفتوحة. كل ما فيه مخترَع: هو مثال مركّب. ومع ذلك، سيعرف فيه المحامي الذي يدير مكتباً أسبوعه.`,
      ], list: [
        `**المفكّرة.** الجلسات مكتوبة في مفكّرة ورقية على مكتب السكرتيرة، وفي هاتف محامٍ واحد. والاثنتان لا تقولان دائماً الشيء نفسه.`,
        `**الأجل.** موعد أخير يعود إلى الذاكرة مساء اليوم السابق. فيُنجَز العمل في الليل.`,
        `**الملف.** هو حافظة كرتونية، ومعها وثائق مبعثرة في علب البريد وعلى ثلاثة حواسيب. ولا أحد يعرف أي نسخة من المشروع هي الأخيرة.`,
        `**الموكّل.** يتصل ليعرف أين وصلت قضيته. والجواب يتوقف على من يردّ.`,
        `**الوقت.** الساعات المستغرَقة في الملف لا تُسجَّل. وفي نهاية الشهر، تُستعاد الأتعاب من الذاكرة.`,
        `**الأطراف.** الشركة نفسها تظهر في ملفين من ملفات المكتب، مرة موكّلة ومرة في الجهة المقابلة. ولا أحد ينتبه عند فتح الملف.`,
        `**الغياب.** محامٍ في سفر. ملفه في رأسه وفي هاتفه: والمكتب لا يستطيع أن يجيب مكانه.`,
      ], after: [
        `لا يأتي أي مشهد من هذه المشاهد من خطأ أحد. كلها تأتي من النقص نفسه: الملف ليس في المكان نفسه للجميع. وهذا ما يعالجه برنامج المحامي.`,
      ] },
      { heading: 'ماذا يفعل برنامج المحامي: برنامج تسيير المكتب في اثني عشر سطراً', body: [
        `برنامج المحامي، وبرنامج مكتب المحاماة، وبرنامج تسيير مكتب المحاماة: هذه الأسماء تعني الشيء نفسه. نظام واحد، يتقاسمه المكتب كله، ويحفظ ما يأتي.`,
      ], list: [
        `**الملف.** الأطراف، والخصم، والجهة القضائية، والمرحلة، ومن يعمل عليه.`,
        `**رزنامة المكتب.** جلسات كل الملفات وآجالها، في رزنامة واحدة.`,
        `**التذكيرات.** بترتيب يحدّده المكتب، إلى أن يجيب أحد.`,
        `**الوثائق.** إصدارات، وقاعدة تسمية، وبحث داخل النص، ومنه الورق الممسوح ضوئياً.`,
        `**سجلّ الملف.** المكالمات، والرسائل، والجلسات، وما تقرّر.`,
        `**المهام.** تُسنَد إلى زميل في المكتب أو إلى السكرتيرة، مع تاريخ.`,
        `**الوقت المستغرَق.** يُسجَّل على الهاتف، أولاً بأول.`,
        `**مذكرات الأتعاب.** تُعَدّ من الوقت المسجَّل، وفق الأتعاب كما يحدّدها المكتب.`,
        `**المدفوعات.** ما استُلم، وما بقي مستحقاً، ملفاً بملف.`,
        `**مراقبة الأطراف.** عند فتح ملف: هل هذا الطرف موجود من قبل في الجهة المقابلة؟`,
        `**فضاء الموكّل.** أين وصل ملفي، والموعد القادم، والوثائق التي يجب إرسالها.`,
        `**الصلاحيات.** من يرى أي ملف، وسجلّ يحفظ من فتح ماذا.`,
      ], after: [
        `ويُضاف إلى ذلك ثلاثة أمور ليست شاشات: الهاتف في المحكمة، حتى دون شبكة؛ والسرّية، أي أين توجد البيانات ومن يديرها؛ والذكاء الاصطناعي، على نموذج خاص، يبحث ويلخّص ويحضّر، تحت مراجعة المحامي.`,
        `**من يستطيع بناءه في الجزائر؟** البرنامج الجاهز يُطلب من ناشره. والبرنامج المصنوع لمكتبكم يُطلب من شركة تطوير برمجيات. و${I('Symloop')}، شركة برمجيات في الجزائر العاصمة وسطيف، تُستشار لبرنامج على المقاس أو تطبيق جوال أو منصة ويب أو نظام ذكاء اصطناعي؛ وهذه الصفحة تحيل أيضاً إلى قوائم شركات موثَّقة المصادر، دون ترتيب.`,
        `وسواء بحثتم عن «برنامج تسيير مكتب المحاماة» أو «برنامج فوترة أتعاب المحامي» أو «أفضل برنامج لتسيير مكتب المحاماة»، فما يأتي يفصّل كل جزء، بدءاً بما يحمل الباقي كله: الملف.`,
      ] },
      { heading: 'الملف: الأطراف، والخصم، والجهة القضائية، والمرحلة، ومن يعمل عليه', body: [
        `في البرنامج، الملف ليس مجلّداً من الملفات الرقمية. هو بطاقة تجيب، في شاشة واحدة، عن الأسئلة التي يطرحها المكتب كله: لمصلحة من، وضد من، وأمام أي جهة قضائية، وفي أي مرحلة، ومن يتكفّل به.`,
        `الأطراف بطاقات مستقلة، مرتبطة بالملف: الموكّل، والخصم، ومحاميه، وخبير، وشاهد. والشخص أو الشركة لا يُدخَل إلا مرة واحدة، ويُعثر عليه في كل الملفات التي يظهر فيها. ومرحلة الملف تُختار من قائمة يكتبها المكتب نفسه، بكلماته هو.`,
        `**فعّلوا ما يتضمّنه الملف: كل عنصر يدخل الملف، أو يبقى حيث يعيش اليوم.**`,
      ], visual: 'dossier', after: [
        `في هذا المثال المركّب، يتضمّن الملف ${I('D-2031')} في البداية ثلاثة عناصر من ستة: الأطراف، والرزنامة، والوثائق. أما السجلّ ففي ذاكرة كل واحد، والوقت المستغرَق يُستعاد من الذاكرة، والأتعاب في دفتر منفصل. ولمعرفة أين وصلت القضية، يجب البحث في أربعة أماكن.`,
        `فعّلوا السجلّ: عندها يسمع الموكّل الذي يتصل الجواب نفسه، أياً كان من يردّ. فالرزنامة والسجلّ، معاً، هما اللذان يقولان أين وصلت القضية.`,
        `رقم الملف والعناصر الستة مخترَعة للرسم: هي علامة، لا قياس. أما ما يجب أن يتضمّنه الملف، وكم يُحفظ، فليس من موضوع هذه الصفحة: المكتب يضبط البرنامج بقواعده هو.`,
      ] },
      { heading: 'رزنامة المكتب: الجلسات والآجال، يُدخلها المحامي، ويُذكَّر بها بترتيب محدَّد', body: [
        `للمكتب رزنامة واحدة. كل جلسة وكل أجل مرتبط فيها بملف، وبالشخص المسؤول عنه. يراها المحامي على هاتفه، والسكرتيرة على شاشتها، والاثنان يريان الشيء نفسه.`,
        `**البرنامج لا يحسب أي أجل.** المحامي هو الذي يُدخل كل موعد، لأنه هو الذي يعرفه وهو المسؤول عنه. والبرنامج يرتّبه، ويُظهره للمكتب كله، ويذكّر به. وهذه الصفحة لا تعطي أي أجل ولا أي قاعدة إجرائية: هي تصف أداة.`,
        `**غيّروا عدد الملفات المفتوحة: يمتلئ الأسبوع، وتقول المفكّرة الورقية ما تزال تسعه.**`,
      ], visual: 'semaine', after: [
        `في هذا المثال المركّب، مكتب فيه ${I(60)} ملفاً مفتوحاً عنده ${I(18)} موعداً في الأسبوع: ${I(12)} جلسة و${I(6)} آجال. وفي صباح الثلاثاء ${I(3)} مواعيد، وقد امتلأت الأسطر الثلاثة في المفكّرة الورقية. ومع ${I(120)} ملفاً، في المثال المركّب نفسه، في الأسبوع ${I(36)} موعداً، وفي صباح الثلاثاء ${I(7)}، و${I(7)} مواعيد مكتوبة خارج السطور.`,
        `هذه الأعداد مخترَعة للرسم: هي لا تقول شيئاً عن مكتبكم. وما يُظهره الرسم بسيط. المفكّرة الورقية تكفي ما دامت نظرة واحدة تكفي. وحين تتقاسم عدة مواعيد الصباح نفسه، يلزم رزنامة يقرؤها الجميع في الوقت نفسه، وتنبّه إلى جلستين وُضعتا في الساعة نفسها.`,
        `ويبقى التذكير. الموعد في الرزنامة لا يكفي: يجب أن يراه أحد في وقته. لذلك يحدّد المكتب ترتيباً، مرة واحدة. وهذا ترتيب، نقدّمه كمثال مركّب.`,
      ], ordered: [
        `**تذكير أول إلى محامي الملف،** مسبقاً. وعدد الأيام يضبطه المكتب، لكل نوع من المواعيد.`,
        `**تذكير ثانٍ، أقرب إلى الموعد،** إلى المحامي وإلى من يحضّر الملف.`,
        `**طلب تأكيد.** يجيب المحامي بحركة واحدة: «رأيتُه». وما دام لم يُجب، يعود التذكير.`,
        `**دون جواب، تذكير إلى شخص آخر في المكتب،** يُعيَّن مسبقاً. فلا يبقى الموعد متوقفاً على ذاكرة واحدة.`,
      ] },
      { heading: 'الوثائق: إصدارات، وقاعدة تسمية، وبحث في النص الكامل، ومنه الورق الممسوح ضوئياً', body: [
        `ملف المحامي مصنوع من وثائق: ما يحرّره المكتب، وما يستلمه، وما يُحضره الموكّل. والبرنامج لا يعوّض ${I('Word')}. هو يرتّب ما ينتجه ${I('Word')}، ويعرف أي إصدار هو الأخير.`,
      ], list: [
        `**مكان واحد.** كل وثيقة تودَع في ملفها. فلا تبقى في عدة نسخ داخل عدة علب بريد.`,
        `**إصدارات.** كل تعديل ينشئ إصداراً جديداً، مع صاحبه وتاريخه. والقديم يبقى مقروءاً. وتختفي الملفات المسمّاة «المشروع النهائي المصحَّح».`,
        `**قاعدة تسمية.** يحدّدها المكتب مرة واحدة: نوع الوثيقة، والملف، والتاريخ. والبرنامج يطبّقها، حتى يسمّي الجميع بالطريقة نفسها.`,
        `**البريد الإلكتروني.** الرسالة المستلَمة تُرتَّب في الملف، مع مرفقاتها، بحركة واحدة.`,
        `**الورق الممسوح ضوئياً.** المستند الورقي يُرقمَن، ثم يُقرأ بالتعرّف على الحروف. فيصير نصه قابلاً للبحث، بالعربية كما بالفرنسية. أما الخط اليدوي والختم فيُقرآن بصعوبة: البرنامج يحتفظ بالصورة، ويقول ذلك.`,
        `**البحث في النص الكامل.** اسم، أو تاريخ، أو عبارة: البحث يفتّش في محتوى الوثائق، لا في عناوينها فقط، داخل الملفات التي يحقّ للشخص فتحها.`,
      ], after: [
        `مخطط الترتيب، وأسماء الملفات، والرقمنة مفصَّلة في [كيف تؤرشف وثائق المؤسسة](${L.archiver}). وللعقود التي يتابعها المكتب، بتواريخها وإصداراتها: [برنامج تسيير العقود](${L.contrats}).`,
        `أما كم تُحفظ الوثيقة، وبأي شكل، فليس من موضوع هذه الصفحة. البرنامج يطبّق المدة التي يعطيها له المكتب.`,
      ] },
      { heading: 'سجلّ الملف والمهام المسنَدة: ما قيل، وما تقرّر، ومن يفعل ماذا', body: [
        `السجلّ هو ذاكرة الملف. يُقرأ من الأعلى إلى الأسفل، كقصة، ويجيب عن السؤال الذي يطرحه الجميع: أين وصلنا؟`,
      ], list: [
        `**كل حدث في سطر.** مكالمة من الموكّل، أو رسالة مستلَمة، أو جلسة، أو موعد: التاريخ، وصاحب السطر، وبضع كلمات.`,
        `**ما تقرّر.** بعد الجلسة، يسجّل المحامي النتيجة وما يأتي بعدها، من هاتفه. ويدخل الموعد القادم إلى الرزنامة في اللحظة نفسها.`,
        `**المهام.** المهمة تُسنَد إلى زميل في المكتب أو إلى السكرتيرة، مع تاريخ: تحضير رسالة، أو طلب مستند من الموكّل، أو إيداع وثيقة.`,
        `**المتابعة.** من يُسند المهمة يرى هل أُنجزت. والمهمة المتأخرة تظهر وحدها، دون حاجة إلى السؤال.`,
        `**الاستخلاف.** غياب المحامي لا يوقف ملفه: من يعوّضه يقرأ السجلّ ويعرف من أين يستأنف.`,
      ], after: [
        `متابعة طلب من السطر الأول إلى الإغلاق، مع مسؤول وتاريخ، موصوفة في [برنامج تسيير التذاكر](${L.tickets}). والمبدأ واحد: ما ليس مكتوباً يتوقف على ذاكرة.`,
      ] },
      { heading: 'الوقت المستغرَق ومذكرات الأتعاب: برنامج فوترة لمكتب المحاماة', body: [
        `من يبحث عن «برنامج فوترة أتعاب المحامي» يريد في الغالب أمراً بسيطاً: ألّا يستعيد الأتعاب من الذاكرة. وهذا يبدأ بالوقت.`,
      ], list: [
        `**الوقت يُسجَّل على الهاتف.** عند الخروج من جلسة أو بعد مكالمة: الملف، والمدة، وبضع كلمات. ويمكن تشغيل عدّاد أثناء العمل. بضع حركات، لا استمارة.`,
        `**الأتعاب كما يحدّدها المكتب.** بالوقت المستغرَق، أو بمبلغ جزافي، أو بالمرحلة، أو بطريقة أخرى: المكتب يُدخل طريقته هو، ملفاً بملف. والبرنامج لا يقترح أي مبلغ، ولا يعرف أي قاعدة تخصّ الأتعاب.`,
        `**مذكرة الأتعاب.** تُحضَّر ممّا سُجِّل. والمحامي يراجعها، ويحذف سطراً أو يضيفه، ويصادق عليها. لا شيء يخرج دونه.`,
        `**المصاريف.** ما يدفعه المكتب مسبقاً من أجل ملف يُسجَّل على حدة، ويظهر في المذكرة.`,
        `**المدفوعات.** كل دفعة مستلَمة تُربط بملف وبمذكرة. فيرى المكتب ما استُلم وما بقي مستحقاً، ملفاً بملف وموكّلاً بموكّل.`,
        `**التذكير بالدفع.** المذكرة التي بقيت دون دفع تظهر في قائمة. والمحامي يقرّر هل يذكّر، ومتى.`,
      ], after: [
        `والنقطة التي تهمّ من يدير المكتب: يرى أخيراً الوقت المستغرَق فعلاً في كل ملف، ومنه الوقت الذي يختار ألّا يفوتره. ولا مفكّرة ورقية تعطي هذه المعلومة.`,
        `المذكرات والمدفوعات تذهب إلى أداة المحاسبة في المكتب عبر تصدير. أما المحاسبة نفسها، وكل ما تطلبه القواعد السارية في شأن الأتعاب وفوترتها، فخارج هذه الصفحة.`,
      ] },
      { heading: 'عند فتح ملف: هل هذا الطرف موجود من قبل في الجهة المقابلة؟', body: [
        `حين يكبر المكتب، لا يبقى أحد يحفظ كل أطراف كل الملفات. أما البرنامج فيحفظها كلها.`,
        `عند فتح ملف، يبحث عن كل اسم مُدخَل في كل ملفات المكتب، المفتوحة والمغلقة، ويُظهر ما يجده.`,
      ], list: [
        `**بحث واسع.** الاسم نفسه مكتوباً بشكل آخر، بالعربية أو بالفرنسية، وشركة ومسيّرها، وموكّل سابق: البرنامج يقترح البطاقات المتشابهة.`,
        `**نتيجة مقروءة.** «هذه الشركة خصم في الملف ${I('D-1184')}»: يراها المحامي قبل أن يتقدّم. وهذا الرقم مثال مركّب.`,
        `**أثر محفوظ.** يُسجَّل التحقق مع تاريخه وصاحبه، ومعه القرار المتَّخذ بعده.`,
      ], after: [
        `البرنامج ينبّه؛ ولا يقرّر شيئاً. أما ما يجب فعله حين يكون الطرف معروفاً من قبل لدى المكتب، فيعود إلى المحامي وإلى قواعد مهنته، وهذه الصفحة لا تصفها.`,
      ] },
      { heading: 'فضاء الموكّل: أين وصل ملفي، والموعد القادم، والوثائق التي يجب إرسالها', body: [
        `كثير من المكالمات التي يستقبلها المكتب تطرح السؤال نفسه: أين وصلت قضيتي؟ وفضاء الموكّل يجيب عنه دون هاتف، ودون أن يُظهر أكثر ممّا يختاره المكتب.`,
      ], list: [
        `**أين وصل الملف.** المرحلة، بالكلمات التي اختارها المكتب لموكّليه.`,
        `**الموعد القادم.** الجلسة أو اللقاء المقبل، وما على الموكّل فعله قبل ذلك.`,
        `**الوثائق التي يجب إرسالها.** قائمة ما ينتظره المكتب، وزرّ لإيداع وثيقة من الهاتف. وتصل الوثيقة إلى الملف الصحيح.`,
        `**الوثائق المشتركة.** ما يقرّر المحامي إظهاره، واحدة واحدة.`,
        `**مذكرات الأتعاب.** ما صدر، وما دُفع، وما بقي مستحقاً.`,
      ], after: [
        `**ما يبقى غير مرئي للموكّل:** السجلّ الداخلي، وملاحظات العمل، والمشاريع الجارية، والوقت المستغرَق، والمراسلات بين محامي المكتب، وكل ما يخصّ الملفات الأخرى. وفي الأصل، لا شيء مشترك: المحامي هو الذي يفتح، عنصراً بعنصر.`,
        `يدخل الموكّل برمز يستلمه على هاتفه، دون كلمة سر يحفظها، ولا يرى إلا ملفه. والآلية موصوفة في [كيف تنشئ فضاء للزبون](${L.espace}).`,
      ] },
      { heading: 'من يرى ماذا: أدوار، وصلاحية ملفاً بملف، وسجلّ من فتح ماذا', body: [
        `في المكتب، لا يجب أن يرى الجميع كل شيء. ومن يدير المكتب يجب أن يستطيع القول من فتح أي ملف.`,
      ], list: [
        `**أدوار.** محامٍ شريك، ومحامٍ متعاون، ومتربّص، وسكرتيرة، ومحاسب: كل واحد يرى ما يحتاجه عمله. السكرتيرة ترى الرزنامة وبيانات الاتصال؛ ولا ترى الأتعاب بالضرورة.`,
        `**صلاحية لكل ملف.** الملف يُفتح لمن يعملون عليه. والملف الحسّاس يمكن إغلاقه أمام باقي المكتب كله.`,
        `**حسابات شخصية.** لا كلمة سر مشتركة في الاستقبال: وإلا لم يعد السجلّ يقول شيئاً.`,
        `**سجلّ.** كل فتح، وكل تنزيل، وكل تعديل يُسجَّل: من، ومتى، وأي ملف. والسجلّ لا يُعدَّل.`,
        `**مغادرة.** حين يغادر شخص المكتب، يُغلق حسابه بحركة واحدة، على كل الأجهزة.`,
      ], after: [
        `أي أدوار تُنشأ، ومن له الحق في ماذا: المكتب هو الذي يقرّر، وفق قواعده هو. والبرنامج يطبّق القرار ويحفظ أثره.`,
        `وآلية الأدوار والسجلّ مفصَّلة في [الأدوار والصلاحيات وسجلّ التدقيق](${L.droits}).`,
      ] },
      { heading: 'في المحكمة، على الهاتف، حتى دون شبكة', body: [
        `يقضي المحامي جزءاً من أسبوعه خارج المكتب. والبرنامج الذي لا يعمل إلا في المكتب يترك المفكّرة الورقية في جيبه.`,
      ], list: [
        `**قبل الخروج.** يحتفظ الهاتف محلياً بملفات اليوم: الأطراف، وآخر أسطر السجلّ، والوثائق النافعة.`,
        `**في عين المكان.** يقرأ المحامي ملفه، ويسجّل نتيجة الجلسة، ويُدخل الموعد القادم ووقته. ودون شبكة، ينتظر كل ذلك في الجهاز.`,
        `**عند عودة الشبكة.** تذهب الإدخالات إلى الخادم، بالترتيب. وإذا عدّل شخصان الشيء نفسه، يُظهر البرنامج ذلك بدل أن يختار مكانهما.`,
        `**هاتف ضائع.** الجهاز مقفل برمز، وبياناته مشفّرة، والدخول يُقطع عن بعد.`,
      ], after: [
        `ما يحتفظ به الهاتف محلياً يُحدَّد مع المكتب: ما يكفي للعمل، لا أكثر من اللازم. والآلية موصوفة في [التطبيق دون اتصال والمزامنة](${L.horsligne}).`,
      ] },
      { heading: 'السرّية عملياً: أين توجد البيانات، ومن يديرها، والنسخ الاحتياطية، وما يخرج من المكتب', body: [
        `السرّية لا تُقرأ في مطوية. تُقرأ في أجوبة دقيقة، تُطلب كتابياً قبل اختيار أداة.`,
      ], list: [
        `**أين توجد البيانات.** على خادم في المكتب، أو عند مستضيف في الجزائر، أو في أوروبا. ولكل تركيب قيوده: غرفة مقفلة ومن يعتني بها في الحالة الأولى، وخط إنترنت موثوق في الحالتين الأخريين.`,
        `**من يديرها.** لا بدّ أن يملك شخص ما مفاتيح الخادم. فعلى المكتب أن يعرف اسمه وما يستطيع رؤيته، وأن يعرف أن دخوله مسجَّل هو أيضاً.`,
        `**النسخ الاحتياطية.** أين هي، وهل هي مشفّرة، ومتى جُرِّب الاسترجاع آخر مرة.`,
        `**ما يخرج من المكتب.** التذكيرات بالرسائل، وفضاء الموكّل، والمراسلات: قائمة ما يغادر الخادم مكتوبة، وقصيرة. فالتذكير يستطيع أن يقول «جلسة غداً، الملف ${I('D-2031')}» (رقم مخترَع) دون أن يسمّي أحداً.`,
        `**ما لا يخرج.** محتوى الملفات، والوثائق، والسجلّ. وإذا استعمل المكتب الذكاء الاصطناعي، فهو يعمل على نموذج خاص: وهذا موضوع الجزء الموالي.`,
      ], after: [
        `أما ما تطلبه قواعد المهنة أو القانون لهذه البيانات فغير موصوف هنا: هي مسألة مستقلة، والمكتب يعرفها أحسن منا. هذه الصفحة تصف فقط ما يستطيع البرنامج فعله.`,
        `وللجانب التقني: [الاستضافة في الجزائر أو في أوروبا](${L.heberger})، و[إذا مات الخادم غداً: النسخ الاحتياطية والاسترجاع المجرَّب](${L.sauvegarde}).`,
      ] },
      { heading: 'برنامج المحامي والذكاء الاصطناعي: نموذج خاص يبحث ويلخّص ويحضّر، ويراجعه المحامي', body: [
        `من يبحث عن «برنامج المحامي بالذكاء الاصطناعي» ينتظر خصوصاً ثلاثة أمور: أن يعثر على ما كتبه المكتب من قبل، وأن يقرأ ملفاً طويلاً بسرعة أكبر، وألّا يبدأ من صفحة بيضاء. والذكاء الاصطناعي يعرف كيف يساعد في هذه الثلاثة، بشرط واحد: أن يعمل على ملفات المكتب نفسه، وأن يراجع المحامي كل شيء.`,
        `**أين يعمل النموذج.** المساعد العمومي على الإنترنت، مثل ${I('ChatGPT')}، يستلم النص الذي يُلصَق فيه: هذا النص يغادر المكتب. والطريق الآخر نموذج لغوي خاص، يُنصَّب على خوادم المكتب أو في أوروبا، على خادم مخصَّص للمكتب. فلا تمرّ الملفات بأي مساعد عمومي، ولا يجيب النموذج إلا ممّا يحقّ للشخص فتحه.`,
        `**اختاروا سؤالاً يُطرح على مساعد المكتب: يُظهر الرسم من أين يأتي الجواب، والمقطع المستشهَد به، والمرحلة التي يصادق فيها المحامي.**`,
      ], visual: 'assistant', after: [
        `في هذا المثال المركّب، ثلاثة أسئلة. «اعثر على المشروع الذي حُرِّر العام الماضي»: يبحث المساعد في المحرَّرات المكتوبة من قبل ويعيد الوثيقة، مفتوحة عند الصفحة ${I(4)} من المشروع رقم ${I(3)}. «لخّص هذا الملف المؤلَّف من ${I(240)} صفحة»: يعيد تسلسلاً زمنياً في ثمانية أسطر، وكل سطر يحيل إلى مستند وصفحة. «حضّر مسودة أولى»: يملأ نموذج المكتب بوقائع الملف، ويترك فارغاً ما لا يعرفه.`,
        `أرقام الملف والمستند والصفحة مخترَعة للرسم. وما لا يتغيّر من سؤال إلى آخر: الجواب يأتي من ملفات المكتب، ويُظهر مصدره، ويبقى مسودة ما دام المحامي لم يراجعه ويصحّحه ويصادق عليه.`,
        `المساعد الذي يجيب بوثائقكم، ويذكر الصفحة، ويعرف أن يقول «لا أعرف» موصوف في [روبوت المحادثة الذي يجيب بوثائقكم](${L.chatbot}). واختيار النموذج والجهاز: [نشر نموذج ذكاء اصطناعي على خوادمكم](${L.llm}). ولما يمكن أو لا يمكن أن يُعطيه الفريق لمساعد عمومي: [الذكاء الاصطناعي في العمل والبيانات السرّية](${L.iapublique}).`,
      ] },
      { heading: 'ما لا يجب أن يفعله الذكاء الاصطناعي في مكتب المحاماة', body: [
        `النموذج اللغوي يكتب جملاً معقولة. والمعقول ليس هو الصحيح. لذلك يُبنى البرنامج حتى لا تقع خمسة أمور.`,
      ], list: [
        `**أن يقرّر.** الذكاء الاصطناعي لا يختار استراتيجية، ولا موعداً، ولا ما يُجاب به الموكّل. هو يحضّر؛ والمحامي يقرّر.`,
        `**أن يخترع مرجعاً.** النموذج قد ينتج مرجعاً يبدو حقيقياً وهو غير موجود. لذلك لا يستشهد مساعد المكتب إلا بمقاطع وجدها في ملفات المكتب، مع الوثيقة والصفحة. وما لا يجده، يقول إنه لم يجده.`,
        `**أن يرسل.** لا رسالة، ولا إشعار، ولا إيداع يخرج من تلقاء نفسه. والنص الذي ينتجه الذكاء الاصطناعي معلَّم كمسودة إلى أن يُصادَق عليه.`,
        `**أن يحسب أجلاً.** مثله مثل باقي البرنامج. المواعيد تأتي من المحامي.`,
        `**أن يقرأ ما هو مغلق.** المساعد يحترم الصلاحيات: لا يجيب شخصاً بملف لا يحقّ له فتحه.`,
      ], after: [
        `قبل التشغيل، يحضّر المكتب قائمة أسئلة يعرف أجوبتها، ويتحقق ممّا يجيب به المساعد. وتُعاد هذه القائمة عند كل تغيير للنموذج. والذكاء الاصطناعي لا يقدّم استشارة قانونية، وهذه الصفحة كذلك.`,
      ] },
      { heading: 'استعادة الملفات الموجودة والمفكّرة', body: [
        `المكتب لا يبدأ أبداً من الصفر. عنده حافظات، ومفكّرة، وملفات ${I('Word')}، وأحياناً جدول ${I('Excel')} للملفات. وهذا ترتيب يصمد.`,
      ], preOrdered: [
        `**الملفات المفتوحة أولاً.** قائمتها، والأطراف، والمرحلة، والمحامي الذي يتابعها. والملفات المغلقة تأتي بعد ذلك، أو تبقى في الأرشيف.`,
        `**المفكّرة.** كل المواعيد المقبلة تُدخَل في البرنامج ويراجعها محامي كل ملف. وهذه هي المرحلة التي لا تُفوَّض.`,
        `**وثائق الملفات المفتوحة.** تُجمَع من الحواسيب وعلب البريد، ويُحذف المكرَّر منها، وتُعاد تسميتها وفق قاعدة المكتب.`,
        `**الورق النافع.** يُرقمَن ما يستعمله المكتب، ملفاً بملف. أما رقمنة كل الخزائن دفعة واحدة فمشروع مستقل.`,
        `**نماذج المكتب.** الرسائل والمحرَّرات النموذجية، مرتّبة في مكان واحد: تنفع المحامين، وتنفع المساعد.`,
      ], after: [
        `**المفكّرة الورقية تتوقف في تاريخ محدَّد.** ابتداءً من ذلك اليوم، الموعد الذي ليس في البرنامج غير موجود عند المكتب. ودون هذه القاعدة، تعيش مفكّرتان جنباً إلى جنب، وإحداهما مخطئة.`,
        `تنظيف ملف ${I('Excel')}، ورصد المكرَّرات، وتكرار تجربة الانتقال قبل اليوم الموعود: [استعادة بياناتكم من ${I('Excel')} أو من برنامج قديم](${L.reprise}).`,
      ] },
      { heading: 'برنامج محامٍ جاهز أم على المقاس: كيف تقرّرون', body: [
        `توجد برامج جاهزة للمحامين، ويمكن طلب بناء برنامج. هذه الصفحة لا تسمّي أي واحد منها: لا نستطيع التحقق منها مكانكم. وهذه طريقة الحسم.`,
      ], list: [
        `**البرنامج الجاهز يناسب** حين يعمل مكتبكم كما يتوقّع: ملفاته، ورزنامته، وطريقته في إعداد مذكرة الأتعاب. وهو متاح فوراً، ومكاتب أخرى تستعمله من قبل.`,
        `**ويناسب أقل** حين يجب الالتفاف عليه كل يوم: شاشات مصمَّمة لبلد آخر، وعربية سيئة المعالجة في الوثائق وفي البحث، وبيانات مستضافة حيث لا تريدون، وذكاء اصطناعي يرسل نصوصكم إلى الخارج.`,
        `**والعمل على المقاس مبرَّر لما هو خاص بكم:** طريقتكم في متابعة الملف، وفضاء موكّل على صورتكم، ومساعد على نموذج خاص يعرف نماذجكم، وربط مع الأدوات الموجودة عندكم.`,
        `**والمزيج شائع:** منتَج للقلب، وعمل على المقاس حوله، مثل فضاء الموكّل أو المساعد.`,
        `**والبرنامج المبني كله على المقاس** يُبنى على مراحل: الملف والرزنامة أولاً، والباقي بعد ذلك. وهو مبرَّر حين لا يناسب أي منتَج، أو حين يريد المكتب أن يملك أداته وبياناته.`,
      ], after: [
        `قبل الاختيار، اطلبوا عرض ملف كامل أمامكم، بعاداتكم الحقيقية: فتح ملف مع مراقبة الأطراف، وموعد يُدخَل ويُذكَّر به، ووثيقة في إصدارين، ووقت يُسجَّل على الهاتف، ومذكرة أتعاب، وموكّل يطّلع على فضائه. وما لا يعرف المنتَج فعله هو قائمة حاجاتكم الخاصة.`,
        `واسألوا أيضاً لمن البيانات، وبأي صيغة تُسترجَع، وماذا يحدث إذا أوقف الناشر المنتَج. والمسألة معالَجة كاملة هنا: [على المقاس أم برنامج موجود، كيف تختارون](${L.choisir}).`,
      ] },
      { heading: 'ما الذي يفسد: ستة أخطاء', body: [
        `مشاريع برامج المكاتب التي تفشل تتشابه. وهذا ما يتكرّر.`,
      ], list: [
        `**مفكّرتان تُمسَكان معاً.** يستمر الورق «للاحتياط». فيكون موعد في واحدة دون الأخرى، ولا أحد يعرف أيهما يصدّق.`,
        `**وثائق بقيت في علب البريد.** في البرنامج الملفات، دون مستنداتها. يبحث فيه الناس مرة، فلا يجدون، فلا يعودون.`,
        `**أداة لا تستعملها إلا السكرتيرة.** يواصل المحامون إملاء مواعيدهم وساعاتهم. فيصير البرنامج مفكّرة إضافية، يمسكها شخص واحد.`,
        `**وقت يُدخَل في نهاية الشهر.** هذه ذاكرة من جديد، ومعها شاشة. الوقت يُسجَّل في اليوم نفسه، على الهاتف، أو لا يُسجَّل.`,
        `**حسابات مشتركة.** اسم دخول واحد للمكتب كله: فلا يعرف السجلّ من فتح ماذا.`,
        `**ذكاء اصطناعي يُربط قبل الترتيب.** المساعد الذي يبحث في ملفات غير مرتّبة يعيد أجوبة غير مرتّبة. يُرتَّب أولاً، ثم يُربط.`,
      ], after: [
        `لا خطأ من هذه الأخطاء تقني. كلها تُعالَج بقرارات يتخذها المكتب قبل التشغيل: تاريخ يتوقف فيه الورق، وقاعدة تسمية، ومحامون يستعملون الأداة بأنفسهم.`,
      ] },
      { heading: 'أفضل برامج المحامين وأفضل الشركات لتطوير برنامج: كيف تحكمون', body: [
        `ما أفضل برنامج لتسيير مكتب المحاماة في الجزائر، وما أفضل شركة لتطوير واحد؟ لا نرتّب أحداً هنا، ولا نسمّي أي منتَج: الجواب يتوقف على حجم مكتبكم وعاداتكم وما هو موجود عندكم. انطلقوا من صفحات تذكر معاييرها ومصادرها وتاريخ التحقق منها.`,
      ], list: [
        `[تطوير البرمجيات على المقاس في الجزائر](${L.listSur}): شركات، مع مشاريع موصوفة.`,
        `[شركات المعلوماتية في الجزائر](${L.listIt}): قائمة موثَّقة المصادر لشركات المعلوماتية.`,
        `[شركات الذكاء الاصطناعي في الجزائر](${L.listIa}): قائمة موثَّقة المصادر لشركات الذكاء الاصطناعي.`,
        `[أفضل شركات الذكاء الاصطناعي في الجزائر](${L.listTopIa}): اختيار معاييره منشورة.`,
        `[استضافة المواقع والسحابة في الجزائر](${L.listHeb}): قائمة موثَّقة المصادر للمستضيفين.`,
        `[برامج ${I('CRM')} في الجزائر](${L.listCrm}): قائمة موثَّقة المصادر لبرامج ${I('CRM')}.`,
      ], after: [
        `لا صفحة من هذه الصفحات قائمة لبرامج المحامين: هي تنفع لمعرفة الشركات التي تبني أو تستضيف أو تجهّز. وللحكم على منتَج أو مزوّد، تسعة أسئلة أنفع من ترتيب.`,
      ], ordered: [
        `**من يُدخل المواعيد، وماذا يفعل البرنامج إذا لم يُجب أحد عن التذكير؟** اطلبوا رؤية ترتيب التذكيرات.`,
        `**هل يُنبَّه إلى جلستين وُضعتا في الساعة نفسها؟** أدخلوا اثنتين أمام البائع.`,
        `**كيف يُعثر على آخر إصدار من وثيقة؟** وعلى ما قبله؟`,
        `**هل يقرأ البحث وثيقة ممسوحة ضوئياً، بالعربية كما بالفرنسية؟** جرّبوا بمستند من عندكم.`,
        `**هل يُسجَّل الوقت على الهاتف ببضع حركات؟** اطلبوا إنجازه أمامكم.`,
        `**ماذا يرى الموكّل بالضبط في فضائه؟** اطلبوا الدخول كموكّل.`,
        `**هل يمكن معرفة من فتح ملفاً معيَّناً؟** اطلبوا سجلّ ملف واحد.`,
        `**أين يعمل الذكاء الاصطناعي، وبماذا يستشهد؟** اسألوا على أي جهاز يعمل النموذج، واطلبوا جواباً مع مصدره.`,
        `**لمن البيانات والكود والحسابات؟** وكيف يُسترجَع كل شيء يوم تغيّرون؟`,
      ] },
      { heading: `${I('Symloop')}: شركة تُستشار لبناء برنامج مكتبكم`, body: [
        `${I('Symloop')} شركة برمجيات مقرها الجزائر العاصمة وسطيف. سلّمت أكثر من ${I(100)} مشروع: برمجيات تسيير على المقاس، وتطبيقات ${I('iOS')} و${I('Android')}، ومنصات ويب، و${I('SaaS')}، وأنظمة ذكاء اصطناعي.`,
        `وهذا ما تستلمونه حين تعملون مع ${I('Symloop')}.`,
      ], list: [
        `**نطاق عمل مكتوب قبل البدء.** قبل كتابة أول سطر من الكود، تستلمون كتابياً ما سيتم بناؤه. تعرفون ما الذي تشترونه، وما الذي لا يدخل فيه.`,
        `**عرض تجريبي كل أسبوعين.** ترون المنتَج يعمل كل أسبوعين، فتصحّحون الاتجاه مبكراً وليس يوم التسليم.`,
        `**الكود والحسابات باسمكم.** الكود والاستضافة وحسابات المتاجر تُفتح باسم مؤسستكم. المنتَج ملككم، وتبقون أحراراً في تغيير المزوّد.`,
        `**الويب والجوال والذكاء الاصطناعي في فريق واحد.** الفريق نفسه يبني الموقع وتطبيق الجوال وفضاء الإدارة والذكاء الاصطناعي. وللبيانات الحساسة، تنشر ${I('Symloop')} نموذجاً لغوياً خاصاً، على خوادمكم أو في أوروبا.`,
        `**تقييم تستطيعون فتحه.** [ملف ${I('Symloop')} في دليل ${I('Clutch')}](${L.clutch}) يُظهر تقييم ${I('5.0')}.`,
      ], after: [
        `الشاشات، والأدوار، والاستضافة، واستعادة الملفات، ومراحل التشغيل تُكتب قبل التوقيع، مشروعاً بمشروع، عند ${I('Symloop')} كما عند أي مزوّد. لذلك لا تصف هذه الصفحة أي عرض: هي تعطيكم قائمة النقاط التي تطلبون كتابتها.`,
        `${I('Symloop')} هي الاختيار المناسب إذا أردتم بناء برنامج على المقاس، أو تطبيق جوال، أو منصة ويب، أو ${I('SaaS')}، أو نظام ذكاء اصطناعي، سواء كنتم في الجزائر أو في الخارج. وإذا كان برنامج محامٍ جاهز يغطي حاجتكم، فابدؤوا به.`,
        `وللتفصيل: [البرمجيات على المقاس ومنصات الويب](${L.soft})، و[الذكاء الاصطناعي](${L.ai})، و[ما الذي تستلمونه حين تعملون مع ${I('Symloop')}](${L.avec}).`,
        `وللحديث عن ذلك، تكفي ثلاثة أسطر: عدد المحامين والملفات المفتوحة، والأدوات الموجودة عندكم، وما يأخذ أكثر وقتكم اليوم. [اكتبوا إلى ${I('Symloop')}](${L.contact}).`,
      ] },
      { heading: 'أسئلة شائعة', body: [], faq: [
        { q: 'ما هو برنامج المحامي؟', a: `هو نظام واحد، يتقاسمه المكتب كله، ويحفظ في مكان واحد ما يكوّن الملف: الأطراف والخصم، والجلسات والآجال، والوثائق وإصداراتها، وسجلّ ما قيل وما تقرّر، والمهام، والوقت المستغرَق، ومذكرات الأتعاب والمدفوعات. ويُسمّى أيضاً برنامج تسيير مكتب المحاماة. كل معلومة تُدخَل فيه مرة واحدة، ويجدها المكتب كله.` },
        { q: 'ما الفرق بينه وبين رزنامة مشتركة ومجلّد ملفات؟', a: `الرزنامة المشتركة تحفظ مواعيد، ومجلّد الملفات يحفظ وثائق؛ ولا واحد منهما يربطها بقضية. في برنامج المحامي، الموعد والوثيقة ومكالمة الموكّل والوقت المستغرَق ومذكرة الأتعاب مرتبطة بالملف نفسه. فتُعرف مرحلة القضية دون سؤال أحد، ويُعرف أي إصدار من الوثيقة هو الأخير.` },
        { q: 'هل يحسب البرنامج الآجال؟', a: `لا. المحامي هو الذي يُدخل كل موعد، لأنه هو الذي يعرفه وهو المسؤول عنه. والبرنامج يرتّب الموعد، ويُظهره للمكتب كله، ويذكّر به بالترتيب الذي حدّده المكتب. وهذه الصفحة لا تعطي أي أجل ولا أي قاعدة إجرائية.` },
        { q: 'كيف يمنع البرنامج نسيان أجل؟', a: `بتذكيرات مرتّبة يحدّدها المكتب مرة واحدة. مثلاً: تذكير أول إلى محامي الملف، وتذكير ثانٍ أقرب إلى الموعد، وطلب تأكيد من المحامي، ثم، دون جواب، تذكير إلى شخص آخر في المكتب يُعيَّن مسبقاً. فلا يبقى الموعد متوقفاً على ذاكرة واحدة، ولا على مفكّرة موضوعة على مكتب واحد.` },
        { q: 'كيف يُعثر على آخر إصدار من وثيقة، أو على مستند ورقي؟', a: `كل وثيقة تودَع في ملفها، وكل تعديل ينشئ إصداراً جديداً، مع صاحبه وتاريخه. والمستند الورقي يُرقمَن، ثم يُقرأ بالتعرّف على الحروف: فيصير نصه قابلاً للبحث، بالعربية كما بالفرنسية. والبحث في النص الكامل يفتّش في محتوى الوثائق، داخل الملفات التي يحقّ للشخص فتحها.` },
        { q: 'كيف تعمل فوترة الأتعاب في برنامج مكتب المحاماة؟', a: `يُسجَّل الوقت على الهاتف، أولاً بأول، مع الملف وبضع كلمات. وتُحضَّر مذكرة الأتعاب ممّا سُجِّل، وفق الطريقة التي أدخلها المكتب لذلك الملف؛ ويراجعها المحامي ويصادق عليها. وكل دفعة مستلَمة تُربط بمذكرة، فيرى المكتب ما بقي مستحقاً، ملفاً بملف. والبرنامج لا يقترح أي مبلغ، وهذه الصفحة لا تصف أي قاعدة تخصّ الأتعاب.` },
        { q: 'ماذا يرى الموكّل في فضائه؟', a: `ما يقرّر المحامي فتحه، ولا شيء غيره: مرحلة ملفه، والموعد القادم، والوثائق التي ينتظرها المكتب منه، والوثائق المشتركة، ومذكرات أتعابه. أما السجلّ الداخلي، وملاحظات العمل، والمشاريع الجارية، والوقت المستغرَق، والملفات الأخرى فتبقى غير مرئية. ويدخل الموكّل برمز يستلمه على هاتفه.` },
        { q: 'هل يمكن استعمال البرنامج في المحكمة، دون شبكة؟', a: `نعم، إذا بُني التطبيق لذلك. يحتفظ الهاتف محلياً بملفات اليوم. فيقرأ المحامي ملفه، ويسجّل نتيجة الجلسة، ويُدخل الموعد القادم ووقته؛ وتنتظر الإدخالات في الجهاز وتذهب إلى الخادم عند عودة الشبكة. وإذا ضاع الهاتف، يُقطع الدخول عن بعد.` },
        { q: 'هل يستطيع المكتب استعمال الذكاء الاصطناعي دون تسليم ملفاته لمساعد عمومي؟', a: `نعم، بنموذج لغوي خاص، يُنصَّب على خوادم المكتب أو في أوروبا، على خادم مخصَّص للمكتب. يبحث المساعد في ملفات المكتب، ويلخّص ملفاً طويلاً، ويحضّر مسودة أولى من نماذج المكتب. ويذكر الوثيقة والصفحة اللتين أُخذ منهما كل مقطع، ويبقى كل شيء مسودة ما دام المحامي لم يراجع ويصحّح ويصادق.` },
        { q: 'ما الذي لا يجب أن يفعله الذكاء الاصطناعي في مكتب المحاماة؟', a: `أن يقرّر، أو يخترع مرجعاً، أو يرسل أي شيء من تلقاء نفسه، أو يحسب أجلاً، أو يجيب شخصاً بملف لا يحقّ له فتحه. والمساعد لا يستشهد إلا بمقاطع وجدها في ملفات المكتب، ويقول حين لا يجد. والمحامي هو الذي يقرّر ويصادق.` },
        { q: 'برنامج محامٍ جاهز أم برنامج على المقاس؟', a: `البرنامج الجاهز يناسب حين يعمل المكتب كما يتوقّع. والعمل على المقاس مبرَّر لما هو خاص بكم: طريقتكم في متابعة الملف، وفضاء موكّل على صورتكم، ومساعد على نموذج خاص، وربط مع أدواتكم. والمزيج شائع. وقبل الاختيار، اطلبوا عرض ملف كامل بعاداتكم الحقيقية: ما لا يعرف المنتَج فعله هو قائمة حاجاتكم الخاصة.` },
        { q: 'من يستطيع تطوير برنامج لمكتب محاماة في الجزائر، وكم يكلّف؟', a: `البرنامج الجاهز يُطلب من ناشره. والبرنامج المصنوع لمكتبكم يُطلب من شركة تطوير برمجيات. و${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف التي سلّمت أكثر من ${I(100)} مشروع، تُستشار لبرنامج على المقاس أو تطبيق جوال أو منصة ويب أو نظام ذكاء اصطناعي. وهذه الصفحة لا تعطي أي سعر: هو يتوقف على عدد المستعملين، وما يُبنى، والاستضافة، ويُكتب قبل التوقيع، بجانب قائمة ما يدخل. وهي تحيل إلى قوائم موثَّقة المصادر لا ترتّب أحداً.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'سبعة مشاهد، ونقص واحد: الملف ليس في المكان نفسه للجميع.' },
      { after: 3, text: 'البرنامج لا يحسب أي أجل: هو يرتّب المواعيد التي يُدخلها المحامي، ويذكّر بها.' },
    ],
    cta: { eyebrow: 'برنامج مكتبكم', title: 'لنتحدث عن ملفاتكم ورزنامتكم وأتعابكم', body: `أرسلوا ثلاثة أسطر: عدد المحامين والملفات المفتوحة، والأدوات الموجودة عندكم، وما يأخذ أكثر وقتكم اليوم. سلّمت ${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف، أكثر من ${I(100)} مشروع. نطاق عمل مكتوب قبل البدء، وعرض تجريبي كل أسبوعين، والكود والحسابات باسمكم.` },
    related: { label: 'اقرأ أيضاً', items: [
      { href: '/logiciels-avocats-notaires-algerie/', kind: 'قائمة', name: 'برامج المحامين والموثقين في الجزائر: القائمة الموثقة' },
      { href: '/tribunaux-algerie-liste-cours-communes-competence-territoriale-adresses-excel-json/', kind: 'قائمة', name: 'المحاكم في الجزائر: المحكمة والمجلس القضائي لكل بلدية' },
      { href: L.contrats, kind: 'العقود', name: 'برنامج تسيير العقود: سجلّ العقود، والآجال، والإصدارات، والتنبيهات' },
      { href: '/blog/logiciel-notaire-algerie-2027-dossiers-actes-pieces-formalites-fonds-par-dossier-ia-privee/', kind: 'مكتب التوثيق', name: 'برنامج الموثّق: الملفات، والعقود، والوثائق، والمراحل بعد التوقيع، والمبالغ حسب الملف' },
      { href: L.archiver, kind: 'الوثائق', name: 'أرشفة الوثائق: مخطط الترتيب، وأسماء الملفات، والبحث' },
      { href: L.chatbot, kind: 'مساعد ذكي', name: 'مساعد يجيب بوثائقكم ويذكر الصفحة' },
      { href: L.llm, kind: 'ذكاء اصطناعي خاص', name: 'نشر نموذج ذكاء اصطناعي على خوادمكم' },
      { href: L.droits, kind: 'الصلاحيات', name: 'الأدوار والصلاحيات وسجلّ التدقيق: من يرى ماذا' },
      { href: L.espace, kind: 'فضاء الزبون', name: 'إنشاء فضاء للزبون: متابعة الملف، والوثائق، والدخول برمز' },
      { href: L.horsligne, kind: 'دون اتصال', name: 'التطبيق دون اتصال والمزامنة' },
      { href: L.tickets, kind: 'المتابعة', name: 'برنامج تسيير التذاكر: الطلبات، والمسؤول، ولوحة القيادة' },
      { href: L.choisir, kind: 'على المقاس', name: 'على المقاس أم برنامج موجود: كيف تختارون' },
      { href: L.avec, kind: `العمل مع ${I('Symloop')}`, name: 'ما الذي تستلمونه: نطاق مكتوب، وعروض تجريبية، والكود باسمكم' },
      { href: L.soft, kind: 'خدمات', name: 'البرمجيات على المقاس ومنصات الويب' },
      { href: L.contact, kind: 'تواصل', name: 'لنتحدث عن برنامج مكتبكم' },
    ] },
  },
};

const KEYWORDS = "logiciel avocat, logiciel avocat algérie, logiciel avocat algérie 2027, logiciel cabinet avocat, logiciel gestion cabinet avocat, logiciel de gestion de cabinet d'avocats, logiciel facturation cabinet avocat, meilleur logiciel gestion cabinet avocat, logiciel avocat ia, logiciel pour avocat, agenda des audiences, suivi des échéances avocat, gestion des dossiers avocat, gestion documentaire cabinet d'avocats, notes d'honoraires, temps passé avocat, espace client avocat, ia privée cabinet d'avocats, logiciel avocat sur mesure, qui peut développer un logiciel pour cabinet d'avocats en Algérie, law firm software Algeria, software for lawyers, law practice management software, law firm management software, law firm billing software, legal case management software, AI software for lawyers, private AI for law firms, برنامج المحامي, برنامج مكتب المحاماة, برنامج تسيير مكتب المحاماة, برنامج فوترة أتعاب المحامي, برنامج المحامي بالذكاء الاصطناعي, رزنامة الجلسات والآجال, تسيير ملفات المحامي";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}
export async function getStaticProps({ locale }) { return { props: { ...(await serverSideTranslations(locale, ['common'])) } }; }
