import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/creer-une-application-web-algerie-2027-site-ou-application-comptes-roles-donnees-mise-en-ligne.mjs';

const SLUG = 'creer-une-application-web-algerie-2027-site-ou-application-comptes-roles-donnees-mise-en-ligne';
const FIGURES = ['formes', 'roles', 'double', 'lourd', 'tranches'];
const DATE = '2026-12-24';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  tech: '/tech-algerie/',
  topWeb: '/top-agences-creation-site-web-algerie/',
  listSur: '/developpement-logiciel-sur-mesure-algerie/',
  listSaas: '/developpement-saas-algerie/',
  listInfo: '/entreprises-informatiques-algerie/',
  gestion: '/blog/comment-creer-un-logiciel-de-gestion-en-algerie-2027-excel-ne-suffit-plus-access-sans-code-logiciel-du-marche-ou-developpe-par-ou-commencer/',
  pwa: '/blog/pwa-ou-application-native-algerie-2027-quand-application-web-installable-suffit-quand-il-faut-les-stores/',
  ia: '/blog/creer-une-application-avec-ia-algerie-2027-mobile-claude-prototype-a-application-en-service/',
  plateforme: '/blog/creer-une-plateforme-en-ligne-algerie-2027-marketplace-reservation-formation-saas-par-ou-commencer/',
  nocode: '/blog/application-no-code-algerie-2027-creer-sans-coder-ce-qui-tient-ou-est-le-mur-sortir-vers-le-code/',
  securite: '/blog/comment-securiser-une-application-mobile-ou-web-en-algerie-2027-donnees-clients-acces-verifies-sur-le-serveur-mots-de-passe-haches-mises-a-jour/',
  roles: '/blog/roles-droits-journal-d-audit-application-algerie-2027-qui-voit-quoi-qui-modifie-quoi-qui-a-change-ce-prix-acces-par-agence-approbations/',
  lente: '/blog/application-lente-reseau-faible-algerie-2027-ce-qu-on-construit-pour-qu-elle-soit-rapide-poids-des-ecrans-cache-pagination-index-mesure/',
  saas: '/blog/construire-saas-multi-tenant-algerie-2027-isolation-clients-base-partagee-rls-plans-abonnement-mises-a-jour/',
  reprise: '/blog/reprendre-ses-donnees-excel-ancien-logiciel-nouvelle-application-algerie-2027-migration-nettoyage-doublons-repetition-bascule-sans-perte/',
};

