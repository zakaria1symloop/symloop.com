import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/logiciel-gestion-evenement-algerie-2027-inscriptions-badges-check-in-salon-congres-conference.mjs';

const SLUG = 'logiciel-gestion-evenement-algerie-2027-inscriptions-badges-check-in-salon-congres-conference';
const FIGURES = ['plateau', 'boites', 'comptoir', 'portes', 'etiquette'];
const DATE = '2026-12-25';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  surMesure: '/developpement-logiciel-sur-mesure-algerie/',
  saasList: '/developpement-saas-algerie/',
  webList: '/agences-web-algerie/',
  mobileList: '/entreprises-developpement-application-mobile-algerie/',
  evenements: '/evenements-tech-algerie/',
  reservation: '/sites-reservation-en-ligne-algerie/',
  billetterie: '/blog/creer-plateforme-billetterie-en-ligne-algerie-2027-billet-qr-porte-paiement/',
  file: '/blog/systeme-de-gestion-de-file-d-attente-algerie-2027-tickets-appel-au-guichet-temps-d-attente-file-virtuelle-par-telephone-nombre-de-guichets/',
  association: '/blog/site-web-pour-association-algerie-2027-adherents-cotisations-evenements-logiciel-de-gestion/',
  formation: '/blog/logiciel-centre-de-formation-algerie-2027-inscriptions-sessions-presences-paiements-attestations/',
  creneau: '/blog/meme-creneau-reserve-deux-fois-reservation-en-ligne-application-algerie-2027-creneaux-verrou-tenue-acompte-liste-d-attente-rappels/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  notifications: '/blog/notifications-application-algerie-2027-push-sms-whatsapp-boite-in-app-quel-canal-pour-quel-message-pourquoi-elles-n-arrivent-pas-cout-par-envoi/',
  bilingue: '/blog/application-en-arabe-et-en-francais-algerie-2027-droite-a-gauche-chiffres-dates-polices-traductions-darija-ce-qu-on-construit/',
  otp: '/blog/connexion-otp-sms-whatsapp-application-algerie-2027-numero-de-telephone-code-cout-par-envoi-fraude-passkeys/',
  unclient: '/blog/un-seul-client-pas-trois-fichier-client-unique-application-algerie-2027-comptoir-whatsapp-boutique-telephone-comme-cle-fusion/',
  roles: '/blog/roles-droits-journal-d-audit-application-algerie-2027-qui-voit-quoi-qui-modifie-quoi-qui-a-change-ce-prix-acces-par-agence-approbations/',
  vote: '/blog/application-de-vote-en-ligne-algerie-2027-creer-plateforme-vote-sondage-entreprise-association/',
  multi: '/blog/construire-saas-multi-tenant-algerie-2027-isolation-clients-base-partagee-rls-plans-abonnement-mises-a-jour/',
  heberger: '/blog/heberger-application-algerie-ou-europe-2027-ou-mettre-serveurs-et-donnees-latence-paiement-sauvegardes-reprise-montage-mixte/',
  tableau: '/blog/tableau-de-bord-temps-reel-gerant-algerie-2027-evenements-agregats-fraicheur-une-definition-par-chiffre-alertes-whatsapp/',
  cahier: '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/',
  traiteur: '/blog/logiciel-traiteur-algerie-2027-devis-par-convive-fiches-techniques-bons-de-production-acomptes/',
  mariages: '/blog/creer-equivalent-mariages-net-algerie-2027-salle-des-fetes-reservation-depuis-la-france-acompte-dates/',
  // public pages, read on 25 December 2026
  privacy: 'https://www.w3.org/TR/privacy-principles/',
  icu: 'https://unicode-org.github.io/icu/userguide/transforms/general/',
  wcag: 'https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html',
  offline: 'https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Offline_and_background_operation',
  ical: 'https://www.rfc-editor.org/rfc/rfc5545',
  itip: 'https://www.rfc-editor.org/rfc/rfc5546',
  qr: 'https://www.qrcode.com/en/about/error_correction.html',
  owasp: 'https://cheatsheetseries.owasp.org/cheatsheets/Insecure_Direct_Object_Reference_Prevention_Cheat_Sheet.html',
};

