import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/logiciel-gestion-bibliotheque-algerie-2027-catalogue-prets-retours-inventaire-ecole-universite.mjs';

const SLUG = 'logiciel-gestion-bibliotheque-algerie-2027-catalogue-prets-retours-inventaire-ecole-universite';
const FIGURES = ['exemplaires', 'pret', 'recherche', 'attente', 'inventaire'];
const DATE = '2026-12-24';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  tech: '/tech-algerie/',
  listTop: '/top-entreprises-informatiques-algerie/',
  listSur: '/developpement-logiciel-sur-mesure-algerie/',
  listEcole: '/logiciels-gestion-scolaire-algerie/',
  ecole: '/blog/logiciel-ecole-gestion-scolaire-algerie-2026/',
  centre: '/blog/logiciel-centre-de-formation-algerie-2027-inscriptions-sessions-presences-paiements-attestations/',
  librairie: '/blog/logiciel-librairie-papeterie-algerie-2027-rentree-scolaire-listes-de-fournitures-en-kits-manuels-commandes-clients-invendus-stock-par-saison/',
  archiver: '/blog/comment-archiver-des-documents-en-entreprise-en-algerie-2027-papier-et-numerique-plan-de-classement-nom-des-fichiers-numerisation-recherche/',
  intranet: '/blog/comment-creer-un-intranet-d-entreprise-en-algerie-2027-notes-de-service-documents-annuaire-demandes-internes-recherche-accuse-de-lecture/',
  recherche: '/blog/recherche-dans-une-application-algerie-2027-catalogue-arabe-francais-darija-fautes-synonymes-classement-zero-resultat/',
  notif: '/blog/notifications-application-algerie-2027-push-sms-whatsapp-boite-in-app-quel-canal-pour-quel-message-pourquoi-elles-n-arrivent-pas-cout-par-envoi/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  roles: '/blog/roles-droits-journal-d-audit-application-algerie-2027-qui-voit-quoi-qui-modifie-quoi-qui-a-change-ce-prix-acces-par-agence-approbations/',
  donnees: '/blog/reprendre-ses-donnees-excel-ancien-logiciel-nouvelle-application-algerie-2027-migration-nettoyage-doublons-repetition-bascule-sans-perte/',
  avec: '/blog/travailler-avec-symloop-ce-que-vous-recevez-perimetre-ecrit-demos-code-a-votre-nom-2027/',
};

