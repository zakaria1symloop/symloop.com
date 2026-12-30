import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/creer-une-application-avec-ia-algerie-2027-mobile-claude-prototype-a-application-en-service.mjs';

const SLUG = 'creer-une-application-avec-ia-algerie-2027-mobile-claude-prototype-a-application-en-service';
const FIGURES = ['pont', 'iceberg', 'deuxtel'];
const DATE = '2026-12-02';
const I = (x) => '⁦' + x + '⁩';

const L = {
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  topapp: '/top-entreprises-developpement-application-algerie/',
  topia: '/top-entreprises-ia-algerie/',
  guide: '/blog/comment-choisir-son-agence-de-developpement-en-algerie-guide-2027/',
  publier: '/blog/comment-publier-une-application-algerie-2027-google-play-app-store-compte-au-nom-de-l-entreprise-tests-revue-refus-huit-semaines/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  roles: '/blog/roles-droits-journal-d-audit-application-algerie-2027-qui-voit-quoi-qui-modifie-quoi-qui-a-change-ce-prix-acces-par-agence-approbations/',
  reprendre: '/blog/mon-application-bloquee-chez-un-developpeur-disparu-reprendre-projet-algerie-2027/',
  site: '/blog/creer-un-site-internet-avec-ia-algerie-2027-outil-gratuit-ou-agence-ce-que-vous-obtenez/',
};
// official documentation read on 2 December 2026
const X = {
  artifacts: 'https://support.claude.com/en/articles/9487310-what-are-artifacts-and-how-do-i-use-them',
  code: 'https://code.claude.com/docs/en/security',
  apikey: 'https://developer.android.com/privacy-and-security/risks/insecure-api-usage',
  offline: 'https://developer.android.com/topic/architecture/data-layer/offline-first',
  apple: 'https://developer.apple.com/app-store/review/guidelines/',
  play: 'https://support.google.com/googleplay/android-developer/answer/13327111',
};

