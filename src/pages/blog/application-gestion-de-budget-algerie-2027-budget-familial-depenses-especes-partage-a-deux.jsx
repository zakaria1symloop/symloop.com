import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/application-gestion-de-budget-algerie-2027-budget-familial-depenses-especes-partage-a-deux.mjs';

const SLUG = 'application-gestion-de-budget-algerie-2027-budget-familial-depenses-especes-partage-a-deux';
const FIGURES = ['libre', 'cash', 'deux', 'annee', 'partage'];
const DATE = '2026-12-29';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  apis: '/api-livraison-paiement-algerie/',
  fintech: '/fintech-algerie/',
  apps: '/top-entreprises-developpement-application-algerie/',
  appsm: '/entreprises-developpement-application-mobile-algerie/',
  sm: '/developpement-logiciel-sur-mesure-algerie/',
  societe: '/blog/logiciel-suivi-budgetaire-algerie-2027-budget-par-centre-de-cout-engage-realise-reste-a-engager-atterrissage-ecarts-transferts-entre-lignes/',
  achats: '/blog/tout-le-monde-achete-et-personne-ne-sait-combien-on-a-depense-demandes-d-achat-application-algerie-2027-approbation-budget-engage-bon-commande/',
  wallet: '/blog/creer-une-application-de-paiement-algerie-2027-portefeuille-electronique-transfert-d-argent/',
  ocr: '/blog/lire-factures-bons-de-commande-pieces-par-ia-algerie-2027-photo-en-champs-verifies-schema-controles-validation-humaine-erp/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  monetiser: '/blog/monetiser-une-application-mobile-algerie-2027-comment-une-app-gagne-de-l-argent-six-modeles/',
  otp: '/blog/connexion-otp-sms-whatsapp-application-algerie-2027-numero-de-telephone-code-cout-par-envoi-fraude-passkeys/',
  simulateur: '/blog/creer-un-simulateur-en-ligne-algerie-2027-questions-fourchette-arrondis-demande-de-devis/',
  notif: '/blog/notifications-application-algerie-2027-push-sms-whatsapp-boite-in-app-quel-canal-pour-quel-message-pourquoi-elles-n-arrivent-pas-cout-par-envoi/',
  arfr: '/blog/application-en-arabe-et-en-francais-algerie-2027-droite-a-gauche-chiffres-dates-polices-traductions-darija-ce-qu-on-construit/',
  publier: '/blog/comment-publier-une-application-algerie-2027-google-play-app-store-compte-au-nom-de-l-entreprise-tests-revue-refus-huit-semaines/',
  mesure: '/blog/mesurer-qu-une-ia-marche-avant-la-production-algerie-2027-jeu-d-evaluation-taux-d-erreur-hallucinations-regressions-seuil-de-livraison/',
  cahier: '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/',
  recette: '/blog/cahier-de-recette-informatique-algerie-2027-exemple-rempli-tester-une-application-avant-de-signer/',
  gsms: 'https://support.google.com/googleplay/android-developer/answer/10208820?hl=en',
  gfin: 'https://support.google.com/googleplay/android-developer/answer/13849271?hl=en',
  apple: 'https://developer.apple.com/app-store/review/guidelines/',
  gsuppr: 'https://support.google.com/googleplay/android-developer/answer/13327111?hl=en',
  iso: 'https://www.six-group.com/dam/download/financial-information/data-center/iso-currrency/lists/list-one.xml',
  mdn: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/EPSILON',
  owasp: 'https://cheatsheetseries.owasp.org/cheatsheets/Mobile_Application_Security_Cheat_Sheet.html',
  widget: 'https://developer.android.com/develop/ui/views/appwidgets/overview',
  vision: 'https://platform.claude.com/docs/en/build-with-claude/vision',
};

