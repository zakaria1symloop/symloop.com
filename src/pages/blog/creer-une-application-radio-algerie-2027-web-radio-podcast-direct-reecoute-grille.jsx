import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/creer-une-application-radio-algerie-2027-web-radio-podcast-direct-reecoute-grille.mjs';

const SLUG = 'creer-une-application-radio-algerie-2027-web-radio-podcast-direct-reecoute-grille';
const FIGURES = ['heure', 'poids', 'reserve', 'etiquettes', 'antenne'];
const DATE = '2026-12-28';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  sm: '/developpement-logiciel-sur-mesure-algerie/',
  apps: '/top-entreprises-developpement-application-algerie/',
  mobiles: '/entreprises-developpement-application-mobile-algerie/',
  free: '/freelance-algerie/',
  comalger: '/agences-communication-alger/',
  comoran: '/agences-communication-oran/',
  journaux: '/journaux-algeriens-en-ligne/',
  stores: '/paypal-stripe-google-play-chatgpt-algerie/',
  journal: '/blog/creer-un-journal-en-ligne-algerie-2027-site-d-actualite-magazine-application-redaction/',
  transcription: '/blog/logiciel-transcription-audio-en-texte-algerie-2027-compte-rendu-de-reunion-ia-arabe-darija/',
  formation: '/blog/comment-creer-une-plateforme-de-formation-en-ligne-algerie-2027-e-learning-paiement-acces-videos-protegees-quiz-certificat-suivi-des-eleves/',
  apkpost: '/blog/creer-une-application-android-algerie-2027-telephones-modestes-batterie-permissions-apk-google-play/',
  iospost: '/blog/creer-une-application-iphone-algerie-2027-ecran-verrouille-widget-face-id-testflight-app-store/',
  notifs: '/blog/notifications-application-algerie-2027-push-sms-whatsapp-boite-in-app-quel-canal-pour-quel-message-pourquoi-elles-n-arrivent-pas-cout-par-envoi/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  chat: '/blog/creer-une-application-de-chat-algerie-2027-messagerie-groupes-appels-hors-ligne-chiffrement/',
  saas: '/blog/lancer-un-saas-en-algerie-2027-abonnement-paiement-calendrier/',
  webapp: '/blog/transformer-un-site-web-en-application-mobile-algerie-2027-webview-pwa-android-iphone/',
  bilingue: '/blog/application-en-arabe-et-en-francais-algerie-2027-droite-a-gauche-chiffres-dates-polices-traductions-darija-ce-qu-on-construit/',
  llm: '/blog/deployer-un-modele-ia-sur-ses-serveurs-algerie-2027-llm-prive-quel-modele-quelle-machine-cout-par-requete-quand-rester-sur-une-api/',
  recherche: '/blog/recherche-dans-une-application-algerie-2027-catalogue-arabe-francais-darija-fautes-synonymes-classement-zero-resultat/',
  backup: '/blog/si-le-serveur-meurt-demain-algerie-2027-sauvegardes-restauration-testee-perte-maximale-delai-de-reprise-copie-inalterable/',
  cahier: '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/',
  choisir: '/blog/entreprise-developpement-logiciel-algerie-2027-sur-mesure-ou-logiciel-existant-comment-choisir/',
  android: 'https://developer.android.com/media/media3/session/background-playback',
  cars: 'https://developer.android.com/training/cars/media',
  ios: 'https://developer.apple.com/documentation/avfoundation/configuring-your-app-for-media-playback',
  carplay: 'https://developer.apple.com/carplay/',
  rss: 'https://podcasters.apple.com/support/823-podcast-requirements',
  transcripts: 'https://podcasters.apple.com/support/5316-transcripts-on-apple-podcasts',
  hls: 'https://www.rfc-editor.org/rfc/rfc8216',
  wai: 'https://www.w3.org/WAI/media/av/transcripts/',
};

