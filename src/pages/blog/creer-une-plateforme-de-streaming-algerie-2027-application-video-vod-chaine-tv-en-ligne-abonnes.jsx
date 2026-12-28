import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/creer-une-plateforme-de-streaming-algerie-2027-application-video-vod-chaine-tv-en-ligne-abonnes.mjs';

const SLUG = 'creer-une-plateforme-de-streaming-algerie-2027-application-video-vod-chaine-tv-en-ligne-abonnes';
const FIGURES = ['versions', 'premiere', 'droits', 'catalogue', 'etapes'];
const DATE = '2026-12-28';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  sm: '/developpement-logiciel-sur-mesure-algerie/',
  apps: '/top-entreprises-developpement-application-algerie/',
  saas: '/developpement-saas-algerie/',
  web: '/top-agences-creation-site-web-algerie/',
  numeriques: '/plateformes-produits-numeriques-algerie/',
  paiement: '/solutions-paiement-en-ligne-algerie/',
  hebergeurs: '/hebergeurs-web-algerie/',
  dc: '/data-centers-algerie/',
  formation: '/blog/comment-creer-une-plateforme-de-formation-en-ligne-algerie-2027-e-learning-paiement-acces-videos-protegees-quiz-certificat-suivi-des-eleves/',
  radio: '/blog/creer-une-application-radio-algerie-2027-web-radio-podcast-direct-reecoute-grille/',
  biblio: '/blog/creer-une-bibliotheque-numerique-algerie-2027-numeriser-livres-pdf-recherche-lecture-en-ligne/',
  journal: '/blog/creer-un-journal-en-ligne-algerie-2027-site-d-actualite-magazine-application-redaction/',
  club: '/blog/logiciel-club-de-sport-algerie-2027-application-club-sportif-equipes-convocations-matchs-licences/',
  intranet: '/blog/comment-creer-un-intranet-d-entreprise-en-algerie-2027-notes-de-service-documents-annuaire-demandes-internes-recherche-accuse-de-lecture/',
  billet: '/blog/creer-plateforme-billetterie-en-ligne-algerie-2027-billet-qr-porte-paiement/',
  bilingue: '/blog/application-en-arabe-et-en-francais-algerie-2027-droite-a-gauche-chiffres-dates-polices-traductions-darija-ce-qu-on-construit/',
  plante: '/blog/application-qui-plante-algerie-2027-pourquoi-elle-se-ferme-chez-vos-clients-rapports-de-plantage-taux-sans-plantage-telephones-modestes/',
  publier: '/blog/comment-publier-une-application-algerie-2027-google-play-app-store-compte-au-nom-de-l-entreprise-tests-revue-refus-huit-semaines/',
  recherche: '/blog/recherche-dans-une-application-algerie-2027-catalogue-arabe-francais-darija-fautes-synonymes-classement-zero-resultat/',
  roles: '/blog/roles-droits-journal-d-audit-application-algerie-2027-qui-voit-quoi-qui-modifie-quoi-qui-a-change-ce-prix-acces-par-agence-approbations/',
  transcription: '/blog/logiciel-transcription-audio-en-texte-algerie-2027-compte-rendu-de-reunion-ia-arabe-darija/',
  llm: '/blog/deployer-un-modele-ia-sur-ses-serveurs-algerie-2027-llm-prive-quel-modele-quelle-machine-cout-par-requete-quand-rester-sur-une-api/',
  heberger: '/blog/heberger-application-algerie-ou-europe-2027-ou-mettre-serveurs-et-donnees-latence-paiement-sauvegardes-reprise-montage-mixte/',
  cahier: '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/',
  choisir: '/blog/entreprise-developpement-logiciel-algerie-2027-sur-mesure-ou-logiciel-existant-comment-choisir/',
  rfc: 'https://www.rfc-editor.org/rfc/rfc8216',
  ffmpeg: 'https://ffmpeg.org/',
  vtt: 'https://www.w3.org/TR/webvtt1/',
  captions: 'https://www.w3.org/WAI/WCAG22/Understanding/captions-prerecorded.html',
  eme: 'https://www.w3.org/TR/encrypted-media/',
  apple: 'https://developer.apple.com/app-store/review/guidelines/',
  gplay: 'https://support.google.com/googleplay/android-developer/answer/9858738',
  gvideo: 'https://developers.google.com/search/docs/appearance/video',
};

