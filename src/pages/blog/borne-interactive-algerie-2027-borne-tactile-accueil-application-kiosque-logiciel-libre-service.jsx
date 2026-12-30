import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/borne-interactive-algerie-2027-borne-tactile-accueil-application-kiosque-logiciel-libre-service.mjs';

const SLUG = 'borne-interactive-algerie-2027-borne-tactile-accueil-application-kiosque-logiciel-libre-service';
const FIGURES = ['tableau', 'enseigne', 'hauteur', 'retour', 'silence'];
const DATE = '2026-12-27';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  sm: '/developpement-logiciel-sur-mesure-algerie/',
  apps: '/top-entreprises-developpement-application-algerie/',
  info: '/top-entreprises-informatiques-algerie/',
  resa: '/sites-reservation-en-ligne-algerie/',
  payer: '/solutions-paiement-en-ligne-algerie/',
  restaurant: '/blog/borne-de-commande-restaurant-algerie-2027-menu-qr-code-commande-a-emporter-file-d-attente-paiement-especes-ecran-cuisine-numero-d-appel/',
  file: '/blog/systeme-de-gestion-de-file-d-attente-algerie-2027-tickets-appel-au-guichet-temps-d-attente-file-virtuelle-par-telephone-nombre-de-guichets/',
  affichage: '/blog/logiciel-affichage-dynamique-algerie-2027-ecrans-magasin-restaurant-entreprise-panneau-led/',
  windows: '/blog/creer-une-application-windows-algerie-2027-logiciel-pc-hors-ligne-imprimante-balance-code-barres/',
  android: '/blog/creer-une-application-android-algerie-2027-telephones-modestes-batterie-permissions-apk-google-play/',
  pwa: '/blog/pwa-ou-application-native-algerie-2027-quand-application-web-installable-suffit-quand-il-faut-les-stores/',
  paiement: '/blog/integrer-paiement-en-ligne-cib-edahabia-application-algerie-2027-page-de-paiement-confirmation-webhook-etats-de-commande-rapprochement-remboursement/',
  hotel: '/blog/logiciel-de-gestion-hoteliere-algerie-2027-planning-des-chambres-reservations-sans-double-vente-arrivees-departs-menage-cloture-de-nuit/',
  clinique: '/blog/logiciel-hopital-clinique-algerie-2027-dossier-patient-admissions-bloc-facturation-des-sejours/',
  catalogue: '/blog/comment-creer-un-catalogue-en-ligne-en-algerie-2027-catalogue-pdf-jamais-a-jour-fiches-produits-prix-par-client-demande-de-devis-sans-boutique/',
  configurateur: '/blog/chaque-devis-prend-deux-heures-configurateur-produit-sur-mesure-application-algerie-2027-options-contraintes-regles-de-prix-nomenclature/',
  visite: '/blog/creer-une-visite-virtuelle-algerie-2027-360-immobilier-hotel-musee-application-logiciel/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  imprimer: '/blog/imprimer-factures-tickets-etiquettes-depuis-votre-application-algerie-2027-pdf-bilingue-imprimante-thermique-numerotation/',
  bilingue: '/blog/application-en-arabe-et-en-francais-algerie-2027-droite-a-gauche-chiffres-dates-polices-traductions-darija-ce-qu-on-construit/',
  maj: '/blog/mettre-a-jour-une-application-mobile-sans-la-casser-algerie-2027-compatibilite-api-deploiement-progressif-mise-a-jour-forcee-correctif/',
  api: '/blog/integrer-logiciel-existant-api-algerie-2027-comptabilite-erp-caisse-webhooks-exports-sans-api/',
  vocal: '/blog/agent-vocal-ia-standard-telephonique-ia-algerie-2027-appels-manques-prise-de-rendez-vous-francais-arabe-darija-temps-de-reponse-transfert/',
  cahier: '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/',
  choisir: '/blog/entreprise-developpement-logiciel-algerie-2027-sur-mesure-ou-logiciel-existant-comment-choisir/',
  // public pages, read in December 2026
  epingler: 'https://support.google.com/android/answer/9455138?hl=en',
  guide: 'https://support.apple.com/en-us/111795',
  assigned: 'https://learn.microsoft.com/en-us/windows/configuration/assigned-access/overview',
  edge: 'https://learn.microsoft.com/en-us/deployedge/microsoft-edge-configure-kiosk-mode',
  locktask: 'https://developer.android.com/work/dpc/dedicated-devices/lock-task-mode',
  applock: 'https://support.apple.com/guide/deployment/app-lock-payload-settings-dep80a981/web',
  reach: 'https://www.access-board.gov/ada/guides/chapter-3-operable-parts/',
  timing: 'https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html',
  target: 'https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html',
};

