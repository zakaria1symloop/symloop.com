import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/creer-un-quiz-en-ligne-algerie-2027-application-quiz-entreprise-salle-en-direct-jeu-concours.mjs';

const SLUG = 'creer-un-quiz-en-ligne-algerie-2027-application-quiz-entreprise-salle-en-direct-jeu-concours';
const FIGURES = ['envol', 'horloge', 'poteaux', 'quatre', 'parfaits'];
const DATE = '2026-12-26';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  sm: '/developpement-logiciel-sur-mesure-algerie/',
  apps: '/top-entreprises-developpement-application-algerie/',
  sites: '/top-agences-creation-site-web-algerie/',
  saasList: '/developpement-saas-algerie/',
  jeux: '/jeux-video-algeriens/',
  examen: '/blog/plateforme-d-examen-en-ligne-algerie-2027-creer-un-examen-en-ligne-banque-de-questions-correction/',
  jeu: '/blog/creer-un-jeu-mobile-algerie-2027-prototype-moteur-niveaux-scores-triche-tests-lancement-stores/',
  formation: '/blog/comment-creer-une-plateforme-de-formation-en-ligne-algerie-2027-e-learning-paiement-acces-videos-protegees-quiz-certificat-suivi-des-eleves/',
  evenement: '/blog/logiciel-gestion-evenement-algerie-2027-inscriptions-badges-check-in-salon-congres-conference/',
  vote: '/blog/application-de-vote-en-ligne-algerie-2027-creer-plateforme-vote-sondage-entreprise-association/',
  satisfaction: '/blog/comment-mesurer-la-satisfaction-client-en-algerie-2027-une-question-apres-chaque-prestation-score-de-recommandation-rappel-sous-48-h-causes/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  roles: '/blog/roles-droits-journal-d-audit-application-algerie-2027-qui-voit-quoi-qui-modifie-quoi-qui-a-change-ce-prix-acces-par-agence-approbations/',
  heberger: '/blog/heberger-application-algerie-ou-europe-2027-ou-mettre-serveurs-et-donnees-latence-paiement-sauvegardes-reprise-montage-mixte/',
  multi: '/blog/construire-saas-multi-tenant-algerie-2027-isolation-clients-base-partagee-rls-plans-abonnement-mises-a-jour/',
  agent: '/blog/creer-un-agent-ia-algerie-2027-fiche-de-poste-outils-droits-tests-claude-chatgpt-copilot-n8n/',
  bilingue: '/blog/application-en-arabe-et-en-francais-algerie-2027-droite-a-gauche-chiffres-dates-polices-traductions-darija-ce-qu-on-construit/',
  cahier: '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/',
  affichage: '/blog/logiciel-affichage-dynamique-algerie-2027-ecrans-magasin-restaurant-entreprise-panneau-led/',
  choisir: '/blog/entreprise-developpement-logiciel-algerie-2027-sur-mesure-ou-logiciel-existant-comment-choisir/',
  // public pages, read in December 2026
  forms: 'https://support.google.com/docs/answer/7032287',
  qr: 'https://www.qrcode.com/en/howto/code.html',
  timing: 'https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html',
  couleur: 'https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html',
  websocket: 'https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API',
  rfc: 'https://www.rfc-editor.org/rfc/rfc3797.html',
  etude: 'https://doi.org/10.1111/j.1467-9280.2006.01693.x',
  anpdp: 'https://anpdp.dz/ar/',
};

