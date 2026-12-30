import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/logiciel-club-de-sport-algerie-2027-application-club-sportif-equipes-convocations-matchs-licences.mjs';

const SLUG = 'logiciel-club-de-sport-algerie-2027-application-club-sportif-equipes-convocations-matchs-licences';
const FIGURES = ['convocation', 'minutes', 'terrains', 'saison', 'dossier'];
const DATE = '2026-12-23';
const I = (x) => '\u2066' + x + '\u2069';

const L = {
  apcoach: '/blog/application-coach-sportif-algerie-2027-creer-application-coaching-programme-suivi-a-distance/',
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  listApp: '/top-entreprises-developpement-application-algerie/',
  listTop: '/top-entreprises-informatiques-algerie/',
  listSur: '/developpement-logiciel-sur-mesure-algerie/',
  listEcole: '/logiciels-gestion-scolaire-algerie/',
  asso: '/blog/site-web-pour-association-algerie-2027-adherents-cotisations-evenements-logiciel-de-gestion/',
  salle: '/blog/creer-application-salle-de-sport-algerie-2027-abonnement-acces-renouvellement/',
  creche: '/blog/logiciel-creche-algerie-2027-inscriptions-pointage-mensualites-journal-parents-liste-d-attente/',
  notif: '/blog/notifications-application-algerie-2027-push-sms-whatsapp-boite-in-app-quel-canal-pour-quel-message-pourquoi-elles-n-arrivent-pas-cout-par-envoi/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  creneau: '/blog/meme-creneau-reserve-deux-fois-reservation-en-ligne-application-algerie-2027-creneaux-verrou-tenue-acompte-liste-d-attente-rappels/',
  roles: '/blog/roles-droits-journal-d-audit-application-algerie-2027-qui-voit-quoi-qui-modifie-quoi-qui-a-change-ce-prix-acces-par-agence-approbations/',
  pwa: '/blog/pwa-ou-application-native-algerie-2027-quand-application-web-installable-suffit-quand-il-faut-les-stores/',
  donnees: '/blog/reprendre-ses-donnees-excel-ancien-logiciel-nouvelle-application-algerie-2027-migration-nettoyage-doublons-repetition-bascule-sans-perte/',
  avec: '/blog/travailler-avec-symloop-ce-que-vous-recevez-perimetre-ecrit-demos-code-a-votre-nom-2027/',
};

