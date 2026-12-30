import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/logiciel-psychologue-algerie-2027-application-psychologue-en-ligne-agenda-seances-notes.mjs';

const SLUG = 'logiciel-psychologue-algerie-2027-application-psychologue-en-ligne-agenda-seances-notes';
const FIGURES = ['volets', 'couloir', 'rappel', 'facade', 'porte'];
const DATE = '2026-12-28';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  sm: '/developpement-logiciel-sur-mesure-algerie/',
  apps: '/top-entreprises-developpement-application-algerie/',
  saas: '/developpement-saas-algerie/',
  free: '/freelance-algerie/',
  listmed: '/logiciels-cabinet-medical-algerie/',
  appmed: '/applications-medicales-algerie/',
  cabinet: '/blog/logiciel-de-gestion-cabinet-medical-algerie-2027-agenda-salle-d-attente-dossier-patient-ordonnances-imprimees-recettes-du-jour-qui-voit-quoi/',
  kine: '/blog/logiciel-kine-algerie-2027-application-seances-prescrites-bilan-exercices-a-domicile-agenda/',
  resa: '/blog/meme-creneau-reserve-deux-fois-reservation-en-ligne-application-algerie-2027-creneaux-verrou-tenue-acompte-liste-d-attente-rappels/',
  roles: '/blog/roles-droits-journal-d-audit-application-algerie-2027-qui-voit-quoi-qui-modifie-quoi-qui-a-change-ce-prix-acces-par-agence-approbations/',
  relation: '/blog/comment-creer-une-plateforme-de-mise-en-relation-algerie-2027-application-artisans-services-a-domicile-densite-verification-paiement-especes/',
  transcription: '/blog/logiciel-transcription-audio-en-texte-algerie-2027-compte-rendu-de-reunion-ia-arabe-darija/',
  securiser: '/blog/comment-securiser-une-application-mobile-ou-web-en-algerie-2027-donnees-clients-acces-verifies-sur-le-serveur-mots-de-passe-haches-mises-a-jour/',
  notifs: '/blog/notifications-application-algerie-2027-push-sms-whatsapp-boite-in-app-quel-canal-pour-quel-message-pourquoi-elles-n-arrivent-pas-cout-par-envoi/',
  bilingue: '/blog/application-en-arabe-et-en-francais-algerie-2027-droite-a-gauche-chiffres-dates-polices-traductions-darija-ce-qu-on-construit/',
  llm: '/blog/deployer-un-modele-ia-sur-ses-serveurs-algerie-2027-llm-prive-quel-modele-quelle-machine-cout-par-requete-quand-rester-sur-une-api/',
  backup: '/blog/si-le-serveur-meurt-demain-algerie-2027-sauvegardes-restauration-testee-perte-maximale-delai-de-reprise-copie-inalterable/',
  paiement: '/blog/integrer-paiement-en-ligne-cib-edahabia-application-algerie-2027-page-de-paiement-confirmation-webhook-etats-de-commande-rapprochement-remboursement/',
  cahier: '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/',
  choisir: '/blog/entreprise-developpement-logiciel-algerie-2027-sur-mesure-ou-logiciel-existant-comment-choisir/',
  android: 'https://developer.android.com/develop/ui/compose/notifications/create-notification',
  secure: 'https://developer.android.com/security/fraud-prevention/activities',
  ios: 'https://support.apple.com/guide/iphone/change-notification-settings-iph7c3d96bab/ios',
  rtc: 'https://www.rfc-editor.org/rfc/rfc8827',
  owasp: 'https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html',
  whoai: 'https://www.who.int/publications/i/item/9789240029200',
  whodig: 'https://www.who.int/publications/i/item/9789241550505',
};