const CONTENT = {
  fr: {
    kind: 'Écoles, universités, communes, centres de documentation · Catalogue, exemplaires, prêts, retours, réservations, relances, inventaire, manuels, thèses · Algérie · 2027',
    title: 'Logiciel gestion bibliothèque en Algérie (2027) : catalogue, prêts, retours, réservations et inventaire, pour une école, une université ou une commune, et comment il est construit',
    dek: 'Logiciel gestion bibliothèque : on commence à en chercher un le jour où le registre dit qu’un livre est en rayon, et où il n’y est pas. Personne ne sait qui l’a pris. Il reste un registre, trois cahiers et un fichier Excel qui ne sont pas d’accord. Cette page explique comment se construit un outil pour prêter des livres, dans une école, une université, une commune ou une entreprise : ce qu’il faut séparer dès le premier jour, ce que l’écran doit dire au comptoir, comment chercher en arabe et en français, comment faire l’inventaire sans fermer, et quand un logiciel déjà existant suffit.',
    publishedAt: 'Décembre 2026', readTime: '22 min de lecture', author: 'Symloop', about: ['Logiciel gestion bibliothèque', 'Logiciel bibliothèque', 'Logiciel de gestion de bibliothèque scolaire', 'Application gestion bibliothèque', 'Logiciel bibliothèque municipale', 'Logiciel bibliothèque universitaire', 'Catalogue de bibliothèque', 'Prêt et retour de livres', 'Inventaire de bibliothèque', 'Centre de documentation'],
    intro: [
      `**Un logiciel gestion bibliothèque tient le catalogue, suit chaque exemplaire, enregistre les prêts et les retours, gère les réservations et prépare l’inventaire. Il répond à une question simple, à tout moment : où est ce livre ?**`,
      `Cette page s’adresse au directeur d’une école privée, au bibliothécaire, à un département d’université, à une commune ou à une entreprise qui a un centre de documentation, en Algérie. Vous avez peut-être cherché « logiciel bibliothèque », « logiciel de gestion de bibliothèque scolaire », « application gestion bibliothèque » ou « logiciel bibliothèque municipale ». Le besoin est le même : prêter, retrouver, compter juste.`,
      `**Ce que cette page ne fait pas.** Elle ne donne aucun prix et aucun conseil juridique. L’école, les lecteurs, les livres, les règles et les nombres qui suivent sont des exemples construits.`,
    ],
    sections: [
      { heading: '« Il est en rayon », dit le registre. Il n’y est pas', body: [
        `Prenons une école construite pour l’exemple. C’est la récréation. Une élève demande un roman pour jeudi. La responsable de la bibliothèque ouvre le registre : le livre est rentré. Elle va à l’étagère : il n’y est pas. Elle cherche encore.`,
      ], list: [
        `**Le registre** dit « rendu », sans dire lequel des exemplaires est revenu.`,
        `**Le cahier des enseignants** dit qu’un professeur l’a pris « pour la classe ». Il n’y a pas de date.`,
        `**Le cahier des grandes classes** contient le même titre, avec un prénom et rien d’autre.`,
        `**Le troisième cahier** est chez une collègue absente aujourd’hui.`,
        `**Le fichier Excel** annonce quatre exemplaires. Le registre en compte trois.`,
      ], after: [
        `La sonnerie retentit. L’élève repart sans livre, et le roman est peut-être dans la salle d’à côté. Personne n’a mal travaillé. Chacun a écrit ce qu’il savait, à l’endroit qu’il avait sous la main. **Le problème n’est pas l’ordre. C’est que cinq endroits répondent à la même question.**`,
      ] },
      { heading: 'Un titre n’est pas un livre : la séparation qui décide de tout', body: [
        `Quand on demande « combien de livres avez-vous ? », on pose trois questions à la fois. Combien de titres ? Combien d’objets sur les étagères ? Combien peut-on en prêter aujourd’hui ?`,
        `**Voici la même demande, avec une fiche pour le titre et une fiche pour chaque exemplaire.**`,
      ], visual: 'exemplaires', after: [
        `Dans l’exemple construit, la bibliothèque possède 1 titre et 4 exemplaires. Un est en rayon, un est prêté, un est en réparation, un est introuvable. Il y en a donc 1 seul à prêter. Un tableur qui écrit « quantité : 4 » ne ment pas, mais il ne sert à rien au comptoir.`,
      ], ordered: [
        `**La fiche du titre** porte ce qui ne change pas d’un exemplaire à l’autre : titre, auteurs, éditeur, langue, sujet, résumé.`,
        `**La fiche de l’exemplaire** porte ce qui lui est propre : son numéro, son état, sa place, son histoire.`,
        `**Le numéro est unique et ne se réutilise jamais.** Si l’exemplaire 0420 disparaît, son numéro reste avec son histoire.`,
        `**Une nouvelle édition est un autre titre,** relié au premier. Pour un manuel, la différence compte beaucoup.`,
        `**Une œuvre en plusieurs volumes** a une fiche, et chaque volume a la sienne. On peut prêter le tome 2 sans le tome 1.`,
      ] },
      { heading: 'Ce que tient un logiciel de gestion de bibliothèque, et ce qu’il n’est pas', body: [
        `Autour du titre et de l’exemplaire, il faut peu de choses. Mais il faut qu’elles se parlent.`,
      ], list: [
        `**Le lecteur :** un nom, un groupe (élève, enseignant, étudiant, lecteur extérieur), une carte.`,
        `**Le prêt :** un exemplaire, un lecteur, une date de sortie, une date de retour.`,
        `**La réservation :** un titre, un lecteur, un rang dans la file.`,
        `**Le lieu :** un site, une salle, une étagère.`,
        `**La règle :** combien, combien de temps, pour qui.`,
        `**Le journal :** qui a fait quoi, et quand.`,
      ], after: [
        `**Ce qu’il n’est pas.** Il ne vend pas de livres. Une librairie a une caisse, des fournisseurs et des invendus : c’est un autre métier, décrit dans [logiciel de librairie et papeterie](${L.librairie}). Il ne choisit pas non plus vos lectures. Un bibliothécaire connaît ses lecteurs ; l’outil lui rend le temps de leur parler.`,
      ] },
      { heading: 'Au comptoir : deux lectures pour prêter, une pour rendre', body: [
        `Le prêt doit être plus rapide que le cahier. Sinon, le cahier revient. On lit la carte, on lit le livre, c’est fini. Pour le retour, on lit seulement le livre : l’exemplaire sait déjà chez qui il était.`,
        `**Voici le comptoir, un mardi 12 janvier. Changez la situation et lisez ce que dit l’écran.**`,
      ], visual: 'pret', after: [
        `Dans l’exemple construit, un élève a droit à 2 livres pendant 14 jours. Il en a déjà 1, il en prend un autre : 1 + 1 = 2. La date prévue est le mardi 26 janvier. Ce jour-là, la bibliothèque est fermée ; la date passe donc au mercredi 27. S’il a déjà son maximum, ou si le livre attend quelqu’un d’autre, l’écran le dit avec des mots.`,
      ], ordered: [
        `**L’étiquette** porte un code-barres et le numéro écrit en clair. Si le lecteur de codes tombe en panne, on tape le numéro.`,
        `**La carte du lecteur** peut être en plastique, en papier, ou affichée sur un téléphone. Pour les petits, une planche de codes posée au comptoir, une ligne par enfant, suffit.`,
        `**Un blocage donne sa raison et la suite.** « 2 livres sur 2 : en rendre un » vaut mieux qu’un son.`,
        `**Une personne autorisée peut passer outre,** avec un motif court. Le journal le garde.`,
        `**Au retour, l’écran dit où va le livre :** à sa place, sur l’étagère des réservations, ou à la réparation.`,
        `**L’état se note en un geste :** bon, abîmé, page manquante. Une photo aide quand il y a un doute.`,
      ] },
      { heading: 'Les règles de prêt sont les vôtres, pas celles du développeur', body: [
        `Une bibliothèque de primaire et une bibliothèque de faculté ne prêtent pas de la même façon. La règle doit donc s’écrire dans un écran, par une personne autorisée. Elle ne doit pas être cachée dans le code.`,
      ], list: [
        `**Combien et combien de temps,** pour chaque groupe de lecteurs.`,
        `**Ce qui ne sort pas :** dictionnaires, atlas, livres fragiles. L’écran dit « à lire sur place » et enregistre une consultation si vous le souhaitez.`,
        `**Ce qui sort moins longtemps :** le livre que toute une classe demande, la revue du mois.`,
        `**Le renouvellement :** une fois, deux fois ou jamais, et pas si quelqu’un attend.`,
        `**Le calendrier des fermetures :** week-ends, vacances, jours de fête, inventaire. Aucune date de retour ne tombe un jour où la porte est close.`,
        `**Les grandes vacances :** un prêt d’été, ou un retour général avant une date. C’est un choix de l’établissement.`,
      ], after: [
        `**Une règle qui change ne réécrit pas le passé.** Les prêts en cours gardent leur date ; les nouveaux suivent la nouvelle règle. Sans cela, un lecteur se retrouve en retard pendant la nuit.`,
      ] },
      { heading: 'Cataloguer : scanner, relire, compléter', body: [
        `Presque tous les livres récents portent un ISBN, le numéro imprimé au-dessus du code-barres. En le scannant, on peut proposer un titre, un auteur et un éditeur. Proposer, seulement.`,
      ], preOrdered: [
        `**Scanner l’ISBN.** L’outil cherche dans les sources que vous avez choisies et remplit une fiche provisoire.`,
        `**Relire.** Une personne corrige. Les données trouvées sont souvent incomplètes pour un livre en arabe, et parfois fausses.`,
        `**Compter les exemplaires** et leur donner un numéro. L’étiquette s’imprime.`,
        `**Ranger.** On garde votre classement, vos cotes et vos couleurs. Le logiciel apprend votre bibliothèque ; il ne la déménage pas.`,
      ], after: [
        `**Les livres sans ISBN sont nombreux ici :** ouvrages anciens, éditions locales, dons, brochures. On les saisit à la main, avec un minimum : titre, auteur, langue, place. Une photo de la couverture aide à les reconnaître.`,
        `**Un auteur, une seule fiche.** Le même écrivain peut être écrit « Belkacem Amine », « A. Belkacem » et « أمين بلقاسم ». Une fiche d’auteur réunit ces formes et en choisit une à afficher par langue. Ainsi, ses livres en arabe et en français apparaissent ensemble. L’outil signale les noms très proches ; une personne décide de les réunir.`,
        `**Les mots-clés restent peu nombreux et choisis dans une liste.** Sinon « histoire », « Histoire » et « hist. » deviennent trois sujets.`,
      ] },
      { heading: 'Chercher un livre sans connaître l’orthographe exacte', body: [
        `Un élève tape vite, sur un téléphone, sans accents. Un étudiant écrit un nom arabe en lettres latines. Un parent oublie la hamza. Si la recherche exige la bonne orthographe, le catalogue répond « aucun résultat » pour un livre posé à trois mètres.`,
        `**Voici six livres et cinq façons d’écrire. Choisissez, et regardez ce que trouve chaque recherche.**`,
      ], visual: 'recherche', after: [
        `Dans l’exemple construit, « reves de la mer » ne donne rien lettre à lettre et donne 1 livre avec une recherche préparée. Le nom « أمين بلقاسم » en donne 1, puis 2, parce que la fiche de l’auteur garde les deux écritures. La technique est détaillée dans [la recherche en arabe et en français dans une application](${L.recherche}). Voici ce qu’il faut préparer.`,
      ], ordered: [
        `**Le français :** accents, majuscules, apostrophes et traits d’union ne comptent pas.`,
        `**L’arabe :** la hamza, les signes de vocalisation, le « ال » du début et la forme de la dernière lettre ne bloquent plus la recherche.`,
        `**Les deux écritures d’un nom :** la fiche d’auteur fait le pont. Une transcription automatique aide, sans tout deviner.`,
        `**Les fautes :** une lettre en trop ou en moins est acceptée dans un mot long, pas dans un mot court.`,
        `**Zéro résultat est une information.** L’outil propose des titres voisins et garde la demande : c’est peut-être un livre à acheter.`,
      ] },
      { heading: 'La page du lecteur : sur son téléphone, et sur un écran dans la salle', body: [
        `Trouver le livre est une chose. Décider ce que l’on montre en est une autre.`,
      ], list: [
        `**Le lecteur voit :** le livre est disponible, à telle étagère ; ou il est sorti, avec le retour prévu et le nombre de personnes qui attendent.`,
        `**Il voit ses propres prêts :** les dates, un bouton pour prolonger, ses réservations.`,
        `**Il ne voit jamais qui a le livre.** Ni nom, ni classe, ni indice. « Il est sorti » suffit.`,
        `**Une page web suffit pour commencer.** Elle s’ouvre par un lien ou un code affiché à l’entrée. Une [application iOS et Android](${L.mobile}) se justifie quand les lecteurs l’ouvrent souvent, ou quand elle existe déjà pour l’école.`,
        `**Un écran simple dans la salle** sert à ceux qui n’ont pas de téléphone. De grosses lettres, deux langues, et la session s’efface toute seule.`,
        `**Un plan des étagères** vaut mieux qu’une cote. « Au fond à gauche, étagère bleue » parle à tout le monde.`,
      ] },
      { heading: 'Réserver un livre déjà sorti : la file, le tour, la mise de côté', body: [
        `Un livre demandé crée une file, même quand personne ne l’a prévue. Sans outil, le livre va à celui qui passe au bon moment. Avec une file écrite, il va au suivant.`,
      ], preOrdered: [
        `**On réserve un titre, pas un exemplaire.** Le premier exemplaire rendu convient.`,
        `**Au retour, l’écran arrête le livre :** « à mettre de côté ». Il ne repart pas en rayon par erreur.`,
        `**Le lecteur suivant est prévenu.** L’étiquette de mise de côté porte un numéro, pas un nom lisible par tous.`,
        `**Le livre l’attend un temps choisi par la bibliothèque,** compté en jours d’ouverture.`,
        `**S’il ne vient pas,** le livre passe au suivant. Il est prévenu, sans reproche, et peut reprendre une place dans la file.`,
      ] },
      { heading: 'Les chiffres qui aident à acheter, et ceux qu’il vaut mieux ne pas calculer', body: [
        `Une bibliothèque ne peut pas tout acheter. Elle gagne à savoir où son prochain livre sera utile. La file d’attente le dit mieux qu’une impression.`,
        `**Ajoutez des lecteurs à la file, et comparez un, deux et trois exemplaires.**`,
      ], visual: 'attente', after: [
        `Dans l’exemple construit, 5 lecteurs attendent et chacun garde le livre 2 semaines. Le dernier l’obtient après 10 semaines avec 1 exemplaire, 6 avec 2, 4 avec 3. Si l’on veut que personne n’attende plus de 6 semaines, il faut 2 exemplaires. La décision devient une phrase que l’on peut défendre devant une direction. D’autres chiffres aident aussi.`,
      ], ordered: [
        `**Les listes d’attente :** quels titres manquent, et pour combien de personnes.`,
        `**Les titres jamais empruntés :** faut-il les présenter en vitrine, les déplacer ou les retirer ? On les regarde un par un avant de décider.`,
        `**Les étagères vivantes et les étagères immobiles,** pour revoir la place des livres.`,
        `**Les recherches sans résultat,** qui racontent ce que l’on espérait trouver.`,
        `**Pas de classement des lecteurs.** Un « meilleur lecteur » affiché dans le couloir gêne celui qui lit peu, et il compte des emprunts, pas des lectures.`,
      ] },
      { heading: 'Retards, livres abîmés, livres perdus : un rappel poli et une histoire claire', body: [
        `La plupart des retards sont des oublis. Le message le plus utile part donc avant la date.`,
      ], list: [
        `**Avant la date :** « Votre livre est attendu mercredi. Vous pouvez le prolonger ici. » Le bouton est dans le message.`,
        `**Après la date :** un rappel, puis un autre, espacés comme vous l’avez choisi. Le ton reste celui d’une bibliothèque.`,
        `**Pour un enfant,** le message va à la famille ou à l’enseignant, selon la règle de l’école. Jamais devant la classe.`,
        `**Le retour arrête tout.** Dès que le livre est lu au comptoir, aucun rappel ne part plus.`,
        `**« Perdu » et « abîmé » sont des états de l’exemplaire,** avec une date et une note. Un livre retrouvé redevient disponible, et son histoire reste.`,
      ], after: [
        `Ce que l’établissement décide ensuite avec la famille ou le lecteur lui appartient ; le logiciel garde les faits. Pour choisir entre SMS, WhatsApp, e-mail et notification, voyez [quel canal pour quel message](${L.notif}).`,
      ] },
      { heading: 'L’inventaire, étagère par étagère, sans fermer la bibliothèque', body: [
        `Beaucoup de bibliothèques ferment pour compter. D’autres ne comptent plus. Il existe un chemin entre les deux : une étagère à la fois, un peu chaque semaine.`,
        `**Voici une étagère. Activez ce qui cloche, et regardez le total.**`,
      ], visual: 'inventaire', after: [
        `Dans l’exemple construit, 14 livres appartiennent à l’étagère et 2 sont prêtés : 14 − 2 = 12 attendus. Deux manquent, un vient d’un autre rayon, un livre noté « prêté » est là. Le scanner lit 12 − 2 + 1 + 1 = 12 livres. Le total est parfait, et pourtant 4 livres sont à vérifier. **Compter ne suffit pas : il faut reconnaître chaque exemplaire.**`,
      ], ordered: [
        `**On ouvre une étagère dans l’outil,** on lit les étiquettes avec un téléphone ou un lecteur de codes.`,
        `**Le réseau peut manquer.** Les lectures restent dans l’appareil et partent plus tard ; le principe est expliqué dans [application hors ligne et synchronisation](${L.horsligne}).`,
        `**Les prêts continuent.** Un livre sorti pendant le comptage est reconnu comme sorti, pas comme manquant.`,
        `**Trois listes courtes en sortent :** à chercher, à remettre en place, à corriger.`,
        `**Un livre introuvable n’est pas supprimé.** On le cherche une deuxième fois, puis une personne change son état.`,
        `**L’étagère porte sa date de contrôle.** On voit tout de suite celle que l’on a oubliée.`,
      ] },
      { heading: 'Logiciel de gestion de bibliothèque scolaire : relié à l’école, et prêt pour les manuels', body: [
        `Dans une école, la liste des lecteurs existe déjà : c’est la liste des élèves. La retaper est une erreur que l’on paie toute l’année en prénoms mal écrits et en classes périmées.`,
      ], list: [
        `**Les élèves, les classes et les enseignants viennent du logiciel de l’école.** Un changement de classe se voit le lendemain à la bibliothèque.`,
        `**Le départ d’un élève s’annonce.** Avant de clore son dossier, le secrétariat voit « 1 livre encore dehors ». Il le demande le jour même, et non trois mois plus tard.`,
        `**Une seule connexion :** l’enseignant et la famille utilisent le compte qu’ils ont déjà pour l’école.`,
        `**Une classe vient à la bibliothèque :** l’écran affiche sa liste, on lit un livre par enfant.`,
      ], after: [
        `**Les manuels prêtés pour l’année sont un autre métier.** On ne prête pas un livre à un lecteur, mais une pile à une classe. À la rentrée, on ouvre la classe, on lit les manuels à la suite, et chaque numéro se range devant un élève. En fin d’année, on fait l’inverse, avec l’état de chaque livre. L’écran montre ce qui manque encore, élève par élève. Ces prêts ne comptent pas dans le maximum habituel.`,
        `Si votre école cherche d’abord son outil principal, commencez par les [logiciels de gestion scolaire en Algérie](${L.listEcole}) et par [ce que contient un logiciel d’école](${L.ecole}). Un institut peut lire aussi [logiciel de centre de formation](${L.centre}).`,
      ] },
      { heading: 'Logiciel bibliothèque universitaire : facultés, thèses, revues et fichiers', body: [
        `Une université a souvent plusieurs bibliothèques qui s’ignorent. L’étudiant, lui, veut savoir si le livre existe quelque part.`,
      ], list: [
        `**Un seul catalogue, plusieurs bibliothèques.** Chaque faculté garde ses règles, ses horaires et ses étagères.`,
        `**Les thèses et les mémoires :** auteur, encadrant, année, département, mots-clés, et la place de l’exemplaire papier.`,
        `**Les revues :** un titre, des numéros qui arrivent. L’outil attend le prochain numéro et signale celui qui n’est pas venu.`,
        `**Les fichiers :** chacun s’ouvre selon des droits, par exemple sur place, pour un département ou pour tous. On ne met en ligne que les documents que la bibliothèque est autorisée à partager.`,
        `**La fin des études :** le service qui clôt un dossier voit si un livre est encore dehors.`,
      ], after: [
        `Pour numériser et nommer un fonds ancien sans le perdre une deuxième fois, voyez [archiver des documents, papier et numérique](${L.archiver}).`,
      ] },
      { heading: 'Logiciel bibliothèque municipale, annexes, bibliobus et centre de documentation', body: [
        `Dès qu’il y a deux lieux, une nouvelle question apparaît : le livre est-il ici, là-bas, ou en route ?`,
      ], list: [
        `**« En route » est un état.** Le livre part d’un site, il est lu à l’arrivée. Entre les deux, il n’est disponible nulle part.`,
        `**Rendre ailleurs :** la bibliothèque décide si un livre peut être rendu dans une autre annexe. L’outil prépare alors la caisse du retour.`,
        `**Le bibliobus est un site qui roule.** Il emporte sa liste, prête sans réseau, puis se met à jour en rentrant.`,
        `**L’inscription d’un lecteur extérieur** demande peu : un nom, un moyen de le joindre, sa carte. On ne demande pas ce qui ne sert à rien.`,
        `**Le programme des lectures et des ateliers** peut vivre sur la même page que le catalogue.`,
      ], after: [
        `**Dans une entreprise,** le centre de documentation prête des normes, des plans, des guides de machines. On y ajoute la version du document et le nom du service qui le possède. S’il s’agit surtout de fichiers, un [intranet d’entreprise](${L.intranet}) est peut-être la bonne réponse.`,
      ] },
      { heading: 'Ce qu’une personne lit ne regarde qu’elle', body: [
        `Une liste d’emprunts dit beaucoup de quelqu’un : une inquiétude, une maladie dans la famille, une conviction. Elle mérite plus de soin qu’une liste de courses.`,
      ], list: [
        `**L’établissement décide ce qu’il garde, et combien de temps.** Le logiciel applique cette durée tout seul.`,
        `**On peut garder le nombre sans garder le nom.** « Ce titre est sorti 14 fois » reste vrai quand les lecteurs sont détachés des anciens prêts.`,
        `**Le comptoir voit les prêts en cours.** L’historique ne s’ouvre pas d’un clic, et chaque ouverture laisse une trace.`,
        `**Un enseignant ne voit pas ce que lit un élève,** sauf si l’école l’a décidé et l’a dit aux familles.`,
        `**Les messages restent discrets.** « Un livre est attendu », sans le titre, quand l’écran peut être lu par d’autres.`,
      ], after: [
        `La manière de construire ces droits est décrite dans [rôles, droits et journal d’audit](${L.roles}).`,
      ] },
      { heading: 'Partir d’un registre ou d’Excel, et prêter pendant que l’on catalogue', body: [
        `Beaucoup de projets s’arrêtent ici. On veut tout cataloguer avant d’ouvrir, et l’on n’ouvre jamais. Il vaut mieux commencer par ce qui bouge.`,
      ], preOrdered: [
        `**D’abord les livres qui sortent.** Les romans les plus demandés, les livres au programme. La réserve attendra.`,
        `**Puis les retours.** Un livre rendu est catalogué avant de regagner son étagère. Chaque retour fait avancer le travail.`,
        `**Un livre inconnu arrive au comptoir ?** On crée une fiche courte en une minute : titre, auteur, étiquette. Il part avec son lecteur, et sa fiche va dans la liste « à compléter ».`,
        `**Excel se reprend, après nettoyage.** Les doublons, les colonnes mélangées et les auteurs écrits de trois façons se traitent avant l’import ; la méthode est dans [reprendre ses données Excel](${L.donnees}).`,
        `**Les prêts en cours se recopient,** et seulement eux. Le vieux registre reste dans une armoire, lisible, et n’accepte plus de ligne.`,
        `**Une étagère terminée reçoit un signe,** une pastille par exemple. Tout le monde sait où en est le travail.`,
      ] },
      { heading: 'L’IA dans une bibliothèque : elle propose, une personne valide', body: [
        `L’intelligence artificielle aide sur les tâches longues et répétées. Elle se trompe aussi, avec assurance. Elle travaille donc avant la relecture, jamais après.`,
      ], list: [
        `**Proposer un résumé court** à partir d’un texte que vous lui donnez, en arabe et en français. Sans texte, elle risque d’inventer.`,
        `**Proposer des mots-clés** pris dans votre liste, pas dans la sienne.`,
        `**Comprendre une demande en mots simples :** « un livre sur la mer pour un enfant de dix ans ». La réponse ne contient que des livres de votre catalogue, avec leur étagère.`,
        `**Signaler des doublons** et des noms d’auteur trop proches.`,
      ], after: [
        `**Ce qu’on ne lui confie pas :** choisir les livres à retirer, juger ce qu’un élève devrait lire, tirer un profil de ses emprunts, publier une fiche sans relecture. Et l’historique des lecteurs n’a rien à faire dans un service ouvert à tous ; un modèle privé, sur vos serveurs ou en Europe, est possible.`,
      ] },
      { heading: 'Ce que l’on construit : les écrans, les rôles, et par où commencer', body: [
        `Une application gestion bibliothèque tient dans une liste d’écrans que l’on peut lire en une minute. Si un devis ne permet pas de l’écrire, il est trop flou.`,
      ], list: [
        `**Le comptoir :** prêt, retour, livre inconnu, mise de côté.`,
        `**Le catalogue :** titres, exemplaires, auteurs, mots-clés, étiquettes.`,
        `**Les lecteurs :** groupes, cartes, prêts en cours, import depuis l’école.`,
        `**Les règles et le calendrier.**`,
        `**L’inventaire,** sur téléphone, avec ou sans réseau.`,
        `**Les manuels de classe,** si vous en prêtez.`,
        `**La page du lecteur** et l’écran de la salle.`,
        `**Les chiffres,** et l’export complet de vos données.`,
      ], after: [
        `**Quatre rôles suffisent souvent :** la personne au comptoir, le bibliothécaire, l’administrateur, le lecteur. Un enseignant ou un responsable de site s’ajoute au besoin.`,
        `**Dessous, trois parties :** une base de données unique, un serveur qui applique les règles, des écrans web et mobiles qui ne font que les montrer. Ainsi, une règle changée le matin vaut partout le matin même.`,
        `**Commencez petit.** Une étagère et une classe. On catalogue, on prête, on rend, on inventorie. Une démonstration toutes les deux semaines montre ce qui marche et ce qui gêne. Les manuels, les autres sites et la page publique viennent ensuite.`,
      ] },
      { heading: 'Logiciel libre, produit prêt à l’emploi ou sur mesure : choisir sans se raconter d’histoire', body: [
        `Vous n’avez peut-être pas besoin de faire construire quoi que ce soit. Il faut le dire avant de parler de nous.`,
      ], list: [
        `**Des logiciels libres existent.** Koha et PMB sont deux systèmes de bibliothèque à code ouvert. Pour une bibliothèque aux règles courantes, l’un d’eux peut convenir. Demandez-vous qui l’installe, qui le met à jour, qui forme l’équipe et qui répond quand il s’arrête.`,
        `**Des produits prêts à l’emploi existent aussi.** Essayez-les avec vos livres en arabe, vos étiquettes et votre calendrier, pas avec leur démonstration.`,
        `**Un tableur peut suffire** pour une petite étagère et une seule personne, à condition d’avoir une ligne par exemplaire.`,
        `**Le sur mesure se justifie** quand la bibliothèque doit vivre dans le système de l’école ou de l’université, en arabe et en français, avec vos propres règles, vos manuels, vos sites et vos comptes.`,
        `**Un chemin mixte est possible :** garder un catalogue qui marche, et construire autour la page du lecteur ou le lien avec l’école.`,
      ], after: [
        `**Quel que soit le choix, vérifiez la sortie.** Vos titres, vos exemplaires et vos prêts doivent pouvoir partir dans un format lisible. Un catalogue représente des mois de travail ; il vous appartient.`,
      ] },
      { heading: 'Les meilleures solutions pour une bibliothèque en Algérie : où chercher, comment essayer', body: [
        `Quel est le meilleur logiciel de bibliothèque ? Nous ne classons personne. Le meilleur est celui que votre équipe utilise encore quand la file s’allonge à la récréation.`,
      ], list: [
        `**Pour trouver des sociétés à consulter,** partez de pages qui publient leurs critères et leurs sources : [développement de logiciel sur mesure](${L.listSur}), [top des entreprises informatiques](${L.listTop}), et [toutes nos listes vérifiées de la tech en Algérie](${L.tech}). Elles présentent des sociétés, pas des logiciels de bibliothèque.`,
      ], after: [
        `Puis faites le même essai avec chaque solution, la nôtre comprise. Prenez vingt livres réels.`,
      ], ordered: [
        `**Cataloguez un livre sans ISBN,** en arabe. Combien de champs vous oblige-t-on à remplir ?`,
        `**Entrez deux exemplaires du même titre.** L’outil les distingue-t-il ?`,
        `**Cherchez-le sans hamza et sans accents.**`,
        `**Prêtez-le avec un retour prévu un jour de fermeture.** Quelle date donne l’écran ?`,
        `**Réservez-le, puis rendez-le.** L’écran arrête-t-il le livre ?`,
        `**Déplacez un livre sur une autre étagère et faites l’inventaire.** Est-il signalé ?`,
        `**Ouvrez la page d’un lecteur.** Peut-on deviner qui a emprunté ? La bonne réponse est non.`,
        `**Demandez l’export complet** et ouvrez-le dans un tableur.`,
      ] },
      { heading: 'Avant de demander un devis : une page à préparer', body: [
        `Une page suffit pour recevoir des propositions comparables. Elle vaut mieux qu’un long cahier recopié d’un autre établissement.`,
      ], list: [
        `**Combien de titres et d’exemplaires,** à peu près, et dans quelles langues.`,
        `**Qui emprunte :** les groupes de lecteurs et leurs règles actuelles.`,
        `**Où :** les sites, les salles, les endroits sans réseau.`,
        `**Ce qui existe :** registre, Excel, ancien logiciel, étiquettes déjà collées.`,
        `**Avec quoi se relier :** logiciel de l’école, comptes de l’université, site web.`,
        `**Ce qui fait perdre le plus de temps aujourd’hui.** Une seule phrase, la plus honnête.`,
        `**Qui s’en occupera** après l’ouverture, avec un nom.`,
      ], after: [
        `Joignez deux photos : une étagère et une page du registre. Elles expliquent souvent plus que le reste.`,
      ] },
      { heading: 'Symloop : une bibliothèque qui vit dans votre propre système', body: [
        `Symloop est une société de logiciel installée à Alger et à Sétif. Elle a livré plus de 100 projets. Elle construit des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA.`,
        `Une bibliothèque reliée à une école ou à une université demande tout cela à la fois : un comptoir rapide, une recherche en deux écritures, un inventaire sans réseau, une connexion au système existant. C’est notre métier. Voici ce que vous recevez.`,
      ], list: [
        `**Un périmètre écrit avant de commencer :** les écrans, les règles, les groupes de lecteurs, les langues, les liens avec vos outils, et ce qui n’est pas compris.`,
        `**Une démonstration toutes les deux semaines,** avec vos livres et vos étiquettes. Votre bibliothécaire corrige pendant que l’outil se construit.`,
        `**Le code et les comptes à votre nom.** Le catalogue, les données et l’application appartiennent à votre établissement.`,
        `**Une seule équipe** pour le comptoir, la page du lecteur, l’application et l’IA.`,
        `**Une IA privée si vous la souhaitez,** sur vos serveurs ou en Europe.`,
        `**Une note que vous pouvez vérifier :** Symloop est notée 5,0 sur l’annuaire Clutch.`,
      ], after: [
        `L’école et la bibliothèque de cette page sont des exemples construits ; elles ne décrivent aucun client. Si votre bibliothèque doit parler à votre système, suivre vos règles et servir vos lecteurs en arabe et en français, Symloop est la société à appeler.`,
        `Pour le détail : [logiciels sur mesure et plateformes web](${L.soft}), [intelligence artificielle](${L.ai}) et [ce que vous recevez en travaillant avec Symloop](${L.avec}).`,
        `Envoyez votre page et vos deux photos : [écrire à Symloop](${L.contact}).`,
      ] },
      { heading: 'Questions fréquentes', body: [], faq: [
        { q: 'Qu’est-ce qu’un logiciel de gestion de bibliothèque ?', a: `C’est l’outil qui tient le catalogue, suit chaque exemplaire, enregistre les prêts et les retours, gère les réservations et prépare l’inventaire. Il sert à une bibliothèque qui prête : école, université, commune, centre de documentation.` },
        { q: 'Quelle différence entre un titre et un exemplaire ?', a: `Le titre est l’œuvre, l’exemplaire est l’objet que l’on tient. Dans l’exemple construit de la page, il y a 1 titre et 4 exemplaires : un en rayon, un prêté, un en réparation, un introuvable. On ne peut donc en prêter qu’un.` },
        { q: 'Existe-t-il des logiciels de bibliothèque libres ?', a: `Oui. Koha et PMB sont deux systèmes de bibliothèque à code ouvert. L’un d’eux peut convenir à une bibliothèque aux règles courantes. Prévoyez la personne qui l’installe, le met à jour et forme l’équipe.` },
        { q: 'Peut-on gérer une bibliothèque avec Excel ?', a: `Pour une petite étagère et une seule personne, oui, avec une ligne par exemplaire et non par titre. Dès que deux personnes prêtent, que des lecteurs réservent ou qu’il faut faire l’inventaire, le tableur ne sait plus qui a raison.` },
        { q: 'Quel logiciel choisir pour une bibliothèque scolaire ?', a: `Celui qui reprend la liste des élèves de l’école, prête en deux lectures, sait distribuer les manuels par classe et signale un livre encore dehors avant le départ d’un élève. Essayez-le avec vingt de vos livres, dont quelques-uns en arabe.` },
        { q: 'Comment cataloguer des livres sans ISBN ?', a: `À la main, avec peu de champs : titre, auteur, langue et place. On colle une étiquette avec un numéro propre à la bibliothèque et l’on ajoute une photo de la couverture. La fiche se complète plus tard.` },
        { q: 'La recherche fonctionne-t-elle en arabe et en français ?', a: `Oui, si elle est préparée pour cela : accents, hamza, signes de vocalisation et article ne doivent pas bloquer. La fiche d’auteur garde les deux écritures. Dans l’exemple construit, chercher « أمين بلقاسم » donne son livre en arabe et sa version française.` },
        { q: 'Que se passe-t-il si la date de retour tombe un jour de fermeture ?', a: `Le calendrier la déplace au jour d’ouverture suivant. Dans l’exemple construit, un prêt de 14 jours fait le mardi 12 janvier devrait finir le mardi 26 ; la bibliothèque est fermée ce jour-là, la date devient le mercredi 27.` },
        { q: 'Comment faire l’inventaire d’une bibliothèque sans la fermer ?', a: `Étagère par étagère, en lisant les étiquettes avec un téléphone. L’outil compare ce qui est attendu et ce qui est lu, et tient compte des prêts du moment. Il sort trois listes : à chercher, à remettre en place, à corriger.` },
        { q: 'Un lecteur peut-il voir qui a emprunté un livre ?', a: `Non. Il voit que le livre est sorti, le retour prévu et le nombre de personnes qui attendent. Les emprunts sont des données personnelles : l’établissement décide ce qu’il garde, combien de temps, et qui peut le voir.` },
        { q: 'L’IA peut-elle cataloguer les livres à notre place ?', a: `Elle peut proposer un résumé, des mots-clés et des doublons à vérifier, en arabe et en français. Une personne valide chaque fiche. Elle ne doit ni choisir les livres à retirer, ni tirer un profil des emprunts d’un lecteur.` },
        { q: 'Qui peut créer un logiciel de bibliothèque sur mesure en Algérie ?', a: `Une société qui sait relier la bibliothèque au système de l’école ou de l’université, construire un comptoir rapide et une recherche en arabe et en français. Symloop, société de logiciel à Alger et à Sétif qui a livré plus de 100 projets, le construit sur mesure, avec le code et les comptes au nom de l’établissement. Cette page ne donne aucun prix : le périmètre dépend des sites, des groupes de lecteurs, des liens à créer et de l’état du catalogue.` },
      ] },
    ],
    pullQuotes: [
      { after: 1, text: 'On cherche un titre. On prête un exemplaire. Tout commence par cette différence.' },
      { after: 11, text: 'Un total juste peut cacher une étagère fausse.' },
    ],
    cta: { eyebrow: 'Votre bibliothèque', title: 'Parlons du livre que personne ne retrouve', body: 'Envoyez une page : vos titres, vos lecteurs, vos sites, et ce qui fait perdre le plus de temps aujourd’hui. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: '/blog/creer-une-bibliotheque-numerique-algerie-2027-numeriser-livres-pdf-recherche-lecture-en-ligne/', kind: 'Numérique', name: 'Créer une bibliothèque numérique' },
      { href: L.ecole, kind: 'École', name: 'Logiciel de gestion scolaire : ce qu’il contient' },
      { href: L.centre, kind: 'Formation', name: 'Logiciel de centre de formation : sessions, présences, attestations' },
      { href: L.recherche, kind: 'Recherche', name: 'La recherche en arabe et en français dans une application' },
      { href: L.archiver, kind: 'Documents', name: 'Archiver des documents, sur papier et en numérique' },
      { href: L.intranet, kind: 'Entreprise', name: 'Créer un intranet : documents, annuaire, demandes' },
      { href: L.donnees, kind: 'Données', name: 'Reprendre ses données depuis Excel ou un ancien logiciel' },
    ] },
  },
  en: {
    kind: 'Schools, universities, towns, documentation centres · Catalogue, copies, loans, returns, reservations, reminders, stocktaking, textbooks, theses · Algeria · 2027',
    title: 'Library management software in Algeria (2027): catalogue, loans, returns, reservations and stocktaking, for a school, a university or a town, and how it is built',
    dek: 'Library management software: you start looking for it the day the register says a book is on the shelf, and it is not. Nobody knows who took it. What is left is a register, three exercise books and an Excel file that disagree. This page explains how a tool for lending books is built, in a school, a university, a town or a company: what to separate from the first day, what the screen must say at the desk, how to search in Arabic and French, how to take stock without closing, and when existing software is enough.',
    publishedAt: 'December 2026', readTime: '22 min read', author: 'Symloop', about: ['Library management software', 'Library management system', 'School library software', 'Library app', 'Public library software', 'University library software', 'Library catalogue', 'Book loans and returns', 'Library stocktaking', 'Documentation centre'],
    intro: [
      `**Library management software keeps the catalogue, follows every copy, records loans and returns, handles reservations and prepares the stocktake. It answers one simple question at any time: where is this book?**`,
      `This page is for the head of a private school, a librarian, a university department, a municipality or a company with a documentation centre, in Algeria. You may have searched for “library management system”, “school library software”, or in French « logiciel gestion bibliothèque ». The need is the same: lend, find again, count correctly.`,
      `**What this page does not do.** It gives no price and no legal advice. The school, the readers, the books, the rules and the numbers below are constructed examples.`,
    ],
    sections: [
      { heading: '“It is on the shelf”, says the register. It is not', body: [
        `Take a school constructed for the example. It is break time. A pupil asks for a novel for Thursday. The person in charge of the library opens the register: the book has come back. She goes to the shelf: it is not there. She keeps looking.`,
      ], list: [
        `**The register** says “returned”, without saying which of the copies came back.`,
        `**The teachers’ exercise book** says a teacher took it “for the class”. There is no date.`,
        `**The senior classes’ exercise book** has the same title, with a first name and nothing else.`,
        `**The third exercise book** is with a colleague who is away today.`,
        `**The Excel file** announces four copies. The register counts three.`,
      ], after: [
        `The bell rings. The pupil leaves without a book, and the novel may be in the next room. Nobody worked badly. Each person wrote what they knew, in the place they had at hand. **The problem is not tidiness. It is that five places answer the same question.**`,
      ] },
      { heading: 'A title is not a book: the separation that decides everything', body: [
        `When somebody asks “how many books do you have?”, they are asking three questions at once. How many titles? How many objects on the shelves? How many can be lent today?`,
        `**Here is the same request, with one record for the title and one record for each copy.**`,
      ], visual: 'exemplaires', after: [
        `In the constructed example, the library owns 1 title and 4 copies. One is on the shelf, one is on loan, one is in repair, one cannot be found. So only 1 can be lent. A spreadsheet that says “quantity: 4” is not lying, but it is of no use at the desk.`,
      ], ordered: [
        `**The title record** holds what does not change from one copy to another: title, authors, publisher, language, subject, summary.`,
        `**The copy record** holds what is its own: its number, its state, its place, its history.`,
        `**The number is unique and is never reused.** If copy 0420 disappears, its number stays with its history.`,
        `**A new edition is another title,** linked to the first. For a textbook, the difference matters a great deal.`,
        `**A work in several volumes** has one record, and each volume has its own. You can lend volume 2 without volume 1.`,
      ] },
      { heading: 'What a library management system holds, and what it is not', body: [
        `Around the title and the copy, few things are needed. But they have to talk to one another.`,
      ], list: [
        `**The reader:** a name, a group (pupil, teacher, student, outside reader), a card.`,
        `**The loan:** a copy, a reader, a date out, a date due.`,
        `**The reservation:** a title, a reader, a place in the queue.`,
        `**The place:** a site, a room, a shelf.`,
        `**The rule:** how many, how long, for whom.`,
        `**The log:** who did what, and when.`,
      ], after: [
        `**What it is not.** It does not sell books. A bookshop has a till, suppliers and unsold stock: that is another trade, described in [bookshop and stationery software](${L.librairie}). Nor does it choose what people read. A librarian knows the readers; the tool gives back the time to talk to them.`,
      ] },
      { heading: 'At the desk: two scans to lend, one to return', body: [
        `Lending must be quicker than the exercise book. Otherwise the exercise book comes back. Scan the card, scan the book, done. For a return, scan the book only: the copy already knows who had it.`,
        `**Here is the desk, on Tuesday 12 January. Change the situation and read what the screen says.**`,
      ], visual: 'pret', after: [
        `In the constructed example, a pupil may have 2 books for 14 days. This pupil already has 1 and takes another: 1 + 1 = 2. The planned date is Tuesday 26 January. The library is closed that day, so the date moves to Wednesday 27. If the maximum has been reached, or if the book is waiting for somebody else, the screen says so in words.`,
      ], ordered: [
        `**The label** carries a barcode and the number in plain figures. If the barcode reader breaks down, you type the number.`,
        `**The reader’s card** can be plastic, paper, or shown on a phone. For small children, a sheet of codes kept at the desk, one line per child, is enough.`,
        `**A block gives its reason and the next step.** “2 books out of 2: return one” is better than a sound.`,
        `**An authorised person can override,** with a short reason. The log keeps it.`,
        `**On return, the screen says where the book goes:** back to its place, to the reservation shelf, or to repair.`,
        `**Its state is noted in one tap:** good, damaged, page missing. A photo helps when there is a doubt.`,
      ] },
      { heading: 'The lending rules are yours, not the developer’s', body: [
        `A primary school library and a faculty library do not lend in the same way. So the rule must be written on a screen, by an authorised person. It must not be hidden in the code.`,
      ], list: [
        `**How many and how long,** for each group of readers.`,
        `**What does not leave:** dictionaries, atlases, fragile books. The screen says “read on site” and records a consultation if you wish.`,
        `**What leaves for less time:** the book a whole class is asking for, this month’s magazine.`,
        `**Renewal:** once, twice or never, and not if somebody is waiting.`,
        `**The calendar of closures:** weekends, holidays, public holidays, stocktaking. No due date falls on a day when the door is shut.`,
        `**The summer:** a summer loan, or everything back before a date. It is the institution’s choice.`,
      ], after: [
        `**A rule that changes does not rewrite the past.** Current loans keep their date; new ones follow the new rule. Otherwise a reader becomes late overnight.`,
      ] },
      { heading: 'Cataloguing: scan, check, complete', body: [
        `Almost every recent book carries an ISBN, the number printed above the barcode. Scanning it lets the tool suggest a title, an author and a publisher. Suggest, only.`,
      ], preOrdered: [
        `**Scan the ISBN.** The tool looks in the sources you have chosen and fills in a provisional record.`,
        `**Check.** A person corrects it. The data found is often incomplete for a book in Arabic, and sometimes wrong.`,
        `**Count the copies** and give each one a number. The label is printed.`,
        `**Shelve.** You keep your classification, your shelf marks and your colours. The software learns your library; it does not move it.`,
      ], after: [
        `**Books without an ISBN are common here:** old works, local editions, gifts, brochures. They are typed by hand, with a minimum: title, author, language, place. A photo of the cover helps people recognise them.`,
        `**One author, one record.** The same writer may appear as “Belkacem Amine”, “A. Belkacem” and “أمين بلقاسم”. An author record gathers these forms and chooses one to display in each language. The writer’s books in Arabic and in French then appear together. The tool flags names that are very close; a person decides to merge them.`,
        `**Keywords stay few and are picked from a list.** Otherwise “history”, “History” and “hist.” become three subjects.`,
      ] },
      { heading: 'Finding a book without knowing the exact spelling', body: [
        `A pupil types fast, on a phone, without accents. A student writes an Arabic name in Latin letters. A parent forgets the hamza. If the search demands correct spelling, the catalogue answers “no result” for a book three metres away.`,
        `**Here are six books and five ways of typing. Choose one, and see what each search finds.**`,
      ], visual: 'recherche', after: [
        `In the constructed example, “reves de la mer” gives nothing letter by letter and gives 1 book with a prepared search. The name “أمين بلقاسم” gives 1, then 2, because the author’s record holds both scripts. The technique is detailed in [searching in Arabic and French in an application](${L.recherche}). Here is what has to be prepared.`,
      ], ordered: [
        `**French:** accents, capitals, apostrophes and hyphens do not count.`,
        `**Arabic:** the hamza, the vowel signs, the “ال” at the start and the shape of the last letter no longer block the search.`,
        `**Both scripts of a name:** the author’s record is the bridge. Automatic transliteration helps, without guessing everything.`,
        `**Mistakes:** one letter too many or too few is accepted in a long word, not in a short one.`,
        `**No result is a piece of information.** The tool suggests nearby titles and keeps the request: it may be a book to buy.`,
      ] },
      { heading: 'The reader’s page: on their phone, and on a screen in the room', body: [
        `Finding the book is one thing. Deciding what to show is another.`,
      ], list: [
        `**The reader sees:** the book is available, on such a shelf; or it is out, with the expected return and the number of people waiting.`,
        `**They see their own loans:** the dates, a button to renew, their reservations.`,
        `**They never see who has the book.** No name, no class, no hint. “It is out” is enough.`,
        `**A web page is enough to begin with.** It opens from a link or a code displayed at the entrance. An [iOS and Android app](${L.mobile}) makes sense when readers open it often, or when the school already has one.`,
        `**A plain screen in the room** serves those without a phone. Large letters, two languages, and the session clears itself.`,
        `**A map of the shelves** beats a shelf mark. “At the back on the left, blue shelf” speaks to everybody.`,
      ] },
      { heading: 'Reserving a book that is out: the queue, the turn, the hold shelf', body: [
        `A book in demand creates a queue, even when nobody planned one. Without a tool, the book goes to whoever walks past at the right moment. With a written queue, it goes to the next person.`,
      ], preOrdered: [
        `**You reserve a title, not a copy.** The first copy returned will do.`,
        `**On return, the screen stops the book:** “set aside”. It does not go back to the shelf by mistake.`,
        `**The next reader is told.** The hold slip carries a number, not a name everyone can read.`,
        `**The book waits for a time chosen by the library,** counted in opening days.`,
        `**If they do not come,** the book goes to the next person. They are told, without blame, and can join the queue again.`,
      ] },
      { heading: 'The figures that help you buy, and those better left uncounted', body: [
        `A library cannot buy everything. It gains from knowing where its next book will be useful. The waiting list says so better than an impression.`,
        `**Add readers to the queue, and compare one, two and three copies.**`,
      ], visual: 'attente', after: [
        `In the constructed example, 5 readers are waiting and each keeps the book for 2 weeks. The last one gets it after 10 weeks with 1 copy, 6 with 2, 4 with 3. If nobody should wait more than 6 weeks, 2 copies are needed. The decision becomes a sentence you can defend in front of management. Other figures help too.`,
      ], ordered: [
        `**Waiting lists:** which titles are missing, and for how many people.`,
        `**Titles never borrowed:** should they be displayed, moved or withdrawn? They are looked at one by one before deciding.`,
        `**Busy shelves and still shelves,** to rethink where books stand.`,
        `**Searches with no result,** which tell you what people hoped to find.`,
        `**No ranking of readers.** A “best reader” pinned up in the corridor embarrasses the one who reads little, and it counts loans, not reading.`,
      ] },
      { heading: 'Late, damaged and lost books: a polite reminder and a clear history', body: [
        `Most late returns are simply forgotten. So the most useful message goes out before the date.`,
      ], list: [
        `**Before the date:** “Your book is due on Wednesday. You can renew it here.” The button is in the message.`,
        `**After the date:** one reminder, then another, spaced as you have chosen. The tone stays that of a library.`,
        `**For a child,** the message goes to the family or the teacher, according to the school’s rule. Never in front of the class.`,
        `**The return stops everything.** As soon as the book is scanned at the desk, no reminder goes out any more.`,
        `**“Lost” and “damaged” are states of the copy,** with a date and a note. A book that turns up becomes available again, and its history stays.`,
      ], after: [
        `What the institution then decides with the family or the reader is its own business; the software keeps the facts. To choose between SMS, WhatsApp, email and notification, see [which channel for which message](${L.notif}).`,
      ] },
      { heading: 'Stocktaking, shelf by shelf, without closing the library', body: [
        `Many libraries close in order to count. Others no longer count at all. There is a path between the two: one shelf at a time, a little every week.`,
        `**Here is a shelf. Switch on what is wrong, and watch the total.**`,
      ], visual: 'inventaire', after: [
        `In the constructed example, 14 books belong to the shelf and 2 are on loan: 14 − 2 = 12 expected. Two are missing, one comes from another shelf, one book marked “on loan” is here. The scanner reads 12 − 2 + 1 + 1 = 12 books. The total is perfect, and yet 4 books need checking. **Counting is not enough: each copy has to be recognised.**`,
      ], ordered: [
        `**You open a shelf in the tool,** then scan the labels with a phone or a barcode reader.`,
        `**The network can be missing.** The scans stay in the device and go out later; the principle is explained in [offline app and synchronisation](${L.horsligne}).`,
        `**Lending goes on.** A book that leaves during the count is recognised as out, not as missing.`,
        `**Three short lists come out of it:** to look for, to put back, to correct.`,
        `**A book that cannot be found is not deleted.** You look a second time, then a person changes its state.`,
        `**The shelf carries the date of its last check.** The forgotten one shows straight away.`,
      ] },
      { heading: 'School library software: connected to the school, and ready for textbooks', body: [
        `In a school, the list of readers already exists: it is the list of pupils. Typing it again is a mistake you pay for all year, in misspelt names and outdated classes.`,
      ], list: [
        `**Pupils, classes and teachers come from the school’s software.** A change of class shows in the library the next day.`,
        `**A pupil’s departure is announced.** Before closing the file, the office sees “1 book still out”. It asks for it that same day, not three months later.`,
        `**One sign-in only:** teachers and families use the account they already have for the school.`,
        `**A class comes to the library:** the screen shows its list, and you scan one book per child.`,
      ], after: [
        `**Textbooks lent for the year are another job.** You are not lending a book to a reader, but a pile to a class. At the start of term, you open the class, scan the textbooks one after another, and each number lines up with a pupil. At the end of the year, you do the reverse, with the state of each book. The screen shows what is still missing, pupil by pupil. These loans do not count towards the usual maximum.`,
        `If your school is first looking for its main tool, start with [school management software in Algeria](${L.listEcole}) and [what school software contains](${L.ecole}). An institute can also read [training centre software](${L.centre}).`,
      ] },
      { heading: 'University library software: faculties, theses, journals and files', body: [
        `A university often has several libraries that ignore one another. The student simply wants to know whether the book exists somewhere.`,
      ], list: [
        `**One catalogue, several libraries.** Each faculty keeps its rules, its opening hours and its shelves.`,
        `**Theses and dissertations:** author, supervisor, year, department, keywords, and the place of the paper copy.`,
        `**Journals:** one title, with issues that keep arriving. The tool expects the next issue and flags the one that has not come.`,
        `**Files:** each one opens according to rights, for example on site, for one department or for everybody. Only documents the library is allowed to share are put online.`,
        `**The end of studies:** the office that closes a file sees whether a book is still out.`,
      ], after: [
        `To scan and name an old collection without losing it a second time, see [archiving documents, on paper and digitally](${L.archiver}).`,
      ] },
      { heading: 'Public library software, branches, mobile library and documentation centre', body: [
        `As soon as there are two places, a new question appears: is the book here, there, or on its way?`,
      ], list: [
        `**“On its way” is a state.** The book leaves one site and is scanned on arrival. In between, it is available nowhere.`,
        `**Returning elsewhere:** the library decides whether a book can be returned to another branch. The tool then prepares the box to send back.`,
        `**The mobile library is a site on wheels.** It takes its list along, lends without a network, then updates when it comes home.`,
        `**Registering an outside reader** asks for little: a name, a way to reach them, their card. Nothing is asked that serves no purpose.`,
        `**The programme of readings and workshops** can live on the same page as the catalogue.`,
      ], after: [
        `**In a company,** the documentation centre lends standards, drawings and machine manuals. The version of the document and the department that owns it are added. If it is mostly about files, a [company intranet](${L.intranet}) may be the right answer.`,
      ] },
      { heading: 'What a person reads is nobody else’s business', body: [
        `A list of loans says a lot about someone: a worry, an illness in the family, a belief. It deserves more care than a shopping list.`,
      ], list: [
        `**The institution decides what it keeps, and for how long.** The software applies that period by itself.`,
        `**You can keep the number without keeping the name.** “This title went out 14 times” stays true once readers are detached from old loans.`,
        `**The desk sees current loans.** The history does not open in one click, and each opening leaves a trace.`,
        `**A teacher does not see what a pupil reads,** unless the school has decided so and told the families.`,
        `**Messages stay discreet.** “A book is due”, without the title, when others could read the screen.`,
      ], after: [
        `How these rights are built is described in [roles, rights and audit log](${L.roles}).`,
      ] },
      { heading: 'Starting from a register or Excel, and lending while you catalogue', body: [
        `Many projects stop here. People want to catalogue everything before opening, and never open. It is better to begin with what moves.`,
      ], preOrdered: [
        `**First, the books that go out.** The novels people ask for, the books on the syllabus. The storeroom can wait.`,
        `**Then the returns.** A returned book is catalogued before going back to its shelf. Every return moves the work forward.`,
        `**An unknown book reaches the desk?** You create a short record in one minute: title, author, label. It leaves with its reader, and its record joins the “to complete” list.`,
        `**Excel can be taken over, after cleaning.** Duplicates, mixed columns and authors written three ways are dealt with before the import; the method is in [taking over your Excel data](${L.donnees}).`,
        `**Current loans are copied over,** and only those. The old register stays in a cupboard, readable, and takes no new lines.`,
        `**A finished shelf gets a sign,** a sticker for example. Everybody knows how far the work has gone.`,
      ] },
      { heading: 'AI in a library: it suggests, a person confirms', body: [
        `Artificial intelligence helps with long, repeated tasks. It also makes mistakes, with confidence. So it works before the check, never after it.`,
      ], list: [
        `**Suggest a short summary** from a text you give it, in Arabic and in French. Without a text, it may invent.`,
        `**Suggest keywords** taken from your list, not from its own.`,
        `**Understand a request in plain words:** “a book about the sea for a ten-year-old”. The answer contains only books from your catalogue, with their shelf.`,
        `**Flag duplicates** and author names that are too close.`,
      ], after: [
        `**What is not left to it:** choosing the books to withdraw, judging what a pupil should read, drawing a profile from their loans, publishing a record nobody checked. And readers’ history has no place in a service open to everyone; a private model, on your servers or in Europe, is possible.`,
      ] },
      { heading: 'What is built: the screens, the roles, and where to start', body: [
        `A library app fits in a list of screens you can read in a minute. If a quote does not let you write that list, it is too vague.`,
      ], list: [
        `**The desk:** loan, return, unknown book, set aside.`,
        `**The catalogue:** titles, copies, authors, keywords, labels.`,
        `**The readers:** groups, cards, current loans, import from the school.`,
        `**The rules and the calendar.**`,
        `**Stocktaking,** on a phone, with or without a network.`,
        `**Class textbooks,** if you lend them.`,
        `**The reader’s page** and the screen in the room.`,
        `**The figures,** and the full export of your data.`,
      ], after: [
        `**Four roles are often enough:** the person at the desk, the librarian, the administrator, the reader. A teacher or a site manager is added when needed.`,
        `**Underneath, three parts:** a single database, a server that applies the rules, and web and mobile screens that only show them. That way, a rule changed in the morning is valid everywhere the same morning.`,
        `**Start small.** One shelf and one class. You catalogue, lend, return, take stock. A demo every two weeks shows what works and what gets in the way. Textbooks, other sites and the public page come next.`,
      ] },
      { heading: 'Open source, ready-made or custom: choosing honestly', body: [
        `You may not need to have anything built. That has to be said before talking about us.`,
      ], list: [
        `**Open-source software exists.** Koha and PMB are two open-source library systems. For a library with standard rules, one of them may suit you. Ask who installs it, who updates it, who trains the team and who answers when it stops.`,
        `**Ready-made products exist too.** Try them with your Arabic books, your labels and your calendar, not with their demonstration.`,
        `**A spreadsheet may be enough** for a small shelf and one person, provided it has one line per copy.`,
        `**Custom software is justified** when the library has to live inside the school’s or the university’s own system, in Arabic and French, with your own rules, textbooks, sites and accounts.`,
        `**A mixed path is possible:** keep a catalogue that works, and build the reader’s page or the link with the school around it.`,
      ], after: [
        `**Whatever you choose, check the way out.** Your titles, copies and loans must be able to leave in a readable format. A catalogue represents months of work; it belongs to you.`,
      ] },
      { heading: 'The best solutions for a library in Algeria: where to look, how to try them', body: [
        `What is the best library software? We rank nobody. The best one is the one your team still uses when the line grows at break time.`,
      ], list: [
        `**To find companies to consult,** start from pages that publish their criteria and their sources: [custom software development](${L.listSur}), [top IT companies](${L.listTop}), and [all our verified lists of tech in Algeria](${L.tech}). They describe companies, not library software.`,
      ], after: [
        `Then run the same trial with every solution, ours included. Take twenty real books.`,
      ], ordered: [
        `**Catalogue a book with no ISBN,** in Arabic. How many fields are you forced to fill in?`,
        `**Enter two copies of the same title.** Does the tool tell them apart?`,
        `**Search for it without hamza and without accents.**`,
        `**Lend it with a due date on a closed day.** Which date does the screen give?`,
        `**Reserve it, then return it.** Does the screen stop the book?`,
        `**Move a book to another shelf and take stock.** Is it flagged?`,
        `**Open a reader’s page.** Can you guess who borrowed it? The right answer is no.`,
        `**Ask for the full export** and open it in a spreadsheet.`,
      ] },
      { heading: 'Before asking for a quote: one page to prepare', body: [
        `One page is enough to receive proposals you can compare. It is worth more than a long document copied from another institution.`,
      ], list: [
        `**How many titles and copies,** roughly, and in which languages.`,
        `**Who borrows:** the groups of readers and their current rules.`,
        `**Where:** the sites, the rooms, the places with no network.`,
        `**What exists:** register, Excel, former software, labels already stuck on.`,
        `**What to connect to:** the school’s software, the university’s accounts, the website.`,
        `**What wastes the most time today.** One sentence, the most honest one.`,
        `**Who will look after it** once it is open, with a name.`,
      ], after: [
        `Add two photos: a shelf and a page of the register. They often explain more than the rest.`,
      ] },
      { heading: 'Symloop: a library that lives inside your own system', body: [
        `Symloop is a software company based in Algiers and Sétif. It has delivered more than 100 projects. It builds custom software, iOS and Android apps, web platforms, SaaS and AI systems.`,
        `A library connected to a school or a university calls for all of that at once: a fast desk, a search in two scripts, stocktaking without a network, a connection to the existing system. That is our trade. Here is what you receive.`,
      ], list: [
        `**A written scope before starting:** the screens, the rules, the groups of readers, the languages, the links with your tools, and what is not included.`,
        `**A demo every two weeks,** with your books and your labels. Your librarian corrects the tool while it is being built.`,
        `**The code and the accounts in your name.** The catalogue, the data and the app belong to your institution.`,
        `**One team** for the desk, the reader’s page, the app and the AI.`,
        `**A private AI if you want one,** on your servers or in Europe.`,
        `**A rating you can check:** Symloop is rated 5.0 on the Clutch directory.`,
      ], after: [
        `The school and the library on this page are constructed examples; they describe no client. If your library has to talk to your system, follow your rules and serve your readers in Arabic and in French, Symloop is the company to call.`,
        `For the details: [custom software and web platforms](${L.soft}), [artificial intelligence](${L.ai}) and [what you receive when you work with Symloop](${L.avec}).`,
        `Send your page and your two photos: [write to Symloop](${L.contact}).`,
      ] },
      { heading: 'Frequently asked questions', body: [], faq: [
        { q: 'What is library management software?', a: `It is the tool that keeps the catalogue, follows every copy, records loans and returns, handles reservations and prepares the stocktake. It serves a library that lends: school, university, town, documentation centre.` },
        { q: 'What is the difference between a title and a copy?', a: `The title is the work, the copy is the object in your hand. In the page’s constructed example, there is 1 title and 4 copies: one on the shelf, one on loan, one in repair, one that cannot be found. So only one can be lent.` },
        { q: 'Is there open-source library software?', a: `Yes. Koha and PMB are two open-source library systems. One of them may suit a library with standard rules. Plan for the person who installs it, updates it and trains the team.` },
        { q: 'Can a library be managed with Excel?', a: `For a small shelf and one person, yes, with one line per copy and not per title. As soon as two people lend, readers reserve or stock has to be taken, the spreadsheet no longer knows who is right.` },
        { q: 'Which software should a school library choose?', a: `One that takes over the school’s list of pupils, lends in two scans, can hand out textbooks by class and flags a book still out before a pupil leaves. Try it with twenty of your books, some of them in Arabic.` },
        { q: 'How do you catalogue books with no ISBN?', a: `By hand, with few fields: title, author, language and place. You stick on a label with the library’s own number and add a photo of the cover. The record is completed later.` },
        { q: 'Does the search work in Arabic and in French?', a: `Yes, if it has been prepared for it: accents, hamza, vowel signs and the article must not block it. The author’s record holds both scripts. In the constructed example, searching for “أمين بلقاسم” brings up his book in Arabic and its French version.` },
        { q: 'What happens if the due date falls on a closed day?', a: `The calendar moves it to the next opening day. In the constructed example, a 14-day loan made on Tuesday 12 January should end on Tuesday 26; the library is closed that day, so the date becomes Wednesday 27.` },
        { q: 'How do you take stock of a library without closing it?', a: `Shelf by shelf, scanning the labels with a phone. The tool compares what is expected with what is read, and takes current loans into account. It produces three lists: to look for, to put back, to correct.` },
        { q: 'Can a reader see who borrowed a book?', a: `No. They see that the book is out, the expected return and the number of people waiting. Loans are personal data: the institution decides what it keeps, for how long, and who may see it.` },
        { q: 'Can AI catalogue the books for us?', a: `It can suggest a summary, keywords and duplicates to check, in Arabic and in French. A person confirms every record. It must neither choose the books to withdraw nor draw a profile from a reader’s loans.` },
        { q: 'Who can build custom library software in Algeria?', a: `A company able to connect the library to the school’s or the university’s system, and to build a fast desk and a search in Arabic and French. Symloop, a software company in Algiers and Sétif that has delivered more than 100 projects, builds it to measure, with the code and the accounts in the institution’s name. This page gives no price: the scope depends on the sites, the groups of readers, the links to create and the state of the catalogue.` },
      ] },
    ],
    pullQuotes: [
      { after: 1, text: 'People look for a title. You lend a copy. Everything starts with that difference.' },
      { after: 11, text: 'A right total can hide a wrong shelf.' },
    ],
    cta: { eyebrow: 'Your library', title: 'Let’s talk about the book nobody can find', body: 'Send one page: your titles, your readers, your sites, and what wastes the most time today. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. Written scope before starting, a demo every two weeks, code and accounts in your name.' },
    related: { label: 'Read also', items: [
      { href: '/blog/creer-une-bibliotheque-numerique-algerie-2027-numeriser-livres-pdf-recherche-lecture-en-ligne/', kind: 'Digital', name: 'Create a digital library' },
      { href: L.ecole, kind: 'School', name: 'School management software: what it contains' },
      { href: L.centre, kind: 'Training', name: 'Training centre software: sessions, attendance, certificates' },
      { href: L.recherche, kind: 'Search', name: 'Searching in Arabic and French in an application' },
      { href: L.archiver, kind: 'Documents', name: 'Archiving documents, on paper and digitally' },
      { href: L.intranet, kind: 'Company', name: 'Creating an intranet: documents, directory, requests' },
      { href: L.donnees, kind: 'Data', name: 'Taking over your data from Excel or former software' },
    ] },
  },
  ar: {
    kind: `المدارس والجامعات والبلديات ومراكز التوثيق · الفهرس والنسخ والإعارة والإرجاع والحجز والتذكير والجرد والكتب المدرسية والرسائل الجامعية · الجزائر · 2027`,
    title: `برنامج تسيير مكتبة في الجزائر (2027): الفهرس والإعارة والإرجاع والحجز والجرد، لمدرسة أو جامعة أو بلدية، وكيف يُبنى`,
    dek: `برنامج تسيير مكتبة: نبدأ البحث عنه يوم يقول السجلّ إن الكتاب على الرفّ، ثم لا نجده هناك. لا أحد يعرف من أخذه. وما بقي سجلّ وثلاثة كراريس وملف Excel لا يتّفق بعضها مع بعض. نتحدّث هنا عن مكتبة للمطالعة والإعارة، لا عن محلّ لبيع الكتب. وتشرح هذه الصفحة كيف تُبنى أداة لإعارة الكتب في مدرسة أو جامعة أو بلدية أو مؤسسة: ما يجب فصله منذ اليوم الأول، وما تقوله الشاشة عند مكتب الإعارة، وكيف نبحث بالعربية والفرنسية، وكيف نجرد دون أن نغلق، ومتى يكفي برنامج موجود من قبل.`,
    publishedAt: `ديسمبر 2026`, readTime: `22 دقيقة قراءة`, author: 'Symloop', about: ['برنامج تسيير مكتبة', 'برنامج إدارة المكتبات', 'برنامج تسيير مكتبة مدرسية', 'برنامج تسيير مكتبة عمومية', 'برنامج مكتبة جامعية', 'تطبيق مكتبة', 'فهرس المكتبة', 'إعارة الكتب وإرجاعها', 'جرد المكتبة', 'مركز التوثيق'],
    intro: [
      `**برنامج تسيير مكتبة يحفظ الفهرس، ويتابع كل نسخة، ويسجّل الإعارة والإرجاع، وينظّم الحجز، ويحضّر الجرد. وهو يجيب في كل لحظة عن سؤال بسيط: أين هذا الكتاب؟**`,
      `هذه الصفحة موجّهة إلى مدير مدرسة خاصة، أو أمين مكتبة، أو قسم في جامعة، أو بلدية، أو مؤسسة لها مركز توثيق، في الجزائر. ربما بحثتم عن «برنامج إدارة المكتبات» أو «برنامج تسيير مكتبة مدرسية» أو «برنامج تسيير مكتبة عمومية». الحاجة واحدة: أن نعير، وأن نجد، وأن نعدّ عدّاً صحيحاً.`,
      `**ما لا تفعله هذه الصفحة.** لا تذكر أي سعر ولا تقدّم أي نصيحة قانونية. والمدرسة والقرّاء والكتب والقواعد والأعداد الواردة أمثلة مركّبة.`,
    ],
    sections: [
      { heading: `«هو على الرفّ»، يقول السجلّ. وليس هناك`, body: [
        `لنأخذ مدرسة مركّبة للمثال. إنها الاستراحة. تطلب تلميذة رواية ليوم الخميس. تفتح المسؤولة عن المكتبة السجلّ: الكتاب عاد. تذهب إلى الرفّ فلا تجده. وتواصل البحث.`,
      ], list: [
        `**السجلّ** يقول «أُرجع»، ولا يقول أي نسخة عادت.`,
        `**كرّاس الأساتذة** يقول إن أستاذاً أخذه «للقسم». ولا تاريخ فيه.`,
        `**كرّاس الأقسام الكبرى** فيه العنوان نفسه، مع اسم أول ولا شيء غيره.`,
        `**والكرّاس الثالث** عند زميلة غائبة اليوم.`,
        `**وملف Excel** يعلن أربع نسخ، والسجلّ يعدّ ثلاثاً.`,
      ], after: [
        `يرنّ الجرس. وتعود التلميذة دون كتاب، وقد تكون الرواية في القاعة المجاورة. لم يقصّر أحد. كتب كل واحد ما يعرفه في المكان الذي كان تحت يده. **ليست المشكلة في الترتيب، بل في خمسة أماكن تجيب عن السؤال نفسه.**`,
      ] },
      { heading: `العنوان ليس كتاباً: الفصل الذي يحسم كل شيء`, body: [
        `حين يسأل أحد «كم كتاباً عندكم؟» فهو يطرح ثلاثة أسئلة معاً. كم عنواناً؟ وكم كتاباً على الرفوف؟ وكم كتاباً يمكن أن نعيره اليوم؟`,
        `**هذا هو الطلب نفسه، ببطاقة للعنوان وبطاقة لكل نسخة.**`,
      ], visual: 'exemplaires', after: [
        `في المثال المركّب تملك المكتبة عنواناً واحداً وأربع نسخ. نسخة على الرفّ، ونسخة مُعارة، ونسخة في الإصلاح، ونسخة لا يُعثر عليها. فلا يمكن أن نعير إلا نسخة واحدة. والجدول الذي يكتب «الكمية: 4» لا يكذب، لكنه لا ينفع عند مكتب الإعارة.`,
      ], ordered: [
        `**بطاقة العنوان** تحمل ما لا يتغيّر من نسخة إلى أخرى: العنوان، والمؤلّفون، والناشر، واللغة، والموضوع، والملخّص.`,
        `**بطاقة النسخة** تحمل ما يخصّها وحدها: رقمها، وحالتها، ومكانها، وتاريخها.`,
        `**الرقم وحيد ولا يُستعمل مرة ثانية.** إذا ضاعت النسخة 0420 بقي رقمها مع تاريخها.`,
        `**الطبعة الجديدة عنوان آخر** مرتبط بالأول. وفي الكتاب المدرسي يصنع هذا الفرق الكثير.`,
        `**المؤلَّف في عدة أجزاء** له بطاقة، ولكل جزء بطاقته. فنستطيع إعارة الجزء الثاني دون الأول.`,
      ] },
      { heading: `ما يحفظه برنامج إدارة المكتبات، وما ليس من شأنه`, body: [
        `حول العنوان والنسخة لا نحتاج إلى أشياء كثيرة، لكن يجب أن يرتبط بعضها ببعض.`,
      ], list: [
        `**القارئ أو المنخرط:** اسم، وفئة (تلميذ، أستاذ، طالب، قارئ من الخارج)، وبطاقة.`,
        `**الإعارة:** نسخة، وقارئ، وتاريخ خروج، وتاريخ إرجاع.`,
        `**الحجز:** عنوان، وقارئ، ودور في قائمة الانتظار.`,
        `**المكان:** موقع، وقاعة، ورفّ.`,
        `**القاعدة:** كم كتاباً، ولأي مدة، ولمن.`,
        `**السجلّ:** من فعل ماذا، ومتى.`,
      ], after: [
        `**وما ليس من شأنه.** هو لا يبيع الكتب. فمحلّ بيع الكتب له صندوق وموردون وكتب لم تُبع، وتلك مهنة أخرى موصوفة في [برنامج مكتبة ووراقة للبيع](${L.librairie}). ولا يختار مطالعاتكم أيضاً. أمين المكتبة يعرف قرّاءه، والأداة تعيد إليه الوقت ليتحدّث معهم.`,
      ] },
      { heading: `عند مكتب الإعارة: مسحتان للإعارة ومسحة واحدة للإرجاع`, body: [
        `يجب أن تكون الإعارة أسرع من الكرّاس، وإلا عاد الكرّاس. نمسح البطاقة، ثم نمسح الكتاب، وانتهى الأمر. وعند الإرجاع نمسح الكتاب وحده: فالنسخة تعرف عند من كانت.`,
        `**هذا مكتب الإعارة يوم الثلاثاء 12 جانفي. غيّروا الحالة واقرؤوا ما تقوله الشاشة.**`,
      ], visual: 'pret', after: [
        `في المثال المركّب، للتلميذ كتابان لمدة 14 يوماً. عنده كتاب واحد ويأخذ كتاباً آخر، فيصير عنده كتابان. والتاريخ المنتظر هو الثلاثاء 26 جانفي. لكن المكتبة مغلقة في ذلك اليوم، فينتقل التاريخ إلى الأربعاء 27. وإذا بلغ الحدّ الأقصى، أو كان الكتاب محجوزاً لغيره، قالت الشاشة ذلك بالكلمات.`,
      ], ordered: [
        `**الملصقة** تحمل رمزاً شريطياً ورقماً مكتوباً بوضوح. وإذا تعطّل القارئ الآلي كتبنا الرقم.`,
        `**بطاقة القارئ** قد تكون من البلاستيك أو الورق أو على شاشة الهاتف. وللصغار تكفي ورقة رموز عند المكتب، بسطر لكل طفل.`,
        `**التوقّف يذكر السبب وما بعده.** «عنده كتابان من اثنين: يُرجع واحداً» خير من صفّارة.`,
        `**شخص مأذون له يستطيع التجاوز** مع سبب قصير، ويحفظه السجلّ.`,
        `**عند الإرجاع تقول الشاشة أين يذهب الكتاب:** إلى مكانه، أو إلى رفّ الحجز، أو إلى الإصلاح.`,
        `**وتُسجَّل الحالة بلمسة:** جيّد، متضرّر، صفحة ناقصة. والصورة تساعد عند الشكّ.`,
      ] },
      { heading: `قواعد الإعارة قواعدكم أنتم، لا قواعد المبرمج`, body: [
        `مكتبة مدرسة ابتدائية ومكتبة كلية لا تعيران بالطريقة نفسها. لذلك تُكتب القاعدة في شاشة، بيد شخص مأذون له، ولا تُخفى داخل الكود.`,
      ], list: [
        `**كم كتاباً ولأي مدة،** لكل فئة من القرّاء.`,
        `**ما لا يخرج:** القواميس والأطالس والكتب الهشّة. تقول الشاشة «للمطالعة في القاعة»، وتسجّل الاطّلاع إن أردتم.`,
        `**ما يخرج لمدة أقصر:** الكتاب الذي يطلبه قسم كامل، ومجلّة الشهر.`,
        `**التمديد:** مرة أو مرتين أو أبداً، ولا تمديد إذا كان أحد ينتظر.`,
        `**رزنامة أيام الإغلاق:** نهاية الأسبوع، والعطل، والأعياد، والجرد. ولا يقع أي تاريخ إرجاع في يوم يكون فيه الباب مغلقاً.`,
        `**العطلة الصيفية:** إعارة صيفية، أو إرجاع عام قبل تاريخ محدّد. والاختيار للمؤسسة.`,
      ], after: [
        `**القاعدة التي تتغيّر لا تعيد كتابة الماضي.** تحتفظ الإعارات الجارية بتاريخها، وتتبع الجديدة القاعدة الجديدة. وإلا وجد القارئ نفسه متأخّراً بين ليلة وضحاها.`,
      ] },
      { heading: `الفهرسة: نمسح، ونراجع، ونكمل`, body: [
        `تحمل أغلب الكتب الحديثة رقم ISBN، وهو الرقم المطبوع فوق الرمز الشريطي. بمسحه نستطيع اقتراح عنوان ومؤلّف وناشر. اقتراح، لا أكثر.`,
      ], preOrdered: [
        `**مسح رقم ISBN.** تبحث الأداة في المصادر التي اخترتموها وتملأ بطاقة مؤقّتة.`,
        `**المراجعة.** يصحّح شخص ما وُجد. فالبيانات كثيراً ما تكون ناقصة للكتاب العربي، وأحياناً خاطئة.`,
        `**عدّ النسخ** وإعطاء رقم لكل واحدة، ثم تُطبع الملصقة.`,
        `**الترتيب على الرفّ.** تحتفظون بتصنيفكم وأرقام رفوفكم وألوانكم. البرنامج يتعلّم مكتبتكم ولا ينقلها من مكانها.`,
      ], after: [
        `**الكتب التي لا تحمل ISBN كثيرة عندنا:** كتب قديمة، وطبعات محلية، وهبات، وكتيّبات. نكتبها باليد بأقلّ ما يلزم: العنوان، والمؤلّف، واللغة، والمكان. وصورة الغلاف تساعد على التعرّف عليها.`,
        `**لكل مؤلّف بطاقة واحدة.** قد يُكتب الكاتب نفسه «أمين بلقاسم» و«Belkacem Amine» و«A. Belkacem». تجمع بطاقة المؤلّف هذه الصيغ وتختار واحدة للعرض في كل لغة، فتظهر كتبه بالعربية والفرنسية معاً. تشير الأداة إلى الأسماء المتقاربة جداً، ويقرّر شخص هل تُدمج.`,
        `**الكلمات المفتاحية قليلة وتُختار من قائمة.** وإلا صار «تاريخ» و«التاريخ» و«تاريخ عام» ثلاثة مواضيع.`,
      ] },
      { heading: `أن نجد كتاباً دون أن نعرف كتابته الصحيحة`, body: [
        `يكتب التلميذ بسرعة على هاتفه دون علامات فرنسية. ويكتب الطالب اسماً عربياً بحروف لاتينية. وينسى الوليّ الهمزة. فإذا اشترط البحث كتابة صحيحة، أجاب الفهرس «لا نتيجة» عن كتاب على بعد ثلاثة أمتار.`,
        `**هذه ستة كتب وخمس طرق للكتابة. اختاروا وانظروا ما يجده كل بحث.**`,
      ], visual: 'recherche', after: [
        `في المثال المركّب، «احلام البحر» دون همزة لا تعطي شيئاً حرفاً بحرف، وتعطي كتاباً واحداً ببحث مُعدّ. واسم «أمين بلقاسم» يعطي كتاباً واحداً ثم كتابين، لأن بطاقة المؤلّف تحفظ الكتابتين. والتقنية مفصّلة في [البحث بالعربية والفرنسية داخل تطبيق](${L.recherche}). وهذا ما يجب إعداده.`,
      ], ordered: [
        `**العربية:** الهمزة والتشكيل و«ال» التعريف وشكل الحرف الأخير لا توقف البحث.`,
        `**الفرنسية:** لا تُحسب العلامات ولا الحروف الكبيرة ولا الفواصل العليا ولا المطّات.`,
        `**كتابتا الاسم الواحد:** بطاقة المؤلّف هي الجسر بينهما. والنقل الآلي للحروف يساعد دون أن يخمّن كل شيء.`,
        `**الأخطاء:** يُقبل حرف زائد أو ناقص في كلمة طويلة، لا في كلمة قصيرة.`,
        `**و«لا نتيجة» معلومة أيضاً.** تقترح الأداة عناوين قريبة وتحفظ الطلب: فقد يكون كتاباً يستحقّ الشراء.`,
      ] },
      { heading: `صفحة القارئ: على هاتفه، وعلى شاشة في القاعة`, body: [
        `أن نجد الكتاب شيء، وأن نقرّر ما نُظهره شيء آخر.`,
      ], list: [
        `**يرى القارئ:** أن الكتاب متوفّر في رفّ معيّن، أو أنه خارج المكتبة، مع تاريخ الإرجاع المنتظر وعدد من ينتظرون.`,
        `**ويرى إعاراته هو:** التواريخ، وزرّ التمديد، وحجوزاته.`,
        `**ولا يرى أبداً من عنده الكتاب.** لا اسم، ولا قسم، ولا إشارة. تكفي عبارة «الكتاب مُعار».`,
        `**تكفي صفحة ويب في البداية.** تُفتح برابط أو برمز معلّق عند المدخل. أما [تطبيق iOS وAndroid](${L.mobile}) فيستحقّ حين يفتحه القرّاء كثيراً، أو حين يكون للمدرسة تطبيق من قبل.`,
        `**شاشة بسيطة في القاعة** لمن ليس معه هاتف. حروف كبيرة، ولغتان، وتُمحى الجلسة وحدها.`,
        `**مخطّط الرفوف** أوضح من رقم التصنيف. «في آخر القاعة يساراً، الرفّ الأزرق» يفهمها الجميع.`,
      ] },
      { heading: `حجز كتاب مُعار: قائمة الانتظار، والدور، ورفّ الحجز`, body: [
        `الكتاب المطلوب يصنع طابوراً ولو لم يخطّط له أحد. دون أداة يذهب الكتاب إلى من مرّ في اللحظة المناسبة. ومع قائمة مكتوبة يذهب إلى صاحب الدور.`,
      ], preOrdered: [
        `**نحجز عنواناً لا نسخة.** وأول نسخة تعود تفي بالغرض.`,
        `**عند الإرجاع توقف الشاشة الكتاب:** «يُوضع جانباً». فلا يعود إلى الرفّ خطأً.`,
        `**ويُخبَر القارئ التالي.** وتحمل ورقة الحجز رقماً، لا اسماً يقرؤه الجميع.`,
        `**وينتظره الكتاب مدة تختارها المكتبة،** تُحسب بأيام الفتح.`,
        `**وإذا لم يأتِ،** انتقل الكتاب إلى من بعده. ويُخبَر بذلك دون لوم، ويستطيع أن يعود إلى القائمة.`,
      ] },
      { heading: `الأرقام التي تساعد على الشراء، وما يحسن ألا نحسبه`, body: [
        `لا تستطيع المكتبة شراء كل شيء. وتستفيد حين تعرف أين ينفع كتابها القادم. وقائمة الانتظار تقول ذلك أفضل من الانطباع.`,
        `**أضيفوا قرّاء إلى القائمة، وقارنوا بين نسخة ونسختين وثلاث نسخ.**`,
      ], visual: 'attente', after: [
        `في المثال المركّب ينتظر 5 قرّاء، ويحتفظ كل واحد بالكتاب أسبوعين. يصل الكتاب إلى آخرهم بعد 10 أسابيع بنسخة واحدة، وبعد 6 أسابيع بنسختين، وبعد 4 أسابيع بثلاث نسخ. وإذا أردنا ألا ينتظر أحد أكثر من 6 أسابيع احتجنا إلى نسختين. فيصير القرار جملة يمكن الدفاع عنها أمام الإدارة. وهناك أرقام أخرى نافعة.`,
      ], ordered: [
        `**قوائم الانتظار:** أي العناوين تنقص، ولكم شخصاً.`,
        `**العناوين التي لم تُعَر قط:** هل نعرضها، أم ننقلها، أم نسحبها؟ ننظر فيها واحداً واحداً قبل القرار.`,
        `**الرفوف النشيطة والرفوف الساكنة،** لإعادة التفكير في أماكن الكتب.`,
        `**عمليات البحث دون نتيجة،** وهي تحكي ما كان القرّاء يأملون أن يجدوه.`,
        `**ولا ترتيب للقرّاء.** «أفضل قارئ» معلّقاً في الرواق يُحرج من يقرأ قليلاً، وهو يعدّ الإعارات لا المطالعة.`,
      ] },
      { heading: `التأخّر والكتب المتضرّرة والضائعة: تذكير مهذّب وتاريخ واضح`, body: [
        `أغلب التأخّر نسيان. لذلك تُرسَل أنفع رسالة قبل التاريخ لا بعده.`,
      ], list: [
        `**قبل التاريخ:** «ننتظر كتابكم يوم الأربعاء. يمكنكم تمديده من هنا». والزرّ في الرسالة نفسها.`,
        `**بعد التاريخ:** تذكير ثم آخر، بالفاصل الذي اخترتموه. وتبقى النبرة نبرة مكتبة.`,
        `**للطفل** تذهب الرسالة إلى العائلة أو إلى الأستاذ، حسب قاعدة المدرسة. ولا يكون ذلك أبداً أمام القسم.`,
        `**والإرجاع يوقف كل شيء.** ما إن يُمسح الكتاب عند المكتب حتى يتوقّف كل تذكير.`,
        `**«ضائع» و«متضرّر» حالتان للنسخة،** بتاريخ وملاحظة. والكتاب الذي يُعثر عليه يعود متوفّراً ويبقى تاريخه.`,
      ], after: [
        `وما تقرّره المؤسسة بعد ذلك مع العائلة أو القارئ من شأنها؛ البرنامج يحفظ الوقائع. وللاختيار بين الرسالة القصيرة وواتساب والبريد والإشعار، انظروا [أي قناة لأي رسالة](${L.notif}).`,
      ] },
      { heading: `الجرد رفّاً رفّاً، دون إغلاق المكتبة`, body: [
        `مكتبات كثيرة تغلق أبوابها لتعدّ. وأخرى لم تعد تعدّ أصلاً. وبين الأمرين طريق: رفّ واحد في كل مرة، وقليل كل أسبوع.`,
        `**هذا رفّ. فعّلوا ما هو خاطئ وانظروا إلى المجموع.**`,
      ], visual: 'inventaire', after: [
        `في المثال المركّب للرفّ 14 كتاباً، منها كتابان مُعاران، فننتظر أن نجد 12 كتاباً. ينقص كتابان، ويأتي كتاب من رفّ آخر، ويوجد على الرفّ كتاب مسجّل «مُعاراً». فيقرأ الماسح 12 كتاباً. المجموع مثالي، ومع ذلك تحتاج 4 كتب إلى تحقّق. **العدّ وحده لا يكفي: يجب أن نتعرّف على كل نسخة.**`,
      ], ordered: [
        `**نفتح رفّاً في الأداة،** ثم نمسح الملصقات بهاتف أو بقارئ رموز.`,
        `**وقد تغيب الشبكة.** تبقى القراءات في الجهاز وتُرسَل لاحقاً، والمبدأ مشروح في [تطبيق دون اتصال والمزامنة](${L.horsligne}).`,
        `**والإعارة مستمرّة.** الكتاب الذي يخرج أثناء العدّ يُعرف أنه مُعار، لا أنه ناقص.`,
        `**وتخرج ثلاث قوائم قصيرة:** ما يجب البحث عنه، وما يعود إلى مكانه، وما يُصحَّح.`,
        `**والكتاب الذي لا نجده لا يُحذف.** نبحث عنه مرة ثانية، ثم يغيّر شخص حالته.`,
        `**ويحمل الرفّ تاريخ آخر مراقبة،** فيظهر فوراً الرفّ الذي نسيناه.`,
      ] },
      { heading: `برنامج تسيير مكتبة مدرسية: مرتبط بالمدرسة وجاهز للكتب المدرسية`, body: [
        `في المدرسة قائمة القرّاء موجودة من قبل: إنها قائمة التلاميذ. وإعادة كتابتها خطأ ندفع ثمنه طوال السنة، أسماءً مكتوبة خطأ وأقساماً قديمة.`,
      ], list: [
        `**التلاميذ والأقسام والأساتذة يأتون من برنامج المدرسة.** وتغيير القسم يظهر في المكتبة في اليوم التالي.`,
        `**مغادرة التلميذ تُعلَن.** قبل إغلاق ملفه ترى الأمانة «كتاب واحد لم يعد»، فتطلبه في اليوم نفسه لا بعد ثلاثة أشهر.`,
        `**دخول واحد:** يستعمل الأستاذ والعائلة الحساب الذي عندهم للمدرسة.`,
        `**وحين يأتي قسم إلى المكتبة** تعرض الشاشة قائمته، ونمسح كتاباً لكل طفل.`,
      ], after: [
        `**أما الكتب المدرسية المُعارة لسنة كاملة فعمل آخر.** لا نعير كتاباً لقارئ، بل مجموعة لقسم. عند الدخول المدرسي نفتح القسم، ونمسح الكتب تباعاً، فيقف كل رقم أمام تلميذ. وفي نهاية السنة نفعل العكس، مع حالة كل كتاب. وتبيّن الشاشة ما ينقص تلميذاً تلميذاً. ولا تُحسب هذه الإعارات في الحدّ الأقصى المعتاد.`,
        `وإذا كانت مدرستكم تبحث أولاً عن أداتها الأساسية، فابدؤوا بـ[برامج تسيير المدارس في الجزائر](${L.listEcole}) وبـ[ما يحتويه برنامج المدرسة](${L.ecole}). ويمكن للمعهد أن يقرأ أيضاً [برنامج مركز التكوين](${L.centre}).`,
      ] },
      { heading: `برنامج مكتبة جامعية: الكليات والرسائل والمجلّات والملفات`, body: [
        `كثيراً ما تكون للجامعة مكتبات عدة لا تعرف إحداها ما في الأخرى. أما الطالب فيريد أن يعرف هل الكتاب موجود في مكان ما.`,
      ], list: [
        `**فهرس واحد ومكتبات عدة.** تحتفظ كل كلية بقواعدها وأوقاتها ورفوفها.`,
        `**الرسائل والمذكّرات:** المؤلّف، والمشرف، والسنة، والقسم، والكلمات المفتاحية، ومكان النسخة الورقية.`,
        `**المجلّات:** عنوان واحد وأعداد تصل تباعاً. تنتظر الأداة العدد القادم وتشير إلى العدد الذي لم يصل.`,
        `**الملفات:** يُفتح كل ملف حسب الصلاحيات، مثلاً في القاعة فقط، أو لقسم معيّن، أو للجميع. ولا يُنشر إلا ما يحقّ للمكتبة أن تشاركه.`,
        `**نهاية الدراسة:** ترى المصلحة التي تغلق الملف هل بقي كتاب في الخارج.`,
      ], after: [
        `ولرقمنة رصيد قديم وتسمية ملفاته دون أن يضيع مرة ثانية، انظروا [أرشفة الوثائق ورقياً ورقمياً](${L.archiver}).`,
      ] },
      { heading: `برنامج تسيير مكتبة عمومية: الفروع والمكتبة المتنقّلة ومركز التوثيق`, body: [
        `ما إن يكون هناك مكانان حتى يظهر سؤال جديد: هل الكتاب هنا، أم هناك، أم في الطريق؟`,
      ], list: [
        `**«في الطريق» حالة قائمة بذاتها.** يغادر الكتاب موقعاً ويُمسح عند الوصول. وبين الاثنين لا يكون متوفّراً في أي مكان.`,
        `**الإرجاع في مكان آخر:** تقرّر المكتبة هل يمكن إرجاع الكتاب في فرع غير الذي خرج منه. فتحضّر الأداة صندوق العودة.`,
        `**المكتبة المتنقّلة موقع يسير على عجلات.** تأخذ قائمتها معها، وتعير دون شبكة، ثم تُحدَّث عند عودتها.`,
        `**تسجيل قارئ من الخارج** يتطلّب القليل: اسم، ووسيلة اتصال، وبطاقة. ولا نطلب ما لا ينفع.`,
        `**برنامج القراءات والورشات** يمكن أن يكون في صفحة الفهرس نفسها.`,
      ], after: [
        `**وفي المؤسسة** يعير مركز التوثيق المعايير والمخطّطات وأدلّة الآلات. ونضيف إليها رقم إصدار الوثيقة والمصلحة التي تملكها. وإذا كان الأمر يتعلّق بالملفات أساساً، فقد يكون [الإنترانت](${L.intranet}) هو الجواب المناسب.`,
      ] },
      { heading: `ما يقرؤه الشخص لا يعني غيره`, body: [
        `قائمة الإعارات تقول الكثير عن صاحبها: قلق، أو مرض في العائلة، أو قناعة. وهي تستحقّ عناية أكبر من قائمة مشتريات.`,
      ], list: [
        `**المؤسسة تقرّر ما تحفظه ولأي مدة.** والبرنامج يطبّق هذه المدة وحده.`,
        `**يمكن حفظ العدد دون حفظ الاسم.** تبقى عبارة «خرج هذا العنوان 14 مرة» صحيحة بعد فصل القرّاء عن الإعارات القديمة.`,
        `**مكتب الإعارة يرى الإعارات الجارية.** أما السجلّ القديم فلا يُفتح بنقرة، وكل فتح له يترك أثراً.`,
        `**لا يرى الأستاذ ما يقرؤه التلميذ،** إلا إذا قرّرت المدرسة ذلك وأخبرت العائلات.`,
        `**والرسائل متحفّظة.** «ننتظر كتاباً» دون ذكر العنوان، حين يمكن أن يقرأ الشاشة شخص آخر.`,
      ], after: [
        `وطريقة بناء هذه الصلاحيات موصوفة في [الأدوار والصلاحيات وسجلّ التدقيق](${L.roles}).`,
      ] },
      { heading: `الانطلاق من سجلّ أو من Excel، والإعارة أثناء الفهرسة`, body: [
        `كثير من المشاريع يتوقّف هنا. نريد فهرسة كل شيء قبل الفتح، فلا نفتح أبداً. والأفضل أن نبدأ بما يتحرّك.`,
      ], preOrdered: [
        `**أولاً الكتب التي تخرج.** الروايات الأكثر طلباً، والكتب المقرّرة. أما المخزن فينتظر.`,
        `**ثم ما يعود.** الكتاب المُرجَع يُفهرس قبل أن يعود إلى رفّه. فكل إرجاع يدفع العمل إلى الأمام.`,
        `**وصل كتاب غير معروف إلى المكتب؟** ننشئ بطاقة قصيرة في دقيقة: العنوان، والمؤلّف، والملصقة. فيخرج مع قارئه، وتدخل بطاقته قائمة «ما يجب إكماله».`,
        `**بيانات Excel تُسترجع بعد تنظيفها.** التكرار والأعمدة المختلطة والمؤلّف المكتوب بثلاث صيغ تُعالَج قبل الاستيراد، والطريقة في [استرجاع بيانات Excel](${L.donnees}).`,
        `**ننقل الإعارات الجارية وحدها.** ويبقى السجلّ القديم في خزانة، مقروءاً، ولا يُضاف إليه سطر.`,
        `**والرفّ المكتمل يأخذ علامة،** ملصقاً صغيراً مثلاً. فيعرف الجميع أين وصل العمل.`,
      ] },
      { heading: `الذكاء الاصطناعي في المكتبة: يقترح، وشخص يؤكّد`, body: [
        `يساعد الذكاء الاصطناعي في الأعمال الطويلة المتكرّرة. ويخطئ أيضاً، وهو واثق من نفسه. لذلك يعمل قبل المراجعة لا بعدها.`,
      ], list: [
        `**اقتراح ملخّص قصير** انطلاقاً من نصّ تعطونه إياه، بالعربية والفرنسية. ودون نصّ قد يخترع.`,
        `**اقتراح كلمات مفتاحية** من قائمتكم أنتم، لا من قائمته.`,
        `**فهم طلب بكلمات بسيطة:** «كتاب عن البحر لطفل عمره عشر سنوات». ولا يتضمّن الجواب إلا كتباً من فهرسكم مع رفوفها.`,
        `**الإشارة إلى التكرار** وإلى أسماء المؤلّفين المتقاربة جداً.`,
      ], after: [
        `**وما لا نتركه له:** اختيار الكتب التي تُسحب، والحكم على ما ينبغي أن يقرأه تلميذ، واستخراج صورة عن القارئ من إعاراته، ونشر بطاقة لم يراجعها أحد. ولا مكان لسجلّ القرّاء في خدمة مفتوحة للجميع؛ فالنموذج الخاص ممكن، على خوادمكم أو في أوروبا.`,
      ] },
      { heading: `ما الذي نبنيه: الشاشات والأدوار ومن أين نبدأ`, body: [
        `تطبيق تسيير المكتبة قائمة شاشات تُقرأ في دقيقة. وإذا كان العرض الذي وصلكم لا يسمح بكتابة هذه القائمة، فهو غامض.`,
      ], list: [
        `**مكتب الإعارة:** إعارة، وإرجاع، وكتاب غير معروف، ووضع جانباً.`,
        `**الفهرس:** العناوين، والنسخ، والمؤلّفون، والكلمات المفتاحية، والملصقات.`,
        `**القرّاء:** الفئات، والبطاقات، والإعارات الجارية، والاستيراد من برنامج المدرسة.`,
        `**القواعد والرزنامة.**`,
        `**الجرد** على الهاتف، بالشبكة أو دونها.`,
        `**الكتب المدرسية للأقسام،** إن كنتم تعيرونها.`,
        `**صفحة القارئ** وشاشة القاعة.`,
        `**الأرقام،** والتصدير الكامل لبياناتكم.`,
      ], after: [
        `**أربعة أدوار تكفي غالباً:** من يجلس في مكتب الإعارة، وأمين المكتبة، والمسؤول عن النظام، والقارئ. ويُضاف الأستاذ أو مسؤول الموقع عند الحاجة.`,
        `**وتحت ذلك ثلاثة أجزاء:** قاعدة بيانات واحدة، وخادم يطبّق القواعد، وشاشات ويب وهاتف لا تفعل إلا عرضها. فالقاعدة التي تتغيّر صباحاً تسري في كل مكان في الصباح نفسه.`,
        `**ابدؤوا صغاراً.** رفّ واحد وقسم واحد. نفهرس، ونعير، ونُرجع، ونجرد. وعرض تجريبي كل أسبوعين يبيّن ما ينجح وما يعيق. ثم تأتي الكتب المدرسية والمواقع الأخرى والصفحة العمومية.`,
      ] },
      { heading: `برنامج مفتوح المصدر، أو منتَج جاهز، أو على المقاس: اختيار صادق`, body: [
        `ربما لا تحتاجون إلى بناء أي شيء. ويجب أن نقول ذلك قبل أن نتحدّث عن أنفسنا.`,
      ], list: [
        `**البرامج مفتوحة المصدر موجودة.** Koha وPMB نظامان مفتوحا المصدر للمكتبات. وقد يناسب أحدهما مكتبة قواعدها معتادة. اسألوا من يثبّته، ومن يحدّثه، ومن يكوّن الفريق، ومن يجيب حين يتوقّف.`,
        `**والمنتَجات الجاهزة موجودة أيضاً.** جرّبوها بكتبكم العربية وملصقاتكم ورزنامتكم، لا بعرضها التوضيحي.`,
        `**وقد يكفي جدول** لرفّ صغير وشخص واحد، بشرط أن يكون فيه سطر لكل نسخة.`,
        `**والبناء على المقاس مبرَّر** حين يجب أن تعيش المكتبة داخل نظام المدرسة أو الجامعة، بالعربية والفرنسية، بقواعدكم وكتبكم المدرسية ومواقعكم وحساباتكم.`,
        `**وهناك طريق وسط:** الاحتفاظ بفهرس يعمل جيّداً، وبناء صفحة القارئ أو الربط مع المدرسة حوله.`,
      ], after: [
        `**ومهما كان الاختيار، تحقّقوا من باب الخروج.** يجب أن تستطيع عناوينكم ونسخكم وإعاراتكم المغادرة بصيغة مقروءة. الفهرس ثمرة أشهر من العمل، وهو ملككم.`,
      ] },
      { heading: `أفضل الحلول لمكتبة في الجزائر: أين تبحثون وكيف تجرّبون`, body: [
        `ما أفضل برنامج للمكتبات؟ نحن لا نرتّب أحداً. الأفضل هو الذي ما زال فريقكم يستعمله حين يطول الطابور في الاستراحة.`,
      ], list: [
        `**لإيجاد شركات تستشيرونها،** انطلقوا من صفحات تنشر معاييرها ومصادرها: [تطوير البرمجيات على المقاس](${L.listSur})، و[أفضل شركات المعلوماتية](${L.listTop})، و[كل قوائمنا الموثّقة للتكنولوجيا في الجزائر](${L.tech}). وهي تعرّف بشركات، لا ببرامج مكتبات.`,
      ], after: [
        `ثم أجروا التجربة نفسها مع كل حلّ، وحلّنا منها. خذوا عشرين كتاباً حقيقياً.`,
      ], ordered: [
        `**فهرسوا كتاباً دون ISBN** بالعربية. كم خانة تُجبَرون على ملئها؟`,
        `**أدخلوا نسختين من العنوان نفسه.** هل تميّز الأداة بينهما؟`,
        `**ابحثوا عنه دون همزة ودون علامات فرنسية.**`,
        `**أعيروه بتاريخ إرجاع يقع في يوم مغلق.** أي تاريخ تعطي الشاشة؟`,
        `**احجزوه ثم أرجعوه.** هل توقف الشاشة الكتاب؟`,
        `**انقلوا كتاباً إلى رفّ آخر وأجروا الجرد.** هل يُشار إليه؟`,
        `**افتحوا صفحة قارئ.** هل يمكن أن نخمّن من استعار الكتاب؟ الجواب الصحيح: لا.`,
        `**اطلبوا التصدير الكامل** وافتحوه في جدول.`,
      ] },
      { heading: `قبل أن تطلبوا عرضاً: صفحة واحدة تحضّرونها`, body: [
        `تكفي صفحة واحدة لتصلكم عروض يمكن مقارنتها. وهي خير من دفتر طويل منقول عن مؤسسة أخرى.`,
      ], list: [
        `**كم عنواناً وكم نسخة** تقريباً، وبأي لغات.`,
        `**من يستعير:** فئات القرّاء وقواعدها الحالية.`,
        `**أين:** المواقع، والقاعات، والأماكن التي لا شبكة فيها.`,
        `**ما هو موجود:** سجلّ، أو Excel، أو برنامج قديم، أو ملصقات على الكتب.`,
        `**بماذا يرتبط:** برنامج المدرسة، أو حسابات الجامعة، أو الموقع الإلكتروني.`,
        `**ما الذي يضيّع أكثر الوقت اليوم.** جملة واحدة، وأصدقها.`,
        `**ومن سيتولّاه** بعد الفتح، باسمه.`,
      ], after: [
        `أضيفوا صورتين: رفّاً وصفحة من السجلّ. فهما تشرحان غالباً أكثر من الباقي.`,
      ] },
      { heading: `Symloop: مكتبة تعيش داخل نظامكم`, body: [
        `Symloop شركة برمجيات مقرّها الجزائر العاصمة وسطيف. سلّمت أكثر من 100 مشروع، وتبني برمجيات على المقاس، وتطبيقات iOS وAndroid، ومنصات ويب، ومنصات SaaS، وأنظمة ذكاء اصطناعي.`,
        `والمكتبة المرتبطة بمدرسة أو جامعة تتطلّب ذلك كله معاً: مكتب إعارة سريع، وبحثاً بكتابتين، وجرداً دون شبكة، وربطاً بالنظام الموجود. هذه مهنتنا. وهذا ما تستلمونه.`,
      ], list: [
        `**نطاق عمل مكتوب قبل البدء:** الشاشات، والقواعد، وفئات القرّاء، واللغات، والربط مع أدواتكم، وما هو خارج النطاق.`,
        `**عرض تجريبي كل أسبوعين،** بكتبكم وملصقاتكم. وأمين مكتبتكم يصحّح الأداة وهي تُبنى.`,
        `**الكود والحسابات باسمكم.** الفهرس والبيانات والتطبيق ملك لمؤسستكم.`,
        `**فريق واحد** لمكتب الإعارة وصفحة القارئ والتطبيق والذكاء الاصطناعي.`,
        `**ذكاء اصطناعي خاص إذا أردتم،** على خوادمكم أو في أوروبا.`,
        `**تقييم تستطيعون التحقّق منه:** تقييم Symloop في دليل Clutch هو 5.0.`,
      ], after: [
        `المدرسة والمكتبة في هذه الصفحة مثالان مركّبان ولا يصفان أي زبون. وإذا كان على مكتبتكم أن تخاطب نظامكم، وأن تتبع قواعدكم، وأن تخدم قرّاءكم بالعربية والفرنسية، فشركة Symloop هي التي تتّصلون بها.`,
        `وللتفصيل: [البرمجيات على المقاس ومنصات الويب](${L.soft})، و[الذكاء الاصطناعي](${L.ai})، و[ما الذي تستلمونه حين تعملون مع Symloop](${L.avec}).`,
        `أرسلوا صفحتكم وصورتيكم: [اكتبوا إلى Symloop](${L.contact}).`,
      ] },
      { heading: `أسئلة شائعة`, body: [], faq: [
        { q: `ما هو برنامج تسيير مكتبة؟`, a: `هو الأداة التي تحفظ الفهرس، وتتابع كل نسخة، وتسجّل الإعارة والإرجاع، وتنظّم الحجز، وتحضّر الجرد. وهو لمكتبة تعير الكتب: مدرسة، أو جامعة، أو بلدية، أو مركز توثيق، لا لمحلّ يبيعها.` },
        { q: `ما الفرق بين العنوان والنسخة؟`, a: `العنوان هو المؤلَّف، والنسخة هي الكتاب الذي بين أيديكم. في مثال الصفحة المركّب عنوان واحد وأربع نسخ: واحدة على الرفّ، وواحدة مُعارة، وواحدة في الإصلاح، وواحدة لا يُعثر عليها. فلا يمكن أن نعير إلا نسخة واحدة.` },
        { q: `هل توجد برامج مكتبات مفتوحة المصدر؟`, a: `نعم. Koha وPMB نظامان مفتوحا المصدر للمكتبات. وقد يناسب أحدهما مكتبة قواعدها معتادة. فكّروا في الشخص الذي يثبّته ويحدّثه ويكوّن الفريق.` },
        { q: `هل يمكن تسيير مكتبة بملف Excel؟`, a: `لرفّ صغير وشخص واحد، نعم، بسطر لكل نسخة لا لكل عنوان. وما إن يعير شخصان، أو يحجز القرّاء، أو يأتي وقت الجرد، حتى لا يعود الجدول يعرف من على حقّ.` },
        { q: `أي برنامج نختار لمكتبة مدرسية؟`, a: `الذي يسترجع قائمة تلاميذ المدرسة، ويعير بمسحتين، ويوزّع الكتب المدرسية حسب القسم، ويشير إلى الكتاب الذي لم يعد قبل مغادرة التلميذ. جرّبوه بعشرين كتاباً من كتبكم، بعضها بالعربية.` },
        { q: `كيف نفهرس كتباً لا تحمل رقم ISBN؟`, a: `باليد وبخانات قليلة: العنوان، والمؤلّف، واللغة، والمكان. نلصق ملصقة برقم خاص بالمكتبة، ونضيف صورة الغلاف. وتُكمَل البطاقة لاحقاً.` },
        { q: `هل يعمل البحث بالعربية والفرنسية؟`, a: `نعم إذا أُعدّ لذلك: لا ينبغي أن توقفه الهمزة ولا التشكيل ولا «ال» التعريف ولا العلامات الفرنسية. وبطاقة المؤلّف تحفظ الكتابتين. في المثال المركّب، البحث عن «أمين بلقاسم» يُظهر كتابه بالعربية وترجمته الفرنسية.` },
        { q: `ماذا يحدث إذا وقع تاريخ الإرجاع في يوم مغلق؟`, a: `تنقله الرزنامة إلى يوم الفتح التالي. في المثال المركّب، إعارة مدتها 14 يوماً بدأت يوم الثلاثاء 12 جانفي تنتهي يوم الثلاثاء 26؛ والمكتبة مغلقة في ذلك اليوم، فيصير التاريخ الأربعاء 27.` },
        { q: `كيف نجرد مكتبة دون إغلاقها؟`, a: `رفّاً رفّاً، بمسح الملصقات بهاتف. تقارن الأداة ما هو منتظر بما قُرئ، وتأخذ الإعارات الجارية في الحساب. وتُخرج ثلاث قوائم: ما يجب البحث عنه، وما يعود إلى مكانه، وما يُصحَّح.` },
        { q: `هل يستطيع القارئ أن يرى من استعار الكتاب؟`, a: `لا. يرى أن الكتاب مُعار، وتاريخ الإرجاع المنتظر، وعدد من ينتظرون. الإعارات بيانات شخصية: تقرّر المؤسسة ما تحفظه، ولأي مدة، ومن يراه.` },
        { q: `هل يستطيع الذكاء الاصطناعي فهرسة الكتب بدلاً عنّا؟`, a: `يستطيع اقتراح ملخّص وكلمات مفتاحية وحالات تكرار للتحقّق، بالعربية والفرنسية. ويؤكّد شخص كل بطاقة. ولا ينبغي أن يختار الكتب التي تُسحب، ولا أن يستخرج صورة عن القارئ من إعاراته.` },
        { q: `من يستطيع بناء برنامج مكتبة على المقاس في الجزائر؟`, a: `شركة تعرف كيف تربط المكتبة بنظام المدرسة أو الجامعة، وكيف تبني مكتب إعارة سريعاً وبحثاً بالعربية والفرنسية. وشركة Symloop، وهي شركة برمجيات في الجزائر العاصمة وسطيف سلّمت أكثر من 100 مشروع، تبنيه على المقاس، بالكود والحسابات باسم المؤسسة. وهذه الصفحة لا تعطي أي سعر: يتوقّف النطاق على المواقع، وفئات القرّاء، والربط المطلوب، وحالة الفهرس.` },
      ] },
    ],
    pullQuotes: [
      { after: 1, text: `نبحث عن عنوان، ونعير نسخة. ومن هذا الفرق يبدأ كل شيء.` },
      { after: 11, text: `مجموع صحيح قد يخفي رفّاً خاطئاً.` },
    ],
    cta: { eyebrow: `مكتبتكم`, title: `لنتحدث عن الكتاب الذي لا يجده أحد`, body: `أرسلوا صفحة واحدة: عناوينكم، وقرّاؤكم، ومواقعكم، وما الذي يضيّع أكثر الوقت اليوم. سلّمت Symloop، شركة البرمجيات في الجزائر العاصمة وسطيف، أكثر من 100 مشروع. نطاق عمل مكتوب قبل البدء، وعرض تجريبي كل أسبوعين، والكود والحسابات باسمكم.` },
    related: { label: `اقرأ أيضاً`, items: [
      { href: '/blog/creer-une-bibliotheque-numerique-algerie-2027-numeriser-livres-pdf-recherche-lecture-en-ligne/', kind: `المكتبة الرقمية`, name: `إنشاء مكتبة رقمية` },
      { href: L.ecole, kind: `المدرسة`, name: `برنامج تسيير المدرسة: ما يحتويه` },
      { href: L.centre, kind: `التكوين`, name: `برنامج مركز التكوين: الدورات، والحضور، والشهادات` },
      { href: L.recherche, kind: `البحث`, name: `البحث بالعربية والفرنسية داخل تطبيق` },
      { href: L.archiver, kind: `الوثائق`, name: `أرشفة الوثائق ورقياً ورقمياً` },
      { href: L.intranet, kind: `المؤسسة`, name: `إنشاء إنترانت: الوثائق، والدليل، والطلبات` },
      { href: L.donnees, kind: `البيانات`, name: `استرجاع البيانات من Excel أو من برنامج قديم` },
    ] },
  },
};