const CONTENT = {
  fr: {
    kind: 'Clubs, académies et écoles de sport · Équipes, saisons, convocations, matchs, temps de jeu, entraînements, terrains, dossiers des joueurs, parents, entraîneurs, déplacements, tournois · Algérie · 2027',
    title: 'Logiciel club de sport en Algérie (2027) : équipes, convocations, matchs, terrains, dossiers des joueurs et parents, et comment il est construit',
    dek: 'Logiciel club de sport : on commence à en chercher un le samedi où l’entraîneur apprend au bord du terrain qu’il manque deux joueurs. La convocation s’est perdue dans un groupe de 60 messages. Le même terrain est promis à deux équipes. Un enfant ne joue pas parce qu’un papier n’était plus valable et que personne ne l’avait vu. Le secrétariat tient les listes dans trois tableurs, et quand un entraîneur part, l’histoire de son groupe part avec lui. Cette page explique comment se construit un outil pour un club ou une académie : la semaine d’un entraîneur bénévole, les parents, plusieurs groupes d’âge, un téléphone au bord d’un terrain sans réseau.',
    publishedAt: 'Décembre 2026', readTime: '22 min de lecture', author: 'Symloop', about: ['Logiciel club de sport', 'Logiciel gestion club de sport', 'Logiciel club sportif', 'Application club de sport', 'Application club de football', 'Logiciel gestion association sportive', 'Convocation des joueurs', 'Temps de jeu', 'Planning des terrains', 'Académie de football'],
    intro: [
      `**Un logiciel club de sport tient au même endroit les équipes, les convocations, les matchs, les terrains et le dossier de chaque joueur, saison après saison, et montre à chacun la seule partie qui le concerne : l’entraîneur, le parent, le secrétaire, le président.**`,
      `Cette page s’adresse au président, au secrétaire général ou au directeur sportif d’un club en Algérie, en football, handball, natation, judo ou basket, et à l’investisseur qui ouvre une académie. Vous avez peut-être cherché « logiciel gestion club de sport », « logiciel club sportif », « application club de sport », « application club de football » ou « logiciel gestion association sportive ». C’est le même besoin : savoir qui joue, où, quand, et avec un dossier en ordre.`,
      `**Ce que cette page ne fait pas.** Les règlements appartiennent à votre fédération et à votre ligue, la santé des joueurs à un médecin : ni l’un ni l’autre n’est traité ici. Aucun prix n’est donné. Le club, les enfants et les nombres qui suivent sont des exemples construits.`,
    ],
    sections: [
      { heading: 'Samedi, 8 h 40, au bord du terrain : il en manque deux', body: [
        `Prenons un club construit pour l’exemple et son entraîneur, un bénévole qui travaille toute la semaine ailleurs. Il a convoqué 16 joueurs pour le match de 9 h 30. À 8 h 40, il en compte 14.`,
      ], list: [
        `**Le premier absent avait prévenu.** Sa mère l’a écrit jeudi dans le groupe : c’est le message 41 sur 60, entre une photo de gâteau et une question sur les chaussettes.`,
        `**Le deuxième s’est blessé à l’école mercredi.** Son père l’a dit à l’entraîneur des plus grands, qui a pensé que l’information circulerait.`,
        `**Deux remplaçants auraient voulu venir.** Personne ne les a appelés.`,
        `**L’adversaire attend aussi le terrain,** et une autre équipe du club s’y échauffe : il lui avait été promis dans un second message.`,
      ], after: [
        `Tout le monde a fait de son mieux. L’information existait dès jeudi ; elle était seulement rangée dans une conversation. Un parent répète la même question pour la dixième fois, le secrétaire cherche une date dans son troisième tableur, et une grand-mère vient chercher un enfant que son oncle a déjà raccompagné. **Un club ne manque pas de bonne volonté. Il manque d’un endroit commun où regarder.**`,
      ] },
      { heading: 'Ce que tient un logiciel de gestion de club de sport, et ce qu’il n’est pas', body: [
        `En une phrase : **il sait qui appartient à quelle équipe cette saison, ce qui est prévu, qui a répondu, et ce qui s’est réellement passé.** Autour de cette phrase, six fiches se parlent.`,
      ], list: [
        `**La saison,** qui contient tout le reste.`,
        `**L’équipe :** un sport, un groupe d’âge, ses entraîneurs, ses joueurs.`,
        `**Le joueur :** ses parents ou tuteurs, ses documents, ses présences, ses matchs.`,
        `**Le rendez-vous :** un entraînement, un match, un tournoi, un déplacement, avec un lieu et une heure.`,
        `**Le lieu :** un terrain, un demi-terrain, une salle, un couloir de piscine, un tatami.`,
        `**La réponse :** oui, non, blessé, présent, absent.`,
      ], after: [
        `**Ce qu’il n’est pas.** Il n’est pas un entraîneur : il ne dit pas qui mérite de jouer. Il n’est pas la fédération : il suit une licence comme un document avec une date, et les règles de cette licence restent les siennes. Il n’est pas non plus un logiciel de salle de sport, avec porte, abonnement et renouvellement ; ce métier a sa page : [application de salle de sport](${L.salle}).`,
      ] },
      { heading: 'La convocation : envoyée, vue, répondue, complétée', body: [
        `C’est la pièce par laquelle un club ressent la différence. Une convocation n’est pas un message. C’est une question posée à seize familles, avec une réponse attendue de chacune.`,
        `**Voici un vestiaire, un jeudi soir. Changez la façon d’appeler, et regardez les crochets se remplir.**`,
      ], visual: 'convocation', after: [
        `Dans l’exemple construit, le groupe contient 60 messages et 7 réponses utiles : 6 oui et 1 non. Il reste 16 − 7 = 9 joueurs dont on ne sait rien. Par l’application, 15 réponses sont connues : 13 oui, 1 non, 1 blessé. Le seizième n’a pas répondu, et l’écran donne le numéro à appeler. Les 2 remplaçants prévenus viennent : 13 + 2 = 15 joueurs sûrs, deux jours avant le match. Voici ce qui se passe derrière.`,
      ], ordered: [
        `**L’entraîneur choisit dans son équipe.** Les joueurs dont le dossier n’est pas prêt sont signalés avant l’envoi, pas après.`,
        `**Chaque famille reçoit la même fiche :** heure du rendez-vous, heure du match, lieu sur une carte, tenue, transport.`,
        `**Trois réponses, un seul geste :** oui, non, blessé. Le mot « blessé » suffit ; personne ne demande de détail dans l’application.`,
        `**« Vu » n’est pas « répondu ».** L’écran sépare les deux. On ne relance que ceux qui n’ont rien dit.`,
        `**La réserve entre en jeu.** À chaque « non », le club a choisi : soit le premier remplaçant de la liste est appelé tout seul, soit l’entraîneur reçoit une proposition et décide.`,
        `**La liste se ferme à l’heure du club,** par exemple jeudi à 20 h. Après, une réponse peut encore changer, mais l’entraîneur en est averti tout de suite.`,
      ] },
      { heading: 'Application sur les stores, application web, et un secours pour les autres', body: [
        `Une convocation ne vaut que si elle arrive. Or, dans un club, il y a le parent qui installe tout, celui dont le téléphone est plein, et le grand-père qui répond pour trois enfants.`,
      ], list: [
        `**L’application sur les stores** convient aux entraîneurs et aux familles régulières : notifications fiables, calendrier, travail sans réseau.`,
        `**L’application web** s’ouvre par un lien, sans rien installer. Elle suffit à un parent qui répond une fois par semaine. La comparaison est faite dans [application web installable ou native](${L.pwa}).`,
        `**Le secours :** si la notification n’a pas été vue après un délai choisi par le club, la même question part par WhatsApp ou par SMS, avec un lien qui permet de répondre sans compte.`,
        `**Le dernier recours reste humain.** L’écran donne la courte liste de ceux qu’il faut appeler. Un seul nom dans l’exemple, pas seize.`,
        `**Toutes les réponses reviennent au même endroit,** quel que soit le chemin. Un oui dit au téléphone est coché par l’entraîneur, avec la mention « noté par l’entraîneur ».`,
      ], after: [
        `Le choix du canal selon le message, et les raisons pour lesquelles une notification n’arrive pas, sont détaillés dans [notifications, SMS et WhatsApp](${L.notif}). **Une règle utile au club : l’application pose la question, le groupe garde la conversation.** Les photos de gâteau ont leur place, à côté.`,
      ] },
      { heading: 'Application club de football, de handball ou de basket : l’écran du jour de match', body: [
        `Au bord du terrain, l’entraîneur a une main libre, du vent, et neuf enfants qui lui parlent. L’écran du match tient compte de cela : de gros boutons, peu de mots, rien à taper.`,
      ], preOrdered: [
        `**À l’arrivée :** la liste des convoqués, un geste par présent. Ceux qui manquent restent en haut, avec le numéro du parent.`,
        `**Avant le coup d’envoi :** la composition, en glissant les maillots sur un terrain dessiné. Celle du dernier match sert de point de départ.`,
        `**Pendant :** un chronomètre, un bouton « changement », un bouton « but » ou « panier ». Le changement demande deux gestes : celui qui sort, celui qui entre.`,
        `**À la fin :** le score et une phrase si l’entraîneur en a envie. Le résultat rejoint la page du club après son accord.`,
        `**Le lendemain :** les minutes, les présences et la composition sont dans la fiche de chacun, sans ressaisie.`,
      ], after: [
        `**Tout cela fonctionne sans réseau.** La fiche du match est chargée la veille ; les gestes restent dans le téléphone et partent au retour, une seule fois, même si deux adultes ont noté le même but. Le mécanisme est expliqué dans [application hors ligne et synchronisation](${L.horsligne}). Et si l’entraîneur oublie le chronomètre, il corrige après : mieux vaut un nombre corrigé qu’un nombre inventé.`,
        `Le handball ou le basket changent les règles du bouton « changement », pas son principe. En natation et en judo, le match devient une épreuve ou un combat, avec sa série, sa place, son temps.`,
      ] },
      { heading: 'Le temps de jeu : un nombre à lire, pas un jugement', body: [
        `« Mon fils ne joue jamais. » « Il joue autant que les autres. » Les deux personnes sont sincères, et aucune n’a compté. L’écran du match compte pour elles.`,
        `**Voici un petit terrain : 7 joueurs, 60 minutes, 10 enfants venus. Donnez des minutes aux remplaçants.**`,
      ], visual: 'minutes', after: [
        `Dans l’exemple construit, 7 joueurs × 60 minutes font 420 minutes de jeu. Le gardien en joue 60. Avec 20 minutes pour chacun des trois remplaçants, les six titulaires en jouent 50 : 60 + 6 × 50 + 3 × 20 = 420. À 40 minutes, les neuf joueurs de champ sont à égalité. Une minute donnée à l’un vient toujours d’un autre ; l’écran rend cet échange visible.`,
      ], ordered: [
        `**Sur un match, le nombre dit peu.** Sur huit matchs, il raconte quelque chose. L’écran montre donc la période, pas le dernier samedi.`,
        `**Il se lit avec la présence.** Un enfant venu à deux entraînements sur huit et un autre venu à tous n’ont pas la même histoire.`,
        `**L’entraîneur le voit d’abord.** Le club décide si le directeur sportif et les parents le voient, et le parent ne voit que son enfant.`,
        `**Aucun classement d’enfants.** Ni étoile, ni note, ni « meilleur temps de jeu ».`,
        `**Une alerte douce, si le club la veut :** « trois joueurs n’ont pas joué depuis deux matchs ». L’entraîneur sait peut-être très bien pourquoi.`,
      ] },
      { heading: 'L’entraînement : l’appel en un geste, la séance que l’on réutilise', body: [
        `Un entraîneur bénévole a dix minutes avant la séance. S’il doit en passer cinq sur un écran, l’écran perdra.`,
      ], list: [
        `**L’appel part de « tous présents ».** On touche seulement les absents. Vingt enfants, deux absents, deux gestes.`,
        `**Le parent prévient d’avance.** Une absence annoncée est déjà cochée quand l’entraîneur ouvre la liste.`,
        `**L’absence répétée se voit.** Trois séances manquées sans nouvelle : le club appelle la famille. Souvent il s’agit d’un horaire ou d’un trajet, et cela se règle.`,
        `**La séance est un plan court :** échauffement, exercices, jeu, avec un dessin et une durée. On la copie, on change un exercice.`,
        `**Une bibliothèque du club,** par sport et par âge. Le jeune entraîneur ouvre la séance que le plus ancien a partagée au lieu de partir d’une feuille blanche.`,
        `**Une séance annulée prévient tout le monde en une fois,** avec la raison : pluie, salle fermée, entraîneur absent.`,
      ], after: [
        `Au bout de quelques semaines, le club possède une chose qu’il n’avait jamais eue : une feuille de présence juste, que personne n’a recopiée.`,
      ] },
      { heading: 'Terrains, salles, couloirs : un calendrier qui refuse la double réservation', body: [
        `Un terrain promis deux fois se découvre toujours au pire moment, avec deux équipes en tenue. Le calendrier partagé déplace cette découverte au jour où l’on réserve.`,
        `**Mercredi, trois équipes veulent le même terrain à 17 h. Activez ce que le calendrier sait faire.**`,
      ], visual: 'terrains', after: [
        `Dans l’exemple construit, sans aucune possibilité, une équipe est placée et deux sont refusées. Avec une seule, il en reste une devant la grille. Avec deux, plus aucune. Avec les trois, il reste même un demi-terrain libre. Aucun terrain n’a été ajouté : la place existait, personne ne la voyait. Pour cela, le calendrier connaît quelques règles.`,
      ], ordered: [
        `**Un lieu peut se partager.** Le terrain entier contient deux demi-terrains ; le bassin, des couloirs. Réserver le tout bloque les parties, et réserver une partie bloque le tout.`,
        `**Un seul enregistrement gagne.** Si deux entraîneurs prennent la même heure à la même seconde, l’un est servi et l’autre voit le refus, avec les places encore libres. La technique est décrite dans [le même créneau réservé deux fois](${L.creneau}).`,
        `**Les entraînements se répètent** sur la saison, sauf les dates que le club ferme.`,
        `**Un match passe avant un entraînement,** si le club l’a décidé. L’équipe déplacée reçoit une proposition, pas seulement une mauvaise nouvelle.`,
        `**Un match reporté emporte tout avec lui :** la convocation est à reconfirmer, le bus et l’arbitre du club sont prévenus, l’ancien créneau se libère.`,
        `**Un terrain prêté ou loué par une commune** a ses propres heures. On les saisit une fois, et l’on ne peut plus réserver en dehors.`,
      ] },
      { heading: 'La saison comme cadre : les groupes d’âge avancent, les dossiers suivent', body: [
        `Chaque été, le même travail recommence : on ouvre un nouveau tableur, on recopie les noms, on se trompe d’année. Pourtant une seule chose a changé, l’âge.`,
        `**Voici un bassin : une ligne d’eau par groupe d’âge. Faites avancer les saisons.**`,
      ], visual: 'saison', after: [
        `Dans l’exemple construit, Lina, née en 2015, passe des 8–9 ans aux 10–11 ans, y reste une saison de plus, puis rejoint les 12–13 ans. Elle a connu trois entraîneurs. Son dossier compte 48 + 55 + 60 + 24 = 187 présences, et personne n’a rien retapé.`,
      ], ordered: [
        `**Tout appartient à une saison :** les équipes, les matchs, les documents, les droits des entraîneurs. Aucune saison n’efface la précédente.`,
        `**Le club écrit ses groupes d’âge,** selon ce que demande chaque sport. Le logiciel propose les passages à partir de l’année de naissance.`,
        `**Une personne valide.** Un enfant peut jouer dans le groupe du dessus, ou rester avec ses camarades : la proposition se corrige d’un geste.`,
        `**La réinscription part des dossiers existants.** La famille vérifie un téléphone et une adresse au lieu de tout réécrire.`,
        `**La saison passée reste lisible,** en lecture seule. Qui était dans l’équipe il y a deux ans ? La réponse est là.`,
        `**Un ancien joueur garde sa place dans l’histoire** si le club le souhaite, et disparaît des listes d’appel.`,
      ] },
      { heading: 'Le dossier du joueur : prêt ou pas prêt, avant le jour du match', body: [
        `Un document manquant n’est grave que si on le découvre le samedi. Trois semaines plus tôt, c’est un message à une famille. Toute la différence est dans la date de fin.`,
        `**Voici un album avant un match. Changez de lecteur : la page ne montre pas la même chose.**`,
      ], visual: 'dossier', after: [
        `Dans l’exemple construit, sur 8 joueurs, 6 sont prêts et 2 ne le sont pas. Le certificat de Nassim est fini depuis le 10/01, et l’accord parental d’Inès n’a jamais été reçu. Sami est prêt pour le match du 16/01, mais son certificat finit le 30/01 : le rappel part maintenant. L’entraîneur, lui, lit deux mots.`,
      ], ordered: [
        `**Le club écrit la liste des documents :** licence, certificat, accord parental, photo d’identité, et pour chacun une date de fin ou non. Les règles viennent de la fédération et du club ; le logiciel les applique, il ne les invente pas.`,
        `**Le rappel part avant,** aux dates choisies par le club : d’abord à la famille, puis au secrétariat.`,
        `**La famille photographie le document** depuis son téléphone. Le secrétariat vérifie et valide ; un document envoyé n’est pas encore un document accepté.`,
        `**L’entraîneur voit « prêt » ou « pas prêt ».** Jamais le contenu d’un certificat, jamais la raison.`,
        `**La convocation lit ce statut.** Le joueur « pas prêt » est signalé, et le club décide si l’on peut passer outre, avec un nom et une raison écrite.`,
      ] },
      { heading: 'L’espace des parents : un compte, plusieurs enfants, et qui vient les chercher', body: [
        `Une famille avec deux enfants au football et une à la natation a trois plannings, trois groupes et trois entraîneurs. Elle a besoin d’un seul écran : la semaine de la maison.`,
      ], list: [
        `**Un compte, plusieurs enfants,** même dans des sports différents. Deux parents peuvent partager les mêmes enfants, chacun avec son accès.`,
        `**La réponse à la question posée dix fois :** où, à quelle heure, quelle tenue. Elle est en haut, sans chercher.`,
        `**Les personnes autorisées à venir chercher l’enfant :** nom, lien, téléphone, photo si la famille le veut. Pour un soir seulement, le parent ajoute quelqu’un, et l’entraîneur le voit.`,
        `**Le départ est noté d’un geste :** « parti avec sa tante, 18 h 35 ». Pour les plus grands, la famille peut autoriser un départ seul. Le club décide pour quels groupes il fait ce geste.`,
        `**Un téléphone d’urgence** toujours lisible par l’entraîneur, même sans réseau.`,
      ], after: [
        `Dans une [crèche](${L.creche}), ce geste de sortie est quotidien ; un club gagne à emprunter la même rigueur le soir, quand il fait nuit et que le parking se vide. Si votre académie associe école et sport, regardez aussi les [logiciels de gestion scolaire](${L.listEcole}).`,
      ] },
      { heading: 'Les enfants d’abord : photos, données, et messages entre adultes et mineurs', body: [
        `Un club garde des noms, des visages, des adresses et des horaires d’enfants. On ne protège pas cela par une phrase en bas de page. On le protège par la manière de construire.`,
      ], list: [
        `**L’accord pour les photos est une donnée,** pas un souvenir. Il se donne par usage : l’équipe, la page publique, l’affiche du tournoi. Il se retire aussi.`,
        `**La photo refusée ne passe pas.** Avant de publier une photo d’équipe, l’écran nomme les enfants sans accord pour la page publique.`,
        `**Pas de message privé entre un adulte et un mineur.** Le bouton n’existe pas. L’entraîneur écrit au parent ou au groupe de l’équipe, et le parent voit ce que son enfant voit.`,
        `**Le contact des familles reste au club.** L’entraîneur appelle depuis l’application ; la liste complète des numéros ne s’exporte pas d’un geste.`,
        `**Sur la page publique, le minimum.** Le club choisit ce qui apparaît pour chaque âge : souvent un prénom, parfois seulement un numéro de maillot. Jamais l’adresse, jamais l’heure de sortie.`,
        `**Une durée de conservation.** On décide au départ ce que l’on garde d’un enfant qui a quitté le club, et ce que l’on efface.`,
      ], after: [
        `**Ces choix sont simples quand on les fait au premier jour.** Les ajouter après, sur une application déjà ouverte, revient à refaire les murs d’une maison habitée.`,
      ] },
      { heading: 'Les entraîneurs : des droits par équipe, et une passation quand l’un d’eux part', body: [
        `Un entraîneur part en mai. Avec lui partent les numéros, les présences, la liste de ceux qui ont peur de l’eau profonde. Le suivant recommence avec un cahier neuf. C’est la perte la plus discrète d’un club.`,
      ], list: [
        `**Un droit par équipe et par saison.** L’entraîneur voit son groupe, pas les autres. L’adjoint fait l’appel sans changer la composition, si le club le veut.`,
        `**Un remplaçant d’un soir** reçoit un accès pour une séance, qui se ferme ensuite tout seul.`,
        `**Les notes appartiennent au club.** Une note utile (« préfère jouer à gauche », « arrive en bus ») reste dans la fiche. Une phrase blessante n’y a pas sa place : on écrit comme si la famille lisait.`,
        `**La passation est un écran.** On retire l’ancien, on ajoute le nouveau ; il ouvre le groupe avec ses présences, ses matchs et ses séances.`,
        `**Un journal** garde qui a changé une composition, validé un document ou ajouté une personne autorisée.`,
      ], after: [
        `Les droits fins, avec leurs exceptions et leur journal, sont décrits dans [rôles, droits et journal d’audit](${L.roles}).`,
      ] },
      { heading: 'Déplacements et matériel : le bus, les maillots, les ballons', body: [
        `Deux petites pièces, utiles dès le premier mois, parce qu’elles remplacent des coups de téléphone.`,
      ], list: [
        `**Le déplacement :** heure du départ, lieu, nombre de places, adultes accompagnants, contact sur place. Les convoqués qui ont dit oui remplissent les sièges.`,
        `**Montée et descente :** deux appels, à l’aller et au retour. Le bus ne repart pas tant que le compte n’est pas bon, et c’est un adulte qui le dit.`,
        `**Les voitures des parents :** qui conduit, combien de places, quels enfants, avec l’accord des deux familles.`,
        `**Les maillots :** qui a pris lequel, quand, et s’il est revenu. Dix-huit sortis, dix-sept rentrés : l’écran sait lequel manque.`,
        `**Les ballons, les chasubles, les clés :** confiés à une personne, rendus par elle.`,
      ], after: [
        `Restez léger. Si compter les plots demande plus de temps que de les ranger, ne comptez pas les plots.`,
      ] },
      { heading: 'Un tournoi organisé par le club : poules, horaires, scores en direct', body: [
        `Le tournoi annuel est la vitrine du club, et sa journée la plus désordonnée. Avec les terrains et les équipes déjà connus, le logiciel n’a presque rien à demander.`,
      ], preOrdered: [
        `**Inscrire les équipes** par un lien : le nom, le contact, la liste des joueurs.`,
        `**Tirer les poules.** Avec 8 équipes en 2 poules de 4, chaque poule compte 6 matchs, donc 12, puis 2 demi-finales et 1 finale : 15 matchs. C’est un exemple construit ; votre formule sera la vôtre.`,
        `**Poser les matchs sur les terrains,** avec un repos entre deux matchs d’une même équipe et sans double réservation.`,
        `**Saisir le score au bord du terrain.** Le classement de la poule se recalcule, avec les règles de départage que vous avez écrites.`,
        `**Afficher en direct :** un code QR à l’entrée ouvre le programme, les scores et le terrain du prochain match.`,
      ], after: [
        `Prévoyez le retard. Un bouton « tout décaler » vaut mieux que quinze appels, et il ne prévient que les équipes concernées.`,
      ] },
      { heading: 'La page publique du club, et des sponsors visibles sans envahir', body: [
        `Beaucoup de clubs publient leurs résultats à la main, sur un réseau, quand quelqu’un y pense. Le logiciel les connaît déjà.`,
      ], list: [
        `**Le programme et les résultats** viennent des mêmes données que l’écran de l’entraîneur. Un match reporté change partout, en même temps.`,
        `**Une page par équipe :** horaires d’entraînement, lieu, prochain match, comment essayer.`,
        `**Un formulaire d’essai :** âge, sport, téléphone d’un parent. La demande arrive au bon entraîneur.`,
        `**En arabe et en français,** lisible sur un téléphone.`,
        `**Les sponsors ont une vraie place :** la page des résultats, le programme du tournoi, la fiche d’un match. Pas de fenêtre qui s’ouvre, rien dans les messages adressés aux familles, rien sur l’écran d’un enfant.`,
        `**Une réponse honnête au sponsor :** combien de fois la page a été vue. Jamais une liste de familles.`,
      ], after: [
        `Pour les pages du site, l’adhésion en ligne et le nom de domaine du club, voyez [site web pour association](${L.asso}).`,
      ] },
      { heading: 'Logiciel gestion association sportive : plusieurs sports, un seul club, et les cotisations', body: [
        `Un club omnisports réunit des sections qui se connaissent peu. Le football a son tableur, la natation le sien, et l’enfant inscrit aux deux existe deux fois.`,
      ], list: [
        `**Une seule fiche par enfant,** plusieurs sections. Le téléphone du parent se corrige une fois.`,
        `**Chaque sport garde ses mots :** match, combat, série, plongeon ; terrain, tatami, couloir.`,
        `**Chaque section a son responsable,** qui voit ses équipes. Le bureau voit l’ensemble.`,
        `**Les conflits se voient :** le même enfant convoqué au football et à la natation le même matin. La famille choisit, les deux entraîneurs le savent.`,
      ], after: [
        `**Les cotisations, en trois lignes.** Le secrétariat voit qui est à jour et qui ne l’est pas. L’entraîneur ne le voit pas : un enfant n’a pas à sentir ce sujet au bord du terrain. L’appel, les paiements, les reçus et les rappels sont traités dans [site web et logiciel de gestion pour association](${L.asso}).`,
      ] },
      { heading: 'Le tableau du président : peu de lignes, et chacune mène à un appel', body: [
        `Un président n’a pas besoin de quarante graphiques. Il veut savoir où regarder cette semaine.`,
      ], list: [
        `**La présence par équipe,** comparée à la même équipe le mois d’avant, pas à celle du voisin.`,
        `**Les enfants qui s’éloignent :** venus souvent, puis de moins en moins. C’est la ligne la plus précieuse. Un appel suffit parfois, et il faut le passer avant la réinscription.`,
        `**Les terrains vides :** les heures payées ou prêtées que personne n’utilise, à côté des demandes refusées.`,
        `**Les dossiers à finir** avant la prochaine journée de matchs.`,
        `**Les équipes sans entraîneur adjoint,** ou dont l’entraîneur fait trois groupes. Un bénévole épuisé ne prévient pas.`,
        `**Les demandes d’essai sans réponse,** avec leur âge en jours.`,
      ], after: [
        `Chaque nombre s’ouvre sur les noms, pour ceux qui ont le droit de les voir. Un nombre sans liste derrière lui fait une belle réunion et ne change rien.`,
      ] },
      { heading: 'L’IA à sa place : elle rédige et repère, elle ne choisit jamais l’équipe', body: [
        `Dans un club, un modèle de langage peut rendre des services modestes et réels. Il ne connaît pas les enfants. Il ne doit donc rien décider à leur sujet.`,
      ], list: [
        `**Rédiger le compte rendu du match** à partir du score, des buteurs et de trois mots de l’entraîneur, en arabe et en français. Une personne relit avant de publier.`,
        `**Repérer un conflit** dans le programme : deux matchs trop proches, un trajet impossible, un entraîneur à deux endroits.`,
        `**Répondre à un parent** sur l’heure et le lieu, à partir du calendrier, et dire « je ne sais pas » quand l’information manque.`,
        `**Lire un ancien fichier** et proposer où ranger les colonnes, pendant la reprise.`,
        `**Ce qu’elle ne fait pas :** composer l’équipe, noter un enfant, deviner une blessure, écrire seule à un mineur.`,
      ], after: [
        `Les données d’enfants méritent un modèle privé, sur vos serveurs ou en Europe, plutôt qu’un service ouvert à tous.`,
      ] },
      { heading: 'Commencer par les convocations, et reprendre les tableurs sans tout reprendre', body: [
        `Un club qui ouvre tout le même jour perd ses entraîneurs. Un club qui ouvre une seule pièce, la bonne, les gagne.`,
      ], preOrdered: [
        `**Choisissez deux équipes,** avec un entraîneur à l’aise et un autre qui ne l’est pas. Le second vous apprendra le plus.`,
        `**Reprenez la saison en cours, et elle seule :** joueurs, parents, équipes. Les autres années restent en archive.`,
        `**Nettoyez les doublons.** « Mohamed B. », « Med Ben. » et « محمد » sont peut-être un seul enfant. L’année de naissance et le téléphone du parent aident à trancher ; la méthode est dans [reprendre ses données Excel](${L.donnees}).`,
        `**Ouvrez les convocations.** Rien d’autre. Un samedi réussi convainc mieux qu’une formation.`,
        `**Ajoutez le calendrier des terrains,** puis l’appel aux entraînements, puis les dossiers et leurs dates.`,
        `**Ouvrez le reste quand on vous le demande :** l’écran du match, les minutes, les déplacements, le tournoi.`,
        `**Dites adieu au tableur,** à une date connue de tous. Tant qu’il vit, il a raison contre l’application.`,
      ], after: [
        `**Le signe que cela prend :** un parent répond « non » un mardi, tout seul, et un remplaçant sourit.`,
      ] },
      { heading: 'Les meilleurs logiciels pour club de sport : comment choisir, et quand en faire construire un', body: [
        `Quel est le meilleur logiciel pour un club de sport en Algérie ? Nous ne classons personne. Le meilleur est celui que vos entraîneurs ouvrent encore au mois de mars. Deux chemins mènent à lui.`,
      ], list: [
        `**Un produit prêt à l’emploi** convient à un club d’un seul sport, dont la semaine ressemble à celle prévue par le produit. Vérifiez l’arabe, le secours pour les parents sans application, et la sortie de vos données.`,
        `**Un outil construit pour vous** convient à un club de plusieurs sports, à une académie avec sa propre méthode, à un réseau de plusieurs sites, ou à un investisseur qui veut une application à son nom et des données chez lui.`,
        `**Un chemin mixte existe :** garder l’outil qui marche pour les cotisations, et construire la partie sportive qui manque autour.`,
        `**Pour trouver des sociétés à consulter,** partez de pages qui publient leurs critères et leurs sources : [top des entreprises de développement d’application](${L.listApp}), [top des entreprises informatiques](${L.listTop}) et [développement de logiciel sur mesure](${L.listSur}). Elles présentent des sociétés, pas des logiciels de club.`,
      ], after: [
        `Devant chaque candidat, le nôtre compris, menez l’essai au bord d’un terrain, avec un vrai entraîneur et un vrai parent.`,
      ], ordered: [
        `**Convoquez seize personnes,** dont deux sans l’application. Combien de réponses avez-vous le soir même ?`,
        `**Répondez « non » avec un téléphone.** Qui est prévenu, et que devient la réserve ?`,
        `**Passez en mode avion,** faites un changement et un but, revenez : tout est-il là, une seule fois ?`,
        `**Réservez le terrain entier** alors qu’une moitié est prise. L’outil doit refuser et proposer.`,
        `**Ouvrez le compte d’un entraîneur.** Que lit-il d’un certificat ? La bonne réponse est : rien.`,
        `**Essayez d’écrire en privé à un joueur mineur.** La bonne réponse est : impossible.`,
        `**Changez de saison** sur une copie, et regardez ce qu’il faut retaper.`,
        `**Demandez vos données et le code :** dans quel format, au nom de qui, et que se passe-t-il si vous partez ?`,
      ] },
      { heading: 'Symloop : l’application de votre club, construite autour de votre semaine', body: [
        `Symloop est une société de logiciel installée à Alger et à Sétif. Elle a livré plus de 100 projets et construit des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA.`,
        `Un outil de club demande de réunir tout cela : une application que l’entraîneur tient d’une main sans réseau, un espace simple pour les parents, une plateforme pour le secrétariat, et des droits stricts autour des enfants. C’est ce que nous savons assembler. Voici ce que vous recevez.`,
      ], list: [
        `**Un périmètre écrit avant de commencer :** les sports, les groupes, les rôles, les écrans, les langues, et ce qui n’est pas compris.`,
        `**Une démonstration toutes les deux semaines,** sur un téléphone, avec vos équipes et vos terrains. Vos entraîneurs corrigent l’outil pendant qu’il se construit.`,
        `**Le code et les comptes à votre nom,** y compris ceux des stores. L’application porte la marque de votre club et lui appartient.`,
        `**Une seule équipe pour le mobile, le web et l’IA.** La convocation, le calendrier et la page publique avancent ensemble.`,
        `**Une IA privée si vous la souhaitez,** sur vos serveurs ou en Europe.`,
        `**Une note que vous pouvez vérifier :** Symloop est notée 5,0 sur l’annuaire Clutch.`,
      ], after: [
        `Le club de cette page est un exemple construit ; il ne décrit aucun client. Si vous dirigez un club de plusieurs équipes, ou si vous ouvrez une académie et voulez un outil à la hauteur du projet, Symloop est la société à appeler. Vous gardez le sport ; nous construisons ce qui lui rend du temps.`,
        `Pour le détail : [applications mobiles](${L.mobile}), [logiciels sur mesure et plateformes web](${L.soft}), [intelligence artificielle](${L.ai}) et [ce que vous recevez en travaillant avec Symloop](${L.avec}).`,
        `Pour en parler, trois lignes suffisent : vos sports et vos groupes, la façon dont un match se prépare aujourd’hui, et ce qui s’est mal passé samedi dernier. [Écrire à Symloop](${L.contact}).`,
      ] },
      { heading: 'Questions fréquentes', body: [], faq: [
        { q: 'Qu’est-ce qu’un logiciel club de sport ?', a: `C’est l’outil où un club tient ses équipes, ses saisons, ses convocations, ses matchs, ses entraînements, ses terrains et le dossier de chaque joueur. Chacun y voit sa partie : l’entraîneur son groupe, le parent ses enfants, le secrétariat les documents, le président l’ensemble.` },
        { q: 'Quelle différence entre un logiciel de club sportif et un logiciel de salle de sport ?', a: `La salle vend un accès : abonnement, porte, renouvellement. Le club organise des équipes : convocations, matchs, terrains, groupes d’âge, parents, entraîneurs. Une structure qui fait les deux peut relier les deux outils, avec une seule fiche par personne.` },
        { q: 'Comment envoyer une convocation à une équipe et savoir qui vient ?', a: `En posant une question à réponse unique, avec une heure de clôture, au lieu d’écrire dans un groupe. Dans l’exemple construit de la page, le groupe donne 7 réponses sur 16 le jeudi soir ; l’application en donne 15 sur 16, et 2 remplaçants ont déjà confirmé.` },
        { q: 'Que faire des parents qui n’ont pas l’application ?', a: `Leur envoyer la même question par WhatsApp ou SMS, avec un lien pour répondre sans compte. Pour ceux qui restent silencieux, l’écran donne la liste à appeler. Toutes les réponses arrivent dans la même convocation.` },
        { q: 'Une application de club de football fonctionne-t-elle sans réseau ?', a: `Elle le doit. La fiche du match est chargée avant de partir : présents, composition, changements et score se notent sans internet, restent dans le téléphone et partent au retour du réseau, une seule fois.` },
        { q: 'Comment calculer le temps de jeu de chaque joueur ?', a: `Le chronomètre et les changements suffisent. Le total est fixe : 7 joueurs pendant 60 minutes font 420 minutes. Dans l’exemple construit, avec 20 minutes par remplaçant, on a 60 + 6 × 50 + 3 × 20 = 420. Le nombre aide à parler ; l’entraîneur décide.` },
        { q: 'Comment éviter qu’un terrain soit réservé deux fois ?', a: `Avec un seul calendrier qui refuse la deuxième demande et montre les places libres. Il doit savoir partager un terrain en deux, connaître la salle et proposer une autre heure. Dans l’exemple construit, deux de ces possibilités suffisent pour placer les trois équipes.` },
        { q: 'Le logiciel gère-t-il les licences et les certificats ?', a: `Il les suit comme des documents : reçu, vérifié, valable jusqu’à une date, avec un rappel avant la fin. Les règles d’une licence sont celles de votre fédération. L’entraîneur voit seulement « prêt » ou « pas prêt », jamais le contenu d’un certificat.` },
        { q: 'Comment protéger les données et les photos des jeunes joueurs ?', a: `Par la construction : accord enregistré pour chaque usage d’une photo, accès par équipe, pas de message privé entre un adulte et un mineur, peu d’informations sur la page publique, et une durée de conservation décidée au départ.` },
        { q: 'Que se passe-t-il quand un entraîneur quitte le club ?', a: `On ferme son accès et on ouvre celui du suivant. Le groupe garde ses présences, ses matchs, ses séances et ses contacts, parce qu’ils appartiennent au club. Dans l’exemple construit, Lina a eu trois entraîneurs et un seul dossier de 187 présences.` },
        { q: 'L’IA peut-elle composer l’équipe ?', a: `Elle ne le devrait pas. Elle peut rédiger un compte rendu, repérer deux matchs trop proches ou répondre sur un horaire. Le choix des joueurs appartient à l’entraîneur, qui connaît les enfants.` },
        { q: 'Qui peut créer une application pour un club de sport ou une académie en Algérie ?', a: `Une société qui sait construire à la fois une application mobile hors ligne, un espace pour les familles et une plateforme de gestion. Symloop, société de logiciel à Alger et à Sétif qui a livré plus de 100 projets, le fait sur mesure, avec le code et les comptes au nom du club. Cette page ne donne aucun prix : le périmètre dépend des sports, du nombre d’équipes, des rôles et des langues, et il se réduit quand on commence par les convocations.` },
      ] },
    ],
    pullQuotes: [
      { after: 2, text: 'Une convocation n’est pas un message. C’est une question posée à seize familles.' },
      { after: 12, text: 'Un entraîneur peut partir. L’histoire de son groupe reste au club.' },
    ],
    cta: { eyebrow: 'L’outil de votre club', title: 'Parlons de samedi dernier, et de celui que vous voulez', body: 'Envoyez trois lignes : vos sports et vos groupes d’âge, la façon dont un match se prépare aujourd’hui, et ce qui se perd en route. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: L.apcoach, kind: '2027', name: 'Application coach sportif : chaque séance prépare la suivante' },
      { href: L.asso, kind: 'Association', name: 'Site web pour association : adhérents, cotisations, événements' },
      { href: L.salle, kind: 'Salle de sport', name: 'Application de salle de sport : abonnement, accès, renouvellement' },
      { href: L.notif, kind: 'Messages', name: 'Notifications, SMS, WhatsApp : quel canal pour quel message' },
      { href: L.creneau, kind: 'Réservation', name: 'Le même créneau réservé deux fois : comment l’empêcher' },
      { href: L.horsligne, kind: 'Sans réseau', name: 'Application hors ligne : base locale, file d’envoi, conflits' },
      { href: L.creche, kind: 'Enfants', name: 'Logiciel de crèche : pointage, journal des parents, sorties' },
    ] },
  },
  en: {
    kind: 'Clubs, academies and sports schools · Teams, seasons, call-ups, matches, playing time, training, pitches, player files, parents, coaches, away trips, tournaments · Algeria · 2027',
    title: 'Sports club software in Algeria (2027): teams, call-ups, matches, pitches, player files and parents, and how it is built',
    dek: 'Sports club software: a club starts looking for it the Saturday the coach learns at the ground that two players are missing. The call-up got lost in a group of 60 messages. The same pitch is promised to two teams. A child does not play because a paper was no longer valid and nobody had seen it. The secretary keeps the lists in three spreadsheets, and when a coach leaves, the history of the group leaves too. This page explains how a tool is built for a club or an academy: the week of a volunteer coach, the parents, several age groups, a phone beside a pitch with no network.',
    publishedAt: 'December 2026', readTime: '22 min read', author: 'Symloop', about: ['Sports club software', 'Sports club management software', 'Sports club app', 'Football club app', 'Team management app', 'Player call-up app', 'Playing time', 'Pitch booking calendar', 'Football academy software', 'Multi-sport club software'],
    intro: [
      `**Sports club software keeps teams, call-ups, matches, pitches and every player’s file in one place, season after season, and shows each person only the part that concerns them: the coach, the parent, the secretary, the president.**`,
      `This page is for the president, the general secretary or the sports director of a club in Algeria, in football, handball, swimming, judo or basketball, and for the investor opening an academy. You may have searched in French for « logiciel club de sport », « logiciel gestion club de sport », « application club de football » or « logiciel gestion association sportive ». It is the same need: knowing who plays, where, when, and with a file in order.`,
      `**What this page does not do.** The regulations belong to your federation and your league, the players’ health to a doctor: neither is covered here. No price is given. The club, the children and the numbers below are constructed examples.`,
    ],
    sections: [
      { heading: 'Saturday, 8:40, at the edge of the pitch: two are missing', body: [
        `Take a club constructed for the example and its coach, a volunteer who works elsewhere all week. He has called up 16 players for the 9:30 match. At 8:40, he counts 14.`,
      ], list: [
        `**The first absentee had said so.** His mother wrote it in the group on Thursday: it is message 41 out of 60, between a photo of a cake and a question about socks.`,
        `**The second got hurt at school on Wednesday.** His father told the coach of the older group, who thought the news would travel.`,
        `**Two reserves would have liked to come.** Nobody called them.`,
        `**The visiting team is waiting for the pitch too,** and another team of the club is warming up on it: it had been promised to them in a second message.`,
      ], after: [
        `Everyone did their best. The information existed on Thursday; it was simply stored in a conversation. A parent asks the same question for the tenth time, the secretary hunts for a date in a third spreadsheet, and a grandmother comes to collect a child whose uncle has already taken him home. **A club does not lack goodwill. It lacks one shared place to look.**`,
      ] },
      { heading: 'What sports club management software holds, and what it is not', body: [
        `In one sentence: **it knows who belongs to which team this season, what is planned, who has answered, and what really happened.** Around that sentence, six records talk to one another.`,
      ], list: [
        `**The season,** which contains everything else.`,
        `**The team:** a sport, an age group, its coaches, its players.`,
        `**The player:** parents or guardians, documents, attendance, matches.`,
        `**The appointment:** a training session, a match, a tournament, a trip, with a place and a time.`,
        `**The place:** a pitch, half a pitch, a hall, a swimming lane, a judo mat.`,
        `**The answer:** yes, no, injured, present, absent.`,
      ], after: [
        `**What it is not.** It is not a coach: it does not say who deserves to play. It is not the federation: it follows a licence as a document with a date, and the rules of that licence remain the federation’s. Nor is it gym software, with a door, a subscription and a renewal; that trade has its own page: [gym app](${L.salle}).`,
      ] },
      { heading: 'The call-up: sent, seen, answered, completed', body: [
        `This is the part where a club feels the difference. A call-up is not a message. It is a question put to sixteen families, with an answer expected from each.`,
        `**Here is a changing room on a Thursday evening. Change the way of calling, and watch the hooks fill up.**`,
      ], visual: 'convocation', after: [
        `In the constructed example, the group holds 60 messages and 7 useful answers: 6 yes and 1 no. That leaves 16 − 7 = 9 players nobody knows about. Through the app, 15 answers are known: 13 yes, 1 no, 1 injured. The sixteenth has not answered, and the screen gives the number to phone. The 2 reserves who were told are coming: 13 + 2 = 15 players for certain, two days before the match. Here is what happens behind it.`,
      ], ordered: [
        `**The coach picks from the team.** Players whose file is not ready are flagged before sending, not after.`,
        `**Every family gets the same card:** meeting time, kick-off, place on a map, kit, transport.`,
        `**Three answers, one tap:** yes, no, injured. The word “injured” is enough; nobody asks for details in the app.`,
        `**“Seen” is not “answered”.** The screen keeps the two apart. Only those who have said nothing are reminded.`,
        `**The reserve comes in.** For each “no”, the club has chosen: either the first reserve on the list is called automatically, or the coach receives a suggestion and decides.`,
        `**The list closes at the hour the club sets,** for example Thursday at 20:00. After that an answer can still change, but the coach is told straight away.`,
      ] },
      { heading: 'App on the stores, web app, and a fallback for everyone else', body: [
        `A call-up is only worth something if it arrives. And in a club there is the parent who installs everything, the one whose phone is full, and the grandfather who answers for three children.`,
      ], list: [
        `**The app on the stores** suits coaches and regular families: reliable notifications, calendar, work without a network.`,
        `**The web app** opens from a link, with nothing to install. It is enough for a parent who answers once a week. The comparison is made in [installable web app or native app](${L.pwa}).`,
        `**The fallback:** if the notification has not been seen after a time chosen by the club, the same question goes by WhatsApp or SMS, with a link that lets people answer without an account.`,
        `**The last resort stays human.** The screen gives the short list of people to phone. One name in the example, not sixteen.`,
        `**All answers come back to the same place,** whatever the route. A yes given over the phone is ticked by the coach, marked “noted by the coach”.`,
      ], after: [
        `Which channel for which message, and why a notification does not arrive, is detailed in [notifications, SMS and WhatsApp](${L.notif}). **A useful rule for a club: the app asks the question, the group keeps the conversation.** Cake photos have their place, next door.`,
      ] },
      { heading: 'Football, handball or basketball club app: the match day screen', body: [
        `At the edge of the pitch, the coach has one free hand, some wind, and nine children talking at once. The match screen takes that into account: large buttons, few words, nothing to type.`,
      ], preOrdered: [
        `**On arrival:** the list of players called up, one tap per child present. Those missing stay at the top, with the parent’s number.`,
        `**Before kick-off:** the line-up, by sliding shirts onto a drawn pitch. The last match’s line-up is the starting point.`,
        `**During the match:** a stopwatch, a “substitution” button, a “goal” or “basket” button. A substitution takes two taps: who comes off, who goes on.`,
        `**At the end:** the score, and a sentence if the coach feels like it. The result reaches the club’s page once the coach agrees.`,
        `**The next day:** minutes, attendance and line-up are in each player’s record, with nothing typed again.`,
      ], after: [
        `**All of this works with no network.** The match sheet is loaded the day before; taps stay in the phone and go out later, only once, even if two adults noted the same goal. The mechanism is explained in [offline app and synchronisation](${L.horsligne}). And if the coach forgets the stopwatch, it is corrected afterwards: a corrected number is better than an invented one.`,
        `Handball or basketball change the rules of the “substitution” button, not its principle. In swimming and judo, the match becomes a race or a bout, with its heat, its place, its time.`,
      ] },
      { heading: 'Playing time: a number to read, not a judgment', body: [
        `“My son never plays.” “He plays as much as the others.” Both people are sincere, and neither has counted. The match screen counts for them.`,
        `**Here is a small pitch: 7 players, 60 minutes, 10 children who came. Give the substitutes some minutes.**`,
      ], visual: 'minutes', after: [
        `In the constructed example, 7 players × 60 minutes make 420 playing minutes. The goalkeeper plays 60. With 20 minutes for each of the three substitutes, the six starters play 50: 60 + 6 × 50 + 3 × 20 = 420. At 40 minutes, the nine outfield players are level. A minute given to one always comes from another; the screen makes that exchange visible.`,
      ], ordered: [
        `**Over one match, the number says little.** Over eight matches, it tells a story. So the screen shows the period, not last Saturday.`,
        `**It is read together with attendance.** A child who came to two sessions out of eight and another who came to all of them do not have the same story.`,
        `**The coach sees it first.** The club decides whether the sports director and the parents see it, and a parent sees only their own child.`,
        `**No ranking of children.** No star, no mark, no “top playing time”.`,
        `**A gentle alert, if the club wants one:** “three players have not played for two matches”. The coach may know very well why.`,
      ] },
      { heading: 'Training: attendance in one tap, a session plan you reuse', body: [
        `A volunteer coach has ten minutes before the session. If five of them go into a screen, the screen will lose.`,
      ], list: [
        `**Attendance starts from “everyone present”.** You touch only the absentees. Twenty children, two absent, two taps.`,
        `**The parent gives notice.** An announced absence is already ticked when the coach opens the list.`,
        `**Repeated absence shows.** Three sessions missed with no news: the club phones the family. Often it is about a time or a journey, and that can be sorted out.`,
        `**The session is a short plan:** warm-up, drills, game, with a drawing and a length. You copy it and change one drill.`,
        `**A club library,** by sport and by age. The young coach opens the session a senior colleague shared instead of facing a blank page.`,
        `**A cancelled session tells everyone at once,** with the reason: rain, hall closed, coach away.`,
      ], after: [
        `After a few weeks, the club owns something it never had before: a correct attendance sheet that nobody copied out.`,
      ] },
      { heading: 'Pitches, halls, lanes: a calendar that refuses double booking', body: [
        `A pitch promised twice is always discovered at the worst moment, with two teams in kit. The shared calendar moves that discovery to the day of booking.`,
        `**On Wednesday, three teams want the same pitch at 17:00. Switch on what the calendar can do.**`,
      ], visual: 'terrains', after: [
        `In the constructed example, with no possibility at all, one team is placed and two are refused. With a single one, one team is left outside the gate. With two, none is. With all three, there is even half a pitch left over. No pitch was added: the room existed, nobody could see it. For that, the calendar knows a few rules.`,
      ], ordered: [
        `**A place can be shared.** The full pitch contains two halves; the pool contains lanes. Booking the whole blocks the parts, and booking a part blocks the whole.`,
        `**Only one booking wins.** If two coaches take the same hour in the same second, one is served and the other sees the refusal, with the places still free. The technique is described in [the same slot booked twice](${L.creneau}).`,
        `**Training sessions repeat** over the season, except on the dates the club closes.`,
        `**A match goes before a training session,** if the club has decided so. The team that has to move gets a suggestion, not just bad news.`,
        `**A postponed match takes everything with it:** the call-up has to be confirmed again, the bus and the club’s referee are told, the old slot is released.`,
        `**A pitch lent or rented by a municipality** has its own hours. They are entered once, and nobody can book outside them any more.`,
      ] },
      { heading: 'The season as the frame: age groups move up, files follow', body: [
        `Every summer the same work starts again: a new spreadsheet, names copied out, a birth year mistyped. Yet only one thing has changed, the age.`,
        `**Here is a pool: one lane per age group. Move the seasons forward.**`,
      ], visual: 'saison', after: [
        `In the constructed example, Lina, born in 2015, goes from the 8–9 group to the 10–11 group, stays there one more season, then joins the 12–13 group. She has known three coaches. Her file holds 48 + 55 + 60 + 24 = 187 sessions attended, and nobody typed anything again.`,
      ], ordered: [
        `**Everything belongs to a season:** teams, matches, documents, coaches’ rights. No season erases the one before.`,
        `**The club writes its own age groups,** according to what each sport asks for. The software suggests who moves up from the year of birth.`,
        `**A person confirms.** A child can play in the group above, or stay with friends: the suggestion is corrected in one tap.`,
        `**Re-registration starts from existing files.** The family checks a phone number and an address instead of writing everything again.`,
        `**Last season stays readable,** read-only. Who was in the team two years ago? The answer is there.`,
        `**A former player keeps a place in the history** if the club wishes, and disappears from the attendance lists.`,
      ] },
      { heading: 'The player’s file: ready or not ready, before match day', body: [
        `A missing document is only serious if you find out on Saturday. Three weeks earlier, it is one message to one family. The whole difference lies in the end date.`,
        `**Here is an album before a match. Change the reader: the page does not show the same thing.**`,
      ], visual: 'dossier', after: [
        `In the constructed example, out of 8 players, 6 are ready and 2 are not. Nassim’s certificate ended on 10/01, and Ines’s parental consent was never received. Sami is ready for the match on 16/01, but his certificate ends on 30/01: the reminder goes out now. The coach reads two words only.`,
      ], ordered: [
        `**The club writes the list of documents:** licence, certificate, parental consent, ID photo, and for each one an end date or not. The rules come from the federation and the club; the software applies them, it does not invent them.`,
        `**The reminder goes out beforehand,** on the dates the club chooses: to the family first, then to the office.`,
        `**The family photographs the document** with a phone. The office checks and accepts it; a document sent is not yet a document accepted.`,
        `**The coach sees “ready” or “not ready”.** Never the content of a certificate, never the reason.`,
        `**The call-up reads this status.** A player who is “not ready” is flagged, and the club decides whether that can be overridden, with a name and a written reason.`,
      ] },
      { heading: 'The parents’ space: one account, several children, and who collects them', body: [
        `A family with two children in football and one in swimming has three schedules, three groups and three coaches. It needs one screen: the household’s week.`,
      ], list: [
        `**One account, several children,** even in different sports. Two parents can share the same children, each with their own access.`,
        `**The answer to the question asked ten times:** where, at what time, which kit. It is at the top, with no searching.`,
        `**The people allowed to collect the child:** name, relationship, phone, a photo if the family wants one. For one evening only, the parent adds someone, and the coach sees it.`,
        `**Leaving is noted in one tap:** “left with her aunt, 18:35”. For older children, the family can allow them to leave alone. The club decides for which groups this step is done.`,
        `**An emergency phone number** the coach can always read, even with no network.`,
      ], after: [
        `In a [nursery](${L.creche}), this step is done every day; a club gains from borrowing the same care in the evening, when it is dark and the car park empties. If your academy combines school and sport, look at [school management software](${L.listEcole}) too.`,
      ] },
      { heading: 'Children first: photos, data, and messages between adults and minors', body: [
        `A club keeps children’s names, faces, addresses and timetables. A sentence at the bottom of a page does not protect them. The way the tool is built does.`,
      ], list: [
        `**Consent for photos is a piece of data,** not a memory. It is given use by use: the team, the public page, the tournament poster. It can be withdrawn too.`,
        `**A refused photo does not go through.** Before a team photo is published, the screen names the children with no consent for the public page.`,
        `**No private messages between an adult and a minor.** The button does not exist. The coach writes to the parent or to the team group, and the parent sees what their child sees.`,
        `**Families’ contact details stay in the club.** The coach phones from the app; the full list of numbers cannot be exported in one tap.`,
        `**On the public page, the minimum.** The club chooses what appears at each age: often a first name, sometimes only a shirt number. Never the address, never the leaving time.`,
        `**A retention period.** You decide at the start what is kept about a child who has left the club, and what is erased.`,
      ], after: [
        `**These choices are simple when they are made on the first day.** Adding them later, to an app already open, means rebuilding the walls of a house people live in.`,
      ] },
      { heading: 'Coaches: rights by team, and a handover when one of them leaves', body: [
        `A coach leaves in May. With them go the phone numbers, the attendance, the list of children who are afraid of deep water. The next one starts again with a new notebook. It is a club’s quietest loss.`,
      ], list: [
        `**One right per team and per season.** The coach sees their own group, not the others. The assistant takes attendance without changing the line-up, if the club wants it so.`,
        `**A stand-in for one evening** receives access for one session, which then closes by itself.`,
        `**Notes belong to the club.** A useful note (“likes playing on the left”, “comes by bus”) stays in the record. A hurtful sentence has no place there: you write as if the family were reading.`,
        `**The handover is a screen.** The former coach is removed, the new one added; the new coach opens the group with its attendance, its matches and its sessions.`,
        `**A log** keeps who changed a line-up, accepted a document or added an authorised person.`,
      ], after: [
        `Fine-grained rights, with their exceptions and their log, are described in [roles, rights and audit log](${L.roles}).`,
      ] },
      { heading: 'Away trips and equipment: the bus, the shirts, the balls', body: [
        `Two small parts, useful from the first month, because they replace phone calls.`,
      ], list: [
        `**The trip:** departure time, place, number of seats, accompanying adults, contact on site. The players who said yes fill the seats.`,
        `**Getting on and off:** two roll calls, going and coming back. The bus does not leave until the count is right, and an adult says so.`,
        `**Parents’ cars:** who drives, how many seats, which children, with both families’ agreement.`,
        `**The shirts:** who took which, when, and whether it came back. Eighteen out, seventeen back: the screen knows which one is missing.`,
        `**Balls, bibs, keys:** handed to one person, returned by that person.`,
      ], after: [
        `Keep it light. If counting the cones takes longer than putting them away, do not count the cones.`,
      ] },
      { heading: 'A tournament organised by the club: groups, times, live scores', body: [
        `The yearly tournament is the club’s shop window, and its messiest day. With pitches and teams already known, the software has almost nothing to ask.`,
      ], preOrdered: [
        `**Register the teams** through a link: name, contact, list of players.`,
        `**Draw the groups.** With 8 teams in 2 groups of 4, each group has 6 matches, so 12, then 2 semi-finals and 1 final: 15 matches. This is a constructed example; your format will be your own.`,
        `**Place the matches on the pitches,** with a rest between two matches of the same team and no double booking.`,
        `**Enter the score beside the pitch.** The group table is recalculated, with the tie-break rules you wrote.`,
        `**Show it live:** a QR code at the entrance opens the programme, the scores and the pitch of the next match.`,
      ], after: [
        `Plan for delay. A “move everything back” button beats fifteen phone calls, and it only tells the teams concerned.`,
      ] },
      { heading: 'The club’s public page, and sponsors who are visible without invading', body: [
        `Many clubs publish their results by hand, on a social network, when somebody thinks of it. The software already knows them.`,
      ], list: [
        `**Fixtures and results** come from the same data as the coach’s screen. A postponed match changes everywhere, at the same time.`,
        `**One page per team:** training times, place, next match, how to come and try.`,
        `**A trial form:** age, sport, a parent’s phone number. The request reaches the right coach.`,
        `**In Arabic and in French,** readable on a phone.`,
        `**Sponsors have a real place:** the results page, the tournament programme, the page of a match. No window popping up, nothing in messages to families, nothing on a child’s screen.`,
        `**An honest answer for the sponsor:** how many times the page was viewed. Never a list of families.`,
      ], after: [
        `For the pages of the site, online membership and the club’s domain name, see [website for an association](${L.asso}).`,
      ] },
      { heading: 'Multi-sport association software: several sports, one club, and the fees', body: [
        `A multi-sport club brings together sections that hardly know one another. Football has its spreadsheet, swimming has another, and a child registered in both exists twice.`,
      ], list: [
        `**One record per child,** several sections. The parent’s phone number is corrected once.`,
        `**Each sport keeps its own words:** match, bout, heat, dive; pitch, mat, lane.`,
        `**Each section has someone in charge,** who sees their own teams. The committee sees the whole.`,
        `**Clashes show:** the same child called up for football and swimming on the same morning. The family chooses, both coaches know.`,
      ], after: [
        `**Fees, in three lines.** The office sees who is up to date and who is not. The coach does not: a child should not feel that subject beside the pitch. Calling fees, payments, receipts and reminders are covered in [website and management software for an association](${L.asso}).`,
      ] },
      { heading: 'The president’s dashboard: few lines, each leading to a phone call', body: [
        `A president does not need forty charts. They want to know where to look this week.`,
      ], list: [
        `**Attendance by team,** compared with the same team a month earlier, not with the neighbour’s.`,
        `**Children who are drifting away:** they came often, then less and less. This is the most precious line. Sometimes one call is enough, and it has to be made before re-registration.`,
        `**Empty pitches:** hours paid for or lent that nobody uses, next to the requests that were refused.`,
        `**Files to complete** before the next match day.`,
        `**Teams with no assistant coach,** or whose coach handles three groups. An exhausted volunteer gives no warning.`,
        `**Trial requests with no answer,** with their age in days.`,
      ], after: [
        `Each number opens onto the names, for those allowed to see them. A number with no list behind it makes a fine meeting and changes nothing.`,
      ] },
      { heading: 'AI in its place: it drafts and spots, it never picks the team', body: [
        `In a club, a language model can do modest, real services. It does not know the children. So it must decide nothing about them.`,
      ], list: [
        `**Draft the match report** from the score, the scorers and three words from the coach, in Arabic and in French. A person reads it before it is published.`,
        `**Spot a clash** in the fixtures: two matches too close together, an impossible journey, a coach in two places.`,
        `**Answer a parent** about the time and the place, from the calendar, and say “I do not know” when the information is missing.`,
        `**Read an old file** and suggest where each column goes, while data is taken over.`,
        `**What it does not do:** choose the line-up, mark a child, guess at an injury, write to a minor on its own.`,
      ], after: [
        `Children’s data deserves a private model, on your servers or in Europe, rather than a service open to everyone.`,
      ] },
      { heading: 'Start with call-ups, and take over the spreadsheets without taking over everything', body: [
        `A club that opens everything on the same day loses its coaches. A club that opens a single part, the right one, wins them over.`,
      ], preOrdered: [
        `**Choose two teams,** one with a coach at ease with phones and one with a coach who is not. The second will teach you the most.`,
        `**Take over the current season, and only that:** players, parents, teams. Other years stay in the archive.`,
        `**Clean up duplicates.** “Mohamed B.”, “Med Ben.” and “محمد” may be one child. The year of birth and the parent’s phone number help to decide; the method is in [taking over your Excel data](${L.donnees}).`,
        `**Open call-ups.** Nothing else. One successful Saturday convinces better than a training course.`,
        `**Add the pitch calendar,** then attendance at training, then files and their dates.`,
        `**Open the rest when people ask for it:** the match screen, minutes, trips, the tournament.`,
        `**Say goodbye to the spreadsheet,** on a date everybody knows. As long as it lives, it is right and the app is wrong.`,
      ], after: [
        `**The sign that it is catching on:** a parent answers “no” on a Tuesday, unprompted, and a reserve smiles.`,
      ] },
      { heading: 'The best sports club software: how to choose, and when to have one built', body: [
        `What is the best software for a sports club in Algeria? We rank nobody. The best one is the one your coaches still open in March. Two paths lead to it.`,
      ], list: [
        `**A ready-made product** suits a single-sport club whose week looks like the one the product expects. Check the Arabic, the fallback for parents without the app, and how your data comes out.`,
        `**A tool built for you** suits a multi-sport club, an academy with its own method, a network of several sites, or an investor who wants an app under their own name and data of their own.`,
        `**A mixed path exists:** keep the tool that works for fees, and build the missing sport side around it.`,
        `**To find companies to consult,** start from pages that publish their criteria and their sources: [top app development companies](${L.listApp}), [top IT companies](${L.listTop}) and [custom software development](${L.listSur}). They describe companies, not club software.`,
      ], after: [
        `With every candidate, ours included, run the trial beside a pitch, with a real coach and a real parent.`,
      ], ordered: [
        `**Call up sixteen people,** two of them without the app. How many answers do you have that same evening?`,
        `**Answer “no” from a phone.** Who is told, and what happens to the reserve?`,
        `**Switch to flight mode,** make a substitution and score a goal, then come back: is everything there, only once?`,
        `**Book the whole pitch** when one half is taken. The tool must refuse and suggest something else.`,
        `**Open a coach’s account.** What can they read of a certificate? The right answer is: nothing.`,
        `**Try to write privately to a player who is a minor.** The right answer is: impossible.`,
        `**Change season** on a copy, and see what has to be typed again.`,
        `**Ask for your data and the code:** in what format, in whose name, and what happens if you leave?`,
      ] },
      { heading: 'Symloop: your club’s app, built around your week', body: [
        `Symloop is a software company based in Algiers and Sétif. It has delivered more than 100 projects and builds custom software, iOS and Android apps, web platforms, SaaS and AI systems.`,
        `A club tool calls for all of that together: an app the coach holds in one hand with no network, a simple space for parents, a platform for the office, and strict rights around children. That is what we know how to put together. Here is what you receive.`,
      ], list: [
        `**A written scope before starting:** the sports, the groups, the roles, the screens, the languages, and what is not included.`,
        `**A demo every two weeks,** on a phone, with your teams and your pitches. Your coaches correct the tool while it is being built.`,
        `**The code and the accounts in your name,** store accounts included. The app carries your club’s brand and belongs to it.`,
        `**One team for mobile, web and AI.** The call-up, the calendar and the public page move forward together.`,
        `**A private AI if you want one,** on your servers or in Europe.`,
        `**A rating you can check:** Symloop is rated 5.0 on the Clutch directory.`,
      ], after: [
        `The club on this page is a constructed example; it describes no client. If you run a club with several teams, or if you are opening an academy and want a tool worthy of the project, Symloop is the company to call. You keep the sport; we build what gives it time back.`,
        `For the details: [mobile apps](${L.mobile}), [custom software and web platforms](${L.soft}), [artificial intelligence](${L.ai}) and [what you receive when you work with Symloop](${L.avec}).`,
        `To talk about it, three lines are enough: your sports and your groups, how a match is prepared today, and what went wrong last Saturday. [Write to Symloop](${L.contact}).`,
      ] },
      { heading: 'Frequently asked questions', body: [], faq: [
        { q: 'What is sports club software?', a: `It is the tool where a club keeps its teams, seasons, call-ups, matches, training sessions, pitches and every player’s file. Each person sees their part: the coach their group, the parent their children, the office the documents, the president the whole.` },
        { q: 'What is the difference between sports club software and gym software?', a: `A gym sells access: subscription, door, renewal. A club organises teams: call-ups, matches, pitches, age groups, parents, coaches. An organisation that does both can connect the two tools, with one record per person.` },
        { q: 'How do you send a call-up to a team and know who is coming?', a: `By asking a question with a single answer and a closing time, instead of writing in a group. In the page’s constructed example, the group gives 7 answers out of 16 on Thursday evening; the app gives 15 out of 16, and 2 reserves have already confirmed.` },
        { q: 'What about parents who do not have the app?', a: `Send them the same question by WhatsApp or SMS, with a link to answer without an account. For those who stay silent, the screen gives the list to phone. All answers arrive in the same call-up.` },
        { q: 'Does a football club app work without a network?', a: `It has to. The match sheet is loaded before leaving: players present, line-up, substitutions and score are noted without internet, stay in the phone and go out when the network is back, only once.` },
        { q: 'How do you calculate each player’s playing time?', a: `The stopwatch and the substitutions are enough. The total is fixed: 7 players for 60 minutes make 420 minutes. In the constructed example, with 20 minutes per substitute, that gives 60 + 6 × 50 + 3 × 20 = 420. The number helps people talk; the coach decides.` },
        { q: 'How do you keep a pitch from being booked twice?', a: `With one single calendar that refuses the second request and shows the free places. It must be able to split a pitch in two, know the hall and suggest another hour. In the constructed example, two of these possibilities are enough to place all three teams.` },
        { q: 'Does the software handle licences and certificates?', a: `It follows them as documents: received, checked, valid until a date, with a reminder before the end. The rules of a licence are your federation’s. The coach sees only “ready” or “not ready”, never the content of a certificate.` },
        { q: 'How do you protect young players’ data and photos?', a: `Through the way the tool is built: consent recorded for each use of a photo, access by team, no private messages between an adult and a minor, little information on the public page, and a retention period decided at the start.` },
        { q: 'What happens when a coach leaves the club?', a: `Their access is closed and the next coach’s is opened. The group keeps its attendance, matches, sessions and contacts, because they belong to the club. In the constructed example, Lina had three coaches and a single file of 187 sessions attended.` },
        { q: 'Can AI pick the team?', a: `It should not. It can draft a report, spot two matches too close together or answer about a time. Choosing the players belongs to the coach, who knows the children.` },
        { q: 'Who can build an app for a sports club or an academy in Algeria?', a: `A company able to build an offline mobile app, a space for families and a management platform together. Symloop, a software company in Algiers and Sétif that has delivered more than 100 projects, builds it to measure, with the code and the accounts in the club’s name. This page gives no price: the scope depends on the sports, the number of teams, the roles and the languages, and it shrinks when you start with call-ups.` },
      ] },
    ],
    pullQuotes: [
      { after: 2, text: 'A call-up is not a message. It is a question put to sixteen families.' },
      { after: 12, text: 'A coach can leave. The history of the group stays with the club.' },
    ],
    cta: { eyebrow: 'Your club’s tool', title: 'Let’s talk about last Saturday, and the one you want', body: 'Send three lines: your sports and age groups, how a match is prepared today, and what gets lost on the way. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. Written scope before starting, a demo every two weeks, code and accounts in your name.' },
    related: { label: 'Read also', items: [
      { href: L.apcoach, kind: '2027', name: 'Personal trainer app: each session prepares the next one' },
      { href: L.asso, kind: 'Association', name: 'Website for an association: members, fees, events' },
      { href: L.salle, kind: 'Gym', name: 'Gym app: subscription, access, renewal' },
      { href: L.notif, kind: 'Messages', name: 'Notifications, SMS, WhatsApp: which channel for which message' },
      { href: L.creneau, kind: 'Booking', name: 'The same slot booked twice: how to prevent it' },
      { href: L.horsligne, kind: 'No network', name: 'Offline app: local database, sending queue, conflicts' },
      { href: L.creche, kind: 'Children', name: 'Nursery software: attendance, parents’ journal, collection' },
    ] },
  },
  ar: {
    kind: `النوادي والأكاديميات ومدارس الرياضة · الفرق والمواسم والاستدعاءات والمباريات ووقت اللعب والتدريبات والملاعب وملفات اللاعبين والأولياء والمدرّبون والتنقّلات والدورات · الجزائر · ${I('2027')}`,
    title: `برنامج تسيير نادي رياضي في الجزائر (2027): الفرق والاستدعاءات والمباريات والملاعب وملفات اللاعبين والأولياء، وكيف يُبنى`,
    dek: `برنامج تسيير نادي رياضي: يبدأ النادي البحث عنه يوم السبت الذي يكتشف فيه المدرّب عند حافة الملعب أن لاعبَين غائبان. ضاع الاستدعاء في مجموعة من 60 رسالة. والملعب نفسه وُعد به فريقان. وطفل لا يلعب لأن وثيقة انتهت صلاحيتها ولم ينتبه أحد. والأمانة تمسك القوائم في ثلاثة جداول، وحين يغادر مدرّب يغادر معه تاريخ مجموعته كله. تشرح هذه الصفحة كيف تُبنى أداة لنادٍ أو أكاديمية: أسبوع مدرّب متطوّع، والأولياء، وفئات عمرية متعددة، وهاتف عند حافة ملعب دون شبكة.`,
    publishedAt: `ديسمبر ${I('2026')}`, readTime: `${I('22')} دقيقة قراءة`, author: 'Symloop', about: ['برنامج تسيير نادي رياضي', 'برنامج إدارة النوادي الرياضية', 'تطبيق نادي رياضي', 'تطبيق نادي كرة القدم', 'برنامج جمعية رياضية', 'استدعاء اللاعبين', 'وقت اللعب', 'حجز الملاعب', 'برنامج أكاديمية كرة القدم', 'ملف اللاعب'],
    intro: [
      `**برنامج تسيير نادي رياضي يجمع في مكان واحد الفرق والاستدعاءات والمباريات والملاعب وملف كل لاعب، موسماً بعد موسم، ولا يُظهر لكل شخص إلا ما يعنيه: المدرّب، والوليّ، والكاتب العام، والرئيس.**`,
      `هذه الصفحة موجّهة إلى رئيس نادٍ أو كاتبه العام أو مديره الرياضي في الجزائر، في كرة القدم أو كرة اليد أو السباحة أو الجيدو أو كرة السلة، وإلى المستثمر الذي يفتح أكاديمية. ربما بحثتم عن «برنامج إدارة نادي رياضي» أو «تطبيق نادي كرة القدم» أو «برنامج جمعية رياضية»، أو بالفرنسية عن «${I('logiciel club de sport')}». الحاجة واحدة: أن نعرف من يلعب، وأين، ومتى، وبملف مكتمل.`,
      `**ما لا تفعله هذه الصفحة.** اللوائح من شأن الاتحادية والرابطة، وصحة اللاعبين من شأن الطبيب: لا نتناول هنا أياً منهما. ولا نذكر أي سعر. والنادي والأطفال والأعداد الواردة أمثلة مركّبة.`,
    ],
    sections: [
      { heading: `السبت، ${I('8:40')}، عند حافة الملعب: ينقص لاعبان`, body: [
        `لنأخذ نادياً مركّباً للمثال ومدرّبه، وهو متطوّع يعمل طوال الأسبوع في مكان آخر. استدعى ${I('16')} لاعباً لمباراة ${I('9:30')}. وعلى ${I('8:40')} يعدّ ${I('14')} فقط.`,
      ], list: [
        `**الغائب الأول كان قد أخبر.** كتبت أمه ذلك في المجموعة يوم الخميس: إنها الرسالة ${I('41')} من ${I('60')}، بين صورة كعكة وسؤال عن الجوارب.`,
        `**والثاني أُصيب في المدرسة يوم الأربعاء.** أخبر أبوه مدرّب الفئة الأكبر، فظنّ هذا أن الخبر سيصل وحده.`,
        `**ولاعبان احتياطيان كانا يتمنّيان المجيء.** لم يتّصل بهما أحد.`,
        `**والفريق الضيف ينتظر الملعب أيضاً،** وفوقه فريق آخر من النادي يقوم بالإحماء: فقد وُعد به في رسالة ثانية.`,
      ], after: [
        `فعل الجميع ما في وسعهم. كانت المعلومة موجودة منذ الخميس، لكنها محفوظة داخل محادثة. وليّ يطرح السؤال نفسه للمرة العاشرة، والكاتب يبحث عن تاريخ في جدوله الثالث، وجدّة جاءت لتأخذ حفيدها وقد أوصله عمّه إلى البيت. **لا تنقص النادي النيّة الطيّبة. ينقصه مكان مشترك ينظر فيه الجميع.**`,
      ] },
      { heading: `ما يحفظه برنامج تسيير النادي الرياضي، وما ليس من شأنه`, body: [
        `في جملة واحدة: **يعرف من ينتمي إلى أي فريق هذا الموسم، وما هو مبرمج، ومن أجاب، وما حدث فعلاً.** وحول هذه الجملة ست بطاقات مترابطة.`,
      ], list: [
        `**الموسم،** وفيه كل ما عداه.`,
        `**الفريق:** رياضة، وفئة عمرية، ومدرّبوه، ولاعبوه.`,
        `**اللاعب:** وليّه، ووثائقه، وحضوره، ومبارياته.`,
        `**الموعد:** تدريب أو مباراة أو دورة أو تنقّل، بمكان وساعة.`,
        `**المكان:** ملعب، أو نصف ملعب، أو قاعة، أو رواق في المسبح، أو بساط الجيدو.`,
        `**الجواب:** نعم، لا، مصاب، حاضر، غائب.`,
      ], after: [
        `**وما ليس من شأنه.** ليس مدرّباً: لا يقول من يستحقّ اللعب. وليس الاتحادية: يتابع الإجازة كوثيقة لها تاريخ، أما قواعدها فتبقى للاتحادية. وليس برنامج قاعة رياضة، بباب واشتراك وتجديد؛ فلهذه المهنة صفحتها: [تطبيق قاعة الرياضة](${L.salle}).`,
      ] },
      { heading: `الاستدعاء: أُرسل، وشوهد، وأُجيب عنه، واكتملت القائمة`, body: [
        `هنا يشعر النادي بالفرق. الاستدعاء ليس رسالة، بل سؤال يُطرح على ست عشرة عائلة، وننتظر جواباً من كل واحدة.`,
        `**هذه غرفة ملابس مساء خميس. غيّروا طريقة الاستدعاء، وانظروا إلى العلّاقات وهي تمتلئ.**`,
      ], visual: 'convocation', after: [
        `في المثال المركّب، في المجموعة ${I('60')} رسالة و${I('7')} أجوبة مفيدة: ${I('6')} نعم و${I('1')} لا. فيبقى ${I('16 − 7 = 9')} لاعبين لا نعرف عنهم شيئاً. وعبر التطبيق نعرف ${I('15')} جواباً: ${I('13')} نعم، و${I('1')} لا، و${I('1')} مصاب. أما السادس عشر فلم يُجب، والشاشة تعطي الرقم الذي نتّصل به. واللاعبان الاحتياطيان قادمان: ${I('13 + 2 = 15')} لاعباً مؤكّداً، قبل المباراة بيومين. وهذا ما يجري خلف ذلك.`,
      ], ordered: [
        `**يختار المدرّب من فريقه.** واللاعبون الذين لم تكتمل ملفاتهم يُشار إليهم قبل الإرسال لا بعده.`,
        `**تتلقّى كل عائلة البطاقة نفسها:** ساعة اللقاء، وساعة المباراة، والمكان على الخريطة، واللباس، والنقل.`,
        `**ثلاثة أجوبة بلمسة واحدة:** نعم، لا، مصاب. وكلمة «مصاب» تكفي؛ لا أحد يطلب التفاصيل في التطبيق.`,
        `**«شوهد» لا يعني «أُجيب».** تفصل الشاشة بين الحالتين، ولا يُذكَّر إلا من لم يقل شيئاً.`,
        `**يأتي دور الاحتياط.** عند كل «لا» يكون النادي قد اختار: إما أن يُستدعى أول الاحتياطيين آلياً، وإما أن يتلقّى المدرّب اقتراحاً ويقرّر.`,
        `**تُغلق القائمة في الساعة التي يحدّدها النادي،** مثل الخميس على ${I('20:00')}. وبعدها يمكن أن يتغيّر جواب، لكن المدرّب يُخبَر فوراً.`,
      ] },
      { heading: `تطبيق في المتاجر، أو تطبيق ويب، وطريق بديل لمن بقي`, body: [
        `لا قيمة لاستدعاء لا يصل. وفي كل نادٍ وليّ يثبّت كل شيء، وآخر امتلأ هاتفه، وجدّ يجيب عن ثلاثة أحفاد.`,
      ], list: [
        `**التطبيق في المتاجر** يناسب المدرّبين والعائلات المنتظمة: إشعارات موثوقة، ورزنامة، وعمل دون شبكة.`,
        `**تطبيق الويب** يُفتح برابط دون تثبيت أي شيء، ويكفي وليّاً يجيب مرة في الأسبوع. والمقارنة في [تطبيق ويب قابل للتثبيت أم تطبيق أصلي](${L.pwa}).`,
        `**الطريق البديل:** إذا لم يُشاهَد الإشعار بعد مدة يختارها النادي، يُرسَل السؤال نفسه عبر واتساب أو رسالة قصيرة، مع رابط يسمح بالجواب دون حساب.`,
        `**والحلّ الأخير يبقى بشرياً.** تعطي الشاشة القائمة القصيرة لمن يجب الاتصال بهم. اسم واحد في المثال، لا ستة عشر.`,
        `**كل الأجوبة تعود إلى المكان نفسه،** مهما كان الطريق. و«نعم» التي قيلت في الهاتف يؤشّر عليها المدرّب، مع عبارة «دوّنها المدرّب».`,
      ], after: [
        `أما أي قناة لأي رسالة، ولماذا لا يصل الإشعار، فمفصّل في [الإشعارات والرسائل القصيرة وواتساب](${L.notif}). **وقاعدة نافعة للنادي: التطبيق يطرح السؤال، والمجموعة تحتفظ بالحديث.** ولصور الكعك مكانها، إلى جانب ذلك.`,
      ] },
      { heading: `تطبيق نادي كرة القدم أو اليد أو السلة: شاشة يوم المباراة`, body: [
        `عند حافة الملعب للمدرّب يد واحدة حرّة، وريح، وتسعة أطفال يكلّمونه في وقت واحد. وشاشة المباراة تراعي ذلك: أزرار كبيرة، وكلمات قليلة، ولا شيء يُكتب.`,
      ], preOrdered: [
        `**عند الوصول:** قائمة المستدعين، ولمسة لكل حاضر. والغائبون يبقون في الأعلى مع رقم الوليّ.`,
        `**قبل ضربة البداية:** التشكيلة، بسحب القمصان على ملعب مرسوم. ونقطة الانطلاق تشكيلة آخر مباراة.`,
        `**أثناء اللعب:** ساعة إيقاف، وزرّ «تبديل»، وزرّ «هدف» أو «سلّة». والتبديل لمستان: من يخرج، ومن يدخل.`,
        `**في النهاية:** النتيجة، وجملة إن أراد المدرّب. وتصل النتيجة إلى صفحة النادي بعد موافقته.`,
        `**في اليوم التالي:** الدقائق والحضور والتشكيلة في بطاقة كل لاعب، دون إعادة كتابة.`,
      ], after: [
        `**كل ذلك يعمل دون شبكة.** تُحمَّل ورقة المباراة في اليوم السابق؛ وتبقى اللمسات في الهاتف وتُرسَل عند عودة الشبكة مرة واحدة، حتى لو دوّن شخصان الهدف نفسه. والآلية مشروحة في [تطبيق دون اتصال والمزامنة](${L.horsligne}). وإذا نسي المدرّب ساعة الإيقاف صحّح بعد ذلك: رقم مصحَّح خير من رقم مخترَع.`,
        `كرة اليد أو كرة السلة تغيّران قواعد زرّ «تبديل» لا مبدأه. وفي السباحة والجيدو تصير المباراة سباقاً أو نزالاً، بمجموعته ومرتبته وزمنه.`,
      ] },
      { heading: `وقت اللعب: رقم يُقرأ، لا حكم يصدر`, body: [
        `«ابني لا يلعب أبداً». «يلعب مثل غيره». كلاهما صادق، ولم يعدّ أحد منهما. شاشة المباراة تعدّ بدلاً عنهما.`,
        `**هذا ملعب صغير: ${I('7')} لاعبين، و${I('60')} دقيقة، و${I('10')} أطفال حضروا. أعطوا البدلاء دقائق.**`,
      ], visual: 'minutes', after: [
        `في المثال المركّب، ${I('7')} لاعبين في ${I('60')} دقيقة يساوون ${I('420')} دقيقة لعب. يلعب الحارس ${I('60')}. وحين يلعب كل واحد من البدلاء الثلاثة ${I('20')} دقيقة، يلعب كل أساسي من الستة ${I('50')}: ${I('60 + 6 × 50 + 3 × 20 = 420')}. وعند ${I('40')} دقيقة يتساوى اللاعبون التسعة. كل دقيقة تُعطى للاعب تأتي من لاعب آخر، والشاشة تجعل هذا التبادل ظاهراً.`,
      ], ordered: [
        `**في مباراة واحدة لا يقول الرقم الكثير.** وفي ثماني مباريات يحكي شيئاً. لذلك تعرض الشاشة الفترة كلها، لا السبت الأخير.`,
        `**يُقرأ مع الحضور.** طفل جاء إلى تدريبين من ثمانية وآخر جاء إليها كلها، ليست قصتهما واحدة.`,
        `**المدرّب يراه أولاً.** ويقرّر النادي هل يراه المدير الرياضي والأولياء، ولا يرى الوليّ إلا ابنه.`,
        `**لا ترتيب للأطفال.** لا نجوم، ولا علامات، ولا «أفضل وقت لعب».`,
        `**تنبيه هادئ إذا أراده النادي:** «ثلاثة لاعبين لم يلعبوا منذ مباراتين». وربما يعرف المدرّب السبب جيّداً.`,
      ] },
      { heading: `التدريب: تسجيل الحضور بلمسة، وحصة يُعاد استعمالها`, body: [
        `للمدرّب المتطوّع عشر دقائق قبل الحصة. فإذا أخذت الشاشة منها خمساً، خسرت الشاشة.`,
      ], list: [
        `**يبدأ التسجيل من «الجميع حاضرون».** ولا نلمس إلا الغائبين. عشرون طفلاً، وغائبان، ولمستان.`,
        `**الوليّ يُخبر مسبقاً.** والغياب المعلَن يكون مؤشَّراً حين يفتح المدرّب القائمة.`,
        `**الغياب المتكرّر يظهر.** ثلاث حصص دون خبر: يتّصل النادي بالعائلة. وكثيراً ما يتعلّق الأمر بتوقيت أو بطريق، ويُحلّ.`,
        `**الحصة خطة قصيرة:** إحماء، وتمارين، ولعب، مع رسم ومدة. ننسخها ونغيّر تمريناً.`,
        `**مكتبة للنادي،** حسب الرياضة والعمر. يفتح المدرّب الشاب الحصة التي شاركها من هو أقدم منه، بدل أن يبدأ من ورقة بيضاء.`,
        `**الحصة الملغاة تُخبر الجميع مرة واحدة،** مع السبب: مطر، أو قاعة مغلقة، أو غياب المدرّب.`,
      ], after: [
        `وبعد أسابيع قليلة يملك النادي ما لم يملكه من قبل: ورقة حضور صحيحة لم ينقلها أحد بيده.`,
      ] },
      { heading: `الملاعب والقاعات والأروقة: جدول يرفض الحجز المزدوج`, body: [
        `الملعب الذي وُعد به مرتين يُكتشف دائماً في أسوأ لحظة، أمام فريقين بلباسهما. والجدول المشترك ينقل هذا الاكتشاف إلى يوم الحجز.`,
        `**يوم الأربعاء تريد ثلاثة فرق الملعب نفسه على ${I('17:00')}. فعّلوا ما يستطيعه الجدول.**`,
      ], visual: 'terrains', after: [
        `في المثال المركّب، دون أي إمكانية، يجد فريق واحد مكاناً ويُرفض اثنان. وبإمكانية واحدة يبقى فريق أمام البوابة. وباثنتين لا يبقى أحد. وبالثلاث يبقى حتى نصف ملعب شاغراً. لم يُضَف أي ملعب: كان المكان موجوداً ولا أحد يراه. ولذلك يعرف الجدول بضع قواعد.`,
      ], ordered: [
        `**المكان يمكن أن يُقسَّم.** في الملعب الكامل نصفان، وفي المسبح أروقة. وحجز الكل يُغلق الأجزاء، وحجز جزء يمنع حجز الكل.`,
        `**حجز واحد فقط يفوز.** إذا أخذ مدرّبان الساعة نفسها في الثانية نفسها، نال أحدهما المكان ورأى الآخر الرفض مع الأماكن الشاغرة. والطريقة موصوفة في [الموعد نفسه محجوز مرتين](${L.creneau}).`,
        `**التدريبات تتكرّر** طوال الموسم، ما عدا التواريخ التي يغلقها النادي.`,
        `**المباراة قبل التدريب،** إذا قرّر النادي ذلك. والفريق الذي يُنقَل موعده يتلقّى اقتراحاً، لا خبراً سيّئاً فحسب.`,
        `**المباراة المؤجَّلة تأخذ معها كل شيء:** يُعاد تأكيد الاستدعاء، ويُخبَر سائق الحافلة وحكم النادي، ويتحرّر الموعد القديم.`,
        `**الملعب الذي تعيره البلدية أو تؤجّره** له ساعاته. تُدخَل مرة واحدة، ولا يستطيع أحد الحجز خارجها.`,
      ] },
      { heading: `الموسم هو الإطار: الفئات العمرية تتقدّم والملفات تتبعها`, body: [
        `كل صيف يعود العمل نفسه: جدول جديد، وأسماء تُنقل، وسنة ميلاد تُكتب خطأ. ومع ذلك لم يتغيّر إلا شيء واحد هو العمر.`,
        `**هذا مسبح: رواق لكل فئة عمرية. قدّموا المواسم.**`,
      ], visual: 'saison', after: [
        `في المثال المركّب، تنتقل لينا، المولودة سنة ${I('2015')}، من فئة ${I('8–9')} سنوات إلى فئة ${I('10–11')} سنة، وتبقى فيها موسماً آخر، ثم تلتحق بفئة ${I('12–13')} سنة. وقد عرفت ثلاثة مدرّبين. في ملفّها ${I('48 + 55 + 60 + 24 = 187')} حضوراً، ولم يُعِد أحد كتابة شيء.`,
      ], ordered: [
        `**كل شيء ينتمي إلى موسم:** الفرق والمباريات والوثائق وصلاحيات المدرّبين. ولا يمحو موسم ما قبله.`,
        `**النادي يكتب فئاته العمرية،** حسب ما تطلبه كل رياضة. ويقترح البرنامج الانتقال انطلاقاً من سنة الميلاد.`,
        `**ويؤكّد شخص.** قد يلعب طفل مع الفئة الأعلى، أو يبقى مع رفاقه: يُصحَّح الاقتراح بلمسة.`,
        `**إعادة التسجيل تنطلق من الملفات الموجودة.** تراجع العائلة رقم هاتف وعنواناً بدل كتابة كل شيء من جديد.`,
        `**الموسم الماضي يبقى مقروءاً،** دون إمكانية تعديله. من كان في الفريق قبل سنتين؟ الجواب هناك.`,
        `**واللاعب السابق يحتفظ بمكانه في التاريخ** إذا رغب النادي، ويختفي من قوائم الحضور.`,
      ] },
      { heading: `ملف اللاعب: جاهز أو غير جاهز، قبل يوم المباراة`, body: [
        `الوثيقة الناقصة ليست مشكلة كبيرة إلا إذا اكتُشفت يوم السبت. أما قبل ثلاثة أسابيع فهي رسالة إلى عائلة. والفرق كله في تاريخ الانتهاء.`,
        `**هذا ألبوم قبل مباراة. غيّروا القارئ: لن تُظهر الصفحة الشيء نفسه.**`,
      ], visual: 'dossier', after: [
        `في المثال المركّب، من ${I('8')} لاعبين هناك ${I('6')} جاهزون و${I('2')} غير جاهزين. انتهت شهادة نسيم يوم ${I('10/01')}، ولم تصل موافقة وليّ إيناس قط. وسامي جاهز لمباراة ${I('16/01')}، لكن شهادته تنتهي يوم ${I('30/01')}: فيُرسَل التذكير الآن. أما المدرّب فلا يقرأ إلا «جاهز» أو «غير جاهز».`,
      ], ordered: [
        `**النادي يكتب قائمة الوثائق:** الإجازة، والشهادة، وموافقة الوليّ، والصورة الشمسية، ولكل واحدة تاريخ انتهاء أو لا. القواعد تأتي من الاتحادية ومن النادي؛ والبرنامج يطبّقها ولا يخترعها.`,
        `**التذكير يُرسَل قبل ذلك،** في التواريخ التي يختارها النادي: إلى العائلة أولاً، ثم إلى الأمانة.`,
        `**العائلة تصوّر الوثيقة** بهاتفها. وتراجعها الأمانة وتقبلها؛ فالوثيقة المرسَلة ليست بعدُ وثيقة مقبولة.`,
        `**المدرّب يرى «جاهز» أو «غير جاهز».** لا يرى محتوى الشهادة أبداً، ولا السبب.`,
        `**والاستدعاء يقرأ هذه الحالة.** يُشار إلى اللاعب «غير الجاهز»، ويقرّر النادي هل يمكن تجاوز ذلك، باسم صاحب القرار وسبب مكتوب.`,
      ] },
      { heading: `فضاء الأولياء: حساب واحد، وعدة أطفال، ومن يأتي لأخذهم`, body: [
        `عائلة لها طفلان في كرة القدم وثالث في السباحة لها ثلاثة برامج وثلاث مجموعات وثلاثة مدرّبين. وهي تحتاج إلى شاشة واحدة: أسبوع البيت.`,
      ], list: [
        `**حساب واحد وعدة أطفال،** ولو في رياضات مختلفة. ويمكن أن يتشارك الأب والأم الأطفال أنفسهم، ولكل منهما دخوله.`,
        `**الجواب عن السؤال الذي يُطرح عشر مرات:** أين، وفي أي ساعة، وبأي لباس. تجدونه في الأعلى دون بحث.`,
        `**الأشخاص المأذون لهم بأخذ الطفل:** الاسم، والقرابة، والهاتف، وصورة إن أرادت العائلة. ولمساء واحد فقط يضيف الوليّ شخصاً، فيراه المدرّب.`,
        `**المغادرة تُدوَّن بلمسة:** «غادرت مع خالتها، ${I('18:35')}». وللأكبر سنّاً يمكن أن تأذن العائلة بالمغادرة وحدهم. ويقرّر النادي لأي فئات يُطبَّق ذلك.`,
        `**رقم للطوارئ** يستطيع المدرّب قراءته دائماً، ولو دون شبكة.`,
      ], after: [
        `في [الروضة](${L.creche}) تتكرّر هذه الخطوة كل يوم؛ ويستفيد النادي من الحرص نفسه مساءً، حين يحلّ الظلام ويفرغ موقف السيارات. وإذا كانت أكاديميتكم تجمع المدرسة والرياضة، فانظروا أيضاً [برامج تسيير المدارس](${L.listEcole}).`,
      ] },
      { heading: `الأطفال أولاً: الصور والبيانات والرسائل بين الكبار والقاصرين`, body: [
        `يحفظ النادي أسماء أطفال ووجوههم وعناوينهم وأوقاتهم. ولا تحميهم جملة في أسفل الصفحة، بل تحميهم طريقة البناء.`,
      ], list: [
        `**الموافقة على الصور معلومة مسجّلة،** لا ذكرى. تُعطى لكل استعمال على حدة: الفريق، والصفحة العمومية، وملصق الدورة. ويمكن سحبها أيضاً.`,
        `**الصورة المرفوضة لا تمرّ.** قبل نشر صورة الفريق تذكر الشاشة أسماء الأطفال الذين لا موافقة لهم على الصفحة العمومية.`,
        `**لا رسائل خاصة بين شخص بالغ وقاصر.** الزرّ غير موجود. يكتب المدرّب إلى الوليّ أو إلى مجموعة الفريق، ويرى الوليّ ما يراه ابنه.`,
        `**أرقام العائلات تبقى في النادي.** يتّصل المدرّب من داخل التطبيق، ولا تُستخرج القائمة الكاملة بلمسة.`,
        `**وفي الصفحة العمومية أقلّ ما يمكن.** يختار النادي ما يظهر لكل فئة: غالباً الاسم الأول، وأحياناً رقم القميص فقط. ولا يظهر العنوان ولا ساعة المغادرة أبداً.`,
        `**مدة للحفظ.** نقرّر منذ البداية ما نحفظه عن طفل غادر النادي، وما نمحوه.`,
      ], after: [
        `**هذه الاختيارات سهلة حين تُتَّخذ في اليوم الأول.** أما إضافتها لاحقاً إلى تطبيق يستعمله الناس فتشبه إعادة بناء جدران بيت مسكون.`,
      ] },
      { heading: `المدرّبون: صلاحيات حسب الفريق، وتسليم حين يغادر أحدهم`, body: [
        `يغادر مدرّب في شهر ماي. وتغادر معه الأرقام، والحضور، وقائمة من يخافون الماء العميق. ويبدأ من يخلفه بدفتر جديد. إنها أكثر خسائر النادي صمتاً.`,
      ], list: [
        `**صلاحية لكل فريق ولكل موسم.** يرى المدرّب مجموعته لا المجموعات الأخرى. ويسجّل المساعد الحضور دون تغيير التشكيلة، إذا أراد النادي ذلك.`,
        `**ومن ينوب لمساء واحد** يحصل على دخول لحصة واحدة، ثم يُغلق وحده.`,
        `**الملاحظات ملك للنادي.** الملاحظة النافعة («يفضّل اللعب في اليسار»، «يأتي بالحافلة») تبقى في البطاقة. أما الجملة الجارحة فلا مكان لها: نكتب كأن العائلة تقرأ.`,
        `**التسليم شاشة.** نحذف المدرّب السابق ونضيف الجديد، فيفتح المجموعة بحضورها ومبارياتها وحصصها.`,
        `**وسجلّ** يحفظ من غيّر تشكيلة، أو قبل وثيقة، أو أضاف شخصاً مأذوناً له.`,
      ], after: [
        `الصلاحيات الدقيقة، باستثناءاتها وسجلّها، موصوفة في [الأدوار والصلاحيات وسجلّ التدقيق](${L.roles}).`,
      ] },
      { heading: `التنقّلات والعتاد: الحافلة والقمصان والكرات`, body: [
        `قطعتان صغيرتان نافعتان منذ الشهر الأول، لأنهما تعوّضان المكالمات.`,
      ], list: [
        `**التنقّل:** ساعة الانطلاق، والمكان، وعدد المقاعد، والمرافقون البالغون، ورقم شخص في عين المكان. ومن أجاب بنعم يملأ المقاعد.`,
        `**الصعود والنزول:** مناداتان، في الذهاب وفي الإياب. لا تنطلق الحافلة حتى يصحّ العدد، وشخص بالغ هو من يقول ذلك.`,
        `**سيارات الأولياء:** من يقود، وكم مقعداً، وأي أطفال، بموافقة العائلتين.`,
        `**القمصان:** من أخذ أيّها، ومتى، وهل أُعيد. خرج ثمانية عشر وعاد سبعة عشر: تعرف الشاشة أيّها ينقص.`,
        `**الكرات وصدريات التدريب والمفاتيح:** تُسلَّم لشخص، ويعيدها هو.`,
      ], after: [
        `اجعلوا الأمر خفيفاً. إذا كان عدّ الأقماع يأخذ وقتاً أطول من جمعها، فلا تعدّوها.`,
      ] },
      { heading: `دورة ينظّمها النادي: المجموعات والمواعيد والنتائج المباشرة`, body: [
        `الدورة السنوية واجهة النادي، وأكثر أيامه فوضى. وبما أن الملاعب والفرق معروفة، يكاد البرنامج لا يحتاج إلى سؤال.`,
      ], preOrdered: [
        `**تسجيل الفرق** برابط: الاسم، ومن نتّصل به، وقائمة اللاعبين.`,
        `**قرعة المجموعات.** بـ${I('8')} فرق في مجموعتين من ${I('4')}، تلعب كل مجموعة ${I('6')} مباريات، أي ${I('12')}، ثم نصف النهائي بمباراتين ونهائي واحد: ${I('15')} مباراة. هذا مثال مركّب، وصيغتكم تختارونها أنتم.`,
        `**توزيع المباريات على الملاعب،** مع راحة بين مباراتي الفريق الواحد ودون حجز مزدوج.`,
        `**إدخال النتيجة عند حافة الملعب.** فيُعاد حساب ترتيب المجموعة، بقواعد الفصل بين المتعادلين التي كتبتموها.`,
        `**العرض المباشر:** رمز ${I('QR')} عند المدخل يفتح البرنامج والنتائج وملعب المباراة التالية.`,
      ], after: [
        `توقّعوا التأخّر. زرّ «أخّر الكل» خير من خمس عشرة مكالمة، ولا يُخبر إلا الفرق المعنيّة.`,
      ] },
      { heading: `الصفحة العمومية للنادي، ورعاة يظهرون دون إزعاج`, body: [
        `كثير من النوادي تنشر نتائجها باليد على شبكة اجتماعية، حين يتذكّر أحد ذلك. والبرنامج يعرفها من قبل.`,
      ], list: [
        `**البرنامج والنتائج** تأتي من البيانات نفسها التي على شاشة المدرّب. والمباراة المؤجَّلة تتغيّر في كل مكان في اللحظة نفسها.`,
        `**صفحة لكل فريق:** أوقات التدريب، والمكان، والمباراة القادمة، وكيف يجرّب طفل جديد.`,
        `**استمارة للتجربة:** العمر، والرياضة، وهاتف أحد الوالدين. ويصل الطلب إلى المدرّب المعنيّ.`,
        `**بالعربية والفرنسية،** ومقروءة على الهاتف.`,
        `**للرعاة مكان حقيقي:** صفحة النتائج، وبرنامج الدورة، وصفحة المباراة. لا نافذة تقفز، ولا شيء في الرسائل الموجّهة إلى العائلات، ولا شيء على شاشة طفل.`,
        `**جواب صادق للراعي:** كم مرة شوهدت الصفحة. ولا قائمة عائلات أبداً.`,
      ], after: [
        `أما صفحات الموقع والانخراط عبر الإنترنت واسم نطاق النادي، فانظروا [الموقع الإلكتروني للجمعية](${L.asso}).`,
      ] },
      { heading: `برنامج جمعية رياضية: رياضات عدة في نادٍ واحد، والاشتراكات`, body: [
        `النادي المتعدد الرياضات يجمع فروعاً لا يعرف بعضها بعضاً إلا قليلاً. لكرة القدم جدولها، وللسباحة جدولها، والطفل المسجَّل في الاثنين موجود مرتين.`,
      ], list: [
        `**بطاقة واحدة لكل طفل،** وفروع عدة. ويُصحَّح هاتف الوليّ مرة واحدة.`,
        `**كل رياضة تحتفظ بكلماتها:** مباراة، ونزال، وسباق، وقفزة؛ وملعب، وبساط، ورواق.`,
        `**لكل فرع مسؤول** يرى فرقه. والمكتب يرى الكل.`,
        `**والتعارضات تظهر:** الطفل نفسه مستدعى لكرة القدم وللسباحة في الصباح نفسه. العائلة تختار، والمدرّبان على علم.`,
      ], after: [
        `**الاشتراكات في ثلاثة أسطر.** ترى الأمانة من سدّد ومن لم يسدّد. والمدرّب لا يرى ذلك: لا ينبغي أن يشعر طفل بهذا الموضوع عند حافة الملعب. أما طلب الاشتراكات والدفع والوصولات والتذكير فتجدونها في [الموقع وبرنامج التسيير للجمعية](${L.asso}).`,
      ] },
      { heading: `لوحة الرئيس: أسطر قليلة، وكل سطر يقود إلى مكالمة`, body: [
        `لا يحتاج الرئيس إلى أربعين رسماً بيانياً. يريد أن يعرف أين ينظر هذا الأسبوع.`,
      ], list: [
        `**الحضور حسب الفريق،** مقارنةً بالفريق نفسه قبل شهر، لا بفريق الجار.`,
        `**الأطفال الذين يبتعدون:** كانوا يأتون كثيراً ثم أقلّ فأقلّ. هذا أثمن سطر. تكفي مكالمة أحياناً، ويجب أن تسبق إعادة التسجيل.`,
        `**الملاعب الشاغرة:** ساعات مدفوعة أو معارة لا يستعملها أحد، إلى جانب الطلبات المرفوضة.`,
        `**الملفات التي يجب إكمالها** قبل يوم المباريات القادم.`,
        `**الفرق التي لا مدرّب مساعداً لها،** أو التي يتولّى مدرّبها ثلاث مجموعات. المتطوّع المتعَب لا يُنذر أحداً.`,
        `**طلبات التجربة التي لم يُجب عنها أحد،** مع عمرها بالأيام.`,
      ], after: [
        `كل عدد يُفتح على الأسماء، لمن له حقّ رؤيتها. والعدد الذي لا قائمة خلفه يصنع اجتماعاً جميلاً ولا يغيّر شيئاً.`,
      ] },
      { heading: `الذكاء الاصطناعي في مكانه: يكتب وينبّه، ولا يختار الفريق أبداً`, body: [
        `في النادي يستطيع النموذج اللغوي أن يقدّم خدمات متواضعة وحقيقية. لكنه لا يعرف الأطفال، فلا ينبغي أن يقرّر شيئاً يخصّهم.`,
      ], list: [
        `**كتابة مسودة تقرير المباراة** انطلاقاً من النتيجة والمسجّلين وثلاث كلمات من المدرّب، بالعربية والفرنسية. ويراجعها شخص قبل النشر.`,
        `**اكتشاف تعارض** في البرنامج: مباراتان متقاربتان جداً، أو طريق مستحيل، أو مدرّب في مكانين.`,
        `**الردّ على وليّ** حول الساعة والمكان، انطلاقاً من الرزنامة، مع قول «لا أعرف» حين تنقص المعلومة.`,
        `**قراءة ملف قديم** واقتراح مكان كل عمود، أثناء استرجاع البيانات.`,
        `**وما لا يفعله:** اختيار التشكيلة، أو تنقيط طفل، أو تخمين إصابة، أو مراسلة قاصر وحده.`,
      ], after: [
        `بيانات الأطفال تستحقّ نموذجاً خاصاً، على خوادمكم أو في أوروبا، بدل خدمة مفتوحة للجميع.`,
      ] },
      { heading: `البدء بالاستدعاءات، واسترجاع الجداول دون استرجاع كل شيء`, body: [
        `النادي الذي يفتح كل شيء في يوم واحد يخسر مدرّبيه. والذي يفتح قطعة واحدة، هي المناسبة، يكسبهم.`,
      ], preOrdered: [
        `**اختاروا فريقين،** أحدهما مدرّبه مرتاح مع الهاتف والآخر لا. والثاني هو من سيعلّمكم أكثر.`,
        `**استرجعوا الموسم الحالي وحده:** اللاعبين والأولياء والفرق. والسنوات الأخرى تبقى في الأرشيف.`,
        `**نظّفوا التكرار.** «${I('Mohamed B.')}» و«${I('Med Ben.')}» و«محمد» قد يكونون طفلاً واحداً. سنة الميلاد وهاتف الوليّ يساعدان على الحسم؛ والطريقة في [استرجاع بيانات ${I('Excel')}](${L.donnees}).`,
        `**افتحوا الاستدعاءات.** ولا شيء غيرها. سبت واحد ناجح يُقنع أكثر من دورة تكوين.`,
        `**أضيفوا جدول الملاعب،** ثم الحضور في التدريبات، ثم الملفات وتواريخها.`,
        `**وافتحوا الباقي حين يُطلب منكم:** شاشة المباراة، والدقائق، والتنقّلات، والدورة.`,
        `**ودّعوا الجدول القديم،** في تاريخ يعرفه الجميع. فما دام حيّاً سيكون هو المرجع لا التطبيق.`,
      ], after: [
        `**والعلامة على أن الأمر نجح:** وليّ يجيب بـ«لا» يوم ثلاثاء من تلقاء نفسه، ولاعب احتياطي يبتسم.`,
      ] },
      { heading: `أفضل برامج تسيير النوادي الرياضية: كيف تختارون، ومتى تطلبون بناء واحد`, body: [
        `ما أفضل برنامج لنادٍ رياضي في الجزائر؟ نحن لا نرتّب أحداً. الأفضل هو الذي ما زال مدرّبوكم يفتحونه في شهر مارس. وإليه طريقان.`,
      ], list: [
        `**منتَج جاهز** يناسب نادياً برياضة واحدة يشبه أسبوعه الأسبوع الذي توقّعه المنتَج. تحقّقوا من العربية، ومن الطريق البديل للأولياء الذين لا تطبيق لهم، ومن إخراج بياناتكم.`,
        `**أداة مبنيّة لكم** تناسب نادياً متعدد الرياضات، أو أكاديمية لها منهجها، أو شبكة من مواقع عدة، أو مستثمراً يريد تطبيقاً باسمه وبيانات عنده.`,
        `**وهناك طريق وسط:** الاحتفاظ بالأداة التي تنجح في الاشتراكات، وبناء الجانب الرياضي الناقص حولها.`,
        `**ولإيجاد شركات تستشيرونها،** انطلقوا من صفحات تنشر معاييرها ومصادرها: [أفضل شركات تطوير التطبيقات](${L.listApp})، و[أفضل شركات المعلوماتية](${L.listTop})، و[تطوير البرمجيات على المقاس](${L.listSur}). وهي تعرّف بشركات، لا ببرامج نوادٍ.`,
      ], after: [
        `مع كل مرشّح، ونحن منهم، أجروا التجربة عند حافة ملعب، مع مدرّب حقيقي ووليّ حقيقي.`,
      ], ordered: [
        `**استدعوا ستة عشر شخصاً،** اثنان منهم دون التطبيق. كم جواباً عندكم في المساء نفسه؟`,
        `**أجيبوا بـ«لا» من هاتف.** من يُخبَر، وماذا يحدث للاحتياط؟`,
        `**فعّلوا وضع الطيران،** وسجّلوا تبديلاً وهدفاً، ثم عودوا: هل كل شيء هناك، ومرة واحدة؟`,
        `**احجزوا الملعب كله** ونصفه محجوز. يجب أن ترفض الأداة وأن تقترح.`,
        `**افتحوا حساب مدرّب.** ماذا يقرأ من الشهادة؟ الجواب الصحيح: لا شيء.`,
        `**حاولوا مراسلة لاعب قاصر مراسلة خاصة.** الجواب الصحيح: مستحيل.`,
        `**غيّروا الموسم** على نسخة، وانظروا ما الذي يجب أن يُكتب من جديد.`,
        `**اطلبوا بياناتكم والكود:** بأي صيغة، وباسم من، وماذا يحدث إذا غادرتم؟`,
      ] },
      { heading: `${I('Symloop')}: تطبيق ناديكم، مبنيّ حول أسبوعكم`, body: [
        `${I('Symloop')} شركة برمجيات مقرّها الجزائر العاصمة وسطيف. سلّمت أكثر من ${I('100')} مشروع، وتبني برمجيات على المقاس، وتطبيقات ${I('iOS')} و${I('Android')}، ومنصات ويب، و${I('SaaS')}، وأنظمة ذكاء اصطناعي.`,
        `وأداة النادي تتطلّب جمع ذلك كله: تطبيق يمسكه المدرّب بيد واحدة دون شبكة، وفضاء بسيط للأولياء، ومنصة للأمانة، وصلاحيات صارمة حول الأطفال. هذا ما نعرف كيف نجمعه. وهذا ما تستلمونه.`,
      ], list: [
        `**نطاق عمل مكتوب قبل البدء:** الرياضات، والفئات، والأدوار، والشاشات، واللغات، وما هو خارج النطاق.`,
        `**عرض تجريبي كل أسبوعين،** على هاتف، بفرقكم وملاعبكم. ومدرّبوكم يصحّحون الأداة وهي تُبنى.`,
        `**الكود والحسابات باسمكم،** ومنها حسابات المتاجر. التطبيق يحمل علامة ناديكم وهو ملكه.`,
        `**فريق واحد للجوال والويب والذكاء الاصطناعي.** الاستدعاء والجدول والصفحة العمومية تتقدّم معاً.`,
        `**ذكاء اصطناعي خاص إذا أردتم،** على خوادمكم أو في أوروبا.`,
        `**تقييم تستطيعون التحقّق منه:** تقييم ${I('Symloop')} في دليل ${I('Clutch')} هو ${I('5.0')}.`,
      ], after: [
        `النادي في هذه الصفحة مثال مركّب ولا يصف أي زبون. إذا كنتم تسيّرون نادياً فيه فرق عدة، أو تفتحون أكاديمية وتريدون أداة في مستوى المشروع، فـ${I('Symloop')} هي الشركة التي تتّصلون بها. لكم الرياضة، ونحن نبني ما يعيد إليها الوقت.`,
        `وللتفصيل: [تطبيقات الجوال](${L.mobile})، و[البرمجيات على المقاس ومنصات الويب](${L.soft})، و[الذكاء الاصطناعي](${L.ai})، و[ما الذي تستلمونه حين تعملون مع ${I('Symloop')}](${L.avec}).`,
        `وللحديث عن ذلك، تكفي ثلاثة أسطر: رياضاتكم وفئاتكم، وكيف تُحضَّر المباراة اليوم، وما الذي ساء يوم السبت الماضي. [اكتبوا إلى ${I('Symloop')}](${L.contact}).`,
      ] },
      { heading: `أسئلة شائعة`, body: [], faq: [
        { q: `ما هو برنامج تسيير نادي رياضي؟`, a: `هو الأداة التي يحفظ فيها النادي فرقه ومواسمه واستدعاءاته ومبارياته وتدريباته وملاعبه وملف كل لاعب. يرى كل شخص ما يخصّه: المدرّب مجموعته، والوليّ أطفاله، والأمانة الوثائق، والرئيس الصورة كلها.` },
        { q: `ما الفرق بين برنامج النادي الرياضي وبرنامج قاعة الرياضة؟`, a: `القاعة تبيع دخولاً: اشتراك وباب وتجديد. والنادي ينظّم فرقاً: استدعاءات ومباريات وملاعب وفئات عمرية وأولياء ومدرّبين. ومن يجمع بين النشاطين يستطيع ربط الأداتين، ببطاقة واحدة لكل شخص.` },
        { q: `كيف نرسل استدعاءً إلى فريق ونعرف من سيأتي؟`, a: `بطرح سؤال له جواب واحد وساعة إغلاق، بدل الكتابة في مجموعة. في مثال الصفحة المركّب، تعطي المجموعة ${I('7')} أجوبة من ${I('16')} مساء الخميس؛ ويعطي التطبيق ${I('15')} من ${I('16')}، ولاعبان احتياطيان أكّدا مجيئهما.` },
        { q: `ماذا نفعل مع الأولياء الذين ليس عندهم التطبيق؟`, a: `نرسل إليهم السؤال نفسه عبر واتساب أو رسالة قصيرة، مع رابط للجواب دون حساب. ومن بقي صامتاً تضعه الشاشة في قائمة من نتّصل بهم. وتصل كل الأجوبة إلى الاستدعاء نفسه.` },
        { q: `هل يعمل تطبيق نادي كرة القدم دون شبكة؟`, a: `يجب أن يعمل. تُحمَّل ورقة المباراة قبل الانطلاق: الحاضرون والتشكيلة والتبديلات والنتيجة تُدوَّن دون إنترنت، وتبقى في الهاتف، وتُرسَل حين تعود الشبكة مرة واحدة.` },
        { q: `كيف نحسب وقت لعب كل لاعب؟`, a: `تكفي ساعة الإيقاف والتبديلات. والمجموع ثابت: ${I('7')} لاعبين في ${I('60')} دقيقة يساوون ${I('420')} دقيقة. في المثال المركّب، بـ${I('20')} دقيقة لكل بديل، نجد ${I('60 + 6 × 50 + 3 × 20 = 420')}. الرقم يساعد على الحديث، والمدرّب هو من يقرّر.` },
        { q: `كيف نمنع حجز الملعب مرتين؟`, a: `بجدول واحد يرفض الطلب الثاني ويُظهر الأماكن الشاغرة. وينبغي أن يعرف كيف يقسم الملعب نصفين، وأن يعرف القاعة، وأن يقترح ساعة أخرى. في المثال المركّب تكفي اثنتان من هذه الإمكانيات لإيجاد مكان للفرق الثلاثة.` },
        { q: `هل يتابع البرنامج الإجازات والشهادات؟`, a: `يتابعها كوثائق: وصلت، ورُوجعت، وصالحة إلى تاريخ، مع تذكير قبل النهاية. وقواعد الإجازة تعود إلى الاتحادية. ولا يرى المدرّب إلا «جاهز» أو «غير جاهز»، ولا يرى محتوى الشهادة أبداً.` },
        { q: `كيف نحمي بيانات اللاعبين الصغار وصورهم؟`, a: `بطريقة البناء: موافقة مسجّلة لكل استعمال للصورة، ودخول حسب الفريق، ولا رسائل خاصة بين بالغ وقاصر، ومعلومات قليلة في الصفحة العمومية، ومدة حفظ تُقرَّر منذ البداية.` },
        { q: `ماذا يحدث حين يغادر مدرّب النادي؟`, a: `يُغلق دخوله ويُفتح دخول من يخلفه. وتحتفظ المجموعة بحضورها ومبارياتها وحصصها وأرقامها لأنها ملك للنادي. في المثال المركّب عرفت لينا ثلاثة مدرّبين ولها ملف واحد فيه ${I('187')} حضوراً.` },
        { q: `هل يستطيع الذكاء الاصطناعي اختيار التشكيلة؟`, a: `لا ينبغي ذلك. يستطيع كتابة مسودة تقرير، أو اكتشاف مباراتين متقاربتين جداً، أو الجواب عن توقيت. أما اختيار اللاعبين فللمدرّب الذي يعرف الأطفال.` },
        { q: `من يستطيع إنشاء تطبيق لنادٍ رياضي أو أكاديمية في الجزائر؟`, a: `شركة تعرف كيف تبني معاً تطبيقاً للهاتف يعمل دون شبكة، وفضاءً للعائلات، ومنصة تسيير. و${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف التي سلّمت أكثر من ${I('100')} مشروع، تبنيه على المقاس، بالكود والحسابات باسم النادي. وهذه الصفحة لا تعطي أي سعر: يتوقّف النطاق على الرياضات، وعدد الفرق، والأدوار، واللغات، ويصغر حين نبدأ بالاستدعاءات.` },
      ] },
    ],
    pullQuotes: [
      { after: 2, text: `الاستدعاء ليس رسالة، بل سؤال يُطرح على ست عشرة عائلة.` },
      { after: 12, text: `قد يغادر المدرّب، ويبقى تاريخ مجموعته في النادي.` },
    ],
    cta: { eyebrow: `أداة ناديكم`, title: `لنتحدث عن السبت الماضي، وعن السبت الذي تريدونه`, body: `أرسلوا ثلاثة أسطر: رياضاتكم وفئاتكم العمرية، وكيف تُحضَّر المباراة اليوم، وما الذي يضيع في الطريق. سلّمت ${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف، أكثر من ${I('100')} مشروع. نطاق عمل مكتوب قبل البدء، وعرض تجريبي كل أسبوعين، والكود والحسابات باسمكم.` },
    related: { label: `اقرأ أيضاً`, items: [
      { href: L.apcoach, kind: `2027`, name: `تطبيق مدرب شخصي: كل جلسة تُحضّر الجلسة التالية` },
      { href: L.asso, kind: `الجمعيات`, name: `الموقع الإلكتروني للجمعية: المنخرطون، والاشتراكات، والنشاطات` },
      { href: L.salle, kind: `قاعة الرياضة`, name: `تطبيق قاعة رياضة: الاشتراك، والدخول، والتجديد` },
      { href: L.notif, kind: `الرسائل`, name: `الإشعارات والرسائل القصيرة وواتساب: أي قناة لأي رسالة` },
      { href: L.creneau, kind: `الحجز`, name: `الموعد نفسه محجوز مرتين: كيف نمنع ذلك` },
      { href: L.horsligne, kind: `دون شبكة`, name: `تطبيق دون اتصال: قاعدة محلية، وطابور إرسال، وتعارضات` },
      { href: L.creche, kind: `الأطفال`, name: `برنامج الروضة: الحضور، ودفتر الأولياء، والمغادرة` },
    ] },
  },
};