const CONTENT = {
  fr: {
    kind: 'Accueils, cliniques, hôtels, magasins, musées, écoles · Algérie · 2027',
    title: 'Borne interactive en Algérie (2027) : borne tactile d’accueil, application kiosque et logiciel libre-service',
    dek: 'Une gare sans personnel sur le quai : la personne arrive, lève les yeux, trouve, repart. Voici ce qu’il faut mettre sur l’écran, à quelle hauteur, et surtout comment savoir que la borne s’est arrêtée avant qu’un visiteur vous le dise.',
    publishedAt: 'Décembre 2026', readTime: '30 min de lecture', author: 'Symloop', about: ['Borne interactive', 'Borne tactile', 'Borne tactile en Algérie', 'Borne d’accueil', 'Borne libre-service', 'Application kiosque', 'Logiciel borne interactive', 'Tablette en libre-service', 'Mode kiosque', 'Accueil des visiteurs'],
    intro: [
      `**Une borne interactive, c’est une gare sans personnel sur le quai.** On arrive avec un sac, on lève les yeux, on trouve en quelques secondes, sans rien demander. Si la machine s’arrête, quelqu’un doit le savoir tout de suite.`,
      `Votre accueil répond toute la journée aux cinq mêmes questions. Ou votre hôtel reçoit des clients à une heure du matin. Ou votre catalogue est plus large que votre magasin. Ou vous tenez un musée, un stand, une école. Ou vous voulez poser la même borne tactile dans dix agences et les suivre de loin. Cette page est pour vous.`,
      `**Vous voulez seulement bloquer une tablette sur une seule page, ce soir ?** C’est possible sans nous, et la deuxième partie vous donne les pages officielles. Faites-le d’abord.`,
      `**Une précision, une seule fois.** Le paiement, les pièces d’identité, les données de santé, l’accessibilité et les données personnelles ont leurs règles. Demandez-les à l’autorité compétente ou à une personne du métier : cette page n’en résume aucune. Le hall, l’accueil, les visiteurs, les hauteurs, les secondes et les pannes qui suivent sont des exemples construits. Les pages citées ont été lues en décembre 2026.`,
    ],
    sections: [
      { heading: 'Depuis mardi, elle affiche la même phrase', body: [
        `La scène est inventée. Une belle borne d’accueil arrive dans un hall. La première semaine, tout le monde la touche. On prend des photos.`,
        `La troisième semaine, l’écran montre un message figé depuis mardi. Quelqu’un a scotché une feuille : « en panne ». La file est revenue au guichet. Personne n’a été prévenu, parce que personne n’avait prévu de l’être.`,
      ], after: [
        `Pensez à une gare. La personne qui voyage ne connaît pas le bâtiment. Elle regarde le grand tableau, trouve son quai, et le tableau change pour la suivante. Le jour où il se bloque, un agent le sait avant elle.`,
        `D’où les quatre idées de cette page. La personne en face n’a jamais vu cet écran : elle est debout, un sac à la main, avec du monde derrière elle. Les données de la précédente doivent avoir disparu. Une borne que personne ne surveille finit par s’éteindre. **Et une borne ne remplace pas l’accueil : elle prend les gestes simples et répétés, pour que l’accueil ait du temps pour le reste.**`,
      ] },
      { heading: 'Ce soir : une tablette, une seule page', body: [
        `Vous avez déjà une tablette, un support et une page web ? Bloquez-la et posez-la dans votre entrée. C’est un vrai essai.`,
      ], list: [
        `**Android.** L’épinglage garde [l’écran d’une application affiché jusqu’à ce qu’on le détache](${L.epingler}). Réglez aussi la demande de code avant de détacher. Les menus changent selon l’appareil.`,
        `**iPad.** L’Accès guidé [limite l’appareil à une seule application](${L.guide}), avec un code pour en sortir. On peut même désactiver des zones de l’écran.`,
        `**Windows.** L’accès affecté [ouvre une seule application, ou le navigateur Edge, en plein écran, et la relance si elle se ferme](${L.assigned}). La même page dit quelles éditions de Windows le permettent.`,
      ], after: [
        `Restez à trois mètres, une heure, sans aider. **Si les gens réussissent, vous avez peut-être déjà votre borne. S’ils viennent quand même au guichet, vous savez quoi corriger avant de dépenser.**`,
        `Vous cherchez une borne pour prendre des commandes dans un restaurant ? C’est un autre métier, avec son propre calcul du nombre de bornes : [la borne de commande](${L.restaurant}).`,
      ] },
      { heading: 'Six halls, et jamais la même borne', body: [
        `« Il nous faut une borne interactive. » Oui, mais pour quel geste ? Trouvez votre ligne : le geste qui compte, ce que l’on craint, ce qui tue le projet.`,
      ], preOrdered: [
        `**L’accueil d’une clinique, d’un laboratoire, d’une société.** Le geste : dire que l’on est arrivé, trouver un bureau. La crainte : un nom lu par-dessus l’épaule. Ce qui tue le projet : douze boutons sur le premier écran. Le dossier du patient et les admissions, eux, sont dans [le logiciel de clinique](${L.clinique}).`,
        `**L’arrivée dans un hôtel ou une résidence.** Le geste : retrouver sa réservation à une heure du matin. La crainte : rester dehors avec les enfants. Ce qui tue le projet : aucun numéro où quelqu’un répond. Les chambres et la clôture de nuit sont dans [la gestion hôtelière](${L.hotel}).`,
        `**Le magasin, le showroom.** Le geste : voir la teinte ou la taille qui n’est pas en rayon. La crainte : un prix différent de celui de la caisse. Ce qui tue le projet : un catalogue recopié à la main, donc faux. Commencez par [le catalogue](${L.catalogue}), et par [le configurateur](${L.configurateur}) si le produit se compose.`,
        `**Le musée, le stand, le site touristique.** Le geste : toucher, regarder, passer à la suite. La crainte : un groupe entier devant un seul écran. Ce qui tue le projet : dix minutes de texte. Une [visite virtuelle](${L.visite}) peut vivre sur une borne, si chaque étape tient en un geste.`,
        `**Le centre de formation, le hall d’une école.** Le geste : « Ma salle, mon heure. » La crainte : l’emploi du temps d’hier. Ce qui tue le projet : une personne qui doit retaper les salles chaque matin.`,
        `**Le guichet de paiement ou de documents.** Le geste : payer, imprimer, partir. La crainte : une somme débitée et aucun reçu. Ce qui tue le projet : personne ne sait à qui se plaindre.`,
      ], after: [
        `Si vous vous reconnaissez dans trois lignes, choisissez-en une. **Une borne qui sait tout faire demande au visiteur de tout lire.**`,
      ] },
      { heading: 'Faut-il vraiment une borne ?', body: [
        `Il y a trois formes. Essayez-les dans cet ordre, du plus léger au plus lourd.`,
      ], preOrdered: [
        `**Le téléphone du visiteur, avec un QR code sur le mur.** Rien à acheter, rien à nettoyer, et la personne garde la réponse sur elle. Cela suffit pour un plan, un menu, un formulaire. Cela ne suffit pas si le téléphone est déchargé, si le réseau ne passe pas dans le hall, ou s’il faut un papier.`,
        `**Une tablette en libre-service, sur un pied solide.** Elle suffit pour deux à quatre gestes, à l’intérieur, avec quelqu’un à portée de voix. Elle atteint sa limite quand il faut imprimer, lire une carte, ou tenir seule toute la nuit.`,
        `**Une borne complète.** On dit aussi borne self-service. Un grand écran, un meuble fermé, une imprimante, un lecteur. Elle a sa place quand il y a beaucoup de monde, quand on a besoin d’un papier, ou quand personne n’est là.`,
      ], after: [
        `Le même logiciel peut servir les trois, si on l’a pensé ainsi : une page web qui s’adapte. **Commencez par le mur et le QR code. Il vous dira combien de personnes veulent se servir seules, avant que vous ayez choisi un meuble.**`,
        `Deux voisins à ne pas confondre avec une borne libre-service : l’écran qui montre sans qu’on le touche, c’est [l’affichage dynamique](${L.affichage}). Les tickets, l’appel et le nombre de guichets, c’est [la gestion de file d’attente](${L.file}).`,
      ] },
      { heading: 'Une journée au guichet, une feuille et un crayon', body: [
        `Avant de dessiner un écran, passez une journée ordinaire à côté de votre accueil. Pas la plus calme, pas la pire. Copiez cette feuille.`,
      ], list: [
        `**La demande, avec les mots de la personne.** « C’est où, la radio ? », pas « orientation ».`,
        `**Un bâton par personne.** À la fin du jour, comptez les bâtons.`,
        `**Les secondes au guichet,** chronométrées sur cinq personnes par demande.`,
        `**Aurait-elle pu finir seule ?** Oui, non, peut-être. « Peut-être » compte pour non.`,
        `**Ce qu’il lui manquait :** un numéro, un papier, un stylo, une explication.`,
        `**L’heure.** Le geste de 8 h n’est pas celui de 15 h.`,
        `**La langue** des premiers mots.`,
        `**Ce que l’accueil a fait de plus,** et qu’un écran ne fera pas : rassurer, reconnaître, trouver une solution.`,
      ], after: [
        `**Cette feuille décide des boutons.** Elle vous protège aussi d’une liste écrite en réunion, où chaque service veut le sien.`,
      ] },
      { heading: 'Chaque bouton se paie en secondes de lecture', body: [
        `Notre accueil d’exemple reçoit sept demandes. Pour chacune, nous avons inventé trois nombres : les personnes par jour, les secondes au guichet, et la part qui finit seule à la borne. Pour « j’ai rendez-vous » : 60 personnes, 50 s, 80 %. Cela rend 40 minutes au guichet chaque jour.`,
        `Mais un bouton n’est jamais gratuit. Nous supposons qu’il ajoute 1,5 s de lecture à **toutes** les personnes qui se servent de la borne, même à celles qui cherchent autre chose. Ce ne sont pas les mêmes minutes : les unes sont celles de l’accueil, les autres celles des visiteurs. Nous les mettons quand même en face, parce que la file attend derrière. **Cochez, décochez, et regardez ce qui reste.**`,
      ], visual: 'tableau', after: [
        `Au départ, cinq demandes sont cochées. Elles rendent 79 minutes, la lecture en prend 20,1, il en reste 58,9. Retirez « question sur mon dossier » : vous perdez 3 minutes rendues, et vous en gagnez au total, avec 62,3. Avec les sept boutons, il ne reste que 52,7 minutes, et chaque personne lit pendant 10,5 s avant de toucher.`,
        `Regardez aussi qui fait le travail. Trois demandes, le rendez-vous, le bureau et le papier, rendent 70 des 84 minutes possibles. **Les autres ne sont pas inutiles : elles sont mieux servies par une personne.**`,
        `« J’ai une réclamation » mérite une phrase à part. Dans l’exemple, 5 % finissent seuls. Une personne fâchée devant une machine l’est deux fois. Un seul petit lien suffit, en bas : « Parler à quelqu’un ».`,
      ] },
      { heading: 'Un panneau ne raconte pas, il montre', body: [
        `Voici un premier écran comme on en écrit quand on veut être poli. Il souhaite la bienvenue, il explique, il remercie. Soixante mots. Tous sont justes.`,
        `Dix personnes sont devant. Chacune a sa patience, de 3 à 20 s, dans une liste que nous avons inventée. Nous supposons que l’on lit 3 mots par seconde, debout. **Ajoutez des mots, et regardez le banc.**`,
      ], visual: 'enseigne', after: [
        `Avec 5 mots, 1,7 s, les dix sont là. Avec 25 mots, 8,3 s, il en reste 6. Avec 60 mots, 20 s, il en reste 1. Et regardez où se trouve la phrase la plus utile, « En cas de difficulté, adressez-vous à la personne de l’accueil » : tout en bas, là où une seule personne arrive encore.`,
      ], ordered: [
        `**Une phrase, au plus.** « Touchez votre demande. »`,
        `**De gros boutons, avec les mots de la feuille.** « Où est la radio ? » vaut mieux que « Orientation et services ».`,
        `**L’aide en haut,** toujours à la même place.`,
        `**Le reste après.** Le papier à préparer se dit sur l’écran suivant, à la personne que cela concerne.`,
        `**Les remerciements à la fin.** On les lit en partant, ou jamais, et ce n’est pas grave.`,
      ] },
      { heading: 'Le bouton en bas, l’image en haut', body: [
        `On vous montre un écran haut comme une porte. C’est superbe. Et le bouton principal est à 160 cm, parce que c’était beau sur la maquette.`,
        `Nous avons mis six personnes devant, chacune avec une hauteur confortable qui est notre hypothèse : un enfant de 7 ans, une personne en fauteuil, deux adultes, une personne qui porte un enfant, une personne âgée qui ne lève pas le bras. **Faites glisser le bouton.**`,
      ], visual: 'hauteur', after: [
        `À 100 cm, les six l’atteignent. À 120 cm, l’enfant reste dehors. À 150 cm, il reste 2 personnes. À 170 cm, une seule, la plus grande. Dans l’autre sens, à 70 cm, 3 personnes y arrivent sans se pencher. La bande qui sert tout le monde est étroite : de 90 à 110 cm.`,
        `Notre exemple n’est pas une norme. Pour comparer, un guide officiel américain donne, sans obstacle devant, [une portée de 15 à 48 pouces](${L.reach}), soit environ 38 à 122 cm, et demande que l’on puisse s’en servir d’une seule main. Prenez-le comme un repère de dessin. Ce n’est pas une règle algérienne : pour celles qui s’appliquent chez vous, demandez à l’autorité compétente.`,
        `**Le haut d’un grand écran sert à lire. Le bas sert à toucher.** Mettez l’image, le plan et le mot « Accueil » en haut. Et mesurez depuis le sol fini, pied compris, pas sur le dessin.`,
      ] },
      { heading: 'Debout, un sac à la main, le soleil dans le dos', body: [
        `Le bureau de la personne qui dessine est à l’ombre, avec une chaise. Le hall, non. Voici ce qui change.`,
      ], list: [
        `**Une seule main.** Pas de geste à deux doigts, pas de glissement compliqué. Un appui, un résultat.`,
        `**De grands boutons, bien séparés.** Pour les pages web, le W3C fixe [un minimum de 24 pixels de côté, avec des exceptions](${L.target}), et cite 44 comme mesure plus exigeante. Debout, avec du monde derrière, voyez bien plus grand.`,
        `**Le soleil.** Allez dans le hall à 9 h, à midi et à 16 h. Tournez l’écran avant de monter la luminosité. Un texte foncé sur fond clair se défend mieux contre un reflet.`,
        `**Les gants, les doigts mouillés.** Essayez avec les vôtres, en hiver. Certains écrans les acceptent, d’autres non.`,
        `**Le contraste.** Jamais la couleur seule : un mot, un signe, une forme.`,
        `**Le son.** Utile pour confirmer un appui, pénible pour l’accueil au bout de deux jours. Réglez-le par heure. Et n’annoncez jamais un nom.`,
        `**Une façon de faire sans toucher.** Le QR code de la même page, ou un bouton « appeler quelqu’un ». Certaines personnes ne peuvent pas se servir de l’écran, d’autres n’en ont pas envie.`,
        `**Le sac.** Une petite tablette pour poser ses papiers vaut plus qu’une animation.`,
      ], after: [
        `**Faites l’essai vous-même : un sac dans la main droite, un téléphone qui sonne, une personne qui soupire derrière.** Vous verrez votre écran autrement.`,
      ] },
      { heading: 'Arabe, français, anglais : un seul geste', body: [
        `La personne n’a pas à chercher sa langue dans un menu. Elle la touche, une fois, et tout change.`,
      ], list: [
        `**Trois mots, écrits dans leur langue.** « العربية », « Français », « English ». Pas de drapeaux : un drapeau désigne un pays, pas une langue.`,
        `**Toujours au même endroit,** sur chaque écran. On se trompe, on change d’avis.`,
        `**La page se retourne en arabe.** Les flèches, l’ordre des étapes, le bouton « suivant ». Un numéro de bureau comme « B-12 » garde son sens.`,
        `**Une langue de départ, choisie par la feuille.** Celle des premiers mots entendus au guichet.`,
        `**Le retour à zéro remet aussi la langue.** Sinon, la suivante commence dans la langue de la précédente.`,
        `**Des dessins à côté des mots.** Pour qui lit mal, ou lit une autre langue. Essayez-les : un dessin clair pour vous peut être un mystère pour d’autres.`,
        `**Le papier aussi.** Un ticket en français après un écran en arabe, c’est une promesse oubliée.`,
      ], after: [
        `Les polices, les chiffres et les dates sont dans [une application en arabe et en français](${L.bilingue}).`,
      ] },
      { heading: 'Personne ne doit trouver la page d’avant', body: [
        `Une personne cherche ses résultats, trouve, et s’en va. Elle n’appuie pas sur « terminer ». La suivante s’approche. Que voit-elle ?`,
        `La solution évidente : effacer après quelques secondes sans toucher. Combien ? Nous avons inventé deux listes. Douze personnes encore là, qui lisent ou cherchent une carte, avec leur plus longue pause. Et douze départs, avec les secondes avant la personne suivante. **Tournez l’aiguille.**`,
      ], visual: 'retour', after: [
        `À 40 s, 3 personnes sont coupées en pleine lecture, et 6 arrivées sur 12 trouvent l’écran d’avant. À 10 s, vous coupez 10 personnes. À 120 s, vous ne coupez plus personne, et les 12 suivantes voient tout.`,
        `**Aucun réglage n’est bon tout seul.** Chaque seconde gagnée par les uns est perdue par les autres. Le navigateur Edge a d’ailleurs, dans son mode kiosque, [une remise à zéro après un temps sans activité, à régler en minutes](${L.edge}). En affichage plein écran, elle est désactivée au départ : pensez à la vérifier. Et en minutes, votre file va plus vite.`,
      ] },
      { heading: 'Poser la question avant d’effacer', body: [
        `La sortie n’est pas dans le nombre. Elle est dans deux gestes de plus.`,
      ], preOrdered: [
        `**« Vous êtes encore là ? »** Après 20 s sans toucher, la question couvre tout l’écran. Une personne présente touche « oui » et continue. Dans l’exemple, 7 personnes sur 12 voient la question, et aucune n’est coupée si elle répond. Sans réponse pendant 10 s, tout s’efface.`,
        `**Elle couvre, elle ne s’affiche pas à côté.** C’est là que l’on gagne : dès 20 s, la page privée est cachée. Il ne reste que 3 arrivées sur 12 qui la trouvent, et 1 qui tombe sur la question.`,
        `**Un grand bouton « Terminer »,** sur chaque écran. Supposons que 8 personnes sur 12 le touchent maintenant. Parmi les 4 autres, une seule est suivie de trop près : 1 arrivée sur 12 voit encore la page d’avant.`,
      ], after: [
        `Dix secondes pour répondre, est-ce assez ? Pour les pages web, le W3C admet plusieurs solutions, dont celle-ci : [avertir avant la fin, et laisser au moins 20 secondes pour prolonger d’un geste simple](${L.timing}). Dans notre exemple, passer de 10 à 20 s n’expose rien de plus, puisque la question cache déjà la page. **Prenez donc 20.** Le seul coût : 3 arrivées sur 12, au lieu de 1, trouvent la question à la place de l’accueil.`,
        `Et le dernier cas, celui qui reste ? Il se règle avant : **ne montrez rien de privé qui ne soit pas nécessaire.** Un écran qui affiche « Bonjour, votre bureau est le 12 » n’a rien à cacher.`,
      ] },
      { heading: 'Ce qui ne doit jamais rester sur la vitre', body: [
        `Une borne est un ordinateur dans un lieu public. Tout ce qu’elle garde peut être vu, pris en photo, ou emporté avec elle.`,
      ], list: [
        `**Le nom entier et le motif de la visite.** « Rendez-vous de 9 h 20, bureau 12 » suffit. Le mot « cardiologie » n’a pas besoin d’être lu par la file.`,
        `**Ce que l’on tape.** Pas de champ qui propose les noms des personnes d’avant. Un clavier de la borne, qui n’apprend rien.`,
        `**Le numéro de téléphone,** masqué après la frappe, sauf les derniers chiffres.`,
        `**La photo, si une caméra lit un code.** Elle lit, elle ne garde pas. Un voyant montre qu’elle est allumée. Et une phrase dit à quoi elle sert.`,
        `**Le lecteur de documents.** Demandez d’abord s’il est nécessaire. Une pièce copiée « au cas où » est un risque que personne n’a demandé. Pour ce qui est permis, voyez l’autorité compétente.`,
        `**Le papier oublié dans l’imprimante.** Un message, un son, et un bac fermé en dessous pour ce que l’on n’a pas pris.`,
        `**Les fichiers dans la machine.** La borne envoie, reçoit une réponse, puis oublie. Volée ce soir, elle ne doit rien raconter.`,
        `**L’épaule du voisin.** Un trait au sol, un écran un peu incliné, un filtre qui assombrit la vue de côté.`,
      ], after: [
        `Posez-vous cette question pour chaque écran : **« Et si la personne suivante était un collègue, un voisin, un cousin ? »** Elle fait le tri plus vite qu’un long document.`,
      ] },
      { heading: 'Fermée à clé, avec une porte pour vous', body: [
        `L’épinglage de ce soir suffit pour un essai. Pas pour un hall ouvert à tous. La documentation d’Android le dit clairement : avec l’épinglage, [la personne peut sortir quand elle veut, alors que le mode verrouillé n’ouvre que les applications autorisées](${L.locktask}).`,
      ], list: [
        `**Une seule application,** et aucune sortie vers le système. Ni notification, ni barre, ni lien qui ouvre un navigateur.`,
        `**Elle démarre seule.** On rétablit le courant, et la borne revient sur son premier écran, sans clavier ni mot de passe.`,
        `**Un geste caché pour l’entretien,** puis un code personnel. Pas le même code pour tout le monde, pas écrit sous la machine.`,
        `**Les prises USB fermées,** par le meuble et par le réglage. Une prise libre dans un hall sera essayée.`,
        `**Les mises à jour la nuit.** Une mise à jour du système qui s’affiche à 10 h devant dix personnes, c’est une panne.`,
        `**Pas de liens vers le monde.** Une page externe mène à une autre, puis à une autre. Montrez un QR code à la place.`,
        `**Le clavier de la borne, pas celui du système,** qui peut ouvrir ses propres réglages.`,
      ], after: [
        `**Donnez la borne à une personne curieuse de quinze ans, pendant dix minutes, avec un défi : « sors de l’application ».** Notez comment elle fait. Corrigez. Recommencez.`,
      ] },
      { heading: 'Android, Windows, ou une page en plein écran', body: [
        `Pour créer une application pour une borne, il y a quatre chemins. Aucun n’est le meilleur. Regardez ce qu’il faut brancher, et qui s’en occupera.`,
      ], list: [
        `**Une page web en plein écran.** Ce que cela donne : un seul endroit à corriger, le même contenu sur la borne et sur le téléphone. Ce que cela coûte : parler à une imprimante ou à un lecteur demande plus de travail. Voyez [application web installable ou native](${L.pwa}).`,
        `**Une application Android sur tablette ou écran Android.** Ce que cela donne : un vrai mode verrouillé, une machine compacte. Ce que cela coûte : des modèles très différents, et la question « combien de temps recevra-t-il des mises à jour ? ». Le détail est dans [créer une application Android](${L.android}).`,
        `**Un iPad.** Une société qui gère son parc peut [verrouiller l’appareil sur une application, qui se rouvre après un redémarrage](${L.applock}). Ce que cela coûte : vérifier d’abord, auprès de leur fabricant, que l’imprimante et le lecteur voulus savent lui parler.`,
        `**Windows.** Ce que cela donne : un vrai ordinateur, que votre équipe connaît peut-être déjà. Ce que cela coûte : un système plus large, donc plus de portes à fermer. Le programme, les imprimantes et l’installation sont dans [créer une application Windows](${L.windows}).`,
      ], after: [
        `**Demandez à la société : « Que se passe-t-il si, dans trois ans, ce modèle n’existe plus ? »** Un contenu qui vit dans une page web, avec une petite partie propre à la machine, déménage plus facilement.`,
      ] },
      { heading: 'La machine : écrivez des exigences, pas une marque', body: [
        `Nous ne vendons pas de meuble et nous n’en recommandons aucun. Voici ce qu’il faut écrire, puis faire signer par le fournisseur.`,
      ], list: [
        `**La taille de l’écran et sa hauteur,** pied compris, avec le bas de la zone tactile.`,
        `**Le pied.** Il ne bouge pas quand on s’appuie. Il ne dépasse pas là où une roue ou une canne passe.`,
        `**La chaleur.** Votre hall en août, porte ouverte, pas une salle climatisée.`,
        `**La poussière.** Où est le filtre, et qui l’ouvre ?`,
        `**Le courant.** Il saute, il revient. Une petite batterie de secours laisse le temps de fermer proprement et d’envoyer un dernier message.`,
        `**Le câble.** Caché, tenu, impossible à arracher d’un coup de pied ou d’aspirateur.`,
        `**Le nettoyage.** Quel produit, combien de fois, par qui. Et un écran « nettoyage » qui ne réagit plus pendant une minute.`,
        `**La serrure.** Combien de clés, chez qui.`,
        `**Les pièces.** L’écran, l’imprimante et l’ordinateur se changent-ils séparément ? En combien de vis ?`,
        `**L’allumage.** À 8 h, à 18 h, le vendredi : tout seul.`,
      ], after: [
        `Demandez à voir une machine du même modèle déjà posée quelque part depuis un an. **Une borne neuve ne vous apprend rien. Une borne d’un an vous dit tout.**`,
      ] },
      { heading: 'Chaque appareil branché est une panne de plus', body: [
        `Un lecteur, une imprimante, une caméra. Chacun est utile. Chacun a aussi un câble, un pilote et un jour où il ne répond plus.`,
      ], list: [
        `**L’imprimante de tickets.** Du papier, une lame, un rouleau qui finit. Il faut la voir venir : « il reste peu de papier ». Le contenu du ticket est dans [imprimer tickets et étiquettes](${L.imprimer}).`,
        `**Le lecteur de code.** Il lit le QR code d’une convocation. Essayez-le avec un écran de téléphone rayé, et avec la luminosité au plus bas.`,
        `**Le lecteur de carte ou de badge.** Que fait la borne d’une carte inconnue ? Une phrase, pas un silence.`,
        `**La caméra.** Seulement si un geste en dépend.`,
      ], after: [
        `**Pour chacun, écrivez la phrase de secours.** « Je n’ai plus de papier. Photographiez ce numéro, ou allez au bureau 3. » Une borne sans imprimante qui l’avoue sert encore. Une borne qui attend sans rien dire, non.`,
        `Et posez la question qui fâche : cet appareil est-il pour le visiteur, ou pour la démonstration ?`,
      ] },
      { heading: 'Payer à la borne, sans toucher à la carte', body: [
        `Une bonne pratique, simple à retenir : **la borne ne voit jamais le numéro de carte.** Le paiement passe par un terminal certifié, fourni par la banque ou par le prestataire de paiement. La borne lui donne un montant. Il répond « accepté » ou « refusé ». C’est tout.`,
      ], list: [
        `**Le montant, écrit en grand,** avant et après.`,
        `**Le doute.** Le terminal ne répond plus : la personne a-t-elle payé ? La borne doit le demander au système de paiement, jamais deviner, et ne jamais faire payer une seconde fois « pour voir ».`,
        `**Le reçu.** Papier, ou un code à photographier. Sans lui, la personne revient au guichet, et elle a raison.`,
        `**Les espèces.** Un appareil qui avale des billets demande un coffre, une clé, une personne qui compte. Avant cela, essayez : « Votre numéro est le 47, payez au bureau 2. »`,
        `**Le soir.** Le total de la borne et celui de la banque doivent être les mêmes. Quelqu’un regarde.`,
      ], after: [
        `Les états d’un paiement, la confirmation et le remboursement sont expliqués dans [intégrer le paiement en ligne](${L.paiement}). Pour les règles, voyez votre banque et l’autorité compétente.`,
      ] },
      { heading: 'Le réseau s’en va, la borne reste', body: [
        `La connexion tombe. Que fait votre borne d’accueil ? Décidez-le avant, écran par écran.`,
      ], list: [
        `**Elle continue :** le plan, les horaires, les questions fréquentes, les étages. Ces pages sont déjà dans la machine.`,
        `**Elle note et envoie plus tard :** « je suis là », un message, une demande de rappel. Avec un numéro donné tout de suite.`,
        `**Elle refuse, avec une phrase :** le paiement, un résultat, une place qu’un autre peut prendre au même moment.`,
        `**Elle date ce qu’elle montre.** « Salles mises à jour à 7 h 50. »`,
      ], after: [
        `La pire réponse est une roue qui tourne. **Écrivez la phrase : « Je ne peux pas le faire maintenant. Allez au bureau 3, on vous attend. »** Et prévenez le bureau 3.`,
        `La file des envois, les doublons et les conflits au retour du réseau ont leur page : [l’application hors ligne](${L.horsligne}).`,
      ] },
      { heading: 'Qui entend le silence ?', body: [
        `Voici une semaine inventée. Le lieu ouvre de 8 h à 18 h, cinq jours, soit 50 h. Quatre pannes : l’application se fige le jour 1 à 14 h, le câble du réseau est débranché le jour 2 à 15 h, le papier finit le jour 3 à 14 h, l’écran meurt le jour 4 à 13 h.`,
        `Nos règles. Une fois que l’on sait, il faut 30 min pour relancer, rebrancher ou changer le rouleau, et 5 h pour remplacer l’écran. On ne compte que les heures ouvertes. Reste une seule question : **quand sait-on ? Choisissez qui regarde.**`,
      ], visual: 'silence', after: [
        `Si personne ne regarde, un visiteur finit par le dire au bout de 8 h d’ouverture : 38 h 30 hors service sur 50 h. Avec un passage chaque matin à 8 h, 22 h 30. Avec un signe de vie toutes les 5 minutes et un message après deux signes manquants, 7 h 10. Si la borne se relance aussi toute seule, en 5 min, 6 h 45.`,
        `Même machine, mêmes pannes. **C’est le temps avant de savoir qui fait la différence, pas la marque du meuble.** Le redémarrage automatique gagne peu dans cet exemple : 25 min. Il ne répare qu’une panne sur quatre, l’application figée. Pour le câble, le papier et l’écran, il faut une main.`,
      ], ordered: [
        `**Le signe vient de l’application,** pas de la machine. Un ordinateur allumé avec un écran figé dirait « tout va bien ».`,
        `**Il dit aussi l’état :** papier, réseau, imprimante, version. Dans l’exemple, « plus de papier » deux fois de suite compte comme un signe manquant.`,
        `**C’est le serveur qui remarque l’absence.** Une borne sans réseau ne peut pas appeler au secours.`,
        `**Le message arrive chez une personne qui a un nom,** et chez une seconde si la première ne répond pas. « L’équipe » ne se lève pas.`,
        `**Il se tait la nuit et le vendredi.** Dix fausses alertes, et plus personne ne lit la onzième.`,
        `**Une borne arrêtée le dit.** Un écran simple : « Je suis arrêtée, allez au bureau 3. » Mieux qu’une feuille scotchée.`,
      ] },
      { heading: 'Dix bornes, dix villes, un seul bureau', body: [
        `Une borne, on va la voir. Dix bornes d’Alger à Tamanrasset, non. Voici ce qu’un bon logiciel de borne interactive montre depuis votre bureau.`,
      ], list: [
        `**Une ligne par borne.** Ville, version, dernier signe, papier, dernière personne servie. Le rouge s’écrit aussi avec un mot.`,
        `**Le contenu se change ici.** Un horaire, un étage, une phrase. Avec un aperçu de l’écran entier, une date de début et le nom de la personne qui a validé.`,
        `**Du commun et du local.** Les langues et les couleurs pour toutes, les bureaux et le plan pour chacune.`,
        `**Une borne reste exprès sur l’ancienne version,** quelques jours. Si la nouvelle se comporte mal, vous avez de quoi comparer, et un chemin de retour.`,
        `**Une borne la première,** pas dix à la fois. Celle d’à côté, le mardi matin.`,
        `**Un journal lisible par une personne.** « 10 h 42, Oran, plus de papier. 10 h 55, papier remis. » Pas un numéro d’erreur tout seul.`,
        `**Un remplacement sans vous.** On sort une machine neuve du carton, on scanne un code, elle devient « Oran, entrée nord ».`,
      ], after: [
        `La nouvelle version par étapes et le retour en arrière sont expliqués dans [mettre à jour une application sans la casser](${L.maj}). **Commencez à une borne, mais donnez-lui un nom de lieu dès le premier jour.** Le jour où la deuxième arrive, rien n’est à renommer.`,
      ] },
      { heading: 'La borne ne sait rien toute seule', body: [
        `« Vous avez rendez-vous à 9 h 20. » D’où le sait-elle ? D’un logiciel qui existe déjà chez vous. La borne pose une question, elle reçoit une réponse courte.`,
      ], list: [
        `**Les rendez-vous.** Elle demande « ce numéro, aujourd’hui ? » et reçoit une heure et un bureau. Rien de plus.`,
        `**Le dossier.** Elle signale une arrivée ou un document déposé. Elle ne lit pas le dossier.`,
        `**Le stock.** « En réserve, oui ou non. » Un magasin qui affiche une quantité fausse perd deux fois.`,
        `**Les salles.** Lues dans l’emploi du temps, jamais retapées.`,
        `**L’interface la plus étroite possible.** Une borne volée ne doit pas ouvrir une porte vers tout le reste. Chaque borne a sa propre clé, que l’on coupe à distance.`,
      ], after: [
        `Votre logiciel n’a pas d’interface ? Un fichier déposé chaque nuit peut suffire pour des salles, pas pour un paiement. Les chemins possibles sont dans [relier un logiciel existant](${L.api}).`,
        `**Et si l’information n’existe nulle part, la borne n’est pas votre premier projet.** Rangez d’abord les rendez-vous.`,
      ] },
      { heading: '« وين نخلّص؟ » : une IA à l’accueil', body: [
        `Les gens ne parlent pas comme des boutons. « Win nkhelles ? », « c’est pour la radio de ma mère », « where do I pay ». Une IA peut comprendre ces phrases, en darija, en français ou en anglais, et ouvrir la bonne page. C’est son vrai métier ici : trouver le bon quai.`,
      ], list: [
        `**Elle ouvre une page qui existe.** Elle choisit dans votre liste, elle ne rédige pas une réponse libre.`,
        `**Elle n’invente ni bureau, ni horaire, ni prix.** Ils viennent de vos données, ou ne sont pas dits.`,
        `**Elle montre ce qu’elle a compris.** « Vous voulez payer ? Oui. Non. »`,
        `**Elle sait dire « je ne sais pas »,** et appelle une personne, avec la phrase déjà écrite.`,
        `**Pas d’avis médical,** pas de conseil sur un dossier. Elle indique une porte.`,
        `**Les boutons restent.** On doit pouvoir tout faire sans elle, y compris quand le réseau est coupé.`,
        `**La voix dans un hall bruyant : essayez.** À 10 h, avec deux enfants, un chariot et une annonce. Tout le monde n’a pas envie de dire son affaire à haute voix. Proposez toujours le doigt.`,
      ], after: [
        `Écrivez cinquante phrases entendues au guichet, avec la bonne page en face. **C’est votre examen. On le repasse à chaque changement, et on compte.** Pour le téléphone, le sujet voisin est [l’agent vocal](${L.vocal}). Ce que Symloop construit avec l’IA est sur [cette page](${L.ai}).`,
      ] },
      { heading: 'Mesurer la borne, pas les gens', body: [
        `Vous voulez savoir si elle sert. Vous n’avez besoin d’aucun nom, et d’aucun visage.`,
      ], list: [
        `**Commencées, par jour.** Quelqu’un a touché le premier écran.`,
        `**Terminées.** La personne est arrivée au bout : un bureau trouvé, un papier sorti.`,
        `**Abandonnées, et sur quel écran.** C’est le nombre le plus utile de tous. Un écran qui perd du monde a un mot de trop, ou une question gênante.`,
        `**Aidées par une personne.** L’accueil a un petit bouton ou une croix sur une feuille.`,
        `**Coupées par le retour à zéro.** Si ce nombre monte, revoyez vos secondes.`,
        `**Les minutes hors service,** par borne, visibles par la direction.`,
        `**Et au guichet :** refaites la feuille du premier jour, un mois après. C’est elle qui répond à « est-ce que cela a servi ? ».`,
      ], after: [
        `Pas de caméra pour deviner l’âge ou l’humeur. Pas de parcours relié à un nom. **Si un chiffre ne change aucune décision, ne le gardez pas.**`,
      ] },
      { heading: 'Dix personnes qui ne l’ont jamais vue', body: [
        `Votre équipe connaît trop bien le projet pour le tester. Invitez dix personnes. Debout. Avec un sac.`,
      ], preOrdered: [
        `**Une phrase, puis le silence.** « Vous avez rendez-vous à 9 h 20. » Personne ne parle, personne ne montre du doigt.`,
        `**Notez la première seconde.** Où se posent les yeux ? Où va le doigt ?`,
        `**Notez les mots.** « Ah, c’est là ? » est une correction gratuite.`,
        `**Des personnes différentes.** Âge, taille, langue, lunettes oubliées, fauteuil.`,
        `**Un soir avec le réseau coupé.** Que dit chaque écran ?`,
        `**Un rouleau de papier que l’on laisse finir.** Qui a reçu le message, et quand ?`,
        `**Le courant coupé au milieu d’un geste.** On rallume. La borne revient seule, et la page de la personne n’est plus là.`,
        `**Partir sans rien toucher.** Une seconde personne arrive juste après. Que voit-elle ?`,
        `**Quarante personnes à la suite,** un jour d’ouverture, avec quelqu’un de l’équipe à côté qui compte et ne touche rien.`,
      ], after: [
        `**Une personne qui échoue n’a pas mal fait. C’est l’écran.** Corrigez le mot, puis rappelez deux personnes, pas les mêmes.`,
      ] },
      { heading: 'Quand il ne faut pas installer de borne', body: [
        `Nous préférons le dire maintenant. Dans ces cas, gardez votre énergie.`,
      ], list: [
        `**Il y a peu de monde.** Vingt visites par jour, une personne souriante : vous avez déjà mieux.`,
        `**Personne ne veut s’en occuper.** Pas de nom pour le papier, pas de nom pour le message. Elle s’arrêtera.`,
        `**Chaque demande est différente.** La feuille d’une journée n’a que des bâtons isolés.`,
        `**Le vrai problème est derrière.** Les gens attendent un médecin, pas une information. Une borne les fera attendre plus vite.`,
        `**Un panneau suffit.** « Radiologie, premier étage, à gauche. » Un bon panneau ne tombe jamais en panne.`,
        `**Elle sert à supprimer l’accueil.** Les cas difficiles restent, et il n’y a plus personne pour eux.`,
        `**« Les autres en ont une. »** Allez voir la leur, un mercredi, au bout d’un an.`,
      ], after: [
        `**Refaire trois panneaux et mettre un QR code est un projet sérieux.** Faites-le, comptez pendant deux semaines, puis reparlez de la borne.`,
      ] },
      { heading: 'Les mots du devis, sans mystère', body: [
        `Pour la personne qui s’occupe de l’informatique, et pour vous, le jour de la réunion.`,
      ], list: [
        `**Mode kiosque.** L’appareil n’affiche que ce que vous avez choisi. Conseil : demandez comment on en sort, et qui le sait.`,
        `**Mode application unique (single app mode).** Une seule application, verrouillée par le système. Conseil : différent d’un simple épinglage.`,
        `**Signe de vie (heartbeat).** Un petit message régulier : « je suis là ». Conseil : qui remarque quand il manque ?`,
        `**Chien de garde (watchdog).** Un surveillant dans la machine, qui relance l’application figée. Conseil : qu’il note chaque relance.`,
        `**MDM.** L’outil qui règle et suit un parc d’appareils de loin. Conseil : utile à partir de quelques machines, et le compte doit être à votre nom.`,
        `**Expiration de session (session timeout).** Le temps sans toucher avant de tout effacer. Conseil : avec une question avant.`,
        `**Cache hors ligne.** Les pages gardées dans la machine pour les jours sans réseau. Conseil : avec une date.`,
        `**Périphérique.** Tout ce qui se branche. Conseil : un appareil, une phrase de secours.`,
        `**SDK.** La boîte à outils que le fabricant donne aux développeurs pour parler à son appareil. Conseil : demandez-la avant d’acheter la machine.`,
        `**Enceinte (enclosure).** Le meuble autour. Conseil : qui a la clé ?`,
      ] },
      { heading: 'Huit étapes, et la première est en papier', body: [
        `Aucune date ici. Une preuve à chaque pas, que vous voyez de vos yeux.`,
      ], preOrdered: [
        `**Des écrans en papier,** collés à la bonne hauteur, dans le vrai hall. Preuve : dix vrais visiteurs posent le doigt au bon endroit, sans aide.`,
        `**La feuille d’une journée.** Preuve : chaque bouton a son nombre de bâtons.`,
        `**Un seul geste, en vrai.** Preuve : sur une tablette bloquée, une personne trouve son bureau, et l’accueil ne bouge pas.`,
        `**Le retour à zéro.** Preuve : deux personnes se suivent, la seconde ne voit rien de la première.`,
        `**Le silence entendu.** Preuve : on débranche la borne sans prévenir, et le message arrive chez la bonne personne.`,
        `**Le lien avec votre logiciel.** Preuve : un rendez-vous changé au bureau change à la borne.`,
        `**La machine définitive.** Preuve : une journée d’août, le soleil, le papier fini, la batterie.`,
        `**La deuxième borne.** Preuve : elle est posée par une personne qui n’a pas construit la première, avec une feuille.`,
      ], after: [
        `La première étape demande du papier et du ruban adhésif. **Si dix personnes hésitent devant une feuille, un bel écran ne les aidera pas.**`,
      ] },
      { heading: 'Une page à envoyer, la même à tout le monde', body: [
        `Une feuille, les mêmes mots pour chaque société. Vous pourrez comparer les réponses.`,
      ], preOrdered: [
        `**Le lieu,** parmi les six, avec une photo du hall à midi.`,
        `**Le geste principal,** en une phrase dite par un visiteur.`,
        `**La feuille d’une journée,** avec les bâtons.`,
        `**Ce que la borne ne fera pas,** et vers qui elle envoie.`,
        `**Les langues,** à l’écran et sur le papier.`,
        `**La hauteur du bouton principal,** et qui doit pouvoir l’atteindre.`,
        `**Ce qui est privé,** et ce que l’on n’affiche jamais.`,
        `**Le logiciel à relier,** avec le nom de la personne qui le connaît.`,
        `**Ce qui se branche :** imprimante, lecteur, terminal de paiement. Le moins possible.`,
        `**Sans réseau :** ce qui continue, ce qui s’arrête, la phrase affichée.`,
        `**Le message de panne :** qui le reçoit, qui le reçoit ensuite.`,
        `**Combien de bornes,** maintenant et peut-être plus tard, et dans quelles villes.`,
        `**Qui fournit la machine, qui fournit le logiciel,** et à quel nom sont le code et les comptes.`,
      ], after: [
        `Pour écrire la suite : [le cahier des charges d’une application](${L.cahier}). Pour décider entre un produit existant et un outil à vous : [logiciel existant ou sur mesure](${L.choisir}).`,
      ] },
      { heading: 'Les meilleures entreprises pour une borne interactive en Algérie', body: [
        `Cette page ne classe personne. Disons-le clairement : **nous n’avons pas vérifié lesquelles de ces sociétés ont déjà construit une borne.** Demandez-le-leur. Pour une borne tactile en Algérie, voici des listes avec leurs sources, selon ce que vous cherchez.`,
      ], list: [
        `**L’application de la borne, sur tablette ou en page web :** les [entreprises de développement d’application](${L.apps}).`,
        `**Un logiciel relié à vos rendez-vous, à vos dossiers, à votre stock :** le [développement de logiciel sur mesure](${L.sm}).`,
        `**La machine, le réseau, l’installation :** les [entreprises informatiques](${L.info}).`,
        `**Des rendez-vous en ligne avant la borne :** les [sites de réservation](${L.resa}).`,
        `**Le paiement :** les [solutions de paiement en ligne](${L.payer}).`,
      ], after: [
        `Le logiciel et la machine peuvent venir de deux fournisseurs. Ce n’est pas un défaut, si une question a sa réponse écrite : **quand elle s’arrête, qui répond ?** Posez les sept suivantes à toutes, la nôtre comprise.`,
      ], ordered: [
        `**« La borne se fige un mardi à 14 h. Qui le sait, et à quelle heure ? »**`,
        `**« Montrez-nous une borne ou une application que vous suivez depuis un an. »**`,
        `**« Que voit la personne suivante si la précédente part sans rien toucher ? »**`,
        `**« Débranchez le réseau devant nous. Que dit l’écran ? »**`,
        `**« Que garde la machine, si on la vole ce soir ? »**`,
        `**« L’écran meurt. Est-ce vous, ou l’autre fournisseur ? Qui appelle qui ? »**`,
        `**« Nous changeons de machine, ou de société. Que gardons-nous ? »**`,
      ] },
      { heading: 'Symloop : le logiciel, pas le meuble', body: [
        `Symloop est une société de logiciel à Alger et à Sétif, avec plus de 100 projets livrés. Elle construit des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA, dont des IA privées, sur les serveurs du client ou en Europe. **Nous construisons le logiciel ; la machine se choisit avec un fournisseur de matériel.** Si un QR code sur le mur suffit, gardez le QR code.`,
        `Quatre choses décrivent sa façon de travailler.`,
      ], list: [
        `**Un périmètre écrit avant de commencer :** quels gestes, quelles langues, quelle machine, ce qui se passe sans réseau, qui reçoit le message de panne. Si un point vous tient à cœur, un modèle d’imprimante par exemple, faites-le écrire là.`,
        `**Une démonstration toutes les deux semaines.** Venez avec une personne de l’accueil.`,
        `**Le code et les comptes au nom du client.** Pour une autre règle, sur le suivi à distance par exemple, demandez qu’elle soit écrite dans le périmètre.`,
        `**Une note de 5,0 sur Clutch,** à lire à la source.`,
      ], after: [
        `Regardez [le développement de logiciels](${L.soft}) et [les applications iOS et Android](${L.mobile}), puis [écrivez-nous](${L.contact}) avec trois choses : la feuille d’une journée, une photo du hall à midi, et le nom de la personne qui changera le papier.`,
      ] },
      { heading: 'Douze questions sur la borne interactive', faq: [
        { q: 'Qu’est-ce qu’une borne interactive ?', a: `Un écran tactile posé dans un lieu public, qui permet de faire un geste seul : trouver un bureau, signaler son arrivée, chercher un produit, imprimer un papier. Derrière, il y a une application verrouillée, un lien avec vos logiciels, et quelqu’un qui sait quand elle s’arrête. Sans ces trois-là, c’est une tablette sur un pied.` },
        { q: 'Tablette ou borne complète ?', a: `Une tablette suffit pour deux à quatre gestes simples, à l’intérieur, avec quelqu’un pas loin. Une borne complète a sa place quand il faut imprimer, lire une carte, servir beaucoup de monde ou tenir seule la nuit. Commencez par la tablette, ou même par un QR code : vous apprendrez ce que les gens demandent vraiment.` },
        { q: 'Comment bloquer une tablette sur une seule application ?', a: `Sur Android, avec l’épinglage d’application. Sur iPad, avec l’Accès guidé. Sur Windows, avec l’accès affecté. Les pages officielles sont en haut de cet article. C’est très bien pour essayer. Pour un lieu ouvert à tous, il faut un verrouillage plus fort, géré pour tout le parc, d’où l’on ne sort pas en appuyant longtemps.` },
        { q: 'Une borne tactile marche-t-elle sans internet ?', a: `En partie, si on l’a prévu. Le plan, les horaires et les questions simples restent dans la machine. Une arrivée peut être notée et envoyée plus tard. Un paiement ou un résultat attend le réseau, et l’écran le dit, avec le bureau où aller. Coupez la connexion un soir pour voir ce qui se passe.` },
        { q: 'À quelle hauteur faut-il placer les boutons ?', a: `Dans notre exemple construit, les six personnes atteignent un bouton placé entre 90 et 110 cm du sol. Un guide américain donne une portée d’environ 38 à 122 cm sans obstacle : c’est un repère de dessin, pas une règle algérienne. Collez une feuille au mur à la hauteur prévue, et faites essayer dix personnes, dont une en fauteuil et un enfant.` },
        { q: 'Android ou Windows pour une borne ?', a: `Cela dépend de ce que l’on branche et de qui s’en occupe. Android donne une machine compacte avec un mode verrouillé. Windows est un ordinateur entier, donc avec plus de portes à fermer. Si le contenu vit dans une page web, le choix est moins lourd : on peut changer de machine sans tout refaire.` },
        { q: 'Peut-on payer sur une borne libre-service ?', a: `Oui, avec un terminal certifié fourni par la banque ou le prestataire de paiement. La borne envoie un montant et reçoit une réponse, elle ne voit jamais le numéro de carte. Prévoyez le cas où le terminal ne répond plus, et un reçu. Les règles et les contrats se demandent à la banque et à l’autorité compétente.` },
        { q: 'Peut-elle imprimer un ticket ou un document ?', a: `Oui. Mais une imprimante demande de la présence : un rouleau finit, un papier se coince. Il faut un message avant la fin du papier, un nom pour le changer, et une phrase à l’écran quand il n’y en a plus. Demandez-vous d’abord si une photo de l’écran ne suffirait pas.` },
        { q: 'Quelles langues mettre sur une borne en Algérie ?', a: `Celles que votre accueil entend. L’arabe et le français pour commencer, l’anglais si vous recevez des visiteurs étrangers. Chaque langue s’écrit avec son propre nom, sans drapeau, et se choisit d’un geste. La page se retourne en arabe. Et après chaque personne, la borne revient à sa langue de départ.` },
        { q: 'Que deviennent les données après chaque visiteur ?', a: `Elles doivent quitter l’écran et la machine. Un bouton « Terminer », une question après quelques secondes sans toucher, puis un retour à zéro. La borne n’affiche que le nécessaire, et ne garde ni noms ni photos. Ce que votre serveur conserve, et combien de temps, se décide avec l’autorité compétente ou une personne du métier.` },
        { q: 'Comment savoir que la borne est en panne ?', a: `L’application envoie un signe de vie toutes les quelques minutes, avec son état. Quand il manque deux fois, un serveur prévient une personne qui a un nom. Dans notre semaine construite, cela fait passer l’arrêt de 38 h 30 à 7 h 10 sur 50 h. Essayez : débranchez la borne sans prévenir, et regardez l’heure du message.` },
        { q: 'De quoi dépend le budget ?', a: `Du nombre de gestes, des langues, des appareils branchés, du paiement, du logiciel à relier, de ce qui doit marcher sans réseau, du nombre de bornes et du suivi à distance. La machine se chiffre à part, chez un fournisseur de matériel. Personne ne peut répondre sérieusement sans un périmètre écrit : demandez-le, avec des écrans en papier comme première étape.` },
      ] },
    ],
    pullQuotes: [
      { after: 5, text: 'Chaque bouton est lu par tout le monde, même par ceux qui cherchent autre chose.' },
      { after: 11, text: 'Aucun nombre de secondes n’est bon tout seul. Il faut poser la question.' },
      { after: 19, text: 'C’est le temps avant de savoir qui fait la différence.' },
    ],
    cta: { eyebrow: 'Un hall, un geste, dix visiteurs', title: 'Quelle question votre accueil entend-il toute la journée ?', body: 'Comptez pendant une journée, prenez une photo du hall à midi, et dites-nous qui changera le papier. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: L.file, kind: 'File', name: 'Système de gestion de file d’attente' },
      { href: L.affichage, kind: 'Écrans', name: 'Logiciel d’affichage dynamique' },
      { href: L.windows, kind: 'Windows', name: 'Créer une application Windows' },
      { href: L.android, kind: 'Android', name: 'Créer une application Android' },
      { href: L.horsligne, kind: 'Sans réseau', name: 'Application hors ligne et synchronisation' },
      { href: L.restaurant, kind: 'Restaurant', name: 'Borne de commande pour restaurant' },
    ] },
  },
  en: {
    kind: 'Reception desks, clinics, hotels, shops, museums, schools · Algeria · 2027',
    title: 'Interactive kiosk in Algeria (2027): touch screen kiosk for reception, kiosk app and self-service software',
    dek: 'A station with no staff on the platform: people arrive, look up, find their way and leave. Here is what to put on the screen, at what height, and above all how to know that the kiosk has stopped before a visitor tells you.',
    publishedAt: 'December 2026', readTime: '29 min read', author: 'Symloop', about: ['Interactive kiosk', 'Touch screen kiosk', 'Self-service kiosk', 'Check-in kiosk', 'Kiosk app', 'Kiosk software', 'Kiosk mode', 'Self-service tablet', 'Visitor reception', 'Interactive kiosk in Algeria'],
    intro: [
      `**An interactive kiosk is a station with no staff on the platform.** People arrive with a bag, look up, and find their way in a few seconds without asking anyone. If the machine stops, somebody has to know at once.`,
      `Your reception desk answers the same five questions all day. Or your hotel receives guests at one in the morning. Or your catalogue is wider than your shop. Or you run a museum, a stand, a school. Or you want to put the same touch screen kiosk in ten branches and look after them from far away. This page is for you.`,
      `**Do you only want to lock one tablet on one page, tonight?** You can do it without us, and the second part gives you the official pages. Do that first.`,
      `**One clarification, once only.** Payment, identity documents, health data, accessibility and personal data have their own rules. Ask the competent authority or a professional: this page summarises none of them. The hall, the desk, the visitors, the heights, the seconds and the breakdowns below are constructed examples. The pages quoted were read in December 2026.`,
    ],
    sections: [
      { heading: 'It has shown the same sentence since Tuesday', body: [
        `The scene is invented. A beautiful reception kiosk arrives in an entrance hall. In the first week, everybody touches it. People take photographs.`,
        `In the third week, the screen shows a message that has been frozen since Tuesday. Somebody has taped a sheet of paper on it: “out of order”. The queue is back at the desk. Nobody was told, because nobody had planned to be told.`,
      ], after: [
        `Think of a station. A person who travels does not know the building. They look at the big board, find their platform, and the board changes for the next one. On the day it jams, a member of staff knows before they do.`,
        `Hence the four ideas of this page. The person in front has never seen this screen: they are standing, a bag in one hand, with people behind them. The previous person’s data must be gone. A kiosk nobody watches ends up switched off. **And a kiosk does not replace the desk: it takes the simple, repeated gestures, so that the desk has time for the rest.**`,
      ] },
      { heading: 'Tonight: one tablet, one page', body: [
        `Do you already have a tablet, a stand and a web page? Lock it and put it in your entrance. It is a real test.`,
      ], list: [
        `**Android.** App pinning keeps [one app’s screen in view until it is unpinned](${L.epingler}). Also turn on the request for a code before unpinning. The menus change from one device to another.`,
        `**iPad.** Guided Access [limits the device to a single app](${L.guide}), with a passcode to leave it. You can even switch off areas of the screen.`,
        `**Windows.** Assigned access [opens a single application, or the Edge browser, in full screen, and starts it again if it closes](${L.assigned}). The same page says which editions of Windows allow it.`,
      ], after: [
        `Stand three metres away for an hour, and do not help. **If people manage, you may already have your kiosk. If they still come to the desk, you know what to correct before you spend anything.**`,
        `Are you looking for a kiosk that takes orders in a restaurant? That is another trade, with its own calculation of how many kiosks you need: [the ordering kiosk](${L.restaurant}).`,
      ] },
      { heading: 'Six halls, and never the same kiosk', body: [
        `“We need an interactive kiosk.” Yes, but for which gesture? Find your line: the gesture that matters, what is feared, what kills the project.`,
      ], preOrdered: [
        `**The reception of a clinic, a laboratory, a company.** The gesture: say that you have arrived, find an office. The fear: a name read over somebody’s shoulder. What kills the project: twelve buttons on the first screen. The patient file and admissions live in [the clinic software](${L.clinique}).`,
        `**Arrival at a hotel or a residence.** The gesture: find your booking at one in the morning. The fear: being left outside with the children. What kills the project: no number that somebody answers. Rooms and the night audit are in [hotel management](${L.hotel}).`,
        `**The shop, the showroom.** The gesture: see the colour or the size that is not on the shelf. The fear: a price that differs from the till. What kills the project: a catalogue copied by hand, therefore wrong. Start with [the catalogue](${L.catalogue}), and with [the configurator](${L.configurateur}) if the product is assembled from choices.`,
        `**The museum, the stand, the tourist site.** The gesture: touch, look, move on. The fear: a whole group in front of one screen. What kills the project: ten minutes of text. A [virtual tour](${L.visite}) can live on a kiosk, if each step fits in one gesture.`,
        `**The training centre, the school hall.** The gesture: “My room, my time.” The fear: yesterday’s timetable. What kills the project: a person who has to retype the rooms every morning.`,
        `**The payment or document counter.** The gesture: pay, print, leave. The fear: money taken and no receipt. What kills the project: nobody knows who to complain to.`,
      ], after: [
        `If you recognise yourself in three lines, choose one. **A kiosk that can do everything asks the visitor to read everything.**`,
      ] },
      { heading: 'Do you really need a kiosk?', body: [
        `There are three forms. Try them in this order, from the lightest to the heaviest.`,
      ], preOrdered: [
        `**The visitor’s phone, with a QR code on the wall.** Nothing to buy, nothing to clean, and people keep the answer with them. It is enough for a map, a menu, a form. It is not enough if the phone is flat, if the network does not reach the hall, or if a paper is needed.`,
        `**A self-service tablet on a solid stand.** It is enough for two to four gestures, indoors, with somebody within earshot. It reaches its limit when you have to print, read a card, or hold out alone all night.`,
        `**A full kiosk.** Some call it a self-service kiosk. A large screen, a closed cabinet, a printer, a reader. It has its place when there are many people, when a paper is needed, or when nobody is there.`,
      ], after: [
        `The same software can serve all three, if it was designed that way: a web page that adapts. **Start with the wall and the QR code. They will show you how many people want to serve themselves, before you have chosen a cabinet.**`,
        `Two neighbours not to confuse with a self-service kiosk: the screen that shows without being touched is [digital signage](${L.affichage}). Tickets, calling and the number of counters are [queue management](${L.file}).`,
      ] },
      { heading: 'One day at the desk, a sheet and a pencil', body: [
        `Before drawing a screen, spend an ordinary day next to your reception desk. Not the quietest, not the worst. Copy this sheet.`,
      ], list: [
        `**The request, in the person’s own words.** “Where’s the X-ray?”, not “orientation”.`,
        `**One tally mark per person.** At the end of the day, count the marks.`,
        `**The seconds at the desk,** timed on five people per request.`,
        `**Could they have finished alone?** Yes, no, maybe. “Maybe” counts as no.`,
        `**What they were missing:** a number, a paper, a pen, an explanation.`,
        `**The time.** The gesture of 8:00 is not the gesture of 15:00.`,
        `**The language** of the first words.`,
        `**What the desk did on top of that,** and a screen will not do: reassure, recognise, find a way out.`,
      ], after: [
        `**This sheet decides the buttons.** It also protects you from a list written in a meeting, where every department wants its own.`,
      ] },
      { heading: 'Every button is paid for in seconds of reading', body: [
        `The desk of our example receives seven requests. For each one we invented three numbers: the people per day, the seconds at the desk, and the share that finishes alone at the kiosk. For “I have an appointment”: 60 people, 50 s, 80%. That gives the desk back 40 minutes a day.`,
        `But a button is never free. We assume that it adds 1.5 s of reading for **everyone** who uses the kiosk, even those who are looking for something else. These are not the same minutes: some belong to the desk, the others to the visitors. We still set them against each other, because the queue is waiting behind. **Tick, untick, and look at what is left.**`,
      ], visual: 'tableau', after: [
        `At the start, five requests are ticked. They give back 79 minutes, reading takes 20.1 of them, 58.9 are left. Remove “a question about my file”: you lose 3 minutes given back, and you still come out ahead, with 62.3. With all seven buttons, only 52.7 minutes are left, and each person reads for 10.5 s before touching anything.`,
        `Look too at what does the work. Three requests, the appointment, the office and the paper, give back 70 of the 84 possible minutes. **The others are not useless: they are better served by a person.**`,
        `“I have a complaint” deserves a sentence of its own. In the example, 5% finish alone. Somebody angry in front of a machine is angry twice. One small link is enough, at the bottom: “Talk to somebody”.`,
      ] },
      { heading: 'A board does not explain, it points', body: [
        `Here is a first screen as we write it when we want to be polite. It welcomes, it explains, it thanks. Sixty words. All of them are right.`,
        `Ten people stand in front of it. Each has their own patience, from 3 to 20 s, in a list that we invented. We assume that people read 3 words per second, standing. **Add words, and watch the bench.**`,
      ], visual: 'enseigne', after: [
        `With 5 words, 1.7 s, all ten are there. With 25 words, 8.3 s, 6 are left. With 60 words, 20 s, 1 is left. And look at where the most useful sentence is, “If you have any difficulty, please ask at the desk”: right at the bottom, where a single person still arrives.`,
      ], ordered: [
        `**One sentence, at most.** “Touch your request.”`,
        `**Big buttons, with the words of the sheet.** “Where is the X-ray?” is better than “Orientation and services”.`,
        `**Help at the top,** always in the same place.`,
        `**The rest afterwards.** The paper to have ready is mentioned on the next screen, to the person it concerns.`,
        `**Thanks at the end.** People read them as they leave, or never, and that does not matter.`,
      ] },
      { heading: 'The button low, the picture high', body: [
        `You are shown a screen as tall as a door. It is superb. And the main button is at 160 cm, because it looked good on the mock-up.`,
        `We put six people in front of it, each with a comfortable height that is our assumption: a child of 7, a person in a wheelchair, two adults, a person carrying a child, an older person who does not raise their arm. **Slide the button.**`,
      ], visual: 'hauteur', after: [
        `At 100 cm, all six reach it. At 120 cm, the child is left out. At 150 cm, 2 people remain. At 170 cm, only one, the tallest. In the other direction, at 70 cm, 3 people get there without bending down. The band that serves everybody is narrow: from 90 to 110 cm.`,
        `Our example is not a standard. For comparison, an official American guide gives, with nothing in the way, [a reach of 15 to 48 inches](${L.reach}), about 38 to 122 cm, and asks that the parts can be used with one hand. Take it as a reference for design. It is not an Algerian rule: for the ones that apply to you, ask the competent authority.`,
        `**The top of a big screen is for reading. The bottom is for touching.** Put the picture, the map and the word “Reception” at the top. And measure from the finished floor, base included, not on the drawing.`,
      ] },
      { heading: 'Standing, a bag in one hand, the sun behind', body: [
        `The desk of the person who designs is in the shade, with a chair. The hall is not. Here is what changes.`,
      ], list: [
        `**One hand only.** No two-finger gesture, no complicated swipe. One press, one result.`,
        `**Large buttons, well apart.** For web pages, the W3C sets [a minimum of 24 pixels a side, with exceptions](${L.target}), and mentions 44 as a stricter measure. Standing, with people behind, go much larger.`,
        `**The sun.** Go to the hall at 9:00, at noon and at 16:00. Turn the screen before raising the brightness. Dark text on a light background stands up better to a reflection.`,
        `**Gloves, wet fingers.** Try with yours, in winter. Some screens accept them, others do not.`,
        `**Contrast.** Never colour alone: a word, a sign, a shape.`,
        `**Sound.** Useful to confirm a press, tiresome for the desk after two days. Set it by hour. And never announce a name.`,
        `**A way without touching.** The QR code of the same page, or a “call somebody” button. Some people cannot use the screen, others do not feel like it.`,
        `**The bag.** A small shelf to put papers on is worth more than an animation.`,
      ], after: [
        `**Try it yourself: a bag in your right hand, a phone ringing, somebody sighing behind you.** You will look at your screen differently.`,
      ] },
      { heading: 'Arabic, French, English: one gesture', body: [
        `People should not have to look for their language in a menu. They touch it, once, and everything changes.`,
      ], list: [
        `**Three words, written in their own language.** “العربية”, “Français”, “English”. No flags: a flag stands for a country, not a language.`,
        `**Always in the same place,** on every screen. People make mistakes, people change their minds.`,
        `**The page turns around in Arabic.** The arrows, the order of the steps, the “next” button. An office number such as “B-12” keeps its direction.`,
        `**A starting language, chosen by the sheet.** The one of the first words heard at the desk.`,
        `**Going back to zero resets the language too.** Otherwise the next person starts in the previous person’s language.`,
        `**Drawings next to the words.** For those who read with difficulty, or read another language. Test them: a drawing that is clear to you may be a mystery to others.`,
        `**The paper as well.** A ticket in French after a screen in Arabic is a forgotten promise.`,
      ], after: [
        `Fonts, numbers and dates are in [an application in Arabic and French](${L.bilingue}).`,
      ] },
      { heading: 'Nobody should find the page before theirs', body: [
        `Somebody looks for their results, finds them, and walks away. They do not press “finish”. The next person steps up. What do they see?`,
        `The obvious solution: erase after a few seconds without a touch. How many? We invented two lists. Twelve people who are still there, reading or looking for a card, with their longest pause. And twelve departures, with the seconds before the next person. **Turn the hand.**`,
      ], visual: 'retour', after: [
        `At 40 s, 3 people are cut off while reading, and 6 arrivals out of 12 find the previous screen. At 10 s, you cut off 10 people. At 120 s, you no longer cut off anyone, and the next 12 see everything.`,
        `**No setting is right on its own.** Every second gained by some is lost by the others. The Edge browser has, in its kiosk mode, [a reset after a time without activity, set in minutes](${L.edge}). In full-screen display it is switched off at the start: remember to check it. And counted in minutes, your queue is faster than that.`,
      ] },
      { heading: 'Ask before erasing', body: [
        `The way out is not in the number. It is in two more gestures.`,
      ], preOrdered: [
        `**“Are you still there?”** After 20 s without a touch, the question covers the whole screen. Somebody who is there touches “yes” and goes on. In the example, 7 people out of 12 see the question, and none is cut off if they answer. With no answer for 10 s, everything is erased.`,
        `**It covers, it does not appear at the side.** This is where you gain: from 20 s on, the private page is hidden. Only 3 arrivals out of 12 still find it, and 1 meets the question.`,
        `**A big “Finish” button,** on every screen. Suppose that 8 people out of 12 now touch it. Among the other 4, only one is followed too closely: 1 arrival out of 12 still sees the previous page.`,
      ], after: [
        `Are ten seconds enough to answer? For web pages, the W3C accepts several solutions, and this is one of them: [warn people before time runs out, and give them at least 20 seconds to extend it with a simple action](${L.timing}). In our example, going from 10 to 20 s exposes nothing more, since the question already hides the page. **So take 20.** The only cost: 3 arrivals out of 12, instead of 1, find the question in place of the first screen.`,
        `And the last case, the one that remains? It is settled beforehand: **show nothing private that is not needed.** A screen that says “Hello, your office is number 12” has nothing to hide.`,
      ] },
      { heading: 'What must never stay on the glass', body: [
        `A kiosk is a computer in a public place. Everything it keeps can be seen, photographed, or carried away with it.`,
      ], list: [
        `**The full name and the reason for the visit.** “Appointment at 9:20, office 12” is enough. The word “cardiology” does not need to be read by the queue.`,
        `**What people type.** No field that suggests the names of the people before. A keyboard belonging to the kiosk, which learns nothing.`,
        `**The phone number,** masked after typing, except for the last digits.`,
        `**The picture, if a camera reads a code.** It reads, it does not keep. A light shows that it is on. And a sentence says what it is for.`,
        `**The document reader.** First ask whether it is needed. A document copied “just in case” is a risk nobody asked for. For what is allowed, see the competent authority.`,
        `**The paper forgotten in the printer.** A message, a sound, and a closed tray underneath for what was not taken.`,
        `**The files in the machine.** The kiosk sends, receives an answer, then forgets. Stolen tonight, it must have nothing to tell.`,
        `**The neighbour’s shoulder.** A line on the floor, a slightly tilted screen, a filter that darkens the view from the side.`,
      ], after: [
        `Ask yourself this question for every screen: **“What if the next person were a colleague, a neighbour, a cousin?”** It sorts things out faster than a long document.`,
      ] },
      { heading: 'Locked, with a door for you', body: [
        `Tonight’s pinning is enough for a test. Not for a hall open to everyone. The Android documentation says it clearly: with pinning, [the person can leave whenever they want, while the locked mode only opens authorised applications](${L.locktask}).`,
      ], list: [
        `**One application only,** and no way out to the system. No notification, no bar, no link that opens a browser.`,
        `**It starts by itself.** The power comes back, and the kiosk returns to its first screen, with no keyboard and no password.`,
        `**A hidden gesture for maintenance,** then a personal code. Not the same code for everybody, not written under the machine.`,
        `**USB ports closed,** by the cabinet and by the settings. A free port in a hall will be tried.`,
        `**Updates at night.** A system update that appears at 10:00 in front of ten people is a breakdown.`,
        `**No links to the outside world.** One external page leads to another, then to another. Show a QR code instead.`,
        `**The kiosk’s own keyboard, not the system’s,** which may open its own settings.`,
      ], after: [
        `**Give the kiosk to somebody curious, aged fifteen, for ten minutes, with a challenge: “get out of the application”.** Note how they do it. Correct. Start again.`,
      ] },
      { heading: 'Android, Windows, or a web page in full screen', body: [
        `To create an app for a kiosk, there are four paths. None is the best. Look at what has to be plugged in, and at who will take care of it.`,
      ], list: [
        `**A web page in full screen.** What it gives: one place to correct, the same content on the kiosk and on the phone. What it costs: talking to a printer or a reader takes more work. See [installable web app or native app](${L.pwa}).`,
        `**An Android app on a tablet or an Android screen.** What it gives: a real locked mode, a compact machine. What it costs: models that differ a lot, and the question “how long will it receive updates?”. The detail is in [creating an Android app](${L.android}).`,
        `**An iPad.** A company that manages its devices can [lock the device on one app, which opens again after a restart](${L.applock}). What it costs: checking first, with their manufacturer, that the printer and the reader you want can talk to it.`,
        `**Windows.** What it gives: a real computer, which your team may already know. What it costs: a wider system, therefore more doors to close. The program, the printers and the installation are in [creating a Windows application](${L.windows}).`,
      ], after: [
        `**Ask the company: “What happens if this model no longer exists in three years?”** Content that lives in a web page, with a small part specific to the machine, moves house more easily.`,
      ] },
      { heading: 'The machine: write requirements, not a brand', body: [
        `We do not sell cabinets and we recommend none. Here is what to write down, then have the supplier sign.`,
      ], list: [
        `**The size of the screen and its height,** base included, with the bottom of the touch area.`,
        `**The base.** It does not move when somebody leans on it. It does not stick out where a wheel or a cane passes.`,
        `**Heat.** Your hall in August, door open, not an air-conditioned room.`,
        `**Dust.** Where is the filter, and who opens it?`,
        `**Power.** It cuts, it comes back. A small backup battery leaves time to close cleanly and send one last message.`,
        `**The cable.** Hidden, held, impossible to pull out with a foot or a vacuum cleaner.`,
        `**Cleaning.** Which product, how many times, by whom. And a “cleaning” screen that does not react for a minute.`,
        `**The lock.** How many keys, held by whom.`,
        `**The parts.** Can the screen, the printer and the computer be changed separately? With how many screws?`,
        `**Switching on.** At 8:00, at 18:00, on Fridays: by itself.`,
      ], after: [
        `Ask to see a machine of the same model that has been standing somewhere for a year. **A new kiosk teaches you nothing. A one-year-old kiosk tells you everything.**`,
      ] },
      { heading: 'Every device you plug in is one more breakdown', body: [
        `A reader, a printer, a camera. Each is useful. Each also has a cable, a driver, and a day when it stops answering.`,
      ], list: [
        `**The ticket printer.** Paper, a blade, a roll that runs out. You have to see it coming: “not much paper left”. What goes on the ticket is in [printing tickets and labels](${L.imprimer}).`,
        `**The code reader.** It reads the QR code of an appointment letter. Try it with a scratched phone screen, and with the brightness at its lowest.`,
        `**The card or badge reader.** What does the kiosk do with an unknown card? A sentence, not a silence.`,
        `**The camera.** Only if a gesture depends on it.`,
      ], after: [
        `**For each one, write the fallback sentence.** “I have no more paper. Photograph this number, or go to office 3.” A kiosk without a printer that admits it is still useful. A kiosk that waits without a word is not.`,
        `And ask the awkward question: is this device for the visitor, or for the demonstration?`,
      ] },
      { heading: 'Paying at the kiosk, without touching the card', body: [
        `A good practice, simple to remember: **the kiosk never sees the card number.** Payment goes through a certified terminal, supplied by the bank or the payment provider. The kiosk gives it an amount. It answers “accepted” or “refused”. That is all.`,
      ], list: [
        `**The amount, written large,** before and after.`,
        `**Doubt.** The terminal no longer answers: has the person paid? The kiosk must ask the payment system, never guess, and never make people pay a second time “to see”.`,
        `**The receipt.** Paper, or a code to photograph. Without it, people come back to the desk, and they are right.`,
        `**Cash.** A device that swallows banknotes calls for a safe, a key, a person who counts. Before that, try: “Your number is 47, pay at office 2.”`,
        `**In the evening.** The kiosk’s total and the bank’s total must be the same. Somebody looks.`,
      ], after: [
        `The states of a payment, the confirmation and the refund are explained in [integrating online payment](${L.paiement}). For the rules, see your bank and the competent authority.`,
      ] },
      { heading: 'The network goes, the kiosk stays', body: [
        `The connection drops. What does your check-in kiosk do? Decide beforehand, screen by screen.`,
      ], list: [
        `**It goes on with:** the map, the opening hours, the frequent questions, the floors. These pages are already in the machine.`,
        `**It notes and sends later:** “I have arrived”, a message, a request to be called back. With a number given straight away.`,
        `**It refuses, with a sentence:** a payment, a result, a place that somebody else may take at the same moment.`,
        `**It dates what it shows.** “Rooms updated at 7:50.”`,
      ], after: [
        `The worst answer is a wheel that turns. **Write the sentence: “I cannot do that now. Go to office 3, they are expecting you.”** And tell office 3.`,
        `The queue of messages to send, duplicates and conflicts when the network returns have their own page: [the offline application](${L.horsligne}).`,
      ] },
      { heading: 'Who hears the silence?', body: [
        `Here is an invented week. The place opens from 8:00 to 18:00, five days, 50 h in all. Four breakdowns: the application freezes on day 1 at 14:00, the network cable is pulled out on day 2 at 15:00, the paper runs out on day 3 at 14:00, the screen dies on day 4 at 13:00.`,
        `Our rules. Once somebody knows, it takes 30 min to restart, plug back in or change the roll, and 5 h to replace the screen. Only opening hours count. One question is left: **when does somebody know? Choose who is watching.**`,
      ], visual: 'silence', after: [
        `If nobody watches, a visitor ends up saying it after 8 opening hours: 38 h 30 min out of order in 50 h. With a check every morning at 8:00, 22 h 30 min. With a sign of life every 5 minutes and a message after two missing signs, 7 h 10 min. If the kiosk also restarts itself, in 5 min, 6 h 45 min.`,
        `Same machine, same breakdowns. **What makes the difference is the time before somebody knows, not the brand of the cabinet.** The automatic restart gains little in this example: 25 min. It repairs only one breakdown in four, the frozen application. The cable, the paper and the screen need a hand.`,
      ], ordered: [
        `**The sign comes from the application,** not from the machine. A computer that is on, with a frozen screen, would say “all is well”.`,
        `**It also gives the state:** paper, network, printer, version. In the example, “no more paper” twice in a row counts as a missing sign.`,
        `**It is the server that notices the absence.** A kiosk without a network cannot call for help.`,
        `**The message reaches a person who has a name,** and a second one if the first does not answer. “The team” does not get up from its chair.`,
        `**It keeps quiet at night and on Fridays.** Ten false alerts, and nobody reads the eleventh.`,
        `**A stopped kiosk says so.** A simple screen: “I am out of order, go to office 3.” Better than a sheet held with tape.`,
      ] },
      { heading: 'Ten kiosks, ten towns, one office', body: [
        `One kiosk, you walk over and look. Ten kiosks from Algiers to Tamanrasset, you do not. Here is what good kiosk software shows you from your office.`,
      ], list: [
        `**One line per kiosk.** Town, version, last sign, paper, last person served. Red is also written with a word.`,
        `**Content is changed from here.** An opening time, a floor, a sentence. With a preview of the whole screen, a start date and the name of the person who approved it.`,
        `**Shared and local.** Languages and colours for all, offices and map for each one.`,
        `**One kiosk stays on the old version on purpose,** for a few days. If the new one behaves badly, you have something to compare with, and a way back.`,
        `**One kiosk goes first,** not ten at once. The one next door, on a Tuesday morning.`,
        `**A journal that a person can read.** “10:42, Oran, no more paper. 10:55, paper put back.” Not an error number on its own.`,
        `**A replacement without you.** A new machine comes out of its box, somebody scans a code, it becomes “Oran, north entrance”.`,
      ], after: [
        `The new version in stages and the way back are explained in [updating an application without breaking it](${L.maj}). **Start with one kiosk, but give it the name of a place from the first day.** On the day the second one arrives, there is nothing to rename.`,
      ] },
      { heading: 'The kiosk knows nothing by itself', body: [
        `“You have an appointment at 9:20.” How does it know? From software that already exists at your place. The kiosk asks a question, it receives a short answer.`,
      ], list: [
        `**Appointments.** It asks “this number, today?” and receives a time and an office. Nothing more.`,
        `**The file.** It reports an arrival or a document dropped off. It does not read the file.`,
        `**Stock.** “In the storeroom, yes or no.” A shop that shows a wrong quantity loses twice.`,
        `**Rooms.** Read from the timetable, never retyped.`,
        `**The narrowest interface possible.** A stolen kiosk must not open a door to everything else. Each kiosk has its own key, which can be cut from a distance.`,
      ], after: [
        `Does your software have no interface? A file left every night may be enough for rooms, not for a payment. The possible paths are in [connecting existing software](${L.api}).`,
        `**And if the information exists nowhere, the kiosk is not your first project.** Tidy up the appointments first.`,
      ] },
      { heading: '“وين نخلّص؟”: an AI at reception', body: [
        `People do not speak like buttons. “Win nkhelles?”, “c’est pour la radio de ma mère”, “where do I pay”. An AI can understand these sentences, in darija, in French or in English, and open the right page. That is its real job here: finding the right platform.`,
      ], list: [
        `**It opens a page that exists.** It chooses from your list, it does not write a free answer.`,
        `**It invents no office, no opening time and no price.** They come from your data, or they are not said.`,
        `**It shows what it understood.** “Do you want to pay? Yes. No.”`,
        `**It can say “I do not know”,** and call a person, with the sentence already written.`,
        `**No medical opinion,** no advice about a file. It points to a door.`,
        `**The buttons stay.** People must be able to do everything without it, including when the network is cut.`,
        `**Voice in a noisy hall: test it.** At 10:00, with two children, a trolley and an announcement. Not everyone feels like saying their business out loud. Always offer the finger.`,
      ], after: [
        `Write down fifty sentences heard at the desk, with the right page beside each. **That is your exam. It is taken again at every change, and the marks are counted.** For the telephone, the neighbouring subject is [the voice agent](${L.vocal}). What Symloop builds with AI is on [this page](${L.ai}).`,
      ] },
      { heading: 'Measure the kiosk, not the people', body: [
        `You want to know whether it is useful. You need no name for that, and no face.`,
      ], list: [
        `**Started, per day.** Somebody touched the first screen.`,
        `**Finished.** The person got to the end: an office found, a paper printed.`,
        `**Abandoned, and on which screen.** This is the most useful number of all. A screen that loses people has one word too many, or an awkward question.`,
        `**Helped by a person.** The desk has a small button, or a tick on a sheet.`,
        `**Cut off by the return to zero.** If this number climbs, look at your seconds again.`,
        `**Minutes out of order,** per kiosk, visible to management.`,
        `**And at the desk:** fill in the sheet of the first day again, a month later. That is what answers “was it any use?”.`,
      ], after: [
        `No camera to guess age or mood. No path tied to a name. **If a number changes no decision, do not keep it.**`,
      ] },
      { heading: 'Ten people who have never seen it', body: [
        `Your team knows the project too well to test it. Invite ten people. Standing. With a bag.`,
      ], preOrdered: [
        `**One sentence, then silence.** “You have an appointment at 9:20.” Nobody speaks, nobody points.`,
        `**Note the first second.** Where do the eyes land? Where does the finger go?`,
        `**Note the words.** “Oh, it’s there?” is a free correction.`,
        `**Different people.** Age, height, language, glasses left at home, a wheelchair.`,
        `**One evening with the network cut.** What does each screen say?`,
        `**One roll of paper that you let run out.** Who received the message, and when?`,
        `**The power cut in the middle of a gesture.** Switch it back on. The kiosk returns by itself, and the person’s page is no longer there.`,
        `**Leaving without touching anything.** A second person arrives just after. What do they see?`,
        `**Forty people in a row,** on an opening day, with a member of the team beside it who counts and touches nothing.`,
      ], after: [
        `**Somebody who fails has done nothing wrong. The screen has.** Correct the word, then call back two people, not the same ones.`,
      ] },
      { heading: 'When not to install a kiosk', body: [
        `We would rather say it now. In these cases, save your energy.`,
      ], list: [
        `**There are few people.** Twenty visits a day and a smiling person: you already have better.`,
        `**Nobody wants to look after it.** No name for the paper, no name for the message. It will stop.`,
        `**Every request is different.** The sheet of the day holds nothing but single marks.`,
        `**The real problem is behind.** People are waiting for a doctor, not for information. A kiosk will make them wait sooner.`,
        `**A sign is enough.** “X-ray, first floor, on the left.” A good sign never breaks down.`,
        `**It is meant to do away with the desk.** The difficult cases remain, and there is nobody left for them.`,
        `**“The others have one.”** Go and see theirs, on a Wednesday, after a year.`,
      ], after: [
        `**Redoing three signs and putting up a QR code is a serious project.** Do it, count for two weeks, then talk about the kiosk again.`,
      ] },
      { heading: 'The words of the quotation, without mystery', body: [
        `For the person who looks after IT, and for you, on the day of the meeting.`,
      ], list: [
        `**Kiosk mode.** The device shows only what you have chosen. Advice: ask how to leave it, and who knows.`,
        `**Single app mode.** One application, locked by the system. Advice: not the same thing as simple pinning.`,
        `**Heartbeat.** A small regular message, the sign of life: “I am here”. Advice: who notices when it is missing?`,
        `**Watchdog.** A guard inside the machine, which restarts the frozen application. Advice: have it note every restart.`,
        `**MDM.** The tool that sets up and follows a fleet of devices from a distance. Advice: useful from a few machines on, and the account must be in your name.`,
        `**Session timeout.** The time without a touch before everything is erased. Advice: with a question first.`,
        `**Offline cache.** The pages kept in the machine for days without a network. Advice: with a date.`,
        `**Peripheral.** Everything that is plugged in. Advice: one device, one fallback sentence.`,
        `**SDK.** The toolbox that the manufacturer gives developers so that they can talk to its device. Advice: ask for it before buying the machine.`,
        `**Enclosure.** The cabinet around it. Advice: who has the key?`,
      ] },
      { heading: 'Eight steps, and the first is made of paper', body: [
        `No date here. One proof at each step, which you see with your own eyes.`,
      ], preOrdered: [
        `**Paper screens,** stuck up at the right height, in the real hall. Proof: ten real visitors put their finger in the right place, without help.`,
        `**The sheet of one day.** Proof: every button has its number of marks.`,
        `**One gesture, for real.** Proof: on a locked tablet, somebody finds their office, and the desk does not move.`,
        `**The return to zero.** Proof: two people follow each other, the second sees nothing of the first.`,
        `**The silence heard.** Proof: the kiosk is unplugged without warning, and the message reaches the right person.`,
        `**The link with your software.** Proof: an appointment changed in the office changes at the kiosk.`,
        `**The final machine.** Proof: a day in August, the sun, the paper finished, the battery.`,
        `**The second kiosk.** Proof: it is installed by somebody who did not build the first, with one sheet of instructions.`,
      ], after: [
        `The first step takes paper and adhesive tape. **If ten people hesitate in front of a sheet, a beautiful screen will not help them.**`,
      ] },
      { heading: 'One page to send, the same to everyone', body: [
        `One sheet, the same words for every company. You will be able to compare the answers.`,
      ], preOrdered: [
        `**The place,** among the six, with a photograph of the hall at noon.`,
        `**The main gesture,** in one sentence spoken by a visitor.`,
        `**The sheet of one day,** with the marks.`,
        `**What the kiosk will not do,** and who it sends people to.`,
        `**The languages,** on the screen and on paper.`,
        `**The height of the main button,** and who must be able to reach it.`,
        `**What is private,** and what is never shown.`,
        `**The software to connect,** with the name of the person who knows it.`,
        `**What is plugged in:** printer, reader, payment terminal. As little as possible.`,
        `**Without a network:** what goes on, what stops, the sentence shown.`,
        `**The breakdown message:** who receives it, who receives it next.`,
        `**How many kiosks,** now and perhaps later, and in which towns.`,
        `**Who supplies the machine, who supplies the software,** and in whose name the code and the accounts are.`,
      ], after: [
        `To write the rest: [the specification of an application](${L.cahier}). To decide between an existing product and a tool of your own: [existing or custom software](${L.choisir}).`,
      ] },
      { heading: 'The best companies for an interactive kiosk in Algeria', body: [
        `This page ranks nobody. Let us say it plainly: **we have not checked which of these companies have already built a kiosk.** Ask them. For a touch screen kiosk in Algeria, here are lists with their sources, depending on what you are looking for.`,
      ], list: [
        `**The kiosk app, on a tablet or as a web page:** the [app development companies](${L.apps}).`,
        `**Software connected to your appointments, your files, your stock:** [custom software development](${L.sm}).`,
        `**The machine, the network, the installation:** the [IT companies](${L.info}).`,
        `**Online appointments before the kiosk:** the [booking websites](${L.resa}).`,
        `**Payment:** the [online payment solutions](${L.payer}).`,
      ], after: [
        `The software and the machine may come from two suppliers. That is not a flaw, if one question has its answer in writing: **when it stops, who answers?** Put the next seven to all of them, ours included.`,
      ], ordered: [
        `**“The kiosk freezes on a Tuesday at 14:00. Who knows, and at what time?”**`,
        `**“Show us a kiosk or an application that you have looked after for a year.”**`,
        `**“What does the next person see if the previous one leaves without touching anything?”**`,
        `**“Unplug the network in front of us. What does the screen say?”**`,
        `**“What does the machine keep, if it is stolen tonight?”**`,
        `**“The screen dies. Is it you, or the other supplier? Who calls whom?”**`,
        `**“We change machine, or company. What do we keep?”**`,
      ] },
      { heading: 'Symloop: the software, not the cabinet', body: [
        `Symloop is a software company in Algiers and Sétif, with more than 100 projects delivered. It builds custom software, iOS and Android apps, web platforms, SaaS and AI systems, including private AI on the client’s servers or in Europe. **We build the software; the machine is chosen with a hardware supplier.** If a QR code on the wall is enough, keep the QR code.`,
        `Four things describe the way it works.`,
      ], list: [
        `**A written scope before starting:** which gestures, which languages, which machine, what happens without a network, who receives the breakdown message. If a point matters to you, a printer model for example, have it written there.`,
        `**A demo every two weeks.** Come with somebody from the reception desk.`,
        `**Code and accounts in the client’s name.** For another rule, about remote follow-up for example, ask for it to be written in the scope.`,
        `**A rating of 5.0 on Clutch,** to be read at the source.`,
      ], after: [
        `Look at [software development](${L.soft}) and [iOS and Android apps](${L.mobile}), then [write to us](${L.contact}) with three things: the sheet of one day, a photograph of the hall at noon, and the name of the person who will change the paper.`,
      ] },
      { heading: 'Twelve questions about the interactive kiosk', faq: [
        { q: 'What is an interactive kiosk?', a: `A touch screen placed in a public space, which lets people do one thing alone: find an office, say that they have arrived, look for a product, print a paper. Behind it there is a locked application, a link with your software, and somebody who knows when it stops. Without those three, it is a tablet on a stand.` },
        { q: 'A tablet or a full kiosk?', a: `A tablet is enough for two to four simple gestures, indoors, with somebody not far away. A full kiosk has its place when you have to print, read a card, serve many people or hold out alone at night. Start with the tablet, or even with a QR code: you will learn what people really ask for.` },
        { q: 'How do I lock a tablet on a single app?', a: `On Android, with app pinning. On iPad, with Guided Access. On Windows, with assigned access. The official pages are at the top of this article. It is very good for a test. For a place open to everyone, you need a stronger lock, managed for the whole fleet, which people cannot leave with a long press.` },
        { q: 'Does a touch screen kiosk work without internet?', a: `Partly, if it was planned. The map, the opening hours and the simple questions stay in the machine. An arrival can be noted and sent later. A payment or a result waits for the network, and the screen says so, with the office to go to. Cut the connection one evening to see what happens.` },
        { q: 'At what height should the buttons be?', a: `In our constructed example, all six people reach a button placed between 90 and 110 cm from the floor. An American guide gives a reach of about 38 to 122 cm with nothing in the way: it is a reference for design, not an Algerian rule. Stick a sheet on the wall at the planned height, and have ten people try it, among them somebody in a wheelchair and a child.` },
        { q: 'Android or Windows for a kiosk?', a: `It depends on what you plug in and on who looks after it. Android gives a compact machine with a locked mode. Windows is a whole computer, therefore with more doors to close. If the content lives in a web page, the choice weighs less: you can change machine without redoing everything.` },
        { q: 'Can people pay at a self-service kiosk?', a: `Yes, with a certified terminal supplied by the bank or the payment provider. The kiosk sends an amount and receives an answer, it never sees the card number. Plan for the case where the terminal no longer answers, and for a receipt. Rules and contracts are a question for the bank and the competent authority.` },
        { q: 'Can it print a ticket or a document?', a: `Yes. But a printer asks for attention: a roll runs out, a paper jams. You need a message before the paper ends, a name for changing it, and a sentence on the screen when there is none left. First ask yourself whether a photograph of the screen would not be enough.` },
        { q: 'Which languages should a kiosk in Algeria have?', a: `The ones your desk hears. Arabic and French to begin with, English if you receive foreign visitors. Each language is written with its own name, without a flag, and chosen in one gesture. The page turns around in Arabic. And after each person, the kiosk returns to its starting language.` },
        { q: 'What happens to the data after each visitor?', a: `They must leave the screen and the machine. A “Finish” button, a question after a few seconds without a touch, then a return to zero. The kiosk shows only what is needed, and keeps no names and no pictures. What your server keeps, and for how long, is decided with the competent authority or a professional.` },
        { q: 'How do I know that the kiosk has broken down?', a: `The application sends a sign of life every few minutes, with its state. When it is missing twice, a server tells a person who has a name. In our constructed week, that takes the stoppage from 38 h 30 min to 7 h 10 min in 50 h. Try it: unplug the kiosk without warning, and look at the time of the message.` },
        { q: 'What does the budget depend on?', a: `On the number of gestures, the languages, the devices plugged in, payment, the software to connect, what has to work without a network, the number of kiosks and the remote follow-up. The machine is quoted separately, by a hardware supplier. Nobody can answer seriously without a written scope: ask for one, with paper screens as the first step.` },
      ] },
    ],
    pullQuotes: [
      { after: 5, text: 'Every button is read by everyone, even by those looking for something else.' },
      { after: 11, text: 'No number of seconds is right on its own. You have to ask the question.' },
      { after: 19, text: 'What makes the difference is the time before somebody knows.' },
    ],
    cta: { eyebrow: 'One hall, one gesture, ten visitors', title: 'Which question does your reception desk hear all day?', body: 'Count for one day, take a photograph of the hall at noon, and tell us who will change the paper. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. A written scope before starting, a demo every two weeks, code and accounts in your name.' },
    related: { label: 'Also read', items: [
      { href: L.file, kind: 'Queue', name: 'Queue management system' },
      { href: L.affichage, kind: 'Screens', name: 'Digital signage software' },
      { href: L.windows, kind: 'Windows', name: 'Create a Windows app' },
      { href: L.android, kind: 'Android', name: 'Create an Android app' },
      { href: L.horsligne, kind: 'Offline', name: 'Offline application and synchronisation' },
      { href: L.restaurant, kind: 'Restaurant', name: 'Restaurant ordering kiosk' },
    ] },
  },
  ar: {
    kind: 'استقبال، عيادات، فنادق، متاجر، متاحف، مدارس · الجزائر · 2027',
    title: 'كشك الخدمة الذاتية في الجزائر (2027): شاشة تفاعلية للاستقبال، وتطبيق الكشك وبرنامجه',
    dek: 'محطة بلا موظف على الرصيف: يصل الشخص، يرفع عينيه، يجد طريقه، ثم يمضي. إليك ما نضعه على الشاشة، وعلى أي ارتفاع، وخصوصاً كيف تعرف أن الكشك توقّف قبل أن يخبرك بذلك أحد الزوار.',
    publishedAt: 'ديسمبر 2026', readTime: '30 دقيقة قراءة', author: 'Symloop', about: ['كشك الخدمة الذاتية', 'شاشة تفاعلية', 'شاشة لمس', 'جهاز الخدمة الذاتية', 'كشك الاستقبال', 'تطبيق الكشك', 'برنامج كشك الخدمة الذاتية', 'وضع الكشك', 'استقبال الزوار', 'كشك الخدمة الذاتية في الجزائر'],
    intro: [
      `**كشك الخدمة الذاتية محطة بلا موظف على الرصيف.** يصل المرء ومعه حقيبة، يرفع عينيه، ويجد طريقه في ثوانٍ دون أن يسأل أحداً. وإذا توقّفت الآلة، فلا بد أن يعرف أحدهم ذلك فوراً.`,
      `مكتب الاستقبال عندك يجيب طوال اليوم عن الأسئلة الخمسة نفسها. أو فندقك يستقبل ضيوفاً في الواحدة ليلاً. أو قائمة منتجاتك أوسع من متجرك. أو تدير متحفاً أو جناحاً في معرض أو مدرسة. أو تريد وضع شاشة اللمس نفسها في عشر وكالات ومتابعتها من بعيد. هذه الصفحة لك.`,
      `**هل تريد فقط قفل جهاز لوحي على صفحة واحدة هذا المساء؟** يمكنك ذلك من دوننا، والجزء الثاني يعطيك الصفحات الرسمية. ابدأ به.`,
      `**توضيح واحد، مرة واحدة.** للدفع ووثائق الهوية والبيانات الصحية وتيسير الاستعمال لذوي الإعاقة والبيانات الشخصية قواعدها. اسأل عنها الجهة المختصة أو شخصاً من أهل المهنة: هذه الصفحة لا تلخّص أي قاعدة منها. أما البهو والاستقبال والزوار والارتفاعات والثواني والأعطال التالية فهي أمثلة مركّبة. وقد قرأنا الصفحات المذكورة في ديسمبر 2026.`,
    ],
    sections: [
      { heading: 'منذ يوم الثلاثاء وهو يعرض الجملة نفسها', body: [
        `المشهد مخترع. يصل كشك استقبال جميل إلى بهو. في الأسبوع الأول يلمسه الجميع، ويلتقطون له الصور.`,
        `في الأسبوع الثالث تعرض الشاشة رسالة متجمّدة منذ يوم الثلاثاء. ألصق أحدهم ورقة كُتب عليها «معطّل». وعاد الطابور إلى المكتب. لم يُبلَّغ أحد، لأن أحداً لم يفكّر في أن يُبلَّغ.`,
      ], after: [
        `فكّر في محطة قطار. المسافر لا يعرف المبنى. ينظر إلى اللوحة الكبيرة، يجد رصيفه، ثم تتغيّر اللوحة لمن بعده. ويوم تتعطّل، يعرف ذلك موظف قبل المسافر.`,
        `من هنا الأفكار الأربع في هذه الصفحة. الشخص الواقف أمام الشاشة لم يرها من قبل: هو واقف، وفي يده حقيبة، وخلفه ناس. وبيانات من سبقه يجب أن تكون قد اختفت. والكشك الذي لا يراقبه أحد ينتهي مطفأً. **والكشك لا يحل محل الاستقبال: إنه يأخذ الحركات البسيطة المتكررة، ليبقى للاستقبال وقت لما سواها.**`,
      ] },
      { heading: 'هذا المساء: جهاز لوحي واحد وصفحة واحدة', body: [
        `هل عندك جهاز لوحي وحامل وصفحة ويب؟ اقفل الجهاز وضعه في المدخل. إنها تجربة حقيقية.`,
      ], list: [
        `**أندرويد.** تثبيت التطبيق يُبقي [شاشة تطبيق واحد ظاهرة إلى أن يُلغى التثبيت](${L.epingler}). فعّل أيضاً طلب الرمز قبل إلغاء التثبيت. وتختلف القوائم من جهاز إلى آخر.`,
        `**آيباد.** الوصول الموجَّه [يحصر الجهاز في تطبيق واحد](${L.guide})، مع رمز للخروج منه. ويمكنك حتى تعطيل مناطق من الشاشة.`,
        `**ويندوز.** الوصول المعيَّن [يفتح تطبيقاً واحداً، أو متصفح إيدج، بملء الشاشة، ويعيد تشغيله إذا أُغلق](${L.assigned}). والصفحة نفسها تذكر إصدارات ويندوز التي تسمح بذلك.`,
      ], after: [
        `قف على بعد ثلاثة أمتار ساعةً كاملة، ولا تساعد أحداً. **إن نجح الناس، فربما صار عندك كشكك. وإن ظلّوا يأتون إلى المكتب، عرفت ما تصحّحه قبل أن تنفق شيئاً.**`,
        `هل تبحث عن كشك يأخذ الطلبات في مطعم؟ تلك مهنة أخرى، ولها حسابها الخاص لعدد الأكشاك: [كشك الطلب](${L.restaurant}).`,
      ] },
      { heading: 'ستة أماكن، ولا كشك يشبه الآخر', body: [
        `«نحتاج إلى كشك تفاعلي.» نعم، ولكن لأي حركة؟ ابحث عن سطرك: الحركة المهمة، وما نخشاه، وما يقتل المشروع.`,
      ], preOrdered: [
        `**استقبال عيادة أو مخبر أو شركة.** الحركة: أن تقول إنك وصلت، وأن تجد مكتباً. الخشية: اسم يُقرأ من فوق الكتف. ما يقتل المشروع: اثنا عشر زراً على الشاشة الأولى. أما ملف المريض والقبول فمكانهما [برنامج العيادة](${L.clinique}).`,
        `**الوصول إلى فندق أو إقامة.** الحركة: أن تجد حجزك في الواحدة ليلاً. الخشية: البقاء في الخارج مع الأطفال. ما يقتل المشروع: لا رقم يجيب عليه أحد. والغرف وإقفال الليل في [إدارة الفنادق](${L.hotel}).`,
        `**المتجر وقاعة العرض.** الحركة: رؤية اللون أو المقاس غير الموجود على الرف. الخشية: سعر يختلف عن سعر الصندوق. ما يقتل المشروع: قائمة منسوخة باليد، فهي خاطئة إذن. ابدأ بـ[الكتالوج](${L.catalogue})، ثم بـ[أداة التركيب](${L.configurateur}) إن كان المنتج يُركَّب من خيارات.`,
        `**المتحف والجناح والموقع السياحي.** الحركة: المس، انظر، انتقل. الخشية: مجموعة كاملة أمام شاشة واحدة. ما يقتل المشروع: عشر دقائق من النص. ويمكن أن تعيش [جولة افتراضية](${L.visite}) على كشك، إن كانت كل خطوة تتم بحركة واحدة.`,
        `**مركز التكوين وبهو المدرسة.** الحركة: «قاعتي وساعتي.» الخشية: جدول الأمس. ما يقتل المشروع: شخص عليه أن يعيد كتابة القاعات كل صباح.`,
        `**شباك الدفع أو الوثائق.** الحركة: ادفع، اطبع، امضِ. الخشية: مبلغ اقتُطع ولا وصل. ما يقتل المشروع: لا أحد يعرف لمن يشتكي.`,
      ], after: [
        `إن وجدت نفسك في ثلاثة أسطر، فاختر واحداً. **الكشك الذي يعرف كل شيء يطلب من الزائر أن يقرأ كل شيء.**`,
      ] },
      { heading: 'هل نحتاج فعلاً إلى كشك؟', body: [
        `هناك ثلاثة أشكال. جرّبها بهذا الترتيب، من الأخف إلى الأثقل.`,
      ], preOrdered: [
        `**هاتف الزائر، مع رمز QR على الجدار.** لا شيء يُشترى، ولا شيء يُنظَّف، ويبقى الجواب مع الشخص. يكفي لخريطة أو قائمة أو استمارة. ولا يكفي إن نفدت بطارية الهاتف، أو لم تصل الشبكة إلى البهو، أو لزمت ورقة.`,
        `**جهاز لوحي للخدمة الذاتية على حامل متين.** يكفي لحركتين إلى أربع، في الداخل، مع شخص قريب يسمع. ويبلغ حدّه حين يجب أن يطبع، أو يقرأ بطاقة، أو يصمد وحده طوال الليل.`,
        `**كشك كامل.** ويسمى أيضاً جهاز الخدمة الذاتية. شاشة كبيرة، وهيكل مغلق، وطابعة، وقارئ. مكانه حيث يكثر الناس، أو تلزم ورقة، أو لا يوجد أحد.`,
      ], after: [
        `يمكن للبرنامج نفسه أن يخدم الثلاثة، إن صُمّم لذلك: صفحة ويب تتكيّف. **ابدأ بالجدار ورمز QR. سيُريانك كم شخصاً يريد أن يخدم نفسه، قبل أن تختار هيكلاً.**`,
        `جاران لا نخلطهما بالكشك: الشاشة التي تعرض دون أن نلمسها هي [الشاشات الإعلانية](${L.affichage}). والتذاكر والنداء وعدد الشبابيك هي [إدارة الطوابير](${L.file}).`,
      ] },
      { heading: 'يوم واحد عند المكتب، بورقة وقلم', body: [
        `قبل أن ترسم شاشة، اقضِ يوماً عادياً إلى جانب الاستقبال. لا الأهدأ ولا الأسوأ. انسخ هذه الورقة.`,
      ], list: [
        `**الطلب، بكلمات الشخص نفسه.** «وين الراديو؟»، لا «التوجيه».`,
        `**خط واحد لكل شخص.** وفي آخر اليوم، عُدّ الخطوط.`,
        `**الثواني عند المكتب،** مقيسة على خمسة أشخاص لكل طلب.`,
        `**هل كان بإمكانه أن ينهي وحده؟** نعم، لا، ربما. و«ربما» تُحسب لا.`,
        `**ما الذي كان ينقصه:** رقم، ورقة، قلم، شرح.`,
        `**الساعة.** حركة الثامنة صباحاً ليست حركة الثالثة بعد الظهر.`,
        `**لغة** الكلمات الأولى.`,
        `**ما فعله الاستقبال فوق ذلك،** ولن تفعله شاشة: يطمئن، يتعرّف، يجد حلاً.`,
      ], after: [
        `**هذه الورقة هي التي تقرّر الأزرار.** وتحميك أيضاً من قائمة تُكتب في اجتماع، يريد فيها كل قسم زره.`,
      ] },
      { heading: 'كل زر ثمنه ثوانٍ من القراءة', body: [
        `يتلقى الاستقبال في مثالنا سبعة طلبات. واخترعنا لكل طلب ثلاثة أرقام: عدد الأشخاص في اليوم، والثواني عند المكتب، ونسبة من ينهي وحده أمام الكشك. مثلاً «عندي موعد»: 60 شخصاً، و50 ثانية، و80%. وهذا يعيد إلى المكتب 40 دقيقة كل يوم.`,
        `لكن الزر ليس مجانياً أبداً. نفترض أنه يضيف 1.5 ثانية من القراءة إلى **كل** من يستعمل الكشك، حتى من يبحث عن شيء آخر. وليست هي الدقائق نفسها: بعضها للاستقبال وبعضها للزوار. ومع ذلك نضعها وجهاً لوجه، لأن الطابور ينتظر خلفهم. **اختر، ثم ألغِ الاختيار، وانظر ماذا يبقى.**`,
      ], visual: 'tableau', after: [
        `في البداية خمسة طلبات مختارة. تعيد 79 دقيقة، وتأخذ القراءة منها 20.1، فيبقى 58.9. احذف «سؤال عن ملفي»: تخسر 3 دقائق مستعادة، ومع ذلك تربح في المجموع، إذ يبقى 62.3. ومع الأزرار السبعة لا يبقى إلا 52.7 دقيقة، ويقرأ كل شخص 10.5 ثانية قبل أن يلمس شيئاً.`,
        `وانظر أيضاً من يقوم بالعمل. ثلاثة طلبات، هي الموعد والمكتب والورقة، تعيد 70 دقيقة من أصل 84 ممكنة. **والأخرى ليست بلا فائدة: إنها تُخدَم أفضل عند إنسان.**`,
        `و«عندي شكوى» تستحق جملة وحدها. في المثال ينهي 5% وحدهم. والشخص الغاضب أمام آلة يغضب مرتين. يكفي رابط صغير واحد في الأسفل: «التحدث إلى شخص».`,
      ] },
      { heading: 'اللوحة لا تحكي، بل تدلّ', body: [
        `هذه شاشة أولى كما نكتبها حين نريد أن نكون مهذّبين. ترحّب، وتشرح، وتشكر. ستون كلمة، وكلها صحيحة.`,
        `أمامها عشرة أشخاص. لكل منهم صبره، من 3 ثوانٍ إلى 20 ثانية، في قائمة اخترعناها. ونفترض أن الواقف يقرأ 3 كلمات في الثانية. **أضف كلمات، وراقب المقعد.**`,
      ], visual: 'enseigne', after: [
        `مع 5 كلمات، أي 1.7 ثانية، يبقى العشرة كلهم. ومع 25 كلمة، أي 8.3 ثانية، يبقى 6. ومع 60 كلمة، أي 20 ثانية، يبقى شخص واحد فقط. وانظر أين تقع أنفع جملة، تلك التي تقول إلى من تتوجه عند الصعوبة: في الأسفل تماماً، حيث لا يصل إلا شخص واحد.`,
      ], ordered: [
        `**جملة واحدة على الأكثر.** «المس طلبك.»`,
        `**أزرار كبيرة، بكلمات الورقة.** «أين الأشعة؟» خير من «التوجيه والمصالح».`,
        `**المساعدة في الأعلى،** في المكان نفسه دائماً.`,
        `**والباقي بعد ذلك.** الورقة التي يجب تحضيرها تُذكر في الشاشة التالية، لمن يعنيه الأمر.`,
        `**والشكر في النهاية.** يُقرأ عند المغادرة، أو لا يُقرأ، ولا بأس بذلك.`,
      ] },
      { heading: 'الزر في الأسفل، والصورة في الأعلى', body: [
        `يعرضون عليك شاشة بطول باب. رائعة. والزر الرئيسي على ارتفاع 160 سم، لأنه كان جميلاً في التصميم.`,
        `وضعنا أمامها ستة أشخاص، لكل منهم ارتفاع مريح هو افتراض منا: طفل في السابعة، وشخص على كرسي متحرك، وراشدان، وشخص يحمل طفلاً، وشخص مسنّ لا يرفع ذراعه. **حرّك الزر.**`,
      ], visual: 'hauteur', after: [
        `على ارتفاع 100 سم يبلغه الستة. وعلى 120 سم يبقى الطفل خارجاً. وعلى 150 سم يبقى شخصان. وعلى 170 سم شخص واحد، هو الأطول. وفي الاتجاه الآخر، على 70 سم، يبلغه 3 أشخاص دون انحناء. والنطاق الذي يخدم الجميع ضيّق: من 90 إلى 110 سم.`,
        `مثالنا ليس معياراً. وللمقارنة، يعطي دليل أمريكي رسمي، حين لا يوجد عائق أمام الشخص، [مدى يد من 15 إلى 48 بوصة](${L.reach})، أي نحو 38 إلى 122 سم، ويطلب أن يكون الاستعمال ممكناً بيد واحدة. خذه مرجعاً للتصميم. وليس قاعدة جزائرية: أما القواعد التي تنطبق عندك فاسأل عنها الجهة المختصة.`,
        `**أعلى الشاشة الكبيرة للقراءة، وأسفلها للمس.** ضع الصورة والخريطة وكلمة «الاستقبال» في الأعلى. وقِس من الأرضية النهائية، مع القاعدة، لا على الرسم.`,
      ] },
      { heading: 'واقف، وحقيبة في اليد، والشمس من الخلف', body: [
        `مكتب من يصمّم في الظل، وله كرسي. والبهو ليس كذلك. وهذا ما يتغيّر.`,
      ], list: [
        `**يد واحدة فقط.** لا حركة بإصبعين، ولا سحب معقّد. ضغطة واحدة، ونتيجة واحدة.`,
        `**أزرار كبيرة ومتباعدة.** لصفحات الويب يحدّد W3C [حداً أدنى من 24 بكسل للضلع، مع استثناءات](${L.target})، ويذكر 44 مقياساً أشد. أما لمن يقف وخلفه ناس، فكبّر أكثر بكثير.`,
        `**الشمس.** اذهب إلى البهو في التاسعة، وعند الظهر، وفي الرابعة بعد الظهر. أدر الشاشة قبل أن ترفع سطوعها. والنص الداكن على خلفية فاتحة أقدر على مقاومة الانعكاس.`,
        `**القفازات والأصابع المبتلّة.** جرّب بقفازيك في الشتاء. بعض الشاشات يقبلها، وبعضها لا.`,
        `**التباين.** لا تعتمد على اللون وحده أبداً: كلمة، أو علامة، أو شكل.`,
        `**الصوت.** نافع لتأكيد الضغطة، ومتعب للاستقبال بعد يومين. اضبطه حسب الساعة. ولا تعلن اسماً أبداً.`,
        `**طريقة من دون لمس.** رمز QR للصفحة نفسها، أو زر «نادِ شخصاً». بعض الناس لا يستطيع استعمال الشاشة، وبعضهم لا يرغب في ذلك.`,
        `**الحقيبة.** رفّ صغير نضع عليه الأوراق خير من رسم متحرك.`,
      ], after: [
        `**جرّب بنفسك: حقيبة في يدك اليمنى، وهاتف يرنّ، وشخص يتنهّد خلفك.** سترى شاشتك بعين أخرى.`,
      ] },
      { heading: 'العربية والفرنسية والإنجليزية: حركة واحدة', body: [
        `ليس على الشخص أن يبحث عن لغته في قائمة. يلمسها مرة واحدة، فيتغيّر كل شيء.`,
      ], list: [
        `**ثلاث كلمات، كل واحدة بلغتها.** «العربية» و«Français» و«English». ولا أعلام: العلم يدل على بلد لا على لغة.`,
        `**في المكان نفسه دائماً،** على كل شاشة. فالمرء يخطئ، ويغيّر رأيه.`,
        `**تنقلب الصفحة بالعربية.** الأسهم، وترتيب الخطوات، وزر «التالي». أما رقم مكتب مثل «B-12» فيحتفظ باتجاهه.`,
        `**لغة بداية تختارها الورقة.** لغة الكلمات الأولى التي تُسمع عند المكتب.`,
        `**والعودة إلى الصفر تعيد اللغة أيضاً.** وإلا بدأ الشخص التالي بلغة من سبقه.`,
        `**رسوم إلى جانب الكلمات.** لمن يقرأ بصعوبة، أو يقرأ لغة أخرى. جرّبها: رسم واضح لك قد يكون لغزاً لغيرك.`,
        `**والورق أيضاً.** تذكرة بالفرنسية بعد شاشة بالعربية وعدٌ منسيّ.`,
      ], after: [
        `الخطوط والأرقام والتواريخ في [تطبيق بالعربية والفرنسية](${L.bilingue}).`,
      ] },
      { heading: 'لا أحد يجد صفحة من سبقه', body: [
        `يبحث شخص عن نتائجه، يجدها، ثم يمضي. لا يضغط على «إنهاء». ويقترب التالي. ماذا يرى؟`,
        `الحل البديهي: نمسح بعد ثوانٍ من دون لمس. كم ثانية؟ اخترعنا قائمتين. اثنا عشر شخصاً ما زالوا هنا، يقرؤون أو يبحثون عن بطاقة، مع أطول توقف لكل منهم. واثنتا عشرة مغادرة، مع الثواني قبل وصول الشخص التالي. **أدر العقرب.**`,
      ], visual: 'retour', after: [
        `عند 40 ثانية، يُقطع على 3 أشخاص وهم يقرؤون، ويجد 6 من 12 قادماً شاشة من سبقهم. وعند 10 ثوانٍ، تقطع على 10 أشخاص. وعند 120 ثانية، لا تقطع على أحد، ويرى القادمون الـ12 كل شيء.`,
        `**لا ضبط صالح وحده.** كل ثانية يكسبها هؤلاء يخسرها أولئك. ولمتصفح إيدج في وضع الكشك [عودة إلى البداية بعد مدة من دون نشاط، تُضبط بالدقائق](${L.edge}). وهي في العرض بملء الشاشة معطّلة عند البداية: تذكّر أن تتحقق منها. وما دام العدّ بالدقائق، فطابورك أسرع منه.`,
      ] },
      { heading: 'اسأل قبل أن تمسح', body: [
        `المخرج ليس في الرقم، بل في حركتين إضافيتين.`,
      ], preOrdered: [
        `**«هل ما زلت هنا؟»** بعد 20 ثانية من دون لمس، يغطي السؤال الشاشة كلها. من كان حاضراً يلمس «نعم» ويواصل. في المثال يرى السؤال 7 أشخاص من 12، ولا يُقطع على أحد منهم إن أجاب. ومن دون جواب خلال 10 ثوانٍ، يُمسح كل شيء.`,
        `**السؤال يغطي، ولا يظهر إلى الجانب.** هنا المكسب: منذ الثانية 20 تختفي الصفحة الخاصة. فلا يجدها إلا 3 من 12 قادماً، و1 يصادف السؤال.`,
        `**زر «إنهاء» كبير،** على كل شاشة. لنفترض أن 8 أشخاص من 12 صاروا يلمسونه. ومن بين الأربعة الباقين، واحد فقط يتبعه التالي سريعاً: فلا يرى الصفحة السابقة إلا 1 من 12 قادماً.`,
      ], after: [
        `هل تكفي عشر ثوانٍ للجواب؟ يقبل W3C لصفحات الويب حلولاً عدة، منها هذا: [أن نُنبّه قبل انتهاء الوقت، وأن نترك 20 ثانية على الأقل لتمديده بحركة بسيطة](${L.timing}). وفي مثالنا، الانتقال من 10 إلى 20 ثانية لا يكشف شيئاً إضافياً، لأن السؤال يخفي الصفحة أصلاً. **فخذ 20 إذن.** والثمن الوحيد: 3 من 12 قادماً، بدلاً من 1، يجدون السؤال مكان شاشة البداية.`,
        `والحالة الأخيرة، تلك التي تبقى؟ نعالجها قبل ذلك: **لا تعرض شيئاً خاصاً لا ضرورة له.** شاشة تقول «مرحباً، مكتبك هو رقم 12» ليس لديها ما تخفيه.`,
      ] },
      { heading: 'ما لا يبقى أبداً على الزجاج', body: [
        `الكشك حاسوب في مكان عام. وكل ما يحتفظ به قد يُرى، أو يُصوَّر، أو يُؤخذ معه.`,
      ], list: [
        `**الاسم الكامل وسبب الزيارة.** تكفي «موعد التاسعة والثلث، المكتب 12». ولا حاجة إلى أن يقرأ الطابور عبارة «أمراض القلب».`,
        `**ما يُكتب.** لا خانة تقترح أسماء من سبقوا. ولوحة مفاتيح خاصة بالكشك، لا تحفظ شيئاً.`,
        `**رقم الهاتف،** مخفيّ بعد كتابته، إلا أرقامه الأخيرة.`,
        `**الصورة، إن كانت كاميرا تقرأ رمزاً.** تقرأ ولا تحتفظ. وضوء صغير يبيّن أنها تعمل. وجملة تقول فيم تُستعمل.`,
        `**قارئ الوثائق.** اسأل أولاً هل هو ضروري. وثيقة تُنسخ «تحسّباً» خطر لم يطلبه أحد. وما هو مسموح به تسأل عنه الجهة المختصة.`,
        `**الورقة المنسية في الطابعة.** رسالة، وصوت، ودرج مغلق في الأسفل لما لم يأخذه صاحبه.`,
        `**الملفات داخل الآلة.** يرسل الكشك، يتلقى جواباً، ثم ينسى. وإن سُرق هذه الليلة، فلا ينبغي أن يحكي شيئاً.`,
        `**كتف الجار.** خط على الأرض، وشاشة مائلة قليلاً، ومرشّح يعتم الرؤية من الجانب.`,
      ], after: [
        `اطرح هذا السؤال أمام كل شاشة: **«ماذا لو كان الشخص التالي زميلاً، أو جاراً، أو ابن عم؟»** إنه يفرز أسرع من وثيقة طويلة.`,
      ] },
      { heading: 'مقفل، وله باب لك', body: [
        `تثبيت هذا المساء يكفي لتجربة، ولا يكفي لبهو مفتوح للجميع. ووثائق أندرويد تقولها بوضوح: مع التثبيت [يستطيع الشخص الخروج متى شاء، أما الوضع المقفل فلا يفتح إلا التطبيقات المسموح بها](${L.locktask}).`,
      ], list: [
        `**تطبيق واحد فقط،** ولا مخرج إلى النظام. لا إشعار، ولا شريط، ولا رابط يفتح متصفحاً.`,
        `**يبدأ وحده.** تعود الكهرباء، فيعود الكشك إلى شاشته الأولى، بلا لوحة مفاتيح ولا كلمة سر.`,
        `**حركة مخفية للصيانة،** ثم رمز شخصي. لا رمز واحد للجميع، ولا رمز مكتوب تحت الآلة.`,
        `**منافذ USB مغلقة،** بالهيكل وبالإعدادات. فالمنفذ المفتوح في بهو سيجرّبه أحدهم.`,
        `**التحديثات ليلاً.** تحديث للنظام يظهر في العاشرة صباحاً أمام عشرة أشخاص هو عطل.`,
        `**لا روابط إلى الخارج.** صفحة خارجية تقود إلى أخرى، ثم إلى أخرى. اعرض رمز QR بدلاً منها.`,
        `**لوحة مفاتيح الكشك، لا لوحة النظام،** فهذه قد تفتح إعداداتها.`,
      ], after: [
        `**أعطِ الكشك عشر دقائق لشخص فضولي في الخامسة عشرة، مع تحدٍّ: «اخرج من التطبيق».** دوّن كيف يفعل. صحّح. ثم أعد التجربة.`,
      ] },
      { heading: 'أندرويد، أو ويندوز، أو صفحة بملء الشاشة', body: [
        `لإنشاء تطبيق لكشك هناك أربعة طرق. ليس فيها الأفضل. انظر إلى ما يجب توصيله، وإلى من سيعتني به.`,
      ], list: [
        `**صفحة ويب بملء الشاشة.** ما تعطيه: مكان واحد للتصحيح، والمحتوى نفسه على الكشك وعلى الهاتف. ما تكلّفه: مخاطبة طابعة أو قارئ تحتاج إلى عمل أكثر. انظر [تطبيق ويب قابل للتثبيت أم تطبيق أصلي](${L.pwa}).`,
        `**تطبيق أندرويد على جهاز لوحي أو شاشة أندرويد.** ما يعطيه: وضع مقفل حقيقي، وآلة صغيرة. ما يكلّفه: طرازات مختلفة جداً، وسؤال «إلى متى تصلها التحديثات؟». والتفصيل في [إنشاء تطبيق أندرويد](${L.android}).`,
        `**آيباد.** الشركة التي تدير أجهزتها تستطيع [قفل الجهاز على تطبيق واحد يُفتح من جديد بعد إعادة التشغيل](${L.applock}). ما يكلّفه: أن تتأكد أولاً، عند المصنّع، من أن الطابعة والقارئ المطلوبين يستطيعان مخاطبته.`,
        `**ويندوز.** ما يعطيه: حاسوب حقيقي، ربما يعرفه فريقك من قبل. ما يكلّفه: نظام أوسع، أي أبواب أكثر للإغلاق. والبرنامج والطابعات والتثبيت في [إنشاء برنامج للكمبيوتر](${L.windows}).`,
      ], after: [
        `**اسأل الشركة: «ماذا يحدث إن اختفى هذا الطراز بعد ثلاث سنوات؟»** المحتوى الذي يعيش في صفحة ويب، مع جزء صغير خاص بالآلة، ينتقل بسهولة أكبر.`,
      ] },
      { heading: 'الآلة: اكتب متطلبات، لا علامة تجارية', body: [
        `نحن لا نبيع هياكل ولا نوصي بأي منها. وهذا ما تكتبه، ثم يوقّع عليه المورّد.`,
      ], list: [
        `**حجم الشاشة وارتفاعها،** مع القاعدة، ومع أسفل منطقة اللمس.`,
        `**القاعدة.** لا تتحرك حين نتّكئ عليها، ولا تبرز حيث تمر عجلة أو عصا.`,
        `**الحرارة.** بهوك في أوت، والباب مفتوح، لا قاعة مكيّفة.`,
        `**الغبار.** أين المرشّح، ومن يفتحه؟`,
        `**الكهرباء.** تنقطع وتعود. وبطارية صغيرة تترك وقتاً لإغلاق سليم ولإرسال رسالة أخيرة.`,
        `**الكابل.** مخفي، ومثبّت، ولا تنزعه ركلة ولا مكنسة.`,
        `**التنظيف.** بأي مادة، وكم مرة، ومن يقوم به. وشاشة «تنظيف» لا تستجيب لمدة دقيقة.`,
        `**القفل.** كم مفتاحاً، وعند من.`,
        `**القطع.** هل تُستبدل الشاشة والطابعة والحاسوب كل على حدة؟ وبكم برغياً؟`,
        `**التشغيل.** في الثامنة، وفي السادسة مساءً، ويوم الجمعة: وحده.`,
      ], after: [
        `اطلب رؤية آلة من الطراز نفسه موضوعة في مكان ما منذ سنة. **الكشك الجديد لا يعلّمك شيئاً. والكشك الذي عمره سنة يقول لك كل شيء.**`,
      ] },
      { heading: 'كل جهاز نوصله عطل إضافي', body: [
        `قارئ، وطابعة، وكاميرا. كل واحد منها نافع. ولكل واحد أيضاً كابل، وبرنامج تشغيل، ويوم لا يجيب فيه.`,
      ], list: [
        `**طابعة التذاكر.** ورق، وشفرة، ولفافة تنتهي. يجب أن نرى ذلك قبل وقوعه: «بقي القليل من الورق». ومحتوى التذكرة في [طباعة التذاكر والملصقات](${L.imprimer}).`,
        `**قارئ الرموز.** يقرأ رمز QR في الاستدعاء. جرّبه مع شاشة هاتف مخدوشة، ومع أدنى سطوع.`,
        `**قارئ البطاقات أو الشارات.** ماذا يفعل الكشك ببطاقة مجهولة؟ جملة، لا صمت.`,
        `**الكاميرا.** فقط إن توقّفت عليها حركة.`,
      ], after: [
        `**اكتب لكل واحد منها جملة النجدة.** «لم يعد عندي ورق. صوّر هذا الرقم، أو توجّه إلى المكتب 3.» كشك بلا طابعة يعترف بذلك يظل نافعاً. أما كشك ينتظر من دون أن يقول شيئاً فلا.`,
        `واطرح السؤال المحرج: هل هذا الجهاز للزائر، أم للعرض أمام الضيوف؟`,
      ] },
      { heading: 'الدفع عند الكشك، من دون لمس البطاقة', body: [
        `ممارسة حسنة، سهلة الحفظ: **الكشك لا يرى رقم البطاقة أبداً.** يمر الدفع عبر جهاز دفع معتمد يوفّره البنك أو مقدّم خدمة الدفع. يعطيه الكشك مبلغاً، فيجيب «مقبول» أو «مرفوض». هذا كل شيء.`,
      ], list: [
        `**المبلغ مكتوب بخط كبير،** قبل الدفع وبعده.`,
        `**الشك.** جهاز الدفع لم يعد يجيب: هل دفع الشخص؟ على الكشك أن يسأل نظام الدفع، لا أن يخمّن، وألا يجعل أحداً يدفع مرة ثانية «للتجربة».`,
        `**الوصل.** ورق، أو رمز يُصوَّر. ومن دونه يعود الشخص إلى المكتب، ومعه حق.`,
        `**النقود.** الجهاز الذي يبتلع الأوراق النقدية يحتاج إلى خزنة ومفتاح وشخص يعدّ. قبل ذلك جرّب: «رقمك 47، ادفع في المكتب 2.»`,
        `**في المساء.** مجموع الكشك ومجموع البنك يجب أن يتطابقا. وهناك من ينظر.`,
      ], after: [
        `حالات الدفع والتأكيد والاسترجاع مشروحة في [دمج الدفع الإلكتروني](${L.paiement}). أما القواعد فاسأل عنها البنك والجهة المختصة.`,
      ] },
      { heading: 'تذهب الشبكة ويبقى الكشك', body: [
        `ينقطع الاتصال. ماذا يفعل كشك الاستقبال؟ قرّر ذلك مسبقاً، شاشة بعد شاشة.`,
      ], list: [
        `**يواصل:** الخريطة، والمواعيد، والأسئلة المتكررة، والطوابق. هذه الصفحات موجودة في الآلة أصلاً.`,
        `**يسجّل ويرسل لاحقاً:** «لقد وصلت»، أو رسالة، أو طلب معاودة اتصال. مع رقم يُعطى فوراً.`,
        `**يرفض، بجملة:** الدفع، أو نتيجة، أو مكان قد يأخذه غيرك في اللحظة نفسها.`,
        `**يؤرّخ ما يعرضه.** «حُدّثت القاعات في الساعة 7:50.»`,
      ], after: [
        `أسوأ جواب دائرة تدور. **اكتب الجملة: «لا أستطيع ذلك الآن. توجّه إلى المكتب 3، إنهم ينتظرونك.»** وأخبر المكتب 3.`,
        `أما طابور الإرسال والتكرار والتعارض عند عودة الشبكة فلها صفحتها: [التطبيق الذي يعمل دون إنترنت](${L.horsligne}).`,
      ] },
      { heading: 'من يسمع الصمت؟', body: [
        `هذا أسبوع مخترع. يفتح المكان من 8 إلى 18، خمسة أيام، أي 50 ساعة. وأربعة أعطال: يتجمّد التطبيق في اليوم 1 الساعة 14، ويُنزع كابل الشبكة في اليوم 2 الساعة 15، وينفد الورق في اليوم 3 الساعة 14، وتموت الشاشة في اليوم 4 الساعة 13.`,
        `قواعدنا. متى عرف أحدهم، لزمت 30 دقيقة لإعادة التشغيل أو التوصيل أو تغيير اللفافة، و5 ساعات لاستبدال الشاشة. ولا نحسب إلا ساعات الفتح. ويبقى سؤال واحد: **متى نعرف؟ اختر من يراقب.**`,
      ], visual: 'silence', after: [
        `إن لم يراقب أحد، ينتهي الأمر بزائر يخبرهم بعد 8 ساعات من الفتح: 38 ساعة و30 دقيقة من التوقف من أصل 50 ساعة. ومع مرور كل صباح في الثامنة، 22 ساعة و30 دقيقة. ومع إشارة حياة كل 5 دقائق ورسالة بعد غياب إشارتين، 7 ساعات و10 دقائق. وإن أعاد الكشك تشغيل نفسه أيضاً، في 5 دقائق، 6 ساعات و45 دقيقة.`,
        `الآلة نفسها، والأعطال نفسها. **ما يصنع الفرق هو الوقت قبل أن يعرف أحد، لا علامة الهيكل.** وإعادة التشغيل التلقائية تكسب القليل في هذا المثال: 25 دقيقة. فهي لا تصلح إلا عطلاً واحداً من أربعة، هو التطبيق المتجمّد. أما الكابل والورق والشاشة فتحتاج إلى يد.`,
      ], ordered: [
        `**الإشارة تأتي من التطبيق،** لا من الآلة. فحاسوب يعمل بشاشة متجمّدة سيقول «كل شيء بخير».`,
        `**وتذكر الحالة أيضاً:** الورق، والشبكة، والطابعة، والإصدار. وفي المثال، «لا ورق» مرتين متتاليتين تُحسب كإشارة غائبة.`,
        `**الخادم هو الذي يلاحظ الغياب.** فالكشك بلا شبكة لا يستطيع أن يستنجد.`,
        `**تصل الرسالة إلى شخص له اسم،** وإلى شخص ثانٍ إن لم يجب الأول. أما «الفريق» فلا ينهض من كرسيه.`,
        `**تسكت ليلاً ويوم الجمعة.** عشرة إنذارات كاذبة، ولا يقرأ أحد الإنذار الحادي عشر.`,
        `**الكشك المتوقف يقول ذلك.** شاشة بسيطة: «أنا متوقف، توجّه إلى المكتب 3.» خير من ورقة ملصقة.`,
      ] },
      { heading: 'عشرة أكشاك في عشر مدن، ومكتب واحد', body: [
        `كشك واحد تذهب لتراه. أما عشرة أكشاك من الجزائر العاصمة إلى تمنراست فلا. وهذا ما يعرضه برنامج أكشاك جيد من مكتبك.`,
      ], list: [
        `**سطر لكل كشك.** المدينة، والإصدار، وآخر إشارة، والورق، وآخر شخص خُدم. والأحمر يُكتب بكلمة أيضاً.`,
        `**المحتوى يُغيَّر من هنا.** موعد، أو طابق، أو جملة. مع معاينة للشاشة كاملة، وتاريخ بداية، واسم من وافق.`,
        `**مشترك ومحلي.** اللغات والألوان للجميع، والمكاتب والخريطة لكل كشك.`,
        `**كشك يبقى عمداً على الإصدار القديم،** بضعة أيام. فإن أساء الجديد التصرف، كان عندك ما تقارن به، وطريق للعودة.`,
        `**كشك واحد يبدأ،** لا عشرة دفعة واحدة. الأقرب إليك، صباح يوم ثلاثاء.`,
        `**سجل يقرؤه إنسان.** «10:42، وهران، لا ورق. 10:55، أُعيد الورق.» لا رقم خطأ وحده.`,
        `**استبدال من دونك.** تخرج آلة جديدة من علبتها، يُمسح رمز، فتصير «وهران، المدخل الشمالي».`,
      ], after: [
        `الإصدار الجديد على مراحل والعودة إلى الوراء مشروحان في [تحديث تطبيق من دون كسره](${L.maj}). **ابدأ بكشك واحد، ولكن أعطه اسم مكان منذ اليوم الأول.** ويوم يصل الثاني، لن يبقى شيء لتعيد تسميته.`,
      ] },
      { heading: 'الكشك لا يعرف شيئاً وحده', body: [
        `«عندك موعد في التاسعة والثلث.» من أين عرف؟ من برنامج موجود عندك. يطرح الكشك سؤالاً، ويتلقى جواباً قصيراً.`,
      ], list: [
        `**المواعيد.** يسأل «هذا الرقم، اليوم؟» فيتلقى ساعة ومكتباً، ولا شيء غير ذلك.`,
        `**الملف.** يبلّغ عن وصول شخص أو إيداع وثيقة. ولا يقرأ الملف.`,
        `**المخزون.** «في المستودع، نعم أو لا.» والمتجر الذي يعرض كمية خاطئة يخسر مرتين.`,
        `**القاعات.** تُقرأ من جدول الأوقات، ولا تُعاد كتابتها أبداً.`,
        `**أضيق واجهة ممكنة.** كشك مسروق يجب ألا يفتح باباً إلى كل الباقي. ولكل كشك مفتاحه، نقطعه من بعيد.`,
      ], after: [
        `برنامجك بلا واجهة؟ ملف يُودع كل ليلة قد يكفي للقاعات، لا للدفع. والطرق الممكنة في [ربط برنامج موجود](${L.api}).`,
        `**وإن كانت المعلومة غير موجودة في أي مكان، فالكشك ليس مشروعك الأول.** رتّب المواعيد أولاً.`,
      ] },
      { heading: '«وين نخلّص؟»: ذكاء اصطناعي في الاستقبال', body: [
        `الناس لا يتكلمون كالأزرار. «وين نخلّص؟»، «c’est pour la radio de ma mère»، «where do I pay». يستطيع الذكاء الاصطناعي أن يفهم هذه الجمل، بالدارجة أو الفرنسية أو الإنجليزية، ويفتح الصفحة المناسبة. وهذا عمله الحقيقي هنا: أن يجد الرصيف الصحيح.`,
      ], list: [
        `**يفتح صفحة موجودة.** يختار من قائمتك، ولا يؤلّف جواباً حراً.`,
        `**لا يخترع مكتباً ولا موعداً ولا سعراً.** تأتي من بياناتك، أو لا تُقال.`,
        `**يعرض ما فهمه.** «هل تريد الدفع؟ نعم. لا.»`,
        `**يعرف كيف يقول «لا أعرف»،** وينادي شخصاً، والجملة مكتوبة مسبقاً.`,
        `**لا رأي طبي،** ولا نصيحة حول ملف. يدلّ على باب.`,
        `**تبقى الأزرار.** يجب أن يكون كل شيء ممكناً من دونه، حتى حين تنقطع الشبكة.`,
        `**الصوت في بهو صاخب: جرّبه.** في العاشرة، مع طفلين وعربة وإعلان. ولا يرغب الجميع في قول أمرهم بصوت عالٍ. فاترك الإصبع خياراً دائماً.`,
      ], after: [
        `اكتب خمسين جملة سُمعت عند المكتب، وأمام كل منها الصفحة الصحيحة. **هذا هو الامتحان. يُعاد عند كل تغيير، وتُحسب النقاط.** وللهاتف موضوع مجاور هو [الوكيل الصوتي](${L.vocal}). وما تبنيه Symloop بالذكاء الاصطناعي في [هذه الصفحة](${L.ai}).`,
      ] },
      { heading: 'قِس الكشك، لا الناس', body: [
        `تريد أن تعرف هل ينفع. ولا تحتاج لذلك إلى أي اسم ولا إلى أي وجه.`,
      ], list: [
        `**ما بدأ، في اليوم.** لمس أحدهم الشاشة الأولى.`,
        `**ما اكتمل.** وصل الشخص إلى النهاية: وجد مكتباً، أو خرجت ورقة.`,
        `**ما تُرك، وعند أي شاشة.** هذا أنفع رقم. فالشاشة التي تفقد الناس فيها كلمة زائدة، أو سؤال محرج.`,
        `**ما ساعد فيه شخص.** عند الاستقبال زر صغير، أو علامة على ورقة.`,
        `**ما قطعته العودة إلى الصفر.** إن ارتفع هذا الرقم، فراجع ثوانيك.`,
        `**دقائق التوقف،** لكل كشك، وتراها الإدارة.`,
        `**وعند المكتب:** أعد ملء ورقة اليوم الأول بعد شهر. هي التي تجيب عن «هل نفع ذلك؟».`,
      ], after: [
        `لا كاميرا لتخمين العمر أو المزاج، ولا مسار مربوط باسم. **إن كان الرقم لا يغيّر أي قرار، فلا تحتفظ به.**`,
      ] },
      { heading: 'عشرة أشخاص لم يروه قط', body: [
        `فريقك يعرف المشروع أكثر مما يسمح له باختباره. ادعُ عشرة أشخاص. واقفين. ومعهم حقيبة.`,
      ], preOrdered: [
        `**جملة واحدة، ثم صمت.** «عندك موعد في التاسعة والثلث.» لا أحد يتكلم، ولا أحد يشير بإصبعه.`,
        `**دوّن الثانية الأولى.** أين تقع العينان؟ وإلى أين يذهب الإصبع؟`,
        `**دوّن الكلمات.** «آه، هنا؟» تصحيح مجاني.`,
        `**أشخاص مختلفون.** العمر، والقامة، واللغة، ونظارات منسية، وكرسي متحرك.`,
        `**مساء والشبكة مقطوعة.** ماذا تقول كل شاشة؟`,
        `**لفافة ورق نتركها تنتهي.** من تلقى الرسالة، ومتى؟`,
        `**قطع الكهرباء في منتصف حركة.** نعيدها. يعود الكشك وحده، وصفحة الشخص لم تعد هناك.`,
        `**مغادرة من دون لمس أي شيء.** يصل شخص ثانٍ مباشرة. ماذا يرى؟`,
        `**أربعون شخصاً متتابعين،** في يوم عمل، وإلى جانبهم أحد الفريق يعدّ ولا يلمس شيئاً.`,
      ], after: [
        `**من فشل لم يخطئ. الشاشة هي التي أخطأت.** صحّح الكلمة، ثم ادعُ شخصين آخرين، لا الشخصين نفسيهما.`,
      ] },
      { heading: 'متى لا نضع كشكاً', body: [
        `نفضّل أن نقولها الآن. في هذه الحالات، احتفظ بجهدك.`,
      ], list: [
        `**الناس قليلون.** عشرون زيارة في اليوم وشخص يبتسم: عندك ما هو أفضل.`,
        `**لا أحد يريد الاعتناء به.** لا اسم للورق، ولا اسم للرسالة. سيتوقف.`,
        `**كل طلب مختلف.** ليس في ورقة اليوم إلا خطوط متفرقة.`,
        `**المشكلة الحقيقية في الخلف.** الناس ينتظرون طبيباً، لا معلومة. والكشك سيجعلهم ينتظرون أسرع.`,
        `**لافتة تكفي.** «الأشعة، الطابق الأول، يساراً.» واللافتة الجيدة لا تتعطل أبداً.`,
        `**الغرض منه إلغاء الاستقبال.** تبقى الحالات الصعبة، ولا يبقى لها أحد.`,
        `**«عند الآخرين واحد.»** اذهب وانظر إليه، يوم أربعاء، بعد سنة.`,
      ], after: [
        `**تجديد ثلاث لافتات ووضع رمز QR مشروع جادّ.** قم به، وعُدّ خلال أسبوعين، ثم عُد إلى الحديث عن الكشك.`,
      ] },
      { heading: 'كلمات عرض السعر، بلا غموض', body: [
        `لمن يهتم بالمعلوماتية، ولك أنت يوم الاجتماع.`,
      ], list: [
        `**وضع الكشك (kiosk mode).** لا يعرض الجهاز إلا ما اخترته. نصيحة: اسأل كيف نخرج منه، ومن يعرف ذلك.`,
        `**وضع التطبيق الواحد (single app mode).** تطبيق واحد يقفله النظام. نصيحة: يختلف عن التثبيت البسيط.`,
        `**إشارة الحياة (heartbeat).** رسالة صغيرة منتظمة: «أنا هنا». نصيحة: من يلاحظ غيابها؟`,
        `**كلب الحراسة (watchdog).** حارس داخل الآلة يعيد تشغيل التطبيق المتجمّد. نصيحة: ليسجّل كل إعادة تشغيل.`,
        `**إدارة الأجهزة (MDM).** الأداة التي تضبط مجموعة أجهزة وتتابعها من بعيد. نصيحة: تنفع ابتداءً من بضع آلات، ويجب أن يكون الحساب باسمك.`,
        `**انتهاء الجلسة (session timeout).** المدة من دون لمس قبل مسح كل شيء. نصيحة: يسبقها سؤال.`,
        `**المخبأ دون إنترنت (offline cache).** الصفحات المحفوظة في الآلة لأيام بلا شبكة. نصيحة: ومعها تاريخ.`,
        `**الملحق (peripheral).** كل ما نوصله. نصيحة: لكل جهاز جملة نجدة.`,
        `**حزمة التطوير (SDK).** صندوق الأدوات الذي يعطيه المصنّع للمطوّرين ليخاطبوا جهازه. نصيحة: اطلبها قبل شراء الآلة.`,
        `**الهيكل (enclosure).** الغلاف الذي يحيط بالآلة. نصيحة: عند من المفتاح؟`,
      ] },
      { heading: 'ثماني خطوات، والأولى من ورق', body: [
        `لا تواريخ هنا. برهان عند كل خطوة، تراه بعينيك.`,
      ], preOrdered: [
        `**شاشات من ورق،** ملصقة على الارتفاع الصحيح، في البهو الحقيقي. البرهان: عشرة زوار حقيقيين يضعون الإصبع في المكان الصحيح، بلا مساعدة.`,
        `**ورقة يوم واحد.** البرهان: لكل زر عدد خطوطه.`,
        `**حركة واحدة حقيقية.** البرهان: على جهاز لوحي مقفل، يجد شخص مكتبه، ولا يتحرك الاستقبال.`,
        `**العودة إلى الصفر.** البرهان: شخصان متتابعان، والثاني لا يرى شيئاً من الأول.`,
        `**الصمت المسموع.** البرهان: ننزع الكابل من دون إنذار، فتصل الرسالة إلى الشخص المناسب.`,
        `**الربط ببرنامجك.** البرهان: موعد يتغيّر في المكتب فيتغيّر على الكشك.`,
        `**الآلة النهائية.** البرهان: يوم من أوت، والشمس، ونفاد الورق، والبطارية.`,
        `**الكشك الثاني.** البرهان: يضعه شخص لم يبنِ الأول، ومعه ورقة واحدة.`,
      ], after: [
        `الخطوة الأولى تحتاج إلى ورق وشريط لاصق. **إن تردّد عشرة أشخاص أمام ورقة، فلن تساعدهم شاشة جميلة.**`,
      ] },
      { heading: 'صفحة واحدة ترسلها إلى الجميع', body: [
        `ورقة واحدة، والكلمات نفسها لكل شركة. هكذا تستطيع مقارنة الأجوبة.`,
      ], preOrdered: [
        `**المكان،** من بين الستة، مع صورة للبهو عند الظهر.`,
        `**الحركة الرئيسية،** في جملة يقولها زائر.`,
        `**ورقة يوم واحد،** مع الخطوط.`,
        `**ما لن يفعله الكشك،** وإلى من يوجّه.`,
        `**اللغات،** على الشاشة وعلى الورق.`,
        `**ارتفاع الزر الرئيسي،** ومن يجب أن يبلغه.`,
        `**ما هو خاص،** وما لا يُعرض أبداً.`,
        `**البرنامج الذي نربطه،** مع اسم الشخص الذي يعرفه.`,
        `**ما نوصله:** طابعة، قارئ، جهاز دفع. أقل ما يمكن.`,
        `**من دون شبكة:** ما يستمر، وما يتوقف، والجملة المعروضة.`,
        `**رسالة العطل:** من يتلقاها، ومن يتلقاها بعده.`,
        `**كم كشكاً،** الآن وربما لاحقاً، وفي أي مدن.`,
        `**من يورّد الآلة، ومن يورّد البرنامج،** وباسم من الكود والحسابات.`,
      ], after: [
        `لكتابة البقية: [دفتر شروط تطبيق](${L.cahier}). وللاختيار بين منتج موجود وأداة خاصة بك: [برنامج جاهز أم حسب الطلب](${L.choisir}).`,
      ] },
      { heading: 'أفضل الشركات لإنشاء كشك الخدمة الذاتية في الجزائر', body: [
        `هذه الصفحة لا ترتّب أحداً. ولنقلها بوضوح: **لم نتحقّق أيّ هذه الشركات سبق أن بنت كشكاً.** اسألها. وهذه قوائم بمصادرها لمن يريد شاشة تفاعلية في الجزائر، حسب ما تبحث عنه.`,
      ], list: [
        `**تطبيق الكشك، على جهاز لوحي أو صفحة ويب:** [شركات تطوير التطبيقات](${L.apps}).`,
        `**برنامج مرتبط بمواعيدك وملفاتك ومخزونك:** [تطوير البرمجيات حسب الطلب](${L.sm}).`,
        `**الآلة والشبكة والتركيب:** [شركات المعلوماتية](${L.info}).`,
        `**مواعيد على الإنترنت قبل الكشك:** [مواقع الحجز](${L.resa}).`,
        `**الدفع:** [حلول الدفع الإلكتروني](${L.payer}).`,
      ], after: [
        `قد يأتي البرنامج والآلة من مورّدين اثنين. وليس هذا عيباً، إن كان لسؤال واحد جواب مكتوب: **حين يتوقف، من يجيب؟** اطرح الأسئلة السبعة التالية على الجميع، ونحن منهم.`,
      ], ordered: [
        `**«يتجمّد الكشك يوم ثلاثاء في الساعة 14. من يعرف، وفي أي ساعة؟»**`,
        `**«أرونا كشكاً أو تطبيقاً تتابعونه منذ سنة.»**`,
        `**«ماذا يرى الشخص التالي إن غادر السابق من دون لمس شيء؟»**`,
        `**«انزعوا الشبكة أمامنا. ماذا تقول الشاشة؟»**`,
        `**«بماذا تحتفظ الآلة، إن سُرقت هذه الليلة؟»**`,
        `**«تموت الشاشة. هل الأمر لكم أم للمورّد الآخر؟ ومن يتصل بمن؟»**`,
        `**«نغيّر الآلة أو الشركة. بماذا نحتفظ؟»**`,
      ] },
      { heading: 'Symloop: البرنامج، لا الهيكل', body: [
        `شركة Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. تبني برمجيات حسب الطلب، وتطبيقات iOS وأندرويد، ومنصات ويب، وحلول SaaS، وأنظمة ذكاء اصطناعي، منها ذكاء اصطناعي خاص على خوادم العميل أو في أوروبا. **نحن نبني البرنامج؛ أما الآلة فتُختار مع مورّد للعتاد.** وإن كان رمز QR على الجدار يكفي، فاكتفِ به.`,
        `أربعة أمور تصف طريقة عملها.`,
      ], list: [
        `**نطاق مكتوب قبل البداية:** أي حركات، وأي لغات، وأي آلة، وماذا يحدث من دون شبكة، ومن يتلقى رسالة العطل. وإن كانت نقطة تهمّك، كطراز طابعة مثلاً، فاطلب كتابتها هناك.`,
        `**عرض كل أسبوعين.** احضره مع شخص من الاستقبال.`,
        `**الكود والحسابات باسم العميل.** وإن أردت قاعدة أخرى، حول المتابعة من بعيد مثلاً، فاطلب كتابتها في النطاق.`,
        `**تقييم 5.0 على Clutch،** تقرؤه في مصدره.`,
      ], after: [
        `انظر [تطوير البرمجيات](${L.soft}) و[تطبيقات iOS وأندرويد](${L.mobile})، ثم [اكتب إلينا](${L.contact}) ومعك ثلاثة أشياء: ورقة يوم واحد، وصورة للبهو عند الظهر، واسم الشخص الذي سيغيّر الورق.`,
      ] },
      { heading: 'اثنا عشر سؤالاً عن كشك الخدمة الذاتية', faq: [
        { q: 'ما هو كشك الخدمة الذاتية؟', a: `شاشة لمس في مكان عام، تتيح القيام بحركة واحدة من دون مساعدة: إيجاد مكتب، أو الإبلاغ عن الوصول، أو البحث عن منتج، أو طباعة ورقة. وخلفها تطبيق مقفل، وربط ببرامجك، وشخص يعرف متى تتوقف. ومن دون هذه الثلاثة، ليست إلا جهازاً لوحياً على حامل.` },
        { q: 'جهاز لوحي أم كشك كامل؟', a: `يكفي الجهاز اللوحي لحركتين إلى أربع حركات بسيطة، في الداخل، مع شخص غير بعيد. ومكان الكشك الكامل حيث يجب أن يطبع، أو يقرأ بطاقة، أو يخدم ناساً كثيرين، أو يصمد وحده ليلاً. ابدأ بالجهاز اللوحي، أو حتى برمز QR: ستتعلم ما يطلبه الناس فعلاً.` },
        { q: 'كيف أقفل جهازاً لوحياً على تطبيق واحد؟', a: `على أندرويد بتثبيت التطبيق. وعلى آيباد بالوصول الموجَّه. وعلى ويندوز بالوصول المعيَّن. والصفحات الرسمية في أعلى هذا المقال. وهذا جيد جداً للتجربة. أما في مكان مفتوح للجميع، فيلزم قفل أقوى، يُدار لكل الأجهزة، ولا نخرج منه بضغطة طويلة.` },
        { q: 'هل تعمل شاشة اللمس من دون إنترنت؟', a: `جزئياً، إن خُطّط لذلك. تبقى الخريطة والمواعيد والأسئلة البسيطة في الآلة. ويمكن تسجيل الوصول وإرساله لاحقاً. أما الدفع أو النتيجة فينتظران الشبكة، والشاشة تقول ذلك مع المكتب المقصود. اقطع الاتصال ذات مساء لترى ما يحدث.` },
        { q: 'على أي ارتفاع نضع الأزرار؟', a: `في مثالنا المركّب، يبلغ الأشخاص الستة زراً على ارتفاع بين 90 و110 سم من الأرض. ويعطي دليل أمريكي مدى يد من نحو 38 إلى 122 سم من دون عائق: إنه مرجع للتصميم، لا قاعدة جزائرية. ألصق ورقة على الجدار بالارتفاع المقرر، ودع عشرة أشخاص يجرّبون، منهم شخص على كرسي متحرك وطفل.` },
        { q: 'أندرويد أم ويندوز للكشك؟', a: `الأمر يتوقف على ما نوصله وعلى من يعتني به. أندرويد يعطي آلة صغيرة بوضع مقفل. وويندوز حاسوب كامل، أي أبواب أكثر للإغلاق. وإن كان المحتوى يعيش في صفحة ويب، خفّ وزن الاختيار: يمكن تغيير الآلة من دون إعادة كل شيء.` },
        { q: 'هل يمكن الدفع عند جهاز الخدمة الذاتية؟', a: `نعم، بجهاز دفع معتمد يوفّره البنك أو مقدّم خدمة الدفع. يرسل الكشك مبلغاً ويتلقى جواباً، ولا يرى رقم البطاقة أبداً. وحضّر للحالة التي لا يعود فيها جهاز الدفع يجيب، وللوصل. أما القواعد والعقود فاسأل عنها البنك والجهة المختصة.` },
        { q: 'هل يستطيع طباعة تذكرة أو وثيقة؟', a: `نعم. لكن الطابعة تحتاج إلى من يعتني بها: لفافة تنتهي، وورقة تعلق. تلزم رسالة قبل نهاية الورق، واسم لمن يغيّره، وجملة على الشاشة حين ينفد. واسأل نفسك أولاً: ألا تكفي صورة للشاشة؟` },
        { q: 'أي لغات نضع على كشك في الجزائر؟', a: `اللغات التي يسمعها استقبالك. العربية والفرنسية للبداية، والإنجليزية إن كنت تستقبل زواراً أجانب. تُكتب كل لغة باسمها، من دون علم، وتُختار بحركة واحدة. وتنقلب الصفحة بالعربية. وبعد كل شخص يعود الكشك إلى لغة بدايته.` },
        { q: 'ماذا يحدث للبيانات بعد كل زائر؟', a: `يجب أن تغادر الشاشة والآلة. زر «إنهاء»، وسؤال بعد ثوانٍ من دون لمس، ثم عودة إلى الصفر. ولا يعرض الكشك إلا الضروري، ولا يحتفظ بأسماء ولا بصور. أما ما يحفظه خادمك، ولأي مدة، فيُقرَّر مع الجهة المختصة أو مع شخص من أهل المهنة.` },
        { q: 'كيف أعرف أن الكشك معطّل؟', a: `يرسل التطبيق إشارة حياة كل بضع دقائق، ومعها حالته. وحين تغيب مرتين، يُبلّغ خادم شخصاً له اسم. وفي أسبوعنا المركّب، ينزل ذلك بالتوقف من 38 ساعة و30 دقيقة إلى 7 ساعات و10 دقائق من أصل 50 ساعة. جرّب: انزع كابل الكشك من دون إنذار، وانظر إلى ساعة وصول الرسالة.` },
        { q: 'علامَ تتوقف الميزانية؟', a: `على عدد الحركات، واللغات، والأجهزة الموصولة، والدفع، والبرنامج الذي نربطه، وما يجب أن يعمل من دون شبكة، وعدد الأكشاك، والمتابعة من بعيد. وتُقدَّر الآلة على حدة عند مورّد للعتاد. ولا أحد يجيب بجدية من دون نطاق مكتوب: اطلبه، مع شاشات من ورق كخطوة أولى.` },
      ] },
    ],
    pullQuotes: [
      { after: 5, text: 'كل زر يقرؤه الجميع، حتى من يبحث عن شيء آخر.' },
      { after: 11, text: 'لا عدد من الثواني صالح وحده. لا بد من طرح السؤال.' },
      { after: 19, text: 'ما يصنع الفرق هو الوقت قبل أن يعرف أحد.' },
    ],
    cta: { eyebrow: 'بهو واحد، وحركة واحدة، وعشرة زوار', title: 'ما السؤال الذي يسمعه استقبالك طوال اليوم؟', body: 'عُدّ خلال يوم، والتقط صورة للبهو عند الظهر، وقل لنا من سيغيّر الورق. سلّمت Symloop، وهي شركة برمجيات في الجزائر العاصمة وسطيف، أكثر من 100 مشروع. نطاق مكتوب قبل البداية، وعرض كل أسبوعين، والكود والحسابات باسمك.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.file, kind: 'الطابور', name: 'نظام إدارة الطوابير' },
      { href: L.affichage, kind: 'الشاشات', name: 'برنامج الشاشات الإعلانية' },
      { href: L.windows, kind: 'ويندوز', name: 'إنشاء برنامج للكمبيوتر' },
      { href: L.android, kind: 'أندرويد', name: 'إنشاء تطبيق أندرويد' },
      { href: L.horsligne, kind: 'دون شبكة', name: 'تطبيق يعمل دون إنترنت ومزامنة' },
      { href: L.restaurant, kind: 'المطعم', name: 'كشك الطلب للمطاعم' },
    ] },
  },
};

const KEYWORDS = "borne interactive, borne tactile, borne tactile Algérie, borne d’accueil, borne libre-service, borne self-service, application kiosque, logiciel borne interactive, créer une application pour une borne, tablette en libre-service, interactive kiosk, touch screen kiosk, kiosk app, self-service kiosk, check-in kiosk, interactive kiosk Algeria, كشك الخدمة الذاتية, شاشة تفاعلية, شاشة لمس, جهاز الخدمة الذاتية, كشك الاستقبال, كشك الخدمة الذاتية في الجزائر";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}

export async function getStaticProps({ locale }) {
  return { props: { ...(await serverSideTranslations(locale, ['common'])) } };
}
