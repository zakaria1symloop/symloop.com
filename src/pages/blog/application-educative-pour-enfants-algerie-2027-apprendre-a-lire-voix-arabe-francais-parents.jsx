import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/application-educative-pour-enfants-algerie-2027-apprendre-a-lire-voix-arabe-francais-parents.mjs';

const SLUG = 'application-educative-pour-enfants-algerie-2027-apprendre-a-lire-voix-arabe-francais-parents';
const FIGURES = ['lecteur', 'erreur', 'seance', 'contenu', 'porte'];
const DATE = '2026-12-29';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  apps: '/top-entreprises-developpement-application-algerie/',
  mobiles: '/entreprises-developpement-application-mobile-algerie/',
  sm: '/developpement-logiciel-sur-mesure-algerie/',
  educatifs: '/sites-educatifs-algeriens/',
  coursligne: '/cours-en-ligne-algerie/',
  jeux: '/jeux-video-algeriens/',
  scolaire: '/logiciels-gestion-scolaire-algerie/',
  darija: '/ia-darija-algerienne/',
  jeu: '/blog/creer-un-jeu-mobile-algerie-2027-prototype-moteur-niveaux-scores-triche-tests-lancement-stores/',
  formation: '/blog/comment-creer-une-plateforme-de-formation-en-ligne-algerie-2027-e-learning-paiement-acces-videos-protegees-quiz-certificat-suivi-des-eleves/',
  soutien: '/blog/creer-plateforme-cours-soutien-scolaire-algerie-2027-bac-cours-arabe-diaspora/',
  creche: '/blog/logiciel-creche-algerie-2027-inscriptions-pointage-mensualites-journal-parents-liste-d-attente/',
  quiz: '/blog/creer-un-quiz-en-ligne-algerie-2027-application-quiz-entreprise-salle-en-direct-jeu-concours/',
  maquette: '/blog/maquette-application-mobile-algerie-2027-ecrans-etats-oublies-arabe-sans-reseau-avant-le-code/',
  arfr: '/blog/application-en-arabe-et-en-francais-algerie-2027-droite-a-gauche-chiffres-dates-polices-traductions-darija-ce-qu-on-construit/',
  publier: '/blog/comment-publier-une-application-algerie-2027-google-play-app-store-compte-au-nom-de-l-entreprise-tests-revue-refus-huit-semaines/',
  monetiser: '/blog/monetiser-une-application-mobile-algerie-2027-comment-une-app-gagne-de-l-argent-six-modeles/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  mesure: '/blog/mesurer-qu-une-ia-marche-avant-la-production-algerie-2027-jeu-d-evaluation-taux-d-erreur-hallucinations-regressions-seuil-de-livraison/',
  cahier: '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/',
  recette: '/blog/cahier-de-recette-informatique-algerie-2027-exemple-rempli-tester-une-application-avant-de-signer/',
  acces: '/blog/accessibilite-site-web-application-mobile-algerie-2027-malvoyant-lecteur-d-ecran-contraste-tests/',
  regles: 'https://developer.apple.com/app-store/review/guidelines/',
  kids: 'https://developer.apple.com/kids/',
  familles: 'https://support.google.com/googleplay/android-developer/answer/9893335?hl=en',
  audience: 'https://support.google.com/googleplay/android-developer/answer/9867159?hl=en',
  epingle: 'https://support.google.com/android/answer/9455138?hl=en',
  guide: 'https://support.apple.com/en-us/111795',
  tts: 'https://developer.android.com/reference/android/speech/tts/TextToSpeech',
  cibles: 'https://support.google.com/accessibility/android/answer/7101858?hl=en',
  unicef: 'https://www.unicef.org/innocenti/reports/policy-guidance-ai-children',
  signaux: 'https://developer.android.com/google/play/age-signals/overview',
};

