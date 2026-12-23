import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/application-no-code-algerie-2027-creer-sans-coder-ce-qui-tient-ou-est-le-mur-sortir-vers-le-code.mjs';

const SLUG = 'application-no-code-algerie-2027-creer-sans-coder-ce-qui-tient-ou-est-le-mur-sortir-vers-le-code';
const FIGURES = ['mur', 'cles', 'passage'];
const DATE = '2026-12-03';
const I = (x) => '⁦' + x + '⁩';

const L = {
  mobile: '/services/mobile/',
  logiciel: '/services/software-engineering/',
  contact: '/contact/',
  top: '/top-entreprises-developpement-application-algerie/',
  annuaire: '/entreprises-developpement-application-mobile-algerie/',
  surmesure: '/developpement-logiciel-sur-mesure-algerie/',
  saas: '/developpement-saas-algerie/',
  apps: '/applications-algeriennes/',
  maquette: '/blog/maquette-application-mobile-algerie-2027-ecrans-etats-oublies-arabe-sans-reseau-avant-le-code/',
  idee: '/blog/idee-d-application-mobile-algerie-2027-seize-problemes-a-resoudre-tester-avant-de-developper/',
  ia: '/blog/creer-une-application-avec-ia-algerie-2027-mobile-claude-prototype-a-application-en-service/',
  pwa: '/blog/pwa-ou-application-native-algerie-2027-quand-application-web-installable-suffit-quand-il-faut-les-stores/',
  cahier: '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/',
  delais: '/blog/combien-de-temps-pour-developper-application-plateforme-algerie-2027-delais-reels/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  societe: '/blog/societe-developpement-application-mobile-algerie-2027-comment-choisir-comptes-stores-tests-90-jours/',
  publier: '/blog/comment-publier-une-application-algerie-2027-google-play-app-store-compte-au-nom-de-l-entreprise-tests-revue-refus-huit-semaines/',
  lancersaas: '/blog/lancer-un-saas-en-algerie-2027-abonnement-paiement-calendrier/',
  arabe: '/blog/application-en-arabe-et-en-francais-algerie-2027-droite-a-gauche-chiffres-dates-polices-traductions-darija-ce-qu-on-construit/',
  paiement: '/blog/integrer-paiement-en-ligne-cib-edahabia-application-algerie-2027-page-de-paiement-confirmation-webhook-etats-de-commande-rapprochement-remboursement/',
  reprise: '/blog/reprendre-ses-donnees-excel-ancien-logiciel-nouvelle-application-algerie-2027-migration-nettoyage-doublons-repetition-bascule-sans-perte/',
};
// official documentation read on 3 December 2026
const X = {
  a42: 'https://developer.apple.com/app-store/review/guidelines/#minimum-functionality',
  a426: 'https://developer.apple.com/app-store/review/guidelines/#4.2.6',
  a43: 'https://developer.apple.com/app-store/review/guidelines/#spam',
  atrans: 'https://developer.apple.com/help/app-store-connect/transfer-an-app/overview-of-app-transfer/',
  gfunc: 'https://support.google.com/googleplay/android-developer/answer/9898783',
  gspam: 'https://support.google.com/googleplay/android-developer/answer/9899034',
  g12: 'https://support.google.com/googleplay/android-developer/answer/14151465',
  gtrans: 'https://support.google.com/googleplay/android-developer/answer/6230247',
  bdata: 'https://manual.bubble.io/help-guides/data/the-database/export-import-data/exporting-data',
  bapp: 'https://manual.bubble.io/account-and-marketplace/application-and-data-ownership/exporting-your-bubble-app',
  ffgit: 'https://docs.flutterflow.io/exporting/push-to-github',
};

