import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/transformer-un-fichier-excel-en-application-algerie-2027-couleurs-formules-macros-web-android.mjs';

const SLUG = 'transformer-un-fichier-excel-en-application-algerie-2027-couleurs-formules-macros-web-android';
const FIGURES = ['lecture', 'tri', 'chaises', 'besoins', 'roles'];
const DATE = '2026-12-24';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  tech: '/tech-algerie/',
  surMesure: '/developpement-logiciel-sur-mesure-algerie/',
  info: '/entreprises-informatiques-algerie/',
  saas: '/developpement-saas-algerie/',
  freelance: '/freelance-algerie/',
  stock: '/logiciels-gestion-de-stock-algerie/',
  erp: '/logiciels-erp-algerie/',
  gestion: '/blog/comment-creer-un-logiciel-de-gestion-en-algerie-2027-excel-ne-suffit-plus-access-sans-code-logiciel-du-marche-ou-developpe-par-ou-commencer/',
  importer: '/blog/importer-un-fichier-excel-chaque-semaine-sans-casser-application-algerie-2027-correspondance-validation-essai-a-blanc-retour-arriere/',
  reprise: '/blog/reprendre-ses-donnees-excel-ancien-logiciel-nouvelle-application-algerie-2027-migration-nettoyage-doublons-repetition-bascule-sans-perte/',
  vieux: '/blog/migrer-vieux-logiciel-de-gestion-algerie-2027-windev-access-excel-vers-plateforme-web-mobile-sans-arreter/',
  nocode: '/blog/application-no-code-algerie-2027-creer-sans-coder-ce-qui-tient-ou-est-le-mur-sortir-vers-le-code/',
  web: '/blog/creer-une-application-web-algerie-2027-site-ou-application-comptes-roles-donnees-mise-en-ligne/',
  site: '/blog/transformer-un-site-web-en-application-mobile-algerie-2027-webview-pwa-android-iphone/',
  offline: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  roles: '/blog/roles-droits-journal-d-audit-application-algerie-2027-qui-voit-quoi-qui-modifie-quoi-qui-a-change-ce-prix-acces-par-agence-approbations/',
  ia: '/blog/creer-une-application-avec-ia-algerie-2027-mobile-claude-prototype-a-application-en-service/',
  api: '/blog/integrer-logiciel-existant-api-algerie-2027-comptabilite-erp-caisse-webhooks-exports-sans-api/',
  dash: '/blog/tableau-de-bord-temps-reel-gerant-algerie-2027-evenements-agregats-fraicheur-une-definition-par-chiffre-alertes-whatsapp/',
  // official pages, read on 24 December 2026
  mSort: 'https://support.microsoft.com/en-us/excel/sort-data-in-a-range-or-table-in-excel',
  mProt: 'https://support.microsoft.com/en-us/excel/protect-a-worksheet',
  mPhone: 'https://support.microsoft.com/en-us/excel/why-can-t-i-open-my-excel-file',
  mBlock: 'https://learn.microsoft.com/en-us/microsoft-365-apps/security/internet-macros-blocked',
  mCo: 'https://support.microsoft.com/en-us/excel/get-started/collaborate-on-excel-workbooks-at-the-same-time-with-co-authoring',
  aXl: 'https://support.google.com/appsheet/answer/10106311?hl=en',
  aLast: 'https://support.google.com/appsheet/answer/10104702?hl=en',
  pDel: 'https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/delegation-overview',
};