const CONTENT = {
  fr: {
    kind: 'Écoles, crèches, maisons d’édition, associations, enseignants · Apprendre avant de savoir lire · Algérie · 2027',
    title: 'Application éducative pour enfants en Algérie (2027) : la construire pour celui qui ne lit pas encore',
    dek: 'L’enfant tient la tablette et ne lit pas. Le parent décide et ne joue pas. Voici comment construire une application où l’un peut commencer sans aide, et où l’autre garde la main sur tout le reste.',
    publishedAt: 'Décembre 2026', readTime: '38 min de lecture', author: 'Symloop', about: ['Application éducative pour enfants', 'Application pour apprendre à lire', 'Application pour apprendre l’arabe aux enfants', 'Application d’histoires pour enfants', 'Contrôle parental', 'Porte parentale', 'Voix en arabe et en français', 'Application pour enfant'],
    intro: [
      `**Application éducative pour enfants : elle se construit pour trois personnes, l’enfant qui s’en sert et ne lit peut-être pas encore, le parent qui décide et veut savoir, et l’adulte qui prépare le contenu.** Elle fonctionne quand l’enfant peut commencer, se tromper et finir sans lire un mot, et quand tout ce qui touche à l’argent, aux liens et aux données reste derrière une porte pour adultes.`,
      `Cette page est écrite pour une personne qui veut créer une telle application : une école ou une crèche, une maison d’édition jeunesse, un enseignant ou un orthophoniste qui a une méthode, une association, ou quelqu’un, en Algérie ou ailleurs, qui veut transmettre l’arabe à des enfants. Vous n’avez pas besoin de savoir coder.`,
      `**Vous êtes parent et vous cherchez une application à mettre entre les mains d’un enfant ?** La partie « Vous êtes parent » est pour vous. Elle tient en cinq minutes, et elle ne nomme aucun produit.`,
      `**Deux précisions, une seule fois.** L’école, l’enfant, les vingt éléments, la suite d’activités et tous les comptes de cette page sont des exemples construits, pas des mesures. Les pages officielles citées ont été lues le 29 décembre 2026 : elles peuvent changer.`,
    ],
    sections: [
      { heading: 'Tout le monde a approuvé, sauf celui qui tient la tablette', body: [
        `La scène est construite pour l’exemple. Dans le bureau d’une école, on présente une belle application aux adultes. Il y a un menu, un texte de bienvenue, un écran « Choisissez votre niveau ». Chacun lit, sourit, approuve.`,
        `Puis on donne la tablette à une enfant de cinq ans. Elle regarde l’écran entier. Une seule chose bouge : une bannière, en bas. Elle appuie dessus, et la voilà dans une boutique.`,
      ], after: [
        `**Personne n’a eu tort. L’application a été approuvée par les seules personnes de la pièce qui savaient lire.**`,
        `Toute la page part de là. La personne qui se sert de l’application ne peut pas la lire. La personne qui la choisit ne s’en sert pas. Il faut construire pour les deux, et donner la dernière validation à la première.`,
      ] },
      { heading: 'La réponse courte, avant de dessiner un écran', body: [
        `Une bonne application pour enfant tient en six phrases. Gardez-les à côté de vous pendant tout le projet.`,
      ], list: [
        `**La voix est l’interface.** Chaque consigne se dit, et se réécoute avec un bouton toujours identique.`,
        `**Une erreur est un moment de la leçon.** Elle n’est ni une punition, ni une impasse.`,
        `**La fin est dessinée.** L’application sait s’arrêter, et elle s’arrête entre deux activités.`,
        `**Une porte pour les adultes.** L’argent, les liens, les réglages et les données sont derrière.`,
        `**Le parent reçoit des faits.** « Douze lettres reconnues, le ع est à revoir », et pas une note pour comparer les enfants.`,
        `**Le moins de données possible.** Un surnom, une tranche d’âge, sur l’appareil.`,
      ], after: [
        `**Et une surprise pour qui commence : une grande part du travail n’est pas du code, c’est du contenu.** Des lettres, des mots, des voix, des dessins, chacun relu par une personne. Un exemple chiffré vous attend plus bas.`,
        `Des sujets voisins ont déjà leur page, et nous ne les répétons pas : [créer un jeu mobile](${L.jeu}), [une plateforme de formation en ligne](${L.formation}), [une plateforme de soutien scolaire](${L.soutien}), [un logiciel de crèche](${L.creche}) et [un quiz en ligne](${L.quiz}).`,
      ] },
      { heading: 'Vous êtes parent : sept choses à regarder en cinq minutes', body: [
        `Installez l’application, asseyez-vous à côté de l’enfant, et ne dites rien pendant la première minute. Puis regardez ces sept points.`,
      ], preOrdered: [
        `**Le premier geste.** L’enfant peut-il lancer une activité sans que vous lisiez pour lui ?`,
        `**La voix.** Dit-elle clairement ce qu’il faut faire ? Peut-on la réécouter ?`,
        `**L’erreur.** Trompez-vous exprès. L’application aide-t-elle, ou se contente-t-elle de sonner ?`,
        `**La sortie.** Appuyez sur tout ce qui brille. Arrivez-vous dans une boutique, une publicité ou un site ?`,
        `**La fin.** L’activité se termine-t-elle, ou la suivante démarre-t-elle seule, encore et encore ?`,
        `**Ce qu’elle demande.** Un nom complet, une photo, une position ? Demandez-vous à quoi cela sert.`,
        `**Ce qu’elle vous dit.** Trouvez la page des parents. Vous apprend-elle quelque chose de précis ?`,
      ], after: [
        `**Votre téléphone sait déjà garder l’enfant dans une seule application.** Sur Android, on peut épingler l’écran d’une application, et demander le code pour en sortir ([la page](${L.epingle})). Sur iPhone et iPad, l’Accès guidé limite l’appareil à une seule application, avec une durée si vous le voulez ([la page](${L.guide})). Lisez la page d’Apple avant de l’activer : elle précise aussi ce qui n’est pas disponible pendant une session, comme les appels d’urgence.`,
        `Un contrôle parental règle l’appareil. Il ne remplace ni votre présence, ni le choix de l’application. Pour l’âge, la durée ou une inquiétude, parlez-en à l’enseignant ou au médecin de l’enfant.`,
      ] },
      { heading: 'Trois personnes autour d’un écran', body: [
        `Avant toute liste de fonctions, écrivez une ligne pour chacune. Ce qu’elle fait, et ce qu’elle ne doit jamais avoir à faire.`,
      ], list: [
        `**L’enfant.** Il écoute, touche, se trompe, recommence. Il ne lit pas, ne tape rien, ne règle rien, n’achète rien.`,
        `**Le parent.** Il choisit, règle la durée, regarde ce qui a été travaillé. Il n’a pas à jouer pour comprendre.`,
        `**L’adulte qui prépare le contenu.** Il ajoute une lettre, une voix, une histoire, et relit. Il n’a pas à appeler l’équipe technique pour corriger un mot.`,
      ], after: [
        `Dans une école, une quatrième personne s’ajoute : l’enseignant devant sa classe. Elle a sa partie plus bas.`,
        `**Quand deux de ces personnes partagent le même écran, l’une des deux est perdue.** L’enfant et le parent ont donc deux espaces séparés, avec une porte entre les deux.`,
      ] },
      { heading: 'Qui peut se servir de cet écran sans aide ?', body: [
        `Prenons une application construite pour l’exemple, avec vingt éléments : un texte de bienvenue, une consigne parlée, une petite croix, un bouton d’achat. Trois personnes l’ouvrent. La première ne lit pas encore, la deuxième lit des mots courts, la troisième lit des phrases.`,
        `**Choisissez un lecteur,** et regardez ce que devient la liste.`,
      ], visual: 'lecteur', after: [
        `Pour l’enfant qui ne lit pas encore, 6 éléments sur 20 s’utilisent sans aide, et 9 demandent un adulte. Pour celui qui lit des mots courts : 9 et 6. Pour celui qui lit des phrases : 14 et 1. Le dernier élément qui résiste est une croix trop petite pour un doigt, et lire n’y change rien.`,
        `**Cinq éléments ne changent jamais de camp :** la date de naissance, les réglages, le lien vers un site, l’achat et l’effacement des progrès. Même un enfant qui lit très bien n’a pas à les trouver sur son chemin.`,
        `Nous disons « lecteur » et non « âge ». Une application pour enfant de 3, 5 ou 8 ans se règle d’abord sur ce que l’enfant sait lire et sur ce que sa main sait faire. L’âge est une indication utile pour les magasins d’applications. Il ne décrit pas l’enfant qui est devant vous.`,
        `**Faites cet exercice avec vos propres écrans,** avant de payer un seul dessin définitif. Une [maquette](${L.maquette}) suffit : une ligne par élément, et trois colonnes.`,
      ] },
      { heading: 'La voix est l’interface', body: [
        `Un menu est une page à lire. Pour une personne qui ne lit pas, le menu est une voix et quelques images. Cela change la façon de dessiner chaque écran.`,
      ], preOrdered: [
        `**La consigne se dit dès l’ouverture de l’écran.** Une phrase, un verbe, une chose à faire. « Touche le bâ. »`,
        `**Un bouton pour réécouter,** avec la même image, à la même place, sur tous les écrans.`,
        `**La voix s’arrête quand l’enfant touche l’écran.** Il a compris, on ne lui répète pas la phrase.`,
        `**L’image dit la même chose que la voix.** Une oreille dessinée pour écouter, une main pour toucher.`,
        `**Le silence est permis.** Si rien ne se passe, la consigne revient une fois, doucement. Puis elle attend.`,
        `**Le texte reste visible, en petit,** pour l’adulte assis à côté. Il peut ainsi lire la consigne et la reformuler.`,
      ], after: [
        `La documentation de Google Play conseille, pour les 5 ans et moins, de soutenir ceux qui ne lisent pas, avec peu de dépendance au texte et de grandes icônes ([la page](${L.audience})). Celle d’Apple suggère d’ajouter une voix aux portes parentales, pour dire à un enfant qui ne lit pas encore d’appeler son parent ([la page](${L.kids})).`,
        `**Un essai simple : coupez le son, puis cachez le texte.** L’écran doit encore dire où toucher.`,
      ] },
      { heading: 'Une voix enregistrée, ou une voix de synthèse ?', body: [
        `Les deux existent, et elles n’ont pas le même travail.`,
      ], list: [
        `**Pour les lettres, les sons et les premiers mots : une personne enregistre, un enseignant réécoute.** L’enfant va répéter ce qu’il entend. Un son approximatif s’apprend aussi.`,
        `**Pour un texte qui change tout le temps : la voix de synthèse peut dépanner.** Un prénom, un message d’un parent, une phrase nouvelle.`,
        `**Sur Android, la voix de synthèse dépend du téléphone.** L’application peut demander si une langue y est disponible, et la réponse peut être que des données manquent ou que la langue n’est pas prise en charge ([la page](${L.tts})). La voix peut donc manquer, ou changer d’un appareil à l’autre.`,
      ], after: [
        `**Choisissez ensuite la langue, et dites-la.** Arabe standard, darija, français, tamazight : chacune est un choix possible, avec une voix par langue et sans mélange dans la même phrase. Écrivez sur la page de présentation ce que l’enfant entendra. Un parent qui attend l’arabe standard et entend la darija aura une mauvaise surprise, et l’inverse est vrai aussi.`,
        `Une façon de faire qui se défend : la lettre et le mot en arabe standard, l’encouragement dans la langue de la maison. Demandez à votre enseignant, puis tenez-vous-y.`,
        `**Pour l’enregistrement,** gardez la même personne, la même pièce et la même distance du micro. Donnez à chaque fichier un nom clair, « lettre-ba-son », avant d’en avoir trois cents.`,
      ] },
      { heading: 'La main de l’enfant', body: [
        `Un petit doigt peut arriver de côté, rester posé, et venir avec trois autres. L’écran doit s’y attendre.`,
      ], list: [
        `**De grandes cibles, bien séparées.** Google conseille au moins 48 dp sur Android, une unité qui ne dépend pas de l’écran ([la page](${L.cibles})). C’est un minimum général, qui n’est pas écrit pour les enfants : partez de plus grand, et essayez.`,
        `**Un seul geste par écran.** On touche, ou on fait glisser. Pas de double appui, pas d’appui long caché.`,
        `**Une paume posée sur le bord ne fait rien.** Aucun bouton n’est collé au bas de l’écran.`,
        `**Un glisser qui pardonne.** L’image lâchée près de la bonne place s’y pose. Lâchée ailleurs, elle revient sans bruit d’échec.`,
        `**Quatre doigts en même temps.** L’application garde le premier et oublie les autres. Elle n’ouvre pas quatre choses.`,
        `**Deux appuis rapides comptent pour un.** Sinon l’enfant saute un écran sans l’avoir vu.`,
        `**Un retour immédiat.** Ce que l’on touche bouge tout de suite, même si la réponse vient après.`,
      ], after: [
        `Google Play prévient aussi : une application peut ne pas convenir à cet âge si elle demande des réactions rapides, une motricité fine, de la frappe, ou si elle pénalise.`,
      ] },
      { heading: 'Apprendre l’arabe : la lettre, ses formes, son point', body: [
        `Une application pour apprendre l’arabe aux enfants ne se traduit pas d’une application française. Elle se dessine autrement, dès le premier écran.`,
      ], preOrdered: [
        `**La lettre change de forme selon sa place.** Vingt-deux lettres s’attachent des deux côtés et ont quatre formes. Six ne s’attachent pas à la lettre suivante, ا د ذ ر ز و, et en ont deux. Cela fait 22 × 4 + 6 × 2 = 100 formes à montrer.`,
        `**Commencez par une forme, puis montrez les autres dans un mot.** Un tableau de cent dessins n’est pas une première leçon.`,
        `**Les signes de voyelle se voient.** Le tashkeel est dessiné grand, avec de l’espace au-dessus et en dessous de la lettre. Vérifiez la ligne entière : le signe du haut ne doit pas toucher la ligne précédente.`,
        `**Des points séparés du corps.** ب ت ث ne diffèrent que par leurs points. Choisissez une police où ils sont ronds, distincts et bien placés, puis montrez-la à un enseignant.`,
        `**Le sens de l’écriture se montre.** Un doigt ou une boule de pâte trace la lettre de droite à gauche. L’enfant suit le même chemin.`,
        `**Tout l’écran suit la droite.** La première image est à droite, « suivant » va vers la gauche. Les images elles-mêmes ne se retournent pas.`,
        `**Décidez des chiffres.** 1, 2, 3 ou ١، ٢، ٣ : demandez à l’école ce que l’enfant voit en classe, et gardez un seul choix.`,
      ], after: [
        `La construction d’une interface dans les deux langues, avec les polices, les dates et les traductions, est dans [l’application en arabe et en français](${L.arfr}).`,
      ] },
      { heading: 'Apprendre à lire en français : la question à poser à l’école', body: [
        `Pour une application pour apprendre à lire, une seule question évite de refaire tous les dessins : **quelle écriture l’enfant voit-il en classe ?** Cursive ou script, capitales d’abord ou non. L’école répond, et vous suivez.`,
      ], list: [
        `**Le nom et le son ne sont pas la même chose.** La lettre s’appelle « bé » et fait « b ». Enregistrez les deux, et dites lequel vous travaillez.`,
        `**Un mot, une image sans doute possible.** Un dessin qui peut être un chat, un tigre ou un lion n’enseigne pas la lettre C.`,
        `**Les accents sont des lettres à montrer,** pas des détails de police.`,
        `**Deux langues, deux moments.** L’enfant choisit une langue en touchant une image, et il y reste jusqu’à la fin de l’activité.`,
      ], after: [
        `La progression, c’est-à-dire l’ordre des lettres et des sons, appartient à l’enseignant. L’application la respecte, et permet de la changer sans refaire le programme.`,
      ] },
      { heading: 'Quand l’enfant se trompe : quatre règles, quatre résultats', body: [
        `« Où est la maison ? » Quatre images, une seule bonne. Que fait l’application après une erreur ? Prenons un enfant qui appuie au hasard, sans répéter la même image. On peut écrire les 24 ordres possibles, et compter.`,
        `**Choisissez une règle,** et regardez combien de questions sont « réussies » par quelqu’un qui ne sait pas la réponse.`,
      ], visual: 'erreur', after: [
        `Dans l’exemple construit, si l’on appuie jusqu’à la bonne image, il faut 2,5 appuis en moyenne, et les 24 ordres sur 24 se terminent bien. Une seule tentative : 6 sur 24. Un indice après la première erreur : 2,125 appuis, et encore 24 sur 24. Deux erreurs, puis la réponse montrée et la question qui revient : 1,75 appui, 12 réussites sur 24, et 12 questions qui reviennent.`,
        `**« Exercice terminé » et « lettre reconnue » sont deux faits différents.** Appuyer jusqu’au bout est agréable et ne prouve rien. Ce n’est pas une mauvaise règle, à condition de ne pas annoncer une réussite au parent.`,
        `Le seul fait utile est « trouvé au premier essai ». Et même lui arrive par hasard 6 fois sur 24, soit 1 fois sur 4. Demandez-le deux jours différents : pour quelqu’un qui appuie au hasard, le calcul tombe à 1 sur 16.`,
        `**Notre préférence pour une première version : la quatrième règle.** L’enfant n’est jamais bloqué, il voit la réponse, et la question revient plus tard sans reproche.`,
      ] },
      { heading: 'Ce que dit une étoile', body: [
        `Une récompense est une phrase. Encore faut-il qu’elle dise quelque chose de vrai.`,
      ], list: [
        `**Une étoile nomme ce qui a été appris.** « Tu as trouvé le bâ. » Elle ne dit pas « Bravo » pour un écran ouvert.`,
        `**Rien ne se perd.** Aucune étoile retirée, aucun personnage triste, aucune vie qui baisse.`,
        `**Aucune série de jours à ne pas rompre.** Un enfant qui revient après une semaine est accueilli comme la veille.`,
        `**Aucun compte à rebours** pendant qu’il cherche.`,
        `**Pas de coffre à ouvrir pour savoir ce qu’il y a dedans,** et rien à acheter pour continuer.`,
        `**Une collection plutôt qu’un score.** Les lettres reconnues se rangent dans une boîte, et l’on peut les réécouter.`,
      ], after: [
        `**Un enfant n’est pas une cible à garder devant un écran.** Si une idée ne sert qu’à le faire rester, retirez-la, même si elle est jolie. Pour ce qui convient à un âge ou à un enfant en particulier, travaillez avec un enseignant ou un psychologue.`,
      ] },
      { heading: 'Quand le temps choisi est fini', body: [
        `Le parent choisit une durée. Deux applications déroulent la même suite de douze activités, de deux à six minutes chacune. La première coupe à la minute exacte. La seconde finit l’activité commencée, et n’en ouvre pas une nouvelle qui dépasserait la durée de plus d’une minute.`,
        `**Faites glisser la durée,** et regardez ce qui arrive à la dernière activité.`,
      ], visual: 'seance', after: [
        `Avec 15 minutes, dans cet exemple construit, la première application finit 4 activités et en coupe une après 1 minute sur 3. La seconde en finit 4 aussi, n’en coupe aucune et utilise 14 minutes. Avec 20 minutes : 5 activités finies et une coupée d’un côté, 6 finies en 21 minutes de l’autre.`,
        `**La fin aussi est un écran.** La voix prévient avant la dernière activité : « Encore une, et c’est fini pour aujourd’hui. » Puis une scène calme, un au revoir, et plus rien à toucher. L’application ne propose pas « encore cinq minutes » à l’enfant. Cette question va au parent, derrière la porte.`,
        `**Combien de minutes ? Cette page ne le dit pas.** Le parent choisit, et le médecin de l’enfant peut l’aider s’il hésite.`,
      ] },
      { heading: 'Une application d’histoires pour enfants : les mêmes règles', body: [
        `Une histoire se lit, s’écoute, ou les deux. Voici ce qui change par rapport aux lettres.`,
      ], list: [
        `**Trois façons de lire, choisies par une image.** « Raconte-moi », « je tourne les pages », « on lit à deux ».`,
        `**Le mot dit est le mot montré.** S’il s’éclaire pendant la lecture, il s’éclaire au bon moment. Dans le cas contraire, enlevez l’effet.`,
        `**En arabe, le livre s’ouvre dans l’autre sens.** Les pages tournent vers la droite, et le dessin reste tel quel.`,
        `**Une page, une ou deux choses à toucher.** Dix surprises cachées font perdre l’histoire.`,
        `**On reprend où l’on s’est arrêté,** avec une image de la dernière page.`,
      ], after: [
        `**Écrivez les droits avant d’enregistrer.** Texte, dessins, voix : pour quelles langues, quels supports et quelle durée ? Une personne du métier du droit doit relire cet accord. Cette page n’énonce aucune règle.`,
      ] },
      { heading: 'Ce qu’il faut fabriquer avant d’écrire du code', body: [
        `Combien de voix, combien de dessins, combien de choses à relire ? Les règles de l’exemple sont simples. **Une lettre arabe :** son nom, son son et un mot, donc 3 enregistrements, 1 dessin, et ses formes écrites. **Une lettre française :** 3 enregistrements, 1 dessin, 2 formes. **Un nombre :** 2 enregistrements, un par langue, 1 dessin, 1 forme écrite. **Un mot :** 2 enregistrements, 1 dessin, 2 textes. **Une page d’histoire :** 2 voix, 1 dessin, 2 textes. **Une activité :** la consigne, l’indice et la fin, en deux langues, donc 6 enregistrements, 1 dessin et 6 textes. Et tout ce qui est produit est relu par une personne.`,
        `**Cochez ce que contiendrait votre première version,** et regardez les boules s’accumuler.`,
      ], visual: 'contenu', after: [
        `Avec les 28 lettres arabes et les consignes de quinze activités, l’exemple construit donne 174 enregistrements, 43 dessins et 407 éléments à relire. Avec tout : 494, 190 et 1 147.`,
        `**Commencez par un seul coin complet.** Sept lettres, dont six à quatre formes et une à deux, et trois activités : 39 enregistrements, 10 dessins, 93 éléments à relire. Un enseignant peut les relire vraiment, et un enfant peut vous dire si cela marche.`,
        `Ces nombres ne sont pas une estimation de votre projet. Remplacez les règles par les vôtres dans un tableur, et refaites l’addition.`,
      ] },
      { heading: 'La fiche d’une activité, remplie', body: [
        `Une fiche par activité. C’est le document que l’enseignant, la voix, l’illustratrice et l’équipe technique lisent tous. En voici une, inventée pour l’exemple.`,
      ], list: [
        `**Nom :** « Trouve le bâ ».`,
        `**But :** reconnaître la lettre ب isolée parmi quatre lettres.`,
        `**Consigne en français :** « Touche le bâ. »`,
        `**Consigne en arabe :** « المس حرف الباء ».`,
        `**Ce que l’enfant voit :** quatre lettres en pâte à modeler, ب س م ك. Ni ت ni ث : elles viendront dans une autre activité.`,
        `**Ce que l’on attend :** un appui sur ب.`,
        `**Première erreur :** la lettre touchée dit son nom, « Ça, c’est le sîn ». Puis la consigne est répétée.`,
        `**Deuxième erreur :** le bâ se soulève et la voix le nomme. L’enfant le touche. La question reviendra après deux autres activités.`,
        `**Fin :** « Tu as trouvé le bâ. » La lettre rejoint la boîte, avec l’image d’une porte, باب.`,
        `**Ce que le parent verra :** « ب : trouvé au premier essai mardi, à revoir jeudi. »`,
        `**Relu par :** l’enseignante d’arabe, pour la lettre, la voix et le mot. Date et initiales.`,
      ], after: [
        `**Regardez la ligne des erreurs.** C’est elle qui distingue une leçon d’un questionnaire. Écrivez-la avant de dessiner l’écran.`,
      ] },
      { heading: 'Le modèle vide, prêt à copier', body: [
        `Copiez ces onze lignes dans un document partagé. Une activité sans ligne vide peut partir en construction.`,
      ], preOrdered: [
        `**Nom de l’activité.**`,
        `**But.** Un seul, avec un verbe : reconnaître, compter, associer, tracer.`,
        `**Consigne en français.** Une phrase, huit mots au plus.`,
        `**Consigne en arabe.** Écrite avec ses signes de voyelle pour la personne qui l’enregistre.`,
        `**Ce que l’enfant voit.** Les images, leur nombre, ce qui bouge.`,
        `**Ce que l’on attend.** Un seul geste.`,
        `**Première erreur.** Ce qui est dit, ce qui est montré.`,
        `**Deuxième erreur.** Ce qui est montré, et quand la question revient.`,
        `**Fin.** La phrase, et ce qui reste dans la boîte de l’enfant.`,
        `**Ce que le parent verra.** Un fait, avec un jour.`,
        `**Relu par, le.** Une personne, une date. Pas « l’équipe ».`,
      ] },
      { heading: 'Le coin du parent : quatre questions', body: [
        `Le parent ouvre cette page une minute, le soir. Elle répond à quatre questions, dans cet ordre.`,
      ], preOrdered: [
        `**Qu’a-t-il fait ?** « Mardi, quatre activités, quatorze minutes. »`,
        `**Qu’est-ce qui est reconnu ?** « Douze lettres, trouvées au premier essai deux jours différents. » La règle est écrite à côté.`,
        `**Qu’est-ce qui est à revoir ?** « Le ع, confondu avec le غ. »`,
        `**Que pouvons-nous faire sans l’écran ?** « Cherchez le ع sur une boîte de la cuisine. »`,
      ], after: [
        `**Ne donnez ni classement, ni pourcentage, ni avis sur l’enfant.** L’application a vu quelques appuis sur une tablette. Elle ne sait pas si l’enfant était fatigué, si son frère a répondu à sa place, ou s’il connaît la lettre sur le papier. Écrivez cette limite en bas de la page.`,
        `Les réglages sont ici aussi : la durée, la langue, le son, les activités visibles, et le bouton pour effacer les progrès.`,
      ] },
      { heading: 'Un frère, une sœur, un parent loin', body: [
        `Une tablette sert à plusieurs personnes. Prévoyez-le dès le premier dessin.`,
      ], list: [
        `**Une image par enfant, pas un mot de passe.** L’enfant touche son animal. S’il se trompe d’animal, rien de grave : le parent peut déplacer la séance.`,
        `**Le petit frère qui regarde.** Un profil « on joue ensemble » n’enregistre rien, et laisse les progrès de chacun intacts.`,
        `**Deux enfants, deux résumés.** Jamais côte à côte.`,
        `**Un parent dans un autre pays.** Il peut recevoir le même résumé que celui qui est à la maison, si les deux adultes sont d’accord. Il peut aussi enregistrer une histoire avec sa voix, que l’enfant écoute sans réseau.`,
        `**Une nouvelle tablette.** Le parent peut transporter les progrès, avec un code, depuis son espace.`,
      ], after: [
        `Pour des familles installées à l’étranger, demandez aussi quelle langue l’enfant entend à la maison. La consigne en français et la lettre en arabe est une réponse possible. La consigne en espagnol ou en anglais en est une autre.`,
      ] },
      { heading: 'Si une école s’en sert avec une classe', body: [
        `Une classe n’est pas trente familles. Une seule personne prépare, distribue et range, en quelques minutes.`,
      ], list: [
        `**Un code par classe.** Aucune adresse e-mail pour les enfants, aucun compte à leur nom.`,
        `**Une image ou un prénom d’usage par enfant.** L’école garde la liste chez elle.`,
        `**Ce que l’enseignant voit :** les lettres à revoir dans la classe, puis enfant par enfant. Pas de classement affiché au mur.`,
        `**Ce que l’enseignant décide :** les activités du jour, et leur ordre.`,
        `**Douze tablettes pour vingt-quatre enfants.** Changer d’enfant demande un appui, pas une déconnexion.`,
        `**Pas de réseau dans la salle.** Tout est téléchargé la veille, et les résultats partent plus tard.`,
      ], after: [
        `Les inscriptions, les absences et les relevés sont un autre métier : voyez les [logiciels de gestion scolaire](${L.scolaire}).`,
        `**Avant d’inscrire un seul enfant, posez vos questions à un avocat :** qui doit donner son accord, et sous quelle forme ? Cette page n’énonce aucune règle sur les écoles ni sur les données.`,
      ] },
      { heading: 'Les données : le moins possible, et sur l’appareil', body: [
        `Prenez chaque information et demandez : que fait l’application de différent si elle ne l’a pas ? Si la réponse est « rien », ne la demandez pas.`,
      ], list: [
        `**Utile :** un surnom ou une image, une tranche d’âge ou un niveau, la langue, les réponses aux activités.`,
        `**Inutile pour apprendre une lettre :** le nom complet, la photo de l’enfant, l’école, l’adresse, la position, les contacts.`,
        `**Ce qui reste sur l’appareil :** par défaut, tout. L’envoi vers un serveur est un choix du parent, pour une raison qu’il comprend.`,
        `**Si l’enfant enregistre sa voix,** le fichier reste sur la tablette, et le parent peut l’écouter et l’effacer.`,
        `**Effacer se fait en un geste,** par le parent, et cela efface vraiment.`,
      ], after: [
        `**Écrivez cette liste sur une page,** en français et en arabe, avec des mots ordinaires. Les règles sur les données personnelles et sur les enfants existent. Elles changent d’un pays à l’autre : un avocat vous dira lesquelles s’appliquent à vous.`,
      ] },
      { heading: 'La porte des adultes, et ce que disent les magasins', body: [
        `Une porte parentale est une petite tâche d’adulte à réussir avant d’entrer : lire une phrase, puis faire ce qu’elle demande. Elle garde l’argent, les liens et les réglages. **Elle n’est pas un consentement :** la page d’Apple précise qu’elle n’équivaut généralement pas à obtenir l’accord d’un parent ([la page](${L.regles})).`,
        `Des envies arrivent en cours de projet : une publicité, un lien, un petit chat. **Cochez ce que vous aimeriez ajouter** à une application faite seulement pour des enfants, et voyez où chaque pièce se range.`,
      ], visual: 'porte', after: [
        `**Chez Apple, dans la catégorie Enfants.** Selon la page lue le 29 décembre 2026, une application ne doit pas contenir de liens vers l’extérieur, d’achats ni d’autres distractions, sauf dans un espace réservé derrière une porte parentale. La publicité et la mesure d’audience de tiers ne devraient pas s’y trouver, sauf dans des cas limités. Et l’application ne peut pas envoyer à des tiers des informations qui identifient une personne ou un appareil.`,
        `**Chez Google, dans le programme pour les familles.** Une application destinée seulement aux enfants ne peut ni demander l’autorisation de position, ni utiliser la position précise, ni transmettre l’identifiant publicitaire. Elle n’emploie que des SDK approuvés pour ce public. La publicité passe par des SDK certifiés pour les familles, sans ciblage par centres d’intérêt ni reciblage ([la page](${L.familles})). Cette page ne parle pas de porte devant un lien : c’est Apple qui le demande.`,
        `**Pour un chat ouvert avec des inconnus, nous écrivons « à enlever ».** La page de Google dit que les applications dont c’est l’objet principal ne doivent pas viser les enfants. Pour un échange secondaire, elle demande des rappels et des réglages tenus par un adulte. Celle d’Apple n’interdit pas le chat dans le passage lu, mais elle exige une politique de confidentialité. Notre avis pour une application de lecture : l’enfant n’en a pas besoin.`,
        `**Une porte ne rend pas une page acceptable.** Seul le magasin décide, et ses règles changent. Relisez-les le jour de l’envoi. La publication pas à pas est dans [publier une application](${L.publier}), et les façons de financer une application sont dans [les six modèles](${L.monetiser}).`,
      ] },
      { heading: 'L’âge que vous déclarez', body: [
        `Avant la publication, les deux magasins vous demandent à qui s’adresse l’application. La réponse a des conséquences : dites la vérité, pas ce qui paraît le plus large.`,
      ], list: [
        `**Google Play :** vous déclarez un public cible, et cette déclaration doit être exacte. Les premiers groupes sont « 5 ans et moins », « 6 à 8 ans » et « 9 à 12 ans ».`,
        `**Apple :** la catégorie Enfants compte trois tranches, 5 ans et moins, 6 à 8 ans, et 9 à 11 ans.`,
        `**La classification par âge** est autre chose. Elle vient d’un questionnaire sur le contenu, et elle ne dit pas à qui l’application s’adresse.`,
        `**Une application pour les enfants et pour les adultes** a besoin d’un écran d’âge neutre : on saisit librement sa date de naissance, sans réponse préremplie et sans que l’écran souffle la bonne.`,
      ], after: [
        `Apple et Google proposent aussi des signaux d’âge. Le premier, Declared Age Range, transmet une tranche sans donner la date de naissance, et le second, Play Age Signals, est encore en version bêta ([la page](${L.signaux})).`,
        `**Pour une première version, un seul groupe d’âge simplifie tout :** une consigne, une taille de bouton, une déclaration.`,
      ] },
      { heading: 'Dans la voiture, sans réseau, sur la vieille tablette', body: [
        `L’enfant ne voit pas qu’il n’y a plus de réseau. Il voit que l’animal ne vient pas. L’application doit donc s’ouvrir partout.`,
      ], preOrdered: [
        `**Le premier coin est dans l’application.** Aucun téléchargement avant la première activité.`,
        `**Le reste arrive par petits paquets,** choisis par le parent, avec la taille écrite à côté : « Sept lettres, 20 Mo », par exemple.`,
        `**Ce qui n’est pas téléchargé ne s’affiche pas à l’enfant,** ou reste clairement gris et muet. Une image qui tourne sans fin est une porte fermée.`,
        `**Si la mémoire est pleine,** l’application propose au parent d’effacer d’abord les histoires déjà finies. Les progrès, jamais.`,
        `**La vieille tablette est l’appareil de référence.** C’est peut-être celle que l’on donne à l’enfant. Essayez dessus avant tout le reste.`,
        `**Le son est coupé.** Une oreille barrée apparaît, et une main montre le bouton du volume.`,
        `**La batterie est faible.** Le message va au parent. Pour l’enfant, la séance se termine normalement.`,
      ], after: [
        `Le mécanisme pour garder les réponses et les envoyer plus tard est dans [l’application hors ligne](${L.horsligne}).`,
      ] },
      { heading: 'Ce que l’IA peut faire ici, et ce qu’elle ne doit pas faire', body: [
        `Elle travaille du côté des adultes, avant l’enfant. C’est là qu’elle aide.`,
      ], list: [
        `**Proposer des brouillons d’exercices,** qu’un enseignant relit, corrige ou jette.`,
        `**Préparer des variantes.** Dix phrases avec les mêmes sept lettres, dans une liste à cocher.`,
        `**Ranger des orthographes.** Un enfant écrit « mézon » : la réponse est-elle un essai de « maison » ? Mesurez cela avec vos propres exemples.`,
        `**Lire à voix haute un texte écrit par un parent,** avec la réserve déjà faite sur les voix de synthèse.`,
      ], after: [
        `**Deux choses qu’elle ne doit pas faire.** Parler librement avec un enfant, sans cadre posé par un adulte. Et décider qu’un enfant a une difficulté ou un trouble : cela revient à une personne formée, qui rencontre l’enfant.`,
        `L’UNICEF a publié en décembre 2025 la version 3.0 de ses recommandations sur l’IA et les enfants ([la page](${L.unicef})). Ses dix exigences, dans notre traduction : un cadre et un contrôle ; la sécurité ; les données et la vie privée ; la non-discrimination et l’équité ; la transparence, l’explication et la responsabilité ; le respect des droits humains et des droits de l’enfant ; l’intérêt supérieur, le développement et le bien-être ; l’inclusion ; la préparation et les compétences des enfants ; un environnement favorable. Lisez-les avant de choisir une fonction d’IA.`,
        `La façon de compter les erreurs est dans [mesurer qu’une IA marche](${L.mesure}), et ce qui existe en arabe algérien dans [les outils d’IA en darija](${L.darija}). Voyez aussi [nos systèmes d’IA](${L.ai}).`,
      ] },
      { heading: 'Essayer avec un enfant : six moments', body: [
        `Un parent est dans la pièce et il a dit oui. L’enfant aussi. Les adultes ne parlent pas, ne montrent pas, ne sourient pas quand le doigt approche. Une personne note.`,
      ], preOrdered: [
        `**Il reçoit la tablette.** Où va le doigt en premier ? C’est la note la plus précieuse.`,
        `**La première consigne.** Attend-il la fin de la phrase ? Cherche-t-il à la réécouter ?`,
        `**La première erreur.** Regarde-t-il l’écran, ou vous ?`,
        `**Il veut autre chose.** Trouve-t-il le chemin du retour ?`,
        `**Le temps est fini.** Comprend-il que c’est la fin ?`,
        `**Il rend la tablette.** Demandez-lui : « Tu me montres ? » S’il peut montrer, il a compris.`,
      ], after: [
        `**Quand arrêter ? Dès que l’enfant n’a plus envie, ou dès que son parent le dit.** Sans « encore une petite ». Un essai interrompu est un résultat.`,
        `Si l’enfant échoue, c’est l’écran qui a échoué. Notez-le ainsi, et changez l’écran. Trois enfants, l’un après l’autre, peuvent déjà vous montrer ce que la réunion n’a pas vu.`,
      ] },
      { heading: 'Douze situations : ce que voit l’enfant, ce que voit l’adulte', body: [
        `À remplir avec l’équipe avant de construire. Chaque ligne dit la situation, puis les deux points de vue.`,
      ], preOrdered: [
        `**Deux mauvaises réponses.** L’enfant : la bonne image se soulève et dit son nom. L’adulte : « à revoir ».`,
        `**Pas de son.** L’enfant : une oreille barrée, puis une main vers le volume. L’adulte : la consigne écrite, en petit.`,
        `**Le réseau disparaît.** L’enfant : rien ne change. L’adulte : « résultats gardés sur l’appareil ».`,
        `**Quarante appuis en dix secondes.** L’enfant : un seul effet, puis un écran calme. L’adulte : ces appuis ne comptent pas comme des réponses.`,
        `**Un bouton d’achat.** L’enfant : il n’en voit pas. L’adulte : il le trouve derrière la porte, avec le prix.`,
        `**La tablette passe au frère.** L’enfant : il touche un autre animal. L’adulte : deux résumés séparés.`,
        `**Un appel arrive.** L’enfant : l’activité attend au même endroit. L’adulte : il répond, puis rend la tablette.`,
        `**L’application est fermée au milieu.** L’enfant : au retour, l’activité recommence au début. L’adulte : « commencée, pas finie ».`,
        `**Le temps est fini.** L’enfant : une dernière activité, puis un au revoir. L’adulte : la durée utilisée, et un bouton pour demain.`,
        `**Une lettre est confondue avec une autre.** L’enfant : plus tard, les deux lettres côte à côte, avec leurs deux voix. L’adulte : « ع confondu avec غ, trois fois ».`,
        `**Un enfant daltonien, ou qui n’utilise qu’une main.** L’enfant : des formes différentes, pas seulement des couleurs, et tout à portée d’une main. L’adulte : un réglage pour changer de côté.`,
        `**Du nouveau contenu.** L’enfant : une image de plus sur son étagère, sans annonce. L’adulte : ce qui est nouveau, sa taille, et qui l’a relu.`,
      ], after: [
        `**Si une ligne reste sans réponse, un enfant la trouvera le premier.**`,
      ] },
      { heading: 'Qui fait quoi dans le projet', body: [
        `Une petite équipe suffit, à condition que chaque rôle ait un nom en face. Une même personne peut en tenir deux.`,
      ], list: [
        `**L’enseignant** choisit l’ordre, écrit les fiches et relit tout. Son accord est nécessaire avant chaque publication.`,
        `**La voix** enregistre avec l’enseignant à côté, pas seule avec une liste.`,
        `**L’illustratrice ou l’illustrateur** dessine d’abord trois objets, puis les montre à des enfants : « C’est quoi ? »`,
        `**L’équipe technique** construit l’application et l’espace où l’enseignant ajoute et corrige le contenu.`,
        `**L’école ou l’association** trouve les familles volontaires et organise les essais.`,
        `**Une personne décide** quand deux avis s’opposent. Écrivez son nom avant la première réunion.`,
      ], after: [
        `**L’espace de contenu est une vraie partie du projet.** Sans lui, corriger un mot demande une nouvelle version de l’application.`,
      ] },
      { heading: 'Application prête, plateforme ou sur mesure : trois cas honnêtes', body: [
        `Construire n’est pas toujours la bonne réponse. Aucun produit n’est nommé ici.`,
      ], preOrdered: [
        `**Une application prête convient.** Vous voulez que les enfants de votre école travaillent les lettres, et une application existante suit à peu près votre progression. Faites-la passer par les sept points de la partie « Vous êtes parent ».`,
        `**Une plateforme existante convient.** Votre contenu est fait de vidéos, de fiches et de cours, pour des enfants qui lisent ou pour leurs parents. Voyez [la formation en ligne](${L.formation}).`,
        `**Une application sur mesure se justifie.** Vous avez une méthode, des personnages, des livres ou une voix qui sont à vous. Vous voulez deux langues sur le même écran, un usage sans réseau, ou un espace pour vos enseignants.`,
      ], after: [
        `**Un test pour choisir : si vous enlevez votre logo, reste-t-il quelque chose qui vous appartient ?** Si oui, construisez autour de cela. Sinon, commencez avec ce qui existe.`,
        `Pour construire, voyez [les applications mobiles](${L.mobile}) et [le développement de logiciels](${L.soft}).`,
      ] },
      { heading: 'La première version : un seul coin, mais fini', body: [
        `Dix coins à moitié faits n’apprennent rien à personne. Un coin complet apprend tout à l’équipe. L’ordre des étapes est le suivant.`,
      ], preOrdered: [
        `**Choisissez un lecteur, une langue et sept lettres** avec l’enseignant.`,
        `**Écrivez trois fiches,** lignes d’erreur comprises.`,
        `**Dessinez les écrans sur du papier,** et jouez la voix vous-même devant un enfant.`,
        `**Enregistrez une voix provisoire** avec un téléphone. La voix définitive viendra après les essais.`,
        `**Construisez les trois activités,** l’erreur, la fin et la porte.`,
        `**Essayez les six moments** avec quelques enfants et leurs parents, puis corrigez.`,
        `**Ajoutez la page du parent,** avec ses quatre questions.`,
        `**Seulement ensuite, sept lettres de plus.** La règle est déjà connue, les fiches aussi.`,
      ] },
      { heading: 'Douze phrases pour votre cahier des charges', body: [
        `« L’application sera ludique et intuitive » ne se vérifie pas. Ces phrases, oui. Copiez celles qui vous concernent.`,
      ], preOrdered: [
        `**Un enfant qui ne lit pas lance la première activité sans aide.**`,
        `**Chaque consigne peut être réécoutée** avec le même bouton, à la même place.`,
        `**Le son coupé, l’écran montre encore où toucher.**`,
        `**Quatre doigts posés ensemble ne déclenchent qu’une seule action.**`,
        `**Après deux erreurs, la réponse est montrée et la question revient plus tard.**`,
        `**Quand la durée choisie est finie, aucune activité n’est coupée au milieu.**`,
        `**Aucun lien, aucun achat et aucun réglage n’est accessible sans passer la porte.**`,
        `**En mode avion, tout le contenu téléchargé s’ouvre et les réponses sont gardées.**`,
        `**L’application ne demande ni nom complet, ni photo, ni position.**`,
        `**La page du parent distingue « terminé » et « trouvé au premier essai ».**`,
        `**Un enseignant corrige un mot ou remplace une voix sans l’équipe technique.**`,
        `**Chaque élément porte le nom de la personne qui l’a relu, et la date.**`,
      ], after: [
        `Le document complet est dans [le cahier des charges d’une application](${L.cahier}). Le jour de la livraison, reprenez les douze phrases une par une avec [une fiche de test](${L.recette}). Et vérifiez les contrastes, la taille du texte et le lecteur d’écran avec [la page sur l’accessibilité](${L.acces}).`,
      ] },
      { heading: 'Dix mots pour la personne technique', body: [
        `Une phrase par mot, pour suivre la réunion.`,
      ], list: [
        `**Porte parentale, ou parental gate.** Une tâche d’adulte placée devant les achats, les liens et les réglages.`,
        `**Écran d’âge neutre, ou neutral age screen.** Une demande d’âge qui ne laisse pas deviner la réponse attendue.`,
        `**Public cible, ou target audience.** Les groupes d’âge pour lesquels vous déclarez avoir conçu l’application.`,
        `**Tranche d’âge, ou age band.** L’intervalle choisi dans la catégorie Enfants d’Apple.`,
        `**Synthèse vocale, ou text-to-speech.** Une voix produite par l’appareil à partir d’un texte.`,
        `**Zone de toucher, ou hit target.** La surface qui réagit au doigt, parfois plus grande que le dessin.`,
        `**Paquet de contenu, ou asset pack.** Des voix et des images téléchargées à part.`,
        `**Épinglage, ou app pinning.** Le réglage qui garde l’appareil dans une seule application ; sur une borne, on parle de mode kiosque.`,
        `**Modèle de progression, ou progress model.** La règle écrite qui dit quand une lettre est « reconnue ».`,
        `**Fiche d’activité, ou content sheet.** Le document que tout le monde relit avant de construire.`,
      ] },
      { heading: 'Les meilleures entreprises pour créer une application éducative en Algérie', body: [
        `Cette page ne classe personne. Nos listes rapportent ce que chaque entreprise publie sur ses propres pages, avec la date de lecture. **Elles n’ont pas vérifié l’expérience des applications pour enfants.** Voici où regarder, puis quoi demander.`,
      ], list: [
        `**Une application, toutes plateformes :** les [entreprises de développement d’application](${L.apps}).`,
        `**Une application mobile :** les [entreprises de développement mobile](${L.mobiles}).`,
        `**Un logiciel à votre mesure, avec un espace pour les enseignants :** le [développement de logiciel sur mesure](${L.sm}).`,
        `**Ce qui existe déjà :** les [sites éducatifs algériens](${L.educatifs}) et les [cours en ligne](${L.coursligne}).`,
        `**Des équipes qui animent des personnages :** les [jeux vidéo algériens](${L.jeux}).`,
      ], after: [
        `Puis six questions, à toutes, la nôtre comprise. **Regardez surtout si l’on vous montre quelque chose.**`,
      ], ordered: [
        `**« Donnez la tablette à un enfant et ne dites rien. »** Avec son parent à côté.`,
        `**« Trompez-vous deux fois devant moi. Que se passe-t-il ? »**`,
        `**« Montrez-moi tout ce qui sort de l’application, et ce qui se trouve devant. »**`,
        `**« Qui relit les lettres et les voix en arabe ? »**`,
        `**« Comment un enseignant corrige-t-il un mot, un dimanche matin, sans vous ? »**`,
        `**« Quelles informations sur l’enfant quittent l’appareil, et pourquoi ? »**`,
      ] },
      { heading: 'Symloop, et votre premier coin', body: [
        `Symloop est une société de logiciel à Alger et à Sétif, avec plus de 100 projets livrés. Elle construit des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA, dont des IA privées, sur les serveurs du client ou en Europe.`,
        `**Pour ce sujet, cela veut dire deux choses qui vont ensemble :** l’application dans la main de l’enfant, et l’espace web où l’enseignant entre et corrige le contenu. Quatre points à connaître.`,
      ], list: [
        `**Un périmètre écrit avant de commencer.** Vos douze phrases peuvent y entrer, avec la façon de les vérifier.`,
        `**Une démonstration toutes les deux semaines.** Elle peut se faire avec un enfant et son parent, les adultes silencieux.`,
        `**Le code et les comptes au nom du client.** Pour une autre règle, faites-la écrire dans le périmètre.`,
        `**Une note de 5,0 sur Clutch,** à lire à la source.`,
      ], after: [
        `Apportez une fiche remplie au premier échange, même à la main. Voyez [le développement de logiciels](${L.soft}) et [les applications mobiles](${L.mobile}), puis [écrivez-nous](${L.contact}).`,
      ] },
      { heading: 'Douze questions sur l’application éducative pour enfants', faq: [
        { q: 'Comment créer une application éducative pour enfants ?', a: `Choisissez un lecteur, une langue et sept lettres avec un enseignant. Écrivez trois fiches d’activité avec les lignes d’erreur, essayez-les sur papier, puis construisez ce seul coin avec sa fin et sa porte. Essayez-le avec des enfants et leurs parents avant d’ajouter la suite.` },
        { q: 'À partir de quel âge peut-on proposer une application à un enfant ?', a: `Cette page ne donne pas d’âge : c’est une question pour les parents et le médecin de l’enfant. Pour construire, partez de ce que l’enfant lit et de ce que sa main sait faire. Les magasins, eux, ont un premier groupe « 5 ans et moins ».` },
        { q: 'Faut-il une voix enregistrée ou une voix de synthèse ?', a: `Pour les lettres, les sons et les premiers mots, une voix humaine relue par un enseignant. Pour un texte qui change sans cesse, la voix de synthèse peut servir, mais elle dépend de l’appareil : la langue peut manquer ou sonner autrement.` },
        { q: 'Peut-on avoir l’arabe et le français dans la même application ?', a: `Oui, avec deux espaces clairs. L’enfant choisit une langue par une image et y reste jusqu’à la fin de l’activité. L’écran arabe se dessine de droite à gauche, avec ses formes de lettres et ses signes. Ce n’est pas une traduction de l’écran français.` },
        { q: 'La publicité est-elle autorisée dans une application pour enfants ?', a: `Selon les pages lues le 29 décembre 2026, Apple dit que la publicité de tiers ne devrait pas se trouver dans la catégorie Enfants, sauf dans des cas limités. Google l’encadre : SDK certifiés pour les familles, sans ciblage par intérêts. Notre conseil : sans publicité, l’enfant a une sortie de moins vers l’extérieur.` },
        { q: 'Qu’est-ce qu’une porte parentale ?', a: `C’est une tâche d’adulte placée devant les achats, les liens, les réglages et les données. Elle évite qu’un enfant y entre par accident. Ce n’est ni un mot de passe, ni un consentement : la page d’Apple le précise.` },
        { q: 'L’application marche-t-elle sans internet ?', a: `Elle le doit, si elle est construite pour cela. Le premier coin est dans l’application, le reste se télécharge par paquets. Pour vérifier, activez le mode avion et donnez la tablette : l’enfant ne doit voir aucune différence.` },
        { q: 'Comment savoir ce que l’enfant a appris ?', a: `L’application sait seulement ce qu’il a touché. « Trouvé au premier essai, deux jours différents » est un fait utile. « Exercice terminé » ne l’est pas : au hasard, on termine aussi. Le reste se voit sans écran, avec vous ou avec l’enseignant.` },
        { q: 'Android, iPhone ou site web ?', a: `Regardez les appareils des familles ou de l’école, et comptez-les. Une application installée convient à un usage sans réseau. Un site convient à l’espace des enseignants. Pour Google Play, la page lue précise qu’une application pour enfants ne doit pas être un simple site affiché dans une fenêtre.` },
        { q: 'Une école peut-elle l’utiliser avec une classe ?', a: `Oui, si c’est prévu : un code par classe, une image par enfant, aucune adresse e-mail pour les enfants, un changement d’enfant en un appui et un usage sans réseau. Pour l’accord des parents et les données, l’école demande à un avocat.` },
        { q: 'L’IA peut-elle parler avec l’enfant ?', a: `Techniquement, oui. Nous ne le conseillons pas sans un cadre posé par un adulte. L’IA est plus utile avant : des brouillons d’exercices, des variantes, un classement d’orthographes, que l’enseignant relit. Elle ne décide jamais qu’un enfant a une difficulté.` },
        { q: 'Par où commencer ?', a: `Par une fiche, pas par un logo. Remplissez les onze lignes pour une seule activité, puis jouez-la avec du papier et votre voix. Ensuite viennent les écrans, la voix provisoire, la construction, les essais, la page du parent, et enfin les autres lettres.` },
      ] },
    ],
    pullQuotes: [
      { after: 1, text: 'L’application a été approuvée par les seules personnes de la pièce qui savaient lire.' },
      { after: 10, text: '« Exercice terminé » et « lettre reconnue » sont deux faits différents.' },
      { after: 25, text: 'Si l’enfant échoue, c’est l’écran qui a échoué.' },
    ],
    cta: { eyebrow: 'Un seul coin, mais fini', title: 'Quelle est la première chose que l’enfant doit pouvoir faire sans vous ?', body: 'Écrivez-nous une seule activité : ce que l’enfant voit, ce qu’il entend, et ce qui se passe quand il se trompe. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: L.jeu, kind: 'Jeu mobile', name: 'Créer un jeu : prototype, moteur, niveaux, tests' },
      { href: L.arfr, kind: 'Deux langues', name: 'Une application en arabe et en français' },
      { href: L.publier, kind: 'Publication', name: 'Publier sur Google Play et l’App Store' },
      { href: L.horsligne, kind: 'Sans réseau', name: 'Application hors ligne et synchronisation' },
      { href: L.acces, kind: 'Accessibilité', name: 'Un site et une application pour tout le monde' },
      { href: L.recette, kind: 'Vérifier', name: 'Cahier de recette : un exemple rempli' },
    ] },
  },
  en: {
    kind: 'Schools, nurseries, publishers, associations, teachers · Learning before reading · Algeria · 2027',
    title: 'Educational app for children in Algeria (2027): building it for the one who cannot read yet',
    dek: 'The child holds the tablet and cannot read. The parent decides and does not play. Here is how to build an app that the first can start without help, while the second stays in charge of everything else.',
    publishedAt: 'December 2026', readTime: '38 min read', author: 'Symloop', about: ['Educational app for children', 'Kids app development', 'App for learning to read', 'App for learning Arabic', 'Story app for children', 'Parental controls', 'Parental gate', 'Voices in Arabic and French'],
    intro: [
      `**Educational app for children: it is built for three people, the child who uses it and may not read yet, the parent who decides and wants to know, and the adult who prepares the content.** It works when the child can begin, make a mistake and finish without reading a word, and when everything that concerns money, links and data stays behind a door for adults.`,
      `This page is written for someone who wants to create such an app: a school or a nursery, a publisher of children’s books, a teacher or a speech professional with a method, an association, or anyone, in Algeria or abroad, who wants to pass Arabic on to children. You do not need to know how to code.`,
      `**Are you a parent looking for an app to put in a child’s hands?** The part called “You are a parent” is for you. It takes five minutes, and it names no product.`,
      `**Two notes before we start.** The school, the child, the twenty elements, the series of activities and all the counts on this page are constructed examples, not measurements. The official pages quoted here were read on 29 December 2026: they may change.`,
    ],
    sections: [
      { heading: 'Everyone approved it, except the one holding the tablet', body: [
        `The scene is made up for the example. In a school office, a beautiful app is shown to the adults. There is a menu, a welcome text, a “Choose your level” screen. Everyone reads, smiles and approves.`,
        `Then the tablet is given to a five-year-old. They look at the whole screen. Only one thing is moving: a banner at the bottom. They press it, and they are in a shop.`,
      ], after: [
        `**Nobody was wrong. The app had been approved by the only people in the room who could read.**`,
        `This whole page starts there. The person who uses the app cannot read it. The person who chooses it does not use it. You have to build for both, and give the final approval to the first.`,
      ] },
      { heading: 'The short answer, before you draw a screen', body: [
        `A good children’s app fits in six sentences. Keep them beside you throughout the project.`,
      ], list: [
        `**The voice is the interface.** Every instruction is spoken, and can be heard again with a button that never changes.`,
        `**A mistake is a moment of the lesson.** It is neither a punishment nor a dead end.`,
        `**The end is designed.** The app knows how to stop, and it stops between two activities.`,
        `**One door for adults.** Money, links, settings and data are behind it.`,
        `**The parent receives facts.** “Twelve letters recognised, ع to review”, and not a mark for comparing children.`,
        `**As little data as possible.** A nickname, an age band, on the device.`,
      ], after: [
        `**And one surprise for newcomers: a large part of the work is not code, it is content.** Letters, words, voices, drawings, each checked by a person. There is an example with numbers further down.`,
        `Related subjects already have their own page, and we do not repeat them: [creating a mobile game](${L.jeu}), [an online training platform](${L.formation}), [a tutoring platform](${L.soutien}), [nursery software](${L.creche}) and [an online quiz](${L.quiz}).`,
      ] },
      { heading: 'You are a parent: seven things to look at in five minutes', body: [
        `Install the app, sit beside the child, and say nothing for the first minute. Then look at these seven points.`,
      ], preOrdered: [
        `**The first action.** Can the child start an activity without you reading for them?`,
        `**The voice.** Does it say clearly what to do? Can you hear it again?`,
        `**The mistake.** Get something wrong on purpose. Does the app help, or does it only make a noise?`,
        `**The way out.** Press everything that shines. Do you end up in a shop, an advertisement or a website?`,
        `**The end.** Does the activity finish, or does the next one start by itself, again and again?`,
        `**What it asks for.** A full name, a photo, a location? Ask yourself what that is for.`,
        `**What it tells you.** Find the page for parents. Does it teach you anything precise?`,
      ], after: [
        `**Your phone can already keep a child inside a single app.** On Android, you can pin an app’s screen and require the code to leave it ([the page](${L.epingle})). On iPhone and iPad, Guided Access limits the device to one app, with a time limit if you want one ([the page](${L.guide})). Read Apple’s page before turning it on: it also says what is not available during a session, such as emergency calls.`,
        `Parental controls set up the device. They replace neither your presence nor the choice of the app. For questions about age or time, or if something worries you, talk to the child’s teacher or doctor.`,
      ] },
      { heading: 'Three people around one screen', body: [
        `Before any list of features, write one line for each of them: what they do, and what they should never have to do.`,
      ], list: [
        `**The child.** They listen, touch, get it wrong, try again. They read nothing, type nothing, set up nothing and buy nothing.`,
        `**The parent.** They choose, set the time and look at what was practised. They should not have to play to understand.`,
        `**The adult who prepares the content.** They add a letter, a voice or a story, and check it. They should not have to call the technical team to fix a word.`,
      ], after: [
        `In a school, there is a fourth person: the teacher in front of the class. They have their own part further down.`,
        `**When two of these people share the same screen, one of them is lost.** The child and the parent therefore have two separate spaces, with a door between them.`,
      ] },
      { heading: 'Who can use this screen without help?', body: [
        `Take an app constructed for the example, with twenty elements: a welcome text, a spoken instruction, a tiny close button, a purchase button. Three people open it. The first does not read yet, the second reads short words, the third reads sentences.`,
        `**Choose a reader,** and see what becomes of the list.`,
      ], visual: 'lecteur', after: [
        `For the child who does not read yet, 6 elements out of 20 can be used without help, and 9 need an adult. For the one who reads short words: 9 and 6. For the one who reads sentences: 14 and 1. The last element that resists is a close button too small for a finger, and reading does not change that.`,
        `**Five elements never change sides:** the date of birth, the settings, the link to a website, the purchase and erasing the progress. Even a child who reads very well should not come across them.`,
        `We say “reader” and not “age”. An app for a child of 3, 5 or 8 is adjusted first to what the child can read and to what their hand can do. Age is a useful indication for the app stores. It does not describe the child in front of you.`,
        `**Do this exercise with your own screens** before paying for a single final drawing. A [mock-up](${L.maquette}) is enough: one row per element, and three columns.`,
      ] },
      { heading: 'The voice is the interface', body: [
        `A menu is a page to read. For someone who cannot read, the menu is a voice and a few pictures. That changes the way every screen is designed.`,
      ], preOrdered: [
        `**The instruction is spoken as soon as the screen opens.** One sentence, one verb, one thing to do. “Touch the ba.”`,
        `**One button to listen again,** with the same picture, in the same place, on every screen.`,
        `**The voice stops when the child touches the screen.** They have understood, so the sentence is not repeated.`,
        `**The picture says the same thing as the voice.** A drawn ear for listening, a hand for touching.`,
        `**Silence is allowed.** If nothing happens, the instruction comes back once, gently. Then it waits.`,
        `**The text stays visible, in small print,** for the adult sitting beside them. They can read the instruction and rephrase it.`,
      ], after: [
        `For ages 5 and under, the Google Play documentation advises supporting children who cannot read, with limited reliance on text and large icons ([the page](${L.audience})). Apple’s suggests adding a voice to parental gates, to tell a child who does not read yet to fetch their parent ([the page](${L.kids})).`,
        `**A simple test: turn the sound off, then cover the text.** The screen should still show where to touch.`,
      ] },
      { heading: 'A recorded voice, or a synthetic one?', body: [
        `Both exist, and they do not have the same job.`,
      ], list: [
        `**For letters, sounds and first words: a person records, a teacher listens.** The child will repeat what they hear. An approximate sound is learned too.`,
        `**For text that changes all the time: a synthetic voice can help out.** A first name, a message from a parent, a new sentence.`,
        `**On Android, the synthetic voice depends on the phone.** The app can ask whether a language is available there, and the answer may be that data is missing or that the language is not supported ([the page](${L.tts})). So the voice may be absent, or change from one device to another.`,
      ], after: [
        `**Then choose the language, and say which one it is.** Standard Arabic, Darija, French, Tamazight: each is a possible choice, with one voice per language and no mixing within a sentence. Write on the store page what the child will hear. A parent who expects standard Arabic and hears Darija will have an unpleasant surprise, and the other way round.`,
        `One defensible approach: the letter and the word in standard Arabic, the encouragement in the language spoken at home. Ask your teacher, then keep to it.`,
        `**For the recording,** keep the same person, the same room and the same distance from the microphone. Give each file a clear name, such as “letter-ba-sound”, before you have three hundred of them.`,
      ] },
      { heading: 'The child’s hand', body: [
        `A small finger may arrive from the side, stay down, and come with three others. The screen should expect it.`,
      ], list: [
        `**Large targets, well separated.** Google advises at least 48 dp on Android, a unit that does not depend on the screen ([the page](${L.cibles})). It is a general minimum, not one written for children: start larger, and try it.`,
        `**One gesture per screen.** You touch, or you drag. No double tap, no hidden long press.`,
        `**A palm resting on the edge does nothing.** No button is stuck to the bottom of the screen.`,
        `**Forgiving drag and drop.** A picture released near the right place settles there. Released elsewhere, it goes back without a failure sound.`,
        `**Four fingers at once.** The app keeps the first and ignores the others. It does not open four things.`,
        `**Two quick taps count as one.** Otherwise the child skips a screen without seeing it.`,
        `**An immediate response.** What is touched moves straight away, even if the answer comes a little later.`,
      ], after: [
        `Google Play also warns that an app may not suit this age if it needs quick reactions, fine motor skills or typing, or if it penalises.`,
      ] },
      { heading: 'Learning Arabic: the letter, its shapes, its dots', body: [
        `An app for teaching Arabic to children is not a translated French app. It is designed differently from the very first screen.`,
      ], preOrdered: [
        `**A letter changes shape with its position.** Twenty-two letters join on both sides and have four shapes. Six do not join to the letter after them, ا د ذ ر ز و, and have two. That makes 22 × 4 + 6 × 2 = 100 shapes to show.`,
        `**Begin with one shape, then show the others inside a word.** A chart of a hundred drawings is not a first lesson.`,
        `**Vowel signs must be seen.** The tashkeel is drawn large, with space above and below the letter. Check the whole line: the upper sign must not touch the line before.`,
        `**Dots that stand apart from the body.** ب ت ث differ only by their dots. Choose a font in which they are round, distinct and well placed, then show it to a teacher.`,
        `**The direction of writing is shown.** A finger or a ball of clay traces the letter from right to left. The child follows the same path.`,
        `**The whole screen starts from the right.** The first picture is on the right, and “next” goes to the left. The pictures themselves are not flipped.`,
        `**Decide on the digits.** 1, 2, 3 or ١، ٢، ٣: ask the school what the child sees in class, and keep to one choice.`,
      ], after: [
        `Building an interface in both languages, with fonts, dates and translations, is covered in [the app in Arabic and French](${L.arfr}).`,
      ] },
      { heading: 'Learning to read in French: the question to ask the school', body: [
        `For an app for learning to read, one question saves you from redoing every drawing: **which handwriting does the child see in class?** Joined-up or print, capitals first or not. The school answers, and you follow.`,
      ], list: [
        `**The name and the sound are not the same thing.** In French, the letter is called “bé” and it sounds “b”. Record both, and say which one you are practising.`,
        `**One word, one picture that leaves no doubt.** A drawing that could be a cat, a tiger or a lion does not teach the letter C.`,
        `**Accented letters are letters to be shown,** not font details.`,
        `**Two languages, two moments.** The child chooses a language by touching a picture, and stays in it until the end of the activity.`,
      ], after: [
        `The progression, that is, the order of letters and sounds, belongs to the teacher. The app respects it, and lets it be changed without rewriting the program.`,
      ] },
      { heading: 'When the child gets it wrong: four rules, four results', body: [
        `“Where is the house?” Four pictures, only one right. What does the app do after a mistake? Take a child who presses at random, without repeating the same picture. We can write out the 24 possible orders, and count.`,
        `**Choose a rule,** and see how many questions are “passed” by someone who does not know the answer.`,
      ], visual: 'erreur', after: [
        `In the constructed example, pressing until the right picture takes 2.5 presses on average, and all 24 orders out of 24 end well. One attempt only: 6 out of 24. A hint after the first mistake: 2.125 presses, and again 24 out of 24. Two mistakes, then the answer shown and the question that comes back: 1.75 presses, 12 passes out of 24, and 12 questions that return.`,
        `**“Exercise finished” and “letter recognised” are two different facts.** Pressing until the end is pleasant and proves nothing. It is not a bad rule, as long as it is not reported to the parent as a success.`,
        `The one useful fact is “found on the first try”. And even that happens by chance 6 times out of 24, which is 1 time in 4. Ask on two different days: for someone who presses at random, the calculation falls to 1 in 16.`,
        `**Our preference for a first version: the fourth rule.** The child is never stuck, they see the answer, and the question returns later without reproach.`,
      ] },
      { heading: 'What a star says', body: [
        `A reward is a sentence. It should say something true.`,
      ], list: [
        `**A star names what was learned.** “You found the ba.” It does not say “Well done” for opening a screen.`,
        `**Nothing is lost.** No star taken away, no sad character, no lives running down.`,
        `**No streak of days that must not be broken.** A child who comes back after a week is welcomed as if it were yesterday.`,
        `**No countdown** while they are searching.`,
        `**No chest to open to find out what is inside,** and nothing to buy in order to continue.`,
        `**A collection rather than a score.** Recognised letters go into a box, and can be listened to again.`,
      ], after: [
        `**A child is not a target to be kept in front of a screen.** If an idea serves only to make them stay, remove it, even if it is pretty. For what suits an age or a particular child, work with a teacher or a psychologist.`,
      ] },
      { heading: 'When the chosen time is up', body: [
        `The parent chooses a length of time. Two apps run the same series of twelve activities, each lasting two to six minutes. The first cuts at the exact minute. The second finishes the activity already begun, and does not open a new one that would pass the limit by more than one minute.`,
        `**Move the slider,** and see what happens to the last activity.`,
      ], visual: 'seance', after: [
        `With 15 minutes, in this constructed example, the first app finishes 4 activities and cuts one after 1 minute out of 3. The second also finishes 4, cuts none and uses 14 minutes. With 20 minutes: 5 finished and one cut on one side, 6 finished in 21 minutes on the other.`,
        `**The end is a screen too.** The voice gives notice before the last activity: “One more, and that is all for today.” Then a calm scene, a goodbye, and nothing left to touch. The app does not offer the child “five more minutes”. That question goes to the parent, behind the door.`,
        `**How many minutes? This page does not say.** The parent chooses, and the child’s doctor can help if they are unsure.`,
      ] },
      { heading: 'A story app for children: the same rules', body: [
        `A story is read, listened to, or both. Here is what changes compared with letters.`,
      ], list: [
        `**Three ways to read, chosen with a picture.** “Tell me the story”, “I turn the pages”, “we read together”.`,
        `**The word spoken is the word shown.** If it lights up during the reading, it lights up at the right moment. Otherwise, remove the effect.`,
        `**In Arabic, the book opens the other way.** The pages turn to the right, and the drawing stays as it is.`,
        `**One page, one or two things to touch.** Ten hidden surprises make the story disappear.`,
        `**You start again where you stopped,** with a picture of the last page.`,
      ], after: [
        `**Write down the rights before you record.** Text, drawings, voice: for which languages, which media and how long? Someone in the legal profession should review this agreement. This page states no rule.`,
      ] },
      { heading: 'What has to be made before any code is written', body: [
        `How many voices, how many drawings, how many things to check? The rules of the example are simple. **An Arabic letter:** its name, its sound and one word, so 3 recordings, 1 drawing, and its written shapes. **A French letter:** 3 recordings, 1 drawing, 2 shapes. **A number:** 2 recordings, one per language, 1 drawing, 1 written form. **A word:** 2 recordings, 1 drawing, 2 texts. **A story page:** 2 voices, 1 drawing, 2 texts. **An activity:** the instruction, the hint and the ending, in two languages, so 6 recordings, 1 drawing and 6 texts. And everything produced is checked by a person.`,
        `**Tick what your first version would contain,** and watch the balls pile up.`,
      ], visual: 'contenu', after: [
        `With the 28 Arabic letters and the instructions of fifteen activities, the constructed example gives 174 recordings, 43 drawings and 407 items to check. With everything: 494, 190 and 1,147.`,
        `**Begin with a single complete unit.** Seven letters, six of them with four shapes and one with two, and three activities: 39 recordings, 10 drawings, 93 items to check. A teacher can really check them, and a child can show you whether it works.`,
        `These numbers are not an estimate of your project. Replace the rules with your own in a spreadsheet, and add it up again.`,
      ] },
      { heading: 'The sheet of one activity, filled in', body: [
        `One sheet per activity. It is the document that the teacher, the voice, the illustrator and the technical team all read. Here is one, invented for the example.`,
      ], list: [
        `**Name:** “Find the ba”.`,
        `**Goal:** recognise the letter ب on its own among four letters.`,
        `**Instruction in French:** « Touche le bâ. »`,
        `**Instruction in Arabic:** « المس حرف الباء ».`,
        `**What the child sees:** four letters in modelling clay, ب س م ك. Neither ت nor ث: they will come in another activity.`,
        `**What is expected:** one press on ب.`,
        `**First mistake:** the letter touched says its name, “That is the seen”. Then the instruction is repeated.`,
        `**Second mistake:** the ba rises and the voice names it. The child touches it. The question will return after two other activities.`,
        `**Ending:** “You found the ba.” The letter joins the box, with the picture of a door, باب.`,
        `**What the parent will see:** “ب: found on the first try on Tuesday, to review on Thursday.”`,
        `**Checked by:** the Arabic teacher, for the letter, the voice and the word. Date and initials.`,
      ], after: [
        `**Look at the lines about mistakes.** They are what separates a lesson from a questionnaire. Write them before drawing the screen.`,
      ] },
      { heading: 'The empty template, ready to copy', body: [
        `Copy these eleven lines into a shared document. An activity with no empty line is ready to be built.`,
      ], preOrdered: [
        `**Name of the activity.**`,
        `**Goal.** Only one, with a verb: recognise, count, match, trace.`,
        `**Instruction in French.** One sentence, eight words at most.`,
        `**Instruction in Arabic.** Written with its vowel signs, for the person who records it.`,
        `**What the child sees.** The pictures, how many, what moves.`,
        `**What is expected.** One single gesture.`,
        `**First mistake.** What is said, what is shown.`,
        `**Second mistake.** What is shown, and when the question returns.`,
        `**Ending.** The sentence, and what stays in the child’s box.`,
        `**What the parent will see.** One fact, with a day.`,
        `**Checked by, on.** One person, one date. Not “the team”.`,
      ] },
      { heading: 'The parent’s corner: four questions', body: [
        `The parent opens this page for a minute in the evening. It answers four questions, in this order.`,
      ], preOrdered: [
        `**What did they do?** “Tuesday, four activities, fourteen minutes.”`,
        `**What is recognised?** “Twelve letters, found on the first try on two different days.” The rule is written next to it.`,
        `**What should be reviewed?** “ع, confused with غ.”`,
        `**What can we do without the screen?** “Look for the ع on a box in the kitchen.”`,
      ], after: [
        `**Give no ranking, no percentage and no opinion about the child.** The app has seen a few presses on a tablet. It does not know whether the child was tired, whether a brother answered for them, or whether they know the letter on paper. Write this limit at the bottom of the page.`,
        `The settings are here too: the time, the language, the sound, the visible activities, and the button that erases the progress.`,
      ] },
      { heading: 'A brother, a sister, a parent far away', body: [
        `One tablet serves several people. Plan for it from the first drawing.`,
      ], list: [
        `**One picture per child, not a password.** The child touches their animal. If they touch the wrong one, it is not serious: the parent can move the session.`,
        `**The little brother who is watching.** A “we are playing together” profile records nothing, and leaves everyone’s progress as it was.`,
        `**Two children, two summaries.** Never side by side.`,
        `**A parent in another country.** They can receive the same summary as the one at home, if both adults agree. They can also record a story with their own voice, which the child listens to offline.`,
        `**A new tablet.** The parent can carry the progress over, with a code, from their own space.`,
      ], after: [
        `For families living abroad, also ask which language the child hears at home. The instruction in French and the letter in Arabic is one possible answer. The instruction in Spanish or in English is another.`,
      ] },
      { heading: 'If a school uses it with a class', body: [
        `A class is not thirty families. One person prepares, hands out and puts away, within a few minutes.`,
      ], list: [
        `**One code per class.** No e-mail address for the children, no account in their name.`,
        `**A picture or an everyday first name for each child.** The school keeps the list on its side.`,
        `**What the teacher sees:** the letters to review in the class, then child by child. No ranking displayed on the wall.`,
        `**What the teacher decides:** the activities of the day, and their order.`,
        `**Twelve tablets for twenty-four children.** Changing child takes one tap, not a sign-out.`,
        `**No network in the room.** Everything is downloaded the day before, and the results are sent later.`,
      ], after: [
        `Enrolment, absences and school reports are another job: see [school management software](${L.scolaire}).`,
        `**Before enrolling a single child, put your questions to a lawyer:** who has to agree, and in what form? This page states no rule about schools or about data.`,
      ] },
      { heading: 'Data: as little as possible, and on the device', body: [
        `Take each piece of information and ask: what does the app do differently if it does not have it? If the answer is “nothing”, do not ask for it.`,
      ], list: [
        `**Useful:** a nickname or a picture, an age band or a level, the language, the answers to the activities.`,
        `**Useless for learning a letter:** the full name, the child’s photo, the school, the address, the location, the contacts.`,
        `**What stays on the device:** by default, everything. Sending to a server is the parent’s choice, for a reason they understand.`,
        `**If the child records their voice,** the file stays on the tablet, and the parent can listen to it and delete it.`,
        `**Erasing takes one action,** by the parent, and it really erases.`,
      ], after: [
        `**Write this list on one page,** in French and in Arabic, in ordinary words. Rules about personal data and about children do exist. They change from one country to another: a lawyer will tell you which ones apply to you.`,
      ] },
      { heading: 'The door for adults, and what the stores say', body: [
        `A parental gate is a small adult task to complete before entering: reading a sentence, then doing what it asks. It guards money, links and settings. **It is not consent:** Apple’s page says that it is generally not the same as obtaining a parent’s agreement ([the page](${L.regles})).`,
        `Ideas come up during a project: an advertisement, a link, a small chat. **Tick what you would like to add** to an app made only for children, and see where each piece goes.`,
      ], visual: 'porte', after: [
        `**At Apple, in the Kids Category.** According to the page read on 29 December 2026, an app must not include links out, purchases or other distractions, unless they are kept in a reserved area behind a parental gate. Third-party advertising and third-party audience measurement should not be there, except in limited cases. And the app may not send third parties information that identifies a person or a device.`,
        `**At Google, in the programme for families.** An app aimed only at children may not request the location permission, may not use precise location and must not transmit the advertising identifier. It uses only SDKs approved for that audience. Advertising goes through SDKs certified for families, with no interest-based targeting and no remarketing ([the page](${L.familles})). That page does not mention a gate in front of a link: Apple is the one that asks for it.`,
        `**For an open chat with strangers, we write “to take out”.** Google’s page says that apps whose main purpose this is must not target children. For a secondary chat, it asks for reminders and settings held by an adult. Apple’s page does not forbid chat in the passage we read, but it requires a privacy policy. Our view for a reading app: the child does not need it.`,
        `**A gate does not make a page acceptable.** Only the store decides, and its rules change. Read them again on the day you submit. Publishing step by step is covered in [publishing an app](${L.publier}), and ways to fund an app in [the six models](${L.monetiser}).`,
      ] },
      { heading: 'The age you declare', body: [
        `Before publication, both stores ask who the app is for. The answer has consequences: tell the truth, not what sounds widest.`,
      ], list: [
        `**Google Play:** you declare a target audience, and that declaration must be accurate. The first groups are “5 and under”, “6 to 8” and “9 to 12”.`,
        `**Apple:** the Kids Category has three bands, 5 and under, 6 to 8, and 9 to 11.`,
        `**The age rating** is something else. It comes from a questionnaire about the content, and it does not say who the app is for.`,
        `**An app for both children and adults** needs a neutral age screen: people enter their date of birth freely, with nothing filled in and no hint about the right answer.`,
      ], after: [
        `Apple and Google also offer age signals. The first, Declared Age Range, passes on a range without giving the date of birth, and the second, Play Age Signals, is still in beta ([the page](${L.signaux})).`,
        `**For a first version, a single age group simplifies everything:** one instruction, one button size, one declaration.`,
      ] },
      { heading: 'In the car, offline, on the old tablet', body: [
        `The child does not see that the network has gone. They see that the animal does not come. So the app has to open anywhere.`,
      ], preOrdered: [
        `**The first unit is inside the app.** No download before the first activity.`,
        `**The rest arrives in small packs,** chosen by the parent, with the size written beside each one: “Seven letters, 20 MB”, for example.`,
        `**What is not downloaded is not shown to the child,** or stays clearly grey and silent. A wheel that spins for ever is a closed door.`,
        `**If the storage is full,** the app suggests that the parent delete finished stories first. Never the progress.`,
        `**The old tablet is the reference device.** It may be the one that is given to the child. Test on it before anything else.`,
        `**The sound is off.** A crossed-out ear appears, and a hand points to the volume button.`,
        `**The battery is low.** The message goes to the parent. For the child, the session ends normally.`,
      ], after: [
        `The mechanism for keeping answers and sending them later is in [the offline app](${L.horsligne}).`,
      ] },
      { heading: 'What AI can do here, and what it must not do', body: [
        `It works on the adults’ side, before the child arrives. That is where it helps.`,
      ], list: [
        `**Suggest draft exercises,** which a teacher checks, corrects or throws away.`,
        `**Prepare variants.** Ten sentences using the same seven letters, in a list to tick.`,
        `**Sort spellings.** A child writes « mézon »: is the answer an attempt at « maison »? Measure this with your own examples.`,
        `**Read aloud a text written by a parent,** with the caution already given about synthetic voices.`,
      ], after: [
        `**Two things it must not do.** Talk freely with a child, without a frame set by an adult. And decide that a child has a difficulty or a disorder: that belongs to a trained person who meets the child.`,
        `In December 2025, UNICEF published version 3.0 of its guidance on AI and children ([the page](${L.unicef})). Its ten requirements, in short: regulation, oversight and compliance; safety; data and privacy; non-discrimination and fairness; transparency, explainability and accountability; respect for human and child rights; best interests, development and well-being; inclusion; preparing children and giving them skills; an enabling environment. Read them before choosing an AI feature.`,
        `How to count the errors is in [measuring that an AI works](${L.mesure}), and what exists in Algerian Arabic in [AI tools for Darija](${L.darija}). See also [our AI systems](${L.ai}).`,
      ] },
      { heading: 'Trying it with a child: six moments', body: [
        `A parent is in the room and has said yes. So has the child. The adults do not speak, do not point, and do not smile when the finger gets close. One person takes notes.`,
      ], preOrdered: [
        `**They are given the tablet.** Where does the finger go first? This is the most valuable note.`,
        `**The first instruction.** Do they wait for the end of the sentence? Do they try to hear it again?`,
        `**The first mistake.** Do they look at the screen, or at you?`,
        `**They want something else.** Do they find the way back?`,
        `**The time is up.** Do they understand that it has ended?`,
        `**They give the tablet back.** Ask them: “Will you show me?” If they can show it, they have understood.`,
      ], after: [
        `**When to stop? As soon as the child no longer feels like it, or as soon as their parent says so.** No “just one more”. An interrupted trial is a result.`,
        `If the child fails, it is the screen that has failed. Write it down that way, and change the screen. Three children, one after another, can already show you what the meeting did not see.`,
      ] },
      { heading: 'Twelve situations: what the child sees, what the adult sees', body: [
        `Fill this in with the team before building. Each line gives the situation, then the two points of view.`,
      ], preOrdered: [
        `**Two wrong answers.** The child: the right picture rises and says its name. The adult: “to review”.`,
        `**No sound.** The child: a crossed-out ear, then a hand towards the volume. The adult: the written instruction, in small print.`,
        `**The network disappears.** The child: nothing changes. The adult: “results kept on the device”.`,
        `**Forty presses in ten seconds.** The child: a single effect, then a calm screen. The adult: those presses do not count as answers.`,
        `**A purchase button.** The child: they see none. The adult: they find it behind the door, with the price.`,
        `**The tablet goes to a brother.** The child: they touch another animal. The adult: two separate summaries.`,
        `**A call comes in.** The child: the activity waits in the same place. The adult: they answer, then hand the tablet back.`,
        `**The app is closed in the middle.** The child: on return, the activity starts again from the beginning. The adult: “started, not finished”.`,
        `**The time is up.** The child: one last activity, then a goodbye. The adult: the time used, and a button for tomorrow.`,
        `**One letter is confused with another.** The child: later, the two letters side by side, with their two voices. The adult: “ع confused with غ, three times”.`,
        `**A child who is colour-blind, or who uses only one hand.** The child: different shapes, not only colours, and everything within reach of one hand. The adult: a setting for changing sides.`,
        `**New content.** The child: one more picture on their shelf, with no announcement. The adult: what is new, its size, and who checked it.`,
      ], after: [
        `**If a line has no answer, a child will be the first to find it.**`,
      ] },
      { heading: 'Who does what in the project', body: [
        `A small team is enough, provided that each role has a name next to it. One person can hold two roles.`,
      ], list: [
        `**The teacher** chooses the order, writes the sheets and checks everything. Their agreement is needed before every publication.`,
        `**The voice** records with the teacher beside them, not alone with a list.`,
        `**The illustrator** draws three objects first, then shows them to children: “What is this?”`,
        `**The technical team** builds the app and the space where the teacher adds and corrects the content.`,
        `**The school or the association** finds families who volunteer and organises the trials.`,
        `**One person decides** when two opinions conflict. Write their name down before the first meeting.`,
      ], after: [
        `**The content space is a real part of the project.** Without it, fixing one word requires a new version of the app.`,
      ] },
      { heading: 'Ready-made app, platform or custom-built: three honest cases', body: [
        `Building is not always the right answer. No product is named here.`,
      ], preOrdered: [
        `**A ready-made app is suitable.** You want the children in your school to practise letters, and an existing app more or less follows your progression. Put it through the seven points of the part for parents.`,
        `**An existing platform is suitable.** Your content is made of videos, worksheets and lessons, for children who can read or for their parents. See [online training](${L.formation}).`,
        `**A custom-built app makes sense.** You have a method, characters, books or a voice that belong to you. You want two languages on the same screen, offline use, or a space for your teachers.`,
      ], after: [
        `**A test to help you choose: if you remove your logo, is there anything left that belongs to you?** If so, build around that. If not, begin with what exists.`,
        `To build, see [mobile apps](${L.mobile}) and [software development](${L.soft}).`,
      ] },
      { heading: 'The first version: a single unit, but finished', body: [
        `Ten half-finished units teach nobody anything. One complete unit teaches the team everything. The order of the steps is as follows.`,
      ], preOrdered: [
        `**Choose one reader, one language and seven letters** with the teacher.`,
        `**Write three sheets,** including the lines about mistakes.`,
        `**Draw the screens on paper,** and be the voice yourself in front of a child.`,
        `**Record a temporary voice** with a phone. The final voice comes after the trials.`,
        `**Build the three activities,** the mistake, the ending and the door.`,
        `**Try the six moments** with a few children and their parents, then fix what failed.`,
        `**Add the parent’s page,** with its four questions.`,
        `**Only then, seven more letters.** The rule is already known, and so are the sheets.`,
      ] },
      { heading: 'Twelve sentences for your specification', body: [
        `“The app will be fun and intuitive” cannot be checked. These sentences can. Copy the ones that concern you.`,
      ], preOrdered: [
        `**A child who cannot read starts the first activity without help.**`,
        `**Every instruction can be heard again** with the same button, in the same place.`,
        `**With the sound off, the screen still shows where to touch.**`,
        `**Four fingers placed together trigger only one action.**`,
        `**After two mistakes, the answer is shown and the question returns later.**`,
        `**When the chosen time is up, no activity is cut in the middle.**`,
        `**No link, no purchase and no setting can be reached without passing the door.**`,
        `**In airplane mode, all downloaded content opens and the answers are kept.**`,
        `**The app asks for no full name, no photo and no location.**`,
        `**The parent’s page distinguishes “finished” from “found on the first try”.**`,
        `**A teacher corrects a word or replaces a voice without the technical team.**`,
        `**Every item carries the name of the person who checked it, and the date.**`,
      ], after: [
        `The complete document is in [the specification of an app](${L.cahier}). On delivery day, go through the twelve sentences one by one with [a test sheet](${L.recette}). And check the contrast, the text size and the screen reader with [the page on accessibility](${L.acces}).`,
      ] },
      { heading: 'Ten terms for the technical reader', body: [
        `One sentence each, to follow the meeting.`,
      ], list: [
        `**Parental gate.** An adult task placed in front of purchases, links and settings.`,
        `**Neutral age screen.** A request for age that does not reveal the expected answer.`,
        `**Target audience.** The age groups for which you declare that you designed the app.`,
        `**Age band.** The range chosen in Apple’s Kids Category.`,
        `**Text-to-speech.** A voice produced by the device from a text.`,
        `**Hit target.** The area that reacts to the finger, sometimes larger than the drawing.`,
        `**Asset pack.** Voices and pictures downloaded separately.`,
        `**App pinning.** The setting that keeps the device in a single app; on a public terminal, it is called kiosk mode.`,
        `**Progress model.** The written rule that says when a letter is “recognised”.`,
        `**Content sheet.** The document that everyone reads through before building.`,
      ] },
      { heading: 'The best companies for creating an educational app in Algeria', body: [
        `This page ranks nobody. Our lists report what each company publishes on its own pages, with the date of reading. **They did not check experience with children’s apps.** Here is where to look, then what to ask.`,
      ], list: [
        `**An app, on any platform:** the [app development companies](${L.apps}).`,
        `**A mobile app:** the [mobile development companies](${L.mobiles}).`,
        `**Software made for you, with a space for teachers:** [custom software development](${L.sm}).`,
        `**What already exists:** the [Algerian educational sites](${L.educatifs}) and the [online courses](${L.coursligne}).`,
        `**Teams that animate characters:** the [Algerian video games](${L.jeux}).`,
      ], after: [
        `Then six questions for all of them, ours included. **Above all, see whether they show you something.**`,
      ], ordered: [
        `**“Give the tablet to a child and say nothing.”** With their parent beside them.`,
        `**“Get it wrong twice in front of me. What happens?”**`,
        `**“Show me everything that leads out of the app, and what stands in front of it.”**`,
        `**“Who checks the letters and the voices in Arabic?”**`,
        `**“How does a teacher correct a word on a Sunday morning, without you?”**`,
        `**“Which information about the child leaves the device, and why?”**`,
      ] },
      { heading: 'Symloop, and your first unit', body: [
        `Symloop is a software company in Algiers and Sétif, with more than 100 projects delivered. It builds custom software, iOS and Android apps, web platforms, SaaS and AI systems, including private AI, on the client’s servers or in Europe.`,
        `**For this subject, that means two things that go together:** the app in the child’s hand, and the web space where the teacher enters and corrects the content. Four points to know.`,
      ], list: [
        `**A written scope before starting.** Your twelve sentences can go into it, with the way to check them.`,
        `**A demo every two weeks.** It can be done with a child and their parent, and with the adults silent.`,
        `**Code and accounts in the client’s name.** If you want another rule, have it written in the scope.`,
        `**A rating of 5.0 on Clutch,** to be read at the source.`,
      ], after: [
        `Bring one completed sheet to the first conversation, even handwritten. See [software development](${L.soft}) and [mobile apps](${L.mobile}), then [write to us](${L.contact}).`,
      ] },
      { heading: 'Twelve questions about educational apps for children', faq: [
        { q: 'How do you create an educational app for children?', a: `Choose one reader, one language and seven letters with a teacher. Write three activity sheets with their lines about mistakes, try them on paper, then build that single unit with its ending and its door. Try it with children and their parents before adding the rest. Kids app development begins there, not with a list of features.` },
        { q: 'From what age can an app be offered to a child?', a: `This page gives no age: it is a question for the parents and the child’s doctor. To build, start from what the child reads and what their hand can do. The stores have a first group called “5 and under”.` },
        { q: 'Should the voice be recorded or synthetic?', a: `For letters, sounds and first words, a human voice checked by a teacher. For text that keeps changing, a synthetic voice can help, but it depends on the device: the language may be missing or sound different.` },
        { q: 'Can Arabic and French be in the same app?', a: `Yes, with two clear spaces. The child chooses a language with a picture and stays in it until the end of the activity. The Arabic screen is designed from right to left, with its letter shapes and its signs. It is not a translation of the French screen.` },
        { q: 'Is advertising allowed in a children’s app?', a: `According to the pages read on 29 December 2026, Apple says that third-party advertising should not be in the Kids Category, except in limited cases. Google sets conditions: SDKs certified for families, with no interest-based targeting. Our advice: without advertising, the child has one less way out of the app.` },
        { q: 'What is a parental gate?', a: `It is an adult task placed in front of purchases, links, settings and data. It keeps a child from entering by accident. It is neither a password nor a form of consent: Apple’s page says so.` },
        { q: 'Does the app work without internet?', a: `It should, if it is built for that. The first unit is inside the app, and the rest is downloaded in packs. To check, turn on airplane mode and hand over the tablet: the child should see no difference.` },
        { q: 'How do you know what the child has learned?', a: `The app only knows what they touched. “Found on the first try, on two different days” is a useful fact. “Exercise finished” is not: you can finish by chance too. The rest is seen without a screen, with you or with the teacher.` },
        { q: 'Android, iPhone or a website?', a: `Look at the devices that the families or the school have, and count them. An installed app suits offline use. A website suits the teachers’ space. For Google Play, the page we read says that a children’s app must not merely be a website shown inside a window.` },
        { q: 'Can a school use it with a class?', a: `Yes, if that is planned: one code per class, one picture per child, no e-mail address for the children, a change of child in one tap and offline use. For parents’ agreement and data, the school should ask a lawyer.` },
        { q: 'Can AI talk to the child?', a: `Technically, yes. We do not advise it without a frame set by an adult. AI is more useful beforehand: draft exercises, variants, sorting spellings, all checked by the teacher. It never decides that a child has a difficulty.` },
        { q: 'Where should we start?', a: `With a sheet, not with a logo. Fill in the eleven lines for one activity, then play it with paper and your own voice. After that come the screens, the temporary voice, the building, the trials, the parent’s page, and finally the other letters.` },
      ] },
    ],
    pullQuotes: [
      { after: 1, text: 'The app had been approved by the only people in the room who could read.' },
      { after: 10, text: '“Exercise finished” and “letter recognised” are two different facts.' },
      { after: 25, text: 'If the child fails, it is the screen that has failed.' },
    ],
    cta: { eyebrow: 'A single unit, but finished', title: 'What is the first thing the child should be able to do without you?', body: 'Write to us about a single activity: what the child sees, what they hear, and what happens when they get it wrong. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. Written scope before starting, a demo every two weeks, code and accounts in your name.' },
    related: { label: 'Read also', items: [
      { href: L.jeu, kind: 'Mobile game', name: 'Creating a game: prototype, engine, levels, tests' },
      { href: L.arfr, kind: 'Two languages', name: 'An app in Arabic and in French' },
      { href: L.publier, kind: 'Publishing', name: 'Publishing on Google Play and the App Store' },
      { href: L.horsligne, kind: 'Without network', name: 'Offline app and synchronisation' },
      { href: L.acces, kind: 'Accessibility', name: 'A website and an app for everyone' },
      { href: L.recette, kind: 'Check', name: 'User acceptance testing: a filled example' },
    ] },
  },
  ar: {
    kind: 'مدارس، روضات، دور نشر، جمعيات، معلّمون · التعلّم قبل القراءة · الجزائر · 2027',
    title: 'تطبيق تعليمي للأطفال في الجزائر (2027): كيف يُبنى لمن لا يقرأ بعد',
    dek: 'الطفل يمسك اللوحة ولا يقرأ. ووليّ الأمر يقرّر ولا يلعب. هذه طريقة بناء تطبيق يبدأ فيه الأول دون مساعدة، ويبقى كل ما عدا ذلك بيد الثاني.',
    publishedAt: 'ديسمبر 2026', readTime: '38 دقيقة قراءة', author: 'Symloop', about: ['تطبيق تعليمي للأطفال', 'تطبيقات تعليمية للأطفال', 'تعليم الحروف', 'تعليم القراءة للأطفال', 'قصص الأطفال', 'بوّابة الأولياء', 'الرقابة الأبوية', 'الصوت بالعربية والفرنسية'],
    intro: [
      `**تطبيق تعليمي للأطفال: يُبنى لثلاثة أشخاص، الطفل الذي يستعمله وقد لا يقرأ بعد، ووليّ الأمر الذي يقرّر ويريد أن يعرف، والشخص البالغ الذي يُعدّ المحتوى.** وهو ينجح حين يستطيع الطفل أن يبدأ ويخطئ وينتهي دون قراءة كلمة واحدة، وحين يبقى كل ما يتعلق بالمال والروابط والبيانات خلف باب مخصّص للبالغين.`,
      `كُتبت هذه الصفحة لمن يريد إنشاء تطبيق كهذا: مدرسة أو روضة، أو دار نشر لكتب الأطفال، أو معلّم أو مختص في النطق له طريقته، أو جمعية، أو أي شخص، في الجزائر أو خارجها، يريد أن ينقل العربية إلى الأطفال. لا تحتاج إلى معرفة البرمجة.`,
      `**أنت وليّ أمر وتبحث عن تطبيق تضعه بين يدي طفل؟** الجزء المعنون «أنت وليّ أمر» لك. يكفيه خمس دقائق، ولا يذكر اسم أي منتج.`,
      `**توضيحان قبل أن نبدأ.** المدرسة والطفل والعناصر العشرون وسلسلة الأنشطة وكل الأعداد في هذه الصفحة أمثلة مركّبة، لا قياسات. والصفحات الرسمية المذكورة قُرئت في 29 ديسمبر 2026، وقد تتغيّر.`,
    ],
    sections: [
      { heading: 'وافق الجميع، إلا من يمسك اللوحة', body: [
        `المشهد مركّب من أجل المثال. في مكتب مدرسة، يُعرض تطبيق جميل على البالغين. فيه قائمة، ونص ترحيب، وشاشة «اختر مستواك». الجميع يقرؤون ويبتسمون ويوافقون.`,
        `ثم تُعطى اللوحة لطفل في الخامسة. ينظر إلى الشاشة كلها. شيء واحد يتحرك: شريط إعلاني في الأسفل. يضغط عليه، فيجد نفسه في متجر.`,
      ], after: [
        `**لم يخطئ أحد. لكن التطبيق وافق عليه الأشخاص الوحيدون في الغرفة الذين يعرفون القراءة.**`,
        `من هنا تبدأ هذه الصفحة كلها. من يستعمل التطبيق لا يستطيع قراءته، ومن يختاره لا يستعمله. يجب أن نبني للاثنين، وأن تكون الموافقة الأخيرة للأول.`,
      ] },
      { heading: 'الجواب القصير، قبل رسم أي شاشة', body: [
        `تطبيق الأطفال الجيد يُختصر في ست جمل. احتفظ بها قربك طوال المشروع.`,
      ], list: [
        `**الصوت هو الواجهة.** كل تعليمة تُنطق، ويمكن سماعها من جديد بزر لا يتغيّر أبداً.`,
        `**الخطأ لحظة من الدرس.** ليس عقاباً، وليس طريقاً مسدوداً.`,
        `**النهاية مصمَّمة.** التطبيق يعرف كيف يتوقف، ويتوقف بين نشاطين.`,
        `**باب واحد للبالغين.** المال والروابط والإعدادات والبيانات خلفه.`,
        `**وليّ الأمر يتلقى وقائع.** «عُرف اثنا عشر حرفاً، وحرف ع يُراجَع»، لا علامة لمقارنة الأطفال.`,
        `**أقل قدر ممكن من البيانات.** اسم مستعار وفئة عمرية، على الجهاز نفسه.`,
      ], after: [
        `**ومفاجأة لمن يبدأ: جزء كبير من العمل ليس برمجة، بل محتوى.** حروف وكلمات وأصوات ورسوم، يراجع كلاً منها شخص. وستجد مثالاً بالأرقام في ما يلي.`,
        `لمواضيع قريبة صفحاتها، ولا نكررها هنا: [إنشاء لعبة على الهاتف](${L.jeu})، و[منصة تكوين عبر الإنترنت](${L.formation})، و[منصة دروس الدعم](${L.soutien})، و[برنامج الروضة](${L.creche})، و[المسابقات عبر الإنترنت](${L.quiz}).`,
      ] },
      { heading: 'أنت وليّ أمر: سبعة أمور تنظر إليها في خمس دقائق', body: [
        `ثبّت التطبيق، واجلس قرب الطفل، ولا تقل شيئاً في الدقيقة الأولى. ثم انظر إلى هذه النقاط السبع.`,
      ], preOrdered: [
        `**الحركة الأولى.** هل يستطيع الطفل أن يبدأ نشاطاً دون أن تقرأ له؟`,
        `**الصوت.** هل يقول بوضوح ما يجب فعله؟ وهل يمكن سماعه من جديد؟`,
        `**الخطأ.** أخطئ عمداً. هل يساعد التطبيق، أم يكتفي بإصدار صوت؟`,
        `**الخروج.** اضغط على كل ما يلمع. هل تصل إلى متجر أو إعلان أو موقع؟`,
        `**النهاية.** هل ينتهي النشاط، أم يبدأ التالي من تلقاء نفسه، مرة بعد مرة؟`,
        `**ما يطلبه.** اسم كامل، أو صورة، أو موقع؟ اسأل نفسك عن فائدة ذلك.`,
        `**ما يقوله لك.** ابحث عن صفحة الأولياء. هل تخبرك بشيء دقيق؟`,
      ], after: [
        `**هاتفك يستطيع من الآن أن يُبقي الطفل داخل تطبيق واحد.** في Android، يمكن تثبيت شاشة تطبيق وطلب الرمز للخروج منها ([الصفحة](${L.epingle})). وفي iPhone وiPad، تحصر ميزة «الوصول الموجَّه» الجهاز في تطبيق واحد، مع مدة محددة إن أردت ([الصفحة](${L.guide})). اقرأ صفحة Apple قبل تشغيلها: فهي تذكر أيضاً ما لا يتوفر أثناء الجلسة، مثل مكالمات الطوارئ.`,
        `الرقابة الأبوية تضبط الجهاز. وهي لا تعوّض حضورك، ولا اختيار التطبيق. وللسؤال عن العمر أو المدة، أو إن كان هناك ما يقلقك، تحدّث مع معلّم الطفل أو طبيبه.`,
      ] },
      { heading: 'ثلاثة أشخاص حول شاشة واحدة', body: [
        `قبل أي قائمة وظائف، اكتب سطراً لكل واحد منهم: ما يفعله، وما لا ينبغي أن يُضطر إلى فعله أبداً.`,
      ], list: [
        `**الطفل.** يستمع، ويلمس، ويخطئ، ويعيد المحاولة. لا يقرأ شيئاً، ولا يكتب، ولا يضبط، ولا يشتري.`,
        `**وليّ الأمر.** يختار، ويحدد المدة، وينظر إلى ما تدرّب عليه الطفل. وليس عليه أن يلعب كي يفهم.`,
        `**الشخص البالغ الذي يُعدّ المحتوى.** يضيف حرفاً أو صوتاً أو قصة، ثم يراجع. وليس عليه أن يتصل بالفريق التقني لتصحيح كلمة.`,
      ], after: [
        `في المدرسة يُضاف شخص رابع: المعلّم أمام قسمه. وله جزؤه في ما يلي.`,
        `**حين يتقاسم اثنان من هؤلاء الشاشة نفسها، يضيع أحدهما.** لذلك للطفل ولوليّ الأمر فضاءان منفصلان، وبينهما باب.`,
      ] },
      { heading: 'من يستطيع استعمال هذه الشاشة دون مساعدة؟', body: [
        `لنأخذ تطبيقاً مركّباً من أجل المثال، فيه عشرون عنصراً: نص ترحيب، وتعليمة منطوقة، وزر إغلاق صغير جداً، وزر شراء. يفتحه ثلاثة أشخاص: الأول لا يقرأ بعد، والثاني يقرأ كلمات قصيرة، والثالث يقرأ جملاً.`,
        `**اختر قارئاً،** وانظر كيف تتغيّر القائمة.`,
      ], visual: 'lecteur', after: [
        `للطفل الذي لا يقرأ بعد، ستة عناصر من أصل 20 تُستعمل دون مساعدة، وتسعة تحتاج إلى شخص بالغ. ولمن يقرأ كلمات قصيرة: تسعة وستة. ولمن يقرأ جملاً: أربعة عشر وعنصر واحد. وهذا العنصر الأخير زر إغلاق أصغر من الإصبع، والقراءة لا تغيّر في ذلك شيئاً.`,
        `**خمسة عناصر لا تتغيّر أبداً:** تاريخ الميلاد، والإعدادات، والرابط إلى موقع، والشراء، ومحو التقدّم. حتى الطفل الذي يجيد القراءة لا ينبغي أن يجدها في طريقه.`,
        `نقول «قارئ» ولا نقول «عمر». فتطبيق لطفل في الثالثة أو الخامسة أو الثامنة يُضبط أولاً على ما يستطيع الطفل قراءته وعلى ما تستطيع يده فعله. العمر إشارة مفيدة لمتاجر التطبيقات، لكنه لا يصف الطفل الذي أمامك.`,
        `**قم بهذا التمرين على شاشاتك أنت** قبل أن تدفع ثمن أي رسم نهائي. يكفي [نموذج أولي للشاشات](${L.maquette}): سطر لكل عنصر، وثلاثة أعمدة.`,
      ] },
      { heading: 'الصوت هو الواجهة', body: [
        `القائمة صفحة تُقرأ. ولمن لا يقرأ، القائمة صوت وبضع صور. وهذا يغيّر طريقة رسم كل شاشة.`,
      ], preOrdered: [
        `**تُنطق التعليمة فور فتح الشاشة.** جملة واحدة، وفعل واحد، وشيء واحد يُطلب. «المس حرف الباء.»`,
        `**زر واحد لإعادة الاستماع،** بالصورة نفسها وفي المكان نفسه، في كل الشاشات.`,
        `**يتوقف الصوت حين يلمس الطفل الشاشة.** لقد فهم، فلا نعيد عليه الجملة.`,
        `**تقول الصورة ما يقوله الصوت.** أذن مرسومة للاستماع، ويد للمس.`,
        `**الصمت مسموح.** إن لم يحدث شيء، تعود التعليمة مرة واحدة بهدوء، ثم تنتظر.`,
        `**يبقى النص ظاهراً بخط صغير** للشخص البالغ الجالس قرب الطفل، فيقرأ التعليمة ويعيد صياغتها.`,
      ], after: [
        `لمن هم في الخامسة أو أقل، تنصح وثائق Google Play بمساندة من لا يقرأ، باعتماد محدود على النص وأيقونات كبيرة ([الصفحة](${L.audience})). وتقترح وثائق Apple إضافة صوت إلى بوّابة الأولياء، يقول للطفل الذي لا يقرأ بعد أن ينادي وليّ أمره ([الصفحة](${L.kids})).`,
        `**اختبار بسيط: أطفئ الصوت، ثم غطِّ النص.** يجب أن تبيّن الشاشة أيضاً أين يلمس الطفل.`,
      ] },
      { heading: 'صوت مسجّل أم صوت اصطناعي؟', body: [
        `كلاهما موجود، ولكل منهما عمله.`,
      ], list: [
        `**للحروف والأصوات والكلمات الأولى: شخص يسجّل، ومعلّم يستمع.** سيكرر الطفل ما يسمعه، والصوت غير الدقيق يُتعلَّم هو أيضاً.`,
        `**للنص الذي يتغيّر باستمرار: يمكن أن يساعد الصوت الاصطناعي.** اسم، أو رسالة من وليّ الأمر، أو جملة جديدة.`,
        `**في Android، يعتمد الصوت الاصطناعي على الهاتف.** يستطيع التطبيق أن يسأل إن كانت اللغة متوفرة، وقد يكون الجواب أن بيانات تنقص أو أن اللغة غير مدعومة ([الصفحة](${L.tts})). فقد يغيب الصوت، أو يختلف من جهاز إلى آخر.`,
      ], after: [
        `**ثم اختر اللغة وصرّح بها.** العربية الفصحى، أو الدارجة، أو الفرنسية، أو الأمازيغية: كل منها اختيار ممكن، بصوت واحد لكل لغة ودون خلط في الجملة نفسها. واكتب في صفحة التطبيق ما سيسمعه الطفل. فوليّ الأمر الذي ينتظر الفصحى ويسمع الدارجة سيفاجأ، والعكس صحيح.`,
        `ومن الاختيارات المعقولة: الحرف والكلمة بالفصحى، والتشجيع بلغة البيت. اسأل المعلّم، ثم التزم بما قررتما.`,
        `**أثناء التسجيل،** حافظ على الشخص نفسه، والغرفة نفسها، والمسافة نفسها من الميكروفون. وأعطِ كل ملف اسماً واضحاً، مثل «حرف-الباء-صوت»، قبل أن يصبح لديك ثلاثمائة ملف.`,
      ] },
      { heading: 'يد الطفل', body: [
        `قد يأتي الإصبع الصغير من الجانب، ويبقى على الشاشة، ومعه ثلاثة أصابع أخرى. وعلى الشاشة أن تتوقع ذلك.`,
      ], list: [
        `**أهداف كبيرة ومتباعدة.** تنصح Google بما لا يقل عن 48 dp في Android، وهي وحدة لا ترتبط بالشاشة ([الصفحة](${L.cibles})). هذا حد أدنى عام، لم يُكتب خصيصاً للأطفال: ابدأ بأكبر منه وجرّب.`,
        `**حركة واحدة في كل شاشة.** إما اللمس وإما السحب. لا ضغط مزدوجاً، ولا ضغطاً طويلاً خفياً.`,
        `**راحة اليد على الحافة لا تفعل شيئاً.** لا زر ملتصق بأسفل الشاشة.`,
        `**سحب متسامح.** الصورة التي تُترك قرب مكانها الصحيح تستقر فيه، وإن تُركت بعيداً عادت دون صوت فشل.`,
        `**أربعة أصابع في وقت واحد.** يحتفظ التطبيق بالأول ويتجاهل البقية، ولا يفتح أربعة أشياء.`,
        `**ضغطتان سريعتان تُحسبان ضغطة واحدة.** وإلا تجاوز الطفل شاشة دون أن يراها.`,
        `**استجابة فورية.** ما يُلمس يتحرك في الحال، حتى لو جاء الجواب بعد قليل.`,
      ], after: [
        `وتنبّه Google Play أيضاً إلى أن التطبيق قد لا يناسب هذا العمر إذا تطلّب ردود فعل سريعة أو مهارات يدوية دقيقة أو الكتابة، أو إذا كان يعاقب.`,
      ] },
      { heading: 'تعليم الحروف العربية: الحرف وأشكاله ونقاطه', body: [
        `تطبيق تعليم الحروف العربية ليس ترجمة لتطبيق فرنسي. إنه يُصمَّم بطريقة أخرى منذ الشاشة الأولى.`,
      ], preOrdered: [
        `**يتغيّر شكل الحرف حسب موضعه.** اثنان وعشرون حرفاً تتصل من الجهتين ولها أربعة أشكال. وستة حروف لا تتصل بما بعدها، ا د ذ ر ز و، ولها شكلان. فالمجموع 22 × 4 + 6 × 2 = 100 شكل يجب عرضه.`,
        `**ابدأ بشكل واحد، ثم اعرض البقية داخل كلمة.** جدول من مئة رسم ليس درساً أول.`,
        `**الحركات يجب أن تُرى.** يُرسم التشكيل كبيراً، مع فراغ فوق الحرف وتحته. وتحقّق من السطر كاملاً: لا يجوز أن تلمس الحركة العليا السطر السابق.`,
        `**نقاط منفصلة عن جسم الحرف.** ب ت ث لا تختلف إلا بنقاطها. اختر خطاً نقاطه مستديرة وواضحة وفي مكانها الصحيح، ثم اعرضه على معلّم.`,
        `**اتجاه الكتابة يُعرض.** إصبع أو كرة من الصلصال ترسم الحرف من اليمين إلى اليسار، والطفل يتبع الطريق نفسه.`,
        `**الشاشة كلها تبدأ من اليمين.** الصورة الأولى على اليمين، و«التالي» نحو اليسار. أما الصور نفسها فلا تُقلب.`,
        `**قرّر شكل الأرقام.** 1، 2، 3 أو ١، ٢، ٣: اسأل المدرسة عمّا يراه الطفل في القسم، والتزم باختيار واحد.`,
      ], after: [
        `بناء واجهة باللغتين، بخطوطها وتواريخها وترجماتها، تجده في [التطبيق بالعربية والفرنسية](${L.arfr}).`,
      ] },
      { heading: 'تعليم القراءة بالفرنسية: السؤال الذي تطرحه على المدرسة', body: [
        `في تطبيق لتعليم القراءة، سؤال واحد يجنّبك إعادة كل الرسوم: **أي خط يراه الطفل في القسم؟** خط اليد المتصل أم خط الطباعة، والحروف الكبيرة أولاً أم لا. المدرسة تجيب، وأنت تتبعها.`,
      ], list: [
        `**اسم الحرف غير صوته.** في الفرنسية يُسمّى الحرف «bé» وصوته «b». سجّل الاثنين، وقل أيهما تعلّم.`,
        `**كلمة واحدة، وصورة لا تحتمل الشك.** رسم قد يكون قطاً أو نمراً أو أسداً لا يعلّم حرف C.`,
        `**الحروف ذات العلامات حروف يجب عرضها،** لا تفاصيل في الخط.`,
        `**لغتان، ووقتان.** يختار الطفل لغة بلمس صورة، ويبقى فيها إلى نهاية النشاط.`,
      ], after: [
        `أما التدرّج، أي ترتيب الحروف والأصوات، فهو من شأن المعلّم. التطبيق يحترمه، ويسمح بتغييره دون إعادة البرنامج.`,
      ] },
      { heading: 'حين يخطئ الطفل: أربع قواعد وأربع نتائج', body: [
        `«أين البيت؟» أربع صور، وواحدة فقط صحيحة. ماذا يفعل التطبيق بعد الخطأ؟ لنأخذ طفلاً يضغط عشوائياً دون أن يعيد الصورة نفسها. يمكن كتابة الترتيبات الأربعة والعشرين كلها، ثم العدّ.`,
        `**اختر قاعدة،** وانظر كم سؤالاً «ينجح» فيه من لا يعرف الجواب.`,
      ], visual: 'erreur', after: [
        `في هذا المثال المركّب، إذا استمر الضغط حتى الصورة الصحيحة، بلغ المتوسط 2.5 ضغطة، وانتهت الترتيبات الأربعة والعشرون كلها بنجاح. ومع محاولة واحدة: ستة من أصل 24. ومع تلميح بعد الخطأ الأول: 2.125 ضغطة، ومن جديد 24 من أصل 24. ومع خطأين ثم عرض الجواب وعودة السؤال: 1.75 ضغطة، و12 نجاحاً من أصل 24، و12 سؤالاً يعود.`,
        `**«انتهى التمرين» و«عُرف الحرف» واقعتان مختلفتان.** الضغط حتى النهاية ممتع ولا يثبت شيئاً. وليست هذه قاعدة سيئة، بشرط ألا تُعرض على وليّ الأمر على أنها نجاح.`,
        `الواقعة المفيدة الوحيدة هي «وُجد من المحاولة الأولى». وحتى هذه تحدث بالمصادفة ست مرات من أصل 24، أي مرة من كل أربع. اطلبها في يومين مختلفين: بالنسبة إلى من يضغط عشوائياً، ينزل الحساب إلى مرة من كل 16.`,
        `**اختيارنا لنسخة أولى: القاعدة الرابعة.** لا يعلق الطفل أبداً، ويرى الجواب، ويعود السؤال لاحقاً دون لوم.`,
      ] },
      { heading: 'ماذا تقول النجمة؟', body: [
        `المكافأة جملة. ويجب أن تقول شيئاً صحيحاً.`,
      ], list: [
        `**النجمة تسمّي ما تعلّمه الطفل.** «وجدتَ حرف الباء.» ولا تقول «أحسنت» لمجرد فتح شاشة.`,
        `**لا شيء يضيع.** لا نجمة تُسحب، ولا شخصية حزينة، ولا أرواح تنقص.`,
        `**لا سلسلة أيام يجب ألا تنقطع.** الطفل الذي يعود بعد أسبوع يُستقبل كأنه كان هنا أمس.`,
        `**لا عدّ تنازلياً** أثناء البحث.`,
        `**لا صندوق يُفتح لمعرفة ما فيه،** ولا شيء يُشترى من أجل المتابعة.`,
        `**مجموعة بدل النقاط.** الحروف التي عُرفت توضع في علبة، ويمكن الاستماع إليها من جديد.`,
      ], after: [
        `**الطفل ليس هدفاً نبقيه أمام الشاشة.** إذا كانت فكرة ما لا تفيد إلا في إبقائه، فاحذفها ولو كانت جميلة. ولمعرفة ما يناسب عمراً أو طفلاً بعينه، اعمل مع معلّم أو مختص نفساني.`,
      ] },
      { heading: 'حين ينتهي الوقت المختار', body: [
        `يختار وليّ الأمر مدة. ويعرض تطبيقان السلسلة نفسها من اثني عشر نشاطاً، يدوم كل منها من دقيقتين إلى ست دقائق. الأول يقطع عند الدقيقة المحددة تماماً. والثاني يُكمل النشاط الذي بدأ، ولا يفتح نشاطاً جديداً يتجاوز المدة بأكثر من دقيقة واحدة.`,
        `**حرّك المدة،** وانظر ما يحدث للنشاط الأخير.`,
      ], visual: 'seance', after: [
        `مع 15 دقيقة، في هذا المثال المركّب، يُنجز التطبيق الأول أربعة أنشطة ويقطع نشاطاً بعد دقيقة واحدة من أصل ثلاث. ويُنجز الثاني أربعة أنشطة أيضاً، ولا يقطع شيئاً، ويستعمل 14 دقيقة. ومع 20 دقيقة: خمسة أنشطة منجزة ونشاط مقطوع في جهة، وستة أنشطة منجزة في 21 دقيقة في الجهة الأخرى.`,
        `**النهاية شاشة أيضاً.** ينبّه الصوت قبل النشاط الأخير: «نشاط واحد بعد، وننتهي لهذا اليوم.» ثم مشهد هادئ، ووداع، ولا شيء يُلمس بعد ذلك. ولا يعرض التطبيق على الطفل «خمس دقائق أخرى». هذا السؤال يُطرح على وليّ الأمر، خلف البوّابة.`,
        `**كم دقيقة؟ هذه الصفحة لا تقول ذلك.** وليّ الأمر يختار، وطبيب الطفل يستطيع مساعدته إن تردد.`,
      ] },
      { heading: 'تطبيق قصص الأطفال: القواعد نفسها', body: [
        `القصة تُقرأ أو تُسمع، أو الاثنان معاً. وهذا ما يتغيّر مقارنة بالحروف.`,
      ], list: [
        `**ثلاث طرق للقراءة، تُختار بصورة.** «احكِ لي»، «أنا أقلب الصفحات»، «نقرأ معاً».`,
        `**الكلمة المنطوقة هي الكلمة المعروضة.** إن كانت تضيء أثناء القراءة، فلتضئ في اللحظة الصحيحة. وإلا فاحذف هذا التأثير.`,
        `**في العربية يُفتح الكتاب من الجهة الأخرى.** تُقلب الصفحات نحو اليمين، ويبقى الرسم كما هو.`,
        `**في الصفحة شيء أو شيئان يُلمسان.** عشر مفاجآت مخفية تُضيع القصة.`,
        `**يواصل الطفل من حيث توقف،** مع صورة لآخر صفحة.`,
      ], after: [
        `**اكتب الحقوق قبل التسجيل.** النص والرسوم والصوت: لأي لغات، وأي وسائط، وأي مدة؟ يجب أن يراجع مختص في القانون هذا الاتفاق. وهذه الصفحة لا تذكر أي قاعدة.`,
      ] },
      { heading: 'ما الذي يجب صنعه قبل كتابة البرنامج؟', body: [
        `كم صوتاً، وكم رسماً، وكم عنصراً للمراجعة؟ قواعد المثال بسيطة. **الحرف العربي:** اسمه وصوته وكلمة، أي ثلاثة تسجيلات، ورسم واحد، وأشكاله المكتوبة. **الحرف الفرنسي:** ثلاثة تسجيلات، ورسم، وشكلان. **العدد:** تسجيلان، واحد لكل لغة، ورسم، وكتابة واحدة. **الكلمة:** تسجيلان، ورسم، ونصان. **صفحة القصة:** صوتان، ورسم، ونصان. **النشاط:** التعليمة والتلميح والنهاية بلغتين، أي ستة تسجيلات، ورسم، وستة نصوص. وكل ما يُنتج يراجعه شخص.`,
        `**ضع علامة أمام ما تحتويه نسختك الأولى،** وانظر كيف تتراكم الكرات.`,
      ], visual: 'contenu', after: [
        `مع الحروف العربية الثمانية والعشرين وتعليمات خمسة عشر نشاطاً، يعطي المثال المركّب 174 تسجيلاً، و43 رسماً، و407 عناصر للمراجعة. ومع كل شيء: 494 و190 و1147.`,
        `**ابدأ بركن واحد كامل.** سبعة حروف، ستة منها بأربعة أشكال وواحد بشكلين، وثلاثة أنشطة: 39 تسجيلاً، وعشرة رسوم، و93 عنصراً للمراجعة. يستطيع معلّم أن يراجعها فعلاً، ويستطيع طفل أن يريك إن كان ذلك ينجح.`,
        `هذه الأعداد ليست تقديراً لمشروعك. ضع قواعدك أنت في جدول حسابي، وأعد الجمع.`,
      ] },
      { heading: 'بطاقة نشاط واحد، مملوءة', body: [
        `بطاقة لكل نشاط. وهي الوثيقة التي يقرؤها المعلّم وصاحب الصوت والرسّام والفريق التقني جميعاً. وهذه واحدة، مخترعة من أجل المثال.`,
      ], list: [
        `**الاسم:** «ابحث عن الباء».`,
        `**الهدف:** التعرّف على الحرف ب منفرداً بين أربعة حروف.`,
        `**التعليمة بالفرنسية:** « Touche le bâ. »`,
        `**التعليمة بالعربية:** «المس حرف الباء».`,
        `**ما يراه الطفل:** أربعة حروف من الصلصال، ب س م ك. لا ت ولا ث: سيأتيان في نشاط آخر.`,
        `**المنتظر:** ضغطة واحدة على ب.`,
        `**الخطأ الأول:** ينطق الحرف الملموس اسمه، «هذا حرف السين». ثم تُعاد التعليمة.`,
        `**الخطأ الثاني:** يرتفع حرف الباء ويسمّيه الصوت، ويلمسه الطفل. ويعود السؤال بعد نشاطين آخرين.`,
        `**النهاية:** «وجدتَ حرف الباء.» ينضم الحرف إلى العلبة، مع صورة باب.`,
        `**ما سيراه وليّ الأمر:** «ب: وُجد من المحاولة الأولى يوم الثلاثاء، ويُراجَع يوم الخميس.»`,
        `**المراجعة:** معلّمة اللغة العربية، للحرف والصوت والكلمة. التاريخ والأحرف الأولى من الاسم.`,
      ], after: [
        `**انظر إلى سطري الخطأ.** هما ما يميّز الدرس عن الاستبيان. اكتبهما قبل رسم الشاشة.`,
      ] },
      { heading: 'النموذج الفارغ، جاهز للنسخ', body: [
        `انسخ هذه السطور الأحد عشر في وثيقة مشتركة. النشاط الذي لا سطر فارغاً فيه جاهز للبناء.`,
      ], preOrdered: [
        `**اسم النشاط.**`,
        `**الهدف.** هدف واحد، بفعل: يتعرّف، يعدّ، يطابق، يرسم.`,
        `**التعليمة بالفرنسية.** جملة واحدة، ثماني كلمات على الأكثر.`,
        `**التعليمة بالعربية.** مكتوبة بالتشكيل لمن يسجّلها.`,
        `**ما يراه الطفل.** الصور، وعددها، وما يتحرك.`,
        `**المنتظر.** حركة واحدة.`,
        `**الخطأ الأول.** ما يُقال، وما يُعرض.`,
        `**الخطأ الثاني.** ما يُعرض، ومتى يعود السؤال.`,
        `**النهاية.** الجملة، وما يبقى في علبة الطفل.`,
        `**ما سيراه وليّ الأمر.** واقعة واحدة، مع اليوم.`,
        `**المراجعة، والتاريخ.** شخص واحد وتاريخ واحد، لا «الفريق».`,
      ] },
      { heading: 'ركن وليّ الأمر: أربعة أسئلة', body: [
        `يفتح وليّ الأمر هذه الصفحة دقيقة في المساء. وهي تجيب عن أربعة أسئلة، بهذا الترتيب.`,
      ], preOrdered: [
        `**ماذا فعل؟** «الثلاثاء، أربعة أنشطة، أربع عشرة دقيقة.»`,
        `**ماذا عرف؟** «اثنا عشر حرفاً، وُجدت من المحاولة الأولى في يومين مختلفين.» والقاعدة مكتوبة إلى جانبها.`,
        `**ماذا يُراجَع؟** «حرف ع، اختلط بحرف غ.»`,
        `**ماذا يمكن أن نفعل دون شاشة؟** «ابحثا عن حرف ع على علبة في المطبخ.»`,
      ], after: [
        `**لا ترتيب، ولا نسبة مئوية، ولا رأي في الطفل.** لقد رأى التطبيق بضع ضغطات على لوحة. وهو لا يعرف إن كان الطفل متعباً، أو إن أجاب أخوه مكانه، أو إن كان يعرف الحرف على الورق. اكتب هذا الحد في أسفل الصفحة.`,
        `والإعدادات هنا أيضاً: المدة، واللغة، والصوت، والأنشطة الظاهرة، وزر محو التقدّم.`,
      ] },
      { heading: 'أخ وأخت، ووليّ أمر بعيد', body: [
        `اللوحة الواحدة يستعملها أكثر من شخص. احسب حساب ذلك منذ الرسم الأول.`,
      ], list: [
        `**صورة لكل طفل، لا كلمة سر.** يلمس الطفل حيوانه. وإن أخطأ فلا بأس: يستطيع وليّ الأمر أن ينقل الجلسة.`,
        `**الأخ الصغير الذي يشاهد.** وضع «نلعب معاً» لا يسجّل شيئاً، ويترك تقدّم كل طفل كما هو.`,
        `**طفلان، ملخّصان.** ولا يوضعان جنباً إلى جنب أبداً.`,
        `**وليّ أمر في بلد آخر.** يمكنه أن يتلقى الملخّص نفسه الذي يتلقاه من في البيت، إذا اتفق الاثنان. ويمكنه أيضاً أن يسجّل قصة بصوته، يسمعها الطفل دون شبكة.`,
        `**لوحة جديدة.** ينقل وليّ الأمر التقدّم برمز من فضائه.`,
      ], after: [
        `وللعائلات المقيمة في الخارج، اسأل أيضاً عن اللغة التي يسمعها الطفل في البيت. التعليمة بالفرنسية والحرف بالعربية جواب ممكن. والتعليمة بالإسبانية أو بالإنجليزية جواب آخر.`,
      ] },
      { heading: 'إذا استعملته مدرسة مع قسم', body: [
        `القسم ليس ثلاثين عائلة. شخص واحد يُعدّ ويوزّع ويجمع، في بضع دقائق.`,
      ], list: [
        `**رمز لكل قسم.** لا بريد إلكترونياً للأطفال، ولا حساب بأسمائهم.`,
        `**صورة أو اسم متداول لكل طفل.** وتحتفظ المدرسة بالقائمة عندها.`,
        `**ما يراه المعلّم:** الحروف التي تُراجَع في القسم، ثم طفلاً بعد طفل. ولا ترتيب معلّقاً على الحائط.`,
        `**ما يقرره المعلّم:** أنشطة اليوم وترتيبها.`,
        `**اثنتا عشرة لوحة لأربعة وعشرين طفلاً.** الانتقال من طفل إلى آخر بضغطة واحدة، دون تسجيل خروج.`,
        `**لا شبكة في القاعة.** يُنزَّل كل شيء في اليوم السابق، وتُرسل النتائج لاحقاً.`,
      ], after: [
        `التسجيلات والغيابات وكشوف النقاط عمل آخر: انظر [برامج التسيير المدرسي](${L.scolaire}).`,
        `**قبل تسجيل أي طفل، اطرح أسئلتك على محامٍ:** من يجب أن يوافق، وبأي شكل؟ هذه الصفحة لا تذكر أي قاعدة عن المدارس ولا عن البيانات.`,
      ] },
      { heading: 'البيانات: أقل ما يمكن، وعلى الجهاز', body: [
        `خذ كل معلومة واسأل: ما الذي يتغيّر في التطبيق إن لم تكن لديه؟ إن كان الجواب «لا شيء»، فلا تطلبها.`,
      ], list: [
        `**مفيد:** اسم مستعار أو صورة رمزية، وفئة عمرية أو مستوى، واللغة، والأجوبة في الأنشطة.`,
        `**لا يفيد في تعلّم حرف:** الاسم الكامل، وصورة الطفل، والمدرسة، والعنوان، والموقع، وجهات الاتصال.`,
        `**ما يبقى على الجهاز:** كل شيء ما لم يُختر غير ذلك. والإرسال إلى خادم اختيار وليّ الأمر، لسبب يفهمه.`,
        `**إذا سجّل الطفل صوته،** بقي الملف على اللوحة، ويستطيع وليّ الأمر أن يسمعه ويمحوه.`,
        `**المحو بخطوة واحدة،** يقوم بها وليّ الأمر، وهو محو فعلي.`,
      ], after: [
        `**اكتب هذه القائمة في صفحة واحدة،** بالفرنسية وبالعربية، وبكلمات عادية. القواعد الخاصة بالبيانات الشخصية وبالأطفال موجودة، وتختلف من بلد إلى آخر: وسيخبرك محامٍ بما ينطبق عليك.`,
      ] },
      { heading: 'بوّابة الأولياء، وما يقوله المتجران', body: [
        `بوّابة الأولياء مهمة صغيرة للبالغين يجب إنجازها قبل الدخول: قراءة جملة، ثم فعل ما تطلبه. وهي تحرس المال والروابط والإعدادات. **لكنها ليست موافقة:** توضح صفحة Apple أنها لا تساوي عموماً الحصول على موافقة وليّ الأمر ([الصفحة](${L.regles})).`,
        `أثناء المشروع تظهر أفكار: إعلان، أو رابط، أو دردشة صغيرة. **ضع علامة أمام ما تودّ إضافته** إلى تطبيق مخصّص للأطفال وحدهم، وانظر أين توضع كل قطعة.`,
      ], visual: 'porte', after: [
        `**لدى Apple، في فئة الأطفال.** حسب الصفحة المقروءة في 29 ديسمبر 2026، لا يجوز أن يحتوي التطبيق على روابط إلى الخارج أو مشتريات أو مشتتات أخرى، إلا في مكان مخصّص خلف بوّابة الأولياء. ولا ينبغي أن توجد فيه إعلانات أو أدوات لقياس الجمهور من طرف ثالث، إلا في حالات محدودة. ولا يجوز للتطبيق أن يرسل إلى طرف ثالث معلومات تحدد هوية شخص أو جهاز.`,
        `**لدى Google، في برنامج العائلات.** لا يجوز لتطبيق موجّه إلى الأطفال وحدهم أن يطلب إذن الموقع، ولا أن يستعمل الموقع الدقيق، ولا أن يرسل المعرّف الإعلاني. ولا يستعمل إلا أدوات برمجية مقبولة لهذا الجمهور. وتمر الإعلانات عبر أدوات معتمدة للعائلات، دون استهداف حسب الاهتمامات ودون إعادة استهداف ([الصفحة](${L.familles})). ولا تذكر هذه الصفحة بوّابة أمام الرابط: فهي شرط لدى Apple.`,
        `**وللدردشة المفتوحة مع غرباء، نكتب «يُحذف».** تقول صفحة Google إن التطبيقات التي يكون هذا غرضها الرئيسي يجب ألا تستهدف الأطفال. أما الدردشة الثانوية فتطلب لها تذكيرات وإعدادات بيد شخص بالغ. ولا تمنع صفحة Apple الدردشة في المقطع الذي قرأناه، لكنها تشترط سياسة خصوصية. ورأينا في تطبيق لتعليم القراءة: الطفل لا يحتاج إليها.`,
        `**البوّابة لا تجعل كل ما وراءها مقبولاً.** المتجر وحده يقرر، وقواعده تتغيّر. أعد قراءتها يوم الإرسال. النشر خطوة بخطوة موجود في [نشر تطبيق](${L.publier})، وطرق تمويل التطبيق في [النماذج الستة](${L.monetiser}).`,
      ] },
      { heading: 'العمر الذي تصرّح به', body: [
        `قبل النشر، يسألك المتجران عمّن يتوجه إليه التطبيق. وللجواب نتائج: قل الحقيقة، لا ما يبدو أوسع.`,
      ], list: [
        `**Google Play:** تصرّح بجمهور مستهدف، ويجب أن يكون التصريح دقيقاً. والمجموعات الأولى هي «5 سنوات أو أقل»، و«من 6 إلى 8»، و«من 9 إلى 12».`,
        `**Apple:** في فئة الأطفال ثلاث شرائح: خمس سنوات أو أقل، ومن 6 إلى 8، ومن 9 إلى 11.`,
        `**التصنيف العمري** أمر آخر. فهو ينتج عن استبيان حول المحتوى، ولا يقول لمن يتوجه التطبيق.`,
        `**التطبيق الموجّه إلى الأطفال والبالغين معاً** يحتاج إلى شاشة عمر محايدة: يكتب الشخص تاريخ ميلاده بحرية، دون جواب جاهز ودون تلميح إلى الجواب المطلوب.`,
      ], after: [
        `وتقدّم Apple وGoogle أيضاً إشارات عن العمر. الأولى، Declared Age Range، تنقل شريحة دون إعطاء تاريخ الميلاد، والثانية، Play Age Signals، ما زالت نسخة تجريبية ([الصفحة](${L.signaux})).`,
        `**لنسخة أولى، مجموعة عمرية واحدة تبسّط كل شيء:** تعليمة واحدة، وحجم زر واحد، وتصريح واحد.`,
      ] },
      { heading: 'في السيارة، دون شبكة، وعلى اللوحة القديمة', body: [
        `لا يرى الطفل أن الشبكة انقطعت. يرى أن الحيوان لم يأتِ. لذلك يجب أن يُفتح التطبيق في كل مكان.`,
      ], preOrdered: [
        `**الركن الأول داخل التطبيق.** لا تنزيل قبل النشاط الأول.`,
        `**والبقية تأتي في حزم صغيرة** يختارها وليّ الأمر، والحجم مكتوب إلى جانبها: «سبعة حروف، 20 ميغابايت» مثلاً.`,
        `**ما لم يُنزَّل لا يظهر للطفل،** أو يبقى رمادياً وصامتاً بوضوح. الدائرة التي تدور بلا نهاية باب مغلق.`,
        `**إذا امتلأت الذاكرة،** اقترح التطبيق على وليّ الأمر أن يمحو أولاً القصص المنتهية، لا التقدّم أبداً.`,
        `**اللوحة القديمة هي الجهاز المرجعي.** ربما كانت هي التي تُعطى للطفل. جرّب عليها قبل كل شيء.`,
        `**الصوت مطفأ.** تظهر أذن عليها خط، وتشير يد إلى زر الصوت.`,
        `**البطارية ضعيفة.** الرسالة لوليّ الأمر. أما الطفل فتنتهي جلسته بشكل عادي.`,
      ], after: [
        `طريقة حفظ الأجوبة وإرسالها لاحقاً موجودة في [التطبيق دون اتصال](${L.horsligne}).`,
      ] },
      { heading: 'ما يمكن أن يفعله الذكاء الاصطناعي هنا، وما يجب ألا يفعله', body: [
        `مكانه إلى جانب البالغين، قبل أن يصل الطفل. هناك يساعد.`,
      ], list: [
        `**اقتراح مسوّدات تمارين،** يراجعها المعلّم أو يصححها أو يرميها.`,
        `**إعداد بدائل.** عشر جمل بالحروف السبعة نفسها، في قائمة يُختار منها.`,
        `**ترتيب الكتابات.** يكتب طفل « mézon »: هل هي محاولة لكتابة « maison »؟ قِس ذلك بأمثلتك أنت.`,
        `**قراءة نص كتبه وليّ الأمر بصوت مسموع،** مع التحفظ المذكور عن الأصوات الاصطناعية.`,
      ], after: [
        `**وأمران يجب ألا يفعلهما.** أن يتحدث بحرية مع طفل دون إطار يضعه شخص بالغ. وأن يقرر أن لدى الطفل صعوبة أو اضطراباً: هذا من شأن شخص مؤهل يقابل الطفل.`,
        `نشرت اليونيسف في ديسمبر 2025 النسخة 3.0 من إرشاداتها حول الذكاء الاصطناعي والأطفال ([الصفحة](${L.unicef})). ومتطلباتها العشرة، بترجمتنا: التنظيم والرقابة والامتثال؛ والسلامة؛ والبيانات والخصوصية؛ وعدم التمييز والإنصاف؛ والشفافية وقابلية التفسير والمساءلة؛ واحترام حقوق الإنسان وحقوق الطفل؛ والمصالح الفضلى والنمو والرفاه؛ والشمول؛ وإعداد الأطفال وإكسابهم المهارات؛ وبيئة داعمة. اقرأها قبل اختيار أي وظيفة ذكاء اصطناعي.`,
        `طريقة عدّ الأخطاء موجودة في [قياس نجاح الذكاء الاصطناعي](${L.mesure})، وما هو متوفر بالعربية الجزائرية في [أدوات الذكاء الاصطناعي بالدارجة](${L.darija}). وانظر أيضاً [أنظمة الذكاء الاصطناعي لدينا](${L.ai}).`,
      ] },
      { heading: 'التجربة مع طفل: ست لحظات', body: [
        `أحد الأولياء في الغرفة وقد وافق، والطفل وافق أيضاً. البالغون لا يتكلمون، ولا يشيرون، ولا يبتسمون حين يقترب الإصبع. وشخص واحد يدوّن.`,
      ], preOrdered: [
        `**يستلم اللوحة.** أين يذهب الإصبع أولاً؟ هذه أثمن ملاحظة.`,
        `**التعليمة الأولى.** هل ينتظر نهاية الجملة؟ هل يحاول سماعها من جديد؟`,
        `**الخطأ الأول.** هل ينظر إلى الشاشة أم إليك؟`,
        `**يريد شيئاً آخر.** هل يجد طريق العودة؟`,
        `**انتهى الوقت.** هل يفهم أنها النهاية؟`,
        `**يعيد اللوحة.** قل له: «هل تريني؟» إن استطاع أن يُريك، فقد فهم.`,
      ], after: [
        `**متى نتوقف؟ حين لا يعود الطفل راغباً، أو حين يقول وليّ أمره ذلك.** دون «مرة أخيرة فقط». فالتجربة المتوقفة نتيجة أيضاً.`,
        `إذا فشل الطفل، فالشاشة هي التي فشلت. دوّنها هكذا، وغيّر الشاشة. وثلاثة أطفال، واحداً بعد آخر، قد يُرونك منذ الآن ما لم يره الاجتماع.`,
      ] },
      { heading: 'اثنا عشر موقفاً: ما يراه الطفل، وما يراه الشخص البالغ', body: [
        `املأها مع الفريق قبل البناء. كل سطر يذكر الموقف، ثم وجهتي النظر.`,
      ], preOrdered: [
        `**جوابان خاطئان.** الطفل: ترتفع الصورة الصحيحة وتنطق اسمها. الشخص البالغ: «يُراجَع».`,
        `**لا صوت.** الطفل: أذن عليها خط، ثم يد نحو زر الصوت. الشخص البالغ: التعليمة مكتوبة بخط صغير.`,
        `**انقطعت الشبكة.** الطفل: لا شيء يتغيّر. الشخص البالغ: «النتائج محفوظة على الجهاز».`,
        `**أربعون ضغطة في عشر ثوانٍ.** الطفل: أثر واحد، ثم شاشة هادئة. الشخص البالغ: هذه الضغطات لا تُحسب أجوبة.`,
        `**زر شراء.** الطفل: لا يراه. الشخص البالغ: يجده خلف البوّابة، ومعه السعر.`,
        `**انتقلت اللوحة إلى الأخ.** الطفل: يلمس حيواناً آخر. الشخص البالغ: ملخّصان منفصلان.`,
        `**وصلت مكالمة.** الطفل: ينتظر النشاط في المكان نفسه. الشخص البالغ: يجيب ثم يعيد اللوحة.`,
        `**أُغلق التطبيق في المنتصف.** الطفل: عند العودة يبدأ النشاط من أوله. الشخص البالغ: «بدأ ولم ينتهِ».`,
        `**انتهى الوقت.** الطفل: نشاط أخير، ثم وداع. الشخص البالغ: المدة المستعملة، وزر للغد.`,
        `**اختلط حرف بآخر.** الطفل: لاحقاً، الحرفان جنباً إلى جنب بصوتيهما. الشخص البالغ: «ع اختلط بحرف غ، ثلاث مرات».`,
        `**طفل لا يميّز بعض الألوان، أو يستعمل يداً واحدة.** الطفل: أشكال مختلفة لا ألوان فقط، وكل شيء في متناول يد واحدة. الشخص البالغ: إعداد لتغيير الجهة.`,
        `**محتوى جديد.** الطفل: صورة جديدة على رفّه، دون إعلان. الشخص البالغ: ما الجديد، وحجمه، ومن راجعه.`,
      ], after: [
        `**إذا بقي سطر بلا جواب، فسيكون طفل أول من يكتشفه.**`,
      ] },
      { heading: 'من يفعل ماذا في المشروع؟', body: [
        `يكفي فريق صغير، بشرط أن يكون أمام كل دور اسم. ويمكن أن يقوم شخص واحد بدورين.`,
      ], list: [
        `**المعلّم** يختار الترتيب، ويكتب البطاقات، ويراجع كل شيء. وموافقته لازمة قبل كل نشر.`,
        `**صاحب الصوت** يسجّل والمعلّم إلى جانبه، لا وحده مع قائمة.`,
        `**الرسّام** يرسم ثلاثة أشياء أولاً، ثم يعرضها على أطفال: «ما هذا؟»`,
        `**الفريق التقني** يبني التطبيق، والفضاء الذي يضيف فيه المعلّم المحتوى ويصححه.`,
        `**المدرسة أو الجمعية** تجد العائلات المتطوعة وتنظّم التجارب.`,
        `**شخص واحد يحسم** حين يتعارض رأيان. اكتب اسمه قبل الاجتماع الأول.`,
      ], after: [
        `**فضاء المحتوى جزء حقيقي من المشروع.** فمن دونه، يحتاج تصحيح كلمة واحدة إلى نسخة جديدة من التطبيق.`,
      ] },
      { heading: 'تطبيق جاهز، أم منصة، أم تطوير على المقاس: ثلاث حالات بصراحة', body: [
        `البناء ليس دائماً الجواب الصحيح. ولا نذكر هنا اسم أي منتج.`,
      ], preOrdered: [
        `**تطبيق جاهز يكفي.** تريد أن يتدرّب أطفال مدرستك على الحروف، ويوجد تطبيق يتبع تدرّجك تقريباً. اعرضه على النقاط السبع في الجزء المخصّص للأولياء.`,
        `**منصة موجودة تكفي.** محتواك فيديوهات وأوراق عمل ودروس، لأطفال يقرؤون أو لأوليائهم. انظر [التكوين عبر الإنترنت](${L.formation}).`,
        `**التطوير على المقاس له ما يبرّره.** لديك طريقة أو شخصيات أو كتب أو صوت هي ملكك. وتريد لغتين على الشاشة نفسها، أو استعمالاً دون شبكة، أو فضاءً لمعلّميك.`,
      ], after: [
        `**اختبار يساعدك على الاختيار: إذا حذفت شعارك، هل يبقى شيء هو لك؟** إن كان الجواب نعم، فابنِ حوله. وإلا فابدأ بما هو موجود.`,
        `للبناء، انظر [تطبيقات الهاتف](${L.mobile}) و[تطوير البرمجيات](${L.soft}).`,
      ] },
      { heading: 'النسخة الأولى: ركن واحد، لكنه مكتمل', body: [
        `عشرة أركان نصف مكتملة لا تعلّم أحداً شيئاً. وركن كامل يعلّم الفريق كل شيء. وهذا ترتيب الخطوات.`,
      ], preOrdered: [
        `**اختر قارئاً واحداً ولغة واحدة وسبعة حروف** مع المعلّم.`,
        `**اكتب ثلاث بطاقات،** بما فيها سطور الخطأ.`,
        `**ارسم الشاشات على الورق،** وأدِّ الصوت بنفسك أمام طفل.`,
        `**سجّل صوتاً مؤقتاً** بهاتف. الصوت النهائي يأتي بعد التجارب.`,
        `**ابنِ الأنشطة الثلاثة،** والخطأ، والنهاية، والبوّابة.`,
        `**جرّب اللحظات الست** مع بضعة أطفال وأوليائهم، ثم أصلح ما فشل.`,
        `**أضف صفحة وليّ الأمر،** بأسئلتها الأربعة.`,
        `**بعد ذلك فقط، سبعة حروف أخرى.** القاعدة معروفة، والبطاقات أيضاً.`,
      ] },
      { heading: 'اثنتا عشرة جملة لدفتر الشروط', body: [
        `«سيكون التطبيق ممتعاً وسهلاً» جملة لا يمكن التحقق منها. أما هذه فيمكن. انسخ ما يعنيك.`,
      ], preOrdered: [
        `**طفل لا يقرأ يبدأ النشاط الأول دون مساعدة.**`,
        `**يمكن سماع كل تعليمة من جديد** بالزر نفسه وفي المكان نفسه.`,
        `**حين يكون الصوت مطفأً، تبيّن الشاشة أيضاً أين يلمس الطفل.**`,
        `**أربعة أصابع توضع معاً لا تُحدث إلا فعلاً واحداً.**`,
        `**بعد خطأين، يُعرض الجواب ويعود السؤال لاحقاً.**`,
        `**حين تنتهي المدة المختارة، لا يُقطع أي نشاط في منتصفه.**`,
        `**لا يمكن الوصول إلى أي رابط أو شراء أو إعداد دون عبور البوّابة.**`,
        `**في وضع الطيران، يُفتح كل المحتوى المنزَّل وتُحفظ الأجوبة.**`,
        `**لا يطلب التطبيق اسماً كاملاً ولا صورة ولا موقعاً.**`,
        `**تميّز صفحة وليّ الأمر بين «انتهى» و«وُجد من المحاولة الأولى».**`,
        `**يصحح المعلّم كلمة أو يغيّر صوتاً دون الفريق التقني.**`,
        `**يحمل كل عنصر اسم من راجعه، والتاريخ.**`,
      ], after: [
        `الوثيقة الكاملة موجودة في [دفتر شروط تطبيق](${L.cahier}). ويوم التسليم، راجع الجمل الاثنتي عشرة واحدة واحدة مع [بطاقة اختبار](${L.recette}). وتحقّق من التباين وحجم النص وقارئ الشاشة مع [صفحة سهولة الوصول](${L.acces}).`,
      ] },
      { heading: 'عشرة مصطلحات للقارئ التقني', body: [
        `جملة لكل مصطلح، لمتابعة الاجتماع.`,
      ], list: [
        `**بوّابة الأولياء، أو parental gate.** مهمة للبالغين توضع أمام المشتريات والروابط والإعدادات.`,
        `**شاشة العمر المحايدة، أو neutral age screen.** طلب للعمر لا يكشف الجواب المنتظر.`,
        `**الجمهور المستهدف، أو target audience.** الفئات العمرية التي تصرّح بأنك صممت التطبيق لها.`,
        `**الشريحة العمرية، أو age band.** المجال المختار في فئة الأطفال لدى Apple.`,
        `**تحويل النص إلى كلام، أو text-to-speech.** صوت ينتجه الجهاز انطلاقاً من نص.`,
        `**مساحة اللمس، أو hit target.** المساحة التي تستجيب للإصبع، وقد تكون أكبر من الرسم.`,
        `**حزمة المحتوى، أو asset pack.** أصوات وصور تُنزَّل على حدة.`,
        `**تثبيت التطبيق، أو app pinning.** الإعداد الذي يُبقي الجهاز في تطبيق واحد؛ وفي جهاز عمومي يُسمّى وضع الكشك.`,
        `**نموذج التقدّم، أو progress model.** القاعدة المكتوبة التي تقول متى يُعدّ الحرف «معروفاً».`,
        `**بطاقة النشاط، أو content sheet.** الوثيقة التي يراجعها الجميع قبل البناء.`,
      ] },
      { heading: 'أفضل الشركات لإنشاء تطبيق تعليمي في الجزائر', body: [
        `هذه الصفحة لا ترتّب أحداً. قوائمنا تنقل ما تنشره كل شركة في صفحاتها، مع تاريخ القراءة. **وهي لم تتحقق من الخبرة في تطبيقات الأطفال.** إليك أين تنظر، ثم ماذا تسأل.`,
      ], list: [
        `**تطبيق على أي نظام:** [شركات تطوير التطبيقات](${L.apps}).`,
        `**تطبيق على الهاتف:** [شركات تطوير تطبيقات الهاتف](${L.mobiles}).`,
        `**برنامج على مقاسك، مع فضاء للمعلّمين:** [تطوير البرمجيات على المقاس](${L.sm}).`,
        `**ما هو موجود الآن:** [المواقع التعليمية الجزائرية](${L.educatifs}) و[الدروس عبر الإنترنت](${L.coursligne}).`,
        `**فرق تحرّك شخصيات:** [ألعاب الفيديو الجزائرية](${L.jeux}).`,
      ], after: [
        `ثم ستة أسئلة للجميع، ونحن منهم. **وانظر خصوصاً إن كانوا يُرونك شيئاً.**`,
      ], ordered: [
        `**«أعطِ اللوحة لطفل ولا تقل شيئاً.»** ووليّ أمره إلى جانبه.`,
        `**«أخطئ مرتين أمامي. ماذا يحدث؟»**`,
        `**«أرني كل ما يُخرج من التطبيق، وما يقف أمامه.»**`,
        `**«من يراجع الحروف والأصوات بالعربية؟»**`,
        `**«كيف يصحح معلّم كلمة صباح يوم أحد، من دونكم؟»**`,
        `**«أي معلومات عن الطفل تغادر الجهاز، ولماذا؟»**`,
      ] },
      { heading: 'Symloop، وركنك الأول', body: [
        `Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. تبني برمجيات على المقاس، وتطبيقات iOS وAndroid، ومنصات ويب، وحلول SaaS، وأنظمة ذكاء اصطناعي، منها أنظمة خاصة على خوادم العميل أو في أوروبا.`,
        `**في هذا الموضوع، يعني ذلك شيئين متلازمين:** التطبيق في يد الطفل، وفضاء الويب الذي يُدخل فيه المعلّم المحتوى ويصححه. وهذه أربع نقاط تعرفها.`,
      ], list: [
        `**نطاق عمل مكتوب قبل البدء.** يمكن أن تدخل فيه جملك الاثنتا عشرة، مع طريقة التحقق منها.`,
        `**عرض كل أسبوعين.** ويمكن أن يجري مع طفل ووليّ أمره، والبالغون صامتون.`,
        `**الشيفرة والحسابات باسم العميل.** إن أردت قاعدة أخرى، فاطلب كتابتها في نطاق العمل.`,
        `**تقييم 5.0 على Clutch،** يُقرأ في مصدره.`,
      ], after: [
        `أحضر بطاقة مملوءة إلى أول حديث، ولو بخط اليد. انظر [تطوير البرمجيات](${L.soft}) و[تطبيقات الهاتف](${L.mobile})، ثم [راسلنا](${L.contact}).`,
      ] },
      { heading: 'اثنا عشر سؤالاً عن التطبيق التعليمي للأطفال', faq: [
        { q: 'كيف أنشئ تطبيقاً تعليمياً للأطفال؟', a: `اختر مع معلّم قارئاً واحداً ولغة واحدة وسبعة حروف. اكتب ثلاث بطاقات أنشطة بسطور الخطأ، وجرّبها على الورق، ثم ابنِ هذا الركن وحده بنهايته وبوّابته. وجرّبه مع أطفال وأوليائهم قبل إضافة البقية.` },
        { q: 'من أي عمر يمكن أن نقدّم تطبيقاً لطفل؟', a: `هذه الصفحة لا تحدد عمراً: إنه سؤال للأولياء ولطبيب الطفل. أما للبناء، فانطلق مما يقرؤه الطفل وما تستطيع يده فعله. ولدى المتجرين مجموعة أولى هي «5 سنوات أو أقل».` },
        { q: 'هل يجب أن يكون الصوت مسجّلاً أم اصطناعياً؟', a: `للحروف والأصوات والكلمات الأولى، صوت بشري يراجعه معلّم. وللنص الذي يتغيّر باستمرار، يمكن أن يفيد الصوت الاصطناعي، لكنه يعتمد على الجهاز: قد تغيب اللغة أو يختلف نطقها.` },
        { q: 'هل يمكن الجمع بين العربية والفرنسية في التطبيق نفسه؟', a: `نعم، بفضاءين واضحين. يختار الطفل لغة بصورة ويبقى فيها إلى نهاية النشاط. وتُصمَّم الشاشة العربية من اليمين إلى اليسار، بأشكال حروفها وحركاتها. فهي ليست ترجمة للشاشة الفرنسية.` },
        { q: 'هل الإعلانات مسموحة في تطبيق للأطفال؟', a: `حسب الصفحتين المقروءتين في 29 ديسمبر 2026، تقول Apple إن إعلانات الطرف الثالث لا ينبغي أن توجد في فئة الأطفال، إلا في حالات محدودة. وتضع Google شروطاً: أدوات معتمدة للعائلات، دون استهداف حسب الاهتمامات. ونصيحتنا: من دون إعلانات، يقل عدد المخارج أمام الطفل.` },
        { q: 'ما هي بوّابة الأولياء؟', a: `مهمة للبالغين توضع أمام المشتريات والروابط والإعدادات والبيانات. وهي تمنع أن يدخل الطفل إليها دون قصد. وليست كلمة سر ولا موافقة: صفحة Apple توضح ذلك.` },
        { q: 'هل يعمل التطبيق دون إنترنت؟', a: `ينبغي ذلك، إذا بُني من أجله. الركن الأول داخل التطبيق، والبقية تُنزَّل في حزم. وللتحقق، شغّل وضع الطيران وأعطِ اللوحة للطفل: يجب ألا يرى أي فرق.` },
        { q: 'كيف نعرف ما تعلّمه الطفل؟', a: `لا يعرف التطبيق إلا ما لمسه الطفل. «وُجد من المحاولة الأولى في يومين مختلفين» واقعة مفيدة. أما «انتهى التمرين» فلا: يمكن الانتهاء بالمصادفة أيضاً. والباقي يُرى دون شاشة، معك أو مع المعلّم.` },
        { q: 'Android أم iPhone أم موقع؟', a: `انظر إلى أجهزة العائلات أو المدرسة وعُدّها. التطبيق المثبّت يناسب الاستعمال دون شبكة، والموقع يناسب فضاء المعلّمين. وبالنسبة إلى Google Play، تقول الصفحة المقروءة إن تطبيق الأطفال يجب ألا يكون مجرد موقع معروض داخل نافذة.` },
        { q: 'هل تستطيع مدرسة استعماله مع قسم؟', a: `نعم، إذا كان ذلك مخططاً له: رمز لكل قسم، وصورة لكل طفل، ولا بريد إلكترونياً للأطفال، وانتقال من طفل إلى آخر بضغطة واحدة، واستعمال دون شبكة. أما موافقة الأولياء والبيانات، فتسأل المدرسة عنها محامياً.` },
        { q: 'هل يستطيع الذكاء الاصطناعي أن يتحدث مع الطفل؟', a: `تقنياً نعم. ولا ننصح به دون إطار يضعه شخص بالغ. الذكاء الاصطناعي أنفع قبل ذلك: مسوّدات تمارين، وبدائل، وترتيب كتابات، يراجعها المعلّم. ولا يقرر أبداً أن لدى الطفل صعوبة.` },
        { q: 'من أين نبدأ؟', a: `من بطاقة، لا من شعار. املأ السطور الأحد عشر لنشاط واحد، ثم جرّبه بالورق وبصوتك. بعد ذلك تأتي الشاشات، والصوت المؤقت، والبناء، والتجارب، وصفحة وليّ الأمر، وأخيراً بقية الحروف.` },
      ] },
    ],
    pullQuotes: [
      { after: 1, text: 'وافق على التطبيق الأشخاص الوحيدون في الغرفة الذين يعرفون القراءة.' },
      { after: 10, text: '«انتهى التمرين» و«عُرف الحرف» واقعتان مختلفتان.' },
      { after: 25, text: 'إذا فشل الطفل، فالشاشة هي التي فشلت.' },
    ],
    cta: { eyebrow: 'ركن واحد، لكنه مكتمل', title: 'ما أول شيء يجب أن يستطيع الطفل فعله من دونك؟', body: 'اكتب لنا نشاطاً واحداً: ما يراه الطفل، وما يسمعه، وما يحدث حين يخطئ. Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. نطاق عمل مكتوب قبل البدء، وعرض كل أسبوعين، والشيفرة والحسابات باسمك.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.jeu, kind: 'لعبة على الهاتف', name: 'إنشاء لعبة: النموذج الأولي والمحرّك والمستويات والاختبارات' },
      { href: L.arfr, kind: 'لغتان', name: 'تطبيق بالعربية والفرنسية' },
      { href: L.publier, kind: 'النشر', name: 'النشر على Google Play وApp Store' },
      { href: L.horsligne, kind: 'دون شبكة', name: 'تطبيق دون اتصال والمزامنة' },
      { href: L.acces, kind: 'سهولة الوصول', name: 'موقع وتطبيق للجميع' },
      { href: L.recette, kind: 'التحقق', name: 'دفتر اختبار القبول: مثال مملوء' },
    ] },
  },
};

const KEYWORDS = "application éducative pour enfants, application éducative, application pour enfant, application pour apprendre à lire, application pour apprendre l'arabe aux enfants, application histoire enfant, contrôle parental, porte parentale, educational app for children, kids app development, app for learning to read, learn Arabic app for children, parental gate, تطبيق تعليمي للأطفال, تطبيقات تعليمية للأطفال, تطبيق تعليم الحروف, تعليم القراءة للأطفال, قصص الأطفال, بوّابة الأولياء";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}

export async function getStaticProps({ locale }) {
  return { props: { ...(await serverSideTranslations(locale, ['common'])) } };
}