const CONTENT = {
  fr: {
    kind: 'Films, chaînes, clubs, archives, vidéos internes · Versions, droits, applications · Algérie · 2027',
    title: 'Créer une plateforme de streaming en Algérie (2027) : application vidéo, VOD, chaîne TV en ligne et abonnés',
    dek: 'Jeudi, 21 h, première d’une série. Parfaite au bureau, elle tourne en rond dans le bus. Voici comment créer une plateforme de streaming où le film se découpe, où chaque œuvre connaît ses droits, et où la première image arrive vite.',
    publishedAt: 'Décembre 2026', readTime: '36 min de lecture', author: 'Symloop', about: ['Créer une plateforme de streaming', 'Application de streaming', 'Plateforme VOD', 'Plateforme vidéo', 'Vidéo à la demande', 'Chaîne TV en ligne', 'Site de streaming légal', 'Vidéo par abonnement'],
    intro: [
      `**Créer une plateforme de streaming, c’est préparer chaque film en plusieurs versions, savoir ce que chaque œuvre permet, et amener une personne à la première image sans l’épuiser.** Le lecteur vidéo que l’on voit à l’écran n’est qu’une petite partie du travail.`,
      `**Vous cherchez simplement quelque chose à regarder ce soir ? Cette page n’est pas une liste de services, et nous n’en avons comparé aucun.** Et elle ne parle que d’œuvres dont vous avez les droits : rediffuser des chaînes, des matchs ou des films sans l’accord de leur propriétaire n’est pas un projet que nous accompagnons.`,
      `La suite est écrite pour une société de production, une personne qui réalise des films ou un festival ; pour une chaîne de télévision ou un média qui veut sa propre application ; pour un club, une fédération ou un organisateur qui filme ses matchs ; pour une institution culturelle ou une association qui garde des archives ; pour une entreprise qui montre des vidéos à ses équipes ; et pour quelqu’un qui veut lancer un service de vidéo à la demande.`,
      `**Une précision, une seule fois.** La série, les personnes, les débits, les heures et tous les comptes qui suivent sont des exemples construits, pas des mesures. Les pages officielles citées ont été lues le 28 décembre 2026.`,
    ],
    sections: [
      { heading: 'Jeudi, 21 h : un beau fichier, et le cercle qui tourne', body: [
        `La scène est construite pour l’exemple. Jeudi, 21 h, premier épisode d’une série. Le montage a livré un seul fichier, très beau, mis en ligne tel quel. Au bureau, sur la fibre, il est parfait.`,
        `Dans un bus, sur un téléphone, un cercle tourne. À l’étranger, quelqu’un lit « indisponible », sans autre mot. Et une personne qui vient d’installer l’application traverse six écrans avant l’image. À 21 h 10, elle n’a encore rien vu.`,
      ], after: [
        `Personne n’a mal travaillé. On a demandé à UN fichier de convenir à tous les écrans, à toutes les connexions et à tous les pays.`,
        `Prenez un petit carnet dessiné, celui que l’on feuillette avec le pouce. Un cerf-volant monte, parce que les pages passent l’une après l’autre. Personne n’a besoin de tout le carnet d’un coup. **Il faut que la page suivante soit déjà dans la main. Un film en ligne marche de la même façon.**`,
        `Cinq idées tiennent toute la page. Un film existe en plusieurs versions, coupées en petits morceaux. Le soir d’une première n’est pas un soir moyen. Une œuvre a un propriétaire, un territoire et des dates. Un catalogue s’épuise. Et la première image compte plus que le sixième formulaire.`,
      ] },
      { heading: 'Dix vidéos ouvertes à tout le monde : commencez plus simple', body: [
        `Vous avez dix vidéos, ouvertes à tout le monde, sans abonnés ? Un service de vidéo ouvert à tous, déjà existant, et une bonne page web peuvent très bien suffire. Vous montrez vos films sans rien construire, et vous apprenez ce que votre public aime.`,
        `Votre propre plateforme vidéo devient utile quand un de ces signes apparaît.`,
      ], list: [
        `**Un accès payant.** Abonnement, location ou achat, avec vos règles.`,
        `**Des droits limités** à un pays, à une durée ou à un public.`,
        `**Votre nom sur l’écran,** et vos données chez vous.`,
        `**Plusieurs personnes qui publient,** avec un ordre et des validations.`,
        `**Une application pour la télévision du salon,** en plus du téléphone.`,
        `**Des vidéos privées,** réservées à des équipes, des membres ou des partenaires.`,
      ], after: [
        `**Aucun de ces signes ? Publiez d’abord, et tenez une petite liste :** titre, propriétaire, preuve, pays, date de fin. Elle servira telle quelle le jour où vous construirez.`,
      ] },
      { heading: 'Ce que l’on construit : six parties', body: [
        `Le mot « plateforme » cache six chantiers. Quand un devis parle d’un « site avec lecteur vidéo », demandez où sont les cinq autres.`,
      ], preOrdered: [
        `**Le dépôt et la préparation.** Le fichier du montage arrive, il est vérifié, puis découpé en versions et en morceaux.`,
        `**Le catalogue et les droits.** Chaque œuvre a sa fiche : ce qu’elle est, à qui elle est, où et jusqu’à quand elle peut être vue.`,
        `**Les comptes et l’accès.** Qui regarde, avec quelle formule, sur quels appareils.`,
        `**Le lecteur.** Il choisit la version, garde la place, affiche les sous-titres et change la langue.`,
        `**Les applications.** Téléphone, web, télévision : trois façons de tenir l’appareil, donc trois écrans pensés à part.`,
        `**Le bureau de l’équipe.** Déposer, dater, valider, corriger, retirer.`,
      ], after: [
        `**Une première version utile contient un peu des six, pour un seul type d’œuvre.** Un lecteur superbe sans bureau d’équipe s’arrête au premier titre mal écrit.`,
      ] },
      { heading: 'Six projets qui n’ont pas les mêmes besoins', body: [
        `« Créer une application de streaming » : la même phrase pour des lieux très différents. Cherchez le vôtre : le geste qui compte, ce que l’on craint, ce qui arrête le projet.`,
      ], preOrdered: [
        `**Vos propres films, ou ceux d’un festival.** Le geste : ouvrir une première à une heure précise. La crainte : un écran noir devant l’équipe du film. Ce qui arrête le projet : des contrats qui ne parlent pas de la mise en ligne.`,
        `**Une chaîne de télévision en ligne.** Le geste : allumer et voir ce qui passe maintenant. La crainte : un signal coupé sans que personne ne le remarque. Ce qui arrête le projet : une autorisation demandée après la construction.`,
        `**Un club ou une fédération.** Le geste : retrouver un match, puis une action. La crainte : une connexion faible au bord du terrain. Ce qui arrête le projet : personne ne sait à qui sont les images.`,
        `**Une archive.** Le geste : trouver un passage dans des centaines d’heures. La crainte : perdre l’original. Ce qui arrête le projet : des cassettes numérisées sans titre ni date.`,
        `**Les vidéos internes d’une entreprise.** Le geste : regarder trois minutes entre deux tâches. La crainte : une vidéo qui sort de la maison. Ce qui arrête le projet : un compte de plus à retenir.`,
        `**La vidéo à la demande par abonnement.** Le geste : reprendre là où l’on s’était arrêté. La crainte : des gens qui partent au deuxième mois. Ce qui arrête le projet : un catalogue trop mince pour son rythme.`,
      ], after: [
        `Certains besoins ont leur propre page : [les cours, les exercices et les certificats](${L.formation}), [la radio et le podcast](${L.radio}), [les livres numérisés](${L.biblio}), [le journal en ligne](${L.journal}), [les équipes et les licences d’un club](${L.club}), ou [l’intranet d’une entreprise](${L.intranet}). Ici, on parle de films et de vidéos que l’on regarde.`,
      ] },
      { heading: 'À la demande, en direct, chaîne programmée : trois choses', body: [
        `Ces trois mots se mélangent dans les réunions, et le devis change selon celui que l’on choisit.`,
      ], list: [
        `**À la demande.** L’œuvre attend, la personne choisit l’heure. Tout se prépare à l’avance. C’est ce que l’on appelle une plateforme VOD, ou vidéo à la demande.`,
        `**En direct.** L’action se passe maintenant. Il faut une source, une deuxième source, quelqu’un de garde, et un plan pour la coupure.`,
        `**La chaîne programmée.** Des vidéos déjà prêtes, enchaînées selon une grille. Tout le monde voit la même chose au même moment. Elle ressemble à la télévision, et se fabrique avec des fichiers.`,
      ], after: [
        `**Pour créer une chaîne TV en ligne, la chaîne programmée est un bon début :** la soirée se vérifie dans l’après-midi. Le direct vient ensuite, pour les moments qui le méritent.`,
      ] },
      { heading: 'Le carnet se feuillette : versions, morceaux, liste', body: [
        `Le film du montage est trop lourd pour voyager tel quel. On en fabrique donc plusieurs versions, de la plus légère à la plus fine. Puis chaque version est coupée en morceaux de quelques secondes, et une liste dit dans quel ordre les lire.`,
        `Le lecteur demande un morceau, le montre, et demande le suivant. Le bus entre dans un tunnel ? Il prend la page suivante dans un carnet plus petit. Le document [HTTP Live Streaming, publié sous le numéro RFC 8216](${L.rfc}), décrit cela : une liste de morceaux, plusieurs flux qui sont chacun une version différente du même contenu, et un lecteur qui devrait passer de l’un à l’autre pour s’adapter au réseau.`,
        `Voici vingt personnes d’exemple, avec leur connexion et leur écran. Au départ, une seule version est prête, la plus grande, comme jeudi soir. **Cochez les versions, et regardez qui voit le film.** Les débits sont fixés pour l’exemple. Ce ne sont pas des réglages à copier.`,
      ], visual: 'versions', after: [
        `Avec la seule version 1080, 5 personnes sur 20 regardent, et 15 attendent. Ajoutez la version 240, la plus petite : 19 regardent. Elle pèse 150 Mo sur les 2 550 Mo du disque. **La page la plus petite est celle qui a fait entrer le plus de monde.**`,
        `Essayez l’inverse. Gardez 720 seule : 8 personnes regardent. Ajoutez 1080 : toujours 8. La taille passe pourtant de 1 200 à 3 600 Mo. **Ajouter une version plus grande n’aide personne parmi ceux qui étaient bloqués.**`,
        `Les cinq versions ensemble donnent 4 650 Mo pour 50 minutes, et plus personne ne voit une image moins fine que possible. Une personne reste pourtant dehors, avec sa connexion de 0,3 Mbit/s. Pour elle, la réponse est ailleurs : télécharger à la maison, ou écouter le son seul.`,
        `Chaque version coûte du temps de préparation et de la place. **Choisissez-les d’après les téléphones et les connexions de votre public, mesurés pendant un essai,** et pas d’après le plus bel écran du bureau.`,
      ] },
      { heading: 'La préparation : où elle tourne, et comment on la vérifie', body: [
        `Découper un film demande beaucoup de calcul. Un outil libre comme [FFmpeg](${L.ffmpeg}), qui se présente comme une solution complète pour enregistrer, convertir et diffuser du son et de l’image, peut faire ce travail. La vraie question est autour : où, quand, et qui regarde le résultat.`,
      ], preOrdered: [
        `**Sur des machines à part.** La préparation ne partage pas l’ordinateur qui sert les films. Sinon, un dépôt ralentit la soirée.`,
        `**Dans une file d’attente visible.** « Épisode 3 : deux fichiers avant lui. » L’équipe sait si elle peut annoncer l’heure.`,
        `**Avec une priorité.** L’épisode de ce soir passe devant l’archive de 1998.`,
        `**Un contrôle à l’entrée.** Le son est-il là ? L’image est-elle entière ? La durée est-elle la bonne ? Un fichier abîmé se refuse tout de suite, avec une phrase claire.`,
        `**Trois passages regardés par une personne :** le début, le milieu, la fin. Une voix peut se décaler lentement, et le début seul ne le montre pas.`,
        `**L’original gardé intact, ailleurs.** Dans quelques années, d’autres versions seront demandées. On les refera depuis lui.`,
      ], after: [
        `**Fixez une règle simple : pas d’annonce publique tant que les trois passages ne sont pas vus.** Une première se prépare la veille, pas à 20 h 45.`,
      ] },
      { heading: 'Le son : on pardonne une image, pas une voix perdue', body: [
        `Un téléphone posé sur une table a de tout petits haut-parleurs. Une musique trop forte y mange la voix. Le travail sur le son se voit peu dans un devis. Demandez-le.`,
      ], list: [
        `**Le même niveau partout.** Entre deux épisodes, personne ne devrait courir vers le bouton du volume. On mesure le volume ressenti, puis on aligne tout le catalogue.`,
        `**Une voix qui reste devant.** Écoutez chaque film une fois sur un téléphone ordinaire, dans une cuisine.`,
        `**Plusieurs pistes pour un même film.** Arabe, darija, tamazight, français : l’image ne change pas, la personne choisit la voix, et l’application s’en souvient.`,
        `**Une description parlée,** quand elle existe, pour les personnes qui ne voient pas l’image.`,
        `**Le son seul,** proposé quand la connexion ne porte plus rien d’autre.`,
      ], after: [
        `**Nommez les pistes comme les gens les nomment.** « Darija » se comprend. « Audio 2 » ne se comprend pas.`,
      ] },
      { heading: 'Les sous-titres : un fichier à part, relu par une personne', body: [
        `Des sous-titres gravés dans l’image ne se corrigent plus, ne se cherchent pas et ne se traduisent pas. Un fichier séparé fait mieux. Le format [WebVTT](${L.vtt}) du W3C sert aux sous-titres et aussi aux chapitres.`,
      ], list: [
        `**Un fichier par langue,** ajouté quand il est prêt, sans toucher au film.`,
        `**L’arabe de droite à gauche,** avec ses chiffres et ses noms latins à la bonne place. Cela se teste sur un vrai téléphone et sur une télévision. La méthode a [sa page](${L.bilingue}).`,
        `**Une taille réglable,** et un fond sombre derrière les lettres.`,
        `**Une personne relit toujours** ce qu’une machine a écrit. Un prénom faux ou une négation oubliée change une scène.`,
        `**Les sons comptent aussi.** La page du W3C sur [les sous-titres d’une vidéo enregistrée](${L.captions}) le précise : ils disent qui parle, et notent les effets sonores qui ont un sens, en plus des dialogues. « Une porte claque » aide la personne sourde qui suit l’histoire.`,
      ], after: [
        `**Commencez par votre langue principale, complète et relue.** Trois langues à moitié corrigées fatiguent trois publics.`,
      ] },
      { heading: 'Le soir de la première n’est pas un soir moyen', body: [
        `Un mardi, quelques personnes regardent, chacune à son heure. Le jeudi à 21 h, elles ouvrent toutes le même film à la même minute. C’est ce moment-là qu’il faut préparer.`,
        `Si chaque morceau part de votre serveur d’origine, il se remplit. La réponse est connue : des **points relais**, c’est-à-dire des copies des morceaux placées plus près des gens. La première personne demande la page au serveur d’origine, les suivantes la reçoivent du relais.`,
        `**Déplacez le curseur.** Dans l’exemple, chaque personne demande 2,5 Mbit/s, l’origine porte 1 000 Mbit/s, et les relais répondent pour 90 % des morceaux. C’est une multiplication. Elle ne prédit pas votre soirée.`,
      ], visual: 'premiere', after: [
        `À 1 200 personnes, il faut 3 000 Mbit/s. Sans relais, l’origine est pleine dès 400 personnes, et le cercle tourne pour 800. Avec les relais, il ne lui arrive que 300 Mbit/s.`,
        `**Les relais repoussent la limite, ils ne l’effacent pas.** Avec ces mêmes chiffres, l’origine serait pleine à 4 000 personnes. Et si les relais sont vides à 20 h 59, tout le monde frappe à l’origine en même temps.`,
        `D’où quatre gestes avant la soirée.`,
      ], ordered: [
        `**Remplir les relais à l’avance,** avec les premiers morceaux de chaque version.`,
        `**Répéter la première** avec des lecteurs simulés, deux jours plus tôt, et noter le nombre où cela casse.`,
        `**Limiter les entrées au-delà de ce nombre,** au lieu de laisser tomber tout le monde.`,
        `**Préparer une page d’attente honnête :** « Beaucoup de monde ce soir. Votre place est gardée, l’épisode reste disponible demain. »`,
      ] },
      { heading: 'Le direct : l’action, puis l’image, un peu plus tard', body: [
        `Le but est marqué. Chez le voisin, on crie. Sur votre écran, le ballon est encore au milieu du terrain. Ce retard n’est pas une panne : il faut filmer, découper, envoyer, et garder quelques pages d’avance dans la main.`,
        `On peut réduire ce retard. On garde alors moins de pages d’avance, et la moindre faiblesse du réseau se voit. **Choisissez selon l’événement :** une conférence supporte bien un retard, un jeu avec des réponses du public beaucoup moins.`,
      ], list: [
        `**Une deuxième source.** Une autre caméra, un autre encodeur, une autre connexion. Le secours qui dépend du même câble tombe avec lui.`,
        `**Une personne qui regarde comme le public,** sur un téléphone, hors du réseau du lieu.`,
        `**Une image préparée pour la coupure,** avec une phrase vraie : « Le signal du stade est coupé. Nous essayons de le rétablir. Prochaine nouvelle à 21 h 20. »`,
        `**L’enregistrement, tout de suite après.** Une personne arrivée en retard revient au début. Le lendemain, une version propre remplace le direct.`,
        `**Le moment où l’on s’arrête.** Qui coupe, à quelle heure, et ce que l’on voit ensuite.`,
      ], after: [
        `**Faites un faux direct d’une heure, dans le vrai lieu, à la vraie heure.** Débranchez la source principale au milieu. Ce que vous verrez ce jour-là vaut une page de contrat. Le billet et le contrôle à la porte sont traités [ailleurs](${L.billet}).`,
      ] },
      { heading: 'Ce que chaque œuvre permet, avant de la publier', body: [
        `Deux films se ressemblent dans une liste. L’un vous appartient. L’autre vous a été prêté pour un pays et deux ans. **La plateforme doit le savoir avant la personne qui regarde.**`,
        `Chaque œuvre porte donc une fiche de huit champs : le propriétaire, la preuve écrite, les pays, les dates, les langues, la musique, les personnes filmées, les usages permis (regarder, télécharger, montrer un extrait).`,
        `**Choisissez une œuvre de notre catalogue d’exemple.** Regardez les champs vides, la décision, et la phrase que lit une personne quand l’œuvre n’est pas ouverte pour elle.`,
      ], visual: 'droits', after: [
        `Deux œuvres sur six peuvent être publiées. Le documentaire connaît 7 champs sur 8 : il manque la musique, et cela suffit pour attendre. La série reçue avec un simple e-mail n’en connaît qu’un seul. **Une belle image ne dit pas à qui elle est.**`,
        `Remarquez la phrase. « Ce film est proposé en Algérie seulement, jusqu’au 28 février 2029 » respecte la personne. « Erreur » la laisse croire que son téléphone est cassé.`,
        `Le jour où le droit finit, personne ne devrait devoir y penser. Le système prévient l’équipe à l’avance, retire l’œuvre à minuit, y compris les copies téléchargées, et garde la fiche.`,
        `**Nous ne résumons aucune règle de droit ici.** La dernière case de la figure est une question à poser à un professionnel spécialisé, avec vos contrats sur la table.`,
      ] },
      { heading: '« Indisponible dans votre pays » : une estimation, donc une erreur possible', body: [
        `Pour savoir où se trouve quelqu’un, une plateforme regarde l’adresse de sa connexion. C’est une estimation. Une entreprise qui sort sur Internet par un autre pays, un réseau mobile en voyage, un outil de connexion privée : la réponse peut être fausse.`,
      ], list: [
        `**Dire ce que l’on croit.** « Votre connexion semble venir d’un autre pays que l’Algérie. »`,
        `**Donner une sortie.** Un bouton « Je suis pourtant en Algérie », qui ouvre un court message à l’équipe.`,
        `**Répondre avec une règle écrite :** qui peut corriger, pour combien de jours, avec quelle trace.`,
        `**Le dire avant de faire payer.** Une œuvre fermée dans un pays ne s’affiche pas en grand sur la page de vente de ce pays.`,
        `**Ne pas demander plus que nécessaire.** Un pays suffit. La position exacte du téléphone n’a rien à faire ici.`,
      ], after: [
        `**Une personne abonnée part dix jours en voyage. Que voit-elle ?** Écrivez la réponse maintenant, contrat par contrat. Mieux vaut l’avoir avant le premier message d’une personne en voyage.`,
      ] },
      { heading: 'Protéger une œuvre sans punir la personne qui paie', body: [
        `Il existe quatre outils. Chacun ferme une porte, et aucun ne ferme la maison.`,
      ], list: [
        `**Le lien signé qui expire.** L’adresse d’un morceau n’est valable que peu de temps. Il empêche de partager une adresse. Il n’empêche pas de filmer un écran.`,
        `**La limite d’écrans en même temps.** Elle fixe combien d’écrans un compte peut ouvrir à la fois. Elle ne dit pas qui est devant l’écran.`,
        `**Le chiffrement avec gestion des droits, ou DRM.** Le film voyage fermé, et l’appareil demande une clé. Prévoyez-le quand le propriétaire de l’œuvre l’exige. Dans un navigateur, l’interface [Encrypted Media Extensions](${L.eme}) du W3C permet de dialoguer avec ces systèmes ; elle précise elle-même qu’elle n’en définit aucun.`,
        `**Le filigrane.** Une marque liée au compte ou à la copie. Elle n’empêche rien : elle aide à retrouver d’où vient une copie.`,
      ], after: [
        `**Personne ne peut empêcher un écran d’être filmé. Une offre qui promet le contraire se trompe.** Demandez plutôt à chaque propriétaire ce qu’il exige, par écrit, et protégez à ce niveau.`,
        `Puis regardez du côté de la personne qui paie. Un écran noir parce qu’elle a changé de câble, un compte bloqué parce qu’une troisième télévision s’est allumée : cette personne avait payé, et elle ne voit rien. **Le message propose d’abord une solution :** « Trois écrans sont ouverts. Lequel fermer ? »`,
      ] },
      { heading: 'Un catalogue s’épuise', body: [
        `Le jour de l’ouverture, le catalogue paraît énorme. Mais une personne n’aime pas tout. Et ce qu’elle aime, elle finit par le voir.`,
        `Notre exemple ouvre avec 150 heures. Cette personne en aime 40 %, soit 60 heures. Vous ajoutez 5 heures par semaine, dont 2 lui plaisent. **Changez le nombre d’heures qu’elle regarde.**`,
      ], visual: 'catalogue', after: [
        `À 2 heures par semaine, il lui reste toujours du nouveau. À 6 heures, elle a tout vu après 15 semaines. À 10 heures, après 7 semaines. **Les personnes qui aiment le plus votre service sont les premières à le vider.**`,
        `Pour garder la personne qui regarde 6 heures par semaine pendant 52 semaines, il faudrait ajouter 13 heures par semaine, au lieu de 5. Comptez cela avant de compter des abonnés. Ce sont des heures à produire, à acheter, à sous-titrer et à vérifier.`,
        `**Il existe un choix honnête : un petit catalogue, un seul sujet, un jour de sortie fixe.** « Un court documentaire chaque jeudi. » La personne sait ce qu’elle paie, et quand revenir. Montrez aussi les départs : « encore deux semaines pour voir ce film » vaut mieux qu’une disparition.`,
      ] },
      { heading: 'La première image vaut plus que le sixième formulaire', body: [
        `Quelqu’un vient d’installer votre application, parce qu’un ami lui a parlé de la série. Il reste entre cette personne et l’image une pile de pages : un compte, une adresse à confirmer, un profil, des questions.`,
        `Chacune a été demandée par quelqu’un, pour une bonne raison. **Décochez-les une par une, et regardez le film se rapprocher.** Les secondes et les appuis sont des valeurs d’exemple.`,
      ], visual: 'etapes', after: [
        `Jeudi soir, il y avait six pages : 2 min 55 s et 28 appuis avant l’image. Cinq d’entre elles pouvaient attendre la fin de l’épisode.`,
        `**Soyons honnêtes : quand l’œuvre est payante, le paiement passe avant le film.** Il reste alors un compte et le choix d’une formule : 1 min 05 s et 12 appuis dans l’exemple, plus le paiement lui-même. Le profil, les goûts, les notifications et le film de présentation attendent. L’adresse aussi, si l’écran la réaffiche pour la vérifier d’un coup d’œil.`,
        `Une première scène ouverte à tous aide encore plus. La personne voit cinq minutes, puis décide. **Chaque page gardée avant le film doit pouvoir répondre à une question : que se passe-t-il si on la pose demain ?**`,
      ] },
      { heading: 'Un compte, un foyer, plusieurs personnes', body: [
        `Une télévision au salon, quatre personnes, un seul abonnement. Un compte paie. Des profils regardent.`,
      ], list: [
        `**Des profils simples.** Un prénom, une langue, un point de reprise. Rien de plus.`,
        `**Un profil pour enfant,** avec un catalogue choisi par une personne de votre équipe, œuvre par œuvre.`,
        `**Aucune surprise par la recherche.** Un titre absent du catalogue enfant n’apparaît ni dans les résultats, ni dans les suggestions, ni à la fin d’un épisode.`,
        `**Sortir du profil enfant demande un code.** Et la lecture s’arrête après quelques épisodes, au lieu d’enchaîner toute la nuit.`,
        `**Une liste d’appareils,** avec leur nom et leur dernière date, et un bouton « déconnecter ». Utile après la vente d’un téléphone ou un séjour à l’hôtel.`,
        `**Un vrai départ.** Fermer son compte se fait en quelques gestes, et l’écran dit ce qui sera effacé.`,
      ], after: [
        `**Testez la recherche du profil enfant avec les titres que vous voulez cacher.** C’est l’essai le plus court de cette page, et l’un des plus importants.`,
      ] },
      { heading: 'Payer : cinq modèles, et ce que l’on voit à la fin', body: [
        `Avant de parler du bouton, choisissez le modèle. Il change la fiche des droits, le catalogue et les applications.`,
      ], list: [
        `**L’abonnement.** Il demande des ajouts réguliers. Revoyez la figure du catalogue avant de le choisir.`,
        `**La location.** Un film, un délai pour commencer, un délai pour finir. Affichez les deux.`,
        `**L’achat.** « Pour toujours » dépend de vos propres contrats. Dites exactement ce que la personne garde.`,
        `**Un partenaire** qui soutient une série, et dont le nom apparaît clairement.`,
        `**Gratuit, avec un financement public ou associatif.** Moins de paiement, plus de comptes à rendre sur l’usage.`,
      ], after: [
        `Les moyens de payer en Algérie sont listés, avec leurs sources, dans [les solutions de paiement en ligne](${L.paiement}). Cette page ne donne aucun prix.`,
        `**Dans une application, chaque magasin a ses règles : lisez-les avant de dessiner l’écran de paiement.** Celles d’[Apple](${L.apple}) demandent l’achat intégré pour débloquer des fonctions ou des contenus dans l’application, et prévoient des cas à part, dont celui des applications qui donnent accès à des vidéos déjà achetées. Elles demandent aussi que l’application soit déposée par la personne ou la société qui possède les droits, ou qui en a la licence. Celles de [Google Play](${L.gplay}) demandent son système de facturation pour l’accès payant à des contenus numériques, avec des exceptions, et citent les abonnements vidéo parmi les exemples. Le reste du chemin vers les magasins est [ici](${L.publier}).`,
        `**Le jour où l’abonnement finit, l’écran reste poli :** la date, ce qui n’est plus accessible, ce qui est gardé, et un bouton pour revenir. Votre liste et vos points de reprise attendent. Une personne bien traitée ce jour-là peut revenir en janvier.`,
      ] },
      { heading: 'Le téléphone d’abord', body: [
        `Un trajet, une salle d’attente, une cuisine. Le téléphone n’est pas une petite télévision : il a une batterie, un forfait et un seul pouce disponible.`,
      ], list: [
        `**Télécharger pour le trajet.** Le choix de la version, la place occupée, et la date à laquelle la copie s’efface, écrits avant l’appui.`,
        `**« Économiser les données », en mégaoctets.** Avec les débits de notre exemple, une heure pèse 180 Mo en version 240, 360 Mo en 360, 720 Mo en 480, 1 440 Mo en 720 et 2 880 Mo en 1080. « Qualité moyenne » ne dit rien. « 720 Mo par heure » permet de choisir.`,
        `**Une seule main.** Pause, dix secondes en arrière et sous-titres à portée du pouce, en bas.`,
        `**L’écran qui tourne** sans perdre la seconde en cours, et un verrou pour la personne allongée.`,
        `**Reprendre ailleurs.** Le film arrêté dans le bus à la douzième minute continue au salon, à la douzième minute.`,
        `**Un appel arrive.** Le film se met en pause, et ne repart pas tout seul à plein volume.`,
      ], after: [
        `**Essayez avec un téléphone ordinaire, pas avec celui de l’équipe.** Une application qui se ferme pendant un film a des causes précises, traitées [dans cette page](${L.plante}). Pour nos propres applications, voyez [ce que nous faisons sur mobile](${L.mobile}).`,
      ] },
      { heading: 'La télévision et le web : quatre flèches, puis une adresse', body: [
        `Devant une télévision, on est à trois mètres, avec quatre flèches et un bouton. Une application de téléphone agrandie n’y marche pas. C’est un travail à part.`,
      ], list: [
        `**De grandes lettres, peu de mots,** et un cadre bien visible autour de l’image choisie.`,
        `**Toujours un chemin.** Depuis n’importe quel point, les quatre flèches mènent quelque part, et le bouton « retour » revient d’un seul pas.`,
        `**Se connecter avec un code.** La télévision affiche quelques caractères, la personne les saisit sur son téléphone. Personne n’écrit une adresse avec des flèches.`,
        `**Des appareils nommés.** Il y a plusieurs familles de télévisions, avec des outils différents. Écrivez lesquelles sont prises en charge, et depuis quelle année.`,
        `**Le web, pour tout le reste.** Un lien envoyé dans un message s’ouvre sans rien installer. C’est aussi là que l’on découvre une œuvre.`,
      ], after: [
        `**Un ordre raisonnable : le web et le téléphone, puis une seule famille de télévisions.** Ajoutez la suivante quand votre public la demande.`,
      ] },
      { heading: 'Chercher un film que l’on écrit de cinq façons', body: [
        `Un prénom algérien peut s’écrire en lettres arabes, en lettres latines, avec un « ou » ou un « u ». La personne tape comme elle parle. La recherche doit suivre.`,
      ], list: [
        `**Les variantes d’écriture,** en arabe et en latin, avec les fautes ordinaires. La méthode complète est dans [la recherche en arabe, français et darija](${L.recherche}).`,
        `**Les personnes créditées.** Réalisation, jeu, musique, image. On cherche un film par la personne qui l’a fait.`,
        `**Une réponse quand il n’y a rien.** « Nous n’avons pas ce titre. En voici trois du même lieu. »`,
        `**Une page par œuvre, lisible par les moteurs de recherche.** Google conseille [une page dédiée à chaque vidéo](${L.gvideo}), avec un titre et une description qui lui sont propres, et décrit des données à ajouter quand la vidéo est derrière un abonnement.`,
        `**Un résumé qui ne raconte pas la fin.**`,
      ], after: [
        `Et les recommandations ? **Commencez par un choix humain.** « Cinq films sur la mer, choisis par notre équipe » aide plus qu’un calcul sans historique. Une machine pourra proposer plus tard, avec une raison visible : « parce que vous avez vu tel film ». Gardez un bouton pour dire non.`,
      ] },
      { heading: 'Le bureau de l’équipe : déposer, dater, valider', body: [
        `Le public ne voit jamais cet écran. C’est pourtant lui qui décide si la plateforme vit encore dans un an.`,
      ], preOrdered: [
        `**Le dépôt.** Un gros fichier envoyé depuis une connexion ordinaire peut se couper. L’envoi reprend où il s’était arrêté.`,
        `**Un état clair pour chaque œuvre :** reçue, en préparation, à relire, prête, publiée, retirée. Un seul mot, visible partout.`,
        `**Une date prévue.** « Jeudi, 21 h », avec le fuseau horaire écrit.`,
        `**Deux personnes pour publier.** Une prépare, une autre valide. La fiche des droits incomplète bloque le bouton, et dit quel champ manque.`,
        `**Une correction qui passe partout.** Un nom mal écrit se corrige une fois, et change sur le téléphone, le web, la télévision et dans la recherche.`,
        `**Retirer en un geste.** Un appel arrive à 18 h : l’œuvre disparaît de partout, la raison est notée, et la fiche reste.`,
      ], after: [
        `**Demandez à voir ce dernier geste pendant la démonstration, avec un chronomètre.** Les droits de chaque personne de l’équipe, et le journal de ce qui a changé, sont expliqués [ici](${L.roles}).`,
      ] },
      { heading: 'Quatre nombres à suivre, et un à définir avant de signer', body: [
        `Un tableau de bord peut afficher cent courbes. Quatre nombres disent si la soirée s’est bien passée, à condition d’écrire leur définition.`,
      ], preOrdered: [
        `**Les lectures commencées.** Une personne a appuyé, et une image est apparue.`,
        `**Les lectures qui échouent au départ.** Elle a appuyé, et rien n’est venu. Rangez-les par appareil et par version de l’application.`,
        `**Les arrêts pendant le film.** Le temps passé devant le cercle, divisé par le temps regardé.`,
        `**La part regardée d’une œuvre.** Où les gens s’arrêtent. Une chute à la même minute peut venir du film, ou d’un morceau abîmé.`,
      ], after: [
        `**Ce qu’il ne faut pas collecter :** la position exacte, les contacts, ce que la personne fait dans d’autres applications, et l’historique d’un enfant pour lui vendre quelque chose.`,
        `**Reste le compte des visionnages, promis au propriétaire d’une œuvre.** Dix secondes, est-ce un visionnage ? Et la même personne, deux fois le même soir ? Et une lecture hors connexion ? Écrivez la définition dans le contrat, avant de signer. Faites sortir le relevé de votre bureau d’équipe, avec la même définition en haut de la page.`,
      ] },
      { heading: 'Ce que l’on regarde en dit beaucoup', body: [
        `Une liste de films regardés peut parler de santé, de foi, d’un deuil, d’un projet de départ. Elle mérite plus de soin qu’une statistique.`,
      ], list: [
        `**Garder peu.** Le point de reprise et la liste sont utiles. L’heure exacte de chaque pause ne l’est pas.`,
        `**Laisser effacer.** Un titre, ou tout l’historique, d’un geste et sans justification.`,
        `**Montrer qui voit quoi.** L’équipe éditoriale voit des totaux. L’aide aux abonnés voit un compte, sur demande, avec une trace.`,
        `**Séparer les profils.** Dans un foyer, chacun voit sa propre liste.`,
        `**Écrire une durée** pour chaque donnée, et l’effacement automatique qui va avec.`,
      ], after: [
        `**Des commentaires sous les films ? À l’ouverture, nous conseillons de ne pas en mettre.** Il faut quelqu’un pour les lire, le soir et le week-end, dans plusieurs langues. Une adresse de contact et une question posée après le film suffisent pour commencer.`,
        `Pour les données personnelles, et surtout celles des enfants, posez la question à un professionnel avant d’ouvrir. Nous n’en résumons pas les règles.`,
      ] },
      { heading: 'Une télévision en ligne : demander avant de construire', body: [
        `Une chaîne qui diffuse vers le public, un média qui filme l’actualité, un service audiovisuel ouvert à tous : selon votre projet, une autorisation peut être nécessaire.`,
      ], preOrdered: [
        `**Décrivez votre service en une page :** ce que l’on voit, en direct ou non, pour qui, depuis quel pays, et qui le finance.`,
        `**Demandez à l’autorité compétente** si ce service a besoin d’une autorisation. Gardez la réponse écrite.`,
        `**Demandez à un professionnel** ce que cette réponse vous permet, et ce qu’elle change dans la grille.`,
        `**Construisez ensuite.** La réponse peut modifier le nom, l’hébergement ou la forme du direct.`,
      ], after: [
        `**Nous sommes une société de logiciel. Nous ne savons pas répondre à la place de l’autorité.** Un prototype fermé, montré à dix personnes de votre équipe, permet d’avancer pendant que la question suit son chemin.`,
      ] },
      { heading: 'Et la musique ?', body: [
        `Une plateforme de streaming musical ressemble à une plateforme vidéo, avec deux différences qui changent le projet.`,
      ], list: [
        `**Les droits sont au moins doubles :** l’œuvre, c’est-à-dire la mélodie et les paroles, et l’enregistrement que l’on entend. Ils peuvent appartenir à des personnes différentes.`,
        `**L’écran est éteint.** La lecture continue dans une poche, avec des boutons sur l’écran verrouillé, et reprend après un appel.`,
      ], after: [
        `**Commencez avec un seul label, ou avec les artistes qui vous ont signé un accord.** L’écoute sans image, le direct et la réécoute sont traités dans [l’application radio](${L.radio}).`,
      ] },
      { heading: 'L’IA dans la salle de montage : proposer, jamais publier', body: [
        `Une machine peut faire gagner du temps à votre équipe, sur des tâches que l’on relit ensuite.`,
      ], preOrdered: [
        `**Un premier jet de sous-titres,** corrigé par une personne. En darija, mesurez-le sur vos propres films avant de compter dessus. La méthode est [là](${L.transcription}).`,
        `**Des chapitres proposés,** avec un titre que quelqu’un accepte ou change.`,
        `**Un passage retrouvé dans l’archive.** « Le moment où l’on parle du vieux port. » La machine propose trois extraits, la personne ouvre et vérifie.`,
        `**Un modèle privé pour les œuvres pas encore sorties.** Un épisode inédit ne part pas chez n’importe quel service. Une [IA privée](${L.llm}) peut tourner sur vos serveurs ou en Europe. Voyez [nos systèmes d’IA](${L.ai}).`,
      ], after: [
        `Et ce qu’elle ne doit pas faire :`,
      ], ordered: [
        `**Publier seule.** Une personne valide, toujours.`,
        `**Imiter une voix ou un visage** sans l’accord écrit de la personne concernée.`,
        `**Décider d’un droit.** Elle peut signaler un champ vide. Elle ne peut pas le remplir.`,
      ] },
      { heading: 'Prête, assemblée, ou sur mesure', body: [
        `Trois réponses honnêtes, de la plus légère à la plus longue.`,
      ], preOrdered: [
        `**Une plateforme toute prête** convient à un catalogue simple, avec un abonnement et vos couleurs. Vérifiez l’arabe de droite à gauche, les moyens de paiement acceptés ici, l’export de vos abonnés, et ce qui se passe le jour où vous partez.`,
        `**Des composants ouverts, assemblés,** conviennent si vous avez quelqu’un pour les surveiller. La préparation, le lecteur et les formats existent. Le travail est dans les liens entre eux, les droits et le bureau de l’équipe.`,
        `**Le sur-mesure se discute** quand vos droits sont particuliers, quand l’archive a sa propre logique, quand les vidéos sont internes, quand il faut relier un club, une billetterie ou un intranet, ou quand vos données doivent rester chez vous.`,
      ], after: [
        `**Un mélange est possible et raisonnable :** louer la préparation et les relais, construire le catalogue, les droits et les applications. Dans tous les cas, gardez les originaux et les fiches dans un endroit qui vous appartient.`,
      ] },
      { heading: 'Trois dépenses qui montent avec le succès', body: [
        `Une page de texte pèse peu, même lue mille fois. Un film pèse à chaque lecture. Trois dépenses grandissent, et chacune a son moteur.`,
      ], list: [
        `**Le stockage** suit le nombre d’heures, multiplié par le nombre de versions. Dans notre exemple, un épisode de 50 minutes prend 4 650 Mo avec les cinq versions, plus l’original.`,
        `**La préparation** suit les heures ajoutées, et celles que l’on refait quand une nouvelle version est décidée.`,
        `**La livraison** suit les heures regardées. C’est celle qui surprend : un film qui plaît coûte plus qu’un film oublié.`,
      ], after: [
        `**Demandez que chacune soit présentée « par heure regardée »,** avec trois scénarios : une petite soirée, une bonne, et une première. Demandez aussi un seuil d’alerte, et ce qui se passe quand il est atteint. Pour savoir où placer les serveurs, voyez [Algérie ou Europe](${L.heberger}), puis les listes des [hébergeurs](${L.hebergeurs}) et des [centres de données](${L.dc}).`,
      ] },
      { heading: 'L’essai : un vieux téléphone, minuit, et deux heures sans pause', body: [
        `Une démonstration se fait au bureau, sur une bonne connexion, avec un film de deux minutes. Votre essai commence après.`,
      ], preOrdered: [
        `**Un vieux téléphone,** avec peu de place libre, pendant un épisode entier.`,
        `**Un réseau faible,** réglé exprès. L’image baisse, le film continue.`,
        `**Un changement de réseau au milieu.** On quitte le wifi de la maison en marchant, sans toucher à l’écran.`,
        `**Une télévision, deux heures sans pause.** Le son et l’image sont-ils encore ensemble à la fin ?`,
        `**Un sous-titre arabe avec un nombre et un nom latin** dans la même ligne.`,
        `**Un droit qui finit à minuit,** pendant que quelqu’un regarde. Que voit cette personne à minuit une ? Et sa copie téléchargée, le lendemain, sans connexion ?`,
        `**Une première répétée,** avec le nombre de personnes attendu, puis le double.`,
        `**Une erreur de l’équipe.** Le mauvais épisode est en ligne. Combien de temps pour le retirer partout ?`,
      ], after: [
        `**Faites venir trois personnes qui n’ont jamais vu l’application.** Donnez-leur un titre à trouver, et taisez-vous. L’endroit où elles hésitent est votre prochaine correction.`,
      ] },
      { heading: 'Les cas où il vaut mieux ne pas construire', body: [
        `Voici quand nous conseillons d’attendre, ou de faire plus simple.`,
      ], list: [
        `**Vous n’avez pas encore les accords écrits.** Commencez par eux. Sans œuvre, il n’y a rien à montrer.`,
        `**Tout est gratuit et ouvert,** et vous cherchez surtout à être vu. Allez là où le public se trouve déjà.`,
        `**Le catalogue tient dans un mois.** Vendez un film, ou une série limitée, avant de vendre un abonnement.`,
        `**Personne n’est libre pour publier chaque semaine.** Une plateforme sans équipe s’arrête en silence.`,
        `**Vous attendez la réponse de l’autorité compétente.**`,
        `**Vous voulez une application « comme telle autre », avec tout.** Choisissez un seul geste, et faites-le mieux.`,
      ], after: [
        `**Une chose à faire jeudi prochain, sans aucun logiciel :** prenez votre plus beau film, un téléphone ordinaire et une connexion mobile, dehors. Comptez les secondes avant la première image, puis les arrêts. Ces deux nombres sont le début de votre cahier des charges.`,
      ] },
      { heading: 'Vingt mots pour la personne de l’informatique', body: [
        `À lire avant la réunion, pour poser de bonnes questions.`,
      ], list: [
        `**Segment.** Un morceau de film, de quelques secondes.`,
        `**Manifest ou playlist.** La liste qui dit quels morceaux lire, dans quel ordre, et en quelles versions.`,
        `**Bitrate ladder.** L’échelle des versions, de la plus légère à la plus fine.`,
        `**HLS, MPEG-DASH.** Deux façons publiées de décrire ces listes et ces morceaux.`,
        `**CMAF.** Un format de morceaux pensé pour servir aux deux.`,
        `**H.264, HEVC, AV1.** Des codecs, c’est-à-dire des façons de réduire l’image. Vérifiez lesquels vos appareils savent lire.`,
        `**Transcoding.** Fabriquer les versions à partir de l’original.`,
        `**FFmpeg.** Un outil libre qui sait le faire.`,
        `**CDN.** Le réseau de points relais.`,
        `**Origin shield.** Un relais placé devant l’origine, pour qu’elle ne réponde qu’une fois.`,
        `**Signed URL.** Une adresse qui expire.`,
        `**DRM.** Widevine, FairPlay et PlayReady sont trois systèmes de gestion des droits.`,
        `**Encrypted Media Extensions.** L’interface du navigateur pour dialoguer avec eux.`,
        `**SRT, RTMP.** Des façons d’envoyer le signal du direct vers le serveur.`,
        `**Low latency.** Un direct avec moins de retard, et moins de réserve.`,
        `**WebVTT.** Le fichier de sous-titres et de chapitres.`,
        `**LUFS.** L’unité du volume ressenti.`,
        `**QoE.** La qualité vécue : départ, arrêts, finesse de l’image.`,
        `**Watermark.** La marque liée à une copie.`,
        `**Geo-restriction.** L’ouverture d’une œuvre selon un pays estimé.`,
      ] },
      { heading: 'Construire, une preuve à la fois', body: [
        `Aucune durée ici. À chaque étape, une chose que vous pouvez vérifier vous-même.`,
      ], preOrdered: [
        `**Dix œuvres et leur fiche complète.** Preuve : une personne extérieure lit chaque fiche et dit si l’on peut publier.`,
        `**La préparation.** Preuve : un fichier déposé devient cinq versions, et un fichier abîmé est refusé avec une phrase claire.`,
        `**Le lecteur sur le web et le téléphone.** Preuve : le trajet en bus, du départ à l’arrivée, sans toucher à l’écran.`,
        `**Le bureau de l’équipe.** Preuve : une publication à deux, puis un retrait partout, chronométré.`,
        `**Les comptes et l’accès.** Preuve : le profil enfant ne trouve pas un titre caché.`,
        `**Le paiement, si l’œuvre est payante.** Preuve : un paiement refusé, puis repris, et un seul abonnement.`,
        `**Une petite première, avec des invités.** Preuve : les quatre nombres du matin suivant, avec leur définition.`,
        `**Une famille de télévisions.** Preuve : une personne se connecte avec un code, sans aide.`,
      ], after: [
        `Le direct, les autres télévisions et les recommandations viennent quand ces huit preuves existent. **La quatrième étape est déjà utile seule : une équipe qui publie et retire sans appeler personne.**`,
      ] },
      { heading: 'Votre projet, sur une seule page', body: [
        `Recopiez ces lignes, répondez en quelques mots, et envoyez la même feuille à chaque entreprise.`,
      ], preOrdered: [
        `**Votre projet :** films, chaîne, club, archive, vidéos internes, abonnement.`,
        `**Les œuvres :** combien d’heures aujourd’hui, combien par semaine ensuite.`,
        `**Les droits :** ce que vous possédez, ce que l’on vous prête, ce qui manque.`,
        `**Le public :** quels pays, quelles langues, quels téléphones.`,
        `**La soirée la plus chargée :** combien de personnes au même moment, au mieux de ce que vous savez.`,
        `**À la demande, en direct, ou chaîne programmée.**`,
        `**Le modèle :** abonnement, location, achat, partenaire, gratuit.`,
        `**Les moyens de paiement** voulus, et depuis quels pays.`,
        `**Les appareils,** dans l’ordre d’importance.`,
        `**Les pistes sonores et les sous-titres,** et qui les relit.`,
        `**Ce que chaque propriétaire exige** comme protection.`,
        `**Qui dépose, qui valide, qui retire.**`,
        `**Les nombres à rendre** aux propriétaires, avec leur définition.`,
        `**Ce que l’on garde sur les gens, et jusqu’à quand.**`,
        `**Au nom de qui** seront le code et les comptes.`,
      ], after: [
        `La version longue s’écrit avec [le cahier des charges](${L.cahier}). Pour peser un service existant face au sur-mesure, voyez [comment décider](${L.choisir}).`,
      ] },
      { heading: 'Les meilleures entreprises pour créer une plateforme de streaming en Algérie', body: [
        `Cette page ne classe personne. Et disons-le franchement : **nous n’avons pas vérifié lesquelles de ces entreprises ont déjà construit une plateforme vidéo.** Voici des listes avec leurs sources, selon ce que vous cherchez.`,
      ], list: [
        `**Une application pour votre public :** les [entreprises de développement d’application](${L.apps}).`,
        `**Un service par abonnement :** le [développement de SaaS](${L.saas}).`,
        `**Un logiciel à votre façon :** le [développement de logiciel sur mesure](${L.sm}).`,
        `**Un site qui présente vos œuvres :** les [agences de création de site web](${L.web}).`,
        `**Vendre des contenus numériques sans construire :** les [plateformes de produits numériques](${L.numeriques}).`,
        `**Un paiement en ligne :** les [solutions de paiement](${L.paiement}).`,
        `**Un endroit pour les serveurs :** les [hébergeurs](${L.hebergeurs}) et les [centres de données](${L.dc}).`,
      ], after: [
        `Puis sept questions, à toutes, la nôtre comprise. **Demandez une démonstration plutôt qu’une réponse.**`,
      ], ordered: [
        `**« Voici notre film. Montrez-nous ses versions, et la liste des morceaux. »**`,
        `**« Lisez-le sur ce vieux téléphone, puis coupez le wifi. Que se passe-t-il ? »**`,
        `**« Le droit finit ce soir à minuit. Montrez-nous l’écran de minuit une. »**`,
        `**« Combien de personnes au même moment, et comment l’avez-vous mesuré ? »**`,
        `**« Le mauvais épisode est en ligne. Retirez-le partout, devant nous. »**`,
        `**« Que coûte une heure regardée, un soir calme et un soir de première ? »**`,
        `**« Nous partons dans un an. Rendez-nous les originaux, les fiches et la liste des abonnés. »**`,
      ] },
      { heading: 'Symloop, et la page suivante', body: [
        `Symloop est une société de logiciel à Alger et à Sétif, avec plus de 100 projets livrés. Elle construit des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA, dont des IA privées, sur les serveurs du client ou en Europe. **Les œuvres, les licences et les points relais viennent d’ailleurs : de vous, de vos partenaires, de fournisseurs choisis avec vous. Notre métier est le logiciel qui les relie.**`,
        `Quatre points à connaître avant de nous écrire.`,
      ], list: [
        `**Un périmètre écrit avant de commencer.** Les versions, la fiche des droits, la page d’attente et le retrait en un geste y ont leur place. Si un point compte pour vous, demandez qu’il y figure.`,
        `**Une démonstration toutes les deux semaines.** Venez avec la personne qui publiera chaque jeudi. Ses questions sont les bonnes.`,
        `**Le code et les comptes au nom du client.** Pour une autre règle, faites-la écrire dans le périmètre.`,
        `**Une note de 5,0 sur Clutch,** à lire à la source.`,
      ], after: [
        `Voyez [le développement de logiciels](${L.soft}), puis [écrivez-nous](${L.contact}) avec trois choses : une œuvre dont vous avez les droits, sa fiche même incomplète, et la soirée la plus chargée que vous imaginez. **Pas besoin d’un cahier des charges terminé pour commencer à parler.**`,
      ] },
      { heading: 'Douze questions sur la création d’une plateforme de streaming', faq: [
        { q: 'Comment créer une plateforme de streaming ?', a: `Commencez par dix œuvres dont vous avez les droits, avec leur fiche. Préparez chaque film en plusieurs versions coupées en morceaux, construisez le lecteur web et mobile, puis le bureau de l’équipe, les comptes et le paiement. Répétez une petite première avant d’ouvrir à tout le monde.` },
        { q: 'Comment créer une chaîne TV en ligne ?', a: `Décrivez votre service et demandez à l’autorité compétente s’il lui faut une autorisation, avant de construire. Ensuite, une chaîne programmée est un bon début : des vidéos prêtes, enchaînées selon une grille. Le direct vient après, avec une deuxième source et une personne de garde.` },
        { q: 'Comment créer un site de streaming légal ?', a: `Ne publiez que des œuvres dont vous avez les droits, avec une preuve écrite. Chaque fiche dit le propriétaire, les pays, les dates, les langues, la musique, les personnes filmées et les usages permis. Faites relire vos contrats par un professionnel spécialisé.` },
        { q: 'Qu’est-ce qu’une plateforme VOD ?', a: `VOD veut dire vidéo à la demande : l’œuvre attend, et la personne choisit quand la regarder. La plateforme réunit un catalogue, des droits, des comptes, un lecteur et des applications. Le modèle peut être un abonnement, une location, un achat ou un accès gratuit.` },
        { q: 'Quelles versions d’un film faut-il préparer ?', a: `Plusieurs, dont une très légère. Dans notre exemple, la version 1080 seule sert 5 personnes sur 20. Avec la version 240 en plus, 19 regardent, pour 150 Mo de plus sur le disque. Mesurez les connexions et les écrans de votre public avant de fixer la liste.` },
        { q: 'Combien de personnes peuvent regarder en même temps ?', a: `Multipliez le débit par personne par le nombre de personnes. Dans notre exemple, 1 200 personnes demandent 3 000 Mbit/s, et le serveur d’origine est plein à 400. Des points relais répondent à sa place pour une grande part des morceaux. Répétez la soirée avant de l’annoncer.` },
        { q: 'Combien de films faut-il pour ouvrir ?', a: `Comptez plutôt les ajouts. Dans notre exemple, 60 heures qui plaisent, avec 2 heures nouvelles par semaine, durent 15 semaines pour une personne qui regarde 6 heures par semaine. Un petit catalogue sur un seul sujet, avec un jour de sortie fixe, est un choix honnête.` },
        { q: 'Peut-on empêcher la copie d’un film ?', a: `Non, pas entièrement. Un lien qui expire, une limite d’écrans, un chiffrement et un filigrane compliquent la copie, ou aident à retrouver son origine. Personne ne peut empêcher de filmer un écran. Protégez au niveau demandé par le propriétaire, sans gêner la personne qui paie.` },
        { q: 'Est-ce que cela marche avec une connexion faible ?', a: `Oui, si une version légère existe et si le lecteur change de version pendant le film. En dessous d’un certain débit, rien ne passe : proposez alors le téléchargement à la maison, ou le son seul. Testez dehors, avec un téléphone ordinaire.` },
        { q: 'Une application pour la télévision demande-t-elle un travail à part ?', a: `Oui. On la regarde de loin, avec quatre flèches et un bouton, et chaque famille de télévisions a ses outils. Commencez par le web et le téléphone, puis ajoutez une seule famille, avec une connexion par code.` },
        { q: 'Peut-on faire payer les abonnés en dinars ?', a: `Des solutions de paiement en ligne existent en Algérie. Elles sont listées avec leurs sources sur notre page consacrée aux paiements, liée plus haut. Vérifiez auprès de chacune si elle accepte l’abonnement, et lisez les règles des magasins d’applications avant de dessiner l’écran.` },
        { q: 'Qui peut développer une plateforme de streaming en Algérie ?', a: `Une société de logiciel pour le catalogue, les droits, les applications et le bureau de l’équipe, avec des fournisseurs pour les relais et l’hébergement. Cette page renvoie vers des listes avec leurs sources, sans classer personne. Posez les sept questions à chacune, la nôtre comprise.` },
      ] },
    ],
    pullQuotes: [
      { after: 5, text: 'La page la plus petite est celle qui a fait entrer le plus de monde.' },
      { after: 11, text: 'Une belle image ne dit pas à qui elle est.' },
      { after: 15, text: 'Chaque page gardée avant le film doit mériter sa place.' },
    ],
    cta: { eyebrow: 'La page suivante', title: 'Combien de secondes avant votre première image ?', body: 'Comptez-les une fois, dehors, avec un téléphone ordinaire, puis racontez-nous. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: L.radio, kind: 'Son', name: 'Créer une application radio' },
      { href: L.formation, kind: 'Cours', name: 'Créer une plateforme de formation en ligne' },
      { href: L.biblio, kind: 'Livres', name: 'Créer une bibliothèque numérique' },
      { href: L.billet, kind: 'Événement', name: 'La billetterie et le contrôle à la porte' },
      { href: L.transcription, kind: 'IA', name: 'Transcrire de l’audio en texte' },
      { href: L.recherche, kind: 'Recherche', name: 'Une recherche qui comprend arabe, français et darija' },
    ] },
  },
  en: {
    kind: 'Films, channels, clubs, archives, internal videos · Versions, rights, apps · Algeria · 2027',
    title: 'Create a streaming platform in Algeria (2027): video app, VOD, online TV channel and subscribers',
    dek: 'Thursday, 21:00, first showing of a series. Perfect in the office, a turning circle on the bus. Here is how to create a streaming platform where the film is cut into pieces, every work knows its rights, and the first image comes quickly.',
    publishedAt: 'December 2026', readTime: '36 min read', author: 'Symloop', about: ['Create a streaming platform', 'Streaming app development', 'Video on demand platform', 'VOD platform', 'Video platform', 'Online TV channel', 'Legal streaming site', 'Subscription video'],
    intro: [
      `**To create a streaming platform is to prepare each film in several versions, to know what each work allows, and to bring a person to the first image without wearing them out.** The video player you see on the screen is only a small part of the work.`,
      `**Are you simply looking for something to watch tonight? This page is not a list of services, and we have compared none.** And it only deals with works whose rights you hold: rebroadcasting channels, matches or films without their owner’s agreement is not a project we help with.`,
      `The rest is written for a production company, a film maker or a festival; for a television channel or a media outlet that wants its own app; for a club, a federation or an organiser that films its matches; for a cultural institution or an association that keeps an archive; for a company that shows videos to its teams; and for somebody who wants to launch a video-on-demand service.`,
      `**One precision, once only.** The series, the people, the rates, the hours and every count that follows are constructed examples, not measurements. The official pages quoted were read on 28 December 2026.`,
    ],
    sections: [
      { heading: 'Thursday, 21:00: one beautiful file, and a turning circle', body: [
        `The scene is constructed for the example. Thursday, 21:00, first episode of a series. The editor delivered a single file, a beautiful one, put online as it was. In the office, on fibre, it is perfect.`,
        `On a bus, on a phone, a circle turns. Abroad, somebody reads “unavailable”, and not another word. And a person who has just installed the app goes through six screens before the image. At 21:10, they have still seen nothing.`,
      ], after: [
        `Nobody did bad work. ONE file was asked to suit every screen, every connection and every country.`,
        `Take a small drawn notebook, the kind you flip with your thumb. A kite rises, because the pages go by one after the other. Nobody needs the whole notebook at once. **The next page simply has to be in the hand already. A film online works the same way.**`,
        `Five ideas hold the whole page together. A film exists in several versions, cut into small pieces. The evening of a premiere is not an average evening. A work has an owner, a territory and dates. A catalogue runs out. And the first image counts more than the sixth form.`,
      ] },
      { heading: 'Ten videos open to everybody: start with something simpler', body: [
        `You have ten videos, open to everybody, and no subscribers? An existing video service open to everybody and a good web page can be quite enough. You show your films without building anything, and you learn what your audience likes.`,
        `Your own video platform becomes useful when one of these signs appears.`,
      ], list: [
        `**Paid access.** Subscription, rental or purchase, with your own rules.`,
        `**Rights limited** to a country, a period or an audience.`,
        `**Your name on the screen,** and your data in your own hands.`,
        `**Several people who publish,** with an order and approvals.`,
        `**An app for the television in the living room,** as well as the phone.`,
        `**Private videos,** kept for teams, members or partners.`,
      ], after: [
        `**None of these signs? Publish first, and keep a short list:** title, owner, proof, country, end date. It will serve exactly as it is on the day you build.`,
      ] },
      { heading: 'What gets built: six parts', body: [
        `The word “platform” hides six separate jobs. When a quote talks about “a site with a video player”, ask where the other five are.`,
      ], preOrdered: [
        `**Deposit and preparation.** The file from the editor arrives, is checked, then cut into versions and pieces.`,
        `**The catalogue and the rights.** Each work has its record: what it is, whose it is, where and until when it may be watched.`,
        `**Accounts and access.** Who watches, with which plan, on which devices.`,
        `**The player.** It chooses the version, keeps the place, shows the subtitles and changes the language.`,
        `**The apps.** Phone, web, television: three ways of holding the device, so three screens designed separately.`,
        `**The desk of the team.** Deposit, schedule, approve, correct, withdraw.`,
      ], after: [
        `**A useful first version contains a little of all six, for a single type of work.** A superb player without a team desk stops at the first misspelt title.`,
      ] },
      { heading: 'Six projects that do not need the same thing', body: [
        `“Streaming app development”: the same words for very different places. Find yours: the gesture that matters, what is feared, what stops the project.`,
      ], preOrdered: [
        `**Your own films, or those of a festival.** The gesture: opening a premiere at a precise hour. The fear: a black screen in front of the film crew. What stops the project: contracts that say nothing about going online.`,
        `**An online television channel.** The gesture: switching on and seeing what is on now. The fear: a signal cut without anybody noticing. What stops the project: an authorisation requested after building.`,
        `**A club or a federation.** The gesture: finding a match, then one moment of play. The fear: a weak connection at the edge of the pitch. What stops the project: nobody knows who owns the images.`,
        `**An archive.** The gesture: finding a passage in hundreds of hours. The fear: losing the original. What stops the project: tapes digitised without a title or a date.`,
        `**The internal videos of a company.** The gesture: watching three minutes between two tasks. The fear: a video that leaves the building. What stops the project: one more account to remember.`,
        `**Video on demand by subscription.** The gesture: resuming where you stopped. The fear: people who leave in the second month. What stops the project: a catalogue too thin for its rhythm.`,
      ], after: [
        `Some needs have their own page: [courses, exercises and certificates](${L.formation}), [radio and podcasts](${L.radio}), [digitised books](${L.biblio}), [the online newspaper](${L.journal}), [the teams and licences of a club](${L.club}), or [a company intranet](${L.intranet}). Here, we talk about films and videos that people watch.`,
      ] },
      { heading: 'On demand, live, scheduled channel: three things', body: [
        `These three words get mixed up in meetings, and the quote changes with the one you choose.`,
      ], list: [
        `**On demand.** The work waits, the person chooses the hour. Everything is prepared in advance. This is what is called a video on demand platform, or VOD.`,
        `**Live.** The action is happening now. It takes a source, a second source, somebody on duty, and a plan for the cut.`,
        `**The scheduled channel.** Videos that are already prepared, played one after the other following a schedule. Everybody sees the same thing at the same moment. It looks like television, and it is made with files.`,
      ], after: [
        `**To create an online TV channel, the scheduled channel is a good beginning:** the evening is checked in the afternoon. Live comes next, for the moments that deserve it.`,
      ] },
      { heading: 'The flip book: versions, pieces, list', body: [
        `The file from the editor is too heavy to travel as it is. So several versions are made from it, from the lightest to the finest. Then each version is cut into pieces of a few seconds, and a list says in which order to play them.`,
        `The player asks for a piece, shows it, and asks for the next one. The bus enters a tunnel? It takes the next page from a smaller notebook. The [HTTP Live Streaming document, published as RFC 8216](${L.rfc}), describes this: a list of pieces, several streams that are each a different version of the same content, and a player that should switch between them to adapt to the network.`,
        `Here are twenty example people, with their connection and their screen. At the start, only one version is ready, the largest, as on Thursday evening. **Tick the versions, and see who gets the film.** The rates are fixed for the example. They are not settings to copy.`,
      ], visual: 'versions', after: [
        `With version 1080 alone, 5 people out of 20 watch, and 15 wait. Add version 240, the smallest: 19 watch. It weighs 150 MB out of the 2,550 MB on the disk. **The smallest page is the one that let the most people in.**`,
        `Try the reverse. Keep 720 alone: 8 people watch. Add 1080: still 8. Yet the size goes from 1,200 to 3,600 MB. **Adding a larger version helps nobody among those who were stuck.**`,
        `The five versions together give 4,650 MB for 50 minutes, and nobody sees an image less fine than it could be any more. One person still remains outside, with their connection of 0.3 Mbit/s. For them, the answer lies elsewhere: download at home, or listen to the sound alone.`,
        `Each version costs preparation time and space. **Choose them from the phones and connections of your audience, measured during a test,** and not from the finest screen in the office.`,
      ] },
      { heading: 'Preparation: where it runs, and how it is checked', body: [
        `Cutting a film takes a lot of computing. An open tool such as [FFmpeg](${L.ffmpeg}), which presents itself as a complete solution to record, convert and stream audio and video, can do this work. The real question is around it: where, when, and who looks at the result.`,
      ], preOrdered: [
        `**On separate machines.** Preparation does not share the computer that serves the films. Otherwise, a deposit slows the evening down.`,
        `**In a visible queue.** “Episode 3: two files ahead of it.” The team knows whether it can announce the hour.`,
        `**With a priority.** Tonight’s episode goes ahead of the archive from 1998.`,
        `**A check on arrival.** Is the sound there? Is the image whole? Is the length right? A damaged file is refused straight away, with a clear sentence.`,
        `**Three passages watched by a person:** the beginning, the middle, the end. A voice can drift slowly, and the beginning alone does not show it.`,
        `**The original kept intact, elsewhere.** In a few years, other versions will be needed. They will be made from it.`,
      ], after: [
        `**Set a simple rule: no public announcement until the three passages have been seen.** A premiere is prepared the day before, not at 20:45.`,
      ] },
      { heading: 'Sound: an image is forgiven, a lost voice is not', body: [
        `A phone lying on a table has very small speakers. Music that is too loud eats the voice there. Work on sound is hard to see in a quote. Ask for it.`,
      ], list: [
        `**The same level everywhere.** Between two episodes, nobody should have to rush for the volume button. The perceived loudness is measured, then the whole catalogue is aligned.`,
        `**A voice that stays in front.** Listen to each film once on an ordinary phone, in a kitchen.`,
        `**Several tracks for the same film.** Arabic, Darija, Tamazight, French: the image does not change, the person chooses the voice, and the app remembers it.`,
        `**A spoken description,** when it exists, for people who cannot see the image.`,
        `**Sound alone,** offered when the connection can carry nothing else.`,
      ], after: [
        `**Name the tracks the way people name them.** “Darija” is understood. “Audio 2” is not.`,
      ] },
      { heading: 'Subtitles: a separate file, read again by a person', body: [
        `Subtitles burned into the image can no longer be corrected, searched or translated. A separate file does better. The W3C’s [WebVTT](${L.vtt}) format serves for subtitles, and also for chapters.`,
      ], list: [
        `**One file per language,** added when it is ready, without touching the film.`,
        `**Arabic from right to left,** with its numbers and its Latin names in the right place. This is tested on a real phone and on a television. The method has [its own page](${L.bilingue}).`,
        `**An adjustable size,** and a dark background behind the letters.`,
        `**A person always reads again** what a machine has written. A wrong first name or a missing negation changes a scene.`,
        `**Sounds count too.** The W3C page on [captions for a recorded video](${L.captions}) says so: they identify who is speaking, and note meaningful sound effects, as well as the dialogue. “A door slams” helps the deaf person who is following the story.`,
      ], after: [
        `**Start with your main language, complete and read again.** Three half-corrected languages tire three audiences.`,
      ] },
      { heading: 'The evening of the premiere is not an average evening', body: [
        `On a Tuesday, a few people watch, each at their own hour. On Thursday at 21:00, they all open the same film in the same minute. That is the moment to prepare for.`,
        `If every piece leaves from your origin server, it fills up. The answer is well known: **relay points**, that is, copies of the pieces placed closer to people. The first person asks the origin server for the page, the next ones receive it from the relay.`,
        `**Move the slider.** In the example, each person asks for 2.5 Mbit/s, the origin carries 1,000 Mbit/s, and the relays answer for 90% of the pieces. It is a multiplication. It does not predict your evening.`,
      ], visual: 'premiere', after: [
        `With 1,200 people, 3,000 Mbit/s are needed. Without relays, the origin is full from 400 people, and the circle turns for 800. With the relays, only 300 Mbit/s reach it.`,
        `**Relays push the limit back, they do not remove it.** With these same figures, the origin would be full at 4,000 people. And if the relays are empty at 20:59, everybody knocks at the origin at the same time.`,
        `Hence four gestures before the evening.`,
      ], ordered: [
        `**Fill the relays in advance,** with the first pieces of each version.`,
        `**Rehearse the premiere** with simulated players, two days earlier, and note the number at which it breaks.`,
        `**Limit the entries beyond that number,** instead of dropping everybody.`,
        `**Prepare an honest waiting page:** “Many people this evening. Your place is kept, and the episode stays available tomorrow.”`,
      ] },
      { heading: 'Live: the action, then the image, a little later', body: [
        `The goal is scored. Next door, somebody shouts. On your screen, the ball is still in the middle of the pitch. This delay is not a breakdown: the action has to be filmed, cut and sent, and a few pages have to be kept ahead in the hand.`,
        `The delay can be reduced. Fewer pages are then kept ahead, and the slightest weakness of the network shows. **Choose according to the event:** a conference copes well with a delay, a game with answers from the audience much less.`,
      ], list: [
        `**A second source.** Another camera, another encoder, another connection. A backup that depends on the same cable falls with it.`,
        `**A person who watches like the audience,** on a phone, outside the network of the venue.`,
        `**An image prepared for the cut,** with a true sentence: “The signal from the stadium is cut. We are trying to restore it. Next news at 21:20.”`,
        `**The recording, straight afterwards.** Somebody who arrives late goes back to the beginning. The next day, a clean version replaces the live one.`,
        `**The moment when it stops.** Who cuts, at what time, and what people see next.`,
      ], after: [
        `**Hold a mock live broadcast of one hour, in the real place, at the real time.** Unplug the main source in the middle. What you see that day is worth a page of contract. Tickets and checks at the door are covered [elsewhere](${L.billet}).`,
      ] },
      { heading: 'What each work allows, before it is published', body: [
        `Two films look alike in a list. One belongs to you. The other was lent to you for one country and two years. **The platform must know this before the person who watches does.**`,
        `So each work carries a record of eight fields: the owner, the written proof, the countries, the dates, the languages, the music, the people filmed, the allowed uses (watching, downloading, showing an extract).`,
        `**Choose a work from our example catalogue.** Look at the empty fields, the decision, and the sentence a person reads when the work is not open to them.`,
      ], visual: 'droits', after: [
        `Two works out of six can be published. The documentary knows 7 fields out of 8: the music is missing, and that is enough to wait. The series received with only an e-mail knows just one. **A beautiful image does not say who owns it.**`,
        `Notice the sentence. “This film is offered in Algeria only, until 28 February 2029” respects the person. “Error” lets them believe that their phone is broken.`,
        `On the day the right ends, nobody should have to think about it. The system warns the team in advance, withdraws the work at midnight, downloaded copies included, and keeps the record.`,
        `**We summarise no legal rule here.** The last box of the figure is a question to ask a specialised professional, with your contracts on the table.`,
      ] },
      { heading: '“Unavailable in your country”: an estimate, so a possible mistake', body: [
        `To know where somebody is, a platform looks at the address of their connection. It is an estimate. A company that reaches the Internet through another country, a mobile network while travelling, a private connection tool: the answer can be wrong.`,
      ], list: [
        `**Say what you believe.** “Your connection seems to come from a country other than Algeria.”`,
        `**Offer a way out.** A button, “But I am in Algeria”, which opens a short message to the team.`,
        `**Answer with a written rule:** who may correct, for how many days, with what trace.`,
        `**Say it before taking payment.** A work closed in a country is not shown in large on the sales page of that country.`,
        `**Ask for no more than needed.** A country is enough. The exact position of the phone has no place here.`,
      ], after: [
        `**A subscriber leaves on a ten-day trip. What do they see?** Write the answer now, contract by contract. It is better to have it before the first message from somebody who is travelling.`,
      ] },
      { heading: 'Protecting a work without punishing the person who pays', body: [
        `There are four tools. Each one closes a door, and none closes the house.`,
      ], list: [
        `**The signed link that expires.** The address of a piece is valid only for a short time. It prevents an address from being shared. It does not prevent a screen from being filmed.`,
        `**The limit on screens at the same time.** It sets how many screens an account may open at once. It does not say who is in front of the screen.`,
        `**Encryption with rights management, or DRM.** The film travels locked, and the device asks for a key. Plan it when the owner of the work requires it. In a browser, the W3C’s [Encrypted Media Extensions](${L.eme}) interface makes it possible to talk to these systems; it states itself that it defines none.`,
        `**The watermark.** A mark linked to the account or to the copy. It prevents nothing: it helps to find where a copy came from.`,
      ], after: [
        `**Nobody can prevent a screen from being filmed. An offer that promises the opposite is mistaken.** Ask each owner instead what they require, in writing, and protect at that level.`,
        `Then look from the side of the person who pays. A black screen because they changed a cable, an account blocked because a third television was switched on: this person had paid, and they see nothing. **The message offers a solution first:** “Three screens are open. Which one should be closed?”`,
      ] },
      { heading: 'A catalogue runs out', body: [
        `On opening day, the catalogue looks enormous. But a person does not like everything. And what they like, they end up having seen.`,
        `Our example opens with 150 hours. This person likes 40% of them, that is 60 hours. You add 5 hours per week, 2 of which they like. **Change the number of hours they watch.**`,
      ], visual: 'catalogue', after: [
        `At 2 hours per week, something new is always left. At 6 hours, they have seen everything after 15 weeks. At 10 hours, after 7 weeks. **The people who love your service most are the first to empty it.**`,
        `To keep the person who watches 6 hours per week for 52 weeks, 13 hours per week would have to be added, instead of 5. Count this before you count subscribers. These are hours to produce, to buy, to subtitle and to check.`,
        `**There is an honest choice: a small catalogue, a single subject, a fixed day of release.** “A short documentary every Thursday.” The person knows what they are paying for, and when to come back. Show departures too: “two more weeks to see this film” is better than a disappearance.`,
      ] },
      { heading: 'The first image is worth more than the sixth form', body: [
        `Somebody has just installed your app, because a friend told them about the series. Between this person and the image there is still a pile of pages: an account, an address to confirm, a profile, some questions.`,
        `Each one was requested by somebody, for a good reason. **Untick them one by one, and see the film come closer.** The seconds and the taps are example values.`,
      ], visual: 'etapes', after: [
        `On Thursday evening there were six pages: 2 min 55 s and 28 taps before the image. Five of them could wait until the end of the episode.`,
        `**Let us be honest: when the work is paid for, payment comes before the film.** What remains then is an account and the choice of a plan: 1 min 05 s and 12 taps in the example, plus the payment itself. The profile, the tastes, the notifications and the presentation film wait. So does the address, if the screen shows it again so that it can be checked at a glance.`,
        `A first scene open to everybody helps even more. The person sees five minutes, then decides. **Every page kept before the film must be able to answer one question: what happens if it is asked tomorrow?**`,
      ] },
      { heading: 'One account, one household, several people', body: [
        `A television in the living room, four people, a single subscription. An account pays. Profiles watch.`,
      ], list: [
        `**Simple profiles.** A first name, a language, a resume point. Nothing more.`,
        `**A profile for a child,** with a catalogue chosen by a person on your team, work by work.`,
        `**No surprise from the search.** A title absent from the child’s catalogue appears neither in the results, nor in the suggestions, nor at the end of an episode.`,
        `**Leaving the child’s profile takes a code.** And playback stops after a few episodes, instead of running on all night.`,
        `**A list of devices,** with their name and their last date, and a “disconnect” button. Useful after selling a phone or staying at a hotel.`,
        `**A real exit.** Closing an account takes a few gestures, and the screen says what will be erased.`,
      ], after: [
        `**Test the search of the child’s profile with the titles you want to hide.** It is the shortest test on this page, and one of the most important.`,
      ] },
      { heading: 'Paying: five models, and what people see at the end', body: [
        `Before talking about the button, choose the model. It changes the record of rights, the catalogue and the apps.`,
      ], list: [
        `**Subscription.** It asks for regular additions. Look at the catalogue figure again before choosing it.`,
        `**Rental.** One film, a period to start, a period to finish. Show both.`,
        `**Purchase.** “For ever” depends on your own contracts. Say exactly what the person keeps.`,
        `**A partner** who supports a series, and whose name appears clearly.`,
        `**Free, with public or association funding.** Less payment, more reporting on use.`,
      ], after: [
        `The ways to pay in Algeria are listed, with their sources, in [online payment solutions](${L.paiement}). This page gives no price.`,
        `**Inside an app, each store has its rules: read them before drawing the payment screen.** [Apple’s](${L.apple}) ask for in-app purchase to unlock features or content within the app, and provide for separate cases, including apps that give access to videos already purchased. They also ask that the app be submitted by the person or company that owns the rights, or holds the licence. Those of [Google Play](${L.gplay}) ask for its billing system for paid access to digital content, with exceptions, and name video subscriptions among the examples. The rest of the way to the stores is [here](${L.publier}).`,
        `**On the day the subscription ends, the screen stays polite:** the date, what is no longer accessible, what is kept, and a button to come back. Your list and your resume points wait. A person treated well on that day may come back in January.`,
      ] },
      { heading: 'The phone first', body: [
        `A journey, a waiting room, a kitchen. The phone is not a small television: it has a battery, a data plan and a single thumb available.`,
      ], list: [
        `**Download for the journey.** The choice of version, the space used, and the date on which the copy is erased, written before the tap.`,
        `**“Save data”, in megabytes.** With the rates of our example, one hour weighs 180 MB in version 240, 360 MB in 360, 720 MB in 480, 1,440 MB in 720 and 2,880 MB in 1080. “Medium quality” says nothing. “720 MB per hour” makes it possible to choose.`,
        `**One hand only.** Pause, ten seconds back and subtitles within reach of the thumb, at the bottom.`,
        `**A screen that rotates** without losing the current second, and a lock for the person lying down.`,
        `**Resume elsewhere.** The film stopped on the bus at minute twelve continues in the living room, at minute twelve.`,
        `**A call comes in.** The film pauses, and does not start again by itself at full volume.`,
      ], after: [
        `**Try with an ordinary phone, not with the team’s.** An app that closes during a film has precise causes, covered [on this page](${L.plante}). For our own apps, see [what we do on mobile](${L.mobile}).`,
      ] },
      { heading: 'Television and the web: four arrows, then an address', body: [
        `In front of a television, people sit three metres away, with four arrows and one button. An enlarged phone app does not work there. It is separate work.`,
      ], list: [
        `**Large letters, few words,** and a clearly visible frame around the chosen image.`,
        `**Always a path.** From any point, the four arrows lead somewhere, and the “back” button goes back a single step.`,
        `**Sign in with a code.** The television shows a few characters, the person types them on their phone. Nobody writes an address with arrows.`,
        `**Named devices.** There are several families of televisions, with different tools. Write which ones are supported, and from which year.`,
        `**The web, for everything else.** A link sent in a message opens without installing anything. It is also where people discover a work.`,
      ], after: [
        `**A reasonable order: the web and the phone, then a single family of televisions.** Add the next one when your audience asks for it.`,
      ] },
      { heading: 'Searching for a film that people spell five ways', body: [
        `An Algerian first name can be written in Arabic letters, in Latin letters, with an “ou” or a “u”. People type the way they speak. The search has to follow.`,
      ], list: [
        `**Spelling variants,** in Arabic and Latin letters, with ordinary mistakes. The full method is in [search in Arabic, French and Darija](${L.recherche}).`,
        `**The people credited.** Direction, acting, music, photography. People look for a film by the person who made it.`,
        `**An answer when there is nothing.** “We do not have this title. Here are three from the same place.”`,
        `**One page per work, readable by search engines.** Google advises [a dedicated page for each video](${L.gvideo}), with its own title and description, and describes data to add when the video is behind a subscription.`,
        `**A summary that does not give away the ending.**`,
      ], after: [
        `And recommendations? **Start with a human choice.** “Five films about the sea, chosen by our team” helps more than a computation without any history. A machine can make suggestions later, with a visible reason: “because you saw such a film”. Keep a button to say no.`,
      ] },
      { heading: 'The desk of the team: deposit, schedule, approve', body: [
        `The audience never sees this screen. Yet it decides whether the platform is still alive in a year.`,
      ], preOrdered: [
        `**The deposit.** A large file sent from an ordinary connection can be interrupted. The transfer resumes where it stopped.`,
        `**A clear status for each work:** received, in preparation, to review, ready, published, withdrawn. A single word, visible everywhere.`,
        `**A planned date.** “Thursday, 21:00”, with the time zone written down.`,
        `**Two people to publish.** One prepares, another approves. An incomplete record of rights blocks the button, and says which field is missing.`,
        `**A correction that goes everywhere.** A misspelt name is corrected once, and changes on the phone, the web, the television and in the search.`,
        `**Withdraw in one gesture.** A call comes at 18:00: the work disappears from everywhere, the reason is noted, and the record stays.`,
      ], after: [
        `**Ask to see this last gesture during the demonstration, with a stopwatch.** The rights of each person on the team, and the log of what has changed, are explained [here](${L.roles}).`,
      ] },
      { heading: 'Four numbers to follow, and one to define before signing', body: [
        `A dashboard can display a hundred curves. Four numbers say whether the evening went well, provided their definition is written.`,
      ], preOrdered: [
        `**Playbacks started.** A person tapped, and an image appeared.`,
        `**Playbacks that fail at the start.** They tapped, and nothing came. Sort them by device and by version of the app.`,
        `**Stops during the film.** Time spent in front of the circle, divided by time watched.`,
        `**The share of a work that is watched.** Where people stop. A drop at the same minute can come from the film, or from a damaged piece.`,
      ], after: [
        `**What must not be collected:** the exact position, the contacts, what the person does in other apps, and the history of a child in order to sell them something.`,
        `**That leaves the count of viewings, promised to the owner of a work.** Is ten seconds a viewing? And the same person, twice on the same evening? And a playback offline? Write the definition in the contract, before signing. Have the statement come out of your team desk, with the same definition at the top of the page.`,
      ] },
      { heading: 'What people watch says a lot', body: [
        `A list of films watched can speak of health, of faith, of a bereavement, of a plan to leave. It deserves more care than a statistic.`,
      ], list: [
        `**Keep little.** The resume point and the list are useful. The exact time of each pause is not.`,
        `**Let people erase.** One title, or the whole history, in one gesture and without a justification.`,
        `**Show who sees what.** The editorial team sees totals. Subscriber support sees one account, on request, with a trace.`,
        `**Separate the profiles.** In a household, each person sees their own list.`,
        `**Write a period** for each piece of data, and the automatic erasure that goes with it.`,
      ], after: [
        `**Comments under the films? At opening, we advise having none.** Somebody has to read them, in the evening and at the weekend, in several languages. A contact address and one question asked after the film are enough to begin with.`,
        `For personal data, and above all those of children, put the question to a professional before opening. We do not summarise the rules.`,
      ] },
      { heading: 'A television channel online: ask before building', body: [
        `A channel that broadcasts to the public, a media outlet that films the news, an audiovisual service open to everybody: depending on your project, an authorisation may be needed.`,
      ], preOrdered: [
        `**Describe your service on one page:** what people see, live or not, for whom, from which country, and who funds it.`,
        `**Ask the competent authority** whether this service needs an authorisation. Keep the written answer.`,
        `**Ask a professional** what this answer allows you to do, and what it changes in the schedule.`,
        `**Then build.** The answer can change the name, the hosting or the form of the live broadcast.`,
      ], after: [
        `**We are a software company. We cannot answer in place of the authority.** A closed prototype, shown to ten people on your team, lets you move forward while the question takes its course.`,
      ] },
      { heading: 'And music?', body: [
        `A music streaming platform looks like a video platform, with two differences that change the project.`,
      ], list: [
        `**The rights are at least double:** the work, that is, the melody and the words, and the recording people hear. They can belong to different people.`,
        `**The screen is off.** Playback continues in a pocket, with buttons on the lock screen, and resumes after a call.`,
      ], after: [
        `**Start with a single label, or with the artists who have signed an agreement with you.** Listening without an image, live and catch-up are covered in [the radio app](${L.radio}).`,
      ] },
      { heading: 'AI in the editing room: it proposes, it never publishes', body: [
        `A machine can save your team time, on tasks that are read again afterwards.`,
      ], preOrdered: [
        `**A first draft of subtitles,** corrected by a person. In Darija, measure it on your own films before relying on it. The method is [there](${L.transcription}).`,
        `**Proposed chapters,** with a title that somebody accepts or changes.`,
        `**A passage found in the archive.** “The moment when they talk about the old harbour.” The machine proposes three extracts, the person opens them and checks.`,
        `**A private model for works that are not out yet.** An unreleased episode does not go to just any service. A [private AI](${L.llm}) can run on your servers or in Europe. See [our AI systems](${L.ai}).`,
      ], after: [
        `And what it must not do:`,
      ], ordered: [
        `**Publish alone.** A person approves, always.`,
        `**Imitate a voice or a face** without the written agreement of the person concerned.`,
        `**Decide on a right.** It can point out an empty field. It cannot fill it in.`,
      ] },
      { heading: 'Ready-made, assembled, or custom', body: [
        `Three honest answers, from the lightest to the longest.`,
      ], preOrdered: [
        `**A ready-made platform** suits a simple catalogue, with a subscription and your colours. Check Arabic from right to left, the means of payment accepted here, the export of your subscribers, and what happens on the day you leave.`,
        `**Open components, assembled,** suit you if you have somebody to watch over them. Preparation, player and formats exist. The work lies in the links between them, the rights and the desk of the team.`,
        `**Custom software is worth discussing** when your rights are particular, when the archive has its own logic, when the videos are internal, when a club, a ticket office or an intranet has to be connected, or when your data must stay with you.`,
      ], after: [
        `**A mixture is possible and reasonable:** rent the preparation and the relays, build the catalogue, the rights and the apps. In every case, keep the originals and the records in a place that belongs to you.`,
      ] },
      { heading: 'Three costs that rise with success', body: [
        `A page of text weighs little, even when it is read a thousand times. A film weighs at every playback. Three costs grow, and each has its own engine.`,
      ], list: [
        `**Storage** follows the number of hours, multiplied by the number of versions. In our example, a 50-minute episode takes 4,650 MB with the five versions, plus the original.`,
        `**Preparation** follows the hours added, and those made again when a new version is decided.`,
        `**Delivery** follows the hours watched. This is the one that surprises: a film people like costs more than a forgotten one.`,
      ], after: [
        `**Ask for each one to be shown “per hour watched”,** with three scenarios: a small evening, a good one, and a premiere. Ask for an alert threshold too, and what happens when it is reached. To know where to place the servers, see [Algeria or Europe](${L.heberger}), then the lists of [hosting companies](${L.hebergeurs}) and [data centres](${L.dc}).`,
      ] },
      { heading: 'The test: an old phone, midnight, and two hours without a pause', body: [
        `A demonstration takes place in the office, on a good connection, with a two-minute film. Your test starts after that.`,
      ], preOrdered: [
        `**An old phone,** with little free space, for a whole episode.`,
        `**A weak network,** set on purpose. The image drops, the film goes on.`,
        `**A change of network in the middle.** The person walks out of the home wifi, without touching the screen.`,
        `**A television, two hours without a pause.** Are the sound and the image still together at the end?`,
        `**An Arabic subtitle with a number and a Latin name** on the same line.`,
        `**A right that ends at midnight,** while somebody is watching. What does this person see at one minute past midnight? And their downloaded copy, the next day, offline?`,
        `**A rehearsed premiere,** with the number of people expected, then double.`,
        `**A mistake by the team.** The wrong episode is online. How long does it take to withdraw it everywhere?`,
      ], after: [
        `**Invite three people who have never seen the app.** Give them a title to find, and stay silent. The place where they hesitate is your next correction.`,
      ] },
      { heading: 'When it is better not to build', body: [
        `Here is when we advise waiting, or doing something simpler.`,
      ], list: [
        `**You do not have the written agreements yet.** Start with them. Without a work, there is nothing to show.`,
        `**Everything is free and open,** and you mainly want to be seen. Go where the audience already is.`,
        `**The catalogue fits in a month.** Sell a film, or a limited series, before you sell a subscription.`,
        `**Nobody is free to publish every week.** A platform without a team stops in silence.`,
        `**You are waiting for the answer of the competent authority.**`,
        `**You want an app “like that other one”, with everything.** Choose a single gesture, and do it better.`,
      ], after: [
        `**One thing to do next Thursday, without any software:** take your most beautiful film, an ordinary phone and a mobile connection, outdoors. Count the seconds before the first image, then the stops. These two numbers are the beginning of your specification.`,
      ] },
      { heading: 'Twenty words for the IT person', body: [
        `To read before the meeting, in order to ask good questions.`,
      ], list: [
        `**Segment.** A piece of film, a few seconds long.`,
        `**Manifest or playlist.** The list that says which pieces to play, in which order, and in which versions.`,
        `**Bitrate ladder.** The scale of versions, from the lightest to the finest.`,
        `**HLS, MPEG-DASH.** Two published ways to describe these lists and these pieces.`,
        `**CMAF.** A format of pieces designed to serve both.`,
        `**H.264, HEVC, AV1.** Codecs, that is, ways of reducing the image. Check which ones your devices can read.`,
        `**Transcoding.** Making the versions from the original.`,
        `**FFmpeg.** An open tool that can do it.`,
        `**CDN.** The network of relay points.`,
        `**Origin shield.** A relay placed in front of the origin, so that it answers only once.`,
        `**Signed URL.** An address that expires.`,
        `**DRM.** Widevine, FairPlay and PlayReady are three rights management systems.`,
        `**Encrypted Media Extensions.** The browser interface to talk to them.`,
        `**SRT, RTMP.** Ways of sending the live signal to the server.`,
        `**Low latency.** A live broadcast with less delay, and less reserve.`,
        `**WebVTT.** The file of subtitles and chapters.`,
        `**LUFS.** The unit of perceived loudness.`,
        `**QoE.** The quality as experienced: start, stops, fineness of the image.`,
        `**Watermark.** The mark linked to a copy.`,
        `**Geo-restriction.** Opening a work according to an estimated country.`,
      ] },
      { heading: 'Building, one proof at a time', body: [
        `No duration here. At each stage, one thing you can check for yourself.`,
      ], preOrdered: [
        `**Ten works and their complete record.** Proof: an outside person reads each record and says whether the work can be published.`,
        `**Preparation.** Proof: a deposited file becomes five versions, and a damaged file is refused with a clear sentence.`,
        `**The player on the web and the phone.** Proof: the bus journey, from departure to arrival, without touching the screen.`,
        `**The desk of the team.** Proof: a publication by two people, then a withdrawal everywhere, timed.`,
        `**Accounts and access.** Proof: the child’s profile does not find a hidden title.`,
        `**Payment, if the work is paid for.** Proof: a payment refused, then taken again, and a single subscription.`,
        `**A small premiere, with guests.** Proof: the four numbers of the next morning, with their definition.`,
        `**One family of televisions.** Proof: a person signs in with a code, without help.`,
      ], after: [
        `Live, the other televisions and recommendations come when these eight proofs exist. **The fourth stage is already useful on its own: a team that publishes and withdraws without calling anybody.**`,
      ] },
      { heading: 'Your project, on a single page', body: [
        `Copy these lines, answer in a few words, and send the same sheet to each company.`,
      ], preOrdered: [
        `**Your project:** films, channel, club, archive, internal videos, subscription.`,
        `**The works:** how many hours today, how many per week afterwards.`,
        `**The rights:** what you own, what is lent to you, what is missing.`,
        `**The audience:** which countries, which languages, which phones.`,
        `**The busiest evening:** how many people at the same moment, as far as you know.`,
        `**On demand, live, or scheduled channel.**`,
        `**The model:** subscription, rental, purchase, partner, free.`,
        `**The means of payment** you want, and from which countries.`,
        `**The devices,** in order of importance.`,
        `**The sound tracks and the subtitles,** and who reads them again.`,
        `**What each owner requires** as protection.`,
        `**Who deposits, who approves, who withdraws.**`,
        `**The numbers to report** to the owners, with their definition.`,
        `**What is kept about people, and until when.**`,
        `**In whose name** the code and the accounts will be.`,
      ], after: [
        `The long version is written with [the specification guide](${L.cahier}). To weigh an existing service against custom software, see [how to decide](${L.choisir}).`,
      ] },
      { heading: 'The best companies to create a streaming platform in Algeria', body: [
        `This page ranks nobody. And let us say it plainly: **we have not checked which of these companies have already built a video platform.** Here are lists with their sources, according to what you are looking for.`,
      ], list: [
        `**An app for your audience:** [app development companies](${L.apps}).`,
        `**A subscription service:** [SaaS development](${L.saas}).`,
        `**Software made your way:** [custom software development](${L.sm}).`,
        `**A site that presents your works:** [website creation agencies](${L.web}).`,
        `**Selling digital content without building:** [digital product platforms](${L.numeriques}).`,
        `**Online payment:** [payment solutions](${L.paiement}).`,
        `**A place for the servers:** [hosting companies](${L.hebergeurs}) and [data centres](${L.dc}).`,
      ], after: [
        `Then seven questions, for all of them, ours included. **Ask for a demonstration rather than an answer.**`,
      ], ordered: [
        `**“Here is our film. Show us its versions, and the list of pieces.”**`,
        `**“Play it on this old phone, then cut the wifi. What happens?”**`,
        `**“The right ends tonight at midnight. Show us the screen at one minute past.”**`,
        `**“How many people at the same moment, and how did you measure it?”**`,
        `**“The wrong episode is online. Withdraw it everywhere, in front of us.”**`,
        `**“What does one hour watched cost, on a quiet evening and on a premiere evening?”**`,
        `**“We are leaving in a year. Give us back the originals, the records and the list of subscribers.”**`,
      ] },
      { heading: 'Symloop, and the next page', body: [
        `Symloop is a software company in Algiers and Sétif, with more than 100 projects delivered. It builds custom software, iOS and Android apps, web platforms, SaaS and AI systems, including private AI, on the client’s servers or in Europe. **The works, the licences and the relay points come from elsewhere: from you, from your partners, from suppliers chosen with you. Our trade is the software that connects them.**`,
        `Four points to know before writing to us.`,
      ], list: [
        `**A written scope before starting.** The versions, the record of rights, the waiting page and withdrawal in one gesture have their place in it. If a point matters to you, ask for it to be included.`,
        `**A demonstration every two weeks.** Come with the person who will publish every Thursday. Their questions are the right ones.`,
        `**The code and the accounts in the client’s name.** For another rule, have it written in the scope.`,
        `**A rating of 5.0 on Clutch,** to be read at the source.`,
      ], after: [
        `See [software development](${L.soft}), then [write to us](${L.contact}) with three things: a work whose rights you hold, its record even if incomplete, and the busiest evening you can imagine. **You do not need a finished specification to start talking.**`,
      ] },
      { heading: 'Twelve questions about creating a streaming platform', faq: [
        { q: 'How do you create a streaming platform?', a: `Start with ten works whose rights you hold, with their record. Prepare each film in several versions cut into pieces, build the web and mobile player, then the desk of the team, the accounts and the payment. Rehearse a small premiere before opening to everybody.` },
        { q: 'How do you create an online TV channel?', a: `Describe your service and ask the competent authority whether it needs an authorisation, before building. Then a scheduled channel is a good beginning: prepared videos, played one after the other following a schedule. Live comes afterwards, with a second source and somebody on duty.` },
        { q: 'How do you create a legal streaming site?', a: `Publish only works whose rights you hold, with written proof. Each record gives the owner, the countries, the dates, the languages, the music, the people filmed and the allowed uses. Have your contracts read by a specialised professional.` },
        { q: 'What is a video on demand platform?', a: `Video on demand, or VOD, means that the work waits and the person chooses when to watch it. The platform brings together a catalogue, rights, accounts, a player and apps. The model can be a subscription, a rental, a purchase or free access.` },
        { q: 'Which versions of a film should be prepared?', a: `Several, including a very light one. In our example, version 1080 alone serves 5 people out of 20. With version 240 added, 19 watch, for 150 MB more on the disk. Measure the connections and screens of your audience before fixing the list.` },
        { q: 'How many people can watch at the same time?', a: `Multiply the rate per person by the number of people. In our example, 1,200 people ask for 3,000 Mbit/s, and the origin server is full at 400. Relay points answer in its place for a large share of the pieces. Rehearse the evening before announcing it.` },
        { q: 'How many films are needed to open?', a: `Count the additions instead. In our example, 60 hours that a person likes, with 2 new hours per week, last 15 weeks for somebody who watches 6 hours per week. A small catalogue on a single subject, with a fixed day of release, is an honest choice.` },
        { q: 'Can a film be protected from copying?', a: `Not entirely. A link that expires, a limit on screens, encryption and a watermark make copying harder, or help to find where a copy came from. Nobody can prevent a screen from being filmed. Protect at the level the owner asks for, without hindering the person who pays.` },
        { q: 'Does it work on a weak connection?', a: `Yes, if a light version exists and if the player changes version during the film. Below a certain rate, nothing gets through: then offer a download at home, or the sound alone. Test outdoors, with an ordinary phone.` },
        { q: 'Does an app for television need separate work?', a: `Yes. People watch it from a distance, with four arrows and one button, and each family of televisions has its own tools. Start with the web and the phone, then add a single family, with sign-in by code.` },
        { q: 'Can subscribers pay in dinars?', a: `Online payment solutions exist in Algeria. They are listed with their sources on our payment page, linked above. Check with each one whether it accepts subscriptions, and read the rules of the app stores before drawing the screen.` },
        { q: 'Who can develop a streaming platform in Algeria?', a: `A software company for the catalogue, the rights, the apps and the desk of the team, with suppliers for the relays and the hosting. This page points to lists with their sources, and ranks nobody. Put the seven questions to each one, ours included.` },
      ] },
    ],
    pullQuotes: [
      { after: 5, text: 'The smallest page is the one that let the most people in.' },
      { after: 11, text: 'A beautiful image does not say who owns it.' },
      { after: 15, text: 'Every page kept before the film must earn its place.' },
    ],
    cta: { eyebrow: 'The next page', title: 'How many seconds before your first image?', body: 'Count them once, outdoors, with an ordinary phone, then tell us. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. Written scope before starting, a demonstration every two weeks, code and accounts in your name.' },
    related: { label: 'Read also', items: [
      { href: L.radio, kind: 'Sound', name: 'Creating a radio app' },
      { href: L.formation, kind: 'Courses', name: 'Creating an online training platform' },
      { href: L.biblio, kind: 'Books', name: 'Creating a digital library' },
      { href: L.billet, kind: 'Events', name: 'Tickets and checks at the door' },
      { href: L.transcription, kind: 'AI', name: 'Turning audio into text' },
      { href: L.recherche, kind: 'Search', name: 'A search that understands Arabic, French and Darija' },
    ] },
  },
  ar: {
    kind: 'أفلام وقنوات وأندية وأرشيف وفيديوهات داخلية · النسخ والحقوق والتطبيقات · الجزائر · 2027',
    title: 'إنشاء منصة بث في الجزائر (2027): تطبيق فيديو وفيديو حسب الطلب وقناة تلفزيونية على الإنترنت ومشتركون',
    dek: 'الخميس، الساعة 21:00، العرض الأول لمسلسل. الصورة مثالية في المكتب، ودائرة تدور في الحافلة. إليك كيف يتم إنشاء منصة بث يُقطَّع فيها الفيلم، ويعرف فيها كل عمل حقوقه، وتصل فيها الصورة الأولى بسرعة.',
    publishedAt: 'ديسمبر 2026', readTime: '36 دقيقة قراءة', author: 'Symloop', about: ['إنشاء منصة بث', 'تطبيق بث', 'منصة فيديو حسب الطلب', 'منصة فيديو', 'قناة تلفزيونية على الإنترنت', 'موقع بث قانوني', 'فيديو بالاشتراك', 'منصة بث في الجزائر'],
    intro: [
      `**إنشاء منصة بث يعني تحضير كل فيلم في عدة نسخ، ومعرفة ما يسمح به كل عمل، وإيصال المشاهد إلى الصورة الأولى دون إرهاقه.** والمشغّل الذي نراه على الشاشة ليس سوى جزء صغير من العمل.`,
      `**هل تبحث فقط عن شيء تشاهده هذا المساء؟ هذه الصفحة ليست قائمة خدمات، ولم نقارن بين أي منها.** وهي لا تتحدث إلا عن أعمال تملك حقوقها: إعادة بث القنوات أو المباريات أو الأفلام دون موافقة أصحابها ليست مشروعاً نرافقه.`,
      `كُتب ما يلي لشركة إنتاج أو صانع أفلام أو مهرجان؛ ولقناة تلفزيونية أو وسيلة إعلام تريد تطبيقها الخاص؛ ولنادٍ أو اتحادية أو منظّم يصوّر مبارياته؛ ولمؤسسة ثقافية أو جمعية تحفظ أرشيفاً؛ ولشركة تعرض فيديوهات على فرقها؛ ولمن يريد إطلاق خدمة فيديو حسب الطلب.`,
      `**توضيح واحد، مرة واحدة.** المسلسل والمشاهدون وسرعات الاتصال والساعات وكل الأعداد الواردة أدناه أمثلة مركّبة، وليست قياسات. قُرئت الصفحات الرسمية المذكورة يوم 28 ديسمبر 2026.`,
    ],
    sections: [
      { heading: 'الخميس، الساعة 21:00: ملف جميل واحد، ودائرة تدور', body: [
        `المشهد مركّب للمثال. الخميس، الساعة 21:00، الحلقة الأولى من مسلسل. سلّم المونتاج ملفاً واحداً، جميلاً جداً، نُشر كما هو. في المكتب، على الألياف البصرية، الصورة مثالية.`,
        `وفي حافلة، على هاتف، تدور دائرة. وفي الخارج، يقرأ أحدهم «غير متاح»، بلا كلمة أخرى. ومن ثبّت التطبيق للتوّ يعبر ست شاشات قبل الصورة. وعلى الساعة 21:10، لم يرَ شيئاً بعد.`,
      ], after: [
        `لم يُخطئ أحد في عمله. طُلب من ملف واحد أن يناسب كل الشاشات وكل الاتصالات وكل البلدان.`,
        `خذ دفتراً صغيراً مرسوماً، من النوع الذي تُقلَّب صفحاته بالإبهام. ترتفع طائرة ورقية لأن الصفحات تتوالى واحدة بعد الأخرى. لا أحد يحتاج إلى الدفتر كله دفعة واحدة. **يكفي أن تكون الصفحة التالية في اليد. والفيلم على الإنترنت يعمل بالطريقة نفسها.**`,
        `خمس أفكار تحمل الصفحة كلها. الفيلم موجود في عدة نسخ، مقطوعة إلى قطع صغيرة. ومساء العرض الأول ليس مساءً عادياً. وللعمل صاحب وبلدان وتواريخ. والفهرس ينفد. والصورة الأولى أهم من الاستمارة السادسة.`,
      ] },
      { heading: 'عشرة فيديوهات مفتوحة للجميع: ابدأ بما هو أبسط', body: [
        `لديك عشرة فيديوهات مفتوحة للجميع، بلا مشتركين؟ قد تكفيك تماماً خدمة فيديو موجودة ومفتوحة للجميع وصفحة ويب جيدة. تعرض أفلامك دون بناء شيء، وتتعلّم ما يحبّه جمهورك.`,
        `تصبح منصة الفيديو الخاصة بك مفيدة حين تظهر واحدة من هذه العلامات.`,
      ], list: [
        `**وصول مدفوع.** اشتراك أو كراء أو شراء، بقواعدك أنت.`,
        `**حقوق محدودة** ببلد أو بمدة أو بجمهور.`,
        `**اسمك على الشاشة،** وبياناتك عندك.`,
        `**عدة أشخاص ينشرون،** بترتيب وموافقات.`,
        `**تطبيق لتلفاز الصالون،** إضافة إلى الهاتف.`,
        `**فيديوهات خاصة،** محفوظة لفرق أو أعضاء أو شركاء.`,
      ], after: [
        `**لا علامة من هذه؟ انشر أولاً، واحتفظ بقائمة صغيرة:** العنوان، وصاحب الحق، والدليل، والبلد، وتاريخ النهاية. ستفيدك كما هي يوم تبني.`,
      ] },
      { heading: 'ما الذي نبنيه: ستة أجزاء', body: [
        `كلمة «منصة» تُخفي ست ورشات. حين يتحدث عرض سعر عن «موقع مع مشغّل فيديو»، اسأل أين الخمس الأخرى.`,
      ], preOrdered: [
        `**الإيداع والتحضير.** يصل ملف المونتاج، ويُفحص، ثم يُقطَّع إلى نسخ وقطع.`,
        `**الفهرس والحقوق.** لكل عمل بطاقته: ما هو، ولمن هو، وأين يمكن مشاهدته وإلى متى.`,
        `**الحسابات والوصول.** من يشاهد، وبأي صيغة، وعلى أي أجهزة.`,
        `**المشغّل.** يختار النسخة، ويحفظ موضع التوقف، ويعرض الترجمة المكتوبة، ويغيّر اللغة.`,
        `**التطبيقات.** الهاتف والويب والتلفاز: ثلاث طرق لاستعمال الجهاز، فثلاث شاشات تُصمَّم كل منها على حدة.`,
        `**مكتب الفريق.** الإيداع والبرمجة والموافقة والتصحيح والسحب.`,
      ], after: [
        `**النسخة الأولى المفيدة من المشروع تحتوي على القليل من الأجزاء الستة، لنوع واحد من الأعمال.** مشغّل رائع بلا مكتب للفريق يتوقف عند أول عنوان مكتوب خطأ.`,
      ] },
      { heading: 'ستة مشاريع لا تحتاج إلى الشيء نفسه', body: [
        `«إنشاء تطبيق بث»: العبارة نفسها لأماكن مختلفة جداً. ابحث عن مشروعك: الحركة المهمة، وما نخشاه، وما يوقف المشروع.`,
      ], preOrdered: [
        `**أفلامك أنت، أو أفلام مهرجان.** الحركة: فتح عرض أول في ساعة محددة. الخشية: شاشة سوداء أمام فريق الفيلم. ما يوقف المشروع: عقود لا تتحدث عن النشر على الإنترنت.`,
        `**قناة تلفزيونية على الإنترنت.** الحركة: التشغيل ورؤية ما يُعرض الآن. الخشية: إشارة تنقطع دون أن ينتبه أحد. ما يوقف المشروع: ترخيص يُطلب بعد البناء.`,
        `**نادٍ أو اتحادية.** الحركة: العثور على مباراة، ثم على لقطة. الخشية: اتصال ضعيف على حافة الملعب. ما يوقف المشروع: لا أحد يعرف لمن تعود الصور.`,
        `**أرشيف.** الحركة: العثور على مقطع في مئات الساعات. الخشية: ضياع الأصل. ما يوقف المشروع: أشرطة رُقمنت بلا عنوان ولا تاريخ.`,
        `**الفيديوهات الداخلية لشركة.** الحركة: مشاهدة ثلاث دقائق بين مهمتين. الخشية: فيديو يخرج من المؤسسة. ما يوقف المشروع: حساب إضافي يجب تذكّره.`,
        `**الفيديو حسب الطلب بالاشتراك.** الحركة: المتابعة من حيث توقفنا. الخشية: مشتركون يغادرون في الشهر الثاني. ما يوقف المشروع: فهرس أفقر من إيقاعه.`,
      ], after: [
        `لبعض الحاجات صفحتها الخاصة: [الدروس والتمارين والشهادات](${L.formation})، و[الإذاعة والبودكاست](${L.radio})، و[الكتب المرقمنة](${L.biblio})، و[الجريدة الإلكترونية](${L.journal})، و[فرق النادي ورخصه](${L.club})، و[الشبكة الداخلية للشركة](${L.intranet}). هنا، نتحدث عن أفلام وفيديوهات تُشاهَد.`,
      ] },
      { heading: 'حسب الطلب، ومباشر، وقناة مبرمجة: ثلاثة أشياء', body: [
        `تختلط هذه الكلمات الثلاث في الاجتماعات، ويتغيّر عرض السعر حسب ما نختاره منها.`,
      ], list: [
        `**حسب الطلب.** العمل ينتظر، والمشاهد يختار الساعة. كل شيء يُحضَّر مسبقاً. هذا ما نسمّيه منصة فيديو حسب الطلب، أو VOD.`,
        `**المباشر.** الحدث يجري الآن. يلزم مصدر، ومصدر ثانٍ، وشخص مناوب، وخطة للانقطاع.`,
        `**القناة المبرمجة.** فيديوهات جاهزة تتوالى حسب جدول. الجميع يرى الشيء نفسه في اللحظة نفسها. تشبه التلفزيون، وتُصنع من ملفات.`,
      ], after: [
        `**لإنشاء قناة تلفزيونية على الإنترنت، القناة المبرمجة بداية جيدة:** تُراجَع السهرة بعد الظهر. ثم يأتي المباشر، للحظات التي تستحقه.`,
      ] },
      { heading: 'الدفتر الذي يُقلَّب: نسخ وقطع وقائمة', body: [
        `ملف المونتاج أثقل من أن يسافر كما هو. لذلك نصنع منه عدة نسخ، من الأخف إلى الأدق. ثم تُقطَّع كل نسخة إلى قطع من بضع ثوانٍ، وتقول قائمة بأي ترتيب تُقرأ.`,
        `يطلب المشغّل قطعة، ويعرضها، ثم يطلب التالية. دخلت الحافلة نفقاً؟ يأخذ الصفحة التالية من دفتر أصغر. تصف وثيقة [HTTP Live Streaming المنشورة برقم RFC 8216](${L.rfc}) ذلك: قائمة قطع، وعدة تدفقات كل منها نسخة مختلفة من المحتوى نفسه، ومشغّل ينبغي أن ينتقل بينها ليتكيّف مع الشبكة.`,
        `إليك عشرين مشاهداً للمثال، مع اتصال كل منهم وشاشته. في البداية، نسخة واحدة جاهزة، هي الأكبر، كما في مساء الخميس. **أشّر على النسخ، وانظر من يرى الفيلم.** السرعات ثابتة للمثال، وليست إعدادات تُنسخ.`,
      ], visual: 'versions', after: [
        `بالنسخة 1080 وحدها، يشاهد خمسة من عشرين، وينتظر 15. أضف النسخة 240، وهي الأصغر: يشاهد 19. وزنها 150 ميغابايت من أصل 2550 على القرص. **أصغر صفحة هي التي أدخلت أكبر عدد من الناس.**`,
        `جرّب العكس. أبقِ 720 وحدها: يشاهد ثمانية. أضف 1080: ما زالوا ثمانية. ومع ذلك ينتقل الحجم من 1200 إلى 3600 ميغابايت. **إضافة نسخة أكبر لا تساعد أحداً ممن كانوا متوقفين.**`,
        `تعطي النسخ الخمس معاً 4650 ميغابايت لمدة 50 دقيقة، ولا يعود أحد يرى صورة أقل دقة من الممكن. ومع ذلك يبقى مشاهد واحد في الخارج، باتصال قدره 0.3 ميغابت في الثانية. جوابه في مكان آخر: التنزيل في البيت، أو الاستماع إلى الصوت وحده.`,
        `كل نسخة تكلّف وقت تحضير ومساحة. **اخترها حسب هواتف جمهورك واتصالاته، بعد قياسها في تجربة،** لا حسب أجمل شاشة في المكتب.`,
      ] },
      { heading: 'التحضير: أين يجري، وكيف نتحقق منه', body: [
        `تقطيع فيلم يتطلب حساباً كثيراً. أداة حرة مثل [FFmpeg](${L.ffmpeg})، التي تقدّم نفسها حلاً كاملاً لتسجيل الصوت والصورة وتحويلهما وبثّهما، تستطيع أداء هذا العمل. والسؤال الحقيقي يدور حولها: أين، ومتى، ومن ينظر إلى النتيجة.`,
      ], preOrdered: [
        `**على أجهزة منفصلة.** لا يتقاسم التحضير الحاسوب الذي يوزّع الأفلام. وإلا أبطأ إيداعٌ واحد السهرة كلها.`,
        `**في طابور ظاهر.** «الحلقة الثالثة: ملفان قبلها.» يعرف الفريق هل يستطيع إعلان الساعة.`,
        `**مع أولوية.** حلقة هذا المساء تسبق أرشيف سنة 1998.`,
        `**فحص عند الوصول.** هل الصوت موجود؟ هل الصورة كاملة؟ هل المدة صحيحة؟ يُرفض الملف التالف فوراً، بجملة واضحة.`,
        `**ثلاثة مقاطع يشاهدها شخص:** البداية والوسط والنهاية. قد ينزاح الصوت ببطء، والبداية وحدها لا تُظهر ذلك.`,
        `**الأصل محفوظ كما هو، في مكان آخر.** بعد بضع سنوات، ستلزم نسخ أخرى، وستُصنع منه.`,
      ], after: [
        `**ضع قاعدة بسيطة: لا إعلان للجمهور ما دامت المقاطع الثلاثة لم تُشاهَد.** العرض الأول يُحضَّر في اليوم السابق، لا على الساعة 20:45.`,
      ] },
      { heading: 'الصوت: نغفر للصورة، ولا نغفر لكلام ضائع', body: [
        `هاتف موضوع على طاولة له مكبّرات صوت صغيرة جداً. موسيقى عالية أكثر من اللازم تبتلع الكلام فيه. ويصعب أن نرى العمل على الصوت في عرض سعر، فاطلبه.`,
      ], list: [
        `**المستوى نفسه في كل مكان.** بين حلقتين، لا ينبغي أن يسرع أحد إلى زر الصوت. نقيس شدة الصوت كما تُحَسّ، ثم نوحّد الفهرس كله.`,
        `**كلام يبقى في المقدمة.** استمع إلى كل فيلم مرة على هاتف عادي، في مطبخ.`,
        `**عدة مسارات للفيلم نفسه.** العربية والدارجة والأمازيغية والفرنسية: الصورة لا تتغيّر، والمشاهد يختار اللغة، والتطبيق يتذكّرها.`,
        `**وصف منطوق،** حين يوجد، لمن لا يرون الصورة.`,
        `**الصوت وحده،** يُقترح حين لا يحمل الاتصال شيئاً آخر.`,
      ], after: [
        `**سمِّ المسارات كما يسمّيها الناس.** «الدارجة» كلمة مفهومة. «صوت 2» غير مفهومة.`,
      ] },
      { heading: 'الترجمة المكتوبة: ملف منفصل يراجعه شخص', body: [
        `الترجمة المحفورة في الصورة لا تُصحَّح بعد ذلك، ولا يُبحث فيها، ولا تُترجم. الملف المنفصل أفضل. يصلح تنسيق [WebVTT](${L.vtt}) من W3C للترجمة المكتوبة، وللفصول أيضاً.`,
      ], list: [
        `**ملف لكل لغة،** يُضاف حين يجهز، دون لمس الفيلم.`,
        `**العربية من اليمين إلى اليسار،** مع أرقامها وأسمائها اللاتينية في مكانها الصحيح. يُختبر ذلك على هاتف حقيقي وعلى تلفاز. وللطريقة [صفحتها](${L.bilingue}).`,
        `**حجم قابل للضبط،** وخلفية داكنة وراء الحروف.`,
        `**شخص يراجع دائماً** ما كتبته آلة. اسم خاطئ أو نفي منسيّ يغيّر مشهداً.`,
        `**الأصوات مهمة أيضاً.** توضّح ذلك صفحة W3C عن [الترجمة المكتوبة لفيديو مسجَّل](${L.captions}): فهي تقول من يتكلم، وتذكر المؤثرات الصوتية ذات المعنى، إضافة إلى الحوار. عبارة «باب يُغلق بقوة» تساعد الأصمّ الذي يتابع القصة.`,
      ], after: [
        `**ابدأ بلغتك الرئيسية، كاملة ومراجَعة.** ثلاث لغات نصف مصحّحة تُتعب ثلاثة جماهير.`,
      ] },
      { heading: 'مساء العرض الأول ليس مساءً عادياً', body: [
        `يوم الثلاثاء، يشاهد عدد قليل، كلٌّ في ساعته. ويوم الخميس على الساعة 21:00، يفتح الجميع الفيلم نفسه في الدقيقة نفسها. تلك هي اللحظة التي يجب التحضير لها.`,
        `إذا خرجت كل قطعة من خادمك الأصلي، فإنه يمتلئ. والجواب معروف: **نقاط التوزيع**، أي نسخ من القطع توضع أقرب إلى الناس. يطلب المشاهد الأول الصفحة من الخادم الأصلي، ويتلقاها التالون من نقطة التوزيع.`,
        `**حرّك المؤشر.** في المثال، يطلب كل مشاهد 2.5 ميغابت في الثانية، ويحمل الخادم الأصلي 1000، وتجيب نقاط التوزيع عن 90% من القطع. هذه عملية ضرب، ولا تتوقّع سهرتك.`,
      ], visual: 'premiere', after: [
        `مع 1200 مشاهد، تلزم 3000 ميغابت في الثانية. بلا نقاط توزيع، يمتلئ الخادم الأصلي ابتداءً من 400 مشاهد، وتدور الدائرة عند 800. ومع نقاط التوزيع، لا يصل إليه سوى 300 ميغابت في الثانية.`,
        `**نقاط التوزيع تُبعد الحدّ، ولا تُلغيه.** بهذه الأرقام نفسها، يمتلئ الخادم الأصلي عند 4000 مشاهد. وإذا كانت نقاط التوزيع فارغة على الساعة 20:59، يطرق الجميع باب الخادم الأصلي في الوقت نفسه.`,
        `لذلك أربع حركات قبل السهرة.`,
      ], ordered: [
        `**ملء نقاط التوزيع مسبقاً،** بالقطع الأولى من كل نسخة.`,
        `**التدرّب على العرض الأول** بمشغّلات محاكاة، قبل يومين، وتسجيل العدد الذي ينكسر عنده النظام.`,
        `**الحدّ من الدخول بعد هذا العدد،** بدل إسقاط الجميع.`,
        `**تحضير صفحة انتظار صادقة:** «الإقبال كبير هذا المساء. مكانك محفوظ، والحلقة تبقى متاحة غداً.»`,
      ] },
      { heading: 'المباشر: الحدث، ثم الصورة بعده بقليل', body: [
        `سُجّل الهدف. عند الجيران، يصرخ أحدهم. وعلى شاشتك، ما زالت الكرة وسط الملعب. هذا التأخر ليس عطلاً: يجب التصوير والتقطيع والإرسال، والاحتفاظ ببضع صفحات مسبقة في اليد.`,
        `يمكن تقليص هذا التأخر. لكننا نحتفظ عندئذ بصفحات أقل، فيظهر أدنى ضعف في الشبكة. **اختر حسب الحدث:** المحاضرة تتحمّل التأخر جيداً، واللعبة التي يجيب فيها الجمهور تتحمّله أقل بكثير.`,
      ], list: [
        `**مصدر ثانٍ.** كاميرا أخرى، ومرمّز آخر، واتصال آخر. الاحتياط الذي يعتمد على الكابل نفسه يسقط معه.`,
        `**شخص يشاهد مثل الجمهور،** على هاتف، خارج شبكة المكان.`,
        `**صورة محضَّرة للانقطاع،** مع جملة صادقة: «انقطعت الإشارة من الملعب. نحاول إعادتها. الخبر التالي على الساعة 21:20.»`,
        `**التسجيل فور النهاية.** من وصل متأخراً يعود إلى البداية. وفي الغد، تحلّ نسخة نظيفة محل المباشر.`,
        `**لحظة التوقف.** من يقطع، وفي أي ساعة، وماذا يُعرض بعدها.`,
      ], after: [
        `**نظّم بثاً تجريبياً مدته ساعة، في المكان الحقيقي وفي الساعة الحقيقية.** افصل المصدر الرئيسي في المنتصف. ما ستراه ذلك اليوم يساوي صفحة من العقد. أما التذاكر والمراقبة عند الباب فمكانها [صفحة أخرى](${L.billet}).`,
      ] },
      { heading: 'ما يسمح به كل عمل، قبل نشره', body: [
        `فيلمان يتشابهان في قائمة. أحدهما ملكك. والآخر أُعير لك لبلد واحد وسنتين. **يجب أن تعرف المنصة ذلك قبل المشاهد.**`,
        `لذلك يحمل كل عمل بطاقة من ثمانية حقول: صاحب الحق، والدليل المكتوب، والبلدان، والتواريخ، واللغات، والموسيقى، ومن ظهر في العمل، والاستعمالات المسموحة (المشاهدة، والتنزيل، وعرض مقتطف).`,
        `**اختر عملاً من فهرس مثالنا.** انظر إلى الحقول الفارغة، وإلى القرار، وإلى الجملة التي يقرؤها المشاهد حين لا يكون العمل مفتوحاً له.`,
      ], visual: 'droits', after: [
        `يمكن نشر عملين من ستة. الوثائقي يعرف سبعة حقول من ثمانية: تنقصه الموسيقى، وهذا يكفي للانتظار. والمسلسل الذي وصل مع رسالة إلكترونية فقط لا يعرف سوى حقل واحد. **الصورة الجميلة لا تقول لمن هي.**`,
        `لاحظ الجملة. عبارة «هذا الفيلم متاح في الجزائر فقط، إلى غاية 28 فيفري 2029» تحترم المشاهد. وكلمة «خطأ» تجعله يظن أن هاتفه معطّل.`,
        `يوم ينتهي الحق، لا ينبغي أن يضطر أحد إلى تذكّره. ينبّه النظام الفريق مسبقاً، ويسحب العمل عند منتصف الليل، ومعه النسخ المنزَّلة، ويحتفظ بالبطاقة.`,
        `**لا نلخّص هنا أي قاعدة قانونية.** الخانة الأخيرة في الرسم سؤال تطرحه على مختص، وعقودك على الطاولة.`,
      ] },
      { heading: '«غير متاح في بلدك»: تقدير، إذن خطأ ممكن', body: [
        `لمعرفة مكان شخص، تنظر المنصة إلى عنوان اتصاله. هذا تقدير. شركة تخرج إلى الإنترنت عبر بلد آخر، أو شبكة هاتف أثناء السفر، أو أداة اتصال خاص: قد يكون الجواب خاطئاً.`,
      ], list: [
        `**قل ما تظنّه.** «يبدو أن اتصالك قادم من بلد غير الجزائر.»`,
        `**أعطِ مخرجاً.** زر «لكنني في الجزائر»، يفتح رسالة قصيرة إلى الفريق.`,
        `**أجب بقاعدة مكتوبة:** من يستطيع التصحيح، ولكم يوماً، وبأي أثر.`,
        `**قل ذلك قبل الدفع.** عمل مغلق في بلد لا يظهر بحجم كبير في صفحة البيع لذلك البلد.`,
        `**لا تطلب أكثر من اللازم.** البلد يكفي. ولا مكان هنا للموقع الدقيق للهاتف.`,
      ], after: [
        `**مشترك يسافر عشرة أيام. ماذا يرى؟** اكتب الجواب الآن، عقداً بعد عقد. الأفضل أن يكون جاهزاً قبل أول رسالة من مشترك مسافر.`,
      ] },
      { heading: 'حماية العمل دون معاقبة من يدفع', body: [
        `توجد أربع أدوات. كل واحدة تغلق باباً، ولا واحدة تغلق البيت.`,
      ], list: [
        `**الرابط الموقَّع الذي تنتهي صلاحيته.** عنوان القطعة صالح لوقت قصير فقط. يمنع مشاركة العنوان، ولا يمنع تصوير الشاشة.`,
        `**تحديد عدد الشاشات في الوقت نفسه.** يضبط كم شاشة يمكن أن يفتحها حساب معاً. ولا يقول من يجلس أمام الشاشة.`,
        `**التشفير مع إدارة الحقوق، أو DRM.** يسافر الفيلم مغلقاً، ويطلب الجهاز مفتاحاً. خطّط له حين يشترطه صاحب العمل. في المتصفح، تتيح واجهة [Encrypted Media Extensions](${L.eme}) من W3C التخاطب مع هذه الأنظمة، وتوضّح هي نفسها أنها لا تحدّد أي نظام منها.`,
        `**العلامة المائية.** علامة مرتبطة بالحساب أو بالنسخة. لا تمنع شيئاً: تساعد على معرفة مصدر نسخة.`,
      ], after: [
        `**لا أحد يستطيع منع تصوير شاشة. والعرض الذي يعد بالعكس مخطئ.** اسأل بدلاً من ذلك كل صاحب حق عمّا يشترطه، كتابة، واحمِ العمل عند هذا المستوى.`,
        `ثم انظر من جهة من يدفع. شاشة سوداء لأنه غيّر كابلاً، أو حساب موقوف لأن تلفازاً ثالثاً اشتغل: هذا المشترك دفع، ولا يرى شيئاً. **تقترح الرسالة حلاً أولاً:** «ثلاث شاشات مفتوحة. أيها تُغلق؟»`,
      ] },
      { heading: 'الفهرس ينفد', body: [
        `يوم الافتتاح، يبدو الفهرس ضخماً. لكن المشترك لا يحب كل شيء. وما يحبّه، ينتهي به الأمر إلى مشاهدته كله.`,
        `يفتتح مثالنا بـ150 ساعة. يحب هذا المشترك 40% منها، أي 60 ساعة. وتضيف خمس ساعات في الأسبوع، تعجبه منها ساعتان. **غيّر عدد الساعات التي يشاهدها.**`,
      ], visual: 'catalogue', after: [
        `مع ساعتين في الأسبوع، يبقى له دائماً شيء جديد. ومع ست ساعات، يكون قد شاهد كل شيء بعد 15 أسبوعاً. ومع عشر ساعات، بعد سبعة أسابيع. **أكثر الناس حباً لخدمتك هم أول من يُفرغها.**`,
        `للاحتفاظ بمن يشاهد ست ساعات في الأسبوع طوال 52 أسبوعاً، يجب أن تضيف 13 ساعة في الأسبوع بدل خمس. احسب هذا قبل أن تعدّ المشتركين. هذه ساعات تُنتَج أو تُشترى، ثم تُترجم وتُراجَع.`,
        `**يوجد اختيار صادق: فهرس صغير، وموضوع واحد، ويوم نشر ثابت.** «وثائقي قصير كل خميس.» يعرف المشترك مقابل ماذا يدفع، ومتى يعود. وأظهر ما سيغادر أيضاً: عبارة «بقي أسبوعان لمشاهدة هذا الفيلم» أفضل من اختفاء مفاجئ.`,
      ] },
      { heading: 'الصورة الأولى أثمن من الاستمارة السادسة', body: [
        `ثبّت شخص تطبيقك للتوّ، لأن صديقاً حدّثه عن المسلسل. وبينه وبين الصورة كومة صفحات: حساب، وعنوان يجب تأكيده، وملف شخصي، وأسئلة.`,
        `كل صفحة طلبها أحد، لسبب وجيه. **أزل التأشير عنها واحدة واحدة، وانظر إلى الفيلم وهو يقترب.** الثواني والنقرات قيم للمثال.`,
      ], visual: 'etapes', after: [
        `مساء الخميس، كانت هناك ست صفحات: دقيقتان و55 ثانية و28 نقرة قبل الصورة. وكانت خمس منها تستطيع انتظار نهاية الحلقة.`,
        `**لنكن صادقين: حين يكون العمل مدفوعاً، يأتي الدفع قبل الفيلم.** يبقى عندئذ حساب واختيار صيغة: دقيقة واحدة وخمس ثوانٍ و12 نقرة في المثال، إضافة إلى الدفع نفسه. وينتظر الملف الشخصي والذوق والإشعارات والفيلم التعريفي. والعنوان أيضاً، إذا أعادت الشاشة عرضه للتحقق منه بنظرة.`,
        `ومشهد أول مفتوح للجميع يساعد أكثر. يرى الشخص خمس دقائق، ثم يقرّر. **كل صفحة تبقى قبل الفيلم يجب أن تجيب عن سؤال واحد: ماذا يحدث لو طرحناها غداً؟**`,
      ] },
      { heading: 'حساب واحد، وبيت واحد، وعدة أشخاص', body: [
        `تلفاز في الصالون، وأربعة أشخاص، واشتراك واحد. الحساب يدفع. والملفات الشخصية تشاهد.`,
      ], list: [
        `**ملفات شخصية بسيطة.** اسم، ولغة، وموضع توقف. لا أكثر.`,
        `**ملف شخصي للطفل،** بفهرس يختاره شخص من فريقك، عملاً بعد عمل.`,
        `**لا مفاجأة من البحث.** عنوان غائب عن فهرس الطفل لا يظهر في النتائج، ولا في الاقتراحات، ولا في نهاية حلقة.`,
        `**الخروج من ملف الطفل يتطلب رمزاً.** وتتوقف المشاهدة بعد بضع حلقات، بدل أن تتواصل طوال الليل.`,
        `**قائمة أجهزة،** بأسمائها وآخر تاريخ استعمال، وزر «فصل». مفيدة بعد بيع هاتف أو إقامة في فندق.`,
        `**مغادرة حقيقية.** يُغلق الحساب ببضع حركات، وتقول الشاشة ما الذي سيُمحى.`,
      ], after: [
        `**اختبر البحث في ملف الطفل بالعناوين التي تريد إخفاءها.** إنه أقصر اختبار في هذه الصفحة، ومن أهمها.`,
      ] },
      { heading: 'الدفع: خمسة نماذج، وما يظهر عند النهاية', body: [
        `قبل الحديث عن الزر، اختر النموذج. فهو يغيّر بطاقة الحقوق والفهرس والتطبيقات.`,
      ], list: [
        `**الاشتراك.** يتطلب إضافات منتظمة. راجع رسم الفهرس قبل اختياره.`,
        `**الكراء.** فيلم واحد، ومهلة للبدء، ومهلة للانتهاء. اعرض المهلتين.`,
        `**الشراء.** عبارة «إلى الأبد» تتوقف على عقودك أنت. قل بالضبط ما الذي يحتفظ به المشتري.`,
        `**شريك** يدعم مسلسلاً، ويظهر اسمه بوضوح.`,
        `**مجاني، بتمويل عمومي أو جمعوي.** دفع أقل، وتقارير أكثر عن الاستعمال.`,
      ], after: [
        `وسائل الدفع في الجزائر مذكورة مع مصادرها في [حلول الدفع عبر الإنترنت](${L.paiement}). ولا تعطي هذه الصفحة أي سعر.`,
        `**داخل التطبيق، لكل متجر قواعده: اقرأها قبل رسم شاشة الدفع.** قواعد [Apple](${L.apple}) تطلب الشراء داخل التطبيق لفتح وظائف أو محتويات فيه، وتنص على حالات خاصة، منها التطبيقات التي تتيح الوصول إلى فيديوهات سبق شراؤها. وتطلب أيضاً أن يودع التطبيقَ الشخصُ أو الشركة صاحبة الحقوق أو الحاصلة على ترخيصها. وقواعد [Google Play](${L.gplay}) تطلب استعمال نظام الفوترة الخاص به للوصول المدفوع إلى محتويات رقمية، مع استثناءات، وتذكر اشتراكات الفيديو بين الأمثلة. وبقية الطريق إلى المتاجر [هنا](${L.publier}).`,
        `**يوم ينتهي الاشتراك، تبقى الشاشة مهذّبة:** التاريخ، وما لم يعد متاحاً، وما يُحفظ، وزر للعودة. قائمة المشترك ومواضع توقفه تنتظره. ومن عومل جيداً ذلك اليوم قد يعود في جانفي.`,
      ] },
      { heading: 'الهاتف أولاً', body: [
        `رحلة، أو قاعة انتظار، أو مطبخ. الهاتف ليس تلفازاً صغيراً: له بطارية، ورصيد إنترنت، وإبهام واحد متاح.`,
      ], list: [
        `**التنزيل من أجل الرحلة.** اختيار النسخة، والمساحة المشغولة، والتاريخ الذي تُمحى فيه، مكتوبة قبل الضغط.`,
        `**«توفير البيانات»، بالميغابايت.** بسرعات مثالنا، تزن الساعة 180 ميغابايت في النسخة 240، و360 في النسخة 360، و720 في النسخة 480، و1440 في النسخة 720، و2880 في النسخة 1080. عبارة «جودة متوسطة» لا تقول شيئاً. أما «720 ميغابايت في الساعة» فتسمح بالاختيار.`,
        `**يد واحدة.** التوقف، والرجوع عشر ثوانٍ، والترجمة المكتوبة، كلها قرب الإبهام، في الأسفل.`,
        `**شاشة تدور** دون ضياع الثانية الجارية، وقفل لمن يشاهد مستلقياً.`,
        `**المتابعة في مكان آخر.** الفيلم الذي توقف في الحافلة عند الدقيقة الثانية عشرة يستمر في الصالون من الدقيقة الثانية عشرة.`,
        `**مكالمة واردة.** يتوقف الفيلم مؤقتاً، ولا يعود وحده بأعلى صوت.`,
      ], after: [
        `**جرّب بهاتف عادي، لا بهاتف الفريق.** للتطبيق الذي ينغلق أثناء فيلم أسباب محددة، نعالجها [في هذه الصفحة](${L.plante}). ولتطبيقاتنا، انظر [ما نقوم به على الهاتف](${L.mobile}).`,
      ] },
      { heading: 'التلفاز والويب: أربعة أسهم، ثم عنوان', body: [
        `أمام التلفاز، نجلس على بعد ثلاثة أمتار، ومعنا أربعة أسهم وزر. تطبيق هاتف مكبَّر لا يصلح هناك. إنه عمل منفصل.`,
      ], list: [
        `**حروف كبيرة وكلمات قليلة،** وإطار ظاهر جيداً حول الصورة المختارة.`,
        `**طريق دائماً.** من أي نقطة، تقود الأسهم الأربعة إلى مكان ما، ويعود زر «رجوع» خطوة واحدة.`,
        `**الدخول برمز.** يعرض التلفاز بضعة حروف، ويكتبها المشترك على هاتفه. لا أحد يكتب عنواناً بالأسهم.`,
        `**أجهزة مذكورة بالاسم.** توجد عدة عائلات من أجهزة التلفاز، بأدوات مختلفة. اكتب أيها مدعوم، وابتداءً من أي سنة.`,
        `**الويب لكل ما تبقى.** رابط يصل في رسالة ينفتح دون تثبيت شيء. وهناك أيضاً يُكتشف العمل.`,
      ], after: [
        `**ترتيب معقول: الويب والهاتف، ثم عائلة واحدة من أجهزة التلفاز.** أضف التالية حين يطلبها جمهورك.`,
      ] },
      { heading: 'البحث عن فيلم يُكتب بخمس طرق', body: [
        `يمكن أن يُكتب اسم جزائري بحروف عربية أو لاتينية، وبحرفي ou أو بحرف u. يكتب الناس كما يتكلمون، وعلى البحث أن يتبعهم.`,
      ], list: [
        `**أشكال الكتابة المختلفة،** بالعربية واللاتينية، مع الأخطاء العادية. الطريقة الكاملة في [البحث بالعربية والفرنسية والدارجة](${L.recherche}).`,
        `**الأسماء المذكورة في العمل.** الإخراج والتمثيل والموسيقى والتصوير. نبحث عن فيلم باسم من صنعه.`,
        `**جواب حين لا يوجد شيء.** «هذا العنوان غير موجود لدينا. إليك ثلاثة من المكان نفسه.»`,
        `**صفحة لكل عمل، تقرؤها محركات البحث.** تنصح Google بـ[صفحة مخصّصة لكل فيديو](${L.gvideo})، بعنوان ووصف خاصين به، وتصف بيانات تُضاف حين يكون الفيديو وراء اشتراك.`,
        `**ملخّص لا يكشف النهاية.**`,
      ], after: [
        `والاقتراحات؟ **ابدأ باختيار بشري.** «خمسة أفلام عن البحر، اختارها فريقنا» تساعد أكثر من حساب بلا تاريخ مشاهدة. ويمكن لآلة أن تقترح لاحقاً، بسبب ظاهر: «لأنك شاهدت ذلك الفيلم». واحتفظ بزر لقول لا.`,
      ] },
      { heading: 'مكتب الفريق: الإيداع والبرمجة والموافقة', body: [
        `لا يرى الجمهور هذه الشاشة أبداً. ومع ذلك، هي التي تقرّر هل تبقى المنصة حية بعد سنة.`,
      ], preOrdered: [
        `**الإيداع.** قد ينقطع ملف كبير يُرسل عبر اتصال عادي. يُستأنف الإرسال من حيث توقف.`,
        `**حالة واضحة لكل عمل:** مستلَم، قيد التحضير، للمراجعة، جاهز، منشور، مسحوب. كلمة واحدة، تظهر في كل مكان.`,
        `**تاريخ مبرمج.** «الخميس، الساعة 21:00»، مع كتابة المنطقة الزمنية.`,
        `**شخصان للنشر.** واحد يحضّر، وآخر يوافق. بطاقة حقوق ناقصة توقف الزر، وتقول أي حقل ينقص.`,
        `**تصحيح يصل إلى كل مكان.** اسم مكتوب خطأ يُصحَّح مرة واحدة، فيتغيّر على الهاتف والويب والتلفاز وفي البحث.`,
        `**السحب بحركة واحدة.** تصل مكالمة على الساعة 18:00: يختفي العمل من كل مكان، ويُسجَّل السبب، وتبقى البطاقة.`,
      ], after: [
        `**اطلب رؤية هذه الحركة الأخيرة أثناء العرض، مع ساعة توقيت.** صلاحيات كل شخص في الفريق، وسجل ما تغيّر، مشروحة [هنا](${L.roles}).`,
      ] },
      { heading: 'أربعة أرقام للمتابعة، ورقم يُعرَّف قبل التوقيع', body: [
        `يمكن للوحة متابعة أن تعرض مئة منحنى. أربعة أرقام تقول هل مرّت السهرة بخير، بشرط كتابة تعريفها.`,
      ], preOrdered: [
        `**المشاهدات التي بدأت.** ضغط شخص، وظهرت صورة.`,
        `**المشاهدات التي تفشل عند البداية.** ضغط، ولم يأتِ شيء. رتّبها حسب الجهاز وحسب إصدار التطبيق.`,
        `**التوقفات أثناء الفيلم.** الوقت أمام الدائرة، مقسوماً على وقت المشاهدة.`,
        `**الجزء المشاهَد من العمل.** أين يتوقف الناس. الهبوط عند الدقيقة نفسها قد يأتي من الفيلم، أو من قطعة تالفة.`,
      ], after: [
        `**ما لا يجب جمعه:** الموقع الدقيق، وجهات الاتصال، وما يفعله الشخص في تطبيقات أخرى، وتاريخ مشاهدة طفل من أجل بيعه شيئاً.`,
        `**يبقى عدد المشاهدات الموعود به لصاحب العمل.** هل عشر ثوانٍ مشاهدة؟ والمشاهد نفسه مرتين في المساء نفسه؟ ومشاهدة بلا اتصال؟ اكتب التعريف في العقد، قبل التوقيع. واجعل الكشف يخرج من مكتب فريقك، والتعريف نفسه في أعلى الصفحة.`,
      ] },
      { heading: 'ما نشاهده يقول الكثير عنا', body: [
        `قائمة أفلام شوهدت قد تتحدث عن صحة، أو إيمان، أو فقدان عزيز، أو رغبة في السفر. وهي تستحق عناية أكبر من إحصاء.`,
      ], list: [
        `**الاحتفاظ بالقليل.** موضع التوقف والقائمة مفيدان. أما الساعة الدقيقة لكل توقف فلا.`,
        `**السماح بالمحو.** عنوان واحد، أو التاريخ كله، بحركة واحدة وبلا تبرير.`,
        `**إظهار من يرى ماذا.** فريق التحرير يرى مجاميع. ومن يساعد المشتركين يرى حساباً واحداً، عند الطلب، مع أثر.`,
        `**فصل الملفات الشخصية.** في البيت الواحد، يرى كل شخص قائمته.`,
        `**كتابة مدة** لكل معلومة، والمحو الآلي المرافق لها.`,
      ], after: [
        `**تعليقات تحت الأفلام؟ عند الافتتاح، ننصح بعدم وضعها.** يلزم من يقرؤها، مساءً وفي نهاية الأسبوع، وبعدة لغات. ويكفي في البداية عنوان للتواصل وسؤال واحد يُطرح بعد الفيلم.`,
        `بالنسبة إلى البيانات الشخصية، وخاصة بيانات الأطفال، اطرح السؤال على مختص قبل الافتتاح. نحن لا نلخّص قواعدها.`,
      ] },
      { heading: 'تلفزيون على الإنترنت: اسأل قبل أن تبني', body: [
        `قناة تبث للجمهور، أو وسيلة إعلام تصوّر الأخبار، أو خدمة سمعية بصرية مفتوحة للجميع: حسب مشروعك، قد يلزم ترخيص.`,
      ], preOrdered: [
        `**صف خدمتك في صفحة واحدة:** ماذا يُعرض، ومباشر أم لا، ولمن، ومن أي بلد، ومن يموّلها.`,
        `**اسأل الجهة المختصة** هل تحتاج هذه الخدمة إلى ترخيص. واحتفظ بالجواب المكتوب.`,
        `**اسأل مختصاً** عمّا يسمح لك به هذا الجواب، وعمّا يغيّره في الجدول.`,
        `**ثم ابنِ.** قد يغيّر الجواب الاسم أو الاستضافة أو شكل المباشر.`,
      ], after: [
        `**نحن شركة برمجيات. ولا نستطيع أن نجيب مكان الجهة المختصة.** نموذج أولي مغلق، يُعرض على عشرة أشخاص من فريقك، يسمح بالتقدّم بينما يأخذ السؤال مجراه.`,
      ] },
      { heading: 'والموسيقى؟', body: [
        `منصة بث الموسيقى تشبه منصة الفيديو، مع فرقين يغيّران المشروع.`,
      ], list: [
        `**الحقوق مزدوجة على الأقل:** حق اللحن والكلمات، وحق التسجيل الذي نسمعه. وقد تعود إلى أشخاص مختلفين.`,
        `**الشاشة مطفأة.** يستمر التشغيل في الجيب، بأزرار على الشاشة المقفلة، ويُستأنف بعد مكالمة.`,
      ], after: [
        `**ابدأ بشركة إنتاج واحدة، أو بالفنانين الذين وقّعوا معك اتفاقاً.** أما الاستماع بلا صورة، والمباشر، وإعادة الاستماع، فمكانها [تطبيق الإذاعة](${L.radio}).`,
      ] },
      { heading: 'الذكاء الاصطناعي في غرفة المونتاج: يقترح، ولا ينشر أبداً', body: [
        `يمكن لآلة أن توفّر وقتاً لفريقك، في مهام تُراجَع بعدها.`,
      ], preOrdered: [
        `**مسودة أولى للترجمة المكتوبة،** يصحّحها شخص. بالدارجة، قِس نتيجتها على أفلامك أنت قبل الاعتماد عليها. والطريقة [هناك](${L.transcription}).`,
        `**فصول مقترحة،** بعنوان يقبله شخص أو يغيّره.`,
        `**مقطع يُعثر عليه في الأرشيف.** «اللحظة التي يتحدثون فيها عن الميناء القديم.» تقترح الآلة ثلاثة مقاطع، ويفتحها شخص ويتحقق.`,
        `**نموذج خاص للأعمال التي لم تصدر بعد.** حلقة غير منشورة لا تُرسل إلى أي خدمة كانت. يمكن أن يعمل [ذكاء اصطناعي خاص](${L.llm}) على خوادمك أو في أوروبا. انظر [أنظمتنا للذكاء الاصطناعي](${L.ai}).`,
      ], after: [
        `وما لا يجب أن يفعله:`,
      ], ordered: [
        `**أن ينشر وحده.** شخص يوافق، دائماً.`,
        `**أن يقلّد صوتاً أو وجهاً** دون موافقة مكتوبة من صاحبه.`,
        `**أن يقرّر في حق.** يستطيع أن يشير إلى حقل فارغ، ولا يستطيع أن يملأه.`,
      ] },
      { heading: 'جاهزة، أو مجمَّعة، أو على المقاس', body: [
        `ثلاثة أجوبة صادقة، من الأخف إلى الأطول.`,
      ], preOrdered: [
        `**منصة جاهزة** تناسب فهرساً بسيطاً، باشتراك وبألوانك. تحقق من العربية من اليمين إلى اليسار، ومن وسائل الدفع المقبولة هنا، ومن تصدير مشتركيك، ومما يحدث يوم تغادر.`,
        `**مكوّنات مفتوحة تُجمَّع** تناسبك إذا كان لديك من يراقبها. التحضير والمشغّل والتنسيقات موجودة. والعمل في الروابط بينها، وفي الحقوق، وفي مكتب الفريق.`,
        `**الحل على المقاس يستحق النقاش** حين تكون حقوقك خاصة، أو حين يكون للأرشيف منطقه، أو حين تكون الفيديوهات داخلية، أو حين يجب ربط نادٍ أو تذاكر أو شبكة داخلية، أو حين يجب أن تبقى بياناتك عندك.`,
      ], after: [
        `**المزج ممكن ومعقول:** استئجار التحضير ونقاط التوزيع، وبناء الفهرس والحقوق والتطبيقات. وفي كل الأحوال، احتفظ بالأصول والبطاقات في مكان تملكه.`,
      ] },
      { heading: 'ثلاث نفقات تكبر مع النجاح', body: [
        `صفحة نص وزنها قليل، حتى لو قُرئت ألف مرة. أما الفيلم فيزن في كل مشاهدة. ثلاث نفقات تكبر، ولكل منها محرّكها.`,
      ], list: [
        `**التخزين** يتبع عدد الساعات مضروباً في عدد النسخ. في مثالنا، تأخذ حلقة من 50 دقيقة 4650 ميغابايت بالنسخ الخمس، إضافة إلى الأصل.`,
        `**التحضير** يتبع الساعات المضافة، وتلك التي تُعاد حين تُقرَّر نسخة جديدة.`,
        `**التوصيل** يتبع ساعات المشاهدة. وهو الذي يفاجئ: فيلم يعجب الناس يكلّف أكثر من فيلم منسيّ.`,
      ], after: [
        `**اطلب عرض كل نفقة «لكل ساعة مشاهدة»،** بثلاثة سيناريوهات: سهرة صغيرة، وسهرة جيدة، وعرض أول. واطلب أيضاً عتبة تنبيه، وما يحدث عند بلوغها. ولمعرفة أين توضع الخوادم، انظر [الجزائر أو أوروبا](${L.heberger})، ثم قوائم [شركات الاستضافة](${L.hebergeurs}) و[مراكز البيانات](${L.dc}).`,
      ] },
      { heading: 'التجربة: هاتف قديم، ومنتصف الليل، وساعتان بلا توقف', body: [
        `يجري العرض في المكتب، على اتصال جيد، بفيلم من دقيقتين. وتجربتك تبدأ بعد ذلك.`,
      ], preOrdered: [
        `**هاتف قديم،** بمساحة فارغة قليلة، خلال حلقة كاملة.`,
        `**شبكة ضعيفة،** مضبوطة عمداً. تنزل دقة الصورة، ويستمر الفيلم.`,
        `**تغيّر الشبكة في المنتصف.** يخرج المشاهد من شبكة البيت سيراً، دون لمس الشاشة.`,
        `**تلفاز، ساعتان بلا توقف.** هل ما زال الصوت والصورة معاً في النهاية؟`,
        `**ترجمة عربية فيها عدد واسم لاتيني** في السطر نفسه.`,
        `**حق ينتهي عند منتصف الليل،** وشخص يشاهد. ماذا يرى بعد دقيقة من منتصف الليل؟ وماذا عن نسخته المنزَّلة، في الغد، بلا اتصال؟`,
        `**تدريب على عرض أول،** بعدد المشاهدين المتوقع، ثم بضعفه.`,
        `**خطأ من الفريق.** الحلقة الخاطئة منشورة. كم من الوقت لسحبها من كل مكان؟`,
      ], after: [
        `**ادعُ ثلاثة أشخاص لم يروا التطبيق من قبل.** أعطهم عنواناً ليعثروا عليه، واصمت. المكان الذي يترددون فيه هو تصحيحك القادم.`,
      ] },
      { heading: 'الحالات التي يحسن فيها ألا تبني', body: [
        `إليك متى ننصح بالانتظار، أو بما هو أبسط.`,
      ], list: [
        `**ليست لديك بعد الموافقات المكتوبة.** ابدأ بها. بلا عمل، لا يوجد ما يُعرض.`,
        `**كل شيء مجاني ومفتوح،** وتريد أساساً أن يراك الناس. اذهب إلى حيث يوجد الجمهور.`,
        `**الفهرس يكفي لشهر واحد.** بِع فيلماً، أو سلسلة محدودة، قبل أن تبيع اشتراكاً.`,
        `**لا أحد متفرّغ للنشر كل أسبوع.** منصة بلا فريق تتوقف في صمت.`,
        `**تنتظر جواب الجهة المختصة.**`,
        `**تريد تطبيقاً «مثل ذلك التطبيق»، وفيه كل شيء.** اختر حركة واحدة، وأتقنها.`,
      ], after: [
        `**شيء تفعله الخميس القادم، بلا أي برنامج:** خذ أجمل أفلامك، وهاتفاً عادياً، واتصالاً عبر شبكة الهاتف، خارج المكتب. عُدّ الثواني قبل الصورة الأولى، ثم التوقفات. هذان الرقمان بداية دفتر شروطك.`,
      ] },
      { heading: 'عشرون كلمة لمسؤول المعلوماتية', body: [
        `تُقرأ قبل الاجتماع، لطرح أسئلة جيدة.`,
      ], list: [
        `**Segment.** قطعة من الفيلم، من بضع ثوانٍ.`,
        `**Manifest أو playlist.** القائمة التي تقول أي القطع تُقرأ، وبأي ترتيب، وفي أي نسخ.`,
        `**Bitrate ladder.** سلّم النسخ، من الأخف إلى الأدق.`,
        `**HLS وMPEG-DASH.** طريقتان منشورتان لوصف هذه القوائم وهذه القطع.`,
        `**CMAF.** تنسيق للقطع صُمّم ليخدم الاثنتين.`,
        `**H.264 وHEVC وAV1.** مرمّزات، أي طرق لتقليص حجم الصورة. تحقق مما تقرؤه أجهزتك.`,
        `**Transcoding.** صنع النسخ انطلاقاً من الأصل.`,
        `**FFmpeg.** أداة حرة تستطيع ذلك.`,
        `**CDN.** شبكة نقاط التوزيع.`,
        `**Origin shield.** نقطة توزيع توضع أمام الخادم الأصلي، حتى لا يجيب إلا مرة واحدة.`,
        `**Signed URL.** عنوان تنتهي صلاحيته.`,
        `**DRM.** Widevine وFairPlay وPlayReady ثلاثة أنظمة لإدارة الحقوق.`,
        `**Encrypted Media Extensions.** واجهة المتصفح للتخاطب معها.`,
        `**SRT وRTMP.** طريقتان لإرسال إشارة المباشر إلى الخادم.`,
        `**Low latency.** بث مباشر بتأخر أقل، وباحتياط أقل.`,
        `**WebVTT.** ملف الترجمة المكتوبة والفصول.`,
        `**LUFS.** وحدة شدة الصوت كما تُحَسّ.`,
        `**QoE.** الجودة كما يعيشها المشاهد: البداية والتوقفات ودقة الصورة.`,
        `**Watermark.** العلامة المرتبطة بنسخة.`,
        `**Geo-restriction.** فتح العمل حسب بلد مقدَّر.`,
      ] },
      { heading: 'البناء، دليلاً بعد دليل', body: [
        `لا مدة هنا. في كل مرحلة، شيء تستطيع التحقق منه بنفسك.`,
      ], preOrdered: [
        `**عشرة أعمال مع بطاقاتها الكاملة.** الدليل: يقرأ شخص من الخارج كل بطاقة، ويقول هل يمكن النشر.`,
        `**التحضير.** الدليل: ملف مودَع يصبح خمس نسخ، وملف تالف يُرفض بجملة واضحة.`,
        `**المشغّل على الويب والهاتف.** الدليل: رحلة الحافلة، من الانطلاق إلى الوصول، دون لمس الشاشة.`,
        `**مكتب الفريق.** الدليل: نشر يقوم به شخصان، ثم سحب من كل مكان، مع قياس الوقت.`,
        `**الحسابات والوصول.** الدليل: ملف الطفل لا يعثر على عنوان مخفي.`,
        `**الدفع، إذا كان العمل مدفوعاً.** الدليل: دفع مرفوض، ثم معاد، واشتراك واحد فقط.`,
        `**عرض أول صغير، بمدعوّين.** الدليل: الأرقام الأربعة في الصباح التالي، مع تعريفها.`,
        `**عائلة واحدة من أجهزة التلفاز.** الدليل: شخص يدخل برمز، بلا مساعدة.`,
      ], after: [
        `يأتي المباشر وبقية أجهزة التلفاز والاقتراحات حين توجد هذه الأدلة الثمانية. **المرحلة الرابعة مفيدة وحدها: فريق ينشر ويسحب دون أن يتصل بأحد.**`,
      ] },
      { heading: 'مشروعك في صفحة واحدة', body: [
        `انسخ هذه الأسطر، وأجب ببضع كلمات، وأرسل الورقة نفسها إلى كل شركة.`,
      ], preOrdered: [
        `**مشروعك:** أفلام، أو قناة، أو نادٍ، أو أرشيف، أو فيديوهات داخلية، أو اشتراك.`,
        `**الأعمال:** كم ساعة اليوم، وكم ساعة في الأسبوع بعد ذلك.`,
        `**الحقوق:** ما تملكه، وما أُعير لك، وما ينقص.`,
        `**الجمهور:** أي بلدان، وأي لغات، وأي هواتف.`,
        `**السهرة الأكثر ازدحاماً:** كم مشاهداً في اللحظة نفسها، حسب ما تعرفه.`,
        `**حسب الطلب، أو مباشر، أو قناة مبرمجة.**`,
        `**النموذج:** اشتراك، أو كراء، أو شراء، أو شريك، أو مجاني.`,
        `**وسائل الدفع** المطلوبة، ومن أي بلدان.`,
        `**الأجهزة،** حسب أهميتها.`,
        `**المسارات الصوتية والترجمة المكتوبة،** ومن يراجعها.`,
        `**ما يشترطه كل صاحب حق** من حماية.`,
        `**من يودع، ومن يوافق، ومن يسحب.**`,
        `**الأرقام التي تُقدَّم** لأصحاب الحقوق، مع تعريفها.`,
        `**ما نحفظه عن الناس، وإلى متى.**`,
        `**باسم من** ستكون الشيفرة والحسابات.`,
      ], after: [
        `تُكتب النسخة الطويلة مع [دفتر الشروط](${L.cahier}). وللموازنة بين خدمة موجودة وحل على المقاس، انظر [كيف تقرّر](${L.choisir}).`,
      ] },
      { heading: 'أفضل الشركات لإنشاء منصة بث في الجزائر', body: [
        `لا ترتّب هذه الصفحة أحداً. ولنقلها بوضوح: **لم نتحقق من أي هذه الشركات سبق أن بنت منصة فيديو.** إليك قوائم مع مصادرها، حسب ما تبحث عنه.`,
      ], list: [
        `**تطبيق لجمهورك:** [شركات تطوير التطبيقات](${L.apps}).`,
        `**خدمة بالاشتراك:** [تطوير SaaS](${L.saas}).`,
        `**برنامج على طريقتك:** [تطوير البرمجيات على المقاس](${L.sm}).`,
        `**موقع يعرض أعمالك:** [وكالات إنشاء المواقع](${L.web}).`,
        `**بيع محتويات رقمية دون بناء:** [منصات المنتجات الرقمية](${L.numeriques}).`,
        `**دفع عبر الإنترنت:** [حلول الدفع](${L.paiement}).`,
        `**مكان للخوادم:** [شركات الاستضافة](${L.hebergeurs}) و[مراكز البيانات](${L.dc}).`,
      ], after: [
        `ثم سبعة أسئلة، للجميع، ونحن منهم. **اطلب عرضاً لا جواباً.**`,
      ], ordered: [
        `**«هذا فيلمنا. أرونا نسخه، وقائمة القطع.»**`,
        `**«شغّلوه على هذا الهاتف القديم، ثم اقطعوا شبكة البيت. ماذا يحدث؟»**`,
        `**«ينتهي الحق هذا المساء عند منتصف الليل. أرونا الشاشة بعد دقيقة منه.»**`,
        `**«كم مشاهداً في اللحظة نفسها، وكيف قستم ذلك؟»**`,
        `**«الحلقة الخاطئة منشورة. اسحبوها من كل مكان، أمامنا.»**`,
        `**«كم تكلّف ساعة مشاهدة، في مساء هادئ وفي مساء عرض أول؟»**`,
        `**«سنغادر بعد سنة. أعيدوا إلينا الأصول والبطاقات وقائمة المشتركين.»**`,
      ] },
      { heading: 'Symloop والصفحة التالية', body: [
        `Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. تبني برمجيات على المقاس، وتطبيقات iOS وAndroid، ومنصات ويب، وSaaS، وأنظمة ذكاء اصطناعي، منها ذكاء اصطناعي خاص، على خوادم العميل أو في أوروبا. **الأعمال والتراخيص ونقاط التوزيع تأتي من جهات أخرى: منك، ومن شركائك، ومن مورّدين يُختارون معك. ومهنتنا البرنامج الذي يربط بينها.**`,
        `أربع نقاط تعرفها قبل أن تكتب إلينا.`,
      ], list: [
        `**نطاق عمل مكتوب قبل البدء.** النسخ، وبطاقة الحقوق، وصفحة الانتظار، والسحب بحركة واحدة، مكانها فيه. وإذا كانت نقطة تهمّك، فاطلب أن تُكتب.`,
        `**عرض كل أسبوعين.** تعال مع من سينشر كل خميس. فأسئلته هي الأسئلة الصحيحة.`,
        `**الشيفرة والحسابات باسم العميل.** وإذا أردت قاعدة أخرى، فاطلب كتابتها في نطاق العمل.`,
        `**تقييم 5.0 على Clutch،** يُقرأ في مصدره.`,
      ], after: [
        `انظر [تطوير البرمجيات](${L.soft})، ثم [اكتب إلينا](${L.contact}) مع ثلاثة أشياء: عمل تملك حقوقه، وبطاقته ولو ناقصة، والسهرة الأكثر ازدحاماً التي تتخيّلها. **لا تحتاج إلى دفتر شروط مكتمل لنبدأ الحديث.**`,
      ] },
      { heading: 'اثنا عشر سؤالاً عن إنشاء منصة بث', faq: [
        { q: 'كيف يتم إنشاء منصة بث؟', a: `ابدأ بعشرة أعمال تملك حقوقها، مع بطاقاتها. حضّر كل فيلم في عدة نسخ مقطوعة إلى قطع، وابنِ مشغّل الويب والهاتف، ثم مكتب الفريق والحسابات والدفع. وتدرّب على عرض أول صغير قبل الفتح للجميع.` },
        { q: 'كيف تُنشأ قناة تلفزيونية على الإنترنت؟', a: `صف خدمتك، واسأل الجهة المختصة هل تحتاج إلى ترخيص، قبل البناء. ثم إن القناة المبرمجة بداية جيدة: فيديوهات جاهزة تتوالى حسب جدول. ويأتي المباشر بعدها، بمصدر ثانٍ وشخص مناوب.` },
        { q: 'كيف يُنشأ موقع بث قانوني؟', a: `لا تنشر إلا أعمالاً تملك حقوقها، بدليل مكتوب. تذكر كل بطاقة صاحب الحق، والبلدان، والتواريخ، واللغات، والموسيقى، ومن ظهر في العمل، والاستعمالات المسموحة. واطلب من مختص قراءة عقودك.` },
        { q: 'ما هي منصة فيديو حسب الطلب؟', a: `الفيديو حسب الطلب، أو VOD، يعني أن العمل ينتظر وأن المشاهد يختار متى يشاهده. تجمع المنصة فهرساً وحقوقاً وحسابات ومشغّلاً وتطبيقات. وقد يكون النموذج اشتراكاً أو كراءً أو شراءً أو وصولاً مجانياً.` },
        { q: 'أي نسخ من الفيلم يجب تحضيرها؟', a: `عدة نسخ، منها نسخة خفيفة جداً. في مثالنا، تخدم النسخة 1080 وحدها خمسة مشاهدين من عشرين. وبإضافة النسخة 240، يشاهد 19، مقابل 150 ميغابايت إضافية على القرص. قِس اتصالات جمهورك وشاشاته قبل تثبيت القائمة.` },
        { q: 'كم شخصاً يستطيع المشاهدة في الوقت نفسه؟', a: `اضرب سرعة كل مشاهد في عدد المشاهدين. في مثالنا، يطلب 1200 مشاهد 3000 ميغابت في الثانية، ويمتلئ الخادم الأصلي عند 400. وتجيب نقاط التوزيع مكانه عن جزء كبير من القطع. تدرّب على السهرة قبل إعلانها.` },
        { q: 'كم فيلماً يلزم للافتتاح؟', a: `احسب الإضافات بدلاً من ذلك. في مثالنا، 60 ساعة تعجب المشترك، مع ساعتين جديدتين كل أسبوع، تدوم 15 أسبوعاً لمن يشاهد ست ساعات في الأسبوع. فهرس صغير في موضوع واحد، بيوم نشر ثابت، اختيار صادق.` },
        { q: 'هل يمكن منع نسخ فيلم؟', a: `لا، ليس تماماً. الرابط الذي تنتهي صلاحيته، وتحديد الشاشات، والتشفير، والعلامة المائية، تُصعّب النسخ أو تساعد على معرفة مصدره. ولا أحد يستطيع منع تصوير شاشة. احمِ العمل عند المستوى الذي يطلبه صاحبه، دون إزعاج من يدفع.` },
        { q: 'هل تعمل المنصة باتصال ضعيف؟', a: `نعم، إذا وُجدت نسخة خفيفة، وإذا كان المشغّل يغيّر النسخة أثناء الفيلم. وتحت سرعة معينة، لا يمرّ شيء: اقترح عندئذ التنزيل في البيت، أو الصوت وحده. جرّب خارج المكتب، بهاتف عادي.` },
        { q: 'هل يتطلب تطبيق التلفاز عملاً منفصلاً؟', a: `نعم. نشاهده من بعيد، بأربعة أسهم وزر، ولكل عائلة من أجهزة التلفاز أدواتها. ابدأ بالويب والهاتف، ثم أضف عائلة واحدة، مع الدخول برمز.` },
        { q: 'هل يمكن أن يدفع المشتركون بالدينار؟', a: `توجد حلول للدفع عبر الإنترنت في الجزائر، مذكورة مع مصادرها في صفحتنا الخاصة بالدفع، ورابطها أعلاه. تحقق لدى كل منها هل تقبل الاشتراك، واقرأ قواعد متاجر التطبيقات قبل رسم الشاشة.` },
        { q: 'من يستطيع تطوير منصة بث في الجزائر؟', a: `شركة برمجيات للفهرس والحقوق والتطبيقات ومكتب الفريق، مع مورّدين لنقاط التوزيع والاستضافة. تحيل هذه الصفحة إلى قوائم مع مصادرها، ولا ترتّب أحداً. اطرح الأسئلة السبعة على كل شركة، ونحن منها.` },
      ] },
    ],
    pullQuotes: [
      { after: 5, text: 'أصغر صفحة هي التي أدخلت أكبر عدد من الناس.' },
      { after: 11, text: 'الصورة الجميلة لا تقول لمن هي.' },
      { after: 15, text: 'كل صفحة تبقى قبل الفيلم يجب أن تستحق مكانها.' },
    ],
    cta: { eyebrow: 'الصفحة التالية', title: 'كم ثانية قبل صورتك الأولى؟', body: 'عُدّها مرة، خارج المكتب، بهاتف عادي، ثم أخبرنا. Symloop، شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. نطاق عمل مكتوب قبل البدء، وعرض كل أسبوعين، والشيفرة والحسابات باسمك.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.radio, kind: 'الصوت', name: 'إنشاء تطبيق إذاعة' },
      { href: L.formation, kind: 'الدروس', name: 'إنشاء منصة تكوين على الإنترنت' },
      { href: L.biblio, kind: 'الكتب', name: 'إنشاء مكتبة رقمية' },
      { href: L.billet, kind: 'التظاهرات', name: 'بيع التذاكر والمراقبة عند الباب' },
      { href: L.transcription, kind: 'ذكاء اصطناعي', name: 'تحويل الصوت إلى نص' },
      { href: L.recherche, kind: 'البحث', name: 'بحث يفهم العربية والفرنسية والدارجة' },
    ] },
  },
};

const KEYWORDS = "créer une plateforme de streaming, créer une plateforme de streaming Algérie, créer une application de streaming, créer un site de streaming légal, plateforme VOD, plateforme vidéo, vidéo à la demande, créer une chaîne TV en ligne, plateforme de streaming musical, create a streaming platform, streaming app development, video on demand platform, create an online TV channel, video platform Algeria, إنشاء منصة بث, تطبيق بث, منصة فيديو حسب الطلب, قناة تلفزيونية على الإنترنت, منصة بث في الجزائر";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}

export async function getStaticProps({ locale }) {
  return { props: { ...(await serverSideTranslations(locale, ['common'])) } };
}
