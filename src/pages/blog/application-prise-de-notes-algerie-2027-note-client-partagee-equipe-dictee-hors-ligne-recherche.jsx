import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/application-prise-de-notes-algerie-2027-note-client-partagee-equipe-dictee-hors-ligne-recherche.mjs';

const SLUG = 'application-prise-de-notes-algerie-2027-note-client-partagee-equipe-dictee-hors-ligne-recherche';
const FIGURES = ['champs', 'versions', 'chemin', 'validite', 'lecteurs'];
const DATE = '2026-12-31';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  topapp: '/top-entreprises-developpement-application-algerie/',
  entapp: '/entreprises-developpement-application-mobile-algerie/',
  crmliste: '/logiciels-crm-algerie/',
  transcription: '/blog/logiciel-transcription-audio-en-texte-algerie-2027-compte-rendu-de-reunion-ia-arabe-darija/',
  taches: '/blog/application-gestion-des-taches-algerie-2027-equipe-qui-fait-quoi-pour-quand-rappels-taches-repetees/',
  crm: '/blog/logiciel-crm-algerie-2027-portefeuille-clients-pipeline-relances-devis-prevision-commerciaux/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  recherche: '/blog/recherche-dans-une-application-algerie-2027-catalogue-arabe-francais-darija-fautes-synonymes-classement-zero-resultat/',
  chatbot: '/blog/chatbot-entreprise-algerie-2027-assistant-ia-qui-repond-avec-vos-documents-cite-la-page-droits-d-acces-je-ne-sais-pas-jeu-de-questions/',
  notifs: '/blog/notifications-application-algerie-2027-push-sms-whatsapp-boite-in-app-quel-canal-pour-quel-message-pourquoi-elles-n-arrivent-pas-cout-par-envoi/',
  chat: '/blog/creer-une-application-de-chat-algerie-2027-messagerie-groupes-appels-hors-ligne-chiffrement/',
  scanner: '/blog/application-scanner-document-algerie-2027-pdf-telephone-recto-verso-controle-dossier-client/',
  psy: '/blog/logiciel-psychologue-algerie-2027-application-psychologue-en-ligne-agenda-seances-notes/',
  cabinet: '/blog/logiciel-de-gestion-cabinet-medical-algerie-2027-agenda-salle-d-attente-dossier-patient-ordonnances-imprimees-recettes-du-jour-qui-voit-quoi/',
  livreur: '/blog/application-pour-livreur-algerie-2027-preuve-de-livraison-photo-code-signature-hors-ligne/',
  langues: '/blog/application-en-arabe-et-en-francais-algerie-2027-droite-a-gauche-chiffres-dates-polices-traductions-darija-ce-qu-on-construit/',
  cahier: '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/',
  recette: '/blog/cahier-de-recette-informatique-algerie-2027-exemple-rempli-tester-une-application-avant-de-signer/',
  notesfr: 'https://support.apple.com/fr-fr/guide/iphone/iphe4d04f674/ios',
  notes: 'https://support.apple.com/guide/iphone/share-and-collaborate-iphe4d04f674/ios',
  keepfr: 'https://support.google.com/keep/answer/6101196?hl=fr',
  keep: 'https://support.google.com/keep/answer/6101196',
  speech: 'https://developer.android.com/reference/android/speech/SpeechRecognizer',
  appspeech: 'https://developer.apple.com/documentation/speech/sfspeechrecognizer',
  ink: 'https://developers.google.com/ml-kit/vision/digital-ink-recognition',
  fts: 'https://www.sqlite.org/fts5.html',
  autom: 'https://automerge.org/docs/reference/documents/conflicts/',
  couch: 'https://docs.couchdb.org/en/stable/replication/conflicts.html',
  genai: 'https://developers.google.com/ml-kit/genai/summarization/android',
};

