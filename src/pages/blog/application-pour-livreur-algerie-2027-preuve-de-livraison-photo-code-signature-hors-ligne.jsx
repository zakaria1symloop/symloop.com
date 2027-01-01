import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/application-pour-livreur-algerie-2027-preuve-de-livraison-photo-code-signature-hors-ligne.mjs';

const SLUG = 'application-pour-livreur-algerie-2027-preuve-de-livraison-photo-code-signature-hors-ligne';
const FIGURES = ['preuves', 'gestes', 'tunnel', 'positions', 'retour'];
const DATE = '2026-12-29';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  applis: '/applications-livraison-algerie/',
  societes: '/societes-livraison-colis-algerie/',
  apps: '/top-entreprises-developpement-application-algerie/',
  mobiles: '/entreprises-developpement-application-mobile-algerie/',
  sm: '/developpement-logiciel-sur-mesure-algerie/',
  api: '/api-livraison-paiement-algerie/',
  wilayas: '/liste-69-wilayas-algerie-codes-excel-json/',
  plateforme: '/blog/plateforme-livraison-transport-algerie-2027-livreurs-cod-retours/',
  tournees: '/blog/le-camion-repasse-deux-fois-dans-le-meme-quartier-tournees-de-livraison-application-algerie-2027-zones-charge-ordre-des-arrets-replanification/',
  adresses: '/blog/livrer-sans-adresse-algerie-2027-point-gps-repere-zones-de-livraison-geocodage-confirmation-whatsapp-ce-qu-on-construit/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  froid: '/blog/chaine-du-froid-algerie-2027-grossiste-pharma-agroalimentaire-sondes-alertes-preuve-de-livraison/',
  flotte: '/blog/gestion-flotte-livraison-suivi-gps-algerie-2026/',
  otp: '/blog/connexion-otp-sms-whatsapp-application-algerie-2027-numero-de-telephone-code-cout-par-envoi-fraude-passkeys/',
  signature: '/blog/logiciel-signature-electronique-algerie-2027-creer-parapheur-electronique-circuit-de-validation/',
  photos: '/blog/photos-qui-font-foi-application-algerie-2027-capture-compression-envoi-reprenable-stockage-objet-empreinte-horodatage-acces-signe/',
  casiers: '/blog/on-a-perdu-400-casiers-et-personne-ne-sait-chez-qui-emballages-consignes-application-algerie-2027-solde-par-client-caution-inventaire-relances/',
  commerciale: '/blog/logiciel-gestion-commerciale-algerie-2027-devis-commande-bon-de-livraison-facture-stock-reglements-erp-ou-pas-sans-ressaisie/',
  mesure: '/blog/mesurer-qu-une-ia-marche-avant-la-production-algerie-2027-jeu-d-evaluation-taux-d-erreur-hallucinations-regressions-seuil-de-livraison/',
  recette: '/blog/cahier-de-recette-informatique-algerie-2027-exemple-rempli-tester-une-application-avant-de-signer/',
  acces: '/blog/accessibilite-site-web-application-mobile-algerie-2027-malvoyant-lecteur-d-ecran-contraste-tests/',
  cahier: '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/',
  barres: 'https://developers.google.com/ml-kit/vision/barcode-scanning',
  taches: 'https://developer.android.com/develop/background-work/background-tasks/persistent',
  cibles: 'https://support.google.com/accessibility/android/answer/7101858?hl=en',
  location: 'https://developer.android.com/reference/android/location/Location',
  batterie: 'https://developer.android.com/develop/sensors-and-location/location/battery/scenarios',
  arriere: 'https://developer.android.com/develop/sensors-and-location/location/background',
  play: 'https://support.google.com/googleplay/android-developer/answer/9799150?hl=en',
  apple: 'https://developer.apple.com/documentation/corelocation/handling-location-updates-in-the-background',
  service: 'https://developer.android.com/develop/background-work/services/fgs/service-types',
};

