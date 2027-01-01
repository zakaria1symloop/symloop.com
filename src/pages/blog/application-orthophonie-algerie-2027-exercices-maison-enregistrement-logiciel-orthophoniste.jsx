import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/application-orthophonie-algerie-2027-exercices-maison-enregistrement-logiciel-orthophoniste.mjs';

const SLUG = 'application-orthophonie-algerie-2027-exercices-maison-enregistrement-logiciel-orthophoniste';
const FIGURES = ['bravo', 'ecoutes', 'criteres', 'distance', 'bocaux'];
const DATE = '2027-01-01';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  topapp: '/top-entreprises-developpement-application-algerie/',
  entapp: '/entreprises-developpement-application-mobile-algerie/',
  surmesure: '/developpement-logiciel-sur-mesure-algerie/',
  cabinet: '/blog/logiciel-de-gestion-cabinet-medical-algerie-2027-agenda-salle-d-attente-dossier-patient-ordonnances-imprimees-recettes-du-jour-qui-voit-quoi/',
  kine: '/blog/logiciel-kine-algerie-2027-application-seances-prescrites-bilan-exercices-a-domicile-agenda/',
  psy: '/blog/logiciel-psychologue-algerie-2027-application-psychologue-en-ligne-agenda-seances-notes/',
  educ: '/blog/application-educative-pour-enfants-algerie-2027-apprendre-a-lire-voix-arabe-francais-parents/',
  transc: '/blog/logiciel-transcription-audio-en-texte-algerie-2027-compte-rendu-de-reunion-ia-arabe-darija/',
  agenceia: '/blog/agence-ia-algerie-2027-choisir-une-entreprise-d-intelligence-artificielle-essai-sur-vos-donnees-cout/',
  langues: '/blog/application-en-arabe-et-en-francais-algerie-2027-droite-a-gauche-chiffres-dates-polices-traductions-darija-ce-qu-on-construit/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  heberg: '/blog/heberger-application-algerie-ou-europe-2027-ou-mettre-serveurs-et-donnees-latence-paiement-sauvegardes-reprise-montage-mixte/',
  secu: '/blog/comment-securiser-une-application-mobile-ou-web-en-algerie-2027-donnees-clients-acces-verifies-sur-le-serveur-mots-de-passe-haches-mises-a-jour/',
  notif: '/blog/notifications-application-algerie-2027-push-sms-whatsapp-boite-in-app-quel-canal-pour-quel-message-pourquoi-elles-n-arrivent-pas-cout-par-envoi/',
  deploy: '/blog/deployer-un-modele-ia-sur-ses-serveurs-algerie-2027-llm-prive-quel-modele-quelle-machine-cout-par-requete-quand-rester-sur-une-api/',
  cahier: '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/',
  recette: '/blog/cahier-de-recette-informatique-algerie-2027-exemple-rempli-tester-une-application-avant-de-signer/',
  adapt: 'https://docs.cloud.google.com/speech-to-text/docs/adaptation-model',
  gstt: 'https://docs.cloud.google.com/speech-to-text/docs/speech-to-text-supported-languages',
  etude1: 'https://arxiv.org/abs/2404.17394',
  etude2: 'https://arxiv.org/abs/2503.04710',
  mediarec: 'https://developer.android.com/media/platform/mediarecorder',
  micj: 'https://developer.apple.com/documentation/bundleresources/information-property-list/nsmicrophoneusagedescription',
  sprec: 'https://developer.android.com/reference/android/speech/SpeechRecognizer',
  playfam: 'https://support.google.com/googleplay/android-developer/answer/9893335',
  appstore: 'https://developer.apple.com/app-store/review/guidelines/',
};