const CONTENT = {
  fr: {
    kind: 'Application et IA · Algérie · 2027', title: "Créer une application avec IA en Algérie (2027) : du prototype fait avec Claude à l'application en service",
    dek: "Créer une application avec IA donne en un week-end un prototype qui marche sur votre téléphone. Voici où passe la ligne entre ce prototype et une application qui reçoit les données et les commandes de vos clients, les contrôles à faire vous-même cette semaine, et les trois suites possibles : continuer seul, faire reprendre, reconstruire le cœur.",
    publishedAt: 'Décembre 2026', readTime: '11 min de lecture', author: 'Symloop', about: ['Créer une application avec IA', 'Créer une application mobile avec IA', 'Créer une application avec Claude', 'Application Android avec IA', 'Vibe coding', 'Algérie 2027'],
    intro: [
      "**Créer une application avec IA peut tenir dans un week-end ; la confier à dix vrais clients est un autre travail.** Vous avez décrit votre idée à Claude, à ChatGPT ou à un constructeur d'applications, l'écran s'est affiché, et il marche sur votre téléphone. Votre associé est convaincu, votre famille aussi. Puis les dix premiers clients arrivent.",
      "Ce guide est pour le fondateur ou le gérant qui en est là, en Algérie, avec un budget et une envie d'ouvrir. L'IA vaut la peine d'être utilisée et votre prototype a de la valeur : c'est la meilleure description de projet que vous aurez jamais. Il reste à savoir ce qui lui manque, et qui doit le construire.",
    ],
    sections: [
      { heading: 'Le lundi des dix clients', body: [
        "Voici une journée construite, sans personnage réel, qui réunit ce que la démonstration ne montre pas. Vous envoyez le lien à dix clients à huit heures.",
      ], preOrdered: [
        "**Le premier** s'inscrit, commande, vous félicite. C'était votre démonstration.",
        "**Le troisième** oublie son mot de passe. Aucun écran n'existe pour cela.",
        "**Le quatrième** modifie le numéro dans le lien de sa commande et lit l'adresse d'une autre cliente.",
        "**Le sixième et le septième** prennent le même créneau de dix heures. Les deux reçoivent « confirmé ».",
        "**Le huitième** perd le réseau dans l'ascenseur, appuie trois fois, et reçoit trois livraisons.",
        "**Le neuvième** change de téléphone. Son historique était dans l'ancien.",
        "**Le dixième** signale une erreur. Vous demandez une correction à l'IA à midi ; à midi dix, les commandes du matin ne s'affichent plus.",
      ], after: [
        "Aucun de ces problèmes ne vient d'un mauvais écran. Ils viennent de ce qu'il y a dessous, et personne ne l'avait demandé, parce que pour une personne sur un téléphone, il n'y a rien dessous.",
      ] },
      { heading: 'La ligne passe par ce que les gens vous confient', body: [
        "La différence entre un prototype et une application n'est ni le nombre d'écrans, ni l'outil qui a écrit le code. **Elle passe au moment où quelqu'un d'autre vous confie quelque chose** : un nom, un numéro, une commande, un créneau. Choisissez au-dessus de la figure qui se sert de la vôtre.",
      ], visual: 'pont', after: [
        "**Un pont de carton n'est pas un mauvais pont.** C'est une maquette, et une maquette sert à décider. Il devient dangereux le jour où l'on y fait passer des gens sans avoir rien changé.",
        "**Une seule question suffit pour vous situer :** si tout disparaissait cette nuit, qui seriez-vous obligé d'appeler demain ? Si la réponse est « personne », restez en carton aussi longtemps qu'il vous plaira.",
      ] },
      { heading: "Ce que l'IA accélère vraiment", body: [
        "Le **vibe coding**, c'est décrire ce que l'on veut, laisser l'IA écrire le code, puis juger au résultat sans lire ce code. Pour certaines choses, c'est une méthode remarquable, et une équipe de développement aurait tort de s'en priver.",
      ], list: [
        "**Voir l'idée.** Un écran qu'on touche met fin à des semaines de réunions. Vous savez en une heure si le parcours tient debout.",
        "**Essayer trois versions.** Refaire une page ne coûte presque plus d'effort ; on peut donc jeter sans regret.",
        "**Parler le même langage.** Votre équipe commente un bouton réel plutôt qu'un paragraphe.",
        "**Écrire ce qui est connu.** Formulaires, listes, textes, conversions, premiers essais automatiques : la partie que tous les projets partagent.",
        "**Trouver les cas oubliés.** Demandez à l'IA : « quelles situations cette application ne prévoit-elle pas ? ». Sa liste est souvent utile.",
      ], after: [
        "**Créer une application avec Claude, concrètement.** D'après l'aide officielle, Claude produit des « artifacts », dont de petites applications, qui peuvent garder des données d'une session à l'autre. Le stockage y est [personnel ou partagé ; dans le second cas, tout le monde voit et utilise les mêmes données](" + X.artifacts + "), et c'est celui qui construit qui choisit. Vérifiez donc lequel vous avez choisi avant d'y écrire un vrai numéro de téléphone.",
        "**La responsabilité reste humaine.** La documentation de Claude Code, l'outil de programmation d'Anthropic, l'écrit en une phrase : [il vous revient de relire le code et les commandes proposés](" + X.code + "). Si personne chez vous ne peut relire, la question n'est pas « quel outil ? » mais « qui relit ? ».",
      ] },
      { heading: 'Les huit parties que personne ne voit dans la démo', body: [
        "Elles ne se montrent pas en réunion. Elles se voient seulement quand elles manquent.",
      ], list: [
        "**La connexion, et qui voit quoi.** Un mot de passe oublié, un employé qui part, un client qui ne doit lire que ses commandes. Le contrôle se fait sur le serveur, pas en cachant un bouton. Voir [rôles et droits](" + L.roles + ").",
        "**Les données gardées.** Où sont-elles, dans quel compte, et quelqu'un a-t-il déjà remis en place une sauvegarde ? Une sauvegarde jamais restaurée est une supposition.",
        "**Les clés hors de l'application.** La documentation Android prévient qu'une clé fixe placée dans une application peut en être extraite, et que, pour un service d'IA payant, il serait [assez facile de la voler et de faire grimper la dette du développeur](" + X.apikey + "). Les secrets vivent sur un serveur.",
        "**Le travail sans réseau.** Une application prévue pour cela doit, selon Google, [rester utilisable sans réseau fiable](" + X.offline + "). Ce n'est pas une option qu'on ajoute à la fin : voir [application hors ligne et synchronisation](" + L.horsligne + ").",
        "**Deux personnes à la fois.** Le dernier créneau, le dernier article, la même fiche ouverte à deux. Il faut un seul gagnant et un perdant prévenu.",
        "**Les mises à jour qui ne cassent rien.** Une version d'essai à part, les anciennes données reprises, un retour arrière possible.",
        "**Les comptes au nom de l'entreprise.** Stores, hébergement, nom de domaine, dépôt de code, service d'envoi de messages. Au nom de la société, pas du cousin qui a aidé.",
        "**Quelqu'un qui comprend.** Le jour où cela casse, l'IA peut proposer une correction ; il faut une personne capable de dire si elle est bonne.",
      ], visual: 'iceberg', after: [
        "**Lisez la figure comme une commande, pas comme une note.** Les blocs vides sont le travail qui reste, et vous pouvez le décrire mot pour mot à une équipe.",
      ] },
      { heading: 'Le test des deux téléphones', body: [
        "Vous n'avez pas besoin de lire du code pour savoir où vous en êtes. Il vous faut deux téléphones, deux comptes inventés et un quart d'heure. Choisissez un test au-dessus de la figure, faites-le, notez ce qui se passe.",
      ], visual: 'deuxtel', after: [
        "**Filmez l'écran.** Une vidéo d'un test qui échoue explique le problème à un ingénieur mieux qu'un long message.",
        "**Un test réussi ne prouve pas tout.** Il prouve que ce chemin-là est fermé. Une personne de métier en essaiera d'autres. En revanche, un test qui échoue suffit pour attendre avant d'ouvrir.",
      ] },
      { heading: 'Que faire de votre prototype cette semaine', body: [
        "Sept contrôles concrets, un par jour. N'utilisez que des données inventées : ni vrai client, ni vrai numéro.",
      ], preOrdered: [
        "**Les cinq tests.** Faites-les tous avec deux téléphones, dont un petit et ancien. Écrivez le résultat à côté de chacun.",
        "**L'adresse des données.** Demandez à l'outil : « où sont enregistrées les données, dans quel compte, ouvert avec quelle adresse e-mail ? ». Puis connectez-vous à ce compte. Si vous n'y arrivez pas, les données ne sont pas encore à vous.",
        "**La perte volontaire.** Effacez une fiche d'essai et essayez de la retrouver depuis une sauvegarde. Chronométrez.",
        "**Les clés.** Demandez : « quelles clés, quels mots de passe et quels accès sont écrits dans le code de l'application ? ». Une clé qui a circulé se remplace, elle ne se cache pas.",
        "**Le code chez vous.** Exportez-le vers un dépôt au nom de l'entreprise, avec une adresse de l'entreprise. Si l'outil ne le permet pas, mieux vaut l'apprendre cette semaine.",
        "**L'arabe et le pouce.** Passez l'application en arabe, agrandissez les caractères du téléphone, tenez-la d'une main dehors. Ce qui se coupe se note.",
        "**La correction du vendredi.** Demandez une petite modification, puis rouvrez les anciennes commandes d'essai. Sont-elles toujours là, toujours justes ?",
      ], after: [
        "À la fin de la semaine, vous avez une page : ce qui passe, ce qui échoue, ce que personne ne sait. Cette page vaut plus que n'importe quel avis sur « l'IA ».",
      ] },
      { heading: 'Application Android ou iPhone : ce que les stores demanderont', body: [
        "Un prototype s'ouvre par un lien. Une application Android créée avec IA, ou son équivalent iPhone, passe par une revue, et la revue ne demande pas qui a écrit le code. Elle demande si l'application est complète.",
      ], list: [
        "**Complète et allumée.** Apple demande une version finale, un compte de démonstration si l'on doit se connecter, et un serveur en marche pendant l'examen ([règles 2.1](" + X.apple + ")).",
        "**Plus qu'un site emballé.** Les mêmes règles demandent des fonctions qui la distinguent d'un site web remballé (4.2).",
        "**Envoyée par vous.** Apple écrit qu'une application issue d'un modèle commercial ou d'un service de génération est refusée, sauf si elle est envoyée directement par celui qui en fournit le contenu (4.2.6). Votre compte, votre nom.",
        "**Un compte qu'on peut supprimer.** Apple le demande dans l'application ; Google Play demande [un chemin dans l'application et un lien web](" + X.play + ") pour supprimer le compte et ses données.",
      ], after: [
        "Le reste, comptes, tests, calendrier et refus possibles, est dans [comment publier une application sur Google Play et l'App Store](" + L.publier + "). Ouvrez les comptes de l'entreprise avant de terminer l'application : leur vérification ne dépend pas de vous.",
      ] },
      { heading: 'Trois suites possibles, et comment choisir', body: [
        "Votre page de la semaine suffit presque toujours à trancher. Aucune des trois suites n'est un échec.",
      ], preOrdered: [
        "**Continuer seul.** Un outil interne, quelques collègues, aucune donnée personnelle, rien qui bloque l'entreprise si cela s'arrête une journée. Gardez le code dans votre dépôt, faites une sauvegarde, désignez un responsable. N'appelez personne.",
        "**Faire relire et reprendre.** Le parcours est bon, les premiers clients sont prêts, une partie des tests passe. Une équipe lit le code, dit ce qui se garde, ferme les accès, installe sauvegardes, versions et comptes à votre nom, puis devient responsable de la suite.",
        "**Reconstruire le cœur, garder les écrans.** Les commandes, les droits ou l'argent reposent sur une base que personne ne sait expliquer. On refait ce qui ne se voit pas, proprement, et on remet dessus les écrans que vos clients ont déjà compris. C'est souvent moins long qu'une réparation sans fin.",
      ], after: [
        "**Le signe qui départage les deux dernières :** demandez à l'équipe d'expliquer, sur votre code, le trajet d'une commande, du bouton jusqu'à la sauvegarde. Si elle peut le raconter, on reprend. Si elle doit deviner, on reconstruit. Et si l'application est bloquée chez quelqu'un d'autre, voyez [reprendre un projet](" + L.reprendre + ").",
      ] },
      { heading: 'Le prototype est votre meilleur cahier des charges', body: [
        "Quelle que soit la suite, ne le jetez pas. Un texte dit ce que vous voulez ; un prototype montre ce que vous avez déjà choisi, refusé et corrigé. Voici ce que vous remettez à l'ingénieur.",
      ], list: [
        "**Le lien**, et deux comptes d'essai qui fonctionnent.",
        "**Vos demandes à l'IA**, dans l'ordre. Elles racontent l'idée mieux qu'un compte rendu de réunion.",
        "**Ce que vous avez jeté**, et pourquoi : cela évite de le reconstruire.",
        "**Ce que cinq personnes ont fait** devant l'écran : où elles ont hésité, ce qu'elles ont cherché.",
        "**Les règles qui ne se voient pas :** qui a le droit d'annuler, ce qui se passe en cas de retard, qui touche l'argent.",
        "**Votre page de la semaine**, avec les vidéos des tests.",
      ], after: [
        "Une bonne équipe garde vos mots, vos écrans et votre ordre de passage. Elle change ce qui est dessous, et vous montre régulièrement que le dessus n'a pas bougé.",
      ] },
      { heading: 'Les meilleures entreprises pour reprendre ou développer une application en Algérie', body: [
        "**Il n'existe pas de classement officiel, et cette page ne classe personne.** Pour partir d'une liste sourcée, ouvrez [les entreprises de développement d'application](" + L.topapp + ") et [les entreprises d'IA](" + L.topia + ") en Algérie. Voici comment reconnaître une bonne équipe quand on arrive avec un prototype :",
      ], list: [
        "**Elle l'essaie avant de parler.** Elle ouvre votre lien avec deux comptes et vous dit ce qu'elle a vu.",
        "**Elle dit ce qu'elle garde.** Une équipe qui jette tout sans lire, ou qui garde tout sans lire, n'a pas lu.",
        "**Elle utilise l'IA et relit.** Demandez qui relit, et comment une erreur est attrapée avant vos clients.",
        "**Elle sait raconter le trajet d'une commande**, dans des mots que vous comprenez.",
        "**Elle écrit le périmètre**, et met le code, les données et les comptes à votre nom dès le premier jour.",
        "**Elle prévoit l'après :** qui répond, comment une mise à jour se fait, comment vous partez si vous voulez partir.",
      ], after: [
        "Pour comparer plusieurs équipes, suivez [comment choisir son agence de développement](" + L.guide + ").",
        "**Symloop construit ce qui vient après le prototype.** Société de logiciel à Alger et à Sétif, elle a livré plus de 100 projets et construit des logiciels sur mesure, des [applications iOS et Android](" + L.mobile + "), des plateformes web, des SaaS et des [systèmes d'IA](" + L.ai + "), y compris des modèles de langage privés, installés chez vous ou hébergés en Europe. Le périmètre est écrit avant de commencer, le code et les comptes sont au nom du client, une démo a lieu toutes les deux semaines, et Symloop est notée 5,0 sur Clutch. [Décrivez votre prototype, un ingénieur vous répond](" + L.contact + ").",
      ] },
      { heading: 'Questions fréquentes', body: [], faq: [
        { q: 'Peut-on créer une application mobile avec IA sans savoir programmer ?', a: "Oui, pour un prototype ou un petit outil interne. Pour une application qui reçoit les données et les commandes de clients, il faut en plus des droits vérifiés, des sauvegardes essayées, des comptes à votre nom et une personne qui comprend le code." },
        { q: 'Comment créer une application avec Claude ?', a: "Décrivez l'usage, les personnes et un seul parcours complet, puis corrigez écran par écran. Claude peut produire de petites applications qui gardent des données, en stockage personnel ou partagé ; vérifiez lequel est utilisé, et exportez le code chez vous avant d'aller plus loin." },
        { q: 'Peut-on publier sur Google Play une application Android créée avec IA ?', a: "La revue regarde l'application, pas l'auteur du code. Il faut un compte développeur, une application complète, une politique de confidentialité, et, si l'on peut créer un compte, un moyen de le supprimer. Publiez-la depuis le compte de votre entreprise." },
        { q: "Qu'est-ce que le vibe coding, et peut-on s'y fier ?", a: "C'est décrire ce que l'on veut et laisser l'IA écrire le code, en jugeant au résultat. On peut s'y fier pour essayer une idée. Dès que d'autres personnes vous confient leurs données, quelqu'un doit relire et répondre de ce code." },
        { q: "Faut-il jeter le prototype pour faire la vraie application ?", a: "Non. Gardez-le comme description du projet : ses écrans, son ordre, ses textes. Selon l'état de ce qui est dessous, une équipe le reprend ou reconstruit le cœur en gardant les écrans." },
        { q: 'Quelle entreprise choisir en Algérie pour reprendre une application faite avec IA ?', a: "Il n'existe pas de classement officiel. Choisissez celle qui essaie votre prototype avec deux comptes, dit ce qu'elle garde et pourquoi, écrit le périmètre et met le code à votre nom. Symloop, à Alger et à Sétif, a livré plus de 100 projets : décrivez votre prototype, un ingénieur vous répond." },
      ] },
    ],
    pullQuotes: [
      { after: 1, text: "La ligne passe au moment où quelqu'un d'autre vous confie quelque chose." },
      { after: 8, text: "Un prototype montre ce que vous avez déjà choisi, refusé et corrigé." },
    ],
    cta: { eyebrow: 'Votre prototype marche, vos clients arrivent', title: 'Décrivez votre prototype, un ingénieur vous répond', body: "Le lien, deux comptes d'essai, ce qui passe et ce qui échoue : cela suffit pour commencer. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit, code et comptes à votre nom, une démo toutes les deux semaines." },
    related: { label: 'À lire aussi', items: [
      { href: L.mobile, kind: 'Services', name: 'Applications iOS et Android' },
      { href: L.ai, kind: 'Services', name: "Systèmes d'IA et modèles privés" },
      { href: L.guide, kind: 'Guide', name: 'Choisir son agence de développement' },
      { href: L.publier, kind: 'Stores', name: 'Publier une application' },
      { href: L.horsligne, kind: 'Réseau', name: 'Application hors ligne et synchronisation' },
      { href: L.site, kind: 'Site web', name: 'Créer un site internet avec IA' },
      { href: L.topapp, kind: 'Liste', name: "Entreprises de développement d'application" },
      { href: L.contact, kind: 'Contact', name: 'Décrire votre prototype' },
      { href: '/blog/creer-un-jeu-mobile-algerie-2027-prototype-moteur-niveaux-scores-triche-tests-lancement-stores/', kind: 'Jeu mobile', name: 'Créer un jeu mobile : prototype, moteur, niveaux, scores et triche, stores' },
    ] },
  },
  en: {
    kind: 'Apps and AI · Algeria · 2027', title: 'Build an app with AI in Algeria (2027): from the prototype made with Claude to the app in service',
    dek: 'Build an app with AI in Algeria and a weekend gives you a prototype that works on your phone. Here is where the line runs between that prototype and an application that takes your customers’ data and orders, the checks you can run yourself this week, and the three ways forward: continue alone, have it taken over, rebuild the core.',
    publishedAt: 'December 2026', readTime: '11 min read', author: 'Symloop', about: ['Build an app with AI in Algeria', 'Build a mobile app with AI', 'Build an app with Claude', 'Android app with AI', 'Vibe coding', 'Algeria 2027'],
    intro: [
      '**Build an app with AI in Algeria and it may take one weekend; handing it to ten real customers is another job.** You described your idea to Claude, to ChatGPT or to an app builder, the screen appeared, and it works on your phone. Your partner is convinced, your family too. Then the first ten customers arrive.',
      'This guide is for the founder or manager who has reached that point, in Algeria, with a budget and a wish to open. AI is worth using and your prototype has value: it is the best project description you will ever have. What remains is to know what it lacks, and who should build it.',
    ],
    sections: [
      { heading: 'The Monday of the ten customers', body: [
        'Here is a constructed day, with no real person in it, that gathers what the demo does not show. You send the link to ten customers at eight o’clock.',
      ], preOrdered: [
        '**The first** signs up, orders, congratulates you. That was your demo.',
        '**The third** forgets the password. No screen exists for that.',
        '**The fourth** changes the number in the link of an order and reads another customer’s address.',
        '**The sixth and the seventh** take the same ten o’clock slot. Both receive “confirmed”.',
        '**The eighth** loses the network in the lift, presses three times, and receives three deliveries.',
        '**The ninth** changes phones. The history was in the old one.',
        '**The tenth** reports an error. You ask the AI for a fix at noon; at ten past, the morning’s orders no longer show.',
      ], after: [
        'None of these problems comes from a bad screen. They come from what lies underneath, and nobody had asked for it, because for one person on one phone there is nothing underneath.',
      ] },
      { heading: 'The line runs through what people entrust to you', body: [
        'The difference between a prototype and an application is neither the number of screens nor the tool that wrote the code. **It comes the moment someone else entrusts something to you**: a name, a number, an order, a time slot. Choose above the figure who uses yours.',
      ], visual: 'pont', after: [
        '**A cardboard bridge is not a bad bridge.** It is a model, and a model is for deciding. It becomes dangerous the day people are sent across it with nothing changed.',
        '**One question is enough to place yourself:** if everything disappeared tonight, whom would you have to call tomorrow? If the answer is “nobody”, stay with cardboard as long as you like.',
      ] },
      { heading: 'What AI really speeds up', body: [
        '**Vibe coding** means describing what you want, letting the AI write the code, then judging by the result without reading that code. For some things it is a remarkable method, and a development team would be wrong to do without it.',
      ], list: [
        '**Seeing the idea.** A screen you can touch ends weeks of meetings. In an hour you know whether the journey stands up.',
        '**Trying three versions.** Redoing a page takes almost no effort; so you can throw away without regret.',
        '**Speaking the same language.** Your team comments on a real button instead of a paragraph.',
        '**Writing what is known.** Forms, lists, texts, conversions, first automatic tests: the part every project shares.',
        '**Finding forgotten cases.** Ask the AI: “which situations does this app not foresee?”. Its list is often useful.',
      ], after: [
        '**Building an app with Claude, in practice.** According to the official help, Claude produces “artifacts”, including small apps, which can keep data from one session to the next. Storage there is [personal or shared; in the second case, everyone sees and works with the same data](' + X.artifacts + '), and whoever builds it chooses. So check which one you chose before writing a real phone number in it.',
        '**Responsibility stays human.** The documentation of Claude Code, Anthropic’s programming tool, says it in one sentence: [you are responsible for reviewing the proposed code and commands](' + X.code + '). If nobody on your side can review, the question is not “which tool?” but “who reviews?”.',
      ] },
      { heading: 'The eight parts nobody sees in the demo', body: [
        'They cannot be shown in a meeting. They are only seen when they are missing.',
      ], list: [
        '**Sign-in, and who sees what.** A forgotten password, an employee who leaves, a customer who must read only their own orders. The check happens on the server, not by hiding a button. See [roles and rights](' + L.roles + ').',
        '**The data kept.** Where is it, in which account, and has anyone ever put a backup back in place? A backup never restored is an assumption.',
        '**Keys outside the app.** The Android documentation warns that a static key placed in an app can be extracted from it, and that for a paid AI service it would be [relatively easy to steal it and run up the developer’s debt](' + X.apikey + '). Secrets live on a server.',
        '**Working without network.** An app designed for that must, according to Google, [remain usable without a reliable network connection](' + X.offline + '). It is not an option added at the end: see [offline app and synchronisation](' + L.horsligne + ').',
        '**Two people at once.** The last slot, the last item, the same record opened by two. There must be one winner and a loser who is told.',
        '**Updates that break nothing.** A separate test version, old data carried over, a way back.',
        '**Accounts in the company’s name.** Stores, hosting, domain name, code repository, messaging service. In the company’s name, not that of the cousin who helped.',
        '**Someone who understands.** The day it breaks, AI can propose a fix; a person must be able to say whether it is right.',
      ], visual: 'iceberg', after: [
        '**Read the figure as an order, not as a score.** The empty blocks are the work that remains, and you can describe it word for word to a team.',
      ] },
      { heading: 'The two-phones test', body: [
        'You do not need to read code to know where you stand. You need two phones, two invented accounts and a quarter of an hour. Choose a test above the figure, run it, write down what happens.',
      ], visual: 'deuxtel', after: [
        '**Film the screen.** A video of a failing test explains the problem to an engineer better than a long message.',
        '**A test that passes does not prove everything.** It proves that this road is closed. A professional will try others. A test that fails, on the other hand, is enough to wait before opening.',
      ] },
      { heading: 'What to do with your prototype this week', body: [
        'Seven concrete checks, one a day. Use invented data only: no real customer, no real number.',
      ], preOrdered: [
        '**The five tests.** Run them all with two phones, one of them small and old. Write the result next to each.',
        '**The address of the data.** Ask the tool: “where is the data stored, in which account, opened with which email address?”. Then sign in to that account. If you cannot, the data is not yours yet.',
        '**The deliberate loss.** Delete a test record and try to recover it from a backup. Time it.',
        '**The keys.** Ask: “which keys, passwords and accesses are written in the app’s code?”. A key that has circulated is replaced, not hidden.',
        '**The code at home.** Export it to a repository in the company’s name, with a company address. If the tool does not allow it, better to learn that this week.',
        '**Arabic and the thumb.** Switch the app to Arabic, enlarge the phone’s text, hold it in one hand outdoors. Whatever is cut off goes on the list.',
        '**The Friday fix.** Ask for a small change, then reopen the old test orders. Are they still there, still right?',
      ], after: [
        'At the end of the week you have one page: what passes, what fails, what nobody knows. That page is worth more than any opinion about “AI”.',
      ] },
      { heading: 'Android or iPhone app: what the stores will ask', body: [
        'A prototype opens through a link. An Android app built with AI, or its iPhone equivalent, goes through a review, and the review does not ask who wrote the code. It asks whether the app is complete.',
      ], list: [
        '**Complete and switched on.** Apple asks for a final version, a demo account if sign-in is needed, and a server running during the review ([guideline 2.1](' + X.apple + ')).',
        '**More than a wrapped website.** The same guidelines ask for features that lift it beyond a repackaged website (4.2).',
        '**Submitted by you.** Apple writes that an app made from a commercial template or an app generation service is rejected unless it is submitted directly by the provider of its content (4.2.6). Your account, your name.',
        '**An account that can be deleted.** Apple asks for it inside the app; Google Play asks for [a path in the app and a web link](' + X.play + ') to delete the account and its data.',
      ], after: [
        'The rest, accounts, tests, calendar and possible refusals, is in [how to publish an app on Google Play and the App Store](' + L.publier + '). Open the company’s accounts before finishing the app: their verification does not depend on you.',
      ] },
      { heading: 'Three ways forward, and how to choose', body: [
        'Your page of the week is almost always enough to decide. None of the three is a failure.',
      ], preOrdered: [
        '**Continue alone.** An internal tool, a few colleagues, no personal data, nothing that stops the company if it is down for a day. Keep the code in your repository, make a backup, name someone responsible. Call nobody.',
        '**Have it reviewed and taken over.** The journey is good, the first customers are ready, some of the tests pass. A team reads the code, says what stays, closes the accesses, sets up backups, versions and accounts in your name, then becomes responsible for what follows.',
        '**Rebuild the core, keep the screens.** Orders, rights or money rest on a base nobody can explain. What is not seen is built again, properly, and the screens your customers already understood go back on top. It is often shorter than an endless repair.',
      ], after: [
        '**The sign that separates the last two:** ask the team to explain, on your code, the journey of one order, from the button to the backup. If they can tell it, take over. If they have to guess, rebuild. And if the app is stuck with someone else, see [taking over a project](' + L.reprendre + ').',
      ] },
      { heading: 'The prototype is your best specification', body: [
        'Whichever way you go, do not throw it away. A text says what you want; a prototype shows what you have already chosen, refused and corrected. Here is what you hand to the engineer.',
      ], list: [
        '**The link**, and two test accounts that work.',
        '**Your requests to the AI**, in order. They tell the idea better than meeting minutes.',
        '**What you threw away**, and why: it avoids building it again.',
        '**What five people did** in front of the screen: where they hesitated, what they looked for.',
        '**The rules that cannot be seen:** who may cancel, what happens when there is a delay, who receives the money.',
        '**Your page of the week**, with the videos of the tests.',
      ], after: [
        'A good team keeps your words, your screens and your order of steps. It changes what is underneath, and shows you regularly that the top has not moved.',
      ] },
      { heading: 'The best companies to take over or develop an app in Algeria', body: [
        '**There is no official ranking, and this page ranks nobody.** To start from a sourced list, open [app development companies](' + L.topapp + ') and [AI companies](' + L.topia + ') in Algeria. Here is how to recognise a good team when you arrive with a prototype:',
      ], list: [
        '**It tries it before talking.** It opens your link with two accounts and tells you what it saw.',
        '**It says what it keeps.** A team that throws everything away without reading, or keeps everything without reading, has not read.',
        '**It uses AI and reviews.** Ask who reviews, and how a mistake is caught before your customers see it.',
        '**It can tell the journey of an order**, in words you understand.',
        '**It writes the scope**, and puts the code, the data and the accounts in your name from day one.',
        '**It plans for afterwards:** who answers, how an update is made, how you leave if you want to leave.',
      ], after: [
        'To compare several teams, follow [how to choose a development agency](' + L.guide + ').',
        '**Symloop builds what comes after the prototype.** A software company in Algiers and Sétif, it has delivered more than 100 projects and builds custom software, [iOS and Android apps](' + L.mobile + '), web platforms, SaaS and [AI systems](' + L.ai + '), including private language models, installed on your premises or hosted in Europe. The scope is written before starting, the code and the accounts are in the client’s name, a demo takes place every two weeks, and Symloop is rated 5.0 on Clutch. [Describe your prototype, an engineer answers you](' + L.contact + ').',
      ] },
      { heading: 'Frequently asked questions', body: [], faq: [
        { q: 'Can you build a mobile app with AI without knowing how to program?', a: 'Yes, for a prototype or a small internal tool. For an app that takes customers’ data and orders, you also need rights that are checked, backups that were tried, accounts in your name and a person who understands the code.' },
        { q: 'How do you build an app with Claude?', a: 'Describe the use, the people and a single complete journey, then correct screen by screen. Claude can produce small apps that keep data, in personal or shared storage; check which one is used, and export the code to your side before going further.' },
        { q: 'Can an Android app built with AI be published on Google Play?', a: 'The review looks at the app, not at who wrote the code. You need a developer account, a complete app, a privacy policy and, if users can create an account, a way to delete it. Publish it from your company’s account.' },
        { q: 'What is vibe coding, and can you rely on it?', a: 'It means describing what you want and letting the AI write the code, judging by the result. You can rely on it to try an idea. As soon as other people entrust their data to you, someone must review that code and answer for it.' },
        { q: 'Should the prototype be thrown away to make the real app?', a: 'No. Keep it as the description of the project: its screens, its order, its texts. Depending on the state of what is underneath, a team takes it over or rebuilds the core while keeping the screens.' },
        { q: 'Which company in Algeria should take over an app made with AI?', a: 'There is no official ranking. Choose the one that tries your prototype with two accounts, says what it keeps and why, writes the scope and puts the code in your name. Symloop, in Algiers and Sétif, has delivered more than 100 projects: describe your prototype, an engineer answers you.' },
      ] },
    ],
    pullQuotes: [
      { after: 1, text: 'The line comes the moment someone else entrusts something to you.' },
      { after: 8, text: 'A prototype shows what you have already chosen, refused and corrected.' },
    ],
    cta: { eyebrow: 'Your prototype works, your customers are coming', title: 'Describe your prototype, an engineer answers you', body: 'The link, two test accounts, what passes and what fails: that is enough to start. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. Written scope, code and accounts in your name, a demo every two weeks.' },
    related: { label: 'Further reading', items: [
      { href: L.mobile, kind: 'Services', name: 'iOS and Android apps' },
      { href: L.ai, kind: 'Services', name: 'AI systems and private models' },
      { href: L.guide, kind: 'Guide', name: 'Choosing a development agency' },
      { href: L.publier, kind: 'Stores', name: 'Publishing an app' },
      { href: L.horsligne, kind: 'Network', name: 'Offline app and synchronisation' },
      { href: L.site, kind: 'Website', name: 'Building a website with AI' },
      { href: L.topapp, kind: 'List', name: 'App development companies' },
      { href: L.contact, kind: 'Contact', name: 'Describe your prototype' },
      { href: '/blog/creer-un-jeu-mobile-algerie-2027-prototype-moteur-niveaux-scores-triche-tests-lancement-stores/', kind: 'Mobile game', name: 'Create a mobile game: prototype, engine, levels, scores and cheating, stores' },
    ] },
  },
  ar: {
    kind: 'التطبيقات والذكاء الاصطناعي · الجزائر · 2027', title: 'إنشاء تطبيق بالذكاء الاصطناعي في الجزائر (2027): من نموذج أولي مع Claude إلى تطبيق في الخدمة',
    dek: 'إنشاء تطبيق بالذكاء الاصطناعي في الجزائر يعطيك في نهاية أسبوع نموذجاً أولياً يعمل على هاتفك. إليك أين يمر الخط بين هذا النموذج وتطبيق يستقبل بيانات زبائنك وطلباتهم، وما تتحقق منه بنفسك هذا الأسبوع، والطرق الثلاث بعد ذلك: أن تواصل وحدك، أو تسلّمه لفريق، أو تعيد بناء قلبه.',
    publishedAt: 'ديسمبر 2026', readTime: '11 دقيقة قراءة', author: 'Symloop', about: ['إنشاء تطبيق بالذكاء الاصطناعي في الجزائر', 'إنشاء تطبيق هاتف بالذكاء الاصطناعي', 'إنشاء تطبيق مع Claude', 'تطبيق أندرويد بالذكاء الاصطناعي', 'Vibe coding', 'الجزائر 2027'],
    intro: [
      '**إنشاء تطبيق بالذكاء الاصطناعي في الجزائر قد لا يأخذ أكثر من نهاية أسبوع، أما وضعه بين أيدي عشرة زبائن حقيقيين فعمل آخر.** وصفت فكرتك لـ' + I('Claude') + ' أو ' + I('ChatGPT') + ' أو لأداة إنشاء تطبيقات، فظهرت الشاشة وعملت على هاتفك. اقتنع شريكك، واقتنعت عائلتك. ثم وصل أول عشرة زبائن.',
      'هذا الدليل للمؤسِّس أو المسيّر الذي وصل إلى هذه النقطة في الجزائر، ولديه ميزانية ورغبة في الانطلاق. الذكاء الاصطناعي يستحق الاستعمال، ولنموذجك الأولي قيمة: إنه أفضل وصف لمشروعك ستملكه يوماً. ويبقى أن تعرف ما ينقصه، ومن يجب أن يبنيه.',
    ],
    sections: [
      { heading: 'يوم الزبائن العشرة', body: [
        'هذا يوم افتراضي لا شخصية حقيقية فيه، يجمع ما لا يُظهره العرض. ترسل الرابط إلى عشرة زبائن في الثامنة صباحاً.',
      ], preOrdered: [
        '**الأول** يسجّل ويطلب ويهنئك. كان هذا عرضك.',
        '**الثالث** ينسى كلمة السر. ولا توجد شاشة لذلك.',
        '**الرابع** يغيّر الرقم في رابط طلبه فيقرأ عنوان زبونة أخرى.',
        '**السادس والسابع** يأخذان موعد العاشرة نفسه. وكلاهما يستلم «مؤكَّد».',
        '**الثامن** يفقد الشبكة في المصعد، فيضغط ثلاث مرات ويستلم ثلاث توصيلات.',
        '**التاسع** يغيّر هاتفه. وكان سجله في الهاتف القديم.',
        '**العاشر** يبلّغ عن خطأ. تطلب من الذكاء الاصطناعي تصحيحاً عند الظهر، وبعد عشر دقائق لا تعود طلبات الصباح ظاهرة.',
      ], after: [
        'لا شيء من هذه المشاكل سببه شاشة سيئة. سببها ما تحت الشاشة، ولم يطلبه أحد، لأن شخصاً واحداً على هاتف واحد لا يحتاج إلى شيء تحتها.',
      ] },
      { heading: 'الخط يمر بما يأتمنك عليه الناس', body: [
        'الفرق بين النموذج الأولي والتطبيق ليس عدد الشاشات ولا الأداة التي كتبت الكود. **إنه يبدأ لحظة يأتمنك شخص آخر على شيء**: اسم أو رقم أو طلب أو موعد. اختر فوق الشكل من يستعمل تطبيقك.',
      ], visual: 'pont', after: [
        '**جسر الكرتون ليس جسراً سيئاً.** إنه مجسَّم، والمجسَّم يساعد على القرار. ويصبح خطراً يوم يُمرَّر عليه الناس دون أن يتغير شيء.',
        '**سؤال واحد يكفي لتعرف موقعك:** لو اختفى كل شيء الليلة، بمن ستضطر إلى الاتصال غداً؟ إذا كان الجواب «لا أحد»، فابقَ مع الكرتون ما شئت.',
      ] },
      { heading: 'ما الذي يسرّعه الذكاء الاصطناعي فعلاً', body: [
        '**' + I('Vibe coding') + '** هو أن تصف ما تريد، وتترك الذكاء الاصطناعي يكتب الكود، ثم تحكم على النتيجة دون قراءة هذا الكود. وهي طريقة رائعة لبعض الأمور، ومن الخطأ أن يستغني عنها فريق تطوير.',
      ], list: [
        '**رؤية الفكرة.** شاشة تلمسها تنهي أسابيع من الاجتماعات. وفي ساعة تعرف هل المسار سليم.',
        '**تجربة ثلاث نسخ.** إعادة صفحة لم تعد تتطلب جهداً يُذكر، فيمكن أن ترمي دون ندم.',
        '**الحديث باللغة نفسها.** فريقك يعلّق على زر حقيقي بدل فقرة.',
        '**كتابة المعروف.** النماذج والقوائم والنصوص والتحويلات وأولى الاختبارات الآلية: الجزء المشترك بين كل المشاريع.',
        '**إيجاد الحالات المنسية.** اسأل الذكاء الاصطناعي: «ما الحالات التي لا يتوقعها هذا التطبيق؟». قائمته مفيدة في الغالب.',
      ], after: [
        '**إنشاء تطبيق مع ' + I('Claude') + ' عملياً.** حسب المساعدة الرسمية، ينتج ' + I('Claude') + ' ما يسمى ' + I('artifacts') + '، ومنها تطبيقات صغيرة يمكنها حفظ البيانات من جلسة إلى أخرى. والتخزين فيها [شخصي أو مشترك؛ وفي الحالة الثانية يرى الجميع البيانات نفسها ويعملون عليها](' + X.artifacts + ')، ومن يبني هو من يختار. فتحقّق مما اخترته قبل أن تكتب رقم هاتف حقيقياً.',
        '**المسؤولية تبقى للإنسان.** تقول وثائق ' + I('Claude Code') + '، أداة البرمجة من ' + I('Anthropic') + '، ذلك في جملة: [أنت المسؤول عن مراجعة الكود والأوامر المقترحة](' + X.code + '). وإذا لم يكن عندك من يراجع، فالسؤال ليس «أي أداة؟» بل «من يراجع؟».',
      ] },
      { heading: 'الأجزاء الثمانية التي لا يراها أحد في العرض', body: [
        'لا تُعرض في اجتماع. ولا تُرى إلا حين تغيب.',
      ], list: [
        '**الدخول، ومن يرى ماذا.** كلمة سر منسية، وموظف يغادر، وزبون يجب أن يقرأ طلباته وحدها. والتحقق يكون على الخادم، لا بإخفاء زر. انظر [الأدوار والصلاحيات](' + L.roles + ').',
        '**البيانات المحفوظة.** أين هي، وفي أي حساب، وهل أعاد أحد نسخة احتياطية إلى مكانها؟ النسخة التي لم تُسترجع قط مجرد افتراض.',
        '**المفاتيح خارج التطبيق.** تنبّه وثائق ' + I('Android') + ' إلى أن المفتاح الثابت الموضوع داخل تطبيق يمكن استخراجه منه، وأنه في خدمة ذكاء اصطناعي مدفوعة يكون [من السهل نسبياً سرقته ومراكمة الديون على المطوّر](' + X.apikey + '). مكان الأسرار هو الخادم.',
        '**العمل دون شبكة.** التطبيق المصمَّم لذلك يجب، حسب ' + I('Google') + '، أن [يبقى قابلاً للاستعمال دون شبكة موثوقة](' + X.offline + '). وهذا ليس خياراً يضاف في النهاية: انظر [تطبيق دون اتصال ومزامنة](' + L.horsligne + ').',
        '**شخصان في الوقت نفسه.** آخر موعد، وآخر سلعة، والبطاقة نفسها يفتحها اثنان. يجب أن يكون هناك فائز واحد، وخاسر يُبلَّغ.',
        '**تحديثات لا تكسر شيئاً.** نسخة تجريبية منفصلة، وبيانات قديمة منقولة، وإمكانية الرجوع.',
        '**حسابات باسم المؤسسة.** المتاجر والاستضافة واسم النطاق ومستودع الكود وخدمة الرسائل. باسم الشركة، لا باسم القريب الذي ساعد.',
        '**شخص يفهم.** يوم يتعطل التطبيق يستطيع الذكاء الاصطناعي أن يقترح تصحيحاً، ويجب أن يوجد من يقول هل هو صحيح.',
      ], visual: 'iceberg', after: [
        '**اقرأ الشكل كطلبية لا كعلامة.** الكتل الفارغة هي العمل الباقي، ويمكنك أن تصفه لفريق كلمة بكلمة.',
      ] },
      { heading: 'اختبار الهاتفين', body: [
        'لا تحتاج إلى قراءة الكود لتعرف أين أنت. تحتاج إلى هاتفين وحسابين مخترعين وربع ساعة. اختر اختباراً فوق الشكل، وقم به، وسجّل ما يحدث.',
      ], visual: 'deuxtel', after: [
        '**صوّر الشاشة.** فيديو لاختبار فاشل يشرح المشكلة لمهندس أفضل من رسالة طويلة.',
        '**الاختبار الناجح لا يثبت كل شيء.** إنه يثبت أن هذا الطريق مغلق. وسيجرّب المختص طرقاً أخرى. أما الاختبار الفاشل فيكفي لتنتظر قبل الفتح.',
      ] },
      { heading: 'ماذا تفعل بنموذجك الأولي هذا الأسبوع', body: [
        'سبع نقاط تحقّق ملموسة، واحدة كل يوم. استعمل بيانات مخترعة فقط: لا زبون حقيقياً ولا رقماً حقيقياً.',
      ], preOrdered: [
        '**الاختبارات الخمسة.** قم بها كلها بهاتفين، أحدهما صغير وقديم. واكتب النتيجة بجانب كل اختبار.',
        '**عنوان البيانات.** اسأل الأداة: «أين تُحفظ البيانات، وفي أي حساب، وبأي بريد إلكتروني فُتح؟». ثم ادخل إلى هذا الحساب. إذا لم تستطع فالبيانات ليست لك بعد.',
        '**الفقدان المتعمَّد.** احذف بطاقة تجريبية وحاول استرجاعها من نسخة احتياطية. واحسب الوقت.',
        '**المفاتيح.** اسأل: «ما المفاتيح وكلمات السر والصلاحيات المكتوبة في كود التطبيق؟». المفتاح الذي انتشر يُستبدل ولا يُخفى.',
        '**الكود عندك.** صدّره إلى مستودع باسم المؤسسة وببريد المؤسسة. وإذا لم تسمح الأداة بذلك، فالأفضل أن تعرف هذا الأسبوع.',
        '**العربية والإبهام.** حوّل التطبيق إلى العربية، وكبّر خط الهاتف، وأمسكه بيد واحدة في الخارج. وسجّل كل ما ينقطع.',
        '**تصحيح آخر الأسبوع.** اطلب تعديلاً صغيراً، ثم افتح الطلبات التجريبية القديمة. هل ما زالت موجودة وصحيحة؟',
      ], after: [
        'في نهاية الأسبوع تملك صفحة واحدة: ما ينجح، وما يفشل، وما لا يعرفه أحد. وهذه الصفحة أنفع من أي رأي في «الذكاء الاصطناعي».',
      ] },
      { heading: 'تطبيق أندرويد أو آيفون: ما ستطلبه المتاجر', body: [
        'النموذج الأولي يُفتح برابط. أما تطبيق ' + I('Android') + ' المنشأ بالذكاء الاصطناعي، أو مقابله على ' + I('iPhone') + '، فيمر بمراجعة، والمراجعة لا تسأل من كتب الكود. إنها تسأل هل التطبيق مكتمل.',
      ], list: [
        '**مكتمل ومشغَّل.** تطلب ' + I('Apple') + ' نسخة نهائية، وحساب تجربة إذا كان الدخول مطلوباً، وخادماً يعمل أثناء الفحص ([القاعدة ' + I('2.1') + '](' + X.apple + ')).',
        '**أكثر من موقع مغلَّف.** تطلب القواعد نفسها وظائف تميّزه عن موقع ويب أُعيد تغليفه (' + I('4.2') + ').',
        '**مرسَل منك.** تكتب ' + I('Apple') + ' أن التطبيق المنشأ من قالب تجاري أو من خدمة توليد تطبيقات يُرفض، إلا إذا أرسله مباشرة صاحب محتواه (' + I('4.2.6') + '). حسابك واسمك.',
        '**حساب يمكن حذفه.** تطلبه ' + I('Apple') + ' داخل التطبيق؛ وتطلب ' + I('Google Play') + ' [طريقاً داخل التطبيق ورابط ويب](' + X.play + ') لحذف الحساب وبياناته.',
      ], after: [
        'والباقي من حسابات واختبارات ورزنامة ورفض محتمل تجده في [كيف تنشر تطبيقاً على ' + I('Google Play') + ' و' + I('App Store') + '](' + L.publier + '). افتح حسابات المؤسسة قبل إنهاء التطبيق: فالتحقق منها لا يتوقف عليك.',
      ] },
      { heading: 'ثلاث طرق بعد ذلك، وكيف تختار', body: [
        'صفحة أسبوعك تكفي في الغالب لتقرّر. ولا واحدة من الطرق الثلاث فشل.',
      ], preOrdered: [
        '**أن تواصل وحدك.** أداة داخلية، وبضعة زملاء، ولا بيانات شخصية، ولا شيء يوقف المؤسسة لو تعطلت يوماً. احفظ الكود في مستودعك، واصنع نسخة احتياطية، وعيّن مسؤولاً. ولا تتصل بأحد.',
        '**أن يُراجَع ويتولاه فريق.** المسار جيد، وأول الزبائن جاهزون، وبعض الاختبارات ناجح. يقرأ الفريق الكود، ويقول ما يبقى، ويغلق المنافذ، ويضع النسخ الاحتياطية والإصدارات والحسابات باسمك، ثم يصبح مسؤولاً عما بعد ذلك.',
        '**أن يُعاد بناء القلب وتبقى الشاشات.** الطلبات أو الصلاحيات أو الأموال تقوم على أساس لا يستطيع أحد شرحه. يُعاد بناء ما لا يُرى كما ينبغي، وتوضع فوقه الشاشات التي فهمها زبائنك. وهذا في الغالب أقصر من إصلاح لا ينتهي.',
      ], after: [
        '**العلامة التي تفصل بين الأخيرتين:** اطلب من الفريق أن يشرح، على كودك أنت، مسار طلب واحد من الزر إلى النسخة الاحتياطية. إذا استطاع أن يرويه فليتولَّه. وإذا اضطر إلى التخمين فليُعد البناء. وإذا كان التطبيق محجوزاً عند شخص آخر، فانظر [استعادة مشروع](' + L.reprendre + ').',
      ] },
      { heading: 'النموذج الأولي أفضل دفتر شروط لديك', body: [
        'أياً كانت الطريق، لا ترمِه. النص يقول ما تريد، والنموذج الأولي يُظهر ما اخترته ورفضته وصحّحته. وهذا ما تسلّمه للمهندس.',
      ], list: [
        '**الرابط**، وحسابان تجريبيان يعملان.',
        '**طلباتك إلى الذكاء الاصطناعي** بالترتيب. فهي تروي الفكرة أفضل من محضر اجتماع.',
        '**ما رميته** ولماذا: هذا يجنّب بناءه من جديد.',
        '**ما فعله خمسة أشخاص** أمام الشاشة: أين ترددوا، وعمّ بحثوا.',
        '**القواعد التي لا تُرى:** من يحق له الإلغاء، وماذا يحدث عند التأخر، ومن يستلم المال.',
        '**صفحة أسبوعك** مع فيديوهات الاختبارات.',
      ], after: [
        'الفريق الجيد يحتفظ بكلماتك وشاشاتك وترتيب خطواتك. ويغيّر ما تحتها، ويُريك بانتظام أن ما فوقها لم يتحرك.',
      ] },
      { heading: 'أفضل الشركات لتولّي تطبيق أو تطويره في الجزائر', body: [
        '**لا يوجد ترتيب رسمي، وهذه الصفحة لا ترتّب أحداً.** وللانطلاق من قائمة بمصادر، افتح [شركات تطوير التطبيقات](' + L.topapp + ') و[شركات الذكاء الاصطناعي](' + L.topia + ') في الجزائر. وإليك كيف تعرف الفريق الجيد حين تأتي بنموذج أولي:',
      ], list: [
        '**يجرّبه قبل أن يتكلم.** يفتح رابطك بحسابين ويقول لك ما رآه.',
        '**يقول ما يحتفظ به.** من يرمي كل شيء دون قراءة، أو يحتفظ بكل شيء دون قراءة، لم يقرأ.',
        '**يستعمل الذكاء الاصطناعي ويراجع.** اسأل من يراجع، وكيف يُكتشف الخطأ قبل زبائنك.',
        '**يستطيع أن يروي مسار طلب**، بكلمات تفهمها.',
        '**يكتب النطاق**، ويضع الكود والبيانات والحسابات باسمك منذ اليوم الأول.',
        '**يفكر فيما بعد:** من يجيب، وكيف يتم التحديث، وكيف تغادر إن أردت.',
      ], after: [
        'ولمقارنة عدة فرق، اتبع [كيف تختار وكالة تطوير](' + L.guide + ').',
        '**تبني ' + I('Symloop') + ' ما يأتي بعد النموذج الأولي.** هي شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من ' + I('100') + ' مشروع، وتبني برمجيات على المقاس و[تطبيقات ' + I('iOS') + ' و' + I('Android') + '](' + L.mobile + ') ومنصات ويب و' + I('SaaS') + ' و[أنظمة ذكاء اصطناعي](' + L.ai + ')، ومنها نماذج لغوية خاصة تُثبَّت عندك أو تُستضاف في أوروبا. يُكتب النطاق قبل البداية، ويكون الكود والحسابات باسم الزبون، ويُقدَّم عرض كل أسبوعين، وتقييم ' + I('Symloop') + ' على ' + I('Clutch') + ' هو ' + I('5.0') + '. [صِف نموذجك الأولي، ويجيبك مهندس](' + L.contact + ').',
      ] },
      { heading: 'أسئلة متكررة', body: [], faq: [
        { q: 'هل يمكن إنشاء تطبيق هاتف بالذكاء الاصطناعي دون معرفة البرمجة؟', a: 'نعم، لنموذج أولي أو لأداة داخلية صغيرة. أما التطبيق الذي يستقبل بيانات الزبائن وطلباتهم فيحتاج أيضاً إلى صلاحيات متحقَّق منها، ونسخ احتياطية مجرَّبة، وحسابات باسمك، وشخص يفهم الكود.' },
        { q: 'كيف أنشئ تطبيقاً مع ' + I('Claude') + '؟', a: 'صِف الاستعمال والأشخاص ومساراً واحداً كاملاً، ثم صحّح شاشة بعد شاشة. يستطيع ' + I('Claude') + ' إنتاج تطبيقات صغيرة تحفظ البيانات في تخزين شخصي أو مشترك؛ فتحقّق أيهما مستعمل، وصدّر الكود إلى جهتك قبل المتابعة.' },
        { q: 'هل يمكن نشر تطبيق أندرويد منشأ بالذكاء الاصطناعي على ' + I('Google Play') + '؟', a: 'المراجعة تنظر إلى التطبيق لا إلى من كتب الكود. يلزم حساب مطوّر، وتطبيق مكتمل، وسياسة خصوصية، وإذا كان المستعمل يستطيع إنشاء حساب فيلزم طريق لحذفه. وانشره من حساب مؤسستك.' },
        { q: 'ما هو ' + I('vibe coding') + ' وهل يمكن الاعتماد عليه؟', a: 'هو أن تصف ما تريد وتترك الذكاء الاصطناعي يكتب الكود، وتحكم على النتيجة. يمكن الاعتماد عليه لتجربة فكرة. وما إن يأتمنك الآخرون على بياناتهم حتى يجب أن يراجع أحدٌ هذا الكود ويكون مسؤولاً عنه.' },
        { q: 'هل يجب رمي النموذج الأولي لصنع التطبيق الحقيقي؟', a: 'لا. احتفظ به كوصف للمشروع: شاشاته وترتيبه ونصوصه. وحسب حالة ما تحته، يتولاه فريق أو يعيد بناء قلبه مع الاحتفاظ بالشاشات.' },
        { q: 'أي شركة في الجزائر أختار لتولّي تطبيق صُنع بالذكاء الاصطناعي؟', a: 'لا يوجد ترتيب رسمي. اختر التي تجرّب نموذجك بحسابين، وتقول ما تحتفظ به ولماذا، وتكتب النطاق، وتضع الكود باسمك. و' + I('Symloop') + '، في الجزائر العاصمة وسطيف، سلّمت أكثر من ' + I('100') + ' مشروع: صِف نموذجك الأولي، ويجيبك مهندس.' },
      ] },
    ],
    pullQuotes: [
      { after: 1, text: 'الخط يبدأ لحظة يأتمنك شخص آخر على شيء.' },
      { after: 8, text: 'النموذج الأولي يُظهر ما اخترته ورفضته وصحّحته.' },
    ],
    cta: { eyebrow: 'نموذجك يعمل، وزبائنك قادمون', title: 'صِف نموذجك الأولي، ويجيبك مهندس', body: 'الرابط، وحسابان تجريبيان، وما ينجح وما يفشل: هذا يكفي للبداية. سلّمت ' + I('Symloop') + '، شركة البرمجيات في الجزائر العاصمة وسطيف، أكثر من ' + I('100') + ' مشروع. نطاق مكتوب، والكود والحسابات باسمك، وعرض كل أسبوعين.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.mobile, kind: 'خدمات', name: 'تطبيقات iOS وAndroid' },
      { href: L.ai, kind: 'خدمات', name: 'أنظمة الذكاء الاصطناعي والنماذج الخاصة' },
      { href: L.guide, kind: 'دليل', name: 'اختيار وكالة تطوير' },
      { href: L.publier, kind: 'المتاجر', name: 'نشر تطبيق' },
      { href: L.horsligne, kind: 'الشبكة', name: 'تطبيق دون اتصال ومزامنة' },
      { href: L.site, kind: 'موقع ويب', name: 'إنشاء موقع بالذكاء الاصطناعي' },
      { href: L.topapp, kind: 'قائمة', name: 'شركات تطوير التطبيقات' },
      { href: L.contact, kind: 'تواصل', name: 'صِف نموذجك الأولي' },
      { href: '/blog/creer-un-jeu-mobile-algerie-2027-prototype-moteur-niveaux-scores-triche-tests-lancement-stores/', kind: 'لعبة للهاتف', name: 'إنشاء لعبة للهاتف: النموذج الأولي، والمحرّك، والمستويات، والنتائج والغش، والمتاجر' },
    ] },
  },
};

const KEYWORDS = 'créer une application avec ia, créer une application avec ia en algérie, créer une application mobile avec ia, créer application android avec ia, créer une application avec claude, créer une application avec chatgpt, vibe coding, vibe coding algérie, prototype application ia, développement application mobile algérie, build an app with ai in algeria, build a mobile app with ai, build an app with claude, android app with ai, vibe coding algeria, إنشاء تطبيق بالذكاء الاصطناعي في الجزائر, إنشاء تطبيق بالذكاء الاصطناعي, إنشاء تطبيق أندرويد بالذكاء الاصطناعي, تطوير تطبيقات الجزائر';

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}
export async function getStaticProps({ locale }) { return { props: { ...(await serverSideTranslations(locale, ['common'])) } }; }