const CONTENT = {
  fr: {
    kind: 'Psychologues, centres, écoles, plateformes · Agenda, séances en ligne, notes · Algérie · 2027',
    title: 'Logiciel psychologue en Algérie (2027) : agenda, séances en ligne, notes protégées et rappels discrets',
    dek: 'La porte du cabinet ferme bien. Le secret, lui, peut sortir par un rappel, un agenda ou une salle d’attente. Voici comment construire un logiciel de psychologue qui laisse passer ce qu’il faut, et rien de plus.',
    publishedAt: 'Décembre 2026', readTime: '34 min de lecture', author: 'Symloop', about: ['Logiciel psychologue', 'Application psychologue', 'Application psychologue en ligne', 'Logiciel gestion cabinet psychologue', 'Logiciel psychologue libéral', 'Application thérapie en ligne', 'Psychologue en ligne Algérie', 'Notes de séance', 'Confidentialité'],
    intro: [
      `**Un logiciel psychologue tient l’agenda, les rappels, le dossier et les notes de séance d’un cabinet, sans montrer à quiconque plus que nécessaire.** Il peut aussi ouvrir une salle pour les séances en ligne.`,
      `**Vous cherchez de l’aide pour vous-même, ou pour quelqu’un qui compte pour vous ?** Cette page parle de logiciel, elle ne peut pas vous aider. Parlez-en dès aujourd’hui à un médecin, à un ou une psychologue, à un centre de santé public ou à une personne en qui vous avez confiance. Si vous êtes en danger maintenant, contactez les services d’urgence ou allez aux urgences les plus proches.`,
      `La suite s’adresse à celles et ceux qui préparent un outil : une personne qui reçoit seule, avec un agenda en papier, un téléphone et des cahiers ; la direction d’un cabinet ou d’un centre ; l’équipe qui veut créer une application pour des séances à distance ; une école, une entreprise ou une association qui propose une écoute ; et la personne de l’informatique à qui l’on demande : « Un programme médical ordinaire suffit-il ? »`,
      `**Une précision, une seule fois.** Le cabinet, les personnes, les horaires, les réponses et tous les comptes qui suivent sont des exemples construits. Les pages officielles citées ont été lues le 28 décembre 2026. Nous écrivons « la personne suivie », et non « patient » ou « client » : le mot convient au cabinet, à l’école et à l’entreprise. Les données de santé et l’exercice de la profession ont leurs règles en Algérie : demandez à un professionnel, cette page n’en résume aucune.`,
    ],
    sections: [
      { heading: 'La porte ferme bien, et pourtant', body: [
        `La scène est construite pour l’exemple. Un cabinet, trois psychologues, un secrétariat. Les murs sont épais, la porte est bonne. Personne n’entend rien depuis le couloir.`,
        `Un mardi, un téléphone s’allume sur un bureau, au travail : « Rappel : votre séance chez la psychologue demain à 14 h, suite de… » Un collègue passait par là. Au cabinet, l’agenda partagé dit, à côté de chaque nom, pourquoi la personne vient. Et dans la salle d’attente, deux personnes qui se connaissent se croisent, parce que les séances se suivent sans une minute entre elles.`,
      ], after: [
        `Personne n’a ouvert la porte. Le secret est sorti par le logiciel.`,
        `Pensez à un moucharabieh, cet écran de bois tourné. Il laisse passer l’air et la lumière. Il ne montre pas qui est derrière. Chaque ouverture a été choisie, une par une. Un bon outil se construit ainsi, autour de quatre idées. Les murs tiennent : ce sont les petites choses qui fuient, un message, un agenda, une salle d’attente, une ligne sur un reçu. Chacun voit ce que sa tâche demande, et le logiciel dit qui a regardé. Les notes de séance ne sont pas un champ comme un autre. **Et l’application aide à venir et à revenir : elle ne remplace jamais la personne qui écoute.**`,
      ] },
      { heading: 'Avant tout : un agenda en papier suffit peut-être', body: [
        `Vous recevez seul ou seule, quelques séances par semaine ? Un agenda en papier dans un tiroir fermé à clé, et un calendrier sur le téléphone sans aucun nom, seulement « occupé », peuvent très bien suffire. Vous n’avez alors besoin ni de cette page, ni de nous.`,
        `Voici les signes que ce moment passe.`,
      ], list: [
        `**Vous rappelez les personnes le soir,** une par une, et il vous arrive d’en oublier une.`,
        `**Quelqu’un d’autre prend vos rendez-vous,** et doit donc ouvrir votre agenda.`,
        `**Deux personnes partagent une salle,** et l’heure se négocie dans le couloir.`,
        `**Vous retrouvez mal une note** écrite il y a huit mois.`,
        `**Vous recevez aussi à distance,** et les liens partent depuis votre messagerie personnelle.`,
        `**Vous craignez de perdre le cahier.** Un cahier n’a pas de copie.`,
      ], after: [
        `Deux signes ou davantage, et la suite vous concerne. **Sinon, gardez votre agenda, fermez le tiroir, et revenez dans un an.**`,
      ] },
      { heading: 'Cinq pièces, et une seule pour commencer', body: [
        `« Application psychologue », « logiciel de gestion de cabinet de psychologue », « logiciel pour psychologue libéral », « application de thérapie en ligne » : derrière ces mots, on retrouve cinq pièces.`,
      ], preOrdered: [
        `**L’agenda.** Qui vient, quand, dans quelle salle, avec quelle pause. Il ne dit jamais pourquoi.`,
        `**Les rappels.** Un message court, sans rien de personnel, et une façon simple de répondre « je ne pourrai pas ».`,
        `**Le dossier.** Les coordonnées, l’accord signé, les documents reçus, les règlements.`,
        `**Les notes de séance.** À part, fermées, sous la garde de la personne qui écoute.`,
        `**Le lien entre deux séances.** Un exercice, un document, une date. Peu de choses.`,
      ], after: [
        `**Commencez par l’agenda et les rappels.** C’est la partie que tout le monde utilise chaque jour, et celle qui contient le moins de choses intimes. On apprend à se servir de l’outil sans rien risquer de grave. Les notes viennent ensuite, ou restent dans le cahier. La salle en ligne vient quand le reste est calme.`,
      ] },
      { heading: 'Six lieux d’écoute, six outils différents', body: [
        `Cherchez votre ligne : le geste qui compte, ce que l’on craint, ce qui tue le projet.`,
      ], preOrdered: [
        `**Une personne qui exerce seule.** Le geste : voir sa journée d’un coup d’œil, puis fermer. La crainte : passer ses soirées à remplir des champs. Ce qui tue le projet : un outil pensé pour une clinique.`,
        `**Un cabinet de plusieurs psychologues.** Le geste : partager les salles sans partager les dossiers. La crainte : qu’un collègue lise ce qui ne le regarde pas. Ce qui tue le projet : un seul mot de passe pour tout le monde.`,
        `**Un centre avec orthophonistes et psychomotriciens.** Le geste : un enfant, trois rendez-vous, un seul déplacement. La crainte : tout mélanger dans un même dossier. Ce qui tue le projet : les mêmes champs imposés à trois métiers.`,
        `**Une école.** Le geste : un élève demande à parler, sans que la classe le sache. La crainte : une liste qui circule. Ce qui tue le projet : brancher l’outil sur le logiciel des notes et des absences.`,
        `**Une entreprise qui propose une écoute.** Le geste : prendre rendez-vous sans passer par les ressources humaines. La crainte : que l’employeur sache qui a appelé. Ce qui tue le projet : un rapport qui permet de deviner un nom, dans une équipe de quatre.`,
        `**Une plateforme en ligne.** Le geste : trouver quelqu’un de sérieux, dans sa langue, à une heure possible. La crainte : une personne non qualifiée derrière une belle photo. Ce qui tue le projet : grandir plus vite que les vérifications.`,
      ], after: [
        `Pour l’entreprise, une règle simple aide beaucoup : elle reçoit un nombre de séances, jamais une liste, et rien du tout quand le nombre est trop petit. **Écrivez ce seuil dans le contrat avec les psychologues, avant de choisir un outil.**`,
      ] },
      { heading: 'Douze volets : qui ouvre quoi', body: [
        `Prenons un dossier d’exemple et découpons-le en 12 éléments : le nom et le téléphone, l’heure, la salle ou le lien, le nom du psychologue, la première demande avec les mots de la personne, les notes, les documents reçus, la lettre de synthèse, les montants, le proche à prévenir, l’accord signé, et le journal qui dit qui a ouvert le dossier.`,
        `Chaque élément est un volet. Selon la personne qui regarde, il est ouvert, entrouvert ou fermé. **Changez la personne.**`,
      ], visual: 'volets', after: [
        `Psychologue en charge : 11 volets ouverts, et les montants réduits à « réglé » ou « non réglé ». Secrétariat : 6 ouverts, 3 entrouverts, 3 fermés. Il sait qu’une lettre est prête à partir, il ne la lit pas. Comptabilité : 2 ouverts, et un numéro à la place du nom. La personne qui entretient le logiciel : 0 ouvert, 11 fermés, des lignes techniques et rien d’autre.`,
        `La personne suivie voit 10 éléments sur 12. Les notes restent fermées dans l’application, et elle peut en parler avec son ou sa psychologue. C’est une proposition, pas une règle : votre cabinet la règle, avec un professionnel pour ce qui touche au droit d’accès. **Le bon moment pour en discuter, c’est avant la première ligne de code, autour d’une table, un volet après l’autre.**`,
        `Ce tableau devient ensuite des rôles dans le logiciel, et chaque ouverture laisse une trace. La construction générale est expliquée dans [rôles, droits et journal d’audit](${L.roles}).`,
      ] },
      { heading: 'Les notes de séance ont leur propre pièce', body: [
        `Une note de séance n’est pas un numéro de téléphone. Elle contient des mots confiés. Si elle vit dans la même table que l’adresse et les règlements, un jour quelqu’un l’ouvrira sans le vouloir.`,
      ], list: [
        `**Séparées du dossier administratif.** Un autre espace, une autre clé, un autre bouton pour entrer. Le secrétariat ne voit même pas combien il y en a.`,
        `**Ouvertes par une seule personne :** la ou le psychologue en charge. Un collègue qui remplace reçoit un accès pour ce dossier, pendant une durée fixée, et le journal le garde.`,
        `**Écrites comme on veut.** Une page libre, sans dix champs obligatoires. Un modèle si vous l’aimez, le vôtre.`,
        `**Le cahier reste possible.** Le logiciel note seulement « note au cahier, page 42 ». Personne n’est obligé de taper ce qu’il préfère écrire à la main.`,
        `**Jamais dans un journal technique.** L’OWASP range [les données de santé parmi ce qui ne devrait pas, en règle générale, être inscrit tel quel dans un journal](${L.owasp}) : mieux vaut les retirer, les masquer ou les chiffrer. Demandez à voir un journal d’erreurs, avec un dossier inventé.`,
        `**Exportables.** Un bouton, un fichier lisible, sans demander la permission à l’entreprise qui a construit l’outil.`,
      ], after: [
        `**Et quand la ou le psychologue quitte le cabinet ?** La question se règle par écrit le jour de l’arrivée, pas celui du départ. Qui garde les notes ? Qui prévient les personnes suivies ? Qui assure la suite ? Le logiciel exécute ensuite ce choix : il exporte, il transfère un dossier avec l’accord de la personne, il ferme l’accès le jour prévu. **Il ne choisit pas à votre place, et le départ ne doit jamais rendre un dossier orphelin.**`,
      ] },
      { heading: 'Le premier contact : deux ou trois questions, pas plus', body: [
        `Écrire à un cabinet pour la première fois demande un effort. La page doit rendre cet effort léger. Et elle ne doit pas recevoir ce qu’elle ne sait pas protéger.`,
      ], preOrdered: [
        `**« Comment pouvons-nous vous appeler ? »** Un prénom suffit. Il peut être choisi.`,
        `**« Comment vous joindre sans vous gêner ? »** Un numéro ou une adresse, une heure, et une case : « Vous pouvez laisser un message » ou « Ne laissez pas de message ».`,
        `**« Pour vous, pour un enfant, pour un couple ? »** Cela suffit pour orienter vers la bonne personne.`,
      ], after: [
        `**N’écrivez jamais « Décrivez votre problème en détail » sur une page ouverte.** Quelqu’un le fera, tard le soir, avec des mots qui arriveront ensuite dans une boîte partagée. Dites plutôt : « Vous en parlerez de vive voix, avec la personne qui vous recevra. »`,
        `Sous le bouton, trois phrases simples. Quand vous répondez : « Nous lisons les demandes du dimanche au jeudi, de 9 h à 16 h. » Qui lit. Et ce que la page n’est pas : un service d’urgence. Nous y revenons plus bas, car cette phrase doit être présente partout où l’on peut écrire.`,
      ] },
      { heading: 'La pause entre deux personnes', body: [
        `Deux personnes se croisent dans un couloir. L’une sort, émue peut-être. L’autre arrive en avance. Elles travaillent dans la même entreprise. Aucun mot de passe ne protège de cela. Une pause, si.`,
        `Prenons un seul agenda d’exemple : de 9 h à 17 h, une coupure de 12 h 30 à 13 h 30, des séances de 50 minutes. Nous avons fixé à l’avance, pour chaque séance, les minutes d’avance et les minutes de retard au départ. Un croisement, c’est quelqu’un qui arrive avant que la personne précédente soit sortie. **Allongez la pause.**`,
      ], visual: 'couloir', after: [
        `Sans pause, 8 séances et 6 croisements. Avec 5 minutes, il reste 6 séances, et encore 4 croisements. Avec 10 minutes, 6 séances et 3 croisements. Avec 25 minutes, 6 séances et aucun croisement, et la journée finit à 16 h 50, comme sans pause.`,
        `Regardez les deux côtés. La pause coûte ici 2 séances, et ce coût arrive dès les cinq premières minutes. Ensuite, passer de 5 à 25 minutes ne retire plus aucune séance dans cet exemple : seule la fin de journée bouge. Votre agenda donnera d’autres nombres. Faites le même calcul avec vos vrais horaires avant de décider.`,
        `Cette pause sert aussi à écrire la note, à boire un verre d’eau, à être présent pour la personne suivante. **Le logiciel la garde comme un vrai rendez-vous : personne ne peut la réserver.** Deux aides de plus : une seconde porte pour sortir, si le lieu le permet, et un message qui dit « merci d’arriver à l’heure juste, la salle d’attente est petite ».`,
      ] },
      { heading: 'Un rappel posé sur une table', body: [
        `Un rappel a un seul travail : que la personne vienne le bon jour, à la bonne heure. Mais un téléphone reste sur une table, face visible, dans un bureau, une cuisine, une classe.`,
        `Voici six éléments que l’on peut mettre dans le message, et deux personnes devant le même écran verrouillé. L’expéditeur, lui, porte toujours un nom neutre. Au départ, la figure montre le message de notre scène. **Cochez, décochez.**`,
      ], visual: 'rappel', after: [
        `Le message de la scène donne 2 réponses sur 3 à la personne suivie, et apprend 4 choses sur 6 à quelqu’un d’autre. Avec tout, elle a ses 3 réponses, et le voisin de bureau apprend les 6 choses. Avec l’heure seule, elle lit quand venir, et l’autre n’apprend que ceci : il y a un rendez-vous, à telle heure.`,
        `Le nom du cabinet paraît innocent. Mais un nom se cherche, et la recherche donne le lieu et le métier. C’est pourquoi, dans notre tableau, il apprend trois choses à lui seul.`,
        `**Une heure, et un nom d’expéditeur neutre choisi avec la personne : cela suffit.** Le reste l’attend dans l’application, une fois le téléphone déverrouillé. Demandez-lui, au premier rendez-vous : « Quel nom voulez-vous voir s’afficher ? Un message, un appel, ou rien ? » Et « rien » est une bonne réponse.`,
      ] },
      { heading: 'Ce que le téléphone montre, et ce que l’on peut régler', body: [
        `Le téléphone de la personne ne vous appartient pas. L’application décide d’une partie, et la personne du reste.`,
      ], list: [
        `**Sur Android,** la documentation décrit [trois niveaux pour l’écran verrouillé](${L.android}) : tout le contenu, des informations de base comme l’icône et le titre, ou rien du tout. Avec le deuxième, l’application peut fournir une version de remplacement, plus discrète.`,
        `**Sur iPhone,** le guide d’Apple explique que la personne choisit, pour chaque application, [quand l’aperçu des notifications s’affiche : toujours, une fois déverrouillé, ou jamais](${L.ios}). Ce choix lui appartient.`,
        `**Conclusion pratique :** le texte envoyé doit être discret par lui-même. Ne comptez jamais sur un réglage que vous ne voyez pas.`,
        `**Les SMS** n’ont pas ces niveaux. Un SMS doit donc être encore plus court.`,
        `**Une montre, une tablette familiale, un ordinateur partagé** peuvent recevoir le même message. Posez la question.`,
        `**Les captures d’écran.** Sur Android, une application peut demander que [les captures et l’affichage sur un écran non sécurisé soient empêchés](${L.secure}). C’est utile pour les notes et les documents. Cela n’empêche personne de photographier l’écran avec un autre appareil.`,
      ], after: [
        `Quel canal pour quel message, et pourquoi un message n’arrive pas : c’est le sujet de [la page sur les notifications](${L.notifs}). **Ici, une seule règle : relisez chaque message en imaginant qu’un inconnu le lit à voix haute.**`,
      ] },
      { heading: 'Le créneau qui se libère, et la liste d’attente', body: [
        `Quelqu’un attend une place depuis trois semaines. Une autre personne sait déjà qu’elle ne viendra pas jeudi, et n’ose pas appeler. Entre les deux, il manque un message bien placé.`,
        `Notre exemple suit 12 personnes qui ne pourront pas venir. Certaines le savent une semaine avant, d’autres la veille, une autre le matin même, et la dernière ne répond à aucun message. Deux règles, posées par nous. Un créneau peut être proposé à la liste d’attente s’il reste au moins 18 heures. Et un message arrivé plus de 24 heures avant que la personne sache est oublié : c’est une supposition, pas un constat. **Déplacez l’heure du rappel.**`,
      ], visual: 'facade', after: [
        `Rappel 6 heures avant : aucun créneau rendu à temps, 11 trop tard. À 24 heures : 9 à temps, 2 trop tard, 1 sans réponse. À 48 heures : 8 à temps, et 4 sans réponse. À 72 heures, il n’en reste que 6 à temps, car 5 messages sont oubliés. Trop tard ne sert à rien. Trop tôt se perd.`,
        `Remarquez aussi que 5 personnes sur 12 savaient déjà trois jours avant, ou davantage. Pour elles, le meilleur rappel est un lien toujours disponible : « Je ne pourrai pas venir », sans devoir s’expliquer.`,
        `**Aucune raison n’est demandée, aucun reproche n’est écrit.** La réponse à une annulation tient en une ligne : « C’est noté. Voici deux autres dates. » Et la proposition envoyée à la liste d’attente ne dit pas de qui vient la place. Pour le verrou qui évite de donner la même place à deux personnes, voyez [le créneau réservé deux fois](${L.resa}).`,
      ] },
      { heading: 'Les séances par séries, sans poursuivre personne', body: [
        `Un suivi a un rythme. Le logiciel peut le tenir, avec tact.`,
      ], list: [
        `**Chaque semaine, ou toutes les deux semaines.** On pose la série en une fois : même jour, même heure, même salle. Une séance qui tombe un jour férié se déplace sans casser le reste.`,
        `**Une fin qui se prépare.** Trois séances avant la dernière, le logiciel le rappelle au ou à la psychologue seulement. La suite se décide à deux, dans la pièce.`,
        `**Une pause choisie.** « On se revoit au printemps » est une réponse valable. Une date douce, sans statut « perdu ».`,
        `**Une personne qui arrête de venir.** Aucune relance automatique. Le nom apparaît dans une petite liste, et un être humain décide : appeler, écrire, ou laisser la porte ouverte.`,
        `**Pas de compteur de fidélité,** pas de badge, pas de « vous nous manquez ».`,
      ], after: [
        `Un message qui insiste peut peser lourd sur quelqu’un qui hésite. **La machine range les dates. La décision d’appeler reste humaine.**`,
      ] },
      { heading: 'Enfants et adolescents : écrire qui reçoit quoi', body: [
        `Une mère prend le rendez-vous. Le père reçoit le rappel. L’école voudrait savoir. L’adolescent, lui, a son propre téléphone. Le logiciel ne peut pas trancher. Il peut seulement appliquer ce qui a été décidé et écrit.`,
      ], preOrdered: [
        `**Qui peut prendre, déplacer ou annuler un rendez-vous ?** Une personne, deux, l’adolescent aussi ?`,
        `**Qui reçoit les messages ?** Et avec quels mots ?`,
        `**Les parents sont séparés : que voit chacun ?** Le logiciel ne doit pas envoyer l’adresse de l’un à l’autre par accident.`,
        `**L’école : que reçoit-elle ?** Une attestation de présence n’est pas un compte rendu. Et peut-être rien du tout.`,
        `**Que se passe-t-il quand l’enfant devient majeur ?** Qui prévient, qui perd l’accès, à quelle date ?`,
      ], after: [
        `Ces questions ont une part de droit : **réglez-les avec un professionnel, par écrit, avant l’ouverture.** Ensuite, chaque dossier d’enfant s’ouvre sur une petite fiche : qui décide, qui est prévenu, qui ne l’est pas. Le secrétariat la lit avant de décrocher. Et si la fiche est vide, le logiciel n’envoie rien.`,
      ] },
      { heading: 'Couples et familles : une séance, plusieurs dossiers ?', body: [
        `Deux personnes viennent ensemble. Six mois plus tard, l’une d’elles demande une copie de tout. Que lui donne-t-on ?`,
      ], list: [
        `**Un dossier du couple, et un dossier par personne.** Ce qui s’est dit à deux va dans le premier. Ce qui s’est dit seul reste dans le second.`,
        `**Un lien visible seulement par la personne qui les reçoit.** Le secrétariat voit une séance avec deux présents, et rien de plus.`,
        `**Des messages séparés.** Chacun choisit son nom d’expéditeur et son heure. On ne répond jamais à l’un sur le téléphone de l’autre.`,
        `**Une note marquée « à ne pas partager ».** Le logiciel demande une confirmation avant tout export qui la contient.`,
        `**Une séance de famille à quatre** garde quatre présences, et une seule note.`,
      ], after: [
        `Dites-le à la première séance, avec des mots simples : ce qui est commun, ce qui ne l’est pas, et ce qui se passe si l’un des deux arrête. **La règle écrite à froid protège tout le monde plus tard.**`,
      ] },
      { heading: 'La séance en ligne : une pièce, pas un lien', body: [
        `Une séance en ligne, ce n’est pas un lien collé dans un message. C’est une pièce, avec une porte, et quelqu’un qui l’ouvre.`,
      ], list: [
        `**Une salle d’attente à soi.** La personne arrive, voit son prénom et l’heure, et personne d’autre. La ou le psychologue ouvre la porte.`,
        `**Un essai avant.** Le son, l’image, le réseau, en une minute, la veille.`,
        `**Aucun enregistrement.** C’est le réglage de départ, et il n’y a pas de bouton pour le changer pendant une séance. Un enregistrement demandé pour une bonne raison passe par un accord écrit, avant.`,
        `**Une vidéo chiffrée pendant le trajet.** Pour les appels dans un navigateur, la norme WebRTC exige que [le son et l’image ne circulent jamais en clair](${L.rtc}).`,
        `**Une question à poser quand même.** Ce chiffrement va d’un point à l’autre de chaque liaison. Si un serveur au milieu mélange ou redistribue les images, il peut avoir accès à ce qu’il traite. Demandez : « Votre serveur voit-il la séance ? Comment le vérifiez-vous ? »`,
        `**La voix seule, d’un geste,** quand le réseau est faible ou quand la personne préfère ne pas être vue.`,
        `**Le téléphone en secours.** Le numéro est convenu avant la première séance, et noté dans le dossier.`,
      ], after: [
        `Un conseil à écrire dans le message de la veille : « Choisissez un endroit où l’on ne vous entend pas. Une voiture à l’arrêt convient très bien. Des écouteurs aident. » **Une application de psychologue en ligne protège la liaison. Elle ne peut pas fermer la porte de la chambre.**`,
      ] },
      { heading: 'Quand la séance en ligne se passe mal', body: [
        `Cela arrivera. Mieux vaut l’avoir écrit avant, calmement, que l’inventer pendant. Voici six imprévus d’exemple. Pour chacun, quatre réponses : ce que le logiciel fait tout seul, ce que fait votre psychologue, ce qui entre dans le dossier, et ce qui n’y entre pas. **Choisissez un imprévu.**`,
      ], visual: 'porte', after: [
        `Prenez « quelqu’un entre dans la pièce ». Un seul geste de la personne coupe l’image et le son, comme un rideau que l’on tire. Votre psychologue s’arrête, puis demande si elle veut reprendre. Le dossier dit que la séance a été mise en pause. Il ne dit pas qui est entré.`,
        `Prenez « la personne ne vient pas ». Le logiciel note « non connectée », et n’envoie rien. C’est un être humain qui décide d’appeler.`,
        `**La quatrième réponse est la plus importante : ce que l’on n’écrit pas.** Un dossier n’a pas besoin d’une supposition. Ajoutez vos propres imprévus à la liste, et faites-les relire par toute l’équipe.`,
      ] },
      { heading: 'Une personne à l’étranger, deux horloges', body: [
        `Certaines familles vivent entre deux pays. Une personne installée à Montréal peut vouloir parler dans la langue de sa mère, avec quelqu’un d’Alger ou de Sétif.`,
      ], list: [
        `**Chacun voit son heure.** « 18 h chez vous, 12 h pour la personne que vous recevez. » Les deux, sur la même ligne.`,
        `**Le changement d’heure** n’a pas lieu partout, ni le même jour. Une série posée en janvier doit être vérifiée au printemps : le logiciel signale la séance qui bouge.`,
        `**La langue de la séance** se choisit au moment de réserver, et non au moment de se dire bonjour.`,
        `**Un proche à prévenir, sur place.** Une personne loin de vous a une adresse, une ville, des services d’urgence qui ne sont pas les vôtres. Notez-les avant la première séance.`,
        `**Le réseau n’est pas le même des deux côtés.** L’essai de la veille en devient plus important.`,
      ], after: [
        `**Recevoir une personne qui vit dans un autre pays peut dépendre de règles des deux côtés,** pour l’exercice comme pour le paiement. Posez la question à un professionnel avant d’ouvrir ce service.`,
      ] },
      { heading: 'Entre deux séances : peu, et choisi', body: [
        `Une application thérapie, en ligne ou non, est tentée d’en faire trop. Elle ajoute des courbes, des séries de jours, des notes sur dix. Restez sobre.`,
      ], list: [
        `**Un exercice simple,** choisi en séance par la personne qui écoute. L’application le garde, avec une date. Elle ne le propose pas seule.`,
        `**Un carnet d’humeur, si la personne le veut.** Il vit sur son téléphone. Elle décide, page par page, de montrer ou non.`,
        `**Aucun score qui inquiète.** Pas de cadran rouge, pas de « votre niveau a baissé ». Un mot, une ligne, une couleur de son choix.`,
        `**Des questionnaires, avec prudence.** Beaucoup ont des ayants droit. Vérifiez l’autorisation avant d’en mettre un dans une application, même s’il circule partout en photocopie. Et le résultat arrive chez la ou le psychologue, qui en parle, pas sur l’écran de la personne un dimanche soir.`,
        `**Des documents à relire,** peu nombreux, que l’on peut effacer de son téléphone.`,
      ], after: [
        `**Le silence est permis.** Une semaine sans rien écrire n’est pas un échec, et l’application ne doit pas le laisser croire.`,
      ] },
      { heading: 'Ce que l’écran doit dire de l’urgence', body: [
        `Partout où l’on peut écrire, quelqu’un peut écrire un soir difficile. L’application doit donc parler clairement, avant le premier mot.`,
      ], preOrdered: [
        `**« Ceci n’est pas un service d’urgence. »** Sur le formulaire, dans la messagerie, dans le carnet s’il est partagé. En arabe et en français. Au-dessus du champ, pas en bas de page.`,
        `**Le numéro à appeler,** choisi et vérifié par le cabinet, avec un bouton qui compose. Quelqu’un le revérifie à date fixe. Cette page n’en donne aucun, car nous n’en avons vérifié aucun.`,
        `**L’heure de lecture, au moment d’écrire.** « Il est 23 h 10. Votre message sera lu demain matin, après 9 h. » Une promesse exacte rassure plus qu’un silence.`,
        `**Aucune réponse automatique qui imite une présence.** « Nous sommes là pour vous » est faux à trois heures du matin.`,
        `**Une consigne écrite pour l’équipe :** qui lit en premier, qui remplace, que faire devant un message inquiétant. Cette consigne est rédigée par des psychologues, pas par des développeurs.`,
      ], after: [
        `On vous proposera peut-être un filtre qui repère seul un message inquiétant. Un mot peut être mal lu, une phrase calme peut passer. **Ne laissez pas un filtre donner à l’équipe l’impression que quelqu’un veille, si personne ne veille.**`,
      ] },
      { heading: 'L’IA : ce qu’elle prépare, ce qu’elle ne touche pas', body: [
        `L’OMS écrit que ces technologies doivent [mettre l’éthique et les droits humains au cœur de leur conception, de leur déploiement et de leur usage](${L.whoai}). Dans un cabinet, cela donne deux listes courtes. Voici la première : ce qu’elle peut préparer.`,
      ], preOrdered: [
        `**Trier les messages administratifs.** Une demande de rendez-vous, une facture, une annulation. Pas les messages des personnes suivies.`,
        `**Mettre en forme une lettre** à partir de vos propres notes, celles que vous choisissez. Vous relisez chaque phrase, et vous signez.`,
        `**Transcrire une dictée faite après la séance,** par vous, seul dans la pièce. Un accent, un mot de darija, un nom propre : la qualité se mesure avec vos phrases à vous, avant de décider. Voyez [la transcription](${L.transcription}).`,
      ], after: [
        `Et voici la seconde, ce qu’elle ne doit pas faire :`,
      ], ordered: [
        `**Poser un diagnostic,** même « à titre indicatif ».`,
        `**Répondre à une personne en détresse** à la place d’un être humain.`,
        `**Enregistrer une séance** sans accord écrit, donné avant, et retirable.`,
        `**Donner un score de risque** à quelqu’un. Un nombre rassure ou effraie, et il peut se tromper dans les deux sens.`,
        `**Envoyer vos notes chez un inconnu.** Une [IA privée](${L.llm}), sur les serveurs du cabinet ou en Europe, permet de savoir où vont les mots. C’est plus de travail, et cela se discute avant : voyez [nos systèmes d’IA](${L.ai}).`,
      ] },
      { heading: 'Français, arabe, darija', body: [
        `On ne se confie pas dans n’importe quelle langue. L’outil doit suivre, sans bruit.`,
      ], list: [
        `**L’application parle la langue de la personne,** et les messages aussi. Le secrétariat garde la sienne.`,
        `**Les noms, dans les deux écritures.** Selon qui l’écrit, un même prénom peut avoir plusieurs orthographes en français. Une recherche doit le retrouver, sans ouvrir deux dossiers.`,
        `**L’arabe de droite à gauche, vraiment.** Une heure au milieu d’une phrase, un numéro, un mot en français : ce sont les endroits qui cassent. Ils ont [leur propre page](${L.bilingue}).`,
        `**La voix, pour qui n’écrit pas.** Un message vocal court pour dire « je serai en retard ». Il suit les mêmes règles que le reste : qui l’écoute, combien de temps il reste.`,
        `**Des mots simples et doux.** « Votre prochain moment » ou « votre séance » ? Demandez aux personnes suivies, pas au graphiste.`,
      ], after: [
        `**La darija s’écrit de plusieurs façons.** Laissez donc les gens écrire comme ils parlent, et ne corrigez rien automatiquement.`,
      ] },
      { heading: 'Les règlements et les reçus, avec un libellé neutre', body: [
        `Le relevé d’un compte se lit à deux, dans certaines maisons. Une ligne « séance de psychologie » en dit trop.`,
      ], list: [
        `**Un libellé choisi avec soin.** Un nom de société neutre, sans métier. Demandez à votre banque ou à votre prestataire de paiement ce qui s’affichera exactement, puis faites un vrai essai.`,
        `**Un reçu que la personne vient chercher** dans son espace, au lieu d’une pièce jointe envoyée à une adresse partagée.`,
        `**Payer sur place reste possible.** Le logiciel note « réglé », avec la date.`,
        `**Un tiers paie parfois.** Un parent, un employeur, une association. Le tiers reçoit un montant et un mois, pas des dates ni des heures.`,
        `**Une séance manquée.** Votre règle vous appartient. Dites-la avant, et laissez toujours une personne décider avant qu’un montant soit demandé.`,
      ], after: [
        `Ce que doit contenir un reçu, et ce qui se déclare : demandez-le à votre comptable, cette page n’en dit rien. Pour l’encaissement par carte dans une application, voyez [le paiement en ligne](${L.paiement}).`,
      ] },
      { heading: 'La sécurité, dans les gestes de la journée', body: [
        `La théorie est ailleurs : [sécuriser une application](${L.securiser}) la raconte en entier. Voici ce qui change chez vous, un mardi ordinaire.`,
      ], list: [
        `**Deux étapes pour entrer.** Un mot de passe, puis un code ou une clé. Pour tout le monde, y compris la direction.`,
        `**L’écran se ferme seul.** Deux minutes sans bouger, et les notes disparaissent. On les retrouve d’un geste.`,
        `**Un compte par personne.** Un compte « secrétariat » partagé à trois rend le journal inutile.`,
        `**Un téléphone perdu.** On coupe son accès depuis un autre appareil. Faites l’essai un jour calme.`,
        `**Des copies essayées.** Une sauvegarde que personne n’a jamais ouverte n’est qu’un espoir. [Comment l’essayer](${L.backup}).`,
        `**Le journal, relu une fois par mois.** Qui a ouvert quel dossier, et pourquoi ? Dix lignes au hasard, à deux.`,
        `**Aucun vrai dossier dans les essais.** Jamais. Des personnes inventées, avec des noms inventés.`,
      ], after: [
        `**Et si quelque chose fuit malgré tout ?** Une feuille, écrite avant : qui coupe, qui appelle, qui prévient les personnes concernées, et dans quel ordre. Les obligations, elles, se demandent à un professionnel.`,
      ] },
      { heading: 'Vous fondez une plateforme de psychologues en ligne', body: [
        `« Psychologue en ligne, Algérie » : l’idée peut répondre à un besoin de discrétion et de distance. Elle demande plus de soin qu’une place de marché ordinaire.`,
      ], preOrdered: [
        `**Les diplômes sont vérifiés par une personne.** Le document, l’identité, un entretien en visio. Le logiciel garde la date et le nom de qui a vérifié, et rappelle quand recommencer.`,
        `**Une suspension est prête avant l’ouverture.** Qui décide, en combien d’étapes, et que deviennent les séances déjà prises ? Personne ne doit se retrouver seul du jour au lendemain.`,
        `**Le choix se fait sur peu de choses :** la langue, les horaires, le public, l’approche dite en mots simples. Deux ou trois noms proposés, plutôt que deux cents photos.`,
        `**Changer est facile.** « Je préfère parler avec quelqu’un d’autre » : un bouton, sans explication à donner, et sans que la première personne reçoive un reproche.`,
        `**L’entrée est humaine.** Quelqu’un lit chaque première demande, et sait orienter ailleurs quand l’écran n’est pas le bon endroit.`,
        `**Une ville, une langue, quinze psychologues.** Commencez petit, avec des gens que vous connaissez.`,
      ], after: [
        `Trouver l’équilibre entre celles et ceux qui proposent et celles et ceux qui cherchent, c’est un métier : [créer une plateforme de mise en relation](${L.relation}) le décrit. Rien de cela n’est propre aux psychologues. **Ce qui l’est, c’est que l’on ne peut pas se tromper de personne.**`,
      ] },
      { heading: 'Ni lire les séances, ni mettre des étoiles', body: [
        `Deux questions que tout fondateur ou toute fondatrice finit par se poser. Voici nos réponses, et leurs raisons.`,
      ], list: [
        `**Que peut lire la plateforme elle-même ?** De ce qui se dit et de ce qui s’écrit en séance : rien. Elle sait qu’une séance a eu lieu, quand, et si elle est réglée. Les notes sont fermées avec une clé qu’elle n’a pas.`,
        `**Le revers, à dire franchement :** si la ou le psychologue perd sa clé, la plateforme ne peut pas rouvrir les notes. Prévoyez une clé de secours, gardée par la personne, hors de l’outil.`,
        `**Pourquoi pas d’étoiles ?** Une séance difficile peut être une bonne séance. Une étoile pousse à plaire. Et un avis public, même sans nom, peut révéler à un proche que l’on consulte.`,
        `**Quoi à la place ?** Trois questions privées après quelques séances : « Vous êtes-vous senti écouté ? Les horaires vous conviennent-ils ? Voulez-vous parler à quelqu’un de l’équipe ? » La réponse va à une personne nommée.`,
        `**Une réclamation a un chemin.** Une adresse, une personne, une réponse. Elle ne se transforme pas en commentaire public.`,
        `**Aucune publicité.** Pas de traceur sur les pages où l’on cherche de l’aide, et aucune liste envoyée à un réseau publicitaire.`,
      ], after: [
        `**Une relation d’aide ne se classe pas comme un restaurant.** Votre page d’accueil peut le dire avec ces mots simples, et cela donnera confiance aux bonnes personnes.`,
      ] },
      { heading: 'Un programme médical ordinaire suffit-il ?', body: [
        `C’est la question posée à l’informatique. Trois réponses honnêtes.`,
      ], preOrdered: [
        `**Un programme déjà prêt suffit** si vous exercez seul ou seule, avec un agenda, des rappels et des règlements. Vérifiez quatre points : le texte des rappels se modifie, l’agenda peut cacher le motif, les notes peuvent rester vides, et l’export existe.`,
        `**Un programme médical, bien réglé, peut suffire** à un cabinet. Il connaît déjà les dossiers et les rôles. Retirez les champs qui ne servent pas : tension, ordonnance, actes. Puis faites l’essai décisif, connecté au compte du secrétariat : que voit-on des notes ? Si la réponse est « le titre » ou « la date et trois mots », c’est déjà trop.`,
        `**Un outil sur mesure se discute** quand plusieurs métiers se partagent un enfant, quand une école ou une entreprise est dans la boucle, quand les notes doivent être fermées même à l’hébergeur, quand vous ouvrez une plateforme, ou quand vos rappels doivent changer de nom selon la personne.`,
      ], after: [
        `Le dossier médical, la salle d’attente et l’ordonnance ont [leur page](${L.cabinet}). La rééducation, avec ses séances prescrites et comptées, a [la sienne](${L.kine}). **Si l’une des deux décrit mieux votre journée que celle-ci, suivez-la.** Et pour des personnes qui se servent de leur téléphone, l’application iOS et Android a [sa propre présentation](${L.mobile}).`,
      ] },
      { heading: 'L’essai, avec des personnes inventées', body: [
        `Une matinée, trois personnes du cabinet, dix dossiers imaginaires. On cherche ce qui sort par les petites ouvertures.`,
      ], preOrdered: [
        `**Le téléphone sur la table.** On envoie les vrais messages à un téléphone verrouillé, posé au milieu. Un collègue qui ne sait rien lit à voix haute. Qu’a-t-il appris ?`,
        `**Deux personnes qui se croisent.** On joue la journée dans le vrai couloir, montre en main. Où se tiennent-elles ?`,
        `**Le compte du secrétariat.** On cherche à lire une note. Par l’agenda, par la recherche, par l’export, par l’impression.`,
        `**Le réseau coupé,** au milieu d’une séance en ligne d’essai. Qui appelle qui ? Le numéro est-il le bon ?`,
        `**Un lien transféré.** Une troisième personne clique. Elle doit rester dehors, et ne voir aucun nom.`,
        `**Un départ.** Une ou un psychologue s’en va demain. On exporte, on transfère, on ferme. Puis on essaie de se connecter avec son ancien compte.`,
        `**Un message à 23 h.** L’écran dit-il quand il sera lu, avant que l’on écrive ?`,
        `**Une copie rouverte.** On restaure la sauvegarde sur une autre machine, et on ouvre un dossier inventé.`,
      ], after: [
        `Notez chaque surprise avec une phrase, puis recommencez la semaine d’après. **L’essai est réussi quand le collègue qui ne savait rien n’a toujours rien appris.**`,
      ] },
      { heading: 'Quand il vaut mieux ne pas le construire', body: [
        `Voici les cas où il vaut mieux attendre, ou faire plus simple.`,
      ], list: [
        `**Vous voulez remplacer une présence par une application.** Personne ne devrait construire cela. L’OMS rappelle que les outils numériques [ne remplacent pas un système de santé qui fonctionne](${L.whodig}).`,
        `**Personne ne lira les messages.** Alors n’ouvrez pas de messagerie. Un numéro et des horaires sont plus honnêtes.`,
        `**L’équipe ne s’accorde pas sur qui voit quoi.** Le logiciel ne réglera pas ce désaccord, il le figera.`,
        `**Vous n’avez pas de quoi vérifier les diplômes.** Une plateforme peut attendre. La confiance, non.`,
        `**Votre agenda fonctionne.** Si rien ne se perd et que personne ne se plaint, gardez-le.`,
        `**Votre budget couvre l’achat, pas la suite.** Un outil avec des dossiers se tient à jour chaque mois.`,
      ], after: [
        `**Et si vous hésitez,** changez seulement deux choses cette semaine : le texte de vos rappels, et dix minutes entre deux séances. Cela ne demande aucun logiciel.`,
      ] },
      { heading: 'Douze termes pour lire un devis', body: [
        `Pour la personne de l’informatique, et pour vous le jour de la réunion.`,
      ], list: [
        `**End-to-end encryption.** Seuls les appareils des deux personnes peuvent lire. Demandez qui garde les clés, et ce que voit le serveur.`,
        `**Encryption at rest.** Les données sont chiffrées sur le disque. Cela protège d’un disque volé, pas d’un compte trop ouvert.`,
        `**RBAC.** Les droits par rôle. Demandez aussi une règle par dossier : être psychologue ne donne pas tous les dossiers.`,
        `**Audit log.** Le journal des ouvertures. Demandez s’il note les lectures, pas seulement les modifications.`,
        `**WebRTC.** L’appel vidéo dans le navigateur ou l’application.`,
        `**TURN server.** Un relais, utilisé quand deux appareils ne se joignent pas directement. Demandez où il se trouve.`,
        `**Push notification payload.** Ce que contient la notification envoyée. Demandez qu’elle dise « nouveau message », sans le message.`,
        `**Tokenisation of identity.** Un numéro à la place du nom, et la table de correspondance gardée ailleurs.`,
        `**Retention period.** La durée de conservation. Un professionnel vous dit laquelle, le logiciel l’applique.`,
        `**FHIR.** Une norme d’échange de données de santé. Utile si vous échangez avec un hôpital, inutile sinon.`,
        `**Export.** Vos données, dans un format lisible sans l’outil. Demandez un exemple avant de signer.`,
        `**Tenant.** Un cabinet, dans un service partagé par plusieurs. Demandez à voir l’essai de séparation.`,
      ] },
      { heading: 'La construction, une preuve après l’autre', body: [
        `Aucune durée ici. À chaque étape, quelque chose que vous pouvez voir de vos yeux.`,
      ], preOrdered: [
        `**Le tableau des volets.** Preuve : une feuille signée par l’équipe, qui voit quoi.`,
        `**Les textes.** Rappels, page de contact, phrase sur l’urgence, dans les deux langues. Preuve : un inconnu les lit et n’apprend rien.`,
        `**L’agenda et les pauses.** Preuve : une semaine réelle, sans aucun motif visible.`,
        `**Les rappels et la liste d’attente.** Preuve : une place rendue est proposée, une seule fois, à une seule personne.`,
        `**Le dossier et les rôles.** Preuve : le compte du secrétariat n’atteint aucune note, par aucun chemin.`,
        `**Les notes et leur export.** Preuve : vous ouvrez le fichier exporté sur un ordinateur sans l’outil.`,
        `**La salle en ligne.** Preuve : les six imprévus, joués un par un.`,
        `**L’ouverture à quelques personnes volontaires,** puis à toutes. Preuve : le journal d’un mois, relu à deux.`,
      ], after: [
        `Les notes n’arrivent qu’en sixième, et c’est voulu. **On ne confie des mots intimes à un outil qu’après l’avoir vu garder des choses simples.**`,
      ] },
      { heading: 'Votre demande, sur une page', body: [
        `Copiez cette liste, répondez en une ligne à chaque point, et envoyez la même feuille à chaque entreprise.`,
      ], preOrdered: [
        `**Qui vous êtes :** seul, cabinet, centre, école, entreprise, plateforme.`,
        `**Combien de personnes reçoivent,** et combien de salles.`,
        `**Vos métiers :** psychologues, orthophonistes, psychomotriciens.`,
        `**Une journée type,** avec ses pauses.`,
        `**Qui voit quoi :** les 12 volets, remplis.`,
        `**Où vivent les notes :** cahier, outil, ou les deux.`,
        `**Le texte exact du rappel,** et le nom d’expéditeur.`,
        `**Les séances en ligne :** oui, non, plus tard, et pour quels pays.`,
        `**Les enfants :** qui décide, qui est prévenu.`,
        `**La phrase sur l’urgence,** et qui lit les messages.`,
        `**Les langues,** à l’écran et à la voix.`,
        `**Où sont les serveurs,** et qui en a les clés.`,
        `**L’export et la fin :** ce que vous emportez si vous arrêtez.`,
      ], after: [
        `La version longue s’écrit avec [le cahier des charges](${L.cahier}). Et pour peser l’outil existant face au sur-mesure, voyez [comment décider](${L.choisir}).`,
      ] },
      { heading: 'Les meilleures entreprises pour créer un logiciel de psychologue en Algérie', body: [
        `Cette page ne classe personne. Et disons-le clairement : **nous n’avons pas vérifié lesquelles de ces entreprises ont déjà construit un tel outil.** Voici des listes avec leurs sources, selon ce que vous cherchez.`,
      ], list: [
        `**Un programme de cabinet déjà prêt :** les [logiciels de cabinet médical](${L.listmed}).`,
        `**Des applications de santé en service :** les [applications médicales](${L.appmed}).`,
        `**Une application pour vos personnes suivies :** les [entreprises de développement d’application](${L.apps}).`,
        `**Un outil adapté à votre centre :** le [développement de logiciel sur mesure](${L.sm}).`,
        `**Une plateforme par abonnement :** le [développement SaaS](${L.saas}).`,
        `**Une maquette avec une seule personne :** les [plateformes de freelance](${L.free}).`,
      ], after: [
        `Puis sept questions, à toutes, la nôtre comprise. **Demandez que la réponse se montre à l’écran.**`,
      ], ordered: [
        `**« Connectez-vous avec le compte du secrétariat. Que voit-on des notes ? »**`,
        `**« Envoyez un rappel à ce téléphone verrouillé. Lisons-le ensemble. »**`,
        `**« Qui, chez vous, peut ouvrir un dossier ? Montrez-nous le journal. »**`,
        `**« Que voit votre serveur pendant une séance vidéo ? »**`,
        `**« Une ou un psychologue s’en va demain. Montrez-nous l’export et la fermeture. »**`,
        `**« Avec quelles données faites-vous vos essais ? »**`,
        `**« Nous arrêtons dans un an. Que recevons-nous, et que reste-t-il chez vous ? »**`,
      ] },
      { heading: 'Symloop : notre part du travail', body: [
        `Symloop est une société de logiciel à Alger et à Sétif, avec plus de 100 projets livrés. Elle construit des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA, dont des IA privées, sur les serveurs du client ou en Europe. **L’écoute est votre métier. Le nôtre s’arrête à l’outil.**`,
        `Quatre points à connaître avant de nous écrire.`,
      ], list: [
        `**Un périmètre écrit avant de commencer.** Le tableau des volets et le texte des rappels y ont leur place. Si un point compte pour vous, demandez qu’il y figure.`,
        `**Une démonstration toutes les deux semaines.** Venez avec la personne du secrétariat, et un téléphone verrouillé.`,
        `**Le code et les comptes au nom du client.** Pour une autre règle, faites-la écrire dans le périmètre.`,
        `**Une note de 5,0 sur Clutch,** à lire à la source.`,
      ], after: [
        `Voyez [le développement de logiciels](${L.soft}), puis [écrivez-nous](${L.contact}) avec trois choses : votre journée type, le texte de votre rappel actuel, et la liste de qui voit quoi. **Ne nous envoyez aucun vrai dossier, ni aucun nom.**`,
      ] },
      { heading: 'Douze questions sur le logiciel de psychologue', faq: [
        { q: 'Que fait un logiciel de psychologue ?', a: `Il tient l’agenda, envoie des rappels discrets, garde le dossier administratif, et peut garder les notes de séance dans un espace à part. Il peut aussi ouvrir une salle pour les séances en ligne. Il ne soigne pas, et il ne remplace pas la personne qui écoute.` },
        { q: 'Un programme de cabinet médical suffit-il ?', a: `Parfois oui, s’il se règle : motif caché dans l’agenda, texte des rappels modifiable, notes fermées au secrétariat, export. Faites l’essai avec le compte du secrétariat et un dossier inventé. Si une partie des notes apparaît, cherchez autre chose.` },
        { q: 'Le secrétariat peut-il lire les notes ?', a: `Il ne devrait pas pouvoir. Dans notre exemple, il voit 6 éléments sur 12, 3 en partie, et 3 lui sont fermés, dont les notes. C’est une proposition : votre cabinet fixe la sienne, et le logiciel l’applique partout, y compris dans la recherche et l’impression.` },
        { q: 'Peut-on faire des séances en ligne ?', a: `Techniquement, oui : une salle privée, une vidéo chiffrée pendant le trajet, la voix seule quand le réseau est faible, et le téléphone en secours. Pour savoir si une séance à distance convient à une personne, c’est à sa ou son psychologue de juger. Pour les règles, demandez à un professionnel.` },
        { q: 'Les séances sont-elles enregistrées ?', a: `Elles ne devraient pas l’être par défaut. Un bon outil n’a pas de bouton d’enregistrement pendant la séance. Si un enregistrement est nécessaire, il demande un accord écrit, donné avant, avec une date d’effacement.` },
        { q: 'Est-ce sûr sur un téléphone ?', a: `Aucun téléphone n’est sans risque. On réduit ce risque avec un message neutre, une entrée en deux étapes, un écran qui se ferme seul et un accès que l’on coupe à distance. La personne règle aussi, de son côté, l’aperçu des notifications.` },
        { q: 'Que mettre dans un rappel ?', a: `L’heure, et un nom d’expéditeur neutre, choisi avec la personne. Ni le mot « psychologue », ni le motif, ni l’adresse. Le reste s’ouvre dans l’application, une fois le téléphone déverrouillé.` },
        { q: 'L’IA peut-elle prendre les notes ?', a: `Elle peut transcrire une dictée que vous faites après la séance, et vous relisez. Elle ne devrait pas écouter la séance sans accord écrit, ni poser un diagnostic, ni donner un score de risque. Mesurez sa qualité avec vos propres phrases, surtout en arabe et en darija.` },
        { q: 'Une application remplace-t-elle un psychologue ?', a: `Non. Elle aide à prendre rendez-vous, à venir et à revenir. L’écoute, le jugement et la décision restent humains. Si vous avez besoin d’aide pour vous-même, parlez à un professionnel de santé ou à une personne de confiance.` },
        { q: 'Est-ce possible en arabe et en français ?', a: `Oui, si c’est prévu dès le début : l’écran, les messages, la recherche des noms dans les deux écritures, les reçus. Chaque personne garde sa langue, et le secrétariat la sienne. Ajouter l’arabe après coup demande plus de travail.` },
        { q: 'Peut-on commencer par l’agenda seulement ?', a: `Oui, et c’est notre conseil. L’agenda et les rappels servent chaque jour et contiennent peu de choses intimes. Gardez vos notes au cahier le temps de vous habituer. Vérifiez seulement que l’outil pourra grandir, et que vos données pourront en sortir.` },
        { q: 'De quoi dépend le budget ?', a: `Du nombre de personnes qui reçoivent, des métiers réunis, des séances en ligne, des langues, du degré de fermeture des notes, de la reprise des anciens dossiers, et des essais. Demandez d’abord un périmètre écrit : sans lui, deux chiffres ne se comparent pas.` },
      ] },
    ],
    pullQuotes: [
      { after: 5, text: 'On ne range pas des mots confiés à côté d’un numéro de téléphone.' },
      { after: 11, text: 'La machine range les dates. La décision d’appeler reste humaine.' },
      { after: 18, text: 'Dire quand un message sera lu, au moment où on l’écrit.' },
    ],
    cta: { eyebrow: 'Un écran ajouré, chaque ouverture choisie', title: 'Que dit votre rappel à quelqu’un d’autre ?', body: 'Posez votre téléphone verrouillé sur une table, lisez votre rappel actuel, et dites-nous ce qu’il ne devrait plus montrer. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: L.cabinet, kind: 'Cabinet médical', name: 'Logiciel de cabinet médical : agenda, dossier, qui voit quoi' },
      { href: L.kine, kind: 'Kinésithérapie', name: 'Logiciel kiné : séances prescrites et exercices' },
      { href: L.resa, kind: 'Réservation', name: 'Le même créneau réservé deux fois' },
      { href: L.roles, kind: 'Droits', name: 'Rôles, droits et journal d’audit' },
      { href: L.relation, kind: 'Plateforme', name: 'Créer une plateforme de mise en relation' },
      { href: L.transcription, kind: 'IA', name: 'Transcrire de l’audio en texte, en arabe et en darija' },
    ] },
  },
  en: {
    kind: 'Psychologists, centres, schools, platforms · Diary, online sessions, notes · Algeria · 2027',
    title: 'Psychologist software in Algeria (2027): diary, online sessions, protected notes and discreet reminders',
    dek: 'The door of the practice closes well. The secret can still leave through a reminder, a diary or a waiting room. Here is how to build software for psychologists that lets through what is needed, and nothing more.',
    publishedAt: 'December 2026', readTime: '34 min read', author: 'Symloop', about: ['Psychologist software', 'Software for psychologists', 'Therapy practice management software', 'Counselling practice management software', 'Online therapy app', 'Online psychologist Algeria', 'Session notes', 'Confidentiality'],
    intro: [
      `**Psychologist software keeps the diary, the reminders, the file and the session notes of a practice, without showing anybody more than they need.** It can also open a room for online sessions.`,
      `**Are you looking for help for yourself, or for somebody who matters to you?** This page is about software, and it cannot help you. Talk today to a doctor, a psychologist, a public health centre or a person you trust. If you are in danger now, contact the emergency services or go to the nearest emergency department.`,
      `The rest is for people who are preparing a tool: somebody who works alone, with a paper diary, a phone and notebooks; the head of a practice or a centre; the team that wants to create an app for remote sessions; a school, a company or an association that offers a listening service; and the IT person who is asked: “Is a standard medical program enough?”`,
      `**One clarification, once only.** The practice, the people, the times, the answers and all the counts below are constructed examples. The official pages quoted were read on 28 December 2026. We write “the client”, not “the patient”: the word suits the practice, the school and the company. Health data and the practice of the profession have their rules in Algeria: ask a professional, this page sums up none of them.`,
    ],
    sections: [
      { heading: 'The door closes well, and yet', body: [
        `The scene is constructed for the example. One practice, three psychologists, one secretary. The walls are thick, the door is good. Nobody hears anything from the corridor.`,
        `One Tuesday, a phone lights up on a desk, at work: “Reminder: your session with the psychologist tomorrow at 14:00, following…” A colleague was passing by. At the practice, the shared diary says, next to each name, why the person comes. And in the waiting room, two people who know each other cross, because the sessions follow one another without a minute between them.`,
      ], after: [
        `Nobody opened the door. The secret left through the software.`,
        `Think of a moucharabieh, the screen of turned wood found in old houses. It lets air and light through. It does not show who is behind it. Each opening was chosen, one at a time. A good tool is built the same way, around four ideas. The walls hold: it is the small things that leak, a message, a diary, a waiting room, a line on a receipt. Each person sees what their task needs, and the software says who looked. The session notes are not a field like any other. **And the application helps people to come and to come back: it never replaces the person who listens.**`,
      ] },
      { heading: 'First of all: a paper diary may be enough', body: [
        `Do you work alone, with a few sessions a week? A paper diary in a locked drawer, and a calendar on the phone without a single name, only “busy”, may do very well. In that case you need neither this page nor us.`,
        `Here are the signs that this moment is passing.`,
      ], list: [
        `**You remind people in the evening,** one by one, and now and then you forget somebody.`,
        `**Somebody else takes your appointments,** and so has to open your diary.`,
        `**Two people share a room,** and the time is negotiated in the corridor.`,
        `**You struggle to find a note** written eight months ago.`,
        `**You also hold remote sessions,** and the links leave from your personal mailbox.`,
        `**You are afraid of losing the notebook.** A notebook has no copy.`,
      ], after: [
        `Two signs or more, and the rest concerns you. **Otherwise, keep your diary, lock the drawer, and come back in a year.**`,
      ] },
      { heading: 'Five pieces, and only one to begin with', body: [
        `“Software for psychologists”, “therapy practice management software”, “counselling practice management software”, “online therapy app”: behind these words there are the same five pieces.`,
      ], preOrdered: [
        `**The diary.** Who comes, when, in which room, with which pause. It never says why.`,
        `**The reminders.** A short message with nothing personal in it, and a simple way to answer “I cannot come”.`,
        `**The file.** Contact details, signed consent, documents received, payments.`,
        `**The session notes.** Apart, closed, in the keeping of the person who listens.`,
        `**The link between two sessions.** An exercise, a document, a date. Very little.`,
      ], after: [
        `**Begin with the diary and the reminders.** Everybody uses them every day, and they hold the fewest intimate things. People learn to use the tool without risking anything serious. The notes come next, or stay in the notebook. The online room comes once the rest is calm.`,
      ] },
      { heading: 'Six places where people are listened to, six different tools', body: [
        `Look for your line: the gesture that matters, what is feared, what kills the project.`,
      ], preOrdered: [
        `**A person who works alone.** The gesture: see the whole day at a glance, then close. The fear: spending evenings filling in fields. What kills the project: a tool designed for a clinic.`,
        `**A practice with several psychologists.** The gesture: share the rooms without sharing the files. The fear: a colleague reading what is not theirs. What kills the project: one password for everybody.`,
        `**A centre with speech therapists and psychomotor therapists.** The gesture: one child, three appointments, a single trip. The fear: everything mixed in one file. What kills the project: the same fields imposed on three professions.`,
        `**A school.** The gesture: a pupil asks to talk, without the class knowing. The fear: a list that circulates. What kills the project: plugging the tool into the software for marks and absences.`,
        `**A company that offers a listening service.** The gesture: book without going through human resources. The fear: that the employer knows who called. What kills the project: a report from which a name can be guessed, in a team of four.`,
        `**An online platform.** The gesture: find somebody serious, in one’s own language, at a possible time. The fear: an unqualified person behind a fine photo. What kills the project: growing faster than the checks.`,
      ], after: [
        `For the company, one simple rule helps a great deal: it receives a number of sessions, never a list, and nothing at all when the number is too small. **Write that threshold into the contract with the psychologists, before choosing a tool.**`,
      ] },
      { heading: 'Twelve shutters: who opens what', body: [
        `Take an example file and cut it into 12 pieces: the name and phone, the time, the room or link, the name of the psychologist, the first request in the person’s own words, the notes, the documents received, the summary letter, the amounts, the emergency contact, the signed consent, and the log that says who opened the file.`,
        `Each piece is a shutter. Depending on who looks, it is open, half open or closed. **Change the person.**`,
      ], visual: 'volets', after: [
        `Psychologist in charge: 11 shutters open, and the amounts reduced to “paid” or “not paid”. Secretary: 6 open, 3 half open, 3 closed. They know that a letter is ready to go, they do not read it. Accountant: 2 open, and a number instead of the name. The person who maintains the software: 0 open, 11 closed, technical lines and nothing else.`,
        `The client sees 10 pieces out of 12. The notes stay closed in the application, and the client can talk about them with their psychologist. This is a proposal, not a rule: your practice settles it, with a professional for anything that touches the right of access. **The right moment to discuss it is before the first line of code, around a table, one shutter after another.**`,
        `This table then becomes roles in the software, and every opening leaves a trace. The general construction is explained in [roles, rights and audit log](${L.roles}).`,
      ] },
      { heading: 'Session notes have a room of their own', body: [
        `A session note is not a phone number. It holds words given in confidence. If it lives in the same table as the address and the payments, one day somebody will open it without meaning to.`,
      ], list: [
        `**Separate from the administrative file.** Another space, another key, another button to go in. The secretary does not even see how many there are.`,
        `**Opened by one person only:** the psychologist in charge. A colleague who stands in receives access to that file, for a set period, and the log records it.`,
        `**Written the way you like.** A free page, without ten compulsory fields. A template if you want one, your own.`,
        `**The notebook remains possible.** The software only records “note in the notebook, page 42”. Nobody has to type what they prefer to write by hand.`,
        `**Never in a technical log.** OWASP places [health data among what should not, as a general rule, be written directly in a log](${L.owasp}): better to remove it, mask it or encrypt it. Ask to see an error log, with an invented file.`,
        `**Exportable.** One button, one readable file, without asking permission from the company that built the tool.`,
      ], after: [
        `**And when the psychologist leaves the practice?** The question is settled in writing on the day they arrive, not on the day they leave. Who keeps the notes? Who tells the clients? Who carries on? The software then carries out that choice: it exports, it transfers a file with the client’s agreement, it closes the access on the planned day. **It does not choose for you, and a departure must never leave a file without an owner.**`,
      ] },
      { heading: 'The first contact: two or three questions, no more', body: [
        `Writing to a practice for the first time takes an effort. The page must make that effort light. And it must not receive what it cannot protect.`,
      ], preOrdered: [
        `**“What may we call you?”** A first name is enough. It can be a chosen one.`,
        `**“How can we reach you without causing you trouble?”** A number or an address, a time, and a box: “You may leave a message” or “Please leave no message”.`,
        `**“For yourself, for a child, for a couple?”** That is enough to direct the person to the right place.`,
      ], after: [
        `**Never write “Describe your problem in detail” on an open page.** Somebody will do it, late in the evening, with words that then land in a shared mailbox. Say instead: “You will talk about it in person, with the psychologist who receives you.”`,
        `Under the button, three simple statements. When you answer: “We read requests from Sunday to Thursday, 9:00 to 16:00.” Who reads. And what the page is not: an emergency service. We come back to this below, because that sentence must be present wherever a person can write.`,
      ] },
      { heading: 'The pause between two people', body: [
        `Two people cross in a corridor. One is leaving, perhaps moved. The other is early. They work in the same company. No password protects against that. A pause does.`,
        `Take a single example diary: from 9:00 to 17:00, a break from 12:30 to 13:30, sessions of 50 minutes. For each session, we fixed in advance the minutes of early arrival and the minutes of late departure. A crossing is somebody arriving before the previous person has gone out. **Lengthen the pause.**`,
      ], visual: 'couloir', after: [
        `With no pause, 8 sessions and 6 crossings. With 5 minutes, 6 sessions are left, and still 4 crossings. With 10 minutes, 6 sessions and 3 crossings. With 25 minutes, 6 sessions and no crossing, and the day ends at 16:50, just as with no pause.`,
        `Look at both sides. The pause costs 2 sessions here, and that cost comes with the first five minutes. After that, going from 5 to 25 minutes removes no further session in this example: only the end of the day moves. Your diary will give other numbers. Do the same calculation with your real times before deciding.`,
        `This pause also serves to write the note, to drink a glass of water, to be present for the next person. **The software keeps it like a real appointment: nobody can book it.** Two more helps: a second door to go out by, if the place allows it, and a message that says “please arrive just on time, the waiting room is small”.`,
      ] },
      { heading: 'A reminder lying on a table', body: [
        `A reminder has one job: that the client comes on the right day, at the right time. But a phone lies on a table, face up, in an office, a kitchen, a classroom.`,
        `Here are six pieces that can be put in the message, and two people in front of the same locked screen. The sender always carries a neutral name. At the start, the figure shows the message of our scene. **Tick and untick.**`,
      ], visual: 'rappel', after: [
        `The message of the scene gives 2 answers out of 3 to the client, and teaches 4 things out of 6 to somebody else. With everything, the client has all 3 answers, and the person at the next desk learns all 6 things. With the time alone, the client reads when to come, and the other person learns only this: there is an appointment, at a given time.`,
        `The name of the practice looks harmless. But a name can be searched, and the search gives the place and the profession. That is why, in our table, it teaches three things on its own.`,
        `**A time, and a neutral sender name chosen with the client: that is enough.** The rest waits in the application, once the phone is unlocked. Ask, at the first appointment: “Which name would you like to see? A message, a call, or nothing?” And “nothing” is a good answer.`,
      ] },
      { heading: 'What the phone shows, and what can be set', body: [
        `The client’s phone does not belong to you. The application decides one part, and the client the rest.`,
      ], list: [
        `**On Android,** the documentation describes [three levels for the locked screen](${L.android}): the full content, basic information such as the icon and the title, or nothing at all. With the second, the application can provide a replacement version that says less.`,
        `**On iPhone,** Apple’s guide explains that the person chooses, for each app, [when notification previews appear: always, when unlocked, or never](${L.ios}). That choice is theirs.`,
        `**In practice:** the text you send must be discreet by itself. Never count on a setting you cannot see.`,
        `**Text messages** do not have these levels. So an SMS must be shorter still.`,
        `**A watch, a family tablet, a shared computer** may receive the same message. Ask.`,
        `**Screenshots.** On Android, an application can ask that [screenshots, and display on a non-secure screen, be prevented](${L.secure}). That is useful for notes and documents. It stops nobody from photographing the screen with another device.`,
      ], after: [
        `Which channel for which message, and why a message does not arrive: that is the subject of [the page on notifications](${L.notifs}). **Here, a single rule: read each message again and imagine a stranger saying it aloud.**`,
      ] },
      { heading: 'The slot that comes free, and the waiting list', body: [
        `Somebody has been waiting three weeks for a place. Another person already knows that they will not come on Thursday, and does not dare to call. Between the two, one well-timed message is missing.`,
        `Our example follows 12 people who will not be able to come. Some know a week before, others the day before, another the same morning, and the last one answers no message. Two rules, set by us. A slot can be offered to the waiting list if at least 18 hours are left. And a message that arrives more than 24 hours before the person knows is forgotten: that is an assumption, not a finding. **Move the hour of the reminder.**`,
      ], visual: 'facade', after: [
        `Reminder 6 hours before: no slot given back in time, 11 too late. At 24 hours: 9 in time, 2 too late, 1 without an answer. At 48 hours: 8 in time, and 4 without an answer. At 72 hours, only 6 are in time, because 5 messages are forgotten. Too late is of no use. Too early gets lost.`,
        `Notice too that 5 people out of 12 already knew three days before, or more. For them, the best reminder is a link that is always there: “I will not be able to come”, with no need to explain.`,
        `**No reason is asked for, no reproach is written.** The answer to a cancellation fits on one line: “Noted. Here are two other dates.” And the offer sent to the waiting list does not say whose place it was. For the lock that avoids giving the same place to two people, see [the slot booked twice](${L.resa}).`,
      ] },
      { heading: 'Sessions in series, without chasing anybody', body: [
        `Regular sessions have a rhythm. The software can keep it, with tact.`,
      ], list: [
        `**Every week, or every two weeks.** The series is set in one go: same day, same time, same room. A session that falls on a public holiday moves without breaking the rest.`,
        `**An ending that is prepared.** Three sessions before the last one, the software mentions it to the psychologist only. What comes next is decided by two people, in the room.`,
        `**A chosen break.** “Let us meet again in spring” is a valid answer. A gentle date, without the status “lost”.`,
        `**A client who stops coming.** No automatic chasing. The name appears in a small list, and a human being decides: call, write, or leave the door open.`,
        `**No loyalty counter,** no badge, no “we miss you”.`,
      ], after: [
        `A message that insists can weigh heavily on somebody who hesitates. **The machine keeps the dates in order. The decision to call remains human.**`,
      ] },
      { heading: 'Children and teenagers: write down who receives what', body: [
        `The mother books. The father receives the reminder. The school would like to know. The teenager has their own phone. The software cannot settle this. It can only apply what has been decided and written.`,
      ], preOrdered: [
        `**Who may book, move or cancel an appointment?** One person, two, the teenager as well?`,
        `**Who receives the messages?** And in which words?`,
        `**The parents are separated: what does each one see?** The software must not send one parent’s address to the other by accident.`,
        `**The school: what does it receive?** Proof of attendance is not a report. And perhaps nothing at all.`,
        `**What happens when the child comes of age?** Who tells them, who loses access, on which date?`,
      ], after: [
        `Part of these questions is a matter of law: **settle them with a professional, in writing, before opening.** After that, each child’s file opens on a small sheet: who decides, who is told, who is not. The secretary reads it before picking up the phone. And if the sheet is empty, the software sends nothing.`,
      ] },
      { heading: 'Couples and families: one session, several files?', body: [
        `Two people come together. Six months later, one of them asks for a copy of everything. What are they given?`,
      ], list: [
        `**A file for the couple, and a file per person.** What was said together goes into the first. What was said alone stays in the second.`,
        `**A link that only the psychologist sees.** The secretary sees a session with two people present, and nothing more.`,
        `**Separate messages.** Each person chooses their sender name and their time. One is never answered on the other’s phone.`,
        `**A note marked “not to be shared”.** The software asks for confirmation before any export that contains it.`,
        `**A family session with four people** keeps four attendances, and a single note.`,
      ], after: [
        `Say it at the first session, in simple words: what is shared, what is not, and what happens if one of the two stops. **A rule written calmly protects everybody later.**`,
      ] },
      { heading: 'The online session: a room, not a link', body: [
        `An online session is not a link pasted into a message. It is a room, with a door, and somebody who opens it.`,
      ], list: [
        `**A waiting room of one’s own.** The client arrives, sees their first name and the time, and nobody else. The psychologist opens the door.`,
        `**A test beforehand.** Sound, image, network, in one minute, the day before.`,
        `**No recording.** That is the starting setting, and there is no button to change it during a session. A recording requested for a good reason goes through a written agreement, beforehand.`,
        `**Video encrypted on its way.** For calls in a browser, the WebRTC standard requires that [sound and image never travel unencrypted](${L.rtc}).`,
        `**One question to ask all the same.** This encryption covers each connection from one end to the other. If a server in the middle mixes or passes on the images, it may have access to what it handles. Ask: “Does your server see the session? How do you check it?”`,
        `**Voice only, in one gesture,** when the network is weak or when the client prefers not to be seen.`,
        `**The phone as a fallback.** The number is agreed before the first session, and noted in the file.`,
      ], after: [
        `A tip to write in the message of the day before: “Choose a place where nobody can hear you. A parked car does very well. Earphones help.” **An online psychologist app protects the connection. It cannot close the bedroom door.**`,
      ] },
      { heading: 'When the online session goes wrong', body: [
        `It will happen. It is better to have written it down before, calmly, than to improvise during the session. Here are six example events. For each one, four answers: what the software does by itself, what the psychologist does, what goes into the file, and what does not. **Choose an event.**`,
      ], visual: 'porte', after: [
        `Take “somebody enters the room”. A single gesture by the client cuts image and sound, like a curtain being drawn. The psychologist stops, then asks whether they wish to go on. The file says that the session was paused. It does not say who came in.`,
        `Take “the client does not appear”. The software notes “not connected”, and sends nothing. A human being decides to call.`,
        `**The fourth answer matters most: what is not written.** A file does not need a guess. Add your own events to the list, and have the whole team read them.`,
      ] },
      { heading: 'A client abroad, two clocks', body: [
        `Some families live between two countries. A person settled in Montreal may want to talk in the language of their childhood, with somebody in Algiers or Sétif.`,
      ], list: [
        `**Each sees their own time.** “18:00 for you, 12:00 for the client you are receiving.” Both, on the same line.`,
        `**The change of clocks** does not take place everywhere, nor on the same day. A series set in January must be checked in spring: the software points out the session that moves.`,
        `**The language of the session** is chosen when booking, not when saying hello.`,
        `**An emergency contact, on the spot.** A person far from you has an address, a city and emergency services that are not yours. Write them down before the first session.`,
        `**The network is not the same on both sides.** That makes the test of the day before more important.`,
      ], after: [
        `**Receiving a person who lives in another country may depend on rules on both sides,** for practising as well as for payment. Put the question to a professional before opening this service.`,
      ] },
      { heading: 'Between two sessions: little, and chosen', body: [
        `A therapy app, online or not, is tempted to do too much. It adds curves, streaks of days, marks out of ten. Stay sober.`,
      ], list: [
        `**A simple exercise,** chosen during the session by the psychologist. The application keeps it, with a date. It does not suggest one by itself.`,
        `**A mood diary, if the client wants one.** It lives on their phone. They decide, page by page, whether to show it.`,
        `**No score that worries.** No red dial, no “your level has gone down”. A word, a line, a colour of their choice.`,
        `**Questionnaires, with care.** Many have rights holders. Check the authorisation before putting one in an application, even if photocopies of it are everywhere. And the result goes to the psychologist, who talks about it, not to the client’s screen on a Sunday evening.`,
        `**Documents to read again,** few of them, which can be deleted from the phone.`,
      ], after: [
        `**Silence is allowed.** A week without writing anything is not a failure, and the application must not suggest that it is.`,
      ] },
      { heading: 'What the screen must say about urgency', body: [
        `Wherever a person can write, somebody may write on a difficult evening. So the application must speak clearly, before the first word.`,
      ], preOrdered: [
        `**“This is not an emergency service.”** On the form, in the messages, in the diary if it is shared. In Arabic and in French. Above the field, not at the bottom of the page.`,
        `**The number to call,** chosen and checked by the practice, with a button that dials. Somebody checks it again on a fixed date. This page gives none, because we have verified none.`,
        `**The time of reading, at the moment of writing.** “It is 23:10. Your message will be read tomorrow morning, after 9:00.” An exact promise reassures more than silence.`,
        `**No automatic answer that imitates a presence.** “We are here for you” is untrue at three in the morning.`,
        `**A written instruction for the team:** who reads first, who stands in, what to do when a message is worrying. This instruction is written by psychologists, not by developers.`,
      ], after: [
        `You may be offered a filter that spots a worrying message by itself. A word can be misread, a calm sentence can go through. **Do not let a filter give the team the impression that somebody is watching, if nobody is.**`,
      ] },
      { heading: 'AI: what it prepares, what it does not touch', body: [
        `The WHO writes that these technologies must [put ethics and human rights at the heart of their design, deployment and use](${L.whoai}). In a practice, that gives two short lists. Here is the first: what it may prepare.`,
      ], preOrdered: [
        `**Sort administrative messages.** A request for an appointment, an invoice, a cancellation. Not the messages of clients.`,
        `**Lay out a letter** from your own notes, the ones you choose. You read every sentence again, and you sign.`,
        `**Transcribe a dictation made after the session,** by you, alone in the room. An accent, a word of Darija, a proper name: the quality is measured with your own sentences, before deciding. See [transcription](${L.transcription}).`,
      ], after: [
        `And here is the second, what it must not do:`,
      ], ordered: [
        `**Give a diagnosis,** even “for information only”.`,
        `**Answer a person in distress** in place of a human being.`,
        `**Record a session** without a written agreement, given beforehand, that can be withdrawn.`,
        `**Give somebody a risk score.** A number reassures or frightens, and it can be wrong in both directions.`,
        `**Send your notes to a stranger.** A [private AI](${L.llm}), on the servers of the practice or in Europe, lets you know where the words go. It is more work, and it is discussed beforehand: see [our AI systems](${L.ai}).`,
      ] },
      { heading: 'French, Arabic, Darija', body: [
        `People do not confide in just any language. The tool must follow, quietly.`,
      ], list: [
        `**The application speaks the client’s language,** and so do the messages. The secretary keeps their own.`,
        `**Names, in both scripts.** Depending on who writes it, the same first name can have several spellings in French. A search must find it, without opening two files.`,
        `**Arabic from right to left, for real.** A time in the middle of a sentence, a number, a word in French: these are the places that break. They have [their own page](${L.bilingue}).`,
        `**Voice, for those who do not write.** A short voice message to say “I will be late”. It follows the same rules as the rest: who listens to it, how long it stays.`,
        `**Simple and gentle words.** “Your next moment” or “your session”? Ask the clients, not the graphic designer.`,
      ], after: [
        `**Darija is written in several ways.** So let people write as they speak, and correct nothing automatically.`,
      ] },
      { heading: 'Payments and receipts, with a neutral label', body: [
        `In some homes, two people read the same bank statement. A line “psychology session” says too much.`,
      ], list: [
        `**A label chosen with care.** A neutral company name, without a profession. Ask your bank or your payment provider exactly what will be displayed, then make a real test.`,
        `**A receipt that the client collects** in their own space, instead of an attachment sent to a shared address.`,
        `**Paying on the spot remains possible.** The software records “paid”, with the date.`,
        `**A third party sometimes pays.** A parent, an employer, an association. The third party receives an amount and a month, not days or times.`,
        `**A missed session.** Your rule is yours. State it beforehand, and always let a person decide before an amount is requested.`,
      ], after: [
        `What a receipt must contain, and what must be declared: ask your accountant, this page says nothing about it. For taking card payments in an application, see [online payment](${L.paiement}).`,
      ] },
      { heading: 'Security, in the gestures of the day', body: [
        `The theory is elsewhere: [securing an application](${L.securiser}) tells it in full. Here is what changes for you, on an ordinary Tuesday.`,
      ], list: [
        `**Two steps to get in.** A password, then a code or a key. For everybody, including the head of the practice.`,
        `**The screen closes by itself.** Two minutes without moving, and the notes disappear. One gesture brings them back.`,
        `**One account per person.** A “secretary” account shared by three people makes the log useless.`,
        `**A lost phone.** Its access is cut from another device. Try it on a quiet day.`,
        `**Backups that have been tried.** A backup that nobody has ever opened is only a hope. [How to try it](${L.backup}).`,
        `**The log, read again once a month.** Who opened which file, and why? Ten lines at random, two people reading.`,
        `**No real file in the tests.** Never. Invented people, with invented names.`,
      ], after: [
        `**And if something leaks all the same?** One sheet, written beforehand: who cuts, who calls, who tells the people concerned, and in what order. As for the obligations, ask a professional.`,
      ] },
      { heading: 'You are founding a platform of online psychologists', body: [
        `“Online psychologist, Algeria”: the idea may answer a need for discretion and for distance. It asks for more care than an ordinary marketplace.`,
      ], preOrdered: [
        `**Diplomas are checked by a person.** The document, the identity, an interview by video. The software keeps the date and the name of whoever checked, and reminds you when to do it again.`,
        `**A suspension is ready before the opening.** Who decides, in how many steps, and what becomes of the sessions already booked? Nobody must find themselves alone from one day to the next.`,
        `**The choice rests on few things:** the language, the hours, the public, the approach stated in simple words. Two or three names suggested, rather than two hundred photos.`,
        `**Changing is easy.** “I would rather talk to somebody else”: one button, no explanation to give, and no reproach passed on to the first psychologist.`,
        `**The entrance is human.** Somebody reads each first request, and knows how to direct people elsewhere when a screen is not the right place.`,
        `**One city, one language, fifteen psychologists.** Start small, with people you know.`,
      ], after: [
        `Finding the balance between those who offer and those who look is a craft: [creating a platform that puts people in touch](${L.relation}) describes it. None of that is specific to psychologists. **What is specific is that there is no room for sending somebody to the wrong person.**`,
      ] },
      { heading: 'Neither reading sessions nor giving stars', body: [
        `Two questions that every founder ends up asking. Here are our answers, and the reasons for them.`,
      ], list: [
        `**What can the platform itself read?** Of what is said and written in a session: nothing. It knows that a session took place, when, and whether it is paid. The notes are closed with a key that it does not have.`,
        `**The other side, stated frankly:** if the psychologist loses their key, the platform cannot reopen the notes. Plan a spare key, kept by the psychologist, outside the tool.`,
        `**Why no stars?** A difficult session can be a good session. A star pushes people to please. And a public review, even without a name, can reveal to a relative that somebody sees a psychologist.`,
        `**What instead?** Three private questions after a few sessions: “Did you feel listened to? Do the times suit you? Would you like to talk to somebody from the team?” The answer goes to a named person.`,
        `**A complaint has a path.** An address, a person, an answer. It does not turn into a public comment.`,
        `**No advertising.** No tracker on the pages where people look for help, and no list sent to an advertising network.`,
      ], after: [
        `**A helping relationship is not ranked like a restaurant.** Your home page can say so in these simple words, and it will give confidence to the right people.`,
      ] },
      { heading: 'Is a standard medical program enough?', body: [
        `That is the question put to the IT person. Three honest answers.`,
      ], preOrdered: [
        `**A ready-made program is enough** if you work alone, with a diary, reminders and payments. Check four points: the text of the reminders can be edited, the diary can hide the reason, the notes can stay empty, and the export exists.`,
        `**A medical program, well set up, may be enough** for a practice. It already knows files and roles. Remove the fields that serve no purpose: blood pressure, prescription, procedures. Then make the decisive test, signed in with the secretary’s account: what can be seen of the notes? If the answer is “the title” or “the date and three words”, that is already too much.`,
        `**A custom tool is worth discussing** when several professions share one child, when a school or a company is involved, when the notes must be closed even to the host, when you are opening a platform, or when your reminders must change name from one client to another.`,
      ], after: [
        `The medical file, the waiting room and the prescription have [their page](${L.cabinet}). Physiotherapy, with its prescribed and counted sessions, has [its own](${L.kine}). **If one of the two describes your day better than this one, follow it.** And for clients who use their phone, the iOS and Android application has [its own presentation](${L.mobile}).`,
      ] },
      { heading: 'The test, with invented people', body: [
        `One morning, three people from the practice, ten imaginary files. You look for what gets out through the small openings.`,
      ], preOrdered: [
        `**The phone on the table.** The real messages are sent to a locked phone, placed in the middle. A colleague who knows nothing reads aloud. What have they learned?`,
        `**Two people who cross.** The day is played out in the real corridor, with a watch. Where do they stand?`,
        `**The secretary’s account.** You try to read a note. Through the diary, through the search, through the export, through printing.`,
        `**The network cut,** in the middle of a trial online session. Who calls whom? Is the number the right one?`,
        `**A forwarded link.** A third person clicks. They must stay outside, and see no name.`,
        `**A departure.** A psychologist leaves tomorrow. You export, transfer, close. Then you try to sign in with their old account.`,
        `**A message at 23:00.** Does the screen say when it will be read, before anything is written?`,
        `**A copy reopened.** You restore the backup on another machine, and open an invented file.`,
      ], after: [
        `Note each surprise in one sentence, then start again the following week. **The test is passed when the colleague who knew nothing has still learned nothing.**`,
      ] },
      { heading: 'When it is better not to build it', body: [
        `Here are the cases where it is better to wait, or to do something simpler.`,
      ], list: [
        `**You want to replace a presence with an application.** Nobody should build that. The WHO points out that digital tools are [not a substitute for functioning health systems](${L.whodig}).`,
        `**Nobody will read the messages.** Then do not open a message box. A number and opening hours are more honest.`,
        `**The team does not agree on who sees what.** The software will not settle that disagreement, it will set it in place.`,
        `**You have no way to check diplomas.** A platform can wait. Trust cannot.`,
        `**Your diary works.** If nothing gets lost and nobody complains, keep it.`,
        `**Your budget covers the purchase, not what follows.** A tool that holds files is kept up to date every month.`,
      ], after: [
        `**And if you hesitate,** change only two things this week: the text of your reminders, and ten minutes between two sessions. That takes no software at all.`,
      ] },
      { heading: 'Twelve terms for reading a quote', body: [
        `For the IT person, and for you on the day of the meeting.`,
      ], list: [
        `**End-to-end encryption.** Only the devices of the two people can read. Ask who keeps the keys, and what the server sees.`,
        `**Encryption at rest.** The data is encrypted on the disk. That protects against a stolen disk, not against an account that is too open.`,
        `**RBAC.** Rights by role. Ask for a rule per file as well: being a psychologist does not open every file.`,
        `**Audit log.** The record of openings. Ask whether it notes reading, not only changes.`,
        `**WebRTC.** The video call in the browser or the application.`,
        `**TURN server.** A relay, used when two devices cannot reach each other directly. Ask where it is located.`,
        `**Push notification payload.** What the notification contains when it is sent. Ask for “new message”, without the message.`,
        `**Tokenisation of identity.** A number instead of the name, and the matching table kept elsewhere.`,
        `**Retention period.** How long things are kept. A professional tells you which, the software applies it.`,
        `**FHIR.** A standard for exchanging health data. Useful if you exchange with a hospital, not needed otherwise.`,
        `**Export.** Your data, in a format that can be read without the tool. Ask for a sample before signing.`,
        `**Tenant.** One practice, in a service shared by several. Ask to see the separation test.`,
      ] },
      { heading: 'The construction, one proof after another', body: [
        `No durations here. At each step, something you can see with your own eyes.`,
      ], preOrdered: [
        `**The table of shutters.** Proof: a sheet signed by the team, who sees what.`,
        `**The texts.** Reminders, contact page, sentence about urgency, in both languages. Proof: a stranger reads them and learns nothing.`,
        `**The diary and the pauses.** Proof: a real week, with no reason visible.`,
        `**The reminders and the waiting list.** Proof: a place given back is offered, once only, to one person only.`,
        `**The file and the roles.** Proof: the secretary’s account reaches no note, by any path.`,
        `**The notes and their export.** Proof: you open the exported file on a computer without the tool.`,
        `**The online room.** Proof: the six events, played one by one.`,
        `**Opening to a few volunteers,** then to everybody. Proof: one month of the log, read again by two people.`,
      ], after: [
        `The notes only come sixth, and that is deliberate. **You entrust intimate words to a tool only after seeing it keep simple things.**`,
      ] },
      { heading: 'Your request, on one page', body: [
        `Copy this list, answer each point in one line, and send the same sheet to every company.`,
      ], preOrdered: [
        `**Who you are:** alone, practice, centre, school, company, platform.`,
        `**How many people receive clients,** and how many rooms.`,
        `**Your professions:** psychologists, speech therapists, psychomotor therapists.`,
        `**A typical day,** with its pauses.`,
        `**Who sees what:** the 12 shutters, filled in.`,
        `**Where the notes live:** notebook, tool, or both.`,
        `**The exact text of the reminder,** and the sender name.`,
        `**Online sessions:** yes, no, later, and for which countries.`,
        `**Children:** who decides, who is told.`,
        `**The sentence about urgency,** and who reads the messages.`,
        `**The languages,** on the screen and by voice.`,
        `**Where the servers are,** and who holds the keys.`,
        `**The export and the end:** what you take with you if you stop.`,
      ], after: [
        `The long version is written with [the specification](${L.cahier}). And to weigh an existing tool against a custom one, see [how to decide](${L.choisir}).`,
      ] },
      { heading: 'The best companies to create software for psychologists in Algeria', body: [
        `This page ranks nobody. And let us say it clearly: **we have not checked which of these companies have already built such a tool.** Here are lists with their sources, depending on what you are looking for.`,
      ], list: [
        `**A ready-made practice program:** [medical practice software](${L.listmed}).`,
        `**Health applications already running:** [medical apps](${L.appmed}).`,
        `**An application for your clients:** [app development companies](${L.apps}).`,
        `**A tool adapted to your centre:** [custom software development](${L.sm}).`,
        `**A platform by subscription:** [SaaS development](${L.saas}).`,
        `**A mock-up with a single person:** [freelance platforms](${L.free}).`,
      ], after: [
        `Then seven questions, to all of them, ours included. **Ask for the answer to be shown on the screen.**`,
      ], ordered: [
        `**“Sign in with the secretary’s account. What can be seen of the notes?”**`,
        `**“Send a reminder to this locked phone. Let us read it together.”**`,
        `**“Who, on your side, can open a file? Show us the log.”**`,
        `**“What does your server see during a video session?”**`,
        `**“A psychologist leaves tomorrow. Show us the export and the closing.”**`,
        `**“Which data do you use for your tests?”**`,
        `**“We stop in a year. What do we receive, and what is left on your side?”**`,
      ] },
      { heading: 'Symloop: our share of the work', body: [
        `Symloop is a software company in Algiers and Sétif, with more than 100 projects delivered. It builds custom software, iOS and Android applications, web platforms, SaaS and AI systems, including private AI, on the client’s servers or in Europe. **Listening is your profession. Ours stops at the tool.**`,
        `Four points to know before writing to us.`,
      ], list: [
        `**A written scope before starting.** The table of shutters and the text of the reminders belong in it. If a point matters to you, ask for it to be written there.`,
        `**A demo every two weeks.** Come with the secretary, and a locked phone.`,
        `**The code and the accounts in the client’s name.** For another rule, have it written in the scope.`,
        `**A rating of 5.0 on Clutch,** to be read at the source.`,
      ], after: [
        `See [software development](${L.soft}), then [write to us](${L.contact}) with three things: your typical day, the text of your current reminder, and the list of who sees what. **Send us no real file, and no name.**`,
      ] },
      { heading: 'Twelve questions about psychologist software', faq: [
        { q: 'What does psychologist software do?', a: `It keeps the diary, sends discreet reminders, holds the administrative file, and can keep the session notes in a separate space. It can also open a room for online sessions. It does not treat anybody, and it does not replace the person who listens.` },
        { q: 'Is a medical practice program enough?', a: `Sometimes yes, if it can be set up: reason hidden in the diary, reminder text that can be edited, notes closed to the secretary, export. Make the test with the secretary’s account and an invented file. If part of the notes appears, look for something else.` },
        { q: 'Can the secretary read the notes?', a: `They should not be able to. In our example, they see 6 pieces out of 12, 3 in part, and 3 are closed to them, including the notes. That is a proposal: your practice sets its own, and the software applies it everywhere, including in search and printing.` },
        { q: 'Can sessions be held online?', a: `Technically, yes: a private room, video encrypted on its way, voice only when the network is weak, and the phone as a fallback. Whether a remote session suits a client is for their psychologist to judge. For the rules, ask a professional.` },
        { q: 'Are the sessions recorded?', a: `They should not be by default. A good tool has no recording button during the session. If a recording is necessary, it needs a written agreement, given beforehand, with a date for deletion.` },
        { q: 'Is it safe on a phone?', a: `No phone is without risk. That risk is reduced with a neutral message, sign-in in two steps, a screen that closes by itself and an access that can be cut remotely. The client also sets, on their side, the preview of notifications.` },
        { q: 'What should a reminder contain?', a: `The time, and a neutral sender name chosen with the client. Not the word “psychologist”, not the reason, not the address. The rest opens in the application, once the phone is unlocked.` },
        { q: 'Can AI take the notes?', a: `It can transcribe a dictation that you make after the session, and you read it again. It should not listen to the session without a written agreement, give a diagnosis or give a risk score. Measure its quality with your own sentences, above all in Arabic and Darija.` },
        { q: 'Does an application replace a psychologist?', a: `No. It helps people to book, to come and to come back. Listening, judgement and decisions remain human. If you need help for yourself, talk to a health professional or to a person you trust.` },
        { q: 'Can it be used in Arabic and in French?', a: `Yes, if it is planned from the beginning: the screen, the messages, the search for names in both scripts, the receipts. Each client keeps their language, and the secretary theirs. Adding Arabic afterwards takes more work.` },
        { q: 'Can we start with the diary only?', a: `Yes, and that is our advice. The diary and the reminders serve every day and hold few intimate things. Keep your notes in the notebook while you get used to it. Only check that the tool can grow, and that your data can leave it.` },
        { q: 'What does the budget depend on?', a: `On the number of people who receive clients, the professions brought together, online sessions, languages, how tightly the notes are closed, the transfer of old files, and the tests. Ask first for a written scope: without it, two figures cannot be compared.` },
      ] },
    ],
    pullQuotes: [
      { after: 5, text: 'Words given in confidence are not kept next to a phone number.' },
      { after: 11, text: 'The machine keeps the dates in order. The decision to call remains human.' },
      { after: 18, text: 'Say when a message will be read, at the moment it is written.' },
    ],
    cta: { eyebrow: 'A lattice screen, each opening chosen', title: 'What does your reminder tell somebody else?', body: 'Put your locked phone on a table, read your current reminder, and tell us what it should no longer show. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. A written scope before starting, a demo every two weeks, code and accounts in your name.' },
    related: { label: 'Read also', items: [
      { href: L.cabinet, kind: 'Medical practice', name: 'Medical practice software: diary, file, who sees what' },
      { href: L.kine, kind: 'Physiotherapy', name: 'Physiotherapy software: prescribed sessions and exercises' },
      { href: L.resa, kind: 'Booking', name: 'The same slot booked twice' },
      { href: L.roles, kind: 'Rights', name: 'Roles, rights and audit log' },
      { href: L.relation, kind: 'Platform', name: 'Creating a platform that puts people in touch' },
      { href: L.transcription, kind: 'AI', name: 'Turning audio into text, in Arabic and Darija' },
    ] },
  },
  ar: {
    kind: 'أخصائيون نفسيون ومراكز ومدارس ومنصات · المواعيد والجلسات عن بعد والملاحظات · الجزائر · 2027',
    title: 'برنامج للأخصائي النفسي في الجزائر (2027): المواعيد، والجلسات عن بعد، وملاحظات محمية، وتذكيرات متكتمة',
    dek: 'باب العيادة يُغلق جيداً. أما السرّ فقد يخرج من تذكير، أو من جدول مواعيد، أو من قاعة انتظار. إليك كيف يُبنى برنامج للأخصائي النفسي يُمرّر ما يلزم، ولا شيء غيره.',
    publishedAt: 'ديسمبر 2026', readTime: '34 دقيقة قراءة', author: 'Symloop', about: ['برنامج للأخصائي النفسي', 'تطبيق أخصائي نفسي', 'تطبيق طبيب نفسي', 'تطبيق استشارات نفسية', 'جلسات نفسية عن بعد', 'برنامج تسيير عيادة نفسية', 'أخصائي نفسي أونلاين في الجزائر', 'ملاحظات الجلسة', 'السرية'],
    intro: [
      `**برنامج للأخصائي النفسي هو أداة تنظّم مواعيد العيادة وتذكيراتها وملفاتها وملاحظات جلساتها، من دون أن تُظهر لأي شخص أكثر مما يحتاج إليه.** ويمكنه أيضاً أن يفتح قاعة للجلسات عن بعد.`,
      `**هل تبحث عن مساعدة لنفسك، أو لشخص يهمّك أمره؟** هذه الصفحة تتحدث عن البرمجيات، ولا تستطيع أن تساعدك. تحدّث اليوم إلى طبيب، أو أخصائي نفسي، أو مركز صحة عمومي، أو شخص تثق به. وإذا كنت في خطر الآن، فاتصل بمصالح الاستعجالات أو توجّه إلى أقرب قسم استعجالات.`,
      `أما الباقي فموجّه إلى من يحضّرون أداة: شخص يعمل وحده، بدفتر مواعيد ورقي وهاتف وكراريس؛ ومسؤول عن عيادة أو مركز؛ وفريق يريد إنشاء تطبيق لجلسات عن بعد؛ ومدرسة أو شركة أو جمعية تقدّم خدمة استماع؛ ومسؤول الإعلام الآلي الذي يُسأل: «هل يكفي برنامج طبي عادي؟»`,
      `**توضيح واحد، نقوله مرة واحدة.** العيادة والأشخاص والمواعيد والأجوبة وكل الأعداد التالية أمثلة مركّبة. والصفحات الرسمية المذكورة قُرئت يوم 28 ديسمبر 2026. ونكتب «الشخص المتابَع» لا «المريض» ولا «الزبون»: فهذه العبارة تناسب العيادة والمدرسة والشركة. ولبيانات الصحة ولممارسة المهنة قواعدها في الجزائر: اسأل عنها مختصاً، فهذه الصفحة لا تلخّص أي قاعدة منها.`,
    ],
    sections: [
      { heading: 'الباب مغلق جيداً، ومع ذلك', body: [
        `المشهد مركّب للمثال. عيادة فيها ثلاثة أخصائيين نفسيين وسكرتارية. الجدران سميكة، والباب متين. ولا أحد يسمع شيئاً من الممر.`,
        `يوم ثلاثاء، يضيء هاتف على مكتب في مكان العمل: «تذكير: جلستك عند الأخصائي النفسي غداً على الساعة 14:00، تتمة لـ…» وكان أحد الزملاء يمرّ من هناك. وفي العيادة، يذكر جدول المواعيد المشترك، بجانب كل اسم، سبب المجيء. وفي قاعة الانتظار يتلاقى شخصان يعرف أحدهما الآخر، لأن الجلسات تتوالى بلا دقيقة واحدة بينها.`,
      ], after: [
        `لم يفتح أحد الباب. لقد خرج السرّ من البرنامج.`,
        `فكّر في المشربية، ذلك الحاجز من الخشب المخروط. إنها تُدخل الهواء والضوء، ولا تُظهر من يقف خلفها. وكل فتحة فيها اختيرت واحدة واحدة. وهكذا تُبنى الأداة الجيدة، حول أربع أفكار. الجدران صامدة: الأشياء الصغيرة هي التي تُسرّب، رسالة، أو جدول مواعيد، أو قاعة انتظار، أو سطر في وصل. وكل شخص يرى ما تحتاج إليه مهمته، والبرنامج يقول من نظر. وملاحظات الجلسة ليست خانة كغيرها. **والتطبيق يساعد على المجيء وعلى العودة: ولا يحلّ أبداً محلّ الإنسان الذي يستمع.**`,
      ] },
      { heading: 'قبل كل شيء: قد يكفي دفتر مواعيد ورقي', body: [
        `هل تعمل وحدك، بجلسات قليلة في الأسبوع؟ دفتر مواعيد في درج مقفل، وتقويم على الهاتف بلا أي اسم، فيه كلمة «مشغول» فقط، قد يكفيان تماماً. وعندها لا تحتاج إلى هذه الصفحة ولا إلينا.`,
        `وهذه علامات تدل على أن هذه المرحلة تنتهي.`,
      ], list: [
        `**تذكّر الأشخاص مساءً،** واحداً واحداً، ويحدث أن تنسى أحدهم.`,
        `**شخص آخر يحجز مواعيدك،** فلا بدّ أن يفتح جدولك.`,
        `**شخصان يتقاسمان قاعة واحدة،** ويُتّفق على الساعة في الممر.`,
        `**تجد صعوبة في العثور على ملاحظة** كُتبت قبل ثمانية أشهر.`,
        `**تعقد جلسات عن بعد أيضاً،** والروابط تخرج من بريدك الشخصي.`,
        `**تخشى أن يضيع الدفتر.** فالدفتر لا نسخة له.`,
      ], after: [
        `علامتان أو أكثر، والباقي يعنيك. **وإلا فاحتفظ بدفترك، وأقفل الدرج، وعد بعد سنة.**`,
      ] },
      { heading: 'خمس قطع، وواحدة فقط للبداية', body: [
        `«تطبيق أخصائي نفسي»، «تطبيق طبيب نفسي»، «برنامج تسيير عيادة نفسية»، «تطبيق استشارات نفسية»: وراء هذه الكلمات نجد القطع الخمس نفسها.`,
      ], preOrdered: [
        `**جدول المواعيد.** من يأتي، ومتى، وفي أي قاعة، وبأي استراحة. ولا يذكر أبداً لماذا.`,
        `**التذكيرات.** رسالة قصيرة ليس فيها شيء شخصي، وطريقة سهلة للرد: «لن أستطيع الحضور».`,
        `**الملف.** بيانات الاتصال، والموافقة الموقّعة، والوثائق المستلمة، والمدفوعات.`,
        `**ملاحظات الجلسة.** على حدة، مغلقة، في عهدة من يستمع.`,
        `**الصلة بين جلستين.** تمرين، أو وثيقة، أو تاريخ. أشياء قليلة.`,
      ], after: [
        `**ابدأ بجدول المواعيد والتذكيرات.** فهي ما يستعمله الجميع كل يوم، وفيها أقل قدر من الأشياء الحميمة. وبها يتعلّم الفريق استعمال الأداة من دون مجازفة خطيرة. ثم تأتي الملاحظات، أو تبقى في الدفتر. أما قاعة الجلسات عن بعد فتأتي حين يستقر الباقي.`,
      ] },
      { heading: 'ستة أماكن للاستماع، وست أدوات مختلفة', body: [
        `ابحث عن سطرك: الحركة المهمة، وما يُخشى، وما يُفشل المشروع.`,
      ], preOrdered: [
        `**أخصائي نفسي يعمل وحده.** الحركة: أن يرى يومه بنظرة واحدة، ثم يغلق. الخشية: أن يقضي أمسياته في ملء الخانات. ما يُفشل المشروع: أداة صُمّمت لمصحّة.`,
        `**عيادة فيها عدة أخصائيين نفسيين.** الحركة: تقاسم القاعات من دون تقاسم الملفات. الخشية: أن يقرأ زميل ما لا يعنيه. ما يُفشل المشروع: كلمة سر واحدة للجميع.`,
        `**مركز فيه أخصائيو نطق وأخصائيو حركية نفسية.** الحركة: طفل واحد، وثلاثة مواعيد، وتنقّل واحد. الخشية: خلط كل شيء في ملف واحد. ما يُفشل المشروع: الخانات نفسها مفروضة على ثلاث مهن.`,
        `**مدرسة.** الحركة: تلميذ يطلب أن يتحدث، من دون أن يعلم القسم. الخشية: قائمة تتنقل بين الأيدي. ما يُفشل المشروع: وصل الأداة ببرنامج النقاط والغيابات.`,
        `**شركة تقدّم خدمة استماع.** الحركة: حجز موعد من دون المرور بالموارد البشرية. الخشية: أن يعرف صاحب العمل من اتصل. ما يُفشل المشروع: تقرير يُستنتج منه اسم، في فريق من أربعة أشخاص.`,
        `**منصة على الإنترنت.** الحركة: العثور على شخص جاد، بلغتك، وفي ساعة ممكنة. الخشية: شخص غير مؤهّل خلف صورة جميلة. ما يُفشل المشروع: النمو أسرع من التحقق.`,
      ], after: [
        `وفي حالة الشركة، تفيد قاعدة بسيطة كثيراً: تستلم عدد الجلسات، ولا تستلم قائمة أبداً، ولا تستلم شيئاً إذا كان العدد صغيراً جداً. **اكتب هذا الحد في العقد مع الأخصائيين النفسيين، قبل اختيار الأداة.**`,
      ] },
      { heading: 'اثنتا عشرة نافذة: من يفتح ماذا', body: [
        `لنأخذ ملفاً للمثال ونقسّمه إلى 12 عنصراً: الاسم والهاتف، والساعة، والقاعة أو الرابط، واسم الأخصائي النفسي، والطلب الأول بكلمات الشخص، والملاحظات، والوثائق المستلمة، ورسالة الخلاصة، والمبالغ، والشخص الذي نتصل به عند الحاجة، والموافقة الموقّعة، والسجل الذي يقول من فتح الملف.`,
        `كل عنصر نافذة. وبحسب من ينظر، تكون مفتوحة أو نصف مفتوحة أو مغلقة. **غيّر الشخص.**`,
      ], visual: 'volets', after: [
        `الأخصائي النفسي المتابِع: 11 نافذة مفتوحة، والمبالغ تقتصر على «مدفوع» أو «غير مدفوع». والسكرتارية: ست نوافذ مفتوحة، وثلاث نصف مفتوحة، وثلاث مغلقة. تعرف أن رسالة جاهزة للإرسال، ولا تقرؤها. والمحاسبة: نافذتان مفتوحتان، ورقم مكان الاسم. أما من يصون البرنامج: فلا نافذة مفتوحة، و11 مغلقة، وأسطر تقنية لا غير.`,
        `ويرى الشخص المتابَع عشرة عناصر من 12. وتبقى الملاحظات مغلقة في التطبيق، ويستطيع أن يتحدث عنها مع أخصائيه النفسي. هذا اقتراح وليس قاعدة: عيادتك هي التي تضبطه، مع مختص في كل ما يخصّ حق الاطلاع. **وأنسب وقت لمناقشته هو قبل أول سطر من الشيفرة، حول طاولة، نافذة بعد نافذة.**`,
        `ثم يصبح هذا الجدول أدواراً في البرنامج، ويترك كل فتح أثراً. والبناء العام مشروح في [الأدوار والصلاحيات وسجل التدقيق](${L.roles}).`,
      ] },
      { heading: 'لملاحظات الجلسة غرفة خاصة بها', body: [
        `ملاحظة الجلسة ليست رقم هاتف. فيها كلمات أُودعت عن ثقة. وإذا عاشت في الجدول نفسه مع العنوان والمدفوعات، فسيفتحها أحدهم يوماً من دون قصد.`,
      ], list: [
        `**مفصولة عن الملف الإداري.** مكان آخر، ومفتاح آخر، وزر آخر للدخول. والسكرتارية لا ترى حتى عددها.`,
        `**يفتحها شخص واحد:** الأخصائي النفسي المتابِع. والزميل الذي يعوّضه يحصل على دخول إلى هذا الملف وحده، لمدة محددة، ويسجّل السجل ذلك.`,
        `**تُكتب كما تشاء.** صفحة حرة، بلا عشر خانات إلزامية. ونموذج إن أحببت، يكون نموذجك أنت.`,
        `**ويبقى الدفتر ممكناً.** يكتب البرنامج فقط: «الملاحظة في الدفتر، الصفحة 42». ولا أحد ملزم بأن يرقن ما يفضّل كتابته بيده.`,
        `**ولا تظهر أبداً في سجل تقني.** تضع OWASP [بيانات الصحة ضمن ما لا ينبغي، كقاعدة عامة، أن يُكتب كما هو في السجل](${L.owasp}): الأفضل حذفها أو إخفاؤها أو تشفيرها. اطلب أن ترى سجل أخطاء، بملف مخترَع.`,
        `**قابلة للتصدير.** زر واحد، وملف مقروء، من دون طلب إذن من الشركة التي بنت الأداة.`,
      ], after: [
        `**وماذا حين يغادر الأخصائي النفسي العيادة؟** يُحسم هذا السؤال كتابةً يوم وصوله، لا يوم مغادرته. من يحتفظ بالملاحظات؟ ومن يُبلغ الأشخاص المتابَعين؟ ومن يتولى المتابعة؟ ثم ينفّذ البرنامج هذا الاختيار: يصدّر، وينقل الملف بموافقة صاحبه، ويغلق الدخول في اليوم المحدد. **إنه لا يختار مكانك، ولا يجوز أن تترك مغادرة ملفاً بلا مسؤول.**`,
      ] },
      { heading: 'الاتصال الأول: سؤالان أو ثلاثة، لا أكثر', body: [
        `الكتابة إلى عيادة لأول مرة تتطلب جهداً. فعلى الصفحة أن تجعل هذا الجهد خفيفاً، وألا تستلم ما لا تعرف كيف تحميه.`,
      ], preOrdered: [
        `**«كيف تحب أن نناديك؟»** الاسم الأول يكفي. ويمكن أن يكون اسماً مختاراً.`,
        `**«كيف نتصل بك من دون أن نحرجك؟»** رقم أو عنوان، وساعة، وخانة: «يمكنكم ترك رسالة» أو «لا تتركوا رسالة».`,
        `**«لك، أم لطفل، أم لزوجين؟»** هذا يكفي للتوجيه إلى الشخص المناسب.`,
      ], after: [
        `**لا تكتب أبداً «صف مشكلتك بالتفصيل» في صفحة مفتوحة.** سيفعل أحدهم ذلك، في ساعة متأخرة، بكلمات تصل بعدها إلى بريد مشترك. قل بدلاً من ذلك: «ستتحدث عن الأمر مباشرة مع الأخصائي النفسي الذي سيستقبلك.»`,
        `وتحت الزر ثلاثة أشياء بسيطة. متى تجيبون: «نقرأ الطلبات من الأحد إلى الخميس، من 9:00 إلى 16:00.» ومن يقرأ. وما لا تقدّمه الصفحة: فهي ليست مصلحة استعجالات. سنعود إلى هذا لاحقاً، لأن هذه الجملة يجب أن تكون حاضرة في كل مكان يمكن أن يُكتب فيه.`,
      ] },
      { heading: 'الاستراحة بين شخصين', body: [
        `شخصان يتلاقيان في ممر. أحدهما خارج، وربما كان متأثراً. والآخر وصل قبل موعده. وهما يعملان في الشركة نفسها. لا كلمة سر تحمي من هذا. لكن الاستراحة تحمي منه.`,
        `لنأخذ جدولاً واحداً للمثال: من 9:00 إلى 17:00، مع توقف من 12:30 إلى 13:30، وجلسات من 50 دقيقة. وقد حددنا مسبقاً، لكل جلسة، دقائق الوصول المبكر ودقائق التأخر في المغادرة. والتلاقي هو أن يصل شخص قبل أن يخرج الذي قبله. **أطِل الاستراحة.**`,
      ], visual: 'couloir', after: [
        `بلا استراحة: ثماني جلسات، وست مرات تلاقٍ. ومع خمس دقائق: تبقى ست جلسات، وأربع مرات تلاقٍ. ومع عشر دقائق: ست جلسات وثلاث مرات. ومع 25 دقيقة: ست جلسات ولا تلاقي، وينتهي اليوم عند 16:50، كما ينتهي بلا استراحة.`,
        `انظر إلى الجهتين. تكلّف الاستراحة هنا جلستين، وهذه الكلفة تأتي مع الدقائق الخمس الأولى. وبعدها لا يُنقص الانتقال من خمس دقائق إلى 25 أي جلسة أخرى في هذا المثال: نهاية اليوم وحدها هي التي تتحرك. سيعطيك جدولك أعداداً أخرى. فقم بالحساب نفسه بمواعيدك الحقيقية قبل أن تقرر.`,
        `وتفيد هذه الاستراحة أيضاً في كتابة الملاحظة، وشرب كأس ماء، والحضور الكامل مع الشخص التالي. **ويحفظها البرنامج كأنها موعد حقيقي: لا أحد يستطيع حجزها.** ومساعدتان أخريان: باب ثانٍ للخروج إن سمح المكان، ورسالة تقول: «نرجو الوصول في الساعة بالضبط، فقاعة الانتظار صغيرة».`,
      ] },
      { heading: 'تذكير على هاتف موضوع فوق طاولة', body: [
        `للتذكير عمل واحد: أن يأتي الشخص المتابَع في اليوم الصحيح وفي الساعة الصحيحة. لكن الهاتف يبقى فوق طاولة، وشاشته إلى الأعلى، في مكتب أو مطبخ أو قسم.`,
        `إليك ستة عناصر يمكن وضعها في الرسالة، وشخصين أمام الشاشة المقفلة نفسها. أما المرسل فيحمل دائماً اسماً محايداً. وفي البداية يعرض الشكل رسالة مشهدنا. **اختر عنصراً أو أزله.**`,
      ], visual: 'rappel', after: [
        `رسالة المشهد تعطي الشخص المتابَع جوابين من ثلاثة، وتُعلم شخصاً آخر بأربعة أشياء من ستة. ومع كل العناصر يحصل على أجوبته الثلاثة، ويعرف جاره في المكتب الأشياء الستة كلها. ومع الساعة وحدها يقرأ متى يأتي، ولا يعرف الآخر إلا هذا: هناك موعد، في ساعة معيّنة.`,
        `يبدو اسم العيادة بريئاً. لكن الاسم يُبحث عنه، والبحث يعطي المكان والمهنة. ولهذا يُعلّم وحده، في جدولنا، ثلاثة أشياء.`,
        `**ساعة، واسم مرسل محايد يُختار مع الشخص المتابَع: هذا يكفي.** والباقي ينتظره في التطبيق، بعد فتح قفل الهاتف. اسأله في أول موعد: «أي اسم تحب أن يظهر؟ رسالة، أم مكالمة، أم لا شيء؟» و«لا شيء» جواب جيد.`,
      ] },
      { heading: 'ما يعرضه الهاتف، وما يمكن ضبطه', body: [
        `هاتف الشخص المتابَع ليس ملكك. التطبيق يقرر جزءاً، وصاحب الهاتف يقرر الباقي.`,
      ], list: [
        `**على Android،** تصف الوثائق الرسمية [ثلاثة مستويات للشاشة المقفلة](${L.android}): المحتوى كله، أو معلومات أساسية مثل الأيقونة والعنوان، أو لا شيء. ومع المستوى الثاني يستطيع التطبيق أن يقدّم نسخة بديلة أكثر تكتّماً.`,
        `**على iPhone،** يشرح دليل Apple أن صاحب الهاتف يختار، لكل تطبيق، [متى تظهر معاينة الإشعارات: دائماً، أو بعد فتح القفل، أو أبداً](${L.ios}). وهذا الاختيار له.`,
        `**والنتيجة العملية:** يجب أن يكون النص المرسَل متكتّماً بذاته. لا تعتمد أبداً على إعداد لا تراه.`,
        `**ورسائل SMS** ليست لها هذه المستويات. فيجب أن تكون أقصر.`,
        `**ساعة ذكية، أو لوح عائلي، أو حاسوب مشترك** قد تستقبل الرسالة نفسها. فاسأل عن ذلك.`,
        `**لقطات الشاشة.** على Android، يستطيع التطبيق أن يطلب [منع لقطات الشاشة والعرض على شاشة غير آمنة](${L.secure}). وهذا مفيد للملاحظات والوثائق. لكنه لا يمنع أحداً من تصوير الشاشة بجهاز آخر.`,
      ], after: [
        `أي قناة لأي رسالة، ولماذا لا تصل رسالة: هذا موضوع [صفحة الإشعارات](${L.notifs}). **أما هنا فقاعدة واحدة: أعد قراءة كل رسالة وتخيّل غريباً يقرؤها بصوت مرتفع.**`,
      ] },
      { heading: 'الموعد الذي يتحرّر، وقائمة الانتظار', body: [
        `شخص ينتظر مكاناً منذ ثلاثة أسابيع. وشخص آخر يعلم أنه لن يأتي يوم الخميس، ولا يجرؤ على الاتصال. وبين الاثنين تنقص رسالة في وقتها.`,
        `يتابع مثالنا 12 شخصاً لن يستطيعوا الحضور. بعضهم يعلم قبل أسبوع، وآخرون في اليوم السابق، وآخر في الصباح نفسه، والأخير لا يجيب عن أي رسالة. وقاعدتان وضعناهما نحن. يمكن عرض الموعد على قائمة الانتظار إذا بقيت 18 ساعة على الأقل. والرسالة التي تصل قبل أن يعلم الشخص بأكثر من 24 ساعة تُنسى: وهذه فرضية، لا ملاحظة من الواقع. **حرّك ساعة التذكير.**`,
      ], visual: 'facade', after: [
        `تذكير قبل ست ساعات: لا موعد يعود في وقته، و11 بعد فوات الأوان. وقبل 24 ساعة: تسعة في وقتها، واثنان بعد فوات الأوان، وواحد بلا جواب. وقبل 48 ساعة: ثمانية في وقتها، وأربعة بلا جواب. وقبل 72 ساعة لا يبقى إلا ستة في وقتها، لأن خمس رسائل نُسيت. المتأخر لا ينفع، والمبكر جداً يضيع.`,
        `ولاحظ أيضاً أن خمسة أشخاص من 12 كانوا يعلمون قبل ثلاثة أيام أو أكثر. وأفضل تذكير لهم رابط موجود دائماً: «لن أستطيع الحضور»، من دون حاجة إلى تفسير.`,
        `**لا يُسأل عن السبب، ولا يُكتب أي عتاب.** والرد على الإلغاء سطر واحد: «سُجّل ذلك. وهذان تاريخان آخران.» والعرض المرسَل إلى قائمة الانتظار لا يقول لمن كان المكان. أما القفل الذي يمنع إعطاء المكان نفسه لشخصين، ففي [الموعد المحجوز مرتين](${L.resa}).`,
      ] },
      { heading: 'جلسات في سلاسل، من دون ملاحقة أحد', body: [
        `للجلسات المنتظمة إيقاع. ويستطيع البرنامج أن يحافظ عليه بلباقة.`,
      ], list: [
        `**كل أسبوع، أو كل أسبوعين.** توضع السلسلة مرة واحدة: اليوم نفسه، والساعة نفسها، والقاعة نفسها. والجلسة التي تصادف يوم عطلة تُنقل من دون إفساد الباقي.`,
        `**نهاية يُحضَّر لها.** قبل الجلسة الأخيرة بثلاث جلسات، يذكّر البرنامج الأخصائي النفسي وحده بذلك. أما ما يليها فيقرره اثنان، في الغرفة.`,
        `**توقّف مختار.** «نلتقي من جديد في الربيع» جواب مقبول. تاريخ لطيف، بلا حالة اسمها «مفقود».`,
        `**شخص يتوقف عن المجيء.** لا ملاحقة آلية. يظهر الاسم في قائمة صغيرة، ويقرر إنسان: أن يتصل، أو يكتب، أو يترك الباب مفتوحاً.`,
        `**لا عدّاد وفاء،** ولا شارات، ولا «اشتقنا إليك».`,
      ], after: [
        `الرسالة التي تلحّ قد تثقل على شخص متردد. **الآلة ترتّب التواريخ. أما قرار الاتصال فيبقى للإنسان.**`,
      ] },
      { heading: 'الأطفال والمراهقون: اكتبوا من يستلم ماذا', body: [
        `الأم تحجز الموعد. والأب يستلم التذكير. والمدرسة تودّ أن تعرف. والمراهق له هاتفه الخاص. لا يستطيع البرنامج أن يحسم. يستطيع فقط أن يطبّق ما تقرّر وكُتب.`,
      ], preOrdered: [
        `**من يحق له أن يحجز الموعد أو ينقله أو يلغيه؟** شخص واحد، أم اثنان، أم المراهق أيضاً؟`,
        `**من يستلم الرسائل؟** وبأي كلمات؟`,
        `**الوالدان منفصلان: ماذا يرى كل منهما؟** يجب ألا يرسل البرنامج عنوان أحدهما إلى الآخر عن طريق الخطأ.`,
        `**المدرسة: ماذا تستلم؟** شهادة الحضور ليست تقريراً. وربما لا تستلم شيئاً.`,
        `**ماذا يحدث حين يبلغ الطفل سن الرشد؟** من يخبره، ومن يفقد حق الدخول، وفي أي تاريخ؟`,
      ], after: [
        `في هذه الأسئلة جانب قانوني: **احسموها مع مختص، كتابةً، قبل الافتتاح.** وبعدها يُفتح ملف كل طفل على بطاقة صغيرة: من يقرر، ومن يُبلَّغ، ومن لا يُبلَّغ. تقرؤها السكرتارية قبل أن ترفع السماعة. وإذا كانت البطاقة فارغة، لا يرسل البرنامج شيئاً.`,
      ] },
      { heading: 'الأزواج والعائلات: جلسة واحدة، وعدة ملفات؟', body: [
        `يأتي شخصان معاً. وبعد ستة أشهر يطلب أحدهما نسخة من كل شيء. فماذا يُعطى؟`,
      ], list: [
        `**ملف للزوجين، وملف لكل شخص.** ما قيل معاً يدخل الأول. وما قيل على انفراد يبقى في الثاني.`,
        `**صلة لا يراها إلا الأخصائي النفسي.** ترى السكرتارية جلسة بحاضرَين، ولا شيء آخر.`,
        `**رسائل منفصلة.** كل شخص يختار اسم المرسل وساعته. ولا يُجاب أحدهما أبداً على هاتف الآخر.`,
        `**ملاحظة عليها «لا تُشارَك».** يطلب البرنامج تأكيداً قبل أي تصدير يحتوي عليها.`,
        `**جلسة عائلية من أربعة أشخاص** تحفظ حضور أربعة، وملاحظة واحدة.`,
      ], after: [
        `قل ذلك في الجلسة الأولى، بكلمات بسيطة: ما هو مشترك، وما ليس مشتركاً، وما يحدث إذا توقف أحدهما. **القاعدة التي تُكتب في هدوء تحمي الجميع لاحقاً.**`,
      ] },
      { heading: 'الجلسة عن بعد: غرفة، لا رابط', body: [
        `جلسات نفسية عن بعد لا تعني رابطاً يُلصق في رسالة. إنها غرفة لها باب، وشخص يفتحه.`,
      ], list: [
        `**قاعة انتظار خاصة.** يصل الشخص المتابَع، فيرى اسمه الأول والساعة، ولا أحد غيره. والأخصائي النفسي هو من يفتح الباب.`,
        `**تجربة قبل الموعد.** الصوت والصورة والشبكة، في دقيقة واحدة، في اليوم السابق.`,
        `**لا تسجيل.** هذا هو الإعداد الأصلي، ولا يوجد زر لتغييره أثناء الجلسة. والتسجيل الذي يُطلب لسبب وجيه يمرّ بموافقة مكتوبة مسبقة.`,
        `**فيديو مشفّر أثناء الانتقال.** في المكالمات داخل المتصفح، يشترط معيار WebRTC [ألا ينتقل الصوت والصورة أبداً من دون تشفير](${L.rtc}).`,
        `**وسؤال يُطرح مع ذلك.** يغطي هذا التشفير كل اتصال من طرف إلى طرفه الآخر. فإذا كان في الوسط خادم يمزج الصور أو يعيد توزيعها، فقد يصل إلى ما يعالجه. اسأل: «هل يرى خادمكم الجلسة؟ وكيف تتحققون من ذلك؟»`,
        `**الصوت وحده، بحركة واحدة،** حين تضعف الشبكة، أو حين يفضّل الشخص المتابَع ألا يُرى.`,
        `**والهاتف بديلاً عند الحاجة.** يُتفق على الرقم قبل الجلسة الأولى، ويُكتب في الملف.`,
      ], after: [
        `ونصيحة تُكتب في رسالة اليوم السابق: «اختر مكاناً لا يسمعك فيه أحد. السيارة المتوقفة مناسبة جداً. والسماعات تساعد.» **تطبيق الجلسات عن بعد يحمي الاتصال. لكنه لا يستطيع أن يغلق باب الغرفة.**`,
      ] },
      { heading: 'حين تتعثر الجلسة عن بعد', body: [
        `سيحدث هذا. والأفضل أن يكون مكتوباً من قبل، بهدوء، بدل ارتجاله أثناء الجلسة. إليك ستة طوارئ للمثال. ولكل منها أربعة أجوبة: ما يفعله البرنامج وحده، وما يفعله الأخصائي النفسي، وما يدخل الملف، وما لا يدخله. **اختر طارئاً.**`,
      ], visual: 'porte', after: [
        `خذ «شخص يدخل الغرفة». حركة واحدة من الشخص المتابَع تقطع الصورة والصوت، كستار يُسدل. يتوقف الأخصائي النفسي، ثم يسأله هل يرغب في المتابعة. ويقول الملف إن الجلسة توقفت مؤقتاً. ولا يقول من دخل.`,
        `وخذ «الشخص المتابَع لا يحضر». يسجّل البرنامج «غير متصل»، ولا يرسل شيئاً. وإنسان هو من يقرر الاتصال.`,
        `**والجواب الرابع هو الأهم: ما لا نكتبه.** لا يحتاج الملف إلى تخمين. أضف طوارئك أنت إلى القائمة، واطلب من الفريق كله أن يراجعها.`,
      ] },
      { heading: 'شخص في الخارج، وساعتان مختلفتان', body: [
        `تعيش بعض العائلات بين بلدين. وقد يرغب شخص يقيم في مونتريال في أن يتحدث بلغة طفولته، مع أخصائي نفسي في الجزائر العاصمة أو سطيف.`,
      ], list: [
        `**كلٌّ يرى ساعته.** «18:00 عندك، و12:00 عند الشخص الذي تستقبله.» الساعتان في سطر واحد.`,
        `**تغيير الساعة** لا يحدث في كل مكان، ولا في اليوم نفسه. والسلسلة الموضوعة في جانفي تُراجَع في الربيع: ويشير البرنامج إلى الجلسة التي تتحرك.`,
        `**لغة الجلسة** تُختار عند الحجز، لا عند التحية.`,
        `**شخص يُتصل به، قريب من المكان.** للشخص البعيد عنك عنوان ومدينة ومصالح استعجالات ليست مصالحك. اكتبها قبل الجلسة الأولى.`,
        `**الشبكة ليست واحدة في الجهتين.** ولهذا تزداد أهمية تجربة اليوم السابق.`,
      ], after: [
        `**قد يخضع استقبال شخص يعيش في بلد آخر لقواعد في الجهتين،** في الممارسة كما في الدفع. اطرح السؤال على مختص قبل فتح هذه الخدمة.`,
      ] },
      { heading: 'بين جلستين: القليل، وباختيار', body: [
        `كل تطبيق استشارات نفسية يغريه أن يفعل أكثر مما ينبغي. فيضيف منحنيات، وسلاسل أيام، وعلامات من عشرة. ابقَ بسيطاً.`,
      ], list: [
        `**تمرين بسيط،** يختاره الأخصائي النفسي أثناء الجلسة. يحفظه التطبيق مع تاريخ. ولا يقترح تمريناً من تلقاء نفسه.`,
        `**دفتر للمزاج، إن أراده الشخص المتابَع.** يعيش على هاتفه. ويقرر، صفحة صفحة، أن يعرضها أو لا.`,
        `**لا نتيجة رقمية تُقلق.** لا مؤشر أحمر، ولا «انخفض مستواك». كلمة، أو سطر، أو لون يختاره بنفسه.`,
        `**الاستبيانات، بحذر.** لكثير منها أصحاب حقوق. تحقّق من الترخيص قبل وضع أي استبيان في تطبيق، ولو كانت نسخه المصوّرة منتشرة. والنتيجة تصل إلى الأخصائي النفسي، وهو يتحدث عنها، ولا تصل إلى شاشة الشخص المتابَع في ليلة أحد.`,
        `**وثائق يُعاد قراءتها،** قليلة العدد، ويمكن حذفها من الهاتف.`,
      ], after: [
        `**الصمت مسموح.** أسبوع بلا كتابة ليس فشلاً، ولا ينبغي أن يوحي التطبيق بذلك.`,
      ] },
      { heading: 'ما يجب أن تقوله الشاشة عن الاستعجال', body: [
        `في كل مكان يمكن أن يُكتب فيه، قد يكتب أحدهم في ليلة صعبة. فعلى التطبيق أن يتكلم بوضوح، قبل الكلمة الأولى.`,
      ], preOrdered: [
        `**«هذه ليست مصلحة استعجالات.»** في الاستمارة، وفي الرسائل، وفي الدفتر إذا كان مشتركاً. بالعربية وبالفرنسية. فوق الخانة، لا في أسفل الصفحة.`,
        `**الرقم الذي يُتصل به،** تختاره العيادة وتتحقق منه، مع زر يطلبه. ويتحقق منه شخص من جديد في تاريخ ثابت. هذه الصفحة لا تعطي أي رقم، لأننا لم نتحقق من أي رقم.`,
        `**ساعة القراءة، عند لحظة الكتابة.** «الساعة الآن 23:10. ستُقرأ رسالتك صباح الغد، بعد 9:00.» الوعد الدقيق يطمئن أكثر من الصمت.`,
        `**لا رد آلي يقلّد حضور إنسان.** «نحن هنا من أجلك» جملة غير صحيحة في الثالثة صباحاً.`,
        `**تعليمة مكتوبة للفريق:** من يقرأ أولاً، ومن يعوّض، وماذا يُفعل أمام رسالة مقلقة. هذه التعليمة يكتبها أخصائيون نفسيون، لا مطوّرون.`,
      ], after: [
        `قد يُقترح عليك مرشّح يكتشف الرسالة المقلقة وحده. لكن كلمة قد تُقرأ خطأً، وجملة هادئة قد تمرّ. **لا تترك مرشّحاً يعطي الفريق انطباعاً بأن أحداً يسهر، إذا لم يكن أحد يسهر.**`,
      ] },
      { heading: 'الذكاء الاصطناعي: ما يحضّره، وما لا يلمسه', body: [
        `تكتب منظمة الصحة العالمية أن هذه التقنيات يجب أن [تضع الأخلاق وحقوق الإنسان في صميم تصميمها ونشرها واستعمالها](${L.whoai}). وفي العيادة يعطي ذلك قائمتين قصيرتين. وهذه الأولى: ما يمكنه أن يحضّره.`,
      ], preOrdered: [
        `**فرز الرسائل الإدارية.** طلب موعد، أو فاتورة، أو إلغاء. وليس رسائل الأشخاص المتابَعين.`,
        `**صياغة رسالة** انطلاقاً من ملاحظاتك أنت، التي تختارها. تراجع كل جملة، ثم توقّع.`,
        `**تفريغ إملاء يُسجَّل بعد الجلسة،** بصوتك، وأنت وحدك في الغرفة. لهجة، أو كلمة بالدارجة، أو اسم علم: تُقاس الجودة بجملك أنت، قبل أن تقرر. انظر [تحويل الصوت إلى نص](${L.transcription}).`,
      ], after: [
        `وهذه الثانية، ما لا يجوز أن يفعله:`,
      ], ordered: [
        `**أن يضع تشخيصاً،** ولو «على سبيل الاستئناس».`,
        `**أن يجيب شخصاً في ضيق شديد** مكان إنسان.`,
        `**أن يسجّل جلسة** من دون موافقة مكتوبة، تُعطى مسبقاً، ويمكن سحبها.`,
        `**أن يعطي شخصاً درجة خطر.** الرقم يطمئن أو يخيف، وقد يخطئ في الاتجاهين.`,
        `**أن يرسل ملاحظاتك إلى جهة لا تعرفها.** إن [ذكاءً اصطناعياً خاصاً](${L.llm})، على خوادم العيادة أو في أوروبا، يتيح لك أن تعرف أين تذهب الكلمات. وهو عمل أكثر، ويُناقَش مسبقاً: انظر [أنظمة الذكاء الاصطناعي لدينا](${L.ai}).`,
      ] },
      { heading: 'الفرنسية والعربية والدارجة', body: [
        `لا يبوح الإنسان بما في نفسه بأي لغة كانت. فعلى الأداة أن تتبعه، بهدوء.`,
      ], list: [
        `**التطبيق يتكلم لغة الشخص المتابَع،** والرسائل أيضاً. وتحتفظ السكرتارية بلغتها.`,
        `**الأسماء بالخطين.** بحسب من يكتبه، قد تكون للاسم الأول نفسه عدة كتابات بالفرنسية. ويجب أن يجده البحث، من دون فتح ملفين.`,
        `**العربية من اليمين إلى اليسار، حقاً.** ساعة وسط جملة، أو رقم، أو كلمة بالفرنسية: هذه هي المواضع التي تنكسر. ولها [صفحتها الخاصة](${L.bilingue}).`,
        `**الصوت لمن لا يكتب.** رسالة صوتية قصيرة ليقول: «سأتأخر». وتخضع للقواعد نفسها: من يسمعها، وكم تبقى.`,
        `**كلمات بسيطة ولطيفة.** «موعدك القادم» أم «جلستك»؟ اسأل الأشخاص المتابَعين، لا مصمم الرسوم.`,
      ], after: [
        `**تُكتب الدارجة بطرق عدة.** فاترك الناس يكتبون كما يتكلمون، ولا تصحّح شيئاً آلياً.`,
      ] },
      { heading: 'المدفوعات والوصولات، بتسمية محايدة', body: [
        `في بعض البيوت يقرأ اثنان كشف الحساب نفسه. وسطر فيه «جلسة نفسية» يقول أكثر مما ينبغي.`,
      ], list: [
        `**تسمية تُختار بعناية.** اسم شركة محايد، بلا مهنة. اسأل بنكك أو مقدّم خدمة الدفع عمّا سيظهر بالضبط، ثم قم بتجربة حقيقية.`,
        `**وصل يأخذه الشخص المتابَع** من فضائه، بدل ملف مرفق يُرسل إلى عنوان مشترك.`,
        `**يبقى الدفع في المكان ممكناً.** يكتب البرنامج «مدفوع» مع التاريخ.`,
        `**قد يدفع طرف ثالث.** أحد الوالدين، أو صاحب العمل، أو جمعية. يستلم هذا الطرف مبلغاً وشهراً، لا أياماً ولا ساعات.`,
        `**جلسة فائتة.** قاعدتك لك. أعلنها مسبقاً، واترك دائماً إنساناً يقرر قبل طلب أي مبلغ.`,
      ], after: [
        `ما يجب أن يتضمنه الوصل، وما يُصرَّح به: اسأل عنه محاسبك، فهذه الصفحة لا تقول عنه شيئاً. وللدفع بالبطاقة داخل تطبيق، انظر [الدفع الإلكتروني](${L.paiement}).`,
      ] },
      { heading: 'الأمان، في حركات اليوم العادية', body: [
        `الجانب النظري في مكان آخر: [تأمين تطبيق](${L.securiser}) يشرحه كاملاً. وإليك ما يتغيّر عندك، يوم ثلاثاء عادي.`,
      ], list: [
        `**خطوتان للدخول.** كلمة سر، ثم رمز أو مفتاح. للجميع، ومنهم المدير.`,
        `**الشاشة تُغلق وحدها.** دقيقتان بلا حركة، فتختفي الملاحظات. وتعود بحركة واحدة.`,
        `**حساب لكل شخص.** حساب «السكرتارية» الذي يتقاسمه ثلاثة أشخاص يجعل السجل بلا فائدة.`,
        `**هاتف ضائع.** يُقطع دخوله من جهاز آخر. جرّب ذلك في يوم هادئ.`,
        `**نسخ احتياطية مجرَّبة.** النسخة التي لم يفتحها أحد قط ليست سوى أمل. [كيف تجرّبها](${L.backup}).`,
        `**السجل، يُراجَع مرة في الشهر.** من فتح أي ملف، ولماذا؟ عشرة أسطر عشوائية، يقرؤها اثنان.`,
        `**لا ملف حقيقي في التجارب.** أبداً. أشخاص مخترَعون، بأسماء مخترَعة.`,
      ], after: [
        `**وإذا تسرّب شيء رغم كل ذلك؟** ورقة واحدة، تُكتب مسبقاً: من يقطع، ومن يتصل، ومن يبلّغ المعنيين، وبأي ترتيب. أما الالتزامات فيُسأل عنها مختص.`,
      ] },
      { heading: 'تؤسس منصة أخصائيين نفسيين على الإنترنت', body: [
        `«أخصائي نفسي أونلاين في الجزائر»: قد تلبّي الفكرة حاجة إلى التكتّم وإلى تجاوز المسافة. وهي تتطلب عناية أكبر من سوق إلكترونية عادية.`,
      ], preOrdered: [
        `**الشهادات يتحقق منها إنسان.** الوثيقة، والهوية، ومقابلة بالفيديو. ويحفظ البرنامج التاريخ واسم من تحقق، ويذكّر بموعد الإعادة.`,
        `**التوقيف جاهز قبل الافتتاح.** من يقرر، وفي كم خطوة، وما مصير الجلسات المحجوزة؟ لا ينبغي أن يجد أحد نفسه وحيداً بين يوم وآخر.`,
        `**الاختيار يقوم على أشياء قليلة:** اللغة، والمواعيد، والجمهور، والمقاربة بكلمات بسيطة. اسمان أو ثلاثة مقترحة، بدل مئتي صورة.`,
        `**التغيير سهل.** «أفضّل أن أتحدث مع شخص آخر»: زر واحد، بلا تفسير، ومن دون أن يصل عتاب إلى الأخصائي النفسي الأول.`,
        `**المدخل إنساني.** شخص يقرأ كل طلب أول، ويعرف كيف يوجّه إلى مكان آخر حين لا تكون الشاشة هي المكان المناسب.`,
        `**مدينة واحدة، ولغة واحدة، و15 أخصائياً نفسياً.** ابدأ صغيراً، مع أشخاص تعرفهم.`,
      ], after: [
        `إيجاد التوازن بين من يعرضون ومن يبحثون حرفة قائمة بذاتها: [إنشاء منصة وساطة](${L.relation}) يصفها. ولا شيء من ذلك خاص بالأخصائيين النفسيين. **أما الخاص بهم فهو أنه لا مجال للخطأ في الشخص.**`,
      ] },
      { heading: 'لا قراءة للجلسات، ولا نجوم', body: [
        `سؤالان ينتهي إليهما كل مؤسس. وهذه أجوبتنا وأسبابها.`,
      ], list: [
        `**ماذا تستطيع المنصة نفسها أن تقرأ؟** مما يُقال ويُكتب في الجلسة: لا شيء. تعرف أن جلسة عُقدت، ومتى، وهل دُفعت. والملاحظات مغلقة بمفتاح لا تملكه.`,
        `**والوجه الآخر، بصراحة:** إذا أضاع الأخصائي النفسي مفتاحه، فلن تستطيع المنصة إعادة فتح الملاحظات. فحضّر مفتاحاً احتياطياً يحتفظ به هو، خارج الأداة.`,
        `**لماذا لا نجوم؟** قد تكون الجلسة الصعبة جلسة جيدة. والنجمة تدفع إلى الإرضاء. والرأي العلني، ولو بلا اسم، قد يكشف لقريب أن شخصاً يزور أخصائياً نفسياً.`,
        `**وماذا بدلاً منها؟** ثلاثة أسئلة خاصة بعد بضع جلسات: «هل شعرت بأن أحداً يستمع إليك؟ هل تناسبك المواعيد؟ هل تريد أن تتحدث مع أحد من الفريق؟» ويصل الجواب إلى شخص مسمّى.`,
        `**للشكوى طريق.** عنوان، وشخص، وجواب. ولا تتحول إلى تعليق علني.`,
        `**لا إعلانات.** لا أداة تتبّع في الصفحات التي يبحث فيها الناس عن مساعدة، ولا قائمة تُرسل إلى شبكة إعلانية.`,
      ], after: [
        `**علاقة المساعدة لا تُصنَّف كما يُصنَّف مطعم.** تستطيع صفحتك الأولى أن تقول ذلك بهذه الكلمات البسيطة، وسيمنح ذلك الثقة لمن ينبغي.`,
      ] },
      { heading: 'هل يكفي برنامج طبي عادي؟', body: [
        `هذا هو السؤال المطروح على مسؤول الإعلام الآلي. وله ثلاثة أجوبة صادقة.`,
      ], preOrdered: [
        `**برنامج جاهز يكفي** إذا كنت تعمل وحدك، بجدول مواعيد وتذكيرات ومدفوعات. تحقّق من أربع نقاط: نص التذكيرات قابل للتعديل، والجدول يستطيع إخفاء السبب، والملاحظات يمكن أن تبقى فارغة، والتصدير موجود.`,
        `**برنامج طبي مضبوط جيداً قد يكفي** عيادة. فهو يعرف الملفات والأدوار. أزل الخانات التي لا تفيد: الضغط، والوصفة، والأعمال الطبية. ثم قم بالتجربة الحاسمة، بحساب السكرتارية: ماذا يُرى من الملاحظات؟ إذا كان الجواب «العنوان» أو «التاريخ وثلاث كلمات»، فهذا كثير.`,
        `**أداة مخصصة تستحق النقاش** حين تشترك عدة مهن في طفل واحد، أو حين تدخل مدرسة أو شركة في الدائرة، أو حين يجب أن تُغلق الملاحظات حتى على المستضيف، أو حين تفتح منصة، أو حين يجب أن يتغير اسم التذكير من شخص إلى آخر.`,
      ], after: [
        `للملف الطبي وقاعة الانتظار والوصفة [صفحتها](${L.cabinet}). وللعلاج الطبيعي، بجلساته الموصوفة والمعدودة، [صفحته](${L.kine}). **إذا كانت إحداهما تصف يومك أفضل من هذه، فاتبعها.** ولمن يستعملون هواتفهم، لتطبيق iOS وAndroid [عرضه الخاص](${L.mobile}).`,
      ] },
      { heading: 'التجربة، بأشخاص مخترَعين', body: [
        `صباح واحد، وثلاثة أشخاص من العيادة، وعشرة ملفات متخيَّلة. ونبحث عمّا يخرج من الفتحات الصغيرة.`,
      ], preOrdered: [
        `**الهاتف على الطاولة.** نرسل الرسائل الحقيقية إلى هاتف مقفل موضوع في الوسط. ويقرأ زميل لا يعلم شيئاً بصوت مرتفع. ماذا عرف؟`,
        `**شخصان يتلاقيان.** نمثّل اليوم في الممر الحقيقي، والساعة في اليد. أين يقفان؟`,
        `**حساب السكرتارية.** نحاول أن نقرأ ملاحظة. من جدول المواعيد، ومن البحث، ومن التصدير، ومن الطباعة.`,
        `**الشبكة مقطوعة،** وسط جلسة تجريبية عن بعد. من يتصل بمن؟ وهل الرقم صحيح؟`,
        `**رابط أُعيد إرساله.** يضغط عليه شخص ثالث. يجب أن يبقى خارجاً، وألا يرى أي اسم.`,
        `**مغادرة.** أخصائي نفسي يغادر غداً. نصدّر، وننقل، ونغلق. ثم نحاول الدخول بحسابه القديم.`,
        `**رسالة في الساعة 23:00.** هل تقول الشاشة متى ستُقرأ، قبل أن نكتب؟`,
        `**نسخة يُعاد فتحها.** نستعيد النسخة الاحتياطية على جهاز آخر، ونفتح ملفاً مخترَعاً.`,
      ], after: [
        `سجّل كل مفاجأة في جملة، ثم أعد التجربة في الأسبوع التالي. **تنجح التجربة حين يبقى الزميل الذي لم يكن يعلم شيئاً لا يعلم شيئاً.**`,
      ] },
      { heading: 'متى يحسن ألا تبنيه', body: [
        `هذه حالات يحسن فيها الانتظار، أو اختيار شيء أبسط.`,
      ], list: [
        `**تريد أن تضع تطبيقاً مكان حضور إنسان.** لا ينبغي لأحد أن يبني هذا. وتذكّر منظمة الصحة العالمية بأن الأدوات الرقمية [ليست بديلاً عن أنظمة صحية تعمل](${L.whodig}).`,
        `**لن يقرأ أحد الرسائل.** إذاً لا تفتح صندوق رسائل. رقم ومواعيد عمل أصدق.`,
        `**الفريق لا يتفق على من يرى ماذا.** لن يحل البرنامج هذا الخلاف، بل سيثبّته.`,
        `**ليست لديك وسيلة للتحقق من الشهادات.** المنصة تستطيع أن تنتظر. أما الثقة فلا.`,
        `**جدولك يعمل.** إذا لم يضع شيء ولم يشتكِ أحد، فاحتفظ به.`,
        `**ميزانيتك تغطي الشراء، لا ما بعده.** الأداة التي تحفظ ملفات تحتاج إلى تحديث كل شهر.`,
      ], after: [
        `**وإذا كنت متردداً،** فغيّر شيئين فقط هذا الأسبوع: نص تذكيراتك، وعشر دقائق بين جلستين. وهذا لا يحتاج إلى أي برنامج.`,
      ] },
      { heading: 'اثنا عشر مصطلحاً لقراءة عرض السعر', body: [
        `لمسؤول الإعلام الآلي، ولك أنت يوم الاجتماع.`,
      ], list: [
        `**End-to-end encryption.** جهازا الشخصين وحدهما يستطيعان القراءة. اسأل من يحتفظ بالمفاتيح، وماذا يرى الخادم.`,
        `**Encryption at rest.** البيانات مشفّرة على القرص. هذا يحمي من قرص مسروق، لا من حساب صلاحياته واسعة.`,
        `**RBAC.** الصلاحيات بحسب الدور. واطلب أيضاً قاعدة لكل ملف: كونك أخصائياً نفسياً لا يفتح لك كل الملفات.`,
        `**Audit log.** سجل الفتح. اسأل هل يسجّل القراءة، لا التعديلات وحدها.`,
        `**WebRTC.** مكالمة الفيديو في المتصفح أو في التطبيق.`,
        `**TURN server.** خادم وسيط يُستعمل حين لا يصل جهازان أحدهما إلى الآخر مباشرة. اسأل أين يوجد.`,
        `**Push notification payload.** ما يحمله الإشعار المرسَل. اطلب أن يقول «رسالة جديدة»، من دون الرسالة.`,
        `**Tokenisation of identity.** رقم مكان الاسم، وجدول المطابقة محفوظ في مكان آخر.`,
        `**Retention period.** مدة الحفظ. يحددها لك مختص، ويطبّقها البرنامج.`,
        `**FHIR.** معيار لتبادل بيانات الصحة. مفيد إذا كنت تتبادل مع مستشفى، وغير لازم في غير ذلك.`,
        `**Export.** بياناتك، بصيغة تُقرأ من دون الأداة. اطلب نموذجاً قبل التوقيع.`,
        `**Tenant.** عيادة واحدة، في خدمة تتقاسمها عدة عيادات. اطلب أن ترى تجربة الفصل بينها.`,
      ] },
      { heading: 'البناء، برهان بعد برهان', body: [
        `لا مدد زمنية هنا. في كل خطوة شيء تراه بعينيك.`,
      ], preOrdered: [
        `**جدول النوافذ.** البرهان: ورقة موقّعة من الفريق، فيها من يرى ماذا.`,
        `**النصوص.** التذكيرات، وصفحة الاتصال، وجملة الاستعجال، باللغتين. البرهان: يقرؤها غريب ولا يعرف شيئاً.`,
        `**المواعيد والاستراحات.** البرهان: أسبوع حقيقي، بلا أي سبب ظاهر.`,
        `**التذكيرات وقائمة الانتظار.** البرهان: مكان عاد فعُرض، مرة واحدة، على شخص واحد.`,
        `**الملف والأدوار.** البرهان: حساب السكرتارية لا يصل إلى أي ملاحظة، من أي طريق.`,
        `**الملاحظات وتصديرها.** البرهان: تفتح الملف المصدَّر على حاسوب ليست فيه الأداة.`,
        `**قاعة الجلسات عن بعد.** البرهان: الطوارئ الستة، تُمثَّل واحداً واحداً.`,
        `**الفتح لبعض المتطوعين،** ثم للجميع. البرهان: سجل شهر كامل، يراجعه اثنان.`,
      ], after: [
        `لا تأتي الملاحظات إلا في الخطوة السادسة، وهذا مقصود. **لا نودع الكلمات الحميمة أداةً إلا بعد أن نراها تحفظ أشياء بسيطة.**`,
      ] },
      { heading: 'طلبك في صفحة واحدة', body: [
        `انسخ هذه القائمة، وأجب عن كل نقطة بسطر، وأرسل الورقة نفسها إلى كل شركة.`,
      ], preOrdered: [
        `**من أنت:** شخص وحده، عيادة، مركز، مدرسة، شركة، منصة.`,
        `**كم شخصاً يستقبل،** وكم قاعة لديكم.`,
        `**مهنكم:** أخصائيون نفسيون، وأخصائيو نطق، وأخصائيو حركية نفسية.`,
        `**يوم نموذجي،** باستراحاته.`,
        `**من يرى ماذا:** النوافذ الاثنتا عشرة، مملوءة.`,
        `**أين تعيش الملاحظات:** الدفتر، أو الأداة، أو كلاهما.`,
        `**النص الدقيق للتذكير،** واسم المرسل.`,
        `**الجلسات عن بعد:** نعم، لا، لاحقاً، ولأي بلدان.`,
        `**الأطفال:** من يقرر، ومن يُبلَّغ.`,
        `**جملة الاستعجال،** ومن يقرأ الرسائل.`,
        `**اللغات،** على الشاشة وبالصوت.`,
        `**أين توجد الخوادم،** ومن يملك مفاتيحها.`,
        `**التصدير والنهاية:** ما تأخذه معك إذا توقفت.`,
      ], after: [
        `النسخة الطويلة تُكتب مع [دفتر الشروط](${L.cahier}). وللموازنة بين أداة موجودة وأخرى مخصصة، انظر [كيف تقرر](${L.choisir}).`,
      ] },
      { heading: 'أفضل الشركات لإنشاء برنامج للأخصائي النفسي في الجزائر', body: [
        `هذه الصفحة لا ترتّب أحداً. ونقولها بوضوح: **لم نتحقّق أيّ هذه الشركات سبق أن بنت أداة كهذه.** وهذه قوائم مع مصادرها، بحسب ما تبحث عنه.`,
      ], list: [
        `**برنامج عيادة جاهز:** [برامج العيادات الطبية](${L.listmed}).`,
        `**تطبيقات صحية تعمل الآن:** [التطبيقات الطبية](${L.appmed}).`,
        `**تطبيق للأشخاص المتابَعين:** [شركات تطوير التطبيقات](${L.apps}).`,
        `**أداة على مقاس مركزك:** [تطوير البرمجيات حسب الطلب](${L.sm}).`,
        `**منصة بالاشتراك:** [تطوير SaaS](${L.saas}).`,
        `**نموذج أولي مع شخص واحد:** [منصات العمل الحر](${L.free}).`,
      ], after: [
        `ثم سبعة أسئلة للجميع، ونحن منهم. **اطلب أن يُعرض الجواب على الشاشة.**`,
      ], ordered: [
        `**«ادخلوا بحساب السكرتارية. ماذا يُرى من الملاحظات؟»**`,
        `**«أرسلوا تذكيراً إلى هذا الهاتف المقفل. ولنقرأه معاً.»**`,
        `**«من يستطيع عندكم أن يفتح ملفاً؟ أرونا السجل.»**`,
        `**«ماذا يرى خادمكم أثناء جلسة بالفيديو؟»**`,
        `**«أخصائي نفسي يغادر غداً. أرونا التصدير وإغلاق الدخول.»**`,
        `**«بأي بيانات تقومون بتجاربكم؟»**`,
        `**«سنتوقف بعد سنة. ماذا نستلم، وماذا يبقى عندكم؟»**`,
      ] },
      { heading: 'Symloop: نصيبنا من العمل', body: [
        `Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. تبني برامج حسب الطلب، وتطبيقات iOS وAndroid، ومنصات ويب، وSaaS، وأنظمة ذكاء اصطناعي، منها الذكاء الاصطناعي الخاص، على خوادم الزبون أو في أوروبا. **الاستماع مهنتك. ومهنتنا تقف عند الأداة.**`,
        `أربع نقاط تعرفها قبل أن تكتب إلينا.`,
      ], list: [
        `**نطاق عمل مكتوب قبل البدء.** جدول النوافذ ونص التذكيرات مكانهما فيه. وإذا كانت نقطة ما تهمّك، فاطلب كتابتها فيه.`,
        `**عرض للعمل كل أسبوعين.** احضر مع شخص من السكرتارية، ومعك هاتف مقفل.`,
        `**الشيفرة والحسابات باسم الزبون.** وإذا أردت قاعدة أخرى، فاطلب كتابتها في نطاق العمل.`,
        `**تقييم 5.0 على Clutch،** يُقرأ من مصدره.`,
      ], after: [
        `اطّلع على [تطوير البرمجيات](${L.soft})، ثم [اكتب إلينا](${L.contact}) بثلاثة أشياء: يومك النموذجي، ونص تذكيرك الحالي، وقائمة من يرى ماذا. **ولا ترسل إلينا أي ملف حقيقي، ولا أي اسم.**`,
      ] },
      { heading: 'اثنا عشر سؤالاً عن برنامج الأخصائي النفسي', faq: [
        { q: 'ماذا يفعل برنامج الأخصائي النفسي؟', a: `ينظّم المواعيد، ويرسل تذكيرات متكتمة، ويحفظ الملف الإداري، ويمكنه أن يحفظ ملاحظات الجلسة في مكان منفصل. ويمكنه أيضاً أن يفتح قاعة للجلسات عن بعد. وهو لا يعالج، ولا يحلّ محلّ الإنسان الذي يستمع.` },
        { q: 'هل يكفي برنامج عيادة طبية؟', a: `أحياناً نعم، إذا كان قابلاً للضبط: سبب مخفي في الجدول، ونص تذكيرات قابل للتعديل، وملاحظات مغلقة على السكرتارية، وتصدير. جرّب بحساب السكرتارية وملف مخترَع. وإذا ظهر جزء من الملاحظات، فابحث عن شيء آخر.` },
        { q: 'هل تستطيع السكرتارية أن تقرأ الملاحظات؟', a: `لا ينبغي أن تستطيع. في مثالنا ترى السكرتارية ستة عناصر من 12، وثلاثة جزئياً، وثلاثة مغلقة عليها، ومنها الملاحظات. هذا اقتراح: عيادتك تحدد قاعدتها، والبرنامج يطبّقها في كل مكان، حتى في البحث والطباعة.` },
        { q: 'هل يمكن عقد جلسات نفسية عن بعد؟', a: `تقنياً نعم: قاعة خاصة، وفيديو مشفّر أثناء الانتقال، وصوت وحده حين تضعف الشبكة، والهاتف بديلاً عند الحاجة. أما هل تناسب الجلسة عن بعد هذا الشخص، فذلك يقدّره أخصائيه النفسي. وللقواعد اسأل مختصاً.` },
        { q: 'هل تُسجَّل الجلسات؟', a: `لا ينبغي أن تُسجَّل افتراضياً. والأداة الجيدة ليس فيها زر تسجيل أثناء الجلسة. وإذا كان التسجيل ضرورياً، فإنه يحتاج إلى موافقة مكتوبة مسبقة، مع تاريخ للحذف.` },
        { q: 'هل هو آمن على الهاتف؟', a: `لا هاتف بلا خطر. ونقلّل هذا الخطر برسالة محايدة، ودخول بخطوتين، وشاشة تُغلق وحدها، ودخول يُقطع عن بعد. ويضبط الشخص المتابَع أيضاً، من جهته، معاينة الإشعارات.` },
        { q: 'ماذا نضع في التذكير؟', a: `الساعة، واسم مرسل محايد يُختار مع الشخص المتابَع. لا كلمة «أخصائي نفسي»، ولا السبب، ولا العنوان. والباقي يُفتح في التطبيق، بعد فتح قفل الهاتف.` },
        { q: 'هل يستطيع الذكاء الاصطناعي أن يكتب الملاحظات؟', a: `يستطيع أن يفرّغ إملاءً تسجّله بعد الجلسة، ثم تراجعه. ولا ينبغي أن يستمع إلى الجلسة من دون موافقة مكتوبة، ولا أن يضع تشخيصاً، ولا أن يعطي درجة خطر. قِس جودته بجملك أنت، ولا سيما بالعربية والدارجة.` },
        { q: 'هل يعوّض التطبيق الأخصائي النفسي؟', a: `لا. إنه يساعد على حجز الموعد، وعلى المجيء، وعلى العودة. أما الاستماع والتقدير والقرار فتبقى للإنسان. وإذا كنت تحتاج إلى مساعدة لنفسك، فتحدّث إلى مهني في الصحة أو إلى شخص تثق به.` },
        { q: 'هل يمكن استعماله بالعربية والفرنسية؟', a: `نعم، إذا كان ذلك مقرراً منذ البداية: الشاشة، والرسائل، والبحث عن الأسماء بالخطين، والوصولات. يحتفظ كل شخص بلغته، والسكرتارية بلغتها. وإضافة العربية لاحقاً تتطلب عملاً أكثر.` },
        { q: 'هل يمكن أن نبدأ بجدول المواعيد وحده؟', a: `نعم، وهذه نصيحتنا. المواعيد والتذكيرات تفيد كل يوم، وفيها القليل من الأشياء الحميمة. احتفظ بملاحظاتك في الدفتر إلى أن تتعوّد. وتحقّق فقط من أن الأداة تستطيع أن تكبر، وأن بياناتك تستطيع أن تخرج منها.` },
        { q: 'علامَ تتوقف الميزانية؟', a: `على عدد من يستقبلون، والمهن المجتمعة، والجلسات عن بعد، واللغات، ودرجة إغلاق الملاحظات، ونقل الملفات القديمة، والتجارب. اطلب أولاً نطاق عمل مكتوباً: فمن دونه لا يمكن مقارنة رقمين.` },
      ] },
    ],
    pullQuotes: [
      { after: 5, text: 'الكلمات التي أُودعت عن ثقة لا تُحفظ بجانب رقم هاتف.' },
      { after: 11, text: 'الآلة ترتّب التواريخ. أما قرار الاتصال فيبقى للإنسان.' },
      { after: 18, text: 'قل متى ستُقرأ الرسالة، في لحظة كتابتها.' },
    ],
    cta: { eyebrow: 'مشربية، وكل فتحة باختيار', title: 'ماذا يقول تذكيرك لشخص آخر؟', body: 'ضع هاتفك المقفل على طاولة، واقرأ تذكيرك الحالي، وقل لنا ما الذي يجب ألا يُظهره بعد الآن. Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. نطاق عمل مكتوب قبل البدء، وعرض للعمل كل أسبوعين، والشيفرة والحسابات باسمك.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.cabinet, kind: 'العيادة الطبية', name: 'برنامج العيادة الطبية: المواعيد والملف ومن يرى ماذا' },
      { href: L.kine, kind: 'العلاج الطبيعي', name: 'برنامج العلاج الطبيعي: الجلسات الموصوفة والتمارين' },
      { href: L.resa, kind: 'الحجز', name: 'الموعد نفسه محجوز مرتين' },
      { href: L.roles, kind: 'الصلاحيات', name: 'الأدوار والصلاحيات وسجل التدقيق' },
      { href: L.relation, kind: 'منصة', name: 'إنشاء منصة وساطة' },
      { href: L.transcription, kind: 'الذكاء الاصطناعي', name: 'تحويل الصوت إلى نص بالعربية والدارجة' },
    ] },
  },
};

const KEYWORDS = "logiciel psychologue, logiciel psychologue Algérie, application psychologue, application psychologue en ligne, logiciel gestion cabinet psychologue, logiciel psychologue libéral, application thérapie en ligne, psychologue en ligne Algérie, psychologist software, software for psychologists, therapy practice management software, counselling practice management software, online therapy app, برنامج للأخصائي النفسي, تطبيق أخصائي نفسي, تطبيق طبيب نفسي, تطبيق استشارات نفسية, جلسات نفسية عن بعد, برنامج تسيير عيادة نفسية";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}

export async function getStaticProps({ locale }) {
  return { props: { ...(await serverSideTranslations(locale, ['common'])) } };
}
