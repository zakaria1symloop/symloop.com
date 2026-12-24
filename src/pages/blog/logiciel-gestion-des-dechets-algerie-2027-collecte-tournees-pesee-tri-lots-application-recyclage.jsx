import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/logiciel-gestion-des-dechets-algerie-2027-collecte-tournees-pesee-tri-lots-application-recyclage.mjs';

const SLUG = 'logiciel-gestion-des-dechets-algerie-2027-collecte-tournees-pesee-tri-lots-application-recyclage';
const FIGURES = ['balle', 'humidite', 'bilan', 'preuves', 'ecrans'];
const DATE = '2026-12-24';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  surMesure: '/developpement-logiciel-sur-mesure-algerie/',
  info: '/entreprises-informatiques-algerie/',
  mobiles: '/entreprises-developpement-application-mobile-algerie/',
  gps: '/suivi-gps-vehicules-algerie/',
  stockList: '/logiciels-gestion-de-stock-algerie/',
  autoList: '/automatisme-industriel-algerie/',
  tournees: '/blog/le-camion-repasse-deux-fois-dans-le-meme-quartier-tournees-de-livraison-application-algerie-2027-zones-charge-ordre-des-arrets-replanification/',
  parc: '/blog/logiciel-gestion-parc-automobile-algerie-2027-fiche-vehicule-echeances-affectations-entretien/',
  hse: '/blog/logiciel-hse-algerie-2027-application-qhse-risques-rondes-presqu-accidents-epi-plan-d-actions/',
  agro: '/blog/logiciel-agroalimentaire-algerie-2027-tracabilite-des-lots-de-la-matiere-a-la-palette-rappel-rendement-controles-qualite-dlc-erp-production/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  plateforme: '/blog/comment-creer-une-plateforme-de-mise-en-relation-algerie-2027-application-artisans-services-a-domicile-densite-verification-paiement-especes/',
  creerApp: '/blog/creer-une-application-mobile-en-algerie-2027-sept-decisions-avant-janvier/',
  api: '/blog/integrer-logiciel-existant-api-algerie-2027-comptabilite-erp-caisse-webhooks-exports-sans-api/',
  roles: '/blog/roles-droits-journal-d-audit-application-algerie-2027-qui-voit-quoi-qui-modifie-quoi-qui-a-change-ce-prix-acces-par-agence-approbations/',
  photos: '/blog/photos-qui-font-foi-application-algerie-2027-capture-compression-envoi-reprenable-stockage-objet-empreinte-horodatage-acces-signe/',
  adresse: '/blog/livrer-sans-adresse-algerie-2027-point-gps-repere-zones-de-livraison-geocodage-confirmation-whatsapp-ce-qu-on-construit/',
  notif: '/blog/notifications-application-algerie-2027-push-sms-whatsapp-boite-in-app-quel-canal-pour-quel-message-pourquoi-elles-n-arrivent-pas-cout-par-envoi/',
  imprimer: '/blog/imprimer-factures-tickets-etiquettes-depuis-votre-application-algerie-2027-pdf-bilingue-imprimante-thermique-numerotation/',
  fidelite: '/blog/programme-de-fidelite-algerie-2027-cafe-fast-food-chaine-application-points-caisse-relance/',
  lireIa: '/blog/lire-factures-bons-de-commande-pieces-par-ia-algerie-2027-photo-en-champs-verifies-schema-controles-validation-humaine-erp/',
  aoLogiciel: '/blog/appel-d-offres-developpement-logiciel-algerie-2027-cahier-des-charges-technique-organisme-public/',
  excel: '/blog/transformer-un-fichier-excel-en-application-algerie-2027-couleurs-formules-macros-web-android/',
  // official pages, read on 24 December 2026
  rice: 'https://www.ricelake.com/media/n15aotjp/m_119201_480_tech_enus_revp.pdf',
  oiml: 'https://www.oiml.org/en/files/pdf_r/r076-1-e06.pdf',
  gs1: 'https://ref.gs1.org/guidelines/logistic-label/',
  serial: 'https://developer.mozilla.org/en-US/docs/Web/API/Web_Serial_API',
  aNfc: 'https://developer.android.com/develop/connectivity/nfc',
  aOff: 'https://developer.android.com/topic/architecture/data-layer/offline-first',
  aMl: 'https://developers.google.com/ml-kit/vision/barcode-scanning',
};