const CONTENT = {
  fr: {
    kind: 'Congrès, salons, conférences, séminaires · Algérie · 2027',
    title: 'Logiciel gestion événement en Algérie (2027) : inscriptions, badges et check-in, parce qu’inscrit ne veut pas dire présent',
    dek: 'Vous comptez les inscriptions. Un événement a pourtant quatre nombres : les inscrits, les attendus, les entrés, et ceux qui sont là maintenant. Une salle à moitié vide, une personne invitée que l’on ne trouve pas, 612 téléphones qui sonnent pour rien : chaque ennui du jour confond deux de ces nombres. Voici comment les tenir séparés, de l’invitation au lendemain.',
    publishedAt: 'Décembre 2026', readTime: '30 min de lecture', author: 'Symloop', about: ['Logiciel gestion événement', 'Logiciel gestion événementiel', 'Logiciel événementiel', 'Plateforme gestion événement', 'Plateforme inscription événement', 'Logiciel inscription événement', 'Badge événement', 'Check-in événement', 'Application événement', 'Gestion d’événement en Algérie'],
    intro: [
      `**Un logiciel de gestion d’événement sert à une chose : savoir, à chaque instant, qui est inscrit, qui est attendu, qui est entré et qui est encore là.** Si vous avez tapé « logiciel gestion événement », vous cherchez sans doute à sortir d’un tableau qui circule entre quatre personnes, avec une version par téléphone.`,
      `Vous êtes une agence qui organise des conférences, des lancements et des séminaires pour ses clients. Ou une entreprise, un ordre, une société savante qui tient son congrès chaque année. Ou vous montez un salon, avec des visiteurs, des exposants et des stands. Ou une association qui prépare une journée de formation. Ou vous voulez construire un logiciel événementiel et le vendre aux organisateurs. Cette page est pour vous.`,
      `**Pour une seule réunion de quarante personnes, un formulaire en ligne gratuit et une liste imprimée suffisent.** Gardez votre argent. La suite concerne plusieurs centaines de personnes, plusieurs salles, ou un événement qui revient. Une précision avant d’avancer : combien de personnes une salle a le droit de recevoir, quelles autorisations demander, peut-on filmer les participants, peut-on leur écrire ensuite, ce sont des questions de droit ou de sécurité. Faites-y répondre par écrit, par l’autorité concernée, par le lieu ou par un avocat ou une avocate. Tous les exemples chiffrés sont construits. Les pages citées ont été lues en décembre 2026.`,
    ],
    sections: [
      { heading: '8 h 50, la première personne n’est pas sur la liste', body: [
        `Soixante badges attendent sur la nappe, triés de A à Z. C’est beau. On y a passé la soirée. La porte s’ouvre dans dix minutes, et quelqu’un est déjà là.`,
        `« Bonjour. Yacine Ben Ali. » On cherche à B. Puis à A. Puis à Y, on ne sait jamais. Rien. Derrière, trois personnes arrivent, puis neuf. Quelqu’un propose d’écrire le nom au stylo. **« Vous n’êtes pas sur la liste. »** Il y est pourtant. Un collègue l’a inscrit au téléphone, un mardi, sous « BENALI Yassine ».`,
      ], after: [
        `À 9 h 05, la file touche la porte vitrée. Personne n’a fait de faute. La liste contenait la bonne personne, et la table ne pouvait pas le savoir. Scène inventée, mais demandez à votre équipe d’accueil si elle lui rappelle quelque chose.`,
      ] },
      { heading: 'Une caissette n’est pas un gâteau', body: [
        `Pensez au plateau que l’on prépare pour une réception. La veille au soir, on pose les caissettes en papier plissé, une par personne inscrite. On peut les compter : c’est net, c’est rassurant. **La caissette est l’inscription. Le gâteau, c’est la personne qui vient.** Les gâteaux ne se comptent qu’à la porte.`,
        `Quatre nombres, donc, et chacun dit autre chose.`,
      ], list: [
        `**Les inscrits.** Des gens qui ont dit oui un jour, depuis leur téléphone, entre deux messages.`,
        `**Les attendus.** Ce que vos événements passés vous permettent d’espérer. Une estimation, jamais une promesse.`,
        `**Les entrés.** Les personnes différentes qui ont passé la porte depuis ce matin.`,
        `**Les présents, maintenant.** Entrés, moins sortis. Ce nombre bouge à chaque minute.`,
      ], after: [
        `Confondez les deux premiers, et une salle reste à moitié vide alors que l’on a refusé du monde la veille. Confondez les deux derniers, et personne ne sait dire combien de gens sont dans le bâtiment à midi. **Un bon outil affiche les quatre, chacun avec son nom.** Et il ne gronde pas les personnes absentes. Un enfant malade, un train, un chef qui appelle : on s’inscrit de bonne foi, puis la vie passe.`,
      ] },
      { heading: 'Que voulez-vous pouvoir dire le lendemain ?', body: [
        `Avant d’ouvrir les inscriptions, écrivez la phrase que vous aimeriez prononcer après. Une seule. Elle décide de tout le reste.`,
      ], list: [
        `**« Deux cents médecins de famille ont suivi l’atelier du matin. »** Alors il faut le métier, et un comptage à la porte de l’atelier.`,
        `**« Chaque exposant est reparti avec ses contacts. »** Alors il faut un code sur le badge, et l’accord du visiteur.`,
        `**« Nos adhérents de l’Est sont venus. »** Alors il faut la wilaya. Pas l’adresse.`,
        `**« Tout le monde a reçu son attestation avant la fin de la semaine. »** Alors le nom doit être écrit comme la personne l’écrit, elle.`,
      ], after: [
        `Votre phrase est « c’était très réussi » ? Cherchez encore. On ne peut rien compter avec celle-là.`,
      ] },
      { heading: 'Chaque question du formulaire doit gagner sa place', body: [
        `Un formulaire d’inscription grossit tout seul. Le service commercial ajoute une ligne, la communication deux, quelqu’un demande la date de naissance « au cas où ». Une question de plus, c’est une occasion de plus de fermer la page.`,
      ], preOrdered: [
        `**À quoi sert la réponse, et qui la lira ?** Pas de nom en face, pas de question.`,
        `**Peut-on la demander plus tard ?** Le repas se demande dix jours avant, à ceux qui viennent.`,
        `**Peut-on la déduire ?** Une invitation nominative connaît déjà la société.`,
        `**La question est-elle comprise sans explication ?** « Fonction » ou « profil », les gens hésitent.`,
      ], after: [
        `Pour un congrès simple, essayez avec six champs : prénom, nom, société, téléphone ou adresse électronique, atelier choisi, besoin particulier pour accéder au lieu. Le W3C, qui publie les standards du web, a écrit la même idée dans ses [principes de protection de la vie privée](${L.privacy}) : limiter les données transférées à ce qui est nécessaire aux objectifs des personnes, ou conforme à leurs souhaits. Un petit détail change beaucoup de choses à l’accueil : **demandez à chacun d’écrire son nom lui-même, une fois en lettres latines, une fois en arabe s’il le souhaite.** Le jour J, vous chercherez dans les deux.`,
      ] },
      { heading: 'De « je m’inscris » à « je suis là » : sept états', body: [
        `Une inscription n’est pas une ligne qui existe ou n’existe pas. Elle vit. Une plateforme d’inscription pour événement devrait savoir, pour chaque personne, où elle en est et depuis quand.`,
      ], list: [
        `**Invitée.** Elle a reçu un lien personnel. Elle n’a rien dit.`,
        `**Inscrite.** Elle a répondu. Elle reçoit un message de confirmation tout de suite, avec un code et de quoi annuler.`,
        `**À valider.** L’organisateur veut regarder : un congrès réservé à une profession, une table limitée. Il répond oui ou non, vite, avec une phrase polie prête.`,
        `**En attente.** Plus de place. La personne le sait, connaît la règle, et peut sortir de la file quand elle veut.`,
        `**Confirmée.** Elle vient de redire qu’elle vient.`,
        `**Annulée.** Un seul geste, sans mot de passe, sans raison à donner. La place redevient libre aussitôt.`,
        `**Entrée.** Constatée à la porte, avec l’heure.`,
      ], after: [
        `Gardez chaque passage d’un état à l’autre. « Je m’étais désinscrite » et « non, vous étiez en attente » se règlent alors en regardant une ligne. **Et la dernière place ne doit pas partir deux fois**, même quand deux personnes appuient en même temps : c’est un problème connu, avec sa solution, expliqué dans [le même créneau réservé deux fois](${L.creneau}). Si l’entrée est payante, votre page est une autre : [créer une plateforme de billetterie](${L.billetterie}).`,
      ] },
      { heading: 'Trois cents sièges : combien de oui accepter ?', body: [
        `Voici le premier piège, et il a l’air d’une politesse. La salle a 300 sièges. À la trois centième inscription, on ferme. Le lendemain, il y a des trous partout, et quarante personnes que l’on a refusées regardent les photos.`,
        `Prenons un exemple construit. Aux événements précédents de cet organisateur, trois inscrits sur quatre sont venus : 75 %. Vos événements ont un autre taux, et il se mesure, il ne se devine pas. **Faites glisser. Regardez les caissettes vides s’éloigner vers le bord, et les gâteaux déborder.**`,
      ], visual: 'plateau', after: [
        `Avec 300 inscriptions, on attend 225 personnes : 75 sièges restent vides. Avec 360, il en reste 30, et le risque de voir arriver plus de 300 personnes est de 0,005 %. Avec 380, 285 personnes attendues, 15,1 sièges vides en moyenne, 3,1 % de risque. À 400, on joue à pile ou face : 48,1 %. À 420, on dépasse presque à coup sûr : 94,7 %.`,
        `**Ce calcul a des limites, et elles comptent plus que ses décimales.** Il suppose que chacun décide seul. Or une société vient à dix, un car arrive plein ou n’arrive pas : la vraie dispersion est plus large. Un orateur célèbre, la pluie, une semaine d’examens changent le taux. Prenez donc une marge, et notez ce qui s’est passé.`,
        `Et surtout, **un siège n’est pas une autorisation.** Le nombre de personnes que le lieu a le droit de recevoir est une limite d’une autre nature. On ne la dépasse jamais, même d’une personne, même pour un ministre. Prévoyez une deuxième salle avec un écran, ou un refus poli envoyé avant que les gens ne prennent la route. Un refus à la porte coûte une journée à quelqu’un.`,
      ] },
      { heading: 'Le bouton « Je ne viens pas »', body: [
        `Personne n’aime écrire pour dire qu’il ne viendra pas. Alors on n’écrit pas. Retirez la gêne : un bouton, un merci, terminé.`,
        `Exemple construit, deux jours avant. 300 places prises, 40 personnes en attente. Un message part : « Venez-vous toujours ? » avec deux boutons. 46 personnes répondent non. **Les 40 en attente sont appelées dans l’ordre, et il reste 46 − 40 = 6 places.** Sans le bouton, ces 46 sièges auraient été vides, et 40 personnes seraient restées chez elles.`,
      ], list: [
        `**Un rappel qui sert à quelque chose.** L’heure, l’entrée exacte, où se garer, le code. Pas « plus que trois jours ! ».`,
        `**Peu de messages.** Un à l’inscription, un quelques jours avant, un la veille au soir. Au-delà, le bouton « ne plus recevoir » devient très tentant.`,
        `**La place libérée a une heure limite.** La personne appelée répond avant ce soir, sinon la suivante.`,
        `**Le canal que la personne a choisi.** Le téléphone se tait, l’adresse électronique dort : les défauts de chaque canal sont dans [les notifications d’une application](${L.notifications}).`,
      ], after: [
        `Une annulation reçue à temps est un cadeau. Remerciez-la comme tel, et la prochaine invitation sera la bienvenue.`,
      ] },
      { heading: 'Le programme n’habite qu’à une seule adresse', body: [
        `Le programme existe en affiche, en PDF, sur le site, dans l’agenda des gens, sur la feuille scotchée à la porte de la salle 2. Cinq programmes. Le jour où l’un change, il y en a quatre faux.`,
      ], list: [
        `**Une seule source.** On modifie une session une fois. La page web, l’application, l’écran de la salle, le badge et l’agenda la lisent.`,
        `**Des places par atelier,** pas seulement pour la journée. L’atelier de 11 heures a ses propres caissettes.`,
        `**Les chevauchements refusés avec douceur :** « Ces deux ateliers sont à la même heure, lequel gardez-vous ? »`,
        `**Une salle connaît sa taille.** On ne déplace pas 84 personnes dans un bureau de vingt chaises. L’outil le dit avant.`,
        `**Les intervenants ont leur coin :** heure de passage, photo, texte de présentation, diapositives déposées à l’avance, besoin de micro. Une case rouge reste rouge tant que le fichier manque, et la bonne personne reçoit la relance.`,
        `**Les documents portent une version.** « Présentation finale 3 corrigée » n’est pas un nom, c’est un appel à l’aide.`,
      ], after: [
        `Le repas a sa propre logique, avec ses quantités et ses délais ; voyez [le logiciel de traiteur](${L.traiteur}). Et si votre métier est de louer la salle elle-même, c’est [la réservation de salles de fêtes](${L.mariages}) qu’il vous faut.`,
      ] },
      { heading: '« Yacine Ben Ali, société C »', body: [
        `Revenons à la table de 8 h 50. Un nom algérien s’écrit de plusieurs façons, toutes justes. Yacine, Yassine, Yasin, ياسين. Ben Ali, Benali, BENALI, بن علي. La machine, elle, compare des lettres.`,
        `Voici 24 inscriptions inventées, en lettres latines et arabes. La personne devant vous dit « Yacine Ben Ali, société C ». Les recherches ci-dessous sont vraiment exécutées sur cette petite liste. **Changez la façon de chercher, et comptez les boîtes qui s’ouvrent.**`,
      ], visual: 'boites', after: [
        `**Orthographe exacte : 0 ligne.** On renvoie la bonne personne. **Sans majuscules, accents, espaces, tirets ni ordre : 1 ligne, et c’est le piège.** Ben Ali Yacine, oui, mais de la société F. Un badge tendu trop vite, et deux personnes ont un problème au lieu d’une. **Orthographes voisines : 4 lignes,** dont la bonne, une en arabe, et une Benalia qui n’avait rien demandé. **Le code de l’invitation : 1 ligne, la bonne.**`,
        `Personne n’est obligé de réinventer ces règles. Le projet Unicode tient à jour ICU, une bibliothèque libre : sa [documentation sur les transformations](${L.icu}) montre comment retirer les accents, et compte l’arabe parmi les écritures qu’elle sait faire passer en lettres latines. Il reste à l’ajuster aux noms d’ici, avec une vraie liste.`,
        `Trois règles pour la personne assise à la table. Plusieurs lignes ? **Demander la société, jamais lire la liste à voix haute :** qui vient, et avec qui, ne regarde pas la file. Zéro ligne ? Chercher autrement avant de dire non. Et le même visiteur inscrit deux fois, une fois par lui, une fois par son assistante, se fusionne avant le jour J : voyez [un seul client, pas trois](${L.unclient}).`,
      ] },
      { heading: 'La table d’accueil, dans le calme', body: [
        `Un accueil réussi ne se remarque pas. Quelques secondes, un sourire, un badge. Tout le reste se prépare.`,
      ], list: [
        `**Vraiment introuvable ? On inscrit sur place.** Prénom, nom, société, téléphone. Quatre champs, pas onze. Une règle écrite dit quand c’est oui tout de suite, et quand c’est une personne responsable qui décide, à l’écart de la file.`,
        `**Une société arrive à douze.** Une seule personne donne le nom, on ouvre le groupe, on coche les présents. Les deux absents restent des caissettes vides, ils ne deviennent pas « entrés » par gentillesse.`,
        `**L’invitée d’honneur ne devrait pas attendre, et les autres ne devraient pas le voir.** Une notification discrète à la personne qui l’accueille suffit. Pas de tapis rouge au milieu de la file.`,
        `**Une porte par rôle.** Exposants par le quai, intervenants par la salle de préparation, visiteurs par le hall. Le badge ouvre ce qu’il doit ouvrir, et l’écran dit pourquoi il refuse : « cet atelier est complet », pas « erreur ».`,
        `**De gros boutons.** On touche l’écran debout, vite, parfois avec une tablette dans une main. La règle [2.5.8 du W3C](${L.wcag}) demande des cibles d’au moins 24 pixels CSS sur 24, avec des exceptions. Pour un accueil, visez bien plus grand.`,
      ], after: [
        `Combien de tables faut-il ouvrir, et pourquoi la file gonfle d’un coup ? C’est un calcul à part, dans [la gestion de file d’attente](${L.file}).`,
      ] },
      { heading: 'Deux tables, un réseau qui tombe', body: [
        `Un sous-sol d’hôtel. Quatre cents téléphones sur la même antenne. La liste est « dans le cloud », et le cloud ne répond plus.`,
        `La parade est ancienne : la liste doit déjà être sur la tablette. Les navigateurs savent le faire, la documentation de MDN décrit [le fonctionnement hors ligne d’une application web](${L.offline}) grâce à un programme de fond, le service worker. On cherche, on fait entrer, on note l’heure. Tout part quand le réseau revient. Les détails sont dans [une application qui marche hors ligne](${L.horsligne}).`,
      ], after: [
        `Il y a une chose que personne ne peut vous vendre. **Si deux tables sont coupées l’une de l’autre, aucune ne peut savoir qu’un code vient de passer à l’autre.** Ce n’est pas un défaut du logiciel, c’est de la logique. Alors on choisit d’avance : un petit réseau local entre les tables, sans internet, et le doublon est arrêté tout de suite ; ou une moitié de la liste par table ; ou l’on accepte, et l’outil montre au retour du réseau les codes vus deux fois. Pour un congrès gratuit, la troisième voie suffit peut-être. Écrivez votre choix.`,
      ] },
      { heading: '10 h 40 : l’atelier de 11 heures change', body: [
        `Le projecteur de la salle 1 vient de mourir. L’atelier A commence dans vingt minutes. Quelqu’un ouvre le groupe de messagerie et écrit à tout le monde. 612 téléphones sonnent. Dans l’amphithéâtre, l’oratrice s’arrête.`,
        `Exemple construit : 612 personnes inscrites, dont 84 à cet atelier. **Quatre choses peuvent arriver à 10 h 40. Choisissez, et regardez qui est vraiment concerné.**`,
      ], visual: 'comptoir', after: [
        `**Autre salle :** 84 personnes à prévenir. Un message à tous en dérange 612 − 84 = 528 pour rien. **Quarante minutes de retard :** 84 encore, mais 23 d’entre elles ont l’atelier D à 12 h 15, et les deux se chevauchent désormais. Elles doivent choisir, et il faut le leur dire. **Annulé :** il reste 31 places dans les autres ateliers de la même heure. 84 − 31 = 53 personnes sans rien. Celles-là d’abord. **Toute la journée décalée d’une heure :** cette fois, 612 personnes sont concernées, et le message à tous est le bon.`,
        `**Le changement se fait une seule fois, dans le programme.** Le message aux 84, l’écran devant la salle 1, l’application, l’agenda : tout en découle. Si quelqu’un doit penser à cinq endroits, il en oubliera un, et ce sera la porte. Avant l’envoi, l’outil affiche « 84 personnes vont recevoir ceci » et attend un oui.`,
      ] },
      { heading: 'Le rendez-vous qui se corrige tout seul dans l’agenda', body: [
        `« J’ai noté 11 heures, moi. » La personne a raison : son agenda dit 11 heures. Il a reçu le premier rendez-vous et n’a jamais entendu parler du second.`,
        `Il existe une manière standard de régler cela. La [RFC 5545](${L.ical}), qui décrit le format des agendas, donne à chaque événement un identifiant unique et un numéro de révision, augmenté à chaque changement important. La [RFC 5546](${L.itip}) dit comment s’en servir : même identifiant, numéro plus grand, et le rendez-vous est déplacé au lieu d’être doublé. Un message d’annulation est prévu aussi.`,
      ], after: [
        `En clair : **une mise à jour doit remplacer, pas s’ajouter.** Les agendas ne réagissent pas tous de la même façon, et certaines personnes ne se servent pas du leur. Essayez avec les trois ou quatre agendas de vos participants avant l’événement, et gardez le message. L’agenda aide, il ne remplace pas la voix.`,
      ] },
      { heading: 'Midi, et quelqu’un demande : combien sont-ils dedans ?', body: [
        `Le traiteur veut savoir. Le directeur du lieu aussi. Vous regardez l’écran : 390. Est-ce le nombre de personnes venues ? Le nombre de passages ? Le nombre de gens dans le hall ? Ce sont trois questions différentes, et dès l’après-midi elles auront trois réponses différentes.`,
        `Un salon d’un jour, construit pour l’exemple, compté aux portes de 9 h à 17 h. **Avancez dans la journée, et regardez le troisième plateau se vider.**`,
      ], visual: 'portes', after: [
        `À midi, 390 passages à l’entrée et 50 sorties : 340 personnes à l’intérieur. À 14 h, 484 passages mais 422 personnes différentes, car 12 puis 50 personnes sont revenues de déjeuner : 484 − 62 = 422. Il en reste 297 dedans. À 17 h, 552 passages, 490 personnes différentes, et 552 − 552 = 0 dans le hall.`,
        `**Si les sorties ne sont pas comptées, l’écran annonce 552 personnes dans une salle vide.** À la presse, donnez les personnes différentes, 490. Au traiteur, les présents. Aux exposants, les deux, avec leurs noms.`,
        `Un compteur aide. Il se trompe aussi : une porte de service, un code lu deux fois, un groupe qui sort en riant. **Il ne remplace jamais les règles de sécurité du lieu ni les personnes qui en ont la charge.** Pour afficher ces chiffres en direct sans les confondre, voyez [le tableau de bord](${L.tableau}).`,
      ] },
      { heading: 'Le badge : ce que l’on ajoute, le nom le paie', body: [
        `À quoi sert un badge ? À ce qu’une personne que vous n’avez jamais vue puisse vous dire bonjour par votre nom. Voilà. Le reste est en plus, et le reste prend de la place.`,
        `Notre exemple construit suit une règle simple. Le badge mesure 120 × 72 mm, avec 56 mm de hauteur à partager. Chaque ligne prend ses millimètres : 7 pour la société, 8 pour le rôle, 18 pour le code, 9 pour les ateliers, 6 pour le téléphone. Le nom garde ce qui reste, sur deux lignes. Sous 7 mm de lettres, nous le déclarons trop petit. **Ajoutez, retirez, et regardez le nom.**`,
      ], visual: 'etiquette', after: [
        `Le nom seul a des lettres de 17,5 mm. Avec la société, le rôle et le code, 7,2 mm : cela tient. Ajoutez les ateliers, 4,4 mm. Ajoutez tout, 2,5 mm, et l’on se penche sur la poitrine des gens pour les saluer.`,
        `**Le numéro de téléphone n’a rien à faire sur le papier.** N’importe qui peut le lire, ou le photographier en souriant. Mettez-le derrière le code, et donnez-le quand la personne est d’accord. Quant au code, il ne contient qu’une référence tirée au hasard, K7Q4MD par exemple. Ni nom, ni téléphone, ni société. Un badge oublié dans un taxi ne raconte alors rien.`,
        `Un code QR supporte d’être un peu abîmé. Denso Wave, son inventeur, explique qu’il existe [quatre niveaux de correction d’erreurs](${L.qr}) pour retrouver les données d’un code sale ou endommagé ; plus le niveau est élevé, plus le code grandit. Imprimez, froissez, posez un gobelet de café dessus, puis scannez. C’est le test.`,
      ] },
      { heading: 'Imprimer la veille, ou quand la personne arrive ?', body: [
        `Les deux se défendent. Le tri de A à Z, lui, vous a déjà coûté une soirée.`,
      ], list: [
        `**La veille,** pour les intervenants, l’équipe et les exposants. Vous les connaissez, ils viendront. Mais chaque absent laisse un badge orphelin, et chaque faute de frappe attend sur la nappe.`,
        `**À l’arrivée,** pour les visiteurs. On scanne, l’étiquette sort, la caissette reçoit son gâteau. Le nom peut être corrigé devant la personne. Il faut une imprimante de rechange, des rouleaux, et un essai avec un nom très long et un nom en arabe.`,
        `**Sans code ? Ce n’est pas une faute.** Téléphone déchargé, message effacé, invitation transmise à un collègue. On cherche par nom et société. Si l’accès est sensible, on envoie un code à usage unique sur le téléphone inscrit : le mécanisme et ses ratés sont dans [la connexion par code](${L.otp}).`,
        `**« Je viens à la place de… »** Prévoyez la phrase. Remplacer une personne par une autre est un geste prévu, avec une trace, pas un bricolage au stylo.`,
      ] },
      { heading: 'Un badge que chacun peut lire, un lieu où chacun peut entrer', body: [
        `Arabe, français, anglais : la même salle, le même badge. Tout imprimer en trois langues prendrait la place du nom. Alors on choisit.`,
      ], list: [
        `**Le nom dans l’écriture préférée de la personne,** en grand. L’autre écriture dessous, plus petite, si les gens en ont besoin pour se parler.`,
        `**Le rôle en un mot et une forme.** Une bande, un rond, un carré. La couleur seule ne parle pas à tout le monde.`,
        `**Le programme dans chaque langue,** avec la langue parlée dans la salle, et l’interprétation s’il y en a une.`,
        `**Le besoin d’accès, demandé une fois, lu par quelqu’un.** Fauteuil roulant, place au premier rang pour lire sur les lèvres, chaise pour attendre. Une case que personne ne lit est pire que pas de case.`,
        `**Une page d’inscription utilisable au clavier et avec un lecteur d’écran,** de droite à gauche en arabe jusque dans les boutons.`,
      ], after: [
        `Le sens de lecture, les chiffres, les polices et les phrases mélangées sont traités dans [une application en arabe et en français](${L.bilingue}).`,
      ] },
      { heading: 'L’exposant repart avec sa liste, jamais avec celle du voisin', body: [
        `Un exposant ne vient pas pour votre logo. Il vient pour parler à des gens et les retrouver dimanche. Aujourd’hui, il repart avec un bol de cartes de visite et une écriture illisible au dos.`,
      ], list: [
        `**Un plan des stands qui répond.** On touche le stand 14 : qui, quoi, libre ou réservé. L’exposant choisit, le voisin concurrent est signalé, le plan de la page web change en même temps.`,
        `**Leurs propres badges.** Chaque exposant inscrit son équipe, dans la limite prévue. Vous ne tapez plus rien, et le remplaçant du dernier jour se règle sans vous.`,
        `**Le visiteur laisse son contact en laissant scanner son code.** Un écran montre ce qui part : nom, société, téléphone. La personne dit oui, ou non. Tendre son badge n’est pas signer un chèque en blanc.`,
        `**Une note de dix mots sur place.** « Veut voir la machine en mars. » C’est elle qui vaut cher.`,
        `**Le soir, chacun exporte sa liste.** La sienne, et seulement la sienne. Un exposant qui voit une ligne d’un autre, et c’est votre salon qui perd sa réputation.`,
      ], after: [
        `Ce que l’exposant a le droit de faire de ces contacts, et combien de temps, se demande à un avocat ou une avocate. Écrivez la réponse dans le règlement du salon, avant de vendre le premier stand.`,
      ] },
      { heading: 'Dans la salle et derrière l’écran, deux plateaux', body: [
        `« Nous étions huit cents. » Trois cents dans la salle, cinq cents connexions en ligne, dont une partie a duré quarante secondes. Ce sont deux nombres, et l’addition n’est pas honnête.`,
      ], list: [
        `**Un lien personnel par personne à distance.** Sinon vous comptez des navigateurs.`,
        `**Compter la présence dans le temps.** Connectée au début, au milieu, à la fin. Un onglet ouvert n’écoute pas.`,
        `**Une voix pour les questions à distance.** Une personne dans la salle les lit au micro. Sans elle, l’événement en ligne est une télévision.`,
        `**Une salle pleine peut proposer l’écran.** Passer de « en attente » à « à distance » en un geste sauve quelques journées.`,
      ], after: [
        `Une assemblée où l’on vote demande d’autres garanties, sur la liste des votants et le secret : voyez [l’application de vote en ligne](${L.vote}).`,
      ] },
      { heading: 'Le lendemain matin, sans retaper une ligne', body: [
        `La salle est vide, il reste du thé froid et une pile de feuilles d’émargement. Quelqu’un va-t-il les recopier ? **La bonne réponse est : il n’y a rien à recopier.**`,
      ], preOrdered: [
        `**L’attestation part seule,** pour les personnes entrées, avec le nom tel qu’elles l’ont écrit, et un code pour la vérifier. Une personne inscrite mais absente ne la reçoit pas.`,
        `**Les présentations,** celles que l’on a le droit de partager. Demandez aux intervenants avant, pas après.`,
        `**Trois questions, pas trente.** Qu’est-ce qui vous a servi ? Qu’est-ce qui vous a manqué ? Reviendriez-vous ?`,
        `**Inscrits contre venus,** par atelier, par canal d’invitation, par jour. Voilà votre taux, le vrai, pour l’an prochain. Il remplace nos 75 %.`,
        `**Une page de décisions.** Ce que l’on garde, ce que l’on arrête, écrit pendant que l’on a encore mal aux pieds.`,
      ], after: [
        `Pour des sessions qui se répètent, avec des présences et des dossiers, regardez plutôt [le logiciel de centre de formation](${L.formation}). Pour une association avec ses adhérents et ses cotisations, [le site d’association](${L.association}).`,
      ] },
      { heading: 'L’agence aux douze clients', body: [
        `Lundi un lancement, jeudi un congrès, samedi un séminaire. Douze clients, douze tableaux, et une seule personne qui sait lequel est à jour.`,
      ], list: [
        `**Chaque client ne voit que son événement.** Ses inscrits, ses chiffres, son logo. Jamais le nom du voisin, même dans une liste déroulante.`,
        `**Un événement modèle, copié.** Les étapes, les messages, le badge, les questions. On copie, on change la date et le lieu, on relit. On ne retape pas, et les inscrits de l’an dernier ne sont pas copiés par accident.`,
        `**Le client valide dans l’outil :** le texte de l’invitation, la liste, le programme. Avec une date et un nom, la phrase « je n’avais pas dit cela » disparaît.`,
        `**Des intérimaires pour un jour.** Leur accès s’ouvre le matin, montre la table d’accueil, et se ferme le soir.`,
        `**À la fin, le client part avec ses données,** dans un fichier qu’il sait ouvrir.`,
      ], after: [
        `Vous voulez vendre cette plateforme à d’autres organisateurs ? La séparation entre clients devient alors le cœur du projet : [construire un SaaS où chacun reste chez soi](${L.multi}). Pour savoir qui voit quoi et garder une trace, voyez [les rôles et le journal](${L.roles}).`,
      ] },
      { heading: 'L’IA range les questions. Elle ne garde pas la porte', body: [
        `Elle peut vous rendre des heures. À condition de rester à la cuisine.`,
      ], list: [
        `**Elle propose un résumé du programme** en trois langues. L’intervenant relit le sien.`,
        `**Elle regroupe les questions du public.** Quarante questions, neuf sujets, et l’animateur ou l’animatrice choisit.`,
        `**Elle rédige un brouillon de message** pour les 84 personnes de l’atelier A. Une personne lit, corrige, envoie.`,
        `**Elle signale des inscriptions qui se ressemblent.** Quelqu’un décide si « Benali Y. » et « Ben Ali Yacine » sont une ou deux personnes.`,
      ], after: [
        `**Elle ne décide pas qui entre.** Refuser quelqu’un est un acte, avec un responsable et une raison. Et pas de reconnaissance de visages par défaut. C’est une question pour un avocat ou une avocate, avant même le premier essai. Un code et un sourire font très bien le travail.`,
      ] },
      { heading: 'Ce que vous savez des gens, et quand vous l’oubliez', body: [
        `Une liste d’inscrits en dit long. Qui travaille où. Qui s’intéresse à quelle maladie, à quel syndicat, à quel concurrent. Qui a demandé un accès en fauteuil roulant.`,
      ], list: [
        `**Le besoin d’accès et le repas** s’effacent dès que l’événement est fini. Ils n’ont plus aucune utilité.`,
        `**Les passages aux portes** deviennent des totaux par heure. Les noms s’en vont.`,
        `**Le nom et l’attestation** restent tant que l’attestation doit pouvoir être vérifiée.`,
        `**L’accord pour être recontacté** se garde avec sa date et sa phrase exacte. Pas d’accord, pas de message l’an prochain.`,
        `**Les exports** vieillissent dans les téléchargements de six ordinateurs. Comptez-les aussi.`,
      ], after: [
        `Combien de temps exactement ? C’est à décider, par écrit, avec votre conseil. Ensuite l’outil efface tout seul, sauvegardes comprises. L’endroit où ces données dorment est une décision voisine : [serveur en Algérie ou en Europe](${L.heberger}).`,
      ] },
      { heading: 'Le lien qui finit par 1042', body: [
        `Vous recevez votre confirmation. L’adresse finit par « inscription/1042 ». Par curiosité, vous tapez 1043. Et voilà le nom, la société et le téléphone de la personne suivante.`,
        `L’OWASP, une fondation qui publie des guides de sécurité, décrit exactement cela dans sa [fiche sur les références directes](${L.owasp}). Elle recommande de vérifier, à chaque accès, que la personne a le droit de voir l’objet demandé. Un identifiant long et tiré au hasard s’ajoute comme deuxième barrière. Il ne remplace pas la vérification.`,
      ], list: [
        `**La liste complète ne voyage pas par messagerie.** On donne un accès, on ne donne pas un fichier. Un accès se ferme, un fichier reste.`,
        `**Une personne à l’accueil cherche, elle ne télécharge pas.** Deux droits différents.`,
        `**Chaque export est noté :** qui, quand, combien de lignes.`,
        `**La tablette perdue** peut être coupée à distance, et sa copie de la liste est chiffrée.`,
      ] },
      { heading: 'Franchement : ne construisez rien si…', body: [
        `Une page honnête doit pouvoir vous faire repartir les mains vides.`,
      ], list: [
        `**Vous avez un petit événement par an.** Un formulaire, une liste, deux personnes aimables. C’est réglé.`,
        `**Votre événement est classique.** Pour une conférence, des inscriptions et un code à l’entrée, une plateforme existante peut suffire. Essayez-en deux avec vos vrais noms, en arabe et en français, le réseau coupé.`,
        `**Personne ne sait encore qui décide.** Un logiciel qui attend cinq validations attend, lui aussi.`,
        `**L’événement est dans trois semaines.** Prenez l’outil existant le plus simple et formez l’accueil. On construit pour l’édition suivante.`,
        `**Le vrai problème est l’affiche, le sujet ou la date.** Aucun code ne remplit une salle dont le thème n’intéresse personne.`,
      ], after: [
        `Commencez quand même par une chose, sans rien acheter : à la prochaine porte, comptez les entrés, et divisez par les inscrits. Un cahier et un crayon. **Vous aurez votre taux, et c’est la donnée la plus utile de toute cette page.**`,
      ] },
      { heading: 'Utiliser, relier, construire', body: [
        `Trois chemins, et l’on peut passer de l’un à l’autre.`,
      ], list: [
        `**Utiliser** une plateforme de gestion d’événement existante, quand vos règles sont celles de tout le monde. Vérifiez trois choses avant de signer : l’export complet, l’arabe sur le badge, la porte sans réseau.`,
        `**Relier,** quand il manque un morceau. L’inscription existe, mais pas l’écran des salles. La liste des adhérents vit dans un autre logiciel. Un pont bien fait évite un chantier.`,
        `**Construire,** quand l’événement est votre métier, quand vos règles d’accès sont particulières, quand vous gérez beaucoup de clients, ou quand le logiciel est ce que vous allez vendre.`,
      ], after: [
        `Et l’application événement, celle que l’on télécharge ? Pour une journée, une page web qui s’ouvre depuis le code suffit : rien à installer, rien à effacer ensuite. L’application se justifie quand les gens reviennent, plusieurs jours, plusieurs fois par an, avec des échanges entre participants. **L’équipe, elle, mérite un vrai outil sur tablette dès le premier jour.**`,
      ] },
      { heading: 'Quatre nombres à lire le soir même', body: [
        `Pas les « j’aime », pas les vues. Ceux-ci.`,
      ], preOrdered: [
        `**Les noms introuvables à l’accueil,** alors que la personne était bien inscrite. Votre objectif est zéro.`,
        `**Les sièges vides pendant que des gens étaient refusés.** Les deux ensemble, jamais l’un sans l’autre.`,
        `**Le temps entre un changement et la dernière personne prévenue.** Chronomètre en main, au moment du 10 h 40.`,
        `**Les lignes retapées après l’événement.** Le bon nombre est zéro, et il se vérifie en regardant qui soupire dimanche matin.`,
      ] },
      { heading: 'Avancer par preuves, avec la liste de l’an dernier', body: [
        `Ne commencez ni par l’application ni par le tableau de bord. Commencez par la porte.`,
      ], preOrdered: [
        `**La liste de l’an dernier, rejouée.** Une répétition avec la vraie équipe d’accueil, de vrais noms mal écrits, et le réseau coupé exprès au milieu. Preuve : chaque personne de la liste est trouvée, chaque entrée est là quand le réseau revient.`,
        `**L’inscription et ses sept états.** Preuve : la dernière place demandée par deux téléphones au même instant, et un seul oui.`,
        `**La liste d’attente et le bouton « Je ne viens pas ».** Preuve : des annulations d’essai, et les bonnes personnes appelées, dans l’ordre.`,
        `**Le programme à source unique.** Preuve : on change une salle, et l’on va voir l’écran de la porte, l’agenda et le téléphone.`,
        `**Le badge.** Preuve : le nom le plus long de votre liste, un nom arabe, un code froissé.`,
        `**Le compteur.** Preuve : une personne compte à la main à une porte, et l’on compare.`,
        `**L’espace des exposants.** Preuve : deux stands essaient de voir la liste l’un de l’autre, et n’y arrivent pas.`,
        `**Puis un vrai événement, de taille moyenne,** avec la liste imprimée dans une enveloppe, au cas où.`,
      ], after: [
        `Vous pouvez vous arrêter après la première preuve. Elle répond déjà à la question de 8 h 50.`,
      ] },
      { heading: 'La page de votre service informatique', body: [
        `À détacher et à poser sur le bon bureau.`,
      ], list: [
        `**L’inscription est une machine à états, avec son historique.** Chaque passage note qui, quand, d’où. On ajoute, on ne réécrit pas.`,
        `**La place se réserve dans une transaction.** Vérifier puis écrire en deux temps, c’est donner deux fois la même chaise.`,
        `**Un code aléatoire ou signé,** sans donnée personnelle. Aléatoire et vérifié sur le serveur, ou signé pour être reconnu sans réseau. Prévoyez comment en annuler un.`,
        `**Une liste locale et un journal d’entrées,** rejouable sans doublon, réconcilié au retour du réseau. Deux entrées pour un code deviennent un signalement, pas une perte.`,
        `**Une source pour le programme,** des lecteurs partout : page, application, écran, agenda, badge.`,
        `**Une file de messages** pour les envois, avec reprise après échec, et un verrou contre le double envoi.`,
        `**Des noms normalisés :** forme écrite par la personne, forme sans accents ni espaces, clé de sonorité en latin et en arabe. On affiche la première, on cherche dans les trois.`,
        `**Des mises à jour d’agenda** avec un identifiant stable et un numéro de révision qui monte.`,
        `**L’impression des étiquettes** depuis la tablette, essayée avec le modèle exact d’imprimante et une police arabe installée.`,
        `**L’ouverture des inscriptions est votre heure de pointe.** Essayez la charge avant l’annonce, pas pendant.`,
        `**Des exports complets,** lisibles ailleurs, et un journal d’audit que personne ne peut modifier.`,
        `**L’heure du serveur fait foi,** celle de la tablette est notée à côté.`,
      ] },
      { heading: 'Une page à envoyer, la même pour toutes', body: [
        `Remplissez-la en équipe, y compris avec la personne qui tient l’accueil. Surtout avec elle.`,
      ], preOrdered: [
        `**La phrase du lendemain,** celle que vous voulez pouvoir dire.`,
        `**La taille :** combien d’inscrits, combien de salles, combien d’événements par an, combien de clients si vous êtes une agence.`,
        `**Votre taux de présence mesuré,** ou l’aveu que vous ne l’avez pas.`,
        `**Qui valide une inscription,** et quand c’est automatique.`,
        `**Les langues** du site, des messages et du badge.`,
        `**Le lieu :** réseau, prises, nombre de portes, capacité confirmée par écrit.`,
        `**Ce que le badge porte,** et ce qu’il ne porte pas.`,
        `**Les ateliers,** leurs places, et ce qui se passe quand l’un est annulé.`,
        `**Les exposants :** plan, équipes, contacts, export.`,
        `**Ce que l’on garde sur les personnes,** et jusqu’à quand.`,
        `**Les outils déjà là :** fichier des clients, adhérents, comptabilité, messagerie.`,
        `**La première preuve :** notre liste de l’an dernier, notre équipe d’accueil, le réseau coupé.`,
      ], after: [
        `Les réponses vont se ressembler. Pour les départager, voyez [comparer trois devis](${L.cahier}).`,
      ] },
      { heading: 'Les meilleures entreprises pour créer un logiciel de gestion d’événement en Algérie', body: [
        `Cette page ne classe personne. Disons aussi ce que nous ne savons pas : **nous n’avons pas vérifié lesquelles de ces sociétés ont déjà construit un logiciel événementiel.** Voici des listes avec leurs sources, pour savoir à qui envoyer votre page.`,
      ], list: [
        `**Un outil à vous, sur mesure :** le [développement de logiciel sur mesure](${L.surMesure}).`,
        `**Une plateforme à vendre à des organisateurs :** le [développement de SaaS](${L.saasList}).`,
        `**Surtout des pages d’inscription et un site :** les [agences web](${L.webList}).`,
        `**Surtout des tablettes à l’accueil et une application :** le [développement d’applications mobiles](${L.mobileList}).`,
        `**Voir comment d’autres organisent :** les [salons, conférences et hackathons](${L.evenements}).`,
        `**Voir ce qui se réserve déjà en ligne :** les [sites de réservation](${L.reservation}).`,
      ], after: [
        `Puis posez les mêmes sept questions à chacune, la nôtre comprise.`,
      ], ordered: [
        `**« Voici vingt noms de notre liste, dictés à voix haute. Trouvez-les. »** En arabe et en français.`,
        `**« Je coupe le réseau. Faites entrer dix personnes, puis rallumez. »**`,
        `**« Deux tables sont coupées l’une de l’autre, et le même code passe aux deux. Que se passe-t-il ? »** Méfiez-vous de « c’est impossible ».`,
        `**« Changez la salle d’un atelier. Montrez-moi tout ce qui a changé, et qui a été prévenu. »**`,
        `**« Combien de personnes dans la salle, maintenant ? »** Écoutez si l’on vous répond avec un nombre ou avec trois.`,
        `**« Connectez-vous comme l’exposant du stand 14. Que voit-il du stand 15 ? »**`,
        `**« Pour un événement comme le nôtre, qu’est-ce que vous ne construiriez pas ? »**`,
      ] },
      { heading: 'Symloop : venez avec votre liste la plus mal écrite', body: [
        `Symloop est une société de logiciel à Alger et à Sétif, avec plus de 100 projets livrés. Elle construit des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et [des systèmes d’IA](${L.ai}), dont des IA privées, sur les serveurs du client ou en Europe.`,
        `Sa manière de faire tient en quatre lignes.`,
      ], list: [
        `**Un périmètre écrit avant de commencer :** les quatre nombres, les états, les règles de la porte, et ce que l’on ne fera pas.`,
        `**Une démonstration toutes les deux semaines.** Amenez la personne qui tient l’accueil, et laissez-la parler la première.`,
        `**Le code et les comptes au nom du client.** Pour toute autre règle, sur l’effacement des listes par exemple, faites-la écrire dans le périmètre.`,
        `**Une note de 5,0 sur Clutch,** que vous pouvez lire à la source.`,
      ], after: [
        `Regardez [le développement de logiciels](${L.soft}) et [les applications mobiles](${L.mobile}), puis [écrivez-nous](${L.contact}) avec trois nombres de votre dernier événement : les inscrits, les venus, et les personnes que l’accueil n’a pas trouvées. N’envoyez pas la liste elle-même dans le premier message. Et si une feuille imprimée vous suffit, imprimez-la.`,
      ] },
      { heading: 'Ce que l’on se demande avant d’ouvrir les portes', faq: [
        { q: 'Existe-t-il un logiciel de gestion d’événement gratuit ?', a: `Pour une réunion de quarante personnes, un formulaire en ligne gratuit et une liste imprimée font l’affaire. Regardez les limites avant de compter sur une version gratuite plus complète : nombre de personnes, export de votre liste, badge en arabe, accueil sans réseau. Un outil à vous se justifie avec plusieurs centaines de personnes, plusieurs salles ou un événement qui revient.` },
        { q: 'Comment gérer les inscriptions à un événement, étape par étape ?', a: `Écrivez ce que vous voudrez prouver le lendemain. Réduisez le formulaire aux questions qui servent. Ouvrez avec une confirmation immédiate et une annulation en un geste. Tenez une liste d’attente. Deux jours avant, demandez « Venez-vous toujours ? » et appelez les suivants. À la porte, notez les entrées. Le lendemain, comparez les inscrits et les venus.` },
        { q: 'Comment faire un badge avec un code QR ?', a: `Tirez une référence au hasard pour chaque personne, et ne mettez que cela dans le code : aucune donnée personnelle. Imprimez le nom en grand, avec la société et le rôle. Dans notre exemple construit, ces quatre éléments laissent 7,2 mm de hauteur aux lettres du nom. Imprimez un essai, froissez-le, et scannez-le avec la tablette qui servira vraiment.` },
        { q: 'Que faire des personnes inscrites qui ne viennent pas ?', a: `Ne pas leur en vouloir, et les prévoir. Mesurez votre taux de présence, puis acceptez un peu plus d’inscriptions que de sièges, sans jamais dépasser la capacité autorisée. Dans notre exemple à 75 %, 380 inscriptions pour 300 sièges donnent 285 personnes attendues et 3,1 % de risque de dépasser. Ajoutez un bouton « Je ne viens pas » deux jours avant.` },
        { q: 'Le check-in fonctionne-t-il sans internet ?', a: `Oui, si la liste est déjà sur la tablette et si les entrées sont enregistrées dessus avant d’être envoyées. Essayez avec le réseau coupé. Une limite demeure : deux tables coupées l’une de l’autre ne peuvent pas savoir qu’un même code est passé deux fois. Un petit réseau local entre elles règle ce cas, sinon les doublons apparaissent au retour du réseau.` },
        { q: 'Comment retrouver un nom écrit en arabe ou en français ?', a: `Gardez le nom tel que la personne l’écrit, et cherchez dans des formes simplifiées : sans accents, sans espaces, puis par sonorité, en latin et en arabe. Dans notre liste construite de 24 lignes, l’orthographe exacte trouve 0 ligne et la recherche voisine en trouve 4. Demandez alors la société, sans lire les noms à voix haute.` },
        { q: 'Peut-on gérer plusieurs salles et des ateliers à places limitées ?', a: `Oui, à condition que chaque atelier ait ses propres places et sa propre liste, et que le programme soit tenu à un seul endroit. L’outil signale deux ateliers qui se chevauchent, et ne prévient que les personnes concernées par un changement. Dans notre exemple, 84 personnes sur 612 : un message à tous en dérangerait 528 pour rien.` },
        { q: 'Comment donner leurs contacts aux exposants d’un salon ?', a: `Le visiteur laisse scanner son code et accepte à l’écran ce qui est transmis. L’exposant ajoute une note, puis exporte le soir sa propre liste, et aucune autre. Faites confirmer par un avocat ou une avocate ce que l’exposant peut faire de ces contacts, et écrivez-le dans le règlement du salon.` },
        { q: 'Et si l’entrée est payante ?', a: `C’est un autre travail : paiement en ligne, billets, revente, contrôle à la porte. Tout cela est expliqué dans [créer une plateforme de billetterie en Algérie](${L.billetterie}). Les deux se complètent : la billetterie dit qui a payé, la gestion d’événement dit qui est venu, dans quelle salle, et ce qui se passe ensuite.` },
        { q: 'Faut-il une application mobile pour les participants ?', a: `Pour un seul jour, une page web ouverte depuis le code suffit : programme, plan, changements. Rien à installer. Une application événement devient utile quand les gens reviennent, ou restent plusieurs jours et veulent échanger entre eux. L’équipe d’accueil, en revanche, a besoin d’un outil sur tablette qui marche sans réseau.` },
        { q: 'Combien de personnes peut-on accueillir, et quelles autorisations faut-il ?', a: `Cette page n’y répond pas, et un logiciel non plus. La capacité du lieu, les autorisations, le droit de filmer les participants ou de leur écrire ensuite se demandent par écrit : à l’autorité concernée, au lieu, ou à un avocat ou une avocate. Une fois la réponse reçue, inscrivez la limite dans l’outil, pour qu’il refuse de la dépasser.` },
        { q: 'Que préparer avant de contacter une société ?', a: `La liste de votre dernier événement, à garder chez vous pour la première démonstration, avec ses noms mal écrits. Le nombre d’inscrits et de venus. Le programme, avec les places par atelier. La capacité du lieu, confirmée par écrit. Un badge que vous aimez et un que vous n’aimez pas. Et le pire moment de l’an dernier, raconté en trois phrases.` },
      ] },
    ],
    pullQuotes: [
      { after: 1, text: 'La caissette est l’inscription. Le gâteau, c’est la personne qui vient.' },
      { after: 11, text: 'Le changement se fait une seule fois, dans le programme.' },
      { after: 13, text: 'Si les sorties ne sont pas comptées, l’écran annonce 552 personnes dans une salle vide.' },
    ],
    cta: { eyebrow: 'Vos inscrits, vos portes, vos règles', title: 'Combien sont vraiment venus ?', body: 'Écrivez-nous avec trois nombres de votre dernier événement : les inscrits, les venus, et ceux que l’accueil n’a pas trouvés. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: L.billetterie, kind: 'Billets', name: 'Vendre des places : paiement, billet, contrôle' },
      { href: L.file, kind: 'File', name: 'Combien de guichets ouvrir, et quand' },
      { href: L.horsligne, kind: 'Hors ligne', name: 'Continuer quand le réseau tombe' },
      { href: L.unclient, kind: 'Doublons', name: 'Une personne, une fiche, trois orthographes' },
      { href: L.notifications, kind: 'Messages', name: 'Le bon canal pour le bon message' },
      { href: L.vote, kind: 'Assemblée', name: 'Voter en ligne, et accepter le résultat' },
    ] },
  },
  en: {
    kind: 'Congresses, exhibitions, conferences, seminars · Algeria · 2027',
    title: 'Event management software in Algeria (2027): registration, badges and check-in, because registered does not mean present',
    dek: 'You count the registrations. Yet an event has four numbers: the registered, the expected, the entered, and those who are here right now. A half-empty hall, a guest nobody can find on the list, 612 phones ringing for nothing: every trouble of the day confuses two of these numbers. Here is how to keep them apart, from the invitation to the morning after.',
    publishedAt: 'December 2026', readTime: '30 min read', author: 'Symloop', about: ['Event management software', 'Event registration platform', 'Event registration software', 'Event check-in', 'Event badge', 'Event app', 'Conference management software', 'Exhibition management software', 'Event management in Algeria'],
    intro: [
      `**Event management software has one job: knowing, at any moment, who is registered, who is expected, who has entered and who is still here.** If you are looking for it, you probably want to get out of a spreadsheet that travels between four people, with one version per phone.`,
      `You are an agency that runs conferences, launches and seminars for its clients. Or a company, a professional body or a learned society that holds its congress every year. Or you put on an exhibition, with visitors, exhibitors and stands. Or an association preparing a training day. Or you want to build an event registration platform and sell it to organisers. This page is for you.`,
      `**For a single meeting of forty people, a free online form and a printed list are enough.** Keep your money. The rest is about several hundred people, several rooms, or an event that comes back. One point before going on: how many people a hall may receive, which authorisations to ask for, whether participants may be filmed, whether you may write to them afterwards, are questions of law or safety. Have them answered in writing by the authority concerned, by the venue or by a lawyer. All the examples with numbers are constructed. The pages quoted were read in December 2026.`,
    ],
    sections: [
      { heading: '8:50, and the first person is not on the list', body: [
        `Sixty badges are waiting on the tablecloth, sorted from A to Z. It looks lovely. It took an evening. The door opens in ten minutes, and somebody is already there.`,
        `“Good morning. Yacine Ben Ali.” You look under B. Then A. Then Y, you never know. Nothing. Behind, three people arrive, then nine. Somebody offers to write the name with a pen. **“You are not on the list.”** But the name is there. A colleague took it over the phone, one Tuesday, as “BENALI Yassine”.`,
      ], after: [
        `By 9:05 the queue has reached the glass door. Nobody made a mistake. The list held the right person, and the desk had no way of knowing. The scene is invented, but ask your welcome team whether it reminds them of anything.`,
      ] },
      { heading: 'A paper case is not a sweet', body: [
        `Think of the tray you prepare for a reception. The evening before, you lay out the little pleated paper cases, one for each person registered. You can count them: it is neat, it is reassuring. **The paper case is the registration. The sweet is the person who comes.** You only count the sweets at the door.`,
        `So there are four numbers, and each one says something different.`,
      ], list: [
        `**The registered.** People who said yes one day, on their phone, between two messages.`,
        `**The expected.** What your past events allow you to hope for. An estimate, never a promise.`,
        `**The entered.** The different people who have come through the door since this morning.`,
        `**The present, right now.** Entered, minus gone. This number moves every minute.`,
      ], after: [
        `Confuse the first two, and a hall stays half empty although people were refused the day before. Confuse the last two, and nobody can say how many people are in the building at noon. **A good tool shows all four, each with its name.** And it does not scold the people who are absent. A sick child, a train, a manager who calls: people register in good faith, then life happens.`,
      ] },
      { heading: 'What do you want to be able to say the day after?', body: [
        `Before opening registration, write the sentence you would like to say afterwards. Just one. It decides everything else.`,
      ], list: [
        `**“Two hundred family doctors attended the morning workshop.”** Then you need the profession, and a count at the workshop door.`,
        `**“Every exhibitor left with their contacts.”** Then you need a code on the badge, and the visitor’s agreement.`,
        `**“Our members from the east of the country came.”** Then you need the wilaya. Not the address.`,
        `**“Everybody had their certificate before the end of the week.”** Then the name must be written the way the person writes it.`,
      ], after: [
        `Your sentence is “it went really well”? Keep looking. Nothing can be counted with that one.`,
      ] },
      { heading: 'Every question on the form must earn its place', body: [
        `A registration form grows by itself. Sales adds a line, communications adds two, somebody asks for the date of birth “just in case”. One more question is one more chance to close the page.`,
      ], preOrdered: [
        `**What is the answer for, and who will read it?** No name beside it, no question.`,
        `**Can it be asked later?** Ask about the meal ten days before, and only the people who are coming.`,
        `**Can it be worked out?** A personal invitation already knows the company.`,
        `**Is the question understood without an explanation?** “Function” or “profile”, and people hesitate.`,
      ], after: [
        `For a simple congress, try with six fields: first name, surname, company, phone or email, chosen workshop, any need for getting into the venue. The W3C, which publishes the standards of the web, wrote the same idea in its [privacy principles](${L.privacy}): restrict the data transferred to what is necessary for people’s goals, or in line with their wishes. One small detail changes a lot at the desk: **ask everyone to write their own name, once in Latin letters and once in Arabic if they wish.** On the day, you will search in both.`,
      ] },
      { heading: 'From “I’ll register” to “I’m here”: seven states', body: [
        `A registration is not a line that exists or does not. It lives. An event registration platform should know, for each person, where they stand and since when.`,
      ], list: [
        `**Invited.** They received a personal link. They have said nothing.`,
        `**Registered.** They answered. A confirmation reaches them at once, with a code and a way to cancel.`,
        `**To be approved.** The organiser wants to look: a congress reserved for one profession, a small table. The answer is yes or no, quickly, with a polite sentence ready.`,
        `**Waiting.** No places left. The person knows it, knows the rule, and can leave the line whenever they like.`,
        `**Confirmed.** They have just said again that they are coming.`,
        `**Cancelled.** One gesture, no password, no reason to give. The place goes back at once.`,
        `**Entered.** Seen at the door, with the time.`,
      ], after: [
        `Keep every move from one state to another. “I had cancelled” and “no, you were waiting” are then settled by looking at one line. **And the last place must not go twice**, even when two people press at the same moment: it is a known problem with a known solution, explained in [the same slot booked twice](${L.creneau}). If people pay to get in, your page is another one: [building a ticketing platform](${L.billetterie}).`,
      ] },
      { heading: 'Three hundred seats: how many yeses can you accept?', body: [
        `Here is the first trap, and it looks like good manners. The hall has 300 seats. At the three hundredth registration, you close. The next day there are gaps everywhere, and forty people you refused are looking at the photos.`,
        `Take a constructed example. At this organiser’s previous events, three registered people out of four came: 75%. Yours has another rate, and it is measured, not guessed. **Slide. Watch the empty cases move out to the edge, and the sweets spill over.**`,
      ], visual: 'plateau', after: [
        `With 300 registrations you expect 225 people: 75 seats stay empty. With 360, 30 are left, and the risk of more than 300 people arriving is 0.005%. With 380, 285 people expected, 15.1 empty seats on average, a 3.1% risk. At 400 you are tossing a coin: 48.1%. At 420 you go over almost for certain: 94.7%.`,
        `**This calculation has limits, and they matter more than its decimals.** It assumes that each person decides alone. But a company comes as ten, a coach arrives full or not at all: the real spread is wider. A famous speaker, rain, an exam week change the rate. So keep a margin, and write down what happened.`,
        `Above all, **a seat is not an authorisation.** The number of people the venue may receive is a limit of another kind. You never go past it, not by one person, not for a minister. Plan a second room with a screen, or a polite refusal sent before people set off. A refusal at the door costs somebody a day.`,
      ] },
      { heading: 'The “I am not coming” button', body: [
        `Nobody likes writing to say they will not come. So nobody writes. Take away the awkwardness: one button, one thank you, done.`,
        `A constructed example, two days before. 300 places taken, 40 people waiting. A message goes out: “Are you still coming?” with two buttons. 46 people answer no. **The 40 people waiting are called in order, and 46 − 40 = 6 places remain.** Without the button those 46 seats would have been empty, and 40 people would have stayed at home.`,
      ], list: [
        `**A reminder that is useful.** The time, the exact entrance, where to park, the code. Not “only three days to go!”.`,
        `**Few messages.** One on registration, one a few days before, one the evening before. Beyond that, “unsubscribe” becomes very tempting.`,
        `**A freed place has a deadline.** The person called answers by this evening, otherwise the next one is called.`,
        `**The channel the person chose.** The phone is on silent, the email sleeps: the faults of each channel are in [an application’s notifications](${L.notifications}).`,
      ], after: [
        `A cancellation received in time is a gift. Say thank you for it, and the next invitation will be welcome.`,
      ] },
      { heading: 'The programme lives at one address only', body: [
        `The programme exists as a poster, as a PDF, on the site, in people’s calendars, on the sheet taped to the door of room 2. Five programmes. The day one of them changes, four are wrong.`,
      ], list: [
        `**A single source.** A session is changed once. The web page, the app, the room screen, the badge and the calendar read it.`,
        `**Places per workshop,** not only for the day. The 11 o’clock workshop has its own paper cases.`,
        `**Overlaps refused gently:** “These two workshops are at the same time, which one will you keep?”`,
        `**A room knows its size.** You do not move 84 people into an office with twenty chairs. The tool says so first.`,
        `**Speakers have their own corner:** time slot, photo, short biography, slides handed in early, microphone needed. A red box stays red until the file is there, and the right person gets the reminder.`,
        `**Documents carry a version.** “Final presentation 3 corrected” is not a name, it is a cry for help.`,
      ], after: [
        `The meal has its own logic, with quantities and deadlines; see [catering software](${L.traiteur}). And if your trade is renting out the hall itself, what you need is [booking for reception halls](${L.mariages}).`,
      ] },
      { heading: '“Yacine Ben Ali, company C”', body: [
        `Back to the desk at 8:50. An Algerian name is written in several ways, all of them right. Yacine, Yassine, Yasin, ياسين. Ben Ali, Benali, BENALI, بن علي. The machine only compares letters.`,
        `Here are 24 invented registrations, in Latin and Arabic letters. The person in front of you says “Yacine Ben Ali, company C”. The searches below are really run on this small list. **Change the way of searching, and count the boxes that open.**`,
      ], visual: 'boites', after: [
        `**Exact spelling: 0 lines.** The right person is turned away. **Ignoring capitals, accents, spaces, hyphens and order: 1 line, and that is the trap.** Ben Ali Yacine, yes, but from company F. A badge handed over too fast, and two people have a problem instead of one. **Close spellings: 4 lines,** among them the right one, one in Arabic, and a Benalia who had asked for nothing. **The code of the invitation: 1 line, the right one.**`,
        `Nobody has to invent these rules again. The Unicode project maintains ICU, a free library: its [documentation on transforms](${L.icu}) shows how to remove accents, and counts Arabic among the scripts it can turn into Latin letters. What remains is adjusting it to the names of this country, with a real list.`,
        `Three rules for the person sitting at the desk. Several lines? **Ask for the company, never read the list aloud:** who is coming, and with whom, is none of the queue’s business. No line? Search another way before saying no. And the same visitor registered twice, once by themselves and once by an assistant, is merged before the day: see [one customer, not three](${L.unclient}).`,
      ] },
      { heading: 'The welcome desk, without the rush', body: [
        `A good welcome goes unnoticed. A few seconds, a smile, a badge. Everything else is prepared.`,
      ], list: [
        `**Really nowhere to be found? Register them on the spot.** First name, surname, company, phone. Four fields, not eleven. A written rule says when it is yes at once, and when a supervisor decides, away from the queue.`,
        `**A company arrives as twelve.** One person gives the name, you open the group, you tick those who are there. The two who are absent stay empty paper cases; they do not become “entered” out of kindness.`,
        `**The guest of honour should not wait, and the others should not see it.** A discreet notification to the person who greets them is enough. No red carpet through the middle of the queue.`,
        `**One door per role.** Exhibitors by the loading bay, speakers by the green room, visitors by the lobby. The badge opens what it should open, and the screen says why it refuses: “this workshop is full”, not “error”.`,
        `**Big buttons.** The screen is touched standing up, fast, sometimes with the tablet in one hand. [Rule 2.5.8 of the W3C](${L.wcag}) asks for targets of at least 24 by 24 CSS pixels, with exceptions. For a welcome desk, aim much larger.`,
      ], after: [
        `How many desks should open, and why does the queue swell all at once? That is a calculation of its own, in [queue management](${L.file}).`,
      ] },
      { heading: 'Two desks, and the network goes down', body: [
        `A hotel basement. Four hundred phones on the same antenna. The list is “in the cloud”, and the cloud has stopped answering.`,
        `The remedy is an old one: the list must already be on the tablet. Browsers can do it, and the MDN documentation describes [how a web application works offline](${L.offline}) thanks to a background program, the service worker. You search, you let people in, you note the time. Everything leaves when the network returns. The details are in [an application that works offline](${L.horsligne}).`,
      ], after: [
        `There is one thing nobody can sell you. **If two desks are cut off from each other, neither can know that a code has just been used at the other.** That is not a fault in the software, it is logic. So you choose in advance: a small local network between the desks, without internet, and the duplicate is stopped at once; or half of the list per desk; or you accept it, and when the network returns the tool shows the codes seen twice. For a free congress, the third way may be enough. Write down your choice.`,
      ] },
      { heading: '10:40: the 11 o’clock workshop changes', body: [
        `The projector in room 1 has just died. Workshop A starts in twenty minutes. Somebody opens the group chat and writes to everyone. 612 phones ring. In the main hall, the speaker stops.`,
        `A constructed example: 612 people registered, 84 of them for this workshop. **Four things can happen at 10:40. Choose one, and see who is really concerned.**`,
      ], visual: 'comptoir', after: [
        `**Another room:** 84 people to tell. A message to all disturbs 612 − 84 = 528 of them for nothing. **Forty minutes late:** 84 again, but 23 of them have workshop D at 12:15, and the two now overlap. They must choose, and somebody has to tell them so. **Cancelled:** 31 places are left in the other workshops at the same hour. 84 − 31 = 53 people with nothing. Those first. **The whole day one hour later:** this time 612 people are concerned, and the message to all is the right one.`,
        `**The change is made once, in the programme.** The message to the 84, the screen outside room 1, the app, the calendar: everything follows from it. If somebody has to remember five places, they will forget one, and it will be the door. Before sending, the tool shows “84 people will receive this” and waits for a yes.`,
      ] },
      { heading: 'The appointment that corrects itself in the calendar', body: [
        `“But I have it down for 11.” They are right: their calendar says 11. It received the first appointment and never heard of the second.`,
        `There is a standard way to settle this. [RFC 5545](${L.ical}), which describes the calendar format, gives every event a unique identifier and a revision number, raised at each significant change. [RFC 5546](${L.itip}) says how to use them: same identifier, higher number, and the appointment is moved instead of doubled. A cancellation message is provided for too.`,
      ], after: [
        `In plain words: **an update must replace, not add.** Calendars do not all react in the same way, and some people do not use theirs. Try it with the three or four calendars your participants use before the event, and keep the message as well. The calendar helps; it does not replace a voice.`,
      ] },
      { heading: 'Noon, and somebody asks: how many are inside?', body: [
        `The caterer wants to know. So does the venue manager. You look at the screen: 390. Is that the number of people who came? The number of passages? The number of people in the hall? Those are three different questions, and by the afternoon they will have three different answers.`,
        `A one-day exhibition, constructed for the example, counted at the doors from 9 to 17. **Move through the day, and watch the third tray empty.**`,
      ], visual: 'portes', after: [
        `At noon, 390 passages in and 50 out: 340 people inside. At 14:00, 484 passages but 422 different people, because 12 then 50 people came back from lunch: 484 − 62 = 422. Inside, 297 remain. At 17:00, 552 passages, 490 different people, and 552 − 552 = 0 in the hall.`,
        `**If exits are not counted, the screen announces 552 people in an empty hall.** To the press, give the different people, 490. To the caterer, the people present. To the exhibitors, both, with their names.`,
        `A counter helps. It is also wrong at times: a service door, a code read twice, a group leaving in laughter. **It never replaces the venue’s safety rules, nor the people in charge of them.** To show these figures live without confusing them, see [the dashboard](${L.tableau}).`,
      ] },
      { heading: 'The badge: what you add, the name pays for', body: [
        `What is a badge for? So that a person you have never met can greet you by name. That is all. The rest is extra, and extras take up room.`,
        `Our constructed example follows a simple rule. The badge measures 120 × 72 mm, with 56 mm of height to share. Each line takes its millimetres: 7 for the company, 8 for the role, 18 for the code, 9 for the workshops, 6 for the phone. The name keeps what is left, on two lines. Under 7 mm, we call the letters too small. **Add, remove, and watch the name.**`,
      ], visual: 'etiquette', after: [
        `The name alone has letters of 17.5 mm. With the company, the role and the code, 7.2 mm: it holds. Add the workshops, 4.4 mm. Add everything, 2.5 mm, and people bend over each other’s chests to say hello.`,
        `**The phone number has no business on the paper.** Anyone can read it, or photograph it with a smile. Put it behind the code, and hand it over when the person agrees. As for the code, it contains only a reference drawn at random, K7Q4MD for example. No name, no phone, no company. A badge left in a taxi then tells nothing.`,
        `A QR code can stand a little damage. Denso Wave, its inventor, explains that there are [four levels of error correction](${L.qr}) to restore the data of a dirty or damaged code; the higher the level, the bigger the code. Print it, crumple it, stand a coffee cup on it, then scan. That is the test.`,
      ] },
      { heading: 'Print the day before, or when the person arrives?', body: [
        `Both make sense. The sorting from A to Z, though, has already cost you an evening.`,
      ], list: [
        `**The day before,** for speakers, staff and exhibitors. You know them, they will come. But every absent person leaves an orphan badge, and every typing mistake sits waiting on the tablecloth.`,
        `**On arrival,** for visitors. You scan, the label comes out, the paper case receives its sweet. The name can be corrected in front of the person. You need a spare printer, spare rolls, and a trial with a very long name and a name in Arabic.`,
        `**No code? It is not an offence.** A flat battery, a deleted message, an invitation passed to a colleague. Search by name and company. If access is sensitive, send a one-time code to the registered phone: the mechanism and its failures are in [signing in with a code](${L.otp}).`,
        `**“I am here instead of…”** Be ready for that sentence. Replacing one person with another is a planned gesture, with a record, not a repair with a pen.`,
      ] },
      { heading: 'A badge everyone can read, a place everyone can enter', body: [
        `Arabic, French, English: the same hall, the same badge. Printing everything in three languages would take the name’s room. So you choose.`,
      ], list: [
        `**The name in the script the person prefers,** in large letters. The other script below, smaller, if people need it to talk to each other.`,
        `**The role in one word and one shape.** A band, a circle, a square. Colour alone does not speak to everybody.`,
        `**The programme in each language,** with the language spoken in the room, and the interpreting if there is any.`,
        `**Access needs, asked once, read by somebody.** A wheelchair, a front-row seat to read lips, a chair for waiting. A box nobody reads is worse than no box.`,
        `**A registration page that works with a keyboard and a screen reader,** and from right to left in Arabic, down to the buttons.`,
      ], after: [
        `Reading direction, figures, fonts and mixed sentences are dealt with in [an application in Arabic and French](${L.bilingue}).`,
      ] },
      { heading: 'Exhibitors leave with their list, never with their neighbour’s', body: [
        `An exhibitor does not come for your logo. They come to talk to people and find them again on Sunday. Today they go home with a bowl of business cards and illegible notes on the back.`,
      ], list: [
        `**A stand map that answers.** Touch stand 14: who, what, free or taken. The exhibitor chooses, a competitor next door is flagged, and the map on the web page changes at the same time.`,
        `**Their own badges.** Each exhibitor registers their team, within the agreed limit. You type nothing, and the replacement on the last day is settled without you.`,
        `**Visitors leave their contact by letting the stand scan their code.** A screen shows what is being passed on: name, company, phone. The person says yes, or no. Holding out a badge is not signing a blank cheque.`,
        `**A ten-word note on the spot.** “Wants to see the machine in March.” That is the valuable part.`,
        `**In the evening, each one exports their list.** Theirs, and only theirs. Let one exhibitor see one line of another, and your exhibition loses its reputation.`,
      ], after: [
        `What exhibitors may do with these contacts, and for how long, is a question for a lawyer. Write the answer into the rules of the exhibition, before selling the first stand.`,
      ] },
      { heading: 'In the hall and behind the screen: two trays', body: [
        `“There were eight hundred of us.” Three hundred in the hall, five hundred connections online, some of which lasted forty seconds. Those are two numbers, and adding them is not honest.`,
      ], list: [
        `**A personal link for each person at a distance.** Otherwise you are counting browsers.`,
        `**Count presence over time.** Connected at the start, in the middle, at the end. An open tab is not listening.`,
        `**A voice for the questions from afar.** Somebody in the hall reads them into the microphone. Without that person, the online event is television.`,
        `**A full hall can offer the screen.** Moving from “waiting” to “at a distance” in one gesture saves a few journeys.`,
      ], after: [
        `An assembly that votes needs other guarantees, on the list of voters and on secrecy: see [the online voting application](${L.vote}).`,
      ] },
      { heading: 'The morning after, without retyping a line', body: [
        `The hall is empty, there is cold tea and a pile of attendance sheets. Is somebody going to copy them out? **The right answer is: there is nothing to copy.**`,
      ], preOrdered: [
        `**The certificate leaves by itself,** for the people who entered, with the name as they wrote it, and a code to check it. Somebody registered but absent does not receive one.`,
        `**The presentations,** those you are allowed to share. Ask the speakers before, not after.`,
        `**Three questions, not thirty.** What was useful? What was missing? Would you come back?`,
        `**Registered against entered,** by workshop, by invitation channel, by day. There is your rate, the real one, for next year. It replaces our 75%.`,
        `**One page of decisions.** What to keep, what to stop, written while your feet still hurt.`,
      ], after: [
        `For sessions that repeat, with attendance and files, look instead at [training centre software](${L.formation}). For an association with its members and their fees, [the association website](${L.association}).`,
      ] },
      { heading: 'The agency with twelve clients', body: [
        `A launch on Monday, a congress on Thursday, a seminar on Saturday. Twelve clients, twelve spreadsheets, and one person who knows which is up to date.`,
      ], list: [
        `**Each client sees only their own event.** Their registrations, their figures, their logo. Never the neighbour’s name, not even in a drop-down list.`,
        `**A model event, copied.** The steps, the messages, the badge, the questions. You copy, change the date and the place, read it through. You do not retype, and last year’s registrations are not copied by accident.`,
        `**The client approves inside the tool:** the wording of the invitation, the list, the programme. With a date and a name, the sentence “I never said that” disappears.`,
        `**Temporary staff for a day.** Their access opens in the morning, shows the welcome desk, and closes in the evening.`,
        `**At the end the client leaves with their data,** in a file they know how to open.`,
      ], after: [
        `Do you want to sell this platform to other organisers? Keeping clients apart then becomes the heart of the project: [building a SaaS where everyone stays in their own home](${L.multi}). To know who sees what and keep a record, see [roles and the log](${L.roles}).`,
      ] },
      { heading: 'AI sorts the questions. It does not guard the door', body: [
        `It can give you back hours. Provided it stays in the kitchen.`,
      ], list: [
        `**It suggests a programme summary** in three languages. Speakers read theirs through.`,
        `**It groups the audience’s questions.** Forty questions, nine subjects, and the moderator chooses.`,
        `**It drafts a message** for the 84 people of workshop A. A person reads, corrects, sends.`,
        `**It points out registrations that look alike.** Somebody decides whether “Benali Y.” and “Ben Ali Yacine” are one person or two.`,
      ], after: [
        `**It does not decide who gets in.** Refusing somebody is an act, with a person responsible and a reason. And no facial recognition by default. That is a question for a lawyer, before even the first trial. A code and a smile do the job very well.`,
      ] },
      { heading: 'What you know about people, and when you forget it', body: [
        `A list of participants says a lot. Who works where. Who is interested in which illness, which union, which competitor. Who asked for wheelchair access.`,
      ], list: [
        `**Access needs and meals** are erased as soon as the event is over. They have no further use.`,
        `**Passages at the doors** become totals per hour. The names go.`,
        `**The name and the certificate** stay for as long as the certificate must be checkable.`,
        `**Agreement to be contacted again** is kept with its date and its exact wording. No agreement, no message next year.`,
        `**Exports** grow old in the download folders of six computers. Count those too.`,
      ], after: [
        `How long exactly? That is to be decided, in writing, with your adviser. Then the tool erases by itself, backups included. Where this data sleeps is a neighbouring decision: [a server in Algeria or in Europe](${L.heberger}).`,
      ] },
      { heading: 'The link that ends in 1042', body: [
        `You receive your confirmation. The address ends in “registration/1042”. Out of curiosity, you type 1043. And there are the name, company and phone number of the next person.`,
        `OWASP, a foundation that publishes security guides, describes exactly this in its [sheet on direct references](${L.owasp}). It recommends checking, at each access, that the person is allowed to see the object requested. A long identifier drawn at random comes on top as a second barrier. It does not replace the check.`,
      ], list: [
        `**The full list does not travel by message.** You give an access, you do not give a file. An access can be closed, a file stays.`,
        `**Somebody at the desk searches, they do not download.** Two different rights.`,
        `**Every export is recorded:** who, when, how many lines.`,
        `**A lost tablet** can be cut off from a distance, and its copy of the list is encrypted.`,
      ] },
      { heading: 'Frankly: build nothing if…', body: [
        `An honest page must be able to send you away empty-handed.`,
      ], list: [
        `**You have one small event a year.** A form, a list, two friendly people. Settled.`,
        `**Your event is a standard one.** For a conference, registrations and a code at the door, an existing platform may be enough. Try two with your real names, in Arabic and in French, with the network cut.`,
        `**Nobody yet knows who decides.** Software waiting for five approvals waits too.`,
        `**The event is in three weeks.** Take the simplest existing tool and train the welcome team. Build for the next edition.`,
        `**The real problem is the poster, the subject or the date.** No code fills a hall whose topic interests nobody.`,
      ], after: [
        `Do start with one thing, without buying anything: at the next door, count the people who enter, and divide by the registrations. A notebook and a pencil. **You will have your rate, and it is the most useful figure on this whole page.**`,
      ] },
      { heading: 'Use, connect, build', body: [
        `Three roads, and you can move from one to another.`,
      ], list: [
        `**Use** an existing tool, when your rules are everybody’s rules. Check three things before signing: the full export, Arabic on the badge, the door without a network.`,
        `**Connect,** when a piece is missing. Registration exists, but not the room screens. The members’ list lives in another program. A well-made bridge avoids a building site.`,
        `**Build,** when events are your trade, when your access rules are particular, when you handle many clients, or when the software is what you are going to sell.`,
      ], after: [
        `And the event app, the one people download? For a single day, a web page that opens from the code is enough: nothing to install, nothing to delete afterwards. An app makes sense when people come back, for several days, several times a year, with exchanges between participants. **The team, on the other hand, deserves a proper tool on a tablet from the first day.**`,
      ] },
      { heading: 'Four numbers to read that same evening', body: [
        `Not the likes, not the views. These.`,
      ], preOrdered: [
        `**Names not found at the desk,** although the person was registered. Your target is zero.`,
        `**Seats empty while people were being refused.** Both together, never one without the other.`,
        `**The time between a change and the last person told.** Stopwatch in hand, at the 10:40 moment.`,
        `**Lines retyped after the event.** The right number is zero, and it can be checked by watching who sighs on Sunday morning.`,
      ] },
      { heading: 'Moving by proofs, with last year’s list', body: [
        `Start neither with the app nor with the dashboard. Start with the door.`,
      ], preOrdered: [
        `**Last year’s list, replayed.** A rehearsal with the real desk team, real misspelled names, and the network cut on purpose halfway through. Proof: every person on the list is found, every entry is there when the network returns.`,
        `**Registration and its seven states.** Proof: the last place requested by two phones at the same instant, and only one yes.`,
        `**The waiting list and the “I am not coming” button.** Proof: trial cancellations, and the right people called, in order.`,
        `**The single-source programme.** Proof: change a room, then go and look at the door screen, the calendar and the phone.`,
        `**The badge.** Proof: the longest name on your list, an Arabic name, a crumpled code.`,
        `**The counter.** Proof: somebody counts by hand at one door, and the two are compared.`,
        `**The exhibitors’ space.** Proof: two stands try to see each other’s list, and cannot.`,
        `**Then a real event, of medium size,** with the printed list in an envelope, just in case.`,
      ], after: [
        `You can stop after the first proof. It already answers the 8:50 question.`,
      ] },
      { heading: 'The page for your IT department', body: [
        `To tear off and leave on the right desk.`,
      ], list: [
        `**A registration is a state machine, with its history.** Each move records who, when, from where. You add, you do not rewrite.`,
        `**A place is reserved inside a transaction.** Checking and then writing in two steps is giving the same chair away twice.`,
        `**A random or signed code,** without personal data. Random and checked on the server, or signed so that it can be recognised without a network. Plan how to cancel one.`,
        `**A local list and a log of entries,** which can be replayed without duplicates and is reconciled when the network returns. Two entries for one code become an alert, not a loss.`,
        `**One source for the programme,** readers everywhere: page, app, screen, calendar, badge.`,
        `**A message queue** for what is sent, with retry after failure, and a lock against sending twice.`,
        `**Normalised names:** the form written by the person, a form without accents or spaces, a sound key in Latin and Arabic. Display the first, search in all three.`,
        `**Calendar updates** with a stable identifier and a revision number that goes up.`,
        `**Label printing** from the tablet, tried with the exact printer model and an Arabic font installed.`,
        `**The opening of registration is your rush hour.** Test the load before the announcement, not during it.`,
        `**Full exports,** readable elsewhere, and an audit log nobody can alter.`,
        `**The server’s clock is the reference;** the tablet’s time is recorded beside it.`,
      ] },
      { heading: 'One page to send, the same to everyone', body: [
        `Fill it in as a team, including the person who runs the welcome desk. Especially them.`,
      ], preOrdered: [
        `**The sentence of the day after,** the one you want to be able to say.`,
        `**The size:** how many registered, how many rooms, how many events a year, how many clients if you are an agency.`,
        `**Your measured attendance rate,** or the admission that you do not have one.`,
        `**Who approves a registration,** and when it is automatic.`,
        `**The languages** of the site, the messages and the badge.`,
        `**The venue:** network, sockets, number of doors, capacity confirmed in writing.`,
        `**What the badge carries,** and what it does not.`,
        `**The workshops,** their places, and what happens when one is cancelled.`,
        `**The exhibitors:** map, teams, contacts, export.`,
        `**What is kept about people,** and until when.`,
        `**The tools already there:** customer file, members, accounts, messaging.`,
        `**The first proof:** our list from last year, our desk team, the network cut.`,
      ], after: [
        `The answers will look alike. To tell them apart, see [comparing three quotes](${L.cahier}).`,
      ] },
      { heading: 'The best companies to build event management software in Algeria', body: [
        `This page ranks nobody. Let us also say what we do not know: **we have not checked which of these companies have already built event software.** Here are lists with their sources, so that you know where to send your page.`,
      ], list: [
        `**A tool of your own, made to measure:** [custom software development](${L.surMesure}).`,
        `**A platform to sell to organisers:** [SaaS development](${L.saasList}).`,
        `**Mostly registration pages and a site:** [web agencies](${L.webList}).`,
        `**Mostly tablets at the desk and an app:** [mobile application development](${L.mobileList}).`,
        `**Seeing how others organise:** [fairs, conferences and hackathons](${L.evenements}).`,
        `**Seeing what can already be booked online:** [booking sites](${L.reservation}).`,
      ], after: [
        `Then ask each of them the same seven questions, ours included.`,
      ], ordered: [
        `**“Here are twenty names from our list, read aloud. Find them.”** In Arabic and in French.`,
        `**“I cut the network. Let ten people in, then switch it back on.”**`,
        `**“Two desks are cut off from each other, and the same code is used at both. What happens?”** Beware of “that is impossible”.`,
        `**“Change the room of a workshop. Show me everything that changed, and who was told.”**`,
        `**“How many people are in the hall right now?”** Listen for whether the answer is one number or three.`,
        `**“Sign in as the exhibitor on stand 14. What do they see of stand 15?”**`,
        `**“For an event like ours, what would you not build?”**`,
      ] },
      { heading: 'Symloop: come with your worst-spelled list', body: [
        `Symloop is a software company in Algiers and Sétif, with more than 100 projects delivered. It builds custom software, iOS and Android applications, web platforms, SaaS and [AI systems](${L.ai}), including private AI, on the client’s servers or in Europe.`,
        `Its way of working fits in four lines.`,
      ], list: [
        `**A written scope before starting:** the four numbers, the states, the rules of the door, and what will not be done.`,
        `**A demo every two weeks.** Bring the person who runs the desk, and let them speak first.`,
        `**The code and the accounts in the client’s name.** For any other rule, on erasing the lists for example, have it written in the scope.`,
        `**A rating of 5.0 on Clutch,** which you can read at the source.`,
      ], after: [
        `Look at [software development](${L.soft}) and [mobile applications](${L.mobile}), then [write to us](${L.contact}) with three numbers from your last event: the registered, the ones who came, and the people the desk could not find. Do not send the list itself in the first message. And if a printed sheet is enough for you, print it.`,
      ] },
      { heading: 'What people ask before opening the doors', faq: [
        { q: 'Is there free event management software?', a: `For a meeting of forty people, a free online form and a printed list will do. Look at the limits before relying on a fuller free version: number of people, export of your list, badge in Arabic, check-in without a network. A tool of your own makes sense with several hundred people, several rooms or an event that comes back.` },
        { q: 'How do I manage event registrations, step by step?', a: `Write what you will want to prove the day after. Cut the form down to the questions that are used. Open with an immediate confirmation and a cancellation in one gesture. Keep a waiting list. Two days before, ask “Are you still coming?” and call the next people. At the door, record the entries. The day after, compare the registered with those who came.` },
        { q: 'How do I make an event badge with a QR code?', a: `Draw a random reference for each person, and put only that in the code: no personal data. Print the name large, with the company and the role. In our constructed example, these four items leave 7.2 mm of height for the letters of the name. Print a trial, crumple it, and scan it with the tablet that will really be used.` },
        { q: 'What about registered people who do not come?', a: `Do not hold it against them, plan for it. Measure your attendance rate, then accept a few more registrations than seats, without ever going past the authorised capacity. In our example at 75%, 380 registrations for 300 seats give 285 people expected and a 3.1% risk of going over. Add an “I am not coming” button two days before.` },
        { q: 'Does event check-in work without internet?', a: `Yes, if the list is already on the tablet and entries are saved there before being sent. Try it with the network cut. One limit remains: two desks cut off from each other cannot know that the same code was used twice. A small local network between them settles that case; otherwise duplicates appear when the network returns.` },
        { q: 'How can a name be found in Arabic or in French spelling?', a: `Keep the name as the person writes it, and search in simplified forms: without accents, without spaces, then by sound, in Latin and in Arabic letters. In our constructed list of 24 lines, exact spelling finds 0 lines and the close search finds 4. Then ask for the company, without reading the names aloud.` },
        { q: 'Can several rooms and workshops with limited places be managed?', a: `Yes, provided each workshop has its own places and its own list, and the programme is kept in one place only. The tool points out two workshops that overlap, and tells only the people concerned by a change. In our example, 84 people out of 612: a message to all would disturb 528 for nothing.` },
        { q: 'How do exhibitors get their contacts?', a: `Visitors let the stand scan their code and accept on the screen what is passed on. The exhibitor adds a note, then in the evening exports their own list, and no other. Have a lawyer confirm what exhibitors may do with these contacts, and write it into the rules of the exhibition.` },
        { q: 'What if people pay to get in?', a: `That is another job: online payment, tickets, resale, control at the gate. All of it is explained in [building a ticketing platform in Algeria](${L.billetterie}). The two complete each other: ticketing says who paid, event management says who came, to which room, and what happens next.` },
        { q: 'Do participants need a mobile app?', a: `For a single day, a web page opened from the code is enough: programme, map, changes. Nothing to install. An event app becomes useful when people come back, or stay several days and want to talk to each other. The welcome team, however, needs a tool on a tablet that works without a network.` },
        { q: 'How many people may we receive, and which authorisations are needed?', a: `This page does not answer that, and neither does software. The capacity of the venue, the authorisations, the right to film participants or write to them afterwards have to be answered in writing: by the authority concerned, by the venue, or by a lawyer. Once you have the answer, enter the limit in the tool, so that it refuses to go past it.` },
        { q: 'What should I prepare before contacting a company?', a: `The list from your last event, to be kept with you for the first demo, misspelled names included. The number registered and the number who came. The programme, with places per workshop. The capacity of the venue, confirmed in writing. A badge you like and one you dislike. And last year’s worst moment, told in three sentences.` },
      ] },
    ],
    pullQuotes: [
      { after: 1, text: 'The paper case is the registration. The sweet is the person who comes.' },
      { after: 11, text: 'The change is made once, in the programme.' },
      { after: 13, text: 'If exits are not counted, the screen announces 552 people in an empty hall.' },
    ],
    cta: { eyebrow: 'Your guests, your doors, your rules', title: 'How many really came?', body: 'Write to us with three numbers from your last event: the registered, the ones who came, and those the desk could not find. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. Written scope before starting, a demo every two weeks, code and accounts in your name.' },
    related: { label: 'Also read', items: [
      { href: L.billetterie, kind: 'Tickets', name: 'Selling places: payment, ticket, control' },
      { href: L.file, kind: 'Queue', name: 'How many desks to open, and when' },
      { href: L.horsligne, kind: 'Offline', name: 'Carrying on when the network drops' },
      { href: L.unclient, kind: 'Duplicates', name: 'One person, one record, three spellings' },
      { href: L.notifications, kind: 'Messages', name: 'The right channel for the right message' },
      { href: L.vote, kind: 'Assembly', name: 'Voting online, and accepting the result' },
    ] },
  },
  ar: {
    kind: 'مؤتمرات ومعارض وندوات وملتقيات · الجزائر · 2027',
    title: 'برنامج إدارة الفعاليات في الجزائر (2027): تسجيل المشاركين والبطاقات والدخول، لأن من سجّل لم يحضر بعد',
    dek: 'أنتم تعدّون التسجيلات. لكن لكل فعالية أربعة أعداد: من سجّلوا، ومن ننتظرهم، ومن دخلوا، ومن هم هنا الآن. قاعة نصف فارغة، وضيف لا يجده أحد في القائمة، و612 هاتفاً ترنّ بلا سبب: كل متاعب ذلك اليوم خلط بين عددين منها. إليكم كيف نفصل بينها، من الدعوة إلى صباح اليوم التالي.',
    publishedAt: 'ديسمبر 2026', readTime: '30 دقيقة قراءة', author: 'Symloop', about: ['برنامج إدارة الفعاليات', 'نظام إدارة الفعاليات', 'تطبيق تنظيم الفعاليات', 'تسجيل المشاركين', 'بطاقة المشارك', 'تسجيل الحضور في المؤتمرات', 'برنامج إدارة المؤتمرات', 'برنامج إدارة المعارض', 'تنظيم الفعاليات في الجزائر'],
    intro: [
      `**برنامج إدارة الفعاليات له مهمة واحدة: أن تعرفوا في كل لحظة من سجّل، ومن ننتظره، ومن دخل، ومن لا يزال هنا.** وإن كنتم تبحثون عنه، فلعلكم تريدون الخروج من جدول يتنقل بين أربعة أشخاص، وفي كل هاتف نسخة منه.`,
      `أنتم وكالة تنظّم مؤتمرات وحفلات إطلاق وملتقيات لزبائنها. أو مؤسسة أو هيئة مهنية أو جمعية علمية تعقد مؤتمرها كل سنة. أو تقيمون معرضاً فيه زوار وعارضون وأجنحة. أو جمعية تحضّر يوماً تكوينياً. أو تريدون بناء نظام إدارة الفعاليات الخاص بكم وبيعه للمنظمين. هذه الصفحة لكم.`,
      `**لاجتماع واحد من أربعين شخصاً، يكفي نموذج إلكتروني مجاني وقائمة مطبوعة.** احتفظوا بمالكم. أما الباقي فيخص مئات الأشخاص، أو عدة قاعات، أو فعالية تتكرر. وتوضيح قبل أن نمضي: كم شخصاً يحق للقاعة أن تستقبل، وأي تراخيص نطلب، وهل يجوز تصوير المشاركين، وهل يجوز أن نراسلهم بعد ذلك، هذه أسئلة قانون أو سلامة. اطلبوا الجواب عنها كتابياً من الجهة المعنية، أو من إدارة المكان، أو من محامٍ أو محامية. كل الأمثلة الرقمية مركّبة. والصفحات المذكورة قُرئت في ديسمبر 2026.`,
    ],
    sections: [
      { heading: 'الثامنة وخمسون دقيقة، وأول شخص ليس في القائمة', body: [
        `ستون بطاقة تنتظر على المفرش، مرتّبة حسب الحروف. المنظر جميل، وقد أخذ منكم سهرة كاملة. يُفتح الباب بعد عشر دقائق، وهناك من وصل.`,
        `«صباح الخير. ياسين بن علي.» نبحث في حرف الباء، ثم في العين، ثم في الياء، فمن يدري. لا شيء. وخلفه يصل ثلاثة، ثم تسعة. ويقترح أحدهم كتابة الاسم بالقلم. **«لستم في القائمة.»** لكنه فيها. سجّله زميل بالهاتف، ذات ثلاثاء، هكذا: «BENALI Yassine».`,
      ], after: [
        `عند التاسعة وخمس دقائق يلامس الصف الباب الزجاجي. لم يخطئ أحد. كانت القائمة تحتوي الشخص الصحيح، ولم يكن في وسع مكتب الاستقبال أن يعرف. المشهد من نسج الخيال، لكن اسألوا فريق الاستقبال عندكم هل يذكّره بشيء.`,
      ] },
      { heading: 'ورقة الحلوى ليست هي الحلوى', body: [
        `تخيّلوا الصينية التي نحضّرها لحفل استقبال. في المساء السابق نصفّ أوراق الحلوى الصغيرة المطوية، ورقة لكل مسجّل. يمكن عدّها: الأمر واضح ومطمئن. **الورقة هي التسجيل. أما الحلوى فهي الشخص الذي يأتي.** والحلوى لا تُعدّ إلا عند الباب.`,
        `أربعة أعداد إذن، وكل واحد يقول شيئاً مختلفاً.`,
      ], list: [
        `**المسجّلون.** أشخاص قالوا نعم ذات يوم، من هواتفهم، بين رسالتين.`,
        `**المنتظَرون.** ما تسمح لكم فعالياتكم السابقة بأن تأملوه. تقدير، لا وعد.`,
        `**الداخلون.** الأشخاص المختلفون الذين عبروا الباب منذ الصباح.`,
        `**الحاضرون الآن.** من دخلوا ناقص من خرجوا. وهذا العدد يتحرك كل دقيقة.`,
      ], after: [
        `اخلطوا بين الأول والثاني، تبقَ القاعة نصف فارغة وقد رفضتم أشخاصاً في اليوم السابق. واخلطوا بين الأخيرين، فلا يستطيع أحد أن يقول كم شخصاً في المبنى عند الظهر. **الأداة الجيدة تعرض الأربعة، وكل واحد باسمه.** ولا تلوم من غابوا. طفل مريض، أو قطار، أو مدير يتصل: يسجّل الناس بحسن نية، ثم تأتي الحياة بما تشاء.`,
      ] },
      { heading: 'ماذا تريدون أن تقولوا في اليوم التالي؟', body: [
        `قبل فتح التسجيل، اكتبوا الجملة التي تودّون قولها بعد الفعالية. جملة واحدة. فهي تقرر كل ما يأتي بعدها.`,
      ], list: [
        `**«حضر مئتا طبيب عائلة ورشة الصباح.»** إذن نحتاج إلى المهنة، وإلى عدّ عند باب الورشة.`,
        `**«خرج كل عارض ومعه جهات اتصاله.»** إذن نحتاج إلى رمز على البطاقة، وإلى موافقة الزائر.`,
        `**«جاء منخرطونا من شرق البلاد.»** إذن نحتاج إلى الولاية، لا إلى العنوان.`,
        `**«وصلت الشهادة إلى الجميع قبل نهاية الأسبوع.»** إذن يجب أن يُكتب الاسم كما يكتبه صاحبه.`,
      ], after: [
        `جملتكم هي «كان الأمر ناجحاً جداً»؟ واصلوا البحث. لا شيء يُعدّ بهذه الجملة.`,
      ] },
      { heading: 'كل سؤال في الاستمارة عليه أن يستحق مكانه', body: [
        `استمارة التسجيل تكبر وحدها. يضيف القسم التجاري سطراً، ويضيف قسم الاتصال سطرين، ويطلب أحدهم تاريخ الميلاد «من باب الاحتياط». وكل سؤال إضافي فرصة إضافية لإغلاق الصفحة.`,
      ], preOrdered: [
        `**فيم يفيد الجواب، ومن سيقرؤه؟** لا اسم أمامه، فلا سؤال.`,
        `**هل يمكن طرحه لاحقاً؟** نسأل عن الوجبة قبل عشرة أيام، ونسأل من سيأتون فقط.`,
        `**هل يمكن استنتاجه؟** الدعوة الشخصية تعرف الشركة مسبقاً.`,
        `**هل يُفهم السؤال بلا شرح؟** «الوظيفة» أو «الملف المهني»، فيتردد الناس.`,
      ], after: [
        `لمؤتمر بسيط، جرّبوا ستة حقول: الاسم، واللقب، والشركة، والهاتف أو البريد الإلكتروني، والورشة المختارة، وأي حاجة خاصة لدخول المكان. وقد كتب W3C، الذي ينشر معايير الويب، الفكرة نفسها في [مبادئ الخصوصية](${L.privacy}): أن تقتصر البيانات المنقولة على ما هو ضروري لأهداف الأشخاص، أو ما يوافق رغباتهم. وثمة تفصيل صغير يغيّر الكثير عند الاستقبال: **اطلبوا من كل شخص أن يكتب اسمه بنفسه، مرة بالحروف اللاتينية ومرة بالعربية إن شاء.** ففي ذلك اليوم ستبحثون في الاثنين.`,
      ] },
      { heading: 'من «سأسجّل» إلى «أنا هنا»: سبع حالات', body: [
        `التسجيل ليس سطراً موجوداً أو غير موجود. إنه يعيش. وعلى نظام تسجيل المشاركين أن يعرف، لكل شخص، أين وصل ومنذ متى.`,
      ], list: [
        `**مدعو.** وصله رابط شخصي، ولم يقل شيئاً.`,
        `**مسجّل.** أجاب، فيصله تأكيد فوري فيه رمز وطريقة للإلغاء.`,
        `**في انتظار الموافقة.** يريد المنظم أن ينظر أولاً: مؤتمر خاص بمهنة، أو طاولة محدودة. والجواب نعم أو لا، بسرعة، مع عبارة مهذبة جاهزة.`,
        `**في قائمة الانتظار.** لم تبق أماكن. يعرف الشخص ذلك، ويعرف القاعدة، ويستطيع الخروج من القائمة متى شاء.`,
        `**مؤكَّد.** قال قبل قليل إنه ما زال قادماً.`,
        `**ملغى.** بحركة واحدة، بلا كلمة سر، وبلا تبرير. ويعود المكان فوراً.`,
        `**داخل.** شوهد عند الباب، مع الساعة.`,
      ], after: [
        `احتفظوا بكل انتقال من حالة إلى أخرى. عندها يُحسم «كنت قد ألغيت» و«لا، كنتم في قائمة الانتظار» بالنظر إلى سطر واحد. **ولا يجوز أن يُمنح آخر مكان مرتين**، حتى إن ضغط شخصان في اللحظة نفسها: هذه مشكلة معروفة ولها حل معروف، مشروح في [الموعد نفسه محجوز مرتين](${L.creneau}). وإن كان الدخول بمقابل، فصفحتكم أخرى: [إنشاء منصة تذاكر](${L.billetterie}).`,
      ] },
      { heading: 'ثلاثمئة مقعد: كم «نعم» نقبل؟', body: [
        `هذا أول فخ، وهو يبدو من حسن الأدب. في القاعة 300 مقعد. وعند التسجيل رقم ثلاثمئة نغلق الباب. وفي الغد فراغات في كل مكان، وأربعون شخصاً رفضناهم ينظرون إلى الصور.`,
        `لنأخذ مثالاً مركّباً. في الفعاليات السابقة لهذا المنظم، حضر ثلاثة من كل أربعة مسجّلين، أي 75%. ونسبتكم أنتم مختلفة، وهي تُقاس ولا تُخمَّن. **حرّكوا المؤشر. وانظروا إلى الأوراق الفارغة تبتعد نحو الحافة، وإلى الحلوى تفيض.**`,
      ], visual: 'plateau', after: [
        `مع 300 تسجيل ننتظر 225 شخصاً: يبقى 75 مقعداً فارغاً. ومع 360 يبقى 30، وخطر أن يصل أكثر من 300 شخص هو 0.005%. ومع 380 ننتظر 285 شخصاً، ويبقى 15.1 مقعد فارغ في المتوسط، والخطر 3.1%. وعند 400 كأننا نرمي قطعة نقدية: 48.1%. وعند 420 نكاد نتجاوز الحد حتماً: 94.7%.`,
        `**لهذا الحساب حدود، وهي أهم من أرقامه بعد الفاصلة.** فهو يفترض أن كل شخص يقرر وحده. لكن الشركة تأتي بعشرة، والحافلة تصل ممتلئة أو لا تصل: فالتفاوت الحقيقي أوسع. ومتحدث مشهور، أو مطر، أو أسبوع امتحانات، يغيّر النسبة. خذوا إذن هامشاً، وسجّلوا ما حدث.`,
        `وقبل كل شيء، **المقعد ليس ترخيصاً.** عدد الأشخاص الذين يحق للمكان استقبالهم حد من نوع آخر. لا نتجاوزه أبداً، ولو بشخص واحد، ولو من أجل وزير. جهّزوا قاعة ثانية فيها شاشة، أو اعتذاراً مهذباً يصل قبل أن ينطلق الناس. فالرفض عند الباب يضيّع على صاحبه يوماً كاملاً.`,
      ] },
      { heading: 'زر «لن أحضر»', body: [
        `لا أحد يحب أن يكتب ليقول إنه لن يأتي. فلا يكتب أحد. أزيلوا الحرج: زر واحد، وكلمة شكر، وانتهى الأمر.`,
        `مثال مركّب، قبل يومين من الموعد. 300 مكان محجوز، و40 شخصاً ينتظرون. تخرج رسالة: «هل ما زلتم قادمين؟» وفيها زران. يجيب 46 شخصاً بلا. **يُتصل بالأربعين المنتظرين حسب الترتيب، ويبقى 46 − 40 = 6 أماكن.** ومن دون الزر كانت تلك المقاعد الستة والأربعون ستبقى فارغة، ويبقى أربعون شخصاً في بيوتهم.`,
      ], list: [
        `**تذكير ينفع.** الساعة، والمدخل بالضبط، ومكان ركن السيارة، والرمز. لا «لم يبق إلا ثلاثة أيام!».`,
        `**رسائل قليلة.** واحدة عند التسجيل، وواحدة قبل بضعة أيام، وواحدة في المساء السابق. وما زاد على ذلك يجعل زر «إلغاء الاشتراك» مغرياً جداً.`,
        `**للمكان المتاح ساعة أخيرة.** من نتصل به يجيب قبل هذا المساء، وإلا انتقلنا إلى التالي.`,
        `**القناة التي اختارها الشخص.** الهاتف صامت، والبريد نائم: عيوب كل قناة موجودة في [إشعارات التطبيق](${L.notifications}).`,
      ], after: [
        `إلغاء يصل في وقته هدية. اشكروا صاحبه، وستكون الدعوة القادمة موضع ترحيب.`,
      ] },
      { heading: 'للبرنامج عنوان واحد فقط', body: [
        `البرنامج موجود في ملصق، وفي ملف PDF، وعلى الموقع، وفي تقويم الناس، وعلى الورقة الملصقة بباب القاعة 2. خمسة برامج. ويوم يتغير واحد منها، تصبح أربعة منها خاطئة.`,
      ], list: [
        `**مصدر واحد.** نعدّل الجلسة مرة واحدة. ثم تقرؤها صفحة الويب والتطبيق وشاشة القاعة والبطاقة والتقويم.`,
        `**أماكن لكل ورشة،** لا لليوم كله فقط. فورشة الساعة 11 لها أوراق حلواها الخاصة.`,
        `**التداخل يُرفض بلطف:** «هاتان الورشتان في الوقت نفسه، فأيهما تختارون؟»`,
        `**القاعة تعرف حجمها.** لا ننقل 84 شخصاً إلى مكتب فيه عشرون كرسياً. والأداة تقول ذلك مسبقاً.`,
        `**للمتحدثين ركنهم:** ساعة المداخلة، والصورة، ونبذة التعريف، والشرائح المسلَّمة مسبقاً، والحاجة إلى ميكروفون. وتبقى الخانة حمراء ما دام الملف ناقصاً، ويصل التذكير إلى الشخص المعني.`,
        `**الوثائق تحمل رقم نسخة.** «العرض النهائي 3 المصحح» ليس اسماً، بل نداء استغاثة.`,
      ], after: [
        `للوجبات منطقها الخاص، بكمياتها ومواعيدها؛ انظروا [برنامج متعهد الحفلات](${L.traiteur}). وإن كانت مهنتكم تأجير القاعة نفسها، فما تحتاجونه هو [حجز قاعات الحفلات](${L.mariages}).`,
      ] },
      { heading: '«ياسين بن علي، من شركة ج»', body: [
        `لنعد إلى مكتب الثامنة وخمسين دقيقة. الاسم الجزائري يُكتب بعدة طرق، وكلها صحيحة. ياسين، Yacine، Yassine، Yasin. بن علي، Ben Ali، Benali، BENALI. أما الآلة فلا تقارن إلا الحروف.`,
        `هذه 24 تسجيلاً من نسج الخيال، بالحروف اللاتينية والعربية. يقول الشخص الواقف أمامكم «ياسين بن علي، من شركة ج»، فتكتبون Yacine Ben Ali. وعمليات البحث أدناه تُنفَّذ فعلاً على هذه القائمة الصغيرة. **غيّروا طريقة البحث، وعدّوا العلب التي تنفتح.**`,
      ], visual: 'boites', after: [
        `**الكتابة نفسها تماماً: 0 سطر.** يُردّ الشخص الصحيح. **بصرف النظر عن الأحرف الكبيرة والحركات والمسافات والشرطات والترتيب: سطر واحد، وهنا الفخ.** إنه Ben Ali Yacine فعلاً، لكن من شركة و. بطاقة تُسلَّم على عجل، فيصبح عند شخصين مشكلة بدل شخص واحد. **الكتابات المتقاربة: 4 أسطر،** منها الصحيح، ومنها سطر بالعربية، ومنها Benalia الذي لا علاقة له بالأمر. **رمز الدعوة: سطر واحد، وهو الصحيح.**`,
        `لا أحد مضطر إلى ابتكار هذه القواعد من جديد. فمشروع Unicode يرعى مكتبة حرة اسمها ICU، وتشرح [وثائقها عن تحويل النصوص](${L.icu}) كيف تُزال الحركات، وتعدّ العربية بين الكتابات التي تستطيع تحويلها إلى حروف لاتينية. ويبقى أن نضبطها على أسماء بلادنا، بقائمة حقيقية.`,
        `ثلاث قواعد لمن يجلس إلى المكتب. عدة أسطر؟ **نسأل عن الشركة، ولا نقرأ القائمة بصوت عالٍ:** من سيأتي، ومع من، أمر لا يخص الصف. لا سطر؟ نبحث بطريقة أخرى قبل أن نقول لا. والزائر نفسه إن سُجّل مرتين، مرة بنفسه ومرة عن طريق مساعدته، يُدمج سطراه قبل يوم الفعالية: انظروا [زبون واحد لا ثلاثة](${L.unclient}).`,
      ] },
      { heading: 'مكتب الاستقبال، بهدوء', body: [
        `الاستقبال الناجح لا يلاحظه أحد. ثوانٍ قليلة، وابتسامة، وبطاقة. وكل ما عدا ذلك يُحضَّر مسبقاً.`,
      ], list: [
        `**لم نجده حقاً؟ نسجّله في الحين.** الاسم، واللقب، والشركة، والهاتف. أربعة حقول، لا أحد عشر. وقاعدة مكتوبة تقول متى نقبل فوراً، ومتى يقرر المشرف، بعيداً عن الصف.`,
        `**شركة تصل باثني عشر شخصاً.** يذكر واحد منهم الاسم، فنفتح المجموعة، ونؤشر على الحاضرين. والغائبان يبقيان ورقتين فارغتين، ولا يصبحان «داخلين» من باب المجاملة.`,
        `**ضيف الشرف لا ينبغي أن ينتظر، والآخرون لا ينبغي أن يروا ذلك.** يكفي إشعار خفي لمن يستقبله. لا بساط أحمر وسط الصف.`,
        `**باب لكل صفة.** العارضون من رصيف التفريغ، والمتحدثون من قاعة التحضير، والزوار من البهو. والبطاقة تفتح ما يجب أن تفتح، والشاشة تقول سبب الرفض: «هذه الورشة ممتلئة»، لا «خطأ».`,
        `**أزرار كبيرة.** نلمس الشاشة واقفين، بسرعة، وقد يكون الجهاز في يد واحدة. تطلب [القاعدة 2.5.8 من W3C](${L.wcag}) مساحات لمس لا تقل عن 24 × 24 بكسل CSS، مع استثناءات. وفي مكتب استقبال، اجعلوها أكبر من ذلك بكثير.`,
      ], after: [
        `كم مكتباً نفتح، ولماذا ينتفخ الصف فجأة؟ هذا حساب آخر، في [إدارة الطوابير](${L.file}).`,
      ] },
      { heading: 'مكتبان، وشبكة تنقطع', body: [
        `قبو فندق. أربعمئة هاتف على الهوائي نفسه. القائمة «في السحابة»، والسحابة لم تعد تجيب.`,
        `العلاج قديم: يجب أن تكون القائمة على الجهاز اللوحي مسبقاً. والمتصفحات تعرف كيف تفعل ذلك، إذ تصف وثائق MDN [عمل تطبيق الويب من دون شبكة](${L.offline}) بفضل برنامج في الخلفية اسمه service worker. نبحث، ونُدخل الناس، ونسجّل الساعة. ثم يُرسل كل شيء عند عودة الشبكة. والتفاصيل في [تطبيق يعمل من دون شبكة](${L.horsligne}).`,
      ], after: [
        `وهناك شيء لا يستطيع أحد أن يبيعكم إياه. **إذا انقطع مكتبان أحدهما عن الآخر، فلا يستطيع أي منهما أن يعرف أن رمزاً استُعمل قبل لحظة عند الآخر.** هذا ليس عيباً في البرنامج، بل منطق. فنختار مسبقاً: شبكة محلية صغيرة بين المكاتب، بلا إنترنت، فيُوقف التكرار فوراً؛ أو نصف القائمة لكل مكتب؛ أو نقبل الأمر، وتُظهر الأداة عند عودة الشبكة الرموز التي شوهدت مرتين. وقد يكفي الحل الثالث لمؤتمر مجاني. اكتبوا اختياركم.`,
      ] },
      { heading: 'الساعة 10:40: ورشة الساعة 11 تتغير', body: [
        `تعطّل جهاز العرض في القاعة 1 قبل لحظة. تبدأ الورشة أ بعد عشرين دقيقة. يفتح أحدهم مجموعة المراسلة ويكتب إلى الجميع. 612 هاتفاً ترنّ. وفي القاعة الكبرى تتوقف المتحدثة عن الكلام.`,
        `مثال مركّب: 612 شخصاً مسجّلاً، منهم 84 في هذه الورشة. **أربعة أمور قد تحدث عند الساعة 10:40. اختاروا واحداً، وانظروا من المعني حقاً.**`,
      ], visual: 'comptoir', after: [
        `**قاعة أخرى:** 84 شخصاً يجب إخبارهم. والرسالة إلى الجميع تزعج 612 − 84 = 528 شخصاً بلا سبب. **تأخر أربعين دقيقة:** 84 أيضاً، لكن لدى 23 منهم الورشة د عند 12:15، وقد أصبحت الورشتان متداخلتين. عليهم أن يختاروا، وعلينا أن نقول لهم ذلك. **إلغاء:** بقي 31 مكاناً في الورشات الأخرى في الساعة نفسها. 84 − 31 = 53 شخصاً بلا شيء. هؤلاء أولاً. **اليوم كله يتأخر ساعة:** هذه المرة يعني الأمر 612 شخصاً، والرسالة إلى الجميع هي الصواب.`,
        `**يُجرى التغيير مرة واحدة، في البرنامج.** ومنه ينتج كل شيء: الرسالة إلى الأربعة والثمانين، والشاشة أمام القاعة 1، والتطبيق، والتقويم. وإن كان على أحد أن يتذكر خمسة أماكن، فسينسى واحداً، وسيكون الباب. وقبل الإرسال تعرض الأداة: «ستصل هذه الرسالة إلى 84 شخصاً»، وتنتظر كلمة نعم.`,
      ] },
      { heading: 'موعد يصحّح نفسه في التقويم', body: [
        `«لكنني سجّلت الساعة 11.» صاحب هذه الجملة على حق: تقويمه يقول 11. وصله الموعد الأول، ولم يسمع قط بالثاني.`,
        `توجد طريقة معيارية لحل هذا. فالوثيقة [RFC 5545](${L.ical})، التي تصف صيغة التقاويم، تعطي كل موعد معرّفاً وحيداً ورقم مراجعة يزيد عند كل تغيير مهم. والوثيقة [RFC 5546](${L.itip}) تشرح كيف نستعملهما: المعرّف نفسه مع رقم أكبر، فينتقل الموعد بدل أن يتكرر. وفيها أيضاً رسالة للإلغاء.`,
      ], after: [
        `بكلمات بسيطة: **التحديث يحل محل القديم، ولا يُضاف إليه.** والتقاويم لا تتصرف كلها بالطريقة نفسها، وبعض الناس لا يستعملون تقويمهم. جرّبوا قبل الفعالية مع ثلاثة أو أربعة تقاويم يستعملها المشاركون، وأبقوا الرسالة أيضاً. التقويم يساعد، ولا يغني عن الصوت.`,
      ] },
      { heading: 'عند الظهر يسأل أحدهم: كم شخصاً في الداخل؟', body: [
        `متعهد الطعام يريد أن يعرف. ومدير المكان أيضاً. تنظرون إلى الشاشة: 390. هل هو عدد من جاؤوا؟ أم عدد مرات الدخول؟ أم عدد من هم في البهو؟ هذه ثلاثة أسئلة مختلفة، وبعد الظهر تصبح لها ثلاثة أجوبة مختلفة.`,
        `معرض من يوم واحد، مركّب من أجل المثال، والعدّ عند الأبواب من الساعة 9 إلى الساعة 17. **تقدّموا في اليوم، وانظروا إلى الصينية الثالثة تفرغ.**`,
      ], visual: 'portes', after: [
        `عند الظهر، 390 مرة دخول و50 مرة خروج: في الداخل 340 شخصاً. وعند الساعة 14:00، بلغت مرات الدخول 484، لكن الأشخاص المختلفين 422، لأن 12 شخصاً ثم 50 عادوا من الغداء: 484 − 62 = 422. وبقي في الداخل 297. وعند الساعة 17:00، مرات الدخول 552، والأشخاص المختلفون 490، وفي البهو 552 − 552 = 0.`,
        `**إن لم نعدّ من يخرجون، أعلنت الشاشة 552 شخصاً في قاعة فارغة.** أعطوا الصحافة عدد الأشخاص المختلفين، 490. وأعطوا متعهد الطعام عدد الحاضرين. وأعطوا العارضين العددين، كلاً باسمه.`,
        `العدّاد يساعد. وهو يخطئ أيضاً: باب خدمة، أو رمز قُرئ مرتين، أو مجموعة تخرج ضاحكة. **ولا يحل أبداً محل قواعد السلامة في المكان، ولا محل المسؤولين عنها.** ولعرض هذه الأرقام مباشرة من دون خلط، انظروا [لوحة القيادة](${L.tableau}).`,
      ] },
      { heading: 'بطاقة المشارك: كل ما نضيفه يأخذ من الاسم', body: [
        `فيم تفيد البطاقة؟ في أن يستطيع شخص لم تروه من قبل أن يحييكم باسمكم. هذا كل شيء. والباقي زيادة، والزيادة تأخذ مكاناً.`,
        `يتبع مثالنا المركّب قاعدة بسيطة. قياس البطاقة 120 × 72 مم، وفيها ارتفاع من 56 مم نتقاسمه. ولكل سطر مليمتراته: 7 للشركة، و8 للصفة، و18 للرمز، و9 للورشات، و6 للهاتف. ويحتفظ الاسم بما بقي، على سطرين. وما كان أقل من 7 مم نعدّه صغيراً جداً. **أضيفوا، واحذفوا، وانظروا إلى الاسم.**`,
      ], visual: 'etiquette', after: [
        `الاسم وحده حروفه بارتفاع 17.5 مم. ومع الشركة والصفة والرمز 7.2 مم: ما زال مقبولاً. أضيفوا الورشات، 4.4 مم. وأضيفوا كل شيء، 2.5 مم، فينحني الناس على صدور بعضهم كي يتبادلوا التحية.`,
        `**لا مكان لرقم الهاتف على الورق.** يستطيع أي شخص أن يقرأه، أو أن يصوّره وهو يبتسم. ضعوه خلف الرمز، ولا تعطوه إلا بموافقة صاحبه. أما الرمز نفسه فلا يحوي إلا مرجعاً مسحوباً عشوائياً، مثل K7Q4MD. لا اسم، ولا هاتف، ولا شركة. فالبطاقة المنسية في سيارة أجرة لا تقول عندئذ شيئاً.`,
        `ورمز QR يتحمل بعض التلف. تشرح شركة Denso Wave التي اخترعته أن هناك [أربعة مستويات لتصحيح الأخطاء](${L.qr}) لاسترجاع بيانات رمز متسخ أو متضرر؛ وكلما ارتفع المستوى كبر حجم الرمز. اطبعوه، وجعّدوه، وضعوا عليه كوب قهوة، ثم امسحوه. هذا هو الاختبار.`,
      ] },
      { heading: 'نطبع في المساء السابق أم عند الوصول؟', body: [
        `للطريقتين ما يبررهما. أما الترتيب حسب الحروف فقد كلّفكم سهرة من قبل.`,
      ], list: [
        `**في المساء السابق،** للمتحدثين والفريق والعارضين. تعرفونهم، وسيأتون. لكن كل غائب يترك بطاقة يتيمة، وكل خطأ في الكتابة ينتظر على المفرش.`,
        `**عند الوصول،** للزوار. نمسح الرمز، فتخرج البطاقة، وتستقبل الورقة حلواها. ويمكن تصحيح الاسم أمام صاحبه. ويلزم طابعة احتياطية، ولفّات، وتجربة باسم طويل جداً وباسم عربي.`,
        `**بلا رمز؟ ليس ذنباً.** هاتف نفد شحنه، أو رسالة حُذفت، أو دعوة مُررت إلى زميل. نبحث بالاسم والشركة. وإن كان الدخول حساساً، نرسل رمزاً لمرة واحدة إلى الهاتف المسجّل: الآلية وأعطالها في [الدخول برمز](${L.otp}).`,
        `**«جئت بدلاً من…»** استعدوا لهذه الجملة. استبدال شخص بآخر حركة متوقعة تترك أثراً، لا ترقيع بالقلم.`,
      ] },
      { heading: 'بطاقة يقرؤها الجميع، ومكان يدخله الجميع', body: [
        `عربية وفرنسية وإنجليزية: القاعة نفسها والبطاقة نفسها. وطباعة كل شيء بثلاث لغات تأخذ مكان الاسم. فنختار.`,
      ], list: [
        `**الاسم بالكتابة التي يفضلها صاحبه،** بحروف كبيرة. والكتابة الأخرى تحته، أصغر، إن احتاج إليها الناس كي يتحادثوا.`,
        `**الصفة بكلمة واحدة وشكل واحد.** شريط، أو دائرة، أو مربع. فاللون وحده لا يخاطب الجميع.`,
        `**البرنامج بكل لغة،** مع اللغة المستعملة في القاعة، والترجمة الفورية إن وُجدت.`,
        `**حاجات الدخول: نسأل عنها مرة، ويقرؤها شخص.** كرسي متحرك، أو مقعد في الصف الأول لقراءة الشفاه، أو كرسي للانتظار. وخانة لا يقرؤها أحد أسوأ من غياب الخانة.`,
        `**صفحة تسجيل تعمل بلوحة المفاتيح وبقارئ الشاشة،** ومن اليمين إلى اليسار بالعربية حتى في الأزرار.`,
      ], after: [
        `اتجاه القراءة والأرقام والخطوط والجمل المختلطة، كل ذلك في [تطبيق بالعربية والفرنسية](${L.bilingue}).`,
      ] },
      { heading: 'العارض يخرج بقائمته هو، لا بقائمة جاره', body: [
        `لا يأتي العارض من أجل شعاركم. يأتي ليتحدث مع الناس ثم يجدهم يوم الأحد. واليوم يعود بوعاء من بطاقات العمل، وعلى ظهرها خط لا يُقرأ.`,
      ], list: [
        `**خريطة أجنحة تجيب.** نلمس الجناح 14: من، وماذا، وهل هو شاغر أم محجوز. يختار العارض، ويُنبَّه إلى منافس مجاور، وتتغير الخريطة على صفحة الويب في الوقت نفسه.`,
        `**بطاقاتهم الخاصة.** يسجّل كل عارض فريقه، في الحد المتفق عليه. فلا تكتبون شيئاً، ويُحل أمر البديل في اليوم الأخير من دونكم.`,
        `**يترك الزائر بياناته حين يسمح بمسح رمزه.** تعرض الشاشة ما سيُنقل: الاسم، والشركة، والهاتف. فيقول نعم أو لا. ومدّ البطاقة ليس توقيعاً على شيك أبيض.`,
        `**ملاحظة من عشر كلمات في المكان.** «يريد رؤية الآلة في مارس.» هنا القيمة الحقيقية.`,
        `**وفي المساء يصدّر كل عارض قائمته.** قائمته هو فقط. وإن رأى عارض سطراً واحداً من قائمة غيره، خسر معرضكم سمعته.`,
      ], after: [
        `ما يحق للعارض أن يفعله بهذه البيانات، وإلى متى، سؤال يُطرح على محامٍ أو محامية. اكتبوا الجواب في نظام المعرض قبل بيع أول جناح.`,
      ] },
      { heading: 'في القاعة وخلف الشاشة: صينيتان', body: [
        `«كنا ثمانمئة.» ثلاثمئة في القاعة، وخمسمئة اتصال عن بُعد، دام بعضها أربعين ثانية. هذان عددان، وجمعهما ليس أمانة.`,
      ], list: [
        `**رابط شخصي لكل مشارك عن بُعد.** وإلا كنتم تعدّون متصفحات.`,
        `**قياس الحضور عبر الوقت.** متصل في البداية، وفي الوسط، وفي النهاية. فالصفحة المفتوحة لا تستمع.`,
        `**صوت لأسئلة البعيدين.** شخص في القاعة يقرؤها في الميكروفون. ومن دونه تصبح الفعالية عن بُعد تلفازاً.`,
        `**القاعة الممتلئة تستطيع أن تقترح الشاشة.** الانتقال من «في الانتظار» إلى «عن بُعد» بحركة واحدة ينقذ بعض الأيام.`,
      ], after: [
        `أما الجمعية العامة التي تصوّت فتحتاج إلى ضمانات أخرى، في قائمة المصوتين وفي السرية: انظروا [تطبيق التصويت الإلكتروني](${L.vote}).`,
      ] },
      { heading: 'صباح اليوم التالي، من دون إعادة كتابة سطر', body: [
        `القاعة فارغة، وبقي شاي بارد وكومة من أوراق الحضور. هل سينقلها أحد؟ **الجواب الصحيح: لا شيء يُنقل.**`,
      ], preOrdered: [
        `**الشهادة تخرج وحدها،** لمن دخلوا، بالاسم كما كتبه أصحابه، ومعها رمز للتحقق. ومن سجّل ولم يحضر لا تصله.`,
        `**العروض،** تلك التي يحق لكم نشرها. اسألوا المتحدثين قبل ذلك لا بعده.`,
        `**ثلاثة أسئلة، لا ثلاثون.** ماذا أفادكم؟ ماذا نقصكم؟ هل تعودون؟`,
        `**المسجّلون مقابل الداخلين،** حسب الورشة، وقناة الدعوة، واليوم. هذه نسبتكم الحقيقية للسنة القادمة، وهي تحل محل 75% عندنا.`,
        `**صفحة قرارات واحدة.** ما نبقيه، وما نتوقف عنه، تُكتب والأقدام ما زالت تؤلم.`,
      ], after: [
        `للدورات المتكررة، بحضورها وملفاتها، انظروا بالأحرى [برنامج مركز التكوين](${L.formation}). ولجمعية بمنخرطيها واشتراكاتها، [موقع الجمعية](${L.association}).`,
      ] },
      { heading: 'الوكالة وزبائنها الاثنا عشر', body: [
        `الاثنين حفل إطلاق، والخميس مؤتمر، والسبت ملتقى. اثنا عشر زبوناً، واثنا عشر جدولاً، وشخص واحد يعرف أيها محدّث.`,
      ], list: [
        `**لا يرى كل زبون إلا فعاليته.** مسجّلوه، وأرقامه، وشعاره. ولا يرى اسم جاره أبداً، ولو في قائمة منسدلة.`,
        `**فعالية نموذجية تُنسخ.** المراحل، والرسائل، والبطاقة، والأسئلة. ننسخ، ونغيّر التاريخ والمكان، ونراجع. لا نعيد الكتابة، ولا يُنسخ مسجّلو السنة الماضية سهواً.`,
        `**الزبون يوافق داخل الأداة:** على نص الدعوة، والقائمة، والبرنامج. ومع تاريخ واسم تختفي جملة «لم أقل هذا».`,
        `**عمال مؤقتون ليوم واحد.** يُفتح حسابهم في الصباح، ويعرض مكتب الاستقبال، ويُغلق في المساء.`,
        `**وفي النهاية يغادر الزبون ومعه بياناته،** في ملف يعرف كيف يفتحه.`,
      ], after: [
        `هل تريدون بيع هذا النظام لمنظمين آخرين؟ عندها يصبح الفصل بين الزبائن قلب المشروع: [بناء SaaS يبقى فيه كل زبون في بيته](${L.multi}). ولمعرفة من يرى ماذا مع حفظ الأثر، انظروا [الأدوار والسجل](${L.roles}).`,
      ] },
      { heading: 'الذكاء الاصطناعي يرتّب الأسئلة، ولا يحرس الباب', body: [
        `يستطيع أن يعيد إليكم ساعات. بشرط أن يبقى في المطبخ.`,
      ], list: [
        `**يقترح ملخصاً للبرنامج** بثلاث لغات. ويراجع كل متحدث ملخصه.`,
        `**يجمع أسئلة الجمهور.** أربعون سؤالاً في تسعة مواضيع، ومن يدير الجلسة يختار.`,
        `**يكتب مسودة رسالة** للأربعة والثمانين شخصاً في الورشة أ. ويقرؤها شخص، ويصححها، ويرسلها.`,
        `**ينبّه إلى تسجيلات متشابهة.** ويقرر شخص هل «Benali Y.» و«Ben Ali Yacine» شخص واحد أم اثنان.`,
      ], after: [
        `**ولا يقرر من يدخل.** فرفض شخص فعل له مسؤول وله سبب. ولا نعتمد التعرّف على الوجوه خياراً مبدئياً. هذا سؤال لمحامٍ أو محامية، حتى قبل أول تجربة. ورمز وابتسامة يؤديان العمل على أحسن وجه.`,
      ] },
      { heading: 'ما تعرفونه عن الناس، ومتى تنسونه', body: [
        `قائمة المشاركين تقول الكثير. من يعمل أين. ومن يهتم بأي مرض، أو بأي نقابة، أو بأي منافس. ومن طلب دخولاً بكرسي متحرك.`,
      ], list: [
        `**حاجات الدخول والوجبات** تُمحى فور انتهاء الفعالية. لم تعد لها فائدة.`,
        `**مرات المرور من الأبواب** تصبح مجاميع لكل ساعة. وتذهب الأسماء.`,
        `**الاسم والشهادة** يبقيان ما دامت الشهادة يجب أن تكون قابلة للتحقق.`,
        `**الموافقة على إعادة الاتصال** تُحفظ مع تاريخها ونصها الدقيق. لا موافقة، فلا رسالة في السنة القادمة.`,
        `**الملفات المصدَّرة** تشيخ في مجلدات التنزيل على ستة حواسيب. عدّوها أيضاً.`,
      ], after: [
        `كم من الوقت بالضبط؟ هذا يُقرَّر كتابياً مع مستشاركم. ثم تمحو الأداة وحدها، بما في ذلك النسخ الاحتياطية. أما مكان هذه البيانات فقرار مجاور: [خادم في الجزائر أم في أوروبا](${L.heberger}).`,
      ] },
      { heading: 'الرابط الذي ينتهي بـ 1042', body: [
        `يصلكم التأكيد. ينتهي العنوان بـ «inscription/1042». وبدافع الفضول تكتبون 1043. فيظهر اسم الشخص التالي وشركته ورقم هاتفه.`,
        `تصف OWASP، وهي مؤسسة تنشر أدلة في الأمن المعلوماتي، هذا بالضبط في [ورقتها عن المراجع المباشرة](${L.owasp}). وتوصي بأن نتحقق، عند كل وصول، من أن للشخص الحق في رؤية العنصر المطلوب. أما المعرّف الطويل المسحوب عشوائياً فيُضاف حاجزاً ثانياً، ولا يغني عن التحقق.`,
      ], list: [
        `**القائمة الكاملة لا تسافر عبر الرسائل.** نمنح حق دخول، ولا نمنح ملفاً. فحق الدخول يُغلق، والملف يبقى.`,
        `**من يعمل في الاستقبال يبحث ولا ينزّل.** هذان حقان مختلفان.`,
        `**كل تصدير يُسجَّل:** من، ومتى، وكم سطراً.`,
        `**الجهاز اللوحي الضائع** يمكن قطعه عن بُعد، ونسخة القائمة التي فيه مشفّرة.`,
      ] },
      { heading: 'بصراحة: لا تبنوا شيئاً إذا…', body: [
        `الصفحة الأمينة تقبل أن تغادروها بأيدٍ فارغة.`,
      ], list: [
        `**عندكم فعالية صغيرة واحدة في السنة.** استمارة، وقائمة، وشخصان لطيفان. وانتهى الأمر.`,
        `**فعاليتكم من النوع المعتاد.** لمؤتمر فيه تسجيلات ورمز عند الباب، قد تكفي منصة موجودة. جرّبوا اثنتين بأسمائكم الحقيقية، بالعربية والفرنسية، والشبكة مقطوعة.`,
        `**لا أحد يعرف بعد من يقرر.** فالبرنامج الذي ينتظر خمس موافقات ينتظر هو أيضاً.`,
        `**الفعالية بعد ثلاثة أسابيع.** خذوا أبسط أداة موجودة ودرّبوا فريق الاستقبال. ونبني للدورة القادمة.`,
        `**المشكلة الحقيقية في الملصق أو الموضوع أو التاريخ.** لا برنامج يملأ قاعة لا يهم موضوعها أحداً.`,
      ], after: [
        `وابدؤوا مع ذلك بشيء واحد، من دون شراء أي شيء: عند الباب القادم عدّوا الداخلين، واقسموا على عدد التسجيلات. دفتر وقلم رصاص. **ستكون عندكم نسبتكم، وهي أنفع رقم في هذه الصفحة كلها.**`,
      ] },
      { heading: 'نستعمل، أو نربط، أو نبني', body: [
        `ثلاث طرق، ويمكن الانتقال من واحدة إلى أخرى.`,
      ], list: [
        `**نستعمل** أداة موجودة، حين تكون قواعدنا قواعد الجميع. تحققوا من ثلاثة أشياء قبل التوقيع: التصدير الكامل، والعربية على البطاقة، والباب بلا شبكة.`,
        `**نربط،** حين تنقص قطعة. التسجيل موجود، لكن شاشات القاعات غائبة. وقائمة المنخرطين تعيش في برنامج آخر. وجسر متقن يغني عن ورشة بناء.`,
        `**نبني،** حين تكون الفعاليات مهنتنا، أو تكون قواعد الدخول خاصة بنا، أو ندير زبائن كثيرين، أو يكون البرنامج نفسه ما سنبيعه.`,
      ], after: [
        `وماذا عن تطبيق تنظيم الفعاليات الذي يحمّله الناس؟ ليوم واحد تكفي صفحة ويب تُفتح من الرمز: لا شيء يُثبَّت، ولا شيء يُحذف بعد ذلك. ويصبح التطبيق مبرراً حين يعود الناس، أو يبقون عدة أيام، عدة مرات في السنة، مع تواصل بين المشاركين. **أما الفريق فيستحق أداة حقيقية على جهاز لوحي منذ اليوم الأول.**`,
      ] },
      { heading: 'أربعة أرقام نقرؤها في المساء نفسه', body: [
        `لا الإعجابات ولا المشاهدات. بل هذه.`,
      ], preOrdered: [
        `**الأسماء التي لم يجدها الاستقبال،** مع أن أصحابها مسجّلون. هدفكم صفر.`,
        `**المقاعد الفارغة بينما كان أشخاص يُرفضون.** العددان معاً، لا أحدهما من دون الآخر.`,
        `**الوقت بين تغيير وآخر شخص وصله الخبر.** والساعة في اليد، عند لحظة 10:40.`,
        `**الأسطر التي أُعيدت كتابتها بعد الفعالية.** الرقم الجيد هو صفر، ويمكن التحقق منه بالنظر إلى من يتنهد صباح الأحد.`,
      ] },
      { heading: 'نتقدم بالأدلة، بقائمة السنة الماضية', body: [
        `لا تبدؤوا بالتطبيق ولا بلوحة القيادة. ابدؤوا بالباب.`,
      ], preOrdered: [
        `**قائمة السنة الماضية، نعيد تشغيلها.** تمرين مع فريق الاستقبال الحقيقي، وأسماء حقيقية كُتبت خطأً، وشبكة تُقطع عمداً في المنتصف. الدليل: كل من في القائمة نجده، وكل دخول موجود عند عودة الشبكة.`,
        `**التسجيل بحالاته السبع.** الدليل: هاتفان يطلبان آخر مكان في اللحظة نفسها، و«نعم» واحدة فقط.`,
        `**قائمة الانتظار وزر «لن أحضر».** الدليل: إلغاءات تجريبية، والاتصال بالأشخاص الصحيحين حسب الترتيب.`,
        `**البرنامج ذو المصدر الواحد.** الدليل: نغيّر قاعة، ثم نذهب لننظر إلى شاشة الباب والتقويم والهاتف.`,
        `**البطاقة.** الدليل: أطول اسم في قائمتكم، واسم عربي، ورمز مجعّد.`,
        `**العدّاد.** الدليل: شخص يعدّ بيده عند باب واحد، ثم نقارن.`,
        `**فضاء العارضين.** الدليل: جناحان يحاول كل منهما رؤية قائمة الآخر، فلا يستطيع.`,
        `**ثم فعالية حقيقية متوسطة الحجم،** والقائمة المطبوعة في ظرف، احتياطاً.`,
      ], after: [
        `يمكنكم التوقف بعد الدليل الأول. فهو يجيب وحده عن سؤال الثامنة وخمسين دقيقة.`,
      ] },
      { heading: 'صفحة لفريق الإعلام الآلي عندكم', body: [
        `تُقتطع وتوضع على المكتب المناسب.`,
      ], list: [
        `**التسجيل آلة حالات لها تاريخها.** كل انتقال يسجّل من، ومتى، ومن أين. نضيف ولا نعيد الكتابة.`,
        `**المكان يُحجز داخل معاملة واحدة.** أما التحقق ثم الكتابة في خطوتين فيعني منح الكرسي نفسه مرتين.`,
        `**رمز عشوائي أو موقَّع،** بلا بيانات شخصية. عشوائي نتحقق منه على الخادم، أو موقَّع كي يُعرف من دون شبكة. وخططوا لطريقة إلغائه.`,
        `**قائمة محلية وسجل للدخول،** يمكن إعادة إرساله بلا تكرار، ويُطابَق عند عودة الشبكة. ودخولان برمز واحد يصبحان تنبيهاً، لا ضياعاً.`,
        `**مصدر واحد للبرنامج،** وقرّاء في كل مكان: الصفحة، والتطبيق، والشاشة، والتقويم، والبطاقة.`,
        `**طابور رسائل** للإرسال، مع إعادة المحاولة بعد الفشل، وقفل يمنع الإرسال مرتين.`,
        `**أسماء موحّدة الشكل:** الصيغة التي كتبها الشخص، وصيغة بلا حركات ولا مسافات، ومفتاح صوتي باللاتينية والعربية. نعرض الأولى، ونبحث في الثلاث.`,
        `**تحديثات للتقويم** بمعرّف ثابت ورقم مراجعة يرتفع.`,
        `**طباعة البطاقات** من الجهاز اللوحي، مجرَّبة على طراز الطابعة نفسه ومع خط عربي مثبَّت.`,
        `**لحظة فتح التسجيل هي ساعة الذروة عندكم.** اختبروا الضغط قبل الإعلان لا أثناءه.`,
        `**تصدير كامل** يُقرأ في مكان آخر، وسجل تدقيق لا يستطيع أحد تعديله.`,
        `**وقت الخادم هو المرجع،** ووقت الجهاز يُسجَّل إلى جانبه.`,
      ] },
      { heading: 'صفحة ترسلونها، نفسها إلى كل الشركات', body: [
        `املؤوها جماعةً، ومعكم من يعمل في مكتب الاستقبال. وهو قبل غيره.`,
      ], preOrdered: [
        `**جملة اليوم التالي،** تلك التي تريدون أن تستطيعوا قولها.`,
        `**الحجم:** كم مسجّلاً، وكم قاعة، وكم فعالية في السنة، وكم زبوناً إن كنتم وكالة.`,
        `**نسبة الحضور التي قستموها،** أو الاعتراف بأنها ليست عندكم.`,
        `**من يوافق على التسجيل،** ومتى يكون ذلك تلقائياً.`,
        `**لغات** الموقع والرسائل والبطاقة.`,
        `**المكان:** الشبكة، والمقابس، وعدد الأبواب، والسعة المؤكدة كتابياً.`,
        `**ما تحمله البطاقة،** وما لا تحمله.`,
        `**الورشات،** وأماكنها، وماذا يحدث حين تُلغى واحدة.`,
        `**العارضون:** الخريطة، والفرق، والبيانات، والتصدير.`,
        `**ما نحتفظ به عن الأشخاص،** وإلى متى.`,
        `**الأدوات الموجودة:** ملف الزبائن، والمنخرطون، والمحاسبة، والمراسلة.`,
        `**الدليل الأول:** قائمتنا من السنة الماضية، وفريق استقبالنا، والشبكة مقطوعة.`,
      ], after: [
        `ستتشابه الأجوبة. وللمفاضلة بينها انظروا [مقارنة ثلاثة عروض](${L.cahier}).`,
      ] },
      { heading: 'أفضل الشركات لإنشاء برنامج إدارة الفعاليات في الجزائر', body: [
        `هذه الصفحة لا ترتّب أحداً. ولنقل أيضاً ما لا نعرفه: **لم نتحقق أي هذه الشركات سبق أن بنت برنامجاً للفعاليات.** هذه قوائم مع مصادرها، لتعرفوا إلى من ترسلون صفحتكم.`,
      ], list: [
        `**أداة خاصة بكم، على المقاس:** [تطوير البرمجيات على المقاس](${L.surMesure}).`,
        `**منصة تبيعونها للمنظمين:** [تطوير SaaS](${L.saasList}).`,
        `**صفحات تسجيل وموقع قبل كل شيء:** [وكالات الويب](${L.webList}).`,
        `**أجهزة لوحية في الاستقبال وتطبيق:** [تطوير تطبيقات الهاتف](${L.mobileList}).`,
        `**لرؤية كيف ينظّم الآخرون:** [المعارض والمؤتمرات والهاكاثونات](${L.evenements}).`,
        `**لرؤية ما يُحجز اليوم عبر الإنترنت:** [مواقع الحجز](${L.reservation}).`,
      ], after: [
        `ثم اطرحوا الأسئلة السبعة نفسها على كل واحدة، وعلينا نحن أيضاً.`,
      ], ordered: [
        `**«هذه عشرون اسماً من قائمتنا، نمليها عليكم بصوت عالٍ. اعثروا عليها.»** بالعربية والفرنسية.`,
        `**«سأقطع الشبكة. أدخلوا عشرة أشخاص، ثم أعيدوا تشغيلها.»**`,
        `**«مكتبان انقطع أحدهما عن الآخر، واستُعمل الرمز نفسه في الاثنين. ماذا يحدث؟»** احذروا جواب «هذا مستحيل».`,
        `**«غيّروا قاعة ورشة. أروني كل ما تغيّر، ومن وصله الخبر.»**`,
        `**«كم شخصاً في القاعة الآن؟»** انتبهوا: هل يأتيكم الجواب بعدد واحد أم بثلاثة.`,
        `**«ادخلوا بحساب عارض الجناح 14. ماذا يرى من الجناح 15؟»**`,
        `**«لفعالية مثل فعاليتنا، ما الذي لن تبنوه؟»**`,
      ] },
      { heading: 'Symloop: تعالوا بأسوأ قوائمكم كتابةً', body: [
        `Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. تبني برمجيات على المقاس، وتطبيقات iOS وAndroid، ومنصات ويب، وSaaS، و[أنظمة ذكاء اصطناعي](${L.ai})، منها ذكاء اصطناعي خاص، على خوادم الزبون أو في أوروبا.`,
        `وطريقتها في العمل أربعة أسطر.`,
      ], list: [
        `**نطاق مكتوب قبل البدء:** الأعداد الأربعة، والحالات، وقواعد الباب، وما لن يُنجز.`,
        `**عرض عملي كل أسبوعين.** أحضروا من يعمل في مكتب الاستقبال، ودعوه يتكلم أولاً.`,
        `**الشيفرة والحسابات باسم الزبون.** ولأي قاعدة أخرى، كمحو القوائم مثلاً، اطلبوا كتابتها في النطاق.`,
        `**تقييم 5.0 على Clutch،** تستطيعون قراءته في مصدره.`,
      ], after: [
        `انظروا [تطوير البرمجيات](${L.soft}) و[تطبيقات الهاتف](${L.mobile})، ثم [اكتبوا إلينا](${L.contact}) بثلاثة أعداد من آخر فعالية: من سجّلوا، ومن حضروا، ومن لم يجدهم الاستقبال. ولا ترسلوا القائمة نفسها في الرسالة الأولى. وإن كانت ورقة مطبوعة تكفيكم، فاطبعوها.`,
      ] },
      { heading: 'أسئلة تُطرح قبل فتح الأبواب', faq: [
        { q: 'هل يوجد برنامج مجاني لإدارة الفعاليات؟', a: `لاجتماع من أربعين شخصاً يكفي نموذج إلكتروني مجاني وقائمة مطبوعة. وانظروا إلى الحدود قبل الاعتماد على نسخة مجانية أوسع: عدد الأشخاص، وتصدير قائمتكم، والبطاقة بالعربية، والاستقبال بلا شبكة. وتصبح أداة خاصة بكم مبررة مع مئات الأشخاص، أو عدة قاعات، أو فعالية تتكرر.` },
        { q: 'كيف ندير تسجيل المشاركين خطوة بخطوة؟', a: `اكتبوا ما تريدون إثباته في اليوم التالي. واختصروا الاستمارة في الأسئلة المفيدة. وافتحوا التسجيل مع تأكيد فوري وإلغاء بحركة واحدة. واحتفظوا بقائمة انتظار. وقبل يومين اسألوا «هل ما زلتم قادمين؟» واتصلوا بالتالين. وعند الباب سجّلوا الدخول. وفي اليوم التالي قارنوا من سجّلوا بمن حضروا.` },
        { q: 'كيف نصنع بطاقة مشارك فيها رمز QR؟', a: `اسحبوا مرجعاً عشوائياً لكل شخص، ولا تضعوا في الرمز غيره: لا بيانات شخصية. واطبعوا الاسم كبيراً، ومعه الشركة والصفة. في مثالنا المركّب تترك هذه العناصر الأربعة 7.2 مم لارتفاع حروف الاسم. اطبعوا نسخة تجريبية، وجعّدوها، وامسحوها بالجهاز الذي سيُستعمل فعلاً.` },
        { q: 'ماذا نفعل مع من سجّلوا ولم يحضروا؟', a: `لا تلوموهم، بل احسبوا حسابهم. قيسوا نسبة الحضور عندكم، ثم اقبلوا تسجيلات أكثر قليلاً من المقاعد، من دون تجاوز السعة المرخصة أبداً. في مثالنا بنسبة 75%، يعطي 380 تسجيلاً لقاعة من 300 مقعد حضوراً متوقعاً من 285 شخصاً وخطر تجاوز 3.1%. وأضيفوا زر «لن أحضر» قبل يومين.` },
        { q: 'هل يعمل تسجيل الدخول من دون إنترنت؟', a: `نعم، إذا كانت القائمة على الجهاز مسبقاً، وكان كل دخول يُحفظ عليه قبل إرساله. جرّبوا والشبكة مقطوعة. ويبقى حد واحد: مكتبان انقطع أحدهما عن الآخر لا يستطيعان معرفة أن الرمز نفسه استُعمل مرتين. وشبكة محلية صغيرة بينهما تحل هذه الحالة، وإلا ظهر التكرار عند عودة الشبكة.` },
        { q: 'كيف نجد اسماً كُتب بالعربية أو بالفرنسية؟', a: `احتفظوا بالاسم كما يكتبه صاحبه، وابحثوا في صيغ مبسطة: بلا حركات، وبلا مسافات، ثم حسب النطق، بالحروف اللاتينية والعربية. في قائمتنا المركّبة من 24 سطراً، تجد الكتابة المطابقة 0 سطر، ويجد البحث المتقارب 4 أسطر. عندها اسألوا عن الشركة، من دون قراءة الأسماء بصوت عالٍ.` },
        { q: 'هل يمكن إدارة عدة قاعات وورشات محدودة الأماكن؟', a: `نعم، بشرط أن تكون لكل ورشة أماكنها وقائمتها، وأن يُحفظ البرنامج في مكان واحد. تنبّه الأداة إلى ورشتين متداخلتين، ولا تخبر إلا المعنيين بالتغيير. في مثالنا هم 84 شخصاً من 612، والرسالة إلى الجميع تزعج 528 شخصاً بلا سبب.` },
        { q: 'كيف يحصل العارضون على بيانات زوارهم؟', a: `يسمح الزائر بمسح رمزه ويوافق على الشاشة على ما سيُنقل. ويضيف العارض ملاحظة، ثم يصدّر في المساء قائمته هو، ولا قائمة غيرها. واطلبوا من محامٍ أو محامية تأكيد ما يحق للعارض أن يفعله بهذه البيانات، واكتبوه في نظام المعرض.` },
        { q: 'وإذا كان الدخول بمقابل؟', a: `هذا عمل آخر: دفع إلكتروني، وتذاكر، وإعادة بيع، ومراقبة عند الباب. وكله مشروح في [إنشاء منصة تذاكر في الجزائر](${L.billetterie}). والاثنان يتكاملان: منصة التذاكر تقول من دفع، وإدارة الفعاليات تقول من حضر، وفي أي قاعة، وماذا يحدث بعد ذلك.` },
        { q: 'هل يحتاج المشاركون إلى تطبيق على الهاتف؟', a: `ليوم واحد تكفي صفحة ويب تُفتح من الرمز: البرنامج، والخريطة، والتغييرات. ولا شيء يُثبَّت. ويصبح التطبيق مفيداً حين يعود الناس، أو يبقون عدة أيام ويريدون التواصل فيما بينهم. أما فريق الاستقبال فيحتاج إلى أداة على جهاز لوحي تعمل بلا شبكة.` },
        { q: 'كم شخصاً يمكن أن نستقبل، وأي تراخيص نحتاج؟', a: `هذه الصفحة لا تجيب عن ذلك، ولا البرنامج. سعة المكان، والتراخيص، والحق في تصوير المشاركين أو مراسلتهم بعد ذلك، تُطلب كتابياً: من الجهة المعنية، أو من إدارة المكان، أو من محامٍ أو محامية. وحين يصل الجواب، أدخلوا الحد في الأداة كي ترفض تجاوزه.` },
        { q: 'ماذا نحضّر قبل الاتصال بشركة؟', a: `قائمة آخر فعالية، تبقى عندكم للعرض الأول، بأسمائها المكتوبة خطأً. وعدد من سجّلوا وعدد من حضروا. والبرنامج، مع أماكن كل ورشة. وسعة المكان مؤكدة كتابياً. وبطاقة تعجبكم وأخرى لا تعجبكم. وأسوأ لحظة في السنة الماضية، في ثلاث جمل.` },
      ] },
    ],
    pullQuotes: [
      { after: 1, text: 'الورقة هي التسجيل. أما الحلوى فهي الشخص الذي يأتي.' },
      { after: 11, text: 'يُجرى التغيير مرة واحدة، في البرنامج.' },
      { after: 13, text: 'إن لم نعدّ من يخرجون، أعلنت الشاشة 552 شخصاً في قاعة فارغة.' },
    ],
    cta: { eyebrow: 'ضيوفكم وأبوابكم وقواعدكم', title: 'كم شخصاً حضر فعلاً؟', body: 'اكتبوا إلينا بثلاثة أعداد من آخر فعالية: من سجّلوا، ومن حضروا، ومن لم يجدهم الاستقبال. Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. نطاق مكتوب قبل البدء، وعرض عملي كل أسبوعين، والشيفرة والحسابات باسمكم.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.billetterie, kind: 'تذاكر', name: 'بيع الأماكن: الدفع والتذكرة والمراقبة' },
      { href: L.file, kind: 'طوابير', name: 'كم شباكاً نفتح، ومتى' },
      { href: L.horsligne, kind: 'بلا شبكة', name: 'الاستمرار حين تنقطع الشبكة' },
      { href: L.unclient, kind: 'تكرار', name: 'شخص واحد، وبطاقة واحدة، وثلاث كتابات' },
      { href: L.notifications, kind: 'رسائل', name: 'القناة المناسبة للرسالة المناسبة' },
      { href: L.vote, kind: 'جمعية عامة', name: 'التصويت عبر الإنترنت وقبول النتيجة' },
    ] },
  },
};

const KEYWORDS = "logiciel gestion événement, logiciel de gestion d'événement, logiciel gestion événementiel, logiciel événementiel, plateforme gestion événement, plateforme inscription événement, logiciel inscription événement, inscription en ligne événement, badge événement, badge QR code congrès, check-in événement, application événement, logiciel gestion congrès, logiciel gestion salon exposition, liste d'attente événement, logiciel agence événementielle, gestion événement algérie, event management software, event registration platform, event registration software, event check-in software, event badge, event app, conference management software, exhibition management software, event management software algeria, برنامج إدارة الفعاليات, نظام إدارة الفعاليات, تطبيق تنظيم الفعاليات, تسجيل المشاركين, بطاقة المشارك, برنامج إدارة المؤتمرات, برنامج إدارة المعارض, تنظيم الفعاليات الجزائر";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}

export async function getStaticProps({ locale }) {
  return { props: { ...(await serverSideTranslations(locale, ['common'])) } };
}
