import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/application-pour-apprendre-l-anglais-algerie-2027-parler-au-telephone-ecole-de-langues-ia.mjs';

const SLUG = 'application-pour-apprendre-l-anglais-algerie-2027-parler-au-telephone-ecole-de-langues-ia';
const FIGURES = ['hasard', 'pile', 'appels', 'placement', 'lundi'];
const DATE = '2027-01-01';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  topapp: '/top-entreprises-developpement-application-algerie/',
  entapp: '/entreprises-developpement-application-mobile-algerie/',
  surmesure: '/developpement-logiciel-sur-mesure-algerie/',
  elearn: '/blog/comment-creer-une-plateforme-de-formation-en-ligne-algerie-2027-e-learning-paiement-acces-videos-protegees-quiz-certificat-suivi-des-eleves/',
  centre: '/blog/logiciel-centre-de-formation-algerie-2027-inscriptions-sessions-presences-paiements-attestations/',
  soutien: '/blog/creer-plateforme-cours-soutien-scolaire-algerie-2027-bac-cours-arabe-diaspora/',
  educ: '/blog/application-educative-pour-enfants-algerie-2027-apprendre-a-lire-voix-arabe-francais-parents/',
  quiz: '/blog/creer-un-quiz-en-ligne-algerie-2027-application-quiz-entreprise-salle-en-direct-jeu-concours/',
  examen: '/blog/plateforme-d-examen-en-ligne-algerie-2027-creer-un-examen-en-ligne-banque-de-questions-correction/',
  traduc: '/blog/application-de-traduction-algerie-2027-traduction-vocale-arabe-francais-kabyle-darija-documents-ia/',
  ortho: '/blog/application-orthophonie-algerie-2027-exercices-maison-enregistrement-logiciel-orthophoniste/',
  langues: '/blog/application-en-arabe-et-en-francais-algerie-2027-droite-a-gauche-chiffres-dates-polices-traductions-darija-ce-qu-on-construit/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  secu: '/blog/comment-securiser-une-application-mobile-ou-web-en-algerie-2027-donnees-clients-acces-verifies-sur-le-serveur-mots-de-passe-haches-mises-a-jour/',
  notif: '/blog/notifications-application-algerie-2027-push-sms-whatsapp-boite-in-app-quel-canal-pour-quel-message-pourquoi-elles-n-arrivent-pas-cout-par-envoi/',
  deploy: '/blog/deployer-un-modele-ia-sur-ses-serveurs-algerie-2027-llm-prive-quel-modele-quelle-machine-cout-par-requete-quand-rester-sur-une-api/',
  cahier: '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/',
  recette: '/blog/cahier-de-recette-informatique-algerie-2027-exemple-rempli-tester-une-application-avant-de-signer/',
  karp: 'https://pubmed.ncbi.nlm.nih.gov/18276894/',
  roed: 'https://pubmed.ncbi.nlm.nih.gov/16507066/',
  cep6: 'https://pubmed.ncbi.nlm.nih.gov/16719566/',
  cep8: 'https://pubmed.ncbi.nlm.nih.gov/19076480/',
  fsrs: 'https://github.com/open-spaced-repetition/free-spaced-repetition-scheduler',
  ngsl: 'https://www.newgeneralservicelist.com/new-general-service-list',
  bsl: 'https://www.newgeneralservicelist.com/business-service-list',
  tatoeba: 'https://tatoeba.org/en/terms_of_use',
  europass: 'https://europass.europa.eu/en/common-european-framework-reference-language-skills',
  mspron: 'https://learn.microsoft.com/en-us/azure/ai-services/speech-service/how-to-pronunciation-assessment',
  msloc: 'https://learn.microsoft.com/en-us/azure/ai-services/speech-service/language-support?tabs=pronunciation-assessment',
  micj: 'https://developer.apple.com/documentation/bundleresources/information-property-list/nsmicrophoneusagedescription',
};