const CONTENT = {
  fr: {
    kind: 'Gestion des déchets · Collecte, pesée, tri, balles, bilan du soir, application recyclage · Algérie · 2027',
    title: 'Logiciel de gestion des déchets en Algérie (2027) : collecte, pesée, tri, balles et application recyclage, pour que chaque kilo ait un nom',
    dek: 'Un logiciel de gestion des déchets ne sert pas à faire de jolis graphiques verts. Il sert à répondre le soir, quand la somme ne tombe pas juste : ce qui est entré, ce qui est sorti, ce qui reste dans la cour, et où est passé le reste. Voici comment on le construit, de la pesée du camion à l’application ouverte par un foyer.',
    publishedAt: 'Décembre 2026', readTime: '23 min de lecture', author: 'Symloop', about: ['Logiciel de gestion des déchets', 'Application recyclage', 'Logiciel collecte des déchets', 'Logiciel pont-bascule', 'Tri et mise en balles', 'Traçabilité des lots', 'Application recyclage bouteille plastique', 'Valorisation des déchets', 'Gestion des déchets en Algérie'],
    intro: [
      `**Un logiciel de gestion des déchets a un seul vrai travail : dire, chaque soir, où est passé chaque kilo.** Le reste, les cartes, les écrans, l’application recyclage, vient se poser dessus. Si le poids est faux au départ, tout ce qui suit sera faux avec élégance.`,
      `Vous êtes peut-être le patron d’une société qui collecte ou recycle du carton, du plastique, de l’aluminium. Ou bien vous voulez lancer une application pour que les gens donnent leurs bouteilles au lieu de les jeter. Ou encore vous dirigez un site, et l’on vous demande où partent les déchets de l’usine. Ces trois personnes ont besoin de la même chose, vue de trois endroits.`,
      `**Ce que cette page ne fait pas.** Elle ne donne ni prix, ni délai, ni statistique, ni conseil juridique, et elle ne classe aucun produit. La société, ses clients et tous ses nombres sont un exemple construit. Quand nous disons comment fonctionne une balance, une étiquette ou un téléphone, nous renvoyons à la page officielle, lue en décembre 2026.`,
    ],
    sections: [
      { heading: 'Dix-neuf heures, et la somme ne tombe pas juste', body: [
        `Voici une scène construite pour l’exemple. Une société ramasse du carton, des bouteilles en plastique PET et des canettes chez des commerçants. Elle trie, elle presse en balles, elle vend les balles à des usines. Un pont-bascule à l’entrée, une balance au sol près de la presse, un cahier, un tableur.`,
        `Un soir, le gérant additionne. Il y avait 1 200 kg dans la cour ce matin. Il en est entré 5 700 dans la journée. Il devrait donc retrouver 6 900 kg quelque part. Un camion est parti avec 2 800 kg. Dans la cour, on compte 3 900 kg. Un carton mouillé a perdu 30 kg en séchant. Cela fait 6 730. **Il manque 170 kg.**`,
        `Chacun a son explication. « C’est l’eau dans le carton. » « C’est le refus, on ne l’a pas pesé. » « La balance est vieille. » Quelqu’un propose d’écrire 170 dans la case « pertes » et de rentrer dîner. Après tout, 170 sur 6 900, ce n’est pas grand-chose.`,
        `Gardez ce nombre en tête. Derrière ces 170 kg, il n’y a pas une petite erreur. Il y a **trois erreurs, toutes plus grosses que lui, qui se cachent l’une derrière l’autre**. Nous les ouvrirons plus bas. Personne n’a volé, personne n’a menti. Simplement, aucun de ces kilos n’avait de nom.`,
      ] },
      { heading: 'Ce que tient un système de gestion des déchets', body: [
        `Oubliez l’écran une minute. Un système de gestion des déchets est une égalité, vérifiée tous les jours : **ce qui était là + ce qui est entré = ce qui est sorti + ce qui reste + le refus + la perte expliquée.** S’il y a un écart, on le montre. On ne le corrige jamais à la main sans écrire un nom à côté.`,
        `Pour que cette égalité tienne debout, le logiciel garde sept sortes de choses.`,
      ], list: [
        `**Les points de collecte :** un commerce, un atelier, une résidence, avec une adresse que l’on retrouve et la personne à appeler.`,
        `**Les matières :** carton, PET clair, PET coloré, aluminium, film plastique, refus. Votre liste, pas la nôtre.`,
        `**Les pesées :** un poids, une heure, une balance, une personne, un camion. C’est la pièce la plus précieuse.`,
        `**Les lots et les balles :** ce qui est entré ensemble, puis ce qui a été pressé ensemble.`,
        `**Les véhicules,** surtout leur poids à vide. Le reste de leur vie est dans [la gestion du parc automobile](${L.parc}).`,
        `**Les clients et les fournisseurs,** avec la règle convenue avec chacun.`,
        `**Les documents :** bons, photos, papiers de transport, rangés avec le kilo qu’ils concernent.`,
      ], after: [
        `Une plateforme de valorisation des déchets, une application de tri, un portail pour les usines : ce sont des fenêtres sur ces sept choses. **On peut ajouter des fenêtres plus tard. On ne peut pas ajouter la vérité plus tard.**`,
      ] },
      { heading: 'Un bac est plein : la demande de collecte', body: [
        `Au début, tout passe par le téléphone du patron. « Passez quand vous pouvez, c’est plein. » Cela marche avec quinze commerçants. À cent, il oublie. Un logiciel de collecte des déchets commence donc par une demande qui ne se perd pas.`,
      ], preOrdered: [
        `**Quelqu’un signale.** Le commerçant appuie sur un bouton, ou appelle et quelqu’un saisit pour lui. Les deux arrivent au même endroit. N’obligez personne à installer quoi que ce soit.`,
        `**Une photo.** Elle dit plus que « c’est plein ». On voit si c’est du carton plié ou des caisses entières, et s’il faut le petit camion ou le grand.`,
        `**Le conteneur se présente.** Un QR collé dessus porte son numéro. Le téléphone le lit, et l’on sait lequel, chez qui, vidé quand.`,
        `**Une réponse.** « Jeudi matin. » Sans elle, le commerçant appelle trois fois, puis donne son carton à un autre.`,
      ], after: [
        `**Un QR ou une puce NFC ?** Le QR s’imprime chez vous et se lit de loin. Il vieillit mal au soleil et sous la graisse. La puce résiste mieux, mais il faut presque la toucher : Android parle d’une distance [d’environ 4 cm ou moins](${L.aNfc}). Pour commencer, prenez le QR, avec le numéro écrit en gros dessous. Le jour où l’étiquette est déchirée, on tape le numéro.`,
        `**Tournée fixe ou passage à la demande ?** Souvent les deux. Les gros points ont leur jour. Les petits appellent, et l’on glisse leur arrêt dans la tournée qui passe à côté. L’ordre des arrêts est un sujet à lui seul : il est traité dans [le camion qui repasse deux fois dans le même quartier](${L.tournees}). Et si l’adresse est « derrière la mosquée, portail bleu », voyez [livrer sans adresse](${L.adresse}).`,
      ] },
      { heading: 'Le téléphone du chauffeur, là où il n’y a pas de réseau', body: [
        `Le chauffeur est dans un sous-sol, ou dans une zone d’activité où le réseau disparaît. Il a des gants. Il est mal garé. Voilà la vraie fiche technique de son application.`,
      ], list: [
        `**Trois gestes par arrêt :** lire le QR, prendre une photo, dire « chargé », « absent » ou « refusé ». Rien à écrire.`,
        `**De gros boutons,** lisibles au soleil, en français ou en arabe.`,
        `**Tout marche sans réseau.** Le téléphone enregistre d’abord chez lui, puis envoie quand il peut. C’est la méthode que Google recommande quand les données sont importantes : [écrire en local, puis mettre l’envoi en file d’attente](${L.aOff}). Même la lecture du code peut se faire [entièrement sur l’appareil](${L.aMl}).`,
        `**L’heure du geste, pas l’heure de l’envoi.** Un chargement fait à 9 h et envoyé à 14 h s’est passé à 9 h.`,
        `**Jamais deux fois.** Si l’envoi repart parce que la réponse s’est perdue, le bac n’est pas vidé deux fois dans vos chiffres.`,
      ], after: [
        `Demandez à le voir. Mettez le téléphone en mode avion, faites cinq arrêts, éteignez-le, rallumez-le, puis rendez-lui le réseau. **Cinq arrêts doivent arriver. Pas quatre, pas six.** La mécanique est expliquée dans [l’application hors ligne](${L.horsligne}).`,
      ] },
      { heading: 'La pesée : brut, tare, net, et un nom', body: [
        `Un camion chargé monte sur le pont : c’est le **brut**. Le même camion vide, c’est la **tare**. La différence, c’est le **net**, vos kilos. Trois mots, une soustraction. Et pourtant, beaucoup d’écarts naissent ici.`,
        `Dans l’exemple, une camionnette pèse 4 130 kg chargée. La fiche dit qu’elle pèse 2 800 kg à vide. Net : 4 130 − 2 800 = 1 330 kg. Mais le mois dernier, on lui a posé des ridelles en acier. À vide, elle pèse maintenant 2 950 kg. Le vrai net est 4 130 − 2 950 = 1 180 kg. **À chaque passage, 150 kg de carton entrent dans le tableur et jamais dans la cour.** Elle est passée deux fois : 2 × 150 = 300.`,
        `Une tare enregistrée une fois pour toutes a un nom chez les spécialistes : une tare prédéterminée. L’organisation internationale de métrologie légale la décrit comme une valeur saisie [pour être appliquée à d’autres pesées, sans refaire la tare à chaque fois](${L.oiml}). C’est pratique. C’est aussi une photo ancienne que l’on continue de croire.`,
      ], list: [
        `**La tare a une date.** Passé le nombre de jours que vous fixez, le logiciel demande une pesée à vide.`,
        `**La pesée a une personne, un camion et une balance.** « 1 180 kg » tout seul ne prouve rien.`,
        `**L’afficheur est photographié,** même quand la balance est reliée. C’est votre témoin.`,
        `**On ne modifie pas une pesée.** On l’annule avec une raison, et l’on en fait une autre. L’ancienne reste visible. Voyez [rôles, droits et journal d’audit](${L.roles}).`,
      ] },
      { heading: 'Logiciel pont-bascule : relier la balance, ou faire sans', body: [
        `Un pont-bascule ou une balance au sol a presque toujours un boîtier avec des chiffres : l’indicateur. Beaucoup savent envoyer le poids par un câble série, parfois par le réseau. Le manuel d’un indicateur Rice Lake, par exemple, montre un message qui contient [le poids, l’unité, brut ou net, et un état : valide, en mouvement ou invalide](${L.rice}).`,
        `**Cet état vaut de l’or.** Un camion qui bouge encore donne un poids qui bouge aussi. Le logiciel doit attendre « stable » avant d’enregistrer. Voici ce qu’il faut demander au fournisseur de votre balance, mot pour mot.`,
      ], preOrdered: [
        `**« L’indicateur a-t-il une sortie de données ? Série ou réseau ? »** Et la prise est-elle libre, ou déjà prise par l’imprimante ?`,
        `**« Pouvez-vous m’envoyer le manuel, avec le format du message ? »** Sans lui, on devine. Avec lui, on programme.`,
        `**« Le message dit-il si le poids est stable, et si c’est un brut ou un net ? »**`,
        `**« Envoie-t-il en continu, ou seulement quand on appuie ? »** Les deux conviennent, mais ce n’est pas le même travail.`,
        `**« Qui a le droit d’ouvrir le boîtier et de changer les réglages ? »** Un logiciel lit la balance. Il ne la règle pas, et il ne remplace pas son contrôle.`,
      ], after: [
        `Entre le câble et le logiciel, il y a en général un petit programme installé sur l’ordinateur du pont. Certains navigateurs savent aussi lire un port série directement, mais [pas tous](${L.serial}). Faites vérifier ce point avant de choisir l’ordinateur.`,
        `**Et si la balance n’envoie rien ?** Ne la changez pas tout de suite. La personne tape le poids, le téléphone photographie l’afficheur, et une deuxième personne, plus tard, retape le poids d’après la photo sans voir le premier. Deux saisies identiques : c’est bon. Deux saisies différentes : on regarde. C’est plus lent, et très honnête. La façon de garder ces images sans doute possible est dans [les photos qui font foi](${L.photos}).`,
        `Et pour relier d’autres logiciels déjà en place, comme la comptabilité, voyez [intégrer un logiciel existant](${L.api}).`,
      ] },
      { heading: 'Le tri : un lot entre, plusieurs matières sortent', body: [
        `Ce qui arrive n’est jamais pur. Dans l’exemple, le lot L-32 vient d’une cafétéria : 152 kg de sacs mélangés. Au tri, on en sort 90 kg de bouteilles PET, 50 kg de canettes et 12 kg de refus : gobelets sales, serviettes, un parapluie. 90 + 50 + 12 = 152. Le lot est fermé.`,
        `**Le refus est une matière comme les autres.** Il a une benne, une balance et une ligne. Beaucoup de cours ne le pèsent pas, parce qu’il ne se vend pas. C’est pourtant lui qui explique souvent des kilos « disparus ». Et il vous apprend quelque chose : si les sacs d’un même point donnent toujours beaucoup de refus, une affiche au-dessus du bac peut faire plus qu’une machine.`,
        `**Faut-il peser chaque lot après le tri ?** Pas forcément. Trois niveaux existent, et l’on peut passer de l’un à l’autre.`,
      ], list: [
        `**Lot par lot.** Précis et lent. À garder pour les gros apports, ou quand on paie selon la qualité.`,
        `**Par tournée.** On trie ensemble tout ce qu’un camion a ramené. On connaît le refus de la tournée, pas celui de chaque commerce.`,
        `**Par journée.** On pèse les bacs triés le soir. Suffisant pour le bilan, insuffisant pour parler à un fournisseur.`,
      ], after: [
        `Le logiciel doit savoir lequel de ces niveaux a été utilisé, et le dire. **Un chiffre précis qui repose sur une estimation est pire qu’une estimation.** Le même raisonnement, avec des lots alimentaires, est détaillé dans [le logiciel agroalimentaire](${L.agro}).`,
      ] },
      { heading: 'La balle : un numéro qui raconte son histoire', body: [
        `La presse avale un tas et rend un cube serré par des sangles. À ce moment, dix commerces deviennent un seul objet. Si l’on ne fait rien, leur histoire s’arrête là. Alors on colle une étiquette.`,
      ], list: [
        `**Un numéro,** écrit en gros et en code à lire.`,
        `**La matière et le poids,** pesé après le pressage. Pas estimé.`,
        `**La place dans la cour :** allée B, rangée 3. Sinon, on la cherche.`,
        `**Les lots qui étaient dans la presse.** C’est la ligne que tout le monde oublie.`,
      ], visual: 'balle', after: [
        `**Choisissez une balle, et suivez les fils.** Dans l’exemple construit, B-118 pèse 400 kg et vient de trois lots : 180 + 140 + 80 = 400. Si l’usine la conteste, vous relisez 3 pesées sur 8. B-126 pèse aussi 400 kg, mais 280 viennent d’un seul endroit. Si elle est mouillée, vous savez à qui parler en premier.`,
        `**Une limite à dire franchement.** Une presse mélange. Si trois lots y tombent en même temps, personne ne peut jurer que 180 kg exactement viennent du premier. Le logiciel sait quels lots étaient là, et répartit d’après leurs pesées. C’est une réponse sérieuse. Ce n’est pas un test d’ADN.`,
        `**Quel numéro écrire ?** Pour vos propres besoins, le vôtre suffit. Si vos clients scannent les palettes de tous leurs fournisseurs, il existe un code mondial pour les unités de transport, le SSCC. GS1 en fait [le seul élément obligatoire de son étiquette logistique](${L.gs1}). Demandez à votre client avant d’en décider. Pour l’imprimante, l’encre et la taille, voyez [imprimer des étiquettes depuis votre application](${L.imprimer}).`,
      ] },
      { heading: 'L’eau dans le carton : une règle écrite, pas une dispute au portail', body: [
        `Il a plu. Un fournisseur arrive avec 900 kg de carton lourd et mou. Votre employé passe la main dessus et dit : « Je te compte 750. » L’autre crie. La fois suivante, un autre employé aurait dit 850. **Le problème n’est pas l’eau. C’est qu’il n’y a pas de règle.**`,
        `Une règle simple tient en une phrase : le carton sec ne change pas, seule l’eau change. On mesure l’humidité, puis on ramène le lot à une référence choisie d’avance avec le fournisseur. La formule :`,
        `**Poids retenu = poids pesé × (100 − humidité mesurée) ÷ (100 − humidité de référence).**`,
        `Essayez avec le lot de 900 kg. La référence, ici, est de 10 %. Elle est inventée pour l’exemple : la vôtre se négocie.`,
      ], visual: 'humidite', after: [
        `À 19 % d’humidité, le lot contient 729 kg de carton sec. Le poids retenu est 900 × (100 − 19) ÷ (100 − 10) = 810 kg. Différence : 900 − 810 = 90 kg. Tout le monde peut refaire le calcul sur son téléphone. C’est pour cela que la dispute s’arrête.`,
        `Regardez aussi sous la référence. À 5 %, la formule donne 950 kg, soit 50 de plus. Votre accord joue-t-il dans les deux sens ? Écrivez-le. Un fournisseur accepte mieux une règle qui peut aussi lui donner raison.`,
        `**Et voici le piège que les tableurs ne voient pas.** Il y a maintenant deux poids, pour deux usages. Le compte du fournisseur dit 810. La cour, elle, a reçu 900 kg, bien réels, qui occupent de la place et montent sur la balance. **Le bilan du soir travaille toujours avec les kilos réels.** Si vous y mettez 810, vous fabriquez un écart de 90 kg tout seul.`,
        `Le lendemain, ce même lot, étalé sous l’auvent, est repesé avant la presse : 870 kg. Il a perdu 900 − 870 = 30 kg d’eau. Voilà une perte expliquée : deux pesées, une heure, un nom.`,
      ] },
      { heading: 'La vente : la balance du client contre la vôtre', body: [
        `Le camion part avec sept balles de 400 kg. 7 × 400 = 2 800. À l’usine, leur pont affiche 2 784. Qui a raison ?`,
      ], preOrdered: [
        `**On charge balle par balle.** Chaque étiquette est lue au moment où la balle monte. Une balle d’une autre commande sonne tout de suite, et pas à l’arrivée.`,
        `**Le bon de sortie se remplit seul :** sept numéros, un total, un camion, une heure.`,
        `**Le poids du client est noté à côté du vôtre.** Pas à la place. 2 800 − 2 784 = 16 kg.`,
        `**L’écart a une raison dans une courte liste :** balance, humidité, refus, casse, inconnu.`,
        `**Un seuil décide de la suite.** En dessous, on classe. Au-dessus, quelqu’un appelle.`,
      ], after: [
        `Un écart de 16 kg ne dit rien. **Vingt écarts dans le même sens disent beaucoup.** Si vos poids sont toujours un peu au-dessus de ceux de trois clients différents, c’est votre balance qu’il faut faire contrôler. Si un seul client trouve toujours moins, c’est une conversation à avoir, avec des chiffres.`,
      ] },
      { heading: 'Le bilan du soir : ouvrir les 170 kg', body: [
        `Revenons à la scène du début. Il manque 170 kg. Le logiciel ne connaît pas la réponse. Il fait mieux : il montre les lignes qui ne ressemblent pas aux autres jours.`,
        `**Choisissez ce qui est arrivé, et regardez le plateau.**`,
      ], visual: 'bilan', after: [
        `Dans cette journée construite, trois choses se sont produites. La benne à refus est partie sans être pesée : il manque 270 kg. La camionnette aux ridelles est passée deux fois avec son ancienne tare : il manque 300 kg qui n’ont jamais existé. Et une balle déplacée d’une allée à l’autre a été comptée deux fois : 400 kg de trop. **270 + 300 − 400 = 170.**`,
        `Si le gérant avait écrit « pertes : 170 », il aurait fermé la porte sur trois problèmes qui reviendront demain. Chaque cause laisse pourtant une trace qui lui ressemble.`,
      ], ordered: [
        `**Une ligne à zéro,** un jour où elle ne devrait pas l’être : le refus.`,
        `**Un écart qui se divise bien par le nombre de passages d’un camion :** la tare.`,
        `**Trop de kilos, et juste le poids d’une balle :** un double comptage.`,
        `**Un trou de la taille d’un chargement :** une sortie jamais écrite. Dans l’exemple, 2 800 kg.`,
        `**Un petit écart chaque jour, toujours dans le même sens :** une balance, ou une habitude.`,
        `**Pas d’écart du tout, jamais ?** Méfiez-vous. Une vraie balance arrondit, une vraie cour perd de la poussière. Fixez une tolérance, écrivez-la, et cherchez qui « corrige ».`,
      ] },
      { heading: 'Preuve ou mémoire : le voyage d’un kilo', body: [
        `Prenez un kilo de carton et demandez où il est passé. Il a six étapes. Pour chacune, soit vous avez une trace, soit quelqu’un « s’en souvient ». La mémoire est honnête le matin. Le soir, elle arrange un peu.`,
        `**Cochez ce qui marche chez vous aujourd’hui, pour de vrai.**`,
      ], visual: 'preuves', after: [
        `Avec un téléphone qui marche sans réseau et une photo de l’afficheur, 2 étapes sur 6 sont prouvées. C’est un bon début, et cela ne demande aucun matériel de cour. L’étiquette de balle en ajoute 2 d’un coup, car le chargement se lit avec le même téléphone. Le QR ajoute l’enlèvement. Le poids de l’usine ferme la chaîne.`,
        `**Remarquez la balance reliée.** Si vous avez déjà la photo, elle n’ajoute aucune étape prouvée. Elle ajoute de la vitesse, et moins de fautes de frappe. C’est utile, mais ce n’est pas toujours par là qu’il faut commencer.`,
      ] },
      { heading: 'Le prix du jour, gardé avec la pesée', body: [
        `Les prix des matières bougent. Vous achetez le carton à un tarif, le PET clair à un autre, et un gros fournisseur a le sien. Nous ne donnons aucun prix ici. Voici seulement ce que le logiciel doit retenir.`,
      ], list: [
        `**Une liste par matière, avec une date de début.** On n’efface pas l’ancienne, on en ouvre une nouvelle.`,
        `**La pesée emporte le prix de son jour.** Si le tarif change demain, le bon d’hier ne bouge pas.`,
        `**Une qualité, un prix.** Carton propre, carton mouillé, mélange : trois lignes, décidées d’avance.`,
        `**Qui peut changer un tarif ?** Une ou deux personnes, et leur nom reste écrit.`,
      ], after: [
        `Le fournisseur reçoit un relevé lisible : dates, matières, poids pesé, poids retenu, tarif du jour. **S’il peut le comprendre sans vous appeler, vous avez gagné un fournisseur.**`,
      ] },
      { heading: 'L’application recyclage : ce dont elle a vraiment besoin', body: [
        `Beaucoup de gens cherchent « application recyclage » avec une belle idée en tête : une carte, des points verts, un compteur de bouteilles sauvées. L’idée est bonne. Mais une application de tri ou de collecte des déchets ne vit pas grâce à sa carte. Elle vit si trois choses sont vraies.`,
      ], preOrdered: [
        `**Quelqu’un vient.** Un foyer remplit un sac, appuie, et attend. Si personne ne passe le jour dit, il ne recommencera pas. Le premier écran à construire est donc celui du collecteur.`,
        `**La règle est claire.** Qu’est-ce que l’on prend ? Une photo d’un sac accepté et d’un sac refusé vaut dix lignes. Bouchon ou sans bouchon, rincé ou non : décidez, et dites-le.`,
        `**Il y a une raison de revenir.** Un geste simple, un passage régulier, le poids de son sac affiché, une petite récompense. Une seule bonne raison suffit.`,
      ], after: [
        `**Lancez un quartier, pas une ville.** Une application recyclage en Algérie qui couvre « toutes les wilayas » le premier jour couvre surtout des rues vides. Dix immeubles proches remplissent un camion. Dix foyers dans dix communes remplissent un réservoir de carburant. Choisissez un quartier, un jour, deux matières. Quand le camion rentre plein trois fois de suite, ouvrez le quartier voisin.`,
        `C’est la même difficulté que dans toute mise en relation : il faut de la densité avant de la taille. Elle est racontée dans [créer une plateforme de mise en relation](${L.plateforme}). Et les décisions de départ, iPhone, Android ou simple page web, sont dans [créer une application mobile](${L.creerApp}). Pour un essai avec un seul quartier, une page web et un numéro à appeler peuvent suffire.`,
      ] },
      { heading: 'Application recyclage de bouteilles plastique : les points, sans promesse', body: [
        `« Combien vaut ma bouteille ? » C’est la première question des utilisateurs. Et c’est là que beaucoup de projets promettent trop. Une bouteille vide est très légère. Son transport ne l’est pas.`,
      ], list: [
        `**Récompensez ce qui vous aide.** Un sac plein, bien trié, le jour du passage, vaut mieux que dix bouteilles comptées une par une.`,
        `**Pesez, ne comptez pas.** Compter des bouteilles prend du temps et invite à tricher. Un sac se pèse en un geste, et le poids rejoint le bilan.`,
        `**Des points donnés après la pesée,** pas à la photo. Sinon, le même sac sera photographié trois fois.`,
        `**Dites ce que valent les points,** pendant combien de temps, et qui les paie. Si vous ne savez pas encore, ne mettez pas de points. Un merci avec le poids exact est plus sûr.`,
        `**Un plafond par foyer et par semaine,** pour garder de la place à tout le monde.`,
      ], after: [
        `Les règles d’un programme de points, l’expiration, les abus, la caisse, sont détaillées dans [le programme de fidélité](${L.fidelite}). Et pour prévenir la veille sans fatiguer les gens, voyez [quel canal pour quel message](${L.notif}).`,
      ] },
      { heading: 'L’application et la cour : un seul système', body: [
        `Voici l’erreur qui coûte le plus. On fait construire une jolie application pour les foyers, et l’on garde un tableur pour la cour. Le sac demandé dans l’une n’existe pas dans l’autre. Le foyer lit « collecté », la cour n’a rien vu, et les points sont donnés sur parole.`,
        `Il faut **un seul registre, et plusieurs écrans.** Chacun voit ce qu’il lui faut. Rien de plus.`,
      ], visual: 'ecrans', after: [
        `Dans l’exemple construit, il existe 10 informations. Le commerce ou le foyer en voit 4, le chauffeur 4, la cour 5, et le gérant les 10. Le chauffeur ne voit pas les prix. Le foyer ne voit pas les autres foyers. La personne qui presse voit pour qui part la balle, pas combien elle rapporte.`,
        `**Et l’écart du soir ?** Seul le gérant le voit en entier. Mais dites à l’équipe qu’il existe. Un écart que tout le monde craint finit caché. Un écart que l’on cherche ensemble finit expliqué.`,
      ] },
      { heading: 'Votre usine produit des déchets : le registre des départs', body: [
        `Vous n’êtes pas recycleur. Vous dirigez une usine, un entrepôt, une clinique, un hôtel. Un camion passe, prend les bennes, et quelqu’un signe. Six mois plus tard, on vous demande : combien, quand, avec qui, et où est le papier ? Il est dans une voiture.`,
      ], list: [
        `**Chaque conteneur a un numéro, une matière et une place.** Un QR suffit.`,
        `**Chaque départ a une ligne :** date, conteneur, poids, transporteur, destination annoncée, personne qui a ouvert le portail.`,
        `**Le document est photographié sur place,** avant que le camion ne parte. Le papier peut se perdre, l’image reste.`,
        `**Ce qui manque se voit.** Un départ sans document de retour reste en orange jusqu’à ce que quelqu’un s’en occupe.`,
        `**Le poids du transporteur se compare au vôtre,** quand vous en avez un. Une simple balance au sol change la conversation.`,
      ], after: [
        `Ce registre vit très bien à côté des rondes, des signalements et des plans d’action. Si vous avez déjà [un logiciel HSE](${L.hse}), ajoutez-y les départs plutôt que d’acheter un outil de plus.`,
      ] },
      { heading: 'Une commune, une ville nouvelle : bacs, tournées, signalements', body: [
        `Un organisme public a les mêmes besoins, à une autre échelle. Nous parlons ici seulement de technique, et nous ne citons aucun client public.`,
      ], list: [
        `**Un inventaire des bacs :** numéro, position, volume, état, date du dernier passage. Il se fait en marchant, téléphone à la main.`,
        `**Des tournées tracées :** ce qui était prévu, ce qui a été fait, les bacs sautés et la raison. Le suivi des véhicules a ses propres fournisseurs, réunis dans [cette liste](${L.gps}).`,
        `**Des signalements d’habitants :** une photo, un point sur la carte, un numéro de suivi, et une réponse. Dix photos du même bac deviennent un seul dossier.`,
        `**Des données que l’on peut emporter :** export complet, formats courants, documentation. C’est ce qui permet de changer de prestataire.`,
      ], after: [
        `Pour écrire ces besoins de façon que les offres soient comparables, voyez [le cahier des charges technique d’un logiciel pour un organisme public](${L.aoLogiciel}).`,
      ] },
      { heading: 'Déchets spéciaux ou dangereux : le logiciel garde et bloque, il n’autorise pas', body: [
        `Huiles, solvants, batteries, déchets de soins : ici, des règles et des autorisations s’appliquent. **Nous ne donnons aucun contenu juridique, et un logiciel ne rend personne conforme.** Demandez à l’autorité compétente ce qui s’applique à votre activité, à vos matières et à vos transporteurs. Faites-le avant d’écrire une ligne de code.`,
        `Une fois que vous avez cette liste, le logiciel peut bien vous servir.`,
      ], list: [
        `**Il garde les documents demandés,** avec leur date de fin.`,
        `**Il prévient avant l’échéance,** pas le lendemain.`,
        `**Il bloque un mouvement si une pièce manque.** La benne ne passe pas à « parti ». Personne n’a de bouton « plus tard ».`,
        `**Il sépare les matières.** Un bac marqué « spécial » ne peut pas être ajouté à une balle ordinaire.`,
        `**Il sait dire qui a levé un blocage,** quand, et pourquoi.`,
      ], after: [
        `La liste des pièces se règle dans un écran, car elle peut changer. Celui qui la remplit doit être la personne responsable chez vous, pas la société qui écrit le logiciel.`,
      ] },
      { heading: 'Quand un tableur suffit, et quand il ne suffit plus', body: [
        `Vous avez une matière, un camion, une personne qui pèse et un client ? Un tableur bien tenu convient. Mettez-y une ligne par pesée, jamais un total. Ajoutez la date, le camion, le brut, la tare, le net et le nom. Et faites l’addition du soir.`,
        `Il ne suffit plus quand deux personnes pèsent en même temps, quand une balle réunit plusieurs lots, quand un client conteste et que vous cherchez une heure, ou quand quelqu’un trie une seule colonne. À ce moment, trois routes existent.`,
      ], list: [
        `**Un produit tout prêt.** Cherchez-en un d’abord. Apportez votre journée la plus compliquée à la démonstration : une tare qui change, un lot mélangé, une balle contestée. S’il la passe, prenez-le.`,
        `**Un outil général, un peu réglé :** un logiciel de stock, par exemple. Vérifiez qu’il accepte qu’un article entre et que trois en sortent, avec un refus. Voici [des logiciels de gestion de stock](${L.stockList}).`,
        `**Un logiciel construit pour vous.** Il se justifie quand votre façon de peser, de trier ou de payer est justement votre métier, ou quand l’application des foyers et la cour doivent ne faire qu’un.`,
      ], after: [
        `**Si vous passez du tableur à une application,** ne recopiez pas les colonnes, traduisez-les : la méthode est dans [transformer un fichier Excel en application](${L.excel}).`,
      ] },
      { heading: 'Logiciel de gestion des déchets gratuit : ce qu’il faut vérifier', body: [
        `Il en existe, et certains rendent de vrais services : un modèle de tableur, un logiciel libre à installer, une version d’essai. Avant d’y mettre une année de pesées, posez six questions.`,
      ], preOrdered: [
        `**Puis-je tout récupérer,** ligne par ligne, avec les photos ?`,
        `**Où sont mes données,** et qui peut les lire ?`,
        `**Combien de pesées, de personnes, de photos** avant la limite ?`,
        `**Une pesée modifiée laisse-t-elle une trace ?** Sinon, le chiffre ne prouve rien.`,
        `**Marche-t-il sans réseau,** sur le téléphone du chauffeur ?`,
        `**Qui répond un samedi,** quand un camion attend sur le pont ?`,
      ], after: [
        `« Gratuit » parle de la licence. Il reste l’installation, la sauvegarde, la balance à relier et le temps des gens. **Pour apprendre et mesurer votre besoin, c’est parfait.** Pour porter toute la cour, faites ce compte honnêtement.`,
      ] },
      { heading: 'L’IA dans la cour : elle suggère, la balance décide', body: [
        `L’intelligence artificielle peut aider ici, à trois endroits précis.`,
      ], list: [
        `**Une photo suggère la matière.** Le foyer photographie son sac, l’application propose « bouteilles PET », et signale un carton de pizza au milieu. La personne confirme.`,
        `**Un bon de livraison devient des champs.** Numéro, date, poids, transporteur : l’IA lit, un humain vérifie les cases douteuses. Voyez [lire des documents avec l’IA](${L.lireIa}).`,
        `**Un poids anormal lève la main.** Ce commerce apporte d’habitude entre 60 et 90 kg, et aujourd’hui 640. Est-ce une virgule, une autre balance, un déménagement ? Souvent, une règle simple suffit, sans IA.`,
      ], after: [
        `**Ce qu’elle ne fait pas : décider d’un poids.** Une photo ne pèse rien. Elle ne ferme pas non plus un écart, et elle ne dit pas si une matière est dangereuse. Un sac mal rangé par un modèle est une petite gêne. Un kilo inventé par un modèle casse tout le registre.`,
      ] },
      { heading: 'Comment on le construit : une preuve à chaque marche', body: [
        `On ne commence pas par l’application. On commence par une journée. Une marche est finie quand quelqu’un peut la montrer, dans la cour, avec de vrais camions.`,
      ], preOrdered: [
        `**Une journée qui se ferme.** Matières, camions, tares, pesées, sorties, refus. Preuve : un soir ordinaire, l’égalité est écrite, l’écart est affiché, et chaque ligne a un nom.`,
        `**Les tares sont vivantes.** Preuve : une camionnette modifiée est repesée, et les anciennes pesées ne bougent pas.`,
        `**La balance parle au logiciel.** Preuve : un camion qui bouge n’est pas enregistré. Et si le câble est débranché, la photo prend le relais.`,
        `**Le chauffeur travaille sans réseau.** Preuve : cinq arrêts en mode avion, cinq arrêts à l’arrivée.`,
        `**Les balles ont une histoire.** Preuve : on prend une balle au hasard, et l’on retrouve ses lots, leurs commerces et leurs photos.`,
        `**La vente se compare.** Preuve : un chargement réel, votre poids, celui du client, et la raison de l’écart.`,
        `**Les foyers et les commerces entrent.** Preuve : un seul quartier, plusieurs passages tenus, et les sacs présents dans le bilan du soir.`,
      ], after: [
        `**Pourquoi l’application publique vient-elle en dernier ?** Parce qu’elle fait une promesse à des inconnus. Mieux vaut que la cour sache la tenir. Vous pouvez dessiner ses écrans plus tôt, et les montrer à dix voisins.`,
      ] },
      { heading: 'La page à envoyer avant de demander un devis', body: [
        `Une page suffit. Avec elle, trois sociétés répondent à la même question, et vous pouvez comparer.`,
      ], preOrdered: [
        `**Vos matières,** avec vos mots à vous.`,
        `**Une vraie journée :** ce qui entre, ce qui sort, ce qui reste. Même si elle ne tombe pas juste. Surtout si elle ne tombe pas juste.`,
        `**Vos balances :** marque, modèle, une photo de l’indicateur et de l’arrière du boîtier, là où sont les prises.`,
        `**Vos camions,** et la date de leur dernière pesée à vide.`,
        `**Qui fait quoi :** qui pèse, qui presse, qui vend, qui a le droit de corriger.`,
        `**Vos règles :** humidité, refus, qualité, tolérance. Écrivez « à décider » quand c’est le cas.`,
        `**Vos documents,** avec un exemple de chacun, noms cachés.`,
        `**Le réseau** dans la cour et sur la route. Les langues de l’équipe.`,
        `**Ce que vous ne voulez pas** dans la première version.`,
      ] },
      { heading: 'Les meilleures entreprises pour développer un logiciel de gestion des déchets en Algérie', body: [
        `Cette page ne classe personne. Voici des listes qui citent leurs sources, puis les mêmes questions pour tous.`,
      ], list: [
        `**Pour le logiciel lui-même :** le [développement de logiciel sur mesure](${L.surMesure}) et les [entreprises informatiques](${L.info}).`,
        `**Pour l’application des foyers et des chauffeurs :** les [entreprises de développement d’applications mobiles](${L.mobiles}).`,
        `**Pour les capteurs, les automates et la presse :** l’[automatisme industriel](${L.autoList}).`,
        `**Pour les camions :** le [suivi GPS des véhicules](${L.gps}).`,
      ], after: [
        `Et sept questions à poser à chaque société, la nôtre comprise.`,
      ], ordered: [
        `**« Montrez-moi une journée qui ne tombe pas juste. »** Que voit-on à l’écran ? Si l’écart n’apparaît nulle part, passez votre chemin.`,
        `**« Que se passe-t-il si je corrige une pesée ? »** L’ancienne doit rester visible.`,
        `**« Avez-vous lu le manuel de mon indicateur ? »** La bonne réponse commence par « envoyez-le-moi ».`,
        `**« Que fait le logiciel quand la balance se tait ? »** Il faut un plan écrit, pas un sourire.`,
        `**« Mettez votre téléphone en mode avion. »** Et regardez.`,
        `**« Puis-je sortir toutes mes données, photos comprises, sans vous ? »**`,
        `**« À quel nom sont le code, l’hébergement et les comptes ? »** Au vôtre, par écrit.`,
      ] },
      { heading: 'Symloop : on commence par fermer une journée', body: [
        `Symloop est une société de logiciel à Alger et à Sétif. Plus de 100 projets livrés. Elle construit des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA.`,
        `Voici ce que vous recevez avec nous.`,
      ], list: [
        `**Un périmètre écrit avant de commencer :** les matières, les pesées, les règles, et ce qui n’est pas dans la première version.`,
        `**Une démonstration toutes les deux semaines,** avec vos pesées à vous, y compris le mauvais jour.`,
        `**Le code et les comptes à votre nom.**`,
        `**Une IA privée si vous en avez besoin,** sur vos serveurs ou en Europe.`,
        `**Une note de 5,0 sur Clutch,** que vous pouvez lire par vous-même.`,
      ], after: [
        `Voyez notre travail sur le [développement de logiciels](${L.soft}), les [applications mobiles](${L.mobile}) et les [systèmes d’IA](${L.ai}). Ou [envoyez-nous un message](${L.contact}) avec une photo de votre indicateur de balance et les chiffres d’une seule journée. Nous vous dirons par où commencer. Si un tableur bien tenu suffit, nous vous le dirons aussi.`,
      ] },
      { heading: 'Questions fréquentes', faq: [
        { q: 'Qu’est-ce qu’un logiciel de gestion des déchets ?', a: `C’est un outil qui suit les déchets de la collecte à la sortie : demandes, tournées, pesées, tri, balles, stock, ventes et documents. Son cœur est un bilan en kilos : ce qui était là et ce qui est entré doit égaler ce qui est sorti, ce qui reste, le refus et la perte expliquée.` },
        { q: 'Quelle application recyclage utiliser en Algérie ?', a: `Vérifiez d’abord qu’un service de collecte passe vraiment dans votre quartier, quelles matières il prend et quel jour. Une application sans collecteur ne ramasse rien. Si vous voulez créer la vôtre, commencez par un quartier, un jour de passage et deux matières, avec la cour reliée au même registre.` },
        { q: 'Comment créer une application de recyclage de bouteilles plastique ?', a: `Construisez d’abord l’écran du collecteur et la pesée. Ajoutez ensuite la demande de passage, une règle claire sur ce qui est accepté, et une raison de revenir. Pesez les sacs au lieu de compter les bouteilles, et donnez les points après la pesée.` },
        { q: 'Peut-on relier un pont-bascule à un logiciel ?', a: `Souvent oui. Beaucoup d’indicateurs envoient le poids par un port série ou par le réseau. Demandez au fournisseur le manuel avec le format du message, et vérifiez qu’il indique si le poids est stable. Si rien ne sort, une photo de l’afficheur et une double saisie font le travail.` },
        { q: 'Quelle est la différence entre brut, tare et net ?', a: `Le brut est le poids du camion chargé. La tare est son poids à vide. Le net est la différence, donc la matière. L’erreur la plus fréquente est une tare ancienne : le camion a changé, pas la fiche. Donnez une date à chaque tare et repesez régulièrement.` },
        { q: 'Comment suivre une balle de carton ou de plastique ?', a: `Donnez-lui un numéro au moment du pressage, pesez-la, collez une étiquette lisible par un téléphone, et enregistrez les lots qui étaient dans la presse. À la vente, chaque étiquette est lue au chargement. Vous pouvez alors remonter d’une balle contestée aux pesées d’origine.` },
        { q: 'Comment tenir compte de l’humidité du carton ?', a: `Convenez d’une humidité de référence avec le fournisseur. Le poids retenu est le poids pesé, multiplié par 100 moins l’humidité mesurée, divisé par 100 moins la référence. Écrivez aussi si la règle joue dans les deux sens. Et gardez le poids réel pour le bilan de la cour.` },
        { q: 'Existe-t-il un logiciel de gestion des déchets gratuit ?', a: `Oui, sous forme de modèles de tableur, de logiciels libres ou de versions d’essai. Vérifiez l’export complet, la trace des corrections, le travail sans réseau, les limites et la personne qui répond en cas de panne. C’est un bon moyen d’apprendre ce dont vous avez besoin.` },
        { q: 'Un tableur peut-il suffire pour une société de collecte ?', a: `Oui, avec une ou deux matières, un camion et une seule personne qui pèse. Écrivez une ligne par pesée, jamais un total. Il devient risqué quand plusieurs personnes saisissent, quand les lots sont mélangés dans des balles, ou quand un client demande une preuve.` },
        { q: 'Le logiciel gère-t-il les déchets dangereux ?', a: `Il peut garder les documents, prévenir avant une échéance et bloquer un mouvement si une pièce manque. Il ne donne aucune autorisation et ne rend personne conforme. Demandez à l’autorité compétente les règles qui s’appliquent à vos matières avant de régler le logiciel.` },
        { q: 'L’IA peut-elle reconnaître les déchets sur une photo ?', a: `Elle peut suggérer une matière et signaler un objet étrange, et une personne confirme. Elle peut aussi lire un bon de livraison ou remarquer un poids inhabituel. Elle ne doit jamais décider d’un poids ni dire qu’une matière est sans danger.` },
        { q: 'Quelle est la meilleure entreprise pour développer un logiciel de gestion des déchets en Algérie ?', a: `Celle qui commence par votre bilan d’une journée, montre l’écart au lieu de le cacher, lit le manuel de votre balance et met le code à votre nom. Comparez trois sociétés avec les sept questions de cette page. Symloop, à Alger et à Sétif, répond aux mêmes questions.` },
      ] },
    ],
    pullQuotes: [
      { after: 1, text: 'On peut ajouter des fenêtres plus tard. On ne peut pas ajouter la vérité plus tard.' },
      { after: 10, text: 'Un petit écart peut en cacher trois grands.' },
      { after: 13, text: 'Lancez un quartier, pas une ville.' },
    ],
    cta: { eyebrow: 'De la pesée du matin au bilan du soir', title: 'Quel soir votre somme n’est-elle pas tombée juste ?', body: 'Racontez-nous cette journée, avec ses vrais chiffres, nous partirons de là. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: L.tournees, kind: 'Tournées', name: 'Le camion repasse deux fois : l’ordre des arrêts' },
      { href: L.horsligne, kind: 'Terrain', name: 'Une application qui marche sans réseau' },
      { href: L.parc, kind: 'Véhicules', name: 'Gestion du parc automobile : fiches et échéances' },
      { href: L.agro, kind: 'Lots', name: 'Traçabilité des lots, de la matière à la palette' },
      { href: L.hse, kind: 'Usine', name: 'Logiciel HSE : signaler, suivre, fermer' },
      { href: L.plateforme, kind: 'Lancer', name: 'Créer une plateforme de mise en relation' },
    ] },
  },
  en: {
    kind: 'Waste management · Collection, weighing, sorting, bales, evening balance, recycling app · Algeria · 2027',
    title: 'Waste management software in Algeria (2027): collection, weighing, sorting, bales and a recycling app, so that every kilo has a name',
    dek: 'Waste management software is not there to draw pretty green charts. It is there to answer in the evening, when the sum does not close: what came in, what went out, what is left in the yard, and where the rest has gone. Here is how it is built, from the weighing of the lorry to the app a household opens.',
    publishedAt: 'December 2026', readTime: '23 min read', author: 'Symloop', about: ['Waste management software', 'Recycling app', 'Waste collection software', 'Weighbridge software', 'Sorting and baling', 'Lot traceability', 'Plastic bottle recycling app', 'Waste recovery', 'Waste management in Algeria'],
    intro: [
      `**Waste management software has only one real job: to say, every evening, where every kilo has gone.** The rest, the maps, the screens, the recycling app, sits on top of that. If the weight is wrong at the start, everything that follows will be wrong, elegantly.`,
      `Perhaps you own a company that collects or recycles cardboard, plastic, aluminium. Perhaps you want to launch an app so that people hand over their bottles instead of throwing them away. Or you run a site, and you are asked where the factory’s waste goes. These three people need the same thing, seen from three places.`,
      `**What this page does not do.** It gives no price, no build time, no statistic and no legal advice, and it ranks no product. The company, its customers and all its numbers are a constructed example. When we say how a scale, a label or a phone works, we link to the official page, read in December 2026.`,
    ],
    sections: [
      { heading: 'Seven in the evening, and the sum does not close', body: [
        `Here is a scene constructed for the example. A company collects cardboard, PET plastic bottles and cans from shops. It sorts them, presses them into bales and sells the bales to factories. A weighbridge at the entrance, a floor scale near the press, a notebook, a spreadsheet.`,
        `One evening, the manager adds it all up. There were 1,200 kg in the yard this morning. During the day, 5,700 came in. So he should find 6,900 kg somewhere. A lorry left with 2,800 kg. In the yard, they count 3,900 kg. A wet batch of cardboard lost 30 kg as it dried. That makes 6,730. **170 kg are missing.**`,
        `Everyone has an explanation. “It is the water in the cardboard.” “It is the refuse, we did not weigh it.” “The scale is old.” Somebody suggests writing 170 in the “losses” box and going home to dinner. After all, 170 out of 6,900 is not much.`,
        `Keep that number in mind. Behind those 170 kg, there is not one small error. There are **three errors, each larger than the gap itself, hiding behind one another**. We will open them further down. Nobody stole, nobody lied. It is just that none of those kilos had a name.`,
      ] },
      { heading: 'What a waste management system holds', body: [
        `Forget the screen for a minute. A waste management system is an equation, checked every day: **what was there + what came in = what went out + what is left + the refuse + the explained loss.** If there is a gap, it is shown. It is never corrected by hand without a name written next to it.`,
        `For that equation to stand, the software keeps seven kinds of things.`,
      ], list: [
        `**The collection points:** a shop, a workshop, a block of flats, with an address people can find and a person to call.`,
        `**The materials:** cardboard, clear PET, coloured PET, aluminium, plastic film, refuse. Your list, not ours.`,
        `**The weighings:** a weight, a time, a scale, a person, a lorry. This is the most precious piece.`,
        `**The lots and the bales:** what came in together, then what was pressed together.`,
        `**The vehicles,** above all their empty weight. The rest of their life is in [fleet management](${L.parc}).`,
        `**The customers and suppliers,** with the rule agreed with each one.`,
        `**The documents:** slips, photos, transport papers, filed with the kilo they concern.`,
      ], after: [
        `A waste recovery platform, a sorting app, a portal for factories: these are windows onto those seven things. **You can add windows later. You cannot add the truth later.**`,
      ] },
      { heading: 'A bin is full: the collection request', body: [
        `At first, everything goes through the owner’s phone. “Come when you can, it is full.” That works with fifteen shops. With a hundred, he forgets. So waste collection software begins with a request that cannot get lost.`,
      ], preOrdered: [
        `**Somebody reports it.** The shopkeeper presses a button, or calls and someone types it in for him. Both arrive in the same place. Do not force anybody to install anything.`,
        `**A photo.** It says more than “it is full”. You see whether it is flattened cardboard or whole boxes, and whether to send the small lorry or the big one.`,
        `**The container introduces itself.** A QR code stuck on it carries its number. The phone reads it, and you know which one, at whose place, emptied when.`,
        `**An answer.** “Thursday morning.” Without it, the shopkeeper calls three times, then gives his cardboard to someone else.`,
      ], after: [
        `**A QR code or an NFC tag?** You print the QR yourself and it reads from a distance. It ages badly in the sun and under grease. The tag lasts better, but you almost have to touch it: Android speaks of a distance of [about 4 cm or less](${L.aNfc}). To begin, take the QR, with the number written large underneath. The day the label is torn, you type the number.`,
        `**Fixed round or collection on demand?** Often both. The large points have their day. The small ones call, and their stop is slipped into the round that passes nearby. The order of the stops is a subject of its own: it is covered in [the lorry that goes back to the same district twice](${L.tournees}). And if the address is “behind the mosque, blue gate”, see [delivering without an address](${L.adresse}).`,
      ] },
      { heading: 'The driver’s phone, where there is no network', body: [
        `The driver is in a basement, or in an industrial zone where the network disappears. He is wearing gloves. He is badly parked. That is the real specification of his app.`,
      ], list: [
        `**Three actions per stop:** read the QR, take a photo, say “loaded”, “absent” or “refused”. Nothing to write.`,
        `**Large buttons,** readable in the sun, in French or in Arabic.`,
        `**Everything works without a network.** The phone saves to itself first, then sends when it can. This is the method Google recommends when the data matters: [write locally, then queue the sending](${L.aOff}). Even reading the code can be done [entirely on the device](${L.aMl}).`,
        `**The time of the action, not the time of sending.** A load picked up at 9 and sent at 2 p.m. happened at 9.`,
        `**Never twice.** If the message goes again because the reply was lost, the bin is not emptied twice in your figures.`,
      ], after: [
        `Ask to see it. Put the phone in flight mode, do five stops, switch it off, switch it on again, then give it the network back. **Five stops must arrive. Not four, not six.** The mechanism is explained in [the offline application](${L.horsligne}).`,
      ] },
      { heading: 'Weighing: gross, tare, net, and a name', body: [
        `A loaded lorry drives onto the weighbridge: that is the **gross**. The same lorry empty is the **tare**. The difference is the **net**, your kilos. Three words, one subtraction. And yet many gaps are born here.`,
        `In the example, a pickup weighs 4,130 kg loaded. Its record says it weighs 2,800 kg empty. Net: 4,130 − 2,800 = 1,330 kg. But last month it was fitted with steel side panels. Empty, it now weighs 2,950 kg. The true net is 4,130 − 2,950 = 1,180 kg. **On every trip, 150 kg of cardboard enter the spreadsheet and never the yard.** It came twice: 2 × 150 = 300.`,
        `A tare recorded once and for all has a name among specialists: a preset tare. The International Organization of Legal Metrology describes it as a value entered [to be applied to other weighings, without taking the tare each time](${L.oiml}). It is practical. It is also an old photograph that people go on believing.`,
      ], list: [
        `**The tare has a date.** After the number of days you choose, the software asks for an empty weighing.`,
        `**The weighing has a person, a lorry and a scale.** “1,180 kg” on its own proves nothing.`,
        `**The display is photographed,** even when the scale is connected. It is your witness.`,
        `**A weighing is not edited.** It is cancelled with a reason, and another one is made. The old one stays visible. See [roles, rights and the audit log](${L.roles}).`,
      ] },
      { heading: 'Weighbridge software: connect the scale, or do without', body: [
        `A weighbridge or a floor scale nearly always has a box with figures on it: the indicator. Many can send the weight through a serial cable, sometimes over the network. The manual of a Rice Lake indicator, for instance, shows a message that contains [the weight, the unit, gross or net, and a status: valid, in motion or invalid](${L.rice}).`,
        `**That status is worth gold.** A lorry that is still moving gives a weight that moves too. The software must wait for “stable” before recording. Here is what to ask your scale supplier, word for word.`,
      ], preOrdered: [
        `**“Does the indicator have a data output? Serial or network?”** And is the socket free, or already taken by the printer?`,
        `**“Can you send me the manual, with the format of the message?”** Without it, people guess. With it, they program.`,
        `**“Does the message say whether the weight is stable, and whether it is gross or net?”**`,
        `**“Does it send continuously, or only when someone presses?”** Both are fine, but it is not the same work.`,
        `**“Who is allowed to open the box and change the settings?”** Software reads the scale. It does not adjust it, and it does not replace its inspection.`,
      ], after: [
        `Between the cable and the software, there is usually a small program installed on the weighbridge computer. Some browsers can also read a serial port directly, but [not all of them](${L.serial}). Have this checked before choosing the computer.`,
        `**And if the scale sends nothing?** Do not replace it straight away. The person types the weight, the phone photographs the display, and a second person, later, types the weight again from the photo without seeing the first one. Two identical entries: fine. Two different entries: you look. It is slower, and very honest. How to keep those images beyond doubt is in [photos that count as proof](${L.photos}).`,
        `And to connect other software already in place, such as accounting, see [integrating existing software](${L.api}).`,
      ] },
      { heading: 'Sorting: one lot goes in, several materials come out', body: [
        `What arrives is never pure. In the example, lot L-32 comes from a canteen: 152 kg of mixed bags. Sorting gives 90 kg of PET bottles, 50 kg of cans and 12 kg of refuse: dirty cups, napkins, an umbrella. 90 + 50 + 12 = 152. The lot is closed.`,
        `**Refuse is a material like the others.** It has a skip, a scale and a line. Many yards do not weigh it, because it cannot be sold. Yet it often explains the kilos that “vanished”. And it teaches you something: if the bags from one point always give a lot of refuse, a poster above the bin may do more than a machine.`,
        `**Must every lot be weighed after sorting?** Not necessarily. There are three levels, and you can move from one to another.`,
      ], list: [
        `**Lot by lot.** Precise and slow. Keep it for large deliveries, or when you pay by quality.`,
        `**By round.** You sort together everything one lorry brought back. You know the refuse of the round, not of each shop.`,
        `**By day.** You weigh the sorted bins in the evening. Enough for the balance, not enough to talk to a supplier.`,
      ], after: [
        `The software must know which of these levels was used, and say so. **A precise figure that rests on an estimate is worse than an estimate.** The same reasoning, with food lots, is detailed in [food production software](${L.agro}).`,
      ] },
      { heading: 'The bale: a number that tells its story', body: [
        `The press swallows a heap and gives back a cube held tight by straps. At that moment, ten shops become one object. If nothing is done, their story ends there. So a label goes on.`,
      ], list: [
        `**A number,** written large and as a code to scan.`,
        `**The material and the weight,** weighed after pressing. Not estimated.`,
        `**The place in the yard:** aisle B, row 3. Otherwise people go looking for it.`,
        `**The lots that were in the press.** This is the line everybody forgets.`,
      ], visual: 'balle', after: [
        `**Choose a bale, and follow the threads.** In the constructed example, B-118 weighs 400 kg and comes from three lots: 180 + 140 + 80 = 400. If the factory questions it, you read 3 weighings out of 8 again. B-126 also weighs 400 kg, but 280 come from a single place. If it is wet, you know whom to talk to first.`,
        `**A limit to state frankly.** A press mixes. If three lots fall into it at the same time, nobody can swear that exactly 180 kg come from the first. The software knows which lots were there, and shares out according to their weighings. That is a serious answer. It is not a DNA test.`,
        `**Which number should you write?** For your own needs, your own is enough. If your customers scan the pallets of all their suppliers, there is a worldwide code for transport units, the SSCC. GS1 makes it [the single mandatory element of its logistic label](${L.gs1}). Ask your customer before deciding. For the printer, the ink and the size, see [printing labels from your application](${L.imprimer}).`,
      ] },
      { heading: 'Water in the cardboard: a written rule, not a quarrel at the gate', body: [
        `It has rained. A supplier arrives with 900 kg of heavy, soft cardboard. Your employee puts his hand on it and says: “I will count 750 for you.” The other man shouts. Next time, another employee would have said 850. **The problem is not the water. It is that there is no rule.**`,
        `A simple rule fits in one sentence: the dry cardboard does not change, only the water does. You measure the moisture, then bring the lot back to a reference chosen in advance with the supplier. The formula:`,
        `**Weight kept = weight measured × (100 − measured moisture) ÷ (100 − reference moisture).**`,
        `Try it with the 900 kg lot. The reference here is 10%. It is invented for the example: yours is negotiated.`,
      ], visual: 'humidite', after: [
        `At 19% moisture, the lot holds 729 kg of dry cardboard. The weight kept is 900 × (100 − 19) ÷ (100 − 10) = 810 kg. Difference: 900 − 810 = 90 kg. Anyone can redo the calculation on a phone. That is why the quarrel stops.`,
        `Look below the reference too. At 5%, the formula gives 950 kg, 50 more. Does your agreement work both ways? Write it down. A supplier accepts a rule more easily when it can also prove him right.`,
        `**And here is the trap spreadsheets do not see.** There are now two weights, for two uses. The supplier’s account says 810. The yard received 900 kg, very real ones, which take up room and climb onto the scale. **The evening balance always works with the real kilos.** If you put 810 there, you manufacture a gap of 90 kg all by yourself.`,
        `The next day, that same lot, spread out under the shelter, is weighed again before the press: 870 kg. It has lost 900 − 870 = 30 kg of water. That is an explained loss: two weighings, a time, a name.`,
      ] },
      { heading: 'The sale: the customer’s scale against yours', body: [
        `The lorry leaves with seven bales of 400 kg. 7 × 400 = 2,800. At the factory, their weighbridge shows 2,784. Who is right?`,
      ], preOrdered: [
        `**You load bale by bale.** Each label is read as the bale goes up. A bale from another order sounds an alarm at once, not on arrival.`,
        `**The departure slip fills itself in:** seven numbers, a total, a lorry, a time.`,
        `**The customer’s weight is written next to yours.** Not in its place. 2,800 − 2,784 = 16 kg.`,
        `**The difference has a reason from a short list:** scale, moisture, refuse, breakage, unknown.`,
        `**A threshold decides what happens next.** Below it, you file it. Above it, someone calls.`,
      ], after: [
        `A difference of 16 kg says nothing. **Twenty differences in the same direction say a lot.** If your weights are always slightly above those of three different customers, it is your scale that needs an inspection. If one single customer always finds less, that is a conversation to have, with figures.`,
      ] },
      { heading: 'The evening balance: opening the 170 kg', body: [
        `Back to the opening scene. 170 kg are missing. The software does not know the answer. It does better: it shows the lines that do not look like other days.`,
        `**Choose what happened, and watch the scale.**`,
      ], visual: 'bilan', after: [
        `On this constructed day, three things happened. The refuse skip left without being weighed: 270 kg missing. The pickup with the side panels came twice with its old tare: 300 kg missing that never existed. And a bale moved from one aisle to another was counted twice: 400 kg too many. **270 + 300 − 400 = 170.**`,
        `If the manager had written “losses: 170”, he would have closed the door on three problems that will be back tomorrow. Yet each cause leaves a trace that looks like it.`,
      ], ordered: [
        `**A line at zero,** on a day when it should not be: the refuse.`,
        `**A gap that divides neatly by the number of trips of one lorry:** the tare.`,
        `**Too many kilos, by exactly the weight of a bale:** a double count.`,
        `**A hole the size of a load:** a departure never written down. In the example, 2,800 kg.`,
        `**A small gap every day, always in the same direction:** a scale, or a habit.`,
        `**No gap at all, ever?** Be careful. A real scale rounds, a real yard loses dust. Set a tolerance, write it down, and find out who is “correcting”.`,
      ] },
      { heading: 'Proof or memory: the journey of a kilo', body: [
        `Take one kilo of cardboard and ask where it has been. It has six steps. For each one, either you have a trace, or somebody “remembers”. Memory is honest in the morning. By evening, it tidies things up a little.`,
        `**Tick what works in your yard today, for real.**`,
      ], visual: 'preuves', after: [
        `With a phone that works without a network and a photo of the display, 2 steps out of 6 are proven. That is a good start, and it needs no yard equipment. The bale label adds 2 at once, because loading is read with the same phone. The QR adds the collection. The factory’s weight closes the chain.`,
        `**Notice the connected scale.** If you already have the photo, it adds no proven step. It adds speed, and fewer typing mistakes. That is useful, but it is not always the place to begin.`,
      ] },
      { heading: 'The price of the day, kept with the weighing', body: [
        `Material prices move. You buy cardboard at one rate, clear PET at another, and a large supplier has his own. We give no price here. This is only what the software must remember.`,
      ], list: [
        `**One list per material, with a start date.** The old one is not erased, a new one is opened.`,
        `**The weighing carries the price of its day.** If the rate changes tomorrow, yesterday’s slip does not move.`,
        `**One quality, one price.** Clean cardboard, wet cardboard, mixed: three lines, decided in advance.`,
        `**Who can change a rate?** One or two people, and their name stays written.`,
      ], after: [
        `The supplier receives a readable statement: dates, materials, weight measured, weight kept, rate of the day. **If he can understand it without calling you, you have gained a supplier.**`,
      ] },
      { heading: 'The recycling app: what it really needs', body: [
        `Many people look for a “recycling app” with a fine idea in mind: a map, green points, a counter of rescued bottles. The idea is good. But an app for sorting or collecting waste does not live because of its map. It lives if three things are true.`,
      ], preOrdered: [
        `**Somebody comes.** A household fills a bag, presses, and waits. If nobody comes on the day promised, it will not do it again. So the first screen to build is the collector’s.`,
        `**The rule is clear.** What do you take? One photo of an accepted bag and one of a refused bag are worth ten lines. Cap on or off, rinsed or not: decide, and say it.`,
        `**There is a reason to come back.** A simple action, a regular visit, the weight of their bag on the screen, a small reward. One good reason is enough.`,
      ], after: [
        `**Launch a district, not a city.** A recycling app in Algeria that covers “every wilaya” on the first day mostly covers empty streets. Ten neighbouring buildings fill a lorry. Ten households in ten towns fill a fuel tank. Choose one district, one day, two materials. When the lorry comes back full three times in a row, open the district next door.`,
        `It is the same difficulty as in any marketplace: density comes before size. It is told in [creating a platform that connects people](${L.plateforme}). And the first decisions, iPhone, Android or a simple web page, are in [creating a mobile app](${L.creerApp}). For a trial with one district, a web page and a number to call can be enough.`,
      ] },
      { heading: 'A plastic bottle recycling app: points, without promises', body: [
        `“How much is my bottle worth?” That is the users’ first question. And it is where many projects promise too much. An empty bottle is very light. Its transport is not.`,
      ], list: [
        `**Reward what helps you.** A full bag, well sorted, on collection day, is worth more than ten bottles counted one by one.`,
        `**Weigh, do not count.** Counting bottles takes time and invites cheating. A bag is weighed in one movement, and the weight joins the balance.`,
        `**Points given after the weighing,** not at the photo. Otherwise the same bag will be photographed three times.`,
        `**Say what the points are worth,** for how long, and who pays for them. If you do not know yet, leave points out. A thank-you with the exact weight is safer.`,
        `**A ceiling per household and per week,** to keep room for everybody.`,
      ], after: [
        `The rules of a points programme, expiry, abuse, the till, are detailed in [the loyalty programme](${L.fidelite}). And to give notice the day before without tiring people, see [which channel for which message](${L.notif}).`,
      ] },
      { heading: 'The app and the yard: one single system', body: [
        `Here is the mistake that costs the most. You have a lovely app built for households, and you keep a spreadsheet for the yard. The bag requested in one does not exist in the other. The household reads “collected”, the yard has seen nothing, and points are given on trust.`,
        `You need **one ledger, and several screens.** Each person sees what they need. No more.`,
      ], visual: 'ecrans', after: [
        `In the constructed example, there are 10 pieces of information. The shop or household sees 4, the driver 4, the yard 5, and the manager all 10. The driver does not see the prices. A household does not see the other households. The person at the press sees who the bale is for, not how much it brings in.`,
        `**And the evening gap?** Only the manager sees it in full. But tell the team it exists. A gap everybody fears ends up hidden. A gap people look for together ends up explained.`,
      ] },
      { heading: 'Your factory produces waste: the register of departures', body: [
        `You are not a recycler. You run a factory, a warehouse, a clinic, a hotel. A lorry comes, takes the skips, and someone signs. Six months later, you are asked: how much, when, with whom, and where is the paper? It is in a car.`,
      ], list: [
        `**Every container has a number, a material and a place.** A QR code is enough.`,
        `**Every departure has a line:** date, container, weight, carrier, stated destination, person who opened the gate.`,
        `**The document is photographed on the spot,** before the lorry leaves. Paper can get lost, the image stays.`,
        `**What is missing shows.** A departure with no returned document stays orange until someone deals with it.`,
        `**The carrier’s weight is compared with yours,** when you have one. A simple floor scale changes the conversation.`,
      ], after: [
        `This register lives very well next to rounds, reports and action plans. If you already have [HSE software](${L.hse}), add the departures to it rather than buying one more tool.`,
      ] },
      { heading: 'A town, a new city: bins, rounds, reports', body: [
        `A public body has the same needs, on another scale. We speak here only of the technical side, and we name no public customer.`,
      ], list: [
        `**An inventory of bins:** number, position, volume, condition, date of the last visit. It is done on foot, phone in hand.`,
        `**Rounds that leave a trace:** what was planned, what was done, the bins skipped and why. Vehicle tracking has its own suppliers, gathered in [this list](${L.gps}).`,
        `**Reports from residents:** a photo, a point on the map, a tracking number, and an answer. Ten photos of the same bin become one file.`,
        `**Data you can take away:** complete export, common formats, documentation. That is what lets you change supplier.`,
      ], after: [
        `To write these needs so that the offers can be compared, see [the technical specification of software for a public body](${L.aoLogiciel}).`,
      ] },
      { heading: 'Special or hazardous waste: the software keeps and blocks, it does not authorise', body: [
        `Oils, solvents, batteries, medical waste: here, rules and authorisations apply. **We give no legal content, and software makes nobody compliant.** Ask the competent authority what applies to your activity, your materials and your carriers. Do it before a single line of code is written.`,
        `Once you have that list, software can serve you well.`,
      ], list: [
        `**It keeps the documents required,** with their end date.`,
        `**It warns before the deadline,** not the day after.`,
        `**It blocks a movement if a document is missing.** The skip does not switch to “gone”. Nobody has a “later” button.`,
        `**It separates materials.** A bin marked “special” cannot be added to an ordinary bale.`,
        `**It can say who lifted a block,** when, and why.`,
      ], after: [
        `The list of documents is set on a screen, because it can change. The person who fills it in must be the one responsible in your company, not the firm that writes the software.`,
      ] },
      { heading: 'When a spreadsheet is enough, and when it no longer is', body: [
        `You have one material, one lorry, one person who weighs and one customer? A well-kept spreadsheet is fine. Put one line per weighing in it, never a total. Add the date, the lorry, the gross, the tare, the net and the name. And do the evening sum.`,
        `It is no longer enough when two people weigh at the same time, when a bale brings several lots together, when a customer objects and you search for an hour, or when someone sorts a single column. At that point, there are three roads.`,
      ], list: [
        `**A ready-made product.** Look for one first. Bring your most complicated day to the demonstration: a tare that changes, a mixed lot, a disputed bale. If it gets through, take it.`,
        `**A general tool, adjusted a little:** stock software, for example. Check that it accepts one item going in and three coming out, with refuse. Here is [a list of stock management software](${L.stockList}).`,
        `**Software built for you.** It makes sense when your way of weighing, sorting or paying is precisely your trade, or when the household app and the yard must be one.`,
      ], after: [
        `**If you move from a spreadsheet to an application,** do not copy the columns, translate them: the method is in [turning an Excel file into an app](${L.excel}).`,
      ] },
      { heading: 'Free waste management software: what to check', body: [
        `It exists, and some of it is truly useful: a spreadsheet template, open-source software to install, a trial version. Before putting a year of weighings into it, ask six questions.`,
      ], preOrdered: [
        `**Can I take everything back,** line by line, with the photos?`,
        `**Where is my data,** and who can read it?`,
        `**How many weighings, people and photos** before the limit?`,
        `**Does an edited weighing leave a trace?** If not, the figure proves nothing.`,
        `**Does it work without a network,** on the driver’s phone?`,
        `**Who answers on a Saturday,** when a lorry is waiting on the weighbridge?`,
      ], after: [
        `“Free” speaks of the licence. There remain the installation, the backup, the scale to connect and people’s time. **For learning and measuring your need, it is perfect.** For carrying the whole yard, do that sum honestly.`,
      ] },
      { heading: 'AI in the yard: it suggests, the scale decides', body: [
        `Artificial intelligence can help here, in three precise places.`,
      ], list: [
        `**A photo suggests the material.** The household photographs its bag, the app proposes “PET bottles”, and points out a pizza box in the middle. The person confirms.`,
        `**A delivery note becomes fields.** Number, date, weight, carrier: the AI reads, a human checks the doubtful cases. See [reading documents with AI](${L.lireIa}).`,
        `**An unusual weight raises its hand.** This shop usually brings between 60 and 90 kg, and today 640. Is it a decimal point, another scale, a house move? Often a simple rule is enough, without AI.`,
      ], after: [
        `**What it does not do: decide a weight.** A photo weighs nothing. Nor does it close a gap, nor say whether a material is dangerous. A bag put in the wrong place by a model is a small nuisance. A kilo invented by a model breaks the whole ledger.`,
      ] },
      { heading: 'How it is built: a proof at every step', body: [
        `You do not begin with the app. You begin with one day. A step is finished when someone can show it, in the yard, with real lorries.`,
      ], preOrdered: [
        `**One day that closes.** Materials, lorries, tares, weighings, departures, refuse. Proof: on an ordinary evening, the equation is written, the gap is displayed, and every line has a name.`,
        `**The tares are alive.** Proof: a modified pickup is weighed again, and the old weighings do not move.`,
        `**The scale speaks to the software.** Proof: a moving lorry is not recorded. And if the cable is unplugged, the photo takes over.`,
        `**The driver works without a network.** Proof: five stops in flight mode, five stops on arrival.`,
        `**The bales have a history.** Proof: you pick a bale at random, and find its lots, their shops and their photos.`,
        `**The sale is compared.** Proof: a real load, your weight, the customer’s, and the reason for the difference.`,
        `**Households and shops come in.** Proof: a single district, several visits kept, and the bags present in the evening balance.`,
      ], after: [
        `**Why does the public app come last?** Because it makes a promise to strangers. Better that the yard knows how to keep it. You can draw its screens earlier, and show them to ten neighbours.`,
      ] },
      { heading: 'The page to send before asking for a quote', body: [
        `One page is enough. With it, three companies answer the same question, and you can compare.`,
      ], preOrdered: [
        `**Your materials,** in your own words.`,
        `**A real day:** what comes in, what goes out, what is left. Even if it does not close. Especially if it does not close.`,
        `**Your scales:** make, model, a photo of the indicator and of the back of the box, where the sockets are.`,
        `**Your lorries,** and the date of their last empty weighing.`,
        `**Who does what:** who weighs, who presses, who sells, who may correct.`,
        `**Your rules:** moisture, refuse, quality, tolerance. Write “to be decided” when that is the case.`,
        `**Your documents,** with one example of each, names hidden.`,
        `**The network** in the yard and on the road. The team’s languages.`,
        `**What you do not want** in the first version.`,
      ] },
      { heading: 'The best companies to develop waste management software in Algeria', body: [
        `This page ranks nobody. Here are lists that cite their sources, then the same questions for everyone.`,
      ], list: [
        `**For the software itself:** [custom software development](${L.surMesure}) and [IT companies](${L.info}).`,
        `**For the household and driver app:** [mobile app development companies](${L.mobiles}).`,
        `**For sensors, controllers and the press:** [industrial automation](${L.autoList}).`,
        `**For the lorries:** [GPS vehicle tracking](${L.gps}).`,
      ], after: [
        `And seven questions to ask every company, ours included.`,
      ], ordered: [
        `**“Show me a day that does not close.”** What appears on the screen? If the gap appears nowhere, move on.`,
        `**“What happens if I correct a weighing?”** The old one must stay visible.`,
        `**“Have you read the manual of my indicator?”** The right answer begins with “send it to me”.`,
        `**“What does the software do when the scale goes silent?”** You need a written plan, not a smile.`,
        `**“Put your phone in flight mode.”** And watch.`,
        `**“Can I take out all my data, photos included, without you?”**`,
        `**“In whose name are the code, the hosting and the accounts?”** In yours, in writing.`,
      ] },
      { heading: 'Symloop: we begin by closing one day', body: [
        `Symloop is a software company in Algiers and Sétif. More than 100 projects delivered. It builds custom software, iOS and Android apps, web platforms, SaaS and AI systems.`,
        `Here is what you receive with us.`,
      ], list: [
        `**A written scope before starting:** the materials, the weighings, the rules, and what is not in the first version.`,
        `**A demonstration every two weeks,** with your own weighings, including the bad day.`,
        `**The code and the accounts in your name.**`,
        `**Private AI if you need it,** on your servers or in Europe.`,
        `**A rating of 5.0 on Clutch,** which you can read for yourself.`,
      ], after: [
        `See our work on [software development](${L.soft}), [mobile apps](${L.mobile}) and [AI systems](${L.ai}). Or [send us a message](${L.contact}) with a photo of your scale indicator and the figures of a single day. We will tell you where to begin. If a well-kept spreadsheet is enough, we will tell you that too.`,
      ] },
      { heading: 'Frequently asked questions', faq: [
        { q: 'What is waste management software?', a: `It is a tool that follows waste from collection to departure: requests, rounds, weighings, sorting, bales, stock, sales and documents. Its heart is a balance in kilos: what was there and what came in must equal what went out, what is left, the refuse and the explained loss.` },
        { q: 'Which recycling app can I use in Algeria?', a: `First check that a collection service really comes to your district, which materials it takes and on which day. An app without a collector picks up nothing. If you want to create your own, begin with one district, one collection day and two materials, with the yard connected to the same ledger.` },
        { q: 'How do you create a plastic bottle recycling app?', a: `Build the collector’s screen and the weighing first. Then add the collection request, a clear rule about what is accepted, and a reason to come back. Weigh the bags instead of counting the bottles, and give the points after the weighing.` },
        { q: 'Can a weighbridge be connected to software?', a: `Often, yes. Many indicators send the weight through a serial port or over the network. Ask the supplier for the manual with the format of the message, and check that it says whether the weight is stable. If nothing comes out, a photo of the display and a double entry do the job.` },
        { q: 'What is the difference between gross, tare and net?', a: `Gross is the weight of the loaded lorry. Tare is its empty weight. Net is the difference, so the material. The most common mistake is an old tare: the lorry has changed, its record has not. Give every tare a date and weigh empty regularly.` },
        { q: 'How do you track a bale of cardboard or plastic?', a: `Give it a number when it is pressed, weigh it, stick on a label a phone can read, and record the lots that were in the press. At the sale, each label is read during loading. You can then go back from a disputed bale to the original weighings.` },
        { q: 'How do you account for moisture in cardboard?', a: `Agree on a reference moisture with the supplier. The weight kept is the weight measured, multiplied by 100 minus the measured moisture, divided by 100 minus the reference. Also write down whether the rule works both ways. And keep the real weight for the yard balance.` },
        { q: 'Is there free waste management software?', a: `Yes, as spreadsheet templates, open-source software or trial versions. Check the complete export, the trace of corrections, work without a network, the limits and who answers when it breaks down. It is a good way to learn what you need.` },
        { q: 'Can a spreadsheet be enough for a collection company?', a: `Yes, with one or two materials, one lorry and a single person who weighs. Write one line per weighing, never a total. It becomes risky when several people enter data, when lots are mixed in bales, or when a customer asks for proof.` },
        { q: 'Does the software handle hazardous waste?', a: `It can keep the documents, warn before a deadline and block a movement if a document is missing. It gives no authorisation and makes nobody compliant. Ask the competent authority which rules apply to your materials before setting up the software.` },
        { q: 'Can AI recognise waste in a photo?', a: `It can suggest a material and point out an odd object, and a person confirms. It can also read a delivery note or notice an unusual weight. It must never decide a weight, nor say that a material is safe.` },
        { q: 'Which is the best company to develop waste management software in Algeria?', a: `The one that begins with your balance for one day, shows the gap instead of hiding it, reads the manual of your scale and puts the code in your name. Compare three companies with the seven questions on this page. Symloop, in Algiers and Sétif, answers the same questions.` },
      ] },
    ],
    pullQuotes: [
      { after: 1, text: 'You can add windows later. You cannot add the truth later.' },
      { after: 10, text: 'A small gap can hide three large ones.' },
      { after: 13, text: 'Launch a district, not a city.' },
    ],
    cta: { eyebrow: 'From the morning weighing to the evening balance', title: 'On which evening did your sum not close?', body: 'Tell us about that day, with its real figures, and we will start from there. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. Written scope before starting, a demonstration every two weeks, code and accounts in your name.' },
    related: { label: 'Read next', items: [
      { href: L.tournees, kind: 'Rounds', name: 'The lorry goes back twice: the order of the stops' },
      { href: L.horsligne, kind: 'In the field', name: 'An application that works without a network' },
      { href: L.parc, kind: 'Vehicles', name: 'Fleet management: records and due dates' },
      { href: L.agro, kind: 'Lots', name: 'Lot traceability, from raw material to pallet' },
      { href: L.hse, kind: 'Factory', name: 'HSE software: report, follow, close' },
      { href: L.plateforme, kind: 'Launch', name: 'Creating a platform that connects people' },
    ] },
  },
  ar: {
    kind: 'إدارة النفايات · الجمع والوزن والفرز والبالات وميزان المساء وتطبيق إعادة التدوير · الجزائر · 2027',
    title: 'برنامج إدارة النفايات في الجزائر (2027): الجمع والوزن والفرز والبالات وتطبيق إعادة التدوير، ليكون لكل كيلوغرام اسم',
    dek: 'برنامج إدارة النفايات ليس لرسم بيانات خضراء جميلة. هو هنا ليجيب في المساء، حين لا يستقيم الحساب: ماذا دخل، وماذا خرج، وماذا بقي في الساحة، وأين ذهب الباقي. إليكم كيف يُبنى، من وزن الشاحنة إلى التطبيق الذي تفتحه الأسرة في بيتها.',
    publishedAt: 'ديسمبر 2026', readTime: '23 دقيقة قراءة', author: 'Symloop', about: ['برنامج إدارة النفايات', 'تطبيق إعادة التدوير', 'رسكلة النفايات', 'برنامج جمع النفايات', 'برنامج الميزان الجسري', 'الفرز والكبس في بالات', 'تتبّع الدفعات', 'تطبيق إعادة تدوير القارورات البلاستيكية', 'إدارة النفايات في الجزائر'],
    intro: [
      `**برنامج إدارة النفايات له عمل حقيقي واحد: أن يقول كل مساء أين ذهب كل كيلوغرام.** أما الباقي، من خرائط وشاشات وتطبيق إعادة التدوير، فيوضع فوق ذلك. وإذا كان الوزن خاطئاً في البداية، فكل ما يليه سيكون خاطئاً بأناقة.`,
      `ربما تملكون شركة تجمع الكرتون أو البلاستيك أو الألمنيوم، أو تعمل في رسكلة النفايات. وربما تريدون إطلاق تطبيق ليسلّم الناس قاروراتهم بدل رميها. أو تديرون موقعاً ويُطلب منكم أن تقولوا أين تذهب نفايات المصنع. هؤلاء الثلاثة يحتاجون إلى الشيء نفسه، يُنظر إليه من ثلاثة أماكن.`,
      `**ما لا تفعله هذه الصفحة.** لا تعطي سعراً ولا مدة إنجاز ولا إحصاءات ولا نصيحة قانونية، ولا ترتّب أي منتج. الشركة وزبائنها وكل أرقامها مثال مركّب. وحين نقول كيف يعمل ميزان أو ملصق أو هاتف، نحيلكم إلى الصفحة الرسمية التي قرأناها في ديسمبر 2026.`,
    ],
    sections: [
      { heading: 'السابعة مساءً، والحساب لا يستقيم', body: [
        `هذا مشهد مركّب للمثال. شركة تجمع الكرتون وقارورات PET البلاستيكية وعلب الألمنيوم من المحلات. تفرزها، وتكبسها في بالات، وتبيع البالات للمصانع. عندها ميزان جسري عند المدخل، وميزان أرضي قرب المكبس، ودفتر، وملف جداول.`,
        `ذات مساء يجمع المسيّر الأرقام. كان في الساحة صباحاً 1200 كغ. ودخل خلال اليوم 5700. إذن يجب أن يجد 6900 كغ في مكان ما. خرجت شاحنة تحمل 2800 كغ. وفي الساحة عدّوا 3900 كغ. وفقدت دفعة كرتون مبلّلة 30 كغ وهي تجفّ. المجموع 6730. **ينقص 170 كغ.**`,
        `لكل واحد تفسير. «إنه الماء في الكرتون.» «إنها المرفوضات، لم نزنها.» «الميزان قديم.» ويقترح أحدهم كتابة 170 في خانة «الخسائر» والذهاب إلى العشاء. ففي النهاية، 170 من 6900 ليست شيئاً كثيراً.`,
        `احتفظوا بهذا الرقم. وراء هذه الكيلوغرامات الـ170 لا يوجد خطأ صغير واحد. هناك **ثلاثة أخطاء، كل واحد منها أكبر من الفارق نفسه، يختبئ بعضها وراء بعض**. سنفتحها لاحقاً. لم يسرق أحد، ولم يكذب أحد. كل ما في الأمر أن هذه الكيلوغرامات لم يكن لها اسم.`,
      ] },
      { heading: 'ماذا يحفظ نظام إدارة النفايات', body: [
        `انسوا الشاشة لدقيقة. نظام إدارة النفايات معادلة نتحقّق منها كل يوم: **ما كان موجوداً + ما دخل = ما خرج + ما بقي + المرفوضات + النقص المفسَّر.** وإذا وُجد فارق فإننا نُظهره. ولا نصحّحه باليد أبداً دون كتابة اسم بجانبه.`,
        `ولكي تصمد هذه المعادلة، يحفظ البرنامج سبعة أنواع من الأشياء.`,
      ], list: [
        `**نقاط الجمع:** محل أو ورشة أو إقامة سكنية، مع عنوان يمكن الوصول إليه وشخص نتّصل به.`,
        `**المواد:** كرتون، وPET شفاف، وPET ملوّن، وألمنيوم، وغلاف بلاستيكي، ومرفوضات. قائمتكم أنتم، لا قائمتنا.`,
        `**الوزنات:** وزن، وساعة، وميزان، وشخص، وشاحنة. هذه أثمن قطعة.`,
        `**الدفعات والبالات:** ما دخل معاً، ثم ما كُبس معاً.`,
        `**المركبات،** وخاصة وزنها وهي فارغة. أما بقية حياتها ففي [تسيير حظيرة السيارات](${L.parc}).`,
        `**الزبائن والموردون،** مع القاعدة المتفق عليها مع كل واحد.`,
        `**الوثائق:** وصولات وصور وأوراق نقل، محفوظة مع الكيلوغرام الذي تخصّه.`,
      ], after: [
        `منصة لتثمين النفايات، أو تطبيق للفرز، أو بوابة للمصانع: كلها نوافذ تطلّ على هذه الأشياء السبعة. **يمكن إضافة النوافذ لاحقاً. أما الحقيقة فلا يمكن إضافتها لاحقاً.**`,
      ] },
      { heading: 'حاوية امتلأت: طلب الجمع', body: [
        `في البداية يمرّ كل شيء عبر هاتف صاحب الشركة. «مرّوا متى استطعتم، لقد امتلأت.» ينجح هذا مع خمسة عشر محلاً. ومع مئة محل ينسى. لذلك يبدأ برنامج جمع النفايات بطلب لا يضيع.`,
      ], preOrdered: [
        `**شخص يبلّغ.** يضغط صاحب المحل على زر، أو يتّصل فيُدخل أحدهم الطلب بدلاً عنه. ويصل الاثنان إلى المكان نفسه. لا تجبروا أحداً على تثبيت أي شيء.`,
        `**صورة.** تقول أكثر من «لقد امتلأت». نرى هل هو كرتون مطويّ أم صناديق كاملة، وهل نرسل الشاحنة الصغيرة أم الكبيرة.`,
        `**الحاوية تعرّف بنفسها.** رمز QR ملصق عليها يحمل رقمها. يقرؤه الهاتف، فنعرف أي حاوية هي، وعند من، ومتى أُفرغت.`,
        `**جواب.** «صباح الخميس.» من دونه يتّصل صاحب المحل ثلاث مرات، ثم يعطي كرتونه لغيركم.`,
      ], after: [
        `**رمز QR أم شريحة NFC؟** رمز QR تطبعونه عندكم ويُقرأ من بعيد. لكنه يتلف مع الشمس والدهون. والشريحة أصبر، لكن يجب أن تلمسوها تقريباً: تتحدّث أندرويد عن مسافة [نحو 4 سم أو أقل](${L.aNfc}). في البداية خذوا رمز QR، والرقم مكتوب بخطّ كبير تحته. ويوم يتمزّق الملصق نكتب الرقم.`,
        `**جولة ثابتة أم مرور عند الطلب؟** الاثنان في الغالب. للنقاط الكبيرة يومها. والصغيرة تتّصل، فتُضاف محطتها إلى الجولة التي تمرّ قربها. وترتيب المحطات موضوع قائم بذاته، تجدونه في [الشاحنة التي تعود مرتين إلى الحي نفسه](${L.tournees}). وإذا كان العنوان «خلف المسجد، الباب الأزرق»، فانظروا [التوصيل بلا عنوان](${L.adresse}).`,
      ] },
      { heading: 'هاتف السائق، حيث لا توجد شبكة', body: [
        `السائق في قبو، أو في منطقة نشاط تختفي فيها الشبكة. يلبس قفازات، وشاحنته متوقفة في مكان غير مناسب. هذه هي البطاقة التقنية الحقيقية لتطبيقه.`,
      ], list: [
        `**ثلاث حركات في كل محطة:** قراءة رمز QR، والتقاط صورة، واختيار «محمّل» أو «غائب» أو «مرفوض». لا شيء للكتابة.`,
        `**أزرار كبيرة،** تُقرأ تحت الشمس، بالعربية أو بالفرنسية.`,
        `**كل شيء يعمل دون شبكة.** يسجّل الهاتف عنده أولاً، ثم يرسل حين يستطيع. هذه هي الطريقة التي توصي بها Google حين تكون البيانات مهمة: [الكتابة محلياً ثم وضع الإرسال في طابور](${L.aOff}). وحتى قراءة الرمز يمكن أن تتم [على الجهاز كلياً](${L.aMl}).`,
        `**ساعة الحركة، لا ساعة الإرسال.** حمولة أُخذت في التاسعة وأُرسلت في الثانية بعد الظهر حدثت في التاسعة.`,
        `**لا شيء مرتين.** إذا أُعيد الإرسال لأن الجواب ضاع، فالحاوية لا تُفرَّغ مرتين في أرقامكم.`,
      ], after: [
        `اطلبوا أن تروا ذلك. ضعوا الهاتف في وضع الطيران، وقوموا بخمس محطات، وأطفئوه، ثم شغّلوه، ثم أعيدوا إليه الشبكة. **يجب أن تصل خمس محطات. لا أربع ولا ست.** والآلية مشروحة في [التطبيق الذي يعمل دون اتصال](${L.horsligne}).`,
      ] },
      { heading: 'الوزن: إجمالي وفارغ وصافٍ، واسم', body: [
        `تصعد الشاحنة المحمّلة على الميزان: هذا هو **الوزن الإجمالي**. والشاحنة نفسها فارغة: هذا هو **الوزن الفارغ**. والفرق هو **الوزن الصافي**، أي كيلوغراماتكم. ثلاث كلمات وعملية طرح واحدة. ومع ذلك تولد هنا فوارق كثيرة.`,
        `في المثال، تزن شاحنة صغيرة 4130 كغ وهي محمّلة. وتقول بطاقتها إنها تزن 2800 كغ وهي فارغة. الصافي: 4130 − 2800 = 1330 كغ. لكن رُكّبت لها في الشهر الماضي جوانب من الفولاذ، فصارت تزن فارغة 2950 كغ. والصافي الحقيقي هو 4130 − 2950 = 1180 كغ. **في كل مرور يدخل 150 كغ من الكرتون إلى ملف الجداول ولا يدخل أبداً إلى الساحة.** وقد مرّت مرتين: 2 × 150 = 300.`,
        `الوزن الفارغ الذي يُسجَّل مرة واحدة ويبقى له اسم عند المختصين: الوزن الفارغ المحدَّد مسبقاً. تصفه المنظمة الدولية للمترولوجيا القانونية بأنه قيمة تُدخَل [لتُطبَّق على وزنات أخرى دون تحديد الوزن الفارغ في كل مرة](${L.oiml}). هذا عملي. وهو أيضاً صورة قديمة نستمرّ في تصديقها.`,
      ], list: [
        `**للوزن الفارغ تاريخ.** بعد عدد الأيام الذي تحدّدونه، يطلب البرنامج وزناً جديداً للشاحنة فارغة.`,
        `**للوزنة شخص وشاحنة وميزان.** عبارة «1180 كغ» وحدها لا تثبت شيئاً.`,
        `**شاشة الميزان تُصوَّر،** حتى حين يكون الميزان مربوطاً. إنها شاهدكم.`,
        `**الوزنة لا تُعدَّل.** تُلغى مع ذكر السبب، وتُسجَّل وزنة أخرى. وتبقى القديمة ظاهرة. انظروا [الأدوار والصلاحيات وسجلّ التدقيق](${L.roles}).`,
      ] },
      { heading: 'برنامج الميزان الجسري: ربط الميزان أو العمل من دونه', body: [
        `للميزان الجسري أو الأرضي، في أغلب الأحيان، علبة عليها أرقام: وحدة العرض. وكثير منها يستطيع إرسال الوزن عبر كابل تسلسلي، وأحياناً عبر الشبكة. فدليل إحدى وحدات Rice Lake مثلاً يعرض رسالة فيها [الوزن والوحدة، وهل هو إجمالي أم صافٍ، وحالة: صالح أو في حركة أو غير صالح](${L.rice}).`,
        `**هذه الحالة تساوي ذهباً.** فالشاحنة التي ما زالت تتحرّك تعطي وزناً يتحرّك أيضاً. ويجب أن ينتظر البرنامج كلمة «مستقرّ» قبل التسجيل. وهذا ما يجب طلبه من مورّد ميزانكم، كلمة بكلمة.`,
      ], preOrdered: [
        `**«هل لوحدة العرض مخرج للبيانات؟ تسلسلي أم عبر الشبكة؟»** وهل المنفذ شاغر، أم تشغله الطابعة؟`,
        `**«هل يمكنكم إرسال الدليل، مع شكل الرسالة؟»** من دونه نخمّن. ومعه نبرمج.`,
        `**«هل تقول الرسالة إن الوزن مستقرّ، وهل هو إجمالي أم صافٍ؟»**`,
        `**«هل ترسل باستمرار، أم فقط حين نضغط؟»** الحالتان مناسبتان، لكن العمل ليس نفسه.`,
        `**«من يحقّ له فتح العلبة وتغيير الإعدادات؟»** البرنامج يقرأ الميزان. ولا يضبطه، ولا يعوّض مراقبته.`,
      ], after: [
        `بين الكابل والبرنامج يوجد عادةً برنامج صغير مثبّت على حاسوب الميزان. وبعض المتصفّحات تستطيع أيضاً قراءة منفذ تسلسلي مباشرة، لكن [ليس كلها](${L.serial}). تحقّقوا من هذه النقطة قبل اختيار الحاسوب.`,
        `**وإذا كان الميزان لا يرسل شيئاً؟** لا تغيّروه فوراً. يكتب الشخص الوزن، ويصوّر الهاتف الشاشة، ثم يعيد شخص ثانٍ لاحقاً كتابة الوزن من الصورة دون أن يرى الأول. إدخالان متطابقان: كل شيء سليم. إدخالان مختلفان: نراجع. هذا أبطأ، لكنه صادق جداً. وطريقة حفظ هذه الصور دون شكّ موجودة في [الصور التي تصلح دليلاً](${L.photos}).`,
        `ولربط برامج أخرى موجودة عندكم، مثل المحاسبة، انظروا [ربط برنامج موجود](${L.api}).`,
      ] },
      { heading: 'الفرز: تدخل دفعة واحدة وتخرج مواد عدة', body: [
        `ما يصل لا يكون نقياً أبداً. في المثال، الدفعة L-32 جاءت من مقصف: 152 كغ من الأكياس المختلطة. خرج منها عند الفرز 90 كغ من قارورات PET، و50 كغ من علب الألمنيوم، و12 كغ من المرفوضات: أكواب متّسخة ومناديل ومظلّة. 90 + 50 + 12 = 152. أُغلقت الدفعة.`,
        `**المرفوضات مادة مثل غيرها.** لها حاوية وميزان وسطر. كثير من الساحات لا تزنها لأنها لا تُباع. ومع ذلك فهي التي تفسّر غالباً الكيلوغرامات «المختفية». وهي تعلّمكم شيئاً: إذا كانت أكياس نقطة واحدة تعطي دائماً مرفوضات كثيرة، فقد تنفع لافتة فوق الحاوية أكثر من آلة.`,
        `**هل يجب وزن كل دفعة بعد الفرز؟** ليس بالضرورة. هناك ثلاثة مستويات، ويمكن الانتقال من واحد إلى آخر.`,
      ], list: [
        `**دفعة بدفعة.** دقيق وبطيء. احتفظوا به للكميات الكبيرة، أو حين تدفعون حسب الجودة.`,
        `**حسب الجولة.** نفرز معاً كل ما أحضرته شاحنة واحدة. فنعرف مرفوضات الجولة، لا مرفوضات كل محل.`,
        `**حسب اليوم.** نزن الحاويات المفروزة مساءً. يكفي هذا للميزان العام، ولا يكفي للحديث مع مورّد.`,
      ], after: [
        `يجب أن يعرف البرنامج أي مستوى استُعمل، وأن يقول ذلك. **رقم دقيق مبنيّ على تقدير أسوأ من التقدير.** والمنطق نفسه مع الدفعات الغذائية مفصّل في [برنامج الصناعات الغذائية](${L.agro}).`,
      ] },
      { heading: 'البالة: رقم يحكي قصته', body: [
        `يبتلع المكبس كومة ويعيد مكعّباً مشدوداً بأحزمة. في تلك اللحظة تصبح عشرة محلات شيئاً واحداً. وإذا لم نفعل شيئاً تنتهي قصتها هناك. لذلك نلصق ملصقاً.`,
      ], list: [
        `**رقم،** مكتوب بخطّ كبير وبرمز يُقرأ.`,
        `**المادة والوزن،** وقد وُزنت بعد الكبس. لا تقديراً.`,
        `**المكان في الساحة:** الممر B، الصف 3. وإلا سنبحث عنها.`,
        `**الدفعات التي كانت في المكبس.** هذا هو السطر الذي ينساه الجميع.`,
      ], visual: 'balle', after: [
        `**اختاروا بالة، واتبعوا الخيوط.** في المثال المركّب، تزن B-118 مقدار 400 كغ، وتأتي من ثلاث دفعات: 180 + 140 + 80 = 400. وإذا اعترض عليها المصنع، تراجعون 3 وزنات من 8. وتزن B-126 أيضاً 400 كغ، لكن 280 منها جاءت من مكان واحد. فإذا كانت مبلّلة، تعرفون مع من تتحدّثون أولاً.`,
        `**حدّ يجب قوله بصراحة.** المكبس يخلط. وإذا سقطت فيه ثلاث دفعات معاً، فلا أحد يستطيع أن يقسم أن 180 كغ بالضبط جاءت من الأولى. يعرف البرنامج أي دفعات كانت هناك، ويوزّع حسب وزناتها. هذا جواب جادّ. لكنه ليس تحليل حمض نووي.`,
        `**أي رقم نكتب؟** لحاجاتكم أنتم، يكفي رقمكم. وإذا كان زبائنكم يمسحون منصات كل مورّديهم، فهناك رمز عالمي لوحدات النقل اسمه SSCC. وتجعله GS1 [العنصر الإلزامي الوحيد في ملصقها اللوجستي](${L.gs1}). اسألوا زبونكم قبل أن تقرّروا. أما الطابعة والحبر والمقاس ففي [طباعة الملصقات من تطبيقكم](${L.imprimer}).`,
      ] },
      { heading: 'الماء في الكرتون: قاعدة مكتوبة، لا خصام عند البوابة', body: [
        `أمطرت. ويصل مورّد يحمل 900 كغ من الكرتون الثقيل الرخو. يضع موظّفكم يده عليه ويقول: «أحسب لك 750.» فيصرخ الآخر. وفي المرة التالية كان موظّف آخر سيقول 850. **المشكلة ليست الماء. المشكلة أنه لا توجد قاعدة.**`,
        `القاعدة البسيطة تتّسع لها جملة واحدة: الكرتون الجاف لا يتغيّر، والماء وحده يتغيّر. نقيس الرطوبة، ثم نعيد الدفعة إلى مرجع اتُّفق عليه مسبقاً مع المورّد. والصيغة هي:`,
        `**الوزن المحتسب = الوزن المقاس × (100 − الرطوبة المقاسة) ÷ (100 − الرطوبة المرجعية).**`,
        `جرّبوا مع دفعة 900 كغ. المرجع هنا هو 10%. وهو من الخيال لأجل المثال: أما مرجعكم فتتفاوضون عليه.`,
      ], visual: 'humidite', after: [
        `عند رطوبة 19%، تحتوي الدفعة على 729 كغ من الكرتون الجاف. والوزن المحتسب هو 900 × (100 − 19) ÷ (100 − 10) = 810 كغ. والفرق: 900 − 810 = 90 كغ. يستطيع أي شخص إعادة الحساب على هاتفه. ولهذا يتوقّف الخصام.`,
        `وانظروا أيضاً تحت المرجع. عند 5% تعطي الصيغة 950 كغ، أي 50 أكثر. فهل يعمل اتفاقكم في الاتجاهين؟ اكتبوا ذلك. فالمورّد يقبل قاعدة يمكن أن تنصفه هو أيضاً.`,
        `**وهذا هو الفخّ الذي لا تراه ملفات الجداول.** صار عندنا وزنان لاستعمالين. حساب المورّد يقول 810. أما الساحة فاستلمت 900 كغ حقيقية، تأخذ مكاناً وتصعد على الميزان. **ميزان المساء يعمل دائماً بالكيلوغرامات الحقيقية.** وإذا وضعتم فيه 810، فإنكم تصنعون بأنفسكم فارقاً قدره 90 كغ.`,
        `وفي الغد تُوزن الدفعة نفسها من جديد قبل المكبس، بعد أن فُرشت تحت السقيفة: 870 كغ. فقدت 900 − 870 = 30 كغ من الماء. هذا نقص مفسَّر: وزنتان وساعة واسم.`,
      ] },
      { heading: 'البيع: ميزان الزبون أمام ميزانكم', body: [
        `تخرج الشاحنة بسبع بالات من 400 كغ. 7 × 400 = 2800. وفي المصنع يُظهر ميزانهم 2784. من على حقّ؟`,
      ], preOrdered: [
        `**نحمّل بالة بالة.** يُقرأ كل ملصق لحظة صعود البالة. وبالة من طلبية أخرى تُطلق تنبيهاً فوراً، لا عند الوصول.`,
        `**وصل الخروج يمتلئ وحده:** سبعة أرقام، ومجموع، وشاحنة، وساعة.`,
        `**وزن الزبون يُكتب بجانب وزنكم.** لا مكانه. 2800 − 2784 = 16 كغ.`,
        `**للفرق سبب من قائمة قصيرة:** ميزان، رطوبة، مرفوضات، تلف، غير معروف.`,
        `**عتبة تقرّر ما يلي.** تحتها نحفظ الملف. وفوقها يتّصل شخص.`,
      ], after: [
        `فرق قدره 16 كغ لا يقول شيئاً. **أما عشرون فرقاً في الاتجاه نفسه فتقول الكثير.** إذا كانت أوزانكم دائماً أعلى قليلاً من أوزان ثلاثة زبائن مختلفين، فميزانكم هو الذي يحتاج إلى مراقبة. وإذا كان زبون واحد فقط يجد دائماً أقل، فهذا حديث يجب أن يجري، بالأرقام.`,
      ] },
      { heading: 'ميزان المساء: نفتح الـ170 كغ', body: [
        `نعود إلى مشهد البداية. ينقص 170 كغ. البرنامج لا يعرف الجواب. لكنه يفعل ما هو أفضل: يُظهر الأسطر التي لا تشبه الأيام الأخرى.`,
        `**اختاروا ما حدث، وانظروا إلى كفّة الميزان.**`,
      ], visual: 'bilan', after: [
        `في هذا اليوم المركّب حدثت ثلاثة أشياء. خرجت حاوية المرفوضات دون أن توزن: ينقص 270 كغ. ومرّت الشاحنة ذات الجوانب مرتين بوزنها الفارغ القديم: ينقص 300 كغ لم توجد أصلاً. وبالة نُقلت من ممرّ إلى آخر حُسبت مرتين: 400 كغ زائدة. **270 + 300 − 400 = 170.**`,
        `لو كتب المسيّر «خسائر: 170» لأغلق الباب على ثلاث مشكلات ستعود غداً. ومع ذلك يترك كل سبب أثراً يشبهه.`,
      ], ordered: [
        `**سطر عند الصفر** في يوم لا يجب أن يكون فيه صفراً: المرفوضات.`,
        `**فارق ينقسم تماماً على عدد مرور شاحنة:** الوزن الفارغ.`,
        `**كيلوغرامات زائدة، بوزن بالة واحدة بالضبط:** حساب مزدوج.`,
        `**ثغرة بحجم حمولة:** خروج لم يُسجّل أبداً. وفي المثال 2800 كغ.`,
        `**فارق صغير كل يوم، ودائماً في الاتجاه نفسه:** ميزان، أو عادة.`,
        `**لا فارق إطلاقاً، أبداً؟** احذروا. فالميزان الحقيقي يقرّب، والساحة الحقيقية تفقد غباراً. حدّدوا هامشاً مقبولاً، واكتبوه، وابحثوا عمّن «يصحّح».`,
      ] },
      { heading: 'إثبات أم ذاكرة: رحلة كيلوغرام', body: [
        `خذوا كيلوغراماً من الكرتون واسألوا أين مرّ. له ست مراحل. وفي كل مرحلة، إما عندكم أثر، وإما شخص «يتذكّر». الذاكرة صادقة صباحاً. وفي المساء ترتّب الأمور قليلاً.`,
        `**اختاروا ما يعمل عندكم اليوم فعلاً.**`,
      ], visual: 'preuves', after: [
        `مع هاتف يعمل دون شبكة وصورة لشاشة الميزان، عدد المراحل المثبتة 2 من 6. هذه بداية جيّدة، ولا تحتاج إلى أي عتاد في الساحة. ويضيف ملصق البالة 2 دفعة واحدة، لأن التحميل يُقرأ بالهاتف نفسه. ويضيف رمز QR مرحلة الأخذ من المحل. ويغلق وزن المصنع السلسلة.`,
        `**لاحظوا الميزان المربوط.** إذا كانت الصورة موجودة عندكم، فهو لا يضيف أي مرحلة مثبتة. يضيف السرعة وأخطاء كتابة أقل. هذا نافع، لكنه ليس دائماً نقطة البداية.`,
      ] },
      { heading: 'سعر اليوم، محفوظاً مع الوزنة', body: [
        `أسعار المواد تتحرّك. تشترون الكرتون بتسعيرة، وPET الشفاف بأخرى، ولمورّد كبير تسعيرته. لا نعطي هنا أي سعر. هذا فقط ما يجب أن يتذكّره البرنامج.`,
      ], list: [
        `**قائمة لكل مادة، مع تاريخ بداية.** لا نمحو القديمة، بل نفتح جديدة.`,
        `**الوزنة تحمل سعر يومها.** إذا تغيّرت التسعيرة غداً، فوصل الأمس لا يتحرّك.`,
        `**لكل جودة سعر.** كرتون نظيف، وكرتون مبلّل، وخليط: ثلاثة أسطر تُقرَّر مسبقاً.`,
        `**من يستطيع تغيير التسعيرة؟** شخص أو شخصان، ويبقى الاسم مكتوباً.`,
      ], after: [
        `يستلم المورّد كشفاً مقروءاً: التواريخ والمواد والوزن المقاس والوزن المحتسب وتسعيرة اليوم. **إذا فهمه دون أن يتّصل بكم، فقد كسبتم مورّداً.**`,
      ] },
      { heading: 'تطبيق إعادة التدوير: ما يحتاج إليه فعلاً', body: [
        `كثيرون يبحثون عن «تطبيق إعادة التدوير» وفي أذهانهم فكرة جميلة: خريطة ونقاط خضراء وعدّاد للقارورات المنقَذة. الفكرة جيّدة. لكن تطبيق فرز النفايات أو جمعها لا يعيش بفضل خريطته. يعيش إذا صحّت ثلاثة أشياء.`,
      ], preOrdered: [
        `**شخص يأتي.** تملأ الأسرة كيساً، وتضغط، وتنتظر. وإذا لم يمرّ أحد في اليوم الموعود، فلن تعيد الكرّة. لذلك فأول شاشة تُبنى هي شاشة الجامع.`,
        `**القاعدة واضحة.** ماذا نأخذ؟ صورة لكيس مقبول وأخرى لكيس مرفوض خير من عشرة أسطر. بالغطاء أو دونه، مغسولة أو لا: قرّروا، وقولوا ذلك.`,
        `**هناك سبب للعودة.** حركة بسيطة، ومرور منتظم، ووزن الكيس على الشاشة، ومكافأة صغيرة. سبب جيّد واحد يكفي.`,
      ], after: [
        `**أطلقوا حياً، لا مدينة.** تطبيق رسكلة في الجزائر يغطّي «كل الولايات» في يومه الأول يغطّي في الواقع شوارع فارغة. عشر عمارات متجاورة تملأ شاحنة. وعشر أسر في عشر بلديات تفرغ خزّان الوقود. اختاروا حياً ويوماً ومادتين. وحين تعود الشاحنة ممتلئة ثلاث مرات متتالية، افتحوا الحي المجاور.`,
        `إنها الصعوبة نفسها في كل منصة تجمع بين طرفين: الكثافة قبل الحجم. تجدونها في [إنشاء منصة تربط بين الناس](${L.plateforme}). أما قرارات البداية، آيفون أو أندرويد أو صفحة ويب بسيطة، ففي [إنشاء تطبيق هاتف](${L.creerApp}). ولتجربة في حي واحد، قد تكفي صفحة ويب ورقم هاتف.`,
      ] },
      { heading: 'تطبيق إعادة تدوير القارورات البلاستيكية: نقاط دون وعود', body: [
        `«كم تساوي قارورتي؟» هذا أول سؤال يطرحه المستعملون. وهنا تَعِد مشاريع كثيرة بأكثر مما تستطيع. القارورة الفارغة خفيفة جداً. أما نقلها فلا.`,
      ], list: [
        `**كافئوا ما يساعدكم.** كيس ممتلئ ومفروز جيّداً في يوم المرور خير من عشر قارورات تُعدّ واحدة واحدة.`,
        `**زِنوا ولا تعدّوا.** عدّ القارورات يأخذ وقتاً ويشجّع على الغشّ. أما الكيس فيوزن بحركة واحدة، وينضمّ وزنه إلى الميزان العام.`,
        `**النقاط تُعطى بعد الوزن،** لا عند الصورة. وإلا صُوِّر الكيس نفسه ثلاث مرات.`,
        `**قولوا ماذا تساوي النقاط،** وإلى متى تصلح، ومن يدفعها. وإذا كنتم لا تعرفون بعد، فلا تضعوا نقاطاً. كلمة شكر مع الوزن الصحيح أسلم.`,
        `**سقف لكل أسرة في الأسبوع،** ليبقى مكان للجميع.`,
      ], after: [
        `قواعد برنامج النقاط، من انتهاء الصلاحية والتجاوزات والصندوق، مفصّلة في [برنامج الوفاء](${L.fidelite}). ولإخبار الناس في اليوم السابق دون إزعاجهم، انظروا [أي قناة لأي رسالة](${L.notif}).`,
      ] },
      { heading: 'التطبيق والساحة: نظام واحد', body: [
        `هذا هو الخطأ الأكثر كلفة. تطلبون بناء تطبيق جميل للأسر، وتحتفظون بملف جداول للساحة. الكيس المطلوب في الأول غير موجود في الثاني. تقرأ الأسرة «تم الجمع»، والساحة لم ترَ شيئاً، والنقاط تُعطى على الثقة.`,
        `المطلوب **سجلّ واحد وعدة شاشات.** كل شخص يرى ما يحتاج إليه. لا أكثر.`,
      ], visual: 'ecrans', after: [
        `في المثال المركّب عدد المعلومات 10. يرى المحل أو البيت 4 منها، والسائق 4، والساحة 5، والمسيّر كلها (10). السائق لا يرى الأسعار. والأسرة لا ترى الأسر الأخرى. ومن يعمل على المكبس يرى لمن ستذهب البالة، لا كم ستُدخل من مال.`,
        `**وفارق المساء؟** المسيّر وحده يراه كاملاً. لكن قولوا للفريق إنه موجود. الفارق الذي يخافه الجميع ينتهي مخفياً. والفارق الذي نبحث عنه معاً ينتهي مفسَّراً.`,
      ] },
      { heading: 'مصنعكم ينتج نفايات: سجلّ الخروج', body: [
        `لستم شركة رسكلة. تديرون مصنعاً أو مستودعاً أو عيادة أو فندقاً. تمرّ شاحنة وتأخذ الحاويات ويوقّع أحدهم. وبعد ستة أشهر يُطلب منكم: كم، ومتى، ومع من، وأين الورقة؟ إنها في سيارة ما.`,
      ], list: [
        `**لكل حاوية رقم ومادة ومكان.** رمز QR يكفي.`,
        `**لكل خروج سطر:** التاريخ، والحاوية، والوزن، والناقل، والوجهة المعلنة، والشخص الذي فتح البوابة.`,
        `**الوثيقة تُصوَّر في المكان،** قبل أن تغادر الشاحنة. الورق قد يضيع، والصورة تبقى.`,
        `**ما ينقص يُرى.** خروج دون وثيقة عائدة يبقى باللون البرتقالي إلى أن يهتمّ به أحد.`,
        `**وزن الناقل يُقارَن بوزنكم،** إن كان عندكم وزن. ميزان أرضي بسيط يغيّر الحديث.`,
      ], after: [
        `يعيش هذا السجلّ جيّداً بجانب جولات المراقبة والتبليغات وخطط العمل. وإذا كان عندكم [برنامج HSE](${L.hse})، فأضيفوا إليه الخروج بدل شراء أداة أخرى.`,
      ] },
      { heading: 'بلدية أو مدينة جديدة: حاويات وجولات وتبليغات', body: [
        `للهيئة العمومية الحاجات نفسها، على مستوى آخر. نتحدّث هنا عن الجانب التقني فقط، ولا نذكر أي زبون عمومي.`,
      ], list: [
        `**جرد للحاويات:** الرقم، والموقع، والحجم، والحالة، وتاريخ آخر مرور. يُنجَز سيراً على الأقدام والهاتف في اليد.`,
        `**جولات تترك أثراً:** ما كان مبرمجاً، وما أُنجز، والحاويات التي لم تُفرَّغ والسبب. ولتتبّع المركبات مورّدون مختصون، جمعناهم في [هذه القائمة](${L.gps}).`,
        `**تبليغات من السكان:** صورة، ونقطة على الخريطة، ورقم متابعة، وجواب. وعشر صور للحاوية نفسها تصبح ملفاً واحداً.`,
        `**بيانات يمكن أخذها:** تصدير كامل، وصيغ شائعة، وتوثيق. هذا ما يسمح بتغيير المورّد.`,
      ], after: [
        `ولكتابة هذه الحاجات بطريقة تجعل العروض قابلة للمقارنة، انظروا [دفتر الشروط التقني لبرنامج هيئة عمومية](${L.aoLogiciel}).`,
      ] },
      { heading: 'النفايات الخاصة أو الخطرة: البرنامج يحفظ ويمنع، ولا يرخّص', body: [
        `زيوت ومذيبات وبطاريات ونفايات علاجية: هنا تنطبق قواعد وتراخيص. **لا نعطي أي محتوى قانوني، والبرنامج لا يجعل أحداً مطابقاً للقواعد.** اسألوا السلطة المختصة عمّا ينطبق على نشاطكم وموادكم وناقليكم. وافعلوا ذلك قبل كتابة أي سطر من الشيفرة.`,
        `وحين تكون هذه القائمة عندكم، يستطيع البرنامج أن يخدمكم جيّداً.`,
      ], list: [
        `**يحفظ الوثائق المطلوبة،** مع تاريخ انتهائها.`,
        `**ينبّه قبل الموعد،** لا في اليوم التالي.`,
        `**يمنع الحركة إذا نقصت وثيقة.** لا تنتقل الحاوية إلى حالة «خرجت». ولا يملك أحد زرّ «لاحقاً».`,
        `**يفصل بين المواد.** حاوية مكتوب عليها «خاص» لا يمكن أن تضاف إلى بالة عادية.`,
        `**يعرف أن يقول من رفع المنع،** ومتى، ولماذا.`,
      ], after: [
        `قائمة الوثائق تُضبط في شاشة، لأنها قد تتغيّر. ومن يملؤها يجب أن يكون الشخص المسؤول عندكم، لا الشركة التي تكتب البرنامج.`,
      ] },
      { heading: 'متى يكفي ملف جداول، ومتى لا يعود كافياً', body: [
        `عندكم مادة واحدة وشاحنة واحدة وشخص واحد يزن وزبون واحد؟ ملف جداول مضبوط يكفي. ضعوا فيه سطراً لكل وزنة، لا مجموعاً أبداً. وأضيفوا التاريخ والشاحنة والإجمالي والفارغ والصافي والاسم. واحسبوا ميزان المساء.`,
        `ولا يعود كافياً حين يزن شخصان في الوقت نفسه، أو تجمع بالة واحدة عدة دفعات، أو يعترض زبون فتبحثون ساعة، أو يرتّب أحدهم عموداً واحداً فقط. عندها توجد ثلاث طرق.`,
      ], list: [
        `**منتج جاهز.** ابحثوا عنه أولاً. وأحضروا إلى العرض أعقد يوم عندكم: وزن فارغ يتغيّر، ودفعة مختلطة، وبالة معترَض عليها. إذا نجح، فخذوه.`,
        `**أداة عامة مع بعض الضبط:** برنامج مخزون مثلاً. تحقّقوا من أنه يقبل أن تدخل سلعة واحدة وتخرج ثلاث، مع مرفوضات. إليكم [قائمة برامج تسيير المخزون](${L.stockList}).`,
        `**برنامج يُبنى لكم.** له معنى حين تكون طريقتكم في الوزن أو الفرز أو الدفع هي مهنتكم نفسها، أو حين يجب أن يكون تطبيق الأسر والساحة شيئاً واحداً.`,
      ], after: [
        `**وإذا انتقلتم من ملف جداول إلى تطبيق،** فلا تنسخوا الأعمدة، بل ترجموها: الطريقة في [تحويل ملف اكسل إلى تطبيق](${L.excel}).`,
      ] },
      { heading: 'برنامج إدارة النفايات مجاني: ما الذي يجب التحقّق منه', body: [
        `هو موجود، وبعضه نافع فعلاً: نموذج جداول، أو برنامج حرّ تثبّتونه، أو نسخة تجريبية. وقبل أن تضعوا فيه سنة من الوزنات، اطرحوا ستة أسئلة.`,
      ], preOrdered: [
        `**هل أستطيع استرجاع كل شيء،** سطراً سطراً، مع الصور؟`,
        `**أين بياناتي،** ومن يستطيع قراءتها؟`,
        `**كم وزنة وكم شخصاً وكم صورة** قبل بلوغ الحدّ؟`,
        `**هل تترك الوزنة المعدَّلة أثراً؟** إن لم تترك، فالرقم لا يثبت شيئاً.`,
        `**هل يعمل دون شبكة،** على هاتف السائق؟`,
        `**من يجيب يوم السبت،** والشاحنة تنتظر فوق الميزان؟`,
      ], after: [
        `كلمة «مجاني» تخصّ الرخصة. ويبقى التثبيت والنسخ الاحتياطي وربط الميزان ووقت الناس. **للتعلّم وقياس الحاجة، هذا ممتاز.** أما ليحمل الساحة كلها، فاحسبوا ذلك بصدق.`,
      ] },
      { heading: 'الذكاء الاصطناعي في الساحة: يقترح، والميزان يقرّر', body: [
        `يستطيع الذكاء الاصطناعي أن يساعد هنا في ثلاثة مواضع محدّدة.`,
      ], list: [
        `**صورة تقترح المادة.** تصوّر الأسرة كيسها، فيقترح التطبيق «قارورات PET»، وينبّه إلى علبة بيتزا في الوسط. ثم يؤكّد الشخص.`,
        `**وصل تسليم يصبح خانات.** الرقم والتاريخ والوزن والناقل: يقرأ الذكاء الاصطناعي، ويراجع إنسان الحالات المشكوك فيها. انظروا [قراءة الوثائق بالذكاء الاصطناعي](${L.lireIa}).`,
        `**وزن غير عادي يرفع يده.** يحضر هذا المحل عادةً بين 60 و90 كغ، واليوم 640. هل هي فاصلة، أم ميزان آخر، أم انتقال إلى مقرّ جديد؟ غالباً تكفي قاعدة بسيطة، دون ذكاء اصطناعي.`,
      ], after: [
        `**ما لا يفعله: أن يقرّر وزناً.** الصورة لا تزن شيئاً. وهو لا يغلق فارقاً أيضاً، ولا يقول هل المادة خطرة. كيس وضعه نموذج في غير مكانه إزعاج صغير. أما كيلوغرام اخترعه نموذج فيفسد السجلّ كله.`,
      ] },
      { heading: 'كيف يُبنى: إثبات عند كل درجة', body: [
        `لا نبدأ بالتطبيق. نبدأ بيوم واحد. وتنتهي الدرجة حين يستطيع أحدهم أن يُظهرها، في الساحة، مع شاحنات حقيقية.`,
      ], preOrdered: [
        `**يوم يُغلق.** مواد وشاحنات وأوزان فارغة ووزنات وخروج ومرفوضات. الإثبات: في مساء عادي، المعادلة مكتوبة، والفارق معروض، ولكل سطر اسم.`,
        `**الأوزان الفارغة حيّة.** الإثبات: شاحنة عُدّلت تُوزن من جديد، والوزنات القديمة لا تتحرّك.`,
        `**الميزان يكلّم البرنامج.** الإثبات: شاحنة تتحرّك لا يُسجَّل وزنها. وإذا نُزع الكابل، تتولّى الصورة الأمر.`,
        `**السائق يعمل دون شبكة.** الإثبات: خمس محطات في وضع الطيران، وخمس محطات عند الوصول.`,
        `**للبالات تاريخ.** الإثبات: نأخذ بالة عشوائياً، فنجد دفعاتها ومحلاتها وصورها.`,
        `**البيع يُقارَن.** الإثبات: حمولة حقيقية، ووزنكم، ووزن الزبون، وسبب الفرق.`,
        `**تدخل الأسر والمحلات.** الإثبات: حي واحد، وعدة مواعيد مُحترَمة، والأكياس موجودة في ميزان المساء.`,
      ], after: [
        `**لماذا يأتي التطبيق الموجّه للناس في الأخير؟** لأنه يقدّم وعداً لأشخاص لا تعرفونهم. والأفضل أن تعرف الساحة كيف تفي به. يمكنكم رسم شاشاته قبل ذلك، وعرضها على عشرة جيران.`,
      ] },
      { heading: 'الصفحة التي ترسلونها قبل طلب عرض السعر', body: [
        `صفحة واحدة تكفي. معها تجيب ثلاث شركات عن السؤال نفسه، وتستطيعون المقارنة.`,
      ], preOrdered: [
        `**موادكم،** بكلماتكم أنتم.`,
        `**يوم حقيقي:** ما يدخل، وما يخرج، وما يبقى. حتى لو لم يستقم الحساب. وخاصة إذا لم يستقم.`,
        `**موازينكم:** العلامة، والطراز، وصورة لوحدة العرض ولظهر العلبة حيث توجد المنافذ.`,
        `**شاحناتكم،** وتاريخ آخر وزن لها وهي فارغة.`,
        `**من يفعل ماذا:** من يزن، ومن يكبس، ومن يبيع، ومن يحقّ له التصحيح.`,
        `**قواعدكم:** الرطوبة، والمرفوضات، والجودة، والهامش المقبول. واكتبوا «لم يُقرَّر بعد» حين يكون الأمر كذلك.`,
        `**وثائقكم،** مع مثال عن كل واحدة، والأسماء مخفية.`,
        `**الشبكة** في الساحة وعلى الطريق. ولغات الفريق.`,
        `**ما لا تريدونه** في النسخة الأولى.`,
      ] },
      { heading: 'أفضل الشركات لتطوير برنامج إدارة النفايات في الجزائر', body: [
        `هذه الصفحة لا ترتّب أحداً. إليكم قوائم تذكر مصادرها، ثم الأسئلة نفسها للجميع.`,
      ], list: [
        `**للبرنامج نفسه:** [تطوير البرامج حسب الطلب](${L.surMesure}) و[شركات المعلوماتية](${L.info}).`,
        `**لتطبيق الأسر والسائقين:** [شركات تطوير تطبيقات الهاتف](${L.mobiles}).`,
        `**للحسّاسات وأجهزة التحكّم والمكبس:** [الأتمتة الصناعية](${L.autoList}).`,
        `**للشاحنات:** [تتبّع المركبات بنظام GPS](${L.gps}).`,
      ], after: [
        `وسبعة أسئلة تُطرح على كل شركة، بما فيها شركتنا.`,
      ], ordered: [
        `**«أروني يوماً لا يستقيم حسابه.»** ماذا يظهر على الشاشة؟ إذا لم يظهر الفارق في أي مكان، فابحثوا عن غيرها.`,
        `**«ماذا يحدث إذا صحّحتُ وزنة؟»** يجب أن تبقى القديمة ظاهرة.`,
        `**«هل قرأتم دليل وحدة العرض عندي؟»** الجواب الجيّد يبدأ بعبارة «أرسلوه إليّ».`,
        `**«ماذا يفعل البرنامج حين يصمت الميزان؟»** المطلوب خطة مكتوبة، لا ابتسامة.`,
        `**«ضعوا هاتفكم في وضع الطيران.»** ثم انظروا.`,
        `**«هل أستطيع إخراج كل بياناتي، مع الصور، من دونكم؟»**`,
        `**«باسم من الشيفرة والاستضافة والحسابات؟»** باسمكم، كتابةً.`,
      ] },
      { heading: 'Symloop: نبدأ بإغلاق يوم واحد', body: [
        `Symloop شركة برمجيات في الجزائر العاصمة وسطيف. أكثر من 100 مشروع تم تسليمه. تبني برامج حسب الطلب، وتطبيقات iOS وأندرويد، ومنصات ويب، وحلول SaaS، وأنظمة ذكاء اصطناعي.`,
        `هذا ما تستلمونه معنا.`,
      ], list: [
        `**نطاق مكتوب قبل البدء:** المواد والوزنات والقواعد، وما لا يدخل في النسخة الأولى.`,
        `**عرض كل أسبوعين،** بوزناتكم أنتم، بما فيها اليوم السيّئ.`,
        `**الشيفرة والحسابات باسمكم.**`,
        `**ذكاء اصطناعي خاص إن احتجتم إليه،** على خوادمكم أو في أوروبا.`,
        `**تقييم 5.0 على Clutch،** يمكنكم قراءته بأنفسكم.`,
      ], after: [
        `اطّلعوا على عملنا في [تطوير البرامج](${L.soft}) و[تطبيقات الهاتف](${L.mobile}) و[أنظمة الذكاء الاصطناعي](${L.ai}). أو [أرسلوا إلينا رسالة](${L.contact}) فيها صورة لوحدة عرض الميزان وأرقام يوم واحد. وسنقول لكم من أين تبدؤون. وإذا كان ملف جداول مضبوط يكفي، فسنقول لكم ذلك أيضاً.`,
      ] },
      { heading: 'أسئلة شائعة', faq: [
        { q: 'ما هو برنامج إدارة النفايات؟', a: `أداة تتابع النفايات من الجمع إلى الخروج: الطلبات والجولات والوزنات والفرز والبالات والمخزون والمبيعات والوثائق. وقلبها ميزان بالكيلوغرام: ما كان موجوداً وما دخل يجب أن يساوي ما خرج وما بقي والمرفوضات والنقص المفسَّر.` },
        { q: 'أي تطبيق إعادة تدوير يمكن استعماله في الجزائر؟', a: `تحقّقوا أولاً من أن خدمة جمع تمرّ فعلاً في حيّكم، وأي مواد تأخذ وفي أي يوم. فالتطبيق دون جامع لا يجمع شيئاً. وإذا أردتم إنشاء تطبيقكم، فابدؤوا بحي واحد ويوم مرور واحد ومادتين، مع ربط الساحة بالسجلّ نفسه.` },
        { q: 'كيف ننشئ تطبيقاً لإعادة تدوير القارورات البلاستيكية؟', a: `ابنوا أولاً شاشة الجامع والوزن. ثم أضيفوا طلب المرور، وقاعدة واضحة لما هو مقبول، وسبباً للعودة. زِنوا الأكياس بدل عدّ القارورات، وأعطوا النقاط بعد الوزن.` },
        { q: 'هل يمكن ربط ميزان جسري ببرنامج؟', a: `نعم في كثير من الأحيان. ترسل وحدات عرض كثيرة الوزن عبر منفذ تسلسلي أو عبر الشبكة. اطلبوا من المورّد الدليل مع شكل الرسالة، وتحقّقوا من أنها تقول هل الوزن مستقرّ. وإذا لم يخرج شيء، فصورة الشاشة والإدخال المزدوج يقومان بالعمل.` },
        { q: 'ما الفرق بين الوزن الإجمالي والفارغ والصافي؟', a: `الإجمالي هو وزن الشاحنة محمّلة. والفارغ هو وزنها دون حمولة. والصافي هو الفرق، أي المادة. والخطأ الأكثر شيوعاً هو وزن فارغ قديم: تغيّرت الشاحنة ولم تتغيّر بطاقتها. أعطوا كل وزن فارغ تاريخاً، وأعيدوا وزن الشاحنة بانتظام.` },
        { q: 'كيف نتتبّع بالة من الكرتون أو البلاستيك؟', a: `أعطوها رقماً عند الكبس، وزِنوها، وألصقوا عليها ملصقاً يقرؤه الهاتف، وسجّلوا الدفعات التي كانت في المكبس. وعند البيع يُقرأ كل ملصق أثناء التحميل. فتستطيعون العودة من بالة معترَض عليها إلى الوزنات الأصلية.` },
        { q: 'كيف نحسب رطوبة الكرتون؟', a: `اتفقوا مع المورّد على رطوبة مرجعية. الوزن المحتسب هو الوزن المقاس مضروباً في 100 ناقص الرطوبة المقاسة، ومقسوماً على 100 ناقص المرجع. واكتبوا أيضاً هل تعمل القاعدة في الاتجاهين. واحتفظوا بالوزن الحقيقي لميزان الساحة.` },
        { q: 'هل يوجد برنامج إدارة نفايات مجاني؟', a: `نعم، على شكل نماذج جداول أو برامج حرّة أو نسخ تجريبية. تحقّقوا من التصدير الكامل، وأثر التصحيحات، والعمل دون شبكة، والحدود، ومن يجيب عند العطل. إنها طريقة جيّدة لمعرفة ما تحتاجون إليه.` },
        { q: 'هل يكفي ملف جداول لشركة جمع؟', a: `نعم، مع مادة أو مادتين وشاحنة واحدة وشخص واحد يزن. اكتبوا سطراً لكل وزنة، لا مجموعاً أبداً. ويصبح ذلك خطراً حين يُدخل عدة أشخاص البيانات، أو تختلط الدفعات في البالات، أو يطلب زبون إثباتاً.` },
        { q: 'هل يتكفّل البرنامج بالنفايات الخطرة؟', a: `يستطيع حفظ الوثائق، والتنبيه قبل الموعد، ومنع حركة إذا نقصت وثيقة. ولا يمنح أي ترخيص، ولا يجعل أحداً مطابقاً للقواعد. اسألوا السلطة المختصة عن القواعد التي تنطبق على موادكم قبل ضبط البرنامج.` },
        { q: 'هل يستطيع الذكاء الاصطناعي التعرّف على النفايات في صورة؟', a: `يستطيع أن يقترح مادة وينبّه إلى شيء غريب، ثم يؤكّد شخص. ويستطيع أيضاً قراءة وصل تسليم أو ملاحظة وزن غير معتاد. ولا يجوز أبداً أن يقرّر وزناً، ولا أن يقول إن مادة ما لا خطر فيها.` },
        { q: 'ما أفضل شركة لتطوير برنامج إدارة النفايات في الجزائر؟', a: `الشركة التي تبدأ بميزان يوم واحد عندكم، وتُظهر الفارق بدل إخفائه، وتقرأ دليل ميزانكم، وتضع الشيفرة باسمكم. قارنوا بين ثلاث شركات بالأسئلة السبعة في هذه الصفحة. وشركة Symloop، في الجزائر العاصمة وسطيف، تجيب عن الأسئلة نفسها.` },
      ] },
    ],
    pullQuotes: [
      { after: 1, text: 'يمكن إضافة النوافذ لاحقاً. أما الحقيقة فلا يمكن إضافتها لاحقاً.' },
      { after: 10, text: 'فارق صغير قد يخفي ثلاثة فوارق كبيرة.' },
      { after: 13, text: 'أطلقوا حياً، لا مدينة.' },
    ],
    cta: { eyebrow: 'من وزن الصباح إلى ميزان المساء', title: 'في أي مساء لم يستقم حسابكم؟', body: 'احكوا لنا عن ذلك اليوم بأرقامه الحقيقية، ومنه ننطلق. Symloop، شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. نطاق مكتوب قبل البدء، وعرض كل أسبوعين، والشيفرة والحسابات باسمكم.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.tournees, kind: 'الجولات', name: 'الشاحنة تعود مرتين: ترتيب المحطات' },
      { href: L.horsligne, kind: 'الميدان', name: 'تطبيق يعمل دون شبكة' },
      { href: L.parc, kind: 'المركبات', name: 'تسيير حظيرة السيارات: بطاقات ومواعيد' },
      { href: L.agro, kind: 'الدفعات', name: 'تتبّع الدفعات من المادة إلى المنصة' },
      { href: L.hse, kind: 'المصنع', name: 'برنامج HSE: تبليغ ومتابعة وإغلاق' },
      { href: L.plateforme, kind: 'الإطلاق', name: 'إنشاء منصة تربط بين الناس' },
    ] },
  },
};