const CONTENT = {
  fr: {
    kind: 'Orthophonistes, cabinets, centres, écoles, associations, porteurs de projet · Algérie · 2027',
    title: 'Application d’orthophonie en Algérie (2027) : 40 bravos, et l’enfant disait encore « tamion »',
    dek: 'Donner des exercices à la maison est la partie rapide. Ce qui décide de la valeur de l’application, c’est ce qu’elle fait de la voix de l’enfant : qui écoute, qui juge, ce qui est gardé, et ce que l’orthophoniste trouve le samedi en ouvrant le dossier.',
    publishedAt: 'Janvier 2027', readTime: '40 min de lecture', author: 'Symloop', about: ['Application d’orthophonie', 'Logiciel d’orthophonie', 'Logiciel pour orthophoniste', 'Application d’orthophonie pour enfant', 'Exercices d’orthophonie à la maison', 'Enregistrement de la voix', 'Reconnaissance vocale des enfants', 'Application mobile en Algérie'],
    intro: [
      `**Application d’orthophonie : en construire une qui donne des exercices est vite fait ; ce qui décide de sa valeur, c’est ce qu’elle fait de la voix de l’enfant.** Qui écoute, qui juge, ce qui est gardé, et ce que l’orthophoniste trouve le samedi en ouvrant le dossier : voilà les quatre décisions de cette page.`,
      `Elle s’adresse à un ou une orthophoniste, à un cabinet de plusieurs personnes, à un centre, à une école ou à une association qui travaille avec cette profession, et au porteur de projet qui a une idée d’exercices de parole. Aucune connaissance en programmation n’est nécessaire.`,
      `**Vous cherchez un exercice pour ce soir, ou vous vous posez une question sur la parole d’un enfant ?** Cette page n’y répond pas, et une application non plus : cette question se pose à un professionnel.`,
      `**Les exemples sont construits :** l’enfant, le cabinet, les dix mots, les 40 essais, les 30 enfants, les enregistrements de 6 secondes, le catalogue de 240 mots, les niveaux sonores et les circuits. Ils montrent un mécanisme et ne décrivent personne. Sont réels les faits tirés des pages citées, lues le 1er janvier 2027, et l’arithmétique du son ; ces pages peuvent changer.`,
    ],
    sections: [
      { heading: 'Quarante bravos en quatre soirs', body: [
        `La scène est construite pour l’exemple. Un enfant de six ans a dix mots à répéter à la maison, quatre soirs dans la semaine : 40 essais. Le son travaillé est « k », au début du mot.`,
      ], preOrdered: [
        `**Le soir, l’enfant voit un camion** et dit « tamion ».`,
        `**L’application écoute et écrit « camion ».** C’est le mot attendu. Elle affiche « Bravo ! ».`,
        `**Dans 24 essais sur 40, l’enfant dit « t »** à la place de « k ». Dans les 16 autres, le « k » est là. L’application affiche « Bravo ! » 40 fois.`,
        `**Le samedi, l’orthophoniste ouvre le dossier :** 100 % de réussite.`,
        `**L’enfant entre, voit l’image,** et dit « tamion ».`,
      ], after: [
        `**Rien n’était en panne.** Un outil de transcription cherche le mot que la personne a probablement voulu dire. Ici, le travail portait exactement sur l’écart entre le mot voulu et le mot dit, et l’outil a effacé cet écart 24 fois.`,
        `Il s’agit de l’application construite de notre scène. Cette page ne dit pas qu’une application existante se comporte ainsi ; elle donne de quoi le vérifier.`,
      ] },
      { heading: 'La réponse courte, en neuf décisions', body: [
        `Chacune est expliquée plus bas.`,
      ], list: [
        `**« Enregistré » et « juste » sont deux mots différents.** L’application peut dire le premier à chaque fois. Le second appartient à une personne.`,
        `**Un exercice n’est pas un mot :** c’est un son, une place dans le mot, une langue, une image et une voix modèle.`,
        `**L’écoute doit tenir dans la semaine** de l’orthophoniste.`,
        `**Quelques enregistrements choisis par une règle** valent mieux que 40 fichiers que personne n’ouvre.`,
        `**La distance du téléphone se vérifie** avant chaque enregistrement.`,
        `**La voix d’un enfant se garde pour une raison,** pendant un temps écrit, dans un lieu connu.`,
        `**Le parent n’est pas un examinateur :** un geste, aucune note.`,
        `**Aucun classement entre enfants,** aucune série de jours qu’une soirée de fièvre ferait perdre.`,
        `**Chaque mot porte sa langue.** Arabe, darija, kabyle et français peuvent vivre chez le même enfant.`,
      ], after: [
        `**Ce que cette page ne traite pas.** L’agenda et le dossier du patient : [le logiciel de cabinet médical](${L.cabinet}). Les exercices du corps : [le logiciel de kinésithérapie](${L.kine}). Les notes de séance et qui les lit : [le logiciel de psychologue](${L.psy}). Apprendre à lire, et les comptes d’enfants : [l’application éducative](${L.educ}). Le compte rendu d’une réunion : [la transcription audio](${L.transc}).`,
      ] },
      { heading: 'Faut-il la construire ? Trois cas honnêtes', body: [
        `Un seul des trois cas demande un développement.`,
      ], preOrdered: [
        `**Une personne qui exerce seule, quelques familles.** Une liste imprimée avec des images, et le dictaphone déjà présent sur le téléphone des parents. Le samedi, on écoute ensemble.`,
        `**Un produit existant convient.** Il couvre les langues et les sons que vous travaillez, et ses réponses écrites sur les enregistrements vous vont : utilisez-le.`,
        `**Votre propre application.** Elle se justifie quand vous avez votre méthode, des listes dans plusieurs langues parlées ici, plusieurs professionnels ou un centre, et que vous voulez lire la semaine d’un enfant en une minute.`,
      ], after: [
        `Avant le troisième cas, vivez un mois avec le premier. Notez ce que les familles oublient, ce que vous écoutez vraiment, et ce que vous n’avez pas eu le temps d’écouter. Ces trois listes seront le début de votre cahier des charges.`,
      ] },
      { heading: 'Qui dit « bravo » ?', body: [
        `C’est la décision principale. Reprenons les 40 essais de la scène, dont 24 avec « t ». Chaque enregistrement dure 6 secondes, et le cabinet de l’exemple suit 30 enfants qui ont tous dix mots et quatre soirs. Choisissez qui juge.`,
      ], visual: 'bravo', after: [
        `**L’application transcrit et félicite :** 24 essais avec « t » reçoivent un bravo, et personne n’écoute. Le dossier est plein de bonnes nouvelles fausses.`,
        `**Le parent juge :** 8 essais avec « t » reçoivent un bravo. Dans l’exemple, le parent entend deux erreurs sur trois ; c’est une hypothèse, pas une statistique. Et la soirée devient un examen.`,
        `**Tout part chez l’orthophoniste :** 0 bravo de trop, mais 40 enregistrements × 6 secondes, soit 4 minutes par enfant et **120 minutes par semaine pour 30 enfants**. Deux heures à trouver chaque semaine.`,
        `**L’application dit « C’est enregistré » et envoie un enregistrement par mot :** 0 bravo de trop, 10 enregistrements, 1 minute par enfant, **30 minutes pour 30 enfants**. L’application ne juge pas. Elle prépare une écoute qui tient dans la semaine.`,
      ] },
      { heading: 'Ce que l’écran dit à un enfant, et ce qu’il ne dit jamais', body: [
        `Un enfant peut lire l’écran, ou l’entendre. Chaque phrase se choisit donc avec l’orthophoniste, qui peut la modifier sans passer par un développeur.`,
      ], list: [
        `**Après un essai :** « C’est enregistré. »`,
        `**Pour recommencer :** « Encore une fois ? », avec un bouton « Non » de la même taille que le bouton « Oui ».`,
        `**À la fin :** « Fini pour ce soir. On écoute ensemble samedi. »`,
        `**Si l’enfant s’arrête au milieu :** « On garde ce qui est fait. »`,
        `**Jamais :** « faux », une croix rouge, une note, un pourcentage, un son d’échec.`,
        `**Jamais :** « 3 jours perdus », ni la place de l’enfant parmi d’autres.`,
      ], after: [
        `Remercier l’enfant d’avoir fait l’exercice est permis : « Merci, dix mots ce soir. » Cette phrase parle de ce qu’il a fait, et l’application peut le savoir. Elle ne parle pas de la façon dont il l’a dit.`,
      ] },
      { heading: 'Pourquoi une machine écrit « camion »', body: [
        `Un service de transcription rend du texte. Entre plusieurs possibilités, il choisit. La documentation de Google Speech-to-Text décrit [une fonction nommée adaptation du modèle](${L.adapt}), qui aide le service à reconnaître certains mots ou certaines phrases plus fréquemment que d’autres possibilités.`,
      ], list: [
        `**L’exemple donné par la page** est en anglais : faire reconnaître « weather » plus fréquemment que « whether », deux mots proches à l’oreille.`,
        `**Une limite écrite sur la même page :** par défaut, l’effet est relativement faible, surtout pour un mot isolé. Un réglage permet de l’augmenter.`,
      ], after: [
        `**Notre raisonnement, pas celui de Google :** donner au service la liste des dix mots de la semaine le pousse vers le mot attendu. C’est une aide pour dicter une lettre. C’est le contraire de ce qu’on cherche ici, où l’on veut savoir que l’enfant a dit « tamion ».`,
        `Si un fournisseur propose une note de prononciation, la question reste la même : que voit-on quand l’enfant dit « tamion » ? Demandez à l’entendre, avec vos enregistrements de test.`,
      ] },
      { heading: 'Ce que la recherche dit de la voix des enfants', body: [
        `Deux études, lues sur leur page le 1er janvier 2027. Elles ne portent pas sur votre cabinet ; elles invitent à la prudence.`,
      ], list: [
        `**Une étude de 2024** sur [la reconnaissance de la parole d’enfants en conversation avec un robot](${L.etude1}) écrit que ces outils déçoivent avec la voix des enfants, malgré des progrès. Son meilleur modèle reconnaît correctement 60,3 % des phrases, petites différences de grammaire mises à part.`,
        `**Une étude déposée sur arXiv en 2025,** sur la parole d’enfants en français et [l’apprentissage de la lecture](${L.etude2}), décrit un domaine encore peu développé, faute de données, surtout hors de l’anglais. Elle cherche à reconnaître des phonèmes, c’est-à-dire des sons, plutôt que des mots.`,
      ], after: [
        `**Et l’arabe ?** La liste de Google Speech-to-Text contient [l’arabe (Algérie), sous le code ar-DZ](${L.gstt}). Une langue dans une liste n’est pas une promesse pour un enfant de six ans. Testez avec vos propres enregistrements, faits avec l’accord des familles, et comptez vous-même. La méthode pour essayer une IA sur ses propres données est dans [le guide de l’agence IA](${L.agenceia}).`,
      ] },
      { heading: 'Combien d’enregistrements garder par mot ?', body: [
        `Un enregistrement par mot tient en une minute, mais il peut tomber sur le bon soir. Voici les dix mots de la scène. Le son « t » y apparaît dans 8 mots ; les deux autres sont dits avec « k » les quatre soirs. La règle construite garde d’abord le premier soir, puis le dernier, puis le deuxième, puis le troisième. Changez le nombre.`,
      ], visual: 'ecoutes', after: [
        `**Un enregistrement :** l’erreur est entendue dans 5 mots sur 8, en 30 minutes pour 30 enfants. **Deux :** 6 mots, 60 minutes ; « coussin » apparaît, car il n’a été dit avec « t » que les deux derniers soirs. **Trois :** 7 mots, 90 minutes. **Quatre :** les 8 mots, 120 minutes.`,
        `**Un échantillon peut manquer une erreur, et il faut le dire sur l’écran :** « 20 enregistrements sur 40. Les autres sont sur le téléphone de la famille. »`,
        `**Le nombre vient de l’orthophoniste, pas de l’application.** Il peut changer d’un enfant à l’autre et d’une semaine à l’autre. L’application affiche à côté ce qu’il coûte : les minutes d’écoute de la semaine.`,
        `Prévoyez un bouton « Écouter aussi les autres ». Sur un mot qui pose question, les quatre soirs doivent rester accessibles jusqu’au samedi.`,
      ] },
      { heading: 'La fiche d’un mot', body: [
        `« Camion » dans une liste ne dit pas ce qu’on travaille. Voici les onze lignes d’une fiche, remplies pour l’exemple.`,
      ], list: [
        `**Mot :** camion.`,
        `**Langue :** français.`,
        `**Son travaillé :** « k ».`,
        `**Place du son :** au début du mot.`,
        `**Syllabes :** deux.`,
        `**Image :** un camion seul, sur fond uni, sans texte.`,
        `**Voix modèle :** deux versions, normale et lente.`,
        `**Personne qui a prêté sa voix :** nom et accord écrit.`,
        `**Auteur de la fiche :** l’orthophoniste qui l’a proposée.`,
        `**Date :** 12 décembre 2026.`,
        `**État :** brouillon ou approuvé.`,
      ], after: [
        `**Un brouillon ne part jamais chez une famille.** L’approbation est un geste, avec un nom et une date. Ainsi, un mot ajouté en vitesse un soir ne devient pas un exercice par accident.`,
        `Une image mérite la même attention que le mot. Si l’enfant voit un camion et dit « voiture », c’est l’image qu’il faut changer. Comptez ces mots-là.`,
      ] },
      { heading: 'Dix mots parmi 240', body: [
        `Un catalogue construit contient 240 mots avec leur image. Comme chaque fiche porte ses lignes, la liste de la semaine se fait en cochant. Cinq critères sont proposés ; ceux de votre pratique les remplaceront.`,
      ], visual: 'criteres', after: [
        `**Aucun critère :** 240 mots. **Le son « k » :** 70. **Au début du mot :** 33. **Deux syllabes au plus :** 24. **La langue de la maison :** 13. **Pas encore travaillé :** 10. C’est la liste de la scène.`,
        `**L’application trie, elle ne choisit pas.** Elle montre les 10 mots restants, et l’orthophoniste en retire ou en ajoute. Si le tri n’en laisse que trois, l’écran le dit, et propose de retirer un critère au lieu de compléter en silence avec des mots qui ne conviennent pas.`,
        `C’est ici que plusieurs professionnels gagnent à travailler ensemble : une fiche approuvée par l’un sert aux autres, avec son auteur affiché.`,
      ] },
      { heading: 'Qui prête sa voix au modèle ?', body: [
        `L’enfant entend le mot avant de le dire. Cette voix compte autant que l’image.`,
      ], list: [
        `**Une personne d’ici,** qui prononce comme on prononce autour de l’enfant.`,
        `**Une voix par langue,** et la même du premier au dernier mot de la liste.`,
        `**Deux versions :** normale et lente, enregistrées toutes les deux. Un fichier ralenti par logiciel n’est pas la même chose.`,
        `**Pas de voix de synthèse** sans que l’orthophoniste ait écouté chaque mot.`,
        `**Un accord écrit** de la personne, et un moyen de remplacer sa voix si elle change d’avis.`,
      ], after: [
        `Enregistrez dans une pièce calme, en une seule séance, avec le même téléphone à la même distance. Puis faites écouter la liste à une deuxième personne, sans lui montrer les mots : elle écrit ce qu’elle entend.`,
      ] },
      { heading: 'Écrire un son sans dépendre de l’orthographe', body: [
        `En français, le son « k » s’écrit « c » dans camion, « k » dans kiwi, « qu » dans quatre. Une recherche par lettre se trompe donc de mots. L’Association phonétique internationale publie un tableau de symboles, l’API : un symbole par son, quelle que soit la langue.`,
      ], list: [
        `**Dans la fiche :** le symbole, pour trier et pour parler entre professionnels.`,
        `**À côté :** un mot d’exemple dans chaque langue, pour vérifier qu’on parle du même son.`,
        `**Sur le téléphone de la famille :** l’image et la voix. Jamais le symbole.`,
      ], after: [
        `Le champ « son » est une liste fermée, pas un texte libre. Sinon, « k », « K », « qu » et « son k » deviennent quatre sons différents dans le même catalogue.`,
      ] },
      { heading: 'Arabe, darija, kabyle, français : quatre langues chez un même enfant', body: [
        `L’enfant voit l’image d’un chat. La liste attend « chat ». L’enfant répond dans une autre langue de la maison. A-t-il mal dit le mot ? Non : il en a dit un autre, et peut-être très bien.`,
      ], list: [
        `**Chaque mot affiche sa langue** dans la liste de l’orthophoniste, et la voix modèle la fait entendre à l’enfant.`,
        `**Un bouton pour le parent :** « Dit dans une autre langue ». Il ne juge rien ; il range l’enregistrement au bon endroit.`,
        `**La liste peut mélanger les langues,** si l’orthophoniste le décide. L’application ne traduit jamais une liste toute seule : le mot traduit n’a plus le même son au début.`,
        `**Le kabyle a sa propre liste,** écrite et relue par quelqu’un qui le parle.`,
        `**Les écrans du parent** existent en arabe et en français, réglés par personne et non par famille.`,
      ], after: [
        `« Camion » et sa traduction ne font pas travailler le même son. C’est la raison pour laquelle un catalogue se construit langue par langue, et ne se traduit pas. Pour l’affichage de droite à gauche et de gauche à droite, voyez [l’application en arabe et en français](${L.langues}).`,
      ] },
      { heading: 'La soirée à la maison, en cinq gestes', body: [
        `Il est tard, quelqu’un prépare le dîner. La soirée de l’application doit tenir dans ce moment-là.`,
      ], preOrdered: [
        `**Ouvrir.** L’adulte ouvre le téléphone. L’enfant ne tape aucun mot de passe.`,
        `**Voir l’image.** Une seule à la fois, en grand.`,
        `**Écouter la voix modèle,** autant de fois qu’il le veut.`,
        `**Dire le mot.** Un bouton pour commencer, l’arrêt est automatique après un silence.`,
        `**S’arrêter.** Après le dernier mot, ou avant. Le bouton « Arrêter » est toujours là.`,
      ], after: [
        `**Un espace par enfant.** Deux enfants d’une même famille ont chacun leur image d’entrée, et l’adulte choisit avant de donner le téléphone. Sinon, la voix de l’un part dans le dossier de l’autre.`,
        `Rien d’autre sur ces écrans : pas de boutique, pas de lien, pas de publicité, aucune sortie vers une autre application.`,
      ] },
      { heading: 'Le micro : une permission, et une phrase à écrire avec soin', body: [
        `L’enregistrement commence par une question du téléphone. Sur Android, la documentation classe l’enregistrement audio parmi les permissions dites dangereuses, et [l’application doit la demander pendant qu’elle fonctionne](${L.mediarec}). Sur iPhone, elle doit [afficher la raison pour laquelle elle demande le micro](${L.micj}).`,
      ], list: [
        `**La phrase, dans la langue de la famille :** « Le micro enregistre le mot que dit votre enfant, pour que l’orthophoniste l’écoute. Vous pouvez demander l’effacement à tout moment. »`,
        `**Elle doit être vraie.** Si l’enregistrement passe par un autre service, elle le dit.`,
        `**Elle arrive au bon moment :** au premier mot, après une phrase d’explication, pas à l’ouverture.`,
        `**Un refus n’arrête pas tout.** L’image et la voix modèle restent disponibles, et la famille coche « fait, sans enregistrement ».`,
        `**Un signe visible pendant l’enregistrement,** et rien ne s’enregistre hors de ce signe.`,
      ], after: [
        `Un parent peut refuser le micro et vouloir quand même les images. Prévoyez ce chemin dès le début, et affichez-le au cabinet tel qu’il est : « fait sans enregistrement », pas « absent ».`,
      ] },
      { heading: 'À quelle distance poser le téléphone ?', body: [
        `Avant de comparer deux téléphones, essayez le même à 20 cm, puis à 60 cm. En champ libre, sans murs, le niveau d’une petite source sonore baisse de 6 dB chaque fois que la distance double : c’est de l’arithmétique (20 × log10 du rapport des distances). Les niveaux de départ sont construits : une voix à 60 dB à 20 cm, une pièce avec une télévision à 48 dB. Éloignez le téléphone.`,
      ], visual: 'distance', after: [
        `**À 20 cm,** la voix dépasse la pièce de 12 dB. **À 40 cm,** elle arrive à 54 dB : 6 dB d’écart. **À 80 cm,** elle arrive à 48 dB, comme la télévision : 0 dB d’écart. **À 10 cm,** le calcul donne 66 dB, mais le souffle peut gêner l’enregistrement.`,
        `**Les seuils sont construits, à régler avec vos essais.** Dans la figure, l’application demande de rapprocher le téléphone quand l’écart passe sous 6 dB, et de l’éloigner un peu en dessous de 15 cm.`,
        `**Une vraie pièce n’est pas un champ libre.** Les murs renvoient le son, et la baisse est plus faible que dans le calcul. C’est pourquoi l’application mesure au lieu de deviner : deux secondes de silence avant le premier mot pour connaître le bruit de la pièce, puis une phrase, « Rapprochez le téléphone » ou « C’est bon ».`,
        `Ce contrôle porte sur l’enregistrement, jamais sur la parole. Il dit « trop de bruit », pas « mal dit ».`,
      ] },
      { heading: 'Sans réseau, la soirée continue', body: [
        `Les mots, les images et les voix modèles de la semaine sont déjà sur le téléphone. Les enregistrements partent plus tard.`,
      ], list: [
        `**Un badge dit ce qui attend :** « 10 enregistrements à envoyer ».`,
        `**Un envoi interrompu reprend** sans créer de doublon.`,
        `**Le cabinet voit la différence** entre « pas fait » et « pas encore reçu ».`,
        `**La famille choisit :** envoyer tout de suite, ou seulement en Wi-Fi.`,
      ], after: [
        `La troisième ligne évite un malentendu un samedi matin. La mécanique de l’envoi différé est décrite dans [l’application hors ligne](${L.horsligne}).`,
      ] },
      { heading: 'Où est la voix, une heure après ?', body: [
        `Un mot de 6 secondes a été enregistré à 19 h. Où se trouve-t-il à 20 h ? Comptons trois choses : les **endroits** où il existe, les **personnes** qui peuvent l’écouter, les **suppressions à demander** pour qu’il n’existe plus. Les quatre cartes sont construites. Choisissez un circuit.`,
      ], visual: 'bocaux', after: [
        `**Un groupe de messagerie :** 6 endroits (le téléphone de chaque parent, celui de la grand-mère, celui de l’orthophoniste, celui du secrétariat, les serveurs de la messagerie), 5 personnes, 6 suppressions à demander. **Un service de transcription et le serveur de l’application :** 3 endroits (le service, le serveur, sa sauvegarde), 4 personnes (un parent, l’orthophoniste, la gestion du serveur, et le personnel du service compté pour une), 3 suppressions.`,
        `**Le serveur de l’application seulement :** 2 endroits avec la sauvegarde, 3 personnes (les mêmes, sans le service), 2 suppressions. **Le téléphone de la famille seulement :** 1 endroit, 2 personnes (un parent, et l’orthophoniste qui écoute le samedi au cabinet), aucune suppression à demander, car la famille efface elle-même.`,
        `Ce dernier circuit a ses limites : un téléphone perdu emporte la semaine, rien ne s’écoute avant le samedi, et la sauvegarde automatique du téléphone peut ajouter un endroit.`,
        `**Ces cartes ne décrivent aucun service réel.** Refaites la vôtre avec des réponses écrites. Un point à vérifier tôt : la documentation d’Android indique que son service de reconnaissance de la parole [envoie probablement le son à des serveurs distants](${L.sprec}). Si votre phrase dit « rien ne quitte le téléphone », contrôlez-le. Pour choisir le lieu, voyez [où héberger une application](${L.heberg}) ; pour en protéger l’accès, [la sécurité](${L.secu}).`,
      ] },
      { heading: 'Garder pour une raison, effacer à une date', body: [
        `« On garde tout, on verra » n’est pas une règle. La voix d’un enfant se garde parce qu’elle sert à quelque chose, et cette raison s’écrit en face d’une durée. Les durées ci-dessous sont des exemples à remplacer par les vôtres.`,
      ], list: [
        `**Les enregistrements de la semaine :** pour l’écoute du samedi. Effacés après l’écoute, ou au bout de 30 jours.`,
        `**Deux dates du même mot :** pour comparer avec la famille. Gardées tant que l’orthophoniste le décide, avec une date de révision.`,
        `**Tout autre usage,** comme entraîner un outil ou montrer un exemple en formation : un accord séparé, écrit, qui peut être retiré.`,
        `**Une famille qui quitte le cabinet :** elle reçoit ce qui lui revient, puis l’effacement est daté et confirmé, sauvegarde comprise.`,
      ], after: [
        `Pour savoir ce que la loi demande à votre cabinet, adressez-vous à un conseil qualifié. L’application, elle, doit savoir appliquer une durée, et montrer ce qui a été effacé et quand.`,
      ] },
      { heading: 'Google Play et App Store : à décider avant les écrans', body: [
        `Une application avec des enfants et un micro passe par des règles particulières. Ouvrez ces deux pages avant de dessiner. Nous les avons lues le 1er janvier 2027.`,
      ], list: [
        `**Google Play,** dans [ses règles pour les familles](${L.playfam}), demande de déclarer la collecte d’informations personnelles et sensibles sur les enfants, y compris par des outils tiers intégrés. Les données du micro figurent parmi les informations sensibles.`,
        `**Apple,** dans [ses règles de l’App Store](${L.appstore}), écrit que les applications de la catégorie Enfants ne peuvent pas envoyer à des tiers des informations qui identifient une personne. Les applications médicales qui pourraient donner des données inexactes, ou servir à un diagnostic ou à un traitement, peuvent être examinées de plus près.`,
      ], after: [
        `**Trois questions à trancher tôt.** L’application s’adresse-t-elle à l’enfant, ou au parent qui lui tend le téléphone ? Dans quelle catégorie la présenter ? Quels outils tiers contient-elle, et que reçoivent-ils ? Une statistique d’usage ajoutée à la fin peut changer la réponse à la troisième.`,
        `Ce paragraphe n’est pas un avis juridique, et l’acceptation par une boutique ne se promet pas.`,
      ] },
      { heading: 'Samedi : un écran par enfant', body: [
        `Voici l’écran, ligne par ligne, tel qu’il doit se lire en une minute. L’exemple garde deux enregistrements par mot.`,
      ], list: [
        `**En haut :** « Semaine du 20 décembre 2026. Soirs faits : 4. Langue : français. Son : « k » au début. »`,
        `**La file d’écoute :** « 20 enregistrements, 2 minutes », et un seul bouton pour les écouter à la suite.`,
        `**Sous chaque mot, deux boutons :** « entendu juste » et « à retravailler ». Un troisième, plus petit : « inaudible ».`,
        `**La comparaison :** le même mot, à deux dates, l’un après l’autre. « Coussin : dimanche, jeudi. »`,
        `**Ce qui manque :** « 20 autres enregistrements non écoutés, sur le téléphone de la famille. »`,
        `**La phrase pour la famille :** un champ de texte, écrit par l’orthophoniste, puis envoyé sur son ordre.`,
      ], after: [
        `**Aucun pourcentage en haut de l’écran.** Dans la scène, « 100 % » était la ligne la plus visible du dossier, et la plus trompeuse. À la place, l’écran dit ce qui a été fait, ce qui a été écouté, et ce qui ne l’a pas été.`,
      ] },
      { heading: 'Ce que l’application ne fait jamais', body: [
        `Cette liste s’écrit dans le cahier des charges, au même titre que les fonctions.`,
      ], list: [
        `**Aucun diagnostic,** aucune alerte du type « consultez ».`,
        `**Aucune note d’un enfant,** ni pour lui, ni pour ses parents, ni pour l’école.`,
        `**Aucun conseil** que l’orthophoniste n’a pas écrit.`,
        `**Aucune liste envoyée** sans qu’une personne l’ait approuvée.`,
        `**Aucune comparaison** entre deux enfants, même sans nom.`,
      ], after: [
        `Si un parent écrit « est-ce normal ? », l’application ne répond pas à la question. Elle la transmet, et le dit : « Votre question est envoyée à l’orthophoniste. »`,
      ] },
      { heading: 'Le logiciel d’orthophonie autour de l’application', body: [
        `Un logiciel pour orthophoniste tient aussi l’agenda, le dossier et les comptes rendus ; c’est le travail [du logiciel de cabinet](${L.cabinet}). L’application des exercices lui envoie peu de choses : les soirs faits, les mots écoutés, la date, et jamais les enregistrements par défaut.`,
      ], after: [
        `Gardez un seul endroit où l’on crée un enfant. S’il faut saisir son nom deux fois, il finira écrit de deux façons, et un enregistrement se retrouvera seul.`,
      ] },
      { heading: 'Deux parents, une grand-mère : un code chacun', body: [
        `L’enfant ne passe pas toutes ses soirées au même endroit. Chaque adulte a donc son propre accès, et non un mot de passe partagé.`,
      ], list: [
        `**Un code par adulte,** créé par le cabinet ou par le parent.`,
        `**Un droit par personne :** faire l’exercice, ou faire l’exercice et réécouter.`,
        `**Un droit retiré en un geste,** qui prend effet sur le téléphone concerné.`,
        `**L’orthophoniste voit** qu’un soir a été fait, et avec quel accès.`,
      ], after: [
        `Quand deux parents ne sont pas d’accord, l’application n’arbitre pas. Le cabinet écrit sa règle à l’avance : qui crée les accès, et qui peut demander d’en retirer un.`,
      ] },
      { heading: 'Un rappel au plus', body: [
        `Un rappel aide à y penser. Au-delà, il ressemble à un reproche.`,
      ], list: [
        `**Un seul par jour prévu,** à l’heure choisie par la famille.`,
        `**Aucun un jour marqué « pas ce soir »,** et personne ne demande pourquoi.`,
        `**Un texte neutre à l’écran verrouillé :** « Dix mots vous attendent », sans le nom de l’enfant ni le mot « orthophonie ».`,
        `**Aucune série à protéger.** Une semaine de grippe n’efface rien.`,
      ], after: [
        `Pour savoir pourquoi un rappel n’arrive pas, voyez [les notifications](${L.notif}).`,
      ] },
      { heading: 'Des adultes aussi', body: [
        `Un adulte peut travailler sa parole avec l’orthophoniste, après un événement ou une maladie. Le mécanisme est le même : une image, une voix, un enregistrement, une écoute. Le reste change.`,
      ], list: [
        `**Des mots d’adulte,** choisis avec la personne : ses proches, son métier, son quartier.`,
        `**Des images sobres,** aucune mascotte.`,
        `**De grands boutons,** et du temps : rien ne disparaît au bout de quelques secondes.`,
        `**Un proche peut aider,** si la personne le veut, avec son propre accès.`,
        `**Un ton d’égal à égal.** « C’est enregistré » convient à tout âge ; « Bravo, champion » non.`,
      ], after: [
        `Ne réutilisez pas l’écran de l’enfant avec d’autres mots. Faites-le lire d’abord à un adulte concerné, et changez ce qui le gêne.`,
      ] },
      { heading: 'Où l’IA est utile, et où elle ne l’est pas', body: [
        `L’IA a sa place dans cette application, du côté de la préparation et du tri. Chaque résultat passe par une personne.`,
      ], list: [
        `**Proposer des mots :** « Vingt mots avec « k » au début, deux syllabes au plus. » L’orthophoniste en approuve sept ; les autres restent des brouillons.`,
        `**Couper les silences** au début et à la fin, en gardant l’original tant qu’il n’a pas été écouté : une coupe trop serrée peut emporter le premier son du mot.`,
        `**Mettre de côté les enregistrements bruyants,** sans les effacer.`,
        `**Préparer le brouillon d’un compte rendu** à partir des notes de l’orthophoniste, qui le corrige et le signe.`,
        `**Ne pas juger l’enfant.** Ne pas dire « juste » ou « faux ». Ne pas diagnostiquer.`,
      ], after: [
        `Si un jour vous testez un outil qui écoute les sons, faites-le en silence : il donne son avis, l’orthophoniste donne le sien, et vous comparez sans que la famille voie rien. C’est votre propre comptage qui décide. Pour garder les voix sur une machine à vous, voyez [l’IA privée sur vos serveurs](${L.deploy}) ; pour ce que nous construisons, [nos services d’IA](${L.ai}).`,
      ] },
      { heading: 'Une semaine remplie, pour l’exemple', body: [
        `La même semaine construite, avec « C’est enregistré » à la place de « Bravo ! », et deux enregistrements gardés par mot.`,
      ], list: [
        `**Liste :** camion, canard, cochon, couteau, cadeau, coussin, collier, kiwi, casquette, cahier. Français, son « k » au début.`,
        `**Soirs faits :** dimanche 20, lundi 21, mercredi 23 et jeudi 24 décembre 2026. 40 essais.`,
        `**Envoyé :** les enregistrements du premier et du dernier soir. 20 enregistrements, 2 minutes.`,
        `**Dossier ouvert :** samedi 26 décembre 2026.`,
        `**Entendu avec « t », les deux soirs :** camion, canard, cochon, couteau, cadeau.`,
        `**Entendu avec « t », le jeudi seulement :** coussin.`,
        `**Entendu avec « k », les deux soirs :** collier, kiwi, casquette, cahier.`,
        `**Au total :** 11 enregistrements avec « t », 9 avec « k ».`,
        `**Non écouté :** les 20 enregistrements du lundi et du mercredi.`,
        `**Phrase pour la famille :** « Merci pour ces quatre soirs. Je garde la même liste, et nous en parlons à la séance. »`,
      ], after: [
        `**Ce que cet exemple cache, et qu’il doit dire :** collier et kiwi ont aussi été dits avec « t », le lundi ou le mercredi. Avec deux enregistrements, personne ne l’a entendu. La ligne « Non écouté » est là pour cela.`,
      ] },
      { heading: 'La même fiche, vide, à copier', body: [
        `Une feuille de papier suffit pour commencer. Une par enfant et par semaine.`,
      ], list: [
        `**Enfant (initiale ou numéro) :** …`,
        `**Langue de la liste :** …`,
        `**Son et place dans le mot :** …`,
        `**Mots de la semaine, approuvés par :** …`,
        `**Soirs prévus, soirs faits :** …`,
        `**Règle d’envoi (quels soirs, combien par mot) :** …`,
        `**Écouté le, par :** …`,
        `**Entendu juste :** …`,
        `**À retravailler :** …`,
        `**Inaudible, et pourquoi :** …`,
        `**Non écouté :** …`,
        `**Phrase pour la famille :** …`,
        `**Enregistrements effacés le :** …`,
      ], after: [
        `Ces treize lignes sont presque le schéma de votre base de données. Si l’une reste vide pendant tout un mois, demandez-vous si l’application en a besoin.`,
      ] },
      { heading: 'Une première version qui tient en peu de choses', body: [
        `Un cabinet, un son, deux langues, dix familles, un mois. Pas davantage.`,
      ], list: [
        `**Dedans :** le catalogue avec ses fiches, la soirée en cinq gestes, l’enregistrement avec contrôle du bruit, l’envoi différé, l’écran du samedi, l’effacement daté.`,
        `**Dehors, pour l’instant :** les jeux, les statistiques, le lien avec le logiciel du cabinet, l’IA.`,
        `**Dix familles volontaires,** prévenues que c’est un essai, avec un numéro à appeler et le droit d’arrêter.`,
        `**Un carnet au cabinet :** chaque question posée par un parent, avec ses mots à lui.`,
      ], after: [
        `Un lien avec le logiciel du cabinet se fait mieux quand on sait ce qui sert vraiment. Écrivez cette liste avec [le cahier des charges](${L.cahier}).`,
      ] },
      { heading: 'Les erreurs à éviter', body: [
        `Sept erreurs, et ce qui les évite.`,
      ], list: [
        `**Féliciter à la place d’écouter.** Une phrase neutre après chaque essai.`,
        `**Tout envoyer.** Une règle d’envoi, avec les minutes affichées à côté.`,
        `**Traduire une liste** au lieu d’en écrire une deuxième.`,
        `**Commencer par les jeux** et finir par l’enregistrement.`,
        `**Garder sans date de fin.** Une durée par usage, et un effacement visible.`,
        `**Un mot de passe pour toute la famille.** Un accès par adulte.`,
        `**Montrer l’application aux familles** avant d’avoir fait, au cabinet, une semaine entière d’écoute.`,
      ] },
      { heading: 'Que mesurer le premier mois ?', body: [
        `Ces nombres parlent de l’application. Ils ne disent rien des progrès d’un enfant : ce jugement appartient à l’orthophoniste.`,
      ], list: [
        `**Soirs faits sur soirs prévus,** par famille, sans classement.`,
        `**Enregistrements refusés pour le bruit.** S’ils sont nombreux dans une seule famille, appelez-la.`,
        `**Minutes d’écoute par semaine** au cabinet, à comparer avec le temps prévu.`,
        `**Questions de parents,** comptées par écran.`,
        `**Mots changés,** avec la raison : image, son, langue.`,
        `**Enregistrements jamais écoutés** à la fin de la semaine.`,
      ], after: [
        `Si la dernière ligne grossit, réduisez le nombre d’enregistrements envoyés avant d’ajouter quoi que ce soit.`,
      ] },
      { heading: 'Douze phrases à mettre dans le cahier des charges', body: [
        `Chacune se vérifie par oui ou par non.`,
      ], preOrdered: [
        `Après un essai, l’écran affiche que le mot est enregistré ; il n’affiche jamais que le mot est juste ou faux.`,
        `Seul un professionnel identifié peut marquer un mot « entendu juste » ou « à retravailler ».`,
        `Le nombre d’enregistrements envoyés par mot se règle par enfant, et la durée d’écoute s’affiche à côté.`,
        `L’écran du cabinet indique combien d’enregistrements n’ont pas été écoutés.`,
        `Chaque mot porte une langue, un son, une place, une image, une voix modèle, un auteur, une date et un état.`,
        `Un mot à l’état de brouillon n’apparaît sur aucun téléphone de famille.`,
        `Sans micro ou sans réseau, l’exercice peut être fait, et l’écran dit ce qui n’est pas enregistré ou pas envoyé.`,
        `Un enregistrement trop bruyant est signalé à l’adulte sans commentaire sur la parole.`,
        `Un document tenu à jour liste chaque lieu où une voix est conservée et chaque personne qui peut l’écouter.`,
        `Chaque enregistrement a une date d’effacement ; l’effacement couvre les sauvegardes, dans un délai écrit.`,
        `L’accès d’un adulte se retire en un geste, et l’application cesse alors de s’ouvrir pour lui.`,
        `Les phrases montrées à l’enfant et à la famille se modifient sans développeur, en arabe et en français.`,
      ] },
      { heading: 'La recevoir avec le mauvais mot', body: [
        `Le meilleur essai est celui de la scène. Dites « tamion » exprès, et regardez deux écrans.`,
      ], list: [
        `**L’image montre un camion, dites « tamion ».** Que voit l’enfant ? Que reçoit l’orthophoniste ? Le son doit arriver tel quel, sans le mot « juste ».`,
        `**Dites un mot qui n’a rien à voir,** puis ne dites rien. Aucun des deux ne doit recevoir de félicitations pour sa prononciation.`,
        `**Allumez la télévision** et posez le téléphone à 80 cm.`,
        `**Refusez le micro,** puis faites la liste entière.`,
        `**Coupez le réseau** au cinquième mot, rétablissez-le, et comptez les enregistrements reçus.`,
        `**Retirez l’accès d’un adulte,** puis essayez d’ouvrir l’application sur son téléphone.`,
        `**Effacez un enregistrement,** et demandez par écrit où il existait et quand sa copie de sauvegarde disparaît.`,
      ], after: [
        `Utilisez des voix d’adultes pour ces essais. Pour organiser la journée et noter les résultats, voyez [le cahier de recette](${L.recette}).`,
      ] },
      { heading: 'Douze situations : ce que fait l’application, ce que lit la personne', body: [
        `Pour chaque cas : l’action, puis la phrase affichée.`,
      ], list: [
        `**La télévision est allumée.** L’essai attend. « Il y a du bruit. Rapprochez le téléphone ou baissez le son. »`,
        `**Un frère répond à la place.** L’adulte peut retirer l’essai. « Essai retiré. On recommence ? »`,
        `**L’enfant ne veut pas.** L’application n’insiste pas et n’en garde aucune trace négative. « D’accord. À un autre soir. »`,
        `**Le mot est dit dans une autre langue.** L’enregistrement est gardé à part. « Noté : dit dans une autre langue. »`,
        `**Le micro est refusé.** Les images et la voix modèle restent. « Vous pouvez continuer sans enregistrer. »`,
        `**Pas de réseau.** Tout reste sur le téléphone. « 10 enregistrements à envoyer plus tard. »`,
        `**Un téléphone pour deux enfants.** L’adulte choisit l’image d’entrée. « Qui commence ce soir ? »`,
        `**Un enregistrement coupé.** Il est mis de côté. « Cet enregistrement est incomplet. Le refaire ? »`,
        `**Un parent demande « est-ce normal ? ».** La question est transmise. « Envoyé à l’orthophoniste. L’application ne répond pas à cette question. »`,
        `**L’orthophoniste est en congé.** Les envois sont reçus, la date de retour s’affiche. « Écoute prévue à partir du 10 janvier. »`,
        `**Une famille quitte le cabinet.** Les accès se ferment, l’effacement est daté. « Vos enregistrements seront effacés le 31 janvier. »`,
        `**La voix d’une autre personne sur l’enregistrement.** L’orthophoniste le supprime sans l’écouter en entier. « Supprimé : une autre personne parlait. »`,
      ], after: [
        `La dernière situation mérite une règle écrite : une conversation de la maison n’a rien à faire dans un dossier.`,
      ] },
      { heading: 'Dix mots pour parler avec l’équipe technique', body: [
        `Une phrase pour chacun.`,
      ], list: [
        `**Phonème :** un son qui distingue deux mots d’une langue, comme « k » et « t ».`,
        `**API :** ici, l’alphabet phonétique international ; pour un développeur, le même sigle désigne une liaison entre deux logiciels. Précisez lequel.`,
        `**Transcription :** le passage d’une voix à un texte.`,
        `**Adaptation du modèle :** un réglage qui favorise certains mots pendant la transcription.`,
        `**Décibel (dB) :** l’unité qui compare des niveaux sonores ; 6 dB de moins, c’est la baisse calculée quand la distance double.`,
        `**Échantillonnage :** le nombre de mesures du son prises chaque seconde.`,
        `**Permission :** l’accord demandé par le téléphone avant d’utiliser le micro.`,
        `**Traitement sur l’appareil :** un calcul fait dans le téléphone, sans envoyer le son.`,
        `**Durée de conservation :** le temps écrit après lequel un enregistrement est effacé.`,
        `**Consentement :** un accord donné pour un usage précis, et qui peut être retiré.`,
      ] },
      { heading: 'Les meilleures entreprises pour créer une application d’orthophonie en Algérie', body: [
        `Cette page ne classe personne. Partez de listes avec leurs sources, gardez-en trois, et posez à chacune les mêmes questions.`,
      ], list: [
        `[Les entreprises de développement d’applications en Algérie, comparées](${L.topapp})`,
        `[Les entreprises de développement d’applications mobiles](${L.entapp})`,
        `[Le développement de logiciels sur mesure](${L.surmesure})`,
      ], after: [
        `Ces listes n’ont pas vérifié l’expérience de ces entreprises avec l’orthophonie. Six questions à poser à toutes, la nôtre comprise. **Demandez un écran ou un document, pas une promesse.**`,
      ], ordered: [
        `**« Que dit l’application quand l’enfant dit « tamion » ? »**`,
        `**« Où se trouve l’enregistrement une heure après ? »**`,
        `**« Combien de minutes d’écoute par semaine pour 30 enfants ? »**`,
        `**« Qui peut modifier une phrase montrée à l’enfant, et comment ? »**`,
        `**« Que se passe-t-il si le parent refuse le micro ? »**`,
        `**« Comment prouvez-vous qu’un enregistrement est effacé, sauvegarde comprise ? »**`,
      ] },
      { heading: 'Symloop, et votre liste de dix mots', body: [
        `Symloop est une société de logiciels à Alger et à Sétif, avec plus de 100 projets livrés. Elle construit des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA, y compris de l’IA privée sur les serveurs du client ou en Europe.`,
      ], list: [
        `**Un périmètre écrit avant de commencer.** Les douze phrases de cette page peuvent y entrer telles quelles.`,
        `**Une démonstration toutes les deux semaines.** Venez-y pour dire « tamion ».`,
        `**Le code et les comptes au nom du client.** Pour toute autre règle, par exemple la durée de conservation des voix, faites-la écrire dans le périmètre.`,
        `**Une note de 5.0 sur Clutch,** à lire à la source.`,
      ], after: [
        `Apportez une liste de dix mots, la langue de chacun, et la façon dont vous écoutez aujourd’hui. Voyez [le développement de logiciels](${L.soft}) et [les applications mobiles](${L.mobile}), puis [écrivez-nous](${L.contact}).`,
      ] },
      { heading: 'Douze questions sur une application d’orthophonie', faq: [
        { q: 'Une application peut-elle remplacer l’orthophoniste ?', a: `Non. Elle porte les mots, les images et les enregistrements entre deux séances. Le choix des exercices, l’écoute et le jugement appartiennent au professionnel.` },
        { q: 'Peut-elle dire si un mot est bien prononcé ?', a: `Ne le lui demandez pas. Un outil de transcription cherche le mot voulu et peut écrire « camion » quand l’enfant a dit « tamion ». Une étude de 2024 signale aussi que la reconnaissance déçoit avec la voix des enfants. Une personne écoute et décide.` },
        { q: 'Fonctionne-t-elle en arabe, en darija, en kabyle ?', a: `Les images, les voix modèles et les enregistrements fonctionnent dans toutes les langues, puisque des personnes les préparent et les écoutent. La transcription automatique, c’est autre chose : testez-la avec vos enregistrements avant d’y croire.` },
        { q: 'Pour quel âge ?', a: `C’est l’orthophoniste qui le décide, pour chaque enfant. L’application doit permettre d’adapter la taille des images, la longueur de la liste et les phrases.` },
        { q: 'Où sont gardés les enregistrements ?', a: `Là où le périmètre le dit, et nulle part ailleurs. Demandez une carte écrite : chaque lieu, chaque personne qui peut écouter, chaque date d’effacement, sauvegarde comprise.` },
        { q: 'Peut-on faire les exercices d’orthophonie à la maison sans internet ?', a: `Oui, si l’application est construite pour cela. La liste de la semaine est déjà sur le téléphone, et les enregistrements partent plus tard.` },
        { q: 'iPhone et Android ?', a: `Les deux, si vos familles utilisent les deux. Comptez leurs téléphones avant de décider de l’ordre. La demande d’accès au micro s’écrit avec soin sur les deux.` },
        { q: 'Plusieurs orthophonistes peuvent-ils partager des listes ?', a: `Oui. Chaque fiche garde son auteur, sa date et son état. Une fiche partagée se copie pour être modifiée ; l’originale reste intacte. Les dossiers des enfants, eux, ne se partagent pas avec les listes.` },
        { q: 'Peut-elle rappeler l’exercice sans insister ?', a: `Oui : un rappel au plus, à l’heure choisie par la famille, et aucun les soirs marqués « pas ce soir ».` },
        { q: 'Peut-elle servir à des adultes ?', a: `Oui, avec d’autres mots, d’autres images, de plus grands boutons et un autre ton. C’est un écran à part, pas l’écran de l’enfant.` },
        { q: 'Peut-elle être reliée au logiciel du cabinet ?', a: `Oui, si ce logiciel sait échanger des données ; demandez-le à son éditeur par écrit. Commencez par les soirs faits et les dates, sans les enregistrements.` },
        { q: 'Par où commencer ?', a: `Par dix mots, dix images et le dictaphone du téléphone, pendant un mois. Notez le temps d’écoute de chaque samedi. Ce nombre-là décidera de presque tout le reste.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'Un outil de transcription cherche le mot que la personne a probablement voulu dire.' },
      { after: 7, text: 'Le nombre vient de l’orthophoniste, pas de l’application.' },
      { after: 15, text: 'Il dit « trop de bruit », pas « mal dit ».' },
    ],
    cta: { eyebrow: 'Vos mots, vos langues, votre samedi', title: 'Combien d’enregistrements écoutez-vous vraiment chaque semaine ?', body: 'Envoyez-nous une liste de dix mots, leurs langues, et le temps que vous pouvez donner à l’écoute. Pas d’enregistrement d’enfant, pas de nom. Symloop est une société de logiciels à Alger et à Sétif, avec plus de 100 projets livrés. Périmètre écrit avant de commencer, démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: L.kine, kind: 'Cabinet', name: 'Logiciel de kiné : séances prescrites et exercices à domicile' },
      { href: L.cabinet, kind: 'Cabinet', name: 'Logiciel de cabinet médical : agenda, dossier, accès' },
      { href: L.educ, kind: 'Enfants', name: 'Application éducative pour celui qui ne lit pas encore' },
      { href: L.langues, kind: 'Langues', name: 'Une application en arabe et en français' },
      { href: L.horsligne, kind: 'Terrain', name: 'Application hors ligne et synchronisation' },
      { href: L.topapp, kind: 'Liste sourcée', name: 'Entreprises de développement d’applications' },
    ] },
  },
  en: {
    kind: 'Speech therapists, practices, centres, schools, associations, founders · Algeria · 2027',
    title: 'Speech therapy app in Algeria (2027): 40 “well dones”, and the child was still saying “tup”',
    dek: 'Giving exercises to do at home is the quick part. What decides the value of the application is what it does with the child’s voice: who listens, who judges, what is kept, and what the speech therapist finds on Saturday when opening the file.',
    publishedAt: 'January 2027', readTime: '40 min read', author: 'Symloop', about: ['Speech therapy app', 'Speech therapy software', 'Software for speech therapists', 'Speech therapy app for children', 'Speech therapy exercises at home', 'Voice recording', 'Speech recognition for children', 'Mobile app in Algeria'],
    intro: [
      `**Speech therapy app: one that gives exercises is quick to build; what decides its value is what it does with the child’s voice.** Who listens, who judges, what is kept, and what the speech therapist finds on Saturday when opening the file: those are the four decisions of this page.`,
      `It is written for a speech therapist, a practice of several people, a centre, a school or an association that works with the profession, and a founder with an idea for speech exercises. No programming knowledge is needed.`,
      `**Are you looking for an exercise for tonight, or wondering about a child’s speech?** This page does not answer that, and neither does an application: that question is for a professional.`,
      `**The examples are constructed:** the child, the practice, the ten words, the 40 attempts, the 30 children, the 6-second recordings, the catalogue of 240 words, the sound levels and the circuits. They show a mechanism and describe nobody. The facts taken from the pages cited, read on 1 January 2027, and the arithmetic of sound are real; those pages can change.`,
    ],
    sections: [
      { heading: 'Forty “well dones” in four evenings', body: [
        `The scene is constructed for the example. A six-year-old child has ten words to repeat at home, four evenings in the week: 40 attempts. The sound being worked on is “k”, at the start of the word.`,
      ], preOrdered: [
        `**In the evening, the child sees a cup** and says “tup”.`,
        `**The application listens and writes “cup”.** That is the expected word. It shows “Well done!”.`,
        `**In 24 attempts out of 40, the child says “t”** instead of “k”. In the other 16, the “k” is there. The application shows “Well done!” 40 times.`,
        `**On Saturday, the speech therapist opens the file:** 100% correct.`,
        `**The child comes in, sees the picture,** and says “tup”.`,
      ], after: [
        `**Nothing was broken.** A transcription tool looks for the word the person probably meant. Here, the work was precisely about the gap between the word meant and the word said, and the tool erased that gap 24 times.`,
        `This is the constructed application of our scene. This page does not say that any existing application behaves this way; it gives you a way to check.`,
      ] },
      { heading: 'The short answer, in nine decisions', body: [
        `Each one is explained further down.`,
      ], list: [
        `**“Recorded” and “right” are two different words.** The application can say the first every time. The second belongs to a person.`,
        `**An exercise is not a word:** it is a sound, a place in the word, a language, a picture and a model voice.`,
        `**The listening must fit in the week** of the speech therapist.`,
        `**A few recordings chosen by a rule** are worth more than 40 files nobody opens.`,
        `**The distance to the phone is checked** before each recording.`,
        `**A child’s voice is kept for a reason,** for a written length of time, in a known place.`,
        `**The parent is not an examiner:** one tap, no score.`,
        `**No ranking between children,** and no streak of days that an evening with a fever would break.`,
        `**Each word carries its language.** The same child may speak Arabic, Darija, Kabyle and French.`,
      ], after: [
        `**What this page does not cover.** The diary and the patient’s file: [medical practice software](${L.cabinet}). Exercises for the body: [physiotherapy software](${L.kine}). Session notes and who reads them: [psychologist software](${L.psy}). Learning to read, and children’s accounts: [the educational app](${L.educ}). The minutes of a meeting: [audio transcription](${L.transc}).`,
      ] },
      { heading: 'Do you need to build it? Three honest cases', body: [
        `Only one of the three cases calls for development.`,
      ], preOrdered: [
        `**One professional, a few families.** A printed list with pictures, and the voice recorder already on the parents’ phone. On Saturday, you listen together.`,
        `**An existing product fits.** It covers the languages and the sounds you work on, and its written answers about recordings suit you: use it.`,
        `**Your own application.** It makes sense when you have your own method, lists in several languages spoken here, several professionals or a centre, and you want to read a child’s week in one minute.`,
      ], after: [
        `Before the third case, live with the first for a month. Write down what families forget, what you really listen to, and what you had no time to listen to. Those three lists will be the start of your specification.`,
      ] },
      { heading: 'Who says “well done”?', body: [
        `This is the main decision. Take the 40 attempts of the scene again, 24 of them with “t”. Each recording lasts 6 seconds, and the practice in the example follows 30 children who all have ten words and four evenings. Choose who judges.`,
      ], visual: 'bravo', after: [
        `**The application transcribes and congratulates:** 24 attempts with “t” get a “well done”, and nobody listens. The file is full of good news that is wrong.`,
        `**The parent judges:** 8 attempts with “t” get a “well done”. In the example, the parent hears two errors out of three; that is an assumption, not a statistic. And the evening turns into an exam.`,
        `**Everything goes to the speech therapist:** no undeserved “well done”, but 40 recordings × 6 seconds, which is 4 minutes per child and **120 minutes a week for 30 children**. Two hours to find every week.`,
        `**The application says “It is recorded” and sends one recording per word:** no undeserved “well done”, 10 recordings, 1 minute per child, **30 minutes for 30 children**. The application does not judge. It prepares a listening session that fits in the week.`,
      ] },
      { heading: 'What the screen says to a child, and what it never says', body: [
        `A child may read the screen, or hear it. So each sentence is chosen with the speech therapist, who can edit it without going through a developer.`,
      ], list: [
        `**After an attempt:** “It is recorded.”`,
        `**To try again:** “Once more?”, with a “No” button the same size as the “Yes” button.`,
        `**At the end:** “Finished for tonight. We will listen together on Saturday.”`,
        `**If the child stops halfway:** “We are keeping what is done.”`,
        `**Never:** “wrong”, a red cross, a score, a percentage, a failure sound.`,
        `**Never:** “3 days lost”, or the child’s place among others.`,
      ], after: [
        `Thanking the child for doing the exercise is allowed: “Thank you, ten words tonight.” That sentence is about what the child did, which the application can know. It is not about how the words were said.`,
      ] },
      { heading: 'Why a machine writes “cup”', body: [
        `A transcription service returns text. Among several possibilities, it chooses. The Google Speech-to-Text documentation describes [a feature called model adaptation](${L.adapt}), which helps the service recognise certain words or phrases more frequently than other options.`,
      ], list: [
        `**The example given on the page:** having “weather” recognised more frequently than “whether”, two words that sound alike.`,
        `**A limit written on the same page:** by default, the effect is relatively small, especially for a one-word phrase. A setting can increase it.`,
      ], after: [
        `**Our reasoning, not Google’s:** giving the service the list of the week’s ten words pushes it towards the expected word. That helps when dictating a letter. It is the opposite of what is wanted here, where you need to know that the child said “tup”.`,
        `If a supplier offers a pronunciation score, the question stays the same: what do you see when the child says “tup”? Ask to have it shown, with your own test recordings.`,
      ] },
      { heading: 'What research says about children’s voices', body: [
        `Two studies, read on their pages on 1 January 2027. They are not about your practice; they are a reason for caution.`,
      ], list: [
        `**A 2024 study** of [speech recognition for children talking with a robot](${L.etude1}) writes that these tools disappoint with children’s speech, in spite of progress. Its best model recognises 60.3% of sentences correctly, small grammatical differences aside.`,
        `**A study posted on arXiv in 2025,** on children’s speech in French and [learning to read](${L.etude2}), describes an area that is still underdeveloped for lack of data, especially outside English. It aims to recognise phonemes, that is, sounds, rather than words.`,
      ], after: [
        `**What about Arabic?** Google’s Speech-to-Text list contains [Arabic (Algeria), under the code ar-DZ](${L.gstt}). A language on a list is not a promise about a six-year-old child. Test with your own recordings, made with the families’ agreement, and do your own count. The way to try an AI on your own data is in [the guide to AI agencies](${L.agenceia}).`,
      ] },
      { heading: 'How many recordings should be kept per word?', body: [
        `One recording per word takes one minute, but it may fall on the good evening. Here are the ten words of the scene. The sound “t” appears in 8 of them; the other two are said with “k” on all four evenings. The constructed rule keeps the first evening, then the last, then the second, then the third. Change the number.`,
      ], visual: 'ecoutes', after: [
        `**One recording:** the error is heard in 5 words out of 8, in 30 minutes for 30 children. **Two:** 6 words, 60 minutes; “cat” appears, because it was said with “t” only on the last two evenings. **Three:** 7 words, 90 minutes. **Four:** all 8 words, 120 minutes.`,
        `**A sample can miss an error, and the screen must say so:** “20 recordings out of 40. The others are on the family’s phone.”`,
        `**The number comes from the speech therapist, not from the application.** It can change from one child to another and from one week to the next. The application shows what it costs next to it: the week’s minutes of listening.`,
        `Plan a “Listen to the others too” button. For a word that raises a question, all four evenings must remain available until Saturday.`,
      ] },
      { heading: 'The record of one word', body: [
        `“Cup” in a list does not say what is being worked on. Here are the eleven lines of a word’s record, filled in for the example.`,
      ], list: [
        `**Word:** cup.`,
        `**Language:** English.`,
        `**Sound worked on:** “k”.`,
        `**Place of the sound:** at the start of the word.`,
        `**Syllables:** one.`,
        `**Picture:** a single cup, on a plain background, with no text.`,
        `**Model voice:** two versions, normal and slow.`,
        `**Person who lent their voice:** name and written agreement.`,
        `**Author of the record:** the speech therapist who proposed it.`,
        `**Date:** 12 December 2026.`,
        `**Status:** draft or approved.`,
      ], after: [
        `**A draft never reaches a family.** Approval is an action, with a name and a date. That way, a word added in a hurry one evening does not become an exercise by accident.`,
        `A picture deserves the same attention as the word. If the child sees a cup and says “glass”, it is the picture that needs changing. Count those words.`,
      ] },
      { heading: 'Ten words out of 240', body: [
        `A constructed catalogue holds 240 words with their pictures. Since each record carries its lines, the week’s list is made by ticking boxes. Five criteria are offered here; those of your own practice will replace them.`,
      ], visual: 'criteres', after: [
        `**No criterion:** 240 words. **The sound “k”:** 70. **At the start of the word:** 33. **Two syllables at most:** 24. **The language spoken at home:** 13. **Not practised yet:** 10. That is the list of the scene.`,
        `**The application filters; it does not choose.** It shows the 10 words left, and the speech therapist removes some or adds others. If the filter leaves only three, the screen says so and suggests removing a criterion, instead of silently filling the list with words that do not fit.`,
        `This is where several professionals gain from working together: a record approved by one of them serves the others, with its author shown.`,
      ] },
      { heading: 'Who lends their voice to the model?', body: [
        `The child hears the word before saying it. That voice matters as much as the picture.`,
      ], list: [
        `**Someone from here,** who pronounces words the way people around the child do.`,
        `**One voice per language,** the same from the first word of the list to the last.`,
        `**Two versions:** normal and slow, both of them recorded. A file slowed down by software is not the same thing.`,
        `**No synthetic voice** unless the speech therapist has listened to every word.`,
        `**A written agreement** from the person, and a way to replace their voice if they change their mind.`,
      ], after: [
        `Record in a quiet room, in one session, with the same phone at the same distance. Then play the list to a second person without showing them the words: they write down what they hear.`,
      ] },
      { heading: 'Writing down a sound without depending on spelling', body: [
        `In English, the sound “k” is written “c” in cup, “k” in key and “ch” in chorus. So a search by letter finds the wrong words. The International Phonetic Association publishes a chart of symbols, the IPA chart: one symbol per sound, whatever the language.`,
      ], list: [
        `**In the record:** the symbol, for filtering and for talking between professionals.`,
        `**Next to it:** an example word in each language, to check that everyone means the same sound.`,
        `**On the family’s phone:** the picture and the voice. Never the symbol.`,
      ], after: [
        `The “sound” field is a closed list, not free text. Otherwise “k”, “K”, “hard c” and “k sound” become four different sounds in the same catalogue.`,
      ] },
      { heading: 'Arabic, Darija, Kabyle, French: one child, four languages', body: [
        `The child sees a picture of a cat. The list expects “cat”. The child answers in another language spoken at home. Was the word said badly? No: another word was said, and perhaps very well.`,
      ], list: [
        `**Each word shows its language** in the speech therapist’s list, and the model voice lets the child hear it.`,
        `**A button for the parent:** “Said in another language”. It judges nothing; it files the recording in the right place.`,
        `**A list can mix languages,** if the speech therapist decides so. The application never translates a list by itself: the translated word no longer starts with the same sound.`,
        `**Kabyle has its own list,** written and checked by someone who speaks it.`,
        `**The parent’s screens** exist in Arabic and in French, set for each person and not for each family.`,
      ], after: [
        `“Cup” and its translation do not work on the same sound. That is why a catalogue is built language by language, and is not translated. For screens that read right to left and left to right, see [the application in Arabic and French](${L.langues}).`,
      ] },
      { heading: 'The evening at home, in five steps', body: [
        `It is late, and someone is making dinner. The application’s evening must fit into that moment.`,
      ], preOrdered: [
        `**Open.** The adult opens the phone. The child types no password.`,
        `**See the picture.** Only one at a time, and large.`,
        `**Listen to the model voice,** as many times as wanted.`,
        `**Say the word.** One button to start; recording stops by itself after a silence.`,
        `**Stop.** After the last word, or before. The “Stop” button is always there.`,
      ], after: [
        `**One space per child.** Two children in the same family each have their own entry picture, and the adult chooses before handing over the phone. Otherwise one child’s voice goes into the other’s file.`,
        `Nothing else on these screens: no shop, no link, no advertising, no way out to another application.`,
      ] },
      { heading: 'The microphone: a permission, and a sentence to write with care', body: [
        `Recording starts with a question from the phone. On Android, the documentation classes audio recording among the permissions it calls dangerous, and [the application must ask for it while it is running](${L.mediarec}). On iPhone, it must [show the reason why it asks for the microphone](${L.micj}).`,
      ], list: [
        `**The sentence, in the family’s language:** “The microphone records the word your child says, so that the speech therapist can listen to it. You can ask for it to be erased at any time.”`,
        `**It must be true.** If the recording goes through another service, the sentence says so.`,
        `**It comes at the right moment:** at the first word, after a line of explanation, not when the application opens.`,
        `**A refusal does not stop everything.** The picture and the model voice stay available, and the family ticks “done, without recording”.`,
        `**A visible sign during recording,** and nothing is recorded without that sign.`,
      ], after: [
        `A parent may refuse the microphone and still want the pictures. Plan for this from the start, and show it at the practice as it is: “done without recording”, not “missing”.`,
      ] },
      { heading: 'How far away should the phone be?', body: [
        `Before comparing two phones, try the same one at 20 cm, then at 60 cm. In a free field, with no walls, the level of a small sound source drops by 6 dB each time the distance doubles: that is arithmetic (20 × log10 of the ratio of the distances). The starting levels are constructed: a voice at 60 dB at 20 cm, a room with a television at 48 dB. Move the phone away.`,
      ], visual: 'distance', after: [
        `**At 20 cm,** the voice is 12 dB above the room. **At 40 cm,** it arrives at 54 dB: a gap of 6 dB. **At 80 cm,** it arrives at 48 dB, like the television: a gap of 0 dB. **At 10 cm,** the calculation gives 66 dB, but breath can spoil the recording.`,
        `**The thresholds are constructed, to be set with your own trials.** In the figure, the application asks for the phone to be moved closer when the gap falls below 6 dB, and moved back a little below 15 cm.`,
        `**A real room is not a free field.** Walls send sound back, and the drop is smaller than in the calculation. That is why the application measures instead of guessing: two seconds of silence before the first word to learn the noise of the room, then one sentence, “Move the phone closer” or “That is good”.`,
        `This check is about the recording, never about the speech. It says “too much noise”, not “badly said”.`,
      ] },
      { heading: 'Offline, the evening goes on', body: [
        `The week’s words, pictures and model voices are already on the phone. The recordings leave later.`,
      ], list: [
        `**A badge says what is waiting:** “10 recordings to send”.`,
        `**An interrupted upload resumes** without creating a duplicate.`,
        `**The practice sees the difference** between “not done” and “not received yet”.`,
        `**The family chooses:** send straight away, or only over Wi-Fi.`,
      ], after: [
        `The third line prevents a misunderstanding on a Saturday morning. How delayed sending works is described in [the offline application](${L.horsligne}).`,
      ] },
      { heading: 'Where is the voice, one hour later?', body: [
        `A 6-second word was recorded at 19:00. Where is it at 20:00? Let us count three things: the **places** where it exists, the **people** who can listen to it, and the **deletions to ask for** so that it no longer exists. The four maps are constructed. Choose a circuit.`,
      ], visual: 'bocaux', after: [
        `**A messaging group:** 6 places (each parent’s phone, the grandmother’s, the speech therapist’s, the front desk’s, and the messaging servers), 5 people, 6 deletions to ask for. **A transcription service and the application’s server:** 3 places (the service, the server, its backup), 4 people (a parent, the speech therapist, whoever manages the server, and the staff of the service counted as one), 3 deletions.`,
        `**The application’s server only:** 2 places with the backup, 3 people (the same ones, without the service), 2 deletions. **The family’s phone only:** 1 place, 2 people (a parent, and the speech therapist, who listens on Saturday at the practice), no deletion to ask for, because the family erases it themselves.`,
        `This last circuit has its limits: a lost phone takes the week with it, nothing can be listened to before Saturday, and the phone’s automatic backup can add one more place.`,
        `**These maps describe no real service.** Redraw yours with written answers. One point to check early: Android’s documentation says its speech recognition service [is likely to send the audio to remote servers](${L.sprec}). If your sentence says “nothing leaves the phone”, verify it. To choose the location, see [where to host an application](${L.heberg}); to protect access to it, [security](${L.secu}).`,
      ] },
      { heading: 'Keep for a reason, erase on a date', body: [
        `“Keep everything, we will see” is not a rule. A child’s voice is kept because it is useful for something, and that reason is written next to a length of time. The times below are examples to replace with your own.`,
      ], list: [
        `**The week’s recordings:** for Saturday’s listening. Erased after listening, or after 30 days.`,
        `**Two dates of the same word:** to compare with the family. Kept for as long as the speech therapist decides, with a review date.`,
        `**Any other use,** such as training a tool or showing an example in a course: a separate agreement, in writing, which can be withdrawn.`,
        `**A family that leaves the practice:** it receives what belongs to it, then the erasure is dated and confirmed, backup included.`,
      ], after: [
        `To find out what the law asks of your practice, consult a qualified adviser. The application must be able to apply a time limit, and to show what was erased and when.`,
      ] },
      { heading: 'Google Play and the App Store: decide before the screens', body: [
        `An application with children and a microphone falls under particular rules. Open these two pages before you start designing. We read them on 1 January 2027.`,
      ], list: [
        `**Google Play,** in [its rules for families](${L.playfam}), asks developers to disclose the collection of personal and sensitive information from children, including by third-party tools built into the application. Microphone data is listed among sensitive information.`,
        `**Apple,** in [its App Store guidelines](${L.appstore}), writes that applications in the Kids category may not send personally identifiable information to third parties. Medical applications that could provide inaccurate data, or be used for diagnosis or treatment, may be examined more closely.`,
      ], after: [
        `**Three questions to settle early.** Is the application for the child, or for the parent who hands over the phone? In which category should it be presented? Which third-party tools does it contain, and what do they receive? A usage statistics tool added at the end can change the answer to the third.`,
        `This paragraph is not legal advice, and nobody can promise that an app store will accept an application.`,
      ] },
      { heading: 'Saturday: one screen per child', body: [
        `Here is the screen, line by line, as it should read in one minute. The example keeps two recordings per word.`,
      ], list: [
        `**At the top:** “Week of 20 December 2026. Evenings done: 4. Language: English. Sound: “k” at the start.”`,
        `**The listening queue:** “20 recordings, 2 minutes”, and a single button to play them one after another.`,
        `**Under each word, two buttons:** “heard right” and “to work on again”. A third, smaller one: “inaudible”.`,
        `**The comparison:** the same word, on two dates, one after the other. “Cat: Sunday, Thursday.”`,
        `**What is missing:** “20 other recordings not listened to, on the family’s phone.”`,
        `**The sentence for the family:** a text field, written by the speech therapist, then sent when they say so.`,
      ], after: [
        `**No percentage at the top of the screen.** In the scene, “100%” was the most visible line in the file, and the most misleading. Instead, the screen says what was done, what was listened to, and what was not.`,
      ] },
      { heading: 'What the application never does', body: [
        `This list goes into the specification, just like the features.`,
      ], list: [
        `**No diagnosis,** and no alert such as “see a professional”.`,
        `**No score for a child,** whether for the child, the parents or the school.`,
        `**No advice** that the speech therapist has not written.`,
        `**No list sent** unless a person has approved it.`,
        `**No comparison** between two children, even without names.`,
      ], after: [
        `If a parent writes “is this normal?”, the application does not answer the question. It passes it on, and says so: “Your question has been sent to the speech therapist.”`,
      ] },
      { heading: 'The speech therapy software around the application', body: [
        `Software for speech therapists also handles the diary, the file and the reports; that is the work of [practice software](${L.cabinet}). The exercise application sends it little: the evenings done, the words listened to, the date, and by default never the recordings.`,
      ], after: [
        `Keep a single place where a child is created. If the name has to be entered twice, it will end up written in two ways, and a recording will be left with no owner.`,
      ] },
      { heading: 'Two parents, one grandmother: a code each', body: [
        `The child does not spend every evening in the same place. So each adult has their own access, not a shared password.`,
      ], list: [
        `**One code per adult,** created by the practice or by the parent.`,
        `**One level of access per person:** do the exercise, or do the exercise and listen back.`,
        `**Access removed in one action,** which takes effect on the phone in question.`,
        `**The speech therapist sees** that an evening was done, and with which access.`,
      ], after: [
        `When two parents disagree, the application does not arbitrate. The practice writes its rule in advance: who creates access, and who can ask for it to be removed.`,
      ] },
      { heading: 'One reminder at most', body: [
        `One reminder jogs the memory. Beyond that, it feels like a reproach.`,
      ], list: [
        `**Only one per planned day,** at the time chosen by the family.`,
        `**None on a day marked “not tonight”,** and nobody asks why.`,
        `**A neutral text on the locked screen:** “Ten words are waiting for you”, without the child’s name or the words “speech therapy”.`,
        `**No streak to protect.** A week of flu erases nothing.`,
      ], after: [
        `To understand why a reminder does not arrive, see [notifications](${L.notif}).`,
      ] },
      { heading: 'Adults too', body: [
        `An adult may work on their speech with a speech therapist, after an event or an illness. The mechanism is the same: a picture, a voice, a recording, a listening session. The rest changes.`,
      ], list: [
        `**Adult words,** chosen with the person: family, job, neighbourhood.`,
        `**Plain pictures,** and no mascot.`,
        `**Large buttons,** and time: nothing disappears after a few seconds.`,
        `**A relative can help,** if the person wants it, with their own access.`,
        `**A tone between equals.** “It is recorded” suits any age; “Well done, champ” does not.`,
      ], after: [
        `Do not reuse the child’s screen with other words. Have an adult who would use it read it first, and change whatever bothers them.`,
      ] },
      { heading: 'Where AI is useful, and where it is not', body: [
        `AI has a place in this application, on the side of preparation and sorting. Every result goes through a person.`,
      ], list: [
        `**Suggesting words:** “Twenty words with “k” at the start, two syllables at most.” The speech therapist approves seven; the others stay drafts.`,
        `**Trimming silences** at the start and the end, while keeping the original until it has been listened to: a cut made too close can take away the first sound of the word.`,
        `**Setting noisy recordings aside,** without erasing them.`,
        `**Preparing the draft of a report** from the speech therapist’s notes; the speech therapist corrects and signs it.`,
        `**Not judging the child.** Not saying “right” or “wrong”. Not diagnosing.`,
      ], after: [
        `If one day you test a tool that listens to sounds, do it in the background: it gives its opinion, the speech therapist gives theirs, and you compare without the family seeing anything. Your own count decides. To keep the voices on a machine of your own, see [private AI on your servers](${L.deploy}); for what we build, [our AI services](${L.ai}).`,
      ] },
      { heading: 'One week filled in, as an example', body: [
        `The same constructed week, with “It is recorded” instead of “Well done!”, and two recordings kept per word.`,
      ], list: [
        `**List:** cup, car, cake, key, cow, cat, carrot, candle, kite, cookie. English, sound “k” at the start.`,
        `**Evenings done:** Sunday 20, Monday 21, Wednesday 23 and Thursday 24 December 2026. 40 attempts.`,
        `**Sent:** the recordings of the first and the last evening. 20 recordings, 2 minutes.`,
        `**File opened:** Saturday 26 December 2026.`,
        `**Heard with “t”, both evenings:** cup, car, cake, key, cow.`,
        `**Heard with “t”, on Thursday only:** cat.`,
        `**Heard with “k”, both evenings:** carrot, candle, kite, cookie.`,
        `**In total:** 11 recordings with “t”, 9 with “k”.`,
        `**Not listened to:** the 20 recordings of Monday and Wednesday.`,
        `**Sentence for the family:** “Thank you for these four evenings. I am keeping the same list, and we will talk about it at the session.”`,
      ], after: [
        `**What this example hides, and must say:** carrot and candle were also said with “t”, on Monday or on Wednesday. With two recordings, nobody heard it. That is what the “Not listened to” line is for.`,
      ] },
      { heading: 'The same sheet, empty, to copy', body: [
        `A sheet of paper is enough to start with. One per child and per week.`,
      ], list: [
        `**Child (initial or number):** …`,
        `**Language of the list:** …`,
        `**Sound and place in the word:** …`,
        `**Words of the week, approved by:** …`,
        `**Evenings planned, evenings done:** …`,
        `**Sending rule (which evenings, how many per word):** …`,
        `**Listened to on, by:** …`,
        `**Heard right:** …`,
        `**To work on again:** …`,
        `**Inaudible, and why:** …`,
        `**Not listened to:** …`,
        `**Sentence for the family:** …`,
        `**Recordings erased on:** …`,
      ], after: [
        `These thirteen lines are almost the outline of your database. If one of them stays empty for a whole month, ask yourself whether the application needs it.`,
      ] },
      { heading: 'A first version, kept small', body: [
        `One practice, one sound, two languages, ten families, one month. No more.`,
      ], list: [
        `**In:** the catalogue with its records, the evening in five steps, recording with a noise check, delayed sending, the Saturday screen, dated erasure.`,
        `**Out, for now:** games, statistics, the connection with the practice’s software, AI.`,
        `**Ten volunteer families,** told that this is a trial, with a number to call and the right to stop.`,
        `**A notebook at the practice:** every question a parent asks, in the parent’s own words.`,
      ], after: [
        `A connection with the practice’s software works out better once you know what is really used. Write this list with [the specification guide](${L.cahier}).`,
      ] },
      { heading: 'Mistakes to avoid', body: [
        `Seven mistakes, and what prevents them.`,
      ], list: [
        `**Congratulating instead of listening.** A neutral sentence after every attempt.`,
        `**Sending everything.** A sending rule, with the minutes shown next to it.`,
        `**Translating a list** instead of writing a second one.`,
        `**Starting with games** and finishing with recording.`,
        `**Keeping with no end date.** One time limit per use, and a visible erasure.`,
        `**One password for the whole family.** One access per adult.`,
        `**Showing the application to families** before doing a full week of listening at the practice.`,
      ] },
      { heading: 'What should you measure in the first month?', body: [
        `These numbers are about the application. They say nothing about a child’s progress: that judgement belongs to the speech therapist.`,
      ], list: [
        `**Evenings done out of evenings planned,** per family, with no ranking.`,
        `**Recordings refused because of noise.** If there are many in one family only, call them.`,
        `**Minutes of listening per week** at the practice, to compare with the time planned.`,
        `**Questions from parents,** counted per screen.`,
        `**Words changed,** with the reason: picture, sound, language.`,
        `**Recordings never listened to** by the end of the week.`,
      ], after: [
        `If the last line grows, reduce the number of recordings sent before you add anything.`,
      ] },
      { heading: 'Twelve sentences to put in the specification', body: [
        `Each one can be checked with a yes or a no.`,
      ], preOrdered: [
        `After an attempt, the screen shows that the word is recorded; it never shows that the word is right or wrong.`,
        `Only an identified professional can mark a word “heard right” or “to work on again”.`,
        `The number of recordings sent per word is set for each child, and the listening time is shown next to it.`,
        `The practice’s screen shows how many recordings have not been listened to.`,
        `Each word carries a language, a sound, a place, a picture, a model voice, an author, a date and a status.`,
        `A word with draft status appears on no family’s phone.`,
        `Without a microphone or offline, the exercise can be done, and the screen says what is not recorded or not sent.`,
        `A recording with too much noise is reported to the adult with no comment on the speech.`,
        `An up-to-date document lists every place where a voice is kept and every person who can listen to it.`,
        `Each recording has an erasure date; erasure covers the backups, within a written time.`,
        `An adult’s access is removed in one action, and the application then stops opening for that person.`,
        `The sentences shown to the child and the family can be edited without a developer, in Arabic and in French.`,
      ] },
      { heading: 'Accept it with the wrong word', body: [
        `The best test is the one in the scene. Say “tup” on purpose, and look at two screens.`,
      ], list: [
        `**The picture shows a cup; say “tup”.** What does the child see? What does the speech therapist receive? The sound must arrive as it is, without the word “right”.`,
        `**Say a word that has nothing to do with it,** then say nothing. Neither should be congratulated on its pronunciation.`,
        `**Turn on the television** and place the phone at 80 cm.`,
        `**Refuse the microphone,** then do the whole list.`,
        `**Turn off the network** at the fifth word, turn it back on, and count the recordings received.`,
        `**Remove an adult’s access,** then try to open the application on that adult’s phone.`,
        `**Erase a recording,** and ask in writing where it existed and when its backup copy disappears.`,
      ], after: [
        `Use adult voices for these tests. To organise the day and write down the results, see [the acceptance test guide](${L.recette}).`,
      ] },
      { heading: 'Twelve situations: what the application does, what the person reads', body: [
        `For each case: the action, then the sentence shown.`,
      ], list: [
        `**The television is on.** The attempt waits. “There is noise. Move the phone closer or turn the sound down.”`,
        `**A brother answers instead.** The adult can remove the attempt. “Attempt removed. Try again?”`,
        `**The child does not want to.** The application does not insist, and keeps no negative record of it. “All right. Another evening.”`,
        `**The word is said in another language.** The recording is kept separately. “Noted: said in another language.”`,
        `**The microphone is refused.** The pictures and the model voice remain. “You can continue without recording.”`,
        `**No network.** Everything stays on the phone. “10 recordings to send later.”`,
        `**One phone for two children.** The adult chooses the entry picture. “Who is starting tonight?”`,
        `**A recording is cut off.** It is set aside. “This recording is incomplete. Do it again?”`,
        `**A parent asks “is this normal?”.** The question is passed on. “Sent to the speech therapist. The application does not answer this question.”`,
        `**The speech therapist is on leave.** Recordings are received, and the return date is shown. “Listening planned from 10 January.”`,
        `**A family leaves the practice.** Access is closed, and the erasure is dated. “Your recordings will be erased on 31 January.”`,
        `**Someone else’s voice on the recording.** The speech therapist deletes it without listening to all of it. “Deleted: another person was speaking.”`,
      ], after: [
        `The last situation deserves a written rule: a conversation at home has no place in a file.`,
      ] },
      { heading: 'Ten words for talking with the technical team', body: [
        `One sentence for each.`,
      ], list: [
        `**Phoneme:** a sound that distinguishes two words in a language, such as “k” and “t”.`,
        `**IPA:** the International Phonetic Alphabet, one symbol per sound; not to be confused with an API, which connects two pieces of software.`,
        `**Transcription:** turning a voice into text.`,
        `**Model adaptation:** a setting that favours certain words during transcription.`,
        `**Decibel (dB):** the unit that compares sound levels; 6 dB less is the calculated drop when the distance doubles.`,
        `**Sampling:** how many measurements of the sound are taken each second.`,
        `**Permission:** the agreement the phone asks for before the microphone is used.`,
        `**On-device processing:** a calculation done inside the phone, without sending the sound.`,
        `**Retention period:** the written time after which a recording is erased.`,
        `**Consent:** an agreement given for a specific use, which can be withdrawn.`,
      ] },
      { heading: 'The best companies to create a speech therapy app in Algeria', body: [
        `This page ranks nobody. Start from lists that show their sources, keep three companies, and ask each of them the same questions.`,
      ], list: [
        `[App development companies in Algeria, compared](${L.topapp})`,
        `[Mobile app development companies](${L.entapp})`,
        `[Custom software development](${L.surmesure})`,
      ], after: [
        `These lists did not check these companies’ experience with speech therapy. Six questions to ask all of them, ours included. **Ask for a screen or a document, not a promise.**`,
      ], ordered: [
        `**“What does the application say when the child says “tup”?”**`,
        `**“Where is the recording one hour later?”**`,
        `**“How many minutes of listening a week for 30 children?”**`,
        `**“Who can edit a sentence shown to the child, and how?”**`,
        `**“What happens if the parent refuses the microphone?”**`,
        `**“How do you prove that a recording has been erased, backup included?”**`,
      ] },
      { heading: 'Symloop, and your list of ten words', body: [
        `Symloop is a software company in Algiers and Sétif, with more than 100 projects delivered. It builds custom software, iOS and Android apps, web platforms, SaaS and AI systems, including private AI on the client’s servers or in Europe.`,
      ], list: [
        `**A written scope before starting.** The twelve sentences on this page can go into it as they are.`,
        `**A demo every two weeks.** Come to it and say “tup”.`,
        `**Code and accounts in the client’s name.** For any other rule, for example how long voices are kept, have it written into the scope.`,
        `**A rating of 5.0 on Clutch,** to be read at the source.`,
      ], after: [
        `Bring a list of ten words, the language of each one, and the way you listen today. See [software development](${L.soft}) and [mobile apps](${L.mobile}), then [write to us](${L.contact}).`,
      ] },
      { heading: 'Twelve questions about a speech therapy app', faq: [
        { q: 'Can an application replace the speech therapist?', a: `No. It carries the words, the pictures and the recordings between two sessions. Choosing the exercises, listening and judging belong to the professional.` },
        { q: 'Can it tell whether a word is pronounced well?', a: `Do not ask it to. A transcription tool looks for the word that was meant and may write “cup” when the child said “tup”. A 2024 study also reports that recognition disappoints with children’s speech. A person listens and decides.` },
        { q: 'Does it work in Arabic, in Darija, in Kabyle?', a: `The pictures, model voices and recordings work in every language, since people prepare them and listen to them. Automatic transcription is another matter: test it with your own recordings before you believe it.` },
        { q: 'For which age?', a: `The speech therapist decides, for each child. The application must allow the size of the pictures, the length of the list and the sentences to be adapted.` },
        { q: 'Where are the recordings kept?', a: `Where the scope says, and nowhere else. Ask for a written map: every place, every person who can listen, every erasure date, backup included.` },
        { q: 'Can speech therapy exercises be done at home without internet?', a: `Yes, if the application is built for it. The week’s list is already on the phone, and the recordings leave later.` },
        { q: 'iPhone and Android?', a: `Both, if your families use both. Count their phones before you decide which comes first. The request for the microphone needs care on each of them.` },
        { q: 'Can several speech therapists share lists?', a: `Yes. Each record keeps its author, its date and its status. A shared record is copied before it is edited; the original stays intact. The children’s files are not shared along with the lists.` },
        { q: 'Can it remind without insisting?', a: `Yes: one reminder at most, at the time chosen by the family, and none on evenings marked “not tonight”.` },
        { q: 'Can it be used for adults?', a: `Yes, with other words, other pictures, larger buttons and another tone. It is a separate screen, not the child’s screen.` },
        { q: 'Can it be connected to the practice’s software?', a: `Yes, if that software can exchange data; ask its publisher in writing. Start with the evenings done and the dates, without the recordings.` },
        { q: 'Where should we start?', a: `With ten words, ten pictures and the phone’s voice recorder, for one month. Write down how long you listen each Saturday. That number will decide almost everything else.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'A transcription tool looks for the word the person probably meant.' },
      { after: 7, text: 'The number comes from the speech therapist, not from the application.' },
      { after: 15, text: 'It says “too much noise”, not “badly said”.' },
    ],
    cta: { eyebrow: 'Your words, your languages, your Saturday', title: 'How many recordings do you really listen to each week?', body: 'Send us a list of ten words, their languages, and the time you can give to listening. No recording of a child, no name. Symloop is a software company in Algiers and Sétif, with more than 100 projects delivered. Written scope before starting, a demo every two weeks, code and accounts in your name.' },
    related: { label: 'Read also', items: [
      { href: L.kine, kind: 'Practice', name: 'Physiotherapy software: prescribed sessions and home exercises' },
      { href: L.cabinet, kind: 'Practice', name: 'Medical practice software: diary, file, access' },
      { href: L.educ, kind: 'Children', name: 'An educational app for the one who cannot read yet' },
      { href: L.langues, kind: 'Languages', name: 'One application in Arabic and French' },
      { href: L.horsligne, kind: 'In the field', name: 'Offline application and synchronisation' },
      { href: L.topapp, kind: 'Sourced list', name: 'App development companies' },
    ] },
  },
  ar: {
    kind: 'أخصائيو الأرطوفونيا، عيادات، مراكز، مدارس، جمعيات، أصحاب مشاريع · الجزائر · 2027',
    title: 'تطبيق تخاطب في الجزائر (2027): قال «أحسنت» 40 مرة، وكان الطفل ما زال يقول «تلب»',
    dek: 'إعطاء تمارين للبيت هو الجزء السريع من العمل. أما ما يحدد قيمة التطبيق فهو ما يفعله بصوت الطفل: من يستمع، ومن يحكم، وماذا يُحفظ، وماذا يجد أخصائي الأرطوفونيا يوم السبت حين يفتح الملف.',
    publishedAt: 'جانفي 2027', readTime: 'قراءة في 40 دقيقة', author: 'Symloop', about: ['تطبيق تخاطب', 'تطبيق تعليم النطق', 'برنامج الأرطوفونيا', 'تطبيق لأخصائي الأرطوفونيا', 'تمارين النطق في البيت', 'تسجيل صوت الطفل', 'التعرف على كلام الأطفال', 'تطوير تطبيقات الهاتف في الجزائر'],
    intro: [
      `**تطبيق تخاطب يعطي تمارين: هذا يُبنى بسرعة؛ أما ما يحدد قيمته فهو ما يفعله بصوت الطفل.** من يستمع، ومن يحكم، وماذا يُحفظ، وماذا يجد الأخصائي يوم السبت حين يفتح الملف: هذه هي القرارات الأربعة في هذه الصفحة.`,
      `تُعرف هذه المهنة في الجزائر باسم «الأرطوفونيا». وهذه الصفحة موجهة إلى أخصائي الأرطوفونيا، وإلى عيادة فيها عدة أخصائيين، وإلى مركز أو مدرسة أو جمعية تعمل معهم، وإلى صاحب مشروع لديه فكرة عن تمارين النطق. ولا تحتاج قراءتها إلى أي معرفة بالبرمجة.`,
      `**هل تبحث عن تمرين لهذا المساء، أو تتساءل عن كلام طفل؟** لا تجيب هذه الصفحة عن ذلك، ولا يجيب عنه أي تطبيق: هذا السؤال يُطرح على مختص.`,
      `**الأمثلة مركّبة:** الطفل، والعيادة، والكلمات العشر، والمحاولات الأربعون، والأطفال الثلاثون، والتسجيلات التي مدة كل منها ست ثوانٍ، وقائمة الكلمات الـ240، ومستويات الصوت، والمسارات. إنها تُظهر آلية عمل ولا تصف أحداً. أما الحقيقي فهو ما أُخذ من الصفحات المذكورة التي قُرئت في الأول من جانفي 2027، وحساب انخفاض الصوت؛ وقد تتغير تلك الصفحات.`,
    ],
    sections: [
      { heading: 'أربعون تهنئة في أربع أمسيات', body: [
        `المشهد مركّب من أجل المثال. طفل في السادسة من عمره عليه أن يكرر عشر كلمات في البيت، في أربع أمسيات من الأسبوع: 40 محاولة. والصوت الذي يجري العمل عليه هو «ك» في أول الكلمة.`,
      ], preOrdered: [
        `**في المساء، يرى الطفل صورة كلب** ويقول «تلب».`,
        `**يستمع التطبيق ويكتب «كلب».** هذه هي الكلمة المنتظرة. ويعرض: «أحسنت!».`,
        `**في 24 محاولة من أصل 40، يقول الطفل «ت»** بدل «ك». وفي المحاولات الـ16 الأخرى، الصوت «ك» موجود. ويعرض التطبيق «أحسنت!» 40 مرة.`,
        `**يوم السبت، يفتح أخصائي الأرطوفونيا الملف:** نجاح بنسبة 100%.`,
        `**يدخل الطفل، ويرى الصورة،** ويقول «تلب».`,
      ], after: [
        `**لم يكن هناك أي عطل.** أداة تحويل الصوت إلى نص تبحث عن الكلمة التي أراد الشخص على الأرجح قولها. وهنا كان العمل يدور تحديداً حول الفرق بين الكلمة المنتظرة والكلمة المنطوقة، فمحت الأداة هذا الفرق 24 مرة.`,
        `هذا هو التطبيق المركّب في مشهدنا. ولا تقول هذه الصفحة إن تطبيقاً موجوداً يتصرف هكذا؛ بل تعطيك ما تتحقق به.`,
      ] },
      { heading: 'الجواب المختصر في تسعة قرارات', body: [
        `كل قرار مشروح أدناه.`,
      ], list: [
        `**«مسجَّل» و«صحيح» كلمتان مختلفتان.** يستطيع التطبيق أن يقول الأولى في كل مرة. أما الثانية فيقولها إنسان.`,
        `**التمرين ليس كلمة:** إنه صوت، وموضع في الكلمة، ولغة، وصورة، ونطق نموذجي.`,
        `**يجب أن يتسع الأسبوع للاستماع،** أي أسبوع أخصائي الأرطوفونيا.`,
        `**بضعة تسجيلات تختارها قاعدة** أفضل من 40 ملفاً لا يفتحها أحد.`,
        `**يُتحقق من بُعد الهاتف** قبل كل تسجيل.`,
        `**يُحفظ صوت الطفل لسبب،** ولمدة مكتوبة، وفي مكان معروف.`,
        `**الولي ليس ممتحِناً:** لمسة واحدة، ولا علامة.`,
        `**لا ترتيب بين الأطفال،** ولا سلسلة أيام تضيع بسبب مساء فيه حمّى.`,
        `**كل كلمة تحمل لغتها.** قد تعيش العربية والدارجة والقبائلية والفرنسية عند الطفل نفسه.`,
      ], after: [
        `**ما لا تتناوله هذه الصفحة.** المواعيد وملف المريض: [برنامج العيادة الطبية](${L.cabinet}). تمارين الجسم: [برنامج العلاج الطبيعي](${L.kine}). ملاحظات الجلسة ومن يقرؤها: [برنامج الأخصائي النفسي](${L.psy}). تعلّم القراءة وحسابات الأطفال: [التطبيق التعليمي](${L.educ}). محضر اجتماع: [تحويل الصوت إلى نص](${L.transc}).`,
      ] },
      { heading: 'هل يجب أن تبنيه؟ ثلاث حالات بصراحة', body: [
        `حالة واحدة من الثلاث تحتاج إلى تطوير.`,
      ], preOrdered: [
        `**أخصائي يعمل وحده مع عائلات قليلة.** قائمة مطبوعة فيها صور، ومسجل الصوت الموجود أصلاً في هاتف الأولياء. ويوم السبت يستمع الجميع معاً.`,
        `**منتج موجود يناسبك.** يغطي اللغات والأصوات التي تعمل عليها، وتناسبك أجوبته المكتوبة عن التسجيلات: استعمله.`,
        `**تطبيقك الخاص.** له ما يبرره حين تكون لديك طريقتك، وقوائم بعدة لغات يُتحدث بها هنا، وعدة أخصائيين أو مركز، وتريد أن تقرأ أسبوع طفل في دقيقة واحدة.`,
      ], after: [
        `قبل الحالة الثالثة، عِش شهراً مع الأولى. سجّل ما تنساه العائلات، وما تستمع إليه فعلاً، وما لم يتسع وقتك للاستماع إليه. هذه القوائم الثلاث هي بداية دفتر الشروط.`,
      ] },
      { heading: 'من يقول «أحسنت»؟', body: [
        `هذا هو القرار الرئيسي. لنعد إلى المحاولات الأربعين في المشهد، ومنها 24 محاولة نُطق فيها «ت». مدة كل تسجيل ست ثوانٍ، وتتابع العيادة في المثال 30 طفلاً لكل منهم عشر كلمات وأربع أمسيات. اختر من يحكم.`,
      ], visual: 'bravo', after: [
        `**يكتب التطبيق الكلمة ويهنّئ:** 24 محاولة فيها «ت» تنال «أحسنت»، ولا يستمع أحد. الملف مليء بأخبار سارّة غير صحيحة.`,
        `**الولي يحكم:** ثماني محاولات فيها «ت» تنال «أحسنت». في المثال، يسمع الولي خطأين من كل ثلاثة أخطاء؛ وهذا افتراض وليس إحصاءً. ويتحول المساء إلى امتحان.`,
        `**يُرسل كل شيء إلى أخصائي الأرطوفونيا:** لا تهنئة في غير محلها، لكن 40 تسجيلاً مدة كل منها ست ثوانٍ تساوي أربع دقائق لكل طفل، و**120 دقيقة في الأسبوع لـ30 طفلاً**. ساعتان يجب إيجادهما كل أسبوع.`,
        `**يقول التطبيق «تم التسجيل» ويرسل تسجيلاً واحداً لكل كلمة:** لا تهنئة في غير محلها، وعشرة تسجيلات، ودقيقة واحدة لكل طفل، و**30 دقيقة لـ30 طفلاً**. التطبيق لا يحكم. إنه يحضّر استماعاً يتسع له الأسبوع.`,
      ] },
      { heading: 'ما تقوله الشاشة للطفل، وما لا تقوله أبداً', body: [
        `قد يقرأ الطفل الشاشة أو يسمعها. لذلك تُختار كل جملة مع أخصائي الأرطوفونيا، ويستطيع تعديلها دون المرور بمطوّر.`,
      ], list: [
        `**بعد كل محاولة:** «تم التسجيل.»`,
        `**لإعادة المحاولة:** «مرة أخرى؟»، مع زر «لا» بحجم زر «نعم».`,
        `**في النهاية:** «انتهينا لهذا المساء. سنستمع معاً يوم السبت.»`,
        `**إذا توقف الطفل في المنتصف:** «نحتفظ بما أُنجز.»`,
        `**لا تقول أبداً:** «خطأ»، أو علامة × حمراء، أو علامة من عشرين، أو نسبة مئوية، أو صوت يدل على الفشل.`,
        `**ولا تقول أبداً:** «ضاعت ثلاثة أيام»، أو مرتبة الطفل بين غيره.`,
      ], after: [
        `يجوز أن نشكر الطفل لأنه أنجز التمرين: «شكراً، عشر كلمات هذا المساء.» تتحدث هذه الجملة عما فعله، والتطبيق يستطيع أن يعرف ذلك. وهي لا تتحدث عن طريقة نطقه.`,
      ] },
      { heading: 'لماذا تكتب الآلة «كلب»', body: [
        `خدمة تحويل الصوت إلى نص تُرجع نصاً، وتختار بين عدة احتمالات. وتصف وثائق Google Speech-to-Text [خاصية اسمها تكييف النموذج](${L.adapt})، تساعد الخدمة على التعرف على كلمات أو عبارات معينة بوتيرة أعلى من الاحتمالات الأخرى.`,
      ], list: [
        `**المثال الذي تعطيه الصفحة** بالإنجليزية: التعرف على كلمة «weather» أكثر من كلمة «whether»، وهما كلمتان متقاربتان في السمع.`,
        `**حدّ مكتوب في الصفحة نفسها:** الأثر صغير نسبياً في الإعداد الافتراضي، خاصة مع عبارة من كلمة واحدة. ويمكن زيادته بإعداد آخر.`,
      ], after: [
        `**هذا استنتاجنا نحن، وليس كلام Google:** إعطاء الخدمة قائمة كلمات الأسبوع العشر يدفعها نحو الكلمة المنتظرة. هذا يساعد من يُملي رسالة. وهو عكس المطلوب هنا، إذ نريد أن نعرف أن الطفل قال «تلب».`,
        `وإذا عرض عليك مورّد علامة على النطق، فالسؤال يبقى نفسه: ماذا نرى حين يقول الطفل «تلب»؟ اطلب أن يُعرض عليك ذلك بتسجيلاتك التجريبية.`,
      ] },
      { heading: 'ماذا يقول البحث العلمي عن أصوات الأطفال', body: [
        `دراستان قُرئتا في صفحتيهما في الأول من جانفي 2027. لا تتحدثان عن عيادتك، لكنهما تدعوان إلى الحذر.`,
      ], list: [
        `**دراسة من سنة 2024** عن [التعرف على كلام أطفال يتحدثون مع روبوت](${L.etude1}) تذكر أن هذه الأدوات تخيّب الأمل مع كلام الأطفال، رغم التقدم. وأفضل نموذج فيها يتعرف على 60.3% من الجمل بشكل صحيح، إذا تجاوزنا الفروق النحوية الصغيرة.`,
        `**دراسة نُشرت على arXiv سنة 2025،** عن كلام أطفال بالفرنسية و[تعلّم القراءة](${L.etude2})، تصف مجالاً ما زال قليل التطور بسبب نقص البيانات، خاصة خارج الإنجليزية. وهي تسعى إلى التعرف على الفونيمات، أي الأصوات، بدل الكلمات.`,
      ], after: [
        `**والعربية؟** تتضمن قائمة Google Speech-to-Text [العربية في الجزائر، بالرمز ar-DZ](${L.gstt}). ووجود لغة في قائمة ليس وعداً بشأن طفل في السادسة. اختبر بتسجيلاتك أنت، التي أُجريت بموافقة العائلات، وعُدّ بنفسك. أما طريقة تجربة الذكاء الاصطناعي على بياناتك فتجدها في [دليل اختيار شركة الذكاء الاصطناعي](${L.agenceia}).`,
      ] },
      { heading: 'كم تسجيلاً يجب حفظه لكل كلمة؟', body: [
        `الاستماع إلى تسجيل واحد لكل كلمة يأخذ دقيقة، لكنه قد يصادف المساء الجيد. إليك كلمات المشهد العشر. يظهر الصوت «ت» في ثماني كلمات منها؛ أما الكلمتان الأخريان فنُطقتا بـ«ك» في الأمسيات الأربع. والقاعدة المركّبة تحفظ المساء الأول، ثم الأخير، ثم الثاني، ثم الثالث. غيّر العدد.`,
      ], visual: 'ecoutes', after: [
        `**تسجيل واحد:** يُسمع الخطأ في خمس كلمات من أصل ثمانٍ، مقابل 30 دقيقة لـ30 طفلاً. **تسجيلان:** ست كلمات و60 دقيقة؛ وتظهر كلمة «كأس»، لأنها لم تُنطق بـ«ت» إلا في المساءين الأخيرين. **ثلاثة تسجيلات:** سبع كلمات و90 دقيقة. **أربعة تسجيلات:** الكلمات الثماني كلها و120 دقيقة.`,
        `**قد تفوّت العيّنة خطأً، ويجب أن تقول الشاشة ذلك:** «20 تسجيلاً من أصل 40. والباقي في هاتف العائلة.»`,
        `**العدد يحدده أخصائي الأرطوفونيا، لا التطبيق.** وقد يتغير من طفل إلى آخر ومن أسبوع إلى آخر. ويعرض التطبيق بجانبه ما يتطلبه من وقت: دقائق الاستماع في الأسبوع.`,
        `خطّط لزر «الاستماع إلى الباقي أيضاً». فإذا أثارت كلمة سؤالاً، وجب أن تبقى الأمسيات الأربع متاحة حتى يوم السبت.`,
      ] },
      { heading: 'بطاقة الكلمة', body: [
        `كلمة «كلب» في قائمة لا تقول على ماذا نعمل. إليك الأسطر الأحد عشر في بطاقة كلمة، مملوءة من أجل المثال.`,
      ], list: [
        `**الكلمة:** كلب.`,
        `**اللغة:** العربية.`,
        `**الصوت الذي نعمل عليه:** «ك».`,
        `**موضع الصوت:** في أول الكلمة.`,
        `**المقاطع:** مقطع واحد.`,
        `**الصورة:** كلب وحده، على خلفية موحدة، دون نص.`,
        `**النطق النموذجي:** نسختان، عادية وبطيئة.`,
        `**صاحب النطق النموذجي:** الاسم وموافقة مكتوبة.`,
        `**صاحب البطاقة:** أخصائي الأرطوفونيا الذي اقترحها.`,
        `**التاريخ:** 12 ديسمبر 2026.`,
        `**الحالة:** مسودة أو معتمدة.`,
      ], after: [
        `**المسودة لا تصل أبداً إلى عائلة.** الاعتماد فعل له اسم وتاريخ. وهكذا لا تصبح كلمة أُضيفت على عجل ذات مساء تمريناً عن طريق الخطأ.`,
        `تستحق الصورة العناية نفسها التي تستحقها الكلمة. فإذا رأى الطفل كلباً وقال «ذئب»، فالصورة هي التي يجب تغييرها. عُدّ هذه الكلمات.`,
      ] },
      { heading: 'عشر كلمات من أصل 240', body: [
        `تتضمن قائمة مركّبة 240 كلمة مع صورها. وبما أن كل بطاقة تحمل أسطرها، تُعدّ قائمة الأسبوع بوضع علامات في خانات. نقترح هنا خمسة معايير، وستحل محلها معايير ممارستك.`,
      ], visual: 'criteres', after: [
        `**دون أي معيار:** 240 كلمة. **الصوت «ك»:** 70 كلمة. **في أول الكلمة:** 33 كلمة. **مقطعان على الأكثر:** 24 كلمة. **لغة البيت:** 13 كلمة. **لم يُتدرّب عليها بعد:** عشر كلمات. هذه هي قائمة المشهد.`,
        `**التطبيق يفرز ولا يختار.** يعرض الكلمات العشر الباقية، ثم يحذف أخصائي الأرطوفونيا منها أو يضيف إليها. وإذا لم يترك الفرز إلا ثلاث كلمات، تقول الشاشة ذلك وتقترح حذف معيار، بدل إكمال القائمة في صمت بكلمات غير مناسبة.`,
        `هنا يستفيد عدة أخصائيين من العمل معاً: بطاقة اعتمدها أحدهم تفيد الآخرين، واسم صاحبها ظاهر.`,
      ] },
      { heading: 'من يسجل النطق النموذجي؟', body: [
        `يسمع الطفل الكلمة قبل أن يقولها. ولهذا النطق أهمية الصورة نفسها.`,
      ], list: [
        `**شخص من هنا،** ينطق كما ينطق الناس حول الطفل.`,
        `**متحدث واحد لكل لغة،** هو نفسه من أول كلمة في القائمة إلى آخرها.`,
        `**نسختان:** عادية وبطيئة، تُسجل كلتاهما. فالملف الذي يبطئه برنامج ليس الشيء نفسه.`,
        `**لا نطق مولّداً بالحاسوب** ما لم يستمع أخصائي الأرطوفونيا إلى كل كلمة.`,
        `**موافقة مكتوبة** من هذا الشخص، ووسيلة لاستبدال تسجيلاته إذا غيّر رأيه.`,
      ], after: [
        `سجّل في غرفة هادئة، في جلسة واحدة، بالهاتف نفسه وعلى البعد نفسه. ثم أسمِع القائمة لشخص ثانٍ دون أن تريه الكلمات: يكتب ما يسمعه.`,
      ] },
      { heading: 'كتابة صوت دون الارتباط بالإملاء', body: [
        `يُكتب الصوت «ك» بحرف واحد في العربية، لكنه يُكتب في الفرنسية بثلاث طرق: «c» و«k» و«qu». لذلك يخطئ البحث بالحرف حين تجمع القائمة عدة لغات. وتنشر الجمعية الصوتية الدولية جدول رموز هو الأبجدية الصوتية الدولية: رمز واحد لكل صوت، مهما كانت اللغة.`,
      ], list: [
        `**في البطاقة:** الرمز، من أجل الفرز ومن أجل الحديث بين الأخصائيين.`,
        `**بجانبه:** كلمة مثال في كل لغة، للتأكد من أن الجميع يقصد الصوت نفسه.`,
        `**في هاتف العائلة:** الصورة والنطق النموذجي. ولا يظهر الرمز أبداً.`,
      ], after: [
        `خانة «الصوت» قائمة مغلقة، لا نص حر. وإلا أصبحت «ك» و«الكاف» و«حرف الكاف» و«صوت الكاف» أربعة أصوات مختلفة في القائمة نفسها.`,
      ] },
      { heading: 'العربية والدارجة والقبائلية والفرنسية: أربع لغات عند طفل واحد', body: [
        `يرى الطفل صورة قط. وتنتظر القائمة كلمة «قط». فيجيب الطفل بلغة أخرى من لغات البيت. هل أساء نطق الكلمة؟ لا: لقد قال كلمة أخرى، وربما قالها جيداً جداً.`,
      ], list: [
        `**كل كلمة تعرض لغتها** في قائمة أخصائي الأرطوفونيا، والنطق النموذجي يُسمعها للطفل.`,
        `**زر للولي:** «قيلت بلغة أخرى». إنه لا يحكم على شيء، بل يضع التسجيل في مكانه المناسب.`,
        `**يمكن أن تجمع القائمة عدة لغات** إذا قرر أخصائي الأرطوفونيا ذلك. ولا يترجم التطبيق أبداً قائمة من تلقاء نفسه: فالكلمة المترجمة لا تبدأ بالصوت نفسه.`,
        `**للقبائلية قائمتها الخاصة،** يكتبها ويراجعها شخص يتحدث بها.`,
        `**شاشات الولي** متوفرة بالعربية وبالفرنسية، وتُضبط لكل شخص لا لكل عائلة.`,
      ], after: [
        `كلمة «كلب» وترجمتها لا تدرّبان على الصوت نفسه. ولهذا تُبنى قائمة الكلمات لغةً لغةً ولا تُترجم. أما عرض الشاشات من اليمين إلى اليسار ومن اليسار إلى اليمين فتجده في [تطبيق بالعربية والفرنسية](${L.langues}).`,
      ] },
      { heading: 'المساء في البيت، في خمس خطوات', body: [
        `الوقت متأخر، وأحدهم يحضّر العشاء. يجب أن يتسع ذلك الوقت لمساء التطبيق.`,
      ], preOrdered: [
        `**الفتح.** يفتح الشخص البالغ الهاتف. ولا يكتب الطفل أي كلمة مرور.`,
        `**رؤية الصورة.** صورة واحدة في كل مرة، وبحجم كبير.`,
        `**الاستماع إلى النطق النموذجي،** بعدد المرات التي يريدها.`,
        `**قول الكلمة.** زر واحد للبدء، ويتوقف التسجيل وحده بعد لحظة صمت.`,
        `**التوقف.** بعد آخر كلمة أو قبلها. زر «توقف» موجود دائماً.`,
      ], after: [
        `**مساحة لكل طفل.** لكل من الطفلين في العائلة الواحدة صورة دخول خاصة به، ويختار الشخص البالغ قبل أن يعطيه الهاتف. وإلا ذهب صوت أحدهما إلى ملف الآخر.`,
        `لا شيء آخر في هذه الشاشات: لا متجر، ولا رابط، ولا إشهار، ولا خروج نحو تطبيق آخر.`,
      ] },
      { heading: 'الميكروفون: إذن، وجملة تُكتب بعناية', body: [
        `يبدأ التسجيل بسؤال من الهاتف. في Android، تصنف الوثائق تسجيل الصوت ضمن الأذونات التي تسميها خطِرة، و[يجب أن يطلبه التطبيق أثناء عمله](${L.mediarec}). وفي iPhone، يجب أن [يعرض سبب طلب الميكروفون](${L.micj}).`,
      ], list: [
        `**الجملة، بلغة العائلة:** «يسجل الميكروفون الكلمة التي يقولها طفلك، ليستمع إليها أخصائي الأرطوفونيا. ويمكنك طلب حذفها في أي وقت.»`,
        `**يجب أن تكون صادقة.** إذا مرّ التسجيل بخدمة أخرى، قالت الجملة ذلك.`,
        `**تأتي في الوقت المناسب:** عند أول كلمة، بعد سطر يشرح، لا عند فتح التطبيق.`,
        `**الرفض لا يوقف كل شيء.** تبقى الصورة والنطق النموذجي متاحين، وتضع العائلة علامة على «أُنجز دون تسجيل».`,
        `**إشارة ظاهرة أثناء التسجيل،** ولا يُسجل شيء دون هذه الإشارة.`,
      ], after: [
        `قد يرفض الولي الميكروفون ويريد الصور مع ذلك. خطّط لهذه الحالة منذ البداية، واعرضها في العيادة كما هي: «أُنجز دون تسجيل»، لا «غائب».`,
      ] },
      { heading: 'على أي بعد نضع الهاتف؟', body: [
        `قبل المقارنة بين هاتفين، جرّب الهاتف نفسه على بعد 20 سم ثم 60 سم. في مجال حر بلا جدران، ينخفض مستوى مصدر صوت صغير بستة ديسيبل كلما تضاعفت المسافة: هذا حساب رياضي (عشرون ضرب اللوغاريتم العشري لنسبة المسافتين). أما مستويات البداية فمركّبة: صوت بمستوى 60 ديسيبل على بعد 20 سم، وغرفة فيها تلفاز بمستوى 48 ديسيبل. أبعِد الهاتف.`,
      ], visual: 'distance', after: [
        `**على بعد 20 سم،** يتجاوز صوت الطفل ضجيج الغرفة بـ12 ديسيبل. **على بعد 40 سم،** يصل بمستوى 54 ديسيبل: الفارق ستة ديسيبل. **على بعد 80 سم،** يصل بمستوى 48 ديسيبل، مثل التلفاز: الفارق صفر. **على بعد 10 سم،** يعطي الحساب 66 ديسيبل، لكن النَّفَس قد يفسد التسجيل.`,
        `**الحدود مركّبة، وتُضبط بتجاربك.** في الشكل، يطلب التطبيق تقريب الهاتف حين ينزل الفارق تحت ستة ديسيبل، وإبعاده قليلاً حين يكون على أقل من 15 سم.`,
        `**الغرفة الحقيقية ليست مجالاً حراً.** فالجدران تعيد الصوت، ويكون الانخفاض أصغر مما في الحساب. ولهذا يقيس التطبيق ولا يخمّن: ثانيتان من الصمت قبل أول كلمة لمعرفة ضجيج الغرفة، ثم جملة واحدة: «قرّب الهاتف» أو «المسافة مناسبة».`,
        `يخص هذا الفحص التسجيل، ولا يخص الكلام أبداً. إنه يقول «الضجيج كبير»، ولا يقول «نطق سيئ».`,
      ] },
      { heading: 'دون اتصال، يستمر المساء', body: [
        `كلمات الأسبوع وصورها ونطقها النموذجي موجودة مسبقاً في الهاتف. أما التسجيلات فتُرسل لاحقاً.`,
      ], list: [
        `**شارة تقول ما ينتظر:** «عشرة تسجيلات في انتظار الإرسال».`,
        `**الإرسال المنقطع يُستأنف** دون إنشاء نسخة مكررة.`,
        `**ترى العيادة الفرق** بين «لم يُنجز» و«لم يصل بعد».`,
        `**العائلة تختار:** الإرسال فوراً، أو عبر Wi-Fi فقط.`,
      ], after: [
        `السطر الثالث يجنّبك سوء تفاهم صباح يوم سبت. أما آلية الإرسال المؤجل فمشروحة في [التطبيق دون اتصال](${L.horsligne}).`,
      ] },
      { heading: 'أين يوجد الصوت بعد ساعة؟', body: [
        `سُجلت كلمة مدتها ست ثوانٍ على الساعة 19:00. فأين توجد على الساعة 20:00؟ لنعدّ ثلاثة أشياء: **الأماكن** التي يوجد فيها التسجيل، و**الأشخاص** الذين يستطيعون الاستماع إليه، و**طلبات الحذف** اللازمة حتى لا يبقى له وجود. الخرائط الأربع مركّبة. اختر مساراً.`,
      ], visual: 'bocaux', after: [
        `**مجموعة في تطبيق مراسلة:** ستة أماكن (هاتف كل من الوليين، وهاتف الجدة، وهاتف أخصائي الأرطوفونيا، وهاتف استقبال العيادة، وخوادم تطبيق المراسلة)، وخمسة أشخاص، وستة طلبات حذف. **خدمة تحويل الصوت إلى نص مع خادم التطبيق:** ثلاثة أماكن (الخدمة، والخادم، ونسخته الاحتياطية)، وأربعة أشخاص (الولي، وأخصائي الأرطوفونيا، ومن يدير الخادم، وموظفو الخدمة محسوبين شخصاً واحداً)، وثلاثة طلبات حذف.`,
        `**خادم التطبيق فقط:** مكانان مع النسخة الاحتياطية، وثلاثة أشخاص (هم أنفسهم دون موظفي الخدمة)، وطلبا حذف. **هاتف العائلة فقط:** مكان واحد، وشخصان (الولي، وأخصائي الأرطوفونيا الذي يستمع يوم السبت في العيادة)، ولا طلب حذف، لأن العائلة تحذف بنفسها.`,
        `لهذا المسار الأخير حدوده: ضياع الهاتف يعني ضياع الأسبوع، ولا يُستمع إلى شيء قبل يوم السبت، وقد يضيف النسخ الاحتياطي التلقائي للهاتف مكاناً آخر.`,
        `**لا تصف هذه الخرائط أي خدمة حقيقية.** ارسم خريطتك بأجوبة مكتوبة. وهناك نقطة يجب التحقق منها مبكراً: تذكر وثائق Android أن خدمة التعرف على الكلام فيه [ترسل الصوت على الأرجح إلى خوادم بعيدة](${L.sprec}). فإذا كانت جملتك تقول «لا شيء يغادر الهاتف»، فتحقق من ذلك. لاختيار المكان، اقرأ [أين تستضيف تطبيقك](${L.heberg})؛ ولحماية الوصول إليه، [أمن التطبيقات](${L.secu}).`,
      ] },
      { heading: 'الحفظ لسبب، والحذف في تاريخ', body: [
        `«نحتفظ بكل شيء ثم نرى» ليست قاعدة. يُحفظ صوت الطفل لأنه يفيد في شيء ما، ويُكتب هذا السبب أمام مدة. والمدد أدناه أمثلة تستبدلها بمددك.`,
      ], list: [
        `**تسجيلات الأسبوع:** من أجل استماع يوم السبت. تُحذف بعد الاستماع، أو بعد 30 يوماً.`,
        `**تاريخان للكلمة نفسها:** من أجل المقارنة مع العائلة. يُحفظان ما دام أخصائي الأرطوفونيا يرى ذلك، مع تاريخ للمراجعة.`,
        `**أي استعمال آخر،** مثل تدريب أداة أو عرض مثال في دورة تكوينية: موافقة منفصلة ومكتوبة، ويمكن سحبها.`,
        `**عائلة تغادر العيادة:** تتسلم ما يعود إليها، ثم يُؤرخ الحذف ويُؤكد، بما في ذلك النسخة الاحتياطية.`,
      ], after: [
        `لمعرفة ما يطلبه القانون من عيادتك، استشر مختصاً مؤهلاً. أما التطبيق فيجب أن يعرف كيف يطبق مدة، وأن يُظهر ما حُذف ومتى.`,
      ] },
      { heading: 'Google Play وApp Store: قرارات تسبق الشاشات', body: [
        `يخضع تطبيق فيه أطفال وميكروفون لقواعد خاصة. افتح هاتين الصفحتين قبل التصميم. وقد قرأناهما في الأول من جانفي 2027.`,
      ], list: [
        `**Google Play،** في [قواعده الخاصة بالعائلات](${L.playfam})، يطلب التصريح بجمع المعلومات الشخصية والحساسة عن الأطفال، بما في ذلك ما تجمعه أدوات خارجية مدمجة في التطبيق. وبيانات الميكروفون مذكورة ضمن المعلومات الحساسة.`,
        `**Apple،** في [قواعد App Store](${L.appstore})، تذكر أن تطبيقات فئة الأطفال لا يجوز أن ترسل إلى أطراف ثالثة معلومات تحدد هوية شخص. أما التطبيقات الطبية التي قد تعطي بيانات غير دقيقة، أو تُستعمل في التشخيص أو العلاج، فقد تُفحص بتدقيق أكبر.`,
      ], after: [
        `**ثلاثة أسئلة تُحسم مبكراً.** هل يتوجه التطبيق إلى الطفل أم إلى الولي الذي يعطيه الهاتف؟ في أي فئة يُقدَّم؟ ما الأدوات الخارجية التي يتضمنها، وماذا يصلها؟ قد تغيّر أداة إحصاء تُضاف في النهاية جواب السؤال الثالث.`,
        `هذه الفقرة ليست رأياً قانونياً، ولا يمكن لأحد أن يَعِد بقبول تطبيق في متجر.`,
      ] },
      { heading: 'يوم السبت: شاشة لكل طفل', body: [
        `إليك الشاشة سطراً بسطر، كما يجب أن تُقرأ في دقيقة واحدة. في المثال تسجيلان محفوظان لكل كلمة.`,
      ], list: [
        `**في الأعلى:** «أسبوع 20 ديسمبر 2026. الأمسيات المنجزة: أربع. اللغة: العربية. الصوت: «ك» في أول الكلمة.»`,
        `**قائمة الاستماع:** «20 تسجيلاً، دقيقتان»، وزر واحد للاستماع إليها تباعاً.`,
        `**تحت كل كلمة زران:** «سُمعت صحيحة» و«تحتاج إلى مزيد من العمل». وزر ثالث أصغر: «غير مسموعة».`,
        `**المقارنة:** الكلمة نفسها في تاريخين، الواحد بعد الآخر. «كأس: الأحد، الخميس.»`,
        `**ما ينقص:** «20 تسجيلاً آخر لم يُستمع إليها، في هاتف العائلة.»`,
        `**الجملة الموجهة إلى العائلة:** خانة نص يكتبها أخصائي الأرطوفونيا، وتُرسل حين تكون جاهزة.`,
      ], after: [
        `**لا نسبة مئوية في أعلى الشاشة.** في المشهد، كانت «100%» أوضح سطر في الملف وأكثرها تضليلاً. وبدلاً منها، تقول الشاشة ما أُنجز، وما استُمع إليه، وما لم يُستمع إليه.`,
      ] },
      { heading: 'ما لا يفعله التطبيق أبداً', body: [
        `تُكتب هذه القائمة في دفتر الشروط مثل الوظائف تماماً.`,
      ], list: [
        `**لا تشخيص،** ولا تنبيه من نوع «استشر مختصاً».`,
        `**لا علامة للطفل،** لا له، ولا لوليه، ولا للمدرسة.`,
        `**لا نصيحة** لم يكتبها أخصائي الأرطوفونيا.`,
        `**لا قائمة تُرسل** قبل أن يعتمدها شخص.`,
        `**لا مقارنة** بين طفلين، حتى دون أسماء.`,
      ], after: [
        `إذا كتب الولي «هل هذا طبيعي؟»، فلا يجيب التطبيق عن السؤال. بل ينقله ويقول ذلك: «أُرسل سؤالك إلى أخصائي الأرطوفونيا.»`,
      ] },
      { heading: 'برنامج الأرطوفونيا حول التطبيق', body: [
        `يدير برنامج أخصائي الأرطوفونيا أيضاً المواعيد والملف والتقارير؛ وهذا عمل [برنامج العيادة](${L.cabinet}). ولا يرسل إليه تطبيق التمارين إلا القليل: الأمسيات المنجزة، والكلمات التي استُمع إليها، والتاريخ، ولا يرسل التسجيلات أبداً في الإعداد الافتراضي.`,
      ], after: [
        `احتفظ بمكان واحد يُنشأ فيه ملف الطفل. فإذا وجب إدخال الاسم مرتين، فسينتهي مكتوباً بطريقتين، ويبقى تسجيل بلا صاحب.`,
      ] },
      { heading: 'وليّان وجدة: رمز لكل منهم', body: [
        `لا يقضي الطفل كل أمسياته في المكان نفسه. لذلك لكل شخص بالغ دخوله الخاص، لا كلمة مرور مشتركة.`,
      ], list: [
        `**رمز لكل شخص بالغ،** تنشئه العيادة أو الولي.`,
        `**صلاحية لكل شخص:** إجراء التمرين، أو إجراء التمرين وإعادة الاستماع.`,
        `**صلاحية تُسحب بخطوة واحدة،** ويسري ذلك على الهاتف المعني.`,
        `**يرى أخصائي الأرطوفونيا** أن مساءً أُنجز، وبأي دخول.`,
      ], after: [
        `حين يختلف الوليّان، لا يحكم التطبيق بينهما. بل تكتب العيادة قاعدتها مسبقاً: من ينشئ الدخول، ومن يستطيع طلب سحبه.`,
      ] },
      { heading: 'تذكير واحد على الأكثر', body: [
        `التذكير الواحد يساعد على عدم النسيان. وما زاد عليه يشبه اللوم.`,
      ], list: [
        `**تذكير واحد لكل يوم مقرر،** في الساعة التي تختارها العائلة.`,
        `**لا تذكير في يوم عليه علامة «ليس هذا المساء»،** ولا يسأل أحد عن السبب.`,
        `**نص محايد على الشاشة المقفلة:** «عشر كلمات في انتظارك»، دون اسم الطفل ودون كلمة «الأرطوفونيا».`,
        `**لا سلسلة يجب الحفاظ عليها.** أسبوع من المرض لا يمحو شيئاً.`,
      ], after: [
        `لمعرفة لماذا لا يصل التذكير، اقرأ [إشعارات التطبيق](${L.notif}).`,
      ] },
      { heading: 'للبالغين أيضاً', body: [
        `قد يعمل شخص بالغ على كلامه مع أخصائي الأرطوفونيا، بعد حادث أو مرض. الآلية نفسها: صورة، ونطق، وتسجيل، واستماع. والباقي يتغير.`,
      ], list: [
        `**كلمات للبالغين،** تُختار مع الشخص: أقاربه، ومهنته، وحيّه.`,
        `**صور بسيطة،** ولا شخصيات كرتونية.`,
        `**أزرار كبيرة،** ووقت كافٍ: لا يختفي شيء بعد بضع ثوانٍ.`,
        `**يستطيع أحد الأقارب المساعدة،** إذا أراد الشخص ذلك، بدخول خاص به.`,
        `**نبرة بين شخصين متساويين.** «تم التسجيل» تناسب كل الأعمار؛ أما «أحسنت يا بطل» فلا.`,
      ], after: [
        `لا تُعِد استعمال شاشة الطفل بكلمات أخرى. بل اطلب من شخص بالغ معنيّ أن يقرأها أولاً، وغيّر ما يزعجه.`,
      ] },
      { heading: 'أين يفيد الذكاء الاصطناعي وأين لا يفيد', body: [
        `للذكاء الاصطناعي مكان في هذا التطبيق، في جانب التحضير والفرز. وكل نتيجة تمر بإنسان.`,
      ], list: [
        `**اقتراح كلمات:** «عشرون كلمة تبدأ بالصوت «ك»، من مقطعين على الأكثر.» يعتمد أخصائي الأرطوفونيا سبعاً منها، وتبقى الأخرى مسودات.`,
        `**قص الصمت** في البداية والنهاية، مع الاحتفاظ بالأصل إلى أن يُستمع إليه: فالقص القريب جداً قد يحذف أول صوت في الكلمة.`,
        `**عزل التسجيلات الكثيرة الضجيج،** دون حذفها.`,
        `**إعداد مسودة تقرير** من ملاحظات أخصائي الأرطوفونيا، الذي يصححها ويوقعها.`,
        `**عدم الحكم على الطفل.** لا يقول «صحيح» ولا «خطأ». ولا يشخّص.`,
      ], after: [
        `إذا اختبرت يوماً أداة تستمع إلى الأصوات، فافعل ذلك في صمت: تعطي الأداة رأيها، ويعطي أخصائي الأرطوفونيا رأيه، وتقارن دون أن ترى العائلة شيئاً. والذي يقرر هو عدّك أنت. ولحفظ الأصوات على جهاز تملكه، اقرأ [الذكاء الاصطناعي الخاص على خوادمك](${L.deploy})؛ ولمعرفة ما نبنيه، [خدماتنا في الذكاء الاصطناعي](${L.ai}).`,
      ] },
      { heading: 'أسبوع مملوء من أجل المثال', body: [
        `الأسبوع المركّب نفسه، مع «تم التسجيل» بدل «أحسنت!»، ومع تسجيلين محفوظين لكل كلمة.`,
      ], list: [
        `**القائمة:** كلب، كتاب، كرسي، كرة، كعكة، كأس، كوخ، كنز، كبش، كيس. بالعربية، الصوت «ك» في أول الكلمة.`,
        `**الأمسيات المنجزة:** الأحد 20 والاثنين 21 والأربعاء 23 والخميس 24 ديسمبر 2026. 40 محاولة.`,
        `**ما أُرسل:** تسجيلات المساء الأول والمساء الأخير. 20 تسجيلاً، دقيقتان.`,
        `**فُتح الملف:** السبت 26 ديسمبر 2026.`,
        `**سُمعت بـ«ت» في المساءين:** كلب، كتاب، كرسي، كرة، كعكة.`,
        `**سُمعت بـ«ت» يوم الخميس فقط:** كأس.`,
        `**سُمعت بـ«ك» في المساءين:** كوخ، كنز، كبش، كيس.`,
        `**المجموع:** 11 تسجيلاً فيها «ت»، وتسعة تسجيلات فيها «ك».`,
        `**لم يُستمع إليها:** تسجيلات الاثنين والأربعاء، وعددها 20.`,
        `**الجملة الموجهة إلى العائلة:** «شكراً على هذه الأمسيات الأربع. أُبقي القائمة نفسها، وسنتحدث عنها في الجلسة.»`,
      ], after: [
        `**ما يخفيه هذا المثال، ويجب أن يقوله:** كلمتا «كوخ» و«كنز» نُطقتا أيضاً بـ«ت»، يوم الاثنين أو يوم الأربعاء. ومع تسجيلين، لم يسمع أحد ذلك. ولهذا وُضع سطر «لم يُستمع إليها».`,
      ] },
      { heading: 'البطاقة نفسها فارغة، للنسخ', body: [
        `تكفي ورقة للبدء. ورقة لكل طفل ولكل أسبوع.`,
      ], list: [
        `**الطفل (الحرف الأول أو رقم):** …`,
        `**لغة القائمة:** …`,
        `**الصوت وموضعه في الكلمة:** …`,
        `**كلمات الأسبوع، اعتمدها:** …`,
        `**الأمسيات المقررة، الأمسيات المنجزة:** …`,
        `**قاعدة الإرسال (أي الأمسيات، وكم تسجيلاً لكل كلمة):** …`,
        `**استُمع إليها بتاريخ، ومن طرف:** …`,
        `**سُمعت صحيحة:** …`,
        `**تحتاج إلى مزيد من العمل:** …`,
        `**غير مسموعة، والسبب:** …`,
        `**لم يُستمع إليها:** …`,
        `**الجملة الموجهة إلى العائلة:** …`,
        `**حُذفت التسجيلات بتاريخ:** …`,
      ], after: [
        `هذه الأسطر الثلاثة عشر هي تقريباً مخطط قاعدة بياناتك. فإذا بقي أحدها فارغاً شهراً كاملاً، فاسأل نفسك هل يحتاج إليه التطبيق.`,
      ] },
      { heading: 'نسخة أولى محدودة', body: [
        `عيادة واحدة، وصوت واحد، ولغتان، وعشر عائلات، وشهر واحد. لا أكثر.`,
      ], list: [
        `**داخل النسخة:** قائمة الكلمات ببطاقاتها، والمساء في خمس خطوات، والتسجيل مع فحص الضجيج، والإرسال المؤجل، وشاشة يوم السبت، والحذف المؤرخ.`,
        `**خارجها في الوقت الحالي:** الألعاب، والإحصاءات، والربط مع برنامج العيادة، والذكاء الاصطناعي.`,
        `**عشر عائلات متطوعة،** تعلم أنها تجربة، ولديها رقم تتصل به والحق في التوقف.`,
        `**دفتر في العيادة:** كل سؤال يطرحه الولي، بكلماته هو.`,
      ], after: [
        `الربط مع برنامج العيادة ينجح أكثر حين نعرف ما يُستعمل فعلاً. اكتب هذه القائمة بمساعدة [دليل دفتر الشروط](${L.cahier}).`,
      ] },
      { heading: 'أخطاء يجب تجنبها', body: [
        `سبعة أخطاء، وما يمنع وقوعها.`,
      ], list: [
        `**التهنئة بدل الاستماع.** جملة محايدة بعد كل محاولة.`,
        `**إرسال كل شيء.** قاعدة إرسال، والدقائق معروضة بجانبها.`,
        `**ترجمة قائمة** بدل كتابة قائمة ثانية.`,
        `**البدء بالألعاب** والانتهاء بالتسجيل.`,
        `**الحفظ دون تاريخ نهاية.** مدة لكل استعمال، وحذف ظاهر.`,
        `**كلمة مرور واحدة للعائلة كلها.** دخول لكل شخص بالغ.`,
        `**عرض التطبيق على العائلات** قبل إجراء أسبوع كامل من الاستماع في العيادة.`,
      ] },
      { heading: 'ماذا تقيس في الشهر الأول؟', body: [
        `تتحدث هذه الأرقام عن التطبيق. ولا تقول شيئاً عن تقدم الطفل: هذا الحكم يعود إلى أخصائي الأرطوفونيا.`,
      ], list: [
        `**الأمسيات المنجزة من الأمسيات المقررة،** لكل عائلة، دون ترتيب.`,
        `**التسجيلات المرفوضة بسبب الضجيج.** إذا كثرت عند عائلة واحدة فقط، فاتصل بها.`,
        `**دقائق الاستماع في الأسبوع** داخل العيادة، مقارنة بالوقت المقرر.`,
        `**أسئلة الأولياء،** معدودة حسب كل شاشة.`,
        `**الكلمات التي تغيّرت،** مع السبب: صورة، أو صوت، أو لغة.`,
        `**التسجيلات التي لم يُستمع إليها قط** في نهاية الأسبوع.`,
      ], after: [
        `إذا كبر رقم السطر الأخير، فخفّض عدد التسجيلات المرسلة قبل أن تضيف أي شيء.`,
      ] },
      { heading: 'اثنتا عشرة جملة لدفتر الشروط', body: [
        `يمكن التحقق من كل واحدة بنعم أو لا.`,
      ], preOrdered: [
        `بعد كل محاولة، تعرض الشاشة أن الكلمة سُجلت؛ ولا تعرض أبداً أنها صحيحة أو خاطئة.`,
        `لا يستطيع وضع علامة «سُمعت صحيحة» أو «تحتاج إلى مزيد من العمل» إلا أخصائي معروف الهوية.`,
        `يُضبط عدد التسجيلات المرسلة لكل كلمة حسب كل طفل، وتظهر مدة الاستماع بجانبه.`,
        `تبيّن شاشة العيادة عدد التسجيلات التي لم يُستمع إليها.`,
        `تحمل كل كلمة لغة، وصوتاً، وموضعاً، وصورة، ونطقاً نموذجياً، وصاحباً، وتاريخاً، وحالة.`,
        `لا تظهر كلمة في حالة مسودة في هاتف أي عائلة.`,
        `دون ميكروفون أو دون اتصال، يمكن إجراء التمرين، وتقول الشاشة ما لم يُسجل أو لم يُرسل.`,
        `يُبلَّغ الشخص البالغ بالتسجيل الكثير الضجيج دون أي تعليق على الكلام.`,
        `تسرد وثيقة محدَّثة كل مكان يُحفظ فيه صوت وكل شخص يستطيع الاستماع إليه.`,
        `لكل تسجيل تاريخ حذف؛ ويشمل الحذف النسخ الاحتياطية في أجل مكتوب.`,
        `يُسحب دخول الشخص البالغ بخطوة واحدة، فلا يعود التطبيق يُفتح له.`,
        `تُعدَّل الجمل المعروضة على الطفل وعلى العائلة دون مطوّر، بالعربية وبالفرنسية.`,
      ] },
      { heading: 'اختبره بالكلمة الخاطئة قبل قبوله', body: [
        `أفضل اختبار هو اختبار المشهد. قل «تلب» عمداً، وانظر إلى شاشتين.`,
      ], list: [
        `**تُظهر الصورة كلباً، فقل «تلب».** ماذا يرى الطفل؟ وماذا يصل إلى أخصائي الأرطوفونيا؟ يجب أن يصل التسجيل كما هو، دون كلمة «صحيح».`,
        `**قل كلمة لا علاقة لها بالصورة،** ثم لا تقل شيئاً. يجب ألا ينال أي منهما تهنئة على النطق.`,
        `**شغّل التلفاز** وضع الهاتف على بعد 80 سم.`,
        `**ارفض الميكروفون،** ثم أكمل القائمة كلها.`,
        `**اقطع الاتصال** عند الكلمة الخامسة، ثم أعده، وعُدّ التسجيلات التي وصلت.`,
        `**اسحب دخول شخص بالغ،** ثم حاول فتح التطبيق في هاتفه.`,
        `**احذف تسجيلاً،** واسأل كتابياً أين كان موجوداً ومتى تختفي نسخته الاحتياطية.`,
      ], after: [
        `استعمل أصوات بالغين في هذه الاختبارات. ولتنظيم اليوم وتسجيل النتائج، اقرأ [دليل اختبار القبول](${L.recette}).`,
      ] },
      { heading: 'اثنتا عشرة حالة: ما يفعله التطبيق وما يقرؤه الشخص', body: [
        `في كل حالة: الفعل، ثم الجملة المعروضة.`,
      ], list: [
        `**التلفاز مشغّل.** تنتظر المحاولة. «هناك ضجيج. قرّب الهاتف أو اخفض صوت التلفاز.»`,
        `**يجيب الأخ بدل الطفل.** يستطيع الشخص البالغ سحب المحاولة. «سُحبت المحاولة. هل نعيد؟»`,
        `**الطفل لا يريد.** لا يُلحّ التطبيق، ولا يسجل ذلك ضده. «حسناً. في مساء آخر.»`,
        `**قيلت الكلمة بلغة أخرى.** يُحفظ التسجيل على حدة. «سُجلت الملاحظة: قيلت بلغة أخرى.»`,
        `**رُفض الميكروفون.** تبقى الصور والنطق النموذجي. «يمكنك المتابعة دون تسجيل.»`,
        `**لا اتصال.** يبقى كل شيء في الهاتف. «عشرة تسجيلات تُرسل لاحقاً.»`,
        `**هاتف واحد لطفلين.** يختار الشخص البالغ صورة الدخول. «من يبدأ هذا المساء؟»`,
        `**تسجيل مقطوع.** يوضع جانباً. «هذا التسجيل غير مكتمل. هل نعيده؟»`,
        `**يسأل الولي «هل هذا طبيعي؟».** يُنقل السؤال. «أُرسل إلى أخصائي الأرطوفونيا. لا يجيب التطبيق عن هذا السؤال.»`,
        `**أخصائي الأرطوفونيا في عطلة.** تصل التسجيلات، ويظهر تاريخ العودة. «الاستماع مقرر ابتداءً من 10 جانفي.»`,
        `**تغادر عائلة العيادة.** يُغلق الدخول، ويُؤرخ الحذف. «ستُحذف تسجيلاتكم في 31 جانفي.»`,
        `**صوت شخص آخر في التسجيل.** يحذفه أخصائي الأرطوفونيا دون أن يستمع إليه كاملاً. «حُذف: كان شخص آخر يتكلم.»`,
      ], after: [
        `تستحق الحالة الأخيرة قاعدة مكتوبة: لا مكان لحديث دار في البيت داخل ملف.`,
      ] },
      { heading: 'عشر كلمات للحديث مع الفريق التقني', body: [
        `جملة واحدة لكل كلمة.`,
      ], list: [
        `**الفونيم:** صوت يميّز بين كلمتين في لغة ما، مثل «ك» و«ت».`,
        `**الأبجدية الصوتية الدولية:** رمز واحد لكل صوت؛ وهي غير واجهة API التي تربط بين برنامجين، رغم أن الاختصار واحد بالفرنسية.`,
        `**تحويل الصوت إلى نص:** الانتقال من كلام مسموع إلى كلام مكتوب.`,
        `**تكييف النموذج:** إعداد يرجّح كلمات معينة أثناء تحويل الصوت إلى نص.`,
        `**الديسيبل:** الوحدة التي تقارن بين مستويات الصوت؛ ونقص ستة ديسيبل هو الانخفاض المحسوب حين تتضاعف المسافة.`,
        `**أخذ العينات:** عدد القياسات التي تُؤخذ من الصوت في كل ثانية.`,
        `**الإذن:** الموافقة التي يطلبها الهاتف قبل استعمال الميكروفون.`,
        `**المعالجة على الجهاز:** حساب يجري داخل الهاتف دون إرسال الصوت.`,
        `**مدة الحفظ:** المدة المكتوبة التي يُحذف التسجيل بعدها.`,
        `**الموافقة:** قبول يُعطى لاستعمال محدد، ويمكن سحبه.`,
      ] },
      { heading: 'أفضل الشركات لإنشاء تطبيق تخاطب في الجزائر', body: [
        `هذه الصفحة لا ترتّب أحداً. ابدأ من قوائم تذكر مصادرها، واحتفظ بثلاث شركات، واطرح على كل منها الأسئلة نفسها.`,
      ], list: [
        `[مقارنة بين شركات تطوير التطبيقات في الجزائر](${L.topapp})`,
        `[شركات تطوير تطبيقات الهاتف](${L.entapp})`,
        `[تطوير البرمجيات حسب الطلب](${L.surmesure})`,
      ], after: [
        `لم تتحقق هذه القوائم من خبرة هذه الشركات في مجال الأرطوفونيا. إليك ستة أسئلة تطرحها عليها جميعاً، وعلينا أيضاً. **اطلب شاشة أو وثيقة، لا وعداً.**`,
      ], ordered: [
        `**«ماذا يقول التطبيق حين يقول الطفل «تلب»؟»**`,
        `**«أين يوجد التسجيل بعد ساعة؟»**`,
        `**«كم دقيقة استماع في الأسبوع لـ30 طفلاً؟»**`,
        `**«من يستطيع تعديل جملة تُعرض على الطفل، وكيف؟»**`,
        `**«ماذا يحدث إذا رفض الولي الميكروفون؟»**`,
        `**«كيف تثبتون أن تسجيلاً حُذف، بما في ذلك نسخته الاحتياطية؟»**`,
      ] },
      { heading: 'Symloop وقائمتك من عشر كلمات', body: [
        `Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. تبني برمجيات حسب الطلب، وتطبيقات iOS وAndroid، ومنصات ويب، وخدمات SaaS، وأنظمة ذكاء اصطناعي، ومنها الذكاء الاصطناعي الخاص على خوادم الزبون أو في أوروبا.`,
      ], list: [
        `**نطاق مكتوب قبل البدء.** يمكن إدراج الجمل الاثنتي عشرة الواردة في هذه الصفحة كما هي.`,
        `**عرض تجريبي كل أسبوعين.** احضره وقل «تلب».`,
        `**الشيفرة والحسابات باسم الزبون.** ولأي قاعدة أخرى، مثل مدة حفظ الأصوات، اطلب كتابتها في النطاق.`,
        `**تقييم 5.0 على Clutch،** يُقرأ في مصدره.`,
      ], after: [
        `أحضر قائمة من عشر كلمات، ولغة كل كلمة، والطريقة التي تستمع بها اليوم. اطّلع على [تطوير البرمجيات](${L.soft}) و[تطبيقات الهاتف](${L.mobile})، ثم [راسلنا](${L.contact}).`,
      ] },
      { heading: 'اثنا عشر سؤالاً عن تطبيق التخاطب', faq: [
        { q: 'هل يمكن أن يحل تطبيق محل أخصائي الأرطوفونيا؟', a: `لا. ينقل التطبيق الكلمات والصور والتسجيلات بين جلستين. أما اختيار التمارين والاستماع والحكم فمن عمل الأخصائي.` },
        { q: 'هل يستطيع أن يقول إن كانت الكلمة منطوقة جيداً؟', a: `لا تطلب منه ذلك. أداة تحويل الصوت إلى نص تبحث عن الكلمة المقصودة، وقد تكتب «كلب» حين يقول الطفل «تلب». وتشير دراسة من سنة 2024 أيضاً إلى أن التعرف على الكلام يخيّب الأمل مع الأطفال. الإنسان هو من يستمع ويقرر.` },
        { q: 'هل يعمل بالعربية والدارجة والقبائلية؟', a: `الصور والنطق النموذجي والتسجيلات تعمل بكل اللغات، لأن أشخاصاً يحضّرونها ويستمعون إليها. أما التحويل الآلي إلى نص فأمر آخر: اختبره بتسجيلاتك قبل أن تثق به.` },
        { q: 'لأي عمر؟', a: `يقرر ذلك أخصائي الأرطوفونيا لكل طفل. ويجب أن يسمح التطبيق بتكييف حجم الصور وطول القائمة والجمل.` },
        { q: 'أين تُحفظ التسجيلات؟', a: `حيث يقول النطاق المكتوب، وليس في أي مكان آخر. اطلب خريطة مكتوبة: كل مكان، وكل شخص يستطيع الاستماع، وكل تاريخ حذف، بما في ذلك النسخة الاحتياطية.` },
        { q: 'هل يمكن إجراء تمارين النطق في البيت دون إنترنت؟', a: `نعم، إذا بُني التطبيق لذلك. تكون قائمة الأسبوع موجودة في الهاتف، وتُرسل التسجيلات لاحقاً.` },
        { q: 'iPhone أم Android؟', a: `كلاهما، إذا كانت عائلاتك تستعملهما معاً. عُدّ هواتفها قبل أن تقرر بأيهما تبدأ. ويحتاج طلب الميكروفون إلى عناية في كل منهما.` },
        { q: 'هل يستطيع عدة أخصائيين تقاسم القوائم؟', a: `نعم. تحتفظ كل بطاقة بصاحبها وتاريخها وحالتها. وتُنسخ البطاقة المشتركة قبل تعديلها، ويبقى الأصل كما هو. أما ملفات الأطفال فلا تُشارك مع القوائم.` },
        { q: 'هل يمكنه التذكير دون إلحاح؟', a: `نعم: تذكير واحد على الأكثر، في الساعة التي تختارها العائلة، ولا تذكير في الأمسيات التي عليها علامة «ليس هذا المساء».` },
        { q: 'هل يصلح للبالغين؟', a: `نعم، بكلمات أخرى، وصور أخرى، وأزرار أكبر، ونبرة أخرى. إنها شاشة مستقلة، لا شاشة الطفل.` },
        { q: 'هل يمكن ربطه ببرنامج العيادة؟', a: `نعم، إذا كان ذلك البرنامج يستطيع تبادل البيانات؛ اسأل ناشره كتابياً. ابدأ بالأمسيات المنجزة والتواريخ، دون التسجيلات.` },
        { q: 'من أين نبدأ؟', a: `من عشر كلمات، وعشر صور، ومسجل الصوت في الهاتف، خلال شهر. سجّل مدة الاستماع كل يوم سبت. فهذا الرقم سيحدد كل ما بقي تقريباً.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'أداة تحويل الصوت إلى نص تبحث عن الكلمة التي أراد الشخص على الأرجح قولها.' },
      { after: 7, text: 'العدد يحدده أخصائي الأرطوفونيا، لا التطبيق.' },
      { after: 15, text: 'إنه يقول «الضجيج كبير»، ولا يقول «نطق سيئ».' },
    ],
    cta: { eyebrow: 'كلماتك، ولغاتك، ويوم السبت عندك', title: 'كم تسجيلاً تستمع إليه فعلاً كل أسبوع؟', body: 'أرسل إلينا قائمة من عشر كلمات، ولغاتها، والوقت الذي تستطيع تخصيصه للاستماع. دون تسجيل لأي طفل، ودون اسم. Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. نطاق مكتوب قبل البدء، وعرض تجريبي كل أسبوعين، والشيفرة والحسابات باسمك.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.kine, kind: 'عيادة', name: 'برنامج العلاج الطبيعي: الجلسات الموصوفة وتمارين البيت' },
      { href: L.cabinet, kind: 'عيادة', name: 'برنامج العيادة الطبية: المواعيد والملف والصلاحيات' },
      { href: L.educ, kind: 'أطفال', name: 'تطبيق تعليمي لمن لا يقرأ بعد' },
      { href: L.langues, kind: 'لغات', name: 'تطبيق واحد بالعربية والفرنسية' },
      { href: L.horsligne, kind: 'ميدان', name: 'تطبيق دون اتصال ومزامنة' },
      { href: L.topapp, kind: 'قائمة بمصادرها', name: 'شركات تطوير التطبيقات' },
    ] },
  },
};

const KEYWORDS = "application orthophonie, application d’orthophonie, logiciel orthophonie, logiciel orthophoniste, application pour orthophoniste, application orthophonie enfant, exercices d’orthophonie à la maison, application orthophonie Algérie, speech therapy app, speech therapy app Algeria, speech therapy software, speech therapy exercises at home, تطبيق تخاطب, تطبيق تعليم النطق, أرطوفونيا, برنامج الأرطوفونيا, تمارين النطق";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}

export async function getStaticProps({ locale }) {
  return { props: { ...(await serverSideTranslations(locale, ['common'])) } };
}