const CONTENT = {
  fr: {
    kind: 'Fondateurs, startups, banques, assurances, associations · Le budget d’un ménage · Algérie · 2027',
    title: 'Application de gestion de budget en Algérie (2027) : ce qui reste vraiment libre jusqu’au prochain revenu',
    dek: 'Le 12, l’écran affiche 34 000 DA. Le 20, il n’y a plus rien, et aucun chiffre n’était faux. Voici comment construire une application de budget familial qui montre l’argent libre, suit les espèces et accepte deux téléphones dans le même ménage.',
    publishedAt: 'Décembre 2026', readTime: '39 min de lecture', author: 'Symloop', about: ['Application de gestion de budget', 'Application budget familial', 'Application pour gérer son argent', 'Application dépenses', 'Budget familial Excel', 'Application budget couple', 'Partage de dépenses entre amis', 'Créer une application de budget'],
    intro: [
      `**Application de gestion de budget : celle que l’on continue d’ouvrir répond à une seule question, « combien me reste-t-il vraiment jusqu’au prochain revenu ? ».** Pour répondre, elle retire du solde tout ce qui est déjà promis : le loyer, l’école, la part des dépenses qui ne viennent qu’une fois par an. Les catégories et les graphiques passent après. Ce qui décide de sa durée de vie, c’est le temps qu’il faut pour écrire une dépense, et la façon dont elle traite les espèces et deux téléphones dans un même ménage.`,
      `Cette page s’adresse à la personne qui veut construire et lancer une telle application, en Algérie ou depuis l’étranger : fondateur, startup, banque, assurance, association qui apprend à tenir un budget. Aucune connaissance en code n’est nécessaire.`,
      `**Vous ne trouverez ici aucun conseil sur ce qu’il faut dépenser, épargner ou placer.** Une application de budget montre, elle ne fait pas la morale. Cette page suit la même règle.`,
      `**Tout est construit pour l’exemple :** le ménage, son solde, son loyer, ses achats, le week-end de cinq personnes. Les montants sont des unités rondes, faites pour être comptées : une cellule des figures vaut 1 000 DA. Ce ne sont pas des prix du marché. Les pages officielles citées ont été lues le 29 décembre 2026 et peuvent changer.`,
    ],
    sections: [
      { heading: 'Le 12, 34 000 DA. Le 20, plus rien', body: [
        `La scène est construite pour l’exemple. Deux personnes, A et B, partagent un compte. Le 12 du mois, l’application affiche 34 000 DA et un joli graphique en camembert. La machine à laver est en panne, et la pièce coûte 5 000 DA. Ils l’achètent.`,
      ], preOrdered: [
        `**Le 12 au matin,** B a payé 2 000 DA dans un magasin. Le compte ne le montre pas encore, l’application non plus.`,
        `**Le 12 au soir,** la pièce : 5 000 DA.`,
        `**Le 15,** le loyer part : 16 000 DA.`,
        `**Le 18,** l’école demande le trimestre : 5 000 DA.`,
        `**Le 19,** le téléphone et internet : 2 000 DA.`,
        `**Du 12 au 20,** les petits achats de tous les jours : 4 000 DA.`,
      ], after: [
        `Additionnez : 2 + 5 + 16 + 5 + 2 + 4 = 34. **Le 20, il ne reste rien, et le prochain revenu arrive le 30.** Dix jours.`,
        `Aucun chiffre de l’écran n’était faux. L’application répondait à « combien y a-t-il ? ». Le ménage avait besoin de savoir « combien est libre ? ». **Un solde est un fait sur hier. Ce qui reste est une promesse sur les jours à venir.** Toute la page part de là.`,
      ] },
      { heading: 'En bref : huit décisions qui comptent', body: [
        `Chacune a sa partie plus bas.`,
      ], list: [
        `**Un seul grand nombre sur le premier écran :** l’argent libre jusqu’au prochain revenu.`,
        `**Ce nombre s’explique en une touche,** ligne par ligne.`,
        `**Retirer des espèces n’est pas une dépense.** L’argent change de place.`,
        `**Deux achats identiques ne sont pas forcément un doublon.** Seules les personnes le savent.`,
        `**La dépense qui casse le mois vient une fois par an, et sa date est connue.**`,
        `**Le mois va d’un revenu au suivant,** pas du 1er au 31.`,
        `**L’argent se garde en nombres entiers de centimes.**`,
        `**Une IA peut proposer une dépense.** Elle ne décide pas et ne juge pas.`,
      ], after: [
        `**Ce que cette page ne couvre pas.** Le budget d’une société, avec ses services et ses montants engagés : [le suivi budgétaire](${L.societe}) et [les demandes d’achat](${L.achats}). Garder ou envoyer l’argent des gens : [le portefeuille électronique](${L.wallet}). Une question posée une seule fois sur un site : [le simulateur en ligne](${L.simulateur}).`,
      ] },
      { heading: 'Un cahier, une application existante, ou la vôtre ?', body: [
        `Il y a trois cas. Dans les deux premiers, vous n’avez rien à construire.`,
      ], preOrdered: [
        `**Vous voulez tenir votre propre budget.** Un cahier suffit, ou un tableau de budget familial sur Excel : une ligne par dépense, une ligne par somme promise, une soustraction. Le modèle vide de cette page fonctionne sur papier.`,
        `**Une application existante couvre votre besoin.** Essayez-en deux pendant un mois entier, avec un vrai retrait d’espèces et deux téléphones. Si elles répondent, gardez-les.`,
        `**Vous servez un public précis.** Sa langue, ses revenus irréguliers, ses espèces, ses proches à l’étranger, ou un service autour : l’atelier d’une association, l’accueil d’une assurance. Là, construire a un sens.`,
      ], after: [
        `**L’essai qui tranche :** racontez la scène du 12 à une application existante. Affiche-t-elle 34 000 ou 6 000 ?`,
      ] },
      { heading: 'Pour qui ? Un seul public d’abord', body: [
        `« Tout le monde a un budget » est vrai, et ne donne aucun premier écran. Quatre publics, quatre applications différentes.`,
      ], list: [
        `**Un couple.** Deux téléphones, un même argent. La question difficile : qui a déjà noté cet achat ? Une application de budget pour couple commence par là.`,
        `**Des étudiants en colocation.** Des dépenses communes, des départs, des semaines où l’un n’est pas là. La question difficile : qui doit combien à qui ?`,
        `**Un petit commerçant.** La caisse du magasin et celle de la maison sont dans la même poche. La question difficile : à qui était cet argent ? Deux espaces séparés, et un mouvement visible entre les deux.`,
        `**Une famille aidée par un proche à l’étranger.** Deux pays, deux monnaies, des dates qui bougent. La question difficile : qu’est-ce qui est arrivé, et qu’est-ce qui est seulement promis ?`,
      ], after: [
        `**Choisissez-en un, et écrivez sa question difficile en tête du projet.** Les trois autres viendront, ou ne viendront pas. La suite de cette page prend le couple comme fil, et signale ce qui change pour les autres.`,
      ] },
      { heading: 'Combien est vraiment libre ? Six choses à savoir le 12', body: [
        `Reprenons nos 34 000 DA, le 12, avec un revenu attendu le 30. Il reste 18 jours, du 12 au 29 compris. La figure commence avec une seule information, le loyer, parce que c’est la première que l’on pense à écrire. Retirez-la : vous retrouvez l’écran de la scène.`,
        `**Ajoutez ce que l’application sait, une information à la fois.**`,
      ], visual: 'libre', after: [
        `**Sans rien savoir :** 34 000 DA « libres », 1 888 DA par jour. **Avec le loyer :** 18 000 DA. **Avec les cinq informations sûres :** 6 000 DA, soit 333 DA par jour, arrondi vers le bas.`,
        `Le calcul tient en une ligne : 34 − 16 − 5 − 2 − 2 − 3 = 6. On peut le refaire de tête. C’est voulu : pour croire un nombre, il faut pouvoir le vérifier.`,
        `**Le sixième bouton est un piège.** Quelqu’un a promis de rembourser 4 000 DA. Si l’application les compte, elle annonce 10 000 DA libres. Tant que l’argent n’est pas arrivé, il s’affiche à part, avec la mention « promis, pas reçu ».`,
        `La règle générale : **ce qui sort est retiré dès qu’on le sait ; ce qui entre est ajouté quand c’est arrivé.** Ainsi, quand un remboursement tarde, l’écran annonce trop peu plutôt que trop.`,
      ] },
      { heading: 'Un seul nombre, et son explication en une touche', body: [
        `Le premier écran porte un nombre, une date et une phrase : « 6 000 DA libres jusqu’au 30 ». Pas de graphique, pas de tableau de bord.`,
      ], preOrdered: [
        `**On touche le nombre, et il s’ouvre.** Solde, sommes promises, achats de l’autre personne, part de l’année : chaque ligne avec son montant et sa date.`,
        `**Chaque ligne se touche aussi.** « Loyer, le 15 » mène au loyer, que l’on peut corriger.`,
        `**L’âge du solde est écrit.** « Solde saisi ce matin » ne vaut pas « solde saisi il y a neuf jours ».`,
        `**Le « par jour » vient en petit, dessous.** Il aide certaines personnes, en inquiète d’autres. Laissez-les le masquer.`,
      ], after: [
        `**Un champ de plus change tout : « et si j’achète ? »** On tape 5 000, et l’écran répond « il resterait 1 000 DA, soit 55 DA par jour ». L’application ne dit ni oui ni non. Dans notre scène, la pièce aurait peut-être été achetée quand même, mais en le sachant.`,
        `Un nombre négatif s’affiche aussi, sans rouge ni alarme : « il manque 2 000 DA d’ici le 30 ». C’est une information, pas une faute.`,
      ] },
      { heading: 'L’écran du 12, rempli', body: [
        `Voici cet écran pour le ménage de l’exemple, tel que A le lit le 12 au matin. Montants construits.`,
      ], list: [
        `**Libre jusqu’au 30 :** 6 000 DA.`,
        `**Par jour :** 333 DA pendant 18 jours, arrondi vers le bas.`,
        `**Solde du compte :** 34 000 DA, saisi ce matin à 8 h par A.`,
        `**Promis, loyer, le 15 :** 16 000 DA.`,
        `**Promis, école, le 18 :** 5 000 DA.`,
        `**Promis, téléphone et internet, le 19 :** 2 000 DA.`,
        `**Mis de côté pour l’année :** 3 000 DA.`,
        `**Déjà dépensé par B ce matin :** 2 000 DA, pas encore visible sur le compte.`,
        `**En espèces :** 0 DA, portefeuille compté hier soir.`,
        `**Promis, pas reçu, non compté :** remboursement de 4 000 DA.`,
        `**Et si j’achète la pièce à 5 000 DA ?** Il resterait 1 000 DA, soit 55 DA par jour.`,
      ], after: [
        `Onze lignes, dont une seule est grande. Les dix autres existent pour que l’on croie la première.`,
      ] },
      { heading: 'Le modèle vide, à copier sur papier', body: [
        `Remplissez-le avec un ménage de votre public, sans application. Dix personnes et dix feuilles vous apprendront où votre idée coince.`,
      ], preOrdered: [
        `**Aujourd’hui, le :** …`,
        `**Prochain revenu attendu le :** … Est-il sûr ? …`,
        `**Sur le compte :** … , vérifié le …`,
        `**En espèces, compté :** …`,
        `**Déjà promis avant cette date :** quoi … , combien … , quel jour …`,
        `**Déjà payé mais pas encore visible :** par qui … , combien …`,
        `**Ce qui vient une fois par an :** quoi … , quel mois … , part de ce mois …`,
        `**Promis à nous, pas reçu :** … Ne pas l’additionner.`,
        `**Libre = compte + espèces − promis − payé non visible − part de l’année :** …`,
        `**Jours jusqu’au prochain revenu :** … Libre par jour, arrondi vers le bas : …`,
      ], after: [
        `**Notez la ligne où la personne hésite.** C’est votre deuxième écran.`,
      ] },
      { heading: 'Écrire une dépense avant de ranger le téléphone', body: [
        `Une dépense écrite dix secondes après l’achat existe. Une dépense remise « à ce soir » n’existe pas toujours. Tout l’écran de saisie sert cette différence.`,
      ], preOrdered: [
        `**Le montant d’abord,** sur de grandes touches, dès l’ouverture. Pas un formulaire.`,
        `**Une catégorie devinée ensuite,** d’après les saisies précédentes, déjà cochée. Une touche la change.`,
        `**Le lieu de l’argent :** compte ou espèces. Le dernier choix est proposé.`,
        `**« Enregistré », tout de suite,** même hors ligne. La note, la photo et le partage s’ajoutent plus tard, ou jamais.`,
        `**« Annuler » reste visible** quelques secondes, au lieu d’une question avant chaque enregistrement.`,
      ], after: [
        `**Mesurez au chronomètre.** Dix vraies personnes, debout, une main prise par un sac, avec leur propre téléphone. Du téléphone verrouillé jusqu’à « enregistré ». Écrivez votre seuil avant l’essai, pas après, et regardez la personne la plus lente.`,
        `Une application de dépenses se juge là. Si dix personnes dépassent votre seuil, retirez un champ et recommencez.`,
      ] },
      { heading: 'Une touche de moins : l’écran d’accueil', body: [
        `Ouvrir l’application prend du temps. Un widget l’évite. La documentation d’Android décrit les widgets comme un aperçu des données et des fonctions les plus importantes d’une application, accessible depuis l’écran d’accueil ([la page](${L.widget})).`,
      ], list: [
        `**Un bouton « dépense »** qui ouvre directement les grandes touches.`,
        `**Le nombre libre, si la personne le veut.** Par défaut, il est masqué : un écran d’accueil se voit par-dessus l’épaule.`,
        `**Rien d’autre.** Un widget n’est pas une deuxième application.`,
      ], after: [
        `Sur iPhone, demandez à voir le même geste sur un appareil réel avant de le promettre.`,
      ] },
      { heading: 'Retirer 10 000 DA n’est pas les dépenser', body: [
        `Voici un autre moment du même ménage, toujours construit : le début du mois. A retire 10 000 DA au distributeur. Sept achats suivent, payés avec ces billets. Cinq sont notés, pour 7 000 DA. Deux ne le sont pas : le marché, 2 000 DA, et un café, 1 000 DA. Le soir, le portefeuille est vide.`,
        `**Choisissez comment l’application traite le retrait.**`,
      ], visual: 'cash', after: [
        `**Le retrait et les achats comptent tous les deux :** 17 000 DA dépensés à l’écran, 10 000 dans la réalité. Les mêmes billets sont comptés à la sortie du distributeur, puis chez le marchand.`,
        `**Seul le retrait compte :** 10 000 DA, le total est juste. Il l’est parce que le portefeuille est vide : un billet encore dans la poche serait compté comme dépensé. Et si l’on demande « à quoi ? », l’application ne sait pas.`,
        `**Le retrait déplace l’argent :** le compte baisse de 10 000, le portefeuille monte de 10 000, et rien n’est dépensé. Chaque achat sort ensuite du portefeuille. Le soir, l’application attend 3 000 DA, la personne en compte 0. Une seule ligne naît : « non noté, 3 000 DA ».`,
        `**Cette ligne n’est pas un reproche.** Elle dit : 7 000 DA sont expliqués, 3 000 ne le sont pas, et le total est juste. La personne peut la compléter, ou la laisser telle quelle pour toujours.`,
        `**Compter le portefeuille a donc sa place dans l’application :** un bouton « combien avez-vous sur vous ? », un nombre, et le reste se calcule. Proposez-le une fois par semaine à qui le souhaite, et jamais comme un contrôle.`,
      ] },
      { heading: 'Un achat, ou deux ? Quand les téléphones se retrouvent', body: [
        `A et B notent chacun de leur côté. Sur une semaine construite, vingt dépenses : onze sur le téléphone A, neuf sur le téléphone B. Le sixième jour, B n’a pas eu de réseau ; ses dépenses sont arrivées le lendemain, avec leur vraie date.`,
        `Cinq paires ont le même jour et le même montant. Trois sont **un seul achat noté deux fois** : les courses, un remède, des chaussures. Deux sont **deux vrais achats** : un taxi chacun, du pain chacun. **Choisissez une règle.**`,
      ], visual: 'deux', after: [
        `**Tout garder :** 40 000 DA comptés pour 31 000 réellement dépensés. L’écart est de 9 000 DA, et l’argent libre paraît plus petit qu’il n’est.`,
        `**Fusionner sans demander :** 29 000 DA. Les trois doublons ont disparu, et deux vrais achats avec eux. Cette erreur est plus gênante que la première : l’application a effacé quelque chose de vrai, sans le dire.`,
        `**Proposer, et demander :** 31 000 DA, le vrai total, contre cinq questions dans la semaine. « Taxi, 1 000 DA, le quatrième jour, sur les deux téléphones : un achat, ou deux ? » Deux boutons. **Seules les personnes connaissent la réponse.**`,
        `Pour poser moins de questions, montrez à B ce que A vient de noter, avant que B ne tape la même chose. Chaque question évitée ainsi vaut mieux qu’une question bien écrite.`,
      ] },
      { heading: 'La même dépense envoyée deux fois : un autre problème', body: [
        `B note le pain dans un escalier. Le réseau coupe. Le téléphone ne sait pas si l’envoi est passé, et recommence. Le serveur reçoit deux fois la même ligne, du même appareil.`,
      ], after: [
        `**Ici, ne demandez rien à personne.** Le téléphone donne à chaque dépense un numéro unique au moment où elle est créée. Le serveur voit deux fois le même numéro, et n’en garde qu’une.`,
        `Distinguez bien les deux cas dans votre projet : **même numéro, même dépense, sans question ; deux numéros qui se ressemblent, une question.** Le reste du travail sans réseau est expliqué dans [construire une application hors ligne](${L.horsligne}).`,
      ] },
      { heading: 'Peu de catégories, et le droit de ne pas choisir', body: [
        `Avec quarante catégories, le graphique est beau et la saisie pénible. Commencez avec peu.`,
      ], list: [
        `**Six ou sept au départ,** avec des mots de tous les jours : maison, manger, transport, santé, école, famille, autre.`,
        `**Le ménage les renomme.** « Voiture de papa » est une meilleure catégorie que « transport », si c’est ce que l’on dit chez soi.`,
        `**« À trier » est une vraie place,** pas une erreur. Une dépense peut y rester, et elle est comptée comme les autres.`,
        `**Renommer ne casse pas le passé.** Les anciennes dépenses suivent la catégorie.`,
        `**Aucune couleur ne juge.** Le café n’est pas rouge, l’école n’est pas verte.`,
      ], after: [
        `**L’argent libre se calcule sans aucune catégorie.** Voilà pourquoi elles peuvent attendre.`,
      ] },
      { heading: 'La dépense d’une fois par an, dont la date est connue', body: [
        `L’assurance, la fête, la rentrée, les habits d’hiver, le voyage dans la famille. Leur mois est connu longtemps à l’avance. Il faut pourtant les payer dans un mois qui a déjà ses propres dépenses.`,
        `Dans l’exemple, ces cinq dépenses font 36 000 DA, et le ménage dispose de 4 000 DA par mois pour elles. L’application met de côté la même part pendant les quelques mois qui précèdent chaque dépense, année après année. **Changez le nombre de mois de préparation.**`,
      ], visual: 'annee', after: [
        `**Sans préparation :** l’argent manque cinq mois sur 12, et le trou le plus profond est de 5 000 DA. **Avec un seul mois,** rien ne s’arrange : les cinq trous arrivent un mois plus tôt.`,
        `**Avec quatre mois :** deux mois en manque, de 1 000 DA. **Avec huit mois :** plus aucun.`,
        `**Au-delà de huit, ce ménage ne gagne plus rien** sur ce point. Ce que l’on échange se voit aussi : sans préparation, sept mois ne portent rien du tout ; avec douze mois de préparation, chaque mois porte 3 000 DA, et il en reste 1 000. Chaque mois devient un peu plus serré, et aucun ne casse.`,
        `**Huit est la réponse de cet exemple, pas une règle.** L’application fait le calcul avec les dates et les montants de chaque ménage, montre les mois en manque, et laisse choisir.`,
      ] },
      { heading: 'Les cinq dépenses, avec leur part', body: [
        `Voici le petit tableau derrière la figure, à reprendre dans votre cahier des charges. Montants construits. La part est celle d’un mois, avec quatre puis huit mois de préparation.`,
      ], list: [
        `**Assurance, février, 9 000 DA :** 2 250 DA par mois sur quatre mois, 1 125 sur huit.`,
        `**Fête, mai, 7 000 DA :** 1 750 DA sur quatre mois, 875 sur huit.`,
        `**Voyage en famille, août, 6 000 DA :** 1 500 DA sur quatre mois, 750 sur huit.`,
        `**Rentrée, septembre, 8 000 DA :** 2 000 DA sur quatre mois, 1 000 sur huit.`,
        `**Vêtements d’hiver, octobre, 6 000 DA :** 1 500 DA sur quatre mois, 750 sur huit.`,
      ], after: [
        `Dans la figure, le total de chaque mois est arrondi au millier supérieur, pour pouvoir compter les cellules.`,
        `**Une fête religieuse avance chaque année dans le calendrier.** L’application garde une date par année, pas un mois fixé pour toujours.`,
        `**Quand l’assurance est payée, sa part disparaît du « promis »** et la dépense entre à sa place. Le nombre libre ne bouge pas ce jour-là. C’est un bon test.`,
      ] },
      { heading: 'Quand le revenu n’a pas de date', body: [
        `Une personne payée à la journée, un commerçant, une couturière. « Du 1er au 31 » ne veut rien dire pour eux.`,
      ], list: [
        `**La période va d’un revenu au suivant.** Elle peut durer trois jours ou cinq semaines.`,
        `**Quand la date est inconnue, la personne donne une date prudente,** et la change d’une touche. L’écran affiche « libre jusqu’au 24, date estimée ».`,
        `**Chaque revenu est distribué à son arrivée :** d’abord les sommes promises les plus proches, puis la part de l’année, puis le libre.`,
        `**Le « par jour » se cache** quand personne ne connaît le nombre de jours. Un nombre inventé serait pire que rien.`,
        `**Pour le commerçant,** l’argent du magasin et celui de la maison sont deux lieux. Prendre dans la caisse pour la maison est un mouvement entre les deux, visible des deux côtés.`,
      ], after: [
        `**Ne dites jamais à quelqu’un que son revenu est irrégulier comme si c’était un défaut.** C’est votre calendrier qui était trop simple.`,
      ] },
      { heading: 'Un ménage, deux pays, deux monnaies', body: [
        `Un proche paie en euros, la famille dépense en dinars. L’envie de tout convertir est forte. Résistez-y en trois règles.`,
      ], preOrdered: [
        `**Gardez le montant et la monnaie d’origine.** « 40 euros, le 9 » reste écrit ainsi, pour toujours.`,
        `**Si la personne veut un total, elle écrit le taux qu’elle a réellement eu,** avec la date. L’application ne propose et ne devine aucun taux.`,
        `**Sans taux écrit, deux totaux s’affichent côte à côte,** un par monnaie. C’est exact, et cela suffit pour voir ce qui reste dans chaque pays.`,
      ], after: [
        `**Une somme promise depuis l’étranger n’est pas libre.** Elle rejoint la ligne « promis, pas reçu », jusqu’au jour où elle arrive.`,
      ] },
      { heading: 'Des dépenses qui s’écrivent sans clavier', body: [
        `Moins on tape, plus on note. Quatre chemins, chacun avec sa limite.`,
      ], preOrdered: [
        `**Lire les SMS d’une banque, sur Android.** Google restreint cette autorisation. Sa page dit que Google Play peut accorder une exception temporaire à une application qui n’est pas l’application de SMS par défaut, quand l’autorisation sert sa fonction principale et qu’il n’existe pas d’autre méthode. La gestion d’argent à partir des SMS figure dans le tableau, avec cet exemple : les applications qui suivent et gèrent un budget. L’autorisation doit être déclarée dans Play Console ([la page](${L.gsms})). **C’est une exception que l’on demande, pas un droit.**`,
        `**Importer un relevé, en CSV.** Un fichier de lignes, que la personne télécharge elle-même. Essayez avec de vrais fichiers : dates, virgules et signes changent d’une source à l’autre. Et cherchez les dépenses déjà notées à la main, avec la même question « un achat, ou deux ? ».`,
        `**Photographier un ticket.** Le total et la date se lisent, la personne vérifie. La méthode complète est dans [lire des documents par IA](${L.ocr}).`,
        `**Dire une phrase.** « Pain et lait, cent quatre-vingts. » Nous y revenons dans la partie sur l’IA.`,
      ], after: [
        `La même page de Google précise qu’une application de budget ne peut pas extraire ni partager l’historique de SMS personnels ou non financiers. **Ne lisez que les messages de l’expéditeur choisi par la personne, et ne sortez rien d’autre du téléphone.**`,
        `**Sur iPhone,** nous n’avons ouvert aucune page officielle sur ce point. À vérifier avec votre développeur avant de le promettre à qui que ce soit.`,
        `Prévoyez donc une application complète sans SMS. Si l’exception est refusée, elle doit rester utile.`,
      ] },
      { heading: 'Se connecter à une banque : demander avant de promettre', body: [
        `L’idée est tentante : le solde arriverait tout seul. Nous ne listons aucune banque qui offre cette connexion à une application de budget, et une absence dans notre liste ne prouve rien. **Demandez à la banque, par écrit.**`,
      ], list: [
        `**Existe-t-il un accès pour une application tierce,** et pour laquelle de ses clientèles ?`,
        `**Que lit-on :** le solde, les mouvements, avec quel retard ?`,
        `**Comment la personne donne son accord,** et comment elle le retire ?`,
        `**Qui répond** quand la connexion s’arrête ?`,
      ], after: [
        `Ce que des fournisseurs documentent publiquement est dans notre liste des [API en Algérie](${L.apis}). Faites vérifier par un juriste ce que votre projet a le droit de faire.`,
        `**Ne demandez jamais à quelqu’un son mot de passe bancaire.** Un solde tapé une fois par semaine, avec sa date, fait un bon premier produit.`,
      ] },
      { heading: 'Ce que Google Play et l’App Store demandent', body: [
        `Une application de gestion de budget parle d’argent. Chaque boutique a ses règles pour cela. Lisez-les avant de dessiner un écran.`,
      ], preOrdered: [
        `**Google Play : une déclaration obligatoire.** Tous les développeurs qui ont une application publiée sur Google Play doivent remplir la déclaration des fonctions financières. C’est vrai aussi pour les tests ouverts et fermés. Si l’application n’offre aucune fonction financière, il faut remplir le formulaire quand même et le certifier ([la page](${L.gfin})).`,
        `**App Store : une phrase à lire deux fois.** La règle 3.2.1 (viii) dit que les applications de négociation, d’investissement ou de gestion d’argent « should be submitted by the financial institution performing such services ». Autrement dit, elles devraient être soumises par l’établissement qui rend ces services. Elle ajoute qu’elles doivent avoir les licences et autorisations nécessaires là où elles sont proposées ([la page](${L.apple})).`,
      ], after: [
        `**Un carnet de dépenses entre-t-il dans cette règle ? C’est à Apple de le dire, pas à nous.** La conséquence est pratique : posez la question à Apple avant de construire, décrivez l’application avec précision, et soumettez très tôt une toute petite version. Une réponse négative reçue avant la construction change un plan. Reçue à la fin, elle peut arrêter le projet.`,
        `Si vous êtes une banque ou une assurance, le compte de publication à votre nom est déjà une partie de la réponse. Le reste, des tests à la revue, est dans [publier une application](${L.publier}).`,
      ] },
      { heading: 'Partir, en deux gestes', body: [
        `Quelqu’un veut supprimer son compte. Google demande, si l’application permet d’en créer un, deux choses : un chemin dans l’application pour supprimer le compte et les données associées, et un lien web où faire la même demande ([la page](${L.gsuppr})).`,
      ], list: [
        `**Le lien web sert à qui a déjà désinstallé l’application,** ou perdu son téléphone.`,
        `**Avant la suppression, un export.** Toutes les dépenses, dans un fichier lisible sans vous.`,
        `**Dans un budget à deux, dites ce qui arrive à l’autre.** Les dépenses communes restent, le nom de la personne partie est remplacé, ses dépenses privées disparaissent.`,
        `**Une confirmation, une date, et c’est fait.** Pas de questionnaire sur les raisons.`,
      ], after: [
        `**Mieux : permettez d’essayer sans compte.** Un ménage d’une personne, sur un téléphone, n’en a pas besoin.`,
      ] },
      { heading: 'Ce que des dépenses racontent, et comment le protéger', body: [
        `Une pharmacie chaque semaine, un avocat, un hôtel. Une liste de dépenses dit beaucoup d’une vie. Traitez-la ainsi dès le premier jour.`,
      ], list: [
        `**L’application se verrouille** avec l’empreinte ou le visage, et un code de secours.`,
        `**Les montants se cachent** dès que l’application passe en arrière-plan, pour qu’ils n’apparaissent pas dans la liste des applications ouvertes.`,
        `**Tout est chiffré,** sur le téléphone et pendant l’envoi. L’aide-mémoire d’OWASP sur la sécurité mobile le demande, et conseille de se méfier des caches, des journaux et des captures en arrière-plan ([la page](${L.owasp})).`,
        `**Rien ne part vers des annonceurs.** Ni les montants, ni les catégories, ni « cette personne vient d’avoir un enfant ».`,
        `**On ne demande pas ce dont on n’a pas besoin.** Pas de pièce d’identité, pas de numéro de compte, pas de date de naissance.`,
        `**Export et suppression** sont dans le premier menu, pas dans une aide en ligne.`,
      ], after: [
        `Pour l’identification, un numéro de téléphone et un code peuvent suffire, avec les limites expliquées dans [la connexion par SMS](${L.otp}). La durée de conservation et les textes à afficher se vérifient avec un juriste.`,
      ] },
      { heading: 'Des centimes entiers, jamais des nombres à virgule', body: [
        `Voici un détail technique à exiger, parce qu’il ne se voit pas dans une démonstration. Pour un ordinateur, 0,1 + 0,2 ne fait pas exactement 0,3. La documentation de Mozilla montre le résultat, 0,30000000000000004 ([la page](${L.mdn})).`,
      ], list: [
        `**On enregistre des nombres entiers de centimes.** 180 DA devient 18 000 centimes. L’affichage remet la virgule.`,
        `**Le nombre de décimales dépend de la monnaie.** La liste ISO 4217 publiée le 17 septembre 2026 en donne deux au dinar algérien et trois au dinar tunisien ([la liste](${L.iso})).`,
        `**Chaque montant voyage avec sa monnaie,** en trois lettres : DZD, EUR, TND.`,
        `**Un arrondi est une règle écrite,** pas un hasard. Vers le bas pour « libre par jour », par exemple.`,
      ], after: [
        `**La question à poser :** « Comment stockez-vous 0,10 dinar ? » La bonne réponse est un nombre entier et une monnaie.`,
      ] },
      { heading: '« Cinq mille » : dinars ou centimes ?', body: [
        `Quelqu’un dit « cinq mille » et pense à 50 DA, parce qu’il compte en centimes. Il tape 5 000. L’application enregistre 5 000 DA, cent fois trop, et le nombre libre s’effondre. L’exemple est construit ; essayez-le avec votre propre entourage.`,
      ], list: [
        `**L’unité est écrite à côté du montant,** en grand, pendant la saisie : « 5 000 DA ».`,
        `**Le montant s’écrit aussi en mots,** juste avant l’enregistrement : « cinq mille dinars ».`,
        `**Un montant inhabituel pour cette catégorie déclenche une question,** une seule : « 5 000 DA, ou 50 DA ? » Deux boutons.`,
        `**Un réglage permet de saisir en centimes** à qui compte ainsi. L’affichage montre alors les deux.`,
      ], after: [
        `**Et la correction prend deux touches,** même trois semaines plus tard. Un zéro de trop ne doit pas gâcher un mois.`,
      ] },
      { heading: 'À deux, sans tout se dire', body: [
        `Partager un budget n’oblige pas à partager chaque achat. Un cadeau, un café, un rendez-vous : certaines dépenses restent à une personne.`,
      ], preOrdered: [
        `**Chaque dépense est commune ou personnelle.** Le choix se fait à la saisie, et se change.`,
        `**Une dépense personnelle prend une des deux formes,** décidées ensemble au départ : un montant sans détail, ou rien du tout si elle est payée avec un argent personnel, mis à part.`,
        `**Le nombre libre reste juste pour les deux.** Si l’argent commun baisse, le montant apparaît, même sans détail.`,
        `**L’application n’annonce jamais une dépense personnelle comme une découverte.** Ni « B a masqué 3 dépenses », ni badge, ni alerte.`,
      ], after: [
        `**Montrez ce réglage dès l’invitation de la deuxième personne,** avec des mots simples. Une règle connue des deux n’est pas un secret.`,
        `Prévoyez aussi une sortie : l’un des deux peut quitter le budget seul, sans demander l’accord de l’autre.`,
      ] },
      { heading: 'Rappeler sans gronder', body: [
        `Un rappel propose un geste et n’accuse personne. Cinq règles suffisent.`,
      ], list: [
        `**Un par jour au plus,** à l’heure choisie par la personne, et désactivé tant qu’elle ne l’a pas voulu.`,
        `**Il propose un geste :** « quelque chose à noter aujourd’hui ? », avec les grandes touches juste derrière.`,
        `**Il annonce ce qui vient :** « le loyer part dans trois jours, il est déjà mis à part ».`,
        `**Il ne contient aucun montant** sur un écran verrouillé.`,
        `**Après une semaine sans saisie, il se tait,** puis propose de repartir d’un solde neuf.`,
      ], after: [
        `À bannir : « vous avez encore trop dépensé », « attention », les visages tristes. Le choix du canal est dans [quel canal pour quel message](${L.notif}).`,
      ] },
      { heading: 'Trois langues, un seul budget', body: [
        `Dans un même ménage, l’un lit en arabe, l’autre en français, un enfant répond en anglais. Chacun choisit sa langue, et tous voient les mêmes lignes.`,
      ], list: [
        `**Les catégories de départ sont traduites. Celles du ménage ne le sont pas :** « voiture de papa » reste « voiture de papa ».`,
        `**En arabe, l’écran va de droite à gauche,** et 34 000 se lit toujours dans le même sens.`,
        `**Écrivez les pluriels pour de vrai.** Un jour, deux jours, trois jours, onze jours : l’arabe a une forme pour chacun de ces cas.`,
        `**Trouvez les mots avec des gens.** « Libre », « disponible », « il me reste » : lisez les trois à dix personnes, et gardez celui qu’elles répètent.`,
      ], after: [
        `Les pièges de mise en page sont dans [construire en arabe et en français](${L.arfr}).`,
      ] },
      { heading: 'Entre amis : trois remboursements au lieu de vingt', body: [
        `C’est la seule partie où le ménage laisse la place à un groupe. Un week-end construit : cinq personnes, D, K, M, R et S, sept achats, 38 100 DA en tout. Trois personnes ont payé.`,
      ], list: [
        `**D :** la maison, 10 000 DA pour les cinq ; un panier, 3 000 DA pour D, K et R.`,
        `**M :** les courses, 5 000 DA pour les cinq ; un repas, 8 000 DA pour tous sauf R.`,
        `**S :** le bateau, 10 000 DA pour les cinq ; deux cafés, 2 000 DA pour D et S ; le parking, 100 DA pour D, K et S.`,
        `**Choisissez une façon de se rembourser.** Les cinq finissent quittes dans les trois cas.`,
      ], visual: 'partage', after: [
        `**Achat par achat :** 20 remboursements et 29 066 DA qui changent de main. **Deux par deux,** en compensant ce que chaque paire se doit : 9 remboursements, 17 066 DA. **Tout le groupe ensemble : 3 remboursements, 14 033 DA.**`,
        `R donne 6 000 DA à M. K donne 3 967 DA à D et 4 066 DA à S. C’est tout. Nous avons essayé toutes les possibilités : pour ce week-end, il n’existe pas de solution à deux remboursements.`,
        `**Entre amis, la question n’est pas « qui a payé quoi », mais « combien de gestes pour être quittes ».** Une application de partage de dépenses montre d’abord cette courte liste, puis le détail à qui le demande.`,
        `Une réserve honnête : dans la solution courte, R rembourse M, même pour ce que D ou S ont payé. Expliquez-le en une phrase à l’écran, ou quelqu’un croira à une erreur.`,
      ] },
      { heading: '100 DA entre trois : qui prend le dinar qui reste ?', body: [
        `Le parking coûte 100 DA, pour D, K et S. Cela ne tombe pas juste. Dans l’exemple, l’unité est le dinar entier.`,
      ], preOrdered: [
        `**K et D doivent 33 DA chacun.** 33 + 33 + 34 = 100.`,
        `**S, qui a payé, garde 34 DA à sa charge.** C’est la règle de l’exemple : ce qui ne se divise pas reste à la personne qui a payé.`,
        `**Une autre règle est possible,** le premier de la liste, ou chacun à son tour. Il en faut une, écrite, et toujours la même.`,
      ], after: [
        `**Le test ne change jamais : la somme des parts égale l’addition.** Pas 99, pas 99,99. Essayez aussi 1 DA entre cinq.`,
        `L’application enregistre des remboursements ; elle ne déplace pas l’argent. Si vous voulez qu’elle l’envoie, c’est un autre produit, avec d’autres obligations : voyez [l’application de paiement](${L.wallet}).`,
      ] },
      { heading: 'Ce que l’IA propose, et ce que la personne garde', body: [
        `Une personne dicte ou écrit : « قضيت deux pains et du lait 180 ». Un mot de darija, des mots français, un montant. Un modèle d’IA peut en faire une proposition.`,
      ], preOrdered: [
        `**Deux lignes proposées :** « pain, quantité 2 » et « lait ». **Une question :** « 180 DA pour le tout, ou pour le lait seul ? » La phrase ne le dit pas, donc le modèle demande.`,
        `**Un ticket photographié :** total, date, magasin, et la photo à côté pour vérifier. La documentation d’Anthropic prévient que son modèle peut faire des erreurs sur des images de mauvaise qualité, tournées ou très petites ([la page](${L.vision})). Un ticket froissé, pris de travers, réunit deux de ces défauts.`,
        `**« Il me reste combien ? »** Le modèle appelle le calcul de l’application et lit son résultat : « 6 000 DA jusqu’au 30, une fois le loyer et l’école mis à part ». Il n’additionne rien lui-même.`,
      ], after: [
        `**Cinq interdits, à écrire dans le projet :** enregistrer sans accord, bloquer un achat, juger une dépense, comparer un ménage à un autre, vendre un produit au milieu d’une réponse.`,
        `**Mesurez avec vos propres phrases,** recueillies auprès de votre public, darija comprise : combien de lignes justes, combien de questions, combien d’inventions. La méthode est dans [mesurer qu’une IA marche](${L.mesure}).`,
        `Si les phrases et les tickets ne doivent pas sortir, l’IA peut tourner en Europe ou sur vos propres serveurs : voyez [nos systèmes d’IA](${L.ai}).`,
      ] },
      { heading: 'Le premier mois : quatre choses à mesurer', body: [
        `Regardez l’usage, pas les dépenses des gens. Ces quatre nombres se calculent sans lire un seul achat.`,
      ], preOrdered: [
        `**Les dépenses écrites le jour même,** sur toutes les dépenses écrites. Si ce nombre baisse, la saisie est trop longue.`,
        `**Les personnes qui ouvrent encore l’application au trentième jour,** parmi celles du premier. Dites-le à votre équipe tel quel, sans l’embellir.`,
        `**L’écart trouvé en comptant le portefeuille.** Il mesure l’oubli, et votre écran, pas la personne.`,
        `**Les questions posées par l’application, par ménage et par semaine.** Trop de « un achat, ou deux ? » et l’on répond au hasard.`,
      ], after: [
        `**Un cinquième point, à demander de vive voix :** « Le nombre affiché vous a-t-il déjà surpris ? » Chaque surprise est une ligne qui manque dans l’explication.`,
      ] },
      { heading: 'Vivre sans vendre les données', body: [
        `Cette application sait ce qu’un ménage achète, et quand. Revendre cette connaissance n’est pas un modèle que nous proposons. Écrivez dès maintenant que vous ne le ferez pas, à un endroit que les gens lisent.`,
        `D’autres chemins existent : un abonnement pour les fonctions à plusieurs, une licence payée par l’association ou l’assurance qui offre l’application à son public, un atelier autour. Les modèles, avec leurs conditions, sont comparés dans [monétiser une application](${L.monetiser}).`,
      ], after: [
        `**Une règle à tenir :** la personne doit pouvoir dire en une phrase qui vous paie.`,
      ] },
      { heading: 'Neuf erreurs à repérer sur une maquette', body: [
        `Passez vos premiers écrans devant cette liste.`,
      ], list: [
        `**Le camembert en premier,** et l’argent libre trois menus plus loin.`,
        `**Quarante catégories** avant la première dépense.`,
        `**Une connexion à la banque annoncée** avant un accord écrit.`,
        `**Des montants à virgule** dans la base de données.`,
        `**Des doublons fusionnés en silence.**`,
        `**Le retrait compté comme une dépense,** en plus des achats.`,
        `**Un remboursement promis ajouté au solde.**`,
        `**Des messages qui font la morale,** même avec humour.`,
        `**Un compte obligatoire** avant d’avoir vu un seul écran utile.`,
      ], after: [
        `**L’épreuve de la scène :** entrez les 34 000 DA, le loyer, l’école et le reste. Si l’écran n’affiche pas 6 000, cherchez pourquoi avant d’aller plus loin.`,
      ] },
      { heading: 'La première version : un public, un nombre, deux téléphones', body: [
        `Voici ce qui entre, et ce qui attend.`,
      ], preOrdered: [
        `**Un seul public,** dont vous connaissez dix ménages.`,
        `**Un seul nombre,** l’argent libre, et son explication en une touche.`,
        `**Les sommes promises,** avec leur date, et les dépenses d’une fois par an.`,
        `**La saisie rapide,** même hors ligne.`,
        `**Les espèces comme un lieu,** avec le comptage du portefeuille.`,
        `**Deux téléphones,** et la question « un achat, ou deux ? ».`,
        `**L’export et la suppression.**`,
      ], after: [
        `**Ce qui attend :** les graphiques, les SMS, les photos, l’IA, les groupes d’amis, la deuxième monnaie, sauf si votre public ne peut pas s’en passer. Pour une famille aidée depuis l’étranger, la deuxième monnaie passe devant.`,
      ] },
      { heading: 'Dix ménages, quatre semaines, et leur cahier à côté', body: [
        `L’essai qui compte dure un mois entier, avec un vrai loyer et une vraie fin de mois.`,
      ], preOrdered: [
        `**Chaque ménage garde son cahier,** ou la méthode qu’il avait, et utilise l’application en même temps. C’est un double travail : dites-le, et fixez une date de fin.`,
        `**Une fois par semaine,** un appel court : qu’avez-vous noté sur le papier et pas dans l’application ? Pourquoi ?`,
        `**À la fin, comparez les deux totaux,** ménage par ménage, puis cherchez les lignes qui les séparent.`,
        `**Demandez aux ménages de vous donner les écarts, pas leurs achats.** Vous n’avez pas besoin de savoir ce qu’ils ont acheté.`,
      ], after: [
        `**Un écart n’est pas un échec.** Chaque ligne manquante désigne un écran à changer, ou un cas que vous n’aviez pas prévu.`,
      ] },
      { heading: 'Douze phrases pour votre cahier des charges', body: [
        `« Une application simple et complète » ne se vérifie pas. Celles-ci se vérifient, une par une.`,
      ], preOrdered: [
        `**Le premier écran affiche l’argent libre et la date du prochain revenu.**`,
        `**Une touche sur ce nombre montre toutes les lignes qui le composent, et leur somme est exacte.**`,
        `**Un revenu promis et non reçu n’entre jamais dans l’argent libre.**`,
        `**Une dépense s’enregistre avec un montant seul, y compris hors ligne.**`,
        `**Un retrait au distributeur ne change pas le total des dépenses.**`,
        `**Compter le portefeuille crée au plus une ligne « non noté », modifiable.**`,
        `**Deux dépenses identiques venues de deux téléphones ne sont jamais fusionnées sans réponse d’une personne.**`,
        `**Une dépense envoyée deux fois par le même téléphone n’est enregistrée qu’une fois.**`,
        `**Tous les montants sont des nombres entiers dans la plus petite unité de leur monnaie.**`,
        `**La somme des parts d’une addition partagée égale toujours l’addition.**`,
        `**Les montants sont masqués quand l’application passe en arrière-plan.**`,
        `**Le compte et ses données se suppriment depuis l’application et depuis une page web, après un export.**`,
      ], after: [
        `Pour le reste du document, voyez [le cahier des charges d’une application](${L.cahier}). Le jour de la livraison, passez les douze phrases une par une avec [une fiche de recette remplie](${L.recette}).`,
      ] },
      { heading: 'Douze situations, et ce que l’écran répond', body: [
        `Chaque ligne donne la situation, ce que fait la personne, puis ce que montre l’application. Complétez avec les cas de votre public.`,
      ], preOrdered: [
        `**Revenu en retard.** Elle repousse la date. L’application recalcule : même argent libre, plus de jours, moins par jour.`,
        `**Article remboursé par le magasin.** Elle ouvre la dépense et touche « remboursé ». L’application ajoute une ligne liée à la première, sans l’effacer.`,
        `**Un zéro de trop.** Elle corrige le montant. L’application garde l’ancienne valeur dans l’historique et recalcule.`,
        `**Moitié carte, moitié espèces.** Elle partage la dépense en deux lieux. L’application montre un seul achat et deux sorties.`,
        `**Deux jours hors ligne.** Elle continue de noter. L’application affiche « 6 dépenses à envoyer », puis les envoie avec leur vraie date.`,
        `**Même achat noté par les deux.** L’un des deux répond « un seul ». L’application garde une ligne, avec les deux auteurs.`,
        `**Il manque de l’argent dans le portefeuille.** Elle tape ce qu’elle compte. L’application crée la ligne « non noté ».`,
        `**Changement de téléphone.** Elle se connecte sur le nouveau. L’application retrouve tout, et propose de fermer l’accès de l’ancien.`,
        `**L’un des deux quitte le budget.** Il touche « quitter ». L’application lui remet ses données ; l’autre garde les dépenses communes.`,
        `**Abonnement arrêté.** Elle n’a rien à faire. L’application garde la lecture et l’export, et ferme les fonctions payantes.`,
        `**Un mois sans aucune saisie.** Elle revient. L’application propose un nouveau solde de départ, sans demander de rattraper le mois.`,
        `**Dépense en euros.** Elle choisit la monnaie. L’application garde les euros, et ne convertit que si un taux est écrit.`,
      ], after: [
        `**Une situation sans réponse écrite sera tranchée par le développeur, seul,** un soir de livraison.`,
      ] },
      { heading: 'Huit mots pour parler avec l’équipe technique', body: [
        `Une phrase par mot.`,
      ], list: [
        `**Registre, ou ledger.** La liste de tous les mouvements ; chaque solde se recalcule à partir d’elle.`,
        `**Virement interne, ou transfer between accounts.** Un mouvement entre deux lieux du même ménage, comme un retrait ; il ne change pas le total des dépenses.`,
        `**Clé d’idempotence, ou idempotency key.** Le numéro unique qui permet de recevoir deux fois la même dépense et de n’en garder qu’une.`,
        `**Résolution de conflit, ou conflict resolution.** La règle qui dit quoi faire quand deux téléphones ont modifié la même ligne.`,
        `**Plus petite unité, ou minor unit.** Le centime pour le dinar algérien ; on enregistre des unités entières.`,
        `**Données locales d’abord, ou local-first.** L’application écrit sur le téléphone, puis envoie.`,
        `**Verrou biométrique, ou biometric lock.** L’ouverture par l’empreinte ou le visage.`,
        `**Export des données, ou data export.** Un fichier complet que la personne relit sans votre application.`,
      ] },
      { heading: 'Les meilleures entreprises pour créer une application de gestion de budget en Algérie', body: [
        `Cette page ne classe personne. Nos listes rapportent ce que chaque entreprise publie sur ses propres pages, avec la date de lecture. **Elles n’ont pas vérifié l’expérience des applications de budget.** Voici où regarder.`,
      ], list: [
        `**Pour l’application elle-même :** les [entreprises de développement mobile](${L.appsm}) et les [entreprises de développement d’application](${L.apps}).`,
        `**Pour le serveur, les données et les liens avec l’existant :** le [développement de logiciel sur mesure](${L.sm}).`,
        `**Pour connaître les services d’argent déjà en place :** la liste [fintech en Algérie](${L.fintech}).`,
      ], after: [
        `Puis posez six questions à toutes, la nôtre comprise. **Demandez un écran, pas une réponse.**`,
      ], ordered: [
        `**« Montrez-moi ce que devient un retrait au distributeur. »**`,
        `**« Notez le même taxi sur deux téléphones. Que se passe-t-il ? »**`,
        `**« Coupez le réseau, notez trois dépenses, rallumez. Combien en voyez-vous ? »**`,
        `**« Partagez 100 dinars entre trois personnes. Quelle est la somme des parts ? »**`,
        `**« Comment 0,10 dinar est-il enregistré dans votre base ? »**`,
        `**« Qui dépose l’application chez Apple, et qu’avez-vous demandé avant ? »**`,
      ] },
      { heading: 'Symloop, et votre premier écran', body: [
        `Symloop est une société de logiciel à Alger et à Sétif, avec plus de 100 projets livrés. Elle construit des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA, dont des IA privées, sur les serveurs du client ou en Europe.`,
      ], list: [
        `**Un périmètre écrit avant de commencer.** Les douze phrases de cette page peuvent y entrer telles quelles.`,
        `**Une démonstration toutes les deux semaines.** Demandez-y la scène du 12, avec vos propres montants.`,
        `**Le code et les comptes au nom du client.** Si vous voulez une autre règle, faites-la écrire dans le périmètre.`,
        `**Une note de 5,0 sur Clutch,** à lire à la source.`,
      ], after: [
        `Venez avec une seule chose : votre public, en une phrase, et sa question difficile. Voyez [nos applications mobiles](${L.mobile}) et [le développement de logiciels](${L.soft}), puis [écrivez-nous](${L.contact}).`,
      ] },
      { heading: 'Douze questions sur l’application de budget', faq: [
        { q: 'Comment une application de gestion de budget calcule-t-elle ce qui reste ?', a: `Elle part du solde et des espèces, puis retire ce qui est déjà promis avant le prochain revenu, les achats pas encore visibles et la part des dépenses d’une fois par an. Dans notre exemple construit, un solde de 34 000 DA laisse 6 000 DA libres.` },
        { q: 'Faut-il la connecter à une banque ?', a: `Non. Un solde tapé par la personne, avec sa date, suffit pour un premier produit. Si vous voulez une connexion, demandez à la banque par écrit ce qu’elle offre à une application tierce, avant de l’annoncer.` },
        { q: 'Une application peut-elle lire les SMS de ma banque ?', a: `Sur Android, Google restreint cette autorisation. Il peut accorder une exception temporaire, à déclarer dans Play Console, et cite les applications qui suivent et gèrent un budget parmi les exemples. Sur iPhone, vérifiez avec votre développeur avant de le promettre.` },
        { q: 'Budget familial : Excel ou application ?', a: `Pour un seul ménage et une personne qui tient le fichier, un tableau suffit. Une application se justifie quand on note debout, à deux, avec des espèces, ou quand vous voulez servir un public entier.` },
        { q: 'Comment gérer un budget à deux ?', a: `Chacun note sur son téléphone, et l’application montre à l’un ce que l’autre vient d’écrire. Quand deux dépenses se ressemblent, elle demande « un achat, ou deux ? ». Une dépense personnelle peut rester privée, selon une règle décidée ensemble.` },
        { q: 'Et les espèces ?', a: `Un retrait déplace l’argent du compte vers le portefeuille, sans rien ajouter aux dépenses. Chaque achat sort ensuite du portefeuille. Compter les billets de temps en temps donne une seule ligne « non noté », que l’on complète ou non.` },
        { q: 'Sera-t-elle acceptée sur l’App Store ?', a: `Personne ne peut le promettre. La règle 3.2.1 (viii) d’Apple dit que les applications de gestion d’argent devraient être soumises par l’établissement qui rend ces services. Demandez à Apple si votre carnet de dépenses est concerné, avant de construire.` },
        { q: 'Les données sont-elles en sécurité ?', a: `Cela dépend de choix que vous pouvez vérifier : verrou par empreinte ou visage, montants cachés en arrière-plan, chiffrement, rien vers les annonceurs, export et suppression. Demandez à les voir en démonstration, pas à les lire dans un devis.` },
        { q: 'Peut-elle fonctionner hors ligne ?', a: `Oui, si elle est construite pour cela. La dépense s’écrit d’abord sur le téléphone, avec un numéro unique, puis part quand le réseau revient. Le serveur reconnaît ce numéro et ne l’enregistre pas deux fois.` },
        { q: 'Peut-on partager des dépenses entre amis ?', a: `Oui. L’application note qui a payé et pour qui, puis cherche le plus petit nombre de remboursements. Dans notre exemple de cinq personnes et sept achats, trois remboursements remplacent vingt.` },
        { q: 'Une IA peut-elle noter mes dépenses ?', a: `Elle peut proposer des lignes à partir d’une phrase ou d’une photo de ticket. La personne vérifie et enregistre. L’IA n’invente pas un solde, ne bloque pas un achat et ne juge personne.` },
        { q: 'Par où commencer ?', a: `Par un public et dix ménages que vous connaissez. Faites remplir le modèle vide sur papier, notez où l’on hésite, puis construisez un écran avec un seul nombre. L’essai dure quatre semaines, avec le cahier à côté.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'Un solde est un fait sur hier. Ce qui reste est une promesse sur les jours à venir.' },
      { after: 10, text: 'Cette ligne n’est pas un reproche.' },
      { after: 11, text: 'Seules les personnes connaissent la réponse.' },
    ],
    cta: { eyebrow: 'Votre premier écran', title: 'Combien est libre, jusqu’à quand, et pour qui ?', body: 'Envoyez-nous votre public en une phrase et la question à laquelle il n’a pas de réponse le 12 du mois. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: L.wallet, kind: 'Paiement', name: 'Créer une application de paiement et un portefeuille électronique' },
      { href: L.horsligne, kind: 'Technique', name: 'Construire une application qui marche hors ligne' },
      { href: L.monetiser, kind: 'Modèle', name: 'Comment une application gagne de l’argent' },
      { href: L.societe, kind: 'Entreprise', name: 'Le suivi budgétaire d’une société' },
      { href: L.publier, kind: 'Boutiques', name: 'Publier sur Google Play et l’App Store' },
      { href: L.fintech, kind: 'Liste', name: 'Fintech en Algérie : portefeuilles et transferts' },
    ] },
  },
  en: {
    kind: 'Founders, start-ups, banks, insurers, associations · A household’s budget · Algeria · 2027',
    title: 'Budget app in Algeria (2027): what is really free until the next income',
    dek: 'On the 12th, the screen shows 34,000 DA. On the 20th nothing is left, and no number was wrong. Here is how to build a household budget app that shows the money that is free, tracks cash, and works with two phones in the same home.',
    publishedAt: 'December 2026', readTime: '39 min read', author: 'Symloop', about: ['Budget app', 'Household budget app', 'Money management app', 'Expense tracker app', 'Household budget in Excel', 'Budget app for couples', 'Split expenses app', 'Build a budget app'],
    intro: [
      `**Budget app: the one people keep opening answers a single question, “how much do I really have left until the next income?”.** To answer, it takes everything already promised out of the balance: the rent, the school fees, the share of the expenses that come only once a year. Categories and charts come after. What decides how long it lasts is the time it takes to write an expense down, and the way it handles cash and two phones in the same household.`,
      `This page is for the person who wants to build and launch such an app, in Algeria or from abroad: a founder, a start-up, a bank, an insurer, an association that teaches budgeting. You do not need to know how to code.`,
      `**You will find no advice here on what to spend, save or invest.** A budget app shows; it does not lecture. This page follows the same rule.`,
      `**Everything is constructed for the example:** the household, its balance, its rent, its purchases, the weekend for five. The amounts are round units, made to be counted: one cell in the figures is worth 1,000 DA. They are not market prices. The official pages cited were read on 29 December 2026 and may change.`,
    ],
    sections: [
      { heading: 'On the 12th, 34,000 DA. On the 20th, nothing', body: [
        `The scene is constructed for the example. Two people, A and B, share an account. On the 12th of the month, the app shows 34,000 DA and a pretty pie chart. The washing machine has broken down, and the part costs 5,000 DA. They buy it.`,
      ], preOrdered: [
        `**On the morning of the 12th,** B paid 2,000 DA in a shop. The account does not show it yet, and neither does the app.`,
        `**On the evening of the 12th,** the part: 5,000 DA.`,
        `**On the 15th,** the rent goes out: 16,000 DA.`,
        `**On the 18th,** the school asks for the term: 5,000 DA.`,
        `**On the 19th,** phone and internet: 2,000 DA.`,
        `**From the 12th to the 20th,** small everyday purchases: 4,000 DA.`,
      ], after: [
        `Add it up: 2 + 5 + 16 + 5 + 2 + 4 = 34. **On the 20th nothing is left, and the next income arrives on the 30th.** Ten days.`,
        `No number on the screen was wrong. The app answered “how much is there?”. The household needed to know “how much is free?”. **A balance is a fact about yesterday. What is left is a promise about the days to come.** The whole page starts from there.`,
      ] },
      { heading: 'In short: eight decisions that matter', body: [
        `Each one has its own section further down.`,
      ], list: [
        `**One large number on the first screen:** the money that is free until the next income.`,
        `**That number explains itself in one tap,** line by line.`,
        `**Taking out cash is not an expense.** The money moves from one place to another.`,
        `**Two identical purchases are not always a duplicate.** Only the people know.`,
        `**The expense that breaks the month comes once a year, and its date is known.**`,
        `**The month runs from one income to the next,** not from the 1st to the 31st.`,
        `**Money is stored as whole numbers of centimes.**`,
        `**An AI may suggest an expense.** It does not decide, and it does not judge.`,
      ], after: [
        `**What this page does not cover.** The budget of a company, with its departments and committed amounts: [budget tracking for a business](${L.societe}) and [purchase requests](${L.achats}). Holding or sending people’s money: [the electronic wallet](${L.wallet}). A question asked only once on a website: [the online calculator](${L.simulateur}).`,
      ] },
      { heading: 'A notebook, an existing app, or your own?', body: [
        `There are three cases. In the first two, you have nothing to build.`,
      ], preOrdered: [
        `**You want to keep your own budget.** A notebook is enough, or a household budget in Excel: one line per expense, one line per promised amount, one subtraction. The empty template on this page works on paper.`,
        `**An existing app covers your need.** Try two of them for a whole month, with a real cash withdrawal and two phones. If they do the job, keep them.`,
        `**You serve a specific group of people.** Their language, their irregular income, their cash, their relatives abroad, or a service around the app: an association’s workshop, an insurer’s front desk. Here, building makes sense.`,
      ], after: [
        `**The test that settles it:** enter the scene of the 12th into an existing app. Does it show 34,000 or 6,000?`,
      ] },
      { heading: 'Who is it for? One group first', body: [
        `“Everybody has a budget” is true, and gives you no first screen. Four groups, four different apps.`,
      ], list: [
        `**A couple.** Two phones, the same money. The hard question: who has already written this purchase down? A budget app for couples starts there.`,
        `**Students sharing a flat.** Shared expenses, people moving out, weeks when one of them is away. The hard question: who owes how much to whom?`,
        `**A small shopkeeper.** The shop’s cash and the family’s cash are in the same pocket. The hard question: whose money was that? Two separate spaces, and a visible movement between them.`,
        `**A family supported by a relative abroad.** Two countries, two currencies, dates that move. The hard question: what has arrived, and what is only promised?`,
      ], after: [
        `**Choose one, and write its hard question at the top of the project.** The other three will come later, or not at all. The rest of this page follows the couple, and points out what changes for the others.`,
      ] },
      { heading: 'How much is really free? Six things to know on the 12th', body: [
        `Back to our 34,000 DA, on the 12th, with an income expected on the 30th. There are 18 days left, from the 12th to the 29th inclusive. The figure starts with one piece of information, the rent, because it is the first one people think of writing. Remove it, and you are back at the screen of the scene.`,
        `**Add what the app knows, one piece at a time.**`,
      ], visual: 'libre', after: [
        `**Knowing nothing:** 34,000 DA “free”, 1,888 DA a day. **With the rent:** 18,000 DA. **With the five certain pieces of information:** 6,000 DA, or 333 DA a day, rounded down.`,
        `The calculation fits on one line: 34 − 16 − 5 − 2 − 2 − 3 = 6. Anyone can redo it in their head. That is deliberate: to believe a number, you must be able to check it.`,
        `**The sixth button is a trap.** Somebody has promised to pay back 4,000 DA. If the app counts it, it shows 10,000 DA free. Until the money has arrived, it is shown apart, marked “promised, not received”.`,
        `The general rule: **what goes out is removed as soon as it is known; what comes in is added once it has arrived.** So when a refund is late, the screen shows too little rather than too much.`,
      ] },
      { heading: 'One number, and its explanation in one tap', body: [
        `The first screen holds one number, one date and one sentence: “6,000 DA free until the 30th”. No chart, no dashboard.`,
      ], preOrdered: [
        `**Tap the number, and it opens.** Balance, promised amounts, the other person’s purchases, the yearly share: each line with its amount and its date.`,
        `**Each line can be tapped too.** “Rent, the 15th” leads to the rent, which can be changed.`,
        `**The age of the balance is written.** “Balance entered this morning” does not mean the same as “balance entered nine days ago”.`,
        `**The amount per day comes underneath, in small type.** It helps some people and worries others. Let them hide it.`,
      ], after: [
        `**One more field changes everything: “what if I buy this?”** Type 5,000, and the screen answers “1,000 DA would be left, or 55 DA a day”. The app says neither yes nor no. In our scene, the part might have been bought anyway, but knowingly.`,
        `A negative number is shown too, without red or alarm: “2,000 DA is missing until the 30th”. It is information, not a fault.`,
      ] },
      { heading: 'The screen of the 12th, filled in', body: [
        `Here is that screen for the household of the example, as A sees it on the morning of the 12th. Constructed amounts.`,
      ], list: [
        `**Free until the 30th:** 6,000 DA.`,
        `**Per day:** 333 DA for 18 days, rounded down.`,
        `**Account balance:** 34,000 DA, entered this morning at 8 am by A.`,
        `**Promised, rent, the 15th:** 16,000 DA.`,
        `**Promised, school, the 18th:** 5,000 DA.`,
        `**Promised, phone and internet, the 19th:** 2,000 DA.`,
        `**Set aside for the year:** 3,000 DA.`,
        `**Already spent by B this morning:** 2,000 DA, not yet visible on the account.`,
        `**In cash:** 0 DA, wallet counted last night.`,
        `**Promised, not received, not counted:** a refund of 4,000 DA.`,
        `**What if I buy the part for 5,000 DA?** 1,000 DA would be left, or 55 DA a day.`,
      ], after: [
        `Eleven lines, and only one of them is large. The other ten are there so that people believe the first.`,
      ] },
      { heading: 'The empty template, to copy on paper', body: [
        `Fill it in with a household from your group, without any app. Ten people and ten sheets will show you where your idea gets stuck.`,
      ], preOrdered: [
        `**Today’s date:** …`,
        `**Next income expected on:** … Is it certain? …`,
        `**In the account:** … , checked on …`,
        `**In cash, counted:** …`,
        `**Already promised before that date:** what … , how much … , which day …`,
        `**Already paid but not yet visible:** by whom … , how much …`,
        `**What comes once a year:** what … , which month … , this month’s share …`,
        `**Promised to us, not received:** … Do not add it.`,
        `**Free = account + cash − promised − paid but not visible − yearly share:** …`,
        `**Days until the next income:** … Free per day, rounded down: …`,
      ], after: [
        `**Note the line where the person hesitates.** That is your second screen.`,
      ] },
      { heading: 'Write an expense before the phone goes back in the pocket', body: [
        `An expense written ten seconds after the purchase exists. An expense left “for tonight” does not always exist. The whole entry screen serves that difference.`,
      ], preOrdered: [
        `**The amount first,** on large keys, as soon as the app opens. Not a form.`,
        `**A guessed category next,** based on previous entries, already ticked. One tap changes it.`,
        `**Where the money came from:** account or cash. The last choice is suggested.`,
        `**“Saved”, immediately,** even offline. The note, the photo and the split are added later, or never.`,
        `**“Undo” stays visible** for a few seconds, instead of a question before every save.`,
      ], after: [
        `**Measure it with a stopwatch.** Ten real people, standing, one hand holding a bag, with their own phone. From the locked phone to “saved”. Write your limit before the test, not after it, and look at the slowest person.`,
        `An expense tracker app is judged there. If ten people go over your limit, remove a field and start again.`,
      ] },
      { heading: 'One tap fewer: the home screen', body: [
        `Opening the app takes time. A widget avoids it. Android’s documentation describes widgets as a glance at an app’s most important data and functions, right on the home screen ([the page](${L.widget})).`,
      ], list: [
        `**An “expense” button** that opens the large keys directly.`,
        `**The free amount, if the person wants it.** It is hidden by default: a home screen can be seen over a shoulder.`,
        `**Nothing else.** A widget is not a second app.`,
      ], after: [
        `On iPhone, ask to see the same action on a real device before you promise it.`,
      ] },
      { heading: 'Withdrawing 10,000 DA is not spending it', body: [
        `Here is another moment for the same household, still constructed: the start of the month. A withdraws 10,000 DA at the cash machine. Seven purchases follow, paid with those notes. Five are written down, for 7,000 DA. Two are not: the market, 2,000 DA, and a coffee, 1,000 DA. In the evening, the wallet is empty.`,
        `**Choose how the app treats the withdrawal.**`,
      ], visual: 'cash', after: [
        `**The withdrawal and the purchases both count:** 17,000 DA of expenses on the screen, 10,000 in reality. The same notes are counted when they leave the cash machine, then again at the shop.`,
        `**Only the withdrawal counts:** 10,000 DA, and the total is right. It is right because the wallet is empty: a note still in the pocket would be counted as spent. And if you ask “on what?”, the app does not know.`,
        `**The withdrawal moves the money:** the account goes down by 10,000, the wallet goes up by 10,000, and nothing is spent. Each purchase then leaves the wallet. In the evening, the app expects 3,000 DA and the person counts 0. A single line appears: “not written down, 3,000 DA”.`,
        `**That line is not a reproach.** It says: 7,000 DA is explained, 3,000 is not, and the total is right. The person can complete it, or leave it as it is forever.`,
        `**So counting the wallet belongs in the app:** a button “how much do you have on you?”, one number, and the rest is calculated. Offer it once a week to those who want it, and never as an inspection.`,
      ] },
      { heading: 'One purchase, or two? When the phones meet', body: [
        `A and B each enter expenses on their own phone. In a constructed week, twenty expenses: eleven on phone A, nine on phone B. On the sixth day, B was offline; those expenses arrived the next day, with their true date.`,
        `Five pairs have the same day and the same amount. Three are **one purchase written twice**: the groceries, a medicine, some shoes. Two are **two real purchases**: a taxi each, bread each. **Choose a rule.**`,
      ], visual: 'deux', after: [
        `**Keep everything:** 40,000 DA counted for 31,000 really spent. The gap is 9,000 DA, and the free money looks smaller than it is.`,
        `**Merge without asking:** 29,000 DA. The three duplicates are gone, and two real purchases with them. This error is worse than the first: the app deleted something true and said nothing.`,
        `**Suggest, and ask:** 31,000 DA, the true total, at the cost of five questions in the week. “Taxi, 1,000 DA, day four, on both phones: one purchase, or two?” Two buttons. **Only the people know the answer.**`,
        `To ask fewer questions, show B what A has just written before B types the same thing. A question avoided that way is worth more than a well-written question.`,
      ] },
      { heading: 'The same expense sent twice: a different problem', body: [
        `B enters the bread in a stairwell. The network drops. The phone does not know whether the message got through, and tries again. The server receives the same line twice, from the same device.`,
      ], after: [
        `**Here, there is nobody to ask.** The phone gives each expense a unique number at the moment it is created. The server sees the same number twice and keeps one.`,
        `Keep the two cases apart in your project: **same number, same expense, no question; two numbers that look alike, one question.** The rest of the work without a connection is explained in [building an offline app](${L.horsligne}).`,
      ] },
      { heading: 'Few categories, and the right not to choose', body: [
        `Forty categories make a fine chart and a painful entry screen. Start with few.`,
      ], list: [
        `**Six or seven to begin with,** in everyday words: home, food, transport, health, school, family, other.`,
        `**The household renames them.** “Dad’s car” is a better category than “transport”, if that is what people say at home.`,
        `**“To sort” is a real place,** not an error. An expense may stay there, and it is counted like the others.`,
        `**Renaming does not break the past.** Older expenses follow the category.`,
        `**No colour judges.** Coffee is not red, school is not green.`,
      ], after: [
        `**The free amount is calculated without any category.** That is why they can wait.`,
      ] },
      { heading: 'The once-a-year expense whose date is known', body: [
        `Insurance, the feast, back to school, winter clothes, the trip to the family. Their month is known long in advance. They still have to be paid in a month that already has its own expenses.`,
        `In the example, these five expenses add up to 36,000 DA, and the household has 4,000 DA a month available for them. The app sets aside the same share during the few months before each expense, year after year. **Change the number of months of preparation.**`,
      ], visual: 'annee', after: [
        `**Without preparation:** money falls short in five months out of 12, and the largest shortfall is 5,000 DA. **With only one month,** nothing improves: the five shortfalls arrive one month earlier.`,
        `**With four months:** two months fall short, by 1,000 DA. **With eight months:** none.`,
        `**Beyond eight, this household gains nothing more** on that point. The trade-off is visible too: without preparation, nothing is set aside in seven of the months; with twelve months of preparation, 3,000 DA is set aside every month, and 1,000 is left. Each month becomes a little tighter, and none of them falls short.`,
        `**Eight is the answer for this example, not a rule.** The app runs the calculation with each household’s dates and amounts, shows the months that fall short, and lets people choose.`,
      ] },
      { heading: 'The five expenses, with their share', body: [
        `Here is the small table behind the figure, to use in your specification. Constructed amounts. The share is for one month, with four and then eight months of preparation.`,
      ], list: [
        `**Insurance, February, 9,000 DA:** 2,250 DA a month over four months, 1,125 over eight.`,
        `**Feast, May, 7,000 DA:** 1,750 DA over four months, 875 over eight.`,
        `**Family trip, August, 6,000 DA:** 1,500 DA over four months, 750 over eight.`,
        `**Back to school, September, 8,000 DA:** 2,000 DA over four months, 1,000 over eight.`,
        `**Winter clothes, October, 6,000 DA:** 1,500 DA over four months, 750 over eight.`,
      ], after: [
        `In the figure, the total of each month is rounded up to the next thousand, so that the cells can be counted.`,
        `**A religious feast moves earlier in the calendar each year.** The app keeps one date per year, not a month fixed forever.`,
        `**When the insurance is paid, its share leaves “promised”** and the expense takes its place. The free amount does not move that day. It is a good test.`,
      ] },
      { heading: 'When the income has no fixed date', body: [
        `Someone paid by the day, a shopkeeper, a dressmaker. “From the 1st to the 31st” means nothing to them.`,
      ], list: [
        `**The period runs from one income to the next.** It may last three days or five weeks.`,
        `**When the date is unknown, the person gives a cautious one,** and changes it in one tap. The screen shows “free until the 24th, estimated date”.`,
        `**Each income is shared out when it arrives:** first the nearest promised amounts, then the yearly share, then the free money.`,
        `**The amount per day is hidden** when nobody knows the number of days. An invented number would be worse than none.`,
        `**For the shopkeeper,** the shop’s money and the family’s money are two places. Taking from the till for the home is a movement between them, visible on both sides.`,
      ], after: [
        `**Never tell someone that their income is irregular as if it were a defect.** It is your calendar that was too rigid.`,
      ] },
      { heading: 'One household, two countries, two currencies', body: [
        `A relative pays in euros, the family spends in dinars. It is tempting to convert everything. Three rules help you avoid it.`,
      ], preOrdered: [
        `**Keep the original amount and currency.** “40 euros, on the 9th” stays written that way, forever.`,
        `**If the person wants a total, they write the rate they really had,** with the date. The app neither suggests nor guesses a rate.`,
        `**Without a written rate, two totals are shown side by side,** one per currency. That is accurate, and it is enough to see what is left in each country.`,
      ], after: [
        `**An amount promised from abroad is not free.** It joins the line “promised, not received” until the day it arrives.`,
      ] },
      { heading: 'Expenses that need no typing', body: [
        `The less you type, the more you write down. Four routes, each with its limit.`,
      ], preOrdered: [
        `**Reading a bank’s text messages, on Android.** Google restricts this permission. Its page says that Google Play may grant a temporary exception to an app that is not the default SMS app, when the permission enables its core function and there is currently no alternative method. SMS-based money management appears in the table, with this example: apps that track and manage budget. The permission must be declared in Play Console ([the page](${L.gsms})). **It is an exception you ask for, not a right.**`,
        `**Importing a statement, as CSV.** A file of lines, which the person downloads themselves. Test with real files: dates, commas and signs change from one source to another. And look for expenses already entered by hand, with the same question, “one purchase, or two?”.`,
        `**Photographing a receipt.** The total and the date are read, the person checks. The full method is in [reading documents with AI](${L.ocr}).`,
        `**Saying a sentence.** “Bread and milk, one hundred and eighty.” We return to it in the part about AI.`,
      ], after: [
        `The same Google page states that a budgeting app may not extract or share a person’s history of personal or non-financial text messages. **Read only the messages from the sender the person has chosen, and let nothing else leave the phone.**`,
        `**On iPhone,** we have not opened any official page on this point. To be checked with your developer before you promise it to anyone.`,
        `So plan an app that is complete without text messages. If the exception is refused, it must still be useful.`,
      ] },
      { heading: 'Connecting to a bank: ask before you promise', body: [
        `The idea is tempting: the balance would arrive by itself. We do not list any bank that offers this connection to a budget app, and an absence from our list proves nothing. **Ask the bank, in writing.**`,
      ], list: [
        `**Is there a connection for a third-party app,** and for which of its customers?`,
        `**What can be read:** the balance, the movements, and with what delay?`,
        `**How does the person give their consent,** and how do they withdraw it?`,
        `**Who is responsible** when the connection stops?`,
      ], after: [
        `What providers document publicly is in our list of [APIs in Algeria](${L.apis}). Have a lawyer check what your project is allowed to do.`,
        `**Never ask anyone for their bank password.** A balance typed once a week, with its date, makes a good first product.`,
      ] },
      { heading: 'What Google Play and the App Store ask for', body: [
        `A money management app is about money, and each store has rules for that. Read them before you draw a screen.`,
      ], preOrdered: [
        `**Google Play: a mandatory declaration.** All developers with an app published on Google Play must complete the Financial features declaration. This includes open and closed testing. If the app offers no financial feature, the form must still be completed, and that must be certified ([the page](${L.gfin})).`,
        `**App Store: a sentence to read twice.** Guideline 3.2.1 (viii) says that apps used for financial trading, investing or money management “should be submitted by the financial institution performing such services”. It adds that they must have the necessary licences and permissions in the places where they are offered ([the page](${L.apple})).`,
      ], after: [
        `**Does an expense notebook fall under that guideline? That is for Apple to say, not for us.** The consequence is practical: ask Apple before building, describe the app precisely, and submit a very small version early. A negative answer received before the build changes a plan. Received at the end, it can stop the project.`,
        `If you are a bank or an insurer, a developer account in your own name is already part of the answer. The rest, from testing to review, is in [publishing an app](${L.publier}).`,
      ] },
      { heading: 'Leaving, in two steps', body: [
        `Someone wants to delete their account. If the app lets people create one, Google requires two things: a path inside the app to delete the account and its data, and a web link where the same request can be made ([the page](${L.gsuppr})).`,
      ], list: [
        `**The web link is for those who have already uninstalled the app,** or lost their phone.`,
        `**Before the deletion, an export.** Every expense, in a file that can be read without you.`,
        `**In a budget for two, say what happens to the other person.** Shared expenses stay, the name of the person who left is replaced, their private expenses disappear.`,
        `**One confirmation, one date, and it is done.** No questionnaire about the reasons.`,
      ], after: [
        `**Better still: let people try without an account.** A household of one, on one phone, does not need one.`,
      ] },
      { heading: 'What expenses reveal, and how to protect it', body: [
        `A pharmacy every week, a lawyer, a hotel. A list of expenses says a lot about a life. Treat it as such from the first day.`,
      ], list: [
        `**The app locks** with a fingerprint or a face, and a backup code.`,
        `**Amounts are hidden** as soon as the app goes to the background, so that they do not appear in the list of open apps.`,
        `**Everything is encrypted,** on the phone and in transit. The OWASP cheat sheet on mobile security asks for it, and advises caution with caches, logs and background snapshots ([the page](${L.owasp})).`,
        `**Nothing goes to advertisers.** Not the amounts, not the categories, not “this person has just had a child”.`,
        `**You do not ask for what you do not need.** No identity document, no account number, no date of birth.`,
        `**Export and deletion** are in the first menu, not in a help page.`,
      ], after: [
        `For signing in, a phone number and a code can be enough, with the limits explained in [login by SMS](${L.otp}). How long data is kept and which notices to display should be checked with a lawyer.`,
      ] },
      { heading: 'Whole centimes, never decimal numbers', body: [
        `Here is a technical detail to insist on, because it does not show in a demo. For a computer, 0.1 + 0.2 is not exactly 0.3. Mozilla’s documentation shows the result, 0.30000000000000004 ([the page](${L.mdn})).`,
      ], list: [
        `**Whole numbers of centimes are stored.** 180 DA becomes 18,000 centimes. The display puts the decimal point back.`,
        `**The number of decimals depends on the currency.** The ISO 4217 list published on 17 September 2026 gives two to the Algerian dinar and three to the Tunisian dinar ([the list](${L.iso})).`,
        `**Each amount travels with its currency,** in three letters: DZD, EUR, TND.`,
        `**Rounding is a written rule,** not an accident. Down for “free per day”, for example.`,
      ], after: [
        `**The question to ask:** “How do you store 0.10 dinar?” The right answer is a whole number and a currency.`,
      ] },
      { heading: '“Five thousand”: dinars or centimes?', body: [
        `Someone says “five thousand” and means 50 DA, because they count in centimes. They type 5,000. The app saves 5,000 DA, a hundred times too much, and the free amount collapses. The example is constructed; try it with people around you.`,
      ], list: [
        `**The unit is written next to the amount,** in large type, during entry: “5,000 DA”.`,
        `**The amount is also written in words,** just before saving: “five thousand dinars”.`,
        `**An unusual amount for that category triggers one question,** only one: “5,000 DA, or 50 DA?” Two buttons.`,
        `**A setting allows entry in centimes** for those who count that way. The display then shows both.`,
      ], after: [
        `**And changing it takes two taps,** even three weeks later. One zero too many must not spoil a month.`,
      ] },
      { heading: 'Two people, without telling each other everything', body: [
        `Sharing a budget does not mean sharing every purchase. A present, a coffee, an appointment: some expenses belong to one person.`,
      ], preOrdered: [
        `**Each expense is shared or personal.** The choice is made at entry, and can be changed.`,
        `**A personal expense takes one of two forms,** decided together at the start: an amount without details, or nothing at all if it is paid with personal money kept apart.`,
        `**The free amount stays right for both.** If the shared money goes down, the amount appears, even without details.`,
        `**The app never announces a personal expense as a discovery.** No “B has hidden 3 expenses”, no badge, no alert.`,
      ], after: [
        `**Show this setting when the second person is invited,** in plain words. A rule both people know is not a secret.`,
        `Plan a way out too: either of them can leave the budget on their own, without asking the other to agree.`,
      ] },
      { heading: 'Reminding without scolding', body: [
        `A reminder suggests an action and accuses nobody. Five rules are enough.`,
      ], list: [
        `**One a day at most,** at the time the person chooses, and off until they ask for it.`,
        `**It suggests an action:** “anything to write down today?”, with the large keys right behind it.`,
        `**It announces what is coming:** “the rent goes out in three days, it is already set aside”.`,
        `**It contains no amount** on a locked screen.`,
        `**After a week without an entry, it goes quiet,** then offers to start again from a new balance.`,
      ], after: [
        `Never write: “you have overspent again”, “warning”, sad faces. The choice of channel is in [which channel for which message](${L.notif}).`,
      ] },
      { heading: 'Three languages, one budget', body: [
        `In the same household, one person reads Arabic, another French, and a child answers in English. Each one chooses their language, and all of them see the same lines.`,
      ], list: [
        `**The starting categories are translated. The household’s own are not:** “voiture de papa” stays “voiture de papa”.`,
        `**In Arabic, the screen runs from right to left,** and 34,000 is still read in the same direction.`,
        `**Write the plurals properly.** One day, two days, three days, eleven days: Arabic has a form for each of these cases.`,
        `**Find the words with people.** “Free”, “available”, “I have left”: show all three to ten people, and keep the one they repeat.`,
      ], after: [
        `The layout traps are in [building in Arabic and French](${L.arfr}).`,
      ] },
      { heading: 'Among friends: three repayments instead of twenty', body: [
        `This is the only part where the household gives way to a group. A constructed weekend: five people, D, K, M, R and S, seven purchases, 38,100 DA in all. Three people paid.`,
      ], list: [
        `**D:** the house, 10,000 DA for all five; a picnic, 3,000 DA for D, K and R.`,
        `**M:** the groceries, 5,000 DA for all five; a meal, 8,000 DA for everyone except R.`,
        `**S:** the boat, 10,000 DA for all five; two coffees, 2,000 DA for D and S; parking, 100 DA for D, K and S.`,
        `**Choose a way to settle.** All five end up even in the three cases.`,
      ], visual: 'partage', after: [
        `**Purchase by purchase:** 20 repayments and 29,066 DA changing hands. **Two by two,** by netting what each pair owes: 9 repayments, 17,066 DA. **The whole group together: 3 repayments, 14,033 DA.**`,
        `R gives 6,000 DA to M. K gives 3,967 DA to D and 4,066 DA to S. That is all. We tried every possibility: for this weekend, there is no solution with two repayments.`,
        `**Among friends, the question is not “who paid for what”, but “how many payments until we are even”.** A split expenses app shows that short list first, then the detail to those who ask.`,
        `One honest caveat: in the short solution, R repays M even for what D or S paid. Explain it in one sentence on the screen, or someone will think it is an error.`,
      ] },
      { heading: '100 DA between three: who takes the dinar that remains?', body: [
        `Parking costs 100 DA, for D, K and S. It does not divide equally. In the example, the unit is the whole dinar.`,
      ], preOrdered: [
        `**K and D owe 33 DA each.** 33 + 33 + 34 = 100.`,
        `**S, who paid, bears 34 DA.** That is the rule of the example: what cannot be divided stays with the person who paid.`,
        `**Another rule is possible,** the first on the list, or each in turn. There must be one, written down, and always the same.`,
      ], after: [
        `**The test never changes: the sum of the shares equals the bill.** Not 99, not 99.99. Try 1 DA between five as well.`,
        `The app records repayments; it does not move the money. If you want it to send money, that is another product, with other obligations: see [the payment app](${L.wallet}).`,
      ] },
      { heading: 'What AI suggests, and what the person keeps', body: [
        `Someone dictates or writes: “قضيت deux pains et du lait 180”. One word of Darija, some French, one amount: “I bought two loaves and some milk, 180”. An AI model can turn it into a suggestion.`,
      ], preOrdered: [
        `**Two suggested lines:** “bread, quantity 2” and “milk”. **One question:** “180 DA for everything, or for the milk only?” The sentence does not say, so the model asks.`,
        `**A photographed receipt:** total, date, shop, and the photo beside them for checking. Anthropic’s documentation warns that its model may make mistakes on images that are low-quality, rotated or very small ([the page](${L.vision})). A crumpled receipt photographed at an angle has two of these defects.`,
        `**“How much do I have left?”** The model calls the app’s calculation and reads out its result: “6,000 DA until the 30th, once the rent and the school are set aside”. It does no arithmetic of its own.`,
      ], after: [
        `**Five things it must never do, to write in the project:** save without agreement, block a purchase, judge an expense, compare one household with another, sell a product in the middle of an answer.`,
        `**Measure with your own sentences,** collected from the people you serve, Darija included: how many correct lines, how many questions, how many inventions. The method is in [measuring whether an AI works](${L.mesure}).`,
        `If the sentences and receipts must not leave, the AI can run in Europe or on your own servers: see [our AI systems](${L.ai}).`,
      ] },
      { heading: 'The first month: four things to measure', body: [
        `Look at the use, not at people’s expenses. These four numbers are calculated without reading a single purchase.`,
      ], preOrdered: [
        `**Expenses written on the same day,** out of all expenses written. If this number falls, entry takes too long.`,
        `**People still opening the app on day thirty,** out of those of day one. Give it to your team as it is, without embellishment.`,
        `**The gap found when counting the wallet.** It measures what was forgotten, and your screen, not the person.`,
        `**Questions asked by the app, per household and per week.** Too many “one purchase, or two?” and people answer at random.`,
      ], after: [
        `**A fifth point, to ask in person:** “Has the number on the screen ever surprised you?” Each surprise is a line missing from the explanation.`,
      ] },
      { heading: 'Covering the costs without selling the data', body: [
        `This app knows what a household buys, and when. Reselling that knowledge is not a model we suggest. Write now that you will not do it, somewhere people will read it.`,
        `Other routes exist: a subscription for the features that several people share, a licence paid by the association or insurer that offers the app to the people it serves, a workshop around it. The models, with their conditions, are compared in [monetising an app](${L.monetiser}).`,
      ], after: [
        `**One rule to keep:** a user must be able to say in one sentence who pays you.`,
      ] },
      { heading: 'Nine mistakes to spot on a mock-up', body: [
        `Check your first screens against this list.`,
      ], list: [
        `**The pie chart first,** and the free money three menus away.`,
        `**Forty categories** before the first expense.`,
        `**A bank connection announced** before a written agreement.`,
        `**Decimal amounts** in the database.`,
        `**Duplicates merged silently.**`,
        `**The withdrawal counted as an expense,** on top of the purchases.`,
        `**A promised refund added to the balance.**`,
        `**Messages that lecture,** even with humour.`,
        `**A compulsory account** before people have seen one useful screen.`,
      ], after: [
        `**The test of the scene:** enter the 34,000 DA, the rent, the school and the rest. If the screen does not show 6,000, find out why before going any further.`,
      ] },
      { heading: 'The first version: one group, one number, two phones', body: [
        `Here is what goes in, and what waits.`,
      ], preOrdered: [
        `**One group of people,** in which you know ten households.`,
        `**One number,** the free money, and its explanation in one tap.`,
        `**Promised amounts,** with their date, and once-a-year expenses.`,
        `**Fast entry,** even offline.`,
        `**Cash as a place,** with the wallet count.`,
        `**Two phones,** and the question “one purchase, or two?”.`,
        `**Export and deletion.**`,
      ], after: [
        `**What waits:** charts, text messages, photos, AI, groups of friends, the second currency, unless your group cannot do without it. For a family supported from abroad, the second currency comes first.`,
      ] },
      { heading: 'Ten households, four weeks, and their notebook beside it', body: [
        `The trial that counts lasts a whole month, with a real rent and a real end of month.`,
      ], preOrdered: [
        `**Each household keeps its notebook,** or the method it had, and uses the app at the same time. It is double work: say so, and give an end date.`,
        `**Once a week,** a short call: what did you write on paper and not in the app? Why?`,
        `**At the end, compare the two totals,** household by household, then look for the lines that separate them.`,
        `**Ask the households for the gaps, not for their purchases.** You do not need to know what they bought.`,
      ], after: [
        `**A gap is not a failure.** Each missing line points to a screen to change, or to a case you had not planned for.`,
      ] },
      { heading: 'Twelve sentences for your specification', body: [
        `“A complete and intuitive app” cannot be checked. These can, one by one.`,
      ], preOrdered: [
        `**The first screen shows the free money and the date of the next income.**`,
        `**One tap on that number shows every line that makes it up, and their sum is exact.**`,
        `**Income that is promised but not received is never counted as free money.**`,
        `**An expense can be saved with an amount alone, even offline.**`,
        `**A cash withdrawal does not change the total of expenses.**`,
        `**Counting the wallet creates at most one “not written down” line, which can be edited.**`,
        `**Two identical expenses from two phones are never merged without a person’s answer.**`,
        `**An expense sent twice by the same phone is saved only once.**`,
        `**All amounts are whole numbers in the smallest unit of their currency.**`,
        `**The sum of the shares of a split bill always equals the bill.**`,
        `**Amounts are hidden when the app goes to the background.**`,
        `**The account and its data can be deleted from the app and from a web page, after an export.**`,
      ], after: [
        `For the rest of the document, see [the specification of an app](${L.cahier}). On delivery day, go through the twelve sentences one by one with [a filled-in acceptance sheet](${L.recette}).`,
      ] },
      { heading: 'Twelve situations, and what the screen answers', body: [
        `Each line gives the situation, what the person does, then what the app shows. Add the cases of your own group.`,
      ], preOrdered: [
        `**Late income.** They move the date. The app recalculates: same free money, more days, less per day.`,
        `**Item refunded by the shop.** They open the expense and tap “refunded”. The app adds a line linked to the first, without deleting it.`,
        `**One zero too many.** They change the amount. The app keeps the old value in the history and recalculates.`,
        `**Half card, half cash.** They split the expense between two places. The app shows one purchase and two payments.`,
        `**Two days offline.** They keep entering expenses. The app shows “6 expenses to send”, then sends them with their true date.`,
        `**Same purchase written by both.** One of them answers “only one”. The app keeps one line, with both authors.`,
        `**Money missing from the wallet.** They type what they count. The app creates the “not written down” line.`,
        `**Change of phone.** They sign in on the new one. The app finds everything, and offers to sign out the old one.`,
        `**One of the two leaves the budget.** They tap “leave”. The app hands them their data; the other person keeps the shared expenses.`,
        `**Subscription stopped.** They have nothing to do. The app keeps viewing and export available, and closes the paid features.`,
        `**A month without any entry.** They come back. The app offers a new starting balance, without asking them to catch up on the month.`,
        `**Expense in euros.** They choose the currency. The app keeps the euros, and converts only if a rate is written.`,
      ], after: [
        `**A situation without a written answer will be settled by the developer, without you,** on the evening of a delivery.`,
      ] },
      { heading: 'Eight words for talking with the technical team', body: [
        `One sentence per word.`,
      ], list: [
        `**Ledger.** The list of all movements; every balance is recalculated from it.`,
        `**Transfer between accounts.** A movement between two places of the same household, such as a withdrawal; it does not change the total of expenses.`,
        `**Idempotency key.** The unique number that lets the server receive the same expense twice and keep one.`,
        `**Conflict resolution.** The rule that says what to do when two phones have changed the same line.`,
        `**Minor unit.** The centime for the Algerian dinar; whole units are stored.`,
        `**Local-first.** The app writes on the phone, then sends.`,
        `**Biometric lock.** Opening with a fingerprint or a face.`,
        `**Data export.** A complete file that the person can read without your app.`,
      ] },
      { heading: 'The best companies to build a budget app in Algeria', body: [
        `This page ranks nobody. Our lists report what each company publishes on its own pages, with the date it was read. **They did not check experience with budget apps.** Here is where to look.`,
      ], list: [
        `**For the app itself:** [mobile development companies](${L.appsm}) and [application development companies](${L.apps}).`,
        `**For the server, the data and the links with existing systems:** [custom software development](${L.sm}).`,
        `**To know the money services already in place:** the list [fintech in Algeria](${L.fintech}).`,
      ], after: [
        `Then ask all of them six questions, ours included. **Ask for a screen, not an answer.**`,
      ], ordered: [
        `**“Show me what happens to a cash withdrawal.”**`,
        `**“Enter the same taxi ride on two phones. What happens?”**`,
        `**“Turn off the network, enter three expenses, turn it back on. How many do you see?”**`,
        `**“Split 100 dinars between three people. What is the sum of the shares?”**`,
        `**“How is 0.10 dinar stored in your database?”**`,
        `**“Who submits the app to Apple, and what did you ask beforehand?”**`,
      ] },
      { heading: 'Symloop, and your first screen', body: [
        `Symloop is a software company in Algiers and Sétif, with more than 100 projects delivered. It builds custom software, iOS and Android apps, web platforms, SaaS and AI systems, including private AI, on the client’s servers or in Europe.`,
      ], list: [
        `**A written scope before starting.** The twelve sentences on this page can go into it as they are.`,
        `**A demo every two weeks.** Ask to see the scene of the 12th there, with your own amounts.`,
        `**The code and the accounts in the client’s name.** If you want another rule, have it written into the scope.`,
        `**A rating of 5.0 on Clutch,** which you can check at the source.`,
      ], after: [
        `Come with one thing only: the group you serve, in one sentence, and its hard question. See [our mobile apps](${L.mobile}) and [software development](${L.soft}), then [write to us](${L.contact}).`,
      ] },
      { heading: 'Twelve questions about the budget app', faq: [
        { q: 'How does a budget app calculate what is left?', a: `It starts from the balance and the cash, then removes what is already promised before the next income, the purchases not yet visible and the share of once-a-year expenses. In our constructed example, a balance of 34,000 DA leaves 6,000 DA free.` },
        { q: 'Does it have to be connected to a bank?', a: `No. A balance typed by the person, with its date, is enough for a first product. If you want a connection, ask the bank in writing what it offers to a third-party app before you announce it.` },
        { q: 'Can an app read my bank’s text messages?', a: `On Android, Google restricts this permission. It may grant a temporary exception, to be declared in Play Console, and names apps that track and manage budget among the examples. On iPhone, check with your developer before promising it.` },
        { q: 'Household budget: Excel or an app?', a: `For a single household and one person who keeps the file, a spreadsheet is enough. An app is justified when people write standing up, when there are two of them, when they use cash, or when you want to serve a whole group.` },
        { q: 'How do two people manage one budget?', a: `Each person enters expenses on their own phone, and the app shows what the other has just entered. When two expenses look alike, it asks “one purchase, or two?”. A personal expense may stay private, under a rule decided together.` },
        { q: 'What about cash?', a: `A withdrawal moves money from the account to the wallet and adds nothing to the expenses. Each purchase then leaves the wallet. Counting the notes from time to time gives a single “not written down” line, which people complete or not.` },
        { q: 'Will it be accepted on the App Store?', a: `Nobody can promise it. Apple’s guideline 3.2.1 (viii) says that money management apps should be submitted by the financial institution performing the services. Ask Apple whether the guideline applies to your expense notebook before building.` },
        { q: 'Is the data safe?', a: `That depends on choices you can check: a fingerprint or face lock, amounts hidden in the background, encryption, nothing sent to advertisers, export and deletion. Ask to see them in a demo, not to read them in a quote.` },
        { q: 'Can it work offline?', a: `Yes, if it is built for that. The expense is first written on the phone, with a unique number, then sent when the network returns. The server recognises the number and does not save it twice.` },
        { q: 'Can friends split expenses?', a: `Yes. The app records who paid and for whom, then looks for the smallest number of repayments. In our example of five people and seven purchases, three repayments replace twenty.` },
        { q: 'Can AI enter my expenses?', a: `It can suggest lines from a sentence or a photo of a receipt. The person checks and saves. The AI does not invent a balance, does not block a purchase and judges nobody.` },
        { q: 'Where should we begin?', a: `With one group and ten households you know. Have them fill in the empty template on paper, note where they hesitate, then build one screen with one number. The trial lasts four weeks, with the notebook beside it.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'A balance is a fact about yesterday. What is left is a promise about the days to come.' },
      { after: 10, text: 'That line is not a reproach.' },
      { after: 11, text: 'Only the people know the answer.' },
    ],
    cta: { eyebrow: 'Your first screen', title: 'How much is free, until when, and for whom?', body: 'Send us the group you serve in one sentence, and the question it cannot answer on the 12th of the month. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. A written scope before starting, a demo every two weeks, code and accounts in your name.' },
    related: { label: 'Read also', items: [
      { href: L.wallet, kind: 'Payment', name: 'Building a payment app and an electronic wallet' },
      { href: L.horsligne, kind: 'Technical', name: 'Building an app that works offline' },
      { href: L.monetiser, kind: 'Model', name: 'How an app makes money' },
      { href: L.societe, kind: 'Business', name: 'Budget tracking for a company' },
      { href: L.publier, kind: 'Stores', name: 'Publishing on Google Play and the App Store' },
      { href: L.fintech, kind: 'List', name: 'Fintech in Algeria: wallets and transfers' },
    ] },
  },
  ar: {
    kind: 'المؤسسون، والشركات الناشئة، والبنوك، والتأمينات، والجمعيات · ميزانية الأسرة · الجزائر · 2027',
    title: 'تطبيق إدارة المصاريف في الجزائر (2027): كم بقي فعلاً حتى الدخل القادم',
    dek: 'يوم 12 تعرض الشاشة 34 000 دج. ويوم 20 لم يبقَ شيء، ولم يكن أي رقم خاطئاً. إليك كيف يُبنى تطبيق لميزانية المنزل يُظهر المبلغ المتبقي، ويتابع النقود، ويقبل هاتفين في الأسرة الواحدة.',
    publishedAt: 'ديسمبر 2026', readTime: '39 دقيقة قراءة', author: 'Symloop', about: ['تطبيق إدارة المصاريف', 'تطبيق ميزانية المنزل', 'تطبيق ميزانية', 'تطبيق لتسجيل المصاريف', 'ميزانية المنزل على Excel', 'تطبيق ميزانية للزوجين', 'تقاسم المصاريف بين الأصدقاء', 'إنشاء تطبيق ميزانية'],
    intro: [
      `**تطبيق إدارة المصاريف الذي يواصل الناس فتحه يجيب عن سؤال واحد: «كم بقي لي فعلاً حتى الدخل القادم؟».** وللإجابة، يطرح من الرصيد كل ما هو ملتزَم به: الكراء، والمدرسة، وحصة المصاريف التي لا تأتي إلا مرة في السنة. أما الأصناف والرسوم البيانية فتأتي بعد ذلك. وما يحدّد عمر التطبيق هو الوقت اللازم لتدوين مصروف، وطريقته في التعامل مع النقود ومع هاتفين في أسرة واحدة.`,
      `هذه الصفحة موجّهة إلى من يريد بناء تطبيق كهذا وإطلاقه، في الجزائر أو من الخارج: مؤسس، أو شركة ناشئة، أو بنك، أو شركة تأمين، أو جمعية تعلّم الناس تنظيم ميزانيتهم. ولا تحتاج قراءتها إلى أي معرفة بالبرمجة.`,
      `**لن تجد هنا أي نصيحة بشأن ما ينبغي صرفه أو ادخاره أو استثماره.** تطبيق الميزانية يُظهر الأرقام ولا يعظ أحداً. وهذه الصفحة تتبع القاعدة نفسها.`,
      `**كل ما يلي مثال مركّب:** الأسرة، ورصيدها، وكراؤها، ومشترياتها، وعطلة الأشخاص الخمسة. والمبالغ وحدات مدوّرة وُضعت ليسهل عدّها: الخلية الواحدة في الرسوم تساوي 1 000 دج. وهي ليست أسعار السوق. أما الصفحات الرسمية المذكورة فقد قُرئت في 29 ديسمبر 2026، وقد تتغيّر.`,
    ],
    sections: [
      { heading: 'يوم 12: 34 000 دج. ويوم 20: لا شيء', body: [
        `المشهد مركّب لأجل المثال. شخصان، A وB، لهما حساب مشترك. يوم 12 من الشهر يعرض التطبيق 34 000 دج ومعها رسم دائري جميل. تعطّلت الغسالة، وثمن القطعة 5 000 دج، فاشترياها.`,
      ], preOrdered: [
        `**صباح يوم 12:** دفع B مبلغ 2 000 دج في محل. لم يظهر ذلك بعد في الحساب، ولا في التطبيق.`,
        `**مساء يوم 12:** ثمن القطعة، 5 000 دج.`,
        `**يوم 15:** يُدفع الكراء، 16 000 دج.`,
        `**يوم 18:** تطلب المدرسة مبلغ الفصل، 5 000 دج.`,
        `**يوم 19:** الهاتف والإنترنت، 2 000 دج.`,
        `**من يوم 12 إلى يوم 20:** مشتريات يومية صغيرة، 4 000 دج.`,
      ], after: [
        `مجموع هذه المبالغ الستة 34 000 دج بالضبط. **يوم 20 لم يبقَ شيء، والدخل القادم يصل يوم 30.** أي بعد عشرة أيام.`,
        `لم يكن أي رقم على الشاشة خاطئاً. كان التطبيق يجيب عن سؤال «كم يوجد؟»، وكانت الأسرة تحتاج إلى معرفة «كم بقي فعلاً؟». **الرصيد خبر عن الأمس، والمبلغ المتبقي وعد عن الأيام القادمة.** ومن هنا تنطلق الصفحة كلها.`,
      ] },
      { heading: 'باختصار: ثمانية قرارات مهمة', body: [
        `لكل قرار جزء خاص به في ما يلي.`,
      ], list: [
        `**رقم كبير واحد على الشاشة الأولى:** المبلغ المتبقي حتى الدخل القادم.`,
        `**هذا الرقم يُشرح بلمسة واحدة،** سطراً بعد سطر.`,
        `**سحب النقود ليس مصروفاً.** المال ينتقل من مكان إلى آخر.`,
        `**شراءان متطابقان ليسا دائماً تكراراً.** الأشخاص وحدهم يعرفون.`,
        `**المصروف الذي يُربك الشهر يأتي مرة في السنة، وتاريخه معروف.**`,
        `**يمتد الشهر من دخل إلى الدخل الذي يليه،** وليس من أول الشهر إلى آخره.`,
        `**تُحفظ المبالغ أعداداً صحيحة من السنتيمات.**`,
        `**قد يقترح الذكاء الاصطناعي مصروفاً.** لكنه لا يقرر ولا يحكم على أحد.`,
      ], after: [
        `**ما لا تتناوله هذه الصفحة.** ميزانية الشركة بمصالحها ومبالغها الملتزَم بها: [متابعة الميزانية](${L.societe}) و[طلبات الشراء](${L.achats}). وحفظ أموال الناس أو إرسالها: [المحفظة الإلكترونية](${L.wallet}). وسؤال يُطرح مرة واحدة على موقع: [الحاسبة على الإنترنت](${L.simulateur}).`,
      ] },
      { heading: 'دفتر، أم تطبيق موجود، أم تطبيقك أنت؟', body: [
        `هناك ثلاث حالات. وفي الحالتين الأوليين لا حاجة إلى بناء شيء.`,
      ], preOrdered: [
        `**تريد متابعة ميزانيتك الشخصية.** يكفي دفتر، أو جدول لميزانية المنزل على Excel: سطر لكل مصروف، وسطر لكل التزام، وعملية طرح واحدة. والنموذج الفارغ في هذه الصفحة يصلح على الورق.`,
        `**تطبيق موجود يلبّي حاجتك.** جرّب تطبيقين مدة شهر كامل، مع سحب نقود حقيقي وهاتفين. فإن أجابا عن حاجتك فاحتفظ بهما.`,
        `**تخدم فئة محددة من الناس.** لغتها، ودخلها غير المنتظم، ونقودها، وأقاربها في الخارج، أو خدمة تحيط بالتطبيق: ورشة جمعية، أو مكتب استقبال في شركة تأمين. عندئذ يصبح للبناء معنى.`,
      ], after: [
        `**الاختبار الحاسم:** أدخل مشهد يوم 12 في تطبيق موجود. هل يعرض 34 000 أم 6 000؟`,
      ] },
      { heading: 'لمن هذا التطبيق؟ فئة واحدة أولاً', body: [
        `عبارة «لكل الناس ميزانية» صحيحة، لكنها لا تعطيك شاشة أولى. أربع فئات تعني أربعة تطبيقات مختلفة.`,
      ], list: [
        `**زوجان.** هاتفان ومال واحد. السؤال الصعب: من دوّن هذا الشراء قبل الآخر؟ من هنا يبدأ تطبيق ميزانية للزوجين.`,
        `**طلبة في سكن مشترك.** مصاريف مشتركة، ومن يغادر السكن، وأسابيع يغيب فيها أحدهم. السؤال الصعب: من يدين لمن، وبكم؟`,
        `**تاجر صغير.** نقود المحل ونقود المنزل في الجيب نفسه. السؤال الصعب: لمن كان هذا المال؟ والحل مكانان منفصلان، ونقل ظاهر بينهما.`,
        `**أسرة يعينها قريب في الخارج.** بلدان، وعملتان، وتواريخ تتغيّر. السؤال الصعب: ما الذي وصل، وما الذي ما زال وعداً؟`,
      ], after: [
        `**اختر فئة واحدة، واكتب سؤالها الصعب في رأس المشروع.** أما الفئات الثلاث الأخرى فقد تأتي لاحقاً، وقد لا تأتي. وبقية هذه الصفحة تتابع الزوجين، وتشير إلى ما يتغيّر عند غيرهما.`,
      ] },
      { heading: 'كم بقي فعلاً؟ ستة أمور ينبغي معرفتها يوم 12', body: [
        `نعود إلى رصيد 34 000 دج يوم 12، مع دخل منتظَر يوم 30. بقي 18 يوماً، من يوم 12 إلى يوم 29 مع احتسابهما. يبدأ الرسم بمعلومة واحدة هي الكراء، فهو أول ما يخطر على البال تدوينه. وإذا أزلته عدت إلى شاشة المشهد.`,
        `**أضف ما يعرفه التطبيق، معلومة بعد أخرى.**`,
      ], visual: 'libre', after: [
        `**دون أي معلومة:** 34 000 دج «متبقية»، أي 1 888 دج في اليوم. **ومع الكراء:** 18 000 دج. **ومع المعلومات الخمس المؤكدة:** 6 000 دج، أي 333 دج في اليوم، بالتقريب إلى الأسفل.`,
        `الحساب قصير: نطرح من 34 ألفاً 16 للكراء، وخمسة للمدرسة، واثنين للهاتف والإنترنت، واثنين لشراء الشخص الآخر، وثلاثة لحصة السنة، فتبقى ستة آلاف. ويمكن لأي شخص أن يعيده في ذهنه. وهذا مقصود: لكي نصدّق رقماً يجب أن نستطيع التحقق منه.`,
        `**الزر السادس فخ.** وعد أحدهم بردّ 4 000 دج. إذا حسبها التطبيق أعلن أن المتبقي 10 000 دج. وما دام المال لم يصل، يظهر على حدة بعبارة «موعود ولم يصل».`,
        `القاعدة العامة: **ما سيخرج يُطرح فور معرفته، وما سيدخل يُضاف بعد وصوله.** وهكذا، إذا تأخر المبلغ الموعود، أعلنت الشاشة أقل من الواقع لا أكثر منه.`,
      ] },
      { heading: 'رقم واحد، وشرحه بلمسة واحدة', body: [
        `تحمل الشاشة الأولى رقماً وتاريخاً وجملة: «بقي 6 000 دج حتى يوم 30». لا رسم بياني ولا لوحة مؤشرات.`,
      ], preOrdered: [
        `**تلمس الرقم فينفتح.** الرصيد، والالتزامات، ومشتريات الشخص الآخر، وحصة السنة: لكل سطر مبلغه وتاريخه.`,
        `**ويمكن لمس كل سطر أيضاً.** سطر «الكراء، يوم 15» يقود إلى الكراء، ويمكن تعديله.`,
        `**عمر الرصيد مكتوب.** عبارة «رصيد أُدخل هذا الصباح» لا تساوي «رصيد أُدخل قبل تسعة أيام».`,
        `**المبلغ اليومي يأتي أسفله بخط صغير.** يساعد بعض الناس ويُقلق آخرين، فدعهم يخفونه.`,
      ], after: [
        `**حقل إضافي واحد يغيّر الكثير: «وماذا لو اشتريت؟».** تكتب 5 000 فتجيب الشاشة: «سيبقى 1 000 دج، أي 55 دج في اليوم». لا يقول التطبيق نعم ولا لا. في مشهدنا ربما اشتُريت القطعة على أي حال، لكن عن علم.`,
        `والرقم السالب يظهر أيضاً، دون لون أحمر ولا إنذار: «ينقص 2 000 دج حتى يوم 30». هذه معلومة وليست خطأ من أحد.`,
      ] },
      { heading: 'شاشة يوم 12 مملوءة', body: [
        `إليك هذه الشاشة لأسرة المثال، كما يراها A صباح يوم 12. المبالغ مركّبة.`,
      ], list: [
        `**المتبقي حتى يوم 30:** 6 000 دج.`,
        `**في اليوم:** 333 دج خلال 18 يوماً، بالتقريب إلى الأسفل.`,
        `**رصيد الحساب:** 34 000 دج، أدخله A هذا الصباح على الساعة الثامنة.`,
        `**ملتزَم به، الكراء، يوم 15:** 16 000 دج.`,
        `**ملتزَم به، المدرسة، يوم 18:** 5 000 دج.`,
        `**ملتزَم به، الهاتف والإنترنت، يوم 19:** 2 000 دج.`,
        `**موضوع جانباً لمصاريف السنة:** 3 000 دج.`,
        `**صرفه B هذا الصباح:** 2 000 دج، لم تظهر بعد في الحساب.`,
        `**نقداً:** 0 دج، عُدّت المحفظة مساء أمس.`,
        `**موعود ولم يصل، وغير محسوب:** 4 000 دج.`,
        `**وماذا لو اشتريت القطعة بمبلغ 5 000 دج؟** سيبقى 1 000 دج، أي 55 دج في اليوم.`,
      ], after: [
        `أحد عشر سطراً، واحد منها فقط بخط كبير. والعشرة الأخرى موجودة لكي يُصدَّق السطر الأول.`,
      ] },
      { heading: 'النموذج الفارغ، لنسخه على ورقة', body: [
        `املأه مع أسرة من الفئة التي تخدمها، دون أي تطبيق. عشرة أشخاص وعشر أوراق تكفي لتعرف أين تتعثر فكرتك.`,
      ], preOrdered: [
        `**تاريخ اليوم:** …`,
        `**الدخل القادم منتظَر يوم:** … هل هو مؤكد؟ …`,
        `**في الحساب:** … ، تاريخ التحقق …`,
        `**نقداً بعد العدّ:** …`,
        `**الالتزامات قبل ذلك التاريخ:** ما هي … ، كم … ، أي يوم …`,
        `**مدفوع ولم يظهر بعد:** من دفع … ، كم …`,
        `**ما يأتي مرة في السنة:** ما هو … ، أي شهر … ، حصة هذا الشهر …`,
        `**موعود لنا ولم يصل:** … لا تضفه إلى الحساب.`,
        `**المبلغ المتبقي:** الحساب والنقود معاً، ثم اطرح الالتزامات والمدفوع الذي لم يظهر وحصة السنة: …`,
        `**عدد الأيام حتى الدخل القادم:** … والمتبقي في اليوم بالتقريب إلى الأسفل: …`,
      ], after: [
        `**سجّل السطر الذي يتردد عنده الشخص.** ذاك هو موضوع شاشتك الثانية.`,
      ] },
      { heading: 'تدوين المصروف قبل إعادة الهاتف إلى الجيب', body: [
        `المصروف المدوَّن بعد عشر ثوانٍ من الشراء موجود. أما المصروف المؤجل «إلى المساء» فقد لا يُدوَّن أبداً. وشاشة الإدخال كلها في خدمة هذا الفرق.`,
      ], preOrdered: [
        `**المبلغ أولاً،** على أزرار كبيرة، فور فتح التطبيق. وليس استمارة.`,
        `**ثم صنف مقترَح،** بناءً على ما أُدخل سابقاً، ومحدد مسبقاً. ولمسة واحدة تغيّره.`,
        `**مكان المال:** الحساب أو النقود. ويُقترح آخر اختيار.`,
        `**عبارة «تم الحفظ» فوراً،** حتى دون اتصال. أما الملاحظة والصورة والتقاسم فتُضاف لاحقاً، أو لا تُضاف.`,
        `**زر «تراجع» يبقى ظاهراً** بضع ثوانٍ، بدلاً من سؤال قبل كل حفظ.`,
      ], after: [
        `**قِس بساعة توقيت.** عشرة أشخاص حقيقيين، واقفين، يحملون كيساً بإحدى اليدين، وبهواتفهم الخاصة. من الهاتف المقفل إلى عبارة «تم الحفظ». واكتب الحد الذي تقبله قبل الاختبار لا بعده، وانظر إلى أبطأ شخص.`,
        `هنا يُحكم على تطبيق لتسجيل المصاريف. فإذا تجاوز الأشخاص العشرة الحد الذي وضعته، احذف حقلاً وأعد الاختبار.`,
      ] },
      { heading: 'لمسة أقل: الشاشة الرئيسية للهاتف', body: [
        `فتح التطبيق يأخذ وقتاً، والأداة المصغّرة (widget) تختصره. تصف وثائق Android هذه الأدوات بأنها نظرة سريعة إلى أهم بيانات التطبيق ووظائفه، مباشرة من الشاشة الرئيسية ([الصفحة](${L.widget})).`,
      ], list: [
        `**زر «مصروف»** يفتح الأزرار الكبيرة مباشرة.`,
        `**المبلغ المتبقي، إذا أراد الشخص ذلك.** وهو مخفي افتراضياً، فالشاشة الرئيسية قد يراها من يقف بجانبك.`,
        `**ولا شيء غير ذلك.** الأداة المصغّرة ليست تطبيقاً ثانياً.`,
      ], after: [
        `أما على iPhone، فاطلب أن ترى الشيء نفسه على جهاز حقيقي قبل أن تعد به.`,
      ] },
      { heading: 'سحب 10 000 دج ليس صرفها', body: [
        `إليك لحظة أخرى للأسرة نفسها، وهي مركّبة أيضاً: بداية الشهر. يسحب A مبلغ 10 000 دج من الموزّع الآلي. تلي ذلك سبع مشتريات تُدفع بهذه النقود. خمس منها مدوَّنة، ومجموعها 7 000 دج. واثنتان غير مدوَّنتين: السوق، 2 000 دج، وقهوة، 1 000 دج. وفي المساء كانت المحفظة فارغة.`,
        `**اختر كيف يتعامل التطبيق مع السحب.**`,
      ], visual: 'cash', after: [
        `**السحب والمشتريات محسوبان معاً:** 17 000 دج من المصاريف على الشاشة، و10 000 في الواقع. النقود نفسها تُحسب عند خروجها من الموزّع، ثم عند البائع.`,
        `**السحب وحده محسوب:** 10 000 دج، والمجموع صحيح. وهو صحيح لأن المحفظة فارغة: فالورقة النقدية التي تبقى في الجيب كانت ستُحسب مصروفة هي أيضاً. وإذا سألت «فيمَ صُرف؟» لم يعرف التطبيق.`,
        `**السحب ينقل المال:** ينقص الحساب 10 000، وتزيد المحفظة 10 000، ولا يُصرف شيء. ثم يخرج كل شراء من المحفظة. وفي المساء ينتظر التطبيق 3 000 دج، ويعدّ الشخص فيجد صفراً. فيظهر سطر واحد: «غير مدوَّن، 3 000 دج».`,
        `**هذا السطر ليس لوماً.** إنه يقول: 7 000 دج مفسَّرة، و3 000 غير مفسَّرة، والمجموع صحيح. ويمكن للشخص أن يكمله أو أن يتركه كما هو إلى الأبد.`,
        `**لذلك فإن عدّ المحفظة جزء من التطبيق:** زر «كم معك الآن؟»، ورقم واحد، والباقي يُحسب. اقترحه مرة في الأسبوع على من يرغب، ولا تقدّمه أبداً على أنه مراقبة.`,
      ] },
      { heading: 'شراء واحد أم اثنان؟ حين يلتقي الهاتفان', body: [
        `يدوّن كل من A وB على هاتفه. في أسبوع مركّب نجد عشرين مصروفاً: أحد عشر على الهاتف A، وتسعة على الهاتف B. وفي اليوم السادس كان B دون اتصال، فوصلت مصاريفه في اليوم التالي بتاريخها الحقيقي.`,
        `خمسة أزواج لها اليوم نفسه والمبلغ نفسه. ثلاثة منها **شراء واحد دُوّن مرتين**: البقالة، ودواء، وحذاء. واثنان **شراءان حقيقيان**: طاكسي لكل منهما، وخبز لكل منهما. **اختر قاعدة.**`,
      ], visual: 'deux', after: [
        `**الاحتفاظ بكل شيء:** 40 000 دج محسوبة مقابل 31 000 صُرفت فعلاً. الفارق 9 000 دج، فيبدو المبلغ المتبقي أصغر مما هو.`,
        `**الدمج دون سؤال:** 29 000 دج. اختفت التكرارات الثلاثة، واختفى معها شراءان حقيقيان. وهذا الخطأ أسوأ من الأول، فقد حذف التطبيق شيئاً صحيحاً ولم يخبر أحداً.`,
        `**الاقتراح ثم السؤال:** 31 000 دج، وهو المجموع الحقيقي، مقابل خمسة أسئلة في الأسبوع. «طاكسي، 1 000 دج، اليوم الرابع، على الهاتفين: شراء واحد أم اثنان؟» وزران. **الأشخاص وحدهم يعرفون الجواب.**`,
        `ولتقليل الأسئلة، أظهر لـ B ما دوّنه A قبل لحظات، قبل أن يكتب B الشيء نفسه. فالسؤال الذي نتفاداه بهذه الطريقة خير من سؤال حسن الصياغة.`,
      ] },
      { heading: 'المصروف نفسه أُرسل مرتين: مشكلة أخرى', body: [
        `يدوّن B ثمن الخبز في سلّم العمارة. ينقطع الاتصال. لا يعرف الهاتف هل وصل المصروف، فيعيد إرساله. ويستقبل الخادم السطر نفسه مرتين من الجهاز نفسه.`,
      ], after: [
        `**هنا لا حاجة إلى سؤال أحد.** يمنح الهاتف كل مصروف رقماً فريداً لحظة إنشائه. ويرى الخادم الرقم نفسه مرتين، فيحتفظ بمصروف واحد.`,
        `ميّز بين الحالتين في مشروعك: **رقم واحد يعني مصروفاً واحداً دون سؤال، ورقمان متشابها المحتوى يستدعيان سؤالاً.** أما بقية العمل دون اتصال فمشروحة في [بناء تطبيق يعمل دون اتصال](${L.horsligne}).`,
      ] },
      { heading: 'أصناف قليلة، والحق في عدم الاختيار', body: [
        `مع أربعين صنفاً يكون الرسم البياني جميلاً والإدخال متعباً. ابدأ بالقليل.`,
      ], list: [
        `**ستة أصناف أو سبعة في البداية،** بكلمات يومية: المنزل، والأكل، والنقل، والصحة، والمدرسة، والعائلة، وغير ذلك.`,
        `**الأسرة تعيد تسميتها.** «سيارة أبي» صنف أفضل من «النقل»، إذا كانت هذه هي العبارة المستعملة في البيت.`,
        `**«للترتيب لاحقاً» مكان حقيقي،** وليس خطأ. يمكن للمصروف أن يبقى فيه، ويُحسب مثل غيره.`,
        `**إعادة التسمية لا تُفسد ما مضى.** المصاريف القديمة تتبع صنفها.`,
        `**لا لون يحكم على أحد.** القهوة ليست حمراء، والمدرسة ليست خضراء.`,
      ], after: [
        `**يُحسب المبلغ المتبقي دون أي صنف.** لهذا يمكن للأصناف أن تنتظر.`,
      ] },
      { heading: 'مصروف يأتي مرة في السنة، وتاريخه معروف', body: [
        `التأمين، والعيد، والدخول المدرسي، وملابس الشتاء، والسفر إلى العائلة. شهرها معروف قبل وقت طويل، ومع ذلك يجب دفعها في شهر له مصاريفه الخاصة.`,
        `في المثال، مجموع هذه المصاريف الخمسة 36 000 دج، ولدى الأسرة 4 000 دج متاحة لها كل شهر. يضع التطبيق جانباً الحصة نفسها خلال الأشهر القليلة التي تسبق كل مصروف، سنة بعد سنة. **غيّر عدد أشهر التحضير.**`,
      ], visual: 'annee', after: [
        `**دون تحضير:** ينقص المال في خمسة أشهر من أصل 12، وأكبر نقص 5 000 دج. **ومع شهر واحد فقط** لا يتحسن شيء: يأتي النقص في المرات الخمس قبل موعده بشهر.`,
        `**ومع أربعة أشهر:** ينقص المال في شهرين، بمقدار 1 000 دج. **ومع ثمانية أشهر:** لا ينقص في أي شهر.`,
        `**بعد ثمانية أشهر لا تكسب هذه الأسرة شيئاً آخر** في هذه النقطة. ونرى أيضاً ما يُدفع في المقابل: دون تحضير، سبعة أشهر لا تحمل شيئاً. ومع تحضير مدته اثنا عشر شهراً، يحمل كل شهر 3 000 دج ويبقى منه 1 000. يصبح كل شهر أضيق قليلاً، ولا يختل أي شهر.`,
        `**ثمانية هي جواب هذا المثال، وليست قاعدة.** يجري التطبيق الحساب بتواريخ كل أسرة ومبالغها، ويُظهر الأشهر التي ينقص فيها المال، ويترك الاختيار لأصحابها.`,
      ] },
      { heading: 'المصاريف الخمسة وحصة كل منها', body: [
        `إليك الجدول الصغير الذي بُني عليه الرسم، لتستعمله في دفتر الشروط. المبالغ مركّبة. والحصة لشهر واحد، بتحضير مدته أربعة أشهر ثم ثمانية.`,
      ], list: [
        `**التأمين، فيفري، 9 000 دج:** 2 250 دج في الشهر على أربعة أشهر، و1 125 على ثمانية.`,
        `**العيد، ماي، 7 000 دج:** 1 750 دج على أربعة أشهر، و875 على ثمانية.`,
        `**السفر العائلي، أوت، 6 000 دج:** 1 500 دج على أربعة أشهر، و750 على ثمانية.`,
        `**الدخول المدرسي، سبتمبر، 8 000 دج:** 2 000 دج على أربعة أشهر، و1 000 على ثمانية.`,
        `**ملابس الشتاء، أكتوبر، 6 000 دج:** 1 500 دج على أربعة أشهر، و750 على ثمانية.`,
      ], after: [
        `في الرسم، يُقرَّب مجموع كل شهر إلى الألف الأعلى ليسهل عدّ الخلايا.`,
        `**يتقدم موعد العيد كل سنة في التقويم الميلادي.** لذلك يحفظ التطبيق تاريخاً لكل سنة، وليس شهراً ثابتاً.`,
        `**حين يُدفع التأمين تخرج حصته من الالتزامات** ويأخذ المصروف مكانها. ولا يتغير المبلغ المتبقي في ذلك اليوم. وهذا اختبار جيد.`,
      ] },
      { heading: 'حين لا يكون للدخل تاريخ ثابت', body: [
        `عامل يُدفع له باليوم، وتاجر، وخيّاطة. عبارة «من أول الشهر إلى آخره» لا تعني لهم شيئاً.`,
      ], list: [
        `**تمتد الفترة من دخل إلى الدخل الذي يليه.** قد تدوم ثلاثة أيام أو خمسة أسابيع.`,
        `**حين يكون التاريخ مجهولاً، يكتب الشخص تاريخاً حذراً،** ويغيّره بلمسة. وتعرض الشاشة «المتبقي حتى يوم 24، تاريخ تقديري».`,
        `**يوزَّع كل دخل عند وصوله:** أقرب الالتزامات أولاً، ثم حصة السنة، ثم المبلغ المتبقي.`,
        `**يختفي المبلغ اليومي** حين لا يعرف أحد عدد الأيام. فالرقم المخترَع أسوأ من غياب الرقم.`,
        `**أما التاجر،** فمال المحل ومال المنزل مكانان. وأخذ نقود من صندوق المحل للمنزل نقل بينهما، يظهر في الجهتين.`,
      ], after: [
        `**لا تقل أبداً لشخص إن دخله غير منتظم كأن ذلك عيب.** تقويمك أنت هو الذي كان ضيقاً.`,
      ] },
      { heading: 'أسرة واحدة، وبلدان، وعملتان', body: [
        `قريب يدفع باليورو، والأسرة تصرف بالدينار. الرغبة في تحويل كل شيء إلى عملة واحدة قوية. وثلاث قواعد تجنّبك ذلك.`,
      ], preOrdered: [
        `**احتفظ بالمبلغ والعملة الأصليين.** عبارة «40 يورو، في التاسع من الشهر» تبقى مكتوبة هكذا دائماً.`,
        `**إذا أراد الشخص مجموعاً واحداً، كتب السعر الذي حصل عليه فعلاً،** مع التاريخ. ولا يقترح التطبيق أي سعر ولا يخمّنه.`,
        `**ودون سعر مكتوب، يظهر مجموعان جنباً إلى جنب،** واحد لكل عملة. وهذا دقيق، ويكفي لمعرفة ما بقي في كل بلد.`,
      ], after: [
        `**المبلغ الموعود من الخارج ليس مبلغاً متبقياً.** ينضم إلى سطر «موعود ولم يصل» إلى يوم وصوله.`,
      ] },
      { heading: 'مصاريف تُدوَّن دون لوحة مفاتيح', body: [
        `كلما قلّت الكتابة زاد التدوين. هناك أربع طرق، ولكل منها حدّه.`,
      ], preOrdered: [
        `**قراءة رسائل البنك النصية على Android.** تقيّد Google هذا الإذن. وتقول صفحتها إن Google Play قد يمنح استثناءً مؤقتاً لتطبيق ليس تطبيق الرسائل الافتراضي، حين يخدم الإذن وظيفته الأساسية ولا توجد حالياً طريقة أخرى. وترد إدارة المال اعتماداً على الرسائل القصيرة في الجدول، مع هذا المثال: التطبيقات التي تتابع الميزانية وتديرها. ويجب التصريح بالإذن في Play Console ([الصفحة](${L.gsms})). **هو استثناء يُطلب، وليس حقاً.**`,
        `**استيراد كشف الحساب بصيغة CSV.** ملف من الأسطر ينزّله الشخص بنفسه. اختبر بملفات حقيقية: فالتواريخ والفواصل والإشارات تتغيّر من مصدر إلى آخر. وابحث عن المصاريف التي سبق تدوينها باليد، بالسؤال نفسه: «شراء واحد أم اثنان؟».`,
        `**تصوير وصل الشراء.** يُقرأ المجموع والتاريخ، ويتحقق الشخص. والطريقة كاملة في [قراءة الوثائق بالذكاء الاصطناعي](${L.ocr}).`,
        `**قول جملة.** «خبز وحليب، مئة وثمانون». ونعود إلى ذلك في الجزء الخاص بالذكاء الاصطناعي.`,
      ], after: [
        `وتوضح صفحة Google نفسها أن تطبيق الميزانية لا يجوز له استخراج سجل الرسائل الشخصية أو غير المالية ولا مشاركته. **لا تقرأ إلا رسائل المرسِل الذي اختاره الشخص، ولا تُخرج من الهاتف أي شيء آخر.**`,
        `**أما على iPhone،** فلم نفتح أي صفحة رسمية في هذه النقطة. تحقق منها مع المطوّر قبل أن تعد بها أحداً.`,
        `لذلك خطّط لتطبيق كامل دون رسائل. فإذا رُفض الاستثناء وجب أن يبقى مفيداً.`,
      ] },
      { heading: 'الربط ببنك: اسأل قبل أن تعد', body: [
        `الفكرة مغرية: يصل الرصيد وحده. نحن لا نورد في قوائمنا أي بنك يوفر هذا الربط لتطبيق ميزانية، والغياب عن قائمتنا لا يثبت شيئاً. **اسأل البنك كتابياً.**`,
      ], list: [
        `**هل يوجد ربط مخصص لتطبيق من طرف ثالث،** ولأي فئة من زبائنه؟`,
        `**ماذا يُقرأ:** الرصيد، أم الحركات، وبأي تأخير؟`,
        `**كيف يعطي الشخص موافقته،** وكيف يسحبها؟`,
        `**من يجيب** حين يتوقف الربط؟`,
      ], after: [
        `ما يوثّقه مقدّمو الخدمات علناً موجود في قائمتنا عن [واجهات API في الجزائر](${L.apis}). واطلب من محامٍ أن يتحقق مما يحق لمشروعك فعله.`,
        `**لا تطلب أبداً من أحد كلمة سر حسابه البنكي.** رصيد يُكتب مرة في الأسبوع مع تاريخه يصنع منتجاً أول جيداً.`,
      ] },
      { heading: 'ما يطلبه Google Play وApp Store', body: [
        `تطبيق إدارة المصاريف يتعلق بالمال، ولكل متجر قواعده في ذلك. اقرأها قبل رسم أي شاشة.`,
      ], preOrdered: [
        `**Google Play: تصريح إلزامي.** يجب على كل المطوّرين الذين لهم تطبيق منشور على Google Play أن يملؤوا تصريح الميزات المالية. وينطبق ذلك أيضاً على الاختبار المفتوح والمغلق. وإذا كان التطبيق لا يقدّم أي ميزة مالية، وجب ملء الاستمارة أيضاً والإقرار بذلك ([الصفحة](${L.gfin})).`,
        `**App Store: جملة تُقرأ مرتين.** تقول القاعدة 3.2.1 (viii) إن التطبيقات المستعملة في التداول المالي أو الاستثمار أو إدارة المال ينبغي أن تقدّمها المؤسسة المالية التي تؤدي هذه الخدمات. وتضيف أنه يجب أن تكون لها التراخيص والأذون اللازمة في الأماكن التي تُتاح فيها ([الصفحة](${L.apple})).`,
      ], after: [
        `**هل تنطبق هذه القاعدة على دفتر للمصاريف؟ الجواب عند Apple وليس عندنا.** والنتيجة عملية: اطرح السؤال على Apple قبل البناء، وصِف التطبيق بدقة، وقدّم مبكراً نسخة صغيرة جداً. الجواب السلبي الذي يصل قبل البناء يغيّر خطة، أما الذي يصل في النهاية فقد يوقف المشروع.`,
        `إذا كنت بنكاً أو شركة تأمين، فحساب النشر باسمك جزء من الجواب. والبقية، من الاختبارات إلى المراجعة، في [نشر تطبيق](${L.publier}).`,
      ] },
      { heading: 'المغادرة في خطوتين', body: [
        `يريد شخص حذف حسابه. إذا كان التطبيق يسمح بإنشاء حساب، تشترط Google أمرين: مساراً داخل التطبيق لحذف الحساب والبيانات المرتبطة به، ورابط ويب يُقدَّم فيه الطلب نفسه ([الصفحة](${L.gsuppr})).`,
      ], list: [
        `**رابط الويب لمن حذف التطبيق من هاتفه،** أو أضاع الهاتف.`,
        `**قبل الحذف، تصدير.** كل المصاريف في ملف يُقرأ دون الحاجة إليك.`,
        `**في ميزانية مشتركة، قل ما الذي يحدث للشخص الآخر.** تبقى المصاريف المشتركة، ويُستبدل اسم من غادر، وتختفي مصاريفه الخاصة.`,
        `**تأكيد واحد وتاريخ واحد، وينتهي الأمر.** دون استبيان عن الأسباب.`,
      ], after: [
        `**والأفضل: اسمح بالتجربة دون حساب.** أسرة من شخص واحد على هاتف واحد لا تحتاج إليه.`,
      ] },
      { heading: 'ما تكشفه المصاريف، وكيف نحميه', body: [
        `صيدلية كل أسبوع، ومحامٍ، وفندق. قائمة المصاريف تقول الكثير عن حياة الناس، فعاملها على هذا الأساس منذ اليوم الأول.`,
      ], list: [
        `**التطبيق مقفل** بالبصمة أو الوجه، مع رمز احتياطي.`,
        `**تُخفى المبالغ** فور انتقال التطبيق إلى الخلفية، حتى لا تظهر في قائمة التطبيقات المفتوحة.`,
        `**كل شيء مشفّر،** على الهاتف وأثناء الإرسال. وهذا ما تطلبه مذكرة OWASP حول أمن تطبيقات الهاتف، وتنصح بالحذر من الذاكرة المؤقتة والسجلات والصور التي تُلتقط للشاشة في الخلفية ([الصفحة](${L.owasp})).`,
        `**لا شيء يذهب إلى المعلنين.** لا المبالغ، ولا الأصناف، ولا عبارة «رُزق هذا الشخص بمولود».`,
        `**لا تطلب ما لا تحتاج إليه.** لا وثيقة هوية، ولا رقم حساب، ولا تاريخ ميلاد.`,
        `**التصدير والحذف** في القائمة الأولى، وليس في صفحة مساعدة.`,
      ], after: [
        `لتسجيل الدخول قد يكفي رقم هاتف ورمز، مع الحدود المشروحة في [الدخول برمز SMS](${L.otp}). أما مدة حفظ البيانات والنصوص الواجب عرضها فتحقق منها مع محامٍ.`,
      ] },
      { heading: 'سنتيمات صحيحة، لا أعداد عشرية', body: [
        `إليك تفصيلاً تقنياً يجب أن تشترطه، فهو لا يظهر في أي عرض. بالنسبة إلى الحاسوب، جمع 0,1 و0,2 لا يعطي 0,3 بالضبط. وتعرض وثائق Mozilla النتيجة: 0.30000000000000004 ([الصفحة](${L.mdn})).`,
      ], list: [
        `**تُحفظ أعداد صحيحة من السنتيمات.** يصبح مبلغ 180 دج 18 000 سنتيم. وتعيد الشاشة وضع الفاصلة.`,
        `**عدد الأرقام بعد الفاصلة يتوقف على العملة.** القائمة ISO 4217 المنشورة في 17 سبتمبر 2026 تعطي رقمين للدينار الجزائري وثلاثة للدينار التونسي ([القائمة](${L.iso})).`,
        `**كل مبلغ ترافقه عملته،** بثلاثة أحرف: DZD أو EUR أو TND.`,
        `**التقريب قاعدة مكتوبة،** وليس صدفة. إلى الأسفل في «المتبقي في اليوم» مثلاً.`,
      ], after: [
        `**السؤال الذي تطرحه:** «كيف تحفظون 0,10 دينار؟» والجواب الصحيح عدد صحيح وعملة.`,
      ] },
      { heading: '«خمسة آلاف»: دينار أم سنتيم؟', body: [
        `يقول شخص «خمسة آلاف» ويقصد 50 دج، فهو يعدّ بالسنتيم. ويكتب 5 000. يحفظ التطبيق 5 000 دج، أي مئة ضعف، فينهار المبلغ المتبقي. المثال مركّب، فجرّبه مع من حولك.`,
      ], list: [
        `**الوحدة مكتوبة بجانب المبلغ،** بخط كبير أثناء الإدخال: «5 000 دج».`,
        `**والمبلغ مكتوب بالحروف أيضاً،** قبل الحفظ مباشرة: «خمسة آلاف دينار».`,
        `**المبلغ غير المعتاد في ذلك الصنف يستدعي سؤالاً،** واحداً فقط: «5 000 دج أم 50 دج؟» وزران.`,
        `**إعداد يسمح بالإدخال بالسنتيم** لمن يعدّ بهذه الطريقة. وعندئذ تعرض الشاشة القيمتين.`,
      ], after: [
        `**والتعديل يحتاج إلى لمستين،** حتى بعد ثلاثة أسابيع. خطأ بصفر واحد لا ينبغي أن يُفسد شهراً.`,
      ] },
      { heading: 'شخصان، دون قول كل شيء', body: [
        `تقاسم الميزانية لا يُلزم بتقاسم كل شراء. هدية، أو قهوة، أو موعد: بعض المصاريف تخص شخصاً واحداً.`,
      ], preOrdered: [
        `**كل مصروف مشترك أو شخصي.** يُختار ذلك عند الإدخال، ويمكن تغييره.`,
        `**للمصروف الشخصي أحد شكلين،** يُقرَّران معاً منذ البداية: مبلغ دون تفاصيل، أو لا شيء إطلاقاً إذا دُفع من مال شخصي موضوع على حدة.`,
        `**يبقى المبلغ المتبقي صحيحاً للاثنين.** إذا نقص المال المشترك ظهر المبلغ، ولو دون تفاصيل.`,
        `**لا يعلن التطبيق أبداً عن مصروف شخصي كأنه اكتشاف.** لا عبارة «أخفى B ثلاثة مصاريف»، ولا شارة، ولا تنبيه.`,
      ], after: [
        `**اعرض هذا الإعداد عند دعوة الشخص الثاني،** بكلمات واضحة. القاعدة التي يعرفها الاثنان ليست سراً.`,
        `وخطّط أيضاً لطريقة خروج: يمكن لأي منهما أن يغادر الميزانية وحده، دون طلب موافقة الآخر.`,
      ] },
      { heading: 'التذكير دون توبيخ', body: [
        `التذكير يقترح فعلاً ولا يتّهم أحداً. خمس قواعد تكفي.`,
      ], list: [
        `**تذكير واحد في اليوم على الأكثر،** في الساعة التي يختارها الشخص، وهو معطّل ما لم يطلبه.`,
        `**يقترح فعلاً:** «هل من شيء تدوّنه اليوم؟»، وخلفه مباشرة الأزرار الكبيرة.`,
        `**يعلن ما هو قادم:** «يُدفع الكراء بعد ثلاثة أيام، ومبلغه موضوع جانباً».`,
        `**لا يحتوي على أي مبلغ** في شاشة مقفلة.`,
        `**بعد أسبوع دون إدخال يصمت،** ثم يقترح البدء من رصيد جديد.`,
      ], after: [
        `عبارات ممنوعة: «لقد أسرفت مرة أخرى»، و«انتبه»، والوجوه الحزينة. أما اختيار القناة ففي [أي قناة لأي رسالة](${L.notif}).`,
      ] },
      { heading: 'ثلاث لغات، وميزانية واحدة', body: [
        `في الأسرة الواحدة شخص يقرأ بالعربية، وآخر بالفرنسية، وطفل يجيب بالإنجليزية. يختار كل واحد لغته، ويرى الجميع الأسطر نفسها.`,
      ], list: [
        `**أصناف البداية مترجمة، أما أصناف الأسرة فلا:** «voiture de papa» تبقى «voiture de papa».`,
        `**في العربية تسير الشاشة من اليمين إلى اليسار،** ويُقرأ 34 000 دائماً في الاتجاه نفسه.`,
        `**اكتب صيغ العدد كما يجب.** يوم واحد، ويومان، وثلاثة أيام، و11 يوماً: للعربية صيغة لكل حالة من هذه الحالات.`,
        `**اختر الكلمات مع الناس.** «المتبقي»، «المتاح»، «بقي لي»: اعرض الثلاث على عشرة أشخاص، واحتفظ بالتي يردّدونها.`,
      ], after: [
        `وصعوبات ترتيب الشاشة مشروحة في [البناء بالعربية والفرنسية](${L.arfr}).`,
      ] },
      { heading: 'بين الأصدقاء: ثلاثة تسديدات بدلاً من عشرين', body: [
        `هذا هو الجزء الوحيد الذي تترك فيه الأسرة مكانها لمجموعة. عطلة نهاية أسبوع مركّبة: خمسة أشخاص، D وK وM وR وS، وسبع مشتريات مجموعها 38 100 دج. دفع ثلاثة منهم.`,
      ], list: [
        `**دفع D:** البيت، 10 000 دج للخمسة، ووجبة في الطبيعة، 3 000 دج لـ D وK وR.`,
        `**ودفع M:** البقالة، 5 000 دج للخمسة، ووجبة، 8 000 دج للجميع ما عدا R.`,
        `**ودفع S:** القارب، 10 000 دج للخمسة، وقهوتين، 2 000 دج لـ D وS، وموقف السيارة، 100 دج لـ D وK وS.`,
        `**اختر طريقة للتسديد.** وفي الحالات الثلاث يصبح الخمسة متعادلين.`,
      ], visual: 'partage', after: [
        `**شراء بعد شراء:** 20 تسديداً و29 066 دج تنتقل بين الأيدي. **وكل شخصين معاً،** بطرح ما يدين به كل منهما للآخر: تسعة تسديدات و17 066 دج. **والمجموعة كلها معاً: ثلاثة تسديدات و14 033 دج.**`,
        `يعطي R مبلغ 6 000 دج لـ M، ويعطي K مبلغ 3 967 دج لـ D ومبلغ 4 066 دج لـ S. وبهذا يُغلق الحساب. جرّبنا كل الاحتمالات: لا يوجد في هذا المثال حل بتسديدين فقط.`,
        `**بين الأصدقاء ليس السؤال «من دفع ماذا»، بل «كم تسديداً يلزم لنصبح متعادلين».** وتطبيق تقاسم المصاريف يعرض هذه القائمة القصيرة أولاً، ثم التفاصيل لمن يطلبها.`,
        `وهناك تحفظ واحد: في الحل القصير يسدّد R لـ M حتى ما دفعه D أو S. اشرح ذلك بجملة على الشاشة، وإلا ظنّ أحدهم أن هناك خطأ.`,
      ] },
      { heading: '100 دج بين ثلاثة: من يتحمّل الدينار الباقي؟', body: [
        `ثمن موقف السيارة 100 دج، لـ D وK وS. وهو لا يُقسم بالتساوي. ووحدة هذا المثال هي الدينار الكامل.`,
      ], preOrdered: [
        `**على كل من K وD مبلغ 33 دج.** ومع حصة S، وهي 34 دج، يكون المجموع 100 دج.`,
        `**يتحمّل S، وهو من دفع، 34 دج.** هذه قاعدة المثال: ما لا يُقسم يبقى على من دفع.`,
        `**ويمكن اختيار قاعدة أخرى،** أول اسم في القائمة، أو كل شخص بدوره. المهم أن تكون واحدة ومكتوبة ولا تتغيّر.`,
      ], after: [
        `**والاختبار لا يتغيّر أبداً: مجموع الحصص يساوي الفاتورة.** لا 99، ولا 99,99. وجرّب أيضاً ديناراً واحداً بين خمسة أشخاص.`,
        `يسجّل التطبيق التسديدات ولا ينقل المال. فإذا أردت أن يرسله، فذاك منتج آخر له التزامات أخرى: انظر [تطبيق الدفع](${L.wallet}).`,
      ] },
      { heading: 'ما يقترحه الذكاء الاصطناعي، وما يبقى للشخص', body: [
        `يُملي شخص أو يكتب: «قضيت deux pains et du lait 180». كلمة من الدارجة، وكلمات فرنسية، ومبلغ واحد. يمكن لنموذج ذكاء اصطناعي أن يصنع منها اقتراحاً.`,
      ], preOrdered: [
        `**سطران مقترحان:** «خبز، الكمية اثنان» و«حليب». **وسؤال واحد:** «180 دج للكل أم للحليب وحده؟» الجملة لا تقول ذلك، ولهذا يسأل النموذج.`,
        `**وصل مصوَّر:** المجموع والتاريخ والمحل، والصورة بجانبها للتحقق. وتنبّه وثائق Anthropic إلى أن نموذجها قد يخطئ في الصور الضعيفة الجودة أو المائلة أو الصغيرة جداً ([الصفحة](${L.vision})). والوصل المجعّد الذي صُوّر مائلاً يجمع عيبين منها.`,
        `**«كم بقي لي؟»** يستدعي النموذج حساب التطبيق ويقرأ نتيجته: «6 000 دج حتى يوم 30، بعد وضع الكراء والمدرسة جانباً». ولا يجمع شيئاً بنفسه.`,
      ], after: [
        `**خمسة ممنوعات تُكتب في المشروع:** الحفظ دون موافقة، ومنع شراء، والحكم على مصروف، ومقارنة أسرة بأخرى، وبيع منتج وسط الجواب.`,
        `**قِس بجملك أنت،** المجموعة من الفئة التي تخدمها، ومنها الدارجة: كم سطراً صحيحاً، وكم سؤالاً، وكم معلومة مخترَعة. والطريقة في [قياس نجاح الذكاء الاصطناعي](${L.mesure}).`,
        `إذا كان يجب ألا تخرج الجمل ووصولات الشراء، أمكن تشغيل الذكاء الاصطناعي في أوروبا أو على خوادمك: انظر [أنظمتنا للذكاء الاصطناعي](${L.ai}).`,
      ] },
      { heading: 'الشهر الأول: أربعة أمور تُقاس', body: [
        `انظر إلى الاستعمال، لا إلى مصاريف الناس. هذه الأرقام الأربعة تُحسب دون قراءة أي شراء.`,
      ], preOrdered: [
        `**المصاريف المدوَّنة في يومها،** من أصل كل المصاريف المدوَّنة. إذا انخفض هذا الرقم فالإدخال طويل أكثر مما ينبغي.`,
        `**الذين ما زالوا يفتحون التطبيق في اليوم الثلاثين،** من بين مستعملي اليوم الأول. قدّم الرقم لفريقك كما هو، دون تجميل.`,
        `**الفارق الذي يظهر عند عدّ المحفظة.** إنه يقيس ما نُسي، ويقيس شاشتك، ولا يقيس الشخص.`,
        `**الأسئلة التي يطرحها التطبيق، لكل أسرة وكل أسبوع.** إذا كثر سؤال «شراء واحد أم اثنان؟» أجاب الناس عشوائياً.`,
      ], after: [
        `**وسؤال خامس يُطرح مباشرة:** «هل فاجأك الرقم المعروض يوماً؟» كل مفاجأة سطر ناقص في الشرح.`,
      ] },
      { heading: 'تغطية التكاليف دون بيع البيانات', body: [
        `يعرف هذا التطبيق ما تشتريه الأسرة ومتى. وإعادة بيع هذه المعرفة ليست نموذجاً نقترحه. اكتب من الآن أنك لن تفعل ذلك، في مكان يقرؤه الناس.`,
        `وهناك طرق أخرى: اشتراك للميزات التي يتقاسمها عدة أشخاص، أو رخصة تدفع ثمنها الجمعية أو شركة التأمين التي تقدّم التطبيق لمن تخدمهم، أو ورشة حوله. والنماذج بشروطها مقارَنة في [كيف يحقق التطبيق دخلاً](${L.monetiser}).`,
      ], after: [
        `**قاعدة ينبغي احترامها:** أن يستطيع المستعمل أن يقول في جملة واحدة من يدفع لك.`,
      ] },
      { heading: 'تسعة أخطاء ينبغي رصدها في التصميم الأولي', body: [
        `اعرض شاشاتك الأولى على هذه القائمة.`,
      ], list: [
        `**الرسم الدائري أولاً،** والمبلغ المتبقي بعد ثلاث قوائم.`,
        `**أربعون صنفاً** قبل أول مصروف.`,
        `**ربط ببنك يُعلَن عنه** قبل اتفاق مكتوب.`,
        `**مبالغ عشرية** في قاعدة البيانات.`,
        `**تكرارات تُدمج في صمت.**`,
        `**السحب محسوب مصروفاً،** إضافة إلى المشتريات.`,
        `**مبلغ موعود يُضاف إلى الرصيد.**`,
        `**رسائل تعظ الناس،** ولو بروح الدعابة.`,
        `**حساب إلزامي** قبل رؤية أي شاشة مفيدة.`,
      ], after: [
        `**اختبار المشهد:** أدخل 34 000 دج، والكراء، والمدرسة، والبقية. إذا لم تعرض الشاشة 6 000، فابحث عن السبب قبل المتابعة.`,
      ] },
      { heading: 'النسخة الأولى: فئة واحدة، ورقم واحد، وهاتفان', body: [
        `إليك ما يدخل فيها، وما ينتظر.`,
      ], preOrdered: [
        `**فئة واحدة،** تعرف منها عشر أسر.`,
        `**رقم واحد،** هو المبلغ المتبقي، وشرحه بلمسة.`,
        `**الالتزامات** بتواريخها، ومصاريف المرة الواحدة في السنة.`,
        `**إدخال سريع،** حتى دون اتصال.`,
        `**النقود بوصفها مكاناً،** مع عدّ المحفظة.`,
        `**هاتفان،** وسؤال «شراء واحد أم اثنان؟».`,
        `**التصدير والحذف.**`,
      ], after: [
        `**ما ينتظر:** الرسوم البيانية، والرسائل، والصور، والذكاء الاصطناعي، ومجموعات الأصدقاء، والعملة الثانية، إلا إذا كانت الفئة التي تخدمها لا تستغني عنها. ففي أسرة يعينها قريب في الخارج، تأتي العملة الثانية أولاً.`,
      ] },
      { heading: 'عشر أسر، وأربعة أسابيع، والدفتر إلى جانب التطبيق', body: [
        `التجربة المفيدة تدوم شهراً كاملاً، بكراء حقيقي ونهاية شهر حقيقية.`,
      ], preOrdered: [
        `**تحتفظ كل أسرة بدفترها،** أو بالطريقة التي كانت تتبعها، وتستعمل التطبيق في الوقت نفسه. هذا عمل مضاعف: قل ذلك، وحدّد تاريخ النهاية.`,
        `**مرة في الأسبوع،** مكالمة قصيرة: ماذا دوّنت على الورق ولم تدوّنه في التطبيق؟ ولماذا؟`,
        `**في النهاية، قارن المجموعين،** أسرة بعد أسرة، ثم ابحث عن الأسطر التي تفرّق بينهما.`,
        `**اطلب من الأسر الفوارق، لا مشترياتها.** لا تحتاج إلى معرفة ما اشترت.`,
      ], after: [
        `**الفارق ليس فشلاً.** كل سطر ناقص يدلّك على شاشة ينبغي تغييرها، أو على حالة لم تتوقعها.`,
      ] },
      { heading: 'اثنتا عشرة جملة لدفتر الشروط', body: [
        `عبارة «تطبيق كامل وسهل» لا يمكن التحقق منها. أما هذه الجمل فيمكن التحقق منها واحدة واحدة.`,
      ], preOrdered: [
        `**تعرض الشاشة الأولى المبلغ المتبقي وتاريخ الدخل القادم.**`,
        `**لمسة على هذا الرقم تُظهر كل الأسطر التي يتكوّن منها، ومجموعها دقيق.**`,
        `**الدخل الموعود الذي لم يصل لا يدخل أبداً في المبلغ المتبقي.**`,
        `**يُحفظ المصروف بمبلغ وحده، حتى دون اتصال.**`,
        `**سحب النقود من الموزّع لا يغيّر مجموع المصاريف.**`,
        `**عدّ المحفظة يُنشئ سطراً واحداً «غير مدوَّن» على الأكثر، ويمكن تعديله.**`,
        `**مصروفان متطابقان من هاتفين لا يُدمجان أبداً دون جواب من شخص.**`,
        `**المصروف الذي يرسله الهاتف نفسه مرتين يُسجَّل مرة واحدة.**`,
        `**كل المبالغ أعداد صحيحة بأصغر وحدة في عملتها.**`,
        `**مجموع حصص الفاتورة المقسّمة يساوي الفاتورة دائماً.**`,
        `**تُخفى المبالغ حين ينتقل التطبيق إلى الخلفية.**`,
        `**يُحذف الحساب وبياناته من التطبيق ومن صفحة ويب، بعد التصدير.**`,
      ], after: [
        `لبقية الوثيقة انظر [دفتر شروط تطبيق](${L.cahier}). ويوم التسليم، راجع الجمل الاثنتي عشرة واحدة واحدة مع [بطاقة قبول مملوءة](${L.recette}).`,
      ] },
      { heading: 'اثنتا عشرة حالة، وما تجيب به الشاشة', body: [
        `في كل سطر الحالة، ثم ما يفعله الشخص، ثم ما يعرضه التطبيق. وأضف إليها حالات الفئة التي تخدمها.`,
      ], preOrdered: [
        `**دخل متأخر.** يؤخّر الشخص التاريخ. ويعيد التطبيق الحساب: المبلغ المتبقي نفسه، وأيام أكثر، ومبلغ يومي أقل.`,
        `**سلعة ردّ المحل ثمنها.** يفتح المصروف ويلمس «مُسترَدّ». ويضيف التطبيق سطراً مرتبطاً بالأول دون حذفه.`,
        `**صفر أكثر من اللازم.** يعدّل المبلغ. ويحتفظ التطبيق بالقيمة القديمة في السجل ويعيد الحساب.`,
        `**نصف بالبطاقة ونصف نقداً.** يقسم المصروف على مكانين. ويعرض التطبيق شراءً واحداً ودفعتين.`,
        `**يومان دون اتصال.** يواصل التدوين. ويعرض التطبيق «ستة مصاريف في انتظار الإرسال»، ثم يرسلها بتاريخها الحقيقي.`,
        `**شراء واحد دوّنه الاثنان.** يجيب أحدهما «شراء واحد». ويحتفظ التطبيق بسطر واحد يحمل اسميهما.`,
        `**مال ينقص في المحفظة.** يكتب ما عدّه. ويُنشئ التطبيق السطر «غير مدوَّن».`,
        `**تغيير الهاتف.** يسجّل الدخول على الهاتف الجديد. ويستعيد التطبيق كل شيء، ويقترح إغلاق الجلسة على الهاتف القديم.`,
        `**أحدهما يغادر الميزانية.** يلمس «مغادرة». ويسلّمه التطبيق بياناته، ويحتفظ الآخر بالمصاريف المشتركة.`,
        `**اشتراك متوقف.** لا يفعل شيئاً. ويبقي التطبيق القراءة والتصدير، ويغلق الميزات المدفوعة.`,
        `**شهر دون أي إدخال.** يعود الشخص. ويقترح التطبيق رصيد بداية جديداً، دون أن يطلب تدوين ما فات.`,
        `**مصروف باليورو.** يختار العملة. ويحتفظ التطبيق باليورو، ولا يحوّل إلا إذا كُتب سعر.`,
      ], after: [
        `**الحالة التي لا جواب مكتوباً لها سيحسمها المطوّر وحده،** مساء يوم التسليم.`,
      ] },
      { heading: 'ثماني كلمات للحديث مع الفريق التقني', body: [
        `جملة لكل كلمة.`,
      ], list: [
        `**السجل المحاسبي، أو ledger.** قائمة كل الحركات، ويُعاد حساب كل رصيد انطلاقاً منها.`,
        `**النقل الداخلي، أو transfer between accounts.** حركة بين مكانين للأسرة نفسها، مثل السحب، ولا تغيّر مجموع المصاريف.`,
        `**مفتاح عدم التكرار، أو idempotency key.** الرقم الفريد الذي يسمح باستقبال المصروف نفسه مرتين والاحتفاظ بواحد.`,
        `**حل التعارض، أو conflict resolution.** القاعدة التي تحدّد ما يحدث حين يغيّر هاتفان السطر نفسه.`,
        `**أصغر وحدة، أو minor unit.** السنتيم بالنسبة إلى الدينار الجزائري، وتُحفظ وحدات صحيحة.`,
        `**المحلي أولاً، أو local-first.** يكتب التطبيق على الهاتف ثم يرسل.`,
        `**القفل البيومتري، أو biometric lock.** الفتح بالبصمة أو الوجه.`,
        `**تصدير البيانات، أو data export.** ملف كامل يقرؤه الشخص دون تطبيقك.`,
      ] },
      { heading: 'أفضل الشركات لإنشاء تطبيق إدارة المصاريف في الجزائر', body: [
        `هذه الصفحة لا ترتّب أحداً. قوائمنا تنقل ما تنشره كل شركة على صفحاتها، مع تاريخ القراءة. **ولم تتحقق من الخبرة في تطبيقات الميزانية.** إليك أين تبحث.`,
      ], list: [
        `**للتطبيق نفسه:** [شركات تطوير تطبيقات الهاتف](${L.appsm}) و[شركات تطوير التطبيقات](${L.apps}).`,
        `**للخادم والبيانات والربط بما هو موجود:** [تطوير البرمجيات حسب الطلب](${L.sm}).`,
        `**لمعرفة خدمات المال الموجودة:** قائمة [التكنولوجيا المالية في الجزائر](${L.fintech}).`,
      ], after: [
        `ثم اطرح ستة أسئلة على الجميع، ونحن منهم. **اطلب شاشة لا جواباً.**`,
      ], ordered: [
        `**«أروني ماذا يحدث لسحب من الموزّع الآلي.»**`,
        `**«دوّنوا الطاكسي نفسه على هاتفين. ماذا يحدث؟»**`,
        `**«اقطعوا الاتصال، ودوّنوا ثلاثة مصاريف، ثم أعيدوه. كم مصروفاً ترون؟»**`,
        `**«اقسموا 100 دينار على ثلاثة أشخاص. كم مجموع الحصص؟»**`,
        `**«كيف يُحفظ 0,10 دينار في قاعدة بياناتكم؟»**`,
        `**«من يقدّم التطبيق إلى Apple، وماذا سألتم قبل ذلك؟»**`,
      ] },
      { heading: 'Symloop، وشاشتك الأولى', body: [
        `Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. تبني برمجيات حسب الطلب، وتطبيقات iOS وAndroid، ومنصات ويب، وخدمات SaaS، وأنظمة ذكاء اصطناعي، ومنها ذكاء اصطناعي خاص على خوادم الزبون أو في أوروبا.`,
      ], list: [
        `**نطاق مكتوب قبل البدء.** يمكن أن تدخل فيه الجمل الاثنتا عشرة في هذه الصفحة كما هي.`,
        `**عرض كل أسبوعين.** اطلب أن ترى فيه مشهد يوم 12 بمبالغك أنت.`,
        `**الشيفرة والحسابات باسم الزبون.** وإذا أردت قاعدة أخرى فاطلب كتابتها في النطاق.`,
        `**تقييم 5.0 على Clutch،** يُقرأ في مصدره.`,
      ], after: [
        `تعال بشيء واحد: الفئة التي تخدمها في جملة، وسؤالها الصعب. انظر [تطبيقاتنا للهاتف](${L.mobile}) و[تطوير البرمجيات](${L.soft})، ثم [راسلنا](${L.contact}).`,
      ] },
      { heading: 'اثنا عشر سؤالاً عن تطبيق إدارة المصاريف', faq: [
        { q: 'كيف يحسب تطبيق إدارة المصاريف ما بقي؟', a: `ينطلق من الرصيد والنقود، ثم يطرح الالتزامات التي تسبق الدخل القادم، والمشتريات التي لم تظهر بعد، وحصة المصاريف السنوية. في مثالنا المركّب، يترك رصيد 34 000 دج مبلغاً متبقياً قدره 6 000 دج.` },
        { q: 'هل يجب ربطه ببنك؟', a: `لا. يكفي في المنتج الأول رصيد يكتبه الشخص مع تاريخه. وإذا أردت ربطاً فاسأل البنك كتابياً عمّا يوفره لتطبيق من طرف ثالث، قبل أن تعلن عنه.` },
        { q: 'هل يستطيع التطبيق قراءة رسائل البنك النصية؟', a: `على Android تقيّد Google هذا الإذن. وقد تمنح استثناءً مؤقتاً يُصرَّح به في Play Console، وتذكر التطبيقات التي تتابع الميزانية وتديرها ضمن الأمثلة. أما على iPhone فتحقق مع المطوّر قبل أن تعد بذلك.` },
        { q: 'ميزانية المنزل: Excel أم تطبيق؟', a: `لأسرة واحدة وشخص واحد يتابع الملف، يكفي جدول. ويصبح التطبيق مبرَّراً حين يكون التدوين وقوفاً، ومن شخصين، ومع نقود، أو حين تريد خدمة فئة كاملة.` },
        { q: 'كيف يدير شخصان ميزانية واحدة؟', a: `يدوّن كل منهما على هاتفه، ويُظهر التطبيق لأحدهما ما كتبه الآخر للتو. وحين يتشابه مصروفان يسأل: «شراء واحد أم اثنان؟». ويمكن أن يبقى المصروف الشخصي خاصاً، وفق قاعدة متفق عليها.` },
        { q: 'وماذا عن النقود؟', a: `السحب ينقل المال من الحساب إلى المحفظة، ولا يضيف شيئاً إلى المصاريف. ثم يخرج كل شراء من المحفظة. وعدّ النقود من حين إلى آخر يعطي سطراً واحداً «غير مدوَّن»، يُكمَل أو يُترك.` },
        { q: 'هل سيُقبل في App Store؟', a: `لا أحد يستطيع أن يعد بذلك. تقول القاعدة 3.2.1 (viii) عند Apple إن تطبيقات إدارة المال ينبغي أن تقدّمها المؤسسة المالية التي تؤدي هذه الخدمات. اسأل Apple هل يعنيك ذلك قبل البناء.` },
        { q: 'هل البيانات في أمان؟', a: `يتوقف ذلك على خيارات يمكنك التحقق منها: قفل بالبصمة أو الوجه، ومبالغ مخفية في الخلفية، وتشفير، ولا شيء للمعلنين، وتصدير وحذف. اطلب رؤيتها على الشاشة، لا قراءتها في عرض أسعار.` },
        { q: 'هل يمكن أن يعمل دون اتصال؟', a: `نعم، إذا بُني لذلك. يُكتب المصروف أولاً على الهاتف برقم فريد، ثم يُرسل حين يعود الاتصال. ويتعرّف الخادم على هذا الرقم فلا يسجّله مرتين.` },
        { q: 'هل يمكن تقاسم المصاريف بين الأصدقاء؟', a: `نعم. يسجّل التطبيق من دفع ولمن، ثم يبحث عن أقل عدد من التسديدات. في مثالنا، بخمسة أشخاص وسبع مشتريات، تحلّ ثلاثة تسديدات محل عشرين.` },
        { q: 'هل يستطيع الذكاء الاصطناعي تدوين مصاريفي؟', a: `يمكنه اقتراح أسطر انطلاقاً من جملة أو صورة وصل. والشخص يتحقق ويحفظ. ولا يخترع الذكاء الاصطناعي رصيداً، ولا يمنع شراءً، ولا يحكم على أحد.` },
        { q: 'من أين نبدأ؟', a: `من فئة واحدة وعشر أسر تعرفها. اطلب منها ملء النموذج الفارغ على الورق، وسجّل أين تتردد، ثم ابنِ شاشة فيها رقم واحد. وتدوم التجربة أربعة أسابيع، والدفتر إلى جانب التطبيق.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'الرصيد خبر عن الأمس، والمبلغ المتبقي وعد عن الأيام القادمة.' },
      { after: 10, text: 'هذا السطر ليس لوماً.' },
      { after: 11, text: 'الأشخاص وحدهم يعرفون الجواب.' },
    ],
    cta: { eyebrow: 'شاشتك الأولى', title: 'كم بقي، وإلى متى، ولمن؟', body: 'أرسل إلينا الفئة التي تخدمها في جملة واحدة، والسؤال الذي لا تجد له جواباً يوم 12 من الشهر. Symloop، شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. نطاق مكتوب قبل البدء، وعرض كل أسبوعين، والشيفرة والحسابات باسمك.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.wallet, kind: 'الدفع', name: 'إنشاء تطبيق دفع ومحفظة إلكترونية' },
      { href: L.horsligne, kind: 'تقني', name: 'بناء تطبيق يعمل دون اتصال' },
      { href: L.monetiser, kind: 'النموذج', name: 'كيف يحقق التطبيق دخلاً' },
      { href: L.societe, kind: 'الشركة', name: 'متابعة ميزانية الشركة' },
      { href: L.publier, kind: 'المتاجر', name: 'النشر على Google Play وApp Store' },
      { href: L.fintech, kind: 'قائمة', name: 'التكنولوجيا المالية في الجزائر: المحافظ والتحويلات' },
    ] },
  },
};

const KEYWORDS = "application de gestion de budget, application gestion de budget, application budget, application budget familial, budget familial, budget familial excel, application pour gérer son argent, application dépenses, application budget couple, application partage de dépenses, application dépenses entre amis, budget app, expense tracker app, money management app, split expenses app, تطبيق إدارة المصاريف, تطبيق ميزانية المنزل, تطبيق ميزانية";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}

export async function getStaticProps({ locale }) {
  return { props: { ...(await serverSideTranslations(locale, ['common'])) } };
}