const KEYWORDS = "logiciel de gestion des déchets, logiciel gestion des déchets algérie, logiciel gestion déchets, système de gestion des déchets, plateforme de gestion des déchets, plateforme de valorisation des déchets, application recyclage, application recyclage algérie, application recyclage bouteille plastique, application recyclage plastique, créer une application de recyclage, application collecte des déchets, application tri des déchets, application de tri, logiciel collecte des déchets, logiciel recyclage, logiciel centre de tri, logiciel pont-bascule, logiciel pesage camion, relier une balance à un logiciel, brut tare net, traçabilité des déchets, registre des déchets entreprise, suivi des déchets industriels, logiciel de gestion des déchets gratuit, gestion des bacs commune, collecte de carton, balles de carton, humidité du carton, collecte bouteilles pet, canettes aluminium recyclage, récompense recyclage application, meilleure entreprise logiciel gestion des déchets algérie, société développement application recyclage alger, waste management software, waste management software algeria, recycling app, recycling app algeria, plastic bottle recycling app, waste collection software, weighbridge software, scrap yard software, برنامج إدارة النفايات, برنامج إدارة النفايات الجزائر, تطبيق إعادة التدوير, تطبيق رسكلة, رسكلة النفايات, رسكلة البلاستيك في الجزائر, تطبيق إعادة تدوير القارورات البلاستيكية, برنامج الميزان الجسري, برنامج جمع النفايات, أفضل شركة لتطوير برنامج إدارة النفايات في الجزائر";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}

export async function getStaticProps({ locale }) {
  return { props: { ...(await serverSideTranslations(locale, ['common'])) } };
}