const CONTENT = {
  fr: {
    kind: 'Application sans coder · Algérie · 2027', title: 'Application no code en Algérie (2027) : créer sans coder, ce qui tient, où est le mur, et comment sortir vers le code',
    dek: "Application no code : un bon premier étage, rapide et utile. Voici ce qui tient, les six cas où cela s'arrête, douze questions à poser à un constructeur, une journée d'essai sur l'outil réel, et la sortie vers le code sans perdre vos données.",
    publishedAt: 'Décembre 2026', readTime: '15 min de lecture', author: 'Symloop', about: ['Application no code', 'Créer une application sans coder', 'Créer une application Android sans coder', 'No code avec IA', 'Low code', 'Algérie 2027'],
    intro: [
      "**Application no code : c'est une application montée avec des blocs tout prêts, sans écrire de code, et c'est souvent un bon premier étage.** Les ennuis viennent rarement le premier mois. Ils viennent avec la première règle que l'outil ne connaît pas, le premier livreur sans réseau, le premier écran en arabe, la deuxième personne sur la même fiche, le premier export.",
      "Vous voulez créer une application sans coder, ou vous en avez déjà une qui ralentit, qui refuse une demande, ou que l'on ne sait pas déplacer. Cette page aide à **savoir où est le mur avant d'y arriver, et à garder la clé**. Le centre de formation pris en exemple est construit : les personnes, les règles et les nombres sont inventés.",
    ],
    sections: [
      { heading: 'Les cinq premières fois', body: [
        "Une application no code se montre très bien un jeudi après-midi : une fiche, une liste, un bouton, et tout le monde est content. Puis arrivent cinq premières fois.",
      ], preOrdered: [
        "**La première règle à vous.** « Une absence excusée donne droit à un rattrapage, sauf la dernière semaine. » L'outil propose des conditions, la vôtre en demande trois qui s'emboîtent.",
        "**La première personne sans réseau.** Elle saisit, l'écran tourne, la fiche est perdue ou enregistrée deux fois.",
        "**Le premier écran en arabe.** Les mots sont traduits, l'écran est resté à gauche.",
        "**La deuxième personne.** Deux mains sur la même fiche, une seule modification reste, et personne n'est prévenu.",
        "**Le premier export.** Le fichier sort, les liens entre les fiches sont restés à l'intérieur.",
      ], after: [
        "**Le premier geste, aujourd'hui.** Écrivez cinq phrases de votre métier qui contiennent « sauf », « si » ou « quand même ». Ce sont vos règles. Un outil qui accepte les cinq peut vous suffire longtemps. Un outil qui bute sur deux d'entre elles vous montre déjà le mur.",
      ] },
      { heading: 'No code, low code, constructeur IA, code : ce que chacun vous laisse dans les mains', body: [
        "La différence qui compte est ce qu'il vous reste le jour où vous partez.",
      ], list: [
        "**No code.** Vous assemblez des écrans, des tables et des automatismes dans un service. Vous gardez vos données, selon ce que l'export permet, et l'idée de vos écrans. Le moteur reste au service.",
        "**Low code.** Les mêmes blocs, avec des endroits où l'on écrit un peu de code. Ces morceaux ont souvent besoin de l'outil pour tourner.",
        "**Constructeur avec IA.** Vous décrivez, il produit. Selon l'outil, vous recevez un dépôt de code ou une application qui vit chez lui. C'est la première question à poser.",
        "**Code.** Un dépôt, une base, un serveur, des comptes. Tout peut être à votre nom, et il faut quelqu'un pour s'en occuper.",
      ], after: [
        "**Deux documentations, lues le 3 décembre 2026, montrent que la réponse change d'un service à l'autre.** FlutterFlow décrit [comment relier un projet à un dépôt GitHub et y pousser le code](" + X.ffgit + "). Bubble décrit [l'export des données en CSV, JSON ou NDJSON](" + X.bdata + "), et une sortie, en bêta, où un agent d'IA relit l'application et la recrée en code, en prévenant que [l'on obtient un point de départ solide et non une application finie](" + X.bapp + "). Ce sont deux exemples, sans classement. Cherchez la page équivalente de votre outil avant de poser le premier écran.",
      ] },
      { heading: 'Où est le mur ? Huit demandes, une pile de blocs', body: [
        "Une demande faite à un constructeur finit de trois façons. Elle s'empile. Elle demande un pont : un connecteur, une extension, un détour à entretenir. Ou elle rencontre le mur. Choisissez une demande du centre de formation.",
      ], visual: 'mur', after: [
        "**Le mur change de place avec l'outil.** L'un gère le hors réseau et peine en arabe, l'autre fait l'inverse. Le dessin raconte un cas construit ; la journée d'essai, plus bas, vous dira le vôtre.",
        "**Comptez les ponts.** Un pont est une bonne solution. Cinq ponts, ce sont cinq services, cinq comptes et cinq pannes possibles : quand une application no code ralentit, regardez d'abord de ce côté.",
      ] },
      { heading: 'Six usages où le no code suffit', body: [
        "Dans ces six cas, une application développée sur mesure serait un détour. Restez sur votre outil.",
      ], list: [
        "**Essayer une idée avec vingt personnes.** On apprend plus vite avec trois écrans qui marchent qu'avec un projet, voir [seize problèmes à résoudre](" + L.idee + ").",
        "**Un formulaire et sa liste.** Demandes d'intervention, visites, candidatures, réclamations.",
        "**Un outil interne pour une petite équipe connectée.** Les mêmes personnes, au bureau, avec du réseau.",
        "**Un catalogue à consulter,** tenu à jour par une seule personne.",
        "**Un événement ou une saison.** Des inscriptions, une présence, puis on archive.",
        "**Le prototype qui sert de cahier des charges.** Il dit en une heure ce que dix pages disent mal, et il complète [la maquette et ses états oubliés](" + L.maquette + ").",
      ], after: [
        "Écrivez seulement, à côté, la phrase qui vous ferait changer d'avis : « le jour où deux agences vendront la même place », « le jour où un client voudra son accès ».",
      ] },
      { heading: 'Six usages où il s’arrête', body: [
        "Le plus souvent, l'un de ces six points suffit pour prévoir du code, au moins pour le cœur.",
      ], list: [
        "**Saisir sans réseau, puis synchroniser.** Il faut une base sur le téléphone, une file d'attente et une règle de conflit, décrites dans [l'application hors ligne](" + L.horsligne + ").",
        "**La dernière place ou la dernière pièce.** Deux personnes la demandent dans la même seconde, une seule doit l'obtenir.",
        "**Des règles nombreuses qui s'emboîtent,** avec des exceptions et des dates d'effet.",
        "**Des clients séparés dans une même application.** C'est le cœur d'un [SaaS](" + L.saas + ") : l'un ne doit jamais voir l'autre, et cela se prouve.",
        "**Une machine ou un vieux logiciel à côté :** imprimante, lecteur, balance, comptabilité sans API.",
        "**L'application est ce que vous vendez.** Elle porte votre nom sur les stores, elle doit évoluer pendant des années et pouvoir se transmettre.",
      ], after: [
        "Le premier étage aura servi quand même : vous savez maintenant quels écrans sont ouverts chaque jour, et lesquels personne n'ouvre.",
      ] },
      { heading: 'Un exemple rempli : un centre de formation, demande par demande', body: [
        "**Exemple construit.** Un centre gère des inscriptions, des groupes de douze, la présence et des reçus. Une personne monte l'application en deux jours. Voici ce que l'équipe demande ensuite, dans l'ordre.",
      ], preOrdered: [
        "**Mois 1, la liste des inscrits.** Un tableau, un formulaire, une recherche. Elle s'empile.",
        "**Mois 1, la présence.** Une case par personne et par séance. Elle s'empile.",
        "**Mois 2, chaque formateur ne voit que son groupe.** Un rôle et un filtre, contrôlés avec un second compte. Elle s'empile.",
        "**Mois 3, un reçu numéroté.** Un service de documents fabrique le PDF. Un pont. En fin de mois, ce service est saturé : neuf reçus partent deux heures plus tard.",
        "**Mois 4, l'arabe.** Les écrans sont copiés puis retournés. Un pont : chaque champ ajouté doit l'être deux fois, et l'un des deux est oublié.",
        "**Mois 5, le paiement par carte.** La passerelle a sa page, l'application doit recevoir la confirmation. Un pont, qui se comprend avec [les états d'une commande payée en ligne](" + L.paiement + ").",
        "**Mois 6, le rattrapage.** « Un absent excusé rejoint un autre groupe du même module s'il reste une place, sauf la dernière semaine. » Quatre automatismes s'appellent, deux élèves reçoivent la même place. Le mur.",
        "**Mois 7, l'annexe.** Pas de réseau dans la salle. La présence revient sur papier, une secrétaire la recopie le soir. Le mur.",
      ], after: [
        "**Le compte.** Sur huit demandes, trois s'empilent, trois demandent un pont, deux rencontrent le mur. Aucune n'est extravagante. Le centre aurait pu les écrire toutes les huit le premier jour, sur une feuille : c'est cette feuille qui manque le plus souvent.",
      ] },
      { heading: 'Créer une application mobile sans coder : trois résultats, et ce que les stores regardent', body: [
        "« Créer une application Android sans coder » recouvre trois résultats différents. Faites préciser lequel avant de commencer.",
      ], list: [
        "**Une page web qui s'installe.** L'icône est sur le téléphone, sans passer par un store. Cela suffit souvent, voir [PWA ou application native](" + L.pwa + ").",
        "**Une application de store.** L'outil fabrique un fichier que l'on dépose sur Google Play ou l'App Store.",
        "**Une application dans l'application.** Vos utilisateurs installent celle du service, puis ouvrent la vôtre dedans. C'est commode en interne, et étrange pour un client.",
        "**App Store, l'utilité.** Apple demande [des fonctions, un contenu et une interface qui dépassent un site web remballé](" + X.a42 + ").",
        "**App Store, les générateurs.** La règle 4.2.6 dit que les applications issues d'un modèle commercial ou d'un service de génération sont [refusées, sauf si celui qui fournit le contenu les dépose lui-même](" + X.a426 + "). Le compte doit donc être le vôtre.",
        "**App Store, les doublons.** La règle 4.3 écarte [plusieurs copies d'une même application et celles que rien ne distingue de l'existant](" + X.a43 + ").",
        "**Google Play, l'utilité.** Google refuse [les applications aux fonctions et au contenu limités, par exemple du texte seul ou un PDF](" + X.gfunc + "), et celles qui [offrent simplement la même expérience que d'autres déjà présentes](" + X.gspam + ").",
        "**Google Play, l'essai fermé.** Un compte personnel créé après le 13 novembre 2023 doit réunir [au moins 12 testeurs, inscrits sans interruption pendant au moins 14 jours](" + X.g12 + "), avant de demander la mise en production.",
      ], after: [
        "Pages lues le 3 décembre 2026 ; relisez-les avant le dépôt. En clair : une application faite sans coder peut être proposée aux stores quand elle sert vraiment à quelque chose et que le compte est à vous. Le parcours complet est dans [publier une application](" + L.publier + ").",
      ] },
      { heading: "Application no code gratuite : ce qu'une offre gratuite garde souvent pour plus tard", body: [
        "Oui, on peut commencer gratuitement, et c'est une bonne manière d'apprendre un outil. Les offres gratuites limitent souvent un ou plusieurs de ces points. Vérifiez chacun sur la page de votre outil.",
      ], list: [
        "**L'adresse.** Elle porte le nom du service au lieu du vôtre.",
        "**La marque.** Un bandeau ou un logo reste à l'écran.",
        "**Les fiches, les fichiers, les exécutions.** Un automatisme qui tourne à chaque clic use un quota très vite.",
        "**Les personnes et les rôles.** Le troisième utilisateur, ou le droit de lecture seule.",
        "**Les sauvegardes et l'historique.** Quelques jours, ou rien.",
        "**L'export et la publication sur les stores.**",
      ], after: [
        "**La méthode en dix minutes.** Écrivez à gauche les limites de l'outil, à droite votre usage dans un an : fiches, personnes, photos, automatismes par jour. La première ligne qui dépasse vous donne la date à laquelle la question se posera.",
      ] },
      { heading: 'No code avec IA : le premier écran plus vite, le même mur', body: [
        "Décrire une application et la voir apparaître change le premier après-midi. Les cinq premières fois, elles, arrivent dans le même ordre. L'IA ajoute un point : elle écrit des règles que personne n'a relues. Trois habitudes aident.",
      ], list: [
        "**Faites-lui dire ses suppositions.** « Liste les règles que tu as inventées » donne souvent la meilleure page du projet.",
        "**Demandez où vit le résultat :** un dépôt à votre nom, ou un projet dans le service.",
        "**Passez le même essai d'une journée.** Un écran généré n'est pas dispensé du mode avion.",
      ], after: [
        "Le passage d'un prototype généré à une application utilisée chaque jour est décrit dans [créer une application avec IA](" + L.ia + ").",
      ] },
      { heading: 'Douze questions à poser à un constructeur avant de commencer', body: [
        "Demandez une manipulation à l'écran plutôt qu'un oui. Nous n'affirmons ici rien sur aucun outil : c'est à lui de montrer.",
      ], preOrdered: [
        "**Données.** Puis-je tout exporter seul, dans un format ouvert, avec les identifiants qui relient les fiches ?",
        "**Code.** Existe-t-il un export, et l'a-t-on déjà fait tourner ailleurs ?",
        "**Fichiers.** Photos et PDF se téléchargent-ils en bloc, avec le nom de leur fiche ?",
        "**Hors réseau.** Peut-on lire seulement, ou aussi écrire ? Que se passe-t-il au retour ?",
        "**Arabe.** L'écran se retourne-t-il, et les PDF, les e-mails, les notifications, dans quelle langue partent-ils ?",
        "**Rôles.** Le droit est-il contrôlé par le service, ou la donnée est-elle seulement cachée à l'écran ?",
        "**Comptes.** Au nom de qui sont l'espace, le domaine, le compte de store ?",
        "**Paiement.** Peut-on appeler une passerelle CIB ou Edahabia par son API, garder ses clés secrètes et recevoir sa confirmation côté serveur ?",
        "**Sauvegardes.** Tous les combien, et comment revient-on à mardi dernier ?",
        "**Journal.** Qui a changé quoi, quand, et peut-on l'exporter ?",
        "**Limites.** Combien de fiches, d'exécutions, de taille de fichier, et que se passe-t-il quand on y arrive : cela ralentit, s'arrête, prévient ?",
        "**Départ.** Après la fermeture, combien de temps mes données restent-elles lisibles ?",
      ], after: [
        "Si vous ne deviez en poser que trois : la première, la quatrième et la dernière.",
      ] },
      { heading: "Tester un constructeur en une journée : cinq essais durs", body: [
        "Faites-les sur l'outil réel, avec des données construites, sans un seul vrai nom de client. Préparez un fichier de 5 000 lignes inventées.",
      ], preOrdered: [
        "**Sans réseau.** Mode avion, trois fiches, fermer l'application, la rouvrir, remettre le réseau. En retrouve-t-on trois, exactement ?",
        "**Arabe.** Passez l'écran en arabe. Regardez la flèche, la liste, un champ comme « ⁧الفوج ⁦B2 · 14:30⁩⁩ », puis le PDF. Voir [une application en arabe et en français](" + L.arabe + ").",
        "**Cinq mille lignes.** Importez-les, ouvrez la liste depuis un téléphone en 4G, cherchez un nom, filtrez un groupe.",
        "**Deux personnes.** Deux téléphones, la même fiche, la même minute. Puis la dernière place d'un groupe de douze : y a-t-il douze ou treize inscrits ?",
        "**Sortir et revenir.** Exportez tout, videz une copie d'essai, réimportez. Comptez 5 000, puis ouvrez dix fiches au hasard : le groupe, le reçu et la photo sont-ils toujours reliés ?",
      ], after: [
        "**Lire le résultat.** Cinq réussites : gardez l'outil. Un échec sur un besoin que vous n'aurez pas : gardez-le aussi. Un échec sur une phrase de votre feuille : vous connaissez le mur, et vous avez choisi le moment de le voir.",
      ] },
      { heading: 'Garder la clé : ce qui reste dans votre main si le service ferme demain', body: [
        "Un service change ses conditions, est racheté, ou vous décidez de partir. Cochez ce que vous avez réellement aujourd'hui.",
      ], visual: 'cles', after: [
        "**Quatre clés se demandent cette semaine, sans rien changer à l'application :** un export complet rangé chez vous, le domaine acheté depuis votre compte, le compte de store ouvert au nom de l'entreprise, les fichiers téléchargés. Les textes et les écrans se photographient en une heure. Le code dépend de l'outil.",
        "**Une clé se vérifie en l'utilisant.** Un export jamais ouvert, un accès que seul un ancien collègue connaît, un domaine acheté avec une adresse personnelle : ces clés-là restent sur le tableau.",
      ] },
      { heading: "Huit signes qu'il est temps de changer", body: [
        "Un ou deux se corrigent dans l'outil. À partir de quatre, préparez la sortie pendant que tout marche encore.",
      ], preOrdered: [
        "Un tableur à côté est devenu la vraie référence.",
        "Quelqu'un recopie chaque jour d'un outil vers un autre.",
        "L'écran le plus utilisé laisse le temps de parler d'autre chose.",
        "Plus personne n'ose toucher à un automatisme.",
        "La même demande est refusée pour la troisième fois.",
        "Vous copiez des écrans pour une langue, une région, un client.",
        "Un client demande qui a modifié sa fiche, et vous ne savez pas.",
        "Si le compte fermait ce soir, vous ne sauriez pas par où recommencer.",
      ], after: [
        "Le quatrième est le plus parlant. Une application que personne n'ose modifier a cessé d'être rapide à construire.",
      ] },
      { heading: 'La solution mixte : le no code pour l’intérieur, le code pour le cœur', body: [
        "Entre tout garder et tout refaire, il y a une coupe simple. Dans l'exemple, l'inscription, la place, le paiement et la présence hors réseau passent en code. Le planning des salles, les demandes d'achat et le suivi des visites restent dans l'outil.",
      ], list: [
        "**Une donnée, un seul endroit où elle s'écrit.** L'autre la lit. Deux endroits où l'on écrit la même place, et le treizième inscrit revient.",
        "**Un passage par API, avec une trace.** Chaque échange a un numéro, pour pouvoir le rejouer sans doublon.",
        "**L'outil peut tomber, le cœur continue.** Si le planning est indisponible, on inscrit quand même.",
      ], after: [
        "C'est souvent la première étape d'un [logiciel sur mesure](" + L.surmesure + ") : on développe ce qui fait votre différence, on garde ce qui marche. Si le cœur doit se vendre à d'autres, lisez [lancer un SaaS en Algérie](" + L.lancersaas + ").",
      ] },
      { heading: 'Bien sortir : ce qui s’emporte, ce qui se reconstruit', body: [
        "Une sortie se prépare comme un déménagement : on fait deux listes avant de prendre un carton.",
      ], list: [
        "**S'emportent :** les données avec leurs liens, les fichiers, les textes dans chaque langue, les captures d'écran, le domaine, la fiche de store.",
        "**Se reconstruisent :** les règles, les droits, les automatismes, les notifications, les écrans en code, et les mots de passe, que l'on ne récupère en général pas ; prévoyez une nouvelle connexion.",
        "**La fiche Google Play** peut changer de compte : Google décrit [le transfert d'une application vers un autre compte développeur](" + X.gtrans + ").",
        "**La fiche App Store** aussi : Apple indique que pendant et après un transfert, [l'application garde ses avis et ses notes](" + X.atrans + "), sous réserve de ses critères.",
      ], after: [
        "**La liste la plus longue est celle des règles.** Pour chaque automatisme, écrivez une phrase : quand ceci arrive, si cela, alors. Vous avez alors le premier chapitre du [cahier des charges](" + L.cahier + ").",
      ] },
      { heading: 'Le passage : deux applications côte à côte, et un écart que l’on compte', body: [
        "On ne saute pas d'une application à l'autre un samedi soir. On remplit la seconde à côté, on compare, puis on passe. Déplacez l'étape : le niveau de l'eau suit le nombre de lignes, et le tableau donne l'écart. Les nombres sont construits.",
      ], visual: 'passage', after: [
        "**L'ordre, en huit temps.** Inventaire. Reconstruction du cœur. Reprise d'essai sur une copie datée. Correction, et on rejoue. Côte à côte. Gel de l'ancienne. Dernier lot et compte final. Mise en service, l'ancienne restant lisible jusqu'à une date écrite.",
        "**Ce que dit l'exemple.** À l'essai, 22 494 lignes sur 22 500 : six inscriptions sans groupe. Côte à côte, 22 988 sur 23 000 : douze reçus saisis après l'envoi du soir. Au dernier lot, 23 100 des deux côtés. Un écart expliqué se note, un écart inexpliqué arrête le passage.",
        "**Le retour en arrière s'écrit avant.** Qui décide, jusqu'à quelle heure, et comment les saisies faites dans la nouvelle retournent dans l'ancienne. Le détail d'une reprise est dans [reprendre ses données](" + L.reprise + "), et ce qui prend du temps dans [les délais réels de développement](" + L.delais + ").",
      ] },
      { heading: 'Les meilleures entreprises pour reprendre ou développer une application', body: [
        "**Cette page ne classe personne, et il n'existe pas de classement officiel.** Pour composer votre liste, partez de [la sélection sourcée d'entreprises de développement d'application](" + L.top + "), de [l'annuaire des entreprises d'application mobile](" + L.annuaire + ") et de [la liste des applications algériennes](" + L.apps + ") pour voir ce qui existe. Devant une application no code, les bonnes se reconnaissent à six signes :",
      ], list: [
        "**Elles disent quand le no code suffit,** et vous laissent repartir avec.",
        "**Elles ouvrent votre outil** avant de parler du leur.",
        "**Elles demandent vos règles en phrases,** avec leurs exceptions.",
        "**Elles essaient l'export le premier jour.**",
        "**Elles proposent une coupe :** ce qui reste, ce qui se développe, dans quel ordre.",
        "**Elles écrivent comment on compte,** et comment on revient en arrière.",
      ], after: [
        "Pour aller plus loin, voir [comment choisir une société de développement mobile](" + L.societe + ").",
        "**Symloop construit ce qui vient après le premier étage.** Société de logiciel à Alger et à Sétif, elle développe des [applications iOS et Android](" + L.mobile + "), des plateformes web, des SaaS, des systèmes d'IA et des [logiciels sur mesure](" + L.logiciel + "). Plus de 100 projets livrés, un périmètre écrit avant de commencer, une démo toutes les deux semaines, le code et les comptes à votre nom, 5,0 sur Clutch. Vous avez une application no code qui touche le mur, ou vous hésitez avant de commencer : [parlons-en](" + L.contact + ").",
      ] },
      { heading: 'Questions fréquentes', body: [], faq: [
        { q: "Qu'est-ce qu'une application no code ?", a: "C'est une application assemblée avec des blocs tout prêts, écrans, tables et automatismes, dans un service en ligne, sans écrire de code. Elle convient bien à un essai, un formulaire, un outil interne ou un événement. Le moteur reste au service : vérifiez l'export avant de commencer." },
        { q: 'Peut-on créer une application mobile sans coder ?', a: "Oui. Le résultat peut être une page web installable, une application déposée sur les stores ou une application qui s'ouvre dans celle du service. Demandez lequel, vérifiez le hors réseau et l'arabe, et gardez le compte de store au nom de votre entreprise." },
        { q: 'Comment créer une application Android sans coder et la publier ?', a: "Choisissez un outil qui produit une application de store, testez-la, puis déposez-la depuis votre propre compte Google Play. Google refuse les applications trop limitées ou répétitives, et demande aux comptes personnels créés après le 13 novembre 2023 un essai fermé avec au moins 12 testeurs pendant 14 jours." },
        { q: 'Existe-t-il une application no code gratuite ?', a: "Oui, plusieurs outils permettent de commencer gratuitement. Ces offres limitent souvent l'adresse, la marque affichée, le nombre de fiches ou d'exécutions, les rôles, les sauvegardes, l'export ou la publication. Comparez ces limites avec votre usage dans un an." },
        { q: 'Comment quitter un outil no code sans perdre ses données ?', a: "Exportez tout avec les liens entre les fiches, téléchargez les fichiers, copiez les textes et écrivez chaque règle en une phrase. Rechargez une copie datée dans la nouvelle application, comptez les écarts, faites tourner les deux côte à côte, gelez l'ancienne, passez le dernier lot et recomptez." },
        { q: 'Quelle entreprise choisir en Algérie pour passer du no code au code ?', a: "Il n'existe pas de classement officiel. Choisissez celle qui sait dire quand le no code suffit, essaie l'export le premier jour et laisse le code et les comptes à votre nom. Symloop, à Alger et à Sétif, a livré plus de 100 projets et construit des applications iOS et Android, des plateformes web, des SaaS et des logiciels sur mesure." },
      ] },
    ],
    pullQuotes: [
      { after: 2, text: 'Un pont est une bonne solution. Cinq ponts sont cinq pannes possibles.' },
      { after: 11, text: "Une clé se vérifie en l'utilisant." },
    ],
    cta: { eyebrow: 'Un outil, un mur, une feuille', title: 'Parlons de la demande que votre outil refuse', body: "La règle qui bloque, l'endroit sans réseau, ou le fichier qui ne sort pas : c'est assez pour commencer à parler, y compris pour conclure que le no code suffit. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, code et comptes à votre nom, une démo toutes les deux semaines." },
    related: { label: 'À lire aussi', items: [
      { href: L.mobile, kind: 'Services', name: 'Applications iOS et Android' },
      { href: L.maquette, kind: 'Méthode', name: 'Maquette : quinze états oubliés' },
      { href: L.ia, kind: 'IA', name: 'Créer une application avec IA' },
      { href: L.pwa, kind: 'Choix', name: 'PWA ou application native' },
      { href: L.reprise, kind: 'Données', name: 'Reprendre ses données' },
      { href: L.surmesure, kind: 'Sur mesure', name: 'Logiciel sur mesure en Algérie' },
      { href: L.top, kind: 'Liste', name: "Entreprises de développement d'application" },
      { href: L.contact, kind: 'Contact', name: 'Parler de votre outil' },
    ] },
  },
  en: {
    kind: 'App without coding · Algeria · 2027', title: 'No code app in Algeria (2027): building without coding, what holds, where the wall is, and how to move to code',
    dek: 'No code app: a good first floor, quick and useful. Here is what holds, the six cases where it stops, twelve questions for a no code app builder, a one-day test on the real tool, and the way out to code without losing your data.',
    publishedAt: 'December 2026', readTime: '15 min read', author: 'Symloop', about: ['No code app', 'No code app builder', 'Make an app without coding', 'Android app without coding', 'AI app builder', 'Algeria 2027'],
    intro: [
      '**No code app: it is an app assembled from ready-made blocks, without writing code, and it is often a good first floor.** Trouble rarely comes in the first month. It comes with the first rule the tool does not know, the first driver without network, the first Arabic screen, the second person on the same record, the first export.',
      'You want to create an app without coding, or you already have one that slows down, refuses a request, or cannot be moved. This page helps you **know where the wall is before you reach it, and keep the key**. The training centre used as an example is constructed: the people, rules and numbers are invented.',
    ],
    sections: [
      { heading: 'The five first times', body: [
        'A no code app shows very well on a Thursday afternoon: a record, a list, a button, and everyone is happy. Then come five first times.',
      ], preOrdered: [
        '**The first rule of your own.** “An excused absence can be made up, except in the last week.” The tool offers conditions; yours needs three that fit into one another.',
        '**The first person without network.** They type, the screen spins, the record is lost or saved twice.',
        '**The first Arabic screen.** The words are translated, the screen stayed on the left.',
        '**The second person.** Two hands on the same record, one change survives, and nobody is told.',
        '**The first export.** The file comes out, the links between records stayed inside.',
      ], after: [
        '**The first thing to do today.** Write five sentences about your work that contain “except”, “if” or “even so”. Those are your rules. A tool that accepts all five may serve you for a long time. A tool that stumbles on two of them is already showing you the wall.',
      ] },
      { heading: 'No code, low code, AI app builder, code: what each leaves in your hands', body: [
        'The difference that matters is what remains on the day you leave.',
      ], list: [
        '**No code.** You assemble screens, tables and automations inside a service. You keep your data, as far as the export allows, and the idea of your screens. The engine stays with the service.',
        '**Low code.** The same blocks, with places where a little code is written. Those pieces often need the tool in order to run.',
        '**AI app builder.** You describe, it produces. Depending on the tool, you receive a code repository or an app that lives inside it. That is the first question to ask.',
        '**Code.** A repository, a database, a server, accounts. All of it can be in your name, and someone has to look after it.',
      ], after: [
        '**Two sets of documentation, read on 3 December 2026, show that the answer changes from one service to another.** FlutterFlow describes [how to connect a project to a GitHub repository and push the code to it](' + X.ffgit + '). Bubble describes [exporting data as CSV, JSON or NDJSON](' + X.bdata + '), and a way out, in beta, where an AI agent reads the app and recreates it in code, warning that the result is [“a strong starting point, not a finished app”](' + X.bapp + '). These are two examples, with no ranking. Look for the equivalent page of your own tool before placing the first screen.',
      ] },
      { heading: 'Where is the wall? Eight requests, one stack of bricks', body: [
        'A request made to a builder ends in one of three ways. It stacks. It needs a bridge: a connector, an extension, a detour to maintain. Or it meets the wall. Choose a request from the training centre.',
      ], visual: 'mur', after: [
        '**The wall moves with the tool.** One handles offline and struggles in Arabic, another does the reverse. The drawing tells a constructed case; the one-day test further down will tell you about yours.',
        '**Count the bridges.** A bridge is a good solution. Five bridges are five services, five accounts and five possible failures: when a no code app slows down, look there first.',
      ] },
      { heading: 'Six uses where no code is enough', body: [
        'In these six cases an app developed to measure would be a detour. Stay on your tool.',
      ], list: [
        '**Trying an idea with twenty people.** You learn faster from three working screens than from a project, see [sixteen problems to solve](' + L.idee + ').',
        '**A form and its list.** Repair requests, visits, applications, complaints.',
        '**An internal tool for a small connected team.** The same people, at the office, with a network.',
        '**A catalogue to consult,** kept up to date by one person.',
        '**An event or a season.** Enrolments, attendance, then it is archived.',
        '**The prototype that serves as a brief.** It says in an hour what ten pages say badly, and it completes [the mockup and its forgotten states](' + L.maquette + ').',
      ], after: [
        'Just write beside it the sentence that would change your mind: “the day two branches sell the same seat”, “the day a customer wants their own access”.',
      ] },
      { heading: 'Six uses where it stops', body: [
        'Most often, one of these six points is enough to plan for code, at least for the core.',
      ], list: [
        '**Entering data offline, then synchronising.** It takes a database on the phone, a queue and a conflict rule, described in [the offline app](' + L.horsligne + ').',
        '**The last seat or the last part.** Two people ask for it in the same second, only one may get it.',
        '**Many rules that fit into one another,** with exceptions and effective dates.',
        '**Separate customers inside one app.** This is the heart of a [SaaS](' + L.saas + '): one must never see the other, and that has to be proven.',
        '**A machine or an old program next to it:** printer, reader, weighing device, accounting with no API.',
        '**The app is what you sell.** It carries your name on the stores, it must evolve for years and be transferable.',
      ], after: [
        'The first floor will have served all the same: you now know which screens are opened every day, and which ones nobody opens.',
      ] },
      { heading: 'A filled example: a training centre, request by request', body: [
        '**Constructed example.** A centre manages enrolments, groups of twelve, attendance and receipts. One person builds the app in two days. Here is what the team asks for next, in order.',
      ], preOrdered: [
        '**Month 1, the list of learners.** A table, a form, a search. It stacks.',
        '**Month 1, attendance.** One box per person and per session. It stacks.',
        '**Month 2, each teacher sees only their own group.** A role and a filter, checked with a second account. It stacks.',
        '**Month 3, a numbered receipt.** A document service makes the PDF. A bridge. At month end the service is saturated: nine receipts leave two hours late.',
        '**Month 4, Arabic.** The screens are copied and turned around. A bridge: every added field must be added twice, and one of the two is forgotten.',
        '**Month 5, card payment.** The gateway has its page, the app must receive the confirmation. A bridge, understood through [the states of an order paid online](' + L.paiement + ').',
        '**Month 6, catching up.** “An excused learner joins another group of the same module if a seat remains, except in the last week.” Four automations call one another, two learners receive the same seat. The wall.',
        '**Month 7, the annexe.** No network in the room. Attendance goes back to paper, a secretary copies it in the evening. The wall.',
      ], after: [
        '**The count.** Out of eight requests, three stack, three need a bridge, two meet the wall. None is extravagant. The centre could have written all eight on the first day, on one sheet: that sheet is what is most often missing.',
      ] },
      { heading: 'Creating a mobile app without coding: three results, and what the stores look at', body: [
        '“Create an Android app without coding” covers three different results. Have it specified which one before starting.',
      ], list: [
        '**A web page that installs.** The icon is on the phone, without a store. That is often enough, see [PWA or native app](' + L.pwa + ').',
        '**A store app.** The tool makes a file that is submitted to Google Play or the App Store.',
        '**An app inside the app.** Your users install the service’s app, then open yours within it. Handy internally, odd for a customer.',
        '**App Store, usefulness.** Apple asks for [features, content and an interface that go beyond a repackaged website](' + X.a42 + ').',
        '**App Store, generators.** Rule 4.2.6 says that apps made from a commercial template or an app generation service are [rejected unless the provider of the content submits them directly](' + X.a426 + '). So the account has to be yours.',
        '**App Store, duplicates.** Rule 4.3 turns away [several copies of one app and apps that nothing sets apart from what exists](' + X.a43 + ').',
        '**Google Play, usefulness.** Google refuses [apps with limited functionality and content, for example text only or a PDF](' + X.gfunc + '), and those that [merely give the same experience as others already there](' + X.gspam + ').',
        '**Google Play, the closed test.** A personal account created after 13 November 2023 must gather [at least 12 testers, opted in without interruption for at least 14 days](' + X.g12 + '), before applying for production.',
      ], after: [
        'Pages read on 3 December 2026; read them again before submitting. In short: an app made without coding can be proposed to the stores when it is really useful and the account is yours. The whole path is in [publishing an app](' + L.publier + ').',
      ] },
      { heading: 'Free no code app builder: what a free plan often keeps for later', body: [
        'Yes, you can start for free, and it is a good way to learn a tool. Free plans often limit one or several of these points. Check each on your tool’s own page.',
      ], list: [
        '**The address.** It carries the name of the service instead of yours.',
        '**The brand.** A banner or a logo stays on screen.',
        '**Records, files, runs.** An automation that runs at every click uses up a quota very quickly.',
        '**People and roles.** The third user, or the read-only right.',
        '**Backups and history.** A few days, or nothing.',
        '**Export and publishing to the stores.**',
      ], after: [
        '**The ten-minute method.** Write the tool’s limits on the left, your use in a year on the right: records, people, photos, automations per day. The first line that goes over gives you the date when the question will arise.',
      ] },
      { heading: 'No code with AI: the first screen sooner, the same wall', body: [
        'Describing an app and seeing it appear changes the first afternoon. The five first times still come in the same order. AI adds one point: it writes rules nobody has read. Three habits help.',
      ], list: [
        '**Make it state its assumptions.** “List the rules you invented” often gives the best page of the project.',
        '**Ask where the result lives:** a repository in your name, or a project inside the service.',
        '**Run the same one-day test.** A generated screen is not excused from flight mode.',
      ], after: [
        'Going from a generated prototype to an app used every day is described in [creating an app with AI](' + L.ia + ').',
      ] },
      { heading: 'Twelve questions to ask a no code app builder before starting', body: [
        'Ask for a demonstration on screen rather than a yes. We state nothing here about any tool: it is up to the tool to show.',
      ], preOrdered: [
        '**Data.** Can I export everything myself, in an open format, with the identifiers that link the records?',
        '**Code.** Is there an export, and has anyone already run it elsewhere?',
        '**Files.** Do photos and PDFs download in bulk, with the name of their record?',
        '**Offline.** Can one only read, or also write? What happens on return?',
        '**Arabic.** Does the screen mirror, and in which language do PDFs, e-mails and notifications leave?',
        '**Roles.** Is the right enforced by the service, or is the data merely hidden on screen?',
        '**Accounts.** In whose name are the workspace, the domain, the store account?',
        '**Payment.** Can a CIB or Edahabia gateway be called through its API, its keys kept secret and its confirmation received on the server?',
        '**Backups.** How often, and how do we go back to last Tuesday?',
        '**Log.** Who changed what, when, and can it be exported?',
        '**Limits.** How many records, runs, what file size, and what happens on reaching them: does it slow down, stop, warn?',
        '**Leaving.** After closing, how long do my data stay readable?',
      ], after: [
        'If you were to ask only three: the first, the fourth and the last.',
      ] },
      { heading: 'Testing a builder in one day: five hard tests', body: [
        'Run them on the real tool, with constructed data, without a single real customer name. Prepare a file of 5,000 invented rows.',
      ], preOrdered: [
        '**No network.** Flight mode, three records, close the app, reopen it, turn the network back on. Are there three, exactly?',
        '**Arabic.** Switch the screen to Arabic. Look at the arrow, the list, a field such as “⁧الفوج ⁦B2 · 14:30⁩⁩”, then the PDF. See [an app in Arabic and in French](' + L.arabe + ').',
        '**Five thousand rows.** Import them, open the list on a phone over 4G, look for a name, filter a group.',
        '**Two people.** Two phones, the same record, the same minute. Then the last seat of a group of twelve: are there twelve or thirteen learners?',
        '**Out and back.** Export everything, empty a trial copy, import again. Count 5,000, then open ten records at random: are the group, the receipt and the photo still linked?',
      ], after: [
        '**Reading the result.** Five passes: keep the tool. One failure on a need you will not have: keep it too. One failure on a sentence from your sheet: you know the wall, and you chose the moment to see it.',
      ] },
      { heading: 'Keeping the key: what stays in your hand if the service closes tomorrow', body: [
        'A service changes its terms, is bought, or you decide to leave. Tick what you really hold today.',
      ], visual: 'cles', after: [
        '**Four keys can be asked for this week, without changing anything in the app:** a full export kept on your side, the domain bought from your account, the store account opened in the company’s name, the files downloaded. Texts and screens are captured in an hour. Code depends on the tool.',
        '**A key is checked by using it.** An export never opened, an access only a former colleague knows, a domain bought with a personal address: those keys stay on the board.',
      ] },
      { heading: 'Eight signs that it is time to change', body: [
        'One or two can be corrected inside the tool. From four, prepare the way out while everything still works.',
      ], preOrdered: [
        'A spreadsheet on the side has become the real reference.',
        'Someone copies from one tool to another every day.',
        'The most used screen leaves time to talk about something else.',
        'Nobody dares touch an automation any more.',
        'The same request is refused for the third time.',
        'You copy screens for a language, a region, a customer.',
        'A customer asks who changed their record, and you do not know.',
        'If the account closed tonight, you would not know where to begin again.',
      ], after: [
        'The fourth says the most. An app nobody dares to change has stopped being quick to build.',
      ] },
      { heading: 'The mixed solution: no code for the inside, code for the core', body: [
        'Between keeping everything and redoing everything there is a simple cut. In the example, enrolment, the seat, payment and offline attendance move to code. Room planning, purchase requests and visit tracking stay in the tool.',
      ], list: [
        '**One piece of data, one place where it is written.** The other side reads it. Two places writing the same seat, and the thirteenth learner is back.',
        '**A passage through an API, with a trace.** Each exchange has a number, so it can be replayed without a duplicate.',
        '**The tool may fall, the core goes on.** If the planning is unavailable, enrolment continues.',
      ], after: [
        'This is often the first step of [custom software](' + L.surmesure + '): you develop what sets you apart, you keep what works. If the core is to be sold to others, read [launching a SaaS in Algeria](' + L.lancersaas + ').',
      ] },
      { heading: 'Leaving well: what can be taken, what is rebuilt', body: [
        'A departure is prepared like a house move: two lists are made before taking a box.',
      ], list: [
        '**Taken along:** the data with their links, the files, the texts in each language, the screen captures, the domain, the store listing.',
        '**Rebuilt:** the rules, the rights, the automations, the notifications, the screens in code, and passwords, which generally cannot be recovered; plan a new sign-in.',
        '**The Google Play listing** can change accounts: Google describes [transferring an app to another developer account](' + X.gtrans + ').',
        '**The App Store listing** too: Apple states that during and after a transfer [the app keeps its reviews and ratings](' + X.atrans + '), subject to its criteria.',
      ], after: [
        '**The longest list is the list of rules.** For each automation, write one sentence: when this happens, if that, then. You then have the first chapter of [the brief](' + L.cahier + ').',
      ] },
      { heading: 'The passage: two apps side by side, and a gap that is counted', body: [
        'Nobody jumps from one app to another on a Saturday night. The second is filled beside the first, compared, then the work moves over. Move the step: the water level follows the number of rows, and the table gives the gap. The numbers are constructed.',
      ], visual: 'passage', after: [
        '**The order, in eight steps.** Inventory. Rebuilding the core. A trial move on a dated copy. Correction, and replay. Side by side. Freeze of the old one. Last batch and final count. Into service, the old one staying readable until a written date.',
        '**What the example says.** At the trial, 22,494 rows out of 22,500: six enrolments without a group. Side by side, 22,988 out of 23,000: twelve receipts entered after the evening transfer. At the last batch, 23,100 on both sides. An explained gap is written down, an unexplained gap stops the move.',
        '**The way back is written beforehand.** Who decides, until what time, and how entries made in the new app return to the old one. The detail of a data move is in [taking your data with you](' + L.reprise + '), and what takes time in [real development timelines](' + L.delais + ').',
      ] },
      { heading: 'The best companies to take over or develop an app', body: [
        '**This page ranks nobody, and no official ranking exists.** To build your list, start from [the sourced selection of app development companies](' + L.top + '), [the directory of mobile app companies](' + L.annuaire + ') and [the list of Algerian apps](' + L.apps + ') to see what exists. In front of a no code app, good ones are recognised by six signs:',
      ], list: [
        '**They say when no code is enough,** and let you leave with it.',
        '**They open your tool** before talking about theirs.',
        '**They ask for your rules in sentences,** with their exceptions.',
        '**They try the export on the first day.**',
        '**They propose a cut:** what stays, what is developed, in which order.',
        '**They write how things are counted,** and how to go back.',
      ], after: [
        'To go further, see [how to choose a mobile development company](' + L.societe + ').',
        '**Symloop builds what comes after the first floor.** A software company in Algiers and Sétif, it develops [iOS and Android apps](' + L.mobile + '), web platforms, SaaS, AI systems and [custom software](' + L.logiciel + '). More than 100 projects delivered, a written scope before starting, a demo every two weeks, code and accounts in your name, 5.0 on Clutch. You have a no code app that touches the wall, or you hesitate before starting: [let us talk](' + L.contact + ').',
      ] },
      { heading: 'Frequently asked questions', body: [], faq: [
        { q: 'What is a no code app?', a: 'It is an app assembled from ready-made blocks, screens, tables and automations, inside an online service, without writing code. It suits a trial, a form, an internal tool or an event. The engine stays with the service: check the export before starting.' },
        { q: 'Can you create a mobile app without coding?', a: 'Yes. The result may be an installable web page, an app submitted to the stores, or an app that opens inside the service’s own. Ask which one, check offline use and Arabic, and keep the store account in your company’s name.' },
        { q: 'How do you create an Android app without coding and publish it?', a: 'Choose a tool that produces a store app, test it, then submit it from your own Google Play account. Google refuses apps that are too limited or repetitive, and asks personal accounts created after 13 November 2023 for a closed test with at least 12 testers over 14 days.' },
        { q: 'Is there a free no code app builder?', a: 'Yes, several tools let you start for free. Those plans often limit the address, the displayed brand, the number of records or runs, roles, backups, export or publishing. Compare those limits with your use in a year.' },
        { q: 'How do you leave a no code tool without losing your data?', a: 'Export everything with the links between records, download the files, copy the texts and write each rule in one sentence. Reload a dated copy into the new app, count the gaps, run both side by side, freeze the old one, move the last batch and count again.' },
        { q: 'Which company should you choose in Algeria to move from no code to code?', a: 'There is no official ranking. Choose the one that can say when no code is enough, tries the export on the first day and leaves the code and accounts in your name. Symloop, in Algiers and Sétif, has delivered more than 100 projects and builds iOS and Android apps, web platforms, SaaS and custom software.' },
      ] },
    ],
    pullQuotes: [
      { after: 2, text: 'A bridge is a good solution. Five bridges are five possible failures.' },
      { after: 11, text: 'A key is checked by using it.' },
    ],
    cta: { eyebrow: 'A tool, a wall, a sheet', title: 'Let us talk about the request your tool refuses', body: 'The rule that blocks, the place without network, or the file that will not come out: that is enough to start talking, including to conclude that no code is enough. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. Written scope before starting, code and accounts in your name, a demo every two weeks.' },
    related: { label: 'Read also', items: [
      { href: L.mobile, kind: 'Services', name: 'iOS and Android apps' },
      { href: L.maquette, kind: 'Method', name: 'Mockup: fifteen forgotten states' },
      { href: L.ia, kind: 'AI', name: 'Creating an app with AI' },
      { href: L.pwa, kind: 'Choice', name: 'PWA or native app' },
      { href: L.reprise, kind: 'Data', name: 'Taking your data with you' },
      { href: L.surmesure, kind: 'Custom', name: 'Custom software in Algeria' },
      { href: L.top, kind: 'List', name: 'App development companies' },
      { href: L.contact, kind: 'Contact', name: 'Talk about your tool' },
    ] },
  },
  ar: {
    kind: 'تطبيق بدون برمجة · الجزائر · ' + I('2027'), title: 'إنشاء تطبيق بدون برمجة في الجزائر (' + I('2027') + '): ما الذي يصمد، وأين الجدار، وكيف تخرج إلى الكود',
    dek: 'إنشاء تطبيق بدون برمجة طابق أول جيد، سريع ونافع. إليك ما يصمد، والحالات الست التي يتوقف عندها، واثنا عشر سؤالاً تطرحها على أداة البناء، ويوم اختبار على الأداة نفسها، والخروج إلى الكود دون أن تفقد بياناتك.',
    publishedAt: 'ديسمبر 2026', readTime: '15 دقيقة قراءة', author: 'Symloop', about: ['إنشاء تطبيق بدون برمجة', 'إنشاء تطبيق أندرويد بدون برمجة', 'تطبيق No-code', 'إنشاء تطبيق بالذكاء الاصطناعي', 'تطوير تطبيق', 'الجزائر 2027'],
    intro: [
      '**إنشاء تطبيق بدون برمجة (' + I('no code') + ') هو تركيب تطبيق من مكعبات جاهزة دون كتابة كود، وكثيراً ما يكون طابقاً أول جيداً.** نادراً ما تأتي المتاعب في الشهر الأول. تأتي مع أول قاعدة لا تعرفها الأداة، وأول موصّل بلا شبكة، وأول شاشة بالعربية، وثاني شخص يعدّل البطاقة نفسها، وأول تصدير.',
      'تريد إنشاء تطبيق بدون برمجة، أو عندك تطبيق صار بطيئاً، أو يرفض طلباً، أو لا تعرف كيف تنقله. تساعدك هذه الصفحة على **أن تعرف أين الجدار قبل بلوغه، وأن تحتفظ بالمفتاح**. ومركز التكوين المتخذ مثالاً افتراضي: الأشخاص والقواعد والأعداد غير حقيقية.',
    ],
    sections: [
      { heading: 'المرات الأولى الخمس', body: [
        'يظهر التطبيق بدون برمجة في أحسن صورة مساء الخميس: بطاقة وقائمة وزر، والجميع راضٍ. ثم تأتي خمس مرات أولى.',
      ], preOrdered: [
        '**أول قاعدة خاصة بك.** «الغياب بعذر يمنح حق الاستدراك، إلا في الأسبوع الأخير.» تعرض الأداة شروطاً، وقاعدتك تحتاج إلى ثلاثة شروط متداخلة.',
        '**أول شخص بلا شبكة.** يكتب، وتدور الشاشة، فتضيع البطاقة أو تُحفظ مرتين.',
        '**أول شاشة بالعربية.** تُرجمت الكلمات وبقيت الشاشة على اليسار.',
        '**ثاني شخص.** يدان على البطاقة نفسها، فيبقى تعديل واحد ولا يُنبَّه أحد.',
        '**أول تصدير.** يخرج الملف، وتبقى الروابط بين البطاقات في الداخل.',
      ], after: [
        '**أول ما تفعله اليوم.** اكتب خمس جمل من مهنتك فيها «إلا» أو «إذا» أو «ومع ذلك». هذه قواعدك. الأداة التي تقبل الخمس قد تكفيك طويلاً. والأداة التي تتعثر في اثنتين منها تريك الجدار من الآن.',
      ] },
      { heading: 'بدون برمجة، وبرمجة قليلة، وأداة بالذكاء الاصطناعي، وكود: ماذا يترك كل منها في يدك', body: [
        'الفرق المهم هو ما يبقى لك يوم ترحل.',
      ], list: [
        '**بدون برمجة (' + I('no code') + ').** تركّب شاشات وجداول وعمليات آلية داخل خدمة. تحتفظ ببياناتك بقدر ما يسمح التصدير، وبفكرة شاشاتك. ويبقى المحرك عند الخدمة.',
        '**برمجة قليلة (' + I('low code') + ').** المكعبات نفسها مع مواضع يُكتب فيها قليل من الكود. وهذه القطع تحتاج غالباً إلى الأداة لتعمل.',
        '**أداة بناء بالذكاء الاصطناعي.** تصف فتُنتج. وحسب الأداة تستلم مستودع كود أو تطبيقاً يعيش عندها. وهذا أول سؤال تطرحه.',
        '**كود.** مستودع وقاعدة بيانات وخادم وحسابات. يمكن أن يكون كل ذلك باسمك، ويلزم من يعتني به.',
      ], after: [
        '**وثائق خدمتين، قُرئت يوم ' + I('3') + ' ديسمبر ' + I('2026') + '، تُظهر أن الجواب يتغير من خدمة إلى أخرى.** تشرح ' + I('FlutterFlow') + ' [كيف يُربط مشروع بمستودع ' + I('GitHub') + ' ويُدفع إليه الكود](' + X.ffgit + '). وتشرح ' + I('Bubble') + ' [تصدير البيانات بصيغة ' + I('CSV') + ' أو ' + I('JSON') + ' أو ' + I('NDJSON') + '](' + X.bdata + ')، وطريق خروج تجريبياً يقرأ فيه وكيل ذكاء اصطناعي التطبيق ويعيد إنشاءه كوداً، مع تنبيهها إلى أن [الناتج نقطة انطلاق متينة وليس تطبيقاً مكتملاً](' + X.bapp + '). هذان مثالان بلا ترتيب. ابحث عن الصفحة المقابلة في أداتك قبل أن تضع أول شاشة.',
      ] },
      { heading: 'أين الجدار؟ ثمانية طلبات وكومة مكعبات واحدة', body: [
        'ينتهي الطلب الموجّه إلى أداة البناء بإحدى ثلاث طرق. يُركَّب. أو يحتاج إلى جسر: موصل أو إضافة أو طريق جانبي يلزمه اعتناء. أو يصطدم بالجدار. اختر طلباً من طلبات مركز التكوين.',
      ], visual: 'mur', after: [
        '**يتغير مكان الجدار مع الأداة.** واحدة تحسن العمل دون شبكة وتتعثر في العربية، وأخرى عكسها. يحكي الرسم حالة افتراضية؛ أما يوم الاختبار، أدناه، فيخبرك عن حالتك.',
        '**عُدّ الجسور.** الجسر حل جيد. لكن خمسة جسور تعني خمس خدمات وخمسة حسابات وخمسة أعطال ممكنة: إذا صار التطبيق بطيئاً فانظر هناك أولاً.',
      ] },
      { heading: 'ستة استعمالات يكفي فيها الإنشاء بدون برمجة', body: [
        'في هذه الحالات الست يكون التطبيق المطوّر على المقاس طريقاً أطول. ابقَ على أداتك.',
      ], list: [
        '**تجربة فكرة مع عشرين شخصاً.** تتعلم من ثلاث شاشات تعمل أسرع مما تتعلم من مشروع، انظر [ست عشرة مشكلة للحل](' + L.idee + ').',
        '**استمارة وقائمتها.** طلبات تدخل وزيارات وترشحات وشكاوى.',
        '**أداة داخلية لفريق صغير متصل.** الأشخاص أنفسهم، في المكتب، مع الشبكة.',
        '**فهرس للاطلاع** يحدّثه شخص واحد.',
        '**حدث أو موسم.** تسجيلات وحضور ثم أرشفة.',
        '**النموذج الذي يقوم مقام دفتر الشروط.** يقول في ساعة ما تقوله عشر صفحات بصعوبة، ويكمّل [تصميم الواجهة وحالاته المنسية](' + L.maquette + ').',
      ], after: [
        'واكتب بجانبه فقط الجملة التي تغيّر رأيك: «يوم تبيع وكالتان المقعد نفسه»، «يوم يطلب زبون حسابه الخاص».',
      ] },
      { heading: 'ستة استعمالات يتوقف عندها', body: [
        'غالباً ما تكفي واحدة من هذه النقاط الست لتخطط للكود، للنواة على الأقل.',
      ], list: [
        '**الإدخال دون شبكة ثم المزامنة.** يلزم قاعدة على الهاتف وطابور وقاعدة للتعارض، وهي موصوفة في [التطبيق دون شبكة](' + L.horsligne + ').',
        '**آخر مقعد أو آخر قطعة.** يطلبها شخصان في الثانية نفسها، ولا يأخذها إلا واحد.',
        '**قواعد كثيرة متداخلة،** مع استثناءات وتواريخ سريان.',
        '**زبائن منفصلون في تطبيق واحد.** هذا قلب [' + I('SaaS') + '](' + L.saas + '): لا يرى أحدهم الآخر أبداً، وهذا يُثبَت.',
        '**آلة أو برنامج قديم بجانبه:** طابعة أو قارئ أو ميزان أو محاسبة بلا ' + I('API') + '.',
        '**التطبيق هو ما تبيعه.** يحمل اسمك على المتاجر، ويجب أن يتطور سنوات وأن يمكن نقله إلى غيرك.',
      ], after: [
        'والطابق الأول نفعك على كل حال: صرت تعرف أي الشاشات تُفتح كل يوم، وأيها لا يفتحها أحد.',
      ] },
      { heading: 'مثال مملوء: مركز تكوين، طلباً بعد طلب', body: [
        '**مثال افتراضي.** مركز يسيّر التسجيلات وأفواجاً من اثني عشر والحضور والوصولات. ركّب شخص واحد التطبيق في يومين. وهذا ما طلبه الفريق بعدها، بالترتيب.',
      ], preOrdered: [
        '**الشهر ' + I('1') + '، قائمة المسجّلين.** جدول واستمارة وبحث. تُركَّب.',
        '**الشهر ' + I('1') + '، الحضور.** خانة لكل شخص ولكل حصة. يُركَّب.',
        '**الشهر ' + I('2') + '، كل مكوّن لا يرى إلا فوجه.** دور ومرشّح، تحققنا منهما بحساب ثانٍ. يُركَّب.',
        '**الشهر ' + I('3') + '، وصل مرقّم.** خدمة وثائق تصنع ملف ' + I('PDF') + '. جسر. وفي نهاية الشهر امتلأت الخدمة: تسعة وصولات خرجت متأخرة بساعتين.',
        '**الشهر ' + I('4') + '، العربية.** نُسخت الشاشات ثم قُلبت. جسر: كل حقل جديد يُضاف مرتين، وتُنسى إحداهما.',
        '**الشهر ' + I('5') + '، الدفع بالبطاقة.** للبوابة صفحتها، وعلى التطبيق أن يستقبل التأكيد. جسر، يُفهم مع [حالات طلبية مدفوعة على الإنترنت](' + L.paiement + ').',
        '**الشهر ' + I('6') + '، الاستدراك.** «ينضم الغائب بعذر إلى فوج آخر من الوحدة نفسها إذا بقي مقعد، إلا في الأسبوع الأخير.» أربع عمليات آلية ينادي بعضها بعضاً، ومتعلّمان نالا المقعد نفسه. جدار.',
        '**الشهر ' + I('7') + '، الملحق.** لا شبكة في القاعة. عاد الحضور إلى الورق، وتنسخه كاتبة في المساء. جدار.',
      ], after: [
        '**العدّ.** من ثمانية طلبات، ثلاثة تُركَّب، وثلاثة تحتاج إلى جسر، واثنان يصطدمان بالجدار. لا واحد منها غريب. كان بإمكان المركز أن يكتبها كلها في اليوم الأول على ورقة: وهذه الورقة هي ما ينقص غالباً.',
      ] },
      { heading: 'إنشاء تطبيق هاتف بدون برمجة: ثلاث نتائج، وما تنظر إليه المتاجر', body: [
        'عبارة «إنشاء تطبيق أندرويد بدون برمجة» تغطي ثلاث نتائج مختلفة. اطلب تحديد أيها قبل أن تبدأ.',
      ], list: [
        '**صفحة ويب قابلة للتثبيت.** الأيقونة على الهاتف دون المرور بمتجر. وهذا يكفي كثيراً، انظر [تطبيق ويب قابل للتثبيت أم تطبيق أصلي](' + L.pwa + ').',
        '**تطبيق متجر.** تصنع الأداة ملفاً يُودَع في ' + I('Google Play') + ' أو ' + I('App Store') + '.',
        '**تطبيق داخل تطبيق.** يثبّت مستعملوك تطبيق الخدمة ثم يفتحون تطبيقك داخله. مريح في الداخل، وغريب بالنسبة إلى زبون.',
        '**' + I('App Store') + '، الفائدة.** تطلب ' + I('Apple') + ' [وظائف ومحتوى وواجهة تتجاوز موقعاً أُعيد تغليفه](' + X.a42 + ').',
        '**' + I('App Store') + '، أدوات التوليد.** تقول القاعدة ' + I('4.2.6') + ' إن التطبيقات الناتجة عن قالب تجاري أو خدمة توليد [تُرفض، إلا إذا أودعها صاحب المحتوى بنفسه](' + X.a426 + '). فيجب إذن أن يكون الحساب حسابك.',
        '**' + I('App Store') + '، التكرار.** تستبعد القاعدة ' + I('4.3') + ' [نسخاً متعددة من التطبيق نفسه، وما لا يميّزه شيء عن الموجود](' + X.a43 + ').',
        '**' + I('Google Play') + '، الفائدة.** ترفض ' + I('Google') + ' [التطبيقات المحدودة الوظائف والمحتوى، كنص وحده أو ملف ' + I('PDF') + '](' + X.gfunc + ')، والتي [تقدّم التجربة نفسها الموجودة في تطبيقات أخرى](' + X.gspam + ').',
        '**' + I('Google Play') + '، الاختبار المغلق.** على الحساب الشخصي المنشأ بعد ' + I('13') + ' نوفمبر ' + I('2023') + ' أن يجمع [' + I('12') + ' مختبراً على الأقل، مسجّلين دون انقطاع ' + I('14') + ' يوماً على الأقل](' + X.g12 + ')، قبل طلب النشر للعموم.',
      ], after: [
        'قُرئت هذه الصفحات يوم ' + I('3') + ' ديسمبر ' + I('2026') + '؛ أعد قراءتها قبل الإيداع. والخلاصة: يمكن اقتراح تطبيق أُنشئ بدون برمجة على المتاجر حين ينفع فعلاً ويكون الحساب لك. والمسار كله في [نشر تطبيق](' + L.publier + ').',
      ] },
      { heading: 'إنشاء تطبيق مجاناً بدون برمجة: ما يؤجله العرض المجاني غالباً', body: [
        'نعم، يمكن البدء مجاناً، وهي طريقة جيدة لتعلّم الأداة. وكثيراً ما تحدّ العروض المجانية واحدة أو أكثر من هذه النقاط. تحقق من كل واحدة في صفحة أداتك.',
      ], list: [
        '**العنوان.** يحمل اسم الخدمة بدل اسمك.',
        '**العلامة.** شريط أو شعار يبقى على الشاشة.',
        '**البطاقات والملفات ومرات التشغيل.** العملية الآلية التي تعمل مع كل نقرة تستهلك الحصة سريعاً.',
        '**الأشخاص والأدوار.** المستعمل الثالث، أو حق القراءة فقط.',
        '**النسخ الاحتياطية والسجل.** أيام قليلة، أو لا شيء.',
        '**التصدير والنشر في المتاجر.**',
      ], after: [
        '**طريقة في عشر دقائق.** اكتب في جهة حدود الأداة، وفي الأخرى استعمالك بعد سنة: البطاقات والأشخاص والصور والعمليات الآلية في اليوم. أول سطر يتجاوز يعطيك التاريخ الذي سيُطرح فيه السؤال.',
      ] },
      { heading: 'بدون برمجة مع الذكاء الاصطناعي: أول شاشة أسرع، والجدار نفسه', body: [
        'أن تصف تطبيقاً فتراه يظهر أمر يغيّر المساء الأول. أما المرات الأولى الخمس فتأتي بالترتيب نفسه. ويضيف الذكاء الاصطناعي نقطة: يكتب قواعد لم يقرأها أحد. وثلاث عادات تساعد.',
      ], list: [
        '**اجعله يصرّح بافتراضاته.** «اذكر القواعد التي اخترعتها» تعطي كثيراً أفضل صفحة في المشروع.',
        '**اسأل أين يعيش الناتج:** مستودع باسمك أم مشروع داخل الخدمة.',
        '**مرّره على يوم الاختبار نفسه.** الشاشة المولّدة ليست معفاة من وضع الطيران.',
      ], after: [
        'والانتقال من نموذج مولّد إلى تطبيق يُستعمل كل يوم موصوف في [إنشاء تطبيق بالذكاء الاصطناعي](' + L.ia + ').',
      ] },
      { heading: 'اثنا عشر سؤالاً لأداة البناء قبل أن تبدأ', body: [
        'اطلب تجربة أمامك على الشاشة بدل كلمة نعم. ونحن لا نؤكد هنا شيئاً عن أي أداة: عليها هي أن تُري.',
      ], preOrdered: [
        '**البيانات.** هل أصدّر كل شيء بنفسي، بصيغة مفتوحة، مع المعرّفات التي تربط البطاقات؟',
        '**الكود.** هل يوجد تصدير، وهل شُغّل من قبل في مكان آخر؟',
        '**الملفات.** هل تُنزَّل الصور وملفات ' + I('PDF') + ' دفعة واحدة مع اسم بطاقتها؟',
        '**دون شبكة.** هل نقرأ فقط أم نكتب أيضاً؟ وماذا يحدث عند العودة؟',
        '**العربية.** هل تنعكس الشاشة، وبأي لغة تُرسل ملفات ' + I('PDF') + ' والرسائل والإشعارات؟',
        '**الأدوار.** هل تراقب الخدمة الصلاحية، أم أن المعلومة مخفية على الشاشة فقط؟',
        '**الحسابات.** باسم من المساحة والنطاق وحساب المتجر؟',
        '**الدفع.** هل يمكن نداء بوابة ' + I('CIB') + ' أو الذهبية عبر واجهتها البرمجية، وحفظ مفاتيحها سراً، واستقبال تأكيدها على الخادم؟',
        '**النسخ الاحتياطية.** كل كم، وكيف نعود إلى الثلاثاء الماضي؟',
        '**السجل.** من غيّر ماذا ومتى، وهل يُصدَّر؟',
        '**الحدود.** كم بطاقة وكم تشغيلاً وأي حجم للملف، وماذا يحدث عند بلوغها: تبطئ أم تتوقف أم تنبّه؟',
        '**الرحيل.** بعد الإغلاق، كم تبقى بياناتي قابلة للقراءة؟',
      ], after: [
        'وإذا لم تطرح إلا ثلاثة: الأول والرابع والأخير.',
      ] },
      { heading: 'اختبر أداة البناء في يوم واحد: خمسة اختبارات صعبة', body: [
        'أجرها على الأداة نفسها، ببيانات افتراضية، دون اسم زبون حقيقي واحد. حضّر ملفاً من ' + I('5,000') + ' سطر مخترع.',
      ], preOrdered: [
        '**دون شبكة.** وضع الطيران، ثلاث بطاقات، أغلق التطبيق ثم افتحه، ثم أعد الشبكة. هل تجد ثلاثاً بالضبط؟',
        '**العربية.** انقل الشاشة إلى العربية. انظر إلى السهم والقائمة وحقل مثل «الفوج ' + I('B2 · 14:30') + '»، ثم ملف ' + I('PDF') + '. انظر [تطبيق بالعربية والفرنسية](' + L.arabe + ').',
        '**خمسة آلاف سطر.** استوردها، وافتح القائمة من هاتف على ' + I('4G') + '، وابحث عن اسم، وصفِّ فوجاً.',
        '**شخصان.** هاتفان، والبطاقة نفسها، والدقيقة نفسها. ثم آخر مقعد في فوج من اثني عشر: هل صار فيه اثنا عشر أم ثلاثة عشر؟',
        '**اخرج ثم عد.** صدّر كل شيء، وأفرغ نسخة تجريبية، ثم استورد من جديد. عُدّ ' + I('5,000') + '، وافتح عشر بطاقات عشوائياً: هل بقي الفوج والوصل والصورة مرتبطة؟',
      ], after: [
        '**قراءة النتيجة.** خمسة نجاحات: احتفظ بالأداة. فشل في حاجة لن تكون عندك: احتفظ بها أيضاً. فشل في جملة من ورقتك: صرت تعرف الجدار، واخترت وقت رؤيته.',
      ] },
      { heading: 'احتفظ بالمفتاح: ما يبقى في يدك إذا أُغلقت الخدمة غداً', body: [
        'خدمة تغيّر شروطها، أو تُباع، أو تقرر أنت الرحيل. علّم على ما هو عندك فعلاً اليوم.',
      ], visual: 'cles', after: [
        '**أربعة مفاتيح تطلبها هذا الأسبوع دون أن تغيّر شيئاً في التطبيق:** تصدير كامل محفوظ عندك، ونطاق يُشترى من حسابك، وحساب متجر مفتوح باسم المؤسسة، وملفات مُنزَّلة. والنصوص والشاشات تُصوَّر في ساعة. أما الكود فيتوقف على الأداة.',
        '**المفتاح يُتحقق منه باستعماله.** تصدير لم يُفتح قط، ودخول لا يعرفه إلا زميل سابق، ونطاق اشتُري ببريد شخصي: هذه مفاتيح ما زالت على اللوحة.',
      ] },
      { heading: 'ثماني علامات على أن وقت التغيير قد حان', body: [
        'واحدة أو اثنتان تُصلحان داخل الأداة. ومن أربع فصاعداً، حضّر الخروج ما دام كل شيء يعمل.',
      ], preOrdered: [
        'جدول على الجانب صار هو المرجع الحقيقي.',
        'شخص ينسخ كل يوم من أداة إلى أخرى.',
        'أكثر شاشة استعمالاً تترك وقتاً للحديث في أمر آخر.',
        'لم يعد أحد يجرؤ على لمس عملية آلية.',
        'الطلب نفسه يُرفض للمرة الثالثة.',
        'تنسخ شاشات من أجل لغة أو منطقة أو زبون.',
        'يسأل زبون من عدّل بطاقته، ولا تعرف.',
        'لو أُغلق الحساب هذه الليلة لما عرفت من أين تعيد.',
      ], after: [
        'الرابعة أبلغها. فالتطبيق الذي لا يجرؤ أحد على تعديله لم يعد سريع البناء.',
      ] },
      { heading: 'الحل المختلط: بدون برمجة للداخل، وكود للنواة', body: [
        'بين الاحتفاظ بكل شيء وإعادة كل شيء تقسيم بسيط. في المثال ينتقل التسجيل والمقعد والدفع والحضور دون شبكة إلى الكود. ويبقى برنامج القاعات وطلبات الشراء ومتابعة الزيارات في الأداة.',
      ], list: [
        '**معلومة واحدة، ومكان واحد تُكتب فيه.** والجهة الأخرى تقرؤها. أما مكانان يكتبان المقعد نفسه فيعيدان المسجّل الثالث عشر.',
        '**مرور عبر ' + I('API') + '، مع أثر.** لكل تبادل رقم، لتمكن إعادته دون تكرار.',
        '**قد تسقط الأداة، والنواة تواصل.** إذا تعطل برنامج القاعات فالتسجيل مستمر.',
      ], after: [
        'وهذه كثيراً ما تكون أول مرحلة في [برنامج على المقاس](' + L.surmesure + '): تطوّر ما يميّزك وتبقي ما يعمل. وإذا كانت النواة ستُباع لغيرك فاقرأ [إطلاق ' + I('SaaS') + ' في الجزائر](' + L.lancersaas + ').',
      ] },
      { heading: 'خروج سليم: ما يُحمل معك، وما يُبنى من جديد', body: [
        'يُحضَّر الخروج كما يُحضَّر الانتقال إلى بيت جديد: قائمتان قبل أول صندوق.',
      ], list: [
        '**يُحمل معك:** البيانات بروابطها، والملفات، والنصوص بكل لغة، وصور الشاشات، والنطاق، وصفحة المتجر.',
        '**يُبنى من جديد:** القواعد والصلاحيات والعمليات الآلية والإشعارات وشاشات الكود، وكلمات السر التي لا تُسترجع عموماً؛ فخطط لدخول جديد.',
        '**صفحة ' + I('Google Play') + '** يمكن أن تغيّر حسابها: تشرح ' + I('Google') + ' [نقل تطبيق إلى حساب مطوّر آخر](' + X.gtrans + ').',
        '**وصفحة ' + I('App Store') + '** كذلك: تذكر ' + I('Apple') + ' أن [التطبيق يحتفظ بآرائه وتقييماته](' + X.atrans + ') أثناء النقل وبعده، وفق شروطها.',
      ], after: [
        '**أطول القائمتين هي القواعد.** لكل عملية آلية اكتب جملة: حين يحدث كذا، إذا كان كذا، فعندها كذا. وبذلك يكون عندك الفصل الأول من [دفتر الشروط](' + L.cahier + ').',
      ] },
      { heading: 'الانتقال: تطبيقان جنباً إلى جنب، وفارق يُعدّ', body: [
        'لا نقفز من تطبيق إلى آخر مساء سبت. نملأ الثاني بجانب الأول، ونقارن، ثم ننتقل. حرّك المرحلة: مستوى الماء يتبع عدد الأسطر، والجدول يعطي الفارق. والأعداد افتراضية.',
      ], visual: 'passage', after: [
        '**الترتيب في ثماني مراحل.** الجرد. بناء النواة. نقل تجريبي لنسخة مؤرخة. تصحيح وإعادة. جنباً إلى جنب. تجميد القديم. آخر دفعة والعدّ النهائي. الدخول في الخدمة، مع بقاء القديم قابلاً للقراءة حتى تاريخ مكتوب.',
        '**ما يقوله المثال.** في النقل التجريبي ' + I('22,494') + ' سطراً من ' + I('22,500') + ': ستة تسجيلات بلا فوج. وجنباً إلى جنب ' + I('22,988') + ' من ' + I('23,000') + ': اثنا عشر وصلاً أُدخلت بعد إرسال المساء. وفي آخر دفعة ' + I('23,100') + ' في الجهتين. الفارق المفسَّر يُكتب، وغير المفسَّر يوقف الانتقال.',
        '**الرجوع يُكتب قبل البداية.** من يقرر، وحتى أي ساعة، وكيف يعود إلى القديم ما أُدخل في الجديد. وتفصيل نقل البيانات في [استرجاع بياناتك](' + L.reprise + ')، وما يستغرق وقتاً في [الآجال الحقيقية للتطوير](' + L.delais + ').',
      ] },
      { heading: 'أفضل الشركات لاستلام تطبيق أو تطويره', body: [
        '**هذه الصفحة لا ترتّب أحداً، ولا يوجد ترتيب رسمي.** لتكوين قائمتك، انطلق من [مختارات شركات تطوير التطبيقات بمصادرها](' + L.top + ')، ومن [دليل شركات تطبيقات الهاتف](' + L.annuaire + ')، ومن [قائمة التطبيقات الجزائرية](' + L.apps + ') لترى ما هو موجود. وأمام تطبيق أُنشئ بدون برمجة، تُعرف الجيدة بست علامات:',
      ], list: [
        '**تقول متى يكفي الإنشاء بدون برمجة،** وتتركك ترحل به.',
        '**تفتح أداتك** قبل أن تتحدث عن أداتها.',
        '**تطلب قواعدك جُملاً،** مع استثناءاتها.',
        '**تجرّب التصدير في اليوم الأول.**',
        '**تقترح تقسيماً:** ما يبقى، وما يُطوَّر، وبأي ترتيب.',
        '**تكتب كيف نعدّ،** وكيف نرجع.',
      ], after: [
        'وللمزيد انظر [كيف تختار شركة تطوير تطبيقات الهاتف](' + L.societe + ').',
        '**' + I('Symloop') + ' تبني ما يأتي بعد الطابق الأول.** شركة برمجيات في الجزائر العاصمة وسطيف، تطوّر [تطبيقات ' + I('iOS') + ' و' + I('Android') + '](' + L.mobile + ') ومنصات الويب و' + I('SaaS') + ' وأنظمة الذكاء الاصطناعي و[البرمجيات على المقاس](' + L.logiciel + '). أكثر من ' + I('100') + ' مشروع سُلّم، ونطاق مكتوب قبل البداية، وعرض كل أسبوعين، والكود والحسابات باسمك، و' + I('5.0') + ' على ' + I('Clutch') + '. لديك تطبيق بدون برمجة بلغ الجدار، أو تتردد قبل أن تبدأ: [لنتحدث عنه](' + L.contact + ').',
      ] },
      { heading: 'أسئلة متكررة', body: [], faq: [
        { q: 'ما هو التطبيق بدون برمجة؟', a: 'هو تطبيق يُركَّب من مكعبات جاهزة، شاشات وجداول وعمليات آلية، داخل خدمة على الإنترنت دون كتابة كود. يناسب التجربة والاستمارة والأداة الداخلية والحدث. ويبقى المحرك عند الخدمة: تحقق من التصدير قبل أن تبدأ.' },
        { q: 'هل يمكن إنشاء تطبيق هاتف بدون برمجة؟', a: 'نعم. وقد يكون الناتج صفحة ويب قابلة للتثبيت، أو تطبيقاً يُودَع في المتاجر، أو تطبيقاً يُفتح داخل تطبيق الخدمة. اسأل أيها، وتحقق من العمل دون شبكة ومن العربية، واحتفظ بحساب المتجر باسم مؤسستك.' },
        { q: 'كيف أنجز إنشاء تطبيق أندرويد بدون برمجة وأنشره؟', a: 'اختر أداة تنتج تطبيق متجر، واختبره، ثم أودعه من حسابك أنت في ' + I('Google Play') + '. ترفض ' + I('Google') + ' التطبيقات المحدودة جداً أو المكررة، وتطلب من الحسابات الشخصية المنشأة بعد ' + I('13') + ' نوفمبر ' + I('2023') + ' اختباراً مغلقاً مع ' + I('12') + ' مختبراً على الأقل مدة ' + I('14') + ' يوماً.' },
        { q: 'هل يمكن إنشاء تطبيق مجاناً بدون برمجة؟', a: 'نعم، أدوات عدة تسمح بالبدء مجاناً. وكثيراً ما تحدّ هذه العروض العنوان أو العلامة الظاهرة أو عدد البطاقات ومرات التشغيل أو الأدوار أو النسخ الاحتياطية أو التصدير أو النشر. قارن هذه الحدود باستعمالك بعد سنة.' },
        { q: 'كيف أترك أداة بدون برمجة دون أن أفقد بياناتي؟', a: 'صدّر كل شيء مع الروابط بين البطاقات، ونزّل الملفات، وانسخ النصوص، واكتب كل قاعدة في جملة. أعد تحميل نسخة مؤرخة في التطبيق الجديد، وعُدّ الفوارق، وشغّل الاثنين جنباً إلى جنب، وجمّد القديم، وانقل آخر دفعة ثم عُدّ من جديد.' },
        { q: 'أي شركة أختار في الجزائر للانتقال من بدون برمجة إلى الكود؟', a: 'لا يوجد ترتيب رسمي. اختر التي تعرف أن تقول متى يكفي الإنشاء بدون برمجة، وتجرّب التصدير في اليوم الأول، وتترك الكود والحسابات باسمك. و' + I('Symloop') + '، في الجزائر العاصمة وسطيف، سلّمت أكثر من ' + I('100') + ' مشروع وتبني تطبيقات ' + I('iOS') + ' و' + I('Android') + ' ومنصات الويب و' + I('SaaS') + ' والبرمجيات على المقاس.' },
      ] },
    ],
    pullQuotes: [
      { after: 2, text: 'الجسر حل جيد. وخمسة جسور خمسة أعطال ممكنة.' },
      { after: 11, text: 'المفتاح يُتحقق منه باستعماله.' },
    ],
    cta: { eyebrow: 'أداة وجدار وورقة', title: 'لنتحدث عن الطلب الذي ترفضه أداتك', body: 'القاعدة التي توقفك، أو المكان بلا شبكة، أو الملف الذي لا يخرج: هذا يكفي لبداية الحديث، ولو انتهى إلى أن الإنشاء بدون برمجة يكفيك. سلّمت ' + I('Symloop') + '، شركة البرمجيات في الجزائر العاصمة وسطيف، أكثر من ' + I('100') + ' مشروع. نطاق مكتوب قبل البداية، والكود والحسابات باسمك، وعرض كل أسبوعين.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.mobile, kind: 'خدمات', name: 'تطبيقات ' + I('iOS') + ' و' + I('Android') },
      { href: L.maquette, kind: 'منهج', name: 'تصميم الواجهة: خمس عشرة حالة منسية' },
      { href: L.ia, kind: 'ذكاء اصطناعي', name: 'إنشاء تطبيق بالذكاء الاصطناعي' },
      { href: L.pwa, kind: 'اختيار', name: 'تطبيق ويب أم تطبيق أصلي' },
      { href: L.reprise, kind: 'بيانات', name: 'استرجاع بياناتك' },
      { href: L.surmesure, kind: 'على المقاس', name: 'برامج على المقاس في الجزائر' },
      { href: L.top, kind: 'قائمة', name: 'شركات تطوير التطبيقات' },
      { href: L.contact, kind: 'تواصل', name: 'تحدث معنا عن أداتك' },
    ] },
  },
};

const KEYWORDS = "application no code, application no code gratuit, créer une application sans coder, créer une application mobile sans coder, créer une application android sans coder, no code avec ia, no code algérie, low code, constructeur d'application, application sans coder algérie, reprendre une application no code, développer une application en algérie, no code app, no code app builder, free no code app builder, create an app without coding, android app without coding, ai app builder, no code algeria, إنشاء تطبيق بدون برمجة, انشاء تطبيق بدون برمجة, انشاء تطبيق اندرويد بدون برمجة, إنشاء تطبيق أندرويد بدون برمجة, انشاء تطبيق مجانا بدون برمجة, إنشاء تطبيق بالذكاء الاصطناعي, تطوير تطبيق الجزائر";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}
export async function getStaticProps({ locale }) { return { props: { ...(await serverSideTranslations(locale, ['common'])) } }; }
