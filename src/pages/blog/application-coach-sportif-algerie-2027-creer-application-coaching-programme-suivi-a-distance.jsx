import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/application-coach-sportif-algerie-2027-creer-application-coaching-programme-suivi-a-distance.mjs';

const SLUG = 'application-coach-sportif-algerie-2027-creer-application-coaching-programme-suivi-a-distance';
const FIGURES = ['couloirs', 'virage', 'soussol', 'barre', 'semaines'];
const DATE = '2026-12-25';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  topApp: '/top-entreprises-developpement-application-algerie/',
  surMesure: '/developpement-logiciel-sur-mesure-algerie/',
  salleList: '/logiciels-salle-de-sport-algerie/',
  iaList: '/top-entreprises-ia-algerie/',
  saasList: '/developpement-saas-algerie/',
  salle: '/blog/creer-application-salle-de-sport-algerie-2027-abonnement-acces-renouvellement/',
  club: '/blog/logiciel-club-de-sport-algerie-2027-application-club-sportif-equipes-convocations-matchs-licences/',
  kine: '/blog/logiciel-kine-algerie-2027-application-seances-prescrites-bilan-exercices-a-domicile-agenda/',
  relation: '/blog/comment-creer-une-plateforme-de-mise-en-relation-algerie-2027-application-artisans-services-a-domicile-densite-verification-paiement-especes/',
  formation: '/blog/comment-creer-une-plateforme-de-formation-en-ligne-algerie-2027-e-learning-paiement-acces-videos-protegees-quiz-certificat-suivi-des-eleves/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  arabe: '/blog/application-en-arabe-et-en-francais-algerie-2027-droite-a-gauche-chiffres-dates-polices-traductions-darija-ce-qu-on-construit/',
  chat: '/blog/creer-une-application-de-chat-algerie-2027-messagerie-groupes-appels-hors-ligne-chiffrement/',
  secu: '/blog/comment-securiser-une-application-mobile-ou-web-en-algerie-2027-donnees-clients-acces-verifies-sur-le-serveur-mots-de-passe-haches-mises-a-jour/',
  paiement: '/blog/integrer-paiement-en-ligne-cib-edahabia-application-algerie-2027-page-de-paiement-confirmation-webhook-etats-de-commande-rapprochement-remboursement/',
  creneau: '/blog/meme-creneau-reserve-deux-fois-reservation-en-ligne-application-algerie-2027-creneaux-verrou-tenue-acompte-liste-d-attente-rappels/',
  iaapp: '/blog/mettre-de-l-ia-dans-une-application-algerie-2027-cinq-fonctions-recherche-documents-extraction-factures-classification-cout-par-requete/',
  multi: '/blog/construire-saas-multi-tenant-algerie-2027-isolation-clients-base-partagee-rls-plans-abonnement-mises-a-jour/',
  saas: '/blog/idee-de-saas-algerie-2027-micro-saas-ia-quinze-idees-par-metier-tester-avant-de-construire/',
  excel: '/blog/reprendre-ses-donnees-excel-ancien-logiciel-nouvelle-application-algerie-2027-migration-nettoyage-doublons-repetition-bascule-sans-perte/',
  flutter: '/blog/flutter-ou-react-native-algerie-2027-natif-ou-multiplateforme-choisir-sans-etre-developpeur/',
  iphone: '/blog/creer-une-application-iphone-algerie-2027-ecran-verrouille-widget-face-id-testflight-app-store/',
  notif: '/blog/notifications-application-algerie-2027-push-sms-whatsapp-boite-in-app-quel-canal-pour-quel-message-pourquoi-elles-n-arrivent-pas-cout-par-envoi/',
  cahier: '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/',
  // official pages, read on 25 December 2026
  apple: 'https://developer.apple.com/app-store/review/guidelines/',
  gfaq: 'https://support.google.com/googleplay/android-developer/answer/10281818',
  gpolicy: 'https://support.google.com/googleplay/android-developer/answer/9858738',
  playhealth: 'https://support.google.com/googleplay/android-developer/answer/16679511',
  hk: 'https://developer.apple.com/documentation/healthkit/authorizing-access-to-health-data',
  hc: 'https://developer.android.com/health-and-fitness/guides/health-connect/develop/get-started',
  pose: 'https://developers.google.com/ml-kit/vision/pose-detection',
  poseclass: 'https://developers.google.com/ml-kit/vision/pose-detection/classifying-poses',
};