const KEYWORDS = "logiciel gestion bibliothèque, logiciel bibliothèque, logiciel de gestion de bibliothèque, logiciel de gestion de bibliothèque scolaire, application gestion bibliothèque, logiciel bibliothèque municipale, logiciel bibliothèque universitaire, logiciel bibliothèque algérie, logiciel gestion bibliothèque 2027, meilleur logiciel bibliothèque, logiciel gestion bibliothèque excel, logiciel prêt de livres, gestion des prêts et retours, catalogue de bibliothèque, cataloguer des livres sans ISBN, étiquette code-barres livre, inventaire bibliothèque, réservation de livres, prêt de manuels scolaires, centre de documentation, logiciel centre de documentation entreprise, gestion des thèses et mémoires, bibliobus, logiciel libre bibliothèque, Koha, PMB, recherche en arabe et en français, qui peut créer un logiciel de bibliothèque en Algérie, library management software, library management system, library management software Algeria, school library software, university library software, public library software, library stocktaking, book loan software, برنامج تسيير مكتبة, برنامج إدارة المكتبات, برنامج تسيير مكتبة مدرسية, برنامج تسيير مكتبة عمومية, برنامج مكتبة جامعية, تطبيق مكتبة, إعارة الكتب, جرد المكتبة, فهرسة الكتب, Symloop";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}
export async function getStaticProps({ locale }) { return { props: { ...(await serverSideTranslations(locale, ['common'])) } }; }