const CONTENT = {
  fr: {
    kind: 'Commerciaux, techniciens, chantiers, livraison, conseil, formation, agences immobilières, porteurs de projet · Algérie · 2027',
    title: 'Application prise de notes en Algérie (2027) : la note était juste, sur le mauvais téléphone',
    dek: 'Écrire une note ne pose plus de problème. Une entreprise a besoin d’autre chose : que la note arrive à la personne qui doit agir, au moment où elle en a besoin. Comment construire cette fonction dans votre propre application.',
    publishedAt: 'Décembre 2026', readTime: '40 min de lecture', author: 'Symloop', about: ['Application prise de notes', 'Application bloc note', 'Logiciel prise de notes', 'Application de prise de note IA', 'Notes vocales', 'Notes partagées en équipe', 'Notes hors ligne', 'Fiche client'],
    intro: [
      `**Application prise de notes : écrire est un problème résolu ; ce qu’une entreprise attend, c’est que la note arrive à la personne qui doit agir, au moment où elle en a besoin.** L’application se construit donc autour de quatre choses : écrire en quelques secondes, attacher la note à un client, un site ou une machine, décider qui la lit, et la faire revenir au bon moment.`,
      `Cette page s’adresse à une entreprise dont les équipes apprennent des choses loin du bureau : commerciaux, techniciens, chefs de chantier, chauffeurs, consultants, équipes de soins, formateurs, agents immobiliers. Elle sert aussi au porteur de projet qui prépare une application de notes. Aucune connaissance en programmation n’est nécessaire.`,
      `**Vous voulez seulement un bloc-notes pour vous ?** Votre téléphone suffit : [l’app Notes](${L.notesfr}) sur un iPhone, ou [Google Keep](${L.keepfr}). Cette page ne vous apprendra rien de plus. Elle parle de notes écrites, pas de notes scolaires.`,
      `**Les exemples sont construits :** la société de chambres froides, le commercial, le chauffeur, les 40 visites, la note de 10 lignes, les 30 notes à retrouver, les 60 notes qui vieillissent et les 24 notes à partager. Ils montrent un mécanisme et ne mesurent aucune application réelle. Sont réelles les informations des pages citées, lues le 31 décembre 2026 ; ces pages peuvent changer.`,
    ],
    sections: [
      { heading: 'Lundi, jeudi, et trois phrases que personne n’a lues', body: [
        `La scène est construite pour l’exemple. Une société installe des chambres froides. Un commercial visite un client, regarde les accès, et note ce qu’il a vu dans les notes de son propre téléphone.`,
      ], preOrdered: [
        `**Lundi 7 décembre, chez le client.** Trois phrases : « Livraison par la cour, derrière. Le portail ferme à 15 h. Demander la gardienne. »`,
        `**Jeudi 10 décembre, 15 h 20.** Le camion s’arrête devant l’entrée principale. Les panneaux ne passent pas. Derrière, le portail est fermé depuis vingt minutes.`,
        `**Un appel, puis un autre.** Le chauffeur appelle le bureau. Le bureau appelle le commercial, qui est en réunion.`,
        `**Le camion repart chargé.**`,
        `**Jeudi soir.** Le commercial ouvre son téléphone et lit la note à voix haute.`,
      ], after: [
        `Elle était exacte. Elle était complète. Elle avait été écrite trois jours plus tôt.`,
        `**Il ne manquait rien à cette note, sauf un lecteur.** Toute cette page parle de ce trajet : du téléphone de la personne qui sait à l’écran de la personne qui en a besoin.`,
      ] },
      { heading: 'La réponse courte, en huit décisions', body: [
        `Chacune est expliquée plus bas.`,
      ], list: [
        `**La note a un objet :** un client, un site ou une machine. Sans objet, elle ne peut pas revenir toute seule.`,
        `**Deux champs au plus** à remplir. L’application ajoute ce qu’elle sait déjà.`,
        `**La voix, le doigt et la photo** sont des entrées. La phrase écrite reste la référence.`,
        `**Deux corrections faites sans réseau** ne s’effacent pas l’une l’autre.`,
        `**La note s’affiche avant la visite,** pas seulement quand on la cherche.`,
        `**Chaque type de note a ses lecteurs.** L’écran les nomme avant l’enregistrement.`,
        `**Chaque type de note a son âge.** L’application demande « est-ce encore vrai ? ».`,
        `**La note appartient au dossier du client,** pas au téléphone de l’auteur.`,
      ], after: [
        `**Ce que cette page ne traite pas.** Le compte rendu d’une réunion : [la transcription audio](${L.transcription}). Qui fait quoi pour quand : [la gestion des tâches](${L.taches}). Les relances et les ventes : [le logiciel CRM](${L.crm}). La recherche dans un catalogue : [la recherche dans une application](${L.recherche}). Les réponses tirées de vos documents : [l’assistant d’entreprise](${L.chatbot}). La discussion : [l’application de chat](${L.chat}). Les notes de séance : [le logiciel pour psychologue](${L.psy}) et [le cabinet médical](${L.cabinet}).`,
      ] },
      { heading: 'Faut-il la construire ? Trois cas honnêtes', body: [
        `Une application bloc note existe déjà sur votre téléphone. Un seul des trois cas demande un développement.`,
      ], preOrdered: [
        `**Un besoin personnel.** Des idées, une liste, un numéro. Notes ou Google Keep répondent à ce besoin.`,
        `**Une petite équipe.** Un dossier de notes partagé peut suffire, avec une seule règle : le titre commence par le nom du client. Essayez pendant un mois et comptez les notes ouvertes par quelqu’un d’autre que leur auteur.`,
        `**Votre propre fonction.** Elle se justifie quand la note doit suivre un client, un site ou une machine, être vue par certains et pas par d’autres, et revenir toute seule.`,
      ], after: [
        `Le bon signe pour passer au troisième cas n’est pas le nombre de notes. C’est le nombre de fois où quelqu’un a dit : « je le savais, je l’avais noté ».`,
      ] },
      { heading: 'Ce que permettent déjà les notes partagées', body: [
        `Avant de construire, regardez ce qui existe. Ces faits viennent des pages d’aide, lues le 31 décembre 2026.`,
      ], list: [
        `**Dans Notes, sur iPhone :** [une note ou un dossier se partage](${L.notesfr}), avec une autorisation « Modification » ou « Affichage et téléchargement uniquement ». Une fiche d’activité montre qui a modifié quoi, et quand.`,
        `**Le propriétaire peut arrêter le partage.** La même page précise que la note ou le dossier est alors supprimé des appareils des autres participants.`,
        `**Dans Google Keep :** [les personnes invitées peuvent modifier la note](${L.keepfr}). L’aide conseille d’envoyer la note par une autre application si vous ne voulez pas qu’elle soit modifiée.`,
        `**Et si le propriétaire supprime la note partagée ?** L’aide répond : « plus personne n’y a accès ».`,
      ], after: [
        `**La question n’est donc pas la qualité de ces outils. Elle est : qui possède les notes de l’entreprise ?** Si chaque note appartient au compte d’une personne, le départ de cette personne devient un problème de notes. Dans votre application, le propriétaire est la fiche du client.`,
      ] },
      { heading: 'Un auteur, plusieurs lecteurs', body: [
        `Un bloc-notes est fait pour une seule personne, qui se souvient du reste. « Portail 15 h » lui suffit. Un chauffeur qui ne connaît pas le site a besoin de trois mots de plus.`,
      ], list: [
        `**L’auteur** veut écrire vite et passer à la suite.`,
        `**Le collègue** veut savoir, avant d’arriver, ce qui change son travail aujourd’hui.`,
        `**Le bureau** veut savoir si l’information est encore vraie.`,
        `**L’entreprise** veut la garder quand l’auteur change de poste.`,
      ], after: [
        `Un logiciel de prise de notes conçu pour l’auteur seul s’arrête au premier point. Les trois autres font la différence entre un bloc-notes et un outil de travail. Une question suffit pour les réunir, sous le champ de texte : « Qui aura besoin de cette phrase ? »`,
      ] },
      { heading: 'Sur le parking, une seule main libre', body: [
        `La note s’écrit entre deux portes. Le soleil est sur l’écran, un compresseur tourne, la personne porte des gants. L’écran se conçoit pour ce moment-là.`,
      ], list: [
        `**Un grand bouton, à la même place,** sur la fiche du client. Un toucher, et le curseur est prêt.`,
        `**Une seule phrase demandée.** Rien n’interdit d’en écrire trois.`,
        `**Pas de bouton « enregistrer ».** Chaque mot est gardé au fur et à mesure, sur le téléphone.`,
        `**Un brouillon qui survit** à un appel, à une batterie vide, à une application fermée par erreur.`,
        `**Un contraste fort et un texte assez grand** pour être lu au soleil.`,
        `**Trois entrées :** taper, dicter, photographier. Aucune n’est obligatoire.`,
      ], after: [
        `Chronométrez avec vos équipes : du téléphone dans la poche à la note gardée. Si la personne remet la note « au soir », elle écrira ce dont elle se souvient, pas ce qu’elle a vu.`,
      ] },
      { heading: 'Combien de champs faut-il exiger ?', body: [
        `Voici 40 visites construites. Avant d’enregistrer, l’application exige de zéro à six champs, dans cet ordre : client, sujet, type, priorité, référence, suite prévue. Chaque personne abandonne quand on lui en demande plus que ce qu’elle accepte. Déplacez le curseur.`,
      ], visual: 'champs', after: [
        `**Aucun champ :** 36 notes écrites, mais 9 seulement répondent plus tard à la question d’un collègue. Les autres existent, et personne ne sait de quel client elles parlent. **Un champ, le client :** 34 et 19.`,
        `**Deux champs, le client et le sujet :** 31 notes écrites et 26 utiles. C’est le meilleur résultat de l’exemple. **Trois champs :** 24 et 20. **Quatre :** 17 et 14. **Six :** 7 et 6, avec 33 visites sans note.`,
        `**Chaque champ obligatoire se paie en notes que personne n’écrira.** Et cette perte ne se voit pas dans l’application : elle montre les notes écrites, pas les visites muettes.`,
        `La suite est une question de construction. La date, l’heure et l’auteur, l’application les connaît. Le client aussi, si la note part de sa fiche ou de la visite du jour. Il reste donc un toucher ou deux. Les autres champs peuvent exister, facultatifs, et se remplir au bureau.`,
      ] },
      { heading: 'De quoi une note est faite', body: [
        `Sept éléments. Une personne en fournit deux ou trois ; l’application s’occupe des autres.`,
      ], list: [
        `**L’objet :** un client, un site, une machine. C’est lui qui permet à la note de revenir.`,
        `**Le type :** livraison, technique, commercial ou sensible. Il décide des lecteurs et de l’âge.`,
        `**La phrase.** Une seule idée. « Le portail de la cour ferme à 15 h. »`,
        `**L’auteur,** ajouté par l’application.`,
        `**La date :** celle de l’écriture, et celle de la dernière confirmation.`,
        `**« À confirmer le » :** le jour où quelqu’un devra dire si c’est encore vrai.`,
        `**Les lecteurs :** des groupes, déduits du type et affichés à l’écran.`,
      ], after: [
        `Si une note contient deux idées, proposez de la couper en deux. « Le portail ferme à 15 h, et le client pense à une deuxième chambre » intéresse le chauffeur pour moitié et le commercial pour l’autre moitié.`,
      ] },
      { heading: 'Notes vocales : dire où part la voix', body: [
        `Dicter convient à une personne debout qui tient un carton. Deux pages de documentation, lues le 31 décembre 2026, montrent ce qu’il faut décider avant.`,
      ], list: [
        `**Sur Android :** [la page de SpeechRecognizer](${L.speech}) prévient que l’audio sera probablement envoyé à des serveurs distants. Elle décrit aussi une reconnaissance sur l’appareil, quand le système la propose, et précise que l’interface n’est pas prévue pour une écoute continue.`,
        `**Sur iPhone :** [la page de SFSpeechRecognizer](${L.appspeech}) indique que, pour certaines langues, une connexion à internet peut être nécessaire.`,
      ], after: [
        `**L’application doit donc dire où va la voix,** en une ligne, avant le premier enregistrement : « La voix est transcrite sur ce téléphone » ou « La voix est envoyée à un serveur ». Votre client peut poser la question.`,
        `**Gardez l’enregistrement jusqu’à la relecture.** Le texte dicté porte la mention « à relire » tant que personne ne l’a validé. Ensuite, l’audio s’efface selon une règle écrite.`,
        `**Testez en français, en arabe et en darja, avec vos propres équipes et leur bruit.** Vingt phrases par langue, avec des noms de clients et des nombres. Comptez les phrases justes sans correction. Aucune précision ne peut être promise avant cet essai. Pour une réunion entière, voyez [la transcription audio](${L.transcription}).`,
      ] },
      { heading: 'Écrire au doigt, photographier un carnet', body: [
        `Certaines personnes écrivent mieux qu’elles ne tapent. Deux voies existent.`,
      ], list: [
        `**L’écriture sur l’écran.** [La page de ML Kit sur l’encre numérique](${L.ink}) annonce un fonctionnement entièrement hors ligne, sur Android et iOS, pour plus de 300 langues, avec des modules de langue téléchargés selon les besoins. Sa liste des langues comprend l’arabe, le français et les langues berbères en écriture latine.`,
        `**La photo d’une page de carnet.** Utile pour un croquis ou un plan. Pour la prise de vue et ses contrôles, voyez [l’application qui scanne des documents](${L.scanner}).`,
      ], after: [
        `Figurer dans une liste ne dit rien du résultat avec l’écriture de votre équipe. Faites écrire dix phrases à cinq personnes. Et prévoyez le téléchargement du module de langue au bureau, avant la première visite.`,
        `**Une photo n’est pas encore une note.** Demandez une phrase à côté de l’image : « croquis de la cour, entrée à gauche ». Sans elle, la recherche ne trouvera rien.`,
      ] },
      { heading: 'Deux personnes corrigent la même note sans réseau', body: [
        `Une note construite de 10 lignes. Le commercial corrige les lignes 2, 5 et 8. Le technicien corrige les lignes 5, 7 et 9. Aucun des deux n’a de réseau, et le technicien envoie en dernier. Cela fait 6 corrections, et la ligne 5 est corrigée par les deux. Choisissez ce que fait l’application.`,
      ], visual: 'versions', after: [
        `**Le dernier envoi remplace l’autre :** 3 corrections gardées sur 6, 3 perdues, et aucune ligne signalée. Personne ne sait qu’il manque quelque chose. **Deux copies côte à côte :** 6 gardées, mais 20 lignes à relire pour refaire une seule note.`,
        `**La fusion ligne par ligne :** 6 gardées et 1 ligne à relire. La ligne 5 montre les deux versions, avec leurs auteurs, et une personne choisit. **La note verrouillée par le premier :** 3 gardées, et 3 qui n’ont pas pu être écrites. Hors ligne, un verrou empêche le second de travailler.`,
        `**Deux documentations réelles disent la même chose.** [La page d’Automerge](${L.autom}), une bibliothèque de fusion, explique que les ajouts et les suppressions dans une liste ou un texte sont conservés ; si deux personnes changent la même propriété en même temps, elle désigne une valeur « gagnante », et l’autre reste lisible comme un conflit. [La page de CouchDB](${L.couch}), une base de données, explique qu’une révision est choisie par défaut, et que l’autre est gardée comme révision en conflit.`,
        `Un conflit gardé et non affiché ressemble à une perte. « Sans conflit », dans un devis, ne veut donc pas dire « personne n’a à choisir ». Demandez à voir l’écran où l’on choisit.`,
      ] },
      { heading: '« Écrite », « envoyée », « lue » : trois mots différents', body: [
        `Une cave, une route, un sous-sol : la note s’écrit là où le réseau manque. Elle est gardée dans le téléphone, puis part seule. L’écran dit où elle en est.`,
      ], list: [
        `**« Écrite » :** elle est sur ce téléphone, et nulle part ailleurs.`,
        `**« Envoyée » :** le serveur l’a reçue et l’a confirmé. Le téléphone ne se l’accorde pas à lui-même.`,
        `**« Lue par le chauffeur, jeudi à 8 h 05 » :** quelqu’un d’autre que l’auteur l’a ouverte.`,
      ], after: [
        `Dans la scène, la note était « écrite ». L’auteur pouvait croire que cela suffisait, parce que rien ne montrait la différence.`,
        `**« Lue » ne veut pas dire « comprise », ni « acceptée ».** Affichez-le pour les notes qui changent le travail d’un autre, pas pour surveiller les collègues. Dites à l’équipe ce qui est enregistré. Le fonctionnement complet de l’attente est décrit dans [l’application hors ligne](${L.horsligne}).`,
      ] },
      { heading: 'Où vit la note ?', body: [
        `Voici 30 notes construites dont un collègue aura besoin. La première est celle du portail. Sur le téléphone de l’auteur, une note est lue si quelqu’un pense à demander. Dans un groupe de messages, elle reste à l’écran jusqu’au lendemain, se retrouve en remontant pendant une semaine, puis disparaît de la vue. Dans la fiche, elle est lue si le collègue ouvre la fiche. Choisissez l’endroit.`,
      ], visual: 'chemin', after: [
        `**Le téléphone de l’auteur :** 4 notes lues à temps, 8 trop tard, 18 jamais lues. **Le groupe de messages :** 9, 8 et 13. **La fiche du client :** 18, 5 et 7.`,
        `**La fiche, et la note montrée avant la visite :** 28 à temps, 1 trop tard, 1 jamais lue. Les deux dernières concernent des clients pour lesquels rien n’était prévu : l’application ne pouvait pas deviner le moment.`,
        `**La dernière solution n’écrit pas de meilleures notes. Elle choisit le moment.** Et la note du portail ? Lue trop tard dans les trois premiers cas. Dans le quatrième, le chauffeur la lit jeudi matin, avant de partir.`,
        `**Voilà la raison de mettre les notes dans votre application :** elle connaît déjà la visite, la livraison et l’intervention du jour. Un bloc-notes séparé ne les connaît pas. Gardez cet affichage court : trois notes au plus, celles qui changent quelque chose aujourd’hui. Pour choisir entre une alerte et un affichage dans l’écran, voyez [les notifications](${L.notifs}) ; pour la tournée, [l’application pour livreur](${L.livreur}).`,
      ] },
      { heading: 'Une note n’est pas une tâche', body: [
        `Une note dit quelque chose. Une tâche demande quelque chose à quelqu’un, pour une date. « Le portail ferme à 15 h » est une note. « Appeler la gardienne avant 14 h » est une tâche. Un toucher doit permettre de passer de l’une à l’autre.`,
      ], list: [
        `**Vers une tâche :** la phrase est reprise, la personne choisit qui et quand.`,
        `**Vers une ligne de devis :** « prévoir 6 mètres de rail » devient une ligne à chiffrer.`,
        `**Vers la fiche du client :** « le numéro a changé » propose de corriger le champ, et quelqu’un valide.`,
      ], after: [
        `**Le lien reste dans les deux sens.** La tâche montre la note d’où elle vient, et la note montre « devenue une tâche, terminée jeudi ». Sans ce lien, la même demande est faite deux fois. La suite se passe dans [la gestion des tâches](${L.taches}).`,
      ] },
      { heading: 'Retrouver une phrase écrite en deux langues', body: [
        `Une équipe algérienne écrit « portail », « البوابة » et parfois les deux dans la même note. La recherche doit suivre.`,
      ], list: [
        `**Le client d’abord, le mot ensuite.** Depuis la fiche, la recherche porte sur ce client. Un bouton l’étend à tous.`,
        `**Les accents français.** [La page de FTS5](${L.fts}), la recherche de texte de SQLite, indique que son découpage par défaut retire les accents des caractères latins. « refrigere » peut donc trouver « réfrigéré ».`,
        `**Les variantes arabes.** Cette règle porte sur l’écriture latine. Nous en déduisons que les variantes أ، إ، ا puis ة، ه puis ى، ي demandent une règle à écrire vous-même. Mettez-la dans le cahier des charges.`,
        `**Les abréviations de la maison.** « CF » pour chambre froide : une courte liste, tenue par le bureau.`,
        `**Le résultat montre la phrase,** avec le client, la date et la mention « à confirmer » si elle est ancienne.`,
      ], after: [
        `Pour les fautes de frappe, les synonymes et le classement, voyez [la recherche dans une application](${L.recherche}).`,
      ] },
      { heading: 'Est-ce encore vrai ?', body: [
        `Une vieille note est dangereuse quand personne ne sait si elle est encore vraie. Voici 60 notes construites, écrites au fil de l’année dernière, quinze par type. Un collègue ouvre chacune une fois cette année. À intervalles réguliers, l’application demande : « est-ce encore vrai ? » Une note devenue fausse est alors retirée. Choisissez l’intervalle.`,
      ], visual: 'validite', after: [
        `**Chaque mois :** 1 note périmée montrée comme vraie, mais 475 questions à l’équipe dans l’année. **Tous les 3 mois :** 3 et 173. **Tous les 6 mois :** 6 et 94. **Tous les 12 mois :** 9 et 58. **Tous les 24 mois :** 22 et 4.`,
        `**Aucun délai unique ne convient.** Le code d’un portail et la préférence d’un client ne vieillissent pas à la même vitesse. Avec un délai par type, 3 mois pour le sensible, 6 pour la livraison, 12 pour le technique et 24 pour le commercial, le même calcul donne 3 notes périmées et 54 questions. Autant de sûreté que tous les 3 mois, avec 119 questions de moins.`,
        `**Posez la question à la bonne personne, au bon endroit.** Pas une liste de 54 lignes le 1er janvier : une ligne à la fin de la visite, « le portail ferme-t-il encore à 15 h ? », avec trois réponses, « oui », « non » et « je ne sais pas ».`,
        `En attendant la réponse, la note garde son âge à l’écran : « écrite il y a huit mois, non confirmée ». Le lecteur décide alors en connaissance de cause.`,
      ] },
      { heading: 'Qui lit la note ?', body: [
        `Voici 24 notes construites. Chacune a des lecteurs qui en ont besoin, et parfois des personnes qui ne devraient pas la voir. « Paie en retard, rester prudent » ne s’affiche pas chez le client. Le code d’une alarme ne concerne que ceux qui se rendent sur place. Cochez les groupes qui reçoivent toutes les notes. Un seul est ouvert au départ : les commerciaux.`,
      ], visual: 'lecteurs', after: [
        `**Les commerciaux seuls :** 3 notes arrivent à tous ceux qui en ont besoin, et 3 sont montrées à quelqu’un qui ne devrait pas les voir. **Les cinq groupes :** 24 et 12. Tout le monde est servi, y compris ceux qu’il ne fallait pas servir.`,
        `**Aucune des 32 combinaisons ne donne 24 et 0.** Nous les avons toutes calculées. Le réglage « tout partager » ou « ne rien partager » est donc la mauvaise question.`,
        `**Une règle par type de note donne 24 et 0** dans le même exemple :`,
      ], ordered: [
        `**Livraison :** chauffeurs, bureau, client.`,
        `**Technique :** techniciens, bureau.`,
        `**Commercial :** commerciaux, bureau.`,
        `**Sensible :** techniciens et chauffeurs, ceux qui se rendent sur place.`,
      ] },
      { heading: 'Privée ou partagée : le dire sur le bouton', body: [
        `La personne doit savoir qui lira sa phrase avant de l’écrire, pas après.`,
      ], list: [
        `**Le bouton porte la réponse :** « Garder pour moi », « Partager avec chauffeurs et bureau ».`,
        `**Le type choisit les lecteurs,** et la personne peut en retirer.`,
        `**Ajouter le client** demande une confirmation à part, avec la phrase affichée telle qu’il la verra.`,
        `**Une note privée reste possible.** Elle ne sert qu’à son auteur, et l’écran le dit.`,
      ], after: [
        `**Tout partager avec tout le monde a un coût : une personne qui se sait lue par tous peut écrire moins, et moins franchement.** Décidez donc par type, et montrez la règle à l’équipe.`,
        `**Sur les personnes, écrivez des faits que vous pourriez lire à voix haute au client.** « Demande une réponse écrite avant chaque visite » est un fait utile. « Client difficile » est un jugement, et n’aide personne à préparer la visite.`,
      ] },
      { heading: 'Ce qu’une note ne doit pas contenir', body: [
        `Un champ libre accepte tout. C’est sa force, et c’est la raison d’une courte liste affichée à côté du champ.`,
      ], list: [
        `**Un mot de passe.** L’application peut repérer « mot de passe : » et proposer un autre endroit.`,
        `**Un numéro de carte bancaire.** Même règle.`,
        `**Un détail de santé** dont le travail n’a pas besoin.`,
        `**Une information sur un tiers** qui n’a rien à voir avec la visite.`,
      ], after: [
        `Le code d’un portail ou d’une alarme est un cas à part : il est utile, et sensible. Donnez-lui son type, ses lecteurs, un masquage par défaut et une durée courte.`,
        `Cette page ne donne pas d’avis juridique. Ce que votre entreprise peut écrire sur une personne, et combien de temps elle peut le garder, se demande à l’avocat de l’entreprise.`,
      ] },
      { heading: 'Un téléphone perdu, un collègue qui part', body: [
        `Deux événements ordinaires. Préparez l’écran avant qu’ils arrivent.`,
      ], list: [
        `**Ce qui reste sur le téléphone.** Les notes du jour et de la semaine, chiffrées. Pas l’histoire complète de tous les clients.`,
        `**Les copies oubliées.** L’OWASP, dans sa page M9 sur le stockage non sécurisé des applications mobiles, cite parmi les risques la mise en cache de données sensibles sans protection. Demandez la liste de ce que l’application garde, et où.`,
        `**L’accès se coupe depuis le bureau,** pour un appareil ou pour une personne.`,
        `**Ce qui n’était pas encore envoyé est perdu.** L’écran du bureau montre la date du dernier envoi de chaque appareil.`,
        `**Au départ d’un salarié,** ses notes partagées restent sur la fiche du client, avec son nom et la date. Ses notes privées suivent une règle écrite à l’avance, connue de tous.`,
      ], after: [
        `**Ses notes restent avec le client, pas dans sa poche.** La règle s’écrit dans le cahier des charges et se présente à l’équipe le premier jour. Les questions de droit du salarié vont à l’avocat de l’entreprise.`,
      ] },
      { heading: 'Corriger et supprimer sans effacer l’histoire', body: [
        `Une note se corrige : le portail ferme maintenant à 16 h. Ce que l’équipe lisait hier doit rester consultable.`,
      ], preOrdered: [
        `**La correction crée une nouvelle version,** avec l’auteur et l’heure.`,
        `**L’écran montre la dernière,** et un lien « 2 versions » ouvre les autres.`,
        `**La suppression est réversible** pendant une durée que vous fixez, par exemple trente jours.`,
        `**Ensuite, l’effacement est réel,** y compris dans les copies que la règle prévoit.`,
      ], after: [
        `Décidez qui peut supprimer la note d’un autre. « Personne, mais chacun peut la déclarer fausse » est une règle possible : la note est retirée de l’affichage, et l’auteur est prévenu.`,
      ] },
      { heading: 'Application de prise de note IA : trois services, une règle', body: [
        `Une IA peut aider à trois endroits. Elle propose, une personne garde la main.`,
      ], list: [
        `**Proposer le type et le client** à partir de la phrase. La personne confirme d’un toucher.`,
        `**Raccourcir huit notes avant une visite** en trois lignes.`,
        `**Retrouver la phrase** qui répond à « à quelle heure ferme leur portail ? ».`,
      ], after: [
        `**La règle : chaque phrase du résumé ouvre la note d’origine.** Un résumé sans lien ne se vérifie pas. Et quand les notes ne disent rien, l’IA répond « aucune note sur ce point ». Elle ne complète pas, elle ne devine pas une heure ou un nom.`,
        `**Un résumé peut se faire sur le téléphone, dans certaines limites.** [La page de ML Kit sur le résumé](${L.genai}) décrit une interface en version bêta, pour Android à partir du niveau d’API 26 : une à trois puces, une entrée de moins de 4000 jetons. Les langues citées sont l’anglais, le japonais et le coréen, lu le 31 décembre 2026. Ni l’arabe ni le français n’y figurent : pour vos notes, prévoyez un autre modèle.`,
        `Mesurez avec vos propres notes : prenez trente résumés et comptez les phrases que l’original ne dit pas. Le bon nombre est zéro. Pour que ces notes ne sortent pas, une [IA privée](${L.ai}) peut tourner sur vos serveurs. Pour interroger tous vos documents, voyez [l’assistant d’entreprise](${L.chatbot}).`,
      ] },
      { heading: 'Arabe et français, dans la même liste', body: [
        `L’interface a une langue. Chaque note a la sienne.`,
      ], list: [
        `**Le sens d’une note** se décide avec ses premières lettres : de droite à gauche si elle commence en arabe, de gauche à droite si elle commence en français.`,
        `**La liste mélange les deux** sans déplacer la date ni le nom du client.`,
        `**Les nombres** gardent leur ordre : « 15:00 » se lit pareil dans les deux langues.`,
        `**Les types de note** ont un seul numéro et deux noms. Une note « livraison » reste une note « تسليم » pour un collègue.`,
        `**L’application ne traduit pas toute seule.** Une traduction proposée porte la mention « traduction », et l’original reste à un toucher.`,
      ], after: [
        `Les écrans de droite à gauche ont leurs propres règles : voyez [l’application en arabe et en français](${L.langues}).`,
      ] },
      { heading: 'Une fiche de note, remplie', body: [
        `Voici la note de la scène, cette fois dans une application qui la fait voyager. La fiche est construite.`,
      ], list: [
        `**Objet :** client Hamdi, dépôt de Rouiba, fiche 0231.`,
        `**Type :** livraison.`,
        `**Phrase :** « Livraison par la cour, derrière. Le portail ferme à 15 h. Demander la gardienne. »`,
        `**Auteur :** le commercial. **Écrite :** lundi 7 décembre 2026 à 10:42, sans réseau.`,
        `**Envoyée :** lundi 7 décembre 2026 à 10:51.`,
        `**À confirmer le :** 7 juin 2027, six mois plus tard.`,
        `**Lecteurs :** chauffeurs, bureau, client.`,
        `**Lue par :** le bureau, lundi à 11:20 ; le chauffeur, jeudi 10 décembre à 08:05, avant le départ.`,
        `**Devenue une tâche :** « Appeler la gardienne avant 14 h », pour le bureau, jeudi. Terminée.`,
        `**Versions :** 1.`,
      ], after: [
        `La ligne « lue par » est celle qui compte. Avec l’ancien écran, elle serait restée vide.`,
      ] },
      { heading: 'La même fiche, vide, à copier', body: [
        `Copiez ces lignes. Remplissez-les à la main pour dix notes de la semaine : vous verrez lesquelles n’ont pas de lecteur.`,
      ], list: [
        `**Objet (client, site ou machine) :** [ ]`,
        `**Type :** [livraison ; technique ; commercial ; sensible]`,
        `**Phrase :** [une seule idée]`,
        `**Auteur, date et heure :** [ ]`,
        `**Envoyée le :** [ ]`,
        `**À confirmer le :** [ ]`,
        `**Lecteurs :** [groupes]`,
        `**Lue par, quand :** [ ]`,
        `**Devenue une tâche, une ligne de devis, une correction :** [ ]`,
        `**Versions :** [ ]`,
      ] },
      { heading: 'Faire entrer les anciennes notes', body: [
        `Des années de notes se trouvent dans des téléphones et des carnets. Tout importer remplirait l’application de notes sans client et sans date.`,
      ], preOrdered: [
        `**Choisissez les 50 notes utiles.** Chaque personne en propose dix, en pensant aux visites du mois prochain.`,
        `**Recopiez-les dans la nouvelle fiche,** avec un client et un type. La relecture fait partie du travail.`,
        `**Marquez-les « à confirmer ».** Elles ont l’âge de leur écriture, pas celui de l’import.`,
        `**Laissez le reste où il est.** Une note qui manque vraiment sera réclamée, et entrera ce jour-là.`,
      ], after: [
        `Les notes personnelles d’un salarié ne s’importent pas à sa place. C’est lui qui choisit ce qu’il transmet.`,
      ] },
      { heading: 'La première version : un objet, quatre types, cinq personnes', body: [
        `Une première version étroite montre vite si la note arrive.`,
      ], preOrdered: [
        `**Un seul type d’objet :** le client.`,
        `**Quatre types de note :** livraison, technique, commercial, sensible.`,
        `**Cinq personnes :** deux commerciaux, un technicien, un chauffeur, une personne au bureau.`,
        `**Un écran avant la visite,** avec trois notes au plus.`,
        `**L’écriture hors ligne,** dès le début. L’ajouter plus tard oblige à revoir la façon dont les notes sont gardées.`,
        `**La question « est-ce encore vrai ? »** à la fin de la visite.`,
      ], after: [
        `Peuvent attendre : l’écriture au doigt, les résumés de l’IA, les machines et les sites, l’affichage chez le client.`,
      ] },
      { heading: 'Neuf erreurs à chercher dans une démonstration', body: [
        `Apportez trois de vos vraies phrases, noms cachés. Demandez à voir chaque cas.`,
      ], list: [
        `**Une note sans client** qui s’enregistre sans rien signaler.`,
        `**Un formulaire** à la place d’une phrase.`,
        `**« Envoyée »** affiché en mode avion.`,
        `**Une correction perdue** quand deux téléphones reviennent en ligne.`,
        `**Une note de deux ans** affichée comme une note d’hier.`,
        `**Des lecteurs découverts après coup,** absents de l’écran d’écriture.`,
        `**Un résumé sans lien** vers les notes d’origine.`,
        `**Une recherche** qui échoue avec « refrigere » ou avec « الى » à la place de « إلى ».`,
        `**Une promesse sur la dictée en darja** sans essai avec vos équipes.`,
      ] },
      { heading: 'Le premier mois : cinq choses à compter', body: [
        `Aucun gain n’est annoncé ici. Notez la situation d’aujourd’hui avant de commencer, sinon vous n’aurez rien à comparer.`,
      ], list: [
        `**Les visites avec une note,** sur le total des visites.`,
        `**Les notes ouvertes par quelqu’un d’autre que l’auteur.** C’est le nombre qui compte le plus.`,
        `**Les notes lues avant la visite,** et non après.`,
        `**Les notes devenues des tâches.**`,
        `**Les notes confirmées ou retirées.**`,
      ], after: [
        `Beaucoup de notes écrites et peu de notes ouvertes : vous avez construit un bloc-notes. Regardez alors l’écran d’avant la visite, pas l’écran d’écriture.`,
      ] },
      { heading: 'Douze phrases pour le cahier des charges', body: [
        `Chacune se vérifie. Pour la structure du document, voyez [le cahier des charges](${L.cahier}).`,
      ], preOrdered: [
        `Une note s’écrit depuis la fiche d’un client ou la visite du jour ; une note sans objet apparaît dans une liste « à rattacher ».`,
        `La date, l’heure et l’auteur s’ajoutent sans saisie ; deux champs au plus sont obligatoires.`,
        `Le texte est gardé pendant la frappe ; un appel ou une fermeture n’efface rien.`,
        `Avant la première dictée, l’écran indique si la voix quitte le téléphone.`,
        `L’audio est gardé jusqu’à la validation du texte, puis effacé selon une durée écrite.`,
        `Hors ligne, une note peut être écrite, corrigée et lue ; « envoyée » ne s’affiche qu’après la confirmation du serveur.`,
        `Deux corrections de la même ligne montrent les deux versions et leurs auteurs à une personne, qui choisit.`,
        `Les lecteurs dépendent du type de note et s’affichent avant l’enregistrement.`,
        `Les notes concernées s’affichent avant une visite ou une livraison prévue, trois au plus.`,
        `Chaque type de note a un délai de confirmation ; une note non confirmée affiche son âge.`,
        `La recherche ignore les accents français et les variantes des lettres arabes listées en annexe.`,
        `Chaque phrase d’un résumé fait par une IA ouvre la note d’origine ; sans note, l’IA le dit.`,
      ] },
      { heading: 'La recevoir avec deux téléphones et une seule note', body: [
        `Aucune connaissance technique n’est nécessaire. Il vous faut deux téléphones, un collègue et une demi-page de papier.`,
      ], list: [
        `**Écrivez une note de dix lignes** et ouvrez-la sur les deux téléphones.`,
        `**Passez les deux en mode avion.**`,
        `**Corrigez chacun trois lignes,** dont une en commun. Notez-les sur le papier.`,
        `**Vérifiez le mot affiché :** « écrite », pas « envoyée ».`,
        `**Remettez le réseau,** un téléphone après l’autre.`,
        `**Comptez les corrections présentes.** Il en faut six, avec la ligne commune en deux versions.`,
        `**Ouvrez la note avec un compte de chauffeur,** puis avec un compte de client. Chacun voit ce que la règle prévoit.`,
        `**Supprimez la note, puis récupérez-la.** Le nom et l’heure sont restés.`,
      ], after: [
        `Pour organiser l’essai et noter les défauts, voyez [le cahier de recette](${L.recette}).`,
      ] },
      { heading: 'Douze situations : ce que fait l’application, ce que lit la personne', body: [
        `Pour chaque cas : l’action, puis la phrase affichée.`,
      ], list: [
        `**Pas de réseau.** La note est gardée. « Écrite sur ce téléphone. Elle partira au retour du réseau. »`,
        `**Un appel pendant l’écriture.** Le brouillon est intact. « Votre note vous attend : reprendre ? »`,
        `**Deux auteurs, la même ligne.** Les deux versions s’affichent. « Ligne 5 : deux versions. Laquelle est juste ? »`,
        `**Le mauvais client choisi.** La note se déplace, et le déplacement est enregistré. « Déplacée de Hamdi vers Hamidi. Annuler ? »`,
        `**Une dictée dans le bruit.** L’audio est gardé. « Texte à relire. Écouter l’enregistrement ? »`,
        `**Un client renommé.** Les notes suivent son numéro. « Anciennement : Dépôt Sud. »`,
        `**Deux clients du même nom.** La ville et le numéro s’affichent. « Hamdi, Rouiba, 0231 ou Hamdi, Sétif, 0418 ? »`,
        `**L’auteur est parti.** La note reste. « Écrite par un ancien collègue. À confirmer à la prochaine visite. »`,
        `**Une note trop vieille.** Elle s’affiche avec son âge. « Non confirmée depuis huit mois. Est-ce encore vrai ? »`,
        `**Une suppression par erreur.** La corbeille la garde. « Supprimée aujourd’hui. Récupérable pendant 30 jours. »`,
        `**Une note trop longue.** L’application propose de la couper. « Trois idées ici. En faire trois notes ? »`,
        `**Un mot de passe dans la note.** L’enregistrement est mis en pause. « Ceci ressemble à un mot de passe. Le retirer ? »`,
      ], after: [
        `Un treizième cas : la visite est annulée. Les notes préparées ne s’affichent plus ce jour-là, et reviennent avec la nouvelle date.`,
      ] },
      { heading: 'Dix mots pour parler avec l’équipe technique', body: [
        `Une phrase pour chacun.`,
      ], list: [
        `**Synchronisation :** l’échange qui remet les téléphones et le serveur d’accord.`,
        `**Conflit :** deux changements du même endroit, faits sans se voir.`,
        `**CRDT :** une façon de ranger les données pour que des copies modifiées séparément se rejoignent.`,
        `**Dernier écrit gagnant (last write wins) :** la règle qui garde la modification la plus récente et écarte l’autre.`,
        `**Index plein texte (full-text index) :** la table qui permet de trouver un mot dans toutes les notes.`,
        `**Découpage en mots (tokenizer) :** la règle qui dit où commence un mot, et quels accents comptent.`,
        `**Historique des versions :** la suite des états d’une note, avec auteurs et heures.`,
        `**Règle d’accès :** la condition vérifiée par le serveur avant de montrer une note.`,
        `**Modèle sur l’appareil :** une IA qui travaille dans le téléphone, sans envoyer le texte.`,
        `**Suppression réversible (soft delete) :** une note cachée, encore récupérable pendant un temps fixé.`,
      ] },
      { heading: 'Les meilleures entreprises pour créer une application de prise de notes en Algérie', body: [
        `Cette page ne classe personne. Partez de listes avec leurs sources, gardez-en trois, et posez à chacune les mêmes questions.`,
      ], list: [
        `[Les entreprises de développement d’applications en Algérie, comparées](${L.topapp})`,
        `[Les entreprises de développement d’applications mobiles](${L.entapp})`,
        `[Les logiciels CRM en Algérie](${L.crmliste}), si un produit existant suffit`,
      ], after: [
        `Ces listes n’ont pas vérifié l’expérience de ces entreprises avec les notes partagées. Six questions à poser à toutes, la nôtre comprise. **Demandez un écran ou un document, pas une promesse.**`,
      ], ordered: [
        `**« Deux personnes corrigent la même note sans réseau : que se passe-t-il ? »**`,
        `**« Qui possède les notes d’un salarié qui part ? »**`,
        `**« Où va la voix quand on dicte ? »**`,
        `**« Comment le chauffeur voit-il la note sans la chercher ? »**`,
        `**« Que devient une note que personne n’a confirmée depuis un an ? »**`,
        `**« Comment savez-vous qu’un résumé ne dit rien de plus que les notes ? »**`,
      ] },
      { heading: 'Symloop, et ce que vos équipes savent déjà', body: [
        `Symloop est une société de logiciels à Alger et à Sétif, avec plus de 100 projets livrés. Elle construit des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA, y compris de l’IA privée sur les serveurs du client ou en Europe.`,
      ], list: [
        `**Un périmètre écrit avant de commencer.** Les douze phrases de cette page peuvent y entrer telles quelles.`,
        `**Une démonstration toutes les deux semaines.** Apportez-y deux téléphones en mode avion.`,
        `**Le code et les comptes au nom du client.** Pour toute autre règle, par exemple la durée de garde des enregistrements, faites-la écrire dans le périmètre.`,
        `**Une note de 5.0 sur Clutch,** à lire à la source.`,
      ], after: [
        `Venez avec dix notes de vos équipes, noms cachés, et l’histoire d’une visite où l’information existait sans arriver. Voyez [le développement de logiciels](${L.soft}) et [les applications mobiles](${L.mobile}), puis [écrivez-nous](${L.contact}).`,
      ] },
      { heading: 'Douze questions sur une application de prise de notes', faq: [
        { q: 'Quelle application pour prendre des notes sur un téléphone ?', a: `Pour un besoin personnel, celles qui sont déjà là. L’app Notes sur iPhone permet de partager une note ou un dossier, en modification ou en affichage. Google Keep permet d’inviter des personnes qui modifient la note. Une application à vous n’a de sens que si la note doit suivre un client.` },
        { q: 'Application de notes ou CRM ?', a: `Si vous avez déjà un CRM, les notes y ont leur place, sur la fiche du client. Vérifiez deux choses : un chauffeur ou un technicien peut-il les lire, et s’affichent-elles avant la visite ? Si la réponse est non, c’est cette partie qu’il faut construire ou relier.` },
        { q: 'Peut-on dicter en darja ?', a: `Il faut l’essayer avec vos équipes, sans promesse. Prenez vingt phrases réelles, dites dans le bruit habituel, et comptez celles qui sortent justes. Gardez l’audio jusqu’à la relecture, et laissez toujours la possibilité de taper.` },
        { q: 'L’application fonctionne-t-elle sans réseau ?', a: `Oui, si elle est construite ainsi dès le début. On écrit, on corrige et on lit hors ligne, et l’envoi part ensuite. L’écran distingue « écrite » et « envoyée ».` },
        { q: 'Qui voit ma note ?', a: `Les groupes prévus pour son type, affichés sur le bouton avant l’enregistrement. Dans notre exemple construit, aucune des 32 combinaisons de groupes ne convient aux 24 notes ; une règle par type y arrive.` },
        { q: 'Que se passe-t-il si deux personnes modifient la même note ?', a: `Demandez une fusion ligne par ligne. Dans notre exemple, elle garde les 6 corrections et laisse 1 ligne à relire. La règle du dernier envoi en perd 3 sans rien signaler.` },
        { q: 'Peut-on importer les notes de nos téléphones ?', a: `Oui, mais pas toutes. Choisissez les 50 qui serviront le mois prochain, donnez-leur un client et un type, et marquez-les « à confirmer ». Chaque salarié choisit lui-même ce qu’il transmet.` },
        { q: 'Une IA peut-elle résumer nos notes ?', a: `Oui, avec une règle : chaque phrase du résumé ouvre la note d’origine. Vérifiez aussi la langue. Le résumé sur l’appareil de ML Kit cite l’anglais, le japonais et le coréen, lu le 31 décembre 2026. Mesurez avec vos propres notes.` },
        { q: 'Peut-on écrire à la main sur l’écran ?', a: `Oui. L’encre numérique de ML Kit fonctionne hors ligne et cite l’arabe et le français dans sa liste. Essayez avec cinq personnes de votre équipe avant de décider.` },
        { q: 'Que deviennent les notes quand un salarié part ?', a: `Ses notes partagées restent sur la fiche du client, avec son nom. Son accès est coupé. Écrivez la règle avant le premier jour, et posez les questions de droit à l’avocat de l’entreprise.` },
        { q: 'Note ou tâche ?', a: `Une note dit quelque chose, une tâche demande quelque chose à quelqu’un pour une date. Un toucher transforme l’une en l’autre, et le lien reste visible des deux côtés.` },
        { q: 'Par où commencer ?', a: `Demandez à cinq personnes la dernière fois où elles ont dit « je l’avais noté ». Écrivez pour chaque histoire qui aurait dû lire la note, et quand. Vous avez vos lecteurs et vos moments.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'Il ne manquait rien à cette note, sauf un lecteur.' },
      { after: 6, text: 'Chaque champ obligatoire se paie en notes que personne n’écrira.' },
      { after: 12, text: 'La dernière solution n’écrit pas de meilleures notes. Elle choisit le moment.' },
    ],
    cta: { eyebrow: 'Vos visites, vos équipes, vos clients', title: 'Qui, chez vous, savait déjà ?', body: 'Envoyez-nous dix notes de vos équipes, noms cachés, et une visite où l’information existait sans arriver à la bonne personne. Symloop est une société de logiciels à Alger et à Sétif, avec plus de 100 projets livrés. Périmètre écrit avant de commencer, démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: L.crm, kind: 'Ventes', name: 'Logiciel CRM : portefeuille, relances et devis' },
      { href: L.taches, kind: 'Équipe', name: 'Gestion des tâches : qui fait quoi, pour quand' },
      { href: L.horsligne, kind: 'Terrain', name: 'Saisir sans réseau, envoyer plus tard' },
      { href: L.transcription, kind: 'Voix', name: 'De l’enregistrement au compte rendu de réunion' },
      { href: L.livreur, kind: 'Livraison', name: 'Application pour livreur : preuve et tournée' },
      { href: L.crmliste, kind: 'Liste sourcée', name: 'Les logiciels CRM en Algérie' },
    ] },
  },
  en: {
    kind: 'Sales reps, technicians, sites, delivery, consulting, training, property agencies, founders · Algeria · 2027',
    title: 'Note taking app in Algeria (2027): the note was right, on the wrong phone',
    dek: 'Writing a note is no longer the problem. A company needs something else: the note must reach the person who has to act, at the moment they need it. How to build this feature into your own application.',
    publishedAt: 'December 2026', readTime: '40 min read', author: 'Symloop', about: ['Note taking app', 'Notepad app', 'Note taking software', 'AI note taking app', 'Voice notes', 'Shared team notes', 'Offline notes', 'Customer record'],
    intro: [
      `**Note taking app: writing is a solved problem; what a company needs is for the note to reach the person who has to act, at the moment they need it.** The application is therefore built around four things: writing in a few seconds, attaching the note to a customer, a site or a machine, deciding who reads it, and bringing it back at the right time.`,
      `This page is for a company whose people learn things away from the office: sales reps, technicians, site supervisors, drivers, consultants, care teams, trainers, property agents. It is also useful to a founder who is preparing a notes app. No coding knowledge is needed.`,
      `**Do you only want a notepad for yourself?** Your phone is enough: [the Notes app](${L.notes}) on an iPhone, or [Google Keep](${L.keep}). This page will teach you nothing more. It is about written notes, not school marks.`,
      `**The examples are constructed:** the cold room company, the sales rep, the driver, the 40 visits, the note of 10 lines, the 30 notes to be found again, the 60 notes that grow old and the 24 notes to share. They show a mechanism and do not measure any real application. The information from the pages cited is real, read on 31 December 2026; these pages may change.`,
    ],
    sections: [
      { heading: 'Monday, Thursday, and three sentences nobody read', body: [
        `The scene is constructed for the example. A company installs cold rooms. A sales rep visits a customer, looks at the way in, and writes what they saw in the notes of their own phone.`,
      ], preOrdered: [
        `**Monday 7 December, at the customer’s premises.** Three sentences: “Deliver through the yard, at the back. The gate closes at 15:00. Ask for the caretaker.”`,
        `**Thursday 10 December, 15:20.** The truck stops in front of the main door. The panels do not fit through. At the back, the gate has been closed for twenty minutes.`,
        `**One call, then another.** The driver calls the office. The office calls the sales rep, who is in a meeting.`,
        `**The truck leaves, still loaded.**`,
        `**Thursday evening.** The sales rep opens their phone and reads the note aloud.`,
      ], after: [
        `It was accurate. It was complete. It had been written three days earlier.`,
        `**Nothing was missing from this note except a reader.** This whole page is about that journey: from the phone of the person who knows to the screen of the person who needs to know.`,
      ] },
      { heading: 'The short answer, in eight decisions', body: [
        `Each one is explained below.`,
      ], list: [
        `**The note has an object:** a customer, a site or a machine. Without one, it cannot come back by itself.`,
        `**Two fields at most** to fill in. The application adds what it already knows.`,
        `**Voice, finger and photo** are ways in. The written sentence remains the reference.`,
        `**Two corrections made offline** do not erase each other.`,
        `**The note is shown before the visit,** not only when someone looks for it.`,
        `**Each type of note has its readers.** The screen names them before the note is saved.`,
        `**Each type of note has its age.** The application asks “is this still true?”.`,
        `**The note belongs to the customer record,** not to the author’s phone.`,
      ], after: [
        `**What this page does not cover.** The minutes of a meeting: [audio transcription](${L.transcription}). Who does what by when: [task management](${L.taches}). Follow-ups and sales: [CRM software](${L.crm}). Search in a catalogue: [search inside an application](${L.recherche}). Answers taken from your documents: [the company assistant](${L.chatbot}). Conversation: [the chat app](${L.chat}). Session notes: [software for psychologists](${L.psy}) and [the medical practice](${L.cabinet}).`,
      ] },
      { heading: 'Do you need to build it? Three honest cases', body: [
        `A notepad app is already on your phone. Only one of the three cases calls for development.`,
      ], preOrdered: [
        `**A personal need.** Ideas, a list, a number. Notes or Google Keep meet this need.`,
        `**A small team.** A shared folder of notes can be enough, with a single rule: the title starts with the customer’s name. Try it for a month and count the notes opened by someone other than their author.`,
        `**Your own feature.** It is justified when the note must follow a customer, a site or a machine, be seen by some and not by others, and come back by itself.`,
      ], after: [
        `The right sign for moving to the third case is not the number of notes. It is the number of times someone has said: “I knew that, I had written it down”.`,
      ] },
      { heading: 'What shared notes already do', body: [
        `Before building, look at what exists. These facts come from the help pages, read on 31 December 2026.`,
      ], list: [
        `**In Notes, on an iPhone:** [a note or a folder can be shared](${L.notes}), with a permission to “Edit” or to “View and Download Only”. An activity view shows who changed what, and when.`,
        `**The owner can stop sharing.** The same page states that the note or folder is then deleted from the other participants’ devices.`,
        `**In Google Keep:** [the people you invite can edit the note](${L.keep}). The help page advises sending the note with another app if you do not want it edited.`,
        `**And if the owner deletes the shared note?** The help page answers: “it’ll be deleted for everyone”.`,
      ], after: [
        `**So the question is not the quality of these tools. It is this: who owns the company’s notes?** If each note belongs to one person’s account, that person’s departure becomes a problem of notes. In your application, the owner is the customer record.`,
      ] },
      { heading: 'One author, several readers', body: [
        `A notepad is made for one person, who remembers the rest. “Gate 15:00” is enough for them. A driver who does not know the site needs three more words.`,
      ], list: [
        `**The author** wants to write fast and move on.`,
        `**The colleague** wants to know, before arriving, what changes their work today.`,
        `**The office** wants to know whether the information is still true.`,
        `**The company** wants to keep it when the author changes jobs.`,
      ], after: [
        `Note taking software designed for the author alone stops at the first point. The other three make the difference between a notepad and a working tool. One question brings them together, under the text field: “Who will need this sentence?”`,
      ] },
      { heading: 'In the car park, with one free hand', body: [
        `The note is written between two doors. The sun is on the screen, a compressor is running, the person is wearing gloves. The screen is designed for that moment.`,
      ], list: [
        `**One large button, always in the same place,** on the customer record. One touch, and the cursor is ready.`,
        `**Only one sentence is asked for.** Nothing prevents anyone from writing three.`,
        `**No “save” button.** Each word is kept as it is typed, on the phone.`,
        `**A draft that survives** a call, a flat battery, an app closed by mistake.`,
        `**Strong contrast and text large enough** to be read in the sun.`,
        `**Three ways in:** type, dictate, photograph. None is compulsory.`,
      ], after: [
        `Time it with your own people: from the phone in the pocket to the note kept. If they put the note off until the evening, they will write what they remember, not what they saw.`,
      ] },
      { heading: 'How many fields should you require?', body: [
        `Here are 40 constructed visits. Before saving, the application requires from zero to six fields, in this order: customer, subject, type, priority, reference, next step. Each person gives up when more is asked than they accept. Move the slider.`,
      ], visual: 'champs', after: [
        `**No field:** 36 notes written, but only 9 answer a colleague’s question later. The others exist, and nobody knows which customer they are about. **One field, the customer:** 34 and 19.`,
        `**Two fields, the customer and the subject:** 31 notes written and 26 useful. This is the best result of the example. **Three fields:** 24 and 20. **Four:** 17 and 14. **Six:** 7 and 6, with 33 visits without a note.`,
        `**Every compulsory field is paid for in notes that nobody will write.** And this loss does not show in the application: it displays the notes that were written, not the silent visits.`,
        `The rest is a matter of construction. The application knows the date, the time and the author. It knows the customer too, if the note starts from the customer record or from today’s visit. That leaves one or two touches. The other fields can exist, as optional ones, and be filled in at the office.`,
      ] },
      { heading: 'What a note is made of', body: [
        `Seven elements. A person provides two or three of them; the application takes care of the others.`,
      ], list: [
        `**The object:** a customer, a site, a machine. This is what allows the note to come back.`,
        `**The type:** delivery, technical, commercial or sensitive. It decides the readers and the age.`,
        `**The sentence.** One idea only. “The yard gate closes at 15:00.”`,
        `**The author,** added by the application.`,
        `**The date:** when it was written, and when it was last confirmed.`,
        `**“To be confirmed on”:** the day someone will have to say whether it is still true.`,
        `**The readers:** groups, derived from the type and shown on the screen.`,
      ], after: [
        `If a note contains two ideas, offer to split it. “The gate closes at 15:00, and the customer is thinking about a second cold room” is half for the driver and half for the sales rep.`,
      ] },
      { heading: 'Voice notes: say where the voice goes', body: [
        `Dictating suits a person who is standing up and holding a box. Two documentation pages, read on 31 December 2026, show what must be decided first.`,
      ], list: [
        `**On Android:** [the SpeechRecognizer page](${L.speech}) warns that the audio is likely to be streamed to remote servers. It also describes recognition on the device, when the system offers it, and states that this API is not intended for continuous recognition.`,
        `**On iPhone:** [the SFSpeechRecognizer page](${L.appspeech}) says that, for some languages, an internet connection might be required.`,
      ], after: [
        `**The application must therefore say where the voice goes,** in one line, before the first recording: “Your voice is transcribed on this phone” or “Your voice is sent to a server”. Your customer may ask.`,
        `**Keep the recording until the text has been checked.** Dictated text is marked “to be checked” until someone has validated it. The audio is then deleted according to a written rule.`,
        `**Test in French, Arabic and darja, with your own people and their noise.** Twenty sentences per language, with customer names and numbers. Count the sentences that are right without correction. No accuracy can be promised before this trial. For a whole meeting, see [audio transcription](${L.transcription}).`,
      ] },
      { heading: 'Writing with a finger, photographing a notebook', body: [
        `Some people write better than they type. There are two ways to do it.`,
      ], list: [
        `**Writing on the screen.** [ML Kit’s page on digital ink](${L.ink}) describes a feature that works fully offline, on Android and iOS, for more than 300 languages, with language packs downloaded as needed. Its list of languages includes Arabic, French and Berber languages in Latin script.`,
        `**A photo of a notebook page.** Useful for a sketch or a plan. For the capture and its checks, see [the document scanner app](${L.scanner}).`,
      ], after: [
        `Being on a list says nothing about the result with your team’s handwriting. Have five people write ten sentences. And plan to download the language pack at the office, before the first visit.`,
        `**A photo is not a note yet.** Ask for one sentence next to the picture: “sketch of the yard, way in on the left”. Without it, the search will find nothing.`,
      ] },
      { heading: 'Two people correct the same note offline', body: [
        `A constructed note of 10 lines. The sales rep corrects lines 2, 5 and 8. The technician corrects lines 5, 7 and 9. Neither has a network connection, and the technician sends last. That makes 6 corrections, and line 5 is corrected by both. Choose what the application does.`,
      ], visual: 'versions', after: [
        `**The last one sent replaces the other:** 3 corrections kept out of 6, 3 lost, and no line flagged. Nobody knows that something is missing. **Two copies side by side:** 6 kept, but 20 lines to read again to get back to a single note.`,
        `**Merging line by line:** 6 kept and 1 line to read again. Line 5 shows both versions, with their authors, and a person chooses. **The note locked by the first person:** 3 kept, and 3 that could not be written. Offline, a lock prevents the second person from working.`,
        `**Two real documentation pages say the same thing.** [Automerge’s page](${L.autom}), about a merging library, explains that insertions and deletions in a list or a text are preserved; if two people change the same property at the same time, it picks one value as the “winner”, and the other can still be read as a conflict. [CouchDB’s page](${L.couch}), about a database, explains that one revision is chosen by default, and that the other is kept as a conflicting revision.`,
        `A conflict that is kept but not displayed looks like a loss. So “no conflict”, in a quote, does not mean “nobody has to choose”. Ask to see the screen where the choice is made.`,
      ] },
      { heading: '“Written”, “sent”, “read”: three different words', body: [
        `A cellar, a road, a basement: the note is written where there is no signal. It is kept on the phone, then sent by itself. The screen says where it stands.`,
      ], list: [
        `**“Written”:** it is on this phone, and nowhere else.`,
        `**“Sent”:** the server has received it and confirmed it. The phone does not award itself this word.`,
        `**“Read by the driver, Thursday at 08:05”:** someone other than the author has opened it.`,
      ], after: [
        `In the scene, the note was “written”. The author could believe that this was enough, because nothing showed the difference.`,
        `**“Read” does not mean “understood”, nor “accepted”.** Display it for notes that change someone else’s work, not to monitor colleagues. Tell the team what is recorded. The way this waiting works is described in full in [the offline app](${L.horsligne}).`,
      ] },
      { heading: 'Where does the note live?', body: [
        `Here are 30 constructed notes that a colleague will need. The first is the one about the gate. On the author’s phone, a note is read if someone thinks of asking. In a message group, it stays on the screen until the next day, can be found by scrolling back for a week, then drops out of sight. In the customer record, it is read if the colleague opens the record. Choose the place.`,
      ], visual: 'chemin', after: [
        `**The author’s phone:** 4 notes read in time, 8 too late, 18 never read. **The message group:** 9, 8 and 13. **The customer record:** 18, 5 and 7.`,
        `**The record, with the note shown before the visit:** 28 in time, 1 too late, 1 never read. The last two concern customers for whom nothing was planned: the application could not guess the moment.`,
        `**The last solution does not write better notes. It chooses the moment.** And the note about the gate? Read too late in the first three cases. In the fourth, the driver reads it on Thursday morning, before leaving.`,
        `**This is the reason to put notes inside your own application:** it already knows today’s visit, delivery and service call. A separate notepad does not. Keep this display short: three notes at most, those that change something today. To choose between an alert and a display on the screen, see [notifications](${L.notifs}); for the round, see [the delivery driver app](${L.livreur}).`,
      ] },
      { heading: 'A note is not a task', body: [
        `A note says something. A task asks someone for something, by a date. “The gate closes at 15:00” is a note. “Call the caretaker before 14:00” is a task. One touch must turn one into the other.`,
      ], list: [
        `**Into a task:** the sentence is carried over, the person chooses who and when.`,
        `**Into a line of a quote:** “allow for 6 metres of rail” becomes a line to be priced.`,
        `**Into the customer record:** “the number has changed” offers to correct the field, and someone approves.`,
      ], after: [
        `**The link remains in both directions.** The task shows the note it comes from, and the note shows “became a task, completed on Thursday”. Without this link, the same request is made twice. What follows belongs in [task management](${L.taches}).`,
      ] },
      { heading: 'Finding a sentence written in two languages', body: [
        `An Algerian team writes “portail”, “البوابة” and sometimes both in the same note. The search has to follow.`,
      ], list: [
        `**The customer first, the word second.** From the customer record, the search covers that customer. A button extends it to all.`,
        `**French accents.** [The page of FTS5](${L.fts}), SQLite’s text search, states that its default tokenizer removes diacritics from Latin script characters. “refrigere” can therefore find “réfrigéré”.`,
        `**Arabic variants.** That rule is about Latin script. We infer that the variants أ، إ، ا then ة، ه then ى، ي need a rule that you write yourselves. Put it in the specification.`,
        `**In-house abbreviations.** “CR” for cold room: a short list, maintained by the office.`,
        `**The result shows the sentence,** with the customer, the date and the words “to be confirmed” if it is old.`,
      ], after: [
        `For typing errors, synonyms and ranking, see [search inside an application](${L.recherche}).`,
      ] },
      { heading: 'Is it still true?', body: [
        `An old note is dangerous when nobody knows whether it is still true. Here are 60 constructed notes, written over the course of last year, fifteen of each type. A colleague opens each of them once this year. At regular intervals, the application asks: “is this still true?” A note that has become wrong is then withdrawn. Choose the interval.`,
      ], visual: 'validite', after: [
        `**Every month:** 1 out-of-date note shown as true, but 475 questions to the team over the year. **Every 3 months:** 3 and 173. **Every 6 months:** 6 and 94. **Every 12 months:** 9 and 58. **Every 24 months:** 22 and 4.`,
        `**No single delay is right.** A gate code and a customer’s preference do not age at the same speed. With a delay for each type, 3 months for sensitive, 6 for delivery, 12 for technical and 24 for commercial, the same calculation gives 3 out-of-date notes and 54 questions. That is as safe as asking every 3 months, with 119 fewer questions.`,
        `**Ask the right person, in the right place.** Not a list of 54 lines on 1 January: one line at the end of the visit, “does the gate still close at 15:00?”, with three answers, “yes”, “no” and “I don’t know”.`,
        `Until the answer comes, the note keeps its age on the screen: “written eight months ago, not confirmed”. The reader can then decide for themselves.`,
      ] },
      { heading: 'Who reads the note?', body: [
        `Here are 24 constructed notes. Each has readers who need it, and sometimes people who should not see it. “Pays late, be careful” is not displayed to the customer. The code of an alarm only concerns those who go there. Tick the groups that receive every note. Only one is open at the start: the sales reps.`,
      ], visual: 'lecteurs', after: [
        `**The sales reps alone:** 3 notes reach everyone who needs them, and 3 are shown to someone who should not see them. **All five groups:** 24 and 12. Everyone is served, including those who should not have been.`,
        `**None of the 32 combinations gives 24 and 0.** We calculated them all. Choosing between “share everything” and “share nothing” is therefore the wrong question.`,
        `**A rule for each type of note gives 24 and 0** in the same example:`,
      ], ordered: [
        `**Delivery:** drivers, office, customer.`,
        `**Technical:** technicians, office.`,
        `**Commercial:** sales reps, office.`,
        `**Sensitive:** technicians and drivers, those who go there.`,
      ] },
      { heading: 'Private or shared: say it on the button', body: [
        `People must know who will read their sentence before they write it, not after.`,
      ], list: [
        `**The button carries the answer:** “Keep for myself”, “Share with drivers and office”.`,
        `**The type chooses the readers,** and the person can remove some.`,
        `**Adding the customer** requires a separate confirmation, with the sentence displayed as the customer will see it.`,
        `**A private note remains possible.** It is useful only to its author, and the screen says so.`,
      ], after: [
        `**Sharing everything with everyone has a cost: people who know that everybody reads them may write less, and less honestly.** So decide by type, and show the rule to the team.`,
        `**About people, write facts that you could read aloud to the customer.** “Asks for a written reply before each visit” is a useful fact. “Difficult customer” is a judgement, and helps nobody to prepare the visit.`,
      ] },
      { heading: 'What a note must not contain', body: [
        `A free text field accepts everything. That is its strength, and the reason for a short list displayed next to the field.`,
      ], list: [
        `**A password.** The application can spot “password:” and suggest another place.`,
        `**A bank card number.** Same rule.`,
        `**A health detail** that the work does not need.`,
        `**Information about a third party** that has nothing to do with the visit.`,
      ], after: [
        `The code of a gate or an alarm is a separate case: it is useful, and sensitive. Give it its own type, its readers, masking by default and a short life.`,
        `This page does not give legal advice. What your company may write about a person, and how long it may keep it, is a question for the company’s lawyer.`,
      ] },
      { heading: 'A lost phone, a colleague who leaves', body: [
        `Two ordinary events. Prepare the screen before they happen.`,
      ], list: [
        `**What remains on the phone.** The notes of the day and the week, encrypted. Not the complete history of every customer.`,
        `**Forgotten copies.** OWASP, in its M9 page on insecure data storage in mobile applications, lists among the risks the caching of sensitive data without protection. Ask for the list of what the application keeps, and where.`,
        `**Access is cut off from the office,** for a device or for a person.`,
        `**What had not been sent yet is lost.** The office screen shows the date of the last transfer from each device.`,
        `**When an employee leaves,** their shared notes stay on the customer record, with their name and the date. Their private notes follow a rule written in advance and known to all.`,
      ], after: [
        `**Their notes stay with the customer, not in their pocket.** The rule is written in the specification and presented to the team on the first day. Questions about employees’ rights go to the company’s lawyer.`,
      ] },
      { heading: 'Correcting and deleting without erasing the history', body: [
        `A note gets corrected: the gate now closes at 16:00. What the team was reading yesterday must remain available.`,
      ], preOrdered: [
        `**The correction creates a new version,** with the author and the time.`,
        `**The screen shows the latest one,** and a link “2 versions” opens the others.`,
        `**Deletion can be undone** for a period that you set, thirty days for example.`,
        `**After that, the erasure is real,** including in the copies covered by the rule.`,
      ], after: [
        `Decide who may delete someone else’s note. “Nobody, but anyone can declare it wrong” is a possible rule: the note is withdrawn from display, and the author is told.`,
      ] },
      { heading: 'AI note taking app: three services, one rule', body: [
        `AI can help in three places. It suggests, and a person stays in control.`,
      ], list: [
        `**Suggesting the type and the customer** from the sentence. The person confirms with one touch.`,
        `**Shortening eight notes before a visit** into three lines.`,
        `**Finding the sentence** that answers “what time does their gate close?”.`,
      ], after: [
        `**The rule: every sentence of the summary opens the original note.** A summary without a link cannot be checked. And when the notes say nothing, the AI answers “no note on this point”. It does not fill the gap, and it does not guess a time or a name.`,
        `**A summary can be made on the phone, within limits.** [ML Kit’s page on summarisation](${L.genai}) describes an API in beta, for Android from API level 26: one to three bullet points, an input under 4000 tokens. The languages cited are English, Japanese and Korean, read on 31 December 2026. Neither Arabic nor French is among them: for your notes, plan for another model.`,
        `Measure with your own notes: take thirty summaries and count the sentences that the original does not say. The right number is zero. So that these notes do not leave the company, a [private AI](${L.ai}) can run on your servers. To query all your documents, see [the company assistant](${L.chatbot}).`,
      ] },
      { heading: 'Arabic and French, in the same list', body: [
        `The interface has one language. Each note has its own.`,
      ], list: [
        `**The direction of a note** is decided by its first letters: right to left if it starts in Arabic, left to right if it starts in French.`,
        `**The list mixes both** without moving the date or the customer’s name.`,
        `**Numbers** keep their order: “15:00” reads the same in both languages.`,
        `**The types of note** have one number and two names. A “livraison” note is still a “تسليم” note for a colleague.`,
        `**The application does not translate by itself.** A suggested translation is marked “translation”, and the original is one touch away.`,
      ], after: [
        `Right-to-left screens have rules of their own: see [the application in Arabic and French](${L.langues}).`,
      ] },
      { heading: 'A note sheet, filled in', body: [
        `Here is the note from the scene, this time in an application that makes it travel. The sheet is constructed.`,
      ], list: [
        `**Object:** customer Hamdi, Rouiba depot, record 0231.`,
        `**Type:** delivery.`,
        `**Sentence:** “Deliver through the yard, at the back. The gate closes at 15:00. Ask for the caretaker.”`,
        `**Author:** the sales rep. **Written:** Monday 7 December 2026 at 10:42, offline.`,
        `**Sent:** Monday 7 December 2026 at 10:51.`,
        `**To be confirmed on:** 7 June 2027, six months later.`,
        `**Readers:** drivers, office, customer.`,
        `**Read by:** the office, Monday at 11:20; the driver, Thursday 10 December at 08:05, before leaving.`,
        `**Became a task:** “Call the caretaker before 14:00”, for the office, Thursday. Completed.`,
        `**Versions:** 1.`,
      ], after: [
        `The line “read by” is the one that matters. With the old screen, it would have stayed empty.`,
      ] },
      { heading: 'The same sheet, empty, ready to copy', body: [
        `Copy these lines. Fill them in by hand for ten notes of the week: you will see which ones have no reader.`,
      ], list: [
        `**Object (customer, site or machine):** [ ]`,
        `**Type:** [delivery; technical; commercial; sensitive]`,
        `**Sentence:** [one idea only]`,
        `**Author, date and time:** [ ]`,
        `**Sent on:** [ ]`,
        `**To be confirmed on:** [ ]`,
        `**Readers:** [groups]`,
        `**Read by, when:** [ ]`,
        `**Became a task, a line of a quote, a correction:** [ ]`,
        `**Versions:** [ ]`,
      ] },
      { heading: 'Bringing in the old notes', body: [
        `Years of notes sit in phones and notebooks. Importing everything would fill the application with notes that have no customer and no date.`,
      ], preOrdered: [
        `**Choose the 50 useful notes.** Each person suggests ten, thinking of next month’s visits.`,
        `**Copy them into the new sheet,** with a customer and a type. Checking them is part of the work.`,
        `**Mark them “to be confirmed”.** Their age counts from the day they were written, not from the import.`,
        `**Leave the rest where it is.** A note that is really missed will be asked for, and will come in that day.`,
      ], after: [
        `An employee’s personal notes are not imported on their behalf. They choose what they pass on.`,
      ] },
      { heading: 'The first version: one object, four types, five people', body: [
        `A narrow first version quickly shows whether the note arrives.`,
      ], preOrdered: [
        `**One type of object:** the customer.`,
        `**Four types of note:** delivery, technical, commercial, sensitive.`,
        `**Five people:** two sales reps, one technician, one driver, one person at the office.`,
        `**One screen before the visit,** with three notes at most.`,
        `**Offline writing,** from the start. Adding it later means changing the way notes are stored.`,
        `**The question “is this still true?”** at the end of the visit.`,
      ], after: [
        `These can wait: handwriting, AI summaries, machines and sites, display to the customer.`,
      ] },
      { heading: 'Nine mistakes to look for in a demo', body: [
        `Bring three of your real sentences, with the names hidden. Ask to see each case.`,
      ], list: [
        `**A note without a customer** that is saved with no warning.`,
        `**A form** in place of a sentence.`,
        `**“Sent”** displayed in airplane mode.`,
        `**A correction lost** when two phones come back online.`,
        `**A two-year-old note** displayed like one from yesterday.`,
        `**Readers discovered afterwards,** absent from the writing screen.`,
        `**A summary with no link** to the original notes.`,
        `**A search** that fails with “refrigere”, or with “الى” in place of “إلى”.`,
        `**A promise about dictation in darja** without a trial with your people.`,
      ] },
      { heading: 'The first month: five things to count', body: [
        `No gain is announced here. Note today’s situation before you start, otherwise you will have nothing to compare.`,
      ], list: [
        `**Visits with a note,** out of all visits.`,
        `**Notes opened by someone other than the author.** This is the number that matters most.`,
        `**Notes read before the visit,** and not after.`,
        `**Notes that became tasks.**`,
        `**Notes confirmed or withdrawn.**`,
      ], after: [
        `Many notes written and few notes opened: you have built a notepad. In that case, look at the screen shown before the visit, not at the writing screen.`,
      ] },
      { heading: 'Twelve sentences for the specification', body: [
        `Each one can be checked. For the structure of the document, see [the specification](${L.cahier}).`,
      ], preOrdered: [
        `A note is written from a customer record or from today’s visit; a note without an object appears in a list called “to be attached”.`,
        `The date, the time and the author are added without typing; at most two fields are compulsory.`,
        `The text is kept while it is being typed; a call or a closed app erases nothing.`,
        `Before the first dictation, the screen says whether the voice leaves the phone.`,
        `The audio is kept until the text is validated, then deleted after a period set in writing.`,
        `Offline, a note can be written, corrected and read; “sent” is displayed only after confirmation by the server.`,
        `Two corrections of the same line show both versions and their authors to a person, who chooses.`,
        `The readers depend on the type of note and are displayed before it is saved.`,
        `The notes concerned are displayed before a planned visit or delivery, three at most.`,
        `Each type of note has a confirmation delay; a note that has not been confirmed shows its age.`,
        `The search ignores French accents and the variants of Arabic letters listed in the appendix.`,
        `Every sentence of a summary made by an AI opens the original note; when there is no note, the AI says so.`,
      ] },
      { heading: 'Accept it with two phones and one note', body: [
        `No technical knowledge is needed. You need two phones, a colleague and half a page of paper.`,
      ], list: [
        `**Write a note of ten lines** and open it on both phones.`,
        `**Switch both to airplane mode.**`,
        `**Correct three lines on each,** one of them in common. Write them down on the paper.`,
        `**Check the word displayed:** “written”, not “sent”.`,
        `**Bring the network back,** one phone after the other.`,
        `**Count the corrections present.** There must be six, with the common line in two versions.`,
        `**Open the note with a driver’s account,** then with a customer’s account. Each sees what the rule allows.`,
        `**Delete the note, then recover it.** The name and the time are still there.`,
      ], after: [
        `To organise the test and record the defects, see [the acceptance test document](${L.recette}).`,
      ] },
      { heading: 'Twelve situations: what the app does, what the person reads', body: [
        `For each case: the action, then the sentence displayed.`,
      ], list: [
        `**No network.** The note is kept. “Written on this phone. It will be sent when the network is back.”`,
        `**A call while writing.** The draft is intact. “Your note is waiting: continue?”`,
        `**Two authors, the same line.** Both versions are displayed. “Line 5: two versions. Which one is right?”`,
        `**The wrong customer chosen.** The note is moved, and the move is recorded. “Moved from Hamdi to Hamidi. Undo?”`,
        `**Dictation in a noisy place.** The audio is kept. “Text to be checked. Listen to the recording?”`,
        `**A customer renamed.** The notes follow the customer number. “Formerly: Dépôt Sud.”`,
        `**Two customers with the same name.** The town and the number are displayed. “Hamdi, Rouiba, 0231 or Hamdi, Sétif, 0418?”`,
        `**The author has left.** The note remains. “Written by a former colleague. To be confirmed at the next visit.”`,
        `**A note that is too old.** It is displayed with its age. “Not confirmed for eight months. Is this still true?”`,
        `**A deletion by mistake.** The bin keeps it. “Deleted today. Can be recovered for 30 days.”`,
        `**A note that is too long.** The application offers to split it. “Three ideas here. Make three notes?”`,
        `**A password in the note.** Saving is paused. “This looks like a password. Remove it?”`,
      ], after: [
        `A thirteenth case: the visit is cancelled. The notes prepared for it are no longer displayed that day, and come back with the new date.`,
      ] },
      { heading: 'Ten words for talking with the technical team', body: [
        `One sentence for each.`,
      ], list: [
        `**Synchronisation (sync):** the exchange that brings the phones and the server back into agreement.`,
        `**Conflict:** two changes in the same place, made without seeing each other.`,
        `**CRDT:** a way of storing data so that copies modified separately can come together.`,
        `**Last write wins:** the rule that keeps the most recent change and discards the other.`,
        `**Full-text index:** the table that makes it possible to find a word in all the notes.`,
        `**Tokenizer:** the rule that says where a word begins, and which accents count.`,
        `**Version history:** the successive versions of a note, with authors and times.`,
        `**Access rule:** the condition checked by the server before showing a note.`,
        `**On-device model:** an AI that works inside the phone, without sending the text.`,
        `**Soft delete:** a note that is hidden, and can still be recovered for a set time.`,
      ] },
      { heading: 'The best companies for creating a note taking app in Algeria', body: [
        `This page ranks nobody. Start from lists that give their sources, keep three companies, and ask each of them the same questions.`,
      ], list: [
        `[Application development companies in Algeria, compared](${L.topapp})`,
        `[Mobile application development companies](${L.entapp})`,
        `[CRM software in Algeria](${L.crmliste}), if an existing product is enough`,
      ], after: [
        `These lists did not check these companies’ experience with shared notes. Six questions to ask all of them, ours included. **Ask for a screen or a document, not a promise.**`,
      ], ordered: [
        `**“Two people correct the same note offline: what happens?”**`,
        `**“Who owns the notes of an employee who leaves?”**`,
        `**“Where does the voice go when someone dictates?”**`,
        `**“How does the driver see the note without looking for it?”**`,
        `**“What happens to a note that nobody has confirmed for a year?”**`,
        `**“How do you know that a summary says nothing more than the notes?”**`,
      ] },
      { heading: 'Symloop, and what your people already know', body: [
        `Symloop is a software company in Algiers and Sétif, with more than 100 projects delivered. It builds custom software, iOS and Android apps, web platforms, SaaS and AI systems, including private AI on the client’s servers or in Europe.`,
      ], list: [
        `**A written scope before starting.** The twelve sentences on this page can go into it as they are.`,
        `**A demo every two weeks.** Bring two phones in airplane mode.`,
        `**Code and accounts in the client’s name.** For any other rule, such as how long recordings are kept, have it written in the scope.`,
        `**Rated 5.0 on Clutch,** to be read at the source.`,
      ], after: [
        `Come with ten notes from your people, names hidden, and the story of a visit where the information existed but did not arrive. See [software development](${L.soft}) and [mobile applications](${L.mobile}), then [write to us](${L.contact}).`,
      ] },
      { heading: 'Twelve questions about a note taking app', faq: [
        { q: 'Which app should I use to take notes on a phone?', a: `For a personal need, the ones that are already there. The Notes app on iPhone can share a note or a folder, for editing or for viewing. Google Keep lets you invite people who can edit the note. An application of your own only makes sense if the note must follow a customer.` },
        { q: 'Notes app or CRM?', a: `If you already have a CRM, the notes belong there, on the customer record. Check two things: can a driver or a technician read them, and are they displayed before the visit? If the answer is no, that is the part to build or to connect.` },
        { q: 'Can we dictate in darja?', a: `You have to try it with your own people, with no promise. Take twenty real sentences, spoken in the usual noise, and count those that come out right. Keep the audio until the text has been checked, and always leave the option of typing.` },
        { q: 'Does the application work offline?', a: `Yes, if it is built that way from the start. People write, correct and read offline, and the notes are sent afterwards. The screen distinguishes “written” from “sent”.` },
        { q: 'Who sees my note?', a: `The groups set for its type, displayed on the button before it is saved. In our constructed example, none of the 32 combinations of groups suits all 24 notes; a rule for each type does.` },
        { q: 'What happens if two people edit the same note?', a: `Ask for line-by-line merging. In our example, it keeps all 6 corrections and leaves 1 line to read again. The rule of the last one sent loses 3 of them without a word.` },
        { q: 'Can we import the notes from our phones?', a: `Yes, but not all of them. Choose the 50 that will be useful next month, give them a customer and a type, and mark them “to be confirmed”. Each employee chooses what they pass on.` },
        { q: 'Can AI summarise our notes?', a: `Yes, with one rule: every sentence of the summary opens the original note. Check the language too. ML Kit’s on-device summarisation cites English, Japanese and Korean, read on 31 December 2026. Measure with your own notes.` },
        { q: 'Can people write by hand on the screen?', a: `Yes. ML Kit’s digital ink works offline and has Arabic and French in its list. Try it with five people from your team before deciding.` },
        { q: 'What happens to the notes when an employee leaves?', a: `Their shared notes stay on the customer record, with their name. Their access is cut off. Write the rule before the first day, and take legal questions to the company’s lawyer.` },
        { q: 'Note or task?', a: `A note says something, a task asks someone for something by a date. One touch turns one into the other, and the link stays visible on both sides.` },
        { q: 'Where should we begin?', a: `Ask five people about the last time they said “I had written it down”. For each story, write who should have read the note, and when. You then have your readers and your moments.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'Nothing was missing from this note except a reader.' },
      { after: 6, text: 'Every compulsory field is paid for in notes that nobody will write.' },
      { after: 12, text: 'The last solution does not write better notes. It chooses the moment.' },
    ],
    cta: { eyebrow: 'Your visits, your teams, your customers', title: 'Who, in your company, already knew?', body: 'Send us ten notes from your people, names hidden, and one visit where the information existed but did not reach the right person. Symloop is a software company in Algiers and Sétif, with more than 100 projects delivered. Written scope before starting, a demo every two weeks, code and accounts in your name.' },
    related: { label: 'Also read', items: [
      { href: L.crm, kind: 'Sales', name: 'CRM software: customers, follow-ups and quotes' },
      { href: L.taches, kind: 'Team', name: 'Task management: who does what, by when' },
      { href: L.horsligne, kind: 'In the field', name: 'Enter data offline, send it later' },
      { href: L.transcription, kind: 'Voice', name: 'From the recording to the minutes of a meeting' },
      { href: L.livreur, kind: 'Delivery', name: 'Delivery driver app: proof and round' },
      { href: L.crmliste, kind: 'Sourced list', name: 'CRM software in Algeria' },
    ] },
  },
  ar: {
    kind: 'مندوبون، تقنيون، ورشات، توصيل، استشارات، تكوين، وكالات عقارية، أصحاب مشاريع · الجزائر · 2027',
    title: 'تطبيق ملاحظات في الجزائر (2027): الملاحظة صحيحة، لكنها في الهاتف الخطأ',
    dek: 'لم تعد كتابة الملاحظة مشكلة. ما تحتاجه الشركة شيء آخر: أن تصل الملاحظة إلى من يجب أن يتصرف، في اللحظة التي يحتاجها فيها. كيف تبني هذه الوظيفة داخل تطبيقك الخاص.',
    publishedAt: 'ديسمبر 2026', readTime: '40 دقيقة قراءة', author: 'Symloop', about: ['تطبيق ملاحظات', 'تطبيق تدوين الملاحظات', 'برنامج ملاحظات', 'تطبيق ملاحظات بالذكاء الاصطناعي', 'ملاحظات صوتية', 'مشاركة الملاحظات في الفريق', 'ملاحظات بلا شبكة', 'بطاقة الزبون'],
    intro: [
      `**تطبيق ملاحظات: الكتابة مسألة محلولة؛ ما تنتظره الشركة هو أن تصل الملاحظة إلى من يجب أن يتصرف، في اللحظة التي يحتاجها فيها.** لذلك يُبنى التطبيق حول أربعة أشياء: الكتابة في بضع ثوانٍ، وربط الملاحظة بزبون أو موقع أو آلة، وتحديد من يقرؤها، وإعادتها إلى الظهور في الوقت المناسب.`,
      `هذه الصفحة موجّهة إلى شركة تتعلم فرقها أشياء بعيداً عن المكتب: مندوبون، وتقنيون، ورؤساء ورشات، وسائقون، ومستشارون، وفرق رعاية، ومكوّنون، ووكلاء عقاريون. وتفيد أيضاً صاحب مشروع يحضّر تطبيق تدوين الملاحظات. لا تحتاج إلى أي معرفة بالبرمجة.`,
      `**هل تريد دفتراً لنفسك فقط؟** هاتفك يكفي: [تطبيق الملاحظات](${L.notes}) على iPhone، أو [Google Keep](${L.keep}). لن تعلّمك هذه الصفحة أكثر من ذلك. وهي تتحدث عن الملاحظات المكتوبة، لا عن نقاط التلاميذ ولا عن رقمنة كشوفها.`,
      `**الأمثلة مركّبة:** شركة غرف التبريد، والمندوب، والسائق، والزيارات الأربعون، والملاحظة ذات الأسطر العشرة، والملاحظات الثلاثون التي يجب إيجادها، والملاحظات الستون التي تتقادم، والملاحظات الأربع والعشرون التي تُشارك. هي توضّح آلية ولا تقيس أي تطبيق حقيقي. أما معلومات الصفحات المذكورة فحقيقية، وقد قُرئت في 31 ديسمبر 2026؛ وقد تتغير هذه الصفحات.`,
    ],
    sections: [
      { heading: 'الاثنين، ثم الخميس، وثلاث جمل لم يقرأها أحد', body: [
        `المشهد مركّب من أجل المثال. شركة تركّب غرف التبريد. يزور مندوب أحد الزبائن، وينظر إلى المداخل، ويكتب ما رآه في ملاحظات هاتفه الشخصي.`,
      ], preOrdered: [
        `**الاثنين 7 ديسمبر، عند الزبون.** ثلاث جمل: «التسليم من الساحة الخلفية. تُغلق البوابة على الساعة 15:00. اطلب الحارسة.»`,
        `**الخميس 10 ديسمبر، الساعة 15:20.** تتوقف الشاحنة أمام المدخل الرئيسي. الألواح لا تمر منه. وفي الخلف، البوابة مغلقة منذ عشرين دقيقة.`,
        `**مكالمة، ثم أخرى.** يتصل السائق بالمكتب. ويتصل المكتب بالمندوب، وهو في اجتماع.`,
        `**تعود الشاحنة بحمولتها.**`,
        `**مساء الخميس.** يفتح المندوب هاتفه ويقرأ الملاحظة بصوت مرتفع.`,
      ], after: [
        `كانت دقيقة. وكانت كاملة. وقد كُتبت قبل ثلاثة أيام.`,
        `**لم يكن ينقص هذه الملاحظة شيء سوى قارئ.** هذه الصفحة كلها عن ذلك الطريق: من هاتف الشخص الذي يعرف إلى شاشة الشخص الذي يحتاج أن يعرف.`,
      ] },
      { heading: 'الجواب المختصر في ثمانية قرارات', body: [
        `كل قرار مشروح في ما يلي.`,
      ], list: [
        `**للملاحظة شيء تتبعه:** زبون أو موقع أو آلة. من دونه لا يمكنها أن تعود وحدها.`,
        `**حقلان على الأكثر** يجب ملؤهما. ويضيف التطبيق ما يعرفه مسبقاً.`,
        `**الصوت والإصبع والصورة** طرق للإدخال. وتبقى الجملة المكتوبة هي المرجع.`,
        `**تصحيحان أُجريا بلا شبكة** لا يمحو أحدهما الآخر.`,
        `**تظهر الملاحظة قبل الزيارة،** لا حين يبحث عنها أحد فقط.`,
        `**لكل نوع من الملاحظات قرّاؤه.** وتسمّيهم الشاشة قبل الحفظ.`,
        `**لكل نوع من الملاحظات عمره.** ويسأل التطبيق: «هل ما زال هذا صحيحاً؟».`,
        `**الملاحظة تابعة لبطاقة الزبون،** لا لهاتف كاتبها.`,
      ], after: [
        `**ما لا تتناوله هذه الصفحة.** محضر الاجتماع: [تحويل الصوت إلى نص](${L.transcription}). من يفعل ماذا ومتى: [تسيير المهام](${L.taches}). المتابعة والمبيعات: [برنامج CRM](${L.crm}). البحث في قائمة منتجات: [البحث داخل التطبيق](${L.recherche}). الأجوبة المأخوذة من وثائقك: [مساعد الشركة](${L.chatbot}). المحادثة: [تطبيق الدردشة](${L.chat}). ملاحظات الجلسات: [برنامج الأخصائي النفسي](${L.psy}) و[العيادة الطبية](${L.cabinet}).`,
      ] },
      { heading: 'هل يجب أن تبنيه؟ ثلاث حالات بصراحة', body: [
        `يوجد على هاتفك الآن تطبيق لتدوين الملاحظات. حالة واحدة من الحالات الثلاث تستدعي التطوير.`,
      ], preOrdered: [
        `**حاجة شخصية.** أفكار، أو قائمة، أو رقم. تطبيق الملاحظات أو Google Keep يلبّي هذه الحاجة.`,
        `**فريق صغير.** قد يكفي مجلد ملاحظات مشترك، مع قاعدة واحدة: يبدأ العنوان باسم الزبون. جرّب ذلك شهراً، وعُدّ الملاحظات التي فتحها شخص غير كاتبها.`,
        `**وظيفة خاصة بك.** لها ما يبررها حين يجب أن تتبع الملاحظة زبوناً أو موقعاً أو آلة، وأن يراها بعض الأشخاص دون غيرهم، وأن تعود وحدها.`,
      ], after: [
        `العلامة التي تدل على الانتقال إلى الحالة الثالثة ليست عدد الملاحظات. إنها عدد المرات التي قال فيها أحدهم: «كنت أعرف ذلك، وكتبته».`,
      ] },
      { heading: 'ما تتيحه الملاحظات المشتركة الآن', body: [
        `قبل البناء، انظر إلى الموجود. هذه المعلومات من صفحات المساعدة، وقد قُرئت في 31 ديسمبر 2026.`,
      ], list: [
        `**في تطبيق الملاحظات على iPhone:** [يمكن مشاركة ملاحظة أو مجلد](${L.notes})، مع إذن بالتعديل أو بالعرض والتنزيل فقط. وتبيّن صفحة النشاط من غيّر ماذا ومتى.`,
        `**يمكن للمالك أن يوقف المشاركة.** وتوضح الصفحة نفسها أن الملاحظة أو المجلد يُحذف عندئذ من أجهزة المشاركين الآخرين.`,
        `**في Google Keep:** [يستطيع الأشخاص المدعوون تعديل الملاحظة](${L.keep}). وتنصح صفحة المساعدة بإرسال الملاحظة عبر تطبيق آخر إذا كنت لا تريد أن تُعدَّل.`,
        `**وإذا حذف المالك الملاحظة المشتركة؟** تجيب صفحة المساعدة بأنها تُحذف لدى الجميع.`,
      ], after: [
        `**السؤال إذن ليس جودة هذه الأدوات، بل: من يملك ملاحظات الشركة؟** إذا كانت كل ملاحظة تابعة لحساب شخص، صار رحيل هذا الشخص مشكلة ملاحظات. أما في تطبيقك، فالمالك هو بطاقة الزبون.`,
      ] },
      { heading: 'كاتب واحد وعدة قرّاء', body: [
        `الدفتر مصنوع لشخص واحد يتذكر الباقي. تكفيه عبارة «البوابة 15:00». أما السائق الذي لا يعرف الموقع فيحتاج إلى ثلاث كلمات أخرى.`,
      ], list: [
        `**الكاتب** يريد أن يكتب بسرعة وينتقل إلى ما بعده.`,
        `**الزميل** يريد أن يعرف قبل وصوله ما يغيّر عمله اليوم.`,
        `**المكتب** يريد أن يعرف هل ما زالت المعلومة صحيحة.`,
        `**الشركة** تريد أن تحتفظ بها حين يغيّر الكاتب منصبه.`,
      ], after: [
        `برنامج الملاحظات المصمم للكاتب وحده يتوقف عند النقطة الأولى. والنقاط الثلاث الأخرى هي الفرق بين دفتر وأداة عمل. ويجمعها سؤال واحد تحت حقل النص: «من سيحتاج إلى هذه الجملة؟»`,
      ] },
      { heading: 'في موقف السيارات، بيد واحدة', body: [
        `تُكتب الملاحظة بين بابين. الشمس على الشاشة، وضاغط هواء يعمل، والشخص يلبس قفازات. تُصمم الشاشة لهذه اللحظة.`,
      ], list: [
        `**زر كبير في المكان نفسه دائماً،** على بطاقة الزبون. لمسة واحدة، والمؤشر جاهز.`,
        `**جملة واحدة مطلوبة فقط.** ولا شيء يمنع كتابة ثلاث.`,
        `**لا زر «حفظ».** تُحفظ كل كلمة في الهاتف أثناء الكتابة.`,
        `**مسودة تبقى** بعد مكالمة، أو بطارية فارغة، أو تطبيق أُغلق بالخطأ.`,
        `**تباين قوي ونص كبير بما يكفي** ليُقرأ تحت الشمس.`,
        `**ثلاث طرق للإدخال:** الكتابة، والإملاء، والتصوير. لا واحدة منها إلزامية.`,
      ], after: [
        `قِس الوقت مع فرقك: من الهاتف في الجيب إلى الملاحظة المحفوظة. إذا أجّل الشخص الملاحظة إلى المساء، فسيكتب ما يتذكره، لا ما رآه.`,
      ] },
      { heading: 'كم حقلاً يجب أن تفرض؟', body: [
        `إليك 40 زيارة مركّبة. قبل الحفظ، يفرض التطبيق من صفر إلى ستة حقول بهذا الترتيب: الزبون، والموضوع، والنوع، والأولوية، والمرجع، والخطوة التالية. ويترك كل شخص الكتابة حين يُطلب منه أكثر مما يقبل. حرّك المؤشر.`,
      ], visual: 'champs', after: [
        `**بلا أي حقل:** 36 ملاحظة مكتوبة، لكن تسعاً منها فقط تجيب لاحقاً عن سؤال زميل. البقية موجودة، ولا أحد يعرف عن أي زبون تتحدث. **حقل واحد هو الزبون:** 34 ملاحظة مكتوبة، منها 19 مفيدة.`,
        `**حقلان، الزبون والموضوع:** 31 ملاحظة مكتوبة، منها 26 مفيدة. هذه أفضل نتيجة في المثال. **ثلاثة حقول:** 24 مكتوبة و20 مفيدة. **أربعة:** 17 مكتوبة و14 مفيدة. **ستة:** سبع مكتوبة وست مفيدة، مع 33 زيارة بلا ملاحظة.`,
        `**ثمن كل حقل إلزامي ملاحظات لن يكتبها أحد.** وهذه الخسارة لا تظهر في التطبيق: فهو يعرض الملاحظات المكتوبة، لا الزيارات الصامتة.`,
        `الباقي مسألة بناء. يعرف التطبيق التاريخ والساعة والكاتب. ويعرف الزبون أيضاً إذا انطلقت الملاحظة من بطاقته أو من زيارة اليوم. فلا تبقى إلا لمسة أو لمستان. ويمكن أن توجد الحقول الأخرى، اختيارية، وأن تُملأ في المكتب.`,
      ] },
      { heading: 'مم تتكوّن الملاحظة', body: [
        `سبعة عناصر. يقدّم الشخص منها اثنين أو ثلاثة، ويتكفل التطبيق بالبقية.`,
      ], list: [
        `**ما تتبعه:** زبون، أو موقع، أو آلة. هذا ما يسمح للملاحظة بأن تعود.`,
        `**النوع:** تسليم، أو تقنية، أو تجارية، أو حساسة. وهو يحدد القرّاء والعمر.`,
        `**الجملة.** فكرة واحدة فقط. «تُغلق بوابة الساحة على الساعة 15:00.»`,
        `**الكاتب،** ويضيفه التطبيق.`,
        `**التاريخ:** تاريخ الكتابة، وتاريخ آخر تأكيد.`,
        `**«تُؤكَّد في»:** اليوم الذي يجب أن يقول فيه أحد هل ما زالت صحيحة.`,
        `**القرّاء:** مجموعات تُستنتج من النوع وتظهر على الشاشة.`,
      ], after: [
        `إذا احتوت الملاحظة فكرتين، فاقترح تقسيمها. «تُغلق البوابة على الساعة 15:00، والزبون يفكر في غرفة ثانية»: نصفها للسائق ونصفها للمندوب.`,
      ] },
      { heading: 'ملاحظات صوتية: قل إلى أين يذهب الصوت', body: [
        `الإملاء يناسب شخصاً واقفاً يحمل صندوقاً. صفحتان من التوثيق، قُرئتا في 31 ديسمبر 2026، تبيّنان ما يجب أن يُقرَّر قبل ذلك.`,
      ], list: [
        `**على Android:** تنبّه [صفحة SpeechRecognizer](${L.speech}) إلى أن الصوت سيُرسل على الأرجح إلى خوادم بعيدة. وتصف أيضاً تعرّفاً على الجهاز نفسه حين يوفره النظام، وتوضح أن الواجهة غير مخصصة للاستماع المتواصل.`,
        `**على iPhone:** تشير [صفحة SFSpeechRecognizer](${L.appspeech}) إلى أن بعض اللغات قد تحتاج إلى اتصال بالإنترنت.`,
      ], after: [
        `**لذلك يجب أن يقول التطبيق إلى أين يذهب الصوت،** في سطر واحد قبل أول تسجيل: «يُحوَّل صوتك إلى نص على هذا الهاتف» أو «يُرسل صوتك إلى خادم». فقد يسألك زبونك عن ذلك.`,
        `**احتفظ بالتسجيل حتى تتم مراجعة النص.** يحمل النص المُملى عبارة «للمراجعة» ما دام لم يصادق عليه أحد. ثم يُحذف الصوت وفق قاعدة مكتوبة.`,
        `**جرّب بالفرنسية والعربية والدارجة، مع فرقك وفي ضجيج عملها.** عشرون جملة لكل لغة، فيها أسماء زبائن وأعداد. عُدّ الجمل التي خرجت صحيحة دون تصحيح. لا يمكن الوعد بأي دقة قبل هذه التجربة. ولاجتماع كامل، انظر [تحويل الصوت إلى نص](${L.transcription}).`,
      ] },
      { heading: 'الكتابة بالإصبع وتصوير الدفتر', body: [
        `بعض الأشخاص يكتبون باليد أفضل مما يكتبون على لوحة المفاتيح. أمامك طريقان.`,
      ], list: [
        `**الكتابة على الشاشة.** تصف [صفحة ML Kit عن الحبر الرقمي](${L.ink}) وظيفة تعمل كلها بلا شبكة، على Android وiOS، لأكثر من 300 لغة، مع حزم لغات تُنزَّل عند الحاجة. وتضم قائمة لغاتها العربية والفرنسية واللغات الأمازيغية بالحرف اللاتيني.`,
        `**صورة صفحة من دفتر.** تفيد لرسم أو مخطط. وللتصوير وفحوصه، انظر [تطبيق سكانير الوثائق](${L.scanner}).`,
      ], after: [
        `الوجود في قائمة لا يقول شيئاً عن النتيجة مع خط فريقك. اطلب من خمسة أشخاص أن يكتبوا عشر جمل. وخطّط لتنزيل حزمة اللغة في المكتب، قبل أول زيارة.`,
        `**الصورة ليست ملاحظة بعد.** اطلب جملة بجانبها: «رسم الساحة، المدخل على اليسار». من دونها لن يجد البحث شيئاً.`,
      ] },
      { heading: 'شخصان يصحّحان الملاحظة نفسها بلا شبكة', body: [
        `ملاحظة مركّبة من عشرة أسطر. يصحّح المندوب السطر الثاني والخامس والثامن. ويصحّح التقني السطر الخامس والسابع والتاسع. لا شبكة عند أي منهما، والتقني يرسل أخيراً. المجموع ستة تصحيحات، والسطر الخامس صحّحه الاثنان. اختر ما يفعله التطبيق.`,
      ], visual: 'versions', after: [
        `**آخر نسخة تحل محل الأخرى:** ثلاثة تصحيحات محفوظة من أصل ستة، وثلاثة ضائعة، دون الإشارة إلى أي سطر. ولا أحد يعرف أن شيئاً ينقص. **نسختان جنباً إلى جنب:** التصحيحات الستة محفوظة، لكن 20 سطراً تجب مراجعتها للعودة إلى ملاحظة واحدة.`,
        `**الدمج سطراً بسطر:** التصحيحات الستة محفوظة، وسطر واحد للمراجعة. يعرض السطر الخامس النسختين مع كاتبيهما، ويختار شخص. **الملاحظة مقفلة لمن فتحها أولاً:** ثلاثة تصحيحات محفوظة، وثلاثة لم يمكن كتابتها. فالقفل بلا شبكة يمنع الشخص الثاني من العمل.`,
        `**صفحتان حقيقيتان من التوثيق تقولان الشيء نفسه.** تشرح [صفحة Automerge](${L.autom})، وهي مكتبة للدمج، أن الإضافات وعمليات الحذف في قائمة أو نص تبقى محفوظة؛ وإذا غيّر شخصان الخاصية نفسها في الوقت نفسه، تختار المكتبة قيمة «فائزة»، وتبقى الأخرى قابلة للقراءة على شكل تعارض. وتشرح [صفحة CouchDB](${L.couch})، وهي قاعدة بيانات، أن نسخة واحدة تُختار تلقائياً، وأن الأخرى تُحفظ كنسخة متعارضة.`,
        `التعارض المحفوظ الذي لا يُعرض يشبه الضياع. لذلك فعبارة «بلا تعارض» في عرض سعر لا تعني «لا أحد يحتاج إلى أن يختار». اطلب رؤية الشاشة التي يتم فيها الاختيار.`,
      ] },
      { heading: '«كُتبت» و«أُرسلت» و«قُرئت»: ثلاث كلمات مختلفة', body: [
        `قبو، أو طريق، أو طابق تحت الأرض: تُكتب الملاحظة حيث لا توجد شبكة. تُحفظ في الهاتف، ثم تُرسل وحدها. وتقول الشاشة أين وصلت.`,
      ], list: [
        `**«كُتبت»:** هي على هذا الهاتف، وليست في أي مكان آخر.`,
        `**«أُرسلت»:** استلمها الخادم وأكّد ذلك. ولا يمنح الهاتف نفسه هذه الكلمة.`,
        `**«قرأها السائق، الخميس على الساعة 08:05»:** فتحها شخص غير الكاتب.`,
      ], after: [
        `في المشهد، كانت الملاحظة «كُتبت». وكان يمكن للكاتب أن يظن أن ذلك يكفي، إذ لا شيء يبيّن الفرق.`,
        `**«قُرئت» لا تعني «فُهمت» ولا «قُبلت».** اعرضها للملاحظات التي تغيّر عمل شخص آخر، لا لمراقبة الزملاء. وأخبر الفريق بما يُسجَّل. طريقة عمل هذا الانتظار مشروحة كاملة في [التطبيق بلا شبكة](${L.horsligne}).`,
      ] },
      { heading: 'أين توجد الملاحظة؟', body: [
        `إليك 30 ملاحظة مركّبة سيحتاجها زميل. الأولى هي ملاحظة البوابة. في هاتف الكاتب، تُقرأ الملاحظة إذا فكّر أحد في السؤال. وفي مجموعة الرسائل، تبقى على الشاشة حتى اليوم التالي، ويمكن إيجادها بالصعود في المحادثة خلال أسبوع، ثم تغيب عن النظر. وفي بطاقة الزبون، تُقرأ إذا فتح الزميل البطاقة. اختر المكان.`,
      ], visual: 'chemin', after: [
        `**هاتف كاتب الملاحظة:** أربع ملاحظات قُرئت في وقتها، وثمانٍ بعد فوات الوقت، و18 لم يقرأها أحد. **مجموعة الرسائل:** تسع في وقتها، وثمانٍ متأخرة، و13 لم تُقرأ. **بطاقة الزبون:** 18 في وقتها، وخمس متأخرة، وسبع لم تُقرأ.`,
        `**بطاقة الزبون مع عرض الملاحظة قبل الزيارة:** 28 في وقتها، وواحدة متأخرة، وواحدة لم تُقرأ. تخص هاتان الأخيرتان زبونين لم يكن مخططاً لهما شيء: لم يكن بوسع التطبيق أن يعرف اللحظة.`,
        `**الحل الأخير لا يكتب ملاحظات أفضل. إنه يختار اللحظة.** وملاحظة البوابة؟ تُقرأ متأخرة في الحالات الثلاث الأولى. وفي الرابعة، يقرؤها السائق صباح الخميس قبل الانطلاق.`,
        `**هذا هو سبب وضع الملاحظات داخل تطبيقك:** فهو يعرف زيارة اليوم وتسليم اليوم وتدخّل اليوم. أما الدفتر المنفصل فلا يعرفها. واجعل هذا العرض قصيراً: ثلاث ملاحظات على الأكثر، هي التي تغيّر شيئاً اليوم. وللاختيار بين تنبيه وعرض على الشاشة، انظر [الإشعارات](${L.notifs})؛ وللجولة، انظر [تطبيق سائق التوصيل](${L.livreur}).`,
      ] },
      { heading: 'الملاحظة ليست مهمة', body: [
        `الملاحظة تقول شيئاً. والمهمة تطلب شيئاً من شخص في تاريخ محدد. «تُغلق البوابة على الساعة 15:00» ملاحظة. و«الاتصال بالحارسة قبل الساعة 14:00» مهمة. ويجب أن تكفي لمسة واحدة للانتقال من هذه إلى تلك.`,
      ], list: [
        `**إلى مهمة:** تُنقل الجملة، ويختار الشخص من ومتى.`,
        `**إلى سطر في عرض السعر:** «احسبوا ستة أمتار من السكة» تصبح سطراً يُحدَّد سعره.`,
        `**إلى بطاقة الزبون:** «تغيّر الرقم» تقترح تصحيح الحقل، ويوافق شخص على ذلك.`,
      ], after: [
        `**يبقى الرابط في الاتجاهين.** تعرض المهمة الملاحظة التي جاءت منها، وتعرض الملاحظة «صارت مهمة، أُنجزت يوم الخميس». من دون هذا الرابط يُطلب الشيء نفسه مرتين. وما يلي ذلك مكانه [تسيير المهام](${L.taches}).`,
      ] },
      { heading: 'البحث عن جملة مكتوبة بلغتين', body: [
        `يكتب فريق جزائري «portail» أو «البوابة»، وأحياناً الاثنتين في الملاحظة نفسها. ويجب أن يتبعه البحث.`,
      ], list: [
        `**الزبون أولاً، ثم الكلمة.** انطلاقاً من البطاقة، يشمل البحث هذا الزبون. ويوسّعه زر إلى جميع الزبائن.`,
        `**علامات الحروف الفرنسية.** تذكر [صفحة FTS5](${L.fts})، وهي بحث النصوص في SQLite، أن التقسيم الافتراضي للكلمات يزيل العلامات عن حروف الكتابة اللاتينية. لذلك يمكن أن تجد «refrigere» كلمة «réfrigéré».`,
        `**أشكال الحروف العربية.** تلك القاعدة تخص الكتابة اللاتينية. ونستنتج منها أن الأشكال أ، إ، ا ثم ة، ه ثم ى، ي تحتاج إلى قاعدة تكتبونها أنتم. ضعها في دفتر الشروط.`,
        `**اختصارات الشركة.** «غ ت» لغرفة التبريد: قائمة قصيرة يحدّثها المكتب.`,
        `**تعرض النتيجة الجملة،** مع الزبون والتاريخ وعبارة «للتأكيد» إذا كانت قديمة.`,
      ], after: [
        `لأخطاء الكتابة والمرادفات وترتيب النتائج، انظر [البحث داخل التطبيق](${L.recherche}).`,
      ] },
      { heading: 'هل ما زالت صحيحة؟', body: [
        `الملاحظة القديمة خطيرة حين لا يعرف أحد هل ما زالت صحيحة. إليك 60 ملاحظة مركّبة، كُتبت على مدار السنة الماضية، 15 من كل نوع. ويفتح زميل كل واحدة منها مرة هذه السنة. وعلى فترات منتظمة يسأل التطبيق: «هل ما زال هذا صحيحاً؟» والملاحظة التي لم تعد صحيحة تُسحب عندئذ. اختر الفترة.`,
      ], visual: 'validite', after: [
        `**كل شهر:** ملاحظة واحدة فات أوانها وتُعرض كأنها صحيحة، لكن 475 سؤالاً للفريق خلال السنة. **كل ثلاثة أشهر:** ثلاث ملاحظات و173 سؤالاً. **كل ستة أشهر:** ست ملاحظات و94 سؤالاً. **كل 12 شهراً:** تسع ملاحظات و58 سؤالاً. **كل 24 شهراً:** 22 ملاحظة وأربعة أسئلة.`,
        `**لا توجد فترة واحدة تناسب الجميع.** رمز البوابة وتفضيل الزبون لا يتقادمان بالسرعة نفسها. ومع فترة لكل نوع، ثلاثة أشهر للحساسة، وستة للتسليم، و12 شهراً للتقنية، و24 شهراً للتجارية، يعطي الحساب نفسه ثلاث ملاحظات فات أوانها و54 سؤالاً. أي بقدر أمان السؤال كل ثلاثة أشهر، مع 119 سؤالاً أقل.`,
        `**اطرح السؤال على الشخص المناسب في المكان المناسب.** لا قائمة من 54 سطراً في الأول من جانفي، بل سطر واحد في نهاية الزيارة: «هل ما زالت البوابة تُغلق على الساعة 15:00؟»، مع ثلاثة أجوبة: «نعم» و«لا» و«لا أعرف».`,
        `وفي انتظار الجواب، يبقى عمر الملاحظة ظاهراً على الشاشة: «كُتبت قبل ثمانية أشهر، ولم تُؤكَّد». عندئذ يقرر القارئ وهو على علم.`,
      ] },
      { heading: 'من يقرأ الملاحظة؟', body: [
        `إليك 24 ملاحظة مركّبة. لكل واحدة قرّاء يحتاجونها، ولبعضها أشخاص لا ينبغي أن يروها. «يتأخر في الدفع، يجب الحذر» لا تُعرض على الزبون. ورمز جهاز الإنذار لا يعني إلا من يذهبون إلى المكان. حدّد المجموعات التي تستلم كل الملاحظات. مجموعة واحدة مفتوحة في البداية: المندوبون.`,
      ], visual: 'lecteurs', after: [
        `**المندوبون وحدهم:** ثلاث ملاحظات تصل إلى كل من يحتاجها، وثلاث يراها شخص لا ينبغي أن يراها. **المجموعات الخمس:** 24 ملاحظة تصل، و12 يراها شخص لا ينبغي أن يراها. يستفيد الجميع، ومنهم من لم يكن يجب أن تصل إليه.`,
        `**لا توجد تركيبة من التركيبات الاثنتين والثلاثين تعطي 24 وصفراً.** لقد حسبناها كلها. لذلك فالاختيار بين «مشاركة كل شيء» و«عدم مشاركة أي شيء» سؤال في غير محله.`,
        `**قاعدة لكل نوع من الملاحظات تعطي 24 وصفراً** في المثال نفسه:`,
      ], ordered: [
        `**تسليم:** السائقون والمكتب والزبون.`,
        `**تقنية:** التقنيون والمكتب.`,
        `**تجارية:** المندوبون والمكتب.`,
        `**حساسة:** التقنيون والسائقون، أي من يذهبون إلى المكان.`,
      ] },
      { heading: 'خاصة أم مشتركة: قلها على الزر', body: [
        `يجب أن يعرف الشخص من سيقرأ جملته قبل أن يكتبها، لا بعد ذلك.`,
      ], list: [
        `**الزر يحمل الجواب:** «الاحتفاظ بها لي»، «مشاركة مع السائقين والمكتب».`,
        `**النوع يختار القرّاء،** ويمكن للشخص أن يحذف بعضهم.`,
        `**إضافة الزبون** تتطلب تأكيداً منفصلاً، مع عرض الجملة كما سيراها.`,
        `**الملاحظة الخاصة تبقى ممكنة.** لا تفيد إلا كاتبها، والشاشة تقول ذلك.`,
      ], after: [
        `**لمشاركة كل شيء مع الجميع ثمن: من يعرف أن الجميع يقرؤه قد يكتب أقل، وبصراحة أقل.** لذلك قرّر حسب النوع، وأطلع الفريق على القاعدة.`,
        `**عن الأشخاص، اكتب وقائع يمكنك أن تقرأها بصوت مرتفع أمام الزبون.** «يطلب جواباً مكتوباً قبل كل زيارة» واقعة مفيدة. أما «زبون صعب» فحكم لا يساعد أحداً على تحضير الزيارة.`,
      ] },
      { heading: 'ما لا يجب أن يُكتب في الملاحظة', body: [
        `الحقل الحر يقبل كل شيء. هذه قوته، وهي أيضاً سبب وجود قائمة قصيرة بجانبه.`,
      ], list: [
        `**كلمة مرور.** يمكن للتطبيق أن ينتبه إلى عبارة «كلمة المرور:» ويقترح مكاناً آخر.`,
        `**رقم بطاقة بنكية.** القاعدة نفسها.`,
        `**تفصيل صحي** لا يحتاجه العمل.`,
        `**معلومة عن شخص آخر** لا علاقة له بالزيارة.`,
      ], after: [
        `رمز البوابة أو جهاز الإنذار حالة خاصة: مفيد وحساس. أعطه نوعه، وقرّاءه، وإخفاءً تلقائياً، ومدة قصيرة.`,
        `لا تقدّم هذه الصفحة رأياً قانونياً. ما يجوز لشركتك أن تكتبه عن شخص، والمدة التي يمكنها أن تحتفظ به خلالها، سؤالان لمحامي الشركة.`,
      ] },
      { heading: 'هاتف ضائع، وزميل يغادر', body: [
        `حدثان عاديان. حضّر الشاشة قبل وقوعهما.`,
      ], list: [
        `**ما يبقى في الهاتف.** ملاحظات اليوم والأسبوع، مشفّرة. لا التاريخ الكامل لكل الزبائن.`,
        `**النسخ المنسية.** تذكر منظمة OWASP، في صفحتها M9 عن التخزين غير الآمن في تطبيقات الهاتف، التخزين المؤقت للبيانات الحساسة دون حماية ضمن المخاطر. اطلب قائمة ما يحتفظ به التطبيق، وأين.`,
        `**يُقطع الوصول من المكتب،** عن جهاز أو عن شخص.`,
        `**ما لم يُرسل بعد يضيع.** وتعرض شاشة المكتب تاريخ آخر إرسال من كل جهاز.`,
        `**عند مغادرة موظف،** تبقى ملاحظاته المشتركة في بطاقة الزبون، مع اسمه والتاريخ. وتخضع ملاحظاته الخاصة لقاعدة مكتوبة مسبقاً يعرفها الجميع.`,
      ], after: [
        `**تبقى ملاحظاته مع الزبون، لا في جيبه.** تُكتب القاعدة في دفتر الشروط وتُعرض على الفريق في اليوم الأول. أما أسئلة حقوق الموظف فلمحامي الشركة.`,
      ] },
      { heading: 'التصحيح والحذف دون محو التاريخ', body: [
        `الملاحظة تُصحَّح: صارت البوابة تُغلق على الساعة 16:00. ويجب أن يبقى ما كان الفريق يقرؤه بالأمس متاحاً.`,
      ], preOrdered: [
        `**التصحيح ينشئ نسخة جديدة،** مع الكاتب والساعة.`,
        `**تعرض الشاشة آخر نسخة،** ويفتح رابط «نسختان» ما قبلها.`,
        `**يمكن التراجع عن الحذف** خلال مدة تحددها أنت، ثلاثين يوماً مثلاً.`,
        `**بعد ذلك يكون المحو حقيقياً،** حتى في النسخ التي تشملها القاعدة.`,
      ], after: [
        `قرّر من يستطيع حذف ملاحظة شخص آخر. «لا أحد، لكن يمكن لكل واحد أن يصرّح بأنها خاطئة» قاعدة ممكنة: تُسحب الملاحظة من العرض، ويُبلَّغ كاتبها.`,
      ] },
      { heading: 'تطبيق ملاحظات بالذكاء الاصطناعي: ثلاث خدمات وقاعدة', body: [
        `يمكن للذكاء الاصطناعي أن يساعد في ثلاثة مواضع. هو يقترح، والقرار يبقى لشخص.`,
      ], list: [
        `**اقتراح النوع والزبون** انطلاقاً من الجملة. ويؤكد الشخص بلمسة.`,
        `**اختصار ثماني ملاحظات قبل زيارة** في ثلاثة أسطر.`,
        `**إيجاد الجملة** التي تجيب عن «متى تُغلق بوابتهم؟».`,
      ], after: [
        `**القاعدة: كل جملة من الملخص تفتح الملاحظة الأصلية.** الملخص بلا رابط لا يمكن التحقق منه. وحين لا تقول الملاحظات شيئاً، يجيب الذكاء الاصطناعي: «لا توجد ملاحظة عن هذه النقطة». لا يكمل الناقص، ولا يخمّن ساعة أو اسماً.`,
        `**يمكن إعداد الملخص على الهاتف، ضمن حدود.** تصف [صفحة ML Kit عن التلخيص](${L.genai}) واجهة في نسخة تجريبية، على Android ابتداءً من مستوى API 26: من نقطة واحدة إلى ثلاث نقاط، ونص مُدخل يقل عن 4000 وحدة نصية (token). واللغات المذكورة هي الإنجليزية واليابانية والكورية، وقد قُرئت الصفحة في 31 ديسمبر 2026. لا العربية بينها ولا الفرنسية: خطّط لنموذج آخر لملاحظاتك.`,
        `قِس بملاحظاتك أنت: خذ ثلاثين ملخصاً وعُدّ الجمل التي لا يقولها الأصل. العدد الصحيح هو صفر. ولكي لا تخرج هذه الملاحظات، يمكن أن يعمل [ذكاء اصطناعي خاص](${L.ai}) على خوادمك. ولسؤال كل وثائقك، انظر [مساعد الشركة](${L.chatbot}).`,
      ] },
      { heading: 'العربية والفرنسية في القائمة نفسها', body: [
        `للواجهة لغة واحدة. ولكل ملاحظة لغتها.`,
      ], list: [
        `**اتجاه الملاحظة** تحدده حروفها الأولى: من اليمين إلى اليسار إذا بدأت بالعربية، ومن اليسار إلى اليمين إذا بدأت بالفرنسية.`,
        `**تجمع القائمة الاثنتين** دون أن يتغير مكان التاريخ أو اسم الزبون.`,
        `**تحافظ الأعداد على ترتيبها:** «15:00» تُقرأ بالطريقة نفسها في اللغتين.`,
        `**لأنواع الملاحظات** رقم واحد واسمان. ملاحظة «livraison» تبقى ملاحظة «تسليم» عند زميل آخر.`,
        `**لا يترجم التطبيق وحده.** الترجمة المقترحة تحمل كلمة «ترجمة»، والأصل على بعد لمسة.`,
      ], after: [
        `للشاشات من اليمين إلى اليسار قواعدها: انظر [التطبيق بالعربية والفرنسية](${L.langues}).`,
      ] },
      { heading: 'ورقة ملاحظة مملوءة', body: [
        `هذه ملاحظة المشهد، لكن هذه المرة في تطبيق يوصلها. الورقة مركّبة.`,
      ], list: [
        `**ما تتبعه:** الزبون حمدي، مستودع الرويبة، البطاقة 0231.`,
        `**النوع:** تسليم.`,
        `**الجملة:** «التسليم من الساحة الخلفية. تُغلق البوابة على الساعة 15:00. اطلب الحارسة.»`,
        `**الكاتب:** المندوب. **كُتبت:** الاثنين 7 ديسمبر 2026 على الساعة 10:42، بلا شبكة.`,
        `**أُرسلت:** الاثنين 7 ديسمبر 2026 على الساعة 10:51.`,
        `**تُؤكَّد في:** 7 جوان 2027، بعد ستة أشهر.`,
        `**القرّاء:** السائقون والمكتب والزبون.`,
        `**قرأها:** المكتب، الاثنين على الساعة 11:20؛ والسائق، الخميس 10 ديسمبر على الساعة 08:05، قبل الانطلاق.`,
        `**صارت مهمة:** «الاتصال بالحارسة قبل الساعة 14:00»، للمكتب، يوم الخميس. أُنجزت.`,
        `**عدد النسخ:** نسخة واحدة.`,
      ], after: [
        `سطر «قرأها» هو السطر المهم. ومع الشاشة القديمة كان سيبقى فارغاً.`,
      ] },
      { heading: 'الورقة نفسها فارغة، للنسخ', body: [
        `انسخ هذه الأسطر. واملأها باليد لعشر ملاحظات من هذا الأسبوع: سترى أيها بلا قارئ.`,
      ], list: [
        `**ما تتبعه (زبون أو موقع أو آلة):** [ ]`,
        `**النوع:** [تسليم؛ تقنية؛ تجارية؛ حساسة]`,
        `**الجملة:** [فكرة واحدة فقط]`,
        `**الكاتب والتاريخ والساعة:** [ ]`,
        `**أُرسلت في:** [ ]`,
        `**تُؤكَّد في:** [ ]`,
        `**القرّاء:** [مجموعات]`,
        `**من قرأها ومتى:** [ ]`,
        `**صارت مهمة أو سطراً في عرض سعر أو تصحيحاً:** [ ]`,
        `**عدد النسخ:** [ ]`,
      ] },
      { heading: 'إدخال الملاحظات القديمة', body: [
        `توجد سنوات من الملاحظات في الهواتف والدفاتر. واستيرادها كلها يملأ التطبيق بملاحظات بلا زبون وبلا تاريخ.`,
      ], preOrdered: [
        `**اختر الملاحظات الخمسين المفيدة.** يقترح كل شخص عشراً، وهو يفكر في زيارات الشهر القادم.`,
        `**انقلها إلى الورقة الجديدة،** مع زبون ونوع. والمراجعة جزء من العمل.`,
        `**ضع عليها عبارة «للتأكيد».** يُحسب عمرها من يوم كتابتها، لا من يوم استيرادها.`,
        `**اترك الباقي مكانه.** الملاحظة التي تنقص حقاً سيطلبها أحد، وتدخل في ذلك اليوم.`,
      ], after: [
        `لا تُستورد الملاحظات الشخصية لموظف نيابة عنه. هو الذي يختار ما يسلّمه.`,
      ] },
      { heading: 'النسخة الأولى: زبون، وأربعة أنواع، وخمسة أشخاص', body: [
        `نسخة أولى ضيقة تبيّن بسرعة هل تصل الملاحظة.`,
      ], preOrdered: [
        `**شيء واحد تتبعه الملاحظة:** الزبون.`,
        `**أربعة أنواع من الملاحظات:** تسليم، وتقنية، وتجارية، وحساسة.`,
        `**خمسة أشخاص:** مندوبان، وتقني، وسائق، وشخص في المكتب.`,
        `**شاشة واحدة قبل الزيارة،** فيها ثلاث ملاحظات على الأكثر.`,
        `**الكتابة بلا شبكة،** منذ البداية. فإضافتها لاحقاً تفرض تغيير طريقة حفظ الملاحظات.`,
        `**سؤال «هل ما زال هذا صحيحاً؟»** في نهاية الزيارة.`,
      ], after: [
        `يمكن أن ينتظر: الكتابة بالإصبع، وملخصات الذكاء الاصطناعي، والآلات والمواقع، والعرض على الزبون.`,
      ] },
      { heading: 'تسعة أخطاء تبحث عنها في العرض التجريبي', body: [
        `أحضر ثلاثاً من جملك الحقيقية مع إخفاء الأسماء. واطلب رؤية كل حالة.`,
      ], list: [
        `**ملاحظة بلا زبون** تُحفظ دون أي تنبيه.`,
        `**استمارة** مكان جملة.`,
        `**كلمة «أُرسلت»** تظهر في وضع الطيران.`,
        `**تصحيح ضائع** حين يعود هاتفان إلى الشبكة.`,
        `**ملاحظة عمرها سنتان** تُعرض كأنها من الأمس.`,
        `**قرّاء يُكتشفون بعد الكتابة،** ولا تذكرهم شاشة الكتابة.`,
        `**ملخص بلا رابط** إلى الملاحظات الأصلية.`,
        `**بحث يفشل** مع «refrigere» أو مع «الى» مكان «إلى».`,
        `**وعد بشأن الإملاء بالدارجة** دون تجربة مع فرقك.`,
      ] },
      { heading: 'الشهر الأول: خمسة أشياء تُعدّ', body: [
        `لا نعلن هنا أي مكسب. سجّل وضع اليوم قبل البدء، وإلا فلن تجد ما تقارن به.`,
      ], list: [
        `**الزيارات التي لها ملاحظة،** من مجموع الزيارات.`,
        `**الملاحظات التي فتحها شخص غير كاتبها.** هذا أهم عدد.`,
        `**الملاحظات التي قُرئت قبل الزيارة،** لا بعدها.`,
        `**الملاحظات التي صارت مهام.**`,
        `**الملاحظات المؤكَّدة أو المسحوبة.**`,
      ], after: [
        `ملاحظات كثيرة مكتوبة وقليلة مفتوحة: لقد بنيت دفتراً. انظر عندئذ إلى شاشة ما قبل الزيارة، لا إلى شاشة الكتابة.`,
      ] },
      { heading: 'اثنتا عشرة جملة لدفتر الشروط', body: [
        `كل جملة منها يمكن التحقق منها. ولبنية الوثيقة، انظر [دفتر الشروط](${L.cahier}).`,
      ], preOrdered: [
        `تُكتب الملاحظة من بطاقة زبون أو من زيارة اليوم؛ والملاحظة التي لا تتبع شيئاً تظهر في قائمة «للربط».`,
        `يُضاف التاريخ والساعة والكاتب دون كتابة؛ والحقول الإلزامية اثنان على الأكثر.`,
        `يُحفظ النص أثناء الكتابة؛ ولا تمحو مكالمة أو إغلاق للتطبيق شيئاً.`,
        `قبل أول إملاء، تبيّن الشاشة هل يخرج الصوت من الهاتف.`,
        `يُحفظ الصوت حتى المصادقة على النص، ثم يُحذف بعد مدة مكتوبة.`,
        `يمكن كتابة الملاحظة وتصحيحها وقراءتها بلا شبكة؛ ولا تظهر كلمة «أُرسلت» إلا بعد تأكيد الخادم.`,
        `عند تصحيحين للسطر نفسه، تُعرض النسختان مع كاتبيهما على شخص يختار.`,
        `يتوقف القرّاء على نوع الملاحظة، ويظهرون قبل الحفظ.`,
        `تُعرض الملاحظات المعنية قبل زيارة أو تسليم مخطط له، ثلاثاً على الأكثر.`,
        `لكل نوع من الملاحظات مدة تأكيد؛ والملاحظة غير المؤكَّدة تعرض عمرها.`,
        `يتجاهل البحث علامات الحروف الفرنسية وأشكال الحروف العربية المذكورة في الملحق.`,
        `كل جملة من ملخص يعدّه الذكاء الاصطناعي تفتح الملاحظة الأصلية؛ وإذا لم توجد ملاحظة، يقول ذلك.`,
      ] },
      { heading: 'استلام التطبيق بهاتفين وملاحظة واحدة', body: [
        `لا تحتاج إلى أي معرفة تقنية. تحتاج إلى هاتفين وزميل ونصف ورقة.`,
      ], list: [
        `**اكتب ملاحظة من عشرة أسطر** وافتحها على الهاتفين.`,
        `**شغّل وضع الطيران على الهاتفين.**`,
        `**صحّحا ثلاثة أسطر على كل هاتف،** منها سطر مشترك. وسجّلاها على الورقة.`,
        `**تحقق من الكلمة الظاهرة:** «كُتبت»، لا «أُرسلت».`,
        `**أعد الشبكة،** هاتفاً بعد الآخر.`,
        `**عُدّ التصحيحات الموجودة.** يجب أن تكون ستة، مع السطر المشترك في نسختين.`,
        `**افتح الملاحظة بحساب سائق،** ثم بحساب زبون. يرى كل واحد ما تسمح به القاعدة.`,
        `**احذف الملاحظة، ثم استرجعها.** بقي الاسم والساعة.`,
      ], after: [
        `لتنظيم التجربة وتسجيل العيوب، انظر [دفتر الاستلام](${L.recette}).`,
      ] },
      { heading: 'اثنتا عشرة حالة: ما يفعله التطبيق وما يقرؤه الشخص', body: [
        `لكل حالة: الفعل، ثم الجملة المعروضة.`,
      ], list: [
        `**لا شبكة.** تُحفظ الملاحظة. «كُتبت على هذا الهاتف. ستُرسل عند عودة الشبكة.»`,
        `**مكالمة أثناء الكتابة.** المسودة سليمة. «ملاحظتك تنتظرك: هل تتابع؟»`,
        `**كاتبان والسطر نفسه.** تظهر النسختان. «السطر الخامس: نسختان. أيهما الصحيحة؟»`,
        `**اختيار زبون خاطئ.** تُنقل الملاحظة، ويُسجَّل النقل. «نُقلت من حمدي إلى حميدي. هل تتراجع؟»`,
        `**إملاء وسط الضجيج.** يُحفظ الصوت. «نص للمراجعة. هل تستمع إلى التسجيل؟»`,
        `**زبون تغيّر اسمه.** تتبع الملاحظات رقمه. «الاسم السابق: مستودع الجنوب.»`,
        `**زبونان بالاسم نفسه.** تظهر المدينة والرقم. «حمدي في الرويبة، البطاقة 0231، أم حمدي في سطيف، البطاقة 0418؟»`,
        `**الكاتب غادر الشركة.** تبقى الملاحظة. «كتبها زميل سابق. تُؤكَّد في الزيارة القادمة.»`,
        `**ملاحظة قديمة جداً.** تظهر مع عمرها. «لم تُؤكَّد منذ ثمانية أشهر. هل ما زال هذا صحيحاً؟»`,
        `**حذف بالخطأ.** تحتفظ بها السلة. «حُذفت اليوم. يمكن استرجاعها خلال 30 يوماً.»`,
        `**ملاحظة طويلة جداً.** يقترح التطبيق تقسيمها. «هنا ثلاث أفكار. هل نجعلها ثلاث ملاحظات؟»`,
        `**كلمة مرور في الملاحظة.** يتوقف الحفظ مؤقتاً. «يبدو هذا كلمة مرور. هل نحذفها؟»`,
      ], after: [
        `حالة أخرى: أُلغيت الزيارة. لا تظهر الملاحظات المحضّرة لها في ذلك اليوم، وتعود مع التاريخ الجديد.`,
      ] },
      { heading: 'عشر كلمات للحديث مع الفريق التقني', body: [
        `جملة لكل كلمة.`,
      ], list: [
        `**المزامنة (sync):** التبادل الذي يعيد الاتفاق بين الهواتف والخادم.`,
        `**التعارض (conflict):** تغييران في الموضع نفسه، لم ير أحدهما الآخر.`,
        `**CRDT:** طريقة لترتيب البيانات تسمح لنسخ عُدّلت كل منها على حدة بأن تلتقي.`,
        `**آخر كتابة تفوز (last write wins):** القاعدة التي تحتفظ بأحدث تعديل وتترك الآخر.`,
        `**فهرس النص الكامل (full-text index):** الجدول الذي يسمح بإيجاد كلمة في كل الملاحظات.`,
        `**تقسيم الكلمات (tokenizer):** القاعدة التي تحدد أين تبدأ الكلمة، وأي علامات تُحسب.`,
        `**تاريخ النسخ (version history):** نسخ الملاحظة المتتالية، مع الكاتبين والساعات.`,
        `**قاعدة الوصول (access rule):** الشرط الذي يتحقق منه الخادم قبل عرض ملاحظة.`,
        `**نموذج على الجهاز (on-device model):** ذكاء اصطناعي يعمل داخل الهاتف دون إرسال النص.`,
        `**حذف قابل للتراجع (soft delete):** ملاحظة مخفية يمكن استرجاعها خلال مدة محددة.`,
      ] },
      { heading: 'أفضل الشركات لإنشاء تطبيق ملاحظات في الجزائر', body: [
        `هذه الصفحة لا ترتّب أحداً. انطلق من قوائم تذكر مصادرها، واحتفظ بثلاث شركات، واطرح على كل منها الأسئلة نفسها.`,
      ], list: [
        `[مقارنة شركات تطوير التطبيقات في الجزائر](${L.topapp})`,
        `[شركات تطوير تطبيقات الهاتف](${L.entapp})`,
        `[برامج CRM في الجزائر](${L.crmliste})، إذا كان منتج موجود يكفي`,
      ], after: [
        `هذه القوائم لم تتحقق من خبرة هذه الشركات في الملاحظات المشتركة. إليك ستة أسئلة لها جميعاً، ومنها شركتنا. **اطلب شاشة أو وثيقة، لا وعداً.**`,
      ], ordered: [
        `**«شخصان يصحّحان الملاحظة نفسها بلا شبكة: ماذا يحدث؟»**`,
        `**«من يملك ملاحظات موظف يغادر الشركة؟»**`,
        `**«إلى أين يذهب الصوت عند الإملاء؟»**`,
        `**«كيف يرى السائق الملاحظة دون أن يبحث عنها؟»**`,
        `**«ماذا يحدث لملاحظة لم يؤكدها أحد منذ سنة؟»**`,
        `**«كيف تعرفون أن الملخص لا يقول أكثر مما في الملاحظات؟»**`,
      ] },
      { heading: 'Symloop وما تعرفه فرقك الآن', body: [
        `Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. تبني برمجيات حسب الطلب وتطبيقات iOS وAndroid ومنصات ويب وحلول SaaS وأنظمة ذكاء اصطناعي، منها الذكاء الاصطناعي الخاص على خوادم الزبون أو في أوروبا.`,
      ], list: [
        `**نطاق عمل مكتوب قبل البدء.** يمكن أن تدخل فيه جمل هذه الصفحة الاثنتا عشرة كما هي.`,
        `**عرض تجريبي كل أسبوعين.** أحضر إليه هاتفين في وضع الطيران.`,
        `**الشيفرة والحسابات باسم الزبون.** أما أي قاعدة أخرى، مثل مدة حفظ التسجيلات، فاطلب كتابتها في نطاق العمل.`,
        `**تقييم 5.0 على Clutch،** يُقرأ في مصدره.`,
      ], after: [
        `تعال بعشر ملاحظات من فرقك مع إخفاء الأسماء، وبقصة زيارة كانت فيها المعلومة موجودة ولم تصل. انظر [تطوير البرمجيات](${L.soft}) و[تطبيقات الهاتف](${L.mobile})، ثم [راسلنا](${L.contact}).`,
      ] },
      { heading: 'اثنا عشر سؤالاً عن تطبيق الملاحظات', faq: [
        { q: 'ما هو تطبيق تدوين الملاحظات المناسب للهاتف؟', a: `للحاجة الشخصية، ما هو موجود على هاتفك الآن. يسمح تطبيق الملاحظات على iPhone بمشاركة ملاحظة أو مجلد، للتعديل أو للعرض. ويسمح Google Keep بدعوة أشخاص يعدّلون الملاحظة. ولا معنى لتطبيق خاص بك إلا إذا وجب أن تتبع الملاحظة زبوناً.` },
        { q: 'تطبيق ملاحظات أم CRM؟', a: `إذا كان لديك CRM، فمكان الملاحظات فيه، على بطاقة الزبون. تحقق من شيئين: هل يستطيع سائق أو تقني قراءتها، وهل تظهر قبل الزيارة؟ إذا كان الجواب لا، فهذا هو الجزء الذي يجب بناؤه أو ربطه.` },
        { q: 'هل يمكن الإملاء بالدارجة؟', a: `يجب أن تجرّب ذلك مع فرقك، دون وعد. خذ عشرين جملة حقيقية تُقال في الضجيج المعتاد، وعُدّ ما خرج منها صحيحاً. احتفظ بالصوت حتى المراجعة، واترك الكتابة ممكنة دائماً.` },
        { q: 'هل يعمل التطبيق بلا شبكة؟', a: `نعم، إذا بُني على ذلك منذ البداية. تتم الكتابة والتصحيح والقراءة بلا شبكة، ثم يأتي الإرسال. وتفرّق الشاشة بين «كُتبت» و«أُرسلت».` },
        { q: 'من يرى ملاحظتي؟', a: `المجموعات المحددة لنوعها، وتظهر على الزر قبل الحفظ. في مثالنا المركّب، لا توجد بين 32 تركيبة من المجموعات تركيبة تناسب الملاحظات الأربع والعشرين؛ أما القاعدة حسب النوع فتناسبها.` },
        { q: 'ماذا يحدث إذا عدّل شخصان الملاحظة نفسها؟', a: `اطلب الدمج سطراً بسطر. في مثالنا، يحفظ التصحيحات الستة ويترك سطراً واحداً للمراجعة. أما قاعدة آخر نسخة فتضيّع ثلاثة منها دون أي تنبيه.` },
        { q: 'هل يمكن استيراد ملاحظات هواتفنا؟', a: `نعم، لكن ليس كلها. اختر الخمسين التي ستفيد الشهر القادم، وأعطها زبوناً ونوعاً، وضع عليها عبارة «للتأكيد». وكل موظف يختار بنفسه ما يسلّمه.` },
        { q: 'هل يستطيع الذكاء الاصطناعي تلخيص ملاحظاتنا؟', a: `نعم، بقاعدة واحدة: كل جملة من الملخص تفتح الملاحظة الأصلية. وتحقق من اللغة أيضاً. التلخيص على الجهاز في ML Kit يذكر الإنجليزية واليابانية والكورية، وقد قُرئت صفحته في 31 ديسمبر 2026. قِس بملاحظاتك أنت.` },
        { q: 'هل يمكن الكتابة باليد على الشاشة؟', a: `نعم. يعمل الحبر الرقمي في ML Kit بلا شبكة، وفي قائمته العربية والفرنسية. جرّبه مع خمسة أشخاص من فريقك قبل أن تقرر.` },
        { q: 'ماذا يحدث للملاحظات حين يغادر موظف؟', a: `تبقى ملاحظاته المشتركة في بطاقة الزبون مع اسمه. ويُقطع وصوله. اكتب القاعدة قبل اليوم الأول، واطرح الأسئلة القانونية على محامي الشركة.` },
        { q: 'ملاحظة أم مهمة؟', a: `الملاحظة تقول شيئاً، والمهمة تطلب شيئاً من شخص في تاريخ محدد. لمسة واحدة تحوّل هذه إلى تلك، ويبقى الرابط ظاهراً في الجهتين.` },
        { q: 'من أين نبدأ؟', a: `اسأل خمسة أشخاص عن آخر مرة قالوا فيها «كنت قد كتبت ذلك». واكتب لكل قصة من كان يجب أن يقرأ الملاحظة، ومتى. هكذا تحصل على قرّائك ولحظاتك.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'لم يكن ينقص هذه الملاحظة شيء سوى قارئ.' },
      { after: 6, text: 'ثمن كل حقل إلزامي ملاحظات لن يكتبها أحد.' },
      { after: 12, text: 'الحل الأخير لا يكتب ملاحظات أفضل. إنه يختار اللحظة.' },
    ],
    cta: { eyebrow: 'زياراتكم وفرقكم وزبائنكم', title: 'من كان يعرف ذلك عندكم؟', body: 'أرسلوا إلينا عشر ملاحظات من فرقكم مع إخفاء الأسماء، وزيارة واحدة كانت فيها المعلومة موجودة ولم تصل إلى الشخص المناسب. Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. نطاق عمل مكتوب قبل البدء، وعرض تجريبي كل أسبوعين، والشيفرة والحسابات باسمكم.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.crm, kind: 'مبيعات', name: 'برنامج CRM: الزبائن والمتابعة وعروض الأسعار' },
      { href: L.taches, kind: 'الفريق', name: 'تسيير المهام: من يفعل ماذا ومتى' },
      { href: L.horsligne, kind: 'ميدان', name: 'الإدخال بلا شبكة والإرسال لاحقاً' },
      { href: L.transcription, kind: 'صوت', name: 'من التسجيل إلى محضر الاجتماع' },
      { href: L.livreur, kind: 'توصيل', name: 'تطبيق سائق التوصيل: الإثبات والجولة' },
      { href: L.crmliste, kind: 'قائمة بمصادرها', name: 'برامج CRM في الجزائر' },
    ] },
  },
};

const KEYWORDS = "application prise de notes, application de prise de notes, application bloc note, logiciel prise de notes, application de prise de note ia, notes vocales, notes partagées en équipe, application notes Algérie, note taking app, note taking software, notepad app, AI note taking app, تطبيق ملاحظات, تطبيق تدوين الملاحظات, ملاحظات صوتية, برنامج ملاحظات";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}

export async function getStaticProps({ locale }) {
  return { props: { ...(await serverSideTranslations(locale, ['common'])) } };
}