const CONTENT = {
  fr: {
    kind: 'Application web · Site ou application, données, comptes, rôles, double réservation, réseau lent, mise en ligne · Algérie et diaspora · 2027',
    title: 'Créer une application web en Algérie (2027) : site ou application, comptes, rôles, données et mise en ligne',
    dek: 'Créer une application web, ce n’est pas faire un site plus grand. Un site se lit. Une application s’utilise : plusieurs personnes y touchent la même chose au même moment, et il ne doit rester qu’une seule vérité. Cette page suit une entreprise de location, de la double réservation à la mise en ligne. Elle dit aussi quand un simple site, ou un outil tout fait, suffit.',
    publishedAt: 'Décembre 2026', readTime: '22 min de lecture', author: 'Symloop', about: ['Créer une application web', 'Développement d’application web', 'Différence entre site web et application web', 'Exemples d’applications web', 'Comptes et rôles', 'Base de données', 'Mise en ligne', 'Réseau lent', 'No-code, WordPress, Python et IA'],
    intro: [
      `**Créer une application web, c’est construire un endroit unique, ouvert dans un navigateur, où plusieurs personnes travaillent sur les mêmes choses sans se contredire.** Les écrans se voient. Ce qui compte se voit moins : la règle qui décide quand deux personnes veulent la même chose.`,
      `Vous dirigez peut-être une entreprise qui tourne avec des feuilles partagées, des appels et du papier, et vous voulez « quelque chose en ligne, avec des comptes ». Ou vous avez en tête un service à vendre en ligne. Ou bien vous avez suivi un tutoriel, essayé un constructeur de sites ou un outil d’IA, et la démonstration marche, mais personne ne peut encore s’en servir tous les jours. Cette page est écrite pour vous trois.`,
      `**Ce que cette page ne fait pas.** Elle ne donne ni prix, ni délai, ni conseil juridique. Elle n’apprend pas à coder. L’entreprise de location, ses agences, ses machines et tous les nombres sont des exemples construits.`,
    ],
    sections: [
      { heading: 'Deux camions, une seule mini-pelle', body: [
        `Voici une scène construite pour l’exemple. Une entreprise loue du matériel de chantier : mini-pelles, compresseurs, groupes électrogènes, échafaudages. Elle a deux agences, Alger et Sétif, et une feuille de calcul en ligne que tout le monde remplit.`,
      ], preOrdered: [
        `**9 h 10, Alger.** Un client demande la mini-pelle MP-04 pour jeudi et vendredi. L’employé ouvre la feuille. La case est vide : libre.`,
        `**9 h 11, Sétif.** Un autre client veut la même machine, les mêmes jours. L’employée ouvre la feuille. La case est encore vide : libre.`,
        `**9 h 14.** Alger promet la machine et l’écrit dans la case. **9 h 15.** Sétif l’a promise aussi, au téléphone. Elle écrit à son tour, dans la même case, sans voir que le nom vient de changer.`,
        `**Jeudi matin.** Deux camions arrivent. Il y a une machine.`,
      ], after: [
        `Personne n’a commis de faute. Chacun a regardé, chacun a vu « libre », chacun a écrit. **La feuille permet à deux personnes d’écrire. Elle ne décide pas entre elles.** « Une machine, un jour, un client » est une décision. Une application web existe pour la prendre à chaque fois, même quand tout le monde est pressé.`,
        `Gardez cette entreprise en tête. Nous allons suivre MP-04 jusqu’au bout : sa réservation, son départ, son retour, sa facture, et un passage à l’atelier.`,
      ] },
      { heading: 'Site web ou application web : quelle différence ?', body: [
        `Les deux s’ouvrent dans un navigateur, à une adresse. C’est pour cela qu’on les confond. La différence tient en un verbe.`,
      ], list: [
        `**Un site web se lit.** Tout le monde voit les mêmes pages : vos services, vos machines, vos photos, votre téléphone. Son but est d’être trouvé, compris, et de faire venir une demande.`,
        `**Une application web s’utilise.** On s’y connecte, on y change quelque chose, et le changement compte pour les autres. Son adresse suffit, il n’y a rien à installer.`,
        `**Une application mobile s’installe depuis un store.** Elle se justifie quand le téléphone lui-même sert : appareil photo toute la journée, position en continu, lecture d’étiquettes, ou simple présence dans les stores.`,
        `**Un logiciel installé vit sur un ordinateur.** Il convient à un poste fixe, à un appareil branché dessus, ou à un lieu sans connexion. En échange, chaque ordinateur s’installe et se met à jour séparément.`,
      ], after: [
        `**Le test le plus court :** si vous retirez les visiteurs, reste-t-il un travail à faire dans la page ? Si oui, c’est une application. Si non, c’est un site.`,
      ] },
      { heading: 'Partir du besoin pour choisir la forme', body: [
        `Il y a quatre questions, et elles suffisent souvent. Des gens doivent-ils se connecter ? Faut-il travailler sur le terrain, sans réseau ? Faut-il être trouvé sur Google ? A-t-on besoin du téléphone lui-même, ou des stores ?`,
        `**Activez vos besoins, et regardez quelles formes s’allument.** Chaque câble relie un besoin à la forme qui y répond.`,
      ], visual: 'formes', after: [
        `Dans l’exemple construit, l’entreprise de location a besoin de deux choses d’abord : être trouvée sur Google, et donner des comptes à ses équipes. Cela fait un site public et une application web. Les deux peuvent partager une base : le site montre les machines, l’application gère les réservations.`,
        `**Entre l’application web et l’application mobile, il existe un milieu.** Une application web peut s’ajouter à l’écran d’accueil et garder une partie du travail sans réseau. Cela suffit à beaucoup d’équipes, mais il faut l’essayer sur leurs vrais téléphones. Nous avons détaillé ce choix dans [application web installable ou native](${L.pwa}).`,
        `**Quand il ne faut rien construire.** Si vous voulez présenter votre activité et recevoir des appels, un site simple suffit. Si votre besoin est celui de tout le monde, comme tenir un agenda à trois ou envoyer un formulaire, un outil existant fera mieux et tout de suite. Et si une seule personne remplit la feuille, la feuille est très bien. Une application se justifie quand **plusieurs personnes décident sur les mêmes choses**, avec des règles qui vous sont propres.`,
      ] },
      { heading: 'Exemples d’applications web : la décision que chacune prend', body: [
        `Les listes d’exemples donnent souvent des marques connues. Elles aident peu : votre projet n’est pas une marque, c’est un travail. Regardez plutôt la décision que l’application prend à votre place, cent fois par jour, sans se fatiguer.`,
      ], list: [
        `**Réservation.** Une machine, une salle, un médecin, une table. La décision : ce créneau est-il encore libre ?`,
        `**Commande.** Un grossiste, un atelier, une boulangerie. La décision : peut-on promettre cette quantité, à ce client, pour ce jour ?`,
        `**Dossier.** Une demande de crédit, un sinistre, une inscription. La décision : que manque-t-il, et qui doit agir maintenant ?`,
        `**Espace client.** Le client suit sa commande ou télécharge sa facture. La décision : cette personne a-t-elle le droit de voir ce document ?`,
        `**Tableau de bord.** Le gérant ouvre une page le matin. La décision : qu’est-ce qui mérite son attention aujourd’hui, et rien d’autre ?`,
        `**Outil interne.** Congés, achats, réparations. La décision : qui valide, et que se passe-t-il s’il est absent ?`,
        `**Service en ligne par abonnement.** Le même outil, vendu à beaucoup d’entreprises. La décision : à qui appartient cette ligne ?`,
      ], after: [
        `**Un exercice simple.** Écrivez votre projet sous la forme : « L’application décide si… ». Si la phrase vient facilement, vous tenez votre première version. Si elle ne vient pas, vous avez peut-être besoin d’un site. Et si votre idée réunit des inconnus, acheteurs et vendeurs par exemple, lisez plutôt [créer une plateforme en ligne](${L.plateforme}).`,
      ] },
      { heading: 'Une seule adresse, et chacun son écran', body: [
        `Tout le monde ouvre la même adresse. Personne ne voit la même chose. L’employé du comptoir a besoin du planning. Le mécanicien veut savoir ce qui est cassé. Le chauffeur a une main libre et un petit téléphone.`,
        `**Choisissez qui se connecte. La machine ne change pas, l’écran oui.**`,
      ], visual: 'roles', after: [
        `Dans l’exemple construit, les cinq écrans parlent de MP-04. L’atelier la bloque pour un flexible usé ? Elle disparaît aussitôt des machines à louer, dans les deux agences. Personne n’a eu à téléphoner.`,
      ], ordered: [
        `**Un écran par travail, pas un écran par table de données.** On dessine à partir de la journée d’une personne : ce qu’elle voit en arrivant, ce qu’elle fait le plus souvent.`,
        `**Des actions en verbes.** Remettre, bloquer, livrer, prolonger. « Modifier la fiche » ne dit rien à personne.`,
        `**Ce qui est interdit n’est pas envoyé.** Cacher un prix à l’écran du chauffeur ne suffit pas s’il voyage quand même jusqu’à son téléphone.`,
        `**Une personne peut avoir deux rôles.** Dans une petite agence, le comptoir et l’atelier sont parfois la même personne. Prévoyez-le dès le début.`,
      ] },
      { heading: 'La double réservation : qui dit non, et comment', body: [
        `Revenons à jeudi matin. L’application doit accepter une demande et refuser l’autre. Toute la question est de savoir où se prend cette décision.`,
        `**Pas sur l’écran.** Un écran montre ce qui était vrai au moment où il s’est ouvert. Entre-temps, quelqu’un a pu réserver. La décision se prend dans la base de données, au moment d’écrire, et une demande à la fois.`,
        `**Changez le moment du second clic, et regardez ce que voit Sétif.**`,
      ], visual: 'double', after: [
        `Dans l’exemple construit, Alger réserve jeudi et vendredi. Quand Sétif demande un jour déjà pris, même un seul, la base refuse. Quand Sétif demande samedi et dimanche, les deux réservations vivent ensemble. Et quand Sétif n’a pas de réseau, sa demande attend : ce n’est pas encore un oui.`,
        `**Un bon refus aide.** Voici ce qu’il doit contenir.`,
      ], ordered: [
        `**La raison, en mots humains.** « Déjà réservée par l’agence d’Alger jusqu’à vendredi », et pas « erreur 409 ».`,
        `**Une sortie.** Une autre machine du même type est libre ces jours-là. Un clic la réserve.`,
        `**Le travail déjà fait est gardé.** Le nom du client et l’adresse du chantier restent remplis.`,
        `**Rien à moitié.** Une réservation avec sa caution, ou pas de réservation. Jamais l’une sans l’autre parce que la connexion a coupé au milieu.`,
        `**Le double clic ne compte qu’une fois.** Quelqu’un d’impatient appuie trois fois ? Une seule réservation.`,
      ] },
      { heading: 'Écrire des phrases avant de dessiner des écrans', body: [
        `La plupart des projets commencent par une maquette. C’est agréable, et c’est trop tôt. Commencez par une feuille blanche et deux listes : les noms, puis les phrases. Tout le monde dans l’entreprise peut y participer.`,
        `**Les noms :** machine, client, réservation, départ, retour, facture, réparation, agence.`,
        `**Les phrases,** qui deviendront les règles :`,
      ], preOrdered: [
        `Une réservation concerne **une** machine, d’un jour à un autre jour.`,
        `Une machine ne peut pas avoir deux réservations qui partagent un jour.`,
        `Un départ appartient à une réservation. Un retour aussi. Il n’y a pas de retour sans départ.`,
        `Une machine en réparation ne peut pas partir.`,
        `Une facture reprend les jours réels, du départ au retour, et pas seulement les jours prévus.`,
        `Une machine appartient à une agence, mais elle peut dormir dans l’autre.`,
      ], after: [
        `Chaque phrase appelle une question utile. Si le client garde la machine un jour de plus, et que Sétif l’attend ? Si elle revient abîmée ? Ces questions coûtent une discussion aujourd’hui. Posées après la construction, elles obligent à déplacer des murs.`,
        `**Ce qui ne s’efface pas.** Une réservation annulée reste visible, avec le mot « annulée ». Un client qui ne vient plus est archivé, pas supprimé, car ses factures existent encore. Un tarif qui change ne modifie pas les anciennes factures : le prix du jour est recopié dans chacune.`,
        `**L’histoire de chaque chose.** Qui a déplacé cette réservation, quand, et que disait-elle avant ? Une ligne ajoutée à chaque changement suffit. Le jour d’un désaccord, elle évite de chercher un coupable : on lit.`,
      ] },
      { heading: 'Entre le clic et la réponse', body: [
        `Vous n’avez pas besoin de savoir programmer. Mais comprendre ce chemin vous permettra de poser les bonnes questions. Voici ce qui se passe quand l’employée de Sétif appuie sur « Réserver ».`,
      ], preOrdered: [
        `**Le navigateur** vérifie le plus simple : la date est-elle remplie ? Puis il envoie la demande.`,
        `**Le serveur,** un ordinateur allumé en permanence, la reçoit. Il demande d’abord : qui êtes-vous, et avez-vous le droit de réserver ?`,
        `**Les règles** s’appliquent : la machine est-elle en réparation ? La date de fin vient-elle après la date de début ?`,
        `**La base de données** écrit, ou refuse. C’est elle qui garde la règle « un jour, un client ».`,
        `**La réponse** revient. L’écran affiche « réservée », et le planning des autres se met à jour.`,
      ], after: [
        `**Une règle vérifiée seulement à l’écran n’est pas une règle.** Quelqu’un peut parler au serveur sans passer par votre écran : une ancienne version restée ouverte, un autre logiciel, ou une personne mal intentionnée. L’écran vérifie pour être aimable. Le serveur vérifie pour de vrai.`,
        `**« Bien reçu » n’est pas « fait ».** L’écran ne doit dire « réservée » qu’une fois la réponse de la base arrivée. S’il l’affiche avant pour paraître rapide, il ment une fois de temps en temps, toujours le mauvais jour.`,
      ] },
      { heading: 'Peu d’écrans, bien faits : liste, fiche, formulaire, tableau de bord', body: [
        `Une application de gestion paraît immense. Elle est presque toujours faite de quatre sortes d’écrans. Et deux ou trois d’entre eux portent la journée entière.`,
      ], list: [
        `**La liste** sert à trouver. Une recherche qui pardonne les fautes, deux ou trois filtres, les lignes importantes en haut. Pour notre entreprise : les machines qui doivent revenir aujourd’hui.`,
        `**La fiche** raconte une seule chose. MP-04 : où elle est, qui l’a, ce qui est prévu, ce qui a été réparé. On y agit sans changer de page.`,
        `**Le formulaire** demande le moins possible. Tout ce que l’application sait déjà est rempli. L’erreur s’affiche à côté du champ, pas en haut dans un bandeau rouge.`,
        `**Le tableau de bord** répond à une question par bloc. « Quelles machines sont en retard ? » est un bon bloc. Six courbes de couleur n’en sont pas un.`,
      ], after: [
        `**L’arabe et le français, dès le premier écran.** En arabe, ce n’est pas seulement le texte qui change : le menu, les colonnes et les flèches passent de l’autre côté. Un numéro comme MP-04 ou un téléphone, lui, garde son sens. Choisissez aussi un seul format de date : 03/04 peut se lire de deux façons. Chaque utilisateur choisit sa langue, et la garde.`,
        `**Le petit écran et le grand.** Au comptoir, on veut voir quinze machines et deux semaines d’un coup. Au dépôt, avec des gants, on veut deux gros boutons. Ce n’est pas le même écran rétréci : c’est un autre écran, pour un autre moment. Essayez-les debout, dehors, au soleil.`,
      ] },
      { heading: 'Les comptes : entrer, inviter, partir', body: [
        `Une page de connexion paraît banale. Elle décide pourtant de qui voit votre entreprise de l’intérieur. Pensez à toute la vie d’un compte, pas seulement à son premier jour.`,
      ], list: [
        `**On invite, on ne partage pas.** Le gérant envoie une invitation. La personne choisit son mot de passe. Un compte « comptoir » utilisé par quatre personnes rend l’histoire inutile : personne ne sait qui a fait quoi.`,
        `**Le mot de passe oublié** arrive dès la première semaine. Le lien de remplacement sert une fois, puis expire. Et l’écran ne dit jamais si une adresse existe ou non.`,
        `**Une seconde vérification** pour ceux qui changent les tarifs ou exportent les clients.`,
        `**Une personne s’en va.** Son compte se ferme en un geste, sur tous ses appareils. Son travail reste, avec son nom.`,
        `**Un ordinateur partagé au dépôt** se ferme tout seul après un moment sans activité.`,
        `**Le client a un compte différent.** Il ne voit que ses locations. Changer un chiffre dans l’adresse de la page ne doit rien lui montrer d’autre.`,
      ], after: [
        `**Les rôles, sans labyrinthe.** Commencez avec trois ou quatre rôles qui portent des noms de métier. Ajoutez une limite par agence si elle a un sens. Le détail, avec les validations et la trace des changements, se trouve dans [rôles, droits et journal d’audit](${L.roles}). Pour la protection des données et des accès, lisez [comment sécuriser une application mobile ou web](${L.securite}).`,
      ] },
      { heading: 'Quand le réseau est lent : le poids se compte en secondes', body: [
        `Au bureau, avec une bonne connexion, tout paraît rapide. Le chef de chantier, lui, ouvre la même page derrière un immeuble en béton. Une page est un chargement à transporter : plus elle est lourde, plus il attend.`,
        `**Le calcul est simple.** On multiplie les kilo-octets par 8 pour obtenir des kilobits, puis on divise par la vitesse. **Changez le poids de la page.**`,
      ], visual: 'lourd', after: [
        `Dans l’exemple construit, chaque ligne pèse 2 ko. Une page de 500 lignes pèse 1 000 ko. À 500 kilobits par seconde : 1 000 × 8 ÷ 500 = 16 secondes. La même page avec 50 lignes demande 1,6 seconde. Avec 5 000 lignes, ce serait 160 secondes, et la personne aurait déjà pris son téléphone pour appeler. Ces nombres comptent le transport seul ; dans la vraie vie, d’autres attentes s’ajoutent. Ce que l’on construit pour tenir sur un réseau faible est expliqué dans [une application rapide avec un réseau lent](${L.lente}).`,
      ], ordered: [
        `**Montrer 50 lignes, et la suite à la demande.** Personne ne lit 5 000 lignes. On en cherche une.`,
        `**Alléger les photos.** Une vignette dans la liste, la grande photo quand on la touche.`,
        `**Garder ce qui ne change pas.** Le logo et les boutons n’ont pas besoin de voyager à chaque page.`,
        `**Enregistrer le brouillon.** Le réseau coupe pendant l’état des lieux d’une machine ? Le texte et les photos sont encore là au retour.`,
        `**Dire la vérité pendant la coupure.** « Pas encore envoyé » en clair, puis un nouvel essai. Jamais une roue qui tourne sans fin.`,
      ] },
      { heading: 'Relier l’application au reste, et prévoir la panne', body: [
        `Une application seule oblige à recopier. Une application reliée évite la double saisie. Mais chaque lien ajoute une chose qui peut tomber en panne sans vous prévenir.`,
      ], list: [
        `**Le paiement en ligne.** La banque confirme parfois après que le client a fermé la page. La réservation reste « en attente de paiement » jusqu’à la confirmation, puis se libère si rien ne vient.`,
        `**Les SMS et les e-mails.** Un rappel la veille du retour évite un retard. S’il n’est pas parti, quelqu’un doit le voir. Un message perdu ne doit jamais bloquer une réservation.`,
        `**Les cartes.** Elles aident le chauffeur. Si elles ne répondent pas, l’adresse écrite et le téléphone du client restent affichés.`,
        `**La comptabilité.** Décidez qui fait foi pour chaque information. La facture naît d’un seul côté, et l’autre la reçoit.`,
        `**La livraison.** Un transporteur extérieur envoie ses propres états. Il faut les traduire en mots de chez vous.`,
        `**L’ancienne feuille.** On l’importe avec un rapport : tant de lignes lues, tant acceptées, et la liste de celles à corriger à la main.`,
      ], after: [
        `**Trois questions pour chaque lien.** Que voit l’utilisateur si l’autre service ne répond pas ? Qui est prévenu ? Et comment rattrape-t-on ce qui a été manqué ? Si personne ne sait répondre, ce lien n’est pas prêt pour la première version.`,
      ] },
      { heading: 'Python, PHP, WordPress, no-code, IA : à quoi sert chacun', body: [
        `Vous avez sans doute cherché l’un de ces mots. Voici un avis honnête, sans camp à défendre. Tous ces outils peuvent donner une bonne application, ou une mauvaise.`,
      ], list: [
        `**Python** est agréable à lire, et à l’aise avec les données, les calculs et l’IA. Il tient très bien le côté serveur. L’écran, lui, demandera du JavaScript.`,
        `**PHP** fait tourner des applications de gestion depuis longtemps. Il s’héberge presque partout, et il est facile de trouver quelqu’un qui le connaît.`,
        `**JavaScript** est la langue du navigateur. Il peut aussi tenir le serveur, ce qui permet à une même équipe de travailler des deux côtés.`,
        `**WordPress** est fait pour publier : pages, articles, catalogue. Avec des extensions, il gère des réservations simples. Quand vos règles deviennent particulières, on finit par empiler des extensions qui ne se connaissent pas.`,
        `**Le no-code** permet de montrer un outil interne très vite, et souvent de le garder. Il a un mur : des règles complexes, beaucoup de données, ou l’envie de partir ailleurs. Nous l’avons décrit dans [application no-code : ce qui tient, où est le mur](${L.nocode}).`,
        `**Les outils d’IA** produisent un premier écran étonnant en une soirée. C’est un excellent moyen d’expliquer votre idée. Il reste à vérifier ce que l’on ne voit pas : les droits, les doubles réservations, les sauvegardes. Voyez [du prototype IA à l’application en service](${L.ia}).`,
      ], after: [
        `**Alors, quel langage choisir ?** Celui que quelqu’un saura entretenir. Demandez qui corrigera l’application si son auteur s’en va, et combien de personnes près de vous connaissent cet outil. Un choix ordinaire, bien connu et tenu à jour vaut mieux qu’une nouveauté que vous serez seul à utiliser.`,
        `**Bloqué entre la démonstration et l’usage réel ?** Ne jetez rien. Votre prototype montre les écrans et les mots justes. Il manque en général la partie que vous venez de lire : une base qui refuse, des comptes, une histoire, une copie de secours.`,
      ] },
      { heading: 'Créer une application web gratuitement : jusqu’où ?', body: [
        `Oui, on peut commencer sans rien dépenser. Des langages, des bases de données et des outils complets sont gratuits et de grande qualité. Pour apprendre, ou pour essayer une idée avec trois collègues, c’est la bonne façon de faire.`,
        `**Gratuit à fabriquer ne veut pas dire gratuit à faire vivre.** Le jour où une équipe en dépend, il faut :`,
      ], list: [
        `**Un nom de domaine,** à renouveler, à votre nom.`,
        `**Un hébergement** qui reste allumé la nuit, et qui supporte le jour chargé.`,
        `**Des sauvegardes,** rangées ailleurs, et déjà essayées.`,
        `**Des mises à jour,** car un outil laissé seul finit par ouvrir une porte.`,
        `**Quelqu’un qui répond** quand le comptoir appelle à 8 heures : « on ne peut plus entrer ».`,
      ], after: [
        `Beaucoup d’offres gratuites ont aussi une limite : l’application s’endort sans visiteurs, le nombre d’utilisateurs est réduit, ou vos données ne sortent pas facilement. Lisez cette limite avant d’y mettre vos clients. Cette page ne donne pas de prix, car ils dépendent de votre projet.`,
      ] },
      { heading: 'Construire par tranches : louer une machine, du départ au retour', body: [
        `Il y a deux façons de construire la même application. On peut poser toutes les données, puis toutes les règles, puis tous les écrans. C’est ordonné, et rien ne sert avant la fin. Ou l’on peut construire un travail entier, tout petit, du début à la fin. Puis un deuxième.`,
        `**Avancez d’une démonstration à l’autre, et comptez les personnes debout sur l’échafaudage.** Chacune représente un travail que l’on peut vraiment faire.`,
      ], visual: 'tranches', after: [
        `Dans l’exemple construit, chaque démonstration pose trois cases de chaque côté. Le travail est donc le même. À la troisième, les deux côtés comptent 3 × 3 = 9 cases. Par couches, personne ne peut rien faire. Par tranches, trois travaux servent déjà. À la sixième, les deux arrivent au même endroit. Un vrai projet n’est pas aussi régulier, et ce dessin ne dit pas combien de démonstrations il faut.`,
      ], ordered: [
        `**La première tranche fait un travail complet.** Réserver MP-04, la remettre au client, la reprendre. Sans caution, sans remise, sans statistiques. Mais avec la règle qui refuse le doublon.`,
        `**On l’essaie avec de vraies personnes.** Elles découvrent ce que personne n’avait dit : un client revient souvent un jour plus tôt.`,
        `**La tranche suivante change grâce à cela.** C’est tout l’intérêt : l’erreur est petite quand on la trouve.`,
        `**Une question à chaque démonstration :** « Qu’est-ce qu’un vrai utilisateur peut faire aujourd’hui qu’il ne pouvait pas faire avant ? » Si la réponse est « rien, mais la base est prête », interrogez-vous.`,
      ] },
      { heading: 'Mettre en ligne : ce qu’il faut avoir avant d’ouvrir', body: [
        `« Ça marche sur mon ordinateur » est le début de la mise en ligne, pas la fin. Voici la liste à cocher avant de donner l’adresse à tout le monde.`,
      ], preOrdered: [
        `**Un nom de domaine et un hébergement ouverts à votre nom.** Avec votre adresse e-mail d’entreprise, pas celle du développeur.`,
        `**Deux copies de l’application.** Une copie d’essai, où l’on casse sans risque, et la vraie. Elles ne partagent pas la même base, et leurs couleurs diffèrent, pour que personne ne se trompe.`,
        `**Une connexion chiffrée** sur toutes les pages. C’est le cadenas du navigateur.`,
        `**Une sauvegarde automatique, restaurée pour de vrai.** Reprenez la copie d’hier, ouvrez-la, cherchez la réservation de MP-04. Une sauvegarde jamais ouverte est un espoir.`,
        `**Une surveillance.** Une alerte part quand l’application ne répond plus, avant l’appel du premier client.`,
        `**Un chemin de retour.** Si la nouvelle version pose problème, on remet la précédente en quelques gestes, sans perdre les réservations faites entre-temps.`,
        `**Un essai avec les vrais téléphones et la vraie connexion** des deux agences, un jour ordinaire.`,
      ], after: [
        `**Évitez le jeudi après-midi,** juste avant le week-end. On met en ligne quand l’équipe est là, reposée, avec une journée calme devant elle. Et l’on commence par une agence, pas par les deux.`,
      ] },
      { heading: 'Quitter la feuille : une période à deux, avec une date de fin', body: [
        `Le jour de l’ouverture, la feuille existe encore. C’est normal. C’est aussi dangereux : deux endroits où écrire, c’est deux vérités. Le problème du début revient par une autre porte.`,
      ], preOrdered: [
        `**Nettoyer avant de déménager.** Le même client écrit de trois façons, une machine vendue depuis longtemps : on trie dans la feuille.`,
        `**Répéter le déménagement** sur la copie d’essai, puis compter. Autant de machines, autant de réservations à venir des deux côtés.`,
        `**Dire qui fait foi.** Pendant la période où les deux existent, l’application décide. La feuille se lit, elle ne s’écrit plus.`,
        `**Choisir une date de fin, et l’afficher.** Ce jour-là, la feuille est archivée. Sans date, elle vivra toujours.`,
        `**Écouter ceux qui y retournent.** Ils ne sont pas têtus. Il leur manque quelque chose : une colonne « remarques », une impression, un tri. C’est votre liste de travail.`,
      ], after: [
        `La méthode complète, avec les doublons et la répétition, est décrite dans [reprendre ses données Excel dans une nouvelle application](${L.reprise}).`,
      ] },
      { heading: 'Après le lancement : ce qu’il faut mesurer, et à qui tout appartient', body: [
        `Le nombre de connexions ne dit pas grand-chose. Les gens se connectent parce qu’on le leur demande. Regardez plutôt si le travail a changé.`,
      ], ordered: [
        `**Les doubles réservations refusées à raison,** et celles qui ont passé quand même. Le second nombre doit être zéro.`,
        `**Le temps pour répondre à un client** qui demande : « Vous avez une mini-pelle jeudi ? »`,
        `**Les personnes qui remplissent encore l’ancienne feuille.** C’est la mesure la plus honnête de toutes.`,
        `**Les écrans lents,** mesurés sur le téléphone du chauffeur, pas sur celui du développeur.`,
        `**Les questions qui reviennent.** Trois personnes demandent la même chose ? L’écran est à revoir, pas les personnes.`,
      ], after: [
        `**Une application vit.** Des mises à jour de sécurité, une règle qui change, un navigateur qui évolue. Décidez qui s’en occupe avant le lancement.`,
        `**Quatre clés à garder chez vous :** le nom de domaine, le code, les comptes d’hébergement, et la base avec ses sauvegardes. Si l’une est au nom d’un prestataire, vous êtes locataire de votre propre outil. Demandez un essai simple : vous connecter vous-même à chacun, aujourd’hui.`,
      ] },
      { heading: 'De l’outil interne au service vendu à d’autres', body: [
        `Votre application marche. Un confrère, lui aussi loueur de matériel, demande : « Je peux l’avoir ? » C’est une belle question. La réponse n’est pas une copie.`,
      ], list: [
        `**Chaque entreprise est chez elle.** Aucune ligne de l’une n’apparaît chez l’autre, même par erreur, même dans une recherche.`,
        `**Vos habitudes deviennent des réglages.** Chez vous, la location compte par jour. Chez lui, par demi-journée.`,
        `**L’inscription se fait sans vous.** Créer l’espace, inviter l’équipe, importer les machines, sans appel téléphonique.`,
        `**Il faut une offre, des abonnements et une aide.** Vous vendiez de la location. Vous vendez maintenant un logiciel, et c’est un deuxième métier.`,
        `**On ne casse plus en silence.** Une mise à jour touche tout le monde le même jour.`,
      ], after: [
        `**Ne construisez pas tout cela d’avance.** Gardez deux précautions dès le départ : chaque ligne porte le nom de l’entreprise à qui elle appartient, et vos règles sont écrites à un seul endroit. Le reste attendra un deuxième client réel. La construction détaillée est dans [construire un SaaS pour plusieurs clients](${L.saas}).`,
      ] },
      { heading: 'La première version, la suite, et ce qui n’arrivera peut-être jamais', body: [
        `Une liste de souhaits grandit seule. Pour la tenir, donnez à chaque étape une preuve qui la termine. Une preuve se constate, elle ne se discute pas.`,
      ], list: [
        `**La première version :** les machines, les clients, la réservation qui refuse le doublon, le départ, le retour, trois rôles, l’histoire, les deux langues, la sauvegarde. **Preuve :** les deux agences cliquent en même temps devant vous, et une seule obtient MP-04.`,
        `**La deuxième :** la facture à partir des jours réels, l’atelier qui bloque une machine, les photos au départ et au retour. **Preuve :** une machine bloquée le matin n’a été proposée à personne de la journée.`,
        `**Plus tard :** l’espace client, le paiement en ligne, les rappels, le lien avec la comptabilité. **Preuve :** un client a prolongé sa location sans appeler, et personne n’a rien recopié.`,
        `**Peut-être jamais :** la météo sur la page d’accueil, douze thèmes de couleur, une messagerie interne quand un téléphone suffit, un tableau de bord que personne n’a demandé. **Preuve qu’on peut s’en passer :** personne ne les réclame après avoir utilisé la première version.`,
      ] },
      { heading: 'Avant de demander un devis : une page à préparer', body: [
        `Pas besoin d’un cahier des charges épais. Neuf réponses courtes suffisent pour que plusieurs sociétés parlent du même projet, et que vous puissiez les comparer.`,
      ], preOrdered: [
        `**La décision,** en une phrase : « L’application décide si… »`,
        `**La dernière fois que cela a mal tourné.** C’est votre jeudi matin. Racontez-le.`,
        `**Les noms et les phrases** de votre métier, même au brouillon.`,
        `**Les personnes :** combien, quels métiers, quelles agences, quelles langues.`,
        `**Ce que chacun ne doit pas voir.**`,
        `**Les lieux :** bureau, dépôt, chantier. Quels téléphones, quelle connexion.`,
        `**La feuille actuelle,** telle qu’elle est, avec ses défauts. Remplacez les noms des clients avant de l’envoyer.`,
        `**Les liens nécessaires** dès le premier jour, et ceux qui peuvent attendre.`,
        `**Le premier travail complet** que vous voulez voir marcher, du début à la fin.`,
      ], after: [
        `Vous hésitez encore entre la feuille, un logiciel du marché et un développement ? Le guide [créer un logiciel de gestion quand Excel ne suffit plus](${L.gestion}) compare ces chemins un par un.`,
      ] },
      { heading: 'Les meilleures entreprises pour développer une application web en Algérie', body: [
        `Cette page ne classe personne. Partez de listes qui citent leurs sources, retenez quelques noms, puis posez à tous les mêmes questions.`,
      ], list: [
        `**Où chercher :** les [agences de création de site web en Algérie](${L.topWeb}), les [sociétés de logiciel sur mesure](${L.listSur}), les [entreprises qui développent des SaaS](${L.listSaas}), les [entreprises informatiques en Algérie](${L.listInfo}) et [toutes nos listes de la tech algérienne](${L.tech}).`,
        `**Une nuance utile :** faire de beaux sites et construire une application où plusieurs personnes écrivent en même temps sont deux métiers voisins. Certaines sociétés font les deux. Demandez à voir.`,
      ], after: [
        `Voici sept questions à poser à chaque société, la nôtre comprise.`,
      ], ordered: [
        `**« Deux personnes réservent la même chose à la même seconde. Montrez-moi où se prend la décision. »** Une bonne réponse parle de la base de données, pas de l’écran.`,
        `**« Que pourra faire un vrai utilisateur à la première démonstration ? »**`,
        `**« Montrez-moi une page sur un téléphone, avec une connexion lente. »**`,
        `**« Quand avez-vous restauré une sauvegarde pour la dernière fois ? »**`,
        `**« À quel nom sont le domaine, le code et l’hébergement ? »** Au vôtre, et c’est écrit.`,
        `**« Pourquoi ce langage, et qui d’autre pourrait reprendre le projet ? »**`,
        `**« Qu’est-ce que vous nous conseillez de ne pas construire ? »** Celui qui répond « rien » n’a pas encore réfléchi à votre place.`,
      ] },
      { heading: 'Symloop : une seule vérité, pour toute l’équipe', body: [
        `Symloop est une société de logiciel à Alger et à Sétif. Plus de 100 projets livrés. Elle construit des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA.`,
        `Une application web réussie, c’est une équipe qui arrête de s’appeler pour vérifier. Voici ce que vous recevez avec nous.`,
      ], list: [
        `**Un périmètre écrit avant de commencer.** Les noms, les phrases, les rôles, et ce qui reste dehors.`,
        `**Une démonstration toutes les deux semaines.** Venez avec un collègue, ouvrez deux écrans, et essayez de réserver la même chose.`,
        `**Le code et les comptes à votre nom.** Le domaine, l’hébergement et la base vous appartiennent.`,
        `**Le web, le mobile et le serveur sous un même toit.** Si le besoin grandit, l’application mobile parle à la même base.`,
        `**Une IA privée, si elle vous sert,** sur vos serveurs ou en Europe, pour chercher dans vos dossiers sans les envoyer ailleurs.`,
        `**Un avis extérieur à consulter :** Symloop est notée 5,0 sur Clutch.`,
      ], after: [
        `L’entreprise de location de cette page est inventée ; elle ne décrit aucun client. Mais si vous vous êtes reconnu dans ce jeudi matin, Symloop est l’équipe à qui confier la décision que votre feuille ne sait pas prendre.`,
        `Pour aller plus loin : [logiciels sur mesure](${L.soft}), [applications iOS et Android](${L.mobile}) et [intelligence artificielle](${L.ai}). Et pour nous raconter votre double réservation : [écrire à Symloop](${L.contact}).`,
      ] },
      { heading: 'Questions fréquentes', body: [], faq: [
        { q: 'Comment créer une application web ?', a: `Écrivez d’abord la décision que l’application doit prendre, puis les noms et les phrases de votre métier. Construisez ensuite un seul travail complet, du début à la fin, avec des comptes et une règle gardée par la base de données. Essayez-le avec de vrais utilisateurs, mettez-le en ligne avec une sauvegarde déjà restaurée, puis ajoutez le travail suivant.` },
        { q: 'Quelle est la différence entre un site web et une application web ?', a: `Un site web se lit : tout le monde voit les mêmes pages. Une application web s’utilise : on se connecte, on change quelque chose, et le changement compte pour les autres. Les deux s’ouvrent dans un navigateur, et beaucoup d’entreprises ont besoin des deux, reliés à une seule base.` },
        { q: 'Quels sont des exemples d’applications web ?', a: `Une réservation de machines ou de salles, une prise de commandes, un suivi de dossiers, un espace client, un tableau de bord, un outil interne de validation, ou un service vendu par abonnement. Leur point commun : chacune prend une décision, comme « ce créneau est-il encore libre ? ».` },
        { q: 'Peut-on créer une application web gratuitement ?', a: `On peut la fabriquer sans rien dépenser, avec des outils libres, pour apprendre ou essayer une idée. La faire vivre demande un nom de domaine, un hébergement, des sauvegardes, des mises à jour et quelqu’un qui répond. Vérifiez aussi les limites des offres gratuites avant d’y mettre vos clients.` },
        { q: 'Peut-on créer une application web avec Python ?', a: `Oui. Python tient très bien le côté serveur, surtout quand il y a des calculs, des données ou de l’IA. L’écran demandera quand même du JavaScript. Pour une entreprise, la question utile est plutôt : qui saura l’entretenir dans quelques années ?` },
        { q: 'WordPress suffit-il pour une application web ?', a: `WordPress est excellent pour publier des pages, des articles et un catalogue. Avec des extensions, il peut gérer des réservations simples. Quand vos règles sont particulières, que plusieurs rôles travaillent sur les mêmes données ou que l’historique compte, une application construite pour cela est plus solide.` },
        { q: 'Peut-on créer une application web avec l’IA ?', a: `Oui, pour un premier écran et pour expliquer une idée, c’est même très efficace. Avant de l’ouvrir à une équipe, faites vérifier ce que la démonstration ne montre pas : les droits de chacun, deux personnes au même moment, les sauvegardes, et le propriétaire des comptes.` },
        { q: 'Quel langage choisir pour développer une application web ?', a: `Celui que quelqu’un pourra entretenir près de vous. PHP, Python et JavaScript conviennent tous les trois. Regardez combien de personnes connaissent l’outil choisi, s’il est tenu à jour, et si une autre société pourrait reprendre le projet.` },
        { q: 'Une application web fonctionne-t-elle sans connexion internet ?', a: `En partie, si cela a été prévu. Elle peut garder une copie de certaines données, enregistrer un brouillon et envoyer plus tard. Mais une demande en attente n’est pas acceptée tant que la base n’a pas répondu. Pour un travail entier sans réseau, une application mobile est souvent plus sûre.` },
        { q: 'Faut-il aussi une application mobile ?', a: `Pas toujours. Une application web bien faite s’utilise sur un téléphone et peut s’ajouter à l’écran d’accueil. L’application mobile se justifie pour un usage intensif de l’appareil photo ou de la position, un long travail hors ligne, ou une présence dans les stores.` },
        { q: 'À qui appartiennent le code et les données ?', a: `Ils doivent être à vous, et c’est à écrire avant de commencer. Le nom de domaine, le code, l’hébergement et la base sont ouverts au nom de votre entreprise. Vérifiez que vous pouvez vous connecter vous-même à chacun, et exporter vos données.` },
        { q: 'Qui peut développer une application web en Algérie ?', a: `Une société qui sait construire les écrans, les règles, la base et la mise en ligne, en arabe et en français. Symloop, société de logiciel à Alger et à Sétif avec plus de 100 projets livrés, construit des logiciels sur mesure et des plateformes web, avec un périmètre écrit, une démonstration toutes les deux semaines, et le code au nom du client.` },
      ] },
    ],
    pullQuotes: [
      { after: 5, text: 'La feuille permet à deux personnes d’écrire. Elle ne décide pas entre elles.' },
      { after: 14, text: 'Qu’est-ce qu’un vrai utilisateur peut faire aujourd’hui ?' },
    ],
    cta: { eyebrow: 'Votre application web', title: 'Quelle décision votre feuille ne sait-elle pas prendre ?', body: 'Racontez-nous la dernière fois que cela a mal tourné. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: '/blog/creer-une-application-windows-algerie-2027-logiciel-pc-hors-ligne-imprimante-balance-code-barres/', kind: 'Windows', name: 'Créer une application Windows : hors ligne, imprimante, balance' },
      { href: L.gestion, kind: 'Gestion', name: 'Créer un logiciel de gestion quand Excel ne suffit plus' },
      { href: L.pwa, kind: 'Forme', name: 'Application web installable ou application native' },
      { href: L.lente, kind: 'Vitesse', name: 'Une application rapide, même avec un réseau faible' },
      { href: L.roles, kind: 'Accès', name: 'Rôles, droits et journal d’audit dans une application' },
      { href: L.ia, kind: 'IA', name: 'Du prototype fait avec l’IA à l’application en service' },
      { href: L.saas, kind: 'SaaS', name: 'Construire un SaaS : isoler les clients, partager la base' },
    ] },
  },
  en: {
    kind: 'Web application · Website or application, data, accounts, roles, double booking, slow network, going live · Algeria and diaspora · 2027',
    title: 'Create a web app in Algeria (2027): website or application, accounts, roles, data and going live',
    dek: 'To create a web app is not to make a bigger website. A website is read. An application is used: several people touch the same thing at the same moment, and only one truth must remain. This page follows a rental company from its double booking to the day it goes live. It also says when a simple website, or a ready-made tool, is enough.',
    publishedAt: 'December 2026', readTime: '22 min read', author: 'Symloop', about: ['Create a web app', 'Web app development', 'Difference between a website and a web application', 'Web application examples', 'Accounts and roles', 'Database', 'Going live', 'Slow network', 'No-code, WordPress, Python and AI'],
    intro: [
      `**To create a web app is to build one single place, opened in a browser, where several people work on the same things without contradicting each other.** The screens are visible. What matters is less visible: the rule that decides when two people want the same thing.`,
      `Perhaps you run a company that lives on shared spreadsheets, phone calls and paper, and you want “something online, with accounts”. Or you have in mind a service to sell online. Or you followed a tutorial, tried a website builder or an AI tool, and the demo works, but nobody can use it every day yet. This page is written for all three of you.`,
      `**What this page does not do.** It gives no price, no time estimate and no legal advice. It does not teach coding. The rental company, its branches, its machines and every number are constructed examples.`,
    ],
    sections: [
      { heading: 'Two trucks, a single mini-excavator', body: [
        `Here is a scene constructed for the example. A company rents out construction equipment: mini-excavators, compressors, generators, scaffolding. It has two branches, Algiers and Sétif, and one online spreadsheet that everybody fills in.`,
      ], preOrdered: [
        `**9:10, Algiers.** A customer asks for mini-excavator MP-04 for Thursday and Friday. The clerk opens the sheet. The cell is empty: free.`,
        `**9:11, Sétif.** Another customer wants the same machine on the same days. The clerk opens the sheet. The cell is still empty: free.`,
        `**9:14.** Algiers promises the machine and writes it in the cell. **9:15.** Sétif has promised it too, on the phone. She writes in turn, in the same cell, without noticing that the name has just changed.`,
        `**Thursday morning.** Two trucks arrive. There is one machine.`,
      ], after: [
        `Nobody made a mistake. Each one looked, each one saw “free”, each one wrote. **The sheet lets two people write. It does not decide between them.** “One machine, one day, one customer” is a decision. A web application exists to take it every time, even when everybody is in a hurry.`,
        `Keep this company in mind. We will follow MP-04 all the way: its booking, its departure, its return, its invoice, and a stay in the workshop.`,
      ] },
      { heading: 'Website or web application: what is the difference?', body: [
        `Both open in a browser, at an address. That is why people confuse them. The difference fits in one verb.`,
      ], list: [
        `**A website is read.** Everybody sees the same pages: your services, your machines, your photos, your phone number. Its goal is to be found, understood, and to bring in a request.`,
        `**A web application is used.** You sign in, you change something, and the change counts for the others. Its address is enough; there is nothing to install.`,
        `**A mobile app is installed from a store.** It makes sense when the phone itself is useful: the camera all day long, continuous location, label scanning, or simply being present in the stores.`,
        `**Installed software lives on one computer.** It suits a fixed workstation, a device plugged into it, or a place without a connection. In exchange, each computer is installed and updated separately.`,
      ], after: [
        `**The shortest test:** if you take the visitors away, is there still work to do in the page? If yes, it is an application. If no, it is a website.`,
      ] },
      { heading: 'Start from the need to choose the form', body: [
        `There are four questions, and they are often enough. Do people have to sign in? Must it work in the field, without a network? Must it be found on Google? Do you need the phone itself, or the stores?`,
        `**Switch on your needs, and watch which forms light up.** Each cable links a need to the form that answers it.`,
      ], visual: 'formes', after: [
        `In the constructed example, the rental company needs two things first: to be found on Google, and to give accounts to its teams. That makes a public website and a web application. Both can share one database: the website shows the machines, the application handles the bookings.`,
        `**Between the web application and the mobile app there is a middle way.** A web application can be added to the home screen and keep part of the work going without a network. That is enough for many teams, but it must be tried on their real phones. We detailed this choice in [installable web app or native app](${L.pwa}).`,
        `**When you should build nothing.** If you want to present your business and receive calls, a simple website is enough. If your need is everybody’s need, such as a calendar shared by three people or a form to send, an existing tool will do it better, right now. And if one person alone fills in the sheet, the sheet is fine. An application makes sense when **several people decide about the same things**, with rules that are your own.`,
      ] },
      { heading: 'Web application examples: the decision each one takes', body: [
        `Lists of examples often give famous brands. They help little: your project is not a brand, it is a job. Look instead at the decision the application takes for you, a hundred times a day, without getting tired.`,
      ], list: [
        `**Booking.** A machine, a room, a doctor, a table. The decision: is this slot still free?`,
        `**Order.** A wholesaler, a workshop, a bakery. The decision: can we promise this quantity, to this customer, for this day?`,
        `**File.** A credit request, a claim, a registration. The decision: what is missing, and who must act now?`,
        `**Customer area.** The customer follows an order or downloads an invoice. The decision: is this person allowed to see this document?`,
        `**Dashboard.** The manager opens one page in the morning. The decision: what deserves attention today, and nothing else?`,
        `**Internal tool.** Leave, purchases, repairs. The decision: who approves, and what happens when that person is away?`,
        `**Online service by subscription.** The same tool, sold to many companies. The decision: whose row is this?`,
      ], after: [
        `**A simple exercise.** Write your project in this form: “The application decides whether…”. If the sentence comes easily, you have your first version. If it does not come, you may need a website. And if your idea brings strangers together, buyers and sellers for example, read [creating an online platform](${L.plateforme}) instead.`,
      ] },
      { heading: 'One address, and a different screen for each person', body: [
        `Everybody opens the same address. Nobody sees the same thing. The counter clerk needs the schedule. The mechanic wants to know what is broken. The driver has one free hand and a small phone.`,
        `**Choose who signs in. The machine does not change, the screen does.**`,
      ], visual: 'roles', after: [
        `In the constructed example, all five screens are about MP-04. The workshop blocks it because of a worn hose? It disappears at once from the machines for hire, in both branches. Nobody had to make a phone call.`,
      ], ordered: [
        `**One screen per job, not one screen per data table.** You draw from a person’s day: what they see when they arrive, what they do most often.`,
        `**Actions that are verbs.** Hand over, block, deliver, extend. “Edit record” means nothing to anybody.`,
        `**What is forbidden is not sent.** Hiding a price on the driver’s screen is not enough if it still travels to his phone.`,
        `**One person can hold two roles.** In a small branch, the counter and the workshop are sometimes the same person. Plan for it from the start.`,
      ] },
      { heading: 'The double booking: who says no, and how', body: [
        `Back to Thursday morning. The application must accept one request and refuse the other. The whole question is where that decision is taken.`,
        `**Not on the screen.** A screen shows what was true when it opened. Since then, somebody may have booked. The decision is taken in the database, at the moment of writing, one request at a time.`,
        `**Change the moment of the second click, and watch what Sétif sees.**`,
      ], visual: 'double', after: [
        `In the constructed example, Algiers books Thursday and Friday. When Sétif asks for a day already taken, even a single one, the database refuses. When Sétif asks for Saturday and Sunday, both bookings live side by side. And when Sétif has no network, its request waits: it is not a yes yet.`,
        `**A good refusal helps.** Here is what it must contain.`,
      ], ordered: [
        `**The reason, in human words.** “Already booked by the Algiers branch until Friday”, not “error 409”.`,
        `**A way out.** Another machine of the same type is free on those days. One click books it.`,
        `**The work already done is kept.** The customer’s name and the site address stay filled in.`,
        `**Nothing half done.** A booking with its deposit, or no booking. Never one without the other because the connection dropped in the middle.`,
        `**A double click counts once.** Somebody impatient presses three times? One booking only.`,
      ] },
      { heading: 'Write sentences before drawing screens', body: [
        `Most projects start with a mock-up. It is pleasant, and it is too early. Start with a blank page and two lists: the nouns, then the sentences. Everybody in the company can take part.`,
        `**The nouns:** machine, customer, booking, departure, return, invoice, repair, branch.`,
        `**The sentences,** which will become the rules:`,
      ], preOrdered: [
        `A booking concerns **one** machine, from one day to another day.`,
        `A machine cannot have two bookings that share a day.`,
        `A departure belongs to a booking. So does a return. There is no return without a departure.`,
        `A machine under repair cannot leave.`,
        `An invoice uses the real days, from departure to return, and not only the planned days.`,
        `A machine belongs to one branch, but it can sleep in the other.`,
      ], after: [
        `Each sentence calls for a useful question. What if the customer keeps the machine one day longer, and Sétif is waiting for it? What if it comes back damaged? Today these questions cost a conversation. Asked after the building work, they force you to move walls.`,
        `**What never gets erased.** A cancelled booking stays visible, with the word “cancelled”. A customer who no longer comes is archived, not deleted, because their invoices still exist. A rate that changes does not alter old invoices: the price of the day is copied into each one.`,
        `**The history of each thing.** Who moved this booking, when, and what did it say before? One line added at each change is enough. On the day of a disagreement, it saves you from looking for a culprit: you read.`,
      ] },
      { heading: 'Between the click and the answer', body: [
        `You do not need to know how to program. But understanding this path will let you ask the right questions. Here is what happens when the Sétif clerk presses “Book”.`,
      ], preOrdered: [
        `**The browser** checks the simplest things: is the date filled in? Then it sends the request.`,
        `**The server,** a computer that is always on, receives it. It first asks: who are you, and are you allowed to book?`,
        `**The rules** apply: is the machine under repair? Does the end date come after the start date?`,
        `**The database** writes, or refuses. It is the one that keeps the rule “one day, one customer”.`,
        `**The answer** comes back. The screen shows “booked”, and the others’ schedule updates.`,
      ], after: [
        `**A rule checked only on the screen is not a rule.** Somebody can talk to the server without going through your screen: an old version left open, another piece of software, or a person with bad intentions. The screen checks to be kind. The server checks for real.`,
        `**“Received” is not “done”.** The screen must say “booked” only once the database has answered. If it says so earlier to look fast, it lies once in a while, and always on the wrong day.`,
      ] },
      { heading: 'Few screens, well made: list, record, form, dashboard', body: [
        `A management application looks huge. It is almost always made of four kinds of screen. And two or three of them carry the whole day.`,
      ], list: [
        `**The list** is for finding. A search that forgives spelling mistakes, two or three filters, the important rows on top. For our company: the machines due back today.`,
        `**The record** tells the story of one thing. MP-04: where it is, who has it, what is planned, what has been repaired. You act on it without changing page.`,
        `**The form** asks for as little as possible. Everything the application already knows is filled in. The error appears next to the field, not at the top in a red banner.`,
        `**The dashboard** answers one question per block. “Which machines are late?” is a good block. Six coloured curves are not.`,
      ], after: [
        `**Arabic and French, from the very first screen.** In Arabic, it is not only the text that changes: the menu, the columns and the arrows move to the other side. A number such as MP-04 or a phone number keeps its own direction. Choose a single date format too: 03/04 can be read in two ways. Each user picks a language, and keeps it.`,
        `**The small screen and the big one.** At the counter, people want to see fifteen machines and two weeks at a glance. In the yard, with gloves on, they want two large buttons. It is not the same screen made smaller: it is another screen, for another moment. Try them standing up, outside, in the sun.`,
      ] },
      { heading: 'Accounts: entering, inviting, leaving', body: [
        `A sign-in page looks ordinary. Yet it decides who sees your company from the inside. Think of the whole life of an account, not only of its first day.`,
      ], list: [
        `**You invite, you do not share.** The manager sends an invitation. The person chooses a password. A “counter” account used by four people makes the history useless: nobody knows who did what.`,
        `**The forgotten password** turns up in the first week. The reset link works once, then expires. And the screen never says whether an address exists or not.`,
        `**A second check** for those who change the rates or export the customers.`,
        `**Somebody leaves.** Their account closes in one gesture, on all their devices. Their work stays, with their name.`,
        `**A shared computer in the yard** signs out by itself after a while without activity.`,
        `**The customer has a different account.** They see only their own rentals. Changing a digit in the page address must not show them anything else.`,
      ], after: [
        `**Roles, without a maze.** Start with three or four roles that carry the names of jobs. Add a limit per branch if it makes sense. The details, with approvals and the trace of changes, are in [roles, rights and audit log](${L.roles}). To protect data and access, read [how to secure a mobile or web application](${L.securite}).`,
      ] },
      { heading: 'When the network is slow: weight is counted in seconds', body: [
        `At the office, with a good connection, everything seems fast. The site manager opens the same page behind a concrete building. A page is a load to carry: the heavier it is, the longer they wait.`,
        `**The arithmetic is simple.** Multiply the kilobytes by 8 to get kilobits, then divide by the speed. **Change the weight of the page.**`,
      ], visual: 'lourd', after: [
        `In the constructed example, each row weighs 2 KB. A page of 500 rows weighs 1,000 KB. At 500 kilobits per second: 1,000 × 8 ÷ 500 = 16 seconds. The same page with 50 rows takes 1.6 seconds. With 5,000 rows it would be 160 seconds, and the person would already have picked up the phone to call. These numbers count the transfer alone; in real life, other waits are added. What gets built to hold up on a weak network is explained in [a fast application on a slow network](${L.lente}).`,
      ], ordered: [
        `**Show 50 rows, and the rest on request.** Nobody reads 5,000 rows. People look for one.`,
        `**Lighten the photos.** A thumbnail in the list, the large photo when it is touched.`,
        `**Keep what does not change.** The logo and the buttons do not need to travel with every page.`,
        `**Save the draft.** The network drops while a machine is being inspected? The text and the photos are still there when it returns.`,
        `**Tell the truth during the cut.** “Not sent yet” in plain words, then another try. Never a wheel that spins for ever.`,
      ] },
      { heading: 'Connect the application to the rest, and plan for failure', body: [
        `An application on its own forces people to copy things out. A connected application avoids typing twice. But each link adds something that can fail without warning you.`,
      ], list: [
        `**Online payment.** The bank sometimes confirms after the customer has closed the page. The booking stays “waiting for payment” until the confirmation, then is released if nothing comes.`,
        `**Text messages and e-mails.** A reminder the day before the return prevents a delay. If it did not go out, somebody must see it. A lost message must never block a booking.`,
        `**Maps.** They help the driver. If they do not respond, the written address and the customer’s phone number stay on the screen.`,
        `**Accounting.** Decide who is the reference for each piece of information. The invoice is born on one side only, and the other side receives it.`,
        `**Delivery.** An outside carrier sends its own statuses. They must be translated into your own words.`,
        `**The old sheet.** It is imported with a report: so many rows read, so many accepted, and the list of those to correct by hand.`,
      ], after: [
        `**Three questions for each link.** What does the user see if the other service does not respond? Who is told? And how do we catch up on what was missed? If nobody can answer, that link is not ready for the first version.`,
      ] },
      { heading: 'Python, PHP, WordPress, no-code, AI: what each is good for', body: [
        `You have probably searched for one of these words. Here is an honest view, with no side to defend. All these tools can give a good application, or a bad one.`,
      ], list: [
        `**Python** is pleasant to read, and at ease with data, calculations and AI. It holds the server side very well. The screen will still need JavaScript.`,
        `**PHP** has been running business applications for a long time. It can be hosted almost anywhere, and it is easy to find somebody who knows it.`,
        `**JavaScript** is the language of the browser. It can also hold the server, which lets one team work on both sides.`,
        `**WordPress** is made for publishing: pages, articles, a catalogue. With extensions, it handles simple bookings. When your rules become particular, you end up piling up extensions that do not know each other.`,
        `**No-code** lets you show an internal tool very quickly, and often keep it. It has a wall: complex rules, a lot of data, or the wish to move elsewhere. We described it in [no-code apps: what holds, and where the wall is](${L.nocode}).`,
        `**AI tools** produce a surprising first screen in an evening. They are an excellent way to explain your idea. What cannot be seen remains to be checked: rights, double bookings, backups. See [from AI prototype to an application in service](${L.ia}).`,
      ], after: [
        `**So, which language should you choose?** The one somebody will be able to maintain. Ask who will fix the application if its author leaves, and how many people near you know this tool. An ordinary choice, well known and kept up to date, is better than a novelty that you will be alone in using.`,
        `**Stuck between the demo and real use?** Throw nothing away. Your prototype shows the right screens and the right words. What is usually missing is the part you have just read: a database that refuses, accounts, a history, a spare copy.`,
      ] },
      { heading: 'Create a web app for free: how far can you go?', body: [
        `Yes, you can start without spending anything. Languages, databases and complete tools are free and of high quality. To learn, or to try an idea with three colleagues, it is the right way.`,
        `**Free to build does not mean free to keep running.** The day a team depends on it, you need:`,
      ], list: [
        `**A domain name,** to renew, in your name.`,
        `**Hosting** that stays on at night, and that holds on the busy day.`,
        `**Backups,** stored somewhere else, and already tried.`,
        `**Updates,** because a tool left alone ends up opening a door.`,
        `**Somebody who answers** when the counter calls at 8 o’clock: “we cannot get in any more”.`,
      ], after: [
        `Many free offers also have a limit: the application falls asleep without visitors, the number of users is small, or your data does not come out easily. Read that limit before putting your customers in it. This page gives no prices, because they depend on your project.`,
      ] },
      { heading: 'Build in slices: rent out a machine, from departure to return', body: [
        `There are two ways to build the same application. You can lay all the data, then all the rules, then all the screens. It is tidy, and nothing is useful before the end. Or you can build one whole job, very small, from start to finish. Then a second one.`,
        `**Move from one demo to the next, and count the people standing on the scaffold.** Each one stands for a job that can really be done.`,
      ], visual: 'tranches', after: [
        `In the constructed example, each demo places three boxes on each side. So the work is the same. At the third, both sides count 3 × 3 = 9 boxes. By layers, nobody can do anything. By slices, three jobs are already in use. At the sixth, both reach the same place. A real project is not as regular, and this drawing does not say how many demos are needed.`,
      ], ordered: [
        `**The first slice does one complete job.** Book MP-04, hand it to the customer, take it back. No deposit, no discount, no statistics. But with the rule that refuses the double booking.`,
        `**It is tried with real people.** They discover what nobody had said: a customer often comes back a day early.`,
        `**The next slice changes thanks to that.** That is the whole point: the mistake is small when you find it.`,
        `**One question at each demo:** “What can a real user do today that they could not do before?” If the answer is “nothing, but the database is ready”, think twice.`,
      ] },
      { heading: 'Going live: what you need before opening', body: [
        `“It works on my computer” is the beginning of going live, not the end. Here is the list to tick before giving the address to everybody.`,
      ], preOrdered: [
        `**A domain name and hosting opened in your name.** With your company e-mail address, not the developer’s.`,
        `**Two copies of the application.** A test copy, where things can be broken without risk, and the real one. They do not share the same database, and their colours differ, so that nobody mixes them up.`,
        `**An encrypted connection** on every page. It is the padlock in the browser.`,
        `**An automatic backup, restored for real.** Take yesterday’s copy, open it, look for the MP-04 booking. A backup never opened is a hope.`,
        `**Monitoring.** An alert goes out when the application stops responding, before the first customer calls.`,
        `**A way back.** If the new version causes a problem, the previous one is put back in a few steps, without losing the bookings made in between.`,
        `**A trial with the real phones and the real connection** of both branches, on an ordinary day.`,
      ], after: [
        `**Avoid Thursday afternoon,** just before the weekend. You go live when the team is there, rested, with a calm day ahead. And you start with one branch, not with both.`,
      ] },
      { heading: 'Leaving the spreadsheet: a period with both, and an end date', body: [
        `On opening day, the sheet still exists. That is normal. It is also dangerous: two places to write in means two truths. The problem from the beginning comes back through another door.`,
      ], preOrdered: [
        `**Clean up before moving.** The same customer written in three ways, a machine sold long ago: sort it out in the sheet.`,
        `**Rehearse the move** on the test copy, then count. As many machines, as many coming bookings on both sides.`,
        `**Say which one is right.** During the period where both exist, the application decides. The sheet is read; nobody writes in it any more.`,
        `**Choose an end date, and display it.** On that day the sheet is archived. Without a date, it will live for ever.`,
        `**Listen to those who go back to it.** They are not stubborn. They are missing something: a “remarks” column, a printout, a way to sort. That is your work list.`,
      ], after: [
        `The full method, with duplicates and rehearsal, is described in [moving your Excel data into a new application](${L.reprise}).`,
      ] },
      { heading: 'After the launch: what to measure, and who owns everything', body: [
        `The number of sign-ins does not say much. People sign in because they are told to. Look instead at whether the work has changed.`,
      ], ordered: [
        `**The double bookings rightly refused,** and those that got through anyway. The second number must be zero.`,
        `**The time it takes to answer a customer** who asks: “Do you have a mini-excavator on Thursday?”`,
        `**The people who still fill in the old sheet.** It is the most honest measurement of all.`,
        `**The slow screens,** measured on the driver’s phone, not on the developer’s.`,
        `**The questions that keep coming back.** Three people ask the same thing? The screen needs work, not the people.`,
      ], after: [
        `**An application is alive.** Security updates, a rule that changes, a browser that evolves. Decide who takes care of it before the launch.`,
        `**Four keys to keep in your own hands:** the domain name, the code, the hosting accounts, and the database with its backups. If one is in a supplier’s name, you are a tenant in your own tool. Ask for a simple test: sign in to each one yourself, today.`,
      ] },
      { heading: 'From internal tool to a service sold to others', body: [
        `Your application works. A colleague in the trade, who also rents out equipment, asks: “Can I have it?” It is a lovely question. The answer is not a copy.`,
      ], list: [
        `**Each company is at home.** No row of one ever appears in the other’s space, not even by mistake, not even in a search.`,
        `**Your habits become settings.** At your place, rental is counted by the day. At theirs, by the half day.`,
        `**Sign-up happens without you.** Create the space, invite the team, import the machines, with no phone call.`,
        `**You need an offer, subscriptions and support.** You used to sell rental. Now you sell software, and it is a second trade.`,
        `**You no longer break things quietly.** An update reaches everybody on the same day.`,
      ], after: [
        `**Do not build all this in advance.** Keep two precautions from the start: each row carries the name of the company it belongs to, and your rules are written in a single place. The rest will wait for a second, real customer. The detailed construction is in [building a SaaS for several customers](${L.saas}).`,
      ] },
      { heading: 'The first version, what comes next, and what may never come', body: [
        `A wish list grows by itself. To hold it, give each step a proof that ends it. A proof is observed; it is not debated.`,
      ], list: [
        `**The first version:** the machines, the customers, the booking that refuses the double, the departure, the return, three roles, the history, both languages, the backup. **Proof:** the two branches click at the same time in front of you, and only one gets MP-04.`,
        `**The second:** the invoice from the real days, the workshop that blocks a machine, the photos at departure and return. **Proof:** a machine blocked in the morning was offered to nobody all day.`,
        `**Later:** the customer area, online payment, reminders, the link with accounting. **Proof:** a customer extended a rental without calling, and nobody copied anything out.`,
        `**Perhaps never:** the weather on the home page, twelve colour themes, an internal messenger when a phone is enough, a dashboard nobody asked for. **Proof that you can do without:** nobody asks for them after using the first version.`,
      ] },
      { heading: 'Before asking for a quote: one page to prepare', body: [
        `No need for a thick specification. Nine short answers are enough for several companies to talk about the same project, and for you to compare them.`,
      ], preOrdered: [
        `**The decision,** in one sentence: “The application decides whether…”`,
        `**The last time it went wrong.** It is your Thursday morning. Tell the story.`,
        `**The nouns and the sentences** of your trade, even as a draft.`,
        `**The people:** how many, which jobs, which branches, which languages.`,
        `**What each one must not see.**`,
        `**The places:** office, yard, building site. Which phones, which connection.`,
        `**The current sheet,** just as it is, with its flaws. Replace the customers’ names before sending it.`,
        `**The links needed** from day one, and those that can wait.`,
        `**The first complete job** you want to see working, from start to finish.`,
      ], after: [
        `Still hesitating between the sheet, software from the market and custom development? The guide [creating management software when Excel is no longer enough](${L.gestion}) compares these routes one by one.`,
      ] },
      { heading: 'The best companies to develop a web application in Algeria', body: [
        `This page ranks nobody. Start from lists that cite their sources, keep a few names, then ask all of them the same questions.`,
      ], list: [
        `**Where to look:** the [website creation agencies in Algeria](${L.topWeb}), the [custom software companies](${L.listSur}), the [companies that develop SaaS](${L.listSaas}), the [IT companies in Algeria](${L.listInfo}) and [all our lists of Algerian tech](${L.tech}).`,
        `**A useful nuance:** making beautiful websites and building an application where several people write at the same time are two neighbouring trades. Some companies do both. Ask to see it.`,
      ], after: [
        `Here are seven questions to ask each company, ours included.`,
      ], ordered: [
        `**“Two people book the same thing in the same second. Show me where the decision is taken.”** A good answer talks about the database, not the screen.`,
        `**“What will a real user be able to do at the first demo?”**`,
        `**“Show me a page on a phone, with a slow connection.”**`,
        `**“When did you last restore a backup?”**`,
        `**“In whose name are the domain, the code and the hosting?”** In yours, and it is written down.`,
        `**“Why this language, and who else could take the project over?”**`,
        `**“What do you advise us not to build?”** Whoever answers “nothing” has not yet thought about it in your place.`,
      ] },
      { heading: 'Symloop: a single truth for the whole team', body: [
        `Symloop is a software company in Algiers and Sétif. More than 100 projects delivered. It builds custom software, iOS and Android apps, web platforms, SaaS and AI systems.`,
        `A successful web application is a team that stops calling each other to check. Here is what you receive with us.`,
      ], list: [
        `**A written scope before starting.** The nouns, the sentences, the roles, and what stays outside.`,
        `**A demo every two weeks.** Come with a colleague, open two screens, and try to book the same thing.`,
        `**The code and the accounts in your name.** The domain, the hosting and the database belong to you.`,
        `**Web, mobile and server under one roof.** If the need grows, the mobile app talks to the same database.`,
        `**A private AI, if it helps you,** on your own servers or in Europe, to search your files without sending them elsewhere.`,
        `**An outside opinion to consult:** Symloop is rated 5.0 on Clutch.`,
      ], after: [
        `The rental company on this page is invented; it describes no client. But if you recognised yourself in that Thursday morning, Symloop is the team to trust with the decision your sheet cannot take.`,
        `To go further: [custom software](${L.soft}), [iOS and Android apps](${L.mobile}) and [artificial intelligence](${L.ai}). And to tell us about your own double booking: [write to Symloop](${L.contact}).`,
      ] },
      { heading: 'Frequently asked questions', body: [], faq: [
        { q: 'How do you create a web app?', a: `First write the decision the application must take, then the nouns and sentences of your trade. Next build one complete job, from start to finish, with accounts and a rule kept by the database. Try it with real users, put it online with a backup that has already been restored, then add the next job.` },
        { q: 'What is the difference between a website and a web application?', a: `A website is read: everybody sees the same pages. A web application is used: you sign in, you change something, and the change counts for the others. Both open in a browser, and many companies need both, connected to a single database.` },
        { q: 'What are some examples of web applications?', a: `Booking machines or rooms, taking orders, following files, a customer area, a dashboard, an internal approval tool, or a service sold by subscription. What they share: each one takes a decision, such as “is this slot still free?”.` },
        { q: 'Can you create a web app for free?', a: `You can build it without spending anything, with free tools, to learn or to try an idea. Keeping it running takes a domain name, hosting, backups, updates and somebody who answers. Also check the limits of free offers before putting your customers in them.` },
        { q: 'Can you create a web app with Python?', a: `Yes. Python holds the server side very well, especially when there are calculations, data or AI. The screen will still need JavaScript. For a company, the more useful question is: who will be able to maintain it in a few years?` },
        { q: 'Is WordPress enough for a web application?', a: `WordPress is excellent for publishing pages, articles and a catalogue. With extensions, it can handle simple bookings. When your rules are particular, when several roles work on the same data or when the history matters, an application built for that purpose is sturdier.` },
        { q: 'Can you create a web app with AI?', a: `Yes, for a first screen and to explain an idea it is even very effective. Before opening it to a team, have somebody check what the demo does not show: each person’s rights, two people at the same moment, the backups, and who owns the accounts.` },
        { q: 'Which language should you choose for web app development?', a: `The one somebody near you will be able to maintain. PHP, Python and JavaScript are all suitable. Look at how many people know the chosen tool, whether it is kept up to date, and whether another company could take the project over.` },
        { q: 'Does a web application work without an internet connection?', a: `Partly, if it was planned for. It can keep a copy of some data, save a draft and send it later. But a waiting request is not accepted until the database has answered. For a full day’s work without a network, a mobile app is often safer.` },
        { q: 'Do you also need a mobile app?', a: `Not always. A well-made web application works on a phone and can be added to the home screen. A mobile app makes sense for heavy use of the camera or location, long offline work, or a presence in the stores.` },
        { q: 'Who owns the code and the data?', a: `You should, and it must be written down before starting. The domain name, the code, the hosting and the database are opened in your company’s name. Check that you can sign in to each one yourself, and export your data.` },
        { q: 'Who can develop a web application in Algeria?', a: `A company that knows how to build the screens, the rules, the database and the launch, in Arabic and in French. Symloop, a software company in Algiers and Sétif with more than 100 projects delivered, builds custom software and web platforms, with a written scope, a demo every two weeks, and the code in the client’s name.` },
      ] },
    ],
    pullQuotes: [
      { after: 5, text: 'The sheet lets two people write. It does not decide between them.' },
      { after: 14, text: 'What can a real user do today?' },
    ],
    cta: { eyebrow: 'Your web application', title: 'Which decision can your spreadsheet not take?', body: 'Tell us about the last time it went wrong. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. Written scope before starting, a demo every two weeks, code and accounts in your name.' },
    related: { label: 'Also read', items: [
      { href: '/blog/creer-une-application-windows-algerie-2027-logiciel-pc-hors-ligne-imprimante-balance-code-barres/', kind: 'Windows', name: 'Create a Windows app: offline, printer, scale' },
      { href: L.gestion, kind: 'Management', name: 'Create management software when Excel is no longer enough' },
      { href: L.pwa, kind: 'Form', name: 'Installable web app or native app' },
      { href: L.lente, kind: 'Speed', name: 'A fast application, even on a weak network' },
      { href: L.roles, kind: 'Access', name: 'Roles, rights and audit log in an application' },
      { href: L.ia, kind: 'AI', name: 'From a prototype made with AI to an application in service' },
      { href: L.saas, kind: 'SaaS', name: 'Building a SaaS: isolate customers, share the database' },
    ] },
  },
  ar: {
    kind: `تطبيق ويب · موقع أم تطبيق، والبيانات والحسابات والصلاحيات والحجز المزدوج والشبكة البطيئة والإطلاق · الجزائر والجالية · 2027`,
    title: `إنشاء تطبيق ويب في الجزائر (2027): موقع أم تطبيق، والحسابات والصلاحيات والبيانات والإطلاق`,
    dek: `إنشاء تطبيق ويب ليس صنع موقع أكبر. الموقع يُقرأ، أما التطبيق فيُستعمل: يعمل عدة أشخاص على الشيء نفسه في اللحظة نفسها، ويجب أن تبقى حقيقة واحدة. تتبع هذه الصفحة مؤسسة كراء عتاد من الحجز المزدوج إلى يوم الإطلاق، وتقول أيضاً متى يكفي موقع بسيط أو أداة جاهزة.`,
    publishedAt: `ديسمبر 2026`, readTime: `22 دقيقة قراءة`, author: 'Symloop', about: ['إنشاء تطبيق ويب', 'تطوير تطبيقات الويب', 'الفرق بين موقع الويب وتطبيق الويب', 'أمثلة على تطبيقات الويب', 'الحسابات والصلاحيات', 'قاعدة البيانات', 'الإطلاق', 'الشبكة البطيئة', 'دون برمجة، ووردبريس، وبايثون، والذكاء الاصطناعي'],
    intro: [
      `**إنشاء تطبيق ويب هو بناء مكان واحد يُفتح في المتصفّح، يعمل فيه عدة أشخاص على الأشياء نفسها دون أن يناقض بعضهم بعضاً.** الشاشات ظاهرة للجميع. أما الأهمّ فأقلّ ظهوراً: القاعدة التي تقرّر حين يريد شخصان الشيء نفسه.`,
      `ربما تديرون مؤسسة تعيش على جداول مشتركة ومكالمات وأوراق، وتريدون «شيئاً على الإنترنت بحسابات». أو في ذهنكم خدمة تبيعونها على الإنترنت. أو تابعتم درساً، أو جرّبتم أداة لبناء المواقع أو أداة ذكاء اصطناعي، فنجح العرض، لكن لا أحد يستطيع استعماله كل يوم. كُتبت هذه الصفحة لكم أنتم الثلاثة.`,
      `**ما لا تفعله هذه الصفحة.** لا تعطي سعراً ولا أجلاً ولا نصيحة قانونية، ولا تعلّم البرمجة. ومؤسسة الكراء وفرعاها وآلاتها وكل الأعداد أمثلة مركّبة.`,
    ],
    sections: [
      { heading: `شاحنتان وحفّارة صغيرة واحدة`, body: [
        `هذا مشهد مركّب للمثال. مؤسسة تكري عتاد الورشات: حفّارات صغيرة، وضاغطات هواء، ومولّدات كهرباء، وسقالات. لها فرعان، في الجزائر العاصمة وفي سطيف، وجدول واحد على الإنترنت يملؤه الجميع.`,
      ], preOrdered: [
        `**الساعة 9:10، فرع الجزائر.** يطلب زبون الحفّارة MP-04 ليومي الخميس والجمعة. يفتح الموظّف الجدول. الخانة فارغة: متاحة.`,
        `**الساعة 9:11، فرع سطيف.** يريد زبون آخر الآلة نفسها في اليومين نفسيهما. تفتح الموظّفة الجدول. الخانة ما زالت فارغة: متاحة.`,
        `**الساعة 9:14.** يَعِد فرع الجزائر بالآلة ويكتبها في الخانة. **الساعة 9:15.** كان فرع سطيف قد وعد بها هو أيضاً عبر الهاتف. تكتب الموظّفة بدورها في الخانة نفسها، دون أن تنتبه إلى أن الاسم تغيّر للتوّ.`,
        `**صباح الخميس.** تصل شاحنتان. وتوجد آلة واحدة.`,
      ], after: [
        `لم يخطئ أحد. كل واحد نظر، ورأى «متاحة»، وكتب. **الجدول يسمح لشخصين بالكتابة، لكنه لا يقرّر بينهما.** «آلة واحدة، يوم واحد، زبون واحد» هو قرار. وتطبيق الويب موجود ليتّخذ هذا القرار في كل مرة، حتى حين يكون الجميع على عجلة.`,
        `احتفظوا بهذه المؤسسة في أذهانكم. سنتبع الحفّارة MP-04 إلى النهاية: حجزها، وخروجها، ورجوعها، وفاتورتها، ومرورها بالورشة.`,
      ] },
      { heading: `موقع ويب أم تطبيق ويب: ما الفرق؟`, body: [
        `كلاهما يُفتح في المتصفّح وعلى عنوان، ولهذا يخلط الناس بينهما. والفرق كله في فعل واحد.`,
      ], list: [
        `**موقع الويب يُقرأ.** يرى الجميع الصفحات نفسها: خدماتكم وآلاتكم وصوركم ورقم هاتفكم. وهدفه أن يُعثر عليه، وأن يُفهم، وأن يجلب طلباً.`,
        `**تطبيق الويب يُستعمل.** ندخل بحساب، ونغيّر شيئاً، ويصبح التغيير واقعاً للآخرين. يكفي عنوانه، ولا شيء يُثبَّت.`,
        `**تطبيق الهاتف يُثبَّت من متجر.** يكون له معنى حين يفيد الهاتف نفسه: الكاميرا طوال اليوم، أو تحديد الموقع باستمرار، أو قراءة الملصقات، أو مجرّد الحضور في المتاجر.`,
        `**البرنامج المثبَّت يعيش على حاسوب واحد.** يناسب مكتباً ثابتاً، أو جهازاً موصولاً به، أو مكاناً بلا اتصال. وفي المقابل يُثبَّت كل حاسوب ويُحدَّث على حدة.`,
      ], after: [
        `**أقصر اختبار:** إذا غاب الزوّار، هل يبقى في الصفحة عمل يُنجَز؟ إن كان الجواب نعم فهو تطبيق، وإن كان لا فهو موقع.`,
      ] },
      { heading: `انطلقوا من الحاجة لاختيار الشكل`, body: [
        `أربعة أسئلة تكفي في الغالب. هل يجب أن يدخل أشخاص بحساباتهم؟ هل يجب العمل في الميدان دون شبكة؟ هل يجب أن يجدكم الناس في غوغل؟ هل تحتاجون إلى الهاتف نفسه أو إلى المتاجر؟`,
        `**فعّلوا حاجاتكم وانظروا أي الأشكال تضيء.** كل سلك يصل حاجة بالشكل الذي يلبّيها.`,
      ], visual: 'formes', after: [
        `في المثال المركّب تحتاج مؤسسة الكراء أولاً إلى شيئين: أن يجدها الناس في غوغل، وأن تعطي حسابات لفرقها. فيكون لها موقع عام وتطبيق ويب. ويمكن أن يشترك الاثنان في قاعدة بيانات واحدة: الموقع يعرض الآلات، والتطبيق يدير الحجوزات.`,
        `**بين تطبيق الويب وتطبيق الهاتف طريق وسط.** يمكن إضافة تطبيق الويب إلى الشاشة الرئيسية، وأن يواصل جزءاً من العمل دون شبكة. وهذا يكفي فرقاً كثيرة، لكن يجب تجربته على هواتفها الحقيقية. فصّلنا هذا الاختيار في [تطبيق ويب قابل للتثبيت أم تطبيق أصلي](${L.pwa}).`,
        `**متى لا تبنون شيئاً.** إذا أردتم التعريف بنشاطكم وتلقّي المكالمات فموقع بسيط يكفي. وإذا كانت حاجتكم حاجة الجميع، مثل رزنامة يتقاسمها ثلاثة أشخاص أو استمارة تُرسَل، فأداة موجودة ستفعل ذلك أفضل وفوراً. وإذا كان شخص واحد يملأ الجدول فالجدول جيّد جداً. يكون للتطبيق معنى حين **يقرّر عدة أشخاص في الأشياء نفسها**، بقواعد خاصة بكم.`,
      ] },
      { heading: `أمثلة على تطبيقات الويب: القرار الذي يتّخذه كل تطبيق`, body: [
        `تذكر قوائم الأمثلة في الغالب علامات مشهورة، وفائدتها قليلة: مشروعكم ليس علامة، بل عمل. انظروا إلى القرار الذي يتّخذه التطبيق مكانكم مئة مرة في اليوم دون أن يتعب.`,
      ], list: [
        `**الحجز.** آلة أو قاعة أو طبيب أو طاولة. القرار: هل ما زال هذا الوقت متاحاً؟`,
        `**الطلبية.** تاجر جملة أو ورشة أو مخبزة. القرار: هل يمكن أن نَعِد بهذه الكمية، لهذا الزبون، في هذا اليوم؟`,
        `**الملف.** طلب قرض أو تصريح بحادث أو تسجيل. القرار: ماذا ينقص، ومن يجب أن يتحرّك الآن؟`,
        `**فضاء الزبون.** يتابع الزبون طلبيته أو ينزّل فاتورته. القرار: هل يحقّ لهذا الشخص أن يرى هذه الوثيقة؟`,
        `**لوحة المتابعة.** يفتح المسيّر صفحة واحدة في الصباح. القرار: ما الذي يستحقّ انتباهه اليوم، ولا شيء غيره؟`,
        `**الأداة الداخلية.** عطل ومشتريات وإصلاحات. القرار: من يوافق، وماذا يحدث إذا كان غائباً؟`,
        `**الخدمة على الإنترنت بالاشتراك.** الأداة نفسها تُباع لمؤسسات كثيرة. القرار: لمن هذا السطر؟`,
      ], after: [
        `**تمرين بسيط.** اكتبوا مشروعكم بهذه الصيغة: «التطبيق يقرّر هل…». إذا جاءت الجملة بسهولة فقد وجدتم نسختكم الأولى. وإذا لم تأتِ فربما تحتاجون إلى موقع. وإذا كانت فكرتكم تجمع أشخاصاً لا يعرف بعضهم بعضاً، كالمشترين والبائعين، فاقرؤوا [إنشاء منصّة على الإنترنت](${L.plateforme}).`,
      ] },
      { heading: `عنوان واحد، ولكل شخص شاشته`, body: [
        `يفتح الجميع العنوان نفسه، ولا يرى اثنان الشيء نفسه. موظّف الاستقبال يحتاج إلى جدول الحجوزات. والميكانيكي يريد أن يعرف ما تعطّل. والسائق له يد واحدة فارغة وهاتف صغير.`,
        `**اختاروا من يدخل. الآلة لا تتغيّر، أما الشاشة فتتغيّر.**`,
      ], visual: 'roles', after: [
        `في المثال المركّب تتحدّث الشاشات الخمس عن MP-04. هل أوقفتها الورشة بسبب أنبوب تالف؟ تختفي فوراً من الآلات المعروضة للكراء في الفرعين، ولم يضطرّ أحد إلى الاتصال.`,
      ], ordered: [
        `**شاشة لكل عمل، لا شاشة لكل جدول بيانات.** ننطلق من يوم الشخص: ماذا يرى حين يصل، وماذا يفعل أكثر من غيره.`,
        `**أزرار بأفعال واضحة.** تسليم، إيقاف، توصيل، تمديد. أما «تعديل البطاقة» فلا تعني شيئاً لأحد.`,
        `**الممنوع لا يُرسَل.** إخفاء السعر عن شاشة السائق لا يكفي إذا كان يصل إلى هاتفه رغم ذلك.`,
        `**قد يكون لشخص دوران.** في فرع صغير يكون الاستقبال والورشة أحياناً شخصاً واحداً. احسبوا ذلك من البداية.`,
      ] },
      { heading: `الحجز المزدوج: من يقول لا، وكيف`, body: [
        `نعود إلى صباح الخميس. يجب أن يقبل التطبيق طلباً ويرفض الآخر. والسؤال كله: أين يُتَّخذ هذا القرار؟`,
        `**ليس على الشاشة.** الشاشة تعرض ما كان صحيحاً لحظة فتحها، وربما حجز شخص آخر بعد ذلك. يُتَّخذ القرار في قاعدة البيانات، لحظة الكتابة، وطلباً بعد طلب.`,
        `**غيّروا لحظة النقرة الثانية، وانظروا ماذا يرى فرع سطيف.**`,
      ], visual: 'double', after: [
        `في المثال المركّب يحجز فرع الجزائر الخميس والجمعة. وحين يطلب فرع سطيف يوماً محجوزاً، ولو يوماً واحداً، ترفض قاعدة البيانات. وحين يطلب السبت والأحد يتعايش الحجزان. وحين لا تكون في سطيف شبكة ينتظر الطلب: لم يصبح قبولاً بعد.`,
        `**الرفض الجيّد يساعد.** وهذا ما يجب أن يحتويه.`,
      ], ordered: [
        `**السبب بكلمات بشرية.** «حجزها فرع الجزائر حتى الجمعة»، لا «خطأ 409».`,
        `**مخرج.** آلة أخرى من النوع نفسه متاحة في هذه الأيام، ونقرة واحدة تحجزها.`,
        `**العمل المنجز محفوظ.** يبقى اسم الزبون وعنوان الورشة مكتوبين.`,
        `**لا شيء نصف منجز.** حجز مع ضمانه، أو لا حجز. ولا يُسجَّل أحدهما دون الآخر لأن الاتصال انقطع في الوسط.`,
        `**النقر المتكرّر يُحسب مرة واحدة.** شخص مستعجل ضغط ثلاث مرات؟ حجز واحد فقط.`,
      ] },
      { heading: `اكتبوا الجمل قبل رسم الشاشات`, body: [
        `تبدأ أغلب المشاريع برسم الشاشات. هذا ممتع، لكنه مبكّر. ابدؤوا بورقة بيضاء وقائمتين: الأسماء ثم الجمل. ويستطيع كل من في المؤسسة أن يشارك.`,
        `**الأسماء:** آلة، زبون، حجز، خروج، رجوع، فاتورة، إصلاح، فرع.`,
        `**الجمل،** وهي التي ستصبح القواعد:`,
      ], preOrdered: [
        `الحجز يخصّ آلة **واحدة**، من يوم إلى يوم.`,
        `لا يمكن أن يكون للآلة حجزان يشتركان في يوم.`,
        `الخروج يتبع حجزاً، والرجوع كذلك. ولا رجوع بلا خروج.`,
        `الآلة التي في الإصلاح لا تخرج.`,
        `الفاتورة تحسب الأيام الحقيقية، من الخروج إلى الرجوع، لا الأيام المتوقّعة وحدها.`,
        `الآلة تتبع فرعاً، لكنها قد تبيت في الفرع الآخر.`,
      ], after: [
        `كل جملة تجلب سؤالاً مفيداً. ماذا لو أبقى الزبون الآلة يوماً إضافياً وفرع سطيف ينتظرها؟ وماذا لو رجعت متضرّرة؟ هذه الأسئلة تكلّف اليوم حديثاً. أما إذا طُرحت بعد البناء فإنها تُجبركم على نقل الجدران.`,
        `**ما لا يُمحى أبداً.** الحجز الملغى يبقى ظاهراً مع كلمة «ملغى». والزبون الذي لم يعد يأتي يُؤرشف ولا يُحذف، لأن فواتيره ما زالت موجودة. وتغيير السعر لا يغيّر الفواتير القديمة: سعر اليوم منسوخ في كل فاتورة.`,
        `**تاريخ كل شيء.** من نقل هذا الحجز، ومتى، وماذا كان مكتوباً من قبل؟ يكفي سطر يُضاف عند كل تغيير. ويوم الخلاف لا نبحث عن مذنب: نقرأ.`,
      ] },
      { heading: `بين النقرة والجواب`, body: [
        `لا تحتاجون إلى معرفة البرمجة. لكن فهم هذا الطريق يتيح لكم طرح الأسئلة المناسبة. هذا ما يحدث حين تضغط موظّفة سطيف على «حجز».`,
      ], preOrdered: [
        `**المتصفّح** يتحقّق من أبسط الأشياء: هل كُتب التاريخ؟ ثم يرسل الطلب.`,
        `**الخادم،** وهو حاسوب يعمل دائماً، يستقبله. ويسأل أولاً: من أنتم، وهل يحقّ لكم الحجز؟`,
        `**القواعد** تُطبَّق: هل الآلة في الإصلاح؟ هل يأتي تاريخ النهاية بعد تاريخ البداية؟`,
        `**قاعدة البيانات** تكتب أو ترفض. وهي التي تحرس قاعدة «يوم واحد، زبون واحد».`,
        `**الجواب** يعود. تعرض الشاشة «محجوزة»، ويتحدّث الجدول عند الآخرين.`,
      ], after: [
        `**القاعدة التي تُراقَب على الشاشة وحدها ليست قاعدة.** قد يخاطب أحد الخادم دون المرور بشاشتكم: نسخة قديمة بقيت مفتوحة، أو برنامج آخر، أو شخص سيّئ النية. الشاشة تتحقّق لطفاً، والخادم يتحقّق فعلاً.`,
        `**«وصل الطلب» لا تعني «تمّ».** يجب ألا تقول الشاشة «محجوزة» إلا بعد جواب قاعدة البيانات. وإذا قالتها قبل ذلك لتبدو سريعة فستكذب من حين إلى آخر، ودائماً في اليوم الخطأ.`,
      ] },
      { heading: `شاشات قليلة ومتقنة: القائمة والبطاقة والاستمارة ولوحة المتابعة`, body: [
        `يبدو تطبيق التسيير ضخماً. وهو في الغالب مصنوع من أربعة أنواع من الشاشات، واثنتان أو ثلاث منها تحمل يوم العمل كله.`,
      ], list: [
        `**القائمة** للعثور على الشيء. بحث يتسامح مع الأخطاء، ومرشّحان أو ثلاثة، والأسطر المهمة في الأعلى. وفي مؤسستنا: الآلات التي يجب أن ترجع اليوم.`,
        `**البطاقة** تروي قصة شيء واحد. MP-04: أين هي، ومن أخذها، وما المبرمج لها، وما الذي أُصلح فيها. ونتصرّف منها دون تغيير الصفحة.`,
        `**الاستمارة** تطلب أقلّ ما يمكن. كل ما يعرفه التطبيق مكتوب مسبقاً. ويظهر الخطأ بجانب الخانة، لا في شريط أحمر في الأعلى.`,
        `**لوحة المتابعة** تجيب عن سؤال في كل مربّع. «أي الآلات متأخّرة؟» مربّع جيّد. أما ستة منحنيات ملوّنة فلا.`,
      ], after: [
        `**العربية والفرنسية من أول شاشة.** في العربية لا يتغيّر النص وحده: تنتقل القائمة والأعمدة والأسهم إلى الجهة الأخرى. أما رقم مثل MP-04 أو رقم هاتف فيحتفظ باتجاهه. واختاروا أيضاً صيغة واحدة للتاريخ، فالتاريخ 03/04 يُقرأ بطريقتين. ويختار كل مستعمل لغته وتبقى له.`,
        `**الشاشة الصغيرة والكبيرة.** في الاستقبال نريد رؤية 15 آلة وأسبوعين بنظرة واحدة. وفي المستودع، بالقفّازات، نريد زرّين كبيرين. ليست الشاشة نفسها مصغّرة: إنها شاشة أخرى للحظة أخرى. جرّبوهما وقوفاً، في الخارج، تحت الشمس.`,
      ] },
      { heading: `الحسابات: الدخول والدعوة والمغادرة`, body: [
        `تبدو صفحة الدخول عادية، لكنها تقرّر من يرى مؤسستكم من الداخل. فكّروا في حياة الحساب كلها، لا في يومه الأول وحده.`,
      ], list: [
        `**ندعو ولا نتقاسم.** يرسل المسيّر دعوة، ويختار الشخص كلمة مروره. أما حساب «الاستقبال» الذي يستعمله أربعة أشخاص فيجعل السجلّ بلا فائدة: لا أحد يعرف من فعل ماذا.`,
        `**كلمة المرور المنسية** تظهر منذ الأسبوع الأول. رابط التغيير يعمل مرة واحدة ثم تنتهي صلاحيته. ولا تقول الشاشة أبداً هل العنوان موجود أم لا.`,
        `**تحقّق ثانٍ** لمن يغيّر الأسعار أو يستخرج قائمة الزبائن.`,
        `**شخص يغادر.** يُغلق حسابه بحركة واحدة على كل أجهزته، ويبقى عمله باسمه.`,
        `**حاسوب مشترك في المستودع** يخرج من الحساب وحده بعد مدة دون نشاط.`,
        `**للزبون حساب مختلف.** لا يرى إلا ما كراه هو. وتغيير رقم في عنوان الصفحة يجب ألا يُظهر له شيئاً آخر.`,
      ], after: [
        `**أدوار بلا متاهة.** ابدؤوا بثلاثة أدوار أو أربعة تحمل أسماء مهن. وأضيفوا حدّاً لكل فرع إذا كان له معنى. التفاصيل، مع الموافقات وأثر التغييرات، في [الأدوار والحقوق وسجلّ التدقيق](${L.roles}). ولحماية البيانات والدخول اقرؤوا [كيف نؤمّن تطبيق هاتف أو ويب](${L.securite}).`,
      ] },
      { heading: `حين تكون الشبكة بطيئة: الوزن يُحسب بالثواني`, body: [
        `في المكتب، مع اتصال جيّد، يبدو كل شيء سريعاً. أما رئيس الورشة فيفتح الصفحة نفسها خلف عمارة من الخرسانة. الصفحة حمولة تُنقل: كلما زاد وزنها طال انتظاره.`,
        `**الحساب بسيط.** نضرب عدد الكيلوبايت في 8 لنحصل على الكيلوبت، ثم نقسم على السرعة. **غيّروا وزن الصفحة.**`,
      ], visual: 'lourd', after: [
        `في المثال المركّب يزن كل سطر 2 كيلوبايت. وتزن صفحة من 500 سطر 1,000 كيلوبايت، أي 8,000 كيلوبت. وبسرعة 500 كيلوبت في الثانية يكون الانتظار 16 ثانية. والصفحة نفسها بخمسين سطراً تحتاج إلى 1.6 ثانية. ومع 5,000 سطر يصبح الانتظار 160 ثانية، ويكون الشخص قد أخذ هاتفه ليتّصل. هذه الأعداد تحسب النقل وحده، وفي الواقع تُضاف أوقات انتظار أخرى. وما يُبنى للصمود مع شبكة ضعيفة مشروح في [تطبيق سريع مع شبكة بطيئة](${L.lente}).`,
      ], ordered: [
        `**اعرضوا 50 سطراً، ثم الباقي عند الطلب.** لا أحد يقرأ 5,000 سطر، بل نبحث عن سطر واحد.`,
        `**خفّفوا الصور.** صورة مصغّرة في القائمة، والصورة الكبيرة عند لمسها.`,
        `**احتفظوا بما لا يتغيّر.** لا يحتاج الشعار والأزرار إلى السفر مع كل صفحة.`,
        `**احفظوا المسوّدة.** انقطعت الشبكة أثناء معاينة آلة؟ يبقى النص والصور في مكانها عند عودتها.`,
        `**قولوا الحقيقة أثناء الانقطاع.** «لم يُرسَل بعد» بكلمات واضحة، ثم محاولة جديدة. ولا عجلة تدور بلا نهاية.`,
      ] },
      { heading: `ربط التطبيق بالباقي، مع توقّع العطل`, body: [
        `التطبيق المنعزل يُجبر على النسخ باليد. والتطبيق المرتبط يجنّب الكتابة مرتين. لكن كل رابط يضيف شيئاً قد يتعطّل دون أن يخبركم.`,
      ], list: [
        `**الدفع على الإنترنت.** يؤكّد البنك أحياناً بعد أن يغلق الزبون الصفحة. يبقى الحجز «في انتظار الدفع» إلى أن يصل التأكيد، ثم يُحرَّر إذا لم يصل شيء.`,
        `**الرسائل القصيرة والبريد الإلكتروني.** تذكير عشيّة الإرجاع يجنّب التأخّر. وإذا لم يخرج التذكير فيجب أن يراه أحد. ولا يجوز أن توقف رسالة ضائعة حجزاً.`,
        `**الخرائط.** تساعد السائق. وإذا لم تجب يبقى العنوان المكتوب وهاتف الزبون ظاهرين.`,
        `**المحاسبة.** قرّروا من هو المرجع في كل معلومة. تولد الفاتورة في جهة واحدة، وتستقبلها الأخرى.`,
        `**التوصيل.** يرسل الناقل الخارجي حالاته الخاصة، ويجب ترجمتها إلى كلماتكم.`,
        `**الجدول القديم.** يُستورد مع تقرير: كم سطراً قُرئ، وكم سطراً قُبل، وقائمة ما يُصحَّح باليد.`,
      ], after: [
        `**ثلاثة أسئلة لكل رابط.** ماذا يرى المستعمل إذا لم تجب الخدمة الأخرى؟ ومن يُبلَّغ؟ وكيف نستدرك ما فات؟ إذا لم يستطع أحد أن يجيب فهذا الرابط غير جاهز للنسخة الأولى.`,
      ] },
      { heading: `بايثون وPHP وووردبريس ودون برمجة والذكاء الاصطناعي: لماذا يصلح كل منها`, body: [
        `لا شك أنكم بحثتم عن إحدى هذه الكلمات. هذا رأي صادق دون انحياز. كل هذه الأدوات قد تعطي تطبيقاً جيّداً أو سيّئاً.`,
      ], list: [
        `**بايثون** لغة سهلة القراءة، ومرتاحة مع البيانات والحسابات والذكاء الاصطناعي. تتولّى جهة الخادم جيّداً، لكن الشاشة ستحتاج إلى جافاسكريبت.`,
        `**PHP** تشغّل تطبيقات التسيير منذ زمن طويل. تُستضاف في كل مكان تقريباً، ويسهل العثور على من يعرفها.`,
        `**جافاسكريبت** هي لغة المتصفّح. ويمكنها أن تتولّى الخادم أيضاً، فيعمل فريق واحد في الجهتين.`,
        `**ووردبريس** صُنع للنشر: صفحات ومقالات وكتالوج. ومع الإضافات يدير حجوزات بسيطة. وحين تصبح قواعدكم خاصة ينتهي الأمر بتكديس إضافات لا يعرف بعضها بعضاً.`,
        `**الأدوات دون برمجة** تتيح عرض أداة داخلية بسرعة كبيرة، والاحتفاظ بها في الغالب. ولها جدار: قواعد معقّدة، أو بيانات كثيرة، أو الرغبة في الانتقال إلى مكان آخر. وصفناه في [تطبيق دون برمجة: ما يصمد وأين الجدار](${L.nocode}).`,
        `**أدوات الذكاء الاصطناعي** تنتج شاشة أولى مدهشة في سهرة. وهي وسيلة ممتازة لشرح فكرتكم. ويبقى التحقّق مما لا يُرى: الصلاحيات والحجوزات المزدوجة والنسخ الاحتياطية. اقرؤوا [من نموذج الذكاء الاصطناعي إلى تطبيق في الخدمة](${L.ia}).`,
      ], after: [
        `**أي لغة نختار إذن؟** تلك التي سيعرف أحد كيف يتعهّدها. اسألوا من سيصلح التطبيق إذا غادر صاحبه، وكم شخصاً بقربكم يعرف هذه الأداة. اختيار عادي ومعروف ومحدَّث أفضل من جديد تستعملونه وحدكم.`,
        `**عالقون بين العرض والاستعمال الحقيقي؟** لا ترموا شيئاً. نموذجكم يُظهر الشاشات والكلمات الصحيحة. وما ينقص في العادة هو ما قرأتموه للتوّ: قاعدة بيانات ترفض، وحسابات، وسجلّ، ونسخة احتياطية.`,
      ] },
      { heading: `إنشاء تطبيق ويب مجاناً: إلى أي حدّ؟`, body: [
        `نعم، يمكن البدء دون إنفاق شيء. توجد لغات وقواعد بيانات وأدوات كاملة مجانية وعالية الجودة. وللتعلّم، أو لتجربة فكرة مع ثلاثة زملاء، هذه هي الطريقة الصحيحة.`,
        `**مجاني في الصنع لا يعني مجانياً في التشغيل.** ويوم يعتمد عليه فريق تحتاجون إلى:`,
      ], list: [
        `**اسم نطاق** يُجدَّد، وباسمكم.`,
        `**استضافة** تبقى تعمل ليلاً، وتتحمّل اليوم المزدحم.`,
        `**نسخ احتياطية** محفوظة في مكان آخر، وسبق تجريبها.`,
        `**تحديثات،** لأن الأداة المتروكة وحدها تنتهي بفتح باب.`,
        `**شخص يجيب** حين يتّصل الاستقبال على الثامنة: «لم نعد نستطيع الدخول».`,
      ], after: [
        `ولكثير من العروض المجانية حدّ أيضاً: ينام التطبيق حين لا يزوره أحد، أو يكون عدد المستعملين قليلاً، أو لا تخرج بياناتكم بسهولة. اقرؤوا هذا الحدّ قبل أن تضعوا فيه زبائنكم. ولا تعطي هذه الصفحة أسعاراً لأنها تتوقّف على مشروعكم.`,
      ] },
      { heading: `البناء شريحة بعد شريحة: كراء آلة من خروجها إلى رجوعها`, body: [
        `توجد طريقتان لبناء التطبيق نفسه. يمكن وضع كل البيانات، ثم كل القواعد، ثم كل الشاشات. هذا مرتّب، لكن لا شيء ينفع قبل النهاية. أو يمكن بناء عمل كامل وصغير جداً، من أوله إلى آخره، ثم عمل ثانٍ.`,
        `**انتقلوا من عرض إلى آخر، وعدّوا الأشخاص الواقفين على السقالة.** كل واحد منهم يمثّل عملاً يمكن إنجازه فعلاً.`,
      ], visual: 'tranches', after: [
        `في المثال المركّب يضع كل عرض ثلاث خانات في كل جهة، فالعمل هو نفسه. وفي العرض الثالث تكون في كل جهة تسع خانات. بالطبقات لا يستطيع أحد فعل شيء. وبالشرائح توجد ثلاثة أعمال قيد الاستعمال. وفي العرض السادس تصل الجهتان إلى المكان نفسه. المشروع الحقيقي ليس بهذا الانتظام، وهذا الرسم لا يقول كم عرضاً يلزم.`,
      ], ordered: [
        `**الشريحة الأولى تنجز عملاً كاملاً.** حجز MP-04، ثم تسليمها للزبون، ثم استرجاعها. دون ضمان ولا تخفيض ولا إحصاءات، لكن مع القاعدة التي ترفض الحجز المزدوج.`,
        `**تُجرَّب مع أشخاص حقيقيين.** فيكتشفون ما لم يقله أحد: كثيراً ما يرجع الزبون قبل الموعد بيوم.`,
        `**تتغيّر الشريحة التالية بفضل ذلك.** وهذه هي الفائدة كلها: يكون الخطأ صغيراً حين نجده.`,
        `**سؤال واحد في كل عرض:** «ماذا يستطيع مستعمل حقيقي أن يفعل اليوم ولم يكن يستطيعه من قبل؟» إذا كان الجواب «لا شيء، لكن قاعدة البيانات جاهزة» فأعيدوا التفكير.`,
      ] },
      { heading: `الإطلاق: ما يجب توفّره قبل الفتح`, body: [
        `«إنه يعمل على حاسوبي» هي بداية الإطلاق لا نهايته. هذه قائمة تتحقّقون منها قبل إعطاء العنوان للجميع.`,
      ], preOrdered: [
        `**اسم نطاق واستضافة مفتوحان باسمكم.** بعنوان بريد مؤسستكم، لا بعنوان المطوّر.`,
        `**نسختان من التطبيق.** نسخة للتجربة نكسر فيها الأشياء دون خطر، والنسخة الحقيقية. لا تتقاسمان قاعدة البيانات نفسها، ولكل منهما لون مختلف حتى لا يخلط أحد بينهما.`,
        `**اتصال مشفّر** في كل الصفحات. إنه القفل الذي يظهر في المتصفّح.`,
        `**نسخة احتياطية تلقائية، استُرجعت فعلاً.** خذوا نسخة الأمس، وافتحوها، وابحثوا عن حجز MP-04. النسخة التي لم تُفتح أبداً مجرّد أمل.`,
        `**مراقبة.** يخرج تنبيه حين يتوقّف التطبيق عن الإجابة، قبل اتصال أول زبون.`,
        `**طريق للرجوع.** إذا سبّبت النسخة الجديدة مشكلة نعيد السابقة بخطوات قليلة، دون فقدان الحجوزات التي تمّت بينهما.`,
        `**تجربة بالهواتف الحقيقية والاتصال الحقيقي** في الفرعين، في يوم عادي.`,
      ], after: [
        `**تجنّبوا مساء الخميس،** قبيل عطلة نهاية الأسبوع. يكون الإطلاق حين يكون الفريق حاضراً ومرتاحاً، وأمامه يوم هادئ. ونبدأ بفرع واحد لا بالفرعين.`,
      ] },
      { heading: `ترك الجدول: فترة يوجد فيها الاثنان، بتاريخ نهاية`, body: [
        `يوم الافتتاح يكون الجدول ما زال موجوداً. هذا عادي، وهو خطير أيضاً: مكانان للكتابة يعنيان حقيقتين. وتعود مشكلة البداية من باب آخر.`,
      ], preOrdered: [
        `**التنظيف قبل الانتقال.** زبون واحد مكتوب بثلاث طرق، وآلة بيعت منذ زمن: نرتّب ذلك في الجدول.`,
        `**التدرّب على الانتقال** في نسخة التجربة، ثم العدّ. العدد نفسه من الآلات، والعدد نفسه من الحجوزات القادمة في الجهتين.`,
        `**تحديد المرجع.** في الفترة التي يوجد فيها الاثنان، التطبيق هو الذي يقرّر. الجدول يُقرأ ولا يُكتب فيه.`,
        `**اختيار تاريخ نهاية وإعلانه.** في ذلك اليوم يُؤرشف الجدول. ودون تاريخ سيعيش إلى الأبد.`,
        `**الإصغاء إلى من يعود إليه.** ليسوا معاندين، بل ينقصهم شيء: عمود «ملاحظات» أو طباعة أو ترتيب. هذه هي قائمة عملكم.`,
      ], after: [
        `الطريقة الكاملة، مع التكرار والتدرّب، موصوفة في [نقل بيانات إكسل إلى تطبيق جديد](${L.reprise}).`,
      ] },
      { heading: `بعد الإطلاق: ماذا نقيس، ولمن كل شيء`, body: [
        `عدد مرات الدخول لا يقول الكثير، فالناس يدخلون لأننا طلبنا منهم ذلك. انظروا بالأحرى هل تغيّر العمل.`,
      ], ordered: [
        `**الحجوزات المزدوجة التي رُفضت بحقّ،** وتلك التي مرّت رغم ذلك. يجب أن يكون العدد الثاني صفراً.`,
        `**الوقت اللازم للردّ على زبون** يسأل: «هل عندكم حفّارة صغيرة يوم الخميس؟»`,
        `**الأشخاص الذين ما زالوا يملؤون الجدول القديم.** هذا أصدق قياس على الإطلاق.`,
        `**الشاشات البطيئة،** مقيسة على هاتف السائق لا على هاتف المطوّر.`,
        `**الأسئلة المتكرّرة.** سأل ثلاثة أشخاص السؤال نفسه؟ الشاشة هي التي تحتاج إلى مراجعة، لا الأشخاص.`,
      ], after: [
        `**التطبيق كائن حيّ.** تحديثات أمنية، وقاعدة تتغيّر، ومتصفّح يتطوّر. قرّروا من يتولّى ذلك قبل الإطلاق.`,
        `**أربعة مفاتيح تبقى عندكم:** اسم النطاق، والكود، وحسابات الاستضافة، وقاعدة البيانات مع نسخها الاحتياطية. إذا كان أحدها باسم مقدّم الخدمة فأنتم مستأجرون في أداتكم. اطلبوا اختباراً بسيطاً: أن تدخلوا بأنفسكم إلى كل واحد منها، اليوم.`,
      ] },
      { heading: `من أداة داخلية إلى خدمة تُباع لآخرين`, body: [
        `تطبيقكم يعمل. ويسألكم زميل في المهنة، يكري العتاد هو أيضاً: «هل يمكنني الحصول عليه؟» سؤال جميل، وجوابه ليس نسخة.`,
      ], list: [
        `**كل مؤسسة في بيتها.** لا يظهر أي سطر من مؤسسة عند أخرى، لا بالخطأ ولا في نتيجة بحث.`,
        `**عاداتكم تصبح إعدادات.** عندكم يُحسب الكراء باليوم، وعنده بنصف اليوم.`,
        `**التسجيل يتمّ دونكم.** إنشاء الفضاء، ودعوة الفريق، واستيراد الآلات، دون مكالمة.`,
        `**تحتاجون إلى عرض واشتراكات ومساعدة.** كنتم تبيعون الكراء، والآن تبيعون برنامجاً، وهذه مهنة ثانية.`,
        `**لا شيء يُكسر في صمت بعد الآن.** التحديث يصل إلى الجميع في اليوم نفسه.`,
      ], after: [
        `**لا تبنوا كل هذا مسبقاً.** احتفظوا باحتياطين منذ البداية: يحمل كل سطر اسم المؤسسة التي يخصّها، وتُكتب قواعدكم في مكان واحد. والباقي ينتظر زبوناً ثانياً حقيقياً. وطريقة البناء المفصّلة في [بناء خدمة SaaS لعدة زبائن](${L.saas}).`,
      ] },
      { heading: `النسخة الأولى، وما بعدها، وما قد لا يأتي أبداً`, body: [
        `قائمة الأمنيات تكبر وحدها. ولضبطها أعطوا كل مرحلة دليلاً ينهيها. الدليل يُعايَن ولا يُناقَش.`,
      ], list: [
        `**النسخة الأولى:** الآلات، والزبائن، والحجز الذي يرفض التكرار، والخروج، والرجوع، وثلاثة أدوار، والسجلّ، واللغتان، والنسخة الاحتياطية. **الدليل:** ينقر الفرعان في اللحظة نفسها أمامكم، ويحصل واحد فقط على MP-04.`,
        `**الثانية:** الفاتورة انطلاقاً من الأيام الحقيقية، والورشة التي توقف آلة، والصور عند الخروج والرجوع. **الدليل:** آلة أُوقفت صباحاً لم تُقترح على أحد طوال اليوم.`,
        `**لاحقاً:** فضاء الزبون، والدفع على الإنترنت، والتذكيرات، والربط مع المحاسبة. **الدليل:** مدّد زبون كراءه دون اتصال، ولم ينسخ أحد شيئاً.`,
        `**ربما أبداً:** الطقس في الصفحة الأولى، و12 لوناً للواجهة، ومراسلة داخلية حين يكفي الهاتف، ولوحة متابعة لم يطلبها أحد. **دليل الاستغناء عنها:** لا يطلبها أحد بعد استعمال النسخة الأولى.`,
      ] },
      { heading: `قبل طلب عرض سعر: صفحة واحدة تُحضَّر`, body: [
        `لا حاجة إلى دفتر شروط سميك. تسعة أجوبة قصيرة تكفي لتتحدّث عدة شركات عن المشروع نفسه، ولتستطيعوا المقارنة بينها.`,
      ], preOrdered: [
        `**القرار** في جملة واحدة: «التطبيق يقرّر هل…»`,
        `**آخر مرة ساءت فيها الأمور.** إنه صباح الخميس عندكم. احكوه.`,
        `**أسماء مهنتكم وجملها،** ولو مسوّدة.`,
        `**الأشخاص:** كم عددهم، وما مهنهم، وفي أي فروع، وبأي لغات.`,
        `**ما لا يجوز أن يراه كل واحد.**`,
        `**الأماكن:** مكتب، مستودع، ورشة. أي هواتف، وأي اتصال.`,
        `**الجدول الحالي** كما هو، بعيوبه. وغيّروا أسماء الزبائن قبل إرساله.`,
        `**الروابط الضرورية** منذ اليوم الأول، وتلك التي يمكنها الانتظار.`,
        `**أول عمل كامل** تريدون رؤيته يعمل من أوله إلى آخره.`,
      ], after: [
        `ما زلتم تتردّدون بين الجدول وبرنامج من السوق وبرنامج يُطوَّر لكم؟ يقارن دليل [إنشاء برنامج تسيير حين لا يكفي إكسل](${L.gestion}) هذه الطرق واحدة واحدة.`,
      ] },
      { heading: `أفضل الشركات لتطوير تطبيق ويب في الجزائر`, body: [
        `هذه الصفحة لا ترتّب أحداً. انطلقوا من قوائم تذكر مصادرها، واحتفظوا ببعض الأسماء، ثم اطرحوا على الجميع الأسئلة نفسها.`,
      ], list: [
        `**أين تبحثون:** [وكالات إنشاء مواقع الويب في الجزائر](${L.topWeb})، و[شركات البرمجيات على المقاس](${L.listSur})، و[الشركات التي تطوّر خدمات SaaS](${L.listSaas})، و[شركات المعلوماتية في الجزائر](${L.listInfo})، و[كل قوائمنا عن التقنية في الجزائر](${L.tech}).`,
        `**ملاحظة مفيدة:** صنع مواقع جميلة، وبناء تطبيق يكتب فيه عدة أشخاص في اللحظة نفسها، مهنتان متجاورتان. وبعض الشركات تتقن الاثنتين. اطلبوا أن تروا.`,
      ], after: [
        `هذه سبعة أسئلة تطرحونها على كل شركة، بما فيها شركتنا.`,
      ], ordered: [
        `**«شخصان يحجزان الشيء نفسه في الثانية نفسها. أروني أين يُتَّخذ القرار.»** الجواب الجيّد يتحدّث عن قاعدة البيانات لا عن الشاشة.`,
        `**«ماذا سيستطيع مستعمل حقيقي أن يفعل في أول عرض تجريبي؟»**`,
        `**«أروني صفحة على هاتف باتصال بطيء.»**`,
        `**«متى استرجعتم نسخة احتياطية آخر مرة؟»**`,
        `**«باسم من يُسجَّل النطاق والكود والاستضافة؟»** باسمكم، ومكتوب.`,
        `**«لماذا هذه اللغة، ومن غيركم يستطيع استلام المشروع؟»**`,
        `**«ما الذي تنصحوننا بعدم بنائه؟»** من يجيب «لا شيء» لم يفكّر بعد من مكانكم.`,
      ] },
      { heading: `Symloop: حقيقة واحدة لكل الفريق`, body: [
        `Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. تبني برمجيات على المقاس، وتطبيقات iOS وAndroid، ومنصّات ويب، وخدمات SaaS، وأنظمة ذكاء اصطناعي.`,
        `تطبيق الويب الناجح هو فريق توقّف عن الاتصال ليتأكّد. وهذا ما تحصلون عليه معنا.`,
      ], list: [
        `**نطاق عمل مكتوب قبل البدء.** الأسماء والجمل والأدوار، وما يبقى خارجه.`,
        `**عرض تجريبي كل أسبوعين.** تعالوا مع زميل، وافتحوا شاشتين، وحاولوا حجز الشيء نفسه.`,
        `**الكود والحسابات باسمكم.** النطاق والاستضافة وقاعدة البيانات ملككم.`,
        `**الويب والهاتف والخادم تحت سقف واحد.** إذا كبرت الحاجة تحدّث تطبيق الهاتف مع قاعدة البيانات نفسها.`,
        `**ذكاء اصطناعي خاص، إذا كان يفيدكم،** على خوادمكم أو في أوروبا، للبحث في ملفاتكم دون إرسالها إلى مكان آخر.`,
        `**رأي خارجي يمكنكم الاطلاع عليه:** تقييم Symloop على Clutch هو 5.0.`,
      ], after: [
        `مؤسسة الكراء في هذه الصفحة من الخيال، ولا تصف أي زبون. لكن إذا عرفتم أنفسكم في صباح ذلك الخميس فإن Symloop هي الفريق الذي تعهدون إليه بالقرار الذي لا يعرف جدولكم كيف يتّخذه.`,
        `للمزيد: [برمجيات على المقاس](${L.soft})، و[تطبيقات iOS وAndroid](${L.mobile})، و[الذكاء الاصطناعي](${L.ai}). ولتحكوا لنا قصة حجزكم المزدوج: [راسلوا Symloop](${L.contact}).`,
      ] },
      { heading: `أسئلة شائعة`, body: [], faq: [
        { q: `كيف يتمّ إنشاء تطبيق ويب؟`, a: `اكتبوا أولاً القرار الذي يجب أن يتّخذه التطبيق، ثم أسماء مهنتكم وجملها. وابنوا بعد ذلك عملاً واحداً كاملاً من أوله إلى آخره، بحسابات وقاعدة تحرسها قاعدة البيانات. جرّبوه مع مستعملين حقيقيين، وأطلقوه مع نسخة احتياطية سبق استرجاعها، ثم أضيفوا العمل التالي.` },
        { q: `ما الفرق بين موقع الويب وتطبيق الويب؟`, a: `موقع الويب يُقرأ: يرى الجميع الصفحات نفسها. وتطبيق الويب يُستعمل: ندخل بحساب ونغيّر شيئاً فيصبح التغيير واقعاً للآخرين. كلاهما يُفتح في المتصفّح، ومؤسسات كثيرة تحتاج إلى الاثنين مرتبطين بقاعدة بيانات واحدة.` },
        { q: `ما هي أمثلة تطبيقات الويب؟`, a: `حجز آلات أو قاعات، وتسجيل الطلبيات، ومتابعة الملفات، وفضاء الزبون، ولوحة المتابعة، وأداة داخلية للموافقات، أو خدمة تُباع بالاشتراك. والمشترك بينها أن كل واحد يتّخذ قراراً، مثل: «هل ما زال هذا الوقت متاحاً؟».` },
        { q: `هل يمكن إنشاء تطبيق ويب مجاناً؟`, a: `يمكن صنعه دون إنفاق شيء، بأدوات حرّة، للتعلّم أو لتجربة فكرة. أما تشغيله فيحتاج إلى اسم نطاق واستضافة ونسخ احتياطية وتحديثات وشخص يجيب. وتحقّقوا أيضاً من حدود العروض المجانية قبل أن تضعوا فيها زبائنكم.` },
        { q: `هل يمكن إنشاء تطبيق ويب بلغة بايثون؟`, a: `نعم. تتولّى بايثون جهة الخادم جيّداً، خصوصاً مع الحسابات أو البيانات أو الذكاء الاصطناعي. لكن الشاشة ستحتاج إلى جافاسكريبت. والسؤال الأنفع للمؤسسة هو: من سيعرف كيف يتعهّده بعد بضع سنوات؟` },
        { q: `هل يكفي ووردبريس لتطبيق ويب؟`, a: `ووردبريس ممتاز لنشر الصفحات والمقالات والكتالوج، ومع الإضافات يدير حجوزات بسيطة. وحين تكون قواعدكم خاصة، أو تعمل عدة أدوار على البيانات نفسها، أو يكون السجلّ مهمّاً، يكون التطبيق المبني لهذا الغرض أمتن.` },
        { q: `هل يمكن إنشاء تطبيق ويب بالذكاء الاصطناعي؟`, a: `نعم، وهو فعّال جداً لشاشة أولى ولشرح فكرة. وقبل فتحه لفريق اطلبوا التحقّق مما لا يُظهره العرض: صلاحيات كل شخص، وشخصان في اللحظة نفسها، والنسخ الاحتياطية، ومن يملك الحسابات.` },
        { q: `أي لغة نختار لتطوير تطبيقات الويب؟`, a: `تلك التي يستطيع أحد بقربكم أن يتعهّدها. تصلح PHP وبايثون وجافاسكريبت كلها. انظروا كم شخصاً يعرف الأداة المختارة، وهل تُحدَّث باستمرار، وهل تستطيع شركة أخرى استلام المشروع.` },
        { q: `هل يعمل تطبيق الويب دون إنترنت؟`, a: `جزئياً، إذا حُسب ذلك مسبقاً. يمكنه الاحتفاظ بنسخة من بعض البيانات، وحفظ مسوّدة، وإرسالها لاحقاً. لكن الطلب المنتظر ليس مقبولاً ما لم تجب قاعدة البيانات. وليوم عمل كامل دون شبكة يكون تطبيق الهاتف أضمن في الغالب.` },
        { q: `هل نحتاج أيضاً إلى تطبيق هاتف؟`, a: `ليس دائماً. تطبيق الويب المتقن يُستعمل على الهاتف ويمكن إضافته إلى الشاشة الرئيسية. ويكون لتطبيق الهاتف معنى عند الاستعمال المكثّف للكاميرا أو تحديد الموقع، أو العمل الطويل دون شبكة، أو الحضور في المتاجر.` },
        { q: `لمن يعود الكود والبيانات؟`, a: `يجب أن يكونا لكم، ويُكتب ذلك قبل البدء. يُفتح اسم النطاق والكود والاستضافة وقاعدة البيانات باسم مؤسستكم. وتأكّدوا أنكم تستطيعون الدخول بأنفسكم إلى كل واحد منها واستخراج بياناتكم.` },
        { q: `من يستطيع تطوير تطبيق ويب في الجزائر؟`, a: `شركة تعرف كيف تبني الشاشات والقواعد وقاعدة البيانات والإطلاق، بالعربية والفرنسية. وشركة Symloop، وهي شركة برمجيات في الجزائر العاصمة وسطيف سلّمت أكثر من 100 مشروع، تبني برمجيات على المقاس ومنصّات ويب، بنطاق عمل مكتوب، وعرض تجريبي كل أسبوعين، وكود باسم الزبون.` },
      ] },
    ],
    pullQuotes: [
      { after: 5, text: `الجدول يسمح لشخصين بالكتابة، لكنه لا يقرّر بينهما.` },
      { after: 14, text: `ماذا يستطيع مستعمل حقيقي أن يفعل اليوم؟` },
    ],
    cta: { eyebrow: `تطبيق الويب الخاص بكم`, title: `أي قرار لا يستطيع جدولكم اتّخاذه؟`, body: `احكوا لنا آخر مرة ساءت فيها الأمور. سلّمت Symloop، شركة البرمجيات في الجزائر العاصمة وسطيف، أكثر من 100 مشروع. نطاق عمل مكتوب قبل البدء، وعرض تجريبي كل أسبوعين، والكود والحسابات باسمكم.` },
    related: { label: `اقرأ أيضاً`, items: [
      { href: '/blog/creer-une-application-windows-algerie-2027-logiciel-pc-hors-ligne-imprimante-balance-code-barres/', kind: `ويندوز`, name: `إنشاء برنامج للكمبيوتر: دون إنترنت، مع الطابعة والميزان` },
      { href: L.gestion, kind: `التسيير`, name: `إنشاء برنامج تسيير حين لا يكفي إكسل` },
      { href: L.pwa, kind: `الشكل`, name: `تطبيق ويب قابل للتثبيت أم تطبيق أصلي` },
      { href: L.lente, kind: `السرعة`, name: `تطبيق سريع حتى مع شبكة ضعيفة` },
      { href: L.roles, kind: `الصلاحيات`, name: `الأدوار والحقوق وسجلّ التدقيق داخل تطبيق` },
      { href: L.ia, kind: `الذكاء الاصطناعي`, name: `من نموذج بالذكاء الاصطناعي إلى تطبيق في الخدمة` },
      { href: L.saas, kind: `SaaS`, name: `بناء خدمة SaaS: عزل الزبائن وتقاسم القاعدة` },
    ] },
  },
};

const KEYWORDS = "créer une application web, comment créer une application web, développer une application web, développement application web, développement d'application web Algérie, développeur application web, créer application web gratuitement, exemple d'application web, exemples d'applications web, différence entre site web et application web, site web ou application web, application web entreprise, application web de gestion, application web sur mesure, application web de réservation, créer une application web avec Python, application web PHP, application web WordPress, créer une application web avec l'IA, application web no code, mise en ligne application web, meilleure entreprise développement application web Algérie, qui peut développer une application web en Algérie, create a web app, how to create a web app, web app development, web application development Algeria, website vs web application, web application examples, build a web app for free, custom web application, إنشاء تطبيق ويب, كيفية إنشاء تطبيق ويب, تطوير تطبيقات الويب, تطوير تطبيق ويب, الفرق بين موقع ويب وتطبيق ويب, أمثلة على تطبيقات الويب, شركة تطوير تطبيقات الويب في الجزائر, Symloop";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}
export async function getStaticProps({ locale }) { return { props: { ...(await serverSideTranslations(locale, ['common'])) } }; }