const CONTENT = {
  fr: {
    kind: 'Coaching sportif · Programme, suivi, équipe · Algérie · 2027',
    title: 'Application coach sportif en Algérie (2027) : créer une application de coaching où chaque séance prépare la suivante',
    dek: 'Les vidéos d’exercices sont partout. Ce qui se perd, c’est la réponse : la séance a-t-elle été faite, était-ce dur, où est-ce que ça fait mal, qui ne donne plus signe de vie ? Voici quand une application de coaching sportif vaut la peine, quand un tableur suffit, et comment on la construit.',
    publishedAt: 'Décembre 2026', readTime: '25 min de lecture', author: 'Symloop', about: ['Application coach sportif', 'Application coaching sportif', 'Logiciel coach sportif', 'Application programme sportif', 'Application musculation', 'Coaching à distance', 'Créer une application de sport', 'Créer une application fitness', 'Coach sportif en Algérie', 'Nutrition et sport'],
    intro: [
      `**Une application coach sportif vaut la peine quand elle transforme chaque séance en une ligne que vous pouvez lire, et 34 personnes suivies en 5 à appeler ce matin.** Le reste, les vidéos, les minuteurs, les beaux graphiques, existe déjà partout. C’est toute l’idée de cette page.`,
      `Vous êtes coach, seul ou en petite équipe, en Algérie ou à l’étranger avec des clientes et des clients ici, et vos messages débordent. Ou vous avez une idée d’application de fitness. Ou vous dirigez une salle, un cabinet de kinésithérapie, une structure de préparation physique, une entreprise qui veut faire bouger ses équipes. Dans les trois cas, cette page est pour vous.`,
      `**Si vous cherchez seulement une application gratuite pour vous entraîner, cette page ne vous aidera pas :** elle explique comment en faire construire une. L’exemple qui suit est construit : le ou la coach, les 34 personnes et leurs séances sont inventés pour le calcul. Les pages officielles citées ont été lues en décembre 2026.`,
    ],
    sections: [
      { heading: 'Lundi, 7 h : 61 messages, et la phrase importante est la 43e', body: [
        `Vous suivez 34 personnes à distance. Chacune a trois séances prévues par semaine : 34 × 3 = 102. Lundi matin, vous ouvrez WhatsApp. 61 messages. Des pouces levés, deux questions sur les horaires, une vidéo sans explication, un « c’est fait » dont on ne sait plus de quoi il parle.`,
        `Au milieu, il y a la cliente 19. Lundi dernier, elle avait trois séries de huit squats à 40 kg. Elle a fait 8, 8, puis 6, et elle a écrit « dur ». Personne n’a répondu. Jeudi, elle a donc refait la même chose, à la même charge : 8, 8, 6. Puis elle a ajouté trois mots : « genou, côté gauche ». C’est le 43e message sur 61.`,
        `Samedi, elle n’a rien noté. Vous avez lu sa phrase lundi, entre un pouce et une photo de repas. **Personne ne quitte un coach avec une réclamation. On arrête simplement d’écrire.**`,
        `Vous ne manquez pas de sérieux. Vous manquez d’un endroit où la réponse arrive rangée. Un tableur garde le plan. WhatsApp garde la conversation. Rien ne garde le lien entre les deux : ce qui était prévu, ce qui a été fait, ce qu’il faut changer.`,
      ] },
      { heading: 'L’écran du lundi : 34 couloirs, 5 à ouvrir', body: [
        `Imaginez une piste vue d’en haut. Un couloir par personne. Une empreinte par séance notée. La semaine se termine avec 78 séances notées sur 102, et 24 sans trace.`,
        `Relire 34 couloirs prend la matinée. Alors vous écrivez vos règles, et l’écran trie. **Cochez et décochez les règles, et regardez quels couloirs s’allument.**`,
      ], visual: 'couloirs', after: [
        `Avec les quatre règles, les signalements sont 3 + 1 + 2 + 2 = 8. Mais certaines personnes sont signalées deux fois : 8 − 3 = 5. **Cinq couloirs : 7, 12, 19, 28 et 31.** La cliente 19 est dans la liste pour deux raisons, sa douleur et ses répétitions manquantes. Elle n’est plus le 43e message. Elle est dans les cinq premières lignes.`,
        `Regardez aussi ce que l’écran ne fait pas. Il ne note personne, il ne classe pas les « bons » et les « mauvais ». Il répond à une seule question : à qui dois-je parler maintenant ? Et il explique pourquoi, en trois mots, à côté du nom.`,
        `Les règles sont les vôtres. Une coach qui suit des débutantes voudra peut-être un signal dès la première séance manquée. Un préparateur physique voudra voir les charges. **Si la société qui construit l’application écrit les règles à votre place, vous achetez sa méthode, pas la vôtre.**`,
      ] },
      { heading: 'Qu’est-ce qu’une application de coaching sportif ? Quatre produits sous le même mot', body: [
        `**Une application de coaching sportif donne à une personne la séance choisie pour elle, recueille ce qui s’est vraiment passé, et aide son coach à décider la suivante.** Sans la troisième partie, ce n’est qu’un programme en vidéo.`,
        `Le même mot désigne pourtant quatre produits. **Dites qui vous êtes, et suivez votre couloir.**`,
      ], visual: 'virage', after: [
        `**Le premier** donne la même chose à tout le monde. Il en existe beaucoup, certaines gratuites et bien faites. En construire une de plus demande une vraie raison. **Le deuxième** est l’application pour coach sportif, au nom du coach, avec sa méthode : le sujet de cette page. **Le troisième** aide à trouver un coach près de chez soi. C’est une [plateforme de mise en relation](${L.relation}), et son problème est d’avoir assez de coachs dans chaque ville. **Le quatrième** tient les abonnements et la porte : voyez [l’application de salle de sport](${L.salle}).`,
        `Et si vous gérez des équipes, des convocations et des matchs, c’est encore autre chose : [le logiciel de club de sport](${L.club}). Choisissez un seul couloir pour commencer. Les projets qui visent les quatre à la fois finissent rarement un seul.`,
      ] },
      { heading: 'Quand il ne faut pas en construire', body: [
        `Autant le dire avant le premier devis. Dans ces cas, gardez votre énergie.`,
      ], list: [
        `**Dix personnes et un tableur qui marche.** Vous les connaissez toutes, vous répondez le jour même. Le problème n’existe pas encore.`,
        `**Vous n’avez pas de méthode à vous.** Si votre programme ressemble à tous les autres, une application le rendra plus visible, pas meilleur.`,
        `**Vous voulez surtout vendre des vidéos.** Une plateforme de cours fait très bien ce travail : voyez [créer une plateforme de formation en ligne](${L.formation}).`,
        `**Un outil prêt couvre déjà votre façon de travailler.** Il existe des logiciels de coach sportif par abonnement. Essayez-en un avec trois personnes. Notez ce qui vous gêne. Cette liste sera la première page de votre projet, ou la preuve qu’il est inutile.`,
        `**Vous répondez tard par manque de temps, pas par manque d’ordre.** L’application montre qui attend. Elle ne répond pas à votre place.`,
      ], after: [
        `**Le bon moment, c’est quand vous refusez des gens que vous pourriez suivre, ou quand vous en perdez sans savoir lesquels.**`,
      ] },
      { heading: 'La séance, sur le téléphone de la personne suivie', body: [
        `Elle a chaud, elle a les mains moites, elle a posé son téléphone par terre. Tout doit se faire d’un pouce, en deux secondes. C’est ici que se gagne ou se perd une application de musculation.`,
      ], list: [
        `**Un exercice par écran.** Son nom, trois séries, la charge. Rien d’autre à lire.`,
        `**La dernière fois à côté d’aujourd’hui.** « Jeudi : 40 kg, 8, 8, 6. » Personne ne devrait avoir à chercher dans un carnet ce qu’il a soulevé la semaine passée.`,
        `**De très gros boutons.** « Fait » pour la série entière. Plus et moins pour corriger. Le clavier ne s’ouvre jamais pendant l’effort.`,
        `**Un repos qui continue écran verrouillé.** Le téléphone vibre à la fin, même après un appel. L’application retient l’heure de fin du repos, elle ne compte pas les secondes : sinon le minuteur s’arrête dès que l’écran s’éteint.`,
        `**« La machine est prise. »** Un bouton propose deux remplacements que vous avez choisis d’avance. L’exercice prévu et l’exercice fait restent tous les deux dans le journal.`,
        `**On peut s’arrêter au milieu.** L’enfant se réveille, le bus arrive. La séance reprend là où elle était, ou se termine avec ce qui a été fait.`,
      ], after: [
        `Testez cet écran dans une vraie salle, debout, avec une serviette sur l’épaule. Un écran approuvé assis à un bureau ne prouve rien.`,
      ] },
      { heading: 'La salle est au sous-sol, et le réseau reste dans la rue', body: [
        `Beaucoup de salles sont sous terre. Certaines clientes s’entraînent dans une pièce où le réseau n’arrive pas. Si l’application a besoin d’Internet pour enregistrer une série, elle échoue au seul moment qui compte.`,
        `La règle est simple : la séance est chargée avant de descendre, chaque série est écrite d’abord sur le téléphone, et l’envoi vient quand il peut. **Choisissez ce qui arrive pendant la séance.**`,
      ], visual: 'soussol', after: [
        `Dans l’exemple, la séance compte 5 × 3 = 15 séries. Sans réseau, elles partent dans l’escalier. La connexion coupe, quatre repartent : 15 + 4 = 19 envois. Pourtant vous recevez 15 séries, et 0 en double. Chaque série porte un numéro unique, donné par le téléphone. Le serveur reconnaît celles qu’il a déjà.`,
        `Et l’honnêteté oblige à montrer le dernier cas. La batterie meurt après la neuvième série, six étaient parties. Si ce téléphone ne se rallume jamais, 9 − 6 = 3 séries sont perdues. **Aucune application ne peut envoyer ce qui n’est jamais sorti d’un téléphone mort.** Une société qui vous promet le contraire n’a pas réfléchi à la question. Pour comprendre la mécanique, voyez [l’application hors ligne et sa synchronisation](${L.horsligne}).`,
      ] },
      { heading: 'Le journal : prévu, fait, et trois mots', body: [
        `Le journal est le cœur de tout. S’il demande trop, personne ne le remplit. S’il demande trop peu, vous ne savez rien.`,
      ], preOrdered: [
        `**Prévu contre fait.** Prévu : 3 × 8 à 40 kg. Fait : 8, 8, 6. Si tout est fait, un seul bouton suffit. On ne saisit que l’écart.`,
        `**L’effort en trois mots.** Facile, dur, trop dur. Les échelles de 1 à 10 sont précises sur le papier. Après une séance, on finit vite par toucher 7 sans réfléchir. Si votre méthode repose sur une échelle fine, gardez-la, et vérifiez qu’elle est vraiment remplie.`,
        `**Une note libre, ou une voix.** « Genou, côté gauche. » Trois mots changent la semaine. On doit pouvoir les dire sans les écrire.`,
        `**La séance pas faite, en une touche.** Pas le temps, malade, en voyage, pas envie, douleur. Sans reproche. **Une absence expliquée vaut mieux qu’un silence**, et « pas envie » trois fois de suite est une information précieuse.`,
      ], after: [
        `Chaque séance devient alors une ligne : prévu, fait, effort, note. Une ligne se lit en deux secondes. Une conversation, non.`,
      ] },
      { heading: 'La règle de la séance suivante : l’application propose, vous confirmez', body: [
        `Vous appliquez déjà une règle, dans votre tête, plusieurs fois par jour. Écrivez-la une fois. Dans l’exemple : tout est fait et facile, un peu plus ; tout est fait et dur, la même chose ; des répétitions manquent, un peu moins ou la même chose ; une douleur, on s’arrête et on se parle.`,
        `**Choisissez la réponse de la cliente 19, et regardez ce qui revient vers elle.**`,
      ], visual: 'barre', after: [
        `Elle devait faire 24 répétitions, elle en a fait 8 + 8 + 6 = 22. Avec cette règle, l’application propose 40 − 2 = 38 kg. Vous confirmez d’un geste, ou vous gardez 40. Si c’était facile : 40 + 2 = 42. **Lundi soir, elle a sa réponse. Jeudi, elle ne répète pas la même séance dans le vide.**`,
        `Comparez maintenant « 8, 8, 6 » et « 8, 8, 6 et le genou ». Les mêmes nombres. Une seule ligne de plus, et tout change : l’application ne propose aucune charge. Elle met l’exercice en pause et vous dit d’appeler. **Une application ne doit jamais calculer autour d’une douleur.** Elle ne sait pas ce que c’est. Vous non plus, parfois, et la bonne réponse est alors un médecin.`,
        `Ces règles servent à comprendre la mécanique, pas à s’entraîner. La vôtre dépend de votre métier et de la personne. L’application doit montrer qui a décidé, vous ou la règle, et à quelle date.`,
      ] },
      { heading: 'Un programme est un modèle, et il a des versions', body: [
        `Vous avez un bloc de huit semaines que vous donnez souvent. Neuf personnes le suivent. En semaine 5, vous remplacez un exercice : la moitié des salles n’ont pas la machine.`,
        `Dans un tableur, vous changez la cellule. Et soudain les quatre premières semaines disent que tout le monde a fait un exercice que personne n’a fait. **Faites glisser la semaine du changement.**`,
      ], visual: 'semaines', after: [
        `Neuf personnes, trois séances : 9 × 3 = 27 par semaine, et 216 sur le bloc. Si le changement arrive en semaine 5, 27 × 4 = 108 séances passées gardent l’ancien exercice, et 27 × 4 = 108 prennent le nouveau. Le total ne bouge pas. **Le passé réécrit vaut toujours zéro.**`,
        `Concrètement, votre application de programme sportif garde trois choses séparées. Le modèle, que vous améliorez. La copie donnée à chaque personne, avec sa version. Ce qui a été fait, que personne ne modifie. Vous pouvez alors changer le bloc pour tout le monde, ou pour la seule cliente 19, sans mélanger les deux. L’application demande : « Pour qui ? À partir de quand ? »`,
      ] },
      { heading: 'La bibliothèque d’exercices : la vôtre, courte et muette', body: [
        `Le web est plein de vidéos d’exercices. Aucune ne dit ce que vous dites, vous, au bord du tapis. C’est la seule raison de filmer les vôtres.`,
      ], list: [
        `**Quelques secondes, en boucle.** Le mouvement entier, de côté puis de face. Pas de générique.`,
        `**Sans le son.** Les gens s’entraînent avec leur musique, ou dans une pièce où quelqu’un dort. Les consignes sont écrites.`,
        `**Les deux fautes à éviter.** Pas dix. Deux images barrées d’une croix, avec trois mots chacune.`,
        `**Des fichiers légers,** compressés à plusieurs tailles, et téléchargés avec la séance quand il y a du réseau.`,
        `**En français et en arabe.** Le nom que vos clients utilisent vraiment, pas seulement celui des manuels : voyez [une application en arabe et en français](${L.arabe}).`,
        `**Un remplacement pour chaque exercice.** Sans machine, sans barre, à la maison.`,
      ], after: [
        `Commencez par les trente mouvements que vous donnez toutes les semaines. Les autres viendront. Et vérifiez les droits : une vidéo prise ailleurs n’est pas à vous, même si tout le monde la partage.`,
      ] },
      { heading: 'Le message, attaché à l’exercice dont il parle', body: [
        `« Je n’ai pas compris le mouvement. » Lequel ? Quand ? Dans un fil unique, il faut trois messages pour le savoir.`,
      ], list: [
        `**Chaque message naît d’un endroit.** Il porte le nom de l’exercice, la séance, la date. Vous répondez sans demander « lequel ? ».`,
        `**Une vidéo du mouvement, envoyée par la personne.** Dix secondes filmées par une amie ou un téléphone posé contre une bouteille. L’application la réduit avant de l’envoyer.`,
        `**Une réponse dessinée.** Vous arrêtez l’image, vous tracez une ligne sur le dos ou un cercle autour du genou, vous dites une phrase. C’est ce que vous feriez à côté d’elle.`,
        `**Des réponses que vous écrivez souvent, prêtes à être corrigées,** et jamais envoyées seules.`,
        `**Des heures.** L’application annonce quand vous répondez. Sans cela, vous avez seulement déplacé WhatsApp.`,
      ], after: [
        `Gardez aussi un fil simple pour dire bonjour. On ne remplace pas une relation par des formulaires. Si la messagerie devient le centre de votre produit, lisez [ce que demande une application de chat](${L.chat}).`,
      ] },
      { heading: 'Nutrition et Ramadan : des habitudes, et une limite nette', body: [
        `Beaucoup cherchent une application coach sportif et nutrition. La demande est juste. La façon d’y répondre l’est moins souvent.`,
      ], list: [
        `**Des habitudes avant des grammes.** « Un verre d’eau au réveil », « un légume au déjeuner ». Oui ou non, une fois par jour. On tient mieux une case qu’un tableau de calories.`,
        `**Des repas d’ici.** Chorba, couscous du vendredi, pain maison. Une liste copiée d’un autre pays n’aide personne.`,
        `**Une photo du repas si la personne le veut,** jamais comme une obligation, et sans note.`,
        `**Le mode Ramadan.** Les séances se déplacent après l’iftar ou avant le suhoor, plus courtes, comme vous le décidez pour chaque personne. Les rappels changent d’heure tout seuls, jour après jour, selon la ville. À la fin du mois, le programme reprend où il en était, avec une semaine de retour que vous écrivez.`,
        `**Des séances non faites sans rouge.** Pendant ce mois, une semaine plus légère est un choix, pas un échec.`,
      ], after: [
        `**La limite : une application de coaching ne soigne pas.** Pas de régime pour un diabète, une grossesse, une maladie, un trouble du comportement alimentaire. L’écran le dit et envoie vers un médecin. Les magasins d’applications y veillent aussi : Google Play demande aux applications de santé qui ne sont pas des dispositifs médicaux [de l’écrire clairement dans leur description](${L.playhealth}). Pour la rééducation prescrite, c’est un autre métier et un autre outil : [le logiciel de kinésithérapie](${L.kine}).`,
      ] },
      { heading: 'Pour beaucoup de femmes, la confiance se joue avant la première séance', body: [
        `Une femme hésite. Pas à cause du prix, ni du programme. Elle se demande qui verra ses photos. Une application bien pensée répond avant qu’elle ne pose la question.`,
      ], list: [
        `**Être suivie par une femme.** C’est un choix au moment de l’inscription, respecté jusque dans les remplacements et les vacances.`,
        `**Aucune photo demandée.** Le suivi fonctionne entièrement sans. L’appareil photo n’est même pas proposé tant qu’elle ne l’active pas.`,
        `**Si elle en prend, elles restent dans l’application.** Jamais dans la galerie du téléphone, que toute la famille regarde. Jamais dans une sauvegarde partagée. Masquées par défaut, ouvertes avec le code ou l’empreinte.`,
        `**Un pseudonyme suffit,** et la photo de profil est facultative.`,
        `**Des notifications discrètes.** « Votre séance est prête », et rien d’autre sur l’écran verrouillé.`,
        `**Pas de vidéo d’elle réutilisée.** Aucun « avant et après » publié sans un accord écrit, donné pour cette image et pour cet usage, et que l’on peut retirer.`,
      ], after: [
        `Ces choix ne servent pas qu’aux femmes. Beaucoup d’hommes n’enverront jamais une photo torse nu à une application. **La pudeur est une fonction du produit, pas une case dans les réglages.**`,
      ] },
      { heading: 'Les données du corps : demandez peu, montrez tout, effacez vraiment', body: [
        `Poids, tour de taille, sommeil, blessures, cycle. Chaque champ ajouté est un champ à protéger. Demandez-vous à chaque fois : quelle décision prendrai-je avec ?`,
      ], preOrdered: [
        `**Ce qui ne change aucune décision ne se demande pas.** Si le poids ne modifie pas votre programme, laissez-le facultatif.`,
        `**Une page « ce que l’application garde sur moi ».** En mots simples, avec la date et qui peut le voir.`,
        `**Un bouton pour effacer.** Apple demande que les applications où l’on crée un compte permettent [de lancer sa suppression dans l’application](${L.apple}). Allez plus loin : effacez aussi les photos et les notes, et dites quand c’est fait.`,
        `**Les photos rangées à part,** chiffrées, avec leurs propres droits. Une personne de l’équipe qui gère les paiements n’a rien à y faire.`,
        `**Aucune donnée de santé pour la publicité.** C’est aussi [une règle d’Apple](${L.apple}) pour les données venant de la santé et de la forme.`,
      ], after: [
        `Le reste, mots de passe, accès vérifiés sur le serveur, sauvegardes, suit les règles de toute [application bien sécurisée](${L.secu}).`,
      ] },
      { heading: 'La montre et les pas : lire ce qui aide, vivre sans le reste', body: [
        `Une montre peut dire que la marche a duré quarante minutes. Elle ne dit pas si le genou a tenu. Utile, donc, et secondaire.`,
        `Sur iPhone, HealthKit demande [une autorisation pour chaque type de donnée, et l’application ne sait pas si la lecture a été refusée](${L.hk}). Conséquence pratique : si aucun pas n’arrive, votre écran ne doit jamais dire « vous n’avez pas marché ». Il dit « pas de donnée ». Sur Android, Health Connect fonctionne aussi permission par permission. Il [fait partie du système depuis Android 14](${L.hc}), et s’installe à part sur Android 13 et avant. La personne peut retirer son accord à tout moment.`,
      ], list: [
        `**Demandez une seule chose, au moment où elle sert.** Les pas quand le programme contient de la marche. Le sommeil seulement si vous l’utilisez.`,
        `**L’application marche entièrement sans montre.** Une saisie à la main donne le même résultat.`,
        `**Ne comptez pas deux fois.** Le téléphone et la montre comptent les mêmes pas.`,
        `**Affichez la source :** « montre », « téléphone », « saisi à la main ».`,
      ] },
      { heading: 'Se faire payer : vos forfaits, les magasins et la carte algérienne', body: [
        `Vous vendez un mois de suivi, un bloc de huit semaines, dix séances en salle. L’application compte ce qui a été consommé, et c’est elle qui rappelle, pas vous. Réclamer un paiement à quelqu’un dont on corrige le squat est la partie la plus désagréable du métier.`,
        `Ensuite viennent les règles des magasins. Voici ce qu’on y lit en décembre 2026. Ce sont des règles de magasin, pas un avis juridique : elles changent, elles varient selon les pays, et il faut les relire avant le lancement.`,
      ], list: [
        `**Un contenu numérique débloqué dans l’application,** par exemple un programme vidéo : Apple demande [de passer par l’achat intégré](${L.apple}). Google Play cite l’abonnement de fitness [parmi les exemples soumis à son système de paiement](${L.gpolicy}).`,
        `**Une séance en direct, à deux :** Apple autorise d’autres moyens de paiement pour un service en temps réel [entre deux personnes, et cite l’entraînement sportif](${L.apple}). Google dit de même pour un service individuel [entre deux personnes, si la séance ne peut pas être revue ensuite](${L.gfaq}).`,
        `**Une séance en direct, à plusieurs :** chez Apple, d’une personne vers quelques-unes ou vers beaucoup, l’achat intégré est demandé.`,
        `**Une séance en salle, en personne :** c’est un service rendu hors de l’application. L’achat intégré ne s’applique pas.`,
      ], after: [
        `**Le cas gris est justement le vôtre :** un programme suivi à distance, sans rendez-vous en direct. Est-ce un contenu ou un service ? Posez la question à la société avant d’écrire l’écran de paiement, et demandez une réponse avec le texte de la règle. Pour encaisser par carte CIB ou Edahabia sur votre site, voyez [intégrer le paiement en ligne](${L.paiement}).`,
      ] },
      { heading: 'Plusieurs coachs : passer le relais sans perdre l’histoire', body: [
        `Une coach part en congé. Ses douze clientes arrivent chez une collègue, qui recommence toutes les questions. Certaines ne reviendront pas.`,
      ], preOrdered: [
        `**La personne est confiée avec son histoire.** Le programme en cours, les huit dernières lignes du journal, la note sur le genou. La nouvelle coach lit une page avant d’écrire bonjour.`,
        `**Chacun voit ses propres clients.** La personne responsable voit les chiffres de l’équipe, pas forcément les notes privées. C’est écrit, et le serveur le vérifie.`,
        `**Un prêt n’est pas un transfert.** Pour deux semaines de vacances, l’accès s’ouvre puis se referme tout seul.`,
        `**Quand un coach quitte l’équipe,** ses accès s’arrêtent le jour même. Ce qui reste, ce qui part avec lui, à qui appartient la méthode : réglez-le entre vous, par écrit, avant de construire. L’application appliquera votre décision, elle ne la prendra pas.`,
        `**La personne suivie est prévenue,** et peut dire non.`,
      ], after: [
        `Si vos séances se réservent à l’heure, une règle de plus protège l’équipe : [le même créneau ne se réserve pas deux fois](${L.creneau}).`,
      ] },
      { heading: 'Salle, cabinet, entreprise : le même moteur, trois réglages', body: [
        `Le cœur ne change pas : une séance, une réponse, une suite. Ce qui change, c’est qui a le droit de voir quoi.`,
      ], list: [
        `**Une salle de sport** ajoute le suivi entre deux visites. La personne qui ne vient plus continue chez elle, et vous le savez. Reliez l’application à votre logiciel d’abonnements. Ne le refaites pas.`,
        `**Une structure de préparation physique** suit des groupes. Un bloc pour quinze personnes, des adaptations individuelles, et un tableau pour savoir qui est disponible samedi.`,
        `**Un cabinet de kinésithérapie** a d’autres obligations. Les exercices sont prescrits, le dossier est médical. Partez du métier, pas du fitness.`,
        `**Une entreprise qui veut faire bouger ses équipes** doit poser une règle avant toute autre : l’employeur ne voit jamais les données d’une personne. Seulement un total de groupe, et rien si le groupe est trop petit. Sans cela, personne ne s’inscrira honnêtement.`,
      ] },
      { heading: 'Les défis de groupe, sans humilier personne', body: [
        `Un classement motive les cinq premiers. Il dit aux trente autres qu’ils sont derrière. Or ce sont eux que vous risquez de perdre.`,
      ], list: [
        `**Un but commun.** « Le groupe marche mille kilomètres ce mois-ci. » Chacun ajoute sa part, petite ou grande.`,
        `**On se compare à soi-même.** Trois séances cette semaine, deux la semaine passée.`,
        `**On entre par choix, on sort sans explication.** Et sans que le groupe reçoive un message.`,
        `**Jamais de poids, jamais de corps.** Un défi porte sur ce que l’on fait, pas sur ce que l’on pèse.`,
        `**Une pause ne détruit rien.** Les compteurs de jours consécutifs punissent la grippe et les examens. Permettez des jours de repos, prévus à l’avance.`,
      ] },
      { heading: 'L’IA : une bonne assistante, jamais le coach', body: [
        `Une application coach sportif IA fait rêver. Voici ce qui sert vraiment, et la ligne à ne pas franchir.`,
      ], list: [
        `**Transformer une voix en ligne.** « J’ai fait huit, huit, six, c’était lourd, et mon genou gauche tire un peu. » L’IA propose la ligne du journal. La personne vérifie et touche « oui ».`,
        `**Préparer un brouillon de la semaine suivante,** à partir de vos blocs et de vos règles. Vous corrigez, vous signez.`,
        `**Chercher dans votre bibliothèque.** « Un exercice pour les fessiers, sans matériel, sans plier le genou. »`,
        `**Repérer un silence inhabituel.** Une personne qui écrivait beaucoup et qui n’envoie plus que « ok ».`,
        `**Compter les répétitions avec la caméra : un essai, pas une promesse.** Google propose un outil qui repère 33 points du corps ; sa page le dit en version bêta, avec [une seule personne à l’image et le visage visible](${L.pose}), et une autre page montre [comment en tirer un compteur de répétitions](${L.poseclass}). Testez-le dans votre salle, le soir, avec un miroir et quelqu’un qui passe derrière.`,
      ], after: [
        `**Ce qu’elle ne fait pas : décider quoi que ce soit sur une douleur, poser un diagnostic, fixer seule un objectif de calories, ou répondre en se faisant passer pour vous.** Quand une note contient une douleur, l’IA se tait et vous appelle. Pour ajouter ces fonctions sans tout refaire, voyez [mettre de l’IA dans une application](${L.iaapp}) et [notre travail sur l’IA](${L.ai}).`,
      ] },
      { heading: 'Les quatre chiffres qui disent si ça marche', body: [
        `Oubliez les téléchargements et le temps passé dans l’application. Une bonne séance se fait téléphone posé.`,
      ], preOrdered: [
        `**Séances notées sur séances prévues.** Dans l’exemple, 78 sur 102. Comptez-le aussi avant l’application, même à la main, sinon vous n’aurez rien à comparer.`,
        `**Personnes silencieuses depuis 7 jours.** Ici, 2 sur 34. C’est le chiffre qui annonce les départs.`,
        `**Réponses données avant la séance suivante.** C’est votre promesse. Mesurez-la sur vous, pas sur eux.`,
        `**Renouvellements.** Qui continue après le premier bloc, et depuis quel type de programme.`,
      ], after: [
        `Écrivez avant de commencer le résultat qui vous ferait continuer, et celui qui vous ferait arrêter. **Si le premier chiffre ne bouge pas après un bloc, ajouter des fonctions n’y changera rien.** Allez voir une séance dans une vraie salle.`,
      ] },
      { heading: 'Pour vous seul, ou pour tous les coachs ?', body: [
        `L’idée vient vite : « Si elle me sert, elle servira aux autres. » C’est possible, et c’est un autre produit. Un SaaS, un logiciel loué à beaucoup de coachs.`,
      ], list: [
        `**Les données de chaque coach sont séparées,** et cela se prouve : un coach qui connaît l’adresse exacte d’une fiche voisine reçoit un refus.`,
        `**Leur nom, leurs couleurs, leur méthode.** Votre règle de la séance suivante devient une règle que chacun écrit.`,
        `**L’inscription, l’essai, l’abonnement, l’aide.** Des coachs que vous ne connaissez pas vous écriront un dimanche.`,
        `**Une ou plusieurs applications dans les magasins ?** Une seule application commune est plus simple à tenir à jour. Une application au nom de chaque coach demande beaucoup plus de travail à chaque version.`,
        `**Vous vendez à vos concurrents.** Certains voudront savoir ce que vous voyez de leurs clients. La réponse doit être : rien.`,
      ], after: [
        `**Commencez par vous.** Mais dites-le dès le premier jour : séparer les données par coach se prévoit tôt et se rattrape mal. Voyez [un SaaS avec des clients bien séparés](${L.multi}) et [quinze idées de SaaS et comment les tester](${L.saas}).`,
      ] },
      { heading: 'Construire : un coach, six personnes, un bloc sans WhatsApp', body: [
        `Créer une application de sport ne commence pas par un logo. Cela commence par six personnes qui acceptent d’essayer.`,
      ], preOrdered: [
        `**La première preuve.** Un coach, six personnes, deux semaines d’entraînement suivies sans WhatsApp. Un écran de séance, un journal, une liste pour vous. Preuve : les séances notées, et le nombre de fois où quelqu’un a quand même écrit ailleurs.`,
        `**Le sous-sol.** Preuve : une séance entière sans réseau, un téléphone redémarré au milieu, et aucune série en double.`,
        `**Vos règles.** Preuve : vous reprenez vingt lignes réelles, et la proposition de l’application est celle que vous auriez écrite, ou vous savez dire pourquoi non.`,
        `**L’écran du lundi.** Preuve : le matin, vous ouvrez les bonnes personnes sans faire défiler la liste.`,
        `**Le programme et ses versions.** Preuve : un exercice changé en semaine 5, et les quatre premières semaines intactes.`,
        `**Tout le monde passe.** Preuve : vos clients actuels sont dans l’application avec leur programme en cours. Pour reprendre vos tableaux, voyez [migrer ses données Excel](${L.excel}).`,
        `**Les paiements, puis les autres coachs,** puis l’IA. Dans cet ordre.`,
      ], after: [
        `**Si la première preuve échoue, vous avez perdu un seul écran.** C’est exactement à cela qu’elle sert.`,
      ] },
      { heading: 'Les technologies, en mots simples', body: [
        `Vous n’avez pas à choisir seul. Mais vous devez comprendre la réponse que l’on vous donnera.`,
      ], list: [
        `**Une application mobile pour les personnes suivies.** Flutter ou React Native donnent iPhone et Android à partir d’un seul code. Pour ce type d’écrans, c’est souvent le choix raisonnable : [comment choisir](${L.flutter}).`,
        `**Une partie native quand il le faut.** Le repos sur l’écran verrouillé, la montre, la santé du téléphone. Voyez [créer une application iPhone](${L.iphone}).`,
        `**Un site pour vous.** Écrire un bloc de huit semaines se fait au clavier, sur un grand écran. L’écran du lundi, lui, doit aussi tenir dans la main.`,
        `**Un serveur** qui garde l’histoire, vérifie les droits et compresse les vidéos.`,
        `**Des notifications mesurées.** Une par séance, à l’heure choisie. Tout ce qui est urgent passe par vous : [quel canal pour quel message](${L.notif}).`,
      ] },
      { heading: 'Pour la personne qui s’occupe de l’informatique', body: [
        `Sept conseils à lui transmettre. Ils évitent la plupart des mauvaises surprises.`,
      ], list: [
        `**Une base locale sur le téléphone, écrite en premier.** L’écran lit la base, jamais le réseau. L’envoi est un travail de fond.`,
        `**Un journal de séries que l’on ne modifie pas.** Une correction est une nouvelle ligne qui annule l’ancienne. On sait toujours ce qui a été noté, et quand.`,
        `**Un identifiant créé par le téléphone pour chaque série.** Le serveur accepte dix fois le même envoi et n’en garde qu’un.`,
        `**Le programme est numéroté, et chaque séance faite garde le numéro de sa version.** Pas un simple lien vers « le programme ».`,
        `**Les droits sont vérifiés sur le serveur, à chaque lecture.** Cacher un bouton ne protège rien. Testez avec le compte d’un autre coach.`,
        `**La vidéo est réduite sur le téléphone, envoyée par morceaux, et reprise après une coupure.** Les liens de lecture expirent.`,
        `**L’heure est double :** celle du téléphone au moment de la série, et celle du serveur à la réception. Un client à Lyon et un coach à Oran ne vivent pas toujours à la même heure.`,
      ] },
      { heading: 'Une page à envoyer à toute société', body: [
        `Recopiez, complétez, envoyez la même à chacune. Une page suffit pour recevoir des réponses comparables.`,
      ], preOrdered: [
        `**Qui vous suivez, et combien :** aujourd’hui, et dans un an si tout va bien.`,
        `**Ce que vous perdez :** des réponses, des clients silencieux, des heures le lundi.`,
        `**Une semaine réelle, anonymisée.** Le programme prévu et ce que les gens ont répondu, tel quel.`,
        `**Votre règle pour la séance suivante,** en cinq lignes.`,
        `**Vos règles de tri :** ce qui doit remonter en premier.`,
        `**L’endroit des séances :** salle, maison, dehors, avec ou sans réseau.`,
        `**Les langues, et le mode Ramadan** comme vous le voulez.`,
        `**Ce qui est privé :** photos, mesures, et qui a le droit de voir quoi.`,
        `**Comment vous vous faites payer,** et ce que vous vendez exactement.`,
        `**Vous seul, une équipe, ou d’autres coachs plus tard.**`,
        `**La première preuve demandée :** un coach, six personnes, un bloc sans WhatsApp.`,
      ], after: [
        `Pour comparer ensuite trois devis ligne à ligne, voyez [le cahier des charges d’une application](${L.cahier}).`,
      ] },
      { heading: 'Les meilleures entreprises pour créer une application de coaching sportif en Algérie', body: [
        `Nous ne classons personne, et nous le disons clairement : **nous n’avons pas vérifié lesquelles de ces sociétés ont déjà construit une application de coaching.** Ces listes citent leurs sources. Elles vous donnent des noms à appeler. À vous de demander une démonstration.`,
      ], list: [
        `**Pour une application Android et iPhone :** les [entreprises de développement d’applications](${L.topApp}).`,
        `**Pour un outil construit autour de votre méthode :** le [développement de logiciel sur mesure](${L.surMesure}).`,
        `**Pour gérer une salle avec un outil existant :** les [logiciels de salle de sport](${L.salleList}).`,
        `**Pour la voix, la recherche ou les brouillons :** les [entreprises d’IA](${L.iaList}).`,
        `**Pour un produit loué à d’autres coachs :** le [développement de SaaS](${L.saasList}).`,
      ], after: [
        `Posez ces sept questions à chacune, la nôtre comprise.`,
      ], ordered: [
        `**« Coupez le réseau, et enregistrez une séance devant moi. »**`,
        `**« J’envoie deux fois la même série. Combien en voyez-vous ? »**`,
        `**« Je change un exercice en semaine 5. Que disent les semaines 1 à 4 ? »**`,
        `**« Où est écrite ma règle, et puis-je la changer sans vous ? »**`,
        `**« Où vont les photos, et qui peut les ouvrir ? »** Dans votre équipe aussi.`,
        `**« Selon les règles des magasins, comment sera payé ce que je vends ? »**`,
        `**« Pour mes besoins, qu’est-ce qui serait plus simple que de construire ? »** Méfiez-vous si la réponse est « rien ».`,
      ] },
      { heading: 'Symloop : on commence par une semaine réelle', body: [
        `Symloop est une société de logiciel à Alger et à Sétif, avec plus de 100 projets livrés. Elle construit des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA.`,
        `Voici ce que vous recevez.`,
      ], list: [
        `**Un périmètre écrit avant de commencer :** votre règle, vos signaux du lundi, ce qui est privé, ce qui se passe sans réseau.`,
        `**Une démonstration toutes les deux semaines.** Demandez-la sur un téléphone, avec une vraie séance.`,
        `**Le code et les comptes à votre nom.** Pour vos vidéos et vos programmes, faites écrire la même règle dans le périmètre.`,
        `**Une IA privée si vous en avez besoin,** sur vos serveurs ou en Europe.`,
        `**Une note de 5,0 sur Clutch,** à lire par vous-même.`,
      ], after: [
        `Voyez notre travail sur les [applications mobiles](${L.mobile}) et le [développement de logiciels](${L.soft}). Puis [écrivez-nous](${L.contact}) avec une semaine de messages, sans les noms, et la règle que vous appliquez dans votre tête. Si un outil prêt suffit, nous vous le dirons.`,
      ] },
      { heading: 'Questions fréquentes', faq: [
        { q: 'Existe-t-il une application coach sportif gratuite ?', a: `Oui, il en existe beaucoup pour s’entraîner seul, et certaines sont bien faites. Des outils prêts existent aussi pour les coachs. Essayez-les d’abord. On construit la sienne quand la méthode, le suivi, l’arabe, la confidentialité ou l’équipe ne rentrent dans aucune.` },
        { q: 'Une application coach sportif peut-elle gérer la nutrition ?', a: `Oui, pour des habitudes, des repas simples et le rythme du Ramadan, comme le coach le décide. Elle ne donne pas de régime pour une maladie, une grossesse ou un trouble alimentaire. Dans ces cas, l’écran renvoie vers un médecin.` },
        { q: 'L’IA va-t-elle remplacer le coach sportif ?', a: `Non. Elle peut transformer une voix en ligne de journal, préparer un brouillon de semaine, chercher un exercice ou signaler un silence. Elle ne doit pas décider pour une douleur, poser un diagnostic ni fixer seule des calories. Le coach confirme, et l’écran montre qui a décidé.` },
        { q: 'L’application marche-t-elle sans connexion ?', a: `Oui, si elle est construite pour cela. La séance est chargée avant, chaque série est écrite sur le téléphone, puis envoyée plus tard, sans être comptée deux fois. Seule limite : ce qui n’a pas été envoyé avant qu’un téléphone meure pour de bon est perdu.` },
        { q: 'Faut-il une application iPhone et une application Android ?', a: `Oui, car vos clients ont les deux. Flutter ou React Native permettent de les faire à partir d’un seul code, avec quelques parties écrites à part pour la montre ou le repos sur écran verrouillé. Le coach utilise en plus un site, plus pratique pour écrire les programmes.` },
        { q: 'Comment faire payer un coaching en ligne en Algérie ?', a: `Sur votre site, par carte CIB ou Edahabia, avec des forfaits et des rappels automatiques. Dans une application, Apple et Google ont leurs règles : elles distinguent un contenu numérique, une séance en direct à deux et une séance en salle. Relisez-les avant le lancement.` },
        { q: 'Les photos et les données des femmes sont-elles protégées ?', a: `Elles le sont si on le décide dès le début : aucune photo obligatoire, photos gardées hors de la galerie du téléphone, choix d’être suivie par une femme, accès limités et vérifiés sur le serveur, suppression réelle. Demandez à voir chacun de ces points en démonstration.` },
        { q: 'Peut-on relier une montre connectée ?', a: `Oui, par HealthKit sur iPhone et Health Connect sur Android, autorisation par autorisation. Lisez seulement ce qui aide, par exemple la marche. L’application doit fonctionner entièrement sans montre, et ne jamais prendre une absence de donnée pour une absence d’effort.` },
        { q: 'L’application peut-elle être en arabe et en français ?', a: `Oui, et mieux vaut le prévoir dès le premier écran. Les noms d’exercices, les consignes et les rappels existent dans les deux langues. En arabe, l’écran se lit de droite à gauche, et « 40 kg » doit rester lisible d’un coup d’œil.` },
        { q: 'Comment créer une application pour trouver un coach sportif ?', a: `C’est un autre produit : une plateforme de mise en relation, avec des profils vérifiés, des disponibilités et des réservations. La difficulté est d’avoir assez de coachs dans une ville avant d’ouvrir la suivante. Le suivi des séances peut s’ajouter ensuite.` },
        { q: 'Comment passer mes clients de WhatsApp et Excel à une application ?', a: `Par petits groupes, au début d’un nouveau bloc et non au milieu. On importe les personnes, le programme en cours et les dernières charges. Les anciennes conversations restent où elles sont. Gardez WhatsApp pour dire bonjour, mais les séances ne se notent plus que dans l’application.` },
        { q: 'Une application pour un seul coach ou pour plusieurs ?', a: `Commencez par la vôtre, mais séparez dès le départ les données par coach. La louer à d’autres en fait un SaaS : comptes, couleurs, abonnements, aide, et des règles que chacun écrit lui-même. C’est un second projet, à lancer quand le premier est utilisé tous les jours.` },
      ] },
    ],
    pullQuotes: [
      { after: 3, text: 'Personne ne quitte un coach avec une réclamation. On arrête simplement d’écrire.' },
      { after: 7, text: 'L’application propose. Vous confirmez. Une douleur arrête le calcul.' },
      { after: 12, text: 'La pudeur est une fonction du produit, pas une case dans les réglages.' },
    ],
    cta: { eyebrow: 'Un coach, six personnes, un bloc', title: 'Qui, parmi vos clients, n’a rien écrit depuis sept jours ?', body: 'Si la réponse demande plus d’une minute, envoyez-nous une semaine de messages, sans les noms. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: L.salle, kind: 'Salle de sport', name: 'Application de salle : abonnement, accès, renouvellement' },
      { href: L.club, kind: 'Club', name: 'Logiciel de club : équipes, convocations, matchs' },
      { href: L.kine, kind: 'Kinésithérapie', name: 'Logiciel de kiné : séances prescrites, exercices à domicile' },
      { href: L.horsligne, kind: 'Mobile', name: 'Application hors ligne : la synchronisation expliquée' },
      { href: L.chat, kind: 'Messages', name: 'Créer une application de chat' },
      { href: L.saas, kind: 'SaaS', name: 'Quinze idées de SaaS, et comment les tester' },
    ] },
  },
  en: {
    kind: 'Personal training · Programme, follow-up, team · Algeria · 2027',
    title: 'Personal trainer app in Algeria (2027): building an online coaching app where each session prepares the next one',
    dek: 'Exercise videos are everywhere. What gets lost is the answer: was the session done, was it hard, where does it hurt, who has gone silent? Here is when a personal trainer app is worth building, when a spreadsheet is enough, and how the work is done.',
    publishedAt: 'December 2026', readTime: '25 min read', author: 'Symloop', about: ['Personal trainer app', 'Personal training software', 'Online coaching app', 'Fitness app development', 'Workout programme app', 'Strength training app', 'Remote coaching', 'Building a fitness app', 'Personal trainer in Algeria', 'Nutrition and sport'],
    intro: [
      `**A personal trainer app is worth building when it turns each session into one line you can read, and 34 people followed remotely into the 5 to call this morning.** Everything else, the videos, the timers, the handsome charts, already exists everywhere. That is the whole idea of this page.`,
      `Perhaps you are a coach, alone or in a small team, in Algeria or abroad with clients here, and your messages are overflowing. Or you have an idea for a fitness app. Or you run a gym, a physiotherapy practice, a sports-preparation centre, or a company that wants its people to move. In all three cases, this page is for you.`,
      `**If you are only looking for a free app to train with, this page will not help you:** it explains how to have one built. The example that follows is constructed: the coach, the 34 people and their sessions are invented for the arithmetic. The official pages quoted were read in December 2026.`,
    ],
    sections: [
      { heading: 'Monday, 7 a.m.: 61 messages, and the one that matters is the 43rd', body: [
        `You follow 34 people remotely. Each of them has three sessions planned a week: 34 × 3 = 102. On Monday morning you open WhatsApp. 61 messages. Thumbs up, two questions about opening hours, a video with no explanation, a “done” that no longer refers to anything.`,
        `In the middle, there is client 19. Last Monday they had three sets of eight squats at 40 kg. They did 8, 8, then 6, and wrote “hard”. Nobody answered. So on Thursday they did the same thing again, at the same load: 8, 8, 6. Then they added three words: “knee, left side”. It is the 43rd message out of 61.`,
        `On Saturday they logged nothing. You read their note on Monday, between a thumb and a photo of a meal. **Nobody leaves a coach with a complaint. They simply stop writing.**`,
        `You are not careless. What you lack is a place where the answer arrives already in order. A spreadsheet keeps the plan. WhatsApp keeps the conversation. Nothing keeps the link between the two: what was planned, what was done, what has to change.`,
      ] },
      { heading: 'The Monday screen: 34 lanes, 5 to open', body: [
        `Picture a track seen from above. One lane per person. One footprint per logged session. The week closes with 78 sessions logged out of 102, and 24 without a trace.`,
        `Reading 34 lanes takes the morning. So you write your rules, and the screen sorts. **Tick and untick the rules, and watch which lanes light up.**`,
      ], visual: 'couloirs', after: [
        `With all four rules, the signals are 3 + 1 + 2 + 2 = 8. But some people are flagged twice: 8 − 3 = 5. **Five lanes: 7, 12, 19, 28 and 31.** Client 19 is on the list for two reasons, the pain and the missing repetitions. They are no longer the 43rd message. They are in the first five lines.`,
        `Notice, too, what the screen does not do. It gives nobody a mark, and it does not rank the “good” and the “bad”. It answers one question: who do I need to speak to now? And it says why, in three words, beside the name.`,
        `The rules are yours. A coach who follows beginners may want a signal from the first missed session. A strength and conditioning coach will want to see the loads. **If the company building the app writes the rules for you, you are buying its method, not yours.**`,
      ] },
      { heading: 'What is an online coaching app? Four products under one word', body: [
        `**An online coaching app gives a person the session chosen for them, collects what really happened, and helps their coach decide the next one.** Without the third part, it is only a programme on video.`,
        `Yet the same word covers four products. **Say who you are, and follow your lane.**`,
      ], visual: 'virage', after: [
        `**The first** gives everyone the same thing. There are many of them, some free and well made. Building one more needs a real reason. **The second** is the personal trainer app in the coach’s own name, with their method: the subject of this page. **The third** helps people find a coach near home. It is a [matching platform](${L.relation}), and its problem is having enough coaches in each city. **The fourth** handles memberships and the door: see [the gym app](${L.salle}).`,
        `And if you manage teams, call-ups and matches, that is something else again: [sports club software](${L.club}). Choose a single lane to begin with. Projects that aim at all four at once rarely finish one.`,
      ] },
      { heading: 'When you should not build one', body: [
        `Better to say it before the first quote. In these cases, save your energy.`,
      ], list: [
        `**Ten people and a spreadsheet that works.** You know them all, and you answer the same day. The problem does not exist yet.`,
        `**You have no method of your own.** If your programme looks like all the others, an app will make it more visible, not better.`,
        `**You mainly want to sell videos.** A course platform does that job very well: see [building an e-learning platform](${L.formation}).`,
        `**A ready-made tool already covers the way you work.** Personal training software exists by subscription. Try one with three people. Write down what gets in your way. That list will be the first page of your project, or the proof that you do not need it.`,
        `**You answer late because you lack time, not because you lack order.** The app shows who is waiting. It does not answer in your place.`,
      ], after: [
        `**The right moment is when you turn away people you could follow, or when you lose some without knowing which ones.**`,
      ] },
      { heading: 'The session, on the client’s phone', body: [
        `They are hot, their hands are damp, the phone is on the floor. Everything has to be done with one thumb, in two seconds. This is where a workout app is won or lost.`,
      ], list: [
        `**One exercise per screen.** Its name, three sets, the load. Nothing else to read.`,
        `**Last time beside today.** “Thursday: 40 kg, 8, 8, 6.” Nobody should have to search a notebook for what they lifted last week.`,
        `**Very large buttons.** “Done” for the whole set. Plus and minus to correct. The keyboard never opens during the effort.`,
        `**A rest that continues with the screen locked.** The phone vibrates at the end, even after a call. The app remembers the time at which the rest ends, it does not count the seconds: otherwise the timer stops as soon as the screen goes dark.`,
        `**“The machine is taken.”** One button offers two replacements that you chose in advance. The planned exercise and the one actually done both stay in the log.`,
        `**People can stop in the middle.** The child wakes up, the bus arrives. The session resumes where it was, or closes with what was done.`,
      ], after: [
        `Test this screen in a real gym, standing up, with a towel on your shoulder. A screen approved while sitting at a desk proves nothing.`,
      ] },
      { heading: 'The gym is in the basement, and the signal stays in the street', body: [
        `Many gyms are below ground. Some clients train in a room the network does not reach. If the app needs the internet to record a set, it fails at the only moment that counts.`,
        `The rule is simple: the session is loaded before going down, each set is written on the phone first, and the sending happens when it can. **Choose what happens during the session.**`,
      ], visual: 'soussol', after: [
        `In the example, the session has 5 × 3 = 15 sets. Without signal, they leave on the stairs. The connection drops, four leave again: 15 + 4 = 19 sends. Yet you receive 15 sets, and 0 of them twice. Each set carries a unique number, given by the phone. The server recognises those it already has.`,
        `Honesty requires showing the last case too. The battery dies after the ninth set, and six had left. If that phone never starts again, 9 − 6 = 3 sets are lost. **No app can send what never got out of a dead phone.** A company that promises otherwise has not thought about the question. To understand the mechanics, see [the offline app and its synchronisation](${L.horsligne}).`,
      ] },
      { heading: 'The log: planned, done, and three words', body: [
        `The log is the heart of it all. If it asks too much, nobody fills it in. If it asks too little, you know nothing.`,
      ], preOrdered: [
        `**Planned against done.** Planned: 3 × 8 at 40 kg. Done: 8, 8, 6. If everything was done, a single button is enough. People only enter the difference.`,
        `**Effort in three words.** Easy, hard, too hard. Scales from 1 to 10 are precise on paper. After a session, people soon tap 7 without thinking. If your method rests on a fine scale, keep it, and check that it is really being filled in.`,
        `**A free note, or a voice.** “Knee, left side.” Three words change the week. It should be possible to say them without typing them.`,
        `**The session not done, in one tap.** No time, ill, travelling, not in the mood, pain. Without blame. **An explained absence is worth more than a silence**, and “not in the mood” three times running is precious information.`,
      ], after: [
        `Each session then becomes one line: planned, done, effort, note. A line is read in two seconds. A conversation is not.`,
      ] },
      { heading: 'The rule for the next session: the app proposes, you confirm', body: [
        `You already apply a rule, in your head, several times a day. Write it down once. In the example: all done and easy, a little more; all done and hard, the same again; repetitions missing, a little less or the same; pain, we stop and we talk.`,
        `**Choose client 19’s answer, and watch what comes back to them.**`,
      ], visual: 'barre', after: [
        `They had 24 repetitions to do, and did 8 + 8 + 6 = 22. With this rule, the app proposes 40 − 2 = 38 kg. You confirm with one gesture, or you keep 40. Had it been easy: 40 + 2 = 42. **On Monday evening, they have their answer. On Thursday, they do not repeat the same session into thin air.**`,
        `Now compare “8, 8, 6” with “8, 8, 6 and the knee”. The same numbers. One more line, and everything changes: the app proposes no load at all. It pauses the exercise and tells you to call. **An app must never calculate its way around a pain.** It does not know what it is. Sometimes you do not either, and the right answer is then a doctor.`,
        `These rules are here to explain the mechanics, not to train by. Yours depends on your profession and on the person. The app has to show who decided, you or the rule, and on what date.`,
      ] },
      { heading: 'A programme is a template, and it has versions', body: [
        `You have an eight-week block that you hand out often. Nine people are following it. In week 5 you replace an exercise: half the gyms do not have the machine.`,
        `In a spreadsheet, you change the cell. And suddenly the first four weeks say that everyone did an exercise that nobody did. **Slide the week of the change.**`,
      ], visual: 'semaines', after: [
        `Nine people, three sessions: 9 × 3 = 27 a week, and 216 over the block. If the change comes in week 5, 27 × 4 = 108 past sessions keep the old exercise, and 27 × 4 = 108 take the new one. The total does not move. **The amount of past rewritten is always zero.**`,
        `In practice, your workout programme app keeps three things apart. The template, which you improve. The copy given to each person, with its version. What was done, which nobody edits. You can then change the block for everyone, or for client 19 alone, without mixing the two. The app asks: “For whom? From when?”`,
      ] },
      { heading: 'The exercise library: yours, short and silent', body: [
        `The web is full of exercise videos. None of them says what you say, at the edge of the mat. That is the only reason to film your own.`,
      ], list: [
        `**A few seconds, on a loop.** The whole movement, from the side and then from the front. No opening titles.`,
        `**Without sound.** People train to their own music, or in a room where someone is asleep. The instructions are written.`,
        `**The two faults to avoid.** Not ten. Two pictures crossed out, with three words each.`,
        `**Light files,** compressed in several sizes, and downloaded with the session while there is a network.`,
        `**In French and Arabic.** With the names your clients really use, not only those of the manuals: see [an app in Arabic and French](${L.arabe}).`,
        `**A replacement for every exercise.** Without a machine, without a bar, at home.`,
      ], after: [
        `Begin with the thirty movements you give every week. The others will follow. And check the rights: a video taken from elsewhere is not yours, even if everybody shares it.`,
      ] },
      { heading: 'The message, attached to the exercise it speaks about', body: [
        `“I didn’t understand the movement.” Which one? When? In a single thread, it takes three messages to find out.`,
      ], list: [
        `**Every message is born somewhere.** It carries the name of the exercise, the session, the date. You answer without asking “which one?”.`,
        `**A video of the movement, sent by the client.** Ten seconds filmed by a friend, or by a phone leaning on a bottle. The app shrinks it before sending.`,
        `**An answer that is drawn.** You freeze the picture, trace a line along the back or a circle around the knee, and say one sentence. It is what you would do standing beside them.`,
        `**Replies you write often, ready to be corrected,** and never sent on their own.`,
        `**Hours.** The app says when you answer. Without that, you have only moved WhatsApp somewhere else.`,
      ], after: [
        `Keep a simple thread too, for saying hello. A relationship is not replaced by forms. If messaging becomes the centre of your product, read [what a chat app involves](${L.chat}).`,
      ] },
      { heading: 'Nutrition and Ramadan: habits, and a clear limit', body: [
        `Many people look for a personal trainer app with nutrition. The request is fair. The way it is answered often is not.`,
      ], list: [
        `**Habits before grams.** “A glass of water on waking”, “one vegetable at lunch”. Yes or no, once a day. A tick box is easier to keep up than a table of calories.`,
        `**Meals from here.** Chorba, Friday couscous, home-made bread. A list copied from another country helps nobody.`,
        `**A photo of the meal if the person wants to,** never as an obligation, and without a mark.`,
        `**Ramadan mode.** Sessions move to after iftar or before suhoor, shorter, as you decide for each person. Reminders change their time by themselves, day after day, according to the city. At the end of the month, the programme picks up where it was, with a return week that you write.`,
        `**Sessions not done, without red.** During that month, a lighter week is a choice, not a failure.`,
      ], after: [
        `**The limit: a coaching app does not treat anyone.** No diet for diabetes, a pregnancy, an illness, an eating disorder. The screen says so and sends the person to a doctor. The app stores watch over this too: Google Play asks health apps that are not medical devices [to say so clearly in their description](${L.playhealth}). For prescribed rehabilitation, it is another profession and another tool: [physiotherapy software](${L.kine}).`,
      ] },
      { heading: 'For many women, trust is settled before the first session', body: [
        `A woman hesitates. Not because of the price, nor the programme. The question is who will see the photos. A well-designed app answers before it is asked.`,
      ], list: [
        `**Being followed by a woman.** It is a choice made at sign-up, and respected even for replacements and holidays.`,
        `**No photo requested.** Follow-up works entirely without one. The camera is not even offered until the person switches it on.`,
        `**If photos are taken, they stay inside the app.** Never in the phone’s gallery, which the whole family looks at. Never in a shared backup. Hidden by default, opened with the code or a fingerprint.`,
        `**A pseudonym is enough,** and the profile picture is optional.`,
        `**Discreet notifications.** “Your session is ready”, and nothing else on the locked screen.`,
        `**No reuse of anyone’s video.** No “before and after” published without written consent, given for that image and that use, and which can be withdrawn.`,
      ], after: [
        `These choices do not serve women only. Many men will never send a bare-chested photo to an app. **Modesty is a function of the product, not a box in the settings.**`,
      ] },
      { heading: 'Body data: ask little, show everything, really erase', body: [
        `Weight, waist, sleep, injuries, cycle. Every field added is a field to protect. Ask yourself each time: what decision will I make with it?`,
      ], preOrdered: [
        `**What changes no decision is not asked.** If weight does not alter your programme, leave it optional.`,
        `**A page called “what the app keeps about me”.** In plain words, with the date and who can see it.`,
        `**A button to erase.** Apple asks that apps where people create an account let them [start its deletion inside the app](${L.apple}). Go further: erase the photos and the notes as well, and say when it is done.`,
        `**Photos stored apart,** encrypted, with their own rights. A team member who handles payments has no business there.`,
        `**No health data for advertising.** That is also [an Apple rule](${L.apple}) for data coming from health and fitness.`,
      ], after: [
        `The rest, passwords, access checked on the server, backups, follows the rules of any [well-secured app](${L.secu}).`,
      ] },
      { heading: 'The watch and the steps: read what helps, live without the rest', body: [
        `A watch can say that the walk lasted forty minutes. It does not say whether the knee held up. Useful, then, and secondary.`,
        `On iPhone, HealthKit requires [a permission for each type of data, and the app does not know whether reading was refused](${L.hk}). The practical consequence: if no steps arrive, your screen must never say “you did not walk”. It says “no data”. On Android, Health Connect also works permission by permission. It [has been part of the system since Android 14](${L.hc}), and is installed separately on Android 13 and earlier. The person can withdraw consent at any time.`,
      ], list: [
        `**Ask for one thing, at the moment it is useful.** Steps when the programme contains walking. Sleep only if you use it.`,
        `**The app works entirely without a watch.** Entering by hand gives the same result.`,
        `**Do not count twice.** The phone and the watch count the same steps.`,
        `**Show the source:** “watch”, “phone”, “entered by hand”.`,
      ] },
      { heading: 'Getting paid: your packages, the app stores and the Algerian card', body: [
        `You sell a month of follow-up, an eight-week block, ten sessions at the gym. The app counts what has been used, and it does the reminding, not you. Asking someone for a payment while correcting their squat is the most unpleasant part of the job.`,
        `Then come the rules of the stores. Here is what they say in December 2026. These are store rules, not legal advice: they change, they vary between countries, and they have to be read again before launch.`,
      ], list: [
        `**Digital content unlocked in the app,** a video programme for example: Apple requires [in-app purchase](${L.apple}). Google Play names the fitness subscription [among the examples subject to its billing system](${L.gpolicy}).`,
        `**A live session, one to one:** Apple allows other payment methods for a real-time service [between two individuals, and gives fitness training as an example](${L.apple}). Google says the same of an individual service [between two individuals, if the session cannot be replayed afterwards](${L.gfaq}).`,
        `**A live session, with several people:** at Apple, from one person to a few or to many, in-app purchase is required.`,
        `**A session at the gym, in person:** it is a service delivered outside the app. In-app purchase does not apply.`,
      ], after: [
        `**The grey case happens to be yours:** a programme followed remotely, without a live appointment. Is it content or a service? Put the question to the company before the payment screen is written, and ask for an answer that comes with the text of the rule. To take CIB or Edahabia cards on your website, see [integrating online payment](${L.paiement}).`,
      ] },
      { heading: 'Several coaches: hand over the baton without losing the story', body: [
        `A coach goes on leave. Their twelve clients arrive at a colleague’s, who asks every question again. Some of them will not come back.`,
      ], preOrdered: [
        `**The person is handed over with their history.** The current programme, the last eight lines of the log, the note about the knee. The new coach reads one page before writing hello.`,
        `**Each coach sees their own clients.** The person in charge sees the team’s figures, not necessarily the private notes. It is written down, and the server checks it.`,
        `**A loan is not a transfer.** For two weeks of holiday, access opens and then closes by itself.`,
        `**When a coach leaves the team,** their access stops the same day. What stays, what goes with them, who owns the method: settle it between you, in writing, before building. The app will apply your decision, it will not make it.`,
        `**The client is told,** and can say no.`,
      ], after: [
        `If your sessions are booked by the hour, one more rule protects the team: [the same slot cannot be booked twice](${L.creneau}).`,
      ] },
      { heading: 'Gym, practice, company: one engine, three settings', body: [
        `The heart does not change: a session, an answer, a next step. What changes is who has the right to see what.`,
      ], list: [
        `**A gym** adds follow-up between two visits. Someone who no longer comes carries on at home, and you know it. Connect the app to your membership software. Do not rebuild that.`,
        `**A sports-preparation centre** follows groups. One block for fifteen people, individual adaptations, and a board to know who is available on Saturday.`,
        `**A physiotherapy practice** has other obligations. The exercises are prescribed, the file is medical. Start from the profession, not from fitness.`,
        `**A company that wants its people to move** must set one rule before any other: the employer never sees one person’s data. Only a group total, and nothing if the group is too small. Without that, nobody will sign up honestly.`,
      ] },
      { heading: 'Group challenges, without humiliating anyone', body: [
        `A leaderboard motivates the top five. It tells the other thirty that they are behind. And those are the ones you risk losing.`,
      ], list: [
        `**A shared goal.** “The group walks a thousand kilometres this month.” Everyone adds their part, small or large.`,
        `**People are compared with themselves.** Three sessions this week, two last week.`,
        `**Joining is a choice, leaving needs no explanation.** And the group receives no message about it.`,
        `**Never weight, never bodies.** A challenge is about what people do, not what they weigh.`,
        `**A pause destroys nothing.** Counters of consecutive days punish flu and exams. Allow rest days, planned in advance.`,
      ] },
      { heading: 'AI: a good assistant, never the coach', body: [
        `An AI personal trainer app sounds like a dream. Here is what really helps, and the line not to cross.`,
      ], list: [
        `**Turning a voice into a line.** “I did eight, eight, six, it was heavy, and my left knee is pulling a bit.” The AI proposes the line for the log. The person checks it and taps “yes”.`,
        `**Preparing a draft of next week,** from your blocks and your rules. You correct it, you sign it.`,
        `**Searching your library.** “A glute exercise, no equipment, without bending the knee.”`,
        `**Spotting an unusual silence.** Someone who used to write a lot and now sends only “ok”.`,
        `**Counting repetitions with the camera: a trial, not a promise.** Google offers a tool that locates 33 points of the body; its page describes it as beta, with [only one person in the picture and the face visible](${L.pose}), and another page shows [how to derive a repetition counter from it](${L.poseclass}). Test it in your gym, in the evening, with a mirror and somebody walking past behind.`,
      ], after: [
        `**What it does not do: decide anything about a pain, make a diagnosis, set a calorie target on its own, or answer while pretending to be you.** When a note contains a pain, the AI goes quiet and calls you. To add these functions without redoing everything, see [putting AI in an app](${L.iaapp}) and [our work on AI](${L.ai}).`,
      ] },
      { heading: 'The four figures that tell you whether it works', body: [
        `Forget the downloads and the time spent in the app. A good session happens with the phone put down.`,
      ], preOrdered: [
        `**Sessions logged out of sessions planned.** In the example, 78 out of 102. Count it before the app too, even by hand, or you will have nothing to compare.`,
        `**People silent for 7 days.** Here, 2 out of 34. It is the figure that announces departures.`,
        `**Answers given before the next session.** That is your promise. Measure it on yourself, not on them.`,
        `**Renewals.** Who carries on after the first block, and from which kind of programme.`,
      ], after: [
        `Before you begin, write down the result that would make you continue, and the one that would make you stop. **If the first figure does not move after one block, adding functions will change nothing.** Go and watch a session in a real gym.`,
      ] },
      { heading: 'For you alone, or for every coach?', body: [
        `The idea comes quickly: “If it helps me, it will help others.” It is possible, and it is another product. A SaaS, software rented to many coaches.`,
      ], list: [
        `**Each coach’s data is separate,** and that can be proved: a coach who knows the exact address of a neighbour’s record gets a refusal.`,
        `**Their name, their colours, their method.** Your rule for the next session becomes a rule that each one writes.`,
        `**Sign-up, trial, subscription, support.** Coaches you do not know will write to you on a Sunday.`,
        `**One app in the stores, or several?** A single shared app is simpler to keep up to date. An app in each coach’s name takes far more work at every version.`,
        `**You are selling to your competitors.** Some will want to know what you see of their clients. The answer has to be: nothing.`,
      ], after: [
        `**Start with yourself.** But say it on day one: separating the data per coach is planned early and is hard to add later. See [a SaaS with properly separated clients](${L.multi}) and [fifteen SaaS ideas and how to test them](${L.saas}).`,
      ] },
      { heading: 'Building it: one coach, six people, one block without WhatsApp', body: [
        `Fitness app development does not start with a logo. It starts with six people who agree to try.`,
      ], preOrdered: [
        `**The first proof.** One coach, six people, two weeks of training followed without WhatsApp. One session screen, one log, one list for you. Proof: the sessions logged, and the number of times someone wrote elsewhere anyway.`,
        `**The basement.** Proof: a whole session without signal, a phone restarted in the middle, and no set counted twice.`,
        `**Your rules.** Proof: you take twenty real lines, and the app’s proposal is the one you would have written, or you can say why not.`,
        `**The Monday screen.** Proof: in the morning, you open the right people without scrolling the list.`,
        `**The programme and its versions.** Proof: an exercise changed in week 5, and the first four weeks intact.`,
        `**Everyone moves over.** Proof: your current clients are in the app with their current programme. To bring your tables across, see [migrating your Excel data](${L.excel}).`,
        `**Payments, then the other coaches,** then AI. In that order.`,
      ], after: [
        `**If the first proof fails, you have lost a single screen.** That is exactly what it is for.`,
      ] },
      { heading: 'The technologies, in plain words', body: [
        `You do not have to choose alone. But you do have to understand the answer you are given.`,
      ], list: [
        `**A mobile app for the people you follow.** Flutter or React Native give iPhone and Android from a single code base. For this kind of screen, it is often the sensible choice: [how to choose](${L.flutter}).`,
        `**A native part where it is needed.** The rest timer on the locked screen, the watch, the phone’s health data. See [building an iPhone app](${L.iphone}).`,
        `**A website for you.** An eight-week block is written with a keyboard, on a large screen. The Monday screen has to fit in the hand as well.`,
        `**A server** that keeps the history, checks the rights and compresses the videos.`,
        `**Measured notifications.** One per session, at the chosen time. Anything urgent goes through you: [which channel for which message](${L.notif}).`,
      ] },
      { heading: 'For the person who looks after IT', body: [
        `Seven pieces of advice to pass on. They avoid most of the bad surprises.`,
      ], list: [
        `**A local database on the phone, written first.** The screen reads the database, never the network. Sending is background work.`,
        `**A log of sets that is never edited.** A correction is a new line that cancels the old one. You always know what was logged, and when.`,
        `**An identifier created by the phone for each set.** The server accepts the same send ten times and keeps only one.`,
        `**The programme is numbered, and each session done keeps the number of its version.** Not a mere link to “the programme”.`,
        `**Rights are checked on the server, at every read.** Hiding a button protects nothing. Test with another coach’s account.`,
        `**Video is reduced on the phone, sent in chunks, and resumed after a cut.** Playback links expire.`,
        `**Time is recorded twice:** the phone’s at the moment of the set, and the server’s on arrival. A client in Lyon and a coach in Oran do not always live at the same hour.`,
      ] },
      { heading: 'One page to send to any company', body: [
        `Copy it, fill it in, send the same one to each. One page is enough to get answers you can compare.`,
      ], preOrdered: [
        `**Whom you follow, and how many:** today, and in a year if all goes well.`,
        `**What you are losing:** answers, silent clients, hours on Monday.`,
        `**One real week, anonymised.** The planned programme and what people replied, as it is.`,
        `**Your rule for the next session,** in five lines.`,
        `**Your sorting rules:** what has to come up first.`,
        `**Where the sessions happen:** gym, home, outdoors, with or without a network.`,
        `**The languages, and Ramadan mode** the way you want it.`,
        `**What is private:** photos, measurements, and who has the right to see what.`,
        `**How you get paid,** and exactly what you sell.`,
        `**You alone, a team, or other coaches later.**`,
        `**The first proof requested:** one coach, six people, one block without WhatsApp.`,
      ], after: [
        `To compare three quotes line by line afterwards, see [the specification for an app](${L.cahier}).`,
      ] },
      { heading: 'The best companies to build a personal trainer app in Algeria', body: [
        `We rank nobody, and we say so plainly: **we have not checked which of these companies have already built a coaching app.** These lists quote their sources. They give you names to call. Asking for a demonstration is up to you.`,
      ], list: [
        `**For an Android and iPhone app:** the [app development companies](${L.topApp}).`,
        `**For a tool built around your method:** [custom software development](${L.surMesure}).`,
        `**To run a gym with an existing tool:** [gym software](${L.salleList}).`,
        `**For voice, search or drafts:** the [AI companies](${L.iaList}).`,
        `**For a product rented to other coaches:** [SaaS development](${L.saasList}).`,
      ], after: [
        `Put these seven questions to each of them, ours included.`,
      ], ordered: [
        `**“Cut the network, and log a session in front of me.”**`,
        `**“I send the same set twice. How many do you see?”**`,
        `**“I change an exercise in week 5. What do weeks 1 to 4 say?”**`,
        `**“Where is my rule written, and can I change it without you?”**`,
        `**“Where do the photos go, and who can open them?”** In your own team too.`,
        `**“Under the store rules, how will what I sell be paid for?”**`,
        `**“For my needs, what would be simpler than building?”** Be wary if the answer is “nothing”.`,
      ] },
      { heading: 'Symloop: we start from one real week', body: [
        `Symloop is a software company in Algiers and Sétif, with more than 100 projects delivered. It builds custom software, iOS and Android apps, web platforms, SaaS and AI systems.`,
        `Here is what you receive.`,
      ], list: [
        `**A written scope before starting:** your rule, your Monday signals, what is private, what happens without a network.`,
        `**A demo every two weeks.** Ask for it on a phone, with a real session.`,
        `**The code and the accounts in your name.** For your videos and your programmes, have the same rule written in the scope.`,
        `**Private AI if you need it,** on your servers or in Europe.`,
        `**A 5.0 rating on Clutch,** for you to read yourself.`,
      ], after: [
        `See our work on [mobile apps](${L.mobile}) and [software development](${L.soft}). Then [write to us](${L.contact}) with one week of messages, names removed, and the rule you apply in your head. If a ready-made tool is enough, we will tell you.`,
      ] },
      { heading: 'Frequently asked questions', faq: [
        { q: 'Is there a free personal trainer app?', a: `Yes, there are many for training alone, and some are well made. Ready-made tools exist for coaches too. Try them first. You build your own when the method, the follow-up, Arabic, privacy or the team fit into none of them.` },
        { q: 'Can a personal trainer app handle nutrition?', a: `Yes, for habits, simple meals and the rhythm of Ramadan, as the coach decides. It gives no diet for an illness, a pregnancy or an eating disorder. In those cases, the screen sends the person to a doctor.` },
        { q: 'Will AI replace the personal trainer?', a: `No. It can turn a voice into a log line, prepare a draft week, find an exercise or flag a silence. It must not decide about a pain, make a diagnosis or set calories on its own. The coach confirms, and the screen shows who decided.` },
        { q: 'Does the app work without a connection?', a: `Yes, if it is built for that. The session is loaded beforehand, each set is written on the phone, then sent later, without being counted twice. One limit only: whatever was not sent before a phone dies for good is lost.` },
        { q: 'Do I need both an iPhone app and an Android app?', a: `Yes, because your clients have both. Flutter or React Native let you make them from a single code base, with a few parts written separately for the watch or the rest timer on the locked screen. The coach also uses a website, which is handier for writing programmes.` },
        { q: 'How do I take payment for online coaching in Algeria?', a: `On your website, by CIB or Edahabia card, with packages and automatic reminders. Inside an app, Apple and Google have their own rules: they distinguish digital content, a live one-to-one session and a session at the gym. Read them again before launch.` },
        { q: 'Are women’s photos and data protected?', a: `They are, if it is decided from the start: no compulsory photo, photos kept out of the phone’s gallery, the choice of being followed by a woman, limited access checked on the server, real deletion. Ask to see each of these points in a demonstration.` },
        { q: 'Can a smartwatch be connected?', a: `Yes, through HealthKit on iPhone and Health Connect on Android, permission by permission. Read only what helps, walking for example. The app must work entirely without a watch, and never mistake missing data for missing effort.` },
        { q: 'Can the app be in Arabic and French?', a: `Yes, and it is better to plan it from the first screen. Exercise names, instructions and reminders exist in both languages. In Arabic, the screen reads from right to left, and “40 kg” has to stay readable at a glance.` },
        { q: 'How do I build an app for finding a personal trainer?', a: `That is another product: a matching platform, with checked profiles, availability and bookings. The difficulty is having enough coaches in one city before opening the next. Session follow-up can be added afterwards.` },
        { q: 'How do I move my clients from WhatsApp and Excel to an app?', a: `In small groups, at the start of a new block and not in the middle. You import the people, the current programme and the latest loads. Old conversations stay where they are. Keep WhatsApp for saying hello, but sessions are logged only in the app.` },
        { q: 'An app for one coach or for several?', a: `Start with your own, but separate the data per coach from the beginning. Renting it to others makes it a SaaS: accounts, colours, subscriptions, support, and rules that each coach writes. It is a second project, to launch once the first is used every day.` },
      ] },
    ],
    pullQuotes: [
      { after: 3, text: 'Nobody leaves a coach with a complaint. They simply stop writing.' },
      { after: 7, text: 'The app proposes. You confirm. A pain stops the calculation.' },
      { after: 12, text: 'Modesty is a function of the product, not a box in the settings.' },
    ],
    cta: { eyebrow: 'One coach, six people, one block', title: 'Which of your clients has written nothing for seven days?', body: 'If the answer takes more than a minute, send us one week of messages, names removed. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. Written scope before starting, a demo every two weeks, code and accounts in your name.' },
    related: { label: 'Read next', items: [
      { href: L.salle, kind: 'Gym', name: 'Gym app: subscription, access, renewal' },
      { href: L.club, kind: 'Club', name: 'Sports club software: teams, call-ups, matches' },
      { href: L.kine, kind: 'Physiotherapy', name: 'Physio software: prescribed sessions, exercises at home' },
      { href: L.horsligne, kind: 'Mobile', name: 'Offline app: synchronisation explained' },
      { href: L.chat, kind: 'Messages', name: 'Building a chat app' },
      { href: L.saas, kind: 'SaaS', name: 'Fifteen SaaS ideas, and how to test them' },
    ] },
  },
  ar: {
    kind: 'التدريب الشخصي · برنامج ومتابعة وفريق · الجزائر · 2027',
    title: 'تطبيق مدرب شخصي في الجزائر (2027): إنشاء تطبيق تدريب عن بُعد تُحضّر فيه كل جلسة الجلسة التالية',
    dek: 'فيديوهات التمارين في كل مكان. ما يضيع هو الجواب: هل أُنجزت الجلسة، وهل كانت صعبة، وأين الألم، ومن الذي سكت؟ هنا نشرح متى يستحق تطبيق المدرب الشخصي أن يُبنى، ومتى يكفي جدول، وكيف يُنجز العمل.',
    publishedAt: 'ديسمبر 2026', readTime: '25 دقيقة قراءة', author: 'Symloop', about: ['تطبيق مدرب شخصي', 'تطبيق رياضي', 'تطبيق تمارين رياضية', 'برنامج مدرب شخصي', 'تطوير تطبيق رياضي', 'التدريب عن بُعد', 'تطبيق كمال أجسام', 'إنشاء تطبيق لياقة', 'مدرب رياضي في الجزائر', 'التغذية والرياضة'],
    intro: [
      `**تطبيق مدرب شخصي يستحق أن يُبنى حين يحوّل كل جلسة إلى سطر واحد تستطيعون قراءته، ويحوّل 34 شخصاً تتابعونهم إلى 5 تتصلون بهم هذا الصباح.** أما الباقي، من فيديوهات ومؤقّتات ورسوم بيانية جميلة، فهو موجود في كل مكان. هذه هي فكرة الصفحة كلها.`,
      `ربما أنتم مدرب أو مدربة، وحدكم أو في فريق صغير، في الجزائر أو في الخارج مع زبائن هنا، ورسائلكم تفيض. أو لديكم فكرة تطبيق رياضي. أو تديرون قاعة رياضة، أو عيادة علاج طبيعي، أو مركز تحضير بدني، أو شركة تريد أن يتحرّك موظفوها. هذه الصفحة لكم جميعاً.`,
      `**إن كنتم تبحثون فقط عن تطبيق تمارين رياضية مجاني، فلن تفيدكم هذه الصفحة:** فهي تشرح كيف يُبنى لكم تطبيق. والمثال الآتي مركّب: المدرب والأشخاص الـ34 وجلساتهم مخترعون من أجل الحساب. أما الصفحات الرسمية المذكورة فقُرئت في ديسمبر 2026.`,
    ],
    sections: [
      { heading: 'الاثنين، السابعة صباحاً: 61 رسالة، والمهمة فيها هي الرسالة رقم 43', body: [
        `تتابعون 34 شخصاً عن بُعد. لكل واحد ثلاث جلسات مبرمجة في الأسبوع: 34 × 3 = 102. صباح الاثنين تفتحون واتساب. 61 رسالة. إبهام مرفوع، وسؤالان عن المواعيد، وفيديو بلا شرح، و«تمّ» لا يُعرف عمّا تتحدث.`,
        `وفي الوسط توجد الزبونة رقم 19. الاثنين الماضي كانت لديها ثلاث مجموعات من ثمانية تكرارات قرفصاء بحمل 40 كغ. أنجزت 8، ثم 8، ثم 6، وكتبت «صعب». لم يُجبها أحد. فأعادت الخميس الشيء نفسه بالحمل نفسه: 8، 8، 6. ثم أضافت ثلاث كلمات: «الركبة، الجهة اليسرى». إنها الرسالة رقم 43 من 61.`,
        `ويوم السبت لم تسجّل شيئاً. وقرأتم رسالتها يوم الاثنين، بين إبهام مرفوع وصورة طبق. **لا أحد يترك مدرباً بشكوى. يتوقف الناس عن الكتابة فحسب.**`,
        `لا تنقصكم الجدية. ينقصكم مكان يصل إليه الجواب مرتّباً. الجدول يحفظ الخطة. وواتساب يحفظ المحادثة. ولا شيء يحفظ الصلة بينهما: ما كان مبرمجاً، وما أُنجز، وما يجب أن يتغيّر.`,
      ] },
      { heading: 'شاشة الاثنين: 34 مساراً، و5 تُفتح', body: [
        `تخيّلوا مضماراً من الأعلى. مسار لكل شخص. وأثر قدم لكل جلسة مسجّلة. ينتهي الأسبوع بعدد 78 جلسة مسجّلة من 102، و24 بلا أثر.`,
        `قراءة 34 مساراً تأخذ الصباح كله. لذلك تكتبون قواعدكم، والشاشة تفرز. **ضعوا العلامة على القواعد أو أزيلوها، وانظروا أي المسارات تضيء.**`,
      ], visual: 'couloirs', after: [
        `مع القواعد الأربع تكون الإشارات 3 + 1 + 2 + 2 = 8. لكن بعض الأشخاص تُشير إليهم قاعدتان: 8 − 3 = 5. **خمسة مسارات: 7 و12 و19 و28 و31.** الزبونة رقم 19 في القائمة لسببين: الألم والتكرارات الناقصة. لم تعد الرسالة رقم 43. إنها في الأسطر الخمسة الأولى.`,
        `ولاحظوا أيضاً ما لا تفعله الشاشة. لا تعطي أحداً علامة، ولا ترتّب «الجيدين» و«السيئين». إنها تجيب عن سؤال واحد: مع من يجب أن أتحدث الآن؟ وتقول السبب في ثلاث كلمات بجانب الاسم.`,
        `القواعد قواعدكم. مدربة تتابع مبتدئات قد تريد إشارة منذ أول جلسة ضائعة. ومحضّر بدني سيريد رؤية الأحمال. **وإن كتبت الشركة التي تبني التطبيق القواعد بدلاً منكم، فأنتم تشترون طريقتها، لا طريقتكم.**`,
      ] },
      { heading: 'ما هو تطبيق التدريب الرياضي؟ أربعة منتجات تحت كلمة واحدة', body: [
        `**تطبيق التدريب الرياضي يعطي الشخص الجلسة المختارة له، ويجمع ما حدث فعلاً، ويساعد مدربه على تقرير الجلسة التالية.** ومن دون الجزء الثالث، ليس سوى برنامج بالفيديو.`,
        `ومع ذلك تدلّ الكلمة نفسها على أربعة منتجات. **قولوا من أنتم، واتبعوا مساركم.**`,
      ], visual: 'virage', after: [
        `**الأول** يعطي الشيء نفسه للجميع. توجد منه تطبيقات كثيرة، بعضها مجاني ومتقن. وبناء واحد إضافي يحتاج إلى سبب حقيقي. **الثاني** هو تطبيق المدرب الشخصي، باسم المدرب وبطريقته: وهو موضوع هذه الصفحة. **الثالث** يساعد على إيجاد مدرب قرب البيت. إنه [منصة ربط](${L.relation})، ومشكلته أن يتوفّر عدد كافٍ من المدربين في كل مدينة. **الرابع** يدير الاشتراكات والباب: انظروا [تطبيق قاعة الرياضة](${L.salle}).`,
        `وإن كنتم تديرون فرقاً واستدعاءات ومباريات، فذلك شيء آخر أيضاً: [برنامج النادي الرياضي](${L.club}). اختاروا مساراً واحداً للبداية. فالمشاريع التي تستهدف الأربعة معاً نادراً ما تُنهي واحداً.`,
      ] },
      { heading: 'متى لا يجب أن تبنوه', body: [
        `الأفضل أن نقولها قبل أول عرض سعر. في هذه الحالات، وفّروا جهدكم.`,
      ], list: [
        `**عشرة أشخاص وجدول يعمل.** تعرفونهم جميعاً، وتجيبون في اليوم نفسه. المشكلة غير موجودة بعد.`,
        `**ليست لديكم طريقة خاصة بكم.** إن كان برنامجكم يشبه كل البرامج، فالتطبيق سيجعله أظهر، لا أفضل.`,
        `**تريدون خصوصاً بيع فيديوهات.** منصة الدروس تؤدي هذا العمل جيداً: انظروا [إنشاء منصة تكوين عبر الإنترنت](${L.formation}).`,
        `**أداة جاهزة تغطي طريقة عملكم.** توجد برامج للمدرب الشخصي بالاشتراك. جرّبوا واحداً مع ثلاثة أشخاص. واكتبوا ما يزعجكم. ستكون هذه القائمة الصفحة الأولى من مشروعكم، أو الدليل على أنكم لا تحتاجون إليه.`,
        `**تتأخرون في الجواب لضيق الوقت، لا لغياب الترتيب.** التطبيق يُظهر من ينتظر. ولا يجيب بدلاً منكم.`,
      ], after: [
        `**اللحظة المناسبة هي حين ترفضون أشخاصاً تستطيعون متابعتهم، أو حين تفقدون بعضهم من دون أن تعرفوا من هم.**`,
      ] },
      { heading: 'الجلسة، على هاتف الشخص الذي تتابعونه', body: [
        `الجو حار، واليدان رطبتان، والهاتف على الأرض. يجب أن يتمّ كل شيء بإبهام واحد وفي ثانيتين. هنا ينجح تطبيق التمارين الرياضية أو يفشل.`,
      ], list: [
        `**تمرين واحد في كل شاشة.** اسمه، وثلاث مجموعات، والحمل. ولا شيء آخر للقراءة.`,
        `**المرة السابقة بجانب اليوم.** «الخميس: 40 كغ، 8، 8، 6.» لا ينبغي لأحد أن يبحث في دفتر عمّا رفعه الأسبوع الماضي.`,
        `**أزرار كبيرة جداً.** «تمّ» للمجموعة كلها. وزائد وناقص للتصحيح. ولا تُفتح لوحة المفاتيح أبداً أثناء الجهد.`,
        `**راحة تتواصل والشاشة مقفلة.** يهتزّ الهاتف في النهاية، حتى بعد مكالمة. التطبيق يحفظ ساعة انتهاء الراحة ولا يعدّ الثواني: وإلا توقّف المؤقّت حالما تنطفئ الشاشة.`,
        `**«الجهاز مشغول.»** زر يقترح بديلين اخترتموهما مسبقاً. ويبقى التمرين المبرمج والتمرين المنجز كلاهما في السجل.`,
        `**يمكن التوقف في الوسط.** يستيقظ الطفل، وتصل الحافلة. تُستأنف الجلسة من حيث توقفت، أو تُغلق بما أُنجز.`,
      ], after: [
        `جرّبوا هذه الشاشة في قاعة حقيقية، واقفين، والمنشفة على الكتف. فالشاشة التي تُعتمد من وراء مكتب لا تثبت شيئاً.`,
      ] },
      { heading: 'القاعة في القبو، والشبكة تبقى في الشارع', body: [
        `قاعات كثيرة تقع تحت الأرض. وبعض الزبونات يتدرّبن في غرفة لا تصلها الشبكة. وإن احتاج التطبيق إلى الإنترنت ليسجّل مجموعة، فسيفشل في اللحظة الوحيدة المهمة.`,
        `القاعدة بسيطة: تُحمَّل الجلسة قبل النزول، وتُكتب كل مجموعة في الهاتف أولاً، ثم يأتي الإرسال حين يمكن. **اختاروا ما يحدث أثناء الجلسة.**`,
      ], visual: 'soussol', after: [
        `في المثال، عدد مجموعات الجلسة 5 × 3 = 15. بلا شبكة، تنطلق المجموعات على السلّم. ينقطع الاتصال، فيُعاد إرسال أربع منها: 15 + 4 = 19 عملية إرسال. ومع ذلك تستلمون 15 مجموعة، والمحسوب مرتين 0. لكل مجموعة رقم فريد يعطيه الهاتف. والخادم يتعرّف على ما وصله من قبل.`,
        `والأمانة تقتضي أن نُظهر الحالة الأخيرة. تنفد البطارية بعد المجموعة التاسعة، وكانت ست قد خرجت. فإن لم يشتغل ذلك الهاتف أبداً، ضاعت ثلاث مجموعات: 9 − 6 = 3. **لا يستطيع أي تطبيق أن يرسل ما لم يخرج قط من هاتف ميت.** والشركة التي تعدكم بغير ذلك لم تفكر في السؤال. ولفهم الآلية، انظروا [التطبيق الذي يعمل دون اتصال ومزامنته](${L.horsligne}).`,
      ] },
      { heading: 'السجل: المبرمج، والمنجز، وثلاث كلمات', body: [
        `السجل هو قلب كل شيء. إن طلب الكثير لم يملأه أحد. وإن طلب القليل لم تعرفوا شيئاً.`,
      ], preOrdered: [
        `**المبرمج مقابل المنجز.** المبرمج: 3 × 8 بحمل 40 كغ. المنجز: 8، 8، 6. وإن أُنجز كل شيء، يكفي زر واحد. لا يُكتب إلا الفرق.`,
        `**الجهد في ثلاث كلمات.** سهل، صعب، صعب جداً. المقاييس من 1 إلى 10 دقيقة على الورق. لكن بعد الجلسة سرعان ما يضغط المرء على 7 من دون تفكير. وإن كانت طريقتكم تقوم على مقياس دقيق، فاحتفظوا به، وتحققوا من أنه يُملأ فعلاً.`,
        `**ملاحظة حرة، أو صوت.** «الركبة، الجهة اليسرى.» ثلاث كلمات تغيّر الأسبوع. ويجب أن يمكن قولها من دون كتابتها.`,
        `**الجلسة التي لم تُنجز، بلمسة واحدة.** لا وقت، مرض، سفر، لا رغبة، ألم. من دون لوم. **غياب مفسَّر أفضل من صمت**، و«لا رغبة» ثلاث مرات متتالية معلومة ثمينة.`,
      ], after: [
        `عندئذ تصبح كل جلسة سطراً: المبرمج، والمنجز، والجهد، والملاحظة. السطر يُقرأ في ثانيتين. أما المحادثة فلا.`,
      ] },
      { heading: 'قاعدة الجلسة التالية: التطبيق يقترح، وأنتم تؤكّدون', body: [
        `أنتم تطبّقون قاعدة في أذهانكم من قبل، عدة مرات في اليوم. اكتبوها مرة واحدة. في المثال: أُنجز كل شيء وكان سهلاً، فنزيد قليلاً؛ أُنجز كل شيء وكان صعباً، فنعيد الحمل نفسه؛ نقصت تكرارات، فننقص قليلاً أو نُبقي الحمل؛ ظهر ألم، فنتوقف ونتحدث.`,
        `**اختاروا جواب الزبونة رقم 19، وانظروا ما الذي يعود إليها.**`,
      ], visual: 'barre', after: [
        `كان عليها أن تنجز 24 تكراراً، فأنجزت 8 + 8 + 6 = 22. وبهذه القاعدة يقترح التطبيق 40 − 2 = 38 كغ. تؤكّدون بلمسة، أو تُبقون 40. ولو كان سهلاً: 40 + 2 = 42. **مساء الاثنين يصلها الجواب. ويوم الخميس لا تعيد الجلسة نفسها في الفراغ.**`,
        `قارنوا الآن بين «8، 8، 6» و«8، 8، 6 مع الركبة». الأرقام نفسها. سطر واحد إضافي، ويتغيّر كل شيء: لا يقترح التطبيق أي حمل. يوقف التمرين ويطلب منكم الاتصال. **لا يجوز أبداً أن يحسب التطبيق حول الألم.** فهو لا يعرف ما هو. وأنتم أيضاً لا تعرفون أحياناً، والجواب الصحيح عندها هو الطبيب.`,
        `هذه القواعد لفهم الآلية، لا للتدرّب بها. أما قاعدتكم فتتعلق بمهنتكم وبالشخص نفسه. ويجب أن يُظهر التطبيق من الذي قرّر، أنتم أم القاعدة، وفي أي تاريخ.`,
      ] },
      { heading: 'البرنامج نموذج، وله نسخ مرقّمة', body: [
        `لديكم برنامج من ثمانية أسابيع تعطونه كثيراً. يتبعه تسعة أشخاص. وفي الأسبوع الخامس تستبدلون تمريناً: نصف القاعات ليس فيها الجهاز.`,
        `في الجدول، تغيّرون الخانة. وفجأة تقول الأسابيع الأربعة الأولى إن الجميع أنجزوا تمريناً لم ينجزه أحد. **حرّكوا أسبوع التغيير.**`,
      ], visual: 'semaines', after: [
        `تسعة أشخاص وثلاث جلسات: 9 × 3 = 27 في الأسبوع، و216 في البرنامج كله. فإن جاء التغيير في الأسبوع الخامس، فالجلسات الماضية التي تحتفظ بالتمرين القديم 27 × 4 = 108، والتي تأخذ الجديد 27 × 4 = 108. والمجموع لا يتحرّك. **وما تُعاد كتابته من الماضي يساوي صفراً دائماً.**`,
        `عملياً، يحفظ تطبيق البرامج الرياضية ثلاثة أشياء منفصلة. النموذج الذي تحسّنونه. والنسخة المعطاة لكل شخص مع رقمها. وما أُنجز فعلاً، ولا أحد يعدّله. وعندها تستطيعون تغيير البرنامج للجميع، أو للزبونة رقم 19 وحدها، من دون خلط. ويسأل التطبيق: «لمن؟ وابتداءً من متى؟»`,
      ] },
      { heading: 'مكتبة التمارين: مكتبتكم، قصيرة وصامتة', body: [
        `الإنترنت مليء بفيديوهات التمارين. ولا واحد منها يقول ما تقولونه أنتم، عند طرف البساط. وهذا هو السبب الوحيد لتصوير فيديوهاتكم.`,
      ], list: [
        `**بضع ثوانٍ تتكرّر.** الحركة كاملة، من الجانب ثم من الأمام. ومن دون مقدمة.`,
        `**من دون صوت.** يتدرّب الناس على موسيقاهم، أو في غرفة ينام فيها أحد. التعليمات مكتوبة.`,
        `**الخطآن الواجب تجنّبهما.** لا عشرة. صورتان عليهما علامة خطأ، مع ثلاث كلمات لكل واحدة.`,
        `**ملفات خفيفة،** مضغوطة بعدة أحجام، وتُنزَّل مع الجلسة حين توجد شبكة.`,
        `**بالعربية والفرنسية.** بالاسم الذي يستعمله زبائنكم فعلاً، لا اسم الكتب وحده: انظروا [تطبيق بالعربية والفرنسية](${L.arabe}).`,
        `**بديل لكل تمرين.** من دون جهاز، ومن دون قضيب، وفي البيت.`,
      ], after: [
        `ابدأوا بالحركات الثلاثين التي تعطونها كل أسبوع. وستأتي البقية. وتحققوا من الحقوق: فالفيديو المأخوذ من مكان آخر ليس لكم، حتى لو شاركه الجميع.`,
      ] },
      { heading: 'الرسالة، مرتبطة بالتمرين الذي تتحدث عنه', body: [
        `«لم أفهم الحركة.» أي حركة؟ ومتى؟ في محادثة واحدة طويلة تلزم ثلاث رسائل لمعرفة ذلك.`,
      ], list: [
        `**كل رسالة تنطلق من مكان.** تحمل اسم التمرين والجلسة والتاريخ. فتجيبون من دون أن تسألوا «أيّها؟».`,
        `**فيديو للحركة يرسله الشخص.** عشر ثوانٍ تصوّرها صديقة، أو هاتف مسنود إلى قارورة. والتطبيق يصغّر الملف قبل إرساله.`,
        `**جواب مرسوم.** توقفون الصورة، وترسمون خطاً على الظهر أو دائرة حول الركبة، وتقولون جملة. هذا ما كنتم ستفعلونه لو كنتم بجانب الشخص.`,
        `**أجوبة تكتبونها كثيراً، جاهزة للتصحيح،** ولا تُرسَل وحدها أبداً.`,
        `**ساعات محدّدة.** يعلن التطبيق متى تجيبون. ومن دون ذلك تكونون قد نقلتم واتساب إلى مكان آخر فحسب.`,
      ], after: [
        `واحتفظوا أيضاً بمحادثة بسيطة لإلقاء التحية. فالعلاقة لا تُستبدل باستمارات. وإن صارت الرسائل مركز منتجكم، فاقرأوا [ما يتطلبه تطبيق المحادثة](${L.chat}).`,
      ] },
      { heading: 'التغذية ورمضان: عادات، وحدّ واضح', body: [
        `كثيرون يبحثون عن تطبيق مدرب شخصي مع التغذية. الطلب مشروع. أما طريقة الجواب عنه فليست كذلك دائماً.`,
      ], list: [
        `**العادات قبل الغرامات.** «كأس ماء عند الاستيقاظ»، «خضار في الغداء». نعم أو لا، مرة في اليوم. فالمواظبة على خانة أسهل من المواظبة على جدول سعرات.`,
        `**أطباق من هنا.** شربة، وكسكس الجمعة، وخبز الدار. فالقائمة المنقولة من بلد آخر لا تساعد أحداً.`,
        `**صورة للطبق إن أراد الشخص،** لا كواجب أبداً، ومن دون علامة.`,
        `**وضع رمضان.** تنتقل الجلسات إلى ما بعد الإفطار أو ما قبل السحور، وتصبح أقصر، كما تقرّرون لكل شخص. وتتغيّر ساعات التذكير وحدها، يوماً بعد يوم، حسب المدينة. وفي آخر الشهر يُستأنف البرنامج من حيث توقف، مع أسبوع عودة تكتبونه أنتم.`,
        `**جلسات غير منجزة من دون لون أحمر.** في هذا الشهر، الأسبوع الأخفّ اختيار وليس فشلاً.`,
      ], after: [
        `**الحدّ: تطبيق التدريب لا يعالج.** لا نظام غذائياً لمرض السكري، أو للحمل، أو لمرض، أو لاضطراب في الأكل. الشاشة تقول ذلك وتوجّه إلى الطبيب. ومتاجر التطبيقات تنتبه لهذا أيضاً: تطلب Google Play من تطبيقات الصحة التي ليست أجهزة طبية [أن تكتب ذلك بوضوح في وصفها](${L.playhealth}). أما إعادة التأهيل الموصوفة فهي مهنة أخرى وأداة أخرى: [برنامج العلاج الطبيعي](${L.kine}).`,
      ] },
      { heading: 'عند كثير من النساء، تُحسم الثقة قبل الجلسة الأولى', body: [
        `امرأة تتردّد. لا بسبب السعر ولا البرنامج. إنها تتساءل من سيرى صورها. والتطبيق المدروس جيداً يجيب قبل أن تطرح السؤال.`,
      ], list: [
        `**أن تتابعها امرأة.** اختيار عند التسجيل، ويُحترم حتى عند التعويض وفي العطل.`,
        `**لا صورة مطلوبة.** المتابعة تعمل كاملة من دونها. ولا تُقترح الكاميرا أصلاً ما لم تفعّلها هي.`,
        `**وإن التقطت صوراً، تبقى داخل التطبيق.** لا في معرض صور الهاتف الذي تراه العائلة كلها، ولا في نسخة احتياطية مشتركة. مخفية افتراضياً، وتُفتح بالرمز أو بالبصمة.`,
        `**الاسم المستعار يكفي،** وصورة الحساب اختيارية.`,
        `**إشعارات متكتّمة.** «جلستكم جاهزة»، ولا شيء آخر على الشاشة المقفلة.`,
        `**لا إعادة استعمال لأي فيديو لها.** ولا تُنشر أي صورة «قبل وبعد» من دون موافقة مكتوبة، تُعطى لهذه الصورة ولهذا الاستعمال، ويمكن سحبها.`,
      ], after: [
        `هذه الاختيارات لا تخدم النساء وحدهن. فكثير من الرجال لن يرسلوا أبداً صورة بصدر عارٍ إلى تطبيق. **الحياء وظيفة من وظائف المنتج، لا خانة في الإعدادات.**`,
      ] },
      { heading: 'بيانات الجسم: اطلبوا القليل، وأظهروا كل شيء، وامحوا فعلاً', body: [
        `الوزن، ومحيط الخصر، والنوم، والإصابات، والدورة الشهرية. كل خانة تُضاف خانة يجب حمايتها. واسألوا أنفسكم كل مرة: أي قرار سأتخذه بها؟`,
      ], preOrdered: [
        `**ما لا يغيّر أي قرار لا يُطلب.** إن كان الوزن لا يعدّل برنامجكم، فاتركوه اختيارياً.`,
        `**صفحة «ما يحفظه التطبيق عنّي».** بكلمات بسيطة، مع التاريخ ومن يستطيع رؤيته.`,
        `**زر للمحو.** تطلب Apple من التطبيقات التي يُنشأ فيها حساب أن تتيح [بدء حذفه من داخل التطبيق](${L.apple}). واذهبوا أبعد: امحوا الصور والملاحظات أيضاً، وأخبروا الشخص حين يتمّ ذلك.`,
        `**الصور محفوظة على حدة،** مشفّرة، ولها صلاحياتها الخاصة. ومن يدير المدفوعات في الفريق لا شأن له بها.`,
        `**لا بيانات صحية من أجل الإعلانات.** وهذه أيضاً [قاعدة من قواعد Apple](${L.apple}) لبيانات الصحة واللياقة.`,
      ], after: [
        `أما الباقي، من كلمات مرور وصلاحيات يُتحقق منها على الخادم ونسخ احتياطية، فيتبع قواعد كل [تطبيق مؤمَّن جيداً](${L.secu}).`,
      ] },
      { heading: 'الساعة والخطوات: نقرأ ما يفيد، ونعيش من دون الباقي', body: [
        `قد تقول الساعة إن المشي دام أربعين دقيقة. ولا تقول هل تحمّلت الركبة. فهي مفيدة إذن، وثانوية.`,
        `على الآيفون، يطلب HealthKit [إذناً لكل نوع من البيانات، ولا يعرف التطبيق هل رُفضت القراءة](${L.hk}). والنتيجة العملية: إن لم تصل أي خطوات، فلا يجوز أن تقول شاشتكم «لم تمشوا». بل تقول «لا بيانات». وعلى أندرويد، يعمل Health Connect هو أيضاً إذناً بإذن. وهو [جزء من النظام منذ أندرويد 14](${L.hc})، ويُثبَّت على حدة في أندرويد 13 وما قبله. ويستطيع الشخص سحب موافقته في أي وقت.`,
      ], list: [
        `**اطلبوا شيئاً واحداً، في اللحظة التي يفيد فيها.** الخطوات حين يتضمن البرنامج المشي. والنوم فقط إن كنتم تستعملونه.`,
        `**التطبيق يعمل كاملاً من دون ساعة.** والإدخال باليد يعطي النتيجة نفسها.`,
        `**لا تحسبوا مرتين.** فالهاتف والساعة يعدّان الخطوات نفسها.`,
        `**أظهروا المصدر:** «الساعة»، «الهاتف»، «إدخال يدوي».`,
      ] },
      { heading: 'الدفع: باقاتكم، والمتاجر، والبطاقة الجزائرية', body: [
        `تبيعون شهراً من المتابعة، أو برنامجاً من ثمانية أسابيع، أو عشر جلسات في القاعة. التطبيق يحسب ما استُهلك، وهو الذي يذكّر، لا أنتم. فمطالبة شخص بالدفع وأنتم تصحّحون حركته أثقل جزء في المهنة.`,
        `ثم تأتي قواعد المتاجر. وهذا ما يُقرأ فيها في ديسمبر 2026. إنها قواعد متاجر، وليست رأياً قانونياً: تتغيّر، وتختلف بين البلدان، ويجب أن تُقرأ من جديد قبل الإطلاق.`,
      ], list: [
        `**محتوى رقمي يُفتح داخل التطبيق،** كبرنامج بالفيديو: تطلب Apple [المرور عبر الشراء داخل التطبيق](${L.apple}). وتذكر Google Play اشتراك اللياقة [ضمن الأمثلة الخاضعة لنظام الدفع الخاص بها](${L.gpolicy}).`,
        `**جلسة مباشرة بين شخصين:** تسمح Apple بوسائل دفع أخرى لخدمة آنية [بين شخصين، وتذكر التدريب الرياضي مثالاً](${L.apple}). وتقول Google الشيء نفسه عن خدمة فردية [بين شخصين، إن لم يكن ممكناً إعادة مشاهدة الجلسة لاحقاً](${L.gfaq}).`,
        `**جلسة مباشرة مع عدة أشخاص:** عند Apple، من شخص إلى بضعة أشخاص أو إلى كثيرين، الشراء داخل التطبيق مطلوب.`,
        `**جلسة حضورية في القاعة:** خدمة تُقدَّم خارج التطبيق. فلا ينطبق عليها الشراء داخل التطبيق.`,
      ], after: [
        `**والحالة الرمادية هي حالتكم بالضبط:** برنامج يُتابَع عن بُعد من دون موعد مباشر. أهو محتوى أم خدمة؟ اطرحوا السؤال على الشركة قبل كتابة شاشة الدفع، واطلبوا جواباً مرفقاً بنص القاعدة. وللقبض ببطاقة CIB أو الذهبية على موقعكم، انظروا [ربط الدفع الإلكتروني](${L.paiement}).`,
      ] },
      { heading: 'عدة مدربين: تسليم العصا من دون فقدان التاريخ', body: [
        `تذهب مدربة في عطلة. فتنتقل زبوناتها الاثنتا عشرة إلى زميلة تعيد كل الأسئلة. وبعضهن لن يعدن.`,
      ], preOrdered: [
        `**يُسلَّم الشخص مع تاريخه.** البرنامج الجاري، وآخر ثمانية أسطر من السجل، والملاحظة عن الركبة. تقرأ المدربة الجديدة صفحة قبل أن تكتب «مرحباً».`,
        `**كل واحد يرى زبائنه.** والمسؤول يرى أرقام الفريق، لا الملاحظات الخاصة بالضرورة. هذا مكتوب، والخادم يتحقق منه.`,
        `**الإعارة ليست نقلاً.** في عطلة من أسبوعين، يُفتح الوصول ثم يُغلق وحده.`,
        `**حين يغادر مدرب الفريق،** تتوقف صلاحياته في اليوم نفسه. ما الذي يبقى، وما الذي يذهب معه، ولمن الطريقة: اتفقوا على ذلك فيما بينكم، كتابةً، قبل البناء. التطبيق سينفّذ قراركم، ولن يتخذه.`,
        `**يُخبَر الشخص الذي تتابعونه،** ويستطيع أن يرفض.`,
      ], after: [
        `وإن كانت جلساتكم تُحجز بالساعة، فقاعدة أخرى تحمي الفريق: [الموعد نفسه لا يُحجز مرتين](${L.creneau}).`,
      ] },
      { heading: 'قاعة وعيادة وشركة: محرّك واحد وثلاثة إعدادات', body: [
        `القلب لا يتغيّر: جلسة، وجواب، وتتمة. وما يتغيّر هو من يحق له أن يرى ماذا.`,
      ], list: [
        `**قاعة الرياضة** تضيف المتابعة بين زيارتين. من لم يعد يأتي يواصل في بيته، وأنتم تعرفون ذلك. اربطوا التطبيق ببرنامج الاشتراكات عندكم، ولا تعيدوا بناءه.`,
        `**مركز التحضير البدني** يتابع مجموعات. برنامج واحد لخمسة عشر شخصاً، وتعديلات فردية، ولوحة لمعرفة من هو جاهز يوم السبت.`,
        `**عيادة العلاج الطبيعي** لها التزامات أخرى. التمارين موصوفة، والملف طبي. فانطلقوا من المهنة، لا من اللياقة.`,
        `**الشركة التي تريد أن يتحرّك موظفوها** عليها أن تضع قاعدة قبل كل شيء: صاحب العمل لا يرى أبداً بيانات شخص بعينه. يرى مجموع الفريق فقط، ولا شيء إن كان الفريق صغيراً جداً. ومن دون ذلك لن يسجّل أحد بصدق.`,
      ] },
      { heading: 'تحديات جماعية من دون إذلال أحد', body: [
        `لوحة الترتيب تحفّز الخمسة الأوائل. وتقول للثلاثين الآخرين إنهم متأخرون. وهؤلاء بالذات هم من قد تخسرونهم.`,
      ], list: [
        `**هدف مشترك.** «المجموعة تمشي ألف كيلومتر هذا الشهر.» وكل واحد يضيف نصيبه، صغيراً أو كبيراً.`,
        `**يقارن المرء نفسه بنفسه.** ثلاث جلسات هذا الأسبوع، واثنتان في الأسبوع الماضي.`,
        `**الدخول اختيار، والخروج بلا تفسير.** ومن دون أن تصل المجموعة رسالة بذلك.`,
        `**لا وزن أبداً، ولا أجساد.** التحدي يخص ما نفعله، لا ما نزنه.`,
        `**التوقف لا يهدم شيئاً.** عدّادات الأيام المتتالية تعاقب على الزكام وعلى الامتحانات. اسمحوا بأيام راحة مبرمجة مسبقاً.`,
      ] },
      { heading: 'الذكاء الاصطناعي: مساعد جيد، وليس المدرب أبداً', body: [
        `تطبيق مدرب شخصي بالذكاء الاصطناعي فكرة مغرية. هذا ما يفيد فعلاً، وهذا هو الخط الذي لا يُتجاوز.`,
      ], list: [
        `**تحويل الصوت إلى سطر.** «أنجزت ثمانية، ثمانية، ستة، كان ثقيلاً، وركبتي اليسرى تشدّ قليلاً.» يقترح الذكاء الاصطناعي سطر السجل. ويتحقق الشخص ويضغط «نعم».`,
        `**تحضير مسودة الأسبوع التالي** انطلاقاً من برامجكم وقواعدكم. تصحّحون وتوقّعون.`,
        `**البحث في مكتبتكم.** «تمرين للأرداف، من دون أدوات، ومن دون ثني الركبة.»`,
        `**ملاحظة صمت غير معتاد.** شخص كان يكتب كثيراً ولم يعد يرسل سوى «حسناً».`,
        `**عدّ التكرارات بالكاميرا: تجربة، لا وعد.** تقدّم Google أداة تحدّد 33 نقطة من الجسم؛ وصفحتها تصفها بأنها نسخة تجريبية، مع [شخص واحد في الصورة ووجه ظاهر](${L.pose})، وصفحة أخرى تبيّن [كيف يُستخرج منها عدّاد للتكرارات](${L.poseclass}). جرّبوها في قاعتكم مساءً، مع مرآة وشخص يمرّ في الخلف.`,
      ], after: [
        `**ما لا يفعله: أن يقرّر أي شيء بشأن ألم، أو يضع تشخيصاً، أو يحدّد وحده هدفاً من السعرات، أو يجيب منتحلاً شخصيتكم.** حين تتضمن الملاحظة ألماً، يسكت الذكاء الاصطناعي ويناديكم. ولإضافة هذه الوظائف من دون إعادة كل شيء، انظروا [إدخال الذكاء الاصطناعي في تطبيق](${L.iaapp}) و[عملنا في الذكاء الاصطناعي](${L.ai}).`,
      ] },
      { heading: 'أربعة أرقام تقول هل ينجح الأمر', body: [
        `انسوا عدد التنزيلات والوقت الذي يُقضى داخل التطبيق. فالجلسة الجيدة تجري والهاتف موضوع جانباً.`,
      ], preOrdered: [
        `**الجلسات المسجّلة من الجلسات المبرمجة.** في المثال: 78 من 102. واحسبوا هذا الرقم قبل التطبيق أيضاً، ولو باليد، وإلا فلن تجدوا ما تقارنون به.`,
        `**الصامتون منذ 7 أيام.** هنا: 2 من 34. وهذا هو الرقم الذي ينذر بالمغادرة.`,
        `**الأجوبة التي تصل قبل الجلسة التالية.** هذا وعدكم. فقيسوه على أنفسكم، لا عليهم.`,
        `**التجديد.** من يواصل بعد البرنامج الأول، ومن أي نوع من البرامج.`,
      ], after: [
        `اكتبوا قبل البداية النتيجة التي تجعلكم تواصلون، والنتيجة التي تجعلكم تتوقفون. **وإن لم يتحرّك الرقم الأول بعد برنامج واحد، فإضافة الوظائف لن تغيّر شيئاً.** اذهبوا وشاهدوا جلسة في قاعة حقيقية.`,
      ] },
      { heading: 'لكم وحدكم، أم لكل المدربين؟', body: [
        `تأتي الفكرة بسرعة: «إن كان يفيدني، فسيفيد غيري.» هذا ممكن، وهو منتج آخر. إنه SaaS، أي برنامج يُؤجَّر لمدربين كثيرين.`,
      ], list: [
        `**بيانات كل مدرب معزولة،** ويمكن إثبات ذلك: مدرب يعرف العنوان الدقيق لملف عند جاره يتلقى رفضاً.`,
        `**اسمهم وألوانهم وطريقتهم.** تصبح قاعدتكم للجلسة التالية قاعدة يكتبها كل واحد.`,
        `**التسجيل والتجربة والاشتراك والمساعدة.** سيراسلكم يوم الجمعة مدربون لا تعرفونهم.`,
        `**تطبيق واحد في المتاجر أم عدة تطبيقات؟** التطبيق المشترك أسهل في التحديث. أما تطبيق باسم كل مدرب فيتطلب عملاً أكثر بكثير مع كل نسخة.`,
        `**أنتم تبيعون لمنافسيكم.** وسيريد بعضهم أن يعرف ماذا ترون من زبائنه. ويجب أن يكون الجواب: لا شيء.`,
      ], after: [
        `**ابدأوا بأنفسكم.** لكن قولوها منذ اليوم الأول: فصل البيانات حسب المدرب يُخطَّط له مبكراً ويصعب تداركه لاحقاً. انظروا [منصة SaaS بزبائن معزولين جيداً](${L.multi}) و[خمس عشرة فكرة SaaS وكيف تُختبر](${L.saas}).`,
      ] },
      { heading: 'البناء: مدرب، وستة أشخاص، وبرنامج بلا واتساب', body: [
        `تطوير تطبيق رياضي لا يبدأ بشعار. يبدأ بستة أشخاص يقبلون التجربة.`,
      ], preOrdered: [
        `**الدليل الأول.** مدرب، وستة أشخاص، وأسبوعان من التدريب بلا واتساب. شاشة جلسة، وسجل، وقائمة لكم. الدليل: الجلسات المسجّلة، وعدد المرات التي كتب فيها أحد في مكان آخر رغم ذلك.`,
        `**القبو.** الدليل: جلسة كاملة بلا شبكة، وهاتف يُعاد تشغيله في الوسط، ولا مجموعة محسوبة مرتين.`,
        `**قواعدكم.** الدليل: تأخذون عشرين سطراً حقيقياً، فيكون اقتراح التطبيق هو ما كنتم ستكتبونه، أو تعرفون لماذا ليس كذلك.`,
        `**شاشة الاثنين.** الدليل: في الصباح تفتحون الأشخاص المناسبين من دون تمرير القائمة.`,
        `**البرنامج ونسخه.** الدليل: تمرين تغيّر في الأسبوع الخامس، والأسابيع الأربعة الأولى سليمة.`,
        `**ينتقل الجميع.** الدليل: زبائنكم الحاليون في التطبيق مع برنامجهم الجاري. ولاسترجاع جداولكم، انظروا [نقل بيانات Excel](${L.excel}).`,
        `**المدفوعات، ثم المدربون الآخرون،** ثم الذكاء الاصطناعي. بهذا الترتيب.`,
      ], after: [
        `**إن فشل الدليل الأول، تكونون قد خسرتم شاشة واحدة.** ولهذا بالضبط وُجد.`,
      ] },
      { heading: 'التقنيات، بكلمات بسيطة', body: [
        `لستم مضطرين إلى الاختيار وحدكم. لكن عليكم أن تفهموا الجواب الذي سيُعطى لكم.`,
      ], list: [
        `**تطبيق هاتف للأشخاص الذين تتابعونهم.** يعطي Flutter أو React Native نسختي آيفون وأندرويد من شيفرة واحدة. ولهذا النوع من الشاشات، هو غالباً الاختيار المعقول: [كيف نختار](${L.flutter}).`,
        `**جزء أصلي حين يلزم.** الراحة على الشاشة المقفلة، والساعة، وبيانات الصحة في الهاتف. انظروا [إنشاء تطبيق آيفون](${L.iphone}).`,
        `**موقع لكم أنتم.** برنامج من ثمانية أسابيع يُكتب بلوحة مفاتيح وعلى شاشة كبيرة. أما شاشة الاثنين فيجب أن تتّسع لها اليد أيضاً.`,
        `**خادم** يحفظ التاريخ، ويتحقق من الصلاحيات، ويضغط الفيديوهات.`,
        `**إشعارات موزونة.** إشعار واحد لكل جلسة، في الساعة المختارة. وكل ما هو مستعجل يمرّ عبركم: [أي قناة لأي رسالة](${L.notif}).`,
      ] },
      { heading: 'لمن يهتم بالمعلوماتية عندكم', body: [
        `سبع نصائح تنقلونها إليه. وهي تجنّبكم معظم المفاجآت السيئة.`,
      ], list: [
        `**قاعدة بيانات محلية في الهاتف تُكتب أولاً.** الشاشة تقرأ القاعدة، لا الشبكة. والإرسال عمل يجري في الخلفية.`,
        `**سجل مجموعات لا يُعدَّل.** التصحيح سطر جديد يلغي القديم. فتعرفون دائماً ماذا سُجّل ومتى.`,
        `**معرّف ينشئه الهاتف لكل مجموعة.** يقبل الخادم الإرسال نفسه عشر مرات ولا يحتفظ إلا بواحد.`,
        `**البرنامج مرقّم، وكل جلسة منجزة تحفظ رقم نسختها.** لا مجرد رابط إلى «البرنامج».`,
        `**الصلاحيات يُتحقق منها على الخادم عند كل قراءة.** فإخفاء زر لا يحمي شيئاً. جرّبوا بحساب مدرب آخر.`,
        `**الفيديو يُصغَّر في الهاتف، ويُرسَل على أجزاء، ويُستأنف بعد الانقطاع.** وروابط المشاهدة تنتهي صلاحيتها.`,
        `**الساعة تُسجَّل مرتين:** ساعة الهاتف عند المجموعة، وساعة الخادم عند الاستلام. فزبون في ليون ومدرب في وهران لا يعيشان دائماً في الساعة نفسها.`,
      ] },
      { heading: 'صفحة واحدة ترسلونها إلى أي شركة', body: [
        `انسخوا، وأكملوا، وأرسلوا الصفحة نفسها إلى كل شركة. صفحة واحدة تكفي للحصول على أجوبة قابلة للمقارنة.`,
      ], preOrdered: [
        `**من تتابعون، وكم عددهم:** اليوم، وبعد سنة إن سار كل شيء جيداً.`,
        `**ما الذي تخسرونه:** أجوبة، وزبائن صامتون، وساعات يوم الاثنين.`,
        `**أسبوع حقيقي من دون أسماء.** البرنامج المبرمج وما أجاب به الناس، كما هو.`,
        `**قاعدتكم للجلسة التالية،** في خمسة أسطر.`,
        `**قواعد الفرز عندكم:** ما الذي يجب أن يظهر أولاً.`,
        `**مكان الجلسات:** قاعة، أو بيت، أو في الخارج، بشبكة أو من دونها.`,
        `**اللغات، ووضع رمضان** كما تريدونه.`,
        `**ما هو خاص:** الصور والقياسات، ومن يحق له أن يرى ماذا.`,
        `**كيف تقبضون،** وماذا تبيعون بالضبط.`,
        `**أنتم وحدكم، أم فريق، أم مدربون آخرون لاحقاً.**`,
        `**الدليل الأول المطلوب:** مدرب، وستة أشخاص، وبرنامج بلا واتساب.`,
      ], after: [
        `ولمقارنة ثلاثة عروض سعر سطراً بسطر بعد ذلك، انظروا [دفتر شروط التطبيق](${L.cahier}).`,
      ] },
      { heading: 'أفضل الشركات لإنشاء تطبيق مدرب شخصي في الجزائر', body: [
        `لا نرتّب أحداً، ونقولها بوضوح: **لم نتحقق أي هذه الشركات سبق أن بنت تطبيقاً للتدريب الرياضي.** هذه القوائم تذكر مصادرها. وهي تعطيكم أسماء تتصلون بها. وعليكم أنتم طلب العرض التجريبي.`,
      ], list: [
        `**لتطبيق أندرويد وآيفون:** [شركات تطوير التطبيقات](${L.topApp}).`,
        `**لأداة تُبنى حول طريقتكم:** [تطوير البرمجيات حسب الطلب](${L.surMesure}).`,
        `**لإدارة قاعة بأداة موجودة:** [برامج قاعات الرياضة](${L.salleList}).`,
        `**للصوت أو البحث أو المسودات:** [شركات الذكاء الاصطناعي](${L.iaList}).`,
        `**لمنتج يُؤجَّر لمدربين آخرين:** [تطوير منصات SaaS](${L.saasList}).`,
      ], after: [
        `اطرحوا هذه الأسئلة السبعة على كل شركة، ومنها شركتنا.`,
      ], ordered: [
        `**«اقطعوا الشبكة، وسجّلوا جلسة أمامي.»**`,
        `**«أرسل المجموعة نفسها مرتين. كم واحدة ترون؟»**`,
        `**«أغيّر تمريناً في الأسبوع الخامس. ماذا تقول الأسابيع الأربعة الأولى؟»**`,
        `**«أين كُتبت قاعدتي، وهل أستطيع تغييرها من دونكم؟»**`,
        `**«أين تذهب الصور، ومن يستطيع فتحها؟»** حتى داخل فريقكم.`,
        `**«حسب قواعد المتاجر، كيف سيُدفع ثمن ما أبيعه؟»**`,
        `**«في حالتي، ما الذي يكون أبسط من البناء؟»** واحذروا إن كان الجواب «لا شيء».`,
      ] },
      { heading: 'Symloop: نبدأ بأسبوع حقيقي', body: [
        `Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. تبني برمجيات حسب الطلب، وتطبيقات iOS وأندرويد، ومنصات ويب، ومنصات SaaS، وأنظمة ذكاء اصطناعي.`,
        `هذا ما تحصلون عليه.`,
      ], list: [
        `**نطاق مكتوب قبل البدء:** قاعدتكم، وإشارات الاثنين، وما هو خاص، وما يحدث بلا شبكة.`,
        `**عرض تجريبي كل أسبوعين.** اطلبوه على هاتف، وبجلسة حقيقية.`,
        `**الشيفرة والحسابات باسمكم.** أما فيديوهاتكم وبرامجكم فاطلبوا كتابة القاعدة نفسها في النطاق.`,
        `**ذكاء اصطناعي خاص عند الحاجة،** على خوادمكم أو في أوروبا.`,
        `**تقييم 5.0 على Clutch،** تقرؤونه بأنفسكم.`,
      ], after: [
        `انظروا عملنا في [تطبيقات الهاتف](${L.mobile}) و[تطوير البرمجيات](${L.soft}). ثم [راسلونا](${L.contact}) بأسبوع من الرسائل من دون الأسماء، وبالقاعدة التي تطبّقونها في أذهانكم. وإن كانت أداة جاهزة تكفي، فسنقول لكم ذلك.`,
      ] },
      { heading: 'أسئلة متكررة', faq: [
        { q: 'هل يوجد تطبيق مدرب شخصي مجاني؟', a: `نعم، توجد تطبيقات كثيرة للتدرّب الفردي، وبعضها متقن. وتوجد أدوات جاهزة للمدربين أيضاً. جرّبوها أولاً. ويُبنى تطبيق خاص حين لا تتّسع أي أداة للطريقة أو المتابعة أو العربية أو الخصوصية أو الفريق.` },
        { q: 'هل يستطيع تطبيق المدرب الشخصي إدارة التغذية؟', a: `نعم، للعادات والأطباق البسيطة وإيقاع رمضان، كما يقرّر المدرب. ولا يعطي نظاماً غذائياً لمرض أو حمل أو اضطراب في الأكل. ففي هذه الحالات توجّه الشاشة إلى الطبيب.` },
        { q: 'هل سيعوّض الذكاء الاصطناعي المدرب الشخصي؟', a: `لا. يستطيع أن يحوّل الصوت إلى سطر في السجل، وأن يحضّر مسودة أسبوع، وأن يجد تمريناً أو يشير إلى صمت. ولا يجوز أن يقرّر بشأن ألم، أو يضع تشخيصاً، أو يحدّد السعرات وحده. المدرب يؤكّد، والشاشة تُظهر من قرّر.` },
        { q: 'هل يعمل التطبيق من دون اتصال؟', a: `نعم، إن بُني لذلك. تُحمَّل الجلسة مسبقاً، وتُكتب كل مجموعة في الهاتف، ثم تُرسَل لاحقاً من دون أن تُحسب مرتين. والحدّ الوحيد: ما لم يُرسَل قبل أن يتعطّل الهاتف نهائياً يضيع.` },
        { q: 'هل يلزم تطبيق للآيفون وآخر لأندرويد؟', a: `نعم، لأن زبائنكم يستعملون الاثنين. ويسمح Flutter أو React Native ببنائهما من شيفرة واحدة، مع أجزاء تُكتب على حدة للساعة أو للراحة على الشاشة المقفلة. ويستعمل المدرب موقعاً أيضاً، وهو أسهل لكتابة البرامج.` },
        { q: 'كيف أقبض ثمن التدريب عن بُعد في الجزائر؟', a: `على موقعكم، ببطاقة CIB أو الذهبية، مع باقات وتذكير تلقائي. أما داخل التطبيق فلكل من Apple وGoogle قواعدها: وهي تميّز بين محتوى رقمي، وجلسة مباشرة بين شخصين، وجلسة في القاعة. اقرأوها من جديد قبل الإطلاق.` },
        { q: 'هل صور النساء وبياناتهن محمية؟', a: `نعم، إن قُرّر ذلك منذ البداية: لا صورة إجبارية، وصور محفوظة خارج معرض الهاتف، واختيار أن تتابعها امرأة، وصلاحيات محدودة يُتحقق منها على الخادم، وحذف فعلي. اطلبوا رؤية كل نقطة منها في عرض تجريبي.` },
        { q: 'هل يمكن ربط ساعة ذكية؟', a: `نعم، عبر HealthKit على الآيفون وHealth Connect على أندرويد، إذناً بإذن. اقرأوا ما يفيد فقط، كالمشي. ويجب أن يعمل التطبيق كاملاً من دون ساعة، وألا يعتبر غياب البيانات غياباً للجهد.` },
        { q: 'هل يمكن أن يكون التطبيق بالعربية والفرنسية؟', a: `نعم، والأفضل التخطيط لذلك منذ الشاشة الأولى. فأسماء التمارين والتعليمات والتذكيرات موجودة باللغتين. وبالعربية تُقرأ الشاشة من اليمين إلى اليسار، ويجب أن يبقى «40 كغ» مقروءاً بنظرة واحدة.` },
        { q: 'كيف يُنشأ تطبيق لإيجاد مدرب شخصي؟', a: `هذا منتج آخر: منصة ربط فيها ملفات متحقَّق منها، وأوقات متاحة، وحجوزات. والصعوبة هي توفير عدد كافٍ من المدربين في مدينة قبل فتح التالية. ويمكن إضافة متابعة الجلسات بعد ذلك.` },
        { q: 'كيف أنقل زبائني من واتساب وExcel إلى تطبيق؟', a: `على مجموعات صغيرة، في بداية برنامج جديد لا في وسطه. نستورد الأشخاص والبرنامج الجاري وآخر الأحمال. وتبقى المحادثات القديمة في مكانها. احتفظوا بواتساب للتحية، لكن الجلسات لا تُسجَّل إلا في التطبيق.` },
        { q: 'تطبيق لمدرب واحد أم لعدة مدربين؟', a: `ابدأوا بتطبيقكم، لكن افصلوا البيانات حسب المدرب منذ البداية. فتأجيره لآخرين يجعله منصة SaaS: حسابات وألوان واشتراكات ومساعدة، وقواعد يكتبها كل مدرب. إنه مشروع ثانٍ، يُطلق حين يُستعمل الأول كل يوم.` },
      ] },
    ],
    pullQuotes: [
      { after: 3, text: 'لا أحد يترك مدرباً بشكوى. يتوقف الناس عن الكتابة فحسب.' },
      { after: 7, text: 'التطبيق يقترح. وأنتم تؤكّدون. والألم يوقف الحساب.' },
      { after: 12, text: 'الحياء وظيفة من وظائف المنتج، لا خانة في الإعدادات.' },
    ],
    cta: { eyebrow: 'مدرب، وستة أشخاص، وبرنامج واحد', title: 'من مِن زبائنكم لم يكتب شيئاً منذ سبعة أيام؟', body: 'إن احتاج الجواب إلى أكثر من دقيقة، فأرسلوا إلينا أسبوعاً من الرسائل من دون الأسماء. Symloop، شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. نطاق مكتوب قبل البدء، وعرض تجريبي كل أسبوعين، والشيفرة والحسابات باسمكم.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.salle, kind: 'قاعة رياضة', name: 'تطبيق قاعة رياضة: الاشتراك والدخول والتجديد' },
      { href: L.club, kind: 'نادٍ', name: 'برنامج النادي الرياضي: الفرق والاستدعاءات والمباريات' },
      { href: L.kine, kind: 'علاج طبيعي', name: 'برنامج العلاج الطبيعي: جلسات موصوفة وتمارين في البيت' },
      { href: L.horsligne, kind: 'هاتف', name: 'التطبيق الذي يعمل دون اتصال: شرح المزامنة' },
      { href: L.chat, kind: 'رسائل', name: 'إنشاء تطبيق محادثة' },
      { href: L.saas, kind: 'SaaS', name: 'خمس عشرة فكرة SaaS، وكيف تُختبر' },
    ] },
  },
};

