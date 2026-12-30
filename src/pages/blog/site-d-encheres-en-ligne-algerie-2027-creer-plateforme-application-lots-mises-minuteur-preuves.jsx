import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/site-d-encheres-en-ligne-algerie-2027-creer-plateforme-application-lots-mises-minuteur-preuves.mjs';

const SLUG = 'site-d-encheres-en-ligne-algerie-2027-creer-plateforme-application-lots-mises-minuteur-preuves';
const FIGURES = ['scene', 'horloge', 'souffleur', 'guichet', 'salle'];
const DATE = '2026-12-25';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  topWeb: '/top-agences-creation-site-web-algerie/',
  surMesure: '/developpement-logiciel-sur-mesure-algerie/',
  topApp: '/top-entreprises-developpement-application-algerie/',
  saasList: '/developpement-saas-algerie/',
  payList: '/solutions-paiement-en-ligne-algerie/',
  smsList: '/api-sms-algerie/',
  autoList: '/sites-vente-voiture-algerie/',
  annonces: '/blog/comment-creer-un-site-d-annonces-en-algerie-2027-depot-d-annonce-moderation-fausses-annonces-recherche-mise-en-avant-comptes-pro/',
  marketplace: '/blog/creer-une-marketplace-en-algerie-2027-commission-tva-paiement-modele/',
  plateforme: '/blog/creer-une-plateforme-en-ligne-algerie-2027-marketplace-reservation-formation-saas-par-ou-commencer/',
  relation: '/blog/comment-creer-une-plateforme-de-mise-en-relation-algerie-2027-application-artisans-services-a-domicile-densite-verification-paiement-especes/',
  creneau: '/blog/meme-creneau-reserve-deux-fois-reservation-en-ligne-application-algerie-2027-creneaux-verrou-tenue-acompte-liste-d-attente-rappels/',
  paiement: '/blog/integrer-paiement-en-ligne-cib-edahabia-application-algerie-2027-page-de-paiement-confirmation-webhook-etats-de-commande-rapprochement-remboursement/',
  notif: '/blog/notifications-application-algerie-2027-push-sms-whatsapp-boite-in-app-quel-canal-pour-quel-message-pourquoi-elles-n-arrivent-pas-cout-par-envoi/',
  chat: '/blog/creer-une-application-de-chat-algerie-2027-messagerie-groupes-appels-hors-ligne-chiffrement/',
  tableau: '/blog/tableau-de-bord-temps-reel-gerant-algerie-2027-evenements-agregats-fraicheur-une-definition-par-chiffre-alertes-whatsapp/',
  secu: '/blog/comment-securiser-une-application-mobile-ou-web-en-algerie-2027-donnees-clients-acces-verifies-sur-le-serveur-mots-de-passe-haches-mises-a-jour/',
  heberger: '/blog/heberger-application-algerie-ou-europe-2027-ou-mettre-serveurs-et-donnees-latence-paiement-sauvegardes-reprise-montage-mixte/',
  showroom: '/blog/logiciel-gestion-showroom-automobile-algerie-2027-fiche-par-chassis-prix-de-revient-reservations-versements-jours-en-stock-marge-par-vehicule/',
  cahier: '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  arabe: '/blog/application-en-arabe-et-en-francais-algerie-2027-droite-a-gauche-chiffres-dates-polices-traductions-darija-ce-qu-on-construit/',
  roles: '/blog/roles-droits-journal-d-audit-application-algerie-2027-qui-voit-quoi-qui-modifie-quoi-qui-a-change-ce-prix-acces-par-agence-approbations/',
  otp: '/blog/connexion-otp-sms-whatsapp-application-algerie-2027-numero-de-telephone-code-cout-par-envoi-fraude-passkeys/',
  photos: '/blog/photos-qui-font-foi-application-algerie-2027-capture-compression-envoi-reprenable-stockage-objet-empreinte-horodatage-acces-signe/',
  // official pages, read on 25 December 2026
  ebay: 'https://www.ebay.com/help/buying/bidding/automatic-bidding?id=4014',
  roller: 'https://rollerauction.com/help/why-do-auctions-keep-extending',
  pg: 'https://www.postgresql.org/docs/current/explicit-locking.html',
  android: 'https://developer.android.com/reference/android/os/SystemClock',
  mdn: 'https://developer.mozilla.org/en-US/docs/Glossary/Idempotent',
  apns: 'https://developer.apple.com/documentation/usernotifications/sending-notification-requests-to-apns',
  woo: 'https://woocommerce.com/document/auctions-for-woocommerce/',
  hls: 'https://developer.apple.com/documentation/http-live-streaming/enabling-low-latency-http-live-streaming-hls',
};