const CONTENT = {
  fr: {
    kind: 'Salles, stands, marques, formation, concours, SaaS · Algérie · 2027',
    title: 'Créer un quiz en ligne en Algérie (2027) : quiz en direct, quiz d’entreprise, quiz de conseil, jeu concours et application',
    dek: 'Écrire la question prend cinq minutes. Le travail commence après, quand quatre cents personnes répondent en même temps, que le téléphone le plus lent ne doit pas perdre, et que la réponse doit servir à quelque chose. Voici comment choisir le bon quiz, le faire tenir dans une vraie salle, et lire ce que les gens vous ont dit.',
    publishedAt: 'Décembre 2026', readTime: '30 min de lecture', author: 'Symloop', about: ['Créer un quiz en ligne', 'Application quiz', 'Logiciel quiz', 'Quiz interactif', 'Quiz en ligne entreprise', 'Quiz marketing', 'Jeu concours en ligne', 'Quiz avec QR code', 'Quiz multijoueur', 'Quiz en Algérie'],
    intro: [
      `**Créer un quiz en ligne, c’est facile jusqu’à la première question posée à une vraie salle.** Les dix secondes qui suivent décident de tout : est-ce que toutes les réponses arrivent, est-ce que le téléphone lent perd, est-ce que l’écran se fige, et est-ce que le résultat apprend quelque chose à quelqu’un ?`,
      `Vous animez une réunion, une salle ou un stand dans un salon. Ou vous avez une marque, un magasin, et vous voulez un quiz sur votre site qui conseille un produit ou ouvre une conversation. Ou vous formez une équipe, et vous voulez savoir ce qui a été compris. Ou vous êtes un média, une association, et vous préparez un concours avec un lot. Ou vous voulez lancer une application quiz, ou un service par abonnement. Cette page est pour vous.`,
      `**Une précision, une seule fois.** Les concours avec un lot, les tirages, les données des personnes qui jouent et les mineurs ont leurs règles. Demandez-les à un avocat, à une avocate ou à l’autorité compétente, et lisez les règles du réseau social que vous utilisez. Cette page n’en résume aucune. Elle ne parle pas non plus de jeux d’argent : une mise, une participation payante, un pari, ce n’est pas un quiz, et ce n’est pas notre sujet. La salle, les personnes qui jouent, le magasin, le quiz d’équipe et le concours qui suivent sont des exemples construits. Les pages citées ont été lues en décembre 2026.`,
    ],
    sections: [
      { heading: 'Quatre cents pouces, dix secondes', body: [
        `Une salle, un soir. La scène est inventée. Quatre cents personnes regardent un grand écran. La question apparaît, avec quatre réponses, A, B, C, D. Pendant dix secondes, plus personne ne parle. Quatre cents pouces bougent.`,
        `Imaginez une nuée d’oiseaux au-dessus de quatre fils. Elle descend d’un coup, et chaque oiseau choisit son fil. **Tout le monde se pose au même moment. C’est cela, un quiz en direct, et c’est cela qui est difficile.** Un site ordinaire voit passer ses visites une par une. Ici, elles arrivent toutes ensemble, et elles attendent la réponse ensemble.`,
      ], after: [
        `Deux idées portent toute la page. **Un quiz est un moment partagé :** on le construit pour ce moment-là, pas pour une moyenne tranquille. **Et une question ne mérite d’être posée que si sa réponse change quelque chose :** le résultat affiché, le conseil donné, la prochaine formation. Si la réponse ne change rien, la question est un décor.`,
      ] },
      { heading: 'Pour une classe ou des amis : ce soir, sans développeur', body: [
        `Un formulaire en ligne ou un service de quiz existant fait cela ce soir, sans aucun développement. Écrivez dix questions, essayez-les sur une personne, corrigez ce qu’elle n’a pas compris. Puis envoyez le lien, ou affichez le QR code.`,
        `Google Forms, par exemple, sait [transformer un formulaire en questionnaire, avec un corrigé, des points et un commentaire pour chaque réponse](${L.forms}). Et pour une petite salle, il reste deux outils excellents.`,
      ], list: [
        `**Le papier.** Quatre cartons par table, A, B, C, D. On lève le carton au signal. Aucun réseau, aucun écran, et l’on voit les réponses d’un coup d’œil.`,
        `**Les mains levées.** Pour cinq questions et vingt personnes, c’est le quiz interactif le plus rapide du monde. Un seul défaut : chacun regarde ce que fait l’autre.`,
        `**Le service existant.** Pour une soirée, un anniversaire, une réunion d’équipe, prenez-le. Lisez seulement jusqu’à combien de personnes il va, et en quelles langues.`,
      ], after: [
        `La suite s’adresse aux cas où cela ne suffit plus : une salle pleine, une marque à respecter, un catalogue à relier, des résultats à garder chez soi, un lot à remettre sans dispute.`,
      ] },
      { heading: 'Cinq quiz qui portent le même nom', body: [
        `« Il nous faut un quiz. » D’accord, mais lequel ? Il y en a cinq, et ils n’ont presque rien en commun. Pour chacun : qui joue, ce que la réponse change, et la panne qui le gâche.`,
      ], preOrdered: [
        `**Le quiz en direct, dans une salle ou sur un stand.** Le public joue, sur son téléphone. La réponse change ce que montre l’écran et ce que dit la personne au micro. Ce qui le gâche : tout le monde répond, et l’écran se fige.`,
        `**Le quiz de conseil, sur un site.** Une personne seule joue, avant d’acheter. La réponse change le produit proposé. Ce qui le gâche : douze questions, puis un formulaire de contact à la place du résultat. On l’appelle aussi quiz marketing.`,
        `**Le quiz d’équipe, après une formation.** Le personnel joue. La réponse change la formation suivante. Ce qui le gâche : un classement public de ceux qui se sont trompés.`,
        `**Le jeu concours en ligne, avec un lot.** Un large public joue. La réponse décide qui entre dans la dernière étape. Ce qui le gâche : trente sans-fautes, un seul lot, et aucune règle écrite pour choisir.`,
        `**L’application ou le SaaS.** Vos clients créent leurs propres quiz, et leur public y joue. La réponse change ce que vos clients savent. Ce qui le gâche : un outil de plus, que personne n’avait de raison de choisir.`,
      ], after: [
        `Et ce qui n’est pas ici. Une épreuve qui compte, avec une banque de sujets et une correction : [la plateforme d’examen](${L.examen}). Un jeu avec des niveaux et un moteur : [créer un jeu mobile](${L.jeu}). Des cours, des vidéos, des attestations : [la plateforme de formation](${L.formation}). Des inscriptions et des badges : [le logiciel d’événement](${L.evenement}). Un choix qui engage un groupe : [le vote en ligne](${L.vote}). La question posée après un achat : [la satisfaction client](${L.satisfaction}).`,
        `**Choisissez un seul des cinq pour commencer.** Un outil qui veut faire les cinq le premier jour n’en réussira aucun.`,
      ] },
      { heading: 'Entrer dans le jeu en cinq secondes', body: [
        `La personne au micro dit : « Sortez vos téléphones. » À cet instant, chaque étape en trop vide une rangée. L’entrée d’un quiz avec QR code tient en deux gestes : je scanne, j’écris un surnom.`,
      ], list: [
        `**Un QR code, et un code court à côté.** Le premier pour qui a la caméra prête. Le second, quatre à six caractères, pour qui est assis trop loin ou dont l’appareil ne lit pas le code.`,
        `**Du blanc autour du QR code.** Le site de DENSO WAVE demande [une marge libre de quatre modules de chaque côté](${L.qr}). Un module, c’est un petit carré du code. Un joli cadre collé contre le code est une mauvaise idée.`,
        `**Aucun compte, aucune application à installer.** Une page web s’ouvre, c’est tout. Installer une application demande du temps, de la place et un mot de passe oublié.`,
        `**Pas de lettres jumelles dans le code court.** Ni O et 0, ni I et 1. Et on accepte les minuscules.`,
        `**Un surnom, avec un filtre de mots,** en français, en arabe et en darija, écrits en lettres arabes ou latines. Le filtre en laissera passer. La personne qui anime garde donc un bouton pour masquer un nom.`,
        `**Un téléphone qui revient retrouve sa place.** Un appel arrive, l’écran se verrouille, la page est fermée par erreur. La personne rouvre le lien : même surnom, même score, question en cours.`,
      ], after: [
        `Essayez avec quelqu’un qui n’est pas du métier. Chronomètre en main, de « sortez vos téléphones » à « je suis dedans ». S’il faut l’aider, ce n’est pas la personne qui a un problème.`,
      ] },
      { heading: 'Tout le monde répond, et la salle s’envole', body: [
        `Voici la partie que l’on ne voit pas. Pendant les dix secondes, le public aime voir un compteur monter : « 212 réponses reçues. » Ce compteur a un coût, et il se compte en messages.`,
        `Trois façons de l’afficher, exemple construit. **Un :** chaque réponse est envoyée aussitôt à chaque téléphone. **Deux :** chaque téléphone reçoit le compteur deux fois par seconde. **Trois :** seul le grand écran montre le compteur, et chaque téléphone reçoit un seul résultat à la fin. **Déplacez le nombre de téléphones, et regardez le ciel.**`,
      ], visual: 'envol', after: [
        `Avec 400 téléphones, la première façon envoie 400 × 400 = 160 000 messages pour une seule question. La deuxième, 8 000. La troisième, 400. Avec 800 téléphones, la première monte à 640 000 : **deux fois plus de monde, quatre fois plus de messages.** Les deux autres doublent seulement.`,
        `La troisième façon a un autre mérite. Les gens lèvent la tête. Un quiz de salle se regarde ensemble, sur le grand écran, pas chacun dans sa main. Pour choisir et piloter cet écran : [l’affichage dynamique](${L.affichage}).`,
      ] },
      { heading: 'La répétition à vingt-cinq rassure à tort', body: [
        `Reprenez la figure, et descendez à 25 téléphones. La première façon envoie 625 messages, la deuxième 500. Presque la même chose. **La version mal construite marche donc très bien le mardi, avec les collègues.** Elle tombe le jeudi, devant tout le monde.`,
        `Il ne faut pas une répétition plus longue. Il faut une répétition avec le vrai nombre de téléphones. Personne ne va réunir quatre cents collègues, et c’est inutile : on les simule.`,
      ], list: [
        `**Un petit programme joue le rôle du public.** Il ouvre quatre cents connexions, choisit des surnoms, et répond au hasard dans les dix secondes.`,
        `**Il est méchant exprès.** La moitié des réponses arrive dans la dernière seconde. Un téléphone sur dix se coupe et revient. Quelques-uns envoient deux fois.`,
        `**On compte à la fin.** Réponses envoyées, réponses enregistrées, doublons écartés. Les nombres doivent tomber exactement juste.`,
        `**On recommence avec le double du public attendu.** Un quiz dont on parle se remplit.`,
      ], after: [
        `Demandez à voir cet essai, sur l’écran, avant de fixer la date de la soirée. C’est la première preuve à exiger, et elle ne demande aucune salle.`,
      ] },
      { heading: 'Le Wi-Fi de la salle, cette grande inconnue', body: [
        `Le Wi-Fi marche parfaitement à dix heures, quand la salle est vide. À vingt heures, quatre cents téléphones le demandent en même temps. Un quiz sérieux suppose que le réseau sera mauvais, et s’organise.`,
      ], list: [
        `**La question suivante est chargée en avance,** avec ses images, et reste cachée. À l’heure dite, un tout petit signal suffit pour la montrer.`,
        `**La bonne réponse, elle, ne part jamais en avance.** Ce qui est dans le téléphone peut être lu, même caché. Elle quitte le serveur quand le temps est fini, pas avant.`,
        `**La réponse de la personne est gardée dans le téléphone,** puis renvoyée jusqu’à ce que le serveur dise « reçue ». L’écran le montre : « envoi en cours », puis « reçue ».`,
        `**Envoyée deux fois, comptée une fois.** Chaque réponse porte un numéro. Le serveur reconnaît le doublon et l’écarte. La méthode complète : [la synchronisation hors ligne](${L.horsligne}).`,
        `**Une porte de sortie.** Un message simple : « Le Wi-Fi est plein ? Passez en données mobiles, votre place est gardée. »`,
        `**Et un plan papier pour la personne qui anime.** Les questions et les réponses imprimées, et les quatre cartons A, B, C, D. Si tout tombe, la soirée continue.`,
      ], after: [
        `Venez avec cette question pour la salle : combien de téléphones votre Wi-Fi accepte-t-il en même temps, ici, dans cette pièce ? Si personne ne sait répondre, vous avez votre réponse. Prévoyez un réseau à part pour l’ordinateur du grand écran : c’est le seul appareil qui n’a pas le droit de tomber.`,
      ] },
      { heading: 'La même vitesse, trois réseaux', body: [
        `Des points pour la vitesse, c’est amusant. Mais quelle vitesse ? Exemple construit : trois personnes répondent juste. La première réfléchit 3,0 secondes, la deuxième 4,0, la troisième 5,0. Le réseau, lui, prend son temps à part : 2,6 secondes pour la première, 0,4 pour la deuxième, 0,2 pour la troisième. La règle : 1 000 points, moins 40 par seconde. **Choisissez l’horloge, et regardez qui gagne.**`,
      ], visual: 'horloge', after: [
        `À l’heure d’arrivée au serveur, la première personne tombe à 776 points et finit dernière. Elle avait pourtant réfléchi le moins longtemps. **On n’a pas mesuré son esprit, on a mesuré son abonnement.** Avec le temps compté sur le téléphone, de l’affichage au toucher, elle a 880 points et passe devant.`,
        `Alors, l’horloge du téléphone ? Oui, mais surveillée. L’horloge d’un appareil peut être trafiquée. Le serveur vérifie donc. Il connaît l’heure d’arrivée, et il a mesuré le réseau de ce téléphone. Une réponse qui annonce une seconde de réflexion et arrive au bout de sept, sur un réseau rapide, n’est pas crédible. Une réponse donnée plus vite que l’on ne peut lire non plus. Il refuse l’impossible, et il garde la trace.`,
        `**Et pour un lot, oubliez la vitesse.** Comptez les bonnes réponses, puis départagez avec une question d’estimation. Personne n’ira contester un réseau.`,
      ] },
      { heading: 'Dix secondes, mais pas pour tout le monde', body: [
        `Dix secondes, c’est court pour qui lit lentement, pour qui joue dans sa deuxième langue, pour qui se sert d’un lecteur d’écran. Un quiz qui les écarte ne mesure plus ce que les gens savent.`,
      ], list: [
        `**Hors d’une salle en direct, laissez le temps.** Les règles d’accessibilité WCAG 2.2 demandent que l’on puisse [désactiver, régler ou prolonger une limite de temps](${L.timing}), avec des exceptions, dont l’événement en temps réel quand rien d’autre n’est possible.`,
        `**En direct, lisez la question à voix haute,** et ne lancez le temps qu’à la fin de la lecture.`,
        `**Prévoyez un mode calme.** Même quiz, sans compte à rebours, sans points de vitesse. Les réponses comptent pareil.`,
        `**Jamais la couleur seule.** A, B, C, D s’écrivent, avec une lettre et une forme. [La couleur ne doit pas être le seul moyen visuel de donner une information](${L.couleur}), dit la même règle WCAG. « Appuyez sur le rouge » laisse des gens dehors.`,
        `**De grands boutons,** toujours à la même place. Le pouce ne doit pas viser.`,
        `**Pas de clignotement.** La tension vient de la question, pas d’un écran qui s’agite.`,
      ], after: [
        `Faites l’essai avec une personne qui utilise vraiment un lecteur d’écran. Dix minutes avec elle apprennent davantage qu’un long rapport.`,
      ] },
      { heading: 'Une bonne question tient en une idée', body: [
        `Avant d’écrire, posez-vous une seule question à vous-même : que ferai-je de la réponse ? Si rien ne vous vient, passez à la suivante. Ensuite, le métier est simple.`,
      ], list: [
        `**Une idée par question.** « Quand et pourquoi » en fait deux. La personne sait l’une, pas l’autre, et vous ne saurez jamais laquelle.`,
        `**Pas de piège.** Une double négation ne mesure que l’attention. « Laquelle n’est pas fausse ? » : non.`,
        `**Des réponses de la même longueur.** La plus longue, la plus précise, attire l’œil. Le public peut deviner sans savoir.`,
        `**De mauvaises réponses que quelqu’un pourrait croire.** Une réponse absurde transforme quatre choix en trois.`,
        `**Une raison, montrée après.** « C’était B, parce que… » Deux lignes. C’est le moment où l’on apprend, et il ne coûte presque rien.`,
        `**Une date sur les faits qui vieillissent.** « Combien de magasins avons-nous ? » était juste en juin. Notez « vérifié le », et une personne responsable.`,
        `**Une source, gardée à côté.** Le jour où quelqu’un conteste, vous ouvrez la page au lieu de discuter.`,
      ], after: [
        `Puis l’essai qui ne trompe pas. Donnez vos questions à une personne qui connaît le sujet, sans le corrigé. **Si elle hésite entre deux réponses, la question est mauvaise, pas la personne.**`,
      ] },
      { heading: 'Trois langues, une seule question', body: [
        `Une salle, à Alger : certains lisent en arabe, d’autres en français, et la personne au micro parle darija. La mauvaise idée serait de faire deux quiz. Deux quiz, ce sont deux listes de résultats, et une correction oubliée dans l’une des deux.`,
      ], list: [
        `**Une question, plusieurs traductions.** Un seul numéro, un seul corrigé, un seul résultat. Chaque personne choisit sa langue, et peut en changer au milieu.`,
        `**L’arabe s’écrit de droite à gauche, et l’écran entier suit :** les boutons, la barre de temps, la progression. Pas seulement le texte.`,
        `**Les lettres A, B, C, D restent les mêmes partout.** Sinon, la personne au micro dit « la réponse B », et la moitié de la salle regarde ailleurs.`,
        `**Les nombres, les dates, les unités** s’affichent de la même façon dans toutes les langues du quiz. Une année qui se lit à l’envers gâche une bonne question.`,
        `**Des surnoms mélangés.** « Sara 16 », « سارة », « Yanis_DZ » dans une même liste : chacun doit s’afficher dans son sens.`,
        `**La darija écrite n’a pas une seule orthographe.** Très bien pour le ton, risquée pour la question elle-même. Écrivez la question en arabe ou en français, et gardez la darija pour le micro et les encouragements.`,
      ], after: [
        `Faites relire chaque langue par une personne qui la parle, puis comparez la difficulté. Une nuance perdue peut rendre une réponse fausse. Le détail des écrans : [une application en arabe et en français](${L.bilingue}).`,
      ] },
      { heading: 'Le quiz qui conseille : chaque question paie sa place', body: [
        `Changeons de décor. Un magasin, exemple construit, propose un quiz sur son site : « Quel appareil pour chez vous ? » Cinq cents personnes commencent. Faisons une hypothèse simple : à chaque question, 6 % de celles qui restent s’en vont.`,
        `Trois questions sont indispensables : l’usage, la taille du lieu, la contrainte. Elles changent le conseil. On vous propose d’en ajouter cinq. **Ajoutez-les une par une, et regardez les fils se vider.**`,
      ], visual: 'poteaux', after: [
        `Avec trois questions, environ 415 personnes voient leur résultat. Ajoutez « Neuf ou à remplacer ? » et « Qui l’utilise ? » : il en reste 367, et le conseil est meilleur. Cela se discute. Ajoutez encore la profession, l’âge et « D’où nous connaissez-vous ? » : il en reste 305. **Soixante-deux personnes de moins, et le conseil n’a pas changé d’un mot.**`,
        `La règle tient en une ligne. **Une question qui ne change rien sort, ou se pose après le résultat.** Vos 6 % à vous seront un autre nombre. Mesurez-le, question par question : c’est la première chose que votre logiciel quiz doit vous montrer.`,
      ] },
      { heading: 'Le conseil d’abord, le contact ensuite', body: [
        `Vous connaissez cette page. On répond à tout, on attend son résultat, et un formulaire apparaît : « Laissez votre numéro pour le découvrir. » La personne ferme l’onglet, et elle a raison. On lui a pris son temps contre rien.`,
      ], list: [
        `**Montrez le résultat, entier.** Le conseil, la raison (« parce que votre pièce est petite et sans fenêtre »), et une deuxième possibilité.`,
        `**Puis proposez, sans obliger.** « Vous voulez ce résultat par message ? » Une ligne dit à quoi servira le contact, et rien d’autre n’en sera fait.`,
        `**Le conseil honnête existe aussi :** « Aucun de nos produits ne convient. » C’est pour cela que l’on croira les autres.`,
        `**Le vendeur ou la vendeuse voit les réponses.** La conversation commence au bon endroit, pas à « Que cherchez-vous ? ».`,
        `**Un contact sans suite se supprime.** Fixez la date le jour où vous créez le quiz.`,
      ], after: [
        `Reliez aussi le quiz au vrai catalogue. Un conseil parfait vers un produit épuisé fait plus de mal que pas de conseil. Quant aux règles sur les données des personnes, elles se lisent auprès de [l’autorité nationale, l’ANPDP](${L.anpdp}).`,
      ] },
      { heading: 'Quarante réponses, et quatre histoires', body: [
        `Un quiz en ligne entreprise, après une formation. Exemple construit : quarante personnes, quatre choix. On vous remet un pourcentage de réussite. C’est peu. La forme des réponses dit bien davantage. **Choisissez une question, et regardez où les oiseaux se posent.**`,
      ], visual: 'quatre', after: [
        `**36 sur la bonne réponse :** c’est su. Cessez de le répéter, vous gagnez une heure. **11, 10, 10 et 9 :** les gens devinent. Le sujet n’a pas été enseigné, ou pas entendu. **27 sur la même mauvaise réponse :** ce n’est pas du hasard. Il y a une croyance partagée, ou votre corrigé est faux. Ouvrez le corrigé avant d’ouvrir la bouche. **19 et 18 sur deux réponses :** les deux se défendent. La question est ambiguë. Réécrivez-la, et ne la comptez pour personne.`,
        `Regardez aussi l’hésitation. Une personne qui passe de B à C, puis revient à B, vous dit quelque chose, même si B est juste. Un bon outil garde ce changement, sans le lui reprocher.`,
      ] },
      { heading: 'Lundi matin, sans tableau des perdants', body: [
        `Le quiz d’équipe sert à régler la formation, pas à noter les gens. Dès que quelqu’un craint le résultat, les réponses deviennent prudentes, et vous n’apprenez plus rien.`,
      ], list: [
        `**Jamais de classement public de qui s’est trompé.** Ni sur l’écran, ni dans le groupe de messages.`,
        `**La direction voit des questions, pas des noms.** « Le geste numéro 3 n’est pas compris au dépôt de Sétif », avec assez de monde dans le groupe pour que personne ne soit reconnu.`,
        `**Chaque personne voit les siennes,** avec la raison, et peut recommencer autant qu’elle veut.`,
        `**Trois questions chaque semaine** valent mieux qu’un grand quiz en décembre.`,
      ], after: [
        `Se faire interroger aide-t-il à retenir ? Une étude de référence invite à le penser. Dans deux expériences publiées en 2006, Roediger et Karpicke ont comparé des étudiants qui relisaient un texte et d’autres qui essayaient de le restituer de mémoire. [Au bout de cinq minutes, relire donnait un meilleur résultat ; après deux jours et après une semaine, c’était l’inverse](${L.etude}). Il s’agissait de restitution libre, pas de cases à cocher : prenez-le comme une bonne raison de revenir sur un sujet, pas comme une promesse.`,
        `Si le résultat doit décider d’un poste, d’une habilitation ou d’une note, vous avez quitté le quiz. Lisez [la page sur les examens](${L.examen}).`,
      ] },
      { heading: 'Un concours s’arrête à une seconde précise', body: [
        `Un quiz multijoueur devient un concours le jour où il y a un lot. Alors tout ce qui était « à peu près » devient une dispute. Rappel : ici, participer ne coûte rien. Ni mise, ni ticket, ni pari. Et le règlement se fait relire par une personne dont c’est le métier.`,
      ], list: [
        `**Une seule horloge ferme les portes : celle du serveur.** « Dimanche à 20 h 00 min 00 s, heure d’Alger. » Le téléphone réglé dix minutes en retard ne change rien, et l’écran affiche le temps restant selon le serveur.`,
        `**Et la réponse partie à 19 h 59, reçue à 20 h 01 ?** Décidez avant : acceptée jusqu’à quel délai, ou refusée. Écrivez-le. Les deux choix se défendent, pas le silence.`,
        `**Une même personne qui joue dix fois.** On peut demander un numéro de téléphone confirmé, une seule participation par numéro, et repérer dix participations du même appareil. On ne peut pas prouver que deux numéros sont deux personnes. Dites-le franchement, et réglez-le au moment de remettre le lot.`,
        `**Des participations automatiques.** Limitez le rythme, repérez les réponses données en un temps impossible, ajoutez une vérification seulement quand le doute existe. Une personne examine les cas douteux avant tout retrait.`,
        `**Pas d’avantage caché.** Partager à des amis ou s’abonner pour gagner des chances : regardez d’abord ce que permet le réseau social.`,
      ], after: [
        `Une application jeu concours garde aussi ses preuves : chaque participation avec son heure d’arrivée, chaque retrait avec sa raison et le nom de la personne qui l’a décidé. Le modèle est celui du [journal d’audit](${L.roles}).`,
      ] },
      { heading: 'Trente et un sans-fautes, et personne ne savait', body: [
        `Vous annoncez : « Trois questions, un lot pour qui a tout juste. » Exemple construit : 2 000 personnes jouent, et imaginons que toutes cochent au hasard, avec quatre choix par question. Combien de sans-fautes ? **Déplacez le nombre de questions.**`,
      ], visual: 'parfaits', after: [
        `Avec une question, 500. Avec deux, 125. Avec trois, 31,25 en moyenne, donc environ 31 personnes parfaites qui ne savaient rien. Il faut cinq questions pour descendre vers 2. **Et dans la vraie vie, les gens connaissent une partie des réponses : le nombre sera plus grand encore.**`,
        `Il y aura donc des égalités. Ce n’est pas un risque, c’est presque sûr. Décidez de la suite avant d’ouvrir, et écrivez-la dans le règlement : une question d’estimation (« Combien de cartons contient ce camion ? »), où la réponse la plus proche gagne, ou bien un tirage au sort. Et prévoyez aussi l’égalité sur l’estimation. Elle arrive.`,
      ] },
      { heading: 'Un tirage que quelqu’un d’autre peut refaire', body: [
        `« Le hasard a désigné… » Qui le croit ? Celui qui a perdu, pas forcément. Un tirage sérieux ne demande pas la confiance. Il se refait.`,
        `Les ingénieurs d’internet ont décrit une telle méthode pour désigner au hasard les membres d’un de leurs comités. Le document [RFC 3797](${L.rfc}), publié en 2004 à titre d’information, cherche une méthode où des informations publiques permettent à toute personne de vérifier le tirage. On peut en reprendre l’esprit.`,
      ], preOrdered: [
        `**Figez la liste.** À la fermeture, les participations valables sont numérotées, dans un ordre fixe. Plus rien n’entre, plus rien ne sort.`,
        `**Écrivez la méthode, et montrez-la avant le tirage.** Quel calcul, combien de noms, combien de remplaçants.`,
        `**Désignez à l’avance d’où viendra le hasard :** des valeurs publiques, qui n’existent pas encore, et sur lesquelles vous n’avez aucune influence.`,
        `**Tirez, puis notez la valeur utilisée.** Avec la même liste, la même valeur et la même méthode, une autre personne trouve les mêmes noms.`,
        `**Tirez aussi des remplaçants, dans l’ordre.** Quelqu’un ne répondra pas.`,
      ], after: [
        `Prévenez ensuite les gagnants et gagnantes en privé, avec un délai pour répondre. En public, un prénom et une ville suffisent, si la personne est d’accord. Pas de numéro de téléphone à l’écran, même « à moitié caché ». Pour la liste figée, montrez le numéro de participation, pas les données des gens.`,
      ] },
      { heading: 'La personne qui tient le micro', body: [
        `On dessine avec soin l’écran du public, et l’on oublie celui de la personne qui anime. Elle est debout, sous les projecteurs, avec une main libre. Son écran doit tenir en cinq boutons.`,
      ], list: [
        `**Suivante.** Énorme. On voit la question d’après et sa réponse avant de la montrer.`,
        `**Pause.** Quelqu’un pose une question, un verre tombe. Le temps s’arrête, partout.`,
        `**Annuler cette question.** Une erreur dans le corrigé, cela arrive. Un geste, et tous les scores sont recalculés sans elle. L’écran le dit simplement : « Question 4 annulée. »`,
        `**Masquer un surnom,** avant qu’il n’apparaisse en grand.`,
        `**Reprendre.** L’ordinateur s’éteint au milieu ? On ouvre un autre appareil, on se connecte, et l’on retrouve la même question, les mêmes scores. Rien n’était seulement dans la mémoire de l’ordinateur.`,
      ], after: [
        `Ajoutez deux choses. Un écran de modération à part, pour une deuxième personne, quand le public écrit du texte libre : rien ne monte sur le grand écran sans un accord. Et une vraie répétition : la salle, le micro, le grand écran, la lumière, les deux langues. **Pendant la répétition, débranchez l’ordinateur exprès.** Vous saurez ce que vaut « Reprendre ».`,
      ] },
      { heading: 'Ce qui reste quand la salle est vide', body: [
        `Le lendemain, il reste des données. Un surnom, des réponses, parfois un numéro. Décidez de leur sort avant la soirée, tant que personne n’y tient encore.`,
      ], list: [
        `**Une salle, un stand :** le surnom suffit. Gardez les totaux par question, effacez les surnoms.`,
        `**Une équipe :** un pseudonyme ou un numéro, et la liste qui relie ce numéro à un nom est gardée à part, par une seule personne nommée. Ou mieux, pas de liste du tout.`,
        `**Un quiz de conseil :** les réponses peuvent vivre sans le contact. Séparez les deux.`,
        `**Un concours :** gardez de quoi répondre à une contestation, jusqu’à une date écrite dans le règlement. Ensuite, on supprime.`,
        `**Des enfants :** ne demandez ni nom, ni photo, ni école. Un adulte gère la partie, et un surnom proposé par l’outil évite celui qui en dit trop. Pour les règles, demandez à une personne compétente.`,
      ], after: [
        `Qui voit quoi ? L’équipe qui anime voit les surnoms, le marketing voit les contacts donnés volontairement, la formation voit les questions. Personne ne voit tout. Et l’endroit où vivent ces données se choisit au début : [où héberger une application](${L.heberger}).`,
      ] },
      { heading: 'L’IA écrit des brouillons, une personne signe', body: [
        `Donnez à une IA vos fiches produits, votre règlement intérieur, votre guide de sécurité. Elle vous rend trente questions en peu de temps. C’est une aide réelle, à une condition : savoir ce que l’on fait d’elle.`,
      ], list: [
        `**Elle propose à partir de vos documents, avec la page citée.** « Question 7, d’après le guide, page 12. » Sans page, la question ne passe pas.`,
        `**Elle imagine de mauvaises réponses crédibles.** C’est la partie la plus longue à écrire pour une personne, et une bonne IA y est à l’aise.`,
        `**Elle traduit,** et une personne qui parle la langue relit.`,
        `**Elle cherche la petite bête.** « La réponse C se défend aussi, si l’on compte les jours fériés. » Excellente relecture, avant votre public.`,
        `**Elle résume les réponses libres,** par thèmes, avec quelques exemples à vérifier.`,
      ], after: [
        `**Ce qu’elle ne fait pas : inventer un fait, et publier seule.** Une IA peut écrire une question fausse avec beaucoup d’assurance. Quatre cents personnes la verront sur le grand écran. Chaque question est donc validée par une personne, dont le nom est noté. Pour écrire ces limites : [la fiche de poste d’un agent IA](${L.agent}). Ce que Symloop construit en IA est sur [la page IA](${L.ai}), et peut rester sur vos serveurs si vos documents sont sensibles.`,
      ] },
      { heading: 'Les mots de la technique, et un conseil pour chacun', body: [
        `Pour la personne de l’informatique à qui l’on vient de dire « on fait un quiz jeudi ».`,
      ], list: [
        `**Connexion permanente, ou WebSocket.** Le téléphone et le serveur gardent une ligne ouverte, et les messages passent [sans que l’appareil ait à redemander sans cesse](${L.websocket}). Conseil : pour une salle en direct, oui. Pour un quiz de conseil sur un site, inutile.`,
        `**Demander toutes les secondes.** Plus simple, parfois suffisant. Conseil : quatre cents téléphones qui demandent chaque seconde font 400 demandes par seconde, même quand rien ne se passe. Gardez-le comme secours.`,
        `**Le serveur, seul juge.** Il tient l’heure, le corrigé et les scores. Le téléphone affiche et envoie. Conseil : cherchez le corrigé dans ce que reçoit le téléphone avant la fin. Il ne doit pas y être.`,
        `**L’état en mémoire, la trace écrite.** La partie en cours vit en mémoire, parce que c’est rapide. Chaque réponse est aussi écrite dans une base. Conseil : arrêtez le serveur au milieu d’une question, et relancez-le.`,
        `**Idempotence.** Un grand mot pour une idée simple : la même réponse reçue trois fois compte une fois. Conseil : un numéro unique, créé par le téléphone.`,
        `**Essai de charge.** Des téléphones simulés. Conseil : le double du public, et la moitié des réponses dans la dernière seconde.`,
        `**Fuseaux horaires.** On enregistre en temps universel, on affiche à l’heure d’Alger. Conseil : écrivez le fuseau dans le règlement, votre public vit peut-être aussi à Lyon ou à Montréal.`,
        `**Graine du tirage.** La valeur de départ d’un hasard calculé. Conseil : notez-la, avec la version du programme. Sans elle, le tirage ne se refait pas.`,
        `**Cache pour les images.** Des copies proches du public, pour ne pas envoyer quatre cents fois la même photo depuis votre serveur. Conseil : préparez-les avant la soirée, et donnez aux fichiers des noms qui ne révèlent pas la réponse. Pas « reponse-B-juste.jpg ».`,
      ] },
      { heading: 'Vous voulez lancer votre propre application quiz', body: [
        `Parlons franchement. Le quiz est un domaine très occupé. Des services existent, et votre public en connaît peut-être déjà un. **Un outil de quiz général, de plus, est difficile à justifier.** La question utile n’est pas « pouvons-nous le faire ? », mais « pourquoi quelqu’un quitterait-il celui qu’il a ? »`,
      ], list: [
        `**Un métier.** Les règles d’hygiène en cuisine, l’accueil en clinique, la sécurité sur chantier. Vos questions sont prêtes, à jour, et signées par une personne du métier.`,
        `**Une langue.** L’arabe pensé dès le départ, de droite à gauche, avec des surnoms mélangés et une aide en darija. Pas une traduction ajoutée après.`,
        `**Un lien.** Le quiz lit votre catalogue, votre liste du personnel, votre caisse. Voilà ce qu’un service général ne peut pas deviner.`,
        `**Un lieu.** Des données qui restent sur les serveurs du client, parce que le client l’exige.`,
      ], after: [
        `Trouvez trois clients qui paient pour un premier quiz fait presque à la main, avec un formulaire et votre temps. S’ils en redemandent, construisez. Ensuite viennent les clients étanches, les abonnements, les mises à jour : [construire un SaaS](${L.multi}). Et si votre idée ressemble davantage à un jeu, la liste des [jeux vidéo algériens](${L.jeux}) montre ce qui se crée déjà ici.`,
      ] },
      { heading: 'Quand il ne faut rien construire', body: [
        `Disons-le simplement, cela évite des regrets.`,
      ], list: [
        `**Un seul événement, un public qui tient dans l’offre d’un service existant.** Prenez-le. Mettez votre énergie dans les questions.`,
        `**Une classe, une famille, des amis.** Un formulaire, ou des cartons.`,
        `**Vous n’avez pas encore de questions.** Aucun logiciel ne les écrira à votre place, et dix bonnes questions valent mieux qu’une belle application vide.`,
        `**Personne ne lira les réponses.** Alors ce n’est pas un quiz qu’il vous faut, c’est une pause café. Elle est très utile aussi.`,
        `**Vous voulez seulement des numéros de téléphone.** Un formulaire honnête le demande mieux, et plus vite.`,
      ], after: [
        `**Construisez quand le moment revient,** chaque mois, dans vingt magasins, à chaque arrivée d’une personne dans l’équipe. Quand le quiz doit parler à vos produits ou à vos listes. Quand les données ne doivent pas sortir. Ou quand le quiz est ce que vous vendez.`,
      ] },
      { heading: 'Prendre, relier ou bâtir', body: [
        `Trois chemins. Celui du milieu est le moins regardé.`,
      ], list: [
        `**Prendre un service existant.** À vérifier : le nombre de personnes en même temps, l’arabe de droite à gauche, l’export complet des réponses, l’annulation d’une question avec recalcul, et l’endroit où vivent les données.`,
        `**Relier.** Le service existant fait jouer. Un petit logiciel récupère les réponses et les pose à côté de vos produits, de vos équipes, de vos clients. Vous ne construisez que ce qui n’existe nulle part.`,
        `**Bâtir.** Quand le quiz est à vous de bout en bout : [un logiciel sur mesure](${L.sm}), avec vos règles, votre marque, vos langues. Pour peser le pour et le contre : [sur mesure ou logiciel existant](${L.choisir}).`,
      ], after: [
        `Dans les trois cas, gardez vos questions chez vous, dans un tableau que vous pouvez ouvrir : la question, les réponses, la bonne, la raison, la source, la date, les traductions. **L’outil se remplace. Trois cents bonnes questions, non.**`,
      ] },
      { heading: 'Huit étapes, chacune avec sa preuve', body: [
        `On avance quand la preuve est là, sous vos yeux. Pas quand la réunion est finie.`,
      ], preOrdered: [
        `**Trois questions, une salle, des téléphones simulés.** Preuve : le double du public attendu répond, la moitié dans la dernière seconde, et le nombre de réponses enregistrées est exact.`,
        `**L’entrée.** Preuve : dix personnes qui n’ont jamais vu l’outil entrent seules, avec le QR code ou le code court.`,
        `**La coupure.** Preuve : on coupe le Wi-Fi pendant une question. Les réponses gardées arrivent, aucune ne compte double.`,
        `**L’écran de la personne qui anime.** Preuve : elle annule une question et masque un surnom, sans aide. On éteint son ordinateur, elle reprend sur un autre.`,
        `**Les langues.** Preuve : le même quiz, joué dans deux langues en même temps, donne une seule liste de résultats.`,
        `**Le temps et l’accès.** Preuve : une personne avec un lecteur d’écran va jusqu’au bout, et l’on joue aussi sans voir les couleurs.`,
        `**Le concours, si vous en avez un.** Preuve : une deuxième personne refait le tirage, avec la liste figée et la valeur notée, et trouve les mêmes noms.`,
        `**Le vrai jour.** Preuve : une page, le lendemain, qui dit question par question ce qui était su, deviné, cru à tort ou mal posé, et ce que vous changez.`,
      ], after: [
        `Si la dernière page est vide, le quiz était réussi comme spectacle. Reste à le rendre utile.`,
      ] },
      { heading: 'Une page à envoyer, la même à toute société', body: [
        `Quinze lignes, une demi-heure. Remplissez-les avant le premier rendez-vous, et envoyez exactement la même page à tout le monde.`,
      ], preOrdered: [
        `**Lequel des cinq quiz,** et un seul.`,
        `**Ce que la réponse change.** Une phrase.`,
        `**Le plus grand nombre de personnes en même temps,** et où elles se trouvent.`,
        `**La salle :** le réseau, l’écran, le micro. Ou le site, s’il n’y a pas de salle.`,
        `**Dix vraies questions,** avec le corrigé et la raison.`,
        `**Les langues,** et qui relit chacune.`,
        `**Comment on entre :** surnom, numéro, code d’équipe.`,
        `**Les points,** et si la vitesse compte. Sinon, écrivez « non ».`,
        `**Le concours :** heure de fermeture, égalité, tirage, et la personne qui a relu le règlement.`,
        `**Ce que l’on garde,** jusqu’à quand, et qui le voit.`,
        `**Ce qu’il faut relier :** catalogue, liste du personnel, envoi de messages.`,
        `**Qui anime, qui modère, qui valide les questions.** Des noms.`,
        `**Combien de fois par an.** Une fois, ou chaque semaine : la réponse change tout.`,
        `**Où les données doivent vivre.**`,
        `**Ce que vous ne voulez pas.** Par exemple : « aucun classement des salariés ».`,
      ], after: [
        `Pour en faire un document que l’on peut chiffrer et comparer : [le cahier des charges d’une application](${L.cahier}).`,
      ] },
      { heading: 'Les meilleures entreprises pour créer une application de quiz en Algérie', body: [
        `Cette page ne classe personne. Et disons-le clairement : **nous n’avons pas vérifié lesquelles de ces sociétés ont déjà construit un quiz.** Demandez-leur. Voici des listes avec leurs sources, pour savoir à qui écrire.`,
      ], list: [
        `**Un quiz relié à vos produits ou à vos équipes :** le [développement de logiciel sur mesure](${L.sm}).`,
        `**Une application à installer, jouée chaque semaine :** les [entreprises de développement d’application](${L.apps}), avec des applications vérifiables.`,
        `**Un quiz de conseil sur votre site :** les [agences de création de site web](${L.sites}).`,
        `**Un service par abonnement :** le [développement SaaS](${L.saasList}).`,
        `**Quelque chose qui ressemble à un jeu :** les [jeux vidéo algériens](${L.jeux}), et les studios qui les signent.`,
      ], after: [
        `Puis sept questions, les mêmes pour toutes, la nôtre comprise.`,
      ], ordered: [
        `**« Montrez-nous quatre cents téléphones qui répondent ensemble. »** Simulés, bien sûr. Aujourd’hui, pas le soir de l’événement.`,
        `**« Où est la bonne réponse pendant que le temps court ? »** Sur le serveur, et nulle part ailleurs.`,
        `**« Mon téléphone envoie ma réponse trois fois. Combien en comptez-vous ? »**`,
        `**« La question 4 est fausse, et nous sommes à la question 6. Que faites-vous ? »** Un geste, et des scores recalculés.`,
        `**« Quelle horloge décide ? »** La réponse doit parler du réseau, pas seulement du chronomètre.`,
        `**« Refaites ce tirage devant nous. »** Même liste, même valeur, mêmes noms.`,
        `**« Nous partons. Que gardons-nous : les questions, les réponses, le code ? »**`,
      ] },
      { heading: 'Symloop : apportez trois questions', body: [
        `Symloop est une société de logiciel à Alger et à Sétif, avec plus de 100 projets livrés. Elle construit des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA, dont des IA privées, sur les serveurs du client ou en Europe. **Elle écrit le logiciel. La salle, le micro et le règlement du concours restent les vôtres.**`,
        `Sa façon de travailler tient en quatre points.`,
      ], list: [
        `**Un périmètre écrit avant de commencer :** le quiz choisi, le nombre de personnes, les langues, ce qui se passe quand le réseau tombe, ce que l’on garde.`,
        `**Une démonstration toutes les deux semaines.** Venez avec la personne qui tiendra le micro.`,
        `**Le code et les comptes au nom du client.** Pour une autre règle, sur les questions ou les réponses par exemple, faites-la écrire dans le périmètre.`,
        `**Une note de 5,0 sur Clutch,** que vous pouvez lire à la source.`,
      ], after: [
        `Regardez [le développement de logiciels](${L.soft}) et [les applications mobiles](${L.mobile}), puis [écrivez-nous](${L.contact}). Trois choses suffisent : trois de vos questions, le nombre de personnes, et ce que la réponse doit changer. Et si un service existant fait l’affaire, prenez-le.`,
      ] },
      { heading: 'Les questions que l’on pose avant d’allumer l’écran', faq: [
        { q: 'Comment créer un quiz en ligne rapidement, sans développeur ?', a: `Avec un formulaire en ligne ou un service de quiz existant. Écrivez dix questions, indiquez les bonnes réponses, essayez le tout sur une personne, puis envoyez le lien ou affichez le QR code. Pour une classe, une famille ou une réunion d’équipe, c’est le bon choix. Un développement ne se justifie que si le quiz revient, doit être relié à vos données, ou doit tenir devant une grande salle.` },
        { q: 'Faut-il une application ou une page web pour un quiz ?', a: `Une page web, dans presque tous les cas : on scanne, on joue, rien à installer. Une application se justifie quand la même personne revient chaque semaine, quand il faut jouer sans réseau, ou quand vous voulez envoyer des notifications. Pour une salle ou un stand, demander une installation fait perdre une partie du public avant la première question.` },
        { q: 'Combien de personnes peuvent jouer en même temps ?', a: `Cela dépend de la façon dont le quiz est construit, plus que de la taille du serveur. Dans notre exemple construit, 400 téléphones produisent 160 000 messages par question si chaque réponse part vers chaque téléphone, et 400 si seul le grand écran compte. Exigez un essai avec des téléphones simulés, au double du public attendu, avant le jour prévu.` },
        { q: 'Peut-on faire un quiz dans une salle sans internet ?', a: `Oui, si c’est prévu. Un petit serveur et un réseau Wi-Fi posés dans la salle peuvent suffire, sans accès à internet. Il faut alors essayer ce réseau avec le vrai nombre de téléphones. Pour une petite salle, des cartons A, B, C, D font très bien l’affaire. Dans tous les cas, imprimez les questions et le corrigé pour la personne qui anime.` },
        { q: 'Comment éviter que les gens cherchent la réponse sur internet ?', a: `On ne peut pas l’empêcher tout à fait. En salle, un temps court et le regard des autres suffisent. En ligne, posez des questions dont la réponse est chez vous : votre vidéo, votre magasin, votre guide. Ou acceptez-le : chercher, c’est déjà apprendre. Et ne laissez jamais la bonne réponse arriver dans le téléphone avant la fin du temps.` },
        { q: 'Faut-il donner des points pour la vitesse ?', a: `Pour s’amuser, pourquoi pas, à condition de compter le temps sur le téléphone, de l’affichage au toucher, et de le faire vérifier par le serveur. À l’heure d’arrivée, on récompense le meilleur réseau. Pour un lot, évitez : comptez les bonnes réponses et départagez avec une question d’estimation. Et proposez un mode sans chronomètre aux personnes qui ont besoin de plus de temps.` },
        { q: 'Peut-on faire un quiz en arabe et en français à la fois ?', a: `Oui, avec une seule question et plusieurs traductions, pas avec deux quiz séparés. Chaque personne choisit sa langue, et tout le monde se retrouve dans la même liste de résultats. L’écran arabe doit être disposé de droite à gauche en entier, et les lettres A, B, C, D rester les mêmes partout. Faites relire chaque langue par une personne qui la parle.` },
        { q: 'Comment organiser un jeu concours en ligne et départager les ex æquo ?', a: `Écrivez avant l’ouverture : l’heure de fermeture selon le serveur, le nombre de participations par personne, et la façon de départager. Avec trois questions à quatre choix, environ 31 personnes sur 2 000 qui cochent au hasard ont tout juste, dans notre exemple. Prévoyez donc une question d’estimation ou un tirage que l’on peut refaire. Participation gratuite, et règlement relu par une personne compétente.` },
        { q: 'Que peut-on faire des contacts et des données des personnes qui jouent ?', a: `Demandez le moins possible, après le résultat, avec une ligne qui dit à quoi cela servira, et supprimez à la date prévue. Un surnom suffit pour une salle. Pour les obligations exactes, et surtout pour des enfants, adressez-vous à une personne compétente et à l’autorité nationale, l’ANPDP. Cette page ne résume aucune règle.` },
        { q: 'L’IA peut-elle écrire les questions d’un quiz ?', a: `Elle peut écrire de bons brouillons à partir de vos documents, proposer de mauvaises réponses crédibles, traduire, et signaler une question où deux réponses se défendent. Elle peut aussi se tromper avec assurance. Exigez la page d’où vient chaque question, et faites valider chacune par une personne avant de la montrer. Une IA ne publie jamais seule.` },
        { q: 'Quelle différence entre un service de quiz existant et un quiz en ligne entreprise sur mesure ?', a: `Un service existant fait jouer des gens ensemble, tout de suite, et c’est très bien pour cela. Un quiz sur mesure se justifie par ce qu’il y a autour : votre catalogue, votre liste du personnel, vos langues, vos règles de confidentialité, l’endroit où vivent les données, votre marque. Si vous n’avez besoin de rien de tout cela, gardez le service existant.` },
        { q: 'De quoi dépend le budget d’une application de quiz ?', a: `Du type de quiz, du nombre de personnes en même temps, des langues, des liens avec vos autres logiciels, de l’écran de la personne qui anime, du concours et de ses preuves, des règles sur les données. Une page web demande moins qu’une application à installer. Personne ne peut répondre sérieusement sans un périmètre écrit. Demandez-le, avec trois questions et une salle simulée comme première étape.` },
      ] },
    ],
    pullQuotes: [
      { after: 5, text: 'La version mal construite marche très bien le mardi, avec les collègues.' },
      { after: 11, text: 'Une question qui ne change rien sort, ou se pose après le résultat.' },
      { after: 17, text: 'Un tirage sérieux ne demande pas la confiance. Il se refait.' },
    ],
    cta: { eyebrow: 'Votre salle, votre site, votre équipe', title: 'Quelle réponse changerait vraiment quelque chose chez vous ?', body: 'Écrivez trois questions ce soir, et notez à côté ce que vous ferez de chaque réponse. Envoyez-nous le tout, avec le nombre de personnes et les langues. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: L.examen, kind: 'Examen', name: 'Une épreuve qui compte, et sa correction' },
      { href: L.evenement, kind: 'Événement', name: 'Inscriptions, badges et accueil' },
      { href: L.affichage, kind: 'Grand écran', name: 'L’affichage dynamique' },
      { href: L.jeu, kind: 'Jeu', name: 'Créer un jeu mobile, du prototype aux stores' },
      { href: L.formation, kind: 'Formation', name: 'La plateforme de cours en ligne' },
      { href: L.vote, kind: 'Vote', name: 'Quand le choix engage un groupe' },
    ] },
  },
  en: {
    kind: 'Rooms, stands, brands, training, contests, SaaS · Algeria · 2027',
    title: 'Create an online quiz in Algeria (2027): live quiz, company quiz, product-advice quiz, online contest and app',
    dek: 'Writing the question takes five minutes. The work starts after that, when four hundred people answer at the same time, when the slowest phone must not lose, and when the answer has to be useful for something. Here is how to choose the right quiz, make it hold in a real room, and read what people have told you.',
    publishedAt: 'December 2026', readTime: '30 min read', author: 'Symloop', about: ['Create an online quiz', 'Quiz app', 'Quiz software', 'Live quiz', 'Company quiz', 'Marketing quiz', 'Online contest', 'QR code quiz', 'Multiplayer quiz', 'Quiz in Algeria'],
    intro: [
      `**Create an online quiz, and everything is easy until the first question put to a real room.** The ten seconds that follow decide everything: do all the answers arrive, does the slow phone lose, does the screen freeze, and does the result teach anybody anything?`,
      `You run a meeting, a room, or a stand at a trade fair. Or you have a brand, a shop, and you want a quiz on your site that recommends a product or opens a conversation. Or you train a team, and you want to know what was understood. Or you are a media outlet, an association, and you are preparing a contest with a prize. Or you want to launch a quiz app, or a subscription service. This page is for you.`,
      `**One clarification, once.** Contests with a prize, draws, the data of the people who play and minors all have their rules. Ask a lawyer or the competent authority for them, and read the rules of the social network you use. This page summarises none of them. Nor is it about gambling: a stake, a paid entry, a bet, that is not a quiz, and it is not our subject. The room, the players, the shop, the staff quiz and the contest that follow are constructed examples. The pages cited were read in December 2026.`,
    ],
    sections: [
      { heading: 'Four hundred thumbs, ten seconds', body: [
        `A room, one evening. The scene is invented. Four hundred people look at a big screen. The question appears, with four answers, A, B, C, D. For ten seconds, nobody speaks. Four hundred thumbs move.`,
        `Picture a flock of birds above four wires. It comes down in one go, and each bird chooses its wire. **Everybody lands at the same moment. That is what a live quiz is, and that is what is hard about it.** An ordinary website sees its visits go by one after another. Here they arrive all together, and they wait for the answer together.`,
      ], after: [
        `Two ideas carry the whole page. **A quiz is a shared moment:** build it for that moment, not for a quiet average. **And a question only deserves to be asked if its answer changes something:** the result shown, the advice given, the next training session. If the answer changes nothing, the question is decoration.`,
      ] },
      { heading: 'For a class or for friends: tonight, without a developer', body: [
        `An online form or an existing quiz service does this tonight, with no development at all. Write ten questions, try them on one person, fix what they did not understand. Then send the link, or show the QR code.`,
        `Google Forms, for example, can [turn a form into a quiz, with an answer key, points and feedback for each answer](${L.forms}). And for a small room, two excellent tools remain.`,
      ], list: [
        `**Paper.** Four cards per table, A, B, C, D. People raise a card at the signal. No network, no screen, and the answers can be seen at a glance.`,
        `**Raised hands.** For five questions and twenty people, it is the fastest interactive quiz in the world. It has one flaw: everybody watches what the others do.`,
        `**The existing service.** For a party, a birthday, a team meeting, take it. Just read how many people it can hold, and in which languages.`,
      ], after: [
        `The rest is for the cases where that is no longer enough: a full room, a brand to respect, a catalogue to connect, results to keep in your own hands, a prize to give without a dispute.`,
      ] },
      { heading: 'Five quizzes that share one name', body: [
        `“We need a quiz.” Fine, but which one? There are five, and they have almost nothing in common. For each: who plays, what the answer changes, and the failure that spoils it.`,
      ], preOrdered: [
        `**The live quiz, in a room or on a stand.** The audience plays, on their own phones. The answer changes what the screen shows and what the host says. What spoils it: everybody answers, and the screen freezes.`,
        `**The advice quiz, on a website.** One person plays alone, before buying. The answer changes the product suggested. What spoils it: twelve questions, then a contact form where the result should be. It is also called a marketing quiz.`,
        `**The team quiz, after a training session.** Staff play. The answer changes the next session. What spoils it: a public ranking of those who got it wrong.`,
        `**The online contest, with a prize.** A wide audience plays. The answer decides who reaches the last step. What spoils it: thirty perfect scores, one single prize, and no written rule to choose.`,
        `**The app or the SaaS.** Your customers create their own quizzes, and their audiences play them. The answer changes what your customers know. What spoils it: one more tool, which nobody had a reason to choose.`,
      ], after: [
        `And what is not here. A test that counts, with a question bank and marking: [the exam platform](${L.examen}). A game with levels and an engine: [creating a mobile game](${L.jeu}). Lessons, videos, certificates: [the training platform](${L.formation}). Registrations and badges: [event software](${L.evenement}). A choice that commits a group: [online voting](${L.vote}). The question asked after a purchase: [customer satisfaction](${L.satisfaction}).`,
        `**Choose only one of the five to begin with.** A tool that wants to do all five on day one will succeed at none of them.`,
      ] },
      { heading: 'Joining in five seconds', body: [
        `The host says: “Take out your phones.” At that instant, every step too many empties a row. Joining a QR code quiz takes two gestures: scan, write a nickname.`,
      ], list: [
        `**A QR code, and a short code next to it.** The first for those whose camera is ready. The second, four to six characters, for those who sit too far away or whose phone will not read the code.`,
        `**White space around the QR code.** The DENSO WAVE site asks for [a clear margin of four modules on every side](${L.qr}). A module is one small square of the code. A pretty frame stuck against the code is a bad idea.`,
        `**No account, no app to install.** A web page opens, and that is all. Installing an app takes time, space, and a password somebody has forgotten.`,
        `**No twin letters in the short code.** Neither O and 0, nor I and 1. And lower case is accepted.`,
        `**A nickname, with a word filter,** in French, Arabic and Darija, written in Arabic or Latin letters. Some will get through. So the host keeps a button to hide a name.`,
        `**A phone that comes back finds its place.** A call comes in, the screen locks, the page is closed by mistake. The person opens the link again: same nickname, same score, current question.`,
      ], after: [
        `Try it with somebody from outside the trade. Stopwatch in hand, from “take out your phones” to “I’m in”. If they need help, the person is not the problem.`,
      ] },
      { heading: 'Everybody answers, and the room takes off', body: [
        `Here is the part nobody sees. During the ten seconds, an audience likes to watch a counter climb: “212 answers received.” That counter has a cost, and the cost is counted in messages.`,
        `Three ways to show it, constructed example. **One:** every answer is sent at once to every phone. **Two:** every phone receives the counter twice a second. **Three:** only the big screen shows the counter, and each phone receives one single result at the end. **Move the number of phones, and watch the sky.**`,
      ], visual: 'envol', after: [
        `With 400 phones, the first way sends 400 × 400 = 160,000 messages for one single question. The second, 8,000. The third, 400. With 800 phones, the first climbs to 640,000: **twice as many people, four times as many messages.** The other two only double.`,
        `The third way has another merit. People look up. A quiz in a room is watched together, on the big screen, not by each person in their own hand. To choose and run that screen: [digital signage](${L.affichage}).`,
      ] },
      { heading: 'The rehearsal with twenty-five reassures wrongly', body: [
        `Go back to the figure, and move down to 25 phones. The first way sends 625 messages, the second 500. Almost the same thing. **So the badly built version works very well on Tuesday, with colleagues.** It falls over on Thursday, in front of everybody.`,
        `The answer is not a longer rehearsal. It is a rehearsal with the real number of phones. Nobody is going to gather four hundred colleagues, and there is no need: they can be simulated.`,
      ], list: [
        `**A small program plays the part of the audience.** It opens four hundred connections, chooses nicknames, and answers at random within the ten seconds.`,
        `**It is nasty on purpose.** Half the answers arrive in the last second. One phone in ten drops out and comes back. A few send twice.`,
        `**Everything is counted at the end.** Answers sent, answers recorded, duplicates set aside. The numbers must match exactly.`,
        `**Then it starts again with twice the expected audience.** A quiz people talk about fills up.`,
      ], after: [
        `Ask to see this test, on the screen, before you fix the date of the evening. It is the first proof to demand, and it needs no room at all.`,
      ] },
      { heading: 'The room’s Wi-Fi, that great unknown', body: [
        `The Wi-Fi works perfectly at ten in the morning, when the room is empty. At eight in the evening, four hundred phones ask for it at once. A serious quiz assumes the network will be bad, and gets organised.`,
      ], list: [
        `**The next question is loaded in advance,** with its images, and stays hidden. When the time comes, one tiny signal is enough to show it.`,
        `**The right answer never leaves early.** What is inside the phone can be read, even when hidden. It leaves the server when time is up, not before.`,
        `**The person’s answer is kept in the phone,** then sent again until the server says “received”. The screen shows it: “sending”, then “received”.`,
        `**Sent twice, counted once.** Each answer carries a number. The server recognises the duplicate and sets it aside. The full method: [offline synchronisation](${L.horsligne}).`,
        `**A way out.** One simple message: “Is the Wi-Fi full? Switch to mobile data, your place is kept.”`,
        `**And a paper plan for the host.** The questions and answers, printed, and the four cards A, B, C, D. If everything falls over, the evening goes on.`,
      ], after: [
        `Come with this question for the venue: how many phones does your Wi-Fi accept at the same time, here, in this room? If nobody can answer, you have your answer. Plan a separate network for the computer behind the big screen: it is the only device that has no right to fail.`,
      ] },
      { heading: 'The same speed, three networks', body: [
        `Points for speed are fun. But whose speed? Constructed example: three people answer correctly. The first thinks for 3.0 seconds, the second 4.0, the third 5.0. The network takes its own time on top: 2.6 seconds for the first, 0.4 for the second, 0.2 for the third. The rule: 1,000 points, minus 40 per second. **Choose the clock, and see who wins.**`,
      ], visual: 'horloge', after: [
        `By the time of arrival on the server, the first person drops to 776 points and finishes last. Yet they had thought for the shortest time. **What was measured is not their mind, it is their data plan.** With time counted on the phone, from display to press, they have 880 points and move to the front.`,
        `So, the phone’s clock? Yes, but under watch. The clock of a device can be tampered with. So the server checks. It knows the time of arrival, and it has measured this phone’s network. An answer that claims one second of thinking and arrives after seven, on a fast network, is not credible. Nor is an answer given faster than anyone can read. It refuses the impossible, and it keeps a trace.`,
        `**And for a prize, forget speed.** Count the right answers, then break the tie with a question where people give an estimate. Nobody will be disputing a network.`,
      ] },
      { heading: 'Ten seconds, but not for everybody', body: [
        `Ten seconds is short for a person who reads slowly, for a person playing in their second language, for a person who uses a screen reader. A quiz that shuts them out no longer measures what people know.`,
      ], list: [
        `**Outside a live room, leave people time.** The WCAG 2.2 accessibility rules ask that people be able to [turn off, adjust or extend a time limit](${L.timing}), with exceptions, including a real-time event when nothing else is possible.`,
        `**Live, read the question aloud,** and only start the clock when the reading is over.`,
        `**Plan a calm mode.** Same quiz, no countdown, no points for speed. The answers count just the same.`,
        `**Never colour alone.** A, B, C, D are written out, with a letter and a shape. [Colour must not be the only visual way of giving information](${L.couleur}), says the same WCAG. “Press the red one” leaves people outside.`,
        `**Large buttons,** always in the same place. The thumb should not have to aim.`,
        `**No flashing.** The tension comes from the question, not from a restless screen.`,
      ], after: [
        `Do the test with a person who really uses a screen reader. Ten minutes with them teach more than a long report.`,
      ] },
      { heading: 'A good question holds one idea', body: [
        `Before writing, ask yourself one single thing: what will I do with the answer? If nothing comes to mind, move on to the next. After that, the craft is simple.`,
      ], list: [
        `**One idea per question.** “When and why” makes two. The person knows one, not the other, and you will never know which.`,
        `**No traps.** A double negative only measures attention. “Which one is not false?”: no.`,
        `**Answers of the same length.** The longest, the most precise, draws the eye. The audience can guess without knowing.`,
        `**Wrong answers that somebody could believe.** One absurd option turns four choices into three.`,
        `**A reason, shown afterwards.** “It was B, because…” Two lines. This is the moment people learn, and it costs almost nothing.`,
        `**A date on facts that age.** “How many shops do we have?” was right in June. Write down “checked on”, and a person in charge.`,
        `**A source, kept alongside.** The day somebody objects, you open the page instead of arguing.`,
      ], after: [
        `Then the test that does not lie. Give your questions to a person who knows the subject, without the answer key. **If they hesitate between two answers, the question is bad, not the person.**`,
      ] },
      { heading: 'Three languages, one single question', body: [
        `A room in Algiers: some read in Arabic, others in French, and the host speaks Darija. The bad idea would be to make two quizzes. Two quizzes means two lists of results, and a correction forgotten in one of them.`,
      ], list: [
        `**One question, several translations.** One number, one answer key, one result. Each person chooses their language, and can change it halfway through.`,
        `**Arabic runs from right to left, and the whole screen follows:** the buttons, the time bar, the progress. Not only the text.`,
        `**The letters A, B, C, D stay the same everywhere.** Otherwise the host says “answer B”, and half the room looks elsewhere.`,
        `**Numbers, dates and units** are shown the same way in every language of the quiz. A year that reads backwards ruins a good question.`,
        `**Mixed nicknames.** “Sara 16”, “سارة”, “Yanis_DZ” in one list: each must be shown in its own direction.`,
        `**Written Darija has no single spelling.** Very good for the tone, risky for the question itself. Write the question in Arabic or French, and keep Darija for the microphone and the encouragement.`,
      ], after: [
        `Have each language proofread by a person who speaks it, then compare the difficulty. One lost nuance can make an answer wrong. The details of the screens: [an app in Arabic and French](${L.bilingue}).`,
      ] },
      { heading: 'The quiz that advises: every question pays for its place', body: [
        `A change of scene. A shop, constructed example, offers a quiz on its site: “Which appliance for your home?” Five hundred people start. Let us make one simple assumption: at each question, 6% of those still there leave.`,
        `Three questions are essential: the use, the size of the place, the constraint. They change the advice. Somebody suggests five more. **Add them one by one, and watch the wires empty.**`,
      ], visual: 'poteaux', after: [
        `With three questions, about 415 people see their result. Add “New, or to replace?” and “Who uses it?”: 367 are left, and the advice is better. That can be argued either way. Then add the profession, the age and “How did you hear about us?”: 305 are left. **Sixty-two fewer people, and the advice has not changed by one word.**`,
        `The rule fits on one line. **A question that changes nothing goes out, or is asked after the result.** Your own 6% will be a different number. Measure it, question by question: it is the first thing your quiz software should show you.`,
      ] },
      { heading: 'The advice first, the contact afterwards', body: [
        `You know that page. You answer everything, you wait for your result, and a form appears: “Leave your number to find out.” The person closes the tab, and they are right. Their time was taken in exchange for nothing.`,
      ], list: [
        `**Show the result, all of it.** The advice, the reason (“because your room is small and has no window”), and a second option.`,
        `**Then offer, without forcing.** “Would you like this result as a message?” One line says what the contact will be used for, and nothing else is done with it.`,
        `**Honest advice exists too:** “None of our products is right for you.” That is why people will believe the others.`,
        `**The salesperson sees the answers.** The conversation starts in the right place, not at “What are you looking for?”.`,
        `**A contact that leads nowhere is deleted.** Set the date on the day you create the quiz.`,
      ], after: [
        `Connect the quiz to the real catalogue too. Perfect advice towards a product that is out of stock does more harm than no advice. As for the rules on people’s data, they are to be read with [the national authority, the ANPDP](${L.anpdp}).`,
      ] },
      { heading: 'Forty answers, and four stories', body: [
        `An online company quiz, after a training session. Constructed example: forty people, four options. You are handed a success rate. That is not much. The shape of the answers says far more. **Choose a question, and see where the birds land.**`,
      ], visual: 'quatre', after: [
        `**36 on the right answer:** it is known. Stop repeating it, you gain an hour. **11, 10, 10 and 9:** people are guessing. The subject was not taught, or not heard. **27 on the same wrong answer:** that is not chance. There is a shared belief, or your answer key is wrong. Open the key before you open your mouth. **19 and 18 on two answers:** both can be defended. The question is ambiguous. Rewrite it, and count it for nobody.`,
        `Look at hesitation too. A person who goes from B to C, then back to B, is telling you something, even if B is right. A good tool keeps that change, without holding it against them.`,
      ] },
      { heading: 'Monday morning, with no board of losers', body: [
        `The team quiz is there to adjust the training, not to grade people. As soon as somebody fears the result, answers become careful, and you stop learning anything.`,
      ], list: [
        `**Never a public ranking of who got it wrong.** Not on the screen, not in the group chat.`,
        `**Management sees questions, not names.** “Step number 3 is not understood at the Sétif depot”, with enough people in the group for nobody to be recognised.`,
        `**Each person sees their own,** with the reason, and can start again as many times as they like.`,
        `**Three questions every week** are worth more than one big quiz in December.`,
      ], after: [
        `Does being quizzed help people remember? A well-known study suggests it may. In two experiments published in 2006, Roediger and Karpicke compared students who reread a text with others who tried to recall it from memory. [After five minutes, rereading gave a better result; after two days and after one week, it was the opposite](${L.etude}). That was free recall, not boxes to tick: take it as a good reason to come back to a subject, not as a promise.`,
        `If the result has to decide on a post, an authorisation or a grade, you have left the quiz. Read [the page on exams](${L.examen}).`,
      ] },
      { heading: 'A contest stops at one exact second', body: [
        `A multiplayer quiz becomes a contest on the day there is a prize. Then everything that was “more or less” turns into a dispute. A reminder: here, taking part costs nothing. No stake, no ticket, no bet. And the contest rules are proofread by a person whose job it is.`,
      ], list: [
        `**One single clock closes the doors: the server’s.** “Sunday at 20:00:00, Algiers time.” A phone set ten minutes slow changes nothing, and the screen shows the time left according to the server.`,
        `**And the answer sent at 19:59, received at 20:01?** Decide beforehand: accepted up to what delay, or refused. Write it down. Both choices can be defended, silence cannot.`,
        `**One person who plays ten times.** You can ask for a confirmed phone number, allow one entry per number, and spot ten entries from the same device. You cannot prove that two numbers are two people. Say so frankly, and settle it when the prize is handed over.`,
        `**Automated entries.** Limit the pace, spot answers given in an impossible time, add a check only when there is doubt. A person looks at doubtful cases before anything is removed.`,
        `**No hidden advantage.** Sharing with friends or following an account to gain chances: look first at what the social network allows.`,
      ], after: [
        `A contest app also keeps its evidence: every entry with its time of arrival, every removal with its reason and the name of the person who decided it. The model is that of the [audit log](${L.roles}).`,
      ] },
      { heading: 'Thirty-one perfect scores, and nobody knew', body: [
        `You announce: “Three questions, one prize for whoever gets everything right.” Constructed example: 2,000 people play, and let us imagine they all tick at random, with four options per question. How many perfect scores? **Move the number of questions.**`,
      ], visual: 'parfaits', after: [
        `With one question, 500. With two, 125. With three, 31.25 on average, so about 31 perfect people who knew nothing. It takes five questions to come down to about 2. **And in real life, people know some of the answers: the number will be higher still.**`,
        `So there will be ties. That is not a risk, it is almost certain. Decide what happens next before you open, and write it in the rules: a question with an estimate to give (“How many boxes are in this truck?”), where the closest answer wins, or else a draw. And plan for a tie on the estimate as well. It happens.`,
      ] },
      { heading: 'A draw that somebody else can redo', body: [
        `“Chance has chosen…” Who believes it? Not necessarily the person who lost. A serious draw does not ask for trust. It can be redone.`,
        `Internet engineers described such a method for choosing the members of one of their committees at random. The document [RFC 3797](${L.rfc}), published in 2004 for information, looks for a method in which public information lets any person verify the selection. Its spirit can be borrowed.`,
      ], preOrdered: [
        `**Freeze the list.** At closing time, the valid entries are numbered, in a fixed order. Nothing goes in any more, nothing comes out.`,
        `**Write the method, and show it before the draw.** Which calculation, how many names, how many reserves.`,
        `**Name in advance where the chance will come from:** public values that do not exist yet, and over which you have no influence.`,
        `**Draw, then write down the value used.** With the same list, the same value and the same method, another person finds the same names.`,
        `**Draw reserves too, in order.** Somebody will not reply.`,
      ], after: [
        `Then tell the winners in private, with a deadline to reply. In public, a first name and a town are enough, if the person agrees. No phone number on the screen, even “half hidden”. For the frozen list, show the entry number, not people’s data.`,
      ] },
      { heading: 'The person holding the microphone', body: [
        `The audience’s screen is drawn with care, and the host’s is forgotten. The host is standing, under the lights, with one hand free. Their screen has to fit in five buttons.`,
      ], list: [
        `**Next.** Huge. The host sees the coming question and its answer before showing it.`,
        `**Pause.** Somebody asks something, a glass falls. Time stops, everywhere.`,
        `**Cancel this question.** A mistake in the answer key does happen. One gesture, and all the scores are counted again without it. The screen says so simply: “Question 4 cancelled.”`,
        `**Hide a nickname,** before it appears in large letters.`,
        `**Resume.** The computer switches off halfway? Open another device, sign in, and find the same question and the same scores. Nothing lived only in the computer’s memory.`,
      ], after: [
        `Add two things. A separate moderation screen, for a second person, when the audience writes free text: nothing goes up on the big screen without approval. And a real rehearsal: the room, the microphone, the big screen, the lights, both languages. **During the rehearsal, unplug the computer on purpose.** You will know what “Resume” is worth.`,
      ] },
      { heading: 'What remains when the room is empty', body: [
        `The next day, data remains. A nickname, answers, sometimes a number. Decide what becomes of it before the evening, while nobody is attached to it yet.`,
      ], list: [
        `**A room, a stand:** the nickname is enough. Keep the totals per question, erase the nicknames.`,
        `**A team:** a pseudonym or a number, and the list that links that number to a name is kept apart, by one named person only. Or better, no list at all.`,
        `**An advice quiz:** the answers can live without the contact. Separate the two.`,
        `**A contest:** keep what you need to answer a dispute, until a date written in the rules. After that, delete.`,
        `**Children:** ask for no name, no photo, no school. An adult runs the game, and a nickname suggested by the tool avoids the one that says too much. For the rules, ask a competent person.`,
      ], after: [
        `Who sees what? The team that hosts sees the nicknames, marketing sees the contacts given willingly, training sees the questions. Nobody sees everything. And the place where this data lives is chosen at the start: [where to host an application](${L.heberger}).`,
      ] },
      { heading: 'AI writes drafts, a person signs', body: [
        `Give an AI your product sheets, your internal rules, your safety guide. It hands you thirty questions in a short time. That is real help, on one condition: knowing what you do with it.`,
      ], list: [
        `**It proposes from your documents, with the page cited.** “Question 7, from the guide, page 12.” Without a page, the question does not go through.`,
        `**It imagines believable wrong answers.** That is the longest part for a person to write, and a good AI is comfortable with it.`,
        `**It translates,** and a person who speaks the language proofreads.`,
        `**It looks for the flaw.** “Answer C can be defended too, if public holidays are counted.” Excellent proofreading, before your audience does it.`,
        `**It summarises free answers,** by theme, with a few examples to check.`,
      ], after: [
        `**What it does not do: invent a fact, and publish alone.** An AI can write a wrong question with great confidence. Four hundred people will see it on the big screen. So each question is approved by a person, whose name is written down. To write those limits: [the job description of an AI agent](${L.agent}). What Symloop builds in AI is on [the AI page](${L.ai}), and it can stay on your servers if your documents are sensitive.`,
      ] },
      { heading: 'The technical words, and one piece of advice for each', body: [
        `For the person in IT who has just been told “we’re doing a quiz on Thursday”.`,
      ], list: [
        `**Persistent connection, or WebSocket.** The phone and the server keep a line open, and messages pass [without the device having to keep asking](${L.websocket}). Advice: for a live room, yes. For an advice quiz on a site, there is no need.`,
        `**Asking every second.** Simpler, sometimes enough. Advice: four hundred phones asking every second make 400 requests a second, even when nothing is happening. Keep it as a fallback.`,
        `**The server, the only judge.** It holds the time, the answer key and the scores. The phone displays and sends. Advice: look for the answer key in what the phone receives before the end. It must not be there.`,
        `**State in memory, trace in writing.** The game in progress lives in memory, because that is fast. Each answer is also written to a database. Advice: stop the server in the middle of a question, and start it again.`,
        `**Idempotence.** A big word for a simple idea: the same answer received three times counts once. Advice: a unique number, created by the phone.`,
        `**Load test.** Simulated phones. Advice: twice the audience, and half the answers in the last second.`,
        `**Time zones.** Store in universal time, display in Algiers time. Advice: write the time zone in the rules, your audience may also live in Lyon or Montreal.`,
        `**Seed of the draw.** The starting value of a computed chance. Advice: write it down, with the version of the program. Without it, the draw cannot be redone.`,
        `**Cache for images.** Copies close to the audience, so that your server does not send the same photo four hundred times. Advice: prepare them before the evening, and give the files names that do not reveal the answer. Not “answer-B-right.jpg”.`,
      ] },
      { heading: 'You want to launch your own quiz app', body: [
        `Let us speak frankly. Quizzes are a crowded field. Services exist, and your audience may already know one. **One more general quiz tool is hard to justify.** The useful question is not “can we do it?”, but “why would somebody leave the one they have?”`,
      ], list: [
        `**A trade.** Hygiene rules in kitchens, reception in a clinic, safety on a building site. Your questions are ready, up to date, and signed by a person from the trade.`,
        `**A language.** Arabic designed in from the start, right to left, with mixed nicknames and help in Darija. Not a translation added later.`,
        `**A link.** The quiz reads your catalogue, your staff list, your till. That is what a general service cannot guess.`,
        `**A place.** Data that stays on the customer’s servers, because the customer requires it.`,
      ], after: [
        `Find three customers who pay for a first quiz made almost by hand, with a form and your time. If they ask for another, build. Then come sealed-off customers, subscriptions, updates: [building a SaaS](${L.multi}). And if your idea looks more like a game, the list of [Algerian video games](${L.jeux}) shows what is already being created here.`,
      ] },
      { heading: 'When to build nothing', body: [
        `Let us say it simply, it avoids regrets.`,
      ], list: [
        `**One single event, an audience that fits what an existing service offers.** Take it. Put your energy into the questions.`,
        `**A class, a family, friends.** A form, or cards.`,
        `**You have no questions yet.** No software will write them in your place, and ten good questions are worth more than a beautiful empty app.`,
        `**Nobody will read the answers.** Then what you need is not a quiz, it is a coffee break. That is very useful too.`,
        `**You only want phone numbers.** An honest form asks for them better, and faster.`,
      ], after: [
        `**Build when the moment comes back,** every month, in twenty shops, every time a person joins the team. When the quiz has to talk to your products or your lists. When the data must not leave. Or when the quiz is what you sell.`,
      ] },
      { heading: 'Use, connect or build', body: [
        `Three paths. The middle one gets the least attention.`,
      ], list: [
        `**Use an existing service.** To check: the number of people at the same time, Arabic from right to left, full export of the answers, cancelling a question with a recount, and the place where the data lives.`,
        `**Connect.** The existing service runs the game. A small piece of software collects the answers and places them next to your products, your teams, your customers. You only build what exists nowhere else.`,
        `**Build.** When the quiz is yours from end to end: [custom software](${L.sm}), with your rules, your brand, your languages. To weigh it up: [custom or existing software](${L.choisir}).`,
      ], after: [
        `In all three cases, keep your questions in your own hands, in a table you can open: the question, the options, the right one, the reason, the source, the date, the translations. **The tool can be replaced. Three hundred good questions cannot.**`,
      ] },
      { heading: 'Eight steps, each with its proof', body: [
        `Move on when the proof is there, before your eyes. Not when the meeting is over.`,
      ], preOrdered: [
        `**Three questions, one room, simulated phones.** Proof: twice the expected audience answers, half of it in the last second, and the number of answers recorded is exact.`,
        `**Joining.** Proof: ten people who have never seen the tool join on their own, with the QR code or the short code.`,
        `**The cut.** Proof: the Wi-Fi is switched off during a question. The answers kept arrive, and none counts double.`,
        `**The host’s screen.** Proof: the host cancels a question and hides a nickname, without help. Their computer is switched off, they resume on another.`,
        `**The languages.** Proof: the same quiz, played in two languages at once, gives one single list of results.`,
        `**Time and access.** Proof: a person with a screen reader gets to the end, and the game can also be played without seeing the colours.`,
        `**The contest, if you have one.** Proof: a second person redoes the draw, with the frozen list and the value written down, and finds the same names.`,
        `**The real day.** Proof: one page, the day after, that says question by question what was known, guessed, wrongly believed or badly asked, and what you are changing.`,
      ], after: [
        `If that last page is empty, the quiz succeeded as a show. What remains is to make it useful.`,
      ] },
      { heading: 'One page to send, the same to every company', body: [
        `Fifteen lines, half an hour. Fill them in before the first meeting, and send exactly the same page to everybody.`,
      ], preOrdered: [
        `**Which of the five quizzes,** and only one.`,
        `**What the answer changes.** One sentence.`,
        `**The largest number of people at the same time,** and where they are.`,
        `**The room:** the network, the screen, the microphone. Or the website, if there is no room.`,
        `**Ten real questions,** with the answer key and the reason.`,
        `**The languages,** and who proofreads each one.`,
        `**How people join:** nickname, number, team code.`,
        `**The points,** and whether speed counts. If not, write “no”.`,
        `**The contest:** closing time, ties, the draw, and the person who proofread the rules.`,
        `**What is kept,** until when, and who sees it.`,
        `**What has to be connected:** catalogue, staff list, sending messages.`,
        `**Who hosts, who moderates, who approves the questions.** Names.`,
        `**How many times a year.** Once, or every week: the answer changes everything.`,
        `**Where the data must live.**`,
        `**What you do not want.** For example: “no ranking of employees”.`,
      ], after: [
        `To turn it into a document that can be priced and compared: [the specification of an application](${L.cahier}).`,
      ] },
      { heading: 'The best companies to create a quiz app in Algeria', body: [
        `This page ranks nobody. And let us say it plainly: **we have not checked which of these companies have already built a quiz.** Ask them. Here are lists with their sources, so that you know who to write to.`,
      ], list: [
        `**A quiz connected to your products or your teams:** [custom software development](${L.sm}).`,
        `**An app to install, played every week:** [app development companies](${L.apps}), with apps you can check.`,
        `**An advice quiz on your website:** [website creation agencies](${L.sites}).`,
        `**A subscription service:** [SaaS development](${L.saasList}).`,
        `**Something that looks like a game:** [Algerian video games](${L.jeux}), and the studios that sign them.`,
      ], after: [
        `Then seven questions, the same for all of them, ours included.`,
      ], ordered: [
        `**“Show us four hundred phones answering together.”** Simulated, of course. Today, not on the night of the event.`,
        `**“Where is the right answer while the clock is running?”** On the server, and nowhere else.`,
        `**“My phone sends my answer three times. How many do you count?”**`,
        `**“Question 4 is wrong, and we are on question 6. What do you do?”** One gesture, and scores counted again.`,
        `**“Which clock decides?”** The answer must mention the network, not only the stopwatch.`,
        `**“Redo that draw in front of us.”** Same list, same value, same names.`,
        `**“We are leaving. What do we keep: the questions, the answers, the code?”**`,
      ] },
      { heading: 'Symloop: bring three questions', body: [
        `Symloop is a software company in Algiers and Sétif, with more than 100 projects delivered. It builds custom software, iOS and Android apps, web platforms, SaaS and AI systems, including private AI, on the client’s servers or in Europe. **It writes the software. The room, the microphone and the contest rules remain yours.**`,
        `Its way of working comes down to four points.`,
      ], list: [
        `**A written scope before starting:** the quiz chosen, the number of people, the languages, what happens when the network drops, what is kept.`,
        `**A demo every two weeks.** Come with the person who will hold the microphone.`,
        `**Code and accounts in the client’s name.** For another rule, on the questions or the answers for example, have it written into the scope.`,
        `**A rating of 5.0 on Clutch,** which you can read at the source.`,
      ], after: [
        `Look at [software development](${L.soft}) and [mobile apps](${L.mobile}), then [write to us](${L.contact}). Three things are enough: three of your questions, the number of people, and what the answer must change. And if an existing service does the job, take it.`,
      ] },
      { heading: 'The questions people ask before switching on the screen', faq: [
        { q: 'How do I create an online quiz quickly, without a developer?', a: `With an online form or an existing quiz service. Write ten questions, mark the right answers, try the whole thing on one person, then send the link or show the QR code. For a class, a family or a team meeting, that is the right choice. Development is only justified if the quiz comes back, has to be connected to your data, or has to hold in front of a large room.` },
        { q: 'Do I need an app or a web page for a quiz?', a: `A web page, in almost every case: scan, play, nothing to install. An app is justified when the same person comes back every week, when people must play without a network, or when you want to send notifications. For a room or a stand, asking for an installation loses part of the audience before the first question.` },
        { q: 'How many people can play at the same time?', a: `It depends on the way the quiz is built, more than on the size of the server. In our constructed example, 400 phones produce 160,000 messages per question if every answer goes to every phone, and 400 if only the big screen counts. Demand a test with simulated phones, at twice the expected audience, before the day itself.` },
        { q: 'Can we run a quiz in a room with no internet?', a: `Yes, if it is planned. A small server and a Wi-Fi network set up in the room can be enough, with no internet access. That network then has to be tried with the real number of phones. For a small room, cards marked A, B, C, D do the job very well. In every case, print the questions and the answer key for the host.` },
        { q: 'How do we stop people from searching for the answer on the web?', a: `It cannot be prevented completely. In a room, a short time and other people’s eyes are enough. Online, ask questions whose answer is with you: your video, your shop, your guide. Or accept it: searching is already learning. And never let the right answer reach the phone before time is up.` },
        { q: 'Should we give points for speed?', a: `For fun, why not, as long as time is counted on the phone, from display to press, and checked by the server. By the time of arrival, you reward the best network. For a prize, avoid it: count the right answers and break ties with an estimate. And offer a mode without a stopwatch to people who need more time.` },
        { q: 'Can one quiz be in Arabic and French at the same time?', a: `Yes, with one single question and several translations, not with two separate quizzes. Each person chooses their language, and everybody ends up in the same list of results. The Arabic screen must be laid out from right to left in full, and the letters A, B, C, D stay the same everywhere. Have each language proofread by a person who speaks it.` },
        { q: 'How do I run an online contest and break ties?', a: `Write down before opening: the closing time according to the server, the number of entries per person, and the way ties are broken. With three questions and four options, about 31 people out of 2,000 who tick at random get everything right, in our example. So plan a question with an estimate, or a draw that can be redone. Free entry, and rules proofread by a competent person.` },
        { q: 'What can we do with the contacts and data of the people who play?', a: `Ask for as little as possible, after the result, with one line that says what it is for, and delete on the date you set. A nickname is enough for a room. For the exact obligations, and above all for children, contact a competent person and the national authority, the ANPDP. This page summarises no rule.` },
        { q: 'Can AI write the questions of a quiz?', a: `It can write good drafts from your documents, propose believable wrong answers, translate, and point out a question where two answers can be defended. It can also be wrong with confidence. Demand the page each question comes from, and have each one approved by a person before it is shown. An AI never publishes alone.` },
        { q: 'What is the difference between an existing quiz service and a custom company quiz?', a: `An existing service gets people playing together, straight away, and it is very good for that. A custom quiz is justified by what lies around it: your catalogue, your staff list, your languages, your confidentiality rules, the place where the data lives, your brand. If you need none of that, keep the existing service.` },
        { q: 'What does the budget of a quiz app depend on?', a: `On the type of quiz, the number of people at the same time, the languages, the links with your other software, the host’s screen, the contest and its evidence, the rules on data. A web page asks for less than an app to install. Nobody can answer seriously without a written scope. Ask for one, with three questions and a simulated room as the first step.` },
      ] },
    ],
    pullQuotes: [
      { after: 5, text: 'The badly built version works very well on Tuesday, with colleagues.' },
      { after: 11, text: 'A question that changes nothing goes out, or is asked after the result.' },
      { after: 17, text: 'A serious draw does not ask for trust. It can be redone.' },
    ],
    cta: { eyebrow: 'Your room, your website, your team', title: 'Which answer would really change something for you?', body: 'Write three questions tonight, and note next to each what you will do with the answer. Send us the lot, with the number of people and the languages. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. Written scope before starting, a demo every two weeks, code and accounts in your name.' },
    related: { label: 'Also read', items: [
      { href: L.examen, kind: 'Exam', name: 'A test that counts, and its marking' },
      { href: L.evenement, kind: 'Event', name: 'Registrations, badges and reception' },
      { href: L.affichage, kind: 'Big screen', name: 'Digital signage' },
      { href: L.jeu, kind: 'Game', name: 'Creating a mobile game, from prototype to stores' },
      { href: L.formation, kind: 'Training', name: 'The online course platform' },
      { href: L.vote, kind: 'Voting', name: 'When the choice commits a group' },
    ] },
  },
  ar: {
    kind: 'قاعات، أجنحة، علامات تجارية، تكوين، مسابقات، SaaS · الجزائر · 2027',
    title: 'إنشاء كويز إلكتروني في الجزائر (2027): كويز مباشر في القاعة، وكويز للموظفين، وكويز للنصيحة، ومسابقة إلكترونية، وتطبيق',
    dek: 'كتابة السؤال تأخذ خمس دقائق. أما العمل فيبدأ بعدها، حين يجيب أربعمئة شخص في اللحظة نفسها، وحين يجب ألا يخسر أبطأ هاتف، وحين يجب أن يفيد الجواب في شيء. إليك كيف تختار الكويز المناسب، وتجعله يصمد في قاعة حقيقية، وتقرأ ما قاله لك الناس.',
    publishedAt: 'ديسمبر 2026', readTime: '30 دقيقة قراءة', author: 'Symloop', about: ['إنشاء كويز', 'إنشاء اختبار إلكتروني', 'تطبيق مسابقات', 'برنامج مسابقات', 'مسابقة إلكترونية', 'كويز مباشر', 'كويز للشركات', 'كويز تسويقي', 'كويز برمز QR', 'الكويز في الجزائر'],
    intro: [
      `**إنشاء كويز أمر سهل، إلى أن يُطرح أول سؤال على قاعة حقيقية.** الثواني العشر التي تليه تقرر كل شيء: هل تصل كل الأجوبة؟ هل يخسر الهاتف البطيء؟ هل تتجمد الشاشة؟ وهل تعلّم النتيجة أحداً شيئاً؟`,
      `قد تنشّط اجتماعاً أو قاعة أو جناحاً في معرض. أو لديك علامة تجارية أو محل، وتريد في موقعك كويزاً ينصح بمنتج أو يفتح حديثاً. أو تكوّن فريقاً وتريد أن تعرف ما الذي فُهم حقاً. أو أنتم وسيلة إعلام أو جمعية تحضّر مسابقة فيها جائزة. أو تريد إطلاق تطبيق مسابقات، أو خدمة بالاشتراك. هذه الصفحة لك. وهي عن الكويز والألعاب، لا عن مسابقات التوظيف.`,
      `**توضيح واحد، مرة واحدة.** المسابقات ذات الجوائز، والقرعة، وبيانات المشاركين، والقاصرون: لكل ذلك قواعده. اسأل عنها محامياً أو الجهة المختصة، واقرأ شروط شبكة التواصل التي تستعملها. هذه الصفحة لا تلخّص أي قاعدة. وهي لا تتحدث عن القمار: الرهان والمشاركة المدفوعة ليسا كويزاً، وليسا موضوعنا. أما القاعة واللاعبون والمحل وكويز الموظفين والمسابقة فيما يلي فأمثلة مركّبة. والصفحات المذكورة قُرئت في ديسمبر 2026.`,
    ],
    sections: [
      { heading: 'أربعمئة إبهام، عشر ثوانٍ', body: [
        `قاعة ذات مساء. المشهد متخيَّل. أربعمئة شخص ينظرون إلى شاشة كبيرة. يظهر السؤال ومعه أربعة أجوبة: A وB وC وD. وطوال عشر ثوانٍ لا يتكلم أحد. أربعمئة إبهام تتحرك.`,
        `تخيّل سرباً من الطيور فوق أربعة أسلاك. ينزل دفعة واحدة، ويختار كل طائر سلكه. **الجميع يحطّ في اللحظة نفسها. هذا هو الكويز المباشر، وهنا صعوبته.** الموقع العادي يرى زياراته تمر واحدة بعد أخرى. أما هنا فتصل كلها معاً، وتنتظر الجواب معاً.`,
      ], after: [
        `فكرتان تحملان الصفحة كلها. **الكويز لحظة يتقاسمها الناس:** نبنيه لتلك اللحظة، لا لمتوسط هادئ. **والسؤال لا يستحق أن يُطرح إلا إذا كان جوابه يغيّر شيئاً:** النتيجة المعروضة، أو النصيحة، أو التكوين القادم. وإذا كان الجواب لا يغيّر شيئاً، فالسؤال زينة.`,
      ] },
      { heading: 'لقسم أو لأصدقاء: هذا المساء، ومن غير مطوّر', body: [
        `استمارة إلكترونية أو خدمة كويز موجودة تفعل ذلك هذا المساء، من غير أي تطوير. اكتب عشرة أسئلة، وجرّبها على شخص واحد، وصحّح ما لم يفهمه. ثم أرسل الرابط، أو اعرض رمز QR.`,
        `نماذج Google مثلاً تستطيع [تحويل استمارة إلى اختبار، مع مفتاح إجابة ونقاط وملاحظة لكل جواب](${L.forms}). فإنشاء اختبار إلكتروني بسيط لا يحتاج إلى أكثر من ذلك. وللقاعة الصغيرة تبقى أداتان ممتازتان.`,
      ], list: [
        `**الورق.** أربع بطاقات لكل طاولة: A وB وC وD. نرفع البطاقة عند الإشارة. لا شبكة ولا شاشة، والأجوبة تُرى بنظرة واحدة.`,
        `**رفع الأيدي.** لخمسة أسئلة وعشرين شخصاً، هذا أسرع كويز تفاعلي في العالم. وفيه عيب واحد: كل واحد ينظر إلى ما يفعله الآخر.`,
        `**الخدمة الموجودة.** لسهرة أو عيد ميلاد أو اجتماع فريق، خذها. اقرأ فقط كم شخصاً تقبل، وبأي لغات.`,
      ], after: [
        `أما البقية فللحالات التي لا يكفي فيها ذلك: قاعة ممتلئة، أو علامة تجارية يجب احترامها، أو قائمة منتجات يجب ربطها، أو نتائج تريد حفظها عندك، أو جائزة تُسلَّم من غير نزاع.`,
      ] },
      { heading: 'خمسة أنواع تحمل الاسم نفسه', body: [
        `«نحتاج إلى كويز». حسناً، ولكن أيّ كويز؟ هناك خمسة أنواع، ولا يكاد يجمعها شيء. ولكل نوع: من يلعب، وماذا يغيّر الجواب، والعطل الذي يفسده.`,
      ], preOrdered: [
        `**الكويز المباشر، في قاعة أو على جناح.** يلعب الجمهور، كلٌّ على هاتفه. ويغيّر الجواب ما تعرضه الشاشة وما يقوله المنشّط. وما يفسده: الجميع يجيب، والشاشة تتجمد.`,
        `**كويز النصيحة، في موقع.** يلعب شخص وحده قبل الشراء. ويغيّر الجواب المنتج المقترح. وما يفسده: اثنا عشر سؤالاً، ثم استمارة اتصال في مكان النتيجة. ويسمى أيضاً الكويز التسويقي.`,
        `**كويز الفريق، بعد تكوين.** يلعب الموظفون. ويغيّر الجواب التكوين التالي. وما يفسده: ترتيب علني لمن أخطؤوا.`,
        `**المسابقة الإلكترونية، ومعها جائزة.** يلعب جمهور واسع. ويقرر الجواب من يصل إلى المرحلة الأخيرة. وما يفسده: ثلاثون علامة كاملة، وجائزة واحدة، ولا قاعدة مكتوبة للاختيار.`,
        `**التطبيق أو SaaS.** زبائنك ينشئون الكويزات، وجمهورهم يلعب. ويغيّر الجواب ما يعرفه زبائنك. وما يفسده: أداة أخرى لم يكن لأحد سبب ليختارها.`,
      ], after: [
        `وهذا ما لن تجده هنا. اختبار يُحتسب، ببنك أسئلة وتصحيح: [منصة الامتحانات](${L.examen}). لعبة بمستويات ومحرّك: [إنشاء لعبة للهاتف](${L.jeu}). دروس وفيديوهات وشهادات: [منصة التكوين](${L.formation}). تسجيل وشارات: [برنامج تسيير الفعاليات](${L.evenement}). اختيار يُلزم مجموعة: [التصويت الإلكتروني](${L.vote}). السؤال الذي يُطرح بعد الشراء: [رضا الزبائن](${L.satisfaction}).`,
        `**اختر نوعاً واحداً من الخمسة للبداية.** فالأداة التي تريد أن تفعل الخمسة في اليوم الأول لن تنجح في أي منها.`,
      ] },
      { heading: 'الدخول إلى اللعبة في خمس ثوانٍ', body: [
        `يقول المنشّط: «أخرجوا هواتفكم». في هذه اللحظة، كل خطوة زائدة تُفرغ صفاً من المقاعد. والدخول إلى كويز برمز QR حركتان: أمسح الرمز، وأكتب اسماً مستعاراً.`,
      ], list: [
        `**رمز QR، وإلى جانبه رمز قصير.** الأول لمن كانت كاميرته جاهزة. والثاني، من أربعة إلى ستة حروف، لمن يجلس بعيداً أو لا يقرأ هاتفه الرمز.`,
        `**بياض حول رمز QR.** يطلب موقع DENSO WAVE [هامشاً فارغاً بعرض أربع وحدات من كل جهة](${L.qr}). والوحدة مربع صغير واحد من الرمز. أما الإطار الجميل الملتصق بالرمز ففكرة سيئة.`,
        `**لا حساب، ولا تطبيق يُثبَّت.** تُفتح صفحة ويب، وهذا كل شيء. فالتثبيت يطلب وقتاً ومساحة وكلمة سر نسيها صاحبها.`,
        `**لا حروف متشابهة في الرمز القصير.** لا O مع 0، ولا I مع 1. ونقبل الحروف الصغيرة أيضاً.`,
        `**اسم مستعار، مع مصفاة للكلمات،** بالعربية والفرنسية والدارجة، بحروف عربية أو لاتينية. وسيمرّ بعضها رغم ذلك. لذلك يبقى عند المنشّط زر لإخفاء اسم.`,
        `**الهاتف الذي يعود يجد مكانه.** تأتي مكالمة، أو تُقفل الشاشة، أو تُغلق الصفحة خطأً. يفتح الشخص الرابط من جديد: الاسم نفسه، والنقاط نفسها، والسؤال الجاري.`,
      ], after: [
        `جرّب مع شخص من خارج المهنة. والساعة في يدك، من «أخرجوا هواتفكم» إلى «دخلتُ». فإن احتاج إلى مساعدة، فالمشكلة ليست فيه.`,
      ] },
      { heading: 'الجميع يجيب، فتطير القاعة', body: [
        `هذا هو الجزء الذي لا يراه أحد. خلال الثواني العشر يحب الجمهور أن يرى عدّاداً يصعد: «وصل 212 جواباً». لهذا العدّاد ثمن، ويُحسب بالرسائل.`,
        `ثلاث طرق لعرضه، في مثال مركّب. **الأولى:** كل جواب يُرسل فوراً إلى كل هاتف. **الثانية:** كل هاتف يتلقى العدّاد مرتين في الثانية. **الثالثة:** الشاشة الكبيرة وحدها تعرض العدّاد، وكل هاتف يتلقى نتيجة واحدة في النهاية. **غيّر عدد الهواتف، وانظر إلى السماء.**`,
      ], visual: 'envol', after: [
        `مع 400 هاتف، ترسل الطريقة الأولى 400 × 400 = 160,000 رسالة لسؤال واحد. والثانية 8,000. والثالثة 400. ومع 800 هاتف تصعد الأولى إلى 640,000: **ضعف الناس، وأربعة أضعاف الرسائل.** أما الأخريان فتتضاعفان فقط.`,
        `وللطريقة الثالثة فضل آخر. الناس يرفعون رؤوسهم. فكويز القاعة يُشاهَد جماعةً، على الشاشة الكبيرة، لا كل واحد في يده. ولاختيار هذه الشاشة وتسييرها: [الشاشات الرقمية](${L.affichage}).`,
      ] },
      { heading: 'تجربة بخمسة وعشرين هاتفاً تطمئن خطأً', body: [
        `عد إلى الرسم، وانزل إلى 25 هاتفاً. ترسل الطريقة الأولى 625 رسالة، والثانية 500. الأمر نفسه تقريباً. **فالنسخة السيئة البناء تعمل جيداً يوم الثلاثاء مع الزملاء.** ثم تسقط يوم الخميس أمام الجميع.`,
        `ليس المطلوب تجربة أطول. المطلوب تجربة بالعدد الحقيقي من الهواتف. لن يجمع أحد أربعمئة زميل، ولا حاجة إلى ذلك: نحاكيهم.`,
      ], list: [
        `**برنامج صغير يلعب دور الجمهور.** يفتح أربعمئة اتصال، ويختار أسماء، ويجيب عشوائياً خلال الثواني العشر.`,
        `**وهو مشاكس عن قصد.** نصف الأجوبة يصل في الثانية الأخيرة. وهاتف من كل عشرة ينقطع ثم يعود. وبعضها يرسل مرتين.`,
        `**وفي النهاية نعدّ.** الأجوبة المرسلة، والأجوبة المسجلة، والمكررات المستبعدة. ويجب أن تتطابق الأرقام تماماً.`,
        `**ثم نعيد بضعف الجمهور المنتظر.** فالكويز الذي يتحدث عنه الناس يمتلئ.`,
      ], after: [
        `اطلب أن ترى هذه التجربة على الشاشة قبل أن تحدد تاريخ السهرة. هي أول دليل تطالب به، ولا تحتاج إلى أي قاعة.`,
      ] },
      { heading: 'شبكة القاعة، ذلك المجهول الكبير', body: [
        `شبكة Wi-Fi تعمل جيداً في العاشرة صباحاً والقاعة فارغة. وفي الثامنة مساءً يطلبها أربعمئة هاتف في وقت واحد. الكويز الجاد يفترض أن الشبكة ستكون سيئة، ويستعد لذلك.`,
      ], list: [
        `**السؤال التالي يُحمَّل مسبقاً،** بصوره، ويبقى مخفياً. وحين يحين الوقت تكفي إشارة صغيرة جداً لإظهاره.`,
        `**أما الجواب الصحيح فلا يُرسل قبل وقته أبداً.** ما يوجد داخل الهاتف يمكن قراءته، ولو كان مخفياً. يغادر الخادم حين ينتهي الوقت، لا قبل ذلك.`,
        `**جواب الشخص يُحفظ في الهاتف،** ثم يُعاد إرساله إلى أن يقول الخادم «وصل». والشاشة تُظهر ذلك: «جارٍ الإرسال» ثم «وصل».`,
        `**أُرسل مرتين، ويُحتسب مرة.** كل جواب يحمل رقماً. فيتعرف الخادم على المكرر ويستبعده. الطريقة الكاملة: [المزامنة دون اتصال](${L.horsligne}).`,
        `**مخرج للطوارئ.** رسالة بسيطة: «الشبكة مزدحمة؟ انتقل إلى بيانات الهاتف، مكانك محفوظ».`,
        `**وخطة ورقية للمنشّط.** الأسئلة والأجوبة مطبوعة، والبطاقات الأربع A وB وC وD. فإن سقط كل شيء تستمر السهرة.`,
      ], after: [
        `اطرح هذا السؤال على صاحب القاعة: كم هاتفاً تقبل شبكتكم في وقت واحد، هنا، في هذه القاعة؟ وإن لم يستطع أحد أن يجيب، فقد حصلت على الجواب. وخصّص شبكة منفصلة لحاسوب الشاشة الكبيرة: هو الجهاز الوحيد الذي لا يحق له أن يسقط.`,
      ] },
      { heading: 'السرعة نفسها، وثلاث شبكات', body: [
        `نقاط السرعة ممتعة. ولكن أي سرعة؟ مثال مركّب: ثلاثة أشخاص أجابوا جواباً صحيحاً. الأول فكّر 3.0 ثوانٍ، والثاني 4.0، والثالث 5.0. والشبكة تأخذ وقتها فوق ذلك: 2.6 ثانية للأول، و0.4 للثاني، و0.2 للثالث. القاعدة: 1,000 نقطة، ناقص 40 عن كل ثانية. **اختر الساعة، وانظر من يفوز.**`,
      ], visual: 'horloge', after: [
        `بحسب ساعة الوصول إلى الخادم، ينزل الأول إلى 776 نقطة ويأتي أخيراً. ومع ذلك فقد فكّر أقصر مدة. **لم نقس ذكاءه، بل قسنا اشتراكه في الإنترنت.** وحين يُحسب الوقت على الهاتف، من ظهور السؤال إلى اللمس، يحصل على 880 نقطة ويتقدم.`,
        `ساعة الهاتف إذن؟ نعم، ولكن تحت المراقبة. فساعة الجهاز يمكن التلاعب بها. لذلك يتحقق الخادم. هو يعرف ساعة الوصول، وقد قاس شبكة هذا الهاتف. فالجواب الذي يعلن ثانية واحدة من التفكير ويصل بعد سبع ثوانٍ، على شبكة سريعة، لا يُصدَّق. وكذلك الجواب الذي جاء أسرع من أن يُقرأ السؤال. يرفض الخادم المستحيل، ويحتفظ بالأثر.`,
        `**أما إن كانت هناك جائزة، فانسَ السرعة.** عُدّ الأجوبة الصحيحة، ثم افصل بين المتعادلين بسؤال فيه تقدير. ولن ينازعك أحد في شبكة.`,
      ] },
      { heading: 'عشر ثوانٍ، ولكن ليس للجميع', body: [
        `عشر ثوانٍ مدة قصيرة لمن يقرأ ببطء، ولمن يلعب بلغته الثانية، ولمن يستعمل قارئ شاشة. والكويز الذي يستبعدهم لا يقيس ما يعرفه الناس.`,
      ], list: [
        `**خارج القاعة المباشرة، اترك الوقت.** تطلب قواعد إتاحة الوصول WCAG 2.2 أن يستطيع المستعمل [إلغاء المهلة أو ضبطها أو تمديدها](${L.timing})، مع استثناءات، منها الحدث المباشر حين لا يوجد بديل.`,
        `**وفي المباشر، اقرأ السؤال بصوت عالٍ،** ولا تُطلق الوقت إلا بعد نهاية القراءة.`,
        `**وفّر وضعاً هادئاً.** الكويز نفسه، من غير عدّ تنازلي ولا نقاط على السرعة. والأجوبة تُحتسب بالطريقة نفسها.`,
        `**لا تعتمد على اللون وحده أبداً.** A وB وC وD تُكتب بحرف وشكل. وتقول القواعد نفسها إن [اللون يجب ألا يكون الوسيلة البصرية الوحيدة لنقل المعلومة](${L.couleur}). وعبارة «اضغطوا على الأحمر» تترك أشخاصاً في الخارج.`,
        `**أزرار كبيرة،** في المكان نفسه دائماً. يجب ألا يحتاج الإبهام إلى التصويب.`,
        `**لا وميض.** التشويق يأتي من السؤال، لا من شاشة مضطربة.`,
      ], after: [
        `جرّب مع شخص يستعمل قارئ الشاشة فعلاً. عشر دقائق معه تعلّمك أكثر من تقرير طويل.`,
      ] },
      { heading: 'السؤال الجيد فكرة واحدة', body: [
        `قبل أن تكتب، اسأل نفسك شيئاً واحداً: ماذا سأفعل بالجواب؟ وإن لم يخطر ببالك شيء، فانتقل إلى السؤال التالي. وبعد ذلك تصبح الصنعة بسيطة.`,
      ], list: [
        `**فكرة واحدة لكل سؤال.** «متى ولماذا» سؤالان. الشخص يعرف أحدهما دون الآخر، ولن تعرف أبداً أيهما.`,
        `**لا فخاخ.** النفي المزدوج لا يقيس إلا الانتباه. «أيها ليس خاطئاً؟»: لا.`,
        `**أجوبة متساوية الطول.** الأطول والأدق يجذب العين. فقد يخمّن الجمهور من غير أن يعرف.`,
        `**أجوبة خاطئة يمكن أن يصدّقها أحد.** جواب سخيف واحد يحوّل أربعة خيارات إلى ثلاثة.`,
        `**سبب يظهر بعد الجواب.** «كان الجواب B، لأن…» سطران. هذه هي اللحظة التي نتعلم فيها، ولا تكلّف شيئاً تقريباً.`,
        `**تاريخ على الحقائق التي تشيخ.** «كم محلاً لدينا؟» كان الجواب صحيحاً في جوان. اكتب «تم التحقق في»، واسم شخص مسؤول.`,
        `**مصدر محفوظ إلى جانب السؤال.** يوم يعترض أحد، تفتح الصفحة بدل أن تجادل.`,
      ], after: [
        `ثم التجربة التي لا تخدع. أعطِ أسئلتك لشخص يعرف الموضوع، من غير مفتاح الإجابة. **إن تردد بين جوابين، فالعيب في السؤال لا في الشخص.**`,
      ] },
      { heading: 'ثلاث لغات، وسؤال واحد', body: [
        `قاعة في الجزائر العاصمة: بعض الحاضرين يقرأ بالعربية، وبعضهم بالفرنسية، والمنشّط يتكلم بالدارجة. الفكرة السيئة هي إعداد كويزين. فكويزان يعنيان قائمتي نتائج، وتصحيحاً يُنسى في إحداهما.`,
      ], list: [
        `**سؤال واحد وعدة ترجمات.** رقم واحد، ومفتاح إجابة واحد، ونتيجة واحدة. كل شخص يختار لغته، ويستطيع تغييرها في منتصف الطريق.`,
        `**العربية من اليمين إلى اليسار، والشاشة كلها تتبعها:** الأزرار، وشريط الوقت، ومؤشر التقدم. لا النص وحده.`,
        `**الحروف A وB وC وD تبقى نفسها في كل مكان.** وإلا قال المنشّط «الجواب B» ونظر نصف القاعة إلى مكان آخر.`,
        `**الأرقام والتواريخ والوحدات** تظهر بالطريقة نفسها في كل لغات الكويز. فالسنة التي تُقرأ معكوسة تفسد سؤالاً جيداً.`,
        `**أسماء مختلطة.** «Sara 16» و«سارة» و«Yanis_DZ» في قائمة واحدة: كل اسم يجب أن يظهر في اتجاهه.`,
        `**الدارجة المكتوبة ليس لها إملاء واحد.** هي جميلة للنبرة، وخطرة على السؤال نفسه. اكتب السؤال بالعربية أو بالفرنسية، واحتفظ بالدارجة للميكروفون والتشجيع.`,
      ], after: [
        `اطلب من شخص يتكلم كل لغة أن يراجعها، ثم قارن الصعوبة. ففارق دقيق يضيع قد يجعل الجواب خاطئاً. وتفاصيل الشاشات هنا: [تطبيق بالعربية والفرنسية](${L.bilingue}).`,
      ] },
      { heading: 'كويز ينصح: كل سؤال يدفع ثمن مكانه', body: [
        `نغيّر المشهد. محل، في مثال مركّب، يعرض في موقعه كويزاً: «أي جهاز يناسب بيتك؟» يبدأه خمسمئة شخص. لنضع فرضية بسيطة: عند كل سؤال يغادر 6% من الباقين.`,
        `ثلاثة أسئلة لا غنى عنها: الاستعمال، ومساحة المكان، والقيد. هي تغيّر النصيحة. ثم يُقترح عليك أن تضيف خمسة. **أضفها واحداً بعد آخر، وانظر إلى الأسلاك وهي تفرغ.**`,
      ], visual: 'poteaux', after: [
        `بثلاثة أسئلة يرى النتيجة نحو 415 شخصاً. أضف «جديد أم استبدال؟» و«من يستعمله؟»: يبقى 367، والنصيحة أفضل. هذا قابل للنقاش. ثم أضف المهنة والعمر و«كيف عرفتنا؟»: يبقى 305. **أقل بـ62 شخصاً، ولم تتغير كلمة واحدة في النصيحة.**`,
        `القاعدة في سطر واحد. **السؤال الذي لا يغيّر شيئاً يخرج، أو يُطرح بعد النتيجة.** ونسبة 6% ستكون عندك رقماً آخر. قسها سؤالاً بسؤال: هي أول ما ينبغي أن يُظهره لك برنامج الكويز.`,
      ] },
      { heading: 'النصيحة أولاً، ومعلومات الاتصال بعدها', body: [
        `أنت تعرف تلك الصفحة. نجيب عن كل شيء، وننتظر النتيجة، فتظهر استمارة: «اترك رقمك لتكتشفها». يغلق الشخص الصفحة، ومعه حق. أُخذ وقته مقابل لا شيء.`,
      ], list: [
        `**اعرض النتيجة كاملة.** النصيحة، وسببها («لأن غرفتك صغيرة وبلا نافذة»)، واحتمال ثانٍ.`,
        `**ثم اعرض من غير إلزام.** «هل تريد هذه النتيجة في رسالة؟» وسطر واحد يقول فيمَ ستُستعمل معلومة الاتصال، ولا يُفعل بها شيء آخر.`,
        `**والنصيحة الصادقة موجودة أيضاً:** «لا يناسبك أي من منتجاتنا». ولهذا سيصدّق الناس بقية النصائح.`,
        `**البائع يرى الأجوبة.** فيبدأ الحديث من المكان الصحيح، لا من «عمّ تبحث؟».`,
        `**معلومة الاتصال التي لا تُستعمل تُحذف.** حدّد التاريخ يوم تنشئ الكويز.`,
      ], after: [
        `واربط الكويز بقائمة المنتجات الحقيقية. فالنصيحة المثالية نحو منتج نفد تضرّ أكثر من غياب النصيحة. أما قواعد بيانات الأشخاص فتُقرأ عند [السلطة الوطنية لحماية المعطيات ذات الطابع الشخصي ANPDP](${L.anpdp}).`,
      ] },
      { heading: 'أربعون جواباً، وأربع قصص', body: [
        `كويز إلكتروني في مؤسسة بعد تكوين. مثال مركّب: أربعون شخصاً، وأربعة خيارات. تُسلَّم إليك نسبة نجاح. وهذا قليل. فشكل الأجوبة يقول أكثر بكثير. **اختر سؤالاً، وانظر أين تحطّ الطيور.**`,
      ], visual: 'quatre', after: [
        `**36 على الجواب الصحيح:** الأمر معروف. كفّ عن تكراره، فتربح ساعة. **11 و10 و10 و9:** الناس يخمّنون. لم يُشرح الموضوع، أو لم يُسمع. **27 على الجواب الخاطئ نفسه:** ليست هذه صدفة. هناك اعتقاد مشترك، أو أن مفتاح الإجابة خاطئ. افتح المفتاح قبل أن تفتح فمك. **19 و18 على جوابين:** كلاهما يمكن الدفاع عنه. السؤال ملتبس. أعد كتابته، ولا تحتسبه لأحد.`,
        `وانظر إلى التردد أيضاً. من ينتقل من B إلى C ثم يعود إلى B يقول لك شيئاً، حتى لو كان B صحيحاً. والأداة الجيدة تحفظ هذا التغيير من غير أن تلوم صاحبه.`,
      ] },
      { heading: 'صباح الأحد، من غير لوحة للخاسرين', body: [
        `كويز الفريق يفيد في ضبط التكوين، لا في تنقيط الناس. وما إن يخاف أحد من النتيجة حتى تصبح الأجوبة حذرة، فلا تتعلم شيئاً.`,
      ], list: [
        `**لا ترتيب علنياً أبداً لمن أخطؤوا.** لا على الشاشة، ولا في مجموعة الرسائل.`,
        `**الإدارة ترى أسئلة لا أسماء.** «الخطوة رقم 3 غير مفهومة في مستودع سطيف»، مع عدد كافٍ في المجموعة حتى لا يُعرف أحد.`,
        `**كل شخص يرى أجوبته،** مع السبب، ويستطيع الإعادة كما يشاء.`,
        `**ثلاثة أسئلة كل أسبوع** خير من كويز كبير في ديسمبر.`,
      ], after: [
        `هل يساعد السؤال على التذكر؟ دراسة معروفة تدعو إلى الظن بذلك. ففي تجربتين نُشرتا سنة 2006، قارن Roediger وKarpicke بين طلبة أعادوا قراءة نص وطلبة حاولوا استرجاعه من الذاكرة. [بعد خمس دقائق أعطت إعادة القراءة نتيجة أفضل، وبعد يومين وبعد أسبوع كان العكس](${L.etude}). وكان ذلك استرجاعاً حراً، لا خانات تُختار: خذه سبباً جيداً للعودة إلى الموضوع، لا وعداً.`,
        `وإن كانت النتيجة ستقرر منصباً أو ترخيصاً أو علامة، فقد غادرت الكويز. اقرأ [صفحة الامتحانات](${L.examen}).`,
      ] },
      { heading: 'المسابقة تتوقف عند ثانية محددة', body: [
        `يصبح الكويز الجماعي مسابقة يوم تكون فيه جائزة. وعندها يتحول كل ما كان «تقريباً» إلى نزاع. وللتذكير: المشاركة هنا مجانية. لا رهان ولا تذكرة ولا مقابل. وشروط المسابقة يراجعها شخص هذه مهنته.`,
      ], list: [
        `**ساعة واحدة تغلق الأبواب: ساعة الخادم.** «الأحد على الساعة 20:00:00 بتوقيت الجزائر». والهاتف المتأخر عشر دقائق لا يغيّر شيئاً، والشاشة تعرض الوقت الباقي بحسب الخادم.`,
        `**والجواب الذي أُرسل في 19:59 ووصل في 20:01؟** قرّر من قبل: مقبول إلى أي مهلة، أو مرفوض. واكتب ذلك. كلا الخيارين يمكن الدفاع عنه، أما السكوت فلا.`,
        `**شخص واحد يلعب عشر مرات.** يمكن طلب رقم هاتف مؤكَّد، ومشاركة واحدة لكل رقم، ورصد عشر مشاركات من جهاز واحد. ولا يمكن إثبات أن رقمين هما شخصان. قل ذلك بصراحة، واحسمه عند تسليم الجائزة.`,
        `**مشاركات آلية.** حدّد الوتيرة، وارصد الأجوبة التي جاءت في وقت مستحيل، ولا تضف تحققاً إلا عند الشك. وشخص ينظر في الحالات المشكوك فيها قبل أي استبعاد.`,
        `**لا امتياز خفياً.** المشاركة مع الأصدقاء أو متابعة حساب لزيادة الحظوظ: انظر أولاً إلى ما تسمح به شبكة التواصل.`,
      ], after: [
        `وبرنامج مسابقات جيد يحفظ أدلته أيضاً: كل مشاركة وساعة وصولها، وكل استبعاد وسببه واسم من قرره. والنموذج هو [سجل التدقيق](${L.roles}).`,
      ] },
      { heading: 'إحدى وثلاثون علامة كاملة، ولا أحد كان يعرف', body: [
        `تعلن: «ثلاثة أسئلة، وجائزة لمن يصيب كل الأجوبة». مثال مركّب: يلعب 2,000 شخص، ولنتخيل أنهم جميعاً يجيبون عشوائياً، وأمامهم أربعة خيارات لكل سؤال. كم علامة كاملة؟ **غيّر عدد الأسئلة.**`,
      ], visual: 'parfaits', after: [
        `بسؤال واحد 500. وبسؤالين 125. وبثلاثة أسئلة 31.25 في المتوسط، أي نحو 31 علامة كاملة لأشخاص لا يعرفون شيئاً. ونحتاج إلى خمسة أسئلة لننزل إلى نحو 2. **وفي الواقع يعرف الناس بعض الأجوبة: فسيكون العدد أكبر.**`,
        `سيكون هناك تعادل إذن. ليس هذا احتمالاً ضعيفاً، بل يكاد يكون مؤكداً. قرّر ما يلي قبل الافتتاح، واكتبه في الشروط: سؤال فيه تقدير («كم صندوقاً في هذه الشاحنة؟») يفوز فيه الأقرب، أو قرعة. وتوقّع التعادل في التقدير أيضاً. فهو يحدث.`,
      ] },
      { heading: 'قرعة يستطيع غيرك أن يعيدها', body: [
        `«اختار الحظ…» من يصدق ذلك؟ ليس بالضرورة من خسر. القرعة الجادة لا تطلب الثقة. إنها تُعاد.`,
        `وصف مهندسو الإنترنت طريقة كهذه لاختيار أعضاء إحدى لجانهم عشوائياً. فالوثيقة [RFC 3797](${L.rfc})، المنشورة سنة 2004 على سبيل الإعلام، تبحث عن طريقة تسمح فيها معلومات علنية لأي شخص بأن يتحقق من الاختيار. ويمكن أن نستلهم روحها.`,
      ], preOrdered: [
        `**جمّد القائمة.** عند الإغلاق تُرقَّم المشاركات المقبولة بترتيب ثابت. لا يدخل شيء بعدها ولا يخرج شيء.`,
        `**اكتب الطريقة، واعرضها قبل القرعة.** أي حساب، وكم اسماً، وكم احتياطياً.`,
        `**عيّن مسبقاً مصدر العشوائية:** قيم علنية لم توجد بعد، ولا تأثير لك عليها.`,
        `**اسحب، ثم سجّل القيمة المستعملة.** بالقائمة نفسها والقيمة نفسها والطريقة نفسها، يجد شخص آخر الأسماء نفسها.`,
        `**واسحب احتياطيين أيضاً، بالترتيب.** فهناك من لن يرد.`,
      ], after: [
        `ثم أخبر الفائزين على انفراد، مع مهلة للرد. وأمام الناس يكفي الاسم الأول والمدينة، إذا وافق الشخص. ولا رقم هاتف على الشاشة، ولو «نصف مخفي». وللقائمة المجمّدة اعرض رقم المشاركة، لا بيانات الناس.`,
      ] },
      { heading: 'الشخص الذي يمسك الميكروفون', body: [
        `نرسم شاشة الجمهور بعناية، وننسى شاشة المنشّط. هو واقف تحت الأضواء، وله يد واحدة حرة. يجب أن تكون شاشته خمسة أزرار.`,
      ], list: [
        `**التالي.** زر ضخم. ويرى المنشّط السؤال القادم وجوابه قبل عرضه.`,
        `**توقف مؤقت.** شخص يسأل، وكأس يسقط. فيتوقف الوقت في كل مكان.`,
        `**إلغاء هذا السؤال.** الخطأ في مفتاح الإجابة يحدث. حركة واحدة، وتُحسب كل النقاط من جديد من دونه. وتقول الشاشة ببساطة: «أُلغي السؤال 4».`,
        `**إخفاء اسم مستعار،** قبل أن يظهر بحروف كبيرة.`,
        `**استئناف.** انطفأ الحاسوب في المنتصف؟ نفتح جهازاً آخر، ونسجّل الدخول، فنجد السؤال نفسه والنقاط نفسها. لم يكن أي شيء في ذاكرة الحاسوب وحدها.`,
      ], after: [
        `وأضف شيئين. شاشة إشراف منفصلة لشخص ثانٍ حين يكتب الجمهور نصاً حراً: لا يصعد شيء إلى الشاشة الكبيرة من غير موافقة. وتجربة حقيقية: القاعة والميكروفون والشاشة الكبيرة والإضاءة واللغتان. **وأثناء التجربة، افصل الحاسوب عمداً.** عندها تعرف قيمة زر «استئناف».`,
      ] },
      { heading: 'ما يبقى حين تفرغ القاعة', body: [
        `في الغد تبقى بيانات. اسم مستعار، وأجوبة، وأحياناً رقم. قرّر مصيرها قبل السهرة، ما دام لا أحد متعلقاً بها بعد.`,
      ], list: [
        `**قاعة أو جناح:** يكفي الاسم المستعار. احتفظ بالمجاميع لكل سؤال، وامحُ الأسماء.`,
        `**فريق:** اسم مستعار أو رقم، والقائمة التي تربط الرقم بالاسم تُحفظ منفصلة عند شخص واحد معيَّن. والأفضل ألا تكون هناك قائمة أصلاً.`,
        `**كويز نصيحة:** الأجوبة تعيش من غير معلومات الاتصال. افصل بينهما.`,
        `**مسابقة:** احتفظ بما يلزم للرد على اعتراض، إلى تاريخ مكتوب في الشروط. وبعدها يُحذف.`,
        `**أطفال:** لا تطلب اسماً ولا صورة ولا مدرسة. بالغ يدير اللعبة، والاسم المستعار الذي تقترحه الأداة يجنّبنا الاسم الذي يكشف أكثر مما يجب. أما القواعد فاسأل عنها شخصاً مختصاً.`,
      ], after: [
        `من يرى ماذا؟ فريق التنشيط يرى الأسماء المستعارة، والتسويق يرى معلومات الاتصال التي أُعطيت طوعاً، والتكوين يرى الأسئلة. لا أحد يرى كل شيء. والمكان الذي تعيش فيه هذه البيانات يُختار في البداية: [أين تستضيف تطبيقك](${L.heberger}).`,
      ] },
      { heading: 'الذكاء الاصطناعي يكتب مسودات، والإنسان يوقّع', body: [
        `أعطِ الذكاء الاصطناعي بطاقات منتجاتك ونظامك الداخلي ودليل السلامة عندك. يعطيك ثلاثين سؤالاً في وقت قصير. هذه مساعدة حقيقية، بشرط واحد: أن تعرف ما تفعله بها.`,
      ], list: [
        `**يقترح انطلاقاً من وثائقك، مع ذكر الصفحة.** «السؤال 7، من الدليل، الصفحة 12». ومن غير صفحة لا يمر السؤال.`,
        `**يتخيل أجوبة خاطئة قابلة للتصديق.** هذا أطول جزء على من يكتب، والذكاء الاصطناعي الجيد مرتاح فيه.`,
        `**يترجم،** وشخص يتكلم اللغة يراجع.`,
        `**يبحث عن الثغرة.** «الجواب C يمكن الدفاع عنه أيضاً إذا احتسبنا أيام العطل». مراجعة ممتازة، قبل أن يقوم بها جمهورك.`,
        `**يلخص الأجوبة الحرة** بحسب المواضيع، مع أمثلة للتحقق.`,
      ], after: [
        `**ما لا يفعله: أن يخترع معلومة، وأن ينشر وحده.** قد يكتب الذكاء الاصطناعي سؤالاً خاطئاً بثقة كبيرة. وسيراه أربعمئة شخص على الشاشة الكبيرة. لذلك يوافق شخص على كل سؤال، ويُسجَّل اسمه. ولكتابة هذه الحدود: [بطاقة وظيفة وكيل الذكاء الاصطناعي](${L.agent}). وما تبنيه Symloop في الذكاء الاصطناعي تجده في [صفحة الذكاء الاصطناعي](${L.ai})، ويمكن أن يبقى على خوادمك إن كانت وثائقك حساسة.`,
      ] },
      { heading: 'كلمات التقنية، ونصيحة لكل كلمة', body: [
        `لمن يعمل في المعلوماتية وقيل له للتو: «سننظم كويزاً يوم الخميس».`,
      ], list: [
        `**الاتصال الدائم، أو WebSocket.** يُبقي الهاتف والخادم خطاً مفتوحاً، فتمر الرسائل [من غير أن يعيد الجهاز السؤال كل مرة](${L.websocket}). النصيحة: للقاعة المباشرة نعم. ولكويز النصيحة في موقع، لا حاجة إليه.`,
        `**السؤال كل ثانية.** أبسط، ويكفي أحياناً. النصيحة: أربعمئة هاتف تسأل كل ثانية تساوي 400 طلب في الثانية، حتى حين لا يحدث شيء. احتفظ به احتياطاً.`,
        `**الخادم هو الحَكَم الوحيد.** عنده الساعة ومفتاح الإجابة والنقاط. والهاتف يعرض ويرسل. النصيحة: ابحث عن مفتاح الإجابة فيما يتلقاه الهاتف قبل النهاية. يجب ألا يكون هناك.`,
        `**الحالة في الذاكرة، والأثر مكتوب.** اللعبة الجارية تعيش في الذاكرة لأنها سريعة. وكل جواب يُكتب أيضاً في قاعدة بيانات. النصيحة: أوقف الخادم في وسط سؤال، ثم شغّله من جديد.`,
        `**تكرار بلا أثر (Idempotence).** كلمة كبيرة لفكرة بسيطة: الجواب نفسه إن وصل ثلاث مرات يُحتسب مرة. النصيحة: رقم فريد ينشئه الهاتف.`,
        `**اختبار الحِمل.** هواتف محاكاة. النصيحة: ضعف الجمهور، ونصف الأجوبة في الثانية الأخيرة.`,
        `**المناطق الزمنية.** نسجّل بالتوقيت العالمي، ونعرض بتوقيت الجزائر. النصيحة: اكتب المنطقة الزمنية في الشروط، فقد يعيش جمهورك أيضاً في ليون أو مونتريال.`,
        `**بذرة القرعة.** القيمة التي تنطلق منها عشوائية محسوبة. النصيحة: سجّلها مع نسخة البرنامج. فمن دونها لا تُعاد القرعة.`,
        `**ذاكرة مؤقتة للصور.** نسخ قريبة من الجمهور، حتى لا يرسل خادمك الصورة نفسها أربعمئة مرة. النصيحة: حضّرها قبل السهرة، وسمّ الملفات بأسماء لا تكشف الجواب. لا «answer-B-right.jpg».`,
      ] },
      { heading: 'تريد إطلاق تطبيق مسابقات خاص بك', body: [
        `لنتكلم بصراحة. الكويز ميدان مزدحم. هناك خدمات موجودة، وربما يعرف جمهورك إحداها. **ومن الصعب تبرير أداة كويز عامة أخرى.** السؤال المفيد ليس «هل نستطيع؟»، بل «لماذا يترك أحد الخدمة التي عنده؟»`,
      ], list: [
        `**مهنة.** قواعد النظافة في المطبخ، والاستقبال في عيادة، والسلامة في ورشة بناء. أسئلتك جاهزة ومحدَّثة، ويوقّعها شخص من المهنة.`,
        `**لغة.** العربية حاضرة في التصميم منذ البداية، من اليمين إلى اليسار، مع أسماء مختلطة ومساعدة بالدارجة. لا ترجمة تُضاف في الأخير.`,
        `**ربط.** الكويز يقرأ قائمة منتجاتك، وقائمة موظفيك، وصندوق البيع عندك. وهذا ما لا تستطيع خدمة عامة أن تخمّنه.`,
        `**مكان.** بيانات تبقى على خوادم الزبون، لأن الزبون يشترط ذلك.`,
      ], after: [
        `ابحث عن ثلاثة زبائن يدفعون مقابل كويز أول يكاد يكون مصنوعاً باليد، باستمارة وبوقتك. فإن طلبوا آخر، فابنِ. ثم يأتي الفصل بين الزبائن والاشتراكات والتحديثات: [بناء SaaS](${L.multi}). وإن كانت فكرتك أقرب إلى لعبة، فقائمة [الألعاب الجزائرية](${L.jeux}) تُظهر ما يُصنع هنا.`,
      ] },
      { heading: 'متى لا تبني شيئاً', body: [
        `لنقلها ببساطة، فهذا يجنّب الندم.`,
      ], list: [
        `**حدث واحد، وجمهور تتسع له خدمة موجودة.** خذها. وضع طاقتك في الأسئلة.`,
        `**قسم أو عائلة أو أصدقاء.** استمارة، أو بطاقات.`,
        `**ليست لديك أسئلة بعد.** لن يكتبها أي برنامج مكانك، وعشرة أسئلة جيدة خير من تطبيق جميل فارغ.`,
        `**لن يقرأ أحد الأجوبة.** إذن لا تحتاج إلى كويز، بل إلى استراحة قهوة. وهي مفيدة جداً أيضاً.`,
        `**تريد أرقام هواتف فقط.** استمارة صادقة تطلبها أفضل وأسرع.`,
      ], after: [
        `**ابنِ حين تعود اللحظة،** كل شهر، وفي عشرين محلاً، ومع كل شخص ينضم إلى الفريق. وحين يجب أن يتحدث الكويز مع منتجاتك أو قوائمك. وحين يجب ألا تخرج البيانات. أو حين يكون الكويز هو ما تبيعه.`,
      ] },
      { heading: 'تستعمل، أو تربط، أو تبني', body: [
        `ثلاث طرق. وأوسطها أقلها حظاً من الانتباه.`,
      ], list: [
        `**تستعمل خدمة موجودة.** تحقق من: عدد الأشخاص في وقت واحد، والعربية من اليمين إلى اليسار، والتصدير الكامل للأجوبة، وإلغاء سؤال مع إعادة الحساب، والمكان الذي تعيش فيه البيانات.`,
        `**تربط.** الخدمة الموجودة تدير اللعبة. وبرنامج صغير يأخذ الأجوبة ويضعها إلى جانب منتجاتك وفرقك وزبائنك. فلا تبني إلا ما لا يوجد في أي مكان.`,
        `**تبني.** حين يكون الكويز لك من أوله إلى آخره: [برنامج على المقاس](${L.sm})، بقواعدك وعلامتك ولغاتك. وللموازنة بين الأمرين: [على المقاس أم برنامج موجود](${L.choisir}).`,
      ], after: [
        `وفي الحالات الثلاث احتفظ بأسئلتك عندك، في جدول تستطيع فتحه: السؤال، والخيارات، والجواب الصحيح، والسبب، والمصدر، والتاريخ، والترجمات. **الأداة تُستبدل. أما ثلاثمئة سؤال جيد فلا.**`,
      ] },
      { heading: 'ثماني خطوات، ولكل خطوة دليلها', body: [
        `نتقدم حين يكون الدليل أمام أعيننا. لا حين ينتهي الاجتماع.`,
      ], preOrdered: [
        `**ثلاثة أسئلة، وقاعة واحدة، وهواتف محاكاة.** الدليل: يجيب ضعف الجمهور المنتظر، ونصفه في الثانية الأخيرة، وعدد الأجوبة المسجلة صحيح تماماً.`,
        `**الدخول.** الدليل: عشرة أشخاص لم يروا الأداة من قبل يدخلون وحدهم، برمز QR أو بالرمز القصير.`,
        `**الانقطاع.** الدليل: نقطع الشبكة أثناء سؤال. فتصل الأجوبة المحفوظة، ولا يُحتسب أي منها مرتين.`,
        `**شاشة المنشّط.** الدليل: يلغي سؤالاً ويخفي اسماً من غير مساعدة. ثم نطفئ حاسوبه، فيستأنف على جهاز آخر.`,
        `**اللغات.** الدليل: الكويز نفسه، بلغتين في الوقت نفسه، يعطي قائمة نتائج واحدة.`,
        `**الوقت وإتاحة الوصول.** الدليل: شخص يستعمل قارئ شاشة يصل إلى النهاية، ويمكن اللعب أيضاً من غير رؤية الألوان.`,
        `**المسابقة، إن وُجدت.** الدليل: شخص ثانٍ يعيد القرعة بالقائمة المجمّدة والقيمة المسجلة، فيجد الأسماء نفسها.`,
        `**اليوم الحقيقي.** الدليل: صفحة في الغد تقول، سؤالاً بسؤال، ما كان معروفاً، وما كان تخميناً، وما كان اعتقاداً خاطئاً، وما كان سؤالاً سيئ الصياغة، وما الذي ستغيّره.`,
      ], after: [
        `فإن كانت الصفحة الأخيرة فارغة، فقد نجح الكويز عرضاً. ويبقى أن تجعله مفيداً.`,
      ] },
      { heading: 'صفحة واحدة ترسلها كما هي إلى كل شركة', body: [
        `خمسة عشر سطراً، ونصف ساعة. املأها قبل أول موعد، وأرسل الصفحة نفسها تماماً إلى الجميع.`,
      ], preOrdered: [
        `**أي نوع من الخمسة،** واحد فقط.`,
        `**ماذا يغيّر الجواب.** جملة واحدة.`,
        `**أكبر عدد من الأشخاص في وقت واحد،** وأين هم.`,
        `**القاعة:** الشبكة والشاشة والميكروفون. أو الموقع، إن لم تكن هناك قاعة.`,
        `**عشرة أسئلة حقيقية،** مع مفتاح الإجابة والسبب.`,
        `**اللغات،** ومن يراجع كل واحدة.`,
        `**كيف يدخل الناس:** اسم مستعار، أو رقم، أو رمز فريق.`,
        `**النقاط،** وهل تُحتسب السرعة. وإن لم تكن، فاكتب «لا».`,
        `**المسابقة:** ساعة الإغلاق، والتعادل، والقرعة، ومن راجع الشروط.`,
        `**ما يُحفظ،** وإلى متى، ومن يراه.`,
        `**ما يجب ربطه:** قائمة المنتجات، وقائمة الموظفين، وإرسال الرسائل.`,
        `**من ينشّط، ومن يشرف، ومن يوافق على الأسئلة.** أسماء.`,
        `**كم مرة في السنة.** مرة واحدة أو كل أسبوع: الجواب يغيّر كل شيء.`,
        `**أين يجب أن تعيش البيانات.**`,
        `**ما لا تريده.** مثلاً: «لا ترتيب للموظفين».`,
      ], after: [
        `ولتحويلها إلى وثيقة يمكن تسعيرها ومقارنتها: [دفتر شروط التطبيق](${L.cahier}).`,
      ] },
      { heading: 'أفضل الشركات لإنشاء تطبيق كويز في الجزائر', body: [
        `هذه الصفحة لا ترتّب أحداً. ولنقلها بوضوح: **لم نتحقق أيُّ هذه الشركات سبق أن بنت كويزاً.** اسألها. وهذه قوائم مع مصادرها، لتعرف إلى من تكتب.`,
      ], list: [
        `**كويز مربوط بمنتجاتك أو بفرقك:** [تطوير البرمجيات على المقاس](${L.sm}).`,
        `**تطبيق يُثبَّت ويُلعب كل أسبوع:** [شركات تطوير التطبيقات](${L.apps})، مع تطبيقات يمكن التحقق منها.`,
        `**كويز نصيحة في موقعك:** [وكالات إنشاء المواقع](${L.sites}).`,
        `**خدمة بالاشتراك:** [تطوير SaaS](${L.saasList}).`,
        `**شيء يشبه لعبة:** [الألعاب الجزائرية](${L.jeux})، والاستوديوهات التي تصنعها.`,
      ], after: [
        `ثم سبعة أسئلة، هي نفسها للجميع، ونحن منهم.`,
      ], ordered: [
        `**«أرونا أربعمئة هاتف تجيب معاً».** محاكاة طبعاً. اليوم، لا مساء الحدث.`,
        `**«أين يوجد الجواب الصحيح بينما الوقت يجري؟»** على الخادم، ولا في أي مكان آخر.`,
        `**«هاتفي يرسل جوابي ثلاث مرات. كم مرة تحتسبونه؟»**`,
        `**«السؤال 4 خاطئ، ونحن الآن في السؤال 6. ماذا تفعلون؟»** حركة واحدة، ونقاط تُحسب من جديد.`,
        `**«أي ساعة هي الحَكَم؟»** يجب أن يذكر الجواب الشبكة، لا المؤقت وحده.`,
        `**«أعيدوا هذه القرعة أمامنا».** القائمة نفسها، والقيمة نفسها، والأسماء نفسها.`,
        `**«سنغادر. ماذا يبقى لنا: الأسئلة، والأجوبة، والكود؟»**`,
      ] },
      { heading: 'Symloop: أحضر ثلاثة أسئلة', body: [
        `Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. تبني البرامج على المقاس، وتطبيقات iOS وAndroid، ومنصات الويب، وSaaS، وأنظمة الذكاء الاصطناعي، ومنها ذكاء اصطناعي خاص على خوادم العميل أو في أوروبا. **هي تكتب البرنامج. أما القاعة والميكروفون وشروط المسابقة فتبقى لكم.**`,
        `وطريقة عملها أربع نقاط.`,
      ], list: [
        `**نطاق مكتوب قبل البدء:** نوع الكويز، وعدد الأشخاص، واللغات، وما يحدث حين تسقط الشبكة، وما يُحفظ.`,
        `**عرض كل أسبوعين.** احضر مع الشخص الذي سيمسك الميكروفون.`,
        `**الكود والحسابات باسم العميل.** وإن أردت قاعدة أخرى، على الأسئلة أو الأجوبة مثلاً، فاطلب كتابتها في النطاق.`,
        `**تقييم 5.0 على Clutch،** ويمكنك قراءته في مصدره.`,
      ], after: [
        `انظر إلى [تطوير البرمجيات](${L.soft}) و[تطبيقات الهاتف](${L.mobile})، ثم [اكتب إلينا](${L.contact}). ثلاثة أشياء تكفي: ثلاثة من أسئلتك، وعدد الأشخاص، وما يجب أن يغيّره الجواب. وإن كانت خدمة موجودة تفي بالغرض، فخذها.`,
      ] },
      { heading: 'أسئلة تُطرح قبل تشغيل الشاشة', faq: [
        { q: 'كيف يمكن إنشاء كويز بسرعة ومن غير مطوّر؟', a: `باستمارة إلكترونية أو بخدمة كويز موجودة. اكتب عشرة أسئلة، وحدّد الأجوبة الصحيحة، وجرّب الكل على شخص واحد، ثم أرسل الرابط أو اعرض رمز QR. ولقسم أو عائلة أو اجتماع فريق، هذا هو الاختيار الصحيح. ولا مبرر للتطوير إلا إذا كان الكويز يتكرر، أو يجب ربطه ببياناتك، أو يجب أن يصمد أمام قاعة كبيرة.` },
        { q: 'هل يحتاج الكويز إلى تطبيق أم إلى صفحة ويب؟', a: `صفحة ويب، في كل الحالات تقريباً: نمسح الرمز ونلعب، ولا شيء يُثبَّت. ويصبح التطبيق مبرراً حين يعود الشخص نفسه كل أسبوع، أو حين يجب اللعب من غير شبكة، أو حين تريد إرسال إشعارات. وفي قاعة أو على جناح، طلب التثبيت يُفقدك جزءاً من الجمهور قبل أول سؤال.` },
        { q: 'كم شخصاً يستطيع اللعب في الوقت نفسه؟', a: `يتوقف ذلك على طريقة بناء الكويز أكثر من حجم الخادم. في مثالنا المركّب، ينتج 400 هاتف 160,000 رسالة لكل سؤال إذا ذهب كل جواب إلى كل هاتف، و400 فقط إذا كانت الشاشة الكبيرة وحدها تعدّ. طالب بتجربة بهواتف محاكاة، بضعف الجمهور المنتظر، قبل اليوم المحدد.` },
        { q: 'هل يمكن تنظيم كويز في قاعة بلا إنترنت؟', a: `نعم، إذا خُطط لذلك. قد يكفي خادم صغير وشبكة Wi-Fi تُركَّب في القاعة، من غير اتصال بالإنترنت. ويجب عندها تجربة هذه الشبكة بالعدد الحقيقي من الهواتف. وللقاعة الصغيرة تفي بطاقات A وB وC وD بالغرض تماماً. وفي كل الحالات اطبع الأسئلة ومفتاح الإجابة للمنشّط.` },
        { q: 'كيف نمنع الناس من البحث عن الجواب في الإنترنت؟', a: `لا يمكن منع ذلك تماماً. في القاعة يكفي وقت قصير ونظرات الآخرين. وعبر الإنترنت اطرح أسئلة جوابها عندك: في فيديو لك، أو في محلك، أو في دليلك. أو اقبل الأمر: فالبحث تعلّم. ولا تدع الجواب الصحيح يصل إلى الهاتف قبل نهاية الوقت أبداً.` },
        { q: 'هل نعطي نقاطاً على السرعة؟', a: `للتسلية، ولم لا، بشرط أن يُحسب الوقت على الهاتف، من ظهور السؤال إلى اللمس، وأن يتحقق منه الخادم. أما بحسب ساعة الوصول فأنت تكافئ أفضل شبكة. وإن كانت هناك جائزة فتجنّب ذلك: عُدّ الأجوبة الصحيحة وافصل بين المتعادلين بسؤال فيه تقدير. ووفّر وضعاً بلا مؤقت لمن يحتاج إلى وقت أطول.` },
        { q: 'هل يمكن أن يكون الكويز بالعربية والفرنسية معاً؟', a: `نعم، بسؤال واحد وعدة ترجمات، لا بكويزين منفصلين. كل شخص يختار لغته، ويلتقي الجميع في قائمة نتائج واحدة. ويجب أن تُرتَّب الشاشة العربية كلها من اليمين إلى اليسار، وأن تبقى الحروف A وB وC وD نفسها في كل مكان. واطلب من شخص يتكلم كل لغة أن يراجعها.` },
        { q: 'كيف ننظم مسابقة إلكترونية ونفصل بين المتعادلين؟', a: `اكتب قبل الافتتاح: ساعة الإغلاق بحسب الخادم، وعدد المشاركات لكل شخص، وطريقة الفصل. بثلاثة أسئلة وأربعة خيارات، يصيب كل الأجوبة نحو 31 شخصاً من 2,000 يجيبون عشوائياً، في مثالنا. فخطّط لسؤال فيه تقدير، أو لقرعة يمكن إعادتها. والمشاركة مجانية، والشروط يراجعها شخص مختص.` },
        { q: 'ماذا نفعل بمعلومات الاتصال وبيانات المشاركين؟', a: `اطلب أقل ما يمكن، بعد النتيجة، مع سطر يقول فيمَ ستُستعمل، واحذفها في التاريخ المحدد. ويكفي اسم مستعار في القاعة. أما الواجبات الدقيقة، وخصوصاً مع الأطفال، فاسأل عنها شخصاً مختصاً والسلطة الوطنية ANPDP. هذه الصفحة لا تلخّص أي قاعدة.` },
        { q: 'هل يستطيع الذكاء الاصطناعي كتابة أسئلة الكويز؟', a: `يستطيع كتابة مسودات جيدة من وثائقك، واقتراح أجوبة خاطئة قابلة للتصديق، والترجمة، والتنبيه إلى سؤال يمكن الدفاع فيه عن جوابين. ويستطيع أيضاً أن يخطئ بثقة. طالب بالصفحة التي جاء منها كل سؤال، واجعل شخصاً يوافق على كل واحد قبل عرضه. الذكاء الاصطناعي لا ينشر وحده أبداً.` },
        { q: 'ما الفرق بين خدمة كويز موجودة وكويز على المقاس لمؤسسة؟', a: `الخدمة الموجودة تجعل الناس يلعبون معاً فوراً، وهي جيدة جداً لذلك. أما الكويز على المقاس فيبرره ما حوله: قائمة منتجاتك، وقائمة موظفيك، ولغاتك، وقواعد السرية عندك، ومكان البيانات، وعلامتك. وإن لم تحتج إلى شيء من ذلك، فاحتفظ بالخدمة الموجودة.` },
        { q: 'علامَ تتوقف ميزانية تطبيق كويز؟', a: `على نوع الكويز، وعدد الأشخاص في وقت واحد، واللغات، والربط ببرامجك الأخرى، وشاشة المنشّط، والمسابقة وأدلتها، وقواعد البيانات الشخصية. وصفحة الويب تطلب أقل من تطبيق يُثبَّت. ولا يستطيع أحد أن يجيب بجدّ من غير نطاق مكتوب. اطلبه، على أن تكون الخطوة الأولى ثلاثة أسئلة وقاعة محاكاة.` },
      ] },
    ],
    pullQuotes: [
      { after: 5, text: 'النسخة السيئة البناء تعمل جيداً يوم الثلاثاء مع الزملاء.' },
      { after: 11, text: 'السؤال الذي لا يغيّر شيئاً يخرج، أو يُطرح بعد النتيجة.' },
      { after: 17, text: 'القرعة الجادة لا تطلب الثقة. إنها تُعاد.' },
    ],
    cta: { eyebrow: 'قاعتك وموقعك وفريقك', title: 'أي جواب سيغيّر عندك شيئاً حقاً؟', body: 'اكتب ثلاثة أسئلة هذا المساء، واكتب بجانب كل سؤال ما ستفعله بجوابه. أرسل إلينا ذلك مع عدد الأشخاص واللغات. Symloop، شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. نطاق مكتوب قبل البدء، وعرض كل أسبوعين، والكود والحسابات باسمك.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.examen, kind: 'امتحان', name: 'اختبار يُحتسب، وتصحيحه' },
      { href: L.evenement, kind: 'فعالية', name: 'التسجيل والشارات والاستقبال' },
      { href: L.affichage, kind: 'الشاشة الكبيرة', name: 'الشاشات الرقمية' },
      { href: L.jeu, kind: 'لعبة', name: 'إنشاء لعبة للهاتف، من النموذج إلى المتاجر' },
      { href: L.formation, kind: 'تكوين', name: 'منصة الدروس الإلكترونية' },
      { href: L.vote, kind: 'تصويت', name: 'حين يُلزم الاختيار مجموعة' },
    ] },
  },
};

const KEYWORDS = "créer un quiz en ligne, application quiz, logiciel quiz, quiz interactif, quiz en direct, quiz en ligne entreprise, quiz marketing, jeu concours en ligne, application jeu concours, quiz avec QR code, quiz multijoueur, quiz Algérie, create an online quiz, quiz app, quiz software, live quiz, company quiz, online contest Algeria, إنشاء كويز, إنشاء اختبار إلكتروني, تطبيق مسابقات, برنامج مسابقات, مسابقة إلكترونية, كويز في الجزائر";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}

export async function getStaticProps({ locale }) {
  return { props: { ...(await serverSideTranslations(locale, ['common'])) } };
}