const CONTENT = {
  fr: {
    kind: 'Radios, médias, universités, podcasts · Direct, réécoute, grille · Algérie · 2027',
    title: 'Application radio en Algérie (2027) : créer une web radio et un podcast, du direct à la réécoute',
    dek: 'Le direct passe une seule fois. Ce que l’on n’a pas gardé, coupé et nommé, personne ne le retrouve. Voici comment construire une application radio qui sait faire les deux : diffuser et garder.',
    publishedAt: 'Décembre 2026', readTime: '34 min de lecture', author: 'Symloop', about: ['Application radio', 'Application web radio', 'Créer une web radio', 'Créer une application radio', 'Application podcast', 'Créer un podcast', 'Web radio Algérie', 'Radio en ligne Algérie', 'Podcast Algérie'],
    intro: [
      `**Une application radio diffuse un programme en direct, garde les émissions pour la réécoute, et aide chacun à retrouver celle qu’il cherche.** Elle peut porter une radio FM, une web radio ou un podcast.`,
      `**Vous voulez seulement écouter une radio sur votre téléphone ?** Cette page n’est pas pour vous : elle s’adresse aux personnes qui veulent en créer une. Cherchez le nom de la radio sur son propre site, ou dans le magasin d’applications de votre téléphone.`,
      `La suite est écrite pour une radio ou un média qui veut sa propre application ; pour une université, une association, un quartier, un centre commercial ou une entreprise à plusieurs sites qui veut ouvrir une web radio ; pour une personne qui fait un podcast et veut un public à elle ; pour quelqu’un qui veut réunir des podcasts, des histoires ou des leçons en un seul endroit. Elle pense aussi à l’auditeur qui vit loin, avec quelques heures de décalage.`,
      `**Une précision, une seule fois.** La radio, sa grille, le trajet, les personnes et les comptes qui suivent sont des exemples construits. Seul le calcul du poids du son, en mégaoctets, est un calcul réel. Les pages officielles citées ont été lues le 28 décembre 2026. Ouvrir une radio et diffuser de la musique ont leurs règles en Algérie : cette page n’en résume aucune, et vous dit à qui les demander.`,
    ],
    sections: [
      { heading: 'Il est 8 h 20, et l’entretien est fini', body: [
        `La scène est construite pour l’exemple. Une petite radio prépare une bonne émission pour 8 h. L’invité est rare, les questions sont justes. À 8 h 20, une personne ouvre l’application. L’entretien vient de finir. Elle entend une annonce, puis une chanson. Rien à l’écran ne dit ce qu’elle a manqué.`,
        `Dans le tramway, le son s’arrête quatre fois. Le soir, elle cherche le nom de l’invité. Aucun résultat. L’émission existe pourtant, quelque part au studio, dans un fichier qui s’appelle « emission_final_2.mp3 ».`,
      ], after: [
        `Cette radio avait un micro, un invité et du talent. Il lui manquait une jarre.`,
        `Le direct est un filet d’eau : il passe une fois, et tout le monde entend la même chose au même moment. Le podcast est une jarre : elle garde ce que le filet a donné, et chacun boit à son heure. Une bonne application fait les deux. **Et le gros du travail se trouve entre les deux : couper, nommer, garder, retrouver.**`,
        `Quatre idées tiennent toute la page. Le direct est un rendez-vous, la réécoute est une mémoire. Le réseau fait partie du programme. Un enregistrement sans titre, sans date et sans résumé reste introuvable pour qui cherche. Enfin, le téléphone est dans une poche : votre application sera entendue bien plus que regardée.`,
      ] },
      { heading: 'Un podcast qui commence n’a pas besoin d’application', body: [
        `Une personne, une idée, un épisode toutes les deux semaines ? Pour créer un podcast, il faut un micro, un hébergement qui fournit un flux RSS, et une page simple avec les épisodes. C’est assez pour être entendu et pour apprendre. Gardez votre argent pour le son.`,
        `Une application devient utile quand un de ces signes apparaît.`,
      ], list: [
        `**Vous avez un programme en direct,** avec des heures, et des gens qui veulent arriver à l’heure.`,
        `**On vous écoute là où le réseau manque,** et il faut pouvoir télécharger.`,
        `**Vous avez plusieurs émissions,** et l’une cache les autres.`,
        `**Vous avez des membres,** qui reçoivent quelque chose de plus.`,
        `**Vous voulez prévenir vous-même,** sans dépendre de ce qu’une autre plateforme choisit de montrer.`,
        `**Le public veut participer :** un message vocal, un vote, une question.`,
      ], after: [
        `Aucun de ces signes ? Restez avec le flux et la page. **Vous pourrez ajouter une application plus tard, sans rien perdre, si l’adresse de votre flux vous appartient.** Nous y revenons plus bas.`,
      ] },
      { heading: 'Direct, réécoute, podcast : trois mots, deux fichiers', body: [
        `On mélange ces mots. Les séparer évite de commander deux fois la même chose.`,
      ], preOrdered: [
        `**Le direct.** Un son continu, sans début ni fin. Celui qui arrive prend le programme là où il en est. Rien n’est encore un fichier.`,
        `**La réécoute.** Le même programme, découpé après coup : l’émission de 8 h, celle de 9 h. Elle peut garder les annonces et les chansons, si les droits le permettent.`,
        `**Le podcast.** Un épisode préparé pour être écouté seul. On a retiré l’heure, la circulation, les chansons parfois. Il a un titre, un résumé, une image, et il part dans un flux que d’autres applications savent lire.`,
      ], after: [
        `La réécoute et le podcast peuvent partir du même enregistrement. Ils n’ont pas le même montage, ni forcément les mêmes droits. **Une application web radio sérieuse range donc l’original d’un côté, et ce qu’elle publie de l’autre.**`,
        `Vous voulez créer une web radio et vous partez de zéro ? Commencez par trois épisodes enregistrés. Ils montrent si vous tenez le rythme. Une grille de direct demande du monde chaque jour, y compris le vendredi matin.`,
      ] },
      { heading: 'Six radios, six besoins différents', body: [
        `« Web radio Algérie », « radio en ligne Algérie », « application podcast » : derrière ces mots se cachent des projets qui n’ont presque rien en commun. Cherchez la ligne qui vous ressemble : le geste qui compte, ce que l’on craint, ce qui tue le projet.`,
      ], preOrdered: [
        `**Une radio qui émet déjà en FM.** Le geste : reprendre l’antenne telle quelle, puis découper les émissions. La crainte : que l’application montre un autre programme que celui de l’air. Ce qui tue le projet : une grille mise à jour à deux endroits.`,
        `**Une web radio d’université ou d’école.** Le geste : passer le studio d’une équipe à la suivante en dix minutes. La crainte : l’antenne laissée ouverte pendant les vacances. Ce qui tue le projet : une seule personne qui connaît les mots de passe, et qui termine ses études.`,
        `**Un média avec des podcasts.** Le geste : publier l’article et l’épisode ensemble. La crainte : un épisode corrigé ici, et pas ailleurs. Ce qui tue le projet : deux outils qui ne se parlent pas. L’article lui-même a [sa propre page](${L.journal}).`,
        `**Une entreprise ou une chaîne de magasins.** Le geste : la même musique partout, et une annonce pour un seul magasin. La crainte : une annonce fausse à l’heure de pointe. Ce qui tue le projet : une coupure de connexion qui laisse trente magasins muets.`,
        `**Une association, un centre culturel, une mosquée.** Le geste : retrouver une leçon par son thème et sa date. La crainte : un enregistrement publié sans l’accord de la personne qui parle. Ce qui tue le projet : cinq cents fichiers sans nom.`,
        `**Une personne qui réunit des podcasts.** Le geste : donner envie d’un premier épisode en une minute. La crainte : des émissions reprises sans accord. Ce qui tue le projet : un catalogue vide le premier jour.`,
      ], after: [
        `Deux lignes vous parlent ? Écrivez laquelle passe en premier. **Une première version qui sert bien une seule ligne vaut mieux qu’un outil moyen pour les six.**`,
      ] },
      { heading: 'Du micro à l’oreille : cinq étapes', body: [
        `Suivez le son, étape après étape. À chacune, il peut s’arrêter.`,
      ], preOrdered: [
        `**Le studio.** Des voix, des chansons, une console ou un ordinateur. Il casse quand un câble bouge, ou quand un bouton reste fermé.`,
        `**L’encodeur.** Un programme ou un boîtier qui transforme le son en données assez légères pour voyager. Il casse quand l’ordinateur redémarre pour une mise à jour, en pleine émission.`,
        `**Le serveur.** Il reçoit un son et le redonne à chacun. Il casse quand il est seul, et que personne ne le surveille.`,
        `**Les copies proches des auditeurs.** Des serveurs de relais répètent le son à plusieurs endroits. Votre studio n’envoie alors qu’une seule fois, que vous ayez dix auditeurs ou dix mille. Elles cassent quand on a mal réglé ce qu’elles gardent, et combien de temps.`,
        `**L’application.** Elle demande, attend, joue, et recommence après un trou. Elle casse dans la poche, écran éteint, là où personne ne la voit.`,
      ], after: [
        `Un détail rend service toute l’année : **le studio enregistre toujours chez lui, même quand la liaison est coupée.** L’émission peut manquer au direct et arriver quand même dans la jarre.`,
        `Demandez à voir ce chemin dessiné sur une feuille, avec le nom de la personne qui répond à chaque étape. Si une étape n’a pas de nom, c’est par là que la panne arrivera.`,
      ] },
      { heading: 'Arriver à 8 h 20 sans avoir tout perdu', body: [
        `Prenons une heure d’exemple, de 8 h à 9 h. Infos, 6 minutes. Entretien, 14. Chanson précédée d’une annonce, 5. Question des auditeurs, 15. Reportage, 12. Météo et fin, 8. Total : 60 minutes.`,
        `**Déplacez l’heure d’arrivée.** Regardez ce qui est passé, ce qu’il reste, et ce que la jarre a gardé.`,
      ], visual: 'heure', after: [
        `À 8 h 20, deux parties sont manquées en entier, dont l’entretien, et il reste 40 minutes de direct. À 8 h 35, trois parties sont passées, et la question des auditeurs est commencée depuis 10 minutes. À 8 h 55, il reste 5 minutes, et la jarre contient les 6 parties.`,
        `Sans réécoute, l’application n’offre que ce qui reste. Avec elle, une phrase suffit en haut de l’écran : « L’entretien de 8 h 06 est fini. Écouter depuis le début ? » **Ce bouton est peut-être le plus important de toute votre application radio.** Il demande un travail discret : savoir à quelle minute chaque partie a vraiment commencé.`,
        `Trois gestes à prévoir. Reprendre l’émission en cours depuis son début. Revenir de trente secondes, parce qu’un klaxon a couvert un nom. Et rejoindre le direct d’un seul appui, avec un mot qui dit où l’on se trouve : « en direct » ou « 12 minutes de retard ».`,
      ] },
      { heading: 'La grille : un tableau, une personne, une seule vérité', body: [
        `La grille décide de tout : ce que l’écran annonce, où l’on coupe, qui reçoit une notification. Si elle ment, tout ment.`,
      ], list: [
        `**Un seul endroit pour la changer.** Le site, l’application et le studio la lisent. Personne ne la recopie.`,
        `**Une personne qui en répond,** et une autre qui la remplace. Chaque changement garde un nom et une heure.`,
        `**Le prévu et le réel.** L’émission a commencé à 8 h 03 ? Le studio appuie sur un bouton, et la coupe suit l’heure réelle.`,
        `**Les rediffusions disent leur nom.** « Rediffusion du mardi » évite un message d’auditeur qui attend une réponse en direct.`,
        `**Ramadan et les jours spéciaux.** Une grille à part, préparée avant, avec sa date de début et sa date de fin. Ce qui dépend du coucher du soleil change chaque jour et selon la ville : la grille doit l’accepter.`,
        `**L’imprévu.** Une émission spéciale décale le reste. L’application affiche « le programme est modifié », et ne fait pas semblant.`,
      ], after: [
        `**Et les auditeurs qui vivent ailleurs ?** Une émission de 20 h à Alger tombe à une autre heure à Montréal, et l’écart change quand un pays passe à l’heure d’été. Affichez les deux : « 20 h à Alger, 14 h chez vous ». Pour ces personnes, la réécoute compte plus que le direct : elles se réveillent quand l’émission est finie. **Une grille de diaspora commence donc par « ce que vous avez manqué cette nuit ».**`,
      ] },
      { heading: 'Combien pèse une heure de son', body: [
        `Ici, le calcul est réel. Un débit de 64 kbit/s, ce sont 64 000 bits chaque seconde. On multiplie par 3 600 secondes, on divise par 8 pour passer en octets, puis par 1 000 000 pour passer en mégaoctets.`,
        `L’écoute, elle, est un exemple : une personne qui écoute 40 minutes par jour, pendant 22 jours. **Choisissez un débit.**`,
      ], visual: 'poids', after: [
        `À 64 kbit/s, une heure pèse 28,8 Mo, et 1 000 Mo contiennent 34,7 heures. L’écoute de l’exemple pèse 422,4 Mo sur 22 jours. À 128 kbit/s, tout double : 57,6 Mo l’heure, et 844,8 Mo. À 24 kbit/s, l’heure tombe à 10,8 Mo.`,
        `De l’autre côté du fil, 500 personnes au même moment demandent 32 Mbit/s à 64 kbit/s, et 96 Mbit/s à 192 kbit/s. C’est le son seul, sans ce que le réseau ajoute autour. Voilà pourquoi le studio n’envoie pas lui-même à chacun : un serveur s’en charge.`,
        `**Quel débit choisir ?** Aucun tableau ne le dira à votre place. Faites un essai sans indication : une voix, une chanson, trois débits, dix personnes, des écouteurs ordinaires. Laissez ensuite un réglage simple dans l’application, « économiser mes données », avec le poids affiché en clair. Et proposez de ne télécharger qu’en Wi-Fi.`,
      ] },
      { heading: 'La réserve : cacher les trous, payer en retard', body: [
        `L’application peut garder quelques secondes d’avance. Quand le réseau disparaît, elle vide cette réserve. S’il revient à temps, personne n’a rien entendu.`,
        `Voici un trajet d’exemple avec 8 trous, de 4 à 55 secondes. Quatre règles, posées par nous. Un trou plus court que la réserve, ou égal, ne s’entend pas. D’un trou plus long, on n’entend que ce qui dépasse la réserve. La réserve se remplit de nouveau entre deux trous. Et elle fixe le retard minimal sur le direct. **Changez la réserve.**`,
      ], visual: 'reserve', after: [
        `Sans réserve, les 8 trous s’entendent, soit 191 secondes de silence. Avec 15 secondes, il en reste 4 : c’est le trajet de notre scène. Avec 30 secondes, 3. À partir de 55 secondes, plus aucun dans cet exemple.`,
        `Alors pourquoi ne pas mettre 60 secondes pour tout le monde ? Parce que le direct arrive une minute plus tard. Le voisin crie déjà le but. Le signal de l’heure est faux. Et un jeu par téléphone devient impossible : la réponse arrive avant la question.`,
        `**Le bon choix dépend de l’émission.** Un match demande peu de retard. Un entretien en supporte beaucoup. L’application peut aussi s’adapter : le format HLS, décrit dans une norme publique, découpe le son en segments, et permet au lecteur [d’adapter le débit à l’état du réseau](${L.hls}) pour éviter les arrêts.`,
        `Il reste une chose à écrire : que dit l’application quand la réserve est vide ? Un silence inquiète. Une phrase courte à l’écran, une reprise automatique, et aucun bouton à chercher dans la poche.`,
      ] },
      { heading: 'Écran verrouillé, dans une poche', body: [
        `La page d’accueil est belle. Elle sera vue quelques secondes. Ensuite l’écran s’éteint, et l’application doit vivre une heure sans être regardée.`,
      ], list: [
        `**Continuer écran éteint.** Sur iPhone, une application n’a pas ce comportement d’office : par défaut, verrouiller l’appareil coupe son audio. Apple indique [la catégorie audio et le mode d’arrière-plan à activer](${L.ios}). Sur Android, la documentation demande de placer [le lecteur et la session média dans un service séparé de l’écran](${L.android}).`,
        `**Les commandes de l’écran verrouillé.** Le nom de l’émission, celui de la personne qui parle, pause, retour de trente secondes. C’est la vraie page d’accueil.`,
        `**Les écouteurs arrachés.** Le son se met en pause. Il ne sort pas à pleine voix dans le bus.`,
        `**Un appel arrive.** Pause, puis reprise. En direct, faut-il revenir au présent, ou là où l’on était ? Choisissez, et laissez le bouton pour l’autre choix.`,
        `**Une autre application parle.** Le guidage dit « tournez à droite ». Une chanson peut baisser de volume, une voix doit s’arrêter : deux personnes qui parlent en même temps ne se comprennent pas.`,
        `**La minuterie de sommeil.** Quinze minutes, trente, ou la fin de l’épisode. Le volume descend doucement.`,
        `**La batterie des téléphones modestes.** Écran éteint, aucune animation ne tourne, aucune image ne se recharge. Mesurez une heure d’écoute sur votre téléphone le plus ancien.`,
      ], after: [
        `Ces gestes ne se voient pas sur une maquette. **Demandez donc à les entendre pendant une démonstration, téléphone verrouillé, posé sur la table.** Le reste du métier de chaque système est expliqué ailleurs : [Android](${L.apkpost}) et [iPhone](${L.iospost}).`,
      ] },
      { heading: 'En voiture, et sur une enceinte', body: [
        `La voiture est un endroit naturel pour écouter. C’est aussi un endroit où l’on ne doit rien lire.`,
      ], list: [
        `**Android Auto.** Une application audio peut s’y brancher en exposant son catalogue et sa session média ; le système dessine alors un écran adapté à la conduite. Google prévient que l’application doit [respecter des exigences de conception précises avant d’être proposée](${L.cars}) pour la voiture sur Google Play.`,
        `**CarPlay.** Apple cite les applications audio, [musique, podcasts et autres](${L.carplay}), parmi celles qui peuvent y apparaître. Il faut demander une autorisation, l’« entitlement » CarPlay. Rien ne dit d’avance qu’elle sera accordée.`,
        `**Une simple connexion Bluetooth** suffit déjà pour entendre l’application dans une voiture qui l’accepte. Testez-la avant tout le reste.`,
        `**Une enceinte à la maison.** On veut dire un nom et entendre la bonne radio. Choisissez un nom facile à prononcer, en arabe et en français.`,
      ], after: [
        `Dans la voiture, quatre boutons suffisent : le direct, la dernière émission, la suite de l’épisode commencé, le favori. **Si une personne au volant doit chercher, l’écran est raté.** Prévoyez la voiture après les bases, mais préparez le catalogue dès le début : titres courts, une image carrée, un ordre clair.`,
      ] },
      { heading: 'Six étiquettes au col de la jarre', body: [
        `Revenons à « emission_final_2.mp3 ». Le son est bon. Il ne porte aucun mot que quelqu’un pourrait chercher.`,
        `Voici six étiquettes, et six recherches d’exemple. Quelqu’un tape le nom de l’invité. Quelqu’un veut une question précise, sans écouter 48 minutes. Une personne sourde ou malentendante veut lire. Une autre est dans le bruit et décide en lisant. Un moteur de recherche ou un assistant IA, dans notre exemple, lit le texte et non le son. Et quelqu’un se souvient seulement de la semaine. **Ajoutez, retirez.**`,
      ], visual: 'etiquettes', after: [
        `Avec un titre et une date, une seule recherche aboutit sur 6. Ajoutez un résumé écrit : 3. Les noms des voix : 4. Les chapitres : 5. Le texte complet : 6. Le titre seul n’en satisfait aucune, et trois recherches en ont pourtant besoin.`,
        `Le texte complet n’est pas un luxe. L’initiative d’accessibilité du W3C rappelle que les transcriptions servent [aux personnes sourdes, malentendantes, ou qui ont du mal à traiter ce qu’elles entendent](${L.wai}). Il sert aussi à quiconque lit dans une salle d’attente.`,
        `Dans notre tableau, le nom de l’invité est une étiquette à part. La raison est simple : une transcription peut mal écrire un nom propre. Une personne l’écrit donc à la main, en arabe et en français, avec l’accord de l’intéressé. **Cinq minutes après chaque émission, le studio encore allumé : c’est le moment de remplir les étiquettes.** Le lendemain, il est déjà trop tard. Pour que la recherche accepte les fautes et les deux écritures, voyez [la recherche dans une application](${L.recherche}).`,
      ] },
      { heading: 'Le flux du podcast : une adresse à garder chez vous', body: [
        `Un flux RSS est un fichier texte, à une adresse fixe. Il liste vos épisodes : titre, date, résumé, adresse du son. Les applications de podcast viennent le relire. Vous publiez une fois, et l’épisode apparaît partout où vous avez inscrit ce flux.`,
        `Apple publie [ses exigences pour un flux](${L.rss}). En voici l’essentiel, tel que nous l’avons lu.`,
      ], list: [
        `**Une adresse publique,** sans mot de passe, au format RSS 2.0.`,
        `**Au moins un épisode, et une image** pour l’émission.`,
        `**Un fichier son par épisode,** avec son adresse, sa taille et son type.`,
        `**Un identifiant unique par épisode, qui ne change jamais.** S’il change, un ancien épisode risque de passer pour un nouveau.`,
        `**Des noms de fichiers simples :** des lettres sans accent et des chiffres. Pas d’arabe ni d’espace dans le nom du fichier. Le titre, lui, s’écrit comme vous voulez.`,
        `**Un serveur qui accepte de n’envoyer qu’une partie du fichier,** pour avancer dans l’épisode.`,
      ], after: [
        `Voici le conseil qui compte le plus. **Mettez l’adresse du flux sous votre propre nom de domaine.** Si vous changez d’hébergeur, l’adresse reste, et vos abonnés aussi. Si elle appartient à un service, demandez par écrit, avant de signer, comment elle se redirige le jour où vous partez.`,
      ] },
      { heading: 'Votre application et les autres plateformes, ensemble', body: [
        `Faut-il choisir ? Non. Ces endroits n’ont pas le même rôle.`,
      ], preOrdered: [
        `**Les plateformes de podcast servent à être découvert.** Quelqu’un cherche un sujet et tombe sur votre épisode. Vous y êtes un nom parmi d’autres, et c’est normal.`,
        `**Votre site sert à être trouvé et cité.** Une page par épisode, avec le texte. Un lien que l’on peut envoyer à n’importe qui.`,
        `**Votre application sert à celles et ceux qui reviennent.** Le direct, la suite de l’épisode, le téléchargement, la question posée à l’antenne, les membres.`,
      ], after: [
        `Tout part du même flux, donc tout reste pareil. Certains épisodes peuvent arriver d’abord dans l’application, puis ailleurs : dites-le franchement, sans punir personne.`,
        `Une application de podcast peut aussi naître de votre site actuel. Attention pourtant : une simple page enveloppée dans une application gère mal l’écran verrouillé, si rien d’autre n’est ajouté. [Du site à l’application](${L.webapp}) compare les solutions. **Et mettez un bouton « partager à cette minute » : une phrase forte circule mieux que 48 minutes.**`,
      ] },
      { heading: 'Tirer un épisode du direct', body: [
        `L’émission finit à 9 h. À 9 h 15, l’épisode peut être en ligne. Voici un chemin qui tient chaque jour.`,
      ], preOrdered: [
        `**La machine coupe d’après la grille,** corrigée par l’heure réelle de début.`,
        `**Elle garde de la marge :** une minute avant, une minute après. Couper trop court se répare mal.`,
        `**Une oreille humaine écoute les bords.** Les dix premières secondes, les dix dernières, et le passage autour de chaque chanson.`,
        `**On enlève ce qui n’a de sens qu’en direct :** l’heure, la météo, « appelez-nous maintenant ».`,
        `**On règle le volume.** Un épisode ne doit pas obliger à monter le son, puis le suivant à le baisser.`,
        `**On remplit les six étiquettes,** puis on publie. L’original, lui, ne bouge pas.`,
      ], after: [
        `**Prévoyez aussi le bouton « ne pas publier ».** Un invité a dit une adresse, un enfant a donné son nom, une accusation est partie à l’antenne. L’émission attend alors une décision, avec un nom et une date, au lieu de partir seule dans la jarre.`,
      ] },
      { heading: 'La chanson passe à l’antenne ; peut-elle aller dans le podcast ?', body: [
        `Voici une question qui arrête des projets. Un morceau peut être autorisé pour une diffusion en direct, et ne pas l’être dans un épisode que l’on télécharge. La diffusion et la copie peuvent relever de droits différents.`,
      ], list: [
        `**Ne le devinez pas.** Demandez à l’organisme qui gère les droits, et à un professionnel, en décrivant vos trois usages : direct, réécoute, téléchargement. Et précisez dans quels pays l’on vous écoute.`,
        `**Notez la réponse dans l’outil.** Chaque morceau porte une ligne : « direct seulement », « réécoute permise », « téléchargement permis », avec la preuve.`,
        `**La coupe automatique lit cette ligne.** Elle retire la chanson de l’épisode, ou la remplace par votre propre musique.`,
        `**Les voix ont aussi leurs droits.** Un accord écrit de l’invité dit où l’épisode ira, et comment demander son retrait.`,
        `**Gardez la liste de ce qui a été diffusé,** avec l’heure. On peut vous la demander, et elle ne se reconstitue pas de mémoire.`,
      ], after: [
        `**Une musique faite pour votre radio, avec un contrat clair, règle une partie de la question.** Trois minutes composées pour vous, signées, servent au générique, aux transitions et au silence de secours.`,
      ] },
      { heading: 'Écouter sans réseau', body: [
        `Un train, une route, un village entre deux antennes. Le téléchargement transforme une heure perdue en une heure d’écoute.`,
      ], list: [
        `**Un appui, et l’épisode est là.** Avec sa taille annoncée avant : 28,8 Mo pour une heure à 64 kbit/s.`,
        `**« En Wi-Fi seulement »** coché au départ. La personne le change si elle veut.`,
        `**Une place mesurée.** « Épisodes : 180 Mo sur ce téléphone. » Un téléphone modeste se remplit vite.`,
        `**L’effacement automatique,** après écoute, ou au bout d’un délai choisi. Jamais sans l’avoir dit.`,
        `**Une reprise au même endroit.** Le téléchargement coupé à la moitié continue, il ne recommence pas.`,
        `**La liste marche aussi hors ligne.** Un épisode téléchargé que l’on ne peut pas ouvrir sans réseau ne sert à rien.`,
        `**La position de lecture se garde,** et rejoint le serveur plus tard.`,
      ], after: [
        `**Le direct, lui, ne se télécharge pas.** Mais l’application peut proposer, le soir en Wi-Fi, la dernière édition de l’émission suivie. La façon de tenir des données à jour sans réseau a [sa propre page](${L.horsligne}).`,
      ] },
      { heading: 'Faire entrer les voix des auditeurs', body: [
        `Une radio sans auditeurs qui parlent est une liste de lecture. Ouvrez la porte, avec quelqu’un à l’entrée.`,
      ], list: [
        `**Le message vocal.** Une minute au plus, enregistré dans l’application. La personne se réécoute avant d’envoyer, et peut recommencer.`,
        `**L’accord, en une phrase, avant l’envoi.** « Votre voix peut passer à l’antenne et rester dans l’épisode. » Deux cases séparées. Sans la seconde, la voix quitte l’épisode.`,
        `**Le prénom est libre.** Personne n’est obligé de donner le sien.`,
        `**Le téléphone reste.** Certaines personnes n’installeront jamais rien. Une ligne, et quelqu’un qui note la question avant de passer l’appel.`,
        `**Le vote et la question du jour.** Dites que c’est un jeu, et n’en faites pas un sondage : les votants ne représentent qu’eux-mêmes.`,
        `**La discussion pendant l’émission.** Ouverte à l’heure du programme, fermée après. Si vous voulez davantage, c’est [une application de chat](${L.chat}), et un autre projet.`,
      ], after: [
        `Une personne écoute chaque message avant l’antenne. Un filtre peut trier, il ne décide pas. Prévoyez un léger délai sur les appels en direct, avec un bouton qui coupe. Pour les mineurs, demandez à un professionnel ce qu’il faut avant de publier une voix. **La règle à écrire au mur : aucune voix publiée sans l’accord de la personne.**`,
      ] },
      { heading: 'Une notification, avant l’émission choisie', body: [
        `Votre auditeur vous a confié un droit : faire vibrer sa poche. Il le retire en deux gestes.`,
      ], list: [
        `**Il choisit l’émission,** pas « les notifications ». « Me prévenir dix minutes avant le débat du mardi. »`,
        `**Un message, une raison.** Le titre, l’heure, le nom de l’invité. L’appui ouvre le direct, tout de suite.`,
        `**Pour qui vit loin, l’inverse.** « L’émission de cette nuit est prête. » À son réveil, pas au vôtre.`,
        `**L’émission est annulée ?** Le rappel aussi. C’est l’erreur la plus gênante, et elle vient d’une grille non corrigée.`,
        `**Jamais chaque épisode à tout le monde.** Dix émissions par jour feraient dix vibrations, et une désinstallation.`,
      ], after: [
        `**Une seule notification attendue vaut mieux qu’une semaine de messages ignorés.** Pourquoi un message n’arrive pas, et quel canal choisir : [la page sur les notifications](${L.notifs}) y répond.`,
      ] },
      { heading: 'Trois compteurs, trois nombres', body: [
        `Un outil dit 900, le deuxième 640, le troisième 1 200. Ces nombres sont inventés pour l’exemple, mais la question viendra. Ils peuvent être justes tous les trois : ils ne comptent pas la même chose.`,
      ], list: [
        `**Un démarrage.** Quelqu’un a appuyé. Une coupure dans un tunnel peut en faire deux.`,
        `**Une minute écoutée.** Le son a joué une minute. C’est la mesure la plus proche de l’attention, sans la prouver : le téléphone joue peut-être dans une pièce vide.`,
        `**Un téléchargement.** Le fichier est parti. Personne ne sait s’il a été ouvert.`,
        `**Un auditeur.** Un appareil, un compte, une adresse ? Demandez la définition avant de lire le nombre.`,
        `**Le maximum au même moment.** Utile pour dimensionner le serveur.`,
      ], after: [
        `Choisissez deux mesures, écrivez leur définition, et gardez-les un an. La plus utile pour l’équipe est la minute où l’on s’arrête : si beaucoup partent à la quatrième, l’introduction est trop longue.`,
        `**Mesurer n’est pas espionner.** Pas de position, pas de carnet d’adresses, pas de profil vendu. Dites en trois lignes ce que vous comptez, combien de temps, et laissez refuser. Pour les règles sur les données personnelles, demandez à un professionnel.`,
      ] },
      { heading: 'Faire vivre l’antenne', body: [
        `Nous ne donnons aucun chiffre ici. Voici des façons de faire, et ce que chacune demande à l’application.`,
      ], preOrdered: [
        `**Le message lu par la personne à l’antenne.** Simple et humain. L’application le marque « annonce », avec sa durée, pour l’enlever d’un vieil épisode.`,
        `**Un partenaire de l’émission.** Un nom dit au début et à la fin. Écrivez avec lui ce qu’il ne décide pas : les sujets et les invités.`,
        `**Des membres.** Un épisode de plus, une rencontre, un merci à l’antenne. Le direct reste ouvert à tous. L’abonnement est [un métier en soi](${L.saas}).`,
        `**Vos propres produits.** Un atelier, un livre, un enregistrement pour une entreprise.`,
        `**Une radio pour quelqu’un d’autre.** La même technique peut porter la radio interne d’une entreprise.`,
      ], after: [
        `**Une annonce se reconnaît toujours.** Un son avant, un mot à l’écran, et jamais au milieu d’une phrase. L’auditeur pardonne une annonce claire. Il ne pardonne pas d’avoir été trompé. Et avant d’ouvrir des paiements dans une application, lisez ce que [les pages officielles des magasins et des services disent de l’Algérie](${L.stores}).`,
      ] },
      { heading: 'Quand l’antenne casse', body: [
        `Cela arrive un matin, avec une seule personne au studio. Mieux vaut avoir écrit la réponse un jour calme.`,
        `Voici six incidents d’exemple. Pour chacun : ce que l’on entend, ce que le système fait seul, ce qu’une personne décide, et ce que garde le journal. **Choisissez ce qui casse.**`,
      ], visual: 'antenne', after: [
        `Prenez « L’émission part, mais muette ». C’est l’incident le plus sournois : tous les voyants sont verts, et personne n’entend rien. Un détecteur de silence compte les secondes, puis lance le son de secours. Sans lui, vous l’apprenez par un message d’auditeur.`,
        `Prenez « Un enregistrement est à retirer ». L’application, le site et le flux l’enlèvent. Mais une copie déjà téléchargée reste sur un téléphone, et les autres plateformes demandent parfois leur propre démarche. Dites-le à la personne qui a fait la demande. Ne lui promettez pas un effacement total.`,
        `**Faites l’exercice deux fois par an.** Débranchez le câble, un dimanche à une heure creuse, et regardez si la table dit vrai.`,
      ] },
      { heading: 'Les vieilles cassettes et le disque du couloir', body: [
        `Certaines radios ont des années de voix dans une armoire. Personne ne les refera.`,
      ], preOrdered: [
        `**Copiez d’abord ce qui s’abîme.** Les cassettes avant les fichiers.`,
        `**Gardez l’original sans y toucher.** On nettoie une copie. Dans dix ans, un meilleur outil repartira du premier son.`,
        `**Un nom de fichier, une règle :** année, mois, jour, émission, numéro. « 2004-11-16_debat_032 ».`,
        `**Une fiche même incomplète.** « Voix grave, vers 2004, parle d’un pont. » C’est déjà cherchable.`,
        `**Trois copies, deux endroits,** et une restauration essayée. [Comment l’essayer](${L.backup}).`,
        `**Demandez avant de publier.** Une personne a parlé à une radio, un soir, il y a vingt ans. Elle n’a pas donné son accord pour tout Internet.`,
      ], after: [
        `Commencez par vingt enregistrements, choisis par quelqu’un qui se souvient. **La mémoire de cette personne est la première archive à enregistrer.** Le texte complet viendra ensuite, et rendra le reste cherchable.`,
      ] },
      { heading: 'L’IA au studio : utile, et tenue', body: [
        `Elle fait bien des tâches longues. Elle ne doit prendre la place de personne. D’abord, ce qu’elle peut préparer.`,
      ], preOrdered: [
        `**Transcrire,** puis une personne corrige les noms, les lieux et les nombres. Le sujet a [sa page](${L.transcription}).`,
        `**Proposer des chapitres et un résumé.** L’équipe choisit, coupe, réécrit.`,
        `**Nettoyer un bruit de fond,** sur une copie, avec l’original à côté.`,
        `**Chercher dans les archives.** « Où a-t-on parlé du barrage ? » La réponse donne l’épisode et la minute, et vous écoutez.`,
      ], after: [
        `Et ce qu’elle ne doit pas faire :`,
      ], ordered: [
        `**Imiter une voix** sans l’accord écrit de la personne. Même pour rire, même pour un générique.`,
        `**Inventer une citation.** Un résumé qui prête à l’invité une phrase qu’il n’a pas dite est une faute, et elle porte votre nom.`,
        `**Répondre comme si elle était la personne à l’antenne.** Si une machine répond aux messages, elle le dit dès le premier mot.`,
        `**Partir avec vos enregistrements.** Une [IA privée](${L.llm}) peut tourner sur vos serveurs ou en Europe. Voyez [nos systèmes d’IA](${L.ai}).`,
      ] },
      { heading: 'Darija, arabe, tamazight, français', body: [
        `À l’antenne, une phrase peut commencer dans une langue et finir dans une autre. C’est la vie, et c’est difficile pour une machine.`,
      ], list: [
        `**Mesurez avec vos propres sons.** Dix minutes en darija, dix en arabe, dix en tamazight, dix en français. Comptez les mots faux, surtout les noms. Aucune promesse ne remplace cet essai.`,
        `**Chaque épisode dit sa langue.** On filtre par langue, comme par émission.`,
        `**Le titre peut exister deux fois,** en arabe et en français. L’émission est la même.`,
        `**Tamazight :** demandez à votre public quelle écriture il lit, puis vérifiez que l’application l’affiche bien sur un vieux téléphone.`,
        `**Une transcription automatique n’existe pas partout.** La page d’Apple lue ce jour [nomme onze langues](${L.transcripts}), dont le français et l’anglais ; l’arabe n’y figure pas. Elle conseille, dans ce cas, de mettre un lien vers le texte dans les notes de l’épisode.`,
        `**L’écran de droite à gauche.** La barre de lecture, les heures, un titre français au milieu : [ces endroits se testent](${L.bilingue}).`,
      ], after: [
        `**N’obligez personne à choisir une seule langue à l’entrée.** La même personne écoute les infos en arabe et le sport en darija.`,
      ] },
      { heading: 'Les autorisations, avant le premier devis', body: [
        `Ouvrir une radio ou un service audiovisuel, diffuser de la musique, installer un émetteur : ces activités ont des règles en Algérie. Nous sommes une société de logiciel, et nous n’en résumons aucune. Voici seulement les questions à porter, à l’autorité compétente et à un professionnel.`,
      ], preOrdered: [
        `**Mon projet est-il une radio, une web radio, un podcast, ou un son interne à mon entreprise ?** La réponse peut changer tout le reste.`,
        `**Que faut-il obtenir, et qui doit le demander ?** Une personne, une association, une société ?`,
        `**Puis-je diffuser de la musique ?** En direct, en réécoute, en téléchargement.`,
        `**Qui est responsable de ce qui se dit,** y compris par un auditeur au téléphone ?`,
        `**Que dois-je garder, et combien de temps ?**`,
        `**Mes serveurs peuvent-ils être ailleurs ?** Et mes auditeurs ?`,
      ], after: [
        `**Posez ces questions avant de construire.** Demandez une réponse écrite, et rangez-la avec le cahier des charges. Un logiciel se corrige. Une antenne ouverte au mauvais moment, beaucoup moins facilement.`,
      ] },
      { heading: 'Réunir des podcasts algériens en une seule application', body: [
        `« Podcast Algérie » : l’idée est belle, et la difficulté n’est pas technique. Il faut des voix, et leur accord.`,
      ], list: [
        `**L’accord d’abord.** Un flux public se lit facilement. Cela ne vous dit pas que l’auteur veut se trouver chez vous. Écrivez-lui, simplement.`,
        `**Lisez le flux, ne copiez pas le son.** L’écoute compte alors chez l’auteur, et un épisode retiré disparaît aussi chez vous.`,
        `**Trente émissions choisies.** Avec une phrase sur chacune, écrite par quelqu’un qui l’a écoutée.`,
        `**Une émission revendiquée.** L’auteur prouve que c’est la sienne, puis corrige sa fiche et ses étiquettes.`,
        `**Des entrées de la vie réelle.** « Vingt minutes », « pour la route », « pour un enfant », « en tamazight ».`,
        `**Une règle de retrait en une phrase,** avec une adresse et une personne qui répond.`,
      ], after: [
        `Des histoires pour enfants et des leçons audio suivent la même route, avec une question de plus : qui suit une série, et où s’est-il arrêté ? Si votre projet donne des exercices et une attestation, il ressemble plutôt à [une plateforme de formation](${L.formation}). **Dans tous les cas, commencez par vingt auteurs qui disent oui. Le code vient après.**`,
      ] },
      { heading: 'Service tout prêt, réglé, ou sur mesure', body: [
        `Trois réponses honnêtes, de la plus simple à la plus longue.`,
      ], preOrdered: [
        `**Un service tout prêt suffit** pour une seule voix, un flux, un peu de direct. Vérifiez quatre points : l’adresse du flux vous appartient ou se redirige, les fichiers d’origine s’exportent, l’arabe s’affiche bien, et le contrat dit ce qui se passe quand vous partez.`,
        `**Un service réglé à votre nom** convient à une petite radio : vos couleurs, votre grille, votre icône. Demandez au nom de qui se trouve le compte dans les magasins d’applications. S’il n’est pas au vôtre, vos auditeurs ne vous suivront pas facilement.`,
        `**Un outil sur mesure se discute** quand le direct, les archives, les droits et les membres doivent se parler ; quand un groupe a plusieurs antennes ; quand chaque magasin reçoit sa propre annonce ; ou quand vos enregistrements ne doivent pas quitter vos serveurs.`,
      ], after: [
        `On peut aussi mélanger : un hébergement existant pour le son, et votre propre application par-dessus. **Écrivez d’abord vos dix gestes les plus fréquents, puis essayez-les sur un service existant pendant deux semaines.** Ce qui manque à la fin devient votre liste. Pour l’application elle-même, voyez [ce que nous faisons sur mobile](${L.mobile}).`,
      ] },
      { heading: 'L’essai : un tramway, une poche, un câble', body: [
        `Un son se teste avec des oreilles, dehors, avec de mauvais écouteurs.`,
      ], preOrdered: [
        `**Le tramway.** Un trajet complet, deux opérateurs, deux téléphones. On note chaque trou et ce que l’application en a dit.`,
        `**Une heure verrouillé, dans une poche.** Le son est-il encore là ? Combien de batterie ?`,
        `**Un appel au milieu.** Décrocher, parler, raccrocher. Que se passe-t-il ?`,
        `**Une longue pause.** Android peut arrêter le service d’une application restée plus de dix minutes en pause. L’auditeur doit retrouver sa place quand même.`,
        `**Bluetooth.** Une voiture, un casque, la petite enceinte de la maison, et la coupure de chacun.`,
        `**500 auditeurs simulés.** Ils arrivent en deux minutes, comme au début d’un match. On regarde le serveur, et l’on écoute en même temps.`,
        `**Le câble du studio, débranché.** Combien de secondes avant le son de secours ? Et au retour ?`,
        `**Le nom de l’invité.** Une personne qui n’a pas fait l’émission la cherche, avec une faute d’orthographe.`,
      ], after: [
        `**Un essai est réussi quand la personne écoute l’émission, et oublie l’application.** Notez les surprises en une phrase chacune, puis recommencez après la correction.`,
      ] },
      { heading: 'Quand ne pas construire', body: [
        `Voici les cas où nous conseillons d’attendre, ou de faire plus simple.`,
      ], list: [
        `**Vous n’avez pas encore dix épisodes.** Enregistrez-les. Vous saurez alors ce que vous construisez.`,
        `**Personne ne tiendra la grille.** Une antenne vide à 10 h se remarque plus qu’une antenne absente.`,
        `**Les autorisations et les droits ne sont pas réglés.** Commencez par là.`,
        `**Vos fichiers n’ont ni titre ni date.** Rangez d’abord. Cela ne demande qu’un tableau et du café.`,
        `**Votre public est déjà heureux ailleurs.** Si le flux et la page suffisent, gardez-les.`,
        `**Le budget couvre la construction, pas l’année suivante.** Serveurs, mises à jour des téléphones, une personne pour l’antenne : tout cela revient chaque mois.`,
      ], after: [
        `**Une chose à faire cette semaine, sans aucun logiciel :** prenez vos dix dernières émissions, et donnez à chacune un titre, une date, un résumé de trois lignes et le nom des voix. Vous aurez déjà une petite jarre.`,
      ] },
      { heading: 'Quinze mots pour lire un devis', body: [
        `Pour la personne de l’informatique, et pour vous le jour de la réunion.`,
      ], list: [
        `**Encoder.** Ce qui transforme le son du studio en données. Demandez ce qui se passe s’il redémarre.`,
        `**Mount point.** Sur un serveur Icecast, l’adresse d’un son diffusé. Une radio peut en avoir plusieurs, un par débit.`,
        `**HLS segment.** Un petit morceau de son, téléchargé l’un après l’autre.`,
        `**Adaptive bitrate.** Le lecteur change de débit selon le réseau.`,
        `**CDN.** Des serveurs de relais qui gardent des copies. Demandez ce qu’il se passe pour un épisode retiré.`,
        `**Buffer.** La réserve de sons d’avance. Demandez sa valeur, et le retard qu’elle ajoute.`,
        `**Codec : Opus, AAC, MP3.** La façon de comprimer. Demandez lequel est lu par vos téléphones les plus anciens.`,
        `**Loudness normalisation.** Le même volume perçu d’un épisode à l’autre.`,
        `**RSS enclosure.** La ligne du flux qui donne l’adresse, la taille et le type du fichier son.`,
        `**GUID.** L’identifiant d’un épisode, fixé une fois pour toutes.`,
        `**Foreground service.** Sur Android, ce qui permet de jouer quand l’écran est éteint.`,
        `**Audio focus.** La règle qui décide qui parle quand deux applications veulent le son.`,
        `**Media session.** Ce qui relie votre lecteur à l’écran verrouillé, au casque et à la voiture.`,
        `**DAI.** Des annonces insérées au moment de l’écoute. Facultatif, et à n’ajouter que plus tard.`,
        `**Silence detector.** Ce qui sonne quand l’antenne se tait.`,
      ] },
      { heading: 'La construction, étape par étape, avec une preuve', body: [
        `Créer une application radio, ce sont huit étapes. Aucune durée ici : à chaque étape, une chose que vous pouvez entendre.`,
      ], preOrdered: [
        `**Les accords et les droits.** Preuve : les réponses écrites, dans un dossier.`,
        `**La grille et les noms.** Preuve : une semaine réelle, tenue par l’équipe, dans un simple tableau.`,
        `**Le son du studio au serveur,** enregistré aux deux bouts. Preuve : un câble débranché, et l’émission complète quand même.`,
        `**L’application, avec un seul bouton : le direct.** Preuve : une heure dans une poche, écran verrouillé.`,
        `**La jarre.** Coupe, étiquettes, réécoute. Preuve : quelqu’un retrouve l’invité du matin.`,
        `**Le flux.** Preuve : le même épisode, dans votre application et dans une autre.`,
        `**Le téléchargement, les rappels, la voix des auditeurs.** Preuve : un trajet sans réseau, et un message vocal passé à l’antenne avec accord.`,
        `**L’ouverture à cent personnes,** puis à toutes. Preuve : un mois de journal, relu à deux.`,
      ], after: [
        `La voiture, les membres et les annonces viennent après. **Le bouton du direct arrive en quatrième, et la jarre tout de suite derrière : sans elle, vous avez seulement un poste de radio de plus.**`,
      ] },
      { heading: 'Votre projet sur une page', body: [
        `Copiez, répondez en une ligne à chaque point, et envoyez la même feuille à chaque entreprise.`,
      ], preOrdered: [
        `**Qui vous êtes,** et pour qui vous parlez.`,
        `**Direct, réécoute, podcast :** lesquels, et lequel en premier.`,
        `**Une journée de grille,** réelle.`,
        `**Qui change la grille,** et qui le remplace.`,
        `**Votre studio :** ce qui s’y trouve déjà.`,
        `**Vos archives :** combien d’heures, sous quelle forme.`,
        `**La musique et les voix :** ce qui est autorisé, ce qui reste à demander.`,
        `**Les langues,** à l’écran et à l’antenne.`,
        `**Où l’on vous écoute :** ville, route, étranger.`,
        `**Le retard acceptable** sur le direct, émission par émission.`,
        `**Combien de personnes au même moment,** un jour ordinaire et le jour du match.`,
        `**Les six incidents,** et qui répond la nuit.`,
        `**À qui appartiennent** le code, les comptes et l’adresse du flux.`,
      ], after: [
        `La version longue s’écrit avec [le cahier des charges](${L.cahier}). Pour peser l’outil existant face au sur-mesure, voyez [comment décider](${L.choisir}).`,
      ] },
      { heading: 'Les meilleures entreprises pour créer une application radio en Algérie', body: [
        `Cette page ne classe personne. Et soyons clairs : **nous n’avons pas vérifié lesquelles de ces entreprises ont déjà construit une application radio.** Voici des listes avec leurs sources, selon ce que vous cherchez.`,
      ], list: [
        `**Une application pour vos auditeurs :** les [entreprises de développement d’application](${L.apps}), et la [liste mobile, société par société](${L.mobiles}).`,
        `**Un outil qui relie studio, archives et droits :** le [développement de logiciel sur mesure](${L.sm}).`,
        `**Une identité sonore, un nom, un lancement :** les agences de communication [à Alger](${L.comalger}) et [à Oran](${L.comoran}).`,
        `**Un média avec qui faire équipe :** les [journaux algériens en ligne](${L.journaux}).`,
        `**Une maquette avec une seule personne :** les [plateformes de freelance](${L.free}).`,
      ], after: [
        `Puis sept questions, à toutes, la nôtre comprise. **Demandez que la réponse s’entende.**`,
      ], ordered: [
        `**« Verrouillez ce téléphone, mettez-le dans votre poche, et continuons la réunion. Joue-t-il encore ? »**`,
        `**« Coupez le réseau vingt secondes. Qu’entend-on, et que dit l’écran ? »**`,
        `**« Débranchez la source. Combien de temps avant le son de secours ? »**`,
        `**« Montrez-nous comment une émission devient un épisode, du début à la fin. »**`,
        `**« À qui appartiennent l’adresse du flux et les comptes des magasins ? »**`,
        `**« Combien pèse une heure, et combien coûtera la sortie du son quand le public double ? »**`,
        `**« Nous partons dans un an. Montrez-nous l’export des sons et des étiquettes. »**`,
      ] },
      { heading: 'Symloop : ce que nous apportons à votre antenne', body: [
        `Symloop est une société de logiciel à Alger et à Sétif, avec plus de 100 projets livrés. Elle construit des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA, dont des IA privées, sur les serveurs du client ou en Europe. **Le programme, la voix et le choix des sujets restent votre métier. Le nôtre est le chemin entre le studio et l’oreille.**`,
        `Quatre points à connaître avant de nous écrire.`,
      ], list: [
        `**Un périmètre écrit avant de commencer.** La grille, les six incidents et le retard acceptable y ont leur place. Si un point compte pour vous, demandez qu’il y figure.`,
        `**Une démonstration toutes les deux semaines.** Venez avec vos écouteurs et votre plus vieux téléphone.`,
        `**Le code et les comptes au nom du client.** Pour une autre règle, faites-la écrire dans le périmètre.`,
        `**Une note de 5,0 sur Clutch,** à lire à la source.`,
      ], after: [
        `Voyez [le développement de logiciels](${L.soft}), puis [écrivez-nous](${L.contact}) avec trois choses : une journée de votre grille, une émission que vous aimez, et le nom de fichier qu’elle porte aujourd’hui. **Ce nom de fichier est un bon point de départ.**`,
      ] },
      { heading: 'Douze questions sur l’application radio', faq: [
        { q: 'Comment créer une application radio ?', a: `Réglez d’abord les autorisations et les droits. Tenez une vraie grille pendant quelques semaines. Reliez le studio à un serveur, puis construisez une application avec un seul bouton, le direct, qui tient une heure écran verrouillé. Ajoutez la réécoute, le flux, le téléchargement. Chaque étape a une preuve que l’on peut entendre.` },
        { q: 'Web radio ou podcast : par quoi commencer ?', a: `Par quelques épisodes, si vous partez de zéro. Un podcast attend quand personne n’est disponible. Une web radio demande un programme tous les jours et quelqu’un pour en répondre. Les épisodes prêts serviront ensuite à remplir la grille.` },
        { q: 'Faut-il une application pour créer un podcast ?', a: `Non. Un micro, un hébergement avec un flux RSS et une page simple suffisent pour commencer. L’application devient utile avec un direct, plusieurs émissions, des membres, une écoute sans réseau ou vos propres notifications.` },
        { q: 'Combien de données consomme une heure de radio ?', a: `Cela dépend du débit. À 64 kbit/s, une heure pèse 28,8 Mo ; à 128 kbit/s, 57,6 Mo ; à 24 kbit/s, 10,8 Mo. C’est un calcul réel, pour le son seul. Le réseau ajoute un peu autour, et les images de l’écran s’y ajoutent aussi.` },
        { q: 'L’application joue-t-elle écran verrouillé ?', a: `Oui, si elle est construite pour cela. Sur iPhone, il faut activer la lecture en arrière-plan ; sur Android, placer le lecteur dans un service séparé de l’écran. Demandez une heure d’essai, téléphone verrouillé, dans une poche.` },
        { q: 'Peut-on écouter sans réseau ?', a: `Les épisodes, oui, après téléchargement. Le direct, non : l’application peut seulement cacher les trous plus courts que sa réserve. Dans notre trajet d’exemple, 15 secondes de réserve laissent entendre 4 trous sur 8.` },
        { q: 'Combien d’auditeurs en même temps ?', a: `Le nombre dépend du serveur, des relais et du débit. À 64 kbit/s, 500 personnes demandent 32 Mbit/s pour le son seul. Des serveurs de relais évitent que tout parte du studio. Faites simuler l’arrivée d’une foule avant votre grand jour.` },
        { q: 'Peut-elle fonctionner en voiture ?', a: `En Bluetooth, comme un autre son du téléphone. Pour un écran dédié, Google demande de respecter des exigences de conception avant de proposer l’application pour Android Auto, et Apple demande de solliciter une autorisation CarPlay. Aucune entreprise ne peut décider à leur place.` },
        { q: 'Puis-je diffuser n’importe quelle chanson ?', a: `Non, pas sans vérifier. Le direct, la réécoute et le téléchargement peuvent relever de droits différents. Demandez à l’organisme qui gère les droits et à un professionnel, puis notez la réponse pour chaque morceau.` },
        { q: 'Mes épisodes peuvent-ils être aussi sur d’autres plateformes ?', a: `Oui. Le même flux RSS nourrit votre application, votre site et les plateformes où vous l’inscrivez. Gardez l’adresse du flux sous votre nom de domaine, pour pouvoir changer d’hébergeur sans perdre vos abonnés.` },
        { q: 'L’IA peut-elle écrire le texte des épisodes ?', a: `Elle peut transcrire et proposer un résumé et des chapitres. Une personne corrige les noms, les nombres et les citations avant de publier. Mesurez sa qualité avec vos propres enregistrements, en darija, en arabe, en tamazight et en français.` },
        { q: 'De quoi dépend le budget ?', a: `Du direct, de la réécoute, des archives à reprendre, des langues, de la voiture, des membres, du nombre d’auditeurs, et des incidents à couvrir la nuit. Demandez un périmètre écrit : sans lui, deux chiffres ne se comparent pas.` },
      ] },
    ],
    pullQuotes: [
      { after: 5, text: 'Le direct est un rendez-vous. La réécoute est une mémoire.' },
      { after: 11, text: 'Un enregistrement sans titre, sans date et sans résumé reste introuvable.' },
      { after: 19, text: 'Mesurer n’est pas espionner.' },
    ],
    cta: { eyebrow: 'Le filet passe, la jarre garde', title: 'Retrouve-t-on votre émission de ce matin ?', body: 'Demandez à quelqu’un de chercher le nom de votre dernier invité, puis dites-nous ce qui s’affiche. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: '/blog/creer-une-plateforme-de-streaming-algerie-2027-application-video-vod-chaine-tv-en-ligne-abonnes/', kind: 'Vidéo', name: 'Créer une plateforme de streaming' },
      { href: L.journal, kind: 'Média', name: 'Créer un journal en ligne et sa rédaction' },
      { href: L.transcription, kind: 'IA', name: 'Transcrire de l’audio en texte, en arabe et en darija' },
      { href: L.formation, kind: 'Leçons', name: 'Créer une plateforme de formation en ligne' },
      { href: L.horsligne, kind: 'Hors ligne', name: 'Une application qui marche sans réseau' },
      { href: L.notifs, kind: 'Notifications', name: 'Quel canal pour quel message' },
      { href: L.webapp, kind: 'Mobile', name: 'Du site web à l’application' },
    ] },
  },
  en: {
    kind: 'Radio stations, media, universities, podcasts · Live, catch-up, schedule · Algeria · 2027',
    title: 'Radio app in Algeria (2027): create an online radio station and a podcast, from live to catch-up',
    dek: 'A live programme passes only once. What was not kept, cut and named, nobody finds again. Here is how to build a radio app that can do both: broadcast and keep.',
    publishedAt: 'December 2026', readTime: '34 min read', author: 'Symloop', about: ['Radio app', 'How to create a radio app', 'Radio app development', 'Create an online radio station', 'Podcast app', 'Create a podcast app', 'Online radio Algeria', 'Podcast Algeria'],
    intro: [
      `**A radio app broadcasts a live programme, keeps the shows for catch-up, and helps each person find the one they are looking for.** It can carry an FM station, an online radio or a podcast.`,
      `**Do you only want to listen to a radio on your phone?** This page is not for you: it is for people who want to create one. Look for the name of the station on its own website, or in the app store of your phone.`,
      `The rest is written for a station or a media outlet that wants its own app; for a university, an association, a neighbourhood, a shopping centre or a company with several sites that wants to open an online radio; for somebody who makes a podcast and wants an audience of their own; for somebody who wants to gather podcasts, stories or lessons in one place. It also thinks of the listener who lives far away, a few hours apart.`,
      `**One clarification, once only.** The radio, its schedule, the journey, the people and the counts below are constructed examples. Only the weight of the sound, in megabytes, is a real calculation. The official pages quoted were read on 28 December 2026. Opening a radio station and broadcasting music have their rules in Algeria: this page sums up none of them, and tells you whom to ask.`,
    ],
    sections: [
      { heading: 'It is 8:20, and the interview is over', body: [
        `The scene is constructed for the example. A small radio prepares a good show for 8:00. The guest seldom gives interviews, and the questions are right. At 8:20, somebody opens the app. The interview has just ended. They hear an announcement, then a song. Nothing on the screen says what they missed.`,
        `In the tram, the sound stops four times. In the evening, they search for the name of the guest. No result. Yet the show exists, somewhere in the studio, in a file called “emission_final_2.mp3”.`,
      ], after: [
        `This radio had a microphone, a guest and talent. What it lacked was a jar.`,
        `Live radio is a stream of water: it passes once, and everybody hears the same thing at the same moment. A podcast is a jar: it keeps what the stream gave, and each person drinks when they want. A good app does both. **And most of the work lies between the two: cutting, naming, keeping, finding again.**`,
        `Four ideas hold the whole page. The live programme is an appointment, catch-up is a memory. The network is part of the programme. A recording without a title, a date and a summary cannot be found by anybody who searches. And the phone is in a pocket: your app will be heard far more than it is looked at.`,
      ] },
      { heading: 'A podcast that is starting needs no app', body: [
        `One person, one idea, one episode every two weeks? To create a podcast, you need a microphone, a hosting service that provides an RSS feed, and a simple page with the episodes. That is enough to be heard and to learn. Keep your money for the sound.`,
        `An app becomes useful when one of these signs appears.`,
      ], list: [
        `**You have a live programme,** with set times, and people who want to arrive on time.`,
        `**People listen where the network is missing,** and need to download.`,
        `**You have several shows,** and one hides the others.`,
        `**You have members,** who receive something more.`,
        `**You want to alert people yourself,** without depending on what another platform chooses to show.`,
        `**The audience wants to take part:** a voice message, a vote, a question.`,
      ], after: [
        `None of these signs? Stay with the feed and the page. **You can add an app later without losing anything, if the address of your feed belongs to you.** We come back to this below.`,
      ] },
      { heading: 'Live, catch-up, podcast: three words, two files', body: [
        `These words get mixed up. Separating them avoids ordering the same thing twice.`,
      ], preOrdered: [
        `**Live.** A continuous sound, with no beginning and no end. Whoever arrives takes the programme where it is. Nothing is a file yet.`,
        `**Catch-up.** The same programme, cut afterwards: the 8:00 show, the 9:00 show. It can keep the announcements and the songs, if the rights allow it.`,
        `**The podcast.** An episode prepared to be heard on its own. The time, the traffic and sometimes the songs have been taken out. It has a title, a summary, a picture, and it leaves in a feed that other apps can read.`,
      ], after: [
        `Catch-up and the podcast can start from the same recording. They do not have the same editing, nor necessarily the same rights. **A serious online radio app therefore stores the original on one side, and what it publishes on the other.**`,
        `You want to create an online radio station and you are starting from nothing? Begin with three recorded episodes. They show whether you can hold the pace. A live schedule needs people every day, Friday mornings included.`,
      ] },
      { heading: 'Six radios, six different needs', body: [
        `“Online radio Algeria”, “radio app development”: behind these words are projects that have almost nothing in common. Look for the line that resembles you: the action that matters, what is feared, what kills the project.`,
      ], preOrdered: [
        `**A station that already broadcasts on FM.** The action: take the programme as it is, then cut out the shows. The fear: an app that displays a different programme from the one on the air. What kills the project: a schedule updated in two places.`,
        `**A university or school radio.** The action: hand the studio from one team to the next in ten minutes. The fear: a studio left on the air during the holidays. What kills the project: a single person who knows the passwords, and who finishes their studies.`,
        `**A media outlet with podcasts.** The action: publish the article and the episode together. The fear: an episode corrected here, and not elsewhere. What kills the project: two tools that do not talk to each other. The article itself has [its own page](${L.journal}).`,
        `**A company or a chain of shops.** The action: the same music everywhere, and an announcement for one shop only. The fear: a wrong announcement at the busiest hour. What kills the project: a broken connection that leaves thirty shops silent.`,
        `**An association, a cultural centre, a mosque.** The action: find a lesson again by its theme and its date. The fear: a recording published without the agreement of the person who speaks. What kills the project: five hundred files without a name.`,
        `**Somebody who gathers podcasts.** The action: make people want a first episode within a minute. The fear: shows taken without agreement. What kills the project: an empty catalogue on the first day.`,
      ], after: [
        `Two lines speak to you? Write down which one comes first. **A first version that serves one line well is worth more than an average tool for all six.**`,
      ] },
      { heading: 'From the microphone to the ear: five stages', body: [
        `Follow the sound, one stage after another. At each one, it can stop.`,
      ], preOrdered: [
        `**The studio.** Voices, songs, a mixing desk or a computer. It breaks when a cable moves, or when a fader stays down.`,
        `**The encoder.** A program or a box that turns the sound into data light enough to travel. It breaks when the computer restarts for an update, in the middle of a show.`,
        `**The server.** It receives one sound and gives it to each person. It breaks when it is alone, and nobody watches it.`,
        `**The copies close to the listeners.** Relay servers repeat the sound in several places. Your studio then sends it only once, whether you have ten listeners or ten thousand. They break when what they keep, and for how long, was badly set.`,
        `**The app.** It asks, waits, plays, and starts again after a hole. It breaks in the pocket, screen off, where nobody sees it.`,
      ], after: [
        `One detail is useful all year round: **the studio always records on site, even when the connection is cut.** The show can be missing from the live programme and still arrive in the jar.`,
        `Ask to see this path drawn on a sheet of paper, with the name of the person who answers for each stage. If a stage has no name, that is where the failure will arrive.`,
      ] },
      { heading: 'Arriving at 8:20 without losing everything', body: [
        `Let us take one hour as an example, from 8:00 to 9:00. News, 6 minutes. Interview, 14. Song with an announcement before it, 5. Listeners’ question, 15. Report, 12. Weather and close, 8. Total: 60 minutes.`,
        `**Move the time of arrival.** Watch what has passed, what is left, and what the jar has kept.`,
      ], visual: 'heure', after: [
        `At 8:20, two pieces are missed entirely, the interview among them, and 40 minutes of live programme are left. At 8:35, three pieces have passed, and the listeners’ question began 10 minutes ago. At 8:55, 5 minutes are left, and the jar holds all 6 pieces.`,
        `Without catch-up, the app only offers what is left. With it, one sentence at the top of the screen is enough: “The 8:06 interview is over. Listen from the beginning?” **This button may be the most important one in your whole radio app.** It asks for quiet work: knowing at which minute each piece really began.`,
        `Three actions to plan for. Restart the current show from its beginning. Go back thirty seconds, because a car horn covered a name. And rejoin the live programme with one press, with a word that says where you are: “live” or “12 minutes behind”.`,
      ] },
      { heading: 'The schedule: one table, one person, one truth', body: [
        `The schedule decides everything: what the screen announces, where the cut is made, who receives a notification. If it is wrong, everything is wrong.`,
      ], list: [
        `**One single place to change it.** The website, the app and the studio read it. Nobody copies it out.`,
        `**One person who answers for it,** and another who replaces them. Each change keeps a name and a time.`,
        `**The planned and the real.** The show started at 8:03? The studio presses a button, and the cut follows the real time.`,
        `**Repeats say that they are repeats.** “Repeat of Tuesday’s show” avoids a message from a listener who waits for a live answer.`,
        `**Ramadan and special days.** A separate schedule, prepared in advance, with its start date and its end date. What depends on sunset changes every day and from town to town: the schedule must accept it.`,
        `**The unexpected.** A special programme pushes the rest back. The app displays “the programme has changed”, and does not pretend.`,
      ], after: [
        `**And the listeners who live elsewhere?** An 8 p.m. show in Algiers falls at another time in Montreal, and the gap changes when a country moves to summer time. Display both: “8 p.m. in Algiers, 2 p.m. where you are”. For these people, catch-up matters more than live: they wake up when the show is over. **A schedule for the diaspora therefore begins with “what you missed last night”.**`,
      ] },
      { heading: 'How much an hour of sound weighs', body: [
        `Here, the calculation is real. A rate of 64 kbit/s means 64,000 bits every second. Multiply by 3,600 seconds, divide by 8 to get bytes, then by 1,000,000 to get megabytes.`,
        `The listening itself is an example: somebody who listens 40 minutes a day, for 22 days. **Choose a rate.**`,
      ], visual: 'poids', after: [
        `At 64 kbit/s, one hour weighs 28.8 MB, and 1,000 MB hold 34.7 hours. The listening of the example weighs 422.4 MB over 22 days. At 128 kbit/s, everything doubles: 57.6 MB an hour, and 844.8 MB. At 24 kbit/s, the hour falls to 10.8 MB.`,
        `On the other side of the wire, 500 people at the same moment ask for 32 Mbit/s at 64 kbit/s, and 96 Mbit/s at 192 kbit/s. That is the sound alone, without what the network adds around it. This is why the studio does not send the sound to each person itself: a server does.`,
        `**Which rate should you choose?** No table will say it for you. Run a blind test: one voice, one song, three rates, ten people, ordinary earphones. Then leave a simple setting in the app, “save my data”, with the weight written plainly. And offer to download on Wi-Fi only.`,
      ] },
      { heading: 'The reserve: hiding the holes, paying in delay', body: [
        `The app can keep a few seconds in advance. When the network disappears, it empties this reserve. If the network returns in time, nobody has heard anything.`,
        `Here is an example of a journey with 8 holes, from 4 to 55 seconds. Four rules, set by us. A hole shorter than the reserve, or equal to it, is not heard. Of a longer hole, only what exceeds the reserve is heard. The reserve fills up again between two holes. And it sets the minimum delay behind the live programme. **Change the reserve.**`,
      ], visual: 'reserve', after: [
        `With no reserve, all 8 holes are heard, which makes 191 seconds of silence. With 15 seconds, 4 remain: this is the journey of our scene. With 30 seconds, 3. From 55 seconds on, none in this example.`,
        `So why not 60 seconds for everybody? Because the live programme arrives a minute later. The neighbours are already shouting for the goal. The time signal is wrong. And a telephone game becomes impossible: the answer arrives before the question.`,
        `**The right choice depends on the show.** A match needs a short delay. An interview can bear a long one. The app can also adapt: the HLS format, described in a public standard, cuts the sound into segments, and lets the player [adapt the rate to the state of the network](${L.hls}) to avoid interruptions.`,
        `One thing is left to write: what does the app say when the reserve is empty? A silence is worrying. A short sentence on the screen, an automatic restart, and no button to look for in a pocket.`,
      ] },
      { heading: 'Locked screen, inside a pocket', body: [
        `The home page is beautiful. It will be seen for a few seconds. Then the screen goes dark, and the app has to live for an hour without being looked at.`,
      ], list: [
        `**Keep playing with the screen off.** On iPhone, an app does not do this by itself: by default, locking the device silences its audio. Apple describes [the audio category and the background mode to switch on](${L.ios}). On Android, the documentation asks for [the player and the media session to sit in a service separate from the screen](${L.android}).`,
        `**The controls of the lock screen.** The name of the show, the name of the person speaking, pause, back thirty seconds. This is the real home page.`,
        `**Earphones pulled out.** The sound pauses. It does not burst out loud on the bus.`,
        `**A call comes in.** Pause, then resume. In a live programme, should it return to the present, or to where the listener was? Choose, and leave a button for the other choice.`,
        `**Another app speaks.** The navigation says “turn right”. A song can become quieter, a voice must stop: two people speaking at the same time cannot be understood.`,
        `**The sleep timer.** Fifteen minutes, thirty, or the end of the episode. The volume goes down slowly.`,
        `**The battery of modest phones.** With the screen off, no animation runs, no picture reloads. Measure one hour of listening on your oldest phone.`,
      ], after: [
        `These things cannot be seen on a mock-up. **So ask to hear them during a demo, with the phone locked, lying on the table.** The rest of the work on each system is explained elsewhere: [Android](${L.apkpost}) and [iPhone](${L.iospost}).`,
      ] },
      { heading: 'In the car, and on a speaker', body: [
        `The car is a natural place to listen. It is also a place where nobody should have to read.`,
      ], list: [
        `**Android Auto.** An audio app can connect to it by exposing its catalogue and its media session; the system then draws a screen suited to driving. Google warns that the app must [meet specific design requirements before it can be listed](${L.cars}) for the car on Google Play.`,
        `**CarPlay.** Apple names audio apps, [music, podcasts and more](${L.carplay}), among those that can appear there. You have to request a permission, the CarPlay entitlement. Nothing says in advance that it will be granted.`,
        `**A simple Bluetooth connection** is already enough to hear the app in a car that accepts it. Test it before all the rest.`,
        `**A speaker at home.** People want to say a name and hear the right radio. Choose a name that is easy to pronounce, in Arabic and in French.`,
      ], after: [
        `In the car, four buttons are enough: live, the latest show, the rest of the episode already begun, the favourite. **If somebody at the wheel has to search, the screen has failed.** Plan the car after the basics, but prepare the catalogue from the start: short titles, a square picture, a clear order.`,
      ] },
      { heading: 'Six labels on the neck of the jar', body: [
        `Back to “emission_final_2.mp3”. The sound is good. It carries no word that somebody could search for.`,
        `Here are six labels, and six searches as an example. Somebody types the name of the guest. Somebody wants one precise question, without listening to 48 minutes. A deaf or hard-of-hearing person wants to read. Another person is in a noisy place and decides by reading. A search engine or an AI assistant, in our example, reads the text and not the sound. And somebody only remembers the week. **Add, remove.**`,
      ], visual: 'etiquettes', after: [
        `With a title and a date, only one search succeeds out of 6. Add a written summary: 3. The names of the voices: 4. The chapters: 5. The full text: 6. The title alone satisfies none of them, and yet three searches need it.`,
        `The full text is not a luxury. The W3C accessibility initiative points out that transcripts are used by [people who are deaf, hard of hearing, or who have difficulty processing what they hear](${L.wai}). It is also useful to anybody reading in a waiting room.`,
        `In our table, the name of the guest is a label of its own. The reason is simple: a transcript can misspell a proper name. So a person writes it by hand, in Arabic and in French, with the agreement of the guest. **Five minutes after each show, with the studio still switched on: that is the time to fill in the labels.** The next day is already too late. For a search that accepts mistakes and both scripts, see [search inside an app](${L.recherche}).`,
      ] },
      { heading: 'The podcast feed: an address to keep in your name', body: [
        `An RSS feed is a text file at a fixed address. It lists your episodes: title, date, summary, address of the sound. Podcast apps come back to read it. You publish once, and the episode appears wherever you have registered this feed.`,
        `Apple publishes [its requirements for a feed](${L.rss}). Here is the essential part, as we read it.`,
      ], list: [
        `**A public address,** without a password, in RSS 2.0 format.`,
        `**At least one episode, and a picture** for the show.`,
        `**One sound file per episode,** with its address, its size and its type.`,
        `**A unique identifier per episode, which never changes.** If it changes, an old episode may pass for a new one.`,
        `**Simple file names:** unaccented letters and digits. No Arabic and no space in the name of the file. The title can be written as you like.`,
        `**A server that can send only part of the file,** so that people can move forward in the episode.`,
      ], after: [
        `Here is the advice that matters most. **Put the address of the feed under your own domain name.** If you change hosting, the address stays, and so do your subscribers. If it belongs to a service, ask in writing, before you sign, how it can be redirected on the day you leave.`,
      ] },
      { heading: 'Your app and the other platforms, together', body: [
        `Do you have to choose? No. These places do not have the same role.`,
      ], preOrdered: [
        `**Podcast platforms help you be discovered.** Somebody looks for a subject and comes across your episode. You are one name among others there, and that is normal.`,
        `**Your website helps you be found and quoted.** One page per episode, with the text. A link that can be sent to anybody.`,
        `**Your app is for those who come back.** The live programme, the rest of the episode, the download, the question put on the air, the members.`,
      ], after: [
        `Everything starts from the same feed, so everything stays the same. Some episodes can arrive first in the app, then elsewhere: say so frankly, without punishing anybody.`,
        `A podcast app can also grow out of your present website. Be careful, though: a plain page wrapped in an app handles the locked screen badly if nothing else is added. [From the website to the app](${L.webapp}) compares the solutions. **And add a “share from this minute” button: one strong sentence travels better than 48 minutes.**`,
      ] },
      { heading: 'Drawing an episode from the live programme', body: [
        `The show ends at 9:00. At 9:15, the episode can be online. Here is a path that holds every day.`,
      ], preOrdered: [
        `**The machine cuts according to the schedule,** corrected by the real starting time.`,
        `**It keeps a margin:** one minute before, one minute after. A cut that is too short is hard to repair.`,
        `**A human ear listens to the edges.** The first ten seconds, the last ten, and the passage around each song.`,
        `**What only makes sense live is removed:** the time, the weather, “call us now”.`,
        `**The volume is adjusted.** One episode should not force people to turn the sound up, and the next one to turn it down.`,
        `**The six labels are filled in,** then the episode is published. The original does not move.`,
      ], after: [
        `**Plan a “do not publish” button too.** A guest gave an address, a child said their name, an accusation went out on the air. The show then waits for a decision, with a name and a date, instead of going into the jar by itself.`,
      ] },
      { heading: 'The song is on the air; can it go into the podcast?', body: [
        `Here is a question that stops projects. A piece of music may be allowed in a live broadcast, and not in an episode that people download. Broadcasting and copying may come under different rights.`,
      ], list: [
        `**Do not guess.** Ask the body that manages the rights, and a professional, describing your three uses: live, catch-up, download. And say in which countries people listen to you.`,
        `**Write the answer in the tool.** Each piece of music carries a line: “live only”, “catch-up allowed”, “download allowed”, with the proof.`,
        `**The automatic cut reads this line.** It takes the song out of the episode, or replaces it with your own music.`,
        `**Voices have rights too.** A written agreement from the guest says where the episode will go, and how to ask for its withdrawal.`,
        `**Keep the list of what was broadcast,** with the time. You may be asked for it, and nobody can rebuild it from memory.`,
      ], after: [
        `**Music made for your radio, with a clear contract, settles part of the question.** Three minutes composed for you, signed, serve for the opening, the transitions and the back-up sound.`,
      ] },
      { heading: 'Listening without a network', body: [
        `A train, a road, a village between two masts. Downloading turns a lost hour into an hour of listening.`,
      ], list: [
        `**One press, and the episode is there.** With its size announced first: 28.8 MB for one hour at 64 kbit/s.`,
        `**“On Wi-Fi only”** ticked at the start. People change it if they want to.`,
        `**A measured amount of space.** “Episodes: 180 MB on this phone.” A modest phone fills up quickly.`,
        `**Automatic deletion,** after listening, or after a chosen time. Never without saying so.`,
        `**Resuming at the same place.** A download cut halfway continues, it does not start again.`,
        `**The list works offline too.** A downloaded episode that cannot be opened without a network is useless.`,
        `**The position in the episode is kept,** and reaches the server later.`,
      ], after: [
        `**The live programme cannot be downloaded.** But in the evening, on Wi-Fi, the app can offer the latest edition of the show somebody follows. How to keep data up to date without a network has [its own page](${L.horsligne}).`,
      ] },
      { heading: 'Letting the voices of listeners in', body: [
        `A radio without listeners who speak is a playlist. Open the door, with somebody at the entrance.`,
      ], list: [
        `**The voice message.** One minute at most, recorded in the app. People listen to themselves before sending, and can start again.`,
        `**The agreement, in one sentence, before sending.** “Your voice may go on the air and stay in the episode.” Two separate boxes. Without the second, the voice leaves the episode.`,
        `**A first name is optional.** Nobody has to give theirs.`,
        `**The telephone stays.** Some people will never install anything. One line, and somebody who writes the question down before putting the call through.`,
        `**The vote and the question of the day.** Say that it is a game, and do not make a survey of it: the people who vote only represent themselves.`,
        `**The chat during the show.** Open at the time of the programme, closed afterwards. If you want more, that is [a chat app](${L.chat}), and another project.`,
      ], after: [
        `A person listens to every message before it goes on the air. A filter can sort, it does not decide. Plan a short delay on live calls, with a button that cuts. For minors, ask a professional what is needed before publishing a voice. **The rule to write on the wall: no voice published without the agreement of the person.**`,
      ] },
      { heading: 'One notification, before the show they chose', body: [
        `Your listeners gave you a right: to make their pocket vibrate. They can take it back in two actions.`,
      ], list: [
        `**They choose the show,** not “notifications”. “Tell me ten minutes before Tuesday’s debate.”`,
        `**One message, one reason.** The title, the time, the name of the guest. Pressing it opens the live programme, at once.`,
        `**For people who live far away, the opposite.** “Last night’s show is ready.” When they wake up, not when you do.`,
        `**The show is cancelled?** So is the reminder. This is the most embarrassing mistake, and it comes from a schedule that was not corrected.`,
        `**Never every episode to everybody.** Ten shows a day would make ten vibrations, and one uninstall.`,
      ], after: [
        `**One single notification that people expect is worth more than a week of ignored messages.** Why a message does not arrive, and which channel to choose: [the page on notifications](${L.notifs}) answers.`,
      ] },
      { heading: 'Three counters, three numbers', body: [
        `One tool says 900, the second 640, the third 1,200. These numbers are invented for the example, but the question will come. All three can be right: they do not count the same thing.`,
      ], list: [
        `**A start.** Somebody pressed. A cut in a tunnel can make two of them.`,
        `**A listened minute.** The sound played for a minute. This is the measure closest to attention, without proving it: the phone may be playing in an empty room.`,
        `**A download.** The file has left. Nobody knows whether it was opened.`,
        `**A listener.** A device, an account, an address? Ask for the definition before you read the number.`,
        `**The maximum at the same moment.** Useful for sizing the server.`,
      ], after: [
        `Choose two measures, write down their definition, and keep them for a year. The most useful one for the team is the minute at which people stop: if many leave at the fourth, the introduction is too long.`,
        `**Measuring is not spying.** No location, no address book, no profile sold. Say in three lines what you count and for how long, and let people refuse. For the rules on personal data, ask a professional.`,
      ] },
      { heading: 'Keeping the radio alive', body: [
        `We give no figures here. These are ways of doing it, and what each one asks of the app.`,
      ], preOrdered: [
        `**The message read by the presenter.** Simple and human. The app marks it “advertisement”, with its length, so that it can be taken out of an old episode.`,
        `**A partner of the show.** A name said at the beginning and at the end. Write down with them what they do not decide: the subjects and the guests.`,
        `**Members.** One more episode, a meeting, a thank-you on the air. The live programme stays open to all. Subscription is [a trade of its own](${L.saas}).`,
        `**Your own products.** A workshop, a book, a recording for a company.`,
        `**A radio for somebody else.** The same technology can carry the internal radio of a company.`,
      ], after: [
        `**An advertisement can always be recognised.** A sound before it, a word on the screen, and never in the middle of a sentence. Listeners forgive a clear advertisement. They do not forgive being misled. And before you open payments in an app, read what [the official pages of stores and services say about Algeria](${L.stores}).`,
      ] },
      { heading: 'When something breaks on the air', body: [
        `It happens one morning, with a single person in the studio. It is better to have written the answer on a quiet day.`,
        `Here are six incidents as an example. For each: what people hear, what the system does alone, what a person decides, and what the log keeps. **Choose what breaks.**`,
      ], visual: 'antenne', after: [
        `Take “On the air, but silent”. This is the hardest incident to notice: every light is green, and nobody hears anything. A silence detector counts the seconds, then starts the back-up sound. Without it, you find out through a message from a listener.`,
        `Take “A recording must be withdrawn”. The app, the website and the feed take it off. But a copy that was already downloaded stays on a phone, and the other platforms may ask for their own procedure. Say so to the person who made the request. Do not promise them a complete deletion.`,
        `**Do the exercise twice a year.** Unplug the cable, one Sunday at a quiet hour, and see whether the table tells the truth.`,
      ] },
      { heading: 'Old cassettes and the disk in the corridor', body: [
        `Some stations have years of voices in a cupboard. Nobody will record them again.`,
      ], preOrdered: [
        `**Copy first what is wearing out.** Cassettes before files.`,
        `**Keep the original untouched.** A copy is cleaned. In ten years, a better tool will start again from the first sound.`,
        `**One rule for file names:** year, month, day, show, number. “2004-11-16_debate_032”.`,
        `**A record, even an incomplete one.** “Deep voice, around 2004, talks about a bridge.” It can already be searched.`,
        `**Three copies, two places,** and a restoration that was tried. [How to try it](${L.backup}).`,
        `**Ask before you publish.** Somebody spoke to a radio, one evening, twenty years ago. They did not agree to the whole Internet.`,
      ], after: [
        `Begin with twenty recordings, chosen by somebody who remembers. **The memory of that person is the first archive to record.** The full text will come next, and will make the rest searchable.`,
      ] },
      { heading: 'AI in the studio: useful, and kept in hand', body: [
        `It does long tasks well. It must not take anybody’s place. First, what it can prepare.`,
      ], preOrdered: [
        `**Transcribe,** then a person corrects the names, the places and the numbers. The subject has [its page](${L.transcription}).`,
        `**Propose chapters and a summary.** The team chooses, cuts, rewrites.`,
        `**Clean up background noise,** on a copy, with the original beside it.`,
        `**Search the archive.** “Where did we talk about the dam?” The answer gives the episode and the minute, and you listen.`,
      ], after: [
        `And what it must not do:`,
      ], ordered: [
        `**Imitate a voice** without the written agreement of the person. Not even as a joke, not even for an opening.`,
        `**Invent a quotation.** A summary that gives the guest a sentence they did not say is a fault, and it carries your name.`,
        `**Answer as if it were the presenter.** If a machine answers the messages, it says so in its first words.`,
        `**Leave with your recordings.** A [private AI](${L.llm}) can run on your servers or in Europe. See [our AI systems](${L.ai}).`,
      ] },
      { heading: 'Darija, Arabic, Tamazight, French', body: [
        `On the air, a sentence can begin in one language and end in another. That is life, and it is hard for a machine.`,
      ], list: [
        `**Measure with your own sounds.** Ten minutes in Darija, ten in Arabic, ten in Tamazight, ten in French. Count the wrong words, above all the names. No promise replaces this test.`,
        `**Each episode states its language.** People filter by language, as they do by show.`,
        `**The title can exist twice,** in Arabic and in French. The show is the same.`,
        `**Tamazight:** ask your audience which script they read, then check that the app displays it well on an old phone.`,
        `**Automatic transcription does not exist everywhere.** The Apple page read today [names eleven languages](${L.transcripts}), French and English among them; Arabic is not in the list. In that case, it advises putting a link to the text in the notes of the episode.`,
        `**The screen from right to left.** The playback bar, the times, a French title in the middle: [these places have to be tested](${L.bilingue}).`,
      ], after: [
        `**Do not force anybody to choose a single language at the entrance.** The same person listens to the news in Arabic and to sport in Darija.`,
      ] },
      { heading: 'Permissions, before the first quote', body: [
        `Opening a radio station or an audiovisual service, broadcasting music, installing a transmitter: these activities have rules in Algeria. We are a software company, and we sum up none of them. Here are only the questions to take to the competent authority and to a professional.`,
      ], preOrdered: [
        `**Is my project a radio, an online radio, a podcast, or a sound internal to my company?** The answer may change all the rest.`,
        `**What has to be obtained, and who must ask for it?** A person, an association, a company?`,
        `**May I broadcast music?** Live, in catch-up, for download.`,
        `**Who is responsible for what is said,** including by a listener on the phone?`,
        `**What must I keep, and for how long?**`,
        `**May my servers be elsewhere?** And my listeners?`,
      ], after: [
        `**Ask these questions before you build.** Request a written answer, and file it with the specification. Software can be corrected. A station opened at the wrong moment, far less easily.`,
      ] },
      { heading: 'Gathering Algerian podcasts in one app', body: [
        `“Podcast Algeria”, “create a podcast app”: the idea is beautiful, and the difficulty is not technical. You need voices, and their agreement.`,
      ], list: [
        `**The agreement first.** A public feed is easy to read. That does not tell you that its author wants to be in your app. Write to them, simply.`,
        `**Read the feed, do not copy the sound.** The listening then counts at the author’s end, and an episode that is withdrawn also disappears from your app.`,
        `**Thirty chosen shows.** With one sentence about each, written by somebody who listened to it.`,
        `**A show that can be claimed.** Its author proves that it is theirs, then corrects its record and its labels.`,
        `**Entrances from real life.** “Twenty minutes”, “for the road”, “for a child”, “in Tamazight”.`,
        `**A withdrawal rule in one sentence,** with an address and a person who answers.`,
      ], after: [
        `Children’s stories and audio lessons follow the same road, with one more question: who is following a series, and where did they stop? If your project gives exercises and a certificate, it looks more like [a training platform](${L.formation}). **In every case, begin with twenty authors who say yes. The code comes afterwards.**`,
      ] },
      { heading: 'Ready-made service, configured, or custom', body: [
        `Three honest answers, from the simplest to the longest.`,
      ], preOrdered: [
        `**A ready-made service is enough** for a single voice, a feed, a little live programme. Check four points: the address of the feed belongs to you or can be redirected, the original files can be exported, Arabic displays well, and the contract says what happens when you leave.`,
        `**A service configured in your name** suits a small radio: your colours, your schedule, your icon. Ask in whose name the account in the app stores is. If it is not in yours, your listeners will not follow you easily.`,
        `**A custom tool is worth discussing** when the live programme, the archive, the rights and the members have to talk to each other; when a group has several stations; when each shop receives its own announcement; or when your recordings must not leave your servers.`,
      ], after: [
        `You can also mix: existing hosting for the sound, and your own app on top. **First write down your ten most frequent actions, then try them on an existing service for two weeks.** What is missing at the end becomes your list. For the app itself, see [what we do on mobile](${L.mobile}).`,
      ] },
      { heading: 'The test: a tram, a pocket, a cable', body: [
        `Sound is tested with ears, outdoors, with bad earphones.`,
      ], preOrdered: [
        `**The tram.** A complete journey, two operators, two phones. Each hole is written down, with what the app said about it.`,
        `**One hour locked, in a pocket.** Is the sound still there? How much battery?`,
        `**A call in the middle.** Answer, talk, hang up. What happens?`,
        `**A long pause.** Android can stop the service of an app that has been paused for more than ten minutes. The listener must find their place again all the same.`,
        `**Bluetooth.** A car, a headset, the small speaker at home, and the disconnection of each.`,
        `**500 simulated listeners.** They arrive within two minutes, as at the start of a match. Watch the server, and listen at the same time.`,
        `**The studio cable, unplugged.** How many seconds before the back-up sound? And on the return?`,
        `**The name of the guest.** Somebody who did not make the show searches for it, with a spelling mistake.`,
      ], after: [
        `**A test has succeeded when the person listens to the show, and forgets the app.** Write down each surprise in one sentence, then start again after the correction.`,
      ] },
      { heading: 'When not to build', body: [
        `Here are the cases in which we advise waiting, or doing something simpler.`,
      ], list: [
        `**You do not have ten episodes yet.** Record them. You will then know what you are building.`,
        `**Nobody will keep the schedule.** An empty station at 10:00 is noticed more than a station that does not exist.`,
        `**The permissions and the rights are not settled.** Begin there.`,
        `**Your files have neither title nor date.** Tidy up first. It only takes a table and some coffee.`,
        `**Your audience is already happy elsewhere.** If the feed and the page are enough, keep them.`,
        `**The budget covers the building, not the following year.** Servers, updates for new phones, somebody for the station: all of this returns every month.`,
      ], after: [
        `**One thing to do this week, without any software:** take your last ten shows, and give each one a title, a date, a three-line summary and the names of the voices. You will already have a small jar.`,
      ] },
      { heading: 'Fifteen words for reading a quote', body: [
        `For the IT person, and for you on the day of the meeting.`,
      ], list: [
        `**Encoder.** What turns the sound of the studio into data. Ask what happens if it restarts.`,
        `**Mount point.** On an Icecast server, the address of a broadcast sound. A radio can have several, one per rate.`,
        `**HLS segment.** A small piece of sound, downloaded one after another.`,
        `**Adaptive bitrate.** The player changes rate according to the network.`,
        `**CDN.** Relay servers that keep copies. Ask what happens to an episode that is withdrawn.`,
        `**Buffer.** The reserve of sound in advance. Ask for its value, and the delay it adds.`,
        `**Codec: Opus, AAC, MP3.** The way of compressing. Ask which one your oldest phones can read.`,
        `**Loudness normalisation.** The same perceived volume from one episode to the next.`,
        `**RSS enclosure.** The line of the feed that gives the address, the size and the type of the sound file.`,
        `**GUID.** The identifier of an episode, fixed once and for all.`,
        `**Foreground service.** On Android, what allows playing when the screen is off.`,
        `**Audio focus.** The rule that decides who speaks when two apps want the sound.`,
        `**Media session.** What links your player to the lock screen, the headset and the car.`,
        `**DAI.** Advertisements inserted at the moment of listening. Optional, and only to be added later.`,
        `**Silence detector.** What rings when the station goes quiet.`,
      ] },
      { heading: 'The building, step by step, with a proof', body: [
        `How to create a radio app, in eight steps. No duration here: at each step, something you can hear.`,
      ], preOrdered: [
        `**The agreements and the rights.** Proof: the written answers, in a folder.`,
        `**The schedule and the names.** Proof: a real week, kept by the team, in a simple table.`,
        `**The sound from the studio to the server,** recorded at both ends. Proof: an unplugged cable, and the complete show all the same.`,
        `**The app, with one single button: live.** Proof: an hour in a pocket, screen locked.`,
        `**The jar.** Cutting, labels, catch-up. Proof: somebody finds this morning’s guest.`,
        `**The feed.** Proof: the same episode, in your app and in another one.`,
        `**Downloads, reminders, the voices of listeners.** Proof: a journey without a network, and a voice message broadcast with agreement.`,
        `**Opening to a hundred people,** then to everybody. Proof: a month of the log, read by two people.`,
      ], after: [
        `The car, the members and the advertisements come afterwards. **The live button arrives fourth, and the jar right behind it: without the jar, you only have one more radio set.**`,
      ] },
      { heading: 'Your project on one page', body: [
        `Copy it, answer each point in one line, and send the same sheet to every company.`,
      ], preOrdered: [
        `**Who you are,** and for whom you speak.`,
        `**Live, catch-up, podcast:** which ones, and which first.`,
        `**One day of the schedule,** a real one.`,
        `**Who changes the schedule,** and who replaces them.`,
        `**Your studio:** what is already there.`,
        `**Your archive:** how many hours, in what form.`,
        `**Music and voices:** what is allowed, what is still to be asked.`,
        `**The languages,** on the screen and on the air.`,
        `**Where people listen to you:** town, road, abroad.`,
        `**The delay you accept** behind the live programme, show by show.`,
        `**How many people at the same moment,** on an ordinary day and on the day of the match.`,
        `**The six incidents,** and who answers at night.`,
        `**Who owns** the code, the accounts and the address of the feed.`,
      ], after: [
        `The long version is written with [the specification](${L.cahier}). To weigh an existing tool against a custom one, see [how to decide](${L.choisir}).`,
      ] },
      { heading: 'The best companies to create a radio app in Algeria', body: [
        `This page ranks nobody. And let us be clear: **we have not checked which of these companies have already built a radio app.** Here are lists with their sources, according to what you are looking for.`,
      ], list: [
        `**An app for your listeners:** the [app development companies](${L.apps}), and the [mobile list, company by company](${L.mobiles}).`,
        `**A tool that links studio, archive and rights:** [custom software development](${L.sm}).`,
        `**A sound identity, a name, a launch:** the communication agencies [in Algiers](${L.comalger}) and [in Oran](${L.comoran}).`,
        `**A media outlet to work with:** the [Algerian newspapers online](${L.journaux}).`,
        `**A mock-up with a single person:** the [freelance platforms](${L.free}).`,
      ], after: [
        `Then seven questions, for all of them, ours included. **Ask for an answer you can hear.**`,
      ], ordered: [
        `**“Lock this phone, put it in your pocket, and let us go on with the meeting. Is it still playing?”**`,
        `**“Cut the network for twenty seconds. What do we hear, and what does the screen say?”**`,
        `**“Unplug the source. How long before the back-up sound?”**`,
        `**“Show us how a show becomes an episode, from beginning to end.”**`,
        `**“Who owns the address of the feed and the store accounts?”**`,
        `**“How much does one hour weigh, and what will sending the sound cost when the audience doubles?”**`,
        `**“We leave in a year. Show us the export of the sounds and the labels.”**`,
      ] },
      { heading: 'Symloop: what we bring to your radio', body: [
        `Symloop is a software company in Algiers and Sétif, with more than 100 projects delivered. It builds custom software, iOS and Android apps, web platforms, SaaS and AI systems, including private AI, on the client’s servers or in Europe. **The programme, the voice and the choice of subjects remain your trade. Ours is the path between the studio and the ear.**`,
        `Four points to know before you write to us.`,
      ], list: [
        `**A written scope before starting.** The schedule, the six incidents and the delay you accept have their place in it. If a point matters to you, ask for it to be written there.`,
        `**A demo every two weeks.** Come with your earphones and your oldest phone.`,
        `**The code and the accounts in the client’s name.** For another rule, have it written in the scope.`,
        `**A rating of 5.0 on Clutch,** to be read at the source.`,
      ], after: [
        `See [software development](${L.soft}), then [write to us](${L.contact}) with three things: one day of your schedule, a show you like, and the file name it carries today. **That file name is a good starting point.**`,
      ] },
      { heading: 'Twelve questions about the radio app', faq: [
        { q: 'How do you create a radio app?', a: `First settle the permissions and the rights. Keep a real schedule for a few weeks. Connect the studio to a server, then build an app with a single button, live, that lasts an hour with the screen locked. Add catch-up, the feed, downloads. Each step has a proof that you can hear.` },
        { q: 'Online radio or podcast: which comes first?', a: `A few episodes, if you are starting from nothing. A podcast can wait when nobody is available. An online radio needs a programme every day and somebody to answer for it. The episodes you have ready will then help fill the schedule.` },
        { q: 'Do I need an app to start a podcast?', a: `No. A microphone, hosting with an RSS feed and a simple page are enough to begin. The app becomes useful with a live programme, several shows, members, listening without a network or notifications of your own.` },
        { q: 'How much data does an hour of radio use?', a: `It depends on the rate. At 64 kbit/s, one hour weighs 28.8 MB; at 128 kbit/s, 57.6 MB; at 24 kbit/s, 10.8 MB. This is a real calculation, for the sound alone. The network adds a little around it, and so do the pictures on the screen.` },
        { q: 'Does the app play with the screen locked?', a: `Yes, if it is built for that. On iPhone, background playback has to be switched on; on Android, the player has to sit in a service separate from the screen. Ask for a one-hour test, with the phone locked, in a pocket.` },
        { q: 'Can people listen without a network?', a: `To episodes, yes, after downloading them. To the live programme, no: the app can only hide the holes that are shorter than its reserve. In our example journey, 15 seconds of reserve leave 4 holes out of 8 to be heard.` },
        { q: 'How many listeners at the same time?', a: `The number depends on the server, the relays and the rate. At 64 kbit/s, 500 people ask for 32 Mbit/s for the sound alone. Relay servers avoid sending everything from the studio. Have the arrival of a crowd simulated before your big day.` },
        { q: 'Can it work in a car?', a: `Over Bluetooth, like any other sound from the phone. For a dedicated screen, Google asks for design requirements to be met before the app is listed for Android Auto, and Apple asks for a CarPlay permission to be requested. No company can decide in their place.` },
        { q: 'May I play any song?', a: `No, not without checking. Live, catch-up and download may come under different rights. Ask the body that manages the rights and a professional, then write down the answer for each piece of music.` },
        { q: 'Can my episodes also be on other platforms?', a: `Yes. The same RSS feed supplies your app, your website and the platforms where you register it. Keep the address of the feed under your own domain name, so that you can change hosting without losing your subscribers.` },
        { q: 'Can AI write the text of the episodes?', a: `It can transcribe and propose a summary and chapters. A person corrects the names, the numbers and the quotations before publishing. Measure its quality with your own recordings, in Darija, Arabic, Tamazight and French.` },
        { q: 'What does the budget depend on?', a: `On the live programme, catch-up, the archive to recover, the languages, the car, the members, the number of listeners, and the incidents to cover at night. Ask for a written scope: without one, two figures cannot be compared.` },
      ] },
    ],
    pullQuotes: [
      { after: 5, text: 'The live programme is an appointment. Catch-up is a memory.' },
      { after: 11, text: 'Without a title, a date and a summary, a recording cannot be found.' },
      { after: 19, text: 'Measuring is not spying.' },
    ],
    cta: { eyebrow: 'The stream passes, the jar keeps', title: 'Can people find this morning’s show?', body: 'Ask somebody to search for the name of your latest guest, then tell us what appears. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. Written scope before starting, a demo every two weeks, code and accounts in your name.' },
    related: { label: 'Read also', items: [
      { href: '/blog/creer-une-plateforme-de-streaming-algerie-2027-application-video-vod-chaine-tv-en-ligne-abonnes/', kind: 'Video', name: 'Creating a streaming platform' },
      { href: L.journal, kind: 'Media', name: 'Creating an online newspaper and its newsroom' },
      { href: L.transcription, kind: 'AI', name: 'Turning audio into text, in Arabic and Darija' },
      { href: L.formation, kind: 'Lessons', name: 'Creating an online training platform' },
      { href: L.horsligne, kind: 'Offline', name: 'An app that works without a network' },
      { href: L.notifs, kind: 'Notifications', name: 'Which channel for which message' },
      { href: L.webapp, kind: 'Mobile', name: 'From the website to the app' },
    ] },
  },
  ar: {
    kind: 'إذاعات، مؤسسات إعلامية، جامعات، بودكاست · بث مباشر، إعادة استماع، شبكة برامج · الجزائر · 2027',
    title: 'تطبيق راديو في الجزائر (2027): إنشاء إذاعة على الإنترنت وبودكاست، من البث المباشر إلى إعادة الاستماع',
    dek: 'البث المباشر يمرّ مرة واحدة. وما لم يُحفظ ويُقطَّع ويُسمَّ لا يجده أحد بعد ذلك. إليك كيف يُبنى تطبيق راديو يجمع الأمرين: يبثّ ويحفظ.',
    publishedAt: 'ديسمبر 2026', readTime: '34 دقيقة قراءة', author: 'Symloop', about: ['تطبيق راديو', 'إنشاء تطبيق راديو', 'إنشاء إذاعة على الإنترنت', 'تطبيق بودكاست', 'إنشاء بودكاست', 'بودكاست الجزائر', 'راديو على الإنترنت في الجزائر'],
    intro: [
      `**تطبيق راديو يبثّ برنامجاً مباشراً، ويحفظ الحصص لإعادة الاستماع، ويساعد كل شخص على إيجاد الحصة التي يبحث عنها.** قد يحمل إذاعة على موجة FM، أو إذاعة على الإنترنت، أو بودكاست.`,
      `**هل تريد فقط الاستماع إلى إذاعة على هاتفك؟** هذه الصفحة ليست لك: هي موجّهة إلى من يريد إنشاء إذاعة. ابحث عن اسم الإذاعة في موقعها الخاص، أو في متجر التطبيقات على هاتفك.`,
      `أما البقية فمكتوبة لإذاعة أو مؤسسة إعلامية تريد تطبيقها الخاص؛ ولجامعة أو جمعية أو حيّ أو مركز تجاري أو شركة لها عدة مواقع تريد فتح إذاعة على الإنترنت؛ ولمن يُنتج بودكاست ويريد جمهوراً خاصاً به؛ ولمن يريد جمع حلقات أو قصص أو دروس في مكان واحد. وهي تفكّر أيضاً في المستمع الذي يعيش بعيداً، بفارق بضع ساعات.`,
      `**توضيح واحد، مرة واحدة.** الإذاعة وشبكة برامجها والرحلة والأشخاص والأعداد الواردة أدناه أمثلة مركّبة. وحده حساب وزن الصوت بالميغابايت حساب حقيقي. وقد قُرئت الصفحات الرسمية المذكورة يوم 28 ديسمبر 2026. لفتح إذاعة وبثّ الموسيقى قواعد في الجزائر: لا تلخّص هذه الصفحة أياً منها، بل تقول لك من تسأل.`,
    ],
    sections: [
      { heading: 'الساعة 8:20، والمقابلة انتهت', body: [
        `المشهد مركّب للمثال. تُعدّ إذاعة صغيرة حصة جيدة للساعة 8:00. الضيف نادر الظهور، والأسئلة في محلها. على الساعة 8:20 يفتح شخص التطبيق. المقابلة انتهت للتو. يسمع إعلاناً ثم أغنية. ولا شيء على الشاشة يقول له ما الذي فاته.`,
        `في الترامواي ينقطع الصوت أربع مرات. وفي المساء يبحث عن اسم الضيف. لا نتيجة. ومع ذلك فالحصة موجودة، في مكان ما بالاستوديو، داخل ملف اسمه «emission_final_2.mp3».`,
      ], after: [
        `كان لهذه الإذاعة ميكروفون وضيف وموهبة. ما كان ينقصها هو جرّة.`,
        `البث المباشر ساقية ماء: يمرّ مرة واحدة، ويسمع الجميع الشيء نفسه في اللحظة نفسها. والبودكاست جرّة: تحفظ ما أعطته الساقية، ويشرب كل واحد متى يشاء. والتطبيق الجيد يجمع الاثنين. **ومعظم العمل يقع بينهما: التقطيع، والتسمية، والحفظ، ثم العثور من جديد.**`,
        `أربع أفكار تحمل الصفحة كلها. البث المباشر موعد، وإعادة الاستماع ذاكرة. والشبكة جزء من البرنامج. والتسجيل الذي لا عنوان له ولا تاريخ ولا ملخص لا يجده من يبحث. وأخيراً، الهاتف في الجيب: سيُسمع تطبيقك أكثر بكثير مما يُنظر إليه.`,
      ] },
      { heading: 'بودكاست في بدايته لا يحتاج إلى تطبيق', body: [
        `شخص واحد، وفكرة واحدة، وحلقة كل أسبوعين؟ إنشاء بودكاست يحتاج إلى ميكروفون، واستضافة توفّر خلاصة RSS، وصفحة بسيطة فيها الحلقات. هذا يكفي لكي يُسمع صوتك ولكي تتعلم. احتفظ بمالك للصوت.`,
        `يصبح التطبيق مفيداً حين تظهر إحدى هذه العلامات.`,
      ], list: [
        `**لديك برنامج مباشر** بمواعيد، وأشخاص يريدون الوصول في الوقت.`,
        `**يُستمع إليك حيث تغيب الشبكة،** ولا بد من التنزيل.`,
        `**لديك عدة حصص،** وواحدة تحجب الأخرى.`,
        `**لديك أعضاء** يتلقون شيئاً إضافياً.`,
        `**تريد أن تُنبّه جمهورك بنفسك،** من دون الاعتماد على ما تختار منصة أخرى إظهاره.`,
        `**الجمهور يريد المشاركة:** رسالة صوتية، أو تصويت، أو سؤال.`,
      ], after: [
        `لا توجد أي من هذه العلامات؟ ابقَ مع الخلاصة والصفحة. **يمكنك إضافة تطبيق لاحقاً من دون أن تخسر شيئاً، إذا كان عنوان خلاصتك ملكاً لك.** سنعود إلى ذلك أدناه.`,
      ] },
      { heading: 'بث مباشر وإعادة استماع وبودكاست: ثلاث كلمات وملفان', body: [
        `تختلط هذه الكلمات. والفصل بينها يجنّبك طلب الشيء نفسه مرتين.`,
      ], preOrdered: [
        `**البث المباشر.** صوت متواصل بلا بداية ولا نهاية. من يصل يأخذ البرنامج من حيث هو. ولا شيء صار ملفاً بعد.`,
        `**إعادة الاستماع.** البرنامج نفسه، مقطّعاً بعد البث: حصة الساعة 8:00، ثم حصة الساعة 9:00. قد تحتفظ بالإعلانات والأغاني، إن سمحت الحقوق.`,
        `**البودكاست.** حلقة أُعدّت لتُسمع وحدها. نُزعت منها الساعة وحركة المرور، وأحياناً الأغاني. لها عنوان وملخص وصورة، وتخرج في خلاصة تعرف تطبيقات أخرى قراءتها.`,
      ], after: [
        `قد تنطلق إعادة الاستماع والبودكاست من التسجيل نفسه. لكن ليس لهما المونتاج نفسه، ولا بالضرورة الحقوق نفسها. **لذلك يضع تطبيق إذاعة جادّ التسجيل الأصلي في جهة، وما ينشره في جهة أخرى.**`,
        `تريد إنشاء إذاعة على الإنترنت وتبدأ من الصفر؟ ابدأ بثلاث حلقات مسجّلة. ستُظهر لك هل تستطيع الحفاظ على الوتيرة. أما شبكة البث المباشر فتحتاج إلى أشخاص كل يوم، وصباح الجمعة أيضاً.`,
      ] },
      { heading: 'ست إذاعات وستة احتياجات مختلفة', body: [
        `«راديو على الإنترنت في الجزائر»، «تطبيق بودكاست»: خلف هذه الكلمات مشاريع لا يكاد يجمعها شيء. ابحث عن السطر الذي يشبهك: الحركة المهمة، وما يُخشى، وما يُنهي المشروع.`,
      ], preOrdered: [
        `**إذاعة تبثّ أصلاً على موجة FM.** الحركة: أخذ البث كما هو، ثم تقطيع الحصص. الخوف: أن يعرض التطبيق برنامجاً غير الذي على الهواء. ما يُنهي المشروع: شبكة برامج تُحدَّث في مكانين.`,
        `**إذاعة جامعة أو مدرسة.** الحركة: تسليم الاستوديو من فريق إلى آخر في عشر دقائق. الخوف: بث تُرك مفتوحاً في العطلة. ما يُنهي المشروع: شخص واحد يعرف كلمات المرور، ثم تنتهي دراسته.`,
        `**مؤسسة إعلامية لها بودكاست.** الحركة: نشر المقال والحلقة معاً. الخوف: حلقة صُحّحت هنا ولم تُصحّح في مكان آخر. ما يُنهي المشروع: أداتان لا تتبادلان المعلومات. وللمقال نفسه [صفحته الخاصة](${L.journal}).`,
        `**شركة أو سلسلة متاجر.** الحركة: الموسيقى نفسها في كل مكان، وإعلان لمتجر واحد فقط. الخوف: إعلان خاطئ في ساعة الازدحام. ما يُنهي المشروع: انقطاع اتصال يترك ثلاثين متجراً في صمت.`,
        `**جمعية أو مركز ثقافي أو مسجد.** الحركة: العثور على درس بموضوعه وتاريخه. الخوف: تسجيل نُشر من دون موافقة من يتكلم فيه. ما يُنهي المشروع: خمسمئة ملف بلا اسم.`,
        `**شخص يجمع حلقات بودكاست.** الحركة: أن يرغب الزائر في حلقة أولى خلال دقيقة. الخوف: حصص أُخذت بلا موافقة. ما يُنهي المشروع: قائمة فارغة في اليوم الأول.`,
      ], after: [
        `سطران يشبهانك؟ اكتب أيهما يأتي أولاً. **نسخة أولى تخدم سطراً واحداً جيداً خير من أداة متوسطة للستة.**`,
      ] },
      { heading: 'من الميكروفون إلى الأذن: خمس مراحل', body: [
        `اتبع الصوت مرحلة بعد مرحلة. في كل واحدة منها قد يتوقف.`,
      ], preOrdered: [
        `**الاستوديو.** أصوات وأغانٍ وطاولة مزج أو حاسوب. يتعطّل حين يتحرك سلك، أو حين يبقى زر مغلقاً.`,
        `**المرمّز.** برنامج أو جهاز يحوّل الصوت إلى بيانات خفيفة بما يكفي لتسافر. يتعطّل حين يعيد الحاسوب تشغيل نفسه من أجل تحديث، في منتصف الحصة.`,
        `**الخادم.** يستقبل صوتاً واحداً ويعطيه لكل شخص. يتعطّل حين يكون وحيداً ولا يراقبه أحد.`,
        `**النسخ القريبة من المستمعين.** خوادم وسيطة تكرّر الصوت في عدة أماكن. عندئذ يرسل الاستوديو مرة واحدة فقط، سواء كان لك عشرة مستمعين أو عشرة آلاف. تتعطّل حين يُضبط خطأً ما تحفظه، ومدة حفظه.`,
        `**التطبيق.** يطلب، وينتظر، ويشغّل، ويبدأ من جديد بعد الانقطاع. يتعطّل في الجيب، والشاشة مطفأة، حيث لا يراه أحد.`,
      ], after: [
        `تفصيل ينفع طوال السنة: **يسجّل الاستوديو دائماً عنده، حتى حين ينقطع الاتصال.** قد تغيب الحصة عن البث المباشر وتصل مع ذلك إلى الجرّة.`,
        `اطلب أن ترى هذا الطريق مرسوماً على ورقة، مع اسم الشخص المسؤول عن كل مرحلة. وإذا بقيت مرحلة بلا اسم، فمن هناك سيأتي العطل.`,
      ] },
      { heading: 'الوصول على الساعة 8:20 من دون خسارة كل شيء', body: [
        `لنأخذ ساعة للمثال، من 8:00 إلى 9:00. الأخبار: ست دقائق. المقابلة: 14 دقيقة. أغنية يسبقها إعلان: خمس دقائق. سؤال المستمعين: 15 دقيقة. الروبورتاج: 12 دقيقة. الطقس والختام: ثماني دقائق. المجموع: 60 دقيقة.`,
        `**حرّك ساعة الوصول.** وانظر ما مرّ، وما بقي، وما حفظته الجرّة.`,
      ], visual: 'heure', after: [
        `على الساعة 8:20 تكون فقرتان قد فاتتا كلياً، ومنهما المقابلة، وتبقى 40 دقيقة من البث المباشر. وعلى الساعة 8:35 تكون ثلاث فقرات قد مرّت، وسؤال المستمعين بدأ منذ عشر دقائق. وعلى الساعة 8:55 تبقى خمس دقائق، وفي الجرّة الفقرات الست كلها.`,
        `من دون إعادة الاستماع لا يقدّم التطبيق إلا ما بقي. ومعها تكفي جملة في أعلى الشاشة: «مقابلة الساعة 8:06 انتهت. هل تستمع إليها من البداية؟» **ربما كان هذا الزر أهم زر في تطبيق الراديو كله.** وهو يتطلب عملاً هادئاً: معرفة الدقيقة التي بدأت فيها كل فقرة فعلاً.`,
        `ثلاث حركات ينبغي التخطيط لها. إعادة الحصة الجارية من بدايتها. والرجوع ثلاثين ثانية، بعد أن غطّى بوق سيارة على اسم. والعودة إلى البث المباشر بضغطة واحدة، مع كلمة تقول أين أنت: «مباشر» أو «متأخر بـ 12 دقيقة».`,
      ] },
      { heading: 'شبكة البرامج: جدول واحد، وشخص واحد، وحقيقة واحدة', body: [
        `شبكة البرامج تقرّر كل شيء: ما تعلنه الشاشة، وأين يقع القطع، ومن يتلقى إشعاراً. إن أخطأت، أخطأ كل ما بعدها.`,
      ], list: [
        `**مكان واحد لتغييرها.** يقرؤها الموقع والتطبيق والاستوديو. ولا يعيد أحد نسخها.`,
        `**شخص مسؤول عنها،** وآخر يعوّضه. وكل تغيير يحفظ اسماً وساعة.`,
        `**المقرَّر والفعلي.** بدأت الحصة على الساعة 8:03؟ يضغط الاستوديو على زر، ويتبع القطع الوقت الفعلي.`,
        `**الإعادة تقول إنها إعادة.** «إعادة حصة الثلاثاء» تجنّبك رسالة من مستمع ينتظر جواباً مباشراً.`,
        `**رمضان والأيام الخاصة.** شبكة منفصلة تُعدّ مسبقاً، بتاريخ بداية وتاريخ نهاية. وما يرتبط بغروب الشمس يتغير كل يوم ومن مدينة إلى أخرى: يجب أن تقبل الشبكة ذلك.`,
        `**غير المتوقَّع.** حصة خاصة تؤخّر البقية. يعرض التطبيق «تغيّر البرنامج»، ولا يتظاهر بغير ذلك.`,
      ], after: [
        `**والمستمعون الذين يعيشون في الخارج؟** حصة الساعة 20:00 في الجزائر تأتي في ساعة أخرى في مونتريال، والفارق يتغير حين ينتقل بلد إلى التوقيت الصيفي. اعرض الساعتين: «20:00 في الجزائر، 14:00 عندك». عند هؤلاء تهمّ إعادة الاستماع أكثر من البث المباشر: يستيقظون وقد انتهت الحصة. **لذلك تبدأ شبكة موجّهة إلى الجالية بعبارة «ما فاتك هذه الليلة».**`,
      ] },
      { heading: 'كم تزن ساعة من الصوت', body: [
        `هنا الحساب حقيقي. معدل 64 كيلوبت في الثانية يعني 64000 بت كل ثانية. نضرب في 3600 ثانية، ونقسم على ثمانية للانتقال إلى البايت، ثم على 1000000 للانتقال إلى الميغابايت.`,
        `أما الاستماع فمثال: شخص يستمع 40 دقيقة في اليوم، مدة 22 يوماً. **اختر معدلاً.**`,
      ], visual: 'poids', after: [
        `عند 64 كيلوبت في الثانية تزن الساعة 28.8 ميغابايت، وتتسع 1000 ميغابايت لـ 34.7 ساعة. ويزن استماع المثال 422.4 ميغابايت في 22 يوماً. وعند 128 كيلوبت في الثانية يتضاعف كل شيء: 57.6 ميغابايت للساعة، و844.8 ميغابايت. وعند 24 كيلوبت في الثانية تنزل الساعة إلى 10.8 ميغابايت.`,
        `وفي الجهة الأخرى، يطلب 500 شخص في اللحظة نفسها 32 ميغابت في الثانية عند معدل 64، و96 ميغابت في الثانية عند معدل 192. هذا للصوت وحده، من دون ما تضيفه الشبكة حوله. ولهذا لا يرسل الاستوديو الصوت بنفسه إلى كل شخص: يتولى ذلك خادم.`,
        `**أي معدل تختار؟** لن يقوله لك أي جدول. أجرِ تجربة من دون إشارة إلى المعدل: صوت متكلم، وأغنية، وثلاثة معدلات، وعشرة أشخاص، وسماعات عادية. ثم اترك في التطبيق إعداداً بسيطاً، «توفير بياناتي»، مع الوزن مكتوباً بوضوح. واقترح التنزيل عبر الواي فاي فقط.`,
      ] },
      { heading: 'الاحتياطي: يُخفي الانقطاعات ويُكلّف تأخراً', body: [
        `يستطيع التطبيق أن يحفظ بضع ثوانٍ مسبقاً. وحين تختفي الشبكة يستهلك هذا الاحتياطي. وإن عادت في الوقت، لم يسمع أحد شيئاً.`,
        `هذه رحلة للمثال فيها ثمانية انقطاعات، من أربع ثوانٍ إلى 55 ثانية. وأربع قواعد وضعناها نحن. الانقطاع الأقصر من الاحتياطي، أو المساوي له، لا يُسمع. والانقطاع الأطول لا يُسمع منه إلا ما يتجاوز الاحتياطي. ويمتلئ الاحتياطي من جديد بين انقطاعين. وهو يحدّد أقل تأخر عن البث المباشر. **غيّر الاحتياطي.**`,
      ], visual: 'reserve', after: [
        `بلا احتياطي تُسمع الانقطاعات الثمانية كلها، أي 191 ثانية من الصمت. ومع 15 ثانية تبقى أربعة: وهذه رحلة مشهدنا. ومع 30 ثانية تبقى ثلاثة. وابتداءً من 55 ثانية لا يبقى أي انقطاع في هذا المثال.`,
        `فلماذا لا نضع 60 ثانية للجميع؟ لأن البث المباشر يصل متأخراً دقيقة. الجيران يهتفون للهدف قبلك. وإشارة الساعة خاطئة. ولعبة هاتفية مع المستمعين تصبح مستحيلة: يصل الجواب قبل السؤال.`,
        `**الاختيار الصحيح يتوقف على الحصة.** المباراة تحتاج إلى تأخر قليل. والمقابلة تتحمّل تأخراً كبيراً. ويمكن للتطبيق أن يتكيّف أيضاً: صيغة HLS، الموصوفة في معيار علني، تقطّع الصوت إلى أجزاء، وتسمح للمشغّل [بتكييف المعدل مع حالة الشبكة](${L.hls}) لتجنّب التوقف.`,
        `بقي شيء يجب كتابته: ماذا يقول التطبيق حين يفرغ الاحتياطي؟ الصمت يُقلق. جملة قصيرة على الشاشة، واستئناف تلقائي، ولا زر يُبحث عنه في الجيب.`,
      ] },
      { heading: 'شاشة مقفلة داخل الجيب', body: [
        `صفحة الاستقبال جميلة. ستُرى بضع ثوانٍ. ثم تنطفئ الشاشة، وعلى التطبيق أن يعمل ساعة من دون أن ينظر إليه أحد.`,
      ], list: [
        `**الاستمرار والشاشة مطفأة.** على آيفون لا يفعل التطبيق ذلك من تلقاء نفسه: قفل الجهاز يُسكت صوته افتراضياً. وتشرح Apple [فئة الصوت ووضع العمل في الخلفية اللذين يجب تفعيلهما](${L.ios}). وعلى أندرويد تطلب الوثائق وضع [المشغّل وجلسة الوسائط في خدمة منفصلة عن الشاشة](${L.android}).`,
        `**أزرار الشاشة المقفلة.** اسم الحصة، واسم المتحدث، وإيقاف مؤقت، ورجوع ثلاثين ثانية. هذه هي صفحة الاستقبال الحقيقية.`,
        `**السماعات المنزوعة فجأة.** يتوقف الصوت مؤقتاً. ولا يخرج عالياً في الحافلة.`,
        `**مكالمة واردة.** توقف مؤقت ثم استئناف. وفي البث المباشر، هل يعود إلى اللحظة الحالية أم إلى حيث كان المستمع؟ اختر، واترك زراً للاختيار الآخر.`,
        `**تطبيق آخر يتكلم.** يقول تطبيق الطريق «انعطف يميناً». يمكن خفض صوت الأغنية، أما الكلام فيجب أن يتوقف: شخصان يتكلمان في وقت واحد لا يُفهمان.`,
        `**مؤقّت النوم.** ربع ساعة، أو نصف ساعة، أو نهاية الحلقة. وينخفض الصوت بهدوء.`,
        `**بطارية الهواتف المتواضعة.** والشاشة مطفأة، لا تتحرك أي رسوم ولا يُعاد تحميل أي صورة. قِس ساعة من الاستماع على أقدم هاتف لديك.`,
      ], after: [
        `هذه الحركات لا تظهر في تصميم على الورق. **لذلك اطلب أن تسمعها أثناء عرض، والهاتف مقفل وموضوع على الطاولة.** أما بقية العمل على كل نظام فمشروحة في مكان آخر: [أندرويد](${L.apkpost}) و[آيفون](${L.iospost}).`,
      ] },
      { heading: 'في السيارة وعلى مكبّر الصوت', body: [
        `السيارة مكان طبيعي للاستماع. وهي أيضاً مكان لا ينبغي أن يُقرأ فيه شيء.`,
      ], list: [
        `**Android Auto.** يمكن لتطبيق صوتي أن يتصل به إذا أتاح قائمته وجلسة الوسائط؛ عندئذ يرسم النظام شاشة تناسب القيادة. وتنبّه Google إلى أن على التطبيق [استيفاء متطلبات تصميم محددة قبل إدراجه](${L.cars}) للسيارة في Google Play.`,
        `**CarPlay.** تذكر Apple التطبيقات الصوتية، [الموسيقى والبودكاست وغيرهما](${L.carplay})، ضمن ما يمكن أن يظهر فيه. ويجب طلب إذن يسمّى CarPlay entitlement. ولا شيء يؤكد مسبقاً أنه سيُمنح.`,
        `**اتصال بلوتوث بسيط** يكفي لسماع التطبيق في سيارة تقبله. جرّبه قبل كل ما سواه.`,
        `**مكبّر صوت في البيت.** يريد الناس نطق اسم وسماع الإذاعة الصحيحة. اختر اسماً سهل النطق، بالعربية وبالفرنسية.`,
      ], after: [
        `في السيارة تكفي أربعة أزرار: البث المباشر، وآخر حصة، وتكملة الحلقة التي بدأت، والمفضّلة. **إذا اضطر من يقود إلى البحث، فقد فشلت الشاشة.** خطّط للسيارة بعد الأساسيات، لكن أعدّ القائمة منذ البداية: عناوين قصيرة، وصورة مربعة، وترتيب واضح.`,
      ] },
      { heading: 'ست بطاقات على عنق الجرّة', body: [
        `لنعد إلى «emission_final_2.mp3». الصوت جيد. لكنه لا يحمل أي كلمة يمكن لأحد أن يبحث عنها.`,
        `هذه ست بطاقات، وست عمليات بحث للمثال. شخص يكتب اسم الضيف. وشخص يريد سؤالاً محدداً من دون الاستماع إلى 48 دقيقة. وشخص أصم أو ضعيف السمع يريد أن يقرأ. وآخر وسط الضجيج يقرّر وهو يقرأ. ومحرك بحث أو مساعد ذكاء اصطناعي، في مثالنا، يقرأ النص لا الصوت. وشخص يتذكر الأسبوع فقط. **أضف وانزع.**`,
      ], visual: 'etiquettes', after: [
        `بعنوان وتاريخ ينجح بحث واحد من ستة. أضف ملخصاً مكتوباً: ثلاثة. ثم أسماء المتحدثين: أربعة. ثم الفصول: خمسة. ثم النص الكامل: ستة. أما العنوان وحده فلا ينجح به أي بحث، ومع ذلك تحتاج إليه ثلاثة منها.`,
        `النص الكامل ليس ترفاً. تذكّر مبادرة W3C لإتاحة الويب بأن النصوص المكتوبة يستعملها [الصمّ وضعاف السمع ومن يجدون صعوبة في معالجة ما يسمعون](${L.wai}). وينفع أيضاً كل من يقرأ في قاعة انتظار.`,
        `في جدولنا، اسم الضيف بطاقة مستقلة. والسبب بسيط: قد يكتب التفريغ الآلي اسم العلم خطأً. لذلك يكتبه شخص بيده، بالعربية وبالفرنسية، بموافقة الضيف. **خمس دقائق بعد كل حصة، والاستوديو ما زال مشغّلاً: هذا وقت ملء البطاقات.** في الغد يكون الوقت قد فات. ولبحث يقبل الأخطاء والكتابتين، انظر [البحث داخل التطبيق](${L.recherche}).`,
      ] },
      { heading: 'خلاصة البودكاست: عنوان يجب أن يبقى لك', body: [
        `خلاصة RSS ملف نصي في عنوان ثابت. تعرض قائمة حلقاتك: العنوان والتاريخ والملخص وعنوان ملف الصوت. وتعود تطبيقات البودكاست إلى قراءته. تنشر مرة واحدة، فتظهر الحلقة في كل مكان سجّلت فيه هذه الخلاصة.`,
        `تنشر Apple [متطلباتها للخلاصة](${L.rss}). وهذا أهم ما فيها كما قرأناه.`,
      ], list: [
        `**عنوان علني** بلا كلمة مرور، بصيغة RSS 2.0.`,
        `**حلقة واحدة على الأقل، وصورة** للبرنامج.`,
        `**ملف صوتي لكل حلقة،** مع عنوانه وحجمه ونوعه.`,
        `**معرّف فريد لكل حلقة لا يتغير أبداً.** إذا تغيّر، فقد تبدو حلقة قديمة كأنها جديدة.`,
        `**أسماء ملفات بسيطة:** حروف لاتينية بلا علامات، وأرقام. لا عربية ولا فراغ في اسم الملف. أما عنوان الحلقة فيُكتب كما تشاء.`,
        `**خادم يقبل إرسال جزء من الملف فقط،** للتقدم داخل الحلقة.`,
      ], after: [
        `وهذه أهم نصيحة. **ضع عنوان الخلاصة تحت اسم النطاق الخاص بك.** إذا غيّرت الاستضافة بقي العنوان، وبقي معه مشتركوك. وإذا كان ملكاً لخدمة، فاسأل كتابياً قبل التوقيع: كيف يُعاد توجيهه يوم تغادر؟`,
      ] },
      { heading: 'تطبيقك والمنصات الأخرى معاً', body: [
        `هل يجب الاختيار؟ لا. فليس لهذه الأماكن الدور نفسه.`,
      ], preOrdered: [
        `**منصات البودكاست تنفع لكي تُكتشف.** يبحث شخص عن موضوع فيقع على حلقتك. أنت هناك اسم بين أسماء، وهذا طبيعي.`,
        `**موقعك ينفع لكي يجدك الناس ويستشهدوا بك.** صفحة لكل حلقة، مع النص. ورابط يمكن إرساله إلى أي شخص.`,
        `**تطبيقك لمن يعودون.** البث المباشر، وتكملة الحلقة، والتنزيل، والسؤال الذي يُطرح على الهواء، والأعضاء.`,
      ], after: [
        `كل شيء ينطلق من الخلاصة نفسها، فيبقى كل شيء متطابقاً. ويمكن أن تصل بعض الحلقات أولاً إلى التطبيق ثم إلى غيره: قل ذلك بصراحة، من دون معاقبة أحد.`,
        `قد يولد تطبيق بودكاست أيضاً من موقعك الحالي. لكن انتبه: صفحة عادية مغلّفة داخل تطبيق لا تحسن التعامل مع الشاشة المقفلة إن لم يُضف إليها شيء. تقارن [من الموقع إلى التطبيق](${L.webapp}) بين الحلول. **وضع زر «شارك من هذه الدقيقة»: جملة قوية واحدة تنتشر أفضل من 48 دقيقة.**`,
      ] },
      { heading: 'استخراج حلقة من البث المباشر', body: [
        `تنتهي الحصة على الساعة 9:00. وعلى الساعة 9:15 يمكن أن تكون الحلقة على الإنترنت. هذا طريق يصمد كل يوم.`,
      ], preOrdered: [
        `**تقطع الآلة بحسب شبكة البرامج،** بعد تصحيحها بساعة البداية الفعلية.`,
        `**وتترك هامشاً:** دقيقة قبل ودقيقة بعد. فالقطع القصير جداً يصعب إصلاحه.`,
        `**أذن بشرية تسمع الأطراف.** الثواني العشر الأولى، والعشر الأخيرة، وما حول كل أغنية.`,
        `**يُحذف ما لا معنى له إلا في البث المباشر:** الساعة، والطقس، و«اتصلوا بنا الآن».`,
        `**يُضبط مستوى الصوت.** لا ينبغي أن تجبر حلقة على رفع الصوت، ثم التالية على خفضه.`,
        `**تُملأ البطاقات الست،** ثم يُنشر. أما التسجيل الأصلي فلا يتحرك.`,
      ], after: [
        `**وخطّط أيضاً لزر «لا تنشر».** ضيف ذكر عنوان بيت، أو طفل قال اسمه، أو اتهام خرج على الهواء. عندئذ تنتظر الحصة قراراً، باسم وتاريخ، بدل أن تدخل الجرّة وحدها.`,
      ] },
      { heading: 'الأغنية على الهواء؛ فهل تدخل البودكاست؟', body: [
        `هذا سؤال يوقف مشاريع. قد يُسمح بمقطوعة في بث مباشر، ولا يُسمح بها في حلقة تُنزَّل. فالبث والنسخ قد يخضعان لحقوق مختلفة.`,
      ], list: [
        `**لا تخمّن.** اسأل الهيئة التي تدير الحقوق، واسأل مختصاً، مع وصف استعمالاتك الثلاثة: مباشر، وإعادة استماع، وتنزيل. واذكر البلدان التي يُستمع إليك فيها.`,
        `**اكتب الجواب داخل الأداة.** لكل مقطوعة سطر: «مباشر فقط»، «إعادة الاستماع مسموحة»، «التنزيل مسموح»، مع الدليل.`,
        `**القطع الآلي يقرأ هذا السطر.** فيحذف الأغنية من الحلقة، أو يضع مكانها موسيقاك الخاصة.`,
        `**للأصوات حقوق أيضاً.** موافقة مكتوبة من الضيف تقول أين ستذهب الحلقة، وكيف يُطلب سحبها.`,
        `**احتفظ بقائمة ما بُثّ،** مع الساعة. قد تُطلب منك، ولا يمكن إعادة تكوينها من الذاكرة.`,
      ], after: [
        `**موسيقى أُلّفت لإذاعتك، بعقد واضح، تحلّ جزءاً من السؤال.** ثلاث دقائق مؤلَّفة لك وموقَّعة تصلح للشارة وللانتقال بين الفقرات وللصوت الاحتياطي.`,
      ] },
      { heading: 'الاستماع من دون شبكة', body: [
        `قطار، أو طريق، أو قرية بين برجين. التنزيل يحوّل ساعة ضائعة إلى ساعة استماع.`,
      ], list: [
        `**ضغطة واحدة، والحلقة موجودة.** مع حجمها معلناً من قبل: 28.8 ميغابايت لساعة عند 64 كيلوبت في الثانية.`,
        `**«عبر الواي فاي فقط»** مختارة منذ البداية. ويغيّرها من يشاء.`,
        `**مساحة محسوبة.** «الحلقات: 180 ميغابايت على هذا الهاتف.» فالهاتف المتواضع يمتلئ بسرعة.`,
        `**الحذف التلقائي،** بعد الاستماع أو بعد مدة مختارة. ولا يحدث أبداً من دون إعلام.`,
        `**الاستئناف من الموضع نفسه.** التنزيل الذي توقف في منتصفه يتواصل، ولا يبدأ من جديد.`,
        `**القائمة تعمل أيضاً من دون شبكة.** حلقة منزَّلة لا تُفتح إلا بالشبكة لا تنفع.`,
        `**موضع الاستماع محفوظ،** ويصل إلى الخادم لاحقاً.`,
      ], after: [
        `**أما البث المباشر فلا يُنزَّل.** لكن التطبيق يستطيع أن يقترح مساءً، عبر الواي فاي، آخر عدد من الحصة المتابَعة. وللحفاظ على البيانات محدَّثة من دون شبكة [صفحة خاصة](${L.horsligne}).`,
      ] },
      { heading: 'إدخال أصوات المستمعين', body: [
        `إذاعة لا يتكلم فيها المستمعون هي قائمة أغانٍ. افتح الباب، وضع شخصاً عند المدخل.`,
      ], list: [
        `**الرسالة الصوتية.** دقيقة على الأكثر، تُسجَّل داخل التطبيق. يسمع المستمع نفسه قبل الإرسال، ويمكنه أن يعيد.`,
        `**الموافقة، في جملة واحدة، قبل الإرسال.** «قد يمرّ صوتك على الهواء ويبقى في الحلقة.» خانتان منفصلتان. ومن دون الثانية يُحذف الصوت من الحلقة.`,
        `**الاسم الأول اختياري.** لا يُلزَم أحد بذكر اسمه.`,
        `**الهاتف يبقى.** بعض الناس لن يثبّتوا شيئاً. خط واحد، وشخص يسجّل السؤال قبل تمرير المكالمة.`,
        `**التصويت وسؤال اليوم.** قل إنه لعبة، ولا تجعل منه استطلاعاً: من يصوّتون لا يمثّلون إلا أنفسهم.`,
        `**المحادثة أثناء الحصة.** مفتوحة وقت البرنامج، ومغلقة بعده. وإن أردت أكثر من ذلك، فهو [تطبيق محادثة](${L.chat})، ومشروع آخر.`,
      ], after: [
        `يسمع شخصٌ كل رسالة قبل البث. قد يفرز المرشّح الآلي، لكنه لا يقرّر. وخطّط لتأخير قصير في المكالمات المباشرة، مع زر يقطع. وفي حالة القاصرين، اسأل مختصاً عمّا يلزم قبل نشر صوت. **القاعدة التي تُكتب على الجدار: لا يُنشر أي صوت من دون موافقة صاحبه.**`,
      ] },
      { heading: 'إشعار واحد قبل الحصة المختارة', body: [
        `منحك المستمع حقاً: أن يهتزّ جيبه. ويستطيع أن يسحبه بحركتين.`,
      ], list: [
        `**يختار الحصة،** لا «الإشعارات». «نبّهني قبل نقاش الثلاثاء بعشر دقائق.»`,
        `**رسالة واحدة وسبب واحد.** العنوان والساعة واسم الضيف. والضغط يفتح البث المباشر فوراً.`,
        `**ولمن يعيش بعيداً، العكس.** «حصة هذه الليلة جاهزة.» عند استيقاظه هو، لا عند استيقاظك.`,
        `**أُلغيت الحصة؟** يُلغى التذكير أيضاً. هذا أكثر الأخطاء إحراجاً، ومصدره شبكة برامج لم تُصحَّح.`,
        `**لا ترسل أبداً كل حلقة إلى الجميع.** عشر حصص في اليوم تعني عشر اهتزازات، ثم حذف التطبيق.`,
      ], after: [
        `**إشعار واحد منتظَر خير من أسبوع من الرسائل المهملة.** لماذا لا تصل رسالة، وأي قناة تختار: [صفحة الإشعارات](${L.notifs}) تجيب.`,
      ] },
      { heading: 'ثلاثة عدّادات وثلاثة أرقام', body: [
        `تقول أداة 900، والثانية 640، والثالثة 1200. هذه الأرقام مخترعة للمثال، لكن السؤال سيأتي. وقد تكون الثلاثة صحيحة معاً: فهي لا تعدّ الشيء نفسه.`,
      ], list: [
        `**بداية تشغيل.** ضغط شخص على الزر. وانقطاع في نفق قد يجعلها اثنتين.`,
        `**دقيقة استماع.** اشتغل الصوت دقيقة. هذا أقرب قياس إلى الانتباه، لكنه لا يثبته: قد يعمل الهاتف في غرفة فارغة.`,
        `**تنزيل.** خرج الملف. ولا أحد يعرف هل فُتح.`,
        `**مستمع.** جهاز أم حساب أم عنوان؟ اطلب التعريف قبل قراءة الرقم.`,
        `**أقصى عدد في اللحظة نفسها.** ينفع لتحديد حجم الخادم.`,
      ], after: [
        `اختر قياسين، واكتب تعريفهما، واحتفظ بهما سنة. وأنفعها للفريق هو الدقيقة التي يتوقف عندها الناس: إذا غادر كثيرون عند الدقيقة الرابعة، فالمقدمة طويلة.`,
        `**القياس ليس تجسساً.** لا موقع، ولا دفتر عناوين، ولا ملف شخصي يُباع. قل في ثلاثة أسطر ماذا تعدّ وكم تحتفظ به، واترك للناس أن يرفضوا. وعن قواعد البيانات الشخصية، اسأل مختصاً.`,
      ] },
      { heading: 'ما الذي يُبقي الإذاعة حية', body: [
        `لا نعطي هنا أي رقم. هذه طرق للعمل، وما تطلبه كل واحدة من التطبيق.`,
      ], preOrdered: [
        `**رسالة يقرؤها المذيع.** بسيطة وإنسانية. يَسِمها التطبيق بكلمة «إعلان»، مع مدتها، لكي تُنزع من حلقة قديمة.`,
        `**شريك للحصة.** اسم يُذكر في البداية وفي النهاية. واكتب معه ما لا يقرّره: المواضيع والضيوف.`,
        `**أعضاء.** حلقة إضافية، أو لقاء، أو شكر على الهواء. ويبقى البث المباشر مفتوحاً للجميع. والاشتراك [عمل قائم بذاته](${L.saas}).`,
        `**منتجاتك الخاصة.** ورشة، أو كتاب، أو تسجيل لشركة.`,
        `**إذاعة لغيرك.** يمكن للتقنية نفسها أن تحمل الإذاعة الداخلية لشركة.`,
      ], after: [
        `**يجب أن يُعرف الإعلان دائماً.** صوت قبله، وكلمة على الشاشة، ولا يأتي أبداً في منتصف جملة. يسامح المستمع إعلاناً واضحاً. ولا يسامح من ضلّله. وقبل فتح المدفوعات داخل تطبيق، اقرأ ما تقوله [الصفحات الرسمية للمتاجر والخدمات عن الجزائر](${L.stores}).`,
      ] },
      { heading: 'حين يتعطّل البث', body: [
        `يحدث ذلك ذات صباح، وفي الاستوديو شخص واحد. ومن الأفضل أن يكون الجواب قد كُتب في يوم هادئ.`,
        `هذه ستة حوادث للمثال. ولكل منها: ما يُسمع، وما يفعله النظام وحده، وما يقرّره شخص، وما يحفظه السجل. **اختر ما يتعطّل.**`,
      ], visual: 'antenne', after: [
        `خذ «بث يعمل بلا صوت». هذا أصعب حادث على الملاحظة: كل الأضواء خضراء، ولا أحد يسمع شيئاً. كاشف الصمت يعدّ الثواني، ثم يشغّل الصوت الاحتياطي. ومن دونه تعرف الخبر من رسالة مستمع.`,
        `خذ «تسجيل يجب سحبه». يحذفه التطبيق والموقع والخلاصة. لكن نسخة نُزّلت من قبل تبقى على هاتف، وقد تطلب المنصات الأخرى إجراءً خاصاً بها. قل ذلك لمن قدّم الطلب. ولا تعده بحذف كامل.`,
        `**أجرِ هذا التمرين مرتين في السنة.** انزع السلك، يوم أحد في ساعة هادئة، وانظر هل يقول الجدول الحقيقة.`,
      ] },
      { heading: 'الأشرطة القديمة وقرص الممر', body: [
        `لدى بعض الإذاعات سنوات من الأصوات في خزانة. ولن يعيد أحد تسجيلها.`,
      ], preOrdered: [
        `**انسخ أولاً ما يتلف.** الأشرطة قبل الملفات.`,
        `**احتفظ بالأصل من دون مساس.** تُنظَّف نسخة. وبعد عشر سنوات تنطلق أداة أفضل من الصوت الأول.`,
        `**قاعدة واحدة لأسماء الملفات:** السنة، ثم الشهر، ثم اليوم، ثم الحصة، ثم الرقم. «2004-11-16_debat_032».`,
        `**بطاقة ولو ناقصة.** «صوت خشن، نحو سنة 2004، يتحدث عن جسر.» هذا قابل للبحث منذ الآن.`,
        `**ثلاث نسخ في مكانين،** واستعادة جُرّبت فعلاً. [كيف تُجرَّب](${L.backup}).`,
        `**اسأل قبل أن تنشر.** تكلم شخص في إذاعة ذات مساء قبل عشرين سنة. لكنه لم يوافق على الإنترنت كلها.`,
      ], after: [
        `ابدأ بعشرين تسجيلاً يختارها شخص يتذكر. **ذاكرة هذا الشخص هي أول أرشيف ينبغي تسجيله.** ثم يأتي النص الكامل، فيجعل البقية قابلة للبحث.`,
      ] },
      { heading: 'الذكاء الاصطناعي في الاستوديو: نافع وتحت السيطرة', body: [
        `يحسن المهام الطويلة. ولا ينبغي أن يأخذ مكان أحد. أولاً، ما يمكنه تحضيره.`,
      ], preOrdered: [
        `**تفريغ الكلام نصاً،** ثم يصحّح شخص الأسماء والأماكن والأرقام. وللموضوع [صفحته](${L.transcription}).`,
        `**اقتراح فصول وملخص.** والفريق يختار ويحذف ويعيد الكتابة.`,
        `**تنظيف ضجيج الخلفية،** على نسخة، والأصل إلى جانبها.`,
        `**البحث في الأرشيف.** «أين تحدثنا عن السدّ؟» يعطي الجواب الحلقة والدقيقة، ثم تستمع أنت.`,
      ], after: [
        `وما لا ينبغي أن يفعله:`,
      ], ordered: [
        `**تقليد صوت** من دون موافقة مكتوبة من صاحبه. ولو للمزاح، ولو لشارة.`,
        `**اختراع اقتباس.** ملخص ينسب إلى الضيف جملة لم يقلها خطأ جسيم، وهو يحمل اسمك.`,
        `**الإجابة كأنه المذيع.** إذا كانت آلة تردّ على الرسائل، فلتقل ذلك منذ الكلمة الأولى.`,
        `**الخروج بتسجيلاتك.** يمكن أن يعمل [ذكاء اصطناعي خاص](${L.llm}) على خوادمك أو في أوروبا. انظر [أنظمتنا للذكاء الاصطناعي](${L.ai}).`,
      ] },
      { heading: 'الدارجة والعربية والأمازيغية والفرنسية', body: [
        `على الهواء قد تبدأ الجملة بلغة وتنتهي بأخرى. هذه هي الحياة، وهي صعبة على الآلة.`,
      ], list: [
        `**قِس بأصواتك أنت.** عشر دقائق بالدارجة، وعشر بالعربية، وعشر بالأمازيغية، وعشر بالفرنسية. ثم عُدّ الكلمات الخاطئة، والأسماء خصوصاً. ولا يعوّض أي وعد هذه التجربة.`,
        `**كل حلقة تذكر لغتها.** ويكون الفرز باللغة كما يكون بالحصة.`,
        `**يمكن أن يوجد العنوان مرتين،** بالعربية وبالفرنسية. والحصة واحدة.`,
        `**الأمازيغية:** اسأل جمهورك أي كتابة يقرأ، ثم تحقق من أن التطبيق يعرضها جيداً على هاتف قديم.`,
        `**التفريغ الآلي لا يوجد في كل مكان.** تذكر صفحة Apple المقروءة اليوم [إحدى عشرة لغة](${L.transcripts})، منها الفرنسية والإنجليزية؛ والعربية غير واردة في القائمة. وتنصح في هذه الحالة بوضع رابط إلى النص في ملاحظات الحلقة.`,
        `**الشاشة من اليمين إلى اليسار.** شريط التشغيل، والساعات، وعنوان فرنسي في الوسط: [هذه مواضع تُختبر](${L.bilingue}).`,
      ], after: [
        `**لا تُلزم أحداً باختيار لغة واحدة عند الدخول.** فالشخص نفسه يسمع الأخبار بالعربية والرياضة بالدارجة.`,
      ] },
      { heading: 'التراخيص قبل أول عرض سعر', body: [
        `فتح إذاعة أو خدمة سمعية بصرية، وبثّ الموسيقى، وتركيب جهاز إرسال: لهذه الأنشطة قواعد في الجزائر. نحن شركة برمجيات، ولا نلخّص أياً منها. هذه فقط الأسئلة التي تحملها إلى الجهة المختصة وإلى مختص.`,
      ], preOrdered: [
        `**هل مشروعي إذاعة، أم إذاعة على الإنترنت، أم بودكاست، أم صوت داخلي لشركتي؟** قد يغيّر الجواب كل ما بعده.`,
        `**ما الذي يجب الحصول عليه، ومن يطلبه؟** شخص، أم جمعية، أم شركة؟`,
        `**هل يمكنني بثّ الموسيقى؟** مباشرةً، وفي إعادة الاستماع، وللتنزيل.`,
        `**من المسؤول عمّا يقال،** بما في ذلك ما يقوله مستمع على الهاتف؟`,
        `**ماذا يجب أن أحفظ، وكم من الوقت؟**`,
        `**هل يمكن أن تكون خوادمي في بلد آخر؟** وماذا عن المستمعين؟`,
      ], after: [
        `**اطرح هذه الأسئلة قبل البناء.** واطلب جواباً مكتوباً، وضعه مع دفتر الشروط. البرنامج يُصحَّح. أما بثّ فُتح في الوقت الخطأ، فتصحيحه أصعب بكثير.`,
      ] },
      { heading: 'جمع البودكاست الجزائري في تطبيق واحد', body: [
        `«بودكاست الجزائر»: الفكرة جميلة، والصعوبة ليست تقنية. تحتاج إلى أصوات، وإلى موافقة أصحابها.`,
      ], list: [
        `**الموافقة أولاً.** قراءة خلاصة علنية سهلة. لكنها لا تقول لك إن صاحبها يريد أن يكون عندك. اكتب إليه ببساطة.`,
        `**اقرأ الخلاصة ولا تنسخ الصوت.** عندئذ يُحسب الاستماع عند صاحبه، والحلقة المسحوبة تختفي عندك أيضاً.`,
        `**ثلاثون برنامجاً مختاراً.** مع جملة عن كل واحد، كتبها من استمع إليه.`,
        `**برنامج يمكن المطالبة به.** يثبت صاحبه أنه له، ثم يصحّح بطاقته ووسومه.`,
        `**مداخل من الحياة اليومية.** «عشرون دقيقة»، «للطريق»، «لطفل»، «بالأمازيغية».`,
        `**قاعدة سحب في جملة واحدة،** مع عنوان وشخص يجيب.`,
      ], after: [
        `قصص الأطفال والدروس الصوتية تتبع الطريق نفسه، بسؤال إضافي: من يتابع سلسلة، وأين توقف؟ وإذا كان مشروعك يقدّم تمارين وشهادة، فهو أقرب إلى [منصة تكوين](${L.formation}). **وفي كل الحالات، ابدأ بعشرين صاحب برنامج يقولون نعم. والبرمجة تأتي بعد ذلك.**`,
      ] },
      { heading: 'خدمة جاهزة، أم مضبوطة، أم على المقاس', body: [
        `ثلاثة أجوبة صادقة، من الأبسط إلى الأطول.`,
      ], preOrdered: [
        `**خدمة جاهزة تكفي** لصوت واحد، وخلاصة، وقليل من البث المباشر. تحقق من أربع نقاط: عنوان الخلاصة ملكك أو يمكن إعادة توجيهه، والملفات الأصلية تُصدَّر، والعربية تظهر جيداً، والعقد يقول ما يحدث حين تغادر.`,
        `**خدمة مضبوطة باسمك** تناسب إذاعة صغيرة: ألوانك، وشبكتك، وأيقونتك. واسأل باسم من يوجد الحساب في متاجر التطبيقات. فإن لم يكن باسمك، فلن يتبعك مستمعوك بسهولة.`,
        `**أداة على المقاس تستحق النقاش** حين يجب أن يتبادل البث المباشر والأرشيف والحقوق والأعضاء المعلومات؛ وحين تكون لمجموعة عدة إذاعات؛ وحين يتلقى كل متجر إعلانه الخاص؛ أو حين يجب ألا تغادر تسجيلاتك خوادمك.`,
      ], after: [
        `ويمكن المزج أيضاً: استضافة موجودة للصوت، وتطبيقك الخاص فوقها. **اكتب أولاً حركاتك العشر الأكثر تكراراً، ثم جرّبها على خدمة موجودة مدة أسبوعين.** وما ينقص في النهاية يصبح قائمتك. وعن التطبيق نفسه، انظر [ما نقوم به على الهاتف](${L.mobile}).`,
      ] },
      { heading: 'التجربة: ترامواي وجيب وسلك', body: [
        `الصوت يُختبر بالأذن، في الخارج، بسماعات رديئة.`,
      ], preOrdered: [
        `**الترامواي.** رحلة كاملة، ومتعاملان، وهاتفان. يُسجَّل كل انقطاع وما قاله التطبيق عنه.`,
        `**ساعة في الجيب والشاشة مقفلة.** هل ما زال الصوت موجوداً؟ وكم استُهلك من البطارية؟`,
        `**مكالمة في الوسط.** الرد، ثم الكلام، ثم الإنهاء. ماذا يحدث؟`,
        `**توقف مؤقت طويل.** قد يوقف أندرويد خدمة تطبيق بقي متوقفاً أكثر من عشر دقائق. ويجب أن يجد المستمع موضعه رغم ذلك.`,
        `**بلوتوث.** سيارة، وسماعة رأس، ومكبّر صغير في البيت، وانقطاع كل واحد منها.`,
        `**500 مستمع في محاكاة.** يصلون خلال دقيقتين، كما في بداية مباراة. ننظر إلى الخادم، ونستمع في الوقت نفسه.`,
        `**سلك الاستوديو منزوعاً.** كم ثانية قبل الصوت الاحتياطي؟ وعند العودة؟`,
        `**اسم الضيف.** يبحث عنه شخص لم يشارك في إعداد الحصة، مع خطأ إملائي.`,
      ], after: [
        `**تنجح التجربة حين يسمع الشخص الحصة وينسى التطبيق.** اكتب كل مفاجأة في جملة واحدة، ثم أعد التجربة بعد التصحيح.`,
      ] },
      { heading: 'متى لا ينبغي البناء', body: [
        `هذه الحالات التي ننصح فيها بالانتظار، أو بحل أبسط.`,
      ], list: [
        `**ليست لديك بعد عشر حلقات.** سجّلها. عندئذ تعرف ما الذي تبنيه.`,
        `**لن يعتني أحد بشبكة البرامج.** بث فارغ على الساعة 10:00 يُلاحظ أكثر من بث غير موجود.`,
        `**التراخيص والحقوق لم تُسوَّ.** ابدأ من هناك.`,
        `**ملفاتك بلا عنوان ولا تاريخ.** رتّبها أولاً. لا يتطلب ذلك إلا جدولاً وبعض القهوة.`,
        `**جمهورك راضٍ في مكان آخر.** إذا كانت الخلاصة والصفحة تكفيان، فاحتفظ بهما.`,
        `**الميزانية تغطي البناء، لا السنة التي تليه.** الخوادم، وتحديثات الهواتف، وشخص للبث: كل هذا يعود كل شهر.`,
      ], after: [
        `**شيء تفعله هذا الأسبوع من دون أي برنامج:** خذ آخر عشر حصص لك، وأعطِ كل واحدة عنواناً وتاريخاً وملخصاً من ثلاثة أسطر وأسماء المتحدثين. ستكون لديك جرّة صغيرة.`,
      ] },
      { heading: 'خمس عشرة كلمة لقراءة عرض سعر', body: [
        `للمسؤول عن الإعلام الآلي، ولك أنت يوم الاجتماع.`,
      ], list: [
        `**Encoder، المرمّز.** ما يحوّل صوت الاستوديو إلى بيانات. اسأل ماذا يحدث إذا أعاد التشغيل.`,
        `**Mount point.** على خادم Icecast، هو عنوان صوت يُبثّ. وقد يكون للإذاعة عدة عناوين، واحد لكل معدل.`,
        `**HLS segment.** جزء صغير من الصوت، تُنزَّل الأجزاء واحداً بعد آخر.`,
        `**Adaptive bitrate.** يغيّر المشغّل المعدل بحسب الشبكة.`,
        `**CDN.** خوادم وسيطة تحتفظ بنسخ. اسأل ماذا يحدث لحلقة سُحبت.`,
        `**Buffer، الاحتياطي.** الصوت المحفوظ مسبقاً. اسأل عن قيمته، وعن التأخر الذي يضيفه.`,
        `**Codec: Opus وAAC وMP3.** طريقة ضغط الصوت. اسأل أيها تقرؤه أقدم هواتفك.`,
        `**Loudness normalisation.** مستوى الصوت المسموع نفسه من حلقة إلى أخرى.`,
        `**RSS enclosure.** سطر الخلاصة الذي يعطي عنوان ملف الصوت وحجمه ونوعه.`,
        `**GUID.** معرّف الحلقة، يُثبَّت مرة واحدة ولا يتغير.`,
        `**Foreground service.** على أندرويد، ما يسمح بالتشغيل والشاشة مطفأة.`,
        `**Audio focus.** القاعدة التي تقرّر من يتكلم حين يريد تطبيقان الصوت.`,
        `**Media session.** ما يربط مشغّلك بالشاشة المقفلة وسماعة الرأس والسيارة.`,
        `**DAI.** إعلانات تُدرج لحظة الاستماع. اختيارية، ولا تُضاف إلا لاحقاً.`,
        `**Silence detector، كاشف الصمت.** ما يُنبّه حين يسكت البث.`,
      ] },
      { heading: 'البناء خطوة بخطوة، مع دليل', body: [
        `إنشاء تطبيق راديو يمرّ بثماني خطوات. لا مدة هنا: في كل خطوة شيء يمكنك سماعه.`,
      ], preOrdered: [
        `**الموافقات والحقوق.** الدليل: الأجوبة المكتوبة داخل ملف.`,
        `**شبكة البرامج والأسماء.** الدليل: أسبوع حقيقي يديره الفريق في جدول بسيط.`,
        `**الصوت من الاستوديو إلى الخادم،** مسجّلاً في الطرفين. الدليل: سلك منزوع، والحصة كاملة رغم ذلك.`,
        `**التطبيق بزر واحد: البث المباشر.** الدليل: ساعة في الجيب والشاشة مقفلة.`,
        `**الجرّة.** التقطيع والبطاقات وإعادة الاستماع. الدليل: شخص يعثر على ضيف هذا الصباح.`,
        `**الخلاصة.** الدليل: الحلقة نفسها في تطبيقك وفي تطبيق آخر.`,
        `**التنزيل والتذكيرات وأصوات المستمعين.** الدليل: رحلة من دون شبكة، ورسالة صوتية مرّت على الهواء بموافقة صاحبها.`,
        `**الفتح لمئة شخص،** ثم للجميع. الدليل: سجل شهر كامل، يراجعه شخصان.`,
      ], after: [
        `السيارة والأعضاء والإعلانات تأتي بعد ذلك. **يصل زر البث المباشر رابعاً، والجرّة خلفه مباشرة: من دونها ليس لديك إلا جهاز راديو إضافي.**`,
      ] },
      { heading: 'مشروعك في صفحة واحدة', body: [
        `انسخها، وأجب عن كل نقطة في سطر، وأرسل الورقة نفسها إلى كل شركة.`,
      ], preOrdered: [
        `**من أنت،** ولمن تتكلم.`,
        `**بث مباشر، إعادة استماع، بودكاست:** أيها، وأيها أولاً.`,
        `**يوم واحد من شبكة البرامج،** كما هو فعلاً.`,
        `**من يغيّر الشبكة،** ومن يعوّضه.`,
        `**الاستوديو:** ما الموجود فيه الآن.`,
        `**الأرشيف:** كم ساعة، وبأي شكل.`,
        `**الموسيقى والأصوات:** المسموح به، وما بقي طلبه.`,
        `**اللغات،** على الشاشة وعلى الهواء.`,
        `**أين يُستمع إليك:** مدينة، أو طريق، أو خارج البلاد.`,
        `**التأخر المقبول** عن البث المباشر، حصة بحصة.`,
        `**كم شخصاً في اللحظة نفسها،** في يوم عادي ويوم المباراة.`,
        `**الحوادث الستة،** ومن يجيب ليلاً.`,
        `**لمن تعود ملكية** الشيفرة والحسابات وعنوان الخلاصة.`,
      ], after: [
        `تُكتب النسخة الطويلة مع [دفتر الشروط](${L.cahier}). وللموازنة بين أداة موجودة وأداة على المقاس، انظر [كيف تقرّر](${L.choisir}).`,
      ] },
      { heading: 'أفضل الشركات لإنشاء تطبيق راديو في الجزائر', body: [
        `لا ترتّب هذه الصفحة أحداً. ولنكن واضحين: **لم نتحقق من أي هذه الشركات سبق أن بنت تطبيق راديو.** هذه قوائم بمصادرها، بحسب ما تبحث عنه.`,
      ], list: [
        `**تطبيق لمستمعيك:** [شركات تطوير التطبيقات](${L.apps})، و[قائمة تطبيقات الهاتف، شركة بشركة](${L.mobiles}).`,
        `**أداة تربط الاستوديو والأرشيف والحقوق:** [تطوير البرمجيات على المقاس](${L.sm}).`,
        `**هوية صوتية، واسم، وإطلاق:** وكالات الاتصال [في الجزائر العاصمة](${L.comalger}) و[في وهران](${L.comoran}).`,
        `**مؤسسة إعلامية تعمل معها:** [الجرائد الجزائرية على الإنترنت](${L.journaux}).`,
        `**نموذج أولي مع شخص واحد:** [منصات العمل الحر](${L.free}).`,
      ], after: [
        `ثم سبعة أسئلة للجميع، ولنا أيضاً. **اطلب جواباً يُسمع.**`,
      ], ordered: [
        `**«أقفلوا هذا الهاتف، وضعوه في الجيب، ولنكمل الاجتماع. هل ما زال يشتغل؟»**`,
        `**«اقطعوا الشبكة عشرين ثانية. ماذا نسمع، وماذا تقول الشاشة؟»**`,
        `**«انزعوا المصدر. كم من الوقت قبل الصوت الاحتياطي؟»**`,
        `**«أرونا كيف تصبح الحصة حلقة، من البداية إلى النهاية.»**`,
        `**«لمن تعود ملكية عنوان الخلاصة وحسابات المتاجر؟»**`,
        `**«كم تزن الساعة، وكم سيكلّف إرسال الصوت حين يتضاعف الجمهور؟»**`,
        `**«سنغادر بعد سنة. أرونا تصدير الأصوات والبطاقات.»**`,
      ] },
      { heading: 'Symloop: ما الذي نقدّمه لإذاعتك', body: [
        `Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. تبني برمجيات على المقاس، وتطبيقات iOS وأندرويد، ومنصات ويب، وأنظمة SaaS، وأنظمة ذكاء اصطناعي، منها ذكاء اصطناعي خاص، على خوادم العميل أو في أوروبا. **البرنامج والصوت واختيار المواضيع تبقى مهنتك. ومهنتنا هي الطريق بين الاستوديو والأذن.**`,
        `أربع نقاط تعرفها قبل أن تكتب إلينا.`,
      ], list: [
        `**نطاق عمل مكتوب قبل البدء.** لشبكة البرامج والحوادث الستة والتأخر المقبول مكانها فيه. وإذا كانت نقطة تهمّك، فاطلب كتابتها.`,
        `**عرض كل أسبوعين.** تعال بسماعاتك وبأقدم هاتف لديك.`,
        `**الشيفرة والحسابات باسم العميل.** ومن أراد قاعدة أخرى، فليطلب كتابتها في نطاق العمل.`,
        `**تقييم 5.0 على Clutch،** يُقرأ في مصدره.`,
      ], after: [
        `انظر [تطوير البرمجيات](${L.soft})، ثم [اكتب إلينا](${L.contact}) ومعك ثلاثة أشياء: يوم من شبكة برامجك، وحصة تحبها، واسم الملف الذي تحمله اليوم. **اسم الملف هذا نقطة انطلاق جيدة.**`,
      ] },
      { heading: 'اثنا عشر سؤالاً عن تطبيق الراديو', faq: [
        { q: 'كيف أنشئ تطبيق راديو؟', a: `سوِّ أولاً مسألة التراخيص والحقوق. ثم أدر شبكة برامج حقيقية بضعة أسابيع. واربط الاستوديو بخادم، ثم ابنِ تطبيقاً بزر واحد، هو البث المباشر، يصمد ساعة والشاشة مقفلة. ثم أضف إعادة الاستماع والخلاصة والتنزيل. ولكل خطوة دليل يُسمع.` },
        { q: 'إذاعة على الإنترنت أم بودكاست: بماذا أبدأ؟', a: `ببضع حلقات، إذا كنت تبدأ من الصفر. فالبودكاست ينتظر حين لا يتفرّغ أحد. أما الإذاعة على الإنترنت فتحتاج إلى برنامج كل يوم وإلى من يتحمل مسؤوليته. وستنفع الحلقات الجاهزة بعد ذلك في ملء شبكة البرامج.` },
        { q: 'هل أحتاج إلى تطبيق لإنشاء بودكاست؟', a: `لا. يكفي للبداية ميكروفون، واستضافة فيها خلاصة RSS، وصفحة بسيطة. ويصبح التطبيق مفيداً مع بث مباشر، أو عدة برامج، أو أعضاء، أو استماع من دون شبكة، أو إشعارات خاصة بك.` },
        { q: 'كم تستهلك ساعة من الراديو من البيانات؟', a: `يتوقف ذلك على المعدل. عند 64 كيلوبت في الثانية تزن الساعة 28.8 ميغابايت؛ وعند 128 تزن 57.6 ميغابايت؛ وعند 24 تزن 10.8 ميغابايت. هذا حساب حقيقي للصوت وحده. وتضيف الشبكة قليلاً حوله، وتضاف إليه صور الشاشة.` },
        { q: 'هل يعمل التطبيق والشاشة مقفلة؟', a: `نعم، إذا بُني لذلك. على آيفون يجب تفعيل التشغيل في الخلفية؛ وعلى أندرويد يوضع المشغّل في خدمة منفصلة عن الشاشة. اطلب تجربة ساعة كاملة، والهاتف مقفل داخل الجيب.` },
        { q: 'هل يمكن الاستماع من دون شبكة؟', a: `الحلقات نعم، بعد تنزيلها. أما البث المباشر فلا: لا يستطيع التطبيق إلا إخفاء الانقطاعات الأقصر من احتياطيّه. وفي رحلة المثال، يترك احتياطي من 15 ثانية أربعة انقطاعات مسموعة من ثمانية.` },
        { q: 'كم مستمعاً في الوقت نفسه؟', a: `يتوقف العدد على الخادم والخوادم الوسيطة والمعدل. عند 64 كيلوبت في الثانية يطلب 500 شخص 32 ميغابت في الثانية للصوت وحده. والخوادم الوسيطة تجنّبك خروج كل شيء من الاستوديو. واطلب محاكاة وصول جمهور كبير قبل يومك المهم.` },
        { q: 'هل يمكن أن يعمل في السيارة؟', a: `عبر بلوتوث، مثل أي صوت آخر من الهاتف. وللحصول على شاشة مخصصة، تطلب Google استيفاء متطلبات تصميم قبل إدراج التطبيق في Android Auto، وتطلب Apple تقديم طلب إذن CarPlay. ولا تستطيع أي شركة أن تقرّر مكانهما.` },
        { q: 'هل يمكنني بثّ أي أغنية؟', a: `لا، ليس من دون تحقق. فالبث المباشر وإعادة الاستماع والتنزيل قد تخضع لحقوق مختلفة. اسأل الهيئة التي تدير الحقوق واسأل مختصاً، ثم سجّل الجواب لكل مقطوعة.` },
        { q: 'هل يمكن أن تكون حلقاتي أيضاً على منصات أخرى؟', a: `نعم. الخلاصة نفسها تغذّي تطبيقك وموقعك والمنصات التي تسجّلها فيها. واحتفظ بعنوان الخلاصة تحت اسم نطاقك، لكي تغيّر الاستضافة من دون أن تخسر مشتركيك.` },
        { q: 'هل يستطيع الذكاء الاصطناعي كتابة نص الحلقات؟', a: `يستطيع تفريغ الكلام واقتراح ملخص وفصول. ويصحّح شخص الأسماء والأرقام والاقتباسات قبل النشر. وقِس جودته بتسجيلاتك أنت، بالدارجة والعربية والأمازيغية والفرنسية.` },
        { q: 'على ماذا تتوقف الميزانية؟', a: `على البث المباشر، وإعادة الاستماع، والأرشيف الذي يُستعاد، واللغات، والسيارة، والأعضاء، وعدد المستمعين، والحوادث التي تُغطّى ليلاً. اطلب نطاق عمل مكتوباً: فمن دونه لا يمكن مقارنة رقمين.` },
      ] },
    ],
    pullQuotes: [
      { after: 5, text: 'البث المباشر موعد. وإعادة الاستماع ذاكرة.' },
      { after: 11, text: 'تسجيل بلا عنوان ولا تاريخ ولا ملخص لا يجده من يبحث.' },
      { after: 19, text: 'القياس ليس تجسساً.' },
    ],
    cta: { eyebrow: 'الساقية تمرّ، والجرّة تحفظ', title: 'هل يجد الناس حصة هذا الصباح؟', body: 'اطلب من شخص أن يبحث عن اسم آخر ضيف لك، ثم قل لنا ما الذي يظهر. Symloop، شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. نطاق عمل مكتوب قبل البدء، وعرض كل أسبوعين، والشيفرة والحسابات باسمك.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: '/blog/creer-une-plateforme-de-streaming-algerie-2027-application-video-vod-chaine-tv-en-ligne-abonnes/', kind: 'الفيديو', name: 'إنشاء منصة بث' },
      { href: L.journal, kind: 'إعلام', name: 'إنشاء جريدة إلكترونية وغرفة تحريرها' },
      { href: L.transcription, kind: 'ذكاء اصطناعي', name: 'تحويل الصوت إلى نص، بالعربية وبالدارجة' },
      { href: L.formation, kind: 'دروس', name: 'إنشاء منصة تكوين على الإنترنت' },
      { href: L.horsligne, kind: 'من دون شبكة', name: 'تطبيق يعمل من دون شبكة' },
      { href: L.notifs, kind: 'إشعارات', name: 'أي قناة لأي رسالة' },
      { href: L.webapp, kind: 'هاتف', name: 'من موقع الويب إلى التطبيق' },
    ] },
  },
};

const KEYWORDS = "application radio, application radio Algérie, application web radio, créer une web radio, créer une application radio, application podcast, créer un podcast, web radio Algérie, radio en ligne Algérie, podcast Algérie, radio app, how to create a radio app, create an online radio station, radio app development, create a podcast app, podcast app, تطبيق راديو, إنشاء إذاعة على الإنترنت, تطبيق بودكاست, إنشاء بودكاست, بودكاست الجزائر";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}

export async function getStaticProps({ locale }) {
  return { props: { ...(await serverSideTranslations(locale, ['common'])) } };
}