const CONTENT = {
  fr: {
    kind: 'Enchères · Lots, mises, minuteur, preuves · Algérie · 2027',
    title: 'Site d’enchères en ligne en Algérie (2027) : créer une plateforme ou une application où personne ne peut contester le gagnant',
    dek: 'Un site d’enchères est calme pendant des jours, puis tout se décide dans les dix dernières secondes, par plusieurs personnes à la fois, sur des téléphones au réseau inégal. Montrer des lots est facile. Le vrai travail, c’est un résultat que personne ne peut discuter. Voici comment on le construit.',
    publishedAt: 'Décembre 2026', readTime: '25 min de lecture', author: 'Symloop', about: ['Site d’enchères', 'Site d’enchères en ligne', 'Créer un site d’enchères en ligne', 'Plateforme d’enchères en ligne', 'Application enchères', 'Logiciel enchères', 'Vente aux enchères en ligne en Algérie', 'Enchères de voitures', 'Mise automatique', 'Prolongation de la vente'],
    intro: [
      `**Un site d’enchères en ligne n’a qu’une promesse à tenir : à la fin, il y a un seul gagnant, et tout le monde peut vérifier pourquoi.** Les photos, les comptes, le paiement viennent autour. Si le résultat se discute, le reste ne sert à rien.`,
      `Vous voulez peut-être créer un site d’enchères en ligne, pour des véhicules, du matériel ou des objets de collection. Ou votre société vend de temps en temps des machines d’occasion ou des fins de série, et vous voulez que plusieurs acheteurs se départagent au grand jour. Ou vous menez déjà des ventes dans une salle, et vous voulez des enchérisseurs à distance. Cette page est pour vous trois.`,
      `**Si vous cherchez seulement une vente à laquelle assister, cette page ne vous aidera pas :** elle explique comment construire la plateforme, elle n’est pas un calendrier de ventes. Elle ne couvre que la technique. Qui peut organiser une vente, et à quelles conditions : faites-le vérifier par un avocat ou par le professionnel compétent avant le lancement. L’exemple qui suit est construit. Ses montants, en milliers de dinars, sont inventés pour le calcul. Ce ne sont pas des prix de marché. Les pages officielles citées ont été lues en décembre 2026.`,
    ],
    sections: [
      { heading: '« 660 » : deux gagnants pour un seul chariot', body: [
        `Voici la scène, construite pour l’exemple. Une société renouvelle son matériel et vend 12 lots : un chariot élévateur, un groupe électrogène, une fourgonnette de livraison, des rayonnages et huit autres. Le responsable ouvre un groupe de discussion, y met les photos et écrit : « Le chariot, jusqu’à 20 h. Le plus offrant l’emporte. »`,
        `Pendant quatre jours, presque rien. Puis, le dernier soir, dans la dernière minute : « 640 ». « 650 ». « Moi », écrit Sofiane, sans montant. À 19:59:52, Nadia et Lina écrivent toutes les deux « 660 ». À 19:59:58, Karim écrit « 670 », mais son réseau traîne, et le message arrive à 20:00:06.`,
        `Le responsable ferme « quand il a pu ». À 20:02:00, il écrit : « 660, vendu, bravo ! » Bravo à qui ? Sur le téléphone de Nadia, son 660 est au-dessus de celui de Lina. Sur le téléphone de Lina, c’est l’inverse. **Deux personnes ont gagné le même chariot, et une troisième montre l’heure de son message.**`,
        `Personne n’a triché. Personne n’a été négligent. Le groupe a fait ce qu’il sait faire : montrer des messages. Une enchère demande autre chose.`,
      ] },
      { heading: 'Plateforme d’enchères en ligne : ce que c’est, et ce que ce n’est pas', body: [
        `**Une plateforme d’enchères en ligne reçoit des offres sur un lot, les accepte une par une selon des règles écrites à l’avance, ferme à une heure qu’elle seule décide, et garde la preuve de tout.** Trois mots comptent : règles, heure, preuve.`,
        `Beaucoup de projets partent de travers parce que l’on commande autre chose.`,
      ], list: [
        `**Ce n’est pas un site d’annonces.** Une annonce met deux personnes en contact, qui discutent ensuite en privé. Si c’est ce qu’il vous faut, voyez [comment créer un site d’annonces](${L.annonces}).`,
        `**Ce n’est pas une boutique.** Dans une boutique, le prix est écrit et le premier qui paie emporte l’article. Pour plusieurs vendeurs et un catalogue permanent, voyez [créer une marketplace](${L.marketplace}).`,
        `**Ce n’est pas une page avec un minuteur.** Un minuteur est un dessin. Ce qui compte est derrière : qui décide que c’est fini, et comment.`,
      ], after: [
        `Si vous hésitez encore entre ces familles, commencez par [quelle plateforme construire et par où commencer](${L.plateforme}). Les pages que vous ouvrirez ensuite n’auront plus le même sens.`,
      ] },
      { heading: 'Six messages, trois façons de vendre', body: [
        `Reprenons les six messages du dernier soir, avec leurs heures d’envoi et d’arrivée. Rien ne change dans la liste. Seule la façon de tenir la vente change.`,
        `**Choisissez une façon, et comptez les raquettes levées.** Une raquette levée est une personne qui croit avoir gagné.`,
      ], visual: 'scene', after: [
        `Le cas du milieu est le plus intéressant. Le site est joli, il a un minuteur, et il donne même le bon nom : Karim, à 670. Mais chaque téléphone suit sa propre montre. À zéro, chacun annonce la victoire à son propriétaire. **Un beau site sans horloge commune fait 3 gagnants là où le groupe en faisait 2.**`,
        `Avec une seule horloge et une seule file, le résultat est le même, Karim à 670, mais cette fois il tient. Le premier 660 est accepté. Le second, reçu 0,3 seconde plus tard, obtient tout de suite « il faut 670 », car 660 + 10 = 670. Et le message de Karim arrive avant la fin, puisque la fin a bougé. Nous y venons.`,
        `Chaque blessure de cette soirée est fermée par une chose précise.`,
      ], ordered: [
        `**« Il était quelle heure ? »** Une seule horloge officielle, celle du serveur.`,
        `**« Qui a dit 660 le premier ? »** Une seule file par lot, une mise acceptée à la fois.`,
        `**« J’allais répondre ! »** Une fin qui recule quand une mise arrive tard.`,
        `**« J’étais sur la route. »** Un maximum, donné à l’avance.`,
        `**« Prouve-le. »** Un journal que personne ne peut réécrire.`,
        `**« Et maintenant ? »** Une clôture qui a une suite, écrite avant la vente.`,
      ] },
      { heading: 'Cinq façons de tenir une vente, et pour qui', body: [
        `« Enchère » cache cinq mécaniques. Choisissez avant de dessiner un écran, car elles n’ont ni les mêmes boutons ni les mêmes litiges.`,
      ], preOrdered: [
        `**La vente montante avec une fin.** Le prix monte pendant des jours, puis le lot ferme. C’est la plus connue. Elle convient au matériel, aux véhicules, aux objets de collection, et à une première version.`,
        `**La vente en salle avec des enchérisseurs à distance.** Une personne au marteau, un public, et des gens derrière leur écran. Pour ceux qui savent déjà animer une salle.`,
        `**Le prix qui descend.** On part haut, le prix baisse à intervalles réguliers, le premier qui dit oui emporte. Rapide, utile pour des lots semblables ou des fins de série.`,
        `**Les offres scellées.** Chacun remet une offre que personne ne voit. Tout s’ouvre à la même heure. Bien pour une machine rare et quelques acheteurs sérieux.`,
        `**L’enchère inversée.** Ici, c’est vous qui achetez. Des fournisseurs invités baissent leur offre pour un besoin écrit. L’écran doit rappeler ce qui est compris, sinon on compare des choses différentes.`,
      ], after: [
        `Le reste de cette page suit la première, la vente montante. Les fondations sont communes aux cinq : une horloge, une file, un journal.`,
      ] },
      { heading: 'Enchères de voitures, matériel, collection : ce qui change', body: [
        `Le moteur est le même. La fiche et la fin ne le sont pas.`,
      ], list: [
        `**Véhicules.** L’acheteur veut le numéro de châssis, le kilométrage vu sur une photo du compteur, le démarrage à froid en vidéo, et l’état des papiers dit en mots simples. Si vous gérez aussi un parc à la vente, voyez [le logiciel de showroom automobile](${L.showroom}). Pour connaître ce qui existe déjà, voici [les sites de vente de voitures](${L.autoList}).`,
        `**Matériel professionnel.** Il pèse lourd. La question n’est pas seulement « combien ? », mais « qui le charge, et quand ? ». Le créneau d’enlèvement fait partie du lot.`,
        `**Objets de collection.** Tout est dans le détail : la marque sous le pied, la restauration ancienne. Il faut un zoom et une question à l’expert.`,
        `**Fins de série et surplus.** Beaucoup de lots qui se ressemblent. Ils ne doivent pas fermer tous à la même seconde : échelonnez-les, un lot par minute par exemple, pour que les perdants du premier aient une chance sur le suivant.`,
      ], after: [
        `Pour un entrepreneur, un conseil : **une seule famille d’objets, et une première vente réussie.** Un site d’enchères avec trois lots oubliés et aucun enchérisseur fait fuir pour longtemps. Le problème de réunir les deux côtés est le même que dans toute [plateforme de mise en relation](${L.relation}).`,
      ] },
      { heading: 'La page du lot : dire la fissure avant les autres', body: [
        `Un acheteur qui découvre un défaut le jour de l’enlèvement ne se plaint pas de la machine. Il se plaint de vous. La page du lot sert à éviter cette conversation.`,
      ], preOrdered: [
        `**Des photos dans un ordre fixe.** Les quatre côtés, la plaque, le compteur, l’intérieur, puis les défauts, de près. Pour des photos qui font foi, avec leur date, voyez [les photos dans une application](${L.photos}).`,
        `**Un encadré « ce qui ne va pas ».** La fourche tordue, la batterie fatiguée. S’il est vide, l’application demande : « Vraiment rien ? »`,
        `**Les documents,** téléchargeables, avec la date de chacun.`,
        `**La visite :** des créneaux, une adresse, une personne.`,
        `**Les questions, avec la réponse visible par tous.** Celui qui apprend par téléphone que le moteur a été changé a un avantage. Une réponse donnée à un seul doit apparaître pour tous.`,
        `**Les règles du lot :** prix de départ, pas de mise, réserve ou non, heure de fin, prolongation, délai d’enlèvement.`,
      ], after: [
        `**Une page de lot se fige à la première mise.** On peut ajouter une précision, datée et signalée à ceux qui ont déjà misé. On ne remplace pas une photo en silence.`,
      ] },
      { heading: 'La mise : un pas, un minimum, une question', body: [
        `L’enchérisseur ne devrait jamais calculer. L’écran affiche le prix actuel, la prochaine mise possible et un gros bouton qui porte le montant : « Miser 660 ». Pas « Miser ».`,
      ], list: [
        `**Le pas.** Dans l’exemple, 10. Si le prix est à 650, la mise suivante est au moins 650 + 10 = 660. Beaucoup de ventes utilisent un petit pas en bas et un plus grand en haut. Écrivez le tableau, montrez-le.`,
        `**Le minimum vient du serveur.** Le prix a pu changer pendant que l’on tapait. La mise de 660 envoyée quand le prix est déjà à 660 est refusée, avec le nouveau minimum, sans reproche.`,
        `**Le grand saut.** Quelqu’un tape 6 600 au lieu de 660. 6 600 ÷ 660 = 10 : dix fois trop. L’écran s’arrête et demande : « Vous proposez 6 600. La mise minimale est 660. C’est bien cela ? » On ne bloque pas une mise forte, on la fait confirmer.`,
        `**Le retrait.** Peut-on retirer une mise ? Décidez-le avant, écrivez-le, appliquez-le à tous. Par exemple : jamais, ou seulement avec l’accord de l’organisateur, et avec une ligne dans le journal. La pire règle est celle que l’on invente à 19 h 59.`,
      ], after: [
        `Sur l’écran, montrez aussi où l’on en est, avec un mot et une forme : « Vous êtes en tête », « Vous êtes dépassé ». Jamais une couleur seule.`,
      ] },
      { heading: 'Une seule horloge : celle du serveur', body: [
        `Regardez l’heure sur trois téléphones autour de vous. Ils ne sont pas d’accord. C’est normal : [l’heure d’un téléphone Android peut être réglée par son propriétaire ou par le réseau, et elle peut sauter en avant ou en arrière](${L.android}), dit la documentation officielle.`,
        `Le minuteur affiché n’est donc qu’une image de la vraie heure. Voici comment elle reste fidèle.`,
      ], preOrdered: [
        `**Le téléphone demande l’heure au serveur** en ouvrant le lot, et mesure le temps de l’aller-retour.`,
        `**Il calcule l’écart** entre sa montre et celle du serveur, puis compte avec un chronomètre interne que personne ne peut régler.`,
        `**Il vérifie souvent,** et tout de suite quand l’application revient à l’écran.`,
        `**Il n’a jamais le dernier mot.** À zéro, il écrit « on vérifie », pas « vendu ». C’est le serveur qui ferme.`,
      ], after: [
        `Prenons un téléphone en avance de 8 secondes. Sa montre dit 20:00:05, le serveur dit 19:59:57. Un mauvais site affiche « terminé » et cache le bouton. Un bon site affiche « 3 secondes », et la mise passe.`,
        `Pour que tout le monde voie le prix bouger sans recharger la page, le serveur garde une connexion ouverte avec chaque écran, celle des [applications de chat](${L.chat}). Elle sert à montrer. Elle ne sert pas à décider.`,
      ] },
      { heading: 'Deux mises dans la même seconde : une file par lot', body: [
        `Lina et Nadia ont dit 660 à la même seconde. Pour des humains, c’est une égalité. Pour un serveur, non : l’un des deux messages est arrivé le premier.`,
        `**Imaginez un guichet par lot, avec une seule file.** Une personne avance, on lit le prix, on accepte ou on refuse, on écrit, puis la suivante avance. Personne n’est servi pendant que le guichet écrit. Le chariot et la fourgonnette ont chacun leur guichet, donc ils ne s’attendent pas.`,
        `Sans file, deux demandes lisent « 650 » au même instant, trouvent toutes les deux que 660 est correct, et sont acceptées toutes les deux. C’est le même piège que [le créneau réservé deux fois](${L.creneau}).`,
        `Pour votre informaticien, en une phrase : dans une transaction, on verrouille la ligne du lot, on relit le prix et l’heure de fin, on écrit la mise et le nouveau prix, on valide. Dans PostgreSQL par exemple, SELECT FOR UPDATE fait que [les autres demandes sur la même ligne attendent la fin de la transaction en cours](${L.pg}).`,
        `**La règle à écrire dans vos conditions : l’ordre est celui de la réception par le serveur,** pas celui de l’envoi. C’est la seule heure que l’on peut prouver.`,
      ] },
      { heading: 'La fin qui recule : une minute de silence', body: [
        `Une fin fixe récompense le doigt le plus rapide. On attend, caché, et l’on mise à deux secondes du bout. Le vendeur perd les réponses que les autres auraient données.`,
        `La règle qui corrige cela tient en une ligne : **une mise acceptée dans la dernière minute donne une nouvelle minute.** La vente finit donc après une minute entière sans personne. Ce n’est pas une idée neuve. Une maison de ventes l’explique ainsi à ses acheteurs : [une mise dans la dernière minute remet le minuteur à une minute, jusqu’à une minute complète sans nouvelle mise](${L.roller}).`,
        `**Déplacez l’arrivée de la dernière mise.** Cette fois, c’est le groupe électrogène. Lina mise 310. Nadia répondra 320, 20 secondes après. Karim répondra 330, 35 secondes après Nadia. Sofiane voudra dire 340, mais 70 secondes après Karim.`,
      ], visual: 'horloge', after: [
        `À 10 secondes de la fin, la mise de Lina porte la fin à 20:00:50. Nadia répond à 20:00:10, Karim à 20:00:45, et la vente finit à 20:01:45. Karim gagne à 330. Le 340 de Sofiane serait arrivé à 20:01:55 : trop tard, et cette fois personne ne peut dire qu’il n’a pas eu le temps.`,
        `Sans prolongation, la même soirée s’arrête à 310, et Nadia n’a rien pu dire. **Faites glisser le curseur d’un bout à l’autre : avec la règle, le gagnant ne change jamais.** Sans elle, c’est Lina, Nadia ou Karim, selon la seconde.`,
        `Trois réglages restent à choisir : la durée de la fenêtre, le temps ajouté, et une limite éventuelle au nombre de prolongations. Si vos lots ferment l’un après l’autre, décidez aussi si un lot qui dure pousse les suivants.`,
      ] },
      { heading: 'La mise maximale : enchérir sans rester devant l’écran', body: [
        `Karim était sur la route, avec un réseau qui traîne. Pourquoi l’obliger à surveiller un écran à 20 h ? Il peut dire son maximum le matin, et laisser la plateforme miser pour lui, juste ce qu’il faut.`,
        `eBay l’explique depuis longtemps à ses acheteurs : vous donnez le montant le plus élevé que vous acceptez de payer, et [le site mise pour vous par paliers, seulement jusqu’à votre limite](${L.ebay}). Au théâtre, c’est le souffleur : il parle à la place de l’absent, et la salle n’entend que ce qui est nécessaire.`,
        `**Changez le maximum de Nadia.** Le lot est la fourgonnette, départ à 600, pas de 10. Ses rivaux font toujours les trois mêmes offres.`,
      ], visual: 'souffleur', after: [
        `Voici la règle, telle qu’il faut l’écrire. **Chaque montant entré est un maximum.** Le plus haut maximum est en tête, et le prix affiché est le deuxième maximum plus un pas, sans jamais dépasser le premier. Suivons-la avec un maximum de 750.`,
      ], ordered: [
        `**Nadia entre 750.** Elle est seule : le prix reste à 600.`,
        `**Karim propose 640.** 640 + 10 = 650. Nadia est en tête à 650, Karim lit qu’il est dépassé.`,
        `**Lina propose 690.** 690 + 10 = 700. Nadia toujours, à 700.`,
        `**Karim propose 720.** 720 + 10 = 730. Nadia gagne à 730, et 750 − 730 = 20 : une marge que personne n’a vue.`,
        `**Avec un maximum de 720, il y a égalité avec Karim.** Le maximum entré le premier passe devant : Nadia gagne, à 720.`,
        `**Avec 700, elle perd.** Karim emporte à 700 + 10 = 710, pas à 720. Lui aussi profite de la règle.`,
      ] },
      { heading: 'La réserve : montrée, cachée, mais jamais floue', body: [
        `La réserve est le prix sous lequel le vendeur garde son lot. Elle peut être montrée ou cachée. Les deux se défendent, à condition que l’écran parle clairement.`,
      ], list: [
        `**Montrée,** elle évite des mises inutiles. Un simple prix de départ fait souvent le même travail.`,
        `**Cachée,** elle laisse le jeu commencer. L’écran doit alors dire « réserve non atteinte », puis « réserve atteinte », au moment exact où cela change.`,
        `**Non atteinte à la fin,** le lot n’est pas vendu. Dites la suite : le vendeur peut proposer le lot au dernier enchérisseur, ou le remettre dans une prochaine vente.`,
      ], after: [
        `**La réserve s’écrit avant l’ouverture.** Si le vendeur peut la baisser pendant la vente, le journal le montre et l’écran l’annonce. La monter en cours de route ne devrait pas être possible du tout.`,
      ] },
      { heading: 'Le réseau coupe à 19 h 59 : trois états, et la vérité', body: [
        `Un parking souterrain, un village, un forfait épuisé. Votre plateforme doit supposer que le réseau va trahir au pire moment, et ne jamais laisser une personne dans le doute.`,
        `L’écran d’une mise n’a que trois états. **Envoyée :** on attend. **Acceptée :** le serveur l’a dit, avec le montant et l’heure. **Refusée :** avec la raison et le nouveau minimum. Tant que le serveur n’a pas répondu, on n’écrit pas « bravo ».`,
        `**Choisissez une panne.** Vous misez 160 sur les rayonnages.`,
      ], visual: 'guichet', after: [
        `Le secret est un numéro. Avant de partir, la mise reçoit le sien, le 41 dans l’exemple. Si la réponse se perd ou si le bouton est pressé deux fois, le téléphone renvoie le même numéro, et le serveur répète sa réponse au lieu d’écrire une seconde mise. Il faut le construire, car le web ne le fait pas seul : envoyer un formulaire deux fois [n’est pas garanti sans effet double](${L.mdn}).`,
        `Et après une vraie coupure de 20 secondes ? Rien n’est parti. Au retour, le prix est à 170. Le téléphone ne renvoie pas une vieille mise dans votre dos : il montre le nouveau prix et propose 180. **C’est vous qui décidez, avec le bon chiffre sous les yeux.**`,
        `Une enchère ne peut pas se jouer entièrement hors ligne, à la différence d’un inventaire ou d’une visite de chantier. Mais les lots, les photos et les documents peuvent attendre dans le téléphone : voyez [l’application hors ligne](${L.horsligne}).`,
      ] },
      { heading: '« Vous êtes dépassé » : prévenir sans harceler', body: [
        `Le message le plus utile d’une application d’enchères tient en une ligne : le lot, le nouveau prix, un bouton pour répondre. Envoyé quinze fois en une minute, il fait supprimer l’application.`,
      ], list: [
        `**Un seul message par lot et par moment calme.** Dans la dernière minute, pour celui qui regarde, tout se passe à l’écran, sans notification.`,
        `**Des rappels choisis :** « le lot 7 ferme dans une heure », pour ceux qui l’ont demandé.`,
        `**Le SMS pour l’important seulement :** vous avez gagné, votre créneau d’enlèvement. Voici [les fournisseurs d’API SMS](${L.smsList}).`,
        `**La boîte de messages dans l’application** garde tout, même ce que le téléphone n’a pas affiché.`,
      ], after: [
        `**Ne promettez jamais qu’une notification arrivera.** Apple décrit son propre service comme un service « au mieux » : certaines notifications [peuvent être freinées, mises en attente et, dans certains cas, ne pas être remises](${L.apns}). C’est une raison de plus de proposer le maximum. Le choix du canal est détaillé dans [les notifications d’une application](${L.notif}).`,
      ] },
      { heading: 'Qui a le droit de lever la raquette ?', body: [
        `Tout le monde peut regarder. Miser engage. Entre les deux, il faut une porte, et vous choisissez sa hauteur.`,
      ], preOrdered: [
        `**Un compte et un numéro vérifié.** C’est le minimum. Un code reçu par SMS, un numéro, une personne. Les pièges sont dans [la connexion par code](${L.otp}).`,
        `**L’accord de l’organisateur.** L’acheteur demande à participer, vous acceptez à la main. Simple, et très bien pour une société qui vend douze machines à des professionnels qu’elle connaît.`,
        `**Une garantie avant de miser.** Un montant déposé ou bloqué, rendu à ceux qui ne gagnent pas. Techniquement, c’est un état de plus sur le compte : demandée, reçue, rendue, retenue. Il faut une règle et un responsable pour chaque passage.`,
      ], after: [
        `Nous ne donnons ici ni montant ni règle juridique. Demandez au professionnel qui vérifie votre vente ce que vous pouvez exiger, garder et rembourser. Côté logiciel, retenez une chose : **la porte se franchit avant la dernière minute.** Personne ne doit remplir un formulaire à 19 h 59.`,
      ] },
      { heading: 'Le vendeur qui mise sur son propre lot', body: [
        `Chaque acheteur y pense. Votre plateforme doit y penser avant lui.`,
        `Le cas simple se bloque : un compte vendeur ne peut pas miser sur ses lots. Le cas difficile est celui du cousin, ou du deuxième téléphone. Là, le logiciel ne sait pas. Il peut seulement remarquer.`,
      ], list: [
        `**Deux comptes qui se répondent toujours,** sur les lots du même vendeur, et dont l’un ne gagne jamais.`,
        `**Le même téléphone, ou la même connexion,** pour le vendeur et pour un enchérisseur. Une famille ou un bureau peut l’expliquer.`,
        `**Un compte créé le matin** qui pousse un seul lot, puis disparaît.`,
      ], after: [
        `**Un signal va à une personne, pas à une sanction.** Elle regarde le journal, elle appelle, elle décide, et sa décision est écrite. Un message automatique du genre « compte suspect » envoyé à tort coûte plus de confiance qu’un appel de vérification.`,
      ] },
      { heading: 'Huit réclamations, cinq règles', body: [
        `Mettons la plateforme à l’épreuve. Après la vente, huit personnes se lèvent dans la salle. Chacune a une réclamation, construite pour l’exemple.`,
        `**Allumez et éteignez les règles.** Une raquette levée est un litige encore ouvert.`,
      ], visual: 'salle', after: [
        `Avec l’accès vérifié, la prolongation et le journal, 4 litiges sur 8 sont réglés. Ajoutez la réserve écrite et la confirmation des grands sauts : 7 sur 8. Remarquez que deux litiges ont besoin de deux règles à la fois. Une réserve écrite sans journal ne prouve pas quand elle a été changée.`,
        `**Et le numéro 8 reste debout, quoi que vous fassiez.** « La fissure n’était pas dite. » Aucune règle de mise ne répare une page de lot incomplète. 8 − 7 = 1, et ce dernier litige se règle avec une photo, avant l’ouverture.`,
      ] },
      { heading: 'Le journal : rejouer la vente et retrouver le même gagnant', body: [
        `Pour chaque demande reçue, acceptée ou refusée, le journal garde une ligne : le numéro de la mise, le lot, le compte, le montant, l’heure de réception, la réponse, et l’heure de fin après cette réponse. On ajoute des lignes. On n’en modifie aucune, on n’en efface aucune.`,
        `Voici celui du chariot, dans l’exemple. Prix de départ 640, fin prévue à 20:00:00.`,
      ], preOrdered: [
        `**19:59:11, Nadia, 640 :** acceptée. Fin à 20:00:11.`,
        `**19:59:32, Karim, 650 :** acceptée. Fin à 20:00:32.`,
        `**19:59:41, Sofiane, sans montant :** refusée. La fin ne bouge pas.`,
        `**19:59:52,6, Lina, 660 :** acceptée. Fin à 20:00:52,6.`,
        `**19:59:52,9, Nadia, 660 :** refusée, il faut 670.`,
        `**20:00:06, Karim, 670 :** acceptée. Fin à 20:01:06.`,
        `**20:01:06, le serveur :** lot fermé. Karim, 670.`,
      ], after: [
        `**La preuve est là : donnez ces lignes à un programme qui repart de zéro et applique les règles, il doit trouver Karim, 670, 20:01:06.** S’il trouve autre chose, il y a un défaut, et vous l’apprenez avant votre client. On rejoue chaque vente, toutes les nuits, sans personne.`,
        `Qui peut lire ? Le public voit les montants et les heures, avec un numéro à la place du nom. Chaque enchérisseur voit ses propres lignes. L’organisateur voit tout. Et même un administrateur ne peut pas réécrire : le principe est expliqué dans [rôles, droits et journal](${L.roles}).`,
      ] },
      { heading: 'Après le marteau', body: [
        `Beaucoup de projets s’arrêtent au mot « vendu ». Pour l’acheteur, tout commence.`,
      ], preOrdered: [
        `**Un seul message de victoire,** au gagnant, avec le lot, le montant et la suite. Un message poli aux autres, avec les lots semblables encore ouverts.`,
        `**Un récapitulatif** que les deux parties peuvent relire : le lot tel qu’il était décrit, la mise, l’heure.`,
        `**Le paiement.** Par carte CIB ou Edahabia, par virement avec un justificatif, ou à l’enlèvement, selon vos règles. L’application attend la confirmation du système de paiement, jamais celle de l’écran du client : voyez [intégrer le paiement en ligne](${L.paiement}) et [les solutions de paiement](${L.payList}).`,
        `**Le créneau d’enlèvement.** Un quai, un chariot pour charger, une heure. Le gagnant choisit parmi les heures libres.`,
        `**La remise.** Trois photos, un nom, une signature sur le téléphone, et le lot est clos.`,
      ], after: [
        `**Et si le gagnant ne répond plus ?** La règle est écrite avant la vente. Par exemple : un délai, un rappel, puis le lot est proposé au suivant, à son propre montant, ou remis en vente. Dans l’exemple du chariot, si Karim disparaît, la suivante est Lina, à 660, parce qu’elle était la première à 660. Sans journal, vous seriez de retour dans le groupe de discussion.`,
      ] },
      { heading: 'Une salle, une caméra et des gens à distance', body: [
        `Vous menez déjà des ventes en public et vous voulez des enchérisseurs de Sétif, d’Oran ou de Lyon. Le piège est la vidéo.`,
        `**L’image arrive en retard.** Apple le dit de sa propre technique de diffusion : elle [a longtemps préféré la fiabilité à la rapidité, et son mode rapide ramène le retard au niveau de la télévision](${L.hls}). Celui qui mise d’après l’image mise donc sur le passé.`,
      ], list: [
        `**La vidéo montre l’ambiance. Le prix voyage à part,** par un canal direct, et s’affiche au-dessus de l’image.`,
        `**Un clerc dans la salle saisit chaque mise criée.** Salle et internet passent par la même file. C’est cette file qui décide, pas l’oreille.`,
        `**Le marteau est un bouton.** « Une fois, deux fois » s’affiche à l’écran, et le serveur ferme quand la personne au marteau appuie.`,
        `**Un écran face à elle** montre les mises à distance, en gros. Sinon, elle les oublie, et les absents ne reviennent pas.`,
        `**Si la vidéo tombe, la vente peut continuer. Si la file tombe, on s’arrête,** on l’annonce, et l’on reprend au dernier prix écrit.`,
      ] },
      { heading: 'Quarante curieux pendant des jours, des centaines en une minute', body: [
        `Une boutique reçoit ses visiteurs tout au long de la journée. Un site d’enchères reçoit les siens à 19 h 59. Votre serveur dort quatre jours, puis doit courir.`,
        `Comptons, avec des nombres construits. 300 téléphones regardent le même lot, et 6 mises sont acceptées dans la dernière minute. Chaque mise doit être montrée à tout le monde : 300 × 6 = 1 800 messages, pour un seul lot. Ce n’est pas énorme, si c’est prévu.`,
      ], list: [
        `**Séparez regarder et miser.** Les pages et les photos viennent d’un cache. La file des mises a sa propre place, que les curieux ne peuvent pas remplir.`,
        `**Échelonnez les fins de lots.** Douze lots à 20:00:00, c’est douze fois la foule au même instant.`,
        `**Répétez avant.** Des téléphones simulés misent tous ensemble dans les dix dernières secondes, deux fois plus nombreux que ce que vous espérez.`,
        `**Prévoyez le report.** Si la plateforme elle-même tombe pendant la dernière minute, la règle doit le dire : la fin est repoussée pour tous, et tous sont prévenus.`,
      ], after: [
        `Où mettre ces serveurs ? La distance ajoute un petit retard, et l’horloge unique rend la chose supportable. Le choix entre Algérie et Europe est traité dans [héberger son application](${L.heberger}). Côté accès et mots de passe, voyez [sécuriser une application](${L.secu}).`,
      ] },
      { heading: 'Site web ou application enchères ?', body: [
        `Commencez par le site si vos ventes sont rares. Un lien dans un message, le lot s’ouvre, on regarde, on crée un compte. Personne n’installe une application pour acheter un seul chariot.`,
      ], list: [
        `**Le site suffit** pour une société qui vend du matériel quelques fois par an, pour des offres scellées, pour une première version.`,
        `**L’application devient utile** quand les gens reviennent chaque semaine : alertes sur une marque, dernière minute suivie d’une main, photos prises par les vendeurs.`,
        `**Les deux partagent le même compte.** On regarde sur l’ordinateur du bureau, on répond depuis le téléphone. Si l’on est dépassé sur l’un, l’autre le dit aussi.`,
      ], after: [
        `**Un seul moteur derrière.** Si le site et l’application calculent chacun le minimum, ils finiront par ne plus être d’accord, et ce sera dans la dernière minute.`,
        `En Algérie, prévoyez l’arabe et le français dès le premier écran. En arabe, la page se lit de droite à gauche, mais « 19:59:52 » et « 660 » gardent leur sens. Un minuteur retourné par erreur ruine une vente. Les détails sont dans [une application en arabe et en français](${L.arabe}).`,
      ] },
      { heading: 'Qui fait quoi', body: [
        `Cinq rôles, et le plus important est ce que chacun ne peut pas faire.`,
      ], list: [
        `**Le visiteur** regarde les lots, pose une question, suit une vente. Il ne mise pas.`,
        `**L’enchérisseur** mise, donne un maximum, voit ses propres lignes. Il ne voit jamais le maximum d’un autre.`,
        `**Le vendeur** prépare ses lots et fixe sa réserve avant l’ouverture. Il ne mise pas sur ses lots et ne connaît pas les maximums.`,
        `**L’organisateur** ouvre, accepte les participants, traite les signaux, annonce un report. Il ne change pas une mise.`,
        `**Le support** aide quelqu’un à retrouver son compte. Il ne mise jamais à sa place, même au téléphone, même à 19 h 59.`,
      ], after: [
        `Pendant la vente, l’organisateur a besoin d’un écran à lui : lots ouverts, personnes connectées, demandes refusées et pourquoi, retard du réseau. Il ressemble à [un tableau de bord en temps réel](${L.tableau}).`,
      ] },
      { heading: 'Où l’IA aide, et où une règle vaut mieux', body: [
        `L’IA est utile avant et après la vente. Pendant, elle se tait.`,
      ], list: [
        `**Écrire la fiche.** À partir de dix photos, elle propose un titre, une marque, un état, et demande ce qui manque : « Je ne vois pas le compteur. » Le vendeur relit et signe.`,
        `**Remarquer l’inhabituel.** Deux comptes liés par leur façon de miser, un lot dont le prix de départ n’a pas de sens. Elle le montre à une personne, avec ses raisons.`,
        `**Trier les questions.** Regrouper vingt fois « l’essai est-il possible ? » en une seule question, avec une réponse écrite par vous.`,
      ], after: [
        `Partout ailleurs, prenez une règle. « Une mise doit dépasser le prix d’un pas. » « La dernière minute se prolonge. » Une règle se lit, se teste, et se défend devant quelqu’un en colère.`,
        `**L’IA ne désigne jamais le gagnant.** Elle ne refuse pas une mise, ne ferme pas un compte, ne change pas une heure. Si les données de vos acheteurs doivent rester chez vous, un modèle privé peut tourner sur vos serveurs ou en Europe : voyez [notre travail sur l’IA](${L.ai}).`,
      ] },
      { heading: 'Script, extension, logiciel enchères prêt, ou plateforme à vous', body: [
        `Soyons francs : une solution prête suffit à beaucoup de gens. Elle existe sous trois formes : un service en ligne qui héberge votre vente, un script que l’on installe, une extension ajoutée à une boutique.`,
        `Les bonnes vont loin. La documentation d’une extension pour WooCommerce, par exemple, décrit [la prolongation en fin de vente, la mise automatique jusqu’à un maximum et l’historique des mises](${L.woo}). Si vous vendez vingt lots par an depuis une boutique qui existe déjà, essayez cette voie d’abord.`,
        `Passez une heure avec la démonstration, deux téléphones et ces questions.`,
      ], preOrdered: [
        `**« Quelle horloge ferme le lot ? »** Avancez l’heure d’un téléphone et regardez.`,
        `**« La fin recule-t-elle ? De combien, et jusqu’à quand ? »**`,
        `**« Que se passe-t-il si deux personnes misent ensemble ? »** Faites-le.`,
        `**« Une mise peut-elle être supprimée, et cela laisse-t-il une trace ? »**`,
        `**« L’arabe est-il complet, de droite à gauche, minuteur compris ? »**`,
        `**« Puis-je exporter le journal entier,** avec les refus et les heures ? »`,
        `**« Quels paiements utilisés en Algérie sont acceptés ? »**`,
        `**« Qui met à jour, et depuis quand la dernière version existe-t-elle ? »** Une extension abandonnée devient une porte ouverte.`,
      ], after: [
        `**Une plateforme à vous se justifie** quand la vente est votre métier, quand il faut une salle et internet ensemble, des garanties, plusieurs vendeurs, vos propres règles d’enlèvement, ou un lien avec votre logiciel de stock. Pour un service vendu à d’autres organisateurs, regardez du côté du [développement SaaS](${L.saasList}).`,
      ] },
      { heading: 'Construire, une preuve après l’autre', body: [
        `Créer un site d’enchères en ligne ne commence pas par la page d’accueil. Cela commence par un seul lot, laid, et trente téléphones.`,
      ], preOrdered: [
        `**Un lot, trente téléphones de test, un gagnant.** Tous misent dans les dix dernières secondes. Preuve : un seul gagnant, et le journal rejoué donne le même.`,
        `**L’horloge.** Preuve : trois téléphones volontairement déréglés affichent les mêmes secondes restantes.`,
        `**La prolongation et le maximum.** Preuve : les tableaux de cette page, refaits par la plateforme, chiffre pour chiffre.`,
        `**Le mauvais réseau.** Preuve : on coupe, on double, on ralentit, et aucune mise n’est écrite deux fois ni annoncée à tort.`,
        `**La page du lot et les comptes.** Preuve : un vendeur qui n’a jamais vu le système prépare trois lots seul, en arabe ou en français.`,
        `**L’après-vente.** Preuve : un gagnant paie, choisit son heure, repart avec sa machine, et un autre disparaît sans que personne n’improvise.`,
        `**La foule.** Preuve : une répétition avec deux fois plus de monde que prévu.`,
        `**Une vraie vente, petite, entre gens que vous connaissez.** Preuve : le lendemain, personne n’appelle pour contester.`,
      ], after: [
        `Vous voyez l’ordre. **Ce qui peut être contesté passe avant ce qui peut être admiré.** Le beau design vient ensuite, et il a droit à tout son soin.`,
      ] },
      { heading: 'Une page à envoyer à trois sociétés', body: [
        `Recopiez, complétez, envoyez la même à chacune. Vous recevrez enfin des réponses comparables.`,
      ], preOrdered: [
        `**Ce que vous vendez,** et trois lots réels avec leurs photos, dont un avec un défaut.`,
        `**La forme de vente :** montante, en salle, descendante, scellée ou inversée.`,
        `**Le rythme :** combien de lots par vente, combien de ventes par an, combien de personnes au dernier moment.`,
        `**Qui vend :** vous seul, ou plusieurs vendeurs.`,
        `**Qui peut miser :** compte vérifié, accord à la main, garantie.`,
        `**Vos règles :** pas de mise, prolongation, réserve, retrait, gagnant absent. Écrivez même celles dont vous doutez.`,
        `**Le paiement et l’enlèvement,** tels que vous les imaginez.`,
        `**Les langues,** et les téléphones de vos acheteurs.`,
        `**Ce qui existe déjà :** site, logiciel de stock, liste d’acheteurs.`,
        `**Votre pire souvenir de vente,** en cinq lignes. C’est souvent la partie la plus utile.`,
        `**La première preuve demandée :** un lot, trente téléphones, un gagnant, un journal rejoué.`,
      ], after: [
        `Pour aller plus loin et comparer trois devis, voyez [le cahier des charges d’une application](${L.cahier}).`,
      ] },
      { heading: 'Les meilleures entreprises pour créer un site d’enchères en Algérie', body: [
        `Nous ne classons personne ici. Voici des listes qui citent leurs sources, puis sept questions valables pour toutes les sociétés.`,
      ], list: [
        `**Pour un site :** les [agences de création de site web](${L.topWeb}).`,
        `**Pour une plateforme avec ses propres règles :** le [développement de logiciel sur mesure](${L.surMesure}).`,
        `**Pour une application Android et iPhone :** les [entreprises de développement d’applications](${L.topApp}).`,
        `**Pour vendre l’outil à d’autres organisateurs :** le [développement SaaS](${L.saasList}).`,
        `**Pour le paiement :** les [solutions de paiement en ligne](${L.payList}).`,
      ], after: [
        `Posez ces questions à chacune, la nôtre comprise.`,
      ], ordered: [
        `**« Deux personnes misent 660 en même temps. Montrez-moi l’écran des deux. »**`,
        `**« J’avance l’heure de mon téléphone. Que se passe-t-il ? »**`,
        `**« Une mise arrive à deux secondes de la fin. Et ensuite ? »**`,
        `**« Je coupe le réseau juste après avoir appuyé. Ai-je misé, oui ou non ? »**`,
        `**« Rejouez la vente devant moi à partir du journal. »**`,
        `**« Le gagnant ne répond plus. Que fait l’application ? »**`,
        `**« Au nom de qui sont le code, les comptes et les données ? »** Au vôtre, par écrit.`,
      ] },
      { heading: 'Symloop : on commence par un lot et trente téléphones', body: [
        `Symloop est une société de logiciel à Alger et à Sétif, avec plus de 100 projets livrés. Elle construit des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA.`,
        `Voici ce que vous recevez.`,
      ], list: [
        `**Un périmètre écrit avant de commencer :** la forme de vente, les règles de mise, les rôles, et ce qui attendra la deuxième version.`,
        `**Une démonstration toutes les deux semaines.** Vous misez vous-même, avec votre propre téléphone, sur vos propres lots.`,
        `**Le code et les comptes à votre nom.**`,
        `**Une IA privée si vous en avez besoin,** sur vos serveurs ou en Europe.`,
        `**Une note de 5,0 sur Clutch,** à lire par vous-même.`,
      ], after: [
        `Voyez notre travail sur le [développement de logiciels](${L.soft}) et les [applications mobiles](${L.mobile}). Puis [écrivez-nous](${L.contact}) avec trois lots et votre pire souvenir de vente. Si une extension prête suffit à votre cas, nous vous le dirons.`,
      ] },
      { heading: 'Questions fréquentes', faq: [
        { q: 'Comment créer un site d’enchères en ligne en Algérie ?', a: `Choisissez d’abord la forme de vente et une seule famille d’objets. Écrivez les règles : pas de mise, prolongation, réserve, gagnant absent. Construisez ensuite un lot avec l’horloge du serveur, une file et un journal, et testez-le avec trente téléphones. Les conditions pour organiser une vente se vérifient avec un professionnel compétent avant le lancement.` },
        { q: 'Existe-t-il un script ou un logiciel d’enchères gratuit ?', a: `Il existe des scripts, des extensions et des services prêts, certains avec une version gratuite. Pour quelques lots par an, cela peut suffire. Vérifiez l’horloge utilisée, la prolongation, l’arabe de droite à gauche, l’export du journal, les paiements utilisés en Algérie et la date de la dernière mise à jour.` },
        { q: 'Que faire contre les mises de dernière seconde ?', a: `Faites reculer la fin. Une mise acceptée dans la dernière minute donne une nouvelle minute, et le lot ferme après une minute entière sans mise. Chacun a le temps de répondre. La mise maximale complète la règle : elle répond pour ceux qui ne sont pas devant l’écran.` },
        { q: 'Que se passe-t-il si deux personnes misent le même montant en même temps ?', a: `La première mise reçue par le serveur est acceptée. La seconde est refusée aussitôt, avec le nouveau minimum. Pour des mises maximales égales, celle qui a été entrée la première passe devant. Les deux règles doivent être écrites dans les conditions de la vente.` },
        { q: 'Et si mon réseau coupe pendant l’enchère ?', a: `Une mise ne compte que lorsque le serveur l’a acceptée. L’écran doit dire clairement : envoyée, acceptée ou refusée. Si la réponse se perd, le téléphone redemande avec le même numéro, et rien n’est écrit deux fois. Avec un réseau incertain, donnez votre maximum à l’avance.` },
        { q: 'Comment fonctionne la mise automatique ?', a: `Vous entrez le montant le plus élevé que vous acceptez. La plateforme mise pour vous, un pas au-dessus des autres, sans dépasser votre limite. Dans notre exemple construit, un maximum de 750 gagne à 730, parce que la meilleure offre concurrente était de 720 et que le pas est de 10.` },
        { q: 'Faut-il un site ou une application d’enchères ?', a: `Le site suffit pour des ventes occasionnelles : un lien, et l’on regarde. L’application devient intéressante quand les mêmes personnes reviennent souvent et veulent des alertes. Dans les deux cas, gardez un seul compte et un seul moteur, pour que le prix soit le même partout.` },
        { q: 'Peut-on demander une garantie avant de laisser miser ?', a: `Techniquement, oui : le compte passe par des états comme demandée, reçue, rendue ou retenue, et seul un compte en règle peut miser. L’accord à la main de l’organisateur est une solution plus simple. Ce que vous avez le droit d’exiger ou de garder se vérifie avec un professionnel compétent.` },
        { q: 'Comment les acheteurs paient-ils après la vente ?', a: `Par carte CIB ou Edahabia si le paiement en ligne est intégré, par virement avec un justificatif, ou au moment de l’enlèvement. L’important est que l’application attende la confirmation du système de paiement, puis propose un créneau pour venir chercher le lot.` },
        { q: 'Le site d’enchères peut-il être en arabe et en français ?', a: `Oui, et il vaut mieux le prévoir dès le premier écran. Chacun choisit sa langue, et tous misent sur les mêmes lots. Vérifiez en arabe le sens de lecture, mais aussi le minuteur et les montants, qui doivent garder leur ordre normal.` },
        { q: 'Peut-on faire des enchères de voitures avec la même plateforme ?', a: `Oui. Le moteur est identique, la page du lot change : numéro de châssis, photo du compteur, vidéo du démarrage, défauts, visite et état des papiers. Faites fermer les véhicules l’un après l’autre plutôt que tous ensemble. Les règles propres à la vente de véhicules se vérifient avec un professionnel.` },
        { q: 'Quelle est la meilleure entreprise pour créer un site d’enchères en Algérie ?', a: `Celle qui vous montre deux mises identiques arrivant ensemble, une fin qui recule, une coupure de réseau sans doute possible, et une vente rejouée à partir de son journal. Comparez trois sociétés avec les sept questions de cette page. Symloop, à Alger et à Sétif, répond aux mêmes.` },
      ] },
    ],
    pullQuotes: [
      { after: 2, text: 'Un minuteur est un dessin. Ce qui compte, c’est qui décide que c’est fini.' },
      { after: 9, text: 'La vente ne finit pas à 20 h. Elle finit quand plus personne ne répond.' },
      { after: 17, text: 'Un gagnant que l’on ne peut pas recalculer n’est qu’une opinion.' },
    ],
    cta: { eyebrow: 'Du premier lot au journal rejoué', title: 'Quelle vente ne voulez-vous plus jamais revivre ?', body: 'Racontez-la-nous, avec trois lots et leurs photos. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: L.annonces, kind: 'Annonces', name: 'Créer un site d’annonces : dépôt, vérification, recherche' },
      { href: L.marketplace, kind: 'Marketplace', name: 'Créer une marketplace : vendeurs, commission, paiement' },
      { href: L.creneau, kind: 'Réservation', name: 'Le même créneau réservé deux fois : le verrou' },
      { href: L.paiement, kind: 'Paiement', name: 'Intégrer le paiement CIB et Edahabia' },
      { href: L.notif, kind: 'Notifications', name: 'Push, SMS, boîte de messages : quel canal choisir' },
      { href: L.showroom, kind: 'Automobile', name: 'Logiciel de showroom : une fiche par châssis' },
    ] },
  },
  en: {
    kind: 'Auctions · Lots, bids, timer, proof · Algeria · 2027',
    title: 'Auction website in Algeria (2027): building an online auction platform or app where nobody can dispute the winner',
    dek: 'An auction website is quiet for days, then everything is decided in the last ten seconds, by several people at once, on phones with uneven networks. Showing lots is easy. The real work is a result nobody can argue with. Here is how it is built.',
    publishedAt: 'December 2026', readTime: '25 min read', author: 'Symloop', about: ['Auction website', 'Auction website development', 'Auction app development', 'Online auction platform', 'Online auction in Algeria', 'Auction software', 'Car auctions', 'Maximum bid', 'Auction time extension', 'Timed auction'],
    intro: [
      `**An auction website has only one promise to keep: at the end there is a single winner, and everybody can check why.** Photos, accounts and payment come around it. If the result can be argued with, the rest is worth nothing.`,
      `Perhaps you want to launch an online auction platform, for vehicles, equipment or collectibles. Or your company sells used machines or end-of-line stock from time to time, and you want several buyers to settle it in the open. Or you already run sales in a room, and you want bidders who are far away. This page is for all three of you.`,
      `**If you are only looking for a sale to attend, this page will not help you:** it explains how to build the platform, it is not a calendar of sales. It covers the technical side only. Who may organise a sale, and under which conditions: have that checked by a lawyer or the competent professional before launch. The example that follows is constructed. Its amounts, in thousands of dinars, are invented for the arithmetic. They are not market prices. The official pages quoted were read in December 2026.`,
    ],
    sections: [
      { heading: '“660”: two winners for one forklift', body: [
        `Here is the scene, constructed for the example. A company is renewing its equipment and selling 12 lots: a forklift, a generator, a delivery van, some shelving and eight others. The manager opens a chat group, posts the photos and writes: “The forklift, until 8 p.m. Highest offer takes it.”`,
        `For four days, almost nothing. Then, on the last evening, in the last minute: “640”. “650”. “Me”, writes Sofiane, with no amount. At 19:59:52, Nadia and Lina both write “660”. At 19:59:58, Karim writes “670”, but his network is slow, and the message arrives at 20:00:06.`,
        `The manager closes “when I got the chance”. At 20:02:00 comes the message: “660, sold, well done!” Well done to whom? On Nadia’s phone, her 660 sits above Lina’s. On Lina’s phone, it is the other way round. **Two people have won the same forklift, and a third is showing the time a message was sent.**`,
        `Nobody cheated. Nobody was careless. The group did what it knows how to do: show messages. An auction asks for something else.`,
      ] },
      { heading: 'Online auction platform: what it is, and what it is not', body: [
        `**An online auction platform receives bids on a lot, accepts them one at a time under rules written in advance, closes at a time that it alone decides, and keeps the proof of everything.** Three words matter: rules, time, proof.`,
        `Many projects start badly because something else was ordered.`,
      ], list: [
        `**It is not a classifieds site.** A listing puts two people in touch, who then talk in private. If that is what you need, see [how to build a classifieds site](${L.annonces}).`,
        `**It is not a shop.** In a shop the price is written, and the first to pay takes the item. For several sellers and a permanent catalogue, see [building a marketplace](${L.marketplace}).`,
        `**It is not a page with a timer.** A timer is a drawing. What matters is behind it: who decides that it is over, and how.`,
      ], after: [
        `If you still hesitate between these families, start with [which platform to build and where to begin](${L.plateforme}). The pages you open next will read differently.`,
      ] },
      { heading: 'Six messages, three ways to sell', body: [
        `Take the six messages of the last evening, with the times they were sent and received. Nothing changes in the list. Only the way the sale is run changes.`,
        `**Choose a way, and count the raised paddles.** A raised paddle is a person who believes they have won.`,
      ], visual: 'scene', after: [
        `The middle case is the most interesting one. The site is handsome, it has a timer, and it even gives the right name: Karim, at 670. But each phone follows its own clock. At zero, each one announces the victory to its owner. **A handsome site with no shared clock makes 3 winners where the group made 2.**`,
        `With one clock and one queue, the result is the same, Karim at 670, but this time it holds. The first 660 is accepted. The second, received 0.3 seconds later, is told at once “670 needed”, because 660 + 10 = 670. And Karim’s message arrives before the end, since the end has moved. We are coming to that.`,
        `Each wound of that evening is closed by one precise thing.`,
      ], ordered: [
        `**“What time was it?”** One official clock, the server’s.`,
        `**“Who said 660 first?”** One queue per lot, one bid accepted at a time.`,
        `**“I was about to answer!”** An end that moves later when a bid comes late.`,
        `**“I was on the road.”** A maximum, given in advance.`,
        `**“Prove it.”** A journal nobody can rewrite.`,
        `**“And now what?”** A closing with a sequel, written before the sale.`,
      ] },
      { heading: 'Five ways to run a sale, and who they suit', body: [
        `“Auction” hides five mechanisms. Choose before drawing a screen, because they have neither the same buttons nor the same disputes.`,
      ], preOrdered: [
        `**The rising sale with an end.** The price climbs for days, then the lot closes. It is the best known. It suits equipment, vehicles, collectibles, and a first version.`,
        `**The room sale with remote bidders.** Someone with a hammer, an audience, and people behind their screens. For those who already know how to run a room.`,
        `**The falling price.** You start high, the price drops at regular intervals, the first to say yes takes it. Quick, useful for similar lots or end-of-line stock.`,
        `**Sealed offers.** Everyone hands in an offer that nobody sees. All of them open at the same time. Good for a rare machine and a few serious buyers.`,
        `**The reverse auction.** Here, you are the buyer. Invited suppliers lower their offer for a written need. The screen must repeat what is included, otherwise different things are being compared.`,
      ], after: [
        `The rest of this page follows the first one, the rising sale. The foundations are common to all five: a clock, a queue, a journal.`,
      ] },
      { heading: 'Car auctions, equipment, collectibles: what changes', body: [
        `The engine is the same. The lot page and the ending are not.`,
      ], list: [
        `**Vehicles.** The buyer wants the chassis number, the mileage seen on a photo of the dashboard, the cold start on video, and the state of the papers in plain words. If you also manage a stock of cars for sale, see [car showroom software](${L.showroom}). To know what already exists, here are [the car sales sites](${L.autoList}).`,
        `**Professional equipment.** It is heavy. The question is not only “how much?” but “who loads it, and when?”. The collection slot is part of the lot.`,
        `**Collectibles.** Everything is in the detail: the mark under the base, the old restoration. You need a zoom and a question to the expert.`,
        `**End-of-line and surplus stock.** Many lots that look alike. They must not all close in the same second: stagger them, one lot a minute for instance, so that those who lost the first have a chance on the next.`,
      ], after: [
        `One piece of advice for an entrepreneur: **a single family of objects, and a first sale that goes well.** An auction website with three forgotten lots and no bidders keeps people away for a long time. Bringing the two sides together is the same problem as in any [matching platform](${L.relation}).`,
      ] },
      { heading: 'The lot page: mention the crack before others do', body: [
        `A buyer who discovers a defect on collection day does not complain about the machine. He complains about you. The lot page exists to avoid that conversation.`,
      ], preOrdered: [
        `**Photos in a fixed order.** The four sides, the plate, the meter, the inside, then the defects, close up. For photos that count as evidence, with their date, see [photos in an application](${L.photos}).`,
        `**A box called “what is wrong with it”.** The bent fork, the tired battery. If it is empty, the application asks: “Really nothing?”`,
        `**The documents,** downloadable, with the date of each one.`,
        `**The visit:** time slots, an address, a person.`,
        `**The questions, with the answer visible to all.** The one who learns by phone that the engine was replaced has an advantage. An answer given to one must appear for everyone.`,
        `**The rules of the lot:** opening price, bid step, reserve or not, closing time, extension, collection deadline.`,
      ], after: [
        `**A lot page freezes at the first bid.** A clarification can be added, dated, and signalled to those who have already bid. A photo is never replaced in silence.`,
      ] },
      { heading: 'The bid: a step, a minimum, a question', body: [
        `The bidder should never have to calculate. The screen shows the current price, the next possible bid and a large button that carries the amount: “Bid 660”. Not “Bid”.`,
      ], list: [
        `**The step.** In the example, 10. If the price is 650, the next bid is at least 650 + 10 = 660. Many sales use a small step at the bottom and a larger one at the top. Write the table, show it.`,
        `**The minimum comes from the server.** The price may have changed while someone was typing. A bid of 660 sent when the price is already 660 is refused, with the new minimum and without reproach.`,
        `**The large jump.** Someone types 6,600 instead of 660. 6,600 ÷ 660 = 10: ten times too much. The screen stops and asks: “You are offering 6,600. The minimum bid is 660. Is that right?” A strong bid is not blocked, it is confirmed.`,
        `**Withdrawal.** Can a bid be withdrawn? Decide it before, write it down, apply it to everyone. For example: never, or only with the organiser’s agreement, and with a line in the journal. The worst rule is the one invented at 19:59.`,
      ], after: [
        `On the screen, also show where the person stands, with a word and a shape: “You are leading”, “You have been outbid”. Never a colour alone.`,
      ] },
      { heading: 'One single clock: the server’s', body: [
        `Look at the time on three phones around you. They do not agree. That is normal: [the clock of an Android phone can be set by its owner or by the network, and it can jump backwards or forwards](${L.android}), says the official documentation.`,
        `So the timer on display is only an image of the real time. Here is how it stays faithful.`,
      ], preOrdered: [
        `**The phone asks the server for the time** when it opens the lot, and measures how long the round trip took.`,
        `**It works out the gap** between its clock and the server’s, then counts with an internal stopwatch that nobody can set.`,
        `**It checks often,** and immediately when the application comes back to the screen.`,
        `**It never has the last word.** At zero it writes “checking”, not “sold”. The server does the closing.`,
      ], after: [
        `Take a phone that runs 8 seconds ahead. Its clock says 20:00:05, the server says 19:59:57. A bad site shows “finished” and hides the button. A good site shows “3 seconds”, and the bid goes through.`,
        `So that everybody sees the price move without reloading the page, the server keeps a connection open with each screen, the same kind used by [chat applications](${L.chat}). It is there to show. It is not there to decide.`,
      ] },
      { heading: 'Two bids in the same second: one queue per lot', body: [
        `Lina and Nadia said 660 in the same second. For humans, that is a tie. For a server it is not: one of the two messages arrived first.`,
        `**Picture one ticket window per lot, with a single queue.** One person steps forward, the price is read, the bid is accepted or refused, it is written down, then the next steps forward. Nobody is served while the window is writing. The forklift and the van each have their own window, so they do not wait for each other.`,
        `Without a queue, two requests read “650” at the same instant, both find that 660 is correct, and both are accepted. It is the same trap as [the slot booked twice](${L.creneau}).`,
        `For your IT person, in one sentence: inside a transaction, lock the lot’s row, read the price and closing time again, write the bid and the new price, commit. In PostgreSQL for instance, SELECT FOR UPDATE makes [other requests on the same row wait for the current transaction to end](${L.pg}).`,
        `**The rule to write in your conditions: the order is the order of receipt by the server,** not of sending. It is the only time that can be proved.`,
      ] },
      { heading: 'The end that moves later: one minute of silence', body: [
        `A fixed end rewards the fastest finger. People wait, hidden, and bid two seconds before the close. The seller loses the answers others would have given.`,
        `The rule that corrects this fits on one line: **a bid accepted in the last minute gives a new minute.** So the sale ends after a full minute with nobody. It is not a new idea. One auction house explains it to its buyers this way: [a bid in the final minute resets the timer to one minute, until one full minute passes with no new bids](${L.roller}).`,
        `**Move the arrival of the last bid.** This time it is the generator. Lina bids 310. Nadia will answer 320, 20 seconds after. Karim will answer 330, 35 seconds after Nadia. Sofiane will want to say 340, but 70 seconds after Karim.`,
      ], visual: 'horloge', after: [
        `At 10 seconds from the end, Lina’s bid moves the end to 20:00:50. Nadia answers at 20:00:10, Karim at 20:00:45, and the sale ends at 20:01:45. Karim wins at 330. Sofiane’s 340 would have arrived at 20:01:55: too late, and this time nobody can say there was no time.`,
        `Without the extension, the same evening stops at 310, and Nadia could say nothing. **Slide the cursor from one end to the other: with the rule, the winner never changes.** Without it, the winner is Lina, Nadia or Karim, depending on the second.`,
        `Three settings remain to be chosen: the length of the window, the time added, and a possible limit on the number of extensions. If your lots close one after another, decide too whether a lot that drags on pushes the next ones.`,
      ] },
      { heading: 'The maximum bid: bidding without watching the screen', body: [
        `Karim was on the road, with a slow network. Why force him to watch a screen at 8 p.m.? He can state his maximum in the morning, and let the platform bid for him, just as much as needed.`,
        `eBay has long explained this to its buyers: you give the highest amount you are willing to pay, and [the site bids for you in steps, only up to your limit](${L.ebay}). In a theatre, that is the prompter: the voice that speaks for the absent one, while the room hears only what is necessary.`,
        `**Change Nadia’s maximum.** The lot is the delivery van, opening at 600, with a step of 10. Her rivals always make the same three offers.`,
      ], visual: 'souffleur', after: [
        `Here is the rule, as it should be written. **Every amount entered is a maximum.** The highest maximum leads, and the displayed price is the second maximum plus one step, never going above the first. Let us follow it with a maximum of 750.`,
      ], ordered: [
        `**Nadia enters 750.** She is alone: the price stays at 600.`,
        `**Karim offers 640.** 640 + 10 = 650. Nadia leads at 650, Karim reads that he is outbid.`,
        `**Lina offers 690.** 690 + 10 = 700. Still Nadia, at 700.`,
        `**Karim offers 720.** 720 + 10 = 730. Nadia wins at 730, and 750 − 730 = 20: a margin nobody saw.`,
        `**With a maximum of 720, she ties with Karim.** The maximum entered first goes ahead: Nadia wins, at 720.`,
        `**With 700, she loses.** Karim takes it at 700 + 10 = 710, not at 720. He benefits from the rule as well.`,
      ] },
      { heading: 'The reserve: shown, hidden, but never vague', body: [
        `The reserve is the price below which the seller keeps the lot. It can be shown or hidden. Both can be defended, provided the screen speaks clearly.`,
      ], list: [
        `**Shown,** it avoids pointless bids. A simple opening price often does the same work.`,
        `**Hidden,** it lets the game begin. The screen must then say “reserve not met”, then “reserve met”, at the exact moment that changes.`,
        `**Not met at the end,** the lot is not sold. Say what follows: the seller may offer the lot to the last bidder, or put it back in a later sale.`,
      ], after: [
        `**The reserve is written before opening.** If the seller can lower it during the sale, the journal shows it and the screen announces it. Raising it along the way should not be possible at all.`,
      ] },
      { heading: 'The network drops at 19:59: three states, and the truth', body: [
        `An underground car park, a village, an exhausted data plan. Your platform must assume the network will fail at the worst moment, and never leave a person in doubt.`,
        `The screen of a bid has only three states. **Sent:** we are waiting. **Accepted:** the server said so, with the amount and the time. **Refused:** with the reason and the new minimum. As long as the server has not answered, nobody writes “well done”.`,
        `**Choose a failure.** You are bidding 160 on the shelving.`,
      ], visual: 'guichet', after: [
        `The secret is a number. Before leaving, the bid receives its own, number 41 in the example. If the answer is lost or the button is pressed twice, the phone sends the same number again, and the server repeats its answer instead of writing a second bid. This has to be built, because the web does not do it alone: sending a form twice [is not guaranteed to have no double effect](${L.mdn}).`,
        `And after a real cut of 20 seconds? Nothing went out. On return, the price is 170. The phone does not send an old bid behind your back: it shows the new price and suggests 180. **You decide, with the right figure in front of you.**`,
        `An auction cannot be played entirely offline, unlike a stock count or a site visit. But the lots, photos and documents can wait inside the phone: see [the offline application](${L.horsligne}).`,
      ] },
      { heading: '“You have been outbid”: telling without pestering', body: [
        `The most useful message of an auction app fits on one line: the lot, the new price, a button to answer. Sent fifteen times in a minute, it gets the app deleted.`,
      ], list: [
        `**A single message per lot and per quiet moment.** In the last minute, for someone who is watching, everything happens on the screen, with no notification.`,
        `**Chosen reminders:** “lot 7 closes in one hour”, for those who asked.`,
        `**SMS for what matters only:** you have won, your collection slot. Here are [the SMS API providers](${L.smsList}).`,
        `**The inbox inside the application** keeps everything, even what the phone did not display.`,
      ], after: [
        `**Never promise that a notification will arrive.** Apple describes its own service as “best-effort”: some notifications [may be throttled, held back and, in some cases, not delivered](${L.apns}). One more reason to offer the maximum. The choice of channel is detailed in [application notifications](${L.notif}).`,
      ] },
      { heading: 'Who has the right to raise a paddle?', body: [
        `Everybody may look. Bidding commits you. Between the two there must be a door, and you choose its height.`,
      ], preOrdered: [
        `**An account and a verified number.** That is the minimum. One code by SMS, one number, one person. The traps are in [signing in with a code](${L.otp}).`,
        `**The organiser’s agreement.** The buyer asks to take part, you accept by hand. Simple, and very good for a company selling twelve machines to professionals it knows.`,
        `**A guarantee before bidding.** An amount deposited or blocked, given back to those who do not win. Technically, it is one more state on the account: requested, received, returned, kept. Each change needs a rule and a person in charge.`,
      ], after: [
        `We give neither an amount nor a legal rule here. Ask the professional who checks your sale what you may require, keep and refund. On the software side, remember one thing: **the door is passed before the last minute.** Nobody should be filling in a form at 19:59.`,
      ] },
      { heading: 'The seller who bids on their own lot', body: [
        `Every buyer thinks of it. Your platform must think of it first.`,
        `The simple case is blocked: a seller’s account cannot bid on its own lots. The difficult case is the cousin, or the second phone. There, the software does not know. It can only notice.`,
      ], list: [
        `**Two accounts that always answer each other,** on the same seller’s lots, one of which never wins.`,
        `**The same phone, or the same connection,** for the seller and for a bidder. A family or an office may explain it.`,
        `**An account created in the morning** that pushes a single lot, then disappears.`,
      ], after: [
        `**A signal goes to a person, not to a penalty.** They look at the journal, they call, they decide, and the decision is written down. An automatic “suspicious account” message sent by mistake costs more trust than a phone call to check.`,
      ] },
      { heading: 'Eight complaints, five rules', body: [
        `Let us put the platform to the test. After the sale, eight people stand up in the room. Each has a complaint, constructed for the example.`,
        `**Switch the rules on and off.** A raised paddle is a dispute still open.`,
      ], visual: 'salle', after: [
        `With verified access, the extension and the journal, 4 disputes out of 8 are closed. Add the written reserve and the confirmation of large jumps: 7 out of 8. Notice that two disputes need two rules at once. A written reserve with no journal does not prove when it was changed.`,
        `**And number 8 stays standing, whatever you do.** “The crack was not mentioned.” No bidding rule repairs an incomplete lot page. 8 − 7 = 1, and that last dispute is closed with a photo, before opening.`,
      ] },
      { heading: 'The journal: replay the sale and find the same winner', body: [
        `For each request received, accepted or refused, the journal keeps one line: the bid number, the lot, the account, the amount, the time received, the answer, and the closing time after that answer. Lines are added. None is changed, none is erased.`,
        `Here is the forklift’s, in the example. Opening price 640, end planned at 20:00:00.`,
      ], preOrdered: [
        `**19:59:11, Nadia, 640:** accepted. End at 20:00:11.`,
        `**19:59:32, Karim, 650:** accepted. End at 20:00:32.`,
        `**19:59:41, Sofiane, no amount:** refused. The end does not move.`,
        `**19:59:52.6, Lina, 660:** accepted. End at 20:00:52.6.`,
        `**19:59:52.9, Nadia, 660:** refused, 670 needed.`,
        `**20:00:06, Karim, 670:** accepted. End at 20:01:06.`,
        `**20:01:06, the server:** lot closed. Karim, 670.`,
      ], after: [
        `**There is the proof: give these lines to a program that starts from zero and applies the rules, and it must find Karim, 670, 20:01:06.** If it finds something else, there is a defect, and you learn it before your client does. Every sale is replayed, every night, with nobody present.`,
        `Who may read it? The public sees amounts and times, with a number instead of a name. Each bidder sees their own lines. The organiser sees everything. And even an administrator cannot rewrite: the principle is explained in [roles, rights and journal](${L.roles}).`,
      ] },
      { heading: 'After the hammer', body: [
        `Many projects stop at the word “sold”. For the buyer, everything begins.`,
      ], preOrdered: [
        `**A single victory message,** to the winner, with the lot, the amount and what comes next. A polite message to the others, with similar lots still open.`,
        `**A summary** both sides can read again: the lot as it was described, the bid, the time.`,
        `**Payment.** By CIB or Edahabia card, by transfer with a receipt, or at collection, according to your rules. The application waits for confirmation from the payment system, never from the customer’s screen: see [integrating online payment](${L.paiement}) and [the payment solutions](${L.payList}).`,
        `**The collection slot.** A dock, a forklift to load, a time. The winner picks among the free hours.`,
        `**The hand-over.** Three photos, a name, a signature on the phone, and the lot is finished.`,
      ], after: [
        `**And if the winner no longer answers?** The rule is written before the sale. For example: a deadline, a reminder, then the lot is offered to the next one, at that person’s own amount, or put back on sale. In the forklift example, if Karim disappears, next comes Lina, at 660, because she was the first at 660. Without a journal, you would be back in the chat group.`,
      ] },
      { heading: 'A room, a camera and people far away', body: [
        `You already run public sales and you want bidders from Sétif, Oran or Lyon. The trap is the video.`,
        `**The picture arrives late.** Apple says so of its own streaming technique: it [long preferred reliability to speed, and its fast mode brings the delay to the level of television](${L.hls}). Whoever bids from the picture is therefore bidding on the past.`,
      ], list: [
        `**Video shows the atmosphere. The price travels separately,** through a direct channel, and is displayed above the picture.`,
        `**A clerk in the room enters each shouted bid.** Room and internet go through the same queue. That queue decides, not the ear.`,
        `**The hammer is a button.** “Going once, going twice” appears on screen, and the server closes when the person with the hammer presses.`,
        `**A screen facing that person** shows remote bids in large type. Otherwise they are forgotten, and the absent do not come back.`,
        `**If the video fails, the sale can go on. If the queue fails, everything stops,** it is announced, and the sale resumes at the last price written.`,
      ] },
      { heading: 'Forty onlookers for days, hundreds in one minute', body: [
        `A shop receives its visitors all day long. An auction website receives its own at 19:59. Your server sleeps for four days, then has to run.`,
        `Let us count, with constructed numbers. 300 phones watch the same lot, and 6 bids are accepted in the last minute. Each bid must be shown to everybody: 300 × 6 = 1,800 messages, for a single lot. It is not huge, if it was planned for.`,
      ], list: [
        `**Separate watching from bidding.** Pages and photos come from a cache. The bid queue has its own place, which onlookers cannot fill.`,
        `**Stagger the closing of lots.** Twelve lots at 20:00:00 means twelve times the crowd at the same instant.`,
        `**Rehearse first.** Simulated phones all bid together in the last ten seconds, twice as many as you hope for.`,
        `**Plan the postponement.** If the platform itself fails during the last minute, the rule must say so: the end is pushed back for everyone, and everyone is told.`,
      ], after: [
        `Where should these servers be? Distance adds a small delay, and the single clock makes it bearable. The choice between Algeria and Europe is covered in [hosting your application](${L.heberger}). For access and passwords, see [securing an application](${L.secu}).`,
      ] },
      { heading: 'Website or auction app?', body: [
        `Start with the site if your sales are rare. A link in a message, the lot opens, people look, they create an account. Nobody installs an app to buy a single forklift.`,
      ], list: [
        `**The site is enough** for a company selling equipment a few times a year, for sealed offers, for a first version.`,
        `**The app becomes useful** when people come back every week: alerts on a make, a last minute followed with one hand, photos taken by the sellers.`,
        `**Both share the same account.** You look on the office computer, you answer from the phone. If you are outbid on one, the other says so too.`,
      ], after: [
        `**One single engine behind them.** If the site and the app each calculate the minimum, they will end up disagreeing, and it will be in the last minute.`,
        `In Algeria, plan Arabic and French from the first screen. In Arabic the page reads from right to left, but “19:59:52” and “660” keep their direction. A timer flipped by mistake ruins a sale. The details are in [an application in Arabic and French](${L.arabe}).`,
      ] },
      { heading: 'Who does what', body: [
        `Five roles, and the most important part is what each one cannot do.`,
      ], list: [
        `**The visitor** looks at lots, asks a question, follows a sale. Does not bid.`,
        `**The bidder** bids, gives a maximum, sees their own lines. Never sees another person’s maximum.`,
        `**The seller** prepares the lots and sets the reserve before opening. Does not bid on them and does not know the maximums.`,
        `**The organiser** opens, accepts participants, handles signals, announces a postponement. Does not change a bid.`,
        `**Support** helps someone recover an account. Never bids in their place, even by phone, even at 19:59.`,
      ], after: [
        `During the sale, the organiser needs a screen of their own: open lots, people connected, requests refused and why, network delay. It looks like [a real-time dashboard](${L.tableau}).`,
      ] },
      { heading: 'Where AI helps, and where a rule is better', body: [
        `AI is useful before and after the sale. During it, it stays silent.`,
      ], list: [
        `**Writing the lot page.** From ten photos, it suggests a title, a make, a condition, and asks for what is missing: “I cannot see the meter.” The seller reads it again and signs.`,
        `**Noticing the unusual.** Two accounts linked by the way they bid, a lot whose opening price makes no sense. It shows this to a person, with its reasons.`,
        `**Sorting questions.** Grouping twenty versions of “can I try it?” into one question, with one answer written by you.`,
      ], after: [
        `Everywhere else, use a rule. “A bid must exceed the price by one step.” “The last minute is extended.” A rule can be read, tested, and defended in front of someone who is angry.`,
        `**AI never names the winner.** It does not refuse a bid, close an account or change a time. If your buyers’ data must stay with you, a private model can run on your servers or in Europe: see [our work on AI](${L.ai}).`,
      ] },
      { heading: 'Script, plugin, ready-made auction software, or your own platform', body: [
        `Let us be frank: a ready-made solution is enough for many people. It comes in three forms: an online service that hosts your sale, a script you install, a plugin added to a shop.`,
        `The good ones go far. The documentation of one plugin for WooCommerce, for instance, describes [the extension at the end of a sale, automatic bidding up to a maximum and the bid history](${L.woo}). If you sell twenty lots a year from a shop that already exists, try that route first.`,
        `Spend an hour with the demo, two phones and these questions.`,
      ], preOrdered: [
        `**“Which clock closes the lot?”** Move a phone’s clock forward and watch.`,
        `**“Does the end move later? By how much, and until when?”**`,
        `**“What happens if two people bid together?”** Do it.`,
        `**“Can a bid be deleted, and does that leave a trace?”**`,
        `**“Is Arabic complete, from right to left, timer included?”**`,
        `**“Can I export the whole journal,** with refusals and times?”`,
        `**“Which payments used in Algeria are accepted?”**`,
        `**“Who updates it, and how old is the latest version?”** An abandoned plugin becomes an open door.`,
      ], after: [
        `**Your own platform is justified** when selling is your trade, when you need a room and the internet together, guarantees, several sellers, your own collection rules, or a link with your stock software. For a service sold to other organisers, look at [SaaS development](${L.saasList}).`,
      ] },
      { heading: 'Building it, one proof after another', body: [
        `Auction website development does not begin with the home page. It begins with one lot, ugly, and thirty phones.`,
      ], preOrdered: [
        `**One lot, thirty test phones, one winner.** All bid in the last ten seconds. Proof: a single winner, and the replayed journal gives the same.`,
        `**The clock.** Proof: three phones deliberately set wrong show the same seconds remaining.`,
        `**The extension and the maximum.** Proof: the tables on this page, done again by the platform, figure for figure.`,
        `**The bad network.** Proof: we cut, double and slow it down, and no bid is written twice or announced wrongly.`,
        `**The lot page and the accounts.** Proof: a seller who has never seen the system prepares three lots alone, in Arabic or in French.`,
        `**After the sale.** Proof: one winner pays, chooses a time, leaves with the machine, and another disappears without anybody improvising.`,
        `**The crowd.** Proof: a rehearsal with twice as many people as planned.`,
        `**A real sale, small, among people you know.** Proof: the next day, nobody calls to dispute.`,
      ], after: [
        `You can see the order. **What can be disputed comes before what can be admired.** The beautiful design comes next, and it deserves full care.`,
      ] },
      { heading: 'One page to send to three companies', body: [
        `Copy it, fill it in, send the same one to each. You will finally receive answers you can compare.`,
      ], preOrdered: [
        `**What you sell,** and three real lots with their photos, one of them with a defect.`,
        `**The form of sale:** rising, in a room, falling, sealed or reverse.`,
        `**The pace:** how many lots per sale, how many sales a year, how many people at the last moment.`,
        `**Who sells:** you alone, or several sellers.`,
        `**Who may bid:** verified account, agreement by hand, guarantee.`,
        `**Your rules:** bid step, extension, reserve, withdrawal, absent winner. Write even the ones you doubt.`,
        `**Payment and collection,** as you imagine them.`,
        `**The languages,** and the phones of your buyers.`,
        `**What already exists:** site, stock software, list of buyers.`,
        `**Your worst memory of a sale,** in five lines. It is often the most useful part.`,
        `**The first proof requested:** one lot, thirty phones, one winner, one replayed journal.`,
      ], after: [
        `To go further and compare three quotes, see [the specification of an application](${L.cahier}).`,
      ] },
      { heading: 'The best companies to build an auction website in Algeria', body: [
        `We rank nobody here. These are lists that cite their sources, then seven questions that apply to every company.`,
      ], list: [
        `**For a site:** the [web design agencies](${L.topWeb}).`,
        `**For a platform with its own rules:** [custom software development](${L.surMesure}).`,
        `**For an Android and iPhone app:** the [app development companies](${L.topApp}).`,
        `**To sell the tool to other organisers:** [SaaS development](${L.saasList}).`,
        `**For payment:** the [online payment solutions](${L.payList}).`,
      ], after: [
        `Ask each of them these questions, ours included.`,
      ], ordered: [
        `**“Two people bid 660 at the same time. Show me both screens.”**`,
        `**“I move my phone’s clock forward. What happens?”**`,
        `**“A bid arrives two seconds before the end. And then?”**`,
        `**“I cut the network just after pressing. Have I bid, yes or no?”**`,
        `**“Replay the sale in front of me from the journal.”**`,
        `**“The winner no longer answers. What does the application do?”**`,
        `**“In whose name are the code, the accounts and the data?”** Yours, in writing.`,
      ] },
      { heading: 'Symloop: we begin with one lot and thirty phones', body: [
        `Symloop is a software company in Algiers and Sétif, with more than 100 projects delivered. It builds custom software, iOS and Android apps, web platforms, SaaS and AI systems.`,
        `Here is what you receive.`,
      ], list: [
        `**A written scope before starting:** the form of sale, the bidding rules, the roles, and what will wait for the second version.`,
        `**A demo every two weeks.** You bid yourself, with your own phone, on your own lots.`,
        `**The code and the accounts in your name.**`,
        `**Private AI if you need it,** on your servers or in Europe.`,
        `**A rating of 5.0 on Clutch,** to read for yourself.`,
      ], after: [
        `See our work on [software development](${L.soft}) and [mobile apps](${L.mobile}). Then [write to us](${L.contact}) with three lots and your worst memory of a sale. If a ready-made plugin is enough for your case, we will tell you.`,
      ] },
      { heading: 'Frequently asked questions', faq: [
        { q: 'How do I build an auction website in Algeria?', a: `First choose the form of sale and a single family of objects. Write the rules: bid step, extension, reserve, absent winner. Then build one lot with the server’s clock, a queue and a journal, and test it with thirty phones. The conditions for organising a sale are to be checked with a competent professional before launch.` },
        { q: 'Is there a free auction script or software?', a: `There are scripts, plugins and ready-made services, some with a free version. For a few lots a year, that can be enough. Check the clock used, the extension, right-to-left Arabic, the journal export, the payments used in Algeria and the date of the last update.` },
        { q: 'What can be done about last-second bids?', a: `Make the end move later. A bid accepted in the last minute gives a new minute, and the lot closes after a full minute with no bid. Everyone has time to answer. The maximum bid completes the rule: it answers for those who are not in front of the screen.` },
        { q: 'What happens if two people bid the same amount at the same time?', a: `The first bid received by the server is accepted. The second is refused at once, with the new minimum. For equal maximum bids, the one entered first goes ahead. Both rules must be written in the conditions of the sale.` },
        { q: 'What if my network drops during the auction?', a: `A bid counts only once the server has accepted it. The screen must say clearly: sent, accepted or refused. If the answer is lost, the phone asks again with the same number, and nothing is written twice. With an uncertain network, give your maximum in advance.` },
        { q: 'How does automatic bidding work?', a: `You enter the highest amount you accept. The platform bids for you, one step above the others, without passing your limit. In our constructed example, a maximum of 750 wins at 730, because the best rival offer was 720 and the step is 10.` },
        { q: 'Do I need an auction website or an auction app?', a: `The website is enough for occasional sales: a link, and people look. The app becomes interesting when the same people come back often and want alerts. In both cases, keep one account and one engine, so that the price is the same everywhere.` },
        { q: 'Can a guarantee be requested before someone is allowed to bid?', a: `Technically, yes: the account goes through states such as requested, received, returned or kept, and only an account in order can bid. The organiser’s agreement by hand is a simpler solution. What you are entitled to require or keep must be checked with a competent professional.` },
        { q: 'How do buyers pay after the sale?', a: `By CIB or Edahabia card if online payment is integrated, by transfer with a receipt, or at collection. What matters is that the application waits for confirmation from the payment system, then offers a slot to come and fetch the lot.` },
        { q: 'Can the auction website be in Arabic and French?', a: `Yes, and it is better to plan it from the first screen. Everyone chooses their language, and all bid on the same lots. In Arabic, check the reading direction, but also the timer and the amounts, which must keep their normal order.` },
        { q: 'Can the same platform run car auctions?', a: `Yes. The engine is identical, the lot page changes: chassis number, photo of the mileage, video of the start, defects, visit and state of the papers. Close the vehicles one after another rather than all together. The rules specific to vehicle sales are to be checked with a professional.` },
        { q: 'What is the best company to build an auction website in Algeria?', a: `The one that shows you two identical bids arriving together, an end that moves later, a network cut that leaves no doubt, and a sale replayed from its journal. Compare three companies with the seven questions on this page. Symloop, in Algiers and Sétif, answers the same ones.` },
      ] },
    ],
    pullQuotes: [
      { after: 2, text: 'A timer is a drawing. What matters is who decides that it is over.' },
      { after: 9, text: 'The sale does not end at 8 p.m. It ends when nobody answers any more.' },
      { after: 17, text: 'A winner that cannot be recalculated is only an opinion.' },
    ],
    cta: { eyebrow: 'From the first lot to the replayed journal', title: 'Which sale do you never want to live through again?', body: 'Tell us about it, with three lots and their photos. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. Written scope before starting, a demo every two weeks, code and accounts in your name.' },
    related: { label: 'Read next', items: [
      { href: L.annonces, kind: 'Classifieds', name: 'Building a classifieds site: posting, checking, searching' },
      { href: L.marketplace, kind: 'Marketplace', name: 'Building a marketplace: sellers, commission, payment' },
      { href: L.creneau, kind: 'Booking', name: 'The same slot booked twice: the lock' },
      { href: L.paiement, kind: 'Payment', name: 'Integrating CIB and Edahabia payment' },
      { href: L.notif, kind: 'Notifications', name: 'Push, SMS, inbox: which channel to choose' },
      { href: L.showroom, kind: 'Automotive', name: 'Showroom software: one record per chassis' },
    ] },
  },
  ar: {
    kind: 'مزادات · قطع وعروض ومؤقّت وأدلة · الجزائر · 2027',
    title: 'موقع مزادات إلكتروني في الجزائر (2027): إنشاء منصة أو تطبيق مزادات لا يستطيع أحد أن يعترض فيه على الفائز',
    dek: 'موقع المزادات هادئ أياماً كاملة، ثم يُحسم كل شيء في الثواني العشر الأخيرة، بين عدة أشخاص في وقت واحد، على هواتف شبكتها متفاوتة. عرض القطع سهل. أما العمل الحقيقي فهو نتيجة لا يستطيع أحد أن يجادل فيها. وهذه طريقة بنائها.',
    publishedAt: 'ديسمبر 2026', readTime: '25 دقيقة قراءة', author: 'Symloop', about: ['موقع مزادات', 'تطبيق مزادات', 'مزاد إلكتروني', 'إنشاء موقع مزادات', 'منصة مزادات إلكترونية', 'مزاد سيارات', 'مزادات في الجزائر', 'برنامج مزادات', 'المزايدة التلقائية', 'تمديد المزاد'],
    intro: [
      `**موقع مزادات إلكتروني عليه أن يفي بوعد واحد: في النهاية يوجد فائز واحد، ويستطيع الجميع أن يتحققوا من السبب.** الصور والحسابات والدفع تأتي حول هذا الوعد. وإذا كانت النتيجة قابلة للجدال، فلا قيمة للباقي.`,
      `ربما تريدون إنشاء موقع مزادات للمركبات أو العتاد أو المقتنيات. أو أن شركتكم تبيع من حين لآخر آلات مستعملة أو بقايا سلسلة إنتاج، وتريدون أن يتنافس عدة مشترين أمام الجميع. أو أنكم تديرون مبيعات في قاعة، وتريدون مزايدين من بعيد. هذه الصفحة لكم أنتم الثلاثة.`,
      `**إن كنتم تبحثون فقط عن مزاد تحضرونه، فلن تفيدكم هذه الصفحة:** فهي تشرح كيف تُبنى المنصة، وليست رزنامة مزادات. وهي تغطي الجانب التقني وحده. أما من يحق له تنظيم البيع وبأي شروط، فتحققوا منه مع محامٍ أو مع المهني المختص قبل الإطلاق. المثال الآتي مركّب. ومبالغه، بآلاف الدنانير، مخترعة من أجل الحساب، وليست أسعار السوق. والصفحات الرسمية المذكورة قُرئت في ديسمبر 2026.`,
    ],
    sections: [
      { heading: '«660»: فائزان برافعة واحدة', body: [
        `هذا هو المشهد، وهو مركّب من أجل المثال. شركة تجدّد عتادها وتبيع 12 قطعة: رافعة شوكية، ومولّد كهربائي، وشاحنة توزيع صغيرة، ورفوف معدنية، وثماني قطع أخرى. يفتح المسؤول مجموعة محادثة، ويضع الصور، ويكتب: «الرافعة، حتى الساعة 20:00. صاحب أعلى عرض يأخذها.»`,
        `طوال أربعة أيام، لا شيء تقريباً. ثم في المساء الأخير، في الدقيقة الأخيرة: «640». «650». ويكتب سفيان «أنا»، بلا مبلغ. عند 19:59:52، تكتب نادية ولينا معاً «660». وعند 19:59:58، يكتب كريم «670»، لكن شبكته بطيئة، فتصل الرسالة عند 20:00:06.`,
        `يغلق المسؤول «حين استطاع». عند 20:02:00 يكتب: «660، بيعت، مبروك!» مبروك لمن؟ على هاتف نادية، يظهر عرضها 660 فوق عرض لينا. وعلى هاتف لينا، العكس. **شخصان فازا بالرافعة نفسها، وثالث يُري الجميع ساعة رسالته.**`,
        `لم يغشّ أحد، ولم يهمل أحد. المجموعة فعلت ما تعرف فعله: عرض الرسائل. أما المزاد فيحتاج إلى شيء آخر.`,
      ] },
      { heading: 'منصة المزادات الإلكترونية: ما هي، وما ليست هي', body: [
        `**منصة المزادات الإلكترونية تستقبل عروضاً على قطعة، وتقبلها واحداً واحداً وفق قواعد مكتوبة مسبقاً، وتغلق في ساعة تقررها وحدها، وتحتفظ بدليل على كل شيء.** ثلاث كلمات مهمة: القواعد، والساعة، والدليل.`,
        `كثير من المشاريع يبدأ بداية خاطئة لأن المطلوب كان شيئاً آخر.`,
      ], list: [
        `**ليست موقع إعلانات.** الإعلان يصل بين شخصين يتفاوضان بعد ذلك على انفراد. إن كان هذا ما تحتاجونه، فانظروا [كيف يُنشأ موقع إعلانات](${L.annonces}).`,
        `**ليست متجراً.** في المتجر السعر مكتوب، وأول من يدفع يأخذ السلعة. لعدة بائعين وفهرس دائم، انظروا [إنشاء سوق إلكترونية](${L.marketplace}).`,
        `**ليست صفحة فيها مؤقّت.** المؤقّت مجرد رسم. المهم ما وراءه: من يقرر أن الأمر انتهى، وكيف.`,
      ], after: [
        `إن كنتم ما زلتم مترددين بين هذه الأنواع، فابدؤوا بـ[أي منصة نبني ومن أين نبدأ](${L.plateforme}). وسيتغير عندئذ معنى الصفحات التي تفتحونها بعدها.`,
      ] },
      { heading: 'ست رسائل، ثلاث طرق للبيع', body: [
        `لنأخذ رسائل المساء الأخير الست، مع ساعات إرسالها ووصولها. لا شيء يتغير في القائمة. وحدها طريقة إدارة البيع تتغير.`,
        `**اختاروا طريقة، وعدّوا اللوحات المرفوعة.** كل لوحة مرفوعة هي شخص يظن أنه فاز.`,
      ], visual: 'scene', after: [
        `الحالة الوسطى هي الأهم. الموقع جميل، وفيه مؤقّت، ويعطي حتى الاسم الصحيح: كريم، بمبلغ 670. لكن كل هاتف يتبع ساعته. وعند الصفر، يعلن كل هاتف الفوز لصاحبه. **موقع جميل بلا ساعة مشتركة يصنع 3 فائزين حيث صنعت المجموعة 2.**`,
        `مع ساعة واحدة وطابور واحد، النتيجة هي نفسها، كريم بمبلغ 670، لكنها هذه المرة تصمد. العرض الأول 660 مقبول. والثاني، الذي وصل بعده بـ0.3 ثانية، يتلقى فوراً «يلزم 670»، لأن 660 + 10 = 670. ورسالة كريم تصل قبل النهاية، لأن النهاية تحركت. سنصل إلى ذلك.`,
        `كل جرح من جروح ذلك المساء يغلقه شيء محدد.`,
      ], ordered: [
        `**«كم كانت الساعة؟»** ساعة رسمية واحدة، ساعة الخادم.`,
        `**«من قال 660 أولاً؟»** طابور واحد لكل قطعة، وعرض واحد يُقبل في كل مرة.`,
        `**«كنت سأردّ!»** نهاية تتأخر حين يصل عرض في آخر لحظة.`,
        `**«كنت في الطريق.»** حدّ أقصى يُعطى مسبقاً.`,
        `**«أثبت ذلك.»** سجل لا يستطيع أحد إعادة كتابته.`,
        `**«والآن ماذا؟»** إغلاق له تتمة، مكتوبة قبل البيع.`,
      ] },
      { heading: 'خمس طرق لإدارة البيع، ولمن تصلح', body: [
        `كلمة «مزاد» تخفي خمس آليات. اختاروا قبل رسم أي شاشة، لأن أزرارها ليست واحدة، ونزاعاتها كذلك.`,
      ], preOrdered: [
        `**المزاد الصاعد بنهاية محددة.** يرتفع السعر أياماً، ثم تُغلق القطعة. هو الأشهر. ويناسب العتاد والمركبات والمقتنيات، والنسخة الأولى.`,
        `**البيع في القاعة مع مزايدين عن بعد.** شخص يمسك المطرقة، وجمهور، وأناس خلف شاشاتهم. لمن يعرف من قبل كيف يدير قاعة.`,
        `**السعر النازل.** نبدأ عالياً، وينخفض السعر على فترات منتظمة، وأول من يقول نعم يأخذ القطعة. سريع، ومفيد للقطع المتشابهة أو بقايا الإنتاج.`,
        `**العروض المغلقة.** يسلّم كل واحد عرضاً لا يراه أحد. ويُفتح الكل في الساعة نفسها. جيد لآلة نادرة وعدد قليل من المشترين الجادين.`,
        `**المزاد العكسي.** هنا أنتم المشترون. موردون مدعوون يخفضون عروضهم على حاجة مكتوبة. ويجب أن تذكّر الشاشة بما يشمله العرض، وإلا قارنّا أشياء مختلفة.`,
      ], after: [
        `بقية هذه الصفحة تتبع النوع الأول، المزاد الصاعد. أما الأسس فمشتركة بين الخمسة: ساعة، وطابور، وسجل.`,
      ] },
      { heading: 'مزاد سيارات أو عتاد أو مقتنيات: ما الذي يتغير', body: [
        `المحرك واحد. أما صفحة القطعة والنهاية فلا.`,
      ], list: [
        `**المركبات.** يريد المشتري رقم الهيكل، والمسافة المقطوعة ظاهرة في صورة العدّاد، والتشغيل على البارد في فيديو، وحالة الأوراق بكلمات بسيطة. وإن كنتم تديرون أيضاً سيارات معروضة للبيع، فانظروا [برنامج معرض السيارات](${L.showroom}). ولمعرفة الموجود من قبل، هذه [مواقع بيع السيارات](${L.autoList}).`,
        `**العتاد المهني.** ثقيل. السؤال ليس «بكم؟» فقط، بل «من يحمّله، ومتى؟». موعد الاستلام جزء من القطعة.`,
        `**المقتنيات.** كل شيء في التفاصيل: الختم تحت القاعدة، والترميم القديم. يلزم تكبير للصورة وسؤال للخبير.`,
        `**بقايا الإنتاج والفائض.** قطع كثيرة متشابهة. يجب ألا تُغلق كلها في الثانية نفسها: باعدوا بينها، قطعة كل دقيقة مثلاً، حتى يجد من خسر الأولى فرصة في التالية.`,
      ], after: [
        `نصيحة واحدة لصاحب المشروع: **نوع واحد من الأشياء، وبيع أول ناجح.** موقع مزادات فيه ثلاث قطع منسية وبلا مزايدين يُبعد الناس طويلاً. وجمع الطرفين هو المشكلة نفسها في كل [منصة وساطة](${L.relation}).`,
      ] },
      { heading: 'صفحة القطعة: اذكروا الشقّ قبل أن يذكره غيركم', body: [
        `المشتري الذي يكتشف عيباً يوم الاستلام لا يشتكي من الآلة، بل يشتكي منكم. وصفحة القطعة موجودة لتجنب هذا الحديث.`,
      ], preOrdered: [
        `**صور بترتيب ثابت.** الجهات الأربع، واللوحة، والعدّاد، والداخل، ثم العيوب عن قرب. وللصور التي تصلح دليلاً مع تاريخها، انظروا [الصور داخل التطبيق](${L.photos}).`,
        `**خانة «ما ليس على ما يرام».** الشوكة المعوجّة، والبطارية المتعبة. وإذا بقيت فارغة، يسأل التطبيق: «لا شيء فعلاً؟»`,
        `**الوثائق،** قابلة للتنزيل، مع تاريخ كل واحدة.`,
        `**المعاينة:** مواعيد، وعنوان، وشخص.`,
        `**الأسئلة، بجواب يراه الجميع.** من يعلم بالهاتف أن المحرك استُبدل له أفضلية. فالجواب المعطى لواحد يجب أن يظهر للكل.`,
        `**قواعد القطعة:** سعر الافتتاح، وخطوة المزايدة، ووجود سعر أدنى أو عدمه، وساعة النهاية، والتمديد، ومهلة الاستلام.`,
      ], after: [
        `**صفحة القطعة تتجمد عند أول عرض.** يمكن إضافة توضيح، مؤرخ ومعلن لمن زايد من قبل. لكن لا تُستبدل صورة في صمت.`,
      ] },
      { heading: 'العرض: خطوة، وحدّ أدنى، وسؤال', body: [
        `ينبغي ألا يضطر المزايد إلى الحساب أبداً. تعرض الشاشة السعر الحالي، والعرض الممكن التالي، وزراً كبيراً يحمل المبلغ: «زايد بـ660». لا «زايد» فقط.`,
      ], list: [
        `**الخطوة.** في المثال، 10. إذا كان السعر 650، فالعرض التالي لا يقل عن 650 + 10 = 660. وتستعمل مزادات كثيرة خطوة صغيرة في الأسفل وأكبر في الأعلى. اكتبوا الجدول واعرضوه.`,
        `**الحدّ الأدنى يأتي من الخادم.** قد يكون السعر تغيّر أثناء الكتابة. عرض 660 المرسل حين يكون السعر قد بلغ 660 يُرفض، مع الحدّ الأدنى الجديد، بلا لوم.`,
        `**القفزة الكبيرة.** يكتب أحدهم 6600 بدل 660. والحساب 6600 ÷ 660 = 10: عشر مرات أكثر. تتوقف الشاشة وتسأل: «أنتم تعرضون 6600. الحدّ الأدنى 660. هل هذا صحيح؟» لا نمنع عرضاً قوياً، بل نطلب تأكيده.`,
        `**السحب.** هل يمكن سحب عرض؟ قرروا ذلك قبل البيع، واكتبوه، وطبّقوه على الجميع. مثلاً: أبداً، أو بموافقة المنظم فقط، مع سطر في السجل. أسوأ قاعدة هي التي تُخترع عند 19:59.`,
      ], after: [
        `وعلى الشاشة، بيّنوا أيضاً موقع الشخص، بكلمة وشكل: «أنتم في المقدمة»، «تم تجاوزكم». لا بلون وحده أبداً.`,
      ] },
      { heading: 'ساعة واحدة: ساعة الخادم', body: [
        `انظروا إلى الساعة على ثلاثة هواتف حولكم. إنها لا تتفق. وهذا طبيعي: [ساعة هاتف أندرويد يمكن أن يضبطها صاحبها أو الشبكة، وقد تقفز إلى الأمام أو إلى الخلف](${L.android})، كما تقول الوثائق الرسمية.`,
        `المؤقّت المعروض إذن مجرد صورة للساعة الحقيقية. وهكذا تبقى الصورة وفية.`,
      ], preOrdered: [
        `**يسأل الهاتف الخادم عن الساعة** عند فتح القطعة، ويقيس مدة الذهاب والإياب.`,
        `**يحسب الفارق** بين ساعته وساعة الخادم، ثم يعدّ بمؤقّت داخلي لا يستطيع أحد ضبطه.`,
        `**يتحقق كثيراً،** وفوراً حين يعود التطبيق إلى الشاشة.`,
        `**لا يملك الكلمة الأخيرة أبداً.** عند الصفر يكتب «نتحقق»، لا «بيعت». الخادم هو الذي يغلق.`,
      ], after: [
        `لنأخذ هاتفاً متقدماً بـ8 ثوانٍ. ساعته تقول 20:00:05، والخادم يقول 19:59:57. الموقع السيئ يعرض «انتهى» ويخفي الزر. والموقع الجيد يعرض «3 ثوانٍ»، فيمر العرض.`,
        `ولكي يرى الجميع السعر يتحرك دون إعادة تحميل الصفحة، يُبقي الخادم اتصالاً مفتوحاً مع كل شاشة، مثل [تطبيقات المحادثة](${L.chat}). هذا الاتصال للعرض، لا للقرار.`,
      ] },
      { heading: 'عرضان في الثانية نفسها: طابور لكل قطعة', body: [
        `قالت لينا ونادية 660 في الثانية نفسها. عند البشر، هذا تعادل. وعند الخادم لا: إحدى الرسالتين وصلت أولاً.`,
        `**تخيلوا شبّاكاً لكل قطعة، وأمامه طابور واحد.** يتقدم شخص، ويُقرأ السعر، ويُقبل العرض أو يُرفض، ويُكتب، ثم يتقدم التالي. لا يُخدم أحد والشبّاك يكتب. وللرافعة شبّاكها وللشاحنة شبّاكها، فلا تنتظر إحداهما الأخرى.`,
        `بلا طابور، يقرأ طلبان «650» في اللحظة نفسها، ويجد كلاهما أن 660 صحيح، فيُقبلان معاً. إنه الفخ نفسه في [الموعد المحجوز مرتين](${L.creneau}).`,
        `ولمختص المعلوماتية عندكم، في جملة واحدة: داخل معاملة (transaction)، نقفل سطر القطعة، ونعيد قراءة السعر وساعة النهاية، ونكتب العرض والسعر الجديد، ثم نثبّت. في PostgreSQL مثلاً، تجعل SELECT FOR UPDATE [الطلبات الأخرى على السطر نفسه تنتظر نهاية المعاملة الجارية](${L.pg}).`,
        `**والقاعدة التي تُكتب في شروطكم: الترتيب هو ترتيب الوصول إلى الخادم،** لا ترتيب الإرسال. فهي الساعة الوحيدة التي يمكن إثباتها.`,
      ] },
      { heading: 'النهاية التي تتأخر: دقيقة من الصمت', body: [
        `النهاية الثابتة تكافئ أسرع إصبع. ينتظر المرء مختبئاً، ثم يزايد قبل النهاية بثانيتين. ويخسر البائع ردوداً كان الآخرون سيقدمونها.`,
        `القاعدة التي تصلح ذلك تُكتب في سطر: **كل عرض مقبول في الدقيقة الأخيرة يمنح دقيقة جديدة.** فينتهي البيع إذن بعد دقيقة كاملة بلا أحد. وليست الفكرة جديدة. إحدى دور المزادات تشرحها لمشتريها هكذا: [عرض في الدقيقة الأخيرة يعيد المؤقّت إلى دقيقة، حتى تمر دقيقة كاملة بلا عرض جديد](${L.roller}).`,
        `**حرّكوا لحظة وصول العرض الأخير.** هذه المرة هو المولّد الكهربائي. تعرض لينا 310. وستردّ نادية بـ320 بعد 20 ثانية. وسيردّ كريم بـ330 بعد نادية بـ35 ثانية. وسيريد سفيان أن يقول 340، لكن بعد كريم بـ70 ثانية.`,
      ], visual: 'horloge', after: [
        `قبل النهاية بـ10 ثوانٍ، ينقل عرض لينا النهاية إلى 20:00:50. تردّ نادية عند 20:00:10، وكريم عند 20:00:45، وينتهي البيع عند 20:01:45. يفوز كريم بـ330. وعرض سفيان 340 كان سيصل عند 20:01:55: متأخراً جداً، ولا يستطيع أحد هذه المرة أن يقول إن الوقت لم يكفه.`,
        `ومن دون تمديد، يتوقف المساء نفسه عند 310، ولم تستطع نادية أن تقول شيئاً. **حرّكوا المؤشر من طرف إلى طرف: مع القاعدة، لا يتغير الفائز أبداً.** ومن دونها، تفوز لينا أو نادية أو كريم، بحسب الثانية.`,
        `تبقى ثلاثة إعدادات تختارونها: طول النافذة، والوقت المضاف، وحدّ محتمل لعدد مرات التمديد. وإن كانت قطعكم تُغلق واحدة بعد أخرى، فقرروا أيضاً هل تدفع القطعة التي تطول ما بعدها.`,
      ] },
      { heading: 'الحدّ الأقصى: المزايدة دون البقاء أمام الشاشة', body: [
        `كان كريم في الطريق، وشبكته بطيئة. لماذا نجبره على مراقبة شاشة عند الساعة 20:00؟ يستطيع أن يقول حدّه الأقصى صباحاً، ويترك المنصة تزايد عنه بالقدر اللازم فقط.`,
        `يشرح eBay هذا لمشتريه: تعطون أعلى مبلغ تقبلون دفعه، [فيزايد الموقع عنكم بخطوات، وحتى حدّكم فقط](${L.ebay}). في المسرح، هذا هو الملقّن: يتكلم بدل الغائب، ولا تسمع القاعة إلا ما يلزم.`,
        `**غيّروا حدّ نادية.** القطعة هي الشاحنة الصغيرة، تُفتتح بـ600، والخطوة 10. ومنافساها يقدمان دائماً العروض الثلاثة نفسها.`,
      ], visual: 'souffleur', after: [
        `هذه هي القاعدة كما ينبغي أن تُكتب. **كل مبلغ يُدخل هو حدّ أقصى.** أعلى حدّ في المقدمة، والسعر المعروض هو الحدّ الثاني زائد خطوة، دون أن يتجاوز الأول أبداً. لنتبعها بحدّ أقصى قدره 750.`,
      ], ordered: [
        `**تُدخل نادية 750.** هي وحدها: يبقى السعر 600.`,
        `**يعرض كريم 640.** والحساب 640 + 10 = 650. نادية في المقدمة بـ650، ويقرأ كريم أنه تم تجاوزه.`,
        `**تعرض لينا 690.** والحساب 690 + 10 = 700. نادية دائماً، بـ700.`,
        `**يعرض كريم 720.** والحساب 720 + 10 = 730. تفوز نادية بـ730، ويبقى 750 − 730 = 20: هامش لم يره أحد.`,
        `**بحدّ أقصى 720، تتعادل مع كريم.** الحدّ الذي أُدخل أولاً يتقدم: تفوز نادية، بـ720.`,
        `**وبحدّ 700، تخسر.** يأخذها كريم بـ700 + 10 = 710، لا بـ720. فهو أيضاً يستفيد من القاعدة.`,
      ] },
      { heading: 'السعر الأدنى: ظاهر أو مخفي، لكن غير غامض أبداً', body: [
        `السعر الأدنى هو السعر الذي يحتفظ البائع بقطعته إن لم يبلغه أحد. يمكن إظهاره أو إخفاؤه. ولكل خيار ما يبرره، بشرط أن تتكلم الشاشة بوضوح.`,
      ], list: [
        `**ظاهراً،** يجنّب عروضاً بلا فائدة. وكثيراً ما يؤدي سعر افتتاح بسيط العمل نفسه.`,
        `**مخفياً،** يترك اللعبة تبدأ. ويجب عندئذ أن تقول الشاشة «لم يُبلغ السعر الأدنى»، ثم «بُلغ السعر الأدنى»، في اللحظة التي يتغير فيها ذلك بالضبط.`,
        `**وإن لم يُبلغ عند النهاية،** فالقطعة لم تُبع. قولوا ما يلي: يمكن للبائع أن يعرضها على آخر مزايد، أو يعيدها إلى بيع لاحق.`,
      ], after: [
        `**يُكتب السعر الأدنى قبل الافتتاح.** إن كان بإمكان البائع خفضه أثناء البيع، فالسجل يبيّن ذلك والشاشة تعلنه. أما رفعه في الطريق فينبغي ألا يكون ممكناً أصلاً.`,
      ] },
      { heading: 'تنقطع الشبكة عند 19:59: ثلاث حالات، والحقيقة', body: [
        `موقف سيارات تحت الأرض، أو قرية، أو باقة إنترنت انتهت. يجب أن تفترض منصتكم أن الشبكة ستخون في أسوأ لحظة، وألا تترك شخصاً في شك أبداً.`,
        `شاشة العرض لها ثلاث حالات فقط. **أُرسل:** ننتظر. **مقبول:** قالها الخادم، مع المبلغ والساعة. **مرفوض:** مع السبب والحدّ الأدنى الجديد. وما دام الخادم لم يجب، لا نكتب «مبروك».`,
        `**اختاروا عطلاً.** أنتم تعرضون 160 على الرفوف المعدنية.`,
      ], visual: 'guichet', after: [
        `السرّ رقم. قبل أن ينطلق العرض، يأخذ رقمه، وهو 41 في المثال. فإذا ضاع الجواب أو ضُغط الزر مرتين، يعيد الهاتف إرسال الرقم نفسه، ويكرر الخادم جوابه بدل أن يكتب عرضاً ثانياً. ويجب بناء ذلك، لأن الويب لا يفعله وحده: إرسال نموذج مرتين [ليس مضموناً أن يبقى بلا أثر مزدوج](${L.mdn}).`,
        `وبعد انقطاع حقيقي مدته 20 ثانية؟ لم يخرج شيء. عند العودة، السعر 170. لا يرسل الهاتف عرضاً قديماً من وراء ظهركم: بل يعرض السعر الجديد ويقترح 180. **أنتم من يقرر، والرقم الصحيح أمامكم.**`,
        `لا يمكن أن يجري المزاد كله دون شبكة، بخلاف الجرد أو زيارة ورشة. لكن القطع والصور والوثائق تستطيع أن تنتظر داخل الهاتف: انظروا [التطبيق دون شبكة](${L.horsligne}).`,
      ] },
      { heading: '«تم تجاوزكم»: الإخبار دون إزعاج', body: [
        `أنفع رسالة في تطبيق مزادات تتسع في سطر: القطعة، والسعر الجديد، وزر للردّ. وإذا أُرسلت خمس عشرة مرة في دقيقة، حُذف التطبيق.`,
      ], list: [
        `**رسالة واحدة لكل قطعة ولكل فترة هادئة.** وفي الدقيقة الأخيرة، يجري كل شيء على الشاشة لمن يشاهد، بلا إشعار.`,
        `**تذكيرات مختارة:** «القطعة 7 تُغلق بعد ساعة»، لمن طلب ذلك.`,
        `**رسالة SMS للمهم فقط:** فزتم، أو موعد استلامكم. هذه [مزودات خدمة SMS API](${L.smsList}).`,
        `**صندوق الرسائل داخل التطبيق** يحفظ كل شيء، حتى ما لم يعرضه الهاتف.`,
      ], after: [
        `**لا تعدوا أبداً بأن الإشعار سيصل.** تصف Apple خدمتها نفسها بأنها تبذل أفضل جهد دون ضمان: فبعض الإشعارات [قد يُبطّأ أو يُؤجَّل، وفي بعض الحالات لا يُسلَّم](${L.apns}). وهذا سبب آخر لاقتراح الحدّ الأقصى. واختيار القناة مفصّل في [إشعارات التطبيق](${L.notif}).`,
      ] },
      { heading: 'من يحق له أن يرفع اللوحة؟', body: [
        `الجميع يستطيع المشاهدة. أما المزايدة فالتزام. وبين الاثنتين يلزم باب، وأنتم تختارون ارتفاعه.`,
      ], preOrdered: [
        `**حساب ورقم هاتف متحقق منه.** هذا هو الحد الأدنى. رمز عبر SMS، ورقم، وشخص. والفخاخ مذكورة في [الدخول برمز](${L.otp}).`,
        `**موافقة المنظم.** يطلب المشتري المشاركة، وتقبلون يدوياً. بسيط، وممتاز لشركة تبيع اثنتي عشرة آلة لمهنيين تعرفهم.`,
        `**ضمان قبل المزايدة.** مبلغ يودع أو يُحجز، ويُعاد إلى من لم يفز. تقنياً، هي حالة إضافية على الحساب: مطلوب، مستلم، معاد، محتفظ به. وكل انتقال يحتاج إلى قاعدة ومسؤول.`,
      ], after: [
        `لا نعطي هنا مبلغاً ولا قاعدة قانونية. اسألوا المهني الذي يتحقق من بيعكم عمّا يمكنكم طلبه والاحتفاظ به وإعادته. ومن جهة البرنامج، تذكروا شيئاً واحداً: **الباب يُعبر قبل الدقيقة الأخيرة.** لا ينبغي أن يملأ أحد استمارة عند 19:59.`,
      ] },
      { heading: 'البائع الذي يزايد على قطعته', body: [
        `كل مشترٍ يفكر في ذلك. وعلى منصتكم أن تفكر فيه قبله.`,
        `الحالة البسيطة تُمنع: حساب البائع لا يستطيع أن يزايد على قطعه. والحالة الصعبة هي حالة ابن العم أو الهاتف الثاني. هنا لا يعرف البرنامج. يستطيع فقط أن يلاحظ.`,
      ], list: [
        `**حسابان يردّ أحدهما على الآخر دائماً،** على قطع البائع نفسه، وأحدهما لا يفوز أبداً.`,
        `**الهاتف نفسه، أو الاتصال نفسه،** للبائع ولمزايد. وقد تفسّر ذلك عائلة أو مكتب.`,
        `**حساب أُنشئ صباحاً** يدفع قطعة واحدة، ثم يختفي.`,
      ], after: [
        `**الإشارة تذهب إلى إنسان، لا إلى عقوبة.** ينظر في السجل، ويتصل، ويقرر، ويُكتب قراره. ورسالة آلية من نوع «حساب مشبوه» تُرسل خطأً تكلّف من الثقة أكثر مما يكلّفه اتصال للتحقق.`,
      ] },
      { heading: 'ثماني شكاوى، خمس قواعد', body: [
        `لنضع المنصة على المحك. بعد البيع، يقف ثمانية أشخاص في القاعة. لكل واحد شكوى، مركّبة من أجل المثال.`,
        `**شغّلوا القواعد وأطفئوها.** كل لوحة مرفوعة نزاع ما زال مفتوحاً.`,
      ], visual: 'salle', after: [
        `مع الدخول المتحقق منه والتمديد والسجل، يُحلّ 4 نزاعات من 8. أضيفوا السعر الأدنى المكتوب وتأكيد القفزات الكبيرة: 7 من 8. لاحظوا أن نزاعين يحتاجان إلى قاعدتين معاً. فالسعر الأدنى المكتوب بلا سجل لا يثبت متى تغيّر.`,
        `**ويبقى الرقم 8 واقفاً مهما فعلتم.** «لم يُذكر الشقّ.» لا قاعدة مزايدة تصلح صفحة قطعة ناقصة. 8 − 7 = 1، وهذا النزاع الأخير يُحلّ بصورة، قبل الافتتاح.`,
      ] },
      { heading: 'السجل: إعادة البيع والعثور على الفائز نفسه', body: [
        `لكل طلب وصل، مقبولاً كان أو مرفوضاً، يحفظ السجل سطراً: رقم العرض، والقطعة، والحساب، والمبلغ، وساعة الوصول، والجواب، وساعة النهاية بعد هذا الجواب. نضيف أسطراً، ولا نعدّل أي سطر ولا نمحوه.`,
        `هذا سجل الرافعة في المثال. سعر الافتتاح 640، والنهاية المقررة 20:00:00.`,
      ], preOrdered: [
        `**19:59:11، نادية، 640:** مقبول. النهاية 20:00:11.`,
        `**19:59:32، كريم، 650:** مقبول. النهاية 20:00:32.`,
        `**19:59:41، سفيان، بلا مبلغ:** مرفوض. النهاية لا تتحرك.`,
        `**19:59:52.6، لينا، 660:** مقبول. النهاية 20:00:52.6.`,
        `**19:59:52.9، نادية، 660:** مرفوض، يلزم 670.`,
        `**20:00:06، كريم، 670:** مقبول. النهاية 20:01:06.`,
        `**20:01:06، الخادم:** أُغلقت القطعة. كريم، 670.`,
      ], after: [
        `**هنا الدليل: أعطوا هذه الأسطر لبرنامج يبدأ من الصفر ويطبق القواعد، فيجب أن يجد كريم، و670، و20:01:06.** وإن وجد شيئاً آخر، فهناك خلل، وتعلمون به قبل زبونكم. يُعاد كل بيع، كل ليلة، دون حضور أحد.`,
        `من يستطيع القراءة؟ يرى الجمهور المبالغ والساعات، مع رقم بدل الاسم. ويرى كل مزايد أسطره. ويرى المنظم كل شيء. وحتى المدير التقني لا يستطيع إعادة الكتابة: المبدأ مشروح في [الأدوار والحقوق والسجل](${L.roles}).`,
      ] },
      { heading: 'بعد المطرقة', body: [
        `كثير من المشاريع يتوقف عند كلمة «بيعت». أما المشتري، فعنده يبدأ كل شيء.`,
      ], preOrdered: [
        `**رسالة فوز واحدة،** للفائز، فيها القطعة والمبلغ وما يلي. ورسالة مهذبة للآخرين، فيها القطع المشابهة التي ما زالت مفتوحة.`,
        `**ملخص** يستطيع الطرفان قراءته من جديد: القطعة كما وُصفت، والعرض، والساعة.`,
        `**الدفع.** ببطاقة CIB أو الذهبية، أو بتحويل مع وصل، أو عند الاستلام، بحسب قواعدكم. ينتظر التطبيق تأكيد نظام الدفع، لا شاشة الزبون أبداً: انظروا [دمج الدفع الإلكتروني](${L.paiement}) و[حلول الدفع](${L.payList}).`,
        `**موعد الاستلام.** رصيف، ورافعة للتحميل، وساعة. يختار الفائز من الساعات الفارغة.`,
        `**التسليم.** ثلاث صور، واسم، وتوقيع على الهاتف، وتنتهي القطعة.`,
      ], after: [
        `**وإذا لم يعد الفائز يجيب؟** القاعدة مكتوبة قبل البيع. مثلاً: مهلة، ثم تذكير، ثم تُعرض القطعة على التالي بمبلغه هو، أو تُعاد إلى البيع. في مثال الرافعة، إذا اختفى كريم، فالتالية هي لينا بـ660، لأنها كانت الأولى عند 660. ومن دون سجل، تعودون إلى مجموعة المحادثة.`,
      ] },
      { heading: 'قاعة وكاميرا وأناس من بعيد', body: [
        `أنتم تديرون مبيعات علنية من قبل، وتريدون مزايدين من سطيف أو وهران أو ليون. الفخ هو الفيديو.`,
        `**الصورة تصل متأخرة.** تقول Apple ذلك عن تقنية البث الخاصة بها: فقد [فضّلت طويلاً الموثوقية على السرعة، ووضعها السريع يعيد التأخر إلى مستوى التلفزيون](${L.hls}). فمن يزايد بحسب الصورة يزايد إذن على الماضي.`,
      ], list: [
        `**الفيديو يُظهر الأجواء. أما السعر فيسافر وحده،** عبر قناة مباشرة، ويظهر فوق الصورة.`,
        `**كاتب في القاعة يُدخل كل عرض يُنادى به.** القاعة والإنترنت يمران بالطابور نفسه. وهذا الطابور هو الذي يقرر، لا الأذن.`,
        `**المطرقة زر.** تظهر على الشاشة عبارة «للمرة الأولى، للمرة الثانية»، ويغلق الخادم حين يضغط صاحب المطرقة.`,
        `**شاشة أمامه** تُظهر العروض البعيدة بخط كبير. وإلا نسيها، ولم يعد الغائبون.`,
        `**إذا سقط الفيديو، يمكن أن يستمر البيع. وإذا سقط الطابور، نتوقف،** ونعلن ذلك، ونستأنف من آخر سعر مكتوب.`,
      ] },
      { heading: 'أربعون متفرجاً طوال أيام، ومئات في دقيقة', body: [
        `يستقبل المتجر زواره طوال النهار. ويستقبل موقع المزادات زواره عند 19:59. خادمكم ينام أربعة أيام، ثم عليه أن يركض.`,
        `لنحسب، بأرقام مركّبة. 300 هاتف تشاهد القطعة نفسها، و6 عروض تُقبل في الدقيقة الأخيرة. ويجب أن يظهر كل عرض للجميع: 300 × 6 = 1800 رسالة، لقطعة واحدة. ليس هذا ضخماً، إن كان محسوباً.`,
      ], list: [
        `**افصلوا المشاهدة عن المزايدة.** الصفحات والصور تأتي من ذاكرة وسيطة. ولطابور العروض مكانه الخاص، لا يملؤه المتفرجون.`,
        `**باعدوا بين نهايات القطع.** اثنتا عشرة قطعة عند 20:00:00 تعني الحشد مضروباً في اثني عشر في اللحظة نفسها.`,
        `**تدرّبوا قبل ذلك.** هواتف محاكاة تزايد كلها معاً في الثواني العشر الأخيرة، بضعف العدد الذي تأملونه.`,
        `**توقعوا التأجيل.** إذا سقطت المنصة نفسها في الدقيقة الأخيرة، فيجب أن تقول القاعدة ذلك: تُؤخَّر النهاية للجميع، ويُخبر الجميع.`,
      ], after: [
        `أين توضع هذه الخوادم؟ البعد يضيف تأخراً صغيراً، والساعة الواحدة تجعله محتملاً. والاختيار بين الجزائر وأوروبا مشروح في [استضافة التطبيق](${L.heberger}). وعن الدخول وكلمات المرور، انظروا [تأمين التطبيق](${L.secu}).`,
      ] },
      { heading: 'موقع أم تطبيق مزادات؟', body: [
        `ابدؤوا بالموقع إن كانت مبيعاتكم نادرة. رابط في رسالة، فتُفتح القطعة، ويشاهد الناس، وينشئون حساباً. لا أحد يثبّت تطبيقاً ليشتري رافعة واحدة.`,
      ], list: [
        `**الموقع يكفي** لشركة تبيع عتاداً بضع مرات في السنة، وللعروض المغلقة، وللنسخة الأولى.`,
        `**يصبح التطبيق مفيداً** حين يعود الناس كل أسبوع: تنبيهات على علامة معينة، ودقيقة أخيرة تُتابع بيد واحدة، وصور يلتقطها البائعون.`,
        `**الاثنان يتقاسمان الحساب نفسه.** تشاهدون على حاسوب المكتب، وتردّون من الهاتف. وإذا تم تجاوزكم على أحدهما، قال الآخر ذلك أيضاً.`,
      ], after: [
        `**محرك واحد خلفهما.** إذا حسب الموقع والتطبيق الحدّ الأدنى كلّ على حدة، فسيختلفان يوماً، وسيكون ذلك في الدقيقة الأخيرة.`,
        `في الجزائر، خططوا للعربية والفرنسية منذ الشاشة الأولى. بالعربية تُقرأ الصفحة من اليمين إلى اليسار، لكن «19:59:52» و«660» يحافظان على اتجاههما. ومؤقّت مقلوب بالخطأ يفسد بيعاً كاملاً. والتفاصيل في [تطبيق بالعربية والفرنسية](${L.arabe}).`,
      ] },
      { heading: 'من يفعل ماذا', body: [
        `خمسة أدوار، وأهم ما فيها ما لا يستطيع كل واحد فعله.`,
      ], list: [
        `**الزائر** يشاهد القطع، ويطرح سؤالاً، ويتابع بيعاً. ولا يزايد.`,
        `**المزايد** يزايد، ويعطي حدّاً أقصى، ويرى أسطره. ولا يرى أبداً حدّ غيره.`,
        `**البائع** يحضّر قطعه ويحدد سعره الأدنى قبل الافتتاح. ولا يزايد على قطعه ولا يعرف الحدود القصوى.`,
        `**المنظم** يفتح البيع، ويقبل المشاركين، ويعالج الإشارات، ويعلن التأجيل. ولا يغيّر عرضاً.`,
        `**الدعم** يساعد شخصاً على استعادة حسابه. ولا يزايد مكانه أبداً، ولو بالهاتف، ولو عند 19:59.`,
      ], after: [
        `أثناء البيع، يحتاج المنظم إلى شاشة خاصة به: القطع المفتوحة، والمتصلون، والطلبات المرفوضة وأسبابها، وتأخر الشبكة. وهي تشبه [لوحة قيادة فورية](${L.tableau}).`,
      ] },
      { heading: 'أين يساعد الذكاء الاصطناعي، وأين القاعدة أفضل', body: [
        `الذكاء الاصطناعي مفيد قبل البيع وبعده. وأثناءه يصمت.`,
      ], list: [
        `**كتابة صفحة القطعة.** من عشر صور، يقترح عنواناً وعلامة وحالة، ويسأل عمّا ينقص: «لا أرى العدّاد.» ثم يراجع البائع ويوقّع.`,
        `**ملاحظة غير المألوف.** حسابان مرتبطان بطريقة مزايدتهما، أو قطعة سعر افتتاحها بلا معنى. يعرض ذلك على إنسان، مع أسبابه.`,
        `**فرز الأسئلة.** جمع عشرين صيغة لسؤال «هل يمكن تجربتها؟» في سؤال واحد، بجواب تكتبونه أنتم.`,
      ], after: [
        `وفي كل ما عدا ذلك، خذوا قاعدة. «يجب أن يفوق العرض السعر بخطوة.» «الدقيقة الأخيرة تُمدَّد.» القاعدة تُقرأ، وتُختبر، ويُدافع عنها أمام شخص غاضب.`,
        `**الذكاء الاصطناعي لا يعيّن الفائز أبداً.** لا يرفض عرضاً، ولا يغلق حساباً، ولا يغيّر ساعة. وإذا كان يجب أن تبقى بيانات مشتريكم عندكم، فيمكن لنموذج خاص أن يعمل على خوادمكم أو في أوروبا: انظروا [عملنا في الذكاء الاصطناعي](${L.ai}).`,
      ] },
      { heading: 'سكريبت أو إضافة أو برنامج مزادات جاهز، أم منصة خاصة بكم', body: [
        `لنكن صرحاء: الحل الجاهز يكفي كثيراً من الناس. وله ثلاثة أشكال: خدمة على الإنترنت تستضيف مزادكم، وسكريبت تثبّتونه، وإضافة تُلحق بمتجر.`,
        `والجيد منها يصل بعيداً. وثائق إحدى إضافات WooCommerce مثلاً تصف [التمديد في نهاية البيع، والمزايدة التلقائية حتى حدّ أقصى، وتاريخ العروض](${L.woo}). فإن كنتم تبيعون عشرين قطعة في السنة من متجر موجود، فجربوا هذا الطريق أولاً.`,
        `اقضوا ساعة مع النسخة التجريبية، ومعكم هاتفان وهذه الأسئلة.`,
      ], preOrdered: [
        `**«أي ساعة تغلق القطعة؟»** قدّموا ساعة هاتف وانظروا.`,
        `**«هل تتأخر النهاية؟ بكم، وحتى متى؟»**`,
        `**«ماذا يحدث إذا زايد شخصان معاً؟»** افعلوا ذلك.`,
        `**«هل يمكن حذف عرض، وهل يترك ذلك أثراً؟»**`,
        `**«هل العربية كاملة، من اليمين إلى اليسار، بما فيها المؤقّت؟»**`,
        `**«هل أستطيع تصدير السجل كاملاً،** مع الرفض والساعات؟»`,
        `**«أي وسائل دفع مستعملة في الجزائر مقبولة؟»**`,
        `**«من يحدّثه، ومتى صدرت آخر نسخة؟»** فالإضافة المهجورة تصبح باباً مفتوحاً.`,
      ], after: [
        `**منصة خاصة بكم لها ما يبررها** حين يكون البيع مهنتكم، أو حين تلزمكم القاعة والإنترنت معاً، أو ضمانات، أو عدة بائعين، أو قواعد استلام خاصة بكم، أو ربط ببرنامج مخزونكم. ولخدمة تُباع لمنظمين آخرين، انظروا إلى [تطوير SaaS](${L.saasList}).`,
      ] },
      { heading: 'البناء، دليلاً بعد دليل', body: [
        `إنشاء موقع مزادات لا يبدأ بالصفحة الرئيسية. يبدأ بقطعة واحدة، بشاشة قبيحة، وثلاثين هاتفاً.`,
      ], preOrdered: [
        `**قطعة واحدة، وثلاثون هاتف اختبار، وفائز واحد.** يزايد الجميع في الثواني العشر الأخيرة. الدليل: فائز واحد، والسجل المعاد يعطي النتيجة نفسها.`,
        `**الساعة.** الدليل: ثلاثة هواتف ضُبطت خطأً عن قصد تعرض الثواني الباقية نفسها.`,
        `**التمديد والحدّ الأقصى.** الدليل: جداول هذه الصفحة، تعيدها المنصة رقماً برقم.`,
        `**الشبكة السيئة.** الدليل: نقطع ونكرر ونبطئ، ولا يُكتب عرض مرتين ولا يُعلن خطأً.`,
        `**صفحة القطعة والحسابات.** الدليل: بائع لم ير النظام قط يحضّر ثلاث قطع وحده، بالعربية أو بالفرنسية.`,
        `**ما بعد البيع.** الدليل: فائز يدفع ويختار ساعته ويغادر بآلته، وآخر يختفي دون أن يرتجل أحد.`,
        `**الحشد.** الدليل: تدريب بضعف العدد المتوقع.`,
        `**بيع حقيقي صغير بين أناس تعرفونهم.** الدليل: في الغد، لا يتصل أحد ليعترض.`,
      ], after: [
        `ترون الترتيب. **ما يمكن الاعتراض عليه يسبق ما يمكن الإعجاب به.** أما التصميم الجميل فيأتي بعد ذلك، وله حقه الكامل من العناية.`,
      ] },
      { heading: 'صفحة واحدة ترسلونها إلى ثلاث شركات', body: [
        `انسخوا، وأكملوا، وأرسلوا الصفحة نفسها إلى كل واحدة. ستصلكم أخيراً أجوبة قابلة للمقارنة.`,
      ], preOrdered: [
        `**ماذا تبيعون،** وثلاث قطع حقيقية مع صورها، إحداها فيها عيب.`,
        `**شكل البيع:** صاعد، أو في قاعة، أو نازل، أو مغلق، أو عكسي.`,
        `**الإيقاع:** كم قطعة في كل بيع، وكم بيعاً في السنة، وكم شخصاً في اللحظة الأخيرة.`,
        `**من يبيع:** أنتم وحدكم، أم عدة بائعين.`,
        `**من يستطيع أن يزايد:** حساب متحقق منه، أو موافقة يدوية، أو ضمان.`,
        `**قواعدكم:** خطوة المزايدة، والتمديد، والسعر الأدنى، والسحب، والفائز الغائب. اكتبوا حتى ما تشكّون فيه.`,
        `**الدفع والاستلام،** كما تتخيلونهما.`,
        `**اللغات،** وهواتف مشتريكم.`,
        `**الموجود من قبل:** موقع، أو برنامج مخزون، أو قائمة مشترين.`,
        `**أسوأ ذكرى بيع عندكم،** في خمسة أسطر. وكثيراً ما تكون الجزء الأنفع.`,
        `**الدليل الأول المطلوب:** قطعة، وثلاثون هاتفاً، وفائز، وسجل معاد.`,
      ], after: [
        `وللتوسع ومقارنة ثلاثة عروض أسعار، انظروا [دفتر شروط التطبيق](${L.cahier}).`,
      ] },
      { heading: 'أفضل الشركات لإنشاء موقع مزادات في الجزائر', body: [
        `لا نرتّب أحداً هنا. هذه قوائم تذكر مصادرها، ثم سبعة أسئلة تصلح لكل الشركات.`,
      ], list: [
        `**لموقع:** [وكالات إنشاء المواقع](${L.topWeb}).`,
        `**لمنصة بقواعدها الخاصة:** [تطوير البرمجيات حسب الطلب](${L.surMesure}).`,
        `**لتطبيق أندرويد وآيفون:** [شركات تطوير التطبيقات](${L.topApp}).`,
        `**لبيع الأداة لمنظمين آخرين:** [تطوير SaaS](${L.saasList}).`,
        `**للدفع:** [حلول الدفع الإلكتروني](${L.payList}).`,
      ], after: [
        `اطرحوا هذه الأسئلة على كل واحدة، وشركتنا منها.`,
      ], ordered: [
        `**«شخصان يعرضان 660 في الوقت نفسه. أروني شاشة كل منهما.»**`,
        `**«أقدّم ساعة هاتفي. ماذا يحدث؟»**`,
        `**«يصل عرض قبل النهاية بثانيتين. وبعد ذلك؟»**`,
        `**«أقطع الشبكة بعد الضغط مباشرة. هل زايدتُ، نعم أم لا؟»**`,
        `**«أعيدوا البيع أمامي انطلاقاً من السجل.»**`,
        `**«لم يعد الفائز يجيب. ماذا يفعل التطبيق؟»**`,
        `**«باسم من الشيفرة والحسابات والبيانات؟»** باسمكم، كتابةً.`,
      ] },
      { heading: 'Symloop: نبدأ بقطعة واحدة وثلاثين هاتفاً', body: [
        `Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. تبني البرمجيات حسب الطلب، وتطبيقات iOS وأندرويد، ومنصات الويب، وخدمات SaaS، وأنظمة الذكاء الاصطناعي.`,
        `وهذا ما تتسلمونه.`,
      ], list: [
        `**نطاق مكتوب قبل البدء:** شكل البيع، وقواعد المزايدة، والأدوار، وما سينتظر النسخة الثانية.`,
        `**عرض تجريبي كل أسبوعين.** تزايدون بأنفسكم، بهاتفكم، على قطعكم.`,
        `**الشيفرة والحسابات باسمكم.**`,
        `**ذكاء اصطناعي خاص عند الحاجة،** على خوادمكم أو في أوروبا.`,
        `**تقييم 5.0 على Clutch،** تقرؤونه بأنفسكم.`,
      ], after: [
        `انظروا عملنا في [تطوير البرمجيات](${L.soft}) و[تطبيقات الهاتف](${L.mobile}). ثم [راسلونا](${L.contact}) بثلاث قطع وأسوأ ذكرى بيع عندكم. وإن كانت إضافة جاهزة تكفي حالتكم، فسنقول لكم ذلك.`,
      ] },
      { heading: 'أسئلة متكررة', faq: [
        { q: 'كيف أنشئ موقع مزادات في الجزائر؟', a: `اختاروا أولاً شكل البيع ونوعاً واحداً من الأشياء. اكتبوا القواعد: خطوة المزايدة، والتمديد، والسعر الأدنى، والفائز الغائب. ثم ابنوا قطعة واحدة بساعة الخادم وطابور وسجل، واختبروها بثلاثين هاتفاً. وشروط تنظيم البيع يُتحقق منها مع مهني مختص قبل الإطلاق.` },
        { q: 'هل يوجد سكريبت أو برنامج مزادات مجاني؟', a: `توجد سكريبتات وإضافات وخدمات جاهزة، لبعضها نسخة مجانية. وقد يكفي ذلك لبضع قطع في السنة. تحققوا من الساعة المستعملة، والتمديد، والعربية من اليمين إلى اليسار، وتصدير السجل، ووسائل الدفع المستعملة في الجزائر، وتاريخ آخر تحديث.` },
        { q: 'ما العمل أمام عروض الثانية الأخيرة؟', a: `اجعلوا النهاية تتأخر. كل عرض مقبول في الدقيقة الأخيرة يمنح دقيقة جديدة، وتُغلق القطعة بعد دقيقة كاملة بلا عرض. فيجد كل واحد وقتاً للردّ. والحدّ الأقصى يكمل القاعدة: فهو يردّ عمّن ليس أمام الشاشة.` },
        { q: 'ماذا يحدث إذا عرض شخصان المبلغ نفسه في الوقت نفسه؟', a: `يُقبل العرض الذي وصل أولاً إلى الخادم. ويُرفض الثاني فوراً مع الحدّ الأدنى الجديد. وعند تساوي الحدود القصوى، يتقدم الذي أُدخل أولاً. ويجب أن تُكتب القاعدتان في شروط البيع.` },
        { q: 'وإذا انقطعت شبكتي أثناء المزاد؟', a: `لا يُحسب العرض إلا بعد أن يقبله الخادم. ويجب أن تقول الشاشة بوضوح: أُرسل، أو مقبول، أو مرفوض. وإذا ضاع الجواب، سأل الهاتف من جديد بالرقم نفسه، فلا يُكتب شيء مرتين. ومع شبكة غير مضمونة، أعطوا حدّكم الأقصى مسبقاً.` },
        { q: 'كيف تعمل المزايدة التلقائية؟', a: `تُدخلون أعلى مبلغ تقبلونه. وتزايد المنصة عنكم، بخطوة فوق الآخرين، دون تجاوز حدّكم. في مثالنا المركّب، يفوز حدّ أقصى قدره 750 بسعر 730، لأن أفضل عرض منافس كان 720 والخطوة 10.` },
        { q: 'هل أحتاج إلى موقع أم إلى تطبيق مزادات؟', a: `الموقع يكفي للمبيعات المتباعدة: رابط، فيشاهد الناس. ويصبح التطبيق مهماً حين يعود الأشخاص أنفسهم كثيراً ويريدون تنبيهات. وفي الحالتين، احتفظوا بحساب واحد ومحرك واحد، حتى يكون السعر نفسه في كل مكان.` },
        { q: 'هل يمكن طلب ضمان قبل السماح بالمزايدة؟', a: `تقنياً، نعم: يمر الحساب بحالات مثل مطلوب أو مستلم أو معاد أو محتفظ به، ولا يزايد إلا الحساب المستوفي. وموافقة المنظم يدوياً حلّ أبسط. أما ما يحق لكم طلبه أو الاحتفاظ به، فيُتحقق منه مع مهني مختص.` },
        { q: 'كيف يدفع المشترون بعد البيع؟', a: `ببطاقة CIB أو الذهبية إن كان الدفع الإلكتروني مدمجاً، أو بتحويل مع وصل، أو عند الاستلام. المهم أن ينتظر التطبيق تأكيد نظام الدفع، ثم يقترح موعداً لاستلام القطعة.` },
        { q: 'هل يمكن أن يكون موقع المزادات بالعربية والفرنسية؟', a: `نعم، والأفضل التخطيط لذلك منذ الشاشة الأولى. يختار كل واحد لغته، ويزايد الجميع على القطع نفسها. تحققوا في العربية من اتجاه القراءة، وكذلك من المؤقّت والمبالغ، التي يجب أن تحافظ على ترتيبها المعتاد.` },
        { q: 'هل يمكن تنظيم مزاد سيارات بالمنصة نفسها؟', a: `نعم. المحرك واحد، وتتغير صفحة القطعة: رقم الهيكل، وصورة العدّاد، وفيديو التشغيل، والعيوب، والمعاينة، وحالة الأوراق. أغلقوا المركبات واحدة بعد أخرى بدل إغلاقها كلها معاً. والقواعد الخاصة ببيع المركبات يُتحقق منها مع مهني.` },
        { q: 'ما أفضل شركة لإنشاء موقع مزادات في الجزائر؟', a: `هي التي تُريكم عرضين متطابقين يصلان معاً، ونهاية تتأخر، وانقطاع شبكة لا يترك شكاً، وبيعاً يُعاد انطلاقاً من سجله. قارنوا بين ثلاث شركات بالأسئلة السبعة في هذه الصفحة. وSymloop، في الجزائر العاصمة وسطيف، تجيب عن الأسئلة نفسها.` },
      ] },
    ],
    pullQuotes: [
      { after: 2, text: 'المؤقّت مجرد رسم. المهم من يقرر أن الأمر انتهى.' },
      { after: 9, text: 'لا ينتهي البيع عند الساعة 20:00. ينتهي حين لا يبقى من يردّ.' },
      { after: 17, text: 'فائز لا يمكن إعادة حسابه مجرد رأي.' },
    ],
    cta: { eyebrow: 'من القطعة الأولى إلى السجل المعاد', title: 'أي بيع لا تريدون أن تعيشوه مرة أخرى؟', body: 'احكوه لنا، مع ثلاث قطع وصورها. Symloop، شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. نطاق مكتوب قبل البدء، وعرض تجريبي كل أسبوعين، والشيفرة والحسابات باسمكم.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.annonces, kind: 'إعلانات', name: 'إنشاء موقع إعلانات: النشر والتحقق والبحث' },
      { href: L.marketplace, kind: 'سوق إلكترونية', name: 'إنشاء سوق إلكترونية: البائعون والعمولة والدفع' },
      { href: L.creneau, kind: 'حجز', name: 'الموعد نفسه محجوز مرتين: القفل' },
      { href: L.paiement, kind: 'دفع', name: 'دمج الدفع ببطاقة CIB والذهبية' },
      { href: L.notif, kind: 'إشعارات', name: 'إشعار أو SMS أو صندوق رسائل: أي قناة نختار' },
      { href: L.showroom, kind: 'سيارات', name: 'برنامج معرض السيارات: بطاقة لكل هيكل' },
    ] },
  },
};