const CONTENT = {
  fr: {
    kind: 'Magasins, grossistes, dépôts, jeunes sociétés de livraison · Une main libre, une minute · Algérie · 2027',
    title: 'Application pour livreur en Algérie (2027) : la preuve de livraison qui répond à « je n’ai rien reçu »',
    dek: 'Un client appelle dix-neuf jours après la livraison. Voici ce que l’application du livreur doit noter à la porte, en quelques appuis et même sans réseau, pour que quelqu’un puisse lui répondre.',
    publishedAt: 'Décembre 2026', readTime: '38 min de lecture', author: 'Symloop', about: ['Application pour livreur', 'Preuve de livraison', 'Application chauffeur livreur', 'Bon de livraison électronique', 'Logiciel de livraison', 'Application de livraison', 'Livreur indépendant', 'Livraison sans réseau'],
    intro: [
      `**Application pour livreur : elle montre la tournée un arrêt à la fois et note, à chaque porte, ce qui s’est passé, c’est-à-dire le colis scanné, la personne qui l’a reçu, l’heure, le lieu, une photo ou un code.** C’est cela, la preuve de livraison, et elle ne vaut quelque chose que si elle est prise en quelques appuis, même sans réseau, puis retrouvée par le bureau des mois plus tard à partir du nom ou du numéro.`,
      `Cette page est écrite pour une entreprise qui livre avec ses propres équipes : meubles et électroménager, grossiste, fournitures pour boulangeries, pièces, eau et gaz, blanchisserie, ou jeune société de livraison. Vous n’avez pas besoin de savoir coder.`,
      `**Vous êtes plutôt livreur indépendant, et vous cherchez une application pour vous ?** La troisième partie est pour vous. Elle est courte, et elle commence avec ce que votre téléphone sait déjà faire.`,
      `**Deux précisions, une seule fois.** L’entreprise, son livreur, ses vingt-quatre désaccords, ses trente-deux arrêts, ses quatorze colis rentrés et tous les comptes sont des exemples construits, pas des mesures. Les pages officielles citées ont été lues le 29 décembre 2026 : elles peuvent changer.`,
    ],
    sections: [
      { heading: 'Dix-neuf jours après, personne ne peut répondre', body: [
        `La scène est construite pour l’exemple. Mardi après-midi, un livreur monte au troisième étage avec une pièce de machine à laver. Quelqu’un ouvre, prend le colis, remercie. Le livreur redescend. Il lui reste onze arrêts.`,
        `Dix-neuf jours plus tard, le client appelle : « Je n’ai rien reçu. » Le bon est dans une boîte, avec quatre cents autres. La signature ressemble à une vague. Le livreur se souvient d’une porte grise.`,
      ], after: [
        `**Tout le monde est sincère, et personne ne peut répondre.** Un voisin a peut-être pris le colis. Il est peut-être resté dans la camionnette. Ce sont deux souvenirs différents, et rien pour les départager.`,
        `Le livreur avait une main libre et une minute. Le bureau, lui, a des mois devant lui. **Cette page parle d’un seul sujet : la minute à la porte, et ce qu’il en reste.**`,
      ] },
      { heading: 'La réponse courte, pour décider aujourd’hui', body: [
        `Une bonne application de livraison, du côté du livreur, tient en cinq phrases.`,
      ], list: [
        `**Un arrêt à la fois.** Le nom, le repère, les colis à remettre, et un gros bouton.`,
        `**Deux preuves qui s’accordent.** Par exemple le colis scanné et le nom de la personne qui l’a pris.`,
        `**Quelques appuis, d’une seule main.** Ce qui demande plus sera rempli le soir, de mémoire.`,
        `**Elle écrit d’abord sur le téléphone.** Le réseau peut attendre, la porte non.`,
        `**« Pas livré » est aussi soigné que « livré ».** C’est là que se décide demain.`,
      ], after: [
        `**La preuve protège d’abord le livreur.** Quand il a bien fait son travail, elle le dit à sa place, même un jour où il est en congé.`,
        `Des sujets voisins ont déjà leur page, et nous ne les répétons pas : [la plateforme complète d’une société de livraison](${L.plateforme}), [l’ordre des arrêts](${L.tournees}), [les adresses sans numéro](${L.adresses}) et [le suivi des véhicules](${L.flotte}).`,
      ] },
      { heading: 'Vous êtes livreur indépendant : commencez avec votre téléphone', body: [
        `Une application pour livreur indépendant n’est pas forcément à installer. Trois choses suffisent pour commencer : la carte de votre téléphone pour la route, l’appareil photo qui garde la date de la prise de vue, et un tableur partagé avec dix colonnes. Copiez-les sur la première ligne.`,
      ], preOrdered: [
        `**Date.**`,
        `**Numéro de commande,** celui du magasin qui vous confie le colis.`,
        `**Magasin.**`,
        `**Client,** le nom et le téléphone.`,
        `**Adresse et repère.** « Immeuble bleu, à côté de la boulangerie, 3e étage. »`,
        `**Heure du passage.**`,
        `**Résultat.** Livré, absent, refusé, à repasser.`,
        `**Reçu par.** Un nom, et qui c’est : client, famille, gardien, voisin.`,
        `**Photo.** Le numéro de la photo dans votre téléphone.`,
        `**Somme reçue,** si le magasin vous l’a demandé, et le jour où vous l’avez remise.`,
      ], after: [
        `Remplissez la ligne devant la porte, pas le soir. Partagez le tableur avec chaque magasin, avec ses lignes à lui seulement. Effacez de votre téléphone les noms et les photos dont vous n’avez plus besoin.`,
        `**Quand cela ne suffit-il plus ?** Quand une deuxième personne livre avec vous. Quand un magasin vous demande la preuve plusieurs fois par semaine. Quand vous recopiez le soir ce que vous n’avez pas pu écrire le jour. À ce moment, la suite de la page vous concerne aussi.`,
      ] },
      { heading: 'Preuve de livraison : écrite pour une personne qui n’était pas là', body: [
        `Une preuve de livraison est la trace, prise au moment de la remise, de ce qui a été donné, à qui, où, quand et dans quel état. La personne qui la lira n’était pas à la porte. Elle la lira peut-être dans six mois. Elle pose cinq questions.`,
      ], list: [
        `**Quoi ?** Quels colis, avec leur numéro, et combien.`,
        `**Qui ?** La personne qui a pris le colis, et son lien avec le client.`,
        `**Où ?** Quelle porte, et pas seulement quelle rue.`,
        `**Quand ?** Le jour et l’heure du passage, notés par le téléphone.`,
        `**Dans quel état ?** Intact, abîmé, ouvert, incomplet.`,
      ], after: [
        `**Une preuve seule répond à une question. Deux preuves qui s’accordent répondent à presque tout.** Une photo montre une porte, sans dire qui a ouvert. Un nom dit qui a reçu, sans dire quel colis. Ensemble, elles racontent la même visite.`,
        `Une preuve écrite le soir n’est plus une preuve. C’est un souvenir, avec une heure exacte à côté.`,
      ] },
      { heading: 'Une preuve complète, remplie', body: [
        `Voici la livraison de notre scène, telle qu’elle aurait pu être notée. Tout y est inventé. Neuf lignes, dont une seule choisie à la main.`,
      ], list: [
        `**Commande :** 2417.`,
        `**Colis :** 1 sur 1, scanné à la porte. « Résistance pour machine à laver ».`,
        `**Client :** M. B., adresse et repère repris de la commande.`,
        `**Remis à :** « voisin », puis « Mme K., 3e gauche ». C’est la ligne choisie par le livreur.`,
        `**Heure du téléphone :** mardi 1er décembre 2026, 15 h 42.`,
        `**Lieu :** le point donné par le téléphone, avec sa précision estimée.`,
        `**État :** intact.`,
        `**Photo :** le colis posé devant la porte, le cadre et le numéro visibles.`,
        `**Reçu au bureau :** le même jour, 16 h 20, au retour du réseau.`,
      ], after: [
        `Dix-neuf jours plus tard, le bureau cherche « 2417 » et répond : « Votre voisine du troisième à gauche l’a pris mardi à 15 h 42. » **Le désaccord devient une phrase aimable.**`,
        `Un point sur Android est accompagné d’une précision horizontale estimée ([la page](${L.location})). Gardez cette valeur avec le point. Un point imprécis reste utile, à condition de le savoir.`,
      ] },
      { heading: 'Le modèle vide d’une preuve, prêt à copier', body: [
        `Donnez cette liste à la personne qui construira l’écran. Devant chaque ligne, dites qui la remplit. Le livreur ne devrait en remplir que deux ou trois.`,
      ], preOrdered: [
        `**Numéro de commande.** Rempli par le bureau.`,
        `**Colis attendus, colis remis.** Le bureau, puis le scan.`,
        `**Résultat.** Livré, livré en partie, pas livré. Le livreur.`,
        `**Remis à.** Client, famille, gardien, voisin, collègue. Le livreur.`,
        `**Nom, si ce n’est pas le client.** Le livreur.`,
        `**Heure du téléphone, heure du serveur.** Les machines.`,
        `**Lieu et précision estimée.** Le téléphone.`,
        `**État, et remarque s’il y a un problème.** Le livreur, seulement s’il y a un problème.`,
        `**Photo, code ou signature.** Selon la règle choisie pour ce type de colis.`,
      ], after: [
        `La dernière ligne est la plus discutée. C’est l’objet de la figure qui suit.`,
      ] },
      { heading: 'Quelles preuves gardez-vous ?', body: [
        `L’entreprise de l’exemple a noté vingt-quatre désaccords en une saison. Chacun demande une ou deux preuves pour trouver sa réponse. Au départ, elle ne garde qu’une signature au doigt.`,
        `**Cochez les preuves que vous prendriez à la porte,** et regardez les plaques s’enclencher dans le côté du colis.`,
      ], visual: 'preuves', after: [
        `Dans cet exemple construit, la signature seule répond à 1 désaccord sur 24. Ajoutez le nom de la personne : 5. Le scan, la photo et le nom, sans aucune signature, en éclairent 13. Avec l’heure et le lieu, que le téléphone note sans un appui de plus : 18.`,
        `**Et avec les six preuves, deux désaccords restent ouverts.** L’un porte sur un contenu cassé avant le départ, l’autre sur deux commandes échangées au magasin. Ils ne se sont pas joués à la porte. Aucune photo prise à la porte ne les explique, et il faut les chercher au dépôt.`,
        `**N’en déduisez pas qu’il faut tout prendre.** Six preuves à chaque porte, c’est six occasions de les remplir de travers. Deux ou trois, bien prises, valent mieux.`,
      ] },
      { heading: 'Six preuves : ce que chacune dit, et ce qu’elle ne dit pas', body: [
        `Chacune a un travail précis. Connaître ses limites évite de lui en demander trop.`,
      ], preOrdered: [
        `**Le scan.** Il dit : ce colis précis était là, dans la main du livreur. Il ne dit pas qui l’a pris. La lecture peut se faire sur le téléphone, sans réseau et dans n’importe quel sens, par exemple avec l’outil que Google propose aux équipes de développement ([la page](${L.barres})).`,
        `**Le nom.** Il dit : voici la personne à qui poser la question. Il ne dit pas quel colis elle a reçu.`,
        `**La photo.** Elle dit : le colis était devant cette porte, dans cet état. Elle ne dit pas ce qui s’est passé ensuite.`,
        `**Le code.** Il dit : la personne présente avait le code envoyé au client. Il ne dit pas dans quel état était le carton. Le coût et l’envoi de ces codes sont dans [la connexion par SMS](${L.otp}).`,
        `**La signature au doigt.** Elle dit : quelqu’un a touché l’écran à ce moment. Lue seule, elle ressemble à une vague. Reliée à un nom et à une heure, elle aide.`,
        `**L’heure et le lieu.** Ils disent : le téléphone était à peu près ici, à ce moment. Ils ne disent pas que le colis a changé de main.`,
      ], after: [
        `**Nous ne disons rien de la valeur juridique de ces preuves,** ni d’une signature sur un écran, ni d’une photo. Posez la question à un avocat, avec vos cas réels. La signature des contrats est un autre sujet : [la signature électronique](${L.signature}).`,
      ] },
      { heading: 'Bien prendre chaque preuve, en un geste', body: [
        `La différence entre une bonne et une mauvaise preuve se joue en quelques secondes. Voici ce que l’on peut expliquer à l’équipe en une réunion.`,
      ], list: [
        `**La photo : le colis et le cadre de la porte.** Le colis posé, l’étiquette vers l’objectif, la porte ou le numéro derrière. Jamais un visage, jamais une carte d’identité, jamais l’intérieur du logement.`,
        `**Le nom : choisir d’abord, écrire ensuite.** Cinq boutons : client, famille, gardien, voisin, collègue. On n’écrit un nom que si ce n’est pas le client.`,
        `**Le code : toujours une deuxième voie.** Un client sans téléphone, sans batterie ou sans réseau doit pouvoir recevoir son colis. Dans ce cas, le livreur prend une photo et un nom, et l’application note que le code manquait.`,
        `**La signature : après le nom, jamais à la place.** L’écran affiche d’abord « Mme K., voisine, 1 colis ». La personne signe ce qu’elle lit.`,
        `**Le scan : à la porte, pas dans la camionnette.** S’il est fait devant la personne, chacun voit que c’est le bon colis.`,
        `**L’heure : rien à faire.** Le téléphone la note. Personne ne la tape.`,
      ], after: [
        `Demandez toujours avant de photographier devant chez quelqu’un, et acceptez un refus. L’application doit alors proposer une autre preuve, sans bloquer le livreur.`,
        `La façon de garder une photo légère, datée et protégée est dans [les photos qui font foi](${L.photos}).`,
      ] },
      { heading: 'Combien d’appuis pour fermer une livraison ?', body: [
        `Une preuve qui demande quarante secondes de frappe ne sera pas prise à la porte. Elle sera remplie plus tard, dans la camionnette ou à la maison. Le nombre de gestes décide donc de la qualité de la preuve.`,
        `**Choisissez un écran,** et comptez ce qu’il demande à une personne qui tient un colis.`,
      ], visual: 'gestes', after: [
        `Dans l’exemple construit, le formulaire de neuf champs demande 14 appuis, 16 mots et la deuxième main 9 fois. Sur 32 arrêts, cela fait 448 appuis. Avec le scan d’abord : 5 appuis, aucun mot, et 160 appuis pour la même tournée.`,
        `**Le bureau sait déjà presque tout.** Le client, l’adresse, le nombre de colis, la date : rien de cela n’a de raison d’être tapé à la porte. Le scan ouvre la bonne livraison, et le livreur ne dit que ce qu’il est seul à savoir.`,
        `**Le long formulaire n’est pas mauvais, il est pour autre chose.** Une mise en service, un échange, un retour contrôlé : on a alors du temps, les deux mains, et de bonnes raisons d’écrire. Gardez les deux écrans, et ouvrez le bon au bon moment.`,
      ] },
      { heading: 'L’écran dans la main du livreur', body: [
        `L’écran sera lu au soleil, touché avec un gant, tenu par une main qui porte aussi un carton. Voici ce que cela change dans une application de chauffeur-livreur.`,
      ], list: [
        `**Tout est à portée du pouce.** Le bouton principal en bas, large. Rien d’important dans le coin du haut.`,
        `**Des cibles d’au moins 48 dp.** C’est la taille conseillée par Google sur Android, une unité qui ne dépend pas de l’écran ([la page](${L.cibles})). Pour une main gantée, essayez plus grand.`,
        `**Deux thèmes.** Clair pour midi, sombre pour l’hiver à dix-huit heures. Le contraste reste fort dans les deux.`,
        `**L’arabe et le français.** Chaque livreur choisit. L’adresse, elle, s’affiche dans la langue où elle a été écrite.`,
        `**Un appui pour appeler,** pendant la tournée. Ensuite, le numéro du client n’est plus affiché.`,
        `**Une vibration pour dire « c’est noté ».** Le livreur n’a pas besoin de regarder l’écran pour savoir.`,
        `**Un écran fendu reste utilisable.** Aucun bouton n’est seul au bord, et l’essentiel fonctionne aussi depuis une liste.`,
      ], after: [
        `Ces choix servent aussi à une personne qui voit mal ou qui tremble : c’est le sujet de [l’accessibilité d’une application](${L.acces}).`,
      ] },
      { heading: 'En roulant, il n’y a rien à toucher', body: [
        `Sur une moto comme dans une camionnette, l’application ne demande rien tant que l’on roule. Elle attend.`,
      ], list: [
        `**Le téléphone est dans son support** avant le départ.`,
        `**La voix annonce le prochain arrêt.** « Prochain arrêt : boulangerie, à côté de la mosquée. » Une fois, sans attendre de réponse.`,
        `**Aucune question ne s’affiche en route.** Ni motif, ni note, ni confirmation à toucher.`,
        `**Un message du bureau attend l’arrêt.** L’écran le montre quand le véhicule est immobile.`,
        `**Un appel entrant du bureau suit la même règle.** Le bureau voit « en route », et il patiente.`,
      ], after: [
        `**Ne mesurez jamais un livreur au temps qu’il met à toucher l’écran.** Vous lui demanderiez de le faire en roulant.`,
      ] },
      { heading: 'Quarante-cinq minutes sans réseau', body: [
        `Un parking souterrain, une route de montagne, un quartier où le téléphone cherche. Deux livreurs font la même tournée de 32 livraisons. L’application du premier a besoin du réseau. Celle du second écrit d’abord sur le téléphone.`,
        `**Faites glisser la durée de la coupure,** et regardez les drapeaux.`,
      ], visual: 'tunnel', after: [
        `Dans l’exemple construit, avec 45 minutes sans réseau, le premier note 28 livraisons à la porte et en garde 4 en mémoire. Le second les note toutes les 32. Son téléphone affiche « 9 en attente », dont 5 photos.`,
        `Avec 180 minutes, l’écart devient grand : 14 livraisons à raconter le soir d’un côté, 31 éléments qui patientent de l’autre.`,
        `**Pendant la coupure, le bureau doit voir une vérité modeste :** « 14 livraisons reçues, dernier contact à 11 h 00 ». Il ne doit surtout pas lire « 18 livraisons en retard ». Il ne sait pas, et l’écran le dit.`,
      ] },
      { heading: '« Enregistré sur ce téléphone », puis « reçu au bureau »', body: [
        `Le réseau revient parfois après le livreur. Deux moments différents demandent deux mots différents. Un seul mot, « envoyé », fait croire que tout est arrivé.`,
      ], preOrdered: [
        `**« Enregistré sur ce téléphone ».** La preuve existe, même en mode avion. Le livreur peut partir.`,
        `**« 9 en attente ».** Un petit nombre visible, qui descend quand le réseau revient.`,
        `**Les fiches partent d’abord, les photos ensuite.** Le bureau sait vite l’essentiel, même avec un réseau faible.`,
        `**« Reçu au bureau ».** Ce mot ne s’affiche que si le serveur a répondu.`,
        `**Deux envois, une seule livraison.** Si le téléphone renvoie la même fiche, le serveur la reconnaît et ne la compte pas deux fois.`,
      ], after: [
        `**Un téléphone éteint ne doit rien perdre.** Sur Android, l’outil conseillé pour ces envois garde les tâches prévues après un redémarrage de l’application ou de l’appareil, et peut les réessayer ([la page](${L.taches})).`,
        `**Gardez deux heures.** Celle du téléphone dit quand la porte s’est ouverte. Celle du serveur dit quand la nouvelle est arrivée. Si l’horloge d’un téléphone est mal réglée, l’écart se voit.`,
        `La construction complète de ce mécanisme est dans [l’application hors ligne et la synchronisation](${L.horsligne}).`,
      ] },
      { heading: 'Les téléphones des livreurs', body: [
        `Avant de choisir une application pour vos livreurs, décidez à qui sont les appareils. Les deux réponses sont possibles, et elles n’ont pas les mêmes règles.`,
      ], list: [
        `**Le téléphone de l’entreprise.** Vous choisissez le modèle et vous le remplacez. Le livreur le rend à la fin de la tournée.`,
        `**Le téléphone du livreur.** L’application ne voit que ce qu’elle prend elle-même : ses photos, ses scans, sa position pendant la tournée. Elle ne lit ni les messages, ni les contacts, ni la galerie. Écrivez-le, et montrez-le dans l’application.`,
        `**Un téléphone perdu.** Le bureau coupe l’accès depuis son écran. Ce qui était déjà envoyé reste au bureau. Ce qui attendait encore est perdu : raison de plus pour envoyer dès que possible.`,
        `**Une mémoire pleine.** L’application prévient au départ, pas devant la porte. Les photos déjà reçues au bureau s’effacent du téléphone.`,
        `**Plusieurs livreurs, un seul appareil.** Chacun entre avec son propre code. La signature d’une équipe entière sous un seul nom ne prouve rien.`,
        `**Une mise à jour.** Jamais pendant une tournée. Elle attend le soir, avec la file vide.`,
      ], after: [
        `Essayez l’application sur le plus ancien téléphone de l’équipe, avec sa vraie batterie, avant de décider quoi que ce soit.`,
      ] },
      { heading: 'Noter la position : à quel rythme, et pour quelle question ?', body: [
        `« Est-ce que l’on peut suivre le livreur en temps réel ? » La réponse utile commence par une autre question : que voulez-vous savoir ?`,
        `**Choisissez une règle,** et regardez combien de positions elle note, et à quelles questions elle permet de répondre.`,
      ], visual: 'positions', after: [
        `Dans la tournée construite, une position toutes les 5 secondes en donne 5 760 en 8 heures. Toutes les 30 secondes : 960, et le bureau répond aux mêmes cinq questions. À l’arrivée et au départ de chaque arrêt : 64, et l’on sait déjà si la camionnette était devant cette porte, et combien de temps.`,
        `**Choisissez selon le besoin, pas une règle pour tout.** Pour prouver un passage : à chaque arrêt. Pour annoncer une heure à des clients : toutes les deux minutes environ. Pour un client qui suit l’approche : toutes les 30 secondes, et seulement avant son arrêt.`,
        `La documentation d’Android va dans ce sens. Hors du temps réel, elle recommande environ deux minutes ou plus entre deux positions pour ménager la batterie, et elle déconseille la haute précision pour un travail prolongé en arrière-plan, parce qu’elle vide nettement la batterie ([la page](${L.batterie})).`,
      ] },
      { heading: 'La position appartient à la tournée, pas à la personne', body: [
        `Un livreur accepte mieux une règle claire qu’une règle devinée. Dites-la, écrivez-la, et montrez-la dans l’application.`,
      ], preOrdered: [
        `**Un bouton « Commencer la tournée », un bouton « Finir ».** Le livreur appuie. Entre les deux, la position est notée. En dehors, rien.`,
        `**Un signe toujours visible.** « Position notée pendant la tournée », en haut de l’écran.`,
        `**Une tournée oubliée s’arrête seule.** Si personne n’a appuyé sur « Finir », l’application s’arrête à une heure convenue.`,
        `**Le livreur voit ses propres positions.** Ce que le bureau voit de lui, il le voit aussi.`,
        `**Une durée de conservation décidée et écrite.** Combien de temps gardez-vous un trajet, et une preuve ? Ce ne sont pas les mêmes durées.`,
      ], after: [
        `Les règles sur le suivi des salariés et les données personnelles existent, et cette page n’en énonce aucune. Demandez à un avocat avant de commencer.`,
        `**Les systèmes des téléphones demandent aussi des explications.** Depuis Android 8.0, une application en arrière-plan ne reçoit la position que quelques fois par heure ([la page](${L.arriere})). Prévoyez donc un service visible pendant la tournée, avec une notification. Google Play réserve l’accès à la position en arrière-plan à ce qui est nécessaire au cœur de l’application. Il demande un message clair dans l’application et une courte vidéo ([la page](${L.play})).`,
        `Sur iPhone, le système suspend la plupart des applications peu après leur passage en arrière-plan, et Apple demande de prévenir la personne avant de continuer à recevoir sa position ([la page](${L.apple})). Prévoyez ces textes dès le début.`,
      ] },
      { heading: '« Pas livré » : l’écran le plus important', body: [
        `Une livraison réussie est terminée. Une livraison manquée continue demain. Si l’écran ne garde que « absent », quelqu’un devra appeler le livreur, qui sera déjà ailleurs.`,
        `**Cochez ce que l’application demande quand une livraison échoue,** et regardez les quatorze colis de la semaine changer d’étagère.`,
      ], visual: 'retour', after: [
        `Dans l’exemple construit, le motif seul permet à 2 colis sur 14 de repartir sans appeler personne. Avec le moment qui convient au client : 6. Avec l’adresse corrigée : 9. Avec le scan au retour au dépôt : 11. Et la photo de la porte fermée, où l’horaire du magasin est affiché, en libère un dernier : 12.`,
        `**Il en reste deux, et c’est normal.** Un refus et une adresse dans une autre ville ne se règlent pas avec un bouton. Une personne lit, appelle et décide.`,
        `Limitez les motifs à six ou sept, écrits avec les mots des livreurs. « Autre » existe, avec une note vocale. Si « autre » revient chaque jour, il manque un bouton.`,
        `Pour une adresse à corriger, proposez la wilaya et la commune dans une liste, au lieu de les faire taper. La [liste des 69 wilayas](${L.wilayas}) est prête à importer.`,
      ] },
      { heading: 'Quand la livraison n’est pas simple', body: [
        `Six cas méritent un écran à eux. Le principe est le même partout : on note ce qui est sorti de la camionnette, ligne par ligne.`,
      ], list: [
        `**Plusieurs colis pour un client.** L’écran montre « 2 sur 3 ». Le troisième reste ouvert, avec sa propre question : au dépôt, dans la camionnette, ou jamais chargé ?`,
        `**Une livraison partielle.** Le client garde quatre cartons sur six. Le livreur baisse un nombre et choisit un motif. Le bureau reçoit la différence, sans rien recalculer.`,
        `**Un échange.** Deux mouvements dans une seule visite : un colis remis, un colis repris. Deux scans, deux lignes.`,
        `**Un objet lourd, à deux personnes.** Les deux noms sont dans la livraison. Une seule personne ferme l’écran.`,
        `**Une installation.** Le long formulaire est ici à sa place : branché, essayé, montré au client, emballage repris.`,
        `**Des emballages à rendre.** Caisses, bonbonnes, palettes : on note combien partent et combien reviennent. Le compte par client est dans [les emballages consignés](${L.casiers}).`,
      ], after: [
        `Pour des produits qui doivent rester au froid, la preuve comprend aussi la température : voyez [la chaîne du froid](${L.froid}).`,
      ] },
      { heading: 'Douze situations à la porte, et ce qu’il en reste', body: [
        `À imprimer pour la première réunion avec les livreurs. Chaque ligne dit la situation, ce que fait le livreur, puis ce qui reste au bureau.`,
      ], preOrdered: [
        `**Le client ouvre.** Scan, « client », photo. Reste : quoi, qui, où, quand.`,
        `**Un voisin prend le colis.** Accord du client par téléphone, « voisin », nom. Reste : le nom, la porte, l’appel noté.`,
        `**Un gardien reçoit pour l’immeuble ou le chantier.** « Gardien », nom, photo. Reste : le nom et l’heure de la remise.`,
        `**Personne n’ouvre.** Photo de la porte, motif, moment proposé. Reste : un passage prouvé et une date.`,
        `**Le client demande un autre jour.** Un jour choisi dans une liste. Reste : la nouvelle date, sans appel.`,
        `**L’adresse est introuvable.** Appel, repère corrigé. Reste : une adresse meilleure pour la prochaine fois.`,
        `**Le carton est abîmé.** Photo avant l’ouverture, « livré avec remarque » ou « refusé ». Reste : l’état à la porte.`,
        `**Un colis sur trois manque.** Deux scans, « 2 sur 3 ». Reste : un colis à chercher, avec son numéro.`,
        `**Le client refuse.** Motif, sans discuter, colis scanné au retour. Reste : une décision à prendre au bureau.`,
        `**Le client n’a pas son code.** Deuxième voie : nom et photo. Reste : la preuve, et la mention « sans code ».`,
        `**Le client refuse la photo.** Nom, ou signature. Reste : une autre preuve, et aucune insistance.`,
        `**Le livreur s’est trompé de bouton.** « Corriger ». Reste : la première ligne, et la correction en dessous.`,
      ], after: [
        `**Aucune de ces lignes ne devrait demander plus d’une minute à la porte.** Si l’une d’elles en demande davantage chez vous, simplifiez l’écran, pas le livreur.`,
      ] },
      { heading: 'L’argent reçu à la porte', body: [
        `Si vos livreurs reçoivent des paiements, l’application note la somme à chaque arrêt et affiche le total à la fin de la tournée, avant la remise à la caisse. Le livreur et la caisse voient le même nombre et le confirment tous les deux. Le reste, c’est-à-dire les versements aux magasins, les retours et les frais, est un autre métier : il est dans [la plateforme de livraison](${L.plateforme}).`,
      ] },
      { heading: 'Fin de tournée : le compte doit tomber juste', body: [
        `Le soir, une seule égalité ferme la tournée. Les colis pris le matin sont égaux aux colis livrés, plus les colis rendus au dépôt, plus ceux qui restent dans la camionnette.`,
      ], list: [
        `**Un exemple construit : 38 = 35 + 2 + 1.** Trente-huit colis chargés, trente-cinq livrés, deux scannés au dépôt, un resté dans la camionnette pour demain matin.`,
        `**Si le compte ne tombe pas juste,** l’application montre le numéro qui manque, pas seulement « erreur ». On le cherche tout de suite, pendant que la journée est encore fraîche.`,
        `**La file d’attente est vide** avant que le téléphone soit posé. « 0 en attente » est le vrai signal de fin.`,
      ], after: [
        `**Ce compte protège encore le livreur.** Il rentre chez lui avec une tournée fermée, et pas avec une question.`,
      ] },
      { heading: 'Ce que le client reçoit', body: [
        `Le client devrait avoir la même preuve que le bureau, au même moment. Un court message suffit. Copiez celui de votre langue, et changez les mots entre crochets.`,
      ], preOrdered: [
        `**En français.** « Bonjour, votre commande [2417] a été remise à [Mme K., voisine] le [1er décembre] à [15 h 42]. Une question ? Répondez à ce message ou appelez le [numéro]. »`,
        `**En anglais.** « Hello, your order [2417] was handed to [Mrs K., neighbour] on [1 December] at [15:42]. Any question? Reply to this message or call [number]. »`,
        `**En arabe.** « مرحباً، سُلّمت طلبيتك [2417] إلى [السيدة ك.، جارة] يوم [1 ديسمبر] على الساعة [15:42]. هل لديك سؤال؟ أجب عن هذه الرسالة أو اتصل بالرقم [الرقم]. »`,
      ], after: [
        `**Un message immédiat pose la question le jour même.** Le livreur s’en souvient, le voisin est chez lui, et le colis n’a pas encore changé de place.`,
        `N’envoyez pas la photo à tout le monde. Un lien personnel, qui s’éteint au bout de quelques jours, suffit à la personne concernée par la commande.`,
      ] },
      { heading: 'Ce que le bureau voit : une page par livraison', body: [
        `Le jour du désaccord, la personne au téléphone n’a pas le temps de chercher dans quatre endroits. Une page répond.`,
      ], list: [
        `**On la trouve par trois chemins :** le nom, le numéro, la date.`,
        `**On lit la phrase d’abord.** « Remis à Mme K., voisine, mardi 1er décembre à 15 h 42. » Les détails sont dessous.`,
        `**On voit l’histoire entière.** Chargé, en route, premier passage, deuxième passage, remis, reçu au bureau.`,
        `**On voit qui a corrigé quoi, et quand.** Rien n’est effacé.`,
        `**On peut l’envoyer.** Un bouton prépare la réponse au client, sans copier de capture d’écran.`,
      ], after: [
        `Donnez cette page à la personne qui coordonne les tournées et à celle qui répond au téléphone. Limitez-la aux autres : elle contient des noms et des adresses.`,
      ] },
      { heading: 'Bon de livraison électronique : le même contenu, sans la boîte', body: [
        `Un bon de livraison électronique est le bon que vous connaissez, rempli par les données de la commande et fermé par la preuve prise à la porte. Il contient peu de choses.`,
      ], list: [
        `**Le numéro du bon, le numéro de la commande, la date.**`,
        `**Qui livre, qui reçoit, et l’adresse.**`,
        `**Les lignes :** article, quantité prévue, quantité remise, motif de la différence.`,
        `**La fermeture :** remis à, heure, état, et la preuve choisie.`,
      ], after: [
        `**Le PDF sort des mêmes données.** Personne ne le recopie. S’il faut un papier pour un client, on l’imprime depuis la même fiche, avec le même numéro.`,
        `Demandez à votre comptable ce que le document doit contenir dans votre cas : cette page ne le dit pas. Le chemin du devis à la facture est dans [la gestion commerciale](${L.commerciale}).`,
      ] },
      { heading: 'Ce que l’IA peut faire ici', body: [
        `Elle peut aider sur quatre petits travaux. Aucun ne décide à la place du livreur.`,
      ], list: [
        `**Repérer une photo floue ou trop sombre,** et en demander une autre pendant que le livreur est encore devant la porte.`,
        `**Lire une étiquette abîmée ou un nom écrit à la main,** et proposer le résultat. Le livreur confirme.`,
        `**Ranger les notes libres.** Trente remarques de la semaine deviennent quelques motifs, que quelqu’un relit.`,
        `**Vérifier que la porte est visible sur la photo,** pas seulement le carton.`,
      ], after: [
        `**Mesurez chacun de ces travaux sur vos propres photos.** Prenez-en deux cents, de vrais jours de pluie et de vrais couloirs sombres, et comptez les erreurs avant de décider. La méthode est dans [mesurer qu’une IA marche](${L.mesure}).`,
        `Et prévoyez le bouton « garder quand même ». Une machine qui refuse trois fois une photo correcte fait perdre la minute. Voyez aussi [nos systèmes d’IA](${L.ai}).`,
      ] },
      { heading: 'Par où commencer : vos vingt derniers désaccords', body: [
        `Ne commencez pas par une liste de fonctions. Commencez par une feuille et une heure de calme.`,
      ], preOrdered: [
        `**Écrivez vos vingt derniers désaccords,** un par ligne.`,
        `**À côté de chacun, écrivez la question à laquelle personne n’a pu répondre.** Qui a pris le colis ? Quel colis ? Quelle porte ? À quelle heure ?`,
        `**Comptez les questions.** Les deux premières vous donnent vos deux preuves.`,
        `**Un livreur volontaire, une semaine.** Ces deux preuves seulement, sur de vraies livraisons.`,
        `**Asseyez-vous avec lui à la fin.** Où a-t-il hésité ? Qu’a-t-il rempli plus tard ? Enlevez ce champ.`,
        `**Ajoutez « pas livré »,** avec ses motifs.`,
        `**Puis le reste de l’équipe,** puis le message au client, puis les liens avec vos logiciels.`,
      ], after: [
        `**Si vos vingt lignes montrent surtout des commandes mal préparées, l’application du livreur n’est pas la première chose à construire.** Regardez d’abord le dépôt. C’est une bonne nouvelle, apprise avec une feuille de papier.`,
      ] },
      { heading: 'Logiciel de livraison, boutique, stock : une seule clé', body: [
        `Le livreur ne doit voir qu’une tournée. Derrière, plusieurs logiciels se parlent. Ils se comprennent si tous emploient le même numéro de commande.`,
      ], list: [
        `**La boutique en ligne ou la caisse** crée la commande, et donne le numéro.`,
        `**Le stock** voit sortir les articles au chargement, et rentrer ceux qui reviennent.`,
        `**La personne qui coordonne** place les commandes dans une tournée.`,
        `**L’application du livreur** renvoie le résultat, avec ce même numéro.`,
        `**La facturation** lit les quantités vraiment remises, et non les quantités prévues.`,
      ], after: [
        `**Un numéro différent dans chaque outil, et il faudra une personne pour les rapprocher tous les soirs.** Posez cette question avant toutes les autres.`,
        `Si une partie de vos colis passe par une société de livraison, regardez [les API de livraison et leur documentation](${L.api}).`,
      ] },
      { heading: 'Six erreurs de bonne volonté', body: [
        `Elles partent toutes d’une bonne intention. Chacune abîme pourtant la preuve.`,
      ], preOrdered: [
        `**Tout demander à chaque porte.** Six preuves pour un sac de pain. La preuve doit suivre la valeur et le risque du colis.`,
        `**Faire signer sans montrer.** La personne signe un écran vide et ne sait pas ce qu’elle confirme. Affichez d’abord le nom et le nombre de colis.`,
        `**Photographier le colis sans la porte.** Un carton sur un carrelage peut être n’importe où.`,
        `**Appuyer sur « livré » dans la camionnette, pour toute la rue.** Les heures sont alors fausses, même si les colis sont bien arrivés. Cherchez pourquoi l’écran a poussé à le faire.`,
        `**Suivre le livreur après la tournée.** On perd sa confiance, et avec elle la qualité de tout le reste.`,
        `**Empêcher toute correction.** Un pouce se trompe. Une correction ajoute une ligne, avec l’heure et l’auteur. Elle n’efface jamais la première.`,
      ], after: [
        `Si l’une d’elles est déjà chez vous, gardez l’intention et changez le geste.`,
      ] },
      { heading: 'Application prête ou sur mesure : trois cas honnêtes', body: [
        `Construire n’est pas toujours la bonne réponse. Voici comment décider, sans nommer de produit.`,
      ], preOrdered: [
        `**Une application prête convient.** Une adresse, un colis, une photo, un nom. Votre façon de livrer ressemble à celle de tout le monde. Essayez-la avec un vrai livreur, en mode avion, avant de choisir.`,
        `**Une application prête, avec un lien construit.** Elle fait bien la porte, mais vos commandes sont ailleurs. Le travail est alors la connexion entre les deux, et le numéro commun.`,
        `**Une application sur mesure.** Vous livrez et vous installez, vous reprenez des emballages, vous remettez une partie des lignes, vous travaillez en arabe et en français dans des zones sans réseau. L’écran doit suivre votre métier.`,
      ], after: [
        `**Demandez dans les trois cas comment sortir vos preuves.** Une preuve que l’on ne peut pas exporter est prêtée, pas gardée.`,
        `Pour construire, voyez [les applications mobiles](${L.mobile}) et [le développement de logiciels](${L.soft}).`,
      ] },
      { heading: 'Douze phrases pour votre cahier des charges', body: [
        `« L’application gérera les preuves de livraison » ne se vérifie pas. Ces phrases, oui. Copiez celles qui vous concernent.`,
      ], preOrdered: [
        `**Une livraison ordinaire se ferme en cinq appuis au plus,** d’une seule main, sans rien taper.`,
        `**En mode avion, une livraison complète s’enregistre,** avec le scan et la photo.`,
        `**L’écran distingue « enregistré sur ce téléphone » et « reçu au bureau ».**`,
        `**Après un redémarrage du téléphone, rien n’est perdu** et l’envoi reprend.`,
        `**La même livraison envoyée deux fois n’apparaît qu’une fois.**`,
        `**Chaque preuve porte l’heure du téléphone et l’heure du serveur.**`,
        `**Quand le client n’a pas son code, une autre preuve est proposée.**`,
        `**« Pas livré » demande un motif, et propose un nouveau moment.**`,
        `**La position n’est notée qu’entre « Commencer » et « Finir »,** et un signe le montre.`,
        `**Une correction ajoute une ligne,** avec son auteur et son heure.`,
        `**Le bureau retrouve une livraison par le nom, le numéro ou la date.**`,
        `**Toutes les preuves peuvent être exportées,** avec leurs photos et leurs numéros.`,
      ], after: [
        `Le document complet est dans [le cahier des charges d’une application](${L.cahier}).`,
      ] },
      { heading: 'Avant de dire oui, essayez dehors', body: [
        `Une démonstration au bureau, assis, avec un bon réseau, ne montre pas une livraison. Sortez.`,
      ], preOrdered: [
        `**Prenez un carton dans un bras,** et fermez une livraison avec l’autre main.`,
        `**Activez le mode avion,** livrez trois colis, éteignez le téléphone, rallumez-le, puis rendez-lui le réseau.`,
        `**Allez au soleil,** puis dans un couloir sombre, et prenez la photo.`,
        `**Trompez-vous exprès,** et corrigez.`,
        `**Demandez au bureau de retrouver l’un des trois colis** à partir du nom seulement.`,
      ], after: [
        `La façon d’écrire ces essais et de noter le résultat est dans [le cahier de recette](${L.recette}). Invitez un livreur : il verra en une minute ce que la réunion n’a pas vu.`,
      ] },
      { heading: 'Onze mots pour la personne technique', body: [
        `Une phrase par mot, pour suivre la réunion.`,
      ], list: [
        `**POD, ou proof of delivery.** Le nom anglais de la preuve de livraison.`,
        `**Offline-first.** Une application construite pour écrire d’abord sur le téléphone, et envoyer ensuite.`,
        `**File d’attente, ou queue.** La liste de ce qui doit encore partir, dans l’ordre.`,
        `**Idempotence.** Le même envoi, reçu deux fois, ne produit qu’un seul effet.`,
        `**Géorepérage, ou geofence.** Un cercle dessiné autour d’un lieu ; le téléphone signale quand on y entre ou quand on en sort.`,
        `**Service au premier plan, ou foreground service.** Un travail Android qui continue avec une notification visible ; Google cite la navigation et le partage de position parmi les usages du type « location » ([la page](${L.service})).`,
        `**Position en arrière-plan, ou background location.** La position reçue quand l’application n’est pas à l’écran.`,
        `**Horodatage, ou timestamp.** La date et l’heure attachées à un événement.`,
        `**Code-barres, ou barcode.** Le numéro du colis, écrit pour une caméra. Le QR code en est une forme carrée.`,
        `**Dispatcher.** La personne qui coordonne les tournées et répartit les arrêts.`,
        `**Bon de livraison, ou delivery note.** Le document qui dit ce qui devait être remis, et ce qui l’a été.`,
      ] },
      { heading: 'Les meilleures entreprises pour créer une application de livraison en Algérie', body: [
        `Cette page ne classe personne. Nos listes rapportent ce que chaque entreprise publie sur ses propres pages, avec la date de lecture. **Elles n’ont pas vérifié la preuve de livraison.** Voici où regarder, puis quoi demander.`,
      ], list: [
        `**Une application mobile :** les [entreprises de développement mobile](${L.mobiles}).`,
        `**Une application, toutes plateformes :** les [entreprises de développement d’application](${L.apps}).`,
        `**Un logiciel de livraison à votre mesure :** le [développement de logiciel sur mesure](${L.sm}).`,
        `**Ce qui existe déjà :** les [applications de livraison](${L.applis}).`,
        `**Confier les colis à d’autres :** les [sociétés de livraison de colis](${L.societes}).`,
      ], after: [
        `Puis six questions, à toutes, la nôtre comprise. **Regardez surtout si l’on vous montre quelque chose.**`,
      ], ordered: [
        `**« Coupez le réseau et livrez-moi un colis. »**`,
        `**« Combien d’appuis pour une livraison ordinaire ? Comptons ensemble. »**`,
        `**« Que se passe-t-il si le client n’a pas son code ? »**`,
        `**« Montrez-moi une livraison corrigée. Où est la première version ? »**`,
        `**« Quand la position est-elle notée, et comment le livreur le voit-il ? »**`,
        `**« Comment récupérons-nous toutes nos preuves si nous changeons d’outil ? »**`,
      ] },
      { heading: 'Symloop, et vos douze phrases', body: [
        `Symloop est une société de logiciel à Alger et à Sétif, avec plus de 100 projets livrés. Elle construit des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA, dont des IA privées, sur les serveurs du client ou en Europe.`,
        `**Pour ce sujet, cela veut dire deux choses qui vont ensemble :** l’application dans la main du livreur, et l’écran web du bureau. Quatre points à connaître.`,
      ], list: [
        `**Un périmètre écrit avant de commencer.** Vos douze phrases peuvent y entrer, avec la façon de les vérifier.`,
        `**Une démonstration toutes les deux semaines.** Elle peut se faire avec un livreur, un carton et le mode avion.`,
        `**Le code et les comptes au nom du client.** Pour une autre règle, faites-la écrire dans le périmètre.`,
        `**Une note de 5,0 sur Clutch,** à lire à la source.`,
      ], after: [
        `Apportez vos vingt désaccords au premier échange, sans les noms. Voyez [le développement de logiciels](${L.soft}) et [les applications mobiles](${L.mobile}), puis [écrivez-nous](${L.contact}).`,
      ] },
      { heading: 'Douze questions sur l’application du livreur', faq: [
        { q: 'Quelle application pour un livreur indépendant ?', a: `Commencez avec votre téléphone : la carte pour la route, l’appareil photo pour la preuve, et un tableur partagé avec les dix colonnes données plus haut. Cherchez une application dédiée quand vous livrez à plusieurs, ou quand les magasins vous demandent régulièrement la preuve.` },
        { q: 'Qu’est-ce qu’une preuve de livraison ?', a: `C’est la trace, prise au moment de la remise, de ce qui a été donné, à qui, où, quand et dans quel état. Elle est faite pour une personne qui n’était pas là et qui la lira peut-être des mois plus tard.` },
        { q: 'Que mettre dans une preuve de livraison ?', a: `Le numéro de commande, les colis scannés, la personne qui a reçu, l’heure, le lieu, l’état, et une photo, un code ou une signature. Le bureau et le téléphone remplissent presque tout. Le livreur choisit deux ou trois choses.` },
        { q: 'Une photo suffit-elle ?', a: `Elle répond à deux questions : où, et dans quel état. Elle ne dit pas qui a pris le colis. Ajoutez un nom, ou au moins « client », « voisin » ou « gardien ». Cadrez le colis avec la porte, sans visage ni carte d’identité.` },
        { q: 'Une signature au doigt a-t-elle une valeur ?', a: `Pour la valeur juridique, demandez à un avocat. En pratique, une signature seule dit peu de chose : dans notre exemple construit, elle répond à 1 désaccord sur 24. Reliée à un nom, à une heure et au nombre de colis affiché avant de signer, elle devient plus claire.` },
        { q: 'L’application marche-t-elle sans réseau ?', a: `Elle le doit, si elle est construite pour cela. Elle écrit d’abord sur le téléphone, puis envoie quand le réseau revient. Pour le vérifier, activez le mode avion et livrez un colis. L’écran doit dire « enregistré sur ce téléphone », pas « reçu au bureau ».` },
        { q: 'Peut-on suivre un livreur en temps réel ?', a: `Techniquement oui, pendant la tournée. Demandez-vous d’abord à quoi cela sert. Pour prouver un passage, une position à chaque arrêt suffit. Le livreur doit le savoir, voir un signe sur l’écran, et rien ne doit être noté après « Finir ». Pour les règles, voyez un avocat.` },
        { q: 'Et si le livreur a un vieux téléphone ?', a: `Essayez dessus en premier. Les points à regarder sont l’appareil photo, la mémoire libre, la batterie en fin de journée et la vitesse d’ouverture. Si l’écran du scan s’ouvre vite sur le plus ancien appareil de l’équipe, il ira bien sur les autres.` },
        { q: 'Faut-il commencer par Android ou par iPhone ?', a: `Regardez les téléphones de votre équipe, et comptez-les. Si l’entreprise fournit les appareils, un seul système simplifie tout. Le suivi de la position en arrière-plan ne suit pas les mêmes règles sur les deux : dites-le dès le début à l’équipe qui construit.` },
        { q: 'Peut-on relier l’application à notre logiciel ou à notre boutique ?', a: `Oui, si votre logiciel permet de lire les commandes et de recevoir un résultat. Tout repose sur un numéro de commande unique, le même partout. Demandez à la personne qui gère votre logiciel comment il partage ses données, et essayez avec dix commandes.` },
        { q: 'Comment commencer ?', a: `Écrivez vos vingt derniers désaccords et la question sans réponse de chacun. Choisissez les deux preuves qui en éclairent le plus. Essayez-les avec un seul livreur pendant une semaine, enlevez ce qui gêne, puis élargissez.` },
        { q: 'Combien de temps faut-il pour la construire ?', a: `Nous ne donnons pas de durée sans connaître vos cas. L’ordre des étapes, lui, est clair : la livraison ordinaire sans réseau, puis « pas livré », puis la page du bureau, puis le message au client, puis les liens avec vos logiciels. Demandez une estimation étape par étape.` },
      ] },
    ],
    pullQuotes: [
      { after: 3, text: 'Une preuve écrite le soir est un souvenir, avec une heure exacte à côté.' },
      { after: 13, text: 'Le réseau peut attendre. La porte, non.' },
      { after: 21, text: 'Il rentre chez lui avec une tournée fermée, et pas avec une question.' },
    ],
    cta: { eyebrow: 'Une main libre, une minute', title: 'À quelle question personne n’a pu répondre, la dernière fois ?', body: 'Racontez-nous un désaccord, sans aucun nom : ce que le client a dit, et ce qui manquait pour lui répondre. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: '/blog/application-suivi-colis-algerie-2027-numero-de-suivi-plusieurs-transporteurs-alerte-colis-bloque/', kind: '2027', name: 'Application suivi colis : la prochaine étape, et sa date' },
      { href: L.plateforme, kind: 'Société de livraison', name: 'La plateforme complète : livreurs, paiements, retours' },
      { href: L.tournees, kind: 'Tournées', name: 'Le camion repasse deux fois dans le même quartier' },
      { href: '/distance-entre-wilayas-algerie-tableau-km-route-vol-d-oiseau-excel-pdf-json/', kind: 'Liste', name: 'Distance entre les wilayas d’Algérie : tableau en km' },
      { href: L.adresses, kind: 'Adresses', name: 'Livrer sans numéro de rue : point et repère' },
      { href: L.horsligne, kind: 'Sans réseau', name: 'Application hors ligne et synchronisation' },
      { href: L.photos, kind: 'Photos', name: 'Des photos qui font foi' },
      { href: L.recette, kind: 'Vérifier', name: 'Cahier de recette : un exemple rempli' },
    ] },
  },
  en: {
    kind: 'Shops, wholesalers, depots, young delivery companies · One free hand, one minute · Algeria · 2027',
    title: 'Delivery driver app in Algeria (2027): the proof of delivery that answers “I never received it”',
    dek: 'A customer calls nineteen days after the delivery. Here is what the driver’s app should record at the door, in a few taps and even without network, so that someone can answer them.',
    publishedAt: 'December 2026', readTime: '38 min read', author: 'Symloop', about: ['Delivery driver app', 'Proof of delivery', 'Proof of delivery app', 'Electronic delivery note', 'Delivery software', 'Delivery app', 'Independent driver', 'Offline delivery app'],
    intro: [
      `**Delivery driver app: it shows the round one stop at a time and records, at each door, what happened, that is, the parcel scanned, the person who received it, the time, the place, a photo or a code.** That is the proof of delivery, and it is worth something only if it is taken in a few taps, even without network, and then found again by the office months later from the name or the number.`,
      `This page is written for a business that delivers with its own people: furniture and appliances, wholesale, bakery supplies, spare parts, water and gas, laundry, or a young delivery company. You do not need to know how to code.`,
      `**Are you an independent driver looking for an app for yourself?** The third part is for you. It is short, and it starts with what your phone can already do.`,
      `**Two notes before we start.** The business, its driver, its twenty-four disagreements, its thirty-two stops, its fourteen returned parcels and all the counts are constructed examples, not measurements. The official pages quoted here were read on 29 December 2026: they may change.`,
    ],
    sections: [
      { heading: 'Nineteen days later, nobody can answer', body: [
        `The scene is made up for the example. On a Tuesday afternoon, a driver climbs to the third floor with a washing machine part. Someone opens, takes the parcel, says thank you. The driver goes back down. There are eleven stops left.`,
        `Nineteen days later, the customer calls: “I never received it.” The slip is in a box with four hundred others. The signature looks like a wave. The driver remembers a grey door.`,
      ], after: [
        `**Everybody is sincere, and nobody can answer.** Perhaps a neighbour took the parcel. Perhaps it stayed in the van. These are two different memories, with nothing to settle the matter.`,
        `The driver had one free hand and one minute. The office has months. **This page has one subject: the minute at the door, and what remains of it.**`,
      ] },
      { heading: 'The short answer, if you need to decide today', body: [
        `A good delivery app, on the driver’s side, fits in five sentences.`,
      ], list: [
        `**One stop at a time.** The name, the landmark, the parcels to hand over, and one large button.`,
        `**Two proofs that agree.** For example, the parcel scanned and the name of the person who took it.`,
        `**A few taps, with one hand.** Anything longer will be filled in during the evening, from memory.`,
        `**It writes on the phone first.** The network can wait. The door cannot.`,
        `**“Not delivered” gets as much care as “delivered”.** That is where tomorrow is decided.`,
      ], after: [
        `**The proof protects the driver first.** When they have done their work well, it says so on their behalf, even on a day when they are on leave.`,
        `Related subjects already have their own page, and we do not repeat them: [the complete platform of a delivery company](${L.plateforme}), [the order of the stops](${L.tournees}), [addresses without a number](${L.adresses}) and [vehicle tracking](${L.flotte}).`,
      ] },
      { heading: 'You are an independent driver: start with your phone', body: [
        `An app for an independent driver is not necessarily something to install. Three things are enough to begin: the map on your phone for the route, the camera, which keeps the date of the picture, and a shared spreadsheet with ten columns. Copy them into the first row.`,
      ], preOrdered: [
        `**Date.**`,
        `**Order number,** the one used by the shop that gives you the parcel.`,
        `**Shop.**`,
        `**Customer,** name and phone.`,
        `**Address and landmark.** “Blue building, next to the bakery, 3rd floor.”`,
        `**Time of the visit.**`,
        `**Result.** Delivered, absent, refused, to try again.`,
        `**Received by.** A name, and who they are: customer, family, caretaker, neighbour.`,
        `**Photo.** The number of the photo on your phone.`,
        `**Amount received,** if the shop asked you to collect it, and the day you handed it over.`,
      ], after: [
        `Fill in the row at the door, not in the evening. Share the spreadsheet with each shop, showing only its own rows. Delete from your phone the names and photos that you no longer need.`,
        `**When is this no longer enough?** When a second person delivers with you. When a shop asks you for the proof several times a week. When you copy out in the evening what you could not write during the day. From that point on, the rest of this page is for you too.`,
      ] },
      { heading: 'Proof of delivery: written for someone who was not there', body: [
        `A proof of delivery is the record, taken at the moment of handover, of what was given, to whom, where, when and in what condition. The person who reads it was not at the door. They may read it in six months. They ask five questions.`,
      ], list: [
        `**What?** Which parcels, with their number, and how many.`,
        `**Who?** The person who took the parcel, and their link with the customer.`,
        `**Where?** Which door, and not only which street.`,
        `**When?** The day and time of the visit, recorded by the phone.`,
        `**In what condition?** Intact, damaged, opened, incomplete.`,
      ], after: [
        `**One proof alone answers one question. Two proofs that agree answer almost everything.** A photo shows a door, without saying who opened it. A name says who received something, without saying which parcel. Together, they describe the same visit.`,
        `A proof written in the evening is no longer a proof. It is a memory, with an exact time beside it.`,
      ] },
      { heading: 'One complete proof, filled in', body: [
        `Here is the delivery from our scene, as it could have been recorded. Everything in it is invented. Nine lines, and only one of them chosen by hand.`,
      ], list: [
        `**Order:** 2417.`,
        `**Parcel:** 1 of 1, scanned at the door. “Heating element for washing machine”.`,
        `**Customer:** Mr B., address and landmark taken from the order.`,
        `**Handed to:** “neighbour”, then “Mrs K., 3rd floor left”. This is the line chosen by the driver.`,
        `**Phone time:** Tuesday 1 December 2026, 15:42.`,
        `**Place:** the point given by the phone, with its estimated accuracy.`,
        `**Condition:** intact.`,
        `**Photo:** the parcel in front of the door, with the frame and the number visible.`,
        `**Received at the office:** the same day, 16:20, when the network came back.`,
      ], after: [
        `Nineteen days later, the office searches for “2417” and answers: “Your neighbour on the third floor, left-hand side, took it on Tuesday at 15:42.” **The disagreement becomes a friendly sentence.**`,
        `On Android, a point comes with an estimated horizontal accuracy ([the page](${L.location})). Keep that value with the point. An imprecise point is still useful, as long as you know that it is imprecise.`,
      ] },
      { heading: 'The empty proof of delivery template, ready to copy', body: [
        `Give this list to the person who will build the screen. Next to each line, say who fills it in. The driver should have only two or three of them to complete.`,
      ], preOrdered: [
        `**Order number.** Filled in by the office.`,
        `**Parcels expected, parcels handed over.** The office, then the scan.`,
        `**Result.** Delivered, partly delivered, not delivered. The driver.`,
        `**Handed to.** Customer, family, caretaker, neighbour, colleague. The driver.`,
        `**Name, if it is not the customer.** The driver.`,
        `**Phone time, server time.** The machines.`,
        `**Place and estimated accuracy.** The phone.`,
        `**Condition, and a comment if there is a problem.** The driver, only if there is a problem.`,
        `**Photo, code or signature.** According to the rule chosen for this type of parcel.`,
      ], after: [
        `The last line is the one people discuss most. It is the subject of the next figure.`,
      ] },
      { heading: 'Which proofs do you keep?', body: [
        `The business in the example noted twenty-four disagreements in one season. Each one needs one or two proofs to find its answer. At the start, the business keeps only a finger signature.`,
        `**Tick the proofs that you would take at the door,** and watch the plates click into the side of the parcel.`,
      ], visual: 'preuves', after: [
        `In this constructed example, the signature alone answers 1 disagreement out of 24. Add the name of the person: 5. The scan, the photo and the name, with no signature at all, answer 13. With the time and place, which the phone records without one more tap: 18.`,
        `**And with all six proofs, two disagreements stay open.** One is about contents broken before departure, the other about two orders swapped at the shop. They did not happen at the door. No photo taken at the door explains them, and the place to look is the depot.`,
        `**Do not conclude that you should take everything.** Six proofs at every door means six chances to fill them in badly. Two or three, taken well, are worth more.`,
      ] },
      { heading: 'Six proofs: what each one says, and what it does not say', body: [
        `Each has a precise job. Knowing its limits keeps you from asking too much of it.`,
      ], preOrdered: [
        `**The scan.** It says: this exact parcel was here, in the driver’s hand. It does not say who took it. The phone can read the code itself, without network and in any orientation, for example with the tool that Google offers to development teams ([the page](${L.barres})).`,
        `**The name.** It says: here is the person to ask. It does not say which parcel they received.`,
        `**The photo.** It says: the parcel was in front of this door, in this condition. It does not say what happened next.`,
        `**The code.** It says: the person at the door had the code sent to the customer. It does not say what condition the box was in. The cost and sending of these codes are covered in [login by SMS](${L.otp}).`,
        `**The finger signature.** It says: someone touched the screen at that moment. Read on its own, it looks like a wave. Attached to a name and a time, it helps.`,
        `**The time and place.** They say: the phone was roughly here, at that moment. They do not say that the parcel changed hands.`,
      ], after: [
        `**We say nothing about the legal value of these proofs,** whether a signature on a screen or a photo. Ask a lawyer, with your real cases. Signing contracts is another subject: [the electronic signature](${L.signature}).`,
      ] },
      { heading: 'Taking each proof well, in one movement', body: [
        `The difference between a good proof and a poor one is made in a few seconds. Here is what you can explain to the team in one meeting.`,
      ], list: [
        `**The photo: the parcel and the door frame.** The parcel on the ground, the label facing the camera, the door or its number behind. Never a face, never an identity card, never the inside of a home.`,
        `**The name: choose first, write second.** Five buttons: customer, family, caretaker, neighbour, colleague. A name is typed only if it is not the customer.`,
        `**The code: always a second way.** A customer with no phone, no battery or no network must be able to receive their parcel. In that case, the driver takes a photo and a name, and the app records that the code was missing.`,
        `**The signature: after the name, never instead of it.** The screen first shows “Mrs K., neighbour, 1 parcel”. The person signs what they can read.`,
        `**The scan: at the door, not in the van.** When it is done in front of the person, both can see that it is the right parcel.`,
        `**The time: nothing to do.** The phone records it. Nobody types it.`,
      ], after: [
        `Always ask before taking a photo in front of someone’s home, and accept a refusal. The app should then offer another proof, without blocking the driver.`,
        `How to keep a photo light, dated and protected is covered in [photos that hold up](${L.photos}).`,
      ] },
      { heading: 'How many taps to close a delivery?', body: [
        `A proof that takes forty seconds of typing will not be taken at the door. It will be filled in later, in the van or at home. So the number of taps decides the quality of the proof.`,
        `**Choose a screen,** and count what it asks of someone who is holding a parcel.`,
      ], visual: 'gestes', after: [
        `In the constructed example, the form with nine fields takes 14 taps, 16 words and the second hand 9 times. Over 32 stops, that makes 448 taps. With scan first: 5 taps, no words, and 160 taps for the same round.`,
        `**The office already knows almost everything.** The customer, the address, the number of parcels, the date: there is no reason to type any of this at the door. The scan opens the right delivery, and the driver adds only what they alone can know.`,
        `**The long form is not bad, it is for something else.** A commissioning, an exchange, a checked return: there is time, there are two free hands, and there are good reasons to write. Keep both screens, and open the right one at the right moment.`,
      ] },
      { heading: 'The screen in the driver’s hand', body: [
        `The screen will be read in the sun, touched with a glove, held by a hand that is also carrying a box. Here is what that changes in a delivery driver’s app.`,
      ], list: [
        `**Everything is within reach of the thumb.** The main button at the bottom, wide. Nothing important in the top corner.`,
        `**Targets of at least 48 dp.** That is the size Google suggests on Android, in a unit that does not depend on the screen ([the page](${L.cibles})). For a gloved hand, try something larger.`,
        `**Two themes.** Light for midday, dark for a winter evening at six. The contrast stays strong in both.`,
        `**Arabic and French.** Each driver chooses. The address is shown in the language it was written in.`,
        `**One tap to call,** during the round. Afterwards, the customer’s number is no longer shown.`,
        `**A vibration that says “recorded”.** The driver does not need to look at the screen to know.`,
        `**A cracked screen still works.** No button sits alone at the edge, and the essential actions are also available from a list.`,
      ], after: [
        `These choices also help a person with low vision or whose hands shake: that is the subject of [the accessibility of an app](${L.acces}).`,
      ] },
      { heading: 'While driving, there is nothing to touch', body: [
        `On a motorbike as in a van, the app asks for nothing while the vehicle is moving. It waits.`,
      ], list: [
        `**The phone is in its holder** before departure.`,
        `**The voice announces the next stop.** “Next stop: bakery, next to the mosque.” Once, without waiting for an answer.`,
        `**No question appears on the road.** No reason, no rating, no confirmation to tap.`,
        `**A message from the office waits for the stop.** The screen shows it when the vehicle is standing still.`,
        `**A call from the office follows the same rule.** The office sees “on the road”, and it waits.`,
      ], after: [
        `**Never measure a driver by how quickly they touch the screen.** You would be asking them to do it while driving.`,
      ] },
      { heading: 'Forty-five minutes without network', body: [
        `An underground car park, a mountain road, a district where the phone keeps searching. Two drivers do the same round of 32 deliveries. The first one’s app needs the network. The second one’s app writes on the phone first.`,
        `**Move the length of the outage,** and watch the flags.`,
      ], visual: 'tunnel', after: [
        `In the constructed example, with 45 minutes without network, the first driver records 28 deliveries at the door and keeps 4 in memory. The second records all 32. Their phone shows “9 waiting”, including 5 photos.`,
        `With 180 minutes, the gap becomes wide: 14 deliveries to recount in the evening on one side, 31 items waiting patiently on the other.`,
        `**During the outage, the office should see a modest truth:** “14 deliveries received, last contact at 11:00”. It should certainly not read “18 deliveries late”. It does not know, and the screen says so.`,
      ] },
      { heading: '“Saved on this phone”, then “received at the office”', body: [
        `The network sometimes comes back later than the driver. Two different moments need two different wordings. A single word, “sent”, makes people believe that everything has arrived.`,
      ], preOrdered: [
        `**“Saved on this phone”.** The proof exists, even in flight mode. The driver can leave.`,
        `**“9 waiting”.** A small visible number, which goes down when the network returns.`,
        `**Records go first, photos afterwards.** The office quickly learns the essentials, even on a weak network.`,
        `**“Received at the office”.** These words appear only if the server has answered.`,
        `**Sent twice, delivered once.** If the phone sends the same record again, the server recognises it and does not count it twice.`,
      ], after: [
        `**A phone that switches off should lose nothing.** On Android, the recommended tool for this work keeps scheduled tasks after the app or the device restarts, and can retry them ([the page](${L.taches})).`,
        `**Keep two times.** The phone’s time says when the door opened. The server’s time says when the news arrived. If a phone’s clock is set wrongly, the gap is visible.`,
        `The full construction of this mechanism is in [the offline app and its synchronisation](${L.horsligne}).`,
      ] },
      { heading: 'The drivers’ phones', body: [
        `Before choosing an app for your drivers, decide who owns the devices. Both answers are possible, and they do not come with the same rules.`,
      ], list: [
        `**The company’s phone.** You choose the model and you replace it. The driver hands it back at the end of the round.`,
        `**The driver’s own phone.** The app sees only what it captures itself: its photos, its scans, its position during the round. It does not read messages, contacts or the photo gallery. Write this down, and show it in the app.`,
        `**A lost phone.** The office cuts off access from its own screen. What had already been sent stays at the office. What was still waiting is lost: one more reason to send as soon as possible.`,
        `**A full memory.** The app gives a warning at departure, not in front of the door. Photos already received at the office are deleted from the phone.`,
        `**Several drivers, one device.** Each one signs in with their own code. A whole team under one name proves nothing.`,
        `**An update.** Never during a round. It waits for the evening, with an empty queue.`,
      ], after: [
        `Try the app on the oldest phone in the team, with its real battery, before you decide anything.`,
      ] },
      { heading: 'Recording the position: how often, and to answer which question?', body: [
        `“Can we follow the driver in real time?” The useful answer starts with another question: what do you want to know?`,
        `**Choose a rule,** and see how many positions it records, and which questions it can answer.`,
      ], visual: 'positions', after: [
        `In the constructed round, one position every 5 seconds gives 5,760 of them in 8 hours. Every 30 seconds: 960, and the office can answer the same five questions. On arrival and departure at each stop: 64, and you already know whether the van was at this door, and for how long.`,
        `**Choose according to the need, not one rule for everything.** To prove a visit: at each stop. To announce a time to customers: about every two minutes. For a customer who follows the approach: every 30 seconds, and only before their stop.`,
        `The Android documentation points the same way. Outside real-time cases, it recommends about two minutes or more between two positions to limit battery use, and it advises against high accuracy for sustained work in the background, because it substantially drains the battery ([the page](${L.batterie})).`,
      ] },
      { heading: 'The position belongs to the round, not to the person', body: [
        `A driver accepts a clear rule more easily than one they have to guess. Say it, write it, and show it in the app.`,
      ], preOrdered: [
        `**A “Start the round” button, and a “Finish” button.** The driver presses them. Between the two, the position is recorded. Outside them, nothing.`,
        `**A sign that is always visible.** “Position recorded during the round”, at the top of the screen.`,
        `**A forgotten round stops by itself.** If nobody pressed “Finish”, the app stops at an agreed time.`,
        `**Drivers see their own positions.** Whatever the office can see about them, they can see too.`,
        `**A retention period, decided and written.** How long do you keep a route, and how long a proof? They do not need the same period.`,
      ], after: [
        `Rules about tracking employees and about personal data do exist, and this page states none of them. Ask a lawyer before you start.`,
        `**Phone systems ask for explanations as well.** Since Android 8.0, an app in the background receives the position only a few times each hour ([the page](${L.arriere})). So plan for a visible service during the round, with a notification. Google Play reserves background location for what the core of the app requires. It asks for a clear message inside the app and a short video ([the page](${L.play})).`,
        `On iPhone, the system suspends most apps shortly after they move to the background, and Apple asks you to tell people before you go on receiving their position ([the page](${L.apple})). Prepare these texts from the beginning.`,
      ] },
      { heading: '“Not delivered”: the most important screen', body: [
        `A successful delivery is finished. A missed one continues tomorrow. If the screen keeps only “absent”, someone will have to call the driver, who will already be somewhere else.`,
        `**Tick what the app asks when a delivery fails,** and watch the week’s fourteen parcels change shelves.`,
      ], visual: 'retour', after: [
        `In the constructed example, the reason alone lets 2 parcels out of 14 go out again without calling anyone. With the time that suits the customer: 6. With the address corrected: 9. With the scan on return to the depot: 11. And the photo of the closed door, where the shop’s opening hours are displayed, frees one last parcel: 12.`,
        `**Two remain, and that is normal.** A refusal and an address in another town cannot be settled with a button. A person reads, calls and decides.`,
        `Keep the reasons to six or seven, written in the drivers’ own words. “Other” exists, with a voice note. If “other” comes back every day, a button is missing.`,
        `When an address needs correcting, offer the wilaya and the commune in a list instead of asking people to type them. The [list of the 69 wilayas](${L.wilayas}) is ready to import.`,
      ] },
      { heading: 'When the delivery is not simple', body: [
        `Six cases deserve a screen of their own. The principle is the same everywhere: record what left the van, line by line.`,
      ], list: [
        `**Several parcels for one customer.** The screen shows “2 of 3”. The third stays open, with its own question: at the depot, in the van, or never loaded?`,
        `**A partial delivery.** The customer keeps four boxes out of six. The driver lowers a number and chooses a reason. The office receives the difference, with nothing to recalculate.`,
        `**An exchange.** Two movements in one visit: one parcel handed over, one taken back. Two scans, two lines.`,
        `**A bulky item, carried by two people.** Both names are in the delivery. Only one person closes the screen.`,
        `**An installation.** Here the long form is in its right place: connected, tested, shown to the customer, packaging taken away.`,
        `**Empty packaging to bring back.** Crates, gas bottles, pallets: record how many go out and how many come back. The balance per customer is covered in [returnable packaging](${L.casiers}).`,
      ], after: [
        `For products that must stay cold, the proof also includes the temperature: see [the cold chain](${L.froid}).`,
      ] },
      { heading: 'Twelve situations at the door, and what remains of them', body: [
        `Print this for the first meeting with the drivers. Each line gives the situation, what the driver does, then what the office keeps.`,
      ], preOrdered: [
        `**The customer opens.** Scan, “customer”, photo. What remains: what, who, where, when.`,
        `**A neighbour takes the parcel.** The customer agrees by phone, “neighbour”, name. What remains: the name, the door, a note of the call.`,
        `**A caretaker or guard receives for the building or the site.** “Caretaker”, name, photo. What remains: the name and the time of handover.`,
        `**Nobody opens.** Photo of the door, reason, suggested time. What remains: proof of the visit and a date.`,
        `**The customer asks for another day.** A day chosen from a list. What remains: the new date, with no call.`,
        `**The address cannot be found.** Call, landmark corrected. What remains: a better address for next time.`,
        `**The box is damaged.** Photo before opening, “delivered with a comment” or “refused”. What remains: the condition at the door.`,
        `**One parcel out of three is missing.** Two scans, “2 of 3”. What remains: one parcel to look for, with its number.`,
        `**The customer refuses.** Reason, without arguing, parcel scanned on return. What remains: a decision for the office.`,
        `**The customer does not have their code.** Second way: name and photo. What remains: the proof, and the note “without code”.`,
        `**The customer does not want a photo.** Name, or signature. What remains: another proof, and no pressure.`,
        `**The driver pressed the wrong button.** “Correct”. What remains: the first line, with the correction below it.`,
      ], after: [
        `**None of these lines should take more than a minute at the door.** If one of them takes longer in your business, simplify the screen, not the driver.`,
      ] },
      { heading: 'Money received at the door', body: [
        `If your drivers collect payments, the app records the amount at each stop and shows the total at the end of the round, before it is handed to the cashier. The driver and the cashier see the same number and both confirm it. The rest, that is, payments to shops, returns and fees, is a different trade: it is covered in [the delivery platform](${L.plateforme}).`,
      ] },
      { heading: 'End of the round: the count must balance', body: [
        `In the evening, one equality closes the round. The parcels loaded in the morning equal the parcels delivered, plus those brought back to the depot, plus those still in the van.`,
      ], list: [
        `**A constructed example: 38 = 35 + 2 + 1.** Thirty-eight parcels loaded, thirty-five delivered, two scanned at the depot, one still in the van for tomorrow morning.`,
        `**If the count does not balance,** the app shows the number that is missing, not just “error”. People look for it straight away, while the day is still fresh.`,
        `**The queue is empty** before the phone is put down. “0 waiting” is the real signal that the day has ended.`,
      ], after: [
        `**This count protects the driver as well.** They go home with a closed round, and not with a question.`,
      ] },
      { heading: 'What the customer receives', body: [
        `The customer should have the same proof as the office, at the same time. A short message is enough. Copy the one in your language, and change the words in square brackets.`,
      ], preOrdered: [
        `**In English.** “Hello, your order [2417] was handed to [Mrs K., neighbour] on [1 December] at [15:42]. Any question? Reply to this message or call [number].”`,
        `**In French.** “Bonjour, votre commande [2417] a été remise à [Mme K., voisine] le [1er décembre] à [15 h 42]. Une question ? Répondez à ce message ou appelez le [numéro].”`,
        `**In Arabic.** “مرحباً، سُلّمت طلبيتك [2417] إلى [السيدة ك.، جارة] يوم [1 ديسمبر] على الساعة [15:42]. هل لديك سؤال؟ أجب عن هذه الرسالة أو اتصل بالرقم [الرقم].”`,
      ], after: [
        `**An immediate message raises the question on the same day.** The driver remembers, the neighbour is at home, and the parcel has not yet been moved.`,
        `Do not send the photo to everyone. A personal link, which expires after a few days, is enough for the person who placed the order.`,
      ] },
      { heading: 'What the office sees: one page per delivery', body: [
        `On the day of the disagreement, the person on the phone has no time to search in four places. One page answers.`,
      ], list: [
        `**There are three ways to find it:** the name, the number, the date.`,
        `**The sentence comes first.** “Handed to Mrs K., neighbour, Tuesday 1 December at 15:42.” The details are below.`,
        `**The whole history is visible.** Loaded, on the road, first visit, second visit, handed over, received at the office.`,
        `**Corrections show who made them, and when.** Nothing is erased.`,
        `**It can be sent.** One button prepares the answer to the customer, with no screenshot to copy.`,
      ], after: [
        `Give this page to the dispatcher and to the person who answers the phone. Limit it for everyone else: it contains names and addresses.`,
      ] },
      { heading: 'Electronic delivery note: the same content, without the box', body: [
        `An electronic delivery note is the slip you already know, filled in with the data of the order and closed by the proof taken at the door. It contains few things.`,
      ], list: [
        `**The number of the note, the number of the order, the date.**`,
        `**Who delivers, who receives, and the address.**`,
        `**The lines:** item, planned quantity, quantity handed over, reason for the difference.`,
        `**The closing:** handed to, time, condition, and the proof chosen.`,
      ], after: [
        `**The PDF comes from the same data.** Nobody copies it out. If a customer needs paper, it is printed from the same record, with the same number.`,
        `Ask your accountant what the document must contain in your case: this page does not say. The path from quote to invoice is in [sales management](${L.commerciale}).`,
      ] },
      { heading: 'What AI can do here', body: [
        `It can help with four small jobs. None of them decides in the driver’s place.`,
      ], list: [
        `**Spot a blurred or dark photo,** and ask for another one while the driver is still at the door.`,
        `**Read a damaged label or a handwritten name,** and suggest the result. The driver confirms.`,
        `**Sort free notes.** Thirty comments from the week become a few reasons, which someone reviews.`,
        `**Check that the door is visible in the photo,** and not only the box.`,
      ], after: [
        `**Measure each of these jobs on your own photos.** Take two hundred of them, from real rainy days and real dark corridors, and count the errors before deciding. The method is in [measuring whether an AI works](${L.mesure}).`,
        `And provide a “keep anyway” button. A machine that refuses a correct photo three times wastes the minute. See also [our AI systems](${L.ai}).`,
      ] },
      { heading: 'Where to start: your last twenty disagreements', body: [
        `Do not start with a list of features. Start with a sheet of paper and a quiet hour.`,
      ], preOrdered: [
        `**Write down your last twenty disagreements,** one per line.`,
        `**Beside each one, write the question that nobody could answer.** Who took the parcel? Which parcel? Which door? What time?`,
        `**Count the questions.** The two most common ones give you your two proofs.`,
        `**One volunteer driver, one week.** Only those two proofs, on real deliveries.`,
        `**Sit down with them at the end.** Where did they hesitate? What did they fill in later? Remove that field.`,
        `**Add “not delivered”,** with its reasons.`,
        `**Then the rest of the team,** then the message to the customer, then the links with your software.`,
      ], after: [
        `**If your twenty lines mostly show orders that were packed wrongly, the driver’s app is not the first thing to build.** Look at the depot first. That is good news, learned with a sheet of paper.`,
      ] },
      { heading: 'Delivery software, shop, stock: one single key', body: [
        `The driver should see only a round. Behind it, several pieces of software talk to each other. They understand each other if all of them use the same order number.`,
      ], list: [
        `**The online shop or the till** creates the order, and gives the number.`,
        `**The stock** sees items go out at loading, and come back when they are returned.`,
        `**The dispatcher** places the orders in a round.`,
        `**The driver’s app** sends back the result, with that same number.`,
        `**Invoicing** reads the quantities that were really handed over, and not the planned ones.`,
      ], after: [
        `**With a different number in each tool, someone will have to match them every evening.** Ask this question before all the others.`,
        `If some of your parcels go through a delivery company, look at [the delivery APIs and their documentation](${L.api}).`,
      ] },
      { heading: 'Six well-meant mistakes', body: [
        `They all start from a good intention. Yet each one damages the proof.`,
      ], preOrdered: [
        `**Asking for everything at every door.** Six proofs for a bag of bread. The proof should follow the value and the risk of the parcel.`,
        `**Asking for a signature without showing anything.** The person signs an empty screen and does not know what they are confirming. Show the name and the number of parcels first.`,
        `**Photographing the parcel without the door.** A box on a tiled floor could be anywhere.`,
        `**Pressing “delivered” in the van, for the whole street.** The times are then wrong, even if the parcels arrived safely. Find out why the screen pushed people to do it.`,
        `**Following the driver after the round.** You lose their trust, and with it the quality of everything else.`,
        `**Preventing any correction.** Thumbs slip. A correction adds a line, with the time and the author. It never erases the first one.`,
      ], after: [
        `If you already have one of them, keep the intention and change the action.`,
      ] },
      { heading: 'Ready-made app or custom-built: three honest cases', body: [
        `Building is not always the right answer. Here is how to decide, without naming any product.`,
      ], preOrdered: [
        `**A ready-made app is suitable.** One address, one parcel, one photo, one name. Your way of delivering is like everyone else’s. Try it with a real driver, in flight mode, before you choose.`,
        `**A ready-made app, with a connection built for you.** It handles the door well, but your orders live elsewhere. The work is then the connection between the two, and the shared number.`,
        `**A custom-built app.** You deliver and you install, you take packaging back, you hand over part of the lines, you work in Arabic and French in areas without network. The screen has to follow your trade.`,
      ], after: [
        `**In all three cases, ask how to get your proofs out.** A proof that cannot be exported is on loan, not kept.`,
        `To build one, see [mobile apps](${L.mobile}) and [software development](${L.soft}).`,
      ] },
      { heading: 'Twelve sentences for your specification', body: [
        `“The app will manage proof of delivery” cannot be checked. These sentences can. Copy the ones that apply to you.`,
      ], preOrdered: [
        `**An ordinary delivery closes in five taps at most,** with one hand, without typing anything.`,
        `**In flight mode, a complete delivery is saved,** with the scan and the photo.`,
        `**The screen distinguishes “saved on this phone” from “received at the office”.**`,
        `**After the phone restarts, nothing is lost** and sending resumes.`,
        `**The same delivery sent twice appears only once.**`,
        `**Each proof carries the phone’s time and the server’s time.**`,
        `**When the customer does not have their code, another proof is offered.**`,
        `**“Not delivered” asks for a reason, and suggests a new time.**`,
        `**The position is recorded only between “Start” and “Finish”,** and a sign shows it.`,
        `**A correction adds a line,** with its author and its time.`,
        `**The office finds a delivery by name, number or date.**`,
        `**All the proofs can be exported,** with their photos and their numbers.`,
      ], after: [
        `The complete document is in [the specification of an application](${L.cahier}).`,
      ] },
      { heading: 'Before you say yes, try it outdoors', body: [
        `A demo at the office, sitting down, on a good network, does not show a delivery. Go outside.`,
      ], preOrdered: [
        `**Take a box under one arm,** and close a delivery with the other hand.`,
        `**Turn on flight mode,** deliver three parcels, switch the phone off, switch it on again, then give it back the network.`,
        `**Go into the sun,** then into a dark corridor, and take the photo.`,
        `**Make a mistake on purpose,** and correct it.`,
        `**Ask the office to find one of the three parcels** from the name alone.`,
      ], after: [
        `How to write these tests and note the result is in [user acceptance testing](${L.recette}). Invite a driver: they will see in one minute what the meeting did not see.`,
      ] },
      { heading: 'Eleven words for the technical person', body: [
        `One sentence per word, so that you can follow the meeting.`,
      ], list: [
        `**POD, or proof of delivery.** The record of what was handed over, to whom, where and when.`,
        `**Offline-first.** An app built to write on the phone first, and send afterwards.`,
        `**Queue.** The list of what still has to be sent, in order.`,
        `**Idempotency.** The same message, received twice, has a single effect.`,
        `**Geofence.** A circle drawn around a place; the phone reports when it is entered or left.`,
        `**Foreground service.** Android work that continues with a visible notification; Google gives navigation and location sharing as uses of the “location” type ([the page](${L.service})).`,
        `**Background location.** The position received when the app is not on the screen.`,
        `**Timestamp.** The date and time attached to an event.`,
        `**Barcode.** The parcel number, written for a camera. The QR code is a square form of it.`,
        `**Dispatcher.** The person who coordinates the rounds and assigns the stops.`,
        `**Delivery note.** The document that says what was due to be handed over, and what was.`,
      ] },
      { heading: 'The best companies to build a delivery app in Algeria', body: [
        `This page ranks nobody. Our lists report what each company publishes on its own pages, with the date it was read. **They did not check proof of delivery.** Here is where to look, then what to ask.`,
      ], list: [
        `**A mobile app:** the [mobile development companies](${L.mobiles}).`,
        `**An app on any platform:** the [application development companies](${L.apps}).`,
        `**Delivery software built for you:** the [custom software development companies](${L.sm}).`,
        `**What already exists:** the [delivery apps](${L.applis}).`,
        `**Handing the parcels to others:** the [parcel delivery companies](${L.societes}).`,
      ], after: [
        `Then six questions for all of them, including us. **Above all, see whether they show you something.**`,
      ], ordered: [
        `**“Cut the network and deliver a parcel to me.”**`,
        `**“How many taps for an ordinary delivery? Let us count together.”**`,
        `**“What happens if the customer does not have their code?”**`,
        `**“Show me a corrected delivery. Where is the first version?”**`,
        `**“When is the position recorded, and how can the driver see it?”**`,
        `**“How do we get all our proofs back if we change tools?”**`,
      ] },
      { heading: 'Symloop, and your twelve sentences', body: [
        `Symloop is a software company in Algiers and Sétif, with more than 100 projects delivered. It builds custom software, iOS and Android apps, web platforms, SaaS and AI systems, including private AI, on the client’s servers or in Europe.`,
        `**For this subject, that means two things that go together:** the app in the driver’s hand, and the web screen at the office. Four points to know.`,
      ], list: [
        `**A written scope before starting.** Your twelve sentences can go into it, with the way to check them.`,
        `**A demo every two weeks.** It can be done with a driver, a box and flight mode.`,
        `**The code and the accounts in the client’s name.** If you want another rule, have it written in the scope.`,
        `**A rating of 5.0 on Clutch,** to read at the source.`,
      ], after: [
        `Bring your twenty disagreements to the first conversation, without the names. See [software development](${L.soft}) and [mobile apps](${L.mobile}), then [write to us](${L.contact}).`,
      ] },
      { heading: 'Twelve questions about the driver’s app', faq: [
        { q: 'Which app should an independent driver use?', a: `Start with your phone: the map for the route, the camera for the proof, and a shared spreadsheet with the ten columns given above. Look for a dedicated app when several of you deliver, or when shops regularly ask you for the proof.` },
        { q: 'What is a proof of delivery?', a: `It is the record, taken at the moment of handover, of what was given, to whom, where, when and in what condition. It is made for a person who was not there and who may read it months later.` },
        { q: 'What should a proof of delivery contain?', a: `The order number, the parcels scanned, the person who received them, the time, the place, the condition, and a photo, a code or a signature. The office and the phone fill in almost everything. The driver chooses two or three things.` },
        { q: 'Is a photo enough?', a: `It answers two questions: where, and in what condition. It does not say who took the parcel. Add a name, or at least “customer”, “neighbour” or “caretaker”. Frame the parcel with the door, with no face and no identity card.` },
        { q: 'Does a finger signature have any value?', a: `For its legal value, ask a lawyer. In practice, a signature alone says little: in our constructed example, it answers 1 disagreement out of 24. Attached to a name, a time and the number of parcels shown before signing, it becomes clearer.` },
        { q: 'Does the app work without network?', a: `It should, if it is built for that. It writes on the phone first, then sends when the network returns. To check, turn on flight mode and deliver a parcel. The screen should say “saved on this phone”, not “received at the office”.` },
        { q: 'Can a driver be followed in real time?', a: `Technically yes, during the round. First ask yourself what it is for. To prove a visit, one position at each stop is enough. The driver should know about it and see a sign on the screen, and nothing should be recorded after “Finish”. For the rules, see a lawyer.` },
        { q: 'What if the driver has an old phone?', a: `Try it on that one first. The points to look at are the camera, the free memory, the battery at the end of the day and how fast the app opens. If the scan screen opens quickly on the oldest device in the team, the others should cope.` },
        { q: 'Should we start with Android or iPhone?', a: `Look at your team’s phones, and count them. If the company provides the devices, a single system makes everything simpler. Location in the background does not follow the same rules on both: tell the team that builds the app from the start.` },
        { q: 'Can the app be linked to our software or our shop?', a: `Yes, if your software lets another program read the orders and receive a result. Everything rests on a single order number, the same everywhere. Ask the person who manages your software how it shares its data, and try with ten orders.` },
        { q: 'How do we begin?', a: `Write down your last twenty disagreements and the unanswered question in each one. Choose the two proofs that answer the most. Try them with a single driver for a week, remove what gets in the way, then expand.` },
        { q: 'How long does it take to build?', a: `We do not give a duration without knowing your cases. The order of the steps is clear, though: the ordinary delivery without network, then “not delivered”, then the office page, then the message to the customer, then the links with your software. Ask for an estimate step by step.` },
      ] },
    ],
    pullQuotes: [
      { after: 3, text: 'A proof written in the evening is a memory, with an exact time beside it.' },
      { after: 13, text: 'The network can wait. The door cannot.' },
      { after: 21, text: 'They go home with a closed round, and not with a question.' },
    ],
    cta: { eyebrow: 'One free hand, one minute', title: 'Last time, which question could nobody answer?', body: 'Tell us about one disagreement, without any names: what the customer said, and what was missing to answer them. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. A written scope before starting, a demo every two weeks, code and accounts in your name.' },
    related: { label: 'Read also', items: [
      { href: '/blog/application-suivi-colis-algerie-2027-numero-de-suivi-plusieurs-transporteurs-alerte-colis-bloque/', kind: '2027', name: 'Parcel tracking app: the next step, and its date' },
      { href: L.plateforme, kind: 'Delivery company', name: 'The complete platform: couriers, payments, returns' },
      { href: L.tournees, kind: 'Rounds', name: 'The van goes through the same district twice' },
      { href: '/distance-entre-wilayas-algerie-tableau-km-route-vol-d-oiseau-excel-pdf-json/', kind: 'List', name: 'Distances between cities in Algeria: km table' },
      { href: L.adresses, kind: 'Addresses', name: 'Delivering without a street number: point and landmark' },
      { href: L.horsligne, kind: 'Without network', name: 'Offline app and synchronisation' },
      { href: L.photos, kind: 'Photos', name: 'Photos that hold up' },
      { href: L.recette, kind: 'Check', name: 'User acceptance testing: a filled example' },
    ] },
  },
  ar: {
    kind: 'متاجر، تجار جملة، مستودعات، شركات توصيل ناشئة · يد حرة ودقيقة واحدة · الجزائر · 2027',
    title: 'تطبيق توصيل للموصّلين في الجزائر (2027): إثبات التسليم الذي يجيب عن «لم يصلني شيء»',
    dek: 'يتصل زبون بعد تسعة عشر يوماً من التسليم. هذا ما يجب أن يسجّله تطبيق الموصّل عند الباب، ببضع لمسات وحتى دون شبكة، كي يستطيع أحدهم أن يجيبه.',
    publishedAt: 'ديسمبر 2026', readTime: '38 دقيقة قراءة', author: 'Symloop', about: ['تطبيق توصيل', 'إثبات التسليم', 'تطبيق للموصّلين', 'وصل التسليم الإلكتروني', 'برنامج إدارة التوصيل', 'الموصّل المستقل', 'التوصيل دون شبكة', 'رمز التسليم'],
    intro: [
      `**تطبيق توصيل للموصّلين: يعرض الجولة توقّفاً بعد توقّف، ويسجّل عند كل باب ما حدث، أي الطرد الممسوح، والشخص الذي استلمه، والوقت، والمكان، وصورة أو رمزاً.** هذا هو إثبات التسليم، ولا قيمة له إلا إذا أُخذ ببضع لمسات، حتى دون شبكة، ثم وجده المكتب بعد أشهر انطلاقاً من الاسم أو الرقم.`,
      `كُتبت هذه الصفحة لمؤسسة توصّل بفريقها: أثاث وأجهزة منزلية، تجارة جملة، لوازم المخابز، قطع غيار، ماء وغاز، مغسلة، أو شركة توصيل ناشئة. لا تحتاج إلى معرفة البرمجة.`,
      `**أنت موصّل مستقل وتبحث عن تطبيق لنفسك؟** الجزء الثالث لك. وهو قصير، ويبدأ بما يستطيع هاتفك أن يفعله من الآن.`,
      `**توضيحان قبل أن نبدأ.** المؤسسة وموصّلها وخلافاتها الأربعة والعشرون وتوقّفاتها الاثنان والثلاثون وطرودها الأربعة عشر العائدة وكل الأعداد أمثلة مركّبة، لا قياسات. والصفحات الرسمية المذكورة قُرئت في 29 ديسمبر 2026، وقد تتغيّر.`,
    ],
    sections: [
      { heading: 'بعد تسعة عشر يوماً، لا أحد يستطيع أن يجيب', body: [
        `المشهد مركّب من أجل المثال. بعد ظهر يوم ثلاثاء، يصعد الموصّل إلى الطابق الثالث ومعه قطعة غسالة. يفتح أحدهم الباب، ويأخذ الطرد، ويشكره. ينزل الموصّل، وقد بقي له أحد عشر توقّفاً.`,
        `بعد تسعة عشر يوماً يتصل الزبون: «لم يصلني شيء.» الوصل في علبة مع أربعمائة وصل آخر. والتوقيع يشبه موجة. والموصّل يتذكر باباً رمادياً.`,
      ], after: [
        `**الجميع صادقون، ولا أحد يستطيع أن يجيب.** ربما أخذ جار الطرد. وربما بقي في الشاحنة الصغيرة. هما ذكريان مختلفتان، ولا شيء يحسم بينهما.`,
        `كانت للموصّل يد واحدة حرة ودقيقة واحدة. أما المكتب فأمامه أشهر. **لهذه الصفحة موضوع واحد: الدقيقة عند الباب، وما يبقى منها.**`,
      ] },
      { heading: 'الجواب القصير، لمن يريد أن يقرر اليوم', body: [
        `تطبيق التوصيل الجيد، من جهة الموصّل، يُختصر في خمس جمل.`,
      ], list: [
        `**توقّف واحد في كل مرة.** الاسم، والعلامة الدالة، والطرود المطلوب تسليمها، وزر كبير واحد.`,
        `**إثباتان متوافقان.** مثلاً الطرد الممسوح واسم الشخص الذي أخذه.`,
        `**بضع لمسات بيد واحدة.** وما يتطلب أكثر من ذلك سيُملأ في المساء من الذاكرة.`,
        `**يكتب أولاً على الهاتف.** الشبكة يمكن أن تنتظر، أما الباب فلا.`,
        `**«لم يُسلَّم» يحظى بالعناية نفسها مثل «سُلّم».** فهناك يتقرر يوم الغد.`,
      ], after: [
        `**الإثبات يحمي الموصّل أولاً.** حين يؤدي عمله كما ينبغي، يشهد الإثبات بذلك نيابة عنه، حتى في يوم عطلته.`,
        `لمواضيع قريبة صفحاتها، ولا نكررها هنا: [المنصة الكاملة لشركة توصيل](${L.plateforme})، و[ترتيب التوقّفات](${L.tournees})، و[العناوين بلا رقم](${L.adresses})، و[تتبّع المركبات](${L.flotte}).`,
      ] },
      { heading: 'أنت موصّل مستقل: ابدأ بهاتفك', body: [
        `ليس من الضروري أن يثبّت الموصّل المستقل تطبيقاً جديداً. ثلاثة أشياء تكفي للبداية: خريطة هاتفك للطريق، والكاميرا التي تحفظ تاريخ الصورة، وجدول مشترك من عشرة أعمدة. انسخها في السطر الأول.`,
      ], preOrdered: [
        `**التاريخ.**`,
        `**رقم الطلب،** كما يستعمله المتجر الذي يسلّمك الطرد.`,
        `**المتجر.**`,
        `**الزبون،** الاسم والهاتف.`,
        `**العنوان والعلامة الدالة.** «العمارة الزرقاء، بجانب المخبزة، الطابق الثالث.»`,
        `**ساعة المرور.**`,
        `**النتيجة.** سُلّم، غائب، رفض، يُعاد.`,
        `**من استلم.** اسم، وصفته: الزبون، أو من العائلة، أو حارس، أو جار.`,
        `**الصورة.** رقم الصورة في هاتفك.`,
        `**المبلغ المستلَم،** إذا طلبه منك المتجر، واليوم الذي سلّمته فيه.`,
      ], after: [
        `املأ السطر أمام الباب، لا في المساء. وشارك الجدول مع كل متجر، بأسطره وحدها. واحذف من هاتفك الأسماء والصور التي لم تعد تحتاج إليها.`,
        `**متى لا يعود هذا كافياً؟** حين يوصّل معك شخص ثانٍ. وحين يطلب منك متجر الإثبات عدة مرات في الأسبوع. وحين تنقل في المساء ما لم تستطع كتابته في النهار. عندئذ تصبح بقية الصفحة لك أيضاً.`,
      ] },
      { heading: 'إثبات التسليم: مكتوب لشخص لم يكن حاضراً', body: [
        `إثبات التسليم هو الأثر الذي يؤخذ لحظة التسليم عمّا أُعطي، ولمن، وأين، ومتى، وفي أي حالة. من سيقرؤه لم يكن عند الباب. وقد يقرؤه بعد ستة أشهر. وهو يطرح خمسة أسئلة.`,
      ], list: [
        `**ماذا؟** أي طرود، بأرقامها، وكم عددها.`,
        `**من؟** الشخص الذي أخذ الطرد، وصلته بالزبون.`,
        `**أين؟** أي باب، لا أي شارع فقط.`,
        `**متى؟** يوم المرور وساعته، كما يسجّلهما الهاتف.`,
        `**في أي حالة؟** سليم، أو متضرر، أو مفتوح، أو ناقص.`,
      ], after: [
        `**الإثبات الواحد يجيب عن سؤال واحد. والإثباتان المتوافقان يجيبان عن كل شيء تقريباً.** الصورة تُظهر باباً، ولا تقول من فتحه. والاسم يقول من استلم، ولا يقول أي طرد. ومعاً يرويان الزيارة نفسها.`,
        `الإثبات المكتوب في المساء لم يعد إثباتاً. هو ذكرى، وبجانبها ساعة دقيقة.`,
      ] },
      { heading: 'إثبات كامل مملوء', body: [
        `هذا هو تسليم المشهد، كما كان يمكن أن يُسجَّل. كل ما فيه مُختلَق. تسعة أسطر، واحد منها فقط اختير باليد.`,
      ], list: [
        `**الطلب:** 2417.`,
        `**الطرد:** طرد واحد من أصل واحد، مُسح عند الباب. «مقاومة تسخين لغسالة».`,
        `**الزبون:** السيد ب.، والعنوان والعلامة الدالة مأخوذان من الطلب.`,
        `**سُلّم إلى:** «جار»، ثم «السيدة ك.، الطابق الثالث، يساراً». هذا هو السطر الذي اختاره الموصّل.`,
        `**ساعة الهاتف:** الثلاثاء 1 ديسمبر 2026، 15:42.`,
        `**المكان:** النقطة التي أعطاها الهاتف، مع دقتها التقديرية.`,
        `**الحالة:** سليم.`,
        `**الصورة:** الطرد أمام الباب، مع ظهور الإطار والرقم.`,
        `**وصل إلى المكتب:** في اليوم نفسه، 16:20، عند عودة الشبكة.`,
      ], after: [
        `بعد تسعة عشر يوماً، يبحث المكتب عن «2417» ويجيب: «أخذته جارتك في الطابق الثالث، يساراً، يوم الثلاثاء على الساعة 15:42.» **ويصبح الخلاف جملة لطيفة.**`,
        `في Android، ترافق كل نقطة دقة أفقية تقديرية ([الصفحة](${L.location})). احفظ هذه القيمة مع النقطة. النقطة غير الدقيقة تبقى مفيدة، بشرط أن تعرف أنها غير دقيقة.`,
      ] },
      { heading: 'نموذج إثبات تسليم فارغ، جاهز للنسخ', body: [
        `أعطِ هذه القائمة لمن سيبني الشاشة. واكتب أمام كل سطر من يملؤه. لا ينبغي أن يملأ الموصّل إلا سطرين أو ثلاثة.`,
      ], preOrdered: [
        `**رقم الطلب.** يملؤه المكتب.`,
        `**الطرود المنتظرة، والطرود المسلَّمة.** المكتب، ثم المسح.`,
        `**النتيجة.** سُلّم، سُلّم جزئياً، لم يُسلَّم. الموصّل.`,
        `**سُلّم إلى.** الزبون، العائلة، حارس، جار، زميل. الموصّل.`,
        `**الاسم، إذا لم يكن هو الزبون.** الموصّل.`,
        `**ساعة الهاتف، وساعة الخادم.** الأجهزة.`,
        `**المكان والدقة التقديرية.** الهاتف.`,
        `**الحالة، وملاحظة إذا وُجدت مشكلة.** الموصّل، وفقط إذا وُجدت مشكلة.`,
        `**صورة أو رمز أو توقيع.** بحسب القاعدة المختارة لهذا النوع من الطرود.`,
      ], after: [
        `السطر الأخير هو أكثرها نقاشاً. وهو موضوع الشكل التالي.`,
      ] },
      { heading: 'أي الإثباتات تحفظ؟', body: [
        `سجّلت مؤسسة المثال أربعة وعشرين خلافاً في موسم واحد. كل خلاف يحتاج إلى إثبات أو إثباتين كي يجد جوابه. وفي البداية لا تحفظ المؤسسة إلا توقيعاً بالإصبع.`,
        `**اختر الإثباتات التي تأخذها عند الباب،** وانظر إلى اللوحات وهي تثبت في جانب الطرد.`,
      ], visual: 'preuves', after: [
        `في هذا المثال المركّب، يجيب التوقيع وحده عن خلاف واحد من أصل 24. أضف اسم الشخص: خمسة. والمسح والصورة والاسم، بلا أي توقيع، تجيب عن 13. ومع الوقت والمكان، اللذين يسجّلهما الهاتف دون لمسة إضافية: 18.`,
        `**ومع الإثباتات الستة، يبقى خلافان مفتوحين.** الأول عن محتوى انكسر قبل الانطلاق، والثاني عن طلبين تبادلا المكان في المتجر. لم يقع أي منهما عند الباب. ولا تفسّرهما أي صورة تؤخذ عنده، ويجب البحث عنهما في المستودع.`,
        `**لا تستنتج من هذا أن عليك أخذ كل شيء.** ستة إثباتات عند كل باب تعني ست فرص لملئها على نحو سيئ. إثباتان أو ثلاثة، تؤخذ جيداً، أفضل.`,
      ] },
      { heading: 'ستة إثباتات: ما يقوله كل واحد، وما لا يقوله', body: [
        `لكل إثبات عمل محدد. ومعرفة حدوده تجنّبك أن تطلب منه أكثر مما يستطيع.`,
      ], preOrdered: [
        `**المسح.** يقول: هذا الطرد بالذات كان هنا، في يد الموصّل. ولا يقول من أخذه. يستطيع الهاتف أن يقرأ الرمز بنفسه، دون شبكة وفي أي اتجاه، مثلاً بالأداة التي تقدمها Google لفرق التطوير ([الصفحة](${L.barres})).`,
        `**الاسم.** يقول: هذا هو الشخص الذي يُسأل. ولا يقول أي طرد استلم.`,
        `**الصورة.** تقول: كان الطرد أمام هذا الباب، وفي هذه الحالة. ولا تقول ما حدث بعد ذلك.`,
        `**الرمز.** يقول: من كان عند الباب يحمل الرمز المرسَل إلى الزبون. ولا يقول في أي حالة كانت العلبة. أما تكلفة هذه الرموز وإرسالها ففي [الدخول برمز SMS](${L.otp}).`,
        `**التوقيع بالإصبع.** يقول: لمس أحدهم الشاشة في هذه اللحظة. وإذا قُرئ وحده فهو يشبه موجة. وإذا رُبط باسم وساعة صار مفيداً.`,
        `**الوقت والمكان.** يقولان: كان الهاتف هنا تقريباً، في هذه اللحظة. ولا يقولان إن الطرد انتقل من يد إلى يد.`,
      ], after: [
        `**لا نقول شيئاً عن القيمة القانونية لهذه الإثباتات،** لا عن توقيع على شاشة ولا عن صورة. اسأل محامياً، ومعك حالاتك الحقيقية. أما توقيع العقود فموضوع آخر: [التوقيع الإلكتروني](${L.signature}).`,
      ] },
      { heading: 'أخذ كل إثبات جيداً، وبحركة واحدة', body: [
        `الفرق بين إثبات جيد وإثبات ضعيف يُصنع في ثوانٍ قليلة. وهذا ما يمكن شرحه للفريق في اجتماع واحد.`,
      ], list: [
        `**الصورة: الطرد وإطار الباب.** الطرد على الأرض، والملصق نحو الكاميرا، والباب أو رقمه في الخلف. لا وجه أبداً، ولا بطاقة هوية، ولا داخل البيت.`,
        `**الاسم: نختار أولاً ثم نكتب.** خمسة أزرار: الزبون، العائلة، حارس، جار، زميل. ولا يُكتب اسم إلا إذا لم يكن هو الزبون.`,
        `**الرمز: طريق ثانٍ دائماً.** يجب أن يستطيع زبون بلا هاتف أو بلا بطارية أو بلا شبكة أن يستلم طرده. في هذه الحالة يأخذ الموصّل صورة واسماً، ويسجّل التطبيق أن الرمز لم يكن متوفراً.`,
        `**التوقيع: بعد الاسم، ولا يحل محله أبداً.** تعرض الشاشة أولاً «السيدة ك.، جارة، طرد واحد». فيوقّع الشخص على ما يقرؤه.`,
        `**المسح: عند الباب، لا في الشاحنة الصغيرة.** حين يتم أمام الشخص، يرى الاثنان أنه الطرد الصحيح.`,
        `**الوقت: لا شيء يُفعل.** يسجّله الهاتف، ولا يكتبه أحد.`,
      ], after: [
        `استأذن دائماً قبل أن تصوّر أمام بيت أحد، واقبل الرفض. وعلى التطبيق أن يقترح عندئذ إثباتاً آخر، دون أن يوقف الموصّل.`,
        `أما كيف تُحفظ صورة خفيفة ومؤرخة ومحمية ففي [الصور التي يُعتدّ بها](${L.photos}).`,
      ] },
      { heading: 'كم لمسة لإغلاق تسليم واحد؟', body: [
        `الإثبات الذي يتطلب أربعين ثانية من الكتابة لن يؤخذ عند الباب. سيُملأ لاحقاً، في الشاحنة الصغيرة أو في البيت. لذلك يحدد عدد اللمسات جودة الإثبات.`,
        `**اختر شاشة،** وعُدّ ما تطلبه من شخص يحمل طرداً.`,
      ], visual: 'gestes', after: [
        `في المثال المركّب، يطلب النموذج ذو الخانات التسع 14 لمسة و16 كلمة، واليد الثانية تسع مرات. وفي 32 توقّفاً يصبح المجموع 448 لمسة. ومع المسح أولاً: خمس لمسات، ولا كلمة، و160 لمسة للجولة نفسها.`,
        `**المكتب يعرف كل شيء تقريباً من قبل.** الزبون والعنوان وعدد الطرود والتاريخ: لا سبب لكتابة أي منها عند الباب. المسح يفتح التسليم الصحيح، ولا يضيف الموصّل إلا ما يعرفه هو وحده.`,
        `**النموذج الطويل ليس سيئاً، بل هو لشيء آخر.** تشغيل جهاز، أو استبدال، أو إرجاع يُفحص: هناك وقت، ويدان حرّتان، وأسباب وجيهة للكتابة. احتفظ بالشاشتين، وافتح المناسبة في وقتها.`,
      ] },
      { heading: 'الشاشة في يد الموصّل', body: [
        `ستُقرأ الشاشة تحت الشمس، وتُلمس بقفاز، وتمسكها يد تحمل علبة أيضاً. وهذا ما يغيّره ذلك في تطبيق الموصّل.`,
      ], list: [
        `**كل شيء في متناول الإبهام.** الزر الرئيسي في الأسفل، وعريض. ولا شيء مهم في الزاوية العليا.`,
        `**مساحات لمس لا تقل عن 48 dp.** هذا هو الحجم الذي تقترحه Google في Android، بوحدة لا تتوقف على الشاشة ([الصفحة](${L.cibles})). وليد بقفاز، جرّب ما هو أكبر.`,
        `**مظهران.** فاتح لوقت الظهر، وداكن لمساء شتوي على الساعة السادسة. ويبقى التباين قوياً في الاثنين.`,
        `**العربية والفرنسية.** كل موصّل يختار. أما العنوان فيظهر باللغة التي كُتب بها.`,
        `**لمسة واحدة للاتصال،** أثناء الجولة. وبعدها لا يظهر رقم الزبون.`,
        `**اهتزاز يقول «سُجّل».** لا يحتاج الموصّل إلى النظر إلى الشاشة كي يعرف.`,
        `**الشاشة المشقوقة تبقى صالحة للاستعمال.** لا زر وحيداً عند الحافة، والأفعال الأساسية متاحة أيضاً من قائمة.`,
      ], after: [
        `تفيد هذه الاختيارات أيضاً من يرى بصعوبة أو ترتجف يده: وهذا موضوع [سهولة الوصول إلى التطبيقات](${L.acces}).`,
      ] },
      { heading: 'أثناء السير، لا شيء يُلمس', body: [
        `على دراجة نارية كما في شاحنة صغيرة، لا يطلب التطبيق شيئاً ما دامت المركبة تسير. إنه ينتظر.`,
      ], list: [
        `**الهاتف في حامله** قبل الانطلاق.`,
        `**الصوت يعلن التوقّف التالي.** «التوقّف التالي: مخبزة، بجانب المسجد.» مرة واحدة، دون انتظار جواب.`,
        `**لا يظهر أي سؤال في الطريق.** لا سبب، ولا تقييم، ولا تأكيد يُلمس.`,
        `**رسالة المكتب تنتظر التوقّف.** تعرضها الشاشة حين تكون المركبة واقفة.`,
        `**مكالمة المكتب تتبع القاعدة نفسها.** يرى المكتب عبارة «في الطريق»، فينتظر.`,
      ], after: [
        `**لا تقِس الموصّل أبداً بسرعة لمسه للشاشة.** فكأنك تطلب منه أن يفعل ذلك وهو يقود.`,
      ] },
      { heading: 'خمس وأربعون دقيقة دون شبكة', body: [
        `موقف سيارات تحت الأرض، أو طريق جبلي، أو حي يبحث فيه الهاتف عن الشبكة. موصّلان يقومان بالجولة نفسها من 32 تسليماً. تطبيق الأول يحتاج إلى الشبكة. وتطبيق الثاني يكتب أولاً على الهاتف.`,
        `**حرّك مدة الانقطاع،** وانظر إلى الرايات.`,
      ], visual: 'tunnel', after: [
        `في المثال المركّب، مع 45 دقيقة دون شبكة، يسجّل الأول 28 تسليماً عند الباب، ويُبقي أربعة في ذاكرته. أما الثاني فيسجّل التسليمات كلها، وعددها 32. ويعرض هاتفه «تسعة عناصر في الانتظار»، منها خمس صور.`,
        `ومع 180 دقيقة يكبر الفرق: 14 تسليماً تُروى في المساء من جهة، و31 عنصراً تنتظر بهدوء من الجهة الأخرى.`,
        `**أثناء الانقطاع، يجب أن يرى المكتب حقيقة متواضعة:** «استُلم 14 تسليماً، وآخر اتصال على الساعة 11:00». ولا يجوز أن يقرأ «18 تسليماً متأخراً». فهو لا يعرف، والشاشة تقول ذلك.`,
      ] },
      { heading: '«محفوظ على هذا الهاتف»، ثم «وصل إلى المكتب»', body: [
        `تعود الشبكة أحياناً بعد عودة الموصّل. ولحظتان مختلفتان تحتاجان إلى عبارتين مختلفتين. أما كلمة واحدة مثل «أُرسل» فتوهم بأن كل شيء قد وصل.`,
      ], preOrdered: [
        `**«محفوظ على هذا الهاتف».** الإثبات موجود، حتى في وضع الطيران. ويستطيع الموصّل أن يغادر.`,
        `**«تسعة عناصر في الانتظار».** عدد صغير ظاهر، ينقص حين تعود الشبكة.`,
        `**تذهب البطاقات أولاً، ثم الصور.** فيعرف المكتب الأساسي بسرعة، حتى مع شبكة ضعيفة.`,
        `**«وصل إلى المكتب».** لا تظهر هذه العبارة إلا إذا أجاب الخادم.`,
        `**إرسالان، وتسليم واحد.** إذا أعاد الهاتف إرسال البطاقة نفسها، يتعرّف عليها الخادم ولا يحسبها مرتين.`,
      ], after: [
        `**الهاتف الذي ينطفئ يجب ألا يفقد شيئاً.** في Android، تحتفظ الأداة الموصى بها لهذا العمل بالمهام المقررة بعد إعادة تشغيل التطبيق أو الجهاز، ويمكنها أن تعيد المحاولة ([الصفحة](${L.taches})).`,
        `**احفظ ساعتين.** ساعة الهاتف تقول متى فُتح الباب. وساعة الخادم تقول متى وصل الخبر. وإذا كانت ساعة أحد الهواتف مضبوطة خطأً، ظهر الفارق.`,
        `البناء الكامل لهذه الآلية في [التطبيق دون اتصال والمزامنة](${L.horsligne}).`,
      ] },
      { heading: 'هواتف الموصّلين', body: [
        `قبل اختيار تطبيق للموصّلين، قرّر لمن تكون الأجهزة. الجوابان ممكنان، ولكل منهما قواعده.`,
      ], list: [
        `**هاتف المؤسسة.** تختار الطراز وتستبدله. ويعيده الموصّل في نهاية الجولة.`,
        `**هاتف الموصّل نفسه.** لا يرى التطبيق إلا ما يلتقطه هو: صوره، ومسحه، وموقعه أثناء الجولة. لا يقرأ الرسائل ولا جهات الاتصال ولا معرض الصور. اكتب ذلك، واعرضه داخل التطبيق.`,
        `**هاتف ضائع.** يقطع المكتب الوصول من شاشته. وما أُرسل من قبل يبقى في المكتب. أما ما كان ينتظر فيضيع: وهذا سبب إضافي للإرسال في أقرب وقت.`,
        `**ذاكرة ممتلئة.** ينبّه التطبيق عند الانطلاق، لا أمام الباب. والصور التي وصلت إلى المكتب تُحذف من الهاتف.`,
        `**عدة موصّلين وجهاز واحد.** يدخل كل واحد برمزه الخاص. فريق كامل تحت اسم واحد لا يثبت شيئاً.`,
        `**تحديث.** لا يتم أبداً أثناء الجولة. ينتظر المساء، وقائمة الانتظار فارغة.`,
      ], after: [
        `جرّب التطبيق على أقدم هاتف في الفريق، ببطاريته الحقيقية، قبل أن تقرر أي شيء.`,
      ] },
      { heading: 'تسجيل الموقع: كم مرة، وللإجابة عن أي سؤال؟', body: [
        `«هل يمكن تتبّع الموصّل مباشرة؟» يبدأ الجواب المفيد بسؤال آخر: ماذا تريد أن تعرف؟`,
        `**اختر قاعدة،** وانظر كم موقعاً تسجّل، وعن أي أسئلة تسمح بالجواب.`,
      ], visual: 'positions', after: [
        `في الجولة المركّبة، موقع كل خمس ثوانٍ يعطي 5760 موقعاً في ثماني ساعات. وكل 30 ثانية: 960، ويجيب المكتب عن الأسئلة الخمسة نفسها. وعند الوصول والمغادرة في كل توقّف: 64، ومع ذلك تعرف هل كانت الشاحنة الصغيرة أمام هذا الباب، وكم بقيت.`,
        `**اختر بحسب الحاجة، لا قاعدة واحدة لكل شيء.** لإثبات المرور: عند كل توقّف. ولإعلام الزبائن بساعة المرور: كل دقيقتين تقريباً. ولزبون يتابع الاقتراب: كل 30 ثانية، وقبل توقّفه فقط.`,
        `وثائق Android تسير في الاتجاه نفسه. فخارج حالات التتبّع المباشر، توصي بنحو دقيقتين أو أكثر بين موقعين لتقليل استهلاك البطارية. وتنصح بتجنّب الدقة العالية في عمل طويل في الخلفية، لأنها تستنزف البطارية كثيراً ([الصفحة](${L.batterie})).`,
      ] },
      { heading: 'الموقع يخص الجولة، لا الشخص', body: [
        `يتقبّل الموصّل قاعدة واضحة أكثر من قاعدة يخمّنها. قلها، واكتبها، واعرضها داخل التطبيق.`,
      ], preOrdered: [
        `**زر «بدء الجولة»، وزر «إنهاء».** يضغط عليهما الموصّل. وبينهما يُسجَّل الموقع. وخارجهما لا شيء.`,
        `**علامة ظاهرة دائماً.** «يُسجَّل الموقع أثناء الجولة»، في أعلى الشاشة.`,
        `**الجولة المنسية تتوقف وحدها.** إذا لم يضغط أحد على «إنهاء»، يتوقف التطبيق في ساعة متفق عليها.`,
        `**يرى الموصّل مواقعه.** كل ما يراه المكتب عنه، يراه هو أيضاً.`,
        `**مدة حفظ مقررة ومكتوبة.** كم تحفظ المسار، وكم تحفظ الإثبات؟ لا يحتاجان إلى المدة نفسها.`,
      ], after: [
        `توجد قواعد حول تتبّع العاملين والبيانات الشخصية، ولا تذكر هذه الصفحة أياً منها. اسأل محامياً قبل أن تبدأ.`,
        `**أنظمة الهواتف تطلب هي أيضاً توضيحات.** منذ Android 8.0، لا يستقبل التطبيق الموقع في الخلفية إلا بضع مرات في الساعة ([الصفحة](${L.arriere})). لذلك خطّط لخدمة ظاهرة أثناء الجولة، مع إشعار. ويحصر Google Play الموقع في الخلفية فيما تحتاج إليه الوظيفة الأساسية للتطبيق. ويطلب رسالة واضحة داخل التطبيق ومقطع فيديو قصيراً ([الصفحة](${L.play})).`,
        `وعلى iPhone، يعلّق النظام معظم التطبيقات بعد وقت قصير من انتقالها إلى الخلفية، وتطلب Apple إعلام الشخص قبل مواصلة استقبال موقعه ([الصفحة](${L.apple})). حضّر هذه النصوص منذ البداية.`,
      ] },
      { heading: '«لم يُسلَّم»: أهم شاشة', body: [
        `التسليم الناجح انتهى. أما التسليم الذي لم يتم فيستمر غداً. وإذا حفظت الشاشة كلمة «غائب» وحدها، فسيضطر أحدهم إلى الاتصال بالموصّل، وقد صار في مكان آخر.`,
        `**اختر ما يطلبه التطبيق حين لا يتم التسليم،** وانظر إلى طرود الأسبوع الأربعة عشر وهي تنتقل من رف إلى رف.`,
      ], visual: 'retour', after: [
        `في المثال المركّب، يسمح السبب وحده لطردين من أصل 14 بالخروج من جديد دون الاتصال بأحد. ومع الوقت الذي يناسب الزبون: ستة. ومع تصحيح العنوان: تسعة. ومع المسح عند العودة إلى المستودع: 11. وصورة الباب المغلق، حيث عُلّقت أوقات عمل المتجر، تحرّر طرداً أخيراً: 12.`,
        `**يبقى طردان، وهذا طبيعي.** الرفض، والعنوان في مدينة أخرى، لا يُحلّان بزر. يقرأ شخص، ويتصل، ويقرر.`,
        `اكتفِ بستة أسباب أو سبعة، مكتوبة بكلمات الموصّلين. ويوجد «سبب آخر»، مع رسالة صوتية. وإذا تكرر «سبب آخر» كل يوم، فهناك زر ناقص.`,
        `ولتصحيح عنوان، اقترح الولاية والبلدية في قائمة بدل كتابتهما. و[قائمة الولايات التسع والستين](${L.wilayas}) جاهزة للاستيراد.`,
      ] },
      { heading: 'حين لا يكون التسليم بسيطاً', body: [
        `ست حالات تستحق شاشة خاصة بها. والمبدأ واحد في كل مكان: نسجّل ما خرج من الشاحنة الصغيرة، سطراً بسطر.`,
      ], list: [
        `**عدة طرود لزبون واحد.** تعرض الشاشة «طردان من ثلاثة». ويبقى الثالث مفتوحاً، وله سؤاله: في المستودع، أم في الشاحنة الصغيرة، أم لم يُحمَّل أصلاً؟`,
        `**تسليم جزئي.** يحتفظ الزبون بأربع علب من ست. يُنقص الموصّل عدداً ويختار سبباً. ويستلم المكتب الفارق دون أن يعيد الحساب.`,
        `**استبدال.** حركتان في زيارة واحدة: طرد يُسلَّم، وطرد يُستعاد. مسحان، وسطران.`,
        `**غرض ثقيل يحمله شخصان.** الاسمان مسجّلان في التسليم. وشخص واحد يغلق الشاشة.`,
        `**تركيب جهاز.** النموذج الطويل هنا في مكانه: وُصل، وجُرّب، وشُرح للزبون، واستُعيد التغليف.`,
        `**عبوات فارغة تُستعاد.** صناديق، وقوارير، ومنصات خشبية: نسجّل كم خرج وكم عاد. أما رصيد كل زبون ففي [العبوات المسترجعة](${L.casiers}).`,
      ], after: [
        `وللمنتجات التي يجب أن تبقى باردة، يشمل الإثبات درجة الحرارة أيضاً: انظر [سلسلة التبريد](${L.froid}).`,
      ] },
      { heading: 'اثنا عشر موقفاً عند الباب، وما يبقى منها', body: [
        `اطبع هذه القائمة لأول اجتماع مع الموصّلين. كل سطر يذكر الموقف، ثم ما يفعله الموصّل، ثم ما يبقى في المكتب.`,
      ], preOrdered: [
        `**يفتح الزبون.** مسح، «الزبون»، صورة. يبقى: ماذا، ومن، وأين، ومتى.`,
        `**يأخذ جار الطرد.** موافقة الزبون بالهاتف، «جار»، الاسم. يبقى: الاسم، والباب، وملاحظة عن المكالمة.`,
        `**يستلم حارس عن العمارة أو الورشة.** «حارس»، الاسم، صورة. يبقى: الاسم وساعة التسليم.`,
        `**لا أحد يفتح.** صورة الباب، والسبب، والوقت المقترح. يبقى: مرور مثبت وتاريخ.`,
        `**يطلب الزبون يوماً آخر.** يوم يُختار من قائمة. يبقى: التاريخ الجديد، دون مكالمة.`,
        `**العنوان لم يوجد.** اتصال، وتصحيح العلامة الدالة. يبقى: عنوان أفضل للمرة القادمة.`,
        `**العلبة متضررة.** صورة قبل الفتح، «سُلّم مع ملاحظة» أو «رُفض». يبقى: الحالة عند الباب.`,
        `**طرد من ثلاثة ناقص.** مسحان، «طردان من ثلاثة». يبقى: طرد يُبحث عنه، برقمه.`,
        `**يرفض الزبون.** السبب، دون جدال، ومسح الطرد عند العودة. يبقى: قرار يتخذه المكتب.`,
        `**ليس لدى الزبون رمزه.** الطريق الثاني: اسم وصورة. يبقى: الإثبات، مع عبارة «دون رمز».`,
        `**لا يريد الزبون صورة.** اسم، أو توقيع. يبقى: إثبات آخر، دون إلحاح.`,
        `**ضغط الموصّل على الزر الخطأ.** «تصحيح». يبقى: السطر الأول، والتصحيح تحته.`,
      ], after: [
        `**لا ينبغي أن يأخذ أي سطر من هذه أكثر من دقيقة عند الباب.** وإذا أخذ أحدها أكثر من ذلك عندك، فبسّط الشاشة، لا عمل الموصّل.`,
      ] },
      { heading: 'المال المستلَم عند الباب', body: [
        `إذا كان الموصّلون يستلمون مبالغ، يسجّل التطبيق المبلغ عند كل توقّف، ويعرض المجموع في نهاية الجولة، قبل تسليمه إلى الصندوق. يرى الموصّل وأمين الصندوق العدد نفسه، ويؤكده الاثنان. أما الباقي، أي الدفعات إلى المتاجر والمرتجعات والرسوم، فعمل آخر: وهو في [منصة التوصيل](${L.plateforme}).`,
      ] },
      { heading: 'نهاية الجولة: يجب أن يتطابق الحساب', body: [
        `في المساء، تُغلق الجولة مساواة واحدة. الطرود المحمَّلة في الصباح تساوي الطرود المسلَّمة، زائد الطرود العائدة إلى المستودع، زائد ما بقي في الشاحنة الصغيرة.`,
      ], list: [
        `**مثال مركّب: 38 = 35 + 2 + 1.** ثمانية وثلاثون طرداً محمَّلاً، وخمسة وثلاثون مسلَّماً، وطردان مُسحا في المستودع، وطرد بقي في الشاحنة الصغيرة لصباح الغد.`,
        `**إذا لم يتطابق الحساب،** يعرض التطبيق الرقم الناقص، لا كلمة «خطأ» وحدها. ويُبحث عنه فوراً، واليوم لا يزال حاضراً في الذهن.`,
        `**قائمة الانتظار فارغة** قبل وضع الهاتف. عبارة «لا شيء في الانتظار» هي إشارة النهاية الحقيقية.`,
      ], after: [
        `**هذا الحساب يحمي الموصّل أيضاً.** يعود إلى بيته بجولة مغلقة، لا بسؤال معلّق.`,
      ] },
      { heading: 'ما يستلمه الزبون', body: [
        `يجب أن يكون لدى الزبون الإثبات نفسه الذي لدى المكتب، وفي الوقت نفسه. رسالة قصيرة تكفي. انسخ الرسالة بلغتك، وغيّر الكلمات بين المعقوفين.`,
      ], preOrdered: [
        `**بالعربية.** «مرحباً، سُلّمت طلبيتك [2417] إلى [السيدة ك.، جارة] يوم [1 ديسمبر] على الساعة [15:42]. هل لديك سؤال؟ أجب عن هذه الرسالة أو اتصل بالرقم [الرقم].»`,
        `**بالفرنسية.** «Bonjour, votre commande [2417] a été remise à [Mme K., voisine] le [1er décembre] à [15 h 42]. Une question ? Répondez à ce message ou appelez le [numéro].»`,
        `**بالإنجليزية.** «Hello, your order [2417] was handed to [Mrs K., neighbour] on [1 December] at [15:42]. Any question? Reply to this message or call [number].»`,
      ], after: [
        `**الرسالة الفورية تطرح السؤال في اليوم نفسه.** الموصّل يتذكر، والجار في بيته، والطرد لم يتغيّر مكانه بعد.`,
        `لا ترسل الصورة إلى الجميع. رابط شخصي تنتهي صلاحيته بعد بضعة أيام يكفي لصاحب الطلب.`,
      ] },
      { heading: 'ما يراه المكتب: صفحة واحدة لكل تسليم', body: [
        `يوم الخلاف، لا يملك من يردّ على الهاتف وقتاً للبحث في أربعة أماكن. صفحة واحدة تجيب.`,
      ], list: [
        `**تُوجد بثلاث طرق:** الاسم، أو الرقم، أو التاريخ.`,
        `**تُقرأ الجملة أولاً.** «سُلّم إلى السيدة ك.، جارة، يوم الثلاثاء 1 ديسمبر على الساعة 15:42.» والتفاصيل تحتها.`,
        `**يظهر التاريخ كله.** حُمّل، في الطريق، المرور الأول، المرور الثاني، سُلّم، وصل إلى المكتب.`,
        `**يظهر من صحّح، وماذا، ومتى.** لا شيء يُمحى.`,
        `**يمكن إرسالها.** زر واحد يحضّر الجواب للزبون، دون نسخ صورة للشاشة.`,
      ], after: [
        `أعطِ هذه الصفحة لمنسّق الجولات ولمن يردّ على الهاتف. وقيّدها على غيرهما: ففيها أسماء وعناوين.`,
      ] },
      { heading: 'وصل التسليم الإلكتروني: المحتوى نفسه دون العلبة', body: [
        `وصل التسليم الإلكتروني هو الوصل الذي تعرفه، مملوءاً ببيانات الطلب، ومغلقاً بالإثبات المأخوذ عند الباب. وهو يحتوي على أشياء قليلة.`,
      ], list: [
        `**رقم الوصل، ورقم الطلب، والتاريخ.**`,
        `**من يسلّم، ومن يستلم، والعنوان.**`,
        `**الأسطر:** المنتج، والكمية المتوقعة، والكمية المسلَّمة، وسبب الفارق.`,
        `**الإغلاق:** سُلّم إلى، والساعة، والحالة، والإثبات المختار.`,
      ], after: [
        `**يخرج ملف PDF من البيانات نفسها.** لا ينسخه أحد. وإذا احتاج زبون إلى ورقة، تُطبع من البطاقة نفسها وبالرقم نفسه.`,
        `اسأل محاسبك عمّا يجب أن تحتويه الوثيقة في حالتك: هذه الصفحة لا تقول ذلك. أما الطريق من عرض السعر إلى الفاتورة ففي [الإدارة التجارية](${L.commerciale}).`,
      ] },
      { heading: 'ما يستطيع الذكاء الاصطناعي أن يفعله هنا', body: [
        `يمكنه أن يساعد في أربعة أعمال صغيرة. ولا يقرر أي منها مكان الموصّل.`,
      ], list: [
        `**اكتشاف صورة ضبابية أو مظلمة،** وطلب صورة أخرى والموصّل لا يزال عند الباب.`,
        `**قراءة ملصق متضرر أو اسم مكتوب باليد،** واقتراح النتيجة. ويؤكدها الموصّل.`,
        `**ترتيب الملاحظات الحرة.** تصبح ثلاثون ملاحظة في الأسبوع بضعة أسباب، يراجعها شخص.`,
        `**التحقق من أن الباب ظاهر في الصورة،** لا العلبة وحدها.`,
      ], after: [
        `**قِس كل عمل من هذه الأعمال على صورك أنت.** خذ مئتي صورة، من أيام ممطرة حقيقية وممرات مظلمة حقيقية، وعُدّ الأخطاء قبل أن تقرر. الطريقة في [قياس عمل الذكاء الاصطناعي](${L.mesure}).`,
        `وضع زر «احتفظ بها رغم ذلك». الآلة التي ترفض صورة صحيحة ثلاث مرات تضيّع الدقيقة. وانظر أيضاً [أنظمة الذكاء الاصطناعي لدينا](${L.ai}).`,
      ] },
      { heading: 'من أين تبدأ: خلافاتك العشرون الأخيرة', body: [
        `لا تبدأ بقائمة وظائف. ابدأ بورقة وساعة هادئة.`,
      ], preOrdered: [
        `**اكتب خلافاتك العشرين الأخيرة،** واحداً في كل سطر.`,
        `**بجانب كل واحد، اكتب السؤال الذي لم يستطع أحد أن يجيب عنه.** من أخذ الطرد؟ أي طرد؟ أي باب؟ في أي ساعة؟`,
        `**عُدّ الأسئلة.** السؤالان الأكثر تكراراً يعطيانك إثباتيك.`,
        `**موصّل واحد متطوع، وأسبوع واحد.** هذان الإثباتان فقط، في تسليمات حقيقية.`,
        `**اجلس معه في النهاية.** أين تردّد؟ وماذا ملأ لاحقاً؟ احذف تلك الخانة.`,
        `**أضف «لم يُسلَّم»،** مع أسبابه.`,
        `**ثم بقية الفريق،** ثم رسالة الزبون، ثم الربط مع برامجك.`,
      ], after: [
        `**إذا أظهرت أسطرك العشرون خصوصاً طلبات حُضّرت خطأً، فتطبيق الموصّل ليس أول ما يُبنى.** انظر إلى المستودع أولاً. هذا خبر جيد، عرفته بورقة واحدة.`,
      ] },
      { heading: 'برنامج إدارة التوصيل والمتجر والمخزون: مفتاح واحد', body: [
        `يجب ألا يرى الموصّل إلا جولة. وخلفها عدة برامج تتبادل المعلومات. وهي تتفاهم إذا استعملت كلها رقم الطلب نفسه.`,
      ], list: [
        `**المتجر الإلكتروني أو الصندوق** ينشئ الطلب ويعطي الرقم.`,
        `**المخزون** يرى المنتجات تخرج عند التحميل، وتعود حين تُرجَع.`,
        `**منسّق الجولات** يضع الطلبات في جولة.`,
        `**تطبيق الموصّل** يرسل النتيجة، بالرقم نفسه.`,
        `**الفوترة** تقرأ الكميات المسلَّمة فعلاً، لا الكميات المتوقعة.`,
      ], after: [
        `**إذا كان لكل أداة رقم مختلف، فسيحتاج الأمر إلى شخص يطابق بينها كل مساء.** اطرح هذا السؤال قبل كل الأسئلة الأخرى.`,
        `وإذا كان جزء من طرودك يمرّ بشركة توصيل، فانظر [واجهات API للتوصيل ووثائقها](${L.api}).`,
      ] },
      { heading: 'ستة أخطاء بنية حسنة', body: [
        `كلها تبدأ من نية حسنة. ومع ذلك يضعف كل واحد منها الإثبات.`,
      ], preOrdered: [
        `**طلب كل شيء عند كل باب.** ستة إثباتات لكيس خبز. يجب أن يتبع الإثبات قيمة الطرد ومخاطره.`,
        `**طلب توقيع دون عرض أي شيء.** يوقّع الشخص شاشة فارغة ولا يعرف ما الذي يؤكده. اعرض أولاً الاسم وعدد الطرود.`,
        `**تصوير الطرد دون الباب.** علبة على بلاط يمكن أن تكون في أي مكان.`,
        `**الضغط على «سُلّم» في الشاحنة الصغيرة، عن الشارع كله.** تصبح الساعات خاطئة، حتى لو وصلت الطرود جيداً. ابحث لماذا دفعت الشاشة إلى ذلك.`,
        `**تتبّع الموصّل بعد الجولة.** تفقد ثقته، ومعها جودة كل ما تبقى.`,
        `**منع أي تصحيح.** الإبهام يخطئ. والتصحيح يضيف سطراً، بساعته وصاحبه. ولا يمحو السطر الأول أبداً.`,
      ], after: [
        `إذا كان أحدها موجوداً عندك، فاحتفظ بالنية وغيّر الطريقة.`,
      ] },
      { heading: 'تطبيق جاهز أم مبني لك: ثلاث حالات بصدق', body: [
        `البناء ليس دائماً الجواب الصحيح. وهكذا تقرر، دون ذكر أي منتج.`,
      ], preOrdered: [
        `**التطبيق الجاهز مناسب.** عنوان واحد، وطرد واحد، وصورة، واسم. طريقتك في التوصيل تشبه طريقة الجميع. جرّبه مع موصّل حقيقي، في وضع الطيران، قبل أن تختار.`,
        `**تطبيق جاهز، مع ربط يُبنى لك.** يؤدي عمله جيداً عند الباب، لكن طلباتك في مكان آخر. فالعمل عندئذ هو الربط بين الاثنين، والرقم المشترك.`,
        `**تطبيق يُبنى لك.** توصّل وتركّب، وتستعيد العبوات، وتسلّم جزءاً من الأسطر، وتعمل بالعربية والفرنسية في مناطق بلا شبكة. يجب أن تتبع الشاشة مهنتك.`,
      ], after: [
        `**في الحالات الثلاث، اسأل كيف تُخرج إثباتاتك.** الإثبات الذي لا يمكن تصديره مُعار لك، وليس محفوظاً عندك.`,
        `وللبناء، انظر [تطبيقات الهاتف](${L.mobile}) و[تطوير البرمجيات](${L.soft}).`,
      ] },
      { heading: 'اثنتا عشرة جملة لدفتر الشروط', body: [
        `جملة «سيدير التطبيق إثباتات التسليم» لا يمكن التحقق منها. أما هذه الجمل فنعم. انسخ ما يخصك.`,
      ], preOrdered: [
        `**يُغلق التسليم العادي بخمس لمسات على الأكثر،** بيد واحدة، ودون كتابة.`,
        `**في وضع الطيران، يُحفظ تسليم كامل،** مع المسح والصورة.`,
        `**تميّز الشاشة بين «محفوظ على هذا الهاتف» و«وصل إلى المكتب».**`,
        `**بعد إعادة تشغيل الهاتف لا يضيع شيء،** ويُستأنف الإرسال.`,
        `**التسليم نفسه إذا أُرسل مرتين يظهر مرة واحدة.**`,
        `**يحمل كل إثبات ساعة الهاتف وساعة الخادم.**`,
        `**حين لا يكون لدى الزبون رمزه، يُقترح إثبات آخر.**`,
        `**«لم يُسلَّم» يطلب سبباً، ويقترح وقتاً جديداً.**`,
        `**لا يُسجَّل الموقع إلا بين «بدء» و«إنهاء»،** وتُظهر ذلك علامة.`,
        `**التصحيح يضيف سطراً،** بصاحبه وساعته.`,
        `**يجد المكتب التسليم بالاسم أو الرقم أو التاريخ.**`,
        `**يمكن تصدير كل الإثباتات،** بصورها وأرقامها.`,
      ], after: [
        `الوثيقة الكاملة في [دفتر شروط التطبيق](${L.cahier}).`,
      ] },
      { heading: 'قبل أن تقول نعم، جرّبه في الخارج', body: [
        `عرض في المكتب، وأنت جالس، وبشبكة جيدة، لا يُظهر تسليماً. اخرج.`,
      ], preOrdered: [
        `**احمل علبة تحت ذراعك،** وأغلق تسليماً باليد الأخرى.`,
        `**فعّل وضع الطيران،** وسلّم ثلاثة طرود، وأطفئ الهاتف، ثم شغّله، ثم أعد إليه الشبكة.`,
        `**اذهب تحت الشمس،** ثم إلى ممر مظلم، والتقط الصورة.`,
        `**أخطئ عمداً،** ثم صحّح.`,
        `**اطلب من المكتب أن يجد أحد الطرود الثلاثة** انطلاقاً من الاسم وحده.`,
      ], after: [
        `طريقة كتابة هذه الاختبارات وتسجيل نتيجتها في [دفتر اختبار القبول](${L.recette}). وادعُ موصّلاً: سيرى في دقيقة ما لم يره الاجتماع.`,
      ] },
      { heading: 'إحدى عشرة كلمة للشخص التقني', body: [
        `جملة لكل كلمة، كي تتابع الاجتماع.`,
      ], list: [
        `**POD، أو proof of delivery.** الاسم الإنجليزي لإثبات التسليم.`,
        `**Offline-first.** تطبيق مبني كي يكتب أولاً على الهاتف، ثم يرسل بعد ذلك.`,
        `**قائمة الانتظار، أو queue.** ما يجب أن يُرسل بعد، بالترتيب.`,
        `**Idempotency.** الرسالة نفسها، إذا استُلمت مرتين، لها أثر واحد.`,
        `**السياج الجغرافي، أو geofence.** دائرة مرسومة حول مكان، ويُعلم الهاتف حين يدخلها أو يخرج منها.`,
        `**خدمة في الواجهة، أو foreground service.** عمل في Android يستمر مع إشعار ظاهر؛ وتذكر Google الملاحة ومشاركة الموقع من استعمالات نوع «location» ([الصفحة](${L.service})).`,
        `**الموقع في الخلفية، أو background location.** الموقع الذي يُستقبل حين لا يكون التطبيق على الشاشة.`,
        `**الطابع الزمني، أو timestamp.** التاريخ والساعة المرتبطان بحدث.`,
        `**الرمز الشريطي، أو barcode.** رقم الطرد مكتوباً للكاميرا. ورمز QR شكل مربع منه.`,
        `**منسّق الجولات، أو dispatcher.** الشخص الذي ينظّم الجولات ويوزّع التوقّفات.`,
        `**وصل التسليم، أو delivery note.** الوثيقة التي تقول ما كان يجب تسليمه، وما سُلّم.`,
      ] },
      { heading: 'أفضل الشركات لإنشاء تطبيق توصيل في الجزائر', body: [
        `هذه الصفحة لا ترتّب أحداً. تنقل قوائمنا ما تنشره كل شركة في صفحاتها، مع تاريخ القراءة. **ولم تتحقق هذه القوائم من إثبات التسليم.** إليك أين تنظر، ثم ماذا تسأل.`,
      ], list: [
        `**تطبيق على الهاتف:** [شركات تطوير تطبيقات الهاتف](${L.mobiles}).`,
        `**تطبيق على كل المنصات:** [شركات تطوير التطبيقات](${L.apps}).`,
        `**برنامج توصيل يُبنى لك:** [تطوير البرمجيات حسب الطلب](${L.sm}).`,
        `**ما هو موجود من قبل:** [تطبيقات التوصيل](${L.applis}).`,
        `**تسليم الطرود إلى غيرك:** [شركات توصيل الطرود](${L.societes}).`,
      ], after: [
        `ثم ستة أسئلة، للجميع، ونحن منهم. **وانظر خصوصاً هل يعرضون عليك شيئاً.**`,
      ], ordered: [
        `**«اقطعوا الشبكة وسلّموني طرداً.»**`,
        `**«كم لمسة للتسليم العادي؟ لنعدّها معاً.»**`,
        `**«ماذا يحدث إذا لم يكن لدى الزبون رمزه؟»**`,
        `**«أروني تسليماً مصحّحاً. أين النسخة الأولى؟»**`,
        `**«متى يُسجَّل الموقع، وكيف يرى الموصّل ذلك؟»**`,
        `**«كيف نسترجع كل إثباتاتنا إذا غيّرنا الأداة؟»**`,
      ] },
      { heading: 'Symloop وجملك الاثنتا عشرة', body: [
        `Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. تبني برمجيات حسب الطلب، وتطبيقات iOS وAndroid، ومنصات ويب، وخدمات SaaS، وأنظمة ذكاء اصطناعي، منها ذكاء اصطناعي خاص على خوادم الزبون أو في أوروبا.`,
        `**في هذا الموضوع، يعني ذلك شيئين متلازمين:** التطبيق في يد الموصّل، وشاشة الويب في المكتب. وأربع نقاط يجب معرفتها.`,
      ], list: [
        `**نطاق عمل مكتوب قبل البدء.** يمكن أن تدخل فيه جملك الاثنتا عشرة، مع طريقة التحقق منها.`,
        `**عرض للعمل كل أسبوعين.** يمكن أن يتم مع موصّل وعلبة ووضع الطيران.`,
        `**الشيفرة والحسابات باسم الزبون.** وإذا أردت قاعدة أخرى، فاطلب كتابتها في نطاق العمل.`,
        `**تقييم 5.0 على Clutch،** يُقرأ في مصدره.`,
      ], after: [
        `أحضر خلافاتك العشرين إلى أول لقاء، دون الأسماء. انظر [تطوير البرمجيات](${L.soft}) و[تطبيقات الهاتف](${L.mobile})، ثم [راسلنا](${L.contact}).`,
      ] },
      { heading: 'اثنا عشر سؤالاً عن تطبيق الموصّل', faq: [
        { q: 'أي تطبيق لموصّل مستقل؟', a: `ابدأ بهاتفك: الخريطة للطريق، والكاميرا للإثبات، وجدول مشترك بالأعمدة العشرة المذكورة أعلاه. وابحث عن تطبيق مخصص حين تكونون عدة موصّلين، أو حين تطلب منك المتاجر الإثبات بانتظام.` },
        { q: 'ما هو إثبات التسليم؟', a: `هو الأثر الذي يؤخذ لحظة التسليم عمّا أُعطي، ولمن، وأين، ومتى، وفي أي حالة. وهو موجّه إلى شخص لم يكن حاضراً، وقد يقرؤه بعد أشهر.` },
        { q: 'ماذا نضع في إثبات التسليم؟', a: `رقم الطلب، والطرود الممسوحة، ومن استلم، والساعة، والمكان، والحالة، ثم صورة أو رمزاً أو توقيعاً. يملأ المكتب والهاتف كل شيء تقريباً. ويختار الموصّل شيئين أو ثلاثة.` },
        { q: 'هل تكفي صورة؟', a: `تجيب عن سؤالين: أين، وفي أي حالة. ولا تقول من أخذ الطرد. أضف اسماً، أو على الأقل «الزبون» أو «جار» أو «حارس». صوّر الطرد مع الباب، دون وجه ودون بطاقة هوية.` },
        { q: 'هل للتوقيع بالإصبع قيمة؟', a: `اسأل محامياً عن قيمته القانونية. أما عملياً، فالتوقيع وحده يقول القليل: في مثالنا المركّب، يجيب عن خلاف واحد من أصل 24. وإذا رُبط باسم وساعة وعدد الطرود المعروض قبل التوقيع، صار أوضح.` },
        { q: 'هل يعمل التطبيق دون شبكة؟', a: `يجب أن يعمل، إذا بُني لذلك. يكتب أولاً على الهاتف، ثم يرسل حين تعود الشبكة. للتحقق، فعّل وضع الطيران وسلّم طرداً. يجب أن تقول الشاشة «محفوظ على هذا الهاتف»، لا «وصل إلى المكتب».` },
        { q: 'هل يمكن تتبّع الموصّل مباشرة؟', a: `تقنياً نعم، أثناء الجولة. اسأل نفسك أولاً عن الغرض. لإثبات المرور، يكفي موقع عند كل توقّف. ويجب أن يعرف الموصّل ذلك، وأن يرى علامة على الشاشة، وألا يُسجَّل شيء بعد «إنهاء». أما القواعد، فاسأل عنها محامياً.` },
        { q: 'وماذا لو كان هاتف الموصّل قديماً؟', a: `جرّب عليه أولاً. ما يجب النظر إليه هو الكاميرا، والذاكرة المتاحة، والبطارية في آخر النهار، وسرعة فتح التطبيق. وإذا فُتحت شاشة المسح بسرعة على أقدم جهاز في الفريق، فستكون مناسبة على الأجهزة الأخرى.` },
        { q: 'هل نبدأ بنظام Android أم iPhone؟', a: `انظر إلى هواتف فريقك وعُدّها. وإذا كانت المؤسسة توفّر الأجهزة، فنظام واحد يبسّط كل شيء. أما الموقع في الخلفية فلا يتبع القواعد نفسها في النظامين: أخبر الفريق الذي يبني التطبيق منذ البداية.` },
        { q: 'هل يمكن ربط التطبيق ببرنامجنا أو متجرنا؟', a: `نعم، إذا كان برنامجك يسمح بقراءة الطلبات واستقبال نتيجة. كل شيء يقوم على رقم طلب واحد، هو نفسه في كل مكان. اسأل من يدير برنامجك كيف يشارك بياناته، وجرّب بعشرة طلبات.` },
        { q: 'كيف نبدأ؟', a: `اكتب خلافاتك العشرين الأخيرة، والسؤال الذي بقي دون جواب في كل واحد. واختر الإثباتين اللذين يجيبان عن أكثرها. جرّبهما مع موصّل واحد مدة أسبوع، واحذف ما يعيق، ثم وسّع.` },
        { q: 'كم يستغرق بناؤه؟', a: `لا نعطي مدة دون معرفة حالاتك. لكن ترتيب المراحل واضح: التسليم العادي دون شبكة، ثم «لم يُسلَّم»، ثم صفحة المكتب، ثم رسالة الزبون، ثم الربط مع برامجك. اطلب تقديراً لكل مرحلة.` },
      ] },
    ],
    pullQuotes: [
      { after: 3, text: 'الإثبات المكتوب في المساء ذكرى، وبجانبها ساعة دقيقة.' },
      { after: 13, text: 'الشبكة يمكن أن تنتظر، أما الباب فلا.' },
      { after: 21, text: 'يعود إلى بيته بجولة مغلقة، لا بسؤال معلّق.' },
    ],
    cta: { eyebrow: 'يد واحدة حرة، ودقيقة واحدة', title: 'في المرة الأخيرة، أي سؤال لم يستطع أحد أن يجيب عنه؟', body: 'احكِ لنا خلافاً واحداً، دون أي اسم: ما قاله الزبون، وما الذي كان ناقصاً كي يُجاب. Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. نطاق عمل مكتوب قبل البدء، وعرض للعمل كل أسبوعين، والشيفرة والحسابات باسمك.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: '/blog/application-suivi-colis-algerie-2027-numero-de-suivi-plusieurs-transporteurs-alerte-colis-bloque/', kind: '2027', name: 'تطبيق تتبع الشحنات: الخطوة التالية وموعدها' },
      { href: L.plateforme, kind: 'شركة توصيل', name: 'المنصة الكاملة: الموصّلون والدفعات والمرتجعات' },
      { href: L.tournees, kind: 'الجولات', name: 'الشاحنة تمرّ مرتين في الحي نفسه' },
      { href: '/distance-entre-wilayas-algerie-tableau-km-route-vol-d-oiseau-excel-pdf-json/', kind: 'قائمة', name: 'المسافة بين ولايات الجزائر: جدول بالكيلومتر' },
      { href: L.adresses, kind: 'العناوين', name: 'التوصيل بلا رقم شارع: النقطة والعلامة الدالة' },
      { href: L.horsligne, kind: 'دون شبكة', name: 'تطبيق دون اتصال والمزامنة' },
      { href: L.photos, kind: 'الصور', name: 'صور يُعتدّ بها' },
      { href: L.recette, kind: 'التحقق', name: 'دفتر اختبار القبول: مثال مملوء' },
    ] },
  },
};

const KEYWORDS = "application pour livreur, preuve de livraison, application chauffeur livreur, application de livraison, logiciel de livraison, bon de livraison électronique, application pour livreur indépendant, livraison hors ligne, delivery driver app, proof of delivery, proof of delivery app, electronic delivery note, offline delivery app, تطبيق توصيل, تطبيق توصيل للموصّلين, إثبات التسليم, وصل التسليم الإلكتروني, برنامج إدارة التوصيل";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}

export async function getStaticProps({ locale }) {
  return { props: { ...(await serverSideTranslations(locale, ['common'])) } };
}