const CONTENT = {
  fr: {
    kind: 'Écoles de langues, entreprises, centres de formation, porteurs de projet · Algérie · 2027',
    title: 'Application pour apprendre l’anglais en Algérie (2027) : 90 soirs de suite, et aucune phrase au téléphone',
    dek: 'Montrer des mots et compter des jours est la partie rapide. Ce qui décide de la valeur de l’application, c’est si l’apprenant doit y dire la phrase dont il aura besoin, et si le professeur voit le lundi qui ne sait pas encore la dire.',
    publishedAt: 'Janvier 2027', readTime: '40 min de lecture', author: 'Symloop', about: ['Application pour apprendre l’anglais', 'Application d’apprentissage des langues', 'Application d’anglais professionnel', 'Application pour apprendre à parler anglais', 'Application d’une école de langues', 'Anglais au téléphone', 'Répétition espacée', 'Application mobile en Algérie'],
    intro: [
      `**Application pour apprendre l’anglais : celle qui montre des mots et compte des jours est vite construite ; ce qui décide de sa valeur, c’est si l’apprenant doit y produire la phrase dont il aura besoin.** L’autre moitié de la réponse est au bureau du professeur : voit-il, le lundi, qui ne sait pas encore la dire ?`,
      `Cette page s’adresse à la direction d’une école de langues, à une entreprise qui veut que son accueil ou son équipe export réponde en anglais, à un centre de formation, et au porteur de projet qui a une idée d’application. Aucune connaissance en programmation n’est nécessaire.`,
      `**Vous cherchez une application à installer ce soir ?** Il en existe déjà, et cette page n’en classe aucune. Elle explique comment en faire construire une, et ce qu’il faut y vérifier.`,
      `**Les exemples sont construits :** la personne de l’accueil, l’entreprise, les 90 soirs, les 600 mots, les intervalles, les secondes, les 8 appels, les 24 phrases, les 64 leçons et la classe de 24. Ils montrent un mécanisme et ne décrivent personne. Sont réels les faits tirés des pages citées, lues le 1er janvier 2027, et l’arithmétique : une chance sur deux, une chance sur quatre, et un reste que l’on coupe en deux. Ces pages peuvent changer.`,
    ],
    sections: [
      { heading: 'Quatre-vingt-dix soirs, puis un appel', body: [
        `La scène est construite pour l’exemple. La personne qui tient l’accueil d’une entreprise ouvre une application d’anglais chaque soir, pendant 10 minutes.`,
      ], preOrdered: [
        `**90 soirs, sans en manquer un.** Cela fait 15 heures.`,
        `**Chaque soir, 60 questions, et toujours le même geste :** un mot, quatre images, un doigt sur l’écran.`,
        `**Au bout des 90 soirs :** 5 400 réponses, 600 mots marqués « appris », 0 phrase dite à voix haute.`,
        `**Le 91e jour, le téléphone sonne :** « Good morning, could you put me through to shipping, please? » (Bonjour, pouvez-vous me passer l’expédition, s’il vous plaît ?)`,
        `**La personne connaît « morning » et connaît « shipping ».** Les deux mots sont dans les 600. Elle n’a aucune phrase. Elle tend le téléphone à un collègue.`,
      ], after: [
        `**Personne n’a manqué de sérieux, et rien n’était en panne.** L’application avait compté des soirs et des touches. Personne ne lui avait demandé une phrase.`,
        `Il s’agit de l’application construite de notre scène. Cette page ne dit pas qu’une application existante se comporte ainsi ; elle donne de quoi le vérifier.`,
      ] },
      { heading: 'La réponse courte, en neuf décisions', body: [
        `Chacune est expliquée plus bas.`,
      ], list: [
        `**Reconnaître un mot et produire une phrase sont deux exercices.** L’application doit demander le second.`,
        `**Une série de soirs mesure une présence,** pas de l’anglais.`,
        `**On part des appels que la personne reçoit vraiment,** pas d’une liste d’animaux.`,
        `**La phrase à apprendre tôt est celle qui fait répéter.** Dans notre exemple, six appels sur huit en ont besoin.`,
        `**Les mots de ce soir sont les révisions du mois prochain.** Leur pile doit tenir dans la soirée.`,
        `**Six bonnes questions suffisent pour proposer un point de départ ;** un professeur confirme.`,
        `**Le professeur lit le lundi, en quelques minutes,** qui ne sait pas encore tenir un appel.`,
        `**L’accent n’est pas une faute.** Le but est d’être compris.`,
        `**Une soirée de maladie ne fait rien perdre.**`,
      ], after: [
        `**Ce que cette page ne traite pas.** Vendre des cours et délivrer un certificat : [la plateforme de formation en ligne](${L.elearn}). Les inscriptions, les sessions et les paiements : [le logiciel de centre de formation](${L.centre}). Les cours du bac : [la plateforme de soutien scolaire](${L.soutien}). Le jeu de questions dans une salle : [le quiz en ligne](${L.quiz}). Les épreuves et les banques de questions : [la plateforme d’examen](${L.examen}). Traduire une conversation au lieu de l’apprendre : [l’application de traduction](${L.traduc}).`,
      ] },
      { heading: 'Faut-il la construire ? Trois cas honnêtes', body: [
        `Un seul des trois cas demande un développement.`,
      ], preOrdered: [
        `**Une personne qui veut apprendre.** Une application existante, un professeur, ou les deux. Il n’y a rien à construire.`,
        `**Une école dont la méthode est un livre.** Commencez par un dossier partagé de phrases enregistrées par vos professeurs, et un agenda par groupe. Cela suffit pour savoir si les apprenants s’en servent.`,
        `**Votre propre application.** Elle se justifie quand vous avez votre méthode, vos appels et vos métiers, plusieurs groupes, et que vous voulez voir qui sait dire quoi.`,
      ], after: [
        `Avant le troisième cas, vivez un mois avec le deuxième. Notez les phrases que les apprenants redemandent, celles qu’ils ne trouvent pas, et le temps que le professeur passe à écouter. Ces trois listes seront le début de votre cahier des charges.`,
      ] },
      { heading: 'Que demande vraiment l’exercice ?', body: [
        `C’est la question principale. Prenons une soirée de 60 questions, comme celle de la scène, et une personne qui ne sait **rien**. Elle répond au hasard. Combien de points l’application lui donne-t-elle en moyenne, et combien de réponses a-t-elle dites ? Choisissez l’exercice.`,
      ], visual: 'hasard', after: [
        `**Deux images, toucher la bonne :** une chance sur deux, donc 30 points sur 60. **Quatre images :** une chance sur quatre, donc **15 points sur 60 sans connaître un mot**. Aucune réponse n’est dite.`,
        `**Écrire le mot :** 0 point. On ne tombe pas sur un mot par hasard, et l’application sait déjà mieux ce qui est su. Mais la voix n’a toujours pas servi.`,
        `**Dire la phrase, enregistrée :** 0 point, car l’application n’en donne pas, et 60 réponses dites. À 5 secondes chacune, il y a 5 minutes à écouter pour une seule personne et une seule soirée. Voilà le vrai coût de cet exercice, et la raison de choisir ce que le professeur écoute.`,
        `**Une bonne soirée mélange les gestes.** Toucher une image pour découvrir un mot, l’écrire pour le retrouver, puis le dire dans une phrase. Ce qui compte est le dernier geste : si l’exercice s’arrête au premier, la personne de l’accueil aura encore 600 mots et aucune phrase.`,
      ] },
      { heading: 'Ce que la recherche dit de « je le sais »', body: [
        `Deux études, lues sur leur page le 1er janvier 2027. Elles ont été menées avec des étudiants, en laboratoire, et non avec vos apprenants.`,
      ], list: [
        `**Karpicke et Roediger, Science, 2008,** sur [l’apprentissage de vocabulaire en langue étrangère](${L.karp}) : une fois les mots appris, continuer à les étudier n’a eu aucun effet sur le rappel différé, alors que continuer à se tester a eu un effet positif important. Les prévisions des étudiants n’avaient pas de corrélation avec leur résultat.`,
        `**Roediger et Karpicke, 2006,** sur [des textes à retenir](${L.roed}) : cinq minutes après, relire donnait un meilleur résultat ; deux jours et une semaine après, ceux qui s’étaient testés avaient nettement mieux retenu.`,
      ], after: [
        `**Ce que nous en tirons pour l’écran :** un bouton « Je le sais » n’est pas une mesure. L’application cache la réponse, demande de la produire, puis la montre. L’ordre compte : chercher d’abord, voir ensuite.`,
      ] },
      { heading: 'Les mots de ce soir sont la pile du mois prochain', body: [
        `Un mot appris revient. Dans notre exemple, il revient après 1, 3, 7, 14 et 30 jours. Chaque révision prend 8 secondes, chaque mot nouveau 20 secondes, et la soirée dure 10 minutes. À partir du 31e soir, chaque mot nouveau ajouté par soir coûte donc cinq révisions par soir. Changez le nombre de mots.`,
      ], visual: 'pile', after: [
        `**Avec 8 mots nouveaux,** le soir 1 dure 2 min 40 s et le soir 40 demande 40 révisions, soit 8 minutes : cela tient. **Avec 12 mots,** le soir 1 dure 4 minutes et le soir 40 en demande 12 : cela déborde de 2 minutes. **Avec 20 mots,** le soir 40 compte 100 révisions et dure 20 minutes.`,
        `**Le premier soir est trompeur.** À 20 mots, il ne dure que 6 min 40 s. L’écran de réglage doit donc montrer deux durées côte à côte : ce soir, et dans 30 jours.`,
        `**Ces intervalles sont un exemple.** Un planificateur réel les adapte à chaque personne. Et une soirée manquée s’ajoute à la pile : l’application répartit les révisions sur les soirs suivants, sans jamais afficher « 180 en retard ».`,
      ] },
      { heading: 'L’intervalle parfait n’existe pas', body: [
        `Revoir plus tard plutôt que tout de suite : deux travaux de synthèse et de mesure en parlent, lus le 1er janvier 2027.`,
      ], list: [
        `**Cepeda et ses collègues, 2006 :** [une synthèse de 839 évaluations, issues de 317 expériences](${L.cep6}). L’écart entre deux séances qui donne la meilleure mémoire augmente quand on veut retenir plus longtemps.`,
        `**Cepeda et ses collègues, 2008 :** [plus de 1 350 personnes ont appris des faits](${L.cep8}), les ont revus après un écart allant jusqu’à 3,5 mois, et ont été testées jusqu’à un an plus tard. Le meilleur écart augmentait avec le délai du test.`,
      ], after: [
        `**Conséquence pour votre projet :** n’inventez pas de formule. Il existe des planificateurs ouverts. [FSRS](${L.fsrs}), par exemple, est publié sous licence MIT, s’adapte à la mémoire de chaque utilisateur et accepte une révision en avance ou en retard. Votre équipe technique peut partir de là, et garder son temps pour les appels et les phrases.`,
      ] },
      { heading: 'Partir des appels, pas d’une liste d’animaux', body: [
        `L’accueil de l’exemple reçoit huit sortes d’appels en anglais. Chacun demande au moins deux familles de phrases. Il y a six familles, de quatre phrases chacune. « The export manager » est le responsable export.`,
      ], list: [
        `**Appel 1, joindre l’expédition.** « Good morning, could you put me through to shipping, please? » (Bonjour, pouvez-vous me passer l’expédition, s’il vous plaît ?) Familles : saluer, transférer.`,
        `**Appel 2, le jour d’une visite.** « Hello, our visit is on Thursday at nine. » (Bonjour, notre visite est jeudi à neuf heures.) Familles : saluer, faire répéter.`,
        `**Appel 3, une personne absente.** « Is the export manager there, please? » (Le responsable export est-il là, s’il vous plaît ?) Familles : saluer, annoncer une absence.`,
        `**Appel 4, une mauvaise ligne.** « Shipping, please, I am calling from the road. » (L’expédition, s’il vous plaît, j’appelle de la route.) Familles : saluer, faire répéter, transférer.`,
        `**Appel 5, un nouveau client.** « I am a new customer, could you send me your catalogue? » (Je suis un nouveau client, pouvez-vous m’envoyer votre catalogue ?) Familles : saluer, faire répéter, épeler.`,
        `**Appel 6, une absence et un message.** « Could you tell the export manager that I called? » (Pouvez-vous dire au responsable export que j’ai appelé ?) Familles : saluer, faire répéter, annoncer une absence, prendre un message.`,
        `**Appel 7, un numéro de commande.** « I have a message about order four one seven. » (J’ai un message au sujet de la commande 417.) Familles : saluer, faire répéter, épeler, prendre un message.`,
        `**Appel 8, un camion attend.** « The export manager was going to call me, and my truck is waiting. » (Le responsable export devait m’appeler, et mon camion attend.) Les six familles.`,
      ], visual: 'appels', after: [
        `**Saluer seul :** 4 phrases, et 0 appel tenu jusqu’au bout. **Avec « faire répéter » :** 8 phrases, 1 appel. **Avec « transférer » en plus :** 12 phrases, 3 appels, dont celui de la scène. **Les six familles :** 24 phrases, et les 8 appels.`,
        `**24 phrases contre 600 mots.** Les mots de la scène n’étaient pas inutiles ; il leur manquait une phrase où entrer.`,
        `**Retirez « faire répéter » quand les six sont cochées :** il reste 2 appels sur 8. Saluer sert à tous les appels, mais c’est « faire répéter » qui rattrape ce qu’on n’a pas compris. Cette phrase-là ne demande pas d’avoir compris.`,
      ] },
      { heading: 'Les 24 phrases de l’exemple', body: [
        `Elles sont écrites en anglais britannique. « Example Tiles » est un nom inventé : mettez le vôtre. Un professeur les adaptera à votre métier.`,
      ], list: [
        `**Saluer.** « Good morning, Example Tiles, how can I help you? » Bonjour, Example Tiles, comment puis-je vous aider ?`,
        `**Saluer.** « You are through to the front desk. » Vous êtes en ligne avec l’accueil.`,
        `**Saluer.** « Who is calling, please? » Qui est à l’appareil, s’il vous plaît ?`,
        `**Saluer.** « May I ask what it is about? » Puis-je vous demander à quel sujet ?`,
        `**Faire répéter.** « Sorry, could you say that again, please? » Pardon, pouvez-vous répéter, s’il vous plaît ?`,
        `**Faire répéter.** « Could you speak more slowly, please? » Pouvez-vous parler plus lentement, s’il vous plaît ?`,
        `**Faire répéter.** « Did you say Tuesday or Thursday? » Avez-vous dit mardi ou jeudi ?`,
        `**Faire répéter.** « One moment, I am writing it down. » Un instant, je le note.`,
        `**Épeler.** « Could you spell your name, please? » Pouvez-vous épeler votre nom, s’il vous plaît ?`,
        `**Épeler.** « Is that B for Bravo or P for Papa? » C’est B comme Bravo ou P comme Papa ?`,
        `**Épeler.** « What number can we call you back on? » À quel numéro pouvons-nous vous rappeler ?`,
        `**Épeler.** « Let me read the number back to you. » Je vous relis le numéro.`,
        `**Annoncer une absence.** « I am afraid the export manager is out today. » Malheureusement, le responsable export est absent aujourd’hui.`,
        `**Annoncer une absence.** « The export manager is in a meeting until eleven. » Le responsable export est en réunion jusqu’à onze heures.`,
        `**Annoncer une absence.** « The export manager will be back on Monday. » Le responsable export sera de retour lundi.`,
        `**Annoncer une absence.** « Would you like to call back later? » Voulez-vous rappeler plus tard ?`,
        `**Prendre un message.** « Can I take a message? » Puis-je prendre un message ?`,
        `**Prendre un message.** « Who is the message for? » Pour qui est le message ?`,
        `**Prendre un message.** « I will pass on your message this morning. » Je transmettrai votre message ce matin.`,
        `**Prendre un message.** « Someone will call you back before noon. » Quelqu’un vous rappellera avant midi.`,
        `**Transférer.** « Could you hold the line, please? » Pouvez-vous rester en ligne, s’il vous plaît ?`,
        `**Transférer.** « I am putting you through to shipping. » Je vous passe l’expédition.`,
        `**Transférer.** « The line is busy, would you like to hold? » La ligne est occupée, voulez-vous patienter ?`,
        `**Transférer.** « Thank you for calling, goodbye. » Merci de votre appel, au revoir.`,
      ], after: [
        `**Une phrase contient des places vides.** « Shipping » devient « sales », « Monday » devient « Sunday ». L’exercice change le mot et garde la phrase : on voit alors si l’apprenant sait la phrase ou seulement le bruit qu’elle fait.`,
      ] },
      { heading: 'Recueillir vos propres appels', body: [
        `Vos huit appels ne sont pas les nôtres. Pour les trouver, il faut deux semaines et une feuille de papier à côté du téléphone.`,
      ], preOrdered: [
        `**Prévenez l’équipe,** et demandez son accord. On note des demandes, on ne surveille personne.`,
        `**À chaque appel en anglais, trois mots :** ce que la personne voulait, ce qui a bloqué, qui a pris le relais.`,
        `**Au bout de deux semaines, regroupez.** Gardez les huit demandes les plus fréquentes.`,
        `**Écrivez la première phrase de chaque appel** comme un client la dirait, avec un professeur.`,
        `**Écrivez la réponse que vous voulez entendre,** puis découpez-la en familles.`,
      ], after: [
        `**N’enregistrez pas la voix d’un client sans le lui avoir demandé.** Des notes suffisent pour ce travail. Ce sont vos professeurs qui joueront ensuite les voix.`,
      ] },
      { heading: 'Listes de mots et phrases toutes faites : ce que vous pouvez prendre', body: [
        `Des chercheurs et des bénévoles publient des listes ouvertes. Elles aident à choisir un ordre, sans remplacer vos appels. Pages lues le 1er janvier 2027.`,
      ], list: [
        `**La New General Service List** compte [2 809 mots](${L.ngsl}). Selon ses auteurs, ils couvrent en moyenne 92 % de la majorité des textes d’anglais général.`,
        `**La Business Service List** ajoute [1 700 mots](${L.bsl}). Avec la première, elle couvrirait jusqu’à 97 % de la majorité des textes d’affaires généraux, selon la même source.`,
        `**Leur licence** est Creative Commons Attribution - Partage dans les mêmes conditions 4.0. Avant de les mettre dans un produit, vérifiez deux points : comment citer les auteurs, et ce qui arrive à une liste que vous modifiez.`,
        `**Tatoeba** rassemble des phrases et leurs traductions. Ses phrases écrites sont par défaut sous [licence CC BY 2.0 FR, avec le nom de l’auteur à citer](${L.tatoeba}) ; les sons peuvent avoir d’autres licences.`,
        `**Ce que vos professeurs écrivent et enregistrent** ne dépend d’aucune de ces licences. Faites écrire dans leur accord ce que l’école peut en faire.`,
      ], after: [
        `Ceci n’est pas un avis juridique : faites lire la licence par une personne qualifiée avant la mise en vente.`,
        `**Couvrir un texte n’est pas répondre à un appel.** La personne de la scène connaissait les mots de la question. Un pourcentage de mots connus ne dit rien de la phrase qui doit sortir.`,
      ] },
      { heading: 'La fiche d’une phrase', body: [
        `Une leçon est un petit paquet de phrases, et chaque phrase a sa fiche. En voici une, remplie pour l’exemple.`,
      ], list: [
        `**Situation :** la ligne de l’expédition est occupée.`,
        `**Phrase :** « The line is busy, would you like to hold? »`,
        `**Famille :** transférer.`,
        `**Son lent et son normal :** deux enregistrements, faits par une personne.`,
        `**Voix :** le professeur du groupe du lundi, avec son accord écrit.`,
        `**Traduction en français :** La ligne est occupée, voulez-vous patienter ?`,
        `**Traduction en arabe :** écrite par une personne, pas par un outil seul.`,
        `**Piège pour qui parle français :** « busy » se dit « bizi », et non comme il s’écrit.`,
        `**Piège pour qui parle arabe :** « hold » veut dire ici « patienter » ; traduit mot à mot, il veut dire « tenir ».`,
        `**Autres réponses acceptées :** « The line is engaged, can you hold? »`,
        `**Date et statut :** 14 décembre 2026, approuvée.`,
      ], after: [
        `**Un brouillon n’arrive jamais sur le téléphone d’un apprenant.** L’approbation est un geste, avec un nom et une date.`,
        `Darija, arabe, français et kabyle : tous les apprenants n’ont pas les mêmes habitudes de langue. Les explications s’affichent dans la langue choisie par chacun, les phrases restent en anglais. Pour deux sens d’écriture sur un même écran, voyez [l’application en arabe et en français](${L.langues}).`,
      ] },
      { heading: 'Trois pièges à mettre dans les fiches', body: [
        `Trois exemples vérifiables dans un dictionnaire. Ils servent à prévenir, pas à faire rire.`,
      ], list: [
        `**« Actually » n’est pas « actuellement ».** « Actually » veut dire « en fait ». Pour « actuellement », on dit « currently ».`,
        `**« Library » n’est pas « librairie ».** Une « library » est une bibliothèque ; une librairie est un « bookshop ».`,
        `**« Parking » et « barking ».** L’arabe standard n’a pas de son [p] distinct du [b]. Or « barking » veut dire « en train d’aboyer ». L’exercice fait entendre les deux mots, puis les fait dire.`,
      ], after: [
        `**Une fiche explique le piège une fois, au bon moment.** Elle ne colle pas d’étiquette sur la personne. « Écoutez la différence » suffit.`,
      ] },
      { heading: 'Où commence cette personne ?', body: [
        `Un questionnaire d’entrée de soixante questions fatigue la personne avant la première leçon. Imaginons 64 leçons construites, rangées de la plus facile à la plus difficile. Une question placée au milieu coupe ce qui reste en deux. Ajoutez des questions.`,
      ], visual: 'placement', after: [
        `**Après une question, il reste 32 leçons.** Après deux, 16. Après trois, 8. Puis 4, 2 et 1. Six questions bien placées désignent une leçon parmi 64.`,
        `**Ce calcul est vrai si chaque réponse est fiable.** Une seule touche chanceuse envoie la personne dans la mauvaise moitié. Trois règles réduisent ce risque :`,
      ], ordered: [
        `**Les réponses sont écrites ou dites,** jamais touchées parmi des images.`,
        `**La réponse qui décide est demandée deux fois,** avec deux phrases différentes.`,
        `**Le professeur déplace l’apprenant en un geste,** et l’application n’y oppose rien.`,
      ] },
      { heading: 'Écrire « A2 » sur un écran', body: [
        `Le Cadre européen commun de référence décrit ce qu’une personne sait faire, du niveau A1 au niveau C2. Le site Europass publie [des grilles d’auto-évaluation](${L.europass}). Au niveau A2, pour prendre part à une conversation, la version anglaise dit entre autres : « I can handle very short social exchanges ».`,
      ], list: [
        `**Ce que l’application peut afficher :** « D’après vos réponses, A2. Auto-évaluation. »`,
        `**Ce que le professeur peut ajouter :** « Avis du professeur, 28 décembre 2026. »`,
        `**Ce qu’aucun des deux n’est :** un certificat. L’écran le dit, à côté du niveau.`,
      ], after: [
        `Dans une entreprise, « A2 » aide peu à organiser l’accueil. « Tient les appels 1, 2 et 4 sans aide » dit à qui confier le téléphone.`,
      ] },
      { heading: 'La leçon en quatre gestes', body: [
        `Dix minutes, sur un téléphone, après une journée de travail.`,
      ], preOrdered: [
        `**Écouter.** L’appelant parle. Le texte reste caché ; un bouton le montre si besoin.`,
        `**Répondre à voix haute,** avant de voir la bonne phrase.`,
        `**S’écouter, puis écouter le modèle.** Les deux boutons sont côte à côte.`,
        `**Recommencer,** ou passer à la suite. La personne choisit.`,
      ], after: [
        `**L’application écrit « dite », pas « juste ».** Elle sait qu’une voix a été enregistrée. Dire qu’un appel est tenu appartient au professeur.`,
        `Ce que devient une voix enregistrée, qui peut l’entendre et quand elle s’efface : ces questions sont traitées dans [l’application d’orthophonie](${L.ortho}), où un professionnel écoute aussi des enregistrements.`,
      ] },
      { heading: 'Ce que mesure un service de prononciation', body: [
        `Un service peut écouter une phrase lue et rendre des nombres. La documentation de Microsoft décrit [une évaluation de la prononciation](${L.mspron}). Voici ce qu’elle mesure, selon la page lue le 1er janvier 2027.`,
      ], list: [
        `**L’exactitude :** à quel point les sons sont proches de ceux d’un locuteur natif, pour un son, un mot ou le texte entier.`,
        `**L’aisance :** à quel point les silences entre les mots ressemblent à ceux d’un locuteur natif.`,
        `**La complétude :** la part des mots du texte de référence qui ont été prononcés.`,
        `**Les langues :** la page des langues donne [33 paramètres régionaux pour cette évaluation](${L.msloc}), dont l’anglais britannique et l’anglais américain.`,
      ], after: [
        `**Utile pour montrer un mot à retravailler.** Insuffisant pour décider que quelqu’un est compris : être proche d’un locuteur natif et être compris au téléphone sont deux choses différentes.`,
        `**Essayez-le avec des voix d’ici** avant de l’acheter : dix personnes, les mêmes dix phrases, et un professeur qui dit de son côté lesquelles sont claires. Comparez. Et prévoyez toujours un chemin sans micro : écrire la phrase, puis la dire en classe.`,
      ] },
      { heading: 'L’accent de Sétif, l’accent de Tizi Ouzou', body: [
        `L’accent d’une personne de Sétif ou de Tizi Ouzou n’est pas une faute. Un client au téléphone a besoin de comprendre le jour, le nom et le numéro.`,
      ], list: [
        `**À corriger :** ce qui change le sens. « Tuesday » entendu à la place de « Thursday » déplace une visite.`,
        `**À laisser :** ce qui s’entend et se comprend.`,
        `**Dans les voix modèles :** plusieurs accents, dont celui d’une personne d’ici qui parle bien anglais. L’appelant réel n’aura pas toujours la voix du professeur.`,
      ], after: [
        `Aucun écran ne compare l’apprenant à un « natif ». L’écran dit : « On entend bien le jour. Redites le numéro. »`,
      ] },
      { heading: 'Jouer l’appel avec une IA', body: [
        `Apprendre l’anglais avec l’IA a un usage clair ici : elle joue l’appelant. Elle suit un scénario que vous avez écrit, avec vos phrases, par écrit ou à voix haute.`,
      ], list: [
        `**Le scénario est fixé :** qui appelle, ce qu’il veut, ce qui le satisfait, quand il raccroche.`,
        `**Les limites sont écrites d’avance :** huit échanges au plus, aucun sujet hors de l’appel, aucune question personnelle.`,
        `**Le professeur peut lire l’échange,** et l’apprenant le sait avant de commencer.`,
        `**L’IA ne note pas.** Elle peut féliciter une phrase fausse ou inventer une règle de grammaire.`,
      ], after: [
        `**L’essai à faire avant de l’ouvrir aux apprenants :** écrivez 20 phrases fausses exprès, et comptez combien sont approuvées. Ce nombre vaut mieux qu’une démonstration réussie. Refaites l’essai à chaque changement de modèle.`,
        `Pour ce type de système, voyez [nos services d’IA](${L.ai}). Si les échanges doivent rester sur une machine à vous, voyez [l’IA privée sur vos serveurs](${L.deploy}).`,
      ] },
      { heading: 'Ce que le professeur ouvre le lundi', body: [
        `Une classe construite de 24 apprenants. Cinq d’entre eux ne savent pas encore tenir un appel. Chacun a laissé 6 enregistrements de 10 secondes dans la semaine. Le professeur a peu de temps avant le cours. Choisissez ce qu’il ouvre.`,
      ], visual: 'lundi', after: [
        `**La liste des soirs de suite :** 24 lignes, aucune écoute, 1 apprenant trouvé sur 5. La plus longue série, 90 soirs, appartient à l’un des cinq. C’est la scène du début, vue du bureau du professeur.`,
        `**La liste des minutes :** 24 lignes, 2 trouvés sur 5. **Tous les enregistrements :** 24 × 6 = 144 enregistrements, 24 minutes, 5 trouvés sur 5.`,
        `**Un appel enregistré par apprenant :** 24 enregistrements, **4 minutes**, 4 trouvés sur 5. Le cinquième avait préparé cet appel-là.`,
        `**Cet oubli a une réponse.** L’appel de la semaine est tiré par l’application au moment d’enregistrer, et il change la semaine suivante. Le rapport écrit ce qui n’a pas été écouté, au lieu de laisser croire que tout l’a été.`,
      ] },
      { heading: 'Du rapport au cours du lundi', body: [
        `Le rapport sert à préparer l’heure de classe. S’il reste dans l’application, il ne sert à rien.`,
      ], list: [
        `**Les trois phrases les plus manquées du groupe** ouvrent le cours.`,
        `**Cinq minutes par deux :** l’un appelle, l’autre répond, puis on échange.`,
        `**Un mot à chacun des apprenants repérés,** en privé, jamais au tableau.`,
        `**Une phrase ajoutée par la classe :** un appel réel de la semaine que la liste ne couvrait pas.`,
      ], after: [
        `Les groupes, les salles et les présences vivent dans [le logiciel de centre de formation](${L.centre}). L’application reprend la liste des groupes, et chaque apprenant n’est saisi qu’une fois.`,
      ] },
      { heading: 'Quand l’entreprise paie la formation', body: [
        `Une application d’anglais professionnel a deux lecteurs : l’apprenant et son employeur. Ils n’ont pas besoin de la même chose, et l’apprenant doit le savoir dès le premier écran.`,
      ], list: [
        `**L’employeur voit :** les appels que l’équipe peut tenir, et ceux que personne ne tient encore.`,
        `**L’employeur ne voit pas :** les enregistrements, les erreurs, les heures de connexion.`,
        `**L’apprenant lit, avant de commencer :** « Votre employeur voit les appels que vous tenez. Il n’entend pas vos enregistrements. »`,
        `**Le professeur voit** ce qu’il faut pour enseigner, et seulement ses groupes.`,
      ], after: [
        `Une personne qui craint d’être jugée sur sa voix n’enregistre plus. Ce partage est un choix de conception ; pour vos obligations envers vos salariés, demandez conseil à une personne qualifiée. Pour que ces limites tiennent vraiment côté serveur, voyez [la sécurité d’une application](${L.secu}).`,
      ] },
      { heading: 'À la place des soirs de suite', body: [
        `La série de 90 soirs était exacte. Elle répondait à une autre question.`,
      ], list: [
        `**Afficher la semaine :** « 4 soirs cette semaine », et rien à perdre.`,
        `**Afficher ce qui se dit :** « 12 phrases dites, 2 appels travaillés ».`,
        `**Une pause sans perte :** malade, en voyage, en famille. La pile attend et se répartit ensuite.`,
        `**Un rappel au plus par jour,** à l’heure choisie par la personne, et aucun pendant une pause.`,
        `**Aucun classement public** entre collègues.`,
      ], after: [
        `Un rappel qui culpabilise risque d’être coupé dans les réglages du téléphone, et les messages utiles avec lui. Le choix du canal est traité dans [les notifications](${L.notif}).`,
      ] },
      { heading: 'Sans réseau, sur un vieux téléphone', body: [
        `Les leçons de la semaine se téléchargent une fois. Les enregistrements partent plus tard, quand le réseau revient.`,
      ], list: [
        `**Le poids du son, calculé pour l’exemple :** 24 phrases × 2 versions × 4 secondes = 192 secondes. À 32 kbit/s, cela fait 768 ko pour les six familles.`,
        `**L’écran dit ce qui attend :** « 6 enregistrements à envoyer ».`,
        `**Le professeur voit la différence** entre « pas fait » et « pas encore reçu ».`,
        `**L’application s’essaie sur un téléphone ancien,** celui d’un apprenant, pas celui du développeur.`,
      ], after: [
        `La voix est légère ; ce sont les vidéos et les grandes images qui pèsent. La mécanique de l’envoi différé est décrite dans [l’application hors ligne](${L.horsligne}).`,
      ] },
      { heading: 'Le micro et les boutiques d’applications', body: [
        `Sur iPhone, l’application doit fournir [une phrase qui dit pourquoi elle demande le micro](${L.micj}). Sur Android aussi, elle doit obtenir la permission avant d’enregistrer.`,
      ], list: [
        `**La phrase, pour l’exemple :** « Le micro enregistre les phrases que vous dites, pour que vous puissiez vous réécouter et que votre professeur vous entende. »`,
        `**Elle doit être vraie.** Si la voix passe par un service extérieur, elle le dit.`,
        `**Elle arrive à la première phrase à dire,** pas à l’ouverture de l’application.`,
        `**Les deux boutiques demandent de déclarer** les données que l’application recueille. Préparez la liste avec votre équipe technique : voix, nom, groupe, et ce qui part chez un tiers.`,
      ], after: [
        `Aucun développeur ne peut promettre l’acceptation par une boutique. Il peut montrer la liste des déclarations avant le dépôt.`,
      ] },
      { heading: 'Une semaine remplie, pour l’exemple', body: [
        `Un apprenant construit, trois familles cochées : saluer, faire répéter, transférer. Cela fait 12 phrases.`,
      ], list: [
        `**Groupe :** accueil, groupe du lundi.`,
        `**Appels travaillés :** l’appel 1 (joindre l’expédition) et l’appel 4 (une mauvaise ligne).`,
        `**Soirs faits :** mardi 22, mercredi 23, vendredi 25 et samedi 26 décembre 2026.`,
        `**Phrases nouvelles :** trois par soir, soit 12 phrases.`,
        `**Phrases dites à voix haute :** les 12.`,
        `**Enregistrements envoyés :** 6, de 10 secondes chacun, soit 1 minute.`,
        `**Écouté par le professeur :** lundi 28 décembre 2026.`,
        `**Appel 1 :** tenu sans aide.`,
        `**Appel 4 :** pas encore. La personne fait répéter, puis s’arrête quand la ligne est occupée.`,
        `**Phrase pour lundi :** « The line is busy, would you like to hold? »`,
        `**Mot du professeur :** « L’appel 1 est à vous. On joue l’appel 4 ensemble. »`,
      ], after: [
        `Aucune ligne ne parle de série, de score ni de rang. Un professeur qui remplace son collègue lit cette fiche et sait quoi faire pendant les dix premières minutes.`,
      ] },
      { heading: 'La même fiche, vide, à copier', body: [
        `Une par apprenant et par semaine. Une feuille de papier suffit pour commencer.`,
      ], list: [
        `**Apprenant, groupe :** …`,
        `**Appels travaillés :** …`,
        `**Soirs faits :** …`,
        `**Phrases nouvelles :** …`,
        `**Phrases dites à voix haute :** …`,
        `**Enregistrements envoyés, durée :** …`,
        `**Écouté le, par :** …`,
        `**Appels tenus sans aide :** …`,
        `**Appels pas encore tenus, et où cela s’arrête :** …`,
        `**Non écouté :** …`,
        `**Phrase pour le prochain cours :** …`,
        `**Mot du professeur :** …`,
      ], after: [
        `Ces douze lignes ressemblent déjà à votre base de données. Une ligne qui reste vide tout un mois n’a peut-être pas sa place dans l’application.`,
      ] },
      { heading: 'Une première version : un groupe, un métier', body: [
        `Un groupe, un métier, 8 appels, 24 phrases, un mois d’essai.`,
      ], list: [
        `**Dedans :** les fiches de phrases avec leurs deux sons, la leçon en quatre gestes, les révisions, l’envoi différé, l’appel de la semaine, l’écran du lundi.`,
        `**Dehors, pour l’instant :** l’IA qui joue l’appelant, l’évaluation de la prononciation, le deuxième métier, l’écran de l’employeur.`,
        `**Un professeur volontaire,** avec du temps réservé pour écouter.`,
        `**Un carnet :** chaque phrase demandée par un apprenant et absente de la liste.`,
      ], after: [
        `Écrivez ces quatre lignes dans [le cahier des charges](${L.cahier}) avant de demander une proposition. Ce qui est dehors y figure aussi, pour que personne ne le croie oublié.`,
      ] },
      { heading: 'Les erreurs à éviter', body: [
        `Huit erreurs, et ce qui les évite.`,
      ], list: [
        `**Compter des touches.** Comptez des phrases dites et des appels tenus.`,
        `**Commencer par 600 mots.** Commencez par 24 phrases.`,
        `**Régler la soirée sur le premier jour.** Affichez aussi la durée dans 30 jours.`,
        `**Placer un apprenant avec des images.** Une question d’entrée s’écrit ou se dit.`,
        `**Tout envoyer au professeur.** Un appel par personne et par semaine, tiré par l’application.`,
        `**Laisser l’IA donner la note.** Elle joue l’appelant, le professeur juge.`,
        `**Montrer les erreurs à l’employeur.** Il voit les appels tenus.`,
        `**Oublier les variantes.** Une réponse correcte refusée décourage plus vite qu’une leçon difficile.`,
      ] },
      { heading: 'Que mesurer le premier mois ?', body: [
        `Ces nombres parlent de l’application et de la liste de phrases. Ils ne promettent aucun niveau.`,
      ], list: [
        `**Appels tenus sans aide,** jugés par le professeur, au début et à la fin du mois.`,
        `**Phrases redemandées :** celles que les apprenants réécoutent le plus.`,
        `**Minutes d’écoute du professeur** chaque lundi, à comparer avec le temps réservé.`,
        `**Soirs faits par semaine,** sans classement.`,
        `**Réponses correctes refusées,** signalées par les apprenants.`,
        `**Phrases absentes de la liste,** notées dans le carnet.`,
      ], after: [
        `Et une mesure hors de l’application : pendant une semaine, combien d’appels en anglais l’accueil a-t-il passés à un collègue faute de phrase ? Notez-le avant de commencer.`,
      ] },
      { heading: 'Douze phrases à mettre dans le cahier des charges', body: [
        `Chacune se vérifie par oui ou par non.`,
      ], preOrdered: [
        `Une personne qui touche l’écran au hasard n’obtient ni phrase « dite » ni appel « tenu ».`,
        `L’application marque une phrase « dite » ; seul un professeur marque un appel « tenu ».`,
        `Chaque phrase porte une situation, deux sons, une traduction en arabe et en français, un auteur, une date et un statut.`,
        `Une phrase à l’état de brouillon n’apparaît sur aucun téléphone d’apprenant.`,
        `Le réglage du nombre de mots nouveaux affiche la durée de ce soir et celle prévue dans 30 jours.`,
        `Après des soirs manqués, les révisions sont réparties ; aucun écran n’affiche un nombre de révisions en retard.`,
        `Les questions de placement demandent une réponse écrite ou dite, et le professeur peut déplacer l’apprenant en un geste.`,
        `L’appel à enregistrer chaque semaine est tiré par l’application et n’est pas connu à l’avance.`,
        `L’écran du lundi affiche les minutes d’écoute avant l’ouverture, et la liste de ce qui n’a pas été écouté.`,
        `Sans micro ou sans réseau, la leçon peut être faite, et l’écran dit ce qui n’est pas enregistré ou pas envoyé.`,
        `L’employeur voit les appels tenus, sans accès aux enregistrements ni aux erreurs, et l’apprenant en est informé à l’écran.`,
        `L’école peut exporter ses phrases, ses sons et ses traductions, et chaque enregistrement d’apprenant a une date d’effacement.`,
      ] },
      { heading: 'La recevoir avec une personne qui ne sait rien', body: [
        `**Le meilleur essai de cette page :** donnez le téléphone à une personne qui ne parle pas anglais. Demandez-lui de toucher l’écran au hasard pendant une soirée entière. Quel résultat l’application affiche-t-elle ?`,
      ], list: [
        `**Si l’écran affiche des mots « appris »,** vous avez retrouvé la scène. Revenez à la première des douze phrases.`,
        `**Dites une phrase juste mais absente de la liste.** Que se passe-t-il ?`,
        `**Dites une phrase sans rapport avec l’appel.** L’écran doit écrire « dite », jamais « bravo, c’est juste ».`,
        `**Refusez le micro,** puis faites la leçon entière.`,
        `**Coupez le réseau** au milieu d’une leçon, rétablissez-le, et comptez les enregistrements reçus.`,
        `**Ne faites rien pendant trois soirs,** puis ouvrez l’application et lisez la première phrase affichée.`,
        `**Entrez avec le compte de l’employeur,** et cherchez une voix. Vous ne devez en trouver aucune.`,
      ], after: [
        `Pour organiser la journée et noter les résultats, voyez [le cahier de recette](${L.recette}).`,
      ] },
      { heading: 'Douze situations : ce que fait l’application, ce que lit la personne', body: [
        `Pour chaque cas : l’action, puis la phrase affichée.`,
      ], list: [
        `**Le micro est refusé.** L’exercice passe à l’écrit. « Écrivez la phrase. Vous la direz en classe. »`,
        `**La pièce est bruyante.** L’enregistrement attend. « Il y a du bruit. Réessayez plus près du téléphone, ou plus tard. »`,
        `**Trois soirs manqués.** Les révisions sont réparties. « Bon retour. Ce soir : 10 minutes. »`,
        `**La réponse est juste, mais absente de la liste.** Elle part au professeur. « Votre phrase est peut-être correcte. Le professeur la lira. »`,
        `**Orthographe britannique ou américaine.** Les deux sont acceptées. « Correct. On écrit aussi « catalog » en anglais américain. »`,
        `**L’apprenant en sait plus que son niveau.** Trois leçons réussies de suite déclenchent une proposition. « Essayer la leçon 30 ? »`,
        `**Deux personnes sur un même téléphone.** Chacune a son entrée. « Qui commence ? »`,
        `**Pas de réseau.** Tout reste sur le téléphone. « 6 enregistrements à envoyer plus tard. »`,
        `**Un mot n’est pas compris.** Un doigt sur le mot donne le son et la traduction, et la phrase revient plus tôt. « Cette phrase reviendra demain. »`,
        `**L’apprenant quitte l’entreprise.** L’accès de l’employeur se ferme, et l’effacement est daté. « Vos enregistrements seront effacés le 31 janvier. »`,
        `**Le professeur est absent.** Les envois sont reçus, la date d’écoute s’affiche. « Écoute prévue à partir du 11 janvier. »`,
        `**Un enfant de la famille prend le téléphone.** L’adulte retire l’essai. « Essai retiré. Il ne compte pas. »`,
      ], after: [
        `Ces phrases se modifient sans développeur. Lisez-les à voix haute à une personne fatiguée, le soir : ce sont les conditions réelles.`,
      ] },
      { heading: 'Dix mots pour parler avec l’équipe technique', body: [
        `Une phrase pour chacun.`,
      ], list: [
        `**Rappel actif (active recall) :** chercher la réponse dans sa mémoire avant de la voir.`,
        `**Répétition espacée (spaced repetition) :** revoir une chose à des moments de plus en plus éloignés.`,
        `**Planificateur (scheduler) :** la partie du logiciel qui décide quel mot revient quel soir.`,
        `**CECR (CEFR) :** le Cadre européen commun de référence pour les langues, avec ses niveaux de A1 à C2.`,
        `**Paramètre régional (locale) :** une langue et son pays, comme en-GB pour l’anglais du Royaume-Uni.`,
        `**Phonème :** un son qui distingue deux mots, comme [p] et [b].`,
        `**Reconnaissance vocale :** le passage d’une voix à un texte.`,
        `**Item :** une question ou une phrase de la base, avec sa fiche.`,
        `**Débit (bitrate) :** la quantité de données par seconde de son ; il décide du poids d’un fichier.`,
        `**Creative Commons :** une famille de licences qui permettent de réutiliser une œuvre sous des conditions écrites.`,
      ] },
      { heading: 'Les meilleures entreprises pour créer une application d’apprentissage en Algérie', body: [
        `Cette page ne classe personne. Partez de listes avec leurs sources, gardez trois noms, et posez à chacun les mêmes questions.`,
      ], list: [
        `[Les entreprises de développement d’applications en Algérie, comparées](${L.topapp})`,
        `[Les entreprises de développement d’applications mobiles](${L.entapp})`,
        `[Le développement de logiciels sur mesure](${L.surmesure})`,
      ], after: [
        `Ces listes n’ont pas vérifié l’expérience de ces entreprises avec l’enseignement des langues. Six questions à poser à toutes, la nôtre comprise. **Demandez un écran ou un document, pas une promesse.**`,
      ], ordered: [
        `**« Quel résultat obtient une personne qui touche l’écran au hasard ? »**`,
        `**« Combien de minutes dure la soirée 40, avec nos réglages ? »**`,
        `**« Combien de minutes le professeur écoute-t-il pour 24 apprenants ? »**`,
        `**« Qui peut ajouter une phrase et son enregistrement, et comment ? »**`,
        `**« Que voit l’employeur, et que ne voit-il pas ? »**`,
        `**« Pouvons-nous repartir avec nos phrases, nos sons et nos traductions ? »**`,
      ] },
      { heading: 'Symloop, et vos huit appels', body: [
        `Symloop est une société de logiciels à Alger et à Sétif, avec plus de 100 projets livrés. Elle construit des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA, y compris de l’IA privée sur les serveurs du client ou en Europe.`,
      ], list: [
        `**Un périmètre écrit avant de commencer.** Les douze phrases de cette page peuvent y entrer telles quelles.`,
        `**Une démonstration toutes les deux semaines.** Venez-y avec une personne qui ne parle pas anglais, et laissez-la toucher l’écran au hasard.`,
        `**Le code et les comptes au nom du client.** Pour toute autre règle, par exemple sur les voix des professeurs, faites-la écrire dans le périmètre.`,
        `**Une note de 5.0 sur Clutch,** à lire à la source.`,
      ], after: [
        `Apportez vos huit appels, ou la feuille posée à côté du téléphone. Voyez [le développement de logiciels](${L.soft}) et [les applications mobiles](${L.mobile}), puis [écrivez-nous](${L.contact}).`,
      ] },
      { heading: 'Douze questions sur une application pour apprendre l’anglais', faq: [
        { q: 'Peut-on apprendre à parler avec une application ?', a: `Une application pour apprendre à parler anglais doit faire parler : une situation, une réponse à voix haute, une écoute. Elle entraîne à dire des phrases préparées. La conversation libre se travaille avec une personne. Aucune application ne peut promettre un niveau ni une durée.` },
        { q: 'Que remplace-t-elle ?', a: `Le cahier de vocabulaire et le tri du lundi. Elle ne remplace ni le professeur, qui juge si un appel est tenu, ni le cours, où l’on répond à quelqu’un que l’on ne peut pas mettre en pause.` },
        { q: 'Combien de mots nouveaux par jour ?', a: `Partez du temps, pas d’un nombre de mots. Avec les règles construites de cette page, 8 mots par soir demandent 8 minutes le soir 40, et 12 mots en demandent 12. Refaites le calcul avec vos durées.` },
        { q: 'Une IA corrige-t-elle bien ?', a: `Mesurez-le. Écrivez 20 phrases fausses exprès et comptez celles qu’elle approuve. Elle est utile pour jouer l’appelant ; le jugement reste au professeur.` },
        { q: 'Fonctionne-t-elle sans internet ?', a: `Oui, si elle est construite pour cela : leçons téléchargées, enregistrements envoyés plus tard. Une conversation avec une IA placée sur un serveur, elle, demande une connexion.` },
        { q: 'iPhone et Android ?', a: `Les deux, si vos apprenants utilisent les deux. Comptez leurs téléphones avant de décider de l’ordre, et regardez aussi l’âge de ces téléphones.` },
        { q: 'Peut-elle servir pour le français, l’allemand ou l’espagnol ?', a: `Oui. Une application d’apprentissage des langues garde la même mécanique : situations, phrases, sons, révisions, écoute. Les phrases, les pièges et les voix se refont pour chaque langue, avec un professeur de cette langue.` },
        { q: 'Peut-elle donner un niveau ou un certificat ?', a: `Elle peut afficher une auto-évaluation ou l’avis d’un professeur, en le disant. Ce n’est pas un certificat. Pour un examen reconnu, adressez-vous à l’organisme qui le délivre.` },
        { q: 'Et pour les enfants ?', a: `C’est un autre écran, une autre façon de guider et d’autres règles. Voyez [l’application éducative pour enfants](${L.educ}).` },
        { q: 'Une entreprise peut-elle suivre ses employés ?', a: `Elle peut voir les appels que l’équipe tient. Nous conseillons de ne pas lui montrer les enregistrements ni les erreurs, et de l’écrire sur l’écran de l’apprenant. Pour vos obligations, demandez conseil à une personne qualifiée.` },
        { q: 'À qui appartiennent les leçons ?', a: `À qui le contrat le dit. Faites-le écrire pour trois choses : les phrases, les voix des professeurs, et ce qui vient d’une liste ouverte avec sa licence. Demandez aussi un export complet.` },
        { q: 'Par où commencer ?', a: `Par une feuille à côté du téléphone, pendant deux semaines. Notez ce que demandent les appels en anglais. Gardez-en huit, écrivez les phrases, et enregistrez-les avec un professeur. Vous saurez alors si une application vous manque.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'L’application avait compté des soirs et des touches. Personne ne lui avait demandé une phrase.' },
      { after: 7, text: 'Cette phrase-là ne demande pas d’avoir compris.' },
      { after: 14, text: '« Tient les appels 1, 2 et 4 sans aide » dit à qui confier le téléphone.' },
    ],
    cta: { eyebrow: 'Vos appels, vos phrases, votre lundi', title: 'Quels sont les huit appels que votre accueil reçoit en anglais ?', body: 'Envoyez-nous cette liste, le nombre d’apprenants, et le temps qu’un professeur peut donner à l’écoute. Pas de voix de client, pas de nom. Symloop est une société de logiciels à Alger et à Sétif, avec plus de 100 projets livrés. Périmètre écrit avant de commencer, démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: L.centre, kind: 'École', name: 'Logiciel de centre de formation : inscriptions, sessions, présences' },
      { href: L.elearn, kind: 'Cours en ligne', name: 'Créer une plateforme de formation en ligne' },
      { href: L.traduc, kind: 'Langues', name: 'Application de traduction : voix, darija, documents' },
      { href: L.langues, kind: 'Langues', name: 'Une application en arabe et en français' },
      { href: L.horsligne, kind: 'Terrain', name: 'Application hors ligne et synchronisation' },
      { href: L.topapp, kind: 'Liste sourcée', name: 'Entreprises de développement d’applications' },
    ] },
  },
  en: {
    kind: 'Language schools, companies, training centres, founders · Algeria · 2027',
    title: 'App to learn English in Algeria (2027): 90 evenings in a row, and no sentence for the phone call',
    dek: 'Showing words and counting days is the quick part. What decides the value of the application is whether the learner has to say the sentence they will need, and whether the teacher can see on Monday who cannot say it yet.',
    publishedAt: 'January 2027', readTime: '40 min read', author: 'Symloop', about: ['App to learn English', 'Language learning app', 'Business English app', 'App to learn to speak English', 'App for a language school', 'English on the telephone', 'Spaced repetition', 'Mobile app in Algeria'],
    intro: [
      `**App to learn English: one that shows words and counts days is quick to build; what decides its value is whether the learner has to produce the sentence they will need.** The other half of the answer is on the teacher’s desk: on Monday, can the teacher see who cannot say it yet?`,
      `This page is for the head of a language school, a company that wants its front desk or its export team to answer in English, a training centre, and a founder with an idea for an app. No programming knowledge is needed.`,
      `**Are you looking for an app to install tonight?** Some exist already, and this page ranks none of them. It explains how to have one built, and what to check in it.`,
      `**The examples are constructed:** the person at the front desk, the company, the 90 evenings, the 600 words, the intervals, the seconds, the 8 calls, the 24 sentences, the 64 lessons and the class of 24. They show a mechanism and describe nobody. Two things are real: the facts taken from the pages cited, read on 1 January 2027, and the arithmetic, one chance in two, one chance in four, and a remainder cut in half. Those pages can change.`,
    ],
    sections: [
      { heading: 'Ninety evenings, then a phone call', body: [
        `The scene is constructed for the example. The person at a company’s front desk opens an English app every evening, for 10 minutes.`,
      ], preOrdered: [
        `**90 evenings, without missing one.** That makes 15 hours.`,
        `**Each evening, 60 questions, and always the same action:** one word, four pictures, one tap.`,
        `**After the 90 evenings:** 5,400 answers, 600 words marked “learned”, 0 sentences said aloud.`,
        `**On day 91, the telephone rings:** “Good morning, could you put me through to shipping, please?”`,
        `**The person knows “morning” and knows “shipping”.** Both words are among the 600. But there is no sentence to answer with. The telephone goes to a colleague.`,
      ], after: [
        `**Nobody was lazy, and nothing was broken.** The application had counted evenings and taps. Nobody had asked it for a sentence.`,
        `This is the constructed application of our scene. This page does not say that an existing app behaves this way; it gives you the means to check.`,
      ] },
      { heading: 'The short answer, in nine decisions', body: [
        `Each one is explained below.`,
      ], list: [
        `**Recognising a word and producing a sentence are two exercises.** The application must ask for the second.`,
        `**A streak measures attendance,** not English.`,
        `**Start from the calls the person really receives,** not from a list of animals.`,
        `**The sentence to learn early is the one that asks the caller to repeat.** In our example, six calls out of eight need it.`,
        `**Tonight’s words are next month’s reviews.** The pile must fit in the evening.`,
        `**Six good questions are enough to suggest a starting point;** a teacher confirms it.`,
        `**On Monday, in a few minutes, the teacher reads** who cannot hold a call yet.`,
        `**An accent is not a mistake.** The goal is to be understood.`,
        `**An evening of illness costs nothing.**`,
      ], after: [
        `**What this page does not cover.** Selling courses and issuing a certificate: [the online training platform](${L.elearn}). Registrations, sessions and payments: [training centre software](${L.centre}). Baccalaureate courses: [the tutoring platform](${L.soutien}). A question game in a room: [the online quiz](${L.quiz}). Exams and question banks: [the exam platform](${L.examen}). Translating a conversation instead of learning to hold it: [the translation app](${L.traduc}).`,
      ] },
      { heading: 'Should you build one? Three honest cases', body: [
        `Only one of the three cases calls for development.`,
      ], preOrdered: [
        `**One person who wants to learn.** An existing app, a teacher, or both. There is nothing to build.`,
        `**A school whose method is a book.** Start with a shared folder of sentences recorded by your teachers, and a calendar for each group. That is enough to find out whether learners use them.`,
        `**Your own application.** It makes sense when you have your own method, your own calls and trades, several groups, and you want to see who can say what.`,
      ], after: [
        `Before the third case, live with the second for a month. Write down the sentences learners ask for again, the ones they cannot find, and the time the teacher spends listening. Those three lists will be the start of your specification.`,
      ] },
      { heading: 'What does the exercise really ask for?', body: [
        `This is the main question. Take an evening of 60 questions, like the one in the scene, and a person who knows **nothing**. They answer at random. How many points does the application give them on average, and how many answers have they said? Choose the exercise.`,
      ], visual: 'hasard', after: [
        `**Two pictures, tap the right one:** one chance in two, so 30 points out of 60. **Four pictures:** one chance in four, so **15 points out of 60 without knowing a word**. No answer is said aloud.`,
        `**Write the word:** 0 points. Nobody lands on a word by accident, and the application already has a better idea of what is known. But the voice has still not been used.`,
        `**Say the sentence, recorded:** 0 points, because the application gives none, and 60 answers said aloud. At 5 seconds each, that is 5 minutes of listening for one person and one evening. This is the real cost of the exercise, and the reason to choose what the teacher listens to.`,
        `**A good evening mixes the actions.** Tap a picture to discover a word, write it to retrieve it, then say it in a sentence. The last action is the one that counts: if the exercise stops at the first, the person at the front desk will still have 600 words and no sentence.`,
      ] },
      { heading: 'What research says about “I know it”', body: [
        `Two studies, read on their pages on 1 January 2027. They were carried out with students, in a laboratory, and not with your learners.`,
      ], list: [
        `**Karpicke and Roediger, Science, 2008,** on [learning foreign-language vocabulary](${L.karp}): once the words had been learned, repeated studying had no effect on delayed recall, while repeated testing had a large positive effect. The students’ predictions were not correlated with their results.`,
        `**Roediger and Karpicke, 2006,** on [passages of text to remember](${L.roed}): five minutes later, studying again gave the better result; two days and one week later, those who had been tested had retained substantially more.`,
      ], after: [
        `**What we take from this for the screen:** an “I know it” button is not a measurement. The application hides the answer, asks the learner to produce it, then shows it. The order matters: search first, see afterwards.`,
      ] },
      { heading: 'Tonight’s words are next month’s pile', body: [
        `A word that has been learned comes back. In our example, it comes back after 1, 3, 7, 14 and 30 days. Each review takes 8 seconds, each new word 20 seconds, and the evening lasts 10 minutes. From evening 31 onwards, each new word added per evening therefore costs five reviews per evening. Change the number of words.`,
      ], visual: 'pile', after: [
        `**With 8 new words,** evening 1 lasts 2 min 40 s and evening 40 calls for 40 reviews, 8 minutes in all: it fits. **With 12 words,** evening 1 lasts 4 minutes and evening 40 needs 12: it runs over by 2 minutes. **With 20 words,** evening 40 has 100 reviews and lasts 20 minutes.`,
        `**The first evening is misleading.** At 20 words, it lasts only 6 min 40 s. The settings screen must therefore show two durations side by side: tonight, and in 30 days.`,
        `**These intervals are an example.** A real scheduler adapts them to each person. And a missed evening adds to the pile: the application spreads the reviews over the following evenings, and never shows “180 late”.`,
      ] },
      { heading: 'There is no perfect interval', body: [
        `Reviewing later rather than straight away: two pieces of research deal with it, read on 1 January 2027.`,
      ], list: [
        `**Cepeda and colleagues, 2006:** [a synthesis of 839 assessments from 317 experiments](${L.cep6}). The gap between two study sessions that gives the best memory grows when you want to remember for longer.`,
        `**Cepeda and colleagues, 2008:** [more than 1,350 people learned facts](${L.cep8}), reviewed them after a gap of up to 3.5 months, and were tested up to one year later. The best gap grew with the delay before the test.`,
      ], after: [
        `**What this means for your project:** do not invent a formula. Open schedulers exist. [FSRS](${L.fsrs}), for example, is published under the MIT licence, adapts to each user’s memory, and accepts a review that comes early or late. Your technical team can start from there, and keep its time for the calls and the sentences.`,
      ] },
      { heading: 'Start from the calls, not from a list of animals', body: [
        `The front desk in the example receives eight kinds of calls in English. Each one needs two or more families of sentences. There are six families, with four sentences each.`,
      ], list: [
        `**Call 1, reaching shipping.** “Good morning, could you put me through to shipping, please?” Polite and fast, with the department near the end. Families: greet, transfer.`,
        `**Call 2, the day of a visit.** “Hello, our visit is on Thursday at nine.” One day to catch, and no second chance if it is missed. Families: greet, ask to repeat.`,
        `**Call 3, someone is absent.** “Is the export manager there, please?” A short question that cannot be answered with yes or no alone. Families: greet, say someone is absent.`,
        `**Call 4, a bad line.** “Shipping, please, I am calling from the road.” Noise, and half a sentence. Families: greet, ask to repeat, transfer.`,
        `**Call 5, a new customer.** “I am a new customer, could you send me your catalogue?” A name and an address to take down. Families: greet, ask to repeat, spell.`,
        `**Call 6, an absence and a message.** “Could you tell the export manager that I called?” A message to take for someone else. Families: greet, ask to repeat, say someone is absent, take a message.`,
        `**Call 7, an order number.** “I have a message about order four one seven.” Three digits, said one by one. Families: greet, ask to repeat, spell, take a message.`,
        `**Call 8, a truck is waiting.** “The export manager was going to call me, and my truck is waiting.” Two problems in one sentence. All six families.`,
      ], visual: 'appels', after: [
        `**Greeting only:** 4 sentences, and 0 calls held to the end. **With “ask to repeat”:** 8 sentences, 1 call. **With “transfer” as well:** 12 sentences, 3 calls, including the one in the scene. **All six families:** 24 sentences, and all 8 calls.`,
        `**24 sentences against 600 words.** The words in the scene were not useless; they had no sentence to go into.`,
        `**Untick “ask to repeat” when all six are ticked:** 2 calls out of 8 are left. Greeting is used in every call, but “ask to repeat” is what rescues the part you did not understand. That sentence does not require you to have understood.`,
      ] },
      { heading: 'The 24 sentences of the example', body: [
        `They are in British English. “Example Tiles” is an invented name: use your own. After each sentence, what makes it hard for a person who speaks Arabic or French. A teacher will adapt the sentences to your trade.`,
      ], list: [
        `**Greet.** “Good morning, Example Tiles, how can I help you?” Said in one breath, several times a day.`,
        `**Greet.** “You are through to the front desk.” “Through” does not translate word for word, and French has no “th” sound.`,
        `**Greet.** “Who is calling, please?” The “who” is pronounced “hoo”.`,
        `**Greet.** “May I ask what it is about?” After “ask”, the order is “it is”, not “is it”.`,
        `**Ask to repeat.** “Sorry, could you say that again, please?” The one to be able to say without thinking.`,
        `**Ask to repeat.** “Could you speak more slowly, please?” “Slowly”, not “slow”, in careful speech.`,
        `**Ask to repeat.** “Did you say Tuesday or Thursday?” Two days that start with the same letter.`,
        `**Ask to repeat.** “One moment, I am writing it down.” “Writing” alone is not enough: “down” says that you are noting it.`,
        `**Spell.** “Could you spell your name, please?” The names of the letters are not the French ones: learn E, G, I and J first.`,
        `**Spell.** “Is that B for Bravo or P for Papa?” Standard Arabic has no separate [p] sound.`,
        `**Spell.** “What number can we call you back on?” The small word “on” goes at the very end.`,
        `**Spell.** “Let me read the number back to you.” “Back” means here that you repeat it for checking.`,
        `**Say someone is absent.** “I am afraid the export manager is out today.” “I am afraid” means “sorry”; nobody is frightened.`,
        `**Say someone is absent.** “The export manager is in a meeting until eleven.” “Until” gives the end, not the start.`,
        `**Say someone is absent.** “The export manager will be back on Monday.” “On” before a day, where French uses no preposition.`,
        `**Say someone is absent.** “Would you like to call back later?” “Would you like” is softer than “do you want”.`,
        `**Take a message.** “Can I take a message?” Short, and easy to confuse with “leave a message”, which is the caller’s side.`,
        `**Take a message.** “Who is the message for?” “For” at the end, where French and Arabic put it first.`,
        `**Take a message.** “I will pass on your message this morning.” “Pass on” has to be learned as a whole.`,
        `**Take a message.** “Someone will call you back before noon.” It is a promise: say it only if it is true.`,
        `**Transfer.** “Could you hold the line, please?” Nobody holds anything: it means “please wait”.`,
        `**Transfer.** “I am putting you through to shipping.” It answers the caller of the scene, almost in the same words.`,
        `**Transfer.** “The line is busy, would you like to hold?” “Busy” is pronounced “bizzy”.`,
        `**Transfer.** “Thank you for calling, goodbye.” After “for”, the verb takes “-ing”.`,
      ], after: [
        `**A sentence has empty places in it.** “Shipping” becomes “sales”, “Monday” becomes “Sunday”. The exercise changes the word and keeps the sentence: you then see whether the learner knows the sentence, or only the noise it makes.`,
      ] },
      { heading: 'Collecting your own calls', body: [
        `Your eight calls are not ours. Finding them takes two weeks and a sheet of paper next to the telephone.`,
      ], preOrdered: [
        `**Tell the team,** and ask for their agreement. You are noting requests, not watching people.`,
        `**For each call in English, three short notes:** what the caller wanted, what got stuck, who took over.`,
        `**After two weeks, group them.** Keep the eight most frequent requests.`,
        `**Write the first sentence of each call** the way a customer would say it, with a teacher.`,
        `**Write the answer you want to hear,** then divide it into families.`,
      ], after: [
        `**Do not record a customer’s voice without having asked.** Notes are enough for this work. Your teachers will play the voices afterwards.`,
      ] },
      { heading: 'Ready-made word lists and sentences: what you can take', body: [
        `Researchers and volunteers publish open lists. They help you choose an order, without replacing your calls. Pages read on 1 January 2027.`,
      ], list: [
        `**The New General Service List** has [2,809 words](${L.ngsl}). According to its authors, they cover on average 92% of the majority of general English texts.`,
        `**The Business Service List** adds [1,700 words](${L.bsl}). Together with the first, it is said to cover up to 97% of the majority of general business texts, according to the same source.`,
        `**Their licence** is Creative Commons Attribution-ShareAlike 4.0. Before you put them in a product, check two points: how to credit the authors, and what happens to a list you have modified.`,
        `**Tatoeba** collects sentences and their translations. Its written sentences are by default under [a CC BY 2.0 FR licence, with the author’s name to be cited](${L.tatoeba}); the audio may have other licences.`,
        `**What your teachers write and record** depends on none of these licences. Have their agreement say what the school may do with it.`,
      ], after: [
        `This is not legal advice: have the licence read by a qualified person before you sell anything.`,
        `**Covering a text is not answering a call.** The person in the scene knew the words of the question. A percentage of known words says nothing about the sentence that has to come out.`,
      ] },
      { heading: 'The card of a sentence', body: [
        `A lesson is a small packet of sentences, and each sentence has its card. Here is one, filled in for the example.`,
      ], list: [
        `**Situation:** the shipping line is busy.`,
        `**Sentence:** “The line is busy, would you like to hold?”`,
        `**Family:** transfer.`,
        `**Slow audio and normal audio:** two recordings, made by a person.`,
        `**Voice:** the teacher of the Monday group, with written agreement.`,
        `**Translation into French:** written by a person, not by a tool alone.`,
        `**Translation into Arabic:** the same rule.`,
        `**Trap for a French speaker:** “busy” is pronounced “bizzy”, not the way it is written.`,
        `**Trap for an Arabic speaker:** “hold” means “wait” here; word for word, it would mean “grasp”.`,
        `**Other answers accepted:** “The line is engaged, can you hold?”`,
        `**Date and status:** 14 December 2026, approved.`,
      ], after: [
        `**A draft never reaches a learner’s phone.** Approval is an action, with a name and a date.`,
        `Darija, Arabic, French and Kabyle: learners do not all have the same language habits. Explanations appear in the language each person has chosen; the sentences stay in English. For two writing directions on one screen, see [the app in Arabic and French](${L.langues}).`,
      ] },
      { heading: 'Three traps to put on the cards', body: [
        `Three examples you can check in a dictionary. They are there to warn, not to make anyone laugh.`,
      ], list: [
        `**“Actually” is not the French “actuellement”.** “Actually” means “in fact”. For “actuellement”, English says “currently”.`,
        `**“Library” is not the French “librairie”.** A library lends books; a “librairie” sells them, and English calls it a bookshop.`,
        `**“Parking” and “barking”.** Standard Arabic has no [p] sound separate from [b]. And “barking” is what a dog does. The exercise lets the learner hear both words, then say both.`,
      ], after: [
        `**A card explains the trap once, at the right moment.** It does not put a label on the person. “Listen to the difference” is enough.`,
      ] },
      { heading: 'Where does this person start?', body: [
        `An entry test of sixty questions tires a person out before the first lesson. Imagine 64 constructed lessons, in order from the easiest to the hardest. A question placed in the middle cuts what remains in two. Add questions.`,
      ], visual: 'placement', after: [
        `**After one question, 32 lessons are left.** After two, 16. After three, 8. Then 4, 2 and 1. Six well-placed questions point to one lesson out of 64.`,
        `**This arithmetic holds if every answer is reliable.** A single lucky tap sends the person to the wrong half. Three rules reduce that risk:`,
      ], ordered: [
        `**Answers are written or spoken,** never tapped among pictures.`,
        `**The answer that decides is asked twice,** with two different sentences.`,
        `**The teacher moves the learner in one action,** and the application does not object.`,
      ] },
      { heading: 'Writing “A2” on a screen', body: [
        `The Common European Framework of Reference describes what a person can do, from level A1 to level C2. The Europass site publishes [self-assessment grids](${L.europass}). For spoken interaction at level A2, the grid says among other things: “I can handle very short social exchanges”.`,
      ], list: [
        `**What the application may show:** “From your answers, A2. Self-assessment.”`,
        `**What the teacher may add:** “Teacher’s opinion, 28 December 2026.”`,
        `**What neither of them is:** a certificate. The screen says so, next to the level.`,
      ], after: [
        `In a company, “A2” is of little help in organising the front desk. “Holds calls 1, 2 and 4 without help” tells you who can take the telephone.`,
      ] },
      { heading: 'The lesson in four actions', body: [
        `Ten minutes, on a phone, after a day’s work.`,
      ], preOrdered: [
        `**Listen.** The caller speaks. The text stays hidden; a button shows it if needed.`,
        `**Answer aloud,** before seeing the right sentence.`,
        `**Listen to yourself, then to the model.** The two buttons are side by side.`,
        `**Try again,** or move on. The learner chooses.`,
      ], after: [
        `**The application writes “said”, not “right”.** It knows that a voice was recorded. Saying that a call is held belongs to the teacher.`,
        `What becomes of a recorded voice, who can hear it and when it is erased: these questions are covered in [the speech therapy app](${L.ortho}), where a professional also listens to recordings.`,
      ] },
      { heading: 'What a pronunciation service measures', body: [
        `A service can listen to a sentence being read and return numbers. Microsoft’s documentation describes [a pronunciation assessment](${L.mspron}). Here is what it measures, according to the page read on 1 January 2027.`,
      ], list: [
        `**Accuracy:** how closely the sounds match those of a native speaker, for a sound, a word or the full text.`,
        `**Fluency:** how closely the silences between words match those of a native speaker.`,
        `**Completeness:** the share of the words in the reference text that were pronounced.`,
        `**Languages:** the language page gives [33 locales for this assessment](${L.msloc}), including British English and American English.`,
      ], after: [
        `**Useful for pointing to a word to work on.** Not enough to decide that someone is understood: being close to a native speaker and being understood on the telephone are two different things.`,
        `**Test it with voices from here** before you buy it: ten people, the same ten sentences, and a teacher who separately says which ones are clear. Compare. And always provide a way without the microphone: write the sentence, then say it in class.`,
      ] },
      { heading: 'An accent from Sétif, an accent from Tizi Ouzou', body: [
        `The accent of a person from Sétif or Tizi Ouzou is not a mistake. A customer on the telephone needs to understand the day, the name and the number.`,
      ], list: [
        `**To correct:** whatever changes the meaning. “Tuesday” heard in place of “Thursday” moves a visit.`,
        `**To leave as it is:** whatever can be heard and understood.`,
        `**In the model voices:** several accents, including a person from here who speaks English well. The real caller will not always have the teacher’s voice.`,
      ], after: [
        `No screen compares the learner with a “native”. The screen says: “The day is clear. Say the number again.”`,
      ] },
      { heading: 'Acting out the call with an AI', body: [
        `Learning English with AI makes sense here in one clear way: the AI plays the caller. It follows a scenario you have written, with your sentences, in writing or by voice.`,
      ], list: [
        `**The scenario is fixed:** who is calling, what they want, what satisfies them, when they hang up.`,
        `**The limits are written in advance:** eight exchanges at most, no subject outside the call, no personal questions.`,
        `**The teacher can read the exchange,** and the learner knows this before starting.`,
        `**The AI gives no grades.** It can praise a wrong sentence or invent a grammar rule.`,
      ], after: [
        `**The test to run before opening it to learners:** write 20 wrong sentences on purpose, and count how many are approved. That number is worth more than a successful demo. Run the test again each time the model changes.`,
        `For this kind of system, see [our AI services](${L.ai}). If the exchanges must stay on a machine of your own, see [private AI on your servers](${L.deploy}).`,
      ] },
      { heading: 'What the teacher opens on Monday', body: [
        `A constructed class of 24 learners. Five of them cannot hold a call yet. Each has left 6 recordings of 10 seconds during the week. The teacher has little time before class. Choose what the teacher opens.`,
      ], visual: 'lundi', after: [
        `**The list of streaks:** 24 lines, no listening, 1 learner found out of 5. The longest streak, 90 evenings, belongs to one of the five. It is the opening scene, seen from the teacher’s desk.`,
        `**The list of minutes:** 24 lines, 2 found out of 5. **All the recordings:** 24 × 6 = 144 recordings, 24 minutes, 5 found out of 5.`,
        `**One recorded call per learner:** 24 recordings, **4 minutes**, 4 found out of 5. The fifth had prepared that very call.`,
        `**There is an answer to that miss.** The week’s call is drawn by the application at the moment of recording, and it changes the following week. The report states what has not been listened to, instead of letting people believe everything was.`,
      ] },
      { heading: 'From the report to Monday’s class', body: [
        `The report is there to prepare the hour in class. If it stays in the application, it is of no use.`,
      ], list: [
        `**The three sentences most missed by the group** open the class.`,
        `**Five minutes in pairs:** one calls, the other answers, then they swap.`,
        `**A word to each learner who was spotted,** in private, never on the board.`,
        `**One sentence added by the class:** a real call from the week that the list did not cover.`,
      ], after: [
        `Groups, rooms and attendance belong in [training centre software](${L.centre}). The application takes its list of groups from there, and each learner is entered only once.`,
      ] },
      { heading: 'When the company pays for the training', body: [
        `A business English app has two readers: the learner and the employer. They do not need the same thing, and the learner must know it from the first screen.`,
      ], list: [
        `**The employer sees:** the calls the team can hold, and those nobody can hold yet.`,
        `**The employer does not see:** the recordings, the mistakes, the login times.`,
        `**The learner reads, before starting:** “Your employer sees the calls you can hold. Your employer cannot hear your recordings.”`,
        `**The teacher sees** what is needed to teach, for their own groups only.`,
      ], after: [
        `A person who fears being judged on their voice stops recording. This split is a design choice; for your obligations towards your employees, ask a qualified person. To make these limits hold on the server side, see [application security](${L.secu}).`,
      ] },
      { heading: 'In place of the streak', body: [
        `The 90-evening streak was accurate. It answered another question.`,
      ], list: [
        `**Show the week:** “4 evenings this week”, and nothing to lose.`,
        `**Show what is being said:** “12 sentences said, 2 calls worked on”.`,
        `**A pause without loss:** ill, travelling, with family. The pile waits, and is spread out afterwards.`,
        `**One reminder a day at most,** at the time the learner has chosen, and none during a pause.`,
        `**No public ranking** among colleagues.`,
      ], after: [
        `A reminder that makes people feel guilty may be switched off in the phone’s settings, and the useful messages with it. Choosing the channel is covered in [notifications](${L.notif}).`,
      ] },
      { heading: 'Offline, on an old phone', body: [
        `The week’s lessons are downloaded once. The recordings leave later, when the connection is back.`,
      ], list: [
        `**The size of the audio, computed for the example:** 24 sentences × 2 versions × 4 seconds = 192 seconds. At 32 kbit/s, that makes 768 kB for the six families.`,
        `**The screen says what is waiting:** “6 recordings to send”.`,
        `**The teacher sees the difference** between “not done” and “not received yet”.`,
        `**The application is tested on an old phone,** a learner’s, not the developer’s.`,
      ], after: [
        `Voice is light; videos and large pictures are what weigh. How delayed sending works is described in [the offline app](${L.horsligne}).`,
      ] },
      { heading: 'The microphone and the app stores', body: [
        `On an iPhone, the application must supply [a sentence that says why it is asking for the microphone](${L.micj}). On Android too, it must obtain permission before recording.`,
      ], list: [
        `**The sentence, for the example:** “The microphone records the sentences you say, so that you can listen to yourself and your teacher can hear you.”`,
        `**It must be true.** If the voice goes through an outside service, it says so.`,
        `**It appears at the first sentence to say,** not when the application opens.`,
        `**Both stores ask you to declare** the data the application collects. Prepare the list with your technical team: voice, name, group, and what goes to a third party.`,
      ], after: [
        `No developer can promise that a store will accept an app. What a developer can show is the list of declarations, before submission.`,
      ] },
      { heading: 'One week filled in, for the example', body: [
        `A constructed learner, with three families ticked: greet, ask to repeat, transfer. That makes 12 sentences.`,
      ], list: [
        `**Group:** front desk, Monday group.`,
        `**Calls worked on:** call 1 (reaching shipping) and call 4 (a bad line).`,
        `**Evenings done:** Tuesday 22, Wednesday 23, Friday 25 and Saturday 26 December 2026.`,
        `**New sentences:** three per evening, 12 sentences in all.`,
        `**Sentences said aloud:** all 12.`,
        `**Recordings sent:** 6, of 10 seconds each, 1 minute in all.`,
        `**Listened to by the teacher:** Monday 28 December 2026.`,
        `**Call 1:** held without help.`,
        `**Call 4:** not yet. The learner asks the caller to repeat, then stops when the line is busy.`,
        `**Sentence for Monday:** “The line is busy, would you like to hold?”`,
        `**Teacher’s note:** “Call 1 is yours. We will act out call 4 together.”`,
      ], after: [
        `No line mentions a streak, a score or a rank. A teacher covering for a colleague reads this sheet and knows what to do in the first ten minutes.`,
      ] },
      { heading: 'The same sheet, empty, to copy', body: [
        `One per learner and per week. A sheet of paper is enough to start.`,
      ], list: [
        `**Learner, group:** …`,
        `**Calls worked on:** …`,
        `**Evenings done:** …`,
        `**New sentences:** …`,
        `**Sentences said aloud:** …`,
        `**Recordings sent, length:** …`,
        `**Listened to on, by:** …`,
        `**Calls held without help:** …`,
        `**Calls not held yet, and where they stop:** …`,
        `**Not listened to:** …`,
        `**Sentence for the next class:** …`,
        `**Teacher’s note:** …`,
      ], after: [
        `These twelve lines already look like your database. A line that stays empty for a whole month may not belong in the application.`,
      ] },
      { heading: 'A first version: one group, one job', body: [
        `One group, one job, 8 calls, 24 sentences, a one-month trial.`,
      ], list: [
        `**In:** the sentence cards with their two recordings, the lesson in four actions, the reviews, delayed sending, the call of the week, the Monday screen.`,
        `**Out, for now:** the AI that plays the caller, the pronunciation assessment, the second job, the employer’s screen.`,
        `**A volunteer teacher,** with time set aside for listening.`,
        `**A notebook:** every sentence a learner asks for that is missing from the list.`,
      ], after: [
        `Write these four lines in [the specification](${L.cahier}) before you ask for a proposal. What is out goes in there too, so that nobody thinks it was forgotten.`,
      ] },
      { heading: 'Mistakes to avoid', body: [
        `Eight mistakes, and what prevents them.`,
      ], list: [
        `**Counting taps.** Count sentences said and calls held.`,
        `**Starting with 600 words.** Start with 24 sentences.`,
        `**Setting the evening by its first day.** Show the length in 30 days as well.`,
        `**Placing a learner with pictures.** An entry question is written or spoken.`,
        `**Sending everything to the teacher.** One call per person per week, drawn by the application.`,
        `**Letting the AI give the grade.** It plays the caller; the teacher judges.`,
        `**Showing mistakes to the employer.** The employer sees the calls held.`,
        `**Forgetting the variants.** A correct answer refused discourages faster than a hard lesson.`,
      ] },
      { heading: 'What to measure in the first month', body: [
        `These numbers are about the application and the list of sentences. They promise no level.`,
      ], list: [
        `**Calls held without help,** judged by the teacher, at the start and at the end of the month.`,
        `**Sentences asked for again:** the ones learners replay the most.`,
        `**The teacher’s minutes of listening** each Monday, to compare with the time set aside.`,
        `**Evenings done per week,** with no ranking.`,
        `**Correct answers refused,** reported by learners.`,
        `**Sentences missing from the list,** written in the notebook.`,
      ], after: [
        `And one thing to measure outside the application: over one week, how many calls in English did the front desk hand to a colleague for lack of a sentence? Write it down before you start.`,
      ] },
      { heading: 'Twelve sentences to put in the specification', body: [
        `Each one can be checked with a yes or a no.`,
      ], preOrdered: [
        `A person who taps the screen at random obtains no sentence marked “said” and no call marked “held”.`,
        `The application marks a sentence “said”; only a teacher marks a call “held”.`,
        `Each sentence carries a situation, two recordings, a translation into Arabic and into French, an author, a date and a status.`,
        `A sentence with draft status appears on no learner’s phone.`,
        `The setting for the number of new words shows tonight’s length and the length expected in 30 days.`,
        `After missed evenings, reviews are spread out; no screen shows a number of late reviews.`,
        `The placement questions require a written or spoken answer, and the teacher can move the learner in one action.`,
        `The call to record each week is drawn by the application and is not known in advance.`,
        `The Monday screen shows the minutes of listening before anything is opened, and the list of what has not been listened to.`,
        `Without a microphone or offline, the lesson can be done, and the screen says what is not recorded or not sent.`,
        `The employer sees the calls held, with no access to recordings or mistakes, and the learner is told so on the screen.`,
        `The school can export its sentences, its audio and its translations, and each learner’s recording has an erasure date.`,
      ] },
      { heading: 'Accepting it with a person who knows nothing', body: [
        `**The best test on this page:** give the phone to a person who speaks no English. Ask them to tap the screen at random for a whole evening. What result does the application show?`,
      ], list: [
        `**If the screen shows “learned” words,** you have found the scene again. Go back to the first of the twelve sentences.`,
        `**Say a correct sentence that is not in the list.** What happens?`,
        `**Say a sentence that has nothing to do with the call.** The screen must write “said”, never “well done, that is right”.`,
        `**Refuse the microphone,** then do the whole lesson.`,
        `**Cut the connection** in the middle of a lesson, restore it, and count the recordings received.`,
        `**Do nothing for three evenings,** then open the application and read the first sentence on the screen.`,
        `**Log in with the employer’s account,** and look for a voice. You must not find any.`,
      ], after: [
        `To organise the day and write down the results, see [the acceptance test document](${L.recette}).`,
      ] },
      { heading: 'Twelve situations: what the application does, what the person reads', body: [
        `For each case: the action, then the sentence on the screen.`,
      ], list: [
        `**The microphone is refused.** The exercise switches to writing. “Write the sentence. You will say it in class.”`,
        `**The room is noisy.** The recording waits. “There is noise. Try again closer to the phone, or later.”`,
        `**Three evenings missed.** The reviews are spread out. “Welcome back. Tonight: 10 minutes.”`,
        `**The answer is right, but not in the list.** It goes to the teacher. “Your sentence may be correct. The teacher will read it.”`,
        `**British or American spelling.** Both are accepted. “Correct. American English also writes ‘catalog’.”`,
        `**The learner knows more than their level.** Three lessons passed in a row trigger a suggestion. “Try lesson 30?”`,
        `**Two people on one phone.** Each has their own way in. “Who is starting?”`,
        `**No connection.** Everything stays on the phone. “6 recordings to send later.”`,
        `**A word is not understood.** A tap on the word gives the sound and the translation, and the sentence comes back sooner. “This sentence will come back tomorrow.”`,
        `**The learner leaves the company.** The employer’s access closes, and the erasure has a date. “Your recordings will be erased on 31 January.”`,
        `**The teacher is absent.** Recordings are received, and the listening date is shown. “Listening planned from 11 January.”`,
        `**A child in the family picks up the phone.** The adult removes the attempt. “Attempt removed. It does not count.”`,
      ], after: [
        `These sentences can be changed without a developer. Read them aloud to a tired person, in the evening: those are the real conditions.`,
      ] },
      { heading: 'Ten terms for talking with the technical team', body: [
        `One sentence for each.`,
      ], list: [
        `**Active recall:** searching for the answer in your memory before you see it.`,
        `**Spaced repetition:** reviewing something at moments that are further and further apart.`,
        `**Scheduler:** the part of the software that decides which word comes back on which evening.`,
        `**CEFR:** the Common European Framework of Reference for Languages, with its levels from A1 to C2.`,
        `**Locale:** a language and its country, such as en-GB for the English of the United Kingdom.`,
        `**Phoneme:** a sound that tells two words apart, such as [p] and [b].`,
        `**Speech recognition:** turning a voice into text.`,
        `**Item:** one question or sentence in the database, with its card.`,
        `**Bitrate:** the amount of data per second of audio; it decides the size of a file.`,
        `**Creative Commons:** a family of licences that allow a work to be reused under written conditions.`,
      ] },
      { heading: 'The best companies to create a learning app in Algeria', body: [
        `This page ranks nobody. Start from lists that show their sources, keep three names, and ask each of them the same questions.`,
      ], list: [
        `[App development companies in Algeria, compared](${L.topapp})`,
        `[Mobile app development companies](${L.entapp})`,
        `[Custom software development](${L.surmesure})`,
      ], after: [
        `These lists did not check these companies’ experience with language teaching. Six questions to ask all of them, ours included. **Ask for a screen or a document, not a promise.**`,
      ], ordered: [
        `**“What result does a person get by tapping the screen at random?”**`,
        `**“How many minutes does evening 40 last, with our settings?”**`,
        `**“How many minutes does the teacher listen for 24 learners?”**`,
        `**“Who can add a sentence and its recording, and how?”**`,
        `**“What does the employer see, and what stays hidden?”**`,
        `**“Can we leave with our sentences, our audio and our translations?”**`,
      ] },
      { heading: 'Symloop, and your eight calls', body: [
        `Symloop is a software company in Algiers and Sétif, with more than 100 projects delivered. It builds custom software, iOS and Android apps, web platforms, SaaS and AI systems, including private AI on the client’s servers or in Europe.`,
      ], list: [
        `**A written scope before starting.** The twelve sentences on this page can go into it as they are.`,
        `**A demo every two weeks.** Bring a person who speaks no English, and let them tap the screen at random.`,
        `**Code and accounts in the client’s name.** For any other rule, for example about the teachers’ voices, have it written into the scope.`,
        `**A rating of 5.0 on Clutch,** to be read at the source.`,
      ], after: [
        `Bring your eight calls, or the sheet of paper from next to the telephone. See [software development](${L.soft}) and [mobile apps](${L.mobile}), then [write to us](${L.contact}).`,
      ] },
      { heading: 'Twelve questions about an app to learn English', faq: [
        { q: 'Can you learn to speak with an app?', a: `An app to learn to speak English has to make people speak: a situation, an answer aloud, someone who listens. It trains you to say prepared sentences. Free conversation is worked on with a person. No app can promise a level or a duration.` },
        { q: 'What does it replace?', a: `The vocabulary notebook and the sorting on Monday. It replaces neither the teacher, who judges whether a call is held, nor the class, where you answer someone you cannot pause.` },
        { q: 'How many new words a day?', a: `Start from the time, not from a number of words. With the constructed rules on this page, 8 words per evening need 8 minutes on evening 40, and 12 words need 12. Do the calculation again with your own timings.` },
        { q: 'Does an AI correct well?', a: `Measure it. Write 20 wrong sentences on purpose and count the ones it approves. It is useful for playing the caller; the judgement stays with the teacher.` },
        { q: 'Does it work without internet?', a: `Yes, if it is built for that: lessons downloaded, recordings sent later. A conversation with an AI hosted on a server does need a connection.` },
        { q: 'iPhone and Android?', a: `Both, if your learners use both. Count their phones before deciding on the order, and look at the age of those phones too.` },
        { q: 'Can it be used for French, German or Spanish?', a: `Yes. A language learning app keeps the same mechanics: situations, sentences, audio, reviews, listening. The sentences, the traps and the voices are made again for each language, with a teacher of that language.` },
        { q: 'Can it give a level or a certificate?', a: `It can show a self-assessment or a teacher’s opinion, and say that it is one. That is not a certificate. For a recognised exam, contact the body that issues it.` },
        { q: 'What about children?', a: `That is a different screen, a different way of guiding and different rules. See [the educational app for children](${L.educ}).` },
        { q: 'Can a company follow its employees?', a: `It can see the calls the team can hold. We advise against showing it the recordings or the mistakes, and we suggest saying so on the learner’s screen. For your obligations, ask a qualified person.` },
        { q: 'Who owns the lessons?', a: `Whoever the contract says. Have it written for three things: the sentences, the teachers’ voices, and whatever comes from an open list with its licence. Ask for a full export as well.` },
        { q: 'Where do we begin?', a: `With a sheet of paper next to the telephone, for two weeks. Write down what the calls in English ask for. Keep eight, write the sentences, and record them with a teacher. You will then know whether you are missing an app.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'The application had counted evenings and taps. Nobody had asked it for a sentence.' },
      { after: 7, text: 'That sentence does not require you to have understood.' },
      { after: 14, text: '“Holds calls 1, 2 and 4 without help” tells you who can take the telephone.' },
    ],
    cta: { eyebrow: 'Your calls, your sentences, your Monday', title: 'Which eight calls does your front desk receive in English?', body: 'Send us that list, the number of learners, and the time a teacher can give to listening. No customer’s voice, no name. Symloop is a software company in Algiers and Sétif, with more than 100 projects delivered. Written scope before starting, a demo every two weeks, code and accounts in your name.' },
    related: { label: 'Read also', items: [
      { href: L.centre, kind: 'School', name: 'Training centre software: registrations, sessions, attendance' },
      { href: L.elearn, kind: 'Online courses', name: 'Creating an online training platform' },
      { href: L.traduc, kind: 'Languages', name: 'Translation app: voice, Darija, documents' },
      { href: L.langues, kind: 'Languages', name: 'One application in Arabic and French' },
      { href: L.horsligne, kind: 'In the field', name: 'Offline application and synchronisation' },
      { href: L.topapp, kind: 'Sourced list', name: 'App development companies' },
    ] },
  },
  ar: {
    kind: 'مدارس اللغات، والشركات، ومراكز التكوين، وأصحاب المشاريع · الجزائر · 2027',
    title: 'تطبيق تعلم الإنجليزية في الجزائر (2027): 90 مساءً متتالياً، ولا جملة واحدة على الهاتف',
    dek: 'عرض الكلمات وعدّ الأيام هو الجزء السريع. أما ما يحدد قيمة التطبيق فهو أمران: هل يُطلب من المتعلم أن يقول الجملة التي سيحتاج إليها؟ وهل يرى الأستاذ يوم الاثنين من لا يستطيع قولها بعد؟',
    publishedAt: 'جانفي 2027', readTime: '40 دقيقة قراءة', author: 'Symloop', about: ['تطبيق تعلم الإنجليزية', 'تطبيق تعلم اللغات', 'تطبيق الإنجليزية المهنية', 'تطبيق لتعلم التحدث بالإنجليزية', 'تطبيق مدرسة لغات', 'الإنجليزية على الهاتف', 'المراجعة المتباعدة', 'تطبيق هاتف في الجزائر'],
    intro: [
      `**تطبيق تعلم الإنجليزية الذي يعرض كلمات ويعدّ الأيام يُبنى بسرعة؛ أما ما يحدد قيمته فهو أن يُطلب من المتعلم إنتاج الجملة التي سيحتاج إليها.** والنصف الآخر من الجواب على مكتب الأستاذ: هل يرى يوم الاثنين من لا يستطيع قولها بعد؟`,
      `هذه الصفحة موجّهة إلى مدير مدرسة لغات، وإلى شركة تريد أن يجيب استقبالها أو فريق التصدير فيها باللغة الإنجليزية، وإلى مركز تكوين، وإلى صاحب مشروع لديه فكرة تطبيق. لا حاجة إلى أي معرفة بالبرمجة.`,
      `**هل تبحث عن تطبيق تثبّته هذا المساء؟** توجد تطبيقات لذلك، وهذه الصفحة لا ترتّب أياً منها. إنها تشرح كيف تطلب بناء تطبيق، وما الذي يجب التحقق منه فيه.`,
      `**الأمثلة مركّبة:** الشخص المكلف بالاستقبال، والشركة، والأمسيات التسعون، والكلمات الـ600، والفواصل الزمنية، والثواني، والمكالمات الثماني، والجمل الـ24، والدروس الـ64، والقسم المكوّن من 24 متعلماً. إنها تبيّن آلية ولا تصف أحداً. أما الحقيقي فهو ما نُقل عن الصفحات المذكورة، التي قُرئت في الأول من جانفي 2027، والحساب: فرصة من اثنتين، وفرصة من أربع، وباقٍ يُقسم إلى نصفين. وقد تتغير هذه الصفحات.`,
    ],
    sections: [
      { heading: 'تسعون مساءً، ثم مكالمة', body: [
        `المشهد مركّب من أجل المثال. الشخص المكلف بالاستقبال في شركة يفتح تطبيقاً للإنجليزية كل مساء، لمدة عشر دقائق.`,
      ], preOrdered: [
        `**90 مساءً، دون تفويت مساء واحد.** أي 15 ساعة.`,
        `**في كل مساء 60 سؤالاً، والحركة نفسها دائماً:** كلمة، وأربع صور، ولمسة واحدة.`,
        `**في نهاية الأمسيات التسعين:** 5400 إجابة، و600 كلمة عليها علامة «محفوظة»، ولا جملة واحدة قيلت بصوت مسموع.`,
        `**في اليوم 91 يرن الهاتف:** «Good morning, could you put me through to shipping, please»، أي: صباح الخير، هل يمكنك تحويلي إلى قسم الشحن، من فضلك؟`,
        `**الشخص يعرف كلمة «morning» ويعرف كلمة «shipping».** الكلمتان ضمن الكلمات الـ600. لكن ليست لديه أي جملة يجيب بها، فيعطي الهاتف لزميل.`,
      ], after: [
        `**لم يتكاسل أحد، ولم يتعطل شيء.** كان التطبيق قد عدّ الأمسيات واللمسات، ولم يطلب منه أحد جملة.`,
        `هذا هو التطبيق المركّب في مشهدنا. لا تقول هذه الصفحة إن تطبيقاً موجوداً يتصرف هكذا، بل تعطيك ما تتحقق به من ذلك.`,
      ] },
      { heading: 'الجواب القصير في تسعة قرارات', body: [
        `كل قرار منها مشروح أدناه.`,
      ], list: [
        `**التعرف على كلمة وإنتاج جملة تمرينان مختلفان.** على التطبيق أن يطلب الثاني.`,
        `**سلسلة الأمسيات المتتالية تقيس الحضور،** لا الإنجليزية.`,
        `**البداية من المكالمات التي تصل فعلاً،** لا من قائمة حيوانات.`,
        `**الجملة التي تُتعلم مبكراً هي التي تطلب الإعادة.** في مثالنا تحتاج إليها ست مكالمات من أصل ثمانٍ.`,
        `**كلمات هذا المساء هي مراجعات الشهر المقبل.** يجب أن يتسع المساء لكومتها.`,
        `**ستة أسئلة جيدة تكفي لاقتراح نقطة بداية،** ثم يؤكدها أستاذ.`,
        `**يقرأ الأستاذ يوم الاثنين، في دقائق قليلة،** من لا يستطيع إكمال مكالمة بعد.`,
        `**اللكنة ليست خطأ.** الهدف أن يُفهم الكلام.`,
        `**مساء من المرض لا يُضيع شيئاً.**`,
      ], after: [
        `**ما لا تتناوله هذه الصفحة.** بيع الدروس ومنح شهادة: [منصة التكوين عبر الإنترنت](${L.elearn}). التسجيلات الإدارية والدورات والمدفوعات: [برنامج مركز التكوين](${L.centre}). دروس البكالوريا: [منصة دروس الدعم](${L.soutien}). لعبة الأسئلة في قاعة: [المسابقة عبر الإنترنت](${L.quiz}). الامتحانات وبنوك الأسئلة: [منصة الامتحانات](${L.examen}). ترجمة محادثة بدل تعلمها: [تطبيق الترجمة](${L.traduc}).`,
      ] },
      { heading: 'هل يجب بناء تطبيق؟ ثلاث حالات بصراحة', body: [
        `حالة واحدة فقط من الحالات الثلاث تستدعي التطوير.`,
      ], preOrdered: [
        `**شخص واحد يريد أن يتعلم.** تطبيق موجود، أو أستاذ، أو الاثنان معاً. لا شيء يُبنى هنا.`,
        `**مدرسة طريقتها كتاب.** ابدأ بمجلد مشترك فيه جمل سجّلها أساتذتك، وجدول مواعيد لكل فوج. هذا يكفي لمعرفة هل يستعملها المتعلمون.`,
        `**تطبيقك الخاص.** له ما يبرره حين تكون لك طريقتك، ومكالماتك ومهنك، وعدة أفواج، وتريد أن ترى من يستطيع قول ماذا.`,
      ], after: [
        `قبل الحالة الثالثة، عش شهراً مع الثانية. دوّن الجمل التي يطلبها المتعلمون من جديد، والجمل التي لا يجدونها، والوقت الذي يقضيه الأستاذ في الاستماع. ستكون هذه القوائم الثلاث بداية دفتر الشروط.`,
      ] },
      { heading: 'ماذا يطلب التمرين حقاً؟', body: [
        `هذا هو السؤال الرئيسي. لنأخذ مساءً من 60 سؤالاً، مثل مساء المشهد، وشخصاً لا يعرف **شيئاً** ويجيب عشوائياً. كم نقطة يعطيه التطبيق في المتوسط، وكم إجابة قالها؟ اختر التمرين.`,
      ], visual: 'hasard', after: [
        `**لمس الصورة الصحيحة من صورتين:** فرصة من اثنتين، أي 30 نقطة من 60. **ومن أربع صور:** فرصة من أربع، أي **15 نقطة من 60 دون معرفة أي كلمة**. ولا تُقال أي إجابة.`,
        `**كتابة الكلمة:** لا نقطة. لا يقع أحد على كلمة بالمصادفة، فيعرف التطبيق معرفة أفضل ما هو محفوظ. لكن الصوت لم يُستعمل بعد.`,
        `**قول الجملة وتسجيلها:** لا نقطة، فالتطبيق لا يمنح أي نقطة، و60 إجابة منطوقة. بمعدل خمس ثوانٍ لكل إجابة، يحتاج الأستاذ إلى خمس دقائق من الاستماع لشخص واحد ومساء واحد. هذه هي الكلفة الحقيقية للتمرين، وهي سبب اختيار ما يستمع إليه الأستاذ.`,
        `**المساء الجيد يمزج الحركات.** لمس صورة لاكتشاف كلمة، ثم كتابتها لاستحضارها، ثم قولها داخل جملة. الحركة الأخيرة هي المهمة: إذا توقف التمرين عند الأولى، فستبقى لدى الشخص المكلف بالاستقبال 600 كلمة ولا جملة واحدة.`,
      ] },
      { heading: 'ماذا يقول البحث عن عبارة «أعرفها»؟', body: [
        `دراستان قُرئت صفحتاهما في الأول من جانفي 2027. أُجريتا مع طلبة في المختبر، لا مع متعلميك.`,
      ], list: [
        `**كاربيك ورودجر، مجلة Science، سنة 2008،** عن [تعلم مفردات لغة أجنبية](${L.karp}): بعد حفظ الكلمات، لم يكن لتكرار دراستها أي أثر في التذكر المؤجل، بينما كان لتكرار الاختبار أثر إيجابي كبير. ولم تكن توقعات الطلبة مرتبطة بنتائجهم.`,
        `**رودجر وكاربيك، سنة 2006،** عن [نصوص مطلوب تذكرها](${L.roed}): بعد خمس دقائق أعطت إعادة الدراسة نتيجة أفضل؛ وبعد يومين وبعد أسبوع، احتفظ من خضعوا للاختبار بقدر أكبر بوضوح.`,
      ], after: [
        `**ما نستخلصه نحن للشاشة:** زر «أعرفها» ليس قياساً. يخفي التطبيق الإجابة، ويطلب إنتاجها، ثم يعرضها. والترتيب مهم: البحث أولاً، ثم الرؤية.`,
      ] },
      { heading: 'كلمات هذا المساء هي كومة الشهر المقبل', body: [
        `الكلمة التي حُفظت تعود. في مثالنا تعود بعد يوم واحد، ثم بعد ثلاثة أيام، وسبعة أيام، و14 يوماً، و30 يوماً. تستغرق كل مراجعة ثماني ثوانٍ، وكل كلمة جديدة 20 ثانية، ومدة المساء عشر دقائق. وابتداءً من المساء 31، تكلّف كل كلمة جديدة تضاف إلى المساء خمس مراجعات في كل مساء. غيّر عدد الكلمات.`,
      ], visual: 'pile', after: [
        `**مع ثماني كلمات جديدة،** يدوم المساء الأول دقيقتين و40 ثانية، ويتطلب المساء الأربعون 40 مراجعة، أي ثماني دقائق: المساء يتسع لها. **ومع 12 كلمة،** يدوم المساء الأول أربع دقائق، ويحتاج المساء الأربعون إلى 12 دقيقة: أي دقيقتان زائدتان. **ومع 20 كلمة،** يضم المساء الأربعون 100 مراجعة ويدوم 20 دقيقة.`,
        `**المساء الأول مضلِّل.** مع 20 كلمة لا يدوم إلا ست دقائق و40 ثانية. لذلك يجب أن تعرض شاشة الإعداد مدتين جنباً إلى جنب: هذا المساء، وبعد 30 يوماً.`,
        `**هذه الفواصل مثال فقط.** المُجدوِل الحقيقي يكيّفها مع كل شخص. والمساء الفائت يضاف إلى الكومة، فيوزّع التطبيق المراجعات على الأمسيات التالية، ولا يعرض أبداً عبارة «180 مراجعة متأخرة».`,
      ] },
      { heading: 'لا يوجد فاصل زمني مثالي', body: [
        `المراجعة لاحقاً بدل المراجعة فوراً: عملان بحثيان يتناولان ذلك، قُرئا في الأول من جانفي 2027.`,
      ], list: [
        `**سيبيدا وزملاؤه، سنة 2006:** [تجميع لـ839 تقييماً من 317 تجربة](${L.cep6}). الفاصل بين جلستين الذي يعطي أفضل تذكر يزداد كلما أردنا التذكر مدة أطول.`,
        `**سيبيدا وزملاؤه، سنة 2008:** [أكثر من 1350 شخصاً تعلموا معلومات](${L.cep8})، وراجعوها بعد فاصل وصل إلى ثلاثة أشهر ونصف، واختُبروا بعد مدة وصلت إلى سنة. وكان أفضل فاصل يزداد مع تأخر موعد الاختبار.`,
      ], after: [
        `**ما يعنيه ذلك لمشروعك:** لا تخترع معادلة. توجد برامج جدولة مفتوحة. فمثلاً [FSRS](${L.fsrs}) منشور برخصة MIT، ويتكيف مع ذاكرة كل مستخدم، ويقبل مراجعة مبكرة أو متأخرة. يمكن لفريقك التقني أن ينطلق منه، ويحتفظ بوقته للمكالمات والجمل.`,
      ] },
      { heading: 'البداية من المكالمات، لا من قائمة حيوانات', body: [
        `يتلقى الاستقبال في المثال ثمانية أنواع من المكالمات بالإنجليزية. تحتاج كل مكالمة إلى مجموعتين من الجمل على الأقل. والمجموعات ست، في كل منها أربع جمل. وعبارة «the export manager» تعني مسؤول التصدير.`,
      ], list: [
        `**المكالمة الأولى، طلب قسم الشحن.** «Good morning, could you put me through to shipping, please»، أي: صباح الخير، هل يمكنك تحويلي إلى قسم الشحن، من فضلك؟ المجموعات: التحية، والتحويل.`,
        `**المكالمة الثانية، يوم زيارة.** «Hello, our visit is on Thursday at nine»، أي: مرحباً، زيارتنا يوم الخميس على الساعة التاسعة. المجموعات: التحية، وطلب الإعادة.`,
        `**المكالمة الثالثة، شخص غائب.** «Is the export manager there, please»، أي: هل مسؤول التصدير موجود، من فضلك؟ المجموعات: التحية، والإخبار بالغياب.`,
        `**المكالمة الرابعة، خط رديء.** «Shipping, please, I am calling from the road»، أي: قسم الشحن، من فضلك، أنا أتصل من الطريق. المجموعات: التحية، وطلب الإعادة، والتحويل.`,
        `**المكالمة الخامسة، زبون جديد.** «I am a new customer, could you send me your catalogue»، أي: أنا زبون جديد، هل يمكنكم إرسال الكتالوغ إليّ؟ المجموعات: التحية، وطلب الإعادة، والتهجئة.`,
        `**المكالمة السادسة، غياب ورسالة.** «Could you tell the export manager that I called»، أي: هل يمكنك إخبار مسؤول التصدير بأنني اتصلت؟ المجموعات: التحية، وطلب الإعادة، والإخبار بالغياب، وأخذ رسالة.`,
        `**المكالمة السابعة، رقم طلبية.** «I have a message about order four one seven»، أي: لديّ رسالة بخصوص الطلبية رقم 417. المجموعات: التحية، وطلب الإعادة، والتهجئة، وأخذ رسالة.`,
        `**المكالمة الثامنة، شاحنة تنتظر.** «The export manager was going to call me, and my truck is waiting»، أي: كان مسؤول التصدير سيتصل بي، وشاحنتي تنتظر. المجموعات الست كلها.`,
      ], visual: 'appels', after: [
        `**التحية وحدها:** أربع جمل، ولا مكالمة تصل إلى نهايتها. **مع طلب الإعادة:** ثماني جمل، ومكالمة واحدة. **ومع التحويل أيضاً:** 12 جملة، وثلاث مكالمات، منها مكالمة المشهد. **المجموعات الست:** 24 جملة، والمكالمات الثماني كلها.`,
        `**24 جملة مقابل 600 كلمة.** لم تكن كلمات المشهد بلا فائدة، بل كانت تنقصها جملة تدخل فيها.`,
        `**أزل «طلب الإعادة» حين تكون المجموعات الست مختارة:** تبقى مكالمتان من أصل ثمانٍ. التحية تفيد في كل المكالمات، لكن طلب الإعادة هو الذي يستدرك ما لم يُفهم. تلك الجملة لا تشترط أن تكون قد فهمت.`,
      ] },
      { heading: 'جمل المثال الـ24', body: [
        `الجمل مكتوبة بالإنجليزية البريطانية. الاسم «Example Tiles» مخترع، فضع اسم شركتك مكانه. وسيكيّف أستاذ هذه الجمل مع مهنتك.`,
      ], list: [
        `**التحية.** «Good morning, Example Tiles, how can I help you»: صباح الخير، شركة Example Tiles، كيف يمكنني مساعدتك؟`,
        `**التحية.** «You are through to the front desk»: أنت على الخط مع الاستقبال.`,
        `**التحية.** «Who is calling, please»: من المتصل، من فضلك؟`,
        `**التحية.** «May I ask what it is about»: هل لي أن أسأل عن الموضوع؟`,
        `**طلب الإعادة.** «Sorry, could you say that again, please»: عذراً، هل يمكنك إعادة ما قلت، من فضلك؟`,
        `**طلب الإعادة.** «Could you speak more slowly, please»: هل يمكنك التكلم ببطء أكثر، من فضلك؟`,
        `**طلب الإعادة.** «Did you say Tuesday or Thursday»: هل قلت الثلاثاء أم الخميس؟`,
        `**طلب الإعادة.** «One moment, I am writing it down»: لحظة، أنا أدوّن ذلك.`,
        `**التهجئة.** «Could you spell your name, please»: هل يمكنك تهجئة اسمك، من فضلك؟`,
        `**التهجئة.** «Is that B for Bravo or P for Papa»: هل هو الحرف الأول من Bravo أم الحرف الأول من Papa؟`,
        `**التهجئة.** «What number can we call you back on»: على أي رقم يمكننا معاودة الاتصال بك؟`,
        `**التهجئة.** «Let me read the number back to you»: سأعيد قراءة الرقم عليك.`,
        `**الإخبار بالغياب.** «I am afraid the export manager is out today»: للأسف، مسؤول التصدير غائب اليوم.`,
        `**الإخبار بالغياب.** «The export manager is in a meeting until eleven»: مسؤول التصدير في اجتماع حتى الحادية عشرة.`,
        `**الإخبار بالغياب.** «The export manager will be back on Monday»: سيعود مسؤول التصدير يوم الاثنين.`,
        `**الإخبار بالغياب.** «Would you like to call back later»: هل تود معاودة الاتصال لاحقاً؟`,
        `**أخذ رسالة.** «Can I take a message»: هل تريد ترك رسالة؟`,
        `**أخذ رسالة.** «Who is the message for»: لمن الرسالة؟`,
        `**أخذ رسالة.** «I will pass on your message this morning»: سأبلّغ رسالتك هذا الصباح.`,
        `**أخذ رسالة.** «Someone will call you back before noon»: سيعاود أحدنا الاتصال بك قبل منتصف النهار.`,
        `**التحويل.** «Could you hold the line, please»: هل يمكنك البقاء على الخط، من فضلك؟`,
        `**التحويل.** «I am putting you through to shipping»: سأحوّلك إلى قسم الشحن.`,
        `**التحويل.** «The line is busy, would you like to hold»: الخط مشغول، هل تود الانتظار؟`,
        `**التحويل.** «Thank you for calling, goodbye»: شكراً على اتصالك، مع السلامة.`,
      ], after: [
        `**في الجملة أماكن فارغة.** كلمة «shipping» تصبح «sales»، وكلمة «Monday» تصبح «Sunday». يغيّر التمرين الكلمة ويُبقي الجملة، فيظهر هل يعرف المتعلم الجملة أم صوتها فقط.`,
      ] },
      { heading: 'كيف تجمع مكالماتك أنت؟', body: [
        `مكالماتك الثماني ليست مكالماتنا. للعثور عليها يلزم أسبوعان وورقة بجانب الهاتف.`,
      ], preOrdered: [
        `**أخبر الفريق،** واطلب موافقته. نحن ندوّن الطلبات ولا نراقب أحداً.`,
        `**عند كل مكالمة بالإنجليزية، ثلاث ملاحظات قصيرة:** ماذا أراد المتصل، وأين حدث التعثر، ومن تولى المكالمة.`,
        `**بعد أسبوعين، اجمع المتشابه.** احتفظ بالطلبات الثمانية الأكثر تكراراً.`,
        `**اكتب الجملة الأولى من كل مكالمة** كما يقولها زبون، مع أستاذ.`,
        `**اكتب الجواب الذي تريد سماعه،** ثم قسّمه إلى مجموعات.`,
      ], after: [
        `**لا تسجّل صوت زبون دون أن تطلب منه ذلك.** تكفي الملاحظات لهذا العمل، وسيؤدي أساتذتك الأصوات بعد ذلك.`,
      ] },
      { heading: 'قوائم كلمات وجمل جاهزة: ما الذي يمكنك أخذه؟', body: [
        `ينشر باحثون ومتطوعون قوائم مفتوحة. تساعد هذه القوائم على اختيار ترتيب، ولا تحل محل مكالماتك. قُرئت الصفحات في الأول من جانفي 2027.`,
      ], list: [
        `**قائمة New General Service List** تضم [2809 كلمات](${L.ngsl}). وهي تغطي، حسب أصحابها، 92% في المتوسط من أغلب نصوص الإنجليزية العامة.`,
        `**قائمة Business Service List** تضيف [1700 كلمة](${L.bsl}). ومع القائمة الأولى تصل التغطية، حسب المصدر نفسه، إلى 97% من أغلب نصوص الأعمال العامة.`,
        `**رخصة القائمتين** هي المشاع الإبداعي، نَسب المصنَّف والترخيص بالمثل، الإصدار 4.0. قبل وضعهما في منتج، تحقق من نقطتين: كيف يُذكر أصحابهما، وماذا يترتب على قائمة عدّلتها.`,
        `**موقع Tatoeba** يجمع جملاً وترجماتها. جمله المكتوبة منشورة افتراضياً برخصة [المشاع الإبداعي CC BY 2.0 FR، مع وجوب ذكر اسم صاحب الجملة](${L.tatoeba})؛ وقد تكون للأصوات رخص أخرى.`,
        `**ما يكتبه أساتذتك ويسجلونه** لا يخضع لأي من هذه الرخص. اطلب أن يُكتب في الاتفاق معهم ما يحق للمدرسة أن تفعله به.`,
      ], after: [
        `هذا ليس رأياً قانونياً: اعرض الرخصة على شخص مؤهل قبل أي بيع.`,
        `**تغطية نص ليست إجابة عن مكالمة.** كان الشخص في المشهد يعرف كلمات السؤال. ونسبة الكلمات المعروفة لا تقول شيئاً عن الجملة التي يجب أن تُقال.`,
      ] },
      { heading: 'بطاقة جملة', body: [
        `الدرس حزمة صغيرة من الجمل، ولكل جملة بطاقتها. إليك بطاقة مملوءة من أجل المثال.`,
      ], list: [
        `**الموقف:** خط قسم الشحن مشغول.`,
        `**الجملة:** «The line is busy, would you like to hold».`,
        `**المجموعة:** التحويل.`,
        `**صوت بطيء وصوت عادي:** تسجيلان أنجزهما شخص.`,
        `**صاحب الصوت:** أستاذ فوج الاثنين، بموافقة مكتوبة منه.`,
        `**الترجمة إلى الفرنسية:** يكتبها شخص، لا أداة وحدها.`,
        `**الترجمة إلى العربية:** الخط مشغول، هل تود الانتظار؟`,
        `**فخ لمن يتكلم الفرنسية:** كلمة «busy» تُنطق «بيزي»، لا كما تُكتب.`,
        `**فخ لمن يتكلم العربية:** كلمة «hold» تعني هنا «الانتظار»، أما ترجمتها الحرفية فهي «الإمساك».`,
        `**إجابات أخرى مقبولة:** «The line is engaged, can you hold».`,
        `**التاريخ والحالة:** 14 ديسمبر 2026، معتمدة.`,
      ], after: [
        `**لا تصل المسودة أبداً إلى هاتف متعلم.** الاعتماد خطوة لها اسم وتاريخ.`,
        `الدارجة والعربية والفرنسية والقبائلية: ليست للمتعلمين كلهم العادات اللغوية نفسها. تظهر الشروح باللغة التي يختارها كل واحد، وتبقى الجمل بالإنجليزية. وعن اتجاهين للكتابة في شاشة واحدة، اطّلع على [التطبيق بالعربية والفرنسية](${L.langues}).`,
      ] },
      { heading: 'ثلاثة فخاخ توضع في البطاقات', body: [
        `ثلاثة أمثلة يمكن التحقق منها في قاموس. الغرض منها التنبيه، لا الضحك.`,
      ], list: [
        `**كلمة «actually» لا تعني «actuellement» الفرنسية.** معناها «في الواقع». أما «حالياً» فتقابلها بالإنجليزية كلمة «currently».`,
        `**كلمة «library» لا تعني «librairie» الفرنسية.** معناها «مكتبة للمطالعة والإعارة»، أما محل بيع الكتب فهو «bookshop».`,
        `**كلمتا «parking» و«barking».** ليس في العربية الفصحى صوت مستقل للحرف P يميّزه عن صوت الباء. وكلمة «barking» تعني «النباح». يُسمع التمرين الكلمتين، ثم يطلب قولهما.`,
      ], after: [
        `**تشرح البطاقة الفخ مرة واحدة، في الوقت المناسب.** وهي لا تلصق صفة بأحد. تكفي عبارة «استمع إلى الفرق».`,
      ] },
      { heading: 'من أين يبدأ هذا الشخص؟', body: [
        `اختبار دخول من 60 سؤالاً يُتعب الشخص قبل الدرس الأول. لنتخيل 64 درساً مركّباً، مرتبة من الأسهل إلى الأصعب. السؤال الموضوع في الوسط يقسم ما بقي إلى نصفين. أضف أسئلة.`,
      ], visual: 'placement', after: [
        `**بعد سؤال واحد يبقى 32 درساً.** وبعد سؤالين 16 درساً، وبعد ثلاثة أسئلة ثمانية دروس، ثم أربعة، ثم درسان، ثم درس واحد. ستة أسئلة في مواضعها الصحيحة تدل على درس واحد من أصل 64.`,
        `**هذا الحساب صحيح إذا كانت كل إجابة موثوقة.** لمسة محظوظة واحدة ترسل الشخص إلى النصف الخاطئ. ثلاث قواعد تقلل هذا الخطر:`,
      ], ordered: [
        `**الإجابات مكتوبة أو منطوقة،** ولا تكون أبداً لمساً لصورة.`,
        `**الإجابة الحاسمة تُطلب مرتين،** بجملتين مختلفتين.`,
        `**ينقل الأستاذ المتعلم بخطوة واحدة،** ولا يعترض التطبيق.`,
      ] },
      { heading: 'كتابة «A2» على الشاشة', body: [
        `يصف الإطار الأوروبي المرجعي المشترك للغات ما يستطيع الشخص فعله، من المستوى A1 إلى المستوى C2. وينشر موقع Europass [جداول للتقييم الذاتي](${L.europass}). وفي التفاعل الشفهي عند المستوى A2، يقول الجدول من بين ما يقول: «I can handle very short social exchanges»، أي: أستطيع تدبّر تبادلات اجتماعية قصيرة جداً.`,
      ], list: [
        `**ما يمكن أن يعرضه التطبيق:** «حسب إجاباتك: المستوى A2. تقييم ذاتي.»`,
        `**ما يمكن أن يضيفه الأستاذ:** «رأي الأستاذ، 28 ديسمبر 2026.»`,
        `**ما ليس عليه أي منهما:** شهادة. تقول الشاشة ذلك بجانب المستوى.`,
      ], after: [
        `في الشركة، لا يساعد الرمز «A2» كثيراً على تنظيم الاستقبال. أما عبارة «يكمل المكالمات الأولى والثانية والرابعة دون مساعدة» فتبيّن من يمكن أن يتولى الهاتف.`,
      ] },
      { heading: 'الدرس في أربع خطوات', body: [
        `عشر دقائق، على هاتف، بعد يوم عمل.`,
      ], preOrdered: [
        `**الاستماع.** يتكلم المتصل، ويبقى النص مخفياً، ويظهره زر عند الحاجة.`,
        `**الإجابة بصوت مسموع،** قبل رؤية الجملة الصحيحة.`,
        `**الاستماع إلى النفس، ثم إلى النموذج.** الزران متجاوران.`,
        `**الإعادة،** أو الانتقال إلى ما يلي. المتعلم هو من يختار.`,
      ], after: [
        `**يكتب التطبيق «قيلت»، لا «صحيحة».** إنه يعرف أن صوتاً سُجل. أما القول إن المكالمة مكتملة فيعود إلى الأستاذ.`,
        `ما مصير الصوت المسجّل، ومن يستطيع سماعه، ومتى يُحذف؟ هذه الأسئلة مشروحة في [تطبيق التخاطب](${L.ortho})، حيث يستمع مختص أيضاً إلى تسجيلات.`,
      ] },
      { heading: 'ماذا تقيس خدمة تقييم النطق؟', body: [
        `تستطيع خدمة أن تستمع إلى جملة مقروءة وتعيد أرقاماً. تصف وثائق Microsoft [تقييماً للنطق](${L.mspron}). إليك ما يقيسه، حسب الصفحة التي قُرئت في الأول من جانفي 2027.`,
      ], list: [
        `**الدقة:** مدى قرب الأصوات من أصوات متحدث أصلي، على مستوى صوت أو كلمة أو النص كله.`,
        `**الطلاقة:** مدى شبه فترات الصمت بين الكلمات بما عند متحدث أصلي.`,
        `**الاكتمال:** نسبة ما نُطق من كلمات النص المرجعي.`,
        `**اللغات:** تذكر صفحة اللغات [33 إعداداً من إعدادات اللغة والبلد لهذا التقييم](${L.msloc})، منها الإنجليزية البريطانية والإنجليزية الأمريكية.`,
      ], after: [
        `**مفيد للدلالة على كلمة تحتاج إلى عمل.** وغير كافٍ للحكم بأن الشخص مفهوم: القرب من متحدث أصلي شيء، وأن يُفهم الشخص على الهاتف شيء آخر.`,
        `**جرّبه بأصوات من هنا** قبل شرائه: عشرة أشخاص، والجمل العشر نفسها، وأستاذ يقول من جهته أي الجمل واضحة. ثم قارن. واترك دائماً طريقاً دون ميكروفون: كتابة الجملة، ثم قولها في القسم.`,
      ] },
      { heading: 'لكنة سطيف ولكنة تيزي وزو', body: [
        `لكنة شخص من سطيف أو من تيزي وزو ليست خطأ. ما يحتاج إليه الزبون على الهاتف هو أن يفهم اليوم والاسم والرقم.`,
      ], list: [
        `**ما يُصحَّح:** كل ما يغيّر المعنى. إذا سُمع «Tuesday» بدل «Thursday» تغيّر موعد الزيارة.`,
        `**ما يُترك كما هو:** كل ما يُسمع ويُفهم.`,
        `**في الأصوات النموذجية:** عدة لكنات، منها صوت شخص من هنا يتكلم الإنجليزية جيداً. فلن يكون للمتصل الحقيقي دائماً صوت الأستاذ.`,
      ], after: [
        `لا توجد شاشة تقارن المتعلم بـ«متحدث أصلي». تقول الشاشة: «اليوم مسموع بوضوح. أعد قول الرقم.»`,
      ] },
      { heading: 'تمثيل المكالمة مع الذكاء الاصطناعي', body: [
        `لتعلم الإنجليزية بالذكاء الاصطناعي استعمال واضح هنا: أن يؤدي دور المتصل. يتبع سيناريو كتبته أنت، بجملك، كتابةً أو صوتاً.`,
      ], list: [
        `**السيناريو ثابت:** من يتصل، وماذا يريد، وما الذي يرضيه، ومتى ينهي المكالمة.`,
        `**الحدود مكتوبة مسبقاً:** ثمانية تبادلات على الأكثر، ولا موضوع خارج المكالمة، ولا أسئلة شخصية.`,
        `**يستطيع الأستاذ قراءة المحادثة،** ويعرف المتعلم ذلك قبل أن يبدأ.`,
        `**الذكاء الاصطناعي لا يمنح نقاطاً.** فقد يمدح جملة خاطئة أو يخترع قاعدة نحوية.`,
      ], after: [
        `**التجربة الواجبة قبل فتحه للمتعلمين:** اكتب 20 جملة خاطئة عن قصد، وعُدّ كم جملة منها قُبلت. هذا العدد أنفع من عرض ناجح. وأعد التجربة كلما تغيّر النموذج.`,
        `عن هذا النوع من الأنظمة، اطّلع على [خدماتنا في الذكاء الاصطناعي](${L.ai}). وإذا كان يجب أن تبقى المحادثات على جهاز تملكه، فاطّلع على [الذكاء الاصطناعي الخاص على خوادمك](${L.deploy}).`,
      ] },
      { heading: 'ماذا يفتح الأستاذ يوم الاثنين؟', body: [
        `قسم مركّب من 24 متعلماً، خمسة منهم لا يستطيعون إكمال مكالمة بعد. ترك كل متعلم ستة تسجيلات خلال الأسبوع، مدة كل تسجيل عشر ثوانٍ. ووقت الأستاذ قبل الدرس قصير. اختر ما يفتحه.`,
      ], visual: 'lundi', after: [
        `**قائمة الأمسيات المتتالية:** 24 سطراً، دون أي استماع، ومتعلم واحد مكتشَف من الخمسة. وأطول سلسلة، وهي 90 مساءً، تعود إلى أحد الخمسة. إنه مشهد البداية كما يُرى من مكتب الأستاذ.`,
        `**قائمة الدقائق:** 24 سطراً، ومتعلمان مكتشَفان من الخمسة. **كل التسجيلات:** 144 تسجيلاً، أي ستة تسجيلات لكل متعلم من المتعلمين الـ24، و24 دقيقة، والخمسة كلهم مكتشَفون.`,
        `**مكالمة مسجَّلة لكل متعلم:** 24 تسجيلاً، **وأربع دقائق**، وأربعة مكتشَفون من الخمسة. كان الخامس قد حضّر تلك المكالمة بالذات.`,
        `**لهذا النقص حل.** يسحب التطبيق مكالمة الأسبوع لحظة التسجيل، ويغيّرها في الأسبوع التالي. ويذكر التقرير ما لم يُستمع إليه، حتى لا يظن أحد أن كل شيء قد سُمع.`,
      ] },
      { heading: 'من التقرير إلى درس الاثنين', body: [
        `الغرض من التقرير تحضير ساعة القسم. إذا بقي داخل التطبيق فلا فائدة منه.`,
      ], list: [
        `**الجمل الثلاث التي أخطأ فيها الفوج أكثر من غيرها** يبدأ بها الدرس.`,
        `**خمس دقائق لكل اثنين معاً:** واحد يتصل والآخر يجيب، ثم يتبادلان الدور.`,
        `**كلمة لكل متعلم انتبه إليه الأستاذ،** على انفراد، وليس أبداً أمام القسم.`,
        `**جملة يضيفها القسم:** مكالمة حقيقية من الأسبوع لم تكن القائمة تغطيها.`,
      ], after: [
        `مكان الأفواج والقاعات والحضور هو [برنامج مركز التكوين](${L.centre}). يأخذ التطبيق منه قائمة الأفواج، ولا يُدخل اسم كل متعلم إلا مرة واحدة.`,
      ] },
      { heading: 'حين تدفع الشركة ثمن التكوين', body: [
        `لتطبيق الإنجليزية المهنية قارئان: المتعلم وصاحب العمل. لا يحتاجان إلى الشيء نفسه، ويجب أن يعرف المتعلم ذلك من الشاشة الأولى.`,
      ], list: [
        `**يرى صاحب العمل:** المكالمات التي يستطيع الفريق إكمالها، والتي لا يكملها أحد بعد.`,
        `**لا يرى صاحب العمل:** التسجيلات، ولا الأخطاء، ولا أوقات الدخول.`,
        `**يقرأ المتعلم قبل أن يبدأ:** «يرى صاحب العمل المكالمات التي تكملها. ولا يستطيع سماع تسجيلاتك.»`,
        `**يرى الأستاذ** ما يلزمه للتدريس، ولأفواجه فقط.`,
      ], after: [
        `من يخشى أن يُحكم على صوته يتوقف عن التسجيل. هذا التقسيم اختيار في التصميم؛ أما واجباتك تجاه موظفيك فاستشر فيها شخصاً مؤهلاً. ولكي تُحترم هذه الحدود على الخادم أيضاً، اطّلع على [أمن التطبيقات](${L.secu}).`,
      ] },
      { heading: 'ماذا نعرض بدل الأمسيات المتتالية؟', body: [
        `كانت سلسلة الأمسيات التسعين صحيحة، لكنها كانت تجيب عن سؤال آخر.`,
      ], list: [
        `**عرض الأسبوع:** «أربع أمسيات هذا الأسبوع»، ولا شيء يضيع.`,
        `**عرض ما يُقال:** «12 جملة قيلت، ومكالمتان قيد العمل».`,
        `**توقف دون خسارة:** مرض، أو سفر، أو انشغال بالعائلة. تنتظر الكومة ثم تُوزّع.`,
        `**تذكير واحد في اليوم على الأكثر،** في الساعة التي يختارها المتعلم، ولا تذكير أثناء التوقف.`,
        `**لا ترتيب علنياً** بين الزملاء.`,
      ], after: [
        `التذكير الذي يُشعر بالذنب قد يُوقَف من إعدادات الهاتف، وتتوقف معه الرسائل المفيدة. واختيار القناة مشروح في [الإشعارات](${L.notif}).`,
      ] },
      { heading: 'دون اتصال، وعلى هاتف قديم', body: [
        `تُحمَّل دروس الأسبوع مرة واحدة، وتُرسل التسجيلات لاحقاً حين يعود الاتصال.`,
      ], list: [
        `**حجم الصوت، محسوباً من أجل المثال:** 24 جملة، لكل منها نسختان، مدة كل نسخة أربع ثوانٍ، أي 192 ثانية. وبمعدل 32 كيلوبت في الثانية يبلغ الحجم 768 كيلوبايت للمجموعات الست.`,
        `**تقول الشاشة ما الذي ينتظر:** «ستة تسجيلات في انتظار الإرسال».`,
        `**يرى الأستاذ الفرق** بين «لم يُنجز» و«لم يصل بعد».`,
        `**يُجرَّب التطبيق على هاتف قديم،** هاتف أحد المتعلمين، لا هاتف المطوّر.`,
      ], after: [
        `الصوت خفيف، أما ما يثقل فهو الفيديوهات والصور الكبيرة. وآلية الإرسال المؤجل موصوفة في [التطبيق دون اتصال](${L.horsligne}).`,
      ] },
      { heading: 'الميكروفون ومتاجر التطبيقات', body: [
        `على iPhone، يجب أن يقدّم التطبيق [جملة تقول لماذا يطلب الميكروفون](${L.micj}). وعلى Android أيضاً، يجب أن يحصل على الإذن قبل التسجيل.`,
      ], list: [
        `**الجملة، من أجل المثال:** «يسجّل الميكروفون الجمل التي تقولها، لكي تستمع إلى نفسك ويسمعك أستاذك.»`,
        `**يجب أن تكون صادقة.** إذا كان الصوت يمر بخدمة خارجية، فهي تذكر ذلك.`,
        `**تظهر عند أول جملة تُقال،** لا عند فتح التطبيق.`,
        `**يطلب المتجران التصريح** بالبيانات التي يجمعها التطبيق. حضّر القائمة مع فريقك التقني: الصوت، والاسم، والفوج، وما يُرسل إلى طرف آخر.`,
      ], after: [
        `لا يستطيع أي مطوّر أن يَعِد بقبول التطبيق في متجر. لكنه يستطيع أن يعرض قائمة التصريحات قبل الإيداع.`,
      ] },
      { heading: 'أسبوع مملوء من أجل المثال', body: [
        `متعلم في مثال مركّب، اختيرت له ثلاث مجموعات: التحية، وطلب الإعادة، والتحويل. أي 12 جملة.`,
      ], list: [
        `**الفوج:** الاستقبال، فوج الاثنين.`,
        `**المكالمات قيد التدريب:** الأولى (طلب قسم الشحن) والرابعة (خط رديء).`,
        `**الأمسيات المنجزة:** الثلاثاء 22، والأربعاء 23، والجمعة 25، والسبت 26 ديسمبر 2026.`,
        `**الجمل الجديدة:** ثلاث جمل كل مساء، أي 12 جملة.`,
        `**الجمل التي قيلت بصوت مسموع:** الجمل الـ12 كلها.`,
        `**التسجيلات المرسلة:** ستة تسجيلات، مدة كل منها عشر ثوانٍ، أي دقيقة واحدة.`,
        `**استمع إليها الأستاذ:** يوم الاثنين 28 ديسمبر 2026.`,
        `**المكالمة الأولى:** مكتملة دون مساعدة.`,
        `**المكالمة الرابعة:** ليس بعد. يطلب المتعلم الإعادة، ثم يتوقف حين يكون الخط مشغولاً.`,
        `**جملة يوم الاثنين:** «The line is busy, would you like to hold».`,
        `**كلمة الأستاذ:** «أتقنت المكالمة الأولى. سنمثّل المكالمة الرابعة معاً.»`,
      ], after: [
        `لا يتحدث أي سطر عن سلسلة أو نقاط أو ترتيب. الأستاذ الذي يعوّض زميله يقرأ هذه البطاقة ويعرف ماذا يفعل في الدقائق العشر الأولى.`,
      ] },
      { heading: 'البطاقة نفسها فارغة للنسخ', body: [
        `بطاقة لكل متعلم ولكل أسبوع. تكفي ورقة للبدء.`,
      ], list: [
        `**المتعلم والفوج:** …`,
        `**المكالمات قيد التدريب:** …`,
        `**الأمسيات المنجزة:** …`,
        `**الجمل الجديدة:** …`,
        `**الجمل التي قيلت بصوت مسموع:** …`,
        `**التسجيلات المرسلة ومدتها:** …`,
        `**تاريخ الاستماع، ومن استمع:** …`,
        `**المكالمات المكتملة دون مساعدة:** …`,
        `**المكالمات غير المكتملة بعد، وأين تتوقف:** …`,
        `**ما لم يُستمع إليه:** …`,
        `**جملة الدرس المقبل:** …`,
        `**كلمة الأستاذ:** …`,
      ], after: [
        `تشبه هذه الأسطر الاثنا عشر قاعدة بياناتك. والسطر الذي يبقى فارغاً شهراً كاملاً ربما لا مكان له في التطبيق.`,
      ] },
      { heading: 'نسخة أولى: فوج واحد ومهنة واحدة', body: [
        `فوج واحد، ومهنة واحدة، وثماني مكالمات، و24 جملة، وتجربة مدتها شهر.`,
      ], list: [
        `**داخل النسخة:** بطاقات الجمل بصوتيها، والدرس في أربع خطوات، والمراجعات، والإرسال المؤجل، ومكالمة الأسبوع، وشاشة الاثنين.`,
        `**خارجها الآن:** الذكاء الاصطناعي الذي يؤدي دور المتصل، وتقييم النطق، والمهنة الثانية، وشاشة صاحب العمل.`,
        `**أستاذ متطوع للتجربة،** له وقت مخصص للاستماع.`,
        `**دفتر:** كل جملة طلبها متعلم ولم تكن في القائمة.`,
      ], after: [
        `اكتب هذه الأسطر الأربعة في [دفتر الشروط](${L.cahier}) قبل أن تطلب عرضاً. واكتب فيه ما هو خارج النسخة أيضاً، حتى لا يظن أحد أنه نُسي.`,
      ] },
      { heading: 'أخطاء يجب تجنبها', body: [
        `ثمانية أخطاء، وما يجنّبك إياها.`,
      ], list: [
        `**عدّ اللمسات.** عُدّ الجمل التي قيلت والمكالمات المكتملة.`,
        `**البدء بـ600 كلمة.** ابدأ بـ24 جملة.`,
        `**ضبط المساء على اليوم الأول.** اعرض أيضاً المدة بعد 30 يوماً.`,
        `**تحديد مستوى المتعلم بالصور.** سؤال الدخول يُجاب عنه كتابةً أو نطقاً.`,
        `**إرسال كل شيء إلى الأستاذ.** مكالمة واحدة لكل شخص في الأسبوع، يسحبها التطبيق.`,
        `**ترك الحكم للذكاء الاصطناعي.** هو يؤدي دور المتصل، والأستاذ يحكم.`,
        `**عرض الأخطاء على صاحب العمل.** هو يرى المكالمات المكتملة.`,
        `**نسيان الصيغ البديلة.** رفض إجابة صحيحة يُحبط أسرع من درس صعب.`,
      ] },
      { heading: 'ماذا تقيس في الشهر الأول؟', body: [
        `هذه الأعداد تخص التطبيق وقائمة الجمل، ولا تَعِد بأي مستوى.`,
      ], list: [
        `**المكالمات المكتملة دون مساعدة،** بحكم الأستاذ، في بداية الشهر ونهايته.`,
        `**الجمل التي تُطلب من جديد:** ما يعيد المتعلمون سماعه أكثر من غيره.`,
        `**دقائق استماع الأستاذ** كل يوم اثنين، مقارنةً بالوقت المخصص.`,
        `**الأمسيات المنجزة في الأسبوع،** دون ترتيب.`,
        `**الإجابات الصحيحة التي رُفضت،** كما يبلّغ عنها المتعلمون.`,
        `**الجمل الغائبة عن القائمة،** كما كُتبت في الدفتر.`,
      ], after: [
        `وقياس خارج التطبيق: خلال أسبوع، كم مكالمة بالإنجليزية أعطاها الاستقبال لزميل بسبب غياب الجملة؟ دوّن العدد قبل أن تبدأ.`,
      ] },
      { heading: 'اثنتا عشرة جملة لدفتر الشروط', body: [
        `كل جملة منها يُتحقق منها بنعم أو لا.`,
      ], preOrdered: [
        `من يلمس الشاشة عشوائياً لا يحصل على أي جملة بحالة «قيلت» ولا على أي مكالمة بحالة «مكتملة».`,
        `يضع التطبيق على الجملة حالة «قيلت»، ولا يضع حالة «مكتملة» على مكالمة إلا أستاذ.`,
        `تحمل كل جملة موقفاً، وصوتين، وترجمة إلى العربية وأخرى إلى الفرنسية، واسم صاحبها، وتاريخاً، وحالة.`,
        `الجملة التي حالتها مسودة لا تظهر على هاتف أي متعلم.`,
        `يعرض إعداد عدد الكلمات الجديدة مدة هذا المساء والمدة المتوقعة بعد 30 يوماً.`,
        `بعد أمسيات فائتة تُوزّع المراجعات، ولا تعرض أي شاشة عدد مراجعات متأخرة.`,
        `تطلب أسئلة تحديد نقطة البداية إجابة مكتوبة أو منطوقة، ويستطيع الأستاذ نقل المتعلم بخطوة واحدة.`,
        `المكالمة التي تُسجل كل أسبوع يسحبها التطبيق، ولا تُعرف مسبقاً.`,
        `تعرض شاشة الاثنين دقائق الاستماع قبل الفتح، وقائمة ما لم يُستمع إليه.`,
        `دون ميكروفون أو دون اتصال يمكن إنجاز الدرس، وتقول الشاشة ما لم يُسجَّل أو لم يُرسَل.`,
        `يرى صاحب العمل المكالمات المكتملة، دون وصول إلى التسجيلات ولا إلى الأخطاء، ويُخبَر المتعلم بذلك على الشاشة.`,
        `تستطيع المدرسة تصدير جملها وأصواتها وترجماتها، ولكل تسجيل من تسجيلات المتعلمين تاريخ حذف.`,
      ] },
      { heading: 'استلام التطبيق مع شخص لا يعرف شيئاً', body: [
        `**أفضل تجربة في هذه الصفحة:** أعطِ الهاتف لشخص لا يتكلم الإنجليزية، واطلب منه أن يلمس الشاشة عشوائياً طوال مساء كامل. ما النتيجة التي يعرضها التطبيق؟`,
      ], list: [
        `**إذا عرضت الشاشة كلمات «محفوظة»،** فقد وجدت المشهد من جديد. ارجع إلى أول الجمل الاثنتي عشرة.`,
        `**قل جملة صحيحة ليست في القائمة.** ماذا يحدث؟`,
        `**قل جملة لا علاقة لها بالمكالمة.** يجب أن تكتب الشاشة «قيلت»، ولا تكتب أبداً «أحسنت، إجابة صحيحة».`,
        `**ارفض الميكروفون،** ثم أنجز الدرس كاملاً.`,
        `**اقطع الاتصال** في وسط الدرس، ثم أعده، وعُدّ التسجيلات التي وصلت.`,
        `**لا تفعل شيئاً طوال ثلاث أمسيات،** ثم افتح التطبيق واقرأ أول جملة تظهر.`,
        `**ادخل بحساب صاحب العمل،** وابحث عن صوت. يجب ألا تجد أي صوت.`,
      ], after: [
        `لتنظيم اليوم وتدوين النتائج، اطّلع على [دفتر اختبارات القبول](${L.recette}).`,
      ] },
      { heading: 'اثنتا عشرة حالة: ماذا يفعل التطبيق، وماذا يقرأ الشخص', body: [
        `لكل حالة: ما يحدث، ثم الجملة المعروضة.`,
      ], list: [
        `**رُفض الميكروفون.** يتحول التمرين إلى الكتابة. «اكتب الجملة. ستقولها في القسم.»`,
        `**الغرفة صاخبة.** ينتظر التسجيل. «يوجد ضجيج. حاول من مكان أقرب إلى الهاتف، أو لاحقاً.»`,
        `**فاتت ثلاث أمسيات.** تُوزّع المراجعات. «أهلاً بعودتك. هذا المساء: عشر دقائق.»`,
        `**الإجابة صحيحة لكنها غائبة عن القائمة.** تُرسل إلى الأستاذ. «قد تكون جملتك صحيحة. سيقرؤها الأستاذ.»`,
        `**إملاء بريطاني أو أمريكي.** كلاهما مقبول. «صحيح. تُكتب الكلمة أيضاً catalog في الإنجليزية الأمريكية.»`,
        `**المتعلم يعرف أكثر من مستواه.** ثلاثة دروس ناجحة متتالية تُظهر اقتراحاً. «هل تجرّب الدرس 30؟»`,
        `**شخصان على هاتف واحد.** لكل منهما مدخله. «من يبدأ؟»`,
        `**لا يوجد اتصال.** يبقى كل شيء على الهاتف. «ستة تسجيلات تُرسل لاحقاً.»`,
        `**كلمة غير مفهومة.** لمسة على الكلمة تعطي الصوت والترجمة، وتعود الجملة في وقت أقرب. «ستعود هذه الجملة غداً.»`,
        `**المتعلم يغادر الشركة.** يُغلق وصول صاحب العمل، ويُحدَّد تاريخ الحذف. «ستُحذف تسجيلاتك في 31 جانفي.»`,
        `**الأستاذ غائب.** تصل التسجيلات، ويظهر موعد الاستماع. «الاستماع ابتداءً من 11 جانفي.»`,
        `**طفل من العائلة يأخذ الهاتف.** يسحب الشخص البالغ المحاولة. «سُحبت المحاولة. لن تُحتسب.»`,
      ], after: [
        `تُعدَّل هذه الجمل دون مطوّر. اقرأها بصوت مسموع على شخص متعب في المساء: تلك هي الظروف الحقيقية.`,
      ] },
      { heading: 'عشرة مصطلحات للحديث مع الفريق التقني', body: [
        `جملة واحدة لكل مصطلح.`,
      ], list: [
        `**الاسترجاع النشط (active recall):** البحث عن الإجابة في الذاكرة قبل رؤيتها.`,
        `**المراجعة المتباعدة (spaced repetition):** مراجعة الشيء في أوقات يتزايد التباعد بينها.`,
        `**المُجدوِل (scheduler):** جزء البرنامج الذي يقرر أي كلمة تعود في أي مساء.`,
        `**الإطار الأوروبي (CEFR):** الإطار الأوروبي المرجعي المشترك للغات، بمستوياته من A1 إلى C2.`,
        `**إعداد اللغة والبلد (locale):** لغة وبلدها، مثل إنجليزية المملكة المتحدة.`,
        `**الفونيم (phoneme):** صوت يميّز كلمة عن أخرى، مثل السين والصاد في العربية.`,
        `**التعرف على الكلام (speech recognition):** تحويل صوت إلى نص.`,
        `**العنصر (item):** سؤال أو جملة في قاعدة البيانات، مع بطاقتها.`,
        `**معدل البت (bitrate):** كمية البيانات في كل ثانية من الصوت، وهو ما يحدد حجم الملف.`,
        `**المشاع الإبداعي (Creative Commons):** عائلة رخص تسمح بإعادة استعمال عمل وفق شروط مكتوبة.`,
      ] },
      { heading: 'أفضل الشركات لإنشاء تطبيق تعليمي في الجزائر', body: [
        `هذه الصفحة لا ترتّب أحداً. ابدأ من قوائم تذكر مصادرها، واحتفظ بثلاثة أسماء، واطرح على كل شركة الأسئلة نفسها.`,
      ], list: [
        `[مقارنة بين شركات تطوير التطبيقات في الجزائر](${L.topapp})`,
        `[شركات تطوير تطبيقات الهاتف](${L.entapp})`,
        `[تطوير البرمجيات حسب الطلب](${L.surmesure})`,
      ], after: [
        `لم تتحقق هذه القوائم من خبرة هذه الشركات في تعليم اللغات. إليك ستة أسئلة تطرحها عليها جميعاً، وعلينا أيضاً. **اطلب شاشة أو وثيقة، لا وعداً.**`,
      ], ordered: [
        `**«ما النتيجة التي يحصل عليها شخص يلمس الشاشة عشوائياً؟»**`,
        `**«كم دقيقة يدوم المساء الأربعون بإعداداتنا؟»**`,
        `**«كم دقيقة يستمع الأستاذ لقسم من 24 متعلماً؟»**`,
        `**«من يستطيع إضافة جملة وتسجيلها، وكيف؟»**`,
        `**«ماذا يرى صاحب العمل، وماذا لا يرى؟»**`,
        `**«هل يمكننا المغادرة بجملنا وأصواتنا وترجماتنا؟»**`,
      ] },
      { heading: 'Symloop ومكالماتك الثماني', body: [
        `Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. تبني برمجيات حسب الطلب، وتطبيقات iOS وAndroid، ومنصات ويب، وخدمات SaaS، وأنظمة ذكاء اصطناعي، ومنها الذكاء الاصطناعي الخاص على خوادم الزبون أو في أوروبا.`,
      ], list: [
        `**نطاق مكتوب قبل البدء.** يمكن إدراج الجمل الاثنتي عشرة الواردة في هذه الصفحة كما هي.`,
        `**عرض تجريبي كل أسبوعين.** احضره مع شخص لا يتكلم الإنجليزية، ودعه يلمس الشاشة عشوائياً.`,
        `**الشيفرة والحسابات باسم الزبون.** ولأي قاعدة أخرى، مثل ما يخص أصوات الأساتذة، اطلب كتابتها في النطاق.`,
        `**تقييم 5.0 على Clutch،** يُقرأ في مصدره.`,
      ], after: [
        `أحضر مكالماتك الثماني، أو الورقة الموضوعة بجانب الهاتف. اطّلع على [تطوير البرمجيات](${L.soft}) و[تطبيقات الهاتف](${L.mobile})، ثم [راسلنا](${L.contact}).`,
      ] },
      { heading: 'اثنا عشر سؤالاً عن تطبيق تعلم الإنجليزية', faq: [
        { q: 'هل يمكن تعلم التحدث بواسطة تطبيق؟', a: `التطبيق المخصص لتعلم التحدث بالإنجليزية يجب أن يدفع إلى الكلام: موقف، وإجابة بصوت مسموع، واستماع. إنه يدرّب على قول جمل محضّرة. أما المحادثة الحرة فيُعمل عليها مع شخص. ولا يستطيع أي تطبيق أن يَعِد بمستوى ولا بمدة.` },
        { q: 'ماذا يعوّض؟', a: `يعوّض دفتر المفردات وفرز يوم الاثنين. ولا يعوّض الأستاذ الذي يحكم هل اكتملت المكالمة، ولا الدرس الذي تجيب فيه شخصاً لا يمكن إيقافه مؤقتاً.` },
        { q: 'كم كلمة جديدة في اليوم؟', a: `انطلق من الوقت، لا من عدد الكلمات. حسب القواعد المركّبة في هذه الصفحة، تتطلب ثماني كلمات كل مساء ثماني دقائق في المساء الأربعين، وتتطلب 12 كلمة 12 دقيقة. أعد الحساب بمُددك أنت.` },
        { q: 'هل يصحّح الذكاء الاصطناعي جيداً؟', a: `قِس ذلك. اكتب 20 جملة خاطئة عن قصد وعُدّ ما يقبله منها. إنه مفيد لأداء دور المتصل، أما الحكم فيبقى للأستاذ.` },
        { q: 'هل يعمل دون إنترنت؟', a: `نعم، إذا بُني لذلك: دروس محمّلة، وتسجيلات تُرسل لاحقاً. أما المحادثة مع ذكاء اصطناعي موجود على خادم فتحتاج إلى اتصال.` },
        { q: 'هل يعمل على iPhone وAndroid؟', a: `على الاثنين، إذا كان متعلموك يستعملون الاثنين. أحصِ هواتفهم قبل أن تقرر الترتيب، وانظر إلى عمر هذه الهواتف أيضاً.` },
        { q: 'هل يصلح للفرنسية أو الألمانية أو الإسبانية؟', a: `نعم. يحتفظ تطبيق تعلم اللغات بالآلية نفسها: مواقف، وجمل، وأصوات، ومراجعات، واستماع. أما الجمل والفخاخ والأصوات فتُعدّ من جديد لكل لغة، مع أستاذ لتلك اللغة.` },
        { q: 'هل يمكنه منح مستوى أو شهادة؟', a: `يمكنه عرض تقييم ذاتي أو رأي أستاذ، مع ذكر ذلك. وهذا ليس شهادة. للحصول على امتحان معترف به، اتصل بالهيئة التي تمنحه.` },
        { q: 'وماذا عن الأطفال؟', a: `تلك شاشة أخرى، وطريقة توجيه أخرى، وقواعد أخرى. اطّلع على [التطبيق التعليمي للأطفال](${L.educ}).` },
        { q: 'هل تستطيع شركة متابعة موظفيها؟', a: `تستطيع أن ترى المكالمات التي يكملها الفريق. ننصح بعدم عرض التسجيلات والأخطاء عليها، وبكتابة ذلك على شاشة المتعلم. أما واجباتك فاستشر فيها شخصاً مؤهلاً.` },
        { q: 'لمن تعود ملكية الدروس؟', a: `لمن ينص عليه العقد. اطلب كتابة ذلك لثلاثة أشياء: الجمل، وأصوات الأساتذة، وما أُخذ من قائمة مفتوحة مع رخصتها. واطلب أيضاً تصديراً كاملاً.` },
        { q: 'من أين نبدأ؟', a: `من ورقة بجانب الهاتف، طوال أسبوعين. دوّن ما تطلبه المكالمات بالإنجليزية. احتفظ بثماني مكالمات، واكتب الجمل، وسجّلها مع أستاذ. عندها ستعرف هل ينقصك تطبيق.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'كان التطبيق قد عدّ الأمسيات واللمسات، ولم يطلب منه أحد جملة.' },
      { after: 7, text: 'تلك الجملة لا تشترط أن تكون قد فهمت.' },
      { after: 14, text: '«يكمل المكالمات الأولى والثانية والرابعة دون مساعدة»' },
    ],
    cta: { eyebrow: 'مكالماتك، وجملك، ويوم الاثنين عندك', title: 'ما المكالمات الثماني التي يتلقاها استقبالك بالإنجليزية؟', body: 'أرسل إلينا هذه القائمة، وعدد المتعلمين، والوقت الذي يستطيع أستاذ تخصيصه للاستماع. دون صوت أي زبون، ودون أسماء. Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. نطاق مكتوب قبل البدء، وعرض تجريبي كل أسبوعين، والشيفرة والحسابات باسمك.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.centre, kind: 'مدرسة', name: 'برنامج مركز التكوين: التسجيلات والدورات والحضور' },
      { href: L.elearn, kind: 'دروس عبر الإنترنت', name: 'إنشاء منصة تكوين عبر الإنترنت' },
      { href: L.traduc, kind: 'لغات', name: 'تطبيق الترجمة: الصوت والدارجة والوثائق' },
      { href: L.langues, kind: 'لغات', name: 'تطبيق واحد بالعربية والفرنسية' },
      { href: L.horsligne, kind: 'ميدان', name: 'تطبيق دون اتصال ومزامنة' },
      { href: L.topapp, kind: 'قائمة بمصادرها', name: 'شركات تطوير التطبيقات' },
    ] },
  },
};

const KEYWORDS = "application pour apprendre l’anglais, application apprendre anglais, application apprentissage langues, application anglais professionnel, application pour apprendre à parler anglais, application école de langues, apprendre l’anglais avec l’IA, application anglais Algérie, app to learn English, English learning app, language learning app, business English app, learn to speak English app, تطبيق تعلم الانجليزية, تطبيق تعلم الإنجليزية, تطبيق تعلم اللغات, تعلم اللغة الإنجليزية";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}

export async function getStaticProps({ locale }) {
  return { props: { ...(await serverSideTranslations(locale, ['common'])) } };
}