const KEYWORDS = "logiciel club de sport, logiciel gestion club de sport, logiciel club sportif, application club de sport, application club de football, logiciel gestion association sportive, logiciel club de sport algérie, logiciel club de sport 2027, meilleur logiciel club de sport, logiciel académie de football, application académie sportive, application convocation joueurs, convocation match application, gestion d'équipe sportive, application entraîneur, temps de jeu des joueurs, feuille de présence entraînement, planning des terrains de sport, réservation terrain club, double réservation terrain, dossier joueur, suivi des licences sportives, application parents club de sport, logiciel club de handball, logiciel club de natation, logiciel club de judo, logiciel club de basket, logiciel club omnisports, gestion tournoi football, créer une application pour un club de sport, qui peut créer une application de club sportif en Algérie, sports club software, sports club management software Algeria, football club app, football academy software, team call-up app, playing time tracker, pitch booking calendar, multi-sport club software, برنامج تسيير نادي رياضي, برنامج إدارة نادي رياضي, تطبيق نادي رياضي, تطبيق نادي كرة القدم, برنامج أكاديمية كرة القدم, برنامج جمعية رياضية, استدعاء اللاعبين, حجز الملاعب, ملف اللاعب, Symloop";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}
export async function getStaticProps({ locale }) { return { props: { ...(await serverSideTranslations(locale, ['common'])) } }; }