const KEYWORDS = "site d'enchères, site d'enchères en ligne, site d'enchères algérie, créer un site d'enchères en ligne, créer un site d'enchères, plateforme d'enchères en ligne, plateforme d'enchères, application enchères, application d'enchères, logiciel enchères, logiciel d'enchères en ligne, script site d'enchères, logiciel enchères gratuit, vente aux enchères en ligne en Algérie, vente aux enchères en ligne, enchères de voitures, enchères de matériel, enchère inversée, enchère en direct, enchères sous pli fermé, mise automatique, mise maximale, prolongation de l'enchère, mise de dernière seconde, prix de réserve, pas d'enchère, journal des mises, meilleure entreprise site d'enchères algérie, auction website, auction website development, auction app development, online auction platform, online auction Algeria, auction software, timed auction, reverse auction, car auction website, proxy bidding, anti-sniping, auction script, موقع مزادات, موقع مزادات إلكتروني, تطبيق مزادات, مزاد إلكتروني, إنشاء موقع مزادات, منصة مزادات, برنامج مزادات, مزاد سيارات, مزادات الجزائر, تصميم موقع مزادات, سكريبت مزادات, المزاد العكسي, Symloop";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}

export async function getStaticProps({ locale }) {
  return { props: { ...(await serverSideTranslations(locale, ['common'])) } };
}