const CONTENT = {
  fr: {
    kind: 'Du classeur à l’application · Feuilles, couleurs, formules, macros · Web, Android, Windows · Algérie · 2027',
    title: 'Transformer un fichier Excel en application en Algérie (2027) : ce que deviennent les feuilles, les couleurs, les formules et les macros',
    dek: 'Transformer un fichier Excel en application, ce n’est pas jeter le fichier, ni recopier sa grille sur un téléphone. Votre classeur dit déjà comment l’entreprise travaille. Il le dit dans une langue qu’une seule personne sait lire : une ligne jaune, une colonne cachée, un « +2 », un bouton que personne ne touche. Cette page donne le dictionnaire.',
    publishedAt: 'Décembre 2026', readTime: '22 min de lecture', author: 'Symloop', about: ['Transformer un fichier Excel en application', 'Application web à partir d’Excel', 'Application Android à partir d’Excel', 'Macros VBA', 'Formules et règles de gestion', 'Google Sheets et AppSheet', 'Power Apps', 'Double réservation', 'Logiciel sur mesure en Algérie'],
    intro: [
      `**Transformer un fichier Excel en application, c’est traduire des décisions, pas recopier des cases.** Chaque couleur, chaque formule, chaque colonne cachée est une décision prise un jour par quelqu’un qui connaissait le métier. Le travail consiste à les lire toutes, puis à donner à chacune sa place.`,
      `Vous dirigez peut-être une entreprise qui tourne sur un seul classeur. Il marche. Une personne le connaît par cœur, et les autres ont peur d’y toucher. Vous cherchez comment en faire une application web, une application Android, un programme pour Windows, ou simplement un outil que toute l’équipe peut ouvrir sans trembler. Cette page est écrite pour vous.`,
      `**Ce que cette page ne fait pas.** Elle ne donne ni prix, ni délai, ni conseil juridique. L’entreprise de location, son classeur et tous ses nombres sont un exemple construit. Ce qui est dit d’Excel, de Google Sheets, d’AppSheet et de Power Apps vient des pages officielles de Microsoft et de Google, lues en décembre 2026. Elles changent : relisez-les avant de décider.`,
    ],
    sections: [
      { heading: 'Un jeudi, avant la saison des mariages', body: [
        `Voici une scène construite pour l’exemple. Une entreprise loue du matériel de fête : chaises, tables, tentes, lumières. Tout tient dans un classeur. Des feuilles Matériel, Réservations, Clients, Livraisons, Calculs, et une « Feuil3 » que personne n’ouvre. Une ligne jaune veut dire « acompte reçu ». Une ligne orange, « à rappeler ». Un nom écrit en rouge, « ne plus lui louer ». Un gros bouton gris porte ces mots : NE PAS TOUCHER.`,
        `La personne qui a construit ce fichier est en congé. C’est jeudi, le téléphone sonne. Un collègue veut voir les samedis dans l’ordre. Il sélectionne la colonne des dates et la trie. Excel lui pose une question, il clique pour continuer. Les dates bougent. Les clients, non.`,
        `Le samedi 17 juillet était celui du client A, avec 200 chaises. Dans la feuille triée, il est maintenant en face du client C, qui n’en veut que 80. Une cliente appelle pour ce même samedi : 200 chaises. Le fichier répond qu’il en reste 320 − 80 = 240. On dit oui.`,
        `**Personne n’a mal travaillé.** Le fichier n’est pas mauvais non plus. Il était écrit dans une langue dont le seul lecteur était parti en congé.`,
      ] },
      { heading: 'Votre fichier est déjà le cahier des charges', body: [
        `On dit souvent aux dirigeants : « Excel, ce n’est pas un vrai logiciel. » C’est une phrase injuste. Un classeur qui fait tourner une entreprise a été corrigé des centaines de fois par la réalité. Aucun document écrit en réunion ne vaut cela.`,
        `Regardez-le comme un archéologue regarde un mur. Rien n’y est posé par hasard.`,
      ], list: [
        `**La colonne ajoutée tout à droite** raconte un oubli qui a coûté une journée.`,
        `**La case fusionnée** raconte une cliente qui a commandé trois choses d’un coup.`,
        `**Le « +2 » dans une formule** raconte un soir où deux tables ont cassé.`,
        `**Le nom du fichier, « v7_final(2) »,** raconte six versions que l’on n’a pas osé effacer.`,
      ], after: [
        `Voilà pourquoi une application réussie ne commence pas par une page blanche. **Elle commence par une lecture.** Et la personne qui a construit le fichier n’est pas un obstacle au projet. Elle en est l’auteur.`,
      ] },
      { heading: 'Quand le fichier doit rester un fichier', body: [
        `Tout tableau n’a pas vocation à devenir un logiciel. Gardez Excel, sans regret, dans ces cas.`,
      ], list: [
        `**Une seule personne s’en sert,** et personne n’attend le résultat pour travailler.`,
        `**Il vit un mois.** Une liste d’invités, un inventaire de déménagement, un comparatif avant un achat.`,
        `**C’est une simulation.** « Et si nous achetions deux tentes de plus ? » Excel est excellent pour cela : on change une case, tout bouge.`,
        `**Les règles changent chaque semaine.** Une application fige ce qui est stable. Si votre façon de travailler n’est pas encore décidée, laissez-la se décider dans le fichier.`,
        `**Une analyse ponctuelle.** Croiser, trier, tracer une courbe pour une réunion.`,
      ], after: [
        `Si vous hésitez encore entre garder Excel, passer à Access, prendre un logiciel du marché ou faire développer, la question est traitée à part dans [Excel ne suffit plus, par où commencer](${L.gestion}). Ici, nous supposons que vous voulez comprendre ce que votre fichier peut devenir.`,
      ] },
      { heading: 'Six signes qu’il est devenu une application sans le dire', body: [
        `Un fichier change de nature le jour où d’autres personnes en dépendent. Voici comment on le voit.`,
      ], preOrdered: [
        `**Quelqu’un l’attend.** « Tu peux fermer le fichier ? J’en ai besoin. »`,
        `**On l’appelle au téléphone.** Un livreur, dans la rue, demande à quelqu’un d’ouvrir le classeur et de lui lire une ligne.`,
        `**On le photographie.** L’écran du bureau circule en image dans une conversation.`,
        `**Il a des copies.** Et personne ne sait laquelle est la bonne.`,
        `**Une personne ne peut plus partir en congé** sans laisser une page d’explications.`,
        `**On a peur de lui.** Une feuille, un bouton ou une colonne que l’on contourne.`,
      ], after: [
        `Deux signes sur six : discutez-en. Quatre : vous avez déjà une application. Il lui manque des portes, une mémoire et plusieurs lecteurs. (Ce seuil est un repère construit, pas une mesure.)`,
      ] },
      { heading: 'Une heure avec la personne qui l’a construit', body: [
        `C’est l’heure la plus utile du projet. Asseyez-vous à côté d’elle, le fichier ouvert. Ne demandez pas « comment ça marche ? ». Demandez « pourquoi ? », feuille par feuille, et notez les réponses telles quelles.`,
      ], preOrdered: [
        `**« Montrez-moi votre matin. »** Quelle feuille ouvrez-vous en premier, qu’y cherchez-vous ?`,
        `**« Que veut dire chaque couleur ? »** Y compris celles que l’on n’utilise plus.`,
        `**« Que ne faut-il surtout pas faire ? »** La réponse est une liste de règles. Personne ne les a jamais écrites.`,
        `**« D’où vient ce nombre ? »** Pour chaque chiffre tapé à l’intérieur d’une formule.`,
        `**« Qui ne doit pas voir cette colonne ? »** Et pourquoi.`,
        `**« Que fait ce bouton, et que se passe-t-il si on clique deux fois ? »**`,
        `**« Quelle feuille pourrait-on supprimer ? »** Puis attendez. Sur Feuil3, le silence est une information.`,
        `**« Racontez-moi la dernière erreur. »** Elle dit ce que l’application doit empêcher en premier.`,
      ], after: [
        `**Enregistrez les exceptions, pas seulement la règle.** « Toujours un acompte, sauf pour les salles avec qui l’on travaille depuis longtemps. » Ce « sauf » vaut plus que la règle : c’est lui que l’on oublie, et c’est lui qui fâche le premier jour.`,
      ] },
      { heading: 'Cinq choses à toucher du doigt', body: [
        `Le classeur de l’exemple tient sur un écran. Cinq détails y paraissent étranges à un visiteur. Chacun a un sens précis, et chacun a un équivalent exact dans une application.`,
        `**Choisissez un détail, et lisez-le.**`,
      ], visual: 'lecture', after: [
        `Dans l’exemple construit, Feuil3 contient la règle la plus précieuse de l’entreprise : une tente se monte la veille et se démonte le lendemain. Elle est donc prise pendant 3 jours, pas un seul. Celui qui supprime cette feuille « pour faire propre » promet la même tente deux fois.`,
        `**Retenez la méthode :** on ne supprime rien avant d’avoir trouvé la décision derrière. Souvent, la feuille oubliée est une vieille idée abandonnée. Parfois, c’est la règle qui tient tout le reste.`,
      ] },
      { heading: 'Le dictionnaire : ce que chaque chose devient', body: [
        `Voici la traduction, mot par mot. Vous pouvez l’imprimer et la remplir pour votre propre fichier.`,
      ], list: [
        `**Une feuille** devient une liste, et un écran pour la lire. Clients, matériel, réservations.`,
        `**Une ligne** devient une fiche, avec son histoire : créée par qui, changée quand.`,
        `**Une colonne** devient un champ avec un type. Une date est une date, une quantité est un nombre entier. « 17 juil. ou 18 ? » n’entre plus dans la case.`,
        `**Une couleur** devient un statut, avec un nom, une date et un auteur.`,
        `**Une formule** devient une règle, gardée sur le serveur, la même pour tous.`,
        `**Un nombre mystérieux** devient un réglage qui porte un nom.`,
        `**Une colonne cachée** devient un droit d’accès.`,
        `**Une liste déroulante** devient une liste de référence, que l’on corrige à un seul endroit.`,
        `**Un commentaire** devient une note, signée et datée.`,
        `**Une cellule fusionnée** annonce presque toujours une table qui manque. Trois lignes de matériel sous un seul client : c’est une réservation et ses articles.`,
        `**Un tableau croisé** devient un tableau de bord. La suite est dans [un tableau de bord où chaque chiffre a une seule définition](${L.dash}).`,
        `**Une macro** devient un bouton, avec une confirmation et une trace.`,
        `**Une mise en forme conditionnelle** devient une alerte. La case qui rougit attend qu’on la regarde. L’alerte va chercher la bonne personne.`,
        `**Feuil3** devient une règle, ou rien du tout. À vous de le découvrir.`,
        `**Le nom « v7_final(2) »** devient un historique des versions. Il n’y a plus qu’un seul exemplaire, et l’on peut revoir hier.`,
        `**La zone d’impression** devient un PDF : le bon de livraison, toujours le même, avec le bon logo.`,
      ], after: [
        `**Ce dictionnaire est le vrai début du projet.** Une fois rempli, il se lit dans les deux sens : le développeur sait quoi construire, et vous pouvez vérifier que rien n’a été perdu.`,
      ] },
      { heading: 'Les couleurs : une information que le fichier ne sait pas lire', body: [
        `Le jaune veut dire « acompte reçu ». Pour vous. Pour Excel, c’est une couleur. Elle ne dit pas qui a reçu l’acompte, ni quel jour, ni si quelqu’un a peint la mauvaise ligne. Dans un classeur partagé en ligne, Excel sait montrer des modifications récentes et leur auteur. Mais le sens du jaune n’est écrit nulle part.`,
        `Et il y a le tri. Une ligne n’est une ligne que si ses cases restent ensemble. Microsoft prévient que trier une partie d’un tableau [sépare les données triées de leur origine](${L.mSort}), et Excel propose alors d’étendre la sélection. Un clic trop rapide suffit.`,
        `**Triez les samedis de trois façons, et comptez les lignes fausses.**`,
      ], visual: 'tri', after: [
        `Dans l’exemple construit, six réservations. On trie tout le tableau : 0 ligne fausse. On trie la seule colonne des dates : 4 lignes sur 6 sont fausses. Les deux autres tombent juste par hasard, et c’est le pire. On ouvre le fichier, on vérifie la dernière ligne, elle est bonne, on fait confiance.`,
        `**Dans une application, la question ne se pose plus.** Une réservation est une seule pièce. Trier change l’ordre de votre écran, pas les données, et pas l’écran du voisin. Le jaune est devenu un mot : « Acompte reçu, le 2 juin, par Samia ». On peut le chercher, le compter, et demander la liste de ceux qui ne l’ont pas versé.`,
      ] },
      { heading: 'Les formules : la règle à un seul endroit', body: [
        `Dans un classeur, une formule est recopiée à chaque ligne. Un jour, quelqu’un tape un nombre par-dessus, pour dépanner. La case a l’air normale. Elle ne calcule plus.`,
        `Dans une application, la règle est écrite une fois, sur le serveur. Le bureau, le téléphone du livreur et l’export vers Excel posent tous la même question et reçoivent la même réponse.`,
      ], preOrdered: [
        `**Écrivez la formule en français.** « Chaises libres un samedi = chaises possédées, moins chaises promises ce samedi-là. » Si la phrase est difficile à écrire, la règle n’est pas encore claire.`,
        `**Cherchez les formules différentes dans une même colonne.** Une ligne qui ne calcule pas comme les autres est une erreur, ou une exception que l’on vous doit.`,
        `**Décidez de l’arrondi.** Un camion et demi n’existe pas.`,
        `**Prenez dix anciens cas,** des simples et des tordus, avec le résultat que le fichier donnait.`,
        `**Donnez-les à l’application.** Elle doit donner la même réponse, à l’unité près. Neuf sur dix n’est pas une bonne note : la dixième est une règle oubliée, ou une vieille erreur du fichier. Dans les deux cas, il faut savoir laquelle.`,
      ], after: [
        `**Ces dix cas sont votre meilleure preuve.** Ils se rejouent à chaque changement. On ne discute plus de l’application avec des impressions, mais avec dix lignes que tout le monde connaît.`,
      ] },
      { heading: 'Le « +2 » et les autres nombres magiques', body: [
        `Dans la colonne « Occupées », la formule prend les tables réservées, puis écrit « +2 ». Pour 30 tables réservées, le fichier en compte 30 + 2 = 32. L’entreprise en possède 80, il en reste donc 80 − 32 = 48. Personne ne sait pourquoi, sauf l’auteur : deux tables restent toujours au dépôt, au cas où l’une casserait pendant une fête.`,
        `C’est une très bonne décision. Elle est simplement écrite là où personne ne peut la lire.`,
      ], list: [
        `**Donnez-lui un nom :** « Tables de secours : 2 ».`,
        `**Donnez-lui une place :** une page de réglages, avec la date et l’auteur du dernier changement.`,
        `**Donnez-lui un propriétaire :** le gérant peut la changer, le livreur non.`,
        `**Cherchez ses frères.** Un pourcentage tapé en dur, un « 45 » qui représente les minutes de trajet, une date de fin de saison cachée dans un SI.`,
      ], after: [
        `Le jour où vous passez à trois tables de secours, vous changez un nombre, une fois. Vous ne partez pas à la chasse dans quatre cents formules.`,
      ] },
      { heading: 'Cacher n’est pas protéger', body: [
        `La colonne grise du classeur est masquée « à cause des chauffeurs ». Elle contient les remises. Il suffit de sélectionner les deux colonnes voisines et de cliquer sur « Afficher » pour la voir. Et si le fichier part en pièce jointe, la colonne part avec lui.`,
        `« Mais la feuille est protégée ! » Microsoft l’écrit lui-même : la protection d’une feuille [n’est pas prévue comme une fonction de sécurité](${L.mProt}). Elle évite d’effacer une formule par mégarde, et elle le fait bien. Google dit la même chose de ses feuilles protégées.`,
      ], list: [
        `**Un mot de passe à l’ouverture du fichier est autre chose.** Il chiffre le fichier entier. Mais c’est tout ou rien : celui qui l’ouvre voit tout.`,
        `**Dans une application, la colonne n’est pas cachée au chauffeur. Elle ne lui est pas envoyée.** Le serveur sait qui demande, et ne donne que sa part.`,
        `**Le nom en rouge mérite le même soin.** « Ne plus lui louer » est un jugement sur une personne. Il devient une note, avec une raison, une date, un auteur, et très peu de lecteurs.`,
      ], after: [
        `Faites la liste des colonnes cachées de votre fichier. **Chacune est une phrase du type « untel ne doit pas voir ceci ».** C’est exactement ce dont on a besoin pour écrire les accès : voyez [rôles, droits et journal d’audit](${L.roles}).`,
      ] },
      { heading: 'Le bouton « NE PAS TOUCHER » : macros, VBA et fichier .exe', body: [
        `Une macro est une suite de gestes qu’Excel refait à votre place. Dans l’exemple, le bouton gris archive les livraisons de la semaine, puis vide la feuille. Cliqué deux fois, il archive une feuille vide. D’où son nom.`,
        `**Que devient-elle ?** Un bouton « Clôturer la semaine ». Il dit ce qu’il va faire, demande une confirmation, refuse de clôturer deux fois, et note qui l’a fait.`,
        `**Ce qu’il faut savoir avant de garder vos macros telles quelles :**`,
      ], list: [
        `**Elles ne marchent pas sur un téléphone.** Excel pour Android et iPhone ouvre un classeur à macros, mais [les fonctions VBA ne s’y exécutent pas](${L.mPhone}).`,
        `**Elles ne marchent pas dans le navigateur.** Excel pour le web garde vos macros dans le fichier, sans pouvoir les lancer.`,
        `**Elles sont bloquées quand le fichier vient d’internet.** Sous Windows, Office [bloque par défaut les macros de ces fichiers](${L.mBlock}), pour de bonnes raisons de sécurité. Le collègue qui télécharge votre classeur risque de voir un bouton mort.`,
        `**Google Sheets ne les lit pas non plus.** Il faut les réécrire dans un autre langage, Apps Script.`,
      ], after: [
        `**Et « convertir Excel en .exe » ?** Cette recherche cache un bon souhait : donner un programme propre, que personne ne peut casser. Mais emballer un classeur dans un .exe donne une boîte, pas une application. Le fichier est toujours dedans, avec sa grille, ses macros et un seul utilisateur à la fois. Demandez si Excel doit rester installé sur chaque poste, et comment vous enverrez la version suivante à tout le monde. Surtout, un .exe est fait pour Windows : il ne s’ouvre ni sur Android, ni sur iPhone.`,
        `Si vous voulez une icône sur le bureau, une application web s’installe très bien dans sa propre fenêtre. La façon de faire est dans [transformer un site web en application](${L.site}).`,
      ] },
      { heading: 'Deux cents chaises promises deux fois', body: [
        `Revenons au samedi. L’entreprise de l’exemple possède 320 chaises. Un premier client en a pris 200. Une deuxième personne appelle, et un autre collègue ouvre une copie du fichier, enregistrée mardi. Dans cette copie, la première réservation n’existe pas.`,
        `**Déplacez le curseur : combien de chaises demande la deuxième personne ?**`,
      ], visual: 'chaises', after: [
        `Dans l’exemple construit, pour 200 chaises demandées, chaque copie dit oui. On a promis 200 + 200 = 400 chaises. Il en manque 400 − 320 = 80, et on l’apprend le samedi. L’application, elle, garde le compte à un seul endroit : 320 − 200 = 120. Elle répond qu’il en reste 120, tout de suite, pendant que la cliente est encore au téléphone.`,
        `**Un classeur partagé en ligne suffit-il ?** Il règle déjà le problème des copies, et c’est un grand progrès. Il en reste un, plus discret. Deux personnes lisent « 120 » au même moment, et chacune écrit sa ligne. Rien ne les arrête, car chacune a rempli une case différente.`,
        `**L’application ajoute un guichet.** Pour prendre des chaises, il faut passer par lui. Il traite une demande à la fois, revérifie le compte à cet instant, puis accepte ou refuse. Les dernières chaises ne peuvent partir qu’une fois. C’est la différence principale entre un tableau et une application, et elle ne se voit sur aucune capture d’écran.`,
      ] },
      { heading: 'Quatre façons de faire, de la plus légère à la plus complète', body: [
        `Il n’y a pas une bonne réponse pour tous. Il y a ce dont vous avez besoin, et la première façon qui le couvre entièrement. **La règle de cette page, construite pour l’exemple : pour chaque besoin coché, regardez quelles façons posent un carreau plein. La première colonne sans trou est la réponse.** Un carreau à moitié posé veut dire « à vérifier » : il ne compte pas.`,
        `**Cochez vos besoins, et regardez les colonnes.**`,
      ], visual: 'besoins', after: [
        `Avec plusieurs personnes à la fois, un écran simple sur téléphone et les dernières chaises gardées, la première colonne sans trou est la 3 : un produit déjà prêt. Ajoutez le travail sans réseau, et la réponse devient la 4, parce que ce point reste à vérifier produit par produit. **La limite de cette règle :** elle suppose qu’un produit prêt existe pour votre métier. S’il n’existe pas, sautez la colonne 3.`,
      ], ordered: [
        `**Le classeur partagé, fait proprement.** Un seul fichier, sur OneDrive, SharePoint ou Google Sheets, un onglet par sujet, des listes déroulantes, plus aucune copie. **On garde** tout ce que l’on connaît. **On perd** les macros dans le navigateur et sur téléphone. **Convient** à une petite équipe qui se fait confiance. Pour qu’Excel accepte [plusieurs personnes en même temps](${L.mCo}), le fichier doit être en ligne, dans un format récent, et chacun doit avoir une version compatible.`,
        `**Un outil sans code, branché sur la feuille.** AppSheet ou Power Apps lisent votre tableau et proposent des écrans. **On garde** la feuille comme réserve de données. **On perd** la liberté sur les règles compliquées. **Convient** quand les données sont bien rangées et que l’équipe a surtout besoin d’écrans.`,
        `**Un produit prêt.** Location, stock, gestion commerciale. **On garde** ses données, une fois reprises. **On perd** ses habitudes : c’est vous qui vous adaptez. **Convient** quand votre métier ressemble à celui de beaucoup d’autres. Voyez les [logiciels de gestion de stock](${L.stock}) et les [logiciels ERP](${L.erp}) présents en Algérie.`,
        `**Une application construite pour vous.** **On garde** ses règles, même les plus particulières, et le dictionnaire de cette page devient le plan. **On perd** la possibilité de tout changer soi-même un dimanche soir : une nouvelle règle se demande, se teste, puis se met en service. **Convient** quand vos règles sont votre différence.`,
      ] },
      { heading: 'Brancher AppSheet ou Power Apps sur la feuille : les limites, écrites par leurs éditeurs', body: [
        `C’est souvent un très bon premier pas. Avec une feuille propre, on obtient vite des écrans utilisables. Lisez seulement ces points avant, pas après.`,
      ], list: [
        `**AppSheet et le format.** Il lit les fichiers Excel .xlsx, [mais pas les .xls ni les .xlsm](${L.aXl}). Un classeur à macros doit donc être enregistré autrement, sans elles. Et si quelqu’un garde ouvert le fichier Excel en ligne, l’application ne peut pas y écrire.`,
        `**AppSheet et les formules.** Une colonne calculée par la feuille est en lecture seule dans l’application. Le résultat arrive après la synchronisation.`,
        `**AppSheet et deux personnes.** Si deux téléphones changent la même ligne presque au même moment, [c’est le dernier qui l’emporte](${L.aLast}). Pour une adresse, ce n’est pas grave. Pour les dernières chaises, il faut une autre protection.`,
        `**Power Apps et la taille.** Quand un calcul ne peut pas être confié à la source de données, l’application travaille [sur les 500 premières lignes](${L.pDel}), une limite que l’on peut monter à 10 000. Au-delà, la réponse peut être incomplète sans avoir l’air fausse.`,
        `**Power Apps et Excel.** Le fichier doit être dans un espace en ligne, comme OneDrive, avec les données mises en forme de tableau. Microsoft déconseille d’écrire dans un même classeur depuis plusieurs endroits à la fois. Il propose aussi de déposer le contenu dans sa propre base, Dataverse : dans ce cas, votre Excel n’est plus la source.`,
      ], after: [
        `**Le signe qu’il faut s’arrêter là, ou aller plus loin :** le jour où vous ajoutez une colonne cachée dans la feuille pour aider l’application, vous avez recommencé un Feuil3. Ce qui tient, où est le mur et comment en sortir : tout est dans [créer une application no-code](${L.nocode}).`,
      ] },
      { heading: 'Les convertisseurs gratuits : avant d’y déposer vos clients', body: [
        `Glisser un fichier dans une page et recevoir « une application » : pour voir à quoi ressemblerait votre tableau sur un téléphone, c’est amusant et utile. Mais votre classeur contient des noms, des numéros de téléphone et des adresses. Avant de le déposer, obtenez une réponse à ces six questions.`,
      ], preOrdered: [
        `**Où va le fichier ?** Dans quel pays, chez quelle société, pour combien de temps ?`,
        `**Qui peut le lire ?** Une adresse web difficile à deviner n’est pas une serrure.`,
        `**Comment l’efface-t-on ?** Le fichier, et l’application qui en est sortie.`,
        `**Les colonnes cachées partent-elles aussi ?** Presque toujours, oui. Supprimez-les de la copie d’essai, ne les masquez pas.`,
        `**Que deviennent les formules ?** Elles restent vivantes, ou l’on ne garde que le dernier résultat ? Changez une quantité et regardez.`,
        `**Comment repart-on ?** Pouvez-vous récupérer les lignes saisies depuis, dans un fichier lisible ?`,
      ], after: [
        `**Faites l’essai avec des noms inventés.** Vingt lignes suffisent. Remplacez les clients par « Client 1 », les numéros par des zéros, gardez les cas bizarres. Vous apprendrez la même chose, et personne ne sera exposé.`,
      ] },
      { heading: 'Une application n’est pas la grille sur un petit écran', body: [
        `Le piège le plus courant : recopier le tableau tel quel. Quarante colonnes, une loupe, et un livreur qui fait glisser son doigt vers la droite sous la pluie.`,
        `La grille était pratique parce qu’une seule personne faisait tous les métiers dans le même fichier. L’application, elle, sait qui l’ouvre. **Choisissez une personne, et regardez ce qui reste des 12 colonnes.**`,
      ], visual: 'roles', after: [
        `Dans l’exemple construit, la personne qui réserve voit 7 colonnes sur 12, et 12 − 7 = 5 lui sont épargnées. Le chauffeur en voit 6, donc 12 − 6 = 6 en moins. Le gérant en voit 4, donc 12 − 4 = 8 en moins. Aucune colonne n’est perdue : elles sont toutes dans l’application, mais plus toutes dans la même main.`,
        `**Ce qu’il ne faut pas recopier :** la grille, les colonnes « au cas où », les lignes vides qui servent de séparation, les totaux écrits au milieu des données, les trois colonnes qui disent la même chose, et les abréviations que seule une personne comprend.`,
      ] },
      { heading: 'Trois personnes, trois écrans', body: [
        `Un bon écran répond à une question. Écrivez la question d’abord.`,
      ], preOrdered: [
        `**Celle qui réserve : « Puis-je dire oui, là, au téléphone ? »** Un samedi, une quantité, une réponse. Le reste vient après le oui. Elle travaille au bureau, sur un ordinateur.`,
        `**Le chauffeur : « Où vais-je, et avec quoi ? »** L’adresse, le numéro à appeler, la liste à charger, puis un gros bouton : « Livré ». Au retour, combien de chaises sont revenues. S’il passe par des endroits sans réseau, l’écran doit le supporter : voyez [application hors ligne et synchronisation](${L.offline}).`,
        `**Le gérant : « Que se passe-t-il samedi, et qu’est-ce qui cloche ? »** Les quantités qui sortent, les remises accordées, ce qui n’est pas revenu. Trois minutes le matin, sans ouvrir une seule fiche.`,
      ], after: [
        `**Web ou Android ?** Commencez presque toujours par le web : il s’ouvre sur l’ordinateur du bureau et sur les téléphones, sans rien installer. L’application Android se justifie pour le chauffeur, s’il travaille sans réseau ou s’il prend beaucoup de photos. La différence est expliquée dans [créer une application web](${L.web}).`,
      ] },
      { heading: 'Excel reste, à sa vraie place', body: [
        `Beaucoup de projets échouent sur une peur simple : « On va me prendre mon Excel. » Dites-le le premier jour : non.`,
      ], list: [
        `**Un bouton « Exporter » sur chaque liste.** Avec les filtres du moment, dans un vrai fichier Excel, avec de vraies dates.`,
        `**Excel pour réfléchir.** Comparer deux saisons, simuler un achat de tentes, préparer une réunion. Il y est meilleur que la plupart des applications.`,
        `**L’application pour décider et se souvenir.** Une réservation, un statut, un retour : une seule vérité.`,
        `**Un sens unique.** On sort des données vers Excel. On ne travaille pas dans l’export pour le recopier ensuite, sinon « v7_final(2) » revient.`,
        `**L’exception : un fichier qui arrive de l’extérieur.** Le tarif d’un fournisseur, la liste d’une salle. L’application doit savoir le lire et le contrôler : voyez [importer un fichier Excel chaque semaine sans rien casser](${L.importer}).`,
      ], after: [
        `**Un test simple à écrire dans votre demande :** « Je peux récupérer toutes mes données, dans un format lisible, sans rien demander à personne. » Si la réponse est non, vous avez changé de dépendance, pas gagné en liberté.`,
      ] },
      { heading: 'L’IA peut-elle lire mon classeur et construire l’application ?', body: [
        `Oui pour une partie, et c’est une vraie aide. Non pour l’autre, et c’est la partie qui compte.`,
        `**Ce qu’elle fait bien.** Dresser la liste des feuilles et des colonnes. Expliquer une formule de trois lignes en une phrase. Repérer la case où un nombre a remplacé un calcul. Lire une vieille macro et dire ce qu’elle fait. Dessiner un premier écran que l’on peut critiquer.`,
        `**Ce qu’elle ne peut pas savoir.** Pourquoi « +2 ». Ce que veut dire le jaune chez vous. Pourquoi Feuil3 existe. À qui l’on ne loue plus, et depuis quelle histoire. Elle proposera une explication plausible, avec la même assurance que si elle savait. C’est plus dangereux qu’un silence.`,
      ], preOrdered: [
        `**Donnez-lui la structure, pas les clients.** Une copie avec des noms inventés suffit.`,
        `**Demandez-lui des questions, pas des réponses.** « Fais la liste de tout ce que tu ne comprends pas dans ce classeur. » C’est un excellent ordre du jour pour l’heure avec l’auteur.`,
        `**Vérifiez avec vos dix cas.** Ils ne se laissent pas impressionner par un bel écran.`,
      ], after: [
        `Entre un premier écran généré et un outil que dix personnes ouvrent chaque matin, il reste les accès, les sauvegardes, les mises à jour et quelqu’un qui répond. Ce chemin est décrit dans [créer une application avec l’IA](${L.ia}).`,
      ] },
      { heading: 'Une période en double, comparée chaque soir', body: [
        `Personne ne doit vous demander de fermer le fichier un vendredi et d’ouvrir l’application le samedi. Pendant une période, les deux vivent côte à côte.`,
      ], preOrdered: [
        `**On nettoie et on charge les données.** Doublons, dates écrites de trois façons, clients sans numéro. C’est un travail à part, décrit dans [reprendre ses données Excel](${L.reprise}).`,
        `**On décide qui fait foi.** Au début, le fichier. L’application suit.`,
        `**Chaque soir, on compare trois nombres :** réservations du jour, chaises promises samedi prochain, acomptes notés. Même nombre des deux côtés, ou on cherche pourquoi, le soir même.`,
        `**On écrit chaque écart.** Souvent, c’est le fichier qui se trompait. C’est une bonne nouvelle, et il faut la montrer à l’équipe.`,
        `**On inverse.** Quand les écarts ont disparu, l’application fait foi, et le fichier devient une archive en lecture seule.`,
      ], after: [
        `**Choisissez le moment.** Pas la semaine des grands mariages. Et gardez l’auteur du fichier près de l’équipe : c’est lui qui reconnaîtra, en une seconde, un nombre impossible. Si votre outil actuel est plutôt un vieux programme qu’un classeur, voyez [migrer un vieux logiciel de gestion](${L.vieux}).`,
      ] },
      { heading: 'La première version, avec une preuve à chaque pas', body: [
        `Ne traduisez pas tout le classeur d’un coup. Prenez la feuille qui fait le plus mal, et avancez. Une étape est finie quand quelqu’un de l’équipe peut la montrer, pas quand elle est « presque prête ».`,
      ], preOrdered: [
        `**Le dictionnaire est rempli.** Preuve : une personne qui n’a jamais ouvert le fichier sait dire ce que veut dire le jaune.`,
        `**Le matériel et les clients sont dans l’application.** Preuve : le nombre de fiches est celui du fichier nettoyé.`,
        `**On réserve un samedi.** Preuve : deux personnes demandent les dernières chaises en même temps, une seule les obtient.`,
        `**Les dix cas passent.** Preuve : dix résultats identiques, à l’unité près.`,
        `**Les accès sont posés.** Preuve : on se connecte comme chauffeur et l’on cherche la remise. Elle n’y est pas, même dans l’export.`,
        `**Le chauffeur livre avec son téléphone.** Preuve : une vraie tournée, sans un seul appel au bureau pour lire une ligne.`,
        `**Le bouton « Clôturer la semaine » remplace la macro.** Preuve : quelqu’un clique deux fois exprès, et rien ne casse.`,
        `**L’export fonctionne.** Preuve : l’auteur du fichier retrouve ses chiffres dans Excel, et sourit.`,
      ], after: [
        `**On peut s’arrêter après la troisième étape** et avoir déjà réglé le problème du samedi. Le reste vient quand il est utile.`,
      ] },
      { heading: 'Le dossier d’une page à préparer', body: [
        `« Combien pour transformer mon Excel en application ? » n’a pas de réponse sérieuse sans ceci. Avec ce dossier, trois sociétés peuvent vous répondre sur la même chose.`,
      ], preOrdered: [
        `**Le fichier lui-même,** avec des noms inventés, toutes les feuilles, y compris Feuil3.`,
        `**Le dictionnaire,** rempli pour vos couleurs, vos nombres magiques, vos colonnes cachées, vos macros.`,
        `**Dix cas,** avec le bon résultat.`,
        `**Qui l’ouvre :** combien de personnes, quel métier, sur quel appareil, avec ou sans réseau.`,
        `**Qui ne doit pas voir quoi,** en phrases simples.`,
        `**La dernière erreur grave,** racontée en cinq lignes.`,
        `**Les autres logiciels à relier :** comptabilité, caisse, site. La méthode est dans [relier un logiciel existant](${L.api}).`,
        `**Ce qui doit continuer à sortir dans Excel,** et pour qui.`,
        `**Ce que vous ne voulez pas changer.** Il y a toujours quelque chose, et il vaut mieux le dire.`,
      ] },
      { heading: 'Les meilleures entreprises pour transformer un fichier Excel en application en Algérie', body: [
        `Cette page ne classe personne. Elle vous donne des listes qui citent leurs sources, puis les mêmes questions pour tous.`,
      ], list: [
        `**Où chercher une équipe :** le [développement de logiciel sur mesure en Algérie](${L.surMesure}), les [entreprises informatiques](${L.info}), les [sociétés qui construisent des SaaS](${L.saas}), les [plateformes pour trouver un freelance](${L.freelance}) et [toutes nos listes de la tech algérienne](${L.tech}).`,
        `**Où chercher un produit prêt :** les [logiciels de gestion de stock et de caisse](${L.stock}) et les [logiciels ERP](${L.erp}). Regardez-les avant de faire construire. Si l’un d’eux connaît déjà votre métier, il vous évitera un projet.`,
        `**Freelance ou société ?** Un classeur simple et une petite équipe conviennent à un bon indépendant. Dès que plusieurs personnes en dépendent chaque jour, demandez qui répond quand cette personne est, elle aussi, en congé.`,
      ], after: [
        `Voici sept questions à poser à chaque société, la nôtre comprise.`,
      ], ordered: [
        `**« Avez-vous ouvert toutes les feuilles ? »** Demandez ce qu’il y a dans la dernière.`,
        `**« Que veut dire le jaune ? »** Si l’on ne vous l’a pas demandé, on ne l’a pas lu.`,
        `**« Comment prouvez-vous que les calculs sont les mêmes ? »** Vos dix cas, rejoués devant vous.`,
        `**« Que se passe-t-il si deux personnes prennent les dernières chaises en même temps ? »** Demandez à le voir, avec deux téléphones.`,
        `**« Le chauffeur peut-il voir la remise en cherchant bien ? »** La réponse doit parler du serveur, pas de l’écran.`,
        `**« Puis-je tout récupérer dans Excel, et à quel nom sont le code et les comptes ? »** Oui, et au vôtre, par écrit.`,
        `**« Dans quel cas me diriez-vous de garder mon fichier ? »** Une bonne société a une réponse précise.`,
      ] },
      { heading: 'Symloop : lire le classeur avant d’écrire le code', body: [
        `Symloop est une société de logiciel à Alger et à Sétif. Plus de 100 projets livrés. Elle construit des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA.`,
        `Voici ce que vous recevez avec nous.`,
      ], list: [
        `**Un périmètre écrit avant de commencer :** le dictionnaire de votre fichier, les écrans de chaque métier, ce qui reste dans Excel, ce qui est laissé de côté.`,
        `**Une démonstration toutes les deux semaines,** avec vos cas à vous.`,
        `**Le code et les comptes à votre nom.** Vos règles restent les vôtres.`,
        `**Une note de 5,0 sur Clutch,** que vous pouvez lire par vous-même.`,
        `**Une IA privée si vous en avez besoin,** sur vos serveurs ou en Europe. Par exemple, pour retrouver une réservation en posant la question comme on parle.`,
      ], after: [
        `Voyez notre travail sur le [développement de logiciels](${L.soft}), les [applications mobiles](${L.mobile}) et les [systèmes d’IA](${L.ai}). Ou [parlez-nous de votre classeur](${L.contact}) : combien de feuilles, combien de personnes, et la question que tout le monde pose à son auteur. S’il vaut mieux le garder tel quel, nous vous le dirons.`,
      ] },
      { heading: 'Questions fréquentes', faq: [
        { q: 'Comment transformer un fichier Excel en application ?', a: `Commencez par le lire avec la personne qui l’a construit : couleurs, formules, colonnes cachées, macros. Écrivez ce que chaque chose devient. Choisissez ensuite la façon la plus légère qui couvre vos besoins : classeur partagé, outil sans code, produit prêt ou application sur mesure. Vérifiez enfin avec dix anciens cas.` },
        { q: 'Peut-on transformer un fichier Excel en application gratuitement ?', a: `Pour un essai, oui. Un classeur partagé en ligne ou un outil sans code permet de voir des écrans sans rien faire développer. Vérifiez ce que la version gratuite autorise pour le nombre de personnes et de lignes. Et déposez une copie avec des noms inventés, pas votre vrai fichier.` },
        { q: 'Comment transformer un tableau Excel en application web ?', a: `Chaque feuille devient une liste avec son écran, chaque colonne un champ, chaque formule une règle sur le serveur. L’application s’ouvre dans un navigateur, avec un compte par personne. Le tableau d’origine sert de plan et de jeu d’essai. Il n’est pas affiché tel quel.` },
        { q: 'Comment transformer un fichier Excel en application Android ?', a: `Ne mettez pas la grille dans le téléphone. Choisissez un métier, par exemple le chauffeur, et construisez son écran avec cinq ou six informations. Un outil comme AppSheet peut convenir si la feuille est bien rangée. Les macros, elles, ne s’exécutent pas dans Excel sur Android.` },
        { q: 'Peut-on convertir un fichier Excel en .exe ?', a: `Des outils emballent un classeur dans un programme Windows. Vous obtenez une fenêtre plus propre, mais le fichier reste dedans, pour un utilisateur à la fois. Demandez si Excel doit rester installé. Un .exe ne s’ouvre ni sur Android ni sur iPhone. Pour partager le travail, une application web convient mieux.` },
        { q: 'Que deviennent mes macros VBA ?', a: `Chacune devient un bouton avec une confirmation, une vérification et une trace. Le code VBA n’est pas copié : on lit ce qu’il fait, puis on réécrit la règle. Gardez l’ancienne macro pour comparer les résultats pendant la période où les deux outils fonctionnent côte à côte.` },
        { q: 'Google Sheets avec AppSheet, ou Power Apps : que choisir ?', a: `Regardez d’abord où sont vos fichiers et vos comptes : AppSheet appartient à Google, Power Apps à Microsoft. Les deux conviennent à des données bien rangées et à des règles simples. Lisez leurs limites sur le nombre de lignes et sur les modifications simultanées avant de leur confier un stock.` },
        { q: 'Mon fichier Excel est-il trop gros ?', a: `Une feuille Excel accepte 1 048 576 lignes, selon Microsoft, et un classeur Google Sheets jusqu’à 20 millions de cellules, selon Google. Vous serez gêné bien avant par autre chose : la lenteur, les copies, et le nombre de personnes qui attendent. Ce n’est pas la taille qui décide, c’est le nombre de lecteurs.` },
        { q: 'Une colonne masquée ou une feuille protégée suffit-elle ?', a: `Pour éviter une fausse manœuvre, oui. Pour garder un secret, non. Microsoft écrit que la protection d’une feuille n’est pas une fonction de sécurité. Si une personne ne doit pas voir une information, ne lui donnez pas le fichier qui la contient. Dans une application, le serveur ne la lui envoie pas.` },
        { q: 'L’IA peut-elle transformer mon Excel en application ?', a: `Elle peut lister les feuilles, expliquer les formules et dessiner de premiers écrans. Elle ne peut pas deviner pourquoi une formule ajoute 2, ni ce que veut dire une ligne jaune chez vous. Utilisez-la pour préparer les questions, puis vérifiez chaque règle avec la personne qui connaît le fichier.` },
        { q: 'Pourra-t-on encore utiliser Excel après ?', a: `Oui. Demandez un bouton d’export sur chaque liste, avec de vraies dates et de vrais nombres. Excel reste excellent pour analyser et simuler. L’application garde la seule version qui compte pour les réservations, les statuts et les accès.` },
        { q: 'Quelle est la meilleure entreprise pour transformer un fichier Excel en application en Algérie ?', a: `Celle qui ouvre toutes les feuilles, demande ce que veulent dire vos couleurs, rejoue vos dix cas devant vous et met le code à votre nom. Comparez trois sociétés avec les sept questions de cette page. Symloop, à Alger et à Sétif, répond aux mêmes questions.` },
      ] },
    ],
    pullQuotes: [
      { after: 1, text: 'Derrière chaque couleur, il y a une décision que quelqu’un a prise un jour.' },
      { after: 12, text: 'Les dernières chaises ne peuvent partir qu’une fois.' },
    ],
    cta: { eyebrow: 'De votre classeur à votre application', title: 'Que veut dire le jaune dans votre fichier ?', body: 'Racontez-nous une couleur, une formule ou un bouton que personne n’ose toucher, nous partirons de là. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: '/blog/developpement-logiciel-metier-algerie-2027-regles-exceptions-application-metier-sur-mesure/', kind: 'Métier', name: 'Développer un logiciel métier : règles et exceptions' },
      { href: L.reprise, kind: 'Données', name: 'Reprendre ses données Excel : nettoyage, doublons, bascule' },
      { href: L.gestion, kind: 'Choisir', name: 'Créer un logiciel de gestion quand Excel ne suffit plus' },
      { href: L.importer, kind: 'Import', name: 'Importer un fichier Excel chaque semaine sans rien casser' },
      { href: L.nocode, kind: 'Sans code', name: 'Application no-code : ce qui tient, où est le mur' },
      { href: L.web, kind: 'Web', name: 'Créer une application web : comptes, rôles, données' },
      { href: L.roles, kind: 'Accès', name: 'Rôles, droits et journal d’audit : qui voit quoi' },
    ] },
  },
  en: {
    kind: 'From workbook to app · Sheets, colours, formulas, macros · Web, Android, Windows · Algeria · 2027',
    title: 'Turn an Excel file into an app in Algeria (2027): what becomes of the sheets, the colours, the formulas and the macros',
    dek: 'To turn an Excel file into an app is not to throw the file away, nor to copy its grid onto a phone. Your workbook already says how the company works. It says it in a language only one person can read: a yellow row, a hidden column, a “+2”, a button nobody touches. This page gives you the dictionary.',
    publishedAt: 'December 2026', readTime: '22 min read', author: 'Symloop', about: ['Turning an Excel file into an app', 'Web app from an Excel file', 'Android app from an Excel file', 'VBA macros', 'Formulas and business rules', 'Google Sheets and AppSheet', 'Power Apps', 'Double booking', 'Custom software in Algeria'],
    intro: [
      `**To turn an Excel file into an app is to translate decisions, not to copy cells.** Every colour, every formula, every hidden column is a decision made one day by somebody who knew the trade. The work is to read them all, then give each one its place.`,
      `Perhaps you run a company that works on a single workbook. It works well. One person knows it by heart, and the others are afraid to touch it. You are looking for a way to convert Excel to a web app, an Android app, a Windows program, or simply a tool the whole team can open without holding its breath. This page is written for you.`,
      `**What this page does not do.** It gives no price, no lead time and no legal advice. The rental company, its workbook and all its numbers are a constructed example. What is said about Excel, Google Sheets, AppSheet and Power Apps comes from the official pages of Microsoft and Google, read in December 2026. They change: read them again before you decide.`,
    ],
    sections: [
      { heading: 'A Thursday, before the wedding season', body: [
        `Here is a scene constructed for the example. A company rents out equipment for celebrations: chairs, tables, tents, lights. Everything lives in one workbook. Sheets named Equipment, Bookings, Clients, Deliveries, Calculations, and a “Sheet3” that nobody opens. A yellow row means “deposit received”. An orange row, “call back”. A name written in red, “do not rent to them again”. A big grey button carries these words: DO NOT TOUCH.`,
        `The person who built this file is on leave. It is Thursday, and the phone is ringing. A colleague wants to see the Saturdays in order. He selects the column of dates and sorts it. Excel asks him a question, he clicks to continue. The dates move. The clients do not.`,
        `Saturday 17 July belonged to client A, with 200 chairs. In the sorted sheet, it now sits next to client C, who only wants 80. A customer calls about that same Saturday: 200 chairs. The file answers that 320 − 80 = 240 are left. The answer is yes.`,
        `**Nobody did a bad job.** The file is not bad either. It was written in a language whose only reader had gone on leave.`,
      ] },
      { heading: 'Your file already is the specification', body: [
        `Managers are often told: “Excel is not real software.” That is unfair. A workbook that runs a company has been corrected hundreds of times by reality. No document written in a meeting is worth as much.`,
        `Look at it the way an archaeologist looks at a wall. Nothing was put there by accident.`,
      ], list: [
        `**The column added at the far right** tells of something forgotten that cost a whole day.`,
        `**The merged cell** tells of a customer who ordered three things at once.`,
        `**The “+2” in a formula** tells of an evening when two tables broke.`,
        `**The file name, “v7_final(2)”,** tells of six versions nobody dared to delete.`,
      ], after: [
        `That is why a good app does not start from a blank page. **It starts with a reading.** And the person who built the file is not an obstacle to the project. They are its author.`,
      ] },
      { heading: 'When the file should stay a file', body: [
        `Not every table is meant to become software. Keep Excel, without regret, in these cases.`,
      ], list: [
        `**One person uses it,** and nobody is waiting for the result in order to work.`,
        `**It lives for a month.** A guest list, an inventory for a move, a comparison before a purchase.`,
        `**It is a simulation.** “What if we bought two more tents?” Excel is excellent at that: you change one cell and everything moves.`,
        `**The rules change every week.** An app fixes what is stable. If your way of working is not settled yet, let it settle in the file.`,
        `**It is a one-off analysis.** Cross-checking, sorting, drawing a curve for a meeting.`,
      ], after: [
        `If you are still hesitating between keeping Excel, moving to Access, taking a product from the market or having something built, that question has its own page: [Excel is no longer enough, where to start](${L.gestion}). Here, we assume you want to understand what your file can become.`,
      ] },
      { heading: 'Six signs it has become an app without saying so', body: [
        `A file changes nature on the day other people depend on it. Here is how you can tell.`,
      ], preOrdered: [
        `**Somebody is waiting for it.** “Can you close the file? I need it.”`,
        `**People phone it.** A delivery driver, in the street, asks somebody to open the workbook and read a row aloud.`,
        `**People photograph it.** The office screen travels as a picture in a conversation.`,
        `**It has copies.** And nobody knows which one is right.`,
        `**One person can no longer go on leave** without leaving a page of explanations.`,
        `**People are afraid of it.** There is a sheet, a button or a column that everybody walks around.`,
      ], after: [
        `Two signs out of six: talk about it. Four: you already have an app. What it lacks is doors, a memory and more than one reader. (This threshold is a constructed marker, not a measurement.)`,
      ] },
      { heading: 'One hour with the person who built it', body: [
        `This is the most useful hour of the project. Sit next to them, with the file open. Do not ask “how does it work?”. Ask “why?”, sheet by sheet, and write the answers down exactly as they come.`,
      ], preOrdered: [
        `**“Show me your morning.”** Which sheet do you open first, and what are you looking for?`,
        `**“What does each colour mean?”** Including the ones no longer used.`,
        `**“What must nobody ever do?”** The answer is a list of rules. Nobody has ever written them down.`,
        `**“Where does this number come from?”** For every figure typed inside a formula.`,
        `**“Who must not see this column?”** And why.`,
        `**“What does this button do, and what happens if you click it twice?”**`,
        `**“Which sheet could we delete?”** Then wait. About Sheet3, silence is information.`,
        `**“Tell me about the last mistake.”** It says what the app must prevent first.`,
      ], after: [
        `**Record the exceptions, not only the rule.** “Always a deposit, except for the halls we have worked with for a long time.” That “except” is worth more than the rule: it is the part people forget, and the part that causes anger on the first day.`,
      ] },
      { heading: 'Five things to put your finger on', body: [
        `The workbook in the example fits on one screen. Five details in it look strange to a visitor. Each one has a precise meaning, and each one has an exact equivalent in an app.`,
        `**Choose a detail, and read it.**`,
      ], visual: 'lecture', after: [
        `In the constructed example, Sheet3 holds the most precious rule in the company: a tent goes up the day before and comes down the day after. It is therefore taken for 3 days, not one. Whoever deletes that sheet “to tidy up” promises the same tent twice.`,
        `**Remember the method:** you delete nothing until you have found the decision behind it. Often, the forgotten sheet is an old idea that was dropped. Sometimes, it is the rule that holds up all the rest.`,
      ] },
      { heading: 'The dictionary: what each thing becomes', body: [
        `Here is the translation, word by word. You can print it and fill it in for your own file.`,
      ], list: [
        `**A sheet** becomes a list, and a screen to read it. Clients, equipment, bookings.`,
        `**A row** becomes a record, with its history: created by whom, changed when.`,
        `**A column** becomes a field with a type. A date is a date, a quantity is a whole number. “17 July or 18?” no longer fits in the box.`,
        `**A colour** becomes a status, with a name, a date and an author.`,
        `**A formula** becomes a rule, kept on the server, the same for everybody.`,
        `**A mysterious number** becomes a setting that has a name.`,
        `**A hidden column** becomes an access right.`,
        `**A drop-down list** becomes a reference list, corrected in one place only.`,
        `**A comment** becomes a note, signed and dated.`,
        `**A merged cell** nearly always announces a missing table. Three lines of equipment under a single client: that is a booking and its items.`,
        `**A pivot table** becomes a dashboard. The rest is in [a dashboard where each figure has one definition](${L.dash}).`,
        `**A macro** becomes a button, with a confirmation and a trace.`,
        `**Conditional formatting** becomes an alert. The cell that turns red waits for somebody to look. The alert goes and finds the right person.`,
        `**Sheet3** becomes a rule, or nothing at all. It is up to you to find out.`,
        `**The name “v7_final(2)”** becomes a version history. There is only one copy left, and you can look back at yesterday.`,
        `**The print area** becomes a PDF: the delivery note, always the same, with the right logo.`,
      ], after: [
        `**This dictionary is the real start of the project.** Once filled in, it reads in both directions: the developer knows what to build, and you can check that nothing has been lost.`,
      ] },
      { heading: 'The colours: information the file cannot read', body: [
        `Yellow means “deposit received”. To you. To Excel, it is a colour. It does not say who received the deposit, or on which day, or whether somebody painted the wrong row. In a workbook shared online, Excel can show recent changes and who made them. But the meaning of yellow is written nowhere.`,
        `And then there is sorting. A row is only a row if its cells stay together. Microsoft warns that sorting part of a table [separates the sorted data from where it belongs](${L.mSort}), and Excel then offers to expand the selection. One hurried click is enough.`,
        `**Sort the Saturdays in three ways, and count the wrong rows.**`,
      ], visual: 'tri', after: [
        `In the constructed example, there are six bookings. Sort the whole table: 0 wrong rows. Sort only the column of dates: 4 rows out of 6 are wrong. The other two are right by luck, and that is the worst part. You open the file, you check the last row, it is correct, you trust it.`,
        `**In an app, the question no longer comes up.** A booking is a single piece. Sorting changes the order on your screen, not the data, and not your neighbour’s screen. Yellow has become words: “Deposit received, on 2 June, by Samia”. You can search for it, count it, and ask for the list of those who have not paid it.`,
      ] },
      { heading: 'The formulas: the rule in one place', body: [
        `In a workbook, a formula is copied onto every row. One day, somebody types a number over it, to get by. The cell looks normal. It no longer calculates.`,
        `In an app, the rule is written once, on the server. The office, the driver’s phone and the export to Excel all ask the same question and get the same answer.`,
      ], preOrdered: [
        `**Write the formula in plain words.** “Chairs free on a Saturday = chairs owned, minus chairs promised for that Saturday.” If the sentence is hard to write, the rule is not clear yet.`,
        `**Look for different formulas in the same column.** A row that does not calculate like the others is a mistake, or an exception somebody owes you.`,
        `**Decide on the rounding.** There is no such thing as a truck and a half.`,
        `**Take ten old cases,** simple ones and awkward ones, with the result the file gave.`,
        `**Give them to the app.** It must return the same answer, to the unit. Nine out of ten is not a good mark: the tenth is a forgotten rule, or an old mistake in the file. Either way, you need to know which.`,
      ], after: [
        `**These ten cases are your best proof.** They are run again at every change. You no longer discuss the app with impressions, but with ten rows everybody knows.`,
      ] },
      { heading: 'The “+2” and other magic numbers', body: [
        `In the “In use” column, the formula takes the tables booked, then writes “+2”. For 30 tables booked, the file counts 30 + 2 = 32. The company owns 80, so 80 − 32 = 48 remain. Nobody knows why, except the author: two tables always stay at the depot, in case one breaks during a party.`,
        `It is a very good decision. It is simply written where nobody can read it.`,
      ], list: [
        `**Give it a name:** “Spare tables: 2”.`,
        `**Give it a place:** a settings page, with the date and author of the last change.`,
        `**Give it an owner:** the manager can change it, the driver cannot.`,
        `**Look for its brothers.** A percentage typed in by hand, a “45” that stands for minutes of driving, an end-of-season date hidden inside an IF.`,
      ], after: [
        `The day you move to three spare tables, you change one number, once. You do not go hunting through four hundred formulas.`,
      ] },
      { heading: 'Hiding is not protecting', body: [
        `The grey column in the workbook is hidden “because of the drivers”. It holds the discounts. All it takes to see it is to select the two columns beside it and click “Unhide”. And if the file leaves as an attachment, the column leaves with it.`,
        `“But the sheet is protected!” Microsoft writes it itself: worksheet protection [is not intended as a security feature](${L.mProt}). It stops you from erasing a formula by accident, and it does that well. Google says the same of its own protected sheets.`,
      ], list: [
        `**A password to open the file is a different thing.** It encrypts the whole file. But it is all or nothing: whoever opens it sees everything.`,
        `**In an app, the column is not hidden from the driver. It is not sent to the driver.** The server knows who is asking, and gives only their part.`,
        `**The name in red deserves the same care.** “Do not rent to them again” is a judgement on a person. It becomes a note, with a reason, a date, an author, and very few readers.`,
      ], after: [
        `List the hidden columns in your file. **Each one is a sentence of the kind “so-and-so must not see this”.** That is exactly what is needed to write the access rules: see [roles, rights and audit log](${L.roles}).`,
      ] },
      { heading: 'The “DO NOT TOUCH” button: macros, VBA and the .exe file', body: [
        `A macro is a series of actions that Excel repeats for you. In the example, the grey button archives the week’s deliveries, then empties the sheet. Clicked twice, it archives an empty sheet. Hence its name.`,
        `**What does it become?** A “Close the week” button. It says what it is about to do, asks for a confirmation, refuses to close twice, and records who did it.`,
        `**What to know before keeping your macros as they are:**`,
      ], list: [
        `**They do not run on a phone.** Excel for Android and iPhone opens a workbook with macros, but [the VBA functions do not run there](${L.mPhone}).`,
        `**They do not run in the browser.** Excel for the web keeps your macros in the file, without being able to run them.`,
        `**They are blocked when the file comes from the internet.** On Windows, Office [blocks the macros in such files by default](${L.mBlock}), for good security reasons. The colleague who downloads your workbook may see a dead button.`,
        `**Google Sheets does not read them either.** They have to be rewritten in another language, Apps Script.`,
      ], after: [
        `**And “convert Excel to .exe”?** This search hides a good wish: to hand over a clean program that nobody can break. But wrapping a workbook in an .exe gives you a box, not an app. The file is still inside, with its grid, its macros and one user at a time. Ask whether Excel must stay installed on each computer, and how you will send the next version to everybody. Above all, an .exe is made for Windows: it opens neither on Android nor on an iPhone.`,
        `If you want an icon on the desktop, a web app installs perfectly well in its own window. How to do it is in [converting a website into an app](${L.site}).`,
      ] },
      { heading: 'Two hundred chairs promised twice', body: [
        `Back to that Saturday. The company in the example owns 320 chairs. A first client has taken 200. A second person calls, and another colleague opens a copy of the file, saved on Tuesday. In that copy, the first booking does not exist.`,
        `**Move the slider: how many chairs does the second person ask for?**`,
      ], visual: 'chaises', after: [
        `In the constructed example, for 200 chairs requested, each copy says yes. 200 + 200 = 400 chairs have been promised. 400 − 320 = 80 are missing, and you find out on Saturday. The app keeps the count in one place: 320 − 200 = 120. It answers that 120 remain, straight away, while the customer is still on the phone.`,
        `**Is a workbook shared online enough?** It already solves the problem of copies, and that is a big step forward. One problem remains, a quieter one. Two people read “120” at the same moment, and each writes their row. Nothing stops them, because each filled in a different cell.`,
        `**The app adds a counter.** To take chairs, you have to go through it. It handles one request at a time, checks the count again at that instant, then accepts or refuses. The last chairs can only leave once. That is the main difference between a table and an app, and it shows on no screenshot.`,
      ] },
      { heading: 'Four ways to do it, from the lightest to the most complete', body: [
        `There is no single right answer for everybody. There is what you need, and the first way that covers all of it. **The rule of this page, constructed for the example: for each need you tick, see which ways lay a full tile. The first column with no gap is the answer.** A half-laid tile means “to check”: it does not count.`,
        `**Tick your needs, and watch the columns.**`,
      ], visual: 'besoins', after: [
        `With several people at once, a simple phone screen and the last chairs held, the first column with no gap is 3: a ready-made product. Add work with no network, and the answer becomes 4, because that point has to be checked product by product. **The limit of this rule:** it assumes that a ready-made product exists for your trade. If none does, skip column 3.`,
      ], ordered: [
        `**The shared workbook, done properly.** A single file, on OneDrive, SharePoint or Google Sheets, one tab per subject, drop-down lists, no more copies. **You keep** everything you know. **You lose** the macros in the browser and on the phone. **It suits** a small team whose members trust each other. For Excel to accept [several people at the same time](${L.mCo}), the file must be online, in a recent format, and everybody must have a compatible version.`,
        `**A no-code tool, plugged into the sheet.** AppSheet or Power Apps read your table and propose screens. **You keep** the sheet as the store of data. **You lose** freedom over complicated rules. **It suits** you when the data is tidy and the team mostly needs screens.`,
        `**A ready-made product.** Rental, stock, sales management. **You keep** your data, once it has been moved. **You lose** your habits: you are the one who adapts. **It suits** you when your trade looks like many others. See the [stock management software](${L.stock}) and the [ERP software](${L.erp}) present in Algeria.`,
        `**An app built for you.** **You keep** your rules, even the most particular ones, and the dictionary on this page becomes the plan. **You lose** the ability to change everything yourself on a Sunday evening: a new rule is requested, tested, then put into service. **It suits** you when your rules are what makes you different.`,
      ] },
      { heading: 'Plugging AppSheet or Power Apps into the sheet: the limits, as their makers write them', body: [
        `This is often a very good first step. With a clean sheet, you quickly get usable screens. Just read these points before, not after.`,
      ], list: [
        `**AppSheet and the format.** It reads .xlsx Excel files, [but not .xls or .xlsm](${L.aXl}). A workbook with macros must therefore be saved another way, without them. And if somebody keeps the online Excel file open, the app cannot write to it.`,
        `**AppSheet and formulas.** A column calculated by the sheet is read-only in the app. The result arrives after synchronisation.`,
        `**AppSheet and two people.** If two phones change the same row at almost the same moment, [the last one wins](${L.aLast}). For an address, that is not serious. For the last chairs, you need another protection.`,
        `**Power Apps and size.** When a calculation cannot be handed to the data source, the app works [on the first 500 rows](${L.pDel}), a limit you can raise to 10,000. Beyond that, the answer can be incomplete without looking wrong.`,
        `**Power Apps and Excel.** The file must be in an online space, such as OneDrive, with the data formatted as a table. Microsoft advises against writing to the same workbook from several places at once. It also offers to place the content in its own database, Dataverse: in that case, your Excel file is no longer the source.`,
      ], after: [
        `**The sign that you should stop there, or go further:** the day you add a hidden column to the sheet to help the app, you have started another Sheet3. What holds, where the wall is and how to get out: it is all in [building a no-code app](${L.nocode}).`,
      ] },
      { heading: 'Free converters: before you upload your clients', body: [
        `Drop a file on a page and receive “an app”: to see what your table would look like on a phone, it is fun and useful. But your workbook contains names, phone numbers and addresses. Before you upload it, get an answer to these six questions.`,
      ], preOrdered: [
        `**Where does the file go?** To which country, to which company, for how long?`,
        `**Who can read it?** A web address that is hard to guess is not a lock.`,
        `**How is it deleted?** The file, and the app that came out of it.`,
        `**Do the hidden columns leave too?** Nearly always, yes. Delete them from the trial copy, do not hide them.`,
        `**What becomes of the formulas?** Do they stay alive, or is only the last result kept? Change a quantity and see.`,
        `**How do you leave?** Can you get back the rows entered since then, in a readable file?`,
      ], after: [
        `**Do the trial with invented names.** Twenty rows are enough. Replace the clients with “Client 1”, the numbers with zeros, and keep the odd cases. You will learn the same thing, and nobody will be exposed.`,
      ] },
      { heading: 'An app is not the grid on a small screen', body: [
        `The most common trap: copying the table as it is. Forty columns, a magnifying glass, and a driver sliding a finger to the right in the rain.`,
        `The grid was convenient because one person did every job in the same file. The app knows who is opening it. **Choose a person, and see what is left of the 12 columns.**`,
      ], visual: 'roles', after: [
        `In the constructed example, the person who books sees 7 columns out of 12, and is spared 12 − 7 = 5. The driver sees 6, so 12 − 6 = 6 fewer. The manager sees 4, so 12 − 4 = 8 fewer. No column is lost: they are all in the app, but no longer all in the same hand.`,
        `**What not to copy:** the grid, the “just in case” columns, the empty rows used as separators, the totals written in the middle of the data, the three columns that say the same thing, and the abbreviations only one person understands.`,
      ] },
      { heading: 'Three people, three screens', body: [
        `A good screen answers a question. Write the question first.`,
      ], preOrdered: [
        `**The person who books: “Can I say yes, right now, on the phone?”** A Saturday, a quantity, an answer. The rest comes after the yes. They work at a desk, on a computer.`,
        `**The driver: “Where am I going, and with what?”** The address, the number to call, the list to load, then one big button: “Delivered”. On the way back, how many chairs returned. If the route has places with no network, the screen must cope: see [offline app and synchronisation](${L.offline}).`,
        `**The manager: “What happens on Saturday, and what is wrong?”** The quantities going out, the discounts granted, what has not come back. Three minutes in the morning, without opening a single record.`,
      ], after: [
        `**Web or Android?** Nearly always start with the web: it opens on the office computer and on the phones, with nothing to install. The Android app is justified for the driver, if they work without a network or take many photos. The difference is explained in [creating a web app](${L.web}).`,
      ] },
      { heading: 'Excel stays, in its rightful place', body: [
        `Many projects fail on a simple fear: “They are going to take my Excel away.” Say it on the first day: no.`,
      ], list: [
        `**An “Export” button on every list.** With the filters of the moment, in a real Excel file, with real dates.`,
        `**Excel for thinking.** Comparing two seasons, simulating the purchase of tents, preparing a meeting. It is better at this than most apps.`,
        `**The app for deciding and remembering.** A booking, a status, a return: one single truth.`,
        `**One direction only.** Data goes out to Excel. You do not work in the export and copy it back afterwards, otherwise “v7_final(2)” returns.`,
        `**The exception: a file that arrives from outside.** A supplier’s price list, a hall’s list. The app must be able to read and check it: see [importing an Excel file every week without breaking anything](${L.importer}).`,
      ], after: [
        `**A simple test to write into your request:** “I can get all my data back, in a readable format, without asking anybody.” If the answer is no, you have changed dependency, not gained freedom.`,
      ] },
      { heading: 'Can AI read my workbook and build the app?', body: [
        `Yes for one part, and it is real help. No for the other, and that is the part that matters.`,
        `**What it does well.** Listing the sheets and the columns. Explaining a three-line formula in one sentence. Spotting the cell where a number has replaced a calculation. Reading an old macro and saying what it does. Drawing a first screen you can criticise.`,
        `**What it cannot know.** Why “+2”. What yellow means in your company. Why Sheet3 exists. Who you no longer rent to, and since which story. It will offer a plausible explanation, with the same confidence as if it knew. That is more dangerous than silence.`,
      ], preOrdered: [
        `**Give it the structure, not the clients.** A copy with invented names is enough.`,
        `**Ask it for questions, not answers.** “List everything you do not understand in this workbook.” That makes an excellent agenda for the hour with the author.`,
        `**Check with your ten cases.** They are not impressed by a handsome screen.`,
      ], after: [
        `Between a first generated screen and a tool that ten people open every morning, there are still the access rights, the backups, the updates and somebody who answers. That road is described in [creating an app with AI](${L.ia}).`,
      ] },
      { heading: 'A period in parallel, compared every evening', body: [
        `Nobody should ask you to close the file on a Friday and open the app on the Saturday. For a period, the two live side by side.`,
      ], preOrdered: [
        `**The data is cleaned and loaded.** Duplicates, dates written in three ways, clients with no number. That is a job of its own, described in [moving your Excel data](${L.reprise}).`,
        `**You decide which one is right.** At first, the file. The app follows.`,
        `**Every evening, you compare three numbers:** the day’s bookings, the chairs promised for next Saturday, the deposits noted. The same number on both sides, or you find out why, that same evening.`,
        `**You write down every difference.** Often, it is the file that was mistaken. That is good news, and the team should see it.`,
        `**You switch.** When the differences have disappeared, the app is the reference, and the file becomes a read-only archive.`,
      ], after: [
        `**Choose the moment.** Not the week of the big weddings. And keep the file’s author close to the team: they are the one who will recognise, in a second, an impossible number. If your current tool is an old program rather than a workbook, see [migrating old management software](${L.vieux}).`,
      ] },
      { heading: 'The first version, with a proof at every step', body: [
        `Do not translate the whole workbook at once. Take the sheet that hurts the most, and move forward. A step is finished when somebody on the team can show it, not when it is “almost ready”.`,
      ], preOrdered: [
        `**The dictionary is filled in.** Proof: a person who has never opened the file can say what yellow means.`,
        `**The equipment and the clients are in the app.** Proof: the number of records is that of the cleaned file.`,
        `**A Saturday can be booked.** Proof: two people ask for the last chairs at the same time, and only one gets them.`,
        `**The ten cases pass.** Proof: ten identical results, to the unit.`,
        `**The access rights are in place.** Proof: you sign in as a driver and look for the discount. It is not there, not even in the export.`,
        `**The driver delivers with a phone.** Proof: a real round, without a single call to the office to have a row read aloud.`,
        `**The “Close the week” button replaces the macro.** Proof: somebody clicks twice on purpose, and nothing breaks.`,
        `**The export works.** Proof: the author of the file finds their figures in Excel, and smiles.`,
      ], after: [
        `**You can stop after the third step** and already have solved the Saturday problem. The rest comes when it is useful.`,
      ] },
      { heading: 'The one-page brief to prepare', body: [
        `“How much to turn my Excel into an app?” has no serious answer without this. With this brief, three companies can answer you about the same thing.`,
      ], preOrdered: [
        `**The file itself,** with invented names, all the sheets, including Sheet3.`,
        `**The dictionary,** filled in for your colours, your magic numbers, your hidden columns, your macros.`,
        `**Ten cases,** with the right result.`,
        `**Who opens it:** how many people, which job, on which device, with or without a network.`,
        `**Who must not see what,** in simple sentences.`,
        `**The last serious mistake,** told in five lines.`,
        `**The other software to connect:** accounting, till, website. The method is in [connecting existing software](${L.api}).`,
        `**What must keep coming out in Excel,** and for whom.`,
        `**What you do not want to change.** There is always something, and it is better to say so.`,
      ] },
      { heading: 'The best companies to turn an Excel file into an app in Algeria', body: [
        `This page ranks nobody. It gives you lists that cite their sources, then the same questions for everyone.`,
      ], list: [
        `**Where to look for a team:** [custom software development in Algeria](${L.surMesure}), [IT companies](${L.info}), [companies that build SaaS](${L.saas}), [platforms for finding a freelancer](${L.freelance}) and [all our lists of Algerian tech](${L.tech}).`,
        `**Where to look for a ready-made product:** [stock and till software](${L.stock}) and [ERP software](${L.erp}). Look at them before having something built. If one of them already knows your trade, it will save you a project.`,
        `**Freelancer or company?** A simple workbook and a small team suit a good independent developer. As soon as several people depend on it every day, ask who answers when that person is on leave too.`,
      ], after: [
        `Here are seven questions to ask every company, ours included.`,
      ], ordered: [
        `**“Did you open all the sheets?”** Ask what is in the last one.`,
        `**“What does yellow mean?”** If nobody asked you, nobody read it.`,
        `**“How do you prove that the calculations are the same?”** Your ten cases, run again in front of you.`,
        `**“What happens if two people take the last chairs at the same time?”** Ask to see it, with two phones.`,
        `**“Can the driver see the discount by looking hard enough?”** The answer must talk about the server, not the screen.`,
        `**“Can I get everything back in Excel, and in whose name are the code and the accounts?”** Yes, and in yours, in writing.`,
        `**“In which case would you tell me to keep my file?”** A good company has a precise answer.`,
      ] },
      { heading: 'Symloop: read the workbook before writing the code', body: [
        `Symloop is a software company in Algiers and Sétif. More than 100 projects delivered. It builds custom software, iOS and Android apps, web platforms, SaaS and AI systems.`,
        `Here is what you receive with us.`,
      ], list: [
        `**A written scope before starting:** the dictionary of your file, the screens for each job, what stays in Excel, what is left out.`,
        `**A demo every two weeks,** with your own cases.`,
        `**The code and the accounts in your name.** Your rules remain yours.`,
        `**A 5.0 rating on Clutch,** which you can read for yourself.`,
        `**Private AI if you need it,** on your servers or in Europe. For example, to find a booking by asking the question the way you speak.`,
      ], after: [
        `See our work on [software development](${L.soft}), [mobile apps](${L.mobile}) and [AI systems](${L.ai}). Or [tell us about your workbook](${L.contact}): how many sheets, how many people, and the question everybody asks its author. If it is better to keep it as it is, we will tell you.`,
      ] },
      { heading: 'Frequently asked questions', faq: [
        { q: 'How do I turn an Excel file into an app?', a: `Start by reading it with the person who built it: colours, formulas, hidden columns, macros. Write down what each thing becomes. Then choose the lightest way that covers your needs: shared workbook, no-code tool, ready-made product or custom app. Finally, check it with ten old cases.` },
        { q: 'Can I turn an Excel file into an app for free?', a: `For a trial, yes. A workbook shared online or a no-code tool lets you see screens without having anything built. Check what the free version allows in number of people and rows. And upload a copy with invented names, not your real file.` },
        { q: 'How do I convert Excel to a web app?', a: `Each sheet becomes a list with its screen, each column a field, each formula a rule on the server. The app opens in a browser, with one account per person. The original table serves as a plan and as a test set. It is not displayed as it is.` },
        { q: 'How do I turn an Excel file into an Android app?', a: `Do not put the grid in the phone. Choose one job, for example the driver, and build its screen with five or six pieces of information. A tool such as AppSheet can suit you if the sheet is tidy. Macros, however, do not run in Excel on Android.` },
        { q: 'Can I convert an Excel file to .exe?', a: `Some tools wrap a workbook in a Windows program. You get a cleaner window, but the file is still inside, for one user at a time. Ask whether Excel must stay installed. An .exe opens neither on Android nor on an iPhone. To share the work, a web app is a better fit.` },
        { q: 'What becomes of my VBA macros?', a: `Each one becomes a button with a confirmation, a check and a trace. The VBA code is not copied: you read what it does, then rewrite the rule. Keep the old macro to compare the results during the period when both tools run side by side.` },
        { q: 'Google Sheets with AppSheet, or Power Apps: which one?', a: `First look at where your files and accounts are: AppSheet belongs to Google, Power Apps to Microsoft. Both suit tidy data and simple rules. Read their limits on the number of rows and on simultaneous changes before trusting them with a stock.` },
        { q: 'Is my Excel file too big?', a: `An Excel sheet accepts 1,048,576 rows, according to Microsoft, and a Google Sheets workbook up to 20 million cells, according to Google. Something else will get in your way long before that: slowness, copies, and the number of people waiting. Size does not decide. The number of readers does.` },
        { q: 'Is a hidden column or a protected sheet enough?', a: `To avoid a slip, yes. To keep a secret, no. Microsoft writes that worksheet protection is not a security feature. If a person must not see a piece of information, do not give them the file that contains it. In an app, the server does not send it to them.` },
        { q: 'Can AI turn my Excel into an app?', a: `It can list the sheets, explain the formulas and draw first screens. It cannot guess why a formula adds 2, or what a yellow row means in your company. Use it to prepare the questions, then check every rule with the person who knows the file.` },
        { q: 'Can we still use Excel afterwards?', a: `Yes. Ask for an export button on every list, with real dates and real numbers. Excel remains excellent for analysis and simulation. The app keeps the only version that counts for bookings, statuses and access.` },
        { q: 'Which is the best company to turn an Excel file into an app in Algeria?', a: `The one that opens every sheet, asks what your colours mean, runs your ten cases again in front of you and puts the code in your name. Compare three companies with the seven questions on this page. Symloop, in Algiers and Sétif, answers the same questions.` },
      ] },
    ],
    pullQuotes: [
      { after: 1, text: 'Behind every colour, there is a decision somebody made one day.' },
      { after: 12, text: 'The last chairs can only leave once.' },
    ],
    cta: { eyebrow: 'From your workbook to your app', title: 'What does yellow mean in your file?', body: 'Tell us about one colour, one formula or one button nobody dares to touch, and we will start from there. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. Written scope before starting, a demo every two weeks, code and accounts in your name.' },
    related: { label: 'Read next', items: [
      { href: '/blog/developpement-logiciel-metier-algerie-2027-regles-exceptions-application-metier-sur-mesure/', kind: 'Your trade', name: 'Custom business software: rules and exceptions' },
      { href: L.reprise, kind: 'Data', name: 'Moving your Excel data: cleaning, duplicates, switchover' },
      { href: L.gestion, kind: 'Choosing', name: 'Building management software when Excel is no longer enough' },
      { href: L.importer, kind: 'Import', name: 'Importing an Excel file every week without breaking anything' },
      { href: L.nocode, kind: 'No code', name: 'No-code app: what holds, and where the wall is' },
      { href: L.web, kind: 'Web', name: 'Creating a web app: accounts, roles, data' },
      { href: L.roles, kind: 'Access', name: 'Roles, rights and audit log: who sees what' },
    ] },
  },
  ar: {
    kind: 'من المصنّف إلى التطبيق · الأوراق والألوان والصيغ والماكرو · الويب وأندرويد وويندوز · الجزائر · 2027',
    title: 'تحويل ملف اكسل إلى تطبيق في الجزائر (2027): ماذا تصبح الأوراق والألوان والصيغ والماكرو',
    dek: 'تحويل ملف اكسل إلى تطبيق لا يعني رمي الملف، ولا نسخ جدوله على هاتف. مصنّفكم يقول من الآن كيف تعمل الشركة. لكنه يقوله بلغة لا يقرؤها إلا شخص واحد: سطر أصفر، وعمود مخفي، و«+2»، وزر لا يلمسه أحد. هذه الصفحة تعطيكم القاموس.',
    publishedAt: 'ديسمبر 2026', readTime: '22 دقيقة قراءة', author: 'Symloop', about: ['تحويل ملف اكسل إلى تطبيق', 'تطبيق ويب انطلاقاً من اكسل', 'تطبيق أندرويد انطلاقاً من اكسل', 'ماكرو VBA', 'الصيغ وقواعد العمل', 'Google Sheets وAppSheet', 'Power Apps', 'الحجز المزدوج', 'برامج حسب الطلب في الجزائر'],
    intro: [
      `**تحويل ملف اكسل إلى تطبيق هو ترجمة قرارات، لا نسخ خانات.** كل لون وكل صيغة وكل عمود مخفي قرار اتّخذه يوماً شخص يعرف المهنة. والعمل هو أن نقرأ هذه القرارات كلها، ثم نعطي كل واحد منها مكانه.`,
      `ربما تديرون شركة تعمل كلها بمصنّف واحد. وهو يعمل جيّداً. شخص واحد يحفظه عن ظهر قلب، والآخرون يخافون لمسه. وتبحثون عن طريقة لجعله تطبيق ويب، أو تطبيق أندرويد، أو برنامجاً على ويندوز، أو ببساطة أداة يفتحها الفريق كله دون خوف. هذه الصفحة كُتبت لكم، سواء سمّيتم ذلك تحويل ملف اكسل إلى برنامج أو إلى تطبيق.`,
      `**ما لا تفعله هذه الصفحة.** لا تعطي سعراً ولا مدّة ولا نصيحة قانونية. شركة التأجير ومصنّفها وكل أعدادها مثال مركّب. وما يُقال عن Excel وGoogle Sheets وAppSheet وPower Apps مأخوذ من الصفحات الرسمية لمايكروسوفت وGoogle، وقد قُرئت في ديسمبر 2026. وهي تتغيّر، فأعيدوا قراءتها قبل القرار.`,
    ],
    sections: [
      { heading: 'يوم خميس قبل موسم الأعراس', body: [
        `هذا مشهد مركّب للمثال. شركة تؤجّر عتاد الحفلات: كراسي وطاولات وخيام وأضواء. كل شيء في مصنّف واحد. فيه أوراق العتاد والحجوزات والزبائن والتوصيلات والحسابات، وورقة اسمها «Feuil3» لا يفتحها أحد. السطر الأصفر يعني «العربون مستلَم». والسطر البرتقالي يعني «للاتصال به». والاسم المكتوب بالأحمر يعني «لا نؤجّر له مرّة أخرى». وعلى زر رمادي كبير كُتب: لا تلمس.`,
        `الشخص الذي بنى هذا الملف في عطلة. اليوم خميس، والهاتف يرنّ. يريد زميل أن يرى أيام السبت مرتّبة. فيحدّد عمود التواريخ ويرتّبه. يطرح عليه Excel سؤالاً، فينقر ليواصل. تتحرّك التواريخ، ولا يتحرّك الزبائن.`,
        `كان السبت 17 جويلية للزبون A مع 200 كرسي. وفي الورقة المرتّبة صار أمام الزبون C الذي لا يريد إلا 80. تتصل زبونة من أجل السبت نفسه: 200 كرسي. يجيب الملف أن الباقي 320 − 80 = 240. فيُقال لها نعم.`,
        `**لم يخطئ أحد في عمله.** والملف ليس سيّئاً أيضاً. كان مكتوباً بلغة قارئها الوحيد خرج في عطلة.`,
      ] },
      { heading: 'ملفكم هو دفتر الشروط من الآن', body: [
        `كثيراً ما يُقال للمسيّرين: «Excel ليس برنامجاً حقيقياً». هذه جملة ظالمة. فالمصنّف الذي تعمل به شركة صحّحه الواقع مئات المرّات. ولا توجد وثيقة كُتبت في اجتماع تساوي ذلك.`,
        `انظروا إليه كما ينظر عالم آثار إلى جدار. لا شيء فيه موضوع بالصدفة.`,
      ], list: [
        `**العمود المضاف في آخر الجدول** يحكي عن نسيان ضاع بسببه يوم كامل.`,
        `**الخانة المدموجة** تحكي عن زبونة طلبت ثلاثة أشياء دفعة واحدة.`,
        `**الرقم «+2» داخل صيغة** يحكي عن ليلة انكسرت فيها طاولتان.`,
        `**اسم الملف «v7_final(2)»** يحكي عن ست نسخ لم يجرؤ أحد على حذفها.`,
      ], after: [
        `لهذا لا يبدأ التطبيق الناجح من صفحة بيضاء. **بل يبدأ من قراءة.** والشخص الذي بنى الملف ليس عائقاً أمام المشروع. إنه مؤلّفه.`,
      ] },
      { heading: 'متى يجب أن يبقى الملف ملفاً', body: [
        `ليس كل جدول مدعوّاً إلى أن يصبح برنامجاً. احتفظوا باكسل دون ندم في هذه الحالات.`,
      ], list: [
        `**يستعمله شخص واحد،** ولا أحد ينتظر النتيجة ليعمل.`,
        `**يعيش شهراً.** قائمة مدعوّين، أو جرد قبل الانتقال، أو مقارنة قبل شراء.`,
        `**هو محاكاة.** «وماذا لو اشترينا خيمتين إضافيتين؟» اكسل ممتاز في هذا: نغيّر خانة فيتحرّك كل شيء.`,
        `**القواعد تتغيّر كل أسبوع.** التطبيق يثبّت ما هو مستقرّ. وإذا لم تستقرّ طريقة عملكم بعد، فدعوها تستقرّ في الملف.`,
        `**تحليل لمرّة واحدة.** مقارنة أو ترتيب أو رسم منحنى لاجتماع.`,
      ], after: [
        `إذا كنتم ما زلتم متردّدين بين البقاء على اكسل، والانتقال إلى Access، وأخذ برنامج من السوق، والتطوير، فلهذا السؤال صفحة مستقلّة: [حين لا يعود اكسل كافياً، من أين نبدأ](${L.gestion}). أما هنا فنفترض أنكم تريدون فهم ما يمكن أن يصبح عليه ملفكم.`,
      ] },
      { heading: 'ست علامات على أنه صار تطبيقاً دون أن يقول', body: [
        `تتغيّر طبيعة الملف يوم يعتمد عليه أشخاص آخرون. وهكذا نعرف ذلك.`,
      ], preOrdered: [
        `**هناك من ينتظره.** «هل يمكنك إغلاق الملف؟ أحتاج إليه.»`,
        `**يتّصلون به هاتفياً.** سائق في الشارع يطلب من أحدهم أن يفتح المصنّف ويقرأ له سطراً.`,
        `**يصوّرونه.** شاشة المكتب تنتقل صورةً في محادثة.`,
        `**له نسخ.** ولا أحد يعرف أيها الصحيحة.`,
        `**شخص لم يعد يستطيع الخروج في عطلة** دون أن يترك صفحة من الشروح.`,
        `**يخافون منه.** ورقة أو زر أو عمود يدور الجميع حوله.`,
      ], after: [
        `علامتان من ست: تحدّثوا في الأمر. وأربع: لديكم تطبيق من الآن، وما ينقصه أبواب وذاكرة وأكثر من قارئ. (هذه العتبة معلَم مركّب، وليست قياساً.)`,
      ] },
      { heading: 'ساعة مع الشخص الذي بناه', body: [
        `هذه أنفع ساعة في المشروع. اجلسوا بجانبه والملف مفتوح. لا تسألوا «كيف يعمل؟». اسألوا «لماذا؟»، ورقة بعد ورقة، واكتبوا الأجوبة كما هي.`,
      ], preOrdered: [
        `**«أرني صباحك.»** أي ورقة تفتح أولاً، وعمّ تبحث فيها؟`,
        `**«ماذا يعني كل لون؟»** ومنها الألوان التي لم تعد مستعملة.`,
        `**«ما الذي يجب ألا يفعله أحد أبداً؟»** الجواب قائمة قواعد لم يكتبها أحد قطّ.`,
        `**«من أين جاء هذا الرقم؟»** لكل عدد كُتب داخل صيغة.`,
        `**«من الذي يجب ألا يرى هذا العمود؟»** ولماذا.`,
        `**«ماذا يفعل هذا الزر، وماذا يحدث إذا نقرنا مرّتين؟»**`,
        `**«أي ورقة يمكن حذفها؟»** ثم انتظروا. فالصمت أمام Feuil3 معلومة.`,
        `**«احكِ لي عن آخر خطأ.»** فهو يقول ما الذي يجب أن يمنعه التطبيق أولاً.`,
      ], after: [
        `**سجّلوا الاستثناءات، لا القاعدة وحدها.** «عربون دائماً، إلا للقاعات التي نعمل معها منذ زمن طويل.» كلمة «إلا» هذه أثمن من القاعدة: هي ما يُنسى، وهي ما يُغضب في اليوم الأول.`,
      ] },
      { heading: 'خمسة أشياء نضع الإصبع عليها', body: [
        `مصنّف المثال تتّسع له شاشة واحدة. وفيه خمسة تفاصيل تبدو غريبة للزائر. ولكل منها معنى دقيق، ولكل منها مقابل دقيق في التطبيق.`,
        `**اختاروا تفصيلاً واقرؤوه.**`,
      ], visual: 'lecture', after: [
        `في المثال المركّب تحوي Feuil3 أثمن قاعدة في الشركة: الخيمة تُنصب في اليوم السابق وتُفكّ في اليوم التالي. فهي إذن محجوزة 3 أيام، لا يوماً واحداً. ومن يحذف هذه الورقة «للترتيب» يعِد بالخيمة نفسها مرّتين.`,
        `**احفظوا الطريقة:** لا نحذف شيئاً قبل أن نجد القرار الذي وراءه. كثيراً ما تكون الورقة المنسيّة فكرة قديمة متروكة. وأحياناً تكون القاعدة التي تحمل كل الباقي.`,
      ] },
      { heading: 'القاموس: ماذا يصبح كل شيء', body: [
        `هذه هي الترجمة كلمة كلمة. يمكنكم طباعتها وملؤها لملفكم أنتم.`,
      ], list: [
        `**الورقة** تصبح قائمة وشاشة لقراءتها: الزبائن، والعتاد، والحجوزات.`,
        `**السطر** يصبح بطاقة لها تاريخها: من أنشأها ومتى تغيّرت.`,
        `**العمود** يصبح حقلاً له نوع. التاريخ تاريخ، والكمية عدد صحيح. ولا تدخل «17 جويلية أو 18؟» في الخانة بعد الآن.`,
        `**اللون** يصبح حالة لها اسم وتاريخ وصاحب.`,
        `**الصيغة** تصبح قاعدة محفوظة على الخادم، واحدة للجميع.`,
        `**الرقم الغامض** يصبح إعداداً له اسم.`,
        `**العمود المخفي** يصبح حقّ اطّلاع.`,
        `**القائمة المنسدلة** تصبح قائمة مرجعية تُصحَّح في مكان واحد.`,
        `**التعليق** يصبح ملاحظة موقّعة ومؤرّخة.`,
        `**الخانة المدموجة** تنبئ في الغالب بجدول ناقص. ثلاثة أسطر من العتاد تحت زبون واحد: هذا حجز وعناصره.`,
        `**الجدول المحوري** يصبح لوحة قيادة. والبقيّة في [لوحة قيادة لكل رقم فيها تعريف واحد](${L.dash}).`,
        `**الماكرو** يصبح زرّاً معه تأكيد وأثر.`,
        `**التنسيق الشرطي** يصبح تنبيهاً. الخانة التي تحمرّ تنتظر من ينظر إليها. أما التنبيه فيذهب إلى الشخص المعني.`,
        `**الورقة Feuil3** تصبح قاعدة، أو لا شيء. وعليكم أن تكتشفوا ذلك.`,
        `**الاسم «v7_final(2)»** يصبح سجلّ نسخ. لا يبقى إلا نسخة واحدة، ويمكن الرجوع إلى أمس.`,
        `**ناحية الطباعة** تصبح ملف PDF: وصل التسليم، نفسه دائماً، وعليه الشعار الصحيح.`,
      ], after: [
        `**هذا القاموس هو البداية الحقيقية للمشروع.** حين يمتلئ يُقرأ في الاتجاهين: يعرف المطوّر ماذا يبني، وتستطيعون التحقّق من أن شيئاً لم يضِع.`,
      ] },
      { heading: 'الألوان: معلومة لا يعرف الملف قراءتها', body: [
        `الأصفر يعني «العربون مستلَم». هذا عندكم أنتم. أما عند اكسل فهو لون. لا يقول من استلم العربون، ولا في أي يوم، ولا إن كان أحدهم لوّن السطر الخطأ. في مصنّف مشترك على الإنترنت يستطيع اكسل أن يُظهر تغييرات حديثة وأصحابها. لكن معنى الأصفر ليس مكتوباً في أي مكان.`,
        `ثم هناك الترتيب. السطر لا يكون سطراً إلا إذا بقيت خاناته معاً. تحذّر مايكروسوفت من أن ترتيب جزء من جدول [يفصل البيانات المرتّبة عن أصلها](${L.mSort})، ويقترح اكسل عندئذ توسيع التحديد. وتكفي نقرة متسرّعة.`,
        `**رتّبوا أيام السبت بثلاث طرق، وعدّوا الأسطر الخاطئة.**`,
      ], visual: 'tri', after: [
        `في المثال المركّب ستة حجوزات. نرتّب الجدول كله: 0 سطر خاطئ. نرتّب عمود التواريخ وحده: 4 أسطر من 6 خاطئة. والسطران الآخران صحيحان بالصدفة، وهذا هو الأسوأ. تفتحون الملف، وتتحقّقون من السطر الأخير، فتجدونه صحيحاً، فتثقون.`,
        `**في التطبيق لا يعود السؤال مطروحاً.** الحجز قطعة واحدة. والترتيب يغيّر ترتيب شاشتكم أنتم، لا البيانات ولا شاشة الجار. والأصفر صار كلمات: «العربون مستلَم، يوم 2 جوان، من طرف سامية». يمكن البحث عنه، وعدّه، وطلب قائمة من لم يدفعوه بعد.`,
      ] },
      { heading: 'الصيغ: القاعدة في مكان واحد', body: [
        `في المصنّف تُنسخ الصيغة على كل سطر. وفي يوم ما يكتب أحدهم رقماً فوقها ليحلّ مشكلة عاجلة. تبدو الخانة عادية، لكنها لم تعد تحسب.`,
        `في التطبيق تُكتب القاعدة مرّة واحدة على الخادم. فالمكتب وهاتف السائق والتصدير إلى اكسل يطرحون السؤال نفسه ويتلقّون الجواب نفسه.`,
      ], preOrdered: [
        `**اكتبوا الصيغة بكلمات عادية.** «الكراسي المتاحة يوم سبت = الكراسي التي نملكها ناقص الكراسي الموعودة لذلك السبت.» وإذا كانت الجملة صعبة الكتابة فالقاعدة لم تتّضح بعد.`,
        `**ابحثوا عن الصيغ المختلفة داخل العمود الواحد.** السطر الذي لا يحسب مثل غيره خطأ، أو استثناء لم يُشرح لكم.`,
        `**قرّروا كيف تقرّبون الأعداد.** لا توجد شاحنة ونصف.`,
        `**خذوا عشر حالات قديمة،** بسيطة وملتوية، مع النتيجة التي كان الملف يعطيها.`,
        `**أعطوها للتطبيق.** يجب أن يعطي الجواب نفسه بالضبط، بالوحدة. تسع من عشر ليست علامة جيّدة: فالعاشرة قاعدة منسيّة، أو خطأ قديم في الملف. وفي الحالتين يجب أن نعرف أيهما.`,
      ], after: [
        `**هذه الحالات العشر أفضل دليل لديكم.** تُعاد مع كل تغيير. فلا يعود النقاش حول التطبيق قائماً على الانطباعات، بل على عشرة أسطر يعرفها الجميع.`,
      ] },
      { heading: 'الرقم «+2» وغيره من الأرقام السحرية', body: [
        `في عمود «المشغولة» تأخذ الصيغة الطاولات المحجوزة ثم تكتب «+2». مقابل 30 طاولة محجوزة يحسب الملف 30 + 2 = 32. والشركة تملك 80، فيبقى 80 − 32 = 48. لا أحد يعرف السبب إلا المؤلّف: طاولتان تبقيان دائماً في المستودع، تحسّباً لكسر إحداها أثناء حفل.`,
        `هذا قرار جيّد جدّاً. لكنه مكتوب حيث لا يستطيع أحد قراءته.`,
      ], list: [
        `**أعطوه اسماً:** «طاولات احتياطية: 2».`,
        `**أعطوه مكاناً:** صفحة إعدادات فيها تاريخ آخر تغيير وصاحبه.`,
        `**أعطوه مسؤولاً:** المسيّر يستطيع تغييره، والسائق لا.`,
        `**ابحثوا عن إخوته.** نسبة مكتوبة باليد، أو «45» تمثّل دقائق الطريق، أو تاريخ نهاية الموسم مخبّأ داخل دالّة شرطية.`,
      ], after: [
        `يوم تنتقلون إلى ثلاث طاولات احتياطية تغيّرون رقماً واحداً، مرّة واحدة. ولا تخرجون للبحث في أربعمئة صيغة.`,
      ] },
      { heading: 'الإخفاء ليس حماية', body: [
        `العمود الرمادي في المصنّف مخفي «بسبب السائقين». وفيه التخفيضات. يكفي تحديد العمودين المجاورين والنقر على «إظهار» لرؤيته. وإذا خرج الملف مرفقاً في رسالة خرج العمود معه.`,
        `«لكن الورقة محمية!» تكتب مايكروسوفت ذلك بنفسها: حماية الورقة [ليست مصمّمة كميزة أمان](${L.mProt}). هي تمنعكم من مسح صيغة بالخطأ، وتفعل ذلك جيّداً. وتقول Google الشيء نفسه عن أوراقها المحمية.`,
      ], list: [
        `**كلمة السر لفتح الملف شيء آخر.** فهي تشفّر الملف كله. لكنها كل شيء أو لا شيء: من يفتحه يرى كل ما فيه.`,
        `**في التطبيق لا يُخفى العمود عن السائق، بل لا يُرسَل إليه أصلاً.** الخادم يعرف من يسأل، ولا يعطيه إلا نصيبه.`,
        `**الاسم المكتوب بالأحمر يستحق العناية نفسها.** «لا نؤجّر له مرّة أخرى» حكم على شخص. يصبح ملاحظة لها سبب وتاريخ وصاحب وعدد قليل جدّاً من القرّاء.`,
      ], after: [
        `أعدّوا قائمة الأعمدة المخفية في ملفكم. **كل عمود منها جملة من نوع «فلان يجب ألا يرى هذا».** وهذا بالضبط ما نحتاج إليه لكتابة الصلاحيات: انظروا [الأدوار والصلاحيات وسجلّ التدقيق](${L.roles}).`,
      ] },
      { heading: 'زر «لا تلمس»: الماكرو وVBA وملف .exe', body: [
        `الماكرو سلسلة حركات يعيدها اكسل بدلاً منكم. في المثال يؤرشف الزر الرمادي توصيلات الأسبوع ثم يفرّغ الورقة. وإذا نُقر مرّتين أرشف ورقة فارغة. ومن هنا جاء اسمه.`,
        `**ماذا يصبح؟** زر «إغلاق الأسبوع». يقول ما الذي سيفعله، ويطلب تأكيداً، ويرفض الإغلاق مرّتين، ويسجّل من قام به.`,
        `**ما يجب معرفته قبل الاحتفاظ بالماكرو كما هو:**`,
      ], list: [
        `**لا يعمل على الهاتف.** يفتح اكسل على أندرويد وآيفون مصنّفاً فيه ماكرو، لكن [وظائف VBA لا تُنفَّذ هناك](${L.mPhone}).`,
        `**لا يعمل في المتصفّح.** يُبقي اكسل على الويب الماكرو داخل الملف، دون أن يستطيع تشغيله.`,
        `**يُحظر حين يأتي الملف من الإنترنت.** على ويندوز [يحظر Office الماكرو في هذه الملفات تلقائياً](${L.mBlock})، لأسباب أمنية وجيهة. وقد يجد الزميل الذي ينزّل مصنّفكم زرّاً لا يستجيب.`,
        `**ولا يقرؤه Google Sheets أيضاً.** يجب إعادة كتابته بلغة أخرى هي Apps Script.`,
      ], after: [
        `**وماذا عن «تحويل اكسل إلى exe»؟** وراء هذا البحث رغبة جيّدة: تسليم برنامج نظيف لا يستطيع أحد إفساده. لكن تغليف مصنّف داخل ملف .exe يعطي علبة، لا تطبيقاً. فالملف ما زال في الداخل بجدوله والماكرو الذي فيه ومستعمل واحد في كل مرّة. اسألوا هل يجب أن يبقى اكسل مثبّتاً على كل جهاز، وكيف سترسلون النسخة التالية إلى الجميع. والأهمّ أن ملف .exe مصنوع لويندوز: لا يُفتح على أندرويد ولا على آيفون.`,
        `وإذا أردتم أيقونة على سطح المكتب، فتطبيق الويب يُثبَّت جيّداً في نافذته الخاصة. والطريقة في [تحويل موقع إلى تطبيق](${L.site}).`,
      ] },
      { heading: 'مئتا كرسي موعودة مرّتين', body: [
        `نعود إلى يوم السبت. تملك شركة المثال 320 كرسياً. أخذ زبون أول 200 منها. ثم يتصل شخص ثانٍ، ويفتح زميل آخر نسخة من الملف حُفظت يوم الثلاثاء. وفي تلك النسخة لا وجود للحجز الأول.`,
        `**حرّكوا المؤشّر: كم كرسياً يطلب الشخص الثاني؟**`,
      ], visual: 'chaises', after: [
        `في المثال المركّب، حين يُطلب 200 كرسي تقول كل نسخة نعم. فصار الموعود 200 + 200 = 400 كرسي. والناقص 400 − 320 = 80، ولا نعرف ذلك إلا يوم السبت. أما التطبيق فيحفظ الحساب في مكان واحد: 320 − 200 = 120. فيجيب أن الباقي 120، فوراً، والزبونة ما زالت على الهاتف.`,
        `**هل يكفي مصنّف مشترك على الإنترنت؟** إنه يحلّ من الآن مشكلة النسخ، وهذا تقدّم كبير. وتبقى مشكلة أخرى أقلّ ظهوراً. شخصان يقرآن «120» في اللحظة نفسها، ويكتب كل واحد سطره. ولا شيء يوقفهما، لأن كل واحد ملأ خانة مختلفة.`,
        `**يضيف التطبيق شبّاكاً.** من أراد كراسي فعليه أن يمرّ به. يعالج طلباً واحداً في كل مرّة، ويعيد التحقّق من الحساب في تلك اللحظة، ثم يقبل أو يرفض. فآخر الكراسي لا تخرج إلا مرّة واحدة. هذا هو الفرق الأساسي بين جدول وتطبيق، ولا يظهر في أي لقطة شاشة.`,
      ] },
      { heading: 'أربع طرق، من الأخفّ إلى الأكمل', body: [
        `لا يوجد جواب واحد للجميع. هناك ما تحتاجون إليه، وأول طريقة تغطّيه كله. **قاعدة هذه الصفحة، وهي مركّبة للمثال: لكل حاجة تختارونها انظروا أي الطرق تضع قطعة زليج كاملة. وأول عمود دون فراغ هو الجواب.** أما القطعة غير المكتملة فتعني «للتحقّق»، ولا تُحتسب.`,
        `**اختاروا حاجاتكم وانظروا إلى الأعمدة.**`,
      ], visual: 'besoins', after: [
        `مع عدّة أشخاص في الوقت نفسه، وشاشة بسيطة على الهاتف، وحفظ آخر الكراسي، يكون أول عمود دون فراغ هو 3: منتج جاهز. أضيفوا العمل دون شبكة فيصبح الجواب 4، لأن هذه النقطة تُراجَع في كل منتج على حدة. **حدود هذه القاعدة:** هي تفترض وجود منتج جاهز لمهنتكم. فإن لم يوجد فتجاوزوا العمود 3.`,
      ], ordered: [
        `**المصنّف المشترك، مُعدّاً بعناية.** ملف واحد على OneDrive أو SharePoint أو Google Sheets، وورقة لكل موضوع، وقوائم منسدلة، ولا نسخ بعد اليوم. **نحتفظ** بكل ما نعرفه. **ونفقد** الماكرو في المتصفّح وعلى الهاتف. **يناسب** فريقاً صغيراً يثق أفراده بعضهم ببعض. ولكي يقبل اكسل [عدّة أشخاص في الوقت نفسه](${L.mCo}) يجب أن يكون الملف على الإنترنت، بصيغة حديثة، وأن تكون لدى كل واحد نسخة متوافقة.`,
        `**أداة دون برمجة موصولة بالورقة.** يقرأ AppSheet أو Power Apps جدولكم ويقترحان شاشات. **نحتفظ** بالورقة مخزناً للبيانات. **ونفقد** الحرّية في القواعد المعقّدة. **تناسب** حين تكون البيانات مرتّبة وحين يحتاج الفريق إلى شاشات قبل كل شيء.`,
        `**منتج جاهز.** تأجير أو مخزون أو تسيير تجاري. **نحتفظ** ببياناتنا بعد نقلها. **ونفقد** عاداتنا: أنتم من يتكيّف. **يناسب** حين تشبه مهنتكم مهناً كثيرة أخرى. انظروا [برامج تسيير المخزون](${L.stock}) و[برامج ERP](${L.erp}) الموجودة في الجزائر.`,
        `**تطبيق يُبنى لكم.** **نحتفظ** بقواعدنا، حتى أكثرها خصوصية، ويصبح قاموس هذه الصفحة هو المخطّط. **ونفقد** إمكانية تغيير كل شيء بأنفسنا في سهرة يوم عطلة: فالقاعدة الجديدة تُطلب ثم تُجرَّب ثم توضع في الخدمة. **يناسب** حين تكون قواعدكم هي ما يميّزكم.`,
      ] },
      { heading: 'وصل AppSheet أو Power Apps بالورقة: الحدود كما كتبها أصحابها', body: [
        `هذه في الغالب خطوة أولى جيّدة جدّاً. فمع ورقة نظيفة تحصلون بسرعة على شاشات صالحة للاستعمال. لكن اقرؤوا هذه النقاط قبل البدء، لا بعده.`,
      ], list: [
        `**التطبيق AppSheet وصيغة الملف.** يقرأ ملفات اكسل بصيغة .xlsx، [ولا يقرأ .xls ولا .xlsm](${L.aXl}). فالمصنّف الذي فيه ماكرو يجب أن يُحفظ بصيغة أخرى دونه. وإذا أبقى أحدهم ملف اكسل مفتوحاً على الإنترنت فلا يستطيع التطبيق الكتابة فيه.`,
        `**التطبيق AppSheet والصيغ الحسابية.** العمود الذي تحسبه الورقة يكون للقراءة فقط في التطبيق. وتصل النتيجة بعد المزامنة.`,
        `**التطبيق AppSheet وشخصان معاً.** إذا غيّر هاتفان السطر نفسه في وقت متقارب جدّاً [فالأخير هو الذي يبقى](${L.aLast}). هذا غير خطير حين يتعلّق الأمر بعنوان. أما آخر الكراسي فتحتاج إلى حماية أخرى.`,
        `**منصّة Power Apps والحجم.** حين لا يمكن إسناد حساب إلى مصدر البيانات يعمل التطبيق [على أول 500 سطر](${L.pDel})، وهو حدّ يمكن رفعه إلى 10 000. وبعده قد يكون الجواب ناقصاً دون أن يبدو خاطئاً.`,
        `**منصّة Power Apps واكسل.** يجب أن يكون الملف في فضاء على الإنترنت مثل OneDrive، وأن تكون البيانات منسّقة كجدول. وتنصح مايكروسوفت بعدم الكتابة في المصنّف نفسه من عدّة أماكن معاً. وتقترح أيضاً وضع المحتوى في قاعدتها Dataverse: وفي هذه الحالة لا يعود ملف اكسل هو المصدر.`,
      ], after: [
        `**علامة أن عليكم التوقّف هنا أو الذهاب أبعد:** يوم تضيفون عموداً مخفياً في الورقة لمساعدة التطبيق تكونون قد بدأتم Feuil3 جديدة. ما الذي يصمد، وأين الجدار، وكيف نخرج منه: كل ذلك في [إنشاء تطبيق دون برمجة](${L.nocode}).`,
      ] },
      { heading: 'المحوّلات المجانية: قبل أن تضعوا فيها زبائنكم', body: [
        `أن تسحبوا ملفاً إلى صفحة وتستلموا «تطبيقاً»: هذا ممتع ومفيد لرؤية شكل جدولكم على هاتف. لكن مصنّفكم فيه أسماء وأرقام هواتف وعناوين. قبل رفعه احصلوا على جواب عن هذه الأسئلة الستة.`,
      ], preOrdered: [
        `**إلى أين يذهب الملف؟** إلى أي بلد، وعند أي شركة، ولأي مدّة؟`,
        `**من يستطيع قراءته؟** عنوان ويب يصعب تخمينه ليس قفلاً.`,
        `**كيف يُحذف؟** الملف، والتطبيق الذي خرج منه.`,
        `**هل تذهب الأعمدة المخفية أيضاً؟** في الغالب نعم. احذفوها من نسخة التجربة، ولا تكتفوا بإخفائها.`,
        `**ماذا تصبح الصيغ؟** هل تبقى حيّة، أم لا تُحفظ إلا آخر نتيجة؟ غيّروا كمية وانظروا.`,
        `**كيف نغادر؟** هل يمكنكم استرجاع الأسطر المُدخلة بعد ذلك في ملف مقروء؟`,
      ], after: [
        `**أجروا التجربة بأسماء من الخيال.** عشرون سطراً تكفي. ضعوا «الزبون 1» مكان الأسماء، وأصفاراً مكان الأرقام، واحتفظوا بالحالات الغريبة. ستتعلّمون الشيء نفسه، ولن تُكشف معلومات أحد.`,
      ] },
      { heading: 'التطبيق ليس الجدول على شاشة صغيرة', body: [
        `الفخّ الأكثر شيوعاً هو نسخ الجدول كما هو. أربعون عموداً، وعدسة مكبّرة، وسائق يمرّر إصبعه جانباً تحت المطر.`,
        `كان الجدول مريحاً لأن شخصاً واحداً كان يقوم بكل المهن في الملف نفسه. أما التطبيق فيعرف من يفتحه. **اختاروا شخصاً، وانظروا ماذا يبقى من الأعمدة الـ12.**`,
      ], visual: 'roles', after: [
        `في المثال المركّب يرى المكلّف بالحجز 7 أعمدة من 12، ويُعفى من 12 − 7 = 5. ويرى السائق 6، أي 12 − 6 = 6 أعمدة أقلّ. ويرى المسيّر 4، أي 12 − 4 = 8 أعمدة أقلّ. لم يضِع أي عمود: كلها في التطبيق، لكنها لم تعد كلها في اليد نفسها.`,
        `**ما لا يجب نسخه:** الجدول نفسه، والأعمدة الموضوعة «تحسّباً»، والأسطر الفارغة المستعملة للفصل، والمجاميع المكتوبة وسط البيانات، والأعمدة الثلاثة التي تقول الشيء نفسه، والاختصارات التي لا يفهمها إلا شخص واحد.`,
      ] },
      { heading: 'ثلاثة أشخاص وثلاث شاشات', body: [
        `الشاشة الجيّدة تجيب عن سؤال. فاكتبوا السؤال أولاً.`,
      ], preOrdered: [
        `**المكلّف بالحجز: «هل أستطيع أن أقول نعم الآن على الهاتف؟»** يوم سبت، وكمية، وجواب. والباقي يأتي بعد نعم. وهو يعمل في المكتب على حاسوب.`,
        `**السائق: «إلى أين أذهب، وبماذا؟»** العنوان، والرقم الذي يتصل به، وقائمة ما يحمّله، ثم زر كبير: «تمّ التسليم». وعند العودة: كم كرسياً رجع. وإذا كان يمرّ بأماكن لا شبكة فيها فيجب أن تتحمّل الشاشة ذلك: انظروا [التطبيق دون اتصال والمزامنة](${L.offline}).`,
        `**المسيّر: «ماذا سيحدث يوم السبت، وأين الخلل؟»** الكميات الخارجة، والتخفيضات الممنوحة، وما لم يرجع. ثلاث دقائق في الصباح دون فتح أي بطاقة.`,
      ], after: [
        `**ويب أم أندرويد؟** ابدؤوا بالويب في الغالب: يُفتح على حاسوب المكتب وعلى الهواتف دون تثبيت شيء. أما تطبيق أندرويد فله مبرّره للسائق إذا كان يعمل دون شبكة أو يلتقط صوراً كثيرة. والفرق مشروح في [إنشاء تطبيق ويب](${L.web}).`,
      ] },
      { heading: 'اكسل يبقى في مكانه الصحيح', body: [
        `تفشل مشاريع كثيرة بسبب خوف بسيط: «سيأخذون منّي اكسل». فقولوها في اليوم الأول: لا.`,
      ], list: [
        `**زر «تصدير» على كل قائمة.** بالمرشّحات المختارة في تلك اللحظة، في ملف اكسل حقيقي، بتواريخ حقيقية.`,
        `**اكسل للتفكير.** مقارنة موسمين، ومحاكاة شراء خيام، وتحضير اجتماع. وهو في ذلك أفضل من معظم التطبيقات.`,
        `**التطبيق للقرار والذاكرة.** حجز، وحالة، وإرجاع: حقيقة واحدة.`,
        `**اتجاه واحد.** تخرج البيانات إلى اكسل. ولا نعمل داخل الملف المصدَّر ثم نعيد نسخه، وإلا عاد «v7_final(2)».`,
        `**الاستثناء: ملف يأتي من الخارج.** قائمة أسعار مورّد أو قائمة من قاعة. يجب أن يعرف التطبيق كيف يقرؤه ويراجعه: انظروا [استيراد ملف اكسل كل أسبوع دون إفساد شيء](${L.importer}).`,
      ], after: [
        `**اختبار بسيط تكتبونه في طلبكم:** «أستطيع استرجاع كل بياناتي بصيغة مقروءة دون أن أطلب شيئاً من أحد.» وإذا كان الجواب لا، فقد غيّرتم الجهة التي ترتبطون بها، ولم تكسبوا حرّية.`,
      ] },
      { heading: 'هل يستطيع الذكاء الاصطناعي قراءة مصنّفي وبناء التطبيق؟', body: [
        `نعم في جزء، وهي مساعدة حقيقية. ولا في الجزء الآخر، وهو الجزء المهمّ.`,
        `**ما يفعله جيّداً.** إعداد قائمة الأوراق والأعمدة. وشرح صيغة من ثلاثة أسطر في جملة. واكتشاف الخانة التي حلّ فيها رقم محلّ حساب. وقراءة ماكرو قديم وقول ما يفعله. ورسم شاشة أولى يمكن نقدها.`,
        `**ما لا يستطيع معرفته.** لماذا «+2». وماذا يعني الأصفر عندكم. ولماذا توجد Feuil3. ولمن لم نعد نؤجّر، وبسبب أي حكاية. سيقترح تفسيراً معقولاً بالثقة نفسها كما لو كان يعرف. وهذا أخطر من الصمت.`,
      ], preOrdered: [
        `**أعطوه البنية، لا الزبائن.** تكفي نسخة بأسماء من الخيال.`,
        `**اطلبوا منه أسئلة، لا أجوبة.** «اكتب قائمة بكل ما لا تفهمه في هذا المصنّف.» وهذا جدول أعمال ممتاز للساعة مع المؤلّف.`,
        `**تحقّقوا بحالاتكم العشر.** فهي لا تنبهر بشاشة جميلة.`,
      ], after: [
        `بين شاشة أولى مولَّدة وأداة يفتحها عشرة أشخاص كل صباح، تبقى الصلاحيات والنسخ الاحتياطية والتحديثات وشخص يجيب. وهذا الطريق موصوف في [إنشاء تطبيق بالذكاء الاصطناعي](${L.ia}).`,
      ] },
      { heading: 'فترة عمل مزدوجة، نقارن فيها كل مساء', body: [
        `لا يجب أن يطلب منكم أحد إغلاق الملف يوم خميس وفتح التطبيق يوم السبت. فخلال فترة يعيش الاثنان جنباً إلى جنب.`,
      ], preOrdered: [
        `**ننظّف البيانات ونحمّلها.** تكرارات، وتواريخ مكتوبة بثلاث طرق، وزبائن بلا رقم. وهذا عمل مستقلّ موصوف في [نقل بيانات اكسل](${L.reprise}).`,
        `**نقرّر أيهما المرجع.** في البداية الملف، والتطبيق يتبعه.`,
        `**كل مساء نقارن ثلاثة أعداد:** حجوزات اليوم، والكراسي الموعودة للسبت القادم، والعرابين المسجّلة. العدد نفسه في الجهتين، وإلا بحثنا عن السبب في المساء نفسه.`,
        `**نكتب كل فرق.** وكثيراً ما يكون الملف هو المخطئ. وهذا خبر جيّد، ويجب أن يراه الفريق.`,
        `**نعكس الأدوار.** حين تختفي الفروق يصبح التطبيق هو المرجع، ويصبح الملف أرشيفاً للقراءة فقط.`,
      ], after: [
        `**اختاروا الوقت المناسب.** لا في أسبوع الأعراس الكبيرة. وأبقوا مؤلّف الملف قريباً من الفريق: فهو من سيتعرّف في ثانية على عدد مستحيل. وإذا كانت أداتكم الحالية برنامجاً قديماً لا مصنّفاً، فانظروا [الانتقال من برنامج تسيير قديم](${L.vieux}).`,
      ] },
      { heading: 'النسخة الأولى، مع دليل لكل خطوة', body: [
        `لا تترجموا المصنّف كله دفعة واحدة. خذوا الورقة التي تؤلم أكثر، وتقدّموا. تنتهي الخطوة حين يستطيع أحد أفراد الفريق أن يُريها، لا حين تكون «جاهزة تقريباً».`,
      ], preOrdered: [
        `**امتلأ القاموس.** الدليل: شخص لم يفتح الملف قطّ يستطيع أن يقول ماذا يعني الأصفر.`,
        `**العتاد والزبائن في التطبيق.** الدليل: عدد البطاقات هو عدد أسطر الملف بعد تنظيفه.`,
        `**يمكن حجز يوم سبت.** الدليل: شخصان يطلبان آخر الكراسي في الوقت نفسه، ولا يحصل عليها إلا واحد.`,
        `**الحالات العشر ناجحة.** الدليل: عشر نتائج متطابقة بالوحدة.`,
        `**الصلاحيات موضوعة.** الدليل: ندخل بصفة سائق ونبحث عن التخفيض، فلا نجده، ولا حتى في الملف المصدَّر.`,
        `**السائق يسلّم بهاتفه.** الدليل: جولة حقيقية دون أي اتصال بالمكتب لقراءة سطر.`,
        `**زر «إغلاق الأسبوع» يحلّ محلّ الماكرو.** الدليل: ينقر أحدهم مرّتين عمداً، ولا يفسد شيء.`,
        `**التصدير يعمل.** الدليل: يجد مؤلّف الملف أرقامه في اكسل، فيبتسم.`,
      ], after: [
        `**يمكن التوقّف بعد الخطوة الثالثة** وقد حُلّت مشكلة السبت. والباقي يأتي حين يكون مفيداً.`,
      ] },
      { heading: 'ملف من صفحة واحدة تحضّرونه', body: [
        `سؤال «كم يكلّف تحويل ملف اكسل عندي إلى تطبيق؟» لا جواب جدّياً عنه دون هذا. ومع هذا الملف تستطيع ثلاث شركات أن تجيبكم عن الشيء نفسه.`,
      ], preOrdered: [
        `**الملف نفسه،** بأسماء من الخيال، وبكل أوراقه، ومنها Feuil3.`,
        `**القاموس،** مملوءاً بألوانكم وأرقامكم السحرية وأعمدتكم المخفية والماكرو عندكم.`,
        `**عشر حالات،** مع النتيجة الصحيحة.`,
        `**من يفتحه:** كم شخصاً، وأي مهنة، وعلى أي جهاز، بشبكة أو دونها.`,
        `**من يجب ألا يرى ماذا،** بجمل بسيطة.`,
        `**آخر خطأ جسيم،** في خمسة أسطر.`,
        `**البرامج الأخرى المطلوب ربطها:** المحاسبة، ونقطة البيع، والموقع. والطريقة في [ربط برنامج موجود](${L.api}).`,
        `**ما يجب أن يستمرّ خروجه في اكسل،** ولمن.`,
        `**ما لا تريدون تغييره.** هناك دائماً شيء، ومن الأفضل قوله.`,
      ] },
      { heading: 'أفضل الشركات من أجل تحويل ملف اكسل إلى تطبيق في الجزائر', body: [
        `هذه الصفحة لا ترتّب أحداً. تعطيكم قوائم تذكر مصادرها، ثم الأسئلة نفسها للجميع.`,
      ], list: [
        `**أين تبحثون عن فريق:** [تطوير البرمجيات حسب الطلب في الجزائر](${L.surMesure})، و[شركات المعلوماتية](${L.info})، و[الشركات التي تبني خدمات SaaS](${L.saas})، و[منصّات العثور على مستقلّ](${L.freelance})، و[كل قوائمنا عن التقنية الجزائرية](${L.tech}).`,
        `**أين تبحثون عن منتج جاهز:** [برامج المخزون ونقطة البيع](${L.stock}) و[برامج ERP](${L.erp}). انظروا فيها قبل أن تطلبوا البناء. فإذا كان أحدها يعرف مهنتكم من قبل فسيوفّر عليكم مشروعاً.`,
        `**مستقلّ أم شركة؟** المصنّف البسيط والفريق الصغير يناسبهما مستقلّ جيّد. وحين يعتمد عليه عدّة أشخاص كل يوم، اسألوا من يجيب حين يكون ذلك الشخص في عطلة هو أيضاً.`,
      ], after: [
        `هذه سبعة أسئلة تُطرح على كل شركة، ومنها شركتنا.`,
      ], ordered: [
        `**«هل فتحتم كل الأوراق؟»** اسألوا عمّا في الورقة الأخيرة.`,
        `**«ماذا يعني الأصفر؟»** إذا لم يسألكم أحد عنه فلم يقرأه أحد.`,
        `**«كيف تثبتون أن الحسابات هي نفسها؟»** حالاتكم العشر، تُعاد أمامكم.`,
        `**«ماذا يحدث إذا أخذ شخصان آخر الكراسي في الوقت نفسه؟»** اطلبوا رؤية ذلك بهاتفين.`,
        `**«هل يستطيع السائق رؤية التخفيض إذا بحث جيّداً؟»** يجب أن يتحدّث الجواب عن الخادم، لا عن الشاشة.`,
        `**«هل أستطيع استرجاع كل شيء في اكسل، وباسم من الشيفرة والحسابات؟»** نعم، وباسمكم، كتابةً.`,
        `**«في أي حالة تقولون لي أن أحتفظ بملفي؟»** الشركة الجيّدة لديها جواب دقيق.`,
      ] },
      { heading: 'شركة Symloop: نقرأ المصنّف قبل أن نكتب الشيفرة', body: [
        `شركة Symloop شركة برمجيات في الجزائر العاصمة وسطيف. سلّمت أكثر من 100 مشروع. تبني برامج حسب الطلب وتطبيقات iOS وأندرويد ومنصّات ويب وخدمات SaaS وأنظمة ذكاء اصطناعي.`,
        `وهذا ما تستلمونه معنا.`,
      ], list: [
        `**نطاق مكتوب قبل البدء:** قاموس ملفكم، وشاشات كل مهنة، وما يبقى في اكسل، وما يُترك جانباً.`,
        `**عرض كل أسبوعين،** بحالاتكم أنتم.`,
        `**الشيفرة والحسابات باسمكم.** وتبقى قواعدكم لكم.`,
        `**تقييم 5.0 على Clutch،** يمكنكم قراءته بأنفسكم.`,
        `**ذكاء اصطناعي خاص إذا احتجتم إليه،** على خوادمكم أو في أوروبا. مثلاً للعثور على حجز بطرح السؤال كما تتكلّمون.`,
      ], after: [
        `اطّلعوا على عملنا في [تطوير البرمجيات](${L.soft}) و[تطبيقات الجوّال](${L.mobile}) و[أنظمة الذكاء الاصطناعي](${L.ai}). أو [حدّثونا عن مصنّفكم](${L.contact}): كم ورقة، وكم شخصاً، وما السؤال الذي يطرحه الجميع على مؤلّفه. وإذا كان من الأفضل أن يبقى كما هو قلنا لكم ذلك.`,
      ] },
      { heading: 'أسئلة شائعة', faq: [
        { q: 'كيف أقوم بتحويل ملف اكسل إلى تطبيق؟', a: `ابدؤوا بقراءته مع الشخص الذي بناه: الألوان والصيغ والأعمدة المخفية والماكرو. واكتبوا ماذا يصبح كل شيء. ثم اختاروا أخفّ طريقة تغطّي حاجاتكم: مصنّف مشترك، أو أداة دون برمجة، أو منتج جاهز، أو تطبيق حسب الطلب. وأخيراً تحقّقوا بعشر حالات قديمة.` },
        { q: 'هل يمكن تحويل ملف اكسل إلى تطبيق مجاناً؟', a: `للتجربة نعم. فمصنّف مشترك على الإنترنت أو أداة دون برمجة يسمحان برؤية شاشات دون تطوير شيء. تحقّقوا ممّا تسمح به النسخة المجانية من عدد الأشخاص والأسطر. وارفعوا نسخة بأسماء من الخيال، لا ملفكم الحقيقي.` },
        { q: 'كيف أحوّل جدول اكسل إلى تطبيق ويب؟', a: `تصبح كل ورقة قائمة لها شاشتها، وكل عمود حقلاً، وكل صيغة قاعدة على الخادم. ويُفتح التطبيق في متصفّح، بحساب لكل شخص. ويُستعمل الجدول الأصلي مخطّطاً ومجموعة اختبار، ولا يُعرض كما هو.` },
        { q: 'كيف يتمّ تحويل ملف اكسل إلى تطبيق أندرويد؟', a: `لا تضعوا الجدول داخل الهاتف. اختاروا مهنة، مثل السائق، وابنوا شاشته بخمس معلومات أو ست. وقد تناسبكم أداة مثل AppSheet إذا كانت الورقة مرتّبة. أما الماكرو فلا يُنفَّذ في اكسل على أندرويد.` },
        { q: 'هل يمكن تحويل ملف اكسل إلى برنامج exe؟', a: `هناك أدوات تغلّف مصنّفاً داخل برنامج ويندوز. تحصلون على نافذة أنظف، لكن الملف يبقى في الداخل، لمستعمل واحد في كل مرّة. اسألوا هل يجب أن يبقى اكسل مثبّتاً. وملف .exe لا يُفتح على أندرويد ولا على آيفون. ولمشاركة العمل يناسبكم تطبيق ويب أكثر.` },
        { q: 'ماذا يصبح ماكرو VBA الذي لدي؟', a: `يصبح كل واحد زرّاً معه تأكيد ومراجعة وأثر. ولا تُنسخ شيفرة VBA: نقرأ ما تفعله ثم نعيد كتابة القاعدة. احتفظوا بالماكرو القديم لمقارنة النتائج في الفترة التي تعمل فيها الأداتان جنباً إلى جنب.` },
        { q: 'أيهما أختار: Google Sheets مع AppSheet أم Power Apps؟', a: `انظروا أولاً أين توجد ملفاتكم وحساباتكم: AppSheet تابع لـGoogle، وPower Apps تابعة لمايكروسوفت. وكلاهما يناسب بيانات مرتّبة وقواعد بسيطة. واقرؤوا حدودهما في عدد الأسطر وفي التغييرات المتزامنة قبل أن تأتمنوهما على مخزون.` },
        { q: 'هل ملف اكسل عندي كبير أكثر من اللازم؟', a: `تقبل ورقة اكسل 1 048 576 سطراً حسب مايكروسوفت، ويصل مصنّف Google Sheets إلى 20 مليون خانة حسب Google. وستزعجكم قبل ذلك بكثير أشياء أخرى: البطء، والنسخ، وعدد من ينتظرون. فالحجم ليس هو من يقرّر، بل عدد القرّاء.` },
        { q: 'هل يكفي عمود مخفي أو ورقة محمية؟', a: `لتجنّب حركة خاطئة نعم. ولحفظ سرّ لا. تكتب مايكروسوفت أن حماية الورقة ليست ميزة أمان. فإذا كان شخص لا يجب أن يرى معلومة فلا تعطوه الملف الذي يحويها. وفي التطبيق لا يرسلها الخادم إليه.` },
        { q: 'هل يستطيع الذكاء الاصطناعي تحويل ملف اكسل إلى تطبيق؟', a: `يستطيع إعداد قائمة الأوراق وشرح الصيغ ورسم شاشات أولى. ولا يستطيع أن يخمّن لماذا تضيف صيغة 2، ولا ماذا يعني سطر أصفر عندكم. استعملوه لتحضير الأسئلة، ثم تحقّقوا من كل قاعدة مع الشخص الذي يعرف الملف.` },
        { q: 'هل يمكننا الاستمرار في استعمال اكسل بعد ذلك؟', a: `نعم. اطلبوا زر تصدير على كل قائمة، بتواريخ حقيقية وأعداد حقيقية. ويبقى اكسل ممتازاً للتحليل والمحاكاة. أما التطبيق فيحفظ النسخة الوحيدة المعتمدة للحجوزات والحالات والصلاحيات.` },
        { q: 'ما أفضل شركة من أجل تحويل ملف اكسل إلى تطبيق في الجزائر؟', a: `الشركة التي تفتح كل الأوراق، وتسأل عن معنى ألوانكم، وتعيد حالاتكم العشر أمامكم، وتضع الشيفرة باسمكم. قارنوا بين ثلاث شركات بالأسئلة السبعة في هذه الصفحة. وشركة Symloop، في الجزائر العاصمة وسطيف، تجيب عن الأسئلة نفسها.` },
      ] },
    ],
    pullQuotes: [
      { after: 1, text: 'وراء كل لون قرار اتّخذه شخص ذات يوم.' },
      { after: 12, text: 'آخر الكراسي لا تخرج إلا مرّة واحدة.' },
    ],
    cta: { eyebrow: 'من مصنّفكم إلى تطبيقكم', title: 'ماذا يعني الأصفر في ملفكم؟', body: 'احكوا لنا عن لون أو صيغة أو زر لا يجرؤ أحد على لمسه، ومنه ننطلق. Symloop، شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. نطاق مكتوب قبل البدء، وعرض كل أسبوعين، والشيفرة والحسابات باسمكم.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: '/blog/developpement-logiciel-metier-algerie-2027-regles-exceptions-application-metier-sur-mesure/', kind: 'المهنة', name: 'تطوير برنامج خاص بمهنتك: القواعد والاستثناءات' },
      { href: L.reprise, kind: 'البيانات', name: 'نقل بيانات اكسل: التنظيف والتكرارات والانتقال' },
      { href: L.gestion, kind: 'الاختيار', name: 'إنشاء برنامج تسيير حين لا يعود اكسل كافياً' },
      { href: L.importer, kind: 'الاستيراد', name: 'استيراد ملف اكسل كل أسبوع دون إفساد شيء' },
      { href: L.nocode, kind: 'دون برمجة', name: 'تطبيق دون برمجة: ما يصمد وأين الجدار' },
      { href: L.web, kind: 'الويب', name: 'إنشاء تطبيق ويب: الحسابات والأدوار والبيانات' },
      { href: L.roles, kind: 'الصلاحيات', name: 'الأدوار والصلاحيات وسجلّ التدقيق: من يرى ماذا' },
    ] },
  },
};