const KEYWORDS = "application coach sportif, application coach sportif algérie, application coaching sportif, application pour coach sportif, logiciel coach sportif, application programme sportif, application coach sportif et nutrition, application coach sportif IA, application musculation, application coach sportif gratuite, créer une application de coaching sportif, créer une application de sport, créer une application fitness, développement application fitness, coaching sportif à distance, coaching en ligne algérie, coach sportif algérie, application préparation physique, application suivi de séance, carnet d'entraînement, application trouver un coach sportif, application coach sportif femme, application sport Ramadan, HealthKit, Health Connect, meilleure entreprise application coaching sportif algérie, personal trainer app, personal trainer app Algeria, fitness app development, online coaching app, personal training software, workout app, workout programme app, build a fitness app, AI personal trainer app, تطبيق مدرب شخصي, تطبيق مدرب شخصي في الجزائر, تطبيق رياضي, تطبيق تمارين رياضية, برنامج مدرب شخصي, تطوير تطبيق رياضي, إنشاء تطبيق رياضي, تطبيق لياقة بدنية, تطبيق كمال أجسام, تدريب شخصي عن بعد, مدرب شخصي بالذكاء الاصطناعي, أفضل شركة لإنشاء تطبيق رياضي في الجزائر";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}

export async function getStaticProps({ locale }) {
  return { props: { ...(await serverSideTranslations(locale, ['common'])) } };
}