const KEYWORDS = "transformer un fichier excel en application, transformer un fichier excel en application web, transformer un fichier excel en application android, transformer un tableau excel en application, transformer un tableau excel en application web, convertir un fichier excel en application, convertir excel en exe, transformer excel en logiciel, créer une application avec excel, créer une application à partir d'un fichier excel, transformer excel en application gratuit, application excel vba, macro excel sur android, remplacer un fichier excel par un logiciel, google sheets en application, appsheet excel, appsheet algérie, power apps excel, limite power apps excel, colonne masquée excel sécurité, protection feuille excel, tri excel qui mélange les lignes, plusieurs personnes sur un fichier excel, double réservation excel, logiciel de location de matériel, formule excel en règle de gestion, développement logiciel sur mesure Algérie, meilleure entreprise pour transformer un fichier excel en application Algérie, société développement logiciel Alger, qui peut transformer mon fichier excel en application, turn an excel file into an app, convert excel to web app, excel to web app, excel to android app, convert excel to exe, spreadsheet to app, excel to app Algeria, best company to turn an excel file into an app in Algeria, تحويل ملف اكسل إلى تطبيق, تحويل ملف اكسل إلى برنامج, تحويل ملف اكسل إلى تطبيق اندرويد, تحويل ملف اكسل إلى تطبيق ويب, تحويل اكسل إلى exe, تحويل جدول اكسل إلى تطبيق, عمل برنامج من ملف اكسل, تحويل ملف اكسل إلى تطبيق مجانا, أفضل شركة تحويل ملف اكسل إلى تطبيق في الجزائر";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}

export async function getStaticProps({ locale }) {
  return { props: { ...(await serverSideTranslations(locale, ['common'])) } };
}
